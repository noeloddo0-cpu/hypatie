import type { Exam } from "../../../types";

const r = String.raw;

/**
 * Devoir type LLG / Henry-IV — Logique et démonstration n°2.
 * Trois exercices (11 questions) : ensembles, intervalles et équivalences ;
 * réciproque, contraposée et conditions ; raisonnement par l'absurde et disjonction de cas.
 */
const exam: Exam = {
  id: "llg-1re-logique-2",
  levelId: "premiere",
  chapterId: "1re-logique",
  title: "Devoir type LLG / Henry-IV — Logique et démonstration (1re spé) n°2",
  kind: "grand",
  durationMin: 105,
  description:
    "Trois exercices et onze questions notées séparément, type grands lycées (LLG, Henry-IV) : ensembles, intervalles et équivalences logiques ; réciproque, contraposée et conditions ; raisonnement par l'absurde et disjonction de cas. Sujet original, non officiel.",
  questions: [],
  calculator: "none",
  tags: [
    "Type LLG / Henry-IV",
    "Sujet original",
    "Ensembles et intervalles",
    "Réciproque et contraposée",
    "Raisonnement par l'absurde",
    "Disjonction de cas",
  ],
  paper: [
    // -------------------------------------------------------------------------
    // Exercice 1 — Ensembles, intervalles et équivalences
    // -------------------------------------------------------------------------
    {
      id: "ex1",
      title: "Exercice 1 — Ensembles, intervalles et équivalences",
      statement: r`Dans cet exercice, on travaille dans $\mathbb{R}$. On considère les deux ensembles
$$A=\bigl\{\,x\in\mathbb{R} \;\big|\; |x-1|<3\,\bigr\}
\qquad\text{et}\qquad
B=\bigl\{\,x\in\mathbb{R} \;\big|\; x^2-4x-5<0\,\bigr\}.$$
On rappelle que le complémentaire de $A$ dans $\mathbb{R}$, noté $\mathbb{R}\setminus A$, est l'ensemble des réels qui n'appartiennent pas à $A$.`,
      questions: [
        {
          id: "1",
          label: "1.",
          prompt: r`Quelle est l'écriture sous forme d'intervalle des ensembles $A$ et $B$ ?`,
          options: [
            r`$A=\left]-2\,;4\right[$ et $B=\left]-1\,;5\right[$`,
            r`$A=\left]-3\,;3\right[$ et $B=\left]-1\,;5\right[$`,
            r`$A=\left]-2\,;4\right[$ et $B=\left]-5\,;1\right[$`,
            r`$A=\left]-4\,;2\right[$ et $B=\left]-1\,;5\right[$`,
          ],
          answer: { type: "qcm", correct: [0] },
          points: 1.5,
          solution: r`Commençons par $A$. Pour tout réel $x$,
$$|x-1|<3 \iff -3<x-1<3 \iff -2<x<4.$$
Ainsi $A=\left]-2\,;4\right[$.

Pour $B$, on remarque que $x^2-4x-5$ est un trinôme du second degré. On cherche ses racines : le discriminant vaut
$$\Delta=(-4)^2-4\times 1\times(-5)=16+20=36=6^2.$$
Les racines sont donc
$$x_1=\frac{4-6}{2}=-1 \qquad\text{et}\qquad x_2=\frac{4+6}{2}=5.$$
On peut alors factoriser : $x^2-4x-5=(x+1)(x-5)$. Comme le coefficient de $x^2$ est $1>0$, le trinôme est strictement négatif entre ses racines, d'où
$$x^2-4x-5<0 \iff -1<x<5.$$
Ainsi $B=\left]-1\,;5\right[$.

La bonne réponse est la première proposition : $A=\left]-2\,;4\right[$ et $B=\left]-1\,;5\right[$.
Les autres propositions correspondent à des erreurs de calcul : oublier le décalage de $1$ dans $|x-1|<3$ donne $\left]-3\,;3\right[$ ; une erreur de signe dans la factorisation donne $\left]-5\,;1\right[$ ; inverser l'ordre de $1$ et $3$ donne $\left]-4\,;2\right[$.`,
          skills: ["Valeur absolue", "Second degré", "Intervalle"],
        },
        {
          id: "2",
          label: "2.",
          prompt: r`Parmi les cinq affirmations suivantes, lesquelles sont vraies ?`,
          options: [
            r`$A\cap B=\left]-1\,;4\right[$`,
            r`$A\cup B=\left]-2\,;5\right[$`,
            r`$A\cap B=\left[-1\,;4\right]$`,
            r`$\mathbb{R}\setminus A=\left]-\infty\,;-2\right]\cup\left[4\,;+\infty\right[$`,
            r`$A\subset B$`,
          ],
          answer: { type: "multi", correct: [0, 1, 3] },
          points: 2,
          solution: r`On a $A=\left]-2\,;4\right[$ et $B=\left]-1\,;5\right[$.
- Pour l'intersection, $x\in A\cap B$ signifie que $-2<x<4$ et que $-1<x<5$, ce qui équivaut à $-1<x<4$. Donc
$$A\cap B=\left]-1\,;4\right[.$$
La première affirmation est vraie et la troisième est fausse : les bornes $-1$ et $4$ sont exclues de $A\cap B$, car $4\notin A$.
- Pour la réunion, $x\in A\cup B$ signifie que $-2<x<4$ ou que $-1<x<5$. Or tout réel strictement compris entre $-1$ et $4$ vérifie les deux conditions, les réels de $\left]-2\,;-1\right]$ vérifient la première et ceux de $\left[4\,;5\right[$ vérifient la seconde : finalement
$$A\cup B=\left]-2\,;5\right[.$$
La deuxième affirmation est vraie.
- Le complémentaire de $A$ est formé des réels $x$ tels que $|x-1|\geqslant 3$, c'est-à-dire $x-1\geqslant 3$ ou $x-1\leqslant -3$, soit $x\geqslant 4$ ou $x\leqslant -2$. Donc
$$\mathbb{R}\setminus A=\left]-\infty\,;-2\right]\cup\left[4\,;+\infty\right[.$$
La quatrième affirmation est vraie.
- Enfin $A\subset B$ serait vrai si tout élément de $A$ appartenait à $B$. Or $-1{,}5\in A$ (car $|-1{,}5-1|=2{,}5<3$) mais $-1{,}5\notin B$ (car $-1{,}5<-1$). La cinquième affirmation est fausse.

Les affirmations vraies sont la première, la deuxième et la quatrième.`,
          skills: ["Intersection", "Réunion", "Complémentaire", "Contre-exemple"],
        },
        {
          id: "3",
          label: "3.",
          prompt: r`Combien y a-t-il d'entiers relatifs appartenant à $A\cap B$ ?`,
          answer: { type: "numeric", value: 4, tolerance: 0 },
          points: 1.5,
          solution: r`D'après la question précédente, $A\cap B=\left]-1\,;4\right[$. Les entiers relatifs $x$ tels que $-1<x<4$ sont
$$x=0,\quad x=1,\quad x=2\quad\text{et}\quad x=3.$$
Les bornes $-1$ et $4$ sont exclues de l'intervalle ouvert, donc ne conviennent pas. Il y a ainsi exactement $4$ entiers relatifs dans $A\cap B$.

On peut le vérifier directement : $0\in A$ car $|0-1|=1<3$ et $0\in B$ car $0-0-5=-5<0$ ; de même pour $1,2,3$ ; en revanche $-1\notin B$ car $(-1)^2-4(-1)-5=1+4-5=0$ n'est pas strictement négatif, et $4\notin A$ car $|4-1|=3$ n'est pas strictement inférieur à $3$.`,
          skills: ["Intervalle", "Entiers relatifs", "Appartenance"],
        },
        {
          id: "4",
          label: "4.",
          prompt: r`Pour tout réel $m>0$, on note $I_m$ l'ensemble des réels $x$ tels que $|x-1|<m$. Exprimer en fonction de $m$ la borne supérieure de l'intervalle $I_m$.`,
          answer: { type: "expression", expected: "1+m", variable: "m" },
          points: 1.5,
          solution: r`Soit $m>0$ et $x\in\mathbb{R}$. L'inéquation $|x-1|<m$ équivaut à
$$-m<x-1<m \iff 1-m<x<1+m.$$
Ainsi
$$I_m=\left]1-m\,;1+m\right[.$$
L'intervalle $I_m$ est non vide car $m>0$ (par exemple $x=1$ vérifie $|1-1|=0<m$). Sa borne supérieure, c'est-à-dire sa plus petite majoration, est l'extrémité droite de l'intervalle :
$$1+m.$$
On vérifie que pour $m=3$, on retrouve $I_3=\left]-2\,;4\right[=A$ et la borne supérieure $1+3=4$.`,
          skills: ["Valeur absolue", "Intervalle", "Borne supérieure"],
        },
      ],
    },
    // -------------------------------------------------------------------------
    // Exercice 2 — Réciproque, contraposée et conditions
    // -------------------------------------------------------------------------
    {
      id: "ex2",
      title: "Exercice 2 — Réciproque, contraposée et conditions",
      statement: r`On rappelle que, pour des propositions $P$ et $Q$, l'implication $P\Rightarrow Q$ est fausse uniquement lorsque $P$ est vraie et $Q$ fausse ; sa réciproque est $Q\Rightarrow P$ et sa contraposée est $\neg Q\Rightarrow\neg P$. Pour $x\in\mathbb{R}$, on pose
$$f(x)=x^2-2x.$$
Dans cet exercice, on étudie des implications et des équivalences portant sur des réels ou sur des entiers naturels.`,
      questions: [
        {
          id: "5",
          label: "5.",
          prompt: r`Parmi les implications suivantes, laquelle est vraie pour tout réel $x$ ?`,
          options: [
            r`$x^2=9 \Rightarrow x=3$`,
            r`$x\geqslant 3 \Rightarrow x^2\geqslant 9$`,
            r`$x^2\geqslant 9 \Rightarrow x\geqslant 3$`,
            r`$|x|\geqslant 3 \Rightarrow x\geqslant 3$`,
          ],
          answer: { type: "qcm", correct: [1] },
          points: 1.5,
          solution: r`Testons chaque implication.
- « $x^2=9 \Rightarrow x=3$ » est fausse : $x=-3$ vérifie $x^2=9$ mais pas $x=3$. L'implication est réfutée par le contre-exemple $x=-3$, qui satisfait bien l'hypothèse.
- « $x\geqslant 3 \Rightarrow x^2\geqslant 9$ » est vraie : si $x\geqslant 3$, alors $x$ et $3$ sont positifs et, en multipliant l'inégalité $x\geqslant 3$ par $x\geqslant 3>0$, on obtient $x^2\geqslant 3x\geqslant 9$. Plus simplement, la fonction carré est croissante sur $\left[0\,;+\infty\right[$, donc $x\geqslant 3\Rightarrow x^2\geqslant 3^2=9$.
- « $x^2\geqslant 9 \Rightarrow x\geqslant 3$ » est fausse : $x=-4$ vérifie $x^2=16\geqslant 9$ mais pas $x\geqslant 3$.
- « $|x|\geqslant 3 \Rightarrow x\geqslant 3$ » est fausse : $x=-5$ vérifie $|x|=5\geqslant 3$ mais pas $x\geqslant 3$.

La seule implication vraie pour tout réel $x$ est donc la deuxième. On remarque que la troisième est la réciproque de la deuxième : une implication vraie n'entraîne pas la véracité de sa réciproque.`,
          skills: ["Implication", "Réciproque", "Contre-exemple"],
        },
        {
          id: "6",
          label: "6.",
          prompt: r`Pour tout entier naturel $n$, parmi les cinq équivalences suivantes, lesquelles sont vraies ?`,
          options: [
            r`« $n^2$ est pair » $\Leftrightarrow$ « $n$ est pair »`,
            r`« $n$ est divisible par $6$ » $\Leftrightarrow$ « $n$ est divisible par $2$ et par $3$ »`,
            r`« $n$ est divisible par $4$ » $\Leftrightarrow$ « $n$ est pair »`,
            r`« $n$ est impair » $\Leftrightarrow$ « $n^2$ est impair »`,
            r`« $n^2$ est divisible par $9$ » $\Leftrightarrow$ « $n$ est divisible par $9$ »`,
          ],
          answer: { type: "multi", correct: [0, 1, 3] },
          points: 2,
          solution: r`Analysons chaque équivalence.
- « $n^2$ est pair » $\Leftrightarrow$ « $n$ est pair » : c'est vrai. Si $n$ est pair, $n=2k$ donne $n^2=4k^2=2(2k^2)$, pair. Réciproquement, on raisonne par contraposée : si $n$ est impair, $n=2k+1$, alors
$$n^2=4k^2+4k+1=2(2k^2+2k)+1$$
est impair, donc $n^2$ n'est pas pair.
- « $n$ divisible par $6$ » $\Leftrightarrow$ « $n$ divisible par $2$ et par $3$ » : c'est vrai. Si $6\mid n$, alors $n=6k=2(3k)=3(2k)$ est divisible par $2$ et par $3$. Réciproquement, si $2\mid n$ et $3\mid n$, comme $2$ et $3$ sont premiers entre eux, le théorème de Gauss (ou la décomposition en facteurs premiers) donne $6\mid n$.
- « $n$ divisible par $4$ » $\Leftrightarrow$ « $n$ pair » : c'est faux. Le sens $\Rightarrow$ est vrai, mais $n=2$ est pair sans être divisible par $4$.
- « $n$ impair » $\Leftrightarrow$ « $n^2$ impair » : c'est vrai, c'est l'équivalence dont la première a été démontrée par contraposée (les deux implications sont vraies).
- « $n^2$ divisible par $9$ » $\Leftrightarrow$ « $n$ divisible par $9$ » : c'est faux. Pour $n=3$, $n^2=9$ est divisible par $9$ alors que $3$ n'est pas divisible par $9$. Le bon énoncé serait : $9\mid n^2\Leftrightarrow 3\mid n$.

Les équivalences vraies sont la première, la deuxième et la quatrième.`,
          skills: ["Équivalence", "Parité", "Divisibilité", "Contraposée"],
        },
        {
          id: "7",
          label: "7.",
          prompt: r`Combien y a-t-il d'entiers $n\in\{1,2,\dots,200\}$ pour lesquels l'équivalence
$$\text{« } n^2 \text{ est pair »} \Leftrightarrow \text{« } n \text{ est divisible par } 4 \text{ »}$$
est fausse ?`,
          answer: { type: "numeric", value: 50, tolerance: 0 },
          points: 2,
          solution: r`Notons $P(n)$ : « $n^2$ est pair » et $Q(n)$ : « $4$ divise $n$ ». L'équivalence $P(n)\Leftrightarrow Q(n)$ est fausse exactement lorsque $P(n)$ et $Q(n)$ ont des valeurs de vérité différentes.

D'après la question précédente, $P(n)$ est vraie si et seulement si $n$ est pair. Distinguons donc trois cas selon la parité de $n$ :
- si $n$ est impair, alors $n^2$ est impair : $P(n)$ est fausse ; et $n$ n'est pas divisible par $4$ : $Q(n)$ est fausse aussi. Les deux propositions ont la même valeur de vérité, l'équivalence est vraie ;
- si $n$ est pair et divisible par $4$, alors $P(n)$ est vraie et $Q(n)$ est vraie : l'équivalence est vraie ;
- si $n$ est pair sans être divisible par $4$, alors $P(n)$ est vraie et $Q(n)$ est fausse : l'équivalence est fausse.

Il faut donc compter les entiers $n\in\{1,\dots,200\}$ pairs et non divisibles par $4$, c'est-à-dire les entiers de la forme $n=4k+2$. Ils sont donnés par $k=0,1,\dots,49$ :
$$2,\;6,\;10,\;\dots,\;198.$$
Il y en a donc exactement $50$.

Vérification : il y a $100$ entiers pairs dans $\{1,\dots,200\}$, dont $50$ multiples de $4$ ; il reste bien $100-50=50$ entiers pairs non multiples de $4$.`,
          skills: ["Équivalence", "Parité", "Dénombrement"],
        },
        {
          id: "8",
          label: "8.",
          prompt: r`Exprimer $f(x)+1$ sous la forme d'un carré en fonction de $x$, où $f(x)=x^2-2x$.`,
          answer: { type: "expression", expected: "(x-1)^2", variable: "x" },
          points: 1.5,
          solution: r`On reconnaît le début d'une identité remarquable. Pour tout réel $x$,
$$f(x)+1=x^2-2x+1.$$
Or, pour tous réels $a$ et $b$, $(a-b)^2=a^2-2ab+b^2$. En prenant $a=x$ et $b=1$, on obtient
$$(x-1)^2=x^2-2x+1=f(x)+1.$$
Ainsi, pour tout réel $x$,
$$f(x)+1=(x-1)^2.$$
On en déduit que $f(x)+1\geqslant 0$ pour tout réel $x$, c'est-à-dire $f(x)\geqslant -1$, avec égalité si et seulement si $x-1=0$, soit $x=1$. Cette identité fournit donc une démonstration directe de l'inégalité $f(x)\geqslant -1$ pour tout réel $x$.`,
          skills: ["Identité remarquable", "Forme canonique", "Égalité de fonctions"],
        },
      ],
    },
    // -------------------------------------------------------------------------
    // Exercice 3 — Raisonnement par l'absurde et disjonction de cas
    // -------------------------------------------------------------------------
    {
      id: "ex3",
      title: "Exercice 3 — Raisonnement par l'absurde et disjonction de cas",
      statement: r`On rappelle qu'un nombre réel est dit rationnel s'il peut s'écrire sous la forme $\dfrac{p}{q}$ avec $p\in\mathbb{Z}$ et $q\in\mathbb{N}^*$. On rappelle aussi que deux entiers sont dits premiers entre eux lorsque leur seul diviseur commun positif est $1$. On se propose de démontrer que $\sqrt{3}$ est irrationnel, puis d'étudier quelques conséquences. On suppose par l'absurde que $\sqrt{3}$ est rationnel : il s'écrit alors
$$\sqrt{3}=\frac{p}{q},$$
où $p\in\mathbb{Z}$, $q\in\mathbb{N}^*$ et $p$, $q$ sont premiers entre eux.`,
      questions: [
        {
          id: "9",
          label: "9.",
          prompt: r`Dans l'hypothèse ci-dessus, on a $p^2=3q^2$. Parmi les cinq affirmations suivantes, lesquelles sont vraies ?`,
          options: [
            r`$3$ divise $p^2$, donc $3$ divise $p$.`,
            r`En écrivant $p=3k$ avec $k\in\mathbb{Z}$, on obtient $q^2=3k^2$, donc $3$ divise $q$.`,
            r`$p$ et $q$ sont tous deux divisibles par $3$, ce qui contredit le fait que $p$ et $q$ sont premiers entre eux.`,
            r`On obtient que $p$ est impair et $q$ pair, sans aucune contradiction.`,
            r`Cette contradiction prouve que $\sqrt{3}$ est un entier naturel.`,
          ],
          answer: { type: "multi", correct: [0, 1, 2] },
          points: 2,
          solution: r`En élevant au carré l'égalité $\sqrt{3}=\dfrac{p}{q}$, on obtient $3=\dfrac{p^2}{q^2}$, donc $p^2=3q^2$.

- Comme $p^2=3q^2$, le nombre $p^2$ est divisible par $3$. Montrons que $3$ divise alors $p$. Écrivons la division euclidienne de $p$ par $3$ : $p=3k+r$ avec $r\in\{0,1,2\}$. Alors
$$p^2=9k^2+6kr+r^2\equiv r^2\pmod 3.$$
Or $r^2$ vaut $0$, $1$ ou $4\equiv 1\pmod 3$ : $p^2$ est divisible par $3$ si et seulement si $r=0$, c'est-à-dire si $3$ divise $p$. La première affirmation est vraie.
- Il existe donc $k\in\mathbb{Z}$ tel que $p=3k$. En remplaçant dans $p^2=3q^2$ :
$$9k^2=3q^2 \iff q^2=3k^2.$$
Par le même raisonnement, $3$ divise $q$. La deuxième affirmation est vraie.
- Ainsi $3$ divise $p$ et $3$ divise $q$, donc $p$ et $q$ ont pour diviseur commun $3>1$, ce qui contredit l'hypothèse selon laquelle $p$ et $q$ sont premiers entre eux. La troisième affirmation est vraie.
- La quatrième affirmation est fausse : le raisonnement ne donne pas $p$ impair, et il aboutit bien à une contradiction.
- La cinquième affirmation est fausse : la contradiction obtenue montre que l'hypothèse « $\sqrt{3}$ est rationnel » est fausse, donc que $\sqrt{3}$ n'est pas rationnel ; elle ne dit rien sur le fait que $\sqrt{3}$ serait entier (et d'ailleurs $1<\sqrt{3}<2$).

En conclusion, l'hypothèse conduit à une contradiction : $\sqrt{3}$ n'est pas rationnel.

Les affirmations vraies sont la première, la deuxième et la troisième.`,
          skills: ["Raisonnement par l'absurde", "Divisibilité par 3", "Nombres premiers entre eux"],
        },
        {
          id: "10",
          label: "10.",
          prompt: r`Combien y a-t-il d'entiers $n\in\{2,3,\dots,50\}$ tels que $\sqrt{n}$ soit irrationnel ?`,
          answer: { type: "numeric", value: 43, tolerance: 0 },
          points: 2.5,
          solution: r`Commençons par caractériser les entiers $n$ dont la racine carrée est rationnelle. Supposons que $\sqrt{n}=\dfrac{p}{q}$ avec $p\in\mathbb{Z}$, $q\in\mathbb{N}^*$ et $\mathrm{pgcd}(p,q)=1$. Alors $n=\dfrac{p^2}{q^2}$, donc $nq^2=p^2$. Comme $q^2$ divise $p^2$ et que $p$ et $q$ sont premiers entre eux, on a $q=1$ (tout facteur premier de $q$ diviserait $p^2$, donc $p$, ce qui est impossible). Ainsi $\sqrt{n}=p$ est un entier, et $n=p^2$ est un carré parfait.

Réciproquement, si $n=k^2$ avec $k\in\mathbb{N}^*$, alors $\sqrt{n}=k$ est entier, donc rationnel.

Ainsi, pour $n\in\mathbb{N}^*$, $\sqrt{n}$ est rationnel si et seulement si $n$ est un carré parfait. Dans l'ensemble $\{2,3,\dots,50\}$, qui contient $50-2+1=49$ entiers, les carrés parfaits sont
$$4=2^2,\quad 9=3^2,\quad 16=4^2,\quad 25=5^2,\quad 36=6^2,\quad 49=7^2,$$
soit $6$ entiers ($1=1^2$ n'appartient pas à l'ensemble considéré). Il y a donc
$$49-6=43$$
entiers $n\in\{2,\dots,50\}$ tels que $\sqrt{n}$ soit irrationnel.`,
          skills: ["Racine carrée", "Raisonnement par l'absurde", "Carrés parfaits", "Dénombrement"],
        },
        {
          id: "11",
          label: "11.",
          prompt: r`Résoudre dans $\mathbb{R}$ l'inéquation
$$|x-2|+|x+3|\leqslant 5.$$
L'ensemble des solutions est un intervalle $[a\,;b]$. Donner la valeur de $b-a$.`,
          answer: { type: "numeric", value: 5, tolerance: 0 },
          points: 2,
          solution: r`On procède par disjonction de cas, en s'appuyant sur les valeurs qui annulent les expressions entre valeurs absolues : $-3$ et $2$.

- **Cas $x\leqslant -3$.** Alors $x-2\leqslant 0$ et $x+3\leqslant 0$, donc
$$|x-2|+|x+3|=(2-x)+(-x-3)=-2x-1.$$
L'inéquation devient $-2x-1\leqslant 5$, soit $-2x\leqslant 6$, c'est-à-dire $x\geqslant -3$. Avec l'hypothèse $x\leqslant -3$, on obtient $x=-3$.
- **Cas $-3\leqslant x\leqslant 2$.** Alors $x-2\leqslant 0$ et $x+3\geqslant 0$, donc
$$|x-2|+|x+3|=(2-x)+(x+3)=5.$$
L'inéquation $5\leqslant 5$ est toujours vraie : tout réel $x\in[-3\,;2]$ est solution.
- **Cas $x\geqslant 2$.** Alors $x-2\geqslant 0$ et $x+3\geqslant 0$, donc
$$|x-2|+|x+3|=(x-2)+(x+3)=2x+1.$$
L'inéquation devient $2x+1\leqslant 5$, soit $x\leqslant 2$. Avec l'hypothèse $x\geqslant 2$, on obtient $x=2$.

En réunissant les trois cas, l'ensemble des solutions est $[-3\,;2]$. On a donc $a=-3$ et $b=2$, d'où
$$b-a=2-(-3)=5.$$

Interprétation géométrique : $|x-2|+|x+3|$ est la somme des distances de $x$ aux points d'abscisses $2$ et $-3$. La distance entre ces deux points vaut $5$, et la somme des distances est égale à $5$ exactement lorsque $x$ appartient au segment $[-3\,;2]$ (inégalité triangulaire).`,
          skills: ["Valeur absolue", "Disjonction de cas", "Inéquation", "Intervalle"],
        },
      ],
    },
  ],
};

export default exam;
