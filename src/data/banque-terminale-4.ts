import type { ExerciseInput } from "./types";

const r = String.raw;

export const banqueTerminale4: Record<string, ExerciseInput[]> = {
  // -------------------------------------------------------------------------
  "tle-espace": [
    {
      title: "Vecteur normal d'un plan (lecture)",
      prompt: r`Dans un repère orthonormé de l'espace, le plan $\mathcal{P}$ a pour équation cartésienne $2x + 3y - z + 4 = 0$. Quel vecteur est un vecteur normal à $\mathcal{P}$ ?`,
      type: "qcm",
      options: [
        r`$\vec n(2\,;\,3\,;\,-1)$`,
        r`$\vec n(2\,;\,3\,;\,1)$`,
        r`$\vec n(-2\,;\,3\,;\,-1)$`,
        r`$\vec n(2\,;\,-3\,;\,1)$`,
      ],
      answer: { type: "qcm", correct: [0] },
      hint: r`Dans $ax+by+cz+d=0$, un vecteur normal est $(a\,;\,b\,;\,c)$.`,
      solution: r`Une équation cartésienne de plan s'écrit $ax + by + cz + d = 0$, avec pour vecteur normal $\vec n(a\,;\,b\,;\,c)$. Ici $a = 2$, $b = 3$ et $c = -1$ (le signe moins fait partie du coefficient de $z$). Donc $\vec n(2\,;\,3\,;\,-1)$ est un vecteur normal à $\mathcal{P}$. La bonne réponse est $\vec n(2\,;\,3\,;\,-1)$.`,
      difficulty: 1,
      skills: ["Plan", "Vecteur normal", "Équation cartésienne"],
    },
    {
      title: "Longueur d'un segment dans l'espace",
      prompt: r`Dans un repère orthonormé, on donne $A(1\,;\,-2\,;\,0)$ et $B(3\,;\,1\,;\,6)$. Quelle est la longueur $AB$ ?`,
      type: "numeric",
      answer: { type: "numeric", value: 7, tolerance: 0 },
      hint: r`Calcule $\overrightarrow{AB}(x_B-x_A\,;\,y_B-y_A\,;\,z_B-z_A)$, puis $\|\overrightarrow{AB}\| = \sqrt{x^2+y^2+z^2}$.`,
      solution: r`On calcule d'abord les coordonnées du vecteur $\overrightarrow{AB}$ :
$$\overrightarrow{AB} = (3-1\,;\,1-(-2)\,;\,6-0) = (2\,;\,3\,;\,6).$$
Sa norme vaut
$$AB = \|\overrightarrow{AB}\| = \sqrt{2^2 + 3^2 + 6^2} = \sqrt{4 + 9 + 36} = \sqrt{49} = 7.$$
La longueur $AB$ vaut donc $7$.`,
      difficulty: 1,
      skills: ["Vecteurs de l'espace", "Norme", "Distance"],
    },
    {
      title: "Produit scalaire de deux vecteurs",
      prompt: r`Dans un repère orthonormé, $\vec u(3\,;\,-2\,;\,1)$ et $\vec v(2\,;\,5\,;\,-4)$. Que vaut $\vec u \cdot \vec v$ ?`,
      type: "numeric",
      answer: { type: "numeric", value: -8, tolerance: 0 },
      hint: r`$\vec u \cdot \vec v = xx' + yy' + zz'$.`,
      solution: r`On applique la formule du produit scalaire dans une base orthonormée :
$$\vec u \cdot \vec v = 3 \times 2 + (-2) \times 5 + 1 \times (-4) = 6 - 10 - 4 = -8.$$
Ainsi $\vec u \cdot \vec v = -8$.`,
      difficulty: 1,
      skills: ["Produit scalaire dans l'espace"],
    },
    {
      title: "Vecteurs orthogonaux à un vecteur donné",
      prompt: r`Dans un repère orthonormé, on pose $\vec u(1\,;\,2\,;\,-1)$. Parmi les vecteurs suivants, lesquels sont orthogonaux à $\vec u$ ?`,
      type: "multi",
      options: [
        r`$\vec a(2\,;\,-1\,;\,0)$`,
        r`$\vec b(1\,;\,1\,;\,3)$`,
        r`$\vec c(3\,;\,0\,;\,2)$`,
        r`$\vec d(-1\,;\,1\,;\,1)$`,
        r`$\vec e(2\,;\,1\,;\,3)$`,
      ],
      answer: { type: "multi", correct: [0, 1, 3] },
      hint: "Deux vecteurs sont orthogonaux si et seulement si leur produit scalaire est nul.",
      solution: r`On calcule chaque produit scalaire avec $\vec u(1\,;\,2\,;\,-1)$ :
- $\vec u \cdot \vec a = 1 \times 2 + 2 \times (-1) + (-1) \times 0 = 2 - 2 = 0$, donc $\vec a \perp \vec u$.
- $\vec u \cdot \vec b = 1 \times 1 + 2 \times 1 + (-1) \times 3 = 1 + 2 - 3 = 0$, donc $\vec b \perp \vec u$.
- $\vec u \cdot \vec c = 1 \times 3 + 2 \times 0 + (-1) \times 2 = 3 - 2 = 1 \ne 0$, donc $\vec c$ n'est pas orthogonal à $\vec u$.
- $\vec u \cdot \vec d = 1 \times (-1) + 2 \times 1 + (-1) \times 1 = -1 + 2 - 1 = 0$, donc $\vec d \perp \vec u$.
- $\vec u \cdot \vec e = 1 \times 2 + 2 \times 1 + (-1) \times 3 = 2 + 2 - 3 = 1 \ne 0$, donc $\vec e$ n'est pas orthogonal à $\vec u$.

Les vecteurs $\vec a$, $\vec b$ et $\vec d$ sont exactement les vecteurs orthogonaux à $\vec u$.`,
      difficulty: 1,
      skills: ["Produit scalaire dans l'espace", "Orthogonalité"],
    },
    {
      title: "Appartenance d'un point à un plan",
      prompt: r`Le plan $\mathcal{P}$ a pour équation $x + 2y - z - 1 = 0$. Le point $A(2\,;\,-1\,;\,1)$ appartient-il à $\mathcal{P}$ ? Répondre par « oui » ou « non ».`,
      type: "short",
      answer: {
        type: "short",
        accepted: [
          "non",
          "non, A n'appartient pas au plan",
          "non il n'appartient pas au plan",
          "non A n'appartient pas au plan",
        ],
      },
      hint: "Remplace x, y et z par les coordonnées de A dans le membre de gauche de l'équation.",
      solution: r`On remplace $x$ par $2$, $y$ par $-1$ et $z$ par $1$ dans le membre de gauche de l'équation de $\mathcal{P}$ :
$$x_A + 2y_A - z_A - 1 = 2 + 2 \times (-1) - 1 - 1 = 2 - 2 - 1 - 1 = -2.$$
Or $-2 \ne 0$ : les coordonnées de $A$ ne vérifient pas l'équation du plan. Le point $A$ n'appartient donc pas à $\mathcal{P}$. Réponse : non.`,
      difficulty: 1,
      skills: ["Plan", "Équation cartésienne", "Appartenance"],
    },
    {
      title: "Position relative d'une droite et d'un plan",
      prompt: r`Dans un repère orthonormé, la droite $d$ a pour vecteur directeur $\vec u(2\,;\,-1\,;\,3)$ et le plan $\mathcal{P}$ a pour vecteur normal $\vec n(1\,;\,2\,;\,0)$. Que peut-on affirmer ?`,
      type: "qcm",
      options: [
        r`La droite $d$ est orthogonale au plan $\mathcal{P}$.`,
        r`La droite $d$ est strictement parallèle au plan $\mathcal{P}$.`,
        r`La droite $d$ est parallèle au plan $\mathcal{P}$ (elle peut être contenue dans $\mathcal{P}$).`,
        r`La droite $d$ coupe le plan $\mathcal{P}$ sans être orthogonale à $\mathcal{P}$.`,
      ],
      answer: { type: "qcm", correct: [2] },
      hint: r`Calcule le produit scalaire $\vec u \cdot \vec n$ et interprète sa valeur.`,
      solution: r`On calcule le produit scalaire :
$$\vec u \cdot \vec n = 2 \times 1 + (-1) \times 2 + 3 \times 0 = 2 - 2 + 0 = 0.$$
Le vecteur directeur $\vec u$ est donc orthogonal au vecteur normal $\vec n$ du plan : c'est la condition pour que $d$ soit parallèle à $\mathcal{P}$. Sans point de $d$, on ne peut pas distinguer le parallélisme strict de l'inclusion dans le plan. La bonne réponse est donc : $d$ est parallèle au plan $\mathcal{P}$ (elle peut être contenue dans $\mathcal{P}$).`,
      difficulty: 2,
      skills: ["Orthogonalité", "Vecteur normal", "Position relative droite-plan"],
    },
    {
      title: "Distance point-plan avec arrondi",
      prompt: r`Dans un repère orthonormé, on considère le point $A(3\,;\,1\,;\,0)$ et le plan $\mathcal{P}$ d'équation $2x - y + 2z + 5 = 0$. Quelle est la distance de $A$ à $\mathcal{P}$ ? Arrondir à $10^{-3}$.`,
      type: "numeric",
      answer: { type: "numeric", value: 3.333, tolerance: 0.001 },
      hint: r`$d(A\,;\,\mathcal{P}) = \frac{|ax_A + by_A + cz_A + d|}{\sqrt{a^2 + b^2 + c^2}}$.`,
      solution: r`On utilise la formule de la distance d'un point à un plan, avec $\vec n(2\,;\,-1\,;\,2)$ et $A(3\,;\,1\,;\,0)$ :
$$d(A\,;\,\mathcal{P}) = \frac{|2 \times 3 + (-1) \times 1 + 2 \times 0 + 5|}{\sqrt{2^2 + (-1)^2 + 2^2}} = \frac{|6 - 1 + 0 + 5|}{\sqrt{4 + 1 + 4}} = \frac{10}{3}.$$
Or $\frac{10}{3} \approx 3{,}3333$, donc la distance vaut environ $3{,}333$ arrondie à $10^{-3}$.`,
      difficulty: 2,
      skills: ["Distance point-plan", "Produit scalaire dans l'espace"],
    },
    {
      title: "Ordonnée du point d'intersection droite-plan",
      prompt: r`La droite $d$ a pour représentation paramétrique $x = 1 + t$, $y = -1 + 2t$, $z = 2 - t$, avec $t \in \mathbb{R}$. Le plan $\mathcal{P}$ a pour équation $x - y + z = 5$. Quelle est l'ordonnée du point d'intersection $I$ de $d$ et $\mathcal{P}$ ?`,
      type: "numeric",
      answer: { type: "numeric", value: -2, tolerance: 0 },
      hint: "Remplace x, y et z par leurs expressions en fonction de t dans l'équation du plan, résous l'équation, puis reporte t dans l'expression de y.",
      solution: r`Un point de $d$ de paramètre $t$ appartient à $\mathcal{P}$ si et seulement si
$$(1+t) - (-1+2t) + (2-t) = 5.$$
On développe :
$$1 + t + 1 - 2t + 2 - t = 4 - 2t,$$
donc l'équation devient
$$4 - 2t = 5 \iff -2t = 1 \iff t = -\frac12.$$
Le point d'intersection correspond donc à $t = -\frac12$. Son ordonnée vaut
$$y_I = -1 + 2 \times \left(-\frac12\right) = -1 - 1 = -2.$$
On vérifie que $I\left(\frac12\,;\,-2\,;\,\frac52\right)$ appartient bien à $\mathcal{P}$ : $\frac12 - (-2) + \frac52 = 5$. L'ordonnée de $I$ est donc $-2$.`,
      difficulty: 2,
      skills: ["Représentation paramétrique", "Intersection droite-plan"],
    },
    {
      title: "Orthogonalité et paramètre inconnu",
      prompt: r`Dans un repère orthonormé, on pose $\vec u(1\,;\,-2\,;\,3)$ et $\vec v(4\,;\,k\,;\,2)$, où $k$ est un réel. Pour quelle valeur de $k$ les vecteurs $\vec u$ et $\vec v$ sont-ils orthogonaux ?`,
      type: "qcm",
      options: [r`$k = 2$`, r`$k = 5$`, r`$k = -5$`, r`$k = 10$`],
      answer: { type: "qcm", correct: [1] },
      hint: r`L'orthogonalité équivaut à $\vec u \cdot \vec v = 0$ : écris cette équation et résous-la en $k$.`,
      solution: r`Les vecteurs $\vec u$ et $\vec v$ sont orthogonaux si et seulement si $\vec u \cdot \vec v = 0$. On calcule :
$$\vec u \cdot \vec v = 1 \times 4 + (-2) \times k + 3 \times 2 = 4 - 2k + 6 = 10 - 2k.$$
Ainsi $10 - 2k = 0$, soit $2k = 10$ et $k = 5$. La bonne réponse est $k = 5$.`,
      difficulty: 2,
      skills: ["Produit scalaire dans l'espace", "Orthogonalité"],
    },
    {
      title: "Points appartenant à un plan",
      prompt: r`Le plan $\mathcal{P}$ a pour équation $2x - y + 3z - 4 = 0$. Parmi les points suivants, lesquels appartiennent à $\mathcal{P}$ ?`,
      type: "multi",
      options: [
        r`$A(1\,;\,1\,;\,1)$`,
        r`$B(0\,;\,2\,;\,-1)$`,
        r`$C(2\,;\,0\,;\,0)$`,
        r`$D(-1\,;\,-3\,;\,1)$`,
        r`$E(0\,;\,0\,;\,1)$`,
      ],
      answer: { type: "multi", correct: [0, 2, 3] },
      hint: "Un point appartient au plan si ses coordonnées vérifient l'équation 2x − y + 3z − 4 = 0.",
      solution: r`On remplace les coordonnées de chaque point dans l'expression $2x - y + 3z - 4$ :
- Pour $A(1\,;\,1\,;\,1)$ : $2 \times 1 - 1 + 3 \times 1 - 4 = 2 - 1 + 3 - 4 = 0$, donc $A \in \mathcal{P}$.
- Pour $B(0\,;\,2\,;\,-1)$ : $2 \times 0 - 2 + 3 \times (-1) - 4 = 0 - 2 - 3 - 4 = -9 \ne 0$, donc $B \notin \mathcal{P}$.
- Pour $C(2\,;\,0\,;\,0)$ : $2 \times 2 - 0 + 3 \times 0 - 4 = 4 - 4 = 0$, donc $C \in \mathcal{P}$.
- Pour $D(-1\,;\,-3\,;\,1)$ : $2 \times (-1) - (-3) + 3 \times 1 - 4 = -2 + 3 + 3 - 4 = 0$, donc $D \in \mathcal{P}$.
- Pour $E(0\,;\,0\,;\,1)$ : $2 \times 0 - 0 + 3 \times 1 - 4 = -1 \ne 0$, donc $E \notin \mathcal{P}$.

Les points qui appartiennent à $\mathcal{P}$ sont $A$, $C$ et $D$.`,
      difficulty: 2,
      skills: ["Plan", "Équation cartésienne", "Appartenance"],
    },
    {
      title: "Norme au carré en fonction de x",
      prompt: r`Dans un repère orthonormé, on considère le vecteur $\vec u(x\,;\,2\,;\,-1)$, où $x$ est un réel. Exprimer $\|\vec u\|^2$ en fonction de $x$.`,
      type: "expression",
      answer: { type: "expression", expected: "x^2+5" },
      hint: r`$\|\vec u\|^2 = x_{\vec u}^2 + y_{\vec u}^2 + z_{\vec u}^2$.`,
      solution: r`Par définition de la norme dans une base orthonormée :
$$\|\vec u\|^2 = x^2 + 2^2 + (-1)^2 = x^2 + 4 + 1 = x^2 + 5.$$
L'expression cherchée est donc $x^2 + 5$.`,
      difficulty: 2,
      skills: ["Norme", "Vecteurs de l'espace", "Calcul algébrique"],
    },
    {
      title: "Position relative d'une sphère et d'un plan",
      prompt: r`Dans un repère orthonormé, la sphère $\mathcal{S}$ a pour centre $A(1\,;\,0\,;\,1)$ et pour rayon $2$. Le plan $\mathcal{P}$ a pour équation $x + 2y - 2z + 3 = 0$. Quelle est la position relative de $\mathcal{S}$ et de $\mathcal{P}$ ?`,
      type: "qcm",
      options: [
        r`Le plan $\mathcal{P}$ est disjoint de la sphère $\mathcal{S}$.`,
        r`Le plan $\mathcal{P}$ est tangent à la sphère $\mathcal{S}$.`,
        r`Le plan $\mathcal{P}$ coupe la sphère $\mathcal{S}$ suivant un cercle.`,
        r`Le plan $\mathcal{P}$ passe par le centre de la sphère $\mathcal{S}$.`,
      ],
      answer: { type: "qcm", correct: [2] },
      hint: "Calcule la distance du centre A au plan P, puis compare-la au rayon 2.",
      solution: r`On calcule la distance du centre $A(1\,;\,0\,;\,1)$ au plan $\mathcal{P}$ :
$$d(A\,;\,\mathcal{P}) = \frac{|1 \times 1 + 2 \times 0 - 2 \times 1 + 3|}{\sqrt{1^2 + 2^2 + (-2)^2}} = \frac{|1 + 0 - 2 + 3|}{\sqrt{1 + 4 + 4}} = \frac{2}{3}.$$
Le rayon de la sphère est $R = 2$. Comme $0 \le \frac23 < 2$, la distance du centre au plan est strictement inférieure au rayon : le plan coupe la sphère suivant un cercle. Le rayon de ce cercle est
$$r = \sqrt{R^2 - d^2} = \sqrt{4 - \frac49} = \sqrt{\frac{32}{9}} = \frac{4\sqrt2}{3}.$$
La bonne réponse est donc : le plan $\mathcal{P}$ coupe la sphère $\mathcal{S}$ suivant un cercle.`,
      difficulty: 3,
      skills: ["Sphère", "Distance point-plan", "Position relative sphère-plan"],
    },
    {
      title: "Volume d'un tétraèdre (déterminant)",
      prompt: r`Dans un repère orthonormé, on considère les points $A(1\,;\,0\,;\,0)$, $B(0\,;\,2\,;\,0)$, $C(0\,;\,0\,;\,1)$ et $D(1\,;\,1\,;\,1)$. Quel est le volume du tétraèdre $ABCD$ ?`,
      type: "numeric",
      answer: { type: "numeric", value: 0.5, tolerance: 0 },
      hint: r`$V = \frac16 \left|\det(\overrightarrow{AB},\overrightarrow{AC},\overrightarrow{AD})\right|$.`,
      solution: r`On calcule les vecteurs issus de $A$ :
$$\overrightarrow{AB} = (0-1\,;\,2-0\,;\,0-0) = (-1\,;\,2\,;\,0),$$
$$\overrightarrow{AC} = (0-1\,;\,0-0\,;\,1-0) = (-1\,;\,0\,;\,1),$$
$$\overrightarrow{AD} = (1-1\,;\,1-0\,;\,1-0) = (0\,;\,1\,;\,1).$$
Le volume du tétraèdre est donné par
$$V = \frac16 \left|\det(\overrightarrow{AB},\overrightarrow{AC},\overrightarrow{AD})\right|.$$
En développant le déterminant suivant la première ligne :
$$\det = (-1)\big(0 \times 1 - 1 \times 1\big) - 2\big((-1) \times 1 - 1 \times 0\big) + 0 \times \big((-1) \times 1 - 0 \times 0\big).$$
On obtient
$$\det = (-1)(-1) - 2(-1) + 0 = 1 + 2 = 3.$$
Ainsi
$$V = \frac{|3|}{6} = \frac12 = 0{,}5.$$
Le volume du tétraèdre $ABCD$ vaut $0{,}5$ unité de volume.`,
      difficulty: 3,
      skills: ["Volume", "Déterminant", "Tétraèdre"],
    },
    {
      title: "Distance entre deux plans parallèles",
      prompt: r`Dans un repère orthonormé, on donne les plans $\mathcal{P}_1 : 2x - y + 2z - 3 = 0$ et $\mathcal{P}_2 : 2x - y + 2z + 6 = 0$. Quelle est la distance entre ces deux plans parallèles ?`,
      type: "numeric",
      answer: { type: "numeric", value: 3, tolerance: 0 },
      hint: "Choisis un point de P1, puis calcule sa distance à P2 (ou utilise |d2 − d1| / ‖n‖).",
      solution: r`Les deux plans ont le même vecteur normal $\vec n(2\,;\,-1\,;\,2)$ : ils sont donc parallèles.

Cherchons un point de $\mathcal{P}_1$. En prenant $x = 0$ et $y = 0$, l'équation $2z - 3 = 0$ donne $z = \frac32$. Ainsi $M\left(0\,;\,0\,;\,\frac32\right) \in \mathcal{P}_1$.

La distance entre les deux plans est égale à la distance de $M$ à $\mathcal{P}_2$ :
$$d = \frac{\left|2 \times 0 - 0 + 2 \times \frac32 + 6\right|}{\sqrt{2^2 + (-1)^2 + 2^2}} = \frac{|3 + 6|}{\sqrt{9}} = \frac{9}{3} = 3.$$
La distance entre les deux plans est donc $3$.`,
      difficulty: 3,
      skills: ["Plans parallèles", "Distance", "Vecteur normal"],
    },
    {
      title: "Intersection de trois plans",
      prompt: r`Dans un repère orthonormé, on considère les plans $\mathcal{P} : x + y + z = 1$, $\mathcal{Q} : x - y + 2z = 3$ et $\mathcal{R} : 2x + 3z = 4$. Quelle est la nature de l'ensemble $\mathcal{P} \cap \mathcal{Q} \cap \mathcal{R}$ ? Répondre par « un point », « une droite », « un plan » ou « l'ensemble vide ».`,
      type: "short",
      answer: { type: "short", accepted: ["une droite", "droite"] },
      hint: r`Les plans $\mathcal{P}$ et $\mathcal{Q}$ sont sécants. Additionne leurs équations et compare le résultat à l'équation de $\mathcal{R}$.`,
      solution: r`Les vecteurs normaux de $\mathcal{P}$ et $\mathcal{Q}$ sont $\vec n_1(1\,;\,1\,;\,1)$ et $\vec n_2(1\,;\,-1\,;\,2)$. Ils ne sont pas colinéaires, donc $\mathcal{P}$ et $\mathcal{Q}$ sont sécants suivant une droite $\Delta$.

Additionnons membre à membre les équations de $\mathcal{P}$ et $\mathcal{Q}$ :
$$(x + y + z) + (x - y + 2z) = 1 + 3 \iff 2x + 3z = 4.$$
On obtient exactement l'équation de $\mathcal{R}$. Ainsi, tout point appartenant à la fois à $\mathcal{P}$ et à $\mathcal{Q}$ vérifie automatiquement l'équation de $\mathcal{R}$ : la droite $\Delta = \mathcal{P} \cap \mathcal{Q}$ est entièrement contenue dans $\mathcal{R}$.

Par conséquent, $\mathcal{P} \cap \mathcal{Q} \cap \mathcal{R} = \Delta$ est une droite. Réponse : une droite.`,
      difficulty: 3,
      skills: ["Intersection de plans", "Système d'équations", "Vecteur normal"],
    },
  ],

  // -------------------------------------------------------------------------
  "tle-probabilites": [
    {
      title: "Coefficient binomial",
      prompt: r`Que vaut $\binom{9}{4}$ ?`,
      type: "numeric",
      answer: { type: "numeric", value: 126, tolerance: 0 },
      hint: r`$\binom nk = \frac{n(n-1)\cdots(n-k+1)}{k!}$.`,
      solution: r`On applique la formule des combinaisons :
$$\binom{9}{4} = \frac{9 \times 8 \times 7 \times 6}{4 \times 3 \times 2 \times 1} = \frac{3024}{24} = 126.$$
Ainsi $\binom94 = 126$.`,
      difficulty: 1,
      skills: ["Combinaisons", "Dénombrement"],
    },
    {
      title: "Espérance d'une loi binomiale",
      prompt: r`$X$ suit la loi binomiale $\mathcal{B}(40\,;\,0{,}3)$. Que vaut l'espérance $E(X)$ ?`,
      type: "qcm",
      options: [r`$12$`, r`$28$`, r`$8{,}4$`, r`$0{,}3$`],
      answer: { type: "qcm", correct: [0] },
      hint: r`Pour $X \sim \mathcal{B}(n\,;\,p)$, on a $E(X) = np$.`,
      solution: r`Pour une loi binomiale de paramètres $n = 40$ et $p = 0{,}3$, on a
$$E(X) = n \times p = 40 \times 0{,}3 = 12.$$
La bonne réponse est $E(X) = 12$.`,
      difficulty: 1,
      skills: ["Loi binomiale", "Espérance"],
    },
    {
      title: "Probabilité de zéro succès",
      prompt: r`$X$ suit la loi binomiale $\mathcal{B}(3\,;\,0{,}2)$. Que vaut $P(X = 0)$ ?`,
      type: "numeric",
      answer: { type: "numeric", value: 0.512, tolerance: 0 },
      hint: r`$P(X = 0) = \binom30 \times 0{,}2^0 \times 0{,}8^3$.`,
      solution: r`Pour $k = 0$ :
$$P(X = 0) = \binom30 \times 0{,}2^0 \times (1 - 0{,}2)^3 = 1 \times 1 \times 0{,}8^3 = 0{,}512.$$
Ainsi $P(X = 0) = 0{,}512$.`,
      difficulty: 1,
      skills: ["Loi binomiale", "Probabilité"],
    },
    {
      title: "Espérance d'une loi binomiale en fonction de n",
      prompt: r`Soit $n$ un entier naturel non nul. La variable aléatoire $X$ suit la loi binomiale $\mathcal{B}(n\,;\,0{,}4)$. Exprimer $E(X)$ en fonction de $n$.`,
      type: "expression",
      answer: { type: "expression", expected: "0.4*n", variable: "n" },
      hint: r`$E(X) = np$ avec $p = 0{,}4$.`,
      solution: r`Pour $X \sim \mathcal{B}(n\,;\,0{,}4)$, l'espérance vaut
$$E(X) = n \times p = n \times 0{,}4 = 0{,}4n.$$
L'expression cherchée est donc $0{,}4n$ (on peut aussi écrire $\frac{2n}{5}$).`,
      difficulty: 1,
      skills: ["Loi binomiale", "Espérance", "Expression littérale"],
    },
    {
      title: "Reconnaître une loi binomiale",
      prompt: r`On répète $n$ fois, de façon indépendante, une même épreuve à deux issues (succès de probabilité $p$, échec de probabilité $1-p$). Quelle loi de probabilité suit la variable $X$ égale au nombre de succès ?`,
      type: "short",
      answer: {
        type: "short",
        accepted: [
          "loi binomiale",
          "binomiale",
          "la loi binomiale",
          "loi binomiale de parametres n et p",
        ],
      },
      hint: "C'est la loi du nombre de succès dans un schéma de Bernoulli.",
      solution: r`La répétition de $n$ épreuves de Bernoulli identiques et indépendantes définit un schéma de Bernoulli de paramètres $n$ et $p$. Le nombre de succès $X$ suit alors la loi binomiale $\mathcal{B}(n\,;\,p)$, définie par
$$P(X = k) = \binom nk p^k (1-p)^{n-k} \quad \text{pour } k = 0, 1, \dots, n.$$
Réponse : la loi binomiale.`,
      difficulty: 1,
      skills: ["Loi binomiale", "Schéma de Bernoulli"],
    },
    {
      title: "Situations modélisées par une loi binomiale",
      prompt: r`Parmi les situations suivantes, lesquelles peuvent être modélisées par une loi binomiale ?`,
      type: "multi",
      options: [
        r`On lance $10$ fois un dé équilibré et on compte le nombre de $6$ obtenus.`,
        r`On tire simultanément $5$ boules d'une urne contenant $3$ boules noires et $7$ boules blanches et on compte les boules noires obtenues.`,
        r`On interroge $100$ personnes choisies de façon indépendante et avec remise ; chacune est favorable à un projet avec probabilité $0{,}4$ et on compte les personnes favorables.`,
        r`On lance une pièce équilibrée jusqu'à l'obtention de « face » et on compte le nombre de lancers effectués.`,
        r`Un standard reçoit $8$ appels indépendants ; chaque appel est un appel de détresse avec probabilité $0{,}3$ et on compte les appels de détresse.`,
      ],
      answer: { type: "multi", correct: [0, 2, 4] },
      hint: "Une loi binomiale compte le nombre de succès dans la répétition d'épreuves identiques, indépendantes et à deux issues.",
      solution: r`On vérifie pour chaque situation s'il s'agit de compter des succès dans la répétition d'épreuves de Bernoulli identiques et indépendantes.
- Situation 1 : les $10$ lancers sont indépendants, chaque lancer donne « $6$ » avec la probabilité $\frac16$ ou ne le donne pas. Le nombre de $6$ suit une loi binomiale $\mathcal{B}\left(10\,;\,\frac16\right)$. Cette situation convient.
- Situation 2 : les boules sont tirées simultanément, donc sans remise. Les tirages ne sont pas indépendants et la probabilité de tirer une boule noire change au cours du tirage. Ce n'est pas une loi binomiale (c'est une loi hypergéométrique). Cette situation ne convient pas.
- Situation 3 : les $100$ personnes sont choisies de façon indépendante, avec la même probabilité $0{,}4$ d'être favorables et deux issues possibles. Le nombre de personnes favorables suit une loi binomiale $\mathcal{B}(100\,;\,0{,}4)$. Cette situation convient.
- Situation 4 : le nombre de lancers n'est pas fixé à l'avance : on s'arrête au premier « face ». La variable compte le rang du premier succès, elle peut prendre une infinité de valeurs (loi géométrique). Ce n'est pas une loi binomiale. Cette situation ne convient pas.
- Situation 5 : les $8$ appels sont indépendants, chacun est un appel de détresse avec la probabilité $0{,}3$ ou non. Le nombre d'appels de détresse suit une loi binomiale $\mathcal{B}(8\,;\,0{,}3)$. Cette situation convient.

Les situations modélisées par une loi binomiale sont les situations 1, 3 et 5.`,
      difficulty: 2,
      skills: ["Loi binomiale", "Modélisation", "Indépendance"],
    },
    {
      title: "Expression de P(X = k) pour une loi binomiale",
      prompt: r`$X$ suit la loi binomiale $\mathcal{B}(7\,;\,0{,}3)$. Quelle expression donne $P(X = 2)$ ?`,
      type: "qcm",
      options: [
        r`$21 \times 0{,}3^2 \times 0{,}7^5$`,
        r`$21 \times 0{,}3^2 \times 0{,}7^7$`,
        r`$7 \times 0{,}3^2 \times 0{,}7^5$`,
        r`$42 \times 0{,}3^2 \times 0{,}7^5$`,
      ],
      answer: { type: "qcm", correct: [0] },
      hint: r`$P(X = k) = \binom nk p^k (1-p)^{n-k}$ avec $n = 7$, $p = 0{,}3$ et $k = 2$.`,
      solution: r`Avec $n = 7$, $p = 0{,}3$ et $k = 2$ :
$$P(X = 2) = \binom72 \times 0{,}3^2 \times (1-0{,}3)^{7-2} = 21 \times 0{,}3^2 \times 0{,}7^5.$$
En effet $\binom72 = \frac{7 \times 6}{2 \times 1} = 21$ et $n - k = 7 - 2 = 5$. La bonne réponse est $21 \times 0{,}3^2 \times 0{,}7^5$ (cela vaut environ $0{,}318$).`,
      difficulty: 2,
      skills: ["Loi binomiale", "Combinaisons", "Formule de Bernoulli"],
    },
    {
      title: "Probabilité d'au plus un succès",
      prompt: r`$X$ suit la loi binomiale $\mathcal{B}(12\,;\,0{,}25)$. Quelle est la valeur de $P(X \le 1)$ arrondie à $10^{-3}$ ?`,
      type: "numeric",
      answer: { type: "numeric", value: 0.158, tolerance: 0.001 },
      hint: r`$P(X \le 1) = P(X = 0) + P(X = 1)$. Écris chaque terme avec la formule de la loi binomiale.`,
      solution: r`On a $p = 0{,}25$ et $1 - p = 0{,}75$. Alors
$$P(X = 0) = \binom{12}{0} \times 0{,}25^0 \times 0{,}75^{12} = 0{,}75^{12} \approx 0{,}031676,$$
$$P(X = 1) = \binom{12}{1} \times 0{,}25^1 \times 0{,}75^{11} = 12 \times 0{,}25 \times 0{,}75^{11} = 3 \times 0{,}75^{11} \approx 0{,}126705.$$
On additionne les deux probabilités, car les événements $X = 0$ et $X = 1$ sont disjoints :
$$P(X \le 1) \approx 0{,}031676 + 0{,}126705 = 0{,}158381.$$
Arrondie à $10^{-3}$, on obtient $P(X \le 1) \approx 0{,}158$.`,
      difficulty: 2,
      skills: ["Loi binomiale", "Événements disjoints", "Probabilité"],
    },
    {
      title: "Tirage simultané de deux jetons",
      prompt: r`Un sac contient $4$ jetons rouges et $6$ jetons verts, indiscernables au toucher. On tire simultanément $2$ jetons. Quelle est la probabilité d'obtenir deux jetons rouges ? Arrondir à $10^{-3}$.`,
      type: "numeric",
      answer: { type: "numeric", value: 0.133, tolerance: 0.001 },
      hint: "Nombre total de tirages : C(10,2). Nombre de tirages favorables : C(4,2).",
      solution: r`Un tirage simultané de $2$ jetons parmi $10$ correspond à une combinaison : il y a
$$\binom{10}{2} = \frac{10 \times 9}{2} = 45$$
tirages possibles, tous équiprobables.

Pour obtenir deux jetons rouges, on choisit $2$ jetons parmi les $4$ rouges, soit
$$\binom{4}{2} = \frac{4 \times 3}{2} = 6$$
tirages favorables.

La probabilité cherchée vaut donc
$$p = \frac{\binom42}{\binom{10}2} = \frac{6}{45} = \frac{2}{15} \approx 0{,}1333.$$
Arrondie à $10^{-3}$, la probabilité est $0{,}133$.`,
      difficulty: 2,
      skills: ["Dénombrement", "Combinaisons", "Probabilité"],
    },
    {
      title: "Dénombrement par arrangements",
      prompt: r`Avec les $7$ lettres distinctes $A$, $B$, $C$, $D$, $E$, $F$ et $G$, combien de chaînes de $5$ lettres, toutes distinctes, peut-on former ?`,
      type: "numeric",
      answer: { type: "numeric", value: 2520, tolerance: 0 },
      hint: "Pour la première lettre, il y a 7 choix ; pour la deuxième, 6 choix ; et ainsi de suite. L'ordre compte.",
      solution: r`On choisit $5$ lettres distinctes parmi $7$, et l'ordre des lettres compte (la chaîne $ABCDE$ diffère de $BACDE$). On construit donc un arrangement de $5$ éléments parmi $7$ :
$$7 \times 6 \times 5 \times 4 \times 3 = 2520.$$
On peut aussi écrire $\frac{7!}{(7-5)!} = \frac{5040}{2} = 2520$. Il y a donc $2520$ chaînes possibles.`,
      difficulty: 2,
      skills: ["Dénombrement", "Arrangements", "Principe multiplicatif"],
    },
    {
      title: "Variance d'une loi binomiale",
      prompt: r`$X$ suit la loi binomiale $\mathcal{B}(30\,;\,0{,}2)$. Quelle est la variance $V(X)$ ?`,
      type: "qcm",
      options: [r`$4{,}8$`, r`$6$`, r`$24$`, r`$0{,}8$`],
      answer: { type: "qcm", correct: [0] },
      hint: r`$V(X) = np(1-p)$. Attention à ne pas confondre avec $E(X) = np$.`,
      solution: r`Pour $X \sim \mathcal{B}(30\,;\,0{,}2)$, on a $n = 30$, $p = 0{,}2$ et $1 - p = 0{,}8$. Ainsi
$$V(X) = n \times p \times (1-p) = 30 \times 0{,}2 \times 0{,}8 = 6 \times 0{,}8 = 4{,}8.$$
La bonne réponse est $V(X) = 4{,}8$.`,
      difficulty: 2,
      skills: ["Loi binomiale", "Variance"],
    },
    {
      title: "Test d'hypothèse sur une proportion",
      prompt: r`On souhaite tester l'hypothèse $p = 0{,}2$ au seuil de $5\,\%$. Sur un échantillon de taille $n = 400$, on observe $88$ succès. Quelle conclusion est correcte ?`,
      type: "qcm",
      options: [
        r`On rejette l'hypothèse $p = 0{,}2$, car la fréquence observée $0{,}22$ est supérieure à $0{,}2$.`,
        r`On ne rejette pas l'hypothèse $p = 0{,}2$, car la fréquence observée $0{,}22$ appartient à l'intervalle de fluctuation asymptotique au seuil de $95\,\%$.`,
        r`On rejette l'hypothèse $p = 0{,}2$, car la taille de l'échantillon est trop petite.`,
        r`On ne peut rien conclure, car la fréquence observée n'est pas exactement égale à $p$.`,
      ],
      answer: { type: "qcm", correct: [1] },
      hint: r`Calcule la fréquence observée $f = \frac{88}{400}$, puis l'intervalle de fluctuation asymptotique avec $p = 0{,}2$ et $n = 400$. Vérifie $np \ge 5$ et $n(1-p) \ge 5$.`,
      solution: r`La fréquence observée vaut
$$f = \frac{88}{400} = 0{,}22.$$
Les conditions d'approximation sont vérifiées : $n = 400 \ge 30$, $np = 400 \times 0{,}2 = 80 \ge 5$ et $n(1-p) = 400 \times 0{,}8 = 320 \ge 5$.

L'intervalle de fluctuation asymptotique au seuil de $95\,\%$ est
$$\left[p - 1{,}96\sqrt{\frac{p(1-p)}{n}}\,;\,p + 1{,}96\sqrt{\frac{p(1-p)}{n}}\right].$$
Or
$$\sqrt{\frac{p(1-p)}{n}} = \sqrt{\frac{0{,}2 \times 0{,}8}{400}} = \sqrt{0{,}0004} = 0{,}02,$$
donc la demi-amplitude vaut $1{,}96 \times 0{,}02 = 0{,}0392$. L'intervalle est
$$[0{,}2 - 0{,}0392\,;\,0{,}2 + 0{,}0392] = [0{,}1608\,;\,0{,}2392].$$
Comme $0{,}1608 \le 0{,}22 \le 0{,}2392$, la fréquence observée appartient à l'intervalle de fluctuation asymptotique : on ne rejette pas l'hypothèse $p = 0{,}2$ au seuil de $5\,\%$. La bonne réponse est la deuxième.`,
      difficulty: 3,
      skills: ["Intervalle de fluctuation", "Prise de décision", "Loi binomiale"],
    },
    {
      title: "Intervalle de confiance et interprétation",
      prompt: r`Sur un échantillon de taille $n = 100$, on observe $45$ individus porteurs d'un certain caractère. On note $p$ la proportion inconnue de porteurs dans la population. L'intervalle de confiance au niveau $95\,\%$ est de la forme $\left[f - \frac{1}{\sqrt n}\,;\,f + \frac{1}{\sqrt n}\right]$. Quelles affirmations sont vraies ?`,
      type: "multi",
      options: [
        r`La fréquence observée est $f = 0{,}45$.`,
        r`L'intervalle de confiance au niveau $95\,\%$ est $[0{,}35\,;\,0{,}55]$.`,
        r`On peut affirmer avec certitude que $p = 0{,}45$.`,
        r`La borne supérieure de l'intervalle de confiance est $0{,}55$.`,
        r`En multipliant la taille de l'échantillon par $4$, l'amplitude de l'intervalle de confiance serait divisée par $4$.`,
      ],
      answer: { type: "multi", correct: [0, 1, 3] },
      hint: r`Calcule $f = \frac{45}{100}$ puis $\frac{1}{\sqrt{100}}$. Un intervalle de confiance donne un ordre de grandeur, pas une valeur certaine.`,
      solution: r`La fréquence observée est
$$f = \frac{45}{100} = 0{,}45.$$
L'affirmation « $f = 0{,}45$ » est vraie.

Comme $\sqrt{100} = 10$, on a $\frac{1}{\sqrt{100}} = 0{,}1$. L'intervalle de confiance au niveau $95\,\%$ est donc
$$[0{,}45 - 0{,}1\,;\,0{,}45 + 0{,}1] = [0{,}35\,;\,0{,}55].$$
Les affirmations sur l'intervalle $[0{,}35\,;\,0{,}55]$ et sur sa borne supérieure $0{,}55$ sont vraies.

Un intervalle de confiance ne permet pas d'affirmer avec certitude que $p = 0{,}45$ : il donne seulement une plage de valeurs plausibles pour $p$ au niveau $95\,\%$. L'affirmation correspondante est fausse.

Enfin, l'amplitude de l'intervalle de confiance vaut $\frac{2}{\sqrt n}$. Si on remplace $n$ par $4n$, l'amplitude devient
$$\frac{2}{\sqrt{4n}} = \frac{2}{2\sqrt n} = \frac{1}{\sqrt n},$$
elle est donc divisée par $2$, et non par $4$. La dernière affirmation est fausse.

Les affirmations vraies sont celles portant sur $f = 0{,}45$, sur l'intervalle $[0{,}35\,;\,0{,}55]$ et sur la borne supérieure $0{,}55$.`,
      difficulty: 3,
      skills: ["Intervalle de confiance", "Échantillonnage", "Interprétation"],
    },
    {
      title: "Taille minimale d'un échantillon",
      prompt: r`On veut que l'amplitude de l'intervalle de confiance au niveau $95\,\%$, qui vaut $\frac{2}{\sqrt n}$, soit inférieure ou égale à $0{,}1$. Quelle est la taille minimale $n$ de l'échantillon ?`,
      type: "numeric",
      answer: { type: "numeric", value: 400, tolerance: 0 },
      hint: r`Résous l'inéquation $\frac{2}{\sqrt n} \le 0{,}1$ en isolant $\sqrt n$.`,
      solution: r`On cherche le plus petit entier $n \ge 1$ tel que
$$\frac{2}{\sqrt n} \le 0{,}1.$$
Comme $\sqrt n > 0$, cette inéquation équivaut à
$$2 \le 0{,}1\sqrt n \iff \sqrt n \ge \frac{2}{0{,}1} \iff \sqrt n \ge 20.$$
En élevant au carré (les deux membres sont positifs) :
$$n \ge 20^2 = 400.$$
La taille minimale de l'échantillon est donc $n = 400$. Pour $n = 400$, l'amplitude vaut exactement $\frac{2}{20} = 0{,}1$.`,
      difficulty: 3,
      skills: ["Intervalle de confiance", "Inéquation", "Échantillonnage"],
    },
    {
      title: "Rejet d'une hypothèse à partir d'une fréquence observée",
      prompt: r`Une usine affirme que la proportion de pièces conformes produites est $p = 0{,}5$. Sur un échantillon de $200$ pièces, on observe $80$ pièces conformes. L'intervalle de fluctuation asymptotique au seuil de $95\,\%$ pour ce test est $[0{,}431\,;\,0{,}569]$. Que décide-t-on ? Répondre par « on rejette » ou « on valide » (l'hypothèse $p = 0{,}5$).`,
      type: "short",
      answer: {
        type: "short",
        accepted: [
          "on rejette",
          "rejette",
          "on rejette l'hypothese",
          "on rejette l'hypothese p = 0,5",
          "rejeter",
        ],
      },
      hint: r`Calcule la fréquence observée $f = \frac{80}{200}$ et regarde si elle appartient à l'intervalle $[0{,}431\,;\,0{,}569]$.`,
      solution: r`La fréquence observée sur l'échantillon vaut
$$f = \frac{80}{200} = 0{,}4.$$
On la compare à l'intervalle de fluctuation asymptotique $[0{,}431\,;\,0{,}569]$ : comme $0{,}4 < 0{,}431$, la fréquence observée est en dehors de l'intervalle.

Au seuil de $5\,\%$, on rejette donc l'hypothèse $p = 0{,}5$ : les observations sont trop éloignées de ce que l'on attendait sous cette hypothèse. Réponse : on rejette.`,
      difficulty: 3,
      skills: ["Intervalle de fluctuation", "Prise de décision", "Échantillonnage"],
    },
  ],
};
