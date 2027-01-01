import type { Exam } from "../../../types";

const r = String.raw;

/**
 * Devoir type LLG / Henry-IV — Géométrie dans l'espace n°1.
 * Repérage dans un cube, vecteurs et plan, droite et plan, distances.
 */
const exam: Exam = {
  id: "llg-tle-espace-1",
  levelId: "terminale",
  chapterId: "tle-espace",
  title: "Devoir type LLG / Henry-IV — Géométrie dans l'espace (Tle spé) n°1",
  kind: "grand",
  durationMin: 90,
  description:
    "Trois exercices et dix questions notées séparément, type grands lycées (LLG, Henry-IV) : repérage dans un cube, vecteurs et équation cartésienne de plan, intersection et distance d'une droite à un plan. Sujet original, non officiel.",
  questions: [],
  calculator: "none",
  tags: [
    "Type LLG / Henry-IV",
    "Sujet original",
    "Repérage dans l'espace",
    "Vecteurs",
    "Plan",
    "Distance",
  ],
  paper: [
    {
      id: "ex1",
      title: "Exercice 1 — Repérage dans un cube",
      statement: r`Dans un repère orthonormé de l'espace, on considère le cube $ABCDEFGH$ défini par les points
$$A(0\,;\,0\,;\,0),\quad B(1\,;\,0\,;\,0),\quad D(0\,;\,1\,;\,0),\quad E(0\,;\,0\,;\,1),$$
$$C(1\,;\,1\,;\,0),\quad F(1\,;\,0\,;\,1),\quad H(0\,;\,1\,;\,1),\quad G(1\,;\,1\,;\,1).$$
On note $I$ le centre du cube, c'est-à-dire le milieu de la diagonale $[AG]$. Les distances et les produits scalaires se calculent dans ce repère orthonormé.`,
      questions: [
        {
          id: "1",
          label: "1.",
          prompt: r`Déterminer les coordonnées du point $I$, puis calculer $BI^2$.`,
          answer: { type: "numeric", value: 0.75, tolerance: 0 },
          points: 1.75,
          solution: r`Le point $I$ est le milieu du segment $[AG]$. Or $A(0\,;\,0\,;\,0)$ et $G(1\,;\,1\,;\,1)$, donc
$$I\left(\frac{0+1}{2}\,;\,\frac{0+1}{2}\,;\,\frac{0+1}{2}\right)=\left(\frac12\,;\,\frac12\,;\,\frac12\right).$$
On peut vérifier que ce point est bien le centre du cube : il est à égale distance des huit sommets.

Calculons maintenant le vecteur $\overrightarrow{BI}$ :
$$\overrightarrow{BI}=\left(\frac12-1\,;\,\frac12-0\,;\,\frac12-0\right)=\left(-\frac12\,;\,\frac12\,;\,\frac12\right).$$
La norme au carré est la somme des carrés des coordonnées :
$$BI^2=\left(-\frac12\right)^2+\left(\frac12\right)^2+\left(\frac12\right)^2=\frac14+\frac14+\frac14=\frac34.$$
Ainsi $BI=\dfrac{\sqrt3}{2}$, ce qui correspond à la moitié de la diagonale du cube, égale à $\sqrt3$.

La valeur demandée est donc
$$BI^2=\frac34=0{,}75.$$`,
          skills: ["Repérage", "Milieu", "Norme", "Distance"],
        },
        {
          id: "2",
          label: "2.",
          prompt: r`Parmi les propositions suivantes relatives au cube $ABCDEFGH$ et à ses diagonales, lesquelles sont vraies ?`,
          options: [
            r`Les droites $(AC)$ et $(EG)$ sont parallèles.`,
            r`Les vecteurs $\overrightarrow{AB}$, $\overrightarrow{AD}$ et $\overrightarrow{AG}$ sont coplanaires.`,
            r`Les droites $(AG)$ et $(BD)$ sont orthogonales.`,
            r`Le triangle $BDE$ est équilatéral.`,
            r`Le triangle $ABG$ est rectangle en $A$.`,
          ],
          answer: { type: "multi", correct: [0, 2, 3] },
          points: 2.25,
          solution: r`Calculons d'abord les coordonnées des vecteurs utiles :
$$\overrightarrow{AB}=(1\,;\,0\,;\,0),\qquad \overrightarrow{AD}=(0\,;\,1\,;\,0),\qquad \overrightarrow{AG}=(1\,;\,1\,;\,1).$$
On a aussi $\overrightarrow{AC}=(1\,;\,1\,;\,0)$ et $\overrightarrow{EG}=\overrightarrow{AG}-\overrightarrow{AE}=(1\,;\,1\,;\,0)$.

**Proposition 1 (indice 0).** Comme $\overrightarrow{AC}=\overrightarrow{EG}$, les droites $(AC)$ et $(EG)$ ont la même direction : elles sont parallèles (et distinctes, car $E\notin(AC)$). La proposition est vraie.

**Proposition 2 (indice 1).** Les vecteurs $\overrightarrow{AB}$ et $\overrightarrow{AD}$ ne sont pas colinéaires. Si $\overrightarrow{AG}=\alpha\overrightarrow{AB}+\beta\overrightarrow{AD}$, alors en comparant les cotes on obtient $1=0$, ce qui est impossible. Les trois vecteurs ne sont donc pas coplanaires. La proposition est fausse.

**Proposition 3 (indice 2).** On a $\overrightarrow{BD}=\overrightarrow{AD}-\overrightarrow{AB}=(-1\,;\,1\,;\,0)$, donc
$$\overrightarrow{AG}\cdot\overrightarrow{BD}=1\times(-1)+1\times 1+1\times 0=0.$$
Les droites $(AG)$ et $(BD)$ sont orthogonales. La proposition est vraie.

**Proposition 4 (indice 3).** Calculons les trois côtés du triangle $BDE$ :
$$BD^2=(-1)^2+1^2+0^2=2,\qquad BE^2=(-1)^2+0^2+1^2=2,\qquad DE^2=0^2+(-1)^2+1^2=2.$$
Les trois côtés ont la même longueur $\sqrt2$ : le triangle $BDE$ est équilatéral. La proposition est vraie.

**Proposition 5 (indice 4).** On a $\overrightarrow{AB}=(1\,;\,0\,;\,0)$ et $\overrightarrow{AG}=(1\,;\,1\,;\,1)$, donc
$$\overrightarrow{AB}\cdot\overrightarrow{AG}=1\times 1+0\times 1+0\times 1=1\neq 0.$$
L'angle en $A$ n'est pas droit : le triangle $ABG$ n'est pas rectangle en $A$. La proposition est fausse.

Les propositions vraies sont donc les propositions 1, 3 et 4 (indices 0, 2 et 3).`,
          skills: ["Vecteurs", "Colinéarité", "Coplanarité", "Produit scalaire", "Orthogonalité"],
        },
        {
          id: "3",
          label: "3.",
          prompt: r`Calculer le produit scalaire $\overrightarrow{BG}\cdot\overrightarrow{BE}$.`,
          answer: { type: "numeric", value: 1, tolerance: 0 },
          points: 1.5,
          solution: r`Exprimons les deux vecteurs à l'aide des coordonnées des points $B(1\,;\,0\,;\,0)$, $G(1\,;\,1\,;\,1)$ et $E(0\,;\,0\,;\,1)$ :
$$\overrightarrow{BG}=(1-1\,;\,1-0\,;\,1-0)=(0\,;\,1\,;\,1),$$
$$\overrightarrow{BE}=(0-1\,;\,0-0\,;\,1-0)=(-1\,;\,0\,;\,1).$$
Dans un repère orthonormé, le produit scalaire est la somme des produits des coordonnées correspondantes :
$$\overrightarrow{BG}\cdot\overrightarrow{BE}=0\times(-1)+1\times 0+1\times 1=1.$$
On peut aussi utiliser la formule $\overrightarrow{BG}\cdot\overrightarrow{BE}=\dfrac12\left(BG^2+BE^2-GE^2\right)$ : ici $BG^2=2$, $BE^2=2$ et $GE^2=2$, donc le produit vaut $\dfrac12(2+2-2)=1$.

La valeur demandée est donc
$$\overrightarrow{BG}\cdot\overrightarrow{BE}=1.$$`,
          skills: ["Produit scalaire", "Vecteurs", "Repérage"],
        },
        {
          id: "4",
          label: "4.",
          prompt: r`Calculer $\overrightarrow{BA}\cdot\overrightarrow{BG}$ et en déduire la nature du triangle $ABG$.`,
          answer: { type: "numeric", value: 0, tolerance: 0 },
          points: 1.5,
          solution: r`On a $B(1\,;\,0\,;\,0)$, $A(0\,;\,0\,;\,0)$ et $G(1\,;\,1\,;\,1)$, donc
$$\overrightarrow{BA}=(-1\,;\,0\,;\,0),\qquad \overrightarrow{BG}=(0\,;\,1\,;\,1).$$
Le produit scalaire vaut
$$\overrightarrow{BA}\cdot\overrightarrow{BG}=(-1)\times 0+0\times 1+0\times 1=0.$$
Les vecteurs $\overrightarrow{BA}$ et $\overrightarrow{BG}$ sont donc orthogonaux : le triangle $ABG$ est rectangle en $B$.

On peut vérifier la réciproque du théorème de Pythagore : $BA^2=1$, $BG^2=0^2+1^2+1^2=2$ et $AG^2=1^2+1^2+1^2=3$, d'où $BA^2+BG^2=1+2=3=AG^2$, ce qui confirme que le triangle est rectangle en $B$.

La valeur demandée est donc
$$\overrightarrow{BA}\cdot\overrightarrow{BG}=0.$$`,
          skills: ["Produit scalaire", "Orthogonalité", "Triangle rectangle"],
        },
      ],
    },
    {
      id: "ex2",
      title: "Exercice 2 — Vecteurs et plan de l'espace",
      statement: r`Dans un repère orthonormé de l'espace, on considère les points
$$A(1\,;\,1\,;\,0),\qquad B(2\,;\,0\,;\,1),\qquad C(0\,;\,2\,;\,1).$$
On s'intéresse au plan $(ABC)$ et à quelques points de l'espace.`,
      questions: [
        {
          id: "5",
          label: "5.",
          prompt: r`Parmi les équations suivantes, laquelle est une équation cartésienne du plan $(ABC)$ ?`,
          options: [
            r`$x+y-2=0$`,
            r`$x-y=0$`,
            r`$x+y+z-2=0$`,
            r`$x+y+2=0$`,
          ],
          answer: { type: "qcm", correct: [0] },
          points: 2.5,
          solution: r`Déterminons un vecteur normal au plan $(ABC)$. On a
$$\overrightarrow{AB}=(2-1\,;\,0-1\,;\,1-0)=(1\,;\,-1\,;\,1),$$
$$\overrightarrow{AC}=(0-1\,;\,2-1\,;\,1-0)=(-1\,;\,1\,;\,1).$$
Ces deux vecteurs ne sont pas colinéaires, donc les points $A$, $B$, $C$ ne sont pas alignés et définissent bien un unique plan.

Cherchons $n(x\,;\,y\,;\,z)$ orthogonal à $\overrightarrow{AB}$ et à $\overrightarrow{AC}$ :
$$\begin{cases} x-y+z=0 \\ -x+y+z=0 \end{cases}.$$
En additionnant les deux équations, on obtient $2z=0$, donc $z=0$. La première équation donne alors $x=y$. En choisissant $x=1$, on obtient $n(1\,;\,1\,;\,0)$.

Le plan $(ABC)$ passe par $A(1\,;\,1\,;\,0)$ et admet $n(1\,;\,1\,;\,0)$ pour vecteur normal, donc son équation est
$$1(x-1)+1(y-1)+0(z-0)=0,$$
soit
$$x+y-2=0.$$
La bonne réponse est donc la première proposition (indice 0).

*Vérification :* $A$ donne $1+1-2=0$, $B$ donne $2+0-2=0$ et $C$ donne $0+2-2=0$.`,
          skills: ["Plan", "Vecteur normal", "Équation cartésienne"],
        },
        {
          id: "6",
          label: "6.",
          prompt: r`Parmi les points suivants, lesquels appartiennent au plan $(ABC)$ ?`,
          options: [
            r`$D(3\,;\,-1\,;\,5)$`,
            r`$E(1\,;\,0\,;\,1)$`,
            r`$F(2\,;\,0\,;\,3)$`,
            r`$G(0\,;\,0\,;\,0)$`,
            r`$K(-1\,;\,3\,;\,7)$`,
          ],
          answer: { type: "multi", correct: [0, 2, 4] },
          points: 2,
          solution: r`D'après la question précédente, le plan $(ABC)$ a pour équation cartésienne $x+y-2=0$. Un point $M(x\,;\,y\,;\,z)$ appartient à ce plan si et seulement si $x+y-2=0$ ; la cote $z$ n'intervient pas, ce qui est cohérent avec le fait que le vecteur normal $n(1\,;\,1\,;\,0)$ a une cote nulle (le plan est parallèle à l'axe $(Oz)$).

Testons chaque point.

- **Point $D(3\,;\,-1\,;\,5)$** : $3+(-1)-2=0$. Le point $D$ appartient au plan.
- **Point $E(1\,;\,0\,;\,1)$** : $1+0-2=-1\neq 0$. Le point $E$ n'appartient pas au plan.
- **Point $F(2\,;\,0\,;\,3)$** : $2+0-2=0$. Le point $F$ appartient au plan.
- **Point $G(0\,;\,0\,;\,0)$** : $0+0-2=-2\neq 0$. Le point $G$ n'appartient pas au plan.
- **Point $K(-1\,;\,3\,;\,7)$** : $-1+3-2=0$. Le point $K$ appartient au plan.

Les points qui appartiennent au plan $(ABC)$ sont donc $D$, $F$ et $K$ (indices 0, 2 et 4).`,
          skills: ["Appartenance à un plan", "Équation cartésienne"],
        },
        {
          id: "7",
          label: "7.",
          prompt: r`Calculer $BC^2$.`,
          answer: { type: "numeric", value: 8, tolerance: 0 },
          points: 2,
          solution: r`Les points sont $B(2\,;\,0\,;\,1)$ et $C(0\,;\,2\,;\,1)$. Le vecteur $\overrightarrow{BC}$ a pour coordonnées
$$\overrightarrow{BC}=(0-2\,;\,2-0\,;\,1-1)=(-2\,;\,2\,;\,0).$$
La norme au carré est la somme des carrés des coordonnées :
$$BC^2=(-2)^2+2^2+0^2=4+4=8.$$
Ainsi $BC=\sqrt8=2\sqrt2$.

On peut remarquer que $AB^2=\|\overrightarrow{AB}\|^2=1^2+(-1)^2+1^2=3$ et $AC^2=(-1)^2+1^2+1^2=3$. Comme $AB=AC=\sqrt3$, le triangle $ABC$ est isocèle en $A$ ; il n'est pas rectangle en $A$ car $AB^2+AC^2=6\neq 8=BC^2$.

La valeur demandée est donc
$$BC^2=8.$$`,
          skills: ["Distance", "Norme", "Vecteurs"],
        },
      ],
    },
    {
      id: "ex3",
      title: "Exercice 3 — Intersection d'une droite et d'un plan, distance",
      statement: r`Dans un repère orthonormé de l'espace, on considère la droite $d$ de représentation paramétrique
$$\begin{cases} x=1+2t \\ y=-1+t \\ z=3-t \end{cases},\qquad t\in\mathbb{R},$$
et le plan $\mathcal{P}$ d'équation cartésienne
$$2x-y+2z-10=0.$$
On considère également les points $A(1\,;\,-1\,;\,3)$, $B(0\,;\,2\,;\,6)$ et $M(2\,;\,0\,;\,0)$.`,
      questions: [
        {
          id: "8",
          label: "8.",
          prompt: r`Justifier que la droite $d$ et le plan $\mathcal{P}$ sont sécants, puis déterminer les coordonnées de leur point d'intersection $I$. Donner la cote $z_I$ de $I$.`,
          answer: { type: "numeric", value: 2, tolerance: 0 },
          points: 2.5,
          solution: r`Un point de $d$ appartient à $\mathcal{P}$ si et seulement s'il existe $t\in\mathbb{R}$ tel que ses coordonnées vérifient l'équation de $\mathcal{P}$. Remplaçons $x$, $y$ et $z$ par leurs expressions en fonction de $t$ :
$$2(1+2t)-(-1+t)+2(3-t)-10=0.$$
Développons :
$$2+4t+1-t+6-2t-10=0.$$
En regroupant les termes en $t$ et les constantes :
$$(4-1-2)t+(2+1+6-10)=0,\qquad\text{soit}\qquad t-1=0.$$
Cette équation admet l'unique solution $t=1$. Le vecteur directeur de $d$ est $u(2\,;\,1\,;\,-1)$ et le vecteur normal à $\mathcal{P}$ est $n(2\,;\,-1\,;\,2)$ ; on a $u\cdot n=4-1-2=1\neq 0$, ce qui confirme que $d$ n'est pas parallèle à $\mathcal{P}$ et le coupe en un unique point.

Pour $t=1$, on obtient
$$x_I=1+2\times 1=3,\qquad y_I=-1+1=0,\qquad z_I=3-1=2.$$
Le point d'intersection est donc $I(3\,;\,0\,;\,2)$. Vérification dans $\mathcal{P}$ :
$$2\times 3-0+2\times 2-10=6+4-10=0.$$

La cote demandée est donc
$$z_I=2.$$`,
          skills: ["Représentation paramétrique", "Intersection droite-plan", "Système"],
        },
        {
          id: "9",
          label: "9.",
          prompt: r`Calculer la distance du point $M(2\,;\,0\,;\,0)$ au plan $\mathcal{P}$.`,
          answer: { type: "numeric", value: 2, tolerance: 0 },
          points: 2,
          solution: r`On rappelle que la distance d'un point $M(x_0\,;\,y_0\,;\,z_0)$ au plan $\mathcal{P}$ d'équation $ax+by+cz+d=0$ est
$$d(M,\mathcal{P})=\frac{|ax_0+by_0+cz_0+d|}{\sqrt{a^2+b^2+c^2}}.$$
Ici $\mathcal{P}:2x-y+2z-10=0$, donc $a=2$, $b=-1$, $c=2$ et $d=-10$. Le point $M$ a pour coordonnées $(2\,;\,0\,;\,0)$.

Calculons le numérateur :
$$2\times 2-0+2\times 0-10=4-10=-6,$$
d'où une valeur absolue égale à $6$.

Calculons le dénominateur :
$$\sqrt{2^2+(-1)^2+2^2}=\sqrt{4+1+4}=\sqrt9=3.$$
Ainsi,
$$d(M,\mathcal{P})=\frac{6}{3}=2.$$
On peut retrouver ce résultat en remarquant que le vecteur normal $n(2\,;\,-1\,;\,2)$ est de norme $3$, et que le projeté orthogonal de $M$ sur $\mathcal{P}$ est le point $H\left(\frac43\,;\,\frac43\,;\,\frac43\right)$ : en effet $MH=\left\|\left(\frac23\,;\,-\frac43\,;\,\frac43\right)\right\|=\dfrac13\sqrt{4+16+16}=\dfrac{6}{3}=2$.

La distance demandée est donc
$$d(M,\mathcal{P})=2.$$`,
          skills: ["Distance point-plan", "Produit scalaire", "Valeur absolue"],
        },
        {
          id: "10",
          label: "10.",
          prompt: r`Parmi les propositions suivantes concernant la droite $d$, le plan $\mathcal{P}$ et les points $A$, $B$, $M$, lesquelles sont vraies ?`,
          options: [
            r`La droite $d$ est orthogonale au plan $\mathcal{P}$.`,
            r`Le point $A(1\,;\,-1\,;\,3)$ appartient à la droite $d$.`,
            r`Le point $B(0\,;\,2\,;\,6)$ appartient au plan $\mathcal{P}$.`,
            r`La distance du point $M(2\,;\,0\,;\,0)$ au plan $\mathcal{P}$ est égale à $2$.`,
            r`Les vecteurs $u(2\,;\,1\,;\,-1)$, directeur de $d$, et $n(2\,;\,-1\,;\,2)$, normal à $\mathcal{P}$, sont orthogonaux.`,
          ],
          answer: { type: "multi", correct: [1, 2, 3] },
          points: 2,
          solution: r`Reprenons chaque proposition.

**Proposition 1 (indice 0).** Pour que $d$ soit orthogonale à $\mathcal{P}$, il faudrait que son vecteur directeur $u(2\,;\,1\,;\,-1)$ soit colinéaire au vecteur normal $n(2\,;\,-1\,;\,2)$ de $\mathcal{P}$. Or $\dfrac{2}{2}=1$, $\dfrac{1}{-1}=-1$ et $\dfrac{-1}{2}=-\dfrac12$ : les rapports ne sont pas égaux, donc $u$ et $n$ ne sont pas colinéaires. La droite $d$ coupe $\mathcal{P}$ sans être orthogonale à $\mathcal{P}$. La proposition est fausse.

**Proposition 2 (indice 1).** Cherchons s'il existe $t$ tel que $A(1\,;\,-1\,;\,3)$ soit le point de $d$ de paramètre $t$. Les équations donnent $1=1+2t$, $-1=-1+t$ et $3=3-t$, d'où $t=0$ dans les trois cas. Le point $A$ appartient donc à $d$ (il correspond à $t=0$). La proposition est vraie.

**Proposition 3 (indice 2).** Testons $B(0\,;\,2\,;\,6)$ dans l'équation de $\mathcal{P}$ :
$$2\times 0-2+2\times 6-10=0-2+12-10=0.$$
Le point $B$ appartient à $\mathcal{P}$. La proposition est vraie.

**Proposition 4 (indice 3).** C'est le résultat de la question 9 : $d(M,\mathcal{P})=2$. La proposition est vraie.

**Proposition 5 (indice 4).** Calculons le produit scalaire :
$$u\cdot n=2\times 2+1\times(-1)+(-1)\times 2=4-1-2=1\neq 0.$$
Les vecteurs $u$ et $n$ ne sont pas orthogonaux. La proposition est fausse.

Les propositions vraies sont donc les propositions 2, 3 et 4 (indices 1, 2 et 3).`,
          skills: ["Orthogonalité", "Appartenance", "Distance point-plan", "Produit scalaire"],
        },
      ],
    },
  ],
};

export default exam;
