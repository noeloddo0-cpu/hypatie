import type { Exam } from "../../../types";

const r = String.raw;

/**
 * Devoir type LLG / Henry-IV — Géométrie et vecteurs n°5.
 * Défi grand lycée : aire et lieu géométrique (5 pts) ; famille de droites et
 * point fixe (5 pts) ; optimisation d'une somme de carrés de distances (5 pts) ;
 * théorème des milieux d'un quadrilatère quelconque (5 pts). Quatorze questions.
 */
const exam: Exam = {
  id: "llg-2nde-vecteurs-5",
  levelId: "seconde",
  chapterId: "2nde-vecteurs",
  title: "Devoir type LLG / Henry-IV — Géométrie et vecteurs (2de) n°5",
  kind: "grand",
  durationMin: 120,
  description:
    "Quatre exercices et quatorze questions notées séparément, type grands lycées (LLG, Henry-IV) : aire et lieu géométrique, famille de droites et point fixe, optimisation d'une somme de carrés de distances, théorème des milieux d'un quadrilatère. Sujet original, non officiel.",
  questions: [],
  calculator: "none",
  tags: [
    "Type LLG / Henry-IV",
    "Sujet original",
    "Lieu géométrique",
    "Point fixe",
    "Optimisation",
    "Théorème des milieux",
    "Déterminant",
  ],
  paper: [
    {
      id: "ex1",
      title: "Exercice 1 — Aire d'un triangle et lieu géométrique",
      statement: r`Le plan est muni d'un repère orthonormé. On considère les points
$$A(0\,;\,1), \qquad B(2\,;\,3), \qquad C(4\,;\,-1).$$
On rappelle que pour trois points non alignés $P$, $Q$, $R$, l'aire du triangle $PQR$ vaut
$$\mathcal{A}_{PQR}=\dfrac{1}{2}\left|\det(\overrightarrow{PQ},\overrightarrow{PR})\right|.$$
La dernière question est une question « pour aller plus loin » : elle demande de décrire un ensemble de points du plan.`,
      questions: [
        {
          id: "1",
          label: "1.",
          prompt: r`Calculer l'aire du triangle $ABC$.`,
          answer: { type: "numeric", value: 6, tolerance: 0 },
          points: 1.5,
          solution: r`Calculons les vecteurs $\overrightarrow{AB}$ et $\overrightarrow{AC}$ :
$$\overrightarrow{AB}\begin{pmatrix} 2-0 \\ 3-1 \end{pmatrix}=\begin{pmatrix} 2 \\ 2 \end{pmatrix}, \qquad \overrightarrow{AC}\begin{pmatrix} 4-0 \\ -1-1 \end{pmatrix}=\begin{pmatrix} 4 \\ -2 \end{pmatrix}.$$
Leur déterminant vaut
$$\det(\overrightarrow{AB},\overrightarrow{AC})=2\times(-2)-2\times 4=-4-8=-12.$$
L'aire du triangle $ABC$ est la moitié de la valeur absolue de ce déterminant :
$$\mathcal{A}_{ABC}=\dfrac{1}{2}\times|-12|=\dfrac{12}{2}=6.$$
L'aire cherchée est donc $6$ unités d'aire. (On peut vérifier que $AC^2=20$ et $BC^2=20$, donc le triangle est isocèle en $C$.)`,
          skills: ["Déterminant", "Aire", "Norme", "Nature d'un triangle"],
        },
        {
          id: "2",
          label: "2.",
          prompt: r`Pour tout réel $x$, on considère le point $M(x\,;\,0)$ sur l'axe des abscisses. Exprimer $\det(\overrightarrow{AB},\overrightarrow{AM})$ en fonction de $x$.`,
          answer: { type: "expression", expected: "-2*x-2", variable: "x" },
          points: 1.5,
          solution: r`On a $A(0\,;\,1)$ et $M(x\,;\,0)$, donc
$$\overrightarrow{AM}\begin{pmatrix} x-0 \\ 0-1 \end{pmatrix}=\begin{pmatrix} x \\ -1 \end{pmatrix}.$$
Avec $\overrightarrow{AB}\begin{pmatrix} 2 \\ 2 \end{pmatrix}$, le déterminant vaut
$$\det(\overrightarrow{AB},\overrightarrow{AM})=2\times(-1)-2\times x=-2-2x.$$
Ainsi $\det(\overrightarrow{AB},\overrightarrow{AM})=-2x-2$.

Contrôle : pour $x=0$, la formule donne $-2$, ce qui correspond à $\det(\overrightarrow{AB},\overrightarrow{AO})=2\times(-1)=-2$. Pour $x=-1$, le déterminant est nul : la droite $(AB)$, d'équation $y=x+1$, coupe l'axe des abscisses en $x=-1$. L'expression demandée est $-2x-2$.`,
          skills: ["Déterminant", "Expression littérale", "Intersection avec les axes"],
        },
        {
          id: "3",
          label: "3.",
          prompt: r`Pour aller plus loin. Déterminer l'ensemble des points $M(x\,;\,y)$ du plan tels que l'aire du triangle $ABM$ soit égale à $6$. Cet ensemble est :`,
          options: [
            r`La droite $(AB)$ privée des points $A$ et $B$.`,
            r`La réunion de deux droites strictement parallèles à $(AB)$.`,
            r`Le cercle de centre $C$ et de rayon $6$.`,
            r`La réunion de deux droites perpendiculaires à $(AB)$.`,
          ],
          answer: { type: "qcm", correct: [1] },
          points: 2,
          solution: r`Soit $M(x\,;\,y)$ un point quelconque du plan. Alors $\overrightarrow{AM}\begin{pmatrix} x \\ y-1 \end{pmatrix}$ et, comme $\overrightarrow{AB}\begin{pmatrix} 2 \\ 2 \end{pmatrix}$,
$$\det(\overrightarrow{AB},\overrightarrow{AM})=2(y-1)-2x=2y-2x-2=2(y-x-1).$$
L'aire du triangle $ABM$ vaut donc
$$\mathcal{A}_{ABM}=\dfrac{1}{2}\left|\det(\overrightarrow{AB},\overrightarrow{AM})\right|=\dfrac{1}{2}\left|2(y-x-1)\right|=|y-x-1|.$$
La condition $\mathcal{A}_{ABM}=6$ équivaut donc à
$$|y-x-1|=6.$$
Une valeur absolue vaut $6$ si et seulement si son contenu vaut $6$ ou $-6$, ce qui donne deux cas :
$$y-x-1=6 \iff y=x+7, \qquad \text{ou} \qquad y-x-1=-6 \iff y=x-5.$$
L'ensemble cherché est donc la réunion de deux droites :
$$d_1 : y=x+7 \qquad \text{et} \qquad d_2 : y=x-5.$$
Ces deux droites ont pour coefficient directeur $1$, le même que celui de $(AB) : y=x+1$ : elles sont donc toutes les deux parallèles à $(AB)$. De plus, leurs ordonnées à l'origine $7$ et $-5$ sont différentes de $1$ et différentes entre elles, donc $d_1$ et $d_2$ sont strictement parallèles à $(AB)$ et distinctes l'une de l'autre.

Géométriquement, l'ensemble des points à distance fixée d'une droite est la réunion de deux parallèles à cette droite : seule la deuxième proposition est correcte. On vérifie que $C(4\,;\,-1)$ appartient à $d_2$ puisque $-1=4-5$.`,
          skills: ["Lieu géométrique", "Valeur absolue", "Déterminant", "Aire", "Parallélisme"],
        },
      ],
    },
    {
      id: "ex2",
      title: "Exercice 2 — Famille de droites, point fixe et paramètre",
      statement: r`Le plan est muni d'un repère orthonormé. Pour tout réel $m$, on considère la droite
$$d_m : (m-1)x+2y-m-3=0.$$
L'objectif est d'étudier cette famille de droites : montrer qu'elles passent toutes par un point fixe, puis déterminer certaines positions particulières.`,
      questions: [
        {
          id: "1",
          label: "1.",
          prompt: r`Montrer que toutes les droites $d_m$ passent par un point fixe $P$ indépendant de $m$, et donner les coordonnées de $P$.`,
          options: [
            r`$P(1\,;\,2)$`,
            r`$P(1\,;\,-2)$`,
            r`$P(-1\,;\,2)$`,
            r`$P(2\,;\,1)$`,
          ],
          answer: { type: "qcm", correct: [0] },
          points: 1.5,
          solution: r`Regroupons les termes contenant $m$ :
$$(m-1)x+2y-m-3=0 \iff m(x-1)+(-x+2y-3)=0.$$
Cette égalité doit être vraie pour tout réel $m$. Pour $m=1$, on obtient $-x+2y-3=0$ ; pour $m=2$, on obtient $2(x-1)+(-x+2y-3)=0$, soit $x+2y-5=0$. En soustrayant : $(x+2y-5)-(-x+2y-3)=2x-2=0$, donc $x=1$, puis $-1+2y-3=0$ donne $y=2$. Le point candidat est $P(1\,;\,2)$.

Vérifions pour tout $m$ : en remplaçant $x$ par $1$ et $y$ par $2$,
$$(m-1)\times 1+2\times 2-m-3=m-1+4-m-3=0.$$
Toutes les droites $d_m$ passent donc par $P(1\,;\,2)$ : c'est la première proposition.`,
          skills: ["Famille de droites", "Point fixe", "Paramètre", "Système"],
        },
        {
          id: "2",
          label: "2.",
          prompt: r`Déterminer la valeur de $m$ pour laquelle la droite $d_m$ est parallèle à la droite $\Delta : 2x+y-1=0$.`,
          answer: { type: "numeric", value: 5, tolerance: 0 },
          points: 1.75,
          solution: r`Les coefficients devant $x$ et $y$ sont respectivement $(m-1\,;\,2)$ pour $d_m$ et $(2\,;\,1)$ pour $\Delta$. Les deux droites sont parallèles si et seulement si
$$(m-1)\times 1-2\times 2=0.$$
Ainsi
$$m-1-4=0 \iff m=5.$$
Pour $m=5$, $d_5 : 4x+2y-8=0 \iff 2x+y-4=0$, tandis que $\Delta : 2x+y-1=0$ : les coefficients de $x$ et $y$ sont proportionnels mais les termes constants diffèrent, donc les droites sont strictement parallèles. La valeur demandée est $m=5$.`,
          skills: ["Parallélisme", "Paramètre", "Équation cartésienne", "Vérification"],
        },
        {
          id: "3",
          label: "3.",
          prompt: r`Pour tout réel $m$, exprimer l'ordonnée du point d'intersection de $d_m$ avec l'axe des ordonnées en fonction de $m$.`,
          answer: { type: "expression", expected: "m/2+3/2", variable: "m" },
          points: 1.75,
          solution: r`Dans l'équation $(m-1)x+2y-m-3=0$, le coefficient de $y$ vaut $2\neq 0$ : $d_m$ n'est jamais verticale et coupe donc l'axe des ordonnées en un unique point. Posons $x=0$ :
$$(m-1)\times 0+2y-m-3=0 \iff 2y=m+3 \iff y=\dfrac{m+3}{2}=\dfrac{m}{2}+\dfrac{3}{2}.$$
L'ordonnée à l'origine de $d_m$ est donc $\dfrac{m+3}{2}$.

Contrôle : pour $m=1$, $y=2$ et $d_1 : y=2$ ; pour $m=5$, $y=4$ et $d_5 : 2x+y-4=0$. L'expression demandée est $\dfrac{m}{2}+\dfrac{3}{2}$.`,
          skills: ["Intersection avec les axes", "Expression littérale", "Paramètre"],
        },
      ],
    },
    {
      id: "ex3",
      title: "Exercice 3 — Optimisation d'une somme de carrés de distances",
      statement: r`Le plan est muni d'un repère orthonormé. On considère les points
$$A(-2\,;\,0), \qquad B(2\,;\,0),$$
et la droite $d$ d'équation $y=2x-1$. Pour tout réel $x$, on note $M(x\,;\,2x-1)$ le point de $d$ d'abscisse $x$. On cherche à rendre minimale la somme $AM^2+BM^2$. On rappelle que si $P(x_P\,;\,y_P)$ et $Q(x_Q\,;\,y_Q)$, alors $PQ^2=(x_Q-x_P)^2+(y_Q-y_P)^2$.`,
      questions: [
        {
          id: "1",
          label: "1.",
          prompt: r`Exprimer $AM^2$ en fonction de $x$.`,
          answer: { type: "expression", expected: "5*x^2+5", variable: "x" },
          points: 1.5,
          solution: r`On a $A(-2\,;\,0)$ et $M(x\,;\,2x-1)$. Donc
$$\overrightarrow{AM}\begin{pmatrix} x-(-2) \\ (2x-1)-0 \end{pmatrix}=\begin{pmatrix} x+2 \\ 2x-1 \end{pmatrix}.$$
Le carré de la longueur $AM$ vaut alors
$$AM^2=(x+2)^2+(2x-1)^2.$$
Développons chaque carré à l'aide des identités remarquables :
$$(x+2)^2=x^2+4x+4, \qquad (2x-1)^2=4x^2-4x+1.$$
En additionnant, les termes en $x$ s'annulent :
$$AM^2=x^2+4x+4+4x^2-4x+1=5x^2+5.$$
Ainsi $AM^2=5x^2+5$.

Contrôle : pour $x=0$, $AM^2=2^2+(-1)^2=5$ ; pour $x=1$, $AM^2=3^2+1^2=10$, valeurs conformes à $5x^2+5$. L'expression demandée est $5x^2+5$.`,
          skills: ["Distance", "Expression littérale", "Identités remarquables", "Développement"],
        },
        {
          id: "2",
          label: "2.",
          prompt: r`Exprimer $BM^2$ en fonction de $x$.`,
          answer: { type: "expression", expected: "5*x^2-8*x+5", variable: "x" },
          points: 1.5,
          solution: r`On a $B(2\,;\,0)$ et $M(x\,;\,2x-1)$. Donc
$$\overrightarrow{BM}\begin{pmatrix} x-2 \\ 2x-1 \end{pmatrix},$$
et
$$BM^2=(x-2)^2+(2x-1)^2.$$
Développons :
$$(x-2)^2=x^2-4x+4, \qquad (2x-1)^2=4x^2-4x+1.$$
Ainsi
$$BM^2=x^2-4x+4+4x^2-4x+1=5x^2-8x+5.$$
Contrôle : pour $x=0$, $BM^2=(-2)^2+(-1)^2=5$ ; pour $x=1$, $BM^2=(-1)^2+1^2=2$, valeurs conformes à $5x^2-8x+5$.`,
          skills: ["Distance", "Expression littérale", "Développement", "Calcul littéral"],
        },
        {
          id: "3",
          label: "3.",
          prompt: r`En déduire la valeur de $x$ pour laquelle la somme $AM^2+BM^2$ est minimale.`,
          answer: { type: "numeric", value: 2 / 5 },
          points: 1.25,
          solution: r`En additionnant les résultats des deux questions précédentes :
$$AM^2+BM^2=(5x^2+5)+(5x^2-8x+5)=10x^2-8x+10.$$
Mettons cette expression sous forme canonique en faisant apparaître le début d'un carré. On factorise par $10$ :
$$10x^2-8x+10=10\left(x^2-\dfrac{4}{5}x\right)+10.$$
Or
$$\left(x-\dfrac{2}{5}\right)^2=x^2-2\times\dfrac{2}{5}x+\dfrac{4}{25}=x^2-\dfrac{4}{5}x+\dfrac{4}{25},$$
donc $x^2-\dfrac{4}{5}x=\left(x-\dfrac{2}{5}\right)^2-\dfrac{4}{25}$. En reportant :
$$10x^2-8x+10=10\left(x-\dfrac{2}{5}\right)^2-10\times\dfrac{4}{25}+10=10\left(x-\dfrac{2}{5}\right)^2-\dfrac{8}{5}+10.$$
Ainsi
$$AM^2+BM^2=10\left(x-\dfrac{2}{5}\right)^2+\dfrac{42}{5}.$$
Le terme $10\left(x-\dfrac{2}{5}\right)^2$ est positif ou nul et s'annule si et seulement si $x=\dfrac{2}{5}$. La somme est donc minimale pour $x=\dfrac{2}{5}$.`,
          skills: ["Forme canonique", "Complétion du carré", "Optimisation", "Calcul littéral"],
        },
        {
          id: "4",
          label: "4.",
          prompt: r`Pour aller plus loin. Déterminer la valeur minimale de la somme $AM^2+BM^2$.`,
          answer: { type: "numeric", value: 42 / 5 },
          points: 0.75,
          solution: r`Reprenons l'écriture obtenue à la question précédente :
$$AM^2+BM^2=10\left(x-\dfrac{2}{5}\right)^2+\dfrac{42}{5}.$$
Pour tout réel $x$, le carré $\left(x-\dfrac{2}{5}\right)^2$ est positif ou nul, donc
$$10\left(x-\dfrac{2}{5}\right)^2+\dfrac{42}{5}\geqslant \dfrac{42}{5}.$$
De plus, l'égalité est atteinte lorsque $x=\dfrac{2}{5}$, et seulement dans ce cas. La somme $AM^2+BM^2$ est donc minorée par $\dfrac{42}{5}$ et cette borne est atteinte : sa valeur minimale est
$$\min(AM^2+BM^2)=\dfrac{42}{5}=8{,}4.$$
Vérification directe pour $x=\dfrac{2}{5}$ : $M\left(\dfrac{2}{5}\,;\,-\dfrac{1}{5}\right)$, donc $AM^2=\dfrac{145}{25}=\dfrac{29}{5}$ et $BM^2=\dfrac{65}{25}=\dfrac{13}{5}$, d'où $AM^2+BM^2=\dfrac{42}{5}$. La valeur minimale est bien $\dfrac{42}{5}$.`,
          skills: ["Majoration et minoration", "Optimisation", "Valeur exacte", "Vérification"],
        },
      ],
    },
    {
      id: "ex4",
      title: "Exercice 4 — Le théorème des milieux dans un quadrilatère quelconque",
      statement: r`On considère un quadrilatère $ABCD$ quelconque (les points $A$, $B$, $C$, $D$ sont distincts et aucun triplet de trois d'entre eux n'est aligné). On note respectivement
$$I, \; J, \; K, \; L$$
les milieux des segments $[AB]$, $[BC]$, $[CD]$ et $[DA]$. On étudie le quadrilatère $IJKL$, appelé parallélogramme de Varignon. Toutes les réponses doivent être justifiées ; on pourra utiliser la relation de Chasles.`,
      questions: [
        {
          id: "1",
          label: "1.",
          prompt: r`Parmi les égalités vectorielles suivantes, laquelle permet de démontrer que $IJKL$ est un parallélogramme ?`,
          options: [
            r`$\overrightarrow{IJ}=\overrightarrow{LK}$`,
            r`$\overrightarrow{IJ}=\overrightarrow{KL}$`,
            r`$\overrightarrow{IK}=\overrightarrow{JL}$`,
            r`$\overrightarrow{IL}=\overrightarrow{JK}$`,
          ],
          answer: { type: "qcm", correct: [0] },
          points: 1.5,
          solution: r`Comme $I,J,K,L$ sont les milieux respectifs de $[AB]$, $[BC]$, $[CD]$, $[DA]$, on a $\overrightarrow{IB}=\dfrac{1}{2}\overrightarrow{AB}$, $\overrightarrow{BJ}=\dfrac{1}{2}\overrightarrow{BC}$, $\overrightarrow{LD}=\dfrac{1}{2}\overrightarrow{AD}$ et $\overrightarrow{DK}=\dfrac{1}{2}\overrightarrow{DC}$.

Calculons $\overrightarrow{IJ}$ en passant par $B$ (relation de Chasles) :
$$\overrightarrow{IJ}=\overrightarrow{IB}+\overrightarrow{BJ}=\dfrac{1}{2}\overrightarrow{AB}+\dfrac{1}{2}\overrightarrow{BC}=\dfrac{1}{2}\left(\overrightarrow{AB}+\overrightarrow{BC}\right)=\dfrac{1}{2}\overrightarrow{AC}.$$
Calculons de même $\overrightarrow{LK}$ en passant par $D$ :
$$\overrightarrow{LK}=\overrightarrow{LD}+\overrightarrow{DK}=\dfrac{1}{2}\overrightarrow{AD}+\dfrac{1}{2}\overrightarrow{DC}=\dfrac{1}{2}\left(\overrightarrow{AD}+\overrightarrow{DC}\right)=\dfrac{1}{2}\overrightarrow{AC}.$$
Ainsi
$$\overrightarrow{IJ}=\overrightarrow{LK}.$$
L'égalité $\overrightarrow{IJ}=\overrightarrow{LK}$ signifie que les côtés $[IJ]$ et $[LK]$ sont parallèles, de même longueur et de même sens : le quadrilatère $IJKL$ est donc un parallélogramme.

Les autres égalités ne conviennent pas : dans le parallélogramme $IJKL$, on a $\overrightarrow{KL}=-\overrightarrow{IJ}$ ; $\overrightarrow{IK}=\overrightarrow{JL}$ concerne les diagonales ; $\overrightarrow{IL}=\overrightarrow{JK}$ donnerait un autre ordre des sommets. Seule la première égalité convient.`,
          skills: ["Relation de Chasles", "Milieux", "Parallélogramme", "Théorème des milieux"],
        },
        {
          id: "2",
          label: "2.",
          prompt: r`On suppose maintenant que $ABCD$ est un carré de côté $4$. Calculer l'aire du quadrilatère $IJKL$.`,
          answer: { type: "numeric", value: 8, tolerance: 0 },
          points: 1.25,
          solution: r`On a vu que $IJKL$ est un parallélogramme de côtés parallèles aux diagonales : $[IJ]\parallel(AC)$ et $[JK]\parallel(BD)$, avec $IJ=\dfrac{1}{2}AC$ et $JK=\dfrac{1}{2}BD$. Dans le carré de côté $4$, les diagonales sont perpendiculaires, égales, et $AC^2=4^2+4^2=32$, donc $AC=BD=4\sqrt{2}$. Ainsi
$$IJ=JK=\dfrac{1}{2}\times 4\sqrt{2}=2\sqrt{2},$$
et comme $(AC)\perp(BD)$, les côtés consécutifs de $IJKL$ sont perpendiculaires : $IJKL$ est un carré de côté $2\sqrt{2}$. Son aire vaut
$$\mathcal{A}_{IJKL}=(2\sqrt{2})^2=8.$$
On retrouve que l'aire du parallélogramme de Varignon vaut la moitié de celle de $ABCD$ : $16/2=8$.`,
          skills: ["Aire", "Carré", "Théorème de Pythagore", "Parallélogramme de Varignon"],
        },
        {
          id: "3",
          label: "3.",
          prompt: r`On suppose maintenant que $ABCD$ est un rectangle de longueur $8$ et de largeur $6$. Calculer le périmètre du quadrilatère $IJKL$.`,
          answer: { type: "numeric", value: 20, tolerance: 0 },
          points: 1.25,
          solution: r`Comme à la question précédente, les côtés de $IJKL$ ont pour longueurs la moitié de celles des diagonales :
$$IJ=KL=\dfrac{1}{2}AC, \qquad JK=LI=\dfrac{1}{2}BD.$$
Dans le rectangle, les diagonales sont égales et, par le théorème de Pythagore dans $ABC$ rectangle en $B$,
$$AC^2=AB^2+BC^2=8^2+6^2=100,$$
donc $AC=BD=10$, d'où $IJ=JK=KL=LI=5$ : $IJKL$ est un losange de côté $5$. Son périmètre vaut $4\times 5=20$.`,
          skills: ["Périmètre", "Rectangle", "Diagonales", "Théorème de Pythagore", "Losange"],
        },
        {
          id: "4",
          label: "4.",
          prompt: r`Pour aller plus loin. Pour un quadrilatère $ABCD$ quelconque, à quelle condition le quadrilatère $IJKL$ est-il un losange ?`,
          options: [
            r`Lorsque les diagonales $(AC)$ et $(BD)$ sont perpendiculaires.`,
            r`Lorsque $ABCD$ est un parallélogramme.`,
            r`Lorsque les diagonales $[AC]$ et $[BD]$ ont la même longueur.`,
            r`Lorsque les diagonales $[AC]$ et $[BD]$ ont le même milieu.`,
          ],
          answer: { type: "qcm", correct: [2] },
          points: 1,
          solution: r`On a vu que $\overrightarrow{IJ}=\dfrac{1}{2}\overrightarrow{AC}$. De même,
$$\overrightarrow{JK}=\overrightarrow{JC}+\overrightarrow{CK}=\dfrac{1}{2}\overrightarrow{BC}+\dfrac{1}{2}\overrightarrow{CD}=\dfrac{1}{2}\overrightarrow{BD},$$
donc $IJ=\dfrac{1}{2}AC$ et $JK=\dfrac{1}{2}BD$. Un parallélogramme est un losange si et seulement si deux côtés consécutifs ont la même longueur, soit ici
$$\dfrac{1}{2}AC=\dfrac{1}{2}BD \iff AC=BD.$$
Le quadrilatère $IJKL$ est donc un losange si et seulement si les diagonales de $ABCD$ ont la même longueur.

Les autres propositions ne conviennent pas : si $(AC)\perp(BD)$, $IJKL$ est un rectangle (et pas nécessairement un losange) ; si $ABCD$ est un parallélogramme (en particulier si $[AC]$ et $[BD]$ ont le même milieu), on n'a pas forcément $AC=BD$. Seule la troisième proposition est correcte.`,
          skills: ["Losange", "Diagonales", "Condition nécessaire et suffisante", "Vecteurs", "Synthèse"],
        },
      ],
    },
  ],
};

export default exam;
