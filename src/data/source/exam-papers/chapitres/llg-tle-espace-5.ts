import type { Exam } from "../../../types";

const r = String.raw;

/**
 * Devoir type LLG / Henry-IV — Géométrie dans l'espace n°5.
 * Tétraèdre régulier, droites non coplanaires, sphère et plan sécant,
 * distance d'un point à une droite. Compléments hors programme strict signalés.
 */
const exam: Exam = {
  id: "llg-tle-espace-5",
  levelId: "terminale",
  chapterId: "tle-espace",
  title: "Devoir type LLG / Henry-IV — Géométrie dans l'espace (Tle spé) n°5",
  kind: "grand",
  durationMin: 150,
  description:
    "Quatre exercices et quinze questions notées séparément, type grands lycées (LLG, Henry-IV) : tétraèdre régulier, droites non coplanaires, sphère définie par une somme de carrés, distance d'un point à une droite et compléments hors programme strict, classiques des grands lycées (déterminant, produit vectoriel). Sujet original, non officiel.",
  questions: [],
  calculator: "none",
  tags: [
    "Type LLG / Henry-IV",
    "Sujet original",
    "Tétraèdre",
    "Droites non coplanaires",
    "Sphère",
    "Déterminant",
    "Produit vectoriel",
    "Hors programme (compléments)",
  ],
  paper: [
    {
      id: "ex1",
      title: "Exercice 1 — Un tétraèdre régulier et son volume",
      statement: r`Dans un repère orthonormé de l'espace, on considère les points
$$A(1\,;\,1\,;\,1),\quad B(2\,;\,2\,;\,1),\quad C(2\,;\,1\,;\,2),\quad D(1\,;\,2\,;\,2).$$
La question 4 est un complément hors programme strict, classique des grands lycées (déterminant), signalé « pour aller plus loin » ; les questions 1 à 3 relèvent du programme de Terminale spécialité.`,
      questions: [
        {
          id: "1",
          label: "1.",
          prompt: r`Calculer $AB^2$, puis expliquer pourquoi le tétraèdre $ABCD$ est régulier.`,
          answer: { type: "numeric", value: 2, tolerance: 0 },
          points: 0.75,
          solution: r`Calculons les coordonnées des vecteurs joignant les sommets :
$$\overrightarrow{AB}=(1\,;\,1\,;\,0),\qquad \overrightarrow{AC}=(1\,;\,0\,;\,1),\qquad \overrightarrow{AD}=(0\,;\,1\,;\,1),$$
$$\overrightarrow{BC}=(0\,;\,-1\,;\,1),\qquad \overrightarrow{BD}=(-1\,;\,0\,;\,1),\qquad \overrightarrow{CD}=(-1\,;\,1\,;\,0).$$
Leurs normes au carré valent toutes
$$AB^2=AC^2=AD^2=BC^2=BD^2=CD^2=1^2+1^2+0^2=2.$$
Les six arêtes du tétraèdre ont donc la même longueur $\sqrt2$ : le tétraèdre $ABCD$ est régulier.

La valeur demandée est donc
$$AB^2=2.$$`,
          skills: ["Distance", "Norme", "Tétraèdre régulier"],
        },
        {
          id: "2",
          label: "2.",
          prompt: r`Parmi les équations proposées, laquelle est une équation cartésienne du plan $(ABC)$ ?`,
          options: [
            r`$x-y-z+1=0$`,
            r`$x+y+z-3=0$`,
            r`$x-y+z-1=0$`,
            r`$x+y-z-1=0$`,
          ],
          answer: { type: "qcm", correct: [0] },
          points: 1.25,
          solution: r`Cherchons un vecteur normal au plan $(ABC)$. On a
$$\overrightarrow{AB}=(1\,;\,1\,;\,0),\qquad \overrightarrow{AC}=(1\,;\,0\,;\,1).$$
Ces vecteurs ne sont pas colinéaires. Un vecteur $n(a\,;\,b\,;\,c)$ est normal à $(ABC)$ si et seulement si
$$\begin{cases}a+b=0 \\ a+c=0\end{cases}.$$
On en déduit $b=-a$ et $c=-a$. En choisissant $a=1$, on obtient $n(1\,;\,-1\,;\,-1)$.

Le plan passe par $A(1\,;\,1\,;\,1)$, donc son équation est
$$1(x-1)-1(y-1)-1(z-1)=0,$$
soit
$$x-1-y+1-z+1=0,$$
c'est-à-dire
$$x-y-z+1=0.$$
La bonne réponse est donc la première proposition (indice 0).

*Vérifications :* en $B$, $2-2-1+1=0$ ; en $C$, $2-1-2+1=0$. Les autres équations proposées ne sont pas proportionnelles à celle-ci et ne conviennent donc pas.`,
          skills: ["Plan", "Vecteur normal", "Équation cartésienne", "Système"],
        },
        {
          id: "3",
          label: "3.",
          prompt: r`Calculer le carré de la distance du point $D$ au plan $(ABC)$.`,
          answer: { type: "numeric", value: 4 / 3 },
          points: 1.5,
          solution: r`D'après la question 2, le plan $(ABC)$ a pour équation $x-y-z+1=0$. Pour un point $M(x_0\,;\,y_0\,;\,z_0)$, sa distance à ce plan est
$$d(M,(ABC))=\frac{|x_0-y_0-z_0+1|}{\sqrt{1^2+(-1)^2+(-1)^2}}.$$
Le dénominateur est $\sqrt3$. Pour $D(1\,;\,2\,;\,2)$, le numérateur vaut
$$|1-2-2+1|=|-2|=2.$$
Ainsi,
$$d(D,(ABC))=\frac{2}{\sqrt3},$$
et son carré est
$$d(D,(ABC))^2=\frac{4}{3}.$$
On peut vérifier que le pied de la hauteur issue de $D$ est le centre du triangle équilatéral $ABC$ : ce point est le point de concours des médianes, et la hauteur du tétraèdre régulier de côté $\sqrt2$ vaut bien $\sqrt{\frac23}\times\sqrt2=\frac{2}{\sqrt3}$.

La valeur demandée est donc
$$\frac{4}{3}.$$`,
          skills: ["Distance point-plan", "Vecteur normal", "Tétraèdre régulier"],
        },
        {
          id: "4",
          label: "4. (Pour aller plus loin — hors programme strict)",
          prompt: r`Pour aller plus loin (hors programme strict) : calculer le déterminant $\det\left(\overrightarrow{AB},\overrightarrow{AC},\overrightarrow{AD}\right)$, puis retrouver le volume du tétraèdre $ABCD$. On donnera la valeur du déterminant.`,
          answer: { type: "numeric", value: -2, tolerance: 0 },
          points: 1.5,
          solution: r`Le déterminant de trois vecteurs de l'espace se calcule à l'aide du produit vectoriel :
$$\det(u,v,w)=u\cdot(v\wedge w).$$
Ici
$$\overrightarrow{AB}=(1\,;\,1\,;\,0),\quad \overrightarrow{AC}=(1\,;\,0\,;\,1),\quad \overrightarrow{AD}=(0\,;\,1\,;\,1).$$
Calculons d'abord $\overrightarrow{AC}\wedge\overrightarrow{AD}$ :
$$\overrightarrow{AC}\wedge\overrightarrow{AD}
=\begin{pmatrix}0\times1-1\times1\\ 1\times0-1\times1\\ 1\times1-0\times0\end{pmatrix}
=\begin{pmatrix}-1\\ -1\\ 1\end{pmatrix}.$$
Puis
$$\det\left(\overrightarrow{AB},\overrightarrow{AC},\overrightarrow{AD}\right)
=(1\,;\,1\,;\,0)\cdot(-1\,;\,-1\,;\,1)=-1-1+0=-2.$$
Le volume du tétraèdre $ABCD$ est le sixième de la valeur absolue de ce déterminant :
$$\mathcal{V}_{ABCD}=\frac16\left|\det\left(\overrightarrow{AB},\overrightarrow{AC},\overrightarrow{AD}\right)\right|=\frac{|-2|}{6}=\frac13.$$
On retrouve bien le volume du tétraèdre régulier de côté $\sqrt2$. En effet, l'aire du triangle équilatéral $ABC$ vaut $\frac{\sqrt3}{4}\times(\sqrt2)^2=\frac{\sqrt3}{2}$, et avec la hauteur $h=\frac{2}{\sqrt3}$ de la question 3 :
$$\mathcal{V}_{ABCD}=\frac13\times\frac{\sqrt3}{2}\times\frac{2}{\sqrt3}=\frac13.$$

La valeur demandée du déterminant est
$$-2.$$`,
          skills: ["Déterminant", "Produit vectoriel", "Volume", "Hors programme"],
        },
      ],
    },
    {
      id: "ex2",
      title: "Exercice 2 — Deux droites non coplanaires",
      statement: r`Dans un repère orthonormé de l'espace, on considère les droites $\mathcal{D}_1$ et $\mathcal{D}_2$ de représentations paramétriques
$$\mathcal{D}_1:\begin{cases}x=1+t\\ y=2t\\ z=2-t\end{cases},\ t\in\mathbb{R},
\qquad
\mathcal{D}_2:\begin{cases}x=2-s\\ y=1+s\\ z=2s\end{cases},\ s\in\mathbb{R}.$$
On note $u(1\,;\,2\,;\,-1)$ et $v(-1\,;\,1\,;\,2)$ leurs vecteurs directeurs respectifs, et $A(1\,;\,0\,;\,2)$ un point de $\mathcal{D}_1$.

Les questions 6 et 7 utilisent le produit vectoriel et la distance entre deux droites non coplanaires : ce sont des compléments hors programme strict, classiques des grands lycées, signalés « pour aller plus loin ».`,
      questions: [
        {
          id: "5",
          label: "5.",
          prompt: r`Quelle est la position relative des droites $\mathcal{D}_1$ et $\mathcal{D}_2$ ?`,
          options: [
            r`Elles sont sécantes.`,
            r`Elles sont strictement parallèles.`,
            r`Elles sont non coplanaires.`,
            r`Elles sont confondues.`,
          ],
          answer: { type: "qcm", correct: [2] },
          points: 1.25,
          solution: r`Les vecteurs directeurs sont $u(1\,;\,2\,;\,-1)$ et $v(-1\,;\,1\,;\,2)$. Ils ne sont pas colinéaires : en effet, le rapport des premières coordonnées vaut $-1$, mais alors la deuxième coordonnée de $-u$ vaudrait $-2$ et non $1$. Les droites ne sont donc ni parallèles ni confondues.

Cherchons un éventuel point d'intersection en résolvant le système
$$\begin{cases}1+t=2-s \\ 2t=1+s \\ 2-t=2s\end{cases}.$$
La première équation donne $s=1-t$. En reportant dans la deuxième :
$$2t=1+(1-t)=2-t,$$
donc $3t=2$ et $t=\frac23$, d'où $s=\frac13$. Reportons dans la troisième équation :
$$2-t=2-\frac23=\frac43,\qquad 2s=\frac23.$$
Comme $\frac43\neq\frac23$, le système n'a pas de solution : les droites n'ont aucun point commun.

Deux droites non parallèles et sans point commun ne sont pas coplanaires : elles sont non coplanaires (on dit aussi qu'elles sont gauches). La bonne réponse est donc la troisième proposition (indice 2).`,
          skills: ["Positions relatives de deux droites", "Système", "Colinéarité", "Non-coplanarité"],
        },
        {
          id: "6",
          label: "6. (Complément hors programme strict)",
          prompt: r`Complément hors programme strict : calculer le produit vectoriel $u\wedge v$, puis donner le carré de sa norme $\|u\wedge v\|^2$.`,
          answer: { type: "numeric", value: 35, tolerance: 0 },
          points: 1.25,
          solution: r`Pour $u(1\,;\,2\,;\,-1)$ et $v(-1\,;\,1\,;\,2)$, le produit vectoriel est
$$u\wedge v=
\begin{pmatrix}
u_2v_3-u_3v_2\\
u_3v_1-u_1v_3\\
u_1v_2-u_2v_1
\end{pmatrix}
=
\begin{pmatrix}
2\times2-(-1)\times1\\
(-1)\times(-1)-1\times2\\
1\times1-2\times(-1)
\end{pmatrix}
=
\begin{pmatrix}5\\ -1\\ 3\end{pmatrix}.$$
Ainsi $u\wedge v=(5\,;\,-1\,;\,3)$. Sa norme au carré vaut
$$\|u\wedge v\|^2=5^2+(-1)^2+3^2=25+1+9=35.$$
On peut vérifier que $u\wedge v$ est orthogonal à $u$ et à $v$ :
$$(5\,;\,-1\,;\,3)\cdot u=5-2-3=0,\qquad (5\,;\,-1\,;\,3)\cdot v=-5-1+6=0.$$

La valeur demandée est donc
$$35.$$`,
          skills: ["Produit vectoriel", "Norme", "Orthogonalité", "Hors programme"],
        },
        {
          id: "7",
          label: "7. (Pour aller plus loin — hors programme strict)",
          prompt: r`Pour aller plus loin (hors programme strict) : montrer que la distance entre les droites $\mathcal{D}_1$ et $\mathcal{D}_2$ vaut
$$d(\mathcal{D}_1,\mathcal{D}_2)=\frac{|\overrightarrow{AB}\cdot(u\wedge v)|}{\|u\wedge v\|},$$
puis donner le carré de cette distance.`,
          answer: { type: "numeric", value: 4 / 35 },
          points: 1.75,
          solution: r`Les droites $\mathcal{D}_1$ et $\mathcal{D}_2$ sont non coplanaires (question 5), et $A(1\,;\,0\,;\,2)\in\mathcal{D}_1$, $B(2\,;\,1\,;\,0)\in\mathcal{D}_2$. On a
$$\overrightarrow{AB}=(2-1\,;\,1-0\,;\,0-2)=(1\,;\,1\,;\,-2).$$
Le vecteur $n=u\wedge v=(5\,;\,-1\,;\,3)$ est orthogonal aux deux droites. La distance entre les deux droites est la valeur absolue du produit scalaire de $\overrightarrow{AB}$ avec le vecteur unitaire normal aux deux droites :
$$d(\mathcal{D}_1,\mathcal{D}_2)=\left|\overrightarrow{AB}\cdot\frac{u\wedge v}{\|u\wedge v\|}\right|
=\frac{|\overrightarrow{AB}\cdot(u\wedge v)|}{\|u\wedge v\|}.$$
Calculons le produit scalaire :
$$\overrightarrow{AB}\cdot(u\wedge v)=(1\,;\,1\,;\,-2)\cdot(5\,;\,-1\,;\,3)=5-1-6=-2.$$
D'après la question 6, $\|u\wedge v\|^2=35$, donc $\|u\wedge v\|=\sqrt{35}$. Ainsi
$$d(\mathcal{D}_1,\mathcal{D}_2)=\frac{|-2|}{\sqrt{35}}=\frac{2}{\sqrt{35}}.$$
Le carré de cette distance vaut donc
$$\left(\frac{2}{\sqrt{35}}\right)^2=\frac{4}{35}.$$
On peut aussi retrouver ce résultat comme la hauteur d'un parallélépipède construit sur $u$, $v$ et $\overrightarrow{AB}$ : le volume vaut $|\overrightarrow{AB}\cdot(u\wedge v)|=2$ et l'aire de la base engendrée par $u$ et $v$ vaut $\|u\wedge v\|=\sqrt{35}$.

La valeur demandée est donc
$$\frac{4}{35}.$$`,
          skills: ["Distance entre deux droites", "Produit vectoriel", "Produit scalaire", "Hors programme"],
        },
        {
          id: "8",
          label: "8.",
          prompt: r`Parmi les affirmations suivantes concernant les droites $\mathcal{D}_1$, $\mathcal{D}_2$ et leurs vecteurs directeurs, lesquelles sont vraies ?`,
          options: [
            r`Les droites $\mathcal{D}_1$ et $\mathcal{D}_2$ sont orthogonales.`,
            r`Les vecteurs $u$ et $v$ sont orthogonaux.`,
            r`La distance entre $\mathcal{D}_1$ et $\mathcal{D}_2$ est égale à $\frac{2}{\sqrt{35}}$.`,
            r`Le plan d'équation $5x-y+3z-11=0$ contient $\mathcal{D}_1$ et est parallèle à $\mathcal{D}_2$.`,
          ],
          answer: { type: "multi", correct: [2, 3] },
          points: 0.75,
          solution: r`**Proposition 1 (indice 0).** Deux droites sont orthogonales lorsque leurs vecteurs directeurs sont orthogonaux. Or
$$u\cdot v=1\times(-1)+2\times1+(-1)\times2=-1+2-2=-1\neq 0.$$
Les droites ne sont donc pas orthogonales. La proposition est fausse.

**Proposition 2 (indice 1).** On vient de calculer $u\cdot v=-1\neq 0$, donc $u$ et $v$ ne sont pas orthogonaux. La proposition est fausse.

**Proposition 3 (indice 2).** C'est le résultat de la question 7 : $d(\mathcal{D}_1,\mathcal{D}_2)=\frac{2}{\sqrt{35}}$. La proposition est vraie.

**Proposition 4 (indice 3).** Notons $\Pi$ le plan d'équation $5x-y+3z-11=0$, de vecteur normal $n(5\,;\,-1\,;\,3)$.
- Le point $A(1\,;\,0\,;\,2)$ de $\mathcal{D}_1$ vérifie $5\times1-0+3\times2-11=5+6-11=0$, donc $A\in\Pi$.
- $u\cdot n=1\times5+2\times(-1)+(-1)\times3=5-2-3=0$, donc la droite $\mathcal{D}_1$ est parallèle à $\Pi$ ; comme elle possède un point dans $\Pi$, elle est contenue dans $\Pi$.
- $v\cdot n=(-1)\times5+1\times(-1)+2\times3=-5-1+6=0$, donc $\mathcal{D}_2$ est parallèle à $\Pi$.

La proposition est vraie. Les propositions vraies sont donc les propositions 3 et 4 (indices 2 et 3).`,
          skills: ["Orthogonalité", "Distance", "Plan", "Parallélisme", "Synthèse"],
        },
      ],
    },
    {
      id: "ex3",
      title: "Exercice 3 — Une sphère définie par une somme de carrés",
      statement: r`Dans un repère orthonormé de l'espace, on considère les points
$$A(2\,;\,0\,;\,0),\qquad B(0\,;\,2\,;\,0).$$
On note $\Gamma$ l'ensemble des points $M(x\,;\,y\,;\,z)$ tels que
$$MA^2+MB^2=12,$$
et $\mathcal{P}$ le plan d'équation
$$x+2y+2z-6=0.$$`,
      questions: [
        {
          id: "9",
          label: "9.",
          prompt: r`Montrer que $\Gamma$ est une sphère, préciser son centre $I$, puis donner son rayon.`,
          answer: { type: "numeric", value: 2, tolerance: 0 },
          points: 1,
          solution: r`Pour tout point $M(x\,;\,y\,;\,z)$, on a
$$MA^2=(x-2)^2+y^2+z^2,\qquad MB^2=x^2+(y-2)^2+z^2.$$
La condition $MA^2+MB^2=12$ devient donc
$$(x-2)^2+y^2+z^2+x^2+(y-2)^2+z^2=12.$$
Développons :
$$x^2-4x+4+y^2+z^2+x^2+y^2-4y+4+z^2=12,$$
soit
$$2x^2+2y^2+2z^2-4x-4y+8=12.$$
En divisant par $2$ :
$$x^2+y^2+z^2-2x-2y+4=6,$$
c'est-à-dire
$$x^2+y^2+z^2-2x-2y-2=0.$$
Faisons apparaître les formes canoniques :
$$x^2-2x=(x-1)^2-1,\qquad y^2-2y=(y-1)^2-1.$$
L'équation devient
$$(x-1)^2-1+(y-1)^2-1+z^2-2=0,$$
soit
$$(x-1)^2+(y-1)^2+z^2=4.$$
On reconnaît l'équation de la sphère $\Gamma$ de centre $I(1\,;\,1\,;\,0)$ et de rayon $2$.

Le rayon demandé est donc
$$2.$$`,
          skills: ["Sphère", "Forme canonique", "Lieu géométrique", "Distance"],
        },
        {
          id: "10",
          label: "10.",
          prompt: r`Calculer la distance du centre $I$ de la sphère $\Gamma$ au plan $\mathcal{P}$.`,
          answer: { type: "numeric", value: 1, tolerance: 0 },
          points: 1.25,
          solution: r`Le centre de la sphère est $I(1\,;\,1\,;\,0)$ et le plan $\mathcal{P}$ a pour équation $x+2y+2z-6=0$. La distance de $I$ à $\mathcal{P}$ est donc
$$d(I,\mathcal{P})=\frac{|1\times1+2\times1+2\times0-6|}{\sqrt{1^2+2^2+2^2}}.$$
Le numérateur vaut
$$|1+2-6|=|-3|=3,$$
et le dénominateur vaut
$$\sqrt{1+4+4}=\sqrt9=3.$$
Ainsi,
$$d(I,\mathcal{P})=\frac33=1.$$
Comme cette distance $1$ est strictement inférieure au rayon $2$ de la sphère, le plan $\mathcal{P}$ coupe la sphère $\Gamma$ suivant un cercle.

La distance demandée est donc
$$1.$$`,
          skills: ["Distance point-plan", "Vecteur normal", "Sphère"],
        },
        {
          id: "11",
          label: "11.",
          prompt: r`Le plan $\mathcal{P}$ coupe la sphère $\Gamma$ suivant un cercle. Calculer le carré du rayon de ce cercle.`,
          answer: { type: "numeric", value: 3, tolerance: 0 },
          points: 1.5,
          solution: r`Soit $H$ le centre du cercle d'intersection de $\Gamma$ et de $\mathcal{P}$, et $M$ un point de ce cercle. Le triangle $IHM$ est rectangle en $H$ : en effet, $H$ est le projeté orthogonal de $I$ sur $\mathcal{P}$ et $(HM)\subset\mathcal{P}$.

On a donc, par le théorème de Pythagore,
$$IM^2=IH^2+HM^2.$$
Ici $IM$ est le rayon de la sphère, donc $IM=2$ ; $IH$ est la distance de $I$ à $\mathcal{P}$, donc $IH=1$ d'après la question 10 ; et $HM$ est le rayon $r$ du cercle d'intersection. Ainsi
$$2^2=1^2+r^2,$$
soit
$$r^2=4-1=3.$$
Le rayon du cercle vaut donc $r=\sqrt3$.

Le carré du rayon demandé est donc
$$3.$$`,
          skills: ["Sphère", "Section par un plan", "Pythagore", "Distance point-plan"],
        },
        {
          id: "12",
          label: "12.",
          prompt: r`Parmi les affirmations suivantes concernant la sphère $\Gamma$, les points $A$, $B$ et le plan $\mathcal{P}$, lesquelles sont vraies ?`,
          options: [
            r`La sphère $\Gamma$ a pour centre $I(1\,;\,1\,;\,0)$ et pour rayon $2$.`,
            r`Les points $A$ et $B$ appartiennent à la sphère $\Gamma$.`,
            r`Le plan $\mathcal{P}$ passe par le point $A$.`,
            r`Le plan $\mathcal{P}$ coupe $\Gamma$ suivant un cercle de rayon $\sqrt3$.`,
            r`Le point $H\left(\frac43\,;\,\frac53\,;\,\frac23\right)$ est le centre du cercle d'intersection de $\Gamma$ et de $\mathcal{P}$.`,
          ],
          answer: { type: "multi", correct: [0, 3, 4] },
          points: 1.25,
          solution: r`**Proposition 1 (indice 0).** C'est le résultat de la question 9 : $\Gamma$ a pour centre $I(1\,;\,1\,;\,0)$ et pour rayon $2$. La proposition est vraie.

**Proposition 2 (indice 1).** Calculons $IA^2$ et $IB^2$ :
$$IA^2=(2-1)^2+(0-1)^2+(0-0)^2=1+1=2\neq 4,$$
$$IB^2=(0-1)^2+(2-1)^2+(0-0)^2=1+1=2\neq 4.$$
Les points $A$ et $B$ sont à l'intérieur de la sphère, et non sur la sphère. On peut aussi vérifier directement : $MA^2+MB^2=0+AB^2=8\neq 12$ pour $M=A$. La proposition est fausse.

**Proposition 3 (indice 2).** En $A(2\,;\,0\,;\,0)$, le premier membre de l'équation de $\mathcal{P}$ vaut
$$2+2\times0+2\times0-6=-4\neq 0.$$
Le point $A$ n'appartient pas à $\mathcal{P}$. La proposition est fausse.

**Proposition 4 (indice 3).** D'après les questions 10 et 11, le plan coupe la sphère suivant un cercle de rayon $r=\sqrt3$. La proposition est vraie.

**Proposition 5 (indice 4).** Le centre $H$ du cercle est le projeté orthogonal de $I$ sur $\mathcal{P}$. Le vecteur normal à $\mathcal{P}$ est $n(1\,;\,2\,;\,2)$ et $I$ vérifie
$$1\times1+2\times1+2\times0-6=-3.$$
Ainsi,
$$H=I-\frac{-3}{1^2+2^2+2^2}\,n=I+\frac13(1\,;\,2\,;\,2)
=\left(1+\frac13\,;\,1+\frac23\,;\,0+\frac23\right)
=\left(\frac43\,;\,\frac53\,;\,\frac23\right).$$
Vérifions que $H\in\mathcal{P}$ :
$$\frac43+2\times\frac53+2\times\frac23-6=\frac43+\frac{10}{3}+\frac43-6=\frac{18}{3}-6=0.$$
La proposition est vraie.

Les propositions vraies sont donc les propositions 1, 4 et 5 (indices 0, 3 et 4).`,
          skills: ["Sphère", "Appartenance", "Section par un plan", "Projeté orthogonal", "Synthèse"],
        },
      ],
    },
    {
      id: "ex4",
      title: "Exercice 4 — Distance d'un point à une droite et sphère associée",
      statement: r`Dans un repère orthonormé de l'espace, on considère le point $A(0\,;\,0\,;\,1)$ et la droite $d$ définie par
$$\begin{cases}x=1+2t\\ y=-1+t\\ z=2-t\end{cases},\qquad t\in\mathbb{R}.$$
Pour tout réel $t$, on note $M_t$ le point de $d$ de paramètre $t$. La question 15 est signalée « pour aller plus loin » : elle est notée comme les autres questions, sans aucun point bonus.`,
      questions: [
        {
          id: "13",
          label: "13.",
          prompt: r`Exprimer $AM_t^2$ en fonction de $t$ pour tout réel $t$.`,
          answer: { type: "expression", expected: "6*t^2+3", variable: "t" },
          points: 1.5,
          solution: r`Le point $A$ a pour coordonnées $(0\,;\,0\,;\,1)$ et le point $M_t$ a pour coordonnées $(1+2t\,;\,-1+t\,;\,2-t)$. Le vecteur $\overrightarrow{AM_t}$ vaut donc
$$\overrightarrow{AM_t}=(1+2t-0\,;\,-1+t-0\,;\,2-t-1)=(1+2t\,;\,-1+t\,;\,1-t).$$
Ainsi,
$$AM_t^2=(1+2t)^2+(-1+t)^2+(1-t)^2.$$
Développons chaque terme :
$$(1+2t)^2=1+4t+4t^2,$$
$$(-1+t)^2=1-2t+t^2,$$
$$(1-t)^2=1-2t+t^2.$$
En additionnant :
$$AM_t^2=(1+1+1)+(4t-2t-2t)+(4t^2+t^2+t^2)=3+6t^2.$$
On pouvait aussi remarquer que le point $M_0(1\,;\,-1\,;\,2)$ vérifie $\overrightarrow{AM_0}=(1\,;\,-1\,;\,1)$ et $\overrightarrow{AM_0}\cdot u=2-1-1=0$, où $u(2\,;\,1\,;\,-1)$ est un vecteur directeur de $d$ : le triangle $AM_0M_t$ est donc rectangle en $M_0$ et $AM_t^2=AM_0^2+M_0M_t^2=3+6t^2$.

L'expression demandée est donc
$$AM_t^2=6t^2+3.$$`,
          skills: ["Distance", "Vecteurs", "Expression en fonction de t", "Développement"],
        },
        {
          id: "14",
          label: "14.",
          prompt: r`En déduire le carré de la distance du point $A$ à la droite $d$.`,
          answer: { type: "numeric", value: 3, tolerance: 0 },
          points: 1.75,
          solution: r`La distance de $A$ à la droite $d$ est le minimum de la longueur $AM_t$ lorsque $t$ parcourt $\mathbb{R}$. Comme la fonction carré est croissante sur $[0\,;\,+\infty[$ et que $AM_t^2\geq 0$, il suffit de minimiser $AM_t^2$.

D'après la question 13,
$$AM_t^2=6t^2+3.$$
Or $t^2\geq 0$ pour tout réel $t$, donc $6t^2+3\geq 3$, avec égalité si et seulement si $t=0$. Le minimum de $AM_t^2$ est donc $3$, atteint pour $t=0$.

Le point de $d$ le plus proche de $A$ est ainsi
$$M_0(1\,;\,-1\,;\,2).$$
On vérifie que $\overrightarrow{AM_0}=(1\,;\,-1\,;\,1)$ est orthogonal au vecteur directeur $u(2\,;\,1\,;\,-1)$ de $d$ :
$$\overrightarrow{AM_0}\cdot u=1\times2+(-1)\times1+1\times(-1)=2-1-1=0.$$
Ainsi $M_0$ est bien le projeté orthogonal de $A$ sur $d$, et la distance de $A$ à $d$ vaut $AM_0=\sqrt3$.

Le carré de la distance demandé est donc
$$3.$$`,
          skills: ["Distance point-droite", "Projeté orthogonal", "Minimum", "Produit scalaire"],
        },
        {
          id: "15",
          label: "15. (Pour aller plus loin)",
          prompt: r`Pour aller plus loin (aucun point bonus). On considère la sphère $\Gamma$ de centre $A(0\,;\,0\,;\,1)$ et de rayon $\sqrt3$. Parmi les affirmations suivantes concernant $\Gamma$ et la droite $d$, lesquelles sont vraies ?`,
          options: [
            r`La droite $d$ est tangente à $\Gamma$ au point $M_0(1\,;\,-1\,;\,2)$.`,
            r`La droite $d$ est contenue dans le plan tangent à $\Gamma$ en $M_0$.`,
            r`Le plan d'équation $x-y+z-4=0$ est le plan tangent à $\Gamma$ en $M_0$.`,
            r`Le plan d'équation $2x+y-z+1=0$ est le plan tangent à $\Gamma$ en $M_0$.`,
            r`Tout point de $d$ distinct de $M_0$ est à l'extérieur de la sphère $\Gamma$.`,
          ],
          answer: { type: "multi", correct: [0, 1, 2, 4] },
          points: 1.75,
          solution: r`Rappelons que $\Gamma$ a pour centre $A$ et pour rayon $\sqrt3$, et que $d$ a pour vecteur directeur $u(2\,;\,1\,;\,-1)$.

**Proposition 1 (indice 0).** Le point $M_0(1\,;\,-1\,;\,2)$ appartient à $\Gamma$ car
$$AM_0^2=(1-0)^2+(-1-0)^2+(2-1)^2=1+1+1=3.$$
De plus, d'après la question 14, $\overrightarrow{AM_0}=(1\,;\,-1\,;\,1)$ est orthogonal à $u$ : la droite $d$, qui passe par $M_0$ et est perpendiculaire au rayon $[AM_0]$, est bien la tangente à $\Gamma$ en $M_0$. La proposition est vraie.

**Proposition 2 (indice 1).** Le plan tangent à $\Gamma$ en $M_0$ est le plan passant par $M_0$ et de vecteur normal $\overrightarrow{AM_0}$. Comme $u$ est orthogonal à $\overrightarrow{AM_0}$, la droite $d$ est parallèle à ce plan tangent ; comme elle possède le point $M_0$ dans ce plan, elle est contenue dedans. La proposition est vraie.

**Proposition 3 (indice 2).** Le plan $x-y+z-4=0$ a pour vecteur normal $n_1(1\,;\,-1\,;\,1)=\overrightarrow{AM_0}$. Il est donc perpendiculaire au rayon $[AM_0]$ ; de plus, $M_0$ vérifie $1-(-1)+2-4=1+1+2-4=0$, donc il passe par $M_0$. C'est bien le plan tangent à $\Gamma$ en $M_0$. La proposition est vraie.

**Proposition 4 (indice 3).** Le plan $2x+y-z+1=0$ a pour vecteur normal $n_2(2\,;\,1\,;\,-1)=u$. Il est certes perpendiculaire à la droite $d$, mais son vecteur normal n'est pas colinéaire à $\overrightarrow{AM_0}$ : ce n'est pas le plan tangent à la sphère en $M_0$. La proposition est fausse.

**Proposition 5 (indice 4).** Pour tout réel $t$, d'après la question 13,
$$AM_t^2=6t^2+3.$$
Si $t\neq 0$, alors $6t^2>0$ et $AM_t^2>3$, donc $AM_t>\sqrt3$ : le point $M_t$ est strictement à l'extérieur de la sphère $\Gamma$. La proposition est vraie.

Les propositions vraies sont donc les propositions 1, 2, 3 et 5 (indices 0, 1, 2 et 4).`,
          skills: ["Sphère", "Tangente", "Plan tangent", "Distance", "Synthèse", "Pour aller plus loin"],
        },
      ],
    },
  ],
};

export default exam;
