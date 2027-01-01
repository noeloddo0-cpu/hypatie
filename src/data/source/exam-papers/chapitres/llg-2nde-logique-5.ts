import type { Exam } from "../../../types";

const r = String.raw;

/**
 * Devoir type LLG / Henry-IV — Logique et ensembles n°5.
 * Quatre exercices : conditions nécessaires et suffisantes (4,5 pts) ;
 * les trois boîtes mal étiquetées (5,5 pts) ;
 * ensembles définis par une fonction du second degré (4,5 pts) ;
 * infinité des nombres premiers et question « pour aller plus loin » (5,5 pts).
 * Quatorze questions.
 */
const exam: Exam = {
  id: "llg-2nde-logique-5",
  levelId: "seconde",
  chapterId: "2nde-logique",
  title: "Devoir type LLG / Henry-IV — Logique et ensembles (2de) n°5",
  kind: "grand",
  durationMin: 120,
  description:
    "Quatre exercices et quatorze questions notées séparément, type grands lycées (LLG, Henry-IV) : conditions nécessaires et suffisantes, les trois boîtes mal étiquetées, ensembles définis par une fonction du second degré, infinité des nombres premiers et question pour aller plus loin. Sujet original, non officiel.",
  questions: [],
  calculator: "none",
  tags: [
    "Type LLG / Henry-IV",
    "Sujet original",
    "Conditions nécessaires et suffisantes",
    "Ensembles",
    "Nombres premiers",
    "Raisonnement par l'absurde",
    "Pour aller plus loin",
  ],
  paper: [
    {
      id: "ex1",
      title: "Exercice 1 — Conditions nécessaires et suffisantes",
      statement: r`Dans tout l'exercice, $P$ et $Q$ désignent des propositions et $n$ un entier naturel. On dit que :
- $P$ est une condition **nécessaire** pour $Q$ lorsque $Q \Rightarrow P$ ;
- $P$ est une condition **suffisante** pour $Q$ lorsque $P \Rightarrow Q$ ;
- $P$ est une condition **nécessaire et suffisante** pour $Q$ lorsque $P \Leftrightarrow Q$.

Autrement dit, $P$ est nécessaire pour $Q$ si $Q$ ne peut pas être vraie sans que $P$ le soit, et $P$ est suffisante pour $Q$ si la vérité de $P$ garantit à elle seule celle de $Q$. Toutes les réponses doivent être justifiées.`,
      questions: [
        {
          id: "1",
          label: "1.",
          prompt: r`Pour qu'un entier naturel $n$ soit divisible par $6$, quelle condition parmi les quatre suivantes est nécessaire et suffisante ?`,
          options: [
            r`$n$ est divisible par $3$.`,
            r`$n$ est divisible par $12$.`,
            r`$n$ est divisible par $2$ et par $3$.`,
            r`$n$ est divisible par $2$ ou par $3$.`,
          ],
          answer: { type: "qcm", correct: [2] },
          points: 1.5,
          solution: r`Analysons chaque condition.

- « $n$ divisible par $3$ » (nécessaire mais pas suffisante) : si $n$ est divisible par $6$, alors $n = 6k = 3(2k)$ est divisible par $3$. En revanche, $n = 3$ est divisible par $3$ mais pas par $6$.

- « $n$ divisible par $12$ » (suffisante mais pas nécessaire) : si $n$ est divisible par $12$, alors $n = 12k = 6(2k)$ est divisible par $6$. En revanche, $n = 6$ est divisible par $6$ mais pas par $12$.

- « $n$ divisible par $2$ et par $3$ » (nécessaire et suffisante) : si $6$ divise $n$, alors $2$ et $3$ divisent $n$. Réciproquement, supposons $n$ divisible par $2$ et par $3$. Écrivons la division euclidienne de $n$ par $6$ :
$$n = 6q + r, \qquad 0 \leqslant r < 6.$$
Comme $2$ divise $n$ et $6q$, il divise $r$, donc $r \in \{0\,;\,2\,;\,4\}$. Comme $3$ divise $n$ et $6q$, il divise $r$, donc $r \in \{0\,;\,3\}$. La seule valeur commune est $r = 0$, donc $6$ divise $n$.

- « $n$ divisible par $2$ ou par $3$ » (nécessaire mais pas suffisante) : si $6$ divise $n$, alors $2$ divise $n$, donc la condition « divisible par $2$ ou par $3$ » est vraie. En revanche, $n = 2$ vérifie cette condition sans être divisible par $6$.

La condition nécessaire et suffisante est donc « $n$ est divisible par $2$ et par $3$ », c'est-à-dire la troisième proposition.`,
          skills: ["Condition nécessaire et suffisante", "Divisibilité", "Division euclidienne", "Logique"],
        },
        {
          id: "2",
          label: "2.",
          prompt: r`Parmi les cinq propositions suivantes, cocher celles qui sont vraies (chaque réponse devra être justifiée).`,
          options: [
            r`« $x^2 = 1$ » est une condition nécessaire pour « $x = 1$ ».`,
            r`« $x^2 = 1$ » est une condition suffisante pour « $x = 1$ ».`,
            r`« $x \geqslant 2$ » est une condition suffisante pour « $x^2 \geqslant 4$ ».`,
            r`« $|x| = 2$ » est une condition nécessaire et suffisante pour « $x^2 = 4$ ».`,
            r`« $x > 0$ » est une condition nécessaire et suffisante pour « $x^2 > 0$ ».`,
          ],
          answer: { type: "multi", correct: [0, 2, 3] },
          points: 1.5,
          solution: r`Dans cet exercice, $x$ désigne un nombre réel. Analysons chaque proposition.

- Proposition 1 (vraie) : si $x = 1$, alors $x^2 = 1$. La proposition « $x^2 = 1$ » est donc nécessaire pour « $x = 1$ ».

- Proposition 2 (fausse) : $x = -1$ vérifie $x^2 = 1$ mais pas $x = 1$. La condition n'est pas suffisante.

- Proposition 3 (vraie) : si $x \geqslant 2$, alors
$$x^2 - 4 = (x - 2)(x + 2) \geqslant 0,$$
car $x - 2 \geqslant 0$ et $x + 2 \geqslant 4 > 0$. Donc $x^2 \geqslant 4$.

- Proposition 4 (vraie) : pour tout réel $x$,
$$|x| = 2 \iff x = 2 \text{ ou } x = -2 \iff (x - 2)(x + 2) = 0 \iff x^2 = 4.$$
La condition est bien nécessaire et suffisante.

- Proposition 5 (fausse) : $x = -1$ vérifie $x^2 = 1 > 0$ mais pas $x > 0$. La condition « $x > 0$ » est suffisante (si $x > 0$, alors $x^2 > 0$), mais elle n'est pas nécessaire.

Les propositions vraies sont les propositions 1, 3 et 4.`,
          skills: ["Condition nécessaire et suffisante", "Valeur absolue", "Inégalités", "Contre-exemple"],
        },
        {
          id: "3",
          label: "3.",
          prompt: r`Soit $x$ un nombre réel. La condition « $x \leqslant 1$ » est-elle une condition nécessaire et suffisante pour « $x^2 \leqslant 1$ » ? Répondre par oui ou par non.`,
          answer: { type: "short", accepted: ["non"] },
          points: 1.5,
          solution: r`Résolvons l'inéquation $x^2 \leqslant 1$. Pour tout réel $x$,
$$x^2 \leqslant 1 \iff x^2 - 1 \leqslant 0 \iff (x - 1)(x + 1) \leqslant 0.$$
Le produit $(x - 1)(x + 1)$ est négatif ou nul lorsque $x$ est compris entre les deux racines $-1$ et $1$. Ainsi
$$x^2 \leqslant 1 \iff -1 \leqslant x \leqslant 1.$$

- La condition « $x \leqslant 1$ » est **nécessaire** : en effet, si $-1 \leqslant x \leqslant 1$, alors $x \leqslant 1$.
- Elle n'est pas **suffisante** : pour $x = -2$, on a bien $x \leqslant 1$, mais $x^2 = 4 > 1$.

La condition « $x \leqslant 1$ » est donc nécessaire mais pas suffisante ; ce n'est pas une condition nécessaire et suffisante. La réponse est « non ».`,
          skills: ["Condition nécessaire et suffisante", "Inéquation", "Factorisation", "Contre-exemple"],
        },
      ],
    },
    {
      id: "ex2",
      title: "Exercice 2 — Les trois boîtes mal étiquetées",
      statement: r`Trois boîtes opaques portent les étiquettes « Pommes », « Oranges » et « Mélange ». L'une de ces boîtes contient uniquement des pommes, une autre uniquement des oranges, et la troisième un mélange de pommes et d'oranges. Les trois étiquettes sont fausses : aucune boîte ne contient ce qu'indique son étiquette.

On note $B_P$, $B_O$ et $B_M$ les boîtes qui portent respectivement les étiquettes « Pommes », « Oranges » et « Mélange ». On peut choisir une boîte, y prendre un fruit au hasard sans regarder, puis observer son type. Toutes les réponses doivent être justifiées.`,
      questions: [
        {
          id: "1",
          label: "1.",
          prompt: r`Pour déterminer de façon certaine le contenu des trois boîtes, dans quelle boîte suffit-il de prendre un seul fruit, sans regarder, puis d'observer son type ?`,
          options: [
            r`Dans la boîte $B_P$.`,
            r`Dans la boîte $B_O$.`,
            r`Dans la boîte $B_M$.`,
            r`C'est impossible : aucune boîte ne permet de conclure en un seul tirage.`,
          ],
          answer: { type: "qcm", correct: [2] },
          points: 1.5,
          solution: r`Commençons par déterminer toutes les répartitions possibles des contenus, en utilisant le fait que les trois étiquettes sont fausses.

La boîte $B_M$ ne peut pas contenir le mélange : elle contient donc uniquement des pommes ou uniquement des oranges.

- Si $B_M$ contient uniquement des pommes, alors les contenus restants sont « oranges » et « mélange ». La boîte $B_O$ ne peut pas contenir les oranges, donc $B_O$ contient le mélange et $B_P$ contient les oranges.
- Si $B_M$ contient uniquement des oranges, alors les contenus restants sont « pommes » et « mélange ». La boîte $B_P$ ne peut pas contenir les pommes, donc $B_P$ contient le mélange et $B_O$ contient les pommes.

Il n'y a donc que deux répartitions possibles :
$$(B_P\,;\,B_O\,;\,B_M) = (\text{oranges}\,;\,\text{mélange}\,;\,\text{pommes})$$
ou
$$(B_P\,;\,B_O\,;\,B_M) = (\text{mélange}\,;\,\text{pommes}\,;\,\text{oranges}).$$

- En tirant dans $B_M$, qui est une boîte « pure », le fruit obtenu est nécessairement une pomme ou nécessairement une orange : une pomme correspond à la première répartition, une orange à la seconde. Le tirage détermine donc toujours la répartition.
- En tirant dans $B_P$, on peut obtenir une orange dans les deux répartitions (dans la seconde, $B_P$ est le mélange et peut donner une orange) : une orange ne permet pas de conclure.
- En tirant dans $B_O$, on peut obtenir une pomme dans les deux répartitions (dans la première, $B_O$ est le mélange et peut donner une pomme) : une pomme ne permet pas de conclure.

La seule boîte qui permet de conclure de façon certaine en un seul tirage est donc $B_M$. La bonne réponse est la troisième proposition.`,
          skills: ["Raisonnement par élimination", "Disjonction de cas", "Logique"],
        },
        {
          id: "2",
          label: "2.",
          prompt: r`On choisit la boîte $B_M$ et l'on tire un fruit au hasard : c'est une pomme. Quelle est alors la répartition correcte des contenus entre les trois boîtes ?`,
          options: [
            r`$B_P$ contient les oranges, $B_O$ contient le mélange et $B_M$ contient les pommes.`,
            r`$B_P$ contient le mélange, $B_O$ contient les pommes et $B_M$ contient les oranges.`,
            r`$B_P$ contient les pommes, $B_O$ contient le mélange et $B_M$ contient les oranges.`,
            r`$B_P$ contient les oranges, $B_O$ contient les pommes et $B_M$ contient le mélange.`,
          ],
          answer: { type: "qcm", correct: [0] },
          points: 1.5,
          solution: r`La boîte $B_M$ porte l'étiquette « Mélange », qui est fausse : elle ne contient donc pas le mélange. Comme le fruit tiré dans $B_M$ est une pomme, cette boîte contient uniquement des pommes (elle est « pure »).

Les deux contenus restants sont « oranges » et « mélange ». La boîte $B_O$ porte l'étiquette « Oranges », qui est fausse : elle ne peut donc pas contenir uniquement des oranges. Par conséquent, $B_O$ contient le mélange.

Il reste alors pour $B_P$ le contenu « oranges », ce qui est cohérent avec son étiquette « Pommes » (fausse). La répartition est donc :
$$B_P : \text{oranges}, \qquad B_O : \text{mélange}, \qquad B_M : \text{pommes}.$$

La bonne réponse est la première proposition.`,
          skills: ["Déduction logique", "Raisonnement par élimination", "Ensembles"],
        },
        {
          id: "3",
          label: "3.",
          prompt: r`Avant tout tirage, combien de répartitions différentes des contenus « pommes », « oranges » et « mélange » entre les trois boîtes respectent la condition que les trois étiquettes sont fausses ?`,
          answer: { type: "numeric", value: 2, tolerance: 0 },
          points: 1.25,
          solution: r`Appelons $P$, $O$ et $M$ les trois contenus : uniquement des pommes, uniquement des oranges, et le mélange. Les étiquettes des boîtes $B_P$, $B_O$ et $B_M$ sont respectivement $P$, $O$ et $M$, et aucune ne doit être correcte.

- Cas 1 : $B_M$ contient $P$. Les contenus restants pour $B_P$ et $B_O$ sont $O$ et $M$. Comme $B_O$ ne peut pas contenir $O$, on a nécessairement $B_O = M$ et $B_P = O$. On obtient la répartition $(O\,;\,M\,;\,P)$.
- Cas 2 : $B_M$ contient $O$. Les contenus restants pour $B_P$ et $B_O$ sont $P$ et $M$. Comme $B_P$ ne peut pas contenir $P$, on a nécessairement $B_P = M$ et $B_O = P$. On obtient la répartition $(M\,;\,P\,;\,O)$.

La boîte $B_M$ ne peut pas contenir $M$ (étiquette fausse), donc ces deux cas épuisent toutes les possibilités. Il y a exactement $2$ répartitions possibles.`,
          skills: ["Dénombrement", "Logique", "Disjonction de cas"],
        },
        {
          id: "4",
          label: "4.",
          prompt: r`Parmi les cinq propositions suivantes, cocher celles qui sont vraies pour la situation décrite dans l'énoncé (chaque réponse devra être justifiée).`,
          options: [
            r`La boîte $B_M$ contient uniquement des pommes ou uniquement des oranges.`,
            r`Si $B_M$ contient uniquement des pommes, alors $B_O$ contient le mélange.`,
            r`Si $B_M$ contient uniquement des oranges, alors $B_P$ contient uniquement des pommes.`,
            r`Il est possible que $B_P$ contienne uniquement des pommes.`,
            r`Les deux seules répartitions possibles sont : $B_P$ = oranges, $B_O$ = mélange, $B_M$ = pommes ; ou bien $B_P$ = mélange, $B_O$ = pommes, $B_M$ = oranges.`,
          ],
          answer: { type: "multi", correct: [0, 1, 4] },
          points: 1.25,
          solution: r`Reprenons les deux répartitions possibles établies aux questions précédentes :
$$(B_P\,;\,B_O\,;\,B_M) = (\text{oranges}\,;\,\text{mélange}\,;\,\text{pommes})$$
ou
$$(B_P\,;\,B_O\,;\,B_M) = (\text{mélange}\,;\,\text{pommes}\,;\,\text{oranges}).$$

- Proposition 1 (vraie) : l'étiquette « Mélange » de $B_M$ est fausse, donc $B_M$ est une boîte pure : elle contient uniquement des pommes ou uniquement des oranges.

- Proposition 2 (vraie) : si $B_M$ contient uniquement des pommes, on est dans la première répartition, où $B_O$ contient le mélange.

- Proposition 3 (fausse) : si $B_M$ contient uniquement des oranges, on est dans la seconde répartition, où $B_P$ contient le mélange (et non uniquement des pommes). D'ailleurs l'étiquette « Pommes » de $B_P$ est fausse, ce qui interdit déjà que $B_P$ contienne uniquement des pommes.

- Proposition 4 (fausse) : c'est exactement ce que vient de montrer l'argument précédent ; l'étiquette « Pommes » de $B_P$ est fausse.

- Proposition 5 (vraie) : c'est la liste des deux seules répartitions possibles obtenues à la question 3.

Les propositions vraies sont les propositions 1, 2 et 5.`,
          skills: ["Synthèse", "Logique", "Ensembles", "Vérification"],
        },
      ],
    },
    {
      id: "ex3",
      title: "Exercice 3 — Ensembles définis par une fonction",
      statement: r`Dans tout l'exercice, on considère la fonction $f$ définie sur $\mathbb{R}$ par
$$f(x) = x^2 - 2x.$$
On définit les deux ensembles
$$A = \{x \in \mathbb{R} \mid f(x) \leqslant 3\} \qquad \text{et} \qquad B = \{x \in \mathbb{R} \mid f(x) \geqslant 0\}.$$
Ainsi, $A$ est l'ensemble des réels $x$ tels que $f(x) \leqslant 3$, et $B$ l'ensemble des réels $x$ tels que $f(x) \geqslant 0$. Toutes les réponses doivent être justifiées.`,
      questions: [
        {
          id: "1",
          label: "1.",
          prompt: r`Après avoir déterminé les ensembles $A$ et $B$, laquelle des quatre propositions suivantes donne exactement l'ensemble $A \cap B$ ?`,
          options: [
            r`$[-1\,;\,0] \cup [2\,;\,3]$`,
            r`$[0\,;\,2]$`,
            r`$[-1\,;\,3]$`,
            r`$\left]-\infty\,;\,-1\right] \cup \left[3\,;\,+\infty\right[$`,
          ],
          answer: { type: "qcm", correct: [0] },
          points: 1.5,
          solution: r`**Détermination de $A$.** Pour tout réel $x$,
$$f(x) \leqslant 3 \iff x^2 - 2x \leqslant 3 \iff x^2 - 2x - 3 \leqslant 0 \iff (x - 3)(x + 1) \leqslant 0.$$
Le produit $(x - 3)(x + 1)$ est négatif ou nul lorsque $x$ est compris entre les deux racines $-1$ et $3$. Ainsi
$$A = [-1\,;\,3].$$

**Détermination de $B$.** Pour tout réel $x$,
$$f(x) \geqslant 0 \iff x^2 - 2x \geqslant 0 \iff x(x - 2) \geqslant 0.$$
Le produit $x(x - 2)$ est positif ou nul à l'extérieur des racines $0$ et $2$. Ainsi
$$B = \left]-\infty\,;\,0\right] \cup \left[2\,;\,+\infty\right[.$$

**Intersection.** Un réel $x$ appartient à $A \cap B$ si et seulement si $-1 \leqslant x \leqslant 3$ et si $x \leqslant 0$ ou $x \geqslant 2$. Deux cas se présentent :
- $x \in [-1\,;\,3]$ et $x \leqslant 0$, soit $x \in [-1\,;\,0]$ ;
- $x \in [-1\,;\,3]$ et $x \geqslant 2$, soit $x \in [2\,;\,3]$.

Ainsi
$$A \cap B = [-1\,;\,0] \cup [2\,;\,3].$$
La bonne réponse est la première proposition.`,
          skills: ["Ensembles", "Intervalles", "Inéquation", "Factorisation"],
        },
        {
          id: "2",
          label: "2.",
          prompt: r`Parmi les éléments de $A \cap B$, combien y a-t-il d'entiers relatifs ? Donner la liste de ces entiers, puis leur nombre.`,
          answer: { type: "numeric", value: 4, tolerance: 0 },
          points: 1.5,
          solution: r`D'après la question 1,
$$A \cap B = [-1\,;\,0] \cup [2\,;\,3].$$

- Les entiers relatifs appartenant à $[-1\,;\,0]$ sont $-1$ et $0$.
- Les entiers relatifs appartenant à $[2\,;\,3]$ sont $2$ et $3$.

La liste des entiers relatifs de $A \cap B$ est donc
$$-1\,;\,0\,;\,2\,;\,3,$$
soit $4$ entiers relatifs. On peut vérifier que chacun appartient à $A$ et à $B$ : par exemple, $f(-1) = 1 + 2 = 3$, $f(0) = 0$, $f(2) = 0$ et $f(3) = 3$, valeurs toutes comprises entre $0$ et $3$. Le nombre cherché est $4$.`,
          skills: ["Ensembles", "Intervalles", "Entiers relatifs", "Lecture graphique"],
        },
        {
          id: "3",
          label: "3.",
          prompt: r`Parmi les cinq propositions suivantes, cocher celles qui sont vraies (chaque réponse devra être justifiée).`,
          options: [
            r`$\forall x \in A,\ f(x) \geqslant 0$.`,
            r`$\forall x \in B,\ f(x) \geqslant 0$.`,
            r`$B$ est le complémentaire dans $\mathbb{R}$ de l'ensemble $C = \{x \in \mathbb{R} \mid f(x) < 0\}$.`,
            r`$\exists x \in \mathbb{R},\ f(x) = -1$.`,
            r`$\forall x \in \mathbb{R},\ f(x) \geqslant x$.`,
          ],
          answer: { type: "multi", correct: [1, 2, 3] },
          points: 1.5,
          solution: r`Commençons par mettre $f(x)$ sous forme canonique :
$$f(x) = x^2 - 2x = (x - 1)^2 - 1.$$
Ainsi, pour tout réel $x$, $f(x) \geqslant -1$, avec égalité si et seulement si $x = 1$.

- Proposition 1 (fausse) : $x = 1$ appartient à $A$, car $f(1) = -1 \leqslant 3$, mais $f(1) = -1 < 0$. La proposition universelle est donc fausse.

- Proposition 2 (vraie) : par définition, $B = \{x \in \mathbb{R} \mid f(x) \geqslant 0\}$, donc tout réel $x$ de $B$ vérifie $f(x) \geqslant 0$.

- Proposition 3 (vraie) : pour tout réel $x$, l'une exactement des deux possibilités $f(x) \geqslant 0$ ou $f(x) < 0$ est réalisée. Ainsi $x \in B$ si et seulement si $x \notin C$ : $B$ est bien le complémentaire de $C$ dans $\mathbb{R}$.

- Proposition 4 (vraie) : $f(1) = 1^2 - 2 \times 1 = -1$, donc le réel $x = 1$ fournit une solution de l'équation $f(x) = -1$.

- Proposition 5 (fausse) : pour $x = 1$, on a $f(1) = -1 < 1 = x$. Plus généralement, $f(x) - x = x^2 - 3x = x(x - 3)$ est strictement négatif pour $x \in \left]0\,;\,3\right[$.

Les propositions vraies sont les propositions 2, 3 et 4.`,
          skills: ["Quantificateurs", "Ensembles", "Forme canonique", "Complémentaire", "Contre-exemple"],
        },
      ],
    },
    {
      id: "ex4",
      title: "Exercice 4 — Nombres premiers et raisonnement par l'absurde",
      statement: r`On rappelle qu'un entier naturel $p$ est premier s'il possède exactement deux diviseurs positifs : $1$ et $p$ lui-même. Ainsi $2$, $3$, $5$, $7$ et $11$ sont premiers, tandis que $1$ n'est pas premier et que $9 = 3 \times 3$ ne l'est pas. On admet le théorème suivant : tout entier naturel strictement supérieur à $1$ possède au moins un diviseur qui est un nombre premier.

On se propose de démontrer par l'absurde qu'il existe une infinité de nombres premiers, puis d'étudier quelques propriétés des nombres premiers. Toutes les réponses doivent être justifiées.`,
      questions: [
        {
          id: "1",
          label: "1.",
          prompt: r`Supposons, par l'absurde, qu'il n'existe qu'un nombre fini de nombres premiers, notés $p_1, p_2, \ldots, p_n$, et posons
$$N = p_1 p_2 \cdots p_n + 1.$$
Pourquoi aucun des nombres $p_i$ ne divise-t-il $N$ ?`,
          options: [
            r`Parce que $N$ est nécessairement premier.`,
            r`Parce que, pour chaque $i$, le reste de la division euclidienne de $N$ par $p_i$ est $1$.`,
            r`Parce que $N$ est nécessairement pair.`,
            r`Parce que $N$ est plus petit que chacun des nombres $p_i$.`,
          ],
          answer: { type: "qcm", correct: [1] },
          points: 1.25,
          solution: r`Fixons un indice $i$ entre $1$ et $n$. Le produit $p_1 p_2 \cdots p_n$ contient le facteur $p_i$ : on peut donc l'écrire
$$p_1 p_2 \cdots p_n = p_i \times Q_i,$$
où $Q_i$ est le produit de tous les autres nombres premiers de la liste (si $n = 1$, on convient que $Q_i = 1$). Alors
$$N = p_i Q_i + 1.$$
Or $p_i$ est un nombre premier, donc $p_i \geqslant 2$, et en particulier $0 < 1 < p_i$. Le reste de la division euclidienne de $N$ par $p_i$ est donc $1$, ce qui signifie que $p_i$ ne divise pas $N$.

Les autres propositions sont incorrectes : $N$ n'est pas nécessairement premier (on verra à la question 2 un exemple de nombre de cette forme qui est composé), $N$ n'est pas nécessairement pair, et $N = p_1 \cdots p_n + 1$ est au contraire strictement plus grand que chaque $p_i$.

La bonne réponse est la deuxième proposition.

**Fin de la démonstration.** Comme $N > 1$, le théorème admis assure que $N$ possède un diviseur premier $q$. Sous l'hypothèse que $p_1, \ldots, p_n$ sont tous les nombres premiers, $q$ est l'un des $p_i$. Mais aucun $p_i$ ne divise $N$ : c'est une contradiction. L'hypothèse est donc fausse, et il existe une infinité de nombres premiers.`,
          skills: ["Raisonnement par l'absurde", "Division euclidienne", "Nombres premiers", "Logique"],
        },
        {
          id: "2",
          label: "2.",
          prompt: r`On donne $30031 = 59 \times 509$. Le nombre
$$N_0 = 2 \times 3 \times 5 \times 7 \times 11 \times 13 + 1$$
est-il un nombre premier ? Répondre par oui ou par non.`,
          answer: { type: "short", accepted: ["non"] },
          points: 1.25,
          solution: r`Calculons $N_0$ :
$$N_0 = 2 \times 3 \times 5 \times 7 \times 11 \times 13 + 1 = 30030 + 1 = 30031.$$
Or l'énoncé donne
$$30031 = 59 \times 509.$$
Les entiers $59$ et $509$ sont tous les deux strictement supérieurs à $1$ et strictement inférieurs à $30031$ : $N_0$ possède donc des diviseurs autres que $1$ et lui-même. Le nombre $N_0$ n'est pas premier. La réponse est « non ».

Cet exemple montre que le nombre obtenu en ajoutant $1$ au produit de nombres premiers n'est pas nécessairement un nombre premier : aucun des nombres $2, 3, 5, 7, 11, 13$ ne divise $N_0$ (le reste est $1$ à chaque fois), et pourtant $N_0$ est composé. Dans la démonstration par l'absurde de la question 1, on ne prétend donc pas que $N$ est premier : on affirme que $N > 1$ possède un diviseur premier $q$, qui ne peut être aucun des $p_i$ de la liste, ce qui contredit l'hypothèse que la liste contient tous les nombres premiers.`,
          skills: ["Nombres premiers", "Raisonnement par l'absurde", "Division euclidienne", "Logique"],
        },
        {
          id: "3",
          label: "3.",
          prompt: r`Parmi les cinq propositions suivantes, cocher celles qui sont vraies (chaque réponse devra être justifiée).`,
          options: [
            r`Il existe une infinité de nombres premiers.`,
            r`Le produit de deux nombres premiers est toujours un nombre premier.`,
            r`Tout entier naturel strictement supérieur à $1$ possède au moins un diviseur qui est un nombre premier.`,
            r`La somme de deux nombres premiers distincts est toujours un nombre pair.`,
            r`Pour tout entier naturel non nul $n$, si $n^2$ est pair, alors $n$ est pair.`,
          ],
          answer: { type: "multi", correct: [0, 2, 4] },
          points: 1.25,
          solution: r`Analysons chaque proposition.

- Proposition 1 (vraie) : c'est le résultat de la démonstration par l'absurde de la question 1.

- Proposition 2 (fausse) : $2$ et $3$ sont premiers, mais $2 \times 3 = 6 = 2 \times 3$ n'est pas premier (il possède les diviseurs $1$, $2$, $3$ et $6$).

- Proposition 3 (vraie) : c'est le théorème admis dans l'énoncé. On peut le comprendre ainsi : parmi les diviseurs de l'entier $n > 1$, prenons le plus petit diviseur $d$ strictement supérieur à $1$. Si $d$ n'était pas premier, il s'écrirait $d = ab$ avec $1 < a < d$ ; alors $a$ diviserait $n$ et serait un diviseur de $n$ strictement supérieur à $1$ et plus petit que $d$, ce qui contredit la minimalité de $d$. Donc $d$ est premier.

- Proposition 4 (fausse) : $2$ et $5$ sont deux nombres premiers distincts, mais $2 + 5 = 7$ est impair. Le contre-exemple vient du fait que $2$ est le seul nombre premier pair.

- Proposition 5 (vraie) : démontrons-la par contraposée. Si $n$ est impair, alors $n = 2k + 1$ pour un certain $k \in \mathbb{N}$, donc
$$n^2 = (2k + 1)^2 = 4k^2 + 4k + 1 = 2(2k^2 + 2k) + 1$$
est impair. Ainsi, par contraposée, si $n^2$ est pair, alors $n$ est pair.

Les propositions vraies sont les propositions 1, 3 et 5.`,
          skills: ["Nombres premiers", "Contre-exemple", "Contraposée", "Parité", "Synthèse"],
        },
        {
          id: "4",
          label: "4.",
          prompt: r`**Pour aller plus loin.** On dit que $(p\,;\,p+2\,;\,p+4)$ est un triplet de nombres premiers lorsque $p$, $p+2$ et $p+4$ sont tous les trois des nombres premiers. Par exemple, $(3\,;\,5\,;\,7)$ est un tel triplet. Déterminer l'unique valeur de $p$ pour laquelle $p$, $p+2$ et $p+4$ sont tous les trois premiers.`,
          answer: { type: "numeric", value: 3, tolerance: 0 },
          points: 1.75,
          solution: r`Soit $p$ un nombre premier tel que $p$, $p + 2$ et $p + 4$ soient tous les trois premiers. Étudions le reste de la division euclidienne de $p$ par $3$. Il n'y a que trois cas : $p$ est de la forme $3k$, $3k + 1$ ou $3k + 2$.

- **Cas 1 : $p = 3k$.** Comme $p$ est premier et divisible par $3$, on a nécessairement $p = 3$. On vérifie alors que $p + 2 = 5$ et $p + 4 = 7$ sont bien premiers : $(3\,;\,5\,;\,7)$ est un triplet qui convient.

- **Cas 2 : $p = 3k + 1$.** Alors
$$p + 2 = 3k + 3 = 3(k + 1)$$
est divisible par $3$. De plus, $p$ est premier et $p \neq 3$ (car $p = 3k + 1$ n'est pas multiple de $3$), donc $p \geqslant 2$ et en fait $p + 2 > 3$ : en effet, le plus petit nombre premier de la forme $3k + 1$ est $7$, ce qui donne $p + 2 \geqslant 9$. Ainsi $p + 2$ est divisible par $3$ et strictement supérieur à $3$ : il n'est pas premier, ce qui est exclu.

- **Cas 3 : $p = 3k + 2$.** Alors
$$p + 4 = 3k + 6 = 3(k + 2)$$
est divisible par $3$. De plus, $p \geqslant 2$, donc $p + 4 \geqslant 6 > 3$. Ainsi $p + 4$ est divisible par $3$ et strictement supérieur à $3$ : il n'est pas premier, ce qui est exclu. (Ce cas englobe $p = 2$, pour lequel $p + 4 = 6$ n'est pas premier.)

Seul le premier cas est possible, et il donne $p = 3$. La valeur cherchée est donc $3$, et le triplet correspondant est $(3\,;\,5\,;\,7)$.`,
          skills: ["Nombres premiers", "Disjonction de cas", "Division euclidienne", "Pour aller plus loin"],
        },
      ],
    },
  ],
};

export default exam;
