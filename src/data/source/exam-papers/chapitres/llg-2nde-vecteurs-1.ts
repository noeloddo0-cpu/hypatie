import type { Exam } from "../../../types";

const r = String.raw;

/**
 * Devoir type LLG / Henry-IV — Géométrie et vecteurs n°1.
 * Coordonnées, norme et parallélogramme (6 pts) ; colinéarité, déterminant
 * et alignement avec paramètre (7 pts) ; triangle, milieu et intersection
 * avec l'axe des abscisses (7 pts). Onze questions.
 */
const exam: Exam = {
  id: "llg-2nde-vecteurs-1",
  levelId: "seconde",
  chapterId: "2nde-vecteurs",
  title: "Devoir type LLG / Henry-IV — Géométrie et vecteurs (2de) n°1",
  kind: "grand",
  durationMin: 75,
  description:
    "Trois exercices et onze questions notées séparément, type grands lycées (LLG, Henry-IV) : coordonnées, norme et parallélogramme ; colinéarité, déterminant et alignement ; triangle, milieu et intersection avec l'axe des abscisses. Sujet original, non officiel.",
  questions: [],
  calculator: "none",
  tags: [
    "Type LLG / Henry-IV",
    "Sujet original",
    "Vecteurs",
    "Coordonnées",
    "Colinéarité",
    "Déterminant",
    "Équations de droites",
  ],
  paper: [
    {
      id: "ex1",
      title: "Exercice 1 — Coordonnées, norme et parallélogramme",
      statement: r`Le plan est muni d'un repère orthonormé $(O\,;\,\vec{\imath}\,;\,\vec{\jmath})$. On considère les points
$$A(-2\,;\,1), \qquad B(3\,;\,4), \qquad C(1\,;\,-1).$$
On rappelle que si $M(x_M\,;\,y_M)$ et $N(x_N\,;\,y_N)$ sont deux points du plan, alors
$$\overrightarrow{MN}\begin{pmatrix} x_N-x_M \\ y_N-y_M \end{pmatrix} \qquad \text{et} \qquad MN^2=(x_N-x_M)^2+(y_N-y_M)^2.$$
Toutes les réponses doivent être justifiées.`,
      questions: [
        {
          id: "1",
          label: "1.",
          prompt: r`Calculer $AB^2$, le carré de la longueur du segment $[AB]$.`,
          answer: { type: "numeric", value: 34, tolerance: 0 },
          points: 2,
          solution: r`Les coordonnées du vecteur $\overrightarrow{AB}$ s'obtiennent en soustrayant les coordonnées de $A$ à celles de $B$ :
$$\overrightarrow{AB}\begin{pmatrix} x_B-x_A \\ y_B-y_A \end{pmatrix}=\begin{pmatrix} 3-(-2) \\ 4-1 \end{pmatrix}=\begin{pmatrix} 5 \\ 3 \end{pmatrix}.$$
La norme de $\overrightarrow{AB}$ est la longueur $AB$, et son carré vaut la somme des carrés des coordonnées :
$$AB^2=5^2+3^2=25+9=34.$$
Ainsi $AB=\sqrt{34}$, mais la question demande le carré de la longueur : $AB^2=34$. On vérifie que $34$ est bien compris entre $25$ et $36$, donc $5<AB<6$, ce qui est cohérent avec la figure : $A$ et $B$ sont éloignés de $5$ unités horizontalement et de $3$ unités verticalement.`,
          skills: ["Coordonnées d'un vecteur", "Norme", "Distance"],
        },
        {
          id: "2",
          label: "2.",
          prompt: r`On appelle $D$ le point tel que $ABCD$ soit un parallélogramme. Quelles sont les coordonnées de $D$ ?`,
          options: [
            r`$D(-4\,;\,-4)$`,
            r`$D(4\,;\,4)$`,
            r`$D(-6\,;\,-2)$`,
            r`$D(0\,;\,-2)$`,
          ],
          answer: { type: "qcm", correct: [0] },
          points: 2,
          solution: r`Le quadrilatère $ABCD$ est un parallélogramme si et seulement si ses côtés opposés $[AB]$ et $[DC]$ sont parallèles et de même longueur, ce qui s'écrit vectoriellement
$$\overrightarrow{AB}=\overrightarrow{DC}.$$
Or $\overrightarrow{AB}=\begin{pmatrix} 5 \\ 3 \end{pmatrix}$. Notons $D(x\,;\,y)$. Alors
$$\overrightarrow{DC}\begin{pmatrix} x_C-x \\ y_C-y \end{pmatrix}=\begin{pmatrix} 1-x \\ -1-y \end{pmatrix}.$$
L'égalité $\overrightarrow{AB}=\overrightarrow{DC}$ donne le système
$$1-x=5 \quad \text{et} \quad -1-y=3,$$
d'où $x=-4$ et $y=-4$. Ainsi $D(-4\,;\,-4)$.

On peut aussi retenir la formule du quatrième sommet d'un parallélogramme : $D=A+C-B$, soit
$$D(-2+1-3\,;\,1-1-4)=(-4\,;\,-4).$$
C'est la première proposition.`,
          skills: ["Égalité vectorielle", "Parallélogramme", "Coordonnées"],
        },
        {
          id: "3",
          label: "3.",
          prompt: r`Avec le point $D(-4\,;\,-4)$ obtenu à la question 2, cocher les propositions vraies.`,
          options: [
            r`$\overrightarrow{AB}=\overrightarrow{DC}$`,
            r`$\overrightarrow{AC}=\overrightarrow{BD}$`,
            r`Les diagonales $[AC]$ et $[BD]$ ont le même milieu.`,
            r`Le quadrilatère $ABCD$ est un losange.`,
            r`$\overrightarrow{AD}=\overrightarrow{BC}$`,
          ],
          answer: { type: "multi", correct: [0, 2, 4] },
          points: 2,
          solution: r`Calculons les vecteurs utiles avec $A(-2\,;\,1)$, $B(3\,;\,4)$, $C(1\,;\,-1)$ et $D(-4\,;\,-4)$.
$$\overrightarrow{AB}\begin{pmatrix} 5 \\ 3 \end{pmatrix}, \quad \overrightarrow{DC}\begin{pmatrix} 1-(-4) \\ -1-(-4) \end{pmatrix}=\begin{pmatrix} 5 \\ 3 \end{pmatrix}, \quad \overrightarrow{AD}\begin{pmatrix} -2 \\ -5 \end{pmatrix}, \quad \overrightarrow{BC}\begin{pmatrix} -2 \\ -5 \end{pmatrix}.$$

- Proposition 1 (vraie) : c'est exactement la définition de $D$ obtenue à la question 2.
- Proposition 2 (fausse) : $\overrightarrow{AC}\begin{pmatrix} 3 \\ -2 \end{pmatrix}$ tandis que $\overrightarrow{BD}\begin{pmatrix} -7 \\ -8 \end{pmatrix}$. Ces deux vecteurs ne sont pas égaux ; dans un parallélogramme $ABCD$, on a $\overrightarrow{AC}=\overrightarrow{AB}+\overrightarrow{AD}$ et non $\overrightarrow{BD}$.
- Proposition 3 (vraie) : dans tout parallélogramme, les diagonales se coupent en leur milieu. Vérifions par le calcul : le milieu de $[AC]$ est $\left(\dfrac{-2+1}{2}\,;\,\dfrac{1-1}{2}\right)=\left(-\dfrac{1}{2}\,;\,0\right)$ et le milieu de $[BD]$ est $\left(\dfrac{3-4}{2}\,;\,\dfrac{4-4}{2}\right)=\left(-\dfrac{1}{2}\,;\,0\right)$ : c'est le même point.
- Proposition 4 (fausse) : un losange aurait deux côtés consécutifs de même longueur. Or $AB^2=34$ et $BC^2=(-2)^2+(-5)^2=29$, donc $AB\neq BC$ : le parallélogramme n'est pas un losange.
- Proposition 5 (vraie) : $\overrightarrow{AD}=\overrightarrow{BC}$, ce qui traduit le fait que les côtés $[AD]$ et $[BC]$ sont parallèles, de même longueur et de même sens.

Les propositions vraies sont les propositions 1, 3 et 5.`,
          skills: ["Parallélogramme", "Milieu", "Norme", "Déterminant"],
        },
      ],
    },
    {
      id: "ex2",
      title: "Exercice 2 — Colinéarité, déterminant et alignement",
      statement: r`Dans un repère orthonormé du plan, on donne les quatre points
$$A(1\,;\,2), \qquad B(3\,;\,6), \qquad C(5\,;\,10), \qquad D(2\,;\,1).$$
On rappelle que deux vecteurs $\vec{u}\begin{pmatrix} x \\ y \end{pmatrix}$ et $\vec{v}\begin{pmatrix} x' \\ y' \end{pmatrix}$ sont colinéaires si et seulement si leur déterminant est nul :
$$\det(\vec{u},\vec{v})=xy'-x'y=0.$$
Deux points distincts $A$ et $B$ et un point $M$ sont alignés si et seulement si les vecteurs $\overrightarrow{AB}$ et $\overrightarrow{AM}$ sont colinéaires.`,
      questions: [
        {
          id: "1",
          label: "1.",
          prompt: r`Cocher les propositions qui sont vraies.`,
          options: [
            r`Les points $A$, $B$ et $C$ sont alignés.`,
            r`Le point $D$ appartient à la droite $(AB)$.`,
            r`$\overrightarrow{AC}=2\overrightarrow{AB}$.`,
            r`Les vecteurs $\overrightarrow{AB}$ et $\overrightarrow{CD}$ sont colinéaires.`,
            r`$AD=\sqrt{5}$.`,
          ],
          answer: { type: "multi", correct: [0, 2] },
          points: 2,
          solution: r`Commençons par calculer les coordonnées des vecteurs de la figure :
$$\overrightarrow{AB}\begin{pmatrix} 2 \\ 4 \end{pmatrix}, \qquad \overrightarrow{AC}\begin{pmatrix} 4 \\ 8 \end{pmatrix}, \qquad \overrightarrow{AD}\begin{pmatrix} 1 \\ -1 \end{pmatrix}, \qquad \overrightarrow{CD}\begin{pmatrix} -3 \\ -9 \end{pmatrix}.$$

- Proposition 1 (vraie) : $\det(\overrightarrow{AB},\overrightarrow{AC})=2\times 8-4\times 4=16-16=0$. Les vecteurs $\overrightarrow{AB}$ et $\overrightarrow{AC}$ sont colinéaires ; comme ils ont le même point d'origine $A$, les points $A$, $B$ et $C$ sont alignés.
- Proposition 2 (fausse) : $\det(\overrightarrow{AB},\overrightarrow{AD})=2\times(-1)-4\times 1=-2-4=-6\neq 0$, donc $D$ n'appartient pas à $(AB)$.
- Proposition 3 (vraie) : $2\overrightarrow{AB}\begin{pmatrix} 4 \\ 8 \end{pmatrix}=\overrightarrow{AC}$. On pouvait le deviner en observant que $B$ est le milieu de $[AC]$ : en effet $\left(\dfrac{1+5}{2}\,;\,\dfrac{2+10}{2}\right)=(3\,;\,6)=B$.
- Proposition 4 (fausse) : $\det(\overrightarrow{AB},\overrightarrow{CD})=2\times(-9)-4\times(-3)=-18+12=-6\neq 0$. Les droites $(AB)$ et $(CD)$ ne sont donc pas parallèles.
- Proposition 5 (fausse) : $AD^2=1^2+(-1)^2=2$, donc $AD=\sqrt{2}$ et non $\sqrt{5}$.

Les propositions vraies sont les propositions 1 et 3.`,
          skills: ["Déterminant", "Colinéarité", "Alignement", "Norme"],
        },
        {
          id: "2",
          label: "2.",
          prompt: r`Calculer le déterminant $\det(\overrightarrow{AB},\overrightarrow{AD})$.`,
          answer: { type: "numeric", value: -6, tolerance: 0 },
          points: 1.5,
          solution: r`Reprenons les coordonnées calculées à la question précédente :
$$\overrightarrow{AB}\begin{pmatrix} 3-1 \\ 6-2 \end{pmatrix}=\begin{pmatrix} 2 \\ 4 \end{pmatrix}, \qquad \overrightarrow{AD}\begin{pmatrix} 2-1 \\ 1-2 \end{pmatrix}=\begin{pmatrix} 1 \\ -1 \end{pmatrix}.$$
Par définition, pour $\vec{u}\begin{pmatrix} x \\ y \end{pmatrix}$ et $\vec{v}\begin{pmatrix} x' \\ y' \end{pmatrix}$, on a $\det(\vec{u},\vec{v})=xy'-x'y$. Ici :
$$\det(\overrightarrow{AB},\overrightarrow{AD})=2\times(-1)-4\times 1=-2-4=-6.$$
Le déterminant est non nul, ce qui signifie que les vecteurs $\overrightarrow{AB}$ et $\overrightarrow{AD}$ ne sont pas colinéaires et donc que les points $A$, $B$ et $D$ ne sont pas alignés. Le signe négatif indique en outre que le triangle $ABD$ est orienté dans le sens direct ou indirect selon la convention, mais seul le calcul importe ici : le déterminant vaut $-6$.`,
          skills: ["Déterminant", "Coordonnées", "Colinéarité"],
        },
        {
          id: "3",
          label: "3.",
          prompt: r`Déterminer le réel $t$ tel que le point $E(t\,;\,7)$ appartienne à la droite $(AB)$.`,
          answer: { type: "numeric", value: 3.5, tolerance: 0 },
          points: 1.5,
          solution: r`Le point $E(t\,;\,7)$ appartient à la droite $(AB)$ si et seulement si les points $A$, $B$ et $E$ sont alignés, c'est-à-dire si et seulement si
$$\det(\overrightarrow{AB},\overrightarrow{AE})=0.$$
Calculons $\overrightarrow{AE}$ :
$$\overrightarrow{AE}\begin{pmatrix} t-1 \\ 7-2 \end{pmatrix}=\begin{pmatrix} t-1 \\ 5 \end{pmatrix}.$$
Avec $\overrightarrow{AB}\begin{pmatrix} 2 \\ 4 \end{pmatrix}$, le déterminant vaut
$$\det(\overrightarrow{AB},\overrightarrow{AE})=2\times 5-4\times(t-1)=10-4t+4=14-4t.$$
L'alignement équivaut donc à
$$14-4t=0 \iff 4t=14 \iff t=\dfrac{14}{4}=\dfrac{7}{2}=3{,}5.$$
Vérifions : $E(3{,}5\,;\,7)$ et $\overrightarrow{AE}\begin{pmatrix} 2{,}5 \\ 5 \end{pmatrix}=1{,}25\,\overrightarrow{AB}$, donc $\overrightarrow{AE}$ est bien colinéaire à $\overrightarrow{AB}$. Le réel cherché est $t=3{,}5$.`,
          skills: ["Alignement", "Déterminant", "Paramètre", "Équation"],
        },
        {
          id: "4",
          label: "4.",
          prompt: r`Soit $M(x\,;\,0)$ un point de l'axe des abscisses, où $x$ est un réel. Exprimer $\det(\overrightarrow{AB},\overrightarrow{AM})$ en fonction de $x$.`,
          answer: { type: "expression", expected: "-4*x", variable: "x" },
          points: 2,
          solution: r`Le point $M$ a pour coordonnées $(x\,;\,0)$. Calculons le vecteur $\overrightarrow{AM}$ :
$$\overrightarrow{AM}\begin{pmatrix} x-1 \\ 0-2 \end{pmatrix}=\begin{pmatrix} x-1 \\ -2 \end{pmatrix}.$$
On sait que $\overrightarrow{AB}\begin{pmatrix} 2 \\ 4 \end{pmatrix}$. Le déterminant se calcule donc par
$$\det(\overrightarrow{AB},\overrightarrow{AM})=2\times(-2)-4\times(x-1)=-4-4x+4=-4x.$$
Ainsi
$$\det(\overrightarrow{AB},\overrightarrow{AM})=-4x.$$
Contrôlons sur deux valeurs : pour $x=0$, $M=O$ et le déterminant vaut $0$, ce qui est cohérent car $O$, $A(1\,;\,2)$ et $B(3\,;\,6)$ sont alignés sur la droite d'équation $y=2x$. Pour $x=1$, $M(1\,;\,0)$ et $\overrightarrow{AM}\begin{pmatrix} 0 \\ -2 \end{pmatrix}$, d'où un déterminant égal à $2\times(-2)-4\times 0=-4$, ce que donne bien la formule $-4\times 1=-4$. L'expression demandée est $-4x$.`,
          skills: ["Déterminant", "Expression littérale", "Coordonnées"],
        },
      ],
    },
    {
      id: "ex3",
      title: "Exercice 3 — Triangle, milieu et intersection avec les axes",
      statement: r`Le plan est muni d'un repère orthonormé. On considère les trois points
$$A(-1\,;\,2), \qquad B(3\,;\,1), \qquad C(1\,;\,5),$$
et l'on note $M$ le milieu du segment $[AB]$. Pour tout réel $x$, on note $D_x$ le point de coordonnées $(x\,;\,0)$, situé sur l'axe des abscisses. Dans cet exercice, toute affirmation devra être justifiée par un calcul de vecteurs ou de coordonnées.`,
      questions: [
        {
          id: "1",
          label: "1.",
          prompt: r`Quelles sont les coordonnées du point $M$, milieu de $[AB]$ ?`,
          options: [
            r`$M\left(1\,;\,\dfrac{3}{2}\right)$`,
            r`$M(2\,;\,3)$`,
            r`$M\left(1\,;\,\dfrac{1}{2}\right)$`,
            r`$M\left(-2\,;\,\dfrac{3}{2}\right)$`,
          ],
          answer: { type: "qcm", correct: [0] },
          points: 1.5,
          solution: r`Le milieu $M$ de $[AB]$ a pour coordonnées les moyennes des coordonnées de $A$ et de $B$ :
$$x_M=\dfrac{x_A+x_B}{2}=\dfrac{-1+3}{2}=\dfrac{2}{2}=1, \qquad y_M=\dfrac{y_A+y_B}{2}=\dfrac{2+1}{2}=\dfrac{3}{2}.$$
Ainsi $M\left(1\,;\,\dfrac{3}{2}\right)$.

On peut le vérifier par les vecteurs : $\overrightarrow{AM}\begin{pmatrix} 1-(-1) \\ \frac{3}{2}-2 \end{pmatrix}=\begin{pmatrix} 2 \\ -\frac{1}{2} \end{pmatrix}$ et $\overrightarrow{MB}\begin{pmatrix} 3-1 \\ 1-\frac{3}{2} \end{pmatrix}=\begin{pmatrix} 2 \\ -\frac{1}{2} \end{pmatrix}$. Comme $\overrightarrow{AM}=\overrightarrow{MB}$, le point $M$ est bien le milieu de $[AB]$. C'est la première proposition.`,
          skills: ["Milieu", "Coordonnées", "Vecteurs"],
        },
        {
          id: "2",
          label: "2.",
          prompt: r`Calculer le déterminant $\det(\overrightarrow{AB},\overrightarrow{AC})$.`,
          answer: { type: "numeric", value: 14, tolerance: 0 },
          points: 1.5,
          solution: r`Calculons les coordonnées des deux vecteurs :
$$\overrightarrow{AB}\begin{pmatrix} 3-(-1) \\ 1-2 \end{pmatrix}=\begin{pmatrix} 4 \\ -1 \end{pmatrix}, \qquad \overrightarrow{AC}\begin{pmatrix} 1-(-1) \\ 5-2 \end{pmatrix}=\begin{pmatrix} 2 \\ 3 \end{pmatrix}.$$
Le déterminant vaut alors
$$\det(\overrightarrow{AB},\overrightarrow{AC})=4\times 3-(-1)\times 2=12+2=14.$$
Ce déterminant est strictement positif, donc non nul : les points $A$, $B$ et $C$ ne sont pas alignés et forment bien un triangle. On remarque aussi que l'aire du triangle $ABC$ vaut la moitié de la valeur absolue du déterminant, soit $7$ unités d'aire, ce qui constitue un contrôle géométrique utile. Le déterminant demandé est $14$.`,
          skills: ["Déterminant", "Coordonnées", "Alignement"],
        },
        {
          id: "3",
          label: "3.",
          prompt: r`Exprimer $\det(\overrightarrow{AB},\overrightarrow{AD_x})$ en fonction de $x$.`,
          answer: { type: "expression", expected: "x-7", variable: "x" },
          points: 2,
          solution: r`Le point $D_x$ a pour coordonnées $(x\,;\,0)$. Calculons le vecteur $\overrightarrow{AD_x}$ :
$$\overrightarrow{AD_x}\begin{pmatrix} x-(-1) \\ 0-2 \end{pmatrix}=\begin{pmatrix} x+1 \\ -2 \end{pmatrix}.$$
Avec $\overrightarrow{AB}\begin{pmatrix} 4 \\ -1 \end{pmatrix}$, le déterminant vaut
$$\det(\overrightarrow{AB},\overrightarrow{AD_x})=4\times(-2)-(-1)\times(x+1)=-8+x+1=x-7.$$
On vérifie la cohérence avec un cas simple : pour $x=7$, on obtient $0$, ce qui annonce que le point $D_7(7\,;\,0)$ est aligné avec $A$ et $B$. Pour $x=-1$, $D_{-1}(-1\,;\,0)$ est le point de l'axe des abscisses situé juste en dessous de $A$, et le déterminant vaut $-8$, ce qui est bien $-1-7$. L'expression cherchée est donc $x-7$.`,
          skills: ["Déterminant", "Expression littérale", "Alignement"],
        },
        {
          id: "4",
          label: "4.",
          prompt: r`En déduire l'abscisse du point d'intersection de la droite $(AB)$ avec l'axe des abscisses.`,
          answer: { type: "numeric", value: 7, tolerance: 0 },
          points: 2,
          solution: r`Le point d'intersection de $(AB)$ avec l'axe des abscisses est, par définition, un point de la forme $D_x(x\,;\,0)$ qui appartient à la droite $(AB)$. Il est donc caractérisé par l'alignement des points $A$, $B$ et $D_x$, c'est-à-dire par
$$\det(\overrightarrow{AB},\overrightarrow{AD_x})=0.$$
D'après la question précédente, ce déterminant vaut $x-7$. Ainsi
$$x-7=0 \iff x=7.$$
Le point d'intersection est donc $D_7(7\,;\,0)$ et son abscisse est $7$.

Contrôlons par une autre méthode : le coefficient directeur de $(AB)$ vaut $\dfrac{y_B-y_A}{x_B-x_A}=\dfrac{1-2}{3-(-1)}=-\dfrac{1}{4}$. La droite $(AB)$ a donc pour équation $y-2=-\dfrac{1}{4}(x+1)$. En posant $y=0$, on obtient $-2=-\dfrac{1}{4}(x+1)$, soit $x+1=8$ et $x=7$. Les deux méthodes concordent : l'abscisse cherchée est $7$.`,
          skills: ["Intersection avec les axes", "Alignement", "Déterminant", "Équation de droite"],
        },
      ],
    },
  ],
};

export default exam;
