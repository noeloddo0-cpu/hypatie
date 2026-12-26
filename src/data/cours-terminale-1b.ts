import type { CoursePack } from "./types";

const r = String.raw;

/**
 * Cours complet — Terminale spécialité, chapitre « Limites et continuité des fonctions ».
 * Niveau grands lycées (LLG / Henri-IV) : cours rigoureux, méthodes types,
 * approfondissements et formulaire. Rédaction originale.
 */
export const coursTerminale1b: Record<string, CoursePack> = {
  "tle-continuite": {
    objectives: [
      "Calculer une limite de fonction en un point, à gauche et à droite, et en $+\\infty$ ou en $-\\infty$",
      "Reconnaître une forme indéterminée et la lever par factorisation, expression conjuguée ou croissances comparées",
      "Utiliser les théorèmes de comparaison et des gendarmes pour démontrer une limite",
      "Déterminer les asymptotes verticales, horizontales ou obliques d'une courbe et préciser la position relative",
      "Établir la continuité d'une fonction en un point ou sur un intervalle et calculer un prolongement par continuité",
      "Appliquer le théorème des valeurs intermédiaires et le théorème de la bijection pour encadrer ou compter les solutions d'une équation",
      "Justifier l'existence et l'unicité d'une solution, puis en donner un encadrement par dichotomie",
      "Rédiger une démonstration de limite ou de continuité en explicitant les hypothèses et le domaine de définition",
    ],
    sections: [
      {
        title: "Introduction : pourquoi les limites et la continuité changent tout",
        body: r`Jusqu'ici, tu as décrit une fonction par sa formule, sa courbe, son tableau de variations. En Terminale, on franchit une étape : on étudie le **comportement** d'une fonction aux bords de son domaine (limites en $+\infty$, en $-\infty$, au voisinage d'une valeur interdite) et on relie ce comportement local à sa valeur pour déceler une **continuité**. C'est le langage de toute l'analyse : dérivabilité, intégration, suites, équations différentielles reposent sur ces notions.

Deux idées gouvernent le chapitre. D'abord, une limite ne se « devine » pas sur la calculatrice : elle se **démontre**, soit par les théorèmes d'opérations, soit par comparaison. Ensuite, la continuité n'est pas une évidence graphique (« la courbe ne fait pas de trou ») : c'est une propriété précise, qui s'écrit avec des limites, et dont l'absence change tout — la fonction partie entière ou la fonction $x \mapsto \sin\frac{1}{x}$ le montrent.

**Prérequis.** Fonctions de référence (carré, cube, inverse, racine carrée), lecture d'un tableau de variations, intervalles de $\mathbb{R}$, valeur absolue, résolution d'équations et d'inéquations, notion de nombre dérivé non requise ici. On doit savoir étudier le signe d'une expression et factoriser un polynôme simple.

**Attentes des grands lycées (LLG, Henri-IV).** Un devoir de ce chapitre comporte presque toujours trois temps : un calcul de limite avec forme indéterminée (où chaque étape doit être justifiée), une question de continuité avec un **prolongement par continuité**, et un exercice de type théorème des valeurs intermédiaires où l'on attend la vérification minutieuse de **toutes** les hypothèses : continuité sur le bon intervalle, stricte monotonie, valeurs aux bornes, puis une conclusion rédigée. La différence se joue moins sur le calcul que sur la précision : ne jamais écrire d'égalité entre une expression qui n'a pas de limite et un symbole $+\infty$ sans avoir justifié que cette limite existe.

**Ce que tu dois savoir faire à la fin du chapitre.** Calculer et justifier une limite en un point, à gauche, à droite, en l'infini ; lever les quatre formes indéterminées usuelles ; utiliser les théorèmes de comparaison et les croissances comparées ; lire asymptotes et positions relatives sur une courbe ; prouver une continuité et prolonger une fonction ; appliquer le théorème des valeurs intermédiaires, le théorème de la bijection et la dichotomie avec une rédaction irréprochable.`,
      },
      {
        title: "1. Limites en un point, limites à gauche et à droite",
        body: r`Soit $f$ une fonction définie sur une partie $D$ de $\mathbb{R}$ et $a$ un réel **adhérent** à $D$ : tout intervalle ouvert contenant $a$ rencontre $D$ (c'est le cas si $a$ est dans $D$ ou si $f$ est définie de part et d'autre de $a$, ou d'un seul côté).

**Définition (limite finie en un point).** On dit que $f$ admet la limite $L \in \mathbb{R}$ en $a$, et l'on écrit $\lim_{x \to a} f(x) = L$, si :
$$\forall \varepsilon > 0,\ \exists \delta > 0,\ \forall x \in D,\quad 0 < |x - a| < \delta \implies |f(x) - L| < \varepsilon.$$
En français : tout intervalle ouvert contenant $L$ contient toutes les valeurs $f(x)$ pour $x$ assez proche de $a$ (mais différent de $a$). Le $0 < |x - a|$ est essentiel : la limite en $a$ **ne dépend pas de la valeur $f(a)$**, ni même du fait que $f$ soit définie en $a$.

**Définition (limite infinie en un point).** On dit que $\lim_{x \to a} f(x) = +\infty$ si :
$$\forall M > 0,\ \exists \delta > 0,\ \forall x \in D,\quad 0 < |x - a| < \delta \implies f(x) > M.$$
On définit de même $\lim_{x \to a} f(x) = -\infty$ en remplaçant $f(x) > M$ par $f(x) < -M$. On écrit $+\infty$ et $-\infty$ par convention de langage : ce ne sont pas des réels, et une limite infinie signifie que la limite finie n'existe pas.

**Unicité de la limite.** Si $f$ admet une limite effective en $a$, celle-ci est unique. En effet, si $L$ et $L'$ convenaient avec $L \ne L'$, posons $\varepsilon = \frac{|L - L'|}{3} > 0$. Pour $x$ assez proche de $a$ (assez proche pour satisfaire les deux définitions), on aurait à la fois $|f(x) - L| < \varepsilon$ et $|f(x) - L'| < \varepsilon$, d'où par inégalité triangulaire
$$|L - L'| \le |L - f(x)| + |f(x) - L'| < 2\varepsilon = \frac{2|L - L'|}{3},$$
ce qui est absurde. On a bien $L = L'$.

**Limites à gauche et à droite.** Si $f$ est définie sur un intervalle $]a - r, a[$ ($r > 0$), on dit que $\lim_{x \to a^-} f(x) = L$ si, pour tout $\varepsilon > 0$, il existe $\delta > 0$ tel que $a - \delta < x < a \implies |f(x) - L| < \varepsilon$. De même, si $f$ est définie sur $]a, a + r[$, on définit $\lim_{x \to a^+} f(x) = L$ par $a < x < a + \delta \implies |f(x) - L| < \varepsilon$. Les définitions avec limites infinies sont analogues, et l'on note $x \to a^-$ (« par valeurs inférieures ») ou $x \to a^+$ (« par valeurs supérieures »).

**Théorème (limite et limites latérales).** Si $f$ est définie sur un intervalle épointé $]a - r, a[ \cup ]a, a + r[$, alors $\lim_{x \to a} f(x)$ existe (finie ou infinie) si et seulement si les limites à gauche et à droite existent et sont égales. Dans ce cas, la limite commune est $\lim_{x \to a} f(x)$.

*Démonstration (cas fini).* Si la limite en $a$ vaut $L$, la même définition restreinte à $]a - r, a[$ donne la limite à gauche, et restreinte à $]a, a + r[$ donne la limite à droite. Réciproquement, supposons les deux limites égales à $L$. Soit $\varepsilon > 0$. Il existe $\delta_1 > 0$ tel que $a - \delta_1 < x < a \implies |f(x) - L| < \varepsilon$, et $\delta_2 > 0$ tel que $a < x < a + \delta_2 \implies |f(x) - L| < \varepsilon$. Posons $\delta = \min(\delta_1, \delta_2)$. Pour $0 < |x - a| < \delta$, on est dans l'un des deux cas, donc $|f(x) - L| < \varepsilon$. D'où $\lim_{x \to a} f(x) = L$. Le cas infini se traite exactement de même.

**Exemples.**
- $f(x) = \frac{1}{x}$ sur $\mathbb{R}^*$. En $0$ : si $x > 0$, $\frac{1}{x}$ peut dépasser toute valeur $M$ dès que $0 < x < \frac{1}{M}$, donc $\lim_{x \to 0^+} \frac{1}{x} = +\infty$. Si $x < 0$, $\frac{1}{x} < -M$ dès que $-\frac{1}{M} < x < 0$, donc $\lim_{x \to 0^-} \frac{1}{x} = -\infty$. Les deux limites latérales sont infinies et **différentes** : $f$ n'a pas de limite en $0$, ni finie, ni égale à $+\infty$, ni égale à $-\infty$.
- $f(x) = \frac{1}{x^2}$ sur $\mathbb{R}^*$. Cette fois $f(x) > M$ dès que $|x| < \frac{1}{\sqrt M}$, que $x$ soit positif ou négatif. Donc $\lim_{x \to 0} \frac{1}{x^2} = +\infty$. C'est cohérent avec le théorème : les limites à gauche et à droite valent toutes deux $+\infty$.
- $f(x) = \frac{|x|}{x}$ sur $\mathbb{R}^*$. Pour $x > 0$, $f(x) = 1$, donc $\lim_{x \to 0^+} f(x) = 1$. Pour $x < 0$, $f(x) = -1$, donc $\lim_{x \to 0^-} f(x) = -1$. Pas de limite en $0$.
- $f(x) = x^2$ en $2$. Vérifions la définition : $|x^2 - 4| = |x - 2|\,|x + 2|$. Si $|x - 2| < 1$, alors $|x + 2| \le |x - 2| + 4 < 5$, donc $|x^2 - 4| < 5|x - 2|$. Pour $\varepsilon > 0$ donné, on choisit $\delta = \min\left(1, \frac{\varepsilon}{5}\right)$ : alors $0 < |x - 2| < \delta \implies |x^2 - 4| < \varepsilon$. Ainsi $\lim_{x \to 2} x^2 = 4$.

> **Remarque essentielle.** La limite en $a$ ignore la valeur en $a$. Si $f(x) = x^2$ pour $x \ne 1$ et $f(1) = 5$, alors $\lim_{x \to 1} f(x) = 1$ et non $5$. La continuité en $1$, elle, dépend de $f(1)$ : nous y reviendrons à la section 6.`,
      },
      {
        title: "2. Limites en l'infini et limites de référence",
        body: r`**Définitions.** Soit $f$ définie sur un intervalle $]A, +\infty[$.
- $\lim_{x \to +\infty} f(x) = L \in \mathbb{R}$ signifie : $\forall \varepsilon > 0,\ \exists B \in \mathbb{R},\ \forall x \ge B,\ |f(x) - L| < \varepsilon$.
- $\lim_{x \to +\infty} f(x) = +\infty$ signifie : $\forall M > 0,\ \exists B \in \mathbb{R},\ \forall x \ge B,\ f(x) > M$.
- $\lim_{x \to -\infty} f(x) = L$ signifie : $\forall \varepsilon > 0,\ \exists B \in \mathbb{R},\ \forall x \le B,\ |f(x) - L| < \varepsilon$.

Les définitions de $\lim_{x \to -\infty} f(x) = \pm\infty$ s'obtiennent en remplaçant $x \ge B$ par $x \le B$. Dire qu'une limite n'existe pas signifie qu'aucun réel $L$, ni $+\infty$, ni $-\infty$ ne convient.

**Limites de référence à connaître par cœur.**
$$\lim_{x \to +\infty} \frac{1}{x} = 0, \qquad \lim_{x \to -\infty} \frac{1}{x} = 0.$$
$$\lim_{x \to 0^+} \frac{1}{x} = +\infty, \qquad \lim_{x \to 0^-} \frac{1}{x} = -\infty.$$
Pour tout entier $n \ge 1$ :
$$\lim_{x \to +\infty} x^n = +\infty, \qquad \lim_{x \to +\infty} \frac{1}{x^n} = 0, \qquad \lim_{x \to -\infty} \frac{1}{x^n} = 0.$$
$$\lim_{x \to -\infty} x^n = \begin{cases} +\infty & \text{si } n \text{ est pair}, \\ -\infty & \text{si } n \text{ est impair}. \end{cases}$$
$$\lim_{x \to +\infty} \sqrt{x} = +\infty.$$
Enfin, $\lim_{x \to \pm\infty} |x| = +\infty$, et plus généralement $\lim_{x \to \pm\infty} |x|^n = +\infty$ pour $n \ge 1$.

**Exemples de lecture immédiate.**
- $\lim_{x \to +\infty} \left(2 + \frac{1}{x}\right) = 2$ : pour $x > 0$, $2 + \frac{1}{x}$ s'approche de $2$ dès que $\frac{1}{x}$ est petit.
- $\lim_{x \to -\infty} \frac{3}{x^2} = 0$, car $\frac{3}{x^2} = 3 \times \frac{1}{x^2}$ et $\frac{1}{x^2} \to 0$.
- $\lim_{x \to +\infty} \left(x + \frac{1}{x}\right) = +\infty$ : pour $x \ge M$, on a déjà $x \ge M$, et l'ajout de $\frac{1}{x}$ ne fait qu'augmenter la valeur si $x > 0$.
- $\lim_{x \to +\infty} \sqrt{x + 1} = +\infty$ : pour $x \ge M^2 - 1$ (avec $M > 0$), on a $x + 1 \ge M^2$ donc $\sqrt{x + 1} \ge M$.

**Remarques de vocabulaire.**
- « $f(x)$ tend vers $L$ quand $x$ tend vers $a$ » est un synonyme de « $\lim_{x \to a} f(x) = L$ ». On n'écrit jamais « $f(a) = \lim$ » ni « $\lim = +\infty$ » sans préciser le point de limite.
- L'expression $\lim_{x \to +\infty} f(x)$ suppose que $f$ est définie au voisinage de $+\infty$, c'est-à-dire sur un intervalle $]A, +\infty[$. Pour $f(x) = \sqrt{x}$, on ne parle pas de limite en $-\infty$.
- Une fonction peut n'avoir aucune limite en l'infini sans être infinie : c'est le cas de $x \mapsto \sin x$ ou de $x \mapsto x \sin x$ (voir l'approfondissement pour une preuve rigoureuse).

> **Piège.** $\lim_{x \to 0} \frac{1}{x}$ **n'existe pas** : il ne faut jamais écrire « $\lim_{x \to 0} \frac{1}{x} = \infty$ » sans préciser le côté, ni confondre avec $\lim_{x \to 0} \frac{1}{x^2} = +\infty$.`,
      },
      {
        title: "3. Opérations sur les limites et formes indéterminées",
        body: r`Les théorèmes qui suivent s'énoncent pour $x \to a$ où $a \in \mathbb{R} \cup \{-\infty, +\infty\}$, ou pour $x \to a^+$ ou $a^-$. Ils sont valables dans tous ces cas, à condition que les deux fonctions soient définies au voisinage considéré. On dit qu'une limite est **déterminée** lorsqu'elle se déduit des règles ci-dessous sans calcul supplémentaire.

**Limite d'une somme.** Si $\lim f = \ell$ et $\lim g = \ell'$ avec $\ell, \ell' \in \mathbb{R}$, alors $\lim (f + g) = \ell + \ell'$. Si $\lim f = +\infty$ et $\lim g = \ell \in \mathbb{R}$ (ou $+\infty$), alors $\lim (f + g) = +\infty$. Si $\lim f = -\infty$ et $\lim g = \ell \in \mathbb{R}$ (ou $-\infty$), alors $\lim (f + g) = -\infty$. Seul le cas où l'une tend vers $+\infty$ et l'autre vers $-\infty$ échappe à ces règles : c'est la **forme indéterminée** notée $+\infty - \infty$.

**Limite d'un produit.** Si $\lim f = \ell$ et $\lim g = \ell'$ réels, alors $\lim (f g) = \ell \ell'$. Si $\lim f = \pm\infty$ et $\lim g = \ell$ avec $\ell > 0$, alors $\lim (fg) = \pm\infty$ (même signe) ; si $\ell < 0$, le signe est opposé. Si $\lim f = \lim g = +\infty$, alors $\lim (fg) = +\infty$ ; si $\lim f = +\infty$ et $\lim g = -\infty$, alors $\lim (fg) = -\infty$. Enfin, si $\lim f = 0$ et $\lim g = \pm\infty$, on obtient une forme indéterminée notée $0 \times \infty$.

**Limite d'un quotient.** Si $\lim f = \ell$ et $\lim g = \ell'$ avec $\ell' \ne 0$, alors $\lim \frac{f}{g} = \frac{\ell}{\ell'}$. Si $\lim f = \ell \in \mathbb{R}$ et $\lim g = \pm\infty$, alors $\lim \frac{f}{g} = 0$. Si $\lim f = \pm\infty$ et $\lim g = \ell \ne 0$, alors $\lim \frac{f}{g} = \pm\infty$, le signe étant donné par la règle des signes. Les cas $\frac{\infty}{\infty}$ et $\frac{0}{0}$ sont indéterminés. Pour l'inverse, on retient :
- si $\lim g = 0$ et $g(x) > 0$ au voisinage de $a$, alors $\lim \frac{1}{g} = +\infty$ ;
- si $\lim g = 0$ et $g(x) < 0$ au voisinage de $a$, alors $\lim \frac{1}{g} = -\infty$ ;
- si $\lim g = 0$ sans signe constant au voisinage de $a$, alors $\frac{1}{g}$ n'a pas de limite (ni finie, ni infinie) ;
- si $\lim g = \pm\infty$, alors $\lim \frac{1}{g} = 0$.

**Puissances et racine carrée.** Si $\lim f = \ell > 0$, alors $\lim \sqrt{f} = \sqrt{\ell}$. Si $\lim f = +\infty$, alors $\lim \sqrt{f} = +\infty$. Si $f \ge 0$ et $\lim f = 0$, alors $\lim \sqrt{f} = 0$. Plus généralement, si $\lim f = \ell \in \mathbb{R}$ et $n \ge 1$, alors $\lim f^n = \ell^n$ ; si $\lim f = +\infty$, alors $\lim f^n = +\infty$.

**Limite d'une composée.** Si $\lim_{x \to a} f(x) = b$ et $\lim_{y \to b} g(y) = c$, avec $b, c \in \mathbb{R} \cup \{-\infty, +\infty\}$, alors $\lim_{x \to a} g(f(x)) = c$ **à condition que** l'une des deux hypothèses supplémentaires suivantes soit vérifiée : soit $g$ est continue en $b$ (lorsque $b$ est réel), soit $f(x) \ne b$ pour tout $x$ assez proche de $a$. Cette précaution n'est pas un détail : si $f(x) = 0$ pour tout $x$, $g(y) = 0$ si $y = 0$ et $g(y) = 1$ si $y \ne 0$, alors $\lim_{y \to 0} g(y) = 1$ mais $g(f(x)) = 0$ pour tout $x$, donc $\lim g(f(x)) = 0 \ne 1$. En pratique, on compose surtout avec des fonctions continues (polynômes, fractions rationnelles, racine carrée, valeur absolue).

**Exemple 1 (fraction rationnelle en l'infini).** Calculons $\lim_{x \to +\infty} \frac{3x^2 - 2x + 1}{x^2 + 5}$. Pour $x \ne 0$, factorisons par le terme dominant :
$$\frac{3x^2 - 2x + 1}{x^2 + 5} = \frac{x^2\left(3 - \frac{2}{x} + \frac{1}{x^2}\right)}{x^2\left(1 + \frac{5}{x^2}\right)} = \frac{3 - \frac{2}{x} + \frac{1}{x^2}}{1 + \frac{5}{x^2}}.$$
Or $\frac{2}{x} \to 0$, $\frac{1}{x^2} \to 0$ et $\frac{5}{x^2} \to 0$ quand $x \to +\infty$. Par somme et quotient de limites déterminées, le numérateur tend vers $3$ et le dénominateur vers $1 \ne 0$, donc la limite vaut $\frac{3}{1} = 3$.

**Exemple 2 (faire apparaître un facteur commun).** Calculons $\lim_{x \to 2} \frac{x^2 - 3x + 2}{x - 2}$. En $2$, le numérateur et le dénominateur tendent tous deux vers $0$ : forme indéterminée $\frac{0}{0}$. Mais $2$ est racine du numérateur $x^2 - 3x + 2 = (x - 1)(x - 2)$. Pour $x \ne 2$ :
$$\frac{x^2 - 3x + 2}{x - 2} = \frac{(x - 1)(x - 2)}{x - 2} = x - 1,$$
donc la limite en $2$ vaut $2 - 1 = 1$. La simplification est licite **parce que $x \ne 2$** dans la définition de la limite.

**Exemple 3 (expression conjuguée).** Calculons $\lim_{x \to +\infty} \left(\sqrt{x^2 + x} - x\right)$. Les deux termes tendent vers $+\infty$ : forme indéterminée $+\infty - \infty$. Pour $x > 0$ :
$$\sqrt{x^2 + x} - x = \frac{\left(\sqrt{x^2 + x} - x\right)\left(\sqrt{x^2 + x} + x\right)}{\sqrt{x^2 + x} + x} = \frac{x^2 + x - x^2}{\sqrt{x^2 + x} + x} = \frac{x}{\sqrt{x^2 + x} + x}.$$
Factorisons par $x > 0$ au dénominateur : $\sqrt{x^2 + x} = \sqrt{x^2\left(1 + \frac{1}{x}\right)} = x\sqrt{1 + \frac{1}{x}}$ (car $x > 0$, donc $\sqrt{x^2} = x$). Ainsi
$$\sqrt{x^2 + x} - x = \frac{x}{x\left(\sqrt{1 + \frac{1}{x}} + 1\right)} = \frac{1}{\sqrt{1 + \frac{1}{x}} + 1}$$
et quand $x \to +\infty$, $\frac{1}{x} \to 0$, donc cette expression tend vers $\frac{1}{\sqrt{1} + 1} = \frac{1}{2}$.

**Les quatre formes indéterminées.** Récapitulons : $\frac{0}{0}$, $\frac{\infty}{\infty}$, $0 \times \infty$ et $\infty - \infty$. Elles ne sont pas « interdites » : elles signalent seulement que les théorèmes généraux ne permettent pas de conclure et qu'il faut **transformer l'expression**. Les techniques de base sont : factoriser le terme dominant, factoriser par une racine connue, multiplier par l'expression conjuguée, réduire au même dénominateur, utiliser les croissances comparées (section 4), ou reconnaître un taux d'accroissement.

> **Erreur classique.** Écrire $\frac{\infty}{\infty} = 1$ ou $0 \times \infty = 0$ n'a aucun sens. Deux quotients qui tendent tous deux vers l'infini peuvent avoir n'importe quelle limite : $\frac{x}{x} \to 1$, $\frac{x^2}{x} \to +\infty$, $\frac{x}{x^2} \to 0$. De même, $\frac{\infty}{0}$ n'est pas une forme indéterminée : le signe du dénominateur permet de conclure.`,
      },
      {
        title: "4. Théorèmes de comparaison et croissances comparées",
        body: r`Quand une limite ne se calcule pas directement, on **encadre** la fonction. Les théorèmes de comparaison sont indispensables pour les fonctions oscillantes ou les expressions que l'on ne sait pas simplifier.

**Théorème (comparaison).** Soit $f$ et $g$ définies au voisinage de $a$ (ou pour $x$ assez grand) avec $f(x) \le g(x)$ au voisinage de $a$. Alors :
- si $\lim f = +\infty$, alors $\lim g = +\infty$ ;
- si $\lim g = -\infty$, alors $\lim f = -\infty$.

*Démonstration.* Supposons $\lim f = +\infty$ et $f \le g$ sur $]a - r, a + r[ \setminus \{a\}$ (ou pour $x \ge A$). Soit $M > 0$. Il existe $\delta > 0$ tel que $0 < |x - a| < \delta \implies f(x) > M$. Pour $0 < |x - a| < \min(\delta, r)$, on a $g(x) \ge f(x) > M$. Donc $\lim g = +\infty$. Le second point s'obtient en remplaçant $f$ et $g$ par $-f$ et $-g$, ou par le même raisonnement.

**Théorème des gendarmes (ou d'encadrement).** Si, au voisinage de $a$, $g(x) \le f(x) \le h(x)$, et si $\lim g = \lim h = \ell \in \mathbb{R}$, alors $\lim f = \ell$.

*Démonstration.* Soit $\varepsilon > 0$. Il existe $\delta_1 > 0$ tel que $0 < |x - a| < \delta_1 \implies \ell - \varepsilon < g(x)$ et $\delta_2 > 0$ tel que $0 < |x - a| < \delta_2 \implies h(x) < \ell + \varepsilon$. Pour $0 < |x - a| < \delta = \min(\delta_1, \delta_2)$, on a
$$\ell - \varepsilon < g(x) \le f(x) \le h(x) < \ell + \varepsilon,$$
donc $|f(x) - \ell| < \varepsilon$. Ainsi $\lim f = \ell$.

**Variante avec la valeur absolue.** Si $|f(x) - \ell| \le h(x)$ au voisinage de $a$ et si $\lim h = 0$, alors $\lim f = \ell$. En effet, $\ell - h(x) \le f(x) \le \ell + h(x)$, et les deux bornes tendent vers $\ell$. En particulier, si $0 \le |f(x)| \le g(x)$ et $\lim g = 0$, alors $\lim f = 0$.

**Exemples.**
- $\lim_{x \to +\infty} \frac{\sin x}{x} = 0$. On a $\left|\frac{\sin x}{x}\right| \le \frac{1}{x}$ pour $x > 0$, et $\frac{1}{x} \to 0$. On applique la variante avec $\ell = 0$ et $h(x) = \frac{1}{x}$.
- $\lim_{x \to 0} x \sin\left(\frac{1}{x}\right) = 0$. La fonction est définie sur $\mathbb{R}^*$ et $0 \le \left|x \sin\left(\frac{1}{x}\right)\right| \le |x|$ car $|\sin t| \le 1$ pour tout réel $t$. Comme $|x| \to 0$ quand $x \to 0$, la limite vaut $0$.
- $\lim_{x \to +\infty} \frac{x + \sin x}{x} = 1$. En effet, pour $x > 0$, $x - 1 \le x + \sin x \le x + 1$, donc en divisant par $x > 0$ : $1 - \frac{1}{x} \le \frac{x + \sin x}{x} \le 1 + \frac{1}{x}$. Les deux gendarmes tendent vers $1$.
- $\lim_{x \to +\infty} \left(3 + \frac{\cos x}{x^2}\right) = 3$, car $\left|\frac{\cos x}{x^2}\right| \le \frac{1}{x^2} \to 0$.

**Croissances comparées.** Pour $x \to +\infty$, les fonctions puissances, puis exponentielle, croissent plus vite que toute puissance d'un logarithme. Les limites à connaître sont :
$$\lim_{x \to +\infty} \frac{\ln x}{x} = 0, \qquad \lim_{x \to +\infty} \frac{\ln x}{x^n} = 0\ (n \ge 1), \qquad \lim_{x \to +\infty} \frac{\ln x}{\sqrt{x}} = 0,$$
$$\lim_{x \to +\infty} \frac{e^x}{x} = +\infty, \qquad \lim_{x \to +\infty} \frac{e^x}{x^n} = +\infty\ (n \ge 1), \qquad \lim_{x \to -\infty} x^n e^x = 0\ (n \ge 1),$$
$$\lim_{x \to 0^+} x \ln x = 0.$$
Ces résultats seront démontrés avec le logarithme et l'exponentielle ; on peut déjà les utiliser (ils figurent dans l'énoncé du programme). On en déduit par composition et inversion :
$$\lim_{x \to +\infty} \frac{x}{e^x} = 0, \qquad \lim_{x \to +\infty} \frac{\sqrt{x}}{x} = \lim_{x \to +\infty} \frac{1}{\sqrt{x}} = 0.$$
*Justification de $\lim_{x \to +\infty} \frac{\ln x}{\sqrt{x}} = 0$ à partir de $\frac{\ln x}{x} \to 0$.* Posons $x = t^2$ avec $t \to +\infty$. Alors $\frac{\ln x}{\sqrt{x}} = \frac{\ln(t^2)}{t} = \frac{2 \ln t}{t} \to 2 \times 0 = 0$.

**Exemples résolus avec les croissances comparées.**
- $\lim_{x \to +\infty} \frac{2x + 3\ln x}{x} = \lim_{x \to +\infty} \left(2 + 3\frac{\ln x}{x}\right) = 2$.
- $\lim_{x \to +\infty} \left(e^x - x\right)$. Mettons $e^x$ en facteur : $e^x - x = e^x\left(1 - \frac{x}{e^x}\right)$. Or $\frac{x}{e^x} \to 0$, donc la parenthèse tend vers $1$ et $e^x \to +\infty$ : par produit, $\lim_{x \to +\infty} \left(e^x - x\right) = +\infty$. C'est une levée de la forme indéterminée $+\infty - \infty$.
- $\lim_{x \to 0^+} x \ln x = 0$, donc la fonction $x \mapsto x \ln x$ définie sur $]0, +\infty[$ peut être prolongée par continuité en $0$ en posant $f(0) = 0$.

> **Attention aux hypothèses.** Le théorème des gendarmes exige **deux** bornes qui tendent vers la même limite finie. Si $g(x) \le f(x) \le h(x)$ avec $g \to 0$ et $h \to 1$, on ne peut rien conclure (et la limite de $f$ peut ne pas exister). De même, les croissances comparées ne s'appliquent qu'aux limites indiquées : $\frac{\ln x}{x}$ pour $x \to 0^+$ n'a rien à voir avec la limite en $+\infty$.`,
      },
      {
        title: "5. Asymptotes et interprétation graphique",
        body: r`Les limites en l'infini et aux bornes du domaine décrivent le comportement de la courbe $\mathcal{C}_f$ « au loin » ou près d'une droite verticale. On en déduit trois types d'asymptotes.

**Asymptote horizontale.** Si $\lim_{x \to +\infty} f(x) = L \in \mathbb{R}$, alors la droite d'équation $y = L$ est une asymptote horizontale à $\mathcal{C}_f$ en $+\infty$. De même, si $\lim_{x \to -\infty} f(x) = L$, la droite $y = L$ est asymptote horizontale en $-\infty$. La courbe peut être au-dessus ou en dessous de son asymptote, et même la traverser : $\frac{\sin x}{x}$ tend vers $0$ en $+\infty$ tout en coupant la droite $y = 0$ une infinité de fois.

**Asymptote verticale.** Si $\lim_{x \to a^+} f(x) = \pm\infty$ ou $\lim_{x \to a^-} f(x) = \pm\infty$ (ou $\lim_{x \to a} f(x) = \pm\infty$), alors la droite d'équation $x = a$ est une asymptote verticale à $\mathcal{C}_f$. Le point $a$ est nécessairement une borne du domaine de définition (une valeur interdite). Il faut préciser le ou les côtés : pour $f(x) = \frac{1}{x - 1}$, on a $\lim_{x \to 1^+} f(x) = +\infty$ et $\lim_{x \to 1^-} f(x) = -\infty$, et $x = 1$ est asymptote verticale. Pour $f(x) = \frac{1}{(x - 1)^2}$, les deux limites valent $+\infty$ : même asymptote, mais la courbe s'envole du même côté.

**Asymptote oblique.** Soit $a \ne 0$ et $b$ deux réels. La droite d'équation $y = ax + b$ est asymptote à $\mathcal{C}_f$ en $+\infty$ si
$$\lim_{x \to +\infty} \bigl(f(x) - (ax + b)\bigr) = 0.$$
On définit de même une asymptote oblique en $-\infty$. Dire que $f(x) - (ax + b) \to 0$ signifie que l'écart vertical entre la courbe et la droite tend vers $0$.

**Comment trouver une asymptote oblique : la méthode de l'asymptote.**
1. On calcule $a = \lim_{x \to +\infty} \frac{f(x)}{x}$. Si cette limite n'existe pas ou vaut $+\infty$ ou $-\infty$, il n'y a pas d'asymptote oblique en $+\infty$ (ce n'est pas nécessairement vrai si $a$ est infini : on parle alors de branche parabolique).
2. Si $a$ est un réel non nul, on calcule $b = \lim_{x \to +\infty} \bigl(f(x) - ax\bigr)$.
3. Si $b$ est un réel, alors la droite $y = ax + b$ est asymptote à $\mathcal{C}_f$ en $+\infty$, autrement dit $f(x) - (ax + b)$ tend vers $0$ quand $x \to +\infty$.

*Justification.* Si $y = ax + b$ est asymptote en $+\infty$, alors $\frac{f(x) - (ax + b)}{x} \to 0$, donc $\frac{f(x)}{x} = a + \frac{b}{x} + \frac{f(x) - (ax + b)}{x} \to a + 0 + 0 = a$. Puis $f(x) - ax = b + (f(x) - (ax+b)) \to b$. La méthode est donc nécessaire ; elle est aussi suffisante : si $a$ et $b$ sont les limites calculées, alors $f(x) - (ax + b) = (f(x) - ax) - b \to 0$.

**Exemple 1.** $f(x) = \frac{x^2 + 1}{x - 1}$, définie sur $\mathbb{R} \setminus \{1\}$. En $1$, le numérateur tend vers $2 > 0$ et le dénominateur s'annule : $\lim_{x \to 1^+} f(x) = +\infty$ et $\lim_{x \to 1^-} f(x) = -\infty$, donc $x = 1$ est asymptote verticale. Pour l'infini, la division euclidienne donne $x^2 + 1 = (x - 1)(x + 1) + 2$, d'où pour $x \ne 1$ :
$$f(x) = x + 1 + \frac{2}{x - 1}.$$
Ainsi $f(x) - (x + 1) = \frac{2}{x - 1} \to 0$ quand $x \to +\infty$ et quand $x \to -\infty$. La droite $y = x + 1$ est donc asymptote oblique en $+\infty$ et en $-\infty$ (deux asymptotes obliques, la même ici). Position relative : pour $x > 1$, $\frac{2}{x - 1} > 0$, la courbe est au-dessus de l'asymptote ; pour $x < 1$, elle est en dessous. Attention : il n'y a pas d'asymptote horizontale, car $f(x) \to \pm\infty$ en l'infini.

**Exemple 2.** $g(x) = 2x + 3 + \frac{1}{x}$, définie sur $\mathbb{R}^*$. En $+\infty$ comme en $-\infty$, $\frac{1}{x} \to 0$, donc la droite $y = 2x + 3$ est asymptote oblique aux deux bouts. De plus $\lim_{x \to 0^+} g(x) = +\infty$ et $\lim_{x \to 0^-} g(x) = -\infty$ : la droite $x = 0$ est asymptote verticale. La position relative s'obtient par le signe de $g(x) - (2x + 3) = \frac{1}{x}$ : au-dessus de l'asymptote pour $x > 0$, en dessous pour $x < 0$.

**Exemple 3.** $h(x) = \frac{3x - 1}{x + 2}$, définie sur $\mathbb{R} \setminus \{-2\}$. On écrit $h(x) = 3 - \frac{7}{x + 2}$. Donc $\lim_{x \to \pm\infty} h(x) = 3$ : asymptote horizontale $y = 3$ en $+\infty$ et en $-\infty$. Et $\lim_{x \to -2^+} h(x) = -\infty$, $\lim_{x \to -2^-} h(x) = +\infty$ : asymptote verticale $x = -2$. Ici, pas d'asymptote oblique, car $\frac{h(x)}{x} \to 0$ en l'infini.

> **À retenir.** Une asymptote est une droite : horizontale ($y = L$), verticale ($x = a$) ou oblique ($y = ax + b$, $a \ne 0$). Une même courbe peut avoir une asymptote verticale et une asymptote horizontale, ou une asymptote oblique. Toujours justifier par une limite calculée, jamais par « la courbe a l'air de s'approcher de… ».`,
      },
      {
        title: "6. Continuité en un point, sur un intervalle, prolongement par continuité",
        body: r`**Définition (continuité en un point).** Soit $f$ définie sur un intervalle ouvert contenant $a$ (ou sur un intervalle dont $a$ est une extrémité, avec la définition adaptée ci-dessous). On dit que $f$ est **continue en $a$** si
$$\lim_{x \to a} f(x) = f(a).$$
Avec des quantificateurs : $\forall \varepsilon > 0,\ \exists \delta > 0,\ \forall x \in D,\ |x - a| < \delta \implies |f(x) - f(a)| < \varepsilon$. La continuité en $a$ exige donc trois choses : que $f$ soit définie en $a$, que la limite en $a$ existe, et que cette limite soit égale à $f(a)$.

**Continuité à droite, à gauche, sur un intervalle.** Si $f$ est définie sur $[a, a + r[$, on dit que $f$ est continue à droite en $a$ si $\lim_{x \to a^+} f(x) = f(a)$. De même, continue à gauche en $b$ signifie $\lim_{x \to b^-} f(x) = f(b)$. On dit que $f$ est **continue sur un intervalle $I$** si elle est continue en tout point de $I$ ; lorsque $I = [a, b]$, cela signifie : continue en tout point de $]a, b[$, continue à droite en $a$, continue à gauche en $b$.

**Lien avec les limites latérales.** $f$ est continue en $a$ si et seulement si ses limites à gauche et à droite en $a$ existent et valent toutes deux $f(a)$. C'est une conséquence directe du théorème de la section 1.

**Exemples immédiats.**
- Toute fonction affine, tout polynôme est continu sur $\mathbb{R}$. Par exemple, pour $f(x) = x^2$ et $a = 2$, la définition avec $\varepsilon$ et $\delta$ a été vérifiée à la section 1 : $\lim_{x \to 2} x^2 = 4 = f(2)$.
- La fonction valeur absolue $x \mapsto |x|$ est continue en $0$ : $\lim_{x \to 0^+} |x| = \lim_{x \to 0^+} x = 0$ et $\lim_{x \to 0^-} |x| = \lim_{x \to 0^-} (-x) = 0$, donc $\lim_{x \to 0} |x| = 0 = |0|$. Elle est continue sur $\mathbb{R}$.
- $f(x) = \frac{1}{x}$ est continue sur $]-\infty, 0[$ et sur $]0, +\infty[$ : pour $a \ne 0$, $\lim_{x \to a} \frac{1}{x} = \frac{1}{a}$ par quotient de limites. Elle n'est pas définie en $0$, donc on ne parle pas de continuité en $0$.

**Théorème (opérations sur les fonctions continues).** Si $f$ et $g$ sont continues en $a$, alors $f + g$, $f g$, $f^n$ ($n \in \mathbb{N}$), et $\frac{f}{g}$ lorsque $g(a) \ne 0$, sont continues en $a$. Si $f$ est continue en $a$ et $g$ est continue en $f(a)$, alors $g \circ f$ est continue en $a$. Les mêmes résultats valent sur tout intervalle.

*Conséquences.* Les fonctions polynômes sont continues sur $\mathbb{R}$. Les fonctions rationnelles sont continues sur chaque intervalle de leur domaine de définition. La fonction racine carrée est continue sur $[0, +\infty[$ : montrons-le. Pour $x \ge 0$ et $a \ge 0$,
Pour $x \ge a \ge 0$, on a $\sqrt{ax} \ge a$ (car $ax \ge a^2$), donc $\left(\sqrt{x} - \sqrt{a}\right)^2 = x + a - 2\sqrt{ax} \le x + a - 2a = x - a = |x - a|$. Pour $0 \le x \le a$, on a $\sqrt{ax} \ge x$, donc $\left(\sqrt{x} - \sqrt{a}\right)^2 \le x + a - 2x = a - x = |x - a|$. Dans tous les cas, $|\sqrt{x} - \sqrt{a}| \le \sqrt{|x - a|}$. Donc $\sqrt{x} \to \sqrt{a}$ et $\sqrt{\cdot}$ est continue en $a$. En $a = 0$, on peut aussi remarquer que $0 \le \sqrt{x} \le \varepsilon$ dès que $0 \le x \le \varepsilon^2$.

**Exemple de fonction discontinue : la partie entière.** Pour $x \in \mathbb{R}$, on note $\lfloor x \rfloor$ le plus grand entier inférieur ou égal à $x$. Par exemple $\lfloor 2{,}7 \rfloor = 2$, $\lfloor -0{,}3 \rfloor = -1$, $\lfloor 3 \rfloor = 3$. Pour tout entier $n \in \mathbb{Z}$ et tout $x \in [n, n + 1[$, on a $\lfloor x \rfloor = n$. Fixons $n \in \mathbb{Z}$.
- Si $x \to n^+$, alors pour $x \in [n, n + 1[$, $\lfloor x \rfloor = n$, donc $\lim_{x \to n^+} \lfloor x \rfloor = n = \lfloor n \rfloor$ : la fonction est continue à droite en $n$.
- Si $x \to n^-$, alors pour $x \in [n - 1, n[$, $\lfloor x \rfloor = n - 1$, donc $\lim_{x \to n^-} \lfloor x \rfloor = n - 1 \ne n = \lfloor n \rfloor$ : la fonction n'est pas continue à gauche en $n$.

Ainsi la partie entière est continue en tout réel non entier, et discontinue en chaque entier (elle n'y admet pas de limite, ses limites latérales étant différentes). C'est l'exemple de référence d'une fonction « en escalier ».

**Prolongement par continuité.** Soit $f$ définie sur un intervalle $I$ privé d'un point $a$ (par exemple $]a - r, a[ \cup ]a, a + r[$ ou $[a, b] \setminus \{a\}$). Si $\lim_{x \to a} f(x) = \ell$ existe et est finie, alors la fonction $\tilde{f}$ définie par $\tilde{f}(x) = f(x)$ pour $x \ne a$ et $\tilde{f}(a) = \ell$ est continue en $a$ : on dit que $\tilde{f}$ est le **prolongement par continuité** de $f$ en $a$. Si la limite n'existe pas ou est infinie, aucun prolongement par continuité n'est possible.

**Exemples.**
- $f(x) = \frac{x^2 - 1}{x - 1}$ sur $\mathbb{R} \setminus \{1\}$. Pour $x \ne 1$, $f(x) = x + 1$, donc $\lim_{x \to 1} f(x) = 2$. Le prolongement par continuité en $1$ est $\tilde{f}(x) = x + 1$ sur $\mathbb{R}$ (c'est-à-dire $\tilde{f}(1) = 2$). Attention : $f$ et $\tilde{f}$ sont deux fonctions différentes, l'une n'est pas définie en $1$.
- $f(x) = \frac{\sqrt{x + 4} - 2}{x}$ sur $[-4, 0[ \cup ]0, +\infty[$. En $0$, forme indéterminée $\frac{0}{0}$. Multiplions par l'expression conjuguée pour $x \ne 0$ :
$$f(x) = \frac{\left(\sqrt{x + 4} - 2\right)\left(\sqrt{x + 4} + 2\right)}{x\left(\sqrt{x + 4} + 2\right)} = \frac{x + 4 - 4}{x\left(\sqrt{x + 4} + 2\right)} = \frac{1}{\sqrt{x + 4} + 2}.$$
Ainsi $\lim_{x \to 0} f(x) = \frac{1}{\sqrt{4} + 2} = \frac{1}{4}$. Le prolongement par continuité est $\tilde{f}(0) = \frac{1}{4}$.
- $f(x) = \sin\left(\frac{1}{x}\right)$ sur $\mathbb{R}^*$ n'admet **aucun** prolongement par continuité en $0$ : quand $x$ s'approche de $0$, $\frac{1}{x}$ prend des valeurs arbitrairement grandes, et $\sin\left(\frac{1}{x}\right)$ oscille entre $-1$ et $1$ sans se rapprocher d'une valeur fixe. Pour le prouver, considérons $u_n = \frac{1}{\frac{\pi}{2} + 2n\pi}$ et $v_n = \frac{1}{-\frac{\pi}{2} + 2n\pi}$ : ces deux suites tendent vers $0$, mais $\sin\left(\frac{1}{u_n}\right) = 1$ et $\sin\left(\frac{1}{v_n}\right) = -1$. Une limite finie en $0$ imposerait que les deux suites de valeurs convergent vers la même limite, ce qui est faux.

> **Remarque.** Si $f$ est continue en $a$ et si $f(a) > 0$, alors $f(x) > 0$ pour tout $x$ assez proche de $a$ (appliquer la définition avec $\varepsilon = \frac{f(a)}{2}$). Ce « principe de conservation du signe » sert constamment, notamment pour déterminer le signe aux bornes dans le théorème des valeurs intermédiaires.`,
      },
      {
        title: "7. Le théorème des valeurs intermédiaires et la dichotomie",
        body: r`La continuité sur un intervalle a une conséquence spectaculaire : une fonction continue ne peut pas « sauter » une valeur. C'est le contenu du théorème des valeurs intermédiaires, résultat central du programme.

**Théorème des valeurs intermédiaires (TVI, forme générale).** Soit $f$ une fonction continue sur un intervalle $[a, b]$ avec $a < b$. Pour tout réel $k$ compris entre $f(a)$ et $f(b)$, c'est-à-dire tel que
$$\min\bigl(f(a), f(b)\bigr) \le k \le \max\bigl(f(a), f(b)\bigr),$$
il existe au moins un réel $c \in [a, b]$ tel que $f(c) = k$. Si de plus $k$ est strictement compris entre $f(a)$ et $f(b)$, on peut choisir $c \in \,]a, b[$.

En langage d'image : l'image de l'intervalle $[a, b]$ par une fonction continue est un intervalle qui contient $f(a)$ et $f(b)$, donc contient tout l'intervalle compris entre ces deux valeurs. L'idée de la démonstration, traitée rigoureusement en approfondissement, est la suivante : on considère l'ensemble des $x$ tels que $f(x) \le k$, on prend sa borne supérieure $c$, et la continuité de $f$ en $c$ force $f(c) = k$.

**Corollaire (théorème de la valeur nulle, ou TVI appliqué à $0$).** Si $f$ est continue sur $[a, b]$ et si $f(a)\,f(b) \le 0$, alors l'équation $f(x) = 0$ admet au moins une solution dans $[a, b]$. Si $f(a)\,f(b) < 0$, cette solution est dans $]a, b[$ (car $f(a) \ne 0$ et $f(b) \ne 0$).

*Démonstration du corollaire.* Si $f(a) = 0$ ou $f(b) = 0$, on a immédiatement une solution ($c = a$ ou $c = b$). Sinon $f(a)\,f(b) < 0$ : les deux nombres sont de signes contraires, donc $0$ est strictement compris entre $f(a)$ et $f(b)$ et le TVI donne $c \in \,]a, b[$ avec $f(c) = 0$.

**Unicité de la solution.** Si, dans le corollaire, $f$ est en plus **strictement monotone** sur $[a, b]$, la solution de $f(x) = 0$ est unique dans $[a, b]$. En effet, si $c < c'$ étaient deux solutions, la stricte monotonie donnerait, si $f$ est strictement croissante, $f(c) < f(c')$, c'est-à-dire $0 < 0$ : absurde. Si $f$ est strictement décroissante, on obtient $f(c) > f(c')$, soit $0 > 0$ : absurde aussi. Plus généralement, sous les hypothèses du TVI avec $f$ strictement monotone, l'équation $f(x) = k$ possède **une unique** solution dans $[a, b]$.

**Attention : le TVI est un théorème d'existence, pas un procédé de calcul.** Il ne fournit pas la valeur exacte de $c$. Il permet en revanche de **localiser** la solution et de l'encadrer, par exemple par dichotomie.

**La méthode de dichotomie.** On suppose $f$ continue sur $[a, b]$ et $f(a)\,f(b) < 0$. On construit deux suites $(a_n)$ et $(b_n)$ :
- $a_0 = a$, $b_0 = b$.
- Connaissant $a_n$ et $b_n$ avec $f(a_n)\,f(b_n) \le 0$, on pose $m_n = \frac{a_n + b_n}{2}$ et on calcule $f(m_n)$ (ou seulement son signe).
- Si $f(a_n)\,f(m_n) \le 0$, on pose $a_{n+1} = a_n$ et $b_{n+1} = m_n$. Sinon, on pose $a_{n+1} = m_n$ et $b_{n+1} = b_n$.

Par construction, $[a_{n+1}, b_{n+1}] \subset [a_n, b_n]$, la propriété $f(a_n)\,f(b_n) \le 0$ est conservée, et la longueur est divisée par deux à chaque étape :
$$b_n - a_n = \frac{b - a}{2^n},$$
et cette longueur tend vers $0$ quand $n \to +\infty$.
Les suites $(a_n)$ et $(b_n)$ sont monotones (l'une croissante, l'autre décroissante) et la différence tend vers $0$ : elles convergent donc vers une même limite $\alpha$, et pour tout $n$, $a_n \le \alpha \le b_n$. Par continuité de $f$ en $\alpha$, $f(a_n) \to f(\alpha)$ et $f(b_n) \to f(\alpha)$ ; comme $f(a_n)\,f(b_n) \le 0$ pour tout $n$, le passage à la limite donne $f(\alpha)^2 \le 0$, donc $f(\alpha) = 0$. Le milieu $m_n$ vérifie $|\alpha - m_n| \le \frac{b - a}{2^{n+1}}$. Pour obtenir un encadrement de largeur $\le 10^{-p}$, il suffit donc de choisir $n$ tel que $\frac{b - a}{2^n} \le 10^{-p}$.

**Exemple entièrement rédigé.** Montrons que l'équation $x^3 + x - 5 = 0$ admet une unique solution dans $[1, 2]$ et encadrons-la.

Soit $f(x) = x^3 + x - 5$, définie et continue sur $\mathbb{R}$ (polynôme). Pour tous réels $u < v$,
$$f(v) - f(u) = (v^3 - u^3) + (v - u) = (v - u)(v^2 + uv + u^2) + (v - u) = (v - u)(v^2 + uv + u^2 + 1).$$
Or $v^2 + uv + u^2 = \frac{1}{2}\left((u + v)^2 + u^2 + v^2\right) \ge 0$, donc $v^2 + uv + u^2 + 1 \ge 1 > 0$ et $f(v) - f(u) > 0$ : $f$ est strictement croissante sur $\mathbb{R}$. En particulier $f$ est strictement croissante (donc strictement monotone) sur $[1, 2]$. De plus $f(1) = 1 + 1 - 5 = -3 < 0$ et $f(2) = 8 + 2 - 5 = 5 > 0$. Le TVI appliqué à $k = 0$ sur $[1, 2]$ donne l'existence d'une solution $\alpha \in \,]1, 2[$ avec $f(\alpha) = 0$, et la stricte monotonie donne l'unicité.

Encadrons $\alpha$ par dichotomie :
- $m_0 = 1{,}5$ : $f(1{,}5) = 3{,}375 + 1{,}5 - 5 = -0{,}125 < 0$, donc $\alpha \in [1{,}5\,;\,2]$.
- $m_1 = 1{,}75$ : $f(1{,}75) = 5{,}359375 + 1{,}75 - 5 = 2{,}109375 > 0$, donc $\alpha \in [1{,}5\,;\,1{,}75]$.
- $m_2 = 1{,}625$ : $f(1{,}625) = 4{,}291015625 + 1{,}625 - 5 = 0{,}916015625 > 0$, donc $\alpha \in [1{,}5\,;\,1{,}625]$.
- $m_3 = 1{,}5625$ : $f(1{,}5625) \approx 0{,}377 > 0$, donc $\alpha \in [1{,}5\,;\,1{,}5625]$.
- $m_4 = 1{,}53125$ : $f(1{,}53125) \approx 0{,}122 > 0$, donc $\alpha \in [1{,}5\,;\,1{,}53125]$.

Après $5$ étapes, on obtient $1{,}5 \le \alpha \le 1{,}53125$, soit $|\alpha - 1{,}515625| \le 0{,}015625$. Pour une précision de $10^{-2}$, il faut que $\frac{1}{2^n} \le 10^{-2}$, c'est-à-dire $2^n \ge 100$ : $n = 7$ étapes suffisent (car $2^7 = 128$). Pour aller plus finement, on peut tester $1{,}515$ : $f(1{,}515) \approx -0{,}0077 < 0$, et $1{,}516$ : $f(1{,}516) \approx 0{,}00016 > 0$, donc $1{,}515 < \alpha < 1{,}516$.

> **Erreur classique.** Le TVI exige la **continuité sur tout l'intervalle** $[a, b]$. La fonction $f(x) = 0$ si $x < \frac{1}{2}$ et $f(x) = 1$ si $x \ge \frac{1}{2}$ vérifie $f(0) = 0 < \frac{1}{2} < 1 = f(1)$, mais il n'existe aucun $x \in [0, 1]$ tel que $f(x) = \frac{1}{2}$ : elle est discontinue en $\frac{1}{2}$ et le TVI ne s'applique pas. Par ailleurs, la condition $f(a)\,f(b) < 0$ est **suffisante** pour l'existence d'une solution, jamais nécessaire : $f(x) = (x - 1)^2$ sur $[0, 2]$ vérifie $f(0) = f(2) = 1 > 0$ et pourtant $f(1) = 0$.`,
      },
      {
        title: "8. Fonctions continues strictement monotones et théorème de la bijection",
        body: r`On a vu que la stricte monotonie transforme l'existence du TVI en existence **et unicité**. Le théorème de la bijection précise ce que devient la fonction réciproque.

**Théorème (théorème de la bijection).** Soit $f$ une fonction **continue** et **strictement monotone** sur un intervalle $I$. Alors :
- pour tout réel $k$ appartenant à $f(I) = \{f(x) \mid x \in I\}$, l'équation $f(x) = k$ admet une **unique** solution $x$ dans $I$ ;
- la fonction $f : I \to f(I)$ est une bijection ;
- la bijection réciproque $f^{-1} : f(I) \to I$ est continue sur l'intervalle $f(I)$, et strictement monotone dans le même sens que $f$.

*Démonstration de l'unicité et de la bijection.* L'existence pour tout $k \in f(I)$ est la définition même de l'ensemble image. L'unicité vient de l'injectivité : si $x \ne y$, par exemple $x < y$, et si $f$ est strictement croissante, alors $f(x) < f(y)$, donc $f(x) \ne f(y)$. Ainsi chaque $k \in f(I)$ possède exactement un antécédent : $f$ est bijective de $I$ sur $f(I)$. La continuité de la réciproque est admise ici ; elle est démontrée en approfondissement à l'aide de la monotonie. Le sens de variation de la réciproque est le même : si $f$ est strictement croissante et si $y_1 < y_2$ dans $f(I)$, avec $y_1 = f(x_1)$ et $y_2 = f(x_2)$, alors nécessairement $x_1 < x_2$ (sinon $x_1 \ge x_2$ entraînerait $f(x_1) \ge f(x_2)$, c'est-à-dire $y_1 \ge y_2$).

**Image d'un segment par une fonction continue strictement monotone.** Si $f$ est continue et strictement croissante sur $[a, b]$, alors $f([a, b]) = [f(a), f(b)]$. En effet, pour $k \in [f(a), f(b)]$, le TVI donne une solution dans $[a, b]$, unique par stricte monotonie. Si $f$ est strictement décroissante, $f([a, b]) = [f(b), f(a)]$. Plus généralement, l'image d'un intervalle par une fonction continue est un intervalle (voir approfondissement).

**Exemples d'application.**
- $f(x) = x^2$ sur $[0, +\infty[$ : continue et strictement croissante, d'image $[0, +\infty[$, donc bijection de $[0, +\infty[$ sur $[0, +\infty[$ ; sa réciproque est la fonction racine carrée $x \mapsto \sqrt{x}$, continue et strictement croissante. Sur $\mathbb{R}$, en revanche, $x \mapsto x^2$ n'est pas strictement monotone (elle décroît sur $]-\infty, 0]$ puis croît sur $[0, +\infty[$) et n'est pas injective : $(-2)^2 = 2^2$. Il ne faut donc pas énoncer de bijection réciproque sur $\mathbb{R}$.
- $f(x) = x^3$ sur $\mathbb{R}$ : continue et strictement croissante. Pour tout réel $k$, la fonction $x \mapsto x^3 - k$ tend vers $-\infty$ quand $x \to -\infty$ et vers $+\infty$ quand $x \to +\infty$ : elle prend donc des valeurs de part et d'autre de $0$, et le TVI appliqué sur un intervalle $[-B, B]$ assez grand fournit une solution à $x^3 = k$, unique par stricte monotonie. Ainsi $f(\mathbb{R}) = \mathbb{R}$ et $f$ est une bijection de $\mathbb{R}$ sur $\mathbb{R}$. Sa réciproque est la fonction racine cubique $\sqrt[3]{\cdot}$.
- $f(x) = x^3 + x$ sur $\mathbb{R}$ : pour $u < v$, $f(v) - f(u) = (v - u)(v^2 + uv + u^2 + 1) > 0$ car $v^2 + uv + u^2 = \left(v + \frac{u}{2}\right)^2 + \frac{3u^2}{4} \ge 0$. Donc $f$ est continue et strictement croissante sur $\mathbb{R}$. De plus $\lim_{x \to \pm\infty} f(x) = \pm\infty$. Ainsi $f$ réalise une bijection de $\mathbb{R}$ sur $\mathbb{R}$ : pour tout réel $k$, l'équation $x^3 + x = k$ a une unique solution réelle, et la réciproque est continue sur $\mathbb{R}$.

**Racines $n$-ièmes.** Soit $n \ge 1$ un entier. La fonction $x \mapsto x^n$ est continue et strictement croissante sur $[0, +\infty[$ : si $0 \le x < y$, alors
$$y^n - x^n = (y - x)\left(y^{n-1} + y^{n-2}x + \cdots + yx^{n-2} + x^{n-1}\right) > 0$$
car la parenthèse est une somme de $n$ termes positifs dont l'un au moins est strictement positif. Pour tout réel $y \ge 0$, on a $0^n = 0 \le y$ et, pour $x = y + 1$, $x^n \ge x = y + 1 > y$ (car $n \ge 1$ et $x \ge 1$). Le TVI appliqué à $x \mapsto x^n$ sur $[0, y + 1]$ donne l'existence d'un $c \in [0, y + 1]$ tel que $c^n = y$ ; la stricte monotonie en donne l'unicité. On note $\sqrt[n]{y}$ (ou $y^{1/n}$) cette unique solution. Ainsi $x \mapsto \sqrt[n]{x}$ est la réciproque de $x \mapsto x^n$ sur $[0, +\infty[$ ; d'après le théorème de la bijection, elle est continue et strictement croissante sur $[0, +\infty[$.

Si $n$ est **impair**, $x \mapsto x^n$ est de plus strictement croissante et continue sur $\mathbb{R}$ tout entier, avec $\lim_{x \to \pm\infty} x^n = \pm\infty$ : c'est une bijection de $\mathbb{R}$ sur $\mathbb{R}$, et $\sqrt[n]{\cdot}$ est définie et continue sur $\mathbb{R}$. Si $n$ est pair, $x \mapsto x^n$ n'est pas injective sur $\mathbb{R}$ et la racine $n$-ième n'est définie que sur $[0, +\infty[$.

**Contre-exemples pour comprendre les hypothèses.**
- La continuité est indispensable pour que l'image d'un intervalle soit un intervalle. Soit $f$ définie sur $[0, 2]$ par $f(x) = x$ pour $0 \le x < 1$ et $f(x) = x + 1$ pour $1 \le x \le 2$. Cette fonction est strictement croissante, mais discontinue en $1$ : $f([0, 2]) = [0, 1[ \cup [2, 3]$, qui n'est pas un intervalle, et $1{,}5$ n'a pas d'antécédent.
- Travailler « sur un intervalle » est indispensable. $f(x) = \frac{1}{x}$ est continue et strictement décroissante sur $]-\infty, 0[$ et sur $]0, +\infty[$, mais pas sur $\mathbb{R}^*$ vu comme un seul intervalle (ce n'est pas un intervalle). L'image de $\mathbb{R}^*$ est $\mathbb{R}^*$, qui n'est pas un intervalle, et la stricte monotonie sur $\mathbb{R}^*$ n'empêche pas $f(-1) = -1 < 1 = f(1)$ : la fonction n'est pas strictement décroissante sur $\mathbb{R}^*$.`,
      },
      {
        title: "Erreurs fréquentes et pièges",
        body: r`- **Confondre limite en $a$ et valeur en $a$.** La limite en $a$ ne dépend pas de $f(a)$. Si $f(a)$ n'est pas définie, on peut quand même avoir une limite en $a$ (c'est le cas de $\frac{x^2 - 1}{x - 1}$ en $1$).
- **Écrire $\lim_{x \to 0} \frac{1}{x} = \infty$ ou $= +\infty$.** La limite en $0$ n'existe pas : la limite à droite vaut $+\infty$ et la limite à gauche vaut $-\infty$. Il faut toujours séparer les côtés quand le signe du dénominateur change. En revanche $\lim_{x \to 0} \frac{1}{x^2} = +\infty$.
- **Manipuler $+\infty$ comme un nombre.** Écrire $\frac{\infty}{\infty} = 1$, $0 \times \infty = 0$ ou $+\infty - \infty = 0$ est faux : ce sont des formes indéterminées. De même, on n'écrit jamais « $\lim f = \infty$ » sans préciser $+\infty$ ou $-\infty$, et jamais une limite « égale à l'infini » sans préciser le côté en un point.
- **Appliquer les règles d'opérations sans vérifier les hypothèses.** Pour $\lim \frac{f}{g} = \frac{\ell}{\ell'}$, il faut $\ell' \ne 0$. Pour composer $g \circ f$, il faut vérifier que $g$ est continue en $b = \lim f$ ou que $f$ n'atteint pas $b$ au voisinage de $a$.
- **Oublier que $\sqrt{x^2} = |x|$.** Pour $x \to -\infty$, $\sqrt{x^2} = -x$ et non $x$. Par exemple $\sqrt{x^2 + 1} + x = |x|\sqrt{1 + \frac{1}{x^2}} + x = -x\sqrt{1 + \frac{1}{x^2}} + x$ pour $x < 0$, d'où $\sqrt{x^2 + 1} + x = \frac{1}{\sqrt{x^2 + 1} - x} \to 0$ quand $x \to -\infty$. Écrire $\sqrt{x^2} = x$ donnerait la fausse forme indéterminée $+\infty - \infty$ avec la conclusion erronée $+\infty$.
- **Confondre condition nécessaire et condition suffisante dans la composition du TVI.** Le TVI dit : $f$ continue sur $[a, b]$ $\Rightarrow$ toute valeur entre $f(a)$ et $f(b)$ est atteinte. La réciproque est fausse (une fonction peut être discontinue et prendre toutes les valeurs intermédiaires). Et l'hypothèse de continuité porte sur **tout** l'intervalle $[a, b]$.
- **Croire que $f(a)\,f(b) < 0$ est nécessaire pour avoir une racine.** C'est seulement une condition suffisante. La fonction $(x - 1)^2$ sur $[0, 2]$ vérifie $f(0)\,f(2) = 1 > 0$ et s'annule en $1$. De même, si $f(a)\,f(b) > 0$, on ne peut **rien** conclure : ni existence, ni absence de racine.
- **Oublier la stricte monotonie pour l'unicité.** Le TVI seul donne l'existence, jamais l'unicité. La fonction $x \mapsto x^3 - x$ sur $[-2, 2]$ vérifie $f(-2) < 0 < f(2)$ mais l'équation $f(x) = 0$ a trois solutions ($-1$, $0$, $1$). Pour conclure à l'unicité, il faut démontrer la **stricte** monotonie sur l'intervalle considéré, pas seulement la croissance au sens large.
- **Invoquer le TVI sur un intervalle ouvert ou sur une réunion d'intervalles.** L'énoncé demande un segment $[a, b]$ et la continuité sur ce segment. Pour $\frac{1}{x}$ sur $]0, 2]$, on a $\lim_{x \to 0^+} f(x) = +\infty$ et $f(2) = \frac{1}{2}$ : le TVI ne s'applique pas sur $]0, 2]$ sous cette forme, et l'équation $\frac{1}{x} = 0$ n'a effectivement pas de solution.
- **Confondre stricte monotonie et injectivité sur le domaine.** $x \mapsto x^2$ n'est pas strictement monotone sur $\mathbb{R}$ et n'y est pas injective ; sa restriction à $[0, +\infty[$ l'est. De même $x \mapsto \frac{1}{x}$ n'est pas strictement décroissante sur $\mathbb{R}^*$ tout entier.
- **Dire qu'une fonction est continue sur $\mathbb{R}$ parce qu'elle est continue en $0$, ou « continue partout sauf… » sans preuve.** La continuité est une propriété locale : il faut la vérifier en chaque point (souvent par les théorèmes de stabilité ou par les limites latérales pour la partie entière).
- **Oublier de calculer la limite pour justifier un prolongement.** Pour $f(x) = x \ln x$ sur $]0, +\infty[$, le prolongement par continuité en $0$ n'existe que parce que $\lim_{x \to 0^+} x \ln x = 0$ (croissances comparées). Sans ce calcul, l'existence du prolongement n'est pas justifiée.
- **Écrire une équivalence entre $f(a)f(b) < 0$ et « l'équation a une solution ».** L'implication utile est : $f$ continue sur $[a, b]$ et $f(a)f(b) < 0$ $\Rightarrow$ il existe $c \in \,]a, b[$ tel que $f(c) = 0$. La réciproque est fausse ($x^2$ sur $[-1, 2]$).

> **Réflexe de relecture.** Pour chaque limite écrite, demande-toi : « Sur quel domaine ? En quel point ? De quel côté ? Les hypothèses du théorème utilisé sont-elles toutes vérifiées ? » Pour chaque solution d'équation affirmée, demande-toi : « Ai-je prouvé l'existence (TVI) ET l'unicité (stricte monotonie) ? »`,
      },
      {
        title: "Approfondissement — niveau grands lycées (LLG / Henry-IV)",
        kind: "approfondissement",
        body: r`Les compléments qui suivent ne sont pas exigibles dans le programme strict, mais ils sont classiques aux concours et dans les devoirs des grands lycées : ils donnent les vraies démonstrations des théorèmes admis et ouvrent sur la classe préparatoire. On y trouve la définition quantifiée complète des limites, la caractérisation séquentielle, le théorème de la limite monotone, la démonstration du théorème des valeurs intermédiaires par la borne supérieure, celle de la continuité de la réciproque, le théorème du point fixe et la dichotomie.

**A. Définitions quantifiées, négation, opérations et formes indéterminées.**

Soit $f$ définie sur $D$ et $a$ adhérent à $D$. Les définitions s'écrivent :
$$\lim_{x \to a} f(x) = L \iff \forall \varepsilon > 0,\ \exists \delta > 0,\ \forall x \in D,\ 0 < |x - a| < \delta \implies |f(x) - L| < \varepsilon,$$
$$\lim_{x \to a} f(x) = +\infty \iff \forall M > 0,\ \exists \delta > 0,\ \forall x \in D,\ 0 < |x - a| < \delta \implies f(x) > M,$$
$$\lim_{x \to +\infty} f(x) = L \iff \forall \varepsilon > 0,\ \exists B \in \mathbb{R},\ \forall x \in D,\ x \ge B \implies |f(x) - L| < \varepsilon.$$
La négation s'obtient **mécaniquement** en échangeant les quantificateurs et en niant l'inégalité finale :
$$\lim_{x \to a} f(x) \ne L \iff \exists \varepsilon > 0,\ \forall \delta > 0,\ \exists x \in D,\ 0 < |x - a| < \delta \text{ et } |f(x) - L| \ge \varepsilon.$$
Dire que $f$ n'admet **aucune** limite (finie ou infinie) en $a$ signifie que pour tout $L \in \mathbb{R} \cup \{-\infty, +\infty\}$, on a $\lim_{x \to a} f(x) \ne L$. L'unicité de la limite (section 1) montre qu'une fonction ne peut avoir deux limites distinctes en un même point.

*Exemple de calcul fin.* Montrons que $\lim_{x \to +\infty} \left(\sqrt{x + \sqrt{x}} - \sqrt{x}\right) = \frac{1}{2}$. L'expression est définie pour $x > 0$ et la forme est $+\infty - \infty$. Pour $x > 0$,
$$\sqrt{x + \sqrt{x}} - \sqrt{x} = \frac{\left(\sqrt{x + \sqrt{x}} - \sqrt{x}\right)\left(\sqrt{x + \sqrt{x}} + \sqrt{x}\right)}{\sqrt{x + \sqrt{x}} + \sqrt{x}} = \frac{\sqrt{x}}{\sqrt{x + \sqrt{x}} + \sqrt{x}}.$$
Divisons numérateur et dénominateur par $\sqrt{x} > 0$ : $\sqrt{x + \sqrt{x}} = \sqrt{x}\sqrt{1 + \frac{1}{\sqrt{x}}}$, d'où
$$\sqrt{x + \sqrt{x}} - \sqrt{x} = \frac{1}{\sqrt{1 + \frac{1}{\sqrt{x}}} + 1}.$$
Comme $\frac{1}{\sqrt{x}} \to 0$, la limite vaut $\frac{1}{\sqrt{1} + 1} = \frac{1}{2}$.

**Rappel des opérations.** Pour $a \in \mathbb{R} \cup \{-\infty, +\infty\}$ et des limites existantes, les limites de somme, produit, quotient, inverse, puissance et racine carrée suivent les règles de la section 3 ; les quatre cas $\frac{0}{0}$, $\frac{\infty}{\infty}$, $0 \times \infty$, $\infty - \infty$ sont indéterminés. Pour la **composée**, la version la plus sûre est : si $\lim_{x \to a} f(x) = b$ et si $g$ est **continue en $b$**, alors $\lim_{x \to a} g(f(x)) = g(b)$ ; plus généralement, si $\lim_{y \to b} g(y) = c$ et si $f(x) \ne b$ au voisinage de $a$ (ou si $b$ est une borne du domaine de $g$), alors $\lim_{x \to a} g(f(x)) = c$. Sans cette précaution, le contre-exemple de la section 3 s'applique.

**B. Limites latérales, théorème de la limite monotone et asymptotes.**

**Théorème (limite monotone).** Soit $f$ croissante sur un intervalle $]a, b[$ (avec $a < b$, éventuellement infinis).
- Si $f$ est majorée sur $]a, b[$, alors $f$ admet en $b^-$ la limite finie $L = \sup_{x \in ]a,b[} f(x)$.
- Si $f$ n'est pas majorée, alors $\lim_{x \to b^-} f(x) = +\infty$.
Des énoncés symétriques valent pour une fonction décroissante et pour la limite en $a^+$.

*Démonstration.* Traitons le cas majoré. L'ensemble $A = \{f(x) \mid x \in ]a, b[\}$ est une partie non vide et majorée de $\mathbb{R}$ ; elle possède donc une borne supérieure $L$ (propriété de la droite réelle, admise). Soit $\varepsilon > 0$. Par caractérisation de la borne supérieure, $L - \varepsilon$ n'est pas un majorant de $A$ : il existe $x_0 \in ]a, b[$ tel que $f(x_0) > L - \varepsilon$. Pour tout $x \in ]x_0, b[$, la croissance de $f$ donne $L - \varepsilon < f(x_0) \le f(x) \le L$, donc $|f(x) - L| < \varepsilon$. Ceci prouve $\lim_{x \to b^-} f(x) = L$. Si $f$ n'est pas majorée, pour tout $M > 0$ il existe $x_0$ avec $f(x_0) > M$, et pour $x > x_0$, $f(x) \ge f(x_0) > M$ : donc la limite est $+\infty$.

*Conséquence pour une fonction strictement monotone.* Si $f$ est continue et strictement croissante sur $]a, b[$, alors $f$ admet en $a^+$ la limite $\inf f$ (qui vaut $-\infty$ si $f$ n'est pas minorée) et en $b^-$ la limite $\sup f$ (qui vaut $+\infty$ si $f$ n'est pas majorée), et
$$f(]a, b[) = ]\lim_{x \to a^+} f(x),\ \lim_{x \to b^-} f(x)[.$$
En effet, l'image est un intervalle d'après le TVI (point D ci-dessous) ; elle est minorée par $\inf f$ et majorée par $\sup f$, et ces bornes ne sont pas atteintes (si $f(x_0) = \inf f$ avec $x_0 \in ]a, b[$, un $x_1 < x_0$ donnerait $f(x_1) < \inf f$, absurde ; de même pour le sup). Tout réel strictement compris entre $\inf f$ et $\sup f$ est donc dans l'image, et réciproquement tout élément de l'image est strictement compris entre ces bornes.

*Exemple.* $f(x) = \frac{x}{1 + x}$ sur $]-1, +\infty[$. Pour $-1 < x < y$, on a $1 + x > 0$, $1 + y > 0$ et
$$f(y) - f(x) = \frac{y(1 + x) - x(1 + y)}{(1 + x)(1 + y)} = \frac{y - x}{(1 + x)(1 + y)} > 0,$$
donc $f$ est strictement croissante. De plus $\lim_{x \to -1^+} f(x) = -\infty$ (numérateur $\to -1$, dénominateur $\to 0^+$) et $\lim_{x \to +\infty} f(x) = 1$. L'image de $]-1, +\infty[$ est donc $]-\infty, 1[$, et l'équation $\frac{x}{1 + x} = k$ admet une unique solution $x = \frac{k}{1 - k}$ si et seulement si $k < 1$.

**Asymptotes obliques : critère général.** Soit $a \in \mathbb{R}$. La droite $y = ax + b$ est asymptote à $\mathcal{C}_f$ en $+\infty$ si et seulement si $\lim_{x \to +\infty} \bigl(f(x) - (ax + b)\bigr) = 0$. En particulier, si $\lim_{x \to +\infty} \frac{f(x)}{x} = a$ et $\lim_{x \to +\infty} \bigl(f(x) - ax\bigr) = b$ existent et sont finies, alors $y = ax + b$ est asymptote en $+\infty$ ; c'est le critère utilisé dans la méthode de l'asymptote.

*Exemple complet.* $f(x) = \sqrt{x^2 + x}$ est définie sur $]-\infty, -1] \cup [0, +\infty[$.
- En $+\infty$ : $\frac{f(x)}{x} = \sqrt{1 + \frac{1}{x}} \to 1$, puis $f(x) - x = \frac{x}{\sqrt{x^2 + x} + x} = \frac{1}{\sqrt{1 + \frac{1}{x}} + 1} \to \frac{1}{2}$ (pour $x > 0$). Donc $y = x + \frac{1}{2}$ est asymptote oblique en $+\infty$.
- En $-\infty$ : pour $x < 0$, $\sqrt{x^2 + x} = -x\sqrt{1 + \frac{1}{x}}$ car $\sqrt{x^2} = |x| = -x$. Alors $\frac{f(x)}{x} = -\sqrt{1 + \frac{1}{x}} \to -1$, et
$$f(x) + x = \frac{(x^2 + x) - x^2}{\sqrt{x^2 + x} - x} = \frac{x}{-x\left(\sqrt{1 + \frac{1}{x}} + 1\right)} = \frac{-1}{\sqrt{1 + \frac{1}{x}} + 1}$$
et cette dernière expression tend vers $-\frac{1}{2}$ quand $x \to -\infty$.
Donc $y = -x - \frac{1}{2}$ est asymptote oblique en $-\infty$. Une même courbe peut ainsi avoir deux asymptotes obliques différentes à ses deux bouts.

**C. Caractérisation séquentielle : continuité et suites (ouverture).**

**Théorème (caractérisation séquentielle de la limite).** Soit $f$ définie sur $D$, $a$ adhérent à $D$, $L \in \mathbb{R}$. Alors $\lim_{x \to a} f(x) = L$ si et seulement si, pour toute suite $(u_n)$ d'éléments de $D$ telle que $u_n \ne a$ pour tout $n$ et $u_n \to a$, on a $f(u_n) \to L$. De même, $\lim_{x \to a} f(x) = +\infty$ si et seulement si, pour toute suite $(u_n)$ d'éléments de $D \setminus \{a\}$ tendant vers $a$, $f(u_n) \to +\infty$.

*Démonstration (cas fini).*
- Sens direct. Supposons $\lim_{x \to a} f(x) = L$ et soit $(u_n)$ une suite de $D \setminus \{a\}$ avec $u_n \to a$. Soit $\varepsilon > 0$. Par définition de la limite, il existe $\delta > 0$ tel que $0 < |x - a| < \delta \implies |f(x) - L| < \varepsilon$. Comme $u_n \to a$, il existe $N$ tel que $n \ge N \implies |u_n - a| < \delta$ ; et comme $u_n \ne a$, on a $0 < |u_n - a| < \delta$, d'où $|f(u_n) - L| < \varepsilon$ pour $n \ge N$. Donc $f(u_n) \to L$.
- Sens réciproque, par contraposée. Supposons que $\lim_{x \to a} f(x) \ne L$. Par négation de la définition, il existe $\varepsilon > 0$ tel que, pour tout $\delta > 0$, il existe $x \in D$ avec $0 < |x - a| < \delta$ et $|f(x) - L| \ge \varepsilon$. En choisissant $\delta = \frac{1}{n + 1}$ pour chaque $n \in \mathbb{N}$, on obtient une suite $(u_n)$ de $D \setminus \{a\}$ telle que $0 < |u_n - a| < \frac{1}{n + 1}$ et $|f(u_n) - L| \ge \varepsilon$. Comme $\frac{1}{n + 1} \to 0$, les gendarmes donnent $u_n \to a$ ; mais $|f(u_n) - L| \ge \varepsilon$ pour tout $n$, donc $f(u_n)$ ne tend pas vers $L$. Contradiction.

**Corollaire (continuité et suites).** $f$ est continue en $a$ si et seulement si, pour toute suite $(u_n)$ d'éléments du domaine de $f$ telle que $u_n \to a$, on a $f(u_n) \to f(a)$.

*Démonstration.* Si $f$ est continue en $a$, alors $\lim_{x \to a} f(x) = f(a)$ ; pour une suite $(u_n)$ avec $u_n \to a$, on applique le sens direct en remarquant que si $u_n = a$, alors $|f(u_n) - f(a)| = 0$, et que sinon la définition de la limite s'applique. Réciproquement, si $f(u_n) \to f(a)$ pour toute suite $u_n \to a$, en particulier pour toute suite $u_n \ne a$, le théorème précédent donne $\lim_{x \to a} f(x) = f(a)$.

**Applications.**
- *Non-limite de $\sin\left(\frac{1}{x}\right)$ en $0$.* Pour $n \in \mathbb{N}$, posons $u_n = \frac{1}{\frac{\pi}{2} + 2n\pi}$ et $v_n = \frac{1}{-\frac{\pi}{2} + 2n\pi}$. Alors $u_n \to 0$ et $v_n \to 0$, $u_n \ne 0$, $v_n \ne 0$, mais $\sin\left(\frac{1}{u_n}\right) = \sin\left(\frac{\pi}{2} + 2n\pi\right) = 1$ et $\sin\left(\frac{1}{v_n}\right) = \sin\left(-\frac{\pi}{2} + 2n\pi\right) = -1$. Si $f$ admettait une limite $L$ en $0$, les deux suites $(f(u_n))$ et $(f(v_n))$ tendraient vers $L$, d'où $L = 1$ et $L = -1$, contradiction. On évite ainsi tout raisonnement vague sur les « oscillations ».
- *Discontinuité de la partie entière en $0$.* La suite $u_n = -\frac{1}{n}$ ($n \ge 1$) tend vers $0$, mais $\lfloor u_n \rfloor = -1$ pour tout $n$, donc $\lfloor u_n \rfloor \to -1 \ne 0 = \lfloor 0 \rfloor$ : la partie entière n'est pas continue en $0$.
- *Continuité d'une composée.* Si $f$ est continue en $a$ et $g$ continue en $f(a)$, alors $u_n \to a \implies f(u_n) \to f(a) \implies g(f(u_n)) \to g(f(a))$ : on retrouve la continuité de $g \circ f$ en $a$.
- *Prolongement par continuité et suites.* Pour prolonger $f(x) = \frac{\sin x}{x}$ en $0$, on ne peut pas utiliser la caractérisation séquentielle pour **prouver** la limite sans un argument de comparaison (on montrera que $\cos x \le \frac{\sin x}{x} \le 1$ pour $x \in \,]0, \frac{\pi}{2}[$, d'où la limite $1$ par gendarmes). La caractérisation séquentielle sert surtout à **réfuter** l'existence d'une limite ou la continuité.

> **Idée à retenir.** La continuité transforme les limites de suites en limites de fonctions : c'est ce qui permet de transporter les théorèmes sur les suites (gendarmes, convergence) vers les fonctions, et réciproquement de fabriquer des contre-exemples avec des suites explicites.

**D. Théorème des valeurs intermédiaires : démonstration par la borne supérieure.**

On utilise la propriété fondamentale de $\mathbb{R}$ : **toute partie non vide et majorée de $\mathbb{R}$ possède une borne supérieure** (le plus petit des majorants). C'est elle qui traduit l'absence de « trou » dans la droite réelle, et c'est exactement ce qui manque à $\mathbb{Q}$.

**Théorème (TVI).** Soit $f$ continue sur $[a, b]$ ($a < b$) et $k$ compris entre $f(a)$ et $f(b)$. Alors il existe $c \in [a, b]$ tel que $f(c) = k$.

*Démonstration.* Quitte à remplacer $f$ par $-f$ et $k$ par $-k$ (ce qui ne change ni la continuité ni la conclusion), on peut supposer $f(a) \le k \le f(b)$. Considérons l'ensemble
$$A = \{x \in [a, b] \mid f(x) \le k\}.$$
$A$ est non vide car $a \in A$ (puisque $f(a) \le k$), et $A$ est majoré par $b$. Il possède donc une borne supérieure $c = \sup A$. Comme $a \in A$ et que $b$ majore $A$, on a $c \in [a, b]$. Montrons que $f(c) = k$.

*Première étape : $f(c) \le k$.* Pour chaque entier $n \ge 1$, le nombre $c - \frac{1}{n}$ est strictement inférieur à $c = \sup A$, donc n'est pas un majorant de $A$ : il existe $x_n \in A$ tel que $c - \frac{1}{n} < x_n \le c$. Ainsi $x_n \to c$, et comme $f$ est continue en $c$ (point de $[a, b]$), $f(x_n) \to f(c)$. Or $f(x_n) \le k$ pour tout $n$. Par passage à la limite dans une inégalité, $f(c) \le k$.

*Deuxième étape : $f(c) \ge k$.* Supposons $f(c) < k$ et posons $\varepsilon = k - f(c) > 0$. Si $c = b$, alors $f(c) = f(b) \ge k$, contradiction ; donc $c < b$. Par continuité de $f$ en $c$, il existe $\delta > 0$ tel que, pour tout $x \in [a, b]$ avec $|x - c| < \delta$, on ait $|f(x) - f(c)| < \varepsilon$, donc $f(x) < f(c) + \varepsilon = k$. Choisissons $x \in \,]c, \min(c + \delta, b)]$ (un tel $x$ existe car $c < b$ et $\delta > 0$). Alors $x \in [a, b]$ et $f(x) < k$, donc $x \in A$. Mais $x > c = \sup A$, ce qui contredit que $c$ majore $A$. Donc $f(c) \ge k$.

Ainsi $f(c) = k$.

*Remarque.* Le même raisonnement montre que si $f$ est continue sur $[a, b]$ et $f(a) < k < f(b)$, on peut trouver $c \in \,]a, b[$ (en effet $c = a$ donnerait $k = f(a)$ et $c = b$ donnerait $k = f(b)$).

**Corollaire (image d'un intervalle).** L'image d'un intervalle $I$ par une fonction continue $f$ est un intervalle.

*Démonstration.* Soit $y_1 < y_2$ deux éléments de $f(I)$, avec $y_1 = f(x_1)$ et $y_2 = f(x_2)$, $x_1, x_2 \in I$. Pour tout $y \in [y_1, y_2]$, le segment d'extrémités $x_1$ et $x_2$ est contenu dans l'intervalle $I$ ; $f$ est continue sur ce segment et $y$ est compris entre $f(x_1)$ et $f(x_2)$, donc le TVI fournit $c$ entre $x_1$ et $x_2$ (donc dans $I$) tel que $f(c) = y$. Ainsi $f(I)$ contient tout segment entre deux de ses points : c'est un intervalle.

**E. Convergence de la dichotomie.**

Reprenons la construction de la section 7 : $[a_0, b_0] = [a, b]$, $f(a_0)f(b_0) \le 0$, et à chaque étape on conserve une moitié $[a_{n+1}, b_{n+1}]$ telle que $f(a_{n+1})f(b_{n+1}) \le 0$. Alors :
- $(a_n)$ est croissante et $(b_n)$ est décroissante ;
- pour tout $n$, $a_n \le b_n$ et $b_n - a_n = \frac{b - a}{2^n}$.

Donc $(a_n)$ est croissante et majorée (par $b_0$), $(b_n)$ est décroissante et minorée (par $a_0$) : les deux suites convergent. Comme $b_n - a_n \to 0$, leurs limites sont égales ; notons-les $\alpha$. Pour tout $n$, $a_n \le \alpha \le b_n$, donc $|a_n - \alpha| \le b_n - a_n = \frac{b - a}{2^n}$ et $|\alpha - m_n| \le \frac{b - a}{2^{n+1}}$ où $m_n = \frac{a_n + b_n}{2}$. Par continuité de $f$ en $\alpha$, $f(a_n) \to f(\alpha)$ et $f(b_n) \to f(\alpha)$. Comme $f(a_n)f(b_n) \le 0$ pour tout $n$, on a $f(a_n)f(b_n) \to f(\alpha)^2$, et une suite de termes négatifs ou nuls tend vers un nombre négatif ou nul : $f(\alpha)^2 \le 0$, d'où $f(\alpha) = 0$. La limite $\alpha$ est donc une solution de $f(x) = 0$, et l'algorithme fournit un encadrement de largeur $\frac{b - a}{2^n}$ (et le milieu $m_n$ une approximation à $\frac{b - a}{2^{n+1}}$ près). Si de plus $f$ est strictement monotone, la solution est unique et $\alpha$ est cette solution : la dichotomie converge vers l'unique racine. Le coût est logarithmique : pour atteindre la précision $10^{-p}$, il faut $n$ tel que $2^n \ge (b - a) \times 10^p$, soit environ $n \ge p \log_2 10 + \log_2(b - a)$ étapes.

**F. Théorème de la bijection : continuité de la fonction réciproque.**

**Théorème.** Si $f$ est continue et strictement croissante sur un intervalle $I$, alors $f$ est une bijection de $I$ sur l'intervalle $J = f(I)$, et $f^{-1} : J \to I$ est continue et strictement croissante sur $J$. (Le cas strictement décroissant est analogue.)

*Démonstration de la continuité de $f^{-1}$.* L'existence, l'unicité et la stricte croissance de la réciproque ont été établies dans le cours. Soit $y_0 \in J$ et $x_0 = f^{-1}(y_0) \in I$. Donnons-nous $\varepsilon > 0$ et supposons d'abord $x_0$ intérieur à $I$ (les cas d'une extrémité s'obtiennent en raisonnant d'un seul côté). Choisissons $x_1, x_2 \in I$ tels que
$$x_0 - \varepsilon < x_1 < x_0 < x_2 < x_0 + \varepsilon$$
(ils existent car $I$ est un intervalle contenant un voisinage de $x_0$). Posons
$$\eta = \min\bigl(f(x_0) - f(x_1),\ f(x_2) - f(x_0)\bigr) > 0,$$
strictement positif car $f$ est strictement croissante. Soit $y \in J$ tel que $|y - y_0| < \eta$. Alors
$$f(x_1) = f(x_0) - \bigl(f(x_0) - f(x_1)\bigr) \le f(x_0) - \eta < y < f(x_0) + \eta \le f(x_2).$$
Comme $y \in J$, posons $x = f^{-1}(y)$. Si l'on avait $x \le x_1$, la stricte croissance de $f$ donnerait $y = f(x) \le f(x_1)$, ce qui est faux ; de même $x \ge x_2$ donnerait $y \ge f(x_2)$, faux. Donc $x_1 < x < x_2$. Comme $x_1 > x_0 - \varepsilon$ et $x_2 < x_0 + \varepsilon$, on obtient $|f^{-1}(y) - f^{-1}(y_0)| = |x - x_0| < \varepsilon$. Ceci prouve la continuité de $f^{-1}$ en $y_0$.

**Existence et unicité des solutions : bilan.** Pour l'équation $f(x) = k$ sur un intervalle $I$ :
- si $f$ est continue sur $I$, alors $f(I)$ est un intervalle et l'équation admet **au moins une** solution dans $I$ dès que $k \in f(I)$ (en pratique, on vérifie que $k$ est entre deux valeurs prises par $f$, ou on utilise les limites aux bornes) ;
- si $f$ est de plus strictement monotone sur $I$, la solution est **unique** ;
- si $f$ est continue et strictement monotone sur $I$, l'équation admet une unique solution pour tout $k \in f(I)$, et la réciproque $f^{-1}$ est continue : c'est le théorème de la bijection.

**G. Théorème du point fixe (ouverture).**

**Théorème (point fixe de Brouwer en dimension 1).** Si $f : [a, b] \to [a, b]$ est continue, alors il existe $c \in [a, b]$ tel que $f(c) = c$.

*Démonstration.* Posons $g(x) = f(x) - x$, continue sur $[a, b]$. Comme $f(a) \in [a, b]$, on a $f(a) \ge a$, donc $g(a) \ge 0$. Comme $f(b) \in [a, b]$, on a $f(b) \le b$, donc $g(b) \le 0$. Si $g(a) = 0$ ou $g(b) = 0$, on a un point fixe en $a$ ou $b$. Sinon $g(a) > 0 > g(b)$, et le TVI appliqué à $g$ sur $[a, b]$ avec $k = 0$ donne $c \in \,]a, b[$ tel que $g(c) = 0$, c'est-à-dire $f(c) = c$.

**Unicité et convergence des itérations sous hypothèse de contraction.** On dit que $f : [a, b] \to [a, b]$ est **contractante** s'il existe $k \in [0, 1[$ tel que
$$\forall x, y \in [a, b],\qquad |f(x) - f(y)| \le k\,|x - y|.$$
Une fonction contractante est continue : si $|x - y| < \varepsilon$, alors $|f(x) - f(y)| \le k\,|x - y| < \varepsilon$ car $k < 1 \le 1$. Elle possède un point fixe $c$ d'après ce qui précède, et ce point fixe est **unique** : si $c$ et $d$ sont deux points fixes, alors
$$|c - d| = |f(c) - f(d)| \le k\,|c - d|, \qquad \text{donc} \qquad (1 - k)\,|c - d| \le 0,$$
ce qui impose $|c - d| = 0$ car $1 - k > 0$. De plus, la suite définie par $u_0 \in [a, b]$ et $u_{n+1} = f(u_n)$ converge vers $c$ : en effet, pour tout $n$,
$$|u_{n+1} - c| = |f(u_n) - f(c)| \le k\,|u_n - c|,$$
d'où par récurrence $|u_n - c| \le k^n |u_0 - c|$. Or, pour $0 \le k < 1$, $k^n \to 0$ (par exemple $k^n = e^{n \ln k}$ et $\ln k < 0$). Par les gendarmes, $|u_n - c| \to 0$, donc $u_n \to c$.

*Exemple.* $f(x) = 1 + \frac{x}{2}$ envoie $[0, 2]$ dans $[1, 2] \subset [0, 2]$ et vérifie $|f(x) - f(y)| = \frac{1}{2}|x - y|$ : elle est contractante de rapport $\frac{1}{2}$. Son point fixe est la solution de $x = 1 + \frac{x}{2}$, soit $c = 2$. Partant de $u_0 = 0$, on obtient $u_1 = 1$, $u_2 = 1{,}5$, $u_3 = 1{,}75$, et plus généralement $u_n = 2 - 2^{1 - n} \to 2$, avec $|u_n - 2| = 2^{1 - n} = \left(\frac{1}{2}\right)^{n-1} \times 1$, conforme à la majoration $k^n |u_0 - c| = 2 \times 2^{-n}$.

*Sans hypothèse de contraction, l'unicité peut tomber.* $f(x) = x$ sur $[0, 1]$ a une infinité de points fixes ; $f(x) = 1 - x$ sur $[0, 1]$ a un unique point fixe $\frac{1}{2}$, mais la suite $u_{n+1} = 1 - u_n$ oscille entre $u_0$ et $1 - u_0$ et ne converge pas (sauf si $u_0 = \frac{1}{2}$). L'hypothèse de contraction est donc bien plus forte que l'existence d'un point fixe.

> **Pour aller plus loin.** La caractérisation séquentielle, le théorème de la limite monotone, le théorème du point fixe et la complétude de $\mathbb{R}$ sont les outils qui permettent, en classe préparatoire, de démontrer l'existence de solutions d'équations différentielles ou de construire des suites définies implicitement. Au lycée, retiens surtout les schémas de démonstration : borne supérieure pour le TVI, encadrement par monotonie pour la réciproque, itération majorée par une suite géométrique pour le point fixe.`,
      },
      {
        title: "Formulaire — l'essentiel à connaître par cœur",
        kind: "formulaire",
        body: r`**Limites en un point.**
- $\lim_{x \to a} f(x) = L$ : pour tout $\varepsilon > 0$, il existe $\delta > 0$ tel que $0 < |x - a| < \delta \implies |f(x) - L| < \varepsilon$. La valeur $f(a)$ n'intervient pas.
- $\lim_{x \to a} f(x) = +\infty$ : pour tout $M > 0$, il existe $\delta > 0$ tel que $0 < |x - a| < \delta \implies f(x) > M$.
- Limite à gauche $\lim_{x \to a^-} f(x) = L$ : $a - \delta < x < a \implies |f(x) - L| < \varepsilon$. Limite à droite $\lim_{x \to a^+} f(x) = L$ : $a < x < a + \delta \implies |f(x) - L| < \varepsilon$.
- $\lim_{x \to a} f(x) = L \iff \lim_{x \to a^-} f(x) = \lim_{x \to a^+} f(x) = L$. Si les limites latérales diffèrent, pas de limite en $a$.
- L'unicité de la limite est acquise lorsqu'elle existe.

**Limites en l'infini.**
- $\lim_{x \to +\infty} f(x) = L$ : pour tout $\varepsilon > 0$, il existe $B$ tel que $x \ge B \implies |f(x) - L| < \varepsilon$.
- $\lim_{x \to +\infty} f(x) = +\infty$ : pour tout $M > 0$, il existe $B$ tel que $x \ge B \implies f(x) > M$. Définition analogue en $-\infty$ avec $x \le B$.

**Limites de référence.**
- $\lim_{x \to \pm\infty} \frac{1}{x} = 0$ ; $\lim_{x \to 0^+} \frac{1}{x} = +\infty$ ; $\lim_{x \to 0^-} \frac{1}{x} = -\infty$ ; $\lim_{x \to 0} \frac{1}{x^2} = +\infty$.
- Pour $n \ge 1$ : $\lim_{x \to +\infty} x^n = +\infty$ ; $\lim_{x \to -\infty} x^n = +\infty$ si $n$ pair, $-\infty$ si $n$ impair ; $\lim_{x \to \pm\infty} \frac{1}{x^n} = 0$.
- $\lim_{x \to +\infty} \sqrt{x} = +\infty$ ; $\lim_{x \to \pm\infty} |x| = +\infty$.

**Opérations et formes indéterminées.**
- Somme : $\ell + \ell'$ ; $+\infty + \ell = +\infty$ ; $+\infty + (+\infty) = +\infty$ ; $-\infty + \ell = -\infty$. Indéterminé : $+\infty - \infty$.
- Produit : $\ell \ell'$ ; $(\pm\infty) \times \ell$ : signe par la règle des signes ; $(+\infty)(+\infty) = +\infty$ ; $(+\infty)(-\infty) = -\infty$. Indéterminé : $0 \times \infty$.
- Quotient : $\frac{\ell}{\ell'}$ si $\ell' \ne 0$ ; $\frac{\ell}{\pm\infty} = 0$ ; $\frac{\pm\infty}{\ell} = \pm\infty$ pour $\ell \ne 0$ (règle des signes). Indéterminés : $\frac{0}{0}$ et $\frac{\infty}{\infty}$.
- Inverse : si $g \to 0$ avec $g > 0$, $\frac{1}{g} \to +\infty$ ; si $g < 0$, $\frac{1}{g} \to -\infty$ ; si $g \to \pm\infty$, $\frac{1}{g} \to 0$.
- Racine : si $f \ge 0$ et $\lim f = \ell \ge 0$, alors $\lim \sqrt{f} = \sqrt{\ell}$.
- Composée : si $\lim_{x \to a} f(x) = b$ et $g$ continue en $b$, alors $\lim_{x \to a} g(f(x)) = g(b)$ ; si $\lim_{y \to b} g(y) = c$ et $f(x) \ne b$ au voisinage de $a$, alors $\lim_{x \to a} g(f(x)) = c$.
- Les quatre formes indéterminées : $\frac{0}{0}$, $\frac{\infty}{\infty}$, $0 \times \infty$, $+\infty - \infty$. Techniques : factoriser le terme dominant, factoriser par une racine, expression conjuguée, croissances comparées, taux d'accroissement.

**Comparaison.**
- Si $f \le g$ au voisinage de $a$ : $\lim f = +\infty \implies \lim g = +\infty$ ; $\lim g = -\infty \implies \lim f = -\infty$.
- Gendarmes : si $g \le f \le h$ et $\lim g = \lim h = \ell$, alors $\lim f = \ell$.
- Si $|f(x) - \ell| \le h(x)$ avec $\lim h = 0$, alors $\lim f = \ell$. En particulier $|f| \le g$ et $g \to 0$ donne $f \to 0$.

**Croissances comparées.**
- $\lim_{x \to +\infty} \frac{\ln x}{x} = 0$ ; pour $n \ge 1$, $\lim_{x \to +\infty} \frac{\ln x}{x^n} = 0$ ; $\lim_{x \to +\infty} \frac{\ln x}{\sqrt{x}} = 0$.
- $\lim_{x \to +\infty} \frac{e^x}{x} = +\infty$ ; pour $n \ge 1$, $\lim_{x \to +\infty} \frac{e^x}{x^n} = +\infty$ ; $\lim_{x \to -\infty} x^n e^x = 0$.
- $\lim_{x \to 0^+} x \ln x = 0$ ; $\lim_{x \to +\infty} \frac{x}{e^x} = 0$.

**Asymptotes.**
- Horizontale : $\lim_{x \to \pm\infty} f(x) = L \implies$ droite $y = L$.
- Verticale : $\lim_{x \to a} f(x) = \pm\infty$ (ou d'un seul côté) $\implies$ droite $x = a$.
- Oblique : $y = ax + b$ ($a \ne 0$) avec $\lim_{x \to \pm\infty} \bigl(f(x) - (ax + b)\bigr) = 0$. Méthode : $a = \lim_{x \to \pm\infty} \frac{f(x)}{x}$, puis $b = \lim_{x \to \pm\infty} \bigl(f(x) - ax\bigr)$.
- Position relative : signe de $f(x) - (ax + b)$ ou de $f(x) - L$.

**Continuité.**
- $f$ continue en $a \iff \lim_{x \to a} f(x) = f(a) \iff \lim_{x \to a^-} f(x) = \lim_{x \to a^+} f(x) = f(a)$.
- Continue sur $I$ : continue en tout point de $I$ (à droite en l'extrémité gauche, à gauche en l'extrémité droite si $I$ est fermé).
- Opérations : somme, produit, quotient (dénominateur non nul), composée, puissances de fonctions continues sont continues ; polynômes continus sur $\mathbb{R}$ ; fractions rationnelles continues hors des pôles ; $x \mapsto \sqrt{x}$ continue sur $[0, +\infty[$.
- Prolongement par continuité : si $f$ est définie sur $I \setminus \{a\}$ et $\lim_{x \to a} f(x) = \ell \in \mathbb{R}$, on pose $\tilde{f}(a) = \ell$.
- Partie entière : $\lfloor x \rfloor = n$ pour $x \in [n, n + 1[$ ; continue à droite en chaque entier $n$ ($\lim_{x \to n^+} \lfloor x \rfloor = n$), discontinue à gauche ($\lim_{x \to n^-} \lfloor x \rfloor = n - 1$) ; continue sur $\mathbb{R} \setminus \mathbb{Z}$.

**TVI et conséquences.**
- TVI : $f$ continue sur $[a, b]$, $k$ entre $f(a)$ et $f(b)$ $\implies$ il existe $c \in [a, b]$ tel que $f(c) = k$ (et $c \in \,]a, b[$ si $k$ est strictement entre les deux).
- Corollaire : $f$ continue sur $[a, b]$ et $f(a)f(b) \le 0$ $\implies$ il existe $c \in [a, b]$ tel que $f(c) = 0$ (dans $]a, b[$ si le produit est strictement négatif).
- Unicité : si de plus $f$ est strictement monotone sur $[a, b]$, la solution de $f(x) = k$ est unique.
- Bijection : $f$ continue et strictement monotone sur un intervalle $I$ $\implies$ pour tout $k \in f(I)$, l'équation $f(x) = k$ a une unique solution dans $I$ ; $f : I \to f(I)$ est bijective et $f^{-1}$ est continue et strictement monotone de même sens.
- Image de $[a, b]$ par $f$ continue strictement croissante : $[f(a), f(b)]$ ; strictement décroissante : $[f(b), f(a)]$. Image d'un intervalle par une fonction continue : un intervalle.
- Racines $n$-ièmes : pour $n \ge 1$, $x \mapsto x^n$ est une bijection strictement croissante et continue de $[0, +\infty[$ sur $[0, +\infty[$ ; sa réciproque $x \mapsto \sqrt[n]{x}$ est continue. Pour $n$ impair, bijection de $\mathbb{R}$ sur $\mathbb{R}$.
- Dichotomie : si $f$ continue sur $[a, b]$ et $f(a)f(b) < 0$, on divise $[a, b]$ en deux à chaque étape en gardant le sous-intervalle où $f$ change de signe ; après $n$ étapes, l'intervalle a pour longueur $\frac{b - a}{2^n}$ et encadre une racine $\alpha$ ; le milieu $m_n$ vérifie $|\alpha - m_n| \le \frac{b - a}{2^{n+1}}$.
- Point fixe (approfondissement) : si $f : [a, b] \to [a, b]$ est continue, $f$ admet un point fixe ; s'il existe $k \in [0, 1[$ avec $|f(x) - f(y)| \le k|x - y|$, le point fixe est unique et la suite $u_{n+1} = f(u_n)$ converge vers lui avec $|u_n - c| \le k^n |u_0 - c|$.

**À ne jamais écrire.**
- $\lim_{x \to 0} \frac{1}{x} = +\infty$ (faux : pas de limite en $0$).
- $\frac{\infty}{\infty} = 1$, $0 \times \infty = 0$, $+\infty - \infty = 0$.
- « $f(a)f(b) < 0 \iff$ l'équation a une solution » (seule l'implication de gauche à droite est vraie, sous hypothèse de continuité).
- « La limite en $a$ vaut $f(a)$ » sans avoir vérifié que $f$ est définie et continue en $a$.`,
      },
    ],
    methods: [
      {
        title: "Calculer une limite en l'infini d'une fraction rationnelle",
        body: r`1. Repérer le type de limite : si le numérateur et le dénominateur tendent tous deux vers l'infini, on est en présence de la forme indéterminée $\frac{\infty}{\infty}$.
2. Factoriser le numérateur et le dénominateur par leur terme de plus haut degré (par exemple $x^2$ ou $x^3$).
3. Simplifier par la puissance commune $x^k$ : c'est licite car $x \ne 0$ au voisinage de l'infini.
4. Faire tendre $x$ vers $+\infty$ ou $-\infty$ en utilisant $\lim_{x \to \pm\infty} \frac{1}{x^j} = 0$ pour $j \ge 1$, puis conclure par quotient de limites déterminées.
5. Contrôle : si le degré du numérateur est inférieur à celui du dénominateur, la limite est $0$ ; s'ils sont égaux, c'est le quotient des coefficients dominants ; si le numérateur est de degré supérieur, la limite est infinie (signe à préciser).

**Exemple.** Calculer $\lim_{x \to +\infty} \frac{5x^3 - 2x^2 + 1}{2x^3 + x}$.
Pour $x \ne 0$,
$$\frac{5x^3 - 2x^2 + 1}{2x^3 + x} = \frac{x^3\left(5 - \frac{2}{x} + \frac{1}{x^3}\right)}{x^3\left(2 + \frac{1}{x^2}\right)} = \frac{5 - \frac{2}{x} + \frac{1}{x^3}}{2 + \frac{1}{x^2}}.$$
Quand $x \to +\infty$, $\frac{2}{x} \to 0$, $\frac{1}{x^3} \to 0$ et $\frac{1}{x^2} \to 0$, donc le numérateur tend vers $5$ et le dénominateur vers $2 \ne 0$. Par quotient, la limite vaut $\frac{5}{2}$. Le même calcul montre que $\lim_{x \to -\infty} \frac{5x^3 - 2x^2 + 1}{2x^3 + x} = \frac{5}{2}$ (les degrés sont égaux).`,
      },
      {
        title: "Lever une indétermination 0/0",
        body: r`1. Vérifier que le numérateur et le dénominateur tendent tous deux vers $0$ en $a$ : sinon, il n'y a pas de forme indéterminée.
2. Si ce sont des polynômes, factoriser par $(x - a)$ : dire que $P(a) = 0$ revient à dire que $P(x)$ est divisible par $(x - a)$ au lycée, on repère la factorisation $(x - a)(x - b)$ ou on identifie les coefficients.
3. Si une racine carrée est en cause, multiplier le numérateur et le dénominateur par l'expression conjuguée.
4. Simplifier par le facteur qui s'annule. Cette division est légitime parce que, dans la définition de la limite, $x \ne a$.
5. Remplacer $x$ par $a$ dans l'expression simplifiée et conclure.

**Exemple.** Calculer $\lim_{x \to 2} \frac{x^2 - 3x + 2}{x - 2}$ et $\lim_{x \to 0} \frac{\sqrt{x + 1} - 1}{x}$.
- En $2$, le numérateur vaut $4 - 6 + 2 = 0$ et le dénominateur vaut $0$. On factorise $x^2 - 3x + 2 = (x - 1)(x - 2)$. Pour $x \ne 2$,
$$\frac{x^2 - 3x + 2}{x - 2} = \frac{(x - 1)(x - 2)}{x - 2} = x - 1.$$
La limite en $2$ vaut donc $2 - 1 = 1$.
- En $0$, $\sqrt{0 + 1} - 1 = 0$ et le dénominateur vaut $0$. Pour $x \ne 0$ (et $x > -1$),
$$\frac{\sqrt{x + 1} - 1}{x} = \frac{\left(\sqrt{x + 1} - 1\right)\left(\sqrt{x + 1} + 1\right)}{x\left(\sqrt{x + 1} + 1\right)} = \frac{x + 1 - 1}{x\left(\sqrt{x + 1} + 1\right)} = \frac{1}{\sqrt{x + 1} + 1}.$$
La limite en $0$ vaut donc $\frac{1}{\sqrt{1} + 1} = \frac{1}{2}$.`,
      },
      {
        title: "Lever une indétermination ∞ − ∞ avec une racine",
        body: r`1. Identifier la forme $+\infty - \infty$ : une racine carrée d'un polynôme moins une fonction affine ou une autre racine.
2. Multiplier et diviser par l'expression conjuguée, par exemple $\sqrt{A} + x$ pour $\sqrt{A} - x$.
3. Utiliser $\left(\sqrt{A}\right)^2 - x^2 = A - x^2$ : les termes dominants s'annulent et le degré du numérateur baisse.
4. Factoriser le dénominateur par le terme dominant. Si le numérateur a été obtenu avec $x \to +\infty$ (ou $x \to -\infty$), utiliser $\sqrt{x^2} = |x|$.
5. Simplifier, puis conclure avec les limites de référence.

**Exemple.** Calculer $\lim_{x \to +\infty} \left(\sqrt{x^2 + 3x + 1} - x\right)$.
Les deux termes tendent vers $+\infty$. Pour $x > 0$,
$$\sqrt{x^2 + 3x + 1} - x = \frac{\left(\sqrt{x^2 + 3x + 1} - x\right)\left(\sqrt{x^2 + 3x + 1} + x\right)}{\sqrt{x^2 + 3x + 1} + x} = \frac{x^2 + 3x + 1 - x^2}{\sqrt{x^2 + 3x + 1} + x} = \frac{3x + 1}{\sqrt{x^2 + 3x + 1} + x}.$$
Comme $x > 0$, $\sqrt{x^2 + 3x + 1} = x\sqrt{1 + \frac{3}{x} + \frac{1}{x^2}}$, d'où
$$\frac{3x + 1}{\sqrt{x^2 + 3x + 1} + x} = \frac{x\left(3 + \frac{1}{x}\right)}{x\left(\sqrt{1 + \frac{3}{x} + \frac{1}{x^2}} + 1\right)} = \frac{3 + \frac{1}{x}}{\sqrt{1 + \frac{3}{x} + \frac{1}{x^2}} + 1}.$$
Quand $x \to +\infty$, cette expression tend vers $\frac{3}{\sqrt{1} + 1} = \frac{3}{2}$.

*Variante en $-\infty$.* Pour $\lim_{x \to -\infty} \left(\sqrt{x^2 + x} + x\right)$, on multiplie par le conjugué :
$$\sqrt{x^2 + x} + x = \frac{x^2 + x - x^2}{\sqrt{x^2 + x} - x} = \frac{x}{\sqrt{x^2 + x} - x}.$$
Pour $x < 0$, $\sqrt{x^2 + x} = -x\sqrt{1 + \frac{1}{x}}$, donc le dénominateur vaut $-x\left(\sqrt{1 + \frac{1}{x}} + 1\right)$ et le quotient vaut $\frac{-1}{\sqrt{1 + \frac{1}{x}} + 1} \to -\frac{1}{2}$ quand $x \to -\infty$.`,
      },
      {
        title: "Déterminer les asymptotes d'une courbe",
        body: r`1. Déterminer le domaine de définition et calculer les limites aux bornes finies du domaine : toute limite infinie en $a$ donne l'asymptote verticale $x = a$ (préciser le côté).
2. Calculer les limites en $+\infty$ et en $-\infty$ : si la limite est un réel $L$, la droite $y = L$ est asymptote horizontale.
3. Si $f(x)$ tend vers $\pm\infty$ en $+\infty$ (ou $-\infty$), calculer $a = \lim_{x \to +\infty} \frac{f(x)}{x}$.
4. Si $a$ est un réel, calculer $b = \lim_{x \to +\infty} \bigl(f(x) - ax\bigr)$. Si $b$ est un réel : pour $a = 0$, asymptote horizontale $y = b$ ; pour $a \ne 0$, asymptote oblique $y = ax + b$.
5. Préciser la position relative de la courbe par rapport à l'asymptote : étudier le signe de $f(x) - (ax + b)$.

**Exemple.** Soit $f(x) = \frac{2x^2 + 1}{x - 1}$, définie sur $\mathbb{R} \setminus \{1\}$.
- En $1$ : le numérateur tend vers $3 > 0$, le dénominateur s'annule. Pour $x \to 1^+$, $x - 1 > 0$ et $f(x) \to +\infty$ ; pour $x \to 1^-$, $x - 1 < 0$ et $f(x) \to -\infty$. La droite $x = 1$ est asymptote verticale.
- En $+\infty$ : $f(x) \to +\infty$ (quotient des termes dominants $\frac{2x^2}{x} = 2x$). Il n'y a pas d'asymptote horizontale. Calculons $a = \lim_{x \to +\infty} \frac{f(x)}{x} = \lim_{x \to +\infty} \frac{2x^2 + 1}{x^2 - x} = 2$. Puis
$$f(x) - 2x = \frac{2x^2 + 1 - 2x(x - 1)}{x - 1} = \frac{2x + 1}{x - 1}$$
qui tend vers $2$ quand $x \to +\infty$ (quotient des coefficients dominants).
Donc $y = 2x + 2$ est asymptote oblique en $+\infty$. Le même calcul en $-\infty$ donne $a = 2$ et $b = 2$ : la même droite est asymptote en $-\infty$.
- Position relative : on vérifie que $f(x) - (2x + 2) = \frac{2x^2 + 1 - (2x + 2)(x - 1)}{x - 1} = \frac{3}{x - 1}$. Pour $x > 1$, la courbe est au-dessus de l'asymptote ; pour $x < 1$, elle est en dessous.`,
      },
      {
        title: "Étudier la continuité et prolonger par continuité",
        body: r`1. Déterminer le domaine de définition et repérer les points où la continuité n'est pas automatique : bornes du domaine, valeurs interdites, points de raccord d'une fonction définie par morceaux.
2. Sur chaque intervalle ouvert contenu dans le domaine, justifier la continuité par les théorèmes de stabilité : polynômes, fractions rationnelles dont le dénominateur ne s'annule pas, composées de fonctions continues, racine carrée d'une fonction continue strictement positive.
3. En un point suspect $a$, calculer la limite à gauche et la limite à droite (ou la limite globale si $f$ est définie de part et d'autre) et comparer à $f(a)$ lorsqu'elle existe. Conclure : continue si les limites latérales existent et valent $f(a)$ ; discontinue sinon.
4. Si $f$ n'est pas définie en $a$ mais que $\lim_{x \to a} f(x) = \ell$ est un réel fini, le prolongement par continuité est la fonction $\tilde{f}$ égale à $f$ sur le domaine et à $\ell$ en $a$. Si la limite est infinie ou n'existe pas, aucun prolongement par continuité n'est possible.
5. Ne pas oublier les extrémités du domaine : en une borne $a$, on parle de continuité à droite ou à gauche, ce qui suffit pour un prolongement sur un intervalle fermé.

**Exemple.** Soit $g$ la fonction définie par $g(x) = \frac{\sqrt{2x + 9} - 3}{x}$. Son domaine est $[-\frac{9}{2}, 0[ \cup ]0, +\infty[$.
- Sur $]-\frac{9}{2}, 0[$ et sur $]0, +\infty[$, le numérateur est une composée de fonctions continues et le dénominateur ne s'annule pas : $g$ est continue.
- En $0$, numérateur et dénominateur tendent vers $0$. Pour $x \ne 0$ avec $2x + 9 \ge 0$,
$$g(x) = \frac{\left(\sqrt{2x + 9} - 3\right)\left(\sqrt{2x + 9} + 3\right)}{x\left(\sqrt{2x + 9} + 3\right)} = \frac{2x + 9 - 9}{x\left(\sqrt{2x + 9} + 3\right)} = \frac{2}{\sqrt{2x + 9} + 3},$$
donc $\lim_{x \to 0} g(x) = \frac{2}{\sqrt{9} + 3} = \frac{1}{3}$. Comme $g$ n'est pas définie en $0$, on la prolonge par continuité en posant $\tilde{g}(0) = \frac{1}{3}$.
- En $-\frac{9}{2}$, $g$ est définie et $\lim_{x \to -\frac{9}{2}^+} g(x) = \frac{0 - 3}{-\frac{9}{2}} = \frac{2}{3} = g\left(-\frac{9}{2}\right)$ : $g$ est continue à droite en $-\frac{9}{2}$. Finalement, $\tilde{g}$ est continue sur $[-\frac{9}{2}, +\infty[$.
- Contre-exemple : pour $h(x) = \frac{|x|}{x}$, on a $\lim_{x \to 0^+} h(x) = 1$ et $\lim_{x \to 0^-} h(x) = -1$ ; la limite n'existe pas en $0$, donc $h$ n'admet aucun prolongement par continuité en $0$.`,
      },
      {
        title: "Appliquer le TVI pour prouver l'existence et l'unicité d'une solution",
        body: r`1. Se ramener à une équation $f(x) = k$ (ou $f(x) = 0$) avec $f$ définie sur un segment $[a, b]$, et justifier précisément la continuité de $f$ sur $[a, b]$.
2. Calculer $f(a)$ et $f(b)$, puis vérifier que $k$ est compris entre ces deux valeurs (ou que $f(a)f(b) \le 0$). Le TVI donne alors l'existence d'au moins une solution dans $[a, b]$.
3. Pour l'unicité, démontrer que $f$ est strictement monotone sur $[a, b]$ : revenir à la définition en montrant que $f(v) - f(u)$ a un signe constant pour $u < v$ (ou utiliser le signe de la dérivée si elle est connue).
4. Conclure par une phrase complète : « l'équation admet une unique solution $\alpha$ dans $[a, b]$ », puis éventuellement encadrer $\alpha$ par quelques valeurs successives.

**Exemple.** Montrer que l'équation $x^3 + 2x = 4$ admet une unique solution dans $[1, 2]$, puis l'encadrer à $10^{-2}$ près.
Posons $f(x) = x^3 + 2x - 4$. La fonction $f$ est un polynôme, donc continue sur $\mathbb{R}$, en particulier sur $[1, 2]$. On a $f(1) = 1 + 2 - 4 = -1 < 0$ et $f(2) = 8 + 4 - 4 = 8 > 0$. Comme $0$ est compris entre $f(1)$ et $f(2)$, le TVI donne une solution $\alpha \in \,]1, 2[$.
Montrons que $f$ est strictement croissante sur $\mathbb{R}$. Soit $u < v$ deux réels. Alors
$$f(v) - f(u) = (v^3 - u^3) + 2(v - u) = (v - u)(v^2 + uv + u^2 + 2).$$
Or $v^2 + uv + u^2 = \frac{1}{2}\left((u + v)^2 + u^2 + v^2\right) \ge 0$, donc $v^2 + uv + u^2 + 2 \ge 2 > 0$. Comme $v - u > 0$, on obtient $f(v) - f(u) > 0$ : $f$ est strictement croissante sur $\mathbb{R}$, donc strictement monotone sur $[1, 2]$. La solution $\alpha$ est donc unique dans $[1, 2]$.
Encadrement : $f(1{,}1) = 1{,}331 + 2{,}2 - 4 = -0{,}469 < 0$ et $f(1{,}2) = 1{,}728 + 2{,}4 - 4 = 0{,}128 > 0$, donc $\alpha \in \,]1{,}1\,;\,1{,}2[$. Plus finement, $f(1{,}17) = 1{,}601613 + 2{,}34 - 4 = -0{,}058387 < 0$ et $f(1{,}18) = 1{,}643032 + 2{,}36 - 4 = 0{,}003032 > 0$, donc $\alpha \in \,]1{,}17\,;\,1{,}18[$ : on a un encadrement à $10^{-2}$ près.`,
      },
      {
        title: "Utiliser le théorème de la bijection pour étudier une équation",
        body: r`1. Préciser l'intervalle $I$ sur lequel on travaille (souvent donné par l'énoncé, ou choisi pour que la fonction y soit monotone).
2. Justifier la continuité de $f$ sur $I$ et démontrer sa stricte monotonie sur $I$ (souvent par le calcul de $f(v) - f(u)$ pour $u < v$, ou par le signe de $f'$ si la dérivation est disponible).
3. Déterminer l'image $f(I)$ : pour un segment $[a, b]$, c'est $[f(a), f(b)]$ ou $[f(b), f(a)]$ selon le sens de variation ; pour un intervalle ouvert, calculer les limites aux bornes (théorème de la limite monotone).
4. Conclure : pour tout $k \in f(I)$, l'équation $f(x) = k$ admet une unique solution dans $I$ ; pour $k \notin f(I)$, elle n'en admet aucune. Si la forme de $f$ le permet, résoudre l'équation et vérifier que la solution trouvée appartient bien à $I$, puis donner éventuellement la fonction réciproque.

**Exemple.** Soit $f(x) = \frac{2x + 1}{x + 1}$ sur $I = \,]-1, +\infty[$. Étudions l'équation $f(x) = k$.
- $f$ est une fraction rationnelle dont le dénominateur $x + 1$ ne s'annule pas sur $]-1, +\infty[$ ; elle est donc continue sur $I$.
- Soit $-1 < u < v$. Alors
$$f(v) - f(u) = \frac{(2v + 1)(u + 1) - (2u + 1)(v + 1)}{(u + 1)(v + 1)} = \frac{v - u}{(u + 1)(v + 1)} > 0,$$
car $v - u > 0$, $u + 1 > 0$ et $v + 1 > 0$. Donc $f$ est strictement croissante sur $I$.
- Limites aux bornes : quand $x \to -1^+$, le numérateur tend vers $-1$ et le dénominateur vers $0^+$, donc $f(x) \to -\infty$. Quand $x \to +\infty$, $f(x) = \frac{2 + \frac{1}{x}}{1 + \frac{1}{x}} \to 2$. D'après le théorème de la bijection (ou la conséquence sur l'image d'un intervalle), $f(I) = \,]-\infty, 2[$.
- Conclusion : pour tout réel $k < 2$, l'équation $f(x) = k$ admet une unique solution dans $]-1, +\infty[$, et pour $k \ge 2$, elle n'en admet aucune. En résolvant algébriquement, pour $k < 2$ :
$$f(x) = k \iff 2x + 1 = k(x + 1) \iff x(2 - k) = k - 1 \iff x = \frac{k - 1}{2 - k}.$$
On vérifie que $x + 1 = \frac{1}{2 - k} > 0$, donc la solution est bien dans $]-1, +\infty[$. La fonction réciproque est $f^{-1}(y) = \frac{y - 1}{2 - y}$ sur $]-\infty, 2[$.`,
      },
    ],
  },
};
