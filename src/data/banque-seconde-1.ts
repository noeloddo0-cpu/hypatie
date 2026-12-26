import type { ExerciseInput } from "./types";

const r = String.raw;

/**
 * Banque d'entraînement — Seconde, chapitres 1 à 3.
 * 15 exercices par chapitre : 5 de difficulté 1, 6 de difficulté 2, 4 de difficulté 3.
 * Chaque série contient 4 QCM, 2 multi, 6 numériques, 1 expression et 2 réponses courtes.
 */
export const banqueSeconde1: Record<string, ExerciseInput[]> = {
  // -------------------------------------------------------------------------
  // LOGIQUE, ENSEMBLES ET RAISONNEMENT
  // -------------------------------------------------------------------------
  "2nde-logique": [
    {
      title: "Négation d'une implication",
      prompt: r`Quelle est la négation de l'implication « si $ABCD$ est un carré, alors ses diagonales ont la même longueur » ?`,
      type: "qcm",
      options: [
        r`Si $ABCD$ n'est pas un carré, alors ses diagonales n'ont pas la même longueur.`,
        r`Si les diagonales de $ABCD$ n'ont pas la même longueur, alors $ABCD$ n'est pas un carré.`,
        r`$ABCD$ est un carré et ses diagonales n'ont pas la même longueur.`,
        r`$ABCD$ n'est pas un carré et ses diagonales ont la même longueur.`,
      ],
      answer: { type: "qcm", correct: [2] },
      hint: r`La négation de $P \Rightarrow Q$ est « $P$ et non $Q$ ».`,
      solution: r`Une implication $P \Rightarrow Q$ est fausse uniquement lorsque $P$ est vraie et $Q$ est fausse. Sa négation est donc « $P$ et $\overline{Q}$ », soit : « $ABCD$ est un carré et ses diagonales n'ont pas la même longueur. » La deuxième proposition est la contraposée, pas la négation.`,
      difficulty: 1,
      skills: ["Négation", "Implication"],
    },
    {
      title: "Valeur de vérité d'une implication",
      prompt: r`Pour tout entier relatif $n$, l'implication « $n^2$ est impair $\Rightarrow n$ est pair » est-elle vraie ou fausse ?`,
      type: "short",
      answer: {
        type: "short",
        accepted: ["fausse", "faux", "elle est fausse", "l'implication est fausse", "cette implication est fausse", "fausse car n = 3 est un contre-exemple"],
      },
      hint: "Cherche un entier impair dont le carré est impair.",
      solution: r`Prenons $n = 3$ : $n^2 = 9$ est impair, mais $n = 3$ n'est pas pair. L'hypothèse est vraie et la conclusion est fausse : l'implication est donc fausse et $n = 3$ est un contre-exemple. En revanche $n = 2$ ne réfute rien, car $n^2 = 4$ n'est pas impair.`,
      difficulty: 1,
      skills: ["Implication", "Contre-exemple"],
    },
    {
      title: "Intersection et réunion d'intervalles",
      prompt: r`Pour $A = [-3\,;\,2]$ et $B = ]-1\,;\,5]$, quelles égalités sont vraies ?`,
      type: "multi",
      options: [
        r`$A \cap B = ]-1\,;\,2]$`,
        r`$A \cup B = [-3\,;\,5]$`,
        r`$A \cap B = [-1\,;\,2]$`,
        r`$A \cup B = ]-3\,;\,5[$`,
      ],
      answer: { type: "multi", correct: [0, 1] },
      hint: "Pour l'intersection, garde les réels présents dans les deux intervalles en respectant les crochets.",
      solution: r`$A \cap B$ contient les réels $\ge -3$ et $\le 2$ qui sont aussi $> -1$ et $\le 5$ : c'est $]-1\,;\,2]$. La borne $-1$ est exclue car absente de $B$, la borne $2$ est incluse car présente dans les deux. La réunion $A \cup B$ est l'intervalle qui va du plus petit réel au plus grand : tous les réels de $-3$ à $5$ sont couverts (les deux intervalles se chevauchent), donc $A \cup B = [-3\,;\,5]$.`,
      difficulty: 1,
      skills: ["Ensembles", "Intervalles"],
    },
    {
      title: "Complémentaire dans un ensemble fini",
      prompt: r`Dans $E = \{1\,;\,2\,;\,3\,;\,4\,;\,5\,;\,6\,;\,7\,;\,8\}$, on pose $A = \{x \in E \mid x \text{ est pair}\}$. Combien d'éléments possède le complémentaire $\overline{A}$ de $A$ dans $E$ ?`,
      type: "numeric",
      answer: { type: "numeric", value: 4, tolerance: 0 },
      hint: "Compte les entiers impairs de 1 à 8.",
      solution: r`Les éléments de $A$ sont $2, 4, 6, 8$ : il y en a $4$. Le complémentaire $\overline{A} = E \setminus A = \{1\,;\,3\,;\,5\,;\,7\}$ contient donc $8 - 4 = 4$ éléments.`,
      difficulty: 1,
      skills: ["Ensembles", "Complémentaire"],
    },
    {
      title: "Cardinal d'une réunion finie",
      prompt: r`On pose $A = \{1\,;\,2\,;\,3\,;\,4\}$ et $B = \{3\,;\,4\,;\,5\,;\,6\,;\,7\}$. Combien d'éléments possède l'ensemble $A \cup B$ ?`,
      type: "numeric",
      answer: { type: "numeric", value: 7, tolerance: 0 },
      hint: r`Compte les éléments de $A$, ceux de $B$, puis retire ceux comptés deux fois.`,
      solution: r`$A \cup B = \{1\,;\,2\,;\,3\,;\,4\,;\,5\,;\,6\,;\,7\}$, donc $\operatorname{Card}(A \cup B) = 7$. On peut aussi utiliser la formule du crible : $\operatorname{Card}(A \cap B) = \operatorname{Card}(\{3\,;\,4\}) = 2$, donc $\operatorname{Card}(A \cup B) = 4 + 5 - 2 = 7$.`,
      difficulty: 1,
      skills: ["Ensembles", "Réunion", "Cardinal"],
    },
    {
      title: "Réciproque et contraposée",
      prompt: r`On considère l'implication : « si $x = 2$, alors $x^2 = 4$ ». Quelles affirmations sont vraies ?`,
      type: "multi",
      options: [
        r`Sa réciproque est « si $x^2 = 4$, alors $x = 2$ » et elle est fausse.`,
        r`Sa contraposée est « si $x^2 \ne 4$, alors $x \ne 2$ » et elle est vraie.`,
        r`Sa réciproque est vraie.`,
        r`Sa contraposée est fausse.`,
      ],
      answer: { type: "multi", correct: [0, 1] },
      hint: "La contraposée a toujours la même valeur de vérité que l'implication ; la réciproque peut être fausse.",
      solution: r`L'implication « $x = 2 \Rightarrow x^2 = 4$ » est vraie. Sa contraposée, « $x^2 \ne 4 \Rightarrow x \ne 2$ », est équivalente donc vraie : en effet, si $x^2 \ne 4$, alors $x$ ne peut pas valoir $2$. Sa réciproque est « $x^2 = 4 \Rightarrow x = 2$ » : elle est fausse, car $x = -2$ vérifie $x^2 = 4$ sans valoir $2$.`,
      difficulty: 2,
      skills: ["Réciproque", "Contraposée"],
    },
    {
      title: "Nier un énoncé avec deux quantificateurs",
      prompt: r`La négation de « $\exists x \in \mathbb{R},\ \forall y \in \mathbb{R},\ x + y > 0$ » est :`,
      type: "qcm",
      options: [
        r`$\forall x \in \mathbb{R},\ \exists y \in \mathbb{R},\ x + y \le 0$`,
        r`$\forall x \in \mathbb{R},\ \forall y \in \mathbb{R},\ x + y \le 0$`,
        r`$\exists x \in \mathbb{R},\ \exists y \in \mathbb{R},\ x + y \le 0$`,
        r`$\exists x \in \mathbb{R},\ \forall y \in \mathbb{R},\ x + y \le 0$`,
      ],
      answer: { type: "qcm", correct: [0] },
      hint: "Les deux quantificateurs s'inversent dans le même ordre et « > » devient « ≤ ».",
      solution: r`On nie de gauche à droite : $\exists x$ devient $\forall x$, puis $\forall y$ devient $\exists y$, et $x + y > 0$ devient $x + y \le 0$. On obtient : $\forall x \in \mathbb{R},\ \exists y \in \mathbb{R},\ x + y \le 0$. (C'est vrai : pour tout $x$, on choisit $y = -x$, qui donne $x + y = 0 \le 0$.)`,
      difficulty: 2,
      skills: ["Quantificateurs", "Négation"],
    },
    {
      title: "Exprimer n² + 2n pour un entier pair",
      prompt: r`Un entier pair s'écrit $n = 2x$ avec $x \in \mathbb{Z}$. Exprimer $n^2 + 2n$ en fonction de $x$, sous forme développée.`,
      type: "expression",
      answer: { type: "expression", expected: "4*x^2+4*x", variable: "x" },
      hint: r`Remplace $n$ par $2x$ : $n^2 = (2x)^2$ et $2n = 2 \times 2x$.`,
      solution: r`On remplace $n$ par $2x$ :
$$n^2 + 2n = (2x)^2 + 2 \times (2x) = 4x^2 + 4x.$$
On peut aussi factoriser : $4x^2 + 4x = 4x(x + 1)$. Cette expression est toujours divisible par $8$, car $x(x+1)$ est pair (produit de deux entiers consécutifs).`,
      difficulty: 2,
      skills: ["Développement", "Parité", "Calcul algébrique"],
    },
    {
      title: "Nombre de parties d'un ensemble",
      prompt: r`Combien de parties (sous-ensembles) l'ensemble $E = \{a\,;\,b\,;\,c\,;\,d\,;\,e\}$ possède-t-il ?`,
      type: "numeric",
      answer: { type: "numeric", value: 32, tolerance: 0 },
      hint: "Pour construire une partie, on décide pour chaque élément s'il y est ou non.",
      solution: r`Pour chacun des $5$ éléments de $E$, il y a deux choix : le mettre dans la partie ou non. Il y a donc $2 \times 2 \times 2 \times 2 \times 2 = 2^5 = 32$ parties (dont $\varnothing$ et $E$).`,
      difficulty: 2,
      skills: ["Ensembles", "Dénombrement"],
    },
    {
      title: "Cardinal d'une union",
      prompt: r`Parmi $60$ élèves, $35$ font de la musique, $28$ font du sport et $12$ pratiquent les deux. Combien d'élèves ne pratiquent ni l'un ni l'autre ?`,
      type: "numeric",
      answer: { type: "numeric", value: 9, tolerance: 0 },
      hint: r`Applique $\operatorname{Card}(A \cup B) = \operatorname{Card}(A) + \operatorname{Card}(B) - \operatorname{Card}(A \cap B)$.`,
      solution: r`Notons $M$ l'ensemble des musiciens et $S$ celui des sportifs. Le nombre d'élèves pratiquant au moins une activité est $\operatorname{Card}(M \cup S) = \operatorname{Card}(M) + \operatorname{Card}(S) - \operatorname{Card}(M \cap S) = 35 + 28 - 12 = 51$. Il reste donc $60 - 51 = 9$ élèves qui ne pratiquent ni l'un ni l'autre.`,
      difficulty: 2,
      skills: ["Ensembles", "Cardinal", "Formule du crible"],
    },
    {
      title: "Réfuter une propriété sur les entiers",
      prompt: r`Soit la propriété : « pour tout entier naturel $n$, $n^2 + n + 41$ est un nombre premier ». En testant $n = 0, 1, 2, \dots$, quelle est la plus petite valeur de $n$ qui réfute cette propriété ?`,
      type: "numeric",
      answer: { type: "numeric", value: 40, tolerance: 0 },
      hint: r`Calcule $n^2 + n + 41$ pour $n = 41$, puis regarde si $n = 40$ donne déjà un nombre composé : $40^2 + 40 + 41 = 40 \times 41 + 41$.`,
      solution: r`Pour $n = 40$ : $n^2 + n + 41 = 1600 + 40 + 41 = 1641$. Or $1641 = 41 \times 40 + 41 = 41 \times 41 = 41^2$, qui n'est pas premier (c'est le carré de $41$). Pour $n = 41$ on trouve aussi un multiple de $41$. Il se trouve que pour $0 \le n \le 39$ l'expression est bien première : le plus petit contre-exemple est donc $n = 40$.`,
      difficulty: 2,
      skills: ["Contre-exemple", "Nombres premiers", "Factorisation"],
    },
    {
      title: "Négation d'une propriété de suite",
      prompt: r`Quelle est la négation de la proposition : « il existe un entier $n_0$ tel que pour tout entier $n \ge n_0$, $u_n > 0$ » ?`,
      type: "qcm",
      options: [
        r`Pour tout entier $n_0$, il existe un entier $n \ge n_0$ tel que $u_n \le 0$.`,
        r`Il existe un entier $n_0$ tel que pour tout entier $n \ge n_0$, $u_n \le 0$.`,
        r`Pour tout entier $n_0$ et pour tout entier $n \ge n_0$, $u_n \le 0$.`,
        r`Il existe un entier $n_0$ tel que pour tout entier $n \ge n_0$, $u_n < 0$.`,
      ],
      answer: { type: "qcm", correct: [0] },
      hint: "« Il existe » devient « pour tout », puis « pour tout » devient « il existe », et « > » devient « ≤ ».",
      solution: r`On nie de gauche à droite : $\exists n_0$ devient $\forall n_0$, $\forall n \ge n_0$ devient $\exists n \ge n_0$, et $u_n > 0$ devient $u_n \le 0$. La négation est donc : « pour tout entier $n_0$, il existe un entier $n \ge n_0$ tel que $u_n \le 0$ ».`,
      difficulty: 3,
      skills: ["Quantificateurs", "Négation"],
    },
    {
      title: "Irrationalité de la racine de 3",
      prompt: r`On veut démontrer par l'absurde que $\sqrt3$ n'est pas rationnel. On suppose donc $\sqrt3 = \frac{p}{q}$ avec $p, q \in \mathbb{N}^*$ et $\operatorname{PGCD}(p,q) = 1$, puis on écrit $p = 3p'$ et $q = 3q'$. Quelle conclusion obtient-on ?`,
      type: "qcm",
      options: [
        r`$3pq = 3p'q'$, donc $pq = p'q'$, ce qui est absurde car $p$ et $q$ sont premiers entre eux.`,
        r`$p$ et $q$ sont à la fois pairs et impairs, ce qui est absurde.`,
        r`$p$ et $q$ sont tous deux multiples de $3$, ce qui contredit $\operatorname{PGCD}(p,q) = 1$.`,
        r`$p'q'$ est un multiple de $9$, ce qui contredit le fait que $\sqrt3$ est irrationnel.`,
      ],
      answer: { type: "qcm", correct: [2] },
      hint: r`L'équation de départ est $p^2 = 3q^2$ : si $3 \mid p^2$, alors $3 \mid p$ (à justifier par disjonction de cas).`,
      solution: r`On part de $\sqrt3 = \frac pq$, donc $p^2 = 3q^2$. Comme $3$ divise $p^2$, $3$ divise $p$ : en effet, si $p \equiv 1$ ou $2 \pmod 3$, alors $p^2 \equiv 1 \pmod 3$. On écrit $p = 3p'$, d'où $9p'^2 = 3q^2$, soit $q^2 = 3p'^2$. Ainsi $3 \mid q^2$, donc $3 \mid q$, et $q = 3q'$. Finalement $p$ et $q$ sont tous deux divisibles par $3$, ce qui contredit $\operatorname{PGCD}(p,q) = 1$. L'hypothèse est absurde : $\sqrt3 \notin \mathbb{Q}$.`,
      difficulty: 3,
      skills: ["Raisonnement par l'absurde", "Nombres premiers", "Parité"],
    },
    {
      title: "Cardinal d'une intersection et d'une réunion",
      prompt: r`Dans un ensemble $E$ de $100$ éléments, deux parties $A$ et $B$ vérifient $\operatorname{Card}(A) = 42$, $\operatorname{Card}(B) = 57$ et $\operatorname{Card}(A \cup B) = 80$. Combien vaut $\operatorname{Card}(\overline{A} \cap \overline{B})$ ?`,
      type: "numeric",
      answer: { type: "numeric", value: 20, tolerance: 0 },
      hint: r`$\overline{A} \cap \overline{B} = \overline{A \cup B}$ d'après une loi de De Morgan.`,
      solution: r`D'après la loi de De Morgan, $\overline{A} \cap \overline{B} = \overline{A \cup B}$. Son cardinal vaut donc $\operatorname{Card}(E) - \operatorname{Card}(A \cup B) = 100 - 80 = 20$. (On peut vérifier au passage que $\operatorname{Card}(A \cap B) = 42 + 57 - 80 = 19$.)`,
      difficulty: 3,
      skills: ["Ensembles", "De Morgan", "Cardinal"],
    },
    {
      title: "Retrouver le cardinal d'un ensemble",
      prompt: r`Un ensemble fini $E$ possède exactement $63$ parties non vides. Combien d'éléments possède $E$ ?`,
      type: "short",
      answer: { type: "short", accepted: ["6", "six", "n = 6", "n=6", "6 elements", "cardinal 6"] },
      hint: "Un ensemble de n éléments possède 2^n parties en tout, dont une seule est vide.",
      solution: r`Si $E$ possède $n$ éléments, il possède $2^n$ parties : pour chaque élément, on choisit de le mettre dans la partie ou non. Parmi ces parties, une seule est vide, donc le nombre de parties non vides est $2^n - 1$. On résout $2^n - 1 = 63$, soit $2^n = 64 = 2^6$. Donc $n = 6$ : l'ensemble $E$ possède $6$ éléments.`,
      difficulty: 3,
      skills: ["Ensembles", "Dénombrement", "Puissances de 2"],
    },
  ],

  // -------------------------------------------------------------------------
  // NOMBRES RÉELS, INTERVALLES ET VALEUR ABSOLUE
  // -------------------------------------------------------------------------
  "2nde-reels": [
    {
      title: "Reconnaître un nombre irrationnel",
      prompt: r`Parmi les nombres suivants, lequel est irrationnel ?`,
      type: "qcm",
      options: [r`$\sqrt{9}$`, r`$\frac{22}{7}$`, r`$\sqrt{12}$`, r`$0{,}125$`],
      answer: { type: "qcm", correct: [2] },
      hint: "Un irrationnel n'est ni entier, ni décimal, ni quotient de deux entiers.",
      solution: r`$\sqrt{9} = 3$ est entier, donc rationnel. $\frac{22}{7}$ est un quotient d'entiers, donc rationnel (et son écriture décimale est infinie périodique). $0{,}125 = \frac18$ est décimal, donc rationnel. Enfin $12 = 4 \times 3$, donc $\sqrt{12} = 2\sqrt3$ : si $\sqrt{12}$ était rationnel, $\sqrt3 = \frac{\sqrt{12}}{2}$ le serait aussi, ce qui est faux. Le seul irrationnel est donc $\sqrt{12}$.`,
      difficulty: 1,
      skills: ["Ensembles de nombres", "Racines carrées"],
    },
    {
      title: "Valeur absolue et intervalle ouvert",
      prompt: r`L'ensemble des réels $x$ tels que $|x - 4| < 2$ est :`,
      type: "qcm",
      options: [
        r`$[2\,;\,6]$`,
        r`$]2\,;\,6[$`,
        r`$]-2\,;\,6[$`,
        r`$]-\infty\,;\,2[ \cup ]6\,;\,+\infty[$`,
      ],
      answer: { type: "qcm", correct: [1] },
      hint: "Distance de x à 4 strictement inférieure à 2 : les bornes sont exclues.",
      solution: r`$|x - 4| < 2 \iff -2 < x - 4 < 2 \iff 2 < x < 6$ (on ajoute $4$ à chaque membre). L'inégalité étant stricte, les bornes $2$ et $6$ sont exclues : l'ensemble est $]2\,;\,6[$.`,
      difficulty: 2,
      skills: ["Valeur absolue", "Intervalles"],
    },
    {
      title: "Simplifier une somme de valeurs absolues",
      prompt: r`Pour tout réel $x \in [-1\,;\,2]$, l'expression $|x - 2| + |x + 1|$ est égale à :`,
      type: "qcm",
      options: [r`$3$`, r`$2x - 1$`, r`$1 - 2x$`, r`$2x + 3$`],
      answer: { type: "qcm", correct: [0] },
      hint: "Dans cet intervalle, détermine le signe de x − 2 puis celui de x + 1.",
      solution: r`Si $x \in [-1\,;\,2]$, alors $x - 2 \le 0$ donc $|x - 2| = 2 - x$, et $x + 1 \ge 0$ donc $|x + 1| = x + 1$. La somme vaut $(2 - x) + (x + 1) = 3$, constante sur $[-1\,;\,2]$. On vérifie aux bornes : pour $x = -1$, $|-3| + |0| = 3$ ; pour $x = 2$, $|0| + |3| = 3$.`,
      difficulty: 3,
      skills: ["Valeur absolue", "Disjonction de cas", "Intervalle"],
    },
    {
      title: "Un quotient est-il décimal ?",
      prompt: r`Quelle affirmation est vraie ?`,
      type: "qcm",
      options: [
        r`$\frac{7}{40} \in \mathbb{D}$`,
        r`$\frac{7}{40} \in \mathbb{Q}$ mais $\frac{7}{40} \notin \mathbb{D}$`,
        r`$\frac{7}{40} \notin \mathbb{Q}$`,
        r`$\frac{7}{40}$ est irrationnel.`,
      ],
      answer: { type: "qcm", correct: [0] },
      hint: r`$40 = 2^3 \times 5$ : le dénominateur n'a que des facteurs $2$ et $5$.`,
      solution: r`$\frac{7}{40} = \frac{7}{2^3 \times 5} = \frac{7 \times 5^2}{2^3 \times 5^3} = \frac{175}{1000} = 0{,}175$. L'écriture décimale est finie, donc $\frac{7}{40}$ est un décimal : $\frac{7}{40} \in \mathbb{D}$. Plus généralement, une fraction irréductible est décimale si et seulement si son dénominateur n'a que des facteurs premiers $2$ et $5$.`,
      difficulty: 1,
      skills: ["Ensembles de nombres", "Décomposition en facteurs premiers"],
    },
    {
      title: "Classer des nombres",
      prompt: r`Parmi les nombres suivants, lesquels sont rationnels ?`,
      type: "multi",
      options: [
        r`$\frac{\sqrt{9}}{4}$`,
        r`$\frac{7}{3}$`,
        r`$\sqrt{5}$`,
        r`$\pi$`,
        r`$\frac{1}{\sqrt{4}}$`,
      ],
      answer: { type: "multi", correct: [0, 1, 4] },
      hint: "Calcule les racines de carrés parfaits et souviens-toi que π et √5 sont irrationnels.",
      solution: r`$\frac{\sqrt9}{4} = \frac34$ est rationnel. $\frac73$ est le quotient de deux entiers, donc rationnel. $\frac{1}{\sqrt4} = \frac12$ est rationnel. En revanche $\sqrt5$ est irrationnel (par l'absurde, avec le même raisonnement que pour $\sqrt2$ : $5 \mid p^2 \Rightarrow 5 \mid p$) et $\pi$ est irrationnel. Les nombres rationnels sont donc $\frac{\sqrt9}{4}$, $\frac73$ et $\frac{1}{\sqrt4}$.`,
      difficulty: 2,
      skills: ["Ensembles de nombres", "Racines carrées"],
    },
    {
      title: "Propriétés de la valeur absolue",
      prompt: r`Quelles affirmations sont vraies pour tous réels $x$ et $y$ ?`,
      type: "multi",
      options: [
        r`$|x + y| = |x| + |y|$`,
        r`$|x - y| = |y - x|$`,
        r`$|xy| = |x| \times |y|$`,
        r`$|x + y| \le |x| + |y|$`,
        r`$\sqrt{x^2} = x$`,
      ],
      answer: { type: "multi", correct: [1, 2, 3] },
      hint: "Teste avec x = 1 et y = −2 pour les égalités, et souviens-toi que √(x²) = |x|.",
      solution: r`$|x + y| = |x| + |y|$ est faux en général : avec $x = 1$ et $y = -2$, $|x+y| = 1$ alors que $|x|+|y| = 3$. En revanche $|x - y| = |-(y - x)| = |y - x|$ est toujours vrai, ainsi que $|xy| = |x| \times |y|$ (le produit de deux réels a pour valeur absolue le produit des valeurs absolues). L'inégalité triangulaire $|x + y| \le |x| + |y|$ est toujours vraie. Enfin $\sqrt{x^2} = |x|$ et non $x$ : pour $x = -3$, $\sqrt{(-3)^2} = 3 \ne -3$. Les affirmations vraies sont donc la deuxième, la troisième et la quatrième.`,
      difficulty: 3,
      skills: ["Valeur absolue", "Inégalité triangulaire", "Contre-exemple"],
    },
    {
      title: "Calculer une expression avec des valeurs absolues",
      prompt: r`Calculer $|-5| + |3 - 8| - |2 \times (-3)|$.`,
      type: "numeric",
      answer: { type: "numeric", value: 4, tolerance: 0 },
      hint: "Calcule chaque valeur absolue séparément avant d'additionner.",
      solution: r`$|-5| = 5$, $|3 - 8| = |-5| = 5$ et $|2 \times (-3)| = |-6| = 6$. Donc l'expression vaut $5 + 5 - 6 = 4$.`,
      difficulty: 1,
      skills: ["Valeur absolue", "Calcul"],
    },
    {
      title: "Écriture décimale d'une fraction",
      prompt: r`Quelle est l'écriture décimale exacte de $\frac{5}{8}$ ?`,
      type: "numeric",
      answer: { type: "numeric", value: 0.625, tolerance: 0 },
      hint: "Multiplie le numérateur et le dénominateur par 125 pour obtenir un dénominateur égal à 1000.",
      solution: r`$\frac{5}{8} = \frac{5 \times 125}{8 \times 125} = \frac{625}{1000} = 0{,}625$. On peut aussi faire la division : $5 \div 8 = 0{,}625$.`,
      difficulty: 1,
      skills: ["Ensembles de nombres", "Fractions"],
    },
    {
      title: "Entiers solutions d'une inéquation",
      prompt: r`Combien d'entiers relatifs $x$ vérifient $|2x - 3| \le 5$ ?`,
      type: "numeric",
      answer: { type: "numeric", value: 6, tolerance: 0 },
      hint: r`$|2x - 3| \le 5 \iff -5 \le 2x - 3 \le 5$ : isole $x$ au centre.`,
      solution: r`$|2x - 3| \le 5 \iff -5 \le 2x - 3 \le 5 \iff -2 \le 2x \le 8 \iff -1 \le x \le 4$. Les entiers relatifs solutions sont $-1, 0, 1, 2, 3, 4$, soit $6$ entiers.`,
      difficulty: 2,
      skills: ["Valeur absolue", "Inéquations", "Dénombrement"],
    },
    {
      title: "Compter les entiers d'une réunion d'intervalles",
      prompt: r`On pose $A = ]-4\,;\,1]$ et $B = [0\,;\,5[$. Combien d'entiers relatifs appartiennent à $A \cup B$ ?`,
      type: "numeric",
      answer: { type: "numeric", value: 8, tolerance: 0 },
      hint: "Les intervalles se chevauchent sur [0 ; 1] : la réunion est un seul intervalle.",
      solution: r`Comme $A$ et $B$ se chevauchent (leur intersection est $[0\,;\,1]$), leur réunion est l'intervalle $A \cup B = ]-4\,;\,5[$. Les entiers relatifs qu'il contient sont $-3, -2, -1, 0, 1, 2, 3, 4$, soit $8$ entiers. Attention : $-4$ et $5$ sont exclus.`,
      difficulty: 2,
      skills: ["Intervalles", "Réunion", "Dénombrement"],
    },
    {
      title: "Produit des solutions d'une équation avec deux valeurs absolues",
      prompt: r`Résoudre dans $\mathbb{R}$ l'équation $|2x - 1| = |x + 3|$. Quel est le produit des solutions ?`,
      type: "numeric",
      answer: { type: "numeric", value: -2.6666666666666665, tolerance: 0.001 },
      hint: r`$|A| = |B|$ équivaut à $A = B$ ou $A = -B$.`,
      solution: r`$|2x - 1| = |x + 3|$ équivaut à $2x - 1 = x + 3$ ou $2x - 1 = -(x + 3)$.

- Premier cas : $2x - x = 3 + 1$, donc $x = 4$.
- Second cas : $2x - 1 = -x - 3$, donc $3x = -2$ et $x = -\frac23$.

Les solutions sont $4$ et $-\frac23$. Leur produit vaut $4 \times \left(-\frac23\right) = -\frac83 \approx -2{,}667$.`,
      difficulty: 3,
      skills: ["Valeur absolue", "Équations"],
    },
    {
      title: "Plus grande solution d'une équation avec valeurs absolues",
      prompt: r`Résoudre dans $\mathbb{R}$ l'équation $|x + 4| = 2|x|$. Quelle est la plus grande solution ?`,
      type: "numeric",
      answer: { type: "numeric", value: 4, tolerance: 0 },
      hint: r`$|x + 4| = |2x|$ équivaut à $x + 4 = 2x$ ou $x + 4 = -2x$.`,
      solution: r`$|x + 4| = 2|x|$ s'écrit aussi $|x + 4| = |2x|$, ce qui équivaut à $x + 4 = 2x$ ou $x + 4 = -2x$.

- Premier cas : $x + 4 = 2x$, donc $x = 4$.
- Second cas : $x + 4 = -2x$, donc $3x = -4$ et $x = -\frac43$.

Les solutions sont $-\frac43$ et $4$. La plus grande solution est donc $4$.`,
      difficulty: 3,
      skills: ["Valeur absolue", "Équations", "Disjonction de cas"],
    },
    {
      title: "Simplifier une valeur absolue avec un carré",
      prompt: r`Pour tout réel $x \ge 2$, simplifier l'expression $|x^2 - 4|$ (réponse en fonction de $x$).`,
      type: "expression",
      answer: { type: "expression", expected: "x^2-4", variable: "x" },
      hint: r`Pour $x \ge 2$, que vaut $x^2$ par rapport à $4$ ?`,
      solution: r`Si $x \ge 2$, alors, comme la fonction carré est croissante sur $[0\,;\,+\infty[$, $x^2 \ge 2^2 = 4$. Donc $x^2 - 4 \ge 0$, et ainsi $|x^2 - 4| = x^2 - 4$.`,
      difficulty: 2,
      skills: ["Valeur absolue", "Inégalités", "Calcul algébrique"],
    },
    {
      title: "Une valeur absolue ne peut pas être négative",
      prompt: r`Soit $S$ l'ensemble des réels $x$ tels que $|x| = -3$. Que vaut $S$ ? (Répondre « ensemble vide » s'il n'y a pas de solution.)`,
      type: "short",
      answer: {
        type: "short",
        accepted: ["ensemble vide", "vide", "aucune solution", "pas de solution", "s = ensemble vide", "l'ensemble vide", "aucune", "s", "s = ∅"],
      },
      hint: "Une valeur absolue est toujours positive ou nulle.",
      solution: r`Pour tout réel $x$, $|x| \ge 0$. L'égalité $|x| = -3$ est donc impossible, car $-3 < 0$. L'ensemble des solutions est l'ensemble vide : $S = \varnothing$.`,
      difficulty: 1,
      skills: ["Valeur absolue", "Équations"],
    },
    {
      title: "Signe d'un réel proche de 2",
      prompt: r`Soit $x$ un réel tel que $|x - 2| < 1$. Quel est le signe de $x$ ? (Répondre « positif » ou « négatif ».)`,
      type: "short",
      answer: {
        type: "short",
        accepted: ["positif", "strictement positif", "x est positif", "x est strictement positif", "x > 0", "x strictement positif"],
      },
      hint: r`$|x - 2| < 1$ donne un encadrement de $x$ : quelles sont ses bornes ?`,
      solution: r`$|x - 2| < 1 \iff -1 < x - 2 < 1 \iff 1 < x < 3$. Ainsi $x$ est strictement positif (et même supérieur à $1$).`,
      difficulty: 2,
      skills: ["Valeur absolue", "Inéquations", "Signe"],
    },
  ],

  // -------------------------------------------------------------------------
  // ARITHMÉTIQUE : MULTIPLES, DIVISEURS ET NOMBRES PREMIERS
  // -------------------------------------------------------------------------
  "2nde-arithmetique": [
    {
      title: "Critère de divisibilité par 9",
      prompt: r`Parmi les nombres suivants, lequel est divisible par $9$ ?`,
      type: "qcm",
      options: [r`$4563$`, r`$2347$`, r`$5129$`, r`$7124$`],
      answer: { type: "qcm", correct: [0] },
      hint: "Un entier est divisible par 9 si et seulement si la somme de ses chiffres est divisible par 9.",
      solution: r`On additionne les chiffres de chaque nombre.

- $4563$ : $4+5+6+3 = 18$, qui est divisible par $9$ ($18 = 2 \times 9$), donc $4563$ est divisible par $9$ (en effet $4563 = 9 \times 507$).
- $2347$ : $2+3+4+7 = 16$, non divisible par $9$.
- $5129$ : $5+1+2+9 = 17$, non divisible par $9$.
- $7124$ : $7+1+2+4 = 14$, non divisible par $9$.

Seul $4563$ est divisible par $9$.`,
      difficulty: 1,
      skills: ["Critères de divisibilité"],
    },
    {
      title: "Reste d'une division euclidienne",
      prompt: r`Quel est le reste de la division euclidienne de $137$ par $11$ ?`,
      type: "qcm",
      options: [r`$5$`, r`$4$`, r`$12$`, r`$7$`],
      answer: { type: "qcm", correct: [0] },
      hint: r`Cherche le plus grand multiple de $11$ inférieur ou égal à $137$.`,
      solution: r`On a $11 \times 12 = 132$ et $11 \times 13 = 143 > 137$. Donc $137 = 11 \times 12 + 5$. Le reste est $5$, et on vérifie qu'il est bien compris entre $0$ et $10$. (Remarque : $12$ ne peut pas être un reste puisqu'un reste est toujours strictement inférieur au diviseur $11$.)`,
      difficulty: 1,
      skills: ["Division euclidienne"],
    },
    {
      title: "PGCD par l'algorithme d'Euclide",
      prompt: r`Calculer le PGCD de $48$ et $75$.`,
      type: "numeric",
      answer: { type: "numeric", value: 3, tolerance: 0 },
      hint: "Enchaîne les divisions euclidiennes : 75 = 1 × 48 + 27, puis continue.",
      solution: r`On applique l'algorithme d'Euclide :
$$75 = 1 \times 48 + 27, \qquad 48 = 1 \times 27 + 21, \qquad 27 = 1 \times 21 + 6,$$
$$21 = 3 \times 6 + 3, \qquad 6 = 2 \times 3 + 0.$$
Le dernier reste non nul est $3$, donc $\operatorname{PGCD}(48\,;\,75) = 3$. On peut vérifier avec les décompositions : $48 = 2^4 \times 3$ et $75 = 3 \times 5^2$, le seul facteur premier commun est $3$ avec l'exposant $1$.`,
      difficulty: 1,
      skills: ["PGCD", "Algorithme d'Euclide"],
    },
    {
      title: "Le seul nombre premier pair",
      prompt: r`Quel est le seul nombre premier qui soit pair ?`,
      type: "short",
      answer: { type: "short", accepted: ["2", "deux", "le nombre 2", "c'est 2", "nombre 2"] },
      hint: "Un nombre pair strictement supérieur à 2 est divisible par 2 et possède donc un autre diviseur que 1 et lui-même.",
      solution: r`Le nombre $2$ est premier (ses seuls diviseurs sont $1$ et $2$) et il est pair. Tout autre nombre pair $n > 2$ s'écrit $n = 2k$ avec $k \ge 2$, donc $2$ divise $n$ et $n$ possède au moins trois diviseurs : $1$, $2$ et $n$. Il n'est pas premier. Le seul nombre premier pair est donc $2$.`,
      difficulty: 1,
      skills: ["Nombres premiers"],
    },
    {
      title: "PGCD de deux nombres premiers distincts",
      prompt: r`Que vaut le PGCD de deux nombres premiers distincts ?`,
      type: "short",
      answer: { type: "short", accepted: ["1", "un", "pgcd = 1", "pgcd 1", "le pgcd vaut 1", "le pgcd est 1"] },
      hint: "Quels sont les diviseurs d'un nombre premier ?",
      solution: r`Soient $p$ et $q$ deux nombres premiers distincts. Les diviseurs positifs de $p$ sont $1$ et $p$. Si $p$ divisait $q$, alors $q = p \times k$ avec $k \in \mathbb{N}^*$ ; comme $p \ne q$, on aurait $k \ge 2$ et donc $q > p$, mais aussi $p$ serait un diviseur de $q$ autre que $1$ et $q$, ce qui contredit la primalité de $q$. Donc $p$ ne divise pas $q$, et le seul diviseur commun à $p$ et $q$ est $1$. Ainsi $\operatorname{PGCD}(p\,;\,q) = 1$.`,
      difficulty: 1,
      skills: ["PGCD", "Nombres premiers"],
    },
    {
      title: "Nombres premiers entre eux",
      prompt: r`Parmi les couples suivants, lequel est formé de deux nombres premiers entre eux ?`,
      type: "qcm",
      options: [
        r`$(14\,;\,35)$`,
        r`$(18\,;\,24)$`,
        r`$(21\,;\,40)$`,
        r`$(15\,;\,27)$`,
      ],
      answer: { type: "qcm", correct: [2] },
      hint: "Deux nombres sont premiers entre eux lorsque leur PGCD vaut 1.",
      solution: r`Deux nombres sont premiers entre eux si leur PGCD vaut $1$.

- $(14\,;\,35)$ : $14 = 2 \times 7$ et $35 = 5 \times 7$, donc $\operatorname{PGCD}(14\,;\,35) = 7$.
- $(18\,;\,24)$ : $18 = 2 \times 3^2$ et $24 = 2^3 \times 3$, donc $\operatorname{PGCD}(18\,;\,24) = 6$.
- $(21\,;\,40)$ : $21 = 3 \times 7$ et $40 = 2^3 \times 5$. Aucun facteur premier n'est commun, donc $\operatorname{PGCD}(21\,;\,40) = 1$.
- $(15\,;\,27)$ : $15 = 3 \times 5$ et $27 = 3^3$, donc $\operatorname{PGCD}(15\,;\,27) = 3$.

Le seul couple de nombres premiers entre eux est $(21\,;\,40)$.`,
      difficulty: 2,
      skills: ["PGCD", "Nombres premiers entre eux"],
    },
    {
      title: "Reconnaître les nombres premiers",
      prompt: r`Parmi les nombres suivants, lesquels sont premiers ?`,
      type: "multi",
      options: [r`$57$`, r`$61$`, r`$87$`, r`$97$`, r`$119$`],
      answer: { type: "multi", correct: [1, 3] },
      hint: r`Teste les diviseurs premiers $p$ tels que $p^2 \le n$ : 2, 3, 5, 7 pour les nombres inférieurs à 121.`,
      solution: r`- $57 = 3 \times 19$ n'est pas premier.
- $61$ : il n'est divisible ni par $2$, ni par $3$ ($6+1 = 7$), ni par $5$, ni par $7$ ($7 \times 8 = 56$ et $7 \times 9 = 63$). Comme $11^2 > 61$, c'est suffisant : $61$ est premier.
- $87 = 3 \times 29$ n'est pas premier.
- $97$ : il n'est divisible ni par $2$, ni par $3$ ($9+7 = 16$), ni par $5$, ni par $7$ ($7 \times 13 = 91$, $7 \times 14 = 98$). Comme $11^2 = 121 > 97$, $97$ est premier.
- $119 = 7 \times 17$ n'est pas premier.

Les nombres premiers sont donc $61$ et $97$.`,
      difficulty: 2,
      skills: ["Nombres premiers", "Test de primalité"],
    },
    {
      title: "Nombre de diviseurs de 100",
      prompt: r`Combien l'entier $100$ possède-t-il de diviseurs positifs ?`,
      type: "numeric",
      answer: { type: "numeric", value: 9, tolerance: 0 },
      hint: r`$100 = 2^2 \times 5^2$ : un diviseur s'écrit $2^i 5^j$ avec $0 \le i \le 2$ et $0 \le j \le 2$.`,
      solution: r`$100 = 2^2 \times 5^2$. Un diviseur positif de $100$ s'écrit $2^i \times 5^j$ avec $i \in \{0,1,2\}$ et $j \in \{0,1,2\}$ : il y a $3$ choix pour $i$ et $3$ choix pour $j$, soit $3 \times 3 = 9$ diviseurs. On peut vérifier en les listant : $1, 2, 4, 5, 10, 20, 25, 50, 100$.`,
      difficulty: 2,
      skills: ["Décomposition en facteurs premiers", "Diviseurs"],
    },
    {
      title: "PPCM par les facteurs premiers",
      prompt: r`Calculer le PPCM de $24$ et $90$.`,
      type: "numeric",
      answer: { type: "numeric", value: 360, tolerance: 0 },
      hint: r`$24 = 2^3 \times 3$ et $90 = 2 \times 3^2 \times 5$.`,
      solution: r`On décompose : $24 = 2^3 \times 3$ et $90 = 2 \times 3^2 \times 5$. Pour le PPCM, on prend chaque facteur premier avec le plus grand des deux exposants :
$$\operatorname{PPCM}(24\,;\,90) = 2^3 \times 3^2 \times 5 = 8 \times 9 \times 5 = 360.$$
On contrôle avec $\operatorname{PGCD}(24\,;\,90) = 2 \times 3 = 6$ : on a bien $6 \times 360 = 2160 = 24 \times 90$.`,
      difficulty: 2,
      skills: ["PPCM", "Décomposition en facteurs premiers"],
    },
    {
      title: "Compter des entiers congrus à 2 modulo 5",
      prompt: r`Combien d'entiers naturels $n$ vérifient $1 \le n \le 100$ et $n \equiv 2 \pmod 5$ ?`,
      type: "numeric",
      answer: { type: "numeric", value: 20, tolerance: 0 },
      hint: "Les nombres cherchés sont 2, 7, 12, …, 97 : ce sont les termes d'une suite de pas 5.",
      solution: r`Les entiers congrus à $2$ modulo $5$ s'écrivent $n = 5k + 2$ avec $k \in \mathbb{N}$. La condition $1 \le n \le 100$ devient $1 \le 5k + 2 \le 100$, donc $-1 \le 5k \le 98$, soit $0 \le k \le 19$ (car $5 \times 19 = 95$ et $5 \times 20 = 100$). Il y a donc $20$ valeurs de $k$ ($k = 0, 1, \dots, 19$), donc $20$ entiers : $2, 7, 12, \dots, 97$.`,
      difficulty: 2,
      skills: ["Congruences", "Division euclidienne", "Dénombrement"],
    },
    {
      title: "Exprimer n² − 1 pour un entier impair",
      prompt: r`Un entier impair s'écrit $n = 2x + 1$ avec $x \in \mathbb{Z}$. Exprimer $n^2 - 1$ en fonction de $x$, sous forme factorisée.`,
      type: "expression",
      answer: { type: "expression", expected: "4*x*(x+1)", variable: "x" },
      hint: "Développe $(2x+1)^2 - 1$, puis factorise par le facteur commun.",
      solution: r`On développe :
$$n^2 - 1 = (2x + 1)^2 - 1 = (4x^2 + 4x + 1) - 1 = 4x^2 + 4x = 4x(x + 1).$$
La forme factorisée est donc $4x(x + 1)$. (Bonus : parmi $x$ et $x + 1$, l'un est pair, donc $x(x+1)$ est pair et $n^2 - 1$ est en fait divisible par $8$.)`,
      difficulty: 2,
      skills: ["Développement", "Factorisation", "Divisibilité"],
    },
    {
      title: "Reste de 7^100 par 5",
      prompt: r`Quel est le reste de la division euclidienne de $7^{100}$ par $5$ ?`,
      type: "qcm",
      options: [r`$0$`, r`$1$`, r`$2$`, r`$4$`],
      answer: { type: "qcm", correct: [1] },
      hint: r`$7 \equiv 2 \pmod 5$ et les puissances de $2$ modulo $5$ forment un cycle de période $4$.`,
      solution: r`On a $7 \equiv 2 \pmod 5$, donc $7^{100} \equiv 2^{100} \pmod 5$. Calculons les puissances de $2$ modulo $5$ :
$$2^1 \equiv 2, \qquad 2^2 \equiv 4, \qquad 2^3 \equiv 8 \equiv 3, \qquad 2^4 \equiv 16 \equiv 1 \pmod 5.$$
Le cycle $2, 4, 3, 1$ est de période $4$. Or $100 = 4 \times 25$, donc
$$2^{100} = (2^4)^{25} \equiv 1^{25} = 1 \pmod 5.$$
Le reste de la division euclidienne de $7^{100}$ par $5$ est donc $1$.`,
      difficulty: 3,
      skills: ["Congruences", "Puissances", "Cycles"],
    },
    {
      title: "Quelles propriétés de divisibilité sont vraies ?",
      prompt: r`Pour tout entier naturel $n$, quelles affirmations sont vraies ?`,
      type: "multi",
      options: [
        r`Si $4 \mid n^2$, alors $4 \mid n$.`,
        r`Si $3 \mid n$, alors $9 \mid n^2$.`,
        r`Si $4 \mid n$, alors $8 \mid n^2$.`,
        r`Si $5 \mid n^2$, alors $5 \mid n$.`,
        r`Si $9 \mid n^2$, alors $9 \mid n$.`,
      ],
      answer: { type: "multi", correct: [1, 2, 3] },
      hint: "Pour les affirmations fausses, cherche un petit contre-exemple ; pour les vraies, écris n = 3k, n = 4k, ou utilise la primalité de 5.",
      solution: r`- « Si $4 \mid n^2$, alors $4 \mid n$ » est faux : pour $n = 2$, $n^2 = 4$ est divisible par $4$ mais $n = 2$ ne l'est pas.
- « Si $3 \mid n$, alors $9 \mid n^2$ » est vrai : $n = 3k$, donc $n^2 = 9k^2$.
- « Si $4 \mid n$, alors $8 \mid n^2$ » est vrai : $n = 4k$, donc $n^2 = 16k^2 = 8 \times 2k^2$.
- « Si $5 \mid n^2$, alors $5 \mid n$ » est vrai : si $n$ n'est pas divisible par $5$, alors $n \equiv 1, 2, 3$ ou $4 \pmod 5$, donc $n^2 \equiv 1$ ou $4 \pmod 5$, et $5$ ne divise pas $n^2$ (contraposée).
- « Si $9 \mid n^2$, alors $9 \mid n$ » est faux : pour $n = 3$, $n^2 = 9$ est divisible par $9$ mais $n = 3$ ne l'est pas.

Les affirmations vraies sont la deuxième, la troisième et la quatrième.`,
      difficulty: 3,
      skills: ["Divisibilité", "Contre-exemple", "Contraposée"],
    },
    {
      title: "Retrouver un nombre avec PGCD et PPCM",
      prompt: r`Deux entiers positifs $a$ et $b$ ont pour PGCD $12$ et pour PPCM $180$. On sait que $a = 36$. Que vaut $b$ ?`,
      type: "numeric",
      answer: { type: "numeric", value: 60, tolerance: 0 },
      hint: r`Utilise la relation $\operatorname{PGCD}(a\,;\,b) \times \operatorname{PPCM}(a\,;\,b) = ab$.`,
      solution: r`Pour deux entiers strictement positifs, on sait que
$$\operatorname{PGCD}(a\,;\,b) \times \operatorname{PPCM}(a\,;\,b) = a \times b.$$
Ici $12 \times 180 = 36 \times b$, donc $b = \frac{12 \times 180}{36} = \frac{2160}{36} = 60$. On vérifie : $36 = 2^2 \times 3^2$ et $60 = 2^2 \times 3 \times 5$, donc $\operatorname{PGCD}(36\,;\,60) = 2^2 \times 3 = 12$ et $\operatorname{PPCM}(36\,;\,60) = 2^2 \times 3^2 \times 5 = 180$. La réponse est $b = 60$.`,
      difficulty: 3,
      skills: ["PGCD", "PPCM", "Relation PGCD-PPCM"],
    },
    {
      title: "Reste de 3^100 par 7",
      prompt: r`Quel est le reste de la division euclidienne de $3^{100}$ par $7$ ?`,
      type: "numeric",
      answer: { type: "numeric", value: 4, tolerance: 0 },
      hint: r`Calcule les restes successifs de $3^1, 3^2, 3^3, \dots$ modulo $7$ jusqu'à voir réapparaître $1$, puis divise $100$ par la période.`,
      solution: r`On calcule les puissances de $3$ modulo $7$ :
$$3^1 \equiv 3, \quad 3^2 \equiv 2, \quad 3^3 \equiv 6, \quad 3^4 \equiv 4, \quad 3^5 \equiv 5, \quad 3^6 \equiv 1 \pmod 7.$$
Le cycle est de période $6$. On effectue la division euclidienne de $100$ par $6$ : $100 = 6 \times 16 + 4$. Alors
$$3^{100} = (3^6)^{16} \times 3^4 \equiv 1^{16} \times 3^4 = 81 \equiv 4 \pmod 7.$$
Le reste est donc $4$ (et on vérifie que $81 = 7 \times 11 + 4$).`,
      difficulty: 3,
      skills: ["Congruences", "Puissances", "Division euclidienne"],
    },
  ],
};
