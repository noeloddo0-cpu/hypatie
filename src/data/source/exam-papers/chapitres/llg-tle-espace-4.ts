import type { Exam } from "../../../types";

const r = String.raw;

/**
 * Devoir type LLG / Henry-IV — Géométrie dans l'espace n°4.
 * Parallélépipède rectangle et plan, suites de points et de sphères (réinvestissement
 * du chapitre « Suites : limites et convergence »), sphère et plans tangents.
 */
const exam: Exam = {
  id: "llg-tle-espace-4",
  levelId: "terminale",
  chapterId: "tle-espace",
  title: "Devoir type LLG / Henry-IV — Géométrie dans l'espace (Tle spé) n°4",
  kind: "grand",
  durationMin: 135,
  description:
    "Trois exercices et treize questions notées séparément, type grands lycées (LLG, Henry-IV) : plan d'un pavé droit, suites de points et de sphères en réinvestissement du chapitre des suites et limites, sphère et plans tangents. Sujet original, non officiel.",
  questions: [],
  calculator: "none",
  tags: [
    "Type LLG / Henry-IV",
    "Sujet original",
    "Pavé droit",
    "Suites",
    "Limites",
    "Sphère",
    "Plan tangent",
  ],
  paper: [
    {
      id: "ex1",
      title: "Exercice 1 — Un pavé droit et le plan de trois sommets",
      statement: r`Dans un repère orthonormé de l'espace, on considère le pavé droit $ABCDEFGH$ tel que
$$A(0\,;\,0\,;\,0),\quad B(2\,;\,0\,;\,0),\quad D(0\,;\,3\,;\,0),\quad E(0\,;\,0\,;\,1),$$
$$C(2\,;\,3\,;\,0),\quad F(2\,;\,0\,;\,1),\quad H(0\,;\,3\,;\,1),\quad G(2\,;\,3\,;\,1).$$
On s'intéresse au plan $(BDE)$ et au tétraèdre $ABDE$.`,
      questions: [
        {
          id: "1",
          label: "1.",
          prompt: r`Parmi les équations proposées, laquelle est une équation cartésienne du plan $(BDE)$ ?`,
          options: [
            r`$3x+2y+6z-6=0$`,
            r`$3x+2y+6z+6=0$`,
            r`$2x+3y+z-6=0$`,
            r`$3x+2y-6z-6=0$`,
          ],
          answer: { type: "qcm", correct: [0] },
          points: 1.75,
          solution: r`Cherchons un vecteur normal au plan $(BDE)$. On a
$$\overrightarrow{BD}=(-2\,;\,3\,;\,0),\qquad \overrightarrow{BE}=(-2\,;\,0\,;\,1).$$
Ces deux vecteurs ne sont pas colinéaires, donc $B$, $D$, $E$ définissent bien un plan. Un vecteur $n(a\,;\,b\,;\,c)$ est normal à $(BDE)$ si et seulement si
$$\begin{cases}-2a+3b=0 \\ -2a+c=0\end{cases}.$$
La seconde équation donne $c=2a$ et la première donne $3b=2a$, soit $b=\frac23a$. En choisissant $a=3$, on obtient $b=2$ et $c=6$. Ainsi $n(3\,;\,2\,;\,6)$ est un vecteur normal au plan.

Le plan passe par $E(0\,;\,0\,;\,1)$, donc son équation est
$$3(x-0)+2(y-0)+6(z-1)=0,$$
soit
$$3x+2y+6z-6=0.$$
La bonne réponse est donc la première proposition (indice 0).

*Vérifications :* en $B$, $6-6=0$ ; en $D$, $6-6=0$ ; en $E$, $6-6=0$.`,
          skills: ["Plan", "Vecteur normal", "Équation cartésienne", "Système"],
        },
        {
          id: "2",
          label: "2.",
          prompt: r`Calculer le volume du tétraèdre $ABDE$.`,
          answer: { type: "numeric", value: 1, tolerance: 0 },
          points: 1.5,
          solution: r`Le triangle $ABD$ est rectangle en $A$ : en effet, $A$, $B$ et $D$ sont trois sommets d'une même face du pavé droit, et les côtés $[AB]$ et $[AD]$ sont perpendiculaires. Son aire vaut donc
$$\mathcal{A}_{ABD}=\frac{AB\times AD}{2}=\frac{2\times 3}{2}=3.$$
La droite $(AE)$ est perpendiculaire au plan $(ABD)$ puisque le pavé est droit. La hauteur du tétraèdre issue de $E$ est donc $AE=1$.

Le volume du tétraèdre est
$$\mathcal{V}_{ABDE}=\frac13\times\mathcal{A}_{ABD}\times AE=\frac13\times 3\times 1=1.$$

Le volume demandé est donc
$$1.$$`,
          skills: ["Volume", "Tétraèdre", "Base et hauteur"],
        },
        {
          id: "3",
          label: "3.",
          prompt: r`Calculer le carré de la distance du point $A$ au plan $(BDE)$.`,
          answer: { type: "numeric", value: 36 / 49 },
          points: 1.75,
          solution: r`D'après la question 1, le plan $(BDE)$ a pour équation $3x+2y+6z-6=0$. La distance d'un point $M(x_0\,;\,y_0\,;\,z_0)$ à ce plan est
$$d(M,(BDE))=\frac{|3x_0+2y_0+6z_0-6|}{\sqrt{3^2+2^2+6^2}}.$$
Le dénominateur vaut
$$\sqrt{9+4+36}=\sqrt{49}=7.$$
Pour $A(0\,;\,0\,;\,0)$, le numérateur vaut $|-6|=6$, donc
$$d(A,(BDE))=\frac67.$$
Le carré de cette distance est donc
$$\left(\frac67\right)^2=\frac{36}{49}.$$

La valeur demandée est donc
$$\frac{36}{49}.$$`,
          skills: ["Distance point-plan", "Vecteur normal", "Carré d'une distance", "Volume"],
        },
        {
          id: "4",
          label: "4.",
          prompt: r`Parmi les affirmations suivantes concernant le pavé droit et le plan $(BDE)$, lesquelles sont vraies ?`,
          options: [
            r`$\overrightarrow{AB}\cdot\overrightarrow{AE}=0$.`,
            r`La longueur $GB$ est égale à $\sqrt{10}$.`,
            r`Le point $C(2\,;\,3\,;\,0)$ appartient au plan $(BDE)$.`,
            r`Les points $C$ et $A$ sont à la même distance du plan $(BDE)$.`,
            r`Le volume du tétraèdre $ABDE$ est égal à $6$.`,
          ],
          answer: { type: "multi", correct: [0, 1, 3] },
          points: 1.5,
          solution: r`**Proposition 1 (indice 0).** On a $\overrightarrow{AB}=(2\,;\,0\,;\,0)$ et $\overrightarrow{AE}=(0\,;\,0\,;\,1)$, donc
$$\overrightarrow{AB}\cdot\overrightarrow{AE}=2\times0+0\times0+0\times1=0.$$
Les arêtes $[AB]$ et $[AE]$ sont perpendiculaires. La proposition est vraie.

**Proposition 2 (indice 1).** Le point $G(2\,;\,3\,;\,1)$ et le point $B(2\,;\,0\,;\,0)$ donnent
$$\overrightarrow{BG}=(0\,;\,3\,;\,1),\qquad GB^2=0^2+3^2+1^2=10,$$
donc $GB=\sqrt{10}$. La proposition est vraie.

**Proposition 3 (indice 2).** Testons $C(2\,;\,3\,;\,0)$ dans l'équation $3x+2y+6z-6=0$ :
$$3\times2+2\times3+6\times0-6=6+6-6=6\neq 0.$$
Le point $C$ n'appartient pas au plan $(BDE)$. La proposition est fausse.

**Proposition 4 (indice 3).** On a $d(A,(BDE))=\frac67$ d'après la question 3. Pour $C$,
$$d(C,(BDE))=\frac{|6|}{7}=\frac67.$$
Les points $A$ et $C$ sont bien à la même distance du plan. La proposition est vraie.

**Proposition 5 (indice 4).** D'après la question 2, le volume du tétraèdre $ABDE$ vaut $1$, et non $6$. La proposition est fausse.

Les propositions vraies sont donc les propositions 1, 2 et 4 (indices 0, 1 et 3).`,
          skills: ["Produit scalaire", "Distance", "Appartenance", "Volume", "Synthèse"],
        },
      ],
    },
    {
      id: "ex2",
      title: "Exercice 2 — Suites de points et de sphères",
      statement: r`Cet exercice réinvestit le chapitre « Suites : limites et convergence » : suites géométriques, somme de termes et passage à la limite.

Pour tout entier $n\geq 1$, on considère le point
$$A_n\left(1+2^{-n}\,;\,2-2^{-n}\,;\,1+2^{-n}\right),$$
la sphère $\mathcal{S}_n$ de centre $A_n$ et de rayon $R_n=2^{1-n}$, ainsi que le plan $\mathcal{P}$ d'équation
$$x-y+z=0.$$
On note $d_n$ la distance du point $A_n$ au plan $\mathcal{P}$ et
$$S_n=d_1^2+d_2^2+\cdots+d_n^2.$$`,
      questions: [
        {
          id: "5",
          label: "5.",
          prompt: r`Exprimer $d_n^2$ en fonction de $n$ pour tout entier $n\geq 1$.`,
          answer: { type: "expression", expected: "3/4^n", variable: "n" },
          points: 1.75,
          solution: r`Notons $q=2^{-n}$. Alors $A_n(1+q\,;\,2-q\,;\,1+q)$. Le plan $\mathcal{P}$ a pour équation $x-y+z=0$ et pour vecteur normal $n_0(1\,;\,-1\,;\,1)$, de norme
$$\|n_0\|=\sqrt{1^2+(-1)^2+1^2}=\sqrt3.$$
La distance de $A_n$ à $\mathcal{P}$ est donc
$$d_n=\frac{|(1+q)-(2-q)+(1+q)|}{\sqrt3}.$$
Calculons le numérateur :
$$(1+q)-(2-q)+(1+q)=1+q-2+q+1+q=3q=\frac{3}{2^n}.$$
Ainsi,
$$d_n=\frac{3/2^n}{\sqrt3}=\frac{3}{\sqrt3}\times\frac1{2^n}=\sqrt3\times\frac1{2^n}.$$
En élevant au carré :
$$d_n^2=3\times\frac1{4^n}=\frac{3}{4^n}.$$
On pouvait aussi écrire directement $d_n^2=\dfrac{(3\times2^{-n})^2}{3}=\dfrac{9\times4^{-n}}3=3\times4^{-n}$.

L'expression demandée est donc
$$d_n^2=\frac{3}{4^n}.$$`,
          skills: ["Distance point-plan", "Suites géométriques", "Expression en fonction de n"],
        },
        {
          id: "6",
          label: "6.",
          prompt: r`Montrer que $S_n=1-\dfrac{1}{4^n}$ pour tout $n\geq 1$, puis donner la limite de la suite $(S_n)$.`,
          answer: { type: "numeric", value: 1, tolerance: 0 },
          points: 1.5,
          solution: r`D'après la question 5, $d_k^2=3\times\left(\dfrac14\right)^k$ pour tout $k\geq1$. La suite $\left(d_k^2\right)$ est donc géométrique, de premier terme $d_1^2=\dfrac34$ et de raison $\dfrac14$. On a
$$S_n=\sum_{k=1}^{n}d_k^2=\sum_{k=1}^{n}3\left(\frac14\right)^k.$$
La somme des $n$ premiers termes d'une suite géométrique de premier terme $u_1$ et de raison $q\neq 1$ vaut $u_1\dfrac{1-q^n}{1-q}$. Ici $u_1=\dfrac34$ et $q=\dfrac14$, donc
$$S_n=\frac34\times\frac{1-\left(\frac14\right)^n}{1-\frac14}
=\frac34\times\frac{1-\frac1{4^n}}{\frac34}
=1-\frac1{4^n}.$$
Comme $0<\dfrac14<1$, on a $\lim_{n\to+\infty}\left(\dfrac14\right)^n=0$, donc
$$\lim_{n\to+\infty}S_n=1.$$
La suite $(S_n)$ est croissante et majorée par $1$ ; sa limite est $1$.

La limite demandée est donc
$$1.$$`,
          skills: ["Somme géométrique", "Limite", "Suites", "Convergence"],
        },
        {
          id: "7",
          label: "7.",
          prompt: r`Parmi les affirmations suivantes concernant les suites $(d_n)$ et $(S_n)$, lesquelles sont vraies ?`,
          options: [
            r`La suite $(d_n)$ est géométrique de raison $\frac12$.`,
            r`La suite $(S_n)$ est croissante.`,
            r`La suite $(S_n)$ est majorée par $1$.`,
            r`$\lim_{n\to+\infty}d_n=+\infty$.`,
            r`La suite $(S_n)$ converge vers $\frac43$.`,
          ],
          answer: { type: "multi", correct: [0, 1, 2] },
          points: 1.5,
          solution: r`**Proposition 1 (indice 0).** D'après la question 5, $d_n=\dfrac{\sqrt3}{2^n}=\sqrt3\times\left(\dfrac12\right)^n$. Le rapport de deux termes consécutifs vaut
$$\frac{d_{n+1}}{d_n}=\frac{\sqrt3/2^{n+1}}{\sqrt3/2^n}=\frac12,$$
donc $(d_n)$ est géométrique de raison $\frac12$ (et de premier terme $\frac{\sqrt3}{2}$). La proposition est vraie.

**Proposition 2 (indice 1).** On a
$$S_{n+1}-S_n=d_{n+1}^2>0,$$
car un carré est positif et $d_{n+1}\neq 0$. La suite $(S_n)$ est strictement croissante. La proposition est vraie.

**Proposition 3 (indice 2).** D'après la question 6, $S_n=1-\dfrac1{4^n}<1$ pour tout $n\geq1$. La suite $(S_n)$ est donc majorée par $1$. La proposition est vraie.

**Proposition 4 (indice 3).** On a $d_n=\sqrt3\times\left(\frac12\right)^n$. Comme $0<\frac12<1$, $\lim_{n\to+\infty}d_n=0$, et non $+\infty$. La proposition est fausse.

**Proposition 5 (indice 4).** La limite de $(S_n)$ a été calculée à la question 6 : elle vaut $1$, et non $\frac43$. La proposition est fausse.

Les propositions vraies sont donc les propositions 1, 2 et 3 (indices 0, 1 et 2).`,
          skills: ["Suite géométrique", "Monotonie", "Majoration", "Limite", "QCM multiple"],
        },
        {
          id: "8",
          label: "8.",
          prompt: r`Pour $n=2$, calculer le rayon du cercle d'intersection de la sphère $\mathcal{S}_2$ et du plan $\mathcal{P}$.`,
          answer: { type: "numeric", value: 0.25, tolerance: 0 },
          points: 1.25,
          solution: r`Pour $n=2$, le centre de $\mathcal{S}_2$ est
$$A_2\left(1+\frac14\,;\,2-\frac14\,;\,1+\frac14\right)=\left(\frac54\,;\,\frac74\,;\,\frac54\right),$$
et son rayon est $R_2=2^{1-2}=\frac12$.
La distance de $A_2$ à $\mathcal{P}$ est, d'après la question 5,
$$d_2=\frac{\sqrt3}{2^2}=\frac{\sqrt3}{4}.$$
Comme $d_2=\frac{\sqrt3}{4}\approx 0{,}433<\frac12=R_2$, le plan $\mathcal{P}$ coupe la sphère $\mathcal{S}_2$ suivant un cercle.

Le rayon $r_2$ de ce cercle vérifie, dans le triangle rectangle formé par $A_2$, le centre $H$ du cercle et un point $M$ du cercle,
$$R_2^2=d_2^2+r_2^2.$$
On a $R_2^2=\frac14$ et $d_2^2=\frac{3}{16}$, donc
$$r_2^2=\frac14-\frac{3}{16}=\frac{4}{16}-\frac{3}{16}=\frac{1}{16},$$
d'où $r_2=\frac14=0{,}25$.

Le rayon demandé est donc
$$\frac14=0{,}25.$$`,
          skills: ["Sphère", "Section par un plan", "Distance point-plan", "Pythagore"],
        },
        {
          id: "9",
          label: "9.",
          prompt: r`Pour tout entier $n\geq 1$, le rayon du cercle d'intersection de $\mathcal{S}_n$ et de $\mathcal{P}$ est égal à :`,
          options: [
            r`$2^{-n}$`,
            r`$\sqrt3\times 2^{-n}$`,
            r`$2^{1-n}$`,
            r`$3\times 2^{-n}$`,
          ],
          answer: { type: "qcm", correct: [0] },
          points: 1,
          solution: r`Pour tout $n\geq 1$, le rayon de la sphère $\mathcal{S}_n$ est $R_n=2^{1-n}=\dfrac{2}{2^n}$ et la distance de son centre $A_n$ au plan $\mathcal{P}$ est $d_n=\dfrac{\sqrt3}{2^n}$ (question 5).

Comparons : $d_n=\dfrac{\sqrt3}{2^n}<\dfrac{2}{2^n}=R_n$ car $\sqrt3<2$. Le plan $\mathcal{P}$ coupe donc $\mathcal{S}_n$ suivant un cercle de rayon $r_n$ tel que
$$r_n^2=R_n^2-d_n^2.$$
Calculons :
$$R_n^2=\left(\frac{2}{2^n}\right)^2=\frac{4}{4^n},\qquad d_n^2=\frac{3}{4^n},$$
donc
$$r_n^2=\frac{4-3}{4^n}=\frac1{4^n},\qquad r_n=\frac1{2^n}=2^{-n}.$$
La bonne réponse est donc la première proposition (indice 0). Les autres valeurs correspondent respectivement à $d_n$, à $R_n$ et à une valeur trop grande.`,
          skills: ["Sphère", "Section par un plan", "Suites", "Distance"],
        },
      ],
    },
    {
      id: "ex3",
      title: "Exercice 3 — Une sphère, un plan tangent et des plans sécants",
      statement: r`Dans un repère orthonormé de l'espace, on considère la sphère $\mathcal{S}$ d'équation
$$x^2+y^2+z^2=25$$
et le plan $\mathcal{P}$ d'équation
$$3x+4y-25=0.$$`,
      questions: [
        {
          id: "10",
          label: "10.",
          prompt: r`Le plan d'équation $y=3$ coupe la sphère $\mathcal{S}$ suivant un cercle. Calculer le rayon de ce cercle.`,
          answer: { type: "numeric", value: 4, tolerance: 0 },
          points: 1.5,
          solution: r`La sphère $\mathcal{S}$ a pour centre $O(0\,;\,0\,;\,0)$ et pour rayon $R=5$. La distance de $O$ au plan d'équation $y=3$ vaut
$$d(O,(y=3))=\frac{|0-3|}{\sqrt{0^2+1^2+0^2}}=3.$$
Comme $3<5$, le plan coupe bien la sphère suivant un cercle.

Le centre $H$ de ce cercle est le projeté orthogonal de $O$ sur le plan $y=3$, c'est-à-dire $H(0\,;\,3\,;\,0)$. Pour un point $M$ du cercle, le triangle $OHM$ est rectangle en $H$ et $OM=5$. Le théorème de Pythagore donne
$$OH^2+HM^2=OM^2,$$
soit
$$3^2+r^2=5^2,$$
d'où
$$r^2=25-9=16,\qquad r=4.$$

Le rayon demandé est donc
$$4.$$`,
          skills: ["Sphère", "Section par un plan", "Distance", "Pythagore"],
        },
        {
          id: "11",
          label: "11.",
          prompt: r`Le plan $\mathcal{P}$ est tangent à la sphère $\mathcal{S}$. En quel point ?`,
          options: [
            r`$T(3\,;\,4\,;\,0)$`,
            r`$T'(4\,;\,3\,;\,0)$`,
            r`$U(5\,;\,0\,;\,0)$`,
            r`$V(0\,;\,5\,;\,0)$`,
          ],
          answer: { type: "qcm", correct: [0] },
          points: 1.75,
          solution: r`Montrons d'abord que $\mathcal{P}$ est tangent à $\mathcal{S}$. La distance de $O(0\,;\,0\,;\,0)$ à $\mathcal{P}:3x+4y-25=0$ est
$$\frac{|3\times0+4\times0-25|}{\sqrt{3^2+4^2}}=\frac{25}{5}=5.$$
Cette distance est égale au rayon $R=5$ de la sphère : le plan $\mathcal{P}$ est donc tangent à $\mathcal{S}$. Le point de contact $T$ est le projeté orthogonal de $O$ sur $\mathcal{P}$. Comme $\mathcal{P}$ a pour vecteur normal $n(3\,;\,4\,;\,0)$, on a $T=\lambda n$ pour un certain réel $\lambda$ (car $O$ est l'origine). La condition $T\in\mathcal{P}$ donne
$$3(3\lambda)+4(4\lambda)-25=0,$$
soit $9\lambda+16\lambda=25$, c'est-à-dire $25\lambda=25$ et $\lambda=1$. Ainsi
$$T(3\,;\,4\,;\,0).$$
La bonne réponse est donc la première proposition (indice 0). On vérifie que $T\in\mathcal{S}$ car $3^2+4^2+0^2=9+16=25$, et que $T\in\mathcal{P}$ car $3\times3+4\times4-25=9+16-25=0$. Les autres points proposés ne vérifient pas l'équation de $\mathcal{P}$.`,
          skills: ["Sphère", "Plan tangent", "Projeté orthogonal", "Distance"],
        },
        {
          id: "12",
          label: "12.",
          prompt: r`Quelle est la plus grande distance possible entre un point $M$ de la sphère $\mathcal{S}$ et le plan $\mathcal{P}$ ?`,
          answer: { type: "numeric", value: 10, tolerance: 0 },
          points: 1.5,
          solution: r`Pour un point $M(x\,;\,y\,;\,z)\in\mathcal{S}$, la distance à $\mathcal{P}:3x+4y-25=0$ est
$$d(M,\mathcal{P})=\frac{|3x+4y-25|}{5}.$$
Or $M\in\mathcal{S}$ signifie $x^2+y^2+z^2=25$. En particulier $x^2+y^2\leq 25$. D'après l'inégalité de Cauchy-Schwarz appliquée aux vecteurs $(x\,;\,y)$ et $(3\,;\,4)$,
$$|3x+4y|\leq\sqrt{x^2+y^2}\,\sqrt{3^2+4^2}\leq 5\times5=25.$$
Ainsi $-25\leq 3x+4y\leq 25$. La quantité $3x+4y-25$ est donc comprise entre $-50$ et $0$, et sa valeur absolue est majorée par $50$. On obtient
$$d(M,\mathcal{P})\leq\frac{50}{5}=10.$$
La valeur $10$ est atteinte lorsque $3x+4y=-25$, c'est-à-dire au point de la sphère diamétralement opposé à $T(3\,;\,4\,;\,0)$, à savoir $M_0(-3\,;\,-4\,;\,0)$. En ce point,
$$d(M_0,\mathcal{P})=\frac{|3(-3)+4(-4)-25|}{5}=\frac{|-50|}{5}=10.$$
La plus grande distance vaut donc $R+d(O,\mathcal{P})=5+5=10$.

La valeur demandée est donc
$$10.$$`,
          skills: ["Distance point-plan", "Sphère", "Inégalité de Cauchy-Schwarz", "Maximum"],
        },
        {
          id: "13",
          label: "13.",
          prompt: r`Parmi les affirmations suivantes concernant la sphère $\mathcal{S}$ et les plans proposés, lesquelles sont vraies ?`,
          options: [
            r`Le plan $\mathcal{P}:3x+4y-25=0$ est tangent à $\mathcal{S}$ au point $(3\,;\,4\,;\,0)$.`,
            r`Le plan $\mathcal{P}$ coupe $\mathcal{S}$ suivant un cercle de rayon $5$.`,
            r`Le plan d'équation $y=3$ coupe $\mathcal{S}$ suivant un cercle de rayon $4$.`,
            r`Le plan d'équation $z=5$ coupe $\mathcal{S}$ suivant un cercle de rayon $5$.`,
            r`La plus grande distance entre un point de $\mathcal{S}$ et le plan $\mathcal{P}$ est égale à $10$.`,
          ],
          answer: { type: "multi", correct: [0, 2, 4] },
          points: 1.75,
          solution: r`**Proposition 1 (indice 0).** D'après la question 11, $\mathcal{P}$ est tangent à $\mathcal{S}$ au point $T(3\,;\,4\,;\,0)$. La proposition est vraie.

**Proposition 2 (indice 1).** Un plan tangent à une sphère ne coupe pas celle-ci suivant un cercle : leur intersection se réduit au point de contact. De plus, la distance de $O$ à $\mathcal{P}$ vaut $5=R$, donc $\mathcal{P}$ est tangent et non sécant. La proposition est fausse.

**Proposition 3 (indice 2).** D'après la question 10, le plan $y=3$ coupe $\mathcal{S}$ suivant un cercle de rayon $4$. La proposition est vraie.

**Proposition 4 (indice 3).** La distance de $O$ au plan $z=5$ vaut $5=R$. Ce plan est donc tangent à $\mathcal{S}$ au point $(0\,;\,0\,;\,5)$ : l'intersection est réduite à ce point et le cercle est de rayon $0$. La proposition est fausse.

**Proposition 5 (indice 4).** D'après la question 12, la plus grande distance entre un point de $\mathcal{S}$ et $\mathcal{P}$ vaut $10$. La proposition est vraie.

Les propositions vraies sont donc les propositions 1, 3 et 5 (indices 0, 2 et 4).`,
          skills: ["Sphère", "Plan tangent", "Section par un plan", "Distance", "Synthèse"],
        },
      ],
    },
  ],
};

export default exam;
