import type { Exam } from "../../types";

const r = String.raw;

/**
 * Devoir type LLG / Henry-IV — Seconde n°2.
 * Trois exercices : équations, inéquations et sommes (7 pts) ;
 * vecteurs, repère et configurations du plan (7 pts) ;
 * fonction polynôme, variations et probabilités (6 pts).
 */
export const grand2de2: Exam = {
  id: "grand-2de-2",
  levelId: "seconde",
  title: "Devoir type LLG / Henry-IV — Seconde n°2",
  kind: "grand",
  durationMin: 120,
  description:
    "Trois exercices et quinze questions notées séparément, type grands lycées (LLG, Henry-IV) : équations, inéquations et sommes d'entiers, vecteurs et configurations du plan, fonction polynôme et probabilités. Sujet original, non officiel.",
  questions: [],
  calculator: "none",
  tags: [
    "Type LLG / Henry-IV",
    "Sujet original",
    "Équations et inéquations",
    "Vecteurs",
    "Probabilités",
  ],
  paper: [
    {
      id: "ex1",
      title: "Exercice 1 — Équations, inéquations et sommes",
      statement: r`On travaille dans $\mathbb{R}$. Les questions 1 et 2 portent sur des équations, la question 3 sur une inéquation, et les questions 4 et 5 sur des sommes d'entiers. Pour les questions 4 et 5, on pourra utiliser la formule de la somme des $n$ premiers entiers naturels non nuls, que l'on peut retrouver en associant les termes deux à deux.`,
      questions: [
        {
          id: "1",
          label: "1.",
          prompt: r`Résoudre dans $\mathbb{R}$ l'équation
$$(3x-5)(x+2)=(x+2)(2x-1).$$
Donner la plus grande des solutions.`,
          answer: { type: "numeric", value: 4, tolerance: 0 },
          points: 1.25,
          solution: r`On ramène tous les termes dans le membre de gauche :
$$(3x-5)(x+2)-(x+2)(2x-1)=0.$$
On factorise alors par le facteur commun $(x+2)$ :
$$(x+2)\big[(3x-5)-(2x-1)\big]=0 \iff (x+2)(x-4)=0.$$
Un produit de facteurs est nul si et seulement si l'un au moins des facteurs est nul, donc $x+2=0$ ou $x-4=0$, c'est-à-dire $x=-2$ ou $x=4$. L'ensemble des solutions est $S=\{-2\,;\,4\}$, et la plus grande des solutions vaut $4$.`,
          skills: ["Équation produit nul", "Factorisation"],
        },
        {
          id: "2",
          label: "2.",
          prompt: r`Résoudre dans $\mathbb{R}$ l'équation
$$\dfrac{x+3}{x-1}=\dfrac{2x+1}{x+2}.$$
En déduire le produit des solutions de cette équation.`,
          answer: { type: "numeric", value: -7, tolerance: 0 },
          points: 1.5,
          solution: r`L'équation n'a de sens que si les dénominateurs sont non nuls : $x\neq 1$ et $x\neq -2$. Pour $x\notin\{-2\,;\,1\}$, deux quotients de même dénominateur non nul sont égaux si et seulement si leurs numérateurs le sont, donc l'équation équivaut à :
$$(x+3)(x+2)=(2x+1)(x-1).$$
En développant chaque membre :
$$x^2+5x+6=2x^2-x-1.$$
En regroupant tout dans le membre de droite :
$$0=x^2-6x-7.$$
Sans utiliser le discriminant, on fait apparaître une différence de carrés :
$$x^2-6x-7=(x-3)^2-9-7=(x-3)^2-16=(x-3-4)(x-3+4)=(x-7)(x+1).$$
Ainsi $(x-7)(x+1)=0$, donc $x=7$ ou $x=-1$. Ces deux valeurs sont bien différentes de $1$ et de $-2$ : l'ensemble des solutions est $S=\{-1\,;\,7\}$. Le produit des solutions vaut donc $(-1)\times 7=-7$.`,
          skills: ["Équation quotient", "Différence de carrés"],
        },
        {
          id: "3",
          label: "3.",
          prompt: r`Résoudre dans $\mathbb{R}$ l'inéquation
$$\dfrac{(x-4)(2x+3)}{x-1}\leqslant 0.$$
Parmi les quatre propositions suivantes, laquelle donne l'ensemble $S$ des solutions ?`,
          options: [
            r`$\left]-\infty\,;\,-\dfrac{3}{2}\right] \cup \left]1\,;\,4\right]$`,
            r`$\left]-\infty\,;\,-\dfrac{3}{2}\right] \cup \left[1\,;\,4\right]$`,
            r`$\left[-\dfrac{3}{2}\,;\,1\right] \cup \left[4\,;\,+\infty\right[$`,
            r`$\left]-\dfrac{3}{2}\,;\,1\right[ \cup \left]4\,;\,+\infty\right[$`,
          ],
          answer: { type: "qcm", correct: [0] },
          points: 1.5,
          solution: r`Le quotient n'est défini que pour $x\neq 1$, donc on travaille sur $\mathbb{R}\setminus\{1\}$. Dressons le tableau de signes des trois facteurs $x-4$, $2x+3$ et $x-1$.

- $x-4$ s'annule en $4$ et est négatif pour $x<4$, positif pour $x>4$.
- $2x+3$ s'annule en $-\dfrac{3}{2}$ et est négatif pour $x<-\dfrac{3}{2}$, positif pour $x>-\dfrac{3}{2}$.
- $x-1$ s'annule en $1$ et est négatif pour $x<1$, positif pour $x>1$.

On en déduit le signe du quotient, en appliquant la règle des signes :
- sur $\left]-\infty\,;\,-\dfrac{3}{2}\right[$ : le numérateur est le produit de deux nombres négatifs, il est positif, tandis que le dénominateur est négatif ; le quotient est donc négatif ;
- sur $\left]-\dfrac{3}{2}\,;\,1\right[$ : le numérateur est négatif et le dénominateur est négatif ; le quotient est positif ;
- sur $\left]1\,;\,4\right[$ : le numérateur est négatif et le dénominateur est positif ; le quotient est négatif ;
- sur $\left]4\,;\,+\infty\right[$ : tous les facteurs sont positifs ; le quotient est positif.

Le quotient s'annule en $-\dfrac{3}{2}$ et en $4$, et ces deux valeurs sont autorisées puisque l'inégalité est large. En revanche, la valeur $x=1$ est exclue. L'ensemble des solutions est donc :
$$S=\left]-\infty\,;\,-\dfrac{3}{2}\right] \cup \left]1\,;\,4\right].$$
C'est la première proposition.`,
          skills: ["Tableau de signes", "Inéquation quotient"],
        },
        {
          id: "4",
          label: "4.",
          prompt: r`Sans calculatrice, calculer la somme des nombres impairs compris entre $1$ et $99$ :
$$1+3+5+\cdots+99.$$`,
          answer: { type: "numeric", value: 2500, tolerance: 0 },
          points: 1.25,
          solution: r`Les nombres impairs de $1$ à $99$ s'écrivent $2k-1$ pour $k$ allant de $1$ à $50$ : il y a donc $50$ termes.

Associons-les deux à deux en allant des extrémités vers le centre :
$$(1+99)+(3+97)+(5+95)+\cdots+(49+51).$$
Chaque parenthèse vaut $100$. Comme les $50$ termes sont ainsi regroupés en $25$ paires, la somme vaut
$$25\times 100=2500.$$
On retrouve le résultat à l'aide de la somme des $n$ premiers entiers : la somme des nombres pairs de $1$ à $100$ vaut $2(1+2+\cdots+50)=2\times\dfrac{50\times 51}{2}=2550$, et celle de tous les entiers de $1$ à $100$ vaut $\dfrac{100\times 101}{2}=5050$, donc la somme des impairs vaut $5050-2550=2500$. La réponse est $2500$.`,
          skills: ["Somme des impairs", "Astuce de regroupement"],
        },
        {
          id: "5",
          label: "5.",
          prompt: r`Pour tout entier naturel non nul $x$, on note $S(x)$ la somme des $x$ premiers entiers pairs :
$$S(x)=2+4+6+\cdots+2x.$$
Exprimer $S(x)$ en fonction de $x$.`,
          answer: { type: "expression", expected: "x^2+x" },
          points: 1.5,
          solution: r`Mettons $2$ en facteur dans chacun des $x$ termes de la somme :
$$S(x)=2+4+6+\cdots+2x=2(1+2+3+\cdots+x).$$
La somme des $x$ premiers entiers naturels non nuls vaut $\dfrac{x(x+1)}{2}$ : en effet, en regroupant les termes deux à deux, $x$ termes forment $\dfrac{x}{2}$ paires de somme $x+1$ lorsque $x$ est pair, et lorsque $x$ est impair on isole le terme central $\dfrac{x+1}{2}$ avant de regrouper les autres. Ainsi :
$$S(x)=2\times\dfrac{x(x+1)}{2}=x(x+1)=x^2+x.$$
On vérifie par exemple pour $x=3$ : $2+4+6=12$ et $3^2+3=12$. La somme cherchée est donc $S(x)=x^2+x$.`,
          skills: ["Somme des entiers pairs", "Expression littérale"],
        },
      ],
    },
    {
      id: "ex2",
      title: "Exercice 2 — Vecteurs, repère et configurations du plan",
      statement: r`Le plan est muni d'un repère orthonormé. On considère les points
$$A(-2\,;\,1),\qquad B(1\,;\,3),\qquad C(3\,;\,-1).$$
On rappelle que deux vecteurs $\overrightarrow{u}(x\,;\,y)$ et $\overrightarrow{v}(x'\,;\,y')$ sont colinéaires si et seulement si $xy'-x'y=0$, et que la longueur du vecteur de coordonnées $(x\,;\,y)$ vaut $\sqrt{x^2+y^2}$.`,
      questions: [
        {
          id: "1",
          label: "1.",
          prompt: r`On pose $\vec{u}=2\overrightarrow{AB}-\overrightarrow{AC}$. Calculer les coordonnées de $\vec{u}$ et donner son ordonnée.`,
          answer: { type: "numeric", value: 6, tolerance: 0 },
          points: 1,
          solution: r`Calculons d'abord les coordonnées des vecteurs $\overrightarrow{AB}$ et $\overrightarrow{AC}$ :
$$\overrightarrow{AB}=(x_B-x_A\,;\,y_B-y_A)=(1-(-2)\,;\,3-1)=(3\,;\,2),$$
$$\overrightarrow{AC}=(x_C-x_A\,;\,y_C-y_A)=(3-(-2)\,;\,-1-1)=(5\,;\,-2).$$
Par linéarité des coordonnées :
$$2\overrightarrow{AB}=(2\times 3\,;\,2\times 2)=(6\,;\,4),$$
puis
$$\vec{u}=2\overrightarrow{AB}-\overrightarrow{AC}=(6-5\,;\,4-(-2))=(1\,;\,6).$$
L'ordonnée du vecteur $\vec{u}$ est donc $6$.`,
          skills: ["Coordonnées de vecteurs", "Combinaison linéaire"],
        },
        {
          id: "2",
          label: "2.",
          prompt: r`Soit $D(0\,;\,-3)$. Parmi les cinq propositions suivantes, lesquelles sont vraies ?`,
          options: [
            r`Le quadrilatère $ABCD$ est un parallélogramme.`,
            r`Les diagonales $[AC]$ et $[BD]$ ont le même milieu.`,
            r`$\overrightarrow{AB}=\overrightarrow{CD}$.`,
            r`Les points $A$, $B$ et $C$ sont alignés.`,
            r`Les vecteurs $\overrightarrow{AC}$ et $\overrightarrow{BD}$ sont colinéaires.`,
          ],
          answer: { type: "multi", correct: [0, 1] },
          points: 1.5,
          solution: r`Reprenons $\overrightarrow{AB}=(3\,;\,2)$ et $\overrightarrow{AC}=(5\,;\,-2)$. Avec $D(0\,;\,-3)$, on obtient :
$$\overrightarrow{DC}=(3-0\,;\,-1-(-3))=(3\,;\,2),\qquad \overrightarrow{CD}=(-3\,;\,-2).$$

- Proposition 1 : $\overrightarrow{AB}=\overrightarrow{DC}=(3\,;\,2)$, donc le quadrilatère $ABCD$ est un parallélogramme. Vraie.
- Proposition 2 : le milieu de $[AC]$ a pour coordonnées $\left(\dfrac{-2+3}{2}\,;\,\dfrac{1-1}{2}\right)=\left(\dfrac{1}{2}\,;\,0\right)$, et celui de $[BD]$ a pour coordonnées $\left(\dfrac{1+0}{2}\,;\,\dfrac{3-3}{2}\right)=\left(\dfrac{1}{2}\,;\,0\right)$. Les diagonales ont bien le même milieu (c'est cohérent avec le parallélogramme). Vraie.
- Proposition 3 : $\overrightarrow{CD}=(-3\,;\,-2)\neq(3\,;\,2)=\overrightarrow{AB}$. Fausse.
- Proposition 4 : testons la colinéarité de $\overrightarrow{AB}(3\,;\,2)$ et $\overrightarrow{AC}(5\,;\,-2)$ :
$$3\times(-2)-2\times 5=-6-10=-16\neq 0,$$
donc les points $A$, $B$ et $C$ ne sont pas alignés. Fausse.
- Proposition 5 : calculons $\overrightarrow{BD}=(0-1\,;\,-3-3)=(-1\,;\,-6)$. Alors
$$x_{\overrightarrow{AC}}\,y_{\overrightarrow{BD}}-y_{\overrightarrow{AC}}\,x_{\overrightarrow{BD}}=5\times(-6)-(-2)\times(-1)=-30-2=-32\neq 0,$$
donc $\overrightarrow{AC}$ et $\overrightarrow{BD}$ ne sont pas colinéaires. Fausse.

Les propositions vraies sont donc la première et la deuxième.`,
          skills: ["Parallélogramme", "Colinéarité", "Milieu"],
        },
        {
          id: "3",
          label: "3.",
          prompt: r`Soit $E$ le point tel que $\overrightarrow{AE}=\overrightarrow{AB}+\overrightarrow{AC}$. Calculer la longueur $AE$.`,
          answer: { type: "numeric", value: 8, tolerance: 0 },
          points: 1.5,
          solution: r`Par la relation de Chasles, $\overrightarrow{AE}=\overrightarrow{AB}+\overrightarrow{AC}$, donc en utilisant $\overrightarrow{AB}=(3\,;\,2)$ et $\overrightarrow{AC}=(5\,;\,-2)$ :
$$\overrightarrow{AE}=(3+5\,;\,2+(-2))=(8\,;\,0).$$
Le point $E$ a donc pour coordonnées $(-2+8\,;\,1+0)=(6\,;\,1)$, et la longueur $AE$ vaut :
$$AE=\left\|\overrightarrow{AE}\right\|=\sqrt{8^2+0^2}=\sqrt{64}=8.$$
La longueur $AE$ est donc égale à $8$.`,
          skills: ["Somme de vecteurs", "Longueur"],
        },
        {
          id: "4",
          label: "4.",
          prompt: r`Déterminer l'ordonnée du point $G$ d'abscisse $7$ tel que les points $A$, $B$ et $G$ soient alignés.`,
          answer: { type: "numeric", value: 7, tolerance: 0 },
          points: 1.5,
          solution: r`Notons $G(7\,;\,y)$ où $y$ est l'ordonnée cherchée. Alors :
$$\overrightarrow{AG}=(7-(-2)\,;\,y-1)=(9\,;\,y-1),\qquad \overrightarrow{AB}=(3\,;\,2).$$
Les points $A$, $B$ et $G$ sont alignés si et seulement si les vecteurs $\overrightarrow{AB}$ et $\overrightarrow{AG}$ sont colinéaires, c'est-à-dire si et seulement si :
$$x_{\overrightarrow{AB}}\,y_{\overrightarrow{AG}}-y_{\overrightarrow{AB}}\,x_{\overrightarrow{AG}}=0.$$
Ici :
$$3(y-1)-2\times 9=0 \iff 3y-3-18=0 \iff 3y=21 \iff y=7.$$
Le point cherché est donc $G(7\,;\,7)$. On vérifie que $\overrightarrow{AG}=(9\,;\,6)=3\overrightarrow{AB}$, ce qui confirme l'alignement. L'ordonnée demandée est $7$.`,
          skills: ["Alignement", "Colinéarité"],
        },
        {
          id: "5",
          label: "5.",
          prompt: r`Pour tout réel $x$, on considère le point $M(3\,;\,x)$. Exprimer en fonction de $x$ le nombre
$$N=x_{\overrightarrow{AB}}\,y_{\overrightarrow{AM}}-y_{\overrightarrow{AB}}\,x_{\overrightarrow{AM}},$$
où $x_{\overrightarrow{AB}}$ et $y_{\overrightarrow{AB}}$ désignent les coordonnées de $\overrightarrow{AB}$, et de même pour $\overrightarrow{AM}$.`,
          answer: { type: "expression", expected: "3*x-13" },
          points: 1.5,
          solution: r`On sait que $\overrightarrow{AB}=(3\,;\,2)$. Calculons les coordonnées de $\overrightarrow{AM}$ :
$$\overrightarrow{AM}=(3-(-2)\,;\,x-1)=(5\,;\,x-1).$$
Ainsi $x_{\overrightarrow{AB}}=3$, $y_{\overrightarrow{AB}}=2$, $x_{\overrightarrow{AM}}=5$ et $y_{\overrightarrow{AM}}=x-1$. Par conséquent :
$$N=3(x-1)-2\times 5=3x-3-10=3x-13.$$
On vérifie que $A$, $B$ et $M$ sont alignés exactement lorsque $N=0$, c'est-à-dire $3x-13=0$, soit $x=\dfrac{13}{3}$. L'expression cherchée est donc $N=3x-13$.`,
          skills: ["Colinéarité", "Expression littérale"],
        },
      ],
    },
    {
      id: "ex3",
      title: "Exercice 3 — Fonctions, variations et probabilités",
      statement: r`Cet exercice comporte deux parties. Dans la première, on étudie la fonction $f$ définie sur $\mathbb{R}$ par $f(x)=x^2-4x+3$. Dans la seconde, on s'intéresse à des expériences aléatoires : lancers de deux dés équilibrés et tirage d'une carte dans un jeu de $32$ cartes.`,
      questions: [
        {
          id: "1",
          label: "1.",
          prompt: r`Montrer que pour tout réel $x$,
$$f(x)=(x-2)^2-1.$$
En déduire le tableau de variations de $f$ sur $\mathbb{R}$, puis la valeur du minimum de $f$.`,
          answer: { type: "numeric", value: -1, tolerance: 0 },
          points: 1.5,
          solution: r`Développons l'expression $(x-2)^2-1$ :
$$(x-2)^2-1=(x^2-4x+4)-1=x^2-4x+3=f(x).$$
Ainsi, pour tout réel $x$, $f(x)=(x-2)^2-1$. Or un carré est toujours positif ou nul : $(x-2)^2\geqslant 0$, avec égalité si et seulement si $x=2$. En retranchant $1$, on obtient :
$$f(x)\geqslant -1 \quad\text{pour tout réel } x,$$
et $f(2)=-1$.

La fonction $x\mapsto(x-2)^2$ est strictement décroissante sur $\left]-\infty\,;\,2\right]$ et strictement croissante sur $\left[2\,;\,+\infty\right[$ (composition de la fonction carré avec $x\mapsto x-2$). En retranchant $1$, qui ne change pas le sens de variation, $f$ est strictement décroissante sur $\left]-\infty\,;\,2\right]$, puis strictement croissante sur $\left[2\,;\,+\infty\right[$. Le tableau de variations est donc :
$$f \text{ décroît de } +\infty \text{ jusqu'à } -1 \text{ en } x=2, \text{ puis croît de } -1 \text{ jusqu'à } +\infty.$$
Le minimum de $f$ sur $\mathbb{R}$ vaut $-1$, et il est atteint en $x=2$.`,
          skills: ["Forme canonique", "Variations", "Extremum"],
        },
        {
          id: "2",
          label: "2.",
          prompt: r`À l'aide de la forme $f(x)=(x-2)^2-1$, résoudre dans $\mathbb{R}$ l'inéquation
$$f(x)\leqslant 3.$$
Parmi les quatre propositions suivantes, laquelle donne l'ensemble $S$ des solutions ?`,
          options: [
            r`$\left[0\,;\,4\right]$`,
            r`$\left]-\infty\,;\,0\right] \cup \left[4\,;\,+\infty\right[$`,
            r`$\left[1\,;\,3\right]$`,
            r`$\left[-2\,;\,2\right]$`,
          ],
          answer: { type: "qcm", correct: [0] },
          points: 1.5,
          solution: r`En utilisant l'expression $f(x)=(x-2)^2-1$, l'inéquation s'écrit :
$$(x-2)^2-1\leqslant 3 \iff (x-2)^2\leqslant 4.$$
Les deux membres étant positifs, cette inéquation équivaut à $(x-2)^2-2^2\leqslant 0$, soit, en factorisant une différence de carrés :
$$\big((x-2)-2\big)\big((x-2)+2\big)\leqslant 0 \iff (x-4)x\leqslant 0.$$
Le produit $x(x-4)$ s'annule en $0$ et en $4$ ; il est du signe du coefficient de $x^2$, donc positif, à l'extérieur de l'intervalle délimité par les racines, et négatif entre les racines. Ainsi :
$$x(x-4)\leqslant 0 \iff 0\leqslant x\leqslant 4.$$
L'ensemble des solutions est donc $S=\left[0\,;\,4\right]$. On pouvait aussi traduire $(x-2)^2\leqslant 4$ par $\left|x-2\right|\leqslant 2$, c'est-à-dire $-2\leqslant x-2\leqslant 2$, soit $0\leqslant x\leqslant 4$. C'est la première proposition.`,
          skills: ["Inéquation avec carré", "Différence de carrés"],
        },
        {
          id: "3",
          label: "3.",
          prompt: r`On lance deux dés équilibrés à six faces, numérotés de $1$ à $6$, et on note $S$ la somme des deux résultats. Calculer la probabilité que $S$ soit égale à $7$. On donnera la réponse sous forme de fraction irréductible.`,
          answer: { type: "numeric", value: 1 / 6 },
          points: 1,
          solution: r`L'expérience aléatoire consiste à lancer deux dés équilibrés : il y a $6\times 6=36$ issues, que l'on peut représenter par les couples $(a\,;\,b)$ où $a$ et $b$ sont les résultats des deux dés. Comme les dés sont équilibrés, ces $36$ issues sont équiprobables.

L'événement « $S=7$ » est réalisé par les issues :
$$(1\,;\,6),\ (2\,;\,5),\ (3\,;\,4),\ (4\,;\,3),\ (5\,;\,2),\ (6\,;\,1),$$
soit $6$ issues favorables (il y en a une pour chaque valeur de $a$ de $1$ à $6$, puis $b=7-a$). La probabilité cherchée est donc :
$$P(S=7)=\dfrac{6}{36}=\dfrac{1}{6}.$$
La réponse sous forme de fraction irréductible est $\dfrac{1}{6}$.`,
          skills: ["Probabilités", "Deux dés", "Équiprobabilité"],
        },
        {
          id: "4",
          label: "4.",
          prompt: r`Un joueur paie une mise de $m$ euros, puis lance les deux dés précédents. Il reçoit $15$ euros si la somme $S$ vaut $7$, $9$ euros si $S$ vaut $2$ ou $12$, et rien dans les autres cas. Le jeu est dit équitable si, sur les $36$ issues équiprobables, le total des sommes reçues par le joueur est égal au total des mises qu'il a payées. Quelle valeur de $m$ rend le jeu équitable ?`,
          answer: { type: "numeric", value: 3, tolerance: 0 },
          points: 1,
          solution: r`Imaginons $36$ parties, une pour chacune des $36$ issues équiprobables $(a\,;\,b)$.

- La somme $S$ vaut $7$ pour $6$ issues, d'après la question précédente : le joueur reçoit alors $6\times 15=90$ euros.
- La somme $S$ vaut $2$ seulement pour l'issue $(1\,;\,1)$, et $12$ seulement pour l'issue $(6\,;\,6)$ : cela représente $2$ issues, pour lesquelles le joueur reçoit $2\times 9=18$ euros.
- Pour les $36-6-2=28$ autres issues, il ne reçoit rien.

Au total, sur ces $36$ parties, le joueur reçoit donc $90+18=108$ euros, soit en moyenne $3$ euros par partie. Il a payé $36$ mises, soit $36m$ euros. Le jeu est équitable lorsque :
$$36m=108 \iff m=\dfrac{108}{36}=3.$$
La mise qui rend le jeu équitable est donc $m=3$ euros.`,
          skills: ["Jeu équitable", "Deux dés", "Fréquences"],
        },
        {
          id: "5",
          label: "5.",
          prompt: r`On tire une carte au hasard dans un jeu de $32$ cartes, composé de $8$ cœurs, $8$ carreaux, $8$ piques et $8$ trèfles, chaque couleur comportant un roi. Calculer la probabilité d'obtenir un roi ou un cœur. On donnera la réponse sous forme de fraction irréductible.`,
          answer: { type: "numeric", value: 11 / 32 },
          points: 1,
          solution: r`Le tirage se fait au hasard parmi $32$ cartes, donc les $32$ issues sont équiprobables. Notons $R$ l'événement « la carte tirée est un roi » et $C$ l'événement « la carte tirée est un cœur ».

- Il y a $4$ rois dans le jeu (un par couleur), donc $4$ issues réalisent $R$.
- Il y a $8$ cœurs, donc $8$ issues réalisent $C$.
- L'événement $R\cap C$ est réalisé par la seule carte qui est à la fois un roi et un cœur, le roi de cœur : $1$ issue.

Une carte qui est un roi ou un cœur réalise $R\cup C$. En évitant de compter deux fois le roi de cœur :
$$\operatorname{Card}(R\cup C)=\operatorname{Card}(R)+\operatorname{Card}(C)-\operatorname{Card}(R\cap C)=4+8-1=11.$$
La probabilité cherchée est donc :
$$P(R\cup C)=\dfrac{11}{32}.$$
Comme $11$ est premier et ne divise pas $32$, la fraction est irréductible. La réponse est $\dfrac{11}{32}$ (environ $0{,}344$).`,
          skills: ["Probabilités", "Cartes", "Réunion d'événements"],
        },
      ],
    },
  ],
};
