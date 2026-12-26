import type { CoursePack } from "./types";

const r = String.raw;

/**
 * Cours complet — Terminale spécialité, nouveau programme (rentrée 2027).
 * Chapitres : fonction exponentielle, calcul intégral.
 * Niveau grands lycées (LLG / Henri-IV), rédaction originale.
 */
export const coursTerminale3: Record<string, CoursePack> = {
  "tle-exponentielle": {
    objectives: [
      "Reconnaître la fonction exponentielle comme l'unique fonction dérivable telle que $f' = f$ et $f(0) = 1$",
      "Utiliser les propriétés algébriques de $\\exp$ pour transformer et simplifier une expression",
      "Dériver une fonction de la forme $e^{u}$ et déterminer une primitive de $u'e^{u}$",
      "Étudier les variations, le signe et les limites d'une fonction faisant intervenir $e^x$",
      "Lever une indétermination à l'aide des croissances comparées et du taux d'accroissement",
      "Résoudre une équation ou une inéquation exponentielle, y compris par changement de variable $X = e^x$",
      "Modéliser une évolution exponentielle (suite géométrique, population, désintégration) et résoudre un problème de seuil ou de doublement",
    ],
    sections: [
      {
        title: "Introduction : la fonction dont la dérivée est elle-même",
        body: r`La fonction exponentielle est la première fonction que l'on étudie **par une propriété de croissance** et non par une formule de calcul : c'est la fonction dont la dérivée est égale à elle-même. Plus elle est grande, plus elle croît vite. Ce principe explique pourquoi elle gouverne les phénomènes où la vitesse de croissance est proportionnelle à la grandeur mesurée : populations, intérêts composés, désintégration radioactive.

Les grands lycées (Louis-le-Grand, Henri-IV) attendent trois compétences : la **maîtrise immédiate des propriétés algébriques**, l'**étude complète d'une fonction avec exp** (dérivée de $e^u$, variations, limites) et la **rigueur des limites** (croissances comparées, taux d'accroissement justifiés).

**Prérequis de Première** : dérivation et fonction composée, suites géométriques, fonction logarithme.

**À la fin du chapitre** : simplifier, dériver, primitiver $u'e^u$, étudier, comparer les croissances, résoudre équations et inéquations, modéliser.`,
      },
      {
        title: "1. Définition de la fonction exponentielle",
        body: r`**Théorème (admis pour l'existence).** Il existe une unique fonction $f$, définie et dérivable sur $\mathbb{R}$, telle que
$$f' = f \qquad \text{et} \qquad f(0) = 1.$$
Cette fonction est appelée **fonction exponentielle** et se note $\exp$. On pose $\mathrm{e} = \exp(1) \approx 2{,}718$.

**Démonstration de l'unicité.** Soient $f$ et $g$ deux fonctions dérivables sur $\mathbb{R}$ vérifiant $f' = f$, $g' = g$, $f(0) = g(0) = 1$. Posons $\varphi(x) = f(x)\,g(-x)$. Alors $\varphi$ est dérivable et
$$\varphi'(x) = f'(x)g(-x) - f(x)g'(-x) = f(x)g(-x) - f(x)g(-x) = 0.$$
Donc $\varphi$ est constante sur $\mathbb{R}$. Or $\varphi(0) = f(0)g(0) = 1$, d'où $f(x)g(-x) = 1$ pour tout $x$. En prenant $x = 0$ il vient $f(0)^2 = 1$ et plus généralement, en appliquant ce résultat à $g$ : $g(x)g(-x) = 1$, donc $g(x) \ne 0$ pour tout $x$, et
$$f(x) = \frac{1}{g(-x)} = \frac{g(x)g(-x)}{g(-x)} = g(x).$$
Ainsi $f = g$ : la fonction est unique.

**Notation.** Comme $f(x)f(-x) = 1$, on note $\mathrm{e}^x$ l'image de $x$ par $\exp$ : c'est la **notation puissance**. On a $\mathrm{e}^0 = 1$, $\mathrm{e}^1 = \mathrm{e}$, $\mathrm{e}^{-1} = \frac{1}{\mathrm{e}}$, et $\mathrm{e}^{1/2} = \sqrt{\mathrm{e}}$ (car $(\mathrm{e}^{1/2})^2 = \mathrm{e}$ et $\mathrm{e}^{1/2} > 0$).

**Interprétation.** La tangente à la courbe au point d'abscisse $0$ a pour équation $y = f(0) + f'(0)x = 1 + x$. La fonction satisfait $f(x+h) \approx f(x) + h f(x) = f(x)(1+h)$ pour $h$ petit : la valeur croît proportionnellement à elle-même.`,
      },
      {
        title: "2. Propriétés algébriques",
        body: r`**Théorème.** Pour tous réels $a$ et $b$ :
$$\exp(a+b) = \exp(a)\exp(b), \qquad \exp(-a) = \frac{1}{\exp(a)}, \qquad \exp(a-b) = \frac{\exp(a)}{\exp(b)}.$$

**Démonstration.** Fixons $b \in \mathbb{R}$ et posons $\varphi(x) = \exp(x+b)\exp(-x)$. Alors
$$\varphi'(x) = \exp(x+b)\exp(-x) - \exp(x+b)\exp(-x) = 0,$$
donc $\varphi$ est constante, égale à $\varphi(0) = \exp(b)$. Ainsi $\exp(x+b)\exp(-x) = \exp(b)$ pour tous $x, b$. En prenant $b = 0$ : $\exp(x)\exp(-x) = 1$, d'où $\exp(-x) = \frac{1}{\exp(x)}$. En remplaçant $\exp(-x)$ par sa valeur :
$$\exp(x+b) = \exp(x)\exp(b),$$
puis $\exp(a-b) = \exp(a)\exp(-b) = \frac{\exp(a)}{\exp(b)}$.

**Conséquences.** Avec la notation puissance, pour $a, b \in \mathbb{R}$ et $n \in \mathbb{Z}$ :
$$\mathrm{e}^{a+b} = \mathrm{e}^a\,\mathrm{e}^b, \qquad \mathrm{e}^{-a} = \frac{1}{\mathrm{e}^a}, \qquad \frac{\mathrm{e}^a}{\mathrm{e}^b} = \mathrm{e}^{a-b}, \qquad (\mathrm{e}^a)^n = \mathrm{e}^{na}, \qquad \mathrm{e}^a\,\mathrm{e}^{-a} = 1.$$
Comme $\mathrm{e}^a \ne 0$, la fonction exponentielle **ne s'annule jamais** et garde un signe constant ; or $\mathrm{e}^0 = 1 > 0$, donc $\mathrm{e}^x > 0$ pour tout réel $x$.

**Exemples.** $\mathrm{e}^{2x}\,\mathrm{e}^{-x} = \mathrm{e}^{x}$ ; $\frac{\mathrm{e}^{3x+1}}{\mathrm{e}^{x}} = \mathrm{e}^{2x+1}$ ; $\mathrm{e}^{x+3}\,\mathrm{e}^{1-x} = \mathrm{e}^4$ ; $(\mathrm{e}^{x})^2 = \mathrm{e}^{2x}$ ; $\mathrm{e}^{-x} = \frac{1}{\mathrm{e}^x}$.

> **Erreur classique.** $\mathrm{e}^a\,\mathrm{e}^b = \mathrm{e}^{a+b}$ et non $\mathrm{e}^{ab}$ ; $\mathrm{e}^{a+b} \ne \mathrm{e}^a + \mathrm{e}^b$ ; $\mathrm{e}^{2x} \ne 2\mathrm{e}^x$. La règle des puissances est celle de l'addition des exposants.`,
      },
      {
        title: "3. Étude de la fonction exponentielle",
        body: r`**Dérivée et sens de variation.** Par définition, $\exp'(x) = \exp(x) > 0$ pour tout $x \in \mathbb{R}$. La fonction exponentielle est donc **strictement croissante** sur $\mathbb{R}$ :
$$\mathrm{e}^a = \mathrm{e}^b \iff a = b, \qquad \mathrm{e}^a < \mathrm{e}^b \iff a < b.$$

**Limites.** D'abord, pour tout réel $x$, $\mathrm{e}^x \ge 1 + x$. En effet, posons $h(x) = \mathrm{e}^x - 1 - x$ : $h'(x) = \mathrm{e}^x - 1$ est négatif sur $]-\infty, 0[$ et positif sur $]0, +\infty[$, donc $h$ atteint son minimum en $0$, avec $h(0) = 0$. Ainsi $h(x) \ge 0$.

- En $+\infty$ : pour $x \ge 0$, $\mathrm{e}^x \ge 1 + x$, donc $\lim_{x \to +\infty} \mathrm{e}^x = +\infty$.
- En $-\infty$ : posons $t = -x$, qui tend vers $+\infty$. Alors $\mathrm{e}^x = \mathrm{e}^{-t} = \frac{1}{\mathrm{e}^t}$. Or $\mathrm{e}^t \ge 1 + t$ donc $\mathrm{e}^t \to +\infty$ et
$$\lim_{x \to -\infty} \mathrm{e}^x = 0.$$
La droite $y = 0$ (axe des abscisses) est donc **asymptote horizontale** à la courbe en $-\infty$.

**Convexité.** $\exp$ est dérivable et $\exp''(x) = \exp(x) > 0$ : la fonction est **convexe** et sa courbe est située au-dessus de chacune de ses tangentes. La tangente au point d'abscisse $0$ est $y = 1 + x$, ce qui redonne $\mathrm{e}^x \ge 1 + x$, avec égalité seulement en $x = 0$.

**Tableau de variations.**
- $x$ : $-\infty$ ; $0$ ; $+\infty$.
- $\exp'(x) = \mathrm{e}^x$ : positif partout.
- $\exp(x)$ : $0$ (limite) ; $1$ ; $+\infty$.

**Exemple.** Comparaison : $\mathrm{e}^{0{,}1} > 1 + 0{,}1 = 1{,}1$, l'inégalité étant stricte car $0{,}1 \ne 0$.

> **Remarque.** En $+\infty$, la droite $y = x$ n'est pas asymptote à la courbe : $\mathrm{e}^x$ croît bien plus vite (voir section 4).`,
      },
      {
        title: "4. Croissances comparées et limites de référence",
        body: r`**Théorème (croissances comparées).** Pour tout entier $n \ge 1$ :
$$\lim_{x \to +\infty} \frac{\mathrm{e}^x}{x^n} = +\infty, \qquad \lim_{x \to +\infty} \frac{x^n}{\mathrm{e}^x} = 0, \qquad \lim_{x \to -\infty} x^n \mathrm{e}^x = 0.$$

**Démonstration.** Soit $n \ge 1$ et $x > 0$. Comme $\mathrm{e}^u \ge 1 + u$ pour tout $u$, en choisissant $u = \frac{x}{n+1} > 0$ :
$$\mathrm{e}^{\frac{x}{n+1}} \ge 1 + \frac{x}{n+1} \ge \frac{x}{n+1}.$$
En élevant à la puissance $n+1$ : $\mathrm{e}^x \ge \frac{x^{n+1}}{(n+1)^{n+1}}$. On en déduit
$$\frac{\mathrm{e}^x}{x^n} \ge \frac{x}{(n+1)^{n+1}} \xrightarrow[x \to +\infty]{} +\infty.$$
Donc $\frac{x^n}{\mathrm{e}^x} = \frac{1}{\mathrm{e}^x/x^n} \to 0$.

Enfin, si $x \to -\infty$, posons $t = -x \to +\infty$. Alors $|x^n \mathrm{e}^x| = t^n \mathrm{e}^{-t} = \frac{t^n}{\mathrm{e}^t} \le \frac{(n+1)^{n+1}}{t} \to 0$ d'après ce qui précède. Donc $x^n \mathrm{e}^x \to 0$.

**Limite du taux d'accroissement en $0$.** La fonction $\exp$ est dérivable en $0$ avec $\exp'(0) = \exp(0) = 1$, donc
$$\lim_{x \to 0} \frac{\mathrm{e}^x - 1}{x} = \lim_{x \to 0} \frac{\mathrm{e}^x - \mathrm{e}^0}{x - 0} = 1.$$
C'est la limite de référence à reconnaître sous une forme déguisée : $\frac{\mathrm{e}^{2x} - 1}{x} = 2 \times \frac{\mathrm{e}^{2x} - 1}{2x} \to 2$.

**Exemples résolus.**
- $\lim_{x \to +\infty} \frac{\mathrm{e}^x + x}{\mathrm{e}^x - x}$ : factorisons par $\mathrm{e}^x$ : $\frac{1 + x\mathrm{e}^{-x}}{1 - x\mathrm{e}^{-x}}$. Or $x\mathrm{e}^{-x} \to 0$ (avec $n = 1$), donc la limite vaut $\frac{1}{1} = 1$.
- $\lim_{x \to +\infty} (x - \mathrm{e}^x)$ : $x - \mathrm{e}^x = \mathrm{e}^x\left(\frac{x}{\mathrm{e}^x} - 1\right)$ ; le premier facteur tend vers $+\infty$, le second vers $-1$, donc la limite est $-\infty$.
- $\lim_{x \to +\infty} \frac{\mathrm{e}^{2x}}{x^3}$ : posons $X = 2x \to +\infty$, alors $\frac{\mathrm{e}^{2x}}{x^3} = 8\cdot\frac{\mathrm{e}^{X}}{X^3} \to +\infty$ d'après le théorème.

> **Méthode.** Face à une indétermination mettant en jeu $\mathrm{e}^x$, **factoriser par le terme dominant** $\mathrm{e}^x$ (en $+\infty$) ou poser $t = -x$ (en $-\infty$), puis appliquer les croissances comparées.`,
      },
      {
        title: "5. Dérivée de $\\mathrm{e}^u$ et primitive de $u'e^u$",
        body: r`**Théorème.** Si $u$ est dérivable sur un intervalle $I$, alors la fonction $x \mapsto \mathrm{e}^{u(x)}$ est dérivable sur $I$ et
$$(\mathrm{e}^u)' = u'\,\mathrm{e}^u.$$

**Démonstration (idée).** Pour $h \ne 0$ tel que $x+h \in I$,
$$\frac{\mathrm{e}^{u(x+h)} - \mathrm{e}^{u(x)}}{h} = \frac{\mathrm{e}^{u(x+h)} - \mathrm{e}^{u(x)}}{u(x+h) - u(x)} \cdot \frac{u(x+h) - u(x)}{h}.$$
Quand $h \to 0$, $\frac{u(x+h)-u(x)}{h} \to u'(x)$, et en posant $k = u(x+h) - u(x) \to 0$, le premier facteur $\frac{\mathrm{e}^{u(x)+k} - \mathrm{e}^{u(x)}}{k} = \mathrm{e}^{u(x)} \frac{\mathrm{e}^k - 1}{k} \to \mathrm{e}^{u(x)} \cdot 1$. D'où le résultat.

**Exemples.** $(\mathrm{e}^{2x})' = 2\mathrm{e}^{2x}$ ; $(\mathrm{e}^{-x})' = -\mathrm{e}^{-x}$ ; $(\mathrm{e}^{x^2})' = 2x\,\mathrm{e}^{x^2}$ ; $(\mathrm{e}^{ax+b})' = a\,\mathrm{e}^{ax+b}$ ; pour $x \ne 0$, $(\mathrm{e}^{1/x})' = -\frac{1}{x^2}\mathrm{e}^{1/x}$.

**Conséquence : primitives.** Toute fonction de la forme $u'\,\mathrm{e}^u$ a pour primitive $\mathrm{e}^u$ (à une constante près). Ainsi :
- une primitive de $2x\,\mathrm{e}^{x^2}$ sur $\mathbb{R}$ est $\mathrm{e}^{x^2}$ ;
- une primitive de $x\,\mathrm{e}^{x^2}$ sur $\mathbb{R}$ est $\frac{1}{2}\mathrm{e}^{x^2}$, car $x\,\mathrm{e}^{x^2} = \frac{1}{2}\,(2x)\,\mathrm{e}^{x^2}$ ;
- une primitive de $\mathrm{e}^{3x}$ est $\frac{1}{3}\mathrm{e}^{3x}$.

**Dérivée d'un produit ou d'un quotient.** Pour $f(x) = (x+1)\mathrm{e}^x$ :
$$f'(x) = (x+1)'\mathrm{e}^x + (x+1)(\mathrm{e}^x)' = \mathrm{e}^x + (x+1)\mathrm{e}^x = (x+2)\mathrm{e}^x.$$
Le facteur $\mathrm{e}^x$ se factorise toujours et reste strictement positif : **le signe de $f'$ ne dépend que du polynôme restant**.

> **Astuce.** Rencontrer $u'\,v + u\,v'$ avec $v = \mathrm{e}^u$ doit faire penser à la dérivée de $u\,\mathrm{e}^u$.`,
      },
      {
        title: "6. Équations et inéquations exponentielles",
        body: r`**Principe.** La stricte croissance de $\exp$ permet de « supprimer » l'exponentielle de part et d'autre :
$$\mathrm{e}^A = \mathrm{e}^B \iff A = B, \qquad \mathrm{e}^A < \mathrm{e}^B \iff A < B, \qquad \mathrm{e}^A \le \mathrm{e}^B \iff A \le B.$$
Et pour $B > 0$ : $\mathrm{e}^A \le B \iff A \le \ln B$. En revanche $\mathrm{e}^x = -2$ ou $\mathrm{e}^x = 0$ n'a **aucune solution**, car $\mathrm{e}^x > 0$ pour tout $x$.

**Changement de variable.** Pour une équation contenant $\mathrm{e}^{2x}$, $\mathrm{e}^{3x}$ et $\mathrm{e}^x$, on pose $X = \mathrm{e}^x$. Alors $\mathrm{e}^{2x} = X^2$, $\mathrm{e}^{3x} = X^3$, et l'équation devient algébrique ; on **garde seulement les racines $X > 0$**, puis on résout $\mathrm{e}^x = X \iff x = \ln X$.

**Exemple 1.** Résoudre $\mathrm{e}^{2x} - 3\mathrm{e}^x + 2 = 0$. En posant $X = \mathrm{e}^x > 0$ : $X^2 - 3X + 2 = 0$, de discriminant $1$, de racines $X = 1$ et $X = 2$. Les deux sont dans $]0, +\infty[$. Ainsi $\mathrm{e}^x = 1$ donne $x = 0$, et $\mathrm{e}^x = 2$ donne $x = \ln 2$. Donc $S = \{0\,;\,\ln 2\}$.

**Exemple 2.** Résoudre $\mathrm{e}^{2x} - \mathrm{e}^x - 2 < 0$. Avec $X = \mathrm{e}^x > 0$ : $X^2 - X - 2 = (X-2)(X+1) < 0$, ce qui équivaut à $-1 < X < 2$. Comme $X > 0$, il reste $0 < \mathrm{e}^x < 2$, soit $x < \ln 2$ (car $\exp$ croît). Donc $S = ]-\infty\,;\,\ln 2[$.

**Exemple 3.** Résoudre $\mathrm{e}^{2x} - \mathrm{e}^x + 1 > 0$. Le trinôme $X^2 - X + 1$ a pour discriminant $-3 < 0$ et pour coefficient dominant $1$ : il est strictement positif pour tout réel $X$. Donc l'inéquation est vraie pour tout $x$ : $S = \mathbb{R}$.

**Exemple 4.** Résoudre $\mathrm{e}^{x^2} = \mathrm{e}^{2x-1}$. Par stricte croissance : $x^2 = 2x - 1 \iff x^2 - 2x + 1 = 0 \iff (x-1)^2 = 0 \iff x = 1$. Ainsi $S = \{1\}$.

**Exemple 5.** Pour tout réel $x$, $\mathrm{e}^x + \mathrm{e}^{-x} \ge 2$. En effet, $\mathrm{e}^x + \mathrm{e}^{-x} - 2 = \left(\mathrm{e}^{x/2} - \mathrm{e}^{-x/2}\right)^2 \ge 0$. Il y a égalité si et seulement si $\mathrm{e}^{x/2} = \mathrm{e}^{-x/2}$, soit $x = 0$.

> **Réflexe.** Toujours chercher le domaine, imposer $X > 0$, puis vérifier que les solutions trouvées conviennent.`,
      },
      {
        title: "7. Suites géométriques, équations différentielles et modélisation",
        body: r`**Suites géométriques.** Si $q > 0$ et $u_0 \in \mathbb{R}$, alors pour tout $n \in \mathbb{N}$ :
$$u_n = u_0\,q^n = u_0\,\mathrm{e}^{n \ln q}.$$
- Si $q > 1$, $\ln q > 0$ et $u_n \to +\infty$ (si $u_0 > 0$) : croissance exponentielle.
- Si $0 < q < 1$, $\ln q < 0$ et $u_n \to 0$ : décroissance exponentielle.
- Une suite géométrique de raison $q > 0$ se lit donc comme une exponentielle de la variable entière $n$.

**Équation différentielle $y' = ay$ (aperçu, approfondi en section 11).** Pour $a \in \mathbb{R}$, les fonctions solutions de $y' = ay$ sur $\mathbb{R}$ sont les $x \mapsto C\,\mathrm{e}^{ax}$, $C \in \mathbb{R}$. La condition initiale $y(0) = y_0$ fixe la constante : $y(0) = C$, donc
$$y(x) = y_0\,\mathrm{e}^{ax}.$$

**Modélisation.** Une grandeur $y(t) > 0$ dont la vitesse de variation est proportionnelle à sa valeur suit $y(t) = y_0\,\mathrm{e}^{at}$.
- Si $a > 0$ : croissance ; le **temps de doublement** est la durée $T$ telle que $\mathrm{e}^{aT} = 2$, soit
$$T = \frac{\ln 2}{a}.$$
- Si $a = -\lambda < 0$ : décroissance ; la **demi-vie** est $T = \frac{\ln 2}{\lambda}$.

**Exemple (type exercice).** Une population est modélisée par $P(t) = 200\,\mathrm{e}^{0{,}05t}$ (en milliers d'individus, $t$ en années). Cherchons quand elle double, c'est-à-dire quand $P(t) = 400$ :
$$\mathrm{e}^{0{,}05t} = 2 \iff 0{,}05t = \ln 2 \iff t = \frac{\ln 2}{0{,}05} = 20\ln 2 \approx 13{,}86.$$
La population double donc au bout d'environ $14$ ans.

**Exemple.** La désintégration radioactive d'une masse $m_0$ suit $m(t) = m_0\,\mathrm{e}^{-\lambda t}$ avec $\lambda > 0$. La demi-vie $T$ vérifie $\mathrm{e}^{-\lambda T} = \frac{1}{2}$, donc $T = \frac{\ln 2}{\lambda}$. À $t = 2T$, il reste $m_0\,\mathrm{e}^{-2\lambda T} = m_0\left(\frac{1}{2}\right)^2 = \frac{m_0}{4}$.

> **Interprétation.** « Croissance exponentielle » signifie que la quantité est multipliée par un même facteur $\mathrm{e}^{aT}$ sur chaque intervalle de temps de longueur $T$ fixée.`,
      },
      {
        title: "8. Signe, étude complète et fonctions définies par exp",
        body: r`**Signe de $\mathrm{e}^x - a$.** Pour $a > 0$ : $\mathrm{e}^x - a > 0 \iff \mathrm{e}^x > \mathrm{e}^{\ln a} \iff x > \ln a$. Pour $a \le 0$, $\mathrm{e}^x - a > 0$ pour tout $x$. De même, $1 - \mathrm{e}^x$ est positif sur $]-\infty, 0]$ et négatif sur $[0, +\infty[$.

**Inégalité utile : $\mathrm{e}^x > x$ pour tout réel $x$.** En effet, posons $g(x) = \mathrm{e}^x - x$. Alors $g'(x) = \mathrm{e}^x - 1$, négatif sur $]-\infty, 0[$, positif sur $]0, +\infty[$. Donc $g$ atteint son minimum en $0$ : $g(x) \ge g(0) = 1 > 0$. Plus précisément $\mathrm{e}^x \ge 1 + x$, avec égalité seulement en $0$.

**Exemple d'étude complète.** Soit $f(x) = (x+1)\mathrm{e}^x$.
1. $f$ est dérivable sur $\mathbb{R}$ et $f'(x) = \mathrm{e}^x + (x+1)\mathrm{e}^x = (x+2)\mathrm{e}^x$.
2. Comme $\mathrm{e}^x > 0$, $f'(x)$ a le signe de $x+2$ : $f$ est décroissante sur $]-\infty, -2]$, croissante sur $[-2, +\infty[$.
3. Minimum : $f(-2) = (-1)\mathrm{e}^{-2} = -\mathrm{e}^{-2}$.
4. Limites : en $-\infty$, $(x+1)\mathrm{e}^x \to 0$ par croissances comparées (et $f(x) < 0$ pour $x < -1$) ; en $+\infty$, $(x+1)\mathrm{e}^x \to +\infty$.
5. Signe : $f(x) \ge 0 \iff x+1 \ge 0 \iff x \ge -1$.
L'axe des abscisses est asymptote en $-\infty$.

**Exemple : fonction en $\mathrm{e}^{-x^2}$.** Soit $h(x) = \mathrm{e}^{-x^2}$. Alors $h'(x) = -2x\,\mathrm{e}^{-x^2}$, du signe de $-x$ : $h$ croît sur $]-\infty, 0]$, décroît sur $[0, +\infty[$ ; maximum $h(0) = 1$. En $\pm\infty$, $h(x) = \frac{1}{\mathrm{e}^{x^2}} \to 0$ car $\mathrm{e}^{x^2} \to +\infty$ par croissances comparées (avec $x^2 \to +\infty$).

> **Piège.** Ne jamais écrire $\mathrm{e}^x \to 0$ quand $x \to +\infty$, ni $\mathrm{e}^x \to +\infty$ quand $x \to -\infty$ : les limites sont **opposées** selon le signe de l'infini.`,
      },
      {
        title: "Erreurs fréquentes et pièges",
        body: r`- **Confondre addition et multiplication des exposants.** $\mathrm{e}^a\,\mathrm{e}^b = \mathrm{e}^{a+b}$ ; écrire $\mathrm{e}^{ab}$ ou $\mathrm{e}^a + \mathrm{e}^b$ est faux.
- **Croire que $\mathrm{e}^x$ peut être négatif ou nul.** $\mathrm{e}^x > 0$ pour tout $x$ ; l'équation $\mathrm{e}^x = -1$ ou $\mathrm{e}^x = 0$ n'a aucune solution.
- **Oublier la contrainte $X > 0$** après le changement de variable $X = \mathrm{e}^x$. Une racine négative ou nulle du trinôme doit être écartée.
- **Appliquer $\ln$ à une quantité de signe inconnu.** Pour passer de $\mathrm{e}^A \le B$ à $A \le \ln B$, il faut savoir $B > 0$.
- **Se tromper dans la dérivée de $\mathrm{e}^u$.** On a $(\mathrm{e}^u)' = u'\mathrm{e}^u$ : oublier le facteur $u'$ (par exemple écrire $(\mathrm{e}^{x^2})' = \mathrm{e}^{x^2}$) est une faute classique.
- **Mal évaluer les limites.** En $-\infty$, $\mathrm{e}^x \to 0$ et $x\,\mathrm{e}^x \to 0$ ; en $+\infty$, $\mathrm{e}^x \to +\infty$ et $\mathrm{e}^x$ l'emporte sur toute puissance $x^n$.
- **Oublier la constante.** Les primitives de $u'\mathrm{e}^u$ sont $\mathrm{e}^u + C$ ; dans une intégrale définie, la constante disparaît, mais dans une question « déterminer une primitive » elle doit être écrite.
- **Confondre croissance et convexité.** $\exp$ est croissante (dérivée positive) et convexe (dérivée croissante) ; les deux se justifient séparément.
- **Écrire $\mathrm{e}^x = 0$ comme limite atteinte.** La limite $0$ en $-\infty$ n'est jamais atteinte : la courbe s'approche de l'axe sans le toucher.
- **Confondre $(\mathrm{e}^x)^2$ et $\mathrm{e}^{x^2}$.** $(\mathrm{e}^x)^2 = \mathrm{e}^{2x}$, tandis que $\mathrm{e}^{x^2}$ a pour dérivée $2x\,\mathrm{e}^{x^2}$.

> **Réflexe.** Avant de conclure une limite ou une résolution, vérifier : le sens de variation de $\exp$ a-t-il été utilisé dans le bon sens ? La quantité dont on parle est-elle bien strictement positive ?`,
      },
      {
        title: "Approfondissement — niveau grands lycées (LLG / Henry-IV)",
        kind: "approfondissement",
        body: r`Les compléments suivants dépassent le programme strict, mais ils sont classiques aux concours et dans les DS des grands lycées. Chaque énoncé est démontré ou accompagné d'une preuve détaillée.

**A. Une limite qui définit $\mathrm{e}$ : $\lim_{n \to +\infty}\left(1 + \frac{1}{n}\right)^n = \mathrm{e}$.** On utilise deux inégalités sur le logarithme, démontrées par étude de fonction : pour tout $t \ge 0$,
$$\ln(1+t) \le t, \qquad \ln(1+t) \ge t - \frac{t^2}{2}.$$
La première vient de $h(t) = t - \ln(1+t)$, de dérivée $\frac{t}{1+t} \ge 0$ ; la seconde de $k(t) = \ln(1+t) - t + \frac{t^2}{2}$, de dérivée $\frac{1}{1+t} - 1 + t = \frac{t^2}{1+t} \ge 0$, avec $h(0) = k(0) = 0$. En prenant $t = \frac{1}{n}$ et en multipliant par $n$ :
$$1 - \frac{1}{2n} \le n\ln\left(1 + \frac{1}{n}\right) \le 1.$$
En appliquant $\exp$, qui est croissante : $\mathrm{e}^{1 - \frac{1}{2n}} \le \left(1 + \frac{1}{n}\right)^n \le \mathrm{e}$. Comme $\mathrm{e}^{1 - \frac{1}{2n}} \to \mathrm{e}$, le théorème d'encadrement donne la limite annoncée.

**B. Limites de référence et développements limités (admis).** On sait que $\lim_{x \to 0}\frac{\mathrm{e}^x - 1}{x} = 1$. Plus finement, la formule de Taylor-Young (hors programme, admise) donne quand $x \to 0$ :
$$\mathrm{e}^x = 1 + x + \frac{x^2}{2} + \frac{x^3}{6} + o(x^3), \qquad \text{donc} \qquad \lim_{x \to 0}\frac{\mathrm{e}^x - 1 - x}{x^2} = \frac{1}{2}.$$
**Exemple.** $\lim_{x \to 0}\frac{\mathrm{e}^{3x} - 1 - 3x}{x^2}$ : on pose $u = 3x \to 0$, alors $\frac{\mathrm{e}^u - 1 - u}{u^2} \cdot 9 \to \frac{9}{2}$.

**C. Inégalités classiques et convexité.** Outre $\mathrm{e}^x \ge 1 + x$ ( égalité si et seulement si $x = 0$ ), on retient :
- pour $x \ge 0$, $\mathrm{e}^x \ge 1 + x + \frac{x^2}{2}$ : en effet $\varphi(x) = \mathrm{e}^x - 1 - x - \frac{x^2}{2}$ vérifie $\varphi'(x) = \mathrm{e}^x - 1 - x \ge 0$ et $\varphi(0) = 0$ ;
- pour $x < 1$, $\mathrm{e}^x \le \frac{1}{1-x}$ : en effet, en appliquant $\mathrm{e}^u \ge 1 + u$ à $u = -x$, on obtient $\mathrm{e}^{-x} \ge 1 - x > 0$, donc $\mathrm{e}^x = \frac{1}{\mathrm{e}^{-x}} \le \frac{1}{1-x}$ ;
- **inégalité de convexité** : pour tous $x, y \in \mathbb{R}$ et tout $t \in [0, 1]$,
$$\mathrm{e}^{tx + (1-t)y} \le t\,\mathrm{e}^x + (1-t)\,\mathrm{e}^y.$$
Pour $t = \frac{1}{2}$ : $\mathrm{e}^{(x+y)/2} \le \frac{\mathrm{e}^x + \mathrm{e}^y}{2}$, ce qui équivaut à $\sqrt{\mathrm{e}^x \mathrm{e}^y} \le \frac{\mathrm{e}^x + \mathrm{e}^y}{2}$. En prenant $y = -x$, on retrouve $\mathrm{e}^x + \mathrm{e}^{-x} \ge 2$.

**D. Fonction exponentielle de base $a$ (ouverture).** Soit $a > 0$, $a \ne 1$. On définit pour tout réel $x$ :
$$a^x = \mathrm{e}^{x \ln a}.$$
Alors $x \mapsto a^x$ est dérivable, de dérivée $\ln a \cdot a^x$. Elle est strictement croissante si $a > 1$ (car $\ln a > 0$) et strictement décroissante si $0 < a < 1$ (car $\ln a < 0$). On a les règles $a^{x+y} = a^x a^y$, $(a^x)^y = a^{xy}$, $(ab)^x = a^x b^x$. **Exemple.** $2^x = \mathrm{e}^{x \ln 2}$, de dérivée $(\ln 2)\,2^x$. Croissance comparée : pour tout $n \ge 1$, $\frac{2^x}{x^n} \to +\infty$ quand $x \to +\infty$, car $\frac{\mathrm{e}^{x\ln 2}}{x^n} \to +\infty$.

**E. Équations différentielles $y' = ay$ (ouverture).** **Théorème.** Soit $a \in \mathbb{R}$. Les solutions sur $\mathbb{R}$ de l'équation différentielle $y' = ay$ sont exactement les fonctions $x \mapsto C\,\mathrm{e}^{ax}$, où $C \in \mathbb{R}$.
**Démonstration.** Une fonction $y$ est solution si et seulement si la fonction $z$ définie par $z(x) = y(x)\mathrm{e}^{-ax}$ vérifie $z' = 0$. En effet, $z' = y'\mathrm{e}^{-ax} - a y \mathrm{e}^{-ax} = (y' - ay)\mathrm{e}^{-ax}$. Donc $y' = ay \iff z' = 0 \iff z$ est constante $\iff$ il existe $C \in \mathbb{R}$ tel que $y(x) = C\,\mathrm{e}^{ax}$. La condition $y(0) = y_0$ donne $C = y_0$.
**Exemple.** L'unique solution de $y' = 2y$ telle que $y(0) = 3$ est $y(x) = 3\mathrm{e}^{2x}$.

**F. Suites géométriques et comparaison.** Pour $q > 0$, $u_n = u_0 q^n = u_0 \mathrm{e}^{n\ln q}$. Si $q > 1$, la suite diverge vers $+\infty$ (pour $u_0 > 0$) et croît plus vite que toute suite $n^k$ (car $\mathrm{e}^{n\ln q}/n^k \to +\infty$). Si $0 < q < 1$, la suite tend vers $0$. **Exemple.** Les intérêts composés au taux $t$ par période donnent $C_n = C_0(1+t)^n = C_0\,\mathrm{e}^{n\ln(1+t)}$, avec un temps de doublement $n \approx \frac{\ln 2}{\ln(1+t)}$.

**G. Parité et symétrie.** Pour tout $x$, $\mathrm{e}^{-x} = \frac{1}{\mathrm{e}^x}$, donc les courbes de $x \mapsto \mathrm{e}^x$ et de $x \mapsto \mathrm{e}^{-x}$ sont symétriques par rapport à l'axe des ordonnées. Les fonctions paires/impaires construites à partir de $\exp$,
$$\cosh x = \frac{\mathrm{e}^x + \mathrm{e}^{-x}}{2}, \qquad \sinh x = \frac{\mathrm{e}^x - \mathrm{e}^{-x}}{2},$$
vérifient $\cosh^2 x - \sinh^2 x = 1$ (hors programme, utile en concours). **Exemple.** $\cosh x \ge 1$ pour tout $x$, avec égalité en $0$.

> **Conseil de travail niveau LLG.** Savoir démontrer l'unicité de $\exp$, l'inégalité $\mathrm{e}^x \ge 1 + x$, les croissances comparées et les solutions de $y' = ay$ ; savoir refaire sans aide les limites $\frac{\mathrm{e}^x - 1}{x}$ et $\left(1 + \frac{1}{n}\right)^n$.`,
      },
      {
        title: "Formulaire — l'essentiel à connaître par cœur",
        kind: "formulaire",
        body: r`**Définition.** $\exp$ est l'unique fonction dérivable sur $\mathbb{R}$ telle que $\exp' = \exp$ et $\exp(0) = 1$. On note $\mathrm{e}^x = \exp(x)$ et $\mathrm{e} \approx 2{,}718$.

**Valeurs et signe.**
- $\mathrm{e}^0 = 1$, $\mathrm{e}^1 = \mathrm{e}$, $\mathrm{e}^{-x} = \frac{1}{\mathrm{e}^x}$, $\mathrm{e}^x > 0$ pour tout $x$.
- $\mathrm{e}^x \ge 1 + x$ pour tout $x$, avec égalité si et seulement si $x = 0$.

**Propriétés algébriques.** Pour $a, b \in \mathbb{R}$ et $n \in \mathbb{Z}$ :
- $\mathrm{e}^{a+b} = \mathrm{e}^a\,\mathrm{e}^b$ ; $\mathrm{e}^{a-b} = \frac{\mathrm{e}^a}{\mathrm{e}^b}$ ; $\mathrm{e}^{-a} = \frac{1}{\mathrm{e}^a}$ ; $(\mathrm{e}^a)^n = \mathrm{e}^{na}$.

**Dérivée et variation.**
- $(\mathrm{e}^x)' = \mathrm{e}^x > 0$ ; $\exp$ est strictement croissante et convexe.
- Si $u$ est dérivable : $(\mathrm{e}^u)' = u'\,\mathrm{e}^u$.
- Une primitive de $u'\,\mathrm{e}^u$ est $\mathrm{e}^u + C$.

**Limites.**
- $\lim_{x \to -\infty} \mathrm{e}^x = 0$ (asymptote $y = 0$) ; $\lim_{x \to +\infty} \mathrm{e}^x = +\infty$.
- Pour $n \ge 1$ : $\lim_{x \to +\infty} \frac{\mathrm{e}^x}{x^n} = +\infty$ ; $\lim_{x \to +\infty} \frac{x^n}{\mathrm{e}^x} = 0$ ; $\lim_{x \to -\infty} x^n \mathrm{e}^x = 0$.
- $\lim_{x \to 0} \frac{\mathrm{e}^x - 1}{x} = 1$ (taux d'accroissement en $0$).

**Équations et inéquations.**
- $\mathrm{e}^A = \mathrm{e}^B \iff A = B$ ; $\mathrm{e}^A < \mathrm{e}^B \iff A < B$ ; pour $B > 0$, $\mathrm{e}^A \le B \iff A \le \ln B$.
- Changement de variable : poser $X = \mathrm{e}^x > 0$, résoudre, puis $x = \ln X$.

**Modélisation.**
- $q^n = \mathrm{e}^{n\ln q}$ pour $q > 0$.
- Solutions de $y' = ay$ : $y(x) = C\,\mathrm{e}^{ax}$ ; avec $y(0) = y_0$ : $y(x) = y_0\,\mathrm{e}^{ax}$.
- Temps de doublement ($a > 0$) ou demi-vie ($a = -\lambda$) : $T = \frac{\ln 2}{a}$ ou $T = \frac{\ln 2}{\lambda}$.

**Approfondissements.** $a^x = \mathrm{e}^{x\ln a}$, de dérivée $(\ln a)\,a^x$ ; $\left(1 + \frac{1}{n}\right)^n \to \mathrm{e}$ ; $\frac{\mathrm{e}^x - 1 - x}{x^2} \to \frac{1}{2}$ quand $x \to 0$.`,
      },
    ],
    methods: [
      {
        title: "Simplifier et calculer avec les exponentielles",
        body: r`1. Repérer les exposants et regrouper les puissances d'une même base $\mathrm{e}$.
2. Utiliser $\mathrm{e}^a\,\mathrm{e}^b = \mathrm{e}^{a+b}$, $\frac{\mathrm{e}^a}{\mathrm{e}^b} = \mathrm{e}^{a-b}$, $\mathrm{e}^{-a} = \frac{1}{\mathrm{e}^a}$ et $(\mathrm{e}^a)^n = \mathrm{e}^{na}$.
3. Pour $(\mathrm{e}^x)^2$, écrire $\mathrm{e}^{2x}$ ; pour $\mathrm{e}^{x^2}$, ne pas confondre : l'exposant est le carré de $x$.
4. Simplifier l'exposant final, puis vérifier l'ordre de grandeur.

**Exemple.** Simplifier $A = \frac{\mathrm{e}^{3x+1}\,\mathrm{e}^{-x}}{\mathrm{e}^{x-2}}$.
Numérateur : $\mathrm{e}^{3x+1-x} = \mathrm{e}^{2x+1}$. Puis $A = \mathrm{e}^{2x+1-(x-2)} = \mathrm{e}^{x+3}$. Vérification pour $x = 0$ : $A = \frac{\mathrm{e}\cdot 1}{\mathrm{e}^{-2}} = \mathrm{e}^3$, ce qui est bien $\mathrm{e}^{0+3}$.`,
      },
      {
        title: "Dériver une fonction avec $\\mathrm{e}^u$ et reconnaître $u'e^u$",
        body: r`1. Identifier la fonction intérieure $u(x)$ et vérifier qu'elle est dérivable sur l'intervalle considéré.
2. Calculer $u'(x)$.
3. Écrire $(\mathrm{e}^u)' = u'\,\mathrm{e}^u$ ; pour un produit, appliquer $(uv)' = u'v + uv'$ puis factoriser par $\mathrm{e}^u$.
4. En sens inverse, pour une primitive, faire apparaître la forme $u'\,\mathrm{e}^u$ en ajustant par une constante.

**Exemple.** Dériver $f(x) = (2x-1)\mathrm{e}^{-x}$ et primitive de $g(x) = x\mathrm{e}^{x^2}$.
$f'(x) = 2\mathrm{e}^{-x} + (2x-1)(-\mathrm{e}^{-x}) = (2 - 2x + 1)\mathrm{e}^{-x} = (3 - 2x)\mathrm{e}^{-x}$.
Pour $g$ : avec $u = x^2$, $u' = 2x$, donc $x\mathrm{e}^{x^2} = \frac{1}{2}u'\mathrm{e}^u$ ; une primitive est $\frac{1}{2}\mathrm{e}^{x^2}$. Vérification : $\left(\frac{1}{2}\mathrm{e}^{x^2}\right)' = \frac{1}{2}\cdot 2x\,\mathrm{e}^{x^2} = x\mathrm{e}^{x^2}$.`,
      },
      {
        title: "Étudier une fonction faisant intervenir $\\mathrm{e}^x$",
        body: r`1. Préciser l'ensemble de définition et la dérivabilité.
2. Calculer $f'(x)$, puis factoriser par $\mathrm{e}^x$ (ou $\mathrm{e}^u$) : son signe est alors celui du autre facteur.
3. Dresser le tableau de signes de $f'$ et le tableau de variations de $f$.
4. Calculer les limites aux bornes ; en $-\infty$ ou en $+\infty$, factoriser par le terme dominant et utiliser les croissances comparées.
5. Conclure : extremums, asymptotes, éventuellement signe de $f$.

**Exemple.** Étudier $f(x) = x\mathrm{e}^{-x}$ sur $\mathbb{R}$.
$f'(x) = \mathrm{e}^{-x} - x\mathrm{e}^{-x} = (1-x)\mathrm{e}^{-x}$, du signe de $1-x$ : $f$ croît sur $]-\infty, 1]$, décroît sur $[1, +\infty[$ ; maximum $f(1) = \mathrm{e}^{-1}$. Limites : $\lim_{x \to +\infty} x\mathrm{e}^{-x} = 0$ (croissances comparées) et $\lim_{x \to -\infty} x\mathrm{e}^{-x} = -\infty$ (car $\mathrm{e}^{-x} \to +\infty$ et $x \to -\infty$). La droite $y = 0$ est asymptote en $+\infty$.`,
      },
      {
        title: "Lever une indétermination avec les croissances comparées",
        body: r`1. Identifier la forme indéterminée ($\frac{\infty}{\infty}$, $\infty - \infty$, $0 \cdot \infty$).
2. En $+\infty$, factoriser par $\mathrm{e}^x$ ; en $-\infty$, poser $t = -x \to +\infty$ et utiliser $t^n\mathrm{e}^{-t} \to 0$.
3. Pour un quotient de puissances de $\mathrm{e}$, factoriser par l'exponentielle d'exposant dominant.
4. Conclure en citant les croissances comparées.

**Exemple.** Calculer $\lim_{x \to +\infty} \frac{\mathrm{e}^{2x} + 3x}{\mathrm{e}^{2x} - x}$.
Factorisons par $\mathrm{e}^{2x}$ : $\frac{1 + 3x\mathrm{e}^{-2x}}{1 - x\mathrm{e}^{-2x}}$. Or, par croissances comparées, $x\mathrm{e}^{-2x} = \frac{1}{2}(2x)\mathrm{e}^{-2x} \to 0$. Le numérateur tend vers $1$ et le dénominateur vers $1$, donc la limite vaut $1$.`,
      },
      {
        title: "Résoudre une équation exponentielle par changement de variable",
        body: r`1. Écrire l'équation et repérer une expression de la forme $\mathrm{e}^{2x}$ ou $\mathrm{e}^{3x}$.
2. Poser $X = \mathrm{e}^x$ avec la condition **$X > 0$** ; réécrire l'équation en $X$.
3. Résoudre l'équation algébrique en $X$.
4. Écarter les racines $X \le 0$ ; pour chaque racine restante, résoudre $\mathrm{e}^x = X \iff x = \ln X$.
5. Donner l'ensemble des solutions et vérifier une solution au brouillon.

**Exemple.** Résoudre $\mathrm{e}^{2x} - 3\mathrm{e}^x + 2 = 0$.
Posons $X = \mathrm{e}^x > 0$ : $X^2 - 3X + 2 = 0$. Discriminant $\Delta = 9 - 8 = 1$, racines $X = \frac{3-1}{2} = 1$ et $X = \frac{3+1}{2} = 2$. Ces deux valeurs sont positives. $\mathrm{e}^x = 1 \iff x = 0$ ; $\mathrm{e}^x = 2 \iff x = \ln 2$. Donc $S = \{0\,;\,\ln 2\}$.`,
      },
      {
        title: "Résoudre une inéquation exponentielle",
        body: r`1. Regrouper les termes d'un même côté ou poser $X = \mathrm{e}^x > 0$.
2. Résoudre l'inéquation algébrique en $X$, en tenant compte de $X > 0$.
3. Revenir à $x$ en utilisant la **stricte croissance** de $\exp$ : $0 < \mathrm{e}^x < a \iff x < \ln a$ pour $a > 0$.
4. Donner l'ensemble des solutions sous forme d'intervalle.

**Exemple.** Résoudre $\mathrm{e}^{2x} - \mathrm{e}^x - 2 < 0$.
Posons $X = \mathrm{e}^x > 0$ : $X^2 - X - 2 < 0$. Or $X^2 - X - 2 = (X-2)(X+1)$, du signe de $X - 2$ pour $X > 0$ (car $X + 1 > 0$). Donc $X < 2$, soit $\mathrm{e}^x < 2 \iff x < \ln 2$. Ainsi $S = ]-\infty\,;\,\ln 2[$.`,
      },
      {
        title: "Modéliser une évolution exponentielle et résoudre un seuil",
        body: r`1. Identifier la loi : $y(t) = y_0\,\mathrm{e}^{at}$ (suite géométrique si la variable est entière, $q^n = \mathrm{e}^{n\ln q}$).
2. Traduire l'énoncé (doublement, demi-vie, seuil $S$) par une équation : $y_0\,\mathrm{e}^{at} = S$.
3. Isoler l'exponentielle : $\mathrm{e}^{at} = \frac{S}{y_0}$, en gardant une constante positive.
4. Passer au logarithme : $at = \ln\left(\frac{S}{y_0}\right)$, puis $t = \frac{1}{a}\ln\left(\frac{S}{y_0}\right)$.
5. Conclure dans le contexte (unité, arrondi, inégalité si on cherche un seuil).

**Exemple.** Une population est donnée par $P(t) = 200\,\mathrm{e}^{0{,}05t}$ (milliers d'individus, $t$ en années). Quand dépasse-t-elle $600$ milliers ?
$200\,\mathrm{e}^{0{,}05t} \ge 600 \iff \mathrm{e}^{0{,}05t} \ge 3 \iff 0{,}05t \ge \ln 3 \iff t \ge 20\ln 3 \approx 21{,}97$. La population dépasse $600$ milliers au bout d'environ $22$ ans. Le doublement, lui, a lieu à $t = 20\ln 2 \approx 13{,}86$, soit environ $14$ ans.`,
      },
    ],
  },
  "tle-integration": {
    objectives: [
      "Reconnaître qu'une fonction $F$ est une primitive de $f$ et déterminer les primitives d'une fonction usuelle",
      "Calculer l'intégrale d'une fonction sur un segment à l'aide d'une primitive",
      "Énoncer et utiliser les propriétés de l'intégrale : linéarité, positivité, ordre, relation de Chasles",
      "Relier l'intégrale d'une fonction continue à la primitive qui s'annule en un point donné",
      "Interpréter une intégrale comme une aire et calculer l'aire d'un domaine délimité par des courbes",
      "Calculer et interpréter la valeur moyenne d'une fonction sur un intervalle",
      "Pratiquer une intégration par parties en choisissant judicieusement $u$ et $v'$",
      "Établir une inégalité ou un encadrement d'intégrale sans calcul explicite",
    ],
    sections: [
      {
        title: "Introduction : de la dérivée à l'accumulation",
        body: r`Le calcul intégral répond à une question naturelle : comment mesurer une **accumulation continue** ? La distance parcourue par un mobile dont on connaît la vitesse, l'aire d'une surface à bord courbe, la variation totale d'une grandeur dont on connaît la dérivée. La réponse tient dans un lien remarquable : l'intégrale, définie comme une différence de primitives, est aussi une aire et une limite de sommes.

Les grands lycées attendent la **maîtrise du va-et-vient entre dérivée et primitive**, la **rigueur des hypothèses** (continuité, signe, sens des bornes) et la capacité à conduire une **intégration par parties** sans erreur de signe.

**Prérequis de Première et Terminale** : dérivation (produit, quotient, composée), fonction exponentielle, logarithme, trigonométrie, limites et théorème des valeurs intermédiaires.

**À la fin du chapitre** : déterminer une primitive, calculer une intégrale, une aire, une valeur moyenne, une IPP, et majorer une intégrale.`,
      },
      {
        title: "1. Primitives et primitives usuelles",
        body: r`**Définition.** Soit $f$ une fonction définie sur un intervalle $I$. On appelle **primitive de $f$ sur $I$** toute fonction $F$ définie et dérivable sur $I$ telle que
$$F'(x) = f(x) \qquad \text{pour tout } x \in I.$$

**Théorème.** Si $F$ est une primitive de $f$ sur $I$, alors les primitives de $f$ sur $I$ sont exactement les fonctions $x \mapsto F(x) + C$, où $C \in \mathbb{R}$.
**Démonstration.** Soit $G$ une primitive de $f$. Alors $(G - F)' = G' - F' = f - f = 0$. Une fonction de dérivée nulle sur un intervalle est constante : il existe $C \in \mathbb{R}$ tel que $G - F = C$, soit $G = F + C$. Réciproquement, $F + C$ a pour dérivée $F' = f$.

**Existence.** Toute fonction **continue** sur un intervalle $I$ admet une primitive sur $I$ (admis dans ce chapitre ; on la construit à la section 4 par l'intégrale). En revanche une fonction qui n'est pas continue peut ne pas avoir de primitive.

**Primitives usuelles.** Sur un intervalle où l'expression a un sens :
- primitive de $k$ (constant) : $kx + C$ ;
- primitive de $x^n$ ($n \in \mathbb{N}$) : $\frac{x^{n+1}}{n+1} + C$ ;
- primitive de $\frac{1}{x}$ sur $]0, +\infty[$ : $\ln x + C$ ; sur $]-\infty, 0[$ ou sur $\mathbb{R}^*$ : $\ln|x| + C$ ;
- primitive de $\frac{1}{x^2}$ sur $]0, +\infty[$ ou $]-\infty, 0[$ : $-\frac{1}{x} + C$ ;
- primitive de $\frac{1}{\sqrt{x}}$ sur $]0, +\infty[$ : $2\sqrt{x} + C$ ;
- primitive de $\mathrm{e}^x$ : $\mathrm{e}^x + C$ ;
- primitive de $\cos x$ : $\sin x + C$ ; primitive de $\sin x$ : $-\cos x + C$.

**Exemples.** Une primitive de $x^2$ sur $\mathbb{R}$ est $\frac{x^3}{3}$ ; de $3x^2 - 2x + 1$ est $x^3 - x^2 + x$ ; de $\frac{1}{x}$ sur $]0, +\infty[$ est $\ln x$ ; de $\frac{1}{x}$ sur $]-\infty, 0[$ est $\ln(-x)$, car $\frac{\mathrm{d}}{\mathrm{d}x}\ln(-x) = \frac{-1}{-x} = \frac{1}{x}$. Sur $\mathbb{R}^*$, $\ln|x|$ a bien pour dérivée $\frac{1}{x}$ sur chacune des deux composantes de l'intervalle.

> **Contre-exemple important.** La fonction $f$ définie sur $\mathbb{R}$ par $f(x) = 0$ si $x < 0$ et $f(x) = 1$ si $x \ge 0$ n'admet **aucune primitive sur $\mathbb{R}$** : si $F' = f$, alors $F$ serait constante sur $]-\infty, 0[$ et $x \mapsto x$ sur $[0, +\infty[$ à une constante près, ce qui ne peut être dérivable en $0$ (dérivée à gauche $0$, à droite $1$). La continuité est donc une hypothèse essentielle.`,
      },
      {
        title: "2. Intégrale définie d'une fonction continue",
        body: r`**Définition.** Soit $f$ une fonction continue sur un segment $[a, b]$ avec $a \le b$, et $F$ une primitive quelconque de $f$ sur $[a, b]$. L'**intégrale de $f$ de $a$ à $b$** est le nombre réel
$$\int_a^b f(x)\,\mathrm{d}x = F(b) - F(a), \qquad \text{noté aussi} \qquad \Big[F(x)\Big]_a^b.$$

**Indépendance du choix de la primitive.** Si $G = F + C$, alors $G(b) - G(a) = F(b) + C - (F(a) + C) = F(b) - F(a)$. La constante disparaît : l'intégrale ne dépend pas de la primitive choisie.

**Écriture.** Dans $\int_a^b f(x)\,\mathrm{d}x$, la lettre $x$ est une **variable muette** : $\int_a^b f(x)\,\mathrm{d}x = \int_a^b f(t)\,\mathrm{d}t$. Les bornes $a$ et $b$ sont les bornes inférieure et supérieure d'intégration.

**Extension du sens.** On pose, pour tout $a, b$ :
$$\int_a^a f(x)\,\mathrm{d}x = 0, \qquad \int_a^b f(x)\,\mathrm{d}x = -\int_b^a f(x)\,\mathrm{d}x \quad (\text{si } a > b).$$
Ainsi $\int_1^0 x\,\mathrm{d}x = -\int_0^1 x\,\mathrm{d}x = -\frac{1}{2}$.

**Exemples fondamentaux.**
- $\int_0^1 x^2\,\mathrm{d}x = \left[\frac{x^3}{3}\right]_0^1 = \frac{1}{3} - 0 = \frac{1}{3}$.
- $\int_1^{\mathrm{e}} \frac{1}{x}\,\mathrm{d}x = [\ln x]_1^{\mathrm{e}} = \ln \mathrm{e} - \ln 1 = 1$.
- $\int_0^1 \mathrm{e}^x\,\mathrm{d}x = [\mathrm{e}^x]_0^1 = \mathrm{e} - 1$.
- $\int_0^\pi \sin x\,\mathrm{d}x = [-\cos x]_0^\pi = -\cos\pi + \cos 0 = 1 + 1 = 2$.
- $\int_0^1 (2x + 1)\,\mathrm{d}x = [x^2 + x]_0^1 = 2$.

> **Attention au signe.** $F(b) - F(a)$ se lit « valeur en $b$ moins valeur en $a$ ». Écrire $[x^2]_0^1 = 0^2 - 1^2$ est une erreur de signe classique.`,
      },
      {
        title: "3. Propriétés de l'intégrale : linéarité, ordre, Chasles",
        body: r`Dans toute cette section, $f$ et $g$ sont continues sur un intervalle $I$ et $a, b, c \in I$.

**Linéarité.** Pour tous réels $\lambda$ et $\mu$ :
$$\int_a^b (\lambda f + \mu g)(x)\,\mathrm{d}x = \lambda\int_a^b f(x)\,\mathrm{d}x + \mu\int_a^b g(x)\,\mathrm{d}x,$$
et en particulier $\int_a^b (f + g) = \int_a^b f + \int_a^b g$ et $\int_a^b \lambda f = \lambda \int_a^b f$.
**Preuve.** Si $F$ et $G$ sont des primitives de $f$ et $g$, alors $\lambda F + \mu G$ est une primitive de $\lambda f + \mu g$ ; l'égalité s'obtient en évaluant en $b$ et en $a$.

**Positivité.** Si $a \le b$ et $f \ge 0$ sur $[a, b]$, alors $\displaystyle\int_a^b f(x)\,\mathrm{d}x \ge 0$.
**Preuve.** Soit $F$ une primitive de $f$. Comme $F' = f \ge 0$, $F$ est croissante sur $[a, b]$, donc $F(b) \ge F(a)$, soit $\int_a^b f \ge 0$.

**Ordre.** Si $a \le b$ et $f \le g$ sur $[a, b]$, alors $\displaystyle\int_a^b f \le \int_a^b g$.
**Preuve.** $g - f \ge 0$, donc par linéarité et positivité : $\int_a^b g - \int_a^b f = \int_a^b (g - f) \ge 0$.

**Inégalité de la moyenne.** Si $a < b$ et si $f$ est encadrée sur $[a, b]$ par deux constantes $m \le f \le M$, alors
$$m(b - a) \le \int_a^b f(x)\,\mathrm{d}x \le M(b - a).$$
**Preuve.** Intégrer les inégalités $m \le f \le M$ sur $[a, b]$ ; l'intégrale d'une constante $m$ vaut $m(b - a)$.
De plus, si $M$ est un majorant de $|f|$ sur $[a, b]$ (avec $a \le b$) :
$$\left|\int_a^b f(x)\,\mathrm{d}x\right| \le \int_a^b |f(x)|\,\mathrm{d}x \le M(b - a).$$

**Relation de Chasles.** Pour tous $a, b, c \in I$ :
$$\int_a^c f(x)\,\mathrm{d}x = \int_a^b f(x)\,\mathrm{d}x + \int_b^c f(x)\,\mathrm{d}x.$$
**Preuve.** Si $a \le b \le c$ : $F(c) - F(a) = (F(c) - F(b)) + (F(b) - F(a))$. Les autres ordres se ramènent à ce cas en changeant le sens des intégrales, par exemple si $b < a < c$ : $\int_a^b f + \int_b^c f = -\int_b^a f + \left(\int_b^a f + \int_a^c f\right) = \int_a^c f$.

**Exemples.**
- $\int_0^1 (3x^2 - 2x)\,\mathrm{d}x = 3\cdot\frac{1}{3} - 2\cdot\frac{1}{2} = 1 - 1 = 0$.
- Encadrement : sur $[0, 1]$, $1 \le \mathrm{e}^{x^2} \le \mathrm{e}$, donc $1 \le \int_0^1 \mathrm{e}^{x^2}\,\mathrm{d}x \le \mathrm{e}$.
- Comparaison : sur $[0, 1]$, $x^2 \le x$ donc $-x^2 \ge -x$ et $\mathrm{e}^{-x^2} \ge \mathrm{e}^{-x}$, d'où $\int_0^1 \mathrm{e}^{-x^2}\,\mathrm{d}x \ge \int_0^1 \mathrm{e}^{-x}\,\mathrm{d}x = 1 - \mathrm{e}^{-1}$.
- Majoration : $\left|\int_0^\pi x\sin x\,\mathrm{d}x\right| \le \int_0^\pi x\,\mathrm{d}x = \frac{\pi^2}{2}$ (le calcul direct donne $\pi$).

> **Piège.** La positivité et l'ordre supposent $a \le b$ : si $a > b$, l'inégalité est renversée. $f \ge 0$ sur $[a, b]$ n'implique $\int_a^b f \ge 0$ que si $a \le b$.`,
      },
      {
        title: "4. Lien entre dérivation et intégration",
        body: r`**Théorème fondamental.** Soit $f$ continue sur un intervalle $I$ et $a \in I$. La fonction $F_a$ définie sur $I$ par
$$F_a(x) = \int_a^x f(t)\,\mathrm{d}t$$
est l'**unique primitive de $f$ sur $I$ qui s'annule en $a$**. En particulier $F_a$ est dérivable sur $I$ et, pour tout $x \in I$ :
$$F_a'(x) = f(x).$$

**Démonstration.** L'existence d'une primitive $P$ de $f$ sur $I$ donne $F_a(x) = P(x) - P(a)$ : ainsi $F_a$ est dérivable de dérivée $f$ et $F_a(a) = 0$. Montrons le directement par le taux d'accroissement. Soit $x \in I$ et $h \ne 0$ tel que $x + h \in I$. Par la relation de Chasles,
$$\frac{F_a(x+h) - F_a(x)}{h} = \frac{1}{h}\int_x^{x+h} f(t)\,\mathrm{d}t = \frac{1}{h}\int_x^{x+h} f(x)\,\mathrm{d}t + \frac{1}{h}\int_x^{x+h} \big(f(t) - f(x)\big)\,\mathrm{d}t.$$
Le premier terme vaut $f(x)$. Soit $\varepsilon > 0$. Par continuité de $f$ en $x$, il existe $\delta > 0$ tel que $|t - x| \le \delta$ entraîne $|f(t) - f(x)| \le \varepsilon$. Pour $0 < |h| \le \delta$, l'inégalité de la moyenne appliquée à $t \mapsto f(t) - f(x)$ (en tenant compte du sens des bornes si $h < 0$) donne
$$\left|\frac{1}{h}\int_x^{x+h} \big(f(t) - f(x)\big)\,\mathrm{d}t\right| \le \varepsilon.$$
Ainsi le taux d'accroissement reste à distance $\le \varepsilon$ de $f(x)$ dès que $|h|$ est assez petit : $\lim_{h \to 0}\frac{F_a(x+h) - F_a(x)}{h} = f(x)$. Donc $F_a' = f$. L'unicité vient de ce que deux primitives de $f$ diffèrent d'une constante, nulle si elles s'annulent toutes deux en $a$.

**Conséquences.**
- Pour $f$ continue sur $I$ et $a, b \in I$ : $\int_a^b f(t)\,\mathrm{d}t = F_a(b)$.
- Si $u$ et $v$ sont dérivables sur $J$ à valeurs dans $I$, alors
$$\frac{\mathrm{d}}{\mathrm{d}x}\left(\int_{u(x)}^{v(x)} f(t)\,\mathrm{d}t\right) = v'(x)\,f(v(x)) - u'(x)\,f(u(x)).$$

**Exemples.**
- Soit $G(x) = \int_0^x \mathrm{e}^{-t^2}\,\mathrm{d}t$. Alors $G'(x) = \mathrm{e}^{-x^2} > 0$ : $G$ est croissante. De plus $G(-x) = -G(x)$ (en posant $s = -t$), donc $G$ est impaire, et $G(0) = 0$.
- Soit $H(x) = \int_1^{x^2} \frac{1}{1+t}\,\mathrm{d}t$. Alors $H'(x) = 2x \cdot \frac{1}{1+x^2}$.
- Le signe d'une intégrale se lit parfois sans calcul : $\int_1^2 \ln t\,\mathrm{d}t > 0$ car $\ln t > 0$ sur $]1, 2]$.

> **À retenir.** Dériver une intégrale par rapport à sa borne supérieure redonne la fonction intégrée. C'est l'outil pour étudier une fonction définie par une intégrale.`,
      },
      {
        title: "5. Primitives de formes composées $u'u^n$, $\\frac{u'}{u}$, $u'e^u$",
        body: r`Les formules de dérivation des fonctions composées, lues à l'envers, fournissent les primitives indispensables. Si $u$ est dérivable sur $I$ :

**Forme $u'u^n$ ($n \in \mathbb{N}$).** Une primitive de $u'u^n$ est $\dfrac{u^{n+1}}{n+1}$.
**Preuve.** $\left(\frac{u^{n+1}}{n+1}\right)' = \frac{(n+1)u^n u'}{n+1} = u'u^n$.

**Forme $\frac{u'}{u}$.** Si $u$ ne s'annule pas sur $I$, une primitive de $\frac{u'}{u}$ est $\ln|u|$.
**Preuve.** Sur un intervalle où $u > 0$ : $(\ln u)' = \frac{u'}{u}$. Sur un intervalle où $u < 0$ : $(\ln(-u))' = \frac{-u'}{-u} = \frac{u'}{u}$. Si $u > 0$ sur tout $I$, on peut écrire simplement $\ln u$.

**Forme $u'\mathrm{e}^u$.** Une primitive de $u'\mathrm{e}^u$ est $\mathrm{e}^u$.
**Preuve.** $(\mathrm{e}^u)' = u'\mathrm{e}^u$.

**Forme $\frac{u'}{2\sqrt{u}}$.** Si $u > 0$ sur $I$, une primitive de $\frac{u'}{\sqrt{u}}$ est $2\sqrt{u}$.

**Forme $\frac{u'}{u^2}$** (si $u \ne 0$) : une primitive est $-\frac{1}{u}$.

**Exemples rédigés.**
- $\displaystyle\int_0^1 2x\,\mathrm{e}^{x^2}\,\mathrm{d}x$ : avec $u = x^2$, $u' = 2x$ et $u'\mathrm{e}^u$ a pour primitive $\mathrm{e}^u = \mathrm{e}^{x^2}$. Donc
$$\int_0^1 2x\,\mathrm{e}^{x^2}\,\mathrm{d}x = \Big[\mathrm{e}^{x^2}\Big]_0^1 = \mathrm{e} - 1.$$
- $\displaystyle\int_0^1 x(x^2 + 1)^3\,\mathrm{d}x$ : avec $u = x^2 + 1$, $u' = 2x$, donc $x(x^2 + 1)^3 = \frac{1}{2}u'u^3$, de primitive $\frac{1}{2}\cdot\frac{u^4}{4} = \frac{(x^2+1)^4}{8}$. D'où
$$\int_0^1 x(x^2 + 1)^3\,\mathrm{d}x = \left[\frac{(x^2+1)^4}{8}\right]_0^1 = \frac{16}{8} - \frac{1}{8} = \frac{15}{8}.$$
- $\displaystyle\int_1^2 \frac{x}{x^2 + 1}\,\mathrm{d}x$ : avec $u = x^2 + 1 > 0$, $u' = 2x$, donc $\frac{x}{x^2+1} = \frac{1}{2}\frac{u'}{u}$, de primitive $\frac{1}{2}\ln(x^2+1)$. D'où
$$\int_1^2 \frac{x}{x^2 + 1}\,\mathrm{d}x = \frac{1}{2}\Big[\ln(x^2 + 1)\Big]_1^2 = \frac{1}{2}(\ln 5 - \ln 2) = \frac{1}{2}\ln\frac{5}{2}.$$
- $\displaystyle\int_1^{\mathrm{e}} \frac{(\ln x)^2}{x}\,\mathrm{d}x$ : avec $u = \ln x$, $u' = \frac{1}{x}$, la fonction est $u'u^2$, de primitive $\frac{u^3}{3} = \frac{(\ln x)^3}{3}$. D'où $\frac{(\ln \mathrm{e})^3}{3} - \frac{(\ln 1)^3}{3} = \frac{1}{3}$.

**Contre-exemple.** Une primitive d'un produit n'est **pas** le produit des primitives : $(FG)' = F'G + FG' \ne F'G'$. Par exemple, $x \mapsto x^2/2$ est une primitive de $x$ et $x \mapsto x^3/3$ de $x^2$, mais leur produit $x^5/6$ a pour dérivée $\frac{5}{6}x^4$ et non $x^3$. Il faut donc d'abord **faire apparaître** $u'$ par un coefficient ou un changement de variable.

> **Piège du signe.** Pour $\frac{u'}{u}$ avec $u < 0$, écrire $\ln u$ n'a pas de sens : on écrit $\ln|u|$ ou $\ln(-u)$. Sur un intervalle où $u > 0$, $\ln u$ suffit.`,
      },
      {
        title: "6. Calcul d'aires",
        body: r`**Unités d'aire.** Dans un repère orthogonal, l'unité d'aire (u.a.) est l'aire du rectangle de côtés les unités graduées sur les deux axes.

**Théorème.** Soit $f$ continue sur $[a, b]$ avec $a \le b$.
- Si $f \ge 0$ sur $[a, b]$, l'**aire** du domaine délimité par la courbe de $f$, l'axe des abscisses et les droites d'équation $x = a$ et $x = b$ vaut
$$\mathcal{A} = \int_a^b f(x)\,\mathrm{d}x.$$
- Si $f \le 0$, cette aire vaut $-\int_a^b f(x)\,\mathrm{d}x$.
- En général, l'aire entre la courbe et l'axe des abscisses vaut $\int_a^b |f(x)|\,\mathrm{d}x$.
- Si $f \le g$ sur $[a, b]$, l'aire du domaine compris entre les courbes de $f$ et de $g$, pour $a \le x \le b$, vaut
$$\mathcal{A} = \int_a^b \big(g(x) - f(x)\big)\,\mathrm{d}x.$$

**Justification du cas $f \ge 0$.** C'est la définition de l'intégrale comme aire sous la courbe (approximation par des rectangles de hauteur $f(x)$ et de largeur infinitésimale $\mathrm{d}x$). Les autres cas s'en déduisent par symétrie ou translation.

**Exemples.**
- $f(x) = x^2$ sur $[0, 3]$ : $f \ge 0$, donc $\mathcal{A} = \int_0^3 x^2\,\mathrm{d}x = \left[\frac{x^3}{3}\right]_0^3 = 9$ u.a.
- Entre $y = x$ et $y = x^2$ sur $[0, 1]$ : sur $[0, 1]$, $x^2 \le x$, donc
$$\mathcal{A} = \int_0^1 (x - x^2)\,\mathrm{d}x = \left[\frac{x^2}{2} - \frac{x^3}{3}\right]_0^1 = \frac{1}{2} - \frac{1}{3} = \frac{1}{6}\ \text{u.a.}$$
- $f(x) = \frac{1}{x}$ sur $[1, \mathrm{e}]$ : $\mathcal{A} = \int_1^{\mathrm{e}} \frac{\mathrm{d}x}{x} = 1$ u.a.
- $f(x) = -x^2$ sur $[0, 2]$ : $f \le 0$, $\mathcal{A} = -\int_0^2 (-x^2)\,\mathrm{d}x = \frac{8}{3}$ u.a.

**Intégrale algébrique et aire.** Si $f$ change de signe, l'intégrale $\int_a^b f$ est l'aire **algébrique** (les parties sous l'axe comptent négativement), tandis que l'aire géométrique est $\int_a^b |f|$. Sur $[0, 2\pi]$, $\int_0^{2\pi} \sin x\,\mathrm{d}x = [-\cos x]_0^{2\pi} = -1 + 1 = 0$, mais l'aire entre la sinusoïde et l'axe vaut $4$ : chaque arche a une aire égale à $2$.

**Méthode pratique pour deux courbes.** On détermine les abscisses d'intersection en résolvant $f(x) = g(x)$, on étudie le signe de $g - f$ sur chaque sous-intervalle, et on intègre la différence positive (ou sa valeur absolue).

> **Erreur classique.** Donner une aire négative ou oublier la valeur absolue quand la courbe passe sous l'axe. Une aire est toujours positive.`,
      },
      {
        title: "7. Valeur moyenne et théorème de la moyenne",
        body: r`**Définition.** Soit $f$ continue sur $[a, b]$ avec $a < b$. La **valeur moyenne** de $f$ sur $[a, b]$ est le réel
$$\mu = \frac{1}{b - a}\int_a^b f(x)\,\mathrm{d}x.$$

**Interprétation.** $\mu$ est la hauteur du rectangle de base $[a, b]$ ayant la même aire que le domaine sous la courbe : $\mu(b - a) = \int_a^b f$. C'est la moyenne continue de $f$, analogue à la moyenne d'une liste de valeurs.

**Exemples.**
- $f(x) = 2x$ sur $[0, 2]$ : $\int_0^2 2x\,\mathrm{d}x = [x^2]_0^2 = 4$, donc $\mu = \frac{4}{2} = 2$.
- $f(x) = \mathrm{e}^x$ sur $[0, 1]$ : $\mu = \frac{1}{1}\int_0^1 \mathrm{e}^x\,\mathrm{d}x = \mathrm{e} - 1 \approx 1{,}72$.
- $f(x) = \frac{1}{x}$ sur $[1, \mathrm{e}]$ : $\mu = \frac{1}{\mathrm{e} - 1}\int_1^{\mathrm{e}} \frac{\mathrm{d}x}{x} = \frac{1}{\mathrm{e} - 1} \approx 0{,}58$.

**Théorème de la moyenne.** Soit $f$ continue sur $[a, b]$, $a < b$. Il existe $c \in [a, b]$ tel que
$$f(c) = \frac{1}{b - a}\int_a^b f(x)\,\mathrm{d}x = \mu.$$
**Démonstration.** Notons $m$ et $M$ les valeurs minimale et maximale de $f$ sur $[a, b]$ (elles existent car $f$ est continue sur un segment). Alors $m \le f \le M$, donc en intégrant sur $[a, b]$ et en divisant par $b - a > 0$ : $m \le \mu \le M$. Le réel $\mu$ est compris entre $f(x_{\min})$ et $f(x_{\max})$ ; d'après le théorème des valeurs intermédiaires, $f$ prend la valeur $\mu$ : il existe $c \in [a, b]$ avec $f(c) = \mu$.

**Exemple.** Pour $f(x) = \mathrm{e}^x$ sur $[0, 1]$, on a $\mu = \mathrm{e} - 1$. Or $1 < \mathrm{e} - 1 < \mathrm{e}$ (car $2 < \mathrm{e} < 3$), donc il existe $c \in [0, 1]$ tel que $\mathrm{e}^c = \mathrm{e} - 1$, à savoir $c = \ln(\mathrm{e} - 1) \approx 0{,}54 \in [0, 1]$. On vérifie bien $\mathrm{e}^{\ln(\mathrm{e}-1)} = \mathrm{e} - 1$.

> **Attention.** Ne pas confondre valeur moyenne et moyenne des bornes $\frac{f(a) + f(b)}{2}$ : pour $f(x) = x^2$ sur $[0, 1]$, $\mu = \frac{1}{3}$ alors que $\frac{f(0) + f(1)}{2} = \frac{1}{2}$.`,
      },
      {
        title: "8. Intégration par parties",
        body: r`**Théorème.** Soient $u$ et $v$ deux fonctions dérivables sur un intervalle $I$ contenant $[a, b]$, à dérivées $u'$ et $v'$ continues sur $I$. Alors
$$\int_a^b u(x)\,v'(x)\,\mathrm{d}x = \Big[u(x)\,v(x)\Big]_a^b - \int_a^b u'(x)\,v(x)\,\mathrm{d}x.$$
**Démonstration.** La fonction $uv$ est dérivable sur $I$, de dérivée $(uv)' = u'v + uv'$, qui est continue. En intégrant cette égalité sur $[a, b]$ :
$$\Big[u(x)v(x)\Big]_a^b = \int_a^b (uv)'(x)\,\mathrm{d}x = \int_a^b u'(x)v(x)\,\mathrm{d}x + \int_a^b u(x)v'(x)\,\mathrm{d}x,$$
d'après la linéarité. On isole alors le terme souhaité.

**Stratégie de choix.** On appelle $v'$ un facteur dont on connaît une primitive simple, et $u$ un facteur dont la dérivation simplifie l'expression.
- Pour $P(x)\mathrm{e}^x$, $P(x)\cos x$, $P(x)\sin x$ avec $P$ polynôme : prendre $u = P(x)$, $v' = \mathrm{e}^x$, $\cos x$ ou $\sin x$.
- Pour $P(x)\ln x$ : prendre $u = \ln x$ et $v' = P(x)$.
- Pour $\ln x$ seul : prendre $u = \ln x$ et $v' = 1$, donc $v = x$.

**Exemples rédigés.**
- $I = \displaystyle\int_0^1 x\,\mathrm{e}^{x}\,\mathrm{d}x$. Posons $u = x$ ($u' = 1$), $v' = \mathrm{e}^x$ ($v = \mathrm{e}^x$). Alors
$$I = \Big[x\,\mathrm{e}^x\Big]_0^1 - \int_0^1 1\cdot \mathrm{e}^x\,\mathrm{d}x = \mathrm{e} - \big(\mathrm{e} - 1\big) = 1.$$
- $J = \displaystyle\int_1^{\mathrm{e}} \ln x\,\mathrm{d}x$. Posons $u = \ln x$ ($u' = \frac{1}{x}$), $v' = 1$ ($v = x$). Alors
$$J = \Big[x\ln x\Big]_1^{\mathrm{e}} - \int_1^{\mathrm{e}} x\cdot\frac{1}{x}\,\mathrm{d}x = \mathrm{e} - \big(\mathrm{e} - 1\big) = 1.$$
- $K = \displaystyle\int_1^{\mathrm{e}} x\ln x\,\mathrm{d}x$. Posons $u = \ln x$, $v' = x$ ($v = \frac{x^2}{2}$). Alors
$$K = \left[\frac{x^2}{2}\ln x\right]_1^{\mathrm{e}} - \int_1^{\mathrm{e}} \frac{x^2}{2}\cdot\frac{1}{x}\,\mathrm{d}x = \frac{\mathrm{e}^2}{2} - \frac{1}{2}\int_1^{\mathrm{e}} x\,\mathrm{d}x = \frac{\mathrm{e}^2}{2} - \frac{1}{2}\cdot\frac{\mathrm{e}^2 - 1}{2} = \frac{\mathrm{e}^2 + 1}{4}.$$
- $L = \displaystyle\int_0^\pi x\cos x\,\mathrm{d}x$. Posons $u = x$, $v' = \cos x$ ($v = \sin x$). Alors
$$L = \Big[x\sin x\Big]_0^\pi - \int_0^\pi \sin x\,\mathrm{d}x = (0 - 0) - \big[-\cos x\big]_0^\pi = \big[\cos x\big]_0^\pi = \cos\pi - \cos 0 = -2.$$
Vérification numérique : sur $[0, \pi/2]$, $x\cos x \ge 0$ et sur $[\pi/2, \pi]$, $x\cos x \le 0$ ; la partie négative l'emporte, d'où une intégrale négative, cohérente avec $L = -2$.

> **Piège.** Ne pas oublier les bornes dans le terme $\big[uv\big]_a^b$, ni le signe « moins » devant la seconde intégrale. Écrire $u'$ et $v$ aux bons endroits (on **dérive** $u$, on **intègre** $v'$).`,
      },
      {
        title: "Erreurs fréquentes et pièges",
        body: r`- **Confondre primitive et dérivée.** $F$ est une primitive de $f$ signifie $F' = f$, et non $F = f'$. Pour vérifier une primitive, on la dérive.
- **Oublier la constante $+C$** dans une question « déterminer les primitives » ; dans une intégrale définie en revanche, la constante disparaît.
- **Écrire $\int \frac{1}{x}\,\mathrm{d}x = \ln x$ sur $\mathbb{R}$ :** $\ln x$ n'est défini que sur $]0, +\infty[$ ; sur $]-\infty, 0[$ on écrit $\ln(-x)$, et sur $\mathbb{R}^*$, $\ln|x|$. Aucune primitive n'existe sur un intervalle contenant $0$.
- **Inverser les bornes.** $\big[F(x)\big]_a^b = F(b) - F(a)$ ; on soustrait la valeur de gauche à la valeur de droite.
- **Oublier le signe moins** en intégrant $\sin x$ (primitive $-\cos x$) ou $\frac{1}{x^2}$ (primitive $-\frac{1}{x}$).
- **Primitive d'un produit.** Une primitive de $fg$ n'est pas le produit des primitives de $f$ et de $g$. Il faut faire apparaître $u'u^n$, $\frac{u'}{u}$ ou $u'\mathrm{e}^u$, ou utiliser une IPP.
- **Mal choisir $u$ et $v'$ dans une IPP.** Poser $v' = x$ et $u = \mathrm{e}^x$ dans $\int x\mathrm{e}^x\,\mathrm{d}x$ augmente le degré du polynôme et complique le calcul.
- **Oublier les bornes ou le signe dans l'IPP.** Écrire $\int_a^b uv' = [uv] - \int_a^b u'v$ sans évaluer $[uv]$ à partir des bornes d'origine.
- **Confondre intégrale et aire.** Si $f$ change de signe, l'intégrale est une aire algébrique, pas une aire géométrique.
- **Donner une aire négative.** Une aire est toujours positive : prendre la valeur absolue ou intégrer la différence dans le bon ordre.
- **Valeur moyenne : oublier de diviser par $b - a$.** $\mu = \frac{1}{b-a}\int_a^b f$, et non $\int_a^b f$.
- **Appliquer l'inégalité de la moyenne avec $a > b$** ou sans vérifier l'hypothèse $f \ge 0$ pour la positivité.

> **Réflexe.** Avant de conclure, dériver la primitive trouvée pour vérifier ; contrôler l'ordre de grandeur d'une intégrale (signe, encadrement par $m(b-a)$ et $M(b-a)$) et le sens des inégalités.`,
      },
      {
        title: "Approfondissement — niveau grands lycées (LLG / Henry-IV)",
        kind: "approfondissement",
        body: r`Les compléments suivants sortent du programme strict, mais ils sont classiques des DS des grands lycées et des concours. Chaque énoncé est accompagné d'une démonstration ou d'une méthode complète.

**A. Changement de variable.** Soient $\varphi$ une fonction dérivable à dérivée continue sur $[\alpha, \beta]$, à valeurs dans un intervalle $I$, et $f$ continue sur $I$. Alors
$$\int_{\varphi(\alpha)}^{\varphi(\beta)} f(x)\,\mathrm{d}x = \int_\alpha^\beta f\big(\varphi(t)\big)\,\varphi'(t)\,\mathrm{d}t.$$
**Preuve.** Si $F$ est une primitive de $f$ sur $I$, alors $F \circ \varphi$ a pour dérivée $f(\varphi(t))\varphi'(t)$ (dérivée d'une composée). En intégrant cette dérivée de $\alpha$ à $\beta$, on obtient $F(\varphi(\beta)) - F(\varphi(\alpha))$, qui est aussi $\int_{\varphi(\alpha)}^{\varphi(\beta)} f(x)\,\mathrm{d}x$.
**Exemple.** $\displaystyle\int_0^1 x\,\mathrm{e}^{x^2}\,\mathrm{d}x$ : posons $u = x^2$, $\mathrm{d}u = 2x\,\mathrm{d}x$. Pour $x = 0$, $u = 0$ ; pour $x = 1$, $u = 1$. Alors
$$\int_0^1 x\,\mathrm{e}^{x^2}\,\mathrm{d}x = \frac{1}{2}\int_0^1 \mathrm{e}^u\,\mathrm{d}u = \frac{\mathrm{e} - 1}{2}.$$
**Exemple.** $\displaystyle\int_1^{\mathrm{e}} \frac{\ln t}{t}\,\mathrm{d}t$ : avec $u = \ln t$, $\mathrm{d}u = \frac{\mathrm{d}t}{t}$, bornes $u(1) = 0$, $u(\mathrm{e}) = 1$ :
$$\int_1^{\mathrm{e}} \frac{\ln t}{t}\,\mathrm{d}t = \int_0^1 u\,\mathrm{d}u = \frac{1}{2}.$$

**B. Intégrations par parties répétées.** Pour un polynôme de degré $2$, on fait deux IPP.
$$\int_0^1 x^2\mathrm{e}^x\,\mathrm{d}x = \Big[x^2\mathrm{e}^x\Big]_0^1 - 2\int_0^1 x\mathrm{e}^x\,\mathrm{d}x = \mathrm{e} - 2\cdot 1 = \mathrm{e} - 2,$$
en réutilisant $\int_0^1 x\mathrm{e}^x\,\mathrm{d}x = 1$.

**Intégrale « rattrapée ».** Soit $I = \displaystyle\int_0^{\pi/2} \mathrm{e}^x\cos x\,\mathrm{d}x$. Deux IPP donnent :
$$\int_0^{\pi/2} \mathrm{e}^x\cos x\,\mathrm{d}x = \Big[\mathrm{e}^x\cos x\Big]_0^{\pi/2} + \int_0^{\pi/2} \mathrm{e}^x\sin x\,\mathrm{d}x = -1 + \left(\Big[\mathrm{e}^x\sin x\Big]_0^{\pi/2} - \int_0^{\pi/2} \mathrm{e}^x\cos x\,\mathrm{d}x\right) = \mathrm{e}^{\pi/2} - 1 - I.$$
Donc $2I = \mathrm{e}^{\pi/2} - 1$, soit $I = \frac{\mathrm{e}^{\pi/2} - 1}{2}$. On vérifie en dérivant $\frac{\mathrm{e}^x(\cos x + \sin x)}{2}$, dont la dérivée est $\frac{\mathrm{e}^x(\cos x + \sin x - \sin x + \cos x)}{2} = \mathrm{e}^x\cos x$.

**C. Suites d'intégrales.** Soit $v_n = \displaystyle\int_0^1 \frac{x^n}{1 + x}\,\mathrm{d}x$ pour $n \in \mathbb{N}$. Comme $0 \le \frac{x^n}{1+x} \le x^n$ sur $[0, 1]$,
$$0 \le v_n \le \int_0^1 x^n\,\mathrm{d}x = \frac{1}{n + 1}, \qquad \text{donc} \qquad \lim_{n \to +\infty} v_n = 0.$$
De plus $\frac{x^n + x^{n-1}}{1+x} = x^{n-1}$, donc en intégrant : $v_n + v_{n-1} = \frac{1}{n}$ pour $n \ge 1$.
Montrons que $\lim_{n \to +\infty} n\,v_n = \frac{1}{2}$. Posons $a_n = n v_n$. Alors $a_n + a_{n-1} = 1 - v_{n-1}$ (car $a_n = n v_n = 1 - n v_{n-1} = 1 - a_{n-1} - v_{n-1}$), donc $a_n + a_{n-1} \to 1$. Par ailleurs $v_n$ est décroissante ($x^n \le x^{n-1}$ sur $[0, 1]$) et $v_{n-1} - v_n = \int_0^1 \frac{x^{n-1}(1-x)}{1+x}\,\mathrm{d}x \le \int_0^1 x^{n-1}(1-x)\,\mathrm{d}x = \frac{1}{n} - \frac{1}{n+1} = \frac{1}{n(n+1)}$. Alors
$$a_n - a_{n-1} = n v_n - (n-1)v_{n-1} = n(v_n - v_{n-1}) + v_{n-1} \in \left[-\frac{1}{n+1};\, v_{n-1}\right],$$
donc $a_n - a_{n-1} \to 0$. Des deux relations $a_n + a_{n-1} \to 1$ et $a_n - a_{n-1} \to 0$ on tire $2a_n \to 1$, d'où $a_n \to \frac{1}{2}$. Ainsi $v_n \sim \frac{1}{2n}$.

**D. Intégrales généralisées (ouverture).** Lorsqu'une borne est infinie ou que la fonction n'est pas définie en une borne, on intègre sur $[a, T]$ puis on fait tendre $T$ vers la borne.
- $\displaystyle\int_1^{+\infty} \mathrm{e}^{-x}\,\mathrm{d}x = \lim_{T \to +\infty}\Big[-\mathrm{e}^{-x}\Big]_1^T = \lim_{T \to +\infty}\big(\mathrm{e}^{-1} - \mathrm{e}^{-T}\big) = \mathrm{e}^{-1}$ : l'intégrale converge.
- $\displaystyle\int_1^{+\infty} \frac{\mathrm{d}x}{x^2} = \lim_{T \to +\infty}\left[-\frac{1}{x}\right]_1^T = \lim_{T \to +\infty}\left(1 - \frac{1}{T}\right) = 1$.
- $\displaystyle\int_0^1 \ln x\,\mathrm{d}x$ : pour $\varepsilon \in ]0, 1[$, une IPP donne $\int_\varepsilon^1 \ln x\,\mathrm{d}x = [x\ln x - x]_\varepsilon^1 = -1 - \varepsilon\ln\varepsilon + \varepsilon$. Or $\lim_{\varepsilon \to 0}\varepsilon\ln\varepsilon = 0$ (croissances comparées), donc l'intégrale converge et vaut $-1$ ; l'aire correspondante vaut $1$.
En revanche $\int_1^{+\infty} \frac{\mathrm{d}x}{x} = \lim_{T \to +\infty}\ln T = +\infty$ : l'intégrale diverge.

**E. Intégrale fonction de ses deux bornes.** Si $f$ est continue et $u$, $v$ dérivables :
$$\frac{\mathrm{d}}{\mathrm{d}x}\int_{u(x)}^{v(x)} f(t)\,\mathrm{d}t = v'(x)\,f(v(x)) - u'(x)\,f(u(x)).$$
**Exemple.** $\displaystyle\frac{\mathrm{d}}{\mathrm{d}x}\int_1^{x^2} \mathrm{e}^{-t^2}\,\mathrm{d}t = 2x\,\mathrm{e}^{-x^4}$ (car $(x^2)^2 = x^4$). On retrouve le cas $u$ constant en prenant $u' = 0$.

**F. Inégalités de la moyenne renforcées.** Si $|f| \le M$ sur $[a, b]$ avec $a \le b$ : $\left|\int_a^b f\right| \le M(b-a)$. On peut souvent affiner en comparant $f$ à une fonction plus simple. **Exemple.** Encadrons $K = \int_0^1 \mathrm{e}^{x^2}\,\mathrm{d}x$. Pour tout réel $u$, $\mathrm{e}^u \ge 1 + u$, donc $\mathrm{e}^{x^2} \ge 1 + x^2$ et $K \ge \int_0^1 (1 + x^2)\,\mathrm{d}x = \frac{4}{3}$. D'autre part, sur $[0, 1]$, $x^2 \le x$, donc $\mathrm{e}^{x^2} \le \mathrm{e}^x$ et $K \le \int_0^1 \mathrm{e}^x\,\mathrm{d}x = \mathrm{e} - 1$. Ainsi
$$\frac{4}{3} \le \int_0^1 \mathrm{e}^{x^2}\,\mathrm{d}x \le \mathrm{e} - 1 \qquad (1{,}333 < K < 1{,}719).$$

**G. Lien dérivation-intégration et théorème fondamental, version condensée.** Pour $f$ continue sur $I$ et $a \in I$, $F(x) = \int_a^x f(t)\,\mathrm{d}t$ est l'unique primitive de $f$ nulle en $a$. Toute primitive de $f$ s'écrit donc $F + C$, et le théorème relie deux notions construites séparément : la dérivée (locale) et l'intégrale (globale, accumulation).

> **Conseil de travail niveau LLG.** Savoir refaire : la démonstration de $F_a' = f$, les exemples d'IPP (dont l'intégrale rattrapée), la suite $v_n$, et les encadrements d'intégrales. Le jour du DS, rédiger les hypothèses (continuité, signe, $a \le b$) avant tout calcul.`,
      },
      {
        title: "Formulaire — l'essentiel à connaître par cœur",
        kind: "formulaire",
        body: r`**Primitives usuelles** (sur un intervalle où l'expression est définie) :
- $k \mapsto kx + C$ ; $x^n \mapsto \frac{x^{n+1}}{n+1} + C$ ($n \in \mathbb{N}$) ; $\frac{1}{x^2} \mapsto -\frac{1}{x} + C$.
- $\frac{1}{x} \mapsto \ln|x| + C$ (ou $\ln x$ si $x > 0$) ; $\frac{1}{\sqrt{x}} \mapsto 2\sqrt{x} + C$.
- $\mathrm{e}^x \mapsto \mathrm{e}^x + C$ ; $\cos x \mapsto \sin x + C$ ; $\sin x \mapsto -\cos x + C$.

**Formes composées** ($u$ dérivable) :
- $u'u^n \mapsto \frac{u^{n+1}}{n+1} + C$ ; $\frac{u'}{u} \mapsto \ln|u| + C$ ; $u'\mathrm{e}^u \mapsto \mathrm{e}^u + C$ ; $\frac{u'}{\sqrt{u}} \mapsto 2\sqrt{u} + C$.

**Intégrale définie.** Pour $f$ continue sur $[a, b]$ et $F$ une primitive :
- $\int_a^b f(x)\,\mathrm{d}x = F(b) - F(a) = \Big[F(x)\Big]_a^b$ ; $\int_a^a f = 0$ ; $\int_a^b f = -\int_b^a f$.
- Variable muette : $\int_a^b f(x)\,\mathrm{d}x = \int_a^b f(t)\,\mathrm{d}t$.

**Propriétés** ($a \le b$, $f$ et $g$ continues) :
- Linéarité : $\int_a^b (\lambda f + \mu g) = \lambda\int_a^b f + \mu\int_a^b g$.
- Positivité : $f \ge 0 \implies \int_a^b f \ge 0$ ; ordre : $f \le g \implies \int_a^b f \le \int_a^b g$.
- Chasles : $\int_a^c f = \int_a^b f + \int_b^c f$ pour tous $a, b, c$.
- Inégalité de la moyenne : $m \le f \le M \implies m(b-a) \le \int_a^b f \le M(b-a)$ ; et $\left|\int_a^b f\right| \le \int_a^b |f| \le M(b-a)$ si $|f| \le M$.

**Dérivation et intégration :**
- $\frac{\mathrm{d}}{\mathrm{d}x}\int_a^x f(t)\,\mathrm{d}t = f(x)$ ; $x \mapsto \int_a^x f(t)\,\mathrm{d}t$ est l'unique primitive de $f$ nulle en $a$.
- $\frac{\mathrm{d}}{\mathrm{d}x}\int_{u(x)}^{v(x)} f(t)\,\mathrm{d}t = v'(x)f(v(x)) - u'(x)f(u(x))$.

**Aires et valeur moyenne :**
- $f \ge 0$ sur $[a, b]$ : aire $= \int_a^b f(x)\,\mathrm{d}x$ (u.a.) ; si $f \le 0$ : aire $= -\int_a^b f$.
- Entre deux courbes $f \le g$ : aire $= \int_a^b (g - f)$.
- Valeur moyenne : $\mu = \frac{1}{b-a}\int_a^b f(x)\,\mathrm{d}x$ ; si $f$ est continue, il existe $c \in [a, b]$ tel que $f(c) = \mu$.

**Intégration par parties.** Pour $u, v$ dérivables à dérivées continues :
$$\int_a^b u(x)v'(x)\,\mathrm{d}x = \Big[u(x)v(x)\Big]_a^b - \int_a^b u'(x)v(x)\,\mathrm{d}x.$$
- $P(x)\mathrm{e}^x$, $P(x)\cos x$, $P(x)\sin x$ : $u = P(x)$.
- $P(x)\ln x$ ou $\ln x$ : $u = \ln x$.

**Changement de variable (approfondissement).** $\int_{\varphi(\alpha)}^{\varphi(\beta)} f(x)\,\mathrm{d}x = \int_\alpha^\beta f(\varphi(t))\varphi'(t)\,\mathrm{d}t$ : on change aussi les bornes.`,
      },
    ],
    methods: [
      {
        title: "Déterminer une primitive",
        body: r`1. Identifier la forme de la fonction : $u'u^n$, $\frac{u'}{u}$, $u'\mathrm{e}^u$, $\frac{u'}{\sqrt{u}}$, ou fonction usuelle.
2. Choisir $u$ et calculer $u'$ ; faire apparaître le facteur $u'$ exact en ajustant par une constante multiplicative.
3. Écrire la primitive $F$ correspondante, sans oublier $+ C$.
4. Vérifier en dérivant $F$ : on doit retrouver la fonction de départ.

**Exemple.** Déterminer une primitive de $f(x) = \frac{2x + 1}{x^2 + x + 1}$ sur $\mathbb{R}$.
Le dénominateur $u = x^2 + x + 1$ a pour dérivée $u' = 2x + 1$ et $u = \left(x + \frac{1}{2}\right)^2 + \frac{3}{4} > 0$ sur $\mathbb{R}$. Donc $f = \frac{u'}{u}$ et une primitive est
$$F(x) = \ln(x^2 + x + 1) + C.$$
Vérification : $F'(x) = \frac{2x+1}{x^2+x+1} = f(x)$.`,
      },
      {
        title: "Calculer une intégrale définie",
        body: r`1. Vérifier que la fonction est continue sur le segment $[a, b]$.
2. Reconnaître la forme et déterminer une primitive $F$ (sans constante).
3. Si nécessaire, transformer l'expression : développer, linéariser, faire apparaître $u'$.
4. Écrire $\int_a^b f = \Big[F(x)\Big]_a^b = F(b) - F(a)$ et calculer la valeur exacte simplifiée.
5. Contrôler le signe et l'ordre de grandeur.

**Exemple.** Calculer $I = \int_0^1 \frac{x}{x^2 + 1}\,\mathrm{d}x$.
Sur $[0, 1]$, $u = x^2 + 1 > 0$ et $u' = 2x$, donc $\frac{x}{x^2+1} = \frac{1}{2}\frac{u'}{u}$, de primitive $\frac{1}{2}\ln(x^2 + 1)$. Ainsi
$$I = \frac{1}{2}\Big[\ln(x^2 + 1)\Big]_0^1 = \frac{1}{2}(\ln 2 - \ln 1) = \frac{\ln 2}{2}.$$
Contrôle : la fonction est positive sur $[0, 1]$ et $\le \frac{1}{2}$, donc $0 \le I \le \frac{1}{2}$ ; or $\frac{\ln 2}{2} \approx 0{,}35$, ce qui convient.`,
      },
      {
        title: "Choisir $u$ et $v'$ pour une intégration par parties",
        body: r`1. Identifier le produit : polynôme $\times$ exponentielle ou trigonométrique, ou présence de $\ln x$.
2. Prendre $u$ = facteur qui se simplifie en se dérivant ($P(x)$ ou $\ln x$) et $v'$ = facteur qu'on sait intégrer ($\mathrm{e}^x$, $\cos x$, $\sin x$, $1$, $x$).
3. Calculer $u'$ et une primitive $v$ de $v'$.
4. Appliquer $\int_a^b uv' = [uv]_a^b - \int_a^b u'v$, en gardant les mêmes bornes.
5. Répéter l'opération si le degré a baissé mais que l'intégrale restante contient encore un produit ; simplifier.

**Exemple.** Calculer $I = \int_0^1 x^2\mathrm{e}^x\,\mathrm{d}x$.
Posons $u = x^2$ ($u' = 2x$) et $v' = \mathrm{e}^x$ ($v = \mathrm{e}^x$). Alors
$$I = \Big[x^2\mathrm{e}^x\Big]_0^1 - 2\int_0^1 x\mathrm{e}^x\,\mathrm{d}x = \mathrm{e} - 2J.$$
Calculons $J = \int_0^1 x\mathrm{e}^x\,\mathrm{d}x$ avec $u = x$ ($u' = 1$), $v' = \mathrm{e}^x$ ($v = \mathrm{e}^x$) :
$$J = \Big[x\mathrm{e}^x\Big]_0^1 - \int_0^1 \mathrm{e}^x\,\mathrm{d}x = \mathrm{e} - (\mathrm{e} - 1) = 1.$$
Donc $I = \mathrm{e} - 2$. Contrôle : sur $[0, 1]$, $\mathrm{e}^x \ge 1$, donc $I \ge \int_0^1 x^2\,\mathrm{d}x = \frac{1}{3}$ ; or $\mathrm{e} - 2 \approx 0{,}718$, ce qui est cohérent.`,
      },
      {
        title: "Calculer une aire entre deux courbes",
        body: r`1. Identifier les courbes $f$ et $g$ et l'intervalle d'intégration (bornes données ou abscisses d'intersection résolvant $f(x) = g(x)$).
2. Déterminer le signe de $g - f$ sur l'intervalle pour savoir laquelle est au-dessus.
3. Écrire l'aire $\mathcal{A} = \int_a^b |g(x) - f(x)|\,\mathrm{d}x$ ; si le signe change, découper par la relation de Chasles.
4. Calculer une primitive de la différence et évaluer entre les bornes.
5. Conclure en unités d'aire.

**Exemple.** Aire du domaine compris entre la parabole $y = x^2$ et la droite $y = x$.
Intersections : $x^2 = x \iff x(x - 1) = 0 \iff x = 0$ ou $x = 1$. Sur $[0, 1]$, $x^2 \le x$ (car $x(1-x) \ge 0$), donc la droite est au-dessus. Alors
$$\mathcal{A} = \int_0^1 (x - x^2)\,\mathrm{d}x = \left[\frac{x^2}{2} - \frac{x^3}{3}\right]_0^1 = \frac{1}{2} - \frac{1}{3} = \frac{1}{6}\ \text{u.a.}$$`,
      },
      {
        title: "Calculer et interpréter une valeur moyenne",
        body: r`1. Vérifier que $f$ est continue sur $[a, b]$ et que $a < b$.
2. Calculer l'intégrale $\int_a^b f(x)\,\mathrm{d}x$ à l'aide d'une primitive.
3. Diviser par la longueur $b - a$ : $\mu = \frac{1}{b - a}\int_a^b f(x)\,\mathrm{d}x$.
4. Simplifier la valeur exacte et donner éventuellement une valeur approchée.
5. Interpréter : hauteur du rectangle de même aire, ou existence d'un $c \in [a, b]$ tel que $f(c) = \mu$ si $f$ est continue.

**Exemple.** Valeur moyenne de $f(x) = 2x$ sur $[0, 2]$.
$f$ est continue sur $[0, 2]$ et $\int_0^2 2x\,\mathrm{d}x = \Big[x^2\Big]_0^2 = 4$. Donc
$$\mu = \frac{1}{2 - 0}\cdot 4 = 2.$$
Ici $f$ est strictement croissante et $f(1) = 2 = \mu$ : la valeur moyenne est atteinte au milieu de l'intervalle.`,
      },
      {
        title: "Établir une inégalité ou un encadrement d'intégrale",
        body: r`1. Repérer l'intervalle $[a, b]$ avec $a \le b$ et vérifier la continuité.
2. Chercher un encadrement simple de $f$ sur $[a, b]$ : $m \le f \le M$, puis intégrer terme à terme.
3. Pour comparer deux intégrales, comparer les fonctions avant d'intégrer (ordre).
4. Pour une valeur absolue, utiliser $\left|\int_a^b f\right| \le \int_a^b |f|$.
5. Conclure par $m(b - a) \le \int_a^b f \le M(b - a)$ et vérifier la cohérence numérique.

**Exemple.** Montrer que $\frac{4}{3} \le \int_0^1 \mathrm{e}^{x^2}\,\mathrm{d}x \le \mathrm{e} - 1$.
Sur $[0, 1]$, la fonction $x \mapsto \mathrm{e}^{x^2}$ est continue et positive. Pour tout réel $u$, $\mathrm{e}^u \ge 1 + u$, donc $\mathrm{e}^{x^2} \ge 1 + x^2$, d'où en intégrant sur $[0, 1]$ :
$$\int_0^1 \mathrm{e}^{x^2}\,\mathrm{d}x \ge \int_0^1 (1 + x^2)\,\mathrm{d}x = \Big[x + \frac{x^3}{3}\Big]_0^1 = \frac{4}{3}.$$
D'autre part, sur $[0, 1]$, $x^2 \le x$, donc $\mathrm{e}^{x^2} \le \mathrm{e}^x$ (car $\exp$ est croissante), et
$$\int_0^1 \mathrm{e}^{x^2}\,\mathrm{d}x \le \int_0^1 \mathrm{e}^x\,\mathrm{d}x = \mathrm{e} - 1.$$
Ainsi $\frac{4}{3} \le \int_0^1 \mathrm{e}^{x^2}\,\mathrm{d}x \le \mathrm{e} - 1$ (soit environ $1{,}333 \le I \le 1{,}718$).`,
      },
      {
        title: "Étudier une fonction définie par une intégrale",
        body: r`1. Identifier les bornes (constantes ou fonctions de $x$) et vérifier la continuité de l'intégrande.
2. Dériver à l'aide du théorème fondamental : $\frac{\mathrm{d}}{\mathrm{d}x}\int_a^x f(t)\,\mathrm{d}t = f(x)$, ou la formule avec bornes variables.
3. Étudier le signe de la dérivée obtenue.
4. Dresser le tableau de variations ; calculer les valeurs remarquables (en $x = a$, l'intégrale vaut $0$).
5. Utiliser éventuellement la parité ou des encadrements pour les limites.

**Exemple.** Soit $F(x) = \int_0^x \mathrm{e}^{-t^2}\,\mathrm{d}t$ sur $\mathbb{R}$.
$F$ est dérivable et $F'(x) = \mathrm{e}^{-x^2} > 0$ pour tout $x$ : $F$ est strictement croissante sur $\mathbb{R}$. De plus $F(0) = 0$, et la fonction $t \mapsto \mathrm{e}^{-t^2}$ étant paire, $F$ est impaire : $F(-x) = \int_0^{-x}\mathrm{e}^{-t^2}\,\mathrm{d}t = -\int_0^x \mathrm{e}^{-u^2}\,\mathrm{d}u = -F(x)$. On peut montrer que $F$ est bornée : pour $x \ge 1$, $\int_0^x \mathrm{e}^{-t^2}\,\mathrm{d}t \le 1 + \int_1^x \mathrm{e}^{-t}\,\mathrm{d}t \le 1 + \mathrm{e}^{-1}$, ce qui est cohérent avec l'existence d'une limite finie en $+\infty$.`,
      },
    ],
  },
};
