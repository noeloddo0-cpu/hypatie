import type { CoursePack } from "./types";

const r = String.raw;

/**
 * Cours complet — Terminale (spécialité), chapitre « Géométrie dans l'espace ».
 * Niveau grands lycées (LLG / Henry-IV) : repérage, vecteurs, droites et plans,
 * produit scalaire, orthogonalité, positions relatives, distances, sphères,
 * erreurs classiques, approfondissements et formulaire.
 */
export const coursTerminale4a: Record<string, CoursePack> = {
  "tle-espace": {
    objectives: [
      "Repérer un point dans un repère orthonormé de l'espace et calculer la distance entre deux points ou les coordonnées du milieu d'un segment",
      "Décider si deux vecteurs sont colinéaires et si trois vecteurs sont coplanaires, et déterminer un vecteur normal à un plan",
      "Reconnaître et déterminer une représentation paramétrique de droite, puis une équation cartésienne de plan à partir d'un point et d'un vecteur normal",
      "Caractériser l'orthogonalité d'une droite et d'un plan, ainsi que le parallélisme ou l'appartenance d'une droite à un plan",
      "Calculer un produit scalaire et une norme dans l'espace, et utiliser l'orthogonalité pour déterminer un vecteur normal ou un projeté orthogonal",
      "Étudier la position relative de deux plans, d'une droite et d'un plan, de deux droites, et déterminer leur intersection éventuelle",
      "Calculer la distance d'un point à un plan ou à une droite et reconnaître, analyser l'équation d'une sphère et son intersection avec un plan",
    ],
    sections: [
      {
        title: "Introduction : pourquoi la géométrie dans l'espace est un cap",
        body: r`Jusqu'en Première, toute la géométrie s'est déroulée dans un plan : une feuille de papier, un repère à deux axes, des droites qui se coupent ou qui sont parallèles. En Terminale, on passe à trois dimensions. Un point est repéré par trois nombres, un plan devient un objet parmi d'autres, et surtout le dessin cesse d'être une preuve : sur une figure en perspective, deux droites qui semblent se couper ne se coupent pas forcément, et deux plans qui semblaient parallèles peuvent se couper « très loin ». Toute la difficulté — et tout l'intérêt — du chapitre est de remplacer le regard par le **calcul** et le **raisonnement**.

Le changement de dimension modifie profondément les intuitions. Dans le plan, deux droites distinctes non parallèles se coupent toujours. Dans l'espace, c'est faux : deux droites peuvent avoir des directions différentes et ne jamais se rencontrer ; on dit qu'elles sont **non coplanaires**. Dans le plan, une droite orthogonale à une droite donnée est entièrement déterminée en direction ; dans l'espace, par un point il existe une infinité de droites orthogonales à une droite donnée, et une infinité de plans orthogonaux à cette droite. Les formules du plan ne se recopient donc pas telles quelles : on les retrouve, quand elles existent, par le produit scalaire et un repère orthonormé.

**Prérequis.** Repérage dans le plan, coordonnées d'un point, d'un vecteur, d'un milieu ; vecteurs du plan, colinéarité, produit scalaire et norme en Première ; équation cartésienne d'une droite du plan ; théorème de Pythagore, théorème de Thalès ; logique de Seconde (quantificateurs, équivalence, implication, contre-exemple) ; systèmes linéaires de deux ou trois équations.

**Ce que les grands lycées attendent.** Trois exigences reviennent dans tous les DS. (1) **Ne jamais confondre vecteur directeur et vecteur normal** : une droite est portée par un vecteur directeur, un plan par un vecteur normal ; l'équation cartésienne d'un plan s'écrit avec les coefficients d'un vecteur normal, celle d'une droite du plan avec les coefficients d'un vecteur directeur — d'où la confusion fréquente en passant en dimension 3. (2) **Justifier chaque équivalence** : écrire « l'ensemble des points $M(x;y;z)$ tels que $\overrightarrow{AM} = s\,\vec u + t\,\vec v$ » puis traduire en équation, sans sauter l'étape d'appartenance. (3) **Rédiger la position relative avec ses trois cas** (sécants, parallèles, confondus ou inclus) et conclure sur le système obtenu.

**Plan du chapitre.** Nous commençons par le repérage et les vecteurs (sections 1 et 2), puis par les deux objets fondamentaux : les droites et les plans (sections 3 et 4). La section 5 introduit le produit scalaire dans l'espace, qui unifie orthogonalité et distances. La section 6 classe les positions relatives, la section 7 calcule les distances et projette un point sur un plan ou une droite, la section 8 étudie la sphère. Un approfondissement niveau LLG / Henry-IV propose le déterminant, le produit vectoriel et la distance entre deux droites non coplanaires, clairement signalés comme hors programme strict mais démontrés. Enfin, le formulaire rassemble tout ce qu'il faut savoir par cœur.

**Ce que tu dois savoir faire à la fin du chapitre.** Passer d'une description géométrique d'un objet à une équation, et réciproquement ; décider si une droite est parallèle à un plan, contenue dans un plan ou orthogonale à un plan ; résoudre un système de deux équations de plans ou substituer une représentation paramétrique dans une équation de plan ; calculer une distance d'un point à un plan ou à une droite ; reconnaître une sphère et étudier son intersection avec un plan.`,
      },
      {
        title: "1. Repérage dans l'espace : points, vecteurs et distances",
        body: r`**Repère orthonormé de l'espace.** Un repère orthonormé de l'espace est la donnée d'une origine $O$ et de trois vecteurs $\vec\imath$, $\vec\jmath$, $\vec k$ de norme $1$, deux à deux orthogonaux. On le note $(O;\vec\imath,\vec\jmath,\vec k)$. Les trois axes $(O;\vec\imath)$, $(O;\vec\jmath)$, $(O;\vec k)$ sont respectivement l'axe des abscisses, l'axe des ordonnées et l'axe des cotes. Tout point $M$ de l'espace est caractérisé par ses **coordonnées** $M(x;y;z)$, définies par l'unique égalité
$$\overrightarrow{OM} = x\,\vec\imath + y\,\vec\jmath + z\,\vec k.$$
On identifie l'espace au produit $\mathbb{R}^3 = \mathbb{R} \times \mathbb{R} \times \mathbb{R}$. Les plans de coordonnées sont les plans d'équations $z=0$ (plan $(xOy)$), $y=0$ et $x=0$.

**Coordonnées d'un vecteur et opérations.** Pour deux points $A(x_A;y_A;z_A)$ et $B(x_B;y_B;z_B)$,
$$\overrightarrow{AB} = (x_B - x_A\,;\,y_B - y_A\,;\,z_B - z_A).$$
Les coordonnées se calculent en **extrémité moins origine** : l'ordre compte, et $\overrightarrow{BA} = -\overrightarrow{AB}$. Deux vecteurs sont égaux si et seulement si ils ont les mêmes coordonnées, ce qui équivaut à $\overrightarrow{AB} = \overrightarrow{CD} \iff ABDC$ est un parallélogramme (lorsque $A$, $B$, $C$, $D$ ne sont pas alignés, et même éventuellement dégénérés). Pour $u(x;y;z)$, $v(x';y';z')$ et $\lambda \in \mathbb{R}$ :
$$u + v = (x+x'\,;\,y+y'\,;\,z+z'), \qquad \lambda u = (\lambda x\,;\,\lambda y\,;\,\lambda z).$$

**Norme et distance.** La norme du vecteur $u(x;y;z)$ est
$$\|u\| = \sqrt{x^2 + y^2 + z^2}.$$
La **distance** entre $A$ et $B$ est $AB = \|\overrightarrow{AB}\|$, soit
$$AB = \sqrt{(x_B-x_A)^2 + (y_B-y_A)^2 + (z_B-z_A)^2}.$$
Cette formule n'est que le théorème de Pythagore appliqué deux fois : dans le plan de cote constante, puis dans le triangle rectangle obtenu en faisant varier la cote. Le **milieu** $I$ de $[AB]$ a pour coordonnées
$$I\left(\frac{x_A+x_B}{2}\,;\,\frac{y_A+y_B}{2}\,;\,\frac{z_A+z_B}{2}\right).$$

**Exemple résolu.** $A(1;2;3)$ et $B(4;-2;5)$. Alors $\overrightarrow{AB} = (3;-4;2)$, donc
$$AB = \sqrt{3^2 + (-4)^2 + 2^2} = \sqrt{9 + 16 + 4} = \sqrt{29}.$$
Le milieu de $[AB]$ est $I\left(\frac52\,;\,0\,;\,4\right)$. Soit par ailleurs $u(1;-2;3)$ et $v(0;4;-1)$ : $2u - v = (2;-8;7)$, et $\|2u - v\| = \sqrt{4+64+49} = \sqrt{117} = 3\sqrt{13}$.

**Repère orthogonal seulement.** Si les vecteurs de base sont deux à deux orthogonaux mais pas de norme $1$, ou s'ils ne sont pas deux à deux orthogonaux, les formules de norme et de distance changent. Dans tout ce chapitre, on travaille exclusivement dans un repère **orthonormé** : c'est l'hypothèse qui rend valables les formules de norme, de produit scalaire et de distance.

> **Remarque (le plan comme sous-espace).** Un plan de l'espace n'est pas « l'espace à deux dimensions » : c'est un ensemble de points de l'espace vérifiant une équation linéaire en $x,y,z$. On retrouvera cette idée à la section 4 : une équation cartésienne de plan est l'analogue spatial de l'équation d'une droite du plan, mais les rôles sont décalés d'une dimension.`,
      },
      {
        title: "2. Vecteurs de l'espace : colinéarité, coplanarité et vecteurs normaux",
        body: r`**Combinaisons linéaires.** Soit $u$, $v$, $w$ trois vecteurs de l'espace. Une **combinaison linéaire** de $u$ et $v$ est un vecteur de la forme $\alpha u + \beta v$ avec $\alpha, \beta \in \mathbb{R}$. Dire que $w$ est combinaison linéaire de $u$ et $v$ signifie donc qu'il existe deux réels $\alpha$, $\beta$ tels que $w = \alpha u + \beta v$.

**Colinéarité.** Deux vecteurs $u$ et $v$ sont **colinéaires** si l'un est un multiple scalaire de l'autre : il existe $\lambda \in \mathbb{R}$ tel que $v = \lambda u$, ou il existe $\mu \in \mathbb{R}$ tel que $u = \mu v$. Le vecteur nul est colinéaire à tout vecteur. Deux vecteurs non nuls colinéaires ont la même direction : les segments qui les représentent sont parallèles. Deux points $A \ne B$ et $C \ne D$ sont tels que $(AB) \parallel (CD)$ si et seulement si $\overrightarrow{AB}$ et $\overrightarrow{CD}$ sont colinéaires.

**Critère pratique en coordonnées.** Soit $u(a;b;c)$ non nul et $v(a';b';c')$. Alors $u$ et $v$ sont colinéaires si et seulement s'il existe $\lambda \in \mathbb{R}$ tel que $a' = \lambda a$, $b' = \lambda b$, $c' = \lambda c$. En pratique, on choisit une coordonnée non nulle de $u$, par exemple $a \ne 0$, on pose $\lambda = \frac{a'}{a}$, puis on vérifie les deux autres égalités $b' = \lambda b$ et $c' = \lambda c$. Si $a = 0$, on utilise $b$ ou $c$, nécessairement non nul.

*Exemple.* $u(2;-3;4)$ et $v(-4;6;-8)$ : avec $\lambda = \frac{-4}{2} = -2$, on a bien $\lambda \cdot (-3) = 6$ et $\lambda \cdot 4 = -8$, donc $v = -2u$ : les vecteurs sont colinéaires. En revanche $w(-4;6;7)$ n'est pas colinéaire à $u$ : $\lambda = -2$ donne une cote $-8 \ne 7$.

> **Piège.** Écrire « $v = \lambda u$ » suppose de prouver l'existence de $\lambda$. En particulier, si $u$ a une coordonnée nulle, $v$ doit avoir la coordonnée correspondante nulle : $u(1;0;2)$ et $v(3;1;6)$ ne sont pas colinéaires, car la deuxième coordonnée de $v$ serait $\lambda \cdot 0 = 0$, or elle vaut $1$.

**Vecteurs coplanaires.** Trois vecteurs $u$, $v$, $w$ sont **coplanaires** s'il existe un point $O$ et un plan $\mathcal{P}$ contenant $O$ tel que les points $O+u$, $O+v$, $O+w$ appartiennent tous à $\mathcal{P}$. Autrement dit, on peut placer leurs représentants « dans un même plan ». Tout triplet contenant le vecteur nul, ou deux vecteurs colinéaires, est coplanaire.

**Caractérisation par combinaison linéaire.** Si $u$ et $v$ ne sont pas colinéaires, alors $u$, $v$, $w$ sont coplanaires si et seulement si il existe $\alpha, \beta \in \mathbb{R}$ tels que
$$w = \alpha u + \beta v.$$
**Démonstration.** Notons $\mathcal{P}$ le plan passant par $O$ et de vecteurs directeurs $u$ et $v$ : c'est l'ensemble des points $O + \alpha u + \beta v$. Si $w = \alpha u + \beta v$, alors $O + w = O + \alpha u + \beta v \in \mathcal{P}$ et les quatre points sont dans $\mathcal{P}$. Réciproquement, si $u$, $v$, $w$ sont coplanaires dans un plan $\mathcal{P}'$ passant par $O$, ce plan contient deux vecteurs non colinéaires $u$ et $v$ : c'est donc exactement le plan dirige par $u$ et $v$ (un plan passant par $O$ est entièrement déterminé par deux de ses vecteurs non colinéaires), et $O+w \in \mathcal{P}$ fournit $w = \alpha u + \beta v$. Ce dernier point — unicité du plan par un point et deux vecteurs non colinéaires — sera précisé à la section 4.

**Méthode en coordonnées.** Pour tester la coplanarité de $u(a;b;c)$, $v(a';b';c')$, $w(a'';b'';c'')$ avec $u$ et $v$ non colinéaires, on résout le système de trois équations aux deux inconnues $\alpha$, $\beta$ :
$$\begin{cases} a\alpha + a'\beta = a'' \\ b\alpha + b'\beta = b'' \\ c\alpha + c'\beta = c'' \end{cases}$$
Si le système admet une solution, les vecteurs sont coplanaires ; sinon, ils ne le sont pas (le calcul du déterminant, en approfondissement, remplace ce système par un seul nombre).

*Exemple.* $u(1;1;0)$, $v(1;0;1)$, $w(2;1;1)$. Les équations donnent $\alpha + \beta = 2$, $\alpha = 1$, $\beta = 1$ : la première est vérifiée ($2 = 2$), donc $w = u + v$ et les trois vecteurs sont coplanaires. Avec $w'(2;1;2)$, on tire toujours $\alpha = 1$ et $\beta = 2$ des deux dernières équations, puis $\alpha + \beta = 3 \ne 2$ : $u$, $v$, $w'$ ne sont pas coplanaires.

**Vecteur normal à un plan.** Un vecteur $\vec n$ non nul est **normal** à un plan $\mathcal{P}$ s'il est orthogonal à tout vecteur directeur de $\mathcal{P}$, c'est-à-dire à $\overrightarrow{AB}$ pour tous points $A, B \in \mathcal{P}$. Il suffit qu'il soit orthogonal à deux vecteurs non colinéaires de $\mathcal{P}$ (voir la démonstration de la section 5). Pour trouver un vecteur normal à un plan dirigé par $u(a;b;c)$ et $v(a';b';c')$, on cherche $\vec n(x;y;z)$ vérifiant les deux équations $u \cdot \vec n = 0$ et $v \cdot \vec n = 0$. C'est un système **homogène de deux équations à trois inconnues**, qui admet toujours une solution non triviale : on choisit une inconnue (par exemple on impose $z = 1$ quand c'est possible) et on résout le système restant.

*Exemple.* $u(1;1;0)$ et $v(1;0;1)$. Le système est $x + y = 0$ et $x + z = 0$, d'où $y = z = -x$. En choisissant $x = 1$, on obtient $\vec n(1;-1;-1)$. Vérification : $\vec n \cdot u = 1 - 1 + 0 = 0$ et $\vec n \cdot v = 1 + 0 - 1 = 0$.

> **À retenir.** La colinéarité concerne **deux** vecteurs et se teste avec un seul paramètre $\lambda$ ; la coplanarité concerne **trois** vecteurs et se teste avec deux paramètres $\alpha, \beta$ (ou un déterminant nul). Un vecteur normal n'est jamais unique : si $\vec n$ convient, tout $\lambda \vec n$ avec $\lambda \ne 0$ convient aussi.`,
      },
      {
        title: "3. Droites de l'espace : vecteur directeur et représentation paramétrique",
        body: r`**Définition.** Soit $A$ un point de l'espace et $\vec u(a;b;c)$ un vecteur non nul. La **droite** $\mathcal{D}$ passant par $A$ et de **vecteur directeur** $\vec u$ est l'ensemble des points $M$ de l'espace tels qu'il existe $t \in \mathbb{R}$ vérifiant
$$\overrightarrow{AM} = t\,\vec u.$$
Cette définition traduit une idée simple : $M$ parcourt $\mathcal{D}$ si et seulement si le segment $[AM]$ reste parallèle à $\vec u$, dans un sens ou dans l'autre. Le point $A$ est appelé **point de référence** (ou point connu) de la droite.

**Représentation paramétrique.** En écrivant $\overrightarrow{AM} = (x - x_A\,;\,y - y_A\,;\,z - z_A)$ et en identifiant les coordonnées, on obtient la **représentation paramétrique** de $\mathcal{D}$ :
$$\begin{cases} x = x_A + at \\ y = y_A + bt \\ z = z_A + ct \end{cases}, \qquad t \in \mathbb{R}.$$
Réciproquement, tout système de cette forme avec $(a;b;c) \ne (0;0;0)$ est la représentation paramétrique de la droite passant par $A(x_A;y_A;z_A)$ de vecteur directeur $\vec u(a;b;c)$. Le réel $t$ est le **paramètre** : à chaque valeur de $t$ correspond un point et un seul de $\mathcal{D}$, et tout point de $\mathcal{D}$ correspond à une unique valeur de $t$.

**Exemple résolu.** Soit $\mathcal{D}$ la droite passant par $A(1;2;3)$ et de vecteur directeur $\vec u(2;-1;5)$ :
$$\begin{cases} x = 1 + 2t \\ y = 2 - t \\ z = 3 + 5t \end{cases}, \qquad t \in \mathbb{R}.$$
Le point $B(3;1;8)$ appartient-il à $\mathcal{D}$ ? La première équation donne $1 + 2t = 3$, donc $t = 1$ ; alors $y = 2 - 1 = 1$ et $z = 3 + 5 = 8$. Les trois équations sont vérifiées avec la même valeur $t = 1$, donc $B \in \mathcal{D}$. Le point $C(3;1;7)$ n'appartient pas à $\mathcal{D}$ : la première équation impose $t = 1$, la deuxième aussi, mais la troisième donne $z = 8 \ne 7$. Retenir la méthode : **on ne conclut que si les trois équations donnent la même valeur de $t$**.

**Droite passant par deux points.** Si $A$ et $B$ sont deux points distincts, la droite $(AB)$ a pour point de référence $A$ et pour vecteur directeur $\overrightarrow{AB}$. Sa représentation paramétrique est
$$\begin{cases} x = x_A + t(x_B - x_A) \\ y = y_A + t(y_B - y_A) \\ z = z_A + t(z_B - z_A) \end{cases}, \qquad t \in \mathbb{R}.$$
Pour $t = 0$ on obtient $A$, pour $t = 1$ on obtient $B$, et pour $t = \frac12$ le milieu de $[AB]$.

**Plusieurs représentations pour une même droite.** Une droite n'a pas une représentation paramétrique unique. Trois opérations conservent la même droite :
- changer de point de référence : remplacer $A$ par un autre point $A'$ de $\mathcal{D}$ (c'est-à-dire poser $A' = A + t_0\vec u$), ce qui revient à $t' = t - t_0$ ;
- changer de vecteur directeur : remplacer $\vec u$ par $\lambda \vec u$ avec $\lambda \ne 0$ ;
- changer de paramètre par la translation affine $s = \alpha t + \beta$ avec $\alpha \ne 0$.
Par exemple, $\begin{cases} x = 1 + 2t \\ y = 2 - t \\ z = 3 + 5t \end{cases}$ et $\begin{cases} x = 5 - 4s \\ y = 0 + 2s \\ z = 13 - 10s \end{cases}$ décrivent la même droite : avec $t = 2 - 2s$, on vérifie $1 + 2t = 5 - 4s$, $2 - t = 2s$ et $3 + 5t = 13 - 10s$. Pour comparer deux représentations, on ne compare donc jamais les paramétriques terme à terme : on compare les directions et on cherche un point commun ou une égalité de vecteurs.

**Droites parallèles.** Deux droites $\mathcal{D}$ et $\mathcal{D}'$ de vecteurs directeurs respectifs $\vec u$ et $\vec v$ sont **parallèles** si $\vec u$ et $\vec v$ sont colinéaires. Elles sont alors automatiquement coplanaires (dans le plan déterminé par $\mathcal{D}$ et un point de $\mathcal{D}'$). Si elles ont en plus un point commun, elles sont **confondues**.

*Exemple.* $\mathcal{D}_1$ passe par $A(1;0;1)$ avec $\vec u(2;-1;3)$ ; $\mathcal{D}_2$ passe par $B(0;1;-2)$ avec $\vec v(-4;2;-6)$. On a $\vec v = -2\vec u$, donc $\mathcal{D}_1$ et $\mathcal{D}_2$ sont parallèles. Sont-elles confondues ? Si $B$ appartenait à $\mathcal{D}_1$, il existerait $t$ tel que $\overrightarrow{AB} = t\vec u$. Or $\overrightarrow{AB} = (-1;1;-3)$ : la condition $-1 = 2t$ donne $t = -\frac12$, et alors la deuxième coordonnée serait $-t = \frac12 \ne 1$. Donc $B \notin \mathcal{D}_1$ et les droites sont **strictement parallèles**.

> **Attention.** Dans l'espace, « même direction » ne suffit pas à écrire une équation comme au collège ; il faut une représentation paramétrique. De plus, l'égalité de deux couples de coordonnées ne prouve pas l'égalité des points : il faut l'égalité des **trois** coordonnées, avec le même paramètre pour une même droite.`,
      },
      {
        title: "4. Plans de l'espace : équation cartésienne et vecteur normal",
        body: r`**Définition d'un plan.** Soit $A$ un point et $\vec u$, $\vec v$ deux vecteurs **non colinéaires**. Le plan $\mathcal{P}$ passant par $A$ et de vecteurs directeurs $\vec u$ et $\vec v$ est l'ensemble des points $M$ tels qu'il existe $s, t \in \mathbb{R}$ avec
$$\overrightarrow{AM} = s\,\vec u + t\,\vec v.$$
Trois points non alignés $A$, $B$, $C$ déterminent un unique plan : le plan $(ABC)$, de point de référence $A$ et de vecteurs directeurs $\overrightarrow{AB}$ et $\overrightarrow{AC}$ (non colinéaires puisque $A$, $B$, $C$ ne sont pas alignés). De même, une droite $\mathcal{D}$ et un point $A \notin \mathcal{D}$ déterminent un unique plan : c'est le plan contenant $\mathcal{D}$ et $A$.

**Vecteur normal et équation cartésienne.** Soit $\vec n(a;b;c)$ un vecteur non nul. Le plan $\mathcal{P}$ passant par $A(x_A;y_A;z_A)$ et de vecteur normal $\vec n$ est l'ensemble des points $M(x;y;z)$ tels que $\overrightarrow{AM}$ soit orthogonal à $\vec n$, c'est-à-dire
$$a(x - x_A) + b(y - y_A) + c(z - z_A) = 0.$$
En développant, on obtient l'**équation cartésienne** de $\mathcal{P}$ :
$$ax + by + cz + d = 0, \qquad \text{avec } d = -(ax_A + by_A + cz_A).$$
Réciproquement, si $(a;b;c) \ne (0;0;0)$, l'ensemble des points $M(x;y;z)$ tels que $ax + by + cz + d = 0$ est un plan, de vecteur normal $\vec n(a;b;c)$ : il est non vide (par exemple, si $a \ne 0$, le point $\left(-\frac da\,;\,0\,;\,0\right)$ convient), et il peut s'écrire sous la forme précédente avec ce point comme référence.

> **Lecture immédiate d'une équation.** Dans $ax + by + cz + d = 0$, les trois coefficients $a, b, c$ sont les coordonnées d'un vecteur normal au plan. Le vecteur normal se lit **directement**, sans calcul. Le coefficient $d$ ne donne pas un vecteur : il règle la position du plan. Un plan passant par l'origine a une équation de la forme $ax + by + cz = 0$ (sans terme constant).

**Exemple résolu 1 (point et vecteur normal).** Plan passant par $A(1;2;3)$ et normal à $\vec n(2;-1;4)$ :
$$2(x-1) - (y-2) + 4(z-3) = 0 \iff 2x - 2 - y + 2 + 4z - 12 = 0 \iff 2x - y + 4z - 12 = 0.$$
Vérification : pour $A$, $2(1) - 2 + 4(3) - 12 = 0$. Un autre point du plan : $M(6;0;0)$ donne $12 - 0 + 0 - 12 = 0$.

**Exemple résolu 2 (trois points).** Plan $(ABC)$ avec $A(1;0;0)$, $B(0;1;0)$, $C(0;0;1)$. Les vecteurs directeurs sont $\overrightarrow{AB} = (-1;1;0)$ et $\overrightarrow{AC} = (-1;0;1)$. Cherchons $\vec n(a;b;c)$ orthogonal aux deux :
$$\begin{cases} -a + b = 0 \\ -a + c = 0 \end{cases} \iff b = a \text{ et } c = a.$$
En choisissant $a = 1$, on obtient $\vec n(1;1;1)$. Le plan passe par $A$ :
$$(x-1) + y + z = 0 \iff x + y + z - 1 = 0.$$
Vérification sur les trois points : $A$ donne $0$, $B$ donne $0$, $C$ donne $0$. Le plan $(ABC)$ a donc pour équation $x + y + z = 1$.

**Exemple résolu 3 (une droite et un point).** Plan $\mathcal{P}$ contenant la droite $\mathcal{D}$ passant par $A(1;0;0)$ de vecteur directeur $\vec u(1;1;0)$, et contenant $B(0;0;1)$. Le plan est dirigé par $\vec u$ et $\overrightarrow{AB} = (-1;0;1)$, qui ne sont pas colinéaires. Un vecteur normal $\vec n(a;b;c)$ vérifie $a + b = 0$ et $-a + c = 0$, d'où $b = -a$ et $c = a$ : choisissons $\vec n(1;-1;1)$. Alors $\mathcal{P} : (x-1) - y + z = 0$, soit $x - y + z - 1 = 0$. Vérification : $B(0;0;1)$ donne $0 - 0 + 1 - 1 = 0$, et $\vec u$ vérifie $\vec n \cdot \vec u = 1 - 1 + 0 = 0$.

**Plans parallèles, plans confondus.** Soit $\mathcal{P} : ax+by+cz+d=0$ et $\mathcal{P}' : a'x+b'y+c'z+d'=0$, de vecteurs normaux $\vec n(a;b;c)$ et $\vec n'(a';b';c')$, tous deux non nuls. Alors $\mathcal{P}$ et $\mathcal{P}'$ sont **parallèles** si et seulement si $\vec n$ et $\vec n'$ sont colinéaires, c'est-à-dire s'il existe $\lambda \ne 0$ tel que $(a';b';c') = \lambda(a;b;c)$. Dans ce cas :
- si $d' = \lambda d$, alors $a'x+b'y+c'z+d' = \lambda(ax+by+cz+d)$ et les deux équations définissent le **même plan** ($\mathcal{P} = \mathcal{P}'$) ;
- si $d' \ne \lambda d$, les plans sont **strictement parallèles** : ils n'ont aucun point commun.

*Démonstration du second point.* Si $M$ appartenait aux deux plans, on aurait simultanément $ax_M+by_M+cz_M = -d$ et $a'x_M+b'y_M+c'z_M = -d'$. Mais le membre de gauche de la seconde égalité vaut $\lambda(ax_M+by_M+cz_M) = -\lambda d$, d'où $-\lambda d = -d'$, c'est-à-dire $d' = \lambda d$ : contradiction. Donc aucun point n'est commun.

*Exemple.* $\mathcal{P}_1 : 2x - y + 3z - 1 = 0$ et $\mathcal{P}_2 : -4x + 2y - 6z + 5 = 0$. Les normaux sont $\vec n_1(2;-1;3)$ et $\vec n_2(-4;2;-6) = -2\vec n_1$ : les plans sont parallèles. Si $\mathcal{P}_2$ était confondue avec $\mathcal{P}_1$, on aurait $d_2 = -2 d_1$, soit $5 = -2 \times (-1) = 2$, ce qui est faux. Donc $\mathcal{P}_1$ et $\mathcal{P}_2$ sont **strictement parallèles**. En revanche $\mathcal{P}_3 : -4x + 2y - 6z + 2 = 0$ vérifie $d_3 = 2 = -2 \times (-1)$ : $\mathcal{P}_3 = \mathcal{P}_1$.

**Plans particuliers.** Le plan d'équation $x = k$ (resp. $y = k$, $z = k$) est le plan parallèle au plan $(yOz)$ (resp. $(xOz)$, $(xOy)$) passant par le point de coordonnée $k$ sur l'axe correspondant ; son vecteur normal est $\vec\imath$ (resp. $\vec\jmath$, $\vec k$). Un plan dont l'équation ne fait pas apparaître une variable est parallèle à l'axe de cette variable : par exemple $2x + 3y - 1 = 0$ est un plan parallèle à l'axe $(Oz)$, de vecteur normal $(2;3;0)$.

> **Erreur classique.** Une équation comme $x + y + z = 1$ n'est pas une droite mais un plan ; une équation comme $2x - y = 3$, dans l'espace, est aussi un **plan** (parallèle à l'axe $(Oz)$), et non une droite. En dimension 3, une **seule** équation linéaire décrit un plan ; il faut en général **deux** équations linéaires indépendantes pour décrire une droite.`,
      },
      {
        title: "5. Produit scalaire dans l'espace et orthogonalité",
        body: r`**Définition.** Dans un repère orthonormé, le **produit scalaire** de deux vecteurs $u(x;y;z)$ et $v(x';y';z')$ est le réel
$$u \cdot v = xx' + yy' + zz'.$$
Cette formule étend celle du plan : on ajoute simplement le terme des cotes. La **norme** de $u$ est $\|u\| = \sqrt{u \cdot u} = \sqrt{x^2 + y^2 + z^2}$.

**Propriétés.** Pour tous vecteurs $u, v, w$ et tous réels $\lambda, \mu$ :
- **symétrie** : $u \cdot v = v \cdot u$ ;
- **linéarité** : $(\lambda u + \mu v) \cdot w = \lambda(u \cdot w) + \mu(v \cdot w)$ (et de même à droite par symétrie) ;
- **positivité** : $u \cdot u = \|u\|^2 \ge 0$, avec égalité si et seulement si $u = 0$ ;
- **développement** : $\|u + v\|^2 = \|u\|^2 + 2\,u \cdot v + \|v\|^2$ et $\|u - v\|^2 = \|u\|^2 - 2\,u \cdot v + \|v\|^2$ ;
- **identité de polarisation** : $u \cdot v = \frac12\left(\|u+v\|^2 - \|u\|^2 - \|v\|^2\right) = \frac14\left(\|u+v\|^2 - \|u-v\|^2\right)$.

Les trois premières propriétés se vérifient coordonnée par coordonnée. Par exemple, pour la linéarité :
$$(\lambda u + \mu v)\cdot w = (\lambda x + \mu x')x'' + (\lambda y + \mu y')y'' + (\lambda z + \mu z')z'' = \lambda(u\cdot w) + \mu(v\cdot w).$$
Le développement s'obtient en remarquant que $\|u+v\|^2 = (u+v)\cdot(u+v) = u\cdot u + u\cdot v + v\cdot u + v\cdot v = \|u\|^2 + 2u\cdot v + \|v\|^2$.

**Orthogonalité.** Deux vecteurs $u$ et $v$ sont **orthogonaux**, noté $u \perp v$, si $u \cdot v = 0$. Le vecteur nul est orthogonal à tout vecteur. Pour $u$ et $v$ non nuls, $u \perp v$ signifie que les droites portées par $u$ et $v$ forment un angle droit. Justification par le théorème de Pythagore : dans le triangle de côtés $\|u\|$, $\|v\|$, $\|u - v\|$, on a $\|u-v\|^2 = \|u\|^2 + \|v\|^2 - 2u\cdot v$. L'égalité de Pythagore $\|u-v\|^2 = \|u\|^2 + \|v\|^2$, qui caractérise le triangle rectangle en l'origine, équivaut donc exactement à $u \cdot v = 0$.

Deux **droites** $\mathcal{D}$ et $\mathcal{D}'$ de vecteurs directeurs $u$ et $v$ sont **orthogonales** si $u \cdot v = 0$. Elles sont **perpendiculaires** si elles sont orthogonales **et** sécantes. Dans l'espace, deux droites orthogonales ne sont pas nécessairement perpendiculaires : les arêtes $(AB)$ et $(CG)$ d'un cube sont orthogonales (directeurs $(1;0;0)$ et $(0;0;1)$) mais ne se coupent pas.

**Inégalité de Cauchy-Schwarz.** Pour tous vecteurs $u$ et $v$,
$$|u \cdot v| \le \|u\|\,\|v\|,$$
avec égalité si et seulement si $u$ et $v$ sont colinéaires.
*Démonstration.* Si $v = 0$, les deux membres sont nuls et l'égalité est vraie (le vecteur nul est colinéaire à tout vecteur). Sinon, pour tout réel $t$, $\|u + t v\|^2 \ge 0$, c'est-à-dire
$$\|v\|^2 t^2 + 2(u\cdot v)\,t + \|u\|^2 \ge 0.$$
Ce trinôme du second degré en $t$ est partout positif ou nul, donc son discriminant réduit est négatif ou nul :
$$(u\cdot v)^2 - \|u\|^2\|v\|^2 \le 0,$$
d'où l'inégalité. Il y a égalité si et seulement si le trinôme admet une racine réelle $t_0$, c'est-à-dire s'il existe $t_0$ tel que $u + t_0 v = 0$ (la nullité de la norme d'un vecteur entraîne la nullité du vecteur), ce qui signifie exactement que $u$ et $v$ sont colinéaires.

**Inégalité triangulaire.** Pour tous vecteurs $u$ et $v$,
$$\|u + v\| \le \|u\| + \|v\|.$$
*Démonstration.* D'après le développement et Cauchy-Schwarz,
$$\|u+v\|^2 = \|u\|^2 + 2u\cdot v + \|v\|^2 \le \|u\|^2 + 2\|u\|\|v\| + \|v\|^2 = \left(\|u\| + \|v\|\right)^2.$$
Les deux membres étant positifs, on conclut en passant à la racine carrée. Traduite sur trois points $A$, $B$, $C$, cette inégalité dit $AC \le AB + BC$, avec égalité si et seulement si $B$ appartient au segment $[AC]$.

**Angle entre deux vecteurs non nuls.** L'angle $\theta \in [0;\pi]$ entre $u$ et $v$ est défini par
$$\cos\theta = \frac{u\cdot v}{\|u\|\,\|v\|}.$$
Par Cauchy-Schwarz, ce quotient appartient à $[-1;1]$, ce qui rend la définition légitime. *Exemple.* $u(1;1;0)$ et $v(1;0;1)$ : $u\cdot v = 1$, $\|u\| = \|v\| = \sqrt2$, donc $\cos\theta = \frac12$ et $\theta = \frac{\pi}{3}$.

**Exemple résolu.** $u(1;2;-1)$ et $v(2;-1;0)$. On a $u \cdot v = 2 - 2 + 0 = 0$, donc $u \perp v$. De plus $\|u\| = \sqrt{1+4+1} = \sqrt6$, $\|v\| = \sqrt{4+1} = \sqrt5$, et $\|u+v\|^2 = \|(3;1;-1)\|^2 = 9 + 1 + 1 = 11$ ; on vérifie bien $\|u+v\|^2 = 6 + 5 + 0 = 11$.

**Orthogonalité d'une droite et d'un plan.** Soit $\mathcal{D}$ une droite de vecteur directeur $u$ et $\mathcal{P}$ un plan de vecteur normal $\vec n$. Alors :
$$\mathcal{D} \perp \mathcal{P} \iff u \text{ et } \vec n \text{ sont colinéaires}.$$
*Démonstration.* Si $u$ et $\vec n$ sont colinéaires, $u = \lambda \vec n$, alors pour tout vecteur $w$ directeur de $\mathcal{P}$, $u \cdot w = \lambda\,\vec n \cdot w = 0$ puisque $\vec n$ est orthogonal à $w$ ; ainsi $u$ est orthogonal à tout vecteur de $\mathcal{P}$. Réciproquement, si $\mathcal{D} \perp \mathcal{P}$, alors $u$ est orthogonal à deux vecteurs directeurs non colinéaires $v$, $w$ de $\mathcal{P}$. Le vecteur normal $\vec n$ l'est aussi. Les vecteurs orthogonaux à la fois à $v$ et à $w$ forment une droite vectorielle (c'est l'ensemble des solutions d'un système homogène de deux équations indépendantes à trois inconnues, déterminé par deux des coordonnées en fonction de la troisième), donc $u$ et $\vec n$ sont colinéaires.

**Parallélisme d'une droite et d'un plan.** Avec les mêmes notations,
$$u \cdot \vec n = 0 \iff \mathcal{D} \text{ est parallèle à } \mathcal{P} \text{ ou contenue dans } \mathcal{P}.$$
La démonstration est faite à la section 6, en résolvant le système d'intersection. Retenons qu'il y a **deux** façons pour une droite de ne pas être orthogonale à un plan : être « couchée » dans sa direction ($u \cdot \vec n = 0$, parallèle ou incluse) ou le couper en un point ($u \cdot \vec n \ne 0$).

> **Lien avec l'équation d'un plan.** Si $\mathcal{P} : ax+by+cz+d=0$, alors $\vec n(a;b;c)$ est normal à $\mathcal{P}$ : pour tous points $A, M \in \mathcal{P}$, $\vec n \cdot \overrightarrow{AM} = (ax_M+by_M+cz_M)-(ax_A+by_A+cz_A) = (-d)-(-d) = 0$. Ainsi, deux vecteurs sont dans la direction de $\mathcal{P}$ exactement lorsque leur produit scalaire avec $\vec n$ est nul.`,
      },
      {
        title: "6. Positions relatives de deux plans, d'une droite et d'un plan, de deux droites",
        body: r`Dans l'espace, classer la position relative de deux objets consiste à déterminer l'ensemble de leurs points communs. Le fil conducteur est toujours le même : **écrire des équations, former un système, lire le nombre de solutions**.

**A. Deux plans.** Soit $\mathcal{P} : ax+by+cz+d=0$ et $\mathcal{P}' : a'x+b'y+c'z+d'=0$, de normaux $\vec n(a;b;c)$ et $\vec n'(a';b';c')$ non nuls. Il y a exactement trois possibilités :
- $\vec n$ et $\vec n'$ sont **colinéaires** : alors $\mathcal{P}$ et $\mathcal{P}'$ sont parallèles, **confondus** si les équations sont proportionnelles (il existe $\lambda \ne 0$ tel que $a'=\lambda a$, $b'=\lambda b$, $c'=\lambda c$, $d'=\lambda d$), **strictement parallèles** sinon.
- $\vec n$ et $\vec n'$ ne sont **pas colinéaires** : alors $\mathcal{P}$ et $\mathcal{P}'$ sont **sécants suivant une droite**.

*Justification du dernier cas.* Le système formé par les deux équations ne peut pas être incompatible : s'il l'était, les plans seraient strictement parallèles et leurs normaux colinéaires (c'est le critère de la section 4). Il admet donc au moins une solution $A$. Les solutions du système homogène associé forment l'ensemble des vecteurs orthogonaux à la fois à $\vec n$ et à $\vec n'$ ; comme $\vec n$ et $\vec n'$ ne sont pas colinéaires, cet ensemble est une droite vectorielle, engendrée par un vecteur $u$ (par exemple $u = \vec n \wedge \vec n'$ en approfondissement). L'ensemble des solutions est alors $A + \mathbb{R}u$ : c'est une droite.

**Exemple résolu (intersection de deux plans).** Soit $\mathcal{P}_1 : x + y + z = 1$ et $\mathcal{P}_2 : x - y + 2z = 0$. Les normaux $(1;1;1)$ et $(1;-1;2)$ ne sont pas colinéaires (le premier a ses trois coordonnées égales, pas le second), donc les plans sont sécants suivant une droite $\mathcal{D}$. Résolvons le système
$$\begin{cases} x + y + z = 1 \\ x - y + 2z = 0 \end{cases}$$
en prenant $z$ comme paramètre. Posons $z = 2s$ (pour éviter les fractions) ; alors $x + y = 1 - 2s$ et $x - y = -4s$. En additionnant : $2x = 1 - 6s$, d'où $x = \frac12 - 3s$. Puis $y = 1 - 2s - x = 1 - 2s - \frac12 + 3s = \frac12 + s$. Une représentation paramétrique de $\mathcal{D}$ est donc
$$\begin{cases} x = \frac12 - 3s \\ y = \frac12 + s \\ z = 2s \end{cases}, \qquad s \in \mathbb{R}.$$
Vérification : $\left(\frac12 - 3s\right) + \left(\frac12 + s\right) + 2s = 1$ et $\left(\frac12 - 3s\right) - \left(\frac12 + s\right) + 2(2s) = 0$. Pour $s = 0$, le point $\left(\frac12;\frac12;0\right)$ est commun aux deux plans. Le vecteur directeur est $(-3;1;2)$ : il est orthogonal aux deux normaux, car $-3 + 1 + 2 = 0$ et $-3 - 1 + 4 = 0$.

**B. Une droite et un plan.** Soit $\mathcal{D}$ de point de référence $A(x_A;y_A;z_A)$ et de vecteur directeur $u(p;q;r)$, et $\mathcal{P} : ax+by+cz+d=0$. Un point $M$ de $\mathcal{D}$ s'écrit $M(x_A + pt\,;\,y_A + qt\,;\,z_A + rt)$. La condition $M \in \mathcal{P}$ devient
$$a(x_A + pt) + b(y_A + qt) + c(z_A + rt) + d = 0,$$
soit, en regroupant,
$$(ap + bq + cr)\,t + \left(ax_A + by_A + cz_A + d\right) = 0, \qquad \text{c'est-à-dire} \qquad (u \cdot \vec n)\,t + \beta = 0,$$
où $\vec n(a;b;c)$ est normal à $\mathcal{P}$ et $\beta = ax_A + by_A + cz_A + d$. On distingue alors :
- si $u \cdot \vec n \ne 0$, l'équation admet une unique solution $t_0 = -\frac{\beta}{u \cdot \vec n}$ : la droite et le plan sont **sécants en un point unique** ;
- si $u \cdot \vec n = 0$ et $\beta = 0$, tout réel $t$ convient : $\mathcal{D}$ est **contenue dans** $\mathcal{P}$ ;
- si $u \cdot \vec n = 0$ et $\beta \ne 0$, l'équation n'a aucune solution : $\mathcal{D}$ est **strictement parallèle** à $\mathcal{P}$ (ils n'ont aucun point commun).

Dans les deux derniers cas, $u$ est orthogonal à $\vec n$ : la droite est parallèle à la direction du plan. Pour trancher entre « contenue » et « strictement parallèle », il suffit de tester **un point** de la droite : si $A \in \mathcal{P}$ (c'est-à-dire $\beta = 0$), la droite est incluse ; sinon, elle est strictement parallèle.

**Exemple résolu 1 (droite sécante).** $\mathcal{D} : x = 1+t$, $y = 2-t$, $z = 3+2t$ et $\mathcal{P} : x + 2y - z + 1 = 0$. En substituant :
$$(1+t) + 2(2-t) - (3+2t) + 1 = 3 - 3t.$$
L'équation $3 - 3t = 0$ donne $t = 1$. Le point d'intersection est $I(1+1\,;\,2-1\,;\,3+2) = (2;1;5)$. Vérification dans $\mathcal{P}$ : $2 + 2 - 5 + 1 = 0$. On contrôle aussi $u \cdot \vec n = (1;-1;2)\cdot(1;2;-1) = 1 - 2 - 2 = -3 \ne 0$.

**Exemple résolu 2 (droite parallèle ou incluse).** Même plan $\mathcal{P} : x + y + z - 6 = 0$, et la direction $u(1;-1;0)$ vérifie $u \cdot \vec n = 1 - 1 + 0 = 0$. Si $\mathcal{D}_1$ passe par $A_1(1;2;3)$, alors $1 + 2 + 3 - 6 = 0$ : $A_1 \in \mathcal{P}$ et $\mathcal{D}_1 \subset \mathcal{P}$. Si $\mathcal{D}_2$ passe par $A_2(1;1;1)$, alors $1 + 1 + 1 - 6 = -3 \ne 0$ : $\mathcal{D}_2$ est strictement parallèle à $\mathcal{P}$.

**C. Deux droites.** Soit $\mathcal{D}$ passant par $A$ de vecteur directeur $u$, et $\mathcal{D}'$ passant par $B$ de vecteur directeur $v$.
- Si $u$ et $v$ sont **colinéaires**, les droites sont parallèles : **confondues** si $B \in \mathcal{D}$ (c'est-à-dire si $\overrightarrow{AB}$ est colinéaire à $u$), **strictement parallèles** sinon.
- Si $u$ et $v$ ne sont **pas colinéaires**, il y a deux possibilités : les droites sont **sécantes en un unique point**, ou elles sont **non coplanaires** (on dit aussi qu'elles sont *gauches*). Pour trancher, on résout le système
$$\begin{cases} x_A + pt = x_B + p's \\ y_A + qt = y_B + q's \\ z_A + rt = z_B + r's \end{cases}$$
d'inconnues $t$ et $s$. S'il existe un couple $(t;s)$ solution, les droites se coupent au point $A + t u$ ; s'il n'existe aucun couple solution, elles sont non coplanaires.

*Justification.* Si les droites se coupent en deux points distincts, elles sont confondues, donc colinéaires, ce qui est exclu : il y a au plus un point commun. Et si elles étaient coplanaires sans être parallèles, elles se couperaient dans leur plan (deux droites non parallèles d'un plan sont sécantes) : ainsi, « non colinéaires et sans intersection » équivaut exactement à « non coplanaires ».

**Exemple résolu (droites sécantes).** $\mathcal{D}_1 : (1;t;t)$ et $\mathcal{D}_2 : (s;1;s)$. L'égalité des points donne $1 = s$, $t = 1$, $t = s$ : le couple $(t;s) = (1;1)$ convient, et les droites se coupent en $(1;1;1)$.

**Exemple résolu (droites non coplanaires).** $\mathcal{D}_1 : (t;0;0)$ (axe $(Ox)$) et $\mathcal{D}_2 : (0;1+s;1)$. L'égalité donne $t = 0$, $0 = 1 + s$, $0 = 1$ : la troisième équation est impossible, donc il n'y a aucune solution. Les vecteurs directeurs $(1;0;0)$ et $(0;1;0)$ ne sont pas colinéaires : les deux droites sont **non coplanaires**.

> **Bilan.** Deux plans : parallèles ou sécants suivant une droite. Une droite et un plan : un point, ou la droite entière, ou vide. Deux droites : un point, ou vide (strictement parallèles ou non coplanaires), ou confondues. Dans tous les cas, on **conclut explicitement** sur l'ensemble des points communs.`,
      },
      {
        title: "7. Distances : projeté orthogonal, point à un plan, point à une droite",
        body: r`**Projeté orthogonal sur un plan.** Soit $\mathcal{P}$ un plan de vecteur normal $\vec n(a;b;c)$ et $M$ un point de l'espace. Le **projeté orthogonal** de $M$ sur $\mathcal{P}$ est l'unique point $H \in \mathcal{P}$ tel que la droite $(MH)$ soit orthogonale à $\mathcal{P}$, c'est-à-dire tel que $\overrightarrow{MH}$ soit colinéaire à $\vec n$. L'existence et l'unicité se démontrent ainsi : la droite passant par $M$ et de vecteur directeur $\vec n$ coupe $\mathcal{P}$ en un unique point, car $\vec n \cdot \vec n = \|\vec n\|^2 \ne 0$ (section 6, cas $u \cdot \vec n \ne 0$).

**Propriété de minimisation.** Pour tout point $N \in \mathcal{P}$,
$$MN^2 = MH^2 + HN^2,$$
et en particulier $MN \ge MH$, avec égalité si et seulement si $N = H$.
*Démonstration.* Écrivons $\overrightarrow{MN} = \overrightarrow{MH} + \overrightarrow{HN}$. Comme $H$ et $N$ appartiennent à $\mathcal{P}$, le vecteur $\overrightarrow{HN}$ est un vecteur directeur de $\mathcal{P}$, donc $\overrightarrow{MH} \cdot \overrightarrow{HN} = 0$. Ainsi
$$MN^2 = \|\overrightarrow{MH} + \overrightarrow{HN}\|^2 = MH^2 + 2\,\overrightarrow{MH}\cdot\overrightarrow{HN} + HN^2 = MH^2 + HN^2.$$
On en déduit $MN^2 \ge MH^2$, avec égalité si et seulement si $HN = 0$, c'est-à-dire $N = H$. Le projeté orthogonal $H$ est donc le point de $\mathcal{P}$ le plus proche de $M$, et la **distance de $M$ à $\mathcal{P}$** est $d(M,\mathcal{P}) = MH$.

**Formule de la distance d'un point à un plan.** Si $M(x_0;y_0;z_0)$ et $\mathcal{P} : ax+by+cz+d=0$, avec $(a;b;c) \ne (0;0;0)$, alors
$$d(M,\mathcal{P}) = \frac{|ax_0 + by_0 + cz_0 + d|}{\sqrt{a^2+b^2+c^2}}.$$
*Démonstration.* Écrivons $H = M + t\vec n$ avec $\vec n(a;b;c)$, c'est-à-dire $H(x_0 + ta\,;\,y_0 + tb\,;\,z_0 + tc)$. La condition $H \in \mathcal{P}$ donne
$$a(x_0 + ta) + b(y_0 + tb) + c(z_0 + tc) + d = 0 \iff t(a^2+b^2+c^2) + (ax_0 + by_0 + cz_0 + d) = 0.$$
Ainsi $t = -\frac{ax_0 + by_0 + cz_0 + d}{a^2+b^2+c^2}$, puis
$$MH = \|t\vec n\| = |t|\,\|\vec n\| = \frac{|ax_0 + by_0 + cz_0 + d|}{a^2+b^2+c^2} \cdot \sqrt{a^2+b^2+c^2} = \frac{|ax_0 + by_0 + cz_0 + d|}{\sqrt{a^2+b^2+c^2}}.$$

**Exemple résolu (distance et projeté sur un plan).** $M(1;1;1)$ et $\mathcal{P} : 2x - 2y + z + 3 = 0$. Ici $a^2+b^2+c^2 = 4 + 4 + 1 = 9$, et $2(1) - 2(1) + 1 + 3 = 4$, donc
$$d(M,\mathcal{P}) = \frac{|4|}{\sqrt9} = \frac43.$$
Calculons le projeté $H$ : $t = -\frac{4}{9}$, donc
$$H\left(1 - \frac89\,;\,1 + \frac89\,;\,1 - \frac49\right) = H\left(\frac19\,;\,\frac{17}{9}\,;\,\frac59\right).$$
Vérification : $2\cdot\frac19 - 2\cdot\frac{17}{9} + \frac59 + 3 = \frac{2 - 34 + 5 + 27}{9} = 0$. De plus $\overrightarrow{MH} = \left(-\frac89\,;\,\frac89\,;\,-\frac49\right) = -\frac49(2;-2;1)$ a pour norme $\frac49\sqrt{4+4+1} = \frac49 \times 3 = \frac43$, conforme.

**Distance d'un point à une droite.** Soit $\mathcal{D}$ la droite passant par $A$ et de vecteur directeur $u \ne 0$, et $M$ un point. Le **projeté orthogonal** $H$ de $M$ sur $\mathcal{D}$ est l'unique point de $\mathcal{D}$ tel que $\overrightarrow{MH}$ soit orthogonal à $u$. En écrivant $H = A + t u$, la condition $\overrightarrow{MH} \cdot u = 0$ donne
$$t = \frac{\overrightarrow{AM} \cdot u}{u \cdot u}.$$
Alors $M - H = \overrightarrow{AM} - t u$, et
$$d(M,\mathcal{D}) = MH = \sqrt{\|\overrightarrow{AM}\|^2 - \frac{(\overrightarrow{AM}\cdot u)^2}{\|u\|^2}}.$$
*Démonstration.* On a $\overrightarrow{MH} = \overrightarrow{MA} + \overrightarrow{AH} = -\overrightarrow{AM} + t u$, d'où, par le développement de la norme,
$$MH^2 = \|\overrightarrow{AM}\|^2 - 2t\,\overrightarrow{AM}\cdot u + t^2\|u\|^2 = \|\overrightarrow{AM}\|^2 - 2\frac{(\overrightarrow{AM}\cdot u)^2}{\|u\|^2} + \frac{(\overrightarrow{AM}\cdot u)^2}{\|u\|^2} = \|\overrightarrow{AM}\|^2 - \frac{(\overrightarrow{AM}\cdot u)^2}{\|u\|^2}.$$
De même que pour le plan, $H$ est le point de $\mathcal{D}$ le plus proche de $M$ : pour tout $N \in \mathcal{D}$, $MN^2 = MH^2 + HN^2 \ge MH^2$. On peut aussi retenir la formule $MH = \frac{\|\overrightarrow{AM} \wedge u\|}{\|u\|}$, démontrée dans l'approfondissement avec le produit vectoriel.

**Exemple résolu (distance d'un point à une droite).** $\mathcal{D}$ passe par $A(0;0;0)$ avec $u(1;1;0)$, et $M(1;0;1)$. Alors $\overrightarrow{AM} = (1;0;1)$, $\overrightarrow{AM}\cdot u = 1$, $\|u\|^2 = 2$, donc $t = \frac12$ et
$$H\left(\frac12\,;\,\frac12\,;\,0\right).$$
Puis $\overrightarrow{AM} = (1;0;1)$, $\|\overrightarrow{AM}\|^2 = 2$, et
$$MH^2 = 2 - \frac{1^2}{2} = \frac32, \qquad MH = \sqrt{\frac32} = \frac{\sqrt6}{2}.$$
Vérification directe : $M - H = \left(\frac12\,;\,-\frac12\,;\,1\right)$, de norme carrée $\frac14 + \frac14 + 1 = \frac32$, et $(M - H)\cdot u = \frac12 - \frac12 + 0 = 0$.

**Distance entre deux plans parallèles.** Si $\mathcal{P}$ et $\mathcal{P}'$ sont parallèles, leur distance est la distance d'un point quelconque de l'un à l'autre : elle ne dépend pas du point choisi, car les deux plans sont parallèles. Pour $\mathcal{P} : ax+by+cz+d=0$ et $\mathcal{P}' : ax+by+cz+d'=0$ (même vecteur normal), la distance vaut
$$d(\mathcal{P},\mathcal{P}') = \frac{|d' - d|}{\sqrt{a^2+b^2+c^2}}.$$
*Exemple.* $\mathcal{P}_1 : x + y + z - 1 = 0$ et $\mathcal{P}_2 : 2x + 2y + 2z + 3 = 0$, que l'on réécrit $\mathcal{P}_2 : x + y + z + \frac32 = 0$. La distance est
$$\frac{\left|\frac32 - (-1)\right|}{\sqrt{1+1+1}} = \frac{\frac52}{\sqrt3} = \frac{5\sqrt3}{6}.$$

> **Deux formules à ne jamais confondre.** Pour un plan, le dénominateur est la norme du vecteur normal : $\sqrt{a^2+b^2+c^2}$. Pour une droite, le paramètre de projection est le produit scalaire $\overrightarrow{AM}\cdot u$ divisé par $\|u\|^2$ : c'est $\|u\|^2$ qui apparaît au dénominateur, pas $\|u\|$.`,
      },
      {
        title: "8. Sphères dans l'espace",
        body: r`**Définition.** Soit $\Omega(a;b;c)$ un point et $R > 0$ un réel. La **sphère** $\mathcal{S}$ de centre $\Omega$ et de rayon $R$ est l'ensemble des points $M(x;y;z)$ tels que
$$\Omega M = R \iff (x-a)^2 + (y-b)^2 + (z-c)^2 = R^2.$$
Une sphère est une **surface** : elle est vide à l'intérieur. La **boule** de centre $\Omega$ et de rayon $R$ est l'ensemble des points tels que $\Omega M \le R$. Le rayon $R$ est strictement positif ; l'équation $\Omega M = R$ s'écrit aussi $\|\overrightarrow{\Omega M}\|^2 = R^2$.

**Équation développée et reconnaissance.** En développant, l'équation de la sphère devient
$$x^2 + y^2 + z^2 - 2ax - 2by - 2cz + (a^2+b^2+c^2 - R^2) = 0.$$
Plus généralement, une équation de la forme
$$x^2 + y^2 + z^2 + \alpha x + \beta y + \gamma z + \delta = 0$$
définit, lorsque $R^2 := \frac{\alpha^2+\beta^2+\gamma^2}{4} - \delta$ est strictement positif, la sphère de centre $\Omega\left(-\frac{\alpha}{2}\,;\,-\frac{\beta}{2}\,;\,-\frac{\gamma}{2}\right)$ et de rayon $R = \sqrt{\frac{\alpha^2+\beta^2+\gamma^2}{4} - \delta}$. On reconnaît le centre par la règle « on divise par $-2$ les coefficients de $x$, $y$, $z$ » (ou par la forme canonique : $(x-a)^2 = x^2 - 2ax + a^2$).

Trois situations sont possibles pour l'équation $x^2+y^2+z^2+\alpha x+\beta y+\gamma z+\delta = 0$ :
- si $R^2 > 0$, c'est une sphère de rayon $R$ ;
- si $R^2 = 0$, l'ensemble des points se réduit au seul point $\Omega$ (sphère de rayon nul, dégénérée) ;
- si $R^2 < 0$, l'ensemble est vide.
De plus, les coefficients de $x^2$, $y^2$, $z^2$ doivent être égaux et non nuls : $x^2 + y^2 + 2z^2 - 1 = 0$ n'est pas l'équation d'une sphère.

**Exemple résolu (reconnaître une sphère).** Soit $\mathcal{S} : x^2 + y^2 + z^2 - 2x - 4y + 2z - 3 = 0$. On a $\alpha = -2$, $\beta = -4$, $\gamma = 2$, $\delta = -3$, donc le centre est
$$\Omega\left(-\frac{-2}{2}\,;\,-\frac{-4}{2}\,;\,-\frac{2}{2}\right) = (1\,;\,2\,;\,-1).$$
Le rayon vérifie
$$R^2 = \frac{(-2)^2 + (-4)^2 + 2^2}{4} - (-3) = \frac{4 + 16 + 4}{4} + 3 = 6 + 3 = 9,$$
donc $R = 3$. Vérification par la forme canonique : $(x-1)^2 - 1 + (y-2)^2 - 4 + (z+1)^2 - 1 - 3 = (x-1)^2 + (y-2)^2 + (z+1)^2 - 9$, ce qui redonne bien $(x-1)^2 + (y-2)^2 + (z+1)^2 = 9$.

**Intersection d'une sphère et d'un plan.** Soit $\mathcal{S}$ de centre $\Omega$ et de rayon $R$, et $\mathcal{P}$ un plan. Notons $H$ le projeté orthogonal de $\Omega$ sur $\mathcal{P}$ et $d = \Omega H = d(\Omega,\mathcal{P})$. Pour tout point $M \in \mathcal{P}$, le triangle $\Omega H M$ est rectangle en $H$ (car $\overrightarrow{\Omega H}$ est normal à $\mathcal{P}$ et $\overrightarrow{HM}$ est un vecteur de $\mathcal{P}$), donc
$$\Omega M^2 = \Omega H^2 + HM^2 = d^2 + HM^2.$$
Ainsi $M \in \mathcal{S} \cap \mathcal{P}$ si et seulement si $HM^2 = R^2 - d^2$. Trois cas :
- si $d > R$, alors $R^2 - d^2 < 0$ : l'intersection est **vide** ;
- si $d = R$, alors $HM = 0$ : l'intersection est le **point unique** $H$ ; on dit que le plan est **tangent** à la sphère en $H$ ;
- si $d < R$, l'intersection est le **cercle** de centre $H$, de rayon $r = \sqrt{R^2 - d^2}$, situé dans le plan $\mathcal{P}$.

*Exemple résolu (plan tangent).* $\mathcal{S}$ de centre $\Omega(1;1;1)$ et de rayon $R = \sqrt3$, et $\mathcal{P} : x + y + z = 0$. La distance de $\Omega$ à $\mathcal{P}$ est
$$d = \frac{|1+1+1|}{\sqrt{1+1+1}} = \frac{3}{\sqrt3} = \sqrt3 = R.$$
Le plan est tangent. Le projeté $H$ s'obtient avec $t = -\frac{f(\Omega)}{\|\vec n\|^2} = -\frac{3}{3} = -1$ et $\vec n(1;1;1)$ : $H = (1-1\,;\,1-1\,;\,1-1) = (0;0;0)$. Le point de tangence est donc l'origine $O$, qui appartient bien à $\mathcal{P}$ et vérifie $\Omega O = \sqrt3 = R$.

*Exemple résolu (cercle d'intersection).* $\mathcal{S}$ de centre $\Omega(1;2;-1)$ et de rayon $R = 3$ (celle de l'exemple précédent), et $\mathcal{P} : x + y + z - 1 = 0$. On a
$$d = \frac{|1 + 2 - 1 - 1|}{\sqrt3} = \frac{1}{\sqrt3} < 3.$$
L'intersection est donc un cercle de rayon $r = \sqrt{9 - \frac13} = \sqrt{\frac{26}{3}}$. Son centre est le projeté $H = \Omega - \frac{1}{3}(1;1;1) = \left(\frac23\,;\,\frac53\,;\,-\frac43\right)$ ; vérification : $\frac23 + \frac53 - \frac43 - 1 = 1 - 1 = 0$.

**Sphère et repère.** L'équation $\Omega M = R$ se prête bien au calcul de distances, mais aussi à des problèmes de lieu : par exemple, l'ensemble des points $M$ tels que $MA^2 + MB^2 = k$ (avec $k$ assez grand) est une sphère de centre le milieu de $[AB]$ ; en effet, avec $I$ milieu de $[AB]$ et $\overrightarrow{IA} = -\overrightarrow{IB}$, le développement donne $MA^2 + MB^2 = 2MI^2 + \frac12 AB^2$. Ce type de réduction (théorème de la médiane dans l'espace) revient dans les DS des grands lycées.

> **À retenir.** Le rayon est $R = \sqrt{\frac{\alpha^2+\beta^2+\gamma^2}{4} - \delta}$, jamais $\frac{\alpha^2+\beta^2+\gamma^2}{4} - \delta$ lui-même. Une équation du type $(x-a)^2+(y-b)^2+(z-c)^2 = -4$ n'a pas de solution : il n'existe pas de sphère de rayon imaginaire.`,
      },
      {
        title: "Erreurs fréquentes et pièges",
        body: r`- **Confondre vecteur directeur et vecteur normal.** Une droite est portée par un vecteur directeur ; un plan est caractérisé par un vecteur normal. Dans l'équation $ax+by+cz+d=0$ d'un plan, $\vec n(a;b;c)$ est normal au plan, pas directeur d'une droite du plan. Dire qu'une droite de directeur $u$ est orthogonale au plan revient à dire que $u$ et $\vec n$ sont colinéaires, et non que $u \cdot \vec n = 0$.
- **Croire que $u \cdot \vec n = 0$ signifie « pas d'intersection ».** Si $u \cdot \vec n = 0$, la droite est parallèle à la direction du plan, mais elle peut être **contenue** dans le plan (si un de ses points appartient au plan) ou strictement parallèle (sinon). Il faut toujours tester un point.
- **Croire que $u \cdot \vec n \ne 0$ signifie « droite orthogonale au plan ».** Cela signifie seulement que la droite **coupe** le plan en un point unique. Elle est orthogonale au plan seulement si $u$ et $\vec n$ sont colinéaires.
- **Oublier le terme constant dans l'équation d'un plan.** À partir de $A$ et $\vec n$, on écrit $a(x-x_A)+b(y-y_A)+c(z-z_A)=0$, puis on développe pour trouver $d = -(ax_A+by_A+cz_A)$. Écrire directement $ax+by+cz=0$ donne le plan parallèle passant par $O$, pas le plan demandé.
- **Croire que deux plans parallèles sont confondus.** Attention au piège : les plans $x + y + z - 1 = 0$ et $2x + 2y + 2z - 2 = 0$ sont **confondus**, car la seconde équation est exactement $2$ fois la première (normaux proportionnels de rapport $2$ **et** constantes proportionnelles de rapport $2$ : $-2 = 2 \times (-1)$). En revanche $x + y + z - 1 = 0$ et $2x + 2y + 2z - 4 = 0$ sont **strictement parallèles**, car les normaux sont colinéaires (rapport $2$) mais $-4 \ne 2 \times (-1)$. Pour deux plans de normaux colinéaires, il faut vérifier **aussi** la proportionnalité des constantes.
- **Écrire $ax+by+cz+d=0$ sans condition sur les coefficients.** Si $a=b=c=0$, l'équation devient $d=0$ : soit tout l'espace (si $d=0$), soit l'ensemble vide (si $d \ne 0$), jamais un plan. Un vecteur normal est toujours non nul.
- **Ne pas vérifier que le même paramètre $t$ fonctionne pour les trois coordonnées.** Pour tester $M \in \mathcal{D}$, on résout chaque équation coordonnée par coordonnée : si une équation impose $t = 1$ et une autre $t = 2$, le point n'est pas sur la droite, même si les deux équations ont une solution séparément.
- **Confondre orthogonal et perpendiculaire.** Deux droites sont orthogonales si leurs vecteurs directeurs le sont ; elles sont perpendiculaires si elles sont de plus sécantes. Des arêtes opposées d'un cube donnent deux droites orthogonales non perpendiculaires.
- **Écrire que deux droites qui ne se coupent pas sont parallèles.** Dans l'espace, c'est faux : elles peuvent être non coplanaires. Le test est : résoudre le système ; si aucune solution et que les vecteurs directeurs ne sont pas colinéaires, les droites sont non coplanaires.
- **Se tromper dans la formule de distance d'un point à un plan.** Le dénominateur est $\sqrt{a^2+b^2+c^2}$ et non $a^2+b^2+c^2$ ; le numérateur est une **valeur absolue**. Exemple : pour $M(0;0;0)$ et $x+y+z-1=0$, la distance est $\frac{|-1|}{\sqrt3} = \frac{\sqrt3}{3}$, positive et inférieure à $1$.
- **Choisir le mauvais vecteur dans la distance d'un point à une droite.** On projette le vecteur $\overrightarrow{AM}$ sur le vecteur directeur $u$ : $t = \frac{\overrightarrow{AM}\cdot u}{\|u\|^2}$. Prendre $\frac{\overrightarrow{AM}\cdot u}{\|u\|}$ donne une longueur, pas un paramètre, et fausse le point $H$.
- **Mal lire le rayon d'une sphère.** L'équation $(x-a)^2+(y-b)^2+(z-c)^2 = 9$ donne $R = 3$, pas $R = 9$. Dans la forme développée, le centre est $\left(-\frac{\alpha}{2};-\frac{\beta}{2};-\frac{\gamma}{2}\right)$ et non $\left(\frac{\alpha}{2};\frac{\beta}{2};\frac{\gamma}{2}\right)$.
- **Oublier le signe de $\delta$ dans la reconnaissance d'une sphère.** On a $R^2 = \frac{\alpha^2+\beta^2+\gamma^2}{4} - \delta$ : si $\delta = -3$, on ajoute $3$. Et si $R^2 < 0$, l'ensemble est vide : on ne « prend pas la racine d'un nombre négatif ».
- **Dire qu'un plan est tangent à une sphère dès qu'il a un point commun.** Un plan peut couper la sphère en un cercle (une infinité de points). La tangence correspond exactement à $d(\Omega,\mathcal{P}) = R$.

> **Réflexe de relecture.** Pour chaque question de géométrie dans l'espace, vérifie que tu as : (1) nommé l'objet (plan, droite, sphère) et son équation ; (2) écrit l'ensemble des points sous forme d'équivalence ; (3) résolu le système ou appliqué la formule avec ses hypothèses ; (4) conclu sur la position relative ou la valeur exacte.`,
      },
      {
        title: "Approfondissement — niveau grands lycées (LLG / Henry-IV)",
        kind: "approfondissement",
        body: r`Les compléments qui suivent dépassent le programme strict de Terminale spécialité, mais ils sont classiques dans les DS des grands lycées, aux concours et en classes préparatoires. Ils sont **entièrement démontrés** : il faut savoir les reproduire et les utiliser pour vérifier un résultat du cours, jamais les invoquer sans preuve.

**A. Déterminant et coplanarité.** Pour $u(a;b;c)$, $v(d;e;f)$, $w(g;h;i)$, on appelle **déterminant** des trois vecteurs le réel
$$\det(u,v,w) = a(ei - fh) - b(di - fg) + c(dh - eg).$$
C'est le volume algébrique du parallélépipède construit sur $u$, $v$, $w$ ; on vérifie directement, par développement, que $\det(u,v,w) = \det(v,w,u) = \det(w,u,v)$ et qu'échanger deux vecteurs change le signe. En particulier, si deux vecteurs sont égaux (ou colinéaires), le déterminant est nul ; et si $w = \alpha u + \beta v$, alors par linéarité
$$\det(u,v,w) = \alpha\det(u,v,u) + \beta\det(u,v,v) = 0.$$

**Théorème (critère de coplanarité).** Si $u$ et $v$ ne sont pas colinéaires, alors
$$u, v, w \text{ sont coplanaires} \iff \det(u,v,w) = 0.$$
*Démonstration du sens réciproque.* Supposons $u$ et $v$ non colinéaires et $\det(u,v,w) = 0$. Les trois nombres $\Delta_{ab} = ae - bd$, $\Delta_{ac} = af - cd$, $\Delta_{bc} = bf - ce$ ne peuvent pas être tous nuls, sinon $u$ et $v$ seraient proportionnels. En effet, si $u \ne 0$ et $a \ne 0$ : lorsque $d \ne 0$, les égalités $\Delta_{ab} = 0$ et $\Delta_{ac} = 0$ donnent $b = \frac{ae}{d}$, $c = \frac{af}{d}$, d'où $v = \frac{d}{a}u$ ; lorsque $d = 0$, elles donnent $e = 0$ puis $f = 0$, d'où $v = 0$. Les cas $a = 0$ (on utilise $b$ ou $c$, non nul) sont identiques, et le cas $u = 0$ est immédiat. Supposons par exemple $\Delta_{ab} \ne 0$ (les autres cas s'obtiennent en permutant les coordonnées). Posons
$$\alpha = \frac{ge - dh}{\Delta_{ab}}, \qquad \beta = \frac{ah - bg}{\Delta_{ab}}.$$
Alors, par construction (règle de Cramer pour le système des deux premières coordonnées), $a\alpha + d\beta = g$ et $b\alpha + e\beta = h$. Pour la troisième coordonnée, réduisons au même dénominateur :
$$c\alpha + f\beta = \frac{c(ge - dh) + f(ah - bg)}{\Delta_{ab}} = \frac{g(ce - bf) + h(af - cd)}{\Delta_{ab}}.$$
Or la condition $\det(u,v,w) = 0$ s'écrit
$$i(ae - bd) - h(af - cd) + g(bf - ce) = 0, \qquad \text{soit} \qquad i\,\Delta_{ab} = h(af - cd) + g(ce - bf).$$
On obtient donc $c\alpha + f\beta = i$, c'est-à-dire $w = \alpha u + \beta v$. D'après la section 2, $u$, $v$, $w$ sont coplanaires. Le sens direct a été vu ci-dessus. Le critère est donc démontré.

*Exemple.* $u(1;1;0)$, $v(1;0;1)$, $w(2;1;1)$ : $\det(u,v,w) = 1(0 \cdot 1 - 1 \cdot 1) - 1(1 \cdot 1 - 1 \cdot 2) + 0 = -1 - (-1) = 0$ : coplanaires (en fait $w = u + v$). Avec $w'(2;1;2)$ : $\det(u,v,w') = 1(0 \cdot 2 - 1 \cdot 1) - 1(1 \cdot 2 - 1 \cdot 2) = -1 \ne 0$ : non coplanaires.

**B. Produit vectoriel.** Pour $u(a;b;c)$ et $v(d;e;f)$, on pose
$$u \wedge v = (bf - ce\,;\,cd - af\,;\,ae - bd).$$
**Propriété 1.** $u \wedge v$ est orthogonal à $u$ et à $v$. En effet,
$$u \cdot (u \wedge v) = a(bf - ce) + b(cd - af) + c(ae - bd) = abf - ace + bcd - abf + ace - bcd = 0,$$
et le calcul pour $v$ est analogue. De plus $u \wedge v = 0$ si et seulement si $u$ et $v$ sont colinéaires (ce point sera justifié par l'identité de Lagrange de la propriété 3).

**Propriété 2.** Si $u$ et $v$ ne sont pas colinéaires, $u \wedge v$ est un vecteur normal au plan dirigé par $u$ et $v$. C'est donc l'outil idéal pour trouver une équation cartésienne de plan définie par trois points : avec $A(1;0;0)$, $B(0;1;0)$, $C(0;0;1)$, on a $\overrightarrow{AB} = (-1;1;0)$, $\overrightarrow{AC} = (-1;0;1)$, d'où
$$\overrightarrow{AB} \wedge \overrightarrow{AC} = (1 \cdot 1 - 0 \cdot 0\,;\,0 \cdot (-1) - (-1) \cdot 1\,;\,(-1) \cdot 0 - 1 \cdot (-1)) = (1\,;\,1\,;\,1),$$
ce qui redonne le vecteur normal de la section 4 sans résoudre de système.

**Propriété 3 (norme et aire).** Pour $u$ et $v$ non nuls, faisant un angle $\theta$,
$$\|u \wedge v\| = \|u\|\,\|v\|\sin\theta,$$
et $\|u \wedge v\|$ est l'aire du parallélogramme construit sur $u$ et $v$. *Démonstration.* On vérifie par développement l'identité de Lagrange :
$$\|u \wedge v\|^2 + (u \cdot v)^2 = \|u\|^2\|v\|^2.$$
Comme $\|u\|^2\|v\|^2 - (u\cdot v)^2 = \|u\|^2\|v\|^2(1 - \cos^2\theta) = \|u\|^2\|v\|^2\sin^2\theta$ et que $\sin\theta \ge 0$ sur $[0;\pi]$, on obtient la formule. L'aire du parallélogramme est base fois hauteur, soit $\|u\|\,\|v\|\sin\theta$.

**Propriété 4 (lien avec le déterminant).** Pour tous vecteurs $u$, $v$, $w$,
$$\det(u,v,w) = (u \wedge v) \cdot w = (v \wedge w) \cdot u = (w \wedge u) \cdot v.$$
*Vérification.* $(u \wedge v)\cdot w = (bf - ce)g + (cd - af)h + (ae - bd)i = a(ei - fh) - b(di - fg) + c(dh - eg) = \det(u,v,w)$.

**Propriété 5 (direction de l'intersection de deux plans).** Si $\mathcal{P}$ et $\mathcal{P}'$ de normaux $n$ et $n'$ ne sont pas parallèles, ils se coupent suivant une droite de vecteur directeur $n \wedge n'$. En effet $n \wedge n'$ est orthogonal à $n$ et à $n'$, donc ses vecteurs sont orthogonaux aux normaux des deux plans : c'est une direction commune aux deux plans. *Exemple.* $n(1;1;1)$ et $n'(1;-1;2)$ : $n \wedge n' = (1 \cdot 2 - 1 \cdot (-1)\,;\,1 \cdot 1 - 1 \cdot 2\,;\,1 \cdot (-1) - 1 \cdot 1) = (3;-1;-2)$, colinéaire à $(-3;1;2)$, le vecteur directeur trouvé à la section 6.

**C. Distance d'un point à une droite par le produit vectoriel.** Soit $\mathcal{D}$ passant par $A$ de directeur $u \ne 0$, et $M$ un point. Alors
$$d(M,\mathcal{D}) = \frac{\|\overrightarrow{AM} \wedge u\|}{\|u\|}.$$
*Démonstration.* Le parallélogramme construit sur $\overrightarrow{AM}$ et $u$ a pour base $\|u\|$ et pour hauteur la distance de $M$ à la droite $\mathcal{D}$ ; son aire vaut donc $\|u\|\,d(M,\mathcal{D})$. D'après la propriété 3, cette aire vaut aussi $\|\overrightarrow{AM} \wedge u\|$. On divise par $\|u\| > 0$.

*Exemple.* $A(0;0;0)$, $u(1;1;0)$, $M(1;0;1)$. $\overrightarrow{AM} \wedge u = (1;0;1) \wedge (1;1;0) = (0\cdot 0 - 1\cdot 1\,;\,1 \cdot 1 - 1 \cdot 0\,;\,1 \cdot 1 - 0 \cdot 1) = (-1;1;1)$, de norme $\sqrt3$. Donc $d(M,\mathcal{D}) = \frac{\sqrt3}{\sqrt2} = \sqrt{\frac32} = \frac{\sqrt6}{2}$, comme à la section 7.

**D. Distance entre deux droites non coplanaires.** Soit $\mathcal{D}$ passant par $A$ de directeur $u$, et $\mathcal{D}'$ passant par $B$ de directeur $v$, avec $u$ et $v$ non colinéaires. Alors $u \wedge v \ne 0$ et
$$d(\mathcal{D},\mathcal{D}') = \frac{|\overrightarrow{AB} \cdot (u \wedge v)|}{\|u \wedge v\|}.$$
*Démonstration.* Notons $w_0 = u \wedge v$. Pour tout point $M = A + t u$ de $\mathcal{D}$ et tout point $M' = B + s v$ de $\mathcal{D}'$,
$$\overrightarrow{MM'} = \overrightarrow{AB} + s v - t u.$$
Comme $u \cdot w_0 = v \cdot w_0 = 0$, on a $\overrightarrow{MM'} \cdot w_0 = \overrightarrow{AB} \cdot w_0$. L'inégalité de Cauchy-Schwarz donne
$$|\overrightarrow{AB}\cdot w_0| = |\overrightarrow{MM'}\cdot w_0| \le MM'\,\|w_0\|, \qquad \text{d'où} \qquad MM' \ge \frac{|\overrightarrow{AB}\cdot w_0|}{\|w_0\|}.$$
Reste à voir que l'égalité est atteinte. Elle l'est si $\overrightarrow{MM'}$ est colinéaire à $w_0$, c'est-à-dire si $\overrightarrow{MM'} \cdot u = 0$ et $\overrightarrow{MM'} \cdot v = 0$. Or ces deux conditions forment un système linéaire en $(s,t)$ :
$$\begin{cases} v \cdot u\,s - \|u\|^2 t = -\overrightarrow{AB}\cdot u \\ \|v\|^2 s - u\cdot v\,t = -\overrightarrow{AB}\cdot v \end{cases}$$
dont le déterminant est $\|u\|^2\|v\|^2 - (u\cdot v)^2 = \|u\wedge v\|^2 \ne 0$ (identité de Lagrange et propriété 3) : il admet donc une unique solution $(s;t)$. Pour les points correspondants, $\overrightarrow{MM'}$ est orthogonal à $u$ et à $v$, donc colinéaire à $w_0$ (les vecteurs orthogonaux à la fois à $u$ et à $v$ forment la droite $\mathbb{R}w_0$), et l'égalité est atteinte. La distance est bien le minimum trouvé. Le segment $[MM']$ est la **perpendiculaire commune** aux deux droites.

*Exemple.* $\mathcal{D}_1 : (t;0;0)$ (point $A(0;0;0)$, directeur $u(1;0;0)$) et $\mathcal{D}_2 : (0;1+s;1)$ (point $B(0;1;1)$, directeur $v(0;1;0)$). On a $u \wedge v = (0;0;1)$, $\overrightarrow{AB} = (0;1;1)$, donc $|\overrightarrow{AB}\cdot(u\wedge v)| = |1| = 1$ et $d(\mathcal{D}_1,\mathcal{D}_2) = \frac11 = 1$.

**E. Plan médiateur d'un segment.** L'ensemble des points $M$ équidistants de $A$ et $B$ ($A \ne B$) est le **plan médiateur** du segment $[AB]$ : c'est le plan passant par le milieu $I$ de $[AB]$ et de vecteur normal $\overrightarrow{AB}$. *Démonstration.* $MA^2 - MB^2 = \left(\overrightarrow{MI} + \overrightarrow{IA}\right)^2 - \left(\overrightarrow{MI} + \overrightarrow{IB}\right)^2$ et $\overrightarrow{IB} = -\overrightarrow{IA}$, donc
$$MA^2 - MB^2 = 4\,\overrightarrow{MI}\cdot\overrightarrow{IA} = 2\,\overrightarrow{IM}\cdot\overrightarrow{AB}.$$
En effet $\overrightarrow{MI} = -\overrightarrow{IM}$ et $\overrightarrow{IA} = -\frac12\overrightarrow{AB}$, puisque $I$ est le milieu de $[AB]$. Ainsi $MA = MB \iff 2\,\overrightarrow{IM}\cdot\overrightarrow{AB} = 0 \iff \overrightarrow{IM}$ est orthogonal à $\overrightarrow{AB}$, ce qui est l'équation du plan passant par $I$ de vecteur normal $\overrightarrow{AB}$. *Exemple.* $A(1;0;0)$, $B(0;1;0)$ : le plan médiateur passe par $I\left(\frac12;\frac12;0\right)$ et a pour normal $\overrightarrow{AB} = (-1;1;0)$, d'où $-(x - \frac12) + (y - \frac12) = 0$, soit $x - y = 0$.

> **Conseil de travail.** Ces compléments ne remplacent pas les définitions du cours : le déterminant sert à **tester** la coplanarité, le produit vectoriel à **fabriquer** un vecteur normal ou une direction d'intersection. Le jour du DS, si tu utilises $\wedge$, définis-le en une ligne ou vérifie le résultat par le produit scalaire, comme dans les exemples ci-dessus.`,
      },
      {
        title: "Formulaire — l'essentiel à connaître par cœur",
        kind: "formulaire",
        body: r`**Repérage dans un repère orthonormé**
- $\overrightarrow{AB} = (x_B - x_A\,;\,y_B - y_A\,;\,z_B - z_A)$ (extrémité moins origine).
- $AB = \sqrt{(x_B-x_A)^2 + (y_B-y_A)^2 + (z_B-z_A)^2}$.
- Milieu de $[AB]$ : $\left(\frac{x_A+x_B}{2}\,;\,\frac{y_A+y_B}{2}\,;\,\frac{z_A+z_B}{2}\right)$.
- Norme : $\|u\| = \sqrt{x^2+y^2+z^2}$ pour $u(x;y;z)$.

**Vecteurs, colinéarité, coplanarité**
- $u$ et $v$ colinéaires $\iff \exists \lambda \in \mathbb{R},\ v = \lambda u$ (ou $u = \lambda v$).
- En coordonnées, si $u(a;b;c) \ne 0$ : $v = \lambda u$ avec $\lambda = \frac{a'}{a}$ (si $a \ne 0$).
- $u$, $v$, $w$ coplanaires (avec $u$, $v$ non colinéaires) $\iff \exists \alpha,\beta \in \mathbb{R},\ w = \alpha u + \beta v$.
- Déterminant : $\det(u,v,w) = a(ei-fh) - b(di-fg) + c(dh-eg)$ ; coplanaires $\iff \det(u,v,w) = 0$.
- Produit vectoriel : $u \wedge v = (bf-ce\,;\,cd-af\,;\,ae-bd)$ ; $u \wedge v$ est normal au plan dirigé par $u$ et $v$.
- $\det(u,v,w) = (u \wedge v)\cdot w$ ; $\|u \wedge v\| = \|u\|\|v\|\sin\theta$.

**Droite de l'espace**
- $\mathcal{D}$ passe par $A(x_A;y_A;z_A)$ et a pour directeur $u(a;b;c) \ne 0$ :
$$\begin{cases} x = x_A + at \\ y = y_A + bt \\ z = z_A + ct \end{cases}, \quad t \in \mathbb{R}.$$
- $M \in \mathcal{D} \iff \exists t \in \mathbb{R},\ \overrightarrow{AM} = t u$ (même $t$ pour les trois coordonnées).
- Droite $(AB)$ : point $A$, directeur $\overrightarrow{AB}$.
- Deux droites sont parallèles $\iff$ leurs vecteurs directeurs sont colinéaires.

**Plan de l'espace**
- Plan par $A$ et vecteurs non colinéaires $u$, $v$ : $M \in \mathcal{P} \iff \exists s,t \in \mathbb{R},\ \overrightarrow{AM} = s u + t v$.
- $\vec n(a;b;c) \ne 0$ normal à $\mathcal{P}$ $\iff \vec n$ orthogonal à deux vecteurs non colinéaires de $\mathcal{P}$.
- Équation cartésienne : $ax + by + cz + d = 0$, de vecteur normal $\vec n(a;b;c)$, avec $d = -(ax_A+by_A+cz_A)$ si $A \in \mathcal{P}$.
- Forme point-normal : $a(x-x_A) + b(y-y_A) + c(z-z_A) = 0$.
- Plan passant par $O$ : $ax + by + cz = 0$.
- Pour trouver $\vec n$ à partir de $u$ et $v$ : résoudre $u \cdot \vec n = 0$ et $v \cdot \vec n = 0$, choisir une solution non nulle.
- Plans parallèles $\iff$ normaux colinéaires ; confondus $\iff$ les quatre coefficients $(a;b;c;d)$ sont proportionnels.

**Produit scalaire**
- $u \cdot v = xx' + yy' + zz'$ ; $\|u\|^2 = u \cdot u = x^2+y^2+z^2$.
- Symétrie, linéarité ; $\|u+v\|^2 = \|u\|^2 + 2u\cdot v + \|v\|^2$ ; $\|u-v\|^2 = \|u\|^2 - 2u\cdot v + \|v\|^2$.
- $u \cdot v = \frac12\left(\|u+v\|^2 - \|u\|^2 - \|v\|^2\right) = \frac14\left(\|u+v\|^2 - \|u-v\|^2\right)$.
- $u \perp v \iff u \cdot v = 0$.
- Cauchy-Schwarz : $|u \cdot v| \le \|u\|\,\|v\|$, égalité $\iff u$ et $v$ colinéaires.
- Inégalité triangulaire : $\|u+v\| \le \|u\| + \|v\|$.
- Angle : $\cos\theta = \frac{u\cdot v}{\|u\|\,\|v\|}$ pour $u, v \ne 0$.

**Orthogonalité et parallélisme (droite et plan)**
- $\mathcal{D} \perp \mathcal{P} \iff u$ et $\vec n$ colinéaires.
- $\mathcal{D}$ parallèle à $\mathcal{P}$ ou contenue dans $\mathcal{P} \iff u \cdot \vec n = 0$.
- Deux droites orthogonales $\iff$ directeurs orthogonaux ; perpendiculaires $\iff$ orthogonales et sécantes.
- Deux plans perpendiculaires $\iff$ normaux orthogonaux (ils sont alors sécants).

**Positions relatives**
- Deux plans : normaux colinéaires $\Rightarrow$ parallèles (confondus ou strictement) ; sinon sécants suivant une droite.
- Droite $\mathcal{D}(A,u)$ et plan $\mathcal{P} : ax+by+cz+d=0$ : poser $\alpha = u \cdot \vec n = ap+bq+cr$ et $\beta = ax_A+by_A+cz_A+d$.
  - $\alpha \ne 0$ : un unique point d'intersection, pour $t = -\frac{\beta}{\alpha}$.
  - $\alpha = 0$ et $\beta = 0$ : $\mathcal{D} \subset \mathcal{P}$.
  - $\alpha = 0$ et $\beta \ne 0$ : $\mathcal{D}$ strictement parallèle à $\mathcal{P}$.
- Deux droites : directeurs colinéaires $\Rightarrow$ parallèles (confondues ou strictement) ; sinon sécantes si le système en $(t;s)$ a une solution, non coplanaires sinon.

**Distances**
- Distance de $M(x_0;y_0;z_0)$ à $\mathcal{P} : ax+by+cz+d=0$ :
$$d(M,\mathcal{P}) = \frac{|ax_0+by_0+cz_0+d|}{\sqrt{a^2+b^2+c^2}}.$$
- Projeté orthogonal $H$ de $M$ sur $\mathcal{P}$ : $H = M + t\vec n$ avec $t = -\frac{ax_0+by_0+cz_0+d}{a^2+b^2+c^2}$.
- Distance de $M$ à la droite $\mathcal{D}(A,u)$ : $t = \frac{\overrightarrow{AM}\cdot u}{\|u\|^2}$, $H = A + t u$, et
$$d(M,\mathcal{D}) = \sqrt{\|\overrightarrow{AM}\|^2 - \frac{(\overrightarrow{AM}\cdot u)^2}{\|u\|^2}} = \frac{\|\overrightarrow{AM} \wedge u\|}{\|u\|}.$$
- Plans parallèles $ax+by+cz+d=0$ et $ax+by+cz+d'=0$ : distance $\frac{|d'-d|}{\sqrt{a^2+b^2+c^2}}$.
- Droites non coplanaires $\mathcal{D}(A,u)$, $\mathcal{D}'(B,v)$ : distance $\frac{|\overrightarrow{AB}\cdot(u\wedge v)|}{\|u\wedge v\|}$.

**Sphère**
- Sphère de centre $\Omega(a;b;c)$ et de rayon $R > 0$ : $(x-a)^2 + (y-b)^2 + (z-c)^2 = R^2$.
- Forme développée : $x^2+y^2+z^2 - 2ax - 2by - 2cz + a^2+b^2+c^2 - R^2 = 0$.
- Pour $x^2+y^2+z^2+\alpha x+\beta y+\gamma z+\delta = 0$ : centre $\left(-\frac{\alpha}{2};-\frac{\beta}{2};-\frac{\gamma}{2}\right)$, $R^2 = \frac{\alpha^2+\beta^2+\gamma^2}{4} - \delta$.
- Sphère et plan : $d = d(\Omega,\mathcal{P})$. Si $d > R$ : vide ; si $d = R$ : point de tangence $H$ ; si $d < R$ : cercle de centre $H$ et de rayon $\sqrt{R^2 - d^2}$.
- Plan médiateur de $[AB]$ : plan passant par le milieu $I$ de $[AB]$, de vecteur normal $\overrightarrow{AB}$ ; $MA = MB \iff \overrightarrow{IM}\cdot\overrightarrow{AB} = 0 \iff \overrightarrow{AM}\cdot\overrightarrow{AB} = \frac12 AB^2$.`,
      },
    ],
    methods: [
      {
        title: "Déterminer une équation cartésienne de plan",
        body: r`1. Lire les données : soit un point et un vecteur normal, soit un point et deux vecteurs directeurs non colinéaires (par exemple trois points non alignés $A$, $B$, $C$ avec $\overrightarrow{AB}$ et $\overrightarrow{AC}$).
2. S'il faut trouver un vecteur normal $\vec n(a;b;c)$, écrire le système $\vec n\cdot\overrightarrow{AB} = 0$, $\vec n\cdot\overrightarrow{AC} = 0$, puis choisir une solution non nulle.
3. Écrire l'équation point-normal : $a(x-x_A) + b(y-y_A) + c(z-z_A) = 0$.
4. Développer et réduire pour obtenir la forme $ax + by + cz + d = 0$.
5. Vérifier en remplaçant les coordonnées des points connus dans l'équation.

**Exemple.** Déterminer une équation du plan $(ABC)$ avec $A(2;-1;3)$, $B(1;0;1)$, $C(3;2;0)$.
On calcule $\overrightarrow{AB} = (-1;1;-2)$ et $\overrightarrow{AC} = (1;3;-3)$. Soit $\vec n(a;b;c)$ un vecteur normal :
$$\begin{cases} -a + b - 2c = 0 \\ a + 3b - 3c = 0 \end{cases}$$
La première donne $b = a + 2c$. En reportant dans la seconde : $a + 3a + 6c - 3c = 0$, soit $4a + 3c = 0$. En choisissant $a = 3$, on obtient $c = -4$ puis $b = 3 - 8 = -5$. Ainsi $\vec n(3;-5;-4)$. L'équation en $A$ est
$$3(x-2) - 5(y+1) - 4(z-3) = 0 \iff 3x - 6 - 5y - 5 - 4z + 12 = 0 \iff 3x - 5y - 4z + 1 = 0.$$
Vérification : $A$ donne $6 + 5 - 12 + 1 = 0$, $B$ donne $3 - 0 - 4 + 1 = 0$, $C$ donne $9 - 10 - 0 + 1 = 0$. L'équation cherchée est $3x - 5y - 4z + 1 = 0$.`,
      },
      {
        title: "Trouver un vecteur normal à un plan",
        body: r`1. Se donner deux vecteurs non colinéaires $u$ et $v$ du plan (par exemple $\overrightarrow{AB}$ et $\overrightarrow{AC}$ pour trois points non alignés).
2. Écrire que $\vec n(a;b;c)$ est orthogonal à $u$ et à $v$ : $u \cdot \vec n = 0$ et $v \cdot \vec n = 0$.
3. Résoudre le système homogène de deux équations à trois inconnues : fixer une inconnue (par exemple $c = 1$) si le pivot choisi est non nul, puis exprimer les deux autres en fonction de la troisième.
4. Choisir une solution simple et non nulle (multiplier pour éliminer les fractions).
5. Vérifier les deux produits scalaires.

**Exemple.** Trouver un vecteur normal au plan $(ABC)$ avec $A(1;2;0)$, $B(2;0;1)$, $C(0;1;3)$.
On a $\overrightarrow{AB} = (1;-2;1)$ et $\overrightarrow{AC} = (-1;-1;3)$. Soit $\vec n(a;b;c)$ :
$$\begin{cases} a - 2b + c = 0 \\ -a - b + 3c = 0 \end{cases}$$
En posant $c = 1$, il vient $a - 2b = -1$ et $-a - b = -3$. En additionnant : $-3b = -4$, donc $b = \frac43$, puis $a = -1 + 2b = \frac53$. Le vecteur $\vec n\left(\frac53;\frac43;1\right)$ convient ; en multipliant par $3$, on obtient $\vec n(5;4;3)$. Vérification : $(5;4;3)\cdot(1;-2;1) = 5 - 8 + 3 = 0$ et $(5;4;3)\cdot(-1;-1;3) = -5 - 4 + 9 = 0$. Un vecteur normal au plan est donc $(5;4;3)$ ; l'équation du plan serait $5(x-1) + 4(y-2) + 3z = 0$, soit $5x + 4y + 3z - 13 = 0$ (vérifiée par $B$ et $C$).`,
      },
      {
        title: "Étudier la position relative de deux plans",
        body: r`1. Lire les vecteurs normaux $\vec n(a;b;c)$ et $\vec n'(a';b';c')$ dans les équations des deux plans.
2. Tester la colinéarité : existe-t-il $\lambda \ne 0$ tel que $(a';b';c') = \lambda(a;b;c)$ ?
3. Si oui, comparer $d'$ et $\lambda d$. Égalité : les plans sont confondus. Inégalité : ils sont strictement parallèles.
4. Si non, les plans sont sécants suivant une droite. Résoudre le système des deux équations en prenant une coordonnée comme paramètre, puis écrire une représentation paramétrique de la droite et conclure.
5. Vérifier le vecteur directeur obtenu : il doit être orthogonal aux deux normaux.

**Exemple 1 (parallèles).** $\mathcal{P}_1 : 2x - y + 3z - 4 = 0$ et $\mathcal{P}_2 : -4x + 2y - 6z + 1 = 0$. Ici $\vec n_2 = -2\vec n_1$, avec $\lambda = -2$. Or $d_2 = 1$ tandis que $\lambda d_1 = -2 \times (-4) = 8$ : $d_2 \ne \lambda d_1$, donc $\mathcal{P}_1$ et $\mathcal{P}_2$ sont **strictement parallèles**.

**Exemple 2 (sécants).** $\mathcal{P}_1 : x + y + 2z = 1$ et $\mathcal{P}_2 : 2x - y + z = 0$. Les normaux $(1;1;2)$ et $(2;-1;1)$ ne sont pas colinéaires (si $(2;-1;1) = \lambda(1;1;2)$, alors $\lambda = 2$ d'après la première coordonnée, mais $-1 \ne 2$). Les plans sont donc sécants suivant une droite $\mathcal{D}$. Posons $z = t$ :
$$\begin{cases} x + y = 1 - 2t \\ 2x - y = -t \end{cases}$$
En additionnant : $3x = 1 - 3t$, d'où $x = \frac13 - t$, puis $y = 1 - 2t - x = \frac23 - t$. Ainsi
$$\begin{cases} x = \frac13 - t \\ y = \frac23 - t \\ z = t \end{cases}, \qquad t \in \mathbb{R}.$$
Le vecteur directeur $(-1;-1;1)$ est bien orthogonal à $(1;1;2)$ (somme $-1-1+2 = 0$) et à $(2;-1;1)$ (somme $-2+1+1 = 0$). Pour $t = 0$, le point $\left(\frac13;\frac23;0\right)$ appartient aux deux plans.`,
      },
      {
        title: "Étudier la position relative d'une droite et d'un plan",
        body: r`1. Écrire la droite $\mathcal{D}$ sous forme paramétrique ($A(x_A;y_A;z_A)$, vecteur directeur $u(p;q;r)$) et le plan $\mathcal{P} : ax + by + cz + d = 0$, de normal $\vec n(a;b;c)$.
2. Remplacer $x$, $y$, $z$ par $x_A + pt$, $y_A + qt$, $z_A + rt$ dans l'équation du plan.
3. Regrouper : on obtient $(u \cdot \vec n)\,t + \beta = 0$, avec $u \cdot \vec n = ap + bq + cr$ et $\beta = ax_A + by_A + cz_A + d$.
4. Si $u \cdot \vec n \ne 0$ : solution unique $t_0 = -\frac{\beta}{u \cdot \vec n}$, d'où le point d'intersection $A + t_0 u$.
5. Si $u \cdot \vec n = 0$ : si $\beta = 0$, la droite est contenue dans le plan ; si $\beta \ne 0$, elle est strictement parallèle au plan. Conclure clairement.

**Exemple.** $\mathcal{D} : x = 2 - t$, $y = 1 + 2t$, $z = 4t$ et $\mathcal{P} : 2x + y - z + 3 = 0$. On a $u(-1;2;4)$ et $\vec n(2;1;-1)$, donc $u \cdot \vec n = -2 + 2 - 4 = -4 \ne 0$. En substituant :
$$2(2 - t) + (1 + 2t) - 4t + 3 = 4 - 2t + 1 + 2t - 4t + 3 = 8 - 4t.$$
L'équation $8 - 4t = 0$ donne $t = 2$. Le point d'intersection est $I(2-2\,;\,1+4\,;\,8) = (0;5;8)$. Vérification : $2(0) + 5 - 8 + 3 = 0$.

**Variantes parallèles.** Avec le même plan et la direction $v(1;1;3)$, on a $v \cdot \vec n = 2 + 1 - 3 = 0$. La droite $\mathcal{D}' : x = 1 + t$, $y = 1 + t$, $z = 1 + 3t$ passe par $A'(1;1;1)$, pour lequel $\beta = 2 + 1 - 1 + 3 = 5 \ne 0$ : $\mathcal{D}'$ est strictement parallèle à $\mathcal{P}$. La droite $\mathcal{D}'' : x = t$, $y = t$, $z = 3 + 3t$ passe par $A''(0;0;3)$, pour lequel $\beta = 0 + 0 - 3 + 3 = 0$ : $\mathcal{D}''$ est contenue dans $\mathcal{P}$.`,
      },
      {
        title: "Calculer une distance d'un point à un plan et son projeté orthogonal",
        body: r`1. Vérifier que le plan a une équation $ax + by + cz + d = 0$ avec $(a;b;c) \ne (0;0;0)$, et lire $\vec n(a;b;c)$.
2. Calculer $f(M) = ax_0 + by_0 + cz_0 + d$ et $\|\vec n\| = \sqrt{a^2+b^2+c^2}$.
3. Conclure $d(M,\mathcal{P}) = \frac{|f(M)|}{\|\vec n\|}$ et simplifier la valeur exacte.
4. Pour le projeté $H$, calculer $t = -\frac{f(M)}{\|\vec n\|^2}$, puis $H = M + t\vec n$.
5. Vérifier que $H$ appartient au plan et que $MH = d(M,\mathcal{P})$.

**Exemple.** $M(2;-1;0)$ et $\mathcal{P} : x + 2y + 2z - 5 = 0$. Ici $\vec n(1;2;2)$ et $\|\vec n\| = \sqrt{1+4+4} = 3$. De plus
$$f(M) = 2 + 2(-1) + 2(0) - 5 = -5, \qquad d(M,\mathcal{P}) = \frac{|-5|}{3} = \frac53.$$
Pour le projeté : $t = -\frac{-5}{9} = \frac59$, donc
$$H = \left(2 + \frac59\,;\,-1 + \frac{10}{9}\,;\,0 + \frac{10}{9}\right) = \left(\frac{23}{9}\,;\,\frac19\,;\,\frac{10}{9}\right).$$
Vérification : $\frac{23}{9} + \frac29 + \frac{20}{9} - 5 = \frac{45}{9} - 5 = 0$. Le vecteur $\overrightarrow{MH} = \left(\frac59\,;\,\frac{10}{9}\,;\,\frac{10}{9}\right) = \frac59(1;2;2)$ a pour norme $\frac59 \times 3 = \frac53$ : le projeté est correct.`,
      },
      {
        title: "Calculer une distance d'un point à une droite",
        body: r`1. Identifier un point $A$ et un vecteur directeur $u$ de la droite $\mathcal{D}$, et le point $M$.
2. Calculer $\overrightarrow{AM}$ et le produit scalaire $\overrightarrow{AM}\cdot u$, ainsi que $\|u\|^2$.
3. En déduire le paramètre du projeté : $t = \frac{\overrightarrow{AM}\cdot u}{\|u\|^2}$, puis $H = A + t u$.
4. Calculer $MH$ directement (norme de $M - H$) ou par la formule $MH^2 = \|\overrightarrow{AM}\|^2 - \frac{(\overrightarrow{AM}\cdot u)^2}{\|u\|^2}$.
5. Vérifier que $(M - H)\cdot u = 0$.

**Exemple.** $\mathcal{D}$ passe par $A(1;1;0)$ de vecteur directeur $u(1;-1;1)$, et $M(0;2;1)$. On a $\overrightarrow{AM} = (-1;1;1)$, donc
$$\overrightarrow{AM}\cdot u = -1 - 1 + 1 = -1, \qquad \|u\|^2 = 1 + 1 + 1 = 3, \qquad t = -\frac13.$$
Le projeté est
$$H = A - \frac13 u = \left(1 - \frac13\,;\,1 + \frac13\,;\,0 - \frac13\right) = \left(\frac23\,;\,\frac43\,;\,-\frac13\right).$$
Alors $M - H = \left(-\frac23\,;\,\frac23\,;\,\frac43\right)$, de norme carrée $\frac49 + \frac49 + \frac{16}{9} = \frac{24}{9} = \frac83$. Ainsi
$$d(M,\mathcal{D}) = \sqrt{\frac83} = \frac{2\sqrt6}{3}.$$
Contrôle par la formule : $\|\overrightarrow{AM}\|^2 = 3$ et $\frac{(\overrightarrow{AM}\cdot u)^2}{\|u\|^2} = \frac13$, d'où $MH^2 = 3 - \frac13 = \frac83$. Contrôle d'orthogonalité : $(M - H)\cdot u = -\frac23 - \frac23 + \frac43 = 0$, donc $H$ est bien le projeté orthogonal de $M$ sur $\mathcal{D}$.`,
      },
      {
        title: "Reconnaître une sphère et étudier son intersection avec un plan",
        body: r`1. Mettre l'équation sous forme canonique en regroupant les termes en $x$, en $y$, en $z$ : obtenir $(x-a)^2 + (y-b)^2 + (z-c)^2 = R^2$.
2. Lire le centre $\Omega(a;b;c)$ et le rayon $R$ (avec $R^2 > 0$). Si $R^2 \le 0$, l'ensemble est un point ou l'ensemble vide.
3. Si un plan $\mathcal{P}$ est donné, calculer $d = d(\Omega,\mathcal{P}) = \frac{|f(\Omega)|}{\|\vec n\|}$.
4. Comparer $d$ et $R$ : si $d > R$, l'intersection est vide ; si $d = R$, le plan est tangent au point $H$, projeté de $\Omega$ sur $\mathcal{P}$ ; si $d < R$, l'intersection est le cercle de centre $H$ et de rayon $r = \sqrt{R^2 - d^2}$.
5. Calculer $H$ par $H = \Omega + t\vec n$ avec $t = -\frac{f(\Omega)}{\|\vec n\|^2}$ et vérifier.

**Exemple.** $\mathcal{S} : x^2 + y^2 + z^2 - 4x + 2y - 6z + 4 = 0$ et $\mathcal{P} : x + 2y + 2z - 9 = 0$. En complétant les carrés :
$$(x-2)^2 - 4 + (y+1)^2 - 1 + (z-3)^2 - 9 + 4 = 0 \iff (x-2)^2 + (y+1)^2 + (z-3)^2 = 10.$$
La sphère a pour centre $\Omega(2;-1;3)$ et pour rayon $R = \sqrt{10}$. Pour $\mathcal{P}$, de normal $\vec n(1;2;2)$ et $\|\vec n\| = 3$ :
$$f(\Omega) = 2 + 2(-1) + 2(3) - 9 = -3, \qquad d = \frac{|-3|}{3} = 1.$$
Comme $d = 1 < \sqrt{10} = R$, l'intersection est un cercle. Son centre est
$$H = \Omega - \frac{-3}{9}(1;2;2) = \left(2 + \frac13\,;\,-1 + \frac23\,;\,3 + \frac23\right) = \left(\frac73\,;\,-\frac13\,;\,\frac{11}{3}\right),$$
et son rayon vaut $r = \sqrt{R^2 - d^2} = \sqrt{10 - 1} = 3$. Vérification d'appartenance : $\frac73 + 2\left(-\frac13\right) + 2\left(\frac{11}{3}\right) - 9 = \frac{7 - 2 + 22}{3} - 9 = \frac{27}{3} - 9 = 0$.`,
      },
    ],
  },
};
