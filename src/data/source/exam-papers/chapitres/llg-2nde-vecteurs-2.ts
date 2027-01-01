import type { Exam } from "../../../types";

const r = String.raw;

/**
 * Devoir type LLG / Henry-IV — Géométrie et vecteurs n°2.
 * Exercice guidé : combinaisons linéaires et coordonnées (6,5 pts) ;
 * exercice classique : droites, parallélisme et intersection (6,5 pts) ;
 * problème : triangle rectangle, droite et distance (7 pts). Douze questions.
 */
const exam: Exam = {
  id: "llg-2nde-vecteurs-2",
  levelId: "seconde",
  chapterId: "2nde-vecteurs",
  title: "Devoir type LLG / Henry-IV — Géométrie et vecteurs (2de) n°2",
  kind: "grand",
  durationMin: 90,
  description:
    "Trois exercices et douze questions notées séparément, type grands lycées (LLG, Henry-IV) : combinaisons linéaires de vecteurs, équations cartésiennes et positions relatives de droites, triangle rectangle et expression d'une distance au carré. Sujet original, non officiel.",
  questions: [],
  calculator: "none",
  tags: [
    "Type LLG / Henry-IV",
    "Sujet original",
    "Combinaisons linéaires",
    "Équations cartésiennes",
    "Positions relatives",
    "Norme",
  ],
  paper: [
    {
      id: "ex1",
      title: "Exercice 1 — Combinaisons linéaires et coordonnées",
      statement: r`Le plan est muni d'un repère orthonormé. On considère les points
$$A(-2\,;\,1), \qquad B(3\,;\,0), \qquad C(1\,;\,4).$$
Pour deux vecteurs $\vec{u}\begin{pmatrix} x \\ y \end{pmatrix}$ et $\vec{v}\begin{pmatrix} x' \\ y' \end{pmatrix}$, on note $\det(\vec{u},\vec{v})=xy'-x'y$ leur déterminant. Les questions sont liées mais peuvent être traitées dans l'ordre indiqué : les résultats de chaque question sont rappelés dans les suivantes.`,
      questions: [
        {
          id: "1",
          label: "1.",
          prompt: r`On définit le point $D$ par l'égalité vectorielle $\overrightarrow{AD}=2\overrightarrow{AB}-\overrightarrow{AC}$. Déterminer les coordonnées de $D$ et donner l'ordonnée de $D$.`,
          answer: { type: "numeric", value: -4, tolerance: 0 },
          points: 1.5,
          solution: r`Commençons par calculer les coordonnées des vecteurs $\overrightarrow{AB}$ et $\overrightarrow{AC}$ :
$$\overrightarrow{AB}\begin{pmatrix} 3-(-2) \\ 0-1 \end{pmatrix}=\begin{pmatrix} 5 \\ -1 \end{pmatrix}, \qquad \overrightarrow{AC}\begin{pmatrix} 1-(-2) \\ 4-1 \end{pmatrix}=\begin{pmatrix} 3 \\ 3 \end{pmatrix}.$$
La multiplication d'un vecteur par un réel et la somme de vecteurs se font coordonnée par coordonnée. Ainsi
$$2\overrightarrow{AB}\begin{pmatrix} 10 \\ -2 \end{pmatrix}, \qquad 2\overrightarrow{AB}-\overrightarrow{AC}\begin{pmatrix} 10-3 \\ -2-3 \end{pmatrix}=\begin{pmatrix} 7 \\ -5 \end{pmatrix}.$$
Le point $D(x_D\,;\,y_D)$ vérifie alors $\overrightarrow{AD}\begin{pmatrix} x_D-(-2) \\ y_D-1 \end{pmatrix}=\begin{pmatrix} 7 \\ -5 \end{pmatrix}$. Donc $x_D+2=7$ et $y_D-1=-5$, soit
$$x_D=5 \qquad \text{et} \qquad y_D=-4.$$
Le point $D$ a pour coordonnées $(5\,;\,-4)$ : son ordonnée, demandée ici, est $-4$.`,
          skills: ["Combinaison linéaire", "Coordonnées d'un vecteur", "Égalité vectorielle"],
        },
        {
          id: "2",
          label: "2.",
          prompt: r`Avec $D(5\,;\,-4)$, calculer $BD^2$, le carré de la longueur $BD$.`,
          answer: { type: "numeric", value: 20, tolerance: 0 },
          points: 1.5,
          solution: r`Les points $B(3\,;\,0)$ et $D(5\,;\,-4)$ donnent
$$\overrightarrow{BD}\begin{pmatrix} 5-3 \\ -4-0 \end{pmatrix}=\begin{pmatrix} 2 \\ -4 \end{pmatrix}.$$
Le carré de la norme de $\overrightarrow{BD}$ vaut donc
$$BD^2=2^2+(-4)^2=4+16=20.$$
Ainsi $BD=\sqrt{20}=2\sqrt{5}\approx 4{,}47$. On pouvait également écrire $BD^2=(x_D-x_B)^2+(y_D-y_B)^2=(5-3)^2+(-4-0)^2=4+16=20$. Le résultat demandé est $20$.`,
          skills: ["Norme", "Distance", "Coordonnées"],
        },
        {
          id: "3",
          label: "3.",
          prompt: r`On définit le point $E$ par l'égalité $\overrightarrow{CE}=\overrightarrow{AB}$. Quelles sont les coordonnées de $E$ ?`,
          options: [
            r`$E(6\,;\,3)$`,
            r`$E(4\,;\,5)$`,
            r`$E(6\,;\,-3)$`,
            r`$E(-4\,;\,-5)$`,
          ],
          answer: { type: "qcm", correct: [0] },
          points: 1.5,
          solution: r`Notons $E(x_E\,;\,y_E)$. Comme $C(1\,;\,4)$, on a
$$\overrightarrow{CE}\begin{pmatrix} x_E-1 \\ y_E-4 \end{pmatrix}.$$
L'égalité $\overrightarrow{CE}=\overrightarrow{AB}$ avec $\overrightarrow{AB}\begin{pmatrix} 5 \\ -1 \end{pmatrix}$ donne
$$x_E-1=5 \quad \text{et} \quad y_E-4=-1,$$
d'où $x_E=6$ et $y_E=3$. Ainsi $E(6\,;\,3)$.

Interprétation géométrique : l'égalité $\overrightarrow{AB}=\overrightarrow{CE}$ signifie que le quadrilatère $ABEC$ est un parallélogramme (ses côtés $[AB]$ et $[CE]$ sont parallèles, de même longueur et de même sens). On peut aussi écrire $E=C+\overrightarrow{AB}=(1+5\,;\,4-1)=(6\,;\,3)$. C'est la première proposition.`,
          skills: ["Égalité vectorielle", "Parallélogramme", "Coordonnées"],
        },
        {
          id: "4",
          label: "4.",
          prompt: r`Pour tout réel $x$, on considère le point $M(x\,;\,2x)$. Exprimer $\det(\overrightarrow{AB},\overrightarrow{AM})$ en fonction de $x$.`,
          answer: { type: "expression", expected: "11*x-3", variable: "x" },
          points: 2,
          solution: r`Les coordonnées de $A(-2\,;\,1)$ et de $M(x\,;\,2x)$ donnent
$$\overrightarrow{AM}\begin{pmatrix} x-(-2) \\ 2x-1 \end{pmatrix}=\begin{pmatrix} x+2 \\ 2x-1 \end{pmatrix}.$$
On sait que $\overrightarrow{AB}\begin{pmatrix} 5 \\ -1 \end{pmatrix}$. Le déterminant vaut donc
$$\det(\overrightarrow{AB},\overrightarrow{AM})=5(2x-1)-(-1)(x+2)=10x-5+x+2=11x-3.$$
Ainsi $\det(\overrightarrow{AB},\overrightarrow{AM})=11x-3$.

Contrôle : pour $x=0$, $M$ est l'origine $O$ et $\overrightarrow{AM}\begin{pmatrix} 2 \\ -1 \end{pmatrix}$, d'où un déterminant égal à $5\times(-1)-(-1)\times 2=-5+2=-3$, ce que confirme la formule $11\times 0-3=-3$. Pour $x=\dfrac{3}{11}$, le déterminant s'annule : le point $M$ correspondant appartient alors à la droite $(AB)$. L'expression demandée est $11x-3$.`,
          skills: ["Déterminant", "Expression littérale", "Alignement"],
        },
      ],
    },
    {
      id: "ex2",
      title: "Exercice 2 — Droites du plan : équations et positions relatives",
      statement: r`Le plan est muni d'un repère orthonormé. On considère les droites suivantes, définies par leurs équations cartésiennes :
$$d_1 : 2x-3y+1=0, \qquad d_2 : x+2y-5=0,$$
$$d_3 : 4x-6y+3=0, \qquad d_4 : 3x+2y-1=0, \qquad d_5 : 3x-2y+4=0.$$
On rappelle que le vecteur de coordonnées $(b\,;\,-a)$ est un vecteur directeur de la droite d'équation $ax+by+c=0$, et que deux droites sont parallèles si et seulement si leurs coefficients $(a\,;\,b)$ sont proportionnels.`,
      questions: [
        {
          id: "1",
          label: "1.",
          prompt: r`Déterminer le coefficient directeur de la droite $d_1$.`,
          answer: { type: "numeric", value: 2 / 3 },
          points: 1.5,
          solution: r`Pour trouver le coefficient directeur de $d_1$, on résout l'équation $2x-3y+1=0$ en fonction de $y$ :
$$2x-3y+1=0 \iff -3y=-2x-1 \iff y=\dfrac{2}{3}x+\dfrac{1}{3}.$$
La droite $d_1$ a donc pour équation réduite $y=\dfrac{2}{3}x+\dfrac{1}{3}$. Son coefficient directeur est le coefficient de $x$, c'est-à-dire
$$m=\dfrac{2}{3}.$$
On le retrouve avec le vecteur directeur : un vecteur directeur de $d_1$ est $\vec{u}(3\,;\,2)$, et son coefficient directeur est $\dfrac{2}{3}$. Le coefficient directeur est positif, ce qui signifie que la droite « monte » lorsqu'on se déplace vers la droite. La valeur demandée est $\dfrac{2}{3}$.`,
          skills: ["Équation réduite", "Coefficient directeur", "Vecteur directeur"],
        },
        {
          id: "2",
          label: "2.",
          prompt: r`Parmi les droites $d_2$, $d_3$, $d_4$ et $d_5$, laquelle est strictement parallèle à $d_1$ ?`,
          options: [
            r`$d_2$`,
            r`$d_3$`,
            r`$d_4$`,
            r`$d_5$`,
          ],
          answer: { type: "qcm", correct: [1] },
          points: 1.5,
          solution: r`Deux droites $ax+by+c=0$ et $a'x+b'y+c'=0$ sont parallèles si et seulement si les couples $(a\,;\,b)$ et $(a'\,;\,b')$ sont proportionnels. Pour $d_1$, le couple est $(2\,;\,-3)$.

- $d_2$ : couple $(1\,;\,2)$. Le rapport $\dfrac{1}{2}$ ne vaut pas $\dfrac{2}{-3}$ : $1\times(-3)-2\times 2=-7\neq 0$, donc $d_2$ n'est pas parallèle à $d_1$.
- $d_3$ : couple $(4\,;\,-6)=2\times(2\,;\,-3)$. Les coefficients sont proportionnels : $d_3$ est parallèle à $d_1$. De plus, en divisant par $2$, $d_3$ s'écrit $2x-3y+\dfrac{3}{2}=0$, alors que $d_1$ s'écrit $2x-3y+1=0$. Comme $\dfrac{3}{2}\neq 1$, les deux droites sont distinctes : elles sont strictement parallèles.
- $d_4$ : couple $(3\,;\,2)$. On a $3\times(-3)-2\times 2=-13\neq 0$ : $d_4$ n'est pas parallèle à $d_1$.
- $d_5$ : couple $(3\,;\,-2)$. On a $3\times(-3)-(-2)\times 2=-9+4=-5\neq 0$ : $d_5$ n'est pas parallèle à $d_1$.

La seule droite strictement parallèle à $d_1$ est donc $d_3$ : c'est la deuxième proposition.`,
          skills: ["Positions relatives", "Parallélisme", "Équation cartésienne"],
        },
        {
          id: "3",
          label: "3.",
          prompt: r`Déterminer l'abscisse du point d'intersection $I$ des droites $d_1$ et $d_2$.`,
          answer: { type: "numeric", value: 13 / 7 },
          points: 1.75,
          solution: r`Le point $I(x\,;\,y)$ appartient à $d_1$ et à $d_2$ si et seulement si ses coordonnées vérifient le système
$$\begin{cases} 2x-3y+1=0 \\ x+2y-5=0 \end{cases} \iff \begin{cases} 2x-3y=-1 \\ x+2y=5. \end{cases}$$
Résolvons par substitution : la seconde équation donne $x=5-2y$. En reportant dans la première :
$$2(5-2y)-3y=-1 \iff 10-4y-3y=-1 \iff -7y=-11 \iff y=\dfrac{11}{7}.$$
Puis
$$x=5-2\times\dfrac{11}{7}=\dfrac{35}{7}-\dfrac{22}{7}=\dfrac{13}{7}.$$
Vérifions dans les équations initiales : $2\times\dfrac{13}{7}-3\times\dfrac{11}{7}+1=\dfrac{26-33+7}{7}=0$ et $\dfrac{13}{7}+2\times\dfrac{11}{7}-5=\dfrac{13+22-35}{7}=0$. Le point d'intersection est donc $I\left(\dfrac{13}{7}\,;\,\dfrac{11}{7}\right)$ et son abscisse vaut $\dfrac{13}{7}$.`,
          skills: ["Intersection de droites", "Système linéaire", "Substitution"],
        },
        {
          id: "4",
          label: "4.",
          prompt: r`La droite $d_2$ a pour équation $x+2y-5=0$. Exprimer l'ordonnée $y$ d'un point de $d_2$ en fonction de son abscisse $x$.`,
          answer: { type: "expression", expected: "-x/2+5/2", variable: "x" },
          points: 1.75,
          solution: r`Un point $M(x\,;\,y)$ appartient à $d_2$ si et seulement si $x+2y-5=0$. Isolons $y$ :
$$x+2y-5=0 \iff 2y=5-x \iff y=\dfrac{5-x}{2}=-\dfrac{1}{2}x+\dfrac{5}{2}.$$
L'équation réduite de $d_2$ est donc $y=-\dfrac{1}{2}x+\dfrac{5}{2}$. On lit sur cette écriture que le coefficient directeur de $d_2$ vaut $-\dfrac{1}{2}$ et que son ordonnée à l'origine vaut $\dfrac{5}{2}$.

Contrôle : pour $x=1$, la formule donne $y=-\dfrac{1}{2}+\dfrac{5}{2}=2$, et le point $(1\,;\,2)$ vérifie bien $1+2\times 2-5=0$. Pour $x=5$, on obtient $y=0$, ce qui correspond au point d'intersection de $d_2$ avec l'axe des abscisses. L'expression demandée est $-\dfrac{1}{2}x+\dfrac{5}{2}$, c'est-à-dire $-\dfrac{x}{2}+\dfrac{5}{2}$.`,
          skills: ["Équation réduite", "Expression littérale", "Équation cartésienne"],
        },
      ],
    },
    {
      id: "ex3",
      title: "Exercice 3 — Triangle rectangle, droite et distance",
      statement: r`Le plan est muni d'un repère orthonormé $(O\,;\,\vec{\imath}\,;\,\vec{\jmath})$. On considère les points
$$O(0\,;\,0), \qquad A(0\,;\,3), \qquad B(4\,;\,0).$$
On note $M$ le milieu du segment $[AB]$ et, pour tout réel $x$, on note $P(x\,;\,0)$ le point de l'axe des abscisses d'abscisse $x$. On rappelle que l'équation réduite d'une droite non verticale passant par deux points distincts se détermine à partir de son coefficient directeur.`,
      questions: [
        {
          id: "1",
          label: "1.",
          prompt: r`Déterminer le coefficient directeur de la droite $(AB)$.`,
          answer: { type: "numeric", value: -0.75, tolerance: 0 },
          points: 1.75,
          solution: r`La droite $(AB)$ passe par $A(0\,;\,3)$ et $B(4\,;\,0)$. Son coefficient directeur vaut
$$m=\dfrac{y_B-y_A}{x_B-x_A}=\dfrac{0-3}{4-0}=-\dfrac{3}{4}=-0{,}75.$$
On peut aussi écrire l'équation de $(AB)$ : comme son ordonnée à l'origine est $y_A=3$, on a
$$(AB) : y=-\dfrac{3}{4}x+3.$$
En multipliant par $4$, on obtient l'équation cartésienne $3x+4y-12=0$. Vérifions que $B(4\,;\,0)$ appartient bien à cette droite : $3\times 4+4\times 0-12=12-12=0$. Le coefficient directeur demandé est donc $-\dfrac{3}{4}$, soit $-0{,}75$. Le signe négatif traduit que la droite descend de gauche à droite.`,
          skills: ["Coefficient directeur", "Équation réduite", "Équation cartésienne"],
        },
        {
          id: "2",
          label: "2.",
          prompt: r`Déterminer l'ordonnée du point $N$ de la droite $(AB)$ qui a pour abscisse $8$.`,
          answer: { type: "numeric", value: -3, tolerance: 0 },
          points: 1.75,
          solution: r`Un point de $(AB)$ a pour coordonnées $(x\,;\,y)$ avec $3x+4y-12=0$, ou encore $y=-\dfrac{3}{4}x+3$. Pour $x=8$, on obtient
$$y=-\dfrac{3}{4}\times 8+3=-6+3=-3.$$
Ainsi $N(8\,;\,-3)$. Vérification directe dans l'équation cartésienne :
$$3\times 8+4\times(-3)-12=24-12-12=0.$$
Le point $N$ est donc bien sur $(AB)$. Son ordonnée est $-3$. On notera que $N$ est situé « après » $B$ sur la droite, puisque son abscisse $8$ est supérieure à $4$, et qu'il est en dessous de l'axe des abscisses, ce qui est cohérent avec une ordonnée négative.`,
          skills: ["Appartenance à une droite", "Équation réduite", "Calcul numérique"],
        },
        {
          id: "3",
          label: "3.",
          prompt: r`Le milieu de $[AB]$ est $M\left(2\,;\,\dfrac{3}{2}\right)$. Pour tout réel $x$, exprimer $PM^2$ en fonction de $x$, où $P(x\,;\,0)$.`,
          answer: { type: "expression", expected: "x^2-4*x+25/4", variable: "x" },
          points: 1.75,
          solution: r`Les coordonnées de $P(x\,;\,0)$ et de $M\left(2\,;\,\dfrac{3}{2}\right)$ donnent
$$\overrightarrow{PM}\begin{pmatrix} 2-x \\ \dfrac{3}{2}-0 \end{pmatrix}.$$
Le carré de la distance $PM$ est donc la somme des carrés des coordonnées de ce vecteur :
$$PM^2=(2-x)^2+\left(\dfrac{3}{2}\right)^2=(x-2)^2+\dfrac{9}{4}.$$
En développant $(x-2)^2=x^2-4x+4$, il vient
$$PM^2=x^2-4x+4+\dfrac{9}{4}=x^2-4x+\dfrac{25}{4}.$$
Contrôle : si $x=0$, alors $P=O$ et $OM^2=2^2+\left(\dfrac{3}{2}\right)^2=4+\dfrac{9}{4}=\dfrac{25}{4}$, ce que donne la formule $0-0+\dfrac{25}{4}$. Si $x=4$, alors $P=B$ et $BM^2=\left(\dfrac{AB}{2}\right)^2$ ; or $AB^2=3^2+4^2=25$, donc $BM^2=\dfrac{25}{4}$, et la formule donne $16-16+\dfrac{25}{4}=\dfrac{25}{4}$. L'expression demandée est $x^2-4x+\dfrac{25}{4}$.`,
          skills: ["Distance", "Norme", "Identités remarquables", "Expression littérale"],
        },
        {
          id: "4",
          label: "4.",
          prompt: r`On considère la droite $\Delta$ d'équation $6x+8y-5=0$. Que peut-on dire de la position relative de $\Delta$ et de la droite $(AB)$ ?`,
          options: [
            r`Elles sont strictement parallèles.`,
            r`Elles sont sécantes au point $N$.`,
            r`Elles sont confondues.`,
            r`Elles sont sécantes en un point d'abscisse nulle.`,
          ],
          answer: { type: "qcm", correct: [0] },
          points: 1.75,
          solution: r`La droite $(AB)$ a pour équation cartésienne $3x+4y-12=0$. Les coefficients de $\Delta$ sont $(6\,;\,8)=2\times(3\,;\,4)$ : ils sont proportionnels à ceux de $(AB)$, donc les deux droites sont parallèles.

Pour savoir si elles sont confondues ou strictement parallèles, comparons les termes constants. En divisant l'équation de $\Delta$ par $2$, on obtient
$$\Delta : 3x+4y-\dfrac{5}{2}=0.$$
La droite $(AB)$ a pour équation $3x+4y-12=0$. Les deux équations réduites sont $y=-\dfrac{3}{4}x+\dfrac{5}{8}$ pour $\Delta$ et $y=-\dfrac{3}{4}x+3$ pour $(AB)$ : elles ont le même coefficient directeur $-\dfrac{3}{4}$ mais des ordonnées à l'origine différentes ($\dfrac{5}{8}\neq 3$). Les droites $\Delta$ et $(AB)$ sont donc strictement parallèles, et sans point commun. Vérifions-le par le déterminant du système : $3\times 4-4\times 3=0$ tandis que le système est incompatible, car en soustrayant $2\times(3x+4y-12)=0$ de $6x+8y-5=0$ on obtiendrait $19=0$, ce qui est absurde. La seule réponse correcte est la première proposition.`,
          skills: ["Positions relatives", "Parallélisme", "Équation cartésienne", "Système"],
        },
      ],
    },
  ],
};

export default exam;
