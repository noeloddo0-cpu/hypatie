import type { Exam } from "../../types";

const r = String.raw;

/**
 * Devoir type LLG / Henry-IV — Première spé n°2.
 * Quatre exercices : trigonométrie et équation cos(3x) = cos x, produit scalaire
 * et cercle, probabilités conditionnelles, loi binomiale et écart-type.
 */
export const grand1re2: Exam = {
  id: "grand-1re-2",
  levelId: "premiere",
  title: "Devoir type LLG / Henry-IV — Première spé n°2",
  kind: "grand",
  durationMin: 120,
  description:
    "Quatre exercices et seize questions notées séparément, type grands lycées (LLG, Henry-IV) : trigonométrie et équation cos(3x) = cos x, produit scalaire et cercle, probabilités conditionnelles, loi binomiale. Sujet original, non officiel.",
  questions: [],
  calculator: "none",
  tags: [
    "Type LLG / Henry-IV",
    "Sujet original",
    "Trigonométrie",
    "Produit scalaire",
    "Probabilités conditionnelles",
    "Loi binomiale",
  ],
  paper: [
    // -----------------------------------------------------------------------
    // Exercice 1 — Trigonométrie
    // -----------------------------------------------------------------------
    {
      id: "ex1",
      title: "Exercice 1 — Autour de cos(3x)",
      statement: r`On se place dans le plan muni d'un repère orthonormé et l'on considère le cercle trigonométrique $\mathcal{C}$. Pour tout réel $\theta$, on note $M(\theta)$ le point de $\mathcal{C}$ associé à $\theta$. L'objectif de l'exercice est d'étudier l'équation
$$(E) : \cos(3x)=\cos x$$
dans plusieurs intervalles, après avoir établi une expression de $\cos(3\theta)$ comme polynôme en $\cos\theta$.`,
      questions: [
        {
          id: "1",
          label: "1.",
          prompt: r`Calculer la valeur exacte du produit $\cos\left(\dfrac{\pi}{12}\right)\cos\left(\dfrac{5\pi}{12}\right)$.`,
          answer: { type: "numeric", value: 0.25 },
          points: 1,
          solution: r`On relie les deux angles par la relation $\dfrac{5\pi}{12}=\dfrac{\pi}{2}-\dfrac{\pi}{12}$. Ainsi,
$$\cos\left(\frac{5\pi}{12}\right)=\sin\left(\frac{\pi}{12}\right).$$
Le produit devient
$$\cos\left(\frac{\pi}{12}\right)\cos\left(\frac{5\pi}{12}\right)=\cos\left(\frac{\pi}{12}\right)\sin\left(\frac{\pi}{12}\right).$$
Or, pour tout réel $a$, la formule de duplication donne $\sin(2a)=2\sin a\cos a$, donc $\sin a\cos a=\dfrac12\sin(2a)$. Avec $a=\dfrac{\pi}{12}$ :
$$\cos\left(\frac{\pi}{12}\right)\cos\left(\frac{5\pi}{12}\right)=\frac12\sin\left(\frac{\pi}{6}\right)=\frac12\times\frac12=\frac14.$$
La valeur exacte cherchée est donc $\dfrac14$ (soit $0{,}25$). On pouvait aussi calculer séparément $\cos\dfrac{\pi}{12}=\dfrac{\sqrt6+\sqrt2}{4}$ et $\cos\dfrac{5\pi}{12}=\dfrac{\sqrt6-\sqrt2}{4}$, puis utiliser l'identité $(a+b)(a-b)=a^2-b^2$.`,
          skills: ["Trigonométrie", "Angles associés", "Formules de duplication"],
        },
        {
          id: "2",
          label: "2.",
          prompt: r`Montrer qu'il existe un polynôme $P$ tel que, pour tout réel $\theta$, $\cos(3\theta)=P(\cos\theta)$. Donner l'expression développée et réduite de $P(x)$ en fonction de $x$.`,
          answer: { type: "expression", expected: "4x^3-3x" },
          points: 1.5,
          solution: r`Pour tous réels $a$ et $b$, la formule d'addition du cosinus donne
$$\cos(a+b)=\cos a\cos b-\sin a\sin b.$$
En prenant $a=2\theta$ et $b=\theta$, on obtient
$$\cos(3\theta)=\cos(2\theta)\cos\theta-\sin(2\theta)\sin\theta.$$
On utilise alors les formules de duplication $\cos(2\theta)=2\cos^2\theta-1$ et $\sin(2\theta)=2\sin\theta\cos\theta$ :
$$\cos(3\theta)=(2\cos^2\theta-1)\cos\theta-2\sin^2\theta\cos\theta.$$
Comme $\sin^2\theta=1-\cos^2\theta$, il vient
$$\cos(3\theta)=(2\cos^2\theta-1)\cos\theta-2(1-\cos^2\theta)\cos\theta=4\cos^3\theta-3\cos\theta.$$
Ainsi, pour tout réel $\theta$, $\cos(3\theta)=P(\cos\theta)$ où $P$ est le polynôme défini par $P(x)=4x^3-3x$. L'expression développée et réduite demandée est donc
$$P(x)=4x^3-3x.$$`,
          skills: ["Trigonométrie", "Formules d'addition", "Polynôme"],
        },
        {
          id: "3",
          label: "3.",
          prompt: r`En déduire les solutions de l'équation $(E): \cos(3x)=\cos x$ dans l'intervalle $[0\,;\,2\pi[$.`,
          options: [
            r`$\left\{0\,;\,\dfrac{\pi}{2}\,;\,\pi\,;\,\dfrac{3\pi}{2}\right\}$`,
            r`$\left\{0\,;\,\pi\right\}$`,
            r`$\left\{\dfrac{\pi}{2}\,;\,\dfrac{3\pi}{2}\right\}$`,
            r`$\left\{\dfrac{\pi}{6}\,;\,\dfrac{5\pi}{6}\,;\,\dfrac{7\pi}{6}\,;\,\dfrac{11\pi}{6}\right\}$`,
          ],
          answer: { type: "qcm", correct: [0] },
          points: 1.25,
          solution: r`D'après la question précédente, l'équation $\cos(3x)=\cos x$ s'écrit $P(\cos x)=\cos x$, avec $P(t)=4t^3-3t$. En posant $c=\cos x$, on obtient :
$$4c^3-3c=c \iff 4c^3-4c=0 \iff 4c(c^2-1)=0 \iff 4c(c-1)(c+1)=0.$$
Ainsi $\cos x\in\{-1\,;\,0\,;\,1\}$. Dans l'intervalle $[0\,;\,2\pi[$, on résout chaque cas :
- $\cos x=1 \iff x=0$ ;
- $\cos x=0 \iff x=\dfrac{\pi}{2}$ ou $x=\dfrac{3\pi}{2}$ ;
- $\cos x=-1 \iff x=\pi$.

L'ensemble des solutions de $(E)$ dans $[0\,;\,2\pi[$ est donc
$$S=\left\{0\,;\,\frac{\pi}{2}\,;\,\pi\,;\,\frac{3\pi}{2}\right\}.$$
La bonne réponse est la première proposition.`,
          skills: ["Équation trigonométrique", "Cercle trigonométrique", "Factorisation"],
        },
        {
          id: "4",
          label: "4.",
          prompt: r`Montrer que l'équation $(E)$ est invariante lorsqu'on remplace $x$ par $x+2\pi$. En déduire le nombre exact de solutions de $(E)$ dans l'intervalle $[0\,;\,2026\pi[$.`,
          answer: { type: "numeric", value: 4052, tolerance: 0 },
          points: 1.25,
          solution: r`Pour tout réel $x$,
$$\cos\bigl(3(x+2\pi)\bigr)=\cos(3x+6\pi)=\cos(3x)
\qquad\text{et}\qquad
\cos(x+2\pi)=\cos x.$$
Donc $x$ est solution de $(E)$ si et seulement si $x+2\pi$ l'est : l'équation est invariante par translation de $2\pi$.

Plus généralement, pour tout entier $k$, l'application $x\mapsto x+2k\pi$ est une bijection de $[0\,;\,2\pi[$ sur $[2k\pi\,;\,2(k+1)\pi[$ qui conserve l'ensemble des solutions. Chaque intervalle de la forme $[2k\pi\,;\,2(k+1)\pi[$ contient donc exactement $4$ solutions, comme l'intervalle $[0\,;\,2\pi[$.

Or $2026\pi=1013\times 2\pi$. L'intervalle $[0\,;\,2026\pi[$ est la réunion disjointe des $1013$ intervalles $[2k\pi\,;\,2(k+1)\pi[$ pour $k=0,1,\ldots,1012$. Le nombre de solutions cherché vaut donc
$$1013\times 4=4052.$$
Il y a exactement $4052$ solutions de $(E)$ dans $[0\,;\,2026\pi[$.`,
          skills: ["Trigonométrie", "Périodicité", "Comptage"],
        },
      ],
    },

    // -----------------------------------------------------------------------
    // Exercice 2 — Produit scalaire et cercle
    // -----------------------------------------------------------------------
    {
      id: "ex2",
      title: "Exercice 2 — Produit scalaire, cercle et ensemble de points",
      statement: r`Le plan est muni d'un repère orthonormé. On considère les points
$$A(-2\,;\,1),\qquad B(4\,;\,3),\qquad C(2\,;\,5).$$
Pour tout réel $m$, on note $D_m(m\,;\,m-1)$. Enfin, on appelle $\Gamma$ l'ensemble des points $M$ du plan tels que
$$\overrightarrow{MA}\cdot\overrightarrow{MB}=0.$$`,
      questions: [
        {
          id: "1",
          label: "1.",
          prompt: r`Déterminer le réel $m$ tel que les droites $(CD_m)$ et $(AB)$ soient perpendiculaires.`,
          answer: { type: "numeric", value: 3, tolerance: 0 },
          points: 1.25,
          solution: r`Les coordonnées des vecteurs $\overrightarrow{AB}$ et $\overrightarrow{CD_m}$ sont
$$\overrightarrow{AB}=(4-(-2)\,;\,3-1)=(6\,;\,2),$$
$$\overrightarrow{CD_m}=(m-2\,;\,(m-1)-5)=(m-2\,;\,m-6).$$
Les droites $(CD_m)$ et $(AB)$ sont perpendiculaires si et seulement si le produit scalaire $\overrightarrow{CD_m}\cdot\overrightarrow{AB}$ est nul. Or
$$\overrightarrow{CD_m}\cdot\overrightarrow{AB}=6(m-2)+2(m-6)=6m-12+2m-12=8m-24.$$
Ainsi,
$$\overrightarrow{CD_m}\cdot\overrightarrow{AB}=0 \iff 8m-24=0 \iff m=3.$$
Pour $m=3$, on a $D_3(3\,;\,2)$ et $\overrightarrow{CD_3}=(1\,;\,-3)$, donc $\overrightarrow{CD_3}\cdot\overrightarrow{AB}=1\times6+(-3)\times2=0$. Le réel cherché est donc
$$m=3.$$`,
          skills: ["Produit scalaire", "Orthogonalité", "Coordonnées"],
        },
        {
          id: "2",
          label: "2.",
          prompt: r`On admet que $m=3$ et l'on pose $D=D_3(3\,;\,2)$. Parmi les propositions suivantes, lesquelles sont vraies ?`,
          options: [
            "Le triangle $ABC$ est rectangle en $C$.",
            "Le cercle circonscrit au triangle $ABC$ a pour équation $(x-1)^2+(y-2)^2=10$.",
            "Le point $D$ appartient au cercle circonscrit au triangle $ABC$.",
            "Le cercle circonscrit au triangle $ABC$ a pour centre $I(1\\,;\\,2)$ et pour rayon $5$.",
            "Une équation du cercle circonscrit au triangle $ABC$ est $x^2+y^2-2x-4y-5=0$.",
          ],
          answer: { type: "multi", correct: [0, 1, 4] },
          points: 1.25,
          solution: r`Calculons d'abord les vecteurs $\overrightarrow{CA}$ et $\overrightarrow{CB}$ :
$$\overrightarrow{CA}=(-2-2\,;\,1-5)=(-4\,;\,-4),\qquad \overrightarrow{CB}=(4-2\,;\,3-5)=(2\,;\,-2).$$
Leur produit scalaire vaut
$$\overrightarrow{CA}\cdot\overrightarrow{CB}=(-4)\times2+(-4)\times(-2)=-8+8=0.$$
Les droites $(CA)$ et $(CB)$ sont donc perpendiculaires en $C$ : le triangle $ABC$ est rectangle en $C$. La première proposition est vraie.

Le cercle circonscrit à un triangle rectangle a pour diamètre son hypoténuse $[AB]$. Son centre est donc le milieu $I$ de $[AB]$ :
$$I\left(\frac{-2+4}{2}\,;\,\frac{1+3}{2}\right)=(1\,;\,2).$$
Son rayon $R$ vérifie
$$R^2=IA^2=(1-(-2))^2+(2-1)^2=3^2+1^2=10,$$
donc $R=\sqrt{10}$. Le cercle a pour équation
$$(x-1)^2+(y-2)^2=10.$$
La deuxième proposition est vraie, tandis que la quatrième est fausse puisque le rayon vaut $\sqrt{10}$ et non $5$.

Pour le point $D(3\,;\,2)$, on a
$$ID^2=(3-1)^2+(2-2)^2=2^2+0^2=4\neq 10.$$
Donc $D$ n'appartient pas au cercle circonscrit : la troisième proposition est fausse.

Enfin, en développant l'équation du cercle :
$$(x-1)^2+(y-2)^2=10 \iff x^2-2x+1+y^2-4y+4=10 \iff x^2+y^2-2x-4y-5=0.$$
La cinquième proposition est vraie. Les propositions vraies sont donc la première, la deuxième et la cinquième.`,
          skills: ["Cercle circonscrit", "Triangle rectangle", "Équation de cercle"],
        },
        {
          id: "3",
          label: "3.",
          prompt: r`Calculer la valeur exacte de $\cos(\widehat{BAC})$.`,
          answer: { type: "numeric", value: (2 * Math.sqrt(5)) / 5 },
          points: 1,
          solution: r`On a $\overrightarrow{AB}=(6\,;\,2)$ et $\overrightarrow{AC}=(4\,;\,4)$. Leur produit scalaire vaut
$$\overrightarrow{AB}\cdot\overrightarrow{AC}=6\times4+2\times4=24+8=32.$$
Les longueurs des côtés $[AB]$ et $[AC]$ sont
$$AB=\sqrt{6^2+2^2}=\sqrt{40}=2\sqrt{10},\qquad AC=\sqrt{4^2+4^2}=\sqrt{32}=4\sqrt{2}.$$
Par définition du produit scalaire,
$$\overrightarrow{AB}\cdot\overrightarrow{AC}=AB\times AC\times\cos(\widehat{BAC}).$$
Ainsi,
$$\cos(\widehat{BAC})=\frac{32}{2\sqrt{10}\times4\sqrt{2}}=\frac{32}{8\sqrt{20}}=\frac{4}{\sqrt{20}}=\frac{4}{2\sqrt{5}}=\frac{2}{\sqrt{5}}=\frac{2\sqrt{5}}{5}.$$
La valeur exacte cherchée est donc
$$\cos(\widehat{BAC})=\frac{2\sqrt{5}}{5}.$$`,
          skills: ["Produit scalaire", "Angle géométrique", "Cosinus"],
        },
        {
          id: "4",
          label: "4.",
          prompt: r`Justifier que $\Gamma$ est un cercle dont on précisera le centre et le rayon. Soit $\mathcal{D}$ la droite d'équation $y=x-1$. Pour tout point $M$ de $\mathcal{D}$ d'abscisse $x$, exprimer $\overrightarrow{MA}\cdot\overrightarrow{MB}$ en fonction de $x$.`,
          answer: { type: "expression", expected: "2x^2-8x" },
          points: 1.5,
          solution: r`Soit $I(1\,;\,2)$ le milieu de $[AB]$. Pour tout point $M$ du plan,
$$\overrightarrow{MA}=\overrightarrow{MI}+\overrightarrow{IA},\qquad \overrightarrow{MB}=\overrightarrow{MI}+\overrightarrow{IB}.$$
Comme $I$ est le milieu de $[AB]$, on a $\overrightarrow{IB}=-\overrightarrow{IA}$. Par conséquent,
$$\overrightarrow{MA}\cdot\overrightarrow{MB}=(\overrightarrow{MI}+\overrightarrow{IA})\cdot(\overrightarrow{MI}-\overrightarrow{IA})=MI^2-IA^2.$$
Ainsi,
$$\overrightarrow{MA}\cdot\overrightarrow{MB}=0 \iff MI^2=IA^2 \iff MI=IA.$$
Or $IA=\sqrt{(1-(-2))^2+(2-1)^2}=\sqrt{10}$. L'ensemble $\Gamma$ est donc le cercle de centre $I(1\,;\,2)$ et de rayon $\sqrt{10}$ : c'est le cercle de diamètre $[AB]$.

Un point $M$ de $\mathcal{D}$ d'abscisse $x$ a pour coordonnées $(x\,;\,x-1)$. On a alors
$$\overrightarrow{MA}=(-2-x\,;\,1-(x-1))=(-2-x\,;\,2-x),$$
$$\overrightarrow{MB}=(4-x\,;\,3-(x-1))=(4-x\,;\,4-x).$$
Le produit scalaire vaut
$$\overrightarrow{MA}\cdot\overrightarrow{MB}=(-2-x)(4-x)+(2-x)(4-x)=(4-x)\bigl((-2-x)+(2-x)\bigr)=(4-x)(-2x).$$
En développant,
$$\overrightarrow{MA}\cdot\overrightarrow{MB}=2x^2-8x.$$
L'expression demandée en fonction de $x$ est donc $2x^2-8x$. On vérifie au passage que $\overrightarrow{MA}\cdot\overrightarrow{MB}=0$ équivaut à $2x(x-4)=0$, soit $x=0$ ou $x=4$ : les points d'intersection de $\mathcal{D}$ et de $\Gamma$ sont $(0\,;\,-1)$ et $B(4\,;\,3)$.`,
          skills: ["Produit scalaire", "Ensemble de points", "Cercle"],
        },
      ],
    },

    // -----------------------------------------------------------------------
    // Exercice 3 — Probabilités conditionnelles
    // -----------------------------------------------------------------------
    {
      id: "ex3",
      title: "Exercice 3 — Probabilités conditionnelles et indépendance",
      statement: r`On dispose de deux urnes :
- l'urne $U_1$ contient $3$ boules rouges et $2$ boules vertes ;
- l'urne $U_2$ contient $1$ boule rouge et $4$ boules vertes.

On lance un dé cubique équilibré. Si le dé affiche $6$, on tire au hasard une boule dans $U_1$ ; sinon, on tire au hasard une boule dans $U_2$. Toutes les boules d'une même urne sont indiscernables au toucher. On note :
- $A$ l'événement « le dé affiche $6$ » ;
- $R$ l'événement « la boule tirée est rouge ».

On pourra s'aider d'un arbre pondéré.`,
      questions: [
        {
          id: "1",
          label: "1.",
          prompt: r`Recopier et compléter un arbre pondéré modélisant l'expérience, puis calculer la probabilité $P(A\cap R)$.`,
          answer: { type: "numeric", value: 0.1 },
          points: 1.25,
          solution: r`L'arbre pondéré comporte deux niveaux. À partir de la racine, deux branches mènent à $A$ et à $\overline{A}$, avec
$$P(A)=\frac16,\qquad P(\overline{A})=\frac56.$$
De chacune de ces branches partent deux branches menant à $R$ et à $\overline{R}$ :
$$P_A(R)=\frac35,\qquad P_A(\overline{R})=\frac25,$$
$$P_{\overline{A}}(R)=\frac15,\qquad P_{\overline{A}}(\overline{R})=\frac45.$$
Par la formule des probabilités composées,
$$P(A\cap R)=P(A)\times P_A(R)=\frac16\times\frac35=\frac{3}{30}=\frac{1}{10}.$$
Ainsi,
$$P(A\cap R)=\frac{1}{10}.$$`,
          skills: ["Probabilités conditionnelles", "Arbre pondéré", "Probabilités composées"],
        },
        {
          id: "2",
          label: "2.",
          prompt: r`En déduire, à l'aide de la formule des probabilités totales, la probabilité $P(R)$.`,
          answer: { type: "numeric", value: 4 / 15 },
          points: 1.25,
          solution: r`Les événements $A$ et $\overline{A}$ forment une partition de l'univers. D'après la formule des probabilités totales,
$$P(R)=P(A\cap R)+P(\overline{A}\cap R).$$
On connaît déjà $P(A\cap R)=\dfrac{1}{10}$. De plus,
$$P(\overline{A}\cap R)=P(\overline{A})\times P_{\overline{A}}(R)=\frac56\times\frac15=\frac{5}{30}=\frac16.$$
Ainsi,
$$P(R)=\frac{1}{10}+\frac16=\frac{3}{30}+\frac{5}{30}=\frac{8}{30}=\frac{4}{15}.$$
Donc,
$$P(R)=\frac{4}{15}.$$`,
          skills: ["Probabilités totales", "Partition", "Arbre pondéré"],
        },
        {
          id: "3",
          label: "3.",
          prompt: r`La boule tirée est rouge. Calculer la probabilité $P_R(A)$ que le dé ait affiché $6$.`,
          answer: { type: "numeric", value: 0.375 },
          points: 1.25,
          solution: r`Par définition d'une probabilité conditionnelle,
$$P_R(A)=\frac{P(A\cap R)}{P(R)}.$$
En utilisant les résultats des questions précédentes,
$$P_R(A)=\frac{\frac{1}{10}}{\frac{4}{15}}=\frac{1}{10}\times\frac{15}{4}=\frac{15}{40}=\frac38.$$
Sachant que la boule tirée est rouge, la probabilité que le dé ait affiché $6$ vaut donc
$$P_R(A)=\frac38$$
(soit $0{,}375$).`,
          skills: ["Probabilité conditionnelle", "Arbre pondéré", "Calcul de probabilité"],
        },
        {
          id: "4",
          label: "4.",
          prompt: r`Parmi les affirmations suivantes, lesquelles sont vraies ?`,
          options: [
            r`$P_R(A)=\dfrac38$`,
            r`$P(A)\times P(R)=\dfrac{2}{45}$`,
            r`Les événements $A$ et $R$ sont indépendants.`,
            r`$P_A(R)=P(R)$`,
            r`$P_{\overline{A}}(R)=\dfrac15$`,
          ],
          answer: { type: "multi", correct: [0, 1, 4] },
          points: 1.25,
          solution: r`Reprenons chacune des affirmations.
- On a calculé $P_R(A)=\dfrac38$ : la première affirmation est vraie.
- On a $P(A)\times P(R)=\dfrac16\times\dfrac{4}{15}=\dfrac{4}{90}=\dfrac{2}{45}$ : la deuxième affirmation est vraie.
- Deux événements $A$ et $R$ sont indépendants si et seulement si $P(A\cap R)=P(A)\times P(R)$. Or
$$P(A\cap R)=\frac{1}{10}=\frac{9}{90}\qquad\text{et}\qquad P(A)\times P(R)=\frac{2}{45}=\frac{4}{90}.$$
Ces deux nombres sont différents, donc $A$ et $R$ ne sont pas indépendants : la troisième affirmation est fausse. On pouvait aussi remarquer que $P_A(R)=\dfrac35$ est différent de $P(R)=\dfrac{4}{15}$.
- On a $P_A(R)=\dfrac35$ et $P(R)=\dfrac{4}{15}$. Comme $\dfrac35=\dfrac{9}{15}\neq\dfrac{4}{15}$, la quatrième affirmation est fausse.
- Enfin, dans l'urne $U_2$, il y a $1$ boule rouge sur $5$ boules, donc $P_{\overline{A}}(R)=\dfrac15$ : la cinquième affirmation est vraie.

Les affirmations vraies sont donc la première, la deuxième et la cinquième.`,
          skills: ["Indépendance", "Probabilités conditionnelles", "Probabilités totales"],
        },
      ],
    },

    // -----------------------------------------------------------------------
    // Exercice 4 — Variables aléatoires et loi binomiale
    // -----------------------------------------------------------------------
    {
      id: "ex4",
      title: "Exercice 4 — Loi binomiale et écart-type",
      statement: r`Un jeu en ligne propose une épreuve de $5$ questions. Pour chaque question, quatre réponses sont proposées, dont une seule est exacte. Un joueur décide de répondre entièrement au hasard et de façon indépendante à chacune des $5$ questions : chacune des quatre réponses possibles est choisie avec la même probabilité. On note $X$ la variable aléatoire égale au nombre de bonnes réponses obtenues à l'issue des $5$ questions.`,
      questions: [
        {
          id: "1",
          label: "1.",
          prompt: r`Justifier que $X$ suit une loi binomiale et préciser ses paramètres. Calculer la probabilité $P(X=2)$, sous forme de fraction irréductible.`,
          answer: { type: "numeric", value: 135 / 512 },
          points: 1.25,
          solution: r`L'épreuve consiste en la répétition de $5$ expériences identiques et indépendantes : répondre au hasard à une question. Pour chaque question, on appelle succès l'événement « la réponse choisie est exacte ». Il y a une seule bonne réponse sur quatre, donc la probabilité d'un succès est $p=\dfrac14$, constante d'une question à l'autre. La variable aléatoire $X$ compte le nombre de succès en $5$ épreuves : elle suit donc la loi binomiale de paramètres $n=5$ et $p=\dfrac14$ :
$$X\sim\mathcal{B}\left(5\,;\,\frac14\right).$$
Pour tout entier $k$ tel que $0\leqslant k\leqslant 5$,
$$P(X=k)=\binom{5}{k}\left(\frac14\right)^k\left(\frac34\right)^{5-k}.$$
En particulier, pour $k=2$,
$$P(X=2)=\binom52\left(\frac14\right)^2\left(\frac34\right)^3=10\times\frac{1}{16}\times\frac{27}{64}=\frac{270}{1024}=\frac{135}{512}.$$
Ainsi,
$$P(X=2)=\frac{135}{512}.$$`,
          skills: ["Loi binomiale", "Coefficients binomiaux", "Schéma de Bernoulli"],
        },
        {
          id: "2",
          label: "2.",
          prompt: r`Calculer la probabilité que le joueur obtienne au moins une bonne réponse. Donner la valeur exacte sous forme de fraction irréductible.`,
          answer: { type: "numeric", value: 781 / 1024 },
          points: 1.25,
          solution: r`L'événement « obtenir au moins une bonne réponse » est l'événement $\{X\geqslant 1\}$. Son événement contraire est $\{X=0\}$, c'est-à-dire l'événement « aucune réponse n'est exacte ». On a
$$P(X=0)=\binom50\left(\frac14\right)^0\left(\frac34\right)^5=\left(\frac34\right)^5=\frac{3^5}{4^5}=\frac{243}{1024}.$$
Par conséquent,
$$P(X\geqslant 1)=1-P(X=0)=1-\frac{243}{1024}=\frac{1024-243}{1024}=\frac{781}{1024}.$$
La probabilité d'obtenir au moins une bonne réponse vaut donc
$$P(X\geqslant 1)=\frac{781}{1024}.$$`,
          skills: ["Loi binomiale", "Événement contraire"],
        },
        {
          id: "3",
          label: "3.",
          prompt: r`Calculer l'espérance $E(X)$ et la variance $V(X)$ de $X$. En déduire la valeur exacte de l'écart-type $\sigma(X)$.`,
          answer: { type: "numeric", value: Math.sqrt(15) / 4 },
          points: 1.5,
          solution: r`Pour une variable aléatoire $X$ suivant la loi binomiale $\mathcal{B}(n\,;\,p)$, on sait que
$$E(X)=np\qquad\text{et}\qquad V(X)=np(1-p).$$
Ici $n=5$ et $p=\dfrac14$, donc
$$E(X)=5\times\frac14=\frac54,$$
et
$$V(X)=5\times\frac14\times\left(1-\frac14\right)=5\times\frac14\times\frac34=\frac{15}{16}.$$
L'écart-type est la racine carrée de la variance :
$$\sigma(X)=\sqrt{V(X)}=\sqrt{\frac{15}{16}}=\frac{\sqrt{15}}{4}.$$
Ainsi,
$$E(X)=\frac54,\qquad V(X)=\frac{15}{16},\qquad \sigma(X)=\frac{\sqrt{15}}{4}.$$
L'écart-type vaut donc $\dfrac{\sqrt{15}}{4}$ (soit environ $0{,}968$).`,
          skills: ["Espérance", "Variance", "Écart-type", "Loi binomiale"],
        },
        {
          id: "4",
          label: "4.",
          prompt: r`On ne suppose plus que le joueur répond au hasard parmi quatre réponses. On suppose désormais que, pour chaque question, la probabilité de répondre correctement est un réel $x\in[0\,;\,1]$, les réponses aux cinq questions restant indépendantes. Exprimer $P(X\geqslant 1)$ en fonction de $x$.`,
          answer: { type: "expression", expected: "1-(1-x)^5" },
          points: 1,
          solution: r`Pour chaque question, la probabilité de succès est maintenant $x$ et celle d'échec est $1-x$. Les cinq réponses étant indépendantes, la variable $X$ suit la loi binomiale $\mathcal{B}(5\,;\,x)$. L'événement $\{X\geqslant 1\}$ est le contraire de $\{X=0\}$ : aucune réponse n'est correcte. Or
$$P(X=0)=\binom50 x^0(1-x)^5=(1-x)^5.$$
Ainsi, pour tout réel $x\in[0\,;\,1]$,
$$P(X\geqslant 1)=1-P(X=0)=1-(1-x)^5.$$
L'expression cherchée en fonction de $x$ est donc
$$1-(1-x)^5.$$
En développant, on obtient aussi
$$1-(1-x)^5=5x-10x^2+10x^3-5x^4+x^5.$$
On vérifie que pour $x=\dfrac14$, on retrouve bien $1-\left(\dfrac34\right)^5=\dfrac{781}{1024}$.`,
          skills: ["Loi binomiale", "Événement contraire", "Expression algébrique"],
        },
      ],
    },
  ],
};
