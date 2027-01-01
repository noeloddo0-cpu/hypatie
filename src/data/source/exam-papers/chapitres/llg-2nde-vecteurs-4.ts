import type { Exam } from "../../../types";

const r = String.raw;

/**
 * Devoir type LLG / Henry-IV — Géométrie et vecteurs n°4.
 * Problème de synthèse : réinvestissement du calcul littéral et des équations
 * (6 pts) ; triangle, médiane, centre de gravité et droite parallèle (7 pts) ;
 * famille de points M_k, alignement et aire (7 pts). Douze questions.
 */
const exam: Exam = {
  id: "llg-2nde-vecteurs-4",
  levelId: "seconde",
  chapterId: "2nde-vecteurs",
  title: "Devoir type LLG / Henry-IV — Géométrie et vecteurs (2de) n°4",
  kind: "grand",
  durationMin: 120,
  description:
    "Trois exercices et douze questions notées séparément, type grands lycées (LLG, Henry-IV) : réinvestissement du calcul littéral et des équations avec des vecteurs ; triangle, médiane et centre de gravité ; famille de points, alignement et aire conditionnelle. Sujet original, non officiel.",
  questions: [],
  calculator: "none",
  tags: [
    "Type LLG / Henry-IV",
    "Sujet original",
    "Calcul littéral",
    "Équations",
    "Déterminant",
    "Centre de gravité",
    "Aire",
  ],
  paper: [
    {
      id: "ex1",
      title: "Exercice 1 — Réinvestissement : calcul littéral, équations et vecteurs",
      statement: r`Cet exercice réinvestit le calcul littéral, les identités remarquables, les équations et inéquations du second degré incomplet. Le plan est muni d'un repère orthonormé. On considère les points
$$A(0\,;\,3), \qquad B(4\,;\,1),$$
et, pour tout réel $x$, le point $M(x\,;\,0)$ situé sur l'axe des abscisses. On rappelle que
$$MA^2=(x_M-x_A)^2+(y_M-y_A)^2 \qquad \text{et} \qquad \det(\vec{u},\vec{v})=xy'-x'y$$
pour $\vec{u}\begin{pmatrix} x \\ y \end{pmatrix}$ et $\vec{v}\begin{pmatrix} x' \\ y' \end{pmatrix}$.`,
      questions: [
        {
          id: "1",
          label: "1.",
          prompt: r`Exprimer $\det(\overrightarrow{AB},\overrightarrow{AM})$ en fonction de $x$.`,
          answer: { type: "expression", expected: "2*x-12", variable: "x" },
          points: 1.5,
          solution: r`Calculons les coordonnées des deux vecteurs :
$$\overrightarrow{AB}\begin{pmatrix} 4-0 \\ 1-3 \end{pmatrix}=\begin{pmatrix} 4 \\ -2 \end{pmatrix}, \qquad \overrightarrow{AM}\begin{pmatrix} x-0 \\ 0-3 \end{pmatrix}=\begin{pmatrix} x \\ -3 \end{pmatrix}.$$
Le déterminant vaut alors
$$\det(\overrightarrow{AB},\overrightarrow{AM})=4\times(-3)-(-2)\times x=-12+2x.$$
Ainsi $\det(\overrightarrow{AB},\overrightarrow{AM})=2x-12$.

Contrôle : pour $x=0$, $M=O$ et le déterminant vaut $4\times(-3)-(-2)\times 0=-12$, ce que donne la formule $2\times 0-12=-12$. Pour $x=4$, $M$ est le projeté de $B$ sur l'axe des abscisses et le déterminant vaut $4\times(-3)-(-2)\times 4=-12+8=-4$, ce que confirme $2\times 4-12=-4$. L'expression demandée est $2x-12$.`,
          skills: ["Déterminant", "Calcul littéral", "Expression littérale"],
        },
        {
          id: "2",
          label: "2.",
          prompt: r`En utilisant la question 1, déterminer l'abscisse du point d'intersection de la droite $(AB)$ avec l'axe des abscisses.`,
          answer: { type: "numeric", value: 6, tolerance: 0 },
          points: 1.5,
          solution: r`Le point d'intersection de $(AB)$ avec l'axe des abscisses est un point $M(x\,;\,0)$ qui appartient à $(AB)$. Il est donc caractérisé par l'alignement de $A$, $B$ et $M$, c'est-à-dire par
$$\det(\overrightarrow{AB},\overrightarrow{AM})=0.$$
D'après la question 1, cette condition s'écrit
$$2x-12=0 \iff 2x=12 \iff x=6.$$
Le point d'intersection est donc $M_0(6\,;\,0)$ et son abscisse est $6$.

Vérifions par une autre méthode : le coefficient directeur de $(AB)$ vaut $\dfrac{1-3}{4-0}=-\dfrac{1}{2}$, et $(AB)$ passe par $A(0\,;\,3)$, donc $(AB) : y=-\dfrac{1}{2}x+3$. En posant $y=0$, on obtient $\dfrac{1}{2}x=3$, soit $x=6$. Les deux méthodes donnent le même résultat : l'abscisse cherchée est $6$.`,
          skills: ["Intersection avec les axes", "Équation", "Alignement", "Déterminant"],
        },
        {
          id: "3",
          label: "3.",
          prompt: r`Déterminer la valeur de $x$ pour laquelle le point $M(x\,;\,0)$ est équidistant de $A$ et de $B$.`,
          answer: { type: "numeric", value: 1, tolerance: 0 },
          points: 1.5,
          solution: r`Le point $M(x\,;\,0)$ est équidistant de $A$ et de $B$ si et seulement si $MA^2=MB^2$. Calculons séparément les deux carrés de distances.
$$MA^2=(x-0)^2+(0-3)^2=x^2+9.$$
$$MB^2=(x-4)^2+(0-1)^2=x^2-8x+16+1=x^2-8x+17.$$
L'équation $MA^2=MB^2$ devient donc
$$x^2+9=x^2-8x+17.$$
Les termes $x^2$ s'annulent : l'équation est du premier degré après simplification,
$$9=-8x+17 \iff 8x=17-9 \iff 8x=8 \iff x=1.$$
Ainsi le point $M(1\,;\,0)$ est équidistant de $A$ et de $B$.

Vérifions : $MA^2=1^2+9=10$ et $MB^2=(1-4)^2+1=9+1=10$. On a bien $MA=MB=\sqrt{10}$. La valeur cherchée est $x=1$.`,
          skills: ["Distance", "Identités remarquables", "Équation", "Calcul littéral"],
        },
        {
          id: "4",
          label: "4.",
          prompt: r`Résoudre dans $\mathbb{R}$ l'inéquation $MB^2<MA^2$. L'ensemble des solutions est :`,
          options: [
            r`$\left]1\,;\,+\infty\right[$`,
            r`$\left[1\,;\,+\infty\right[$`,
            r`$\left]-\infty\,;\,1\right[$`,
            r`$\left]-\infty\,;\,1\right]$`,
          ],
          answer: { type: "qcm", correct: [0] },
          points: 1.5,
          solution: r`Reprenons les expressions obtenues à la question précédente :
$$MB^2=x^2-8x+17 \qquad \text{et} \qquad MA^2=x^2+9.$$
L'inéquation $MB^2<MA^2$ équivaut donc à
$$x^2-8x+17<x^2+9.$$
En retranchant $x^2$ aux deux membres, puis $17$ :
$$-8x<9-17 \iff -8x<-8.$$
En divisant par $-8$, qui est strictement négatif, on change le sens de l'inégalité :
$$x>\dfrac{-8}{-8}=1.$$
L'ensemble des solutions est donc l'intervalle ouvert $\left]1\,;\,+\infty\right[$.

L'inégalité est stricte car le point $M(1\,;\,0)$ vérifie l'égalité $MB^2=MA^2$ et n'est donc pas solution. Interprétation géométrique : les points de la droite des abscisses situés strictement à droite de $x=1$ sont plus proches de $B$ que de $A$. C'est la première proposition.`,
          skills: ["Inéquation", "Calcul littéral", "Distance", "Interprétation géométrique"],
        },
      ],
    },
    {
      id: "ex2",
      title: "Exercice 2 — Triangle, médiane, centre de gravité et parallèle",
      statement: r`Le plan est muni d'un repère orthonormé. On considère les points
$$A(0\,;\,4), \qquad B(-3\,;\,0), \qquad C(5\,;\,0).$$
On note $I$ le milieu du segment $[BC]$. On admet que le point $G$ défini par
$$\overrightarrow{GA}+\overrightarrow{GB}+\overrightarrow{GC}=\vec{0}$$
est le centre de gravité du triangle $ABC$ et qu'il appartient à la médiane $(AI)$. On rappelle que l'aire d'un triangle $ABC$ est égale à la moitié de la valeur absolue du déterminant $\det(\overrightarrow{AB},\overrightarrow{AC})$.`,
      questions: [
        {
          id: "1",
          label: "1.",
          prompt: r`Calculer l'aire du triangle $ABC$.`,
          answer: { type: "numeric", value: 16, tolerance: 0 },
          points: 1.75,
          solution: r`Calculons les vecteurs $\overrightarrow{AB}$ et $\overrightarrow{AC}$ :
$$\overrightarrow{AB}\begin{pmatrix} -3-0 \\ 0-4 \end{pmatrix}=\begin{pmatrix} -3 \\ -4 \end{pmatrix}, \qquad \overrightarrow{AC}\begin{pmatrix} 5-0 \\ 0-4 \end{pmatrix}=\begin{pmatrix} 5 \\ -4 \end{pmatrix}.$$
Le déterminant vaut
$$\det(\overrightarrow{AB},\overrightarrow{AC})=(-3)\times(-4)-(-4)\times 5=12+20=32.$$
L'aire du triangle $ABC$ est la moitié de la valeur absolue de ce déterminant :
$$\mathcal{A}_{ABC}=\dfrac{1}{2}\times 32=16.$$
On peut le vérifier plus simplement : les points $B(-3\,;\,0)$ et $C(5\,;\,0)$ sont sur l'axe des abscisses, donc $BC=5-(-3)=8$ et la hauteur issue de $A(0\,;\,4)$ vaut $4$. Ainsi $\mathcal{A}=\dfrac{8\times 4}{2}=16$. L'aire du triangle $ABC$ est donc $16$ unités d'aire.`,
          skills: ["Aire", "Déterminant", "Géométrie repérée"],
        },
        {
          id: "2",
          label: "2.",
          prompt: r`Déterminer les coordonnées de $I$, milieu de $[BC]$, puis calculer $AI^2$.`,
          answer: { type: "numeric", value: 17, tolerance: 0 },
          points: 1.75,
          solution: r`Le milieu $I$ de $[BC]$ a pour coordonnées
$$x_I=\dfrac{x_B+x_C}{2}=\dfrac{-3+5}{2}=1, \qquad y_I=\dfrac{y_B+y_C}{2}=\dfrac{0+0}{2}=0.$$
Ainsi $I(1\,;\,0)$. Comme $A(0\,;\,4)$, on a
$$\overrightarrow{AI}\begin{pmatrix} 1-0 \\ 0-4 \end{pmatrix}=\begin{pmatrix} 1 \\ -4 \end{pmatrix},$$
d'où
$$AI^2=1^2+(-4)^2=1+16=17.$$
Ainsi $AI=\sqrt{17}$. Remarquons que $I(1\,;\,0)$ appartient bien au segment $[BC]$, puisque son abscisse $1$ est comprise entre $-3$ et $5$. Le résultat demandé est $AI^2=17$.`,
          skills: ["Milieu", "Norme", "Distance", "Coordonnées"],
        },
        {
          id: "3",
          label: "3.",
          prompt: r`Déterminer les coordonnées du centre de gravité $G$ du triangle $ABC$.`,
          options: [
            r`$G\left(2\,;\,\dfrac{4}{3}\right)$`,
            r`$G\left(\dfrac{2}{3}\,;\,\dfrac{4}{3}\right)$`,
            r`$G\left(\dfrac{4}{3}\,;\,\dfrac{2}{3}\right)$`,
            r`$G\left(0\,;\,\dfrac{4}{3}\right)$`,
          ],
          answer: { type: "qcm", correct: [1] },
          points: 1.75,
          solution: r`Notons $G(x\,;\,y)$. Exprimons les trois vecteurs en fonction de $G$ :
$$\overrightarrow{GA}\begin{pmatrix} -x \\ 4-y \end{pmatrix}, \qquad \overrightarrow{GB}\begin{pmatrix} -3-x \\ -y \end{pmatrix}, \qquad \overrightarrow{GC}\begin{pmatrix} 5-x \\ -y \end{pmatrix}.$$
La condition $\overrightarrow{GA}+\overrightarrow{GB}+\overrightarrow{GC}=\vec{0}$ donne deux équations :
$$-x+(-3-x)+(5-x)=0 \qquad \text{et} \qquad (4-y)+(-y)+(-y)=0.$$
La première s'écrit $2-3x=0$, donc $x=\dfrac{2}{3}$. La seconde s'écrit $4-3y=0$, donc $y=\dfrac{4}{3}$. Ainsi
$$G\left(\dfrac{2}{3}\,;\,\dfrac{4}{3}\right).$$
On retrouve la formule classique du centre de gravité : ses coordonnées sont les moyennes des coordonnées des trois sommets, soit $\left(\dfrac{0-3+5}{3}\,;\,\dfrac{4+0+0}{3}\right)=\left(\dfrac{2}{3}\,;\,\dfrac{4}{3}\right)$. Vérifions que $G$ appartient à la médiane $(AI)$ : $\overrightarrow{AG}\begin{pmatrix} \frac{2}{3} \\ -\frac{8}{3} \end{pmatrix}=-\dfrac{2}{3}\overrightarrow{AI}$ avec $\overrightarrow{AI}\begin{pmatrix} 1 \\ -4 \end{pmatrix}$, donc $A$, $G$ et $I$ sont alignés. C'est la deuxième proposition.`,
          skills: ["Centre de gravité", "Égalité vectorielle", "Coordonnées", "Médiane"],
        },
        {
          id: "4",
          label: "4.",
          prompt: r`On considère la droite $\Delta$ d'équation $4x-3y+5=0$. Que peut-on dire de la position relative de $\Delta$ et de la droite $(AB)$ ?`,
          options: [
            r`Elles sont sécantes en un point de l'axe des ordonnées.`,
            r`Elles sont confondues.`,
            r`Elles sont strictement parallèles.`,
            r`Elles sont sécantes au point $A$.`,
          ],
          answer: { type: "qcm", correct: [2] },
          points: 1.75,
          solution: r`Déterminons une équation cartésienne de $(AB)$. Le vecteur $\overrightarrow{AB}\begin{pmatrix} -3 \\ -4 \end{pmatrix}$ est un vecteur directeur de $(AB)$. Son coefficient directeur vaut
$$m=\dfrac{y_B-y_A}{x_B-x_A}=\dfrac{0-4}{-3-0}=\dfrac{4}{3}.$$
Comme $(AB)$ passe par $A(0\,;\,4)$, son ordonnée à l'origine est $4$, et son équation réduite est $y=\dfrac{4}{3}x+4$. En multipliant par $3$ : $3y=4x+12$, soit
$$(AB) : 4x-3y+12=0.$$
La droite $\Delta : 4x-3y+5=0$ a exactement les mêmes coefficients $(4\,;\,-3)$ devant $x$ et $y$ que $(AB)$ : elle est donc parallèle à $(AB)$. Comme les termes constants $5$ et $12$ sont différents, les deux droites sont distinctes : elles sont strictement parallèles.

Vérifions qu'elles ne sont pas confondues : $A(0\,;\,4)$ appartient à $(AB)$ mais $4\times 0-3\times 4+5=-7\neq 0$, donc $A\notin\Delta$. C'est la troisième proposition.`,
          skills: ["Équation cartésienne", "Parallélisme", "Positions relatives", "Vecteur directeur"],
        },
      ],
    },
    {
      id: "ex3",
      title: "Exercice 3 — Famille de points, alignement et aire conditionnelle",
      statement: r`Le plan est muni d'un repère orthonormé. On considère les points
$$A(-1\,;\,2), \qquad B(3\,;\,4),$$
et, pour tout réel $k$, le point $M_k(k\,;\,2k)$. On rappelle que $A$, $B$ et $M_k$ sont alignés si et seulement si $\det(\overrightarrow{AB},\overrightarrow{AM_k})=0$, et que l'aire du triangle $ABM_k$ vaut $\dfrac{1}{2}\left|\det(\overrightarrow{AB},\overrightarrow{AM_k})\right|$.`,
      questions: [
        {
          id: "1",
          label: "1.",
          prompt: r`Déterminer l'équation réduite de la droite $(AB)$ et exprimer son ordonnée $y$ en fonction de $x$.`,
          answer: { type: "expression", expected: "x/2+5/2", variable: "x" },
          points: 1.75,
          solution: r`Les points $A(-1\,;\,2)$ et $B(3\,;\,4)$ n'ont pas la même abscisse, donc $(AB)$ n'est pas verticale. Son coefficient directeur vaut
$$m=\dfrac{y_B-y_A}{x_B-x_A}=\dfrac{4-2}{3-(-1)}=\dfrac{2}{4}=\dfrac{1}{2}.$$
Son équation réduite est donc de la forme $y=\dfrac{1}{2}x+p$. Comme $A(-1\,;\,2)$ appartient à $(AB)$ :
$$2=\dfrac{1}{2}\times(-1)+p \iff p=2+\dfrac{1}{2}=\dfrac{5}{2}.$$
Ainsi
$$(AB) : y=\dfrac{1}{2}x+\dfrac{5}{2}.$$
Vérification avec $B(3\,;\,4)$ : $\dfrac{1}{2}\times 3+\dfrac{5}{2}=\dfrac{8}{2}=4$. L'équation cartésienne correspondante est $x-2y+5=0$. L'expression demandée est $\dfrac{x}{2}+\dfrac{5}{2}$.`,
          skills: ["Équation réduite", "Coefficient directeur", "Expression littérale"],
        },
        {
          id: "2",
          label: "2.",
          prompt: r`Exprimer $\det(\overrightarrow{AB},\overrightarrow{AM_k})$ en fonction de $k$.`,
          answer: { type: "expression", expected: "6*k-10", variable: "k" },
          points: 1.75,
          solution: r`Calculons les coordonnées des deux vecteurs :
$$\overrightarrow{AB}\begin{pmatrix} 3-(-1) \\ 4-2 \end{pmatrix}=\begin{pmatrix} 4 \\ 2 \end{pmatrix}, \qquad \overrightarrow{AM_k}\begin{pmatrix} k-(-1) \\ 2k-2 \end{pmatrix}=\begin{pmatrix} k+1 \\ 2k-2 \end{pmatrix}.$$
Le déterminant vaut donc
$$\det(\overrightarrow{AB},\overrightarrow{AM_k})=4(2k-2)-2(k+1)=8k-8-2k-2=6k-10.$$
Ainsi $\det(\overrightarrow{AB},\overrightarrow{AM_k})=6k-10$.

Contrôle : pour $k=0$, $M_0(0\,;\,0)$ et le déterminant vaut $4\times(-2)-2\times 1=-8-2=-10$, ce que donne la formule $6\times 0-10=-10$. Pour $k=2$, $M_2(2\,;\,4)$ et $\overrightarrow{AM_2}\begin{pmatrix} 3 \\ 2 \end{pmatrix}$, d'où un déterminant égal à $4\times 2-2\times 3=8-6=2$, ce que confirme $6\times 2-10=2$. L'expression demandée est $6k-10$.`,
          skills: ["Déterminant", "Expression littérale", "Paramètre"],
        },
        {
          id: "3",
          label: "3.",
          prompt: r`En déduire la valeur de $k$ pour laquelle les points $A$, $B$ et $M_k$ sont alignés.`,
          answer: { type: "numeric", value: 5 / 3 },
          points: 1.5,
          solution: r`Les points $A$, $B$ et $M_k$ sont alignés si et seulement si
$$\det(\overrightarrow{AB},\overrightarrow{AM_k})=0.$$
D'après la question 2, cette condition s'écrit
$$6k-10=0 \iff 6k=10 \iff k=\dfrac{10}{6}=\dfrac{5}{3}.$$
Pour $k=\dfrac{5}{3}$, le point $M_k$ a pour coordonnées $\left(\dfrac{5}{3}\,;\,\dfrac{10}{3}\right)$. Vérifions qu'il appartient à $(AB)$ : son ordonnée devrait valoir
$$\dfrac{1}{2}\times\dfrac{5}{3}+\dfrac{5}{2}=\dfrac{5}{6}+\dfrac{15}{6}=\dfrac{20}{6}=\dfrac{10}{3}.$$
C'est bien le cas. La valeur cherchée est donc $k=\dfrac{5}{3}$.`,
          skills: ["Alignement", "Déterminant", "Équation", "Vérification"],
        },
        {
          id: "4",
          label: "4.",
          prompt: r`Déterminer les valeurs de $k$ pour lesquelles l'aire du triangle $ABM_k$ vaut $11$. On donnera la somme de ces valeurs.`,
          answer: { type: "numeric", value: 10 / 3 },
          points: 2,
          solution: r`D'après la question 2, l'aire du triangle $ABM_k$ vaut
$$\mathcal{A}(k)=\dfrac{1}{2}\left|\det(\overrightarrow{AB},\overrightarrow{AM_k})\right|=\dfrac{1}{2}|6k-10|=|3k-5|.$$
La condition $\mathcal{A}(k)=11$ équivaut donc à
$$|3k-5|=11.$$
Une valeur absolue est égale à $11$ si et seulement si son contenu vaut $11$ ou $-11$. Distinguons les deux cas :
- $3k-5=11 \iff 3k=16 \iff k=\dfrac{16}{3}$ ;
- $3k-5=-11 \iff 3k=-6 \iff k=-2$.

Il y a donc deux valeurs de $k$ solutions : $k_1=\dfrac{16}{3}$ et $k_2=-2$. Leur somme vaut
$$k_1+k_2=\dfrac{16}{3}-2=\dfrac{16}{3}-\dfrac{6}{3}=\dfrac{10}{3}.$$
Géométriquement, les points $M_k$ décrivent la droite d'équation $y=2x$, et l'aire du triangle $ABM_k$ est proportionnelle à la distance de $M_k$ à la droite $(AB)$ : il existe bien deux positions symétriques de part et d'autre de $(AB)$ donnant l'aire $11$. La somme demandée est $\dfrac{10}{3}$.`,
          skills: ["Valeur absolue", "Aire", "Équation", "Déterminant", "Synthèse"],
        },
      ],
    },
  ],
};

export default exam;
