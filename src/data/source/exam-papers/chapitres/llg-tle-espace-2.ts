import type { Exam } from "../../../types";

const r = String.raw;

/**
 * Devoir type LLG / Henry-IV — Géométrie dans l'espace n°2.
 * Plans parallèles et plans sécants, sphère et plan tangent, droites sécantes.
 */
const exam: Exam = {
  id: "llg-tle-espace-2",
  levelId: "terminale",
  chapterId: "tle-espace",
  title: "Devoir type LLG / Henry-IV — Géométrie dans l'espace (Tle spé) n°2",
  kind: "grand",
  durationMin: 105,
  description:
    "Trois exercices et douze questions notées séparément, type grands lycées (LLG, Henry-IV) : plans parallèles et plans sécants, sphère et plan tangent, droites sécantes et angle entre deux droites. Sujet original, non officiel.",
  questions: [],
  calculator: "none",
  tags: [
    "Type LLG / Henry-IV",
    "Sujet original",
    "Positions relatives",
    "Sphère",
    "Distances",
    "Produit scalaire",
  ],
  paper: [
    {
      id: "ex1",
      title: "Exercice 1 — Plans parallèles, plans sécants et distance",
      statement: r`Dans un repère orthonormé de l'espace, on considère les trois plans
$$\mathcal{P}_1:x+2y-2z+4=0,$$
$$\mathcal{P}_2:2x+4y-4z-10=0,$$
$$\mathcal{P}_3:x-y+z+1=0.$$
On note $d$ la droite intersection de $\mathcal{P}_1$ et de $\mathcal{P}_3$, et $A$ le point de coordonnées $(1\,;\,1\,;\,1)$.`,
      questions: [
        {
          id: "1",
          label: "1.",
          prompt: r`Justifier que les plans $\mathcal{P}_1$ et $\mathcal{P}_2$ sont strictement parallèles, puis calculer la distance entre ces deux plans.`,
          answer: { type: "numeric", value: 3, tolerance: 0 },
          points: 2,
          solution: r`Un vecteur normal à $\mathcal{P}_1$ est $n_1(1\,;\,2\,;\,-2)$ et un vecteur normal à $\mathcal{P}_2$ est $n_2(2\,;\,4\,;\,-4)$. On remarque que
$$n_2=2n_1,$$
donc $n_1$ et $n_2$ sont colinéaires : les plans $\mathcal{P}_1$ et $\mathcal{P}_2$ sont parallèles.

Pour savoir s'ils sont confondus ou strictement parallèles, divisons l'équation de $\mathcal{P}_2$ par $2$ :
$$\mathcal{P}_2:\ x+2y-2z-5=0.$$
Les équations de $\mathcal{P}_1$ et de $\mathcal{P}_2$ ont alors les mêmes coefficients devant $x$, $y$, $z$, mais des termes constants différents ($4$ et $-5$) : les plans ne sont pas confondus. Ils sont donc strictement parallèles.

La distance entre deux plans parallèles d'équations $ax+by+cz+d=0$ et $ax+by+cz+d'=0$ vaut
$$\frac{|d'-d|}{\sqrt{a^2+b^2+c^2}}.$$
Ici $a=1$, $b=2$, $c=-2$, $d=4$ et $d'=-5$, donc
$$d(\mathcal{P}_1,\mathcal{P}_2)=\frac{|-5-4|}{\sqrt{1^2+2^2+(-2)^2}}=\frac{9}{\sqrt{1+4+4}}=\frac{9}{3}=3.$$
On retrouve ce résultat en choisissant un point de $\mathcal{P}_1$, par exemple $O(0\,;\,0\,;\,2)$ qui vérifie $0+0-4+4=0$, et en calculant sa distance à $\mathcal{P}_2$.

La distance entre les deux plans est donc
$$3.$$`,
          skills: ["Plans parallèles", "Vecteur normal", "Distance entre deux plans"],
        },
        {
          id: "2",
          label: "2.",
          prompt: r`Quelle est la position relative des plans $\mathcal{P}_1$ et $\mathcal{P}_3$ ?`,
          options: [
            r`Ils sont confondus.`,
            r`Ils sont strictement parallèles.`,
            r`Ils sont sécants suivant une droite.`,
            r`Ils sont sécants en un seul point.`,
          ],
          answer: { type: "qcm", correct: [2] },
          points: 1.75,
          solution: r`Les vecteurs normaux sont $n_1(1\,;\,2\,;\,-2)$ pour $\mathcal{P}_1$ et $n_3(1\,;\,-1\,;\,1)$ pour $\mathcal{P}_3$. Ces deux vecteurs ne sont pas colinéaires : en effet, si $n_3=\lambda n_1$, la première coordonnée donnerait $\lambda=1$, mais alors la deuxième coordonnée de $\lambda n_1$ vaudrait $2$, et non $-1$.

Les plans $\mathcal{P}_1$ et $\mathcal{P}_3$ ne sont donc ni parallèles ni confondus. Dans l'espace, deux plans non parallèles sont toujours sécants suivant une droite : leur système d'équations admet une infinité de solutions formant une droite (et non un seul point), car une seule équation linéaire supplémentaire ne peut pas fixer les trois coordonnées.

La bonne réponse est donc la troisième proposition : les plans sont sécants suivant une droite (indice 2).`,
          skills: ["Positions relatives de deux plans", "Vecteur normal", "Colinéarité"],
        },
        {
          id: "3",
          label: "3.",
          prompt: r`Parmi les représentations paramétriques suivantes, laquelle représente la droite $d$ intersection de $\mathcal{P}_1$ et de $\mathcal{P}_3$ ?`,
          options: [
            r`$\begin{cases}x=-2\\ y=-1+t\\ z=t\end{cases},\ t\in\mathbb{R}$`,
            r`$\begin{cases}x=2\\ y=-1+t\\ z=t\end{cases},\ t\in\mathbb{R}$`,
            r`$\begin{cases}x=-2\\ y=-1-t\\ z=t\end{cases},\ t\in\mathbb{R}$`,
            r`$\begin{cases}x=-2\\ y=-1+t\\ z=-t\end{cases},\ t\in\mathbb{R}$`,
          ],
          answer: { type: "qcm", correct: [0] },
          points: 1.75,
          solution: r`Résolvons le système formé par les équations de $\mathcal{P}_1$ et $\mathcal{P}_3$ :
$$\begin{cases}x+2y-2z+4=0 \\ x-y+z+1=0\end{cases}.$$
La seconde équation donne $x=y-z-1$. En reportant dans la première :
$$(y-z-1)+2y-2z+4=0,$$
soit
$$3y-3z+3=0,\qquad\text{d'où}\qquad y=z-1.$$
On en déduit
$$x=(z-1)-z-1=-2.$$
En posant $z=t$ avec $t\in\mathbb{R}$, on obtient
$$\begin{cases}x=-2\\ y=-1+t\\ z=t\end{cases},\qquad t\in\mathbb{R}.$$
La droite $d$ est donc décrite par la première proposition (indice 0).

Vérifions les autres propositions :
- la deuxième (indice 1) impose $x=2$, or tous les points de $d$ ont $x=-2$ ;
- la troisième (indice 2) a pour vecteur directeur $(0\,;\,-1\,;\,1)$, dont le produit scalaire avec $n_1(1\,;\,2\,;\,-2)$ vaut $-2-2=-4\neq 0$, donc cette droite n'est pas parallèle à $\mathcal{P}_1$ ;
- la quatrième (indice 3) a pour vecteur directeur $(0\,;\,1\,;\,-1)$, dont le produit scalaire avec $n_1$ vaut $2+2=4\neq 0$, donc elle n'est pas non plus contenue dans $\mathcal{P}_1$.

La bonne réponse est donc la première proposition (indice 0).`,
          skills: ["Intersection de deux plans", "Représentation paramétrique", "Système d'équations"],
        },
        {
          id: "4",
          label: "4.",
          prompt: r`Calculer le carré de la distance du point $A(1\,;\,1\,;\,1)$ à la droite $d$.`,
          answer: { type: "numeric", value: 9.5, tolerance: 0 },
          points: 1.5,
          solution: r`D'après la question 3, la droite $d$ passe par le point $A_0(-2\,;\,-1\,;\,0)$ et a pour vecteur directeur $u(0\,;\,1\,;\,1)$.

Calculons le vecteur $\overrightarrow{A_0A}$ :
$$\overrightarrow{A_0A}=(1-(-2)\,;\,1-(-1)\,;\,1-0)=(3\,;\,2\,;\,1).$$
Le projeté orthogonal $H$ de $A$ sur $d$ s'écrit $H=A_0+t_0u$, où $t_0$ est donné par
$$t_0=\frac{\overrightarrow{A_0A}\cdot u}{\|u\|^2}.$$
Or $\overrightarrow{A_0A}\cdot u=3\times 0+2\times 1+1\times 1=3$ et $\|u\|^2=0^2+1^2+1^2=2$, donc $t_0=\dfrac32$. Ainsi
$$H=\left(-2\,;\,-1+\frac32\,;\,\frac32\right)=\left(-2\,;\,\frac12\,;\,\frac32\right).$$
Le vecteur $\overrightarrow{AH}$ vaut
$$\overrightarrow{AH}=\left(1-(-2)\,;\,1-\frac12\,;\,1-\frac32\right)=\left(3\,;\,\frac12\,;\,-\frac12\right).$$
Comme $H$ est le projeté orthogonal de $A$ sur $d$, la distance $AH$ est la distance de $A$ à $d$, et
$$AH^2=3^2+\left(\frac12\right)^2+\left(-\frac12\right)^2=9+\frac14+\frac14=\frac{19}{2}=9{,}5.$$
On peut aussi appliquer directement la formule $d(A,d)^2=\|\overrightarrow{A_0A}\|^2-\dfrac{(\overrightarrow{A_0A}\cdot u)^2}{\|u\|^2}=14-\dfrac{9}{2}=\dfrac{19}{2}$.

Le carré de la distance demandé est donc
$$9{,}5.$$`,
          skills: ["Distance point-droite", "Projeté orthogonal", "Produit scalaire"],
        },
      ],
    },
    {
      id: "ex2",
      title: "Exercice 2 — Sphère et plan tangent",
      statement: r`Dans un repère orthonormé de l'espace, on considère l'ensemble $\mathcal{S}$ d'équation
$$x^2+y^2+z^2-2x+4y-6z+5=0$$
et le plan $\mathcal{P}$ d'équation
$$2x-y+2z-1=0.$$`,
      questions: [
        {
          id: "5",
          label: "5.",
          prompt: r`Montrer que $\mathcal{S}$ est une sphère et donner la valeur de son rayon $R$.`,
          answer: { type: "numeric", value: 3, tolerance: 0 },
          points: 1.5,
          solution: r`Faisons apparaître la forme canonique de chaque trinôme en regroupant les termes en $x$, en $y$ et en $z$ :
$$x^2-2x=(x-1)^2-1,$$
$$y^2+4y=(y+2)^2-4,$$
$$z^2-6z=(z-3)^2-9.$$
En remplaçant dans l'équation de $\mathcal{S}$ :
$$(x-1)^2-1+(y+2)^2-4+(z-3)^2-9+5=0,$$
soit
$$(x-1)^2+(y+2)^2+(z-3)^2-9=0,$$
c'est-à-dire
$$(x-1)^2+(y+2)^2+(z-3)^2=9.$$
On reconnaît l'équation d'une sphère de centre $\Omega(1\,;\,-2\,;\,3)$ et de rayon $R=\sqrt9=3$. En effet, pour tout point $M(x\,;\,y\,;\,z)$,
$$M\in\mathcal{S}\iff \Omega M^2=9\iff \Omega M=3.$$

Le rayon de la sphère $\mathcal{S}$ est donc
$$R=3.$$`,
          skills: ["Sphère", "Forme canonique", "Centre et rayon"],
        },
        {
          id: "6",
          label: "6.",
          prompt: r`Calculer la distance du centre $\Omega$ de la sphère $\mathcal{S}$ au plan $\mathcal{P}$.`,
          answer: { type: "numeric", value: 3, tolerance: 0 },
          points: 1.5,
          solution: r`Le centre de la sphère est $\Omega(1\,;\,-2\,;\,3)$ et le plan $\mathcal{P}$ a pour équation $2x-y+2z-1=0$. La distance d'un point $M(x_0\,;\,y_0\,;\,z_0)$ à un plan $ax+by+cz+d=0$ est
$$d(M,\mathcal{P})=\frac{|ax_0+by_0+cz_0+d|}{\sqrt{a^2+b^2+c^2}}.$$
Ici $a=2$, $b=-1$, $c=2$, $d=-1$ et $(x_0\,;\,y_0\,;\,z_0)=(1\,;\,-2\,;\,3)$. Calculons le numérateur :
$$2\times 1-(-2)+2\times 3-1=2+2+6-1=9.$$
Le dénominateur vaut
$$\sqrt{2^2+(-1)^2+2^2}=\sqrt{4+1+4}=\sqrt9=3.$$
Ainsi,
$$d(\Omega,\mathcal{P})=\frac{|9|}{3}=3.$$
On remarque que cette distance est égale au rayon $R=3$ de la sphère : le plan $\mathcal{P}$ est donc tangent à la sphère $\mathcal{S}$.

La distance demandée est donc
$$d(\Omega,\mathcal{P})=3.$$`,
          skills: ["Distance point-plan", "Sphère", "Plan tangent"],
        },
        {
          id: "7",
          label: "7.",
          prompt: r`Le plan $\mathcal{P}$ est tangent à la sphère $\mathcal{S}$ en un point $H$. Quelles sont les coordonnées de ce point $H$ ?`,
          options: [
            r`$H(-1\,;\,-1\,;\,1)$`,
            r`$H(3\,;\,-3\,;\,5)$`,
            r`$H(-1\,;\,-3\,;\,1)$`,
            r`$H(1\,;\,-1\,;\,-1)$`,
          ],
          answer: { type: "qcm", correct: [0] },
          points: 1.5,
          solution: r`Le point de contact $H$ est le projeté orthogonal du centre $\Omega(1\,;\,-2\,;\,3)$ sur le plan $\mathcal{P}$. Le vecteur normal à $\mathcal{P}$ est $n(2\,;\,-1\,;\,2)$, donc $H$ s'écrit
$$H=\Omega+\lambda n$$
pour un certain réel $\lambda$. La condition $H\in\mathcal{P}$ donne
$$2(1+2\lambda)-(-2-\lambda)+2(3+2\lambda)-1=0.$$
Développons :
$$2+4\lambda+2+\lambda+6+4\lambda-1=0,$$
soit
$$9+9\lambda=0,\qquad\text{d'où}\qquad \lambda=-1.$$
Ainsi,
$$H=(1-2\,;\,-2+1\,;\,3-2)=(-1\,;\,-1\,;\,1).$$
La bonne réponse est donc la première proposition (indice 0).

*Vérifications :* $H$ appartient à $\mathcal{P}$ car $2(-1)-(-1)+2(1)-1=-2+1+2-1=0$, et $H$ appartient à $\mathcal{S}$ car
$$(-1-1)^2+(-1+2)^2+(1-3)^2=4+1+4=9.$$
De plus $\overrightarrow{\Omega H}=(-2\,;\,1\,;\,-2)=-n$ est bien normal au plan.`,
          skills: ["Plan tangent", "Projeté orthogonal", "Sphère"],
        },
        {
          id: "8",
          label: "8.",
          prompt: r`Parmi les propositions suivantes concernant la sphère $\mathcal{S}$ et le plan $\mathcal{P}$, lesquelles sont vraies ?`,
          options: [
            r`La sphère $\mathcal{S}$ a pour centre $\Omega(1\,;\,-2\,;\,3)$ et pour rayon $R=3$.`,
            r`Le plan $\mathcal{P}$ est tangent à $\mathcal{S}$ au point $H(-1\,;\,-1\,;\,1)$.`,
            r`Le point $A(4\,;\,-2\,;\,3)$ appartient à la sphère $\mathcal{S}$.`,
            r`Le plan d'équation $y=0$ est tangent à la sphère $\mathcal{S}$.`,
            r`Le plan d'équation $x=4$ est tangent à la sphère $\mathcal{S}$.`,
          ],
          answer: { type: "multi", correct: [0, 1, 2, 4] },
          points: 2,
          solution: r`Analysons chaque proposition.

**Proposition 1 (indice 0).** D'après la question 5, $\mathcal{S}$ a pour équation $(x-1)^2+(y+2)^2+(z-3)^2=9$, donc son centre est $\Omega(1\,;\,-2\,;\,3)$ et son rayon est $R=3$. La proposition est vraie.

**Proposition 2 (indice 1).** D'après les questions 6 et 7, la distance de $\Omega$ à $\mathcal{P}$ vaut $3=R$ et le point de contact est $H(-1\,;\,-1\,;\,1)$. La proposition est vraie.

**Proposition 3 (indice 2).** Calculons la distance de $A(4\,;\,-2\,;\,3)$ au centre $\Omega$ :
$$\Omega A^2=(4-1)^2+(-2-(-2))^2+(3-3)^2=3^2+0^2+0^2=9.$$
Donc $\Omega A=3=R$ et $A$ appartient à $\mathcal{S}$. La proposition est vraie.

**Proposition 4 (indice 3).** La distance de $\Omega(1\,;\,-2\,;\,3)$ au plan d'équation $y=0$ est
$$d(\Omega,(y=0))=\frac{|-2|}{\sqrt{0^2+1^2+0^2}}=2.$$
Comme $2<3=R$, ce plan coupe la sphère suivant un cercle (de centre $(1\,;\,0\,;\,3)$ et de rayon $\sqrt{9-4}=\sqrt5$) ; il n'est pas tangent. La proposition est fausse.

**Proposition 5 (indice 4).** La distance de $\Omega(1\,;\,-2\,;\,3)$ au plan d'équation $x=4$, c'est-à-dire $x-4=0$, vaut
$$d(\Omega,(x=4))=\frac{|1-4|}{\sqrt{1^2+0^2+0^2}}=3=R.$$
Le plan est donc tangent à $\mathcal{S}$ (au point $(4\,;\,-2\,;\,3)$). La proposition est vraie.

Les propositions vraies sont donc les propositions 1, 2, 3 et 5 (indices 0, 1, 2 et 4).`,
          skills: ["Sphère", "Plan tangent", "Distance point-plan", "Appartenance"],
        },
      ],
    },
    {
      id: "ex3",
      title: "Exercice 3 — Deux droites de l'espace",
      statement: r`Dans un repère orthonormé de l'espace, on considère les droites $\mathcal{D}_1$ et $\mathcal{D}_2$ définies par
$$\mathcal{D}_1:\begin{cases}x=1+2t\\ y=2-t\\ z=t\end{cases},\ t\in\mathbb{R},
\qquad
\mathcal{D}_2:\begin{cases}x=4+s\\ y=-2+2s\\ z=1+s\end{cases},\ s\in\mathbb{R}.$$
On considère également le point $E(3\,;\,1\,;\,1)$ et le plan $\mathcal{R}$ d'équation $x-z-3=0$.`,
      questions: [
        {
          id: "9",
          label: "9.",
          prompt: r`Justifier que $\mathcal{D}_1$ et $\mathcal{D}_2$ sont sécantes et déterminer les paramètres $t$ et $s$ de leur point d'intersection $I$. Donner l'abscisse $x_I$ de $I$.`,
          answer: { type: "numeric", value: 5, tolerance: 0 },
          points: 1.5,
          solution: r`Un point $M$ appartient à la fois à $\mathcal{D}_1$ et à $\mathcal{D}_2$ si et seulement s'il existe un réel $t$ et un réel $s$ tels que
$$\begin{cases}1+2t=4+s \\ 2-t=-2+2s \\ t=1+s\end{cases}.$$
La troisième équation donne $t=1+s$. En reportant dans la première :
$$1+2(1+s)=4+s,\qquad\text{soit}\qquad 3+2s=4+s,$$
d'où $s=1$. On en déduit $t=1+1=2$.

Vérifions la deuxième équation avec ces valeurs : $2-t=2-2=0$ et $-2+2s=-2+2=0$. Elle est bien satisfaite. Le système admet donc une unique solution $(t\,;\,s)=(2\,;\,1)$.

Le point d'intersection se calcule avec $t=2$ dans $\mathcal{D}_1$ :
$$I=(1+2\times 2\,;\,2-2\,;\,2)=(5\,;\,0\,;\,2).$$
On vérifie avec $s=1$ dans $\mathcal{D}_2$ : $(4+1\,;\,-2+2\,;\,1+1)=(5\,;\,0\,;\,2)$.

L'abscisse demandée est donc
$$x_I=5.$$`,
          skills: ["Positions relatives de deux droites", "Système d'équations", "Point d'intersection"],
        },
        {
          id: "10",
          label: "10.",
          prompt: r`Calculer le cosinus de l'angle aigu entre les droites $\mathcal{D}_1$ et $\mathcal{D}_2$.`,
          answer: { type: "numeric", value: 1 / 6 },
          points: 1.5,
          solution: r`Un vecteur directeur de $\mathcal{D}_1$ est $u(2\,;\,-1\,;\,1)$ et un vecteur directeur de $\mathcal{D}_2$ est $v(1\,;\,2\,;\,1)$.

Calculons leur produit scalaire :
$$u\cdot v=2\times 1+(-1)\times 2+1\times 1=2-2+1=1.$$
Calculons leurs normes :
$$\|u\|=\sqrt{2^2+(-1)^2+1^2}=\sqrt6,\qquad \|v\|=\sqrt{1^2+2^2+1^2}=\sqrt6.$$
Ainsi,
$$\cos(u,v)=\frac{u\cdot v}{\|u\|\,\|v\|}=\frac{1}{\sqrt6\times\sqrt6}=\frac16.$$
Comme ce cosinus est positif, l'angle $(u,v)$ est aigu et c'est bien l'angle aigu entre les deux droites. On a donc
$$\cos\theta=\frac16.$$
L'angle vaut environ $80{,}4^\circ$ (ou $1{,}403$ radian), mais seul le cosinus exact est demandé.

La valeur demandée est donc
$$\frac16.$$`,
          skills: ["Angle entre deux droites", "Produit scalaire", "Norme"],
        },
        {
          id: "11",
          label: "11.",
          prompt: r`Parmi les équations suivantes, laquelle est une équation cartésienne du plan contenant les deux droites $\mathcal{D}_1$ et $\mathcal{D}_2$ ?`,
          options: [
            r`$3x+y-5z-5=0$`,
            r`$3x+y+5z-5=0$`,
            r`$3x-y-5z+5=0$`,
            r`$x+2y+z-7=0$`,
          ],
          answer: { type: "qcm", correct: [0] },
          points: 1.75,
          solution: r`Les droites $\mathcal{D}_1$ et $\mathcal{D}_2$ sont sécantes en $I(5\,;\,0\,;\,2)$ (question 9) et ont pour vecteurs directeurs $u(2\,;\,-1\,;\,1)$ et $v(1\,;\,2\,;\,1)$, qui ne sont pas colinéaires. Elles déterminent donc un unique plan $\Pi$.

Un vecteur normal $n$ à $\Pi$ est orthogonal à $u$ et à $v$. Posons $n(a\,;\,b\,;\,c)$ :
$$\begin{cases}2a-b+c=0 \\ a+2b+c=0\end{cases}.$$
En soustrayant la seconde équation de la première, on obtient $a-3b=0$, soit $a=3b$. La seconde équation donne alors $3b+2b+c=0$, donc $c=-5b$. En choisissant $b=1$, on obtient $n(3\,;\,1\,;\,-5)$.

Le plan $\Pi$ passe par $I(5\,;\,0\,;\,2)$ et admet $n$ pour vecteur normal, donc
$$3(x-5)+1(y-0)-5(z-2)=0,$$
soit
$$3x-15+y-5z+10=0,$$
c'est-à-dire
$$3x+y-5z-5=0.$$
La bonne réponse est donc la première proposition (indice 0).

*Vérification rapide :* pour $I(5\,;\,0\,;\,2)$, on obtient $15+0-10-5=0$. Les autres équations ne conviennent pas : par exemple, $3x+y+5z-5=0$ donne $15+0+10-5=20\neq 0$ en $I$.`,
          skills: ["Plan défini par deux droites sécantes", "Vecteur normal", "Équation cartésienne"],
        },
        {
          id: "12",
          label: "12.",
          prompt: r`Parmi les propositions suivantes concernant les droites $\mathcal{D}_1$, $\mathcal{D}_2$, le point $E(3\,;\,1\,;\,1)$ et le plan $\mathcal{R}$ d'équation $x-z-3=0$, lesquelles sont vraies ?`,
          options: [
            r`Les droites $\mathcal{D}_1$ et $\mathcal{D}_2$ sont orthogonales.`,
            r`Les droites $\mathcal{D}_1$ et $\mathcal{D}_2$ se coupent au point $I(5\,;\,0\,;\,2)$.`,
            r`Le point $E(3\,;\,1\,;\,1)$ appartient à la droite $\mathcal{D}_1$.`,
            r`La droite $\mathcal{D}_2$ est contenue dans le plan $\mathcal{R}$ d'équation $x-z-3=0$.`,
            r`La droite $\mathcal{D}_1$ est orthogonale au plan $\mathcal{R}$ d'équation $x-z-3=0$.`,
          ],
          answer: { type: "multi", correct: [1, 2, 3] },
          points: 1.75,
          solution: r`Reprenons chaque proposition.

**Proposition 1 (indice 0).** D'après la question 10, $\cos(u,v)=\dfrac16\neq 0$, donc $u\cdot v=1\neq 0$. Les vecteurs directeurs ne sont pas orthogonaux : les droites ne sont pas orthogonales. La proposition est fausse.

**Proposition 2 (indice 1).** C'est le résultat de la question 9 : les droites se coupent en $I(5\,;\,0\,;\,2)$. La proposition est vraie.

**Proposition 3 (indice 2).** Cherchons $t$ tel que le point de $\mathcal{D}_1$ de paramètre $t$ soit $E(3\,;\,1\,;\,1)$. Les équations donnent $1+2t=3$, $2-t=1$ et $t=1$, qui donnent toutes $t=1$. Le point $E$ appartient donc à $\mathcal{D}_1$. La proposition est vraie.

**Proposition 4 (indice 3).** La droite $\mathcal{D}_2$ passe par $B(4\,;\,-2\,;\,1)$ et a pour vecteur directeur $v(1\,;\,2\,;\,1)$. Le plan $\mathcal{R}$ a pour vecteur normal $n_{\mathcal{R}}(1\,;\,0\,;\,-1)$.
- $B\in\mathcal{R}$ car $4-1-3=0$.
- $v\cdot n_{\mathcal{R}}=1\times 1+2\times 0+1\times(-1)=0$, donc $v$ est orthogonal à $n_{\mathcal{R}}$ : la droite est parallèle à $\mathcal{R}$.

Comme elle possède un point dans $\mathcal{R}$, elle est contenue dans $\mathcal{R}$. La proposition est vraie.

**Proposition 5 (indice 4).** Pour que $\mathcal{D}_1$ soit orthogonale à $\mathcal{R}$, son vecteur directeur $u(2\,;\,-1\,;\,1)$ devrait être colinéaire à $n_{\mathcal{R}}(1\,;\,0\,;\,-1)$. Ce n'est pas le cas : le rapport des premières coordonnées vaut $2$, mais la deuxième coordonnée de $2n_{\mathcal{R}}$ vaut $0\neq -1$. La proposition est fausse.

Les propositions vraies sont donc les propositions 2, 3 et 4 (indices 1, 2 et 3).`,
          skills: ["Orthogonalité", "Appartenance", "Droite contenue dans un plan", "Positions relatives"],
        },
      ],
    },
  ],
};

export default exam;
