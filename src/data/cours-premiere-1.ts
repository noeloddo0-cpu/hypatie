import type { CoursePack } from "./types";

const r = String.raw;

/**
 * Cours complets — Première spécialité (programme 2026, épreuve anticipée juin 2027).
 * Chapitres « Second degré » et « Suites numériques ».
 * Niveau grands lycées (LLG / Henry-IV).
 */
export const coursPremiere1: Record<string, CoursePack> = {
  "1re-second-degre": {
    objectives: [
      "Reconnaître une fonction polynôme du second degré et passer d'une forme à une autre (développée, canonique, factorisée)",
      "Établir et utiliser la forme canonique pour déterminer le sommet, l'axe de symétrie et les variations d'un trinôme",
      "Résoudre toute équation du second degré en calculant le discriminant $\\Delta = b^2 - 4ac$ et en discutant son signe",
      "Factoriser un trinôme lorsque $\\Delta \\ge 0$ et exploiter racines évidentes et relations coefficients-racines",
      "Étudier le signe d'un trinôme, dresser un tableau de signes et résoudre une inéquation du second degré ou une inéquation quotient",
      "Discuter une équation ou une inéquation dépendant d'un paramètre réel",
      "Modéliser un problème d'optimisation par un trinôme et conclure avec la forme canonique",
      "Résoudre un système ou une équation se ramenant au second degré par substitution ou changement de variable",
    ],
    sections: [
      {
        title: "Introduction : pourquoi le second degré structure toute la Première",
        body: r`Le second degré est le premier grand chapitre d'algèbre de la Première spécialité, et celui qui revient le plus souvent dans les copies de DS comme dans l'épreuve anticipée de juin 2027. Il ne s'agit pas seulement de « calculer un discriminant » : il s'agit d'apprendre à **lire une même expression sous trois formes** — développée, canonique, factorisée — et à choisir la forme la plus adaptée à la question posée.

Les grands lycées (Louis-le-Grand, Henri-IV, Stanislas…) évaluent moins la mémorisation des formules que la capacité à **conduire une discussion complète**, à traiter un paramètre sans oublier de cas, et à rédiger une modélisation. Un élève qui écrit $x_1 = \frac{-b-\sqrt\Delta}{2a}$ sans avoir vérifié $\Delta \ge 0$ ni $a \ne 0$ perd des points, même si le calcul final est juste.

**Prérequis de Seconde** : développement et factorisation (identités remarquables, dont $A^2-B^2$), résolution des équations et inéquations du premier degré, signe d'un produit ou d'un quotient, fonctions, variations, lecture graphique, et rudiments de géométrie repérée (distance, milieu, équation de droite).

**Attentes des grands lycées** : savoir démontrer la forme canonique et les formules de racines plutôt que les citer, ne jamais appliquer une formule hors de ses hypothèses, et terminer chaque question par une conclusion explicite (ensemble de solutions, extremum atteint ou non, intervalle).

**Ce que tu dois savoir faire à la fin du chapitre** : mettre tout trinôme sous forme canonique, résoudre et discuter toute équation ou inéquation du second degré, factoriser, étudier le signe, optimiser, et résoudre un système ou une équation biquarrée.`,
      },
      {
        title: "1. Fonctions polynômes du second degré et paraboles",
        kind: "cours",
        body: r`**Définition.** Une **fonction polynôme du second degré** (ou **trinôme**) est une fonction $f$ définie sur $\mathbb{R}$ par
$$f(x) = ax^2 + bx + c, \qquad a,\ b,\ c \in \mathbb{R},\quad a \ne 0.$$
Les réels $a$, $b$, $c$ sont les coefficients, $a$ est le coefficient dominant. La condition $a \ne 0$ est essentielle : si $a = 0$, la fonction est affine (voire constante) et son étude n'a rien de quadratique.

**Forme canonique.** Pour tout réel $x$,
$$ax^2 + bx + c = a\left(x + \frac{b}{2a}\right)^2 - \frac{b^2 - 4ac}{4a}.$$
**Démonstration.** On factorise par $a$ (possible car $a \ne 0$) puis on reconnaît le début d'un carré :
$$ax^2 + bx + c = a\left(x^2 + \frac{b}{a}x\right) + c = a\left[\left(x + \frac{b}{2a}\right)^2 - \frac{b^2}{4a^2}\right] + c.$$
En effet $\left(x + \frac{b}{2a}\right)^2 = x^2 + \frac{b}{a}x + \frac{b^2}{4a^2}$. En développant le crochet et en regroupant les constantes :
$$a\left(x + \frac{b}{2a}\right)^2 - \frac{b^2}{4a} + c = a\left(x + \frac{b}{2a}\right)^2 - \frac{b^2 - 4ac}{4a}.$$
On note $\alpha = -\frac{b}{2a}$ et $\beta = -\frac{b^2-4ac}{4a} = f(\alpha)$. La **forme canonique** est donc
$$f(x) = a(x - \alpha)^2 + \beta, \qquad \alpha = -\frac{b}{2a}, \qquad \beta = f(\alpha).$$

**Conséquences graphiques.** Dans un repère orthonormé, la courbe de $f$ est une **parabole** :
- de **sommet** $S(\alpha\,;\beta)$, atteint en $x = \alpha$ ;
- d'**axe de symétrie** la droite verticale d'équation $x = \alpha$ : pour tout $h \in \mathbb{R}$, $f(\alpha + h) = f(\alpha - h)$ ;
- tournée **vers le haut** si $a > 0$, **vers le bas** si $a < 0$.

**Variations et extremum.** Puisque $a(x-\alpha)^2$ est du signe de $a$ et s'annule en $x = \alpha$ :
- si $a > 0$, $f$ est strictement décroissante sur $]-\infty\,;\alpha]$ et strictement croissante sur $[\alpha\,;+\infty[$ ; $f$ admet un **minimum global** égal à $\beta$, atteint en $\alpha$ ;
- si $a < 0$, $f$ est strictement croissante sur $]-\infty\,;\alpha]$ et strictement décroissante sur $[\alpha\,;+\infty[$ ; $f$ admet un **maximum global** égal à $\beta$, atteint en $\alpha$.

**Exemple résolu.** $f(x) = 2x^2 - 8x + 5$. Ici $a = 2$, $b = -8$, $\alpha = -\frac{-8}{4} = 2$ et $\beta = f(2) = 8 - 16 + 5 = -3$, donc
$$f(x) = 2(x-2)^2 - 3.$$
Le sommet est $S(2\,;-3)$, l'axe est $x = 2$, le minimum vaut $-3$ atteint en $x = 2$. Comme $a = 2 > 0$, la parabole est tournée vers le haut. On vérifie en développant : $2(x-2)^2 - 3 = 2x^2 - 8x + 8 - 3 = 2x^2 - 8x + 5$.

**Exemple.** $g(x) = -x^2 + 4x + 1 = -(x-2)^2 + 5$ : sommet $S(2\,;5)$, maximum $5$ en $x = 2$, parabole tournée vers le bas.

> **Erreur classique.** Écrire $f(x) = a(x-\alpha)^2 + \beta$ avec $\alpha = \frac{b}{2a}$ au lieu de $-\frac{b}{2a}$. Vérification sûre : $\alpha$ est l'abscisse qui annule $x - \alpha$ dans la parenthèse, et $\beta = f(\alpha)$.`,
      },
      {
        title: "2. Équations du second degré : discriminant et résolution",
        kind: "cours",
        body: r`On considère l'équation $ax^2 + bx + c = 0$ avec $a \ne 0$. On appelle **discriminant** le réel
$$\Delta = b^2 - 4ac.$$

**Théorème (résolution).** Avec les notations précédentes :
- si $\Delta > 0$, l'équation admet **deux solutions distinctes**
$$x_1 = \frac{-b - \sqrt\Delta}{2a}, \qquad x_2 = \frac{-b + \sqrt\Delta}{2a};$$
- si $\Delta = 0$, l'équation admet **une solution double** $x_0 = -\frac{b}{2a}$ ;
- si $\Delta < 0$, l'équation n'admet **aucune solution réelle**.

**Démonstration.** La forme canonique donne, pour tout réel $x$,
$$ax^2 + bx + c = a\left[\left(x + \frac{b}{2a}\right)^2 - \frac{\Delta}{4a^2}\right].$$
Comme $a \ne 0$, l'équation $ax^2+bx+c = 0$ équivaut à
$$\left(x + \frac{b}{2a}\right)^2 = \frac{\Delta}{4a^2}.$$
Le membre de gauche est un carré, donc positif ou nul ; le membre de droite a le signe de $\Delta$ (car $4a^2 > 0$).
- Si $\Delta < 0$, l'égalité est impossible.
- Si $\Delta = 0$, elle équivaut à $x + \frac{b}{2a} = 0$, d'où l'unique solution $x_0 = -\frac{b}{2a}$.
- Si $\Delta > 0$, elle équivaut à $x + \frac{b}{2a} = \pm\frac{\sqrt\Delta}{2|a|}$. Or $\frac{1}{2|a|} = \pm\frac{1}{2a}$ selon le signe de $a$, et l'écriture $x = \frac{-b \pm \sqrt\Delta}{2a}$ regroupe les deux possibilités. On obtient bien deux solutions distinctes car $\sqrt\Delta > 0$.

**Exemples résolus.**
- $2x^2 - 5x + 2 = 0$ : $\Delta = (-5)^2 - 4 \times 2 \times 2 = 25 - 16 = 9 > 0$, donc $x_1 = \frac{5-3}{4} = \frac12$ et $x_2 = \frac{5+3}{4} = 2$.
- $x^2 - 6x + 9 = 0$ : $\Delta = 36 - 36 = 0$, solution double $x_0 = 3$ (on reconnaît $(x-3)^2 = 0$).
- $x^2 + x + 1 = 0$ : $\Delta = 1 - 4 = -3 < 0$, aucune solution réelle.

**Cas particuliers utiles.** Si $b = 0$, l'équation $ax^2 + c = 0$ s'écrit $x^2 = -\frac{c}{a}$ : elle admet deux solutions $\pm\sqrt{-\frac{c}{a}}$ si $ac < 0$, la solution double $0$ si $c = 0$, aucune si $ac > 0$. Si $c = 0$, l'équation $x(ax+b) = 0$ a pour solutions $0$ et $-\frac{b}{a}$ : **ne jamais diviser par $x$**, ce qui perdrait la solution $0$.

**Coefficient $b$ pair.** Si $b = 2b'$, alors $\Delta = 4(b'^2 - ac)$. En posant $\Delta' = b'^2 - ac$, les solutions sont $x = \frac{-b' \pm \sqrt{\Delta'}}{a}$ : cela simplifie les calculs mais ne change pas la nature des solutions, car $\Delta$ et $\Delta'$ ont le même signe.

> **Remarque.** Les formules ne s'appliquent qu'à une équation réellement du second degré. Face à $(m-1)x^2 + 2x + 1 = 0$, il faut d'abord traiter à part le cas $m = 1$, où l'équation devient du premier degré.`,
      },
      {
        title: "3. Factorisation, racines et relations coefficients-racines",
        kind: "cours",
        body: r`**Théorème (factorisation).** Si le trinôme $f(x) = ax^2 + bx + c$ ($a \ne 0$) admet deux racines réelles $x_1$ et $x_2$ (distinctes ou confondues), alors
$$f(x) = a(x - x_1)(x - x_2) \quad \text{pour tout réel } x.$$
Réciproquement, si $\Delta < 0$, le trinôme n'admet aucune racine réelle et ne peut pas être factorisé en produit de deux facteurs du premier degré réels.

**Démonstration.** Si $\Delta \ge 0$, on a $x_1 + x_2 = -\frac{b}{a}$ et $x_1x_2 = \frac{c}{a}$ (voir ci-dessous). En développant :
$$a(x-x_1)(x-x_2) = a\left[x^2 - (x_1+x_2)x + x_1x_2\right] = a\left(x^2 + \frac{b}{a}x + \frac{c}{a}\right) = ax^2 + bx + c.$$
Le cas $\Delta < 0$ résulte du théorème de résolution : un produit $a(x-x_1)(x-x_2)$ s'annule en $x = x_1$ ou $x = x_2$, donc l'absence de racine interdit une telle écriture.

**Relations coefficients-racines (formules de Viète).** Lorsque $\Delta \ge 0$ :
$$S = x_1 + x_2 = -\frac{b}{a}, \qquad P = x_1x_2 = \frac{c}{a}.$$
**Vérification directe.** $x_1 + x_2 = \frac{-b-\sqrt\Delta + (-b+\sqrt\Delta)}{2a} = \frac{-2b}{2a} = -\frac{b}{a}$ et
$$x_1x_2 = \frac{(-b)^2 - (\sqrt\Delta)^2}{4a^2} = \frac{b^2 - (b^2 - 4ac)}{4a^2} = \frac{4ac}{4a^2} = \frac{c}{a}.$$
Les formules restent valables pour une racine double.

**Racines évidentes.** On remplace $x$ par $1$ ou $-1$ :
$$a + b + c = 0 \implies x_1 = 1 \text{ est racine et } x_2 = \frac{c}{a};\qquad a - b + c = 0 \implies x_1 = -1 \text{ est racine et } x_2 = -\frac{c}{a}.$$
En effet, si $a + b + c = 0$, alors $f(1) = 0$, et le produit $x_1x_2 = \frac{c}{a}$ donne l'autre racine $\frac{c}{a}$.

**Exemple résolu.** Factoriser $3x^2 - 7x + 2$. On calcule $\Delta = 49 - 24 = 25 = 5^2$, d'où $x_1 = \frac{7-5}{6} = \frac13$ et $x_2 = \frac{7+5}{6} = 2$. Ainsi
$$3x^2 - 7x + 2 = 3\left(x - \frac13\right)(x - 2) = (3x - 1)(x - 2).$$
On vérifie : $(3x-1)(x-2) = 3x^2 - 6x - x + 2 = 3x^2 - 7x + 2$, et $S = \frac13 + 2 = \frac73 = -\frac{-7}{3}$, $P = \frac23 = \frac{2}{3}$.

**Exemple (racine évidente).** $f(x) = 2x^2 + 4x - 6$ : $a - b + c = 2 - 4 - 6 = -8 \ne 0$ ; $a + b + c = 2 + 4 - 6 = 0$, donc $1$ est racine et l'autre racine vaut $\frac{c}{a} = -3$. Ainsi $f(x) = 2(x-1)(x+3)$.

**Contre-exemple.** $x^2 + x + 1$ ne se factorise pas dans $\mathbb{R}$ car $\Delta = -3 < 0$ : c'est un carré « déguisé » non factorisable, $x^2+x+1 = \left(x+\frac12\right)^2 + \frac34 > 0$ pour tout réel $x$.

> **Attention.** Dans $a(x-x_1)(x-x_2)$, le coefficient $a$ ne doit jamais être oublié : $2x^2-5x+2 = 2\left(x-\frac12\right)(x-2)$, et non $\left(x-\frac12\right)(x-2)$.`,
      },
      {
        title: "4. Signe d'un trinôme et inéquations du second degré",
        kind: "cours",
        body: r`**Théorème (signe d'un trinôme).** Soit $f(x) = ax^2 + bx + c$ avec $a \ne 0$.
- Si $\Delta < 0$, $f(x)$ garde le signe de $a$ pour tout réel $x$ (et ne s'annule jamais).
- Si $\Delta = 0$, $f(x)$ garde le signe de $a$ pour tout $x \ne x_0$, et $f(x_0) = 0$.
- Si $\Delta > 0$, avec $x_1 < x_2$ : $f(x)$ est du signe de $a$ sur $]-\infty\,;x_1[$ et sur $]x_2\,;+\infty[$, du signe opposé à celui de $a$ sur $]x_1\,;x_2[$, et s'annule en $x_1$ et $x_2$.

**Démonstration.** D'après la factorisation, $f(x) = a(x-x_1)(x-x_2)$ si $\Delta > 0$. Le signe d'un produit de réels est donné par la règle des signes : $x - x_1 > 0$ pour $x > x_1$, $x - x_2 > 0$ pour $x > x_2$. Pour $x < x_1 < x_2$, les deux facteurs sont négatifs, leur produit est positif, donc $f(x)$ a le signe de $a$. Pour $x_1 < x < x_2$, un facteur est positif et l'autre négatif, donc $f(x)$ a le signe opposé à $a$. Pour $x > x_2$, les deux facteurs sont positifs, donc $f(x)$ a le signe de $a$. Si $\Delta = 0$, $f(x) = a(x-x_0)^2$ et $(x-x_0)^2 > 0$ pour $x \ne x_0$. Si $\Delta < 0$, la forme canonique $f(x) = a\left[\left(x+\frac{b}{2a}\right)^2 + \frac{-\Delta}{4a^2}\right]$ montre que le crochet est strictement positif, donc $f(x)$ a le signe de $a$.

**Méthode de résolution d'une inéquation.**
1. Tout ramener dans le membre de gauche pour obtenir $ax^2 + bx + c \le 0$ (ou $<$, $\ge$, $>$).
2. Calculer $\Delta$ et, si $\Delta \ge 0$, les racines réelles rangées dans l'ordre croissant.
3. Dresser le tableau de signes en appliquant la règle « signe de $a$ à l'extérieur des racines, signe opposé à l'intérieur » (si $\Delta > 0$).
4. Lire les intervalles solutions en respectant le sens des inégalités et l'appartenance des racines.

**Exemple résolu.** Résoudre $-2x^2 + 5x - 2 > 0$. On a $\Delta = 25 - 16 = 9$, racines : $x_1 = \frac{-5-3}{-4} = 2$ et $x_2 = \frac{-5+3}{-4} = \frac12$. Comme $a = -2 < 0$, le trinôme est positif **entre** les racines (signe opposé à $a$ à l'intérieur) : $S = \left]\frac12\,;\,2\right[$. Vérification : pour $x = 1$, $-2 + 5 - 2 = 1 > 0$.

**Exemple.** Résoudre $x^2 - x - 6 \le 0$. Les racines sont $-2$ et $3$ ($\Delta = 25$), $a = 1 > 0$, donc le trinôme est négatif ou nul entre les racines : $S = [-2\,;\,3]$.

**Exemple ($\Delta < 0$).** Résoudre $2x^2 - 4x + 5 > 0$. $\Delta = 16 - 40 = -24 < 0$ et $a = 2 > 0$, donc le trinôme est strictement positif pour tout réel $x$ : $S = \mathbb{R}$. L'inéquation $2x^2 - 4x + 5 < 0$ a pour ensemble de solutions $\varnothing$.

**Inéquation produit ou quotient.** Pour $\frac{x^2 - 3x + 2}{x - 3} \le 0$, on factorise le numérateur : $x^2-3x+2 = (x-1)(x-3)$. L'expression $\frac{(x-1)(x-3)}{x-3}$ n'est définie que pour $x \ne 3$ ; sur cet ensemble, elle est du signe de $x - 1$. Donc l'inéquation équivaut à $x - 1 \le 0$ **et** $x \ne 3$, soit $S = ]-\infty\,;\,1]$. (Sans simplifier, le tableau de signes donne le même résultat et fait apparaître la valeur interdite $3$.) En général, on étudie le signe de chaque facteur, on place une double barre sous les valeurs interdites et on lit les intervalles.

> **Erreur classique.** Écrire « $x^2 - x - 6 \le 0 \iff x \le 3$ ou $x \le -2$ » : la solution est un intervalle fermé unique $[-2\,;\,3]$, pas une réunion. Penser à vérifier le signe en un point de chaque intervalle.`,
      },
      {
        title: "5. Équations et inéquations avec paramètre",
        kind: "cours",
        body: r`Un **paramètre** est un réel $m$ (ou $k$, $a$…) que l'on ne cherche pas à déterminer, mais pour lequel on étude le nombre et le signe des solutions. La règle d'or est de **discuter selon les valeurs du paramètre**, en particulier :
- le coefficient dominant peut s'annuler : l'équation dégénère en équation du premier degré ;
- le signe du discriminant dépend du paramètre ;
- pour une inéquation, le signe du coefficient dominant et l'ordre des racines peuvent dépendre du paramètre.

**Exemple résolu (équation).** Discuter, selon $m \in \mathbb{R}$, le nombre de solutions de
$$(m-1)x^2 + 2x + 1 = 0.$$
- Cas $m = 1$ : l'équation devient $2x + 1 = 0$, une unique solution $x = -\frac12$.
- Cas $m \ne 1$ : c'est une équation du second degré de discriminant $\Delta = 2^2 - 4(m-1)\times 1 = 8 - 4m = 4(2-m)$. Il est du signe de $2 - m$.
  - Si $m > 2$, $\Delta < 0$ : aucune solution réelle.
  - Si $m = 2$, $\Delta = 0$ : solution double $x_0 = -\frac{2}{2(m-1)} = -\frac{2}{2} = -1$.
  - Si $m < 2$ et $m \ne 1$, $\Delta > 0$ : deux solutions distinctes $x = \frac{-2 \pm 2\sqrt{2-m}}{2(m-1)} = \frac{-1 \pm \sqrt{2-m}}{m-1}$.
Conclusion : une solution pour $m = 1$ ; deux solutions pour $m \in ]-\infty\,;1[ \cup ]1\,;2[$ ; une solution double pour $m = 2$ ; aucune solution pour $m \in ]2\,;+\infty[$.

**Exemple résolu (inéquation).** Résoudre $x^2 - 2mx + m^2 - 1 \le 0$. On remarque que $x^2 - 2mx + m^2 = (x-m)^2$, donc l'inéquation s'écrit $(x-m)^2 - 1 \le 0$, c'est-à-dire $|x - m| \le 1$, ou encore
$$m - 1 \le x \le m + 1.$$
L'ensemble des solutions est $[m-1\,;\,m+1]$ pour toute valeur de $m$. On peut aussi calculer $\Delta = 4m^2 - 4(m^2-1) = 4 > 0$ et les racines $m-1$ et $m+1$.

**Exemple (racines de signes donnés).** Pour quelles valeurs de $m$ l'équation $x^2 - (m+1)x + 1 = 0$ admet-elle deux racines réelles distinctes positives ? On calcule $\Delta = (m+1)^2 - 4 = m^2 + 2m - 3 = (m-1)(m+3)$. Il faut $\Delta > 0$, soit $m < -3$ ou $m > 1$. De plus, la somme $S = m+1$ et le produit $P = 1$ sont les deux racines : $P = 1 > 0$ donc les racines sont de même signe, et comme $S > 0$, elles sont toutes deux positives. $\Delta > 0$ et $m > 1$ donnent $m > 1$. Réciproquement, pour $m > 1$, $\Delta > 0$, $S > 0$, $P > 0$, donc les deux racines sont réelles distinctes et positives. Conclusion : $m \in ]1\,;+\infty[$.

> **Méthode.** Toujours séparer le cas « le coefficient de $x^2$ s'annule » du cas « il ne s'annule pas ». Une réponse qui oublie $m = 1$ est incomplète.`,
      },
      {
        title: "6. Optimisation et modélisation par le second degré",
        kind: "cours",
        body: r`La forme canonique $f(x) = a(x-\alpha)^2 + \beta$ donne immédiatement le maximum ($a<0$) ou le minimum ($a>0$) d'une grandeur modélisée par un trinôme. C'est l'outil de référence pour les problèmes d'optimisation de Première.

**Démarche générale.**
1. Choisir une inconnue $x$ et **préciser son intervalle** de variation (longueur positive, nombre d'objets entier, etc.).
2. Exprimer la grandeur à optimiser $G(x)$ en fonction de $x$, à l'aide des contraintes de l'énoncé.
3. Reconnaître un trinôme, le mettre sous forme canonique et vérifier que $\alpha$ appartient à l'intervalle d'étude.
4. Conclure : valeur optimale et valeur de $x$ correspondante ; si $\alpha$ est hors de l'intervalle, l'extremum est atteint au bord (la fonction y est monotone).

**Exemple résolu (enclos).** Un enclos rectangulaire est adossé à un mur ; il utilise $20$ mètres de grillage pour les trois autres côtés. Quelle aire maximale peut-il atteindre ?
Soit $x > 0$ la largeur perpendiculaire au mur. La longueur parallèle au mur vaut $20 - 2x$, qui doit être positive : $0 < x < 10$. L'aire est
$$A(x) = x(20 - 2x) = -2x^2 + 20x = -2(x-5)^2 + 50.$$
Comme $a = -2 < 0$, $A$ admet un maximum égal à $50$ atteint en $x = 5$. On vérifie $5 \in ]0\,;\,10[$ et la longueur vaut alors $20 - 10 = 10$. L'aire maximale est donc $50\,\text{m}^2$, pour un rectangle de $5$ m sur $10$ m.

**Exemple résolu (bénéfice).** Une entreprise fabrique $x$ objets ($x \in [0\,;\,20]$) et dégage un bénéfice (en centaines d'euros) modélisé par $B(x) = -x^2 + 20x - 36$. Alors
$$B(x) = -(x^2 - 20x) - 36 = -(x-10)^2 + 100 - 36 = -(x-10)^2 + 64.$$
Le bénéfice maximal est $64$ centaines d'euros, soit $6400$ €, atteint pour $x = 10$ objets. Le bénéfice est positif ou nul lorsque $-(x-10)^2 + 64 \ge 0$, c'est-à-dire $|x-10| \le 8$, soit $x \in [2\,;\,18]$ (en effet $B(x) = -(x-2)(x-18)$).

**Exemple (deux nombres de somme donnée).** Parmi tous les couples de réels $x$ et $y$ tels que $x + y = 10$, le produit $P(x) = x(10-x) = -x^2 + 10x = 25 - (x-5)^2$ est maximal lorsque $x = 5$, et vaut $25$. Le minimum n'existe pas sur $\mathbb{R}$ ( $P(x)$ tend vers $-\infty$ quand $x$ tend vers $+\infty$).

> **Erreur classique.** Donner le maximum de $f(x) = x^2 - 4x + 1$ sur $[0\,;\,1]$ en disant que le sommet est en $x = 2$ : $2 \notin [0\,;\,1]$, la fonction est décroissante sur cet intervalle, donc le maximum sur $[0\,;\,1]$ est $f(0) = 1$ et le minimum $f(1) = -2$. Toujours vérifier l'appartenance du sommet à l'intervalle.`,
      },
      {
        title: "7. Systèmes, équations biquarrées et changements de variable",
        kind: "cours",
        body: r`**Système $x + y = S$, $xy = P$.** Si deux réels $x$ et $y$ ont pour somme $S$ et pour produit $P$, alors ils sont les deux racines (éventuellement confondues) de
$$t^2 - S t + P = 0.$$
En effet, $t^2 - (x+y)t + xy = (t-x)(t-y)$. Ce système admet donc des solutions réelles si et seulement si $\Delta = S^2 - 4P \ge 0$ : les solutions sont les couples $(t_1\,;t_2)$ et $(t_2\,;t_1)$.

**Exemple résolu.** Résoudre $x + y = 7$ et $x^2 + y^2 = 25$. On écrit $x^2 + y^2 = (x+y)^2 - 2xy = 49 - 2xy$, donc $xy = \frac{49-25}{2} = 12$. Les réels $x$ et $y$ sont les racines de $t^2 - 7t + 12 = 0$, c'est-à-dire $t = 3$ et $t = 4$. Les solutions sont $(3\,;\,4)$ et $(4\,;\,3)$.

**Système par substitution.** Pour résoudre $\begin{cases} y = x + 1 \\ x^2 + y^2 = 5 \end{cases}$, on substitue : $x^2 + (x+1)^2 = 5$, soit $2x^2 + 2x - 4 = 0$, $x^2 + x - 2 = 0$, de racines $1$ et $-2$. Les couples solutions sont $(1\,;\,2)$ et $(-2\,;\,-1)$.

**Équation biquarrée.** Une équation du type $ax^4 + bx^2 + c = 0$ se ramène au second degré par le changement de variable $X = x^2$, avec la contrainte $X \ge 0$. On résout $aX^2 + bX + c = 0$, puis pour chaque racine $X \ge 0$ on tire $x = \pm\sqrt X$ ; toute racine $X < 0$ est rejetée.

**Exemple résolu.** Résoudre $x^4 - 5x^2 + 4 = 0$. On pose $X = x^2 \ge 0$ : $X^2 - 5X + 4 = 0$, de racines $X = 1$ et $X = 4$, toutes deux positives. Donc $x^2 = 1$ ou $x^2 = 4$, d'où $S = \{-2\,;\,-1\,;\,1\,;\,2\}$.

**Exemple avec racine négative.** $x^4 + x^2 - 6 = 0$ : $X^2 + X - 6 = 0$ a pour racines $2$ et $-3$. Seule $X = 2$ est acceptable, d'où $x = \pm\sqrt2$ et $S = \{-\sqrt2\,;\sqrt2\}$.

**Changement de variable affine.** Pour résoudre $(x+1)^2 - 3(x+1) + 2 = 0$, on pose $X = x + 1$. Alors $X^2 - 3X + 2 = 0$, soit $X = 1$ ou $X = 2$, d'où $x = 0$ ou $x = 1$. Le changement de variable ne modifie pas l'ensemble des solutions tant que la correspondance $x \mapsto X$ est bijective. Avec une racine carrée, $X = \sqrt x$ impose $x \ge 0$ et $X \ge 0$ : ainsi $\sqrt x^{\,2}$ doit être vérifié sur les solutions trouvées, par exemple $(\sqrt x)^2 - 3\sqrt x + 2 = 0$ donne $X = 1$ ou $2$, puis $x = 1$ ou $4$, qui conviennent bien.

> **Erreur classique.** Oublier la contrainte $X \ge 0$ dans une équation biquarrée et accepter $x = \pm\sqrt{-3}$. Écrire aussi $x^2 = 4 \iff x = 2$ : il manque la solution $-2$.`,
      },
      {
        title: "8. Position relative, signe et lecture graphique",
        kind: "cours",
        body: r`Étudier la **position relative** de la parabole d'équation $y = ax^2 + bx + c$ et de la droite $y = mx + p$ revient à étudier le signe de
$$d(x) = (ax^2 + bx + c) - (mx + p) = ax^2 + (b-m)x + (c-p).$$
- $d(x) = 0$ donne les abscisses des points d'intersection : deux points si $\Delta > 0$, un point (tangence) si $\Delta = 0$, aucun si $\Delta < 0$.
- $d(x) > 0$ signifie que la parabole est strictement au-dessus de la droite ; $d(x) < 0$, qu'elle est strictement en dessous.

**Exemple résolu.** Parabole $y = x^2 - 2x + 3$ et droite $y = x + 1$. On calcule
$$d(x) = x^2 - 2x + 3 - (x + 1) = x^2 - 3x + 2 = (x-1)(x-2).$$
La parabole coupe la droite aux points d'abscisses $1$ et $2$, soit $A(1\,;\,2)$ et $B(2\,;\,3)$. Comme $d(x) > 0$ sur $]-\infty\,;\,1[ \cup ]2\,;+\infty[$, la parabole est au-dessus de la droite sur ces intervalles, et en dessous sur $]1\,;\,2[$.

**Exemple (tangente).** Parabole $y = x^2$ et droite $y = 2x - 1$ : $d(x) = x^2 - 2x + 1 = (x-1)^2 \ge 0$, avec égalité seulement en $x = 1$. La droite est tangente à la parabole au point $(1\,;\,1)$ et la parabole reste au-dessus.

**Exemple (aucune intersection).** Parabole $y = x^2 + 1$ et droite $y = x - 1$ : $d(x) = x^2 - x + 2$, $\Delta = 1 - 8 = -7 < 0$ et $a = 1 > 0$, donc $d(x) > 0$ pour tout $x$ : la parabole est strictement au-dessus de la droite.

**Position relative de deux paraboles.** On étudie de même le signe de la différence, qui est un trinôme si les coefficients de $x^2$ diffèrent. Par exemple $y = x^2$ et $y = 2x^2 - 1$ : $2x^2 - 1 - x^2 = x^2 - 1 = (x-1)(x+1)$ ; la seconde parabole est au-dessus à l'extérieur de $[-1\,;\,1]$ et en dessous à l'intérieur ; elles se coupent en $(1\,;\,1)$ et $(-1\,;\,1)$.

**Lecture graphique et nombre de solutions.** Le nombre de solutions de l'équation $f(x) = k$ est le nombre de points d'intersection de la parabole $y = f(x)$ avec la droite horizontale $y = k$. Si $f(x) = a(x-\alpha)^2 + \beta$ avec $a > 0$ : aucune solution si $k < \beta$, une solution double si $k = \beta$, deux solutions distinctes si $k > \beta$ (et solution(s) symétrique(s) par rapport à $x = \alpha$). Pour $a < 0$, les rôles s'inversent : deux solutions si $k < \beta$, une si $k = \beta$, aucune si $k > \beta$.

**Application.** Pour $f(x) = 2(x-2)^2 - 3$, le minimum est $-3$ : l'équation $f(x) = k$ admet deux solutions si $k > -3$, une seule si $k = -3$ ($x = 2$), aucune si $k < -3$. Pour $k = 5$ : $2(x-2)^2 - 3 = 5 \iff (x-2)^2 = 4 \iff x = 0$ ou $x = 4$, ce qui est cohérent avec la symétrie $x = 2$ (les solutions sont $2 \pm 2$).

> **Remarque.** Graphiquement, une parabole et une droite peuvent se couper en deux points, être tangentes en un point, ou ne pas se couper : trois situations seulement, qui correspondent aux trois signes de $\Delta$.`,
      },
      {
        title: "Erreurs fréquentes et pièges",
        body: r`- **Oublier la condition $a \ne 0$.** $f(x) = ax^2 + bx + c$ n'est du second degré que si $a \ne 0$ ; dans une équation avec paramètre, traiter à part le cas où le coefficient de $x^2$ s'annule.
- **Se tromper de signe dans $\alpha$.** $\alpha = -\frac{b}{2a}$ : pour $f(x) = 2x^2 - 8x + 5$, $\alpha = \frac{8}{4} = 2$. Le sommet vérifie toujours $\beta = f(\alpha)$.
- **Appliquer les formules de racines avec $\Delta < 0$.** On n'écrit jamais $\sqrt\Delta$ pour $\Delta < 0$ dans $\mathbb{R}$ : on conclut d'abord « aucune solution réelle ».
- **Oublier le facteur $a$ dans la factorisation.** $2x^2 - 5x + 2 = 2\left(x-\frac12\right)(x-2)$ et non $\left(x-\frac12\right)(x-2)$.
- **Confondre signe de $a$ et signe du trinôme.** Si $\Delta > 0$ et $a > 0$, le trinôme est positif à l'extérieur des racines et **négatif** entre les racines.
- **Inverser les bornes d'un intervalle solution.** L'ensemble solution d'une inéquation du second degré est en général une réunion d'intervalles ou un intervalle unique ; on vérifie en testant une valeur.
- **Oublier les valeurs interdites.** Dans une inéquation quotient, le dénominateur doit être non nul : double barre dans le tableau de signes et crochet ouvert à la valeur interdite.
- **Croire que la solution est l'intervalle entre les racines quand $a < 0$.** Pour $a < 0$, le trinôme est positif entre les racines et négatif à l'extérieur.
- **Optimisation sans intervalle.** Toujours préciser l'intervalle de la variable et vérifier que $\alpha$ y appartient ; sinon l'extremum est au bord.
- **Oublier la contrainte $X \ge 0$** dans une équation biquarrée, ou écrire $x^2 = 4 \iff x = 2$ en oubliant $-2$.
- **Confondre coefficient dominant et coefficient du terme linéaire.** Dans $-x^2 + 4x - 1$, $a = -1$ : la parabole est tournée vers le bas.
- **Rédiger sans conclusion.** Terminer par « $S = \dots$ » ou « l'aire maximale vaut $\dots$ atteinte pour $\dots$ ».

> **Réflexe.** Avant de rendre, relire chaque formule avec ses hypothèses : $a \ne 0$ ? $\Delta \ge 0$ ? valeur interdite écartée ? $\alpha$ dans l'intervalle ?`,
      },
      {
        title: "Approfondissement — niveau grands lycées (LLG / Henry-IV)",
        kind: "approfondissement",
        body: r`Les compléments suivants dépassent parfois le programme strict, mais ils sont classiques aux concours et dans les DS des grands lycées. Chaque résultat est démontré.

**A. Discriminant réduit.** Si $b = 2b'$, alors $\Delta = 4\Delta'$ avec $\Delta' = b'^2 - ac$. Les racines s'écrivent $x = \frac{-b' \pm \sqrt{\Delta'}}{a}$. *Exemple.* $3x^2 - 4x + 1 = 0$ : $b' = -2$, $\Delta' = 4 - 3 = 1$, donc $x = \frac{2 \pm 1}{3}$, soit $x_1 = \frac13$ et $x_2 = 1$. Cette écriture divise par $2$ tous les calculs sans changer le signe.

**B. Inégalités démontrées par la forme canonique.** Pour tous réels $a, b, c$,
$$a^2 + b^2 + c^2 - ab - bc - ca = \frac12\left[(a-b)^2 + (b-c)^2 + (c-a)^2\right] \ge 0,$$
donc $a^2 + b^2 + c^2 \ge ab + bc + ca$, avec égalité si et seulement si $a = b = c$. Même idée : pour $x > 0$, $x + \frac1x - 2 = \left(\sqrt x - \frac{1}{\sqrt x}\right)^2 \ge 0$, donc $x + \frac1x \ge 2$ avec égalité en $x = 1$.

**C. Signe des racines.** Si $\Delta > 0$, $S = x_1 + x_2$ et $P = x_1x_2$ permettent de déterminer les signes : les deux racines sont strictement positives si et seulement si $S > 0$ et $P > 0$ ; strictement négatives si et seulement si $S < 0$ et $P > 0$. Si $P < 0$, les racines sont de signes contraires (et $\Delta = S^2 - 4P > 0$ est automatiquement strict). Enfin $P = 0$ signifie qu'une racine est nulle.

**D. Factorisation et racines rationnelles.** Soit $f(x) = ax^2 + bx + c$ à coefficients entiers. Si $\Delta$ n'est pas un carré parfait dans $\mathbb{Z}$, les racines sont irrationnelles. *Exemple.* $x^2 + x - 1$ : $\Delta = 5$, racines $\frac{-1 \pm \sqrt5}{2}$ (le nombre d'or), irrationnelles.

**E. Un trinôme avec paramètre, discussion complète.** Discuter le signe de $f_m(x) = x^2 - (m+1)x + 1$ selon $m$. On a $\Delta = (m-1)(m+3)$. Si $-3 < m < 1$, $\Delta < 0$ et $f_m(x) > 0$ pour tout réel $x$ (car $a = 1 > 0$). Si $m = 1$ ou $m = -3$, $\Delta = 0$ et $f_m(x) \ge 0$ avec annulation en $x = \frac{m+1}{2}$. Si $m < -3$ ou $m > 1$, $\Delta > 0$ et $f_m$ s'annule en deux racines distinctes $x_{1,2} = \frac{m+1 \pm \sqrt{(m-1)(m+3)}}{2}$ ; il est positif à l'extérieur de $[x_1\,;\,x_2]$ et négatif à l'intérieur. Ce type de discussion, mené avec un tableau de cas selon $m$, est un grand classique des DS.

**F. Extremum sur un intervalle fermé.** Pour $f(x) = a(x-\alpha)^2 + \beta$ sur $[u\,;\,v]$ : si $\alpha \in [u\,;\,v]$, l'extremum global de $f$ sur $\mathbb{R}$ est atteint dans l'intervalle ; sinon $f$ est monotone sur $[u\,;\,v]$ et ses extremums sont $f(u)$ et $f(v)$. *Exemple.* $f(x) = x^2 - 4x + 1 = (x-2)^2 - 3$ sur $[0\,;\,3]$ : $2 \in [0\,;\,3]$, donc minimum $f(2) = -3$ ; le maximum est $\max(f(0)\,;\,f(3)) = \max(1\,;\,-2) = 1$, atteint en $0$.

**G. Racines d'un trinôme et suite de Fibonacci (ouverture).** Les suites vérifiant $u_{n+2} = u_{n+1} + u_n$ sont liées à l'équation $r^2 = r + 1$, c'est-à-dire $r^2 - r - 1 = 0$, dont les racines sont $\frac{1 \pm \sqrt5}{2}$. C'est le pont entre le second degré et les suites du chapitre suivant : les racines d'un trinôme apparaissent comme « taux de croissance » de nombreuses suites.

**H. Un algorithme de résolution complète.** [code]
fonction racines(a, b, c)
  si a = 0 alors erreur "pas du second degre"
  delta <- b*b - 4*a*c
  si delta < 0 alors retourner "aucune solution reelle"
  si delta = 0 alors retourner (-b)/(2*a)
  retourner ((-b - sqrt(delta))/(2*a), (-b + sqrt(delta))/(2*a))
[/code]
Cet algorithme traite les trois cas et vérifie d'abord que l'équation est bien du second degré : c'est la traduction exacte de la discussion du théorème.

> **Conseil de travail niveau LLG.** Pour chaque trinôme rencontré, entraîne-toi à minuter les quatre lectures : forme canonique (extremum), discriminant (racines), factorisation (signe), relations de Viète (contrôles). Cette grille unique résout la quasi-totalité des exercices.`,
      },
      {
        title: "Formulaire — l'essentiel à connaître par cœur",
        kind: "formulaire",
        body: r`**Forme canonique et parabole.**
- $f(x) = ax^2 + bx + c = a(x-\alpha)^2 + \beta$ avec $\alpha = -\frac{b}{2a}$ et $\beta = f(\alpha) = -\frac{\Delta}{4a}$.
- Sommet $S(\alpha\,;\beta)$, axe de symétrie $x = \alpha$, parabole vers le haut si $a > 0$, vers le bas si $a < 0$.
- Si $a > 0$ : minimum $\beta$ en $\alpha$, décroissante puis croissante. Si $a < 0$ : maximum $\beta$ en $\alpha$, croissante puis décroissante.

**Discriminant et racines.**
- $\Delta = b^2 - 4ac$ ; $\Delta' = b'^2 - ac$ si $b = 2b'$ (et $\Delta = 4\Delta'$).
- $\Delta > 0$ : deux racines $x_{1,2} = \frac{-b \pm \sqrt\Delta}{2a}$ ; $\Delta = 0$ : racine double $x_0 = -\frac{b}{2a}$ ; $\Delta < 0$ : aucune racine réelle.
- Somme et produit : $S = x_1 + x_2 = -\frac{b}{a}$, $P = x_1x_2 = \frac{c}{a}$.
- Factorisation : si $\Delta \ge 0$, $ax^2 + bx + c = a(x-x_1)(x-x_2)$.

**Racines évidentes.**
- $a + b + c = 0$ : racines $1$ et $\frac{c}{a}$.
- $a - b + c = 0$ : racines $-1$ et $-\frac{c}{a}$.

**Signe et inéquations.**
- $\Delta < 0$ : signe de $a$ partout.
- $\Delta = 0$ : signe de $a$ sauf en $x_0$ où $f(x_0) = 0$.
- $\Delta > 0$ : signe de $a$ à l'extérieur des racines, signe opposé entre les racines.
- Inéquation quotient : double barre à la valeur interdite, crochets ouverts.

**Paramètres et systèmes.**
- Discussion : séparer le cas où le coefficient de $x^2$ est nul.
- $x + y = S$, $xy = P$ : $x$ et $y$ sont les racines de $t^2 - St + P = 0$ (solutions réelles si $S^2 - 4P \ge 0$).
- Biquarrée : $X = x^2 \ge 0$, résoudre en $X$, puis $x = \pm\sqrt X$ pour $X \ge 0$.

**Optimisation.**
- $A(x) = x(L - 2x) = -2\left(x - \frac L4\right)^2 + \frac{L^2}{8}$ (enclos adossé à un mur).
- $x(10 - x) = 25 - (x-5)^2 \le 25$.
- $x + \frac1x \ge 2$ pour $x > 0$ (égalité en $x = 1$).
- $a^2 + b^2 + c^2 \ge ab + bc + ca$ (égalité si $a = b = c$).`,
      },
    ],
    methods: [
      {
        title: "Mettre un trinôme sous forme canonique",
        body: r`1. Repérer $a$, $b$, $c$ et calculer $\alpha = -\frac{b}{2a}$.
2. Calculer $\beta = f(\alpha)$ en remplaçant $x$ par $\alpha$ dans $f(x)$.
3. Écrire $f(x) = a(x-\alpha)^2 + \beta$.
4. Contrôler en développant ou en calculant $\beta = -\frac{\Delta}{4a}$.

**Exemple.** Mettre $f(x) = -3x^2 + 12x + 2$ sous forme canonique.
Ici $a = -3$, $b = 12$, donc $\alpha = -\frac{12}{2 \times (-3)} = 2$. Puis $\beta = f(2) = -3 \times 4 + 12 \times 2 + 2 = -12 + 24 + 2 = 14$. Ainsi $f(x) = -3(x-2)^2 + 14$. Vérification : $\Delta = 144 - 4 \times (-3) \times 2 = 168$ et $-\frac{\Delta}{4a} = -\frac{168}{-12} = 14$. Le sommet est $S(2\,;\,14)$ et le maximum de $f$ vaut $14$.`,
      },
      {
        title: "Résoudre une équation du second degré",
        body: r`1. Se ramener à la forme $ax^2 + bx + c = 0$ avec $a \ne 0$.
2. Calculer $\Delta = b^2 - 4ac$.
3. Discuter le signe de $\Delta$ : si $\Delta < 0$, conclure « aucune solution réelle ».
4. Si $\Delta \ge 0$, écrire les solutions et vérifier rapidement (somme ou produit).

**Exemple.** Résoudre $4x^2 - 4x - 3 = 0$. $\Delta = (-4)^2 - 4 \times 4 \times (-3) = 16 + 48 = 64 = 8^2$. Donc
$$x_1 = \frac{4 - 8}{8} = -\frac12, \qquad x_2 = \frac{4 + 8}{8} = \frac32.$$
Contrôle : $x_1 + x_2 = 1 = -\frac{-4}{4}$ et $x_1x_2 = -\frac34 = \frac{-3}{4}$. L'ensemble des solutions est $S = \left\{-\frac12\,;\,\frac32\right\}$.`,
      },
      {
        title: "Factoriser un trinôme et trouver les racines rapidement",
        body: r`1. Chercher une racine évidente : tester $1$ et $-1$ (somme $a+b+c$ ou $a-b+c$), puis éventuellement $2$, $-2$, $\frac12$.
2. Si une racine $x_1$ est connue, l'autre vaut $x_2 = \frac{c}{a x_1}$ (ou $x_2 = -\frac{b}{a} - x_1$) ; sinon calculer $\Delta$.
3. Écrire la factorisation $a(x-x_1)(x-x_2)$ et vérifier en développant.
4. Si $\Delta < 0$, conclure que la factorisation dans $\mathbb{R}$ est impossible.

**Exemple.** Factoriser $f(x) = 2x^2 - x - 3$. On calcule $a + b + c = 2 - 1 - 3 = -2 \ne 0$, puis $a - b + c = 2 + 1 - 3 = 0$ : donc $-1$ est racine. Le produit des racines vaut $\frac{c}{a} = -\frac32$, d'où l'autre racine $x_2 = \frac{-3/2}{-1} = \frac32$. Ainsi
$$f(x) = 2(x+1)\left(x - \frac32\right) = (x+1)(2x-3).$$
Vérification : $(x+1)(2x-3) = 2x^2 - 3x + 2x - 3 = 2x^2 - x - 3$.`,
      },
      {
        title: "Dresser un tableau de signes et résoudre une inéquation",
        body: r`1. Ramener tous les termes dans le membre de gauche et factoriser si possible.
2. Déterminer les racines et les valeurs interdites.
3. Dresser le tableau de signes de chaque facteur puis du produit ou du quotient.
4. Conclure par une réunion d'intervalles en respectant strict/large et les valeurs interdites.

**Exemple.** Résoudre $\frac{x^2 - 1}{x - 2} \ge 0$. On factorise $x^2 - 1 = (x-1)(x+1)$ et on exclut $x = 2$. Tableau des signes : le quotient est positif sur $[-1\,;\,1]$ et sur $]2\,;\,+\infty[$. En effet, pour $x < -1$, $(x-1)(x+1) > 0$ et $x - 2 < 0$, donc le quotient est négatif ; entre $-1$ et $1$, le numérateur est négatif et le dénominateur négatif, donc le quotient est positif ; entre $1$ et $2$, numérateur positif, dénominateur négatif : négatif ; après $2$, tout est positif. D'où $S = [-1\,;\,1] \cup ]2\,;\,+\infty[$.`,
      },
      {
        title: "Discuter une équation avec paramètre",
        body: r`1. Identifier le coefficient de $x^2$ et traiter à part la valeur du paramètre qui l'annule.
2. Dans le cas du second degré, calculer $\Delta$ en fonction du paramètre et étudier son signe (parfois via un autre discriminant).
3. Pour chaque cas, donner le nombre de solutions et leur expression.
4. Si la question porte sur le signe des racines, ajouter les conditions sur la somme et le produit.

**Exemple.** L'équation $x^2 - 2mx + m + 2 = 0$ admet-elle des solutions réelles ? On a $\Delta = 4m^2 - 4(m+2) = 4(m^2 - m - 2) = 4(m-2)(m+1)$. Il y a des solutions réelles si et seulement si $\Delta \ge 0$, c'est-à-dire $m \in ]-\infty\,;\,-1] \cup [2\,;\,+\infty[$. Pour $m = -1$ ou $m = 2$, la solution est double : $x_0 = m$, donc $x_0 = -1$ ou $x_0 = 2$. Pour $m < -1$ ou $m > 2$, les deux solutions sont $x = m \pm \sqrt{m^2 - m - 2}$.`,
      },
      {
        title: "Résoudre un problème d'optimisation",
        body: r`1. Nommer la variable $x$ et déterminer son intervalle $I$ d'après les contraintes (longueurs positives, effectif, etc.).
2. Exprimer la grandeur à optimiser $G(x)$ grâce aux relations de l'énoncé.
3. Mettre $G(x)$ sous forme canonique et vérifier que $\alpha \in I$.
4. Conclure : extremum, valeur de $x$, et éventuellement traduction concrète (unité).

**Exemple.** On dispose d'une plaque rectangulaire de $12$ cm de long et $8$ cm de large. On découpe à chaque coin un carré de côté $x$, puis on plie pour former une boîte sans couvercle. Le volume est $V(x) = x(12 - 2x)(8 - 2x)$ pour $0 < x < 4$. Ici $V$ est de degré $3$ : on ne peut pas le traiter par la forme canonique. En revanche, si l'on fixe $x = 1$, le volume vaut $1 \times 10 \times 6 = 60\,\text{cm}^3$. Pour un problème réellement du second degré, prenons une plaque de $12$ cm sur $6$ cm dont on replie seulement deux bords pour obtenir un plateau d'aire $A(x) = x(12 - 2x) = -2(x-3)^2 + 18$ avec $0 < x < 6$ : l'aire latérale maximale est $18\,\text{cm}^2$ pour $x = 3$. (Le choix du modèle doit toujours être vérifié : un volume est de degré $3$, pas $2$.)`,
      },
      {
        title: "Résoudre un système se ramenant au second degré",
        body: r`1. Repérer une relation simple (somme, produit, expression linéaire) ou exprimer une inconnue en fonction de l'autre.
2. Se ramener à une équation du second degré en une seule inconnue.
3. Résoudre cette équation, puis déterminer les valeurs correspondantes de l'autre inconnue.
4. Donner les solutions sous forme de couples et vérifier dans les deux équations de départ.

**Exemple.** Résoudre $\begin{cases} x + y = 6 \\ xy = 5 \end{cases}$. Les réels $x$ et $y$ sont les racines de $t^2 - 6t + 5 = 0$. $\Delta = 36 - 20 = 16$, d'où $t_1 = \frac{6-4}{2} = 1$ et $t_2 = \frac{6+4}{2} = 5$. Les solutions sont donc les couples $(1\,;\,5)$ et $(5\,;\,1)$. Vérification : $1 + 5 = 6$ et $1 \times 5 = 5$ ; $5 + 1 = 6$ et $5 \times 1 = 5$.`,
      },
    ],
  },
  "1re-suites": {
    objectives: [
      "Définir une suite numérique et calculer ses termes par une formule explicite ou par une relation de récurrence",
      "Étudier le sens de variation d'une suite (différence, quotient, fonction associée)",
      "Reconnaître une suite arithmétique ou géométrique, déterminer sa raison et son terme général",
      "Calculer la somme des termes d'une suite arithmétique ou géométrique et manipuler le symbole $\\sum$",
      "Montrer qu'une suite est majorée, minorée ou bornée",
      "Démontrer une propriété par récurrence (initialisation, hérédité, conclusion)",
      "Modéliser une situation concrète (pourcentage, intérêts composés, escalier) par une suite et répondre à un problème de seuil",
      "Mener un raisonnement rigoureux sur une suite définie par $u_{n+1} = f(u_n)$ (premiers termes, variation, bornes)",
    ],
    sections: [
      {
        title: "Introduction : les suites, langage du discret",
        body: r`Une **suite** est une fonction définie sur les entiers naturels (ou à partir d'un certain rang) : elle décrit une grandeur qui évolue **étape par étape** — une population année après année, un capital placé, un escalier dont chaque marche ajoute des carreaux, un algorithme qui itère un calcul. C'est le premier chapitre d'analyse de la Première spécialité où l'on quitte le continu pour le **discret**, et il annonce tout le programme de Terminale (limites, convergence, récurrence).

Les grands lycées (Louis-le-Grand, Henri-IV, Stanislas…) insistent sur trois points : la **rigueur des notations** (indice $n$ et non $x$, suite $(u_n)$ et non $u_n$), la **maîtrise du raisonnement par récurrence** (initialisation, hérédité, conclusion explicites), et l'**interprétation** des résultats (une raison $1{,}05$ traduit une hausse de $5\%$, une raison $0{,}95$ une baisse de $5\%$).

**Prérequis de Seconde** : fonctions, variations, lecture de graphiques, pourcentages et coefficients multiplicateurs, puissances, calcul littéral, et logique (quantificateurs).

**Attentes des grands lycées** : savoir démontrer le terme général d'une suite arithmétique ou géométrique et les formules de somme, justifier qu'une suite est croissante ou bornée, et rédiger une récurrence sans raccourci.

**Ce que tu dois savoir faire à la fin du chapitre** : calculer des termes, reconnaître le type d'une suite, calculer une somme, étudier les variations, majorer ou minorer, démontrer par récurrence et modéliser un problème concret.`,
      },
      {
        title: "1. Définition et modes de génération d'une suite",
        kind: "cours",
        body: r`**Définition.** Une **suite numérique** est une fonction définie sur $\mathbb{N}$ (ou sur une partie de $\mathbb{N}$ de la forme $\{n \in \mathbb{N} \mid n \ge n_0\}$) à valeurs dans $\mathbb{R}$. Pour chaque entier $n$, l'image est notée $u_n$ et appelée **terme d'indice $n$** de la suite. On note la suite $(u_n)$, et jamais $u_n$ tout court quand on désigne la suite entière.

**Modes de génération.**
- **Formule explicite** : $u_n$ est donné en fonction de $n$. *Exemple.* $u_n = 2n + 1$ pour $n \in \mathbb{N}$ : $u_0 = 1$, $u_1 = 3$, $u_2 = 5$. *Autre exemple.* $u_n = \frac{1}{n}$ pour $n \ge 1$, ou $u_n = (-1)^n$ pour $n \in \mathbb{N}$ : $u_0 = 1$, $u_1 = -1$, $u_2 = 1$.
- **Relation de récurrence** : on donne le (ou les) premier(s) terme(s) et une formule qui exprime $u_{n+1}$ en fonction des termes précédents. *Exemple.* $u_0 = 1$ et $u_{n+1} = 2u_n + 3$ définit une suite unique : $u_1 = 5$, $u_2 = 13$, $u_3 = 29$. *Exemple à deux termes.* $u_0 = 0$, $u_1 = 1$ et $u_{n+2} = u_{n+1} + u_n$ (suite de Fibonacci) : $0, 1, 1, 2, 3, 5, 8, \ldots$

**Remarque essentielle.** Une relation de récurrence ne détermine la suite que si l'on précise le terme initial. Les deux suites $v_0 = 0$, $v_{n+1} = 2v_n$ et $w_0 = 1$, $w_{n+1} = 2w_n$ vérifient la même relation mais $v_n = 0$ pour tout $n$ tandis que $w_n = 2^n$.

**Représentation graphique.** On peut représenter les termes d'une suite de deux façons : par un nuage de points $M_n(n\,;\,u_n)$ dans un repère (les abscisses sont des entiers espacés), ou par un diagramme en toile d'araignée pour une suite définie par $u_{n+1} = f(u_n)$, en traçant la courbe de $f$ et la droite $y = x$ : à partir de $u_0$ sur l'axe des abscisses, on joint la courbe, puis la droite, etc.

**Suites usuelles à connaître.** Suite constante $u_n = c$ ; suite des entiers $u_n = n$ ; suite des carrés $u_n = n^2$ ; suite harmonique $u_n = \frac1n$ ($n \ge 1$) ; suite géométrique $u_n = q^n$ ; suite alternée $u_n = (-1)^n$.

> **Erreur classique.** Confondre $(u_n)$ (la suite, c'est-à-dire la fonction $n \mapsto u_n$) et $u_n$ (un nombre, le terme d'indice $n$). De même, $u_{n+1}$ n'est pas « le terme suivant $u_n$ » pour un $n$ quelconque : c'est le terme d'indice $n+1$.`,
      },
      {
        title: "2. Sens de variation d'une suite",
        kind: "cours",
        body: r`**Définitions.** Soit $(u_n)$ une suite définie pour tout $n \in \mathbb{N}$.
- $(u_n)$ est **croissante** si $u_{n+1} \ge u_n$ pour tout $n \in \mathbb{N}$ (donc $u_{n+1} - u_n \ge 0$).
- $(u_n)$ est **décroissante** si $u_{n+1} \le u_n$ pour tout $n \in \mathbb{N}$.
- $(u_n)$ est **strictement croissante** si $u_{n+1} > u_n$ pour tout $n$, et **strictement décroissante** si $u_{n+1} < u_n$ pour tout $n$.
- $(u_n)$ est **constante** si $u_{n+1} = u_n$ pour tout $n$.
- $(u_n)$ est **monotone** si elle est croissante ou décroissante. On dit qu'elle est **strictement monotone** si elle est strictement croissante ou strictement décroissante.

**Théorème pratique (caractérisation par la différence).** $(u_n)$ est croissante si et seulement si $u_{n+1} - u_n \ge 0$ pour tout $n$ ; elle est strictement croissante si et seulement si $u_{n+1} - u_n > 0$ pour tout $n$. Énoncés analogues pour « décroissante » avec $\le$ et « strictement décroissante » avec $<$. C'est simplement la traduction de la définition.

**Méthode 1 : étudier le signe de $u_{n+1} - u_n$.**
*Exemple.* $u_n = \frac{1}{2^n}$ pour $n \ge 0$. Pour tout $n$,
$$u_{n+1} - u_n = \frac{1}{2^{n+1}} - \frac{1}{2^n} = \frac{1 - 2}{2^{n+1}} = -\frac{1}{2^{n+1}} < 0.$$
La suite est strictement décroissante.

*Exemple.* $u_n = n^2 - 4n$ pour $n \in \mathbb{N}$. Alors
$$u_{n+1} - u_n = (n+1)^2 - 4(n+1) - (n^2 - 4n) = 2n + 1 - 4 = 2n - 3.$$
Ce n'est pas de signe constant : pour $n = 0$, $u_1 - u_0 = -3 < 0$ ; pour $n = 2$, $u_3 - u_2 = 1 > 0$. La suite n'est **pas monotone** (elle décroît puis croît).

**Méthode 2 : comparer $\frac{u_{n+1}}{u_n}$ à $1$ lorsque les termes sont strictement positifs.** Pour $u_n > 0$ pour tout $n$, $u_{n+1} \ge u_n \iff \frac{u_{n+1}}{u_n} \ge 1$.
*Exemple.* $u_n = \frac{n+1}{n} = 1 + \frac1n$ pour $n \ge 1$ : $\frac{u_{n+1}}{u_n} = \frac{(n+2)/n+1}{(n+1)/n} = \frac{n(n+2)}{(n+1)^2} = \frac{n^2+2n}{n^2+2n+1} < 1$, donc la suite est strictement décroissante.

**Méthode 3 : fonction associée.** Si $u_n = f(n)$ et si $f$ est croissante sur $[0\,;\,+\infty[$, alors $(u_n)$ est croissante : $n \le n+1 \Rightarrow f(n) \le f(n+1)$. Si $f$ est strictement croissante, $(u_n)$ est strictement croissante ; énoncés analogues pour la décroissance.
*Exemple.* $u_n = \frac{n+1}{n}$ : $f(x) = 1 + \frac1x$ a pour dérivée $-\frac{1}{x^2} < 0$ sur $]0\,;\,+\infty[$, donc $f$ est strictement décroissante et $(u_n)$ aussi.
*Limite de la méthode.* Pour $u_n = n^2 - 4n$, $f(x) = x^2 - 4x$ décroît sur $[0\,;\,2]$ puis croît sur $[2\,;\,+\infty[$ : la suite n'est pas monotone, ce qui confirme la méthode 1. Attention : la réciproque est fausse ! Si $f$ n'est pas monotone sur $[0\,;\,+\infty[$, la suite peut tout de même l'être (ainsi $u_n = n^2$ vient de $f(x) = x^2$ croissante sur $[0\,;\,+\infty[$, mais $g(x) = (x-3)^2$ n'est pas monotone sur $\mathbb{R}$ alors que $(n-3)^2$ décroît pour $n \le 2$ puis croît : ici non plus). En cas de doute, revenir à la différence.

> **Remarque.** « Non croissante » ne veut pas dire « décroissante » ! Dire que $(u_n)$ n'est pas croissante signifie qu'il existe au moins un $n$ tel que $u_{n+1} < u_n$.`,
      },
      {
        title: "3. Suites arithmétiques",
        kind: "cours",
        body: r`**Définition.** Une suite $(u_n)$ est **arithmétique** de **raison** $r$ ($r \in \mathbb{R}$) si, pour tout $n \in \mathbb{N}$,
$$u_{n+1} = u_n + r \quad \text{soit} \quad u_{n+1} - u_n = r.$$
La différence entre deux termes consécutifs est constante : c'est la raison. Une suite arithmétique est entièrement déterminée par son premier terme $u_0$ et sa raison $r$.

**Terme général.** Pour tout $n \in \mathbb{N}$,
$$u_n = u_0 + n\,r.$$
Plus généralement, pour tous entiers $p$ et $n$ tels que $p \le n$,
$$u_n = u_p + (n - p)\,r.$$
**Démonstration par récurrence sur $n \ge 0$.** Initialisation : pour $n = 0$, $u_0 + 0 \times r = u_0$, vrai. Hérédité : supposons $u_n = u_0 + nr$ pour un $n \ge 0$ fixé. Alors, par définition,
$$u_{n+1} = u_n + r = u_0 + nr + r = u_0 + (n+1)r.$$
La propriété est donc vraie pour tout $n \ge 0$. Pour la formule à partir de $p$, on applique le résultat à la suite $v_k = u_{p+k}$, arithmétique de même raison et de premier terme $v_0 = u_p$ : $u_n = v_{n-p} = u_p + (n-p)r$.

**Sens de variation.** $u_{n+1} - u_n = r$ pour tout $n$ :
- si $r > 0$, la suite est strictement croissante ;
- si $r = 0$, la suite est constante ;
- si $r < 0$, la suite est strictement décroissante.

**Somme des termes consécutifs.** Pour tous entiers $p \le n$,
$$\sum_{k=p}^{n} u_k = u_p + u_{p+1} + \cdots + u_n = \frac{(n - p + 1)(u_p + u_n)}{2} = (\text{nombre de termes}) \times \frac{\text{premier terme} + \text{dernier terme}}{2}.$$
Il y a $n - p + 1$ termes de l'indice $p$ à l'indice $n$.

**Démonstration (astuce de Gauss).** Posons $S = u_p + u_{p+1} + \cdots + u_n$ et écrivons $S$ à l'envers :
$$S = u_n + u_{n-1} + \cdots + u_p.$$
En additionnant terme à terme, chaque paire $(u_{p+k}\,;\,u_{n-k})$ vaut
$$u_{p+k} + u_{n-k} = \left(u_p + kr\right) + \left(u_n - kr\right) = u_p + u_n.$$
Il y a $n-p+1$ telles paires, donc $2S = (n-p+1)(u_p + u_n)$, d'où la formule.

**Exemples résolus.**
- $u_0 = 3$, $r = 2$ : $u_n = 3 + 2n$, $u_{10} = 3 + 20 = 23$ et $u_0 + u_1 + \cdots + u_{10} = 11 \times \frac{3 + 23}{2} = 11 \times 13 = 143$.
- $u_2 = 7$ et $u_5 = 19$ : $u_5 = u_2 + 3r$ donne $19 = 7 + 3r$, donc $r = 4$ et $u_0 = u_2 - 2r = 7 - 8 = -1$. Ainsi $u_n = 4n - 1$ et $u_{10} = 39$.
- Somme des $n$ premiers entiers : $1 + 2 + \cdots + n = \frac{n(n+1)}{2}$ (premier terme $1$, dernier $n$, $n$ termes). Pour $n = 100$ : $\frac{100 \times 101}{2} = 5050$.
- Somme des $50$ premiers nombres impairs : $1 + 3 + \cdots + 99 = 50 \times \frac{1 + 99}{2} = 2500$.

**Reconnaître une suite arithmétique.** Pour $u_n = an + b$ (fonction affine de $n$), $u_{n+1} - u_n = a$ : la suite est arithmétique de raison $a$. Pour une suite définie par une formule quelconque, on calcule $u_{n+1} - u_n$ et on vérifie que le résultat est **indépendant de $n$**. *Contre-exemple.* $u_n = n^2$ : $u_{n+1} - u_n = 2n + 1$, qui dépend de $n$ : la suite n'est pas arithmétique.

> **Piège.** Le nombre de termes entre $u_p$ et $u_n$ est $n - p + 1$ et non $n - p$. Pour $u_0 + \cdots + u_{10}$, il y a $11$ termes.`,
      },
      {
        title: "4. Suites géométriques",
        kind: "cours",
        body: r`**Définition.** Une suite $(u_n)$ est **géométrique** de **raison** $q$ ($q \in \mathbb{R}$, souvent $q \ne 0$) si, pour tout $n \in \mathbb{N}$,
$$u_{n+1} = q\,u_n.$$
Chaque terme s'obtient en multipliant le précédent par la même constante $q$. Si $u_0 = 0$, tous les termes sont nuls ; sinon, le quotient de deux termes consécutifs vaut $\frac{u_{n+1}}{u_n} = q$.

**Terme général.** Pour tout $n \in \mathbb{N}$,
$$u_n = u_0 \times q^n.$$
Plus généralement, pour $p \le n$, $u_n = u_p \times q^{n-p}$.
**Démonstration par récurrence.** Initialisation : $u_0 = u_0 \times q^0 = u_0$ car $q^0 = 1$. Hérédité : si $u_n = u_0 q^n$, alors $u_{n+1} = q\,u_n = q \times u_0 q^n = u_0 q^{n+1}$ par la règle $q^a \times q^b = q^{a+b}$. D'où le résultat pour tout $n \in \mathbb{N}$.

**Sens de variation (cas $u_0 > 0$).** Étudions $u_{n+1} - u_n = u_0 q^n(q - 1)$ (utilisable pour tout $n$).
- Si $q > 1$ : $q^n > 0$ et $q - 1 > 0$, donc la suite est strictement croissante.
- Si $0 < q < 1$ : $q - 1 < 0$, donc la suite est strictement décroissante.
- Si $q = 1$ : la suite est constante égale à $u_0$.
- Si $q < 0$ : les termes changent de signe alternativement (si $q \ne 0$), la suite n'est pas monotone.
Si $u_0 < 0$, les variations sont inversées (multiplier par $u_0 < 0$ renverse les inégalités) ; si $u_0 = 0$, la suite est constante nulle. *Exemple.* $u_n = \frac{1}{2^n} = \left(\frac12\right)^n$ : $u_0 = 1 > 0$, $q = \frac12 \in ]0\,;\,1[$, la suite est strictement décroissante.

**Somme des termes consécutifs.**
- Si $q \ne 1$ :
$$\sum_{k=p}^{n} u_k = u_p + u_{p+1} + \cdots + u_n = u_p \times \frac{1 - q^{n-p+1}}{1 - q}.$$
En particulier, $u_0 + u_1 + \cdots + u_n = u_0 \times \frac{1 - q^{n+1}}{1 - q}$.
- Si $q = 1$ : $u_p + \cdots + u_n = (n - p + 1)\,u_p$.

**Démonstration (q ≠ 1).** Posons $S = u_p + u_{p+1} + \cdots + u_n = u_p(1 + q + \cdots + q^{N})$ avec $N = n - p$ (il y a $N + 1 = n - p + 1$ termes). Alors
$$qS = u_p(q + q^2 + \cdots + q^{N+1}).$$
En soustrayant la première égalité de la seconde, tous les termes se simplifient sauf deux :
$$qS - S = u_p(q^{N+1} - 1), \quad \text{soit} \quad (q - 1)S = u_p(q^{N+1} - 1).$$
Comme $q \ne 1$, on divise par $q - 1 \ne 0$ et on obtient $S = u_p \frac{q^{N+1} - 1}{q - 1} = u_p \frac{1 - q^{N+1}}{1 - q}$.

**Exemples résolus.**
- $v_0 = 2$, $q = 3$ : $v_n = 2 \times 3^n$, donc $v_3 = 2 \times 27 = 54$ ; et $v_0 + \cdots + v_5 = 2 \times \frac{1 - 3^6}{1 - 3} = 2 \times \frac{1 - 729}{-2} = 728$.
- $1 + 2 + 4 + \cdots + 2^{10}$ : $11$ termes, premier terme $1$, raison $2$, somme $\frac{1 - 2^{11}}{1 - 2} = 2^{11} - 1 = 2047$.
- **Évolution en pourcentage.** Augmenter une grandeur de $5\%$ revient à la multiplier par $1 + \frac{5}{100} = 1{,}05$ ; la diminuer de $5\%$ revient à la multiplier par $1 - 0{,}05 = 0{,}95$. Une population de $1000$ habitants augmentant de $5\%$ par an vérifie $u_{n+1} = 1{,}05\,u_n$, donc $u_n = 1000 \times 1{,}05^n$ : c'est une suite géométrique de raison $1{,}05$. Une hausse de $5\%$ correspond à une raison $1{,}05$ et non $0{,}05$.
- **Intérêts composés.** Un capital de $2000$ € placé au taux annuel de $4\%$ devient $C_{n+1} = 1{,}04\,C_n$, donc $C_n = 2000 \times 1{,}04^n$. Après $2$ ans : $C_2 = 2000 \times 1{,}04^2 = 2000 \times 1{,}0816 = 2163{,}20$ €.

**Reconnaître une suite géométrique.** Pour $u_n = c \times q^n$ (avec $c \ne 0$), $\frac{u_{n+1}}{u_n} = q$. *Exemple.* $u_n = 3 \times 2^n$ : $\frac{u_{n+1}}{u_n} = \frac{3 \times 2^{n+1}}{3 \times 2^n} = 2$, donc géométrique de raison $2$. *Contre-exemple.* $u_n = n^2$ : $\frac{u_{n+1}}{u_n} = \left(\frac{n+1}{n}\right)^2$ dépend de $n$ : pas géométrique. $u_n = 2n + 3$ : pas géométrique non plus.

> **Piège.** Pour démontrer que $(u_n)$ est géométrique, on ne vérifie jamais seulement quelques quotients : on calcule $\frac{u_{n+1}}{u_n}$ pour $n$ quelconque (et on s'assure que $u_n \ne 0$). Si $q < 0$, la suite alterne les signes : elle n'est en général ni croissante ni décroissante.`,
      },
      {
        title: "5. Sommes de termes et formules sommatoires",
        kind: "cours",
        body: r`**Notation $\sum$.** Pour des nombres $u_p, \ldots, u_n$,
$$\sum_{k=p}^{n} u_k = u_p + u_{p+1} + \cdots + u_n.$$
La lettre $k$ est un **indice muet** : $\sum_{k=p}^{n} u_k = \sum_{i=p}^{n} u_i$. Le nombre de termes est $n - p + 1$.

**Propriétés (linéarité).** Pour tous réels $\alpha$, $\beta$ :
$$\sum_{k=p}^{n} (\alpha u_k + \beta v_k) = \alpha \sum_{k=p}^{n} u_k + \beta \sum_{k=p}^{n} v_k, \qquad \sum_{k=p}^{n} c = (n - p + 1)\,c.$$

**Sommes de référence.**
- $\sum_{k=1}^{n} k = 1 + 2 + \cdots + n = \frac{n(n+1)}{2}$.
- $\sum_{k=0}^{n} q^k = 1 + q + \cdots + q^n = \frac{1 - q^{n+1}}{1 - q}$ pour $q \ne 1$.
- $\sum_{k=1}^{n} k^2 = 1^2 + 2^2 + \cdots + n^2 = \frac{n(n+1)(2n+1)}{6}$.
- $\sum_{k=0}^{n-1} k = \frac{n(n-1)}{2}$, $\sum_{k=0}^{n-1} q^k = \frac{1 - q^n}{1 - q}$ : **faire très attention aux bornes** !

**Démonstration de $\sum_{k=1}^{n} k = \frac{n(n+1)}{2}$.** C'est la somme des $n$ premiers termes de la suite arithmétique $u_k = k$ (premier terme $1$, raison $1$, dernier terme $n$) : $n \times \frac{1 + n}{2}$. On peut aussi l'obtenir par récurrence (voir la section 7).

**Démonstration de $\sum_{k=1}^{n} k^2 = \frac{n(n+1)(2n+1)}{6}$ par récurrence.** Initialisation : pour $n = 1$, $\sum k^2 = 1$ et $\frac{1 \times 2 \times 3}{6} = 1$. Hérédité : supposons la formule vraie pour un $n \ge 1$ fixé. Alors
$$\sum_{k=1}^{n+1} k^2 = \frac{n(n+1)(2n+1)}{6} + (n+1)^2 = \frac{n+1}{6}\left[n(2n+1) + 6(n+1)\right].$$
Or $n(2n+1) + 6(n+1) = 2n^2 + 7n + 6 = (n+2)(2n+3)$. Donc
$$\sum_{k=1}^{n+1} k^2 = \frac{(n+1)(n+2)(2n+3)}{6},$$
ce qui est la formule au rang $n+1$. Par principe de récurrence, la formule est vraie pour tout $n \ge 1$.

**Exemples résolus.**
- Calculer $S = 2^0 + 2^1 + \cdots + 2^{10}$ : $S = \frac{1 - 2^{11}}{1 - 2} = 2047$.
- Calculer $S = 1 + 3 + 5 + \cdots + (2n - 1)$ : c'est la somme des $n$ premiers termes de la suite arithmétique de premier terme $1$ et de raison $2$, donc $S = n \times \frac{1 + (2n - 1)}{2} = n^2$.
- Calculer $S = 1 + \frac12 + \frac14 + \cdots + \frac{1}{2^{10}}$ : $11$ termes, premier terme $1$, raison $\frac12$, donc $S = \frac{1 - (1/2)^{11}}{1 - 1/2} = 2\left(1 - \frac{1}{2^{11}}\right) = 2 - \frac{1}{2^{10}}$.
- Calculer $S = \sum_{k=3}^{10} 2^k$ : $8$ termes ($10 - 3 + 1 = 8$), premier terme $2^3 = 8$, raison $2$, donc $S = 8 \times \frac{1 - 2^8}{1 - 2} = 8(2^8 - 1) = 8 \times 255 = 2040$. Vérification : $8 + 16 + 32 + 64 + 128 + 256 + 512 + 1024 = 2040$.
- Calculer $S = \sum_{k=1}^{10} (k^2 + k)$ : $S = \sum k^2 + \sum k = \frac{10 \times 11 \times 21}{6} + \frac{10 \times 11}{2} = 385 + 55 = 440$.

**Somme décalée et télescopage (astuces utiles).** Pour calculer $\sum_{k=1}^{n} k\,q^k$, on peut écrire $S = q + 2q^2 + \cdots + n q^n$, calculer $qS$ et soustraire : $(1 - q)S = q + q^2 + \cdots + q^n - n q^{n+1}$, ce qui se ramène à une somme géométrique. De même, le télescopage utilise $\sum_{k=p}^{n} (v_{k+1} - v_k) = v_{n+1} - v_p$ : par exemple $\sum_{k=1}^{n} \frac{1}{k(k+1)} = \sum_{k=1}^{n} \left(\frac1k - \frac{1}{k+1}\right) = 1 - \frac{1}{n+1}$.

> **Erreur classique.** Appliquer la formule géométrique avec $n$ termes au lieu de $n+1$ : la somme $u_0 + \cdots + u_n$ comporte $n + 1$ termes et vaut $u_0\frac{1 - q^{n+1}}{1 - q}$ ; la somme $u_0 + \cdots + u_{n-1}$ comporte $n$ termes et vaut $u_0\frac{1 - q^{n}}{1 - q}$.`,
      },
      {
        title: "6. Majoration, minoration et suites bornées",
        kind: "cours",
        body: r`**Définitions.** Soit $(u_n)$ une suite définie pour tout $n \in \mathbb{N}$.
- Un réel $M$ est un **majorant** de $(u_n)$ si $u_n \le M$ pour tout $n \in \mathbb{N}$ ; on dit alors que la suite est **majorée**.
- Un réel $m$ est un **minorant** de $(u_n)$ si $u_n \ge m$ pour tout $n \in \mathbb{N}$ ; la suite est **minorée**.
- La suite est **bornée** si elle est à la fois majorée et minorée, c'est-à-dire s'il existe deux réels $m$ et $M$ tels que $m \le u_n \le M$ pour tout $n \in \mathbb{N}$. De façon équivalente, il existe $K \ge 0$ tel que $|u_n| \le K$ pour tout $n$ (prendre $K = \max(|m|\,;\,|M|)$).

**Observations importantes.**
- Un majorant ou un minorant n'est jamais unique : si $M$ majore $(u_n)$, tout réel $M' \ge M$ majore aussi $(u_n)$. On ne parle de « maximum » ou de « minimum » que s'ils sont **atteints** par un terme de la suite.
- Toute suite constante est bornée. Toute suite croissante est minorée par son premier terme : $u_n \ge u_0$ pour tout $n$. Toute suite décroissante est majorée par son premier terme.
- Une suite peut être majorée sans être minorée (ex. $u_n = -n$), ou minorée sans être majorée (ex. $u_n = n^2$), ou ni l'une ni l'autre (ex. $u_n = (-1)^n n$).

**Exemples démontrés.**
- $u_n = \frac{1}{n}$ pour $n \ge 1$ : pour tout $n \ge 1$, $n > 0$ donc $u_n > 0$ (minorée par $0$) et $n \ge 1$ donc $\frac1n \le 1$ (majorée par $1$). La suite est bornée : $0 < u_n \le 1$ pour tout $n \ge 1$.
- $u_n = 2 - \frac{1}{n}$ pour $n \ge 1$ : $\frac1n > 0$ donc $u_n < 2$ (majorée par $2$) et $\frac1n \le 1$ donc $u_n \ge 1$ (minorée par $1$). La suite est bornée et ses termes sont dans $[1\,;\,2[$.
- $u_n = (-1)^n$ : pour tout $n$, $-1 \le u_n \le 1$, donc bornée par $m = -1$ et $M = 1$. La suite n'est pas monotone.
- $u_n = n^2 + 1$ ($n \ge 0$) : minorée par $1$ (car $n^2 \ge 0$), non majorée. En effet, si $M$ était un majorant, on aurait $n^2 + 1 \le M$ pour tout $n$, donc $n^2 \le M - 1$ pour tout $n$, ce qui est absurde pour $n$ assez grand (propriété d'Archimède admise : il existe un entier $n > \sqrt{M-1}$).

**Outils pour prouver une majoration.** On peut utiliser :
- le sens de variation de la suite (une suite décroissante est majorée par son premier terme) ;
- une inégalité de référence ($n \ge 1$, $n^2 \ge 0$, $2^n \ge 1$, $(1+a)^n \ge 1 + na$ pour $a \ge 0$) ;
- une démonstration par récurrence ;
- l'étude de la fonction $x \mapsto f(x)$ associée si $u_n = f(n)$.

**Exemple de majoration et de variation.** Soit $u_n = \frac{2n + 1}{n + 1}$ pour $n \in \mathbb{N}$. On remarque que
$$u_n = \frac{2(n+1) - 1}{n+1} = 2 - \frac{1}{n+1}, \qquad\text{donc}\qquad 2 - u_n = \frac{1}{n+1} > 0.$$
Ainsi $u_n < 2$ pour tout $n$ : la suite est majorée par $2$. De plus $u_n = 2 - \frac{1}{n+1} \ge 2 - 1 = 1$ : la suite est minorée par $1$. Enfin
$$u_{n+1} - u_n = \left(2 - \frac{1}{n+2}\right) - \left(2 - \frac{1}{n+1}\right) = \frac{1}{n+1} - \frac{1}{n+2} = \frac{(n+2) - (n+1)}{(n+1)(n+2)} = \frac{1}{(n+1)(n+2)} > 0.$$
La suite est strictement croissante, minorée par $u_0 = 1$ et majorée par $2$, donc bornée dans $[1\,;\,2[$. Retenir la leçon : **toujours calculer la différence avec soin**, sans présumer le signe.

> **Définition.** Si une suite est majorée et atteint effectivement son majorant, ce majorant est son **maximum** ; de même, un minorant atteint est un **minimum**. Une suite croissante et majorée n'atteint pas nécessairement son majorant (ex. $2 - \frac{1}{n+1}$ est majorée par $2$ sans jamais l'atteindre).`,
      },
      {
        title: "7. Raisonnement par récurrence",
        kind: "cours",
        body: r`**Principe de récurrence.** Soit $n_0 \in \mathbb{N}$ et $P(n)$ une propriété portant sur les entiers $n \ge n_0$. Si :
- **initialisation** : $P(n_0)$ est vraie ;
- **hérédité** : pour tout $n \ge n_0$, si $P(n)$ est vraie alors $P(n+1)$ est vraie ;

alors $P(n)$ est vraie pour tout entier $n \ge n_0$.

**Image intuitive.** Une file de dominos : le premier tombe (initialisation), et chaque domino qui tombe fait tomber le suivant (hérédité) ; alors tous les dominos tombent à partir du premier.

**Rédaction type.**
> Montrons par récurrence que, pour tout $n \ge n_0$, $P(n)$.
> **Initialisation.** Pour $n = n_0$, … donc $P(n_0)$ est vraie.
> **Hérédité.** Soit $n \ge n_0$ fixé tel que $P(n)$ soit vraie. Alors … (utiliser l'hypothèse de récurrence) … donc $P(n+1)$ est vraie.
> **Conclusion.** Par le principe de récurrence, $P(n)$ est vraie pour tout $n \ge n_0$.

**Exemple 1 (somme des impairs).** Montrons que pour tout $n \ge 1$, $1 + 3 + 5 + \cdots + (2n - 1) = n^2$.
Initialisation : pour $n = 1$, le membre de gauche vaut $1$ et le membre de droite $1^2 = 1$, vrai. Hérédité : soit $n \ge 1$ tel que $1 + 3 + \cdots + (2n-1) = n^2$. Alors
$$1 + 3 + \cdots + (2n-1) + (2n+1) = n^2 + 2n + 1 = (n+1)^2.$$
La propriété est donc vraie au rang $n+1$. Conclusion : pour tout $n \ge 1$, $1 + 3 + \cdots + (2n-1) = n^2$.

**Exemple 2 (inégalité de Bernoulli).** Montrons que pour tout réel $a \ge 0$ et tout entier $n \ge 1$, $(1 + a)^n \ge 1 + n a$.
Initialisation : pour $n = 1$, $(1+a)^1 = 1 + a$, vrai. Hérédité : soit $n \ge 1$ tel que $(1+a)^n \ge 1 + na$. Comme $1 + a > 0$, en multipliant par $1 + a$ :
$$(1+a)^{n+1} \ge (1 + na)(1 + a) = 1 + (n+1)a + n a^2 \ge 1 + (n+1)a,$$
car $n a^2 \ge 0$. Conclusion : l'inégalité est vraie pour tout $n \ge 1$. *Application.* Pour $a = 0{,}05$, $(1{,}05)^n \ge 1 + 0{,}05n$, ce qui minore la croissance d'un capital et prouve qu'il tend vers $+\infty$.

**Exemple 3 (suite définie par récurrence).** Soit $u_0 = 1$ et $u_{n+1} = \frac{u_n + 3}{2}$. Montrons que $u_n \le 3$ pour tout $n \in \mathbb{N}$ et que $(u_n)$ est croissante.
Initialisation : $u_0 = 1 \le 3$. Hérédité : si $u_n \le 3$, alors $u_{n+1} = \frac{u_n + 3}{2} \le \frac{3 + 3}{2} = 3$. Donc $u_n \le 3$ pour tout $n$. Pour la variation :
$$u_{n+1} - u_n = \frac{u_n + 3}{2} - u_n = \frac{3 - u_n}{2} \ge 0$$
car $u_n \le 3$. La suite est croissante et majorée par $3$. On peut aussi calculer $u_{n+1} - 3 = \frac{u_n - 3}{2}$, donc $3 - u_{n+1} = \frac{3 - u_n}{2}$ : par récurrence, $3 - u_n = \frac{2}{2^n} = \frac{1}{2^{n-1}}$ pour $n \ge 1$, et $u_n = 3 - \frac{1}{2^{n-1}}$. Vérification : $u_0 = 1$, $u_1 = \frac{4}{2} = 2 = 3 - 1$, $u_2 = \frac{5}{2} = 2{,}5 = 3 - \frac12$.

**Erreurs classiques en récurrence.**
- **Oublier l'initialisation** : l'hérédité seule ne suffit pas (la propriété « $n = n + 1$ » est héréditaire… et fausse).
- **Ne pas utiliser l'hypothèse de récurrence** : dans l'hérédité, on suppose $P(n)$ vraie pour un $n$ **fixé**, puis on démontre $P(n+1)$. Le $n$ n'est pas quelconque, c'est celui de l'hypothèse.
- **Sauter la conclusion** : toujours terminer par « donc par récurrence, $P(n)$ est vraie pour tout $n \ge n_0$ ».
- **Initialisation au mauvais rang** : si l'hérédité n'est démontrée que pour $n \ge 4$, l'initialisation doit être faite en $n_0 = 4$, voire aux premiers rangs nécessaires. Exemple : l'inégalité $n^2 \le 2^n$ est vraie pour $n = 1$ ($1 \le 2$), fausse pour $n = 3$ ($9 > 8$), puis vraie pour tout $n \ge 4$ : on l'initialise donc à $n = 4$.

> **Quand penser à la récurrence ?** Quand une propriété dépend d'un entier $n$ et que le passage de $n$ à $n+1$ fait apparaître un terme supplémentaire (somme), un facteur supplémentaire (puissance), ou la relation $u_{n+1} = f(u_n)$.`,
      },
      {
        title: "8. Modélisation et problèmes concrets",
        kind: "cours",
        body: r`**Démarche de modélisation.** Pour un problème concret :
1. identifier la grandeur qui évolue et lui donner une notation $u_n$ (indice $n$ = nombre d'étapes, années, rangées…) ;
2. écrire la relation de passage $u_{n+1} = f(u_n)$ et reconnaître une suite arithmétique ou géométrique ;
3. exprimer $u_n$ en fonction de $n$ ;
4. répondre à la question posée (valeur en une étape donnée, somme cumulée, seuil à atteindre) et vérifier la cohérence de l'unité et de l'ordre de grandeur.

**Pourcentages et coefficients multiplicateurs.**
- Augmenter de $t\%$ : multiplier par $1 + \frac{t}{100}$.
- Diminuer de $t\%$ : multiplier par $1 - \frac{t}{100}$.
- Une hausse de $t\%$ suivie d'une baisse de $t\%$ ne ramène pas à la valeur initiale : le coefficient est $(1 + t/100)(1 - t/100) = 1 - (t/100)^2 < 1$.
*Exemple.* $100$ € augmentent de $10\%$ puis baissent de $10\%$ : $100 \times 1{,}1 \times 0{,}9 = 99$ €.

**Exemple résolu (intérêts composés).** Un capital de $5000$ € est placé à $3\%$ par an à intérêts composés. Alors $C_{n+1} = 1{,}03\,C_n$ et $C_n = 5000 \times 1{,}03^n$. La somme disponible après $10$ ans est $C_{10} = 5000 \times 1{,}03^{10}$ (soit environ $6719{,}58$ €). Les intérêts gagnés sont la différence $C_{10} - 5000$ : il ne faut pas les confondre avec $C_{10}$.

**Exemple résolu (amortissement).** Un matériel acheté $12000$ € se déprécie de $15\%$ par an. Sa valeur après $n$ années est $V_n = 12000 \times 0{,}85^n$ (suite géométrique de raison $0{,}85 < 1$, décroissante, minorée par $0$).

**Exemple résolu (escalier ou amphithéâtre).** Un amphithéâtre possède $20$ rangées ; la première comporte $18$ places et chaque rangée suivante comporte $2$ places de plus que la précédente. Le nombre de places de la rangée $n$ (en numérotant à partir de $n = 0$ pour la première) est $u_n = 18 + 2n$, suite arithmétique de raison $2$. La dernière rangée ($n = 19$) comporte $18 + 38 = 56$ places, et le nombre total de places est
$$\sum_{n=0}^{19} u_n = 20 \times \frac{18 + 56}{2} = 20 \times 37 = 740.$$

**Exemple résolu (seuil).** Une population de $1000$ habitants augmente de $2\%$ par an. Sa taille après $n$ années est $u_n = 1000 \times 1{,}02^n$. Au bout de combien d'années dépasse-t-elle $1500$ habitants ? On cherche le plus petit $n$ tel que $1{,}02^n \ge 1{,}5$. On calcule les puissances : $1{,}02^{10} \approx 1{,}2190$, $1{,}02^{20} \approx 1{,}4859$, $1{,}02^{21} \approx 1{,}5157$. Le seuil est donc atteint au bout de $21$ années. Remarquer que la résolution exacte fera appel aux logarithms en Terminale : en Première, on procède par essais successifs ou par un algorithme.

**Exemple résolu (deux placements comparés).** On place $1000$ € soit à intérêts simples (on ajoute $50$ € chaque année), soit à intérêts composés à $4\%$ (on multiplie par $1{,}04$). Simple : $a_n = 1000 + 50n$ (arithmétique). Composé : $b_n = 1000 \times 1{,}04^n$ (géométrique). Pour $n = 1$ : $a_1 = 1050 > b_1 = 1040$. Pour $n = 10$ : $a_{10} = 1500$ et $b_{10} = 1000 \times 1{,}04^{10} \approx 1480{,}24$. Pour $n = 20$ : $a_{20} = 2000$ et $b_{20} = 1000 \times 1{,}04^{20} \approx 2191{,}12$ : le placement composé dépasse le placement simple autour de la onzième année et s'envole ensuite. La croissance géométrique l'emporte toujours à long terme sur la croissance arithmétique (voir approfondissement).

**Exemple résolu (somme cumulée).** Chaque mois, une entreprise produit $200$ pièces le premier mois, puis sa production augmente de $30$ pièces par mois pendant un an. La production du mois $n$ (à partir de $n = 0$) est $u_n = 200 + 30n$, et la production annuelle totale est
$$\sum_{n=0}^{11} (200 + 30n) = 12 \times 200 + 30 \times \frac{11 \times 12}{2} = 2400 + 30 \times 66 = 4380.$$
Ici on a utilisé la linéarité de la somme et $\sum_{n=0}^{11} n = \frac{11 \times 12}{2} = 66$.

> **Erreur classique.** Confondre « la production du douzième mois » $u_{11} = 530$ et « la production annuelle » $4380$. Toujours se demander si la question porte sur un **terme** ou sur une **somme**.`,
      },
      {
        title: "Erreurs fréquentes et pièges",
        body: r`- **Confondre suite et terme.** $(u_n)$ est la suite, $u_n$ est un nombre. On n'écrit pas « la suite $u_n = 2n+1$ est croissante » mais « la suite $(u_n)$ définie par $u_n = 2n+1$ est croissante ».
- **Se tromper d'indice.** $u_{n+1}$ est le terme d'indice $n+1$, pas « $u_n$ plus $1$ ». Pour $u_0 + \cdots + u_n$, il y a $n + 1$ termes ; pour $\sum_{k=p}^{n} u_k$, il y a $n - p + 1$ termes.
- **Oublier le terme initial** dans une suite définie par récurrence : $u_{n+1} = 2u_n$ ne détermine rien sans $u_0$.
- **Appliquer la formule de somme géométrique sans vérifier $q \ne 1$.** Si $q = 1$, la somme vaut (nombre de termes) $\times$ premier terme.
- **Se tromper d'exposant dans la somme géométrique.** $u_0 + \cdots + u_n = u_0\frac{1 - q^{n+1}}{1 - q}$ (exposant $n+1$) ; $u_0 + \cdots + u_{n-1} = u_0\frac{1 - q^n}{1 - q}$ (exposant $n$).
- **Confondre hausse et coefficient.** Une hausse de $5\%$ est une multiplication par $1{,}05$, pas par $0{,}05$ ni par $5$. Une baisse de $5\%$ est une multiplication par $0{,}95$.
- **Étudier le quotient sans vérifier le signe des termes.** $\frac{u_{n+1}}{u_n} \ge 1$ ne donne la croissance que si $u_n > 0$ pour tout $n$.
- **Croire que « non croissante » signifie « décroissante ».** La négation de « pour tout $n$, $u_{n+1} \ge u_n$ » est « il existe $n$ tel que $u_{n+1} < u_n$ ».
- **Oublier l'initialisation ou la conclusion dans une récurrence.** Les trois temps sont obligatoires et valent des points.
- **Mal initialiser une récurrence.** Si l'hérédité ne fonctionne qu'à partir d'un certain rang, initialiser à ce rang.
- **Croire qu'une suite majorée converge ou qu'une suite non majorée a une limite infinie** : c'est hors programme en Première, mais en Terminale on apprend que « croissante et majorée » entraîne la convergence, pas « majorée » toute seule (ex. $(-1)^n$ est majorée et divergente).
- **Confondre majorant et maximum.** Un majorant n'est pas forcément atteint : $2 - \frac{1}{n+1} < 2$ pour tout $n$, donc $2$ majore la suite sans être un maximum.
- **Écrire $u_n \le M$ pour « il existe $n$ tel que… ».** La majoration est un énoncé universel : « pour tout $n \in \mathbb{N}$ ».

> **Réflexe.** Avant de rendre, vérifier pour chaque question : ai-je précisé l'ensemble des indices ? Ai-je distingué terme et somme ? Ai-je justifié le signe de la différence ou du quotient ?`,
      },
      {
        title: "Approfondissement — niveau grands lycées (LLG / Henry-IV)",
        kind: "approfondissement",
        body: r`Les compléments suivants vont au-delà du programme strict de Première, mais ils sont classiques dans les DS des grands lycées et préparent directement la Terminale. Chaque résultat est démontré ou clairement signalé comme admis.

**A. Suites arithmético-géométriques.** Une suite définie par $u_{n+1} = a\,u_n + b$ ($a \ne 1$) n'est en général ni arithmétique ni géométrique. On cherche un **point fixe** $\ell$ vérifiant $\ell = a\ell + b$, soit $\ell = \frac{b}{1 - a}$. Alors
$$u_{n+1} - \ell = a(u_n - \ell).$$
La suite $v_n = u_n - \ell$ est donc géométrique de raison $a$, d'où $v_n = v_0\,a^n$ et
$$u_n = \ell + (u_0 - \ell)\,a^n.$$
*Exemple.* $u_0 = 1$ et $u_{n+1} = 2u_n + 3$. Point fixe : $\ell = 2\ell + 3$, donc $\ell = -3$. Alors $u_{n+1} + 3 = 2(u_n + 3)$, la suite $v_n = u_n + 3$ est géométrique de raison $2$ et $v_0 = 4$, donc $v_n = 4 \times 2^n = 2^{n+2}$ et $u_n = 2^{n+2} - 3$. Vérification : $u_0 = 4 - 3 = 1$, $u_1 = 8 - 3 = 5 = 2 \times 1 + 3$, $u_2 = 16 - 3 = 13$.

**B. Convergence : définition et premiers exemples (ouverture Terminale).** On dit qu'une suite $(u_n)$ **converge** vers un réel $\ell$ si
$$\forall \varepsilon > 0,\ \exists N \in \mathbb{N},\ \forall n \ge N,\ |u_n - \ell| \le \varepsilon.$$
On note $\lim\limits_{n \to +\infty} u_n = \ell$. *Exemples.*
- $u_n = \frac1n$ converge vers $0$ : pour $\varepsilon > 0$, prenons $N = \lfloor 1/\varepsilon \rfloor + 1$ (partie entière) ; pour $n \ge N$, $n > 1/\varepsilon$ donc $0 < \frac1n < \varepsilon$.
- $u_n = (-1)^n$ ne converge vers aucun réel : si elle convergeait vers $\ell$, ses termes seraient à la fois proches de $1$ et de $-1$, ce qui est impossible pour $\varepsilon = \frac12$.
- **Théorème de la limite monotone (admis).** Toute suite croissante et majorée converge ; toute suite décroissante et minorée converge. C'est le théorème central sur les suites en Terminale. Application : la suite $u_n = \frac{2n+1}{n+1}$ est croissante et majorée par $2$ ; elle converge vers une limite $\ell \le 2$ qui vérifie $u_n = 2 - \frac{1}{n+1}$, et comme $\frac{1}{n+1} \to 0$, $\ell = 2$.
- **Suites géométriques.** Si $|q| < 1$, alors $q^n \to 0$ ; si $q = 1$, $q^n = 1$ ; si $q > 1$, $q^n \to +\infty$ ; si $q \le -1$, $(q^n)$ n'a pas de limite. *Démonstration dans le cas $0 < q < 1$ (avec le théorème admis).* La suite $(q^n)$ est strictement décroissante (car $q^{n+1} = q\,q^n < q^n$) et minorée par $0$, donc elle converge vers un réel $\ell \ge 0$. La relation $q^{n+1} = q\,q^n$ donne à la limite $\ell = q\ell$, donc $(1 - q)\ell = 0$. Comme $1 - q \ne 0$, $\ell = 0$.
- **Suite géométrique et récurrence.** Pour $q > 1$, écrivons $q = 1 + a$ avec $a > 0$ : l'inégalité de Bernoulli donne $q^n \ge 1 + na \to +\infty$ (une suite minorée par une suite tendant vers $+\infty$ tend vers $+\infty$, propriété admise). D'où la règle complète.

**C. Croissances comparées (démonstration par récurrence).** Pour tout entier $n \ge 4$, $n^2 \le 2^n$. Initialisation : pour $n = 4$, $16 = 16$. Hérédité : soit $n \ge 4$ tel que $n^2 \le 2^n$. D'une part $2n + 1 \le n^2$ (car $n^2 - 2n - 1 = (n-1)^2 - 2 \ge 9 - 2 = 7 > 0$). Donc
$$(n+1)^2 = n^2 + 2n + 1 \le 2n^2 \le 2 \times 2^n = 2^{n+1}.$$
Conclusion : $n^2 \le 2^n$ pour tout $n \ge 4$. Conséquence : $\frac{n^2}{2^n} \le 1$ pour $n \ge 4$, donc la suite $\left(\frac{n^2}{2^n}\right)$ est majorée ; à l'inverse, $2^n$ l'emporte sur $n^2$ (croissance exponentielle contre croissance polynomiale). On peut montrer de même que $n \le 2^n$ pour tout $n \ge 0$.

**D. Somme des termes d'une suite arithmético-géométrique.** Si $u_n = \ell + (u_0 - \ell)a^n$, alors
$$\sum_{k=0}^{n} u_k = (n+1)\ell + (u_0 - \ell)\frac{1 - a^{n+1}}{1 - a} \quad (a \ne 1).$$
*Exemple.* Pour $u_k = 2^{k+2} - 3$ (suite précédente), $\sum_{k=0}^{n} u_k = 4(2^{n+1} - 1) - 3(n+1)$.

**E. Suites définies par $u_{n+1} = f(u_n)$ : méthode d'étude.** Pour étudier une telle suite (sans formule explicite) :
1. calculer les premiers termes pour conjecturer le sens de variation et un éventuel encadrement ;
2. démontrer par récurrence l'encadrement (par exemple $0 \le u_n \le 2$) ;
3. en déduire le signe de $u_{n+1} - u_n = f(u_n) - u_n$ grâce à l'encadrement ;
4. si la suite est monotone et bornée, le théorème de la limite monotone assure la convergence ; la limite éventuelle $\ell$, si $f$ est continue, vérifie $\ell = f(\ell)$.
*Exemple.* $u_0 = 0$ et $u_{n+1} = \frac{u_n + 2}{2}$. Montrons que $0 \le u_n \le 2$ et que $(u_n)$ est croissante. Initialisation : $0 \le u_0 = 0 \le 2$. Hérédité : si $0 \le u_n \le 2$, alors $\frac{2}{2} \le \frac{u_n + 2}{2} \le \frac{4}{2}$, soit $1 \le u_{n+1} \le 2$, donc $0 \le u_{n+1} \le 2$. Variation : $u_{n+1} - u_n = \frac{2 - u_n}{2} \ge 0$ car $u_n \le 2$. La suite est croissante et majorée par $2$, donc convergente ; sa limite $\ell$ vérifie $\ell = \frac{\ell + 2}{2}$, d'où $\ell = 2$. On peut aussi calculer explicitement : $u_n = 2 - 2\left(\frac12\right)^n = 2 - \frac{1}{2^{n-1}}$ pour $n \ge 1$ (et $u_0 = 0$).

**F. Algorithme de seuil.** [code]
fonction seuil(A)
  n <- 0
  u <- 1
  tant que u < A faire
    u <- u * 1.05
    n <- n + 1
  fin tant que
  retourner n
[/code]
Cet algorithme renvoie le plus petit entier $n$ tel que $1{,}05^n \ge A$. Pour $A = 2$, il renvoie $n = 15$, car $1{,}05^{14} \approx 1{,}9799 < 2$ et $1{,}05^{15} \approx 2{,}0789 \ge 2$. On vérifie que la boucle s'arrête : comme $1{,}05 > 1$, la suite $1{,}05^n$ est strictement croissante et non majorée, donc dépasse $A$ pour $n$ assez grand.

**G. Somme des cubes et formule de Faulhaber (complément).** Pour tout $n \ge 1$,
$$\sum_{k=1}^{n} k^3 = \left(\frac{n(n+1)}{2}\right)^2.$$
On la démontre par récurrence : hérédité, $\left(\frac{n(n+1)}{2}\right)^2 + (n+1)^3 = \frac{(n+1)^2}{4}\left(n^2 + 4(n+1)\right) = \frac{(n+1)^2(n+2)^2}{4}$. Ce type d'identité, où la somme des cubes est le carré de la somme, est un grand classique des olympiades et des tests d'entrée.

> **Conseil de travail niveau LLG.** Pour chaque suite définie par récurrence, calcule les cinq premiers termes à la main, conjecture variation et borne, puis démontre. Pour chaque suite explicite, demande-toi si elle est arithmétique, géométrique ou arithmético-géométrique avant tout calcul de somme.`,
      },
      {
        title: "Formulaire — l'essentiel à connaître par cœur",
        kind: "formulaire",
        body: r`**Généralités.**
- Suite $(u_n)$ : fonction de $\mathbb{N}$ (ou de $\{n \in \mathbb{N} \mid n \ge n_0\}$) dans $\mathbb{R}$.
- $(u_n)$ croissante $\iff u_{n+1} - u_n \ge 0$ pour tout $n$ ; décroissante $\iff u_{n+1} - u_n \le 0$.
- Pour $u_n > 0$ : $u_{n+1} \ge u_n \iff \frac{u_{n+1}}{u_n} \ge 1$.
- Si $u_n = f(n)$ et $f$ est croissante sur $[0\,;\,+\infty[$, alors $(u_n)$ est croissante (analogue pour la décroissance).

**Suites arithmétiques.**
- $u_{n+1} = u_n + r$ ; $u_n = u_0 + nr$ ; $u_n = u_p + (n-p)r$.
- Variation : croissante si $r > 0$, constante si $r = 0$, décroissante si $r < 0$.
- Somme : $\sum_{k=p}^{n} u_k = (n - p + 1)\frac{u_p + u_n}{2}$ (nombre de termes $\times$ moyenne des extrêmes).
- $\sum_{k=1}^{n} k = \frac{n(n+1)}{2}$ ; $\sum_{k=0}^{n-1} k = \frac{n(n-1)}{2}$.

**Suites géométriques.**
- $u_{n+1} = q\,u_n$ ; $u_n = u_0 q^n$ ; $u_n = u_p q^{n-p}$.
- Pour $u_0 > 0$ : croissante si $q > 1$, constant si $q = 1$, décroissante si $0 < q < 1$ ; non monotone si $q < 0$.
- Somme ($q \ne 1$) : $\sum_{k=p}^{n} u_k = u_p\frac{1 - q^{n-p+1}}{1 - q}$ ; $\sum_{k=0}^{n} u_k = u_0\frac{1 - q^{n+1}}{1 - q}$.
- Si $q = 1$ : $\sum_{k=p}^{n} u_k = (n - p + 1)u_p$.
- Sommes de référence : $\sum_{k=1}^{n} k^2 = \frac{n(n+1)(2n+1)}{6}$ ; $\sum_{k=1}^{n} k^3 = \left(\frac{n(n+1)}{2}\right)^2$ ; $\sum_{k=0}^{n} q^k = \frac{1 - q^{n+1}}{1 - q}$ ($q \ne 1$).
- Linéarité : $\sum (\alpha u_k + \beta v_k) = \alpha\sum u_k + \beta\sum v_k$ ; $\sum_{k=p}^{n} c = (n-p+1)c$.
- Télescopage : $\sum_{k=p}^{n}(v_{k+1} - v_k) = v_{n+1} - v_p$.

**Bornes.**
- Majorée : $\exists M \in \mathbb{R},\ \forall n,\ u_n \le M$. Minorée : $\exists m \in \mathbb{R},\ \forall n,\ u_n \ge m$.
- Bornée : $\exists m, M,\ \forall n,\ m \le u_n \le M \iff \exists K \ge 0,\ \forall n,\ |u_n| \le K$.
- Suite croissante : minorée par $u_0$. Suite décroissante : majorée par $u_0$.
- Maximum = majorant atteint ; minimum = minorant atteint.

**Récurrence.**
- Initialisation : $P(n_0)$. Hérédité : $\forall n \ge n_0,\ P(n) \Rightarrow P(n+1)$. Conclusion : $\forall n \ge n_0,\ P(n)$.
- Bernoulli : pour $a \ge 0$ et $n \ge 1$, $(1+a)^n \ge 1 + na$.
- $1 + 3 + \cdots + (2n-1) = n^2$ pour $n \ge 1$.
- $n^2 \le 2^n$ pour tout $n \ge 4$.

**Modélisation.**
- Hausse de $t\%$ : coefficient $1 + \frac{t}{100}$ ; baisse de $t\%$ : coefficient $1 - \frac{t}{100}$.
- Intérêts composés au taux $t\%$ : $C_n = C_0\left(1 + \frac{t}{100}\right)^n$.
- Arithmético-géométrique $u_{n+1} = a u_n + b$ ($a \ne 1$) : $\ell = \frac{b}{1-a}$, $u_n = \ell + (u_0 - \ell)a^n$.
- Convergence (ouverture) : $|q| < 1 \Rightarrow q^n \to 0$ ; $q > 1 \Rightarrow q^n \to +\infty$ ; toute suite croissante majorée converge.`,
      },
    ],
    methods: [
      {
        title: "Calculer les termes d'une suite définie par récurrence",
        body: r`1. Écrire la relation de récurrence et vérifier le terme initial.
2. Calculer les termes demandés les uns après les autres, en respectant l'ordre des indices.
3. Éventuellement, conjecturer une formule explicite et la démontrer par récurrence.
4. Contrôler le calcul du terme suivant en réinjectant le précédent.

**Exemple.** Soit $u_0 = 2$ et $u_{n+1} = 3u_n - 4$ pour tout $n \in \mathbb{N}$. Calculer $u_1$, $u_2$, $u_3$.
$u_1 = 3 \times 2 - 4 = 2$ ; $u_2 = 3 \times 2 - 4 = 2$ ; $u_3 = 3 \times 2 - 4 = 2$. On conjecture que $u_n = 2$ pour tout $n$ : c'est vrai par récurrence (initialisation $u_0 = 2$ ; si $u_n = 2$ alors $u_{n+1} = 6 - 4 = 2$). La suite est constante égale à $2$.`,
      },
      {
        title: "Montrer qu'une suite est arithmétique ou géométrique",
        body: r`1. Pour une suite arithmétique : calculer $u_{n+1} - u_n$ en fonction de $n$ et montrer que le résultat est une constante $r$ indépendante de $n$. Conclure : arithmétique de raison $r$.
2. Pour une suite géométrique : s'assurer que $u_n \ne 0$ pour tout $n$ (souvent termes strictement positifs), calculer $\frac{u_{n+1}}{u_n}$ et montrer que le résultat est une constante $q$ indépendante de $n$.
3. Si la suite est définie par une formule du type $u_n = f(n)$, on peut aussi reconnaître $f(n) = an + b$ (arithmétique de raison $a$) ou $f(n) = c \times q^n$ (géométrique de raison $q$).
4. Préciser le premier terme et la raison.

**Exemple.** Soit $(u_n)$ définie par $u_n = \frac{2^{n+2}}{3^n}$ pour $n \in \mathbb{N}$. Alors $u_n = 4 \times \left(\frac23\right)^n$, donc
$$\frac{u_{n+1}}{u_n} = \frac{4 \times (2/3)^{n+1}}{4 \times (2/3)^n} = \frac23.$$
La suite est géométrique de raison $\frac23$ et de premier terme $u_0 = 4$. *Autre exemple.* $v_n = \frac{3n - 1}{4}$ : $v_{n+1} - v_n = \frac{3(n+1) - 1 - (3n-1)}{4} = \frac34$, donc $(v_n)$ est arithmétique de raison $\frac34$, de premier terme $v_0 = -\frac14$.`,
      },
      {
        title: "Déterminer le terme général et calculer un terme éloigné",
        body: r`1. Identifier le type : si $u_{n+1} - u_n = r$ constant, arithmétique ; si $u_{n+1}/u_n = q$ constant, géométrique.
2. Trouver le premier terme connu (souvent $u_0$, parfois $u_p$ donné).
3. Appliquer $u_n = u_0 + nr$ ou $u_n = u_p + (n-p)r$ (arithmétique) ; $u_n = u_0 q^n$ ou $u_n = u_p q^{n-p}$ (géométrique).
4. Pour deux termes connus $u_p$ et $u_q$, remarquer que $u_q - u_p = (q-p)r$ (arithmétique) ou $u_q = u_p q^{q-p}$ (géométrique).

**Exemple.** $(u_n)$ est arithmétique, $u_3 = 11$ et $u_8 = 31$. Alors $u_8 - u_3 = 5r$, donc $20 = 5r$ et $r = 4$. Puis $u_0 = u_3 - 3r = 11 - 12 = -1$, d'où $u_n = 4n - 1$ et $u_{20} = 4 \times 20 - 1 = 79$. *Exemple géométrique.* $(v_n)$ est géométrique à termes positifs, $v_1 = 6$ et $v_4 = 48$. Alors $v_4 = v_1 q^3$, soit $48 = 6q^3$, $q^3 = 8$, $q = 2$ (unique racine réelle), $v_0 = \frac{v_1}{q} = 3$ et $v_n = 3 \times 2^n$.`,
      },
      {
        title: "Calculer une somme de termes",
        body: r`1. Identifier la nature de la suite et repérer le nombre de termes : de l'indice $p$ à l'indice $n$, il y a $n - p + 1$ termes.
2. Arithmétique : somme $=$ nombre de termes $\times \frac{\text{premier} + \text{dernier}}{2}$.
3. Géométrique : si $q \ne 1$, somme $=$ premier terme $\times \frac{1 - q^{\text{nombre de termes}}}{1 - q}$ ; si $q = 1$, somme $=$ nombre de termes $\times$ premier terme.
4. Si la somme est une combinaison de plusieurs suites, utiliser la linéarité et les sommes de référence.

**Exemple.** Calculer $S = 5 + 8 + 11 + \cdots + 101$. C'est une somme de termes d'une suite arithmétique de raison $3$ et de premier terme $5$. Le terme général est $5 + 3k$ ; il vaut $101$ pour $3k = 96$, soit $k = 32$. Il y a donc $33$ termes. Alors
$$S = 33 \times \frac{5 + 101}{2} = 33 \times 53 = 1749.$$
*Exemple géométrique.* $T = 3 + 6 + 12 + \cdots + 3 \times 2^{9}$ : $10$ termes, premier terme $3$, raison $2$, donc $T = 3 \times \frac{1 - 2^{10}}{1 - 2} = 3(2^{10} - 1) = 3 \times 1023 = 3069$.`,
      },
      {
        title: "Étudier le sens de variation d'une suite",
        body: r`1. Si la suite est donnée par une formule explicite, calculer $u_{n+1} - u_n$ ou, si les termes sont strictement positifs, comparer $\frac{u_{n+1}}{u_n}$ à $1$.
2. Ou bien étudier les variations de la fonction $f$ telle que $u_n = f(n)$ sur $[n_0\,;\,+\infty[$ (dérivée ou forme canonique).
3. Conclure avec précision : strictement croissante, croissante, décroissante, constante ou non monotone.
4. Pour une suite définie par récurrence, majorer ou minorer $u_n$ par récurrence, puis en déduire le signe de $u_{n+1} - u_n$.

**Exemple.** Étudier la suite $u_n = \frac{2n + 3}{2^n}$ pour $n \ge 0$. Tous les termes sont strictement positifs, donc
$$\frac{u_{n+1}}{u_n} = \frac{2n+5}{2^{n+1}} \times \frac{2^n}{2n+3} = \frac{2n+5}{2(2n+3)}.$$
Or $2n + 5 < 4n + 6 = 2(2n+3)$ pour tout $n \ge 0$, donc $\frac{u_{n+1}}{u_n} < 1$ et $u_{n+1} < u_n$ : la suite est strictement décroissante. On a $u_0 = 3$, $u_1 = \frac52 = 2{,}5$, $u_2 = \frac74 = 1{,}75$, ce qui confirme.`,
      },
      {
        title: "Démontrer une propriété par récurrence",
        body: r`1. Écrire clairement la propriété $P(n)$ et le rang de départ $n_0$.
2. Initialisation : vérifier $P(n_0)$ par un calcul explicite.
3. Hérédité : « Soit $n \ge n_0$ tel que $P(n)$ soit vraie. » Puis utiliser l'hypothèse de récurrence pour démontrer $P(n+1)$, les calculs étant rédigés.
4. Conclusion : « Par le principe de récurrence, $P(n)$ est vraie pour tout $n \ge n_0$. »

**Exemple.** Montrer que pour tout $n \ge 1$, $u_n = 1 + \frac{1}{2} + \cdots + \frac{1}{n}$ vérifie $u_{2^n} \ge 1 + \frac{n}{2}$.
Initialisation : pour $n = 1$, $u_2 = 1 + \frac12 = \frac32 \ge 1 + \frac12$, vrai. Hérédité : supposons $u_{2^n} \ge 1 + \frac{n}{2}$ pour un $n \ge 1$. Alors
$$u_{2^{n+1}} = u_{2^n} + \sum_{k=2^n+1}^{2^{n+1}} \frac1k \ge u_{2^n} + 2^n \times \frac{1}{2^{n+1}},$$
car chacun des $2^n$ termes ajoutés est au moins égal au plus petit d'entre eux, $\frac{1}{2^{n+1}}$. Donc $u_{2^{n+1}} \ge u_{2^n} + \frac12 \ge 1 + \frac{n}{2} + \frac12 = 1 + \frac{n+1}{2}$. Conclusion : pour tout $n \ge 1$, $u_{2^n} \ge 1 + \frac{n}{2}$. (Cela montre que la suite croissante $u_n$ n'est pas majorée : elle dépasse tout $M$ pour $n = 2^k$ assez grand.)`,
      },
      {
        title: "Modéliser une situation par une suite et résoudre un seuil",
        body: r`1. Nommer $u_n$ la grandeur étudiée à l'étape $n$ et préciser ce que représente $n$ (années, mois, rangées…).
2. Écrire la relation entre $u_{n+1}$ et $u_n$ à partir de l'énoncé (ajout constant, pourcentage, etc.).
3. Reconnaître une suite arithmétique ou géométrique, donner $u_0$ et la raison, puis $u_n$.
4. Pour un seuil, calculer les termes successifs ou utiliser un algorithme ; pour un cumul, utiliser la formule de somme adaptée.

**Exemple.** Un carrefour comptait $800$ passages par jour en 2025 ; le trafic augmente de $6\%$ par an. On note $u_n$ le trafic en $2025 + n$. Alors $u_0 = 800$, $u_{n+1} = 1{,}06\,u_n$ et $u_n = 800 \times 1{,}06^n$. En $2030$ ($n = 5$), $u_5 = 800 \times 1{,}06^5$. Or $1{,}06^5 \approx 1{,}3382$, donc $u_5 \approx 1070{,}6$ passages par jour. Pour savoir au bout de combien d'années le trafic aura doublé, on cherche le plus petit $n$ tel que $1{,}06^n \ge 2$ : $1{,}06^{11} \approx 1{,}8983 < 2$ et $1{,}06^{12} \approx 2{,}0122 \ge 2$, donc le trafic double entre $2036$ et $2037$ : $12$ ans après $2025$, soit en $2037$.`,
      },
    ],
  },
};
