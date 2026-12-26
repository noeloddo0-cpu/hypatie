import type { CoursePack } from "./types";

const r = String.raw;

/**
 * Cours complet — Seconde, chapitres « Équations, inéquations et tableaux de signes »
 * et « Vecteurs et coordonnées ».
 * Niveau grands lycées (LLG / Henry-IV) : cours rigoureux, méthodes types,
 * approfondissements et formulaire. Rédaction originale.
 */
export const coursSeconde3: Record<string, CoursePack> = {
  "2nde-equations": {
    objectives: [
      "Résoudre une équation du premier degré, y compris avec des fractions ou un paramètre",
      "Résoudre une équation produit nul ou une équation quotient après avoir déterminé les valeurs interdites",
      "Résoudre une équation du type $x^2 = a$ ou $|x - a| = r$ et écrire l'ensemble des solutions",
      "Résoudre une inéquation du premier degré en justifiant chaque équivalence",
      "Étudier le signe d'un produit ou d'un quotient de facteurs affines et construire un tableau de signes",
      "Résoudre une inéquation produit, une inéquation quotient ou une inéquation avec valeur absolue",
      "Mettre un problème concret en équation ou en inéquation et vérifier la validité des solutions obtenues",
    ],
    sections: [
      {
        title: "Introduction : résoudre, ce n'est pas calculer",
        body: r`Résoudre une équation ou une inéquation est l'une des activités les plus anciennes des mathématiques, et l'une des plus exigeantes : il ne s'agit pas d'enchaîner des calculs, mais de **décrire exactement l'ensemble de tous les nombres qui rendent une affirmation vraie**. Une solution oubliée, une valeur interdite acceptée à tort, un crochet mal placé, et la réponse est fausse.

En Seconde, ce chapitre consolide et dépasse le collège. On y apprend à résoudre des équations produit, des équations quotient, des inéquations rationnelles et des inéquations avec valeur absolue, en s'appuyant sur un outil central : le **tableau de signes**. C'est aussi le chapitre où l'on apprend à distinguer un calcul (qui transforme une expression) d'une équivalence (qui conserve exactement l'ensemble des solutions).

**Prérequis de collège** : développer et factoriser (facteur commun, identités remarquables), calculer avec des fractions et des nombres négatifs, reconnaître une équation du premier degré, utiliser la règle « diviser par un négatif change le sens de l'inégalité » (souvent mal maîtrisée), et connaître la notion de valeur absolue comme distance.

**Attentes des grands lycées.** En DS, à Louis-le-Grand comme à Henri-IV, une question de résolution d'équation n'est jamais notée sur le seul résultat : on attend
- la **justification de chaque équivalence** (on ajoute, on multiplie par un réel non nul et de signe connu) ;
- la **détermination des valeurs interdites** avant toute manipulation de quotient ;
- la **conclusion par un ensemble de solutions** noté $S$, écrit en intervalle ou en réunion d'intervalles ;
- la **vérification** des solutions, en particulier pour les équations quotient et les problèmes concrets.

**Objectif du chapitre.** À la fin, tu dois savoir résoudre une équation ou une inéquation en choisissant la bonne stratégie : isoler l'inconnue, factoriser, ramener à zéro, construire un tableau de signes, ou traduire une valeur absolue par une distance.`,
      },
      {
        title: "1. Équations : vocabulaire, équivalence et premier degré",
        body: r`**Définition.** Une **équation** est une égalité dans laquelle figure une inconnue, souvent notée $x$. **Résoudre** l'équation dans un ensemble de référence $E$ (par défaut $E = \mathbb{R}$), c'est déterminer l'ensemble $S$ de tous les éléments de $E$ qui, mis à la place de l'inconnue, rendent l'égalité vraie. Ces éléments sont les **solutions** de l'équation.

Deux équations sont **équivalentes** lorsqu'elles ont exactement le même ensemble de solutions sur un même ensemble de référence. On les relie par le symbole $\iff$.

**Exemple.** Dans $\mathbb{R}$, l'équation $2x + 3 = 7$ a pour unique solution $2$, donc $S = \{2\}$. Dans $\mathbb{Z}$, l'équation $3x = 7$ n'a aucune solution, car $\frac73 \notin \mathbb{Z}$ : on écrit $S = \varnothing$. Une même équation peut donc avoir des ensembles de solutions différents selon l'ensemble de référence.

**Règles de transformation.** Soient $a$, $b$, $c$ trois réels.
- Ajouter ou retrancher un même réel aux deux membres conserve l'équivalence : $a = b \iff a + c = b + c$.
- Multiplier ou diviser les deux membres par un même réel **non nul** conserve l'équivalence : $a = b \iff ac = bc$ pour $c \ne 0$.

Ces règles se déduisent des propriétés de l'addition et de la multiplication dans $\mathbb{R}$. En particulier, on ne divise jamais par $0$, et on ne multiplie jamais les deux membres par une expression contenant l'inconnue sans discuter les cas où elle s'annule.

**Théorème (équation du premier degré).** Soient $a$ et $b$ deux réels. L'équation $ax + b = 0$ vérifie :
- si $a \ne 0$, elle admet une unique solution $x = -\frac{b}{a}$ ;
- si $a = 0$ et $b = 0$, tout réel est solution : $S = \mathbb{R}$ ;
- si $a = 0$ et $b \ne 0$, elle n'a aucune solution : $S = \varnothing$.

**Démonstration.** En ajoutant $-b$ aux deux membres, $ax + b = 0 \iff ax = -b$. Si $a \ne 0$, on multiplie par $\frac1a$ : $x = -\frac{b}{a}$. Cette valeur vérifie l'équation, et toute solution lui est égale (si $ax = -b$ et $a \ne 0$, alors $x = \frac{-b}{a}$). Si $a = 0$, l'équation devient $0 \times x = -b$, c'est-à-dire $0 = -b$ : elle est vraie pour tout réel si $b = 0$, fausse pour tout réel si $b \ne 0$.

**Exemple résolu.** Résoudre $5x - 7 = 2x + 8$.
$$5x - 7 = 2x + 8 \iff 5x - 2x = 8 + 7 \iff 3x = 15 \iff x = \frac{15}{3} = 5.$$
Donc $S = \{5\}$. **Vérification** : $5 \times 5 - 7 = 18$ et $2 \times 5 + 8 = 18$. La vérification est une sécurité, pas une démonstration : elle confirme le résultat mais ne prouve pas l'unicité.

**Erreur classique : les cas dégénérés.** L'équation $0x = 3$ n'a pas de solution, car aucun réel ne vérifie $0 = 3$. L'équation $0x = 0$ a pour ensemble de solutions $\mathbb{R}$ : écrire « $0 = 0$, donc $x = 0$ » serait faux.

**Équation avec un paramètre.** On considère $(m - 5)x = m - 1$, où $m$ est un réel fixé. Le coefficient de $x$ dépend de $m$ : il faut discuter.
- Si $m \ne 5$, alors $m - 5 \ne 0$ et $x = \frac{m-1}{m-5}$ : unique solution.
- Si $m = 5$, l'équation devient $0x = 4$, qui n'a aucune solution.
On ne peut donc pas écrire $x = \frac{m-1}{m-5}$ sans avoir exclu $m = 5$.

> **À retenir.** Une équation n'est pas « une suite de calculs » : chaque transformation doit être une équivalence, et la conclusion est toujours un ensemble de solutions.`,
      },
      {
        title: "2. Se ramener au premier degré : développer, fractions, factoriser",
        body: r`Beaucoup d'équations ne sont pas écrites sous la forme $ax + b = 0$, mais il est souvent possible de les y ramener en développant, en réduisant ou en factorisant. **Attention** : $x^2$ n'est pas du premier degré ; on ne l'élimine que s'il s'annule par un calcul algébrique légitime.

**Méthode du développement.** On développe chaque membre, on regroupe les termes en $x$ dans un membre et les constantes dans l'autre, puis on conclut.

**Exemple 1.** $3(x - 2) - 2(2x + 1) = 5x - 4$.
$$3x - 6 - 4x - 2 = 5x - 4 \iff -x - 8 = 5x - 4 \iff -6x = 4 \iff x = -\frac{4}{6} = -\frac23.$$
Donc $S = \{-\frac23\}$. Vérification : à gauche, $3(-\frac83) - 2(-\frac13) = -8 + \frac23 = -\frac{22}{3}$ ; à droite, $5(-\frac23) - 4 = -\frac{10}{3} - \frac{12}{3} = -\frac{22}{3}$.

**Exemple 2 (fractions).** $\frac{x-1}{2} - \frac{x+2}{3} = 1$. On multiplie les deux membres par $6 > 0$ :
$$3(x-1) - 2(x+2) = 6 \iff 3x - 3 - 2x - 4 = 6 \iff x - 7 = 6 \iff x = 13.$$
Donc $S = \{13\}$. Vérification : $\frac{12}{2} - \frac{15}{3} = 6 - 5 = 1$.

**Cas où $x^2$ disparaît.** Certaines équations contiennent $x^2$, mais les termes en $x^2$ s'annulent après développement :
- $(x+1)^2 = x^2 + 2x + 1$ : le membre de gauche vaut $x^2 + 2x + 1$, l'équation est vraie pour tout réel $x$, donc $S = \mathbb{R}$.
- $(x+1)^2 = x^2 + 2x + 3 \iff x^2 + 2x + 1 = x^2 + 2x + 3 \iff 1 = 3$ : impossible, donc $S = \varnothing$.

**Ne jamais diviser par une expression qui peut s'annuler.** Pour résoudre $(x-1)(x-3) = (x-1)(2x+5)$, on ne divise pas par $x - 1$ : on perdrait la solution $x = 1$. On transpose et on factorise :
$$(x-1)(x-3) - (x-1)(2x+5) = 0 \iff (x-1)\big[(x-3) - (2x+5)\big] = 0 \iff (x-1)(-x - 8) = 0.$$
Un produit de facteurs est nul si et seulement si l'un des facteurs est nul, donc $x = 1$ ou $x = -8$. Ainsi $S = \{-8\,;\,1\}$. Vérification pour $x = -8$ : $(-9)(-11) = 99$ et $(-9)(-11) = 99$.

**Exemple 3 (puissances).** $x^3 = x \iff x^3 - x = 0 \iff x(x^2 - 1) = 0 \iff x(x-1)(x+1) = 0$, d'où $S = \{-1\,;\,0\,;\,1\}$. Ici encore, diviser par $x$ aurait fait perdre la solution $0$.

> **Règle d'or.** Transposer, factoriser, puis utiliser « un produit est nul si et seulement si l'un de ses facteurs est nul ». Diviser par une expression contenant $x$ fait perdre des solutions.`,
      },
      {
        title: "3. Équations produit nul et équations du type x² = a",
        body: r`**Théorème (produit nul).** Pour tous réels $A$ et $B$ :
$$A \times B = 0 \iff A = 0 \text{ ou } B = 0.$$
Dans $\mathbb{R}$, un produit est nul si et seulement si l'un au moins de ses facteurs est nul. Plus généralement, $A_1 A_2 \cdots A_n = 0$ si et seulement si l'un des facteurs $A_i$ est nul.

**Conséquence majeure.** Pour résoudre une équation, il faut chercher à obtenir **un produit égal à zéro**, et non une somme. Il n'y a aucune règle du type « produit égal à $2$ donc l'un des facteurs vaut $2$ ».

**Contre-exemple.** L'équation $(x-1)(x-2) = 2$ n'équivaut pas à « $x - 1 = 2$ ou $x - 2 = 2$ ». On développe et on transpose :
$$x^2 - 3x + 2 = 2 \iff x^2 - 3x = 0 \iff x(x-3) = 0 \iff x = 0 \text{ ou } x = 3.$$
Donc $S = \{0\,;\,3\}$. On vérifie : $(-1)(-2) = 2$ et $(2)(1) = 2$.

**Équation du type $x^2 = a$.** Soit $a$ un réel.
- si $a > 0$ : $x^2 = a \iff x = \sqrt{a}$ ou $x = -\sqrt{a}$, donc $S = \{-\sqrt{a}\,;\,\sqrt{a}\}$ ;
- si $a = 0$ : $x^2 = 0 \iff x = 0$, donc $S = \{0\}$ ;
- si $a < 0$ : l'équation n'a pas de solution réelle, car $x^2 \ge 0 > a$ pour tout réel $x$ : $S = \varnothing$.

**Démonstration.** Pour $a \ge 0$, on écrit
$$x^2 - a = x^2 - (\sqrt{a})^2 = (x - \sqrt{a})(x + \sqrt{a}).$$
L'équation $x^2 = a$ équivaut donc à $(x - \sqrt{a})(x + \sqrt{a}) = 0$, soit $x = \sqrt{a}$ ou $x = -\sqrt{a}$. Pour $a < 0$, tout carré de réel est positif ou nul, donc ne peut égaler $a$.

**Exemples.**
- $x^2 = 7 \iff x = \sqrt7$ ou $x = -\sqrt7$, donc $S = \{-\sqrt7\,;\,\sqrt7\}$. On n'écrit jamais $x = \sqrt7$ seulement.
- $x^2 = -4$ : $S = \varnothing$ dans $\mathbb{R}$.
- $(x-2)^2 = 3 \iff x - 2 = \sqrt3$ ou $x - 2 = -\sqrt3 \iff x = 2 + \sqrt3$ ou $x = 2 - \sqrt3$. Donc $S = \{2 - \sqrt3\,;\,2 + \sqrt3\}$.
- $x^2 + 1 = 0 \iff x^2 = -1$ : pas de solution réelle.

**Équation $A^2 = B^2$.** Pour tous réels $A$ et $B$ :
$$A^2 = B^2 \iff A^2 - B^2 = 0 \iff (A - B)(A + B) = 0 \iff A = B \text{ ou } A = -B.$$
**Exemple.** $(2x - 1)^2 = (x + 3)^2 \iff 2x - 1 = x + 3$ ou $2x - 1 = -(x + 3)$. La première donne $x = 4$ ; la seconde donne $3x = -2$, donc $x = -\frac23$. Ainsi $S = \{-\frac23\,;\,4\}$.

**Équation produit à trois facteurs.** $(x - 1)(x + 2)(2x - 3) = 0 \iff x = 1$ ou $x = -2$ ou $x = \frac32$, donc $S = \{-2\,;\,1\,;\,\frac32\}$.

> **Piège.** $\sqrt{16} = 4$, mais l'équation $x^2 = 16$ a **deux** solutions, $4$ et $-4$. Le symbole $\sqrt{\ }$ désigne la racine carrée positive ; il ne faut pas confondre « calculer une racine » et « résoudre $x^2 = a$ ».`,
      },
      {
        title: "4. Équations quotients et valeurs interdites",
        body: r`Un **quotient** $\frac{A(x)}{B(x)}$ n'a de sens que lorsque $B(x) \ne 0$. Les réels qui annulent le dénominateur sont les **valeurs interdites** : ils sont exclus de l'ensemble de référence avant toute résolution.

**Théorème (quotient nul).** Pour des expressions $A(x)$ et $B(x)$ :
$$\frac{A(x)}{B(x)} = 0 \iff A(x) = 0 \text{ et } B(x) \ne 0.$$
**Démonstration.** Si $B(x) \ne 0$, multiplier par $B(x)$ ne change pas l'équivalence : $\frac{A(x)}{B(x)} = 0 \iff A(x) = 0 \times B(x) = 0$. Si $B(x) = 0$, le quotient n'est pas défini. D'où la condition.

**Exemple 1.** $\frac{x-3}{x+1} = 0$. Valeur interdite : $x = -1$. Le numérateur s'annule pour $x = 3$, qui est différent de $-1$. Donc $S = \{3\}$.

**Exemple 2 (piège de la simplification).** $\frac{x^2 - 4}{x - 2} = 0$. Valeur interdite : $x = 2$. On factorise le numérateur : $x^2 - 4 = (x-2)(x+2)$. L'équation devient $\frac{(x-2)(x+2)}{x-2} = 0$, soit $x + 2 = 0$ pour $x \ne 2$. La seule solution acceptable est donc $x = -2$, et $S = \{-2\}$. Si l'on avait simplifié sans préciser $x \ne 2$, on aurait pu accepter $x = 2$ à tort.

**Équation $\frac{A(x)}{B(x)} = k$ avec $k$ constante.** Pour un réel $k$ fixé :
$$\frac{A(x)}{B(x)} = k \iff A(x) = k\,B(x) \text{ et } B(x) \ne 0.$$
Ici $k$ est une constante : on multiplie par $B(x)$ sans changer le sens d'une égalité, mais la condition $B(x) \ne 0$ reste obligatoire.

**Exemple 3.** $\frac{2x - 5}{x - 1} = 3$. Valeur interdite : $x = 1$. Pour $x \ne 1$ :
$$2x - 5 = 3(x - 1) \iff 2x - 5 = 3x - 3 \iff x = -2.$$
Comme $-2 \ne 1$, la solution est valable : $S = \{-2\}$. Vérification : $\frac{-9}{-3} = 3$.

**Exemple 4 (équation sans solution).** $\frac{x+1}{x-1} = 1$ avec $x \ne 1$ donne $x + 1 = x - 1$, soit $1 = -1$ : impossible. Donc $S = \varnothing$.

**Exemple 5 (attention aux valeurs interdites).** $\frac{2x}{x-3} = 2 + \frac{6}{x-3}$. La seule valeur interdite est $x = 3$. Pour $x \ne 3$, on réduit le membre de droite :
$$2 + \frac{6}{x-3} = \frac{2(x-3) + 6}{x-3} = \frac{2x}{x-3}.$$
L'égalité est donc vraie pour tout $x \ne 3$. Ainsi $S = \mathbb{R} \setminus \{3\} = ]-\infty\,;\,3[ \cup ]3\,;\,+\infty[$. Il ne faut pas écrire $S = \mathbb{R}$.

> **Méthode.** On détermine d'abord les valeurs interdites, on résout ensuite l'équation sur le domaine restant, et on vérifie que chaque solution trouvée n'est pas interdite.`,
      },
      {
        title: "5. Inéquations du premier degré et ensembles de solutions",
        body: r`**Définition.** Une **inéquation** est une inégalité ($\le$, $<$, $\ge$, $>$) contenant une inconnue. La résoudre dans $\mathbb{R}$, c'est déterminer l'ensemble $S$ des réels qui rendent l'inégalité vraie. Deux inéquations sont **équivalentes** lorsqu'elles ont le même ensemble de solutions.

**Règles d'équivalence.** Soient $a$, $b$, $c$ des réels.
1. **Translater** : $a \le b \iff a + c \le b + c$. On peut ajouter ou retrancher le même réel aux deux membres sans changer le sens.
2. **Multiplier par un réel strictement positif** : si $c > 0$, alors $a \le b \iff ac \le bc$. Le sens est conservé.
3. **Multiplier par un réel strictement négatif** : si $c < 0$, alors $a \le b \iff ac \ge bc$. Le sens est **inversé**.

**Démonstration du point 3.** Supposons $a \le b$ et $c < 0$. Alors $-c > 0$, donc en multipliant par $-c$ (règle 2) : $-ac \le -bc$. En ajoutant $ac + bc$ aux deux membres : $bc \le ac$, c'est-à-dire $ac \ge bc$. Réciproquement, si $ac \ge bc$, on applique le résultat déjà démontré (sens direct) à l'inégalité $bc \le ac$ multipliée par $c < 0$ : on obtient $bc^2 \ge ac^2$, donc $b \ge a$ après division par $c^2 > 0$, c'est-à-dire $a \le b$. Les règles pour $<$, $>$ et $\ge$ sont identiques, avec le même changement de sens.

**Exemple 1.** Résoudre $2x - 3 > 5x + 6$.
$$2x - 3 > 5x + 6 \iff 2x - 5x > 6 + 3 \iff -3x > 9.$$
On divise par $-3 < 0$ en inversant le sens : $x < \frac{9}{-3} = -3$. Donc $S = ]-\infty\,;\,-3[$. Vérification : pour $x = -4$, $2(-4) - 3 = -11$ et $5(-4) + 6 = -14$, et on a bien $-11 > -14$.

**Exemple 2 (avec fractions).** $\frac{x+1}{2} - \frac{2x-3}{3} \ge 1$. On multiplie par $6 > 0$, ce qui conserve le sens :
$$3(x+1) - 2(2x-3) \ge 6 \iff 3x + 3 - 4x + 6 \ge 6 \iff -x + 9 \ge 6 \iff -x \ge -3 \iff x \le 3.$$
Donc $S = ]-\infty\,;\,3]$.

**Exemple 3 (signe négatif dès le départ).** $4 - 3x \ge 7 \iff -3x \ge 3 \iff x \le -1$, donc $S = ]-\infty\,;\,-1]$.

**Cas dégénérés.** L'inéquation $0x \ge -2$ devient $0 \ge -2$, vraie pour tout réel : $S = \mathbb{R}$. L'inéquation $0x \ge 3$ devient $0 \ge 3$, fausse pour tout réel : $S = \varnothing$. Là encore, on ne divise pas par le coefficient $0$.

**Écriture des solutions.** On écrit l'ensemble des solutions sous forme d'intervalle ou de réunion d'intervalles :
- inégalité large ($\le$ ou $\ge$) : crochet **fermé** du côté de la borne ;
- inégalité stricte ($<$ ou $>$) : crochet **ouvert** ;
- $-\infty$ et $+\infty$ : toujours un crochet **ouvert**, car ce ne sont pas des réels.

**Ce qu'il ne faut jamais faire.** Multiplier ou diviser les deux membres par une expression contenant $x$, comme $x$ ou $x - 2$, car son signe dépend de $x$. Par exemple, $\frac{x-1}{x} > 2$ ne s'écrit pas $x - 1 > 2x$ : cela n'est vrai que si $x > 0$, et il faut traiter séparément le cas $x < 0$. Ce type d'inéquation se résout par un tableau de signes (section 7).

> **À retenir.** Une inéquation du premier degré a pour ensemble de solutions un intervalle de l'une des formes $]-\infty\,;\,a]$, $]-\infty\,;\,a[$, $[a\,;\,+\infty[$, $]a\,;\,+\infty[$, ou bien $\mathbb{R}$, ou bien $\varnothing$.`,
      },
      {
        title: "6. Signe d'un binôme affine et tableaux de signes",
        body: r`**Signe d'un binôme affine.** Soient $a \ne 0$ et $b$ un réel. Le binôme $ax + b$ s'annule en $x_0 = -\frac{b}{a}$, et
$$ax + b = a\left(x + \frac{b}{a}\right) = a(x - x_0).$$
- si $x > x_0$, alors $x - x_0 > 0$, donc $ax + b$ a le signe de $a$ ;
- si $x < x_0$, alors $x - x_0 < 0$, donc $ax + b$ a le signe de $-a$, opposé à celui de $a$.

**Moyen mnémotechnique.** « Le signe de $a$ à droite du zéro. » Si $a > 0$, on a $-$ avant $x_0$, $0$ en $x_0$, $+$ après. Si $a < 0$, on a $+$ avant $x_0$, $0$ en $x_0$, puis $-$ après.

**Exemples.** $2x - 6$ s'annule en $x = 3$, avec $a = 2 > 0$ : négatif sur $]-\infty\,;\,3[$, nul en $3$, positif sur $]3\,;\,+\infty[$. Le binôme $5 - 2x$ s'annule en $x = \frac52$, avec $a = -2 < 0$ : positif sur $]-\infty\,;\,\frac52[$, nul en $\frac52$, négatif sur $]\frac52\,;\,+\infty[$.

**Tableau de signes d'un produit.** Pour étudier le signe de $(x - 1)(x + 3)$, on détermine le signe de chaque facteur puis on applique la règle des signes.

1. Les valeurs qui annulent les facteurs sont $-3$ (pour $x + 3$) et $1$ (pour $x - 1$). On les range dans l'ordre croissant.
2. Pour $x + 3$ : $a = 1 > 0$ et le zéro est $-3$, donc $x + 3$ est négatif sur $]-\infty\,;\,-3[$, nul en $-3$, positif sur $]-3\,;\,+\infty[$.
3. Pour $x - 1$ : $a = 1 > 0$ et le zéro est $1$, donc $x - 1$ est négatif sur $]-\infty\,;\,1[$, nul en $1$, positif sur $]1\,;\,+\infty[$.
4. On multiplie les signes : sur $]-\infty\,;\,-3[$, $(-) \times (-) = +$ ; sur $]-3\,;\,1[$, $(+) \times (-) = -$ ; sur $]1\,;\,+\infty[$, $(+) \times (+) = +$. Le produit s'annule en $-3$ et en $1$.

Bilan : $(x - 1)(x + 3) > 0$ sur $]-\infty\,;\,-3[ \cup ]1\,;\,+\infty[$, $(x - 1)(x + 3) = 0$ pour $x \in \{-3\,;\,1\}$, et $(x - 1)(x + 3) < 0$ sur $]-3\,;\,1[$.

**Exemple avec un coefficient négatif : $(2x - 1)(3 - x)$.** Les zéros sont $\frac12$ et $3$.
- $2x - 1$ : $a = 2 > 0$, zéro $\frac12$, donc $-$ sur $]-\infty\,;\,\frac12[$, $+$ sur $]\frac12\,;\,+\infty[$.
- $3 - x$ : $a = -1 < 0$, zéro $3$, donc $+$ sur $]-\infty\,;\,3[$, $-$ sur $]3\,;\,+\infty[$.
- Produit : sur $]-\infty\,;\,\frac12[$, $(-)\times(+) = -$ ; sur $]\frac12\,;\,3[$, $(+)\times(+) = +$ ; sur $]3\,;\,+\infty[$, $(+)\times(-) = -$. Le produit est nul en $\frac12$ et en $3$.

**Produit de trois facteurs : $(x+1)(x-2)(3-x)$.** Zéros : $-1$, $2$, $3$.
- $x + 1$ : $a = 1 > 0$, zéro $-1$ : signes $-$ puis $+$.
- $x - 2$ : $a = 1 > 0$, zéro $2$ : signes $-$ puis $+$.
- $3 - x$ : $a = -1 < 0$, zéro $3$ : signes $+$ puis $-$.
- Produit : sur $]-\infty\,;\,-1[$, $(-)(-)(+) = +$ ; sur $]-1\,;\,2[$, $(+)(-)(+) = -$ ; sur $]2\,;\,3[$, $(+)(+)(+) = +$ ; sur $]3\,;\,+\infty[$, $(+)(+)(-) = -$.

**Cas d'un facteur au carré.** $(x - 1)^2$ est positif ou nul pour tout réel, et nul seulement en $1$ : son signe ne change pas de part et d'autre de $1$. Plus généralement, $(ax + b)^2 \ge 0$ toujours, et $(ax + b)^3$ a le même signe que $ax + b$.

> **Erreur classique.** Dans un tableau de signes, la ligne du produit ne se remplit pas « au hasard » : chaque case doit être le produit des signes situés au-dessus d'elle. On vérifie toujours que le produit final est nul exactement aux valeurs qui annulent au moins un facteur.`,
      },
      {
        title: "7. Inéquations produit et inéquations quotient",
        body: r`**Méthode générale.** Pour résoudre une inéquation produit ou quotient :
1. tout ramener dans un même membre, de façon à comparer à $0$ ;
2. factoriser le membre obtenu (pour un quotient, réduire au même dénominateur) ;
3. déterminer les valeurs interdites (dénominateur nul) et les valeurs qui annulent le numérateur ;
4. construire le tableau de signes ;
5. lire l'ensemble des solutions en respectant le sens de l'inégalité et en excluant les valeurs interdites.

**Exemple 1.** $(x - 1)(x + 3) \ge 0$. D'après le tableau de signes de la section 6, le produit est positif ou nul sur $]-\infty\,;\,-3]$ et sur $[1\,;\,+\infty[$. Donc
$$S = ]-\infty\,;\,-3] \cup [1\,;\,+\infty[.$$
Avec l'inégalité stricte $(x - 1)(x + 3) > 0$, les zéros sont exclus : $S = ]-\infty\,;\,-3[ \cup ]1\,;\,+\infty[$.

**Exemple 2.** $(2x - 1)(3 - x) < 0$. D'après la section 6, le produit est strictement négatif sur $]-\infty\,;\,\frac12[$ et sur $]3\,;\,+\infty[$. Donc
$$S = ]-\infty\,;\,\tfrac12[ \cup ]3\,;\,+\infty[.$$

**Exemple 3 (ramener à zéro).** $x^2 \ge 9 \iff x^2 - 9 \ge 0 \iff (x - 3)(x + 3) \ge 0$. Le produit a pour zéros $-3$ et $3$, et il est positif à l'extérieur des zéros, négatif à l'intérieur. Donc $S = ]-\infty\,;\,-3] \cup [3\,;\,+\infty[$. Avec $x^2 \le 9$, on obtient $S = [-3\,;\,3]$.

**Exemple 4 (trois facteurs).** $(x + 1)(x - 2)(3 - x) > 0$. Le tableau de signes de la section 6 donne le signe $+$ sur $]-1\,;\,2[$ et sur $]3\,;\,+\infty[$. Donc
$$S = ]-1\,;\,2[ \cup ]3\,;\,+\infty[.$$

**Inéquation quotient.** Sur son ensemble de définition, le quotient $\frac{A(x)}{B(x)}$ a le même signe que le produit $A(x)B(x)$, car diviser par $B(x)$ revient à multiplier par $\frac{1}{B(x)}$, qui a le même signe que $B(x)$. La seule différence est que les valeurs interdites sont **exclues**, même quand l'inégalité est large.

**Exemple 5.** $\frac{x - 1}{x + 2} \ge 0$. Valeur interdite : $x = -2$. Pour $x \ne -2$, le quotient a le même signe que $(x - 1)(x + 2)$, positif à l'extérieur des zéros $-2$ et $1$. En $-2$, la valeur est interdite (crochet ouvert) ; en $1$, le numérateur s'annule et la valeur est autorisée (crochet fermé) :
$$S = ]-\infty\,;\,-2[ \cup [1\,;\,+\infty[.$$
Avec l'inégalité $\frac{x-1}{x+2} < 0$ : $S = ]-2\,;\,1[$. Avec $\frac{x-1}{x+2} \le 0$ : $S = ]-2\,;\,1]$.

**Exemple 6 (comparer à une constante).** Résoudre $\frac{3x - 1}{x - 2} < 2$. Valeur interdite : $x = 2$. On ne multiplie pas par $x - 2$ ; on ramène tout à gauche :
$$\frac{3x - 1}{x - 2} - 2 < 0 \iff \frac{3x - 1 - 2(x - 2)}{x - 2} < 0 \iff \frac{x + 3}{x - 2} < 0.$$
Pour $x \ne 2$, ce quotient a le même signe que $(x + 3)(x - 2)$, négatif entre les zéros $-3$ et $2$. Donc $S = ]-3\,;\,2[$.

**Exemple 7 (numérateur factorisé).** $\frac{x^2 - 4}{x - 1} \le 0$. Valeur interdite : $x = 1$. Pour $x \ne 1$, le quotient a le même signe que $(x - 2)(x + 2)(x - 1)$, car
$$\frac{(x - 2)(x + 2)}{x - 1} = \frac{(x - 2)(x + 2)(x - 1)}{(x - 1)^2}$$
et $(x - 1)^2 > 0$. Le produit $(x - 2)(x + 2)(x - 1)$ s'annule en $-2$, $1$, $2$ et, son coefficient de plus haut degré étant $1 > 0$, il est négatif sur $]-\infty\,;\,-2[$, positif sur $]-2\,;\,1[$, négatif sur $]1\,;\,2[$ et positif sur $]2\,;\,+\infty[$. On garde les endroits où le quotient est négatif ou nul, en excluant $1$ et en conservant $-2$ et $2$ :
$$S = ]-\infty\,;\,-2] \cup ]1\,;\,2].$$

> **Contrôle rapide.** Pour un quotient, un crochet fermé ne peut se trouver qu'en un zéro du **numérateur**, jamais en une valeur interdite.`,
      },
      {
        title: "8. Valeur absolue : équations et inéquations",
        body: r`**Rappel.** Pour tout réel $x$,
$$|x| = \begin{cases} x & \text{si } x \ge 0, \\ -x & \text{si } x < 0. \end{cases}$$
La valeur absolue est toujours positive ou nulle, et $|-x| = |x|$. Sur la droite des réels, $|x - a|$ est la **distance** entre $x$ et $a$. Ainsi $|x - 3|$ est la distance de $x$ à $3$, et $|x + 2| = |x - (-2)|$ est la distance de $x$ à $-2$.

**Équation $|X| = r$.** Soit $r$ un réel.
- si $r > 0$ : $|X| = r \iff X = r$ ou $X = -r$ ;
- si $r = 0$ : $|X| = 0 \iff X = 0$ ;
- si $r < 0$ : aucune solution, car $|X| \ge 0$.

**Exemple 1.** $|2x - 1| = 5 \iff 2x - 1 = 5$ ou $2x - 1 = -5 \iff x = 3$ ou $x = -2$. Donc $S = \{-2\,;\,3\}$.

**Exemple 2.** $|x + 2| = -1$ : une valeur absolue ne peut être égale à un nombre strictement négatif, donc $S = \varnothing$.

**Équation $|A| = |B|$.** Pour tous réels $A$ et $B$ :
$$|A| = |B| \iff A = B \text{ ou } A = -B.$$
**Exemple 3.** $|x - 2| = |2x + 1| \iff x - 2 = 2x + 1$ ou $x - 2 = -(2x + 1)$. La première donne $x = -3$ ; la seconde donne $x - 2 = -2x - 1$, soit $3x = 1$, donc $x = \frac13$. Ainsi $S = \{-3\,;\,\frac13\}$.

**Inéquations avec valeur absolue.** Soit $r > 0$ et $X$ une expression.
$$|X| \le r \iff -r \le X \le r, \qquad |X| < r \iff -r < X < r,$$
$$|X| \ge r \iff X \le -r \text{ ou } X \ge r, \qquad |X| > r \iff X < -r \text{ ou } X > r.$$
Traduction géométrique : $|x - a| \le r$ signifie que la distance de $x$ à $a$ est au plus $r$, donc $x \in [a - r\,;\,a + r]$. Dire que $|x - a| > r$ signifie que $x$ est à distance strictement supérieure à $r$ de $a$, d'où $x \in ]-\infty\,;\,a - r[ \cup ]a + r\,;\,+\infty[$.

**Cas limites.** Si $r < 0$ : $|X| \le r$ n'a pas de solution ($S = \varnothing$) et $|X| \ge r$ est vraie pour tout réel $X$. Si $r = 0$ : $|X| \le 0 \iff X = 0$ et $|X| \ge 0$ est toujours vrai.

**Exemple 4.** $|x + 2| \le 3 \iff -3 \le x + 2 \le 3 \iff -5 \le x \le 1$, donc $S = [-5\,;\,1]$.

**Exemple 5.** $|x - 1| > 4 \iff x - 1 < -4$ ou $x - 1 > 4 \iff x < -3$ ou $x > 5$. Donc
$$S = ]-\infty\,;\,-3[ \cup ]5\,;\,+\infty[.$$

**Exemple 6 (double inégalité).** $|2x - 3| \le x + 1$. Le membre de droite doit être positif ou nul, sinon l'inégalité est fausse. Pour $x \ge -1$ :
$$-(x + 1) \le 2x - 3 \le x + 1.$$
À gauche : $-x - 1 \le 2x - 3 \iff 2 \le 3x \iff x \ge \frac23$. À droite : $2x - 3 \le x + 1 \iff x \le 4$. En tenant compte de $x \ge -1$, on obtient $S = [\frac23\,;\,4]$.

> **Piège classique.** $|-17| = 17$ et non $-17$. L'égalité $|x| = -x$ n'est vraie que pour $x \le 0$ (et elle est fausse pour $x > 0$). Enfin, l'inégalité $|x - a| \le r$ n'a de sens que pour $r \ge 0$.`,
      },
      {
        title: "Erreurs fréquentes et pièges",
        body: r`- **Diviser par l'inconnue.** Pour $x^2 = 3x$, diviser par $x$ donne $x = 3$ et fait perdre $x = 0$. Il faut factoriser : $x(x - 3) = 0$, donc $S = \{0\,;\,3\}$.
- **Simplifier par un facteur contenant $x$.** Dans $(x-1)(x-3) = (x-1)(2x+5)$, diviser par $x - 1$ fait perdre la solution $x = 1$. On transpose et on factorise.
- **Oublier la solution négative de $x^2 = a$.** $x^2 = 9$ donne $x = 3$ ou $x = -3$, donc $S = \{-3\,;\,3\}$. En revanche $\sqrt{9} = 3$ seulement.
- **Écrire $x^2 = -3$ a pour solution $x = -\sqrt3$.** Faux : un carré est positif ou nul, donc $x^2 = -3$ n'a aucune solution réelle.
- **Croire que $AB = 2 \Rightarrow A = 2$ ou $B = 2$.** Seul un produit **nul** se factorise en « l'un des facteurs est nul ». Pour $(x-1)(x-2) = 2$, il faut développer puis transposer : $x(x-3) = 0$.
- **Oublier les valeurs interdites.** Dans $\frac{x^2 - 4}{x - 2} = 0$, la valeur $x = 2$ annule le numérateur mais aussi le dénominateur : elle est interdite, donc $S = \{-2\}$.
- **Multiplier une inéquation par une expression de signe inconnu.** $\frac{x-1}{x} > 2$ ne devient pas $x - 1 > 2x$. On ramène à zéro : $\frac{x-1}{x} - 2 = \frac{-x-1}{x} > 0$, puis tableau de signes, ce qui donne $S = ]-1\,;\,0[$.
- **Oublier d'inverser le sens en divisant par un négatif.** $-3x > 9$ donne $x < -3$, pas $x > -3$.
- **Se tromper de crochet.** L'inéquation $x < 2$ donne $S = ]-\infty\,;\,2[$ (crochet ouvert en $2$), et $x \le 2$ donne $]-\infty\,;\,2]$. On n'écrit jamais de crochet fermé en $-\infty$ ou en $+\infty$.
- **Accepter une valeur interdite dans un quotient.** Pour $\frac{x-1}{x+2} \ge 0$, la borne $-2$ est interdite : le crochet est ouvert, même si l'inégalité est large.
- **Écrire $S = \varnothing$ sous la forme $\{\varnothing\}$.** L'ensemble vide s'écrit $\varnothing$ ou $\{\}$ ; écrire $\{\varnothing\}$ signifie qu'il contient un élément, ce qui est faux.
- **Confondre équation et implication.** $x = 2 \Rightarrow x^2 = 4$, mais la réciproque est fausse : $x^2 = 4$ équivaut à $x = 2$ ou $x = -2$.
- **Mauvaise ligne de signe pour $ax + b$ avec $a < 0$.** Pour $5 - 2x$, le binôme est positif **avant** $\frac52$ et négatif **après**, car le signe de $a = -2$ est du côté droit de la racine.
- **Oublier de vérifier dans un problème concret.** Une longueur ou un effectif négatif trouvé par le calcul doit être écarté.

> **Réflexe.** Avant de conclure, relis chaque ligne en te demandant : « Ai-je multiplié ou divisé par une quantité de signe inconnu ? Ai-je traité les valeurs interdites ? Mon ensemble $S$ contient-il exactement les nombres qui conviennent ? »`,
      },
      {
        title: "Approfondissement — niveau grands lycées (LLG / Henry-IV)",
        kind: "approfondissement",
        body: r`Les compléments suivants dépassent le programme strict de Seconde, mais ils reviennent très souvent dans les DS et les concours des grands lycées. Chaque résultat est démontré à partir du cours ; les points signalés « hors programme » sont des ouvertures vers la Première.

**A. Équation produit généralisée et factorisation guidée.** Pour $n$ facteurs $A_1, A_2, \ldots, A_n$, on a $A_1 A_2 \cdots A_n = 0$ si et seulement si l'un des $A_i$ est nul. Le travail consiste donc toujours à obtenir une forme factorisée.

*Exemple.* Résoudre $(x^2 - 1) = (x - 1)(2x + 3)$. On ne divise pas par $x - 1$, on transpose et on factorise :
$$(x - 1)(x + 1) - (x - 1)(2x + 3) = 0 \iff (x - 1)\big[(x + 1) - (2x + 3)\big] = 0 \iff (x - 1)(-x - 2) = 0.$$
D'où $x = 1$ ou $x = -2$, et $S = \{-2\,;\,1\}$. Vérification pour $x = -2$ : $((-2)^2 - 1) = 3$ et $(-3)(-1) = 3$.

**B. Quotients et factorisation cachée.** Il faut factoriser numérateur et dénominateur pour faire apparaître les valeurs interdites et les simplifications légitimes.

*Exemple 1.* $\frac{x^2 - 5x + 6}{x - 2} = 0$. Valeur interdite : $x = 2$. On remarque $x^2 - 5x + 6 = (x - 2)(x - 3)$ (développer pour vérifier : $x^2 - 3x - 2x + 6 = x^2 - 5x + 6$). Pour $x \ne 2$, l'équation équivaut à $x - 3 = 0$, donc $S = \{3\}$.

*Exemple 2.* $\frac{x^2 - 1}{x + 1} \ge 0$. Valeur interdite : $x = -1$. Pour $x \ne -1$, le quotient vaut $\frac{(x-1)(x+1)}{x+1} = x - 1$. L'inéquation équivaut donc à $x - 1 \ge 0$ et $x \ne -1$, soit $x \ge 1$ (la condition $x \ne -1$ est alors automatiquement vérifiée). Ainsi $S = [1\,;\,+\infty[$. La valeur interdite $-1$ n'apparaît jamais dans $S$.

**C. Valeur absolue : équations avec deux valeurs absolues.** On partage la droite réelle en intervalles délimités par les valeurs qui annulent les expressions situées dans les valeurs absolues : c'est une disjonction de cas.

*Exemple.* Résoudre $|x - 1| + |x + 3| = 6$. Les expressions s'annulent en $1$ et $-3$, ce qui découpe $\mathbb{R}$ en trois zones.
- Si $x < -3$ : alors $x - 1 < 0$ et $x + 3 < 0$, donc $|x - 1| = 1 - x$ et $|x + 3| = -x - 3$. L'équation devient $(1 - x) + (-x - 3) = 6$, soit $-2x - 2 = 6$, d'où $x = -4$. Or $-4 < -3$ : la solution est retenue.
- Si $-3 \le x \le 1$ : alors $x - 1 \le 0$ et $x + 3 \ge 0$, donc $|x - 1| = 1 - x$ et $|x + 3| = x + 3$. La somme vaut $4$, qui n'est jamais égal à $6$ : aucune solution dans cette zone.
- Si $x > 1$ : alors $x - 1 > 0$ et $x + 3 > 0$, donc $|x - 1| = x - 1$ et $|x + 3| = x + 3$. Alors $2x + 2 = 6$, donc $x = 2$, qui vérifie bien $x > 1$.
Finalement $S = \{-4\,;\,2\}$.

**D. Inéquation avec valeur absolue : encadrement.** *Exemple.* $|x - 1| \le 2x + 3$. Il faut d'abord $2x + 3 \ge 0$, c'est-à-dire $x \ge -\frac32$ ; sous cette condition :
$$-(2x + 3) \le x - 1 \le 2x + 3.$$
À gauche : $-2x - 3 \le x - 1 \iff -2 \le 3x \iff x \ge -\frac23$. À droite : $x - 1 \le 2x + 3 \iff -4 \le x$. Les conditions $x \ge -\frac32$, $x \ge -\frac23$ et $x \ge -4$ se résument à $x \ge -\frac23$. Donc $S = [-\frac23\,;\,+\infty[$. Vérification : pour $x = 0$, $|-1| = 1 \le 3$ ; pour $x = -1$, $|-2| = 2$ et $2x + 3 = 1$, donc l'inégalité $2 \le 1$ est fausse.

**E. Équations avec paramètre : discussion complète.** *Exemple 1.* Résoudre dans $\mathbb{R}$ l'équation $(m - 1)x = m^2 - 1$, où $m \in \mathbb{R}$.
- Si $m \ne 1$ : alors $m - 1 \ne 0$, donc $x = \frac{m^2 - 1}{m - 1} = \frac{(m-1)(m+1)}{m-1} = m + 1$. L'équation a une unique solution $m + 1$.
- Si $m = 1$ : l'équation devient $0x = 0$, vraie pour tout réel, donc $S = \mathbb{R}$.
Conclusion : si $m \ne 1$, $S = \{m + 1\}$ ; si $m = 1$, $S = \mathbb{R}$.

*Exemple 2.* Résoudre dans $\mathbb{R}$ l'inéquation $(m + 1)x \ge m + 1$. Le sens dépend du signe de $m + 1$.
- Si $m + 1 > 0$ (soit $m > -1$) : on divise par $m + 1 > 0$ sans changer le sens, $x \ge 1$, donc $S = [1\,;\,+\infty[$.
- Si $m + 1 < 0$ (soit $m < -1$) : on divise par $m + 1 < 0$ en inversant le sens, $x \le 1$, donc $S = ]-\infty\,;\,1]$.
- Si $m = -1$ : l'inéquation devient $0 \ge 0$, vraie pour tout réel, donc $S = \mathbb{R}$.

**F. Équations rationnelles se ramenant au premier degré.** *Exemple.* $\frac{x + 1}{x - 1} = \frac{x - 1}{x + 1}$. Valeurs interdites : $1$ et $-1$. Pour $x \notin \{-1\,;\,1\}$, on multiplie par $(x - 1)(x + 1) \ne 0$ :
$$(x + 1)^2 = (x - 1)^2 \iff x^2 + 2x + 1 = x^2 - 2x + 1 \iff 4x = 0 \iff x = 0.$$
Comme $0 \notin \{-1\,;\,1\}$, on conclut $S = \{0\}$.

**G. Aperçu des équations du second degré (hors programme).** Une équation $ax^2 + bx + c = 0$ avec $a \ne 0$ se résout en Seconde uniquement dans des cas particuliers (factorisation évidente, $x^2 = a$, produit nul). En Première, on introduit le **discriminant** $\Delta = b^2 - 4ac$ : si $\Delta > 0$, deux solutions $\frac{-b - \sqrt{\Delta}}{2a}$ et $\frac{-b + \sqrt{\Delta}}{2a}$ ; si $\Delta = 0$, une solution $\frac{-b}{2a}$ ; si $\Delta < 0$, aucune solution réelle. On retrouve les cas particuliers : $x^2 - 4 = 0$ a pour discriminant $0^2 - 4 \times 1 \times (-4) = 16 > 0$, d'où les solutions $\frac{-4}{2} = -2$ et $\frac{4}{2} = 2$.

*Application classique (paramètre).* L'équation $x^2 + mx + 4 = 0$ n'admet aucune solution réelle si et seulement si $\Delta = m^2 - 4 \times 1 \times 4 = m^2 - 16 < 0$, c'est-à-dire $m^2 < 16$. Or $m^2 < 16 \iff m^2 - 16 < 0 \iff (m - 4)(m + 4) < 0$, ce qui donne $m \in ]-4\,;\,4[$.

**H. Signe d'une expression avec facteur carré.** *Exemple.* Résoudre $(x - 1)^2(x + 2) \le 0$. Le facteur $(x - 1)^2$ est positif ou nul pour tout réel et ne change pas de signe ; le produit a donc le signe de $x + 2$, en s'annulant en plus en $x = 1$. Ainsi $x + 2 \le 0$ ou $x = 1$, et $S = ]-\infty\,;\,-2] \cup \{1\}$. Vérification : $x = 0$ donne $1 \times 2 = 2 > 0$ (exclu) ; $x = 1$ donne $0 \le 0$ (accepté) ; $x = -3$ donne $16 \times (-1) = -16 \le 0$ (accepté).

> **Conseil de travail niveau LLG.** Entraîne-toi à refaire chaque exemple de cette section sans regarder la solution, puis à énoncer à voix haute la règle utilisée à chaque ligne. C'est exactement ce que le correcteur attend d'une copie de concours.`,
      },
      {
        title: "Formulaire — l'essentiel à connaître par cœur",
        kind: "formulaire",
        body: r`**Équivalence et premier degré.**
- $a = b \iff a + c = b + c$ ; $a = b \iff ac = bc$ pour $c \ne 0$.
- $ax + b = 0$ : si $a \ne 0$, $S = \{-\frac{b}{a}\}$ ; si $a = b = 0$, $S = \mathbb{R}$ ; si $a = 0$ et $b \ne 0$, $S = \varnothing$.
- On ne divise jamais par $0$ ni par une expression contenant l'inconnue sans discuter.

**Produit nul et carrés.**
- $AB = 0 \iff A = 0$ ou $B = 0$.
- $x^2 = a$ : si $a > 0$, $S = \{-\sqrt{a}\,;\,\sqrt{a}\}$ ; si $a = 0$, $S = \{0\}$ ; si $a < 0$, $S = \varnothing$.
- $A^2 = B^2 \iff A = B$ ou $A = -B$.
- $x^3 = x \iff x(x-1)(x+1) = 0$.

**Quotients.**
- Valeurs interdites : réels qui annulent le dénominateur.
- $\frac{A}{B} = 0 \iff A = 0$ et $B \ne 0$.
- Pour $k$ constante : $\frac{A}{B} = k \iff A = kB$ et $B \ne 0$.

**Inéquations du premier degré.**
- $a \le b \iff a + c \le b + c$.
- Si $c > 0$ : $a \le b \iff ac \le bc$. Si $c < 0$ : $a \le b \iff ac \ge bc$ (le sens change).
- Inégalité large : crochet fermé ; stricte : crochet ouvert ; $-\infty$ et $+\infty$ : toujours ouvert.

**Signe de $ax + b$ ($a \ne 0$).**
- Racine : $x_0 = -\frac{b}{a}$.
- Signe de $a$ à droite de $x_0$, signe de $-a$ à gauche, $0$ en $x_0$.
- $(ax + b)^2 \ge 0$ pour tout réel $x$.

**Inéquations produit et quotient.**
- Tableau de signes : zéros rangés dans l'ordre croissant, signe de chaque facteur, produit des signes colonne par colonne.
- Quotient : même signe que le produit numérateur $\times$ dénominateur, mais valeurs interdites exclues.
- $x^2 \ge a$ : si $a \le 0$, $S = \mathbb{R}$ ; si $a > 0$, $S = ]-\infty\,;\,-\sqrt{a}] \cup [\sqrt{a}\,;\,+\infty[$.
- $x^2 \le a$ : si $a < 0$, $S = \varnothing$ ; si $a \ge 0$, $S = [-\sqrt{a}\,;\,\sqrt{a}]$.

**Valeur absolue.**
- $|x| \ge 0$ ; $|x - a|$ = distance entre $x$ et $a$ ; $|A| = |B| \iff A = B$ ou $A = -B$.
- $|X| = r$ : si $r > 0$, $X = r$ ou $X = -r$ ; si $r = 0$, $X = 0$ ; si $r < 0$, aucune solution.
- $|X| \le r \iff -r \le X \le r$ (pour $r \ge 0$).
- $|X| \ge r \iff X \le -r$ ou $X \ge r$ (pour $r \ge 0$).

**Approfondissement.**
- Équation avec deux valeurs absolues : découper $\mathbb{R}$ en intervalles déterminés par les zéros des expressions, puis résoudre sur chaque intervalle.
- Équation avec paramètre : discuter la nullité (pour une équation) ou le signe (pour une inéquation) du coefficient de $x$.
- Un crochet fermé dans un ensemble de solutions ne se place jamais en une valeur interdite.`,
      },
    ],
    methods: [
      {
        title: "Résoudre une équation du premier degré avec fractions",
        body: r`1. Se placer dans $\mathbb{R}$ (ou dans l'ensemble de référence imposé).
2. Multiplier les deux membres par un multiple commun des dénominateurs, strictement positif (ici $12$), pour éliminer les fractions sans changer le sens.
3. Développer, puis regrouper les termes en $x$ dans un membre et les constantes dans l'autre.
4. Diviser par le coefficient de $x$ (non nul) et vérifier la solution.

**Exemple.** Résoudre $\frac{2x - 1}{3} - \frac{x + 2}{4} = x - 2$.
On multiplie par $12 > 0$ :
$$4(2x - 1) - 3(x + 2) = 12(x - 2) \iff 8x - 4 - 3x - 6 = 12x - 24 \iff 5x - 10 = 12x - 24.$$
Donc $5x - 12x = -24 + 10$, soit $-7x = -14$, d'où $x = 2$. Vérification : $\frac{3}{3} - \frac{4}{4} = 1 - 1 = 0$ et $2 - 2 = 0$. Ainsi $S = \{2\}$.`,
      },
      {
        title: "Résoudre une équation produit nul après factorisation",
        body: r`1. Tout faire passer dans un même membre, pour obtenir une forme $(\cdots) = 0$.
2. Factoriser le membre obtenu : facteur commun, identité remarquable $a^2 - b^2$, ou expression du type $x^2 = a$.
3. Écrire que chaque facteur peut être nul : $A = 0$ ou $B = 0$.
4. Résoudre chaque équation plus simple et réunir les solutions dans $S$.

**Exemple.** Résoudre $x^2 - 5x = 2x - 10$.
$$x^2 - 5x - 2x + 10 = 0 \iff x^2 - 7x + 10 = 0.$$
On reconnaît $(x - 5)(x - 2) = x^2 - 2x - 5x + 10 = x^2 - 7x + 10$. Donc
$$(x - 5)(x - 2) = 0 \iff x = 5 \text{ ou } x = 2.$$
Ainsi $S = \{2\,;\,5\}$. Vérification : pour $x = 2$, $4 - 10 = -6$ et $4 - 10 = -6$ ; pour $x = 5$, $25 - 25 = 0$ et $10 - 10 = 0$.`,
      },
      {
        title: "Résoudre une équation quotient",
        body: r`1. Déterminer les valeurs interdites : celles qui annulent le dénominateur.
2. Écrire la condition de nullité : $\frac{A(x)}{B(x)} = 0 \iff A(x) = 0$ et $B(x) \ne 0$. Si l'équation est $\frac{A(x)}{B(x)} = k$ avec $k$ constante, écrire $A(x) = k B(x)$ et $B(x) \ne 0$.
3. Résoudre l'équation obtenue (souvent produit nul ou premier degré).
4. Éliminer les valeurs interdites et conclure par $S$.

**Exemple.** Résoudre $\frac{2x + 1}{x - 2} = -1$.
Valeur interdite : $x = 2$. Pour $x \ne 2$ :
$$2x + 1 = -(x - 2) \iff 2x + 1 = -x + 2 \iff 3x = 1 \iff x = \frac13.$$
Comme $\frac13 \ne 2$, la solution est valable. Vérification : $\frac{2 \times \frac13 + 1}{\frac13 - 2} = \frac{\frac53}{-\frac53} = -1$. Donc $S = \{\frac13\}$.`,
      },
      {
        title: "Résoudre une inéquation du premier degré",
        body: r`1. Développer et réduire chaque membre, puis regrouper les termes en $x$ dans un membre et les constantes dans l'autre.
2. Isoler $x$. Si l'on divise (ou multiplie) par un réel **strictement négatif**, changer le sens de l'inégalité.
3. Traduire le résultat par un intervalle, avec des crochets ouverts pour les inégalités strictes et fermés pour les inégalités larges.
4. Contrôler avec une valeur de $S$ et une valeur hors de $S$.

**Exemple.** Résoudre $\frac{3x - 5}{2} > \frac{x + 1}{3} - 1$.
On multiplie par $6 > 0$, le sens est conservé :
$$3(3x - 5) > 2(x + 1) - 6 \iff 9x - 15 > 2x + 2 - 6 \iff 9x - 15 > 2x - 4.$$
Donc $9x - 2x > -4 + 15$, soit $7x > 11$, et $x > \frac{11}{7}$. Ainsi $S = ]\frac{11}{7}\,;\,+\infty[$. Contrôle : pour $x = 2$, $\frac{1}{2} > \frac{3}{3} - 1 = 0$, vrai ; pour $x = 1$, $\frac{-2}{2} = -1 > \frac{2}{3} - 1 = -\frac13$ est faux.`,
      },
      {
        title: "Construire un tableau de signes d'un produit",
        body: r`1. Factoriser complètement l'expression et vérifier qu'elle est écrite sous forme de produit.
2. Déterminer la valeur qui annule chaque facteur, puis ranger toutes ces valeurs dans l'ordre croissant.
3. Pour chaque facteur affine $ax + b$, placer le signe de $a$ à droite de son zéro et le signe de $-a$ à gauche.
4. Multiplier les signes colonne par colonne ; la ligne du produit s'annule aux valeurs qui annulent au moins un facteur.

**Exemple.** Étudier le signe de $(3 - 2x)(x + 4)$.
Les zéros sont $-4$ (pour $x + 4$) et $\frac32$ (pour $3 - 2x = 0$). Pour $3 - 2x$, $a = -2 < 0$, donc le binôme est positif avant $\frac32$ et négatif après. Pour $x + 4$, $a = 1 > 0$, donc le binôme est négatif avant $-4$ et positif après. En multipliant :
- sur $]-\infty\,;\,-4[$ : $(+) \times (-) = -$ ;
- sur $]-4\,;\,\frac32[$ : $(+) \times (+) = +$ ;
- sur $]\frac32\,;\,+\infty[$ : $(-) \times (+) = -$.
Le produit est nul en $-4$ et en $\frac32$ ; il est strictement positif sur $]-4\,;\,\frac32[$ et strictement négatif sur $]-\infty\,;\,-4[ \cup ]\frac32\,;\,+\infty[$.`,
      },
      {
        title: "Résoudre une inéquation quotient",
        body: r`1. Déterminer les valeurs interdites (dénominateur nul).
2. Tout ramener dans un membre et réduire au même dénominateur : on ne multiplie **jamais** par le dénominateur, dont le signe dépend de $x$.
3. Dresser le tableau de signes du quotient obtenu (même signe que numérateur $\times$ dénominateur pour $x$ non interdit).
4. Lire les solutions : crochet ouvert aux valeurs interdites, crochet fermé possible uniquement aux zéros du numérateur quand l'inégalité est large.

**Exemple.** Résoudre $\frac{2x - 1}{x + 3} \le 1$.
Valeur interdite : $x = -3$. On retranche $1$ :
$$\frac{2x - 1}{x + 3} - 1 \le 0 \iff \frac{2x - 1 - (x + 3)}{x + 3} \le 0 \iff \frac{x - 4}{x + 3} \le 0.$$
Le quotient a le même signe que $(x - 4)(x + 3)$ pour $x \ne -3$. Ce produit est négatif ou nul entre ses zéros $-3$ et $4$. En excluant la valeur interdite $-3$ et en gardant $4$ (zéro du numérateur), on obtient $S = ]-3\,;\,4]$. Contrôle : $x = 0$ donne $-\frac13 \le 1$, vrai ; $x = 5$ donne $\frac{9}{8} > 1$, faux ; $x = -4$ donne $\frac{-9}{-1} = 9 > 1$, faux.`,
      },
      {
        title: "Résoudre une équation ou une inéquation avec valeur absolue",
        body: r`1. Isoler la valeur absolue, ou se ramener à l'une des formes $|X| = r$, $|X| \le r$, $|X| \ge r$, avec $X$ une expression.
2. Pour $|X| = r$ : si $r > 0$, écrire $X = r$ ou $X = -r$ ; si $r = 0$, $X = 0$ ; si $r < 0$, conclure $S = \varnothing$.
3. Pour $|X| \le r$ avec $r \ge 0$ : encadrer $-r \le X \le r$. Pour $|X| \ge r$ avec $r \ge 0$ : écrire $X \le -r$ ou $X \ge r$.
4. Résoudre chaque inéquation obtenue, intersecter les conditions dans le cas d'un encadrement, puis réunir les solutions dans le cas d'une disjonction.

**Exemple.** Résoudre $|3x + 2| \ge 5$.
$$|3x + 2| \ge 5 \iff 3x + 2 \le -5 \text{ ou } 3x + 2 \ge 5 \iff 3x \le -7 \text{ ou } 3x \ge 3.$$
Donc $x \le -\frac73$ ou $x \ge 1$, et $S = ]-\infty\,;\,-\frac73] \cup [1\,;\,+\infty[$. Contrôle : $x = 1$ donne $|5| = 5$, accepté ; $x = 0$ donne $|2| = 2 < 5$, rejeté.`,
      },
    ],
  },
  "2nde-vecteurs": {
    objectives: [
      "Reconnaître et représenter un vecteur, son opposé et le vecteur nul, et traduire l'égalité de deux vecteurs",
      "Additionner des vecteurs, utiliser la relation de Chasles et construire une somme par la règle du parallélogramme",
      "Multiplier un vecteur par un réel et reconnaître deux vecteurs colinéaires",
      "Calculer les coordonnées d'un vecteur, d'une somme et d'un produit par un réel",
      "Calculer la norme d'un vecteur et la distance entre deux points dans un repère orthonormé",
      "Déterminer les coordonnées d'un milieu ou d'un point vérifiant une égalité vectorielle",
      "Utiliser le déterminant pour démontrer un alignement, un parallélisme ou une colinéarité",
    ],
    sections: [
      {
        title: "Introduction : des flèches pour décrire les déplacements",
        body: r`Un vecteur est d'abord une idée concrète : celle d'un **déplacement**. L'instruction « trois cases vers la droite et deux vers le haut » ne dépend pas du point de départ ; elle peut être appliquée à n'importe quel point du plan. C'est exactement ce que les mathématiques appellent un vecteur : un objet caractérisé par une direction, un sens et une longueur, que l'on représente par une flèche partant de n'importe quel point.

Pourquoi un chapitre entier ? Parce que les vecteurs remplacent avantageusement les raisonnements compliqués sur les figures : un parallélogramme devient une égalité $\overrightarrow{AB} = \overrightarrow{DC}$, un alignement se teste par un simple calcul de déterminant, un milieu se calcule par une moyenne. Les vecteurs sont le pont entre la **géométrie** (directions, longueurs, figures) et l'**algèbre** (coordonnées, calculs, équations).

**Prérequis de collège** : repérage d'un point dans le plan, lecture et écriture de coordonnées, théorème de Pythagore, propriétés des parallélogrammes et de la symétrie centrale, calcul avec les nombres négatifs.

**Attentes des grands lycées (LLG, Henri-IV).** On attend
- une **notation rigoureuse** : une flèche pour un vecteur ($\vec{u}$, $\overrightarrow{AB}$), des parenthèses pour les coordonnées, et jamais d'égalité entre un point et un vecteur ;
- des **démonstrations rédigées** : pour un alignement ou un parallélisme, on calcule les coordonnées des vecteurs, puis le déterminant, puis on conclut ;
- l'usage de la **relation de Chasles** pour démontrer une égalité vectorielle sans passer par les coordonnées ;
- le sens de la **réciproque** : deux vecteurs colinéaires ne sont pas nécessairement égaux.

**Objectif du chapitre.** Savoir calculer avec des vecteurs, sans coordonnées (Chasles, produit par un réel) comme avec coordonnées (somme, norme, milieu, déterminant), et utiliser ces outils pour prouver un alignement, un parallélisme ou déterminer les coordonnées d'un point.`,
      },
      {
        title: "1. Vecteurs : direction, sens, norme, égalité",
        body: r`**Définition.** Un **vecteur** $\vec{u}$ est un objet mathématique caractérisé par :
- une **direction** : une droite du plan (la droite qui porte le vecteur) ;
- un **sens** : une orientation sur cette droite ;
- une **norme** : une longueur, notée $\|\vec{u}\|$.

Étant donnés deux points distincts $A$ et $B$, le vecteur $\overrightarrow{AB}$ est le vecteur d'origine $A$, d'extrémité $B$, de direction la droite $(AB)$, de sens celui de $A$ vers $B$ et de norme $\|\overrightarrow{AB}\| = AB$, la longueur du segment $[AB]$.

**Vecteur nul et vecteur opposé.**
- Pour tout point $A$, $\overrightarrow{AA} = \vec{0}$ est le **vecteur nul** : c'est l'unique vecteur de norme nulle ; il n'a ni direction ni sens. Plus généralement, $\overrightarrow{AB} = \vec{0} \iff A = B$.
- L'**opposé** de $\overrightarrow{AB}$ est $\overrightarrow{BA} = -\overrightarrow{AB}$ : il a la même direction, la même norme, mais le sens contraire.

**Égalité de deux vecteurs.** Deux vecteurs sont **égaux** s'ils ont la même direction, le même sens et la même norme. Les trois conditions sont nécessaires.

- Si $ABCD$ est un parallélogramme, alors $\overrightarrow{AB} = \overrightarrow{DC}$ et $\overrightarrow{AD} = \overrightarrow{BC}$.
- Réciproquement, $\overrightarrow{AB} = \overrightarrow{CD}$ équivaut à dire que le quadrilatère $ABDC$ (ses sommets dans cet ordre) est un parallélogramme, éventuellement aplati : ses diagonales $[AD]$ et $[BC]$ ont le même milieu. Cette égalité équivaut aussi à $\overrightarrow{AC} = \overrightarrow{BD}$, ce qui se démontre avec la relation de Chasles :
$$\overrightarrow{AC} = \overrightarrow{AB} + \overrightarrow{BC} = \overrightarrow{CD} + \overrightarrow{BC} = \overrightarrow{BC} + \overrightarrow{CD} = \overrightarrow{BD}.$$

**Un vecteur peut être représenté à partir de n'importe quel point.** Si $\vec{u} = \overrightarrow{AB}$ et si $C$ est un point quelconque, il existe un unique point $D$ tel que $\overrightarrow{CD} = \vec{u}$ : $D$ est l'image de $C$ par la translation de vecteur $\vec{u}$.

**Contre-exemples à connaître.**
- $\overrightarrow{AB}$ et $\overrightarrow{BA}$ ont la même direction et la même norme, mais pas le même sens : $\overrightarrow{AB} \ne \overrightarrow{BA}$ dès que $A \ne B$.
- $\overrightarrow{AB}$ et $\overrightarrow{CD}$ peuvent avoir la même longueur sans être égaux : il faut aussi qu'ils aient le même sens.
- $\overrightarrow{AB} = \overrightarrow{CD}$ n'implique pas que $A = C$ ni que $B = D$ : deux vecteurs égaux peuvent avoir des origines différentes.

> **Notation.** On distingue soigneusement le point $A$ (un objet ponctuel), le vecteur $\overrightarrow{AB}$ (un déplacement) et sa norme $\|\overrightarrow{AB}\| = AB$ (un nombre positif). Écrire $\overrightarrow{AB} = AB$ est une grave erreur de notation.`,
      },
      {
        title: "2. Somme de vecteurs et relation de Chasles",
        body: r`**Définition (somme de deux vecteurs).** Pour construire la somme $\vec{u} + \vec{v}$, on choisit un point $A$, puis le point $B$ tel que $\overrightarrow{AB} = \vec{u}$, puis le point $C$ tel que $\overrightarrow{BC} = \vec{v}$. Par définition,
$$\vec{u} + \vec{v} = \overrightarrow{AC}.$$
Pour une translation, on « met les vecteurs bout à bout » : on va de $A$ en $B$, puis de $B$ en $C$. Le résultat ne dépend pas du choix du point $A$ : si l'on part d'un autre point $A'$, on obtient le même vecteur $\vec{u} + \vec{v}$.

**Théorème (relation de Chasles).** Pour tous points $A$, $B$ et $C$ du plan :
$$\overrightarrow{AB} + \overrightarrow{BC} = \overrightarrow{AC}.$$
C'est la même égalité que la définition de la somme. On retient qu'il faut **la même lettre à la jonction** : on écrit $\overrightarrow{AB} + \overrightarrow{BC}$, jamais $\overrightarrow{AB} + \overrightarrow{CB}$.

**Propriétés de l'addition des vecteurs.** Pour tous vecteurs $\vec{u}$, $\vec{v}$, $\vec{w}$ :
- **Commutativité** : $\vec{u} + \vec{v} = \vec{v} + \vec{u}$.
- **Associativité** : $(\vec{u} + \vec{v}) + \vec{w} = \vec{u} + (\vec{v} + \vec{w})$.
- **Élément neutre** : $\vec{u} + \vec{0} = \vec{0} + \vec{u} = \vec{u}$.
- **Opposé** : $\vec{u} + (-\vec{u}) = (-\vec{u}) + \vec{u} = \vec{0}$.

**Démonstration de la commutativité.** Soient $A$, $B$, $C$ tels que $\overrightarrow{AB} = \vec{u}$ et $\overrightarrow{BC} = \vec{v}$. On a $\overrightarrow{AC} = \vec{u} + \vec{v}$.
Soit $D$ le quatrième sommet du parallélogramme $ABCD$ : ses côtés opposés portent des vecteurs égaux, donc $\overrightarrow{AD} = \overrightarrow{BC} = \vec{v}$ et $\overrightarrow{DC} = \overrightarrow{AB} = \vec{u}$. La relation de Chasles donne alors
$$\vec{v} + \vec{u} = \overrightarrow{AD} + \overrightarrow{DC} = \overrightarrow{AC} = \vec{u} + \vec{v}.$$
**Démonstration de l'associativité.** Choisissons $A$, $B$, $C$, $D$ tels que $\overrightarrow{AB} = \vec{u}$, $\overrightarrow{BC} = \vec{v}$, $\overrightarrow{CD} = \vec{w}$. Alors
$$(\vec{u} + \vec{v}) + \vec{w} = \overrightarrow{AC} + \overrightarrow{CD} = \overrightarrow{AD}, \qquad \vec{u} + (\vec{v} + \vec{w}) = \overrightarrow{AB} + \overrightarrow{BD} = \overrightarrow{AD}.$$

**Règle du parallélogramme.** Si $ABCD$ est un parallélogramme, alors $\overrightarrow{AB} + \overrightarrow{AD} = \overrightarrow{AC}$. En effet, $\overrightarrow{AD} = \overrightarrow{BC}$, donc $\overrightarrow{AB} + \overrightarrow{AD} = \overrightarrow{AB} + \overrightarrow{BC} = \overrightarrow{AC}$ : la somme des vecteurs portés par deux côtés consécutifs est le vecteur porté par la diagonale issue du même sommet.

**Conséquences utiles découlant de Chasles.**
- $\overrightarrow{AB} + \overrightarrow{BA} = \overrightarrow{AA} = \vec{0}$, donc $\overrightarrow{BA} = -\overrightarrow{AB}$.
- $\overrightarrow{AB} - \overrightarrow{AC} = \overrightarrow{AB} + \overrightarrow{CA} = \overrightarrow{CA} + \overrightarrow{AB} = \overrightarrow{CB}$.
- Pour tous points $A$, $B$, $C$ : $\overrightarrow{AB} + \overrightarrow{BC} + \overrightarrow{CA} = \overrightarrow{AC} + \overrightarrow{CA} = \vec{0}$.
- $\overrightarrow{AB} + \overrightarrow{BC} + \overrightarrow{CD} + \overrightarrow{DA} = \overrightarrow{AD} + \overrightarrow{DA} = \vec{0}$.

**Exemple résolu.** Simplifier $\overrightarrow{AB} + \overrightarrow{CD} + \overrightarrow{BC} + \overrightarrow{DA}$.
$$(\overrightarrow{AB} + \overrightarrow{BC}) + (\overrightarrow{CD} + \overrightarrow{DA}) = \overrightarrow{AC} + \overrightarrow{CA} = \overrightarrow{AA} = \vec{0}.$$

> **À retenir.** La relation de Chasles permet de démontrer des égalités vectorielles sans aucune coordonnée. Pour transformer une expression, on cherche les lettres qui se suivent et on les regroupe par associativité et commutativité.`,
      },
      {
        title: "3. Multiplication par un réel, colinéarité et vecteurs directeurs",
        body: r`**Définition (produit d'un vecteur par un réel).** Soit $\vec{u}$ un vecteur et $\lambda$ un réel.
- Si $\vec{u} \ne \vec{0}$ et $\lambda \ne 0$, le vecteur $\lambda\vec{u}$ a la même direction que $\vec{u}$ ; si $\lambda > 0$, il a le même sens que $\vec{u}$, si $\lambda < 0$, il a le sens contraire ; sa norme vaut $\|\lambda\vec{u}\| = |\lambda| \times \|\vec{u}\|$.
- Si $\lambda = 0$ ou si $\vec{u} = \vec{0}$, alors $\lambda\vec{u} = \vec{0}$.

**Exemples.** $2\overrightarrow{AB}$ est le vecteur de même sens, de longueur double ; $-\frac12\overrightarrow{AB}$ est de sens contraire et de longueur moitié ; $0 \times \overrightarrow{AB} = \vec{0}$ ; $(-1)\overrightarrow{AB} = -\overrightarrow{AB} = \overrightarrow{BA}$.

**Propriétés.** Pour tous vecteurs $\vec{u}$, $\vec{v}$ et tous réels $\lambda$, $\mu$ :
$$(\lambda + \mu)\vec{u} = \lambda\vec{u} + \mu\vec{u}, \qquad \lambda(\mu\vec{u}) = (\lambda\mu)\vec{u}, \qquad \lambda(\vec{u} + \vec{v}) = \lambda\vec{u} + \lambda\vec{v}, \qquad 1\,\vec{u} = \vec{u}.$$
Ces propriétés se démontrent en revenant à la définition géométrique (agrandissement, réduction, symétrie) ou, plus tard, avec les coordonnées (section 4). On remarquera que la **distributivité** $\lambda(\vec{u} + \vec{v}) = \lambda\vec{u} + \lambda\vec{v}$ s'appuie sur la configuration du parallélogramme : multiplier par $\lambda$ transforme un parallélogramme en un parallélogramme de côtés multipliés par $|\lambda|$.

**Définition (vecteurs colinéaires).** Deux vecteurs $\vec{u}$ et $\vec{v}$ sont **colinéaires** lorsqu'il existe un réel $\lambda$ tel que $\vec{v} = \lambda\vec{u}$, ou un réel $\mu$ tel que $\vec{u} = \mu\vec{v}$ : autrement dit, l'un est un multiple de l'autre. Géométriquement, deux vecteurs non nuls sont colinéaires lorsqu'ils ont la même direction, et le vecteur nul est colinéaire à tout vecteur.

**Remarques importantes.**
- Le vecteur nul est colinéaire à tout vecteur : $\vec{0} = 0 \times \vec{v}$ pour tout $\vec{v}$. En particulier, $\vec{0}$ est colinéaire à lui-même.
- Si $\vec{u} \ne \vec{0}$ et si $\vec{v} = \lambda\vec{u}$, le réel $\lambda$ est **unique** : c'est le rapport des longueurs, affecté du signe $+$ si $\vec{u}$ et $\vec{v}$ ont le même sens, du signe $-$ s'ils ont des sens contraires.
- La colinéarité ne dit rien de la valeur de $\lambda$ : deux vecteurs colinéaires peuvent être égaux ($\lambda = 1$), opposés ($\lambda = -1$), ou simplement de longueurs différentes.

**Colinéarité et géométrie.**
- **Points alignés** : trois points $A$, $B$, $C$ avec $A \ne B$ sont alignés si et seulement si les vecteurs $\overrightarrow{AB}$ et $\overrightarrow{AC}$ sont colinéaires. Si $A = B$, les trois points sont alignés pour toute position de $C$.
- **Droites parallèles** : deux droites $(AB)$ et $(CD)$ (avec $A \ne B$ et $C \ne D$) sont parallèles si et seulement si $\overrightarrow{AB}$ et $\overrightarrow{CD}$ sont colinéaires.
- **Vecteur directeur** : on appelle **vecteur directeur** d'une droite $d$ tout vecteur non nul $\vec{u}$ tel que $\vec{u}$ soit colinéaire à $\overrightarrow{AB}$ pour deux points distincts $A$ et $B$ de $d$. Toute droite possède une infinité de vecteurs directeurs, tous colinéaires entre eux.

**Exemple résolu.** Dans un repère, $A(1\,;\,2)$, $B(3\,;\,5)$ et $C(5\,;\,8)$. Alors $\overrightarrow{AB}(2\,;\,3)$ et $\overrightarrow{AC}(4\,;\,6)$, donc $\overrightarrow{AC} = 2\overrightarrow{AB}$ : les points $A$, $B$, $C$ sont alignés. De plus, puisque $\overrightarrow{AC} = 2\overrightarrow{AB}$, le point $B$ est le **milieu** du segment $[AC]$ (voir section 6).

**Exemple avec un milieu.** Si $I$ est le milieu de $[AB]$, alors $\overrightarrow{AI} = \overrightarrow{IB}$. Par la relation de Chasles,
$$\overrightarrow{AB} = \overrightarrow{AI} + \overrightarrow{IB} = 2\overrightarrow{AI}, \qquad \text{et} \qquad \overrightarrow{IA} + \overrightarrow{IB} = -\overrightarrow{AI} + \overrightarrow{AI} = \vec{0}.$$

> **Piège.** « Colinéaires » ne signifie pas « égaux » : $\overrightarrow{AB}$ et $2\overrightarrow{AB}$ sont colinéaires et différents. De même, deux vecteurs de même norme ne sont pas nécessairement égaux.`,
      },
      {
        title: "4. Coordonnées d'un point et d'un vecteur dans un repère",
        body: r`**Définition (repère).** Un **repère** du plan est un triplet $(O\,;\,\vec{i},\,\vec{j})$, où $O$ est un point (l'**origine**) et $\vec{i}$, $\vec{j}$ sont deux vecteurs **non colinéaires**. Le repère est **orthonormé** (ou orthonormal) lorsque de plus $\vec{i}$ et $\vec{j}$ sont orthogonaux et $\|\vec{i}\| = \|\vec{j}\| = 1$.

**Coordonnées d'un point.** Pour tout point $M$, il existe un unique couple de réels $(x\,;\,y)$ tel que
$$\overrightarrow{OM} = x\vec{i} + y\vec{j}.$$
On dit que $x$ est l'**abscisse** de $M$ et $y$ son **ordonnée**, et on note $M(x\,;\,y)$.

**Unicité.** Si $x\vec{i} + y\vec{j} = x'\vec{i} + y'\vec{j}$, alors $(x - x')\vec{i} = (y' - y)\vec{j}$. Si $x \ne x'$, on pourrait écrire $\vec{i} = \frac{y' - y}{x - x'}\vec{j}$, donc $\vec{i}$ et $\vec{j}$ seraient colinéaires, ce qui est exclu. Donc $x = x'$, puis $(y - y')\vec{j} = \vec{0}$ et $y = y'$ car $\vec{j} \ne \vec{0}$.

**Coordonnées d'un vecteur.** De même, tout vecteur $\vec{u}$ s'écrit de manière unique
$$\vec{u} = x\vec{i} + y\vec{j},$$
et on note $\vec{u}(x\,;\,y)$. En particulier, les coordonnées du vecteur $\overrightarrow{AB}$ sont :
$$\overrightarrow{AB}\begin{pmatrix} x_B - x_A \\ y_B - y_A \end{pmatrix}, \qquad \text{c'est-à-dire} \qquad \overrightarrow{AB}\,(x_B - x_A\,;\,y_B - y_A).$$
**Démonstration.** La relation de Chasles donne $\overrightarrow{OB} = \overrightarrow{OA} + \overrightarrow{AB}$, donc
$$\overrightarrow{AB} = \overrightarrow{OB} - \overrightarrow{OA} = (x_B\vec{i} + y_B\vec{j}) - (x_A\vec{i} + y_A\vec{j}) = (x_B - x_A)\vec{i} + (y_B - y_A)\vec{j}.$$

**Égalité de deux vecteurs.** Dans un repère fixé, deux vecteurs sont égaux si et seulement s'ils ont les mêmes coordonnées. Deux points sont égaux si et seulement s'ils ont les mêmes coordonnées.

**Opérations sur les coordonnées.** Pour $\vec{u}(x\,;\,y)$, $\vec{v}(x'\,;\,y')$ et $\lambda \in \mathbb{R}$ :
$$\vec{u} + \vec{v}\,(x + x'\,;\,y + y'), \qquad \lambda\vec{u}\,(\lambda x\,;\,\lambda y), \qquad \vec{u} - \vec{v}\,(x - x'\,;\,y - y').$$
**Justification.** $\vec{u} + \vec{v} = (x\vec{i} + y\vec{j}) + (x'\vec{i} + y'\vec{j}) = (x + x')\vec{i} + (y + y')\vec{j}$ en utilisant commutativité et associativité de l'addition et la propriété $(\lambda + \mu)\vec{i} = \lambda\vec{i} + \mu\vec{i}$ avec $\lambda, \mu$ réels ; de même $\lambda\vec{u} = \lambda(x\vec{i} + y\vec{j}) = \lambda x\,\vec{i} + \lambda y\,\vec{j}$ par distributivité.

**Exemples.**
- $A(-2\,;\,3)$ et $B(4\,;\,-1)$ : $\overrightarrow{AB}(4 - (-2)\,;\,-1 - 3) = (6\,;\,-4)$.
- $\vec{u}(2\,;\,3)$ et $\vec{v}(-1\,;\,5)$ : $2\vec{u} - 3\vec{v} = (4\,;\,6) - (-3\,;\,15) = (4 + 3\,;\,6 - 15) = (7\,;\,-9)$.
- Trouver $x$ tel que $\vec{u}(x\,;\,4)$ et $\vec{v}(-3\,;\,2)$ vérifient $2\vec{u} + \vec{v} = \vec{0}$ : on a $2\vec{u} + \vec{v} = (2x - 3\,;\,8 + 2) = (2x - 3\,;\,10)$, qui ne peut jamais être nul car sa deuxième coordonnée vaut $10 \ne 0$. Il n'y a donc pas de solution.

**Erreurs fréquentes.**
- Les coordonnées de $\overrightarrow{AB}$ ne sont pas $(x_B + x_A\,;\,y_B + y_A)$, ni les coordonnées de $B$ : c'est **extrémité moins origine**.
- L'ordre des points compte : $\overrightarrow{BA}(x_A - x_B\,;\,y_A - y_B) = -\overrightarrow{AB}$.
- Dans un repère non orthonormé, les formules de somme et de produit par un réel restent valables, mais la formule de la norme de la section 5 tombe en défaut.

> **À retenir.** Une égalité vectorielle se traduit par **deux** égalités sur les coordonnées : une sur les abscisses, une sur les ordonnées. C'est ce double décalage qui permet de déterminer les coordonnées d'un point inconnu.`,
      },
      {
        title: "5. Norme d'un vecteur et distance entre deux points",
        body: r`**Définition.** La **norme** d'un vecteur $\vec{u}$ est sa longueur, notée $\|\vec{u}\|$. Pour deux points $A$ et $B$, la distance entre $A$ et $B$ est $\|\overrightarrow{AB}\| = AB$.

**Théorème (norme en repère orthonormé).** Dans un repère orthonormé, pour $\vec{u}(x\,;\,y)$ :
$$\|\vec{u}\| = \sqrt{x^2 + y^2}.$$
Pour $A(x_A\,;\,y_A)$ et $B(x_B\,;\,y_B)$ :
$$AB = \|\overrightarrow{AB}\| = \sqrt{(x_B - x_A)^2 + (y_B - y_A)^2}.$$

**Démonstration.** Soit $M$ le point tel que $\overrightarrow{OM} = \vec{u}$ ; ses coordonnées sont $(x\,;\,y)$. Si $x = 0$ ou $y = 0$, le point $M$ est sur l'un des axes et $\|\vec{u}\|$ vaut respectivement $|y|$ ou $|x|$, ce qui est bien $\sqrt{x^2 + y^2}$. Sinon, notons $H(x\,;\,0)$ le projeté orthogonal de $M$ sur l'axe des abscisses. Le triangle $OHM$ est rectangle en $H$, car les axes d'un repère orthonormé sont perpendiculaires. Le théorème de Pythagore donne
$$OM^2 = OH^2 + HM^2 = x^2 + y^2,$$
car $OH = |x|$ et $HM = |y|$ (les longueurs sont positives, mais leurs carrés valent $x^2$ et $y^2$). Comme $OM \ge 0$, on en déduit $OM = \sqrt{x^2 + y^2}$. Pour $AB$, il suffit d'appliquer ce résultat à $\vec{u} = \overrightarrow{AB}(x_B - x_A\,;\,y_B - y_A)$.

**Pourquoi un repère orthonormé ?** La démonstration utilise le théorème de Pythagore, qui suppose un angle droit et la même unité sur les deux axes. Dans un repère seulement orthogonal avec des unités différentes, ou dans un repère oblique, la formule $\sqrt{x^2 + y^2}$ est fausse.

**Exemples.**
- $\vec{u}(3\,;\,-4)$ : $\|\vec{u}\| = \sqrt{3^2 + (-4)^2} = \sqrt{9 + 16} = \sqrt{25} = 5$.
- $A(1\,;\,2)$ et $B(4\,;\,6)$ : $\overrightarrow{AB}(3\,;\,4)$, donc $AB = \sqrt{3^2 + 4^2} = 5$.
- $A(-1\,;\,2)$ et $C(3\,;\,5)$ : $\overrightarrow{AC}(4\,;\,3)$, donc $AC = \sqrt{4^2 + 3^2} = 5$.
- $\vec{u}(1\,;\,2)$ : $\|\vec{u}\| = \sqrt{1^2 + 2^2} = \sqrt5$.

**Propriétés de la norme.** Pour tout vecteur $\vec{u}$ et tout réel $\lambda$ :
- $\|\vec{u}\| \ge 0$, et $\|\vec{u}\| = 0 \iff \vec{u} = \vec{0}$ ;
- $\|\lambda\vec{u}\| = |\lambda| \times \|\vec{u}\|$ ;
- $\|\overrightarrow{AB}\| = \|\overrightarrow{BA}\| = AB$.

**Norme d'une somme : ne pas confondre avec la somme des normes.** En général,
$$\|\vec{u} + \vec{v}\| \ne \|\vec{u}\| + \|\vec{v}\|.$$
Par exemple, dans un repère orthonormé, $\vec{u}(1\,;\,0)$ et $\vec{v}(0\,;\,1)$ ont pour somme $\vec{u} + \vec{v}(1\,;\,1)$, donc $\|\vec{u} + \vec{v}\| = \sqrt2$, alors que $\|\vec{u}\| + \|\vec{v}\| = 1 + 1 = 2$.

En revanche, on peut calculer $\|\vec{u} + \vec{v}\|^2$ en développant :
$$\|\vec{u} + \vec{v}\|^2 = (x + x')^2 + (y + y')^2 = x^2 + y^2 + x'^2 + y'^2 + 2(xx' + yy') = \|\vec{u}\|^2 + \|\vec{v}\|^2 + 2(xx' + yy').$$
L'expression $xx' + yy'$ sera appelée **produit scalaire** de $\vec{u}$ et $\vec{v}$ en Première. Retenons pour l'instant ce calcul, très utile pour le chapitre sur les droites et les équations de cercles.

**Exemple.** $\vec{u}(3\,;\,-2)$ et $\vec{v}(1\,;\,4)$ : $\vec{u} + \vec{v} = (4\,;\,2)$, donc
$$\|\vec{u} + \vec{v}\|^2 = 4^2 + 2^2 = 20, \qquad \|\vec{u} + \vec{v}\| = \sqrt{20} = 2\sqrt5.$$
On vérifie par la formule développée : $\|\vec{u}\|^2 = 13$, $\|\vec{v}\|^2 = 17$, $xx' + yy' = 3 - 8 = -5$, et $13 + 17 + 2 \times (-5) = 20$.

**Inégalité triangulaire (admise).** Pour tous vecteurs $\vec{u}$ et $\vec{v}$ :
$$\|\vec{u} + \vec{v}\| \le \|\vec{u}\| + \|\vec{v}\|.$$
L'égalité n'a lieu que lorsque $\vec{u}$ et $\vec{v}$ ont la même direction et le même sens (ou que l'un des deux est nul). Avec l'exemple précédent : $\|\vec{u} + \vec{v}\| = 2\sqrt5 \approx 4{,}47$ et $\|\vec{u}\| + \|\vec{v}\| = \sqrt{13} + \sqrt{17} \approx 3{,}61 + 4{,}12 = 7{,}73$ : l'inégalité est bien vérifiée.

> **Erreur classique.** Écrire $AB = |x_B - x_A| + |y_B - y_A|$ ou $AB = (x_B - x_A)^2 + (y_B - y_A)^2$ : la distance est la **racine carrée** de la somme des carrés, pas la somme des carrés. Et la norme d'une somme n'est pas la somme des normes.`,
      },
      {
        title: "6. Milieu, parallélogramme et égalités vectorielles",
        body: r`**Théorème (caractérisation du milieu).** Un point $I$ est le milieu du segment $[AB]$ si et seulement si
$$\overrightarrow{AI} = \overrightarrow{IB} \iff \overrightarrow{IA} + \overrightarrow{IB} = \vec{0}.$$
Dans un repère, si $A(x_A\,;\,y_A)$ et $B(x_B\,;\,y_B)$, alors le milieu $I$ de $[AB]$ a pour coordonnées
$$I\left(\frac{x_A + x_B}{2}\,;\,\frac{y_A + y_B}{2}\right).$$
**Démonstration.** $I$ est le milieu de $[AB]$ si et seulement si $\overrightarrow{AI} = \overrightarrow{IB}$. En passant aux coordonnées, cette égalité équivaut à
$$x_I - x_A = x_B - x_I \quad \text{et} \quad y_I - y_A = y_B - y_I,$$
soit $2x_I = x_A + x_B$ et $2y_I = y_A + y_B$, d'où les formules annoncées. Par ailleurs, $\overrightarrow{AI} = \overrightarrow{IB}$ équivaut à $\overrightarrow{IA} + \overrightarrow{IB} = -\overrightarrow{AI} + \overrightarrow{IB} = \vec{0}$.

**Exemple.** $A(-3\,;\,5)$ et $B(5\,;\,-1)$ : le milieu de $[AB]$ est
$$I\left(\frac{-3 + 5}{2}\,;\,\frac{5 + (-1)}{2}\right) = (1\,;\,2).$$
Vérification : $\overrightarrow{AI}(4\,;\,-3)$ et $\overrightarrow{IB}(4\,;\,-3)$ : ils sont bien égaux.

**Théorème (caractérisation du parallélogramme).** Soient $A$, $B$, $C$, $D$ quatre points. Les assertions suivantes sont équivalentes :
1. $ABCD$ est un parallélogramme (éventuellement aplati) ;
2. $\overrightarrow{AB} = \overrightarrow{DC}$ ;
3. $\overrightarrow{AD} = \overrightarrow{BC}$ ;
4. $\overrightarrow{AC} = \overrightarrow{AB} + \overrightarrow{AD}$ ;
5. les diagonales $[AC]$ et $[BD]$ ont le même milieu ;
6. $A + C = B + D$ (égalité sur les coordonnées : $x_A + x_C = x_B + x_D$ et $y_A + y_C = y_B + y_D$).

**Démonstration.** L'équivalence de 2 et 3 avec 5 vient de ce que, en coordonnées, $\overrightarrow{AB} = \overrightarrow{DC}$ signifie $B - A = C - D$, c'est-à-dire $A + C = B + D$, ce qui exprime exactement que les milieux de $[AC]$ et $[BD]$ ont les mêmes coordonnées ; de même, $\overrightarrow{AD} = \overrightarrow{BC}$ signifie $D - A = C - B$, soit $A + C = B + D$. Enfin, si $ABCD$ est un parallélogramme, $\overrightarrow{AD} = \overrightarrow{BC}$, donc $\overrightarrow{AB} + \overrightarrow{AD} = \overrightarrow{AB} + \overrightarrow{BC} = \overrightarrow{AC}$ par la relation de Chasles ; réciproquement, $\overrightarrow{AC} = \overrightarrow{AB} + \overrightarrow{AD}$ donne $\overrightarrow{BC} = \overrightarrow{AC} - \overrightarrow{AB} = \overrightarrow{AD}$, donc $ABCD$ est un parallélogramme.

**Exemple 1 (quatrième sommet).** $A(0\,;\,0)$, $B(2\,;\,1)$ et $D(1\,;\,3)$ sont trois sommets du parallélogramme $ABCD$. Pour trouver $C(x\,;\,y)$, on écrit $\overrightarrow{AB} = \overrightarrow{DC}$ :
$$\overrightarrow{AB}(2\,;\,1), \qquad \overrightarrow{DC}(x - 1\,;\,y - 3).$$
Donc $x - 1 = 2$ et $y - 3 = 1$, d'où $x = 3$ et $y = 4$ : $C(3\,;\,4)$. Contrôle : le milieu de $[AC]$ est $(\frac32\,;\,2)$ et celui de $[BD]$ est $(\frac{2+1}{2}\,;\,\frac{1+3}{2}) = (\frac32\,;\,2)$ : ils coïncident.

**Exemple 2 (combinaison de vecteurs).** Déterminer le point $D$ tel que $2\overrightarrow{AD} + \overrightarrow{BD} = \vec{0}$, avec $A(1\,;\,2)$ et $B(4\,;\,5)$.
En notant $D(x\,;\,y)$ : $\overrightarrow{AD}(x - 1\,;\,y - 2)$, $\overrightarrow{BD}(x - 4\,;\,y - 5)$. L'égalité donne
$$2(x - 1) + (x - 4) = 0 \quad \text{et} \quad 2(y - 2) + (y - 5) = 0,$$
soit $3x - 6 = 0$ et $3y - 9 = 0$, donc $D(2\,;\,3)$. Plus généralement, $2\overrightarrow{AD} + \overrightarrow{BD} = \vec{0}$ équivaut à $3\overrightarrow{OD} = 2\overrightarrow{OA} + \overrightarrow{OB}$, d'où $D(\frac{2x_A + x_B}{3}\,;\,\frac{2y_A + y_B}{3})$ ; on retrouve $(\frac{2+4}{3}\,;\,\frac{4+5}{3}) = (2\,;\,3)$. Vérification : $\overrightarrow{AD}(1\,;\,1)$ et $\overrightarrow{BD}(-2\,;\,-2)$, donc $2\overrightarrow{AD} + \overrightarrow{BD} = (2\,;\,2) + (-2\,;\,-2) = \vec{0}$.

**Exemple 3 (lecture d'une égalité vectorielle).** Si $\overrightarrow{AC} = 2\overrightarrow{AB}$, alors $\overrightarrow{AB} + \overrightarrow{BC} = 2\overrightarrow{AB}$, donc $\overrightarrow{BC} = \overrightarrow{AB}$ : $B$ est le milieu de $[AC]$.

> **Méthode.** Toute égalité vectorielle entre points inconnus se traduit par deux équations scalaires (une par coordonnée). On résout ce système, puis on vérifie sur un dessin ou par le calcul.`,
      },
      {
        title: "7. Déterminant et critère de colinéarité",
        body: r`**Définition (déterminant).** Dans un repère, soient $\vec{u}(x\,;\,y)$ et $\vec{v}(x'\,;\,y')$. Le **déterminant** de la famille $(\vec{u},\vec{v})$ est le nombre
$$\det(\vec{u},\vec{v}) = \begin{vmatrix} x & x' \\ y & y' \end{vmatrix} = x y' - y x'.$$
On retient le produit « en croix descendant » moins le produit « en croix montant » : $\vec{u}$ est la première colonne, $\vec{v}$ la seconde. L'ordre des vecteurs compte.

**Théorème (critère de colinéarité).** Deux vecteurs $\vec{u}(x\,;\,y)$ et $\vec{v}(x'\,;\,y')$ sont colinéaires si et seulement si
$$\det(\vec{u},\vec{v}) = x y' - y x' = 0.$$

**Démonstration.** Traitons d'abord le cas $\vec{u} = \vec{0}$ : alors $x = y = 0$, donc $\det(\vec{u},\vec{v}) = 0$, et $\vec{u} = 0 \times \vec{v}$ : les vecteurs sont colinéaires (c'est le seul cas où $\vec{v}$ n'est pas nécessairement un multiple de $\vec{u}$). Supposons maintenant $\vec{u} \ne \vec{0}$.

- Sens direct : si $\vec{v} = \lambda\vec{u}$, alors $x' = \lambda x$ et $y' = \lambda y$, donc
$$\det(\vec{u},\vec{v}) = x(\lambda y) - y(\lambda x) = \lambda xy - \lambda xy = 0.$$
- Réciproque : supposons $xy' - yx' = 0$.
  - Si $x \ne 0$, posons $\lambda = \frac{x'}{x}$. Alors $x' = \lambda x$, et la relation $xy' = yx'$ donne $y' = \frac{yx'}{x} = \lambda y$. Ainsi $\vec{v} = \lambda\vec{u}$.
  - Si $x = 0$, alors $\vec{u} \ne \vec{0}$ impose $y \ne 0$. La relation $xy' - yx' = 0$ devient $-yx' = 0$, donc $x' = 0$. En posant $\lambda = \frac{y'}{y}$, on obtient $\vec{v} = (0\,;\,y') = \lambda(0\,;\,y) = \lambda\vec{u}$.

Dans tous les cas, $\vec{v}$ est un multiple de $\vec{u}$ : les vecteurs sont colinéaires.

**Exemples.**
- $\vec{u}(2\,;\,-3)$ et $\vec{v}(-4\,;\,6)$ : $\det(\vec{u},\vec{v}) = 2 \times 6 - (-4) \times (-3) = 12 - 12 = 0$, donc $\vec{u}$ et $\vec{v}$ sont colinéaires. On observe que $\vec{v} = -2\vec{u}$.
- $\vec{u}(1\,;\,2)$ et $\vec{v}(3\,;\,5)$ : $\det(\vec{u},\vec{v}) = 1 \times 5 - 3 \times 2 = 5 - 6 = -1 \ne 0$, donc les vecteurs ne sont pas colinéaires.
- $\vec{u}(3\,;\,y)$ et $\vec{v}(2\,;\,5)$ : $\det(\vec{u},\vec{v}) = 3 \times 5 - 2y = 15 - 2y$. La colinéarité donne $15 - 2y = 0$, donc $y = \frac{15}{2} = 7{,}5$.

**Propriétés du déterminant.** Pour tous vecteurs $\vec{u}$, $\vec{v}$, $\vec{w}$ et tout réel $\lambda$ :
- **Antisymétrie** : $\det(\vec{v},\vec{u}) = -\det(\vec{u},\vec{v})$. En particulier $\det(\vec{u},\vec{u}) = 0$.
- **Linéarité** : $\det(\vec{u}, \vec{v} + \vec{w}) = \det(\vec{u},\vec{v}) + \det(\vec{u},\vec{w})$ et $\det(\vec{u} + \vec{v}, \vec{w}) = \det(\vec{u},\vec{w}) + \det(\vec{v},\vec{w})$.
- **Produit par un réel** : $\det(\lambda\vec{u},\vec{v}) = \lambda\det(\vec{u},\vec{v}) = \det(\vec{u},\lambda\vec{v})$.
- $\det(\vec{u},\vec{0}) = \det(\vec{0},\vec{v}) = 0$.

**Démonstration (exemple de l'antisymétrie et de la linéarité).** $\det(\vec{v},\vec{u}) = x'y - y'x = -(xy' - yx') = -\det(\vec{u},\vec{v})$. Pour la linéarité à droite, avec $\vec{w}(x''\,;\,y'')$ :
$$\det(\vec{u}, \vec{v} + \vec{w}) = x(y' + y'') - y(x' + x'') = (xy' - yx') + (xy'' - yx'') = \det(\vec{u},\vec{v}) + \det(\vec{u},\vec{w}).$$
Les autres propriétés se démontrent par le même calcul.

**Lien avec la proportionnalité des coordonnées.** Si $x \ne 0$ et $x' \ne 0$, alors
$$\det(\vec{u},\vec{v}) = 0 \iff \frac{y}{x} = \frac{y'}{x'}.$$
C'est le critère de proportionnalité des coordonnées, que l'on utilise quand aucune abscisse n'est nulle. Mais cette écriture en fractions exclut le cas $x = 0$ ou $x' = 0$ : le déterminant, lui, fonctionne dans **tous** les cas, y compris pour les vecteurs verticaux.

> **Attention au signe.** $\det(\vec{u},\vec{v}) = xy' - yx'$ et non $x'y - y'x$. L'ordre des colonnes compte : $\det(\vec{v},\vec{u}) = -\det(\vec{u},\vec{v})$. Pour un test de colinéarité, cela n'a pas d'importance (zéro reste zéro), mais pour tout autre usage, si.`,
      },
      {
        title: "8. Applications : alignement, parallélisme et équation d'une droite",
        body: r`Le déterminant transforme deux questions géométriques en un simple calcul.

**Théorème (alignement).** Trois points $A$, $B$, $C$ sont alignés si et seulement si
$$\det(\overrightarrow{AB},\overrightarrow{AC}) = 0.$$
**Démonstration.** Si $A \ne B$, les points $A$, $B$, $C$ sont alignés si et seulement si les droites $(AB)$ et $(AC)$ coïncident, c'est-à-dire si et seulement si les vecteurs $\overrightarrow{AB}$ et $\overrightarrow{AC}$ ont la même direction, donc sont colinéaires ; d'après le critère de colinéarité, cela équivaut à $\det(\overrightarrow{AB},\overrightarrow{AC}) = 0$. Si $A = B$, alors $\overrightarrow{AB} = \vec{0}$, le déterminant est nul, et les trois points sont bien alignés.

**Exemple 1.** $A(1\,;\,1)$, $B(3\,;\,4)$ et $C(5\,;\,7)$. Alors $\overrightarrow{AB}(2\,;\,3)$ et $\overrightarrow{AC}(4\,;\,6)$, donc
$$\det(\overrightarrow{AB},\overrightarrow{AC}) = 2 \times 6 - 4 \times 3 = 12 - 12 = 0.$$
Les points $A$, $B$, $C$ sont alignés (et même $\overrightarrow{AC} = 2\overrightarrow{AB}$).

**Exemple 2 (alignement et paramètre).** $A(1\,;\,2)$, $B(2\,;\,4)$ et $C(3\,;\,m)$. Alors $\overrightarrow{AB}(1\,;\,2)$ et $\overrightarrow{AC}(2\,;\,m - 2)$, donc
$$\det(\overrightarrow{AB},\overrightarrow{AC}) = 1 \times (m - 2) - 2 \times 2 = m - 6.$$
Les points sont alignés si et seulement si $m - 6 = 0$, c'est-à-dire $m = 6$. Pour $m = 6$, les points $A(1\,;\,2)$, $B(2\,;\,4)$, $C(3\,;\,6)$ ont tous une ordonnée double de l'abscisse : ils sont sur la droite d'équation $y = 2x$.

**Théorème (parallélisme).** Soient $A$, $B$, $C$, $D$ quatre points avec $A \ne B$ et $C \ne D$. Les droites $(AB)$ et $(CD)$ sont parallèles si et seulement si
$$\det(\overrightarrow{AB},\overrightarrow{CD}) = 0.$$
**Démonstration.** Deux droites sont parallèles si et seulement si elles ont la même direction, c'est-à-dire si et seulement si les vecteurs $\overrightarrow{AB}$ et $\overrightarrow{CD}$ sont colinéaires. Le critère de colinéarité donne l'équivalence annoncée.

**Exemple 3.** $A(1\,;\,2)$, $B(4\,;\,3)$, $C(0\,;\,1)$ et $D(6\,;\,3)$. On a $\overrightarrow{AB}(3\,;\,1)$ et $\overrightarrow{CD}(6\,;\,2)$, donc
$$\det(\overrightarrow{AB},\overrightarrow{CD}) = 3 \times 2 - 6 \times 1 = 0.$$
Les droites $(AB)$ et $(CD)$ sont parallèles ; on observe même que $\overrightarrow{CD} = 2\overrightarrow{AB}$.

**Exemple 4 (droites non parallèles).** $A(0\,;\,1)$, $B(2\,;\,3)$, $C(1\,;\,0)$ et $D(2\,;\,2)$. Alors $\overrightarrow{AB}(2\,;\,2)$ et $\overrightarrow{CD}(1\,;\,2)$, donc $\det(\overrightarrow{AB},\overrightarrow{CD}) = 1 \times 2 - 2 \times 2 = -2 \ne 0$. Les droites $(AB)$ et $(CD)$ ne sont pas parallèles : elles sont sécantes.

**Équation cartésienne d'une droite définie par un point et un vecteur directeur.** Soit $A(a\,;\,b)$ un point, $\vec{u}(p\,;\,q)$ un vecteur non nul (donc $(p\,;\,q) \ne (0\,;\,0)$), et $d$ la droite passant par $A$ et de vecteur directeur $\vec{u}$. Un point $M(x\,;\,y)$ appartient à $d$ si et seulement si $\overrightarrow{AM}$ et $\vec{u}$ sont colinéaires, c'est-à-dire
$$\det(\overrightarrow{AM},\vec{u}) = 0 \iff (x - a)q - (y - b)p = 0 \iff qx - py + (pb - qa) = 0.$$
Cette dernière égalité, de la forme $ax + by + c = 0$ avec $(a\,;\,b) = (q\,;\,-p) \ne (0\,;\,0)$, est une **équation cartésienne** de la droite $d$.

**Exemple 5.** Droite passant par $A(1\,;\,2)$ et de vecteur directeur $\vec{u}(2\,;\,3)$ :
$$\det(\overrightarrow{AM},\vec{u}) = (x - 1) \times 3 - (y - 2) \times 2 = 3x - 2y + 1 = 0.$$
Vérification : $A$ appartient à la droite car $3 \times 1 - 2 \times 2 + 1 = 0$ ; le vecteur $\vec{u}(2\,;\,3)$ est bien directeur car $3 \times 2 - 2 \times 3 = 0$, c'est-à-dire $\det(\vec{u},\vec{u}) = 0$.

**Exemple 6.** Droite passant par $A(-2\,;\,1)$ et de vecteur directeur $\vec{u}(3\,;\,-1)$ :
$$\det(\overrightarrow{AM},\vec{u}) = (x + 2) \times (-1) - (y - 1) \times 3 = -x - 3y + 1 = 0,$$
soit, en multipliant par $-1$, $x + 3y - 1 = 0$. Vérification : $-2 + 3 \times 1 - 1 = 0$ et $3 + 3 \times (-1) = 0$.

**Bilan : deux stratégies complémentaires.**
- **Sans coordonnées** : on travaille avec la relation de Chasles, le produit par un réel et les caractérisations du milieu et du parallélogramme. C'est la méthode à privilégier quand l'énoncé ne donne pas de repère.
- **Avec coordonnées** : on calcule les coordonnées des vecteurs, puis on utilise le déterminant pour la colinéarité, le parallélisme et l'alignement. C'est la méthode systématique dans un repère, et elle ne demande aucune intuition géométrique.

> **À retenir.** $\det(\overrightarrow{AB},\overrightarrow{AC}) = 0$ : points alignés. $\det(\overrightarrow{AB},\overrightarrow{CD}) = 0$ : droites parallèles. Dans les deux cas, on calcule d'abord les coordonnées des deux vecteurs, puis on applique la formule $xy' - yx'$.`,
      },
      {
        title: "Erreurs fréquentes et pièges",
        body: r`- **Confondre point et vecteur.** On écrit $A(1\,;\,2)$ et $\vec{u}(1\,;\,2)$, mais jamais $A = (1\,;\,2) = \vec{u}$. Une flèche sur un vecteur, des parenthèses pour ses coordonnées.
- **Se tromper dans les coordonnées de $\overrightarrow{AB}$.** $\overrightarrow{AB}(x_B - x_A\,;\,y_B - y_A)$ : extrémité moins origine. Pour $A(2\,;\,-1)$ et $B(5\,;\,3)$, on obtient $(3\,;\,4)$ et non $(-3\,;\,-4)$ ni $(7\,;\,2)$.
- **Oublier l'opposé de $\overrightarrow{AB}$.** $\overrightarrow{BA} = -\overrightarrow{AB}$ : même direction, même norme, sens contraire.
- **Croire que $\overrightarrow{AB} = \overrightarrow{CD}$ impose $A = C$ et $B = D$.** Deux vecteurs égaux peuvent être représentés à partir de points différents ; c'est le parallélogramme $ABDC$ qui est en jeu.
- **Réciter la caractérisation du parallélogramme à l'envers.** $ABCD$ est un parallélogramme si et seulement si $\overrightarrow{AB} = \overrightarrow{DC}$ (et $\overrightarrow{AD} = \overrightarrow{BC}$). L'égalité $\overrightarrow{AB} = \overrightarrow{CD}$ correspond au parallélogramme $ABDC$.
- **Mal appliquer la relation de Chasles.** Il faut la même lettre à la jonction : $\overrightarrow{AB} + \overrightarrow{BC} = \overrightarrow{AC}$. L'écriture $\overrightarrow{AB} + \overrightarrow{CB}$ ne se simplifie pas ainsi.
- **Appliquer la formule de la norme dans un repère non orthonormé.** $\|\vec{u}\| = \sqrt{x^2 + y^2}$ n'est vraie que dans un repère orthonormé.
- **Confondre norme et somme des coordonnées.** Pour $\vec{u}(3\,;\,-4)$, $\|\vec{u}\| = \sqrt{9 + 16} = 5$, et non $3 + 4 = 7$ ni $\sqrt{9} + \sqrt{16}$.
- **Croire que $\|\vec{u} + \vec{v}\| = \|\vec{u}\| + \|\vec{v}\|$.** C'est faux en général : avec $\vec{u}(1\,;\,0)$ et $\vec{v}(0\,;\,1)$, on obtient $\sqrt2 \ne 2$.
- **Confondre colinéarité et égalité.** $\det(\vec{u},\vec{v}) = 0$ signifie que $\vec{v} = \lambda\vec{u}$, pas que $\vec{u} = \vec{v}$. Le signe de $\lambda$ donne le sens : $\lambda < 0$ signifie des vecteurs de sens contraires.
- **Se tromper dans l'ordre ou la formule du déterminant.** $\det(\vec{u},\vec{v}) = xy' - yx'$ : première colonne $\vec{u}$, deuxième colonne $\vec{v}$. Écrire $x'y - xy'$ donne l'opposé, ce qui ne change pas le test de nullité mais fausse tout calcul de signe.
- **Écrire une proportionnalité avec des coordonnées nulles.** $\frac{y}{x} = \frac{y'}{x'}$ n'a pas de sens si $x = 0$ ou $x' = 0$ ; le déterminant, lui, reste valable.
- **Oublier que $\vec{0}$ est colinéaire à tout vecteur.** $\det(\vec{0},\vec{v}) = 0$ ne donne aucune information sur la direction de $\vec{v}$.
- **Se tromper sur le milieu.** $x_I = \frac{x_A + x_B}{2}$ et $y_I = \frac{y_A + y_B}{2}$ : on additionne puis on divise par $2$, pour chaque coordonnée.
- **Croire que deux vecteurs de même norme sont égaux.** $\vec{u}(3\,;\,4)$ et $\vec{v}(4\,;\,3)$ ont tous deux pour norme $5$, mais $\vec{u} \ne \vec{v}$.

> **Réflexe.** Avant de rendre une copie, vérifie chaque égalité vectorielle sur un exemple numérique simple, et chaque calcul de déterminant en recalculant les coordonnées des deux vecteurs.`,
      },
      {
        title: "Approfondissement — niveau grands lycées (LLG / Henry-IV)",
        kind: "approfondissement",
        body: r`Les compléments suivants dépassent le programme strict de Seconde, mais ils sont très appréciés des jurys des grands lycées : démonstrations vectorielles pures, déterminant, translations, barycentre, avec des ouvertures vers la Première.

**A. Le déterminant : propriétés et démonstrations.** Soient $\vec{u}(x\,;\,y)$, $\vec{v}(x'\,;\,y')$, $\vec{w}(x''\,;\,y'')$ et $\lambda \in \mathbb{R}$.
- **Antisymétrie** : $\det(\vec{v},\vec{u}) = -\det(\vec{u},\vec{v})$ et $\det(\vec{u},\vec{u}) = 0$.
- **Linéarité par rapport à chaque vecteur** :
$$\det(\vec{u},\vec{v} + \vec{w}) = \det(\vec{u},\vec{v}) + \det(\vec{u},\vec{w}), \qquad \det(\vec{u} + \vec{v},\vec{w}) = \det(\vec{u},\vec{w}) + \det(\vec{v},\vec{w}).$$
- **Produit par un réel** : $\det(\lambda\vec{u},\vec{v}) = \lambda\det(\vec{u},\vec{v}) = \det(\vec{u},\lambda\vec{v})$.
- **Vecteur nul** : $\det(\vec{0},\vec{v}) = \det(\vec{u},\vec{0}) = 0$.

**Démonstrations.** L'antisymétrie : $\det(\vec{v},\vec{u}) = x'y - y'x = -(xy' - yx') = -\det(\vec{u},\vec{v})$, et $\det(\vec{u},\vec{u}) = xy - yx = 0$. La linéarité à droite :
$$\det(\vec{u},\vec{v} + \vec{w}) = x(y' + y'') - y(x' + x'') = (xy' - yx') + (xy'' - yx'') = \det(\vec{u},\vec{v}) + \det(\vec{u},\vec{w}).$$
La linéarité à gauche est le calcul analogue $ (x + x')y'' - (y + y')x'' = (xy'' - yx'') + (x'y'' - y'x'')$. Enfin $\det(\lambda\vec{u},\vec{v}) = (\lambda x)y' - (\lambda y)x' = \lambda(xy' - yx') = \lambda\det(\vec{u},\vec{v})$, et $\det(\vec{u},\lambda\vec{v}) = x(\lambda y') - y(\lambda x') = \lambda\det(\vec{u},\vec{v})$. Le cas du vecteur nul vient de $x = y = 0$.

**Conséquence (invariance par ajout d'un multiple de l'autre vecteur).** Pour tout réel $\lambda$ :
$$\det(\vec{u} + \lambda\vec{v}, \vec{v}) = \det(\vec{u},\vec{v}) \qquad \text{et} \qquad \det(\vec{u}, \vec{v} + \lambda\vec{u}) = \det(\vec{u},\vec{v}).$$
En effet, par linéarité et parce que $\det(\vec{v},\vec{v}) = \det(\vec{u},\vec{u}) = 0$ :
$$\det(\vec{u} + \lambda\vec{v}, \vec{v}) = \det(\vec{u},\vec{v}) + \lambda\det(\vec{v},\vec{v}) = \det(\vec{u},\vec{v}),$$
et de même $\det(\vec{u}, \vec{v} + \lambda\vec{u}) = \det(\vec{u},\vec{v}) + \lambda\det(\vec{u},\vec{u}) = \det(\vec{u},\vec{v})$. Attention : ajouter un multiple de l'autre vecteur **aux deux vecteurs à la fois** ne conserve pas le déterminant. Par exemple, avec $\vec{u}(1\,;\,0)$ et $\vec{v}(0\,;\,1)$, on a $\det(\vec{u},\vec{v}) = 1$, tandis que $\det(\vec{u} + \vec{v}, \vec{v} + \vec{u}) = \det(\vec{u} + \vec{v}, \vec{u} + \vec{v}) = 0$. L'opération qui consiste à ajouter à un vecteur un multiple de l'autre est à la base de la méthode du pivot de Gauss pour les systèmes linéaires, étudiée en Première et en Terminale.

**Interprétation géométrique (admise).** Dans un repère orthonormé, si l'on construit un parallélogramme à partir de $\vec{u}$ et $\vec{v}$, son aire vaut $|\det(\vec{u},\vec{v})|$. Par exemple, pour $\vec{u}(3\,;\,1)$ et $\vec{v}(1\,;\,2)$, le déterminant vaut $3 \times 2 - 1 \times 1 = 5$, donc l'aire du parallélogramme construit sur ces deux vecteurs est $5$ unités d'aire. On retrouve le fait que deux vecteurs sont colinéaires si et seulement si le parallélogramme est aplati, donc d'aire nulle.

**B. Colinéarité avec un paramètre.** *Exemple.* Déterminer les réels $m$ tels que $\vec{u}(m\,;\,2)$ et $\vec{v}(3\,;\,m - 1)$ soient colinéaires.
$$\det(\vec{u},\vec{v}) = m(m - 1) - 3 \times 2 = m^2 - m - 6.$$
On reconnaît $(m - 3)(m + 2) = m^2 + 2m - 3m - 6 = m^2 - m - 6$. Donc
$$\det(\vec{u},\vec{v}) = 0 \iff (m - 3)(m + 2) = 0 \iff m = 3 \text{ ou } m = -2.$$
Vérification : pour $m = 3$, $\vec{u}(3\,;\,2)$ et $\vec{v}(3\,;\,2)$ sont égaux ; pour $m = -2$, $\vec{u}(-2\,;\,2)$ et $\vec{v}(3\,;\,-3) = -\frac32\vec{u}$ sont colinéaires de sens contraires.

**C. Alignement, position relative et division d'un segment.** Si $A$, $B$, $C$ sont alignés avec $A \ne B$, alors $\overrightarrow{AB}$ et $\overrightarrow{AC}$ sont colinéaires : il existe un unique réel $\lambda$ tel que $\overrightarrow{AC} = \lambda\overrightarrow{AB}$. Le signe et la position de $\lambda$ par rapport à $1$ donnent la position de $C$ sur la droite $(AB)$.

*Exemple.* $A(-1\,;\,2)$, $B(2\,;\,3)$ et $C(8\,;\,5)$. On a $\overrightarrow{AB}(3\,;\,1)$ et $\overrightarrow{AC}(9\,;\,3) = 3\overrightarrow{AB}$. Donc $\det(\overrightarrow{AB},\overrightarrow{AC}) = 3 \times 3 - 9 \times 1 = 0$ : les points sont alignés, et comme $\lambda = 3 > 1$, le point $B$ appartient au segment $[AC]$. En effet $\overrightarrow{AB} = \frac13\overrightarrow{AC}$.

**D. Translation et vecteurs.** **Définition.** Soit $\vec{u}$ un vecteur. La **translation** de vecteur $\vec{u}$ est l'application qui, à tout point $M$ du plan, associe l'unique point $M'$ tel que $\overrightarrow{MM'} = \vec{u}$. On note $M' = t_{\vec{u}}(M)$.

**Propriété 1 (conservation des vecteurs).** Si $A'$ et $B'$ sont les images de $A$ et $B$ par la translation de vecteur $\vec{u}$, alors $\overrightarrow{A'B'} = \overrightarrow{AB}$.
**Démonstration.** Par la relation de Chasles,
$$\overrightarrow{A'B'} = \overrightarrow{A'A} + \overrightarrow{AB} + \overrightarrow{BB'} = -\vec{u} + \overrightarrow{AB} + \vec{u} = \overrightarrow{AB}.$$

**Conséquences.** Une translation
- conserve les longueurs : $A'B' = AB$ ;
- conserve les milieux : si $I$ est le milieu de $[AB]$, alors $I'$ est le milieu de $[A'B']$. En effet, $\overrightarrow{IA} + \overrightarrow{IB} = \vec{0}$ donne, en appliquant la propriété 1 aux couples $(I,A)$ et $(I,B)$, $\overrightarrow{I'A'} + \overrightarrow{I'B'} = \vec{0}$ ;
- conserve l'alignement, le parallélisme et les aires ;
- transforme une droite en une droite qui lui est parallèle.

*Exemple.* $A(1\,;\,2)$ et $B(-1\,;\,5)$, translation de vecteur $\vec{u}(3\,;\,-2)$. Alors $A'(1 + 3\,;\,2 - 2) = (4\,;\,0)$ et $B'(-1 + 3\,;\,5 - 2) = (2\,;\,3)$. On vérifie $\overrightarrow{A'B'}(-2\,;\,3) = \overrightarrow{AB}(-2\,;\,3)$. Le milieu de $[AB]$ est $I(0\,;\,\frac72)$ ; son image est $I'(3\,;\,\frac32)$, et le milieu de $[A'B']$ est bien $(\frac{4+2}{2}\,;\,\frac{0+3}{2}) = (3\,;\,\frac32)$.

> **Conseil de travail niveau LLG.** Sache démontrer une propriété vectorielle de deux façons : avec la relation de Chasles (sans coordonnées) et avec le déterminant (avec coordonnées). C'est le meilleur test pour vérifier qu'un résultat est vraiment compris.

**E. Barycentre de deux points (ouverture).** Soient $A$ et $B$ deux points et $a$, $b$ deux réels tels que $a + b \ne 0$. On appelle **barycentre** des points pondérés $(A\,;\,a)$ et $(B\,;\,b)$ l'unique point $G$ tel que
$$a\,\overrightarrow{GA} + b\,\overrightarrow{GB} = \vec{0}.$$
**Existence et unicité.** Pour un point $G$ quelconque,
$$a\,\overrightarrow{GA} + b\,\overrightarrow{GB} = \vec{0} \iff a(\overrightarrow{OA} - \overrightarrow{OG}) + b(\overrightarrow{OB} - \overrightarrow{OG}) = \vec{0} \iff (a + b)\overrightarrow{OG} = a\,\overrightarrow{OA} + b\,\overrightarrow{OB},$$
où $O$ est un point quelconque. Comme $a + b \ne 0$, cette égalité équivaut à
$$\overrightarrow{OG} = \frac{a\,\overrightarrow{OA} + b\,\overrightarrow{OB}}{a + b},$$
ce qui détermine un et un seul point $G$. En coordonnées :
$$G\left(\frac{a x_A + b x_B}{a + b}\,;\,\frac{a y_A + b y_B}{a + b}\right).$$

**Cas particuliers.**
- Si $a = b = 1$, la relation devient $\overrightarrow{GA} + \overrightarrow{GB} = \vec{0}$ : $G$ est le milieu de $[AB]$.
- Si $a + b = 0$ avec $A \ne B$ : la relation s'écrit $a(\overrightarrow{GA} - \overrightarrow{GB}) = a\,\overrightarrow{BA} = \vec{0}$ ; comme $a \ne 0$ et $\overrightarrow{BA} \ne \vec{0}$, c'est impossible : il n'y a pas de barycentre.
- Si l'on multiplie les poids par un même réel $k \ne 0$, le barycentre ne change pas : $ka\,\overrightarrow{GA} + kb\,\overrightarrow{GB} = k(a\,\overrightarrow{GA} + b\,\overrightarrow{GB})$.

**Exemple.** $A(0\,;\,0)$ et $B(6\,;\,3)$. Le barycentre $G$ de $(A\,;\,2)$ et $(B\,;\,1)$ vérifie $G(\frac{2 \times 0 + 1 \times 6}{3}\,;\,\frac{2 \times 0 + 1 \times 3}{3}) = (2\,;\,1)$. Vérification : $\overrightarrow{GA}(-2\,;\,-1)$ et $\overrightarrow{GB}(4\,;\,2)$, donc $2\overrightarrow{GA} + \overrightarrow{GB} = (-4\,;\,-2) + (4\,;\,2) = \vec{0}$.

**Ouverture (hors programme).** En Première, on étend cette définition à trois points ou plus : le centre de gravité d'un triangle $ABC$ est le barycentre de $(A\,;\,1)$, $(B\,;\,1)$, $(C\,;\,1)$, de coordonnées $(\frac{x_A + x_B + x_C}{3}\,;\,\frac{y_A + y_B + y_C}{3})$. Le barycentre permet de démontrer élégamment que les médianes d'un triangle sont concourantes.

**F. Équations cartésiennes : la réciproque et les cas particuliers.** Nous avons vu que la droite $d$ passant par $A(a\,;\,b)$ et de vecteur directeur $\vec{u}(p\,;\,q) \ne \vec{0}$ a pour équation $\det(\overrightarrow{AM},\vec{u}) = 0$, soit $qx - py + (pb - qa) = 0$.

**Théorème (réciproque).** Soient $a$, $b$, $c$ trois réels avec $(a\,;\,b) \ne (0\,;\,0)$. L'ensemble des points $M(x\,;\,y)$ tels que
$$ax + by + c = 0$$
est une droite, de vecteur directeur $\vec{u}(-b\,;\,a)$.

**Démonstration.** Montrons d'abord qu'un point $A$ vérifiant l'équation existe. Si $a \ne 0$, on peut prendre $A(-\frac{c}{a}\,;\,0)$, car $a \times (-\frac{c}{a}) + b \times 0 + c = 0$. Si $a = 0$, alors $b \ne 0$ et on peut prendre $A(0\,;\,-\frac{c}{b})$. Dans les deux cas, $ax_A + by_A + c = 0$, donc $c = -ax_A - by_A$. Comme $(a\,;\,b) \ne (0\,;\,0)$, le vecteur $\vec{u}(-b\,;\,a)$ est non nul. Pour tout point $M(x\,;\,y)$ :
$$\det(\overrightarrow{AM},\vec{u}) = (x - x_A) \times a - (y - y_A) \times (-b) = ax + by - (ax_A + by_A) = ax + by + c.$$
Ainsi, $ax + by + c = 0$ équivaut à $\det(\overrightarrow{AM},\vec{u}) = 0$, c'est-à-dire à l'appartenance de $M$ à la droite passant par $A$ et de vecteur directeur $\vec{u}$. Le vecteur $\vec{u}(-b\,;\,a)$ est donc un vecteur directeur de cette droite.

**Cas particuliers.**
- Si $b \ne 0$, l'équation s'écrit $y = -\frac{a}{b}x - \frac{c}{b}$ : c'est l'équation réduite d'une droite non verticale.
- Si $b = 0$, alors $a \ne 0$ et l'équation devient $x = -\frac{c}{a}$ : droite verticale, de vecteur directeur $(0\,;\,a)$, donc colinéaire à $\vec{j}$.

*Exemple.* La droite d'équation $5x + 2y - 1 = 0$ admet pour vecteur directeur $\vec{u}(-2\,;\,5)$. Le point $A(1\,;\,-2)$ lui appartient car $5 - 4 - 1 = 0$, donc une écriture paramétrique de ses points est $M = A + t\vec{u}$, $t \in \mathbb{R}$, soit $M(1 - 2t\,;\,-2 + 5t)$.

**G. La droite des milieux, démonstration vectorielle.** **Théorème.** Soit $ABC$ un triangle, $I$ le milieu de $[AB]$ et $J$ le milieu de $[AC]$. Alors les droites $(IJ)$ et $(BC)$ sont parallèles et
$$IJ = \frac12\,BC.$$

**Démonstration.** Par la caractérisation du milieu, $\overrightarrow{AI} = \frac12\overrightarrow{AB}$ et $\overrightarrow{AJ} = \frac12\overrightarrow{AC}$. La relation de Chasles donne
$$\overrightarrow{IJ} = \overrightarrow{AJ} - \overrightarrow{AI} = \frac12\overrightarrow{AC} - \frac12\overrightarrow{AB} = \frac12(\overrightarrow{AC} - \overrightarrow{AB}) = \frac12\overrightarrow{BC},$$
car $\overrightarrow{AC} - \overrightarrow{AB} = \overrightarrow{AC} + \overrightarrow{BA} = \overrightarrow{BA} + \overrightarrow{AC} = \overrightarrow{BC}$ par la relation de Chasles. Ainsi $\overrightarrow{IJ}$ et $\overrightarrow{BC}$ sont colinéaires : les droites $(IJ)$ et $(BC)$ sont parallèles. En passant aux normes, $IJ = \frac12 BC$.

**Réciproque.** Soit $ABC$ un triangle et $I$ le milieu de $[AB]$. La parallèle à $(BC)$ passant par $I$ coupe $(AC)$ en le milieu $J$ de $[AC]$.
**Démonstration.** Notons $J'$ le point d'intersection de cette parallèle avec $(AC)$. Comme $J'$ appartient à $(AC)$, il existe un réel $t$ tel que $\overrightarrow{AJ'} = t\overrightarrow{AC}$. La parallèle à $(BC)$ signifie que $\overrightarrow{IJ'}$ est colinéaire à $\overrightarrow{BC}$, donc il existe $\lambda \in \mathbb{R}$ tel que $\overrightarrow{IJ'} = \lambda\overrightarrow{BC}$. Or
$$\overrightarrow{IJ'} = \overrightarrow{AJ'} - \overrightarrow{AI} = t\overrightarrow{AC} - \frac12\overrightarrow{AB}, \qquad \overrightarrow{BC} = \overrightarrow{AC} - \overrightarrow{AB}.$$
En comparant les coefficients de deux vecteurs non colinéaires $\overrightarrow{AC}$ et $\overrightarrow{AB}$, on obtient $t = \lambda$ et $-\frac12 = -\lambda$, donc $t = \lambda = \frac12$. Ainsi $\overrightarrow{AJ'} = \frac12\overrightarrow{AC}$ et $J' = J$ est le milieu de $[AC]$.

> **Pour aller plus loin.** Ces démonstrations « sans coordonnées » sont typiques des exercices de géométrie des concours : on y manipule la relation de Chasles et la caractérisation du milieu plutôt que de lourds calculs.`,
      },
      {
        title: "Formulaire — l'essentiel à connaître par cœur",
        kind: "formulaire",
        body: r`**Vecteur et égalité.**
- Un vecteur est caractérisé par une direction, un sens et une norme.
- $\overrightarrow{AB} = \vec{0} \iff A = B$ ; $\overrightarrow{BA} = -\overrightarrow{AB}$.
- $\overrightarrow{AB} = \overrightarrow{CD}$ équivaut à : même direction, même sens, même norme, c'est-à-dire $ABDC$ parallélogramme, c'est-à-dire $\overrightarrow{AC} = \overrightarrow{BD}$.

**Somme et relation de Chasles.**
- $\overrightarrow{AB} + \overrightarrow{BC} = \overrightarrow{AC}$ (même lettre à la jonction).
- $\vec{u} + \vec{v} = \vec{v} + \vec{u}$ ; $(\vec{u} + \vec{v}) + \vec{w} = \vec{u} + (\vec{v} + \vec{w})$ ; $\vec{u} + \vec{0} = \vec{u}$ ; $\vec{u} + (-\vec{u}) = \vec{0}$.
- $ABCD$ parallélogramme $\iff \overrightarrow{AB} = \overrightarrow{DC} \iff \overrightarrow{AD} = \overrightarrow{BC} \iff \overrightarrow{AB} + \overrightarrow{AD} = \overrightarrow{AC}$.
- $\overrightarrow{AB} - \overrightarrow{AC} = \overrightarrow{CB}$.

**Produit par un réel et colinéarité.**
- $\lambda\vec{u}$ : même direction que $\vec{u}$ ; même sens si $\lambda > 0$, sens contraire si $\lambda < 0$ ; $\|\lambda\vec{u}\| = |\lambda|\,\|\vec{u}\|$ ; $\lambda\vec{u} = \vec{0}$ si $\lambda = 0$ ou $\vec{u} = \vec{0}$.
- $(\lambda + \mu)\vec{u} = \lambda\vec{u} + \mu\vec{u}$ ; $\lambda(\mu\vec{u}) = (\lambda\mu)\vec{u}$ ; $\lambda(\vec{u} + \vec{v}) = \lambda\vec{u} + \lambda\vec{v}$.
- $\vec{u}$ et $\vec{v}$ colinéaires $\iff$ l'un est un multiple de l'autre ($\vec{v} = \lambda\vec{u}$ ou $\vec{u} = \lambda\vec{v}$). Le vecteur nul est colinéaire à tout vecteur.
- $A$, $B$, $C$ alignés ($A \ne B$) $\iff \overrightarrow{AB}$ et $\overrightarrow{AC}$ colinéaires.
- $(AB) \parallel (CD)$ $\iff \overrightarrow{AB}$ et $\overrightarrow{CD}$ colinéaires.
- Vecteur directeur d'une droite : tout vecteur non nul colinéaire à $\overrightarrow{AB}$ pour $A \ne B$ sur la droite.

**Coordonnées (repère quelconque).**
- $M(x\,;\,y) \iff \overrightarrow{OM} = x\vec{i} + y\vec{j}$ ; $\vec{u}(x\,;\,y) \iff \vec{u} = x\vec{i} + y\vec{j}$.
- $\overrightarrow{AB}(x_B - x_A\,;\,y_B - y_A)$ : extrémité moins origine.
- $\vec{u} + \vec{v}(x + x'\,;\,y + y')$ ; $\lambda\vec{u}(\lambda x\,;\,\lambda y)$ ; $\vec{u} - \vec{v}(x - x'\,;\,y - y')$.
- Deux vecteurs sont égaux $\iff$ ils ont les mêmes coordonnées.

**Norme et distance (repère orthonormé uniquement).**
- $\|\vec{u}\| = \sqrt{x^2 + y^2}$ ; $AB = \sqrt{(x_B - x_A)^2 + (y_B - y_A)^2}$.
- $\|\lambda\vec{u}\| = |\lambda|\,\|\vec{u}\|$ ; $\|\vec{u} + \vec{v}\| \le \|\vec{u}\| + \|\vec{v}\|$.
- $\|\vec{u} + \vec{v}\|^2 = \|\vec{u}\|^2 + \|\vec{v}\|^2 + 2(xx' + yy')$.
- En général $\|\vec{u} + \vec{v}\| \ne \|\vec{u}\| + \|\vec{v}\|$.

**Milieu.**
- $I$ milieu de $[AB] \iff \overrightarrow{AI} = \overrightarrow{IB} \iff \overrightarrow{IA} + \overrightarrow{IB} = \vec{0}$.
- $I\left(\frac{x_A + x_B}{2}\,;\,\frac{y_A + y_B}{2}\right)$.
- $ABCD$ parallélogramme $\iff A + C = B + D$ (milieux des diagonales confondus).

**Déterminant.**
- $\det(\vec{u},\vec{v}) = \begin{vmatrix} x & x' \\ y & y' \end{vmatrix} = xy' - yx'$.
- $\vec{u}$ et $\vec{v}$ colinéaires $\iff \det(\vec{u},\vec{v}) = 0$.
- $\det(\vec{v},\vec{u}) = -\det(\vec{u},\vec{v})$ ; $\det(\vec{u},\vec{u}) = 0$ ; $\det(\vec{u},\vec{v} + \vec{w}) = \det(\vec{u},\vec{v}) + \det(\vec{u},\vec{w})$ ; $\det(\lambda\vec{u},\vec{v}) = \lambda\det(\vec{u},\vec{v})$.
- $A$, $B$, $C$ alignés $\iff \det(\overrightarrow{AB},\overrightarrow{AC}) = 0$.
- $(AB) \parallel (CD) \iff \det(\overrightarrow{AB},\overrightarrow{CD}) = 0$.
- Droite passant par $A(a\,;\,b)$ et de vecteur directeur $\vec{u}(p\,;\,q)$ : $\det(\overrightarrow{AM},\vec{u}) = 0 \iff q(x - a) - p(y - b) = 0$.
- Réciproquement, $ax + by + c = 0$ avec $(a\,;\,b) \ne (0\,;\,0)$ est une droite de vecteur directeur $(-b\,;\,a)$.

**Approfondissement.**
- Translation de vecteur $\vec{u}$ : $M \mapsto M'$ avec $\overrightarrow{MM'} = \vec{u}$ ; elle conserve vecteurs, longueurs, milieux, alignements, parallélismes et aires.
- Barycentre de $(A\,;\,a)$ et $(B\,;\,b)$ avec $a + b \ne 0$ : $a\,\overrightarrow{GA} + b\,\overrightarrow{GB} = \vec{0}$ et $G\left(\frac{a x_A + b x_B}{a + b}\,;\,\frac{a y_A + b y_B}{a + b}\right)$.
- Droite des milieux : si $I$ est le milieu de $[AB]$ et $J$ celui de $[AC]$, alors $\overrightarrow{IJ} = \frac12\overrightarrow{BC}$.`,
      },
    ],
    methods: [
      {
        title: "Simplifier une somme de vecteurs avec la relation de Chasles",
        body: r`1. Réécrire les soustractions de vecteurs en additions de l'opposé : $-\overrightarrow{MB} = \overrightarrow{BM}$.
2. Regrouper les vecteurs de façon à faire apparaître des enchaînements de la forme $\overrightarrow{XY} + \overrightarrow{YZ}$, avec la même lettre à la jonction.
3. Remplacer chaque enchaînement par un seul vecteur grâce à la relation de Chasles.
4. Conclure en utilisant $\overrightarrow{XX} = \vec{0}$ ou l'égalité vectorielle obtenue.

**Exemple.** Simplifier $\overrightarrow{MA} - \overrightarrow{MB} + \overrightarrow{AB}$.
$$\overrightarrow{MA} - \overrightarrow{MB} + \overrightarrow{AB} = \overrightarrow{MA} + \overrightarrow{BM} + \overrightarrow{AB} = (\overrightarrow{BM} + \overrightarrow{MA}) + \overrightarrow{AB} = \overrightarrow{BA} + \overrightarrow{AB} = \overrightarrow{BB} = \vec{0}.$$
Donc $\overrightarrow{MA} - \overrightarrow{MB} + \overrightarrow{AB} = \vec{0}$ pour tous points $A$, $B$, $M$.`,
      },
      {
        title: "Calculer les coordonnées d'un vecteur et d'une combinaison linéaire",
        body: r`1. Pour $\overrightarrow{AB}$, appliquer « extrémité moins origine » : $\overrightarrow{AB}(x_B - x_A\,;\,y_B - y_A)$.
2. Pour une combinaison linéaire $\lambda\vec{u} + \mu\vec{v}$, multiplier chaque coordonnée de $\vec{u}$ par $\lambda$, chaque coordonnée de $\vec{v}$ par $\mu$.
3. Additionner les abscisses entre elles et les ordonnées entre elles.
4. Relire le résultat sous la forme d'un couple $(x\,;\,y)$, sans mélanger abscisse et ordonnée.

**Exemple.** $A(-1\,;\,3)$, $B(2\,;\,-1)$, $\vec{u}(1\,;\,2)$, $\vec{v}(-2\,;\,5)$.
$$\overrightarrow{AB}(2 - (-1)\,;\,-1 - 3) = (3\,;\,-4).$$
$$2\vec{u} - 3\vec{v} = (2\,;\,4) - (-6\,;\,15) = (2 + 6\,;\,4 - 15) = (8\,;\,-11).$$
Ainsi $\overrightarrow{AB} + 2\vec{u} - 3\vec{v} = (3 + 8\,;\,-4 - 11) = (11\,;\,-15)$.`,
      },
      {
        title: "Calculer une norme et une distance dans un repère orthonormé",
        body: r`1. Vérifier que le repère est orthonormé (sinon, la formule $\sqrt{x^2 + y^2}$ ne s'applique pas).
2. Pour une distance, calculer d'abord les coordonnées du vecteur $\overrightarrow{AB}$.
3. Appliquer $\|\vec{u}\| = \sqrt{x^2 + y^2}$ ou $AB = \sqrt{(x_B - x_A)^2 + (y_B - y_A)^2}$.
4. Simplifier la racine carrée si c'est possible, et garder éventuellement la valeur exacte.

**Exemple.** Dans un repère orthonormé, $A(1\,;\,2)$, $B(4\,;\,6)$ et $C(5\,;\,-1)$.
$\overrightarrow{AB}(3\,;\,4)$ donc $AB = \sqrt{3^2 + 4^2} = 5$. $\overrightarrow{AC}(4\,;\,-3)$ donc $AC = \sqrt{4^2 + (-3)^2} = 5$. $\overrightarrow{BC}(1\,;\,-7)$ donc $BC = \sqrt{1^2 + (-7)^2} = \sqrt{50} = 5\sqrt2$.
On a $AB = AC$ : le triangle est isocèle en $A$. De plus $AB^2 + AC^2 = 25 + 25 = 50 = BC^2$ : d'après la réciproque du théorème de Pythagore, $ABC$ est rectangle en $A$. C'est donc un triangle isocèle rectangle en $A$.`,
      },
      {
        title: "Déterminer le milieu ou un point vérifiant une égalité vectorielle",
        body: r`1. Traduire l'énoncé par une égalité vectorielle : $\overrightarrow{AI} = \overrightarrow{IB}$ pour un milieu, $\overrightarrow{AB} = \overrightarrow{DC}$ pour un parallélogramme $ABCD$, ou l'égalité donnée.
2. Traduire cette égalité vectorielle en deux égalités de coordonnées (une pour les abscisses, une pour les ordonnées).
3. Résoudre chaque équation séparément.
4. Donner les coordonnées du point trouvé et vérifier sur l'égalité vectorielle de départ.

**Exemple.** $A(1\,;\,-2)$, $B(4\,;\,1)$ et $C(6\,;\,0)$ sont trois sommets d'un parallélogramme $ABCD$. Pour trouver $D(x\,;\,y)$, on écrit $\overrightarrow{AB} = \overrightarrow{DC}$.
$$\overrightarrow{AB}(3\,;\,3), \qquad \overrightarrow{DC}(6 - x\,;\,0 - y).$$
Donc $6 - x = 3$ et $-y = 3$, d'où $x = 3$ et $y = -3$ : $D(3\,;\,-3)$. Vérification : $\overrightarrow{DC}(3\,;\,3) = \overrightarrow{AB}$, et le milieu de $[AC]$ est $(\frac72\,;\,-1)$, celui de $[BD]$ est $(\frac{4+3}{2}\,;\,\frac{1-3}{2}) = (\frac72\,;\,-1)$.`,
      },
      {
        title: "Montrer que trois points sont alignés avec le déterminant",
        body: r`1. Choisir un des points comme origine commune, par exemple $A$, et calculer les coordonnées de $\overrightarrow{AB}$ et de $\overrightarrow{AC}$.
2. Calculer le déterminant $\det(\overrightarrow{AB},\overrightarrow{AC}) = x y' - y x'$.
3. Si le déterminant est nul, les vecteurs sont colinéaires et les points sont alignés ; s'il est non nul, ils ne sont pas alignés.
4. Conclure par une phrase : « donc $A$, $B$ et $C$ sont alignés ».

**Exemple.** $A(-2\,;\,1)$, $B(1\,;\,3)$ et $C(7\,;\,7)$.
$$\overrightarrow{AB}(1 - (-2)\,;\,3 - 1) = (3\,;\,2), \qquad \overrightarrow{AC}(7 - (-2)\,;\,7 - 1) = (9\,;\,6).$$
$$\det(\overrightarrow{AB},\overrightarrow{AC}) = 3 \times 6 - 9 \times 2 = 18 - 18 = 0.$$
Les vecteurs $\overrightarrow{AB}$ et $\overrightarrow{AC}$ sont colinéaires (ici $\overrightarrow{AC} = 3\overrightarrow{AB}$), donc les points $A$, $B$ et $C$ sont alignés.`,
      },
      {
        title: "Montrer que deux droites sont parallèles ou écrire une équation de droite",
        body: r`1. Pour un parallélisme, calculer les coordonnées des deux vecteurs directeurs $\overrightarrow{AB}$ et $\overrightarrow{CD}$.
2. Calculer $\det(\overrightarrow{AB},\overrightarrow{CD})$. S'il est nul, les droites $(AB)$ et $(CD)$ sont parallèles ; sinon, elles sont sécantes.
3. Pour l'équation d'une droite, partir de $A(a\,;\,b)$, d'un vecteur directeur $\vec{u}(p\,;\,q)$ et d'un point courant $M(x\,;\,y)$.
4. Écrire $\det(\overrightarrow{AM},\vec{u}) = 0$, développer et vérifier que $A$ appartient à la droite et que $\vec{u}$ est bien directeur.

**Exemple.** $A(2\,;\,-1)$, $B(5\,;\,1)$, $C(-1\,;\,0)$ et $D(5\,;\,4)$.
$$\overrightarrow{AB}(3\,;\,2), \qquad \overrightarrow{CD}(6\,;\,4), \qquad \det(\overrightarrow{AB},\overrightarrow{CD}) = 3 \times 4 - 6 \times 2 = 0.$$
Les droites $(AB)$ et $(CD)$ sont parallèles (et $\overrightarrow{CD} = 2\overrightarrow{AB}$).
Équation de la droite passant par $A(2\,;\,-1)$ et de vecteur directeur $\vec{u}(3\,;\,2)$ : pour $M(x\,;\,y)$, $\overrightarrow{AM}(x - 2\,;\,y + 1)$, donc
$$\det(\overrightarrow{AM},\vec{u}) = 2(x - 2) - 3(y + 1) = 2x - 3y - 7 = 0.$$
Vérification : $2 \times 2 - 3 \times (-1) - 7 = 4 + 3 - 7 = 0$, et $2 \times 3 - 3 \times 2 = 0$.`,
      },
      {
        title: "Déterminer un paramètre pour obtenir une colinéarité",
        body: r`1. Calculer les coordonnées des deux vecteurs en fonction du paramètre (souvent noté $m$, $k$ ou $t$).
2. Écrire la condition de colinéarité : $\det(\vec{u},\vec{v}) = 0$.
3. Résoudre l'équation obtenue en l'inconnue paramètre (équation du premier degré ou produit nul).
4. Pour chaque valeur trouvée, vérifier éventuellement que les vecteurs sont bien colinéaires, puis formuler la conclusion.

**Exemple.** Déterminer les réels $k$ tels que $\vec{u}(k\,;\,3)$ et $\vec{v}(4\,;\,k + 1)$ soient colinéaires.
$$\det(\vec{u},\vec{v}) = k(k + 1) - 4 \times 3 = k^2 + k - 12.$$
On factorise : $(k + 4)(k - 3) = k^2 - 3k + 4k - 12 = k^2 + k - 12$. Donc
$$\det(\vec{u},\vec{v}) = 0 \iff (k + 4)(k - 3) = 0 \iff k = -4 \text{ ou } k = 3.$$
Vérification : pour $k = 3$, $\vec{u}(3\,;\,3)$ et $\vec{v}(4\,;\,4)$ sont colinéaires ; pour $k = -4$, $\vec{u}(-4\,;\,3)$ et $\vec{v}(4\,;\,-3) = -\vec{u}$ sont colinéaires. Conclusion : $k \in \{-4\,;\,3\}$.`,
      },
    ],
  },
};
