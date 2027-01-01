import type { Exam } from "../../../types";

const r = String.raw;

/**
 * Devoir type LLG / Henry-IV — Logique et démonstration n°4.
 * Trois exercices (13 questions) : second degré et lecture logique d'énoncés quantifiés
 * (réinvestissement du chapitre Second degré) ; suite et quantification ; problème long
 * sur la comparaison de x et de 1/x.
 */
const exam: Exam = {
  id: "llg-1re-logique-4",
  levelId: "premiere",
  chapterId: "1re-logique",
  title: "Devoir type LLG / Henry-IV — Logique et démonstration (1re spé) n°4",
  kind: "grand",
  durationMin: 135,
  description:
    "Trois exercices et treize questions notées séparément, type grands lycées (LLG, Henry-IV) : second degré et lecture logique d'énoncés quantifiés, suite et quantification, problème de synthèse sur la comparaison de x et de 1/x. Sujet original, non officiel.",
  questions: [],
  calculator: "none",
  tags: [
    "Type LLG / Henry-IV",
    "Sujet original",
    "Second degré",
    "Suites",
    "Quantificateurs",
    "Disjonction de cas",
  ],
  paper: [
    // -------------------------------------------------------------------------
    // Exercice 1 — Second degré et lecture logique d'énoncés quantifiés
    // -------------------------------------------------------------------------
    {
      id: "ex1",
      title: "Exercice 1 — Second degré et lecture logique d'énoncés quantifiés",
      statement: r`On considère la fonction polynôme du second degré $f$ définie sur $\mathbb{R}$ par
$$f(x)=-x^2+4x-1.$$
On note $\mathcal{P}$ sa courbe représentative dans un repère orthonormé du plan. Dans cet exercice, on réinvestit l'étude du trinôme du second degré (forme canonique, discriminant, signe) pour décider de la vérité d'énoncés quantifiés portant sur $f$.`,
      questions: [
        {
          id: "1",
          label: "1.",
          prompt: r`Parmi les quatre équivalences suivantes, laquelle est vraie pour tout réel $x$ ?`,
          options: [
            r`$f(x)\leqslant 2 \iff \bigl(x\leqslant 1 \text{ ou } x\geqslant 3\bigr)$`,
            r`$f(x)\leqslant 2 \iff 1\leqslant x\leqslant 3$`,
            r`$f(x)\leqslant 2 \iff \bigl(x\leqslant -3 \text{ ou } x\geqslant -1\bigr)$`,
            r`$f(x)\leqslant 2 \iff x\in\mathbb{R}$`,
          ],
          answer: { type: "qcm", correct: [0] },
          points: 1.5,
          solution: r`Transformons l'inéquation par équivalences successives. Pour tout réel $x$,
$$f(x)\leqslant 2 \iff -x^2+4x-1\leqslant 2 \iff -x^2+4x-3\leqslant 0.$$
En multipliant par $-1$, qui est strictement négatif, on renverse l'inégalité :
$$-x^2+4x-3\leqslant 0 \iff x^2-4x+3\geqslant 0.$$
Or $x^2-4x+3$ a pour racines $1$ et $3$ (on vérifie $1-4+3=0$ et $9-12+3=0$), donc
$$x^2-4x+3=(x-1)(x-3).$$
Un tableau de signes montre que ce produit est positif ou nul à l'extérieur des racines :
$$(x-1)(x-3)\geqslant 0 \iff x\leqslant 1 \text{ ou } x\geqslant 3.$$
Ainsi, pour tout réel $x$,
$$f(x)\leqslant 2 \iff \bigl(x\leqslant 1 \text{ ou } x\geqslant 3\bigr).$$
La bonne réponse est la première proposition. La deuxième correspond à l'intervalle entre les racines, où le produit est négatif ; la troisième utilise des racines erronées ; la quatrième est fausse, par exemple pour $x=2$, où $f(2)=-4+8-1=3>2$.`,
          skills: ["Équivalence", "Second degré", "Signe du trinôme", "Factorisation"],
        },
        {
          id: "2",
          label: "2.",
          prompt: r`Parmi les cinq affirmations suivantes, lesquelles sont vraies ?`,
          options: [
            r`$\forall x\in\mathbb{R},\; f(x)\leqslant 3$`,
            r`$\exists x\in\mathbb{R},\; f(x)=5$`,
            r`L'équation $f(x)=0$ admet exactement deux solutions réelles distinctes.`,
            r`$\forall x\in[0\,;3],\; f(x)\geqslant 0$`,
            r`La fonction $f$ est croissante sur $\mathbb{R}$.`,
          ],
          answer: { type: "multi", correct: [0, 2] },
          points: 2,
          solution: r`Écrivons $f$ sous forme canonique. Pour tout réel $x$,
$$f(x)=-(x^2-4x)-1=-\bigl((x-2)^2-4\bigr)-1=-(x-2)^2+3=3-(x-2)^2.$$
- Pour tout réel $x$, $(x-2)^2\geqslant 0$, donc $f(x)=3-(x-2)^2\leqslant 3$. La première affirmation est vraie (avec égalité en $x=2$).
- Comme $f(x)\leqslant 3$ pour tout réel $x$, l'équation $f(x)=5$ n'a aucune solution : l'affirmation « $\exists x\in\mathbb{R},\; f(x)=5$ » est fausse.
- Calculons le discriminant de $f(x)=0$, c'est-à-dire de $-x^2+4x-1=0$ : ici $a=-1$, $b=4$, $c=-1$, donc
$$\Delta=b^2-4ac=16-4\times(-1)\times(-1)=16-4=12>0.$$
L'équation admet donc exactement deux solutions réelles distinctes, $x=2-\sqrt{3}$ et $x=2+\sqrt{3}$. La troisième affirmation est vraie.
- La quatrième affirmation est fausse : pour $x=0\in[0\,;3]$, on a $f(0)=-1<0$. Un contre-exemple suffit à réfuter une proposition universelle.
- Enfin, $f$ n'est pas croissante sur $\mathbb{R}$ : elle est croissante sur $\left]-\infty\,;2\right]$ et décroissante sur $\left[2\,;+\infty\right[$ d'après la forme canonique (ou le signe de $f'(x)=-2x+4$). Par exemple $f(0)=-1<3=f(2)$ puis $f(4)=-1<3=f(2)$, donc $f$ n'est pas croissante sur $\mathbb{R}$. La cinquième affirmation est fausse.

Les affirmations vraies sont la première et la troisième.`,
          skills: ["Forme canonique", "Discriminant", "Quantificateurs", "Contre-exemple"],
        },
        {
          id: "3",
          label: "3.",
          prompt: r`Résoudre dans $\mathbb{R}$ l'inéquation $f(x)>0$. L'ensemble des solutions est un intervalle $\left]a\,;b\right[$. Donner la valeur exacte de $b-a$.`,
          answer: { type: "numeric", value: 2 * Math.sqrt(3) },
          points: 2,
          solution: r`Comme à la question précédente, l'équation $f(x)=0$ a pour discriminant $\Delta=12>0$ et pour solutions
$$x_1=\frac{-4-\sqrt{12}}{2\times(-1)}=\frac{-4-2\sqrt{3}}{-2}=2+\sqrt{3},$$
$$x_2=\frac{-4+\sqrt{12}}{2\times(-1)}=\frac{-4+2\sqrt{3}}{-2}=2-\sqrt{3}.$$
On peut aussi retrouver ces racines à partir de la forme canonique : $f(x)=0\iff (x-2)^2=3\iff x=2\pm\sqrt{3}$.

Comme le coefficient dominant de $f$ est $-1<0$, le trinôme est positif entre ses racines (la parabole est tournée vers le bas). Ainsi
$$f(x)>0 \iff x\in\left]2-\sqrt{3}\,;2+\sqrt{3}\right[.$$
On a donc $a=2-\sqrt{3}$ et $b=2+\sqrt{3}$, d'où
$$b-a=(2+\sqrt{3})-(2-\sqrt{3})=2\sqrt{3}.$$
La valeur exacte demandée est $2\sqrt{3}$.`,
          skills: ["Inéquation", "Second degré", "Racines", "Intervalle"],
        },
        {
          id: "4",
          label: "4.",
          prompt: r`Pour tout réel $m$, on considère l'équation $f(x)=m$. Combien y a-t-il d'entiers $m\in\{-5,-4,\dots,4,5\}$ pour lesquels cette équation admet exactement deux solutions réelles distinctes ?`,
          answer: { type: "numeric", value: 8, tolerance: 0 },
          points: 1.5,
          solution: r`L'équation $f(x)=m$ s'écrit
$$-x^2+4x-1=m \iff x^2-4x+(m+1)=0.$$
C'est une équation du second degré de coefficient dominant $1\neq 0$, de discriminant
$$\Delta=(-4)^2-4\times 1\times(m+1)=16-4m-4=12-4m=4(3-m).$$
Elle admet exactement deux solutions réelles distinctes si et seulement si $\Delta>0$, c'est-à-dire
$$12-4m>0 \iff m<3.$$
(On retrouve le fait que le maximum de $f$ vaut $3$ : la droite d'équation $y=m$ coupe la parabole en deux points si et seulement si elle est située strictement en dessous du sommet.)

Les entiers $m\in\{-5,\dots,5\}$ tels que $m<3$ sont
$$-5,-4,-3,-2,-1,0,1,2,$$
soit $8$ entiers. Pour $m=3$, l'équation devient $-(x-2)^2=0$ et admet une seule solution double $x=2$. Le nombre demandé est $8$.`,
          skills: ["Discriminant", "Paramètre", "Nombre de solutions", "Dénombrement"],
        },
      ],
    },
    // -------------------------------------------------------------------------
    // Exercice 2 — Suite et quantification
    // -------------------------------------------------------------------------
    {
      id: "ex2",
      title: "Exercice 2 — Suite et quantification",
      statement: r`On considère la suite $(u_n)$ définie pour tout entier naturel $n$ par
$$u_n=n^2+3n+2.$$
On remarque que $u_n=(n+1)(n+2)$, produit de deux entiers consécutifs. Dans cet exercice, on combine l'étude de cette suite (calcul de termes, variations) et le maniement des quantificateurs $\forall$ et $\exists$.`,
      questions: [
        {
          id: "5",
          label: "5.",
          prompt: r`Déterminer le plus petit entier naturel $n$ tel que $u_n>1000$.`,
          answer: { type: "numeric", value: 31, tolerance: 0 },
          points: 1.5,
          solution: r`Étudions les variations de la suite. Pour tout entier naturel $n$,
$$u_{n+1}-u_n=\bigl((n+1)^2+3(n+1)+2\bigr)-\bigl(n^2+3n+2\bigr)=(n^2+2n+1+3n+3+2)-(n^2+3n+2)=2n+4.$$
Comme $2n+4>0$ pour tout $n\in\mathbb{N}$, la suite $(u_n)$ est strictement croissante. On peut donc chercher le premier terme dépassant $1000$ en calculant les valeurs autour de $n=30$.
- Pour $n=30$ : $u_{30}=30^2+3\times 30+2=900+90+2=992$.
- Pour $n=31$ : $u_{31}=31^2+3\times 31+2=961+93+2=1056$.

Comme $992<1000<1056$ et que la suite est strictement croissante, $u_n\leqslant 992<1000$ pour tout $n\leqslant 30$, et $u_n\geqslant 1056>1000$ pour tout $n\geqslant 31$. Le plus petit entier naturel $n$ tel que $u_n>1000$ est donc
$$n=31.$$

On peut aussi encadrer : $u_n=(n+1)(n+2)>1000$ équivaut approximativement à $n+1>31{,}6$, et la vérification directe tranche entre $30$ et $31$.`,
          skills: ["Suite", "Variations", "Inégalité", "Recherche de seuil"],
        },
        {
          id: "6",
          label: "6.",
          prompt: r`Parmi les quatre propositions suivantes, laquelle est vraie ?`,
          options: [
            r`$\forall n\in\mathbb{N},\; u_n \text{ est pair}$`,
            r`$\forall n\in\mathbb{N},\; u_n \text{ est divisible par } 4$`,
            r`$\exists n\in\mathbb{N},\; u_n \text{ est impair}$`,
            r`$\forall n\in\mathbb{N},\; u_n\leqslant n^2$`,
          ],
          answer: { type: "qcm", correct: [0] },
          points: 1.5,
          solution: r`Rappelons que $u_n=(n+1)(n+2)$ est le produit de deux entiers consécutifs.
- Parmi deux entiers consécutifs, l'un est toujours pair : si $n+1$ est pair, le produit est pair ; si $n+1$ est impair, alors $n+2$ est pair. Donc, pour tout $n\in\mathbb{N}$, $u_n$ est pair. La première proposition est vraie.
- La deuxième est fausse : pour $n=1$, $u_1=2\times 3=6$ n'est pas divisible par $4$.
- La troisième est fausse : puisque $u_n$ est pair pour tout $n$, aucun terme n'est impair.
- La quatrième est fausse : $u_n-n^2=3n+2>0$ pour tout entier naturel $n$, donc $u_n>n^2$ pour tout $n$. Par exemple $u_1=6>1$.

La seule proposition vraie est la première.`,
          skills: ["Quantificateur universel", "Parité", "Contre-exemple", "Produit de deux entiers consécutifs"],
        },
        {
          id: "7",
          label: "7.",
          prompt: r`Combien y a-t-il d'entiers $n\in\{0,1,\dots,50\}$ tels que $4$ divise $u_n$ ?`,
          answer: { type: "numeric", value: 25, tolerance: 0 },
          points: 1.5,
          solution: r`On a $u_n=(n+1)(n+2)$. Étudions la divisibilité par $4$ selon le reste de $n$ modulo $4$, c'est-à-dire en écrivant $n=4q+r$ avec $r\in\{0,1,2,3\}$.
- Si $r=0$ : $n+1\equiv 1$ et $n+2\equiv 2\pmod 4$, donc $u_n\equiv 2\pmod 4$ : $4$ ne divise pas $u_n$. Exemple $u_0=2$.
- Si $r=1$ : $n+1\equiv 2$ et $n+2\equiv 3\pmod 4$, donc $u_n\equiv 6\equiv 2\pmod 4$ : $4$ ne divise pas $u_n$. Exemple $u_1=6$.
- Si $r=2$ : $n+1\equiv 3$ et $n+2\equiv 0\pmod 4$, donc $4$ divise $n+2$, donc $4$ divise $u_n$. Exemple $u_2=12$.
- Si $r=3$ : $n+1\equiv 0$ et $n+2\equiv 1\pmod 4$, donc $4$ divise $n+1$, donc $4$ divise $u_n$. Exemple $u_3=20$.

Ainsi $4$ divise $u_n$ si et seulement si $n\equiv 2$ ou $n\equiv 3\pmod 4$.

Comptons dans $\{0,1,\dots,50\}$ : les entiers congrus à $2$ modulo $4$ sont $2,6,10,\dots,50$, soit $\dfrac{50-2}{4}+1=13$ entiers ; ceux congrus à $3$ modulo $4$ sont $3,7,11,\dots,47$, soit $\dfrac{47-3}{4}+1=12$ entiers. Au total,
$$13+12=25$$
entiers $n$ tels que $4$ divise $u_n$.`,
          skills: ["Divisibilité", "Disjonction de cas", "Dénombrement", "Suite"],
        },
        {
          id: "8",
          label: "8.",
          prompt: r`Pour tout entier naturel $n$, exprimer $u_{n+1}-u_n$ en fonction de $n$.`,
          answer: { type: "expression", expected: "2*n+4", variable: "n" },
          points: 1.5,
          solution: r`Pour tout entier naturel $n$,
$$u_{n+1}=(n+1)^2+3(n+1)+2=n^2+2n+1+3n+3+2=n^2+5n+6,$$
et
$$u_n=n^2+3n+2.$$
Par soustraction,
$$u_{n+1}-u_n=(n^2+5n+6)-(n^2+3n+2)=2n+4.$$
On peut vérifier cette formule directement sur les premiers termes : $u_0=2$, $u_1=6$, donc $u_1-u_0=4=2\times 0+4$ ; $u_2=12$, donc $u_2-u_1=6=2\times 1+4$.

Comme $2n+4>0$ pour tout $n\in\mathbb{N}$, cette expression prouve que la suite $(u_n)$ est strictement croissante. L'expression demandée est $2n+4$.`,
          skills: ["Suite", "Différence", "Expression algébrique", "Variations"],
        },
      ],
    },
    // -------------------------------------------------------------------------
    // Exercice 3 — Problème : comparaison de x et de 1/x
    // -------------------------------------------------------------------------
    {
      id: "ex3",
      title: "Exercice 3 — Problème : comparaison de x et de 1/x",
      statement: r`Pour tout réel $x$ non nul, on considère la proposition
$$A(x) : \quad x\geqslant \frac{1}{x}.$$
L'objectif de ce problème est de déterminer l'ensemble des réels $x\neq 0$ pour lesquels $A(x)$ est vraie, puis d'étudier la fonction $x\mapsto x+\dfrac{1}{x}$ sur $\left]0\,;+\infty\right[$. On rappelle qu'un quotient de réels est défini si et seulement si son dénominateur est non nul, et que son signe s'obtient par la règle des signes appliquée au numérateur et au dénominateur.`,
      questions: [
        {
          id: "9",
          label: "9.",
          prompt: r`Pour tout réel $x\neq 0$, la proposition $A(x)$ équivaut à :`,
          options: [
            r`$x\in\left[-1\,;0\right[\cup\left[1\,;+\infty\right[$`,
            r`$x\in\left]-1\,;0\right[\cup\left]1\,;+\infty\right[$`,
            r`$x\in\left[-1\,;1\right]$`,
            r`$x\in\left]-\infty\,;-1\right]\cup\left]0\,;1\right]$`,
          ],
          answer: { type: "qcm", correct: [0] },
          points: 1.25,
          solution: r`Soit $x\neq 0$. On transforme l'inégalité par équivalences :
$$x\geqslant \frac{1}{x} \iff x-\frac{1}{x}\geqslant 0 \iff \frac{x^2-1}{x}\geqslant 0 \iff \frac{(x-1)(x+1)}{x}\geqslant 0.$$
On peut éviter le tableau de signes en raisonnant par disjonction de cas selon le signe de $x$.
- **Si $x>0$**, en multipliant l'inégalité $x\geqslant \dfrac{1}{x}$ par $x>0$ (qui ne change pas le sens), on obtient $x^2\geqslant 1$, c'est-à-dire $x\geqslant 1$ puisque $x>0$.
- **Si $x<0$**, en multipliant par $x<0$ (qui renverse le sens), on obtient $x^2\leqslant 1$, c'est-à-dire $-1\leqslant x\leqslant 1$ ; comme $x<0$, cela donne $-1\leqslant x<0$.

En réunissant les deux cas,
$$A(x) \iff x\in\left[-1\,;0\right[\cup\left[1\,;+\infty\right[.$$
La bonne réponse est la première proposition. La deuxième oublie que l'égalité est possible en $x=-1$ et en $x=1$ ; la troisième contient $0$ (valeur interdite) ; la quatrième donne l'ensemble des $x$ tels que $x\leqslant \dfrac{1}{x}$, c'est-à-dire l'inégalité renversée.`,
          skills: ["Équivalence", "Inéquation rationnelle", "Signe", "Disjonction de cas"],
        },
        {
          id: "10",
          label: "10.",
          prompt: r`Combien y a-t-il d'entiers relatifs $x\in\{-10,-9,\dots,9,10\}\setminus\{0\}$ tels que $A(x)$ soit vraie ?`,
          answer: { type: "numeric", value: 11, tolerance: 0 },
          points: 1.25,
          solution: r`D'après la question précédente, $A(x)$ est vraie si et seulement si $x\in\left[-1\,;0\right[\cup\left[1\,;+\infty\right[$.

Cherchons les entiers relatifs non nuls de $\{-10,\dots,10\}$ dans cet ensemble.
- Dans $\left[-1\,;0\right[$, le seul entier est $-1$.
- Dans $\left[1\,;+\infty\right[\cap\{-10,\dots,10\}$, on trouve les entiers $1,2,3,\dots,10$, soit $10$ entiers.

Il y a donc $1+10=11$ entiers qui vérifient $A(x)$ : $-1,1,2,\dots,10$.

Vérifions quelques valeurs : pour $x=-1$, $-1\geqslant \dfrac{1}{-1}=-1$ est vrai (il y a égalité) ; pour $x=-2$, $-2\geqslant -\dfrac12$ est faux ; pour $x=1$, $1\geqslant 1$ est vrai ; pour $x=0{,}5$, $0{,}5\geqslant 2$ est faux. Le nombre demandé est $11$.`,
          skills: ["Ensemble de solutions", "Entiers relatifs", "Valeur absolue"],
        },
        {
          id: "11",
          label: "11.",
          prompt: r`Pour tout entier $n\geqslant 1$, parmi les cinq propositions suivantes, lesquelles sont vraies ?`,
          options: [
            r`$\forall n\geqslant 1,\; n+\dfrac{1}{n}\geqslant 2$`,
            r`$\forall n\geqslant 1,\; n+\dfrac{1}{n}>2$`,
            r`$\exists n\geqslant 1,\; n+\dfrac{1}{n}=\dfrac{5}{2}$`,
            r`$\exists n\geqslant 1,\; n+\dfrac{1}{n}=1$`,
            r`$\forall n\geqslant 1,\; n^2+\dfrac{1}{n}\geqslant 2$`,
          ],
          answer: { type: "multi", correct: [0, 2, 4] },
          points: 1.5,
          solution: r`Analysons chaque proposition.
- Pour tout entier $n\geqslant 1$,
$$n+\frac{1}{n}-2=\frac{n^2-2n+1}{n}=\frac{(n-1)^2}{n}\geqslant 0.$$
Donc $n+\dfrac{1}{n}\geqslant 2$ : la première proposition est vraie.
- Pour $n=1$, $n+\dfrac{1}{n}=2$, donc l'inégalité n'est pas stricte : la deuxième proposition est fausse (le contre-exemple $n=1$ la réfute).
- Pour $n=2$, $2+\dfrac{1}{2}=\dfrac{5}{2}$ : la troisième proposition est vraie, le témoin $n=2$ convient.
- Pour tout $n\geqslant 1$, $n+\dfrac{1}{n}\geqslant 2>1$, donc l'équation $n+\dfrac{1}{n}=1$ n'a aucune solution entière : la quatrième proposition est fausse.
- Enfin, montrons que $n^2+\dfrac{1}{n}\geqslant 2$ pour tout $n\geqslant 1$. Si $n=1$, $n^2+\dfrac{1}{n}=2$. Si $n\geqslant 2$, alors $n^2\geqslant 4$, donc $n^2+\dfrac{1}{n}>4\geqslant 2$. La cinquième proposition est vraie.

Les propositions vraies sont la première, la troisième et la cinquième.`,
          skills: ["Quantificateurs", "Inégalité", "Témoin", "Contre-exemple", "Disjonction de cas"],
        },
        {
          id: "12",
          label: "12.",
          prompt: r`Pour tout réel $x>0$, on pose $g(x)=x+\dfrac{4}{x}$. Montrer que $g(x)\geqslant 4$ pour tout $x>0$, puis donner la valeur de $x$ pour laquelle ce minimum est atteint.`,
          answer: { type: "numeric", value: 2, tolerance: 0 },
          points: 1.5,
          solution: r`Soit $x>0$. Calculons $g(x)-4$ et mettons cette expression sous forme de quotient :
$$g(x)-4=x+\frac{4}{x}-4=\frac{x^2-4x+4}{x}=\frac{(x-2)^2}{x}.$$
Comme $x>0$, le dénominateur est strictement positif et le quotient a le signe du numérateur $(x-2)^2$, qui est positif ou nul. Ainsi
$$g(x)-4\geqslant 0, \quad\text{c'est-à-dire}\quad g(x)\geqslant 4.$$
Il y a égalité si et seulement si $(x-2)^2=0$, c'est-à-dire $x=2$. Le minimum de $g$ sur $\left]0\,;+\infty\right[$ vaut donc $4$, et il est atteint pour
$$x=2.$$
On vérifie : $g(2)=2+\dfrac{4}{2}=2+2=4$. On peut aussi appliquer l'inégalité $a+b\geqslant 2\sqrt{ab}$ avec $a=x$ et $b=\dfrac{4}{x}$ : $g(x)\geqslant 2\sqrt{x\times \dfrac{4}{x}}=2\times 2=4$, avec égalité lorsque $x=\dfrac{4}{x}$, soit $x=2$ puisque $x>0$.`,
          skills: ["Inégalité", "Forme canonique", "Minimum", "Égalité"],
        },
        {
          id: "13",
          label: "13.",
          prompt: r`Pour tout réel $x>0$, exprimer $x+\dfrac{1}{x}-2$ sous la forme d'un quotient dont le numérateur est un carré, en fonction de $x$.`,
          answer: { type: "expression", expected: "(x-1)^2/x", variable: "x" },
          points: 1.5,
          solution: r`Soit $x>0$. Réduisons l'expression au même dénominateur :
$$x+\frac{1}{x}-2=\frac{x^2}{x}+\frac{1}{x}-\frac{2x}{x}=\frac{x^2-2x+1}{x}.$$
Or $x^2-2x+1=(x-1)^2$ est une identité remarquable. Donc, pour tout réel $x>0$,
$$x+\frac{1}{x}-2=\frac{(x-1)^2}{x}.$$
Cette écriture montre directement que $x+\dfrac{1}{x}-2\geqslant 0$ pour tout $x>0$, avec égalité si et seulement si $x=1$. L'expression demandée est $\dfrac{(x-1)^2}{x}$.`,
          skills: ["Identité remarquable", "Quotient", "Inégalité", "Expression algébrique"],
        },
      ],
    },
  ],
};

export default exam;
