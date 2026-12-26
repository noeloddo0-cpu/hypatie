import type { CoursePack } from "./types";

const r = String.raw;

/**
 * Cours complet — Seconde, chapitre « Nombres réels, intervalles et valeur absolue ».
 * Niveau grands lycées (LLG / Henri-IV) : cours rigoureux, méthodes types,
 * approfondissements et formulaire. Rédaction originale.
 */
export const coursSeconde1b: Record<string, CoursePack> = {
  "2nde-reels": {
    objectives: [
      "Reconnaître et justifier la nature d'un nombre : entier, décimal, rationnel ou irrationnel",
      "Utiliser les règles de compatibilité de l'ordre avec l'addition, la multiplication et le passage à l'inverse",
      "Décrire un ensemble de réels par un intervalle et déterminer intersections et réunions d'intervalles",
      "Utiliser la valeur absolue comme valeur et comme distance entre deux réels",
      "Résoudre une équation ou une inéquation du type $|x-a| = r$, $|x-a| \\le r$ ou $|x-a| \\ge r$",
      "Calculer avec les racines carrées et simplifier $\\sqrt{a^2}$ en $|a|$ sans erreur de signe",
      "Encadrer, majorer ou minorer une expression à partir d'encadrements connus",
      "Rédiger une démonstration d'inégalité ou d'irrationalité en justifiant chaque étape",
    ],
    sections: [
      {
        title: "Introduction : pourquoi les réels sont le terrain de tout le lycée",
        body: r`Le programme de Seconde ne se contente pas d'élargir les ensembles de nombres : il installe les **outils de comparaison** qui serviront en analyse, en géométrie et en probabilités pendant les trois années du lycée. Savoir écrire qu'un réel appartient à $[-\sqrt2\,;\,3[$, qu'il est à distance au plus $0{,}1$ de $2$, ou que deux quantités sont dans un certain ordre, c'est déjà faire de l'analyse.

Les grands lycées (Louis-le-Grand, Henri-IV, Stanislas…) testent très tôt trois réflexes : **justifier** qu'un nombre n'est pas rationnel, **manipuler les inégalités sans les retourner par erreur**, et **traduire une condition de distance** par une valeur absolue puis par un intervalle. Les exercices de ce chapitre sont souvent rédigés comme de courts problèmes où chaque ligne doit être justifiée.

**Prérequis de collège** : opérations dans $\mathbb{D}$ et $\mathbb{Q}$, règles des signes, ordre sur une droite graduée, encadrements simples, racines carrées, développement et factorisation (identités remarquables).

**Ce que tu dois savoir faire à la fin du chapitre** : reconnaître la nature d'un nombre et le prouver, comparer deux réels, passer d'une condition de distance à un intervalle (et inversement), simplifier une expression avec valeur absolue ou racine carrée, et rédiger proprement une démonstration d'inégalité.`,
      },
      {
        title: "1. Les ensembles de nombres : emboîtement et irrationnels",
        body: r`On emboîte les ensembles usuels :
$$\mathbb{N} \subset \mathbb{Z} \subset \mathbb{D} \subset \mathbb{Q} \subset \mathbb{R}.$$
Ici $\mathbb{N}$ est l'ensemble des entiers naturels ($0,1,2,\dots$), $\mathbb{Z}$ celui des entiers relatifs, $\mathbb{D}$ celui des **nombres décimaux**, $\mathbb{Q}$ celui des **nombres rationnels** et $\mathbb{R}$ l'ensemble des réels.

**Définitions précises.**
- Un nombre est **décimal** s'il s'écrit $\frac{a}{10^n}$ avec $a \in \mathbb{Z}$ et $n \in \mathbb{N}$. Son écriture décimale est finie : $\frac34 = 0{,}75 \in \mathbb{D}$.
- Un nombre est **rationnel** s'il s'écrit $\frac{p}{q}$ avec $p \in \mathbb{Z}$ et $q \in \mathbb{N}^*$ : $\frac13 \in \mathbb{Q}$.
- Un nombre réel qui n'est pas rationnel est **irrationnel** : $\sqrt2$ et $\pi$ sont irrationnels.

**Pourquoi $\frac13$ n'est pas décimal.** Supposons $\frac13 = \frac{a}{10^n}$. Alors $3a = 10^n$. Or $3$ divise le membre de gauche, donc divise $10^n$ ; c'est impossible car $10^n = 2^n 5^n$ n'a pas de facteur $3$. Ainsi $\frac13 \in \mathbb{Q}$ mais $\frac13 \notin \mathbb{D}$ : l'inclusion $\mathbb{D} \subset \mathbb{Q}$ est stricte.

**Théorème (irrationalité de $\sqrt2$).** $\sqrt2 \notin \mathbb{Q}$.
*Démonstration.* Supposons par l'absurde que $\sqrt2 = \frac{p}{q}$ avec $p \in \mathbb{Z}$, $q \in \mathbb{N}^*$ et $p,q$ premiers entre eux. En élevant au carré : $p^2 = 2q^2$. Donc $p^2$ est pair. Or le carré d'un entier impair est impair : si $n = 2k+1$, alors $n^2 = 4k^2+4k+1$ est impair. Par contraposée, $p$ est pair : écrivons $p = 2p'$. Alors $4p'^2 = 2q^2$, soit $q^2 = 2p'^2$, donc $q$ est pair. Ainsi $p$ et $q$ sont tous deux pairs, contradiction avec le fait qu'ils sont premiers entre eux. On conclut que $\sqrt2 \notin \mathbb{Q}$.

> **Remarque.** L'irrationalité de $\pi$ est admise au lycée ; celle de $\sqrt2$ et plus généralement de $\sqrt n$ pour $n$ entier non carré parfait se démontre par la même méthode. Un nombre rationnel a un développement décimal périodique après un certain rang, un irrationnel un développement décimal illimité non périodique.`,
      },
      {
        title: "2. Ordre des réels et compatibilité avec les opérations",
        body: r`L'ordre de $\mathbb{R}$ est total : pour tous réels $x,y$, on a $x \le y$ ou $y \le x$. La droite réelle orientée le représente, $x \le y$ signifiant que $x$ est à gauche de $y$. L'ordre est compatible avec l'addition et la multiplication selon les règles suivantes.

**Propriétés (addition, multiplication).** Soient $a,b,c,d \in \mathbb{R}$.
- Si $a \le b$, alors $a+c \le b+c$ (et $a+c = b+c$ si et seulement si $a = b$).
- Si $a \le b$ et $c \le d$, alors $a+c \le b+d$.
- Si $a \le b$ et $c \ge 0$, alors $ac \le bc$ ; la multiplication par $0$ donne $ac = bc$.
- Si $a \le b$ et $c < 0$, alors $ac \ge bc$ : **multiplier par un nombre strictement négatif renverse l'ordre**.

*Démonstration.* Pour $a \le b$ et $c \ge 0$ : $bc - ac = (b-a)c$. Or $b-a \ge 0$ et $c \ge 0$, donc leur produit est positif ou nul ; ainsi $ac \le bc$. Si $c \le 0$, alors $bc-ac = (b-a)c \le 0$, d'où $ac \ge bc$ (et l'inégalité est stricte si $a < b$ et $c < 0$). L'addition se traite en écrivant $(b+d)-(a+c) = (b-a)+(d-c) \ge 0$.

**Soustraction et opposition.** On ne « soustrait pas des inégalités de même sens » : si $a \le b$ et $c \le d$, alors $a-d \le b-c$. Par exemple $3 \le 5$ et $1 \le 4$, mais $3-1 = 2 \le 1$ est faux : la bonne inégalité est $3-4 \le 5-1$, soit $-1 \le 4$.

**Passage à l'inverse.** Si $0 < a \le b$, alors $\frac1b \le \frac1a$ (l'inverse est strictement décroissant sur $]0\,;\,+\infty[$). Preuve : $\frac1a - \frac1b = \frac{b-a}{ab} \ge 0$ car $b-a \ge 0$ et $ab > 0$.

**Carré et signe.** On ne peut pas élever au carré une inégalité sans précaution : $-2 \le 1$ mais $(-2)^2 = 4 > 1$. En revanche, pour tous réels $x,y$ :
$$x^2 \le y^2 \iff |x| \le |y|.$$
En particulier, si $0 \le x \le y$, alors $x^2 \le y^2$ (le carré est croissant sur $[0\,;\,+\infty[$) ; si $x \le y \le 0$, alors $x^2 \ge y^2$ (le carré est décroissant sur $]-\infty\,;\,0]$). Enfin $x^2 \ge 0$ pour tout réel $x$, avec égalité si et seulement si $x = 0$.

**Comparer par la différence.** Pour comparer $A$ et $B$, on étudie le signe de $A-B$ : $A \le B$ équivaut à $A-B \le 0$. C'est la méthode générale de comparaison, plus sûre que l'usage d'exemples numériques.`,
      },
      {
        title: "3. Intervalles de R : décrire, croiser, réunir",
        body: r`Soient $a,b \in \mathbb{R}$ avec $a \le b$. Les **intervalles bornés** de $\mathbb{R}$ sont :
- $[a\,;\,b] = \{x \in \mathbb{R} \mid a \le x \le b\}$ (fermé) ;
- $]a\,;\,b[ = \{x \in \mathbb{R} \mid a < x < b\}$ (ouvert) ;
- $[a\,;\,b[ = \{x \in \mathbb{R} \mid a \le x < b\}$ et $]a\,;\,b] = \{x \in \mathbb{R} \mid a < x \le b\}$ (semi-ouverts).

Les **intervalles non bornés** sont les demi-droites $[a\,;\,+\infty[$, $]a\,;\,+\infty[$, $]-\infty\,;\,a]$ et $]-\infty\,;\,a[$. On utilise aussi $\mathbb{R} = ]-\infty\,;\,+\infty[$ et l'ensemble vide $\varnothing$. Un crochet tourné vers l'extérieur ou vers l'infini exclut la borne ; un crochet tourné vers l'intérieur l'inclut. Attention : $+\infty$ et $-\infty$ ne sont jamais des réels, donc jamais inclus.

**Cas limites.** Si $a = b$, alors $[a\,;\,a] = \{a\}$, tandis que $]a\,;\,a[ = [a\,;\,a[ = ]a\,;\,a] = \varnothing$. De façon générale, si $a > b$, on convient que $[a\,;\,b] = ]a\,;\,b[ = \varnothing$. Ne pas confondre $\varnothing$ et $\{0\}$ : $0 \in \{0\}$ mais $0 \notin \varnothing$.

**Intersection et réunion.** Pour deux intervalles $I$ et $J$ :
$$I \cap J = \{x \in \mathbb{R} \mid x \in I \text{ et } x \in J\}, \qquad I \cup J = \{x \in \mathbb{R} \mid x \in I \text{ ou } x \in J\}.$$
Une borne appartient à l'intersection si et seulement si elle appartient aux **deux** intervalles. Pour la réunion, une borne est incluse dès qu'elle l'est dans l'un des deux.

**Exemples.** $[-2\,;\,3] \cap ]1\,;\,5] = ]1\,;\,3]$ ; $[-2\,;\,3] \cup ]1\,;\,5] = [-2\,;\,5]$ ; $[-3\,;\,1[ \cap [1\,;\,4] = \varnothing$ ; $[0\,;\,2] \cup [3\,;\,5]$ n'est pas un intervalle.

**Caractérisation.** Un ensemble $I$ de réels est un intervalle si et seulement si, dès qu'il contient deux réels $x$ et $y$, il contient tout réel compris entre eux. C'est cette propriété « sans trou » qui distingue un intervalle d'une réunion quelconque. Pour décrire l'ensemble des solutions d'une inéquation, on conclut toujours par une écriture en intervalles (ou une réunion d'intervalles).`,
      },
      {
        title: "4. Valeur absolue : définition, propriétés et distance",
        body: r`Pour tout réel $x$, la **valeur absolue** de $x$ est le nombre
$$|x| = \begin{cases} x & \text{si } x \ge 0, \\ -x & \text{si } x < 0. \end{cases}$$
Ainsi $|x|$ est toujours positif ou nul, et $|x| = \operatorname{dist}(x\,;\,0)$ sur la droite réelle. On a $|4| = 4$, $|-3| = 3$, $|0| = 0$ et $|1-\sqrt2| = \sqrt2 - 1$ car $1-\sqrt2 < 0$.

**Propriétés fondamentales.** Pour tous $x,y \in \mathbb{R}$ :
- $|x| \ge 0$, et $|x| = 0 \iff x = 0$ ; $|-x| = |x|$ ;
- $|xy| = |x|\,|y|$ et, si $y \ne 0$, $\left|\frac{x}{y}\right| = \frac{|x|}{|y|}$ ;
- $|x|^2 = x^2$ et $\sqrt{x^2} = |x|$ ;
- pour $r \ge 0$ : $|x| \le r \iff -r \le x \le r$ ; $|x| \ge r \iff x \le -r$ ou $x \ge r$.

*Démonstration de $|xy| = |x|\,|y|$.* Les deux membres sont positifs ou nuls et ont le même carré : $(|xy|)^2 = (xy)^2 = x^2y^2 = |x|^2|y|^2 = (|x||y|)^2$. Deux réels positifs de même carré sont égaux, d'où l'égalité. Pour $|x| \le r$ avec $r \ge 0$ : si $x \ge 0$, $|x| \le r$ devient $x \le r$, ce qui équivaut à $-r \le x \le r$ ; si $x < 0$, $|x| \le r$ devient $-x \le r$, soit $x \ge -r$, et l'autre inégalité $x \le r$ est automatique car $x < 0 \le r$. 

**Inégalité triangulaire.** Pour tous réels $x,y$ :
$$|x+y| \le |x| + |y|.$$
*Démonstration.* D'une part $(|x+y|)^2 = (x+y)^2 = x^2 + 2xy + y^2$. D'autre part $xy \le |xy| = |x||y|$, donc
$$(|x+y|)^2 \le x^2 + 2|x||y| + y^2 = (|x|+|y|)^2.$$
Les deux membres comparés étant positifs ou nuls, on en déduit $|x+y| \le |x|+|y|$. L'égalité a lieu si et seulement si $xy \ge 0$, c'est-à-dire si $x$ et $y$ ont le même signe (ou l'un est nul). On retient aussi $|x-y| \le |x|+|y|$ et, par différence, $||x|-|y|| \le |x-y|$.

**Distance.** Pour $a,b \in \mathbb{R}$, la **distance entre $a$ et $b$** est
$$d(a\,;\,b) = |b-a|.$$
Elle est symétrique : $|b-a| = |a-b|$ ; elle est nulle si et seulement si $a = b$ ; elle vérifie l'inégalité triangulaire $d(a\,;\,c) \le d(a\,;\,b) + d(b\,;\,c)$. Dire que $x$ est à distance au plus $r$ de $a$ s'écrit $|x-a| \le r$.`,
      },
      {
        title: "5. Équations et inéquations avec valeur absolue",
        body: r`La lecture en termes de distance donne toutes les solutions sans discussion compliquée. Soit $a \in \mathbb{R}$ et $r \in \mathbb{R}$.

**Équation $|x-a| = r$.**
- Si $r > 0$ : $|x-a| = r \iff x = a-r$ ou $x = a+r$. L'ensemble des solutions est $\{a-r\,;\,a+r\}$.
- Si $r = 0$ : $|x-a| = 0 \iff x = a$, donc $S = \{a\}$.
- Si $r < 0$ : aucune solution, $S = \varnothing$, car une valeur absolue est positive ou nulle.

*Preuve pour $r > 0$.* $|x-a| = r$ signifie que la distance de $x$ à $a$ vaut $r$ : les solutions sont les deux points situés à distance $r$ de part et d'autre de $a$. Algébriquement, $x-a = r$ ou $x-a = -r$.

**Inéquation $|x-a| \le r$.** Pour $r \ge 0$ :
$$|x-a| \le r \iff a-r \le x \le a+r \iff x \in [a-r\,;\,a+r].$$
Si $r < 0$, l'ensemble des solutions est $\varnothing$. De même, $|x-a| < r$ (avec $r > 0$) équivaut à $x \in ]a-r\,;\,a+r[$.

**Inéquation $|x-a| \ge r$.** Pour $r > 0$ :
$$|x-a| \ge r \iff x \le a-r \text{ ou } x \ge a+r \iff x \in ]-\infty\,;\,a-r] \cup [a+r\,;\,+\infty[.$$
Avec une inégalité stricte : $|x-a| > r$ donne $]-\infty\,;\,a-r[ \cup ]a+r\,;\,+\infty[$. Si $r = 0$, $|x-a| \ge 0$ est vrai pour tout réel ; si $r < 0$, l'ensemble des solutions est $\mathbb{R}$.

**Exemples résolus.** 
- $|x-1| = 3 \iff x = 1-3 = -2$ ou $x = 1+3 = 4$, donc $S = \{-2\,;\,4\}$.
- $|x+2| < 3$ : le centre est $-2$ car $x+2 = x-(-2)$ ; donc $-3 < x+2 < 3$, soit $-5 < x < 1$ et $S = ]-5\,;\,1[$.
- $|2x-1| \le 5 \iff -5 \le 2x-1 \le 5 \iff -4 \le 2x \le 6 \iff -2 \le x \le 3$, donc $S = [-2\,;\,3]$.
- $|x-3| \ge 2 \iff x \le 1$ ou $x \ge 5$, donc $S = ]-\infty\,;\,1] \cup [5\,;\,+\infty[$.

> **Piège classique.** Le centre est le réel qui annule l'expression entre les barres : $|x+2| = |x-(-2)|$ est centré en $-2$, et non en $2$. De même $|3-x| = |x-3|$ est centré en $3$.`,
      },
      {
        title: "6. Racines carrées : calculer sans piège",
        body: r`Pour tout réel $a \ge 0$, la **racine carrée** de $a$ est l'unique réel $x \ge 0$ tel que $x^2 = a$. On le note $\sqrt a$. Ainsi $\sqrt a$ n'a de sens que pour $a \ge 0$, et $\sqrt a \ge 0$ toujours. L'existence de $\sqrt a$ pour tout $a \ge 0$ est admise (elle repose sur la complétude de $\mathbb{R}$).

**Propriétés.** Pour $a,b \ge 0$ et $b > 0$ :
- $(\sqrt a)^2 = a$ et $\sqrt{a^2} = |a|$ pour tout réel $a$ ;
- $\sqrt{ab} = \sqrt a\,\sqrt b$ ; $\sqrt{\frac ab} = \frac{\sqrt a}{\sqrt b}$ ;
- pour $a,b \ge 0$ : $a \le b \iff \sqrt a \le \sqrt b$ (la fonction racine carrée est croissante sur $[0\,;\,+\infty[$).

*Démonstration de $\sqrt{ab} = \sqrt a\sqrt b$.* Les deux membres sont positifs ou nuls, et $(\sqrt a\sqrt b)^2 = (\sqrt a)^2(\sqrt b)^2 = ab = (\sqrt{ab})^2$. Deux réels positifs de même carré sont égaux. Pour $\sqrt{a^2} = |a|$ : $|a| \ge 0$ et $|a|^2 = a^2$, donc $|a|$ est l'unique réel positif dont le carré vaut $a^2$. Pour la croissance : si $0 \le a \le b$, alors $\sqrt b - \sqrt a \ge 0$ ; sinon $\sqrt a > \sqrt b \ge 0$ donnerait, en élevant au carré, $a > b$, contradiction.

**Ce qui est faux.** En général $\sqrt{a+b} \ne \sqrt a + \sqrt b$ : pour $a = b = 1$, $\sqrt2 \ne 2$. De même $\sqrt{a-b} \ne \sqrt a - \sqrt b$, et $\sqrt a + \sqrt b$ ne se simplifie pas. Enfin écrire $\sqrt{ab} = \sqrt a\sqrt b$ exige $a \ge 0$ et $b \ge 0$ ; avec $a = b = -1$, $\sqrt{(-1)(-1)} = 1$ tandis que $\sqrt{-1}$ n'existe pas dans $\mathbb{R}$.

**Simplifications et rationalisation.** On extrait les carrés parfaits : $\sqrt{50} = \sqrt{25 \times 2} = 5\sqrt2$, $\sqrt{18} = 3\sqrt2$, donc $\sqrt{50} + \sqrt{18} = 8\sqrt2$. Pour rendre un dénominateur rationnel : $\frac{1}{\sqrt2} = \frac{\sqrt2}{2}$ et
$$\frac{1}{\sqrt3 - \sqrt2} = \frac{\sqrt3 + \sqrt2}{(\sqrt3)^2 - (\sqrt2)^2} = \sqrt3 + \sqrt2,$$
en multipliant par l'expression conjuguée $\sqrt3 + \sqrt2$.

**Exemple clé.** Simplifier $\sqrt{(3-\sqrt5)^2}$. D'après $\sqrt{a^2} = |a|$, c'est $|3-\sqrt5|$. Comme $3 = \sqrt9 > \sqrt5$, on a $3-\sqrt5 > 0$, donc $\sqrt{(3-\sqrt5)^2} = 3-\sqrt5$. En revanche $\sqrt{(1-\sqrt2)^2} = |1-\sqrt2| = \sqrt2 - 1$, car $1 < \sqrt2$.

**Comparer avec des racines.** Pour comparer deux nombres positifs, on peut comparer leurs carrés. Par exemple $\sqrt2 + \sqrt3$ et $\sqrt{10}$ : $(\sqrt2+\sqrt3)^2 = 5 + 2\sqrt6$ et $2\sqrt6 = \sqrt{24} < \sqrt{25} = 5$, donc $5 + 2\sqrt6 < 10 = (\sqrt{10})^2$, d'où $\sqrt2 + \sqrt3 < \sqrt{10}$.`,
      },
      {
        title: "7. Encadrements, majorations et signes",
        body: r`**Encadrement.** Encadrer un réel $x$ consiste à écrire $a \le x \le b$ ; cela signifie $x \in [a\,;\,b]$. Une **majoration** est un encadrement par le haut ($x \le M$), une **minoration** par le bas ($x \ge m$). Pour démontrer $A \le B$, on revient souvent à $B - A \ge 0$.

**Encadrer une somme.** Si $a \le x \le b$ et $c \le y \le d$, alors
$$a+c \le x+y \le b+d.$$
Cela résulte de l'addition des inégalités de même sens, propriété valable sans condition de signe.

**Encadrer un produit.** Si $a \le x \le b$ et $c \le y \le d$, on ne peut pas en général multiplier terme à terme : $-2 \le 1$ et $-1 \le 1$, mais $(-2) \times (-1) = 2 > 1 \times 1$. On procède par **disjonction de cas sur les signes** ou, ce qui revient au même, on retient que $xy$ est compris entre le plus petit et le plus grand des quatre produits $ac$, $ad$, $bc$, $bd$. En particulier, si $0 \le a \le x \le b$ et $0 \le c \le y \le d$, alors $ac \le xy \le bd$ (tous les membres sont positifs).

**Encadrer un carré ou une racine.** Si $0 \le a \le x \le b$, alors $a^2 \le x^2 \le b^2$ et $\sqrt a \le \sqrt x \le \sqrt b$. Si $a \le x \le b \le 0$, le carré renverse l'ordre : $b^2 \le x^2 \le a^2$. Plus généralement, $x^2 \le M^2$ équivaut à $|x| \le M$ pour $M \ge 0$, soit $-M \le x \le M$.

**Encadrer un inverse ou un quotient.** Si $0 < a \le x \le b$, alors $\frac1b \le \frac1x \le \frac1a$. Si $a \le x \le b < 0$, l'inverse est encore décroissant sur $]-\infty\,;\,0[$ : $\frac1b \le \frac1x \le \frac1a$ (attention à l'ordre des bornes négatives : $a < b < 0$ et $1/b < 1/a < 0$).

**Exemples.** 
- $1{,}4 < \sqrt2 < 1{,}5$ et $1{,}7 < \sqrt3 < 1{,}8$ donnent, en multipliant des inégalités entre nombres positifs, $2{,}38 < \sqrt6 < 2{,}7$ (car $\sqrt2\sqrt3 = \sqrt6$). 
- $1{,}4 < \sqrt2 < 1{,}5$ donne $\frac{1}{1{,}5} < \frac{1}{\sqrt2} < \frac{1}{1{,}4}$, soit $\frac23 < \frac{\sqrt2}{2} < \frac57$.
- Si $|x-2| \le 0{,}1$, alors $|x+2| = |(x-2)+4| \le |x-2| + 4 \le 4{,}1$, donc $|x^2-4| = |x-2|\,|x+2| \le 0{,}1 \times 4{,}1 = 0{,}41$.

> **Ordre de grandeur.** Un encadrement à $10^{-2}$ près suffit souvent à comparer ou à valider un calcul, mais il ne remplace jamais une valeur exacte ni une démonstration.`,
      },
      {
        title: "Erreurs fréquentes et pièges",
        body: r`- **Multiplier une inégalité par un nombre négatif sans changer le sens.** $2 \le 5$, mais en multipliant par $-3$ on obtient $-6 \ge -15$, et non $-6 \le -15$.
- **Élever au carré sans condition de signe.** $-3 \le 2$ n'implique pas $9 \le 4$. Le carré ne conserve l'ordre que sur $[0\,;\,+\infty[$ (ou se renverse sur $]-\infty\,;\,0]$).
- **Écrire $\sqrt{a^2} = a$.** C'est faux si $a < 0$ : $\sqrt{(-3)^2} = \sqrt9 = 3 = |-3|$. La formule correcte est $\sqrt{a^2} = |a|$.
- **Découper une racine sur une somme.** $\sqrt{a+b} \ne \sqrt a + \sqrt b$ en général ($\sqrt{9+16} = 5$, alors que $\sqrt9 + \sqrt{16} = 7$). On ne « distribue » pas la racine sur une somme.
- **Utiliser $\sqrt{ab} = \sqrt a\sqrt b$ avec des nombres négatifs.** Les deux racines n'existent pas dans $\mathbb{R}$ ; la règle exige $a \ge 0$ et $b \ge 0$.
- **Se tromper de centre dans $|x+2|$.** $|x+2| = |x-(-2)|$ est centré en $-2$. Ainsi $|x+2| < 3$ donne $]-5\,;\,1[$ et non $]-1\,;\,5[$.
- **Oublier la seconde solution d'une équation.** $|x-1| = 3$ a deux solutions, $-2$ et $4$ ; $x^2 = 9$ a deux solutions, $-3$ et $3$.
- **Confondre $\le$ et $<$ aux bornes.** $|x-1| \le 3$ donne $[-2\,;\,4]$ (bornes incluses), $|x-1| < 3$ donne $]-2\,;\,4[$.
- **Croire que $|x| \le r$ a des solutions pour tout $r$.** Si $r < 0$, il n'y a aucune solution ; $|x-a| \ge r$ avec $r < 0$ donne $\mathbb{R}$.
- **Confondre intersection et réunion.** $[-2\,;\,3] \cap ]1\,;\,5] = ]1\,;\,3]$ alors que $[-2\,;\,3] \cup ]1\,;\,5] = [-2\,;\,3] \cup ]3\,;\,5] = [-2\,;\,5]$ ; pour $[-3\,;\,1[ \cap [1\,;\,4]$, l'intersection est vide car $1$ est exclu du premier intervalle.
- **Confondre $\varnothing$ et $\{0\}$.** L'équation $|x| = -1$ n'a pas de solution ($S = \varnothing$), tandis que $|x| = 0$ a pour solution $S = \{0\}$.
- **Simplifier une fraction par une inconnue sans condition.** On ne divise pas une inégalité par $x$ sans savoir si $x > 0$ ou $x < 0$ : le sens dépend du signe.

> **Réflexe.** Avant de conclure sur une inéquation, teste une valeur de chaque intervalle trouvé et une borne : cela détecte presque toutes les erreurs de sens ou de crochet.`,
      },
      {
        title: "Approfondissement — niveau grands lycées (LLG / Henry-IV)",
        kind: "approfondissement",
        body: r`Les compléments suivants dépassent le programme strict de Seconde mais sont classiques dans les devoirs des grands lycées et préparent la Première et la Terminale. Ils sont signalés comme **hors programme strict** et rigoureusement démontrés.

**A. Inégalités emblématiques par le carré.** Pour tous réels $a,b$ : $(a-b)^2 \ge 0$, donc
$$a^2 + b^2 - 2ab \ge 0, \qquad a^2 + b^2 \ge 2ab.$$
Pour $x > 0$, en appliquant à $a = x$ et $b = \frac1x$ : $x^2 + \frac1{x^2} \ge 2$, et aussi $\left(\sqrt x - \frac1{\sqrt x}\right)^2 \ge 0$ donne $x + \frac1x \ge 2$, avec égalité si et seulement si $x = 1$. 

**B. Inégalité arithmético-géométrique (AM-GM) pour deux nombres positifs.** Pour $a,b \ge 0$ :
$$\frac{a+b}{2} \ge \sqrt{ab},$$
avec égalité si et seulement si $a = b$. *Démonstration.* $\sqrt a$ et $\sqrt b$ sont bien définis et $(\sqrt a - \sqrt b)^2 \ge 0$ donne $a + b - 2\sqrt a\sqrt b \ge 0$, soit $a+b \ge 2\sqrt{ab}$ car $\sqrt a\sqrt b = \sqrt{ab}$ (propriété établie pour $a,b \ge 0$). L'égalité $(a-b)^2 = 0$ équivaut à $a = b$. Exemple : pour $x > 0$, $x + \frac1x \ge 2\sqrt{x \cdot \frac1x} = 2$.

**C. Formules de max et min.** Pour tous réels $x,y$ :
$$\max(x\,;\,y) = \frac{x+y+|x-y|}{2}, \qquad \min(x\,;\,y) = \frac{x+y-|x-y|}{2}.$$
*Preuve.* Si $x \ge y$, alors $|x-y| = x-y$ ; le premier membre vaut $\frac{x+y+x-y}{2} = x$ et le second $\frac{x+y-x+y}{2} = y$. Si $x < y$, on obtient respectivement $y$ et $x$. D'où les formules.

**D. Densité de $\mathbb{Q}$ dans $\mathbb{R}$ (admis pour l'existence de la partie entière).** Entre deux réels distincts $a < b$, il existe un rationnel. *Esquisse rigoureuse.* Choisissons un entier $n \ge 0$ tel que $10^n(b-a) > 1$ (c'est possible car la suite $10^n$ tend vers $+\infty$). Posons $p = \lfloor 10^n a \rfloor + 1$, où $\lfloor t \rfloor$ désigne le plus grand entier inférieur ou égal à $t$. Alors $p > 10^n a$, et comme $\lfloor 10^n a \rfloor \le 10^n a$, on a $p \le 10^n a + 1 < 10^n b$. On en déduit $a < \frac{p}{10^n} < b$. Plus généralement, on peut montrer de même qu'entre deux réels il existe un irrationnel, par exemple en utilisant $\frac{q}{10^n} + \frac{\sqrt2}{10^n}$ pour un choix convenable de $q$ et $n$.

**E. Majorer un produit de deux écarts.** Si $|x-2| \le 0{,}1$, alors $|x+2| = |(x-2)+4| \le |x-2|+4 \le 4{,}1$ par l'inégalité triangulaire, donc $|x^2-4| = |x-2||x+2| \le 0{,}41$. Ce raisonnement « je borne un facteur, puis l'autre » est la base des démonstrations de continuité en Première et Terminale.

**F. Prolongement vers la Terminale : valeur absolue et convergence.** Dans le chapitre sur les suites, on écrira que $(u_n)$ tend vers $\ell$ si pour tout $\varepsilon > 0$, il existe $N$ tel que $|u_n - \ell| \le \varepsilon$ pour $n \ge N$. L'inégalité $|u_n-\ell| \le \varepsilon$ se lit exactement comme ici : $u_n \in [\ell-\varepsilon\,;\,\ell+\varepsilon]$. Le vocabulaire des intervalles et de la valeur absolue est donc le langage de l'analyse. Pour la fonction racine carrée, la croissance établie sur $[0\,;\,+\infty[$ s'écrit, pour $0 \le x \le y$ : $\sqrt x \le \sqrt y$, ce qui assure que la fonction racine carrée transforme les encadrements de réels positifs en encadrements de leurs racines.

**G. Contre-exemples à connaître.** L'inégalité $|x+y| \le |x|+|y|$ est stricte lorsque $x$ et $y$ sont de signes contraires non nuls ; l'égalité n'est donc pas générale. De même, $(a+b)^2 = a^2+b^2$ est faux dès que $ab \ne 0$ : il manque $2ab$.`,
      },
      {
        title: "Formulaire — l'essentiel à connaître par cœur",
        kind: "formulaire",
        body: r`**Ensembles de nombres.**
- $\mathbb{N} \subset \mathbb{Z} \subset \mathbb{D} \subset \mathbb{Q} \subset \mathbb{R}$ ; inclusions strictes.
- Décimal : $\frac{a}{10^n}$ ; rationnel : $\frac pq$ avec $p \in \mathbb{Z}$, $q \in \mathbb{N}^*$.
- $\sqrt2 \notin \mathbb{Q}$ (démonstration par l'absurde et parité).
- $\frac13 \in \mathbb{Q}$ mais $\frac13 \notin \mathbb{D}$.

**Règles d'ordre.**
- $a \le b \Rightarrow a+c \le b+c$ ; $a \le b$ et $c \le d \Rightarrow a+c \le b+d$.
- $a \le b$ et $c > 0 \Rightarrow ac \le bc$ ; $c < 0 \Rightarrow ac \ge bc$.
- $0 < a \le b \Rightarrow \frac1b \le \frac1a$.
- $x^2 \le y^2 \iff |x| \le |y|$ ; $0 \le x \le y \Rightarrow x^2 \le y^2$.
- Comparer $A$ et $B$ : étudier le signe de $A-B$.

**Intervalles.**
- $[a\,;\,b] = \{x \mid a \le x \le b\}$ ; $]a\,;\,b[ = \{x \mid a < x < b\}$.
- $[a\,;\,+\infty[ = \{x \mid x \ge a\}$ ; $]a\,;\,+\infty[ = \{x \mid x > a\}$.
- $[a\,;\,a] = \{a\}$ ; $]a\,;\,a[ = \varnothing$ ; $\mathbb{R} = ]-\infty\,;\,+\infty[$.
- $I \cap J$ : dans les deux ; $I \cup J$ : dans l'un au moins ; borne incluse dans l'intersection seulement si incluse dans les deux.

**Valeur absolue et distance.**
- $|x| = x$ si $x \ge 0$, $|x| = -x$ si $x < 0$ ; $|x| \ge 0$.
- $|xy| = |x||y|$ ; $\left|\frac xy\right| = \frac{|x|}{|y|}$ ; $|x|^2 = x^2$ ; $\sqrt{x^2} = |x|$.
- $|x| \le r \iff -r \le x \le r$ ($r \ge 0$) ; $|x| \ge r \iff x \le -r$ ou $x \ge r$.
- $|x+y| \le |x|+|y|$ (égalité si $xy \ge 0$) ; $d(a\,;\,b) = |b-a|$.

**Équations et inéquations.**
- $|x-a| = r$ : $r > 0 \Rightarrow S = \{a-r\,;\,a+r\}$ ; $r = 0 \Rightarrow S = \{a\}$ ; $r < 0 \Rightarrow S = \varnothing$.
- $|x-a| \le r$ ($r \ge 0$) $\iff x \in [a-r\,;\,a+r]$ ; si $r < 0$, $S = \varnothing$.
- $|x-a| \ge r$ ($r > 0$) $\iff x \in ]-\infty\,;\,a-r] \cup [a+r\,;\,+\infty[$.
- $|x-a| < r$ ($r > 0$) $\iff x \in ]a-r\,;\,a+r[$.

**Racines carrées.**
- Pour $a \ge 0$, $\sqrt a \ge 0$ et $(\sqrt a)^2 = a$.
- Pour $a \ge 0$, $b \ge 0$ : $\sqrt{ab} = \sqrt a\sqrt b$ ; pour $b > 0$ : $\sqrt{\frac ab} = \frac{\sqrt a}{\sqrt b}$.
- $\sqrt{a^2} = |a|$ ; $a \le b$ ($a,b \ge 0$) $\iff \sqrt a \le \sqrt b$.
- $\sqrt{a+b} \ne \sqrt a + \sqrt b$ en général ; $\frac{1}{\sqrt a} = \frac{\sqrt a}{a}$ ($a > 0$).

**Encadrements.**
- $a \le x \le b$ et $c \le y \le d \Rightarrow a+c \le x+y \le b+d$.
- $0 \le a \le x \le b$ et $0 \le c \le y \le d \Rightarrow ac \le xy \le bd$.
- $0 < a \le x \le b \Rightarrow \frac1b \le \frac1x \le \frac1a$.
- $x^2 \le M^2$ ($M \ge 0$) $\iff |x| \le M \iff -M \le x \le M$.
- $|x-a| \le r \Rightarrow |x+a| = |(x-a)+2a| \le |x-a| + 2|a| \le r + 2|a|$.

**Inégalités à connaître (approfondissement).**
- $a^2+b^2 \ge 2ab$ ; $\frac{a+b}{2} \ge \sqrt{ab}$ pour $a,b \ge 0$ ; $x + \frac1x \ge 2$ pour $x > 0$.
- $\max(x\,;\,y) = \frac{x+y+|x-y|}{2}$ ; $\min(x\,;\,y) = \frac{x+y-|x-y|}{2}$.`,
      },
    ],
    methods: [
      {
        title: "Justifier qu'un nombre est irrationnel",
        body: r`1. Supposer par l'absurde que le nombre s'écrit $\frac pq$ avec $p \in \mathbb{Z}$, $q \in \mathbb{N}^*$ et $p,q$ premiers entre eux.
2. Élever au carré pour obtenir une égalité du type $p^2 = nq^2$ (ou $q^2 = np^2$).
3. Utiliser la parité ou la divisibilité par un entier premier : si $n$ premier divise $p^2$, alors $n$ divise $p$.
4. Écrire $p = np'$, simplifier et montrer que $q$ est aussi divisible par $n$. Conclure à la contradiction.

**Exemple.** Montrer que $\sqrt3$ est irrationnel. Supposons $\sqrt3 = \frac pq$ avec $p,q$ premiers entre eux. Alors $p^2 = 3q^2$, donc $3$ divise $p^2$. Comme $3$ est premier, $3$ divise $p$ : écrivons $p = 3p'$. Alors $9p'^2 = 3q^2$, d'où $q^2 = 3p'^2$ et $3$ divise $q$. Ainsi $3$ divise $p$ et $q$, contradiction. Donc $\sqrt3 \notin \mathbb{Q}$.`,
      },
      {
        title: "Comparer deux réels",
        body: r`1. Écarter la soustraction directe si les expressions sont compliquées : étudier le signe de la différence $A-B$.
2. Factoriser ou mettre au même dénominateur, puis dresser le signe de chaque facteur.
3. Si $A$ et $B$ sont positifs, on peut aussi comparer $A^2$ et $B^2$.
4. Conclure par $A < B$, $A = B$ ou $A > B$, avec une justification sur le signe.

**Exemple.** Comparer $\sqrt2 + \sqrt3$ et $\sqrt{10}$. Les deux nombres sont positifs. Calculons le carré du premier : $(\sqrt2 + \sqrt3)^2 = 2 + 3 + 2\sqrt6 = 5 + 2\sqrt6$. Or $2\sqrt6 = \sqrt{24} < \sqrt{25} = 5$, donc $5 + 2\sqrt6 < 10 = (\sqrt{10})^2$. Le carré étant croissant sur $[0\,;\,+\infty[$, on conclut $\sqrt2 + \sqrt3 < \sqrt{10}$.`,
      },
      {
        title: "Déterminer une intersection ou une réunion d'intervalles",
        body: r`1. Tracer mentalement les deux intervalles sur une droite graduée, en plaçant les bornes et leur nature (crochet ouvert ou fermé).
2. Pour l'intersection, ne garder que la partie commune ; une borne n'est incluse que si elle appartient aux deux intervalles.
3. Pour la réunion, prendre toute la partie couverte par au moins l'un des intervalles ; si les deux se touchent ou se chevauchent, la réunion est un seul intervalle.
4. Écrire le résultat avec des crochets, en vérifiant le sens des crochets.

**Exemple.** Déterminer $[1\,;\,4] \cap ]2\,;\,5]$ et $[1\,;\,4] \cup ]2\,;\,5]$. Les réels présents dans les deux intervalles vérifient $1 \le x \le 4$ et $2 < x \le 5$, donc $2 < x \le 4$ : l'intersection est $]2\,;\,4]$. La réunion couvre tous les réels de $1$ à $5$ : $[1\,;\,5]$ (en $1$, $x$ est dans le premier intervalle ; en $5$, dans le second).`,
      },
      {
        title: "Résoudre une équation avec valeur absolue",
        body: r`1. Mettre l'expression sous la forme $|x-a| = r$ en repérant le centre $a$.
2. Discuter selon le signe de $r$ : si $r < 0$, l'ensemble des solutions est vide.
3. Si $r = 0$, la solution unique est $x = a$.
4. Si $r > 0$, écrire $x-a = r$ ou $x-a = -r$, résoudre chaque équation et réunir les solutions.

**Exemple.** Résoudre $|2x+1| = 5$. On a $2x+1 = 5$ ou $2x+1 = -5$. La première donne $2x = 4$, soit $x = 2$ ; la seconde donne $2x = -6$, soit $x = -3$. Vérification : $|2(2)+1| = |5| = 5$ et $|2(-3)+1| = |-5| = 5$. Donc $S = \{-3\,;\,2\}$.`,
      },
      {
        title: "Résoudre une inéquation avec valeur absolue",
        body: r`1. Identifier la forme : $|x-a| \le r$ (intervalle centré) ou $|x-a| \ge r$ (réunion de deux demi-droites).
2. Vérifier le signe de $r$ : si $r < 0$, $|x-a| \le r$ n'a pas de solution et $|x-a| \ge r$ est vraie pour tout réel.
3. Remplacer par un encadrement sans valeur absolue : $a-r \le x \le a+r$ pour $\le$, ou $x \le a-r$ ou $x \ge a+r$ pour $\ge$.
4. Résoudre l'encadrement, puis conclure par un intervalle ou une réunion d'intervalles en respectant les crochets.

**Exemple.** Résoudre $|2x-3| \le 5$. On a $-5 \le 2x-3 \le 5$. En ajoutant $3$ : $-2 \le 2x \le 8$. En divisant par $2 > 0$ : $-1 \le x \le 4$. Donc $S = [-1\,;\,4]$. Vérification aux bornes : $|2(-1)-3| = |-5| = 5$ et $|2(4)-3| = |5| = 5$.`,
      },
      {
        title: "Simplifier une expression avec racines carrées",
        body: r`1. Repérer les carrés parfaits pour extraire un facteur de la racine : $\sqrt{a^2 b} = |a|\sqrt b$ pour $b \ge 0$.
2. Pour $\sqrt{u^2}$, écrire impérativement $|u|$, puis déterminer le signe de $u$ avant de retirer les barres.
3. Pour rationaliser un dénominateur, multiplier en haut et en bas par l'expression conjuguée.
4. Vérifier le signe du résultat : une racine carrée est toujours positive ou nulle.

**Exemple.** Simplifier $\sqrt{(2-\sqrt5)^2} + \sqrt{(1-\sqrt2)^2}$. On a $\sqrt{(2-\sqrt5)^2} = |2-\sqrt5|$ et $2 = \sqrt4 < \sqrt5$, donc $|2-\sqrt5| = \sqrt5 - 2$. De même $\sqrt{(1-\sqrt2)^2} = |1-\sqrt2| = \sqrt2 - 1$ car $1 < \sqrt2$. La somme vaut donc $\sqrt5 - 2 + \sqrt2 - 1 = \sqrt5 + \sqrt2 - 3$.`,
      },
      {
        title: "Encadrer ou majorer une expression",
        body: r`1. Partir des encadrements connus des quantités de base (par exemple $1{,}4 < \sqrt2 < 1{,}5$).
2. Pour une somme, additionner les inégalités de même sens.
3. Pour un produit, vérifier que les facteurs sont positifs avant de multiplier terme à terme ; sinon, encadrer séparément les valeurs absolues ou passer par les quatre produits des bornes.
4. Pour un quotient ou un inverse, utiliser la décroissance de l'inverse sur les réels strictement positifs.
5. Conclure par un encadrement ou une majoration, avec des bornes explicites.

**Exemple.** On sait que $1{,}4 < \sqrt2 < 1{,}5$ et $1{,}7 < \sqrt3 < 1{,}8$. Tous les nombres sont positifs, donc en multipliant terme à terme : $1{,}4 \times 1{,}7 < \sqrt2\sqrt3 < 1{,}5 \times 1{,}8$, soit $2{,}38 < \sqrt6 < 2{,}7$. Pour majorer $|x+2|$ sachant $|x-2| \le 0{,}1$ : on écrit $x+2 = (x-2) + 4$, d'où $|x+2| \le |x-2| + 4 \le 4{,}1$ par l'inégalité triangulaire.`,
      },
    ],
  },
};
