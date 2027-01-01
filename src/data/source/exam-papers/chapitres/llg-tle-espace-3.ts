import type { Exam } from "../../../types";

const r = String.raw;

/**
 * Devoir type LLG / Henry-IV — Géométrie dans l'espace n°3.
 * Plan par trois points, droite et plan, sphère et cercle d'intersection, plans parallèles.
 */
const exam: Exam = {
  id: "llg-tle-espace-3",
  levelId: "terminale",
  chapterId: "tle-espace",
  title: "Devoir type LLG / Henry-IV — Géométrie dans l'espace (Tle spé) n°3",
  kind: "grand",
  durationMin: 120,
  description:
    "Quatre exercices et douze questions notées séparément, type grands lycées (LLG, Henry-IV) : plan défini par trois points, intersection et distance d'une droite à un plan, sphère coupée par un plan, distance entre deux plans parallèles. Sujet original, non officiel.",
  questions: [],
  calculator: "none",
  tags: [
    "Type LLG / Henry-IV",
    "Sujet original",
    "Plan",
    "Sphère",
    "Distance",
    "Positions relatives",
  ],
  paper: [
    {
      id: "ex1",
      title: "Exercice 1 — Le plan défini par trois points",
      statement: r`Dans un repère orthonormé de l'espace, on considère les points
$$A(1\,;\,0\,;\,1),\quad B(2\,;\,1\,;\,3),\quad C(0\,;\,2\,;\,1),\quad D(1\,;\,1\,;\,0).$$
On note $I$ le milieu du segment $[BC]$.`,
      questions: [
        {
          id: "1",
          label: "1.",
          prompt: r`Parmi les équations proposées, laquelle est une équation cartésienne du plan $(ABC)$ ?`,
          options: [
            r`$4x+2y-3z-1=0$`,
            r`$4x+2y-3z+1=0$`,
            r`$2x+3y-4z-1=0$`,
            r`$4x+2y+3z-1=0$`,
          ],
          answer: { type: "qcm", correct: [0] },
          points: 1.75,
          solution: r`Cherchons un vecteur normal au plan $(ABC)$. On a
$$\overrightarrow{AB}=(2-1\,;\,1-0\,;\,3-1)=(1\,;\,1\,;\,2),$$
$$\overrightarrow{AC}=(0-1\,;\,2-0\,;\,1-1)=(-1\,;\,2\,;\,0).$$
Ces deux vecteurs ne sont pas colinéaires : leurs coordonnées ne sont pas proportionnelles, donc $A$, $B$ et $C$ ne sont pas alignés et déterminent un unique plan.

Un vecteur $n(a\,;\,b\,;\,c)$ est normal à $(ABC)$ si et seulement si
$$\begin{cases} a+b+2c=0 \\ -a+2b=0 \end{cases}.$$
La seconde équation donne $a=2b$. En reportant dans la première : $2b+b+2c=0$, soit $3b+2c=0$. En choisissant $b=2$, on obtient $a=4$ et $c=-3$. Ainsi $n(4\,;\,2\,;\,-3)$ est un vecteur normal au plan.

Le plan passe par $A(1\,;\,0\,;\,1)$, donc son équation est
$$4(x-1)+2(y-0)-3(z-1)=0,$$
soit
$$4x-4+2y-3z+3=0,$$
c'est-à-dire
$$4x+2y-3z-1=0.$$
La bonne réponse est donc la première proposition (indice 0).

*Vérification :* en $B$, $4\times2+2\times1-3\times3-1=8+2-9-1=0$ ; en $C$, $4\times0+2\times2-3\times1-1=4-3-1=0$.`,
          skills: ["Plan", "Vecteur normal", "Équation cartésienne", "Système"],
        },
        {
          id: "2",
          label: "2.",
          prompt: r`Calculer le produit scalaire $\overrightarrow{AB}\cdot\overrightarrow{AC}$.`,
          answer: { type: "numeric", value: 1, tolerance: 0 },
          points: 1.25,
          solution: r`Reprenons les coordonnées obtenues à la question précédente :
$$\overrightarrow{AB}=(1\,;\,1\,;\,2),\qquad \overrightarrow{AC}=(-1\,;\,2\,;\,0).$$
Dans un repère orthonormé, le produit scalaire se calcule en sommant les produits des coordonnées de même rang :
$$\overrightarrow{AB}\cdot\overrightarrow{AC}=1\times(-1)+1\times 2+2\times 0=-1+2+0=1.$$
Le produit scalaire est donc positif et non nul : l'angle en $A$ du triangle $ABC$ est aigu, et le triangle n'est pas rectangle en $A$.

On peut contrôler ce résultat avec les longueurs : $AB^2=1^2+1^2+2^2=6$, $AC^2=(-1)^2+2^2+0^2=5$ et $BC^2=(-2)^2+1^2+(-2)^2=9$. La formule $AB^2+AC^2-BC^2=2\,\overrightarrow{AB}\cdot\overrightarrow{AC}$ donne bien $6+5-9=2$.

La valeur demandée est donc
$$\overrightarrow{AB}\cdot\overrightarrow{AC}=1.$$`,
          skills: ["Produit scalaire", "Vecteurs", "Norme"],
        },
        {
          id: "3",
          label: "3.",
          prompt: r`Parmi les affirmations suivantes concernant le plan $(ABC)$, le point $I$ et le point $D$, lesquelles sont vraies ?`,
          options: [
            r`Le milieu $I$ du segment $[BC]$ appartient au plan $(ABC)$.`,
            r`Le point $D(1\,;\,1\,;\,0)$ appartient au plan $(ABC)$.`,
            r`La longueur $BC$ vaut $3$.`,
            r`Le triangle $ABC$ est rectangle en $A$.`,
            r`Les points $A$, $B$, $C$ et $D$ sont coplanaires.`,
          ],
          answer: { type: "multi", correct: [0, 2] },
          points: 2,
          solution: r`**Proposition 1 (indice 0).** Le milieu de $[BC]$ a pour coordonnées
$$I\left(\frac{2+0}{2}\,;\,\frac{1+2}{2}\,;\,\frac{3+1}{2}\right)=\left(1\,;\,\frac32\,;\,2\right).$$
Testons $I$ dans l'équation $4x+2y-3z-1=0$ du plan $(ABC)$ :
$$4\times1+2\times\frac32-3\times2-1=4+3-6-1=0.$$
Le point $I$ appartient donc bien au plan $(ABC)$. La proposition est vraie.

**Proposition 2 (indice 1).** Pour $D(1\,;\,1\,;\,0)$, on obtient
$$4\times1+2\times1-3\times0-1=4+2-1=5\neq 0.$$
Le point $D$ n'appartient pas à $(ABC)$. La proposition est fausse.

**Proposition 3 (indice 2).** On a $\overrightarrow{BC}=(-2\,;\,1\,;\,-2)$, donc
$$BC^2=(-2)^2+1^2+(-2)^2=4+1+4=9,\qquad BC=3.$$
La proposition est vraie.

**Proposition 4 (indice 3).** On a $AB^2=6$, $AC^2=5$ et $BC^2=9$. Or $AB^2+AC^2=11\neq 9=BC^2$, donc d'après la réciproque du théorème de Pythagore, le triangle $ABC$ n'est pas rectangle en $A$. La proposition est fausse.

**Proposition 5 (indice 4).** Si les quatre points étaient coplanaires, $D$ appartiendrait au plan $(ABC)$, ce qui n'est pas le cas d'après la proposition 2. La proposition est fausse.

Les propositions vraies sont donc les propositions 1 et 3 (indices 0 et 2).`,
          skills: ["Appartenance à un plan", "Milieu", "Distance", "Pythagore", "Coplanarité"],
        },
      ],
    },
    {
      id: "ex2",
      title: "Exercice 2 — Droite et plan sécants",
      statement: r`Dans un repère orthonormé de l'espace, on considère la droite $d$ de représentation paramétrique
$$\begin{cases} x=2+2t \\ y=3+t \\ z=1-t \end{cases},\qquad t\in\mathbb{R},$$
le plan $\mathcal{P}$ d'équation $2x-y+2z-4=0$ et le point $M(0\,;\,2\,;\,0)$.`,
      questions: [
        {
          id: "4",
          label: "4.",
          prompt: r`Justifier que la droite $d$ coupe le plan $\mathcal{P}$ en un point $J$, puis donner la valeur du paramètre $t$ correspondant à ce point $J$.`,
          answer: { type: "numeric", value: 1, tolerance: 0 },
          points: 1.25,
          solution: r`Un point de $d$ appartient à $\mathcal{P}$ si et seulement si son paramètre $t$ vérifie l'équation de $\mathcal{P}$. Remplaçons $x$, $y$ et $z$ par leurs expressions :
$$2(2+2t)-(3+t)+2(1-t)-4=0.$$
Développons :
$$4+4t-3-t+2-2t-4=0.$$
En regroupant les termes en $t$ et les constantes :
$$(4-1-2)t+(4-3+2-4)=0,$$
soit
$$t-1=0,\qquad\text{d'où}\qquad t=1.$$
Cette équation admet une unique solution. On le vérifie aussi par le produit scalaire : le vecteur directeur de $d$ est $u(2\,;\,1\,;\,-1)$ et le vecteur normal à $\mathcal{P}$ est $n(2\,;\,-1\,;\,2)$. On a $u\cdot n=4-1-2=1\neq 0$, donc $d$ n'est pas parallèle à $\mathcal{P}$ et le coupe en un unique point.

Le paramètre demandé est donc
$$t=1.$$`,
          skills: ["Représentation paramétrique", "Intersection droite-plan", "Produit scalaire"],
        },
        {
          id: "5",
          label: "5.",
          prompt: r`Calculer la distance du point $M(0\,;\,2\,;\,0)$ au plan $\mathcal{P}$.`,
          answer: { type: "numeric", value: 2, tolerance: 0 },
          points: 1.75,
          solution: r`Pour un plan $\mathcal{P}$ d'équation $ax+by+cz+d=0$ et un point $M(x_0\,;\,y_0\,;\,z_0)$, la distance de $M$ à $\mathcal{P}$ est
$$d(M,\mathcal{P})=\frac{|ax_0+by_0+cz_0+d|}{\sqrt{a^2+b^2+c^2}}.$$
Ici $a=2$, $b=-1$, $c=2$, $d=-4$ et $(x_0\,;\,y_0\,;\,z_0)=(0\,;\,2\,;\,0)$. Le numérateur vaut
$$\left|2\times0-2+2\times0-4\right|=|-6|=6.$$
Le dénominateur vaut
$$\sqrt{2^2+(-1)^2+2^2}=\sqrt{4+1+4}=\sqrt9=3.$$
Ainsi,
$$d(M,\mathcal{P})=\frac{6}{3}=2.$$
On peut aussi calculer le projeté orthogonal $H$ de $M$ sur $\mathcal{P}$ : comme $2\times0-2+0-4=-6$, on a
$$H=M-\frac{-6}{9}\,n=(0\,;\,2\,;\,0)+\frac23(2\,;\,-1\,;\,2)=\left(\frac43\,;\,\frac43\,;\,\frac43\right),$$
et $MH=\left\|\left(\frac43\,;\,-\frac23\,;\,\frac43\right)\right\|=\frac13\sqrt{16+4+16}=\frac63=2$.

La distance demandée est donc
$$d(M,\mathcal{P})=2.$$`,
          skills: ["Distance point-plan", "Vecteur normal", "Projeté orthogonal"],
        },
        {
          id: "6",
          label: "6.",
          prompt: r`Parmi les affirmations suivantes relatives à la droite $d$, au plan $\mathcal{P}$ et au point $M$, lesquelles sont vraies ?`,
          options: [
            r`La droite $d$ est orthogonale au plan $\mathcal{P}$.`,
            r`La droite $d$ est parallèle au plan $\mathcal{P}$.`,
            r`La droite $d$ coupe le plan $\mathcal{P}$ au point $J(4\,;\,4\,;\,0)$.`,
            r`La distance du point $M$ au plan $\mathcal{P}$ est égale à $2$.`,
            r`Le projeté orthogonal de $M$ sur $\mathcal{P}$ est le point $H\left(\frac43\,;\,\frac43\,;\,\frac43\right)$.`,
          ],
          answer: { type: "multi", correct: [2, 3, 4] },
          points: 2,
          solution: r`**Proposition 1 (indice 0).** Pour que $d$ soit orthogonale à $\mathcal{P}$, il faudrait que $u(2\,;\,1\,;\,-1)$ soit colinéaire à $n(2\,;\,-1\,;\,2)$. Or $u\cdot n=4-1-2=1\neq 0$ : les vecteurs ne sont pas colinéaires. La proposition est fausse.

**Proposition 2 (indice 1).** Une droite est parallèle à $\mathcal{P}$ (ou contenue dedans) lorsque son vecteur directeur est orthogonal à $n$. Ici $u\cdot n=1\neq 0$, donc $d$ n'est pas parallèle à $\mathcal{P}$. La proposition est fausse.

**Proposition 3 (indice 2).** Pour $t=1$, les équations de $d$ donnent
$$x=2+2=4,\qquad y=3+1=4,\qquad z=1-1=0.$$
Le point $J(4\,;\,4\,;\,0)$ appartient à $d$, et il appartient à $\mathcal{P}$ car $2\times4-4+2\times0-4=8-4-4=0$. La proposition est vraie.

**Proposition 4 (indice 3).** C'est le résultat de la question 5 : $d(M,\mathcal{P})=2$. La proposition est vraie.

**Proposition 5 (indice 4).** Le calcul de la question 5 donne précisément $H\left(\frac43\,;\,\frac43\,;\,\frac43\right)$. Vérifions que $H\in\mathcal{P}$ : $2\times\frac43-\frac43+2\times\frac43-4=\frac83-\frac43+\frac83-4=\frac{12}{3}-4=0$. La proposition est vraie.

Les propositions vraies sont donc les propositions 3, 4 et 5 (indices 2, 3 et 4).`,
          skills: ["Orthogonalité", "Parallélisme", "Intersection", "Distance point-plan", "Projeté orthogonal"],
        },
      ],
    },
    {
      id: "ex3",
      title: "Exercice 3 — Sphère et plan sécant",
      statement: r`Dans un repère orthonormé de l'espace, on considère l'ensemble $\mathcal{S}$ d'équation
$$x^2+y^2+z^2-4x+2y-2z-10=0$$
et le plan $\mathcal{P}$ d'équation $2x-y+2z-1=0$.`,
      questions: [
        {
          id: "7",
          label: "7.",
          prompt: r`Montrer que $\mathcal{S}$ est une sphère et donner son rayon $R$.`,
          answer: { type: "numeric", value: 4, tolerance: 0 },
          points: 1.25,
          solution: r`Regroupons les termes en $x$, en $y$ et en $z$, puis faisons apparaître des carrés :
$$x^2-4x=(x-2)^2-4,$$
$$y^2+2y=(y+1)^2-1,$$
$$z^2-2z=(z-1)^2-1.$$
En remplaçant dans l'équation de $\mathcal{S}$ :
$$(x-2)^2-4+(y+1)^2-1+(z-1)^2-1-10=0.$$
La somme des constantes vaut $-4-1-1-10=-16$, donc
$$(x-2)^2+(y+1)^2+(z-1)^2=16.$$
C'est l'équation d'une sphère de centre $\Omega(2\,;\,-1\,;\,1)$ et de rayon $R=\sqrt{16}=4$. En effet, pour tout point $M(x\,;\,y\,;\,z)$,
$$M\in\mathcal{S}\iff \Omega M^2=16\iff \Omega M=4.$$

Le rayon demandé est donc
$$R=4.$$`,
          skills: ["Sphère", "Forme canonique", "Centre et rayon"],
        },
        {
          id: "8",
          label: "8.",
          prompt: r`Le plan $\mathcal{P}$ coupe la sphère $\mathcal{S}$ suivant un cercle. Calculer le carré du rayon de ce cercle.`,
          answer: { type: "numeric", value: 12, tolerance: 0 },
          points: 1.75,
          solution: r`Le centre de la sphère est $\Omega(2\,;\,-1\,;\,1)$ et son rayon est $R=4$. Le plan $\mathcal{P}:2x-y+2z-1=0$ a pour vecteur normal $n(2\,;\,-1\,;\,2)$ et pour distance au centre :
$$d(\Omega,\mathcal{P})=\frac{|2\times2-(-1)+2\times1-1|}{\sqrt{2^2+(-1)^2+2^2}}
=\frac{|4+1+2-1|}{3}=\frac{6}{3}=2.$$
Comme $2<4$, le plan coupe bien la sphère suivant un cercle.

Le centre $H$ de ce cercle est le projeté orthogonal de $\Omega$ sur $\mathcal{P}$. Le rayon $r$ du cercle vérifie alors, dans le triangle rectangle $\Omega HM$ où $M$ est un point du cercle,
$$R^2=d(\Omega,\mathcal{P})^2+r^2.$$
On obtient donc
$$r^2=4^2-2^2=16-4=12.$$
Ainsi le rayon du cercle vaut $r=\sqrt{12}=2\sqrt3$.

Le carré du rayon demandé est donc
$$r^2=12.$$`,
          skills: ["Sphère", "Distance point-plan", "Section par un plan", "Pythagore"],
        },
        {
          id: "9",
          label: "9.",
          prompt: r`Parmi les quatre plans proposés, lequel est tangent à la sphère $\mathcal{S}$ ?`,
          options: [
            r`Le plan d'équation $x=5$`,
            r`Le plan d'équation $z=5$`,
            r`Le plan d'équation $x=0$`,
            r`Le plan d'équation $y=4$`,
          ],
          answer: { type: "qcm", correct: [1] },
          points: 2,
          solution: r`Un plan est tangent à la sphère $\mathcal{S}$ de centre $\Omega(2\,;\,-1\,;\,1)$ et de rayon $R=4$ si et seulement si sa distance à $\Omega$ est égale à $4$.

- **Plan $x=5$ (indice 0).** Sa distance à $\Omega$ est $|2-5|=3<4$ : il coupe la sphère suivant un cercle. Ce plan n'est pas tangent.
- **Plan $z=5$ (indice 1).** Sa distance à $\Omega$ est $|1-5|=4=R$ : il est tangent à la sphère, au point $(2\,;\,-1\,;\,5)$. C'est la bonne réponse.
- **Plan $x=0$ (indice 2).** Sa distance à $\Omega$ est $|2-0|=2<4$ : il coupe la sphère suivant un cercle. Ce plan n'est pas tangent.
- **Plan $y=4$ (indice 3).** Sa distance à $\Omega$ est $|-1-4|=5>4$ : il ne rencontre pas la sphère. Ce plan n'est pas tangent.

La bonne réponse est donc la deuxième proposition (indice 1).`,
          skills: ["Sphère", "Plan tangent", "Distance point-plan", "Positions relatives"],
        },
      ],
    },
    {
      id: "ex4",
      title: "Exercice 4 — Deux plans parallèles et une droite orthogonale",
      statement: r`Dans un repère orthonormé de l'espace, on considère les plans
$$\mathcal{P}_1:x+2y-2z+2=0,\qquad \mathcal{P}_2:2x+4y-4z-5=0,$$
et la droite $\Delta$ définie par
$$\begin{cases} x=t \\ y=2t \\ z=1-2t \end{cases},\qquad t\in\mathbb{R}.$$`,
      questions: [
        {
          id: "10",
          label: "10.",
          prompt: r`Justifier que les plans $\mathcal{P}_1$ et $\mathcal{P}_2$ sont parallèles, puis calculer leur distance.`,
          answer: { type: "numeric", value: 1.5, tolerance: 0 },
          points: 1.75,
          solution: r`Un vecteur normal à $\mathcal{P}_1$ est $n_1(1\,;\,2\,;\,-2)$ et un vecteur normal à $\mathcal{P}_2$ est $n_2(2\,;\,4\,;\,-4)$. On remarque que $n_2=2n_1$, donc les vecteurs normaux sont colinéaires : les deux plans sont parallèles.

En divisant l'équation de $\mathcal{P}_2$ par $2$, on obtient
$$\mathcal{P}_2:x+2y-2z-\frac52=0.$$
Les équations de $\mathcal{P}_1$ et de $\mathcal{P}_2$ ont les mêmes coefficients devant $x$, $y$, $z$ mais des termes constants différents ($2$ et $-\frac52$) : les plans sont strictement parallèles.

La distance entre deux plans parallèles d'équations $ax+by+cz+d=0$ et $ax+by+cz+d'=0$ vaut
$$\frac{|d'-d|}{\sqrt{a^2+b^2+c^2}}.$$
Ici $a=1$, $b=2$, $c=-2$, $d=2$ et $d'=-\frac52$, donc
$$\frac{\left|-\frac52-2\right|}{\sqrt{1^2+2^2+(-2)^2}}=\frac{\frac92}{3}=\frac32.$$
On peut aussi choisir le point $A(0\,;\,0\,;\,1)$ de $\mathcal{P}_1$ et calculer sa distance à $\mathcal{P}_2$ :
$$d(A,\mathcal{P}_2)=\frac{|0+0-4-5|}{\sqrt{2^2+4^2+(-4)^2}}=\frac{9}{6}=\frac32.$$

La distance demandée est donc
$$\frac32=1{,}5.$$`,
          skills: ["Plans parallèles", "Vecteur normal", "Distance entre deux plans"],
        },
        {
          id: "11",
          label: "11.",
          prompt: r`La droite $\Delta$ coupe $\mathcal{P}_2$ en un point $B$. Donner la valeur du paramètre $t$ qui correspond à ce point $B$.`,
          answer: { type: "numeric", value: 0.5, tolerance: 0 },
          points: 1.25,
          solution: r`Un point de $\Delta$ de paramètre $t$ appartient à $\mathcal{P}_2$ si et seulement si
$$2t+4(2t)-4(1-2t)-5=0.$$
Développons :
$$2t+8t-4+8t-5=0,$$
soit
$$18t-9=0,\qquad\text{d'où}\qquad t=\frac12.$$
Le point d'intersection est alors
$$B\left(\frac12\,;\,1\,;\,1-2\times\frac12\right)=\left(\frac12\,;\,1\,;\,0\right).$$
Vérifions dans $\mathcal{P}_2$ : $2\times\frac12+4\times1-4\times0-5=1+4-5=0$.

Le paramètre demandé est donc
$$t=\frac12=0{,}5.$$`,
          skills: ["Représentation paramétrique", "Intersection droite-plan", "Équation"],
        },
        {
          id: "12",
          label: "12.",
          prompt: r`Parmi les affirmations suivantes concernant les plans $\mathcal{P}_1$, $\mathcal{P}_2$ et la droite $\Delta$, lesquelles sont vraies ?`,
          options: [
            r`Les plans $\mathcal{P}_1$ et $\mathcal{P}_2$ sont strictement parallèles.`,
            r`La droite $\Delta$ est orthogonale au plan $\mathcal{P}_1$.`,
            r`La droite $\Delta$ est entièrement contenue dans le plan $\mathcal{P}_1$.`,
            r`La droite $\Delta$ coupe le plan $\mathcal{P}_2$ au point $B\left(\frac12\,;\,1\,;\,0\right)$.`,
            r`La distance entre $\mathcal{P}_1$ et $\mathcal{P}_2$ est égale à la longueur $AB$, où $A$ est le point d'intersection de $\Delta$ et $\mathcal{P}_1$.`,
          ],
          answer: { type: "multi", correct: [0, 1, 3, 4] },
          points: 2,
          solution: r`**Proposition 1 (indice 0).** C'est le résultat de la question 10 : les plans sont strictement parallèles. La proposition est vraie.

**Proposition 2 (indice 1).** Un vecteur directeur de $\Delta$ est $u(1\,;\,2\,;\,-2)$, et un vecteur normal à $\mathcal{P}_1$ est $n_1(1\,;\,2\,;\,-2)$. On a donc $u=n_1$ : la droite $\Delta$ est bien orthogonale à $\mathcal{P}_1$. La proposition est vraie.

**Proposition 3 (indice 2).** Cherchons l'intersection de $\Delta$ et de $\mathcal{P}_1$. Pour un point de $\Delta$ de paramètre $t$,
$$t+2(2t)-2(1-2t)+2=0,$$
soit
$$t+4t-2+4t+2=9t=0,$$
d'où $t=0$. La droite coupe donc $\mathcal{P}_1$ au seul point $A(0\,;\,0\,;\,1)$ : elle n'est pas contenue dans $\mathcal{P}_1$. La proposition est fausse.

**Proposition 4 (indice 3).** C'est le résultat de la question 11 : $\Delta$ coupe $\mathcal{P}_2$ en $B\left(\frac12\,;\,1\,;\,0\right)$. La proposition est vraie.

**Proposition 5 (indice 4).** Le point $A(0\,;\,0\,;\,1)$ appartient à $\mathcal{P}_1$ (question précédente) et le point $B\left(\frac12\,;\,1\,;\,0\right)$ appartient à $\mathcal{P}_2$. La distance $AB$ vaut
$$AB=\sqrt{\left(\frac12-0\right)^2+(1-0)^2+(0-1)^2}=\sqrt{\frac14+1+1}=\sqrt{\frac94}=\frac32.$$
Or la distance entre les deux plans est aussi $\frac32$ (question 10). La proposition est vraie : en effet, la droite $\Delta$, orthogonale aux deux plans, réalise la plus courte distance entre eux.

Les propositions vraies sont donc les propositions 1, 2, 4 et 5 (indices 0, 1, 3 et 4).`,
          skills: ["Plans parallèles", "Orthogonalité", "Intersection", "Distance", "Synthèse"],
        },
      ],
    },
  ],
};

export default exam;
