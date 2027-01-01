import type { Exam } from "../../../types";

const r = String.raw;

/**
 * Devoir type LLG / Henry-IV — Logique et démonstration n°3.
 * Quatre exercices (13 questions) : tables de vérité et lois logiques ; équations
 * avec paramètre et quantification ; parité, contraposée et irrationnalité ; valeur absolue et disjonction de cas.
 */
const exam: Exam = {
  id: "llg-1re-logique-3",
  levelId: "premiere",
  chapterId: "1re-logique",
  title: "Devoir type LLG / Henry-IV — Logique et démonstration (1re spé) n°3",
  kind: "grand",
  durationMin: 120,
  description:
    "Quatre exercices et treize questions notées séparément, type grands lycées (LLG, Henry-IV) : tables de vérité et lois logiques ; équation avec paramètre et quantification ; parité, contraposée et irrationnalité de racine de 2 ; valeur absolue et disjonction de cas. Sujet original, non officiel.",
  questions: [],
  calculator: "none",
  tags: [
    "Type LLG / Henry-IV",
    "Sujet original",
    "Tables de vérité",
    "Équivalence",
    "Raisonnement par l'absurde",
    "Valeur absolue",
  ],
  paper: [
    // -------------------------------------------------------------------------
    // Exercice 1 — Tables de vérité et lois logiques
    // -------------------------------------------------------------------------
    {
      id: "ex1",
      title: "Exercice 1 — Tables de vérité et lois logiques",
      statement: r`Soient $P$, $Q$ et $R$ trois propositions. On rappelle qu'une implication $A\Rightarrow B$ est fausse uniquement lorsque $A$ est vraie et $B$ fausse, et que la négation d'une conjonction est une disjonction (loi de De Morgan). On note $\equiv$ l'équivalence logique : deux propositions sont logiquement équivalentes lorsqu'elles ont la même valeur de vérité pour toutes les valeurs de vérité de $P$, $Q$ et $R$.`,
      questions: [
        {
          id: "1",
          label: "1.",
          prompt: r`Combien y a-t-il de répartitions de valeurs de vérité de $(P,Q,R)$ (parmi les $8$ possibles) pour lesquelles la proposition
$$(P\Rightarrow Q)\land(Q\Rightarrow R)$$
est vraie ?`,
          answer: { type: "numeric", value: 4, tolerance: 0 },
          points: 1.5,
          solution: r`La proposition $(P\Rightarrow Q)\land(Q\Rightarrow R)$ est vraie si et seulement si les deux implications sont vraies simultanément. Distinguons selon la valeur de vérité de $Q$.
- **Si $Q$ est vraie.** Alors $P\Rightarrow Q$ est toujours vraie (la conclusion est vraie). De même, $Q\Rightarrow R$ a la même valeur de vérité que $R$ puisque son hypothèse $Q$ est vraie : elle est vraie si et seulement si $R$ est vraie. Ainsi les répartitions convenables sont $(P,Q,R)=(V,V,V)$ et $(F,V,V)$ : il y en a $2$.
- **Si $Q$ est fausse.** Alors $Q\Rightarrow R$ est toujours vraie (l'hypothèse est fausse). En revanche, $P\Rightarrow Q$ est vraie si et seulement si $P$ est fausse. Les répartitions convenables sont donc $(P,Q,R)=(F,F,V)$ et $(F,F,F)$ : il y en a $2$.

Au total, il y a $2+2=4$ répartitions qui rendent la proposition vraie. On peut aussi raisonner par complémentaire : la proposition est fausse si $(P\Rightarrow Q)$ est fausse (cas $P=V$, $Q=F$, $R$ quelconque : $2$ cas) ou si $(Q\Rightarrow R)$ est fausse (cas $Q=V$, $R=F$, $P$ quelconque : $2$ cas), ces deux éventualités étant disjointes car l'une impose $Q=F$ et l'autre $Q=V$. Il y a donc $8-2-2=4$ répartitions où la proposition est vraie.`,
          skills: ["Table de vérité", "Implication", "Conjonction", "Dénombrement"],
        },
        {
          id: "2",
          label: "2.",
          prompt: r`Quelle est la négation de la proposition
$$\bigl(P\Rightarrow Q\bigr)\land\bigl(R\Rightarrow Q\bigr)\;?$$
Choisir la bonne réponse.`,
          options: [
            r`$(P\land\neg Q)\lor(R\land\neg Q)$`,
            r`$(\neg P\lor Q)\land(\neg R\lor Q)$`,
            r`$(P\land\neg Q)\land(R\land\neg Q)$`,
            r`$(\neg P\Rightarrow\neg Q)\lor(\neg R\Rightarrow\neg Q)$`,
          ],
          answer: { type: "qcm", correct: [0] },
          points: 1.5,
          solution: r`Notons $U$ la proposition $P\Rightarrow Q$ et $V$ la proposition $R\Rightarrow Q$. La négation de $U\land V$ est, d'après la loi de De Morgan,
$$\neg(U\land V)\equiv(\neg U)\lor(\neg V).$$
Or la négation de l'implication $P\Rightarrow Q$ est $P\land\neg Q$ : une implication n'est fausse que si son hypothèse est vraie et sa conclusion fausse. De même, $\neg(R\Rightarrow Q)\equiv R\land\neg Q$. En remplaçant,
$$\neg\bigl((P\Rightarrow Q)\land(R\Rightarrow Q)\bigr)\equiv(P\land\neg Q)\lor(R\land\neg Q).$$
On peut aussi mettre $\neg Q$ en facteur : cette négation équivaut à $(P\lor R)\land\neg Q$, ce qui se lit : « $Q$ est fausse et l'une au moins des hypothèses $P$, $R$ est vraie ».

Analysons les autres propositions :
- la deuxième est la conjonction des implications écrites avec $\lor$, c'est-à-dire $(P\Rightarrow Q)\land(R\Rightarrow Q)$ elle-même ;
- la troisième remplace le « ou » par un « et », ce qui n'est pas la négation d'une conjonction ;
- la quatrième utilise des implications contraposées et n'est pas la négation cherchée.

La bonne réponse est la première proposition.`,
          skills: ["Loi de De Morgan", "Négation", "Implication"],
        },
        {
          id: "3",
          label: "3.",
          prompt: r`Parmi les cinq équivalences logiques suivantes, lesquelles sont vraies quelles que soient les propositions $P$, $Q$ et $R$ ?`,
          options: [
            r`$\bigl(P\Rightarrow(Q\land R)\bigr)\equiv\bigl((P\Rightarrow Q)\land(P\Rightarrow R)\bigr)$`,
            r`$\bigl(P\Rightarrow(Q\lor R)\bigr)\equiv\bigl((P\Rightarrow Q)\lor(P\Rightarrow R)\bigr)$`,
            r`$\bigl((P\lor Q)\Rightarrow R\bigr)\equiv\bigl((P\Rightarrow R)\land(Q\Rightarrow R)\bigr)$`,
            r`$\bigl((P\land Q)\Rightarrow R\bigr)\equiv\bigl((P\Rightarrow R)\land(Q\Rightarrow R)\bigr)$`,
            r`$(P\Rightarrow Q)\equiv(Q\Rightarrow P)$`,
          ],
          answer: { type: "multi", correct: [0, 1, 2] },
          points: 2,
          solution: r`Utilisons la traduction de l'implication $A\Rightarrow B\equiv\neg A\lor B$ et les lois de distributivité.
- Première équivalence : $P\Rightarrow(Q\land R)\equiv\neg P\lor(Q\land R)\equiv(\neg P\lor Q)\land(\neg P\lor R)\equiv(P\Rightarrow Q)\land(P\Rightarrow R)$. C'est vrai.
- Deuxième équivalence : $P\Rightarrow(Q\lor R)\equiv\neg P\lor(Q\lor R)\equiv(\neg P\lor Q)\lor(\neg P\lor R)\equiv(P\Rightarrow Q)\lor(P\Rightarrow R)$. C'est vrai. On peut aussi raisonner par les valeurs de vérité : les deux membres sont faux exactement lorsque $P$ est vraie et $Q$, $R$ fausses.
- Troisième équivalence : $(P\lor Q)\Rightarrow R\equiv\neg(P\lor Q)\lor R\equiv(\neg P\land\neg Q)\lor R$. Or $(\neg P\land\neg Q)\lor R\equiv(\neg P\lor R)\land(\neg Q\lor R)\equiv(P\Rightarrow R)\land(Q\Rightarrow R)$. C'est vrai.
- Quatrième équivalence : elle est fausse. Prenons $P$ vraie, $Q$ fausse et $R$ fausse. Alors $(P\land Q)\Rightarrow R$ est vraie (hypothèse fausse), tandis que $P\Rightarrow R$ est fausse (hypothèse vraie, conclusion fausse), donc le membre de droite, qui est une conjonction dont un terme est faux, est faux.
- Cinquième équivalence : elle est fausse en général. Si $P$ est fausse et $Q$ vraie, alors $P\Rightarrow Q$ est vraie (hypothèse fausse) tandis que $Q\Rightarrow P$ est fausse (hypothèse vraie, conclusion fausse). C'est la confusion entre une implication et sa réciproque.

Les équivalences vraies sont la première, la deuxième et la troisième.`,
          skills: ["Équivalence logique", "Implication", "Distributivité", "Lois de De Morgan"],
        },
      ],
    },
    // -------------------------------------------------------------------------
    // Exercice 2 — Équation avec paramètre et quantification
    // -------------------------------------------------------------------------
    {
      id: "ex2",
      title: "Exercice 2 — Équation avec paramètre et quantification",
      statement: r`Pour tout réel $m$, on considère l'équation
$$(E_m):\quad (m-1)x^2+2x-1=0,$$
d'inconnue réelle $x$, et l'on note $P_m$ la proposition : « l'équation $(E_m)$ admet exactement deux solutions réelles distinctes ». L'objectif est de déterminer, suivant les valeurs du paramètre $m$, la vérité de $P_m$.`,
      questions: [
        {
          id: "4",
          label: "4.",
          prompt: r`Pour tout réel $m$, la proposition $P_m$ équivaut à :`,
          options: [
            r`$m\in\left]0\,;1\right[\cup\left]1\,;+\infty\right[$`,
            r`$m\in\left]0\,;+\infty\right[$`,
            r`$m\in\left]1\,;+\infty\right[$`,
            r`$m\in\left[0\,;1\right[\cup\left]1\,;+\infty\right[$`,
          ],
          answer: { type: "qcm", correct: [0] },
          points: 1.5,
          solution: r`Étudions l'équation $(E_m)$ selon la valeur du coefficient de $x^2$, qui est $m-1$.

- **Si $m=1$**, l'équation devient $0\cdot x^2+2x-1=0$, c'est-à-dire $2x-1=0$, dont l'unique solution est $x=\dfrac12$. Il n'y a donc pas deux solutions distinctes : $P_1$ est fausse.
- **Si $m\neq 1$**, l'équation est du second degré. Son discriminant est
$$\Delta=2^2-4(m-1)(-1)=4+4(m-1)=4m.$$
Une équation du second degré $ax^2+bx+c=0$ avec $a\neq 0$ admet exactement deux solutions réelles distinctes si et seulement si $\Delta>0$. Ici,
$$\Delta>0 \iff 4m>0 \iff m>0.$$
En tenant compte de $m\neq 1$, on obtient donc : $P_m$ est vraie si et seulement si $m>0$ et $m\neq 1$.

Ainsi
$$P_m \iff m\in\left]0\,;1\right[\cup\left]1\,;+\infty\right[.$$
La bonne réponse est la première proposition. Les autres propositions oublient une condition : la deuxième omet le cas exclu $m=1$ (pour lequel l'équation est du premier degré), la troisième omet les valeurs de $m$ dans $\left]0\,;1\right[$, et la quatrième inclut à tort $m=0$, pour lequel $\Delta=0$ et l'équation admet une solution double.`,
          skills: ["Équation paramétrique", "Discriminant", "Équivalence", "Condition nécessaire et suffisante"],
        },
        {
          id: "5",
          label: "5.",
          prompt: r`Combien y a-t-il d'entiers relatifs $m\in\{-10,-9,\dots,9,10\}$ tels que la proposition $P_m$ soit vraie ?`,
          answer: { type: "numeric", value: 9, tolerance: 0 },
          points: 1.5,
          solution: r`D'après la question précédente, $P_m$ est vraie si et seulement si $m>0$ et $m\neq 1$.

Les entiers relatifs de $\{-10,\dots,10\}$ qui sont strictement positifs sont $1,2,3,\dots,10$, soit $10$ entiers. Il faut en exclure $m=1$, pour lequel l'équation $(E_1)$ est du premier degré et n'admet qu'une solution.

Il reste donc $10-1=9$ entiers : $m\in\{2,3,\dots,10\}$.

Vérifions par exemple pour $m=2$ : l'équation devient $x^2+2x-1=0$, de discriminant $\Delta=4+4=8>0$, qui admet bien deux solutions réelles distinctes $x=-1\pm\sqrt{2}$. Pour $m=10$, $\Delta=40>0$, il y a deux solutions distinctes. Le nombre demandé est $9$.`,
          skills: ["Ensemble de vérité", "Entiers relatifs", "Paramètre"],
        },
        {
          id: "6",
          label: "6.",
          prompt: r`Résoudre dans $\mathbb{R}$ l'équation $(E_0)$, puis donner la valeur de son unique solution.`,
          answer: { type: "numeric", value: 1, tolerance: 0 },
          points: 1.5,
          solution: r`Pour $m=0$, l'équation $(E_0)$ s'écrit
$$(0-1)x^2+2x-1=0, \quad\text{soit}\quad -x^2+2x-1=0.$$
En multipliant par $-1$, on obtient l'équation équivalente
$$x^2-2x+1=0.$$
On reconnaît l'identité remarquable $(x-1)^2=x^2-2x+1$, si bien que
$$(E_0) \iff (x-1)^2=0 \iff x-1=0 \iff x=1.$$
L'équation $(E_0)$ admet donc une unique solution réelle, $x=1$.

On retrouve ce résultat avec le discriminant : pour $m=0$, le coefficient dominant est $-1\neq 0$ et $\Delta=4m=0$, donc l'équation admet une racine double $x=-\dfrac{b}{2a}=-\dfrac{2}{2\times(-1)}=1$. La valeur demandée est $1$.`,
          skills: ["Équation du second degré", "Identité remarquable", "Racine double"],
        },
        {
          id: "7",
          label: "7.",
          prompt: r`Pour tout réel $m$ tel que $P_m$ soit vraie, exprimer en fonction de $m$ la somme des deux solutions de l'équation $(E_m)$.`,
          answer: { type: "expression", expected: "-2/(m-1)", variable: "m" },
          points: 1.5,
          solution: r`Lorsque $P_m$ est vraie, on a $m\neq 1$, donc $(E_m)$ est une équation du second degré à coefficient dominant $a=m-1$ non nul, de coefficient $b=2$ et de constante $c=-1$. Si $x_1$ et $x_2$ sont ses deux solutions réelles distinctes, la forme factorisée
$$(m-1)x^2+2x-1=(m-1)(x-x_1)(x-x_2)$$
montre, en développant le membre de droite, que le coefficient de $x$ vaut $-(m-1)(x_1+x_2)$. En identifiant avec $2$, on obtient
$$-(m-1)(x_1+x_2)=2 \iff x_1+x_2=-\frac{2}{m-1}.$$
(C'est la formule classique de la somme des racines : $x_1+x_2=-\dfrac{b}{a}$.)

Ainsi la somme des deux solutions vaut
$$-\frac{2}{m-1}.$$
Vérification pour $m=2$ : l'équation $x^2+2x-1=0$ a pour solutions $-1+\sqrt{2}$ et $-1-\sqrt{2}$, de somme $-2$, ce qui coïncide avec $-\dfrac{2}{2-1}=-2$.`,
          skills: ["Somme des racines", "Second degré", "Expression algébrique"],
        },
      ],
    },
    // -------------------------------------------------------------------------
    // Exercice 3 — Parité, contraposée et irrationnalité
    // -------------------------------------------------------------------------
    {
      id: "ex3",
      title: "Exercice 3 — Parité, contraposée et irrationnalité",
      statement: r`On rappelle qu'un entier naturel $n$ est pair s'il s'écrit $n=2k$ avec $k\in\mathbb{N}$, et impair s'il s'écrit $n=2k+1$ avec $k\in\mathbb{N}$. On rappelle également qu'un entier strictement supérieur à $1$ qui n'est divisible par aucun nombre premier inférieur ou égal à sa racine carrée est un nombre premier ; on admettra ici cette caractérisation. Dans tout l'exercice, $n$ désigne un entier naturel.`,
      questions: [
        {
          id: "8",
          label: "8.",
          prompt: r`Parmi les quatre démarches suivantes, laquelle démontre correctement l'implication « pour tout entier naturel $n$, si $n^2$ est pair, alors $n$ est pair » ?`,
          options: [
            r`On suppose $n$ impair, on écrit $n=2k+1$, on calcule $n^2=2(2k^2+2k)+1$ qui est impair, et on conclut par contraposée.`,
            r`On suppose $n$ pair et on montre que $n^2$ est pair.`,
            r`On vérifie l'implication pour $n=0,1,2,\dots,20$, puis on conclut qu'elle est vraie pour tout $n$.`,
            r`On suppose $n^2$ pair et $n$ impair, on écrit $n^2=2m$, et on conclut immédiatement que c'est impossible sans autre calcul.`,
          ],
          answer: { type: "qcm", correct: [0] },
          points: 1.25,
          solution: r`L'implication à démontrer est $P(n)\Rightarrow Q(n)$ avec $P(n)$ : « $n^2$ est pair » et $Q(n)$ : « $n$ est pair ». Sa contraposée est $\neg Q(n)\Rightarrow\neg P(n)$, c'est-à-dire « si $n$ est impair, alors $n^2$ est impair ».

Le premier raisonnement est correct : il démontre exactement cette contraposée. Si $n=2k+1$, alors
$$n^2=(2k+1)^2=4k^2+4k+1=2(2k^2+2k)+1,$$
qui est impair puisque $2k^2+2k$ est un entier. La contraposée étant vraie, l'implication initiale l'est aussi.

Le deuxième raisonnement démontre la réciproque « si $n$ est pair, alors $n^2$ est pair », ce qui ne prouve pas l'implication demandée.
Le troisième raisonnement ne démontre rien de général : des vérifications sur un nombre fini de valeurs ne remplacent pas une démonstration universelle.
Le quatrième raisonnement annonce le bon départ (raisonnement par l'absurde) mais omet l'argument essentiel : il faut écrire $n=2k+1$, calculer $n^2$ et montrer que $n^2$ est impair, ce qui contredit $n^2$ pair. Sans ce calcul, il n'y a pas de démonstration.

La bonne réponse est le premier raisonnement.`,
          skills: ["Contraposée", "Parité", "Raisonnement par l'absurde", "Rédaction"],
        },
        {
          id: "9",
          label: "9.",
          prompt: r`Combien y a-t-il d'entiers $n\in\{1,2,\dots,100\}$ tels que $2$ divise $n^2$ et $3$ ne divise pas $n$ ?`,
          answer: { type: "numeric", value: 34, tolerance: 0 },
          points: 1.25,
          solution: r`D'après la question précédente (ou sa contraposée), $2$ divise $n^2$ si et seulement si $n$ est pair. Il faut donc compter les entiers $n\in\{1,\dots,100\}$ qui sont pairs et qui ne sont pas divisibles par $3$.

Il y a $50$ entiers pairs dans $\{1,\dots,100\}$ (les entiers $2,4,\dots,100$). Parmi eux, ceux qui sont divisibles par $3$ sont les multiples de $6$ : $6,12,\dots,96$, soit
$$\frac{96}{6}=16$$
entiers. Les entiers convenables sont donc au nombre de
$$50-16=34.$$
On peut aussi raisonner par paquets de $6$ : dans chaque paquet $\{6k+1,\dots,6k+6\}$, les entiers pairs non divisibles par $3$ sont $6k+2$ et $6k+4$, soit $2$ entiers. Comme $100=16\times 6+4$, on obtient $16\times 2$ entiers, plus $98$ (pair, non divisible par $3$) dans le reste $\{97,98,99,100\}$ : cela fait $32+2=34$.

Le nombre demandé est $34$.`,
          skills: ["Parité", "Divisibilité", "Dénombrement"],
        },
        {
          id: "10",
          label: "10.",
          prompt: r`Dans la démonstration par l'absurde de l'irrationalité de $\sqrt{2}$, on suppose que $\sqrt{2}=\dfrac{p}{q}$ avec $p\in\mathbb{Z}$, $q\in\mathbb{N}^*$, $p$ et $q$ premiers entre eux. Parmi les cinq affirmations suivantes, lesquelles sont vraies ?`,
          options: [
            r`L'égalité $\sqrt{2}=\dfrac{p}{q}$ entraîne $p^2=2q^2$.`,
            r`$p^2$ est pair, donc $p$ est pair.`,
            r`En écrivant $p=2k$ avec $k\in\mathbb{Z}$, on obtient $q^2=2k^2$, donc $q$ est pair.`,
            r`On en déduit que $p$ et $q$ sont impairs, ce qui contredit l'hypothèse.`,
            r`La contradiction montre que l'hypothèse « $\sqrt{2}$ est rationnel » est fausse.`,
          ],
          answer: { type: "multi", correct: [0, 1, 2, 4] },
          points: 1.25,
          solution: r`Reprenons les étapes de la démonstration.
- En élevant au carré $\sqrt{2}=\dfrac{p}{q}$, on obtient $2=\dfrac{p^2}{q^2}$, donc $p^2=2q^2$. La première affirmation est vraie.
- Comme $p^2=2q^2$, $p^2$ est pair. Or si $p$ était impair, $p=2k+1$ donnerait $p^2=2(2k^2+2k)+1$, impair : contradiction. Donc $p$ est pair. La deuxième affirmation est vraie.
- Il existe $k\in\mathbb{Z}$ tel que $p=2k$. En remplaçant dans $p^2=2q^2$, on obtient $4k^2=2q^2$, soit $q^2=2k^2$. Ainsi $q^2$ est pair, donc $q$ est pair par le même argument. La troisième affirmation est vraie.
- La quatrième affirmation est fausse : on obtient que $p$ et $q$ sont tous deux pairs, et non impairs.
- Enfin, $p$ et $q$ sont tous deux divisibles par $2$, ce qui contredit le fait qu'ils soient premiers entre eux. L'hypothèse de départ est donc fausse : $\sqrt{2}$ n'est pas rationnel. La cinquième affirmation est vraie.

Les affirmations vraies sont la première, la deuxième, la troisième et la cinquième.`,
          skills: ["Raisonnement par l'absurde", "Parité", "Nombres premiers entre eux"],
        },
        {
          id: "11",
          label: "11.",
          prompt: r`Combien y a-t-il d'entiers $n\in\{1,2,\dots,2026\}$ tels que $8$ divise $n^2-1$ ?`,
          answer: { type: "numeric", value: 1013, tolerance: 0 },
          points: 1.25,
          solution: r`Étudions la condition $8\mid n^2-1$ selon la parité de $n$.
- Si $n$ est pair, $n=2k$, alors $n^2-1=4k^2-1$ est impair, donc n'est pas divisible par $8$.
- Si $n$ est impair, $n=2k+1$ avec $k\in\mathbb{N}$. Alors
$$n^2-1=(2k+1)^2-1=4k^2+4k=4k(k+1).$$
Or $k(k+1)$ est le produit de deux entiers consécutifs : l'un des deux est pair, donc $k(k+1)=2m$ pour un certain entier $m$. Ainsi
$$n^2-1=4\times 2m=8m,$$
donc $8$ divise $n^2-1$.

La condition $8\mid n^2-1$ est donc équivalente à « $n$ est impair ». Dans l'ensemble $\{1,2,\dots,2026\}$, les entiers impairs sont $1,3,5,\dots,2025$. En écrivant $n=2k+1$ avec $0\leqslant k\leqslant 1012$, on voit qu'il y en a
$$1012-0+1=1013.$$
Le nombre demandé est $1013$.`,
          skills: ["Disjonction de cas", "Parité", "Divisibilité", "Dénombrement"],
        },
      ],
    },
    // -------------------------------------------------------------------------
    // Exercice 4 — Valeur absolue et disjonction de cas
    // -------------------------------------------------------------------------
    {
      id: "ex4",
      title: "Exercice 4 — Valeur absolue et disjonction de cas",
      statement: r`Pour tout réel $x$, on pose
$$f(x)=|x+1|+|x-3|.$$
On cherche à déterminer le minimum de $f$ sur $\mathbb{R}$ et l'ensemble des réels $x$ pour lesquels ce minimum est atteint. On rappelle que $|u|=u$ si $u\geqslant 0$ et $|u|=-u$ si $u\leqslant 0$.`,
      questions: [
        {
          id: "12",
          label: "12.",
          prompt: r`Déterminer la valeur minimale de $f(x)$ sur $\mathbb{R}$.`,
          answer: { type: "numeric", value: 4, tolerance: 0 },
          points: 2,
          solution: r`On procède par disjonction de cas en utilisant les valeurs qui annulent $x+1$ et $x-3$, c'est-à-dire $-1$ et $3$.
- **Si $x\leqslant -1$**, alors $x+1\leqslant 0$ et $x-3\leqslant 0$, donc
$$f(x)=-(x+1)-(x-3)=-2x+2.$$
Comme $x\leqslant -1$, on a $-2x\geqslant 2$, donc $f(x)\geqslant 4$, avec égalité pour $x=-1$.
- **Si $-1\leqslant x\leqslant 3$**, alors $x+1\geqslant 0$ et $x-3\leqslant 0$, donc
$$f(x)=(x+1)-(x-3)=4.$$
La fonction est constante, égale à $4$, sur $[-1\,;3]$.
- **Si $x\geqslant 3$**, alors $x+1\geqslant 0$ et $x-3\geqslant 0$, donc
$$f(x)=(x+1)+(x-3)=2x-2.$$
Comme $x\geqslant 3$, on a $f(x)\geqslant 6-2=4$, avec égalité pour $x=3$.

Dans tous les cas, $f(x)\geqslant 4$, et l'égalité est atteinte pour tout $x\in[-1\,;3]$. La valeur minimale de $f$ sur $\mathbb{R}$ est donc
$$4.$$
On peut aussi l'obtenir par l'inégalité triangulaire : pour tous réels $x$, $|x+1|+|x-3|=|x+1|+|3-x|\geqslant |(x+1)+(3-x)|=4$.`,
          skills: ["Valeur absolue", "Disjonction de cas", "Minimum", "Inégalité triangulaire"],
        },
        {
          id: "13",
          label: "13.",
          prompt: r`Quel est l'ensemble des réels $x$ tels que $f(x)=4$ ?`,
          options: [
            r`$[-1\,;3]$`,
            r`$\{-1\,;3\}$`,
            r`$\left]-\infty\,;-1\right]\cup\left[3\,;+\infty\right[$`,
            r`$\mathbb{R}$`,
          ],
          answer: { type: "qcm", correct: [0] },
          points: 2,
          solution: r`Reprenons l'étude par cas de la question précédente, où l'on a exprimé $f(x)$ sur trois intervalles.
- Sur $\left]-\infty\,;-1\right]$, $f(x)=-2x+2$. L'équation $-2x+2=4$ équivaut à $-2x=2$, soit $x=-1$, qui appartient bien à cet intervalle.
- Sur $[-1\,;3]$, $f(x)=4$ pour tout $x$ : tout l'intervalle $[-1\,;3]$ est solution.
- Sur $\left[3\,;+\infty\right[$, $f(x)=2x-2$. L'équation $2x-2=4$ équivaut à $x=3$, qui appartient bien à cet intervalle.

L'ensemble des solutions de $f(x)=4$ est donc la réunion de $\{-1\}$, de $[-1\,;3]$ et de $\{3\}$, c'est-à-dire
$$[-1\,;3].$$
La bonne réponse est la première proposition. Géométriquement, $f(x)$ est la somme des distances de $x$ aux points d'abscisses $-1$ et $3$ ; cette somme vaut la distance $4$ entre ces deux points exactement lorsque $x$ appartient au segment $[-1\,;3]$.`,
          skills: ["Valeur absolue", "Équation", "Intervalle", "Disjonction de cas"],
        },
      ],
    },
  ],
};

export default exam;
