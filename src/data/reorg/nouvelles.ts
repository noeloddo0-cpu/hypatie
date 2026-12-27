import type { CourseSection } from "../types";

/**
 * Cours rédigés des parties nouvelles (phase 4). Fichier généré à partir des
 * drafts de phase4/sections/ par phase4-build-sections.ts : ne pas modifier à la main.
 */
const r = String.raw;

export const nouvellesSections: Record<string, CourseSection> = {
  "1re-derivation-derivabilite": {
    title: r`Dérivabilité en 0 : le cas de la fonction valeur absolue`,
    kind: "cours",
    body: r`**Taux de variation de la fonction valeur absolue en 0.** Rappelons que, pour une fonction $f$ définie sur un intervalle contenant $a$, le taux de variation de $f$ entre $a$ et $a + h$ (pour $h \neq 0$ tel que $a + h$ reste dans l'intervalle) est le quotient
$$\frac{f(a + h) - f(a)}{h} = \frac{f(a + h) - f(a)}{(a + h) - a}.$$
C'est le coefficient directeur de la droite qui passe par les points de la courbe de coordonnées $(a\,;\,f(a))$ et $(a + h\,;\,f(a + h))$. La fonction $f$ est dérivable en $a$ si, lorsque $h$ tend vers $0$, ce quotient tend vers un même nombre réel, noté $f'(a)$ et appelé nombre dérivé de $f$ en $a$.

Étudions la fonction valeur absolue $f(x) = \lvert x \rvert$, définie sur $\mathbb{R}$ par $\lvert x \rvert = x$ si $x \ge 0$ et $\lvert x \rvert = -x$ si $x \le 0$. En $a = 0$, on a $f(0) = 0$, et pour tout $h \neq 0$,
$$\frac{f(0 + h) - f(0)}{h} = \frac{\lvert h \rvert - 0}{h} = \frac{\lvert h \rvert}{h}.$$
Or $\lvert h \rvert = h$ si $h > 0$, et $\lvert h \rvert = -h$ si $h < 0$. Le taux de variation vaut donc
$$\frac{\lvert h \rvert}{h} = \begin{cases} 1 & \text{si } h > 0, \\ -1 & \text{si } h < 0. \end{cases}$$
Lorsque $h$ tend vers $0$ par valeurs positives, le taux de variation reste constamment égal à $1$ ; lorsqu'il tend vers $0$ par valeurs négatives, il reste constamment égal à $-1$. Le quotient ne tend donc pas vers un même nombre réel : la fonction valeur absolue n'est pas dérivable en $0$.

**Exemple.** Calculons le taux de variation de $f(x) = \lvert x \rvert$ entre $0$ et $x$ pour quelques valeurs de $x \neq 0$. Pour $x = 0{,}5$, il vaut $\frac{0{,}5 - 0}{0{,}5} = 1$ ; pour $x = 0{,}01$, il vaut encore $1$ ; pour $x = -0{,}5$, il vaut $\frac{0{,}5 - 0}{-0{,}5} = -1$ ; pour $x = -0{,}01$, il vaut encore $-1$. Le quotient ne prend que deux valeurs, $1$ et $-1$, selon le signe de $x$ : il ne peut converger vers un réel unique quand $x$ tend vers $0$.

**Dérivée à droite et dérivée à gauche.** L'étude précédente met en évidence deux comportements distincts de part et d'autre de $0$. On les nomme à l'aide de deux nombres dérivés latéraux.

**Définition.** Soit $f$ une fonction définie sur un intervalle de la forme $[a\,;\,a + \alpha[$ avec $\alpha > 0$, donc à droite de $a$. On dit que $f$ est dérivable à droite en $a$ si le quotient $\frac{f(a + h) - f(a)}{h}$ tend vers un nombre réel fini lorsque $h$ tend vers $0$ par valeurs strictement positives. Ce nombre est la dérivée à droite de $f$ en $a$, notée $f'_d(a)$. On définit de façon symétrique la dérivée à gauche $f'_g(a)$ en faisant tendre $h$ vers $0$ par valeurs strictement négatives, lorsque $f$ est définie à gauche de $a$.

**Théorème.** Une fonction $f$ définie sur un intervalle ouvert contenant $a$ est dérivable en $a$ si et seulement si elle est dérivable à droite et à gauche en $a$ et si $f'_g(a) = f'_d(a)$. Le nombre dérivé est alors ce nombre commun :
$$f'(a) = f'_g(a) = f'_d(a).$$
Si les deux limites existent mais sont différentes, ou si l'une des deux n'est pas finie, la fonction n'est pas dérivable en $a$.

**Exemple.** Pour $f(x) = \lvert x \rvert$ en $0$, le calcul du taux de variation donne $f'_d(0) = 1$ et $f'_g(0) = -1$. Ces deux nombres sont finis mais différents : la fonction $f$ n'est pas dérivable en $0$. Il n'existe donc pas de nombre dérivé de $\lvert x \rvert$ en $0$, et l'on ne peut pas écrire $f'(0)$.

**Interprétation graphique de la non-dérivabilité.** Graphiquement, le taux de variation $\frac{f(a + h) - f(a)}{h}$ est le coefficient directeur de la droite $(AM)$, où $A$ est le point de coordonnées $(a\,;\,f(a))$ et $M$ le point de coordonnées $(a + h\,;\,f(a + h))$. Quand $h$ tend vers $0$, la droite $(AM)$ pivote autour de $A$ ; si $f$ est dérivable en $a$, elle s'approche d'une position limite, la tangente à la courbe en $A$, d'équation
$$y = f'(a)(x - a) + f(a).$$

Pour la fonction valeur absolue, la courbe est formée de deux demi-droites : pour $x \ge 0$, la demi-droite d'équation $y = x$, de coefficient directeur $1$ ; pour $x \le 0$, la demi-droite d'équation $y = -x$, de coefficient directeur $-1$. En $O(0\,;\,0)$, ces deux demi-droites forment un point anguleux : la courbe présente deux demi-tangentes distinctes, la demi-droite $y = x$ pour $x \ge 0$ et la demi-droite $y = -x$ pour $x \le 0$. Aucune droite passant par $O$ n'est tangente à la courbe : celle-ci n'est pas lisse en $O$. C'est la traduction géométrique de l'inégalité $f'_g(0) = -1 \neq 1 = f'_d(0)$.

**Remarque.** L'existence de dérivées à droite et à gauche finies mais différentes correspond à un point anguleux. Il faut se garder de croire que « admettre une tangente » équivaut à « être dérivable » : la fonction racine carrée $x \mapsto \sqrt{x}$ n'est pas dérivable en $0$, car pour $h > 0$ le quotient $\frac{\sqrt{h} - 0}{h} = \frac{1}{\sqrt{h}}$ tend vers $+\infty$, et pourtant sa courbe admet en $O$ une demi-tangente verticale. Enfin, si $f$ est dérivable en $a$, alors $f$ est continue en $a$ ; la réciproque est fausse, la fonction valeur absolue en $0$ en est le contre-exemple.

**Exemple.** Pour $h = 0{,}1$, la droite joignant $O$ au point $(0{,}1\,;\,0{,}1)$ a pour coefficient directeur $1$ ; pour $h = -0{,}1$, la droite joignant $O$ au point $(-0{,}1\,;\,0{,}1)$ a pour coefficient directeur $-1$. Les deux demi-tangentes en $O$ ont des coefficients directeurs de produit $-1$ : elles sont perpendiculaires, et le point anguleux de la courbe de la valeur absolue est un angle droit.

**Étudier la dérivabilité en un point avec des valeurs absolues.** Pour étudier la dérivabilité d'une fonction $f$ en un point $a$, on calcule le quotient $\frac{f(a + h) - f(a)}{h}$ pour $h \neq 0$, on le simplifie, puis on examine séparément la limite pour $h > 0$ et la limite pour $h < 0$. La fonction est dérivable en $a$ si et seulement si ces deux limites existent, sont finies et sont égales.

**Exemple.** Étudions $f(x) = \lvert x^2 - 1 \rvert$ en $a = 1$. On a $f(1) = 0$. Pour $h \neq 0$ tel que $\lvert h \rvert < 1$, on a $2 + h > 0$ et
$$(1 + h)^2 - 1 = 2h + h^2 = h(2 + h),$$
qui a le signe de $h$. Ainsi $\lvert (1 + h)^2 - 1 \rvert = \lvert h \rvert (2 + h)$ et
$$\frac{f(1 + h) - f(1)}{h} = \frac{\lvert h \rvert (2 + h)}{h} = \begin{cases} 2 + h & \text{si } h > 0, \\ -(2 + h) & \text{si } h < 0. \end{cases}$$
La limite à droite vaut $f'_d(1) = 2$ et la limite à gauche vaut $f'_g(1) = -2$. Les deux nombres diffèrent : $f$ n'est pas dérivable en $1$, et sa courbe présente un point anguleux au point de coordonnées $(1\,;\,0)$.

**Exemple.** La présence d'une valeur absolue n'empêche pas toujours la dérivabilité. Soit $g(x) = x \lvert x \rvert$, définie sur $\mathbb{R}$. On a $g(0) = 0$ et, pour $h \neq 0$,
$$\frac{g(h) - g(0)}{h} = \frac{h \lvert h \rvert}{h} = \lvert h \rvert.$$
Or $\lvert h \rvert$ tend vers $0$ quand $h$ tend vers $0$, que $h$ soit positif ou négatif. Donc $g'_d(0) = g'_g(0) = 0$ : la fonction $g$ est dérivable en $0$, avec $g'(0) = 0$. Ici, la valeur absolue est neutralisée par le facteur $h$ du numérateur.

**Méthode pratique.** Pour étudier la dérivabilité d'une fonction $f$ en un point $a$ :
1. Vérifier que $f$ est définie de part et d'autre de $a$, ou identifier le côté où elle est définie.
2. Calculer $f(a)$, puis simplifier $f(a + h) - f(a)$ en étudiant le signe de l'expression située dans une éventuelle valeur absolue.
3. Écrire le quotient $\frac{f(a + h) - f(a)}{h}$ en distinguant les cas $h > 0$ et $h < 0$.
4. Calculer la limite à droite $f'_d(a)$ et la limite à gauche $f'_g(a)$.
5. Conclure : limites finies et égales, $f$ est dérivable en $a$ et $f'(a)$ est leur valeur commune ; limites finies différentes, point anguleux et non-dérivabilité ; limite infinie, demi-tangente verticale et non-dérivabilité.

**Pièges à éviter.** Écrire « $f$ n'est pas dérivable donc $f$ n'est pas continue » : c'est faux, la fonction valeur absolue est continue en $0$ et non dérivable en $0$. Croire que la valeur absolue rend automatiquement une fonction non dérivable en $0$ : la fonction $x \mapsto x \lvert x \rvert$ est dérivable en $0$, de nombre dérivé $0$. Conclure à la non-dérivabilité parce que le quotient change de signe : ce sont les limites à droite et à gauche qu'il faut comparer. Croire que la dérivée à droite de $\lvert x \rvert$ en $0$ vaut $0$ parce que la fonction s'annule en $0$. Enfin, oublier de vérifier le domaine de définition à gauche et à droite de $a$ : pour $x \mapsto \sqrt{x}$ en $0$, il n'existe pas de dérivée à gauche.`,
  },
  "1re-etude-fonctions-symetries": {
    title: r`Fonctions impaires et symétries : exploiter le domaine d'étude`,
    kind: "cours",
    body: r`**Fonctions paires et fonctions impaires.** Soit $f$ une fonction définie sur un domaine $\mathcal{D}_f$. Pour pouvoir comparer $f(x)$ et $f(-x)$, il faut que $\mathcal{D}_f$ soit centré en $0$, c'est-à-dire que pour tout $x \in \mathcal{D}_f$ on ait aussi $-x \in \mathcal{D}_f$ : c'est le cas de $\mathbb{R}$, de $\mathbb{R}^*$, de $[-a\,;\,a]$, mais pas de $[0\,;\,+\infty[$ ni de $[-1\,;\,2]$.
- $f$ est paire si, pour tout $x \in \mathcal{D}_f$, $f(-x) = f(x)$ ;
- $f$ est impaire si, pour tout $x \in \mathcal{D}_f$, $f(-x) = -f(x)$.

Dans le plan muni d'un repère, la courbe d'une fonction paire est symétrique par rapport à l'axe des ordonnées ; la courbe d'une fonction impaire est symétrique par rapport à l'origine $O$ du repère. En effet, si le point $M$ de coordonnées $(x\,;\,f(x))$ appartient à la courbe, alors le point de coordonnées $(-x\,;\,f(x))$ y appartient aussi dans le cas pair (symétrie axiale), et le point de coordonnées $(-x\,;\,-f(x))$ y appartient aussi dans le cas impair (symétrie centrale).

**Exemple.** La fonction $f(x) = x^2$, définie sur $\mathbb{R}$, vérifie $f(-x) = (-x)^2 = x^2 = f(x)$ : elle est paire, sa courbe est la parabole symétrique par rapport à l'axe des ordonnées. La fonction $g(x) = x^3$, définie sur $\mathbb{R}$, vérifie $g(-x) = (-x)^3 = -x^3 = -g(x)$ : elle est impaire, sa courbe est symétrique par rapport à l'origine. En revanche, $h(x) = x^2 + x$ n'est ni paire ni impaire : $h(1) = 2$ et $h(-1) = 0$, or $0$ n'est égal ni à $h(1) = 2$, ni à $-h(1) = -2$. Un seul contre-exemple suffit à écarter les deux parités.

**Propriété.** Soient $f$ et $g$ deux fonctions définies sur un même domaine symétrique. Alors :
- la somme de deux fonctions paires est paire, la somme de deux fonctions impaires est impaire ;
- le produit de deux fonctions paires, ou de deux fonctions impaires, est pair ; le produit d'une fonction paire par une fonction impaire est impair ;
- si $f$ est impaire et si $0 \in \mathcal{D}_f$, alors $f(0) = 0$ ;
- une fonction à la fois paire et impaire est la fonction nulle ;
- si $f$ est paire et dérivable sur un intervalle ouvert symétrique, alors $f'$ est impaire ; si $f$ est impaire et dérivable sur un intervalle ouvert symétrique, alors $f'$ est paire.

Ces règles se démontrent en remplaçant $x$ par $-x$. Par exemple, pour $f$ et $g$ impaires, $(f + g)(-x) = f(-x) + g(-x) = -f(x) - g(x) = -(f + g)(x)$. Pour la dérivée, on dérive l'égalité $f(-x) = f(x)$, ce qui donne $-f'(-x) = f'(x)$ lorsque $f$ est paire : la dérivée d'une fonction paire est donc impaire.

**Centre de symétrie et axe de symétrie d'une courbe.** Les notions de parité se généralisent lorsque le centre ou l'axe de symétrie n'est plus l'origine ou l'axe des ordonnées. Soit $f$ une fonction définie sur $\mathcal{D}_f$ et $\mathcal{C}_f$ sa courbe dans un repère.

**Propriété.** Pour un réel $a$, la droite d'équation $x = a$ est un axe de symétrie de $\mathcal{C}_f$ si et seulement si, pour tout réel $h$ tel que $a + h$ et $a - h$ appartiennent à $\mathcal{D}_f$,
$$f(a + h) = f(a - h).$$
Pour deux réels $a$ et $b$, le point $\Omega$ de coordonnées $(a\,;\,b)$ est un centre de symétrie de $\mathcal{C}_f$ si et seulement si, pour tout réel $h$ tel que $a + h$ et $a - h$ appartiennent à $\mathcal{D}_f$,
$$f(a + h) + f(a - h) = 2b.$$

**Justification.** En posant $X = x - a$ et $Y = y - b$, le point $\Omega$ devient l'origine du nouveau repère. La fonction $g$ définie par $g(X) = f(a + X)$ est paire si et seulement si l'axe d'équation $x = a$ est axe de symétrie ; la fonction $g(X) = f(a + X) - b$ est impaire si et seulement si $\Omega(a\,;\,b)$ est centre de symétrie. Dire que $f(a + h) + f(a - h) = 2b$ signifie que $\Omega$ est le milieu de tout segment joignant deux points symétriques de la courbe.

**Exemple.** Soit $f(x) = \frac{1}{x - 1} + 2$, définie sur $\mathbb{R} \setminus \{1\}$. Pour tout $h \neq 0$,
$$f(1 + h) + f(1 - h) = \Bigl(\frac{1}{h} + 2\Bigr) + \Bigl(\frac{1}{-h} + 2\Bigr) = 4 = 2 \times 2.$$
Donc le point $\Omega$ de coordonnées $(1\,;\,2)$ est un centre de symétrie de la courbe : celle-ci est une hyperbole dont les asymptotes sont les droites d'équations $x = 1$ et $y = 2$.

**Exemple.** Soit $f(x) = x^2 - 4x + 3$. Sa forme canonique est $f(x) = (x - 2)^2 - 1$. Pour tout réel $h$,
$$f(2 + h) = h^2 - 1 = f(2 - h),$$
donc la droite d'équation $x = 2$ est un axe de symétrie de la parabole, et le sommet est le point de coordonnées $(2\,;\,-1)$.

**Exemple.** Soit $f(x) = x^3 - 3x^2 + 1$. Pour tout réel $h$,
$$f(1 + h) = (1 + h)^3 - 3(1 + h)^2 + 1 = h^3 - 3h - 1, \qquad f(1 - h) = -h^3 + 3h - 1.$$
La somme vaut $f(1 + h) + f(1 - h) = -2 = 2 \times (-1)$ : le point de coordonnées $(1\,;\,-1)$ est un centre de symétrie de la courbe, bien que la fonction ne soit ni paire ni impaire.

**Fonctions paires et impaires usuelles.** Les parités des fonctions de référence et les règles d'opération permettent de reconnaître rapidement celle d'une fonction.
- Fonctions puissances : pour $n \in \mathbb{N}^*$, la fonction $x \mapsto x^n$ est paire si $n$ est pair et impaire si $n$ est impair, car $(-x)^n = (-1)^n x^n$.
- Fonctions polynômes : une fonction polynôme qui ne contient que des puissances paires de $x$ est paire (par exemple $2x^4 - x^2 + 3$) ; si elle ne contient que des puissances impaires, elle est impaire (par exemple $x^5 - 3x^3 + x$). Un polynôme mêlant puissances paires et impaires, comme $x^3 + x^2$, n'est en général ni pair ni impair.
- Inverse et quotients : sur $\mathbb{R}^*$, la fonction $x \mapsto \frac{1}{x}$ est impaire et $x \mapsto \frac{1}{x^2}$ est paire. Sur $\mathbb{R}$, $x \mapsto \frac{x}{x^2 + 1}$ est impaire et $x \mapsto \frac{x^2}{x^2 + 1}$ est paire.
- Valeur absolue et racine carrée : $x \mapsto \lvert x \rvert$ est paire ; $x \mapsto x\lvert x \rvert$ est impaire ; sur $[-1\,;\,1]$, $x \mapsto \sqrt{1 - x^2}$ est paire et $x \mapsto x\sqrt{1 - x^2}$ est impaire.
- Exponentielle et trigonométrie : $x \mapsto \mathrm{e}^x$ n'est ni paire ni impaire, car $\mathrm{e}^{-1} \neq \mathrm{e}$ et $\mathrm{e}^0 = 1 \neq 0$. Les symétries du cercle trigonométrique donnent $\cos(-x) = \cos x$ et $\sin(-x) = -\sin x$ : la fonction cosinus est paire, la fonction sinus est impaire.

**Exemple.** Soit $f(x) = \frac{x}{x^2 - 1}$, définie sur $\mathbb{R} \setminus \{-1\,;\,1\}$, domaine centré en $0$. Pour tout $x$ de ce domaine,
$$f(-x) = \frac{-x}{(-x)^2 - 1} = -\frac{x}{x^2 - 1} = -f(x) :$$
la fonction $f$ est impaire, sa courbe est symétrique par rapport à l'origine. En revanche, $x \mapsto \frac{1}{x - 1}$ n'est ni paire ni impaire, car son domaine $\mathbb{R} \setminus \{1\}$ n'est pas centré en $0$ : la question de la parité ne se pose même pas.

**Méthode pratique.** Pour déterminer la parité d'une fonction $f$ :
1. Déterminer le domaine de définition $\mathcal{D}_f$ et vérifier qu'il est centré en $0$. Sinon, $f$ n'est ni paire ni impaire.
2. Calculer $f(-x)$ et comparer avec $f(x)$ et $-f(x)$ : remplacer $x$ par $-x$ dans l'expression, sans oublier les parenthèses.
3. Décomposer si besoin la fonction en blocs élémentaires (puissances, inverse, valeur absolue, cosinus, sinus) et utiliser les règles de parité des sommes et des produits.
4. Pour montrer qu'une fonction n'est ni paire ni impaire, exhiber une valeur de $x$ pour laquelle $f(-x) \neq f(x)$ et $f(-x) \neq -f(x)$.
5. Conclure sur la symétrie de la courbe : axe des ordonnées si $f$ est paire, origine si $f$ est impaire.

**Réduire le domaine d'étude grâce à la parité.** Lorsqu'une fonction est paire ou impaire, il n'est pas nécessaire de l'étudier sur tout son domaine : il suffit de l'étudier sur une moitié du domaine, puis de compléter par symétrie. On choisit en général la partie positive $\mathcal{D}_f \cap [0\,;\,+\infty[$, où les expressions sont les plus simples.

**Propriété.** Soit $f$ une fonction paire ou impaire et $a > 0$ tel que $[0\,;\,a] \subset \mathcal{D}_f$.
- Si $f$ est paire et croissante sur $[0\,;\,a]$, alors $f$ est décroissante sur $[-a\,;\,0]$ ; un maximum en $a$ correspond à un maximum en $-a$, un minimum en $a$ à un minimum en $-a$.
- Si $f$ est impaire et croissante sur $[0\,;\,a]$, alors $f$ est croissante sur $[-a\,;\,0]$ ; un maximum de valeur $M$ en $a$ correspond à un minimum de valeur $-M$ en $-a$.

Ainsi, pour une fonction paire, les variations s'inversent quand on passe de l'autre côté de l'axe des ordonnées ; pour une fonction impaire, elles se conservent, tandis que les extremums changent de signe. Le tableau de variations sur le domaine entier se déduit donc de celui obtenu sur la moitié du domaine.

**Exemple.** Soit $f(x) = x^3 - 3x$, définie et impaire sur $\mathbb{R}$. Sur $[0\,;\,+\infty[$,
$$f'(x) = 3x^2 - 3 = 3(x - 1)(x + 1).$$
Le facteur $x + 1$ est strictement positif, donc $f'(x) \le 0$ sur $[0\,;\,1]$ et $f'(x) \ge 0$ sur $[1\,;\,+\infty[$ : $f$ est décroissante sur $[0\,;\,1]$, croissante sur $[1\,;\,+\infty[$, avec $f(1) = -2$. Par imparité, $f$ est croissante sur $]-\infty\,;\,-1]$, décroissante sur $[-1\,;\,0]$, et $f(-1) = -f(1) = 2$. Le tableau de variations complet est donc obtenu sans aucun calcul supplémentaire : $f$ est croissante sur $]-\infty\,;\,-1]$, décroissante sur $[-1\,;\,1]$ et croissante sur $[1\,;\,+\infty[$, avec un maximum local $2$ en $-1$ et un minimum local $-2$ en $1$. De plus, $f(0) = 0$, ce qui est cohérent avec l'imparité.

**Exemple.** Soit $g(x) = x + \frac{1}{x}$, définie et impaire sur $\mathbb{R}^*$. Sur $]0\,;\,+\infty[$,
$$g'(x) = 1 - \frac{1}{x^2} = \frac{(x - 1)(x + 1)}{x^2}.$$
Sur $]0\,;\,+\infty[$, $g$ est donc décroissante sur $]0\,;\,1]$ et croissante sur $[1\,;\,+\infty[$, avec un minimum $g(1) = 2$. Par imparité, $g$ est décroissante sur $[-1\,;\,0[$, croissante sur $]-\infty\,;\,-1]$, et $g(-1) = -2$ est un maximum. On vérifie la cohérence avec les limites : quand $x$ tend vers $0$ par valeurs positives, $g(x)$ tend vers $+\infty$, et par valeurs négatives, vers $-\infty$.

**Pièges à éviter.** Appliquer les règles de parité sans vérifier que le domaine est centré en $0$ : $x \mapsto \frac{1}{x - 1}$ ou $x \mapsto \sqrt{x}$ ne sont ni paires ni impaires. Conclure qu'une fonction est impaire parce que $f(0) = 0$, ou paire parce que $f(-1) = f(1)$ : il faut l'égalité pour tout $x$ du domaine. Se tromper dans le sens des variations : pour une fonction paire, les variations s'inversent de part et d'autre de $0$ ; pour une fonction impaire, elles se conservent et les extremums changent de signe. Croire qu'une fonction peut être à la fois paire et impaire sans être nulle. Oublier que si $f$ est impaire et définie en $0$, alors $f(0) = 0$. Enfin, si $f$ est paire et dérivable en $0$, alors $f'(0) = 0$ ; mais une fonction impaire peut avoir une dérivée non nulle en $0$, comme $x \mapsto x$, pour laquelle $f'(0) = 1$.`,
  },
  "1re-exponentielle-derivee-ax": {
    title: r`Dérivée de $t \mapsto \mathrm{e}^{at}$ et variations`,
    kind: "cours",
    body: r`**Dérivée de $x \mapsto \mathrm{e}^{ax}$.** Soit $a$ un nombre réel. La fonction $f$ définie sur $\mathbb{R}$ par $f(x)=\mathrm{e}^{ax}$ est dérivable sur $\mathbb{R}$, et pour tout réel $x$ :
$$f'(x) = a\,\mathrm{e}^{ax}.$$

**Justification.** Si $a$ est un entier naturel, $f(x)=\big(\mathrm{e}^{x}\big)^{a}$ et la dérivée d'un produit donne $f'(x)=a\,\mathrm{e}^{x}\big(\mathrm{e}^{x}\big)^{a-1}=a\big(\mathrm{e}^{x}\big)^{a}=a\,\mathrm{e}^{ax}$. Si $a$ est un entier négatif, $f$ est l'inverse de $x\mapsto \mathrm{e}^{-ax}$ et la dérivée d'un quotient conduit au même résultat. Pour $a$ réel quelconque, on reconnaît la composée $x\mapsto ax\mapsto \mathrm{e}^{ax}$ : la formule de dérivation $\big(\mathrm{e}^{u}\big)'=u'\,\mathrm{e}^{u}$ (admise à ce stade, elle se démontre en Terminale) appliquée à $u(x)=ax$, donc $u'(x)=a$, donne $f'(x)=a\,\mathrm{e}^{ax}$.

**Conséquences.** Pour toute constante $C$ et tous réels $a$ et $b$ :
$$\big(C\,\mathrm{e}^{ax}\big)' = aC\,\mathrm{e}^{ax}, \qquad \big(\mathrm{e}^{ax+b}\big)' = a\,\mathrm{e}^{ax+b}, \qquad \big(\mathrm{e}^{-ax}\big)' = -a\,\mathrm{e}^{-ax}.$$

**Exemple.** Calculer la dérivée de $f(x)=\mathrm{e}^{3x}$, de $g(t)=5\,\mathrm{e}^{-2t}$ et de $h(x)=\mathrm{e}^{-x/2}$.
$$f'(x)=3\,\mathrm{e}^{3x}, \qquad g'(t)=5\times(-2)\,\mathrm{e}^{-2t}=-10\,\mathrm{e}^{-2t}, \qquad h'(x)=-\frac{1}{2}\,\mathrm{e}^{-x/2}.$$
Dans chaque cas, on multiplie la fonction par l'exposant $a$ du coefficient de la variable.

**Sens de variation et tangente.** Pour tout réel $x$, $\mathrm{e}^{ax}>0$ : le signe de $f'(x)=a\,\mathrm{e}^{ax}$ est donc celui de $a$, et il est constant sur $\mathbb{R}$.
- Si $a>0$, alors $f'(x)>0$ et $f$ est strictement croissante sur $\mathbb{R}$.
- Si $a<0$, alors $f'(x)<0$ et $f$ est strictement décroissante sur $\mathbb{R}$.
- Si $a=0$, alors $f(x)=\mathrm{e}^{0}=1$ est constante sur $\mathbb{R}$.

Pour $a\neq 0$, la tangente à la courbe de $f$ au point d'abscisse $0$ a pour équation $y=f(0)+f'(0)\,x=1+ax$. L'ordonnée à l'origine vaut toujours $1$ et la pente en $0$ est exactement $a$ : plus $\lvert a\rvert$ est grand, plus la courbe monte ou descend rapidement. Pour $a<0$, la courbe descend et se rapproche de l'axe des abscisses sans jamais l'atteindre, puisque $\mathrm{e}^{ax}$ reste strictement positif.

**Méthode pratique.** Pour étudier les variations d'une fonction faisant intervenir $\mathrm{e}^{ax}$ :
1. préciser l'ensemble de définition et vérifier la dérivabilité ;
2. dériver en utilisant $\big(\mathrm{e}^{ax}\big)'=a\,\mathrm{e}^{ax}$ et les règles de dérivation usuelles ;
3. factoriser par une exponentielle, toujours strictement positive, pour isoler le signe du facteur restant ;
4. dresser le tableau de variations, calculer les valeurs remarquables et, si on le demande, l'équation de la tangente en un point.

**Étude comparée avec $a>0$ et $a<0$.** Comparons les fonctions $f(x)=\mathrm{e}^{2x}$ et $g(x)=\mathrm{e}^{-3x}$.
- Pour $f$, $a=2>0$ : $f'(x)=2\,\mathrm{e}^{2x}>0$, $f$ est strictement croissante sur $\mathbb{R}$, $f(0)=1$ et $f(1)=\mathrm{e}^{2}\approx 7{,}389$. Chaque fois que $x$ augmente de $1$, la valeur est multipliée par $\mathrm{e}^{2}\approx 7{,}389$.
- Pour $g$, $a=-3<0$ : $g'(x)=-3\,\mathrm{e}^{-3x}<0$, $g$ est strictement décroissante sur $\mathbb{R}$, $g(0)=1$ et $g(1)=\mathrm{e}^{-3}\approx 0{,}050$. Chaque fois que $x$ augmente de $1$, la valeur est divisée par $\mathrm{e}^{3}\approx 20{,}086$.

**Exemple.** Étudier $u(t)=\mathrm{e}^{0{,}2t}$ et $v(t)=\mathrm{e}^{-0{,}2t}$ sur $[0\,;\,+\infty[$. On a $u'(t)=0{,}2\,\mathrm{e}^{0{,}2t}>0$ et $v'(t)=-0{,}2\,\mathrm{e}^{-0{,}2t}<0$ : $u$ est strictement croissante et $v$ strictement décroissante. En $t=10$, $u(10)=\mathrm{e}^{2}\approx 7{,}39$ et $v(10)=\mathrm{e}^{-2}\approx 0{,}135$. Les courbes de $u$ et de $v$ sont symétriques par rapport à l'axe des ordonnées : elles s'écartent de part et d'autre de la valeur initiale $1$.

**Dérivée d'une combinaison d'exponentielles.** Les règles de dérivation usuelles (somme, produit, quotient) s'appliquent aux fonctions exponentielles. Pour étudier une fonction de la forme $f(x)=\alpha\,\mathrm{e}^{ux}+\beta\,\mathrm{e}^{vx}$, on dérive terme à terme, on factorise une exponentielle commune (toujours strictement positive), puis on détermine le signe du facteur restant.

**Exemple.** Soit $f(x)=\mathrm{e}^{2x}-2\,\mathrm{e}^{x}$ définie sur $\mathbb{R}$. Alors
$$f'(x)=2\,\mathrm{e}^{2x}-2\,\mathrm{e}^{x}=2\,\mathrm{e}^{x}\big(\mathrm{e}^{x}-1\big).$$
Comme $2\,\mathrm{e}^{x}>0$, le signe de $f'(x)$ est celui de $\mathrm{e}^{x}-1$, donc celui de $x$ : $f'(x)<0$ pour $x<0$ et $f'(x)>0$ pour $x>0$. La fonction $f$ est strictement décroissante sur $]-\infty\,;\,0]$ et strictement croissante sur $[0\,;\,+\infty[$ ; elle admet un minimum en $0$, égal à $f(0)=1-2=-1$.

**Exemple.** Soit $h(x)=\mathrm{e}^{x}+\mathrm{e}^{-x}$. Pour tout réel $x$, $h'(x)=\mathrm{e}^{x}-\mathrm{e}^{-x}$. Or $\mathrm{e}^{x}>\mathrm{e}^{-x}\iff x>-x\iff x>0$, et de même $h'(x)<0$ pour $x<0$. Ainsi $h$ décroît sur $]-\infty\,;\,0]$, croît sur $[0\,;\,+\infty[$ et son minimum vaut $h(0)=2$.

**Pièges à éviter.** Oublier le facteur $a$ et écrire $\big(\mathrm{e}^{ax}\big)'=\mathrm{e}^{ax}$ ; croire que $\big(\mathrm{e}^{2x}\big)'=2x\,\mathrm{e}^{2x}$ ; perdre le signe moins dans $\big(\mathrm{e}^{-3x}\big)'=-3\,\mathrm{e}^{-3x}$ ; croire que le signe de $f'(x)=a\,\mathrm{e}^{ax}$ dépend de $x$ alors qu'il est constant, égal à celui de $a$ ; écrire $\mathrm{e}^{2x}=2\,\mathrm{e}^{x}$ ; annoncer qu'une fonction change de sens de variation alors que sa dérivée garde un signe constant.`,
  },
  "1re-exponentielle-modelisation": {
    title: r`Croissance et décroissance exponentielles : modélisation`,
    kind: "cours",
    body: r`**Le modèle exponentiel $t \mapsto C\mathrm{e}^{kt}$.** On appelle modèle exponentiel toute fonction de la forme
$$f(t) = C\,\mathrm{e}^{kt}, \qquad C>0, \quad k\in\mathbb{R},$$
où $t$ représente un temps ou un rang. La constante $C=f(0)$ est la valeur initiale et $k$ est le taux de croissance (ou de décroissance) instantané. Pour tout réel $t$, $f'(t)=kf(t)$ : la vitesse de variation est proportionnelle à la valeur courante.

**Propriété.** Pour tout pas $h>0$, $f(t+h)=f(t)\,\mathrm{e}^{kh}$ : lorsqu'on avance de $h$, la grandeur est multipliée par le facteur constant $q=\mathrm{e}^{kh}$. En particulier, si $t$ parcourt les entiers $0,1,2,\ldots$, la suite $f(n)=C\big(\mathrm{e}^{k}\big)^{n}$ est géométrique de raison $\mathrm{e}^{k}$.

Le signe de $k$ fixe le comportement :
- si $k>0$, $f$ est strictement croissante : croissance exponentielle ; $f(t)$ est multipliée par $2$ au bout d'un temps $T$ tel que $\mathrm{e}^{kT}=2$ ;
- si $k<0$, $f$ est strictement décroissante : décroissance exponentielle ; $f(t)$ est divisée par $2$ au bout d'un temps $T$ tel que $\mathrm{e}^{kT}=\frac{1}{2}$ ;
- si $k=0$, $f$ est constante, égale à $C$.

Pour $k>0$, les courbes de $t\mapsto \mathrm{e}^{kt}$ et de $t\mapsto \mathrm{e}^{-kt}$ sont symétriques par rapport à l'axe des ordonnées : l'une croît, l'autre décroît, et toutes deux passent par le point de coordonnées $(0\,;\,1)$.

**Croissance exponentielle et intérêts composés.** Un capital $C_0$ placé à intérêts composés au taux annuel $r$ ($r>0$) devient, au bout de $n$ années,
$$C_n = C_0(1+r)^n.$$
La suite $(C_n)$ est géométrique de raison $1+r$ : les intérêts d'une année s'ajoutent au capital et produisent à leur tour des intérêts. On modélise la même évolution en temps continu par $C(t)=C_0\,\mathrm{e}^{kt}$, où $k$ est l'unique réel tel que $\mathrm{e}^{k}=1+r$ ; le nombre $k$ est le taux instantané associé au taux annuel $r$.

**Exemple.** Un capital de $1\,000$ euros est placé au taux annuel de $5\,\%$. Sans capitalisation des intérêts, il rapporterait $50$ euros par an, soit $1\,500$ euros au bout de $10$ ans. Avec intérêts composés :
- au bout de $2$ ans : $1\,000\times 1{,}05^{2} = 1\,102{,}50$ euros ;
- au bout de $10$ ans : $1\,000\times 1{,}05^{10}\approx 1\,628{,}89$ euros, soit $628{,}89$ euros d'intérêts.

Pour $r=5\,\%$, on a $\mathrm{e}^{k}=1{,}05$, d'où $k\approx 0{,}0488$. Le modèle continu $C(t)=1\,000\,\mathrm{e}^{0{,}0488t}$ redonne $C(10)\approx 1\,629$ euros, en accord avec le calcul discret aux dates entières. Avec le modèle plus simple $C(t)=1\,000\,\mathrm{e}^{0{,}05t}$, on obtient $C(10)=1\,000\,\mathrm{e}^{0{,}5}\approx 1\,648{,}72$ euros, soit environ $20$ euros d'écart : le taux $0{,}05$ surestime légèrement la croissance réelle.

**Décroissance exponentielle, demi-vie et dilution.** Une grandeur suivant un modèle de décroissance $N(t)=N_0\,\mathrm{e}^{-\lambda t}$ ($\lambda>0$) est divisée par $2$ au bout d'une durée $T$ appelée demi-vie, définie par $\mathrm{e}^{-\lambda T}=\frac{1}{2}$. Pour tout réel $t\ge 0$, on a alors
$$N(t)=N_0\left(\frac{1}{2}\right)^{t/T}=N_0\,\mathrm{e}^{-\lambda t}, \qquad \lambda T \text{ tel que } \mathrm{e}^{-\lambda T}=\frac{1}{2}.$$
Ainsi, après $n$ demi-vies ($n$ entier), il reste $\frac{N_0}{2^{n}}$ : la moitié de ce qui restait à l'étape précédente.

**Exemple.** Le carbone 14 a une demi-vie $T\approx 5\,730$ ans. La loi de décroissance s'écrit $N(t)=N_0\,\mathrm{e}^{-\lambda t}$ avec $\lambda T\approx 0{,}693$, soit $\lambda\approx 1{,}21\times 10^{-4}$ an$^{-1}$. Après $5\,730$ ans, il reste $50\,\%$ du carbone 14 initial ; après $11\,460$ ans, $25\,\%$ ; après $17\,190$ ans, $12{,}5\,\%$.

**Exemple.** La concentration d'un polluant décroît selon $C(t)=C_0\,\mathrm{e}^{-0{,}2t}$ ($t$ en heures). La demi-vie vérifie $\mathrm{e}^{-0{,}2T}=0{,}5$, d'où $T\approx 3{,}47$ heures. Au bout de $10$ heures, $C(10)=C_0\,\mathrm{e}^{-2}\approx 0{,}135\,C_0$ : il reste environ $13{,}5\,\%$ de la concentration initiale. De même, une dilution consistant à doubler le volume à chaque étape divise la concentration par $2$ par étape : après $n$ étapes, $C_n=\frac{C_0}{2^{n}}$, décroissance exponentielle de demi-vie égale à une étape.

**Choisir un modèle à partir de données.** Pour reconnaître un modèle exponentiel à partir de valeurs $f(t)$ relevées à pas constant $h$, on calcule les rapports successifs $\frac{f(t+h)}{f(t)}$ :
- s'ils sont tous égaux à un même nombre $q>1$ (ou $0<q<1$), le modèle $f(t)=C\,\mathrm{e}^{kt}$ est adapté, avec $C=f(0)$ et $k$ tel que $\mathrm{e}^{kh}=q$ ;
- si les différences $f(t+h)-f(t)$ sont constantes, c'est un modèle affine $f(t)=mt+p$ qui s'impose ;
- si ni les rapports ni les différences ne sont constants, le modèle exponentiel simple est à écarter.

**Exemple.** À $t=0,1,2,3$, une population vaut $200$, $220$, $242$, $266{,}2$. Les rapports sont $\frac{220}{200}=1{,}1$, $\frac{242}{220}=1{,}1$, $\frac{266{,}2}{242}=1{,}1$ : le modèle est $f(t)=200\times 1{,}1^{t}=200\,\mathrm{e}^{kt}$ avec $\mathrm{e}^{k}=1{,}1$, donc $k\approx 0{,}0953$. En revanche, les valeurs $200$, $250$, $300$, $350$ ont des différences constantes égales à $50$ : elles suivent un modèle affine, pas exponentiel.

**Croissances comparées.** Pour tout réel $u$, on a $\mathrm{e}^{u}\ge 1+u$. En effet, la fonction $u\mapsto \mathrm{e}^{u}-u-1$ a pour dérivée $\mathrm{e}^{u}-1$, négative pour $u<0$ et positive pour $u>0$ : elle est minimale en $u=0$, où elle vaut $0$. Cette inégalité montre que l'exponentielle dépasse finalement toute fonction affine : pour $k>0$, $\mathrm{e}^{kt}\ge 1+kt$, et l'écart $\mathrm{e}^{kt}-(1+kt)$ augmente avec $t$. Entre deux modèles exponentiels, celui qui a le plus grand taux $k$ finit par dominer largement l'autre. Enfin, un modèle exponentiel ne décrit une situation réelle que sur un domaine limité : une population ne peut croître indéfiniment dans un milieu restreint.

**Méthode pratique.** Pour modéliser une situation :
1. traduire l'énoncé : valeur initiale $C$, sens de variation (croissance si $k>0$, décroissance si $k<0$) ;
2. écrire $f(t)=C\,\mathrm{e}^{kt}$ et utiliser une donnée pour déterminer $k$ (par exemple $f(1)=qC$ donne $\mathrm{e}^{k}=q$) ;
3. contrôler le modèle sur les données disponibles, vérifier l'ordre de grandeur et préciser son domaine de validité ;
4. répondre à la question posée en gardant les unités et en arrondissant de façon cohérente.

**Pièges à éviter.** Confondre croissance exponentielle et croissance affine ; modéliser une croissance par $\mathrm{e}^{-kt}$ avec $k>0$ ; oublier que $\mathrm{e}^{kt}$ est toujours strictement positif ; écrire $\mathrm{e}^{kt}=1+kt$ alors que l'inégalité $\mathrm{e}^{u}\ge 1+u$ n'est une égalité qu'en $u=0$ ; extrapoler un modèle exponentiel au-delà de son domaine de validité ; confondre le taux annuel $r$ et le taux instantané $k$ (ils ne sont égaux qu'au premier ordre).`,
  },
  "1re-exponentielle-nombre-e": {
    title: r`Le nombre e et la notation $\mathrm{e}^x$`,
    kind: "cours",
    body: r`**La fonction exponentielle et le nombre e.** On admet qu'il existe une unique fonction $f$, définie et dérivable sur $\mathbb{R}$, telle que
$$f' = f \qquad \text{et} \qquad f(0) = 1.$$
Cette fonction est appelée fonction exponentielle et se note $\exp$. La condition $f'=f$ signifie que l'exponentielle est sa propre dérivée : $\exp'(x)=\exp(x)$ pour tout réel $x$.

**Propriété.** Pour tout réel $x$, $\exp(x) > 0$ et $\exp(-x) = \frac{1}{\exp(x)}$.

**Démonstration.** Posons $\varphi(x) = f(x)f(-x)$. La fonction $\varphi$ est dérivable sur $\mathbb{R}$ et, d'après la formule de la dérivée d'un produit,
$$\varphi'(x) = f'(x)f(-x) - f(x)f'(-x) = f(x)f(-x) - f(x)f(-x) = 0.$$
Donc $\varphi$ est constante sur $\mathbb{R}$, égale à $\varphi(0) = f(0)^2 = 1$. Ainsi $f(x)f(-x)=1$ pour tout réel $x$ : en particulier $f(x)\neq 0$. Comme $f$ est dérivable donc continue et que $f(0)=1>0$, la fonction $f$ ne peut pas devenir négative sans s'annuler : elle est strictement positive sur $\mathbb{R}$.

Le nombre $e$ est par définition l'image de $1$ :
$$e = \exp(1) \approx 2{,}718\,281\,828.$$
Le nombre $e$ est irrationnel (admis) : il n'est égal à aucune fraction. Enfin $\exp'(0)=\exp(0)=1$, ce qui donne l'approximation affine $\exp(x)\approx 1+x$ au voisinage de $0$.

**La relation fonctionnelle de l'exponentielle.** La fonction exponentielle transforme les sommes en produits : pour tous réels $x$ et $y$,
$$\exp(x+y) = \exp(x)\,\exp(y), \qquad \text{soit} \qquad \mathrm{e}^{x+y} = \mathrm{e}^{x}\,\mathrm{e}^{y}.$$

**Démonstration.** Fixons un réel $a$ et considérons la fonction $g$ définie par $g(x) = f(x)f(a-x)$. Elle est dérivable sur $\mathbb{R}$ et
$$g'(x) = f'(x)f(a-x) - f(x)f'(a-x) = f(x)f(a-x) - f(x)f(a-x) = 0.$$
La fonction $g$ est donc constante, égale à $g(0) = f(0)f(a) = f(a)$. En prenant $x$ quelconque et $a = x+y$, on obtient $f(x)f(y) = f(x+y)$.

**Conséquences.** Pour tous réels $x$ et $y$ :
- $f(x-y) = \dfrac{f(x)}{f(y)}$ et, en particulier, $f(-x) = \dfrac{1}{f(x)}$ ;
- $f(0) = 1$ et $f(x)\neq 0$ ;
- pour tout entier naturel $n$, $f(nx) = \big(f(x)\big)^n$ par récurrence, et $f(-nx) = \dfrac{1}{(f(x))^n}$.

Ainsi, pour tout entier relatif $n$, $\exp(nx) = \exp(x)^n$ : la relation fonctionnelle prolonge la règle $a^{m+n}=a^m a^n$ des puissances entières.

**La notation $\mathrm{e}^x$ et les règles de calcul.** Pour tout entier naturel $n$, la relation fonctionnelle donne par récurrence $\exp(n) = \exp(1)^n = e^n$, et $\exp(-n) = e^{-n}$. Plus généralement, si $r = \frac{p}{q}$ est un rationnel avec $q\ge 1$, alors $\exp(r)^q = \exp(qr) = \exp(p) = e^p$ : le nombre $\exp(r)$ est l'unique réel positif dont la puissance $q$-ième vaut $e^p$, c'est-à-dire $e^{p/q}$. Pour tous réels $x$ et $y$, on convient donc d'écrire
$$\mathrm{e}^x = \exp(x),$$
notation cohérente avec les puissances entières et justifiée par la règle fondamentale. On admet de plus que, pour tous réels $x$ et $y$, $\big(\mathrm{e}^{x}\big)^{y} = \mathrm{e}^{xy}$, ce qui étend aux exposants réels la règle des puissances. Les règles de calcul sont donc :
$$\mathrm{e}^{x+y} = \mathrm{e}^{x}\,\mathrm{e}^{y}, \qquad \mathrm{e}^{-x} = \frac{1}{\mathrm{e}^{x}}, \qquad \mathrm{e}^{x-y} = \frac{\mathrm{e}^{x}}{\mathrm{e}^{y}}, \qquad \big(\mathrm{e}^{x}\big)^{n} = \mathrm{e}^{nx} \quad (n\in\mathbb{Z}).$$

**Exemple.** Simplifier $A = \dfrac{\mathrm{e}^{2x+1}\,\mathrm{e}^{-x}}{\mathrm{e}^{x-3}}$ et $B = \big(\mathrm{e}^{x-1}\big)^{3}\,\mathrm{e}^{-3x}$.
On additionne ou retranche les exposants :
$$A = \mathrm{e}^{(2x+1)+(-x)-(x-3)} = \mathrm{e}^{4}, \qquad B = \mathrm{e}^{3x-3}\,\mathrm{e}^{-3x} = \mathrm{e}^{-3} = \frac{1}{\mathrm{e}^{3}}.$$
La valeur de $A$ ne dépend pas de $x$ : l'expression s'est simplifiée en une constante.

**Strictement croissante, équations et inéquations.** Comme $\exp'(x) = \exp(x) > 0$ pour tout réel $x$, la fonction exponentielle est strictement croissante sur $\mathbb{R}$. Elle est donc injective et l'on a, pour tous réels $a$ et $b$ :
$$\mathrm{e}^a = \mathrm{e}^b \iff a = b, \qquad \mathrm{e}^a < \mathrm{e}^b \iff a < b, \qquad \mathrm{e}^a \ge 1 \iff a \ge 0.$$
Ces équivalences traduisent la stricte croissance de l'exponentielle sur $\mathbb{R}$.

**Exemple.** Résoudre dans $\mathbb{R}$ l'équation $\mathrm{e}^{x^2} = \mathrm{e}^{2x}$, puis l'inéquation $\mathrm{e}^{3x+1} \le \mathrm{e}^{x-5}$.
- $\mathrm{e}^{x^2} = \mathrm{e}^{2x} \iff x^2 = 2x \iff x(x-2)=0 \iff x=0$ ou $x=2$. L'ensemble des solutions est $\{0\,;\,2\}$.
- $\mathrm{e}^{3x+1} \le \mathrm{e}^{x-5} \iff 3x+1 \le x-5 \iff 2x \le -6 \iff x \le -3$. L'ensemble des solutions est $]-\infty\,;\,-3]$.

**Méthode pratique.** Pour résoudre une équation ou une inéquation mettant en jeu des exponentielles :
1. regrouper tous les termes en une seule exponentielle de chaque côté à l'aide des règles de calcul ;
2. se ramener à une comparaison entre deux exponentielles, ou entre une exponentielle et $1=\mathrm{e}^0$ ;
3. utiliser la stricte croissance de l'exponentielle : les exposants se comparent dans le même sens ;
4. conclure et vérifier la solution trouvée.

**Pièges à éviter.** Écrire $\mathrm{e}^{x+y}=\mathrm{e}^x+\mathrm{e}^y$ ou $\mathrm{e}^{x-y}=\mathrm{e}^x-\mathrm{e}^y$ ; confondre $\mathrm{e}^{x^2}$ et $\big(\mathrm{e}^{x}\big)^2=\mathrm{e}^{2x}$ ; croire que $2\mathrm{e}^x=\mathrm{e}^{2x}$ ; écrire $\mathrm{e}^0=0$ au lieu de $1$ ; oublier que $\mathrm{e}^{-x}$ est l'inverse de $\mathrm{e}^x$ et non son opposé ; appliquer la stricte croissance sans avoir isolé une exponentielle de chaque côté.`,
  },
  "1re-geometrie-reperee-p1": {
    title: r`Vecteur normal et équation cartésienne d'une droite`,
    kind: "cours",
    body: r`**Vecteur normal à une droite.** Le plan est muni d'un repère orthonormé $(O\,;\vec{i},\vec{j})$. Un vecteur $\vec{n}$ non nul est un **vecteur normal** à une droite $d$ lorsqu'il est orthogonal à un vecteur directeur $\vec{u}$ de $d$ ; il est alors orthogonal à tous les vecteurs directeurs de $d$.

**Propriété.** Soit $d$ une droite de vecteur directeur $\vec{u}\binom{\alpha}{\beta}$ et $\vec{n}$ un vecteur non nul. Alors $\vec{n}$ est normal à $d$ si, et seulement si, $\vec{n}\cdot\vec{u}=0$. Le vecteur $\vec{v}\binom{-\beta}{\alpha}$ est normal à $d$ puisque $(-\beta)\alpha+\alpha\beta=0$, et tous les vecteurs normaux à $d$ sont les multiples non nuls de $\vec{v}$ : la direction normale est unique, mais aucun vecteur normal ne l'est.

**Exemple.** La droite $d$ passe par $A(1\,;\,2)$ et $B(4\,;\,6)$, donc $\vec{u}=\overrightarrow{AB}\binom{3}{4}$ la dirige. Le vecteur $\vec{n}\binom{-4}{3}$ vérifie $\vec{n}\cdot\vec{u}=-12+12=0$ : il est normal à $d$. Les vecteurs $2\vec{n}\binom{-8}{6}$ et $-\vec{n}\binom{4}{-3}$ le sont aussi. En revanche, $\binom{4}{3}$ n'est pas normal à $d$, car $4\times 3+3\times 4=24\neq 0$.

**Équation cartésienne et vecteur normal.** Soit $d$ une droite, $A(x_A\,;\,y_A)$ un point de $d$ et $\vec{n}\binom{a}{b}$ un vecteur normal à $d$, avec $(a\,;\,b)\neq(0\,;\,0)$. Un point $M(x\,;\,y)$ appartient à $d$ si, et seulement si, le vecteur $\overrightarrow{AM}\binom{x-x_A}{y-y_A}$ est orthogonal à $\vec{n}$ :
$$M\in d \iff \vec{n}\cdot\overrightarrow{AM}=0 \iff a(x-x_A)+b(y-y_A)=0 \iff ax+by+c=0,$$
où $c=-ax_A-by_A$. Réciproquement, toute équation $ax+by+c=0$ avec $(a\,;\,b)\neq(0\,;\,0)$ définit une droite, de vecteur normal $\vec{n}\binom{a}{b}$ et de vecteur directeur $\vec{u}\binom{-b}{a}$. Une même droite possède une infinité d'équations cartésiennes : on passe de l'une à l'autre en multipliant $a$, $b$ et $c$ par un même réel non nul.

**Exemple.** La droite $d$ passant par $A(2\,;\,3)$ et de vecteur normal $\vec{n}\binom{1}{-2}$ a pour équation $1(x-2)-2(y-3)=0$, soit $x-2y+4=0$. On vérifie que $2-2\times 3+4=0$. À l'inverse, l'équation $3x+4y-5=0$ donne immédiatement $\vec{n}\binom{3}{4}$ et $\vec{u}\binom{-4}{3}$ ; le point $B(3\,;\,-1)$ appartient à la droite car $3\times 3+4\times(-1)-5=0$.

**Lien avec l'équation réduite.** Si $b\neq 0$, on divise par $b$ : $y=-\dfrac{a}{b}x-\dfrac{c}{b}$. En posant $m=-\dfrac{a}{b}$ et $p=-\dfrac{c}{b}$, on obtient l'équation réduite $y=mx+p$, de vecteur directeur $\binom{1}{m}$ et de vecteur normal $\binom{m}{-1}$. Si $b=0$, alors $a\neq 0$ et l'équation devient $x=-\dfrac{c}{a}$ : c'est une droite verticale, sans pente, de vecteur directeur $\binom{0}{1}$ et de vecteur normal $\binom{1}{0}$.

**Exemple.** L'équation $2x-3y+5=0$ donne $y=\dfrac{2}{3}x+\dfrac{5}{3}$ : la pente est $m=\dfrac{2}{3}$, un vecteur directeur est $\binom{3}{2}$ et un vecteur normal est $\binom{2}{-3}$. L'équation $y=-\dfrac{1}{4}x+7$ devient $x+4y-28=0$, de vecteur normal $\binom{1}{4}$ et de vecteur directeur $\binom{-4}{1}$.

**Méthode pratique.** Pour déterminer une équation cartésienne de la droite passant par $A(x_A\,;\,y_A)$ et de vecteur normal $\vec{n}\binom{a}{b}$ : écrire $a(x-x_A)+b(y-y_A)=0$, développer, puis contrôler que les coordonnées de $A$ annulent l'équation obtenue. Pour obtenir un vecteur normal à partir d'un vecteur directeur $\binom{\alpha}{\beta}$, échanger les coordonnées et changer l'un des deux signes : $\binom{-\beta}{\alpha}$ ou $\binom{\beta}{-\alpha}$.

**Parallélisme et orthogonalité.** Soient $d\colon ax+by+c=0$ et $d'\colon a'x+b'y+c'=0$, de vecteurs normaux $\vec{n}\binom{a}{b}$ et $\vec{n}'\binom{a'}{b'}$.
- $d$ et $d'$ sont parallèles si, et seulement si, $\vec{n}$ et $\vec{n}'$ sont colinéaires, soit $ab'-a'b=0$ ; les couples $(a\,;\,b)$ et $(a'\,;\,b')$ sont alors proportionnels. Elles sont confondues si, de plus, les triples $(a\,;\,b\,;\,c)$ et $(a'\,;\,b'\,;\,c')$ sont proportionnels, et strictement parallèles sinon.
- $d$ et $d'$ sont perpendiculaires si, et seulement si, $\vec{n}\cdot\vec{n}'=aa'+bb'=0$.
- Si $ab'-a'b\neq 0$, les droites sont sécantes en un unique point, dont les coordonnées sont la solution du système formé par les deux équations.

**Exemple.** Les droites $d_1\colon 2x-3y+1=0$ et $d_2\colon -4x+6y+5=0$ vérifient $2\times 6-(-3)\times(-4)=12-12=0$ : elles sont parallèles. Elles sont strictement parallèles, car le point $(1\,;\,1)$ vérifie $2-3+1=0$ mais pas $-4+6+5=7\neq 0$. La droite $d_3\colon 3x+2y-7=0$ est perpendiculaire à $d_1$, car $2\times 3+(-3)\times 2=0$. Le système formé par $d_1$ et $d_3$ donne $x=\dfrac{19}{13}$ et $y=\dfrac{17}{13}$ : on contrôle que $2\times\dfrac{19}{13}-3\times\dfrac{17}{13}+1=0$ et $3\times\dfrac{19}{13}+2\times\dfrac{17}{13}-7=0$.

**Pièges à éviter.** Dans $ax+by+c=0$, le vecteur normal est $\binom{a}{b}$ et un vecteur directeur est $\binom{-b}{a}$ : ne pas confondre avec l'équation réduite $y=mx+p$, où un vecteur normal est $\binom{m}{-1}$. Deux droites parallèles ont des coefficients $(a\,;\,b)$ proportionnels, pas nécessairement égaux. Enfin, la traduction de l'orthogonalité par la nullité du produit scalaire suppose le repère orthonormé.`,
  },
  "1re-geometrie-reperee-p2": {
    title: r`Projeté orthogonal d'un point sur une droite`,
    kind: "cours",
    body: r`**Projeté orthogonal sur une droite.** Soit $d$ une droite et $M$ un point du plan. Le **projeté orthogonal** de $M$ sur $d$ est l'unique point $H$ tel que $H\in d$ et $(MH)\perp d$. Il est caractérisé par $H\in d$ et $\overrightarrow{MH}\cdot\vec{u}=0$, où $\vec{u}$ est un vecteur directeur de $d$ ; de façon équivalente, $\overrightarrow{MH}$ est colinéaire à un vecteur normal $\vec{n}$ de $d$. Si $M\in d$, alors $H=M$.

L'existence et l'unicité se lisent sur les équations : si $d\colon ax+by+c=0$ et $\vec{n}\binom{a}{b}$, les points de la perpendiculaire à $d$ passant par $M$ s'écrivent $M+t\vec{n}$, et un seul d'entre eux appartient à $d$. De plus, le projeté de $M$ sur $d$ ne change pas si l'on remplace $M$ par un autre point de la demi-droite issue de $H$ passant par $M$.

**Exemple.** Soit $d\colon y=x$ et $M(4\,;\,0)$. Le point $H(2\,;\,2)$ appartient à $d$, et $\overrightarrow{MH}\binom{-2}{2}$ vérifie $\overrightarrow{MH}\cdot\binom{1}{1}=-2+2=0$, où $\binom{1}{1}$ dirige $d$. Donc $H(2\,;\,2)$ est le projeté orthogonal de $M$ sur $d$.

**Calcul par la normale.** Soit $d\colon ax+by+c=0$, $\vec{n}\binom{a}{b}$ un vecteur normal et $M(x_0\,;\,y_0)$. Le projeté orthogonal $H$ de $M$ sur $d$ s'écrit $H=M+t\vec{n}$ pour un certain réel $t$. La condition $H\in d$ donne
$$a(x_0+ta)+b(y_0+tb)+c=0 \iff t(a^2+b^2)=-(ax_0+by_0+c) \iff t=-\dfrac{ax_0+by_0+c}{a^2+b^2}.$$
Ainsi $H$ a pour coordonnées $(x_0+ta\,;\,y_0+tb)$ avec cette valeur de $t$. Le dénominateur $a^2+b^2$ n'est jamais nul puisque $(a\,;\,b)\neq(0\,;\,0)$.

**Exemple.** Soit $d\colon 2x-y+1=0$ et $M(3\,;\,2)$. Ici $\vec{n}\binom{2}{-1}$, $a^2+b^2=5$ et $ax_0+by_0+c=6-2+1=5$, donc $t=-\dfrac{5}{5}=-1$. Ainsi $H(3-2\,;\,2+1)=(1\,;\,3)$. Vérification : $2\times 1-3+1=0$, donc $H\in d$, et $\overrightarrow{MH}\binom{-2}{1}$ est colinéaire à $\vec{n}\binom{2}{-1}$.

**Méthode pratique.** On peut aussi déterminer l'équation de la droite $\Delta$ perpendiculaire à $d$ passant par $M$, puis résoudre le système formé par les équations de $d$ et de $\Delta$. Pour $d\colon 2x-y+1=0$ et $M(3\,;\,2)$, la droite $\Delta$ a pour vecteur directeur $\binom{2}{-1}$, donc pour vecteur normal $\binom{1}{2}$ ; son équation est $(x-3)+2(y-2)=0$, soit $x+2y-7=0$. Le système $2x-y+1=0$ et $x+2y-7=0$ redonne bien $H(1\,;\,3)$. Avec l'équation réduite $d\colon y=mx+p$, on peut aussi écrire $H=M+t\binom{-m}{1}$ et imposer $H\in d$.

**Interprétation géométrique et distance minimale.** Soit $H$ le projeté orthogonal de $M$ sur $d$. Pour tout point $K$ de $d$, le triangle $MHK$ est rectangle en $H$ lorsque $K\neq H$, donc par le théorème de Pythagore $MK^2=MH^2+HK^2\geq MH^2$, avec égalité si, et seulement si, $K=H$. Ainsi $H$ est l'unique point de $d$ qui minimise la distance à $M$, et cette distance minimale vaut $MH$ : on l'appelle **distance du point $M$ à la droite $d$**.

**Exemple.** Avec $d\colon 2x-y+1=0$, $M(3\,;\,2)$ et $H(1\,;\,3)$, on a $MH=\sqrt{(-2)^2+1^2}=\sqrt{5}$. Le point $K(0\,;\,1)$ appartient à $d$ et $MK=\sqrt{(0-3)^2+(1-2)^2}=\sqrt{10}>\sqrt{5}$. Pour tout $K\in d$, on a donc $MK\geq\sqrt{5}$, avec égalité seulement en $K=H$.

**Pièges à éviter.** Le projeté orthogonal sur une droite est un point de la droite, pas le vecteur $\overrightarrow{MH}$. Dans la formule de $t$, le signe moins et le dénominateur $a^2+b^2$ sont essentiels : écrire $t=ax_0+by_0+c$ ou diviser par $a+b$ est faux. Enfin, lorsque $M$ appartient à $d$, le projeté est $M$ lui-même et la distance minimale est nulle.`,
  },
  "1re-geometrie-reperee-p3": {
    title: r`Distance d'un point à une droite et applications`,
    kind: "cours",
    body: r`**Définition et formule.** Soit $d$ une droite et $M$ un point. La **distance du point $M$ à la droite $d$**, notée $d(M,d)$, est la longueur $MH$, où $H$ est le projeté orthogonal de $M$ sur $d$. Si $d$ a pour équation cartésienne $ax+by+c=0$ et $M$ pour coordonnées $(x_0\,;\,y_0)$, alors
$$d(M,d)=\dfrac{\lvert ax_0+by_0+c\rvert}{\sqrt{a^2+b^2}}.$$
Le numérateur est la valeur absolue de $ax_0+by_0+c$ ; le dénominateur est la norme $\lVert\vec{n}\rVert$ du vecteur normal $\vec{n}\binom{a}{b}$.

**Justification.** Écrivons $H=M+t\vec{n}$ avec $t=-\dfrac{ax_0+by_0+c}{a^2+b^2}$, unique réel tel que $H\in d$. Alors $\overrightarrow{MH}=t\vec{n}$, donc $MH=\lvert t\rvert\sqrt{a^2+b^2}=\dfrac{\lvert ax_0+by_0+c\rvert}{a^2+b^2}\sqrt{a^2+b^2}$, ce qui donne la formule. Le signe de $ax_0+by_0+c$ n'intervient pas dans la distance.

**Exemple.** La distance de $A(1\,;\,2)$ à $d\colon 3x-4y+2=0$ vaut $\dfrac{\lvert 3-8+2\rvert}{\sqrt{9+16}}=\dfrac{3}{5}=0{,}6$. Pour $d'\colon 3x-4y-7=0$, on obtient $\dfrac{\lvert 3-8-7\rvert}{5}=\dfrac{12}{5}=2{,}4$. Si $M$ appartient à la droite, alors $ax_M+by_M+c=0$ et $d(M,d)=0$.

Avec une équation réduite $d\colon y=mx+p$, on écrit $mx-y+p=0$ et
$$d(M,d)=\dfrac{\lvert mx_0-y_0+p\rvert}{\sqrt{m^2+1}}.$$

**Configurations classiques et aire d'un triangle.** La distance entre deux droites parallèles $d\colon ax+by+c=0$ et $d'\colon ax+by+c'=0$, de même vecteur normal, vaut $\dfrac{\lvert c-c'\rvert}{\sqrt{a^2+b^2}}$ : si $M(x_0\,;\,y_0)\in d$, alors $ax_0+by_0=-c$, et $d(M,d')$ ne dépend pas de $M$. Il faut d'abord ramener les deux équations à des coefficients $(a\,;\,b)$ identiques. Dans un triangle $ABC$, la hauteur issue de $C$ est la distance de $C$ à la droite $(AB)$, donc l'aire vaut $\mathcal{A}=\dfrac{1}{2}\times AB\times d(C,(AB))$.

**Exemple.** Pour $d_1\colon 2x-3y+4=0$ et $d_2\colon -4x+6y-1=0$, on réécrit $d_1\colon 4x-6y+8=0$ et $d_2\colon 4x-6y+1=0$. La distance entre ces droites parallèles vaut $\dfrac{\lvert 8-1\rvert}{\sqrt{16+36}}=\dfrac{7}{2\sqrt{13}}=\dfrac{7\sqrt{13}}{26}$.

**Exemple.** Avec $A(0\,;\,0)$, $B(3\,;\,4)$ et $C(-1\,;\,2)$, la droite $(AB)$ a pour vecteur normal $\binom{4}{-3}$ et passe par l'origine, donc a pour équation $4x-3y=0$. On obtient $AB=5$, $d(C,(AB))=\dfrac{\lvert -4-6\rvert}{5}=2$ et $\mathcal{A}=\dfrac{1}{2}\times 5\times 2=5$.

**Pièges à éviter.** Oublier la valeur absolue au numérateur donnerait une distance négative ; oublier la racine carrée au dénominateur ou écrire $a^2+b^2$ au lieu de $\sqrt{a^2+b^2}$ est l'erreur la plus fréquente. Dans une équation comme $-2x+3y-1=0$, il faut prendre $a=-2$, $b=3$, $c=-1$ : changer globalement le signe de l'équation ne change pas la distance, mais modifier un seul signe la change.

**Inégalités, bandes et demi-plans.** Pour tous points $M$ et $N$ et toute droite $d$, on a $\lvert d(M,d)-d(N,d)\rvert\leq MN$. En effet, si $H$ est le projeté orthogonal de $M$ sur $d$ et $N'$ celui de $N$, alors $d(M,d)\leq MN'\leq MN+NN'=MN+d(N,d)$, et l'inégalité s'obtient en échangeant $M$ et $N$. Par ailleurs, pour $r>0$, l'ensemble des points $M$ tels que $d(M,d)\leq r$ est la bande fermée de largeur $2r$ délimitée par les deux parallèles à $d$ situées à distance $r$ de part et d'autre. Enfin, l'expression $ax+by+c$ garde un signe constant sur chaque demi-plan ouvert délimité par $d$.

**Exemple.** Pour tout réel $m$, la distance de $O(0\,;\,0)$ à $d_m\colon mx-y+2m=0$ vaut $\dfrac{2\lvert m\rvert}{\sqrt{m^2+1}}$. On a $0\leq d(O,d_m)<2$ pour tout $m$, car $\dfrac{m^2}{m^2+1}<1$. La valeur $2$ n'est jamais atteinte, mais elle est approchée d'aussi près que l'on veut quand $\lvert m\rvert$ devient grand. Géométriquement, toutes les droites $d_m$ passent par $A(-2\,;\,0)$ et la distance de $O$ à une droite passant par $A$ est majorée par $OA=2$, ce qui est le théorème de Pythagore dans le triangle rectangle $OHA$.

**Méthode pratique.** Pour calculer une distance à une droite : mettre l'équation de la droite sous forme $ax+by+c=0$, repérer $a$, $b$, $c$ sans erreur de signe, calculer $ax_0+by_0+c$, prendre la valeur absolue, puis diviser par $\sqrt{a^2+b^2}$. Pour deux droites parallèles, commencer par multiplier l'une des équations pour avoir les mêmes coefficients $(a\,;\,b)$, puis appliquer $\dfrac{\lvert c-c'\rvert}{\sqrt{a^2+b^2}}$.`,
  },
  "1re-geometrie-reperee-p4": {
    title: r`Ensembles de points et problèmes de synthèse`,
    kind: "cours",
    body: r`**Équidistance et médiatrice.** Pour deux points distincts $A$ et $B$, l'ensemble des points $M$ tels que $MA=MB$ est la **médiatrice** du segment $[AB]$ : c'est la droite perpendiculaire à $(AB)$ passant par le milieu $I$ de $[AB]$.

Avec $A(x_A\,;\,y_A)$ et $B(x_B\,;\,y_B)$, l'égalité $MA=MB$ équivaut, en élevant au carré, à
$$(x-x_A)^2+(y-y_A)^2=(x-x_B)^2+(y-y_B)^2.$$
Les termes $x^2$ et $y^2$ disparaissent : en développant,
$$2(x_B-x_A)x+2(y_B-y_A)y+x_A^2+y_A^2-x_B^2-y_B^2=0.$$
On obtient bien l'équation d'une droite, dont un vecteur normal est $2\overrightarrow{AB}$.

**Exemple.** Pour $A(1\,;\,2)$ et $B(4\,;\,-2)$, l'équation devient $6x-8y+1+4-16-4=0$, soit $6x-8y-15=0$, ou encore $3x-4y-\dfrac{15}{2}=0$. Le milieu $I\left(\dfrac{5}{2}\,;\,0\right)$ la vérifie : $3\times\dfrac{5}{2}-0-\dfrac{15}{2}=0$. Le vecteur normal $\binom{3}{-4}$ est colinéaire à $\overrightarrow{AB}\binom{3}{-4}$, donc la droite est perpendiculaire à $(AB)$.

**Équation de cercle et reconnaissance.** Le cercle $\mathcal{C}$ de centre $\Omega(x_0\,;\,y_0)$ et de rayon $r>0$ est l'ensemble des points $M(x\,;\,y)$ tels que $M\Omega=r$, soit
$$(x-x_0)^2+(y-y_0)^2=r^2.$$
En développant, on obtient une équation de la forme $x^2+y^2+\alpha x+\beta y+\gamma=0$. Réciproquement, en complétant les carrés,
$$\left(x+\dfrac{\alpha}{2}\right)^2+\left(y+\dfrac{\beta}{2}\right)^2=\dfrac{\alpha^2+\beta^2-4\gamma}{4}.$$
Posons $\delta=\alpha^2+\beta^2-4\gamma$. Si $\delta>0$, l'ensemble est le cercle de centre $\left(-\dfrac{\alpha}{2}\,;\,-\dfrac{\beta}{2}\right)$ et de rayon $\dfrac{\sqrt{\delta}}{2}$. Si $\delta=0$, l'ensemble se réduit au point $\left(-\dfrac{\alpha}{2}\,;\,-\dfrac{\beta}{2}\right)$. Si $\delta<0$, l'ensemble est vide, car une somme de deux carrés ne peut être strictement négative.

**Exemple.** L'équation $x^2+y^2-4x+6y-12=0$ donne $\alpha=-4$, $\beta=6$, $\gamma=-12$, donc $\delta=16+36+48=100>0$. En complétant le carré : $(x-2)^2-4+(y+3)^2-9-12=0$, soit $(x-2)^2+(y+3)^2=25$. C'est le cercle de centre $\Omega(2\,;\,-3)$ et de rayon $5$.

**Parabole et ensemble défini par une équidistance.** Soit $F$ un point et $\mathcal{D}$ une droite ne passant pas par $F$. L'ensemble des points $M$ tels que $MF=d(M,\mathcal{D})$ est une **parabole** de foyer $F$ et de directrice $\mathcal{D}$.

**Exemple.** Prenons $F\left(0\,;\,\dfrac{1}{4}\right)$ et $\mathcal{D}\colon y=-\dfrac{1}{4}$. Pour $M(x\,;\,y)$, la condition $MF=d(M,\mathcal{D})$ s'écrit
$$\sqrt{x^2+\left(y-\dfrac{1}{4}\right)^2}=\left\lvert y+\dfrac{1}{4}\right\rvert.$$
Les deux membres étant positifs, on élève au carré : $x^2+y^2-\dfrac{1}{2}y+\dfrac{1}{16}=y^2+\dfrac{1}{2}y+\dfrac{1}{16}$, soit $x^2=y$, c'est-à-dire $y=x^2$. Plus généralement, la parabole $y=ax^2$ avec $a\neq 0$ a pour foyer $\left(0\,;\,\dfrac{1}{4a}\right)$ et pour directrice la droite d'équation $y=-\dfrac{1}{4a}$ ; son sommet est l'origine et l'axe des ordonnées est son axe de symétrie.

**Intersections d'un cercle ou d'une parabole avec une droite.** Soit $\mathcal{C}$ un cercle de centre $\Omega$ et de rayon $r>0$, et $d$ une droite. En comparant $d(\Omega,d)$ à $r$ : si $d(\Omega,d)>r$, l'intersection est vide ; si $d(\Omega,d)=r$, la droite est tangente à $\mathcal{C}$ en l'unique point $H$, projeté orthogonal de $\Omega$ sur $d$ ; si $d(\Omega,d)<r$, la droite coupe le cercle en deux points. Pour une parabole $y=x^2$ et une droite $d\colon y=mx+p$, on résout $x^2=mx+p$, soit $x^2-mx-p=0$, de discriminant $\Delta=m^2+4p$ : deux points si $\Delta>0$, tangence si $\Delta=0$, aucune intersection si $\Delta<0$.

**Exemple.** Le cercle $x^2+y^2=25$ et la droite $y=x+1$ donnent $x^2+(x+1)^2=25$, soit $x^2+x-12=0$, de racines $3$ et $-4$ : les points d'intersection sont $(3\,;\,4)$ et $(-4\,;\,-3)$. Pour $d'\colon 3x+4y-25=0$, la distance de $O$ à $d'$ vaut $\dfrac{25}{5}=5=r$ : la droite est tangente au cercle, et le point de contact s'obtient avec $t=-\dfrac{-25}{25}=1$, d'où $H(3\,;\,4)$.

**Exemple.** Pour la parabole $y=x^2$ et la droite $y=2x+3$ : $x^2-2x-3=0$, de racines $3$ et $-1$, d'où les points $(3\,;\,9)$ et $(-1\,;\,1)$. Avec $y=2x-1$ : $x^2-2x+1=(x-1)^2=0$, la droite est tangente au point $(1\,;\,1)$. Avec $y=2x-2$ : $x^2-2x+2=0$, de discriminant $-4<0$, il n'y a aucune intersection.

**Problèmes de synthèse.** De nombreux problèmes de lieux géométriques se ramènent à une équation : $MA=MB$ donne une droite, $M\Omega=r$ donne un cercle, $MF=d(M,\mathcal{D})$ donne une parabole. De même, si $I$ est le milieu de $[AB]$, la relation $MA^2+MB^2=2MI^2+\dfrac{AB^2}{2}$ montre que l'ensemble des points $M$ tels que $MA^2+MB^2=k$ est un cercle de centre $I$ lorsque $k>\dfrac{AB^2}{2}$, réduit à $I$ lorsque $k=\dfrac{AB^2}{2}$, et vide sinon.

**Exemple.** Avec $A(1\,;\,0)$ et $B(5\,;\,0)$, cherchons $M(x\,;\,y)$ tel que $MA^2+MB^2=26$. On développe : $(x-1)^2+y^2+(x-5)^2+y^2=26$, soit $2x^2-12x+26+2y^2=26$, c'est-à-dire $x^2-6x+y^2=0$, ou encore $(x-3)^2+y^2=9$. L'ensemble est le cercle de centre $I(3\,;\,0)$ et de rayon $3$. On contrôle avec la relation générale : $AB=4$, donc $\dfrac{AB^2}{2}=8$ et $MI^2=\dfrac{26-8}{2}=9$.

**Méthode pratique.** Pour déterminer un ensemble de points défini par une condition de distance : choisir un repère orthonormé adapté et nommer $M(x\,;\,y)$ ; traduire la condition par une égalité de carrés de distances, en élevant au carré des quantités positives ; développer et réduire ; reconnaître la nature de l'ensemble (droite, cercle, parabole, point isolé ou ensemble vide) en complétant les carrés.

**Pièges à éviter.** Élever au carré n'est une équivalence que si les deux membres sont positifs : une distance et une valeur absolue le sont, ce qui légitime l'opération. Une équation $x^2+y^2+\alpha x+\beta y+\gamma=0$ n'est pas toujours celle d'un cercle : il faut vérifier que $\alpha^2+\beta^2-4\gamma>0$. Pour $MA^2+MB^2=k$, le centre est le milieu $I$ de $[AB]$, pas $A$ ni $B$. Enfin, une droite peut couper une parabole en deux points, en un seul point ou en aucun point : le discriminant tranche.`,
  },
  "1re-geometrie-reperee-p5": {
    title: r`Approfondissement — configurations repérées`,
    kind: "approfondissement",
    body: r`**Points équidistants de l'axe des abscisses et d'un point donné.** Dans un repère orthonormé, cherchons l'ensemble $\mathcal{P}$ des points $M(x\,;\,y)$ équidistants de l'axe des abscisses $\mathcal{D}\colon y=0$ et d'un point fixé $F(a\,;\,b)$. La distance de $M$ à $\mathcal{D}$ vaut $\lvert y\rvert$, et $MF=\sqrt{(x-a)^2+(y-b)^2}$. La condition s'écrit donc
$$\lvert y\rvert=\sqrt{(x-a)^2+(y-b)^2}.$$
Les deux membres sont positifs ; en élevant au carré : $y^2=(x-a)^2+y^2-2by+b^2$, d'où
$$(x-a)^2=2by-b^2=2b\left(y-\dfrac{b}{2}\right).$$
Si $b\neq 0$, cela équivaut à $y=\dfrac{b}{2}+\dfrac{(x-a)^2}{2b}$ : c'est une parabole de sommet $S\left(a\,;\,\dfrac{b}{2}\right)$ et d'axe de symétrie la droite $x=a$, tournée vers le haut si $b>0$ et vers le bas si $b<0$. Si $b=0$, c'est-à-dire si $F$ appartient à l'axe des abscisses, l'équation devient $(x-a)^2=0$ : l'ensemble est la droite $x=a$, perpendiculaire à l'axe en $F$.

**Exemple.** Pour $F(0\,;\,2)$, on obtient $x^2=4y-4$, soit $y=\dfrac{x^2}{4}+1$, parabole de sommet $S(0\,;\,1)$. Le point $M(2\,;\,2)$ vérifie bien la condition : sa distance à l'axe vaut $2$ et $MF=\sqrt{2^2+0^2}=2$. Aucun point d'ordonnée négative ne convient, car $y=\dfrac{x^2}{4}+1\geq 1$. Pour $F(1\,;\,-2)$, on obtient $(x-1)^2=-4y-4$, soit $y=-1-\dfrac{(x-1)^2}{4}$ : parabole de sommet $(1\,;\,-1)$ tournée vers le bas.

**Intersection d'une parabole avec une droite parallèle à un axe.** Considérons la parabole $\mathcal{P}$ d'équation $y=a(x-\alpha)^2+\beta$ avec $a\neq 0$. Une droite verticale $x=k$ la rencontre en un unique point, d'ordonnée $a(k-\alpha)^2+\beta$ : chaque abscisse détermine au plus une ordonnée. Une droite horizontale $y=h$ la rencontre lorsque $a(x-\alpha)^2=h-\beta$, soit $(x-\alpha)^2=\dfrac{h-\beta}{a}$. En posant $q=\dfrac{h-\beta}{a}$ : si $q>0$, il y a deux points d'intersection, d'abscisses $\alpha-\sqrt{q}$ et $\alpha+\sqrt{q}$ ; si $q=0$, un seul point, le sommet $(\alpha\,;\,\beta)$, et la droite est tangente à la parabole en ce sommet ; si $q<0$, aucun point. Le nombre de solutions dépend donc du signe de $a$ et de la position de $h$ par rapport à $\beta$. En particulier, la directrice associée à la parabole est parallèle à l'axe des abscisses et ne la rencontre jamais.

**Exemple.** Pour $\mathcal{P}\colon y=2(x-1)^2-3$, le sommet est $(1\,;\,-3)$ et la parabole s'ouvre vers le haut. La droite $y=5$ donne $2(x-1)^2=8$, soit $(x-1)^2=4$, d'où $x=3$ ou $x=-1$ : les points sont $(3\,;\,5)$ et $(-1\,;\,5)$. La droite $y=-3$ donne $(x-1)^2=0$ : tangence au sommet $(1\,;\,-3)$. La droite $y=-4$ donne $(x-1)^2=-\dfrac{1}{2}$, sans solution. La droite $x=4$ donne l'unique point $(4\,;\,15)$.

**Optimisation de distances.** Pour trouver le point $M$ d'une droite $d$ qui minimise $MA+MB$, avec $A$ et $B$ du même côté de $d$, on construit le symétrique $A'$ de $A$ par rapport à $d$. Pour tout $M\in d$, $MA=MA'$, donc $MA+MB=MA'+MB\geq A'B$, avec égalité si, et seulement si, $M$ appartient au segment $[A'B]$. Le minimum vaut $A'B$ et est atteint au point d'intersection de $(A'B)$ avec $d$. Pour minimiser une distance $MN$ où $N$ est fixé et $M$ décrit une courbe, on minimise plutôt $MN^2$, qui varie dans le même sens et évite les racines carrées.

**Exemple.** Soient $A(0\,;\,1)$, $B(4\,;\,3)$ et $M$ un point de l'axe des abscisses. Le symétrique de $A$ par rapport à cet axe est $A'(0\,;\,-1)$. La droite $(A'B)$ a pour coefficient directeur $\dfrac{3-(-1)}{4-0}=1$ et pour équation $y=x-1$ ; elle coupe l'axe des abscisses en $M(1\,;\,0)$. Le minimum de $MA+MB$ vaut $A'B=\sqrt{4^2+4^2}=4\sqrt{2}$, atteint uniquement en $M(1\,;\,0)$. On contrôle : $MA=\sqrt{1^2+1^2}=\sqrt{2}$ et $MB=\sqrt{3^2+3^2}=3\sqrt{2}$.

**Exemple.** Soit $\mathcal{P}\colon y=x^2$ et $A(0\,;\,2)$. Pour $M(t\,;\,t^2)\in\mathcal{P}$, on a $AM^2=t^2+(t^2-2)^2=t^4-3t^2+4$. En posant $X=t^2\geq 0$, $AM^2=X^2-3X+4=\left(X-\dfrac{3}{2}\right)^2+\dfrac{7}{4}$. Le minimum est $\dfrac{7}{4}$, atteint pour $X=\dfrac{3}{2}$, c'est-à-dire $t=\pm\sqrt{\dfrac{3}{2}}$. La distance minimale de $A$ à $\mathcal{P}$ vaut donc $\dfrac{\sqrt{7}}{2}$, atteinte aux points $\left(\sqrt{\dfrac{3}{2}}\,;\,\dfrac{3}{2}\right)$ et $\left(-\sqrt{\dfrac{3}{2}}\,;\,\dfrac{3}{2}\right)$.

**Du problème géométrique à la fonction.** Dans une optimisation de distance, on paramètre le point mobile, on exprime le carré de la distance en fonction du paramètre, puis on étudie le trinôme obtenu. Il faut toujours vérifier que l'extremum du trinôme est atteint sur l'intervalle de variation du paramètre. Par exemple, si l'on avait trouvé $X=-\dfrac{3}{2}$ avec la contrainte $X=t^2\geq 0$, le minimum sur cet intervalle aurait été atteint en $X=0$.

**Exemple.** Pour la distance de $O$ aux droites $d_m\colon mx-y+2m=0$, la quantité $\dfrac{2\lvert m\rvert}{\sqrt{m^2+1}}$ est toujours strictement inférieure à $2$ et s'en approche d'aussi près que l'on veut quand $\lvert m\rvert$ devient grand : il n'y a pas de maximum, seulement une borne supérieure, atteinte à la limite par la droite verticale $x=-2$.

**Méthode pratique.** Pour étudier une configuration repérée : faire un schéma, choisir un repère orthonormé bien placé, introduire les coordonnées d'un point mobile $M(x\,;\,y)$ ou d'un paramètre $t$, traduire chaque condition géométrique (distance, orthogonalité, appartenance) par une équation, puis identifier l'ensemble obtenu. Pour une optimisation, majorer ou minorer une quantité positive en élevant au carré, et préciser toujours le cas d'égalité.

**Pièges à éviter.** L'équation $(x-a)^2=2b\left(y-\dfrac{b}{2}\right)$ suppose $b\neq 0$ : traiter le cas $b=0$ à part. Élever au carré une égalité entre deux quantités de signes inconnus peut ajouter des solutions parasites ; ici $\lvert y\rvert\geq 0$ et une distance est positive, ce qui rend l'opération légitime. Enfin, un minimum d'une fonction peut être atteint en un point où la dérivée ne s'annule pas si l'extremum du trinôme sort de l'intervalle autorisé.`,
  },
  "1re-geometrie-reperee-p6": {
    title: r`Formulaire — géométrie repérée`,
    kind: "formulaire",
    body: r`**Vecteurs normaux et équations de droites.** Dans un repère orthonormé, une droite $d$ d'équation cartésienne $ax+by+c=0$, avec $(a\,;\,b)\neq(0\,;\,0)$, admet pour vecteur normal $\vec{n}\binom{a}{b}$ et pour vecteur directeur $\vec{u}\binom{-b}{a}$. La droite passant par $A(x_A\,;\,y_A)$ et de vecteur normal $\vec{n}\binom{a}{b}$ a pour équation $a(x-x_A)+b(y-y_A)=0$, soit $ax+by+c=0$ avec $c=-ax_A-by_A$.
- Un vecteur $\vec{n}$ est normal à $d$ si, et seulement si, $\vec{n}\cdot\vec{u}=0$ pour un vecteur directeur $\vec{u}$ de $d$.
- Équation réduite, lorsque $b\neq 0$ : $y=mx+p$ avec $m=-\dfrac{a}{b}$ et $p=-\dfrac{c}{b}$ ; vecteur directeur $\binom{1}{m}$, vecteur normal $\binom{m}{-1}$.
- Droite verticale, lorsque $b=0$ : $x=-\dfrac{c}{a}$ ; vecteur directeur $\binom{0}{1}$, vecteur normal $\binom{1}{0}$.
- Toutes les équations d'une même droite s'obtiennent en multipliant $a$, $b$ et $c$ par un même réel non nul.
- Formulations types : « déterminer une équation cartésienne de la droite passant par $A$ et de vecteur normal $\vec{n}$ », « donner un vecteur normal et un vecteur directeur de la droite d'équation $ax+by+c=0$ ».

**Positions relatives de deux droites.** Soient $d\colon ax+by+c=0$ et $d'\colon a'x+b'y+c'=0$.
- $d$ et $d'$ sont parallèles si, et seulement si, $ab'-a'b=0$ ; elles sont confondues si les triples $(a\,;\,b\,;\,c)$ et $(a'\,;\,b'\,;\,c')$ sont proportionnels, strictement parallèles sinon.
- $d$ et $d'$ sont perpendiculaires si, et seulement si, $aa'+bb'=0$.
- Si $ab'-a'b\neq 0$, les droites sont sécantes en un unique point, solution du système formé par leurs deux équations.
- Distance entre deux droites parallèles $ax+by+c=0$ et $ax+by+c'=0$ : $\dfrac{\lvert c-c'\rvert}{\sqrt{a^2+b^2}}$, après avoir égalisé les coefficients $(a\,;\,b)$.

**Projeté orthogonal d'un point sur une droite.** Soit $d\colon ax+by+c=0$, $M(x_0\,;\,y_0)$ et $\vec{n}\binom{a}{b}$. Le projeté orthogonal $H$ de $M$ sur $d$ est l'unique point tel que $H\in d$ et $\overrightarrow{MH}$ colinéaire à $\vec{n}$. On l'obtient par $H=M+t\vec{n}$ avec
$$t=-\dfrac{ax_0+by_0+c}{a^2+b^2}, \qquad H\left(x_0-\dfrac{a(ax_0+by_0+c)}{a^2+b^2}\,;\,y_0-\dfrac{b(ax_0+by_0+c)}{a^2+b^2}\right).$$
Autre méthode : écrire l'équation de la droite $\Delta$ perpendiculaire à $d$ passant par $M$, de vecteur normal $\binom{-b}{a}$, puis résoudre le système formé par $d$ et $\Delta$. Le projeté orthogonal est le point de $d$ le plus proche de $M$.

**Distance d'un point à une droite.** Pour tout point $M(x_0\,;\,y_0)$ et toute droite $d\colon ax+by+c=0$ :
$$d(M,d)=\dfrac{\lvert ax_0+by_0+c\rvert}{\sqrt{a^2+b^2}}.$$
- Avec l'équation réduite $y=mx+p$ : $d(M,d)=\dfrac{\lvert mx_0-y_0+p\rvert}{\sqrt{m^2+1}}$.
- $M\in d$ si, et seulement si, $d(M,d)=0$ ; et $d(M,d)=MH$, où $H$ est le projeté orthogonal de $M$ sur $d$.
- Pour deux droites parallèles, la distance est constante et se calcule en choisissant un point de l'une et en appliquant la formule précédente.
- Le cercle de centre $\Omega$ et de rayon $r$ est tangent à $d$ si, et seulement si, $d(\Omega,d)=r$ ; le point de contact est le projeté orthogonal de $\Omega$ sur $d$.
- Aire d'un triangle $ABC$ : $\mathcal{A}=\dfrac{1}{2}\times AB\times d(C,(AB))$.

**Cercles et ensembles de points.** Le cercle de centre $\Omega(x_0\,;\,y_0)$ et de rayon $r>0$ a pour équation $(x-x_0)^2+(y-y_0)^2=r^2$, ou, développée, $x^2+y^2-2x_0x-2y_0y+x_0^2+y_0^2-r^2=0$.
- L'équation $x^2+y^2+\alpha x+\beta y+\gamma=0$ est celle d'un cercle de centre $\left(-\dfrac{\alpha}{2}\,;\,-\dfrac{\beta}{2}\right)$ et de rayon $\dfrac{1}{2}\sqrt{\alpha^2+\beta^2-4\gamma}$ si $\alpha^2+\beta^2-4\gamma>0$ ; l'ensemble est réduit au centre si cette quantité est nulle, et vide si elle est strictement négative.
- Pour une droite $d$ et un cercle $\mathcal{C}$ de centre $\Omega$ et de rayon $r$ : aucune intersection si $d(\Omega,d)>r$, tangence si $d(\Omega,d)=r$, deux points d'intersection si $d(\Omega,d)<r$.
- Médiatrice de $[AB]$ : ensemble des points $M$ tels que $MA=MB$, d'équation $2(x_B-x_A)x+2(y_B-y_A)y+x_A^2+y_A^2-x_B^2-y_B^2=0$.
- Parabole d'équation $y=ax^2$ avec $a\neq 0$ : foyer $\left(0\,;\,\dfrac{1}{4a}\right)$ et directrice d'équation $y=-\dfrac{1}{4a}$.
- Si $I$ est le milieu de $[AB]$ : $MA^2+MB^2=2MI^2+\dfrac{AB^2}{2}$.`,
  },
  "1re-logique-formulaire": {
    title: r`Formulaire — logique et démonstration`,
    kind: "formulaire",
    body: r`**Connecteurs élémentaires et négations.** Soient $P$ et $Q$ deux propositions.
- Négation : $\neg P$ (« non $P$ ») est vraie si et seulement si $P$ est fausse ; $\neg(\neg P) \equiv P$.
- Conjonction : $P \land Q$ (« $P$ et $Q$ ») est vraie si et seulement si $P$ et $Q$ sont toutes deux vraies.
- Disjonction : $P \lor Q$ (« $P$ ou $Q$ ») est vraie si et seulement si l'une au moins des deux propositions est vraie ; le « ou » mathématique est inclusif.
- Ni l'un ni l'autre : $\neg P \land \neg Q$ se lit « ni $P$ ni $Q$ ».
- Lois de De Morgan : $\neg(P \land Q) \equiv (\neg P) \lor (\neg Q)$ et $\neg(P \lor Q) \equiv (\neg P) \land (\neg Q)$.
- Tiers exclu : $P \lor \neg P$ est toujours vraie ; $P \land \neg P$ est toujours fausse.
- Implication déguisée : $P \Rightarrow Q$ équivaut à $(\neg P) \lor Q$ ; sa négation est $P \land \neg Q$.
- Priorités usuelles : la négation porte sur l'énoncé qui la suit ; dans un enchaînement de connecteurs, parenthéser dès que le sens pourrait être ambigu.

**Quantificateurs et propositions quantifiées.** Soient un ensemble $E$ et une propriété $P(x)$ pour $x \in E$.
$$\forall x \in E,\; P(x), \qquad \exists x \in E,\; P(x), \qquad \exists! x \in E,\; P(x).$$
- $\forall$ : « pour tout $x$ de $E$ » ; une telle proposition se réfute par un seul contre-exemple.
- $\exists$ : « il existe au moins un $x$ de $E$ tel que » ; elle se prouve par un témoin et se réfute en démontrant que tout $x$ de $E$ vérifie $\neg P(x)$.
- $\exists!$ : « il existe exactement un $x$ de $E$ tel que » ; cela signifie l'existence ET l'unicité (si $P(x)$ et $P(y)$ alors $x = y$).
- Négations : $\neg(\forall x \in E,\; P(x)) \iff \exists x \in E,\; \neg P(x)$ et $\neg(\exists x \in E,\; P(x)) \iff \forall x \in E,\; \neg P(x)$.
- Négation de l'unicité : $\neg(\exists! x \in E,\; P(x))$ signifie « aucun $x$ de $E$ ne vérifie $P$, ou bien au moins deux $x$ de $E$ vérifient $P$ ».
- Quantificateurs successifs : on les nie dans le même ordre ; $\forall x\,\exists y,\; P(x,y)$ n'équivaut pas à $\exists y\,\forall x,\; P(x,y)$.
- Quantifications implicites : « si $x \in E$ vérifie $P(x)$, alors $Q(x)$ » signifie $\forall x \in E,\; (P(x) \Rightarrow Q(x))$ ; « soit $x \in E$ » introduit un élément quelconque mais fixé pour la suite du raisonnement.
- Négation des comparaisons : $\neg(x \leq y)$ est $x > y$ ; $\neg(x < y)$ est $x \geq y$ ; $\neg(x = y)$ est $x \neq y$.

**Implication, contraposée et équivalence.** Pour des propositions $P$ et $Q$ :
- $P \Rightarrow Q$ est fausse uniquement lorsque $P$ est vraie et $Q$ fausse ; elle équivaut à $(\neg P) \lor Q$.
- Réciproque : $Q \Rightarrow P$. Contraposée : $\neg Q \Rightarrow \neg P$. Inverse : $\neg P \Rightarrow \neg Q$.
- Équivalence fondamentale : $(P \Rightarrow Q) \iff (\neg Q \Rightarrow \neg P)$. Une implication et sa contraposée sont équivalentes ; la réciproque et l'inverse ne sont pas équivalentes à l'implication en général.
- Négation : $\neg(P \Rightarrow Q)$ équivaut à $P \land \neg Q$, et non à $\neg P \Rightarrow \neg Q$.
- Équivalence : $P \Leftrightarrow Q$ signifie $(P \Rightarrow Q) \land (Q \Rightarrow P)$ ; on lit « $P$ si et seulement si $Q$ », « $P$ équivaut à $Q$ », « $Q$ est une condition nécessaire et suffisante de $P$ ».
- Conditions : lorsque $P \Rightarrow Q$ est vraie, $P$ est une condition suffisante de $Q$ et $Q$ est une condition nécessaire de $P$. Formulations types : « pour que $Q$, il suffit que $P$ » ; « pour que $P$, il faut que $Q$ » ; « $Q$ si $P$ » ; « $P$ seulement si $Q$ ».
- Contre-exemple : pour réfuter $\forall x \in E,\; (P(x) \Rightarrow Q(x))$, exhiber $x_0 \in E$ tel que $P(x_0)$ soit vraie et $Q(x_0)$ fausse.
- Équivalences de référence : $x^2 = 4 \iff (x = 2 \text{ ou } x = -2)$ ; $x^2 \geq 1 \iff (x \geq 1 \text{ ou } x \leq -1)$ ; $x^2 = x \iff (x = 0 \text{ ou } x = 1)$.

**Lettres, égalités et méthodes de démonstration.**
- Statuts d'une lettre : variable (elle parcourt un ensemble), inconnue (valeur à déterminer), paramètre (valeur fixée mais non précisée, que l'on discute souvent par cas). Énoncer le statut de chaque lettre avant tout calcul.
- Identité : égalité vraie pour toutes les valeurs admissibles, par exemple $(a+b)^2 = a^2 + 2ab + b^2$, ou $(x+1)(x-1) = x^2 - 1$ pour tout $x \in \mathbb{R}$. Équation : égalité conditionnelle dans un ensemble de référence $D$ ; résoudre, c'est décrire $S = \{x \in D : \text{l'égalité est vraie}\}$.
- Démonstration directe : partir des hypothèses et enchaîner des déductions justifiées jusqu'à la conclusion.
- Contraposée : pour prouver $P \Rightarrow Q$, supposer $\neg Q$ et démontrer $\neg P$.
- Raisonnement par l'absurde : pour prouver $P$, supposer $\neg P$ et aboutir à une contradiction.
- Disjonction de cas : partager les possibilités en cas exhaustifs (souvent $P$ ou $\neg P$, ou selon le signe, la parité), traiter chaque cas et conclure.
- Trame de rédaction : « Soit… », « Supposons… », « Montrons que… », « Il existe… tel que… », « Donc… », « Par conséquent… ». Chaque affirmation doit être justifiée par une définition, une propriété ou l'hypothèse.
- Usage des exemples : un exemple illustre ou prouve une existence (témoin) ; un contre-exemple réfute une affirmation universelle ; aucun exemple ne démontre une propriété universelle.`,
  },
  "1re-logique-p0": {
    title: r`Propositions, connecteurs et quantificateurs`,
    kind: "cours",
    body: r`**Propositions et connecteurs logiques.** Une **proposition** est un énoncé mathématique qui est soit vrai, soit faux, sans ambiguïté. « $2 + 3 = 6$ » est une proposition (fausse), « $7$ est un nombre premier » en est une autre (vraie). En revanche, « $x \geq 2$ » n'est pas une proposition tant que $x$ n'est pas fixé : c'est un énoncé ouvert, dont la vérité dépend de $x$. On ne peut donc pas lui attribuer de valeur de vérité avant de quantifier ou de fixer $x$.

À partir de deux propositions $P$ et $Q$, on définit trois connecteurs :
- la **négation** $\neg P$ (« non $P$ »), vraie exactement lorsque $P$ est fausse ;
- la **conjonction** $P \land Q$ (« $P$ et $Q$ »), vraie exactement lorsque $P$ et $Q$ sont toutes deux vraies ;
- la **disjonction** $P \lor Q$ (« $P$ ou $Q$ »), vraie exactement lorsque l'une au moins des deux propositions est vraie.

Le « ou » mathématique est **inclusif** : $P \lor Q$ est vraie lorsque $P$ et $Q$ sont vraies simultanément, comme lorsqu'une seule l'est. Ainsi « $7$ est pair ou $7$ est premier » est vraie, car la seconde composante l'est. « Ni $P$ ni $Q$ » s'écrit $\neg P \land \neg Q$. Enfin, la négation porte sur l'énoncé qui la suit ; en cas d'enchaînement de connecteurs, on parenthèse, car $\neg(P \land Q)$ et $(\neg P) \land Q$ sont deux énoncés différents.

**Exemple.** « $2 \leq 3$ et $5$ est impair » est vraie, car les deux composantes sont vraies. « $4$ est premier ou $4$ est pair » est vraie : la première composante est fausse, la seconde est vraie, et une seule suffit. La négation de « $x \geq 2$ et $y \leq 3$ » est « $x < 2$ ou $y > 3$ » ; écrire « $x < 2$ et $y > 3$ » n'est que la négation d'une autre proposition.

**Tables de vérité et lois logiques.** La **table de vérité** d'une proposition composée récapitule sa valeur de vérité pour toutes les valeurs de vérité possibles des propositions élémentaires. Deux propositions sont **logiquement équivalentes**, ce que l'on note $P \equiv Q$, lorsqu'elles ont la même table de vérité : on peut alors remplacer l'une par l'autre dans tout raisonnement.

Les règles de calcul essentielles sont :
- double négation : $\neg(\neg P) \equiv P$ ;
- lois de De Morgan : $\neg(P \land Q) \equiv (\neg P) \lor (\neg Q)$ et $\neg(P \lor Q) \equiv (\neg P) \land (\neg Q)$ ;
- tiers exclu : $P \lor \neg P$ est toujours vraie, et $P \land \neg P$ est toujours fausse ;
- commutativité et associativité de $\land$ et de $\lor$ ;
- distributivité : $P \land (Q \lor R) \equiv (P \land Q) \lor (P \land R)$ et $P \lor (Q \land R) \equiv (P \lor Q) \land (P \lor R)$.

**Exemple.** Nions « $x \leq -1$ ou $x > 2$ ». D'après les lois de De Morgan, sa négation est « $x > -1$ et $x \leq 2$ », c'est-à-dire $-1 < x \leq 2$. Vérifions sur $x = 0$ : la proposition initiale est fausse ($0 \leq -1$ est faux et $0 > 2$ est faux) et sa négation est vraie. De même, $\neg(P \land \neg Q) \equiv (\neg P) \lor Q$.

**Méthode pratique.** Pour nier une proposition composée : 1. écrire les parenthèses et les connecteurs apparents ; 2. remplacer chaque $\land$ par $\lor$ et chaque $\lor$ par $\land$ ; 3. nier chaque composante ($\leq$ devient $>$, $=$ devient $\neq$, « pair » devient « impair ») ; 4. simplifier les doubles négations et contrôler le résultat sur une valeur concrète.

**Quantificateurs universel et existentiel.** Soient un ensemble $E$ (par exemple $\mathbb{R}$, $\mathbb{N}$ ou $\mathbb{Z}$) et une propriété $P(x)$ dépendant de $x \in E$.
- La proposition universelle « $\forall x \in E,\; P(x)$ » se lit « pour tout $x$ de $E$, $P(x)$ ». Elle est vraie lorsque $P(x)$ est vraie pour chaque élément $x$ de $E$ ; un seul élément pour lequel $P$ est fausse suffit à la réfuter.
- La proposition existentielle « $\exists x \in E,\; P(x)$ » se lit « il existe $x$ dans $E$ tel que $P(x)$ ». Elle est vraie lorsqu'au moins un élément $x$ de $E$ vérifie $P(x)$ ; pour la démontrer, on exhibe un témoin.
- « $\exists! x \in E,\; P(x)$ » signifie qu'il existe exactement un élément $x$ de $E$ vérifiant $P(x)$.

La lettre $x$ est une variable liée (ou muette) : elle n'a pas de valeur propre et l'on peut la renommer. L'ensemble de quantification fait partie de la proposition : « $\forall x \in \mathbb{R},\; x^2 \geq x$ » est fausse (contre-exemple $x = \frac{1}{2}$), tandis que « $\forall x \in \mathbb{N},\; x^2 \geq x$ » est vraie. L'ordre de deux quantificateurs de même nature est indifférent, mais pas celui de quantificateurs de natures différentes :
$$\forall x \in \mathbb{R},\; \exists y \in \mathbb{R},\; y > x^2 \quad\text{est vraie, alors que}\quad \exists y \in \mathbb{R},\; \forall x \in \mathbb{R},\; y > x^2 \quad\text{est fausse.}$$
Dans le premier énoncé, $y$ peut être choisi après $x$ (par exemple $y = x^2 + 1$) ; dans le second, un même $y$ devrait dépasser tous les carrés, ce qui est impossible.

**Exemple.** « $\forall x \in \mathbb{R},\; x^2 + 1 > 0$ » est vraie, car $x^2 \geq 0$ donc $x^2 + 1 \geq 1 > 0$. « $\exists x \in \mathbb{R},\; x^2 = 2$ » est vraie, avec le témoin $x = \sqrt{2}$. En revanche « $\exists x \in \mathbb{Q},\; x^2 = 2$ » est fausse, et « $\exists! x \in \mathbb{R},\; 2x - 6 = 0$ » est vraie : la seule solution est $x = 3$.

**Négation d'une proposition quantifiée.** Pour nier une proposition quantifiée, on **change le quantificateur** et on **nie la propriété** :
$$\neg\bigl(\forall x \in E,\; P(x)\bigr) \iff \exists x \in E,\; \neg P(x), \qquad \neg\bigl(\exists x \in E,\; P(x)\bigr) \iff \forall x \in E,\; \neg P(x).$$
Ainsi, la négation de « tout réel $x$ vérifie $x^2 + 1 > 0$ » est « il existe un réel $x$ tel que $x^2 + 1 \leq 0$ » ; celle de « il existe un entier $n$ tel que $n^2$ soit pair » est « pour tout entier $n$, $n^2$ est impair » ; celle de « $\exists! x \in E,\; P(x)$ » est « il n'existe aucun $x \in E$ vérifiant $P(x)$, ou il en existe au moins deux ». Avec des quantificateurs successifs, on les nie dans le même ordre : la négation de « $\forall x \in \mathbb{R},\; \exists y \in \mathbb{R},\; y > x^2$ » est « $\exists x \in \mathbb{R},\; \forall y \in \mathbb{R},\; y \leq x^2$ ». Une proposition quantifiée se nie en une seule fois, du début à la fin.

**Exemple.** La négation de « pour tout réel $x$, $\lvert x \rvert \geq 1$ » est « il existe un réel $x$ tel que $\lvert x \rvert < 1$ », ce qui est vrai pour $x = 0$. La négation de « il existe un entier naturel $n$ tel que $n^2 = 3n$ » est « pour tout entier naturel $n$, $n^2 \neq 3n$ ». La négation de « il existe un réel $x$ tel que $x^2 + 1 = 0$ » est « pour tout réel $x$, $x^2 + 1 \neq 0$ ».

**Pièges à éviter.** Nier seulement le prédicat sans changer le quantificateur : la négation de « $\forall x,\; P(x)$ » n'est pas « $\forall x,\; \neg P(x)$ » mais « $\exists x,\; \neg P(x)$ ». Confondre $\exists$ et $\exists!$ : « il existe une unique solution » et « il existe au moins une solution » sont deux affirmations différentes. Intervertir deux quantificateurs de natures différentes. Oublier que le « ou » est inclusif, ou supprimer les parenthèses dans une négation mêlant $\land$ et $\lor$.`,
  },
  "1re-logique-p1": {
    title: r`Implication, réciproque, contraposée et équivalence`,
    kind: "cours",
    body: r`**Implication et conditions de vérité.** Soient $P$ et $Q$ deux propositions. L'**implication** « $P \Rightarrow Q$ » se lit « si $P$, alors $Q$ », « $P$ implique $Q$ » ou « $Q$ si $P$ ». Elle est **fausse uniquement lorsque $P$ est vraie et $Q$ est fausse** ; elle est donc vraie dans les trois autres cas. En particulier, lorsque $P$ est fausse, l'implication $P \Rightarrow Q$ est vraie quelle que soit $Q$ : on dit qu'elle est vraie par vacuité. Sa table de vérité est la suivante :
$$\begin{array}{c|c|c} P & Q & P \Rightarrow Q \\ \hline \text{vrai} & \text{vrai} & \text{vrai} \\ \text{vrai} & \text{faux} & \text{faux} \\ \text{faux} & \text{vrai} & \text{vrai} \\ \text{faux} & \text{faux} & \text{vrai} \end{array}$$
L'implication équivaut à la disjonction $(\neg P) \lor Q$ ; sa négation est $\neg(P \Rightarrow Q) \equiv P \land \neg Q$ : pour réfuter « si $P$ alors $Q$ », il faut montrer que $P$ est vraie et que $Q$ est fausse.

**Exemple.** Pour $x$ réel, « si $x = 2$, alors $x^2 = 4$ » est vraie. En revanche, « si $x^2 = 4$, alors $x = 2$ » est fausse ($x = -2$). Enfin « si $x^2 < 0$, alors $x = 17$ » est vraie : l'hypothèse $x^2 < 0$ n'est jamais réalisée pour $x$ réel, l'implication est vraie par vacuité ; sa négation « $x^2 < 0$ et $x \neq 17$ » est donc fausse pour tout réel $x$.

**Condition nécessaire et condition suffisante.** Lorsque $P \Rightarrow Q$ est vraie, on dit que :
- $P$ est une **condition suffisante** de $Q$ : il suffit que $P$ soit vraie pour que $Q$ le soit ;
- $Q$ est une **condition nécessaire** de $P$ : il est nécessaire que $Q$ soit vraie pour que $P$ le soit, autrement dit $Q$ fausse entraîne $P$ fausse.

Ces deux phrases se retiennent à partir de l'énoncé conditionnel : dans « si $P$, alors $Q$ », la condition placée après « si » est suffisante, celle placée après « alors » est nécessaire. Les formulations « pour que $Q$, il suffit que $P$ » et « pour que $P$, il faut que $Q$ » disent exactement la même chose que $P \Rightarrow Q$. De même, « $P$ seulement si $Q$ » signifie $P \Rightarrow Q$, tandis que « $P$ si $Q$ » signifie $Q \Rightarrow P$.

**Exemple.** Pour $x$ réel, « si $x = 2$, alors $x^2 = 4$ » est vraie : $x = 2$ est une condition suffisante pour que $x^2 = 4$, et $x^2 = 4$ est une condition nécessaire pour que $x = 2$. La condition $x^2 = 4$ n'est pas suffisante pour que $x = 2$, car $x = -2$ vérifie aussi $x^2 = 4$. De même, pour $n \in \mathbb{N}$, « $n$ divisible par $4$ » est une condition suffisante de « $n$ pair », et « $n$ pair » est une condition nécessaire de « $n$ divisible par $4$ » ; mais « $n$ pair » n'est pas une condition suffisante de « $n$ divisible par $4$ » ($n = 2$).

**Méthode pratique.** Pour traduire une phrase en implication, repérer la condition et la conclusion, puis écrire « condition $\Rightarrow$ conclusion ». « Il suffit que $A$ » place $A$ en hypothèse ; « il faut que $B$ » place $B$ en conclusion, donc $B$ est nécessaire. Lorsqu'une implication est vraie, ne jamais en déduire sa réciproque sans l'avoir démontrée : nécessaire ne veut pas dire suffisant.

**Réciproque, contraposée et équivalence logique.** Trois propositions s'obtiennent à partir de $P \Rightarrow Q$ :
- sa **réciproque** est $Q \Rightarrow P$ ;
- sa **contraposée** est $\neg Q \Rightarrow \neg P$ ;
- son **inverse** est $\neg P \Rightarrow \neg Q$.

Une implication et sa contraposée sont logiquement équivalentes :
$$(P \Rightarrow Q) \iff (\neg Q \Rightarrow \neg P).$$
En effet, si $P \Rightarrow Q$ est vraie et si $\neg Q$ est vraie, alors $P$ ne peut pas être vraie (sinon $Q$ le serait), donc $\neg P$ est vraie ; réciproquement, si $\neg Q \Rightarrow \neg P$ est vraie et si $P$ est vraie, alors $\neg Q$ est impossible, donc $Q$ est vraie. En revanche, la réciproque et l'inverse ne sont pas équivalentes à l'implication en général : l'inverse de $P \Rightarrow Q$ est la contraposée de la réciproque.

L'**équivalence** $P \Leftrightarrow Q$ est la proposition $(P \Rightarrow Q) \land (Q \Rightarrow P)$ : elle est vraie exactement lorsque $P$ et $Q$ ont la même valeur de vérité. On la lit « $P$ si et seulement si $Q$ », « $P$ équivaut à $Q$ » ou « $P$ est une condition nécessaire et suffisante de $Q$ ». Deux propositions sont **logiquement équivalentes** ($P \equiv Q$) lorsque $P \Leftrightarrow Q$ est vraie pour toutes les valeurs possibles des lettres qui y figurent. Pour démontrer une équivalence, on procède par double implication ($\Rightarrow$ puis $\Leftarrow$), ou par une chaîne d'équivalences dont chaque étape est justifiée.

**Exemple.** Pour $n \in \mathbb{N}$, « si $n$ est pair, alors $n^2$ est pair » est vraie, et sa contraposée « si $n^2$ est impair, alors $n$ est impair » est vraie également. En revanche, « si $x \geq 1$, alors $x^2 \geq 1$ » est vraie pour $x$ réel, mais sa réciproque « si $x^2 \geq 1$, alors $x \geq 1$ » est fausse ($x = -2$). L'équivalence correcte est $\forall x \in \mathbb{R},\; x^2 \geq 1 \Leftrightarrow (x \geq 1 \text{ ou } x \leq -1)$. De même, « $x^2 = 4 \Leftrightarrow x = 2$ » est fausse, tandis que $\forall x \in \mathbb{R},\; x^2 = 4 \Leftrightarrow (x = 2 \text{ ou } x = -2)$ est vraie.

**Contre-exemple et réfutation.** Pour réfuter une proposition universelle $\forall x \in E,\; P(x)$, il suffit d'exhiber un élément $x_0 \in E$ tel que $P(x_0)$ soit fausse : ce $x_0$ est un **contre-exemple**. Pour réfuter une implication universelle $\forall x \in E,\; (P(x) \Rightarrow Q(x))$, le contre-exemple $x_0$ doit vérifier $P(x_0)$ **vraie** et $Q(x_0)$ **fausse** : un élément qui ne vérifie pas l'hypothèse ne réfute rien.

Un contre-exemple détruit une affirmation universelle ; à l'inverse, un exemple, ou même plusieurs, ne démontre jamais une propriété universelle. Un exemple peut seulement illustrer, ou prouver une proposition existentielle $\exists x \in E,\; P(x)$ lorsqu'on vérifie que le témoin appartient bien à $E$. Pour réfuter une existence, il faut au contraire démontrer une propriété universelle négative.

**Exemple.** L'affirmation $\forall x \in \mathbb{R},\; x^2 \geq x$ est fausse, avec le contre-exemple $x = \frac{1}{2}$ : $\left(\frac{1}{2}\right)^2 = \frac{1}{4} < \frac{1}{2}$. En revanche, $\forall x \in \mathbb{N},\; x^2 \geq x$ est vraie, car $x(x-1) \geq 0$ pour tout entier naturel $x$. Pour réfuter l'implication « pour tout réel $x \geq 1$, $x^2 \geq 2x$ », le réel $x = \frac{3}{2}$ convient : $\frac{3}{2} \geq 1$ et $\left(\frac{3}{2}\right)^2 = \frac{9}{4} < 3 = 2 \times \frac{3}{2}$. En revanche, $x = -2$ ne serait pas un contre-exemple valable, car il ne vérifie pas l'hypothèse $x \geq 1$.

**Pièges à éviter.** Utiliser la réciproque $Q \Rightarrow P$ à la place de $P \Rightarrow Q$ ; écrire que la négation de $P \Rightarrow Q$ est $\neg P \Rightarrow \neg Q$ ou $P \Rightarrow \neg Q$, alors que c'est $P \land \neg Q$ ; oublier que l'implication reste vraie lorsque l'hypothèse $P$ est fausse ; écrire une équivalence sans quantificateur sur $x$ ; conclure qu'une proposition universelle est vraie après l'avoir vérifiée sur quelques exemples ; inverser condition nécessaire et condition suffisante ; proposer un contre-exemple qui ne satisfait pas l'hypothèse.`,
  },
  "1re-logique-p2": {
    title: r`Statut des lettres et des égalités`,
    kind: "cours",
    body: r`**Lettres, variables, inconnues et paramètres.** Une même lettre peut désigner des objets de statuts très différents ; confondre ces statuts est la première source d'erreurs de raisonnement.
- Une **variable** est un symbole auquel on fait parcourir un ensemble : dans la fonction $f \colon x \mapsto x^2 - 2x$, définie sur $\mathbb{R}$, la lettre $x$ est la variable de $f$.
- Une **inconnue** est un nombre fixé mais inconnu que l'on cherche à déterminer : résoudre dans $\mathbb{R}$ l'équation $3x - 5 = 0$ consiste à trouver la valeur de l'inconnue $x$.
- Un **paramètre** est un nombre fixé, mais dont la valeur n'est pas précisée et peut changer d'un énoncé à l'autre : dans « résoudre dans $\mathbb{R}$ l'équation $mx + 2 = x + 5$, où $m \in \mathbb{R}$ », la lettre $m$ est un paramètre et $x$ l'inconnue ; on étudie les solutions pour chaque valeur possible de $m$.

Une **identité** est une égalité vraie pour toutes les valeurs admissibles des lettres qui y figurent : $(a+b)^2 = a^2 + 2ab + b^2$, ou $(x+1)(x-1) = x^2 - 1$ pour tout $x \in \mathbb{R}$. Une **équation** est au contraire une égalité conditionnelle : on se place dans un ensemble de référence $D$ et l'on cherche l'ensemble $S$ des éléments de $D$ pour lesquels l'égalité est vraie. Ainsi $x^2 = 2$ a pour solutions $\pm\sqrt{2}$ dans $\mathbb{R}$, mais aucune dans $\mathbb{Q}$ : une équation n'a de sens que dans un ensemble de référence.

**Exemple.** L'égalité $(2x-3)(x+4) = 2x^2 + 5x - 12$ est une identité : en développant, $2x^2 + 8x - 3x - 12 = 2x^2 + 5x - 12$ pour tout réel $x$. En revanche, $(x+1)^2 = x^2 + 1$ n'est pas une identité : elle équivaut à $x^2 + 2x + 1 = x^2 + 1$, soit $2x = 0$, donc $x = 0$. C'est l'équation d'inconnue $x$ dont l'unique solution dans $\mathbb{R}$ est $0$ ; on vérifie que $x = 0$ convient bien, car $(0+1)^2 = 1 = 0^2 + 1$.

**Équations, paramètres et discussion.** Résoudre une équation d'inconnue $x$ dans $D$, c'est décrire l'ensemble $S = \{x \in D : \text{l'égalité est vraie}\}$. Quand un paramètre $m$ figure dans l'équation, le nombre de solutions dépend en général de $m$ : on **discute** suivant les valeurs du paramètre, en séparant les cas où les calculs diffèrent (division par une quantité qui peut s'annuler, signe d'une expression, etc.).

**Exemple.** Pour tout réel $m$, résolvons dans $\mathbb{R}$ l'équation $(m-1)x = m^2 - 1$, d'inconnue $x$ et de paramètre $m$. On factorise le second membre : $(m-1)x = (m-1)(m+1)$.
- Si $m = 1$, l'équation devient $0 \cdot x = 0$, vraie pour tout réel $x$ : $S = \mathbb{R}$.
- Si $m \neq 1$, on divise par $m - 1 \neq 0$ et l'on obtient l'unique solution $x = m + 1$ : $S = \{m+1\}$.

Le statut des lettres est ici essentiel : $x$ est l'inconnue, $m$ est un paramètre fixé au début de chaque cas. Un autre exemple classique est l'équation $x^2 = m$ d'inconnue $x$ et de paramètre réel $m$ : si $m < 0$, $S = \emptyset$ ; si $m = 0$, $S = \{0\}$ ; si $m > 0$, $S = \{-\sqrt{m}\,;\,\sqrt{m}\}$.

**Méthode pratique.** Avant tout calcul, identifier le statut de chaque lettre (variable, inconnue, paramètre) et l'ensemble de référence. Pour une équation avec paramètre, ne jamais diviser par une expression contenant le paramètre sans avoir traité à part le cas où elle s'annule ; conclure par un tableau récapitulatif donnant $S$ selon les valeurs du paramètre.

**Quantifications implicites d'une proposition conditionnelle.** Une expression comme « $x^2 \geq x$ » n'est ni vraie ni fausse en elle-même : elle dépend de $x$, c'est un énoncé ouvert. Elle ne devient une proposition qu'après fixation de $x$, ajout d'un quantificateur (« pour tout réel $x$ », « il existe un réel $x$ ») ou introduction par « soit $x$ un réel ». Cette quantification est souvent sous-entendue :
- « si $n$ est pair, alors $n^2$ est pair » signifie : pour tout entier $n$, si $n$ est pair alors $n^2$ est pair.
- « si $x^2 = 4$, alors $x = 2$ ou $x = -2$ » signifie : pour tout réel $x$, $(x^2 = 4 \Rightarrow (x = 2 \text{ ou } x = -2))$.
- « Soit $x$ un réel. Alors $x^2 + 1 > 0$ » : la lettre $x$ représente un réel quelconque, fixé mais non choisi ; la conclusion vaut pour tous les réels, sans qu'on ait le droit de remplacer $x$ par une valeur particulière ni de généraliser à partir d'un exemple.

**Exemple.** L'énoncé « si $x^2 = 4$, alors $x = 2$ » est faux : compris comme $\forall x \in \mathbb{R},\; (x^2 = 4 \Rightarrow x = 2)$, il est réfuté par $x = -2$, qui vérifie $x^2 = 4$ mais pas $x = 2$. En revanche, « si $x = 2$, alors $x^2 = 4$ » est vrai. De même, l'énoncé « $x^2 = x$ » n'est pas une identité : sous-entendu « pour tout $x \in \mathbb{R}$ », il est faux (contre-exemple $x = \frac{1}{2}$) ; c'est l'équation dont les solutions sont $0$ et $1$. Enfin, « il existe un réel $x$ tel que $x^2 + 1 = 0$ » est faux, car $x^2 + 1 \geq 1 > 0$ pour tout réel $x$.

**Égalités de fonctions et domaine de validité.** Deux fonctions $f$ et $g$ sont égales si et seulement si elles ont le même ensemble de définition et si $f(x) = g(x)$ pour tout $x$ de cet ensemble : l'identité $(x+1)^2 - 1 = x^2 + 2x$ montre que les fonctions $x \mapsto (x+1)^2 - 1$ et $x \mapsto x^2 + 2x$ sont égales sur $\mathbb{R}$. En revanche, les fonctions $h \colon x \mapsto \frac{x^2}{x}$ et $k \colon x \mapsto x$ ne sont pas égales : $h$ est définie sur $\mathbb{R} \setminus \{0\}$ alors que $k$ est définie sur $\mathbb{R}$ ; elles coïncident seulement sur $\mathbb{R}^*$. Simplifier une expression par une quantité qui peut s'annuler change le domaine de validité et peut donc créer ou supprimer des solutions.

**Exemple.** Résolvons dans $\mathbb{R}$ l'équation $\frac{x^2 - 1}{x - 1} = 3$. L'expression n'est définie que pour $x \neq 1$ ; sur $\mathbb{R} \setminus \{1\}$, elle se simplifie en $x + 1$. L'équation équivaut donc à $x + 1 = 3$ et $x \neq 1$, d'où l'unique solution $x = 2$. En multipliant par $x - 1$ sans précaution, on obtiendrait $x^2 - 1 = 3x - 3$, soit $x^2 - 3x + 2 = 0$, de solutions $1$ et $2$ : la valeur $x = 1$ est une solution parasite, introduite parce que le dénominateur s'y annule.

**Pièges à éviter.** Croire qu'une égalité écrite avec une lettre est forcément une identité : $(x+1)^2 = x^2 + 1$ est une équation. Diviser par $x$ ou par $m - 1$ sans discuter le cas d'annulation, ou multiplier par $x - 1$ sans exclure $x = 1$. Oublier l'ensemble de référence. Traiter un paramètre comme une inconnue, généraliser à partir d'une valeur particulière, ou écrire « $x^2 \geq x$ » comme une propriété universelle alors qu'elle est fausse pour $x = \frac{1}{2}$ (elle est vraie pour $x \in \mathbb{N}$ ou pour $x \leq 0$ ou $x \geq 1$).`,
  },
  "1re-logique-p3": {
    title: r`Méthodes de démonstration`,
    kind: "cours",
    body: r`**Structure et rédaction d'une démonstration.** Une **démonstration** est un texte qui établit la vérité d'une proposition en enchaînant des énoncés dont chacun est une hypothèse, une définition, un théorème déjà démontré, ou une conséquence logique des énoncés précédents. Le dernier énoncé est la conclusion. Rédiger, c'est rendre ce chaînement vérifiable par un lecteur qui ne connaît que les hypothèses et les résultats antérieurs.

Quelques règles de rédaction :
- Pour démontrer une implication $P \Rightarrow Q$, on écrit « Supposons $P$ » et l'on montre $Q$ ; on ne suppose jamais $Q$.
- Pour démontrer $\forall x \in E,\; P(x)$, on commence par « Soit $x \in E$ » (un élément quelconque, fixé mais non choisi), puis on démontre $P(x)$.
- Pour démontrer $\exists x \in E,\; P(x)$, on exhibe un élément $x_0 \in E$ et l'on vérifie $P(x_0)$.
- Pour une équivalence, on annonce soit une double implication (« Montrons que $P \Rightarrow Q$, puis que $Q \Rightarrow P$ »), soit une chaîne d'équivalences dont chaque étape est justifiée.
- On emploie des phrases complètes et les mots du raisonnement (« or », « donc », « par conséquent », « en effet ») ; toute affirmation nouvelle doit être justifiée par une référence précise ou par le calcul.

**Exemple.** Soient $m$ et $n$ deux entiers impairs. Par définition, il existe $k \in \mathbb{Z}$ et $l \in \mathbb{Z}$ tels que $m = 2k + 1$ et $n = 2l + 1$. Alors $m + n = 2k + 1 + 2l + 1 = 2(k + l + 1)$, avec $k + l + 1 \in \mathbb{Z}$ : la somme $m + n$ est donc paire. Conclusion : la somme de deux entiers impairs est un entier pair.

**Raisonnement direct et équivalences.** La démonstration directe part des hypothèses, des définitions et des résultats connus, et progresse par déductions successives jusqu'à la conclusion, sans raisonnement par l'absurde ni changement de contraposée. Un cas particulier important est le raisonnement par **équivalences** : lorsqu'on transforme une assertion en une assertion équivalente, chaque étape doit être justifiée (ajout d'une même quantité, développement, factorisation, multiplication par un réel strictement positif, etc.) et signalée par le symbole $\iff$.

**Exemple.** Montrons que pour tout réel $x > 0$, on a $x + \frac{1}{x} \geq 2$. Soit $x > 0$. Le carré $(x - 1)^2$ est positif ou nul, donc en développant : $x^2 - 2x + 1 \geq 0$, c'est-à-dire $x^2 + 1 \geq 2x$. En divisant chaque membre par $x > 0$, qui est strictement positif, on obtient $x + \frac{1}{x} \geq 2$. Il y a égalité si et seulement si $(x-1)^2 = 0$, c'est-à-dire $x = 1$.

**Exemple.** Montrons que si $0 \leq x \leq y$, alors $x^2 \leq y^2$. Soient $x$ et $y$ deux réels tels que $0 \leq x \leq y$. Alors $y - x \geq 0$ et $y + x \geq 0$. Comme le produit de deux réels positifs ou nuls est positif ou nul, $y^2 - x^2 = (y - x)(y + x) \geq 0$, d'où $y^2 \geq x^2$.

**Contraposée et raisonnement par l'absurde.** Pour démontrer une implication $P \Rightarrow Q$, on peut démontrer sa **contraposée** $\neg Q \Rightarrow \neg P$ : on suppose $\neg Q$ et l'on établit $\neg P$. C'est une démonstration directe, car les deux implications sont logiquement équivalentes.

Dans un **raisonnement par l'absurde**, pour démontrer une proposition $P$, on suppose $\neg P$ (en conservant les hypothèses de l'énoncé) et l'on en déduit une contradiction, c'est-à-dire deux énoncés incompatibles $Q$ et $\neg Q$. Pour démontrer une implication $P \Rightarrow Q$ par l'absurde, on suppose donc $P$ et $\neg Q$. La contraposée et l'absurde ne se confondent pas : la première aboutit à $\neg P$ par un calcul direct, le second aboutit à une impossibilité.

**Exemple.** Montrons que pour tout entier naturel $n$, si $n^2$ est pair, alors $n$ est pair. C'est la contraposée de l'énoncé : « si $n$ est impair, alors $n^2$ est impair ». Supposons $n$ impair : il existe $k \in \mathbb{N}$ tel que $n = 2k + 1$. Alors $n^2 = 4k^2 + 4k + 1 = 2(2k^2 + 2k) + 1$, qui est impair. La contraposée est démontrée, donc l'implication initiale aussi.

**Exemple.** Montrons que $\sqrt{2}$ n'est pas un nombre rationnel. Supposons par l'absurde que $\sqrt{2} = \frac{p}{q}$ avec $p \in \mathbb{Z}$, $q \in \mathbb{N}^*$ et $p$, $q$ premiers entre eux. Alors $p^2 = 2q^2$, donc $p^2$ est pair, et d'après l'exemple précédent $p$ est pair. Écrivons $p = 2k$ : on obtient $4k^2 = 2q^2$, soit $q^2 = 2k^2$, donc $q^2$ est pair et $q$ aussi. Ainsi $2$ divise $p$ et $q$, ce qui contredit le choix de $p$ et $q$ premiers entre eux. Donc $\sqrt{2} \notin \mathbb{Q}$.

**Disjonction de cas et partage de la situation.** Lorsque les hypothèses ne permettent pas de conclure directement, on partage la situation en plusieurs **cas exhaustifs** : toute possibilité doit entrer dans au moins un cas, et il faut traiter chaque cas jusqu'au bout. Les partages les plus fréquents sont $P$ ou $\neg P$, le signe d'une quantité ($x < 0$, $x = 0$, $x > 0$) ou la parité d'un entier. Une valeur située à la frontière entre deux cas (par exemple $x = 0$ ou $x = -1$) ne doit être oubliée dans aucun des deux.

**Exemple.** Montrons que pour tout réel $x$, $\lvert x - 1 \rvert + \lvert x + 1 \rvert \geq 2$. On distingue trois cas.
- Si $x \leq -1$, alors $\lvert x - 1 \rvert = 1 - x$ et $\lvert x + 1 \rvert = -x - 1$, donc la somme vaut $-2x \geq 2$.
- Si $-1 \leq x \leq 1$, alors $\lvert x - 1 \rvert = 1 - x$ et $\lvert x + 1 \rvert = x + 1$, donc la somme vaut $2$.
- Si $x \geq 1$, alors $\lvert x - 1 \rvert = x - 1$ et $\lvert x + 1 \rvert = x + 1$, donc la somme vaut $2x \geq 2$.

Dans tous les cas, la somme est supérieure ou égale à $2$.

**Exemple.** Pour tout entier relatif $n$, le produit $n(n+1)$ est pair. En effet, si $n$ est pair, alors $n = 2k$ et $n(n+1) = 2k(n+1)$ est pair ; si $n$ est impair, alors $n + 1 = 2k$ est pair et $n(n+1) = 2kn$ est pair. Les deux cas possibles sont traités.

**Méthode pratique.** Face à un énoncé à démontrer, commencer par repérer sa forme logique : implication, proposition universelle, existentielle, équivalence. Pour une implication, tenter d'abord la démonstration directe ; si l'hypothèse se prête mal au calcul, essayer la contraposée ; si l'énoncé affirme une impossibilité ou une unicité, envisager l'absurde. Si l'énoncé contient une valeur absolue, un maximum ou un entier, une disjonction de cas est souvent adaptée. Dans tous les cas, annoncer la méthode, vérifier les hypothèses de chaque propriété utilisée et terminer par une phrase de conclusion explicite.

**Pièges à éviter.** Supposer ce que l'on veut démontrer ou utiliser la conclusion dans une étape intermédiaire. Partir de l'énoncé à prouver et lui appliquer des opérations non réversibles sans le signaler. Confondre contraposée et absurde, ou nier incorrectement l'hypothèse et la conclusion. Oublier un cas ou une valeur limite dans une disjonction de cas, ou traiter un seul cas en croyant avoir tout montré. Appliquer un théorème sans vérifier ses hypothèses, et écrire « il est clair que » ou « on voit que » à la place d'une justification.`,
  },
  "1re-logique-p4": {
    title: r`Erreurs fréquentes et pièges`,
    kind: "cours",
    body: r`**Confondre une implication et sa réciproque.** L'implication $P \Rightarrow Q$ et sa réciproque $Q \Rightarrow P$ sont deux propositions différentes : l'une peut être vraie et l'autre fausse. De même, on confond souvent condition nécessaire et condition suffisante, ou l'on emploie « si et seulement si » là où une seule implication a été établie.
- « $P$ est une condition suffisante de $Q$ » signifie $P \Rightarrow Q$ ; « $P$ est une condition nécessaire de $Q$ » signifie $Q \Rightarrow P$.
- « Pour que $Q$, il suffit que $P$ » traduit $P \Rightarrow Q$ ; « pour que $Q$, il faut que $P$ » traduit $Q \Rightarrow P$. Les deux réunis donnent l'équivalence.
- « $P$ seulement si $Q$ » signifie $P \Rightarrow Q$, tandis que « $P$ si $Q$ » signifie $Q \Rightarrow P$.

**Exemple.** « Si $x \geq 1$, alors $x^2 \geq 1$ » est vraie, mais sa réciproque « si $x^2 \geq 1$, alors $x \geq 1$ » est fausse : $x = -2$ vérifie $x^2 = 4 \geq 1$ sans vérifier $x \geq 1$. De même, « si $n$ est divisible par $4$, alors $n$ est pair » est vraie, mais « si $n$ est pair, alors $n$ est divisible par $4$ » est fausse ($n = 2$). En géométrie, « si $ABCD$ est un carré, alors $ABCD$ est un rectangle » est vraie, tandis que la réciproque est fausse : un rectangle de longueur $3$ et de largeur $2$ n'est pas un carré. L'équivalence $x^2 \geq 1 \iff (x \geq 1 \text{ ou } x \leq -1)$ corrige la première confusion.

**Nier une proposition quantifiée ou composée.** Nier un énoncé ne consiste ni à le contredire par un exemple ni à ajouter « non » quelque part : il faut appliquer les règles de négation.
- $\neg(P \land Q)$ s'écrit $(\neg P) \lor (\neg Q)$ ; $\neg(P \lor Q)$ s'écrit $(\neg P) \land (\neg Q)$.
- $\neg(\forall x \in E,\; P(x))$ s'écrit $\exists x \in E,\; \neg P(x)$ ; $\neg(\exists x \in E,\; P(x))$ s'écrit $\forall x \in E,\; \neg P(x)$.
- $\neg(P \Rightarrow Q)$ s'écrit $P \land \neg Q$.
- Les inégalités stricte et large s'échangent : $\neg(x \leq 3)$ est $x > 3$ ; $\neg(x \neq 0)$ est $x = 0$.

**Exemple.** La négation de « pour tout réel $x$, $x^2 + 1 \leq 2$ » n'est pas « pour tout réel $x$, $x^2 + 1 > 2$ », mais « il existe un réel $x$ tel que $x^2 + 1 > 2$ », ce qui est vrai pour $x = 2$. La négation de « il existe un réel $x$ tel que $x^2 = -1$ » est « pour tout réel $x$, $x^2 \neq -1$ ». La négation de « $x \geq 2$ et $y < 3$ » est « $x < 2$ ou $y \geq 3$ ». Avec deux quantificateurs, la négation de « $\forall x \in \mathbb{R},\; \exists y \in \mathbb{R},\; y > x^2$ » est « $\exists x \in \mathbb{R},\; \forall y \in \mathbb{R},\; y \leq x^2$ ». Enfin, la négation de « il existe un unique réel $x$ tel que $x^2 = 0$ » est « il n'existe aucun réel $x$ tel que $x^2 = 0$, ou il en existe au moins deux ».

**Méthode pratique.** Pour nier une proposition : 1. l'écrire avec tous ses quantificateurs et ses connecteurs explicites ; 2. remplacer chaque $\forall$ par $\exists$ et chaque $\exists$ par $\forall$, sans changer l'ordre ; 3. nier le prédicat final en appliquant les lois de De Morgan et en échangeant les inégalités ; 4. contrôler le résultat sur un exemple ou un contre-exemple.

**Employer un exemple ou un contre-exemple à bon escient.** Un exemple vérifie une propriété pour une valeur particulière ; un contre-exemple est une valeur qui réfute une proposition universelle. Les deux rôles sont asymétriques :
- Pour démontrer $\forall x \in E,\; P(x)$, aucun exemple, même nombreux, ne suffit : il faut une démonstration valable pour un $x$ quelconque.
- Pour réfuter $\forall x \in E,\; P(x)$, un seul contre-exemple $x_0 \in E$ tel que $\neg P(x_0)$ suffit.
- Pour réfuter une implication universelle $\forall x \in E,\; (P(x) \Rightarrow Q(x))$, le contre-exemple $x_0$ doit appartenir à $E$, vérifier $P(x_0)$ et ne pas vérifier $Q(x_0)$.
- Pour démontrer $\exists x \in E,\; P(x)$, un témoin $x_0 \in E$ vérifiant $P(x_0)$ suffit ; pour $\exists! x \in E,\; P(x)$, il faut ce témoin et l'unicité.
- Pour réfuter $\exists x \in E,\; P(x)$, il faut démontrer $\forall x \in E,\; \neg P(x)$ : un exemple ne réfute pas une existence.

**Exemple.** Pour réfuter « pour tout réel $x \geq 0$, $x^2 \geq 1$ », le réel $x = -2$ est inutilisable : il ne vérifie pas l'hypothèse $x \geq 0$. En revanche, $x = \frac{1}{2}$ convient, car $\frac{1}{2} \geq 0$ et $\left(\frac{1}{2}\right)^2 = \frac{1}{4} < 1$. Autre généralisation abusive : le nombre $n^2 + n + 41$ est premier pour $n = 0, 1, \ldots, 39$, mais $40^2 + 40 + 41 = 1681 = 41^2$ n'est pas premier ; on ne peut donc pas conclure que $n^2 + n + 41$ est toujours premier. À l'inverse, l'observation « $1^2 + 1 = 2$ est pair » ne démontre pas que $n^2 + n$ est pair pour tout entier $n$ : la preuve exige une disjonction de cas sur la parité de $n$.

**Calculs, équivalences et rédaction fautive.** Beaucoup d'erreurs de logique surviennent dans les transformations d'équations ou d'inégalités.
- Élever au carré, multiplier par une expression de signe inconnu ou prendre l'inverse ne conserve pas l'équivalence en général. L'implication $x = -2 \Rightarrow x^2 = 4$ est vraie, mais sa réciproque est fausse.
- Diviser par $x$ fait perdre la solution $x = 0$ : résoudre $x^2 = x$ en écrivant seulement « $x = 1$ » oublie la solution $0$. La factorisation $x(x-1) = 0$ donne $x = 0$ ou $x = 1$.
- Multiplier par une expression qui s'annule peut introduire une solution parasite : $\frac{x^2 - 1}{x - 1} = 3$ n'est pas équivalente à $x^2 - 1 = 3(x - 1)$ sur $\mathbb{R}$, car $x = 1$ est exclu au départ.
- Chaque symbole $\iff$ doit être justifié ; un enchaînement par implications dans les deux sens se rédige en deux temps.
- On ne remplace pas un élément quelconque par une valeur particulière dans une démonstration universelle, et l'on ne confond pas $\forall x\,\exists y$ avec $\exists y\,\forall x$.

**Exemple.** Résolvons $x^2 = x$ dans $\mathbb{R}$. On écrit $x^2 - x = 0$, soit $x(x - 1) = 0$. Un produit de réels est nul si et seulement si l'un de ses facteurs est nul, donc $x = 0$ ou $x = 1$, et l'ensemble des solutions est $\{0\,;\,1\}$. Diviser les deux membres par $x$ n'est légitime que si $x \neq 0$ et fait disparaître la solution $0$. De même, pour montrer que $\forall x \in \mathbb{R},\; \exists y \in \mathbb{R},\; y > x^2$, on choisit $y = x^2 + 1$ après avoir fixé $x$ ; l'énoncé $\exists y \in \mathbb{R},\; \forall x \in \mathbb{R},\; y > x^2$ est faux, car aucun réel ne dépasse tous les carrés.

**Pièges à éviter.** Utiliser la réciproque d'une implication vraie comme si elle était vraie ; employer « si et seulement si » pour une simple implication ; nier un « et » par un « et », ou un « pour tout » par un « pour tout » ; proposer un contre-exemple qui ne vérifie pas l'hypothèse, ou un témoin qui n'appartient pas à l'ensemble ; généraliser après quelques exemples ; oublier les cas d'annulation dans les équations et les inégalités.`,
  },
  "1re-python-formulaire": {
    title: r`Formulaire — algorithmique en Python`,
    kind: "formulaire",
    body: r`**Listes, indices et méthodes usuelles.** Une liste $L$ de longueur $n$ est une suite ordonnée et muable d'éléments indicés de $0$ à $n - 1$. À retenir :
- création en extension : L = [12, 15, 9] ; liste vide : L = [ ] ;
- accès et modification : L[i] lit l'élément d'indice i ; L[i] = v le remplace ;
- indices négatifs : pour $1 \le k \le n$, $L[-k] = L[n - k]$ ; tout indice hors de $[0\,;\,n-1]$ ou de $[-n\,;\,-1]$ lève une IndexError ;
- tranche L[i:j] : éléments d'indices i à j − 1, borne droite exclue ; L[:j], L[i:], L[-2:] ; une tranche ne lève jamais d'IndexError ; L[:] est une copie ;
- concaténation : L1 + L2 crée une nouvelle liste ; L.extend(L2) ajoute L2 en place ;
- méthodes : append(x) ajoute x en fin de liste ; insert(i, x) insère x avant l'indice i ; pop() ou pop(i) supprime et renvoie le dernier élément ou celui d'indice i ; remove(x) supprime la première occurrence de x ; clear() vide la liste ; **del** L[i] supprime l'élément d'indice i ; L.index(x) renvoie le premier indice de x ; L.count(x) compte ses occurrences ; L.reverse() renverse la liste sur place ;
- agrégation : len(L) donne la longueur ; sum(L) la somme, égale à $0$ pour la liste vide ; min(L) et max(L) le plus petit et le plus grand élément, avec ValueError si L est vide ;
- copie et tri : M = L[:], M = list(L) ou M = L.copy() pour une copie superficielle ; sorted(L) renvoie une liste triée neuve, L.sort() trie L en place et renvoie None.

Formulations types : « la longueur de L est len(L) » ; « le dernier élément est L[-1] » ; « la sous-liste des éléments d'indices i à j − 1 est L[i:j] ».

**Compréhension, boucles et fonctions.** Règles de syntaxe et d'usage :
- liste en compréhension : [expression for x in itérable] ; avec filtre : [expression for x in itérable if condition] ; avec choix : [valeur1 if condition else valeur2 for x in itérable]. Exemple : [k fois k for k in range(5)] vaut [0, 1, 4, 9, 16] ; [x for x in L if x >= 10] garde les éléments au moins égaux à $10$ ;
- range : range(n) engendre $0, 1, \dots, n - 1$ ; range(a, b) engendre $a, \dots, b - 1$ ; range(a, b, p) avance de $p$, négatif pour reculer ;
- boucle for : le nombre d'itérations est connu à l'avance ; boucle while : le corps est répété tant que la condition est vraie, avec un risque de boucle infinie si elle ne devient jamais fausse ; **break** interrompt la boucle, **continue** passe au tour suivant ;
- arithmétique entière et tests : pour $b > 0$, $a = b \times (a // b) + a \% b$ avec $0 \le a \% b < b$, où a // b est le quotient entier et a % b le reste ; a / b renvoie toujours un flottant ; tests a == b, a != b, a < b, a <= b, a >= b, combinés par **and**, **or**, **not** ; condition **if** condition :, **elif** condition :, **else** : avec blocs indentés ;
- accumulateurs : somme initialisée à $0$ puis S = S + terme ; produit initialisé à $1$ puis P = P fois facteur ; compteur initialisé à $0$ puis c = c + 1 ; extremum initialisé au premier élément ;
- fonction : **def** nom(paramètres) : suivi d'un corps indenté ; **return** expression renvoie une valeur et termine l'appel ; sans return, la fonction vaut None ; print affiche mais ne renvoie rien ;
- portée : une variable affectée dans une fonction est locale et invisible à l'extérieur ; une variable définie hors fonction est globale, lisible mais non modifiable sans précaution ; un paramètre ou une affectation locale masque une variable globale de même nom.

Formulations types : « la fonction renvoie … » ; « la boucle parcourt les indices de $0$ à len(L) − 1 » ; « la variable locale x n'existe pas hors de la fonction ».

**Algorithmes types sur les suites et les listes.** Récapitulatif des schémas à connaître :
- termes d'une suite : liste $[u_0, \dots, u_N]$ de longueur $N + 1$ ; formule explicite $u_n = f(n)$ : compréhension avec range(N + 1) ; récurrence : liste initialisée avec $u_0$, puis boucle range(N) et append du terme suivant ;
- somme des termes : $S = \sum_{k=0}^{N} u_k$ ; mettre à jour le terme, puis l'ajouter à l'accumulateur ;
- seuil : plus petit $n$ tel que $u_n \ge M$ : while u < M : calculer le terme suivant puis n = n + 1 ;
- extremum d'une liste non vide : un seul parcours, initialisation au premier élément ; test strict pour la première occurrence, test large pour la dernière ;
- coefficients directeurs des sécantes : $t_k = \frac{f(a + kh) - f(a)}{kh}$ pour $k \ge 1$ ; quand $h$ tend vers $0$, $t_k$ tend vers $f'(a)$ ;
- dichotomie : $f$ continue sur $[a\,;\,b]$ et $f(a)f(b) \le 0$ ; while b − a > eps : $m = \frac{a+b}{2}$, conserver la moitié où $f$ change de signe ; largeur finale $\frac{b-a}{2^n} \le \varepsilon$, d'où $n \ge \left\lceil \log_2\frac{b-a}{\varepsilon} \right\rceil$ ;
- Newton : $x_{n+1} = x_n - \frac{f(x_n)}{f'(x_n)}$, avec $f'(x_n) \ne 0$ ; arrêt quand $\lvert f(x_n) \rvert \le \varepsilon$ ou après $n_{\max}$ itérations ; convergence quadratique locale ;
- suites classiques : Fibonacci avec a, b = 0, 1 puis a, b = b, a + b ; Syracuse avec while u != 1 et le test u % 2 == 0 ; factorielle avec P = 1 puis P = P fois k pour $k$ de $2$ à $n$ ;
- coûts : parcours d'une liste en $O(n)$ ; dichotomie en $O(\log_2(1/\varepsilon))$ itérations ; Newton très rapide près d'une racine simple.

**Simulation, échantillonnage et méthode d'Euler.** Formules et schémas de référence :
- tirages : random.random() donne un flottant uniforme sur $[0\,;\,1[$ ; random.randint(a, b) un entier uniforme sur $\{a, \dots, b\}$ ; random.choice(L) un élément uniforme de L ; random.seed(s) fixe la graine pour reproduire une expérience ;
- événement de probabilité $p$ : random.random() < p ; variable discrète de valeurs $x_1, \dots, x_r$ de probabilités $p_1, \dots, p_r$ : seuils cumulés $p_1$, $p_1 + p_2$, … et comparaison de $u$ à ces seuils ;
- échantillon de taille $n$ : $X_1, \dots, X_n$ indépendantes de même loi que $X$ ; moyenne empirique $\bar{x} = \frac{1}{n}\sum_{k=1}^{n} x_k$, calculée par sum(L) / len(L) ; par linéarité, $E(\bar{X}_n) = E(X)$ ; loi des grands nombres : $\bar{X}_n$ se rapproche de $E(X)$ quand $n$ grandit ; fluctuations de l'ordre de $\frac{\sigma}{\sqrt{n}}$ (admis) ;
- Monte-Carlo : $I = E(Y) \approx \frac{1}{n}\sum_{k=1}^{n} Y_k$ ; pour $\pi$, $4 \times$ fréquence des points $(X, Y)$ tirés dans $[0\,;\,1]^2$ vérifiant $X^2 + Y^2 \le 1$ ; pour une intégrale, $\int_0^1 f(x)\,dx = E(f(U))$ avec $U$ uniforme sur $[0\,;\,1[$ ; erreur typique de l'ordre de $\frac{1}{\sqrt{n}}$ ;
- méthode d'Euler : équation $y' = f(x, y)$, pas $h = \frac{T}{N}$, $x_k = kh$, $y_{k+1} = y_k + h f(x_k, y_k)$ ; pour $y' = y$ et $y(0) = 1$ : $y_{k+1} = (1+h)y_k$, $y_k = (1+h)^k$, $y_N = \left(1 + \frac{T}{N}\right)^N \approx e^T$ ; erreur d'ordre $1$.

**Exemple.** Avec $n = 10\,000$ points tirés dans le carré unité, l'estimation de $\pi$ par Monte-Carlo a une erreur typique d'environ $0{,}016$ ; avec $N = 1\,000$ pas, $y_N = (1 + 1/1000)^{1000} \approx 2{,}716924$, à comparer à $e \approx 2{,}718282$.

**Méthode pratique.** Pour choisir le bon schéma : modéliser la situation (loi, suite, fonction, équation différentielle) ; écrire l'algorithme avec le type de boucle adapté (for si le nombre d'itérations est connu, while avec garde-fou sinon) ; initialiser les accumulateurs avant la boucle ; tester sur un petit exemple dont la réponse est connue ; vérifier les préconditions (liste non vide, signe de $f$, dérivée non nulle, $n$ assez grand).

**Pièges à éviter.**
- Confondre indice et valeur, ou copier une liste par M = L au lieu de M = L[:].
- Oublier le terme $u_0$ ou la borne exclue de range.
- Utiliser la dichotomie sans changement de signe ou Newton sans dérivée non nulle ni garde-fou.
- Réutiliser le même tirage pour les deux coordonnées dans la méthode de Monte-Carlo.
- Confondre moyenne empirique, aléatoire, et espérance $E(X)$, fixe ; et croire qu'une simulation démontre une formule.
- Oublier le facteur $h$ dans l'itération d'Euler ou confondre les ordres de convergence de la dichotomie et de Newton.`,
  },
  "1re-python-p0": {
    title: r`Listes en Python : création, indices et parcours`,
    kind: "cours",
    body: r`**Listes en extension et indice.** Une **liste** est une suite finie et ordonnée d'éléments rangés sous un même nom. En Python, on crée une liste **en extension** en écrivant ses éléments entre crochets, séparés par des virgules :
$$L = [12,\, 15,\, 9,\, 17,\, 11].$$
La liste vide s'écrit $[]$. Les éléments d'une liste peuvent être de toute nature : entiers, flottants, chaînes de caractères, booléens, voire d'autres listes. Le nombre d'éléments s'appelle la **longueur** de la liste et se calcule par la fonction **len** : ici $\operatorname{len}(L) = 5$.

Chaque élément est repéré par sa position, appelée **indice**. Comme dans la plupart des langages, la numérotation de Python commence à **$0$** : le premier élément est $L[0]$, le deuxième $L[1]$, et l'élément de rang $k+1$ est $L[k]$. Pour une liste de longueur $n$, les indices valides sont donc les entiers
$$0,\, 1,\, \dots,\, n - 1.$$
L'écriture $L[i]$ est un **accès indicé** : elle renvoie la valeur de l'élément d'indice $i$. Placée à gauche d'une affectation, $L[i] = v$ **remplace** cet élément par $v$ sans changer la longueur de la liste.

**Exemple.** Avec $L = [12, 15, 9, 17, 11]$ :
- $L[0]$ vaut $12$ (premier élément) et $L[4]$ vaut $11$ (dernier élément, car $5 - 1 = 4$) ;
- $L[2]$ vaut $9$ ; l'instruction L[2] = 14 transforme la liste en $[12, 15, 14, 17, 11]$ ;
- l'instruction L[0] = L[0] + 3 porte le premier élément à $15$.

**Indices négatifs et validité d'un accès.** Python accepte aussi les **indices négatifs**, qui comptent à rebours à partir de la fin de la liste : $L[-1]$ désigne le dernier élément, $L[-2]$ l'avant-dernier, et plus généralement $L[-k]$ l'élément situé $k$ places avant la fin, soit le rang $n - k + 1$. Pour une liste de longueur $n$, les indices négatifs valides sont
$$-n,\; -n + 1,\; \dots,\; -1,$$
et l'on a la relation
$$L[-k] = L[n - k] \qquad \text{pour tout entier } k \text{ tel que } 1 \le k \le n.$$
Un entier $i$ désigne donc un unique élément de la liste si et seulement si $-n \le i \le n - 1$. Tout autre entier, par exemple $n$ ou $-n - 1$, provoque à l'exécution une erreur **IndexError** (indice hors limites).

**Exemple.** Pour $L = [12, 15, 9, 17, 11]$, de longueur $n = 5$ :
- $L[-1] = 11 = L[4]$, $L[-2] = 17 = L[3]$ et $L[-5] = 12 = L[0]$ ;
- $L[5]$ et $L[-6]$ lèvent une IndexError ;
- l'affectation L[-1] = 12 donne la liste $[12, 15, 9, 17, 12]$.

**Remarque.** L'indice peut être une expression entière, par exemple $L[i + 1]$ ou $L[2k]$, mais pas un nombre flottant. Retenons l'asymétrie des bornes : pour les indices positifs, la borne $n$ est **exclue** (on s'arrête à $n - 1$), tandis que la borne $-n$ est **incluse**.

**Ajout et suppression d'éléments.** Une liste Python est **muable** : on peut modifier sa longueur et son contenu. Les méthodes suivantes modifient la liste **en place** et renvoient None (sauf **pop**, qui renvoie l'élément supprimé) :
- **append(x)** ajoute x à la fin de la liste ; la longueur augmente de $1$ ;
- **insert(i, x)** insère x **avant** l'élément d'indice i : x prend l'indice i et les éléments situés à partir de i sont décalés d'un rang. Si i dépasse la longueur, l'ajout se fait en fin de liste ; si i est négatif, la position se compte depuis la fin ;
- **pop()** supprime et renvoie le dernier élément ; **pop(i)** supprime et renvoie l'élément d'indice i ;
- **remove(x)** supprime la **première occurrence** de la valeur x, et non l'élément d'un indice donné ; **clear()** vide la liste ;
- **extend(L2)** ajoute à la fin de la liste tous les éléments de la liste L2.

Deux instructions du langage complètent ces méthodes : **del** L[i] supprime l'élément d'indice i, et l'affectation L[i] = v remplace un élément. L'ajout en fin de liste (**append**) se fait en temps constant, alors qu'une insertion ou une suppression en tête décale tous les éléments suivants : le coût est alors proportionnel à la longueur de la liste.

**Exemple.** On part de $P = [3, 8, 5]$.
- P.append(2) : $P$ devient $[3, 8, 5, 2]$ ;
- P.insert(1, 7) : $P$ devient $[3, 7, 8, 5, 2]$ ;
- P.pop() renvoie $2$ et $P$ devient $[3, 7, 8, 5]$ ;
- P.pop(0) renvoie $3$ et $P$ devient $[7, 8, 5]$ ;
- P.remove(8) : $P$ devient $[7, 5]$ ;
- P.insert(10, 4) : $P$ devient $[7, 5, 4]$ (insertion en fin de liste) ;
- **del** P[0] : $P$ devient $[5, 4]$.

**Parcours par indice et parcours par élément.** **Parcourir** une liste, c'est exécuter une même instruction pour chacun de ses éléments. Deux boucles **for** sont possibles, de logiques différentes.

Le **parcours par élément** itère directement sur les valeurs :
- Niveau 0 : **for** x in L :
- Niveau 1 : instruction utilisant x

La variable x prend successivement chaque valeur de L, dans l'ordre. Cette forme est la plus lisible lorsqu'on n'a pas besoin de la position. En revanche, une affectation x = ... dans la boucle ne modifie **pas** la liste : x ne contient qu'une copie de la valeur de l'élément.

Le **parcours par indice** fait varier un indice de $0$ à $n - 1$ :
- Niveau 0 : **for** i in range(len(L)) :
- Niveau 1 : instruction utilisant L[i]

La fonction **range** est ici indispensable : range(n) engendre les entiers $0, 1, \dots, n - 1$. Ce parcours permet de **modifier** les éléments en place (L[i] = ...) ou de comparer chaque élément à ses voisins. Enfin, **enumerate** fournit à la fois l'indice et la valeur :
- Niveau 0 : **for** i, x in enumerate(L) :
- Niveau 1 : instruction utilisant i et x

**Exemple.** Soit notes = [12, 15, 9, 17, 11]. Pour compter les notes au moins égales à $12$ par parcours par élément :
- Niveau 0 : c = 0
- Niveau 0 : **for** x in notes :
- Niveau 1 : **if** x >= 12 :
- Niveau 2 : c = c + 1
À la sortie de la boucle, c vaut $3$ (les valeurs $12$, $15$ et $17$). Pour ajouter $1$ point à chaque note par parcours par indice :
- Niveau 0 : **for** i in range(len(notes)) :
- Niveau 1 : notes[i] = notes[i] + 1
La liste devient $[13, 16, 10, 18, 12]$. En revanche, la boucle **for** x in notes : x = x + 1 laisse notes inchangée, car x n'est qu'une copie de chaque valeur.

**Méthode pratique.** Pour choisir et écrire un parcours de liste :
1. Se demander si le parcours doit seulement lire les valeurs (parcours par élément), ou aussi les modifier ou connaître leur position (parcours par indice).
2. Avant la boucle, initialiser les accumulateurs : compteur à $0$, somme à $0$.
3. Pour un parcours par indice sur une liste de longueur $n$, écrire range(len(L)) et non range(len(L) + 1), sous peine d'accès hors limites.
4. Vérifier le résultat sur un petit exemple traité à la main.

**Pièges à éviter.**
- Croire que le dernier indice d'une liste de longueur $n$ est $n$ : c'est $n - 1$, et $L[n]$ lève une IndexError.
- Écrire **for** x in L : x = x + 1 en espérant modifier L : il faut passer par les indices, avec **for** i in range(len(L)) : L[i] = L[i] + 1.
- Confondre **remove** et **pop** : remove(x) supprime la première occurrence de la valeur x, pop(i) ou **del** L[i] supprime l'élément d'indice i.
- Oublier que **append**, **insert** et **remove** renvoient None : écrire L = L.append(4) remplace la liste par None.`,
  },
  "1re-python-p1": {
    title: r`Listes en compréhension et méthodes usuelles`,
    kind: "cours",
    body: r`**Tranches et concaténation.** Une **tranche** (ou slice) $L[i:j]$ est la sous-liste formée des éléments d'indices $i, i+1, \dots, j-1$ : la borne de gauche est **incluse**, la borne de droite est **exclue**. Cette convention, la même que pour range, permet des découpages naturels : $L[1:4]$ contient les éléments d'indices $1$, $2$ et $3$, soit $3 = 4 - 1$ éléments.
- Si $i$ est omis, la tranche commence au début de la liste ($i = 0$) ; si $j$ est omis, elle va jusqu'au dernier élément inclus.
- Les indices négatifs sont permis : $L[-2:]$ donne les deux derniers éléments.
- Contrairement à l'accès indicé, une tranche ne lève jamais d'IndexError pour dépassement : $L[0:100]$ sur une liste de longueur $5$ renvoie la liste entière. Si $i \ge j$, la tranche est vide : $L[4:2]$ vaut $[]$.
- Une tranche crée une **nouvelle liste** : modifier celle-ci ne modifie pas la liste d'origine. En particulier, $L[:]$ est une copie de $L$.

La **concaténation** $L_1 + L_2$ produit une nouvelle liste formée des éléments de $L_1$ suivis de ceux de $L_2$, sans modifier les deux listes de départ. Pour allonger une liste en place, on utilise plutôt **extend**. Les chaînes de caractères se découpent et se concatènent de la même manière.

**Exemple.** Pour notes = [12, 15, 9, 17, 11] :
- notes[1:4] vaut [15, 9, 17] ; notes[:2] vaut [12, 15] ; notes[3:] vaut [17, 11] ;
- notes[-2:] vaut [17, 11] et notes[:-2] vaut [12, 15, 9] ;
- notes[4:2] et notes[2:2] valent [] (tranches vides) ; notes[0:100] vaut notes ;
- [1, 2, 3] + [4, 5] vaut [1, 2, 3, 4, 5] ;
- si M = notes[:], alors M[0] = 20 modifie M mais laisse notes inchangée.

**Remarque.** La forme étendue $L[i:j:p]$ accepte un pas $p$ : elle prend les éléments de $i$ à $j-1$ de $p$ en $p$. En particulier, $L[::-1]$ renvoie la liste renversée. Le pas négatif compte à rebours et les bornes omises gardent leur rôle.

**Listes en compréhension.** La **liste en compréhension** construit une liste à partir d'un parcours, en une seule expression de la forme
$$[\, \text{expression} \; \textbf{for} \; x \; \textbf{in} \; \text{itérable} \,],$$
qui se lit « la liste des valeurs de l'expression lorsque x parcourt l'itérable ». L'itérable est souvent range(n), une liste ou une chaîne de caractères. Cette construction est équivalente à la création d'une liste vide suivie d'un parcours et d'ajouts par **append** :
- Niveau 0 : L = []
- Niveau 0 : **for** x in itérable :
- Niveau 1 : L.append(expression)

Elle est plus concise et souvent plus rapide. Dans les expressions citées ci-dessous, l'élévation au carré est notée « k puissance 2 » et la multiplication « 2 fois k » : en Python, ces deux opérations s'écrivent avec une étoile ou deux étoiles.

**Exemple.**
- [k puissance 2 for k in range(6)] vaut [0, 1, 4, 9, 16, 25] ;
- [2 fois k + 1 for k in range(4)] vaut [1, 3, 5, 7] ;
- [x + 1 for x in notes], avec notes = [12, 15, 9], vaut [13, 16, 10], sans modifier notes ;
- [len(mot) for mot in ["matin", "soir", "aube"]] vaut [5, 4, 4] ;
- [c for c in "maths"] vaut la liste des cinq lettres ["m", "a", "t", "h", "s"].

**Remarque.** La variable x d'une compréhension est **locale** à celle-ci : elle n'écrase pas une éventuelle variable x du programme. Une compréhension crée toujours une liste **neuve** ; elle ne modifie pas l'itérable parcouru.

**Compréhension avec condition.** On peut ajouter un **filtre** en plaçant une clause **if** après le **for** :
$$[\, \text{expression} \; \textbf{for} \; x \; \textbf{in} \; \text{itérable} \; \textbf{if} \; \text{condition} \,].$$
Seuls les éléments pour lesquels la condition est vraie sont conservés, et l'expression n'est évaluée que pour ceux-là. La condition est toujours écrite **après** le **for**, même si on la lit en premier. On peut enchaîner plusieurs **for** (parcours imbriqués) ou plusieurs **if** (conditions cumulées). Enfin, une expression conditionnelle de la forme « valeur1 **if** condition **else** valeur2 » placée **dans l'expression** (avant le **for**) ne filtre rien : elle choisit la valeur produite pour chaque élément.

**Exemple.** Avec notes = [12, 15, 9, 17, 11] :
- [x for x in notes if x >= 12] vaut [12, 15, 17] : on conserve les éléments qui vérifient la condition ;
- [x + 1 for x in notes if x < 12] vaut [10, 12] : on filtre, puis on transforme ;
- [k for k in range(1, 31) if k % 7 == 0] vaut [7, 14, 21, 28] ;
- [k for k in range(1, 21) if k % 2 == 0 and k % 3 == 0] vaut [6, 12, 18] ;
- [x if x >= 12 else 12 for x in notes] vaut [12, 15, 12, 17, 12] : aucun élément n'est écarté, les valeurs inférieures à $12$ sont remplacées par $12$ ;
- [i + j for i in range(3) for j in range(2)] vaut [0, 1, 1, 2, 2, 3] : le second **for** varie le plus vite.

**Remarque.** Ne pas confondre le **if** de filtre, qui réduit la longueur de la liste, et l'expression conditionnelle **if** ... **else**, qui conserve exactement autant d'éléments que l'itérable. La liste [x >= 12 for x in notes] ne filtre pas : elle vaut [True, True, False, True, False].

**Méthodes usuelles et fonctions d'agrégation.** Une méthode est appelée sur une liste, sous la forme L.methode(arguments) ; une fonction s'applique à une liste, sous la forme fonction(L). Les premières modifient la liste (sauf mention contraire), les secondes renvoient une valeur.

Les méthodes de modification à connaître sont **append(x)** (ajout en fin de liste), **insert(i, x)** (insertion avant l'indice i) et **pop()** ou **pop(i)** (suppression en fin de liste ou à l'indice i, avec renvoi de l'élément supprimé). Toutes les trois modifient la liste en place ; **append** et **insert** renvoient None, **pop** renvoie l'élément retiré et lève IndexError si la liste est vide ou l'indice invalide.

Les fonctions d'agrégation résument une liste en une seule valeur :
- **len(L)** renvoie le nombre d'éléments de L (en temps constant) ;
- **sum(L)** renvoie la somme des éléments d'une liste de nombres ; la somme d'une liste vide vaut $0$, et sum(L, a) renvoie $a + \sum_{x \in L} x$ ;
- **min(L)** et **max(L)** renvoient le plus petit et le plus grand élément d'une liste **non vide** de nombres ou de chaînes ; sur une liste vide, elles lèvent ValueError.

**Exemple.** Pour notes = [12, 15, 9, 17, 11] :
- len(notes) vaut $5$, sum(notes) vaut $64$, min(notes) vaut $9$, max(notes) vaut $17$ ;
- la moyenne vaut sum(notes) / len(notes) = 64 / 5 = 12,8 et l'étendue max(notes) - min(notes) vaut $8$ ;
- sum([k puissance 2 for k in range(1, 11)]) vaut $385$ : on additionne les carrés $1, 4, 9, \dots, 100$ ;
- sum([], 2) vaut $2$ ; max(["poire", "pomme", "abricot"]) vaut "pomme" (ordre alphabétique).

**Méthode pratique.** Pour construire ou résumer une liste :
1. Si les éléments obéissent à une règle explicite sur des indices ou des valeurs, préférer une liste en compréhension.
2. Pour extraire un bloc contigu, utiliser une tranche $L[i:j]$ en se rappelant que la borne $j$ est exclue.
3. Pour un effectif, une somme, un minimum ou un maximum, utiliser len, sum, min, max plutôt qu'une boucle écrite à la main.
4. Avant min, max ou une division par len(L), vérifier que la liste n'est pas vide.

**Pièges à éviter.**
- Oublier que la borne droite d'une tranche est exclue : notes[0:3] contient trois éléments, d'indices $0$, $1$ et $2$.
- Croire que [x > 10 for x in L] filtre la liste : cette expression renvoie une liste de booléens ; le filtre s'écrit [x for x in L if x > 10].
- Appeler min([]) ou max([]) : ValueError, car une liste vide n'a ni minimum ni maximum. En revanche sum([]) vaut $0$.
- Écrire min(L) en croyant obtenir la plus petite valeur absolue : min([-5, 2]) vaut $-5$.
- Vouloir récupérer la valeur renvoyée par **append** ou **insert** : ces méthodes renvoient None et s'utilisent comme instructions.`,
  },
  "1re-python-p2": {
    title: r`Programmation modulaire : fonctions et portée des variables`,
    kind: "cours",
    body: r`**Définir et appeler une fonction.** **Définir** une fonction, c'est associer un nom à un bloc d'instructions paramétré, que l'on pourra exécuter autant de fois que nécessaire. La définition commence par le mot-clé **def**, suivi du nom de la fonction, de la liste de ses **paramètres** entre parenthèses, puis de deux-points. Le corps est formé des instructions **indentées** (décalées vers la droite, de quatre espaces par convention) ; la définition s'achève quand l'indentation revient au niveau initial.
- Niveau 0 : **def** carre(x) :
- Niveau 1 : **return** x puissance 2

Définir ne calcule rien : c'est l'**appel** carre(5) qui exécute le corps avec x égal à $5$ et renvoie $25$. Les noms des paramètres dans la définition, comme x, sont les **paramètres formels** ; les valeurs transmises lors d'un appel, comme $5$, sont les **arguments**. Une fonction peut recevoir plusieurs paramètres, séparés par des virgules ; l'appel doit fournir le même nombre d'arguments, dans le même ordre. Ainsi, avec **def** difference(a, b) : **return** a - b, l'appel difference(10, 3) renvoie $7$ tandis que difference(3, 10) renvoie $-7$.

**Exemple.** La fonction aire_rectangle ci-dessous renvoie l'aire d'un rectangle de dimensions données.
- Niveau 0 : **def** aire_rectangle(longueur, largeur) :
- Niveau 1 : **return** longueur fois largeur
Les appels aire_rectangle(3, 4) et aire_rectangle(4, 3) renvoient tous deux $12$, mais l'ordre des arguments compte pour une fonction comme difference(a, b). Un appel avec un nombre d'arguments différent de celui des paramètres lève une TypeError.

**Paramètres et valeur de retour.** L'instruction **return** termine immédiatement l'exécution de la fonction et renvoie à l'appelant la valeur de l'expression évaluée. Une fonction peut contenir plusieurs **return**, par exemple dans les deux branches d'un **if** ... **else** : seul le premier rencontré est exécuté. Si l'exécution atteint la fin du corps sans **return**, la fonction renvoie None. Il faut distinguer **print**, qui affiche une valeur à l'écran mais renvoie None, de **return**, qui transmet une valeur à l'appelant.

**Exemple.** La fonction suivante teste la parité d'un entier.
- Niveau 0 : **def** est_pair(n) :
- Niveau 1 : **if** n % 2 == 0 :
- Niveau 2 : **return** True
- Niveau 1 : **return** False
L'appel est_pair(14) renvoie True et est_pair(9) renvoie False ; le résultat, de type booléen, s'utilise directement dans une condition **if**. On peut aussi écrire plus brièvement **return** n % 2 == 0, car l'expression n % 2 == 0 est elle-même un booléen.

**Exemple.** La fonction moyenne ci-dessous renvoie la moyenne d'une liste de nombres.
- Niveau 0 : **def** moyenne(L) :
- Niveau 1 : **return** sum(L) / len(L)
Ainsi moyenne([12, 15, 9]) vaut $36 / 3 = 12$. Sur la liste vide, l'appel lève une ZeroDivisionError : le contrat de la fonction doit donc préciser sa **précondition** (ici L est une liste non vide de nombres) et sa **postcondition** (la valeur renvoyée est la somme divisée par l'effectif).

**Remarque.** Une fonction qui renvoie une valeur sans modifier son environnement est dite **pure** ; son résultat ne dépend que de ses arguments. À l'inverse, une fonction qui affiche, ou qui modifie une liste reçue en argument, produit un **effet de bord**. Pour un même calcul appelé plusieurs fois, une fonction évite de dupliquer le code : c'est le principe de la modularité.

**Variables locales et variables globales.** Une variable affectée **à l'intérieur** d'une fonction (paramètre compris) est **locale** : elle n'existe que pendant l'exécution de l'appel et n'est pas visible à l'extérieur. Une variable affectée dans le programme principal, hors de toute fonction, est **globale** : elle est visible dans tout le module, y compris dans les fonctions.

Lorsqu'un nom est utilisé dans une fonction, Python cherche d'abord une variable locale portant ce nom, puis, à défaut, une variable globale. Mais une **affectation** à un nom dans le corps d'une fonction crée une variable locale, même si une variable globale du même nom existe : la variable locale **masque** alors la globale pendant tout l'appel.

**Exemple.** Soit n = 10 définie dans le programme principal.
- Niveau 0 : **def** double() :
- Niveau 1 : **return** 2 fois n
- Niveau 0 : **def** fausse_modif() :
- Niveau 1 : n = 99
- Niveau 1 : **return** n
L'appel double() renvoie $20$, car la fonction ne trouve pas de variable locale n et lit la variable globale. L'appel fausse_modif() renvoie $99$, mais la variable globale n reste égale à $10$ : le n de la fonction est une variable locale distincte.

**Remarque.** Pour modifier la variable globale n depuis une fonction, il faudrait la déclarer avec le mot-clé **global** au début du corps. Ce procédé est vivement déconseillé : il rend l'état du programme difficile à suivre. On préfère passer la valeur en paramètre et renvoyer le résultat par **return**. De même, écrire **return** n + 1 dans une fonction qui contient par ailleurs l'affectation n = ... lève une UnboundLocalError, car n y est locale et lue avant d'avoir reçu une valeur.

**Exemple.** Un paramètre masque lui aussi une variable globale de même nom. Avec n = 10, la fonction **def** ajoute(n) : **return** n + 1 appelée par ajoute(5) renvoie $6$, et la variable globale n reste égale à $10$.

**Décomposition d'un problème en fonctions.** Un problème un peu riche se résout plus sûrement en le découpant en **sous-problèmes** indépendants, chacun confié à une fonction dont on précise le rôle : ses paramètres (les entrées), sa valeur de retour (la sortie) et ses éventuels effets de bord. Le programme principal se contente alors d'enchaîner les appels. On y gagne en lisibilité, en fiabilité et en réutilisation : chaque fonction peut être écrite et testée séparément.

**Exemple.** Pour étudier les résultats d'une classe, on décompose le travail en trois fonctions :
- **def** moyenne(L) : renvoie sum(L) / len(L) ; précondition : L est une liste non vide de nombres ;
- **def** reussite(L, seuil) : renvoie True si moyenne(L) >= seuil, False sinon ; cette fonction **appelle** moyenne au lieu de refaire le calcul ;
- **def** bulletin(L, seuil) : affiche la moyenne et un message indiquant si la classe est reçue, sans rien renvoyer (elle vaut None).

La fonction reussite s'écrit :
- Niveau 0 : **def** reussite(L, seuil) :
- Niveau 1 : **if** moyenne(L) >= seuil :
- Niveau 2 : **return** True
- Niveau 1 : **return** False
Avec notes = [12, 15, 9, 17, 11], on a moyenne(notes) = 12,8, reussite(notes, 10) = True et reussite(notes, 14) = False. Si l'on remplace un jour la moyenne simple par une moyenne pondérée, il suffit de modifier moyenne : reussite et bulletin s'adaptent sans changement.

**Méthode pratique.** Pour concevoir un programme modulaire :
1. Reformuler le problème en une phrase et identifier les données d'entrée et le résultat attendu.
2. Découper en sous-problèmes indépendants, chacun nommé par un verbe explicite (moyenne, est_pair, filtrer_positifs).
3. Écrire pour chaque fonction son contrat : type et domaine des paramètres, valeur de retour, effet de bord éventuel.
4. Écrire et tester chaque fonction isolément sur un ou deux jeux d'arguments avant d'assembler le programme principal.
5. Faire circuler les données par les paramètres et les résultats par **return**, plutôt que par des variables globales modifiées.

**Pièges à éviter.**
- Confondre **print** et **return** : une fonction qui affiche un résultat ne le renvoie pas ; l'affectation x = affiche(...) donne None.
- Oublier **return** : la fonction renvoie None et les calculs ultérieurs échouent.
- Placer une instruction **return** hors de la fonction ou mal indenter le corps : IndentationError ou comportement imprévisible.
- Vouloir utiliser hors de la fonction une variable locale : elle n'existe plus (NameError).
- Réutiliser le nom d'une variable globale comme paramètre ou comme variable locale sans tenir compte du masquage.`,
  },
  "1re-python-p3": {
    title: r`Algorithmes sur les suites : seuils, sommes et factorielle`,
    kind: "cours",
    body: r`**Calcul de termes et somme de termes.** Une suite $(u_n)$ est définie soit par une formule explicite $u_n = f(n)$, soit par son premier terme et une relation de récurrence $u_{n+1} = f(u_n)$. Dans les deux cas, un algorithme **itératif** calcule les termes successifs en réutilisant la valeur précédente, sans stocker toute la suite en mémoire. Pour obtenir $u_N$, on utilise une boucle **for** bornée : le nombre d'itérations $N$ est connu à l'avance.

Pour calculer la somme $S_N = u_0 + u_1 + \dots + u_N$, on ajoute une variable **accumulateur** $S$ initialisée à $0$, élément neutre de l'addition, et l'on ajoute chaque terme dès qu'il est connu. L'ordre des instructions dans la boucle est déterminant : on met à jour le terme, **puis** on l'ajoute à la somme.

**Exemple.** Soit $(u_n)$ définie par $u_0 = 1$ et $u_{n+1} = 2u_n + 1$. On montre par récurrence que $u_n = 2^{n+1} - 1$, d'où les premiers termes $1, 3, 7, 15, 31, 63, \dots$. Le programme suivant renvoie le terme $u_N$ et la somme $S_N$ :
- Niveau 0 : **def** terme_et_somme(N) :
- Niveau 1 : u = 1
- Niveau 1 : S = 1
- Niveau 1 : **for** k in range(1, N + 1) :
- Niveau 2 : u = 2 fois u + 1
- Niveau 2 : S = S + u
- Niveau 1 : **return** u, S
L'appel terme_et_somme(5) renvoie le couple $(63, 120)$ : en effet $u_5 = 2^6 - 1 = 63$ et $1 + 3 + 7 + 15 + 31 + 63 = 120$. L'instruction **return** u, S renvoie un tuple, c'est-à-dire un couple de valeurs.

**Recherche d'un seuil.** On veut maintenant trouver le **plus petit entier** $n$ tel que $u_n \ge M$ (ou $u_n > M$), où $M$ est un seuil fixé. Le nombre d'itérations dépend des valeurs de la suite et n'est pas connu à l'avance : on emploie une boucle **while** (boucle non bornée), de la forme :
- Niveau 0 : n = 0
- Niveau 0 : u = u0
- Niveau 0 : **while** u < M :
- Niveau 1 : u = terme suivant
- Niveau 1 : n = n + 1
- Niveau 0 : **return** n

Trois points conditionnent la correction : le **sens de l'inégalité** (on reste dans la boucle tant que le seuil n'est pas atteint, on en sort dès que $u \ge M$) ; le choix entre $\ge$ et $>$ selon que l'on veut « au moins $M$ » ou « strictement plus que $M$ » ; la **terminaison**, qui exige que la suite finisse par franchir le seuil (par exemple une suite strictement croissante et non majorée). Si le seuil n'est jamais franchi, la boucle **while** ne s'arrête pas : pour s'en prémunir, on ajoute une condition d'arrêt, comme **while** u < M **and** n < N, et la fonction renvoie None (ou $-1$) lorsque le seuil n'a pas été atteint.

**Exemple.** Reprenons $u_0 = 1$ et $u_{n+1} = 2u_n + 1$, d'où $u_n = 2^{n+1} - 1$. Voici une fonction qui renvoie le plus petit rang $n$ tel que $u_n > M$ et la valeur $u_n$ correspondante :
- Niveau 0 : **def** rang_seuil(M) :
- Niveau 1 : n = 0
- Niveau 1 : u = 1
- Niveau 1 : **while** u <= M :
- Niveau 2 : u = 2 fois u + 1
- Niveau 2 : n = n + 1
- Niveau 1 : **return** n, u

L'appel rang_seuil(1000) renvoie $(9, 1023)$. En effet $u_8 = 2^9 - 1 = 511 \le 1000$ et $u_9 = 2^{10} - 1 = 1023 > 1000$. La condition de la boucle est bien u <= M : on répète l'itération tant que le terme n'est pas strictement supérieur au seuil. Pour une suite décroissante vers $0$, par exemple $v_n = (0{,}8)^n$, on inverserait le test : **while** v > 0.1 pour chercher le premier terme inférieur à $0{,}1$.

**Factorielle et accumulation de produits.** La **factorielle** d'un entier naturel $n$ est le produit de tous les entiers de $1$ à $n$ :
$$n! = 1 \times 2 \times \cdots \times n, \qquad \text{avec la convention } 0! = 1.$$
La convention $0! = 1$ est celle du produit vide ; elle rend cohérentes les formules de dénombrement, puisqu'il y a une seule façon d'ordonner une liste vide. On obtient successivement $1! = 1$, $2! = 2$, $3! = 6$, $4! = 24$, $5! = 120$, $6! = 720$ et $10! = 3\,628\,800$.

Le calcul de $n!$ est l'archétype de l'**accumulateur multiplicatif** : on initialise un produit $P$ à $1$ — surtout pas à $0$, qui absorberait toute la multiplication — puis on multiplie par chaque entier successif. Avec une boucle **for** :
- Niveau 0 : **def** factorielle(n) :
- Niveau 1 : P = 1
- Niveau 1 : **for** k in range(2, n + 1) :
- Niveau 2 : P = P fois k
- Niveau 1 : **return** P

Pour $n = 0$ ou $n = 1$, la boucle n'est pas exécutée et la fonction renvoie $1$, ce qui est correct. Pour $n = 5$, $P$ prend successivement les valeurs $1$, $2$, $6$, $24$, $120$ : la fonction renvoie $120$.

**Exemple.** La factorielle mesure le nombre de façons d'aligner $n$ objets distincts : il y a $5! = 120$ ordres possibles pour cinq livres. La croissance est extrêmement rapide : $20! \approx 2{,}43 \times 10^{18}$. En Python, les entiers ont une taille arbitraire, donc $100!$ se calcule exactement ; en revanche, converti en flottant, $171!$ dépasse la capacité des nombres flottants usuels (de l'ordre de $1{,}8 \times 10^{308}$). Enfin, en ajoutant les inverses des factorielles, $1 + \frac{1}{1!} + \frac{1}{2!} + \dots + \frac{1}{10!} \approx 2{,}7182818$, on obtient une excellente approximation de $e$.

**Suites de Fibonacci et de Syracuse.** La **suite de Fibonacci** est définie par $F_0 = 0$, $F_1 = 1$ et $F_{n+2} = F_{n+1} + F_n$ pour tout $n \ge 0$ : chaque terme est la somme des deux précédents. On la calcule avec deux variables et une **affectation simultanée** :
- Niveau 0 : **def** fibonacci(n) :
- Niveau 1 : a = 0
- Niveau 1 : b = 1
- Niveau 1 : **for** k in range(n) :
- Niveau 2 : a, b = b, a + b
- Niveau 1 : **return** a

En Python, la partie droite a, b = b, a + b est évaluée avant les affectations : (a, b) reçoit (ancien b, ancien a + ancien b). Après $n$ itérations, a vaut donc $F_n$ ; on obtient $F_{10} = 55$ et $F_{20} = 6765$. Écrire les deux affectations l'une après l'autre (a = b puis b = a + b) est faux : la seconde utiliserait le nouveau a et doublerait l'ancien b.

La **suite de Syracuse** part d'un entier $u_0 \ge 1$ et pose : si $u_n$ est pair, $u_{n+1} = u_n / 2$ ; si $u_n$ est impair, $u_{n+1} = 3u_n + 1$. La **conjecture de Syracuse** affirme que toute suite finit par atteindre $1$, mais elle n'est pas démontrée : la boucle **while** ne peut donc pas être bornée a priori.
- Niveau 0 : **def** syracuse(u) :
- Niveau 1 : etapes = 0
- Niveau 1 : **while** u != 1 :
- Niveau 2 : **if** u % 2 == 0 :
- Niveau 3 : u = u // 2
- Niveau 2 : **else** :
- Niveau 3 : u = 3 fois u + 1
- Niveau 2 : etapes = etapes + 1
- Niveau 1 : **return** etapes

**Exemple.** Avec 7, la suite est 7, 22, 11, 34, 17, 52, 26, 13, 40, 20, 10, 5, 16, 8, 4, 2, 1 : elle atteint $1$ en $16$ étapes, avec une altitude maximale de $52$. Avec 6, elle vaut 6, 3, 10, 5, 16, 8, 4, 2, 1, soit $8$ étapes. La division par $2$ doit être écrite u // 2 (division entière) : avec u / 2, les termes deviendraient des flottants et l'on perdrait la précision. Pour $u = 1$, la boucle n'est pas exécutée et la fonction renvoie $0$.

**Méthode pratique.** Pour écrire un algorithme sur une suite :
1. Choisir le type de boucle : **for** bornée si le nombre d'itérations est connu à l'avance (terme de rang $N$, somme des $N + 1$ premiers termes, factorielle), **while** non bornée si l'on cherche un seuil ou une condition d'arrêt.
2. Initialiser avant la boucle : premier terme, accumulateur égal à l'élément neutre ($0$ pour une somme, $1$ pour un produit), compteur à $0$.
3. Soigner l'ordre des instructions : mettre à jour le terme, puis l'accumulateur ; ne pas confondre le terme courant et le terme suivant.
4. Justifier la terminaison d'une boucle **while** (suite croissante non majorée, ou majoration explicite du nombre d'itérations) et prévoir un garde-fou lorsqu'elle n'est pas garantie.
5. Tester à la main les tout premiers rangs ($n = 0$, $n = 1$) et comparer avec les valeurs théoriques.

**Pièges à éviter.**
- Initialiser un produit à $0$ au lieu de $1$ : la factorielle vaudrait toujours $0$.
- Pour une somme, oublier le premier terme $u_0$ : la boucle **for** k in range(1, N + 1) doit être précédée de S = u_0 (ou la boucle doit partir de $k = 0$).
- Dans la recherche d'un seuil, mal choisir l'inégalité : pour le plus petit $n$ tel que $u_n > M$, la boucle doit continuer tant que $u \le M$.
- Dans Fibonacci, écrire les deux affectations l'une après l'autre au lieu de l'affectation simultanée a, b = b, a + b.
- Utiliser u / 2 au lieu de u // 2 dans Syracuse : les termes deviennent des flottants.
- Oublier de mettre à jour le compteur n (ou etapes) : la boucle peut devenir infinie ou renvoyer un rang faux.`,
  },
  "1re-python-p4": {
    title: r`Algorithmes sur les listes : construire, parcourir, chercher`,
    kind: "cours",
    body: r`**Construire la liste des termes d'une suite.** Pour une suite $(u_n)$, la liste des termes de $u_0$ à $u_N$ est
$$L = [u_0,\, u_1,\, \dots,\, u_N], \qquad \text{de longueur } N + 1, \qquad L[k] = u_k \text{ pour } 0 \le k \le N.$$
La longueur est $N + 1$ et non $N$, car l'indice $0$ compte : il y a $N + 1$ termes, indices de $0$ à $N$. Lorsque la suite est définie par une formule explicite $u_n = f(n)$, une liste en compréhension suffit : pour $v_k = k^2 + 1$ et $N = 5$, la ligne
- Niveau 0 : V = [k fois k + 1 for k in range(6)]
renvoie $[1, 2, 5, 10, 17, 26]$, c'est-à-dire $v_0, v_1, \dots, v_5$.

Lorsque la suite est définie par récurrence, chaque terme dépend du précédent : on calcule les termes dans l'ordre et on les ajoute un à un à une liste initialement vide.

**Exemple.** Soit $(u_n)$ définie par $u_0 = 2$ et $u_{n+1} = 3u_n - 1$ pour tout $n \ge 0$. On vérifie par récurrence que $u_n = \frac{1 + 3^{n+1}}{2}$. La fonction suivante construit la liste des $N + 1$ premiers termes :
- Niveau 0 : **def** termes(N) :
- Niveau 1 : L = [ ]
- Niveau 1 : u = 2
- Niveau 1 : L.append(u)
- Niveau 1 : **for** k in range(N) :
- Niveau 2 : u = 3 fois u - 1
- Niveau 2 : L.append(u)
- Niveau 1 : **return** L
Pour N = 4, on obtient [2, 5, 14, 41, 122] : la boucle range(N) s'exécute $N = 4$ fois et calcule $u_1$ à $u_4$, tandis que $u_0$ a été ajouté avant la boucle. La liste finale a bien $N + 1 = 5$ éléments et L[k] vaut $u_k$. Stocker toute la suite occupe une mémoire proportionnelle à $N$, alors que le calcul d'un seul terme ou d'une somme se contente d'une variable.

**Coefficients directeurs des sécantes.** Soit $f$ une fonction définie sur un intervalle $I$, soit $a \in I$ et $h > 0$ tel que les points $a + kh$ ($1 \le k \le n$) appartiennent à $I$. Pour chaque $k$, on note $A(a\,;\,f(a))$ et $M_k(a + kh\,;\,f(a + kh))$. La droite $(AM_k)$ passe par deux points de la courbe de $f$ : c'est une **sécante**. Son coefficient directeur vaut
$$t_k = \frac{f(a + kh) - f(a)}{kh}.$$
La liste des coefficients directeurs des $n$ sécantes se construit directement en compréhension :
- Niveau 0 : **def** secantes(f, a, h, n) :
- Niveau 1 : **return** [(f(a + k fois h) - f(a)) / (k fois h) for k in range(1, n + 1)]
La fonction f est passée en paramètre : on peut appeler secantes(carre, 1, 0.1, 5) pour la fonction carré.

**Exemple.** Pour $f(x) = x^2$, $a = 1$ et $h = 0{,}1$, on a $f(a + kh) = (1 + 0{,}1k)^2$, donc
$$t_k = \frac{(1 + 0{,}1k)^2 - 1}{0{,}1k} = \frac{0{,}2k + 0{,}01k^2}{0{,}1k} = 2 + 0{,}1k.$$
Pour $n = 5$, la liste théorique est $[2{,}1,\, 2{,}2,\, 2{,}3,\, 2{,}4,\, 2{,}5]$. En machine, les flottants ne sont pas exacts : Python affiche par exemple 2.100000000000002 pour le premier terme ; on arrondit à l'affichage avec round(t, 6). Quand $h$ tend vers $0$, les sécantes $(AM_k)$ se rapprochent de la tangente en $A$ et $t_k$ tend vers le nombre dérivé $f'(a)$. Ici $f'(x) = 2x$, donc $f'(1) = 2$, et les coefficients $2 + 0{,}1k$ encadrent cette limite. Le rang $k$ part de $1$ : pour $k = 0$, le dénominateur $kh$ serait nul et Python lèverait une ZeroDivisionError.

**Recherche d'un maximum ou d'un minimum.** Chercher le maximum d'une liste non vide $L$ de nombres, c'est déterminer à la fois sa plus grande valeur et la position où elle est atteinte. On parcourt la liste une seule fois en gardant le meilleur candidat :
- Niveau 0 : **def** maximum(L) :
- Niveau 1 : meilleur = L[0]
- Niveau 1 : indice = 0
- Niveau 1 : **for** i in range(1, len(L)) :
- Niveau 2 : **if** L[i] > meilleur :
- Niveau 3 : meilleur = L[i]
- Niveau 3 : indice = i
- Niveau 1 : **return** meilleur, indice
L'initialisation à L[0] évite de partir d'une valeur arbitraire et permet de traiter les listes de nombres négatifs. La comparaison stricte L[i] > meilleur conserve la **première** occurrence du maximum ; avec L[i] >= meilleur, on obtiendrait la **dernière**. Pour un minimum, on inverse l'inégalité. Le coût est linéaire : $n - 1$ comparaisons pour une liste de longueur $n$.

**Exemple.** Soit $f(x) = x^2 - 4x + 3 = (x - 2)^2 - 1$ sur $[0\,;\,4]$, échantillonnée avec le pas $h = 0{,}5$. Les valeurs $f(0), f(0{,}5), \dots, f(4)$ forment la liste
$$[3,\; 1{,}25,\; 0,\; -0{,}75,\; -1,\; -0{,}75,\; 0,\; 1{,}25,\; 3].$$
Le minimum de la liste vaut $-1$ à l'indice $4$, donc pour $x = 0 + 4 \times 0{,}5 = 2$ : c'est le minimum exact de $f$ sur $[0\,;\,4]$. Le maximum vaut $3$ et il est atteint deux fois, aux indices $0$ et $8$ : la version stricte renvoie l'indice $0$ (soit $x = 0$), la version large renvoie l'indice $8$ (soit $x = 4$). Sur une grille, on ne trouve que le meilleur des points échantillonnés : un pas trop grand peut manquer l'extremum véritable.

**Recherche d'une racine par dichotomie.** Soit $f$ une fonction continue sur $[a\,;\,b]$. Si $f(a)$ et $f(b)$ sont de signes contraires, c'est-à-dire $f(a)f(b) \le 0$, le théorème des valeurs intermédiaires garantit que l'équation $f(x) = 0$ a au moins une solution dans $[a\,;\,b]$ ; si de plus $f$ est strictement monotone, cette solution est unique. La **dichotomie** coupe l'intervalle en son milieu $m = \frac{a + b}{2}$ et conserve la moitié qui contient encore un changement de signe :
- Niveau 0 : **def** dichotomie(f, a, b, eps) :
- Niveau 1 : **while** b - a > eps :
- Niveau 2 : m = (a + b) / 2
- Niveau 2 : **if** f(a) fois f(m) <= 0 :
- Niveau 3 : b = m
- Niveau 2 : **else** :
- Niveau 3 : a = m
- Niveau 1 : **return** a, b
Après $n$ itérations, la largeur de l'intervalle est $\frac{b - a}{2^n}$. Pour garantir une largeur inférieure ou égale à $\varepsilon$, il faut donc $2^n \ge \frac{b-a}{\varepsilon}$, soit $n \ge \log_2\frac{b-a}{\varepsilon}$ itérations. Sur $[0\,;\,1]$ avec $\varepsilon = 10^{-3}$, il faut $n = 10$ car $2^9 = 512 < 1000 \le 1024 = 2^{10}$.

**Exemple.** Pour $f(x) = x^3 + x - 1$ sur $[0\,;\,1]$, on a $f(0) = -1 < 0$ et $f(1) = 1 > 0$. La fonction $f$ est strictement croissante comme somme de deux fonctions strictement croissantes : la racine $\alpha$ est unique. Les premières étapes donnent :
- $m_1 = 0{,}5$ et $f(0{,}5) = -0{,}375 < 0$, donc l'intervalle devient $[0{,}5\,;\,1]$ ;
- $m_2 = 0{,}75$ et $f(0{,}75) = 0{,}171875 > 0$, d'où $[0{,}5\,;\,0{,}75]$ ;
- $m_3 = 0{,}625$ et $f(0{,}625) = -0{,}130859375 < 0$, d'où $[0{,}625\,;\,0{,}75]$ ;
- $m_4 = 0{,}6875$ et $f(0{,}6875) = 0{,}012451171875 > 0$, d'où $[0{,}625\,;\,0{,}6875]$.
La racine vérifie $\alpha \approx 0{,}6823$ : elle est bien contenue dans l'intervalle final, de largeur $0{,}0625 = 2^{-4}$. La terminaison est certaine : tant que la largeur dépasse $\varepsilon > 0$, chaque passage dans la boucle la divise exactement par $2$.

**Méthode de Newton.** Pour résoudre $f(x) = 0$, on remplace au voisinage du point $(x_n\,;\,f(x_n))$ la courbe par sa tangente, d'équation
$$y = f(x_n) + f'(x_n)(x - x_n).$$
L'abscisse de l'intersection de cette tangente avec l'axe des abscisses donne le point suivant :
$$x_{n+1} = x_n - \frac{f(x_n)}{f'(x_n)}.$$
On suppose $f$ dérivable et $f'(x_n) \ne 0$ à chaque étape. Le programme stocke les approximations successives dans une liste :
- Niveau 0 : **def** newton(f, df, x0, n) :
- Niveau 1 : approx = [x0]
- Niveau 1 : **for** k in range(n) :
- Niveau 2 : x = approx[-1]
- Niveau 2 : approx.append(x - f(x) / df(x))
- Niveau 1 : **return** approx

**Exemple.** Pour $f(x) = x^2 - 2$, on a $f'(x) = 2x$ et la récurrence s'écrit
$$x_{n+1} = x_n - \frac{x_n^2 - 2}{2x_n} = \frac{1}{2}\left(x_n + \frac{2}{x_n}\right).$$
En partant de $x_0 = 1$, on obtient successivement $x_1 = 1{,}5$, $x_2 = 1{,}4166666667$, $x_3 = 1{,}4142156863$, $x_4 = 1{,}4142135624$. Or $\sqrt{2} = 1{,}41421356237\dots$ : chaque itération double à peu près le nombre de décimales exactes, c'est la convergence quadratique de Newton. En pratique, on s'arrête lorsque $\lvert f(x_n) \rvert \le \varepsilon$ ou quand le nombre maximal d'itérations est atteint. La méthode n'est pas garantie sans précaution : pour $f(x) = x^2 - 1$ et $x_0 = 0$, on a $f'(0) = 0$ et le calcul échoue dès la première division ; pour $f(x) = x^2 + 1$, qui n'a pas de racine réelle, la suite partant de $x_0 = 1$ donne $x_1 = 0$ puis une division par zéro. Face à la dichotomie, qui converge toujours sous l'hypothèse de changement de signe mais gagne un seul bit par étape, Newton est bien plus rapide mais locale et exige la dérivée.

**Méthode pratique.** Pour choisir et programmer un algorithme sur les listes :
1. Pour la liste des termes $u_0, \dots, u_N$ : compréhension si la suite est explicite, liste initialisée avec $u_0$ puis boucle range(N) avec append si elle est récurrente.
2. Pour les coefficients des sécantes : partir de $k = 1$ pour éviter la division par zéro, passer la fonction en paramètre et n'arrondir qu'à l'affichage.
3. Pour un extremum : parcours unique initialisé au premier élément ; choisir le test strict ou large selon la première ou la dernière occurrence cherchée.
4. Pour la dichotomie : vérifier la continuité et le changement de signe avant la boucle, puis contrôler la largeur finale.
5. Pour Newton : vérifier que la dérivée ne s'annule pas, plafonner le nombre d'itérations et tester $\lvert f(x) \rvert \le \varepsilon$.

**Pièges à éviter.**
- Oublier $u_0$ dans la liste des termes, ou doubler $u_0$ en ajoutant le terme initial avant une boucle range(N + 1) : la longueur serait $N + 2$.
- Écrire L[k] = ... sur une liste vide pour construire la liste des termes : il faut L.append(...).
- Dans les sécantes, oublier le facteur $k$ au dénominateur ou écrire $f(a) - f(a + kh)$ au lieu de $f(a + kh) - f(a)$.
- Confondre le maximum d'une fonction sur un intervalle et le maximum des valeurs échantillonnées sur une grille.
- Appliquer la dichotomie sans changement de signe, ou tester le signe de $f(m)$ seul au lieu du signe de $f(a)f(m)$.
- Utiliser Newton sans garde-fou : dérivée nulle, point de départ trop éloigné ou absence de racine réelle font échouer ou diverger la suite.`,
  },
  "1re-python-p5": {
    title: r`Simulation, échantillonnage et estimation`,
    kind: "cours",
    body: r`**Simuler une variable aléatoire.** Le module random de Python fournit des nombres **pseudo-aléatoires** : ils sont produits par un algorithme déterministe à partir d'une graine, mais se comportent comme des tirages indépendants pour les usages courants. Trois fonctions suffisent :
- random.random() renvoie un flottant $U$ dans $[0\,;\,1[$ ; pour tous réels $0 \le a < b \le 1$, la probabilité que $U$ tombe dans $[a\,;\,b[$ vaut $b - a$ ;
- random.randint(a, b) renvoie un entier tiré uniformément parmi $a, a+1, \dots, b$, bornes incluses ;
- random.choice(L) renvoie au hasard un élément de la liste L, chacun avec la même probabilité.
La fonction random.seed(s) fixe la graine : deux exécutions avec le même appel produisent la même suite de nombres, ce qui permet de vérifier un programme ou de reproduire une expérience.

Pour simuler un événement de probabilité $p$, on teste random.random() < p : l'événement se réalise avec la probabilité $p$. Pour une variable aléatoire $X$ prenant un nombre fini de valeurs, on découpe $[0\,;\,1[$ en intervalles de longueurs égales aux probabilités de ces valeurs.

**Exemple.** Soit $X$ la variable prenant les valeurs $1$, $3$, $5$ avec les probabilités respectives $0{,}2$, $0{,}5$, $0{,}3$. Les seuils cumulés sont $0{,}2$ et $0{,}2 + 0{,}5 = 0{,}7$ :
- Niveau 0 : **def** simule_X() :
- Niveau 1 : u = random.random()
- Niveau 1 : **if** u < 0.2 :
- Niveau 2 : **return** 1
- Niveau 1 : **elif** u < 0.7 :
- Niveau 2 : **return** 3
- Niveau 1 : **else** :
- Niveau 2 : **return** 5
La branche elif u < 0.7 n'est atteinte que si $u \ge 0{,}2$ : elle correspond donc à $0{,}2 \le u < 0{,}7$, de probabilité $0{,}5$. On vérifie $E(X) = 1 \times 0{,}2 + 3 \times 0{,}5 + 5 \times 0{,}3 = 3{,}2$. Une somme de deux dés s'obtient par random.randint(1, 6) + random.randint(1, 6), les deux appels étant indépendants.

**Moyenne d'un échantillon et estimation d'une espérance.** Répéter $n$ fois la même expérience aléatoire, de façon indépendante, produit un **échantillon** $(x_1, \dots, x_n)$ : ce sont les valeurs observées de $n$ variables aléatoires $X_1, \dots, X_n$ indépendantes et de même loi que $X$. La **moyenne empirique** de l'échantillon est le nombre
$$\bar{x} = \frac{x_1 + x_2 + \dots + x_n}{n} = \frac{1}{n}\sum_{k=1}^{n} x_k,$$
que Python calcule par sum(L) / len(L). La variable aléatoire correspondante est $\bar{X}_n = \frac{1}{n}\sum_{k=1}^{n} X_k$. Par linéarité de l'espérance,
$$E(\bar{X}_n) = \frac{1}{n}\sum_{k=1}^{n} E(X_k) = \frac{1}{n} \times n E(X) = E(X).$$
La moyenne empirique est donc une estimation **sans biais** de l'espérance : en moyenne, elle ne surestime ni ne sous-estime $E(X)$.

La **loi des grands nombres** (admise ici) précise ce que la simulation suggère : quand $n$ devient grand, $\bar{X}_n$ se rapproche de $E(X)$. Les fluctuations de $\bar{X}_n$ autour de $E(X)$ sont de l'ordre de $\frac{\sigma}{\sqrt{n}}$, où $\sigma$ est l'écart type de $X$ : pour diviser l'erreur typique par $10$, il faut multiplier la taille de l'échantillon par $100$.

**Exemple.** Avec la variable $X$ précédente, $E(X) = 3{,}2$. Le programme
- Niveau 0 : **def** moyenne_empirique(n) :
- Niveau 1 : L = [simule_X() for k in range(n)]
- Niveau 1 : **return** sum(L) / len(L)
renvoie par exemple $3{,}0$ pour $n = 5$ (échantillon [1, 3, 5, 3, 3]), puis des valeurs qui se rapprochent de $3{,}2$ quand $n$ grandit. Pour un dé équilibré, $E(X) = 3{,}5$ et $\sigma = \sqrt{\frac{35}{12}} \approx 1{,}71$ : l'écart typique de la moyenne est d'environ $0{,}054$ pour $n = 1\,000$ et $0{,}017$ pour $n = 10\,000$. La moyenne théorique $E(X)$ est un nombre fixe, inconnu si l'on ne connaît pas la loi ; la moyenne empirique est une estimation calculée à partir des données simulées. Pour estimer $E(X)$ sans connaître la loi, on augmente $n$ jusqu'à ce que la moyenne se stabilise.

**Méthode de Monte-Carlo.** La méthode de Monte-Carlo estime une grandeur déterministe $I$ en l'écrivant comme l'espérance d'une variable aléatoire $Y$ que l'on sait simuler :
$$I = E(Y) \approx \frac{1}{n}\sum_{k=1}^{n} Y_k,$$
où $Y_1, \dots, Y_n$ sont $n$ copies indépendantes de $Y$. On remplace ainsi un calcul exact difficile par une moyenne de tirages.

**Exemple.** Pour estimer $\pi$, on tire $n$ points $(X_i, Y_i)$ indépendants et uniformes dans le carré $[0\,;\,1]^2$. La probabilité qu'un point tombe dans le quart de disque $x^2 + y^2 \le 1$ est le rapport des aires :
$$P(X^2 + Y^2 \le 1) = \frac{\pi/4}{1} = \frac{\pi}{4}.$$
Si $N_{\text{disque}}$ points tombent dans le quart de disque, la fréquence $N_{\text{disque}} / n$ estime $\frac{\pi}{4}$, d'où une estimation de $\pi$ :
- Niveau 0 : **def** estimation_pi(n) :
- Niveau 1 : compteur = 0
- Niveau 1 : **for** k in range(n) :
- Niveau 2 : x = random.random()
- Niveau 2 : y = random.random()
- Niveau 2 : **if** x fois x + y fois y <= 1 :
- Niveau 3 : compteur = compteur + 1
- Niveau 1 : **return** 4 fois compteur / n
Les deux coordonnées doivent être tirées par deux appels distincts : réutiliser le même tirage $x = y$ placerait tous les points sur la diagonale et ne donnerait pas $\pi$. L'erreur typique de l'estimation est de l'ordre de $\frac{1}{\sqrt{n}}$ : pour $n = 10\,000$, elle est d'environ $0{,}016$ ; pour $n = 10^6$, d'environ $0{,}0016$. Pour gagner un chiffre significatif, il faut donc cent fois plus de points.

Le même principe estime une intégrale : si $U$ suit la loi uniforme sur $[0\,;\,1[$, alors $E(f(U)) = \int_0^1 f(x)\,dx$. La moyenne des $f(U_i)$ pour $n$ tirages indépendants approche l'intégrale. Pour $f(x) = x^2$, on estime $\int_0^1 x^2\,dx = \frac{1}{3} \approx 0{,}3333$ ; pour $f(x) = e^x$, on estime $e - 1 \approx 1{,}71828$.

**Construction de l'exponentielle par la méthode d'Euler.** La fonction exponentielle est l'unique fonction dérivable sur $\mathbb{R}$ telle que $y' = y$ et $y(0) = 1$. Pour en approcher les valeurs sans formule explicite, la **méthode d'Euler** découpe $[0\,;\,T]$ avec un pas $h = \frac{T}{N}$ et pose $x_k = kh$. Sur chaque petit intervalle, on remplace la courbe par sa tangente : partant de $y_0 = 1$, on approche $y(x_k + h)$ par $y_k + h y'(x_k)$. Comme $y' = y$, cela donne
$$y_{k+1} = y_k + h y_k = (1 + h)y_k.$$
Plus généralement, pour résoudre $y' = f(x, y)$, le schéma d'Euler explicite est $y_{k+1} = y_k + h f(x_k, y_k)$. Ici, la récurrence est géométrique : $y_k = (1 + h)^k$, donc $y_k$ approche $e^{kh}$ et, pour $T = 1$,
$$y_N = \left(1 + \frac{1}{N}\right)^N \approx e.$$
Le programme suivant renvoie la liste des valeurs approchées :
- Niveau 0 : **def** euler_exp(T, N) :
- Niveau 1 : h = T / N
- Niveau 1 : y = [1.0]
- Niveau 1 : **for** k in range(N) :
- Niveau 2 : y.append(y[-1] + h fois y[-1])
- Niveau 1 : **return** y

**Exemple.** Pour $T = 1$, la liste y contient $N + 1$ valeurs et y[N] vaut $(1 + 1/N)^N$ :
- $N = 100$ : $y_N \approx 2{,}704814$ ;
- $N = 1\,000$ : $y_N \approx 2{,}716924$ ;
- $N = 10\,000$ : $y_N \approx 2{,}718146$.
La valeur exacte est $e \approx 2{,}718281828$. L'erreur passe d'environ $0{,}0135$ à $0{,}00136$, puis $0{,}000136$ : chaque multiplication de $N$ par $10$ divise l'erreur par $10$ environ. La méthode d'Euler est d'ordre $1$ : diviser le pas $h$ par $10$ divise l'erreur globale par $10$ à peu près. Géométriquement, les points $(x_k, y_k)$ sont reliés par des segments de pente $y_k$ : on obtient une ligne brisée, dite polygone d'Euler, qui reste ici sous la courbe de l'exponentielle. Pour $T$ quelconque, $y_N = (1 + T/N)^N$ approche $e^T$.

**Méthode pratique.** Pour mener une expérience simulée :
1. Modéliser : préciser la loi de $X$ ou l'équation différentielle ; fixer une graine avec random.seed pour la reproductibilité.
2. Simuler : random.random() < p pour un événement de probabilité $p$, randint(a, b) pour un entier uniforme, seuils cumulés pour une loi finie.
3. Estimer : moyenne empirique sum(L) / len(L), que l'on compare à $E(X)$ si elle est connue ; agrandir $n$ par paliers pour observer la stabilisation.
4. Monte-Carlo et Euler : écrire la quantité cherchée comme $E(Y)$ et moyenner $n$ copies indépendantes de $Y$ (erreur en $\frac{1}{\sqrt{n}}$) ; pour Euler, itérer $y_{k+1} = y_k + h f(x_k, y_k)$ et comparer deux valeurs de $N$.

**Pièges à éviter.**
- Réutiliser le même tirage pour $x$ et $y$ en Monte-Carlo : les points restent sur la diagonale et l'estimation est fausse.
- Croire que la moyenne empirique vaut exactement $E(X)$ : elle fluctue autour de $E(X)$, d'autant moins que $n$ est grand.
- Confondre random.random() (flottant dans $[0\,;\,1[$) avec randint(a, b) (entier entre $a$ et $b$ bornes incluses) ou choice(L).
- Se tromper dans les seuils cumulés : le deuxième test compare $u$ à $p_1 + p_2$ et non à $p_2$, car la branche n'est atteinte que si $u \ge p_1$.
- Conclure à partir d'une simulation avec un petit $n$ : un événement de probabilité $0{,}01$ peut très bien ne pas apparaître en $50$ essais.
- Dans la méthode d'Euler, oublier le facteur $h$ ou croire que l'erreur est d'ordre $2$ : diviser $h$ par $2$ divise seulement l'erreur par $2$.
- Croire qu'une simulation démontre une formule : elle ne fournit qu'une valeur approchée.`,
  },
  "1re-python-p6": {
    title: r`Erreurs fréquentes et pièges`,
    kind: "cours",
    body: r`**Indices hors limites et bornes de range.** Pour une liste $L$ de longueur $n$, les indices valides sont $0, 1, \dots, n - 1$, ainsi que les indices négatifs $-n, \dots, -1$. Un accès à $L[n]$ ou à $L[-n-1]$ provoque à l'exécution une erreur **IndexError** (indice hors limites). L'erreur n'est pas détectée à l'écriture du programme : elle survient seulement si l'instruction fautive est réellement exécutée. Les fautes de borne les plus fréquentes viennent de range :
- range(n) engendre $0, 1, \dots, n - 1$ : la borne $n$ est exclue, et il y a exactement $n$ valeurs ;
- range(a, b) engendre $a, a+1, \dots, b - 1$ ; range(a, b, p) avance de $p$ pas ;
- pour parcourir tous les indices de $L$, on écrit range(len(L)) et jamais range(len(L) + 1) ;
- pour comparer chaque élément $L[i]$ à son suivant $L[i+1]$, la boucle doit s'arrêter à $i = n - 2$, donc utiliser range(len(L) - 1).

Par ailleurs, une tranche L[0:100] ne lève jamais d'IndexError : elle est simplement tronquée à la longueur de la liste. Enfin, min([]), max([]) et L.pop() sur une liste vide lèvent une erreur, alors qu'une boucle for x in L sur une liste vide s'exécute zéro fois sans erreur.

**Exemple.** Soit $L = [3, 7, 2, 8]$, de longueur $n = 4$. Les accès L[0] et L[3] donnent respectivement $3$ et $8$ ; L[4] et L[-5] lèvent une IndexError. La boucle for i in range(4) visite les indices $0, 1, 2, 3$ ; la boucle for i in range(1, 5) visite $1, 2, 3, 4$ et échoue sur L[4]. Avec la liste vide $L = [ ]$, l'instruction L[0] lève immédiatement une IndexError, tandis que la boucle for x in L : n'affiche rien et ne produit aucune erreur.

**Parcours par indice contre parcours par valeur.** Deux boucles for d'apparence voisine ne font pas du tout le même travail. La boucle for x in L : parcourt les **valeurs** de la liste : à chaque tour, x reçoit une copie de la valeur de l'élément suivant. La boucle for i in range(len(L)) : parcourt les **indices** : i vaut successivement $0, 1, \dots, n - 1$, et c'est L[i] qui donne la valeur. Écrire for i in L : en croyant que i est un indice est une faute fréquente : si les éléments ne sont pas de petits entiers, L[i] lève une IndexError ; s'ils valent par exemple $0, 1, 2$, le programme peut fonctionner par coïncidence et donner un résultat faux sans erreur.

Le parcours par valeur convient à la lecture : somme, comptage, recherche d'une valeur, test d'une propriété. Le parcours par indice est nécessaire pour modifier la liste en place, comparer des voisins ou connaître la position. La fonction enumerate fournit les deux à la fois : for i, x in enumerate(L) : donne l'indice i et la valeur x. Attention aussi à ne pas confondre la valeur et l'indice quand on accumule : for x in range(len(L)) : s = s + x additionne les indices et non les éléments.

Enfin, on ne modifie pas une liste pendant qu'on la parcourt. Sur $L = [1, 2, 4, 6]$, la boucle for x in L : si x % 2 == 0 : L.remove(x) supprime $2$ puis $6$ mais oublie $4$, car la suppression décale les éléments suivants vers la gauche ; le résultat est [1, 4]. On construit plutôt une nouvelle liste, par exemple [x for x in L if x % 2 != 0], ou on parcourt une copie L[:].

**Exemple.** Soit notes = [12, 15, 9]. La boucle for x in notes : x = x + 1 laisse notes inchangée, car x n'est qu'une copie de chaque valeur ; en revanche, for i in range(len(notes)) : notes[i] = notes[i] + 1 transforme la liste en [13, 16, 10]. Avec la même liste, for x in range(len(notes)) : s = s + x donne $0 + 1 + 2 = 3$, alors que la somme des notes vaut $12 + 15 + 9 = 36$.

**Copie de liste et références partagées.** En Python, l'instruction M = L ne crée pas une nouvelle liste : elle donne un second nom au **même objet** en mémoire. On dit que M et L sont deux **alias** de la même liste. Toute modification de M, par exemple M[0] = 10 ou M.append(4), modifie donc aussi L. Ce comportement est une source d'erreurs difficile à repérer, car aucune instruction ne signale l'aliasing.

Pour obtenir une liste indépendante, on en fait une **copie** : M = L[:] (tranche complète), M = list(L) ou M = L.copy(). Modifier M ne touche alors plus L. La copie obtenue est dite **superficielle** : elle duplique la liste extérieure, mais les éléments eux-mêmes ne sont pas recopiés. Si la liste contient des listes, comme $L = [[1, 2], [3, 4]]$, une copie M = L[:] partage les listes intérieures : M[0][0] = 9 modifie aussi L[0][0]. Pour une copie en profondeur, on peut écrire [ligne[:] for ligne in L] ou utiliser la fonction copy.deepcopy du module copy.

Le même mécanisme s'applique aux fonctions : lorsqu'on passe une liste en argument, la fonction reçoit une référence vers la liste d'origine et peut la modifier. Une fonction qui écrit L.append(x) modifie la liste de l'appelant ; une fonction qui renvoie L + [x] laisse la liste d'origine intacte. Enfin, il faut distinguer sorted(L), qui renvoie une liste triée neuve sans modifier L, et L.sort(), qui trie L en place et renvoie None : écrire L = L.sort() remplace la liste par None.

**Exemple.** Avec $L = [3, 7, 2]$ : l'instruction M = L puis M[0] = 10 donne $L = [10, 7, 2]$. Si l'on reprend $L = [3, 7, 2]$ et que l'on écrit M = L[:] puis M[0] = 10, alors $L$ reste $[3, 7, 2]$ et $M$ vaut $[10, 7, 2]$. De même, M = L suivi de M = M + [4] ne modifie pas L, car l'affectation M = ... crée une nouvelle liste et la range dans M ; en revanche, M = L suivi de M += [4] modifie la liste partagée, donc L devient $[3, 7, 2, 4]$.

**Division entière et modulo.** Python propose deux divisions : l'opérateur / donne la division habituelle, toujours de type flottant, si bien que 6 / 2 vaut 3.0 et 7 / 2 vaut 3.5 ; l'opérateur // donne la **division entière** (ou quotient entier) et l'opérateur % donne le **reste** de la division euclidienne. Pour $b > 0$, les entiers $q = a // b$ et $r = a \% b$ vérifient
$$a = bq + r \qquad \text{avec} \qquad 0 \le r < b.$$
Plus généralement, pour $b \ne 0$, Python arrondit le quotient $q = a // b$ vers le bas (vers $-\infty$) et le reste $r = a \% b$ a le signe de $b$ (ou est nul), avec $\lvert r \rvert < \lvert b \rvert$. La fonction divmod(a, b) renvoie le couple (a // b, a % b).

Voici les cas à connaître : 7 // 2 vaut $3$ et 7 % 2 vaut $1$ ; -7 // 2 vaut $-4$ (et non $-3$) et -7 % 2 vaut $1$, car $-7 = 2 \times (-4) + 1$ ; 7 // (-2) vaut $-4$ et 7 % (-2) vaut $-1$ ; -7 // (-2) vaut $3$ et -7 % (-2) vaut $-1$. Diviser par zéro avec /, // ou % lève une ZeroDivisionError. Le reste modulo $2$ vaut $0$ pour un entier pair et $1$ pour un entier impair, y compris négatif : le test n % 2 == 0 est donc fiable pour la parité. Par ailleurs, en Python 3, // entre deux flottants renvoie un flottant : 7.0 // 2 vaut 3.0.

**Exemple.** Pour extraire les chiffres d'un entier en base $10$, le chiffre des unités est n % 10 et le nombre privé de ce chiffre est n // 10. La fonction suivante calcule la somme des chiffres d'un entier naturel :
- Niveau 0 : **def** somme_chiffres(n) :
- Niveau 1 : s = 0
- Niveau 1 : **while** n > 0 :
- Niveau 2 : s = s + n % 10
- Niveau 2 : n = n // 10
- Niveau 1 : **return** s
Pour n = 2026, les étapes donnent successivement $2026 = 10 \times 202 + 6$, $202 = 10 \times 20 + 2$, $20 = 10 \times 2 + 0$, $2 = 10 \times 0 + 2$ : la somme vaut $6 + 2 + 0 + 2 = 10$. Autre usage de divmod : 137 minutes valent divmod(137, 60), soit 2 heures et 17 minutes. Attention aux flottants : 0.1 + 0.2 vaut 0.30000000000000004 et 0.1 + 0.2 == 0.3 est faux ; on compare avec une tolérance, par exemple abs(x - 0.3) < 1e-9.

**Boucles infinies et terminaison.** Une boucle while répète son corps tant que sa condition est vraie ; si cette condition ne devient jamais fausse, le programme ne s'arrête plus : c'est une **boucle infinie**. Les causes habituelles sont faciles à reconnaître :
- la variable testée n'est jamais modifiée dans le corps, ou une autre variable est modifiée à sa place ;
- la variable évolue dans le mauvais sens : avec i = 0 et while i < 10 : i = i - 1, la condition reste toujours vraie ;
- la condition teste une égalité que la suite des valeurs saute : avec n = 4 et while n != 1 : n = n - 2, la variable prend les valeurs $4, 2, 0, -2, \dots$ sans jamais valoir $1$ ;
- la condition porte sur un flottant : avec x = 1.0 et while x != 0 : x = x - 0.1, les arrondis empêchent d'atteindre exactement $0$.

Pour écrire une boucle while sûre, il faut identifier la variable qui fait évoluer la condition et prouver que la boucle s'arrête, par exemple parce qu'un entier positif diminue strictement à chaque tour. Si la terminaison n'est pas évidente, on ajoute un **compteur de sécurité** : while condition and k < n_max :, avec incrémentation de k à chaque tour. Enfin, l'ordre des conditions compte : while i < len(L) and L[i] != 0 : est sans danger, car la seconde condition n'est évaluée que si la première est vraie ; inversées, L[i] peut être évalué hors limites.

**Exemple.** Le programme suivant ne s'arrête jamais, car i reste égal à $0$ :
- Niveau 0 : i = 0
- Niveau 0 : **while** i < 5 :
- Niveau 1 : print(i)
Il faut ajouter i = i + 1 dans le corps de la boucle pour afficher $0, 1, 2, 3, 4$. De même, while n != 1 : n = n - 2 s'arrête avec n = 5 (5, 3, 1) mais tourne indéfiniment avec n = 4. Pour une recherche de seuil, on ajoute un garde-fou : while u < M and k < n_max :.

**Méthode pratique.** Pour diagnostiquer et éviter les erreurs de programmation :
1. Lire le message d'erreur : sa dernière ligne indique le type (IndexError, NameError, TypeError, ZeroDivisionError) et la ligne fautive.
2. Vérifier les bornes : afficher len(L) ; pour un parcours par indice, écrire range(len(L)) ; pour comparer L[i] et L[i+1], écrire range(len(L) - 1).
3. Distinguer lecture et modification : parcours par valeur pour lire, par indice pour modifier ; ne pas supprimer d'éléments pendant un parcours, mais construire une nouvelle liste.
4. Pour dupliquer une liste, écrire M = L[:] ou M = list(L) ; se méfier des listes imbriquées et de l'aliasing.
5. Tester sur de petits jeux de données dont on connaît le résultat, puis sur les cas limites (liste vide, entier négatif, zéro).
6. Pour toute boucle while, repérer la variable qui fait sortir et prévoir un compteur de sécurité ; ne jamais tester l'égalité de flottants avec ==.

**Pièges à éviter.**
- Écrire range(len(L) + 1) ou accéder à L[len(L)] : IndexError ; le dernier indice valide est len(L) - 1.
- Écrire for i in L en croyant que i est un indice, ou for x in range(len(L)) en croyant que x est la valeur de l'élément.
- Croire que M = L copie la liste, ou que L.sort() renvoie une liste triée : L.sort() modifie L et renvoie None.
- Utiliser / en croyant obtenir un entier, ou oublier que // arrondit vers le bas pour les négatifs : -7 // 2 vaut -4.
- Comparer des flottants avec == ou tester une égalité exacte dans la condition d'une boucle while.
- Oublier de mettre à jour la variable testée dans une boucle while, ou écrire while True sans sortie par break.`,
  },
  "1re-suites-limites-intuitives": {
    title: r`Conjecturer la limite d'une suite`,
    kind: "cours",
    body: r`**Comportement des termes quand $n$ tend vers $+\infty$.** Une suite $(u_n)$ est une fonction définie sur $\mathbb{N}$ ou sur une partie de $\mathbb{N}$ : pour observer son comportement « à l'infini », on regarde les valeurs de $u_n$ lorsque l'indice $n$ devient très grand. Trois comportements types apparaissent :
- les termes se rapprochent d'un nombre réel fixe $\ell$ : on dit que la suite converge vers $\ell$, ou que $\ell$ est la limite de la suite, et l'on note $\lim\limits_{n \to +\infty} u_n = \ell$ ;
- les termes deviennent plus grands que n'importe quel nombre fixé à l'avance : la suite tend vers $+\infty$ (ou vers $-\infty$ si les termes deviennent plus petits que n'importe quel nombre négatif) ;
- les termes ne se stabilisent ni vers un réel, ni vers $+\infty$, ni vers $-\infty$ : la suite n'a pas de limite.

De façon intuitive, dire que $u_n$ tend vers $\ell$ signifie que, pour $n$ assez grand, tous les termes $u_n$ sont aussi proches que l'on veut de $\ell$. En Première, on conjecture ce comportement à partir d'un tableau de valeurs, d'un graphique ou d'une transformation algébrique de $u_n$ ; la définition rigoureuse et les théorèmes de comparaison sont au programme de Terminale.

**Propriété.** Si une suite possède une limite, celle-ci est unique : une suite ne peut pas tendre à la fois vers deux réels distincts, ni vers un réel et vers $+\infty$. De plus, le comportement à l'infini ne dépend pas des premiers termes : modifier un nombre fini de termes d'une suite ne change ni sa nature (convergente ou non) ni sa limite éventuelle.

**Exemple.** Soit $u_n = \frac{2n+1}{n+1}$ pour $n \ge 0$. En calculant les termes, on obtient $u_0 = 1$, $u_1 = 1{,}5$, $u_3 = 1{,}75$, $u_9 = 1{,}9$, $u_{99} = 1{,}99$, $u_{999} = 1{,}999$. Les termes semblent se rapprocher de $2$. Pour le confirmer, on réécrit
$$u_n = \frac{2(n+1) - 1}{n+1} = 2 - \frac{1}{n+1}.$$
Or $\frac{1}{n+1}$ devient aussi petit que l'on veut quand $n$ grandit : $u_n$ devient donc aussi proche que l'on veut de $2$. On conjecture que $\lim\limits_{n \to +\infty} u_n = 2$. Remarquons que $u_n < 2$ pour tout $n$ : la suite s'approche de $2$ par valeurs inférieures sans jamais l'atteindre.

**Suites géométriques $q^n$ selon la valeur de $q$.** Le comportement des puissances $q^n$ dépend du signe de $q$ et de sa position par rapport à $1$. En observant des tableaux de valeurs, on conjecture que :
- si $q > 1$, alors $q^n$ tend vers $+\infty$ ;
- si $q = 1$, alors $q^n = 1$ pour tout $n$ : la suite est constante, de limite $1$ ;
- si $0 < q < 1$, alors $q^n$ tend vers $0$ ;
- si $q = 0$, alors $q^n = 0$ pour tout $n \ge 1$ : la suite tend vers $0$ ;
- si $-1 < q < 0$, alors $q^n$ tend vers $0$, en changeant alternativement de signe ;
- si $q = -1$, la suite alterne $1$ et $-1$ : elle n'a pas de limite ;
- si $q < -1$, les valeurs $q^n$ alternent de signe avec une valeur absolue qui tend vers $+\infty$ : la suite n'a pas de limite.

**Justification.** Pour $q > 1$, écrivons $q = 1 + a$ avec $a > 0$. On admet que $q^n \ge 1 + n a$ pour tout $n$ : comme $1 + na$ devient plus grand que n'importe quel nombre fixé, il en va de même de $q^n$, donc $q^n$ tend vers $+\infty$. Pour $0 < q < 1$, on a $\frac{1}{q} > 1$, donc $\bigl(\frac{1}{q}\bigr)^n$ tend vers $+\infty$ et $q^n = \frac{1}{(1/q)^n}$ tend vers $0$. Enfin, pour $q < 0$, on écrit $q^n = (-1)^n \lvert q \rvert^n$ : le facteur $(-1)^n$ fait alterner le signe, tandis que $\lvert q \rvert^n$ tend vers $+\infty$ si $\lvert q \rvert > 1$, vers $1$ si $q = -1$, et vers $0$ si $\lvert q \rvert < 1$.

**Exemple.** Pour $q = \frac{3}{2}$, on obtient $q^{10} = \frac{59\,049}{1\,024} \approx 57{,}67$ et, plus généralement, $q^n$ tend vers $+\infty$. Pour $q = \frac{2}{3}$, qui est l'inverse de $\frac{3}{2}$, on obtient $q^{10} = \frac{1\,024}{59\,049} \approx 0{,}0173$ et $q^n$ tend vers $0$. Deux raisons inverses donnent donc des comportements opposés : l'une croît sans limite, l'autre s'écrase vers $0$. Pour $q = 1{,}1$, on a $q^{10} \approx 2{,}59$, $q^{50} \approx 117{,}39$, $q^{100} \approx 13\,780{,}61$ : la divergence vers $+\infty$ est certaine, mais lente au début.

**Propriété.** Pour $q > 0$, la suite géométrique de terme général $u_n = q^n$ est croissante si $q > 1$, constante si $q = 1$ et décroissante si $0 < q < 1$. En effet,
$$u_{n+1} - u_n = q^{n+1} - q^n = q^n(q - 1),$$
et $q^n > 0$ : le signe de la différence est donc celui de $q - 1$. Ce sens de variation confirme les conjectures précédentes : une suite croissante dont les termes restent supérieurs à un réel strictement positif ne peut pas tendre vers $0$, et une suite décroissante de termes positifs ne peut pas tendre vers $+\infty$.

**Suites tendant vers $+\infty$ ou $-\infty$ et suites sans limite.** Une suite $(u_n)$ tend vers $+\infty$ si, pour $n$ assez grand, $u_n$ dépasse n'importe quel nombre réel $M$ fixé à l'avance, aussi grand soit-il. C'est le cas de $u_n = n^2$, de $u_n = \sqrt{n}$, de $u_n = 2^n$, ou de toute suite arithmétique $u_n = u_0 + nr$ avec $r > 0$. De même, $u_n = -n^2$ ou $u_n = -2^n$ tend vers $-\infty$. Intuitivement, ajouter une suite bornée à une suite qui tend vers $+\infty$ donne encore une suite qui tend vers $+\infty$, et multiplier une suite qui tend vers $+\infty$ par un nombre $a > 0$ donne une suite qui tend vers $+\infty$.

**Propriété.** Toute suite croissante et majorée par un réel $M$ (c'est-à-dire telle que $u_n \le M$ pour tout $n$) converge vers une limite inférieure ou égale à $M$. Toute suite croissante qui n'est pas majorée tend vers $+\infty$. On énonce des propriétés analogues pour les suites décroissantes. Ces résultats, admis en Première, sont démontrés en Terminale ; ils fournissent un outil puissant pour justifier une conjecture de convergence.

**Exemple.** Soit $u_n = n + (-1)^n$ pour $n \ge 1$. Les premiers termes sont $u_1 = 0$, $u_2 = 3$, $u_3 = 2$, $u_4 = 5$, $u_5 = 4$ : la suite n'est pas croissante. Pourtant, si $n$ est pair, $u_n = n + 1$, et si $n$ est impair, $u_n = n - 1$. Dans tous les cas $u_n \ge n - 1$, donc $u_n$ dépasse n'importe quel nombre $M$ dès que $n > M + 1$. Ainsi $u_n$ tend vers $+\infty$ malgré ses oscillations.

**Exemple.** Soit $v_n = (-1)^n\, n$. Pour $n$ pair, $v_n = n$ prend des valeurs aussi grandes que l'on veut ; pour $n$ impair, $v_n = -n$ prend des valeurs aussi petites que l'on veut. La suite n'est donc ni convergente, ni tendant vers $+\infty$, ni tendant vers $-\infty$ : elle n'a pas de limite. Elle est pourtant non bornée, ce qui montre qu'une suite non bornée n'a pas nécessairement une limite égale à $+\infty$ ou à $-\infty$.

**Conjecturer une limite à partir d'une table ou d'un graphique.** En l'absence de démonstration, la conjecture repose sur plusieurs indices concordants :
- un tableau de valeurs pour des indices assez grands ($n = 10, 100, 1\,000, 10^6$) ;
- l'étude de la différence $u_n - \ell$ lorsque l'on devine un candidat $\ell$ : si $\lvert u_n - \ell \rvert$ devient aussi petit que l'on veut, on conjecture que la limite est $\ell$ ;
- une réécriture de $u_n$ qui fait apparaître une expression dont le comportement est connu, par exemple $u_n = 3 - \frac{2}{n+1}$ ;
- le sens de variation et un éventuel encadrement, en s'appuyant sur le fait qu'une suite croissante et majorée converge ;
- l'allure du nuage de points de coordonnées $(n\,;\,u_n)$, ou de la courbe de la fonction associée $x \mapsto f(x)$.

**Exemple.** Soit $u_n = 1 + \frac{(-1)^n}{n}$ pour $n \ge 1$. On calcule $u_1 = 0$, $u_2 = 1{,}5$, $u_3 \approx 0{,}667$, $u_4 = 1{,}25$, $u_{10} = 1{,}1$, $u_{11} \approx 0{,}909$, $u_{100} = 1{,}01$, $u_{101} \approx 0{,}990$. Les termes oscillent de part et d'autre de $1$, mais
$$\lvert u_n - 1 \rvert = \frac{1}{n}$$
devient aussi petit que l'on veut quand $n$ grandit. On conjecture donc que $\lim\limits_{n \to +\infty} u_n = 1$. Une suite peut ainsi converger sans être monotone.

**Exemple.** Soit $v_n = 1{,}01^n$. Un tableau limité aux vingt premiers rangs donne $v_{10} \approx 1{,}105$, $v_{20} \approx 1{,}220$, et pourrait faire croire à une convergence lente vers un réel proche de $1{,}2$. Il n'en est rien : en poursuivant, $v_{50} \approx 1{,}645$, $v_{100} \approx 2{,}705$ et $v_{500} \approx 144{,}77$. Comme $q = 1{,}01 > 1$, la suite $q^n$ tend vers $+\infty$. Une table de valeurs trop courte peut donc conduire à une conjecture fausse : la comparaison avec le cas général $q^n$ est ici indispensable.

**Méthode pratique.** Pour conjecturer la limite d'une suite :
1. Calculer les premiers termes, puis des termes pour $n = 10$, $n = 100$, $n = 1\,000$.
2. Chercher un réel $\ell$ qui semble approché et calculer $u_n - \ell$ pour des valeurs croissantes de $n$.
3. Transformer l'expression : séparer une constante et un terme qui tend vers $0$, ou reconnaître une suite géométrique $q^n$.
4. Comparer avec les comportements de référence : $n$, $n^2$, $\sqrt{n}$, $\frac{1}{n}$, $q^n$.
5. Croiser les indices (sens de variation, encadrement, graphique) et énoncer clairement la conjecture, en rappelant qu'elle reste à démontrer.

**Pièges à éviter.** Conclure trop vite à partir des premiers termes : une suite peut croître très lentement, comme $1{,}01^n$, ou rester longtemps proche d'une valeur avant de s'en éloigner. Croire qu'une suite croissante converge toujours : $u_n = n$ est croissante et tend vers $+\infty$. Croire que toute suite bornée converge : $(-1)^n$ est bornée et n'a pas de limite. Écrire qu'une suite tend vers $+\infty$ parce que quelques termes sont grands : il faut que tous les termes deviennent grands à partir d'un certain rang. Enfin, pour $q^n$, oublier les cas $q < 0$ et croire que $q^n$ tend vers $+\infty$ dès que $0 < q$ et $q \neq 1$, ce qui est faux lorsque $0 < q < 1$.`,
  },
  "1re-trigonometrie-longueur-arc": {
    title: r`Longueur d'arc et périmètre d'un secteur`,
    kind: "cours",
    body: r`**Mesure d'un angle en radians.** Le radian est la mesure d'un angle au centre qui intercepte, sur un cercle de rayon $r$, un arc de longueur égale au rayon $r$. Cette définition ne dépend pas du cercle choisi : si l'on double le rayon, la longueur interceptée double aussi.

Un tour complet correspond à un arc de longueur $2\pi r$, soit $2\pi$ radians :
$$2\pi\ \text{rad} = 360^\circ, \qquad \pi\ \text{rad} = 180^\circ.$$
Pour convertir, on utilise la proportionnalité entre mesure en degrés et mesure en radians :
$$\theta_{\text{rad}} = \frac{\pi}{180}\,\theta_{\text{deg}}, \qquad \theta_{\text{deg}} = \frac{180}{\pi}\,\theta_{\text{rad}}.$$

Les valeurs à connaître par cœur sont $30^\circ=\frac{\pi}{6}$, $45^\circ=\frac{\pi}{4}$, $60^\circ=\frac{\pi}{3}$, $90^\circ=\frac{\pi}{2}$, $180^\circ=\pi$, $270^\circ=\frac{3\pi}{2}$ et $360^\circ=2\pi$. Par exemple, $72^\circ$ correspond à $72\times\frac{\pi}{180}=\frac{2\pi}{5}$ radians, et $\frac{7\pi}{12}$ radians correspondent à $\frac{7\times 180}{12}=105^\circ$. En radians, les angles sont des nombres réels : un angle est positif dans le sens trigonométrique (anti-horaire) et négatif dans l'autre sens.

**Longueur d'un arc de cercle.** Sur un cercle de rayon $r$, un angle au centre de mesure $\theta$ radians intercepte un arc dont la longueur vaut
$$L = r\,\theta \qquad (\theta \text{ en radians}).$$

**Justification.** La longueur de l'arc est proportionnelle à la mesure de l'angle. Pour un angle de $2\pi$ radians (tour complet), la longueur vaut $2\pi r$ ; pour un angle $\theta$, elle vaut donc $\frac{\theta}{2\pi}\times 2\pi r = r\theta$. La formule redonne bien $L=2\pi r$ lorsque $\theta=2\pi$.

**Exemple.** Un cercle a pour rayon $r=5$ cm. Un angle au centre de $\frac{2\pi}{3}$ radians ($120^\circ$) intercepte un arc de longueur $L=5\times\frac{2\pi}{3}=\frac{10\pi}{3}\approx 10{,}47$ cm. À l'inverse, un arc de longueur $L=12$ cm sur un cercle de rayon $7$ cm correspond à un angle $\theta=\frac{L}{r}=\frac{12}{7}\approx 1{,}714$ rad, soit environ $98{,}2^\circ$.

**Remarque.** La relation $L=r\theta$ exige que $\theta$ soit exprimé en radians. En degrés, la longueur serait $L=\frac{\pi r\,\theta_{\text{deg}}}{180}$.

**Exemple.** Sur la Terre, assimilée à une sphère de rayon $R\approx 6\,371$ km, un arc de méridien d'angle $1^\circ=\frac{\pi}{180}$ rad a pour longueur $L=R\times\frac{\pi}{180}\approx 6\,371\times 0{,}017453\approx 111{,}2$ km. Un degré de latitude correspond donc à environ $111$ km sur le terrain.

**Périmètre et aire d'un secteur angulaire.** Un secteur angulaire de rayon $r$ et d'angle au centre $\theta$ radians est la portion du disque comprise entre deux rayons. Son périmètre est la somme de l'arc et des deux rayons :
$$\mathcal{P} = r\theta + 2r = r(\theta+2).$$
Son aire est proportionnelle à l'angle : pour $2\pi$ radians, l'aire du disque vaut $\pi r^2$, donc pour $\theta$ radians,
$$\mathcal{A} = \frac{\theta}{2\pi}\times \pi r^2 = \frac{1}{2}\,r^2\theta.$$
À retenir : l'aire d'un secteur est la moitié du produit du rayon par la longueur de l'arc, $\mathcal{A}=\frac{1}{2}rL$, par analogie avec l'aire d'un triangle.

**Exemple.** Un secteur de rayon $6$ cm et d'angle $\frac{\pi}{4}$ radians ($45^\circ$) a pour périmètre $\mathcal{P}=6\left(\frac{\pi}{4}+2\right)=12+\frac{3\pi}{2}\approx 16{,}71$ cm et pour aire $\mathcal{A}=\frac{1}{2}\times 6^2\times\frac{\pi}{4}=\frac{9\pi}{2}\approx 14{,}14$ cm$^2$.

**Exemple.** Un secteur a un périmètre de $20$ cm et un rayon de $8$ cm. On a $8(\theta+2)=20$, donc $\theta+2=2{,}5$ et $\theta=0{,}5$ rad. Son aire vaut alors $\frac{1}{2}\times 8^2\times 0{,}5=16$ cm$^2$.

**Pièges à éviter.** Utiliser la formule $L=r\theta$ avec un angle en degrés ; écrire $L=2r\theta$ ou oublier le rayon ; oublier les deux rayons dans le périmètre du secteur et écrire $\mathcal{P}=r\theta$ ; confondre aire et périmètre ; oublier le carré du rayon dans $\mathcal{A}=\frac{1}{2}r^2\theta$ ; croire que sur le cercle trigonométrique la longueur de l'arc vaut la mesure en degrés.

**Le cercle trigonométrique et l'enroulement de la droite réelle.** Le cercle trigonométrique est le cercle de centre $O$ et de rayon $1$. Avec $r=1$, la formule $L=r\theta$ devient
$$L = \theta :$$
sur le cercle trigonométrique, la longueur d'un arc est exactement égale à la mesure en radians de l'angle au centre qui l'intercepte. Un tour complet a pour longueur $2\pi$, un demi-cercle $\pi$, un quart de cercle $\frac{\pi}{2}$. C'est ce qui permet d'enrouler la droite réelle sur le cercle trigonométrique : à chaque réel $x$ on associe le point du cercle atteint après avoir parcouru un arc de longueur $x$ (dans le sens trigonométrique si $x>0$, dans le sens inverse si $x<0$). Le périmètre d'un secteur du cercle trigonométrique d'angle $\theta$ vaut $2+\theta$, et son aire $\frac{\theta}{2}$.

**Exemple.** Sur le cercle trigonométrique, le point associé au réel $x=7$ est atteint après un tour complet ($2\pi\approx 6{,}283$) puis un arc de longueur $7-2\pi\approx 0{,}717$ : ce point coïncide donc avec le point associé à $7-2\pi$. Deux réels $x$ et $x'$ définissent le même point si et seulement si $x'-x$ est un multiple entier de $2\pi$.

**Méthode pratique.** Pour un arc ou un secteur :
1. vérifier que l'angle est exprimé en radians (sinon convertir par $\theta_{\text{rad}}=\frac{\pi}{180}\,\theta_{\text{deg}}$) ;
2. choisir la bonne formule : $L=r\theta$ pour la longueur de l'arc, $\mathcal{P}=r(\theta+2)$ pour le périmètre du secteur, $\mathcal{A}=\frac{1}{2}r^2\theta$ pour son aire ;
3. remplacer $r$ et $\theta$ par leurs valeurs, garder les valeurs exactes (avec $\pi$), puis donner une valeur approchée avec l'unité ;
4. pour retrouver un angle, isoler $\theta$ dans la formule adaptée et contrôler que le résultat est plausible.`,
  },
  "1re-trigonometrie-triangle-rectangle": {
    title: r`Cosinus et sinus dans un triangle rectangle`,
    kind: "cours",
    body: r`**Cosinus, sinus et tangente dans un triangle rectangle.** Soit $ABC$ un triangle rectangle en $A$ et $\theta=\widehat{ABC}$ l'un de ses angles aigus. Les côtés se nomment par rapport à cet angle :
- $[BC]$ est l'hypoténuse, côté opposé à l'angle droit et plus long côté du triangle ;
- $[BA]$ est le côté adjacent à l'angle $\theta$ (il porte l'angle $\theta$) ;
- $[AC]$ est le côté opposé à l'angle $\theta$.

On définit
$$\cos\theta = \frac{BA}{BC} = \frac{\text{adjacent}}{\text{hypoténuse}}, \qquad \sin\theta = \frac{AC}{BC} = \frac{\text{opposé}}{\text{hypoténuse}}, \qquad \tan\theta = \frac{AC}{BA} = \frac{\text{opposé}}{\text{adjacent}}.$$
Ces rapports ne dépendent que de l'angle $\theta$, pas du triangle rectangle choisi : deux triangles rectangles ayant le même angle aigu sont semblables (leurs angles homologues sont égaux), donc leurs côtés homologues sont proportionnels et les rapports restent inchangés.

**Propriété.** Pour tout angle aigu $\theta$ :
$$0<\cos\theta<1, \qquad 0<\sin\theta<1, \qquad \cos^2\theta+\sin^2\theta=1, \qquad \tan\theta=\frac{\sin\theta}{\cos\theta}.$$

**Démonstration.** L'hypoténuse étant le plus long côté d'un triangle rectangle, les rapports adjacent sur hypoténuse et opposé sur hypoténuse sont strictement compris entre $0$ et $1$. Le théorème de Pythagore donne $BA^2+AC^2=BC^2$ ; en divisant par $BC^2$, on obtient $\frac{BA^2}{BC^2}+\frac{AC^2}{BC^2}=1$, soit $\cos^2\theta+\sin^2\theta=1$. Enfin $\frac{\sin\theta}{\cos\theta}=\frac{AC/BC}{BA/BC}=\frac{AC}{BA}=\tan\theta$.

**Lien avec le cercle trigonométrique et valeurs remarquables.** Plaçons-nous dans un repère orthonormé de centre $O$ et considérons le point $M$ du cercle trigonométrique tel que l'angle $\widehat{IOM}$ mesure $\theta$ radians, avec $0<\theta<\frac{\pi}{2}$. Soit $H$ le projeté orthogonal de $M$ sur la droite $(OI)$. Le triangle $OMH$ est rectangle en $H$ et son hypoténuse vaut $OM=1$ : ses côtés de l'angle droit valent donc $\cos\theta$ et $\sin\theta$. Plus généralement, dans un triangle rectangle d'hypoténuse $r$ et d'angle $\theta$, le côté adjacent à $\theta$ vaut $r\cos\theta$ et le côté opposé vaut $r\sin\theta$ : la définition par le triangle rectangle coïncide avec le cosinus et le sinus définis sur le cercle trigonométrique.

**Exemple.** Les valeurs remarquables se lisent sur deux triangles :
- un triangle rectangle isocèle de côtés de l'angle droit $1$ et $1$ a pour hypoténuse $\sqrt{2}$ et pour angles aigus $\frac{\pi}{4}$, d'où $\cos\frac{\pi}{4}=\sin\frac{\pi}{4}=\frac{1}{\sqrt{2}}=\frac{\sqrt{2}}{2}$ ;
- la moitié d'un triangle équilatéral de côté $2$ a pour côtés $1$, $\sqrt{3}$ et $2$, et pour angles aigus $\frac{\pi}{6}$ et $\frac{\pi}{3}$, d'où $\cos\frac{\pi}{3}=\sin\frac{\pi}{6}=\frac{1}{2}$ et $\cos\frac{\pi}{6}=\sin\frac{\pi}{3}=\frac{\sqrt{3}}{2}$.

On en déduit $\tan\frac{\pi}{4}=1$, $\tan\frac{\pi}{3}=\sqrt{3}$ et $\tan\frac{\pi}{6}=\frac{1}{\sqrt{3}}=\frac{\sqrt{3}}{3}$. Pour un angle aigu, la calculatrice doit être réglée en degrés si l'angle est donné en degrés, en radians s'il est donné en radians.

**Calculer des longueurs et des angles.** Dans un triangle rectangle, connaître un angle aigu et un côté permet de calculer les deux autres côtés :
$$BA = BC\cos\theta, \qquad AC = BC\sin\theta, \qquad AC = BA\tan\theta,$$
et réciproquement $BC=\frac{BA}{\cos\theta}=\frac{AC}{\sin\theta}$. Pour déterminer un angle aigu inconnu, on calcule le rapport adapté (opposé sur hypoténuse, adjacent sur hypoténuse ou opposé sur adjacent), puis on utilise les touches $\cos^{-1}$, $\sin^{-1}$ ou $\tan^{-1}$ de la calculatrice, ou les valeurs remarquables.

**Exemple.** $ABC$ est un triangle rectangle en $A$ avec $BC=8$ cm et $\widehat{ABC}=35^\circ$. Alors
$$BA=8\cos 35^\circ\approx 8\times 0{,}8192\approx 6{,}55\ \text{cm}, \qquad AC=8\sin 35^\circ\approx 8\times 0{,}5736\approx 4{,}59\ \text{cm}.$$
Contrôle par le théorème de Pythagore : $6{,}55^2+4{,}59^2\approx 42{,}90+21{,}07=63{,}97\approx 8^2$. On vérifie aussi $\tan\widehat{ABC}\approx\frac{4{,}59}{6{,}55}\approx 0{,}701\approx\tan 35^\circ$.

**Exemple.** Dans un triangle rectangle, l'hypoténuse mesure $10$ cm et le côté opposé à l'angle $\theta$ mesure $5$ cm. Alors $\sin\theta=\frac{5}{10}=\frac{1}{2}$, donc $\theta=\frac{\pi}{6}$ ($30^\circ$). Le côté adjacent vaut alors $10\cos\frac{\pi}{6}=5\sqrt{3}$ cm, et l'on retrouve $\tan\theta=\frac{5}{5\sqrt{3}}=\frac{1}{\sqrt{3}}$, en accord avec $\theta=\frac{\pi}{6}$.

**Exemple.** Une rampe de longueur $5$ m doit franchir une marche de $0{,}5$ m. Son angle d'inclinaison $\alpha$ vérifie $\sin\alpha=\frac{0{,}5}{5}=0{,}1$, donc $\alpha\approx 5{,}74^\circ$ (environ $0{,}100$ rad). La longueur horizontale parcourue vaut $5\cos\alpha\approx 5\times 0{,}995\approx 4{,}975$ m.

**Angles d'élévation et de dépression.** De nombreux problèmes de mesure se ramènent à un triangle rectangle : hauteur d'un arbre, longueur d'un câble, pente d'une rampe. L'angle d'élévation est l'angle entre l'horizontale et la ligne de visée vers un point situé au-dessus ; l'angle de dépression est l'angle entre l'horizontale et la ligne de visée vers un point situé au-dessous.

**Exemple.** Un observateur mesure l'angle d'élévation du sommet d'un arbre : $40^\circ$. Il se trouve à $12$ m du pied de l'arbre, supposé vertical. Le triangle formé par l'observateur, le pied et le sommet de l'arbre est rectangle au pied ; la hauteur $h$ de l'arbre vérifie $\tan 40^\circ=\frac{h}{12}$, donc
$$h=12\tan 40^\circ\approx 12\times 0{,}8391\approx 10{,}07\ \text{m}.$$
La hauteur de l'arbre est d'environ $10{,}1$ m.

**Méthode pratique.** Pour résoudre un problème de triangle rectangle :
1. repérer l'angle droit et nommer l'angle connu ou cherché $\theta$ ;
2. identifier l'hypoténuse et, par rapport à $\theta$, les côtés adjacents et opposés ;
3. choisir la relation adaptée : cosinus ou sinus (avec l'hypoténuse), tangente (sans hypoténuse), ou le théorème de Pythagore si aucun angle n'intervient ;
4. calculer, vérifier la vraisemblance (hypoténuse = plus long côté, angle aigu entre $0$ et $90^\circ$) et conclure avec l'unité.

**Pièges à éviter.** Confondre côté adjacent et côté opposé ; prendre un côté de l'angle droit pour l'hypoténuse ; utiliser le cosinus à la place du sinus, ou la tangente là où l'hypoténuse intervient ; laisser la calculatrice en mode radians pour un angle en degrés (ou l'inverse) ; appliquer le théorème de Pythagore à un triangle dont on ignore s'il est rectangle ; oublier que le cosinus et le sinus d'un angle aigu sont compris entre $0$ et $1$.`,
  },
  "1re-variables-aleatoires-approf": {
    title: r`Approfondissement — espérance, variance et fonction $x \mapsto E((X-x)^2)$`,
    kind: "approfondissement",
    body: r`**La fonction $x \mapsto E((X-x)^2)$.** Soit $X$ une variable aléatoire finie, d'espérance $\mu = E(X)$ et de variance $V(X)$. Pour tout nombre réel $x$, on pose
$$f(x) = E\bigl((X - x)^2\bigr).$$
La racine carrée de $f(x)$ est l'écart quadratique moyen entre $X$ et le nombre réel $x$. En développant le carré puis en utilisant la linéarité de l'espérance, on obtient
$$f(x) = E(X^2 - 2xX + x^2) = E(X^2) - 2x\,E(X) + x^2 = x^2 - 2\mu x + E(X^2).$$
La fonction $f$ est donc une fonction polynôme du second degré, de coefficient $1$ devant $x^2$ : sa courbe est une parabole tournée vers le haut. Grâce à la formule de König-Huygens $V(X) = E(X^2) - \mu^2$, sa forme canonique s'écrit
$$f(x) = (x - \mu)^2 + E(X^2) - \mu^2 = (x - \mu)^2 + V(X).$$
Le sommet de la parabole est donc le point de coordonnées $(\mu\,;\,V(X))$.

**Propriété.** Pour tout réel $x$, $f(x) = V(X) + (x - \mu)^2$. On lit sur cette écriture que :
- l'abscisse du sommet de la parabole est l'espérance $\mu$ ;
- l'ordonnée du sommet est la variance $V(X)$, qui est positive ou nulle ;
- le minimum de $f$ sur $\mathbb{R}$ vaut $V(X)$, atteint en $x = \mu$ et en ce point seulement ;
- l'écart type $\sigma(X) = \sqrt{V(X)}$ est la racine carrée de l'ordonnée du sommet.

Autrement dit, pour tout réel $x$, $E\bigl((X-x)^2\bigr) \ge V(X)$, avec égalité si et seulement si $x = E(X)$ : l'espérance est le réel qui minimise l'écart quadratique moyen entre $X$ et $x$.

**Exemple.** Pour un dé cubique équilibré, $\mu = \frac{7}{2}$ et $E(X^2) = \frac{1^2 + 2^2 + 3^2 + 4^2 + 5^2 + 6^2}{6} = \frac{91}{6}$. La formule de König-Huygens donne
$$V(X) = \frac{91}{6} - \Bigl(\frac{7}{2}\Bigr)^2 = \frac{91}{6} - \frac{49}{4} = \frac{182 - 147}{12} = \frac{35}{12}.$$
Ainsi $f(x) = \bigl(x - \frac{7}{2}\bigr)^2 + \frac{35}{12} = x^2 - 7x + \frac{91}{6}$. Le minimum de $f$ vaut $\frac{35}{12} \approx 2{,}92$, atteint en $x = 3{,}5$. Vérifions pour $x = 4$ : $f(4) = \bigl(\frac{1}{2}\bigr)^2 + \frac{35}{12} = \frac{1}{4} + \frac{35}{12} = \frac{19}{6}$, et directement $E\bigl((X-4)^2\bigr) = \frac{9 + 4 + 1 + 0 + 1 + 4}{6} = \frac{19}{6}$.

**L'espérance, minimiseur de l'écart quadratique.** La relation $f(x) = V(X) + (x - \mu)^2$ montre que l'espérance et la variance sont les deux nombres qui résument le mieux $X$ au sens des moindres carrés. Si l'on cherche à remplacer la valeur aléatoire $X$ par un nombre certain $x$ en minimisant l'erreur quadratique moyenne $E\bigl((X-x)^2\bigr)$, le meilleur choix est $x = E(X)$, et l'erreur minimale est exactement $V(X)$. L'espérance est donc le meilleur prédicteur quadratique de $X$, et la variance quantifie l'erreur incompressible de cette prédiction.

**Exemple.** Comparons deux variables d'espérance nulle : $X_1$ vaut $+1$ ou $-1$ avec la probabilité $\frac{1}{2}$ chacune, $X_2$ vaut $+10$ ou $-10$ avec la probabilité $\frac{1}{2}$ chacune. Alors $V(X_1) = 1$ et $V(X_2) = 100$, donc
$$f_1(x) = x^2 + 1 \qquad \text{et} \qquad f_2(x) = x^2 + 100.$$
Les deux paraboles ont le même axe et le même sommet en abscisse $0$, mais celle de $X_2$ est cent fois plus éloignée de l'axe des abscisses au sommet : la variance se lit comme la hauteur du sommet au-dessus de cet axe.

**Propriété.** Pour une série statistique $(x_1, \dots, x_N)$ de moyenne $\bar{x}$, la fonction $g(t) = \frac{1}{N}\sum_{i=1}^{N} (x_i - t)^2$ atteint son minimum en $t = \bar{x}$, et ce minimum est la variance de la série. En effet,
$$g(t) = t^2 - 2\bar{x}\,t + \frac{1}{N}\sum_{i=1}^{N} x_i^2 = (t - \bar{x})^2 + V.$$
C'est le même calcul que pour la variable aléatoire uniforme sur $\{x_1, \dots, x_N\}$ : moyenne et variance statistiques sont les cas particuliers de l'espérance et de la variance où toutes les issues ont la même probabilité.

**Propriété.** Si $Y = aX + b$ avec $a \neq 0$, alors $Y - x = a\bigl(X - \frac{x-b}{a}\bigr)$, donc
$$f_Y(x) = E\bigl((Y-x)^2\bigr) = a^2\, f_X\Bigl(\frac{x-b}{a}\Bigr).$$
La parabole de $Y$ s'obtient donc à partir de celle de $X$ en remplaçant $x$ par $\frac{x-b}{a}$ et en multipliant les ordonnées par $a^2$ : son sommet a pour coordonnées $\bigl(a\mu + b\,;\,a^2 V(X)\bigr)$. On retrouve ainsi $E(Y) = a\mu + b$ et $V(Y) = a^2 V(X)$.

**Exemple.** Avec le dé équilibré précédent et $Y = 2X - 7$, on obtient $E(Y) = 2 \times \frac{7}{2} - 7 = 0$ et $V(Y) = 4 \times \frac{35}{12} = \frac{35}{3}$. La fonction associée à $Y$ est donc $f_Y(x) = x^2 + \frac{35}{3}$, de minimum $\frac{35}{3} \approx 11{,}67$ atteint en $x = 0$.

**Variance d'une somme de variables indépendantes.** Rappelons que deux variables aléatoires $X$ et $Y$ sont indépendantes lorsque, pour toutes valeurs $x_i$ de $X$ et $y_j$ de $Y$,
$$P(X = x_i \text{ et } Y = y_j) = P(X = x_i) \times P(Y = y_j).$$
L'indépendance est la condition qui rend les variances additives, ce que la linéarité de l'espérance n'exigeait pas.

**Théorème.** Si $X$ et $Y$ sont indépendantes, alors
$$E(XY) = E(X)\,E(Y) \qquad \text{et} \qquad V(X + Y) = V(X) + V(Y).$$
Plus généralement, si $X_1, \dots, X_n$ sont indépendantes, alors
$$V(X_1 + X_2 + \dots + X_n) = V(X_1) + V(X_2) + \dots + V(X_n).$$
Ce résultat est présenté ici comme une ouverture : il s'ajoute à la linéarité de l'espérance, qui reste vraie sans aucune hypothèse d'indépendance.

**Démonstration.** Pour l'espérance du produit,
$$E(XY) = \sum_{i}\sum_{j} x_i y_j\, P(X = x_i \text{ et } Y = y_j) = \sum_{i}\sum_{j} x_i y_j\, P(X = x_i)\,P(Y = y_j) = \Bigl(\sum_{i} x_i P(X = x_i)\Bigr)\Bigl(\sum_{j} y_j P(Y = y_j)\Bigr) = E(X)\,E(Y).$$
En développant le carré et en utilisant la formule de König-Huygens,
$$V(X + Y) = E\bigl((X + Y)^2\bigr) - \bigl(E(X + Y)\bigr)^2 = E(X^2) + 2E(XY) + E(Y^2) - \bigl(E(X) + E(Y)\bigr)^2.$$
Comme $E(XY) = E(X)E(Y)$ et $E(X + Y) = E(X) + E(Y)$, les doubles produits s'annulent et il reste
$$V(X + Y) = \bigl(E(X^2) - E(X)^2\bigr) + \bigl(E(Y^2) - E(Y)^2\bigr) = V(X) + V(Y).$$

**Remarque.** Sans indépendance, la formule tombe en défaut. Si $Y = X$, alors $V(X + Y) = V(2X) = 4V(X)$, qui n'est pas égal à $2V(X)$ dès que $V(X) > 0$ ; si $Y = -X$, alors $X + Y = 0$ et $V(X + Y) = 0$. Pour l'espérance du produit, avec $X$ et $Y$ égaux au résultat d'un même dé équilibré, $E(XY) = E(X^2) = \frac{91}{6} \approx 15{,}17$ alors que $E(X)E(Y) = \frac{49}{4} = 12{,}25$ : l'écart vaut précisément $V(X) = \frac{35}{12}$.

**Méthode pratique.** Pour calculer la variance d'une somme de variables aléatoires :
1. Vérifier l'indépendance des variables (répétitions indépendantes d'une même expérience, dés distincts, tirages avec remise).
2. Calculer la variance de chaque terme ; pour un indicateur de probabilité $p$, $V = p(1 - p)$.
3. Additionner les variances, jamais les écarts types.
4. Prendre la racine carrée à la fin seulement pour obtenir l'écart type.
5. Contrôler que la variance obtenue est positive et que l'espérance de la somme reste comprise entre ses valeurs extrêmes possibles.

**Répéter des expériences indépendantes.** Considérons $n$ répétitions indépendantes d'une même expérience, et soit $X_i$ la variable associée à la $i$-ième répétition : les variables $X_1, \dots, X_n$ sont indépendantes et de même loi, d'espérance $\mu$ et de variance $V$. La somme $S_n = X_1 + \dots + X_n$ vérifie alors
$$E(S_n) = n\mu, \qquad V(S_n) = nV, \qquad \sigma(S_n) = \sqrt{n}\,\sigma.$$
L'espérance croît linéairement avec $n$, tandis que l'écart type ne croît qu'en $\sqrt{n}$. Si $\mu > 0$, la dispersion relative $\frac{\sigma(S_n)}{E(S_n)} = \frac{\sigma}{\mu\sqrt{n}}$ tend vers $0$ quand $n$ grandit : en répétant un grand nombre de fois une expérience indépendante, le total se concentre autour de son espérance.

**Exemple.** On lance $100$ fois un dé équilibré et on note $S$ la somme des résultats. Alors
$$E(S) = 100 \times \frac{7}{2} = 350, \qquad V(S) = 100 \times \frac{35}{12} = \frac{875}{3} \approx 291{,}67, \qquad \sigma(S) = \sqrt{\frac{875}{3}} \approx 17{,}08.$$
Pour le nombre $N$ de six obtenus, chaque lancer est un indicateur de probabilité $\frac{1}{6}$, donc d'espérance $\frac{1}{6}$ et de variance $\frac{1}{6} \times \frac{5}{6} = \frac{5}{36}$. Ainsi
$$E(N) = \frac{100}{6} = \frac{50}{3} \approx 16{,}67, \qquad V(N) = 100 \times \frac{5}{36} = \frac{125}{9} \approx 13{,}89, \qquad \sigma(N) = \sqrt{\frac{125}{9}} \approx 3{,}73.$$

**Exemple.** Une compagnie d'assurance couvre $n$ contrats indépendants. Pour chaque contrat, le coût est de $1\,000$ € avec la probabilité $0{,}01$, et nul sinon. Par contrat, $\mu = 10$ € et $V = 1\,000^2 \times 0{,}01 \times 0{,}99 = 9\,900$, d'où $\sigma \approx 99{,}50$ €. Pour $n = 10\,000$ contrats, $E(S) = 100\,000$ €, $V(S) = 99\,000\,000$ et $\sigma(S) \approx 9\,950$ €. La dispersion relative passe de $995\,\%$ pour un contrat à $9{,}95\,\%$ pour le portefeuille complet : elle est divisée par $100 = \sqrt{10\,000}$. C'est l'effet de mutualisation des risques.

**Remarque.** Au programme de Terminale, l'inégalité de Bienaymé-Tchebychev précise cette concentration : pour tout réel $a > 0$, $P\bigl(\lvert X - E(X) \rvert \ge a\bigr) \le \frac{V(X)}{a^2}$. Pour la somme de $100$ dés et $a = 50$, elle donne $P\bigl(\lvert S - 350 \rvert \ge 50\bigr) \le \frac{875/3}{2\,500} = \frac{7}{60} \approx 0{,}117$ : la somme s'écarte de plus de $50$ de son espérance avec une probabilité inférieure à $12\,\%$.

**Pièges à éviter.** Croire que $V(X + Y) = V(X) + V(Y)$ est toujours vraie : la formule exige l'indépendance. Additionner les écarts types au lieu des variances, ou écrire $\sigma(X + Y) = \sigma(X) + \sigma(Y)$. Croire que $E\bigl((X-x)^2\bigr)$ est minimal en $x = 0$ ou en une valeur prise par $X$ : le minimum est atteint en $x = E(X)$, qui n'est pas nécessairement une valeur de $X$. Confondre le minimum de $f$, qui est la variance $V(X)$, avec l'écart type $\sigma(X) = \sqrt{V(X)}$. Enfin, croire que la variance peut être négative : $V(X) = E\bigl((X - E(X))^2\bigr) \ge 0$.`,
  },
  "1re-variables-aleatoires-jeux": {
    title: r`Jeux équitables et espérance d'un gain`,
    kind: "cours",
    body: r`**Gain algébrique d'un jeu de hasard.** Dans un jeu de hasard, un joueur verse une mise $m$ (exprimée en euros) avant l'épreuve, puis reçoit un gain brut $B$, positif ou nul, qui dépend du résultat. Le gain algébrique (ou gain net) du joueur est la variable aléatoire
$$G = B - m.$$
C'est le bilan financier de la partie : $G > 0$ signifie un bénéfice, $G < 0$ une perte. Par linéarité de l'espérance,
$$E(G) = E(B) - m.$$
L'espérance $E(G)$ s'interprète comme le gain moyen par partie lorsque l'on joue un grand nombre de fois dans les mêmes conditions. Trois cas se présentent : si $E(G) > 0$, le jeu est favorable au joueur ; si $E(G) < 0$, il lui est défavorable, donc favorable à l'organisateur ; si $E(G) = 0$, le jeu est équitable.

**Exemple.** Une roue de loterie est partagée en $8$ secteurs égaux : $1$ secteur rapporte $10$ €, $2$ secteurs rapportent $4$ € et les $5$ autres ne rapportent rien. La mise est de $3$ €. Notons $B$ le gain brut. Alors
$$E(B) = 10 \times \frac{1}{8} + 4 \times \frac{2}{8} + 0 \times \frac{5}{8} = \frac{18}{8} = \frac{9}{4} = 2{,}25.$$
Le gain algébrique $G = B - 3$ vérifie donc
$$E(G) = E(B) - 3 = 2{,}25 - 3 = -0{,}75.$$
Le jeu est défavorable au joueur : sur $100$ parties, la perte moyenne serait d'environ $75$ € pour $300$ € de mises. Remarquons que le joueur gagne de l'argent dans $3$ cas sur $8$, et pourtant le jeu lui est défavorable en moyenne.

**Jeu équitable et mise juste.** Un jeu est dit équitable lorsque l'espérance du gain algébrique est nulle : $E(G) = 0$. D'après la relation $E(G) = E(B) - m$, cette condition équivaut à
$$m = E(B).$$
La mise qui rend le jeu équitable s'appelle la mise juste, ou mise équitable : elle est égale à l'espérance du gain brut. Un jeu équitable n'est pas un jeu où l'on gagne « une fois sur deux », ni un jeu où l'on ne perd jamais : c'est un jeu où, sur un grand nombre de parties, les gains et les pertes se compensent en moyenne. Des issues très dissymétriques peuvent parfaitement conduire à une mise juste.

**Exemple.** Une loterie propose des tickets à $m$ euros. Chaque ticket gagne $200$ € avec la probabilité $\frac{1}{200}$, $20$ € avec la probabilité $\frac{5}{200}$, et rien sinon. L'espérance du gain brut vaut
$$E(B) = 200 \times \frac{1}{200} + 20 \times \frac{5}{200} = 1 + 0{,}5 = 1{,}50.$$
La mise juste est donc de $1{,}50$ €. Si le ticket est vendu $2$ €, l'espérance de gain du joueur est $E(G) = 1{,}50 - 2 = -0{,}50$ € par ticket. Pour $1\,000$ tickets vendus, l'organisateur encaisse $2\,000$ € et distribue en moyenne $1\,500$ € de lots : sa marge moyenne est de $500$ €.

**Remarque.** À la roulette française, il y a $37$ cases numérotées de $0$ à $36$. Avec une mise de $10$ € sur un numéro précis, le gain brut est de $360$ € si ce numéro sort, donc $E(B) = \frac{360}{37} \approx 9{,}73$ € et $E(G) = \frac{360}{37} - 10 = -\frac{10}{37} \approx -0{,}27$ €. Avec la même mise de $10$ € sur une couleur, on gagne $20$ € si l'une des $18$ cases de cette couleur sort, donc $E(B) = 20 \times \frac{18}{37} = \frac{360}{37}$ € : la mise sur un numéro et la mise sur une couleur ont exactement la même espérance de gain. Le gros gain rare et le petit gain fréquent se compensent dans l'espérance.

**Comparer deux stratégies.** Lorsqu'un joueur a le choix entre plusieurs stratégies (plusieurs paris, plusieurs grilles, plusieurs façons de répartir une mise), l'espérance de gain permet de les classer du point de vue du gain moyen : à mises comparables, la stratégie d'espérance la plus élevée est la plus intéressante à long terme. Cependant, deux stratégies peuvent avoir des espérances proches ou égales et des profils de risque très différents : l'espérance mesure le centre de la distribution des gains, pas sa dispersion, que l'on mesure par la variance et l'écart type.

**Exemple.** Un joueur hésite entre deux stratégies, toutes deux avec une mise de $2$ €. La stratégie $A$ consiste à gagner $6$ € (brut) avec la probabilité $\frac{1}{2}$, et rien sinon. La stratégie $B$ consiste à gagner $25$ € (brut) avec la probabilité $\frac{1}{10}$, et rien sinon. Pour $A$, le gain algébrique vaut $+4$ € ou $-2$ €, donc
$$E(G_A) = 6 \times \frac{1}{2} - 2 = 1, \qquad V(G_A) = \frac{4^2 + (-2)^2}{2} - 1^2 = 9, \qquad \sigma(G_A) = 3.$$
Pour $B$, le gain algébrique vaut $+23$ € ou $-2$ €, donc
$$E(G_B) = 25 \times \frac{1}{10} - 2 = 0{,}5, \qquad V(G_B) = 0{,}1 \times 23^2 + 0{,}9 \times (-2)^2 - 0{,}5^2 = 56{,}25, \qquad \sigma(G_B) = 7{,}5.$$
La stratégie $B$ offre le plus gros gain possible, mais la stratégie $A$ est meilleure en espérance $(1 > 0{,}5)$ et bien moins risquée $(3 < 7{,}5)$ : elle domine $B$ sur les deux plans.

**Méthode pratique.** Pour analyser un jeu ou comparer deux stratégies :
1. Repérer la mise $m$ et décrire le gain brut $B$ par sa loi de probabilité.
2. Calculer $E(B)$, puis $E(G) = E(B) - m$. Conclure : favorable, défavorable ou équitable.
3. Pour une mise inconnue, résoudre l'équation $E(G) = 0$, c'est-à-dire $m = E(B)$.
4. Pour comparer deux stratégies : comparer d'abord les espérances de gain, puis, si elles sont proches, les risques (étendue des gains possibles, écart type, probabilité de perdre la mise).
5. Conclure en tenant compte de l'objectif : répétition d'un grand nombre de parties ou pari unique.

**Décider face au hasard.** L'espérance est le critère de décision naturel lorsque la situation est répétée un grand nombre de fois : un joueur qui joue mille parties a intérêt à choisir la stratégie d'espérance maximale, et un organisateur doit fixer une mise supérieure à l'espérance du gain brut pour dégager une marge. Pour une décision unique, l'espérance ne prédit pas ce qui va se produire : elle résume ce qui se passerait en moyenne sur une multitude de situations identiques. Deux personnes raisonnables peuvent donc faire des choix différents devant le même jeu, selon leur aversion au risque, leur besoin de sécurité ou l'importance de leur fortune.

**Exemple.** Un cycliste assure contre le vol un vélo d'une valeur de $1\,200$ €. La probabilité que le vélo soit volé dans l'année est $0{,}03$. Le coût moyen du sinistre est donc $1\,200 \times 0{,}03 = 36$ €. La prime annuelle est fixée à $48$ €. Du point de vue de l'assureur, la marge moyenne par contrat vaut $48 - 36 = 12$ € : sur $2\,000$ contrats, la marge moyenne atteint $24\,000$ €. Du point de vue de l'assuré, l'espérance de gain algébrique est $36 - 48 = -12$ € : il accepte une perte moyenne de $12$ € par an pour éviter le risque, rare mais lourd, de perdre $1\,200$ €.

**Pièges à éviter.** Confondre gain brut et gain algébrique en oubliant de retirer la mise : on écrit $E(G) = E(B)$ au lieu de $E(G) = E(B) - m$. Croire qu'un jeu équitable garantit de ne rien perdre : il assure seulement que gains et pertes se compensent en moyenne sur un grand nombre de parties ; sur un petit nombre de parties, le résultat reste aléatoire. Croire qu'une forte probabilité de gagner suffit à rendre un jeu favorable : avec une mise de $3$ € et un gain brut de $4$ € une fois sur deux, $E(G) = 2 - 3 = -1$ €, le jeu est très défavorable. Comparer deux stratégies par leur plus gros gain possible ou par la seule espérance sans regarder le risque. Enfin, énoncer une espérance de gain sans préciser la mise, qui fait partie intégrante du jeu.`,
  },
  "1re-variables-aleatoires-linearite": {
    title: r`Linéarité de l'espérance`,
    kind: "cours",
    body: r`**Espérance d'une variable aléatoire finie.** Une variable aléatoire réelle $X$ qui prend un nombre fini de valeurs $x_1, x_2, \dots, x_n$ avec les probabilités respectives $p_1, p_2, \dots, p_n$ (où $p_i \ge 0$ et $\sum_{i=1}^{n} p_i = 1$) a pour espérance le nombre réel
$$E(X) = \sum_{i=1}^{n} x_i\, p_i = x_1 p_1 + x_2 p_2 + \dots + x_n p_n.$$
C'est la moyenne des valeurs de $X$ pondérée par leurs probabilités : si l'on répète l'expérience un grand nombre de fois dans des conditions identiques, la moyenne des valeurs observées se rapproche de $E(X)$.

**Propriété.** Pour toute variable aléatoire constante égale à $c \in \mathbb{R}$, on a $E(c) = c$. Si $X \ge 0$ (c'est-à-dire si toutes les valeurs de $X$ sont positives ou nulles), alors $E(X) \ge 0$. Plus généralement, si $X \le Y$ valeur par valeur, alors $E(X) \le E(Y)$. En particulier, si $m$ et $M$ désignent la plus petite et la plus grande valeur prises par $X$, alors
$$m \le E(X) \le M.$$
Ces propriétés traduisent simplement que $E(X)$ est une moyenne pondérée par des probabilités positives de somme $1$.

**Exemple.** Pour un dé cubique bien équilibré, si $X$ est le numéro obtenu, alors $p_i = \frac{1}{6}$ pour $i$ allant de $1$ à $6$ et
$$E(X) = \frac{1+2+3+4+5+6}{6} = \frac{21}{6} = \frac{7}{2} = 3{,}5.$$
L'espérance $3{,}5$ n'est pas une issue possible du dé : elle ne représente pas la valeur la plus probable, mais la moyenne à long terme. Pour un dé truqué tel que $P(X = 1) = P(X = 2) = P(X = 3) = P(X = 4) = \frac{1}{12}$ et $P(X = 5) = P(X = 6) = \frac{1}{3}$, on obtient
$$E(X) = \frac{1+2+3+4}{12} + \frac{5+6}{3} = \frac{5}{6} + \frac{22}{6} = \frac{9}{2} = 4{,}5 :$$
le dé truqué « rapporte » en moyenne davantage que le dé équilibré.

**Linéarité de l'espérance.** Soient $X$ et $Y$ deux variables aléatoires définies sur le même univers fini, et $a$ un nombre réel. Alors
$$E(X + Y) = E(X) + E(Y) \qquad \text{et} \qquad E(aX) = a\,E(X).$$
Par conséquent, pour tous réels $a$ et $b$,
$$E(aX + b) = a\,E(X) + b.$$
Fait remarquable : cette égalité est vraie pour toutes les variables $X$ et $Y$, qu'elles soient indépendantes ou non. On dit que l'espérance est linéaire ; c'est la propriété la plus utilisée du chapitre.

**Démonstration.** Supposons que $X$ prenne les valeurs $x_1, \dots, x_r$ et $Y$ les valeurs $y_1, \dots, y_s$. Notons $p_{ij} = P(X = x_i \text{ et } Y = y_j)$. En regroupant les issues selon la valeur de $X$, puis selon celle de $Y$, on a
$$P(X = x_i) = \sum_{j=1}^{s} p_{ij} \qquad \text{et} \qquad P(Y = y_j) = \sum_{i=1}^{r} p_{ij}.$$
La variable $X + Y$ prend les valeurs $x_i + y_j$ avec les probabilités $p_{ij}$, donc
$$E(X+Y) = \sum_{i=1}^{r}\sum_{j=1}^{s} (x_i + y_j)\, p_{ij} = \sum_{i=1}^{r} x_i \Bigl(\sum_{j=1}^{s} p_{ij}\Bigr) + \sum_{j=1}^{s} y_j \Bigl(\sum_{i=1}^{r} p_{ij}\Bigr) = E(X) + E(Y).$$
Ensuite, $E(aX) = \sum_{i} (a x_i)\, P(X = x_i) = a \sum_{i} x_i\, P(X = x_i) = a\,E(X)$, et comme $E(b) = b$, on obtient $E(aX + b) = E(aX) + E(b) = a\,E(X) + b$.

**Exemple.** On lance deux dés équilibrés et on note $X$ le résultat du premier dé, $Y$ celui du second, puis $S = X + Y$ la somme. Comme $E(X) = E(Y) = \frac{7}{2}$, la linéarité donne immédiatement
$$E(S) = E(X) + E(Y) = \frac{7}{2} + \frac{7}{2} = 7,$$
sans énumérer les $36$ issues équiprobables. De même, si $G = X + 2Y - 5$, alors $E(G) = \frac{7}{2} + 2 \times \frac{7}{2} - 5 = \frac{11}{2}$. Enfin, pour $Z$ comprise entre $1$ et $6$ et $W = -3Z + 10$, on a $E(W) = -3E(Z) + 10$, qui est compris entre $-8$ et $7$ : un contrôle de cohérence utile.

**Combinaisons linéaires de variables aléatoires.** En appliquant la linéarité plusieurs fois, on obtient que pour toutes variables aléatoires $X_1, \dots, X_n$ définies sur le même univers et tous réels $a_1, \dots, a_n$,
$$E(a_1 X_1 + a_2 X_2 + \dots + a_n X_n) = a_1 E(X_1) + a_2 E(X_2) + \dots + a_n E(X_n).$$
Ainsi $E(X - Y) = E(X) - E(Y)$ et $E(X_1 + \dots + X_n) = E(X_1) + \dots + E(X_n)$. Pour une transformation affine $t \mapsto at + b$, l'espérance de $aX + b$ s'obtient en appliquant cette même transformation à $E(X)$ : ajouter $b$ à toutes les valeurs décale l'espérance de $b$, multiplier toutes les valeurs par $a$ multiplie l'espérance par $a$.

**Exemple.** Un questionnaire comporte $10$ questions ; chaque bonne réponse rapporte $4$ points, chaque mauvaise réponse en retire $2$, et toute copie reçoit $1$ point de présentation. Soit $B$ le nombre de bonnes réponses, $F = 10 - B$ le nombre de mauvaises réponses et $S = 4B - 2F + 1$ le score total. Alors
$$S = 4B - 2(10 - B) + 1 = 6B - 19, \qquad \text{donc} \qquad E(S) = 6\,E(B) - 19.$$
Si un élève répond au hasard de sorte que $E(B) = 2{,}5$, on obtient $E(S) = 6 \times 2{,}5 - 19 = -4$ : son score moyen serait négatif, ce qui reflète le barème dissuasif.

**Méthode pratique.** Pour calculer l'espérance d'une quantité liée au hasard :
1. Exprimer cette quantité comme combinaison linéaire $a_1X_1 + \dots + a_nX_n$ de variables élémentaires dont on sait calculer l'espérance séparément.
2. Calculer chaque $E(X_i)$ à partir de sa loi, ou remarquer que $X_i$ est un indicateur : si $X_i$ vaut $1$ lorsque l'événement $A_i$ est réalisé et $0$ sinon, alors $E(X_i) = P(A_i)$.
3. Appliquer la linéarité, sans se demander si les variables sont indépendantes.
4. Contrôler que le résultat est compris entre la plus petite et la plus grande valeur possibles de la quantité étudiée.

**Pièges à éviter.** Croire qu'il faut l'indépendance pour écrire $E(X+Y) = E(X) + E(Y)$ : c'est faux, la linéarité est vraie dans tous les cas. Écrire $E(XY) = E(X)E(Y)$ ou $E(X^2) = E(X)^2$ : ces égalités sont fausses en général (ainsi $V(X) = E(X^2) - E(X)^2 \ge 0$, avec égalité seulement lorsque $X$ est constante). Confondre espérance et valeur la plus probable, ou croire que $E(X)$ doit être une valeur prise par $X$. Oublier qu'une variable constante $c$ a pour espérance $c$, et non $0$.

**Somme de variables aléatoires et indicateurs.** Le cas le plus important est celui d'une somme $X = X_1 + \dots + X_n$ où chaque $X_i$ est l'indicateur d'un événement $A_i$ : $X_i$ vaut $1$ si $A_i$ est réalisé, $0$ sinon. Alors $E(X_i) = P(A_i)$ et la linéarité donne
$$E(X) = P(A_1) + P(A_2) + \dots + P(A_n),$$
même lorsque les événements $A_i$ ne sont pas indépendants. Cette formule permet de calculer des espérances difficiles à obtenir par la loi complète de $X$.

**Exemple.** On lance $n$ fois un dé équilibré et on note $X$ le nombre de six obtenus. Pour $i$ allant de $1$ à $n$, $X_i$ est l'indicateur « le $i$-ième lancer donne un six », de probabilité $\frac{1}{6}$. Ainsi $X = X_1 + \dots + X_n$ et
$$E(X) = n \times \frac{1}{6} = \frac{n}{6}.$$
Pour $n = 20$ lancers, $E(X) = \frac{20}{6} = \frac{10}{3} \approx 3{,}33$. De même, si l'on lance $n$ dés et que $S$ désigne la somme des résultats, $S = X_1 + \dots + X_n$ avec $E(X_i) = \frac{7}{2}$, d'où $E(S) = \frac{7n}{2}$ : pour $100$ dés, l'espérance de la somme vaut $350$.

**Exemple.** $n$ personnes déposent leur chapeau au vestiaire et en reprennent un au hasard. Soit $X$ le nombre de personnes qui retrouvent leur propre chapeau. Pour chaque personne $i$, l'indicateur $X_i$ vaut $1$ si elle retrouve son chapeau. Parmi les $n!$ répartitions équiprobables, $(n-1)!$ laissent le chapeau $i$ à sa place, donc $P(X_i = 1) = \frac{(n-1)!}{n!} = \frac{1}{n}$. Par linéarité,
$$E(X) = \sum_{i=1}^{n} \frac{1}{n} = n \times \frac{1}{n} = 1.$$
Quel que soit le nombre de personnes, il y a en moyenne exactement une personne qui retrouve son chapeau. Pour $n = 3$, la vérification directe sur les $6$ répartitions donne $\frac{3 + 1 + 1 + 1 + 0 + 0}{6} = 1$.

**Remarque.** Le calcul précédent illustre la force de la linéarité : il donne $E(X)$ sans connaître la loi de $X$, qui est délicate à établir. En revanche, la linéarité ne renseigne pas sur la dispersion de $X$ autour de son espérance : c'est le rôle de la variance, étudiée dans l'approfondissement de ce chapitre lorsque les variables sont indépendantes.`,
  },
  "2nde-pourcentages-p2": {
    title: r`Taux d'évolution moyen et évolutions équivalentes`,
    kind: "cours",
    body: r`**Évolution globale sur plusieurs étapes.** Lorsqu'une grandeur $V_0>0$ subit $n$ évolutions successives de coefficients multiplicateurs $CM_1, CM_2, \ldots, CM_n$, sa valeur finale vaut
$$V_n = V_0 \times CM_1 \times CM_2 \times \cdots \times CM_n.$$
Le **coefficient multiplicateur global** est donc le produit
$$CM_{\text{global}} = \frac{V_n}{V_0} = CM_1 \times CM_2 \times \cdots \times CM_n,$$
et le **taux d'évolution global** est $t_{\text{global}} = CM_{\text{global}} - 1$. En particulier, si les $n$ évolutions sont identiques de coefficient $CM$, alors $V_n = V_0 \times CM^n$ et $CM_{\text{global}} = CM^n$.

**Propriété.** Le coefficient multiplicateur global ne dépend que de la valeur initiale et de la valeur finale : c'est le nombre par lequel il faut multiplier $V_0$ pour obtenir directement $V_n$. L'ordre des évolutions ne change pas le coefficient global, car la multiplication est commutative. En revanche, les taux d'évolution ne s'additionnent jamais : pour deux évolutions de taux $t_1$ et $t_2$,
$$CM_{\text{global}} = (1+t_1)(1+t_2) = 1 + t_1 + t_2 + t_1t_2,$$
et le terme produit $t_1t_2$ n'est pas nul en général.

**Exemple.** Un article coûte $250$ €. Son prix augmente de $10\,\%$, puis baisse de $20\,\%$, puis augmente de $50\,\%$. Les coefficients sont $1{,}1$, $0{,}8$ et $1{,}5$, donc
$$CM_{\text{global}} = 1{,}1 \times 0{,}8 \times 1{,}5 = 1{,}32.$$
Le prix final est $250 \times 1{,}32 = 330$ €. On vérifie en détail : $250 \times 1{,}1 = 275$, puis $275 \times 0{,}8 = 220$, puis $220 \times 1{,}5 = 330$. La hausse globale est de $32\,\%$, et non de $10 - 20 + 50 = 40\,\%$.

**Taux d'évolution moyen.** Soit une grandeur passant de $V_0>0$ à $V_n>0$ en $n$ étapes ($n \ge 1$). Le **coefficient multiplicateur moyen** par étape est l'unique nombre $CM_{\text{moyen}}>0$ tel que
$$(CM_{\text{moyen}})^n = \frac{V_n}{V_0} = CM_{\text{global}}.$$
On a donc
$$CM_{\text{moyen}} = \left(\frac{V_n}{V_0}\right)^{1/n}$$
et le **taux d'évolution moyen** par étape est
$$t_{\text{moyen}} = CM_{\text{moyen}} - 1 = \left(\frac{V_n}{V_0}\right)^{1/n} - 1.$$
Pour $n=2$, $CM_{\text{moyen}} = \sqrt{\dfrac{V_2}{V_0}}$ (racine carrée positive) ; pour $n=3$, $CM_{\text{moyen}} = \sqrt[3]{\dfrac{V_3}{V_0}}$.

**Remarque.** Le taux d'évolution moyen est le taux constant qui, répété $n$ fois, donnerait la même valeur finale que les $n$ évolutions réelles. Ce n'est pas la moyenne arithmétique des taux : si un prix augmente de $10\,\%$ puis de $30\,\%$, le coefficient global vaut $1{,}1 \times 1{,}3 = 1{,}43$, donc $CM_{\text{moyen}} = \sqrt{1{,}43} \approx 1{,}196$ et $t_{\text{moyen}} \approx 19{,}6\,\%$, alors que la moyenne des taux vaut $20\,\%$.

**Exemple.** Un chiffre d'affaires passe de $200\,000$ € à $288\,000$ € en deux ans. Le coefficient global est $\frac{288\,000}{200\,000} = 1{,}44$, donc $CM_{\text{moyen}} = \sqrt{1{,}44} = 1{,}2$ et $t_{\text{moyen}} = 20\,\%$. Vérification : $200\,000 \times 1{,}2 \times 1{,}2 = 288\,000$.

**Évolutions équivalentes et taux manquant.** Deux successions d'évolutions sont **équivalentes** lorsqu'elles ont le même coefficient multiplicateur global. On les compose uniquement par multiplication des coefficients. Pour trouver un taux manquant $t_2$ connaissant $t_1$ et le taux global $t_{\text{global}}$, on isole $1+t_2$ :
$$1+t_2 = \frac{1+t_{\text{global}}}{1+t_1}.$$
Il faut vérifier que $1+t_2>0$, condition pour que $t_2$ soit un taux d'évolution acceptable.

**Exemple.** Un prix augmente d'abord de $10\,\%$, puis subit une seconde évolution inconnue. Globalement, il a augmenté de $32\,\%$. Alors
$$1+t_2 = \frac{1{,}32}{1{,}1} = 1{,}2, \qquad\text{donc}\qquad t_2 = 0{,}2 = 20\,\%.$$
Autre exemple : deux hausses successives de $15\,\%$ donnent $1{,}15^2 = 1{,}3225$, soit $+32{,}25\,\%$, ce qui dépasse une hausse unique de $30\,\%$. En effet, pour $x>0$, $(1+x)^2 = 1+2x+x^2 > 1+2x$.

**Méthode pratique.** Pour choisir entre taux global et taux moyen dans un problème d'évolutions enchaînées :
1. Traduire chaque évolution par son coefficient multiplicateur (hausse de $t\,\%$ : $1+\frac{t}{100}$ ; baisse de $t\,\%$ : $1-\frac{t}{100}$).
2. Multiplier ces coefficients pour obtenir $CM_{\text{global}}$ ; en déduire $t_{\text{global}} = CM_{\text{global}} - 1$.
3. Si l'énoncé demande le taux **moyen** sur $n$ étapes, calculer $CM_{\text{moyen}} = (CM_{\text{global}})^{1/n}$ puis $t_{\text{moyen}} = CM_{\text{moyen}} - 1$ ; ne jamais diviser $t_{\text{global}}$ par $n$.
4. Si un taux est inconnu, résoudre l'équation des coefficients, puis vérifier en recalculant la valeur finale.

**Pièges à éviter.** Diviser le taux global par le nombre d'années ($36\,\%$ sur deux ans ne donne pas $18\,\%$ par an mais $\sqrt{1{,}36}-1 \approx 16{,}6\,\%$) ; additionner les taux au lieu de multiplier les coefficients ; oublier le terme $t_1t_2$ ; confondre $CM$ et $t$ ; prendre la racine carrée d'un coefficient multiplicateur négatif ou nul (impossible, un coefficient est toujours strictement positif).`,
  },
  "2nde-pourcentages-p3": {
    title: r`Points de pourcentage, comparaison d'évolutions et problèmes économiques`,
    kind: "cours",
    body: r`**Points de pourcentage et évolution relative.** Une **proportion** (ou un pourcentage) est un nombre sans unité, compris entre $0$ et $1$ (ou entre $0\,\%$ et $100\,\%$). Lorsqu'une proportion passe de $p_1$ à $p_2$, sa variation s'exprime en **points de pourcentage** :
$$\Delta p = p_2 - p_1 \quad\text{(en points de pourcentage)}.$$
En revanche, l'**évolution relative** de cette proportion est le taux d'évolution
$$t = \frac{p_2 - p_1}{p_1}.$$
Ces deux nombres mesurent des phénomènes différents : $+5$ points de pourcentage n'est pas $+5\,\%$.

**Exemple.** Un taux de réussite passe de $40\,\%$ à $48\,\%$. Il a augmenté de $48 - 40 = 8$ **points de pourcentage**, mais l'évolution relative est $\frac{48-40}{40} = \frac{8}{40} = 0{,}2$, soit une augmentation de $20\,\%$ de la proportion. De même, passer de $25\,\%$ à $50\,\%$ est une hausse de $25$ points, soit $+100\,\%$ en relatif (la proportion a doublé).

**Piège fréquent.** Dire « le taux de chômage a baissé de $2\,\%$ » alors qu'il est passé de $8\,\%$ à $6\,\%$ est ambigu : la baisse est de $2$ **points** de pourcentage, ce qui représente une baisse relative de $\frac{2}{8} = 25\,\%$. Toujours préciser l'unité et vérifier quelle grandeur sert de référence.

**Comparer deux évolutions.** Pour comparer deux évolutions, il faut soit comparer les **variations absolues** (dans la même unité, par exemple en euros), soit comparer les **taux d'évolution** (sans unité), soit comparer les **coefficients multiplicateurs**. Une variation absolue plus grande ne signifie pas un taux d'évolution plus grand : tout dépend de la valeur de départ.

**Exemple.** Un article A coûte $50$ € et augmente de $10$ € ; un article B coûte $400$ € et augmente de $32$ €. En valeur absolue, B augmente davantage ($32 > 10$). Mais les taux d'évolution sont :
$$t_A = \frac{10}{50} = 0{,}2 = 20\,\%, \qquad t_B = \frac{32}{400} = 0{,}08 = 8\,\%.$$
C'est donc l'article A qui augmente le plus, relativement.

**Propriété.** Comparer deux suites d'évolutions revient à comparer leurs coefficients multiplicateurs globaux $CM = 1+t$. Si $CM>1$, la grandeur augmente globalement ; si $CM<1$, elle diminue ; si $CM=1$, elle est revenue à sa valeur initiale. Pour deux évolutions portant sur la même grandeur de départ, la plus forte est celle dont le coefficient global est le plus grand.

**Exemple.** La population d'une commune augmente de $12\,\%$ puis de $8\,\%$ ; celle d'une autre augmente de $20\,\%$ puis baisse de $2\,\%$. Les coefficients globaux sont respectivement
$$1{,}12 \times 1{,}08 = 1{,}2096 \quad\text{et}\quad 1{,}2 \times 0{,}98 = 1{,}176.$$
La première commune a donc globalement progressé de $20{,}96\,\%$, contre $17{,}6\,\%$ pour la seconde.

**Indices base 100 et évolutions.** Pour étudier l'évolution d'une grandeur dans le temps, on associe à chaque valeur $V$ un **indice** $I$ ramené à une base $100$ : si $V_{\text{réf}}$ est la valeur de référence, alors
$$I = 100 \times \frac{V}{V_{\text{réf}}}.$$
L'indice de la valeur de référence vaut $100$. Entre deux dates d'indices $I_0$ et $I_1$, le coefficient multiplicateur global est
$$CM = \frac{V_1}{V_0} = \frac{I_1}{I_0},$$
et le taux d'évolution vaut $t = \frac{I_1}{I_0} - 1$. Les indices se composent donc par multiplication des rapports, exactement comme les coefficients multiplicateurs.

**Exemple.** Un indice passe de $100$ à $125$ en $2024$, puis à $110$ en $2025$. De $2024$ à $2025$, il a évolué de $\frac{110}{125} = 0{,}88$, soit une baisse de $12\,\%$ (et non de $15\,\%$). Entre $2023$ et $2025$, la hausse globale est de $10\,\%$.

**Problèmes économiques et de synthèse.** Les pourcentages interviennent dans les prix, les remises, les taux d'intérêt et les statistiques. Pour résoudre un problème :
1. Identifier la **valeur de référence** (prix initial, effectif de départ, valeur de base de l'indice).
2. Traduire chaque pourcentage en coefficient multiplicateur (ou chaque proportion en nombre décimal).
3. Écrire la relation entre valeur initiale, valeur finale et coefficient global, puis résoudre.
4. Conclure par une phrase précisant l'unité (€, %, points de pourcentage) et vérifier la vraisemblance.

**Exemple.** Un commerçant veut afficher $150$ € après une remise de $25\,\%$. Le prix de départ $P$ vérifie $P \times (1 - 0{,}25) = 150$, donc $P = \frac{150}{0{,}75} = 200$ €. S'il applique ensuite une TVA de $20\,\%$ sur $150$ €, le prix TTC est $150 \times 1{,}2 = 180$ €. Remarque : $180$ € n'est pas égal au prix initial de $200$ €, car remise et TVA ne portent pas sur la même valeur.

**Méthode pratique.** Pour rédiger une réponse chiffrée sans erreur :
- ne jamais soustraire des pourcentages à une somme d'argent sans passer par un coefficient ;
- distinguer « $+x$ points » (différence de deux pourcentages) et « $+x\,\%$ » (taux d'évolution relatif) ;
- vérifier les ordres de grandeur : une remise de $30\,\%$ sur $80$ € donne $56$ €, une hausse de $30\,\%$ donne $104$ € ;
- garder les valeurs exactes ($\frac{4}{3}$, $\sqrt{1{,}44}$) tant que possible et n'arrondir qu'à la fin.`,
  },
  "2nde-reels-automatismes": {
    title: r`Automatismes : calculer vite et juste`,
    kind: "cours",
    body: r`**Calcul mental et ordres de grandeur.** Un bon calcul commence par une estimation. Pour estimer un résultat, on remplace chaque nombre par un nombre proche plus simple, puis on effectue le calcul de tête : par exemple $4{,}98 \times 19{,}9$ est proche de $5 \times 20 = 100$, et $3{,}1 \times 0{,}098$ est proche de $3 \times 0{,}1 = 0{,}3$. L'ordre de grandeur permet de détecter immédiatement une erreur de virgule ou de signe. Les pourcentages usuels se calculent de tête : $50\,\%$ d'une quantité, c'est la moitié ; $25\,\%$, c'est le quart ; $10\,\%$, c'est le dixième ; $1\,\%$, c'est le centième. Pour multiplier par $0{,}5$, on divise par $2$ ; pour diviser par $0{,}5$, on multiplie par $2$ ; pour multiplier par $0{,}25$, on divise par $4$.

**Astuces de calcul.** Les identités remarquables accélèrent le calcul mental :
$$(a+b)^2 = a^2 + 2ab + b^2, \qquad (a-b)^2 = a^2 - 2ab + b^2, \qquad (a-b)(a+b) = a^2 - b^2.$$
Ainsi $101^2 = (100+1)^2 = 10\,000 + 200 + 1 = 10\,201$, $99^2 = (100-1)^2 = 10\,000 - 200 + 1 = 9\,801$, et $51 \times 49 = (50+1)(50-1) = 2\,500 - 1 = 2\,499$. Pour multiplier par $11$, on peut écrire $34 \times 11 = 34 \times 10 + 34 = 374$. Pour calculer $15\,\%$ de $80$, on décompose : $10\,\%$ de $80$ vaut $8$, $5\,\%$ vaut $4$, donc $15\,\%$ vaut $12$.

**Fractions, puissances et signes.** Pour additionner des fractions, on les met au même dénominateur ; pour les multiplier, on multiplie les numérateurs et les dénominateurs ; pour diviser par une fraction, on multiplie par son inverse. Simplifier avant de multiplier évite les grands nombres : $\frac{14}{15} \times \frac{25}{21} = \frac{2 \times 7 \times 5 \times 5}{3 \times 5 \times 3 \times 7} = \frac{10}{9}$. Les règles des puissances, pour $a \neq 0$ et $b \neq 0$, sont :
$$a^m \times a^n = a^{m+n}, \qquad \frac{a^m}{a^n} = a^{m-n}, \qquad (a^m)^n = a^{mn}, \qquad a^{-n} = \frac{1}{a^n}, \qquad (ab)^n = a^n b^n.$$
Attention aux signes : $(-3)^2 = 9$ mais $-3^2 = -9$, car le carré porte sur $3$ seulement ; $(-2)^3 = -8$ ; le carré d'un réel est toujours positif ou nul. Pour les racines carrées, $\sqrt{ab} = \sqrt{a}\sqrt{b}$ et $\sqrt{a^2} = \lvert a \rvert$ pour $a, b \ge 0$, mais $\sqrt{a+b} \neq \sqrt{a} + \sqrt{b}$ en général.

**Contrôler un résultat.** Avant de conclure, on vérifie le résultat par plusieurs moyens indépendants : ordre de grandeur, chiffre des unités (pour $17 \times 23$, $7 \times 3 = 21$ donc le produit finit par $1$ ; en effet $17 \times 23 = (20-3)(20+3) = 400 - 9 = 391$), parité, somme des chiffres pour la divisibilité par $3$ ou $9$, signe, ou substitution dans l'équation de départ. Pour $3x + 5 = 20$, on trouve $x = 5$ ; la vérification donne $3 \times 5 + 5 = 20$, donc la solution est correcte. Un résultat manifestement trop grand, trop petit ou de mauvais signe doit être corrigé avant de passer à la suite.

**Méthode pratique.** Pour calculer vite et juste :
1. Estimer l'ordre de grandeur avant de commencer.
2. Choisir la forme la plus économique : factoriser, décomposer, utiliser une identité remarquable ou simplifier une fraction avant de multiplier.
3. Poser le calcul avec soin, en surveillant les signes et les priorités opératoires (parenthèses d'abord, puis puissances, puis multiplications et divisions, enfin additions et soustractions).
4. Contrôler le résultat par un ordre de grandeur et un autre test simple.

**Pièges à éviter.** Confondre $(-x)^2$ et $-x^2$ ; croire que $\sqrt{a}+\sqrt{b}=\sqrt{a+b}$ ; oublier que multiplier par un nombre plus petit que $1$ diminue (par exemple $0{,}8$) tandis que diviser par $0{,}8$ augmente ; additionner des fractions sans dénominateur commun ; écrire $2^3 = 6$ au lieu de $8$.`,
  },
  "2nde-statistiques-comparaison": {
    title: r`Comparer deux sous-populations et interpréter`,
    kind: "cours",
    body: r`**Comparer deux sous-populations.** Comparer deux sous-populations consiste à comparer les distributions d'une même variable dans deux groupes différents (par exemple les filles et les garçons, deux classes, deux années). La méthode de référence consiste à calculer, pour chaque groupe, la fréquence de chaque modalité (son **profil**) puis à comparer ces fréquences. On ne compare jamais directement des effectifs bruts lorsque les tailles des deux groupes diffèrent.

**Exemple.** Dans un lycée, on compare la pratique sportive de deux niveaux. En Seconde, sur $150$ élèves, $75$ pratiquent un sport ; en Première, sur $125$ élèves, $70$ pratiquent un sport. Les effectifs bruts ($75$ contre $70$) ne permettent pas de conclure, car les deux niveaux n'ont pas le même effectif. Les fréquences sont :
$$\text{Seconde} : \frac{75}{150} = 0{,}5 = 50\,\%, \qquad \text{Première} : \frac{70}{125} = 0{,}56 = 56\,\%.$$
La pratique sportive est donc plus répandue en Première qu'en Seconde ($56\,\%$ contre $50\,\%$), soit un écart de $6$ points de pourcentage.

**Méthode pratique.** Pour comparer deux sous-populations :
1. Repérer la variable étudiée et les effectifs totaux $N_1$ et $N_2$ des deux groupes.
2. Pour chaque groupe et chaque modalité, calculer la fréquence en divisant l'effectif de la modalité par l'effectif total du groupe.
3. Comparer les fréquences (en pourcentages) et calculer l'écart en points de pourcentage.
4. Conclure par une phrase précise, en citant les deux nombres comparés et le sens de la comparaison.

**Écart entre deux distributions.** Pour comparer deux distributions complètes, on compare les profils modalité par modalité : par exemple la répartition en trois catégories (Oui, Occasionnellement, Non). L'écart entre deux fréquences $p_1$ et $p_2$ s'exprime en **points de pourcentage** : $p_2 - p_1$. Un écart peut changer de signe selon la modalité : un groupe peut être surreprésenté pour une modalité et sous-représenté pour une autre. On peut aussi comparer chaque profil au profil global de la population réunie : une sous-population est surreprésentée dans une modalité si sa fréquence dépasse celle de l'ensemble.

**Exemple.** Dans un lycée de $400$ élèves répartis en deux sites, on étudie trois régimes (externe, demi-pensionnaire, interne). Sur le site A ($250$ élèves), les effectifs sont $100$, $120$ et $30$. Sur le site B ($150$ élèves), ils sont $45$, $75$ et $30$. Les fréquences sont :
- site A : $40\,\%$, $48\,\%$, $12\,\%$ ;
- site B : $30\,\%$, $50\,\%$, $20\,\%$.
Les demi-pensionnaires sont majoritaires sur les deux sites, mais la part des internes est plus élevée sur le site B ($20\,\%$ contre $12\,\%$, soit $8$ points de plus), tandis que la part des externes y est plus faible ($30\,\%$ contre $40\,\%$).

**Rédiger une conclusion.** Une conclusion statistique complète comporte quatre éléments : la **population** et les **groupes** comparés, la **variable** étudiée, les **valeurs** (fréquences et écart en points de pourcentage) et l'**interprétation** en lien avec le contexte. Par exemple : « Dans ce lycée, la proportion d'élèves pratiquant un sport régulier est de $56\,\%$ en Première contre $50\,\%$ en Seconde, soit $6$ points de pourcentage de plus en Première. » Une conclusion doit rester prudente : une différence observée décrit les données, elle ne démontre pas un lien de cause à effet.

**Pièges à éviter.** Comparer des effectifs sans tenir compte des tailles des groupes ; diviser par l'effectif total du lycée au lieu de l'effectif du groupe ; confondre points de pourcentage et pourcentage relatif ; inverser le sens de la comparaison ; tirer une conclusion générale sur tous les lycées à partir d'une seule étude ; oublier de préciser la sous-population de référence.`,
  },
  "2nde-statistiques-croisement": {
    title: r`Deux variables qualitatives : tableaux croisés et profils`,
    kind: "cours",
    body: r`**Tableau croisé d'effectifs.** Lorsqu'on étudie **deux variables qualitatives** sur une même population (par exemple le sexe et la pratique d'un sport, ou la classe et le choix d'une option), on rassemble les données dans un **tableau croisé d'effectifs** (ou tableau de contingence). Les lignes correspondent aux modalités de la première variable, les colonnes aux modalités de la seconde, et l'effectif inscrit dans une case est le nombre d'individus possédant les deux modalités à la fois.

**Exemple.** Dans un lycée de $200$ élèves, on étudie le sexe (Filles, Garçons) et la pratique régulière d'un sport (Oui, Non). Le tableau croisé est le suivant :
- Filles : $60$ pratiquent un sport, $50$ n'en pratiquent pas ;
- Garçons : $54$ pratiquent un sport, $36$ n'en pratiquent pas.
On vérifie que $60 + 50 = 110$ filles, $54 + 36 = 90$ garçons, et $110 + 90 = 200$ élèves au total.

En ajoutant les cases d'une ligne ou d'une colonne, on obtient les **effectifs marginaux** : $110$ filles, $90$ garçons, $114$ sportifs, $86$ non-sportifs. L'effectif total de la population est $200$. La **fréquence marginale** d'une modalité est son effectif marginal divisé par l'effectif total : la part des filles est $\frac{110}{200} = 0{,}55 = 55\,\%$, celle des sportifs est $\frac{114}{200} = 0{,}57 = 57\,\%$. Une fréquence marginale décrit une seule variable, sans tenir compte de l'autre.

**Profils en ligne et en colonne.** Pour étudier le lien entre les deux variables, on compare les répartitions conditionnelles. Le **profil en ligne** d'une modalité de la première variable est la répartition des effectifs de cette ligne selon les modalités de la seconde, exprimée en fréquences dont la somme vaut $1$ (ou $100\,\%$). Ici, parmi les filles, la proportion de sportives est $\frac{60}{110} \approx 0{,}545 = 54{,}5\,\%$ ; parmi les garçons, elle est $\frac{54}{90} = 0{,}6 = 60\,\%$. De même, le **profil en colonne** d'une modalité de la seconde variable donne la répartition selon la première variable : parmi les sportifs, la part des filles est $\frac{60}{114} \approx 52{,}6\,\%$, alors que parmi les non-sportifs elle est $\frac{50}{86} \approx 58{,}1\,\%$. Dans un profil, le dénominateur est toujours l'effectif de la sous-population considérée, jamais l'effectif total.

**Lire et interpréter un tableau croisé.** Pour lire un tableau croisé sans se tromper :
1. Repérer la population totale et les deux variables étudiées (avec leurs modalités).
2. Pour un effectif donné, identifier la sous-population dont il est issu : lit-on « parmi les filles » (dénominateur $110$), « parmi les sportifs » (dénominateur $114$) ou « dans tout le lycée » (dénominateur $200$) ?
3. Calculer la fréquence correspondante en divisant par le bon effectif total de référence.
4. Conclure par une phrase qui replace le nombre dans le contexte : « Parmi les filles, environ $54{,}5\,\%$ pratiquent régulièrement un sport. »

**Remarque.** Un effectif n'est pas une fréquence : dire « $60$ élèves » ou « $30\,\%$ des élèves » ne donne pas la même information. De même, une fréquence calculée sur une ligne (les sportives parmi les filles) n'est pas égale à la fréquence calculée sur une colonne (les filles parmi les sportifs) : $\frac{60}{110} \approx 54{,}5\,\%$ contre $\frac{60}{114} \approx 52{,}6\,\%$. Il faut toujours écrire le quotient explicitement avant de calculer.

**Lien entre les deux variables.** On dit qu'il y a un lien (ou une association) entre deux variables qualitatives lorsque les profils en ligne sont nettement différents d'une modalité à l'autre. Ici, $60\,\%$ des garçons pratiquent un sport contre $54{,}5\,\%$ des filles : l'écart de $5{,}5$ points de pourcentage suggère un lien modéré. Si les profils en ligne étaient identiques, la répartition du sport serait la même dans chaque catégorie et les deux variables sembleraient indépendantes. Cette comparaison descriptive ne prouve pas de cause : elle décrit seulement la population observée.`,
  },
  "2nde-statistiques-formulaire-croisement": {
    title: r`Formulaire — croisement de deux variables qualitatives`,
    kind: "formulaire",
    body: r`**Tableau croisé et effectifs marginaux.** Deux variables **qualitatives** décrivent des modalités (et non des nombres) sur une même population. Un **tableau croisé d'effectifs** place les modalités de la première variable en lignes et celles de la seconde en colonnes ; la case $(i,j)$ contient l'effectif des individus possédant les deux modalités. Le **total général** est l'effectif total $N$ de la population. L'**effectif marginal** d'une ligne (ou d'une colonne) est la somme des effectifs de cette ligne (ou de cette colonne) ; la somme des effectifs marginaux des lignes est égale à $N$, de même que celle des colonnes. La fréquence marginale d'une modalité d'effectif $n$ vaut $\frac{n}{N}$.

**Profils et fréquences conditionnelles.** Le **profil en ligne** d'une modalité $L$ (d'effectif total $N_L$) est la liste des fréquences $\frac{n_{L,j}}{N_L}$ pour chaque colonne $j$ ; leur somme vaut $1$. Le **profil en colonne** d'une modalité $C$ (d'effectif total $N_C$) est la liste des fréquences $\frac{n_{i,C}}{N_C}$ pour chaque ligne $i$. Une fréquence conditionnelle se calcule toujours par rapport à l'effectif de la sous-population considérée :
$$\text{fréquence de } C \text{ parmi } L = \frac{\text{effectif de } L \cap C}{\text{effectif de } L}.$$

**Comparer deux sous-populations et interpréter.** Pour comparer deux groupes d'effectifs $N_1$ et $N_2$ :
- calculer la fréquence de la modalité dans chaque groupe : $p_1 = \frac{n_1}{N_1}$ et $p_2 = \frac{n_2}{N_2}$ ;
- exprimer les fréquences en pourcentages et calculer l'écart en **points de pourcentage** : $p_2 - p_1$ ;
- rédiger une conclusion citant les deux pourcentages, l'écart et la population de référence.

**Lien entre deux variables.** On compare les profils en ligne (ou en colonne) : des profils proches indiquent que les variables semblent peu liées ; des profils nettement différents indiquent une association. Sur l'exemple du lycée, $60\,\%$ des garçons pratiquent un sport contre $54{,}5\,\%$ des filles, soit un écart de $5{,}5$ points de pourcentage : le lien est modéré. Cette lecture est descriptive et ne prouve pas de causalité : elle décrit uniquement la population observée, sans expliquer l'origine de la différence.

**Formulations types et rédaction.** Trois tournures reviennent constamment : « Parmi les élèves de Seconde, $50\,\%$ pratiquent un sport » (profil en ligne) ; « parmi les sportifs, $52{,}6\,\%$ sont des filles » (profil en colonne) ; « la part des sportifs est plus élevée en Première qu'en Seconde, avec un écart de $6$ points de pourcentage » (comparaison de deux sous-populations). Une réponse complète précise toujours la population de référence, la grandeur comparée (effectif, fréquence ou pourcentage) et l'unité de l'écart (points de pourcentage, jamais « pour cent »).`,
  },
  "exp-arithmetique-bezout-methodes": {
    title: r`Méthodes : PGCD, Bézout, Gauss et équations diophantiennes`,
    kind: "cours",
    body: r`**Algorithme d'Euclide et calcul du PGCD.** Pour $a \in \mathbb{Z}$ et $b \in \mathbb{N}^*$, la division euclidienne s'écrit $a = bq + r$ avec $q \in \mathbb{Z}$ et $0 \le r < b$. Le lemme fondamental est l'invariance du PGCD : $\operatorname{PGCD}(a,b) = \operatorname{PGCD}(b,r)$. En effet, si $d$ divise $a$ et $b$, alors $d$ divise $r = a - bq$ ; réciproquement, si $d$ divise $b$ et $r$, alors $d$ divise $a = bq + r$. Les diviseurs communs sont donc les mêmes de part et d'autre, ainsi que leur plus grand élément.

On pose $r_0 = a$ et $r_1 = b$, puis on effectue les divisions successives $r_k = r_{k+1} q_{k+1} + r_{k+2}$ tant que $r_{k+1} \neq 0$. La suite des restes est une suite d'entiers naturels strictement décroissante : le processus s'arrête donc. Le dernier reste non nul est $\operatorname{PGCD}(a,b)$. On convient que $\operatorname{PGCD}(a,0) = \lvert a \rvert$.

**Exemple.** Calculons $\operatorname{PGCD}(4\,658\,;\,1\,155)$.
$$4\,658 = 1\,155 \times 4 + 38, \qquad 1\,155 = 38 \times 30 + 15, \qquad 38 = 15 \times 2 + 8,$$
$$15 = 8 \times 1 + 7, \qquad 8 = 7 \times 1 + 1, \qquad 7 = 1 \times 7 + 0.$$
Le dernier reste non nul est $1$, donc $\operatorname{PGCD}(4\,658\,;\,1\,155) = 1$ : ces deux entiers sont premiers entre eux.

**Remarque.** Le nombre de divisions reste petit, de l'ordre du logarithme des entiers. Les pires cas sont donnés par des termes consécutifs de la suite de Fibonacci : pour $89$ et $55$, il faut encore neuf divisions, avec huit quotients égaux à $1$ suivis de $2$. En pratique, on peut aussi s'arrêter dès qu'un reste non nul divise le reste précédent : ce reste est alors le PGCD.

**Remontée de l'algorithme d'Euclide et relation de Bézout.** Le théorème de Bézout affirme que pour tous entiers $a$ et $b$ non tous nuls, il existe des entiers $u$ et $v$ tels que
$$au + bv = \operatorname{PGCD}(a,b).$$
En particulier, $a$ et $b$ sont premiers entre eux si et seulement s'il existe $u, v \in \mathbb{Z}$ tels que $au + bv = 1$. La démonstration est constructive : on reprend les égalités de la division euclidienne « à l'envers », en exprimant chaque reste à l'aide des deux restes précédents, jusqu'à écrire le dernier reste non nul comme combinaison linéaire de $a$ et $b$.

**Exemple.** Pour $4\,658$ et $1\,155$, on isole chaque reste dans les égalités précédentes, puis on remonte :
$$1 = 8 - 7 = 8 - (15 - 8) = 2 \times 8 - 15,$$
$$2 \times 8 - 15 = 2(38 - 2 \times 15) - 15 = 2 \times 38 - 5 \times 15,$$
$$2 \times 38 - 5 \times 15 = 2 \times 38 - 5(1\,155 - 30 \times 38) = 152 \times 38 - 5 \times 1\,155,$$
$$152 \times 38 - 5 \times 1\,155 = 152(4\,658 - 4 \times 1\,155) - 5 \times 1\,155 = 152 \times 4\,658 - 613 \times 1\,155.$$
Ainsi $4\,658 \times 152 - 1\,155 \times 613 = 1$. Contrôle : $4\,658 \times 152 = 708\,016$ et $1\,155 \times 613 = 708\,015$.

**Remarque.** Quand le PGCD dépasse $1$, la même remontée le fournit directement : de $1\,078 = 4 \times 231 + 154$ et $231 = 154 + 77$, on tire $77 = 231 - 154 = 5 \times 231 - 1\,078$. Les coefficients de Bézout ne sont pas uniques : si $au + bv = d$, alors $a(u + kb) + b(v - ka) = d$ pour tout $k \in \mathbb{Z}$. Pour limiter les erreurs, on peut aussi mener la remontée sous forme de tableau, en calculant simultanément des restes $r_k = u_k a + v_k b$ par les récurrences $r_{k+2} = r_k - q_{k+1} r_{k+1}$ et les mêmes récurrences pour $(u_k)$ et $(v_k)$, avec $(u_0, v_0) = (1, 0)$ et $(u_1, v_1) = (0, 1)$.

**Résoudre l'équation diophantienne $ax + by = c$.** Soit $a$ et $b$ deux entiers non nuls, $c \in \mathbb{Z}$ et $d = \operatorname{PGCD}(a,b)$. L'équation $ax + by = c$ possède des solutions dans $\mathbb{Z}^2$ si et seulement si $d$ divise $c$.

- **Nécessité.** Si $ax + by = c$, comme $d$ divise $a$ et $b$, il divise $ax + by$, donc $c$.
- **Suffisance.** Par Bézout, il existe $u, v$ tels que $au + bv = d$. Si $c = dm$ avec $m \in \mathbb{Z}$, alors $(x_0, y_0) = (um, vm)$ est une solution particulière.

Pour décrire toutes les solutions, on utilise le théorème de Gauss : si $m$ divise $pq$ et si $m$ est premier avec $p$, alors $m$ divise $q$. En divisant $a$, $b$ et $c$ par $d$, on obtient $a' x + b' y = c'$ où $a' = \frac{a}{d}$ et $b' = \frac{b}{d}$ sont premiers entre eux. Si $(x_0, y_0)$ est une solution, alors
$$x = x_0 + b' k, \qquad y = y_0 - a' k, \qquad k \in \mathbb{Z},$$
et **toutes** les solutions s'écrivent ainsi. En effet, $a'(x - x_0) = b'(y_0 - y)$ ; comme $a'$ est premier avec $b'$, le théorème de Gauss donne $b' \mid (x - x_0)$, d'où $x - x_0 = b' k$, puis $y_0 - y = a' k$. La réciproque est immédiate en reportant dans l'équation.

**Exemple.** Résolvons $23x + 17y = 500$. On a $23 \times 3 - 17 \times 4 = 1$, donc $(1\,500\,;\,-2\,000)$ est une solution particulière. Les solutions sont $x = 1\,500 + 17k$ et $y = -2\,000 - 23k$, $k \in \mathbb{Z}$. En prenant $k = -88$, on obtient la solution plus maniable $(4\,;\,24)$, et l'ensemble des solutions s'écrit aussi
$$x = 4 + 17k, \qquad y = 24 - 23k, \qquad k \in \mathbb{Z}.$$
En revanche, $6x + 15y = 7$ n'a aucune solution : $\operatorname{PGCD}(6,15) = 3$ ne divise pas $7$.

**Solutions dans $\mathbb{N}$ et rédaction d'une résolution.** Lorsqu'on cherche les solutions dans $\mathbb{N}^2$, le plus souvent avec $a > 0$ et $b > 0$, on part de la forme générale $x = x_0 + b' k$, $y = y_0 - a' k$ avec $k \in \mathbb{Z}$, puis on impose $x \ge 0$ et $y \ge 0$ :
$$x_0 + b' k \ge 0 \iff k \ge -\frac{x_0}{b'}, \qquad y_0 - a' k \ge 0 \iff k \le \frac{y_0}{a'}.$$
Les solutions dans $\mathbb{N}^2$ correspondent donc aux entiers $k$ compris entre ces deux bornes. Leur nombre est fini, et souvent nul. Pour conclure, on remplace la borne inférieure par son entier immédiatement supérieur ou égal, et la borne supérieure par son entier immédiatement inférieur ou égal.

**Exemple.** Reprenons $23x + 17y = 500$, dont les solutions sont $x = 4 + 17k$ et $y = 24 - 23k$. Les contraintes donnent $k \ge -\frac{4}{17}$, donc $k \ge 0$, et $k \le \frac{24}{23}$, donc $k \le 1$. Ainsi $k \in \{0\,;\,1\}$ : les solutions dans $\mathbb{N}^2$ sont $(4\,;\,24)$ et $(21\,;\,1)$.

**Exemple.** Pour $17x + 13y = 250$, on vérifie que $17 \times (-3) + 13 \times 4 = 1$, d'où la solution particulière $(-750\,;\,1\,000)$ et les solutions $x = -750 + 13k$, $y = 1\,000 - 17k$. Les contraintes $x \ge 0$ et $y \ge 0$ donnent $k \ge \frac{750}{13} \approx 57{,}7$ et $k \le \frac{1\,000}{17} \approx 58{,}8$. Le seul entier possible est $k = 58$, d'où l'unique solution dans $\mathbb{N}^2$ : $(4\,;\,14)$. Vérification : $17 \times 4 + 13 \times 14 = 68 + 182 = 250$.

**Méthode pratique.** Pour résoudre $ax + by = c$ :
1. calculer $d = \operatorname{PGCD}(a,b)$ par l'algorithme d'Euclide et tester $d \mid c$ ;
2. remonter pour obtenir $au + bv = d$, puis multiplier par $\frac{c}{d}$ pour une solution particulière $(x_0, y_0)$ ;
3. écrire $x = x_0 + \frac{b}{d}k$ et $y = y_0 - \frac{a}{d}k$, avec $k \in \mathbb{Z}$ ;
4. pour $\mathbb{N}^2$, résoudre les deux inéquations en $k$ et lister les entiers de l'intervalle ;
5. vérifier chaque solution annoncée dans l'équation de départ.

**Pièges à éviter.** Oublier de diviser $a$ et $b$ par $d$ dans le pas des solutions ; se tromper de signe en écrivant $y = y_0 + \frac{a}{d}k$ au lieu de $y_0 - \frac{a}{d}k$ ; écrire $k \in \mathbb{N}$ alors que le paramètre décrit $\mathbb{Z}$ tant qu'on n'a pas imposé les contraintes ; arrondir une borne du mauvais côté (pour $k \ge 57{,}7$, le premier entier est $58$, pas $57$) ; oublier que $0 \in \mathbb{N}$ ; annoncer une solution particulière sans la vérifier ; oublier de changer le sens des inégalités si $a$ ou $b$ est négatif.`,
  },
  "exp-arithmetique-congruences-methodes": {
    title: r`Méthodes : calculer modulo $n$ et résoudre $ax \equiv b \pmod n$`,
    kind: "cours",
    body: r`**Calculer modulo $n$ et réduire un exposant par périodicité.** La relation de congruence est compatible avec l'addition, la multiplication et les puissances : si $a \equiv b \pmod n$ et $c \equiv d \pmod n$, alors $a + c \equiv b + d \pmod n$, $ac \equiv bd \pmod n$ et $a^k \equiv b^k \pmod n$ pour tout $k \in \mathbb{N}$. Pour calculer $a^m$ modulo $n$, on n'élève donc jamais $a$ à une grande puissance : on réduit à chaque étape, puis on cherche une **période** des restes. Dès que $a^T \equiv 1 \pmod n$ pour un entier $T \ge 1$, on écrit la division euclidienne $m = qT + r$ avec $0 \le r < T$ et
$$a^m = (a^T)^q \times a^r \equiv a^r \pmod n.$$
Il ne reste plus qu'à calculer $a^r$ modulo $n$.

**Exemple.** Chiffre des unités de $3^{2026}$ : modulo $10$, on a $3^1 \equiv 3$, $3^2 \equiv 9$, $3^3 \equiv 7$ et $3^4 \equiv 1$. La période est $T = 4$. Or $2026 = 4 \times 506 + 2$, donc $3^{2026} \equiv 3^2 = 9 \pmod{10}$ : le chiffre des unités est $9$. De même, $7^4 = 2\,401 \equiv 1 \pmod{100}$ et $2026 = 4 \times 506 + 2$, donc $7^{2026} \equiv 7^2 = 49 \pmod{100}$ : les deux derniers chiffres sont $49$. Enfin $2^3 = 8 \equiv 1 \pmod 7$ et $2026 = 3 \times 675 + 1$, donc $2^{2026} \equiv 2 \pmod 7$.

**Remarque.** Le petit théorème de Fermat fournit une période sans calcul lorsque le module est premier : si $p$ est premier et si $p$ ne divise pas $a$, alors $a^{p-1} \equiv 1 \pmod p$. Plus généralement, le théorème d'Euler affirme que si $\operatorname{PGCD}(a,n) = 1$, alors $a^{\varphi(n)} \equiv 1 \pmod n$, où $\varphi(n)$ est le nombre d'entiers de $\{1,\dots,n\}$ premiers avec $n$. Par exemple, modulo $11$, on a $3^{10} \equiv 1$ et $2026 = 10 \times 202 + 6$, donc $3^{2026} \equiv 3^6 = 729 \equiv 3 \pmod{11}$. Une suite de restes n'atteint pas toujours $1$ : modulo $10$, les puissances de $2$ donnent $2, 4, 8, 6, 2, \ldots$, jamais $1$, mais la suite est périodique : si $m = 4q + r$ avec $1 \le r \le 4$, alors $2^m \equiv 2^r \pmod{10}$.

**Résoudre $ax \equiv b \pmod n$ avec un inverse.** Soit $a, b \in \mathbb{Z}$ et $n \in \mathbb{N}^*$. Si $\operatorname{PGCD}(a,n) = 1$, le théorème de Bézout donne des entiers $u, v$ tels que $au + nv = 1$, donc $au \equiv 1 \pmod n$ : $u$ est un **inverse** de $a$ modulo $n$. En multipliant la congruence $ax \equiv b$ par $u$, on obtient $x \equiv ub \pmod n$, et réciproquement. La solution est donc unique modulo $n$.

Si $d = \operatorname{PGCD}(a,n) > 1$, la congruence $ax \equiv b \pmod n$ n'a de solution que si $d \mid b$. Dans ce cas, on divise $a$, $b$ et $n$ par $d$ : on obtient $a' x \equiv b' \pmod{n'}$ avec $a' = \frac{a}{d}$, $b' = \frac{b}{d}$, $n' = \frac{n}{d}$ et $\operatorname{PGCD}(a', n') = 1$. On résout avec l'inverse de $a'$ modulo $n'$, ce qui donne $x \equiv x_0 \pmod{n'}$, puis on revient modulo $n$ : il y a exactement $d$ solutions modulo $n$, à savoir $x_0$, $x_0 + n'$, ..., $x_0 + (d-1)n'$.

**Exemple.** Pour $17x \equiv 5 \pmod{31}$ : la remontée d'Euclide donne $11 \times 17 - 6 \times 31 = 1$, donc $11$ est l'inverse de $17$ modulo $31$ et $x \equiv 11 \times 5 = 55 \equiv 24 \pmod{31}$. Vérification : $17 \times 24 = 408 = 13 \times 31 + 5$.

**Exemple.** Pour $6x \equiv 9 \pmod{15}$ : $d = 3$ divise $9$. En divisant par $3$, on obtient $2x \equiv 3 \pmod 5$ ; l'inverse de $2$ modulo $5$ est $3$, donc $x \equiv 9 \equiv 4 \pmod 5$. Modulo $15$, il y a $d = 3$ solutions : $x \equiv 4$, $x \equiv 9$ et $x \equiv 14 \pmod{15}$. En revanche, $6x \equiv 7 \pmod{15}$ n'a aucune solution, car $3$ ne divise pas $7$.

**Disjonction de cas et tableaux de restes.** Si $x \equiv y \pmod n$, alors $P(x) \equiv P(y) \pmod n$ pour tout polynôme $P$ à coefficients entiers. Pour étudier une expression $P(x)$ modulo $n$, il suffit donc de calculer $P(0), P(1), \ldots, P(n-1)$ modulo $n$ : c'est une disjonction de cas sur le reste de $x$ dans la division par $n$. Quand le module se factorise en produit d'entiers premiers entre eux, on peut aussi travailler modulo chaque facteur puis recombiner les résultats.

**Exemple.** Modulo $4$, un carré est congru à $0$ ou à $1$ : si $x = 2k$, alors $x^2 = 4k^2 \equiv 0 \pmod 4$ ; si $x = 2k + 1$, alors $x^2 = 4k(k + 1) + 1 \equiv 1 \pmod 4$ car $k(k + 1)$ est pair. Ainsi $x^2 \equiv 2 \pmod 4$ et $x^2 \equiv 3 \pmod 4$ n'ont pas de solution, et $x^2 + y^2 \equiv 3 \pmod 4$ non plus. Modulo $8$, les carrés sont $0$, $1$ ou $4$, et $x^2 \equiv 1 \pmod 8$ équivaut à $x$ impair.

**Exemple.** Pour $x^3 - x \equiv 0 \pmod 6$, on remarque que $x^3 - x = x(x - 1)(x + 1)$ est le produit de trois entiers consécutifs : il est pair et divisible par $3$, donc par $6$. La table des restes modulo $6$ donne le même résultat ; elle montre aussi que $x^2 \equiv x \pmod 6$ a pour seules solutions $x \equiv 0$, $1$, $3$ ou $4 \pmod 6$ (et non $2$ ni $5$). Pour une congruence linéaire sans inverse, la table est parfois plus rapide : $3x \equiv 3 \pmod 6$ équivaut à $x$ impair, soit $x \equiv 1$, $3$ ou $5 \pmod 6$.

**Traiter un système de congruences.** Le théorème des restes chinois énonce que si $m$ et $n$ sont premiers entre eux, le système $x \equiv a \pmod m$, $x \equiv b \pmod n$ possède une unique solution modulo $mn$. La méthode est de substituer : on écrit $x = a + mk$ avec $k \in \mathbb{Z}$, on reporte dans la seconde congruence et on résout $mk \equiv b - a \pmod n$. L'inverse $u$ de $m$ modulo $n$ donne $k \equiv u(b - a) \pmod n$, puis $x \equiv a + mu(b - a) \pmod{mn}$.

**Exemple.** Pour $x \equiv 2 \pmod 5$ et $x \equiv 3 \pmod 7$ : on pose $x = 2 + 5k$, d'où $5k \equiv 1 \pmod 7$. Comme $5 \times 3 = 15 \equiv 1 \pmod 7$, on a $k \equiv 3 \pmod 7$ et $x \equiv 2 + 5 \times 3 = 17 \pmod{35}$. Vérification : $17 = 3 \times 5 + 2 = 2 \times 7 + 3$. Pour trois congruences, on recombine de proche en proche : $x \equiv 1 \pmod 2$ et $x \equiv 2 \pmod 3$ donnent $x \equiv 5 \pmod 6$ ; puis $x = 5 + 6k \equiv 3 \pmod 5$ donne $k \equiv 3 \pmod 5$, donc $x \equiv 23 \pmod{30}$.

**Exemple.** Si les modules ne sont pas premiers entre eux, le système $x \equiv a \pmod m$, $x \equiv b \pmod n$ a des solutions si et seulement si $a \equiv b \pmod{\operatorname{PGCD}(m,n)}$ ; les solutions forment alors une classe modulo $\operatorname{PPCM}(m,n)$. Ainsi $x \equiv 1 \pmod 4$ et $x \equiv 3 \pmod 6$ sont compatibles car $1 \equiv 3 \pmod 2$ : $x = 1 + 4k \equiv 3 \pmod 6$ donne $4k \equiv 2 \pmod 6$, soit $2k \equiv 1 \pmod 3$ et $k \equiv 2 \pmod 3$, d'où $x \equiv 9 \pmod{12}$. En revanche, $x \equiv 1 \pmod 4$ et $x \equiv 2 \pmod 6$ n'ont aucune solution, car $1$ et $2$ n'ont pas la même parité.

**Méthode pratique.** Pour résoudre une congruence ou un système :
1. réduire les coefficients modulo $n$ et calculer $d = \operatorname{PGCD}(a,n)$ ;
2. si $d \nmid b$, conclure qu'il n'y a pas de solution ; sinon, diviser $a$, $b$ et $n$ par $d$ ;
3. trouver l'inverse $u$ de $a'$ modulo $n'$ par Bézout (ou par essai quand $n'$ est petit), puis $x \equiv u b' \pmod{n'}$ ;
4. revenir modulo $n$ en ajoutant les $d$ classes $x_0 + k n'$ pour $0 \le k \le d - 1$ ;
5. pour un système, substituer $x = a + mk$ dans la congruence suivante et vérifier la solution dans toutes les congruences de départ.

**Pièges à éviter.** Diviser une congruence par un entier non premier avec le module sans discuter ni réduire le module ; oublier les $d - 1$ autres solutions modulo $n$ quand $\operatorname{PGCD}(a,n) = d > 1$ ; annoncer une solution unique modulo $n$ alors qu'elle n'est unique que modulo $n'$ ; écrire $a^{p-1} \equiv 1 \pmod p$ sans vérifier que $p$ est premier et que $p \nmid a$ ; oublier de réduire l'exposant modulo la période avant de conclure ; dans un système, oublier de vérifier la compatibilité $a \equiv b \pmod{\operatorname{PGCD}(m,n)}$.`,
  },
  "exp-complexes-algebrique-methodes": {
    title: r`Méthodes : calculer, conjuguer et résoudre dans $\mathbb{C}$`,
    kind: "cours",
    body: r`**Mettre sous forme algébrique.** Tout nombre complexe s'écrit de façon unique $z = a + ib$ avec $a, b \in \mathbb{R}$ : $a = \operatorname{Re}(z)$ est la partie réelle de $z$ et $b = \operatorname{Im}(z)$ sa partie imaginaire. Deux nombres complexes sont égaux si et seulement si leurs parties réelles sont égales et leurs parties imaginaires sont égales. Pour mettre une expression sous forme algébrique, on développe en utilisant $i^2 = -1$, puis on regroupe les termes réels et les termes en $i$. Les puissances de $i$ sont périodiques de période $4$ :
$$i^0 = 1, \qquad i^1 = i, \qquad i^2 = -1, \qquad i^3 = -i.$$
Pour tout entier naturel $n$, $i^n$ ne dépend donc que du reste de la division euclidienne de $n$ par $4$ : par exemple $i^{2027} = i^{4 \times 506 + 3} = (i^4)^{506}\,i^3 = -i$. Pour une puissance, on cherche souvent une identité remarquable ou une forme réduite avant de développer : $(1+i)^2 = 2i$, donc $(1+i)^6 = (2i)^3 = 8i^3 = -8i$, et $(1+i)^8 = (2i)^4 = 16$. De même, $(1+i\sqrt{3})^3 = 1 + 3i\sqrt{3} + 3(i\sqrt{3})^2 + (i\sqrt{3})^3 = 1 + 3i\sqrt{3} - 9 - 3i\sqrt{3} = -8$.

**Exemple.** Mettons $z = \dfrac{3+2i}{1-i}$ sous forme algébrique. On multiplie numérateur et dénominateur par $1+i$ :
$$z = \frac{(3+2i)(1+i)}{(1-i)(1+i)} = \frac{3 + 3i + 2i + 2i^2}{1^2 + 1^2} = \frac{1 + 5i}{2} = \frac{1}{2} + \frac{5}{2}i.$$
On lit $\operatorname{Re}(z) = \frac{1}{2}$ et $\operatorname{Im}(z) = \frac{5}{2}$. La vérification par produit redonne bien $(1-i)\left(\frac{1}{2}+\frac{5}{2}i\right) = \frac{1}{2} + \frac{5}{2}i - \frac{1}{2}i - \frac{5}{2}i^2 = 3 + 2i$.

**Rendre un dénominateur réel.** Le conjugué de $z = a + ib$ est $\overline{z} = a - ib$. Le conjugué se comporte bien avec les opérations : pour tous $z, w \in \mathbb{C}$ et tout $n \in \mathbb{N}$,
$$\overline{z+w} = \overline{z} + \overline{w}, \qquad \overline{zw} = \overline{z}\,\overline{w}, \qquad \overline{z^n} = \left(\overline{z}\right)^n, \qquad \overline{\overline{z}} = z.$$
On retiendra aussi les deux formules qui extraient parties réelle et imaginaire : $z + \overline{z} = 2\operatorname{Re}(z)$ et $z - \overline{z} = 2i\operatorname{Im}(z)$. Enfin, le produit d'un complexe par son conjugué est le carré de son module :
$$z\,\overline{z} = (a+ib)(a-ib) = a^2 + b^2 = \lvert z\rvert^2.$$
Ce réel est positif ou nul, et il est nul si et seulement si $z = 0$. Pour $z \neq 0$, on en déduit l'inverse $z^{-1} = \dfrac{\overline{z}}{\lvert z\rvert^2}$ et, plus généralement, pour rendre réel le dénominateur d'un quotient $z_2 \neq 0$ :
$$\frac{z_1}{z_2} = \frac{z_1\,\overline{z_2}}{z_2\,\overline{z_2}} = \frac{z_1\,\overline{z_2}}{\lvert z_2\rvert^2}.$$
Le dénominateur obtenu est le réel strictement positif $\lvert z_2\rvert^2$ : il ne reste plus qu'à développer le numérateur.

**Exemple.** Réduisons $\dfrac{2-i}{3+4i}$ : le conjugué de $3+4i$ est $3-4i$ et $3^2+4^2 = 25$, d'où
$$\frac{2-i}{3+4i} = \frac{(2-i)(3-4i)}{25} = \frac{6 - 8i - 3i + 4i^2}{25} = \frac{2 - 11i}{25} = \frac{2}{25} - \frac{11}{25}i.$$
La vérification $(3+4i)(2-11i) = 6 - 25i + 44 = 50 - 25i = 25(2-i)$ confirme le résultat. Autre illustration : $\dfrac{1}{2-3i} + \dfrac{1}{2+3i} = \dfrac{2+3i}{13} + \dfrac{2-3i}{13} = \dfrac{4}{13}$, qui est bien réel. Rappelons qu'un complexe $z$ est réel si et seulement si $\overline{z} = z$, et qu'il est imaginaire pur si et seulement si $\overline{z} = -z$.

**Module et identité $z\overline{z} = \lvert z\rvert^2$.** Pour $z = a + ib$, le module est $\lvert z\rvert = \sqrt{a^2+b^2} = \sqrt{z\,\overline{z}}$. C'est la distance entre l'origine et le point d'affixe $z$ dans le plan complexe. Le module est multiplicatif : pour tous $z, z_1, z_2 \in \mathbb{C}$ et tout $n \in \mathbb{N}$,
$$\lvert z_1 z_2\rvert = \lvert z_1\rvert\,\lvert z_2\rvert, \qquad \lvert z^n\rvert = \lvert z\rvert^n, \qquad \left\lvert \frac{z_1}{z_2}\right\rvert = \frac{\lvert z_1\rvert}{\lvert z_2\rvert} \quad (z_2 \neq 0), \qquad \lvert \overline{z}\rvert = \lvert z\rvert.$$
L'identité $z\,\overline{z} = \lvert z\rvert^2$ permet souvent d'éviter les racines carrées : on calcule $\lvert z\rvert^2$ puis on conclut sur $\lvert z\rvert$. Elle fournit aussi la formule du produit scalaire déguisée
$$\lvert z + w\rvert^2 = \lvert z\rvert^2 + \lvert w\rvert^2 + 2\operatorname{Re}\left(z\,\overline{w}\right),$$
d'où l'inégalité triangulaire $\lvert z+w\rvert \le \lvert z\rvert + \lvert w\rvert$. On a également $\lvert \operatorname{Re}(z)\rvert \le \lvert z\rvert$ et $\lvert \operatorname{Im}(z)\rvert \le \lvert z\rvert$.

**Exemple.** Calculons le module de $z = \dfrac{2+3i}{1+i}$. Par multiplicativité, $\lvert z\rvert = \dfrac{\lvert 2+3i\rvert}{\lvert 1+i\rvert} = \dfrac{\sqrt{13}}{\sqrt{2}} = \dfrac{\sqrt{26}}{2}$. On le contrôle sur la forme algébrique : $z = \dfrac{(2+3i)(1-i)}{2} = \dfrac{5+i}{2}$, donc $\lvert z\rvert^2 = \dfrac{5^2+1^2}{4} = \dfrac{13}{2}$ et $\lvert z\rvert = \sqrt{\dfrac{13}{2}} = \dfrac{\sqrt{26}}{2}$. De même, $\left\lvert (3+4i)^5\right\rvert = \lvert 3+4i\rvert^5 = 5^5 = 3125$, sans développer la puissance.

**Résoudre une équation mêlant $z$ et $\overline{z}$.** Dans une équation, $z$ et $\overline{z}$ ne sont pas deux inconnues indépendantes : la partie imaginaire de $z$ et celle de $\overline{z}$ sont opposées. La méthode sûre consiste à poser $z = x + iy$ avec $(x,y) \in \mathbb{R}^2$, à remplacer $\overline{z} = x - iy$, puis à développer chaque membre. On sépare alors partie réelle et partie imaginaire : l'équation complexe équivaut à un système de deux équations réelles en $x$ et $y$. Pour une équation linéaire en $z$ et $\overline{z}$, ce système est linéaire et se résout par substitution ou combinaison.

**Exemple.** Résolvons $2z + \overline{z} = 3 + 2i$. Avec $z = x+iy$, le membre de gauche vaut $2(x+iy) + (x-iy) = 3x + iy$. L'identification donne $3x = 3$ et $y = 2$, donc $x = 1$, $y = 2$ et l'unique solution est $z = 1 + 2i$.

**Exemple.** Résolvons $(1+i)z + (1-i)\overline{z} = 4i$. On calcule $(1+i)(x+iy) = (x-y) + i(x+y)$ et $(1-i)(x-iy) = (x-y) - i(x+y)$. La somme vaut $2(x-y)$, qui est réelle. L'équation imposerait donc $2(x-y) = 0$ pour la partie réelle et $0 = 4$ pour la partie imaginaire : c'est impossible, l'équation n'a aucune solution.

**Exemple.** Résolvons $(1+i)z = 2\overline{z} - 3i$. On a $(1+i)(x+iy) = (x-y) + i(x+y)$ et $2\overline{z} - 3i = 2x + i(-2y-3)$. Ainsi $x - y = 2x$ et $x + y = -2y - 3$, soit $x = -y$ puis $2y = -3$. On obtient $y = -\frac{3}{2}$, $x = \frac{3}{2}$, donc l'unique solution est $z = \dfrac{3}{2} - \dfrac{3}{2}i$. La vérification donne $(1+i)z = \frac{3}{2}(1+i)(1-i) = 3$ et $2\overline{z} - 3i = 3 + 3i - 3i = 3$. Plus généralement, l'équation $\alpha z + \beta \overline{z} = \gamma$ avec $\alpha, \beta, \gamma \in \mathbb{C}$ et $\alpha \neq 0$ admet une unique solution si $\lvert \alpha\rvert \neq \lvert \beta\rvert$ ; si $\lvert \alpha\rvert = \lvert \beta\rvert$, elle admet soit aucune solution, soit une infinité de solutions.

**Méthode pratique.** Pour calculer dans $\mathbb{C}$ :
1. Se ramener à la forme algébrique en développant et en remplaçant $i^2$ par $-1$.
2. Pour un quotient, multiplier numérateur et dénominateur par le conjugué du dénominateur, puis remplacer $z\,\overline{z}$ par $\lvert z\rvert^2$.
3. Pour un module, choisir entre la forme algébrique (racine de la somme des carrés) et les règles multiplicatives ; ne jamais écrire $\lvert z+w\rvert = \lvert z\rvert + \lvert w\rvert$.
4. Pour une équation mêlant $z$ et $\overline{z}$, poser $z = x+iy$, séparer parties réelle et imaginaire, résoudre le système réel, puis vérifier la solution par substitution.
5. Si l'équation est linéaire en $z$ et $\overline{z}$, compter les solutions avant de conclure : unicité si $\lvert\alpha\rvert \neq \lvert\beta\rvert$, cas dégénéré sinon.

**Pièges à éviter.** Écrire $i^2 = 1$ ou confondre $i^n$ avec $i$ élevé à une puissance réelle ; oublier de conjuguer aussi le numérateur ; croire que $\lvert z_1 + z_2\rvert = \lvert z_1\rvert + \lvert z_2\rvert$ ; traiter $\overline{z}$ comme une seconde variable indépendante en posant arbitrairement $z$ et $\overline{z}$ séparément ; oublier que $\operatorname{Re}(z)$ et $\operatorname{Im}(z)$ sont des réels ; conclure qu'une équation a une solution sans vérifier que la partie imaginaire trouvée est réelle ; écrire $\operatorname{Im}(z) = ib$ au lieu de $b$.`,
  },
  "exp-complexes-geometrie-methodes": {
    title: r`Méthodes : traduire une configuration par les complexes`,
    kind: "cours",
    body: r`**Choisir entre module et argument.** Dans le plan complexe muni d'un repère orthonormé direct, à tout point $M$ on associe son affixe $z_M$. Le vecteur $\overrightarrow{AB}$ a pour affixe $z_B - z_A$, et le milieu $I$ de $[AB]$ a pour affixe $z_I = \dfrac{z_A+z_B}{2}$. Le module traduit une longueur : $AB = \lvert z_B - z_A\rvert$. L'argument traduit un angle orienté : si $z_u$ et $z_v$ sont les affixes respectives de deux vecteurs non nuls $\vec{u}$ et $\vec{v}$, alors
$$\left(\vec{u},\vec{v}\right) \equiv \arg\left(\frac{z_v}{z_u}\right) \pmod{2\pi}.$$
En particulier, pour trois points distincts $A$, $B$, $C$,
$$\left(\overrightarrow{AB},\overrightarrow{AC}\right) \equiv \arg\left(\frac{z_C-z_A}{z_B-z_A}\right) \pmod{2\pi}.$$
Le réflexe est donc le suivant : dès qu'une question parle de longueurs, d'égalités de distances, de cercles ou de milieux, on utilise le module ; dès qu'elle parle d'angles, d'alignement, d'orthogonalité, de cocyclicité ou de rotation, on utilise l'argument. Le quotient $\dfrac{z_C-z_A}{z_B-z_A}$ contient à lui seul les deux informations : son module vaut $\dfrac{AC}{AB}$ et son argument est l'angle géométrique orienté entre les droites $(AB)$ et $(AC)$. Enfin, l'ensemble des points $M(z)$ tels que $\arg(z-a) \equiv \theta \pmod{2\pi}$ est la demi-droite ouverte d'origine $A(a)$ de direction $\theta$ (le point $A$ est exclu).

**Exemple.** Avec $A(1+i)$, $B(4+2i)$ et $C(4i)$, on a $z_B - z_A = 3+i$ et $z_C - z_A = -1+3i$. Le module donne $AB = \lvert 3+i\rvert = \sqrt{10}$ et $AC = \lvert -1+3i\rvert = \sqrt{10}$. Le quotient vaut
$$\frac{z_C-z_A}{z_B-z_A} = \frac{-1+3i}{3+i} = \frac{(-1+3i)(3-i)}{10} = \frac{-3 + i + 9i + 3}{10} = i.$$
Son module est $1$ et son argument est $\frac{\pi}{2}$ : le triangle $ABC$ est rectangle isocèle en $A$, avec $\left(\overrightarrow{AB},\overrightarrow{AC}\right) \equiv \frac{\pi}{2} \pmod{2\pi}$.

**Alignement, orthogonalité et cocyclicité.** Soient $A$, $B$, $C$ trois points distincts et $R = \dfrac{z_C-z_A}{z_B-z_A}$. Les critères fondamentaux sont :
- $A$, $B$, $C$ sont alignés si et seulement si $R \in \mathbb{R}$, c'est-à-dire $\operatorname{Im}(R) = 0$, ou encore $\arg(R) \equiv 0 \pmod{\pi}$.
- Les droites $(AB)$ et $(AC)$ sont perpendiculaires si et seulement si $R$ est imaginaire pur, c'est-à-dire $\operatorname{Re}(R) = 0$, ou encore $\arg(R) \equiv \frac{\pi}{2} \pmod{\pi}$.
- Plus généralement, pour quatre points distincts $A$, $B$, $C$, $D$, les droites $(AB)$ et $(CD)$ sont parallèles si et seulement si $\dfrac{z_B-z_A}{z_D-z_C} \in \mathbb{R}$, et perpendiculaires si et seulement si ce quotient est imaginaire pur.
- Quatre points distincts $A$, $B$, $C$, $D$ sont cocycliques ou alignés si et seulement si
$$\frac{(z_C-z_A)(z_B-z_D)}{(z_B-z_A)(z_C-z_D)} \in \mathbb{R}.$$
Cette dernière condition traduit l'égalité des angles inscrits $\left(\overrightarrow{AB},\overrightarrow{AC}\right) \equiv \left(\overrightarrow{DB},\overrightarrow{DC}\right) \pmod{\pi}$.

**Exemple.** Pour $A(1+i)$, $B(2+3i)$ et $C(3+5i)$, on a $z_B-z_A = 1+2i$ et $z_C-z_A = 2+4i = 2(1+2i)$, donc $R = 2 \in \mathbb{R}$ : les points $A$, $B$, $C$ sont alignés, avec $B$ milieu de $[AC]$. Pour l'orthogonalité, prenons $A(1)$, $B(3+i)$ et $D(2i)$ : alors $z_B-z_A = 2+i$, $z_D-z_A = -1+2i = i(2+i)$, donc $R = i$ est imaginaire pur et $(AB) \perp (AD)$, avec de plus $AB = AD = \sqrt{5}$.

**Exemple.** Montrons que $A(0)$, $B(2)$, $C(1+i)$ et $D(1-i)$ sont cocycliques. On calcule
$$\frac{(z_C-z_A)(z_B-z_D)}{(z_B-z_A)(z_C-z_D)} = \frac{(1+i)(1+i)}{2 \times 2i} = \frac{2i}{4i} = \frac{1}{2} \in \mathbb{R}.$$
Les quatre points sont donc cocycliques ou alignés ; comme $A$, $B$, $C$ ne sont pas alignés, ils sont cocycliques. On vérifie d'ailleurs qu'ils appartiennent au cercle de centre d'affixe $1$ et de rayon $1$, de diamètre $[AB]$.

**Caractériser les triangles remarquables.** Pour un triangle $ABC$, on pose
$$Q = \frac{z_C-z_A}{z_B-z_A} = \frac{AC}{AB}\,\mathrm{e}^{i\theta}, \qquad \theta \equiv \left(\overrightarrow{AB},\overrightarrow{AC}\right) \pmod{2\pi}.$$
Le module de $Q$ compare les côtés issus de $A$ et son argument donne l'angle en $A$. On en déduit les critères :
- $ABC$ est isocèle en $A$ si et seulement si $\lvert Q\rvert = 1$, c'est-à-dire $\lvert z_C-z_A\rvert = \lvert z_B-z_A\rvert$.
- $ABC$ est rectangle en $A$ si et seulement si $Q$ est imaginaire pur ; il est rectangle isocèle direct en $A$ si et seulement si $Q = i$, et indirect si $Q = -i$. Le théorème de Pythagore donne aussi le critère $\lvert z_B-z_C\rvert^2 = \lvert z_B-z_A\rvert^2 + \lvert z_C-z_A\rvert^2$.
- $ABC$ est équilatéral direct si et seulement si $Q = \mathrm{e}^{i\pi/3} = \frac{1}{2} + i\frac{\sqrt{3}}{2}$ ; il est équilatéral indirect si $Q = \mathrm{e}^{-i\pi/3} = \frac{1}{2} - i\frac{\sqrt{3}}{2}$. Le triangle est équilatéral (sans préciser l'orientation) si et seulement si $\lvert Q\rvert = 1$ et $\operatorname{Re}(Q) = \frac{1}{2}$, ce qui équivaut à $AB = AC = BC$.

**Exemple.** Soient $A(-1)$, $B(1)$ et $C(i\sqrt{3})$. Alors
$$Q = \frac{z_C-z_A}{z_B-z_A} = \frac{1+i\sqrt{3}}{2} = \frac{1}{2} + i\frac{\sqrt{3}}{2} = \mathrm{e}^{i\pi/3}.$$
Donc $\lvert Q\rvert = 1$ et $\arg(Q) \equiv \frac{\pi}{3} \pmod{2\pi}$ : le triangle $ABC$ est équilatéral direct de côté $2$. En effet, $BC = \lvert -1+i\sqrt{3}\rvert = 2 = AB = AC$.

**Exemple.** Reprenons $A(1+i)$, $B(3+2i)$ et $C(3i)$. On a $z_B-z_A = 2+i$ et $z_C-z_A = -1+2i = i(2+i)$, donc $Q = i$. Le triangle $ABC$ est rectangle isocèle direct en $A$ ; on contrôle que $BC^2 = \lvert -3+i\rvert^2 = 10 = 5 + 5 = AB^2 + AC^2$.

**Identifier une transformation et un ensemble de points.** Une application $f$ du plan complexe définie par $z' = az + b$ avec $a \in \mathbb{C}^*$ et $b \in \mathbb{C}$ est une similitude directe. Son écriture permet de reconnaître les cas particuliers :
- si $a = 1$, $z' = z + b$ est la translation de vecteur d'affixe $b$ ;
- si $a \in \mathbb{R}^*$ et $a \neq 1$, $f$ est l'homothétie de rapport $a$ et de centre $\Omega$ d'affixe $\omega = \dfrac{b}{1-a}$ : en effet $z' - \omega = a(z-\omega)$ ;
- si $\lvert a\rvert = 1$ et $a \neq 1$, $f$ est la rotation de centre $\Omega(\omega)$ et d'angle $\arg(a)$, avec la même formule $\omega = \dfrac{b}{1-a}$ ;
- si $a \in \mathbb{C}^*$ et $a \neq 1$, $f$ est la similitude directe de centre $\Omega(\omega)$, de rapport $\lvert a\rvert$ et d'angle $\arg(a)$, car $z' - \omega = a(z-\omega)$.

Pour les ensembles de points, on retiendra que, pour $a, b \in \mathbb{C}$ distincts et $r \in \mathbb{R}_+^*$ :
- $\lvert z - a\rvert = r$ est le cercle de centre $A(a)$ et de rayon $r$ ; si $r = 0$, c'est le singleton $\{A\}$ ;
- $\lvert z - a\rvert = \lvert z - b\rvert$ est la médiatrice du segment $[AB]$ ;
- $\operatorname{Re}(\alpha z + \beta) = c$ ou $\operatorname{Im}(\alpha z + \beta) = c$ avec $\alpha \in \mathbb{C}^*$ est une droite, que l'on détermine en posant $z = x + iy$.

**Exemple.** L'ensemble $\mathcal{E}$ des points $M(z)$ tels que $z' = (1+i)z + 2$ soit fixe est le centre de la similitude. On résout $z = (1+i)z + 2$, soit $-iz = 2$, d'où $\omega = \frac{2}{-i} = 2i$. On vérifie que $z' - 2i = (1+i)(z - 2i)$ : c'est la similitude directe de centre $\Omega(2i)$, de rapport $\sqrt{2}$ et d'angle $\frac{\pi}{4}$. De même, $z' = iz + 1 - i$ s'écrit $z' - 1 = i(z-1)$ : c'est la rotation de centre $1$ et d'angle $\frac{\pi}{2}$.

**Exemple.** Déterminons l'ensemble $\mathcal{E}$ défini par $\operatorname{Re}((1+i)z) = 2$. En posant $z = x+iy$, on obtient $\operatorname{Re}((1+i)z) = x-y$, donc $\mathcal{E}$ est la droite d'équation $y = x - 2$. L'ensemble $\lvert z-1\rvert = \lvert z-i\rvert$ est la médiatrice du segment $[AB]$ avec $A(1)$ et $B(i)$ : en écrivant $(x-1)^2 + y^2 = x^2 + (y-1)^2$, on trouve la droite d'équation $y = x$.

**Méthode pratique.** Pour traduire une configuration par les complexes :
1. Poser les affixes des points utiles et calculer les vecteurs $z_B - z_A$ sous forme algébrique.
2. Choisir l'outil adapté : module pour les longueurs, argument ou quotient pour les angles, alignements et orthogonalités.
3. Pour un triangle, calculer le quotient $Q = \frac{z_C-z_A}{z_B-z_A}$ sous forme algébrique, puis le module et l'argument (ou comparer $Q$ à $i$, $-i$, $\mathrm{e}^{\pm i\pi/3}$).
4. Pour une transformation $z' = az+b$, diviser son module et son argument, puis résoudre $z = az+b$ pour trouver le centre.
5. Pour un ensemble de points, tester si la condition se ramène à $\lvert z-a\rvert = r$, à $\lvert z-a\rvert = \lvert z-b\rvert$, ou à une équation réelle en $x$ et $y$.

**Pièges à éviter.** Utiliser le module pour comparer des angles ou l'argument pour comparer des longueurs ; écrire $\lvert z_A - z_B\rvert$ au lieu de $\lvert z_B - z_A\rvert$ sans vérifier l'orientation de l'angle ; confondre homothétie ($a$ réel) et similitude quelconque ; oublier le cas $a = 1$ (translation) ou la condition $a \neq 0$ ; appliquer la formule $\omega = \frac{b}{1-a}$ lorsque $a = 1$.`,
  },
  "exp-complexes-trigonometrie-methodes": {
    title: r`Méthodes : module, argument, exponentielle imaginaire et racines $n$-ièmes`,
    kind: "cours",
    body: r`**Déterminer le module et un argument.** Soit $z = a + ib$ un nombre complexe non nul. Son module est $r = \lvert z\rvert = \sqrt{a^2+b^2} > 0$. Un argument de $z$ est un réel $\theta$ tel que
$$\cos\theta = \frac{a}{\lvert z\rvert}, \qquad \sin\theta = \frac{b}{\lvert z\rvert},$$
c'est-à-dire $z = \lvert z\rvert(\cos\theta + i\sin\theta)$. L'argument n'est défini que modulo $2\pi$ : si $\theta$ convient, tous les $\theta + 2k\pi$ ($k \in \mathbb{Z}$) conviennent aussi. Pour le déterminer, on calcule le module, on factorise par celui-ci, puis on reconnaît les valeurs usuelles de $\cos$ et $\sin$ ; le signe de $a$ et celui de $b$ précisent le quadrant et lèvent l'ambiguïté entre $\theta$ et $\pi - \theta$, ou entre $\theta$ et $-\theta$. Les cas particuliers à connaître sont $\arg(a) \equiv 0 \pmod{2\pi}$ si $a > 0$, $\arg(a) \equiv \pi \pmod{2\pi}$ si $a < 0$, $\arg(ib) \equiv \frac{\pi}{2} \pmod{2\pi}$ si $b > 0$ et $\arg(ib) \equiv -\frac{\pi}{2} \pmod{2\pi}$ si $b < 0$. Les arguments s'ajoutent sous produits, quotients et puissances : pour $z_1, z_2 \neq 0$ et $n \in \mathbb{Z}$,
$$\arg(z_1 z_2) \equiv \arg(z_1) + \arg(z_2), \qquad \arg(z^n) \equiv n\arg(z), \qquad \arg\left(\frac{z_1}{z_2}\right) \equiv \arg(z_1) - \arg(z_2) \pmod{2\pi},$$
et $\arg(\overline{z}) \equiv -\arg(z)$, $\arg(-z) \equiv \arg(z) + \pi \pmod{2\pi}$. En particulier, $\arg(z_1 z_2)$ ne se calcule pas en additionnant deux arguments choisis arbitrairement : le résultat est défini modulo $2\pi$.

**Exemple.** Pour $z = -1 - i\sqrt{3}$, on a $\lvert z\rvert = \sqrt{1+3} = 2$, puis $\cos\theta = -\frac{1}{2}$ et $\sin\theta = -\frac{\sqrt{3}}{2}$. Le point est dans le troisième quadrant, donc $\theta \equiv -\frac{2\pi}{3} \pmod{2\pi}$ (ou $\frac{4\pi}{3}$) et $z = 2\mathrm{e}^{-2i\pi/3}$. Pour $w = -1 + i$, on a $\lvert w\rvert = \sqrt{2}$, $\cos\theta = -\frac{\sqrt{2}}{2}$ et $\sin\theta = \frac{\sqrt{2}}{2}$, d'où $\theta \equiv \frac{3\pi}{4} \pmod{2\pi}$ : l'argument n'est pas $\frac{\pi}{4}$, car la partie réelle est négative. Pour $z = 1 - i$, on trouve $\lvert z\rvert = \sqrt{2}$ et $\arg(z) \equiv -\frac{\pi}{4} \pmod{2\pi}$.

**Passer en forme exponentielle et calculer.** Tout complexe non nul s'écrit $z = r\mathrm{e}^{i\theta}$ avec $r = \lvert z\rvert > 0$ et $\theta \equiv \arg(z) \pmod{2\pi}$ : c'est la forme exponentielle de $z$. Deux telles écritures sont égales si et seulement si $r = r'$ et $\theta \equiv \theta' \pmod{2\pi}$. La notation $\mathrm{e}^{i\theta}$ est compatible avec les règles de calcul :
$$\mathrm{e}^{i\theta}\,\mathrm{e}^{i\theta'} = \mathrm{e}^{i(\theta+\theta')}, \qquad \left(\mathrm{e}^{i\theta}\right)^n = \mathrm{e}^{in\theta} \quad (n \in \mathbb{Z}), \qquad \frac{\mathrm{e}^{i\theta}}{\mathrm{e}^{i\theta'}} = \mathrm{e}^{i(\theta-\theta')}, \qquad \overline{\mathrm{e}^{i\theta}} = \mathrm{e}^{-i\theta} = \left(\mathrm{e}^{i\theta}\right)^{-1}.$$
La deuxième identité est la formule de Moivre. Les valeurs à reconnaître par cœur sont $\mathrm{e}^{i\pi/6} = \frac{\sqrt{3}}{2} + \frac{i}{2}$, $\mathrm{e}^{i\pi/4} = \frac{\sqrt{2}}{2} + i\frac{\sqrt{2}}{2}$, $\mathrm{e}^{i\pi/3} = \frac{1}{2} + i\frac{\sqrt{3}}{2}$, $\mathrm{e}^{i\pi/2} = i$, $\mathrm{e}^{i2\pi/3} = -\frac{1}{2} + i\frac{\sqrt{3}}{2}$ et $\mathrm{e}^{i\pi} = -1$. Pour calculer un produit, un quotient ou une puissance, on passe chaque facteur en forme exponentielle, on applique les règles ci-dessus, puis on réduit l'argument modulo $2\pi$ avant de revenir éventuellement à la forme algébrique.

**Exemple.** Calculons $\left(\frac{1+i}{\sqrt{2}}\right)^{2026}$. On a $1+i = \sqrt{2}\,\mathrm{e}^{i\pi/4}$, donc $\frac{1+i}{\sqrt{2}} = \mathrm{e}^{i\pi/4}$ et
$$\left(\frac{1+i}{\sqrt{2}}\right)^{2026} = \mathrm{e}^{i\frac{2026\pi}{4}} = \mathrm{e}^{i\frac{1013\pi}{2}} = \mathrm{e}^{i\left(506\pi + \frac{\pi}{2}\right)} = \mathrm{e}^{i\pi/2} = i,$$
car $2026 = 4 \times 506 + 2$. Le résultat est bien un nombre de module $1$.

**Exemple.** Calculons $z = \frac{(\sqrt{3}+i)^5}{(1-i)^4}$. On a $\sqrt{3}+i = 2\mathrm{e}^{i\pi/6}$ et $1-i = \sqrt{2}\,\mathrm{e}^{-i\pi/4}$, donc $(1-i)^4 = 4\mathrm{e}^{-i\pi} = -4 = 4\mathrm{e}^{i\pi}$. Ainsi
$$z = \frac{2^5\,\mathrm{e}^{i5\pi/6}}{4\,\mathrm{e}^{-i\pi}} = 8\,\mathrm{e}^{i(5\pi/6 + \pi)} = 8\,\mathrm{e}^{i11\pi/6} = 8\,\mathrm{e}^{-i\pi/6} = 8\left(\frac{\sqrt{3}}{2} - \frac{i}{2}\right) = 4\sqrt{3} - 4i.$$

**Linéariser et factoriser avec les formules d'Euler.** Pour tout réel $\theta$, les formules d'Euler expriment $\cos\theta$ et $\sin\theta$ à l'aide de l'exponentielle imaginaire :
$$\cos\theta = \frac{\mathrm{e}^{i\theta} + \mathrm{e}^{-i\theta}}{2}, \qquad \sin\theta = \frac{\mathrm{e}^{i\theta} - \mathrm{e}^{-i\theta}}{2i}.$$
Linéariser une expression de la forme $\cos^p\theta\,\sin^q\theta$, c'est la transformer en somme de termes de la forme $\cos(k\theta)$ et $\sin(k\theta)$. La méthode est mécanique : on remplace $\cos\theta$ et $\sin\theta$ par leurs expressions exponentielles, on développe la puissance avec le binôme de Newton, puis on regroupe les termes $\mathrm{e}^{ik\theta}$ et $\mathrm{e}^{-ik\theta}$ grâce aux formules d'Euler lues dans l'autre sens. On peut aussi factoriser une somme d'exponentielles en mettant l'angle moitié en facteur :
$$\mathrm{e}^{i\alpha} + \mathrm{e}^{i\beta} = 2\cos\left(\frac{\alpha-\beta}{2}\right)\mathrm{e}^{i(\alpha+\beta)/2}, \qquad \mathrm{e}^{i\alpha} - \mathrm{e}^{i\beta} = 2i\sin\left(\frac{\alpha-\beta}{2}\right)\mathrm{e}^{i(\alpha+\beta)/2}.$$
On en déduit notamment $\cos p + \cos q = 2\cos\frac{p+q}{2}\cos\frac{p-q}{2}$ et $\sin p + \sin q = 2\sin\frac{p+q}{2}\cos\frac{p-q}{2}$.

**Exemple.** Linéarisons $\cos^3 x$. Avec $\cos x = \frac{1}{2}\left(\mathrm{e}^{ix} + \mathrm{e}^{-ix}\right)$ :
$$\cos^3 x = \frac{1}{8}\left(\mathrm{e}^{ix} + \mathrm{e}^{-ix}\right)^3 = \frac{1}{8}\left(\mathrm{e}^{3ix} + 3\mathrm{e}^{ix} + 3\mathrm{e}^{-ix} + \mathrm{e}^{-3ix}\right) = \frac{1}{4}\cos 3x + \frac{3}{4}\cos x.$$
Le contrôle en $x = 0$ donne $1 = \frac{1}{4} + \frac{3}{4}$.

**Exemple.** Linéarisons $\sin^4 x$. Comme $(2i)^4 = 16$,
$$\sin^4 x = \frac{1}{16}\left(\mathrm{e}^{ix} - \mathrm{e}^{-ix}\right)^4 = \frac{1}{16}\left(\mathrm{e}^{4ix} - 4\mathrm{e}^{2ix} + 6 - 4\mathrm{e}^{-2ix} + \mathrm{e}^{-4ix}\right) = \frac{1}{8}\cos 4x - \frac{1}{2}\cos 2x + \frac{3}{8}.$$
En $x = \frac{\pi}{2}$, le membre de droite vaut $\frac{1}{8} + \frac{1}{2} + \frac{3}{8} = 1 = \sin^4\frac{\pi}{2}$.

**Exemple.** Pour $\theta \in ]-\pi\,;\,\pi[$, on a $\cos\frac{\theta}{2} > 0$ et
$$1 + \mathrm{e}^{i\theta} = \mathrm{e}^{i\theta/2}\left(\mathrm{e}^{-i\theta/2} + \mathrm{e}^{i\theta/2}\right) = 2\cos\frac{\theta}{2}\,\mathrm{e}^{i\theta/2}.$$
Ainsi $1 + \mathrm{e}^{i\theta}$ a pour module $2\cos\frac{\theta}{2}$ et pour argument $\frac{\theta}{2}$ ; pour $\theta = \frac{\pi}{2}$, on retrouve $1+i = \sqrt{2}\,\mathrm{e}^{i\pi/4}$. De même, $\cos x + \cos 3x = 2\cos 2x \cos x$.

**Résoudre $z^n = z_0$ et placer les racines.** Soit $n \in \mathbb{N}^*$ et $z_0 = r\mathrm{e}^{i\theta}$ un complexe non nul, avec $r > 0$. Les solutions dans $\mathbb{C}$ de l'équation $z^n = z_0$ sont les $n$ nombres complexes
$$z_k = r^{1/n}\exp\left(i\,\frac{\theta + 2k\pi}{n}\right), \qquad k \in \{0, 1, \dots, n-1\},$$
où $r^{1/n}$ désigne la racine $n$-ième positive de $r$. En effet, en écrivant $z = \rho\mathrm{e}^{i\alpha}$ avec $\rho > 0$, l'équation équivaut à $\rho^n\mathrm{e}^{in\alpha} = r\mathrm{e}^{i\theta}$, donc à $\rho^n = r$ et $n\alpha \equiv \theta \pmod{2\pi}$, c'est-à-dire $\rho = r^{1/n}$ et $\alpha \equiv \frac{\theta}{n} \pmod{\frac{2\pi}{n}}$. Ces $n$ arguments sont distincts modulo $2\pi$, d'où exactement $n$ solutions. Géométriquement, les points d'affixes $z_k$ sont sur le cercle de centre $O$ et de rayon $r^{1/n}$ ; la rotation de centre $O$ et d'angle $\frac{2\pi}{n}$ envoie $z_k$ sur $z_{k+1}$, donc ils forment un polygone régulier à $n$ sommets centré en $O$. Pour $z_0 = 1$, les racines $n$-ièmes de l'unité sont $\omega_k = \mathrm{e}^{2ik\pi/n}$ ($0 \le k \le n-1$), sommets d'un polygone régulier inscrit dans le cercle unité avec $\omega_0 = 1$ ; pour $n \ge 2$, leur somme est nulle et, pour $z \neq 1$, $1 + z + \dots + z^{n-1} = \frac{z^n-1}{z-1}$.

**Exemple.** Résolvons $z^3 = 8i$. On écrit $8i = 8\mathrm{e}^{i\pi/2}$, d'où $r^{1/3} = 2$ et les solutions
$$z_k = 2\exp\left(i\left(\frac{\pi}{6} + \frac{2k\pi}{3}\right)\right), \qquad k = 0, 1, 2.$$
On obtient $z_0 = 2\mathrm{e}^{i\pi/6} = \sqrt{3} + i$, $z_1 = 2\mathrm{e}^{i5\pi/6} = -\sqrt{3} + i$ et $z_2 = 2\mathrm{e}^{i3\pi/2} = -2i$. Ces trois points forment un triangle équilatéral de centre $O$ inscrit dans le cercle de rayon $2$. On vérifie que $(-2i)^3 = -8i^3 = 8i$ et que $(\sqrt{3}+i)^3 = 8\mathrm{e}^{i\pi/2} = 8i$.

**Exemple.** L'équation $z^4 = -4$ s'écrit $z^4 = 4\mathrm{e}^{i\pi}$. Ses solutions sont $z_k = \sqrt{2}\,\mathrm{e}^{i(\pi/4 + k\pi/2)}$ pour $k = 0, 1, 2, 3$, soit $1+i$, $-1+i$, $-1-i$, $1-i$ : un carré de centre $O$ inscrit dans le cercle de rayon $\sqrt{2}$. Les racines cinquièmes de l'unité $\mathrm{e}^{2ik\pi/5}$ ($k = 0, \dots, 4$) sont les sommets d'un pentagone régulier du cercle unité.

**Méthode pratique.** Pour résoudre un problème de trigonométrie complexe :
1. Calculer le module, factoriser par celui-ci, puis déterminer l'argument en tenant compte du quadrant.
2. Pour un produit, un quotient ou une puissance, passer en forme exponentielle, appliquer les règles des exposants, puis réduire l'angle modulo $2\pi$.
3. Pour linéariser, remplacer $\cos$ et $\sin$ par les exponentielles d'Euler, développer avec le binôme, puis regrouper les fréquences symétriques en $\cos(k\theta)$ ou $\sin(k\theta)$.
4. Pour $z^n = z_0$, écrire $z_0 = r\mathrm{e}^{i\theta}$ avec $r > 0$, puis $z_k = r^{1/n}\mathrm{e}^{i(\theta+2k\pi)/n}$ pour $k = 0, \dots, n-1$ ; ne jamais oublier de diviser l'angle par $n$.
5. Placer les racines sur le cercle de rayon $r^{1/n}$ et contrôler leur répartition régulière.

**Pièges à éviter.** Diviser l'argument par $n$ sans ajouter les $2k\pi$ (on perd des racines) ; prendre $r^{1/n}$ pour $r^n$ ; écrire $\arg(z_1 z_2) = \arg(z_1) + \arg(z_2)$ sans préciser « modulo $2\pi$ » ; se tromper de signe dans $\sin\theta = \frac{\mathrm{e}^{i\theta} - \mathrm{e}^{-i\theta}}{2i}$ ; oublier le facteur $(2i)^q$ dans la linéarisation de $\sin^q\theta$ ; oublier de réduire les angles modulo $2\pi$.`,
  },
  "exp-equations-polynomes-methodes": {
    title: r`Méthodes : résoudre et factoriser dans $\mathbb{C}$`,
    kind: "cours",
    body: r`**Calculer $\Delta$ et résoudre dans $\mathbb{C}$.** Pour résoudre l'équation $az^2 + bz + c = 0$ avec $a, b, c \in \mathbb{C}$ et $a \neq 0$, on calcule le discriminant $\Delta = b^2 - 4ac$. Dans $\mathbb{C}$, tout nombre complexe admet une racine carrée : si $\Delta = 0$, l'équation a une solution double $z_0 = -\frac{b}{2a}$ ; si $\Delta \neq 0$, en choisissant une racine carrée $\delta$ de $\Delta$ (c'est-à-dire $\delta^2 = \Delta$), les deux solutions sont
$$z_1 = \frac{-b+\delta}{2a}, \qquad z_2 = \frac{-b-\delta}{2a}.$$
Lorsque $\Delta$ n'est pas un réel positif (en particulier lorsque les coefficients sont réels et $\Delta < 0$), on cherche une racine carrée $\delta = x + iy$ de $\Delta$ : en écrivant $\Delta = \alpha + i\beta$, on résout $x^2 - y^2 = \alpha$, $2xy = \beta$ et $x^2 + y^2 = \lvert\Delta\rvert$. Lorsque $\Delta = 0$, l'équation admet une unique solution, la racine double $z_0 = -\frac{b}{2a}$. Dans tous les cas, en développant $a(z-z_1)(z-z_2)$, on obtient les relations $z_1+z_2 = -\frac{b}{a}$ et $z_1z_2 = \frac{c}{a}$, qui permettent de contrôler les solutions.

**Exemple.** Résolvons $z^2 + 2z + 5 = 0$ dans $\mathbb{C}$. On a $\Delta = 2^2 - 4 \times 1 \times 5 = 4 - 20 = -16$. Une racine carrée de $-16$ est $\delta = 4i$. Les solutions sont
$$z_1 = \frac{-2+4i}{2} = -1+2i, \qquad z_2 = \frac{-2-4i}{2} = -1-2i.$$
On vérifie : $(-1+2i)^2 = 1 - 4i - 4 = -3-4i$, puis $(-3-4i) + 2(-1+2i) + 5 = -3-4i-2+4i+5 = 0$. Pour $z^2 + z + 1 = 0$, $\Delta = -3$, $\delta = i\sqrt{3}$ et les solutions sont $z = \frac{-1 \pm i\sqrt{3}}{2}$.

**Résoudre $z^2 = \alpha$**. Pour trouver les racines carrées d'un complexe $\alpha = x+iy$ non nul, on peut poser $z = a+ib$ : l'équation $z^2 = \alpha$ donne $a^2 - b^2 = x$ et $2ab = y$, et l'égalité des modules donne $a^2 + b^2 = \lvert\alpha\rvert = \sqrt{x^2+y^2}$. On en tire
$$a^2 = \frac{\lvert\alpha\rvert + x}{2}, \qquad b^2 = \frac{\lvert\alpha\rvert - x}{2},$$
le signe de $b$ étant choisi selon le signe de $y$ (ou $ab > 0$ si $y > 0$, $ab < 0$ si $y < 0$). Les deux racines carrées sont opposées.

**Exemple.** Cherchons les racines carrées de $\alpha = 3 + 4i$. On a $\lvert\alpha\rvert = \sqrt{9+16} = 5$. Donc $a^2 = \frac{5+3}{2} = 4$ et $b^2 = \frac{5-3}{2} = 1$. Comme $2ab = 4 > 0$, $a$ et $b$ ont le même signe. Les solutions sont $z = 2+i$ et $z = -2-i$. Vérification : $(2+i)^2 = 4 + 4i + i^2 = 3 + 4i$. Pour $\alpha = -3 + 4i$, $\lvert\alpha\rvert = 5$, $a^2 = 1$, $b^2 = 4$ et $2ab = 4 > 0$, donc $z = 1+2i$ ou $z = -1-2i$.

**Factoriser un trinôme et traiter un degré supérieur.** Si $z_1$ et $z_2$ sont les racines complexes de $az^2 + bz + c$, alors
$$az^2 + bz + c = a(z - z_1)(z - z_2).$$
Plus généralement, si $P$ est un polynôme et $P(\alpha) = 0$, alors $P(z)$ est divisible par $z - \alpha$ : on peut factoriser $P(z) = (z-\alpha)Q(z)$ en identifiant les coefficients ou par division euclidienne, et poursuivre la résolution. Un polynôme non nul de degré $n$ possède au plus $n$ racines dans $\mathbb{C}$ ; si ses coefficients sont réels, ses racines non réelles sont conjuguées deux à deux. Pour une équation de degré $3$ ou $4$, on cherche des racines « évidentes » réelles (entiers diviseurs du terme constant) ou complexes simples, puis on factorise ; un changement de variable $w = z^2$ traite les équations bicarrées.

**Exemple.** Résolvons $z^3 - 1 = 0$ dans $\mathbb{C}$. On factorise $z^3 - 1 = (z-1)(z^2+z+1)$. Les racines sont $z = 1$ et les racines de $z^2+z+1 = 0$, soit $j = \frac{-1+i\sqrt{3}}{2}$ et $\bar{j} = \frac{-1-i\sqrt{3}}{2}$. On vérifie que $j^2 = \frac{-1-i\sqrt{3}}{2} = \bar{j}$ et que $j^3 = 1$. Pour $z^3 - 3z^2 + 3z - 1 = 0$, on reconnaît $(z-1)^3 = 0$, donc l'unique solution est $z = 1$ (racine triple).

**Exemple.** Résolvons $z^4 - 1 = 0$. On factorise $(z^2-1)(z^2+1) = (z-1)(z+1)(z-i)(z+i)$, donc les solutions sont $1$, $-1$, $i$ et $-i$. Pour $z^4 + z^2 - 2 = 0$, on pose $w = z^2$ : $w^2 + w - 2 = (w-1)(w+2)$, d'où $z^2 = 1$ ou $z^2 = -2$, soit $z = \pm 1$ ou $z = \pm i\sqrt{2}$.

**Exemple.** Résolvons $2z^2 - (3+i)z + 1 + i = 0$ et factorisons le trinôme. On a $\Delta = (3+i)^2 - 4 \times 2 \times (1+i) = (9 + 6i - 1) - (8 + 8i) = -2i$. Une racine carrée de $-2i$ est $\delta = 1 - i$, car $(1-i)^2 = 1 - 2i - 1 = -2i$. Les solutions sont
$$z_1 = \frac{(3+i) + (1-i)}{4} = 1, \qquad z_2 = \frac{(3+i) - (1-i)}{4} = \frac{1+i}{2}.$$
La factorisation est $2z^2 - (3+i)z + 1 + i = 2(z-1)\left(z - \frac{1+i}{2}\right)$ : le coefficient $a = 2$ ne doit pas être oublié. Contrôle : $z_1 + z_2 = \frac{3+i}{2} = -\frac{b}{a}$ et $z_1z_2 = \frac{1+i}{2} = \frac{c}{a}$.

**Méthode pratique.** Avant de calculer, identifier le degré et le type d'équation : trinôme, équation bicarrée, présence d'une racine évidente. Pour un trinôme à coefficients complexes, calculer $\Delta$ puis une racine carrée $\delta$ de $\Delta$ ; pour $z^2 = \alpha$, utiliser les formules ci-dessus avec $\lvert\alpha\rvert$. Toujours vérifier au moins une solution en la reportant dans l'équation initiale, et ne jamais oublier que $\sqrt{\cdot}$ désigne la racine carrée réelle positive, tandis que $\delta$ est une racine carrée complexe quelconque.

**Pièges à éviter.** Dans $\mathbb{C}$, on n'écrit pas $z = \frac{-b \pm \sqrt{\Delta}}{2a}$ sans préciser que $\sqrt{\Delta}$ désigne une racine carrée complexe de $\Delta$ : le symbole $\sqrt{-16}$ n'a pas le sens réel habituel. Ne pas oublier que deux racines carrées opposées donnent le même ensemble de solutions. Enfin, lorsque les coefficients sont réels et que $\Delta < 0$, les solutions sont conjuguées ; le produit des racines vaut $\frac{c}{a}$ et leur somme $-\frac{b}{a}$, utiles pour contrôler.`,
  },
  "exp-graphes-methodes": {
    title: r`Méthodes : modéliser par un graphe et dénombrer des chemins`,
    kind: "cours",
    body: r`**Modéliser une situation par un graphe.** Un graphe non orienté $G=(V,E)$ est la donnée d'un ensemble fini de sommets $V$ et d'un ensemble d'arêtes $E$, chacune reliant deux sommets distincts. Un graphe orienté remplace les arêtes par des arcs, couples ordonnés de sommets : l'arc $i \to j$ va de $i$ vers $j$. Le degré d'un sommet d'un graphe non orienté est le nombre d'arêtes qui lui sont incidentes. Dans un graphe orienté, on distingue le degré sortant $d^+(i)$ (nombre d'arcs partant de $i$) et le degré entrant $d^-(i)$ (nombre d'arcs arrivant en $i$).

**Propriété.** Dans un graphe non orienté, la somme des degrés vaut le double du nombre d'arêtes, car chaque arête est comptée aux deux extrémités :
$$\sum_{v \in V} \deg(v) = 2\,\lvert E \rvert.$$
Dans un graphe orienté, la somme des degrés sortants et la somme des degrés entrants valent toutes deux le nombre d'arcs.

**Exemple.** Un réseau relie quatre villes $A, B, C, D$ par les liaisons $AB$, $AC$, $BC$, $BD$, $CD$. Les degrés sont $\deg(A)=2$, $\deg(B)=3$, $\deg(C)=3$, $\deg(D)=2$. Leur somme vaut $10$, donc $\lvert E \rvert = 10/2 = 5$ : on retrouve bien les cinq liaisons.

**Méthode pratique.** Traduire l'énoncé en choisissant les sommets (objets à relier) et les arêtes ou arcs (relations), puis vérifier la cohérence des degrés : une somme de degrés impaire dans un graphe non orienté signale une erreur de modélisation.

**Construire et lire une matrice d'adjacence.** Pour un graphe de sommets numérotés de $1$ à $n$, la matrice d'adjacence $M=(m_{ij})$ est la matrice $n \times n$ telle que $m_{ij}$ est le nombre d'arêtes entre $i$ et $j$ (graphe non orienté) ou le nombre d'arcs de $i$ vers $j$ (graphe orienté). Pour un graphe simple, les coefficients valent $0$ ou $1$. Si le graphe est non orienté, $M$ est symétrique et sa diagonale est nulle ; le degré du sommet $i$ est la somme de la ligne $i$ (ou de la colonne $i$), et le nombre d'arêtes est la moitié de la somme de tous les coefficients. Si le graphe est orienté, $d^+(i)$ est la somme de la ligne $i$, $d^-(i)$ la somme de la colonne $i$, et le nombre d'arcs est la somme de tous les coefficients.

**Exemple.** Pour le réseau $A,B,C,D$ de la première partie, dans l'ordre $A,B,C,D$,
$$M=\begin{pmatrix}0&1&1&0\\ 1&0&1&1\\ 1&1&0&1\\ 0&1&1&0\end{pmatrix}.$$
Les sommes de lignes donnent $2, 3, 3, 2$, et la somme totale $10$ divisée par $2$ redonne $5$ arêtes. Pour le graphe orienté d'arcs $1\to 2$, $2\to 1$, $2\to 3$, $3\to 1$, la matrice d'adjacence est
$$M=\begin{pmatrix}0&1&0\\ 1&0&1\\ 1&0&0\end{pmatrix},$$
de degrés sortants $1,2,1$ (sommes de lignes) et entrants $2,1,1$ (sommes de colonnes).

**Dénombrer les chemins avec les puissances de la matrice.** Un chemin de longueur $k$ de $i$ vers $j$ est une suite de $k$ arcs $i=v_0 \to v_1 \to \cdots \to v_k=j$ ; dans un graphe non orienté, on parle de chaîne. Les sommets peuvent se répéter. Le résultat fondamental est le suivant : pour tout entier $k \ge 1$,
$$(M^k)_{ij} = \text{nombre de chemins de longueur } k \text{ de } i \text{ vers } j.$$
On le démontre par récurrence sur $k$. Pour $k=1$, le coefficient $m_{ij}$ compte les arcs de $i$ vers $j$. Si elle vaut au rang $k$, un chemin de longueur $k+1$ de $i$ vers $j$ est un chemin de longueur $k$ de $i$ vers un sommet $\ell$ suivi d'un arc $\ell \to j$ ; leur nombre est $\sum_{\ell} (M^k)_{i\ell}\,m_{\ell j} = (M^{k+1})_{ij}$. De plus $M^0=I$ : le seul chemin de longueur $0$ va de $i$ vers $i$. Pour un graphe non orienté, $M^k$ est symétrique et $(M^k)_{ii}$ compte les chaînes fermées de longueur $k$ issues de $i$.

**Exemple.** Pour le graphe orienté précédent, on calcule
$$M^2=\begin{pmatrix}1&0&1\\ 1&1&0\\ 0&1&0\end{pmatrix}, \qquad M^3=\begin{pmatrix}1&1&0\\ 1&1&1\\ 1&0&1\end{pmatrix}.$$
Ainsi $(M^2)_{13}=1$ : l'unique chemin de longueur $2$ de $1$ vers $3$ est $1\to 2\to 3$. De même $(M^3)_{23}=1$ : l'unique chemin de longueur $3$ de $2$ vers $3$ est $2\to 1\to 2\to 3$. Le nombre total de chemins de longueur $3$ dans le graphe est la somme de tous les coefficients de $M^3$, soit $7$.

**Pièges à éviter.** Ne pas oublier la convention ligne de départ, colonne d'arrivée : elle fixe le sens de lecture de $M^k$. Un graphe orienté peut avoir une matrice non symétrique, et une somme de lignes n'y donne jamais les degrés entrants. Enfin, $M^k$ compte les chemins avec répétitions autorisées : ne pas confondre avec les chemins sans sommet répété.

**Exploiter la connexité et les graphes pondérés.** Un graphe non orienté est **connexe** si deux sommets quelconques sont reliés par une chaîne ; un graphe orienté est **fortement connexe** si pour tous sommets $i$ et $j$ il existe un chemin de $i$ vers $j$. Traduction matricielle : un graphe est connexe (ou fortement connexe) si et seulement si, pour tout couple $(i,j)$, il existe un entier $k$ tel que $(M^k)_{ij} > 0$. Dans le graphe orienté précédent, $M^3$ contient encore un zéro, mais
$$M^5=\begin{pmatrix}2&1&1\\ 2&2&1\\ 1&1&1\end{pmatrix}$$
n'a que des coefficients strictement positifs : le graphe est fortement connexe. Un graphe **pondéré** associe un poids réel à chaque arête ou arc. Le poids d'un chemin est le produit des poids de ses arcs, et $(M^k)_{ij}$ est la somme des poids des chemins de longueur $k$ de $i$ vers $j$.

**Exemple.** Trois sommets $A,B,C$ portent les arcs $A\to B$ (poids $2$), $A\to C$ (poids $3$), $B\to A$ (poids $4$), $B\to C$ (poids $1$) et $C\to A$ (poids $5$). Alors
$$W=\begin{pmatrix}0&2&3\\ 4&0&1\\ 5&0&0\end{pmatrix}, \qquad (W^2)_{AA}=2\cdot 4+3\cdot 5=23.$$
On retrouve la somme des poids des deux chemins de longueur $2$ de $A$ vers $A$ : $A\to B\to A$ (poids $8$) et $A\to C\to A$ (poids $15$). Pour un graphe probabiliste, les coefficients sont des probabilités rangées par ligne et chaque ligne somme à $1$ : $(P^k)_{ij}$ est alors la probabilité de passer de $i$ à $j$ en $k$ étapes.`,
  },
  "exp-markov-methodes": {
    title: r`Méthodes : matrice de transition, état après $n$ étapes et état stable`,
    kind: "cours",
    body: r`**Écrire la matrice de transition d'une chaîne de Markov.** Une chaîne de Markov est un processus aléatoire évoluant par étapes parmi des états $E_1, \dots, E_r$, où la probabilité d'atteindre un état à l'étape suivante ne dépend que de l'état occupé à l'étape présente. On la représente par un graphe probabiliste : les sommets sont les états, et le poids de l'arc $E_i \to E_j$ est la probabilité conditionnelle $p_{ij}$ de passer de $E_i$ à $E_j$ en une étape. La matrice de transition $A=(a_{ij})$ est définie par $a_{ij}=p_{ij}$ : la ligne $i$ décrit les destinations possibles à partir de $E_i$, donc ses coefficients sont positifs ou nuls et leur somme vaut $1$. L'état probabiliste à l'étape $n$ est la matrice ligne $P_n=(p_n \quad q_n)$ des probabilités d'occuper chaque état, avec $p_n+q_n=1$. La relation fondamentale est
$$P_{n+1}=P_n A.$$

**Exemple.** Deux états $A$ et $B$ : s'il fait beau ($A$), il fera beau demain avec la probabilité $0{,}8$ et il pleuvra ($B$) avec la probabilité $0{,}2$ ; s'il pleut, il fera beau demain avec la probabilité $0{,}3$ et il pleuvra avec la probabilité $0{,}7$. La matrice de transition est
$$A=\begin{pmatrix}0{,}8&0{,}2\\ 0{,}3&0{,}7\end{pmatrix}.$$
Chaque ligne somme à $1$. Si $P_0=(0{,}5 \quad 0{,}5)$, alors $P_1=P_0A$ a pour première coordonnée $0{,}5\cdot 0{,}8+0{,}5\cdot 0{,}3=0{,}55$ et pour seconde $0{,}5\cdot 0{,}2+0{,}5\cdot 0{,}7=0{,}45$, donc $P_1=(0{,}55 \quad 0{,}45)$.

**Calculer l'état probabiliste après $n$ étapes.** Par récurrence, la relation $P_{n+1}=P_nA$ donne $P_n=P_0A^n$ pour tout $n \in \mathbb{N}$ : tout le problème se ramène au calcul de la puissance $A^n$. Pour une chaîne à deux états, on peut diagonaliser $A$ : si $A=QDQ^{-1}$ avec $D=\operatorname{diag}(1,\lambda)$, alors
$$A^n=Q\begin{pmatrix}1&0\\ 0&\lambda^n\end{pmatrix}Q^{-1} \quad \text{et} \quad P_n=P_0A^n.$$
On peut aussi calculer $P_1, P_2$, conjecturer la forme de $P_n$, puis la démontrer par récurrence.

**Exemple.** Soit $A=\begin{pmatrix}0{,}8&0{,}2\\ 0{,}4&0{,}6\end{pmatrix}$ et $P_0=(0{,}5 \quad 0{,}5)$. Les valeurs propres de $A$ sont $1$ et $0{,}4$ (leur somme est la trace $1{,}4$, leur produit le déterminant $0{,}4$). Des vecteurs propres sont $\begin{pmatrix}1\\ 1\end{pmatrix}$ pour $1$ et $\begin{pmatrix}1\\ -2\end{pmatrix}$ pour $0{,}4$, d'où
$$Q=\begin{pmatrix}1&1\\ 1&-2\end{pmatrix}, \quad Q^{-1}=\begin{pmatrix}\frac{2}{3}&\frac{1}{3}\\ \frac{1}{3}&-\frac{1}{3}\end{pmatrix}, \quad A^n=Q\begin{pmatrix}1&0\\ 0&0{,}4^n\end{pmatrix}Q^{-1}.$$
Comme $P_0Q=(1 \quad -0{,}5)$, on obtient $P_0A^n=(1 \quad -0{,}5\cdot 0{,}4^n)Q^{-1}$, soit
$$P_n=\left(\frac{2}{3}-\frac{1}{6}\cdot 0{,}4^n \quad ; \quad \frac{1}{3}+\frac{1}{6}\cdot 0{,}4^n\right).$$
Pour $n=0$ on retrouve $(0{,}5 \quad 0{,}5)$ ; pour $n=1$ on obtient $(0{,}6 \quad 0{,}4)$, ce que confirme le calcul direct.

**Déterminer l'état stable en résolvant $PA = P$.** Un état stable d'une chaîne de Markov de matrice de transition $A$ est une matrice ligne $P$ de probabilités (coefficients positifs ou nuls, somme égale à $1$) telle que
$$PA=P.$$
Interprétation : si l'état probabiliste vaut $P$ à une étape, il reste égal à $P$ à l'étape suivante. Pour le trouver, on écrit $P=(x \quad 1-x)$ et on traduit $PA=P$ ; les deux équations obtenues sont liées, car la somme des lignes de $A$ vaut $1$, et l'une d'elles suffit avec la condition de somme $1$.

**Exemple.** Soit $A=\begin{pmatrix}\frac{4}{5}&\frac{1}{5}\\ \frac{1}{2}&\frac{1}{2}\end{pmatrix}$ et $P=(x \quad 1-x)$. La première coordonnée de $PA$ vaut $\frac{4}{5}x+\frac{1}{2}(1-x)=\frac{1}{2}+\frac{3}{10}x$. L'égalité avec $x$ donne $\frac{1}{2}=\frac{7}{10}x$, donc $x=\frac{5}{7}$ et $1-x=\frac{2}{7}$. On vérifie la seconde coordonnée : $\frac{1}{5}\cdot\frac{5}{7}+\frac{1}{2}\cdot\frac{2}{7}=\frac{1}{7}+\frac{1}{7}=\frac{2}{7}$. L'état stable est donc $P=\left(\frac{5}{7} \quad \frac{2}{7}\right)$.

**Remarque.** Pour $A=\begin{pmatrix}a&1-a\\ c&1-c\end{pmatrix}$ avec $0<a<1$, $0<c<1$ et $a\neq c$, l'état stable est unique et vaut $\left(\frac{c}{1-a+c} \quad \frac{1-a}{1-a+c}\right)$ ; ici $a=\frac{4}{5}$ et $c=\frac{1}{2}$ donnent bien $\frac{5}{7}$ et $\frac{2}{7}$.

**Méthode pratique.** Poser $P=(x \quad 1-x)$, écrire une seule équation issue de $PA=P$, la résoudre, puis contrôler l'autre coordonnée et la somme $1$.

**Justifier et interpréter la convergence vers l'état stable.** Reprenons une chaîne à deux états de matrice $A=\begin{pmatrix}a&1-a\\ c&1-c\end{pmatrix}$ avec $0<a<1$ et $0<c<1$, et notons $P$ son état stable. Pour le vecteur ligne $D=(1 \quad -1)$ on a $DA=(a-c \quad (1-a)-(1-c))=(a-c)D$. En posant $\lambda=a-c$, on en déduit $P_{n+1}-P=(P_n-P)A$ puis, par récurrence,
$$P_n-P=\lambda^n(P_0-P) \quad \text{pour tout } n \in \mathbb{N}.$$
Or $-1<\lambda<1$, donc $\lambda^n$ tend vers $0$ quand $n$ tend vers l'infini : $P_n$ converge vers $P$, quel que soit l'état initial.

**Exemple.** Pour $A=\begin{pmatrix}0{,}8&0{,}2\\ 0{,}4&0{,}6\end{pmatrix}$, on a $\lambda=0{,}8-0{,}4=0{,}4$ et $P=\left(\frac{2}{3} \quad \frac{1}{3}\right)$, donc
$$P_n=\left(\frac{2}{3}-\frac{1}{6}\cdot 0{,}4^n \quad ; \quad \frac{1}{3}+\frac{1}{6}\cdot 0{,}4^n\right),$$
ce qui redonne la formule de la deuxième partie et montre la convergence vers $\left(\frac{2}{3} \quad \frac{1}{3}\right)$.

**Pièges à éviter.** Un état stable n'est pas toujours la limite de $P_n$ : pour $A=\begin{pmatrix}0&1\\ 1&0\end{pmatrix}$, l'état $\left(\frac{1}{2} \quad \frac{1}{2}\right)$ est stable, mais partant de $P_0=(1 \quad 0)$ la suite alterne entre $(1 \quad 0)$ et $(0 \quad 1)$. La convergence est acquise ici parce que $\lvert \lambda \rvert < 1$. Vérifier aussi que $P$ est bien une matrice ligne de somme $1$, et ne pas confondre état stable et état initial.`,
  },
  "exp-matrices-methodes": {
    title: r`Méthodes : calculer, inverser, diagonaliser et modéliser par une matrice`,
    kind: "cours",
    body: r`**Mener un calcul matriciel sans erreur.** Une matrice $A=(a_{ij})$ de taille $n \times p$ se multiplie par une matrice $B=(b_{jk})$ de taille $p \times q$ seulement si le nombre de colonnes de $A$ égale le nombre de lignes de $B$ ; le produit $AB$ est alors de taille $n \times q$ et
$$(AB)_{ij}=\sum_{k=1}^{p} a_{ik}b_{kj}.$$
Le produit matriciel est associatif, distributif, compatible avec la multiplication par un scalaire, mais **non commutatif** : $AB$ et $BA$ peuvent différer, voire ne pas avoir la même taille. La matrice identité $I_n$ vérifie $AI_p = I_n A = A$ pour $A$ de taille $n \times p$.

**Exemple.** Avec $A=\begin{pmatrix}1&2&-1\\ 0&3&1\end{pmatrix}$ et $B=\begin{pmatrix}2&0\\ 1&-1\\ 3&2\end{pmatrix}$, le produit $AB$ est de taille $2 \times 2$ et
$$AB=\begin{pmatrix}1\cdot 2+2\cdot 1+(-1)\cdot 3 & 1\cdot 0+2\cdot(-1)+(-1)\cdot 2\\ 0\cdot 2+3\cdot 1+1\cdot 3 & 0\cdot 0+3\cdot(-1)+1\cdot 2\end{pmatrix}=\begin{pmatrix}1&-4\\ 6&-1\end{pmatrix}.$$
En revanche $BA$ est de taille $3 \times 3$ : les deux produits ne vivent pas dans le même espace.

**Méthode pratique.** Calculer d'abord les dimensions du produit ; écrire chaque coefficient comme un produit ligne par colonne en gardant l'ordre des facteurs ; contrôler un coefficient au hasard ; pour un produit $2 \times 2$, vérifier que la matrice obtenue a bien la forme attendue.

**Calculer les puissances d'une matrice.** Pour $A^n$ ($n \in \mathbb{N}$), avec $A^0=I$ et $A^{n+1}=A^n A$, trois stratégies se complètent. La **récurrence** consiste à calculer $A^2, A^3$, à conjecturer une formule puis à la démontrer par récurrence. Le **binôme de Newton** s'applique dès que $A$ s'écrit $A=\alpha I+N$ avec $IN=NI$ :
$$A^n=\sum_{k=0}^{n}\binom{n}{k}\alpha^{n-k}N^k,$$
formule particulièrement efficace lorsque $N$ est nilpotente ($N^r=0$ pour un certain entier $r$). La **diagonalisation** consiste à écrire $A=PDP^{-1}$ avec $D$ diagonale ; alors $A^n=PD^nP^{-1}$, et $D^n$ s'obtient en élevant chaque coefficient diagonal à la puissance $n$.

**Exemple.** Soit $A=\begin{pmatrix}1&1&0\\ 0&1&1\\ 0&0&1\end{pmatrix}=I_3+N$ avec $N=\begin{pmatrix}0&1&0\\ 0&0&1\\ 0&0&0\end{pmatrix}$. On calcule $N^2=\begin{pmatrix}0&0&1\\ 0&0&0\\ 0&0&0\end{pmatrix}$ et $N^3=0$. Comme $I_3$ commute avec $N$,
$$A^n=I_3+nN+\binom{n}{2}N^2=\begin{pmatrix}1&n&\frac{n(n-1)}{2}\\ 0&1&n\\ 0&0&1\end{pmatrix}.$$
La formule est vraie pour $n=0$ et $n=1$ ; le calcul de $A^2$ ou $A^3$ confirme le coefficient $\binom{n}{2}$.

**Exemple.** Pour $A=\begin{pmatrix}1&1\\ 0&2\end{pmatrix}$, on vérifie $A=PDP^{-1}$ avec $P=\begin{pmatrix}1&1\\ 0&1\end{pmatrix}$ et $D=\operatorname{diag}(1,2)$. Alors $A^n=P\begin{pmatrix}1&0\\ 0&2^n\end{pmatrix}P^{-1}=\begin{pmatrix}1&2^n-1\\ 0&2^n\end{pmatrix}$.

**Inverser une matrice $2 \times 2$ et résoudre un système.** Pour $A=\begin{pmatrix}a&b\\ c&d\end{pmatrix}$, on pose $\det(A)=ad-bc$. La matrice $A$ est inversible si et seulement si $\det(A)\neq 0$, et alors
$$A^{-1}=\frac{1}{ad-bc}\begin{pmatrix}d&-b\\ -c&a\end{pmatrix}.$$
En effet, le développement direct donne $AA^{-1}=A^{-1}A=I_2$. Pour un système $AX=B$, où $X$ est la colonne des inconnues et $B$ la colonne des seconds membres, si $A$ est inversible l'unique solution est $X=A^{-1}B$. Si $\det(A)=0$, le système n'a soit aucune solution, soit une infinité de solutions.

**Exemple.** Soit $A=\begin{pmatrix}2&1\\ 5&3\end{pmatrix}$, de déterminant $2\cdot 3-1\cdot 5=1$. Donc $A^{-1}=\begin{pmatrix}3&-1\\ -5&2\end{pmatrix}$, et $AA^{-1}=\begin{pmatrix}6-5&-2+2\\ 15-15&-5+6\end{pmatrix}=I_2$. Le système $2x+y=7$, $5x+3y=18$ s'écrit $AX=\begin{pmatrix}7\\ 18\end{pmatrix}$, d'où
$$X=A^{-1}\begin{pmatrix}7\\ 18\end{pmatrix}=\begin{pmatrix}21-18\\ -35+36\end{pmatrix}=\begin{pmatrix}3\\ 1\end{pmatrix}.$$
La vérification $2\cdot 3+1=7$ et $5\cdot 3+3=18$ est immédiate.

**Pièges à éviter.** Ne jamais écrire $A^{-1}=\frac{1}{\det A}A$ : dans la formule correcte, $b$ et $c$ changent de signe tandis que $a$ et $d$ sont échangés. Le déterminant n'est pas additif, et $(AB)^{-1}=B^{-1}A^{-1}$ et non $A^{-1}B^{-1}$.

**Étudier une suite définie par $U_{n+1} = A U_n$.** Ici $U_n=\begin{pmatrix}a_n\\ b_n\end{pmatrix}$ est une matrice colonne à deux lignes, $U_0$ est donné et $A$ est une matrice $2 \times 2$ fixée. La relation $U_{n+1}=AU_n$ équivaut à un système couplé exprimant $a_{n+1}$ et $b_{n+1}$ en fonction de $a_n$ et $b_n$. Par récurrence immédiate,
$$U_n=A^n U_0 \quad \text{pour tout } n \in \mathbb{N}.$$
Ainsi, connaître $A^n$ (par récurrence, binôme ou diagonalisation) donne l'expression explicite des deux suites $(a_n)$ et $(b_n)$.

**Exemple.** Avec $A=\begin{pmatrix}1&1\\ 0&2\end{pmatrix}$ et $U_0=\begin{pmatrix}0\\ 1\end{pmatrix}$, on a $a_{n+1}=a_n+b_n$ et $b_{n+1}=2b_n$. La formule $A^n=\begin{pmatrix}1&2^n-1\\ 0&2^n\end{pmatrix}$ donne
$$U_n=A^n\begin{pmatrix}0\\ 1\end{pmatrix}=\begin{pmatrix}2^n-1\\ 2^n\end{pmatrix},$$
soit $a_n=2^n-1$ et $b_n=2^n$. On vérifie : $a_{n+1}=2^{n+1}-1=(2^n-1)+2^n=a_n+b_n$ et $b_{n+1}=2^{n+1}=2b_n$.

**Remarque.** Pour une suite de matrices colonnes, $A$ se place à gauche : $U_n=A^nU_0$. Pour une matrice ligne $V_n$ comme un état probabiliste, la relation $V_{n+1}=V_n A$ donne au contraire $V_n=V_0A^n$. L'identité télescopique $(I-A)(I+A+\cdots+A^{n-1})=I-A^n$ permet en outre de sommer les termes lorsque $I-A$ est inversible.`,
  },
  "tle-algo-euler-rectangles": {
    title: r`Méthodes numériques : Euler, rectangles et Monte-Carlo`,
    kind: "cours",
    body: r`**Équation différentielle et méthode d'Euler.** Une équation différentielle est une relation entre une fonction inconnue $y$ de la variable $x$, sa dérivée $y'$ et éventuellement $x$ : par exemple $y' = f(x, y)$. Résoudre cette équation avec la condition initiale $y(x_0) = y_0$, c'est trouver la fonction $y$ vérifiant les deux relations ; lorsque aucune expression explicite n'est disponible, on en calcule des valeurs approchées. La méthode d'Euler explicite découpe $[x_0\,;\,x_0 + nh]$ en pas de longueur $h$ et pose $x_k = x_0 + kh$. Puisque $y(x_k + h) \approx y(x_k) + h\, y'(x_k)$, on définit la suite $(y_k)$ par :
$$y_{k+1} = y_k + h\, f(x_k, y_k) \qquad \text{pour } k = 0, 1, \dots, n - 1.$$
Géométriquement, on remplace le graphe de $y$ par une ligne brisée dont chaque segment a pour pente $f(x_k, y_k)$. Dans une boucle **for** de $n$ tours, on fait donc : y prend la valeur y + h fois f(x, y), calculée avec les anciennes valeurs de x et de y ; puis x prend la valeur x + h. L'erreur globale de la méthode est de l'ordre de $h$ : quand on divise le pas par 10, l'erreur est à peu près divisée par 10.

**Exemple.** Résolvons $y' = y$ avec $y(0) = 1$ sur $[0\,;\,1]$, dont la solution exacte est $y(x) = e^x$. Pour $h = 0{,}1$, la relation $y_{k+1} = y_k + 0{,}1\,y_k = 1{,}1\,y_k$ donne $y_k = 1{,}1^k$, donc $y_{10} = 1{,}1^{10} \approx 2{,}593742$, à comparer à $e \approx 2{,}718282$ : l'erreur est d'environ $-0{,}1245$, soit $-4{,}6\,\%$. Pour $h = 0{,}01$, on trouve $y_{100} = 1{,}01^{100} \approx 2{,}704814$, erreur $-0{,}0135$ ; pour $h = 0{,}001$, $y_{1000} \approx 2{,}716924$, erreur $-0{,}00136$. Diviser le pas par 10 divise bien l'erreur par 10 environ.

**Pièges à éviter.** Utiliser la nouvelle valeur de $y$ dans le calcul de $f(x_k, y_k)$ ; oublier de faire avancer $x$ ; confondre la suite $(y_k)$ avec les valeurs exactes $y(x_k)$ ; croire qu'un pas plus grand donne plus de précision ; oublier la condition initiale, sans laquelle l'équation admet une infinité de solutions.

**Méthode des rectangles.** Pour calculer une intégrale $\int_a^b f(x)\,dx$ dont on ne connaît pas de primitive, on approche l'aire sous la courbe par des rectangles. On partage $[a\,;\,b]$ en $n$ intervalles de même largeur $h = \frac{b - a}{n}$. Sur chaque intervalle $[a + kh\,;\,a + (k+1)h]$, on remplace $f$ par une constante, ce qui donne trois variantes principales :
$$\text{gauche : } h \sum_{k=0}^{n-1} f(a + kh), \qquad \text{droite : } h \sum_{k=1}^{n} f(a + kh), \qquad \text{milieu : } h \sum_{k=0}^{n-1} f\left(a + \left(k + \tfrac{1}{2}\right)h\right).$$
Si $f$ est croissante sur $[a\,;\,b]$, les rectangles à gauche sous-estiment l'intégrale, ceux à droite la surestiment, et l'intégrale exacte est comprise entre les deux sommes. Pour une fonction régulière, l'erreur des méthodes à gauche et à droite est de l'ordre de $\frac{1}{n}$ (soit $O(h)$), tandis que celle de la méthode du milieu est de l'ordre de $\frac{1}{n^2}$ (soit $O(h^2)$). L'algorithme des rectangles à gauche : h prend la valeur (b - a) / n ; S prend la valeur 0 ; dans une boucle **for** k **in** range(n), S augmente de f(a + k fois h) ; puis on renvoie h fois S.

**Exemple.** Calculons $I = \int_0^1 x^2\,dx = \frac{1}{3}$ avec $n = 4$ rectangles, donc $h = \frac{1}{4}$. À gauche : $\frac{1}{4}\left(0 + \frac{1}{16} + \frac{1}{4} + \frac{9}{16}\right) = \frac{1}{4} \times \frac{7}{8} = \frac{7}{32} = 0{,}21875$. À droite : $\frac{1}{4}\left(\frac{1}{16} + \frac{1}{4} + \frac{9}{16} + 1\right) = \frac{1}{4} \times \frac{15}{8} = \frac{15}{32} = 0{,}46875$. Au milieu : $\frac{1}{4}\left(\frac{1}{64} + \frac{9}{64} + \frac{25}{64} + \frac{49}{64}\right) = \frac{1}{4} \times \frac{21}{16} = \frac{21}{64} = 0{,}328125$. L'erreur vaut $-\frac{11}{96} \approx -0{,}1146$ à gauche, $+\frac{13}{96} \approx +0{,}1354$ à droite, et seulement $-\frac{1}{192} \approx -0{,}0052$ au milieu. Pour $f(x) = x^2$ sur $[0\,;\,1]$, l'erreur à gauche vaut exactement $\frac{1}{3} - \frac{(n-1)(2n-1)}{6n^2} = \frac{1}{2n} - \frac{1}{6n^2}$, qui tend vers $0$ comme $\frac{1}{2n}$.

**Méthode de Monte-Carlo pour une espérance.** La méthode de Monte-Carlo estime une espérance $\mu = \mathbb{E}(X)$ d'une variable aléatoire par la moyenne d'un grand nombre de réalisations indépendantes. Si $X_1, X_2, \dots, X_n$ sont des variables aléatoires indépendantes de même loi que $X$, la moyenne empirique
$$M_n = \frac{1}{n} \sum_{i=1}^{n} X_i$$
vérifie $\mathbb{E}(M_n) = \mu$ : elle est sans biais. De plus, si $\sigma$ désigne l'écart type de $X$, alors $\operatorname{Var}(M_n) = \frac{\sigma^2}{n}$ et l'écart type de l'erreur vaut $\frac{\sigma}{\sqrt{n}}$ : pour diviser l'erreur typique par 2, il faut multiplier le nombre de simulations par 4. La loi des grands nombres assure que $M_n$ se rapproche de $\mu$ lorsque $n$ devient grand. L'algorithme est immédiat : initialiser S = 0, répéter $n$ fois l'appel à un générateur simulant $X$ et l'ajout du résultat à S, puis renvoyer S / n. La méthode s'applique aussi aux intégrales : si $U$ suit la loi uniforme sur $[0\,;\,1]$, alors $\int_0^1 g(x)\,dx = \mathbb{E}(g(U))$.

**Exemple.** Pour un dé cubique équilibré, $X$ prend les valeurs $1, \dots, 6$ avec la probabilité $\frac{1}{6}$, donc $\mu = \frac{1 + 2 + 3 + 4 + 5 + 6}{6} = 3{,}5$ et $\sigma^2 = \frac{91}{6} - \left(\frac{7}{2}\right)^2 = \frac{35}{12}$, d'où $\sigma \approx 1{,}7078$. Pour $n = 10\,000$ simulations de la moyenne, l'écart type de $M_n$ vaut $\frac{1{,}7078}{100} \approx 0{,}0171$ : l'estimation est typiquement précise à deux centièmes près environ. Autre illustration : $\int_0^1 e^x\,dx = e - 1 \approx 1{,}7183 = \mathbb{E}(e^U)$ avec $U$ uniforme sur $[0\,;\,1]$ ; l'écart type de $e^U$ vaut environ $0{,}4920$, donc $n = 10\,000$ tirages donnent une erreur typique de $0{,}0049$.

**Comparaison des méthodes et choix des paramètres.** Les trois méthodes d'approximation étudiées ici (Euler, rectangles, Monte-Carlo) reposent sur un même principe : remplacer un objet continu (solution d'une équation différentielle, intégrale) par une somme finie calculable. Leur efficacité se compare par la vitesse de décroissance de l'erreur en fonction du nombre d'évaluations. Pour $f(x) = x^2$ sur $[0\,;\,1]$, atteindre une erreur inférieure à $10^{-4}$ demande environ $5\,000$ rectangles à gauche, puisque l'erreur y vaut $\frac{1}{2n} - \frac{1}{6n^2}$, mais seulement $29$ rectangles au milieu, car l'erreur y vaut $\frac{1}{12n^2}$ (pour $n = 29$, $\frac{1}{12 \times 29^2} \approx 9{,}9 \times 10^{-5}$). Pour la méthode de Monte-Carlo, l'erreur typique est $\frac{\sigma}{\sqrt{n}}$ : ramener l'erreur sous $0{,}01$ pour la moyenne d'un dé équilibré, avec une marge de $1{,}96\,\frac{\sigma}{\sqrt{n}}$, exige $n \ge \left(\frac{1{,}96 \times 1{,}7078}{0{,}01}\right)^2 \approx 1{,}12 \times 10^5$ lancers. L'avantage décisif de Monte-Carlo n'est donc pas la vitesse en petite dimension, mais sa simplicité et son coût indépendant de la dimension de l'espace ou de la complexité de la loi.

**Méthode pratique.** Face à un problème numérique :
1. identifier l'objet mathématique : zéro de fonction, solution de $y' = f(x, y)$, intégrale ou espérance ;
2. choisir la méthode adaptée aux données : valeur de $f$ seule, dérivée disponible, fonction monotone, variable aléatoire simulable ;
3. choisir les paramètres (pas $h$, nombre $n$ de rectangles ou de simulations) à partir de l'ordre de grandeur de l'erreur ;
4. mettre en œuvre l'algorithme avec des accumulateurs et le vérifier sur un cas test dont la valeur exacte est connue ;
5. contrôler la vraisemblance du résultat et, si possible, comparer deux valeurs du pas ou deux tailles d'échantillon.`,
  },
  "tle-algo-formulaire": {
    title: r`Formulaire — logique, algorithmique et méthodes numériques`,
    kind: "formulaire",
    body: r`**Règles de logique et de rédaction.** Négations : $\neg(P \text{ et } Q)$ équivaut à $(\neg P) \text{ ou } (\neg Q)$ ; $\neg(P \text{ ou } Q)$ équivaut à $(\neg P) \text{ et } (\neg Q)$ ; la négation de « pour tout $x \in E$, $P(x)$ » est « il existe $x \in E$ tel que $\neg P(x)$ » ; la négation de « il existe $x \in E$ tel que $P(x)$ » est « pour tout $x \in E$, $\neg P(x)$ ». Implication : $P \Rightarrow Q$ équivaut à $(\neg P) \text{ ou } Q$ ; sa contraposée $\neg Q \Rightarrow \neg P$ lui est équivalente, sa réciproque $Q \Rightarrow P$ ne l'est pas en général ; sa négation est $P \text{ et } \neg Q$. Équivalence : $P \Leftrightarrow Q$ signifie $(P \Rightarrow Q) \text{ et } (Q \Rightarrow P)$. Si $P \Rightarrow Q$, alors $P$ est une condition suffisante de $Q$ et $Q$ une condition nécessaire de $P$ ; si $P \Leftrightarrow Q$, $P$ est une condition nécessaire et suffisante de $Q$. L'ordre des quantificateurs compte : « pour tout $x$, il existe $y$ tel que $x < y$ » diffère de « il existe $y$ tel que pour tout $x$, $x < y$ ». Un contre-exemple réfute un énoncé universel. Formulations types : « Soit $x \in E$. Supposons $P(x)$ et montrons $Q(x)$. » ; « Raisonnons par contraposée. » ; « Raisonnons par l'absurde : supposons $P$ et $\neg Q$. » ; « Par disjonction de cas : soit $x \ge 0$, soit $x < 0$. »

**Structures de Python.** Types : int (entiers), float (flottants), bool (**True**, **False**), str (chaînes), list (listes). Opérations : +, -, produit, / (division flottante), // (quotient entier), % (reste), puissance ; pour $a \ge 0$ et $b > 0$, $a = b \times (a // b) + (a \% b)$ avec $0 \le a \% b < b$. Comparaisons : ==, !=, <, <=, >, >= ; opérateurs logiques : **and**, **or**, **not**. Affectation : nom = expression, évaluée à droite puis associée au nom de gauche ; l'instruction x = x + 1 remplace $x$ par $x + 1$. Condition : **if** condition, **elif** condition, **else**, avec un bloc indenté de quatre espaces et des cas rangés du plus exigeant au moins exigeant. Boucle bornée : **for** k **in** range(n) répète $n$ fois pour $k = 0, 1, \dots, n - 1$ ; range(a, b) va de $a$ à $b - 1$ ; range(a, b, p) va de $a$ à $b - 1$ par pas $p$. Boucle non bornée : **while** condition, testée avant chaque tour, doit posséder un argument de terminaison. Fonction : **def** nom(paramètres), corps indenté, **return** résultat ; les paramètres et les variables affectées dans le corps sont locaux ; sans **return**, la fonction renvoie **None**. Formulations types : « pour k allant de 0 à $n - 1$ », « tant que la condition est vraie », « renvoyer la valeur ».

**Exemple.** Pour $a = 17$ et $b = 5$ : 17 // 5 vaut 3, 17 % 5 vaut 2 et $17 = 5 \times 3 + 2$ ; 17 / 5 vaut 3.4, qui est un flottant. La boucle **for** k **in** range(1, 5) s'exécute pour $k = 1, 2, 3, 4$. Le test 0 <= x <= 1 est équivalent à $x \ge 0$ et $x \le 1$.

**Listes, tris et complexité.** Liste L de taille $n$ : indices de $0$ à $n - 1$, L[0] premier élément, L[-1] dernier, L[a:b] tranche des indices $a$ à $b - 1$ de longueur $b - a$, len(L) taille, L.append(x) ajout en fin, sum(L), max(L), min(L). Parcours par indice : **for** i **in** range(len(L)), qui permet de modifier L[i] ; parcours par élément : **for** x **in** L, qui lit sans modifier. Compréhension : [expression **for** x **in** séquence **if** condition] ; par exemple [x for x in L if x % 2 == 0]. Recherche linéaire : au plus $n$ comparaisons, complexité $O(n)$. Extremum : initialisation avec L[0], puis $n - 1$ comparaisons, complexité $O(n)$. Tri par sélection : pour $i$ de $0$ à $n - 2$, chercher le minimum de L[i..n-1] et l'échanger avec L[i] ; nombre de comparaisons $\frac{n(n-1)}{2}$, complexité $O(n^2)$ ; pour $n = 100$, $4\,950$ comparaisons. Complexité : $O(1)$ coût constant, $O(\log n)$ coût logarithmique, $O(n)$ coût linéaire, $O(n^2)$ coût quadratique ; le coût s'évalue dans le pire cas en fonction de la taille $n$. Formulations types : « dans le pire des cas », « l'invariant de boucle est vrai avant la boucle, conservé à chaque tour et donne le résultat à la sortie », « la complexité est quadratique ».

**Méthode pratique.** Pour rédiger une réponse d'algorithmique :
1. décrire les données (type, taille, préconditions) et la valeur renvoyée ;
2. présenter l'algorithme en étapes numérotées, en explicitant l'indentation des blocs ;
3. justifier la terminaison et l'invariant de boucle ;
4. donner la complexité dans le pire cas ;
5. vérifier l'algorithme sur un exemple de petite taille.

**Méthodes numériques et simulation.** Dichotomie : si $f$ est continue sur $[a\,;\,b]$ et $f(a)f(b) < 0$, le zéro $\alpha$ est encadré par $[a_n\,;\,b_n]$ de largeur $\frac{b - a}{2^n}$ ; critère d'arrêt $b - a \le \varepsilon$ ; nombre d'itérations $n \ge \log_2\left(\frac{b - a}{\varepsilon}\right)$. Newton : $x_{n+1} = x_n - \frac{f(x_n)}{f'(x_n)}$, valable si $f'(x_n) \ne 0$ ; convergence quadratique ($e_{n+1} \approx C\, e_n^2$) pour un zéro simple et $x_0$ proche de $\alpha$. Sécante : $x_{n+1} = x_n - f(x_n)\,\frac{x_n - x_{n-1}}{f(x_n) - f(x_{n-1})}$, deux valeurs initiales, ordre de convergence $\varphi = \frac{1 + \sqrt{5}}{2} \approx 1{,}618$. Euler : pour $y' = f(x, y)$ et $y(x_0) = y_0$, $x_k = x_0 + kh$ et $y_{k+1} = y_k + h\, f(x_k, y_k)$ ; erreur globale en $O(h)$. Rectangles : $h = \frac{b - a}{n}$ ; à gauche $h \sum_{k=0}^{n-1} f(a + kh)$, à droite $h \sum_{k=1}^{n} f(a + kh)$, au milieu $h \sum_{k=0}^{n-1} f\left(a + \left(k + \frac{1}{2}\right)h\right)$ ; erreur en $O\left(\frac{1}{n}\right)$ à gauche et à droite, en $O\left(\frac{1}{n^2}\right)$ au milieu. Monte-Carlo : $M_n = \frac{1}{n}\sum_{i=1}^n X_i$, $\mathbb{E}(M_n) = \mu$, $\operatorname{Var}(M_n) = \frac{\sigma^2}{n}$, erreur typique $\frac{\sigma}{\sqrt{n}}$. Estimation d'une probabilité : $F_n = \frac{N_n}{n}$, $\mathbb{E}(F_n) = p$, $\operatorname{Var}(F_n) = \frac{p(1 - p)}{n}$. Comparaison modèle-expérience : $z = \frac{F_n - p}{\sqrt{\frac{p(1 - p)}{n}}}$, observation compatible avec le modèle si $\lvert z \rvert \le 1{,}96$ (seuil approximatif de $95\,\%$). Formulations types : « à $\varepsilon$ près », « l'erreur est de l'ordre de $h$ », « la fréquence observée appartient à l'intervalle de fluctuation ».

**Pièges à éviter.** Confondre $\frac{b - a}{2^n}$ (largeur de l'intervalle de dichotomie) avec l'erreur commise, qui est au plus la moitié de cette largeur ; écrire $e_{n+1} \approx C e_n^2$ pour la sécante (l'exposant est $1{,}618$) ; oublier $f'(x_n) \ne 0$ dans Newton ; confondre erreur en $O(h)$ (Euler, rectangles gauche et droite) et en $O(h^2)$ (rectangles du milieu) ; diviser par $n - 1$ au lieu de $n$ pour la moyenne empirique ; oublier que le facteur $1{,}96$ suppose un échantillon assez grand ; tirer une conclusion définitive d'un seul échantillon.`,
  },
  "tle-algo-listes": {
    title: r`Listes en Python : parcours, indices et algorithmes`,
    kind: "cours",
    body: r`**Création, indices et parcours d'une liste.** Une liste Python est une séquence ordonnée et modifiable d'éléments, qui ne sont pas nécessairement du même type. On la crée par des crochets, comme [12, 7, 19, 4], par la fonction list, ou par list(range(5)), qui donne [0, 1, 2, 3, 4]. L'opérateur + concatène deux listes, et l'opérateur de répétition (une étoile) recopie une liste : par exemple $n$ copies de [0] forment une liste de $n$ zéros. La fonction len(L) renvoie le nombre $n$ d'éléments. Les indices vont de $0$ à $n - 1$ : L[0] désigne le premier élément, L[n - 1] le dernier, L[-1] le dernier et L[-2] l'avant-dernier. Un indice hors de l'intervalle $[-n\,;\,n-1]$ provoque une erreur (IndexError). La tranche L[a:b] renvoie une nouvelle liste formée des éléments d'indices $a, a + 1, \dots, b - 1$ : la borne de droite est exclue et len(L[a:b]) vaut $b - a$. Une liste est mutable : L[2] = 30 remplace le troisième élément et L.append(5) ajoute 5 en fin de liste. Deux parcours coexistent : par indice, avec **for** i **in** range(len(L)), qui permet de lire ou de modifier L[i] ; par élément, avec **for** x **in** L, qui donne les valeurs sans leur position et ne permet pas de modifier la liste en changeant x.

**Exemple.** Avec L = [12, 7, 19, 4], on a len(L) = 4, L[0] = 12, L[-1] = 4 et L[1:3] = [7, 19]. Le parcours par indice calcule la somme en initialisant S = 0 puis, pour i allant de 0 à 3, en ajoutant L[i] à S : on obtient $S = 42$ et la moyenne $42 / 4 = 10{,}5$. Le parcours par élément compte les éléments supérieurs ou égaux à 10 : un compteur c est initialisé à 0 et, pour chaque x de L, si $x \ge 10$ alors c augmente de 1 ; on trouve $c = 2$, car seuls 12 et 19 conviennent.

**Recherche d'un élément et extremum.** La recherche linéaire d'une valeur v dans une liste L parcourt les éléments dans l'ordre et renvoie l'indice du premier élément égal à v, ou la valeur conventionnelle -1 si v est absent. Dans le pire des cas (valeur absente ou placée en dernier), elle effectue $n$ comparaisons : son coût est proportionnel à la taille de la liste. L'opérateur **in**, dans l'expression v **in** L, effectue cette recherche et renvoie un booléen. Pour le maximum d'une liste non vide, on initialise une variable maxi avec le premier élément L[0], puis on parcourt les éléments à partir de l'indice 1 : si L[i] > maxi, maxi prend la valeur L[i]. L'initialisation avec L[0] est indispensable : partir de 0 donnerait un résultat faux pour une liste d'entiers tous négatifs. Avec une inégalité stricte, maxi est le maximum et l'indice mémorisé est celui de sa première occurrence ; avec une inégalité large, c'est la dernière occurrence. Le minimum s'obtient en renversant la comparaison. Sur une liste vide, maximum et minimum ne sont pas définis : la fonction doit renvoyer **None** ou signaler une erreur.

**Exemple.** Pour L = [17, 4, 23, 9, 23], la recherche de 9 teste 17, 4, 23, 9 et renvoie l'indice 3, tandis que la recherche de 8 teste les cinq éléments et renvoie -1. Le maximum vaut 23 : avec une inégalité stricte, l'indice retenu est 2 (première occurrence) ; le minimum vaut 4, à l'indice 1. Pour L = [-5, -2, -8], le maximum est -2 : en initialisant maxi à 0, on aurait renvoyé 0 à tort.

**Pièges à éviter.** Parcourir une liste avec **for** x **in** L puis affecter x = 0 en croyant modifier la liste (seul L[i] = 0 la modifie) ; écrire range(n + 1) au lieu de range(n) ; oublier le cas de la liste vide ; initialiser maxi avec 0 (faux si tous les éléments sont négatifs) ; confondre l'indice et la valeur ; croire que **in** est instantané alors qu'il parcourt la liste.

**Listes en compréhension.** Une liste en compréhension construit une liste à partir d'une autre séquence en une seule expression : on écrit entre crochets une expression, puis **for** suivi d'un nom de variable, puis **in** suivi de la séquence parcourue. Ainsi, [x + 1 for x in range(5)] vaut [1, 2, 3, 4, 5]. On peut ajouter un filtre en terminant par **if** condition : [x for x in L if x >= 10] ne garde que les éléments de L supérieurs ou égaux à 10. La variable de parcours est locale à la compréhension : elle n'écrase pas une variable de même nom déjà définie. Chaque compréhension équivaut à un algorithme d'accumulation : créer une liste vide, parcourir la séquence avec **for**, tester éventuellement la condition avec **if**, puis ajouter à la liste l'expression calculée avec append. Les fonctions sum, max et min s'appliquent directement à une liste ; la somme des carrés des entiers de 0 à 10 s'écrit sum([pow(x, 2) for x in range(11)]) et vaut $385$.

**Exemple.** Soit L = [3, 8, 5, 12, 7]. La compréhension [x for x in L if x % 2 == 0] donne [8, 12] ; celle des doubles s'écrit [x + x for x in L] et donne [6, 16, 10, 24, 14] ; la liste des longueurs des mots d'une liste de chaînes s'écrit [len(mot) for mot in mots]. Pour compter les éléments pairs de L, sum([1 for x in L if x % 2 == 0]) renvoie 2 : chaque élément retenu contribue pour 1.

**Méthode pratique.** Pour choisir entre une boucle et une compréhension :
1. si l'on construit une nouvelle liste à partir d'une séquence existante, préférer la compréhension, plus lisible et plus rapide ;
2. si l'on doit modifier la liste en place, utiliser une boucle par indice ;
3. si l'on ne garde qu'une partie des éléments, ajouter le filtre **if** plutôt qu'un test **if** dans le corps d'une boucle ;
4. si le résultat est une valeur unique (somme, compteur, extremum), utiliser une boucle avec accumulateur ou une fonction comme sum.

**Tri par sélection et complexité d'un algorithme.** Le tri par sélection range une liste en place. Pour i allant de 0 à $n - 2$, on cherche l'indice j du minimum de la sous-liste L[i], L[i + 1], ..., L[n - 1], puis on échange L[i] et L[j]. Après l'étape i, les éléments d'indices 0 à i sont les $i + 1$ plus petits de la liste, rangés dans l'ordre croissant : c'est l'invariant de boucle. À l'étape i, le minimum est trouvé avec $n - 1 - i$ comparaisons, donc le total vaut $(n-1) + (n-2) + \dots + 1 = \frac{n(n-1)}{2}$, indépendamment de la liste. La complexité d'un algorithme décrit l'ordre de grandeur du nombre d'opérations élémentaires en fonction de la taille $n$ des données, dans le pire des cas : on note $O(n)$ un coût au plus proportionnel à $n$, $O(n^2)$ un coût quadratique et $O(\log n)$ un coût logarithmique. Le tri par sélection est en $O(n^2)$, la recherche linéaire en $O(n)$, l'accès L[i] et l'ajout en fin de liste en $O(1)$.

**Exemple.** Tri par sélection de [5, 2, 9, 1]. Pour $i = 0$, le minimum de [5, 2, 9, 1] est 1, que l'on échange avec 5 : la liste devient [1, 2, 9, 5]. Pour $i = 1$, le minimum de [2, 9, 5] est 2, déjà en place. Pour $i = 2$, le minimum de [9, 5] est 5, que l'on échange avec 9 : la liste finale est [1, 2, 5, 9]. Il a fallu $3 + 2 + 1 = 6 = \frac{4 \times 3}{2}$ comparaisons. Pour $n = 100$, le tri par sélection effectue $4\,950$ comparaisons, contre un ordre de $700$ pour un algorithme en $O(n \log_2 n)$ comme le tri de Python.`,
  },
  "tle-algo-methodes-numeriques": {
    title: r`Méthodes numériques : dichotomie, Newton et sécante`,
    kind: "cours",
    body: r`**Recherche d'un zéro et méthode de dichotomie.** Résoudre l'équation $f(x) = 0$, c'est déterminer les zéros d'une fonction $f$. Lorsque $f$ est continue sur un intervalle $[a\,;\,b]$ et que $f(a)$ et $f(b)$ sont de signes contraires, donc $f(a) f(b) < 0$, le théorème des valeurs intermédiaires assure l'existence d'au moins un réel $\alpha$ dans $]a\,;\,b[$ tel que $f(\alpha) = 0$. Si de plus $f$ est strictement monotone sur $[a\,;\,b]$, ce zéro est unique. La méthode de dichotomie exploite ce résultat : on coupe l'intervalle en son milieu $m = \frac{a+b}{2}$ et l'on regarde le signe de $f(m)$. Si $f(a) f(m) \le 0$, le zéro se trouve dans $[a\,;\,m]$ et l'on remplace $b$ par $m$ ; sinon le zéro se trouve dans $[m\,;\,b]$ et l'on remplace $a$ par $m$. Chaque itération divise la largeur par 2 : après $n$ itérations, on dispose d'un encadrement $[a_n\,;\,b_n]$ de largeur $\frac{b - a}{2^n}$ contenant $\alpha$, et l'on obtient $\alpha$ à $\varepsilon$ près dès que $\frac{b - a}{2^n} \le \varepsilon$. L'algorithme répète, tant que $b - a > \varepsilon$, le calcul de $m = \frac{a+b}{2}$ puis le test sur $f(a)f(m)$ (bloc indenté dans la boucle **while**), et renvoie $\frac{a+b}{2}$.

**Exemple.** Soit $f(x) = x^3 + x - 1$ sur $[0\,;\,1]$. On a $f(0) = -1$ et $f(1) = 1$ ; comme $f$ est strictement croissante, l'équation admet un unique zéro $\alpha \approx 0{,}6823$. Première itération : $m = 0{,}5$ et $f(0{,}5) = 0{,}125 + 0{,}5 - 1 = -0{,}375 < 0$, donc le zéro est dans $[0{,}5\,;\,1]$. Deuxième itération : $m = 0{,}75$ et $f(0{,}75) = 0{,}171875 > 0$, donc le zéro est dans $[0{,}5\,;\,0{,}75]$. Troisième itération : $m = 0{,}625$ et $f(0{,}625) \approx -0{,}1309 < 0$, d'où $[0{,}625\,;\,0{,}75]$. Quatrième itération : $m = 0{,}6875$, $f(0{,}6875) \approx 0{,}0125 > 0$, d'où $[0{,}625\,;\,0{,}6875]$. La largeur est passée de $1$ à $2^{-4} = 0{,}0625$. Pour une précision $\varepsilon = 10^{-3}$, il faut $\frac{1}{2^n} \le 10^{-3}$, soit $2^n \ge 1\,000$, donc $n \ge 10$ itérations, car $2^{10} = 1\,024$.

**Méthode de Newton.** La méthode de Newton remplace localement la courbe de $f$ par sa tangente. Si $f$ est dérivable en $x_n$ et si $f'(x_n) \ne 0$, la tangente à la courbe au point d'abscisse $x_n$ a pour équation $y = f(x_n) + f'(x_n)(x - x_n)$. Son intersection avec l'axe des abscisses donne la nouvelle valeur :
$$x_{n+1} = x_n - \frac{f(x_n)}{f'(x_n)}.$$
Au voisinage d'un zéro $\alpha$ où $f'(\alpha) \ne 0$, la tangente coupe l'axe très près de $\alpha$, et l'erreur est à peu près élevée au carré à chaque étape : $e_{n+1} \approx C e_n^2$. On dit que la convergence est quadratique lorsque le zéro est simple ($f(\alpha) = 0$ et $f'(\alpha) \ne 0$) et que $x_0$ est choisi assez proche de $\alpha$. La méthode n'a besoin que d'une valeur initiale, mais elle exige le calcul de $f'$ et sa mise en œuvre peut échouer : si $f'(x_n)$ est nul ou très petit, le quotient devient très grand ; si $x_0$ est mal choisi, la suite peut osciller ou diverger.

**Exemple.** Pour approcher $\sqrt{2}$, zéro de $f(x) = x^2 - 2$ avec $f'(x) = 2x$, la formule devient $x_{n+1} = \frac{x_n^2 + 2}{2x_n} = \frac{1}{2}\left(x_n + \frac{2}{x_n}\right)$. En partant de $x_0 = 1$ : $x_1 = 1{,}5$, $x_2 = \frac{17}{12} \approx 1{,}4166667$, $x_3 = \frac{577}{408} \approx 1{,}4142157$, $x_4 \approx 1{,}4142135624$. Les erreurs $\lvert x_n - \sqrt{2} \rvert$ valent $8{,}58 \times 10^{-2}$, $2{,}45 \times 10^{-3}$, $2{,}12 \times 10^{-6}$, puis $1{,}59 \times 10^{-12}$ : elles sont à peu près élevées au carré ($e_{n+1} \approx 0{,}354\, e_n^2$), et quatre itérations suffisent pour dépasser dix décimales exactes.

**Pièges à éviter.** Appliquer la formule avec $x_0$ trop loin du zéro : pour $f(x) = x^3 - 2x + 2$ et $x_0 = 0$, on obtient $x_1 = 1$, puis $x_2 = 0$, et la suite oscille indéfiniment entre 0 et 1 ; oublier de vérifier que $f'(x_n) \ne 0$ ; confondre la formule de Newton avec $x_{n+1} = x_n - \frac{f(x_n)}{f'(x_0)}$ (la dérivée s'évalue en $x_n$, pas en $x_0$) ; croire que la convergence quadratique est toujours garantie.

**Méthode de la sécante.** Lorsque la dérivée $f'$ est coûteuse à calculer ou inconnue, la méthode de la sécante remplace la tangente par la droite passant par les deux points de la courbe d'abscisses $x_{n-1}$ et $x_n$. Cette sécante a pour pente $\frac{f(x_n) - f(x_{n-1})}{x_n - x_{n-1}}$ ; son intersection avec l'axe des abscisses fournit :
$$x_{n+1} = x_n - f(x_n)\, \frac{x_n - x_{n-1}}{f(x_n) - f(x_{n-1})}.$$
La méthode a besoin de deux valeurs initiales distinctes $x_0$ et $x_1$, et le dénominateur ne doit pas s'annuler. Contrairement à Newton, elle n'utilise aucune dérivée : chaque itération ne demande qu'une seule nouvelle évaluation de $f$, contre deux pour Newton (la fonction et sa dérivée). En contrepartie, sa convergence est moins rapide : elle est d'ordre $\varphi = \frac{1 + \sqrt{5}}{2} \approx 1{,}618$ (nombre d'or) pour un zéro simple, ce qui signifie que $e_{n+1} \approx C\, e_n^{1{,}618}$. La méthode de la sécante se ramène à celle de Newton en remplaçant $f'(x_n)$ par le taux d'accroissement de $f$ entre $x_{n-1}$ et $x_n$.

**Exemple.** Pour $f(x) = x^2 - 2$ avec $x_0 = 1$ et $x_1 = 2$, on obtient $x_2 = 2 - 2 \times \frac{2 - 1}{2 - (-1)} = 2 - \frac{2}{3} = \frac{4}{3} \approx 1{,}333333$, puis $x_3 = \frac{4}{3} - \left(-\frac{2}{9}\right) \times \frac{4/3 - 2}{-2/9 - 2} = \frac{7}{5} = 1{,}4$, puis $x_4 \approx 1{,}4146341$ et $x_5 \approx 1{,}4142114$. Les erreurs $\lvert x_n - \sqrt{2} \rvert$ pour $n = 2, 3, 4, 5$ valent environ $8{,}09 \times 10^{-2}$, $1{,}42 \times 10^{-2}$, $4{,}21 \times 10^{-4}$ et $2{,}12 \times 10^{-6}$. Le rapport $e_{n+1} / e_n^{1{,}618}$ reste compris entre $0{,}4$ et $0{,}9$, et $x_5$ atteint la précision que Newton obtenait déjà à l'étape $x_3$ : la sécante converge plus lentement, mais sans dérivée.

**Précision, critères d'arrêt et comparaison des méthodes.** Dire qu'un algorithme calcule $\alpha$ à $\varepsilon$ près signifie que l'approximation $x$ fournie vérifie $\lvert x - \alpha \rvert \le \varepsilon$. Comme $\alpha$ est inconnu, l'algorithme doit fournir un certificat d'erreur. La dichotomie en fournit un naturellement : tant que $b - a > \varepsilon$, on continue, et l'on sait alors que $\lvert \frac{a+b}{2} - \alpha \rvert \le \frac{b - a}{2}$. Pour une suite $(x_n)$ comme celles de Newton ou de la sécante, on arrête l'itération lorsque $\lvert x_{n+1} - x_n \rvert \le \varepsilon$ : ce critère est fiable lorsque la convergence est rapide, car $x_{n+1}$ est alors très proche de $\alpha$. Le critère $\lvert f(x_n) \rvert \le \varepsilon$ est plus délicat : si $\lvert f' \rvert \ge m > 0$ sur l'intervalle, l'inégalité des accroissements finis donne $\lvert x_n - \alpha \rvert \le \frac{\lvert f(x_n) \rvert}{m}$, mais un $f(x_n)$ très petit ne garantit pas que $x_n$ soit proche de $\alpha$ lorsque la courbe est presque horizontale au voisinage du zéro. Enfin, les calculs en flottants sont arrondis (précision machine de l'ordre de $10^{-16}$) : au-delà, itérer ne fait plus progresser la précision. Sur un intervalle de largeur $1$, atteindre $10^{-6}$ demande $20$ itérations de dichotomie, contre $4$ itérations de Newton depuis $x_0 = 1$ pour $\sqrt{2}$.

**Méthode pratique.** Pour choisir une méthode de résolution de $f(x) = 0$ :
1. vérifier les hypothèses : continuité et changement de signe (dichotomie), dérivabilité et zéro simple (Newton), deux valeurs distinctes et dénominateur non nul (sécante) ;
2. pour un encadrement certifié sans dérivée, choisir la dichotomie et prendre le plus petit $n$ tel que $2^n \ge \frac{b - a}{\varepsilon}$ ;
3. si $f'$ est facile à obtenir et $x_0$ proche du zéro, préférer Newton, plus rapide ;
4. sinon utiliser la sécante, avec deux valeurs bien choisies ;
5. arrêter l'algorithme avec un critère explicite (largeur, écart entre deux itérés, nombre maximal d'itérations) et contrôler le résultat en calculant $f(x)$.`,
  },
  "tle-algo-modelisation": {
    title: r`Modélisation et simulation d'un phénomène aléatoire`,
    kind: "cours",
    body: r`**Modéliser une expérience aléatoire.** Modéliser une expérience aléatoire, c'est choisir un univers $\Omega$ (l'ensemble des issues possibles) et une loi de probabilité $P$ sur $\Omega$, c'est-à-dire des nombres $p_\omega \ge 0$ de somme $1$ tels que $P(\{\omega\}) = p_\omega$. Le modèle traduit les hypothèses faites sur l'expérience réelle : équiprobabilité des dés supposés bien équilibrés, indépendance des lancers, tirage avec ou sans remise. Une variable aléatoire $X$ associe un réel à chaque issue, et son espérance vaut
$$\mathbb{E}(X) = \sum_{x} x\, P(X = x).$$
Pour construire un modèle, on identifie d'abord les issues élémentaires équiprobables (par exemple les $36$ couples ordonnés obtenus avec deux dés), on décrit l'événement étudié comme un ensemble de ces issues, puis on calcule les probabilités comme des quotients d'effectifs. Un modèle n'est jamais « vrai » en soi : il est adapté ou non aux observations, ce que l'on teste en confrontant ses prédictions à des expériences répétées.

**Exemple.** On lance deux dés cubiques équilibrés et l'on note $S$ la somme des deux résultats. L'univers des couples $(i, j)$ avec $i, j \in \{1, \dots, 6\}$ comporte $36$ issues équiprobables. La somme vaut $7$ pour les $6$ couples $(1, 6)$, $(2, 5)$, $(3, 4)$, $(4, 3)$, $(5, 2)$ et $(6, 1)$, donc $P(S = 7) = \frac{6}{36} = \frac{1}{6}$. Un joueur gagne $5$ euros si $S = 7$ et perd $3$ euros sinon : son gain $G$ vérifie $\mathbb{E}(G) = 5 \times \frac{1}{6} - 3 \times \frac{5}{6} = -\frac{5}{3} \approx -1{,}67$ euro par partie. Ce jeu est très défavorable au joueur.

**Simuler un échantillon.** Simuler une expérience aléatoire, c'est produire des nombres qui se comportent comme des réalisations indépendantes du modèle choisi. En Python, le module random fournit des générateurs pseudo-aléatoires : la fonction random() renvoie un flottant de $[0\,;\,1[$, la fonction randint(a, b) renvoie un entier choisi uniformément parmi $a, a + 1, \dots, b$ (bornes incluses), et la fonction choice(L) choisit un élément de la liste L avec probabilité uniforme. Un générateur pseudo-aléatoire est un algorithme déterministe qui imite le hasard à partir d'une graine ; seed(s) fixe cette graine et rend les tirages reproductibles. Pour une loi non uniforme, on compare random() à des seuils cumulés : pour un dé donnant « six » avec probabilité $0{,}2$ et chaque autre face avec probabilité $0{,}16$, on tire un flottant $u$ et on le compare à $0{,}16$, $0{,}32$, $0{,}48$, $0{,}64$, $0{,}80$. Un échantillon de taille $n$ est une liste de $n$ réalisations indépendantes $X_1, \dots, X_n$ de même loi : l'algorithme initialise une liste vide, puis répète $n$ fois le tirage suivi d'un append.

**Exemple.** Pour simuler un dé cubique équilibré, on écrit randint(1, 6) ; pour la somme de deux dés, on additionne deux appels indépendants randint(1, 6) + randint(1, 6). Pour estimer $P(S = 7) = \frac{1}{6}$ par $N = 1\,000$ répétitions, on initialise un compteur c = 0, puis on répète $N$ fois : tirer deux dés, et si la somme vaut $7$, augmenter c de 1 ; la fréquence observée est c / N. Une graine bien choisie peut donner par exemple $c = 171$, soit une fréquence de $0{,}171$, proche de $\frac{1}{6} \approx 0{,}167$ ; une autre graine donnera un résultat légèrement différent.

**Pièges à éviter.** Croire que les nombres d'un générateur pseudo-aléatoire sont vraiment indépendants ou parfaitement uniformes ; oublier que randint(a, b) inclut $b$, contrairement à range(a, b) ; écrire randint(1, 6) + randint(1, 6) en réutilisant le même tirage sauvegardé dans une variable (les deux dés seraient identiques) ; oublier seed pour reproduire un calcul ; simuler un tirage sans remise en répétant randint sans retirer l'élément déjà choisi.

**Estimer une probabilité ou une espérance.** Un estimateur est une grandeur calculée à partir de l'échantillon pour approcher un paramètre inconnu du modèle. Pour une probabilité $p = P(A)$, on compte le nombre $N_n$ de réalisations de l'événement $A$ parmi $n$ répétitions indépendantes et l'on pose $F_n = \frac{N_n}{n}$ : la fréquence empirique est un estimateur sans biais de $p$, car $\mathbb{E}(F_n) = p$, et $\operatorname{Var}(F_n) = \frac{p(1 - p)}{n}$, donc son écart type vaut $\sqrt{\frac{p(1 - p)}{n}}$. Pour une espérance $\mu = \mathbb{E}(X)$, la moyenne empirique $M_n = \frac{1}{n}\sum_{i=1}^n X_i$ est un estimateur sans biais de $\mu$, de variance $\frac{\sigma^2}{n}$. Dans les deux cas, la loi des grands nombres affirme que l'estimateur converge vers le paramètre quand $n$ tend vers $+\infty$, et l'erreur typique diminue comme $\frac{1}{\sqrt{n}}$. Quand $n$ est assez grand ($n \ge 30$, $np \ge 5$ et $n(1 - p) \ge 5$), l'intervalle de fluctuation asymptotique au seuil de $95\,\%$ de la fréquence est
$$\left[p - 1{,}96\sqrt{\frac{p(1 - p)}{n}}\,;\ p + 1{,}96\sqrt{\frac{p(1 - p)}{n}}\right].$$
Dire que $F_n$ appartient à cet intervalle avec une probabilité d'environ $95\,\%$ revient à dire que $p$ appartient à l'intervalle de centre $F_n$ et de même rayon, avec la même probabilité.

**Exemple.** Pour un dé équilibré, la probabilité d'obtenir un six vaut $p = \frac{1}{6}$. Avec $n = 1\,000$ lancers, l'écart type de $F_n$ vaut $\sqrt{\frac{(1/6)(5/6)}{1\,000}} \approx 0{,}0118$, d'où une marge de fluctuation $1{,}96 \times 0{,}0118 \approx 0{,}0231$ et un intervalle de fluctuation d'environ $[0{,}1436\,;\,0{,}1898]$. Une fréquence observée de $0{,}171$ correspond à $z = \frac{0{,}171 - 1/6}{0{,}0118} \approx 0{,}37$ écart type : elle est parfaitement compatible avec le modèle. Pour la moyenne d'un dé, $\mu = 3{,}5$ et $\sigma \approx 1{,}7078$ donnent pour $n = 1\,000$ une marge $1{,}96 \times \frac{1{,}7078}{\sqrt{1\,000}} \approx 0{,}106$, soit un intervalle d'environ $[3{,}394\,;\,3{,}606]$ autour de $3{,}5$.

**Comparer modèle et expérience.** Confronter un modèle à l'expérience, c'est mesurer l'écart entre une grandeur observée et la valeur prédite par le modèle, puis décider si cet écart est compatible avec les fluctuations d'échantillonnage. Pour une probabilité, on calcule l'écart réduit
$$z = \frac{F_n - p}{\sqrt{\frac{p(1 - p)}{n}}}.$$
Si le modèle est exact et si $n$ est assez grand, $z$ suit approximativement la loi normale centrée réduite : $\lvert z \rvert \le 1{,}96$ dans environ $95\,\%$ des échantillons. On conclut alors que l'observation est compatible avec le modèle ; si $\lvert z \rvert > 1{,}96$, l'observation est rare sous le modèle, ce qui le remet en cause ou révèle une erreur de simulation. Un écart significatif sur un seul échantillon n'est pas une preuve définitive : dans $5\,\%$ des cas environ, un modèle correct produit tout de même $\lvert z \rvert > 1{,}96$. Il faut donc répéter l'expérience, augmenter $n$ (la marge d'erreur diminue comme $\frac{1}{\sqrt{n}}$) et vérifier la qualité du générateur avant de rejeter le modèle.

**Exemple.** Avec $n = 1\,000$ lancers d'un dé, $p = \frac{1}{6}$ et un écart type de $0{,}0118$ : une fréquence de $0{,}180$ donne $z \approx 1{,}13$, donc un écart non significatif, compatible avec le modèle ; une fréquence de $0{,}205$ donne $z \approx 3{,}25$, très supérieure à $1{,}96$, ce qui conduit à soupçonner un dé truqué ou un défaut du programme de simulation. Remarquons qu'augmenter $n$ resserre l'intervalle de fluctuation : avec $n = 4\,000$, la marge passe à environ $0{,}0115$ et un même écart de $0{,}038$ deviendrait très significatif.

**Méthode pratique.** Pour comparer un modèle et une expérience :
1. préciser le modèle : univers, loi, hypothèses d'indépendance et d'équiprobabilité ;
2. choisir la grandeur à comparer (fréquence ou moyenne) et calculer sa valeur théorique ;
3. simuler un échantillon de taille $n$ assez grande et calculer la grandeur observée ;
4. calculer l'écart réduit $z$ (ou situer la valeur observée par rapport à l'intervalle de fluctuation) ;
5. conclure prudemment : compatible si $\lvert z \rvert \le 1{,}96$, sinon vérifier le programme, augmenter $n$ et refaire l'expérience avant d'incriminer le modèle.`,
  },
  "tle-algo-python": {
    title: r`Algorithmique en Python : variables, conditions, boucles et fonctions`,
    kind: "cours",
    body: r`**Variables, types et affectation.** En Python, une variable est un nom associé à un objet stocké en mémoire. Les types usuels sont les entiers (int), les flottants (float), les booléens **True** et **False** (bool), les chaînes de caractères (str) et les listes (list). Le type n'est pas déclaré : il est celui de la valeur référencée, et la fonction type permet de le lire. L'affectation s'écrit nom = expression : la partie droite est d'abord entièrement évaluée, puis le résultat est associé au nom. Ainsi, x = 3 suivi de x = x + 1 donne successivement $x = 3$ puis $x = 4$ : la seconde instruction n'est pas une équation, elle remplace l'ancienne valeur par la nouvelle. Deux noms reliés par y = x désignent le même objet ; si cet objet est une liste, donc modifiable, toute modification faite par un nom est visible par l'autre. Les opérateurs sont +, -, l'étoile pour le produit, / pour la division (qui renvoie toujours un flottant), // pour le quotient entier, % pour le reste et la double étoile pour la puissance. Pour $a \ge 0$ et $b > 0$ :
$$a = b \times (a // b) + (a \% b), \qquad 0 \le a \% b < b.$$
Le signe = réalise une affectation, tandis que == teste l'égalité. Les flottants ayant une précision finie (environ 16 chiffres significatifs), on ne teste pas l'égalité de deux flottants : on compare leur écart à une tolérance.

**Exemple.** Pour échanger les valeurs de deux variables $a$ et $b$, on passe par une variable temporaire t : t = a, puis a = b, puis b = t. Partant de $a = 5$ et $b = 2$, on obtient $a = 2$ et $b = 5$. Par ailleurs, 17 // 5 vaut 3 et 17 % 5 vaut 2, car $17 = 5 \times 3 + 2$. Pour les entiers négatifs, Python arrondit vers le bas : -7 // 2 vaut -4 et -7 % 2 vaut 1, car $-7 = 2 \times (-4) + 1$ ; le reste a le signe du diviseur. Enfin, 17 / 5 vaut 3.4, qui est un flottant, et 0.1 + 0.2 donne 0.30000000000000004, différent de 0.3.

**Instruction conditionnelle et expressions booléennes.** Une instruction conditionnelle exécute un bloc d'instructions si une condition est vraie. Le mot-clé **if** introduit la condition ; **elif** (contracté de else if) ajoute un cas alternatif, testé seulement si les conditions précédentes sont fausses ; **else** traite le cas restant. En Python, c'est l'indentation (un décalage de quatre espaces) qui délimite le bloc, et non un mot de fermeture. Une condition est une expression booléenne : les comparaisons ==, !=, <, <=, >, >= renvoient **True** ou **False**, et les opérateurs **and**, **or**, **not** les combinent. On peut enchaîner les comparaisons : 0 <= x <= 1 équivaut à $0 \le x$ et $x \le 1$. L'ordre des branches est capital : dans un enchaînement **if** ... **elif** ... **else**, le premier cas vérifié est retenu définitivement et les suivants ne sont jamais examinés.

**Exemple.** On attribue une mention à partir de la moyenne $m$ : si $m \ge 16$, « Très bien » ; sinon si $m \ge 14$, « Bien » ; sinon si $m \ge 12$, « Assez bien » ; sinon si $m \ge 10$, « Admis » ; sinon « Refusé ». Le programme commence par **if** m >= 16, puis chaque **elif** teste la condition suivante. Pour $m = 15{,}2$, la première condition est fausse et la deuxième est vraie : la mention est « Bien ». Si l'on testait $m \ge 14$ en premier, un élève à $17$ serait classé « Bien » : les tests se rangent du plus exigeant au moins exigeant.

**Pièges à éviter.** Confondre = (affectation) et == (test d'égalité) ; oublier les deux-points en fin de ligne **if**, **elif**, **else**, **for**, **while** ou **def** ; mal indenter un bloc ; ordonner les conditions du moins au plus exigeant ; croire que **or** est exclusif (a **or** b est vrai dès que l'un au moins est vrai, même si les deux le sont) ; écrire while x < 10 avec un corps qui ne modifie jamais x.

**Boucles bornées et boucles non bornées.** Une boucle répète un bloc d'instructions. La boucle bornée **for** parcourt les valeurs fournies par range : range(n) engendre les entiers de $0$ à $n - 1$, range(a, b) ceux de $a$ à $b - 1$, et range(a, b, p) ceux de $a$ à $b - 1$ par pas de $p$. L'en-tête **for** k **in** range(n) exécute donc exactement $n$ fois le bloc indenté, pour $k = 0, 1, \dots, n - 1$ : le nombre d'itérations est connu avant d'entrer dans la boucle. La boucle non bornée **while** répète le bloc indenté tant que sa condition est vraie ; la condition est testée avant chaque tour, de sorte que le bloc peut n'être jamais exécuté. Pour qu'une boucle **while** s'arrête, il faut un argument de terminaison : par exemple, une quantité entière positive qui diminue strictement à chaque tour ne peut décroître qu'un nombre fini de fois. L'instruction **break** interrompt immédiatement la boucle englobante. Le schéma de l'accumulateur consiste à initialiser une variable (somme à 0, compteur à 0, produit à 1), à la mettre à jour à chaque tour, puis à l'utiliser après la boucle.

**Exemple.** Pour calculer $S = 1 + 2 + \dots + n$, on initialise S = 0 puis, dans une boucle **for** k **in** range(1, n + 1), on ajoute k à S : pour $n = 10$, on obtient $S = 55$, conforme à la formule $\frac{n(n+1)}{2}$. Avec une boucle non bornée, on cherche le plus petit entier $n$ tel que $2^n > 10^6$ : on part de n = 0 et p = 1, et tant que p <= 10^6, on augmente n de 1 et on remplace p par 2p. Comme $2^{19} = 524\,288$ et $2^{20} = 1\,048\,576$, la boucle s'arrête avec $n = 20$.

**Pièges à éviter.** Croire que range(n) engendre $0, 1, \dots, n$ (il s'arrête à $n - 1$) ; écrire range(1, n) pour sommer jusqu'à $n$ (il manque le terme $n$) ; oublier de mettre à jour l'accumulateur dans le corps de la boucle ; écrire une boucle **while** dont la condition reste toujours vraie (boucle infinie) ; utiliser **while** alors que le nombre d'itérations est connu.

**Fonctions, paramètres et portée des variables.** Une fonction regroupe des instructions réutilisables sous un nom. Elle se définit par le mot-clé **def**, suivi du nom de la fonction, des paramètres entre parenthèses et de deux-points ; son corps est indenté et contient l'instruction **return**, qui calcule la valeur renvoyée et arrête immédiatement la fonction. Les paramètres sont des variables locales : ils reçoivent les arguments fournis à l'appel. Une variable affectée dans le corps d'une fonction est locale et n'existe pas à l'extérieur ; une fonction peut lire une variable globale définie hors d'elle, mais on évite de la modifier. Un appel de fonction est une expression qui s'évalue en la valeur renvoyée ; une fonction sans **return** renvoie **None**. Pour un objet mutable comme une liste, le paramètre et l'argument désignent le même objet : une modification en place, par exemple avec append, est visible à l'extérieur même sans **return**. Pour un entier ou un flottant, en revanche, la fonction travaille sur une copie de la valeur.

**Exemple.** La fonction division_euclidienne(a, b), définie pour $a \ge 0$ et $b > 0$, exécute **return** (a // b, a % b) : elle renvoie le couple (quotient, reste), et l'appel division_euclidienne(17, 5) donne (3, 2). Si une fonction g commence par x = x + 1 puis **return** x, l'appel g(3) vaut 4 mais la variable x de l'appelant garde sa valeur : la variable x modifiée est locale. En revanche, une fonction qui reçoit une liste L et exécute L.append(0) modifie réellement la liste de l'appelant.

**Méthode pratique.** Pour écrire une fonction fiable :
1. choisir des noms explicites ;
2. préciser la spécification : entrées et préconditions, valeur renvoyée ;
3. identifier les cas limites (liste vide, division par zéro, valeur négative) et les traiter ;
4. rédiger le corps avec des variables locales, sans effet de bord inutile ;
5. tester la fonction sur des appels connus, y compris aux bornes.`,
  },
  "tle-binomiale-approf-problemes": {
    title: r`Approfondissement — démonstrations et problèmes sur la loi binomiale`,
    kind: "approfondissement",
    body: r`**D'où vient la formule de la loi binomiale.** Soit $X$ le nombre de succès dans un schéma de Bernoulli de paramètres $n$ et $p$. Une issue élémentaire de l'expérience est une suite de $n$ lettres $S$ ou $E$ (succès ou échec). L'événement $(X=k)$ est la réunion des issues comportant exactement $k$ lettres $S$ et $n-k$ lettres $E$. Ces issues sont deux à deux incompatibles. Par indépendance des épreuves, une issue fixée contenant $k$ succès a pour probabilité $p^k(1-p)^{n-k}$. Il reste à compter les issues : choisir les $k$ rangs occupés par les succès parmi les $n$ rangs, soit $\binom{n}{k}$ possibilités. Ainsi
$$P(X=k)=\binom{n}{k}p^k(1-p)^{n-k}.$$
Le contrôle est immédiat par la formule du binôme : $\sum_{k=0}^{n}P(X=k)=(p+1-p)^n=1$.

**Exemple.** Pour $n=3$, les issues sont $EEE$, $SEE$, $ESE$, $EES$, $SSE$, $SES$, $ESS$, $SSS$. L'événement $(X=1)$ réunit $SEE$, $ESE$, $EES$ : trois issues de même probabilité $p(1-p)^2$, et $\binom{3}{1}=3$, d'où $P(X=1)=3p(1-p)^2$.

**Espérance et variance — deux démonstrations.** La première démonstration décompose $X$ en somme de variables de Bernoulli. Pour $i\in\{1,\dots,n\}$, soit $X_i$ égale à $1$ si la $i$-ième épreuve est un succès et à $0$ sinon. Alors $X=X_1+\cdots+X_n$. Chaque $X_i$ a pour espérance $p$ et, comme $X_i^2=X_i$, pour variance $E(X_i)-E(X_i)^2=p(1-p)$. Par linéarité de l'espérance, $E(X)=np$. Les variables $X_i$ étant indépendantes, leurs variances s'ajoutent : $V(X)=np(1-p)$.

La seconde démonstration est un calcul direct. En utilisant $k\binom{n}{k}=n\binom{n-1}{k-1}$ pour $k\ge1$ et en posant $q=1-p$ :
$$E(X)=\sum_{k=0}^{n}k\binom{n}{k}p^kq^{n-k}=np\sum_{k=1}^{n}\binom{n-1}{k-1}p^{k-1}q^{n-k}=np(p+q)^{n-1}=np.$$
Pour la variance, on calcule $E(X(X-1))$ de la même façon, grâce à $k(k-1)\binom{n}{k}=n(n-1)\binom{n-2}{k-2}$ : on obtient $E(X(X-1))=n(n-1)p^2$ pour $n\ge2$ (et $0$ pour $n=1$). Comme $X^2=X(X-1)+X$ et $E(X^2)=V(X)+E(X)^2$, il vient
$$V(X)=n(n-1)p^2+np-n^2p^2=np(1-p).$$

**Seuils et majorations de probabilités.** Deux questions reviennent : trouver le plus petit $n$ tel qu'une probabilité dépasse un seuil, et majorer une probabilité d'écart sans calculer toutes les valeurs de la loi.

Pour le seuil, on utilise la décroissance de $n\mapsto q^n$ lorsque $0<q<1$ et les logarithmes : $q^n\le\alpha$ équivaut à $n\ln q\le\ln\alpha$, soit $n\ge\frac{\ln\alpha}{\ln q}$ puisque $\ln q<0$.

Pour la majoration, on dispose de l'inégalité élémentaire suivante : si $Y\ge0$ et $a>0$, alors $P(Y\ge a)\le\frac{E(Y)}{a}$. En effet, $Y\ge a\mathbf{1}_{(Y\ge a)}$ et l'espérance conserve l'inégalité. Appliquée à $Y=(X-np)^2$ et $a=\delta^2$, elle donne, pour $X\sim\mathcal{B}(n\,;\,p)$ et tout $\delta>0$,
$$P(\lvert X-np\rvert\ge\delta)\le\frac{np(1-p)}{\delta^2}.$$
Pour la fréquence $F=\frac{X}{n}$, on obtient $P(\lvert F-p\rvert\ge\varepsilon)\le\frac{p(1-p)}{n\varepsilon^2}\le\frac{1}{4n\varepsilon^2}$, car $p(1-p)\le\frac{1}{4}$.

**Exemple.** Avec $\varepsilon=0{,}05$ et un seuil de $0{,}05$, la condition $\frac{1}{4n\varepsilon^2}\le0{,}05$ donne $n\ge\frac{1}{4\times0{,}05\times(0{,}05)^2}=2\,000$ : dès que $n\ge2\,000$, quelle que soit la valeur de $p$, on a $P(\lvert F-p\rvert\ge0{,}05)\le0{,}05$.

**Problème de synthèse — un contrôle qualité.** Un atelier fabrique des pièces avec un taux de défaut $p=0{,}05$ ; les défauts des pièces sont indépendants. On prélève $40$ pièces et on note $X$ le nombre de pièces défectueuses.

**Exemple.** Modélisation : chaque pièce prélevée donne lieu à une épreuve de Bernoulli (défectueuse avec la probabilité $0{,}05$, conforme avec la probabilité $0{,}95$) ; les $40$ épreuves sont identiques et indépendantes, donc $X\sim\mathcal{B}(40\,;\,0{,}05)$. On a $E(X)=40\times0{,}05=2$, $V(X)=40\times0{,}05\times0{,}95=1{,}9$ et $\sigma(X)\approx1{,}38$. La probabilité qu'aucune pièce ne soit défectueuse vaut $P(X=0)=(0{,}95)^{40}\approx0{,}1285$, donc $P(X\ge1)\approx0{,}8715$ et $P(X\le2)\approx0{,}6767$. La majoration donne $P(\lvert X-2\rvert\ge3)\le\frac{1{,}9}{9}\approx0{,}211$, alors que le calcul exact donne $P(\lvert X-2\rvert\ge3)=P(X\ge5)\approx0{,}0480$ : la majoration est valide mais grossière. Enfin, pour que la probabilité de détecter au moins un défaut dépasse $0{,}99$, il faut prélever $n$ pièces avec $1-(0{,}95)^n\ge0{,}99$, soit $n\ge\frac{\ln(0{,}01)}{\ln(0{,}95)}\approx89{,}8$, donc $n=90$ : en effet $1-(0{,}95)^{89}\approx0{,}9896$ et $1-(0{,}95)^{90}\approx0{,}9901$.

**Méthode pratique.** Pour un problème de synthèse sur la loi binomiale :
1. Modéliser et justifier le schéma de Bernoulli avant tout calcul.
2. Calculer les indicateurs demandés ($E(X)=np$, $V(X)=np(1-p)$) en gardant les valeurs exactes et n'arrondir qu'à la conclusion.
3. Pour un seuil, isoler la puissance $q^n$ puis utiliser les logarithmes en respectant le sens de l'inégalité, car $\ln q<0$.
4. Pour une majoration, vérifier les hypothèses de l'inégalité et comparer avec la valeur exacte lorsque celle-ci est calculable.

**Pièges à éviter.** Confondre une majoration avec une valeur exacte ; oublier que $n$ est entier et arrondir par défaut au lieu d'arrondir par excès ; appliquer la majoration sans l'hypothèse d'indépendance, sans laquelle $V(X)\ne np(1-p)$ ; croire qu'une majoration grossière est fausse ; modéliser par une loi binomiale un tirage sans remise.`,
  },
  "tle-binomiale-methodes": {
    title: r`Méthodes : reconnaître une loi binomiale et calculer ses probabilités`,
    kind: "cours",
    body: r`**Reconnaître et justifier un schéma de Bernoulli.** Avant tout calcul, il faut prouver que la variable $X$ suit une loi binomiale. On vérifie quatre points, que l'on rédige explicitement :
- **deux issues** : chaque épreuve élémentaire n'a que deux résultats possibles, appelés succès $S$ (de probabilité $p$) et échec $\overline{S}$ (de probabilité $1-p$) ;
- **répétition** : l'épreuve est répétée un nombre $n$ fixé à l'avance ;
- **identité** : la probabilité de succès $p$ reste la même à chaque épreuve ;
- **indépendance** : les épreuves sont indépendantes les unes des autres.

La variable aléatoire $X$ qui compte le nombre de succès suit alors la loi binomiale $\mathcal{B}(n\,;\,p)$, et
$$P(X=k)=\binom{n}{k}p^k(1-p)^{n-k}\quad\text{pour tout }k\in\{0,\dots,n\}.$$

**Exemple.** On lance six fois un dé équilibré et on appelle $X$ le nombre de fois où l'on obtient un $6$. Chaque lancer a deux issues ($6$ de probabilité $\frac{1}{6}$, « autre chose » de probabilité $\frac{5}{6}$), les six lancers sont identiques et indépendants : $X$ suit $\mathcal{B}\left(6\,;\,\frac{1}{6}\right)$.

**Remarque.** Une urne contient $5$ boules rouges et $3$ boules blanches ; on tire trois boules sans remise et on note le nombre de boules rouges. Si $R_i$ désigne l'événement « la $i$-ième boule tirée est rouge », alors $P(R_2\mid R_1)=\frac{4}{7}$ tandis que $P(R_2)=\frac{5}{8}$ : la probabilité de succès change d'une épreuve à l'autre. Le schéma de Bernoulli n'est pas respecté. Avec remise, en revanche, on obtiendrait bien la loi $\mathcal{B}\left(3\,;\,\frac{5}{8}\right)$.

**Calculer $P(X = k)$, $P(X \le k)$ et $P(X \ge a)$.** Pour $X\sim\mathcal{B}(n\,;\,p)$ et $q=1-p$ :
$$P(X=k)=\binom{n}{k}p^kq^{n-k},\qquad P(X\le k)=\sum_{j=0}^{k}\binom{n}{j}p^jq^{n-j},\qquad P(X\ge a)=1-\sum_{j=0}^{a-1}\binom{n}{j}p^jq^{n-j}.$$
La troisième formule est le passage au complément de l'événement contraire $(X<a)=(X\le a-1)$ : c'est le calcul le plus économique dès que $a$ est petit. Plus généralement, $P(a\le X\le b)=P(X\le b)-P(X\le a-1)$.

**Exemple.** Soit $X\sim\mathcal{B}(5\,;\,0{,}3)$, de sorte que $q=1-p=0{,}7$. Alors
$$P(X=2)=\binom{5}{2}(0{,}3)^2(0{,}7)^3=10\times0{,}09\times0{,}343=0{,}3087.$$
De même, $P(X=0)=(0{,}7)^5=0{,}16807$, donc $P(X\ge1)=1-0{,}16807=0{,}83193$. Enfin
$$P(X\le1)=P(X=0)+P(X=1)=0{,}16807+5\times0{,}3\times0{,}7^4=0{,}16807+0{,}36015=0{,}52822,$$
et $P(X\ge3)=1-P(X\le2)=1-0{,}52822-0{,}3087=0{,}16308$. On vérifie que les six probabilités $P(X=0),\dots,P(X=5)$ ont pour somme $1$.

**Exploiter l'espérance et la variance.** Si $X\sim\mathcal{B}(n\,;\,p)$, alors
$$E(X)=np,\qquad V(X)=np(1-p),\qquad \sigma(X)=\sqrt{np(1-p)}.$$
L'espérance est le nombre moyen de succès sur un grand nombre de répétitions ; l'écart type mesure la dispersion autour de cette moyenne. L'égalité $p(1-p)=\frac{1}{4}-\left(p-\frac{1}{2}\right)^2$ montre que, pour $n$ fixé, la variance est maximale lorsque $p=\frac{1}{2}$. Pour une variable de la forme $Y=aX+b$, on applique $E(aX+b)=aE(X)+b$ et $V(aX+b)=a^2V(X)$.

**Exemple.** Une usine produit des pièces avec un taux de défaut de $2\,\%$, de façon indépendante. Sur un lot de $500$ pièces, le nombre $X$ de pièces défectueuses suit $\mathcal{B}(500\,;\,0{,}02)$, donc $E(X)=500\times0{,}02=10$ et $V(X)=500\times0{,}02\times0{,}98=9{,}8$, d'où $\sigma(X)=\sqrt{9{,}8}\approx3{,}13$. En moyenne, un lot contient $10$ pièces défectueuses, avec une dispersion typique de l'ordre de $3$ pièces.

**Exemple.** Un joueur paie $5$ euros pour lancer $10$ fois une pièce truquée donnant « face » avec la probabilité $0{,}6$ ; il reçoit $1$ euro par face obtenue. Son gain algébrique est $G=Y-5$ où $Y\sim\mathcal{B}(10\,;\,0{,}6)$. Alors $E(Y)=6$, $V(Y)=10\times0{,}6\times0{,}4=2{,}4$, donc $E(G)=6-5=1$ et $V(G)=V(Y)=2{,}4$ : le jeu est favorable au joueur, avec un gain moyen de $1$ euro par partie.

**Mener une résolution complète.** Un exercice de loi binomiale se rédige en quatre temps : on nomme la variable aléatoire et on justifie le modèle par les quatre points du schéma de Bernoulli, on énonce la loi obtenue, on calcule la probabilité demandée en valeur exacte puis approchée, et on conclut par une phrase en français. Pour les événements du type « au moins un », on passe systématiquement par le complément.

**Exemple.** Combien de fois faut-il lancer un dé équilibré pour que la probabilité d'obtenir au moins un $6$ atteigne $0{,}99$ ? Si $X_n$ désigne le nombre de $6$ obtenus en $n$ lancers, $X_n\sim\mathcal{B}\left(n\,;\,\frac{1}{6}\right)$ et
$$P(X_n\ge1)=1-P(X_n=0)=1-\left(\frac{5}{6}\right)^n.$$
La condition $P(X_n\ge1)\ge0{,}99$ équivaut à $\left(\frac{5}{6}\right)^n\le0{,}01$. Comme $\frac{5}{6}<1$, la suite $n\mapsto\left(\frac{5}{6}\right)^n$ est décroissante, et
$$n\ge\frac{\ln(0{,}01)}{\ln(5/6)}\approx25{,}26,$$
donc le plus petit entier convenable est $n=26$. Vérification : $\left(\frac{5}{6}\right)^{25}\approx0{,}0105>0{,}01$ et $\left(\frac{5}{6}\right)^{26}\approx0{,}0087\le0{,}01$.

**Méthode pratique.** Reconnaître une loi binomiale et calculer ses probabilités :
1. Identifier l'épreuve élémentaire à deux issues, préciser le succès et sa probabilité $p$.
2. Compter le nombre $n$ d'épreuves répétées et vérifier l'identité et l'indépendance (tirage avec remise, appareils distincts, lancers successifs).
3. Nommer $X$ le nombre de succès et écrire $X\sim\mathcal{B}(n\,;\,p)$.
4. Traduire la question en événement sur $X$, passer au complément pour « au moins un », calculer puis conclure par une phrase.

**Pièges à éviter.** Modéliser par une loi binomiale un tirage sans remise ; oublier de justifier l'indépendance ; confondre $P(X\ge a)$ et $1-P(X\le a)$ (il faut $1-P(X\le a-1)$) ; écrire $E(X)=p$ au lieu de $np$ ; oublier l'écart type $\sigma(X)=\sqrt{np(1-p)}$ et donner $np(1-p)$ comme écart type.`,
  },
  "tle-combinatoire-methodes": {
    title: r`Méthodes : choisir le bon modèle de dénombrement`,
    kind: "cours",
    body: r`**Quatre modèles de choix.** Un dénombrement commence par deux décisions : un résultat est-il une **liste ordonnée** ou un **ensemble non ordonné**, et peut-on choisir plusieurs fois le même élément ? En notant $n$ la taille du réservoir et $k$ le nombre d'éléments choisis, on obtient quatre modèles :
- **ordre et répétitions autorisées** : $k$-listes d'un ensemble à $n$ éléments, au nombre de $n^k$ ;
- **ordre sans répétition** : arrangements de $k$ éléments parmi $n$, au nombre de $n(n-1)\cdots(n-k+1)=\frac{n!}{(n-k)!}$ ;
- **ni ordre ni répétition** : combinaisons de $k$ éléments parmi $n$, au nombre de $\binom{n}{k}=\frac{n(n-1)\cdots(n-k+1)}{k!}$ ;
- **répétitions sans ordre** : combinaisons avec répétition, au nombre de $\binom{n+k-1}{k}$ (formule hors programme, utile en approfondissement).

Le mot « tirage » ne suffit pas à choisir le modèle : tout dépend du protocole. Tirer $3$ boules parmi $10$ numérotées donne $10^3=1\,000$ résultats si l'on remet la boule et que l'ordre compte, $10\times9\times8=720$ si l'on ne remet pas et que l'ordre compte, et $\binom{10}{3}=120$ si l'on ne remet pas et que l'ordre est ignoré.

**Exemple.** Une main de $5$ cartes tirées d'un jeu de $32$ cartes est un ensemble non ordonné sans répétition : il y en a $\binom{32}{5}=201\,376$. Un podium de $3$ coureurs parmi $10$ est une liste ordonnée sans répétition : $10\times9\times8=720$ podiums possibles. Un code de $4$ chiffres choisis dans $\{0,\dots,9\}$ est une liste ordonnée avec répétition : $10^4$ codes. Enfin, choisir $3$ boules de glace parmi $8$ parfums, avec répétitions possibles et sans ordre, revient à placer $3$ étoiles et $7$ barres de séparation, soit $\binom{10}{3}=120$ choix.

**Arbres et principes additif et multiplicatif.** Un **arbre des choix** représente une expérience en étapes : chaque étage correspond à une étape et chaque branche à une issue. Si un arbre a $m$ branches au premier niveau et $n$ branches sous chacune d'elles, il a $mn$ feuilles : c'est le **principe multiplicatif**. Plus généralement, un choix en $k$ étapes successives, avec $n_i$ possibilités à l'étape $i$ pour chaque chemin déjà formé, donne $n_1n_2\cdots n_k$ issues. Le **principe additif** s'applique lorsqu'une situation se partage en plusieurs **cas disjoints** : le nombre total de possibilités est la somme des nombres de possibilités de chaque cas.

**Exemple.** Un restaurant propose $3$ entrées, $4$ plats et $2$ desserts : un menu complet se compose en $3\times4\times2=24$ façons. Pour compter les chemins d'un quadrillage allant de $(0,0)$ à $(3,2)$ en ne se déplaçant que vers la droite ou vers le haut, on remarque qu'un trajet est un mot de $5$ déplacements contenant $3$ pas vers la droite et $2$ pas vers le haut : il y a donc $\binom{5}{2}=10$ trajets. Le principe additif retrouve ce résultat en séparant selon le premier pas : $\binom{4}{2}=6$ trajets commencent vers la droite, $\binom{4}{1}=4$ commencent vers le haut, et $6+4=10$.

**Remarque.** Compter les parties d'un ensemble à $n$ éléments illustre les deux principes : pour chaque élément, on choisit de le prendre ou de l'exclure ($2$ possibilités), d'où $2^n$ parties par le principe multiplicatif ; en classant par cardinal, on obtient $\sum_{k=0}^{n}\binom{n}{k}=2^n$.

**Combinaisons, complément et changement de point de vue.** Choisir $k$ éléments parmi $n$ revient à choisir ceux que l'on **écarte** : d'où la symétrie $\binom{n}{k}=\binom{n}{n-k}$. Ce changement de point de vue simplifie les calculs lorsque $k$ est proche de $n$ : $\binom{100}{98}=\binom{100}{2}=\frac{100\times99}{2}=4\,950$. Il devient une méthode à part entière pour les contraintes du type « au moins » ou « au plus » : il est souvent plus court de compter le complément que les cas favorables.

**Exemple.** Parmi $30$ élèves, dont deux délégués, on veut former une commission de $5$ élèves contenant au moins un délégué. Le complément est l'ensemble des commissions ne contenant aucun délégué, choisies parmi les $28$ autres élèves. Le nombre cherché vaut donc
$$\binom{30}{5}-\binom{28}{5}=142\,506-98\,280=44\,226.$$
On peut vérifier par l'autre méthode : exactement un délégué donne $\binom{2}{1}\binom{28}{4}=2\times20\,475=40\,950$ commissions, exactement deux délégués en donnent $\binom{2}{2}\binom{28}{3}=3\,276$, et $40\,950+3\,276=44\,226$.

**Remarque.** Les points de vue ordonné et non ordonné sont reliés par les factorielles : chaque combinaison de $k$ éléments engendre $k!$ arrangements distincts, donc $A_n^k=k!\binom{n}{k}$. Pour compter des objets non ordonnés, on peut donc compter des listes ordonnées puis **diviser par $k!$**, à condition que chaque objet soit bien compté exactement $k!$ fois.

**Construire un dénombrement en quatre questions.** Devant une situation de dénombrement, quatre questions successives conduisent presque toujours au bon modèle. Première question : **que compte-t-on** exactement (des sous-ensembles, des listes, des mots, des trajets, des répartitions) ? Deuxième question : **un même résultat peut-il être obtenu de plusieurs façons** par le procédé de comptage envisagé ? Troisième question : **les cas envisagés sont-ils disjoints** ? Quatrième question : **l'ordre et la répétition** jouent-ils un rôle ? Des réponses claires à ces quatre questions écartent l'essentiel des erreurs.

**Exemple.** On forme un mot de $4$ lettres à partir des $26$ lettres de l'alphabet, toutes distinctes, commençant par une voyelle et finissant par une consonne. On choisit la voyelle initiale ($6$ façons), la consonne finale ($20$ façons), puis les deux lettres centrales parmi les $24$ lettres restantes, dans l'ordre ($24$ puis $23$ façons). Le principe multiplicatif donne $6\times20\times24\times23=66\,240$ mots.

**Méthode pratique.** Pour dénombrer sans se tromper :
1. Reformuler l'énoncé en choix successifs ou en sous-ensembles, et nommer les étapes.
2. Décider pour chaque étape si l'ordre intervient et si un élément peut resservir.
3. Découper en cas disjoints (principe additif) ou en étapes indépendantes (principe multiplicatif) ; pour une contrainte « au moins », penser au complément.
4. Contrôler le résultat sur un cas plus petit ou par un second comptage.

**Pièges à éviter.** Ne pas confondre un tirage simultané (combinaisons) et un tirage successif avec remise (listes) ; vérifier que les étapes du principe multiplicatif portent bien sur des choix indépendants ; ne pas additionner deux cas qui se recoupent ; ne jamais mélanger dans une même somme des comptages ordonnés et non ordonnés.`,
  },
  "tle-combinatoire-pieges": {
    title: r`Erreurs fréquentes et pièges — dénombrement`,
    kind: "cours",
    body: r`**Listes, arrangements et combinaisons — trois compteurs différents.** Une même expérience change de modèle selon deux questions : l'ordre des éléments intervient-il dans le résultat, et un même élément peut-il être choisi plusieurs fois ? Avec $n$ éléments et $k$ places :
- les $k$-listes (ordre, répétitions autorisées) sont au nombre de $n^k$ ;
- les arrangements (ordre, sans répétition) sont au nombre de $A_n^k=n(n-1)\cdots(n-k+1)$ ;
- les combinaisons (ni ordre ni répétition) sont au nombre de $\binom{n}{k}=\frac{A_n^k}{k!}$.

La confusion la plus fréquente consiste à traiter un tirage **simultané** comme une suite de tirages ordonnés. Tirer $3$ boules parmi $10$ numérotées, sans remise, donne $10\times9\times8=720$ résultats si l'on note les boules dans leur ordre de sortie, mais seulement $\binom{10}{3}=120$ si l'on ne regarde que l'ensemble des boules obtenues : chaque ensemble a été compté $3!=6$ fois.

**Exemple.** Avec les $26$ lettres de l'alphabet, on forme des mots de $3$ lettres distinctes. Si l'ordre des lettres compte, il y a $26\times25\times24=15\,600$ mots. Si l'on ne s'intéresse qu'à l'ensemble des trois lettres utilisées, il y en a $\binom{26}{3}=2\,600$. Le quotient des deux nombres vaut bien $3!=6$.

**Remarque.** Le mot « tirage » est ambigu : un tirage simultané ou « dans une urne » est presque toujours non ordonné, un tirage avec remise est presque toujours ordonné. Le seul critère fiable est la description précise de ce que l'on considère comme des résultats distincts.

**Oublier le $k!$ ou compter les ordres qui n'existent pas.** Deux erreurs symétriques encadrent le facteur $k!$. La première consiste à compter des arrangements alors que l'objet est un ensemble : le résultat obtenu est alors $k!$ fois trop grand. La seconde consiste à diviser par $k!$ sans raison, alors que les objets sont distincts par leur ordre, ou à oublier que des éléments sont identiques.

**Exemple.** Le nombre d'anagrammes du mot BANANE (six lettres, dont deux A et deux N) ne vaut ni $6!=720$, ni autre chose sans justification. On permute les six lettres : $6!$ façons. Chaque anagramme est obtenue $2!$ fois en échangeant les deux A et $2!$ fois en échangeant les deux N, donc chaque anagramme est comptée $2!\times2!=4$ fois. Il y a ainsi $\frac{6!}{2!\times2!}=180$ anagrammes.

**Exemple.** Pour former un comité de $3$ personnes parmi $8$, le nombre de comités est $\binom{8}{3}=56$. Si l'on attribue à ces trois personnes trois rôles distincts (président, secrétaire, trésorier), chaque comité donne $3!=6$ répartitions et le nombre de bureaux est $56\times6=336=A_8^3$.

**Piège.** Diviser par $k!$ ne se justifie que si chaque objet non ordonné a été compté exactement $k!$ fois. Avec des éléments répétés, le nombre de permutations distinctes n'est plus $k!$ mais $\frac{k!}{m_1!m_2!\cdots}$, où $m_i$ désigne le nombre d'occurrences de chaque élément identique.

**Compter deux fois et partager en cas disjoints.** Le principe additif n'est valable que pour des cas **disjoints**. Lorsqu'une contrainte porte sur un groupe (« au moins une fille »), choisir d'abord l'élément imposé puis compléter le reste compte plusieurs fois le même objet.

**Exemple.** Un groupe compte $5$ filles et $4$ garçons ; on forme un comité de $3$ personnes contenant au moins une fille. Le raisonnement fautif « je choisis une fille ($5$ façons), puis $2$ personnes parmi les $8$ restantes ($\binom{8}{2}=28$ façons), soit $5\times28=140$ comités » dépasse le nombre total de comités $\binom{9}{3}=84$ : c'est impossible. L'erreur vient de ce qu'un comité avec deux filles est compté deux fois, et un comité avec trois filles trois fois. Le complément donne le bon résultat :
$$\binom{9}{3}-\binom{4}{3}=84-4=80.$$
Vérification directe : $5\times\binom{4}{2}=30$ comités avec une fille, $\binom{5}{2}\times4=40$ avec deux filles et $\binom{5}{3}=10$ avec trois filles, soit $30+40+10=80$.

**Remarque.** Le contrôle par le total est une arme contre le double comptage : un nombre de cas favorables ne peut jamais dépasser le nombre total d'objets à compter. Si c'est le cas, le procédé de comptage compte au moins deux fois certains objets.

**Traduire « au moins », « au plus » et les bornes.** Les expressions « au moins », « au plus », « exactement », « au moins deux » doivent être traduites en inégalités sur le nombre $k$ d'éléments choisis, puis en sommes de coefficients binomiaux. On utilise la convention $\binom{n}{k}=0$ pour $k<0$ ou $k>n$. Lorsque la condition porte sur un grand nombre de valeurs de $k$, on passe au complément.

**Exemple.** Combien de parties d'un ensemble à $10$ éléments possèdent au moins deux éléments ? Il y en a $2^{10}=1\,024$ en tout ; celles qui ont zéro ou un élément sont au nombre de $\binom{10}{0}+\binom{10}{1}=1+10=11$. La réponse est $1\,024-11=1\,013$.

**Exemple.** Dans un jeu de $52$ cartes, une main de $5$ cartes contient au moins un as si elle n'est pas prise parmi les $48$ cartes restantes :
$$\binom{52}{5}-\binom{48}{5}=2\,598\,960-1\,712\,304=886\,656.$$

**Erreur.** Additionner les nombres d'entiers divisibles par $2$ et par $3$ entre $1$ et $100$ sans retrancher les multiples communs : il faut écrire $50+33-16=67$, car les multiples de $6$ sont comptés deux fois.

**Méthode pratique.** Pour traiter « au moins » et « au plus » :
1. Traduire la phrase en condition sur $k$ ; « au moins un » devient $k\ge1$, « au plus deux » devient $k\le2$.
2. Si la condition est longue, passer au complément en niant soigneusement la phrase (le contraire de « au moins deux » est « au plus un »).
3. Écrire le cas favorable comme une réunion de cas disjoints indexés par $k$.
4. Contrôler que la somme des cas favorables et du complément redonne le total.

**Pièges à éviter.** Confondre $A_n^k$ et $\binom{n}{k}$ ; oublier de diviser par $k!$ ; compter deux fois un même objet en imposant d'abord un élément ; appliquer le principe additif à des cas qui se recoupent ; mal nier « au moins deux » ; multiplier des choix qui portent sur les mêmes éléments.`,
  },
  "tle-concentration-marche": {
    title: r`Marche aléatoire et concentration`,
    kind: "approfondissement",
    body: r`**Marche aléatoire simple et déplacement $S_n$.** Un mobile part de l'origine sur la droite graduée $\mathbb{Z}$. À chaque étape, il se déplace de $+1$ avec la probabilité $p\in\,]0\,;\,1[$ et de $-1$ avec la probabilité $q=1-p$, indépendamment des étapes précédentes. En notant $X_k$ le déplacement de la $k$-ième étape, la position après $n$ étapes est le déplacement total
$$S_0=0, \qquad S_n=X_1+X_2+\cdots+X_n=\sum_{k=1}^n X_k.$$
Chaque pas vérifie $P(X_k=1)=p$, $P(X_k=-1)=q$, donc $E(X_k)=p-q=2p-1$. Comme $X_k^2=1$ toujours, $V(X_k)=E(X_k^2)-E(X_k)^2=1-(2p-1)^2=4p(1-p)$. Les pas étant indépendants et de même loi,
$$E(S_n)=n(2p-1), \qquad V(S_n)=4np(1-p), \qquad \sigma(S_n)=2\sqrt{np(1-p)}.$$
Lorsque $p=\frac{1}{2}$, la marche est dite **symétrique** : $E(S_n)=0$ et $V(S_n)=n$. Enfin, si $N_n$ désigne le nombre de pas $+1$ parmi les $n$ premiers, alors $N_n\sim\mathcal{B}(n\,;\,p)$ et $S_n=2N_n-n$ : la position a la même parité que $n$ et reste comprise entre $-n$ et $n$.

**Exemple.** Pour la marche symétrique et $n=4$, les $2^4=16$ trajectoires sont équiprobables : $S_4$ vaut $-4$, $-2$, $0$, $2$, $4$ avec les probabilités respectives $\frac{1}{16}$, $\frac{4}{16}$, $\frac{6}{16}$, $\frac{4}{16}$, $\frac{1}{16}$. Plus généralement, la probabilité de revenir à l'origine après $2m$ étapes vaut $\binom{2m}{m}2^{-2m}$ : elle est égale à $\frac{63}{256}\approx 0{,}246$ pour $m=5$ et à environ $0{,}0796$ pour $m=50$.

**Position moyenne et concentration.** L'espérance $E(S_n)=n(2p-1)$ est la position moyenne au sens de l'espérance, tandis que
$$M_n=\frac{S_n}{n}=\frac{1}{n}\sum_{k=1}^n X_k$$
est la position moyenne par étape, ou vitesse moyenne du mobile. D'après les résultats sur les échantillons,
$$E(M_n)=2p-1, \qquad V(M_n)=\frac{4p(1-p)}{n}, \qquad \sigma(M_n)=2\sqrt{\frac{p(1-p)}{n}}.$$
L'inégalité de concentration donne, pour tout $\delta>0$,
$$P\left(\left\lvert \frac{S_n}{n}-(2p-1)\right\rvert\ge\delta\right)\le \frac{4p(1-p)}{n\delta^2}\le \frac{1}{n\delta^2},$$
car $4p(1-p)\le 1$. La vitesse moyenne se concentre donc autour de la dérive $2p-1$. Il faut distinguer cette concentration de l'évolution de la position $S_n$ : lorsque $p\ne\frac{1}{2}$, $E(S_n)=n(2p-1)$ croît linéairement, avec des fluctuations d'ordre $\sqrt{n}$ ; lorsque $p=\frac{1}{2}$, $S_n$ ne reste pas petit, son écart type $\sqrt{n}$ augmente, mais $S_n/n$ se concentre autour de $0$.

**Exemple.** Pour $p=0{,}6$ et $n=1\,000$, la dérive vaut $2p-1=0{,}2$ et $V(X_k)=4\times 0{,}6\times 0{,}4=0{,}96$. Pour $\delta=0{,}1$,
$$P\left(\left\lvert \frac{S_{1\,000}}{1\,000}-0{,}2\right\rvert\ge 0{,}1\right)\le \frac{0{,}96}{1\,000\times 0{,}01}=0{,}096.$$
La vitesse moyenne s'écarte donc de $0{,}2$ de moins de $0{,}1$ avec une probabilité au moins égale à $0{,}904$. Comme $S_{1\,000}=2N_{1\,000}-1\,000$, cet événement est $\lvert 2N_{1\,000}-1\,200\rvert<100$, soit $550<N_{1\,000}<650$.

**Loi faible des grands nombres et lecture probabiliste.** Le majorant précédent tend vers $0$ quand $n$ tend vers $+\infty$ : pour tout $\delta>0$,
$$\lim_{n\to+\infty}P\left(\left\lvert \frac{S_n}{n}-(2p-1)\right\rvert\ge\delta\right)=0.$$
C'est la loi faible des grands nombres appliquée à la moyenne des pas. Comme $S_n=2N_n-n$, on a $\frac{N_n}{n}=\frac{1}{2}+\frac{S_n}{2n}$, donc la fréquence des pas $+1$ converge elle aussi, en probabilité, vers $p$. Cette convergence est une affirmation sur des probabilités, pas sur chaque trajectoire : elle ne dit pas que $S_n$ tend vers $0$, ni que la marche symétrique reste près de l'origine. Elle exprime que la proportion de pas dans chaque direction se stabilise lorsque $n$ est grand, même si la position fluctue.

**Méthode pratique.** Pour étudier une marche aléatoire :
1. Identifier la loi d'un pas $X_k$, puis calculer $E(X_k)=2p-1$ et $V(X_k)=4p(1-p)$.
2. Écrire $S_n=\sum_{k=1}^n X_k$, puis $M_n=\frac{S_n}{n}$ ; calculer $E(M_n)$ et $V(M_n)$.
3. Pour majorer un écart de la vitesse moyenne, appliquer l'inégalité de concentration avec un seuil $\delta$ exprimé en pas par étape.
4. Pour majorer un écart de $S_n$, écrire $S_n=nM_n$ et remplacer $\delta$ par le seuil divisé par $n$ ; ne jamais oublier que $V(S_n)$ croît avec $n$.

**Pièges à éviter.** Confondre $S_n$ et $M_n=\frac{S_n}{n}$ : $V(S_n)=nV(X_1)$ augmente avec $n$, tandis que $V(M_n)=\frac{V(X_1)}{n}$ diminue. Croire que $E(S_n)=0$ implique que la marche reste près de l'origine : pour $p=\frac{1}{2}$, $S_n$ a un écart type $\sqrt{n}$ et s'en éloigne typiquement. Oublier le facteur $4$ dans $V(X_k)=4p(1-p)$, ou appliquer la concentration à $S_n$ sans diviser le seuil par $n$. Enfin, l'indépendance des pas est indispensable à l'additivité des variances.`,
  },
  "tle-concentration-moyenne": {
    title: r`Moyenne d'un échantillon et inégalité de concentration`,
    kind: "cours",
    body: r`**Échantillon et moyenne empirique.** Soit $X_1, \ldots, X_n$ des variables aléatoires indépendantes et de même loi, d'espérance $\mu$ et de variance $\sigma^2$ (avec $\sigma>0$). On dit que $(X_1, \ldots, X_n)$ est un **échantillon de taille $n$** de cette loi. La **moyenne d'échantillon** est la variable aléatoire
$$M_n = \frac{1}{n}\sum_{i=1}^n X_i = \frac{X_1 + \cdots + X_n}{n}.$$
La linéarité de l'espérance donne, sans utiliser l'indépendance,
$$E(M_n) = \frac{1}{n}\sum_{i=1}^n E(X_i) = \frac{1}{n} \times n\mu = \mu.$$
En revanche, l'additivité de la variance exige l'indépendance. Avec $V(aX)=a^2V(X)$ pour $a=\frac{1}{n}$, on obtient
$$V(M_n) = \frac{1}{n^2}\sum_{i=1}^n V(X_i) = \frac{1}{n^2} \times n\sigma^2 = \frac{\sigma^2}{n}, \qquad \sigma(M_n) = \frac{\sigma}{\sqrt{n}}.$$
Ainsi, $M_n$ est centrée sur $\mu$ et sa dispersion diminue comme $\frac{1}{\sqrt{n}}$ : pour diviser l'écart type par $2$, il faut multiplier la taille de l'échantillon par $4$. Si les $X_i$ suivent une loi de Bernoulli de paramètre $p$, alors $M_n$ est la fréquence empirique $F_n$, d'espérance $p$ et de variance $\frac{p(1-p)}{n}$.

**Exemple.** On lance $n=100$ fois un dé équilibré et l'on note $X_i$ le résultat du $i$-ième lancer. Alors $\mu=3{,}5$ et $\sigma^2=\frac{35}{12}\approx 2{,}917$. La moyenne $M_{100}$ vérifie $E(M_{100})=3{,}5$ et
$$V(M_{100})=\frac{35}{1200}\approx 0{,}0292, \qquad \sigma(M_{100})\approx 0{,}171.$$
La moyenne de $100$ lancers est donc typiquement bien plus proche de $3{,}5$ qu'un lancer isolé, dont l'écart type vaut $\sqrt{\frac{35}{12}}\approx 1{,}708$.

**Inégalité de concentration.** Sous les hypothèses précédentes, pour tout réel $\delta>0$,
$$P\big(\lvert M_n-\mu\rvert\ge \delta\big)\le \frac{\sigma^2}{n\delta^2}.$$
Cette inégalité s'obtient en appliquant l'inégalité de Bienaymé-Tchebychev à la variable $M_n$ :
$$P\big(\lvert M_n-E(M_n)\rvert\ge \delta\big)\le \frac{V(M_n)}{\delta^2}=\frac{\sigma^2}{n\delta^2}.$$
Elle ne suppose aucune hypothèse de loi normale : seule l'existence d'une variance finie est nécessaire. Pour $\delta$ fixé, le majorant tend vers $0$ quand $n$ tend vers $+\infty$, d'autant plus vite que $n\delta^2$ est grand. Doubler $\delta$ divise ainsi le majorant par $4$.

**Exemple.** Reprenons le dé équilibré ($\mu=3{,}5$, $\sigma^2=\frac{35}{12}$) avec $n=200$ et $\delta=0{,}5$. Alors
$$P\big(\lvert M_{200}-3{,}5\rvert\ge 0{,}5\big)\le \frac{35/12}{200\times 0{,}25}=\frac{35}{600}=\frac{7}{120}\approx 0{,}058.$$
La probabilité que la moyenne de $200$ lancers s'écarte d'au moins $0{,}5$ de $3{,}5$ est donc majorée par environ $5{,}8\,\%$.

**Loi faible des grands nombres et portée de la majoration.** Pour tout $\delta>0$ fixé, le membre de droite de l'inégalité de concentration tend vers $0$ lorsque $n\to+\infty$. On obtient ainsi la **loi faible des grands nombres** :
$$\lim_{n\to+\infty} P\big(\lvert M_n-\mu\rvert\ge \delta\big)=0.$$
On dit que $M_n$ converge en probabilité vers $\mu$. Cela ne signifie pas que $M_n$ est exactement égale à $\mu$, mais que la probabilité d'un écart supérieur à $\delta$ devient arbitrairement petite. De plus, le majorant $\frac{\sigma^2}{n\delta^2}$ est souvent très grossier : il fournit une garantie valable pour toute loi de variance $\sigma^2$, et non la valeur exacte de la probabilité.

**Exemple.** Pour une pièce truquée telle que $P(\text{face})=p=0{,}3$, la fréquence $F_{400}$ de « face » sur $400$ lancers vérifie $E(F_{400})=0{,}3$ et $V(F_{400})=\frac{0{,}21}{400}=0{,}000525$. Pour $\delta=0{,}05$,
$$P\big(\lvert F_{400}-0{,}3\rvert\ge 0{,}05\big)\le \frac{0{,}000525}{0{,}0025}=0{,}21.$$
La fréquence observée se trouve donc dans l'intervalle $]0{,}25\,;\,0{,}35[$ avec une probabilité au moins égale à $0{,}79$. Cette garantie théorique est bien plus prudente que le calcul exact par la loi binomiale, qui donnerait ici une probabilité très inférieure à $0{,}21$.

**Méthode pratique.** Pour appliquer l'inégalité de concentration :
1. Vérifier que les variables sont indépendantes, de même loi, et calculer $\mu$ et $\sigma^2$ pour une seule variable.
2. Écrire $M_n$, son espérance $\mu$ et sa variance $\frac{\sigma^2}{n}$.
3. Remplacer $\delta$ et $\sigma^2$ dans $P(\lvert M_n-\mu\rvert\ge \delta)\le \frac{\sigma^2}{n\delta^2}$, en gardant la même unité pour $\delta$ et pour les $X_i$.
4. Conclure par une majoration, jamais par une valeur exacte de la probabilité.

**Choisir la taille de l'échantillon.** Fixons une précision $\delta>0$ et un risque $\alpha\in\,]0\,;\,1[$. Pour garantir $P(\lvert M_n-\mu\rvert\ge \delta)\le \alpha$, il suffit que
$$\frac{\sigma^2}{n\delta^2}\le \alpha, \qquad \text{c'est-à-dire} \qquad n\ge \frac{\sigma^2}{\alpha\delta^2}.$$
Le plus petit entier $n$ vérifiant cette condition convient. Pour une proportion, on majore $\sigma^2=p(1-p)$ par $\frac{1}{4}$, ce qui donne la condition universelle $n\ge \frac{1}{4\alpha\delta^2}$, indépendante de $p$. Cette condition est suffisante mais pas nécessaire : l'inégalité de concentration peut exiger beaucoup plus d'observations que la loi exacte.

**Exemple.** Pour le dé équilibré, prenons $\delta=0{,}5$ et $\alpha=0{,}01$. Il suffit que
$$n\ge \frac{35/12}{0{,}01\times 0{,}25}=\frac{35}{0{,}03}\approx 1166{,}7,$$
donc $n=1\,167$ lancers garantissent $P(\lvert M_n-3{,}5\rvert\ge 0{,}5)\le 0{,}01$. Pour une proportion inconnue avec $\delta=0{,}02$ et $\alpha=0{,}05$, la majoration universelle donne $n\ge \frac{1}{4\times 0{,}05\times(0{,}02)^2}=12\,500$.

**Pièges à éviter.** Ne pas confondre $V(M_n)=\frac{\sigma^2}{n}$ avec l'écart type $\sigma(M_n)=\frac{\sigma}{\sqrt{n}}$, ni oublier le carré de $\delta$ au dénominateur. Ne pas écrire $V(M_n)=\frac{\sigma^2}{n^2}$ : la mise au carré du facteur $\frac{1}{n}$ donne déjà $\frac{1}{n^2}$ fois $n\sigma^2$. Ne pas utiliser l'additivité des variances sans indépendance : si $X_2=X_1$, alors $M_2=X_1$ et $V(M_2)=\sigma^2$. Enfin, une majoration n'est pas une valeur exacte et ne permet pas de conclure que $M_n$ est constante.`,
  },
  "tle-continuite-methodes": {
    title: r`Méthodes : continuité, TVI et encadrement d'une solution`,
    kind: "cours",
    body: r`**Justifier la continuité d'une fonction.** Une fonction $f$ est continue en $a$ lorsque $f$ est définie au voisinage de $a$ et $\lim_{x\to a} f(x) = f(a)$ ; elle est continue sur un intervalle $I$ lorsqu'elle est continue en chaque point de $I$. Les fonctions polynômes sont continues sur $\mathbb{R}$, les fractions rationnelles sur chaque intervalle où leur dénominateur ne s'annule pas, et les fonctions racine carrée, valeur absolue, cosinus et sinus sont continues sur leur domaine. La somme, le produit, le quotient (de dénominateur non nul) et la composée de fonctions continues sont continus ; la racine carrée d'une fonction continue et positive est continue. Si $f$ n'est pas définie en $a$ mais que $\lim_{x\to a} f(x) = \ell$ existe, on prolonge $f$ par continuité en posant $f(a) = \ell$. La fonction $\frac{\lvert x - 2 \rvert}{x - 2}$ n'est pas prolongeable en $2$ : sa limite à droite vaut $1$ et sa limite à gauche vaut $-1$.

**Exemple.** Soit $f(x) = \frac{\sqrt{x+3} - 2}{x - 1}$, définie sur $[-3, +\infty[ \setminus \{1\}$. La fonction est continue sur chacun des intervalles de son domaine comme quotient de fonctions continues dont le dénominateur ne s'annule pas. En $1$, l'indétermination se lève par l'expression conjuguée : pour $x \neq 1$, $\frac{\sqrt{x+3} - 2}{x - 1} = \frac{(x+3) - 4}{(x-1)(\sqrt{x+3} + 2)} = \frac{1}{\sqrt{x+3} + 2}$, qui tend vers $\frac{1}{4}$. En posant $f(1) = \frac{1}{4}$, on obtient un prolongement par continuité de $f$ à l'intervalle $[-3, +\infty[$ tout entier.

**Le théorème des valeurs intermédiaires et ses conditions.** Si $f$ est continue sur un intervalle fermé borné $[a, b]$ et si $k$ est un réel compris entre $f(a)$ et $f(b)$, alors il existe au moins un réel $c \in [a, b]$ tel que $f(c) = k$. En particulier, si $f(a)$ et $f(b)$ sont de signes contraires, l'équation $f(x) = 0$ admet au moins une solution dans $]a, b[$. Les deux hypothèses sont essentielles : la continuité sur tout le segment $[a, b]$ et l'appartenance de $k$ à l'intervalle des valeurs aux bornes. La fonction définie par $f(x) = x - 1$ pour $x \le 0$ et $f(x) = x + 1$ pour $x > 0$ vérifie $f(-1) = -2 < 0$ et $f(1) = 2 > 0$, mais n'est pas continue en $0$ et ne s'annule jamais sur $[-1, 1]$. De même, $x \mapsto \frac{1}{x}$ sur $[-1, 1]$ échappe au théorème car elle n'est pas définie en $0$.

**Exemple.** Soit $f(x) = x^3 + x - 1$. La fonction $f$ est polynomiale, donc continue sur $[0, 1]$. Or $f(0) = -1 < 0$ et $f(1) = 1 > 0$. Le théorème des valeurs intermédiaires garantit l'existence d'au moins une solution $\alpha$ à l'équation $x^3 + x - 1 = 0$ dans $]0, 1[$. Une valeur approchée est $\alpha \approx 0{,}6823$, et l'on peut vérifier directement que $f(0{,}68) = 0{,}68^3 + 0{,}68 - 1 \approx -0{,}0056 < 0$ tandis que $f(0{,}69) \approx 0{,}0184 > 0$, ce qui place $\alpha$ dans $]0{,}68\,;\,0{,}69[$.

Let me check $f(0.69) = 0.328509 + 0.69 - 1 = 0.018509 > 0$. ✓

**Unicité par stricte monotonie.** Si $f$ est continue et strictement monotone sur un intervalle $I$, alors pour toute valeur $k$ comprise entre les valeurs de $f$ aux bornes de $I$, l'équation $f(x) = k$ admet une unique solution dans $I$. L'existence provient du théorème des valeurs intermédiaires et l'unicité de l'injectivité d'une fonction strictement monotone : si $c < d$, alors $f(c) < f(d)$ pour une fonction strictement croissante, ce qui interdit $f(c) = f(d)$. Pour montrer la stricte monotonie, on peut étudier le signe de la dérivée ou raisonner directement. Sur $[0, 1]$, la fonction $f(x) = x^3 + x - 1$ admet pour dérivée $f'(x) = 3x^2 + 1 > 0$ pour tout réel $x$ : elle est donc strictement croissante sur $\mathbb{R}$, et l'équation $x^3 + x - 1 = 0$ possède exactement une solution réelle, $\alpha \in ]0, 1[$.

**Exemple.** Montrons que l'équation $x^3 + x = 2$ admet une unique solution dans $[1, 2]$. La fonction $g(x) = x^3 + x - 2$ est continue sur $[1, 2]$, avec $g(1) = 0$ et $g(2) = 8 > 0$. Pour $1 \le x < y \le 2$, on a $x^3 < y^3$ et $x < y$, donc $g(x) < g(y)$ : $g$ est strictement croissante sur $[1, 2]$. La solution de $g(x) = 0$ dans $[1, 2]$ est donc unique ; comme $g(1) = 0$, c'est $x = 1$. Pour une équation sans solution évidente, comme $x^3 + x = 1{,}5$, la même stricte monotonie assure l'existence et l'unicité d'une solution dans $[0, 1]$.

Wait check: $g(x) = x^3 + x - 2$, $g(1) = 0$, increasing → unique root on [1,2] is 1. That's a bit trivial but illustrates. For $x^3 + x = 1.5$: $h(0) = -1.5$, $h(1) = 0.5$, continuous, strictly increasing, so unique solution in $]0,1[$. Fine.

**Encadrer une racine par dichotomie.** Pour encadrer la solution $\alpha \in [a, b]$ d'une équation $f(x) = 0$ avec $f(a)$ et $f(b)$ de signes contraires, la méthode de dichotomie divise l'intervalle en deux à chaque étape. On pose $m = \frac{a+b}{2}$ : si $f(m)$ est nul, $m$ est la solution ; sinon, on conserve le demi-intervalle aux bornes duquel $f$ change de signe, en remplaçant $a$ par $m$ si $f(a)$ et $f(m)$ sont de même signe, ou $b$ par $m$ sinon. Après $n$ étapes, on dispose d'un intervalle $[a_n, b_n]$ contenant $\alpha$, de longueur $\frac{b-a}{2^n}$. Pour garantir une précision $\varepsilon$, il suffit donc de choisir $n$ tel que $2^n \ge \frac{b-a}{\varepsilon}$. Sur $[0, 1]$ avec $\varepsilon = 10^{-2}$, il faut $2^n \ge 100$, soit $n = 7$ étapes puisque $2^6 = 64 < 100 \le 128 = 2^7$.

**Exemple.** Appliquons la dichotomie à $f(x) = x^3 + x - 1$ sur $[0, 1]$. Les étapes successives donnent : $m = 0{,}5$, $f(0{,}5) = -0{,}375 < 0$, d'où $[0{,}5\,;\,1]$ ; $m = 0{,}75$, $f(0{,}75) = 0{,}171875 > 0$, d'où $[0{,}5\,;\,0{,}75]$ ; $m = 0{,}625$, $f(0{,}625) \approx -0{,}1309 < 0$, d'où $[0{,}625\,;\,0{,}75]$ ; $m = 0{,}6875$, $f(0{,}6875) \approx 0{,}0125 > 0$, d'où $[0{,}625\,;\,0{,}6875]$ ; $m = 0{,}65625$, $f(0{,}65625) \approx -0{,}0611 < 0$, d'où $[0{,}65625\,;\,0{,}6875]$ ; $m = 0{,}671875$, $f(0{,}671875) \approx -0{,}0248 < 0$, d'où $[0{,}671875\,;\,0{,}6875]$ ; $m = 0{,}6796875$, $f(0{,}6796875) \approx -0{,}0063 < 0$, d'où $[0{,}6796875\,;\,0{,}6875]$. Après 7 étapes, on obtient $\alpha \in [0{,}6796875\,;\,0{,}6875]$, intervalle de longueur $\frac{1}{128} \approx 0{,}0078 < 10^{-2}$, donc $\alpha \approx 0{,}68$ à $10^{-2}$ près ; une huitième étape donne $\alpha \in [0{,}6796875\,;\,0{,}68359375]$.

Wait: from $\alpha \in [0.6796875, 0.68359375]$, does $\alpha \approx 0.682$ to $10^{-2}$? The interval is within $[0.679, 0.684]$; 0.682 is within 0.0025 of any point. Yes, "$\alpha \in [0.6796875, 0.68359375]$" gives $\alpha = 0.68 \pm 0.01$: since 0.6796875 ≥ 0.67 and 0.68359375 < 0.69, we get $\alpha \in ]0.67, 0.69[$, so $\alpha \approx 0.68$ à $10^{-2}$ près. Hmm, 0.68 is within 0.0036 of all points in the interval, so yes $\alpha = 0.68$ à $0.01$ près (arrondi à 2 décimales: $0.68$). Actually rounding $\alpha \approx 0.6823278$ to 2 decimals gives 0.68. Fine. I'll say "donc $\alpha \approx 0{,}68$ à $10^{-2}$ près".

**Méthode pratique.** Pour résoudre $f(x) = k$ sur un intervalle $I$ : 1. justifier la continuité de $f$ sur $I$ en citant les théorèmes de stabilité ; 2. calculer les valeurs aux bornes et vérifier que $k$ est compris entre elles, pour obtenir l'existence ; 3. démontrer la stricte monotonie de $f$ sur $I$ (signe de $f'$, ou comparaison directe) pour obtenir l'unicité ; 4. encadrer la solution par dichotomie en fixant le nombre d'étapes par $2^n \ge \frac{b-a}{\varepsilon}$ ; 5. conclure par un encadrement de largeur inférieure à la précision demandée.

**Pièges à éviter.** Appliquer le théorème des valeurs intermédiaires sans avoir vérifié la continuité sur le segment fermé ; croire que le théorème donnait l'unicité, qui exige la stricte monotonie ; conclure à l'existence sans comparer $k$ aux valeurs aux bornes ; confondre la précision $\varepsilon$ sur la largeur de l'intervalle avec une précision sur $f(\alpha)$ ; oublier de vérifier le changement de signe à chaque étape de la dichotomie ; présenter une valeur approchée sans encadrement ni justification.`,
  },
  "tle-continuite-newton": {
    title: r`Algorithme de Newton et méthode de la sécante`,
    kind: "cours",
    body: r`**Construction géométrique de la méthode de Newton.** Soit $f$ une fonction dérivable sur un intervalle $I$ et $\alpha$ une solution de $f(x) = 0$. On choisit un premier réel $x_0 \in I$ proche de $\alpha$, puis on remplace la courbe par sa tangente au point $A_n\bigl(x_n\,;\,f(x_n)\bigr)$. Cette tangente a pour équation
$$y = f(x_n) + f'(x_n)(x - x_n).$$
Si $f'(x_n) \neq 0$, elle coupe l'axe des abscisses au point d'abscisse $x_{n+1}$ obtenu en résolvant $f(x_n) + f'(x_n)(x_{n+1} - x_n) = 0$, soit
$$x_{n+1} = x_n - \frac{f(x_n)}{f'(x_n)}.$$
Géométriquement, on remplace localement la courbe par sa tangente : plus $x_n$ est proche de $\alpha$, plus l'intersection de la tangente avec l'axe des abscisses est proche de $\alpha$. Si $f'(x_n) = 0$, la tangente est horizontale et ne coupe pas l'axe des abscisses : l'itération s'arrête. On parle aussi de méthode de Newton-Raphson.

**Exemple.** Pour $f(x) = x^2 - 2$, on a $f'(x) = 2x$ et la formule devient $x_{n+1} = x_n - \frac{x_n^2 - 2}{2x_n} = \frac{1}{2}\left(x_n + \frac{2}{x_n}\right)$. Avec $x_0 = 1$, la tangente en $(1\,;\,-1)$ a pour équation $y = 2x - 3$ ; elle coupe l'axe des abscisses en $x_1 = \frac{3}{2}$. La tangente en $(\frac{3}{2}\,;\,\frac{1}{4})$ a pour pente $3$ et pour équation $y = 3x - \frac{17}{4}$, d'où $x_2 = \frac{17}{12}$. Comme $f(1) = -1 < 0$ et $f(\frac{3}{2}) = \frac{1}{4} > 0$, les premiers termes encadrent la racine $\sqrt{2}$.

**Formule d'itération et convergence quadratique.** L'algorithme de Newton est une méthode de point fixe : $x_{n+1} = \varphi(x_n)$ avec $\varphi(x) = x - \frac{f(x)}{f'(x)}$. Si $\alpha$ est une racine simple ($f(\alpha) = 0$ et $f'(\alpha) \neq 0$) et si $f$ est deux fois dérivable, alors $\varphi(\alpha) = \alpha$ et
$$\varphi'(x) = 1 - \frac{f'(x)^2 - f(x)f''(x)}{f'(x)^2} = \frac{f(x)f''(x)}{f'(x)^2}, \qquad \varphi'(\alpha) = 0.$$
La dérivée de $\varphi$ s'annule au point fixe : la convergence est beaucoup plus rapide qu'une méthode de point fixe ordinaire. Un développement limité au voisinage de $\alpha$ donne
$$x_{n+1} - \alpha \approx \frac{f''(\alpha)}{2f'(\alpha)}\,(x_n - \alpha)^2.$$
L'erreur au rang $n+1$ est proportionnelle au carré de l'erreur au rang $n$ : la convergence est quadratique. Si l'erreur initiale vaut $10^{-k}$, l'erreur suivante est de l'ordre de $10^{-2k}$ : le nombre de décimales exactes double à chaque itération. Cette approximation n'est valable qu'asymptotiquement, quand $x_n$ est assez proche de $\alpha$, et le coefficient $\frac{f''(\alpha)}{2f'(\alpha)}$ mesure la difficulté locale du problème.

**Exemple.** Pour $f(x) = x^2 - 2$ et $x_0 = 1$, les itérations donnent $x_1 = \frac{3}{2} = 1{,}5$, $x_2 = \frac{17}{12} \approx 1{,}416\,667$, $x_3 = \frac{577}{408} \approx 1{,}414\,216$, $x_4 = \frac{665\,857}{470\,832} \approx 1{,}414\,213\,562$. La racine est $\sqrt{2} \approx 1{,}414\,213\,562\,373$. L'erreur passe de $8{,}6 \times 10^{-2}$ à $2{,}5 \times 10^{-3}$, puis à $2{,}1 \times 10^{-6}$, puis à $1{,}6 \times 10^{-12}$ : le nombre de décimales exactes double à chaque étape. Ici $f''(x) = 2$ et $f'(\sqrt{2}) = 2\sqrt{2}$, donc le coefficient $\frac{f''(\alpha)}{2f'(\alpha)}$ vaut $\frac{1}{2\sqrt{2}} \approx 0{,}354$.

**Méthode de la sécante.** Lorsque la dérivée $f'$ est coûteuse à évaluer ou inconnue, on remplace la tangente par la sécante passant par les deux points précédents $A_{n-1}\bigl(x_{n-1}\,;\,f(x_{n-1})\bigr)$ et $A_n\bigl(x_n\,;\,f(x_n)\bigr)$. Le coefficient directeur de cette sécante est le taux d'accroissement $\frac{f(x_n) - f(x_{n-1})}{x_n - x_{n-1}}$, qui approche $f'(x_n)$. L'intersection de la sécante avec l'axe des abscisses donne
$$x_{n+1} = x_n - f(x_n)\,\frac{x_n - x_{n-1}}{f(x_n) - f(x_{n-1})}.$$
Il faut donc deux valeurs initiales $x_0$ et $x_1$ distinctes, avec $f(x_0) \neq f(x_1)$. Géométriquement, on remplace la tangente par une corde : la méthode de la sécante est à la fois une approximation de Newton, en remplaçant $f'$ par un taux d'accroissement, et une généralisation de la fausse position. Sa convergence, quand elle a lieu, est d'ordre $\frac{1+\sqrt{5}}{2} \approx 1{,}618$ : plus lente que celle de Newton, d'ordre $2$, mais bien plus rapide que la dichotomie, d'ordre $1$.

**Exemple.** Pour $f(x) = x^2 - 2$ avec $x_0 = 1$ et $x_1 = 2$, on a $f(1) = -1$ et $f(2) = 2$. La sécante a pour équation $y = 3x - 4$ et coupe l'axe en $x_2 = \frac{4}{3}$. Puis $f(\frac{4}{3}) = -\frac{2}{9}$, la sécante suivante a pour pente $\frac{2 - (-2/9)}{2 - 4/3} = \frac{10}{3}$ et donne $x_3 = \frac{7}{5} = 1{,}4$. Ensuite $x_4 = \frac{58}{41} \approx 1{,}414\,634$, puis $x_5 = \frac{33\,456}{23\,657} \approx 1{,}414\,208$. La convergence est plus lente que celle de Newton mais nettement plus rapide qu'une dichotomie.

**Comparaison avec la dichotomie et critères d'arrêt.** Les trois méthodes ne reposent pas sur les mêmes hypothèses. La dichotomie n'utilise que le signe de $f$ : elle exige la continuité et un changement de signe sur $[a, b]$, fournit un encadrement garanti et sa convergence est linéaire (chaque étape divise la longueur de l'intervalle par $2$, soit environ $0{,}3$ chiffre décimal gagné par étape, car $2^{10} \approx 10^3$). La méthode de Newton utilise $f$ et $f'$ : elle converge quadratiquement près de la racine lorsque $f'(\alpha) \neq 0$, mais elle peut échouer si $f'(x_n)$ s'annule, si $x_0$ est trop loin, ou osciller. Par exemple, pour $f(x) = x^3 - 2x + 2$ et $x_0 = 0$, on obtient $x_1 = 1$ puis $x_2 = 0$ : la suite alterne $0, 1, 0, 1, \dots$ et ne converge pas. La sécante, enfin, n'utilise pas $f'$ mais deux points de départ et partage avec Newton la rapidité locale et l'absence de garantie globale.

**Exemple.** En pratique, on arrête les itérations selon l'un des critères suivants. Le critère sur le pas arrête l'algorithme dès que $\lvert x_{n+1} - x_n \rvert \le \varepsilon$ : il est simple, mais ne contrôle l'erreur que si la convergence est rapide et régulière. Le critère sur le résidu arrête dès que $\lvert f(x_n) \rvert \le \varepsilon'$ : il devient rigoureux si l'on dispose d'une minoration $\lvert f' \rvert \ge m > 0$ sur un intervalle contenant $x_n$ et $\alpha$, car alors $\lvert x_n - \alpha \rvert \le \frac{\lvert f(x_n) \rvert}{m}$ par l'inégalité des accroissements finis. Pour $f(x) = x^2 - 2$ sur $[1, 2]$, on a $m = 2$, donc $\lvert x_n - \sqrt{2} \rvert \le \frac{\lvert x_n^2 - 2 \rvert}{2}$ : avec $x_4 = \frac{665\,857}{470\,832}$, on trouve $\lvert f(x_4) \rvert \approx 4{,}5 \times 10^{-12}$, d'où une erreur inférieure à $2{,}3 \times 10^{-12}$.

**Méthode pratique.** Pour mettre en œuvre la méthode de Newton : 1. écrire $f$ et $f'$, vérifier que $f'(\alpha) \neq 0$ ; 2. obtenir un encadrement initial par le théorème des valeurs intermédiaires et la stricte monotonie, ou lire une valeur approchée sur le graphique ; 3. poser $x_{n+1} = x_n - \frac{f(x_n)}{f'(x_n)}$ et calculer les itérations en conservant assez de chiffres ; 4. contrôler que les valeurs restent dans le domaine de $f'$ ; 5. arrêter selon le critère fixé et vérifier a posteriori le résidu $\lvert f(x_n) \rvert$. Pour la sécante, choisir deux points de départ distincts et appliquer la même démarche.

**Pièges à éviter.** Confondre tangente de Newton et sécante passant par deux points ; oublier le signe moins dans $x_n - \frac{f(x_n)}{f'(x_n)}$ ; itérer alors que $f'(x_n) = 0$ ; croire que Newton converge toujours ou que sa convergence quadratique est globale ; choisir $x_0$ trop loin de la racine ; arrêter sur le seul critère $\lvert x_{n+1} - x_n \rvert \le \varepsilon$ sans vérifier que l'erreur est petite ; arrondir prématurément les calculs intermédiaires.`,
  },
  "tle-derivation-convexite-methodes": {
    title: r`Méthodes : dériver une composée et étudier la convexité`,
    kind: "cours",
    body: r`**Reconnaître et dériver une composée $v \circ u$.** Si $u$ est dérivable en $a$ et $v$ est dérivable en $u(a)$, alors $v \circ u$ est dérivable en $a$ et
$$(v \circ u)'(a) = u'(a) \times v'\bigl(u(a)\bigr).$$
On retient la formule $(v \circ u)' = u' \times (v' \circ u)$. Pour reconnaître une composée, on lit l'expression de l'extérieur vers l'intérieur : dans $f(x) = \sqrt{3x^2 + 1}$, la fonction extérieure est $v(t) = \sqrt{t}$ et la fonction intérieure est $u(x) = 3x^2 + 1$. Les formes usuelles donnent :
$$(u^n)' = n\,u^{n-1}\,u', \qquad (\sqrt{u})' = \frac{u'}{2\sqrt{u}}, \qquad (e^u)' = u'\,e^u, \qquad (\cos u)' = -u'\sin u.$$
La dérivée de l'extérieur est toujours évaluée en $u(x)$, puis multipliée par $u'(x)$. Le domaine de dérivabilité est celui où $u$ est dérivable et où $v$ est dérivable en $u(x)$ : pour $\sqrt{u}$, il faut $u(x) > 0$.

**Exemple.** Dérivons $f(x) = \sqrt{3x^2 + 1}$ : avec $u(x) = 3x^2 + 1$, on a $u'(x) = 6x$, donc $f'(x) = \frac{6x}{2\sqrt{3x^2 + 1}} = \frac{3x}{\sqrt{3x^2 + 1}}$. Pour $g(x) = (2x + 1)^4$, on a $g'(x) = 4(2x+1)^3 \times 2 = 8(2x+1)^3$. Pour $h(x) = e^{x^2 - 3x}$, on a $h'(x) = (2x - 3)e^{x^2 - 3x}$. Pour $k(x) = \cos(2x)$, on a $k'(x) = -2\sin(2x)$. Enfin, $p(x) = \frac{1}{(2x+1)^3} = (2x+1)^{-3}$ donne $p'(x) = -3(2x+1)^{-4} \times 2 = -\frac{6}{(2x+1)^4}$, valable pour $x \neq -\frac{1}{2}$.

**Calculer la dérivée seconde.** Si $f'$ est dérivable sur un intervalle $I$, la dérivée de $f'$ est la dérivée seconde de $f$, notée $f''$. Ainsi $f'' = (f')'$, et $f$ est dite deux fois dérivable sur $I$. Le calcul se mène en deux temps : on dérive $f$ avec soin en simplifiant $f'$, puis on dérive $f'$ en repérant à nouveau une éventuelle composée. Le domaine de définition de $f''$ est contenu dans celui de $f'$, qui est lui-même contenu dans celui de $f$. Quand $f'$ est une fraction, on simplifie avant de dériver pour éviter des calculs lourds, et l'on factorise le résultat pour préparer l'étude du signe.

**Exemple.** Soit $f(x) = \frac{x^2 + 1}{x - 1}$, définie sur $\mathbb{R} \setminus \{1\}$. Pour $x \neq 1$, $f'(x) = \frac{2x(x-1) - (x^2 + 1)}{(x-1)^2} = \frac{x^2 - 2x - 1}{(x-1)^2}$. En dérivant ce quotient, le numérateur devient $(2x - 2)(x-1)^2 - (x^2 - 2x - 1)\cdot 2(x-1) = (x-1)\bigl[2(x-1)^2 - 2(x^2 - 2x - 1)\bigr] = 4(x-1)$, donc
$$f''(x) = \frac{4(x-1)}{(x-1)^4} = \frac{4}{(x-1)^3}.$$
Ainsi $f''(x) < 0$ pour $x < 1$ et $f''(x) > 0$ pour $x > 1$. Autre exemple : $g(x) = x\sqrt{x}$ est définie sur $[0, +\infty[$ ; sur $]0, +\infty[$, $g'(x) = \sqrt{x} + \frac{x}{2\sqrt{x}} = \frac{3}{2}\sqrt{x}$, puis $g''(x) = \frac{3}{4\sqrt{x}} > 0$. Ici $g''$ n'est pas définie en $0$.

**Dresser le tableau de convexité.** Si $f$ est deux fois dérivable sur un intervalle $I$, le signe de $f''$ gouverne la convexité : $f$ est convexe sur $I$ lorsque $f'' \ge 0$ sur $I$, concave lorsque $f'' \le 0$. Si $f'' > 0$ sauf en des points isolés, $f$ est strictement convexe. Pour dresser le tableau de convexité, on étudie le signe de $f''$ en factorisant son expression, on détermine ses zéros sur le domaine, puis on résume dans un tableau à trois lignes : les valeurs de $x$, le signe de $f''$, et la convexité de $f$ (convexe ou concave). Les zéros où $f''$ change de signe correspondent aux points d'inflexion. Les fonctions usuelles donnent un contrôle immédiat : $e^x$ est convexe sur $\mathbb{R}$ car $(e^x)'' = e^x > 0$, tandis que $\sqrt{x}$ est concave sur $]0, +\infty[$.

**Exemple.** Étudions $f(x) = x^2 e^{-x}$ sur $\mathbb{R}$. On a $f'(x) = (2x - x^2)e^{-x}$, puis $f''(x) = \bigl[(2 - 2x) - (2x - x^2)\bigr]e^{-x} = (x^2 - 4x + 2)e^{-x}$. Comme $e^{-x} > 0$, le signe de $f''$ est celui du trinôme $x^2 - 4x + 2$, dont les racines sont $2 - \sqrt{2} \approx 0{,}586$ et $2 + \sqrt{2} \approx 3{,}414$. Le trinôme est positif à l'extérieur des racines et négatif entre elles. Le tableau de convexité indique donc : $f'' \ge 0$ et $f$ convexe sur $]-\infty\,;\,2-\sqrt{2}]$ ; $f'' \le 0$ et $f$ concave sur $[2-\sqrt{2}\,;\,2+\sqrt{2}]$ ; $f'' \ge 0$ et $f$ convexe sur $[2+\sqrt{2}\,;\,+\infty[$. La courbe change donc de convexité deux fois.

**Point d'inflexion et inégalités de convexité.** Un point $A\bigl(a\,;\,f(a)\bigr)$ de la courbe est un point d'inflexion si la convexité de $f$ change de part et d'autre de $a$ : pour une fonction deux fois dérivable, cela se produit lorsque $f''$ s'annule en changeant de signe. La tangente en $A$ traverse alors la courbe. Attention, la condition $f''(a) = 0$ ne suffit pas : pour $f(x) = x^4$, $f''(0) = 0$ mais $f$ reste convexe. La convexité fournit aussi des inégalités : si $f$ est convexe sur $I$, la courbe est située au-dessus de chacune de ses tangentes, c'est-à-dire
$$f(x) \ge f(a) + f'(a)(x - a) \quad \text{pour tous } x, a \in I.$$
Si $f$ est concave, c'est l'inégalité opposée. De même, pour une fonction convexe et $t \in [0, 1]$, $f\bigl((1-t)a + tb\bigr) \le (1-t)f(a) + t f(b)$ : la courbe est sous chacune de ses cordes.

**Exemple.** Montrons que $e^x \ge 1 + x$ pour tout réel $x$. La fonction $f(x) = e^x$ vérifie $f''(x) = e^x > 0$ : elle est strictement convexe sur $\mathbb{R}$. La tangente en $0$ a pour équation $y = f(0) + f'(0)(x - 0) = 1 + x$. La courbe étant au-dessus de ses tangentes, on obtient $e^x \ge 1 + x$ pour tout $x$, avec égalité seulement en $x = 0$. Pour une fonction concave, on obtient l'inégalité inverse : la fonction racine carrée est concave sur $]0, +\infty[$ car $(\sqrt{x})'' = -\frac{1}{4x\sqrt{x}} < 0$. En appliquant l'inégalité des cordes au point milieu, on obtient pour tous $a, b \ge 0$ :
$$\sqrt{\frac{a+b}{2}} \ge \frac{\sqrt{a} + \sqrt{b}}{2}.$$
Enfin, de la tangente en $a > 0$, $\sqrt{b} \le \sqrt{a} + \frac{b-a}{2\sqrt{a}}$, on tire en multipliant par $\sqrt{a}$ l'inégalité classique $\sqrt{ab} \le \frac{a+b}{2}$.

**Méthode pratique.** Pour dériver une composée : lire la fonction de l'extérieur vers l'intérieur, poser $u$ et $v$, dériver $v$ en $u(x)$, multiplier par $u'(x)$, puis simplifier. Pour étudier la convexité : calculer $f'$, simplifier, calculer $f''$, factoriser, étudier le signe de $f''$ dans un tableau, en déduire convexe ou concave, repérer les changements de signe pour les points d'inflexion. Pour une inégalité : choisir une fonction convexe ou concave, écrire l'inégalité de tangente ou de corde au point le mieux adapté, puis conclure.

**Pièges à éviter.** Oublier le facteur $u'$ dans la dérivée d'une composée ; écrire $(\sqrt{u})' = \frac{1}{2\sqrt{u}}$ ; confondre $f'' \ge 0$ (convexe) et $f'' \le 0$ (concave) ; conclure à un point d'inflexion dès que $f''(a) = 0$ sans changement de signe, comme pour $x^4$ en $0$ ; étudier le signe de $f''$ sans avoir factorisé ; utiliser l'inégalité des tangentes dans le mauvais sens pour une fonction concave ; oublier de vérifier le domaine de dérivabilité, en particulier pour la dérivée seconde.`,
  },
  "tle-equations-differentielles-ay": {
    title: r`Équation différentielle $y' = ay$`,
    kind: "cours",
    body: r`**Notion d'équation différentielle.** Une **équation différentielle** est une équation dont l'inconnue est une fonction $y$, dérivable sur un intervalle $I$, et qui fait intervenir ses dérivées $y'$, $y''$, etc. Résoudre l'équation sur $I$, c'est déterminer **toutes** les fonctions solutions sur $I$. L'équation $y' = ay$, où $a$ est un réel fixé, est une équation différentielle **linéaire du premier ordre à coefficients constants** : l'ordre est celui de la dérivée la plus élevée qui apparaît, et l'équation est linéaire en $y$ et en $y'$. Dire que $y$ est solution sur $I$ signifie que, pour tout $x \in I$,
$$y'(x) = a\,y(x).$$
Il ne faut pas confondre cette égalité de fonctions avec l'équation algébrique $y = ax$, dont l'inconnue est un nombre.

**Exemple.** La fonction $f(x) = 5\mathrm{e}^{2x}$ est solution sur $\mathbb{R}$ de $y' = 2y$, car $f'(x) = 10\mathrm{e}^{2x} = 2f(x)$. En revanche, $g(x) = \mathrm{e}^{2x} + 1$ n'est pas solution : $g'(x) = 2\mathrm{e}^{2x}$ tandis que $2g(x) = 2\mathrm{e}^{2x} + 2$. La fonction $h(x) = \mathrm{e}^{3x}$ est solution de $y' = 3y$, mais pas de $y' = 2y$ : une fonction n'est solution que de l'équation dont le coefficient $a$ correspond à son propre taux de variation.

**Résolution de l'équation $y' = ay$.** Pour tout réel $a$ fixé, les solutions sur $\mathbb{R}$ de l'équation $y' = ay$ sont exactement les fonctions
$$y(x) = C\mathrm{e}^{ax}, \qquad C \in \mathbb{R}.$$

**Démonstration.** Soit $y$ une solution sur $\mathbb{R}$ et posons $g(x) = y(x)\mathrm{e}^{-ax}$. La fonction $g$ est dérivable et
$$g'(x) = y'(x)\mathrm{e}^{-ax} - a\,y(x)\mathrm{e}^{-ax} = \bigl(y'(x) - a\,y(x)\bigr)\mathrm{e}^{-ax} = 0.$$
Comme $\mathbb{R}$ est un intervalle, $g$ est constante : il existe $C \in \mathbb{R}$ tel que $g(x) = C$ pour tout $x \in \mathbb{R}$, d'où $y(x) = C\mathrm{e}^{ax}$. Réciproquement, la fonction $x \mapsto C\mathrm{e}^{ax}$ est dérivable et sa dérivée vaut $aC\mathrm{e}^{ax} = a\,y(x)$ : elle est bien solution.

**Exemple.** Les solutions de $y' = -3y$ sur $\mathbb{R}$ sont les fonctions $y(x) = C\mathrm{e}^{-3x}$, $C \in \mathbb{R}$. Celle qui vérifie $y(0) = 4$ correspond à $C = 4$, donc $y(x) = 4\mathrm{e}^{-3x}$. Le cas $a = 0$ redonne l'équation $y' = 0$, dont les solutions sur $\mathbb{R}$ sont les fonctions constantes $y(x) = C$.

**Condition initiale et unicité.** On appelle **condition initiale** la donnée de la valeur de la solution en un point $x_0$ : $y(x_0) = y_0$. Pour tout réel $a$, tout $x_0 \in \mathbb{R}$ et tout $y_0 \in \mathbb{R}$, l'équation $y' = ay$ admet une **unique** solution sur $\mathbb{R}$ vérifiant $y(x_0) = y_0$ :
$$y(x) = y_0\,\mathrm{e}^{a(x - x_0)}.$$

**Démonstration.** Toute solution s'écrit $y(x) = C\mathrm{e}^{ax}$. La condition $y(x_0) = y_0$ équivaut à $C\mathrm{e}^{ax_0} = y_0$, soit $C = y_0\mathrm{e}^{-ax_0}$, valeur unique. Alors $y(x) = y_0\mathrm{e}^{-ax_0}\mathrm{e}^{ax} = y_0\mathrm{e}^{a(x-x_0)}$. En particulier, lorsque $y(0) = y_0$, on obtient $y(x) = y_0\mathrm{e}^{ax}$.

**Remarque.** L'unicité se reformule ainsi : deux solutions de $y' = ay$ qui prennent la même valeur en un point sont égales sur $\mathbb{R}$ tout entier. Deux courbes intégrales distinctes ne se croisent donc jamais. Pour tout $x_0$, la fonction $x \mapsto \mathrm{e}^{a(x-x_0)}$ est l'unique solution de $y' = ay$ valant $1$ en $x_0$.

**Exemple.** Résolvons $y' = 2y$ avec $y(1) = 3$. Ici $a = 2$, $x_0 = 1$ et $y_0 = 3$, donc $y(x) = 3\mathrm{e}^{2(x-1)}$. Vérification : $y(1) = 3\mathrm{e}^0 = 3$ et $y'(x) = 6\mathrm{e}^{2(x-1)} = 2y(x)$.

**Interprétation de la constante $C$ et du coefficient $a$.** Dans l'écriture $y(x) = C\mathrm{e}^{ax}$ avec $x_0 = 0$, la constante $C$ est la valeur initiale : $C = y(0)$. Changer $C$ revient à multiplier la solution par une constante : les courbes intégrales se déduisent les unes des autres par affinité verticale. Si $C \neq 0$, alors $y(x) = C\mathrm{e}^{ax}$ ne s'annule jamais : une solution non nulle garde un signe constant et sa courbe ne coupe pas l'axe des abscisses. La solution $C = 0$ est la fonction nulle.

Le coefficient $a$ est le **taux de variation instantané relatif** : là où $y$ ne s'annule pas, $\frac{y'(x)}{y(x)} = a$. Si $a > 0$, toute solution non nulle est strictement croissante et $y(x+1) = \mathrm{e}^{a}\,y(x)$ : en une unité, la valeur est multipliée par $\mathrm{e}^{a}$. Si $a < 0$, toute solution non nulle est strictement décroissante et tend vers $0$ quand $x \to +\infty$.

**Exemple.** Pour $y' = 0{,}05\,y$, les solutions sont $y(x) = C\mathrm{e}^{0{,}05x}$. Avec $y(0) = 200$, on obtient $y(x) = 200\mathrm{e}^{0{,}05x}$ et $y(1) = 200\mathrm{e}^{0{,}05} \approx 210{,}25$ : une hausse d'environ $5{,}13\,\%$ en une unité, légèrement supérieure à $5\,\%$ car la croissance se compose en continu. Pour $a = \ln 2$, on a $\mathrm{e}^{ax} = 2^x$ et les solutions $y(x) = C\,2^x$ doublent à chaque unité.

**Méthode pratique.** Pour résoudre $y' = ay$ avec une condition initiale :
1. mettre l'équation sous la forme $y' = ay$ et identifier le réel $a$ (attention au signe) ;
2. écrire la solution générale $y(x) = C\mathrm{e}^{ax}$ avec $C \in \mathbb{R}$ ;
3. traduire la condition $y(x_0) = y_0$ en $C\mathrm{e}^{ax_0} = y_0$, d'où $C = y_0\mathrm{e}^{-ax_0}$, ou utiliser directement $y_0\mathrm{e}^{a(x-x_0)}$ ;
4. conclure par la fonction trouvée et vérifier en dérivant.

**Pièges à éviter.** Confondre $y' = ay$ avec $y = ax$ ; oublier que $y' + 3y = 0$ s'écrit $y' = -3y$ (donc $a = -3$ et les solutions sont $C\mathrm{e}^{-3x}$) ; croire que $C$ doit être positif (il est réel quelconque, sauf contrainte du modèle) ; écrire $C = y_0$ alors que le point de départ est $x_0 \neq 0$ ; proposer $C\mathrm{e}^{ax} + D$ ou $C\mathrm{e}^{a} + x$, qui ne sont pas solutions de $y' = ay$ en général.`,
  },
  "tle-equations-differentielles-ayb": {
    title: r`Équations différentielles $y' = ay + b$ et $y' = ay + f$`,
    kind: "cours",
    body: r`**Solution particulière constante de $y' = ay + b$.** Soient $a$ et $b$ deux réels, avec $a \neq 0$, et considérons l'équation
$$y' = ay + b.$$
Une **solution particulière** est une solution explicite de l'équation complète ; il n'y a pas unicité. Cherchons une solution constante $y_p(x) = k$ : alors $y_p'(x) = 0$ et l'équation devient $0 = ak + b$, d'où
$$k = -\frac{b}{a}, \qquad y_p(x) = -\frac{b}{a}.$$
Cette solution constante est l'**équilibre** de l'équation : si $y$ prend la valeur $-\frac{b}{a}$, il y reste. Lorsque $a = 0$, l'équation est $y' = b$, dont les solutions sur $\mathbb{R}$ sont les fonctions affines $y(x) = bx + C$, $C \in \mathbb{R}$.

**Exemple.** Pour $y' = 2y - 6$, on a $a = 2$ et $b = -6$, donc $y_p(x) = -\frac{-6}{2} = 3$. Vérification : $y_p' = 0$ et $2y_p - 6 = 6 - 6 = 0$. Pour $y' + 5y = 10$, on réécrit $y' = -5y + 10$, d'où $y_p = -\frac{10}{-5} = 2$. Enfin, $y' = 3y + 1$ admet la solution constante $y_p = -\frac{1}{3}$.

**Résolution générale de $y' = ay + b$.** Pour $a \neq 0$ et $b \in \mathbb{R}$, les solutions sur $\mathbb{R}$ de l'équation $y' = ay + b$ sont exactement les fonctions
$$y(x) = C\mathrm{e}^{ax} - \frac{b}{a}, \qquad C \in \mathbb{R}.$$

**Démonstration.** Posons $y_p = -\frac{b}{a}$, qui vérifie $y_p' = a y_p + b$. Si $y$ est une solution, alors $g = y - y_p$ vérifie
$$g' = y' = ay + b = a(g + y_p) + b = ag + (a y_p + b) = ag.$$
Donc $g(x) = C\mathrm{e}^{ax}$ et $y(x) = C\mathrm{e}^{ax} - \frac{b}{a}$. Réciproquement, la dérivée de $x \mapsto C\mathrm{e}^{ax} - \frac{b}{a}$ vaut $aC\mathrm{e}^{ax} = a\bigl(C\mathrm{e}^{ax} - \frac{b}{a}\bigr) + b$.

**Exemple.** Résolvons $y' + 2y = 6$ avec $y(0) = 1$. On écrit $y' = -2y + 6$, soit $a = -2$ et $b = 6$, donc $y_p = 3$. La solution générale est $y(x) = 3 + C\mathrm{e}^{-2x}$. La condition $y(0) = 1$ donne $3 + C = 1$, soit $C = -2$, et $y(x) = 3 - 2\mathrm{e}^{-2x}$. Vérification : $y' = 4\mathrm{e}^{-2x}$ et $-2y + 6 = -6 + 4\mathrm{e}^{-2x} + 6 = 4\mathrm{e}^{-2x}$. Comme $a = -2 < 0$, toutes les solutions tendent vers $3$ quand $x \to +\infty$ ; lorsque $a > 0$, elles s'éloignent de l'équilibre quand $x \to +\infty$ et s'en rapprochent quand $x \to -\infty$.

**Principe de superposition.** Une équation **homogène** est une équation sans second membre, ici $y' = ay$. Si $f$ est une fonction définie sur un intervalle $I$ et si $y_p$ est une solution particulière de l'équation $y' = ay + f$, alors les solutions de cette équation sur $I$ sont exactement les fonctions
$$y(x) = y_p(x) + C\mathrm{e}^{ax}, \qquad C \in \mathbb{R}.$$
Autrement dit : **solution générale = solution particulière + solution générale de l'équation homogène**.

**Démonstration.** Soit $y$ une fonction dérivable sur $I$. Alors $y$ est solution de $y' = ay + f$ si et seulement si $y' - ay = f$, c'est-à-dire $(y - y_p)' = a(y - y_p)$, puisque $y_p' - a y_p = f$. La fonction $h = y - y_p$ est donc solution de l'équation homogène $h' = ah$, soit $h(x) = C\mathrm{e}^{ax}$. Ainsi $y = y_p + C\mathrm{e}^{ax}$.

On retiendra aussi la **superposition des seconds membres** : si $y_{p,1}$ est solution de $y' = ay + f_1$ et $y_{p,2}$ est solution de $y' = ay + f_2$, alors $y_{p,1} + y_{p,2}$ est solution de $y' = ay + f_1 + f_2$, et $\lambda y_{p,1}$ est solution de $y' = ay + \lambda f_1$ pour tout réel $\lambda$.

**Exemple.** Pour $y' = 2y + \mathrm{e}^{3x}$, la fonction $y_p(x) = \mathrm{e}^{3x}$ convient : $y_p' = 3\mathrm{e}^{3x}$ et $2y_p + \mathrm{e}^{3x} = 3\mathrm{e}^{3x}$. Les solutions sont donc $\mathrm{e}^{3x} + C\mathrm{e}^{2x}$. De plus, $y' = 2y + \mathrm{e}^{3x} - 2$ admet la solution particulière constante $1$, car $2 \times 1 - 2 = 0$ ; par superposition, elle admet la solution particulière $\mathrm{e}^{3x} + 1$, et ses solutions sont $\mathrm{e}^{3x} + 1 + C\mathrm{e}^{2x}$.

**Résolution de $y' = ay + f$ avec une solution particulière donnée.** Lorsque $f$ n'est pas constante, on ne cherche pas systématiquement une solution particulière : dans les exercices, elle est souvent **donnée** ou facile à reconnaître. Dès qu'une fonction $y_p$ vérifiant $y_p' = ay_p + f$ est connue, le principe de superposition donne toutes les solutions $y_p + C\mathrm{e}^{ax}$, puis la condition initiale $y(x_0) = y_0$ fixe $C$ :
$$y(x_0) = y_p(x_0) + C\mathrm{e}^{ax_0} = y_0 \quad\Longrightarrow\quad C = \bigl(y_0 - y_p(x_0)\bigr)\mathrm{e}^{-ax_0},$$
d'où l'unique solution
$$y(x) = y_p(x) + \bigl(y_0 - y_p(x_0)\bigr)\mathrm{e}^{a(x - x_0)}.$$

**Exemple.** L'équation $y' = 2y + \mathrm{e}^{2x}$ admet pour solution particulière $y_p(x) = x\mathrm{e}^{2x}$, car $y_p'(x) = \mathrm{e}^{2x} + 2x\mathrm{e}^{2x} = 2y_p(x) + \mathrm{e}^{2x}$. Les solutions sont donc $y(x) = (x + C)\mathrm{e}^{2x}$. Avec $y(0) = 1$, on obtient $C = 1$, soit $y(x) = (x + 1)\mathrm{e}^{2x}$. Vérification : $y'(x) = (2x + 3)\mathrm{e}^{2x}$ et $2y(x) + \mathrm{e}^{2x} = (2x + 3)\mathrm{e}^{2x}$.

**Méthode pratique.** Face à une équation différentielle linéaire du premier ordre :
1. la mettre sous la forme $y' = ay$, $y' = ay + b$ ou $y' = ay + f$, et identifier $a$ ;
2. pour $y' = ay + b$ avec $a \neq 0$, la solution particulière constante est $-\frac{b}{a}$ ;
3. pour $y' = ay + f$, vérifier la solution particulière proposée en dérivant, ou la chercher parmi les fonctions de même nature que $f$ (constante, exponentielle $\mathrm{e}^{mx}$, polynôme de même degré) ;
4. écrire la solution générale $y_p + C\mathrm{e}^{ax}$ avec $C \in \mathbb{R}$, puis utiliser $y(x_0) = y_0$ pour trouver $C$ ;
5. vérifier l'équation et la condition initiale sur la fonction obtenue.

**Pièges à éviter.** Utiliser $C\mathrm{e}^{ax} - \frac{b}{a}$ alors que $a = 0$ (l'équation $y' = b$ n'a pas de solution constante si $b \neq 0$) ; se tromper de signe dans $-\frac{b}{a}$ lorsque l'équation est écrite $y' + py = q$ (alors $a = -p$, $b = q$ et $y_p = \frac{q}{p}$) ; oublier la solution particulière dans la solution générale ; écrire $C = y_0 - y_p(x_0)$ au lieu de $C = \bigl(y_0 - y_p(x_0)\bigr)\mathrm{e}^{-ax_0}$ quand $x_0 \neq 0$ ; appliquer la superposition avec une fonction $y_p$ qui n'est pas réellement solution de l'équation complète.`,
  },
  "tle-equations-differentielles-euler": {
    title: r`Méthode d'Euler`,
    kind: "cours",
    body: r`**Principe de la méthode d'Euler.** On considère une équation différentielle $y' = f(x, y)$, où $f$ est une fonction de deux variables, et une condition initiale $y(x_0) = y_0$. En général, on ne sait pas exprimer la solution exacte. La **méthode d'Euler** en construit une approximation numérique par pas successifs. Fixons un pas $h > 0$ et posons $x_k = x_0 + kh$. Sur l'intervalle $[x_k\,;\,x_{k+1}]$, on remplace la solution $y$ par son approximation affine tangente en $x_k$ :
$$y(x) \approx y(x_k) + y'(x_k)(x - x_k) = y(x_k) + f\bigl(x_k, y(x_k)\bigr)(x - x_k).$$
En évaluant en $x_{k+1} = x_k + h$ et en notant $y_k$ la valeur approchée de $y(x_k)$, on obtient la **formule d'itération d'Euler explicite** :
$$y_{k+1} = y_k + h\,f(x_k, y_k).$$
Dans le programme, on rencontre surtout le cas $y' = f(x)$, où le second membre ne dépend que de $x$ ; la méthode s'applique de la même façon à $y' = ay + b$, qui est de la forme $y' = f(y)$.

**Exemple.** Approchons la solution de $y' = 2y$ vérifiant $y(0) = 1$ sur $[0\,;\,1]$ avec $h = 0{,}1$. Ici $f(x, y) = 2y$, donc $y_{k+1} = y_k + 0{,}1 \times 2y_k = 1{,}2\,y_k$. Ainsi $y_{10} = 1{,}2^{10} \approx 6{,}1917$, tandis que la solution exacte est $y(x) = \mathrm{e}^{2x}$ et $y(1) = \mathrm{e}^2 \approx 7{,}3891$. L'approximation d'Euler est ici nettement inférieure à la valeur exacte.

**Formule d'itération et algorithme.** Pour approcher $y(b)$ avec $b > x_0$, on choisit un nombre de pas $N \in \mathbb{N}^*$, on pose $h = \frac{b - x_0}{N}$ et $x_k = x_0 + kh$ pour $k = 0, 1, \ldots, N$. La suite des approximations est définie par
$$y_0 = y(x_0), \qquad y_{k+1} = y_k + h\,f(x_k, y_k) \quad \text{pour } k = 0, 1, \ldots, N-1.$$
Le nombre $y_N$ est une valeur approchée de $y(b)$. L'algorithme s'écrit :
1. saisir $x_0$, $y_0$, $h$ et le nombre de pas $N$ ;
2. affecter $x \leftarrow x_0$ et $y \leftarrow y_0$ ;
3. répéter $N$ fois : $y \leftarrow y + h\,f(x, y)$, puis $x \leftarrow x + h$ ;
4. afficher $y$, approximation de $y(x_0 + Nh)$.

L'ordre des deux affectations de l'étape 3 est essentiel : on calcule $y_{k+1}$ avec l'ancienne valeur de $x$, c'est-à-dire $x_k$.

**Exemple.** Pour $y' = f(x) = \frac{1}{1 + x^2}$ avec $y(0) = 0$, la solution exacte est $y(x) = \arctan x$, et $y(x) = y(0) + \int_0^x f(t)\,\mathrm{d}t$. Avec $h = 0{,}25$ et $N = 4$, on obtient $y(1) \approx y_4 = h\bigl(f(0) + f(0{,}25) + f(0{,}5) + f(0{,}75)\bigr) = 0{,}25\left(1 + \frac{16}{17} + \frac{4}{5} + \frac{16}{25}\right)$. Or $1 + \frac{16}{17} + \frac{4}{5} + \frac{16}{25} \approx 3{,}38118$, donc $y_4 \approx 0{,}84529$. La valeur exacte est $\arctan 1 = \frac{\pi}{4} \approx 0{,}78540$ : pour $y' = f(x)$, la méthode d'Euler coïncide avec la méthode des rectangles à gauche, qui surestime ici l'intégrale car $f$ est décroissante sur $[0\,;\,1]$.

**Interprétation graphique.** La méthode d'Euler remplace la courbe intégrale par une **ligne brisée** : depuis le point $(x_0, y_0)$, on trace un segment de pente $f(x_0, y_0)$, qui est la pente de la tangente à la solution exacte en $x_0$ ; arrivé en $(x_1, y_1)$, on repart avec la pente $f(x_1, y_1)$, tangente à la solution passant par le point approché $(x_1, y_1)$, et ainsi de suite. Sur chaque intervalle $[x_k\,;\,x_{k+1}]$, la ligne brisée a pour équation $y = y_k + (x - x_k)f(x_k, y_k)$.

Pour l'équation $y' = f(x)$, si la solution exacte $y$ est **convexe** ($y'' \ge 0$), sa courbe est au-dessus de chacune de ses tangentes : à chaque étape, le segment d'Euler passe sous la courbe et la ligne brisée reste sous la solution exacte. Si $y$ est **concave** ($y'' \le 0$), la ligne brisée passe au-dessus. Lorsque $f$ dépend aussi de $y$, un argument de comparaison donne le même résultat tant que $f$ est croissante en $y$, comme pour $y' = ay$ avec $a > 0$.

**Exemple.** Pour $y' = -y + 2$ et $y(0) = 0$, la solution est $y(x) = 2 - 2\mathrm{e}^{-x}$, concave car $y''(x) = -2\mathrm{e}^{-x} < 0$. Avec $h = 0{,}25$ : $y_0 = 0$, $y_1 = 0 + 0{,}25 \times 2 = 0{,}5$, $y_2 = 0{,}5 + 0{,}25 \times 1{,}5 = 0{,}875$, $y_3 = 0{,}875 + 0{,}25 \times 1{,}125 = 1{,}15625$, $y_4 = 1{,}15625 + 0{,}25 \times 0{,}84375 = 1{,}3671875$. Or $y(1) = 2 - 2\mathrm{e}^{-1} \approx 1{,}26424$ : comme prévu, la ligne brisée est au-dessus de la courbe.

**Influence du pas et erreur de la méthode.** Le pas $h$ contrôle à la fois la finesse de l'approximation et le nombre de calculs : diviser $h$ par $2$ double le nombre de pas. Pour $y' = y$ et $y(0) = 1$, la valeur exacte en $x = 1$ est $\mathrm{e} \approx 2{,}71828$ ; la méthode d'Euler donne $y_N = (1 + h)^N$ avec $N = \frac{1}{h}$ :
- $h = 0{,}5$ : $y_2 = 1{,}5^2 = 2{,}25$, erreur $\approx 0{,}468$ ;
- $h = 0{,}25$ : $y_4 = 1{,}25^4 \approx 2{,}4414$, erreur $\approx 0{,}277$ ;
- $h = 0{,}1$ : $y_{10} = 1{,}1^{10} \approx 2{,}5937$, erreur $\approx 0{,}125$ ;
- $h = 0{,}01$ : $y_{100} = 1{,}01^{100} \approx 2{,}7048$, erreur $\approx 0{,}0135$.

L'erreur diminue quand le pas diminue : pour des pas assez petits, la diviser par $10$ la divise à peu près par $10$ (comparer $h = 0{,}1$ et $h = 0{,}01$). On dit que la méthode d'Euler est une méthode d'**ordre $1$** : précise, mais coûteuse si l'on exige une grande précision. Un pas trop grand peut même donner des résultats absurdes : pour $y' = -10y$ et $y(0) = 1$, dont la solution exacte $\mathrm{e}^{-10x}$ tend vers $0$, le choix $h = 0{,}25$ conduit à $y_{k+1} = (1 - 2{,}5)y_k = -1{,}5\,y_k$, suite qui oscille et diverge en valeur absolue.

**Méthode pratique.** Pour appliquer la méthode d'Euler :
1. identifier $f$ dans $y' = f(x, y)$ et repérer la condition initiale $y(x_0) = y_0$ ;
2. choisir le pas $h$ (souvent imposé) et calculer le nombre de pas $N = \frac{b - x_0}{h}$ ;
3. écrire la relation de récurrence $y_{k+1} = y_k + h\,f(x_k, y_k)$ et calculer les valeurs une à une en gardant assez de décimales ;
4. présenter les résultats dans un tableau de valeurs $(x_k, y_k)$ et comparer, si elle est connue, à la solution exacte.

**Pièges à éviter.** Utiliser $x_{k+1}$ au lieu de $x_k$ dans la formule (on évaluerait la pente à l'extrémité droite sans connaître la valeur de la solution en ce point) ; oublier de multiplier par $h$ ; confondre le pas $h$ avec le nombre de pas $N$ ; arrondir grossièrement à chaque étape ; croire que la ligne brisée d'Euler est la courbe exacte ; enfin, dans l'algorithme, mettre à jour $x$ avant de calculer $y_{k+1}$.`,
  },
  "tle-equations-differentielles-formulaire": {
    title: r`Formulaire — équations différentielles`,
    kind: "formulaire",
    body: r`**Équations $y' = ay$ et $y' = ay + b$.** Soient $a$ et $b$ des réels.
- Équation $y' = ay$ : les solutions sur $\mathbb{R}$ sont $y(x) = C\mathrm{e}^{ax}$, $C \in \mathbb{R}$. Si $a > 0$, croissance exponentielle ; si $a < 0$, décroissance exponentielle.
- Solution vérifiant $y(x_0) = y_0$ : $y(x) = y_0\mathrm{e}^{a(x - x_0)}$ ; en particulier, si $y(0) = y_0$, alors $y(x) = y_0\mathrm{e}^{ax}$.
- Équation $y' = ay + b$ avec $a \neq 0$ : solution particulière constante $y_p = -\frac{b}{a}$ ; solutions générales $y(x) = C\mathrm{e}^{ax} - \frac{b}{a}$, $C \in \mathbb{R}$. Avec $y(x_0) = y_0$ : $y(x) = -\frac{b}{a} + \left(y_0 + \frac{b}{a}\right)\mathrm{e}^{a(x - x_0)}$.
- Cas $a = 0$ : l'équation $y' = b$ a pour solutions $y(x) = bx + C$, $C \in \mathbb{R}$.
- Équation écrite $y' + py = q$ avec $p \neq 0$ : on la réécrit $y' = -py + q$, donc $a = -p$, $b = q$ et $y_p = \frac{q}{p}$.

**Équation $y' = ay + f$ et superposition.** Soit $f$ une fonction définie sur un intervalle $I$.
- Équation homogène associée : $y' = ay$, de solutions $C\mathrm{e}^{ax}$, $C \in \mathbb{R}$.
- Si $y_p$ est une solution particulière de $y' = ay + f$ sur $I$, les solutions sur $I$ sont exactement $y(x) = y_p(x) + C\mathrm{e}^{ax}$, $C \in \mathbb{R}$.
- Condition initiale $y(x_0) = y_0$ : $C = \bigl(y_0 - y_p(x_0)\bigr)\mathrm{e}^{-ax_0}$ et $y(x) = y_p(x) + \bigl(y_0 - y_p(x_0)\bigr)\mathrm{e}^{a(x - x_0)}$.
- Superposition : si $y_{p,1}$ est solution de $y' = ay + f_1$ et $y_{p,2}$ est solution de $y' = ay + f_2$, alors $y_{p,1} + y_{p,2}$ est solution de $y' = ay + f_1 + f_2$, et $\lambda y_{p,1}$ est solution de $y' = ay + \lambda f_1$.
- Solutions particulières usuelles, à vérifier en dérivant : pour $f(x) = A\mathrm{e}^{mx}$ avec $m \neq a$, $y_p(x) = \frac{A}{m - a}\mathrm{e}^{mx}$ ; pour $f(x) = A\mathrm{e}^{ax}$, $y_p(x) = Ax\mathrm{e}^{ax}$ ; pour $f(x) = px + q$ et $a \neq 0$, $y_p(x) = -\frac{p}{a}x - \frac{p}{a^2} - \frac{q}{a}$.

**Méthode d'Euler.** Pour approcher la solution de $y' = f(x, y)$ vérifiant $y(x_0) = y_0$ sur $[x_0\,;\,x_0 + Nh]$, avec un pas $h > 0$ :
$$x_k = x_0 + kh, \qquad y_{k+1} = y_k + h\,f(x_k, y_k) \quad (k = 0, 1, \ldots, N-1), \qquad y_N \approx y(x_0 + Nh).$$
- Cas $y' = f(x)$, second membre indépendant de $y$ : $y_{k+1} = y_k + h\,f(x_k)$ ; c'est la méthode des rectangles à gauche appliquée à $y(x) = y(x_0) + \int_{x_0}^x f(t)\,\mathrm{d}t$.
- Cas $y' = ay + b$ : $y_{k+1} = (1 + ah)y_k + bh$.
- Interprétation : ligne brisée de pentes successives $f(x_k, y_k)$ ; pour $y' = f(x)$, elle passe sous la solution exacte si celle-ci est convexe, au-dessus si elle est concave.
- Précision : l'erreur diminue quand $h$ diminue, approximativement proportionnellement à $h$ ; un pas trop grand peut rendre le procédé instable (par exemple $y' = -10y$ avec $h = 0{,}25$ donne $y_{k+1} = -1{,}5\,y_k$).

**Modèles exponentiels, refroidissement et modèle logistique.**
- Croissance exponentielle : $y' = ay$ avec $a > 0$, $y(t) = y_0\mathrm{e}^{at}$ ; temps de doublement $T_2 = \frac{\ln 2}{a}$ ; temps caractéristique $\frac{1}{a}$.
- Décroissance exponentielle : $y' = -\lambda y$ avec $\lambda > 0$, $y(t) = y_0\mathrm{e}^{-\lambda t}$ ; demi-vie $T_{1/2} = \frac{\ln 2}{\lambda}$.
- Refroidissement de Newton : $\theta' = -k(\theta - \theta_m)$ avec $k > 0$, $\theta(t) = \theta_m + (\theta_0 - \theta_m)\mathrm{e}^{-kt}$ ; l'écart à $\theta_m$ est divisé par $2$ toutes les $\frac{\ln 2}{k}$ unités de temps.
- Seuil : si $a > 0$ et $S > y_0$, alors $y_0\mathrm{e}^{at} \ge S \iff t \ge \frac{1}{a}\ln\frac{S}{y_0}$.
- Modèle logistique (approfondissement) : $y' = ay\left(1 - \frac{y}{K}\right)$ avec $a > 0$ et $K > 0$. Équilibres : $y = 0$ (instable) et $y = K$ (stable). Pour $y_0 \neq 0$ : $y(t) = \frac{K}{1 + A\mathrm{e}^{-at}}$ avec $A = \frac{K - y_0}{y_0}$. Si $0 < y_0 < K$ : croissance de $y_0$ vers $K$, point d'inflexion en $y = \frac{K}{2}$ à l'instant $t_i = \frac{1}{a}\ln A$, pente maximale $\frac{aK}{4}$.`,
  },
  "tle-equations-differentielles-logistique": {
    title: r`Modèle logistique et équations non linéaires`,
    kind: "approfondissement",
    body: r`**Limites du modèle exponentiel et équation logistique.** Le modèle malthusien $y' = ay$ avec $a > 0$ prévoit une croissance sans borne, irréaliste dans un milieu où les ressources sont limitées. En $1838$, Verhulst propose de faire décroître le taux de croissance avec la population : plus $y$ est grand, plus la croissance ralentit. En notant $K > 0$ la **capacité d'accueil** du milieu (aussi appelée portance), il obtient l'équation **logistique**
$$y' = a\,y\left(1 - \frac{y}{K}\right), \qquad a > 0.$$
Développée, elle s'écrit $y' = ay - \frac{a}{K}y^2$ : le terme quadratique en $y^2$ en fait une équation **non linéaire**, à la différence de $y' = ay + b$. Le coefficient $a$ est le taux de croissance intrinsèque de la population et $K$ la population maximale que le milieu peut durablement supporter. Lorsque $y$ est petit devant $K$, le facteur $1 - \frac{y}{K}$ est proche de $1$ et le comportement est exponentiel ; lorsqu'on s'approche de $K$, la croissance s'arrête.

**Exemple.** Avec $a = 0{,}5\ \text{an}^{-1}$ et $K = 1000$ individus, la loi est $y' = 0{,}5\,y\left(1 - \frac{y}{1000}\right)$. Pour $y = 100$, on obtient $y' = 0{,}5 \times 100 \times 0{,}9 = 45$ : la population croît de $45$ individus par an. Pour $y = 900$, on obtient aussi $y' = 0{,}5 \times 900 \times 0{,}1 = 45$ : la croissance est freinée par la proximité de la capacité d'accueil. Pour $y = 1000$, $y' = 0$ ; pour $y = 1200$, $y' = 0{,}5 \times 1200 \times (-0{,}2) = -120$ : au-delà de $K$, la population diminue.

**Équilibres et stabilité.** Les **équilibres** du modèle logistique sont les solutions constantes, obtenues en annulant le second membre :
$$y' = 0 \iff y\left(1 - \frac{y}{K}\right) = 0 \iff y = 0 \quad \text{ou} \quad y = K.$$
Les fonctions constantes $t \mapsto 0$ et $t \mapsto K$ sont donc solutions. Le signe de $y' = ay\left(1 - \frac{y}{K}\right)$ pour $a > 0$ donne le comportement des autres solutions :
- si $y < 0$, alors $y' < 0$ : la population décroît et s'éloigne de $0$ ;
- si $0 < y < K$, alors $y' > 0$ : la population croît et se rapproche de $K$ ;
- si $y > K$, alors $y' < 0$ : la population décroît et se rapproche de $K$.

Ainsi $K$ est un équilibre **stable** (attractif), tandis que $0$ est un équilibre **instable** (répulsif). Pour $0 < y_0 < K$, la solution reste confinée dans $]0\,;\,K[$ : elle ne peut ni atteindre $0$ ni dépasser $K$. Pour $y_0 > K$, elle décroît vers $K$ en restant au-dessus de $K$.

**Exemple.** Toujours avec $a = 0{,}5$ et $K = 1000$ : si $y_0 = 2000$, alors $y' = 0{,}5 \times 2000 \times (1 - 2) = -500 < 0$, donc la population diminue vers $K$. Si $y_0 = 500 = \frac{K}{2}$, alors $y' = 0{,}5 \times 500 \times 0{,}5 = 125$ : la croissance est la plus rapide possible, et l'on vérifie que $g(y) = ay\left(1 - \frac{y}{K}\right)$ est maximal en $y = \frac{K}{2}$, avec la valeur $\frac{aK}{4} = 125$.

**Résolution de l'équation logistique.** Pour $y_0 \in \,]0\,;\,K[$, la solution est définie sur $\mathbb{R}$ et strictement croissante. Pour obtenir sa formule, on pose $z = \frac{1}{y}$ sur un intervalle où $y$ ne s'annule pas. Alors
$$z' = -\frac{y'}{y^2} = -\frac{ay\left(1 - \frac{y}{K}\right)}{y^2} = -a\left(\frac{1}{y} - \frac{1}{K}\right) = -az + \frac{a}{K}.$$
La fonction $z$ vérifie donc une équation **linéaire** $z' = -az + \frac{a}{K}$, dont la solution générale est $z(t) = \frac{1}{K} + C\mathrm{e}^{-at}$. En utilisant $z(0) = \frac{1}{y_0}$, on trouve $C = \frac{1}{y_0} - \frac{1}{K} = \frac{K - y_0}{K y_0}$. En inversant,
$$y(t) = \frac{1}{z(t)} = \frac{K}{1 + \dfrac{K - y_0}{y_0}\mathrm{e}^{-at}} = \frac{K}{1 + A\mathrm{e}^{-at}}, \qquad A = \frac{K - y_0}{y_0}.$$

**Démonstration.** Vérifions directement que $y(t) = \frac{K}{1 + A\mathrm{e}^{-at}}$ est solution. En posant $u(t) = 1 + A\mathrm{e}^{-at}$, on a $u' = -aA\mathrm{e}^{-at}$ et
$$y' = -\frac{K u'}{u^2} = \frac{aKA\mathrm{e}^{-at}}{u^2}.$$
Or $ay\left(1 - \frac{y}{K}\right) = a\frac{K}{u}\left(1 - \frac{1}{u}\right) = a\frac{K}{u}\cdot\frac{u - 1}{u} = \frac{aK A\mathrm{e}^{-at}}{u^2}$. Les deux expressions coïncident, et $y(0) = \frac{K}{1 + A} = y_0$.

**Courbe logistique, point d'inflexion et modélisation.** Pour $0 < y_0 < K$, on a $A > 0$ et la fonction $y$ est strictement croissante sur $\mathbb{R}$, avec
$$\lim_{t \to -\infty} y(t) = 0, \qquad \lim_{t \to +\infty} y(t) = K.$$
Sa courbe, en forme de $S$, est appelée **courbe logistique** (ou sigmoïde). La dérivée seconde
$$y'' = a\,y'\left(1 - \frac{2y}{K}\right)$$
s'annule lorsque $y = \frac{K}{2}$ : la courbe possède un **point d'inflexion** au point d'abscisse $t_i = \frac{1}{a}\ln A = \frac{1}{a}\ln\frac{K - y_0}{y_0}$, où la croissance est la plus rapide, avec une pente maximale égale à $\frac{aK}{4}$. Avant $t_i$, la courbe est convexe (croissance accélérée) ; après $t_i$, elle est concave (croissance ralentie). La courbe est symétrique par rapport au point d'inflexion : $y(t_i + s) + y(t_i - s) = K$ pour tout réel $s$.

**Exemple.** Pour $K = 1000$, $a = 0{,}5$ et $y_0 = 100$, on a $A = 9$ et
$$y(t) = \frac{1000}{1 + 9\mathrm{e}^{-0{,}5t}}.$$
Le point d'inflexion est atteint à $t_i = 2\ln 9 \approx 4{,}39$ ans, où $y = 500$ et où la croissance vaut $125$ individus par an. Quelques valeurs : $y(0) = 100$, $y(2) \approx 232$, $y(4) \approx 451$, $y(6) \approx 691$, $y(10) \approx 943$ ; la courbe tend vers $1000$. Pour $t = 2$, le modèle exponentiel $100\mathrm{e}^{0{,}5t}$ donnerait $100\mathrm{e} \approx 272$, déjà supérieur : le ralentissement lié à la capacité d'accueil se manifeste assez tôt.

**Remarque.** Le cas $y_0 < 0$ sort du cadre d'une population, mais illustre le caractère non linéaire de l'équation : alors $A < 0$ et le dénominateur $1 + A\mathrm{e}^{-at}$ s'annule au temps $t^* = \frac{1}{a}\ln\frac{K - y_0}{-y_0}$, où la solution diverge vers $-\infty$. Pour $y_0 > K$, on a $A \in \,]-1\,;\,0[$, la solution décroît de $y_0$ vers $K$. Dans tous les cas, le changement de variable $z = \frac{1}{y}$ ramène l'équation logistique à une équation linéaire du programme.`,
  },
  "tle-equations-differentielles-methodes": {
    title: r`Méthodes : résoudre et vérifier une équation différentielle`,
    kind: "cours",
    body: r`**Vérifier qu'une fonction est solution.** Pour montrer qu'une fonction $f$, dérivable sur un intervalle $I$, est solution d'une équation différentielle sur $I$, on calcule $f'$, puis on remplace $y$ par $f$ et $y'$ par $f'$ dans l'équation, et l'on vérifie que l'égalité obtenue est vraie **pour tout** $x \in I$. Si l'énoncé précise une condition initiale $y(x_0) = y_0$, on vérifie aussi que $f(x_0) = y_0$. Pour montrer qu'une fonction n'est pas solution, un seul contre-exemple (une valeur de $x$) suffit.

**Exemple.** Montrons que $f(x) = (2x + 1)\mathrm{e}^{-x}$ est solution sur $\mathbb{R}$ de $y' + y = 2\mathrm{e}^{-x}$. On dérive le produit :
$$f'(x) = 2\mathrm{e}^{-x} - (2x + 1)\mathrm{e}^{-x} = (1 - 2x)\mathrm{e}^{-x}.$$
Alors $f'(x) + f(x) = (1 - 2x + 2x + 1)\mathrm{e}^{-x} = 2\mathrm{e}^{-x}$ pour tout $x \in \mathbb{R}$. De plus, $f(0) = 1$. En revanche, $g(x) = \mathrm{e}^{-x} + 2$ n'est pas solution : $g'(x) + g(x) = -\mathrm{e}^{-x} + \mathrm{e}^{-x} + 2 = 2 \neq 2\mathrm{e}^{-x}$.

**Déterminer la constante avec la condition initiale.** La solution générale d'une équation linéaire du premier ordre contient une constante $C \in \mathbb{R}$. La condition initiale $y(x_0) = y_0$ détermine $C$ de façon unique :
- pour $y' = ay$ : $y(x) = C\mathrm{e}^{ax}$ et $C = y_0\mathrm{e}^{-ax_0}$ ;
- pour $y' = ay + b$ avec $a \neq 0$ : $y(x) = -\frac{b}{a} + C\mathrm{e}^{ax}$ et $C = \left(y_0 + \frac{b}{a}\right)\mathrm{e}^{-ax_0}$ ;
- pour $y' = ay + f$ avec une solution particulière $y_p$ : $C = \bigl(y_0 - y_p(x_0)\bigr)\mathrm{e}^{-ax_0}$.

**Exemple.** Résolvons $y' = -2y + 4$ avec $y(0) = 5$. La solution particulière constante est $y_p = -\frac{4}{-2} = 2$, donc $y(x) = 2 + C\mathrm{e}^{-2x}$. La condition $y(0) = 5$ donne $2 + C = 5$, soit $C = 3$, et
$$y(x) = 2 + 3\mathrm{e}^{-2x}.$$
Vérification : $y(0) = 2 + 3 = 5$ et $y'(x) = -6\mathrm{e}^{-2x} = -2(2 + 3\mathrm{e}^{-2x}) + 4$. Autre exemple : $y' - 3y = 0$ avec $y(1) = 2$ donne $y(x) = C\mathrm{e}^{3x}$, puis $C\mathrm{e}^3 = 2$, donc $C = 2\mathrm{e}^{-3}$ et $y(x) = 2\mathrm{e}^{3(x - 1)}$.

**Changement de fonction inconnue.** Certaines équations se ramènent à $y' = ay$ ou $y' = ay + b$ par un changement de fonction inconnue $z = \varphi(x, y)$. Deux transformations sont particulièrement utiles :
- **Translation** : pour $y' = ay + b$ avec $a \neq 0$, poser $z = y + \frac{b}{a}$, c'est-à-dire $y = z - \frac{b}{a}$. Alors $z' = y' = a\left(z - \frac{b}{a}\right) + b = az$, donc $z = C\mathrm{e}^{ax}$ et $y = C\mathrm{e}^{ax} - \frac{b}{a}$.
- **Facteur exponentiel** : pour $y' = ay + f$, poser $z(x) = y(x)\mathrm{e}^{-ax}$. Alors $z' = (y' - ay)\mathrm{e}^{-ax} = f(x)\mathrm{e}^{-ax}$, ce qui élimine le terme $ay$ et permet souvent une intégration directe.

**Exemple.** Résolvons $y' = -y + \mathrm{e}^{-x}$ avec $y(0) = 2$ en posant $z(x) = y(x)\mathrm{e}^{x}$. On obtient $z'(x) = \bigl(y'(x) + y(x)\bigr)\mathrm{e}^{x} = \mathrm{e}^{-x}\mathrm{e}^{x} = 1$, donc $z(x) = x + C$ et $y(x) = (x + C)\mathrm{e}^{-x}$. La condition $y(0) = 2$ donne $C = 2$, d'où $y(x) = (x + 2)\mathrm{e}^{-x}$. Vérification : $y'(x) = -(x + 1)\mathrm{e}^{-x}$ et $-y(x) + \mathrm{e}^{-x} = -(x + 1)\mathrm{e}^{-x}$. Dans le même esprit, pour $y' = 2y + 4$, on pose $z = y + 2$ : alors $z' = 2z$, donc $y(x) = C\mathrm{e}^{2x} - 2$.

**Rédaction type et contrôle du résultat.** Une résolution rédigée doit rendre visibles quatre étapes : le type d'équation et l'intervalle de travail, la solution particulière ou l'équation homogène, la solution générale avec la mention $C \in \mathbb{R}$, puis la valeur de $C$ et la conclusion. Un contrôle final systématique évite la plupart des erreurs : on vérifie que la fonction proposée satisfait l'équation différentielle sur l'intervalle, qu'elle vérifie la condition initiale et, si le problème est concret, que le résultat est compatible avec le modèle (positivité, limite, sens de variation).

**Exemple.** Rédaction complète pour $y' + 2y = 4$ avec $y(0) = -1$. L'équation s'écrit $y' = -2y + 4$, de la forme $y' = ay + b$ avec $a = -2$ et $b = 4$. La solution particulière constante est $y_p = -\frac{b}{a} = 2$. Les solutions de l'équation homogène $y' = -2y$ sont les fonctions $C\mathrm{e}^{-2x}$, $C \in \mathbb{R}$. Donc les solutions de l'équation sont $y(x) = 2 + C\mathrm{e}^{-2x}$, $C \in \mathbb{R}$. La condition $y(0) = -1$ donne $2 + C = -1$, soit $C = -3$. Ainsi
$$y(x) = 2 - 3\mathrm{e}^{-2x}.$$
Contrôle : $y'(x) = 6\mathrm{e}^{-2x}$ et $y'(x) + 2y(x) = 6\mathrm{e}^{-2x} + 4 - 6\mathrm{e}^{-2x} = 4$ ; de plus $y(0) = -1$. La solution est bien $y(x) = 2 - 3\mathrm{e}^{-2x}$.

**Méthode pratique.** Pour rédiger sans faute :
1. recopier l'équation et la condition initiale, puis écrire l'équation sous la forme $y' = ay$, $y' = ay + b$ ou $y' = ay + f$ ;
2. nommer une solution particulière $y_p$ et vérifier en une ligne que $y_p' = ay_p + b$ ou $y_p' = ay_p + f$ ;
3. écrire « les solutions sont $y_p + C\mathrm{e}^{ax}$, $C \in \mathbb{R}$ » ;
4. résoudre l'équation d'inconnue $C$ donnée par la condition initiale, puis conclure par « donc $y(x) = \ldots$ » ;
5. terminer par la vérification de l'équation et de la condition initiale, surtout si l'équation n'est pas écrite sous sa forme standard.

**Pièges à éviter.** Écrire $C = y_0$ quand $x_0 \neq 0$ ; oublier de diviser par $a$ ou se tromper de signe dans la solution particulière ; écrire « $y = C\mathrm{e}^{ax}$ » sans préciser $C \in \mathbb{R}$ ; confondre la variable $x$ et la constante $C$ en dérivant ; dans un changement de fonction, oublier de revenir à $y$ à la fin ; conclure sans avoir vérifié la condition initiale.`,
  },
  "tle-equations-differentielles-modelisation": {
    title: r`Modélisation par une équation différentielle`,
    kind: "cours",
    body: r`**Démarche de modélisation et croissance exponentielle.** Modéliser une grandeur $y(t)$ qui évolue au cours du temps $t$, c'est traduire par une équation différentielle la loi d'évolution observée, puis résoudre cette équation et confronter la solution aux données. Lorsque la variation instantanée de $y$ est proportionnelle à $y$, on écrit
$$y'(t) = a\,y(t), \qquad a \in \mathbb{R} \text{ constant}.$$
Si $a > 0$, on parle de **croissance exponentielle** : avec $y(0) = y_0$, la solution est $y(t) = y_0\mathrm{e}^{at}$, strictement croissante, positive si $y_0 > 0$, et son temps de **doublement** est
$$T_2 = \frac{\ln 2}{a},$$
indépendant de $y_0$ : la grandeur double toutes les $T_2$ unités de temps, c'est-à-dire $y(t + T_2) = 2y(t)$ pour tout $t$. La constante $a$ est le taux d'accroissement instantané, exprimé dans l'unité inverse de celle choisie pour le temps (par exemple en $\text{an}^{-1}$).

**Méthode pratique.** Pour modéliser une situation :
1. nommer la grandeur étudiée $y(t)$ et préciser l'unité de $t$ ;
2. traduire l'énoncé en bilan infinitésimal : « la variation de $y$ est proportionnelle à $y$ », ou à l'écart à une valeur d'équilibre, donne $y' = ay$ ou $y' = ay + b$ ;
3. résoudre l'équation avec la condition initiale $y(0) = y_0$ ;
4. interpréter les paramètres (signe de $a$, temps caractéristique) et répondre à la question posée (seuil, doublement, limite) ;
5. critiquer le modèle : domaine de validité, hypothèses irréalistes comme une croissance sans limite dans un milieu fermé.

**Exemple.** Une culture de bactéries double toutes les $30$ minutes. En notant $N(t)$ l'effectif à l'instant $t$ exprimé en minutes, on a $N(t) = N_0\,2^{t/30} = N_0\mathrm{e}^{at}$ avec $a = \frac{\ln 2}{30} \approx 0{,}0231\ \text{min}^{-1}$. Au bout de $3$ heures, soit $180$ minutes, l'effectif est multiplié par $2^{180/30} = 2^6 = 64$.

**Décroissance exponentielle et demi-vie.** Si $a < 0$, en posant $a = -\lambda$ avec $\lambda > 0$, l'équation $y' = -\lambda y$ décrit une **décroissance exponentielle** :
$$y(t) = y_0\,\mathrm{e}^{-\lambda t}.$$
La fonction est strictement décroissante, positive si $y_0 > 0$, et tend vers $0$ quand $t \to +\infty$ sans jamais s'annuler. La durée au bout de laquelle la grandeur est divisée par $2$ est la **demi-vie**
$$T_{1/2} = \frac{\ln 2}{\lambda} = -\frac{\ln 2}{a}.$$
Comme pour le doublement, $T_{1/2}$ ne dépend pas de la valeur initiale : $y(t + T_{1/2}) = \frac{1}{2}y(t)$ pour tout $t \ge 0$.

**Exemple.** La désintégration radioactive du carbone 14 suit $N' = -\lambda N$ avec $\lambda \approx 1{,}21 \times 10^{-4}\ \text{an}^{-1}$. Sa demi-vie vaut $T_{1/2} = \frac{\ln 2}{\lambda} \approx \frac{0{,}69315}{1{,}21 \times 10^{-4}} \approx 5729$ ans. Un échantillon a perdu $40\,\%$ de son carbone 14 : il en reste la proportion $0{,}6$, donc $\mathrm{e}^{-\lambda t} = 0{,}6$ et
$$t = -\frac{\ln 0{,}6}{\lambda} \approx \frac{0{,}51083}{1{,}21 \times 10^{-4}} \approx 4222\ \text{ans}.$$
Deux échantillons différents perdent la même proportion de carbone 14 pendant la même durée : la datation ne dépend pas de la taille de l'échantillon.

**Refroidissement de Newton.** La **loi de refroidissement de Newton** énonce que la vitesse de refroidissement d'un corps placé dans un milieu de température constante $\theta_m$ est proportionnelle à l'écart de température entre le corps et le milieu. Si $\theta(t)$ désigne la température du corps à l'instant $t$, alors
$$\theta'(t) = -k\bigl(\theta(t) - \theta_m\bigr), \qquad k > 0.$$
En posant $u = \theta - \theta_m$, on a $u' = \theta' = -ku$, donc $u(t) = u_0\mathrm{e}^{-kt}$ avec $u_0 = \theta(0) - \theta_m$, et
$$\theta(t) = \theta_m + (\theta_0 - \theta_m)\mathrm{e}^{-kt}.$$
C'est une solution de $y' = ay + b$ avec $a = -k$ et $b = k\theta_m$. La température tend vers $\theta_m$ quand $t \to +\infty$, et l'écart à la température du milieu est divisé par $2$ toutes les $\frac{\ln 2}{k}$ unités de temps.

**Exemple.** Un café à $90\,^\circ\text{C}$ est placé dans une pièce à $20\,^\circ\text{C}$ ; au bout de $5$ minutes, il est à $70\,^\circ\text{C}$. Alors $\theta(t) = 20 + 70\mathrm{e}^{-kt}$ et $70 = 20 + 70\mathrm{e}^{-5k}$, d'où $\mathrm{e}^{-5k} = \frac{5}{7}$ et
$$k = \frac{1}{5}\ln\frac{7}{5} \approx 0{,}0673\ \text{min}^{-1}.$$
Le café atteint $30\,^\circ\text{C}$ lorsque $20 + 70\mathrm{e}^{-kt} = 30$, soit $\mathrm{e}^{-kt} = \frac{1}{7}$ et $t = \frac{\ln 7}{k} = \frac{5\ln 7}{\ln(7/5)} \approx 28{,}9$ minutes. L'écart à $20\,^\circ\text{C}$ est divisé par $2$ au bout de $\frac{\ln 2}{k} \approx 10{,}3$ minutes : le café est alors à $55\,^\circ\text{C}$.

**Évolution d'une population et problèmes de seuil et de doublement.** Pour une population $P(t)$ isolée, de taux d'accroissement naturel constant $a > 0$, le modèle malthusien s'écrit
$$P'(t) = a\,P(t), \qquad P(t) = P_0\mathrm{e}^{at}.$$
Le **temps de doublement** est $T_2 = \frac{\ln 2}{a}$ et le **temps caractéristique** $\tau = \frac{1}{a}$ est la durée au bout de laquelle la population est multipliée par $\mathrm{e} \approx 2{,}718$. Pour résoudre un **problème de seuil**, on utilise la stricte croissance de $t \mapsto P_0\mathrm{e}^{at}$ : pour $S > P_0$,
$$P(t) \ge S \iff \mathrm{e}^{at} \ge \frac{S}{P_0} \iff t \ge \frac{1}{a}\ln\frac{S}{P_0}.$$

**Exemple.** Une ville compte $12\,000$ habitants et sa population croît selon $P' = 0{,}02\,P$ ($t$ en années). Alors $P(t) = 12\,000\mathrm{e}^{0{,}02t}$ ; le temps de doublement est $T_2 = \frac{\ln 2}{0{,}02} \approx 34{,}7$ ans et le temps caractéristique vaut $50$ ans. La population dépasse $20\,000$ habitants lorsque $t \ge \frac{\ln(20\,000/12\,000)}{0{,}02} = 50\ln\frac{5}{3} \approx 25{,}5$ ans. Remarquons que $0{,}02$ est le taux instantané du modèle continu : un taux annuel discret de $2\,\%$ correspondrait à $a = \ln 1{,}02 \approx 0{,}0198$ et à un doublement en $\frac{\ln 2}{\ln 1{,}02} \approx 35{,}0$ ans.

**Pièges à éviter.** Confondre croissance exponentielle et croissance linéaire ; oublier l'unité de $a$ (elle dépend de l'unité de temps : un taux mensuel ne s'utilise pas avec $t$ en années) ; croire que $a$ est exactement le taux de variation en pourcentage par unité de temps (dans un modèle continu, $a = 0{,}02$ correspond à une multiplication par $\mathrm{e}^{0{,}02} \approx 1{,}0202$, soit environ $+2{,}02\,\%$ par unité) ; écrire $\frac{\ln 2}{a}$ pour une décroissance (la demi-vie est $\frac{\ln 2}{\lambda}$ avec $\lambda = -a > 0$) ; dans le refroidissement de Newton, oublier la température du milieu $\theta_m$ ou écrire $\theta' = -k\theta$ au lieu de $\theta' = -k(\theta - \theta_m)$ ; résoudre une inéquation de seuil sans tenir compte du sens de variation.`,
  },
  "tle-integration-methodes": {
    title: r`Méthodes : calculer une intégrale, une aire et une valeur moyenne`,
    kind: "cours",
    body: r`**Calculer une intégrale, linéarité et relation de Chasles.** Si $f$ est continue sur un intervalle $I$ contenant $a$ et $b$, et si $F$ est une primitive de $f$ sur $I$, alors
$$\int_a^b f(x)\,\mathrm{d}x = \big[F(x)\big]_a^b = F(b) - F(a).$$
Le résultat ne dépend pas de la primitive choisie, car deux primitives diffèrent d'une constante qui s'élimine dans la différence. Pour toutes fonctions continues $f$ et $g$ et tous réels $\lambda$, $\mu$,
$$\int_a^b \big(\lambda f + \mu g\big) = \lambda\int_a^b f + \mu\int_a^b g, \qquad \int_a^b f = \int_a^c f + \int_c^b f, \qquad \int_b^a f = -\int_a^b f.$$
La première identité est la linéarité, la deuxième la relation de Chasles (pour $a$, $b$, $c$ dans $I$), la troisième l'orientation ; on a aussi $\int_a^a f = 0$.

**Exemple.** 1) $\int_0^1 (3x^2-2x+1)\,\mathrm{d}x = \big[x^3-x^2+x\big]_0^1 = (1-1+1) - 0 = 1$. 2) $\int_1^2 \left(2x+\frac{1}{x}\right)\mathrm{d}x = \big[x^2+\ln x\big]_1^2 = (4+\ln 2) - (1+0) = 3+\ln 2$. 3) $\int_0^1 (x+1)^3\,\mathrm{d}x = \left[\frac{(x+1)^4}{4}\right]_0^1 = \frac{16}{4} - \frac{1}{4} = \frac{15}{4}$. 4) La relation de Chasles permet de traiter une valeur absolue : $\int_0^2 \lvert x-1 \rvert\,\mathrm{d}x = \int_0^1 (1-x)\,\mathrm{d}x + \int_1^2 (x-1)\,\mathrm{d}x = \frac{1}{2} + \frac{1}{2} = 1$.

**Remarque.** Si $f$ est continue et impaire sur un intervalle symétrique $[-a\,;\,a]$, alors $\int_{-a}^a f(x)\,\mathrm{d}x = 0$ ; si $f$ est paire, $\int_{-a}^a f(x)\,\mathrm{d}x = 2\int_0^a f(x)\,\mathrm{d}x$. Ces propriétés simplifient de nombreux calculs lorsqu'elles s'appliquent.

**Aire entre deux courbes et valeur moyenne.** Dans un repère orthonormé, l'unité d'aire (u.a.) est l'aire du carré de côté $1$. Si $f \ge 0$ sur $[a\,;\,b]$, l'aire du domaine situé sous la courbe de $f$, au-dessus de l'axe des abscisses et entre les droites d'équation $x = a$ et $x = b$ vaut $\mathcal{A} = \int_a^b f(x)\,\mathrm{d}x$ u.a. Plus généralement, l'aire entre la courbe de $f$ et l'axe des abscisses sur $[a\,;\,b]$ est $\int_a^b \lvert f(x) \rvert\,\mathrm{d}x$ : une intégrale peut être négative et ne représente une aire que si $f \ge 0$.

Si $f \ge g$ sur $[a\,;\,b]$, l'aire du domaine délimité par les courbes de $f$ et de $g$ et les droites d'équation $x = a$ et $x = b$ est
$$\mathcal{A} = \int_a^b \big(f(x) - g(x)\big)\,\mathrm{d}x \quad (\text{en u.a.}).$$
Si les courbes se croisent à l'intérieur de $[a\,;\,b]$, on partage l'intervalle par la relation de Chasles et, sur chaque morceau, on intègre la plus grande fonction moins la plus petite.

La **valeur moyenne** de $f$ sur $[a\,;\,b]$ (avec $a < b$) est le réel $\mu = \frac{1}{b-a}\int_a^b f(x)\,\mathrm{d}x$. Lorsque $f \ge 0$, $\mu$ est la hauteur du rectangle de base $[a\,;\,b]$ ayant la même aire que le domaine sous la courbe ; si $f$ est continue, il existe $c \in [a\,;\,b]$ tel que $f(c) = \mu$.

**Exemple.** 1) Aire entre les courbes de $f(x) = x^2$ et $g(x) = x$ sur $[0\,;\,1]$ : comme $x \ge x^2$ sur $[0\,;\,1]$, $\mathcal{A} = \int_0^1 (x-x^2)\,\mathrm{d}x = \left[\frac{x^2}{2} - \frac{x^3}{3}\right]_0^1 = \frac{1}{2} - \frac{1}{3} = \frac{1}{6}$ u.a. 2) Aire entre les mêmes courbes sur $\left[0\,;\,\frac{3}{2}\right]$ : les courbes se coupent en $x = 0$ et $x = 1$ ; sur $[0\,;\,1]$, $x \ge x^2$, et sur $\left[1\,;\,\frac{3}{2}\right]$, $x^2 \ge x$. Donc $\mathcal{A} = \int_0^1 (x-x^2)\,\mathrm{d}x + \int_1^{3/2} (x^2-x)\,\mathrm{d}x = \frac{1}{6} + \left[\frac{x^3}{3} - \frac{x^2}{2}\right]_1^{3/2} = \frac{1}{6} + \left(0 - \left(-\frac{1}{6}\right)\right) = \frac{1}{3}$ u.a. 3) Valeur moyenne de $f(x) = \frac{1}{x}$ sur $[1\,;\,\mathrm{e}]$ : $\int_1^{\mathrm{e}} \frac{1}{x}\,\mathrm{d}x = \big[\ln x\big]_1^{\mathrm{e}} = 1$, donc $\mu = \frac{1}{\mathrm{e}-1}$.

**Méthode pratique.** Pour calculer une intégrale : 1. vérifier la continuité de $f$ sur $[a\,;\,b]$ ; 2. reconnaître une primitive immédiate ou une forme composée ; 3. écrire $\big[F(x)\big]_a^b$ et évaluer $F(b) - F(a)$. Pour une aire : faire un schéma, déterminer les points d'intersection, découper l'intervalle pour que l'ordre des courbes soit constant, intégrer la plus grande fonction moins la plus petite et vérifier que le résultat est positif. Pour une valeur moyenne : diviser l'intégrale par $b-a$.

**Encadrer une intégrale.** Les propriétés de positivité et d'ordre permettent d'encadrer une intégrale sans calculer de primitive. Pour $a \le b$, si $m \le f(x) \le M$ pour tout $x \in [a\,;\,b]$, alors
$$m(b-a) \le \int_a^b f(x)\,\mathrm{d}x \le M(b-a),$$
et la valeur moyenne $\mu$ de $f$ sur $[a\,;\,b]$ vérifie $m \le \mu \le M$. Pour $a \le b$, l'inégalité triangulaire pour les intégrales s'écrit
$$\left\lvert \int_a^b f(x)\,\mathrm{d}x \right\rvert \le \int_a^b \lvert f(x) \rvert\,\mathrm{d}x.$$
Ces résultats découlent de la linéarité, de la positivité et de la croissance de l'intégrale : par exemple, $-\lvert f \rvert \le f \le \lvert f \rvert$ donne l'inégalité triangulaire par intégration.

**Exemple.** 1) Encadrons $I = \int_0^1 \mathrm{e}^{-x^2}\,\mathrm{d}x$. Pour $x \in [0\,;\,1]$, on a $0 \le x^2 \le 1$, donc $-1 \le -x^2 \le 0$, et par décroissance de l'exponentielle $\mathrm{e}^{-1} \le \mathrm{e}^{-x^2} \le 1$. En intégrant sur $[0\,;\,1]$, on obtient $\frac{1}{\mathrm{e}} \le I \le 1$. 2) Encadrons $J = \int_0^1 \frac{1}{1+x^2}\,\mathrm{d}x$. Pour $x \in [0\,;\,1]$, on a $1 - x^2 \le \frac{1}{1+x^2} \le 1 - \frac{x^2}{2}$ : la première inégalité vient de $\frac{1}{1+x^2} = 1 - \frac{x^2}{1+x^2}$ et de $\frac{1}{1+x^2} \le 1$, la seconde de $\left(1 - \frac{x^2}{2}\right)(1+x^2) = 1 + \frac{x^2}{2} - \frac{x^4}{2} \ge 1$ sur $[0\,;\,1]$. En intégrant, $\int_0^1 (1-x^2)\,\mathrm{d}x = \frac{2}{3}$ et $\int_0^1 \left(1 - \frac{x^2}{2}\right)\mathrm{d}x = \frac{5}{6}$, donc $\frac{2}{3} \le J \le \frac{5}{6}$. 3) Pour $x \in [1\,;\,2]$, $\frac{1}{2} \le \frac{1}{x} \le 1$, donc $\frac{1}{2} \le \int_1^2 \frac{1}{x}\,\mathrm{d}x = \ln 2 \le 1$. 4) L'inégalité triangulaire peut être stricte : $\int_0^{2\pi} \sin x\,\mathrm{d}x = 0$, tandis que $\int_0^{2\pi} \lvert \sin x \rvert\,\mathrm{d}x = 4$.

**Intégrer par parties.** Si $u$ et $v$ sont deux fonctions dérivables sur $[a\,;\,b]$, dont les dérivées $u'$ et $v'$ sont continues sur $[a\,;\,b]$, alors
$$\int_a^b u(x)v'(x)\,\mathrm{d}x = \big[u(x)v(x)\big]_a^b - \int_a^b u'(x)v(x)\,\mathrm{d}x.$$
Cette formule s'obtient en intégrant la formule de dérivation d'un produit : $(uv)' = u'v + uv'$, donc $\big[uv\big]_a^b = \int_a^b u'v + \int_a^b uv'$, et en isolant $\int_a^b uv'$. Le principe est d'échanger le produit $uv'$ contre $u'v$ : on choisit $u$ de sorte que $u'$ soit plus simple que $u$ (souvent un polynôme, ou $\ln x$), et $v'$ de sorte que l'on sache trouver une primitive $v$ facilement (exponentielle, sinus, cosinus, constante $1$). La constante de $v$ est inutile : on prend la primitive la plus simple.

**Exemple.** 1) $I = \int_1^{\mathrm{e}} \ln x\,\mathrm{d}x$ : on pose $u(x) = \ln x$, $u'(x) = \frac{1}{x}$, et $v'(x) = 1$, $v(x) = x$. Alors $I = \big[x\ln x\big]_1^{\mathrm{e}} - \int_1^{\mathrm{e}} x \times \frac{1}{x}\,\mathrm{d}x = (\mathrm{e}\ln\mathrm{e} - 1\ln 1) - \int_1^{\mathrm{e}} 1\,\mathrm{d}x = \mathrm{e} - (\mathrm{e}-1) = 1$. 2) $J = \int_0^1 x\mathrm{e}^x\,\mathrm{d}x$ : avec $u(x) = x$, $u'(x) = 1$ et $v'(x) = \mathrm{e}^x$, $v(x) = \mathrm{e}^x$, on obtient $J = \big[x\mathrm{e}^x\big]_0^1 - \int_0^1 \mathrm{e}^x\,\mathrm{d}x = \mathrm{e} - (\mathrm{e}-1) = 1$. 3) $K = \int_0^{\pi} x\sin x\,\mathrm{d}x$ : avec $u(x) = x$ et $v'(x) = \sin x$, donc $v(x) = -\cos x$, on obtient $K = \big[-x\cos x\big]_0^{\pi} + \int_0^{\pi} \cos x\,\mathrm{d}x = \pi + \big[\sin x\big]_0^{\pi} = \pi$. 4) $L = \int_1^{\mathrm{e}} x\ln x\,\mathrm{d}x$ : avec $u(x) = \ln x$, $u'(x) = \frac{1}{x}$ et $v'(x) = x$, $v(x) = \frac{x^2}{2}$, on obtient $L = \left[\frac{x^2}{2}\ln x\right]_1^{\mathrm{e}} - \int_1^{\mathrm{e}} \frac{x^2}{2} \times \frac{1}{x}\,\mathrm{d}x = \frac{\mathrm{e}^2}{2} - \frac{1}{2}\int_1^{\mathrm{e}} x\,\mathrm{d}x = \frac{\mathrm{e}^2}{2} - \frac{\mathrm{e}^2-1}{4} = \frac{\mathrm{e}^2+1}{4}$.

**Pièges à éviter.** Oublier le signe moins ou d'évaluer le terme $\big[uv\big]_a^b$ entre $a$ et $b$ ; choisir $u$ et $v'$ à l'envers (pour $\int_1^{\mathrm{e}} \ln x\,\mathrm{d}x$, on ne connaît pas de primitive de $\ln x$ permettant de poser $v' = \ln x$ ; pour $\int_0^1 x\mathrm{e}^x\,\mathrm{d}x$, prendre $u = \mathrm{e}^x$ et $v' = x$ conduit à $\int_0^1 \frac{x^2}{2}\mathrm{e}^x\,\mathrm{d}x$, plus compliqué) ; se tromper de signe en primitivant $\sin x$ ($v = -\cos x$) ; écrire $\int_a^b f = F(a) - F(b)$ au lieu de $F(b) - F(a)$ ; oublier que $\int_a^b f$ peut être négative et que l'aire est $\int_a^b \lvert f \rvert$ ; oublier de découper l'intervalle lorsque les courbes se croisent ou de diviser par $b-a$ pour la valeur moyenne ; utiliser une primitive non définie sur tout $[a\,;\,b]$, par exemple $\ln x$ pour $x \le 0$ ; oublier que la positivité et la croissance de l'intégrale supposent $a \le b$.`,
  },
  "tle-limites-fonctions-methodes": {
    title: r`Méthodes : calculer et comparer des limites de fonctions`,
    kind: "cours",
    body: r`**Lever une indétermination en l'infini.** Aux bornes du domaine, les règles opératoires sur les limites peuvent conduire aux formes indéterminées $\frac{\infty}{\infty}$, $\frac{0}{0}$, $\infty - \infty$ et $0 \times \infty$. En $+\infty$ ou en $-\infty$, une fonction polynôme a la même limite que son terme de plus haut degré, et une fonction rationnelle a la même limite que le quotient des termes de plus haut degré de son numérateur et de son dénominateur. La méthode consiste à factoriser par ce terme dominant. Pour $x \neq 0$,
$$\frac{3x^2 - x + 1}{2x^2 + 5x} = \frac{x^2\left(3 - \frac{1}{x} + \frac{1}{x^2}\right)}{x^2\left(2 + \frac{5}{x}\right)} = \frac{3 - \frac{1}{x} + \frac{1}{x^2}}{2 + \frac{5}{x}},$$
donc la limite en $+\infty$ comme en $-\infty$ vaut $\frac{3}{2}$. Pour $2x^3 - x^2 + 1 = x^3\left(2 - \frac{1}{x} + \frac{1}{x^3}\right)$, la limite en $+\infty$ est $+\infty$ et la limite en $-\infty$ est $-\infty$.

**Exemple.** Soit $f(x) = \frac{2x + 1}{\sqrt{x^2 + 3}}$. En $+\infty$, on factorise par $x$ au numérateur et par $\sqrt{x^2} = x$ au dénominateur, d'où $\lim_{x\to+\infty} f(x) = 2$. En $-\infty$, il faut prendre garde au signe : pour $x < 0$, $\sqrt{x^2 + 3} = \lvert x \rvert \sqrt{1 + \frac{3}{x^2}} = -x\sqrt{1 + \frac{3}{x^2}}$, donc
$$f(x) = \frac{x\left(2 + \frac{1}{x}\right)}{-x\sqrt{1 + \frac{3}{x^2}}} = -\frac{2 + \frac{1}{x}}{\sqrt{1 + \frac{3}{x^2}}},$$
d'où $\lim_{x\to-\infty} f(x) = -2$. La droite $y = 2$ est asymptote horizontale en $+\infty$ et la droite $y = -2$ en $-\infty$.

**Lever une indétermination en un point.** En un réel $a$, une forme $\frac{0}{0}$ signale souvent un facteur commun $(x-a)$ ou une quantité conjuguée. Pour une fonction rationnelle, on factorise numérateur et dénominateur par $(x-a)$ :
$$\lim_{x\to 2} \frac{x^2 - 3x + 2}{x^2 - 4} = \lim_{x\to 2} \frac{(x-1)(x-2)}{(x+2)(x-2)} = \lim_{x\to 2} \frac{x-1}{x+2} = \frac{1}{4}.$$
Pour une différence de racines carrées, on multiplie par l'expression conjuguée. Ainsi, pour $x \neq 3$,
$$\frac{\sqrt{x+1} - 2}{x - 3} = \frac{(\sqrt{x+1} - 2)(\sqrt{x+1} + 2)}{(x-3)(\sqrt{x+1} + 2)} = \frac{x - 3}{(x-3)(\sqrt{x+1} + 2)} = \frac{1}{\sqrt{x+1} + 2},$$
qui tend vers $\frac{1}{4}$ quand $x \to 3$. Une forme $\infty - \infty$ en un point se traite en mettant au même dénominateur : pour $x \neq 2$,
$$\frac{1}{x-2} - \frac{4}{x^2-4} = \frac{x+2-4}{(x-2)(x+2)} = \frac{1}{x+2},$$
donc la limite en $2$ vaut $\frac{1}{4}$. Enfin, le taux d'accroissement $\frac{f(a+h) - f(a)}{h}$ lève l'indétermination quand $f$ est dérivable en $a$ : $\lim_{h\to 0} \frac{(1+h)^{10} - 1}{h} = 10$.

**Exemple.** Calculons $\lim_{x\to 0} \frac{\sqrt{1+x} - \sqrt{1-x}}{x}$. En multipliant par l'expression conjuguée $\sqrt{1+x} + \sqrt{1-x}$, on obtient pour $x \neq 0$ :
$$\frac{(\sqrt{1+x} - \sqrt{1-x})(\sqrt{1+x} + \sqrt{1-x})}{x(\sqrt{1+x} + \sqrt{1-x})} = \frac{(1+x) - (1-x)}{x(\sqrt{1+x} + \sqrt{1-x})} = \frac{2}{\sqrt{1+x} + \sqrt{1-x}},$$
qui tend vers $\frac{2}{2} = 1$ quand $x \to 0$. De même, $\lim_{x\to 0} \frac{\sqrt{1+x} - 1}{x} = \lim_{x\to 0} \frac{1}{\sqrt{1+x} + 1} = \frac{1}{2}$.

**Croissances comparées et composition.** Les croissances comparées lèvent les indéterminations mêlant puissances, logarithmes et exponentielles. Pour tout réel $a > 0$ :
$$\lim_{x\to+\infty} \frac{e^x}{x^a} = +\infty, \qquad \lim_{x\to+\infty} \frac{\ln x}{x^a} = 0, \qquad \lim_{x\to 0^+} x^a \ln x = 0.$$
En particulier $\lim_{x\to+\infty} \frac{e^x}{x} = +\infty$ et $\lim_{x\to+\infty} \frac{\ln x}{x} = 0$. On combine ces limites avec la composition : si $\lim_{x\to a} u(x) = b$ et $\lim_{t\to b} f(t) = c$, alors $\lim_{x\to a} f(u(x)) = c$ dès que $u(x) \neq b$ au voisinage de $a$ lorsque $b$ est fini, ou lorsque $f$ est continue en $b$ ; le résultat vaut aussi lorsque $b = \pm\infty$. Ainsi $\lim_{x\to+\infty} \cos\left(\frac{1}{x}\right) = \cos 0 = 1$ par continuité de $\cos$ en $0$, et $\lim_{x\to 0^+} e^{1/x} = +\infty$ car $\frac{1}{x} \to +\infty$ puis $e^t \to +\infty$.

**Exemple.** Soit $f(x) = \frac{e^x - x^2}{x}$. On écrit $f(x) = \frac{e^x}{x}\left(1 - \frac{x^2}{e^x}\right)$. Or $\frac{e^x}{x} \to +\infty$ et, par croissances comparées, $\frac{e^x}{x^2} \to +\infty$ donc $\frac{x^2}{e^x} \to 0$. Le facteur entre parenthèses tend vers $1$, d'où $\lim_{x\to+\infty} f(x) = +\infty$. De même, $\lim_{x\to+\infty} \frac{\ln x}{x^2 + 1} = \lim_{x\to+\infty} \frac{\ln x}{x} \cdot \frac{x}{x^2+1} = 0 \times 0 = 0$. Enfin, pour $x > 0$, $x\ln x = -\frac{\ln(1/x)}{1/x}$ ; en posant $t = 1/x$, on a $t \to +\infty$ et $\frac{\ln t}{t} \to 0$, donc $\lim_{x\to 0^+} x\ln x = 0$.

**Théorèmes de comparaison, gendarmes et asymptotes.** Les théorèmes de comparaison pour les fonctions s'énoncent pour $x$ tendant vers $a$, réel ou infini. Si $f(x) \ge g(x)$ au voisinage de $a$ et $\lim_a g = +\infty$, alors $\lim_a f = +\infty$ ; si $f(x) \le g(x)$ et $\lim_a g = -\infty$, alors $\lim_a f = -\infty$. Le théorème des gendarmes affirme que si $g(x) \le f(x) \le h(x)$ au voisinage de $a$ et si $\lim_a g = \lim_a h = \ell$, alors $\lim_a f = \ell$. En particulier, si $\lvert f(x) - \ell \rvert \le \varphi(x)$ avec $\lim_a \varphi = 0$, alors $\lim_a f = \ell$. Ces théorèmes précisent aussi la position d'une courbe par rapport à une asymptote : la droite $y = ax + b$ est asymptote oblique à la courbe de $f$ en $+\infty$ si $\lim_{x\to+\infty} \bigl(f(x) - (ax+b)\bigr) = 0$, et le signe de $f(x) - (ax+b)$ indique si la courbe est au-dessus ou en dessous de l'asymptote.

**Exemple.** Pour $f(x) = \frac{\sin x}{x}$ sur $]0, +\infty[$, on a $\lvert f(x) \rvert \le \frac{1}{x}$, donc $\lim_{x\to+\infty} f(x) = 0$ par gendarmes : la droite $y = 0$ est asymptote horizontale. Pour $g(x) = \frac{2x^2 + 3x - 1}{x - 1}$, la division euclidienne donne $2x^2 + 3x - 1 = (x-1)(2x+5) + 4$, donc $g(x) = 2x + 5 + \frac{4}{x-1}$. Comme $\frac{4}{x-1} \to 0$ en $+\infty$ et en $-\infty$, la droite $y = 2x + 5$ est asymptote oblique des deux côtés ; de plus $g(x) - (2x+5)$ est du signe de $x - 1$, donc la courbe est au-dessus de l'asymptote pour $x > 1$ et en dessous pour $x < 1$. Enfin $x = 1$ est asymptote verticale, avec $\lim_{x\to 1^+} g(x) = +\infty$ et $\lim_{x\to 1^-} g(x) = -\infty$.

**Méthode pratique.** 1. Identifier la forme et repérer une éventuelle indétermination. 2. En l'infini : factoriser par le terme dominant, en surveillant le signe de la variable quand elle tend vers $-\infty$. 3. En un point : factoriser par $(x-a)$, multiplier par l'expression conjuguée, mettre au même dénominateur ou reconnaître un taux d'accroissement. 4. Pour un mélange puissances, logarithmes, exponentielles : utiliser les croissances comparées puis la composition. 5. Pour comparer ou encadrer : appliquer les gendarmes ou les théorèmes de comparaison, puis conclure pour les asymptotes.

**Pièges à éviter.** Appliquer les règles opératoires sans repérer l'indétermination ; écrire $\frac{\infty}{\infty} = 1$ ; oublier que $\sqrt{x^2} = -x$ pour $x < 0$ ; composer avec $f$ non continue en $b$ sans vérifier que $u(x) \neq b$ près de $a$ ; utiliser les gendarmes sans encadrement valable au voisinage de $a$ ; conclure à une asymptote oblique alors que $f(x) - (ax+b)$ ne tend vers $0$ que d'un seul côté ; oublier que la simplification par $(x-a)$ ne rend pas la fonction définie en $a$.`,
  },
  "tle-logarithme-methodes": {
    title: r`Méthodes : manipuler ln et exp, étudier et résoudre`,
    kind: "cours",
    body: r`**Simplifier et transformer une expression avec ln et exp.** Les propriétés algébriques de $\ln$ et de $\exp$ permettent de réécrire une expression avant tout calcul. Pour $a > 0$, $b > 0$ et $n \in \mathbb{Z}$ :
$$\ln(ab) = \ln a + \ln b, \quad \ln\frac{a}{b} = \ln a - \ln b, \quad \ln(a^n) = n\ln a, \quad \ln\sqrt{a} = \frac{1}{2}\ln a.$$
Pour tous réels $x$, $y$ et tout entier $n$ :
$$\mathrm{e}^{x+y} = \mathrm{e}^x\mathrm{e}^y, \quad \mathrm{e}^{x-y} = \frac{\mathrm{e}^x}{\mathrm{e}^y}, \quad \mathrm{e}^{-x} = \frac{1}{\mathrm{e}^x}, \quad (\mathrm{e}^x)^n = \mathrm{e}^{nx}, \quad \sqrt{\mathrm{e}^x} = \mathrm{e}^{x/2}.$$
Les deux formules de réciprocité $\ln(\mathrm{e}^x) = x$ (pour tout $x \in \mathbb{R}$) et $\mathrm{e}^{\ln a} = a$ (pour tout $a > 0$) sont les outils essentiels. Retenir le principe : un logarithme transforme un produit en somme et une puissance en produit, tandis qu'une exponentielle transforme une somme en produit.

**Exemple.** Simplifions plusieurs expressions. D'une part $A = \ln 4 + 2\ln 3 - \ln 6 = \ln 4 + \ln 9 - \ln 6 = \ln\frac{4 \times 9}{6} = \ln 6$. D'autre part $B = \mathrm{e}^{2\ln 3} = (\mathrm{e}^{\ln 3})^2 = 3^2 = 9$, et $C = \mathrm{e}^{\ln 5 - \ln 2} = \frac{\mathrm{e}^{\ln 5}}{\mathrm{e}^{\ln 2}} = \frac{5}{2}$. Enfin $\ln(\mathrm{e}^2\sqrt{\mathrm{e}}) = \ln(\mathrm{e}^{2 + 1/2}) = \frac{5}{2}$. Avec des expressions littérales, $\ln(\mathrm{e}^{2x+1}) = 2x+1$ pour tout réel $x$, et $\mathrm{e}^{\ln(x^2+1)} = x^2+1$ pour tout réel $x$ car $x^2+1 > 0$. En revanche, $\ln(x^2)$ n'est défini que pour $x \ne 0$ et vaut $2\ln x$ seulement si $x > 0$.

**Résoudre une équation ou une inéquation avec ln ou exp.** Pour $A > 0$, $B > 0$ et $c \in \mathbb{R}$, les équivalences suivantes découlent de la stricte croissance et de la réciprocité de $\ln$ et de $\exp$ :
$$\ln A = c \iff A = \mathrm{e}^c, \qquad \ln A < c \iff 0 < A < \mathrm{e}^c, \qquad \ln A > c \iff A > \mathrm{e}^c.$$
Pour $c > 0$ :
$$\mathrm{e}^A = c \iff A = \ln c, \qquad \mathrm{e}^A < c \iff A < \ln c, \qquad \mathrm{e}^A > c \iff A > \ln c.$$
Pour $c \le 0$, l'équation $\mathrm{e}^A = c$ n'a pas de solution et l'inéquation $\mathrm{e}^A > c$ est toujours vraie. Enfin $\ln A = \ln B \iff A = B$ (avec $A > 0$, $B > 0$) et $\mathrm{e}^A = \mathrm{e}^B \iff A = B$. Lorsque l'inconnue apparaît en exposant, le changement de variable $X = \mathrm{e}^x$ (avec $X > 0$) ramène souvent à une équation du second degré.

**Exemple.** Résolvons trois équations ou inéquations. 1) $\mathrm{e}^{2x} - \mathrm{e}^x - 6 = 0$ : en posant $X = \mathrm{e}^x > 0$, on obtient $X^2 - X - 6 = 0$, soit $(X-3)(X+2) = 0$. La racine $X = -2$ est rejetée, donc $\mathrm{e}^x = 3$ et $x = \ln 3$ ; l'ensemble des solutions est $\{\ln 3\}$. 2) $\ln(3-x) \le 0$ : le domaine est $x < 3$. Sur cet intervalle, l'inéquation équivaut à $\ln(3-x) \le \ln 1$, soit $0 < 3-x \le 1$, c'est-à-dire $2 \le x < 3$. L'ensemble des solutions est donc $[2\,;\,3[$. 3) $\mathrm{e}^{2x+1} > 5$ équivaut à $2x+1 > \ln 5$, soit $x > \frac{\ln 5 - 1}{2}$ ; l'ensemble des solutions est $]\frac{\ln 5 - 1}{2}\,;\,+\infty[$.

**Méthode pratique.** Pour résoudre une équation ou une inéquation avec $\ln$ ou $\exp$ : 1. écrire les conditions d'existence (tout argument d'un logarithme doit être strictement positif) et déterminer le domaine de l'équation ; 2. regrouper les logarithmes en un seul $\ln$ ou isoler l'exponentielle ; 3. appliquer la réciproque en utilisant les équivalences ci-dessus, en respectant le sens de l'inégalité puisque $\ln$ et $\exp$ sont strictement croissantes ; 4. résoudre l'équation ou l'inéquation algébrique obtenue ; 5. intersecter avec le domaine et vérifier chaque solution trouvée (un argument de $\ln$ doit rester strictement positif).

**Lever une indétermination avec les croissances comparées.** Les limites de référence du logarithme et de l'exponentielle sont :
$$\lim_{x \to 0^+} \ln x = -\infty, \quad \lim_{x \to +\infty} \ln x = +\infty, \quad \lim_{x \to -\infty} \mathrm{e}^x = 0, \quad \lim_{x \to +\infty} \mathrm{e}^x = +\infty.$$
Les théorèmes de **croissances comparées** affirment que, pour tout entier $n \ge 1$,
$$\lim_{x \to +\infty} \frac{\ln x}{x^n} = 0, \qquad \lim_{x \to +\infty} \frac{(\ln x)^n}{x} = 0, \qquad \lim_{x \to +\infty} \frac{\mathrm{e}^x}{x^n} = +\infty, \qquad \lim_{x \to -\infty} x^n\mathrm{e}^x = 0.$$
Par changement de variable $t = -x$ ou $t = \frac{1}{x}$, on en déduit également $\lim_{x \to 0^+} x^n\ln x = 0$ et $\lim_{x \to 0^+} x\ln x = 0$. On retient que, en $+\infty$, l'exponentielle l'emporte sur toute puissance, qui l'emporte sur le logarithme ; le logarithme croît donc moins vite que toute puissance positive. Enfin, les taux d'accroissement en $0$ donnent $\lim_{x \to 0} \frac{\ln(1+x)}{x} = 1$ et $\lim_{x \to 0} \frac{\mathrm{e}^x - 1}{x} = 1$.

**Exemple.** Calculons plusieurs limites. 1) $\lim_{x \to +\infty} \frac{\ln x}{x^2} = 0$ par croissances comparées, et $\lim_{x \to +\infty} \frac{\ln x}{x^2+1} = \lim_{x \to +\infty} \frac{\ln x}{x^2} \times \frac{x^2}{x^2+1} = 0 \times 1 = 0$. 2) $\lim_{x \to +\infty} (x - \ln x) = \lim_{x \to +\infty} x\left(1 - \frac{\ln x}{x}\right) = +\infty$, car $x \to +\infty$ et la parenthèse tend vers $1$. De même $\lim_{x \to +\infty} (\mathrm{e}^x - x) = \lim_{x \to +\infty} \mathrm{e}^x\left(1 - \frac{x}{\mathrm{e}^x}\right) = +\infty$. 3) $\lim_{x \to 0^+} x\ln x$ : en posant $t = -\ln x$, donc $x = \mathrm{e}^{-t}$ et $t \to +\infty$, on obtient $x\ln x = -t\mathrm{e}^{-t} = -\frac{t}{\mathrm{e}^t}$, qui tend vers $0$. 4) $\lim_{x \to 0} \frac{\ln(1+3x)}{x} = \lim_{x \to 0} 3\cdot\frac{\ln(1+3x)}{3x} = 3$, et de même $\lim_{x \to 0} \frac{\mathrm{e}^{2x}-1}{x} = 2$.

**Étudier une fonction contenant un logarithme ou une exponentielle.** L'étude repose sur les formules de dérivation : si $u$ est dérivable et strictement positive sur un intervalle $I$, alors $\left(\ln u\right)' = \frac{u'}{u}$ sur $I$ ; si $u$ est dérivable sur $I$, alors $\left(\mathrm{e}^u\right)' = u'\mathrm{e}^u$ sur $I$. On suit le schéma habituel : domaine de définition, limites aux bornes (souvent avec les croissances comparées), calcul de la dérivée, étude du signe de la dérivée (factoriser et séparer le signe de chaque facteur), tableau de variations, puis exploité éventuelle de la question (extremum, position relative, nombre de solutions de $f(x) = k$).

**Exemple.** Soit $f(x) = x - \ln x$ sur $]0\,;\,+\infty[$. On a $\lim_{x \to 0^+} f(x) = +\infty$ (car $-\ln x \to +\infty$) et $\lim_{x \to +\infty} f(x) = \lim_{x \to +\infty} x\left(1 - \frac{\ln x}{x}\right) = +\infty$. La fonction est dérivable sur $]0\,;\,+\infty[$ et $f'(x) = 1 - \frac{1}{x} = \frac{x-1}{x}$. Sur $]0\,;\,+\infty[$, $f'(x)$ a le signe de $x-1$ : négatif sur $]0\,;\,1[$, positif sur $]1\,;\,+\infty[$, nul en $1$. Donc $f$ décroît sur $]0\,;\,1]$ et croît sur $[1\,;\,+\infty[$, et son minimum est $f(1) = 1$. On en déduit que $f(x) \ge 1$ pour tout $x > 0$, c'est-à-dire $\ln x \le x - 1$, avec égalité si et seulement si $x = 1$.

**Exemple.** Soit $g(x) = \frac{\ln x}{x}$ sur $]0\,;\,+\infty[$. On a $\lim_{x \to 0^+} g(x) = -\infty$ ($\ln x \to -\infty$ et $\frac{1}{x} \to +\infty$) et $\lim_{x \to +\infty} g(x) = 0$ par croissances comparées. La dérivée vaut $g'(x) = \frac{\frac{1}{x}\cdot x - \ln x \cdot 1}{x^2} = \frac{1 - \ln x}{x^2}$. Le dénominateur étant strictement positif, $g'(x) > 0 \iff \ln x < 1 \iff x < \mathrm{e}$. Ainsi $g$ croît sur $]0\,;\,\mathrm{e}]$, décroît sur $[\mathrm{e}\,;\,+\infty[$ et atteint son maximum $g(\mathrm{e}) = \frac{1}{\mathrm{e}}$. Par conséquent $\frac{\ln x}{x} \le \frac{1}{\mathrm{e}}$ pour tout $x > 0$.

**Méthode pratique.** Pour conduire l'étude complète d'une fonction $f$ contenant $\ln u$ ou $\mathrm{e}^u$ : 1. déterminer le domaine en résolvant $u(x) > 0$ pour $\ln u$ ; 2. calculer les limites aux bornes du domaine, en factorisant le terme dominant et en appliquant les croissances comparées ; 3. dériver en précisant l'intervalle de validité, avec $\left(\ln u\right)' = \frac{u'}{u}$ et $\left(\mathrm{e}^u\right)' = u'\mathrm{e}^u$ ; 4. dresser le tableau de signes de $f'$, puis le tableau de variations avec les valeurs remarquables et les extrema ; 5. exploiter les résultats pour résoudre une inéquation, comparer deux fonctions ou discuter le nombre de solutions de $f(x) = k$ à l'aide du tableau de variations et du théorème des valeurs intermédiaires.

**Pièges à éviter.** Écrire $\ln(a+b) = \ln a + \ln b$ ou $\ln(ab) = \ln a \cdot \ln b$ ; oublier le domaine ($x > 0$ pour $\ln x$, $u(x) > 0$ pour $\ln u(x)$) et conserver une solution parasite ; écrire $\ln(x^2) = 2\ln x$ pour $x < 0$ ; oublier que $\mathrm{e}^A < c$ n'admet de solution que pour $c > 0$ et se traite par comparaison avec $\ln c$ ; multiplier une inéquation par $\ln x$ sans discuter le signe de $\ln x$ ; croire que $\frac{\ln x}{x} \to +\infty$ en $+\infty$ (la limite est $0$) ; oublier le facteur $u'$ en dérivant $\ln u$ ou $\mathrm{e}^u$ ; écrire $\left(\ln u\right)' = \frac{1}{u}$ au lieu de $\frac{u'}{u}$ ; conclure sans avoir levé l'indétermination ($0 \times \infty$, $\frac{\infty}{\infty}$, $+\infty - \infty$).`,
  },
  "tle-logarithme-reciproques": {
    title: r`Fonctions réciproques : de l'exponentielle au logarithme`,
    kind: "cours",
    body: r`**Fonction réciproque et symétrie des courbes.** Soit $f$ une fonction définie sur un intervalle $I$ et $J = f(I)$ son image. On dit que $f$ réalise une bijection de $I$ sur $J$ si, pour tout $y \in J$, l'équation $f(x) = y$ admet exactement une solution $x$ dans $I$. La fonction réciproque de $f$, notée $f^{-1}$, est alors la fonction définie sur $J$ qui, à tout $y \in J$, associe cet unique $x \in I$. Autrement dit,
$$y = f(x) \iff x = f^{-1}(y) \qquad (x \in I,\ y \in J),$$
ce qui équivaut à $f^{-1}(f(x)) = x$ pour tout $x \in I$ et $f(f^{-1}(y)) = y$ pour tout $y \in J$. La réciproque échange domaine et image : $f^{-1}$ est définie sur $J = f(I)$ et $f^{-1}(J) = I$.

**Démonstration.** Dans un repère orthonormé, soit $M$ le point de la courbe de $f$ de coordonnées $(x\,;\,f(x))$. Comme $f(x) = y$ équivaut à $x = f^{-1}(y)$, le point $M'$ de coordonnées $(y\,;\,x) = (f(x)\,;\,f^{-1}(f(x)))$ appartient à la courbe de $f^{-1}$. Le milieu de $MM'$ a pour coordonnées $(\frac{x+y}{2}\,;\,\frac{x+y}{2})$, il appartient donc à la droite d'équation $y = x$. De plus, le vecteur $\overrightarrow{MM'}$ a pour coordonnées $(y-x\,;\,x-y)$, et son produit scalaire avec le vecteur $(1\,;\,1)$ directeur de cette droite vaut $(y-x) + (x-y) = 0$ : la droite $(MM')$ est perpendiculaire à la droite d'équation $y = x$. Ainsi $M'$ est le symétrique de $M$ par rapport à la droite d'équation $y = x$. Les courbes de $f$ et de $f^{-1}$ sont donc symétriques par rapport à cette droite.

**Exemple.** La fonction $f(x) = x^2$ est une bijection de $[0\,;\,+\infty[$ sur $[0\,;\,+\infty[$ : tout $y \ge 0$ admet l'unique antécédent $x = \sqrt{y}$. Sa réciproque est donc $f^{-1}(y) = \sqrt{y}$ ; la demi-parabole et la demi-courbe racine carrée sont symétriques par rapport à la droite d'équation $y = x$. Pour $f(x) = 2x+3$ sur $\mathbb{R}$, on résout $y = 2x+3$ et on obtient $x = \frac{y-3}{2}$ : la réciproque est $f^{-1}(y) = \frac{y-3}{2}$, et l'on vérifie $f^{-1}(f(x)) = \frac{2x+3-3}{2} = x$ ainsi que $f(1) = 5$ et $f^{-1}(5) = 1$.

**Existence d'une réciproque pour une fonction continue strictement monotone.** Soit $f$ une fonction continue et strictement monotone sur un intervalle $I$. Alors $f$ réalise une bijection de $I$ sur l'intervalle $J = f(I)$, et sa fonction réciproque $f^{-1}$ est continue sur $J$ et strictement monotone sur $J$, avec le même sens de variation que $f$ : si $f$ est strictement croissante, $f^{-1}$ l'est aussi ; si $f$ est strictement décroissante, $f^{-1}$ l'est aussi.

**Justification.** La continuité de $f$ sur l'intervalle $I$ et le théorème des valeurs intermédiaires assurent que tout réel $y$ compris entre les valeurs de $f$ aux bornes de $I$ possède au moins un antécédent dans $I$ ; la stricte monotonie assure l'unicité de cet antécédent, car deux réels distincts de $I$ ont des images strictement différentes. L'image $J = f(I)$ est donc un intervalle, et $f$ est bijective de $I$ sur $J$. Pour le sens de variation, supposons $f$ strictement croissante et prenons $y_1 < y_2$ dans $J$, d'antécédents respectifs $x_1$ et $x_2$. On ne peut pas avoir $x_1 \ge x_2$, sinon la croissance de $f$ donnerait $y_1 \ge y_2$ ; donc $x_1 < x_2$, c'est-à-dire $f^{-1}(y_1) < f^{-1}(y_2)$. Ainsi $f^{-1}$ est strictement croissante. Le cas décroissant se traite de la même manière. La continuité de la réciproque se déduit du fait qu'elle transforme un intervalle en un intervalle.

**Exemple.** La fonction $x \mapsto x^2$ n'est pas monotone sur $[-1\,;\,1]$ : le réel $\frac{1}{4}$ y admet deux antécédents, $\frac{1}{2}$ et $-\frac{1}{2}$, et elle n'est donc pas bijective sur cet intervalle. En revanche, elle est continue et strictement croissante sur $[0\,;\,+\infty[$, ce qui fournit la réciproque $x \mapsto \sqrt{x}$. La fonction $x \mapsto \frac{1}{x}$ est continue et strictement décroissante sur $]0\,;\,+\infty[$ ; elle est sa propre réciproque, et sa courbe est symétrique par rapport à la droite d'équation $y = x$.

**Le logarithme népérien comme réciproque de l'exponentielle.** La fonction exponentielle $\exp : x \mapsto \mathrm{e}^x$ est dérivable sur $\mathbb{R}$, sa dérivée est strictement positive, donc elle est strictement croissante sur $\mathbb{R}$. Ses limites vérifient $\lim_{x \to -\infty} \mathrm{e}^x = 0$ et $\lim_{x \to +\infty} \mathrm{e}^x = +\infty$. D'après le théorème précédent, elle réalise une bijection de $\mathbb{R}$ sur $]0\,;\,+\infty[$. Sa fonction réciproque est la fonction **logarithme népérien**, notée $\ln$, définie sur $]0\,;\,+\infty[$ par
$$y = \mathrm{e}^x \iff x = \ln y \qquad (x \in \mathbb{R},\ y > 0).$$
On a donc, pour tout réel $x$ et tout réel $y > 0$,
$$\ln(\mathrm{e}^x) = x \qquad\text{et}\qquad \mathrm{e}^{\ln y} = y.$$
La fonction $\ln$ est continue et strictement croissante sur $]0\,;\,+\infty[$. Deux valeurs particulières se déduisent immédiatement de la correspondance : $\ln 1 = 0$ (car $\mathrm{e}^0 = 1$) et $\ln \mathrm{e} = 1$ (car $\mathrm{e}^1 = \mathrm{e}$).

**Propriété.** Pour tout réel $x > 0$, le signe de $\ln x$ est donné par la position de $x$ par rapport à $1$ : $\ln x > 0 \iff x > 1$, $\ln x = 0 \iff x = 1$, $\ln x < 0 \iff 0 < x < 1$. En effet, puisque $\ln$ est strictement croissante et $\ln 1 = 0$, l'inégalité $x > 1$ équivaut à $\ln x > \ln 1 = 0$, et de même pour les deux autres cas. De plus, pour tous réels $a > 0$ et $b > 0$,
$$\ln a = \ln b \iff a = b, \qquad \ln a < \ln b \iff a < b,$$
car $\ln$ est strictement croissante, donc sa réciproque $\exp$ l'est aussi et conserve l'ordre.

**Exemple.** On lit directement $\ln(\mathrm{e}^5) = 5$, $\mathrm{e}^{\ln 3} = 3$ et $\ln\frac{1}{\mathrm{e}} = -1$ (car $\mathrm{e}^{-1} = \frac{1}{\mathrm{e}}$). L'équation $\mathrm{e}^x = 7$ équivaut à $x = \ln 7$, l'équation $\ln x = -2$ équivaut à $x = \mathrm{e}^{-2} = \frac{1}{\mathrm{e}^2}$, et l'inéquation $\mathrm{e}^x > 3$ équivaut, par stricte croissance de $\ln$, à $x > \ln 3$. De même, $\ln x \le 0$ équivaut à $0 < x \le 1$.

**Algèbre du logarithme déduite de la réciprocité.** Toutes les propriétés algébriques de $\ln$ se démontrent à partir de la relation $\mathrm{e}^{\ln a} = a$ et des propriétés de l'exponentielle. Soient $a > 0$ et $b > 0$, et posons $x = \ln a$, $y = \ln b$, de sorte que $a = \mathrm{e}^x$ et $b = \mathrm{e}^y$. Alors $ab = \mathrm{e}^{x+y}$, donc $\ln(ab) = x + y = \ln a + \ln b$. De même, $\frac{a}{b} = \mathrm{e}^{x-y}$ donne $\ln\frac{a}{b} = \ln a - \ln b$ ; pour tout entier relatif $n$, $a^n = \mathrm{e}^{nx}$ donne $\ln(a^n) = n\ln a$ ; enfin $\sqrt{a} = \mathrm{e}^{x/2}$ donne $\ln\sqrt{a} = \frac{1}{2}\ln a$. En particulier $\ln\frac{1}{a} = -\ln a$. Le logarithme transforme ainsi les produits en sommes, les quotients en différences et les puissances en multiplications.

**Exemple.** Simplifions $A = \ln 4 + 2\ln 3 - \ln 6$. On écrit $2\ln 3 = \ln 9$ et $\ln 4 - \ln 6 = \ln\frac{4}{6} = \ln\frac{2}{3}$, donc $A = \ln 9 + \ln\frac{2}{3} = \ln\left(9 \times \frac{2}{3}\right) = \ln 6$. Résolvons ensuite $\ln(2x-1) + \ln x = \ln 6$. L'équation n'a de sens que si $2x-1 > 0$ et $x > 0$, soit $x > \frac{1}{2}$. Sur cet intervalle, l'équation équivaut à $\ln((2x-1)x) = \ln 6$, puis à $2x^2 - x = 6$, soit $2x^2 - x - 6 = 0$. Le discriminant vaut $\Delta = 1 + 48 = 49$, les racines sont $x = \frac{1+7}{4} = 2$ et $x = \frac{1-7}{4} = -\frac{3}{2}$. Seule $x = 2$ appartient au domaine de définition ; l'ensemble des solutions est donc $\{2\}$. Vérification : $\ln(4-1) + \ln 2 = \ln 3 + \ln 2 = \ln 6$.

**Méthode pratique.** Pour manipuler ou résoudre une expression contenant $\ln$ et $\mathrm{e}$ : 1. déterminer systématiquement le domaine de définition, en imposant que tout argument d'un logarithme soit strictement positif ; 2. utiliser la réciprocité pour passer d'une écriture à l'autre : $\mathrm{e}^A = b$ (avec $b > 0$) équivaut à $A = \ln b$, et $\ln A = b$ équivaut à $A = \mathrm{e}^b$ ; 3. pour une inéquation, appliquer $\ln$ ou $\exp$ aux deux membres en conservant l'ordre, car ces deux fonctions sont strictement croissantes : $\mathrm{e}^A < \mathrm{e}^B \iff A < B$ et, pour $A > 0$ et $B > 0$, $\ln A < \ln B \iff A < B$ ; 4. regrouper les logarithmes en un seul avant de comparer, puis vérifier que chaque solution trouvée appartient au domaine.

**Pièges à éviter.** Confondre la fonction réciproque $f^{-1}$ avec l'inverse $\frac{1}{f}$ : la réciproque de $x \mapsto \mathrm{e}^x$ est $x \mapsto \ln x$, et non $x \mapsto \mathrm{e}^{-x}$ ; écrire $\ln(a+b) = \ln a + \ln b$ (la propriété ne concerne que le produit) ; oublier la condition $x > 0$ dans le domaine d'une équation ou d'une inéquation logarithmique ; écrire $\ln(x^2) = 2\ln x$ sans préciser $x > 0$ ; appliquer $\ln$ à un membre qui pourrait être négatif ou nul ; oublier que la stricte croissance de $\ln$ permet de comparer les arguments, mais seulement lorsqu'ils sont strictement positifs.`,
  },
  "tle-logique-implication": {
    title: r`Implication, réciproque, contraposée et équivalence`,
    kind: "cours",
    body: r`**Implication et condition suffisante.** Soient $P$ et $Q$ deux propositions. L'**implication** « $P$ implique $Q$ », notée $P \Rightarrow Q$, se lit aussi « si $P$ alors $Q$ », « $Q$ si $P$ » ou « $P$ seulement si $Q$ ». Elle est **fausse dans le seul cas où $P$ est vraie et $Q$ fausse** ; dans les trois autres cas (toutes deux vraies, $P$ fausse et $Q$ vraie, toutes deux fausses), elle est vraie. En particulier, lorsque l'hypothèse $P$ est fausse, l'implication est vraie quelle que soit la valeur de vérité de $Q$ : on dit qu'elle est vraie par vacuité. Cela signifie seulement que l'implication ne peut pas être mise en défaut, et non que $Q$ soit vraie.

**Vocabulaire.** Dire que $P \Rightarrow Q$ équivaut à l'une des formulations suivantes :
- $P$ est une **condition suffisante** de $Q$ : il suffit que $P$ soit vraie pour que $Q$ le soit ;
- $Q$ est une **condition nécessaire** de $P$ : il est nécessaire que $Q$ soit vraie pour que $P$ puisse l'être ; si $Q$ est fausse, alors $P$ est fausse.

La **négation** de $P \Rightarrow Q$ est la proposition « $P$ et non $Q$ ». Pour **réfuter** une implication, il faut donc exhiber une situation où $P$ est vraie et $Q$ est fausse : un tel cas est un **contre-exemple** à l'implication.

**Exemple.** Soit $n$ un entier. L'implication « si $n$ est divisible par $4$, alors $n$ est pair » est vraie : si $n=4k$ avec $k \in \mathbb{Z}$, alors $n=2(2k)$ est pair. Ici, « $n$ est divisible par $4$ » est une condition suffisante pour que $n$ soit pair, et « $n$ est pair » est une condition nécessaire pour que $n$ soit divisible par $4$.

En revanche, l'implication « si $n$ est pair, alors $n$ est divisible par $4$ » est fausse : $n=6$ est pair mais n'est pas divisible par $4$. Sa négation, « $n$ est pair et $n$ n'est pas divisible par $4$ », est donc vraie pour $n=6$.

**Remarque.** Une implication n'affirme pas que son hypothèse soit vraie. La proposition « pour tout réel $x$, si $x^2=-1$ alors $x=0$ » est vraie, car aucun réel ne vérifie $x^2=-1$ : l'implication ne présente aucune faiblesse. En revanche, on ne peut pas en déduire que $0$ vérifie $x^2=-1$. Dans une démonstration, on ne suppose l'hypothèse vraie que le temps du raisonnement, pour en tirer des conséquences.

**Réciproque et contraposée d'une implication.** Soit l'implication $P \Rightarrow Q$.
- Sa **réciproque** est l'implication $Q \Rightarrow P$.
- Sa **contraposée** est l'implication $(\text{non } Q) \Rightarrow (\text{non } P)$.

**Propriété.** Une implication et sa contraposée ont toujours la même valeur de vérité : elles sont logiquement équivalentes. En revanche, une implication et sa réciproque peuvent avoir des valeurs de vérité différentes.

**Justification.** L'implication $P \Rightarrow Q$ est fausse exactement lorsque $P$ est vraie et $Q$ est fausse, c'est-à-dire lorsque non $Q$ est vraie et non $P$ est fausse. C'est précisément la seule situation où la contraposée $(\text{non } Q) \Rightarrow (\text{non } P)$ est fausse. Les deux implications sont donc fausses dans les mêmes cas, et vraies dans les mêmes cas. Pour la réciproque, il suffit d'un cas où $P$ est vraie et $Q$ fausse : l'implication initiale est fausse, tandis que sa réciproque, dont l'hypothèse $Q$ est fausse, est vraie.

**Exemple.** L'implication « si $n$ est divisible par $4$, alors $n$ est pair » est vraie. Sa contraposée est « si $n$ n'est pas pair, alors $n$ n'est pas divisible par $4$ », soit « si $n$ est impair, alors $n$ n'est pas divisible par $4$ » : elle est vraie elle aussi. Sa réciproque « si $n$ est pair, alors $n$ est divisible par $4$ » est fausse, comme le montre $n=6$.

**Exemple.** Pour un réel $x$, l'implication « si $x \ge 2$, alors $x^2 \ge 4$ » est vraie. Sa contraposée « si $x^2 < 4$, alors $x < 2$ » est vraie. Sa réciproque « si $x^2 \ge 4$, alors $x \ge 2$ » est fausse : pour $x=-3$, on a $x^2=9 \ge 4$ mais $x \ge 2$ est faux.

**Attention.** La contraposée n'est pas la réciproque, et la négation d'une implication n'est ni sa réciproque ni sa contraposée. Pour obtenir la contraposée, on inverse le sens de l'implication **et** on nie les deux propositions. Pour obtenir la réciproque, on inverse le sens sans rien nier.

**Équivalence logique et conditions nécessaires et suffisantes.** Deux propositions $P$ et $Q$ sont **logiquement équivalentes**, ce que l'on note $P \Leftrightarrow Q$, lorsqu'elles ont la même valeur de vérité. Par définition,
$$P \Leftrightarrow Q \quad \text{signifie} \quad (P \Rightarrow Q) \text{ et } (Q \Rightarrow P).$$
On lit « $P$ si et seulement si $Q$ », que l'on abrège parfois en « $P$ ssi $Q$ ». Pour démontrer une équivalence, on procède donc souvent par **double implication** : on démontre d'abord $P \Rightarrow Q$, puis la réciproque $Q \Rightarrow P$. On peut aussi enchaîner des équivalences logiques justifiées, ou démontrer la contraposée dans l'un des deux sens.

**Vocabulaire.** Dire que $P \Leftrightarrow Q$ équivaut à dire que $P$ est une **condition nécessaire et suffisante** de $Q$ (on dit aussi « il faut et il suffit que $P$ pour que $Q$ »). Attention aux deux expressions voisines : « $P$ si $Q$ » signifie $Q \Rightarrow P$, tandis que « $P$ seulement si $Q$ » signifie $P \Rightarrow Q$ ; l'équivalence affirme les deux à la fois.

**Exemple.** Pour tout réel $x$, on a l'équivalence
$$x^2 = 4 \iff x = 2 \text{ ou } x = -2.$$
En effet, si $x=2$ ou $x=-2$, alors $x^2=4$. Réciproquement, si $x^2=4$, alors $x^2-4=0$, c'est-à-dire $(x-2)(x+2)=0$, donc $x-2=0$ ou $x+2=0$, d'où $x=2$ ou $x=-2$.

**Exemple.** Pour tout entier $n$, « $n$ est impair » équivaut à « $n^2$ est impair ». Le sens direct se démontre directement : si $n=2k+1$ avec $k \in \mathbb{Z}$, alors $n^2 = 4k^2+4k+1 = 2(2k^2+2k)+1$ est impair. Le sens réciproque se démontre par contraposée : si $n$ est pair, $n=2k$, alors $n^2=4k^2=2(2k^2)$ est pair, donc « $n^2$ impair » entraîne « $n$ impair ».

**Exemple.** Pour un triangle $ABC$, les deux propriétés « le triangle $ABC$ est rectangle en $A$ » et « $BC^2 = AB^2 + AC^2$ » sont équivalentes : c'est le théorème de Pythagore et sa réciproque.

**Remarque.** Pour montrer qu'une condition n'est **pas** nécessaire, ou pas suffisante, un contre-exemple suffit. Ainsi, pour résoudre $x^2 = 4$ dans $\mathbb{R}$, la condition « $x = 2$ » est suffisante (car $2^2=4$) mais pas nécessaire (car $-2$ convient aussi). La condition « $x \in \{-2\,;\,2\}$ » est, elle, nécessaire et suffisante. Enfin, une équivalence $P \Leftrightarrow Q$ équivaut à $(\text{non } P) \Leftrightarrow (\text{non } Q)$ : on peut donc lire une équivalence dans les deux sens ou par contraposée.

**Contre-exemple et réfutation.** Pour démontrer qu'une proposition universelle « pour tout $x \in E$, $P(x)$ » est **fausse**, il suffit d'exhiber un élément $x_0 \in E$ pour lequel $P(x_0)$ est faux : cet élément est un **contre-exemple**. Un seul contre-exemple constitue une démonstration complète de la fausseté de la proposition universelle. En revanche, un exemple, ou même mille exemples vérifiés, ne démontre jamais une proposition universelle.

Pour réfuter une implication $P \Rightarrow Q$, on cherche un cas où $P$ est vraie et $Q$ est fausse : c'est sa négation, $P$ et non $Q$. Pour réfuter une équivalence $P \Leftrightarrow Q$, il suffit de réfuter l'une des deux implications : soit un cas où $P$ est vraie et $Q$ fausse, soit un cas où $Q$ est vraie et $P$ fausse.

**Exemple.** Les propositions suivantes sont fausses ; on donne un contre-exemple pour chacune.
- « Tout nombre premier est impair » : $2$ est premier et pair.
- « Pour tout réel $x$, $x^2 \ge x$ » : pour $x=\frac{1}{2}$, on a $x^2 = \frac{1}{4} < \frac{1}{2} = x$.
- « Pour tout réel $x$, si $x^2 \ge 4$, alors $x \ge 2$ » : $x=-3$ vérifie $x^2=9 \ge 4$ mais pas $x \ge 2$.

En revanche, « il existe un réel $x$ tel que $x^2+x+1 = 0$ » est une proposition **existentielle** fausse. Pour la réfuter, un contre-exemple ne suffit pas : il faut démontrer que $x^2+x+1 \ne 0$ pour tout réel $x$. Or, pour tout réel $x$,
$$x^2+x+1 = \left(x+\frac{1}{2}\right)^2 + \frac{3}{4} > 0,$$
donc l'équation n'a aucune solution réelle.

**Attention.** Un contre-exemple doit respecter toutes les hypothèses de la proposition réfutée. Pour réfuter « tout entier divisible par $4$ est pair », on ne peut pas utiliser $n=2$, qui n'est pas divisible par $4$ ; cette proposition est d'ailleurs vraie. De même, réfuter la réciproque d'une implication ne réfute pas l'implication elle-même.

**Méthode pratique.** Pour utiliser une implication ou une équivalence :
1. Avant de démontrer $P \Rightarrow Q$, écrire clairement $P$, $Q$ et leurs négations ; si la démonstration directe résiste, essayer la contraposée.
2. Pour démontrer $P \Leftrightarrow Q$, annoncer les deux sens et rédiger une implication complète pour chacun.
3. Pour réfuter une proposition universelle, chercher un objet qui satisfait toutes les hypothèses mais pas la conclusion, puis vérifier ce contre-exemple par un calcul explicite.
4. Pour traduire une phrase, repérer « si », « alors », « seulement si », « il faut », « il suffit », « si et seulement si » et écrire la flèche correspondante.

**Pièges à éviter.** Utiliser la réciproque comme si elle était acquise ; confondre contraposée et réciproque ; croire que la négation de $P \Rightarrow Q$ est $(\text{non } P) \Rightarrow (\text{non } Q)$ ou $P \Rightarrow (\text{non } Q)$ ; oublier que $P \Rightarrow Q$ est vraie quand $P$ est fausse ; confondre condition nécessaire et condition suffisante ; croire qu'un exemple démontre une propriété universelle ; réfuter une proposition existentielle par un seul cas.`,
  },
  "tle-logique-methodes": {
    title: r`Méthodes de démonstration`,
    kind: "cours",
    body: r`**Structure d'une démonstration directe.** Une démonstration mathématique est un texte qui établit la vérité d'une proposition à partir d'hypothèses et de résultats déjà connus, par une suite de déductions justifiées. La **démonstration directe** d'une implication $P \Rightarrow Q$ consiste à supposer $P$ vraie et à en déduire $Q$ par une chaîne de déductions. Pour une proposition universelle « pour tout $x \in E$, $P(x)$ », on commence par « Soit $x \in E$ un élément quelconque » : le raisonnement mené sur un $x$ arbitraire vaut alors pour tous les éléments de $E$.

Une rédaction directe soignée comporte quatre temps :
1. l'énoncé de ce que l'on suppose (les hypothèses) et de ce que l'on veut montrer (la conclusion) ;
2. l'introduction des objets : « Soit $x \in E$ », « Il existe alors $k \in \mathbb{Z}$ tel que ... » ;
3. le corps de la preuve : calculs et déductions reliés par « or », « donc », « car », chaque affirmation étant justifiée ;
4. la conclusion : « Ainsi, pour tout $x \in E$, $P(x)$. »

**Exemple.** Montrons que pour tout entier impair $n$, $n^2$ est impair. Soit $n$ un entier impair quelconque. Par définition, il existe $k \in \mathbb{Z}$ tel que $n = 2k+1$. Alors
$$n^2 = (2k+1)^2 = 4k^2+4k+1 = 2(2k^2+2k)+1.$$
Comme $2k^2+2k$ est un entier, $n^2$ est de la forme $2m+1$ avec $m \in \mathbb{Z}$ : $n^2$ est impair. On a raisonné sur un entier impair $n$ quelconque, donc la propriété est vraie pour tout entier impair $n$.

**Exemple.** Montrons que pour tous réels $a$ et $b$, $a^2+b^2 \ge 2ab$. Soient $a$ et $b$ deux réels. Le carré de tout réel est positif ou nul, donc $(a-b)^2 \ge 0$. En développant, $a^2-2ab+b^2 \ge 0$, d'où $a^2+b^2 \ge 2ab$. On remarque de plus qu'il y a égalité si et seulement si $(a-b)^2=0$, c'est-à-dire $a=b$.

**Remarque.** Une démonstration directe peut utiliser des équivalences logiques à condition de les justifier. Écrire $A \iff B$ au milieu d'une démonstration signifie que $A$ et $B$ ont même valeur de vérité et permet de passer indifféremment de l'un à l'autre ; écrire $A \Rightarrow B$ n'autorise le passage que dans un sens. Il ne faut jamais écrire une flèche d'équivalence sans avoir vérifié la réciproque.

**Raisonnement par contraposée.** Pour démontrer qu'une implication $P \Rightarrow Q$ est vraie, il suffit de démontrer sa **contraposée** $(\text{non } Q) \Rightarrow (\text{non } P)$, car une implication et sa contraposée sont logiquement équivalentes. On suppose donc que $Q$ est fausse et l'on cherche à établir que $P$ est fausse. Cette méthode est particulièrement efficace lorsque la conclusion à établir est une négation (« $n$ n'est pas divisible par ... ») ou lorsque supposer $P$ ne donne pas de prise directe.

**Exemple.** Montrons que pour tout entier $n$, si $n^2$ est pair, alors $n$ est pair. Raisonnons par contraposée : supposons que $n$ ne soit pas pair, c'est-à-dire que $n$ soit impair. Il existe $k \in \mathbb{Z}$ tel que $n=2k+1$. Alors
$$n^2 = 4k^2+4k+1 = 2(2k^2+2k)+1$$
est impair. Ainsi, « $n$ impair » entraîne « $n^2$ impair » ; par contraposée, « $n^2$ pair » entraîne « $n$ pair ». On conclut que pour tout entier $n$, si $n^2$ est pair, alors $n$ est pair.

**Exemple.** Montrons que pour tous réels $x$ et $y$, si $x+y > 2$, alors $x > 1$ ou $y > 1$. La contraposée s'énonce : si $x \le 1$ et $y \le 1$, alors $x+y \le 2$. Supposons $x \le 1$ et $y \le 1$ ; en additionnant ces deux inégalités, on obtient $x+y \le 2$. La contraposée est donc vraie, d'où l'implication initiale. Notons au passage que la négation de « $x > 1$ ou $y > 1$ » est bien « $x \le 1$ et $y \le 1$ ».

**Attention.** Pour démontrer une implication par contraposée, on ne suppose pas $P$ et non $Q$ : on suppose seulement non $Q$ et on arrive à non $P$. La conclusion attendue est la négation de l'hypothèse de départ, ce qui referme l'implication.

**Raisonnement par l'absurde.** Pour démontrer qu'une proposition $P$ est vraie, le **raisonnement par l'absurde** consiste à supposer $P$ fausse et à en déduire une contradiction, c'est-à-dire une proposition à la fois vraie et fausse. L'hypothèse « non $P$ » est alors impossible, donc $P$ est vraie. Pour démontrer une implication $P \Rightarrow Q$ par l'absurde, on suppose que $P$ est vraie et que $Q$ est fausse, et l'on cherche une contradiction. Celle-ci peut porter sur l'une des hypothèses, sur un résultat déjà démontré, sur la négation de $Q$, etc.

**Exemple.** Montrons que $\sqrt{2}$ est irrationnel, c'est-à-dire qu'il n'existe pas de nombres entiers $p$ et $q$, avec $q \ne 0$, tels que $\sqrt{2} = \frac{p}{q}$. Supposons le contraire. On peut écrire $\sqrt{2} = \frac{p}{q}$ avec $p,q \in \mathbb{Z}$, $q \ge 1$, et l'on peut choisir la fraction irréductible, c'est-à-dire $p$ et $q$ premiers entre eux. En élevant au carré, $2 = \frac{p^2}{q^2}$, donc $p^2 = 2q^2$ : $p^2$ est pair. Or, si $p$ était impair, $p^2$ serait impair ; donc $p$ est pair et s'écrit $p = 2k$ avec $k \in \mathbb{Z}$. On obtient alors $4k^2 = 2q^2$, soit $q^2 = 2k^2$, et de même $q$ est pair. Ainsi $p$ et $q$ sont tous deux divisibles par $2$, ce qui contredit le choix de la fraction irréductible. L'hypothèse est absurde, donc $\sqrt{2}$ est irrationnel.

**Exemple.** Montrons qu'il n'existe pas de plus petit nombre rationnel strictement positif. Supposons qu'il en existe un, noté $r > 0$. Alors $\frac{r}{2}$ est encore un rationnel strictement positif, et $\frac{r}{2} < r$ car $r>0$. Cela contredit la minimalité de $r$. Il n'existe donc aucun plus petit rationnel strictement positif.

**Remarque.** La démonstration par contraposée et la démonstration par l'absurde sont voisines, mais il faut savoir les distinguer. Pour prouver $P \Rightarrow Q$, la contraposée consiste à supposer non $Q$ et à démontrer directement non $P$ : la conclusion visée est connue d'avance. Le raisonnement par l'absurde consiste à supposer $P$ et non $Q$ et à chercher une contradiction, qui peut être de toute nature. De plus, l'absurde permet de démontrer des propositions qui ne sont pas des implications, par exemple une proposition négative de la forme « il n'existe pas de ... ».

**Raisonnement par disjonction de cas.** Pour démontrer une proposition « pour tout $x \in E$, $P(x)$ », on peut partager l'ensemble $E$ en plusieurs **cas** qui le recouvrent tous, puis démontrer $P(x)$ dans chaque cas. Les cas doivent être **exhaustifs** : chaque élément de $E$ appartient à au moins l'un des cas. Ils peuvent être disjoints, ce qui est plus propre, sans que ce soit obligatoire. On choisit en général un partage guidé par la structure de l'énoncé : signe d'un réel, parité d'un entier, position par rapport à un nombre. Dans la conclusion, on vérifie que tous les cas ont été traités.

**Exemple.** Démontrons que pour tous réels $x$ et $y$,
$$\lvert x+y \rvert \le \lvert x \rvert + \lvert y \rvert.$$
On distingue deux cas selon le signe du produit $xy$.
- Cas 1 : $xy \ge 0$. Alors $x$ et $y$ sont de même signe, ou l'un d'eux est nul. Si $x \ge 0$ et $y \ge 0$, alors $x+y \ge 0$ et $\lvert x+y \rvert = x+y = \lvert x \rvert + \lvert y \rvert$. Si $x \le 0$ et $y \le 0$, alors $x+y \le 0$ et $\lvert x+y \rvert = -x-y = \lvert x \rvert + \lvert y \rvert$. L'inégalité est donc une égalité dans ce cas.
- Cas 2 : $xy < 0$. Quitte à échanger $x$ et $y$, on peut supposer $x > 0$ et $y < 0$, donc $\lvert x \rvert = x$ et $\lvert y \rvert = -y$. Si $x+y \ge 0$, alors $\lvert x+y \rvert = x+y \le x+(-y) = \lvert x \rvert + \lvert y \rvert$, car $y < 0 < -y$. Si $x+y < 0$, alors $\lvert x+y \rvert = -x-y \le x-y = \lvert x \rvert + \lvert y \rvert$.

Les deux cas épuisent toutes les possibilités pour le produit $xy$, donc l'inégalité est vraie pour tous réels $x$ et $y$.

**Exemple.** Montrons que pour tout entier $n$, le reste de la division euclidienne de $n^2$ par $4$ vaut $0$ ou $1$. On distingue selon la parité de $n$.
- Si $n$ est pair, $n = 2k$, alors $n^2 = 4k^2$, donc $n^2 \equiv 0 \pmod{4}$.
- Si $n$ est impair, $n = 2k+1$, alors $n^2 = 4k^2+4k+1 = 4(k^2+k)+1$, donc $n^2 \equiv 1 \pmod{4}$.

Tout entier est pair ou impair, donc le résultat est établi. On en déduit par exemple que l'équation $x^2 = 4y+2$ n'a pas de solution entière : le membre de gauche est un carré, dont le reste modulo $4$ est $0$ ou $1$, tandis que le membre de droite est congru à $2$ modulo $4$.

**Choisir sa méthode et rédiger.** Aucune méthode n'est automatique : le choix dépend de la forme logique de l'énoncé et de ce que l'on cherche à obtenir. On peut retenir les repères suivants.
- Énoncé « pour tout $x \in E$, $P(x)$ » : on fixe un $x \in E$ quelconque et on démontre $P(x)$ ; une démonstration directe convient souvent.
- Implication $P \Rightarrow Q$ : démonstration directe si l'on peut partir de $P$ ; contraposée si la conclusion $Q$ est négative ou si non $Q$ fournit une information plus exploitable.
- Énoncé « il n'existe pas de ... », ou conclusion qui contredit une hypothèse ou un résultat connu : raisonnement par l'absurde.
- Énoncé faisant intervenir un signe, une parité, un ordre ou une valeur absolue : disjonction de cas.
- Équivalence $P \Leftrightarrow Q$ : double implication, sauf si un enchaînement d'équivalences justifiées est plus naturel.

Quelle que soit la méthode, la rédaction doit rendre la preuve **vérifiable par un lecteur qui ne connaît pas la solution**. On annonce la méthode (« Raisonnons par contraposée », « Supposons par l'absurde que ... », « Distinguons deux cas selon la parité de $n$ »), on introduit chaque lettre par « soit », « il existe » ou « posons », on relie les étapes par des mots logiques justifiés (« or », « donc », « par conséquent », « ce qui contredit ») et l'on termine par une phrase qui reprend exactement l'énoncé démontré. Un schéma fréquent pour une démonstration directe est :
« Soit $x \in E$ quelconque. Par hypothèse, ... Or ... Donc ... Ainsi, pour tout $x \in E$, $P(x)$. »

**Méthode pratique.** Pour choisir une méthode de démonstration :
1. Identifier la forme logique de l'énoncé : implication, équivalence, proposition universelle, existentielle ou négative.
2. Pour une implication, tenter d'abord la démonstration directe ; si la conclusion est négative ou si l'hypothèse est difficile à exploiter, essayer la contraposée.
3. Pour une proposition négative ou une conclusion qui contredit une hypothèse, envisager le raisonnement par l'absurde.
4. Si l'énoncé fait intervenir un signe, une parité, un ordre ou une valeur absolue, organiser une disjonction de cas exhaustifs.
5. Rédiger en annonçant la méthode, en justifiant chaque étape et en concluant explicitement par la proposition voulue.

**Pièges à éviter.** Commencer par « on a » ou « il est clair que » sans justification ; confondre contraposée (on suppose non $Q$ et on démontre non $P$) et raisonnement par l'absurde (on suppose $P$ et non $Q$ et on cherche une contradiction) ; oublier de vérifier que les cas d'une disjonction sont exhaustifs ; utiliser une implication dans le mauvais sens ; oublier de conclure dans une preuve par l'absurde ; raisonner sur un exemple numérique en croyant démontrer un énoncé universel.`,
  },
  "tle-logique-pieges": {
    title: r`Erreurs fréquentes et pièges — logique et rédaction`,
    kind: "cours",
    body: r`**Quantificateurs oubliés ou mal placés.** Un énoncé comme « $f(x) > 0$ » ou « $x^2 \ge x$ » n'est pas une proposition : il dépend d'une variable et son domaine n'est pas précisé. Dans une copie, l'oubli du quantificateur ou de son domaine rend l'affirmation ambiguë, voire fausse. La première erreur consiste donc à traiter un prédicat comme une proposition. Par exemple, « $x^2 \ge 1$ » est faux pour $x=0$, mais vrai pour tout $x \in ]-\infty\,;\,-1] \cup [1\,;\,+\infty[$ ; quant à l'égalité $\sqrt{x^2} = x$, elle est fausse pour $x=-3$, car $\sqrt{(-3)^2} = 3 \ne -3$. L'énoncé correct, valable pour tout réel $x$, est $\sqrt{x^2} = \lvert x \rvert$.

La deuxième erreur, plus grave, est d'échanger « pour tout » et « il existe », ou de les omettre dans une définition. La propriété « la suite $(u_n)$ est majorée » signifie :
$$\text{il existe } M \in \mathbb{R} \text{ tel que, pour tout } n \in \mathbb{N},\ u_n \le M.$$
Si l'on écrit « pour tout $n \in \mathbb{N}$, il existe $M \in \mathbb{R}$ tel que $u_n \le M$ », la proposition devient triviale : pour chaque $n$, il suffit de choisir $M = u_n$. Toute suite vérifie cette version, qui ne traduit donc pas la majoration. De même, « pour tout réel $x$, il existe un réel $y$ tel que $x+y=0$ » est vraie, tandis que « il existe un réel $y$ tel que, pour tout réel $x$, $x+y=0$ » est fausse.

Il faut enfin veiller à ce que la variable quantifiée soit bien celle qui apparaît dans l'énoncé intérieur, et ne pas laisser de variable libre. Dans « il existe $k \in \mathbb{Z}$ tel que $n = 2k+1$ », la lettre $n$ doit avoir été introduite auparavant (« soit $n$ un entier impair »), tandis que $k$ est lié par le quantificateur. Écrire « pour tout $k \in \mathbb{Z}$, $n$ est impair » ne signifie rien si $n$ n'a pas été défini.

**Exemple.** Pour une fonction $f$ définie sur $\mathbb{R}$, l'affirmation « $f$ est majorée » signifie « il existe $M \in \mathbb{R}$ tel que, pour tout $x \in \mathbb{R}$, $f(x) \le M$ ». Sa négation, « $f$ n'est pas majorée », s'écrit « pour tout $M \in \mathbb{R}$, il existe $x \in \mathbb{R}$ tel que $f(x) > M$ » : l'ordre des quantificateurs est inversé et l'inégalité est renversée. Pour $f(x)=x^2$, on a bien « pour tout $M \in \mathbb{R}$, il existe $x \in \mathbb{R}$ tel que $x^2 > M$ » (si $M < 0$, tout $x$ convient ; si $M \ge 0$, on choisit $x = M+1$, car $(M+1)^2 > M$).

**Méthode pratique.** Pour contrôler les quantificateurs :
1. Repérer chaque variable et se demander si elle est introduite (« soit », « pour tout », « il existe ») ou si elle est liée par un quantificateur.
2. Expliciter le domaine de chaque quantificateur et l'ordre dans lequel ils se suivent.
3. Pour une définition (majorée, croissante, limite, ...), réécrire la phrase avec « pour tout » et « il existe » dans le bon ordre, puis vérifier qu'un exemple ou un contre-exemple ne la contredit pas.
4. Pour nier, échanger les quantificateurs et nier l'énoncé intérieur.

**Pièges à éviter.** Écrire « $f(x) > 0$ » sans quantificateur ni domaine ; croire que « pour tout $n$, il existe $M$ » signifie que la suite est majorée ; échanger l'ordre de deux quantificateurs ; oublier « tel que » ; réutiliser une même lettre pour deux objets différents ; croire qu'une propriété vraie sur $\mathbb{N}$ l'est sur $\mathbb{R}$.

**Confusion entre implication, réciproque et contraposée.** De l'implication $P \Rightarrow Q$, on ne peut pas déduire sa réciproque $Q \Rightarrow P$ : les deux énoncés ont des valeurs de vérité indépendantes. L'erreur classique consiste à utiliser la réciproque comme si elle était acquise. Par exemple, « si $x = 2$, alors $x^2 = 4$ » est vraie ; sa réciproque « si $x^2 = 4$, alors $x = 2$ » est fausse, car $x = -2$ vérifie $x^2 = 4$ sans vérifier $x = 2$. De même, « si $n$ est divisible par $4$, alors $n$ est pair » est vraie, mais sa réciproque est fausse pour $n = 6$. Dans ces deux cas, la contraposée est vraie, car elle est équivalente à l'implication de départ : « si $x^2 \ne 4$, alors $x \ne 2$ » et « si $n$ est impair, alors $n$ n'est pas divisible par $4$ ».

L'erreur se complique lorsqu'on nie une implication. La négation de $P \Rightarrow Q$ n'est ni $(\text{non } P) \Rightarrow (\text{non } Q)$, ni $P \Rightarrow (\text{non } Q)$, ni $Q \Rightarrow P$ : c'est la conjonction « $P$ et non $Q$ ». Par exemple, nier « si $x \ge 2$, alors $x^2 \ge 4$ » donne « $x \ge 2$ et $x^2 < 4$ ». Cette négation est fausse pour tout réel $x$ (si $x \ge 2$, alors $x^2 \ge 4$), ce qui confirme que l'implication initiale est vraie. En revanche, écrire « si $x \ge 2$, alors $x^2 < 4$ » ne donne pas la négation : c'est une autre implication, fausse elle aussi, mais pour une raison différente, car son hypothèse est réalisable et sa conclusion ne l'est pas.

Il faut aussi distinguer **condition nécessaire** et **condition suffisante**. Dans « si $n$ est divisible par $4$, alors $n$ est pair », la divisibilité par $4$ est suffisante pour la parité, et la parité est nécessaire pour la divisibilité par $4$. Dire « il faut que $n$ soit pair pour que $n$ soit divisible par $4$ » est correct ; dire « il suffit que $n$ soit pair pour que $n$ soit divisible par $4$ » est faux. Enfin, l'équivalence $P \Leftrightarrow Q$ exige de démontrer les **deux** sens : un seul sens établi ne permet pas de conclure à l'équivalence.

**Méthode pratique.** Avant d'utiliser une implication, l'écrire dans les deux sens pour repérer lequel est démontré. Pour nier $P \Rightarrow Q$, écrire « $P$ et non $Q$ ». Pour tester une réciproque, chercher un cas où $Q$ est vraie et $P$ fausse ; pour tester une implication, chercher un cas où $P$ est vraie et $Q$ fausse.

**Pièges à éviter.** Conclure $Q \Rightarrow P$ à partir de $P \Rightarrow Q$ ; confondre contraposée et réciproque ; nier une implication en niant ses deux termes ; croire que $(\text{non } P) \Rightarrow (\text{non } Q)$ équivaut à $P \Rightarrow Q$ ; confondre « il faut » et « il suffit » ; affirmer une équivalence sans avoir traité les deux sens.

**Généralisation abusive à partir d'un exemple.** Un exemple ne démontre jamais une proposition universelle. Vérifier qu'une propriété est vraie pour quelques valeurs, même nombreuses, ne prouve pas qu'elle est vraie pour toutes : cela permet seulement de conjecturer qu'elle pourrait l'être, puis de chercher une démonstration. L'erreur de généralisation consiste à passer d'un ou plusieurs cas particuliers à l'énoncé « pour tout $x$, ... ».

**Exemple.** On considère la propriété « pour tout réel $x$, $x^2 \ge x$ ». Elle est vraie pour $x = 0$, $x = 1$, $x = 2$, $x = -1$, ou encore pour tout entier relatif. On pourrait donc croire qu'elle est toujours vraie. Pourtant, pour $x = \frac{1}{2}$, on obtient $x^2 = \frac{1}{4} < \frac{1}{2} = x$. La propriété est donc fausse : le passage des entiers aux réels est abusif, car les réels situés strictement entre $0$ et $1$ brisent l'inégalité.

**Exemple.** Pour chaque entier naturel $n$, on considère le nombre $n^2+n+41$. Pour $n=0$, on obtient $41$, qui est premier ; pour $n=1$, $43$ ; pour $n=2$, $47$ ; pour $n=3$, $53$ ; et cette valeur est encore première pour tous les entiers $n$ de $0$ à $39$. Pourtant, pour $n=40$,
$$40^2+40+41 = 1600+40+41 = 1681 = 41^2,$$
qui n'est pas premier. Une quarantaine de vérifications ne constitue donc pas une démonstration.

Il faut également distinguer deux situations logiques. Un exemple vérifiant $P(x)$ démontre une proposition **existentielle** (« il existe $x$ tel que $P(x)$ »), à condition que cet exemple satisfasse toutes les hypothèses. Par exemple, l'existence d'un entier à la fois pair et premier est prouvée par l'unique exemple $n=2$. En revanche, aucun exemple ne démontre une proposition **universelle** (« pour tout $x$, $P(x)$ »). Symétriquement, un contre-exemple réfute une proposition universelle, mais ne réfute jamais une proposition existentielle.

**Méthode pratique.** Pour éviter la généralisation abusive :
1. Distinguer l'énoncé à prouver (universel ou existentiel) de la nature de ce que l'on a vérifié (exemples ou contre-exemples).
2. Si l'on teste des valeurs, noter explicitement qu'il s'agit d'une **conjecture**, pas d'une preuve.
3. Pour prouver un énoncé universel, revenir aux définitions et raisonner sur un objet quelconque.
4. Pour réfuter un énoncé universel, chercher un contre-exemple respectant les hypothèses, en particulier hors des cas déjà testés.

**Pièges à éviter.** Écrire « on a vérifié pour $x=0$ et $x=1$, donc c'est vrai pour tout $x$ » ; croire qu'un très grand nombre de tests vaut une démonstration ; oublier les cas limites ou non entiers ; généraliser une propriété des entiers aux réels ; utiliser un exemple numérique comme conclusion d'une démonstration.

**Rédaction incomplète et hypothèses oubliées.** Une démonstration juste mais incomplètement rédigée est souvent sanctionnée, car le correcteur ne peut pas vérifier les étapes non écrites. Les défauts les plus fréquents sont les suivants.
- **Objets non introduits.** On écrit « $n = 2k$ » ou « $f(x) \ge 0$ » sans avoir dit qui est $n$, qui est $k$, ni pour quelles valeurs de $x$ la propriété est affirmée. Toute lettre doit être introduite par « soit », « pour tout », « il existe » ou « posons ».
- **Déduction sans justification.** On enchaîne « donc » entre deux affirmations sans indiquer le théorème, la définition ou le calcul qui permet de passer de l'une à l'autre.
- **Hypothèses d'un théorème non vérifiées.** On applique le théorème des valeurs intermédiaires sans avoir vérifié la continuité sur l'intervalle fermé, ou le théorème du signe de la dérivée sans avoir précisé que $f$ est dérivable sur l'intervalle. De même, écrire « $f'(0)=0$ donc $f$ admet un extremum en $0$ » est faux sans condition supplémentaire : pour $f(x)=x^3$, on a $f'(0)=0$ mais $f$ n'a ni maximum ni minimum en $0$.
- **Conclusion absente ou mal formulée.** La dernière phrase doit reprendre l'énoncé démontré, avec son quantificateur : « Ainsi, pour tout réel $x$, ... ». Un calcul qui s'arrête sans phrase de conclusion laisse la preuve inachevée.

**Exemple.** Voici une rédaction incomplète : « $f(x)=x^2+2x$, on calcule $f'(x)=2x+2$, c'est positif, donc $f$ est croissante. » Voici une rédaction complète : « Soit $f$ définie sur $\mathbb{R}$ par $f(x)=x^2+2x$. La fonction $f$ est dérivable sur $\mathbb{R}$ et, pour tout réel $x$, $f'(x)=2x+2$. Pour tout $x>0$, on a $2x+2>0$. La dérivée de $f$ étant strictement positive sur $[0\,;\,+\infty[$, la fonction $f$ est strictement croissante sur $[0\,;\,+\infty[$. » La conclusion précise l'intervalle, la nature de la monotonie et le quantificateur.

**Méthode pratique.** Pour relire une démonstration avant de rendre :
1. Vérifier que toutes les lettres sont introduites et que leur domaine est précisé.
2. Vérifier que chaque « donc » s'appuie sur une définition, un théorème ou un calcul écrit.
3. Vérifier que chaque théorème employé est appliqué avec toutes ses hypothèses.
4. Vérifier que la conclusion reprend l'énoncé de départ, avec son quantificateur et son domaine.

**Pièges à éviter.** Écrire « il est clair que » ou « on voit bien que » pour masquer une lacune ; oublier de vérifier les hypothèses d'un théorème ; s'arrêter à un calcul sans conclusion ; introduire dans la conclusion une variable non quantifiée ; utiliser un même symbole pour deux objets différents ; supposer vrai ce que l'on veut démontrer.`,
  },
  "tle-logique-propositions": {
    title: r`Propositions, connecteurs et quantificateurs`,
    kind: "cours",
    body: r`**Propositions et connecteurs logiques.** En mathématiques, une **proposition** (ou assertion) est un énoncé dont on peut dire, sans ambiguïté, s'il est vrai ou s'il est faux. Ainsi, « $2+3=5$ » et « $17$ est un nombre premier » sont des propositions, la première vraie et la seconde fausse. En revanche, « $x^2 \ge 0$ » n'est pas une proposition tant que l'on n'a pas précisé ce qu'est $x$ : c'est un énoncé relatif à une variable, appelé prédicat. Une question, un ordre ou une définition ne sont pas des propositions.

À partir de propositions $P$ et $Q$, on construit de nouvelles propositions :
- la **négation** « non $P$ » (parfois notée $\neg P$) est vraie lorsque $P$ est fausse, et fausse lorsque $P$ est vraie ;
- la **conjonction** « $P$ et $Q$ » (notée $P \land Q$) est vraie lorsque $P$ et $Q$ sont toutes deux vraies, et fausse dans tous les autres cas ;
- la **disjonction** « $P$ ou $Q$ » (notée $P \lor Q$) est fausse lorsque $P$ et $Q$ sont toutes deux fausses, et vraie dans tous les autres cas.

Le « ou » mathématique est **inclusif** : « $P$ ou $Q$ » signifie « l'une au moins des deux propositions est vraie », sans exclure que les deux le soient. Par exemple, pour un entier $n$, la proposition « $n$ est divisible par $2$ ou $n$ est divisible par $3$ » est vraie pour $n=6$, où les deux assertions sont vraies. Il ne faut jamais confondre ce « ou » avec le « ou bien » exclusif du langage courant.

**Exemple.** Soient $P$ : « $7$ est premier » (vraie) et $Q$ : « $7$ est pair » (fausse). Alors « $P$ et $Q$ » est fausse, « $P$ ou $Q$ » est vraie, « non $P$ » est fausse et « non $Q$ » est vraie.

**Négation et lois de De Morgan.** La négation de $P$, notée « non $P$ », a toujours la valeur de vérité opposée à celle de $P$. En particulier, la négation de la négation redonne la proposition initiale : non(non $P$) équivaut à $P$.

Lorsque $P$ et $Q$ sont composées, la négation se distribue en échangeant les connecteurs. Ce sont les **lois de De Morgan** :
$$\text{non}(P \text{ et } Q) \iff (\text{non } P) \text{ ou } (\text{non } Q),$$
$$\text{non}(P \text{ ou } Q) \iff (\text{non } P) \text{ et } (\text{non } Q).$$
La première signifie que « $P$ et $Q$ » est faux exactement lorsqu'au moins l'une des deux propositions est fausse ; la seconde, que « $P$ ou $Q$ » est faux exactement lorsque les deux propositions sont fausses.

**Exemple.** Pour des réels $x$ et $y$ :
- la négation de « $x \ge 2$ et $y \ge 2$ » est « $x < 2$ ou $y < 2$ » ;
- la négation de « $x=0$ ou $y=0$ » est « $x \ne 0$ et $y \ne 0$ » ;
- la négation de « $0 \le x \le 1$ » est « $x < 0$ ou $x > 1$ ».

**Attention.** La négation d'une inégalité large est une inégalité stricte : « non($x \le 1$) » s'écrit « $x > 1$ », et non « $x \ge 1$ ». De même, la négation de « $x=1$ » est « $x \ne 1$ ». Enfin, la négation de « $x \ge 2$ et $x \le 5$ » est « $x < 2$ ou $x > 5$ », et non « $x < 2$ et $x > 5$ » : le connecteur doit changer.

**Quantificateurs « pour tout » et « il existe ».** Soit $P(x)$ un énoncé dépendant d'une variable $x$ appartenant à un ensemble $E$ (le **domaine** ou ensemble de référence). On obtient une proposition en introduisant un **quantificateur** :
- le quantificateur universel : « **pour tout** $x$ appartenant à $E$, $P(x)$ » est vrai si $P(x)$ est vrai pour chacun des éléments $x$ de $E$ ; il suffit d'un seul élément de $E$ pour lequel $P(x)$ est faux (un **contre-exemple**) pour que la proposition soit fausse ;
- le quantificateur existentiel : « **il existe** $x$ appartenant à $E$ tel que $P(x)$ » est vrai s'il y a au moins un élément de $E$ pour lequel $P(x)$ est vrai ; il suffit d'un tel exemple pour la prouver, mais il faut que $P(x)$ soit faux pour tout $x \in E$ pour la réfuter.

On note souvent ces quantificateurs $\forall$ (« pour tout ») et $\exists$ (« il existe ») ; en français, il est tout aussi rigoureux d'écrire les mots, et c'est ce que nous privilégions. La variable $x$ est dite **muette** : « pour tout $x \in \mathbb{R}$, $x^2 \ge 0$ » et « pour tout $t \in \mathbb{R}$, $t^2 \ge 0$ » énoncent la même proposition. Il ne faut jamais oublier le domaine : « pour tout $x$, $x^2 \ge 1$ » n'a pas de sens précis, tandis que « pour tout $x \in \mathbb{R}$, $x^2 \ge 1$ » est une proposition fausse (contre-exemple $x=0$) et « pour tout $x \in ]-\infty\,;\,-1] \cup [1\,;\,+\infty[$, $x^2 \ge 1$ » est vraie.

**Exemple.**
- « Pour tout $x \in \mathbb{R}$, $x^2 \ge 0$ » est vraie.
- « Il existe $x \in \mathbb{R}$ tel que $x^2 = 2$ » est vraie, car $x = \sqrt{2}$ convient.
- « Il existe $x \in \mathbb{R}$ tel que $x^2 + 1 = 0$ » est fausse, car $x^2 + 1 \ge 1 > 0$ pour tout réel $x$.
- « Pour tout entier naturel $n$, $n \ge 1$ » est fausse, car $n=0$ est un contre-exemple.
- « Il existe un entier naturel $n$ tel que $n$ soit pair et premier » est vraie : $n=2$.

**Remarque.** L'ordre des quantificateurs est essentiel lorsque plusieurs variables interviennent. Comparons :
- « Pour tout $x \in \mathbb{R}$, il existe $y \in \mathbb{R}$ tel que $x+y=0$. » Cette proposition est vraie : pour un $x$ donné, on choisit $y=-x$.
- « Il existe $y \in \mathbb{R}$ tel que pour tout $x \in \mathbb{R}$, $x+y=0$. » Cette proposition est fausse : si un tel $y$ existait, en prenant $x=0$ on aurait $y=0$, puis en prenant $x=1$ on obtiendrait $1=0$, contradiction.

Changer l'ordre des quantificateurs change donc entièrement le sens. De même, « il existe un unique $x \in \mathbb{R}$ tel que $x^2 = a$ » est vraie pour $a=0$ (avec $x=0$), mais fausse pour $a>0$ (deux solutions $x=\sqrt{a}$ et $x=-\sqrt{a}$) et pour $a<0$ (aucune solution).

**Négation d'une proposition quantifiée.** Nier un énoncé quantifié revient à changer le quantificateur, sans changer le domaine, et à nier l'énoncé qui suit :
$$\text{non}(\text{pour tout } x \in E,\ P(x)) \iff \text{il existe } x \in E \text{ tel que } \text{non } P(x),$$
$$\text{non}(\text{il existe } x \in E \text{ tel que } P(x)) \iff \text{pour tout } x \in E,\ \text{non } P(x).$$
Justification : « pour tout $x \in E$, $P(x)$ » est faux lorsqu'il existe au moins un $x \in E$ pour lequel $P(x)$ est faux. De même, « il existe $x \in E$ tel que $P(x)$ » est faux lorsque, pour chaque $x \in E$, $P(x)$ est faux. Lorsqu'il y a plusieurs quantificateurs, on les inverse tous, un par un.

**Exemple.** Négations utiles :
- la négation de « pour tout $x \in \mathbb{R}$, $x^2 \ge 1$ » est « il existe $x \in \mathbb{R}$ tel que $x^2 < 1$ » (vraie pour $x=0$) ;
- la négation de « il existe $x \in \mathbb{R}$ tel que $x^2+x+1=0$ » est « pour tout $x \in \mathbb{R}$, $x^2+x+1 \ne 0$ » ;
- la négation de « pour tout réel $x$, il existe $y \in \mathbb{R}$ tel que $y^2 = x$ » est « il existe un réel $x$ tel que, pour tout $y \in \mathbb{R}$, $y^2 \ne x$ » (vraie avec $x=-1$) ;
- si $f$ est définie sur un intervalle $I$, « $f$ est croissante sur $I$ » signifie « pour tous $x,y \in I$, si $x \le y$ alors $f(x) \le f(y)$ ». Sa négation est « il existe $x,y \in I$ tels que $x \le y$ et $f(x) > f(y)$ » ;
- « la suite $(u_n)$ est majorée » signifie « il existe $M \in \mathbb{R}$ tel que pour tout $n \in \mathbb{N}$, $u_n \le M$ ». Sa négation est « pour tout $M \in \mathbb{R}$, il existe $n \in \mathbb{N}$ tel que $u_n > M$ ».

**Méthode pratique.** Pour traduire ou nier une proposition logique :
1. Identifier tous les quantificateurs, expliciter leur domaine et l'ordre dans lequel ils apparaissent.
2. Repérer les connecteurs « et », « ou », l'implication et les inégalités.
3. Pour nier : remplacer « pour tout » par « il existe », « il existe » par « pour tout », conserver le domaine, puis nier l'énoncé intérieur en échangeant « et » et « ou ».
4. Relire la négation en français et vérifier qu'elle dit exactement le contraire de l'énoncé de départ.

**Pièges à éviter.** Oublier le domaine ou le quantificateur ; croire que la négation de « pour tout » est « pour aucun » ou « pour tout ... non » ; transformer une inégalité large en inégalité stricte au lieu de prendre la complémentaire ; oublier d'échanger « et » et « ou » ; croire que le « ou » mathématique est exclusif ; échanger deux quantificateurs ; confondre « il existe au moins un » et « il existe un unique ».`,
  },
  "tle-primitives-composees": {
    title: r`Primitive de $v'(u)\,u'$ : la forme générale`,
    kind: "cours",
    body: r`**Forme composée $v'(u)\,u'$.** Soit $u$ une fonction dérivable sur un intervalle $I$ et $v$ une fonction dérivable sur un intervalle contenant $u(I)$. Alors la fonction $x \mapsto v(u(x))$ est dérivable sur $I$ et, pour tout $x \in I$,
$$(v \circ u)'(x) = v'(u(x)) \times u'(x).$$
Lue à l'envers, cette formule fournit une primitive : si $f(x) = v'(u(x)) \times u'(x)$ sur $I$, alors la fonction $x \mapsto v(u(x))$ est une primitive de $f$ sur $I$, et les primitives de $f$ sont $x \mapsto v(u(x)) + k$, $k \in \mathbb{R}$. On reconnaît donc une forme composée en repérant la fonction intérieure $u$, en vérifiant que $u'$ figure en facteur, puis en identifiant la fonction extérieure $v$ dont $v'$ est la dérivée appliquée à $u$.

**Exemple.** Soit $f(x) = 2x(x^2+1)^3$ sur $\mathbb{R}$. On pose $u(x) = x^2+1$, donc $u'(x) = 2x$, et $v'(X) = X^3$, d'où $v(X) = \frac{X^4}{4}$. Alors $f(x) = v'(u(x)) \times u'(x)$ et $F(x) = \frac{(x^2+1)^4}{4}$ est une primitive de $f$ sur $\mathbb{R}$. Vérification : $F'(x) = \frac{1}{4} \times 4(x^2+1)^3 \times 2x = 2x(x^2+1)^3 = f(x)$. Les primitives de $f$ sont $x \mapsto \frac{(x^2+1)^4}{4} + k$.

**Puissances, logarithme et racine carrée.** Pour tout entier relatif $n \ne -1$ et toute fonction $u$ dérivable sur $I$,
$$\int u'u^n\,\mathrm{d}x = \frac{u^{n+1}}{n+1} + k.$$
La formule vaut sur $I$ tout entier lorsque $n \ge 0$, et sur tout intervalle où $u$ ne s'annule pas lorsque $n \le -2$. Pour $n = -1$, on reconnaît $\frac{u'}{u}$ : sur tout intervalle où $u$ ne s'annule pas, une primitive est $\ln\lvert u \rvert$ (et $\ln u$ si $u > 0$). Enfin, si $u > 0$ sur $I$, une primitive de $\frac{u'}{\sqrt{u}}$ est $2\sqrt{u}$, et si $u$ ne s'annule pas, une primitive de $\frac{u'}{u^2}$ est $-\frac{1}{u}$.

**Exemple.** 1) Sur $\mathbb{R}$, $f(x) = (3x^2+2)(x^3+2x)^5$ : avec $u(x) = x^3+2x$ et $u'(x) = 3x^2+2$, une primitive est $F(x) = \frac{(x^3+2x)^6}{6}$. 2) Sur $]1\,;\,+\infty[$, $g(x) = \frac{3x^2}{x^3-1}$ : avec $u(x) = x^3-1 > 0$ et $u'(x) = 3x^2$, une primitive est $G(x) = \ln(x^3-1)$. 3) Sur $]1\,;\,+\infty[$, $h(x) = \frac{2x}{\sqrt{x^2-1}}$ : avec $u(x) = x^2-1 > 0$ et $u'(x) = 2x$, une primitive est $H(x) = 2\sqrt{x^2-1}$. 4) Sur $\mathbb{R}$, $p(x) = \frac{2x}{(x^2+1)^2}$ : avec $u(x) = x^2+1 > 0$ et $u'(x) = 2x$, on a $p = \frac{u'}{u^2}$, donc $P(x) = -\frac{1}{x^2+1}$.

**Exponentielle, sinus et cosinus composés.** Si $u$ est dérivable sur $I$, alors sur $I$ :
$$\int u'\mathrm{e}^u\,\mathrm{d}x = \mathrm{e}^u + k, \qquad \int u'\sin u\,\mathrm{d}x = -\cos u + k, \qquad \int u'\cos u\,\mathrm{d}x = \sin u + k.$$
Ces formules ne sont que la lecture à l'envers des dérivées $(\mathrm{e}^u)' = u'\mathrm{e}^u$, $(-\cos u)' = u'\sin u$ et $(\sin u)' = u'\cos u$. Là encore, le facteur $u'$ est indispensable : sans lui, l'expression n'est en général pas de la forme $v'(u)\,u'$.

**Exemple.** 1) Sur $\mathbb{R}$, $f(x) = 2x\mathrm{e}^{x^2}$ : avec $u(x) = x^2$ et $u'(x) = 2x$, une primitive est $F(x) = \mathrm{e}^{x^2}$. 2) $g(x) = \sin x\,\mathrm{e}^{\cos x}$ : avec $u(x) = \cos x$ et $u'(x) = -\sin x$, on a $g = -u'\mathrm{e}^u$, donc $G(x) = -\mathrm{e}^{\cos x}$. 3) $h(x) = (2x+1)\cos(x^2+x)$ : avec $u(x) = x^2+x$ et $u'(x) = 2x+1$, une primitive est $H(x) = \sin(x^2+x)$. 4) $k(x) = \cos(3x-1)$ : avec $u(x) = 3x-1$ et $u'(x) = 3$, on a $k = \frac{1}{3}u'\cos u$, donc $K(x) = \frac{1}{3}\sin(3x-1)$. 5) $q(x) = \sin x\cos^3 x$ : avec $u(x) = \cos x$ et $u'(x) = -\sin x$, on a $q = -u'u^3$, donc $Q(x) = -\frac{\cos^4 x}{4}$.

**Reconnaître une forme composée et ajuster les constantes.** En pratique, la dérivée $u'$ n'apparaît souvent qu'à un facteur constant près. Si $f(x) = c\,u'(x)\,v'(u(x))$ sur $I$, où $c$ est une constante non nulle, alors une primitive de $f$ est $x \mapsto c\,v(u(x))$. On repère d'abord l'expression intérieure $u$ (celle qui est élevée à une puissance, placée sous une racine, dans une exponentielle ou dans un sinus ou un cosinus), on calcule $u'$, puis on ajuste le coefficient constant pour faire apparaître $c\,u'\,v'(u)$.

**Exemple.** 1) $f(x) = 5x(x^2+1)^4$ sur $\mathbb{R}$ : avec $u(x) = x^2+1$ et $u'(x) = 2x$, on écrit $f(x) = \frac{5}{2} \times 2x(x^2+1)^4 = \frac{5}{2}u'u^4$, donc $F(x) = \frac{5}{2} \times \frac{(x^2+1)^5}{5} = \frac{(x^2+1)^5}{2}$. 2) $h(x) = \frac{3}{5x+2}$ sur $\left]-\frac{2}{5}\,;\,+\infty\right[$ : avec $u(x) = 5x+2 > 0$ et $u'(x) = 5$, on a $h = \frac{3}{5}\cdot\frac{u'}{u}$, donc $H(x) = \frac{3}{5}\ln(5x+2)$. 3) En revanche, $x \mapsto \sin(x^2)$ n'est pas de la forme $v'(u)\,u'$ avec $u(x) = x^2$, car il manque le facteur $u'(x) = 2x$ : la fonction $-\cos(x^2)$ a pour dérivée $2x\sin(x^2)$, et non $\sin(x^2)$.

**Méthode pratique.** Pour primitiver une expression composée : 1. identifier la fonction intérieure $u$ et calculer $u'$ ; 2. réécrire l'expression sous la forme $c\,u'\,v'(u)$, en ajustant les constantes ; 3. déterminer $v$ dont $v'$ est la dérivée reconnue ; 4. écrire $F(x) = c\,v(u(x)) + k$ et préciser l'intervalle où $u$ garde les conditions requises ; 5. vérifier en dérivant $F$.

**Pièges à éviter.** Oublier le coefficient constant : une primitive de $\cos(2x)$ est $\frac{1}{2}\sin(2x)$, une primitive de $(2x+1)^3$ est $\frac{(2x+1)^4}{8}$ ; croire que $\sin(x^2)$ ou $\mathrm{e}^{x^2}$ s'obtiennent par la formule des composées ; se tromper de signe lorsque $u'$ est négatif (une primitive de $\sin x\,\mathrm{e}^{\cos x}$ est $-\mathrm{e}^{\cos x}$) ; appliquer $\frac{u'}{u} \to \ln u$ sans vérifier $u > 0$ ; employer $\frac{u^{n+1}}{n+1}$ pour $n = -1$ ; oublier la constante $k$.`,
  },
  "tle-primitives-methodes": {
    title: r`Méthodes : reconnaître une forme et vérifier une primitive`,
    kind: "cours",
    body: r`**Vérifier une primitive en dérivant.** Par définition, $F$ est une primitive de $f$ sur un intervalle $I$ si et seulement si $F$ est dérivable sur $I$ et $F'(x) = f(x)$ pour tout $x \in I$. La dérivation est donc l'outil universel de contrôle : pour prouver que $F$ est une primitive de $f$, on calcule $F'$ à l'aide des formules de dérivation (somme, produit, quotient, composée), on simplifie, puis on compare à $f(x)$. Cette vérification permet aussi de corriger un coefficient ou un signe sans refaire tout le calcul. Il faut toujours préciser l'intervalle sur lequel l'égalité $F' = f$ est valable.

**Exemple.** 1) Sur $]0\,;\,+\infty[$, $F(x) = x\ln x - x$ vérifie $F'(x) = \ln x + x \times \frac{1}{x} - 1 = \ln x$ : $F$ est une primitive de $\ln$ sur $]0\,;\,+\infty[$. 2) Sur $\mathbb{R}$, $G(x) = (x^2+1)\mathrm{e}^x$ donne $G'(x) = 2x\mathrm{e}^x + (x^2+1)\mathrm{e}^x = (x+1)^2\mathrm{e}^x$ : $G$ est une primitive de $x \mapsto (x+1)^2\mathrm{e}^x$. 3) Sur $]-1\,;\,+\infty[$, $H(x) = \frac{x-1}{x+1} = 1 - \frac{2}{x+1}$ donne $H'(x) = \frac{2}{(x+1)^2}$. 4) Sur $\left]-\frac{1}{3}\,;\,+\infty\right[$, $K(x) = 2\sqrt{3x+1}$ donne $K'(x) = 2 \times \frac{3}{2\sqrt{3x+1}} = \frac{3}{\sqrt{3x+1}}$.

**Remarque.** Une erreur de coefficient se repère immédiatement : si l'on trouve $F'(x) = 2f(x)$ au lieu de $f(x)$, il suffit de remplacer $F$ par $\frac{1}{2}F$. En revanche, si $F'(x)$ n'est pas un multiple constant de $f(x)$, la forme proposée n'est pas la bonne.

**Choisir la forme adaptée.** Avant de calculer, on observe la structure de l'expression. Une somme se primitive terme à terme par linéarité. Une fraction rationnelle simple se simplifie (développement, division, séparation en termes $x^n$ ou $\frac{1}{x}$). Une puissance $(ax+b)^n$, $n \ne -1$, relève de $u'u^n$ avec $u(x) = ax+b$ et $u'(x) = a$, d'où la primitive $\frac{(ax+b)^{n+1}}{a(n+1)}$. Une racine au dénominateur évoque $\frac{u'}{\sqrt{u}} \to 2\sqrt{u}$ ; $\mathrm{e}^{ax+b}$ donne $\frac{1}{a}\mathrm{e}^{ax+b}$ ; $\sin(ax+b)$ et $\cos(ax+b)$ donnent $-\frac{1}{a}\cos(ax+b)$ et $\frac{1}{a}\sin(ax+b)$. Un produit comme $\sin x\cos x$ relève d'une forme composée. En revanche, $x\mathrm{e}^x$, $x\ln x$ ou $x\sin x$ ne relèvent d'aucune forme du tableau : il faut une intégration par parties. Enfin, $x \mapsto \mathrm{e}^{x^2}$ n'a pas de primitive exprimable avec les fonctions usuelles.

**Exemple.** 1) Sur $]-1\,;\,+\infty[$, $f(x) = (2x+1)^3 + \frac{1}{x+1}$ : une primitive de $(2x+1)^3$ est $\frac{(2x+1)^4}{8}$ (car $u(x) = 2x+1$, $u'(x) = 2$), et $\ln(x+1)$ convient pour $\frac{1}{x+1}$ car $x+1 > 0$. Ainsi $F(x) = \frac{(2x+1)^4}{8} + \ln(x+1)$ vérifie $F'(x) = f(x)$. 2) Sur $]0\,;\,+\infty[$, $f(x) = \frac{x^2-1}{x^2} = 1 - \frac{1}{x^2}$ a pour primitive $F(x) = x + \frac{1}{x}$, car $F'(x) = 1 - \frac{1}{x^2}$. 3) Sur $\mathbb{R}$, $f(x) = \sin(4x) + 2\cos(4x)$ a pour primitive $F(x) = -\frac{1}{4}\cos(4x) + \frac{1}{2}\sin(4x)$. 4) Sur $\mathbb{R}$, $f(x) = \frac{x}{\sqrt{x^2+1}}$ : avec $u(x) = x^2+1 > 0$ et $u'(x) = 2x$, on a $f = \frac{1}{2}\cdot\frac{u'}{\sqrt{u}}$, donc $F(x) = \sqrt{x^2+1}$.

**Méthode pratique.** Pour primitiver une fonction $f$ : 1. préciser l'intervalle $I$ sur lequel $f$ est continue et vérifier les conditions ($u > 0$ pour $\frac{u'}{u}$, $\sqrt{u}$ et $\ln u$) ; 2. simplifier l'expression ou mettre en évidence une fonction intérieure $u$ et sa dérivée $u'$ ; 3. choisir la ligne du tableau des primitives correspondante et ajuster les coefficients constants ; 4. écrire $F(x) + k$ pour l'ensemble des primitives ; 5. dériver $F$ pour contrôler le résultat.

**Déterminer la primitive vérifiant une condition initiale.** Soit $f$ une fonction continue sur un intervalle $I$, $a \in I$ et $y_0 \in \mathbb{R}$. Il existe une unique primitive $F$ de $f$ sur $I$ telle que $F(a) = y_0$. Pour la déterminer, on écrit toutes les primitives sous la forme $F_0(x) + k$, où $F_0$ est une primitive connue et $k \in \mathbb{R}$ ; la condition $F(a) = y_0$ donne $F_0(a) + k = y_0$, soit $k = y_0 - F_0(a)$. On obtient alors $F(x) = F_0(x) + y_0 - F_0(a)$, puis on vérifie les deux propriétés : $F'(x) = f(x)$ sur $I$ et $F(a) = y_0$.

**Exemple.** 1) $f(x) = 2x+1$ sur $\mathbb{R}$, $F(0) = 3$ : les primitives sont $x^2+x+k$, donc $k = 3$ et $F(x) = x^2+x+3$. 2) $f(x) = \frac{1}{x}$ sur $]0\,;\,+\infty[$, $F(\mathrm{e}) = 2$ : les primitives sont $\ln x + k$ ; $\ln\mathrm{e} + k = 1 + k = 2$ donne $k = 1$, d'où $F(x) = \ln x + 1$. 3) $f(x) = \mathrm{e}^{2x}$ sur $\mathbb{R}$, $F(0) = 3$ : les primitives sont $\frac{1}{2}\mathrm{e}^{2x} + k$ ; $\frac{1}{2} + k = 3$ donne $k = \frac{5}{2}$, d'où $F(x) = \frac{1}{2}\mathrm{e}^{2x} + \frac{5}{2}$. 4) $f(x) = x(x^2+1)^2$ sur $\mathbb{R}$, $F(1) = 1$ : avec $u(x) = x^2+1$ et $u'(x) = 2x$, on a $f = \frac{1}{2}u'u^2$, donc les primitives sont $\frac{(x^2+1)^3}{6} + k$ ; $\frac{8}{6} + k = 1$ donne $k = -\frac{1}{3}$, et $F(x) = \frac{(x^2+1)^3}{6} - \frac{1}{3}$. 5) La primitive de $\sin x$ sur $\mathbb{R}$ qui s'annule en $0$ est $F(x) = 1 - \cos x$, car $F'(x) = \sin x$ et $F(0) = 0$.

**Pièges à éviter.** Confondre dérivation et primitivation : la dérivée de $\sin x$ est $\cos x$, mais une primitive de $\sin x$ est $-\cos x$ ; une primitive de $\frac{1}{x}$ est $\ln\lvert x \rvert$ et non $-\frac{1}{x^2}$, qui est sa dérivée ; oublier la constante $k$ ou ne pas la déterminer avec la condition initiale ; oublier le facteur $u'$ ou un coefficient constant : une primitive de $(2x+1)^3$ est $\frac{(2x+1)^4}{8}$ et non $\frac{(2x+1)^4}{4}$, une primitive de $\cos(3x)$ est $\frac{1}{3}\sin(3x)$ et non $\sin(3x)$ ; appliquer la formule $\frac{x^{n+1}}{n+1}$ pour $n = -1$ ; appliquer $\frac{u'}{u} \to \ln u$ sans vérifier $u > 0$ (sur $]-\infty\,;\,0[$, on utilise $\ln(-x)$ ou $\ln\lvert x \rvert$) ; écrire $\ln(x+1)$ pour une primitive de $\frac{1}{x+1}$ sur $]-\infty\,;\,-1[$ ; croire que la primitive d'un produit est le produit des primitives ; appliquer une formule de composée à $\mathrm{e}^{x^2}$ ou $\sin(x^2)$ alors que le facteur $u'$ manque ; ne pas vérifier le résultat en dérivant.`,
  },
  "tle-primitives-reference": {
    title: r`Primitives de référence`,
    kind: "cours",
    body: r`**Primitive et famille des primitives.** Soit $f$ une fonction définie sur un intervalle $I$ de $\mathbb{R}$. On dit que $F$ est une primitive de $f$ sur $I$ lorsque $F$ est dérivable sur $I$ et que, pour tout $x \in I$, $F'(x) = f(x)$. Toute fonction continue sur un intervalle admet une primitive sur cet intervalle. Si $F$ est une primitive de $f$ sur $I$, alors les primitives de $f$ sont exactement les fonctions $x \mapsto F(x) + k$, où $k$ est une constante réelle : en effet $(F+k)' = F' = f$, et si $G$ est une autre primitive de $f$, alors $(G-F)' = 0$ sur l'intervalle $I$, donc $G - F$ est constante. En un point $a \in I$, la condition $F(a) = y_0$ fixe $k = y_0 - F(a)$ : une fonction continue sur un intervalle possède une unique primitive prenant une valeur donnée en un point donné.

**Exemple.** La fonction $f(x) = 3x^2$ est continue sur $\mathbb{R}$ et $F(x) = x^3$ est une primitive de $f$ sur $\mathbb{R}$, car $(x^3)' = 3x^2$. Les primitives de $f$ sont donc les fonctions $x \mapsto x^3 + k$, $k \in \mathbb{R}$. Celle qui vérifie $F(1) = 5$ correspond à $1 + k = 5$, soit $k = 4$ : c'est $x \mapsto x^3 + 4$. De même, les primitives de $x \mapsto 2x+1$ sur $\mathbb{R}$ sont $x \mapsto x^2+x+k$.

**Primitives des puissances de $x$ et de l'inverse.** Pour tout entier naturel $n \in \mathbb{N}$, la fonction $x \mapsto x^n$ est continue sur $\mathbb{R}$ et admet pour primitive $\frac{x^{n+1}}{n+1}$, car $\left(\frac{x^{n+1}}{n+1}\right)' = x^n$. Plus généralement, pour tout entier relatif $n \ne -1$, les primitives de $x^n$ sont $\frac{x^{n+1}}{n+1} + k$ : sur $\mathbb{R}$ si $n \ge 0$, et sur tout intervalle ne contenant pas $0$ si $n \le -2$. Par exemple, pour $n = -2$, une primitive de $\frac{1}{x^2}$ est $-\frac{1}{x}$ ; pour $n = -3$, une primitive de $\frac{1}{x^3}$ est $-\frac{1}{2x^2}$.

Le cas $n = -1$ échappe à cette formule, car le quotient $\frac{x^{n+1}}{n+1}$ n'a pas de sens lorsque $n = -1$. Sur tout intervalle ne contenant pas $0$, les primitives de $\frac{1}{x}$ sont $\ln\lvert x \rvert + k$. En effet, sur $]0\,;\,+\infty[$ on a $(\ln x)' = \frac{1}{x}$, et sur $]-\infty\,;\,0[$ on a $(\ln(-x))' = \frac{-1}{-x} = \frac{1}{x}$. Enfin, sur $]0\,;\,+\infty[$, la fonction $x \mapsto \frac{1}{\sqrt{x}}$ a pour primitive $2\sqrt{x}$, puisque $\left(2\sqrt{x}\right)' = 2 \times \frac{1}{2\sqrt{x}} = \frac{1}{\sqrt{x}}$.

**Exemple.** Sur $\mathbb{R}$, les primitives de $x^5$ sont $\frac{x^6}{6} + k$. Sur $]0\,;\,+\infty[$, les primitives de $\frac{1}{x^4} = x^{-4}$ sont $\frac{x^{-3}}{-3} + k = -\frac{1}{3x^3} + k$, car $\left(-\frac{1}{3}x^{-3}\right)' = x^{-4}$. Toujours sur $]0\,;\,+\infty[$, les primitives de $f(x) = x^2 - 2x + \frac{1}{x}$ sont $F(x) = \frac{x^3}{3} - x^2 + \ln x + k$, et l'on vérifie que $F'(x) = x^2 - 2x + \frac{1}{x} = f(x)$.

**Primitives de l'exponentielle, du sinus et du cosinus.** Les fonctions $\mathrm{e}^x$, $\sin x$ et $\cos x$ sont continues sur $\mathbb{R}$ et vérifient, pour tout $k \in \mathbb{R}$,
$$\int \mathrm{e}^x\,\mathrm{d}x = \mathrm{e}^x + k, \qquad \int \sin x\,\mathrm{d}x = -\cos x + k, \qquad \int \cos x\,\mathrm{d}x = \sin x + k.$$
Chaque formule se contrôle en dérivant : $(\mathrm{e}^x)' = \mathrm{e}^x$, $(-\cos x)' = \sin x$ et $(\sin x)' = \cos x$. Le signe de la primitive de $\sin x$ est la source d'erreur la plus fréquente.

Plus généralement, pour tout réel $a \ne 0$, une primitive de $\mathrm{e}^{ax}$ est $\frac{1}{a}\mathrm{e}^{ax}$, une primitive de $\sin(ax)$ est $-\frac{1}{a}\cos(ax)$ et une primitive de $\cos(ax)$ est $\frac{1}{a}\sin(ax)$. Par linéarité, si $\lambda$ et $\mu$ sont deux réels, une primitive de $\lambda f + \mu g$ s'obtient en combinant de la même façon une primitive de $f$ et une primitive de $g$ : on primitive somme par somme, en conservant les coefficients.

**Exemple.** Sur $\mathbb{R}$, les primitives de $f(x) = 3\mathrm{e}^x - 2\sin x + 4\cos x$ sont $F(x) = 3\mathrm{e}^x + 2\cos x + 4\sin x + k$ ; en dérivant, $F'(x) = 3\mathrm{e}^x - 2\sin x + 4\cos x = f(x)$. Pour $h(x) = \mathrm{e}^{3x} + \sin(2x) - \cos\frac{x}{2}$, on obtient $H(x) = \frac{1}{3}\mathrm{e}^{3x} - \frac{1}{2}\cos(2x) - 2\sin\frac{x}{2} + k$, car $\left(\frac{1}{3}\mathrm{e}^{3x}\right)' = \mathrm{e}^{3x}$, $\left(-\frac{1}{2}\cos(2x)\right)' = \sin(2x)$ et $\left(-2\sin\frac{x}{2}\right)' = -\cos\frac{x}{2}$.

**Tableau des primitives usuelles.** Le tableau ci-dessous rassemble les primitives de référence : dans chaque ligne, $F$ est une primitive de $f$ sur l'intervalle indiqué et les primitives de $f$ sont $x \mapsto F(x) + k$, avec $k \in \mathbb{R}$.
$$\begin{array}{c|c|c}
f(x) & F(x) & \text{intervalle} \\
\hline
x^n,\ n \in \mathbb{N} & \dfrac{x^{n+1}}{n+1} & \mathbb{R} \\
x^n,\ n \in \mathbb{Z},\ n \le -2 & \dfrac{x^{n+1}}{n+1} & \text{intervalle sans } 0 \\
\dfrac{1}{x} & \ln\lvert x \rvert & \text{intervalle sans } 0 \\
\dfrac{1}{\sqrt{x}} & 2\sqrt{x} & ]0\,;\,+\infty[ \\
\mathrm{e}^x & \mathrm{e}^x & \mathbb{R} \\
\sin x & -\cos x & \mathbb{R} \\
\cos x & \sin x & \mathbb{R}
\end{array}$$

On lit ce tableau dans les deux sens : pour primitiver $f$, on reconnaît sa forme et on ajoute $k$ ; pour vérifier, on dérive $F$.

**Exemple.** Sur $]0\,;\,+\infty[$, soit $f(x) = \frac{x^3 + 2x^2 - 1}{x}$. En séparant les termes, $f(x) = x^2 + 2x - \frac{1}{x}$, donc les primitives de $f$ sont $F(x) = \frac{x^3}{3} + x^2 - \ln x + k$. Vérification : $F'(x) = x^2 + 2x - \frac{1}{x} = f(x)$. De même, sur $]0\,;\,+\infty[$, les primitives de $t^2 + \frac{1}{\sqrt{t}}$ sont $\frac{t^3}{3} + 2\sqrt{t} + k$.

**Méthode pratique.** Pour primitiver $f$ : 1. préciser l'intervalle $I$ où $f$ est continue, en excluant $0$ pour les puissances négatives de $x$ et pour $\frac{1}{x}$ ; 2. décomposer $f$ en somme de fonctions de référence ou repérer une forme du tableau ; 3. écrire une primitive de chaque terme, avec une seule constante $k$ ; 4. dériver $F$ pour vérifier que l'on retrouve $f$.

**Pièges à éviter.** Appliquer $\frac{x^{n+1}}{n+1}$ pour $n = -1$, alors que $\frac{1}{x}$ donne $\ln\lvert x \rvert$ ; écrire qu'une primitive de $\frac{1}{x^2}$ est $\ln x$ au lieu de $-\frac{1}{x}$ ; confondre dérivation et primitivation, car une primitive de $\sin x$ est $-\cos x$ et non $\cos x$ ; oublier le facteur $\frac{1}{a}$ dans la primitive de $\mathrm{e}^{ax}$, de $\sin(ax)$ ou de $\cos(ax)$ ; écrire $\ln x$ sur un intervalle contenant des réels négatifs ; oublier la constante $k$ ou l'intervalle de validité.`,
  },
  "tle-recurrence-divisibilite": {
    title: r`Récurrence, divisibilité et sommes`,
    kind: "cours",
    body: r`**Récurrence et divisibilité.** Pour démontrer qu'un entier $a \ge 1$ divise $u_n$ pour tout $n \ge n_0$, on démontre par récurrence la propriété $P(n)$ : il existe un entier $k_n$ tel que $u_n = a\,k_n$. L'initialisation vérifie que $u_{n_0}$ est un multiple de $a$. Pour l'hérédité, on suppose $u_n = a\,k_n$ et on cherche à écrire $u_{n+1} = a\,k_{n+1}$. Deux techniques dominent : la décomposition $u_{n+1} = q\,u_n + R$, où $q$ est un entier et $a$ divise $R$, ou le changement de base $u_{n+1} = u_n + a \times m$ avec $m$ entier. On conclut alors que $a$ divise $u_n$ pour tout $n \ge n_0$. La notation $u_n \equiv 0 \pmod a$ exprime la même propriété.

**Exemple.** Montrons que $6$ divise $7^n - 1$ pour tout $n \in \mathbb{N}$. Pour $n = 0$, $7^0 - 1 = 0 = 6 \times 0$. Supposons $7^n - 1 = 6k$ avec $k \in \mathbb{Z}$. Alors $7^{n+1} - 1 = 7 \cdot 7^n - 1 = 7(6k + 1) - 1 = 42k + 6 = 6(7k + 1)$, donc $6$ divise $7^{n+1} - 1$. Par récurrence, $6$ divise $7^n - 1$ pour tout $n$. Montrons aussi que $7$ divise $9^n - 2^n$ pour tout $n \in \mathbb{N}$ : au rang $0$, $1 - 1 = 0$. Si $9^n - 2^n = 7k$, alors $9^{n+1} - 2^{n+1} = 9 \cdot 9^n - 2 \cdot 2^n = 9(9^n - 2^n) + 7 \cdot 2^n = 7(9k + 2^n)$. La propriété est héréditaire.

**Puissances et combinaisons linéaires.** Une erreur classique consiste à vouloir multiplier l'hypothèse par la base : si $a$ divise $u_n$, alors $a$ divise $q\,u_n$ pour tout entier $q$, mais rien ne garantit que $a$ divise $u_{n+1}$ sans correction. La méthode sûre consiste à écrire $u_{n+1}$ comme combinaison linéaire de $u_n$ et d'un terme explicitement divisible par $a$. Pour $u_n = 2^{n+2} + 3^{2n+1}$, on calcule ainsi $u_{n+1} = 2^{n+3} + 3^{2n+3} = 2 \cdot 2^{n+2} + 9 \cdot 3^{2n+1} = 2 u_n + 7 \cdot 3^{2n+1}$. Comme $u_0 = 4 + 3 = 7$, une récurrence immédiate montre que $7$ divise $u_n$ pour tout $n \in \mathbb{N}$.

**Exemple.** Montrons que $9$ divise $u_n = 4^n + 6n - 1$ pour tout $n \in \mathbb{N}$. Pour $n = 0$, $u_0 = 1 + 0 - 1 = 0$. Supposons $u_n = 9k$. Alors
$$u_{n+1} = 4^{n+1} + 6(n+1) - 1 = 4(4^n + 6n - 1) - 18n + 9 = 4 u_n - 9(2n - 1) = 9\bigl(4k - 2n + 1\bigr).$$
Donc $9$ divise $u_{n+1}$, et la propriété est vraie pour tout $n \in \mathbb{N}$. Le terme correctif $-18n + 9$ est indispensable : il montre pourquoi on ne peut pas se contenter de multiplier l'hypothèse par $4$.

**Sommes de termes et récurrence.** Pour démontrer une formule de somme $\sum_{k=1}^n w_k = S(n)$ par récurrence, l'initialisation consiste à vérifier la formule pour $n = n_0$, et l'hérédité à écrire
$$\sum_{k=1}^{n+1} w_k = \sum_{k=1}^n w_k + w_{n+1} = S(n) + w_{n+1},$$
puis à réduire cette expression pour retrouver $S(n+1)$. Pour $\sum_{k=1}^n k = \frac{n(n+1)}{2}$, on réduit $\frac{n(n+1)}{2} + (n+1) = \frac{(n+1)(n+2)}{2}$. De même, pour $\sum_{k=1}^n k^2 = \frac{n(n+1)(2n+1)}{6}$, on ajoute $(n+1)^2$ à $\frac{n(n+1)(2n+1)}{6}$, on factorise par $n+1$ et l'on reconnaît $\frac{(n+1)(n+2)(2n+3)}{6}$, car $(n+2)(2n+3) = n(2n+1) + 6(n+1)$. La formule est vraie pour tout $n \ge 1$.

**Exemple.** Démontrons que la somme des $n$ premiers entiers impairs vaut $n^2$ : $\sum_{k=1}^n (2k-1) = n^2$. Au rang $n = 1$, $1 = 1^2$. Si la propriété est vraie au rang $n$, alors $\sum_{k=1}^{n+1} (2k-1) = n^2 + (2(n+1) - 1) = n^2 + 2n + 1 = (n+1)^2$. De même, pour la somme des cubes, on vérifie que $\sum_{k=1}^n k^3 = \left(\frac{n(n+1)}{2}\right)^2$ : à l'étape d'hérédité, en ajoutant $(n+1)^3 = (n+1)^2(n+1)$, on factorise par $(n+1)^2$ pour obtenir $(n+1)^2\left(\frac{n^2}{4} + n + 1\right) = \frac{(n+1)^2(n+2)^2}{4}$.

**Sommes géométriques et sommes télescopiques.** Pour $q$ réel différent de $1$ et $n \in \mathbb{N}$,
$$\sum_{k=0}^{n} q^k = 1 + q + \dots + q^n = \frac{1 - q^{n+1}}{1 - q}.$$
La démonstration la plus courte utilise le télescopage : $(1-q)\sum_{k=0}^n q^k = \sum_{k=0}^n q^k - \sum_{k=0}^n q^{k+1} = 1 - q^{n+1}$. La récurrence est immédiate : au rang $0$, $\frac{1-q}{1-q} = 1$ ; si la formule vaut au rang $n$, alors $\frac{1-q^{n+1}}{1-q} + q^{n+1} = \frac{1 - q^{n+1} + q^{n+1} - q^{n+2}}{1-q} = \frac{1 - q^{n+2}}{1-q}$. Plus généralement, une somme télescopique vérifie $\sum_{k=1}^n (a_k - a_{k+1}) = a_1 - a_{n+1}$, ce qui donne par exemple $\sum_{k=1}^n \frac{1}{k(k+1)} = \sum_{k=1}^n \left(\frac{1}{k} - \frac{1}{k+1}\right) = 1 - \frac{1}{n+1}$.

**Exemple.** Pour $q = 2$, la formule donne $1 + 2 + \dots + 2^n = 2^{n+1} - 1$. Pour $q = \frac{1}{3}$, elle donne $\sum_{k=0}^n \left(\frac{1}{3}\right)^k = \frac{1 - (1/3)^{n+1}}{1 - 1/3} = \frac{3}{2}\left(1 - \frac{1}{3^{n+1}}\right)$. En combinant linéarité et somme géométrique, on obtient $\sum_{k=0}^n (3 \cdot 2^k - 1) = 3(2^{n+1} - 1) - (n+1) = 3 \cdot 2^{n+1} - n - 4$ pour tout $n \in \mathbb{N}$.

**Méthode pratique.** Pour une divisibilité, écrire $P(n)$ sous la forme « il existe $k_n \in \mathbb{Z}$ tel que $u_n = a\,k_n$ », initialiser, puis exprimer $u_{n+1}$ en fonction de $u_n$ et d'un multiple de $a$ bien choisi. Pour une somme, isoler le dernier terme, remplacer la somme des $n$ premiers termes par l'hypothèse de récurrence, factoriser et reconnaître $S(n+1)$. Toujours contrôler la formule sur un petit rang avant de se lancer.

**Pièges à éviter.** Croire que si $a$ divise $u_n$ alors $a$ divise $u_{n+1}$ ; multiplier par la base sans corriger le reste ; oublier que la somme géométrique exige $q \neq 1$ ; écrire directement $\sum_{k=1}^{n+1} w_k = S(n+1)$ sans faire apparaître le terme $w_{n+1}$ ; conclure pour tout $n$ alors que l'initialisation ne vaut qu'à partir d'un autre rang ; confondre $\sum_{k=1}^n k^2$ et $\left(\sum_{k=1}^n k\right)^2$.`,
  },
  "tle-recurrence-inegalites": {
    title: r`Récurrence et inégalités`,
    kind: "cours",
    body: r`**Le mécanisme de l'hérédité pour les inégalités.** Pour démontrer par récurrence qu'une propriété $P(n)$ portant sur des inégalités est vraie pour tout $n \ge n_0$, on vérifie $P(n_0)$, puis on suppose $P(n)$ vraie pour un entier $n \ge n_0$ quelconque et on démontre $P(n+1)$. Pour les suites, l'hérédité s'obtient presque toujours en appliquant une fonction croissante : si $u_n \le v_n$ et si $f$ est croissante sur un intervalle contenant $u_n$ et $v_n$, alors $f(u_n) \le f(v_n)$. Pour une suite récurrente $u_{n+1} = f(u_n)$, on utilise la croissance de $f$ sur un intervalle stable $I$, c'est-à-dire tel que $f(I) \subset I$, ce qui permet de transporter l'inégalité d'un rang au suivant. Si $f$ est décroissante, l'ordre s'inverse à chaque application : la suite alterne autour de son point fixe et l'on étudie plutôt $f \circ f$, qui est croissante.

**Exemple.** Montrons que $2^n \ge n + 1$ pour tout $n \in \mathbb{N}$. Pour $n = 0$ : $2^0 = 1 \ge 1$. Supposons $2^n \ge n+1$. Alors $2^{n+1} = 2 \cdot 2^n \ge 2(n+1) = 2n + 2 \ge n + 2$, car $n \ge 0$. La propriété est héréditaire, donc vraie pour tout $n$. Montrons de même que $n! \ge 2^{n-1}$ pour tout $n \ge 1$ : au rang $1$, $1! = 1 \ge 1$. Si $n! \ge 2^{n-1}$ avec $n \ge 1$, alors $(n+1)! = (n+1)\,n! \ge 2 \cdot 2^{n-1} = 2^n$ car $n + 1 \ge 2$. L'hérédité est établie à partir du rang $1$.

**Inégalité de Bernoulli.** Pour tout réel $a \ge -1$ et tout entier $n \in \mathbb{N}$,
$$(1+a)^n \ge 1 + na.$$
Démonstration par récurrence : pour $n = 0$, les deux membres valent $1$. Si $(1+a)^n \ge 1+na$, alors, puisque $1+a \ge 0$, en multipliant par $1+a$ on obtient
$$(1+a)^{n+1} \ge (1+na)(1+a) = 1 + (n+1)a + na^2 \ge 1 + (n+1)a.$$
Cette inégalité très souple donne des minorations utiles : pour $a = 0{,}05$, $1{,}05^n \ge 1 + 0{,}05n$, ce qui prouve que $1{,}05^n$ tend vers $+\infty$ ; pour $a = 1/n$ avec $n \ge 1$, on obtient $(1 + 1/n)^n \ge 2$. Elle ne fournit en revanche aucune majoration de $(1+a)^n$ lorsque $a > 0$ : pour majorer, on utilise plutôt la formule du binôme ou une étude de fonction.

**Exemple.** Comparons $1{,}02^{100}$ et $3$. L'inégalité de Bernoulli, avec $a = 0{,}02 \ge -1$ et $n = 100$, donne $1{,}02^{100} \ge 1 + 100 \times 0{,}02 = 3$. En revanche, avec $a = -0{,}02$ et $n = 50$, elle ne fournit que $0{,}98^{50} \ge 0$, minoration trop grossière pour être utile, car $0{,}98^{50} \approx 0{,}364$. Enfin, $(1 + 1/n)^n \ge 2$ pour tout $n \ge 1$, mais cette minoration ne prouve pas la convergence de la suite $(1 + 1/n)^n$ : il faudrait aussi une majoration, que Bernoulli ne donne pas.

**Bornes et intervalles stables.** Démontrer qu'une suite est bornée par récurrence revient à exhiber un intervalle $I = [m, M]$ tel que $u_{n_0} \in I$ et $f(I) \subset I$ pour une suite récurrente $u_{n+1} = f(u_n)$. L'étape d'hérédité consiste à montrer que si $m \le u_n \le M$, alors $m \le f(u_n) \le M$. Si $f$ est croissante sur $[m, M]$, il suffit de vérifier $f(m) \ge m$ et $f(M) \le M$. Si $f$ est décroissante sur $[m, M]$, son image de $[m, M]$ est $[f(M), f(m)]$ et il suffit de vérifier $f(M) \ge m$ et $f(m) \le M$. Une fois cet invariant établi, la suite est bornée pour tout $n \ge n_0$, et si de plus elle est monotone, le théorème de convergence monotone s'applique.

**Exemple.** Soit $u_0 = 1$ et $u_{n+1} = \frac{4}{u_n + 2}$. La fonction $f(x) = \frac{4}{x+2}$ est définie et décroissante sur $[1, 2]$, avec $f(1) = \frac{4}{3} \ge 1$ et $f(2) = 1 \le 2$. Donc $f([1, 2]) = [1, \frac{4}{3}] \subset [1, 2]$. Par récurrence, $1 \le u_n \le 2$ pour tout $n \in \mathbb{N}$. On ne peut pas conclure directement à la monotonie, car $f$ est décroissante : les premiers termes sont $u_0 = 1$, $u_1 = \frac{4}{3}$, $u_2 = \frac{6}{5}$, $u_3 = \frac{5}{4}$. En appliquant $f \circ f$, qui est croissante, on montre que les suites $(u_{2n})$ et $(u_{2n+1})$ sont monotones et convergent vers l'unique solution de $\ell = \frac{4}{\ell + 2}$ dans $[1, 2]$, à savoir $\ell = \sqrt{5} - 1$.

**Monotonie d'une suite par récurrence.** Pour établir qu'une suite est croissante (resp. décroissante), on démontre par récurrence la propriété $P(n)$ : $u_{n+1} \ge u_n$ (resp. $u_{n+1} \le u_n$). Pour une suite récurrente $u_{n+1} = f(u_n)$, si $f$ est croissante sur un intervalle stable $I$, la seule vérification de $u_1 \ge u_0$ suffit à entraîner, par application répétée de $f$, l'inégalité $u_{n+1} \ge u_n$ pour tout $n$ : c'est une récurrence où l'hérédité consiste à appliquer $f$ aux deux membres de $u_n \ge u_{n-1}$. Si $f$ est décroissante, on évite d'appliquer $f$ deux fois de suite sans précaution et on compare plutôt $u_{n+2} = f(f(u_n))$ à $u_n$ en utilisant la croissance de $f \circ f$. Pour une suite définie explicitement, on peut aussi démontrer l'hérédité directement, par exemple en étudiant le signe de $u_{n+1} - u_n$.

**Exemple.** Soit $u_0 = 1$ et $u_{n+1} = \sqrt{2 + u_n}$. La fonction $f(x) = \sqrt{2+x}$ est croissante sur $[-2, +\infty[$ et $f([0, 2]) = [\sqrt{2}, 2] \subset [0, 2]$. Une récurrence montre que $0 \le u_n \le 2$ pour tout $n$. De plus $u_1 = \sqrt{3} \ge u_0 = 1$, et par croissance de $f$, l'inégalité $u_n \ge u_{n-1}$ entraîne $u_{n+1} = f(u_n) \ge f(u_{n-1}) = u_n$. La suite est donc croissante et majorée par $2$ : elle converge. Sa limite $\ell$ vérifie $\ell = \sqrt{2 + \ell}$ avec $\ell \ge 0$, donc $\ell^2 = 2 + \ell$, soit $(\ell - 2)(\ell + 1) = 0$, d'où $\ell = 2$.

**Méthode pratique.** Pour un problème d'inégalité par récurrence : identifier une fonction croissante $f$ telle que $u_{n+1} = f(u_n)$, ou majorer et minorer directement l'expression ; choisir un intervalle stable $I$ contenant $u_0$ ; vérifier l'initialisation ; rédiger l'hérédité en citant la croissance de $f$ sur $I$ ; conclure pour tout $n \ge n_0$. Pour la monotonie, démontrer $u_1 \ge u_0$ puis propager par $f$ croissante sur $I$, ou étudier directement le signe de $u_{n+1} - u_n$.

**Pièges à éviter.** Supposer $u_n \le M$ sans démontrer $f(M) \le M$ ; appliquer $f$ à une inégalité alors que $f$ n'est croissante que sur une partie de l'intervalle ; oublier l'initialisation, car l'hérédité seule ne démarre rien ; confondre suite majorée et suite convergente ; écrire que $f$ est croissante sur $I$ sans vérifier que $u_n$ appartient à $I$ à chaque rang ; multiplier membre à membre des inégalités dont un membre est négatif.`,
  },
  "tle-recurrence-methodes": {
    title: r`Méthodes et pièges de la récurrence`,
    kind: "cours",
    body: r`**Le principe de récurrence.** Soit $P(n)$ une propriété portant sur un entier $n \ge n_0$. Si $P(n_0)$ est vraie et si, pour tout entier $n \ge n_0$, $P(n)$ vraie entraîne $P(n+1)$ vraie, alors $P(n)$ est vraie pour tout entier $n \ge n_0$. La première vérification est l'initialisation ; le passage de $P(n)$ à $P(n+1)$ est l'hérédité. Ce principe traduit une propriété fondamentale de $\mathbb{N}$ : toute partie non vide de $\mathbb{N}$ possède un plus petit élément. En effet, si l'ensemble $E$ des entiers $n \ge n_0$ pour lesquels $P(n)$ est fausse était non vide, il admettrait un plus petit élément $m$ ; alors $m > n_0$ car $P(n_0)$ est vraie, et $m - 1 \notin E$, donc $P(m-1)$ est vraie, ce qui par hérédité entraîne $P(m)$ vraie, contradiction. Le principe s'applique aux égalités, aux inégalités, aux divisibilités comme aux propriétés qualitatives (monotonie, appartenance à un intervalle).

**Rédiger l'initialisation et l'hérédité.** Une récurrence se rédige en trois temps clairement séparés. L'initialisation vérifie explicitement $P(n_0)$, sans se contenter de l'affirmer. L'hérédité commence par la phrase « Soit $n \ge n_0$ fixé tel que $P(n)$ soit vraie » : on ne démontre jamais $P(n+1)$ pour une valeur particulière de $n$, et l'hypothèse de récurrence doit être clairement nommée pour être utilisée. On transforme ensuite l'expression du rang $n+1$ pour faire apparaître celle du rang $n$, on substitue l'hypothèse, puis on conclut que $P(n+1)$ est vraie. La conclusion rappelle que, par le principe de récurrence, $P(n)$ est vraie pour tout $n \ge n_0$. Pour les inégalités, on précise la croissance de la fonction utilisée ; pour les divisibilités, on exhibe un entier témoin.

**Exemple.** Démontrons que pour tout $n \ge 1$, $1 + 3 + \dots + (2n-1) = n^2$. Initialisation : pour $n = 1$, $1 = 1^2$. Hérédité : soit $n \ge 1$ tel que $1 + 3 + \dots + (2n-1) = n^2$. Alors $1 + 3 + \dots + (2n-1) + (2n+1) = n^2 + 2n + 1 = (n+1)^2$. La propriété est donc héréditaire à partir du rang $1$. Conclusion : pour tout $n \ge 1$, la somme des $n$ premiers entiers impairs vaut $n^2$. Le même gabarit fonctionne pour $n! \ge 2^{n-1}$ ou pour une propriété de divisibilité, en adaptant la forme de $P(n)$.

**Récurrence à partir d'un rang.** Le principe s'applique à partir de n'importe quel rang $n_0$ : certaines propriétés ne sont vraies qu'à partir d'un certain seuil, et l'initialisation doit alors être faite à ce rang. L'inégalité $2^n \ge n^2$ illustre les deux phénomènes. Elle est vraie pour $n = 0, 1, 2$, fausse pour $n = 3$ car $8 < 9$, puis vraie pour tout $n \ge 4$. L'initialisation se fait donc au rang $4$ : $2^4 = 16 \ge 16$. Pour l'hérédité, si $2^n \ge n^2$ avec $n \ge 4$, alors $2^{n+1} = 2 \cdot 2^n \ge 2n^2$, et $2n^2 - (n+1)^2 = n^2 - 2n - 1 = (n-1)^2 - 2 > 0$ pour $n \ge 4$. Donc $2^{n+1} \ge (n+1)^2$. La conclusion vaut pour tout $n \ge 4$, mais pas pour $n = 3$. Il serait faux d'écrire que la propriété est vraie pour tout $n \in \mathbb{N}$.

**Exemple.** Montrons que $n! \ge 2^n$ pour tout $n \ge 4$. Initialisation : $4! = 24 \ge 16 = 2^4$. Hérédité : soit $n \ge 4$ tel que $n! \ge 2^n$. Alors $(n+1)! = (n+1)\,n! \ge (n+1)\,2^n \ge 2 \cdot 2^n = 2^{n+1}$, car $n + 1 \ge 5 \ge 2$. Conclusion : $n! \ge 2^n$ pour tout $n \ge 4$. Les premiers rangs confirment le seuil : $1! = 1 < 2$, $2! = 2 < 4$, $3! = 6 < 8$, puis l'inégalité bascule au rang $4$. On repère ainsi le rang de départ en calculant les premiers termes avant de rédiger.

**Erreurs fréquentes dans une récurrence.** Cinq erreurs reviennent le plus souvent. Premièrement, vérifier seulement quelques rangs : la propriété « $n^2 + n + 41$ est premier » est vraie pour $n = 0, 1, \dots, 39$ mais fausse pour $n = 40$, puisque $40^2 + 40 + 41 = 1681 = 41^2$. Deuxièmement, omettre l'initialisation : l'hérédité peut être vraie sans que la propriété le soit jamais, comme « $n = n + 1$ », qui est héréditaire mais fausse partout. Troisièmement, démontrer l'hérédité pour une valeur particulière de $n$ au lieu d'un $n$ quelconque. Quatrièmement, utiliser $P(n+1)$ dans la preuve de $P(n+1)$, ce qui est un raisonnement circulaire. Cinquièmement, oublier la conclusion ou conclure pour tout $n$ alors que l'initialisation ne porte que sur $n \ge n_0$.

**Méthode pratique.** 1. Identifier le rang de départ en testant les premiers termes. 2. Écrire $P(n)$ explicitement, avec quantificateur si besoin. 3. Rédiger l'initialisation en détaillant le calcul. 4. Poser « Soit $n \ge n_0$ tel que $P(n)$ », écrire l'expression au rang $n+1$, faire apparaître $P(n)$, substituer. 5. Utiliser la croissance d'une fonction ou une majoration pour terminer l'hérédité. 6. Conclure en citant le principe de récurrence et le bon rang.

**Pièges à éviter.** Écrire « pour $n$ quelconque, $P(n)$ est vraie » avant de l'avoir démontrée ; confondre l'hypothèse de récurrence avec la propriété à prouver ; initialiser au mauvais rang ; oublier de vérifier que la fonction appliquée est croissante sur tout l'intervalle utile ; sauter la conclusion ; croire qu'une propriété vérifiée sur dix rangs est démontrée.`,
  },
  "tle-sommes-va-echantillon": {
    title: r`Échantillon, somme $S_n$ et moyenne $M_n$`,
    kind: "cours",
    body: r`**Échantillon aléatoire de taille $n$.** Un **échantillon** de taille $n$ d'une loi de probabilité est une famille $X_1, \ldots, X_n$ de variables aléatoires **indépendantes** et **de même loi** (on dit aussi indépendantes et identiquement distribuées). Concrètement, on répète $n$ fois de façon indépendante la même expérience aléatoire et on note $X_i$ le résultat de la $i$-ième répétition. Si la loi commune a pour espérance $\mu$ et pour variance $\sigma^2$, alors $E(X_i) = \mu$ et $V(X_i) = \sigma^2$ pour tout $i$.

**Exemple.** On lance $n$ fois un dé équilibré de façon indépendante et $X_i$ désigne le numéro obtenu au $i$-ième lancer. Alors $X_1, \ldots, X_n$ forment un échantillon de la loi uniforme sur $\{1, \ldots, 6\}$, avec
$$\mu = \frac{1+2+3+4+5+6}{6} = 3{,}5, \qquad \sigma^2 = \frac{91}{6} - 3{,}5^2 = \frac{35}{12} \approx 2{,}917.$$
En effet, $E(X_i^2) = \frac{1^2+2^2+\cdots+6^2}{6} = \frac{91}{6}$ et $V(X_i) = E(X_i^2)-E(X_i)^2 = \frac{91}{6}-\frac{49}{4} = \frac{35}{12}$.

**Remarque.** Les valeurs observées $x_1, \ldots, x_n$ sont des nombres fixes une fois l'expérience réalisée ; avant le tirage, ce sont les variables $X_1, \ldots, X_n$ qui sont aléatoires. Un tirage sans remise dans une population finie ne donne pas des variables indépendantes. En revanche, un tirage avec remise, ou $n$ expériences répétées dans des conditions identiques et indépendantes, produit un échantillon.

**Somme $S_n$ d'un échantillon.** On appelle **somme** de l'échantillon la variable aléatoire
$$S_n = X_1 + X_2 + \cdots + X_n.$$
La linéarité de l'espérance, vraie sans hypothèse d'indépendance, donne
$$E(S_n) = \sum_{i=1}^{n} E(X_i) = n\mu.$$
L'indépendance des variables $X_i$ permet d'appliquer l'additivité de la variance :
$$V(S_n) = \sum_{i=1}^{n} V(X_i) = n\sigma^2, \qquad \sigma(S_n) = \sqrt{V(S_n)} = \sqrt{n}\,\sigma.$$
La variance de la somme croît donc proportionnellement à $n$, et son écart type comme $\sqrt{n}$.

**Exemple.** Pour l'échantillon de $n = 60$ lancers du dé équilibré ($\mu = 3{,}5$, $\sigma^2 = \frac{35}{12}$), on obtient
$$E(S_{60}) = 60 \times 3{,}5 = 210, \qquad V(S_{60}) = 60 \times \frac{35}{12} = 5 \times 35 = 175, \qquad \sigma(S_{60}) = \sqrt{175} = 5\sqrt{7} \approx 13{,}23.$$
En moyenne, la somme de $60$ lancers vaut $210$, avec un écart typique de l'ordre de $13$ points. Comparons avec l'erreur qui consisterait à multiplier l'écart type par $n$ : $60 \times \sqrt{35/12} \approx 102{,}5$, très loin de $\sqrt{60} \times \sqrt{35/12} = 5\sqrt{7} \approx 13{,}23$.

**Moyenne $M_n$ d'un échantillon.** La **moyenne** de l'échantillon est la variable aléatoire
$$M_n = \frac{S_n}{n} = \frac{1}{n}\sum_{i=1}^{n} X_i.$$
Comme $M_n = \frac{1}{n}S_n$ est une transformation affine de $S_n$, les formules de la variance affine donnent
$$E(M_n) = \frac{1}{n}E(S_n) = \frac{n\mu}{n} = \mu, \qquad V(M_n) = \left(\frac{1}{n}\right)^2 V(S_n) = \frac{n\sigma^2}{n^2} = \frac{\sigma^2}{n}, \qquad \sigma(M_n) = \frac{\sigma}{\sqrt{n}}.$$
La moyenne $M_n$ a donc la même espérance $\mu$ que chaque variable $X_i$ : elle est centrée sur la moyenne théorique. Sa variance, elle, est divisée par $n$ : plus l'échantillon est grand, plus la moyenne est stable autour de $\mu$.

**Exemple.** Pour le même dé et $n = 60$,
$$E(M_{60}) = 3{,}5, \qquad V(M_{60}) = \left(\frac{1}{60}\right)^2 \times 175 = \frac{175}{3600} = \frac{7}{144} \approx 0{,}0486, \qquad \sigma(M_{60}) = \frac{\sqrt{7}}{12} \approx 0{,}221.$$
La moyenne de $60$ lancers vaut en moyenne $3{,}5$, avec un écart type d'environ $0{,}22$. Pour diviser l'écart type de $M_n$ par $2$, il faut multiplier la taille de l'échantillon par $4$ ; pour le diviser par $10$, par $100$. Le gain de précision est donc relativement lent, de l'ordre de $\sqrt{n}$.

**Fréquence empirique et interprétation.** Si $X_i$ est l'indicatrice d'un événement $A$ de probabilité $p$ lors de la $i$-ième répétition indépendante d'une expérience, alors les $X_i$ forment un échantillon de variables de Bernoulli de paramètre $p$. La somme $S_n$ compte le nombre de réalisations de $A$ et la fréquence observée $F_n = \frac{S_n}{n}$ vérifie
$$E(F_n) = p, \qquad V(F_n) = \frac{p(1-p)}{n}, \qquad \sigma(F_n) = \sqrt{\frac{p(1-p)}{n}}.$$
La fréquence observée est centrée sur la probabilité $p$, avec une dispersion qui diminue comme $\frac{1}{\sqrt{n}}$.

**Exemple.** Pour $p = 0{,}5$ et $n = 400$, on a $V(F_{400}) = \frac{0{,}25}{400} = \frac{1}{1600}$ et $\sigma(F_{400}) = \frac{1}{40} = 0{,}025$. La fréquence observée sur $400$ essais est donc en moyenne égale à $0{,}5$, avec un écart type de $2{,}5$ points de pourcentage. Pour $n = 1600$, l'écart type est divisé par $2$ et vaut $1{,}25$ point de pourcentage.

**Méthode pratique.** Pour étudier $S_n$ et $M_n$ :
1. Identifier le modèle : variables indépendantes et de même loi, puis donner $\mu$ et $\sigma^2$ pour une variable $X_1$.
2. Pour $S_n$ : $E(S_n) = n\mu$, $V(S_n) = n\sigma^2$, $\sigma(S_n) = \sqrt{n}\,\sigma$.
3. Pour $M_n$ : $E(M_n) = \mu$, $V(M_n) = \frac{\sigma^2}{n}$, $\sigma(M_n) = \frac{\sigma}{\sqrt{n}}$.
4. Interpréter : niveau moyen attendu, dispersion typique, effet de la taille $n$.

**Pièges à éviter.** Écrire $E(S_n) = \mu$ au lieu de $n\mu$ ; écrire $V(M_n) = \sigma^2$ ou $\frac{\sigma^2}{n^2}$ ; additionner les écarts types au lieu des variances ; oublier que l'additivité de la variance exige l'indépendance (un tirage sans remise ne convient pas) ; confondre $\sigma(M_n)$ et $V(M_n)$ ; croire que multiplier $n$ par $4$ divise l'écart type par $4$ (il est seulement divisé par $2$).`,
  },
  "tle-sommes-va-formulaire-sommes": {
    title: r`Formulaire — sommes de variables aléatoires et échantillon`,
    kind: "formulaire",
    body: r`**Linéarité de l'espérance.** Pour toutes variables aléatoires $X$ et $Y$ admettant une espérance, et tous réels $a$, $b$, $c$ :
- $E(X+Y) = E(X)+E(Y)$ et $E(X-Y) = E(X)-E(Y)$, sans aucune hypothèse d'indépendance ;
- $E(aX+b) = aE(X)+b$, et en particulier $E(c) = c$ pour toute constante $c$ ;
- $E(aX+bY+c) = aE(X)+bE(Y)+c$ ;
- plus généralement, $E(X_1+\cdots+X_n) = E(X_1)+\cdots+E(X_n)$ et $E\left(\sum_{i=1}^{n} a_iX_i\right) = \sum_{i=1}^{n} a_iE(X_i)$.

Pour un échantillon de variables $X_1, \ldots, X_n$ de même espérance $\mu$, on a $E(S_n) = n\mu$ et $E(M_n) = \mu$. Formulation type : « par linéarité de l'espérance, $E(X+Y) = E(X)+E(Y)$ », sans mention d'indépendance.

**Variance et écart type d'une somme.** Pour tous réels $a$ et $b$ :
- $V(aX+b) = a^2V(X)$ et $\sigma(aX+b) = \lvert a\rvert\,\sigma(X)$ ; en particulier $V(X+b) = V(X)$ et $V(-X) = V(X)$.
- Si $X$ et $Y$ sont **indépendantes** : $V(X+Y) = V(X)+V(Y)$, $V(X-Y) = V(X)+V(Y)$ et $V(aX+bY) = a^2V(X)+b^2V(Y)$.
- Sous l'hypothèse d'indépendance : $\sigma(X+Y) = \sqrt{\sigma(X)^2+\sigma(Y)^2}$, qui est en général différent de $\sigma(X)+\sigma(Y)$.
- Pour des variables $X_1, \ldots, X_n$ indépendantes : $V(X_1+\cdots+X_n) = V(X_1)+\cdots+V(X_n)$ et $\sigma(X_1+\cdots+X_n) = \sqrt{\sigma(X_1)^2+\cdots+\sigma(X_n)^2}$.
- Si elles sont de plus de même loi, de variance $\sigma^2$ : $V(S_n) = n\sigma^2$ et $\sigma(S_n) = \sqrt{n}\,\sigma$.
- Sans indépendance : $V(X+Y) = V(X)+V(Y)+2\operatorname{Cov}(X,Y)$ (approfondissement) ; l'additivité n'est pas garantie.

Formulation type : « les variables étant indépendantes, les variances s'additionnent ; on en déduit l'écart type en prenant la racine carrée ».

**Échantillon, somme $S_n$ et moyenne $M_n$.** Soit $X_1, \ldots, X_n$ un échantillon de taille $n$ : variables indépendantes, de même loi, d'espérance $\mu$ et de variance $\sigma^2$. On pose $S_n = X_1+\cdots+X_n$ et $M_n = \frac{S_n}{n}$. Alors :
- $E(S_n) = n\mu$, $V(S_n) = n\sigma^2$ et $\sigma(S_n) = \sqrt{n}\,\sigma$ ;
- $E(M_n) = \frac{1}{n}E(S_n) = \mu$, $V(M_n) = \frac{1}{n^2}V(S_n) = \frac{\sigma^2}{n}$ et $\sigma(M_n) = \frac{\sigma}{\sqrt{n}}$.

Si les $X_i$ sont des indicatrices indépendantes d'un événement de probabilité $p$, la fréquence empirique $F_n = \frac{S_n}{n}$ vérifie $E(F_n) = p$, $V(F_n) = \frac{p(1-p)}{n}$ et $\sigma(F_n) = \sqrt{\frac{p(1-p)}{n}}$.

Formulation type : « la moyenne $M_n$ est centrée sur $\mu$ ; lorsque la taille $n$ de l'échantillon est multipliée par $4$, son écart type est divisé par $2$ ».

**Loi binomiale et sommes de Bernoulli.** Pour une variable de Bernoulli $B$ de paramètre $p$ (qui vaut $1$ avec la probabilité $p$ et $0$ avec la probabilité $1-p$) :
$$E(B) = p, \qquad V(B) = p(1-p), \qquad \sigma(B) = \sqrt{p(1-p)}.$$
Si $X$ suit la loi binomiale $\mathcal{B}(n,p)$, alors $X$ est la somme de $n$ variables de Bernoulli indépendantes de paramètre $p$, et
$$E(X) = np, \qquad V(X) = np(1-p), \qquad \sigma(X) = \sqrt{np(1-p)}.$$
Stabilité : si $X\sim\mathcal{B}(n,p)$ et $Y\sim\mathcal{B}(m,p)$ sont indépendantes, alors $X+Y\sim\mathcal{B}(n+m,p)$. De plus, $p(1-p)\le\frac{1}{4}$, avec égalité pour $p = \frac{1}{2}$.

**Exemple.** Pour $X\sim\mathcal{B}(100\,;\,0{,}3)$, on a $E(X) = 100\times 0{,}3 = 30$, $V(X) = 100\times 0{,}3\times 0{,}7 = 21$ et $\sigma(X) = \sqrt{21}\approx 4{,}58$.

**Méthode pratique.** Pour choisir la bonne formule : (1) pour une grandeur additive (gain total, nombre de succès, coût total), utiliser la linéarité de l'espérance ; (2) pour la variance d'une somme, vérifier l'indépendance, puis additionner les variances et non les écarts types ; (3) pour un nombre de succès dans $n$ épreuves de Bernoulli indépendantes et identiques, utiliser la loi binomiale avec $E = np$ et $V = np(1-p)$ ; (4) pour la moyenne d'un échantillon, diviser la variance par $n$.

**Pièges à éviter.** Exiger l'indépendance pour la linéarité de l'espérance ; additionner les variances sans indépendance ; écrire $V(aX+b) = a^2V(X)+b$ ou $V(X-Y) = V(X)-V(Y)$ ; additionner les écarts types ; oublier le facteur $(1-p)$ dans la variance binomiale ; confondre $V(S_n) = n\sigma^2$ et $V(M_n) = \frac{\sigma^2}{n}$.`,
  },
  "tle-sommes-va-independance": {
    title: r`Approfondissement — indépendance, $E(XY)$ et covariance`,
    kind: "approfondissement",
    body: r`**Indépendance et espérance d'un produit.** Deux variables aléatoires $X$ et $Y$ sont **indépendantes** lorsque, pour toutes valeurs $x$ et $y$,
$$P\big((X=x)\cap(Y=y)\big) = P(X=x)\,P(Y=y).$$
Cette définition équivaut à $P((X\in A)\cap(Y\in B)) = P(X\in A)\,P(Y\in B)$ pour toutes parties $A$ et $B$ de valeurs possibles. Le résultat suivant est un **approfondissement** : il n'est pas exigible au titre du programme de spécialité 2027, mais il éclaire l'additivité de la variance.

**Propriété.** Si $X$ et $Y$ sont indépendantes et admettent une espérance, alors $XY$ admet une espérance et
$$E(XY) = E(X)\,E(Y).$$

**Démonstration.** Dans le cas où $X$ prend les valeurs $x_1, \ldots, x_r$ et $Y$ les valeurs $y_1, \ldots, y_s$, notons $p_i = P(X=x_i)$ et $q_j = P(Y=y_j)$. Par indépendance, $P\big((X=x_i)\cap(Y=y_j)\big) = p_i q_j$, donc
$$E(XY) = \sum_{i=1}^{r}\sum_{j=1}^{s} x_i y_j\,p_i q_j = \left(\sum_{i=1}^{r} x_i p_i\right)\left(\sum_{j=1}^{s} y_j q_j\right) = E(X)\,E(Y).$$

**Exemple.** $X$ prend les valeurs $-1$ et $1$ avec la probabilité $\frac{1}{2}$ chacune, $Y$ prend les valeurs $0$ et $2$ avec la probabilité $\frac{1}{2}$ chacune, et $X$ et $Y$ sont indépendantes. Alors $E(X) = 0$ et $E(Y) = 1$, donc $E(XY) = 0$. Directement, $XY$ vaut $0$ avec la probabilité $\frac{1}{2}$, et $-2$ ou $2$ avec la probabilité $\frac{1}{4}$ chacun, d'où $E(XY) = -2\times\frac{1}{4}+2\times\frac{1}{4} = 0$.

**Covariance et variance d'une somme.** La **covariance** de $X$ et $Y$ est le réel
$$\operatorname{Cov}(X,Y) = E\Big(\big(X-E(X)\big)\big(Y-E(Y)\big)\Big) = E(XY) - E(X)\,E(Y),$$
la dernière égalité s'obtenant en développant le produit et en utilisant la linéarité de l'espérance. La covariance est positive lorsque $X$ et $Y$ ont tendance à varier dans le même sens, négative lorsqu'ils varient en sens contraire ; elle dépend des unités choisies. On vérifie aisément que $\operatorname{Cov}(X,X) = V(X)$, que la covariance est symétrique, et que pour tous réels $a$, $b$, $c$ et $d$,
$$\operatorname{Cov}(aX+b, cY+d) = ac\,\operatorname{Cov}(X,Y), \qquad \operatorname{Cov}(X+Y,Z) = \operatorname{Cov}(X,Z)+\operatorname{Cov}(Y,Z).$$
Comme $E(XY)=E(X)E(Y)$, la notion de covariance et les formules qui suivent sont des compléments hors du programme de spécialité ; elles éclairent ce qui se passe lorsque l'indépendance manque.

**Formule.** Pour toutes variables aléatoires $X$ et $Y$,
$$V(X+Y) = V(X)+V(Y)+2\operatorname{Cov}(X,Y).$$
Si $X$ et $Y$ sont indépendantes, alors $\operatorname{Cov}(X,Y) = E(XY)-E(X)E(Y) = 0$ et l'on retrouve l'additivité $V(X+Y) = V(X)+V(Y)$. Plus généralement,
$$V\left(\sum_{i=1}^{n} X_i\right) = \sum_{i=1}^{n} V(X_i) + 2\sum_{1\le i<j\le n}\operatorname{Cov}(X_i,X_j).$$

**Exemple.** Deux indicateurs $X$ et $Y$ vérifient $P(X=1)=P(Y=1)=\frac{1}{2}$ et $P\big((X=1)\cap(Y=1)\big)=\frac{1}{5}$. La loi jointe donne $P(X=1,Y=0)=P(X=0,Y=1)=\frac{3}{10}$ et $P(X=0,Y=0)=\frac{1}{5}$. Alors $E(XY)=\frac{1}{5}$ et $E(X)E(Y)=\frac{1}{4}$, donc
$$\operatorname{Cov}(X,Y) = \frac{1}{5}-\frac{1}{4} = -\frac{1}{20} = -0{,}05.$$
Comme $V(X)=V(Y)=\frac{1}{4}$, on obtient $V(X+Y) = \frac{1}{4}+\frac{1}{4}-\frac{1}{10} = \frac{2}{5} = 0{,}4$. Vérifions directement : $X+Y$ vaut $0$, $1$, $2$ avec les probabilités $\frac{1}{5}$, $\frac{3}{5}$, $\frac{1}{5}$ ; son espérance vaut $1$ et $E\big((X+Y)^2\big) = \frac{3}{5}+\frac{4}{5} = \frac{7}{5}$, d'où $V(X+Y) = \frac{7}{5}-1 = \frac{2}{5}$.

**Coefficient de corrélation linéaire et tirages sans remise.** Lorsque $\sigma(X)>0$ et $\sigma(Y)>0$, le **coefficient de corrélation linéaire** de $X$ et $Y$ est
$$\rho(X,Y) = \frac{\operatorname{Cov}(X,Y)}{\sigma(X)\,\sigma(Y)}.$$
C'est un nombre sans unité, compris entre $-1$ et $1$ (inégalité de Cauchy-Schwarz, admise ici). Son signe est celui de la covariance. Plus $\lvert\rho(X,Y)\rvert$ est proche de $1$, plus le nuage de points $(X,Y)$ est proche d'une droite affine : $\rho = 1$ correspond à $Y = aX+b$ avec $a>0$, et $\rho = -1$ à $a<0$. Un coefficient nul signifie seulement qu'il n'y a pas de liaison **linéaire** ; cela n'implique pas l'indépendance.

**Exemple.** Dans la situation précédente, $\sigma(X)=\sigma(Y)=\frac{1}{2}$, donc
$$\rho(X,Y) = \frac{-1/20}{1/4} = -\frac{1}{5} = -0{,}2.$$
La liaison linéaire est faible et de sens contraire. En revanche, si $X$ est uniforme sur $\{-1,0,1\}$ et $Y = X^2$, alors $E(X)=0$, $E(Y)=\frac{2}{3}$ et $E(XY)=E(X^3)=0$, donc $\operatorname{Cov}(X,Y)=0$ et $\rho(X,Y)=0$ : $Y$ dépend pourtant entièrement de $X$, mais de façon non linéaire.

Une application importante de la covariance concerne les tirages sans remise. Une urne contient $N$ boules dont $K$ rouges ; on tire $m$ boules sans remise et $X_i$ indique si la $i$-ième boule est rouge. Chaque $X_i$ suit une loi de Bernoulli de paramètre $p=\frac{K}{N}$. Pour $i\neq j$, $P\big((X_i=1)\cap(X_j=1)\big) = \frac{K(K-1)}{N(N-1)}$, d'où
$$\operatorname{Cov}(X_i,X_j) = \frac{K(K-1)}{N(N-1)} - \frac{K^2}{N^2} = -\frac{K(N-K)}{N^2(N-1)} = -\frac{p(1-p)}{N-1}.$$
La covariance est négative : un tirage rouge réduit la proportion de rouges restantes. Pour $S_m = X_1+\cdots+X_m$,
$$V(S_m) = mp(1-p) + 2\binom{m}{2}\left(-\frac{p(1-p)}{N-1}\right) = mp(1-p)\,\frac{N-m}{N-1}.$$
La variance est inférieure à celle du tirage avec remise, $mp(1-p)$, et s'annule lorsque $m=N$ : le nombre total de boules rouges tirées est alors certain.

**Contre-exemples et limites.** Trois confusions doivent être levées. D'abord, $E(XY)=E(X)E(Y)$, ou de façon équivalente $\operatorname{Cov}(X,Y)=0$, n'entraîne pas l'indépendance : le couple $Y = X^2$ avec $X$ uniforme sur $\{-1,0,1\}$ en est un contre-exemple. En revanche, l'indépendance entraîne l'égalité, et la contraposée est utile : si $E(XY)\neq E(X)E(Y)$, alors $X$ et $Y$ ne sont pas indépendantes. Ensuite, l'additivité de la variance peut échouer dans les deux sens : avec $Y = X$ et $V(X)>0$, on a $V(X+Y) = 4V(X) > 2V(X)$ ; avec deux indicateurs corrélés négativement comme ci-dessus, $V(X+Y) = 0{,}4 < 0{,}5 = V(X)+V(Y)$. Enfin, l'indépendance n'est pas nécessaire pour la linéarité : $E(X+Y) = E(X)+E(Y)$ reste vraie avec $Y = X$, alors que $V(X+Y) = 4V(X)$.

**Méthode pratique.** Pour calculer une covariance et la variance d'une somme :
1. Déterminer les lois marginales, puis $E(X)$ et $E(Y)$.
2. Calculer $E(XY)$ à partir de la loi jointe, ou utiliser $E(XY)=E(X)E(Y)$ lorsque l'indépendance est donnée (approfondissement).
3. Calculer $\operatorname{Cov}(X,Y) = E(XY)-E(X)E(Y)$, puis $V(X+Y) = V(X)+V(Y)+2\operatorname{Cov}(X,Y)$.
4. Si les variables sont indépendantes, conclure directement $V(X+Y) = V(X)+V(Y)$ ; sinon, ne jamais additionner les variances sans tenir compte de la covariance.
5. Pour $n$ variables, additionner les variances et ajouter deux fois la somme de toutes les covariances deux à deux.

**Pièges à éviter.** Dire « indépendantes » pour des variables seulement non corrélées ; déduire l'indépendance de $\operatorname{Cov}(X,Y) = 0$ ; appliquer $V(X+Y) = V(X)+V(Y)$ à des variables dépendantes ; croire que $E(XY) = E(X)E(Y)$ est toujours vraie ou qu'elle est exigible du programme de spécialité (c'est un approfondissement, valable sous hypothèse d'indépendance) ; interpréter $\rho$ voisin de $0$ comme une absence de toute relation ; oublier que la corrélation n'implique pas la causalité.`,
  },
  "tle-sommes-va-methodes": {
    title: r`Méthodes : décomposer une variable aléatoire en somme`,
    kind: "cours",
    body: r`**Repérer une somme de variables de Bernoulli.** Pour un événement $A$, l'indicatrice $I_A$ vaut $1$ si $A$ est réalisé et $0$ sinon. C'est une variable de Bernoulli de paramètre $p = P(A)$, d'espérance $E(I_A) = p$ et de variance $V(I_A) = p(1-p)$. Lorsqu'une variable aléatoire $X$ compte le nombre de réalisations d'un événement parmi $n$ expériences, on l'écrit comme une somme d'indicatrices :
$$X = I_1 + I_2 + \cdots + I_n, \qquad \text{où } I_k \text{ indique la réalisation à l'étape } k.$$
Si les expériences sont indépendantes et ont toutes la même probabilité de succès $p$, alors les $I_k$ sont des variables de Bernoulli indépendantes de paramètre $p$ et $X$ suit la loi binomiale $\mathcal{B}(n,p)$.

**Exemple.** Un élève répond au hasard et indépendamment aux $20$ questions d'un questionnaire à choix multiples, chacune offrant $4$ réponses possibles dont une seule est correcte. Soit $X$ le nombre de réponses correctes. Pour chaque question $k$, la variable $I_k$ vaut $1$ si la réponse est correcte, $0$ sinon : c'est une variable de Bernoulli de paramètre $p = \frac{1}{4}$. Ainsi $X = I_1 + \cdots + I_{20}$ suit la loi binomiale $\mathcal{B}\left(20\,;\,\frac{1}{4}\right)$, et
$$E(X) = 20 \times \frac{1}{4} = 5, \qquad V(X) = 20 \times \frac{1}{4} \times \frac{3}{4} = \frac{15}{4} = 3{,}75, \qquad \sigma(X) = \frac{\sqrt{15}}{2} \approx 1{,}94.$$
En moyenne, l'élève obtient $5$ bonnes réponses sur $20$, avec un écart type d'environ $2$ réponses.

**Exploiter la linéarité de l'espérance.** Si une variable aléatoire s'écrit comme une somme $X = X_1 + \cdots + X_n$, alors
$$E(X) = E(X_1) + \cdots + E(X_n),$$
sans aucune condition d'indépendance. Les termes $X_i$ peuvent être des indicatrices, des variables de Bernoulli ou des grandeurs élémentaires d'une expérience. Pour une combinaison affine, on utilise $E(aX+b) = aE(X)+b$.

**Exemple.** Lors d'un échange de cadeaux, $n$ personnes déposent chacune un cadeau dans un sac, puis chacune tire au hasard un cadeau (toutes les répartitions possibles sont équiprobables). Soit $X$ le nombre de personnes qui reçoivent leur propre cadeau. Pour chaque personne $k$, notons $I_k$ l'indicatrice de l'événement « la personne $k$ reçoit son propre cadeau ». Le cadeau de la personne $k$ est également susceptible d'être tiré par l'une des $n$ personnes, donc $P(I_k = 1) = \frac{1}{n}$ et $E(I_k) = \frac{1}{n}$. Comme $X = I_1 + \cdots + I_n$,
$$E(X) = n \times \frac{1}{n} = 1 \qquad \text{pour tout } n \ge 1.$$
En moyenne, une personne retrouve son propre cadeau, quel que soit le nombre de participants. Les indicatrices $I_k$ ne sont pourtant pas indépendantes, mais la linéarité ne demande aucune indépendance.

**Méthode pratique.** Pour calculer une espérance par linéarité :
1. Nommer les variables élémentaires et vérifier que leur somme redonne bien $X$.
2. Calculer chaque espérance séparément, souvent par symétrie ou équiprobabilité.
3. Additionner sans se préoccuper de l'indépendance.
4. Vérifier que le résultat est cohérent avec les valeurs possibles de $X$.

**Exploiter l'additivité de la variance.** Pour des variables aléatoires indépendantes $X_1, \ldots, X_n$ et des réels $a_1, \ldots, a_n$,
$$V(a_1X_1 + \cdots + a_nX_n) = a_1^2\,V(X_1) + \cdots + a_n^2\,V(X_n).$$
Avant d'appliquer cette formule, il faut **justifier l'indépendance** : répétitions indépendantes d'une même expérience, tirages avec remise, sources d'erreur indépendantes. Si les variables sont de plus identiquement distribuées, $V(X_1+\cdots+X_n) = nV(X_1)$. L'écart type ne s'additionne jamais : on ne le calcule qu'à la fin, par la racine carrée de la variance.

**Exemple.** Un assureur couvre $100$ contrats indépendants. Le coût $X_i$ du $i$-ième contrat, en euros, a pour espérance $E(X_i) = 80$ et pour écart type $\sigma(X_i) = 300$, donc $V(X_i) = 90\,000$. Le coût total $S_{100} = X_1 + \cdots + X_{100}$ vérifie
$$E(S_{100}) = 100 \times 80 = 8\,000, \qquad V(S_{100}) = 100 \times 90\,000 = 9\,000\,000, \qquad \sigma(S_{100}) = 3\,000 \text{ euros}.$$
Le coût moyen par contrat $M_{100} = \frac{S_{100}}{100}$ a pour espérance $80$ euros, pour variance $\frac{90\,000}{100} = 900$ et pour écart type $30$ euros. Le total est donc beaucoup plus dispersé, en valeur absolue, que le coût moyen par contrat.

**Rédiger et interpréter une réponse.** Une réponse complète suit quatre étapes :
1. Modéliser : nommer les variables aléatoires, préciser leur loi, leur indépendance et l'échantillon considéré.
2. Espérance : citer la linéarité, calculer, et donner l'unité.
3. Variance : citer explicitement l'indépendance et l'additivité, calculer la variance puis l'écart type ; se souvenir que la variance s'exprime en unités au carré et l'écart type dans l'unité de $X$.
4. Interpréter : conclure par une phrase replaçant la moyenne et la dispersion typique dans le contexte de l'énoncé.

**Exemple.** On lance $400$ fois une pièce truquée donnant face avec la probabilité $p = 0{,}4$. Le nombre de faces $X$ suit la loi binomiale $\mathcal{B}(400\,;\,0{,}4)$, donc
$$E(X) = 400 \times 0{,}4 = 160, \qquad V(X) = 400 \times 0{,}4 \times 0{,}6 = 96, \qquad \sigma(X) = \sqrt{96} = 4\sqrt{6} \approx 9{,}80.$$
La fréquence de faces $F = \frac{X}{400}$ a pour espérance $E(F) = 0{,}4$, pour variance $V(F) = \frac{0{,}4 \times 0{,}6}{400} = 0{,}0006$ et pour écart type $\sigma(F) = \sqrt{0{,}0006} \approx 0{,}0245$. En moyenne, on obtient $160$ faces, soit une fréquence de $40\,\%$, avec un écart typique d'environ $10$ faces, soit $2{,}5$ points de pourcentage.

**Pièges à éviter.** Calculer une variance de somme sans avoir vérifié l'indépendance ; appliquer l'additivité de la variance à des indicatrices non indépendantes (comme dans l'échange de cadeaux) ; croire que la variance est linéaire ou que $V(X_1+\cdots+X_n) = n^2V(X_1)$ ; oublier que la variance s'exprime en unités au carré ; confondre $E(X^2)$ et $E(X)^2$ ; donner un écart type sans l'interpréter dans le contexte.`,
  },
  "tle-sommes-va-somme": {
    title: r`Somme de deux variables aléatoires`,
    kind: "cours",
    body: r`**Somme de deux variables aléatoires.** Soient $X$ et $Y$ deux variables aléatoires définies sur un même univers probabilisé fini $\Omega$. La **somme** $X+Y$ est la variable aléatoire définie sur $\Omega$ par
$$(X+Y)(\omega) = X(\omega) + Y(\omega) \qquad \text{pour tout } \omega \in \Omega.$$
Si $X$ prend les valeurs $x_1, \ldots, x_r$ et $Y$ les valeurs $y_1, \ldots, y_s$, alors $X+Y$ prend ses valeurs parmi les nombres $x_i+y_j$. Sa loi s'obtient en regroupant les issues qui donnent la même somme :
$$P(X+Y = k) = \sum_{x_i + y_j = k} P\big((X = x_i) \cap (Y = y_j)\big).$$
Lorsque $X$ et $Y$ sont **indépendantes**, chaque probabilité se factorise : $P\big((X = x_i) \cap (Y = y_j)\big) = P(X = x_i)\,P(Y = y_j)$.

**Exemple.** On lance deux dés équilibrés indépendants ; $X$ est le résultat du premier dé et $Y$ celui du second. La somme $X+Y$ prend les valeurs de $2$ à $12$. Pour $2 \le k \le 7$, il y a $k-1$ couples $(x,y)$ tels que $x+y = k$, et pour $7 \le k \le 12$, il y en a $13-k$. Ainsi $P(X+Y = 4) = \frac{3}{36} = \frac{1}{12}$ et $P(X+Y = 7) = \frac{6}{36} = \frac{1}{6}$. La loi de $X+Y$ est symétrique autour de $7$, ce qui donne $E(X+Y) = 7$.

**Linéarité de l'espérance.** Pour toutes variables aléatoires $X$ et $Y$ définies sur un même univers,
$$E(X+Y) = E(X) + E(Y),$$
sans aucune hypothèse d'indépendance. Plus généralement, pour tous réels $a$, $b$ et $c$,
$$E(aX+b) = aE(X)+b \qquad \text{et} \qquad E(aX+bY+c) = aE(X)+bE(Y)+c.$$

**Démonstration.** Notons $x_1, \ldots, x_r$ les valeurs de $X$, $y_1, \ldots, y_s$ celles de $Y$, $p_{ij} = P\big((X=x_i)\cap(Y=y_j)\big)$, $p_i = P(X=x_i)$ et $q_j = P(Y=y_j)$. En regroupant les issues selon la valeur de $X$ ou de $Y$, on a $p_i = \sum_{j=1}^{s} p_{ij}$ et $q_j = \sum_{i=1}^{r} p_{ij}$. Par définition de l'espérance,
$$E(X+Y) = \sum_{i=1}^{r}\sum_{j=1}^{s} (x_i+y_j)\,p_{ij} = \sum_{i=1}^{r} x_i \sum_{j=1}^{s} p_{ij} + \sum_{j=1}^{s} y_j \sum_{i=1}^{r} p_{ij} = \sum_{i=1}^{r} x_i p_i + \sum_{j=1}^{s} y_j q_j = E(X)+E(Y).$$
De même, $E(aX+b) = \sum_{i=1}^{r} (ax_i+b)p_i = a\sum_{i=1}^{r} x_i p_i + b\sum_{i=1}^{r} p_i = aE(X)+b$ car $\sum_{i=1}^{r} p_i = 1$.

**Exemple.** À un jeu, le gain $X$ prend les valeurs $-2$, $1$ et $4$ avec les probabilités $0{,}4$, $0{,}3$ et $0{,}3$, donc $E(X) = -2 \times 0{,}4 + 1 \times 0{,}3 + 4 \times 0{,}3 = 0{,}7$. Un second jeu indépendant rapporte $Y$, égal à $0$ avec la probabilité $0{,}6$ et à $5$ avec la probabilité $0{,}4$, donc $E(Y) = 2$. La linéarité donne $E(X+Y) = 0{,}7+2 = 2{,}7$. Vérifions par la loi de $X+Y$ : les valeurs $-2$, $1$, $3$, $4$, $6$ et $9$ ont pour probabilités $0{,}24$, $0{,}18$, $0{,}16$, $0{,}18$, $0{,}12$ et $0{,}12$, et
$$-2 \times 0{,}24 + 1 \times 0{,}18 + 3 \times 0{,}16 + 4 \times 0{,}18 + 6 \times 0{,}12 + 9 \times 0{,}12 = 2{,}7.$$

**Extension et cas de l'échantillon.** Par récurrence, pour des variables aléatoires $X_1, \ldots, X_n$ définies sur un même univers et des réels $a_1, \ldots, a_n$,
$$E\left(\sum_{i=1}^{n} a_i X_i\right) = \sum_{i=1}^{n} a_i E(X_i).$$
Là encore, ni l'indépendance ni une loi identique ne sont nécessaires. En particulier, si $X_1, \ldots, X_n$ ont toutes la même espérance $\mu$, alors la somme $S_n = X_1 + \cdots + X_n$ et la moyenne $M_n = \frac{S_n}{n}$ vérifient
$$E(S_n) = n\mu, \qquad E(M_n) = \frac{1}{n}E(S_n) = \mu.$$
L'espérance de la moyenne de $n$ variables de même espérance $\mu$ reste donc égale à $\mu$, quelle que soit la taille $n$.

**Exemple.** Un joueur tire $n = 30$ fois indépendamment sur une cible, avec la probabilité $p = 0{,}7$ de toucher à chaque tir. Notons $X$ le nombre total de succès. Pour chaque tir $i$, la variable $B_i$ vaut $1$ en cas de succès et $0$ sinon : c'est une variable de Bernoulli de paramètre $0{,}7$, d'espérance $0{,}7$, et $X = B_1 + \cdots + B_{30}$. La linéarité donne $E(X) = 30 \times 0{,}7 = 21$. Si chaque succès rapporte $5$ points et que chaque tir coûte $2$ points, le score total vaut $Y = 5X - 2 \times 30 = 5X - 60$, donc $E(Y) = 5 \times 21 - 60 = 45$ points.

**Somme de variables de Bernoulli.** Pour un événement $A$, l'indicatrice $I_A$ vaut $1$ si $A$ est réalisé et $0$ sinon. C'est une variable de Bernoulli de paramètre $P(A)$, d'espérance $E(I_A) = P(A)$. Si une variable $X$ compte le nombre d'événements $A_1, \ldots, A_n$ réalisés, alors $X = I_{A_1} + \cdots + I_{A_n}$ et la linéarité donne, sans aucune hypothèse d'indépendance,
$$E(X) = \sum_{k=1}^{n} P(A_k).$$
En particulier, si $P(A_k) = p$ pour tout $k$, alors $E(X) = np$.

**Exemple.** Une usine reçoit $50$ pièces d'un atelier $A$, $30$ d'un atelier $B$ et $20$ d'un atelier $C$. Les taux de défaut sont respectivement $2\,\%$, $3\,\%$ et $5\,\%$. En notant $X$ le nombre de pièces défectueuses dans l'ensemble de la livraison et $I_k$ l'indicatrice « la $k$-ième pièce est défectueuse »,
$$E(X) = 50 \times 0{,}02 + 30 \times 0{,}03 + 20 \times 0{,}05 = 1 + 0{,}9 + 1 = 2{,}9.$$
On attend en moyenne $2{,}9$ pièces défectueuses, résultat valable même si les défauts ne sont pas indépendants.

**Méthode pratique.** Pour calculer l'espérance d'une variable $X$ :
1. Écrire $X$ comme combinaison linéaire de variables élémentaires (indicatrices, gains d'une manche, variables de Bernoulli).
2. Calculer l'espérance de chaque terme, puis appliquer la linéarité terme à terme.
3. Ne jamais exiger l'indépendance pour la linéarité ; en revanche, ne pas remplacer $E(XY)$ par $E(X)E(Y)$ sans hypothèse.
4. Contrôler le résultat : l'espérance d'une variable bornée est comprise entre ses valeurs extrêmes.

**Pièges à éviter.** Croire que $E(X+Y) = E(X)+E(Y)$ exige l'indépendance : la linéarité est toujours vraie. Confondre $E(X^2)$ et $E(X)^2$ : pour $X$ valant $-1$ ou $1$ avec la probabilité $\frac{1}{2}$ chacune, $E(X) = 0$ mais $E(X^2) = 1$. Écrire $E(1/X) = 1/E(X)$ ou $E(XY) = E(X)E(Y)$ sans justifier d'hypothèse. Oublier la constante dans $E(aX+b) = aE(X)+b$.`,
  },
  "tle-sommes-va-variance": {
    title: r`Variance d'une somme de variables indépendantes`,
    kind: "cours",
    body: r`**Variance d'une transformation affine.** Pour toute variable aléatoire $X$ et tous réels $a$ et $b$,
$$V(aX+b) = a^2\,V(X) \qquad \text{et} \qquad \sigma(aX+b) = \lvert a \rvert\,\sigma(X).$$
Ainsi, ajouter une constante ne change pas la variance ($V(X+b) = V(X)$), changer le signe non plus ($V(-X) = V(X)$), mais multiplier par $a$ multiplie la variance par $a^2$ et l'écart type par $\lvert a \rvert$.

**Démonstration.** On sait que $E(aX+b) = aE(X)+b$. Donc
$$aX+b - E(aX+b) = aX+b - \big(aE(X)+b\big) = a\big(X-E(X)\big).$$
En élevant au carré et en prenant l'espérance,
$$V(aX+b) = E\Big(\big(a(X-E(X))\big)^2\Big) = a^2\,E\Big(\big(X-E(X)\big)^2\Big) = a^2\,V(X).$$
Comme $\sigma(X) = \sqrt{V(X)} \ge 0$ et $\sqrt{a^2} = \lvert a \rvert$, on obtient $\sigma(aX+b) = \lvert a \rvert\,\sigma(X)$.

**Exemple.** Une température $C$ mesurée en degrés Celsius a pour variance $V(C) = 4$ et pour écart type $\sigma(C) = 2$. Exprimée en degrés Fahrenheit, elle vaut $F = 1{,}8\,C + 32$. Alors
$$V(F) = 1{,}8^2 \times 4 = 3{,}24 \times 4 = 12{,}96, \qquad \sigma(F) = 1{,}8 \times 2 = 3{,}6.$$
La constante $32$ ne modifie pas la dispersion ; le changement d'unité, lui, multiplie la variance par $3{,}24$. La variance s'exprime en degrés carrés, tandis que l'écart type s'exprime dans l'unité d'origine.

**Additivité de la variance pour des variables indépendantes.** Si $X$ et $Y$ sont **indépendantes**, alors
$$V(X+Y) = V(X)+V(Y) \qquad \text{et, plus généralement,} \qquad V(aX+bY) = a^2V(X)+b^2V(Y)$$
pour tous réels $a$ et $b$. En particulier $V(X-Y) = V(X)+V(Y)$, et l'écart type de la somme vérifie
$$\sigma(X+Y) = \sqrt{V(X)+V(Y)} = \sqrt{\sigma(X)^2+\sigma(Y)^2},$$
qui n'est pas égal en général à $\sigma(X)+\sigma(Y)$.

**Démonstration.** Admettons le résultat d'approfondissement $E(XY) = E(X)E(Y)$ pour deux variables indépendantes (hors programme de spécialité). La formule de Koenig donne
$$V(X+Y) = E\big((X+Y)^2\big) - \big(E(X+Y)\big)^2 = E(X^2)+2E(XY)+E(Y^2)-\big(E(X)+E(Y)\big)^2.$$
En développant le carré et en regroupant,
$$V(X+Y) = \big(E(X^2)-E(X)^2\big)+\big(E(Y^2)-E(Y)^2\big)+2\big(E(XY)-E(X)E(Y)\big) = V(X)+V(Y),$$
car le dernier terme est nul lorsque $X$ et $Y$ sont indépendantes.

**Remarque.** Sans indépendance, l'additivité est fausse. Si $Y = X$, alors $V(X+Y) = V(2X) = 4V(X)$, différent de $2V(X)$ dès que $V(X)>0$. Si $Y = -X$, alors $X+Y = 0$ et $V(X+Y) = 0$, alors que $V(X)+V(Y) = 2V(X)$.

**Exemple.** Deux sources de bruit indépendantes $X$ et $Y$ ont pour variances $V(X) = 9$ et $V(Y) = 16$. Alors $V(X+Y) = 9+16 = 25$ et $\sigma(X+Y) = 5$. De même $V(X-Y) = 25$ et $\sigma(X-Y) = 5$. On remarque que $\sigma(X)+\sigma(Y) = 3+4 = 7 \neq 5$ : les écarts types ne s'additionnent pas.

**Variance d'une somme de variables indépendantes.** Plus généralement, si $X_1, \ldots, X_n$ sont des variables aléatoires indépendantes, alors
$$V(X_1+\cdots+X_n) = V(X_1)+\cdots+V(X_n), \qquad \sigma(X_1+\cdots+X_n) = \sqrt{\sigma(X_1)^2+\cdots+\sigma(X_n)^2},$$
et plus généralement, pour tous réels $a_1, \ldots, a_n$,
$$V\left(\sum_{i=1}^{n} a_i X_i\right) = \sum_{i=1}^{n} a_i^2\,V(X_i).$$
La démonstration se fait par récurrence sur $n$ : la somme partielle $X_1+\cdots+X_k$ est indépendante de $X_{k+1}$, ce qui permet d'appliquer l'additivité à chaque étape. Si les variables sont de plus de même loi, avec $V(X_i) = \sigma^2$, alors $V(X_1+\cdots+X_n) = n\sigma^2$ et $\sigma(X_1+\cdots+X_n) = \sqrt{n}\,\sigma$.

**Exemple.** Un joueur participe à $25$ parties indépendantes ; le gain $X_i$ d'une partie a pour variance $12$ (en euros au carré) et pour écart type $\sqrt{12} = 2\sqrt3 \approx 3{,}46$ euros. Le gain total $S_{25} = X_1+\cdots+X_{25}$ vérifie
$$V(S_{25}) = 25 \times 12 = 300, \qquad \sigma(S_{25}) = \sqrt{300} = 10\sqrt3 \approx 17{,}32 \text{ euros}.$$
L'écart type est multiplié par $5 = \sqrt{25}$, et non par $25$ : $\sigma(S_{25}) = 5 \times 2\sqrt3$, alors que $25 \times 2\sqrt3 \approx 86{,}6$ serait absurde.

**Méthode pratique.** Pour calculer la variance d'une combinaison linéaire :
1. Exprimer la variable étudiée comme combinaison linéaire de variables de base.
2. Vérifier explicitement l'indépendance des variables (manches indépendantes, tirages avec remise, sources indépendantes).
3. Appliquer $V(aX+b) = a^2V(X)$ pour chaque terme, puis additionner les variances.
4. Ne prendre la racine carrée qu'à la fin, pour obtenir l'écart type.

**Variance de la loi binomiale.** Si $X$ suit la loi binomiale $\mathcal{B}(n,p)$, alors $X$ est la somme de $n$ variables de Bernoulli indépendantes $B_1, \ldots, B_n$ de paramètre $p$. Pour une variable de Bernoulli $B$, on a $B^2 = B$, donc $E(B^2) = p$ et
$$V(B) = E(B^2) - E(B)^2 = p - p^2 = p(1-p).$$
La linéarité de l'espérance donne $E(X) = np$, et l'additivité de la variance pour des variables indépendantes donne
$$V(X) = np(1-p), \qquad \sigma(X) = \sqrt{np(1-p)}.$$

**Exemple.** Pour $n = 50$ et $p = 0{,}2$, on obtient $E(X) = 50 \times 0{,}2 = 10$, puis $V(X) = 50 \times 0{,}2 \times 0{,}8 = 8$ et $\sigma(X) = \sqrt{8} = 2\sqrt{2} \approx 2{,}83$. En moyenne, on observe $10$ succès sur $50$ essais, avec une dispersion typique d'environ $2{,}8$ succès. On note que $p(1-p) = \frac{1}{4}-\left(p-\frac{1}{2}\right)^2 \le \frac{1}{4}$ : la variance est maximale pour $p = \frac{1}{2}$.

**Pièges à éviter.** Appliquer $V(X+Y) = V(X)+V(Y)$ à des variables dépendantes (par exemple $Y = X$, ou des tirages sans remise) ; additionner les écarts types au lieu des variances ; écrire $V(aX+b) = a^2V(X)+b$ ou $V(X-Y) = V(X)-V(Y)$ (avec l'indépendance, $V(X-Y) = V(X)+V(Y)$) ; oublier le facteur $(1-p)$ dans la variance binomiale ; confondre variance $\sigma^2$, qui s'exprime en unités carrées, et écart type $\sigma$, qui s'exprime dans l'unité de $X$.`,
  },
  "tle-suites-limites-methodes": {
    title: r`Méthodes : calculer une limite de suite`,
    kind: "cours",
    body: r`**Lever une indétermination par factorisation.** Lorsque les règles opératoires conduisent à une forme indéterminée, la première stratégie consiste à mettre en évidence le terme dominant. Pour une suite polynomiale $u_n = a_p n^p + \dots + a_0$ avec $a_p \neq 0$, on factorise par $n^p$ :
$$u_n = n^p\left(a_p + \frac{a_{p-1}}{n} + \dots + \frac{a_0}{n^p}\right).$$
Comme $\lim_{n\to+\infty} \frac{1}{n^k} = 0$ pour tout entier $k \ge 1$, le facteur entre parenthèses tend vers $a_p$, donc $\lim u_n = \lim a_p n^p$ : le terme de plus haut degré impose la limite. Pour une suite rationnelle $u_n = \frac{a_p n^p + \dots}{b_q n^q + \dots}$, on factorise numérateur et dénominateur par leur terme dominant ; tout dépend alors de la comparaison de $p$ et $q$ : si $p < q$, la limite est $0$ ; si $p = q$, elle vaut $\frac{a_p}{b_q}$ ; si $p > q$, elle est infinie, du signe de $\frac{a_p}{b_q}$.

**Exemple.** Pour $u_n = \frac{3n^2 - 5n + 2}{2n^2 + 7}$, on écrit $u_n = \frac{n^2(3 - 5/n + 2/n^2)}{n^2(2 + 7/n^2)} = \frac{3 - 5/n + 2/n^2}{2 + 7/n^2}$, donc $\lim_{n\to+\infty} u_n = \frac{3}{2}$. Pour $v_n = \frac{2n + 1}{\sqrt{n} + 3}$, on factorise par $\sqrt{n}$ : $v_n = \frac{\sqrt{n}(2\sqrt{n} + 1/\sqrt{n})}{1 + 3/\sqrt{n}}$, donc $\lim_{n\to+\infty} v_n = +\infty$. Pour $w_n = 2^n - 3^n$, le terme dominant est $3^n$ : $w_n = 3^n\left((2/3)^n - 1\right)$ et comme $(2/3)^n \to 0$, on obtient $\lim_{n\to+\infty} w_n = -\infty$.

**Expression conjuguée.** Lorsque l'indétermination provient d'une différence de racines carrées, on multiplie et divise par l'expression conjuguée en utilisant $(a-b)(a+b) = a^2 - b^2$. Pour $u_n = \sqrt{n^2 + n} - n$, on a $\sqrt{n^2+n} + n > 0$ et :
$$u_n = \frac{(\sqrt{n^2+n} - n)(\sqrt{n^2+n} + n)}{\sqrt{n^2+n} + n} = \frac{n}{\sqrt{n^2+n} + n} = \frac{1}{\sqrt{1 + 1/n} + 1}.$$
Quand $n \to +\infty$, le dénominateur tend vers $2$, donc $\lim u_n = \frac{1}{2}$. De la même manière, $\sqrt{n+1} - \sqrt{n} = \frac{1}{\sqrt{n+1} + \sqrt{n}}$ est positif et tend vers $0$. Pour les racines cubiques, on utilise l'identité $a^3 - b^3 = (a-b)(a^2 + ab + b^2)$ : ainsi $\sqrt[3]{n^3+1} - n = \frac{1}{\sqrt[3]{(n^3+1)^2} + n\sqrt[3]{n^3+1} + n^2}$, qui tend vers $0$ et se comporte comme $\frac{1}{3n^2}$. On vérifie toujours le signe du dénominateur obtenu et on travaille sur un rang à partir duquel il ne s'annule pas.

**Théorèmes de comparaison et gendarmes.** Les théorèmes de comparaison s'appliquent dès qu'un encadrement ou une minoration est disponible pour tout rang $n \ge N$. Si $u_n \ge v_n$ pour tout $n \ge N$ et $\lim v_n = +\infty$, alors $\lim u_n = +\infty$ ; si $u_n \le v_n$ et $\lim v_n = -\infty$, alors $\lim u_n = -\infty$. Le théorème des gendarmes affirme que si $a_n \le u_n \le b_n$ pour tout $n \ge N$ et si $\lim a_n = \lim b_n = \ell$, alors $\lim u_n = \ell$. L'outil décisif est la majoration de l'écart par une suite tendant vers $0$ : si $\lvert u_n - \ell \rvert \le v_n$ et $v_n \to 0$, alors $u_n \to \ell$. C'est le cas de toute suite dont la valeur absolue est majorée par une suite géométrique de raison $q$ avec $\lvert q \rvert < 1$, car $q^n \to 0$.

**Exemple.** Pour $u_n = \frac{(-1)^n}{n}$, on a $\lvert u_n \rvert \le \frac{1}{n}$, donc $-\frac{1}{n} \le u_n \le \frac{1}{n}$ et par gendarmes $\lim u_n = 0$. Pour $v_n = 5 + \frac{3\cos(n^2+1)}{n+2}$, on encadre $-1 \le \cos(n^2+1) \le 1$ et $n+2 > 0$, donc $5 - \frac{3}{n+2} \le v_n \le 5 + \frac{3}{n+2}$, d'où $\lim v_n = 5$. Pour $w_n = \frac{2^n}{n!}$ avec $n \ge 1$, on écrit $w_n = \frac{2}{1}\cdot\frac{2}{2}\cdot\frac{2}{3}\cdots\frac{2}{n}$ ; comme $\frac{2}{k} \le \frac{2}{3}$ pour $k \ge 3$, on obtient $0 \le w_n \le 2\left(\frac{2}{3}\right)^{n-2}$ pour $n \ge 3$, ce qui donne $\lim w_n = 0$ par gendarmes.

**Convergence monotone et suites récurrentes.** Le théorème de convergence monotone permet de conclure à la convergence sans connaître la limite : toute suite croissante et majorée, ou décroissante et minorée, converge. Pour une suite récurrente $u_{n+1} = f(u_n)$, la méthode est toujours la même : on démontre par récurrence que la suite est monotone et bornée, en particulier que ses termes restent dans un intervalle stable, puis on note $\ell$ la limite éventuelle. Si $f$ est continue sur cet intervalle, $\ell$ vérifie $\ell = f(\ell)$ : on résout cette équation et on retient la solution qui appartient à l'intervalle des valeurs possibles. Sans l'argument de continuité, l'égalité $\ell = f(\ell)$ n'est pas justifiée.

**Exemple.** Soit $u_0 = 1$ et $u_{n+1} = \frac{1}{2}\left(u_n + \frac{2}{u_n}\right)$, définie par $f(x) = \frac{1}{2}(x + 2/x)$ sur $[1, 2]$. Pour tout $x > 0$, $f(x) - x = \frac{1}{2}(2/x - x)$ est du signe de $2 - x^2$, donc positif sur $]0, \sqrt{2}]$. Par ailleurs $f(x) - \sqrt{2} = \frac{(x - \sqrt{2})^2}{2x} \ge 0$, et $f$ est croissante sur $[\sqrt{2}, +\infty[$. Comme $u_1 = \frac{3}{2} > u_0 = 1$, la suite n'est décroissante qu'à partir du rang $1$ : une récurrence montre que $\sqrt{2} \le u_{n+1} \le u_n \le \frac{3}{2}$ pour tout $n \ge 1$. La suite est décroissante et minorée, donc elle converge vers un réel $\ell \ge \sqrt{2}$. Par continuité de $f$ sur $[\sqrt{2}, \frac{3}{2}]$, $\ell = \frac{1}{2}(\ell + 2/\ell)$, soit $\ell^2 = 2$, d'où $\ell = \sqrt{2}$.

**Méthode pratique.** Avant tout calcul, identifier la forme de l'expression et déterminer s'il y a indétermination. Si oui : factoriser par le terme dominant ; multiplier par l'expression conjuguée pour une différence de racines ; encadrer par une suite tendant vers $0$ ou $+\infty$ ; pour une suite récurrente, établir d'abord la monotonie et les bornes par récurrence, puis résoudre $\ell = f(\ell)$ et vérifier que la solution appartient à l'intervalle des valeurs possibles.

**Pièges à éviter.** Écrire $\lim (u_n + v_n) = \lim u_n + \lim v_n$ lorsque les limites sont infinies de signes opposés ou du type $\infty - \infty$ ; appliquer une règle de quotient sans vérifier la limite du dénominateur ; croire que toute suite majorée converge, car il manque la croissance ; oublier de vérifier que $\ell$ appartient à l'intervalle de stabilité ; écrire $\lim q^n = 0$ pour $q = -1$ ou $q = 1$ ; dans une expression conjuguée, oublier que le dénominateur introduit doit être non nul.`,
  },
  "tle-trigonometrie-fonctions": {
    title: r`Fonctions sinus et cosinus : dérivées, variations et courbes`,
    kind: "cours",
    body: r`**Parité, périodicité et courbes de sinus et cosinus.** Les fonctions $\sin$ et $\cos$ sont définies sur $\mathbb{R}$ et à valeurs dans $[-1\,;\,1]$ : pour tout réel $x$,
$$-1 \le \cos x \le 1 \qquad\text{et}\qquad -1 \le \sin x \le 1.$$
Elles sont **périodiques de période** $2\pi$ : pour tout réel $x$, $\sin(x+2\pi) = \sin x$ et $\cos(x+2\pi) = \cos x$. Les courbes se déduisent donc de leur portion tracée sur un intervalle de longueur $2\pi$, par exemple $[-\pi\,;\,\pi]$, par translations successives de vecteur $(2\pi\,;\,0)$. La fonction $\cos$ est **paire** : $\cos(-x) = \cos x$, sa courbe est symétrique par rapport à l'axe des ordonnées. La fonction $\sin$ est **impaire** : $\sin(-x) = -\sin x$, sa courbe est symétrique par rapport à l'origine du repère. On utilise aussi les symétries issues du cercle trigonométrique :
$$\sin(\pi - x) = \sin x, \qquad \cos(\pi - x) = -\cos x, \qquad \sin(x+\pi) = -\sin x, \qquad \cos(x+\pi) = -\cos x.$$
Enfin, pour tout réel $x$, $\cos x = \sin\left(x + \frac{\pi}{2}\right)$ : la courbe de $\sin$ s'obtient à partir de celle de $\cos$ par la translation de vecteur $\left(\frac{\pi}{2}\,;\,0\right)$.

**Exemple.** Décrivons les points remarquables de la courbe de $\cos$ sur $[-\pi\,;\,\pi]$. On place $\left(-\pi\,;\,-1\right)$, $\left(-\frac{\pi}{2}\,;\,0\right)$, $(0\,;\,1)$, $\left(\frac{\pi}{2}\,;\,0\right)$ et $(\pi\,;\,-1)$. Les valeurs intermédiaires se déduisent des angles de référence : $\cos\frac{\pi}{6} = \frac{\sqrt{3}}{2}$, $\cos\frac{\pi}{4} = \frac{\sqrt{2}}{2}$, $\cos\frac{\pi}{3} = \frac{1}{2}$, $\cos\frac{2\pi}{3} = -\frac{1}{2}$, $\cos\frac{3\pi}{4} = -\frac{\sqrt{2}}{2}$, $\cos\frac{5\pi}{6} = -\frac{\sqrt{3}}{2}$. Pour le sinus, on utilise $\sin\frac{\pi}{6} = \frac{1}{2}$, $\sin\frac{\pi}{4} = \frac{\sqrt{2}}{2}$, $\sin\frac{\pi}{3} = \frac{\sqrt{3}}{2}$ et la parité : par exemple $\sin\left(-\frac{\pi}{4}\right) = -\frac{\sqrt{2}}{2}$ et $\sin\frac{5\pi}{6} = \sin\frac{\pi}{6} = \frac{1}{2}$, tandis que $\cos\frac{7\pi}{4} = \cos\left(\frac{7\pi}{4} - 2\pi\right) = \cos\left(-\frac{\pi}{4}\right) = \frac{\sqrt{2}}{2}$.

**Dérivées de sinus et cosinus et fonctions composées.** Les fonctions $\sin$ et $\cos$ sont dérivables sur $\mathbb{R}$ et, pour tout réel $x$,
$$(\sin x)' = \cos x \qquad\text{et}\qquad (\cos x)' = -\sin x.$$
En particulier, au voisinage de $0$, le taux d'accroissement de $\sin$ vaut $\frac{\sin h}{h}$, qui tend vers $1 = \cos 0$, et celui de $\cos$ vaut $\frac{\cos h - 1}{h}$, qui tend vers $0 = -\sin 0$. Plus généralement, si $u$ est une fonction dérivable sur un intervalle $I$, alors
$$\left(\sin u\right)' = u'\cos u \qquad\text{et}\qquad \left(\cos u\right)' = -u'\sin u.$$
Pour $u(x) = ax+b$ avec $a$ et $b$ réels, on obtient les formules à connaître par cœur :
$$\left(\sin(ax+b)\right)' = a\cos(ax+b), \qquad \left(\cos(ax+b)\right)' = -a\sin(ax+b).$$

**Exemple.** Dérivons plusieurs expressions. Si $f(x) = \sin\left(2x - \frac{\pi}{3}\right)$, alors $f'(x) = 2\cos\left(2x - \frac{\pi}{3}\right)$. Si $g(x) = \cos\left(3x + \frac{\pi}{4}\right)$, alors $g'(x) = -3\sin\left(3x + \frac{\pi}{4}\right)$. Si $h(x) = \sin^2 x = (\sin x)^2$, la formule de la dérivée d'un carré donne $h'(x) = 2\sin x \cos x$. Si $k(x) = x\sin x$, la dérivée d'un produit donne $k'(x) = \sin x + x\cos x$. Enfin, si $m(x) = \cos\left(\frac{\pi}{4} - x\right)$, alors $m'(x) = -(-1)\sin\left(\frac{\pi}{4} - x\right) = \sin\left(\frac{\pi}{4} - x\right)$.

**Variations de sinus et cosinus sur $[-\pi\,;\,\pi]$.** La dérivée de $\sin$ est $\cos$ ; le signe de $\cos x$ sur $[-\pi\,;\,\pi]$ se lit sur le cercle trigonométrique : $\cos x > 0$ pour $x \in \left]-\frac{\pi}{2}\,;\,\frac{\pi}{2}\right[$, $\cos x < 0$ pour $x \in \left[-\pi\,;\,-\frac{\pi}{2}\right[$ ou $x \in \left]\frac{\pi}{2}\,;\,\pi\right]$, et $\cos x = 0$ pour $x = \pm\frac{\pi}{2}$. Par conséquent, $\sin$ est strictement croissante sur $\left[-\frac{\pi}{2}\,;\,\frac{\pi}{2}\right]$ et strictement décroissante sur $\left[-\pi\,;\,-\frac{\pi}{2}\right]$ et sur $\left[\frac{\pi}{2}\,;\,\pi\right]$. Son maximum vaut $1$, atteint en $x = \frac{\pi}{2}$, son minimum vaut $-1$, atteint en $x = -\frac{\pi}{2}$, et $\sin(-\pi) = \sin 0 = \sin\pi = 0$. Attention : $\sin$ n'est pas croissante sur tout $[-\pi\,;\,\pi]$.

La dérivée de $\cos$ est $-\sin$. Sur $[-\pi\,;\,\pi]$, $\sin x > 0$ pour $x \in ]0\,;\,\pi[$ et $\sin x < 0$ pour $x \in ]-\pi\,;\,0[$. Donc $\cos$ est strictement croissante sur $[-\pi\,;\,0]$ et strictement décroissante sur $[0\,;\,\pi]$. Son maximum vaut $1$, atteint en $x = 0$, son minimum vaut $-1$, atteint en $x = -\pi$ et en $x = \pi$, et $\cos\left(\pm\frac{\pi}{2}\right) = 0$. On retrouve que $\cos$ est paire : la partie de la courbe sur $[-\pi\,;\,0]$ est le symétrique de celle sur $[0\,;\,\pi]$ par rapport à l'axe des ordonnées ; pour $\sin$, la partie sur $[-\pi\,;\,0]$ est l'image de celle sur $[0\,;\,\pi]$ par la symétrie centrale de centre l'origine.

**Exemple.** Étudions $f(x) = \sin x + \cos x$ sur $[-\pi\,;\,\pi]$. On a $f'(x) = \cos x - \sin x$. Or $\cos x = \sin x$ équivaut, sur $[-\pi\,;\,\pi]$, à $x = \frac{\pi}{4}$ ou $x = -\frac{3\pi}{4}$ (on lit sur le cercle les deux points d'intersection avec la droite d'équation $y = x$). Le signe de $\cos x - \sin x$ donne : $f$ est décroissante sur $\left[-\pi\,;\,-\frac{3\pi}{4}\right]$, croissante sur $\left[-\frac{3\pi}{4}\,;\,\frac{\pi}{4}\right]$, décroissante sur $\left[\frac{\pi}{4}\,;\,\pi\right]$. On calcule $f(-\pi) = -1$, $f\left(-\frac{3\pi}{4}\right) = -\sqrt{2}$, $f\left(\frac{\pi}{4}\right) = \sqrt{2}$ et $f(\pi) = -1$. Le maximum sur $[-\pi\,;\,\pi]$ vaut donc $\sqrt{2}$, atteint en $\frac{\pi}{4}$, et le minimum vaut $-\sqrt{2}$, atteint en $-\frac{3\pi}{4}$.

**Étudier et représenter une fonction de la forme $x \mapsto A\sin(\omega x+\varphi)$.** Soit $A \ne 0$, $\omega > 0$ et $\varphi \in \mathbb{R}$. La fonction $f(x) = A\sin(\omega x+\varphi)$ est définie sur $\mathbb{R}$ et périodique de période $T = \frac{2\pi}{\omega}$ : en effet $f(x+T) = A\sin(\omega x + \varphi + 2\pi) = f(x)$. Il suffit donc de l'étudier sur un intervalle de longueur $T$. Sa dérivée est $f'(x) = A\omega\cos(\omega x+\varphi)$. Pour étudier son signe, on pose $X = \omega x+\varphi$ et on utilise :
$$\cos X > 0 \iff X \in \left]-\frac{\pi}{2}+2k\pi\,;\,\frac{\pi}{2}+2k\pi\right[, \qquad \cos X < 0 \iff X \in \left]\frac{\pi}{2}+2k\pi\,;\,\frac{3\pi}{2}+2k\pi\right[,$$
où $k$ parcourt $\mathbb{Z}$. La courbe de $f$ se répète par translations de vecteur $(T\,;\,0)$ et s'obtient à partir de celle de $\sin$ par des transformations affines des coordonnées.

**Exemple.** Soit $f(x) = 2\sin\left(2x - \frac{\pi}{3}\right)$, de période $T = \frac{2\pi}{2} = \pi$. On l'étudie sur $[0\,;\,\pi]$. On a $f'(x) = 4\cos\left(2x - \frac{\pi}{3}\right)$. L'équation $f'(x) = 0$ équivaut à $2x - \frac{\pi}{3} = \frac{\pi}{2} + k\pi$, soit $x = \frac{5\pi}{12} + \frac{k\pi}{2}$. Dans $[0\,;\,\pi]$, les seules solutions sont $x = \frac{5\pi}{12}$ (pour $k = 0$) et $x = \frac{11\pi}{12}$ (pour $k = 1$). Comme $f'(0) = 4\cos\left(-\frac{\pi}{3}\right) = 2 > 0$, la dérivée est positive sur $\left[0\,;\,\frac{5\pi}{12}\right[$, négative sur $\left]\frac{5\pi}{12}\,;\,\frac{11\pi}{12}\right[$ et positive sur $\left]\frac{11\pi}{12}\,;\,\pi\right]$. On calcule $f(0) = 2\sin\left(-\frac{\pi}{3}\right) = -\sqrt{3}$, $f\left(\frac{5\pi}{12}\right) = 2\sin\frac{\pi}{2} = 2$, $f\left(\frac{11\pi}{12}\right) = 2\sin\frac{3\pi}{2} = -2$ et $f(\pi) = 2\sin\frac{5\pi}{3} = -\sqrt{3}$. Ainsi $f$ croît de $-\sqrt{3}$ à $2$ sur $\left[0\,;\,\frac{5\pi}{12}\right]$, décroît de $2$ à $-2$ sur $\left[\frac{5\pi}{12}\,;\,\frac{11\pi}{12}\right]$ et croît de $-2$ à $-\sqrt{3}$ sur $\left[\frac{11\pi}{12}\,;\,\pi\right]$.

**Méthode pratique.** Pour étudier et tracer $x \mapsto A\sin(\omega x+\varphi)$ ou $x \mapsto A\cos(\omega x+\varphi)$ : 1. déterminer la période $T = \frac{2\pi}{\omega}$ et choisir un intervalle d'étude de longueur $T$ ; 2. dériver en appliquant $\left(\sin u\right)' = u'\cos u$ ou $\left(\cos u\right)' = -u'\sin u$ ; 3. résoudre $f'(x) = 0$ en écrivant $\omega x+\varphi = \frac{\pi}{2}+k\pi$ (pour un sinus) ou $\omega x+\varphi = k\pi$ (pour un cosinus), puis garder les solutions de l'intervalle d'étude ; 4. déterminer le signe de $f'$ en lisant le signe de $\cos X$ sur le cercle ; 5. calculer les valeurs de $f$ aux bornes et aux extrema et dresser le tableau de variations ; 6. placer les points remarquables et compléter le tracé par périodicité.

**Pièges à éviter.** Écrire $(\cos x)' = \sin x$ en oubliant le signe moins ; oublier le facteur $a$ dans la dérivée de $\sin(ax+b)$ ou de $\cos(ax+b)$ ; croire que $\sin$ et $\cos$ sont croissantes sur $\mathbb{R}$ ou que $\sin$ est croissante sur tout $[-\pi\,;\,\pi]$ ; attribuer à $\sin(2x)$ la période $2\pi$ au lieu de $\pi$ ; oublier les solutions $x = \frac{5\pi}{12} + \frac{k\pi}{2}$ avec $k \in \mathbb{Z}$ en résolvant $\cos\left(2x-\frac{\pi}{3}\right) = 0$ ; confondre parité de $\sin$ (impaire) et parité de $\cos$ (paire) ; oublier que le maximum de $A\sin(\omega x+\varphi)$ vaut $\lvert A \rvert$ et non $A$ lorsque $A < 0$.`,
  },
  "tle-trigonometrie-inequations": {
    title: r`Inéquations trigonométriques : $\cos x \le a$ sur $[-\pi\,;\,\pi]$`,
    kind: "cours",
    body: r`**Lire $\cos x$ et $\sin x$ sur le cercle et sur les courbes.** Pour résoudre une inéquation trigonométrique, on dispose de deux lectures complémentaires. Sur le **cercle trigonométrique**, le point $M(x)$ associé au réel $x$ a pour coordonnées $(\cos x\,;\,\sin x)$ : $\cos x$ est l'abscisse de $M(x)$ et $\sin x$ son ordonnée. Ainsi $\cos x \le a$ signifie que $M(x)$ est situé à gauche de la droite verticale d'équation $X = a$, et $\sin x \le a$ signifie que $M(x)$ est situé en dessous de la droite horizontale d'équation $Y = a$. Sur les **courbes** $y = \cos x$ et $y = \sin x$, l'inéquation $\cos x \le a$ (respectivement $\sin x \le a$) se lit comme la partie de la courbe située en dessous de la droite horizontale d'équation $y = a$.

Les variations sur $[-\pi\,;\,\pi]$ et les symétries permettent de repérer les arcs solutions : $\cos$ est pair, $\cos(-x) = \cos x$, $\cos(\pi - x) = -\cos x$, et $\cos$ croît sur $[-\pi\,;\,0]$ puis décroît sur $[0\,;\,\pi]$ ; $\sin$ est impair, $\sin(-x) = -\sin x$, $\sin(\pi - x) = \sin x$, et $\sin$ décroît sur $[-\pi\,;\,-\frac{\pi}{2}]$, croît sur $[-\frac{\pi}{2}\,;\,\frac{\pi}{2}]$ puis décroît sur $[\frac{\pi}{2}\,;\,\pi]$.

**Exemple.** Voici les valeurs à connaître par cœur sur $[0\,;\,\pi]$ pour le cosinus : $\cos 0 = 1$, $\cos\frac{\pi}{6} = \frac{\sqrt{3}}{2}$, $\cos\frac{\pi}{4} = \frac{\sqrt{2}}{2}$, $\cos\frac{\pi}{3} = \frac{1}{2}$, $\cos\frac{\pi}{2} = 0$, $\cos\frac{2\pi}{3} = -\frac{1}{2}$, $\cos\frac{3\pi}{4} = -\frac{\sqrt{2}}{2}$, $\cos\frac{5\pi}{6} = -\frac{\sqrt{3}}{2}$, $\cos\pi = -1$. Pour le sinus : $\sin 0 = 0$, $\sin\frac{\pi}{6} = \frac{1}{2}$, $\sin\frac{\pi}{4} = \frac{\sqrt{2}}{2}$, $\sin\frac{\pi}{3} = \frac{\sqrt{3}}{2}$, $\sin\frac{\pi}{2} = 1$, $\sin\frac{2\pi}{3} = \frac{\sqrt{3}}{2}$, $\sin\frac{3\pi}{4} = \frac{\sqrt{2}}{2}$, $\sin\frac{5\pi}{6} = \frac{1}{2}$, $\sin\pi = 0$. Par exemple, les points du cercle d'abscisse $-\frac{\sqrt{2}}{2}$ ont pour ordonnées $\pm\frac{\sqrt{2}}{2}$ et correspondent aux angles $\frac{3\pi}{4}$ et $-\frac{3\pi}{4}$ ; l'inéquation $\cos x \le -\frac{\sqrt{2}}{2}$ sélectionne donc les arcs du cercle situés à gauche de la droite d'équation $X = -\frac{\sqrt{2}}{2}$.

**Résoudre $\cos x \le a$ et $\cos x \ge a$ sur $[-\pi\,;\,\pi]$.** Soit $a$ un réel fixé. Traitons d'abord les cas extrêmes. Si $a \ge 1$, alors $\cos x \le a$ pour tout $x \in [-\pi\,;\,\pi]$ : l'ensemble des solutions est $[-\pi\,;\,\pi]$ ; si $a > 1$, $\cos x \ge a$ n'a pas de solution, tandis que pour $a = 1$, $\cos x \ge 1$ équivaut à $\cos x = 1$, soit $x = 0$, donc $S = \{0\}$. Si $a \le -1$, alors $\cos x \ge a$ pour tout $x \in [-\pi\,;\,\pi]$ ; si $a < -1$, $\cos x \le a$ n'a pas de solution, tandis que pour $a = -1$, $\cos x \le -1$ équivaut à $\cos x = -1$, soit $x = -\pi$ ou $x = \pi$, donc $S = \{-\pi\,;\,\pi\}$.

Supposons maintenant $-1 < a < 1$. L'équation $\cos x = a$ admet une unique solution $\alpha$ dans $]0\,;\,\pi[$ (on la note parfois $\alpha = \arccos a$). Comme $\cos$ est paire, les solutions de $\cos x = a$ dans $[-\pi\,;\,\pi]$ sont exactement $x = \alpha$ et $x = -\alpha$. À l'aide du cercle trigonométrique ou des variations de $\cos$, on obtient alors :
$$\cos x \le a \iff x \in [-\pi\,;\,-\alpha] \cup [\alpha\,;\,\pi], \qquad \cos x \ge a \iff x \in [-\alpha\,;\,\alpha].$$
En effet, $\cos x \ge a$ correspond à la portion du cercle située à droite de la droite d'équation $X = a$, c'est-à-dire à l'arc qui contient l'angle $0$ et dont les extrémités sont $-\alpha$ et $\alpha$ ; le cosinus y est supérieur ou égal à $a$.

**Exemple.** 1) $\cos x \le \frac{1}{2}$ sur $[-\pi\,;\,\pi]$ : ici $\alpha = \frac{\pi}{3}$, donc $S = \left[-\pi\,;\,-\frac{\pi}{3}\right] \cup \left[\frac{\pi}{3}\,;\,\pi\right]$. 2) $\cos x \ge -\frac{\sqrt{3}}{2}$ : ici $\alpha = \frac{5\pi}{6}$, donc $S = \left[-\frac{5\pi}{6}\,;\,\frac{5\pi}{6}\right]$. 3) $\cos x \le -\frac{1}{2}$ : ici $\alpha = \frac{2\pi}{3}$, donc $S = \left[-\pi\,;\,-\frac{2\pi}{3}\right] \cup \left[\frac{2\pi}{3}\,;\,\pi\right]$. 4) $\cos x \le 0$ : ici $\alpha = \frac{\pi}{2}$, donc $S = \left[-\pi\,;\,-\frac{\pi}{2}\right] \cup \left[\frac{\pi}{2}\,;\,\pi\right]$, et $\cos x \ge 0$ donne $S = \left[-\frac{\pi}{2}\,;\,\frac{\pi}{2}\right]$. 5) $\cos x \ge 2$ : $S = \varnothing$ ; $\cos x \ge -2$ : $S = [-\pi\,;\,\pi]$.

**Résoudre $\sin x \le a$ et $\sin x \ge a$ sur $[-\pi\,;\,\pi]$.** Soit $a$ un réel fixé. Si $a \ge 1$, alors $\sin x \le a$ pour tout $x \in [-\pi\,;\,\pi]$ ; si $a > 1$, $\sin x \ge a$ n'a pas de solution, et si $a = 1$, $\sin x \ge 1$ équivaut à $x = \frac{\pi}{2}$. Si $a \le -1$, alors $\sin x \ge a$ pour tout $x \in [-\pi\,;\,\pi]$ ; si $a < -1$, $\sin x \le a$ n'a pas de solution, et si $a = -1$, $\sin x \le -1$ équivaut à $x = -\frac{\pi}{2}$.

Supposons $-1 < a < 1$ et distinguons selon le signe de $a$. Si $0 \le a < 1$, soit $\beta \in \left[0\,;\,\frac{\pi}{2}\right[$ l'unique réel tel que $\sin\beta = a$ (pour $a = 0$, $\beta = 0$). Les solutions de $\sin x = a$ dans $[-\pi\,;\,\pi]$ sont $\beta$ et $\pi - \beta$, et la lecture sur le cercle donne
$$\sin x \ge a \iff x \in [\beta\,;\,\pi - \beta], \qquad \sin x \le a \iff x \in [-\pi\,;\,\beta] \cup [\pi - \beta\,;\,\pi].$$
Si $-1 < a < 0$, soit $\beta \in \left]-\frac{\pi}{2}\,;\,0\right[$ l'unique réel tel que $\sin\beta = a$ ; l'autre solution de $\sin x = a$ dans $[-\pi\,;\,\pi]$ est $-\pi - \beta \in \left]-\pi\,;\,-\frac{\pi}{2}\right[$. On obtient alors
$$\sin x \le a \iff x \in [-\pi - \beta\,;\,\beta], \qquad \sin x \ge a \iff x \in [-\pi\,;\,-\pi - \beta] \cup [\beta\,;\,\pi].$$

**Exemple.** 1) $\sin x \ge \frac{\sqrt{3}}{2}$ sur $[-\pi\,;\,\pi]$ : ici $\beta = \frac{\pi}{3}$, donc $S = \left[\frac{\pi}{3}\,;\,\frac{2\pi}{3}\right]$. 2) $\sin x \le \frac{1}{2}$ : ici $\beta = \frac{\pi}{6}$, donc $S = \left[-\pi\,;\,\frac{\pi}{6}\right] \cup \left[\frac{5\pi}{6}\,;\,\pi\right]$. 3) $\sin x \le -\frac{\sqrt{2}}{2}$ : ici $\beta = -\frac{\pi}{4}$ et $-\pi - \beta = -\frac{3\pi}{4}$, donc $S = \left[-\frac{3\pi}{4}\,;\,-\frac{\pi}{4}\right]$. 4) $\sin x \ge -\frac{1}{2}$ : $S = \left[-\pi\,;\,-\frac{5\pi}{6}\right] \cup \left[-\frac{\pi}{6}\,;\,\pi\right]$. 5) $\sin x \ge 0$ : $S = [0\,;\,\pi]$ ; $\sin x \le 0$ : $S = [-\pi\,;\,0]$. 6) $\sin x \ge 1$ : $S = \left\{\frac{\pi}{2}\right\}$ ; $\sin x \ge 2$ : $S = \varnothing$.

**Se ramener aux inéquations de référence sur un intervalle donné.** En pratique, une inéquation trigonométrique se ramène d'abord à l'une des quatre formes $\cos x \le a$, $\cos x \ge a$, $\sin x \le a$ ou $\sin x \ge a$ : on isole la fonction trigonométrique et on divise par un nombre strictement positif, sans oublier de changer le sens de l'inégalité si l'on multiplie ou divise par un nombre strictement négatif. Par exemple $2\cos x - 1 \le 0 \iff \cos x \le \frac{1}{2}$ et $1 - 2\sin x \ge 0 \iff \sin x \le \frac{1}{2}$.

Lorsque l'intervalle d'étude n'est pas $[-\pi\,;\,\pi]$, on utilise la périodicité de période $2\pi$ : on résout sur $[-\pi\,;\,\pi]$, puis on ajoute à chaque borne un multiple entier de $2\pi$ avant d'intersecter avec l'intervalle demandé. Pour une expression comme $\cos(2x)$, on pose $X = 2x$ et on détermine l'intervalle décrit par $X$.

**Exemple.** 1) $\sin x \ge \frac{1}{2}$ sur $[0\,;\,2\pi]$ : sur $[-\pi\,;\,\pi]$, les solutions sont $\left[\frac{\pi}{6}\,;\,\frac{5\pi}{6}\right]$, déjà incluses dans $[0\,;\,2\pi]$, donc $S = \left[\frac{\pi}{6}\,;\,\frac{5\pi}{6}\right]$. 2) $\cos x \le -\frac{1}{2}$ sur $[0\,;\,2\pi]$ : sur $[-\pi\,;\,\pi]$, $S_0 = \left[-\pi\,;\,-\frac{2\pi}{3}\right] \cup \left[\frac{2\pi}{3}\,;\,\pi\right]$ ; en ajoutant $2\pi$ aux bornes du premier intervalle, on obtient $\left[\pi\,;\,\frac{4\pi}{3}\right]$, d'où $S = \left[\frac{2\pi}{3}\,;\,\frac{4\pi}{3}\right]$. 3) $\sin x \ge \frac{1}{2}$ sur $[-2\pi\,;\,2\pi]$ : $S = \left[-\frac{11\pi}{6}\,;\,-\frac{7\pi}{6}\right] \cup \left[\frac{\pi}{6}\,;\,\frac{5\pi}{6}\right]$. 4) $\cos(2x) \le \frac{1}{2}$ sur $[0\,;\,\pi]$ : en posant $X = 2x \in [0\,;\,2\pi]$, on obtient $X \in \left[\frac{\pi}{3}\,;\,\frac{5\pi}{3}\right]$, donc $S = \left[\frac{\pi}{6}\,;\,\frac{5\pi}{6}\right]$. 5) $2\sin x + \sqrt{3} > 0$ sur $[-\pi\,;\,\pi]$, soit $\sin x > -\frac{\sqrt{3}}{2}$ : d'après l'étude précédente, $S = \left[-\pi\,;\,-\frac{2\pi}{3}\right[ \cup \left]-\frac{\pi}{3}\,;\,\pi\right]$.

**Méthode pratique.** Pour résoudre une inéquation trigonométrique : 1. se ramener à $\cos x \le a$, $\cos x \ge a$, $\sin x \le a$ ou $\sin x \ge a$ ; 2. traiter les cas $a \ge 1$, $a \le -1$, $a = \pm 1$, puis, pour $-1 < a < 1$, déterminer l'angle de référence $\alpha \in ]0\,;\,\pi[$ tel que $\cos\alpha = a$ ou $\beta \in ]-\frac{\pi}{2}\,;\,\frac{\pi}{2}[$ tel que $\sin\beta = a$ ; 3. écrire les solutions sur $[-\pi\,;\,\pi]$ à l'aide du cercle trigonométrique et des symétries ; 4. reporter sur l'intervalle demandé par périodicité de période $2\pi$ ou par changement de variable, puis intersecter ; 5. soigner les bornes (fermées pour $\le$, ouvertes pour $<$) et vérifier en testant une valeur dans chaque intervalle trouvé.

**Pièges à éviter.** Écrire $\cos x \le a \iff x \le \alpha$ ou oublier la partie symétrique $[-\pi\,;\,-\alpha]$ ; oublier que $\sin x \le a$ n'est pas équivalent à $x \le \beta$ ; confondre abscisse et ordonnée sur le cercle ; oublier de changer le sens de l'inégalité quand on divise par un nombre négatif ; oublier les cas $a = 1$ ou $a = -1$ ($\cos x \ge 1$ a pour solution $\{0\}$ sur $[-\pi\,;\,\pi]$ et non l'ensemble vide) ; répondre sur $[-\pi\,;\,\pi]$ alors que l'intervalle demandé est différent ; oublier d'exclure les bornes lorsque l'inégalité est stricte ; oublier qu'une inéquation comme $\sin x \ge \frac{1}{2}$ possède plusieurs familles de solutions sur un intervalle de plus d'une période.`,
  },
};
