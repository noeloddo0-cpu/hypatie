import type { Exam } from "../../../types";

const r = String.raw;

/**
 * Devoir type LLG / Henry-IV — Géométrie et vecteurs n°3.
 * Quatre exercices équilibrés : parallélogramme, aire et déterminant (5 pts) ;
 * alignement et droite (AB) (5 pts) ; droites et paramètre (5 pts) ;
 * triangle rectangle, médiane et droite des milieux (5 pts). Douze questions.
 */
const exam: Exam = {
  id: "llg-2nde-vecteurs-3",
  levelId: "seconde",
  chapterId: "2nde-vecteurs",
  title: "Devoir type LLG / Henry-IV — Géométrie et vecteurs (2de) n°3",
  kind: "grand",
  durationMin: 105,
  description:
    "Quatre exercices et douze questions notées séparément, type grands lycées (LLG, Henry-IV) : parallélogramme, aire et déterminant ; alignement et équation de droite ; position relative de droites avec paramètre ; triangle rectangle, médiane et droite des milieux. Sujet original, non officiel.",
  questions: [],
  calculator: "none",
  tags: [
    "Type LLG / Henry-IV",
    "Sujet original",
    "Déterminant",
    "Alignement",
    "Équations de droites",
    "Paramètre",
    "Configuration",
  ],
  paper: [
    {
      id: "ex1",
      title: "Exercice 1 — Parallélogramme, aire et déterminant",
      statement: r`Le plan est muni d'un repère orthonormé. On considère les quatre points
$$A(-3\,;\,1), \qquad B(2\,;\,4), \qquad C(4\,;\,-2), \qquad D(-1\,;\,-5).$$
On rappelle que l'aire d'un parallélogramme construit sur deux vecteurs $\vec{u}$ et $\vec{v}$ vaut $|\det(\vec{u},\vec{v})|$, et que le déterminant de $\vec{u}\begin{pmatrix} x \\ y \end{pmatrix}$ et $\vec{v}\begin{pmatrix} x' \\ y' \end{pmatrix}$ est $\det(\vec{u},\vec{v})=xy'-x'y$.`,
      questions: [
        {
          id: "1",
          label: "1.",
          prompt: r`Justifier que $ABCD$ est un parallélogramme, puis calculer son aire.`,
          answer: { type: "numeric", value: 36, tolerance: 0 },
          points: 2,
          solution: r`Calculons les vecteurs $\overrightarrow{AB}$ et $\overrightarrow{DC}$ :
$$\overrightarrow{AB}\begin{pmatrix} 2-(-3) \\ 4-1 \end{pmatrix}=\begin{pmatrix} 5 \\ 3 \end{pmatrix}, \qquad \overrightarrow{DC}\begin{pmatrix} 4-(-1) \\ -2-(-5) \end{pmatrix}=\begin{pmatrix} 5 \\ 3 \end{pmatrix}.$$
Ainsi $\overrightarrow{AB}=\overrightarrow{DC}$. Un quadrilatère dont deux côtés opposés sont portés par des droites parallèles, de même longueur et de même sens, est un parallélogramme : $ABCD$ est donc un parallélogramme.

Son aire est égale à la valeur absolue du déterminant de deux vecteurs portés par deux côtés consécutifs, par exemple $\overrightarrow{AB}$ et $\overrightarrow{AD}$. Or
$$\overrightarrow{AD}\begin{pmatrix} -1-(-3) \\ -5-1 \end{pmatrix}=\begin{pmatrix} 2 \\ -6 \end{pmatrix},$$
donc
$$\det(\overrightarrow{AB},\overrightarrow{AD})=5\times(-6)-3\times 2=-30-6=-36.$$
L'aire vaut donc $|\det(\overrightarrow{AB},\overrightarrow{AD})|=|-36|=36$ unités d'aire. On peut aussi vérifier que $\overrightarrow{BC}\begin{pmatrix} 4-2 \\ -2-4 \end{pmatrix}=\begin{pmatrix} 2 \\ -6 \end{pmatrix}=\overrightarrow{AD}$, ce qui confirme la nature du quadrilatère. L'aire est $36$.`,
          skills: ["Parallélogramme", "Déterminant", "Aire"],
        },
        {
          id: "2",
          label: "2.",
          prompt: r`Quelle est la nature exacte du parallélogramme $ABCD$ ?`,
          options: [
            r`Un rectangle.`,
            r`Un losange.`,
            r`Un parallélogramme qui n'est ni un rectangle ni un losange.`,
            r`Un carré.`,
          ],
          answer: { type: "qcm", correct: [2] },
          points: 1.5,
          solution: r`Un parallélogramme est un losange si et seulement si deux côtés consécutifs ont la même longueur, et un rectangle si et seulement si ses diagonales ont la même longueur.

Calculons les longueurs des côtés consécutifs $[AB]$ et $[AD]$ :
$$AB^2=5^2+3^2=25+9=34, \qquad AD^2=2^2+(-6)^2=4+36=40.$$
Comme $34\neq 40$, on a $AB\neq AD$ : $ABCD$ n'est pas un losange, et il n'est donc pas non plus un carré.

Calculons maintenant les carrés des diagonales $[AC]$ et $[BD]$ :
$$\overrightarrow{AC}\begin{pmatrix} 4-(-3) \\ -2-1 \end{pmatrix}=\begin{pmatrix} 7 \\ -3 \end{pmatrix}, \qquad AC^2=49+9=58,$$
$$\overrightarrow{BD}\begin{pmatrix} -1-2 \\ -5-4 \end{pmatrix}=\begin{pmatrix} -3 \\ -9 \end{pmatrix}, \qquad BD^2=9+81=90.$$
Comme $AC^2\neq BD^2$, les diagonales n'ont pas la même longueur : $ABCD$ n'est pas un rectangle. Finalement, $ABCD$ est un parallélogramme qui n'est ni un rectangle ni un losange : c'est la troisième proposition.`,
          skills: ["Nature d'un quadrilatère", "Norme", "Diagonales", "Rectangle", "Losange"],
        },
        {
          id: "3",
          label: "3.",
          prompt: r`Pour tout réel $x$, on considère le point $M(x\,;\,0)$ de l'axe des abscisses. Exprimer $\det(\overrightarrow{AB},\overrightarrow{AM})$ en fonction de $x$.`,
          answer: { type: "expression", expected: "-3*x-14", variable: "x" },
          points: 1.5,
          solution: r`On a $A(-3\,;\,1)$ et $M(x\,;\,0)$, donc
$$\overrightarrow{AM}\begin{pmatrix} x-(-3) \\ 0-1 \end{pmatrix}=\begin{pmatrix} x+3 \\ -1 \end{pmatrix}.$$
Avec $\overrightarrow{AB}\begin{pmatrix} 5 \\ 3 \end{pmatrix}$, le déterminant vaut
$$\det(\overrightarrow{AB},\overrightarrow{AM})=5\times(-1)-3\times(x+3)=-5-3x-9=-3x-14.$$
Ainsi $\det(\overrightarrow{AB},\overrightarrow{AM})=-3x-14$.

Contrôle : pour $x=0$, $M=O$ et $\overrightarrow{AO}\begin{pmatrix} 3 \\ -1 \end{pmatrix}$, d'où un déterminant égal à $5\times(-1)-3\times 3=-5-9=-14$, conforme à la formule. Pour $x=-1$, le point $M(-1\,;\,0)$ donne un déterminant égal à $-3\times(-1)-14=-11$, ce qui est encore cohérent. L'expression demandée est $-3x-14$.`,
          skills: ["Déterminant", "Expression littérale", "Coordonnées"],
        },
      ],
    },
    {
      id: "ex2",
      title: "Exercice 2 — Alignement, paramètre et droite (AB)",
      statement: r`Dans un repère orthonormé, on considère les points
$$A(-1\,;\,2), \qquad B(3\,;\,0), \qquad C(5\,;\,-1), \qquad D(1\,;\,4).$$
On rappelle que trois points $P$, $Q$, $R$ sont alignés si et seulement si les vecteurs $\overrightarrow{PQ}$ et $\overrightarrow{PR}$ sont colinéaires, c'est-à-dire si et seulement si leur déterminant est nul.`,
      questions: [
        {
          id: "1",
          label: "1.",
          prompt: r`Cocher les propositions qui sont vraies.`,
          options: [
            r`Les points $A$, $B$ et $C$ sont alignés.`,
            r`Le point $B$ est le milieu du segment $[AC]$.`,
            r`Les vecteurs $\overrightarrow{AB}$ et $\overrightarrow{AC}$ sont colinéaires.`,
            r`Le point $D$ appartient à la droite $(AB)$.`,
            r`$AD=2\sqrt{2}$.`,
          ],
          answer: { type: "multi", correct: [0, 2, 4] },
          points: 2,
          solution: r`Calculons les vecteurs nécessaires :
$$\overrightarrow{AB}\begin{pmatrix} 4 \\ -2 \end{pmatrix}, \qquad \overrightarrow{AC}\begin{pmatrix} 6 \\ -3 \end{pmatrix}, \qquad \overrightarrow{AD}\begin{pmatrix} 2 \\ 2 \end{pmatrix}.$$

- Proposition 1 (vraie) et proposition 3 (vraie) : on a $\det(\overrightarrow{AB},\overrightarrow{AC})=4\times(-3)-(-2)\times 6=-12+12=0$. Les vecteurs $\overrightarrow{AB}$ et $\overrightarrow{AC}$ sont colinéaires (plus précisément $\overrightarrow{AC}=\dfrac{3}{2}\overrightarrow{AB}$), et comme ils ont le même point d'origine $A$, les points $A$, $B$ et $C$ sont alignés.
- Proposition 2 (fausse) : le milieu de $[AC]$ a pour coordonnées $\left(\dfrac{-1+5}{2}\,;\,\dfrac{2+(-1)}{2}\right)=\left(2\,;\,\dfrac{1}{2}\right)$, qui n'est pas $B(3\,;\,0)$. Le point $B$ est aligné avec $A$ et $C$ mais n'est pas au milieu de $[AC]$.
- Proposition 4 (fausse) : $\det(\overrightarrow{AB},\overrightarrow{AD})=4\times 2-(-2)\times 2=8+4=12\neq 0$, donc $D$ n'appartient pas à $(AB)$.
- Proposition 5 (vraie) : $AD^2=2^2+2^2=8$, donc $AD=\sqrt{8}=2\sqrt{2}$.

Les propositions vraies sont les propositions 1, 3 et 5.`,
          skills: ["Alignement", "Colinéarité", "Milieu", "Norme", "Déterminant"],
        },
        {
          id: "2",
          label: "2.",
          prompt: r`Déterminer le réel $t$ tel que le point $E(t\,;\,t+1)$ appartienne à la droite $(AB)$.`,
          answer: { type: "numeric", value: 1 / 3 },
          points: 1.5,
          solution: r`Le point $E(t\,;\,t+1)$ appartient à $(AB)$ si et seulement si les points $A$, $B$ et $E$ sont alignés, c'est-à-dire si et seulement si
$$\det(\overrightarrow{AB},\overrightarrow{AE})=0.$$
Or
$$\overrightarrow{AE}\begin{pmatrix} t-(-1) \\ (t+1)-2 \end{pmatrix}=\begin{pmatrix} t+1 \\ t-1 \end{pmatrix}.$$
Avec $\overrightarrow{AB}\begin{pmatrix} 4 \\ -2 \end{pmatrix}$, on obtient
$$\det(\overrightarrow{AB},\overrightarrow{AE})=4(t-1)-(-2)(t+1)=4t-4+2t+2=6t-2.$$
Ainsi $A$, $B$ et $E$ sont alignés si et seulement si
$$6t-2=0 \iff t=\dfrac{2}{6}=\dfrac{1}{3}.$$
Vérifions : pour $t=\dfrac{1}{3}$, $E\left(\dfrac{1}{3}\,;\,\dfrac{4}{3}\right)$ et $\overrightarrow{AE}\begin{pmatrix} \frac{4}{3} \\ -\frac{2}{3} \end{pmatrix}=\dfrac{1}{3}\overrightarrow{AB}$, donc $E$ est bien sur $(AB)$. Le réel cherché est $t=\dfrac{1}{3}$.`,
          skills: ["Alignement", "Paramètre", "Déterminant", "Équation"],
        },
        {
          id: "3",
          label: "3.",
          prompt: r`Déterminer l'ordonnée à l'origine de la droite $(AB)$.`,
          answer: { type: "numeric", value: 1.5, tolerance: 0 },
          points: 1.5,
          solution: r`La droite $(AB)$ n'est pas verticale car $x_A=-1\neq 3=x_B$. Son coefficient directeur vaut
$$m=\dfrac{y_B-y_A}{x_B-x_A}=\dfrac{0-2}{3-(-1)}=\dfrac{-2}{4}=-\dfrac{1}{2}.$$
Son équation réduite est donc de la forme $y=-\dfrac{1}{2}x+p$. Comme $A(-1\,;\,2)$ appartient à $(AB)$,
$$2=-\dfrac{1}{2}\times(-1)+p=\dfrac{1}{2}+p,$$
d'où $p=2-\dfrac{1}{2}=\dfrac{3}{2}=1{,}5$. L'équation réduite de $(AB)$ est donc
$$y=-\dfrac{1}{2}x+\dfrac{3}{2}.$$
On retrouve l'équation cartésienne en multipliant par $2$ : $2y=-x+3$, soit $x+2y-3=0$. L'ordonnée à l'origine, c'est-à-dire l'ordonnée du point d'intersection de $(AB)$ avec l'axe des ordonnées, vaut $\dfrac{3}{2}=1{,}5$.`,
          skills: ["Équation réduite", "Ordonnée à l'origine", "Coefficient directeur"],
        },
      ],
    },
    {
      id: "ex3",
      title: "Exercice 3 — Droites, parallélisme et paramètre",
      statement: r`Le plan est muni d'un repère orthonormé. Pour tout réel $m$, on considère les droites
$$d_1 : 3x-2y+5=0 \qquad \text{et} \qquad d_{2,m} : (m-1)x+3y-2=0.$$
On rappelle que deux droites d'équations $ax+by+c=0$ et $a'x+b'y+c'=0$ sont parallèles si et seulement si $ab'-a'b=0$.`,
      questions: [
        {
          id: "1",
          label: "1.",
          prompt: r`Déterminer la valeur du réel $m$ pour laquelle les droites $d_1$ et $d_{2,m}$ sont parallèles.`,
          answer: { type: "numeric", value: -3.5, tolerance: 0 },
          points: 1.5,
          solution: r`Les coefficients de $d_1$ sont $(3\,;\,-2)$ et ceux de $d_{2,m}$ sont $(m-1\,;\,3)$. Les deux droites sont parallèles si et seulement si
$$3\times 3-(-2)\times(m-1)=0.$$
Développons :
$$9+2(m-1)=0 \iff 9+2m-2=0 \iff 2m+7=0 \iff m=-\dfrac{7}{2}=-3{,}5.$$
Vérifions qu'à cette valeur les droites ne sont pas confondues : pour $m=-\dfrac{7}{2}$, $d_{2,m}$ a pour équation $-\dfrac{9}{2}x+3y-2=0$. En multipliant par $-\dfrac{2}{3}$, on obtient $3x-2y+\dfrac{4}{3}=0$, alors que $d_1$ s'écrit $3x-2y+5=0$. Comme $\dfrac{4}{3}\neq 5$, les deux droites sont strictement parallèles. La valeur cherchée est donc $m=-\dfrac{7}{2}$.`,
          skills: ["Parallélisme", "Paramètre", "Équation cartésienne"],
        },
        {
          id: "2",
          label: "2.",
          prompt: r`On prend maintenant $m=0$, de sorte que $d_{2,0} : -x+3y-2=0$. Déterminer l'abscisse du point d'intersection de $d_1$ et de $d_{2,0}$.`,
          answer: { type: "numeric", value: -11 / 7 },
          points: 1.75,
          solution: r`Le point d'intersection $I(x\,;\,y)$ vérifie le système
$$\begin{cases} 3x-2y+5=0 \\ -x+3y-2=0. \end{cases}$$
La seconde équation donne $x=3y-2$. En reportant dans la première :
$$3(3y-2)-2y+5=0 \iff 9y-6-2y+5=0 \iff 7y-1=0 \iff y=\dfrac{1}{7}.$$
Puis
$$x=3\times\dfrac{1}{7}-2=\dfrac{3-14}{7}=-\dfrac{11}{7}.$$
Vérifions : $3\times\left(-\dfrac{11}{7}\right)-2\times\dfrac{1}{7}+5=\dfrac{-33-2+35}{7}=0$ et $-\left(-\dfrac{11}{7}\right)+3\times\dfrac{1}{7}-2=\dfrac{11+3-14}{7}=0$. Le point d'intersection est $I\left(-\dfrac{11}{7}\,;\,\dfrac{1}{7}\right)$, son abscisse vaut $-\dfrac{11}{7}$.`,
          skills: ["Intersection de droites", "Système linéaire", "Substitution"],
        },
        {
          id: "3",
          label: "3.",
          prompt: r`Toujours pour $m=0$, exprimer l'ordonnée $y$ d'un point de $d_{2,0}$ en fonction de son abscisse $x$.`,
          answer: { type: "expression", expected: "x/3+2/3", variable: "x" },
          points: 1.75,
          solution: r`Un point $M(x\,;\,y)$ appartient à $d_{2,0}$ si et seulement si $-x+3y-2=0$. Isolons $y$ :
$$-x+3y-2=0 \iff 3y=x+2 \iff y=\dfrac{x+2}{3}=\dfrac{1}{3}x+\dfrac{2}{3}.$$
L'équation réduite de $d_{2,0}$ est donc $y=\dfrac{1}{3}x+\dfrac{2}{3}$. On lit que son coefficient directeur est $\dfrac{1}{3}$, différent de celui de $d_1$ qui vaut $\dfrac{3}{2}$ : les droites ne sont donc pas parallèles, ce qui est cohérent avec la question 1 puisque $m=0\neq-\dfrac{7}{2}$.

Contrôle : pour $x=1$, la formule donne $y=1$, et le point $(1\,;\,1)$ vérifie bien $-1+3\times 1-2=0$. Pour $x=-2$, on obtient $y=0$, ce qui correspond au point d'intersection de $d_{2,0}$ avec l'axe des abscisses. L'expression demandée est $\dfrac{x}{3}+\dfrac{2}{3}$.`,
          skills: ["Équation réduite", "Expression littérale", "Équation cartésienne"],
        },
      ],
    },
    {
      id: "ex4",
      title: "Exercice 4 — Triangle rectangle, médiane et droite des milieux",
      statement: r`Le plan est muni d'un repère orthonormé. On considère les points
$$O(0\,;\,0), \qquad A(0\,;\,4), \qquad B(6\,;\,0),$$
et l'on note $M$ le milieu du segment $[AB]$. On rappelle que l'aire d'un triangle rectangle dont les côtés de l'angle droit ont pour longueurs $a$ et $b$ vaut $\dfrac{ab}{2}$.`,
      questions: [
        {
          id: "1",
          label: "1.",
          prompt: r`Calculer l'aire du triangle $OAB$.`,
          answer: { type: "numeric", value: 12, tolerance: 0 },
          points: 1.5,
          solution: r`Les points $O(0\,;\,0)$ et $A(0\,;\,4)$ ont la même abscisse : la droite $(OA)$ est l'axe des ordonnées et $OA=4$. Les points $O(0\,;\,0)$ et $B(6\,;\,0)$ ont la même ordonnée : la droite $(OB)$ est l'axe des abscisses et $OB=6$. Ces deux axes étant perpendiculaires, le triangle $OAB$ est rectangle en $O$, et son aire vaut
$$\mathcal{A}_{OAB}=\dfrac{OA\times OB}{2}=\dfrac{4\times 6}{2}=12.$$
On peut aussi retrouver ce résultat par le déterminant : $\overrightarrow{OA}\begin{pmatrix} 0 \\ 4 \end{pmatrix}$ et $\overrightarrow{OB}\begin{pmatrix} 6 \\ 0 \end{pmatrix}$, donc $|\det(\overrightarrow{OA},\overrightarrow{OB})|=|0\times 0-4\times 6|=24$, et l'aire du triangle vaut la moitié de cette valeur, soit $12$. L'aire cherchée est $12$ unités d'aire.`,
          skills: ["Aire", "Triangle rectangle", "Déterminant", "Repérage"],
        },
        {
          id: "2",
          label: "2.",
          prompt: r`Déterminer les coordonnées de $M$, milieu de $[AB]$, puis calculer $OM^2$.`,
          answer: { type: "numeric", value: 13, tolerance: 0 },
          points: 1.5,
          solution: r`Le milieu $M$ de $[AB]$ a pour coordonnées
$$x_M=\dfrac{x_A+x_B}{2}=\dfrac{0+6}{2}=3, \qquad y_M=\dfrac{y_A+y_B}{2}=\dfrac{4+0}{2}=2.$$
Ainsi $M(3\,;\,2)$. Comme $O$ est l'origine du repère,
$$OM^2=x_M^2+y_M^2=3^2+2^2=9+4=13.$$
On peut remarquer que dans un triangle rectangle, le milieu de l'hypoténuse est le centre du cercle circonscrit : on a bien $OM=MA=MB$. Vérifions-le : $AB^2=4^2+6^2=16+36=52$, donc $MA^2=\left(\dfrac{AB}{2}\right)^2=\dfrac{52}{4}=13=OM^2$. Le résultat demandé est $OM^2=13$.`,
          skills: ["Milieu", "Norme", "Distance", "Triangle rectangle"],
        },
        {
          id: "3",
          label: "3.",
          prompt: r`On considère la droite $\Delta : 2x+3y-6=0$. Laquelle des descriptions suivantes correspond à $\Delta$ ?`,
          options: [
            r`La droite passant par les milieux de $[OA]$ et de $[OB]$.`,
            r`La médiane issue de $O$ dans le triangle $OAB$.`,
            r`La parallèle à $(AB)$ passant par $M$.`,
            r`La hauteur issue de $O$ dans le triangle $OAB$.`,
          ],
          answer: { type: "qcm", correct: [0] },
          points: 2,
          solution: r`Commençons par l'équation de $(AB)$ : son coefficient directeur vaut $\dfrac{0-4}{6-0}=-\dfrac{2}{3}$ et son ordonnée à l'origine vaut $4$ (point $A$), donc
$$(AB) : y=-\dfrac{2}{3}x+4 \iff 2x+3y-12=0.$$
La droite $\Delta : 2x+3y-6=0$ a les mêmes coefficients devant $x$ et $y$ que $(AB)$, donc elle est parallèle à $(AB)$ ; les termes constants $-6$ et $-12$ étant différents, elle est strictement parallèle à $(AB)$.

Identifions maintenant les milieux : le milieu de $[OA]$ est $I(0\,;\,2)$ et le milieu de $[OB]$ est $J(3\,;\,0)$. Vérifions qu'ils appartiennent à $\Delta$ :
- pour $I(0\,;\,2)$ : $2\times 0+3\times 2-6=0$ ;
- pour $J(3\,;\,0)$ : $2\times 3+3\times 0-6=0$.

Ainsi $\Delta=(IJ)$, la droite passant par les milieux de $[OA]$ et de $[OB]$. C'est cohérent avec le théorème de la droite des milieux : $(IJ)$ est parallèle à $(AB)$.

Examinons les autres propositions. La médiane issue de $O$ passe par $M(3\,;\,2)$ : or $2\times 3+3\times 2-6=6\neq 0$, donc $M\notin\Delta$ (la parallèle à $(AB)$ passant par $M$ serait $2x+3y-12=0$). La hauteur issue de $O$ est perpendiculaire à $(AB)$ et a pour équation $3x-2y=0$ (coefficients $(3\,;\,-2)$). Seule la première description convient.`,
          skills: ["Équation cartésienne", "Parallélisme", "Milieux", "Droite des milieux"],
        },
      ],
    },
  ],
};

export default exam;
