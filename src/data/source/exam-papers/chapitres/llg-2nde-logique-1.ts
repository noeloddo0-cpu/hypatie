import type { Exam } from "../../../types";

const r = String.raw;

/**
 * Devoir type LLG / Henry-IV — Logique et ensembles n°1.
 * Trois exercices : ensembles, multiples et loi de De Morgan (6 pts) ;
 * quantificateurs, négation et contre-exemples (7 pts) ;
 * implications, contraposée et arithmétique (7 pts). Onze questions.
 */
const exam: Exam = {
  id: "llg-2nde-logique-1",
  levelId: "seconde",
  chapterId: "2nde-logique",
  title: "Devoir type LLG / Henry-IV — Logique et ensembles (2de) n°1",
  kind: "grand",
  durationMin: 75,
  description:
    "Trois exercices et onze questions notées séparément, type grands lycées (LLG, Henry-IV) : ensembles de multiples et loi de De Morgan, quantificateurs et négation, implications, contraposée et arithmétique. Sujet original, non officiel.",
  questions: [],
  calculator: "none",
  tags: [
    "Type LLG / Henry-IV",
    "Sujet original",
    "Ensembles",
    "Quantificateurs",
    "Négation",
    "Implication",
    "Contraposée",
  ],
  paper: [
    {
      id: "ex1",
      title: r`Exercice 1 — Multiples de $4$, multiples de $6$`,
      statement: r`On considère l'ensemble fini $E = \{1\,;\,2\,;\,\ldots\,;\,120\}$. On note :
- $A$ l'ensemble des éléments de $E$ qui sont divisibles par $4$ ;
- $B$ l'ensemble des éléments de $E$ qui sont divisibles par $6$.

Ainsi $A = \{4\,;\,8\,;\,12\,;\,\ldots\,;\,120\}$ et $B = \{6\,;\,12\,;\,18\,;\,\ldots\,;\,120\}$. Pour un ensemble fini $X$, on note $|X|$ son cardinal, c'est-à-dire son nombre d'éléments. Toutes les réponses doivent être justifiées.`,
      questions: [
        {
          id: "1",
          label: "1.",
          prompt: r`Calculer le cardinal $|A \cup B|$ de l'ensemble $A \cup B$.`,
          answer: { type: "numeric", value: 40, tolerance: 0 },
          points: 2,
          solution: r`Comptons séparément les éléments de $A$, de $B$ et de leur intersection.

- $A$ est formé des multiples de $4$ compris entre $1$ et $120$. Or $120 = 4 \times 30$, donc $|A| = 30$.
- $B$ est formé des multiples de $6$ compris entre $1$ et $120$. Or $120 = 6 \times 20$, donc $|B| = 20$.
- Un entier est divisible à la fois par $4$ et par $6$ si et seulement s'il est divisible par leur plus petit commun multiple $\operatorname{ppcm}(4\,;\,6) = 12$. Les éléments de $A \cap B$ sont donc les multiples de $12$ dans $E$ : $12\,;\,24\,;\,\ldots\,;\,120$. Or $120 = 12 \times 10$, donc $|A \cap B| = 10$.

Dans la somme $|A| + |B|$, les éléments de $A \cap B$ sont comptés deux fois. La formule du crible donne donc
$$|A \cup B| = |A| + |B| - |A \cap B| = 30 + 20 - 10 = 40.$$

Le cardinal de $A \cup B$ est donc $40$.`,
          skills: ["Ensembles", "Cardinal", "Multiples", "Formule du crible"],
        },
        {
          id: "2",
          label: "2.",
          prompt: r`Combien d'éléments de $E$ ne sont divisibles ni par $4$ ni par $6$ ?`,
          answer: { type: "numeric", value: 80, tolerance: 0 },
          points: 2,
          solution: r`Les éléments de $E$ qui ne sont divisibles ni par $4$ ni par $6$ sont exactement ceux qui n'appartiennent pas à $A \cup B$ : ils forment le complémentaire de $A \cup B$ dans $E$.

Or $E = \{1\,;\,2\,;\,\ldots\,;\,120\}$ contient $120$ éléments et, d'après la question 1, $|A \cup B| = 40$. Le nombre cherché est donc
$$|E| - |A \cup B| = 120 - 40 = 80.$$

On peut contrôler en partageant $E$ en quatre catégories disjointes :
- les multiples de $12$ (donc de $4$ et de $6$) : $10$ éléments ;
- les multiples de $4$ mais pas de $6$ : $30 - 10 = 20$ éléments ;
- les multiples de $6$ mais pas de $4$ : $20 - 10 = 10$ éléments ;
- les éléments divisibles ni par $4$ ni par $6$ : $120 - 10 - 20 - 10 = 80$.

On vérifie bien que $10 + 20 + 10 + 80 = 120$. Il y a donc $80$ éléments de $E$ qui ne sont divisibles ni par $4$ ni par $6$.`,
          skills: ["Ensembles", "Complémentaire", "Cardinal"],
        },
        {
          id: "3",
          label: "3.",
          prompt: r`Parmi les quatre ensembles suivants, lequel est égal à l'ensemble des éléments de $E$ qui sont divisibles par $4$ ou par $6$, mais pas par $12$ ?`,
          options: [
            r`$(A \cup B) \cap \overline{A \cap B}$`,
            r`$(A \cap B) \cup \overline{A \cup B}$`,
            r`$\overline{A} \cap \overline{B}$`,
            r`$(A \cup B) \cap (A \cap B)$`,
          ],
          answer: { type: "qcm", correct: [0] },
          points: 2,
          solution: r`Rappelons que, dans $E$, un entier est divisible par $12$ si et seulement s'il est divisible à la fois par $4$ et par $6$, c'est-à-dire si et seulement s'il appartient à $A \cap B$.

L'ensemble cherché est donc formé des éléments qui appartiennent à $A \cup B$ sans appartenir à $A \cap B$ :
$$\{x \in E \mid x \in A \cup B \text{ et } x \notin A \cap B\} = (A \cup B) \cap \overline{A \cap B}.$$
La première proposition est donc correcte.

Analysons les autres propositions :
- $(A \cap B) \cup \overline{A \cup B}$ réunit les multiples de $12$ et les entiers divisibles ni par $4$ ni par $6$ : ce n'est pas l'ensemble demandé.
- $\overline{A} \cap \overline{B}$ est, par la loi de De Morgan, égal à $\overline{A \cup B}$ : ce sont les entiers divisibles ni par $4$ ni par $6$.
- $(A \cup B) \cap (A \cap B) = A \cap B$, puisque $A \cap B \subset A \cup B$ : ce sont les multiples de $12$.

La bonne réponse est la première proposition. À titre de contrôle, le cardinal de cet ensemble est $|A \cup B| - |A \cap B| = 40 - 10 = 30$.`,
          skills: ["Opérations sur les ensembles", "Loi de De Morgan", "Différence symétrique"],
        },
      ],
    },
    {
      id: "ex2",
      title: "Exercice 2 — Quantificateurs, vérité et négation",
      statement: r`Cet exercice porte sur les quantificateurs $\forall$ (« pour tout ») et $\exists$ (« il existe »), sur la négation d'une proposition quantifiée et sur la recherche de contre-exemples. Dans les questions 1 et 2, $x$ et $y$ désignent des nombres réels et $n$ un entier naturel. Chaque réponse doit être justifiée.`,
      questions: [
        {
          id: "1",
          label: "1.",
          prompt: r`Parmi les cinq propositions suivantes, cocher celles qui sont vraies (chaque réponse devra être justifiée).`,
          options: [
            r`$\forall x \in \mathbb{R},\ x^2 + 1 > 0$.`,
            r`$\exists x \in \mathbb{R},\ x^2 = -1$.`,
            r`$\forall x \in \mathbb{R},\ \exists y \in \mathbb{R},\ y > x^2$.`,
            r`$\exists y \in \mathbb{R},\ \forall x \in \mathbb{R},\ y > x^2$.`,
            r`$\forall n \in \mathbb{N},\ n^2 + n \text{ est pair}$.`,
          ],
          answer: { type: "multi", correct: [0, 2, 4] },
          points: 2,
          solution: r`Analysons chaque proposition.

- Proposition 1 (vraie) : pour tout réel $x$, $x^2 \geqslant 0$, donc $x^2 + 1 \geqslant 1 > 0$. Tous les carrés sont positifs ou nuls, et ajouter $1$ donne un nombre strictement positif.

- Proposition 2 (fausse) : pour tout réel $x$, $x^2 \geqslant 0 > -1$. Le carré d'un réel n'est jamais négatif, donc l'équation $x^2 = -1$ n'a aucune solution réelle.

- Proposition 3 (vraie) : pour tout réel $x$, on peut choisir $y = x^2 + 1$. Alors $y > x^2$. Ici, $y$ dépend de $x$ : c'est l'ordre « pour tout $x$, il existe $y$ » qui permet ce choix.

- Proposition 4 (fausse) : supposons qu'il existe un réel $y$ tel que $y > x^2$ pour tout réel $x$. En choisissant $x = |y| + 1$, on a $|x| > |y| \geqslant y$, donc
$$x^2 = |x|^2 > |y|^2 \geqslant |y| \geqslant y,$$
c'est-à-dire $x^2 > y$, ce qui contredit $y > x^2$. Un tel $y$ n'existe pas : l'ordre des quantificateurs change complètement le sens de la proposition.

- Proposition 5 (vraie) : pour tout entier naturel $n$,
$$n^2 + n = n(n + 1).$$
Parmi les deux entiers consécutifs $n$ et $n + 1$, l'un au moins est pair : si $n$ est pair, c'est $n$ ; si $n$ est impair, c'est $n + 1$. Le produit $n(n + 1)$ est donc divisible par $2$, c'est-à-dire pair.

Les propositions vraies sont les propositions 1, 3 et 5.`,
          skills: ["Quantificateurs", "Ordre des quantificateurs", "Parité", "Contre-exemple"],
        },
        {
          id: "2",
          label: "2.",
          prompt: r`Quelle est la négation de la proposition « $\forall x \in \mathbb{R},\ x^2 \geqslant x$ » ?`,
          options: [
            r`$\exists x \in \mathbb{R},\ x^2 < x$.`,
            r`$\forall x \in \mathbb{R},\ x^2 < x$.`,
            r`$\exists x \in \mathbb{R},\ x^2 \leqslant x$.`,
            r`$\forall x \in \mathbb{R},\ x^2 > x$.`,
          ],
          answer: { type: "qcm", correct: [0] },
          points: 1.75,
          solution: r`La proposition s'écrit $\forall x \in \mathbb{R},\ P(x)$ où $P(x)$ est l'inégalité $x^2 \geqslant x$.

La négation d'une proposition universelle s'obtient en remplaçant « pour tout » par « il existe » et en niant la propriété : la négation est
$$\exists x \in \mathbb{R},\ \text{non}\big(x^2 \geqslant x\big),$$
c'est-à-dire
$$\exists x \in \mathbb{R},\ x^2 < x.$$
La première proposition est donc correcte.

Vérifions que cette négation est vraie : pour $x = \dfrac{1}{2}$, on a $x^2 = \dfrac{1}{4} < \dfrac{1}{2} = x$. La proposition initiale était donc fausse, et sa négation vraie.

Les autres propositions sont incorrectes : la deuxième garde le quantificateur $\forall$ (ce n'est pas la négation d'un énoncé universel) ; la troisième affirme une inégalité large, qui est vraie pour certains réels ($x = 0$ ou $x = 1$) et n'est donc pas la négation de $x^2 \geqslant x$ ; la quatrième remplace à tort $\forall$ par $\forall$ et nie strictement l'inégalité. La bonne réponse est la première proposition.`,
          skills: ["Négation", "Quantificateur universel", "Contre-exemple"],
        },
        {
          id: "3",
          label: "3.",
          prompt: r`Déterminer le plus petit entier naturel $n \geqslant 2$ tel que $2^n > n^3$.`,
          answer: { type: "numeric", value: 10, tolerance: 0 },
          points: 1.75,
          solution: r`Testons les valeurs successives de $n$ à partir de $2$ :

- $n = 2$ : $2^2 = 4$ et $2^3 = 8$, donc $2^n < n^3$.
- $n = 3$ : $2^3 = 8$ et $3^3 = 27$, donc $2^n < n^3$.
- $n = 4$ : $2^4 = 16$ et $4^3 = 64$, donc $2^n < n^3$.
- $n = 5$ : $2^5 = 32$ et $5^3 = 125$, donc $2^n < n^3$.
- $n = 6$ : $2^6 = 64$ et $6^3 = 216$, donc $2^n < n^3$.
- $n = 7$ : $2^7 = 128$ et $7^3 = 343$, donc $2^n < n^3$.
- $n = 8$ : $2^8 = 256$ et $8^3 = 512$, donc $2^n < n^3$.
- $n = 9$ : $2^9 = 512$ et $9^3 = 729$, donc $2^n < n^3$.
- $n = 10$ : $2^{10} = 1024$ et $10^3 = 1000$, donc $2^{10} > 10^3$.

La propriété est donc fausse pour $n = 2, 3, \ldots, 9$ et vraie pour $n = 10$. Le plus petit entier naturel $n \geqslant 2$ tel que $2^n > n^3$ est donc $n = 10$.

Remarque : la propriété $2^n > n^3$ redevient vraie pour tout $n \geqslant 10$, mais le programme de Seconde ne permet pas de le démontrer directement ; on se contente ici de déterminer le premier entier qui la vérifie.`,
          skills: ["Contre-exemple", "Puissances", "Comparaison", "Démarche par essais"],
        },
        {
          id: "4",
          label: "4.",
          prompt: r`La proposition « $\exists x \in \mathbb{R},\ x^2 + 2x + 2 = 0$ » est-elle vraie ou fausse ? Répondre par vrai ou faux.`,
          answer: { type: "short", accepted: ["faux"] },
          points: 1.5,
          solution: r`Transformons l'expression $x^2 + 2x + 2$ en faisant apparaître un carré parfait. On reconnaît le début du développement de $(x + 1)^2 = x^2 + 2x + 1$. Ainsi, pour tout réel $x$ :
$$x^2 + 2x + 2 = (x^2 + 2x + 1) + 1 = (x + 1)^2 + 1.$$

Or, pour tout réel $x$, $(x + 1)^2 \geqslant 0$, donc
$$x^2 + 2x + 2 = (x + 1)^2 + 1 \geqslant 1 > 0.$$
L'expression $x^2 + 2x + 2$ est donc strictement positive pour tout réel $x$ : elle ne peut jamais être nulle. L'équation $x^2 + 2x + 2 = 0$ n'a aucune solution réelle, et la proposition existentielle est fausse.

La réponse est « faux ».`,
          skills: ["Forme canonique", "Proposition existentielle", "Valeur de vérité"],
        },
      ],
    },
    {
      id: "ex3",
      title: "Exercice 3 — Implications, contraposée et arithmétique",
      statement: r`Dans tout l'exercice, $n$ désigne un entier naturel. On rappelle les définitions suivantes :
- un entier $n$ est pair s'il s'écrit $n = 2k$ avec $k \in \mathbb{N}$ ; il est impair s'il s'écrit $n = 2k + 1$ avec $k \in \mathbb{N}$ ;
- la division euclidienne de $n$ par $3$ s'écrit $n = 3q + r$ avec $q \in \mathbb{N}$ et $r \in \{0\,;\,1\,;\,2\}$ ;
- la contraposée de l'implication « si $P$ alors $Q$ » est l'implication « si non $Q$ alors non $P$ » ; elle a la même valeur de vérité que l'implication initiale.

Toutes les réponses doivent être justifiées.`,
      questions: [
        {
          id: "1",
          label: "1.",
          prompt: r`Parmi les cinq implications suivantes, laquelle est vraie pour tout entier naturel $n$ ?`,
          options: [
            r`Si $n^2$ est pair, alors $n$ est divisible par $4$.`,
            r`Si $n$ est impair, alors $n^2 + 1$ est divisible par $4$.`,
            r`Si $n^2$ est divisible par $3$, alors $n$ est divisible par $3$.`,
            r`Si $n$ est pair, alors $n$ est divisible par $4$.`,
            r`Si $n^2$ est impair, alors $n$ est pair.`,
          ],
          answer: { type: "qcm", correct: [2] },
          points: 2,
          solution: r`Analysons chaque implication ; un seul contre-exemple suffit pour réfuter une implication universelle.

- Implication 1 (fausse) : pour $n = 2$, $n^2 = 4$ est pair, mais $2$ n'est pas divisible par $4$.

- Implication 2 (fausse) : pour $n = 1$, $n^2 + 1 = 2$ n'est pas divisible par $4$. Plus généralement, si $n = 2k + 1$, alors $n^2 = 4k^2 + 4k + 1 = 4k(k + 1) + 1$, donc $n^2 + 1 = 4k(k + 1) + 2$, qui a pour reste $2$ dans la division par $4$ et n'est jamais divisible par $4$.

- Implication 3 (vraie) : démontrons-la par contraposée. Si $n$ n'est pas divisible par $3$, alors $n = 3q + 1$ ou $n = 3q + 2$.
  - Si $n = 3q + 1$, alors $n^2 = 9q^2 + 6q + 1 = 3(3q^2 + 2q) + 1$, qui n'est pas divisible par $3$.
  - Si $n = 3q + 2$, alors $n^2 = 9q^2 + 12q + 4 = 3(3q^2 + 4q + 1) + 1$, qui n'est pas divisible par $3$.
  
  Dans les deux cas, $n^2$ n'est pas divisible par $3$. La contraposée est vraie, donc l'implication « si $n^2$ est divisible par $3$, alors $n$ est divisible par $3$ » est vraie.

- Implication 4 (fausse) : pour $n = 2$, $n$ est pair mais n'est pas divisible par $4$.

- Implication 5 (fausse) : pour $n = 1$, $n^2 = 1$ est impair alors que $n = 1$ est impair et non pair. (La contraposée correcte de « $n$ impair $\Rightarrow$ $n^2$ impair » serait « $n^2$ pair $\Rightarrow$ $n$ pair ».)

La seule implication vraie est la troisième.`,
          skills: ["Implication", "Contraposée", "Disjonction de cas", "Contre-exemple"],
        },
        {
          id: "2",
          label: "2.",
          prompt: r`Lorsque l'entier naturel $n$ n'est pas divisible par $3$, quel est le reste de la division euclidienne de $n^2$ par $3$ ?`,
          answer: { type: "numeric", value: 1, tolerance: 0 },
          points: 1.75,
          solution: r`Si $n$ n'est pas divisible par $3$, alors $n = 3q + 1$ ou $n = 3q + 2$ pour un certain $q \in \mathbb{N}$.

- Cas $n = 3q + 1$ :
$$n^2 = (3q + 1)^2 = 9q^2 + 6q + 1 = 3(3q^2 + 2q) + 1.$$
Le reste de la division euclidienne de $n^2$ par $3$ est donc $1$.

- Cas $n = 3q + 2$ :
$$n^2 = (3q + 2)^2 = 9q^2 + 12q + 4 = 3(3q^2 + 4q + 1) + 1.$$
Le reste de la division euclidienne de $n^2$ par $3$ est encore $1$.

Dans les deux cas, $n^2$ a pour reste $1$ dans la division euclidienne par $3$. On peut vérifier sur des exemples : $4^2 = 16 = 3 \times 5 + 1$, $5^2 = 25 = 3 \times 8 + 1$, $7^2 = 49 = 3 \times 16 + 1$.

Le reste cherché est donc $1$.`,
          skills: ["Disjonction de cas", "Division euclidienne", "Calcul algébrique"],
        },
        {
          id: "3",
          label: "3.",
          prompt: r`Déterminer le plus petit entier naturel $n \geqslant 2$ tel que $n^2 + n + 1$ soit divisible par $3$.`,
          answer: { type: "numeric", value: 4, tolerance: 0 },
          points: 1.75,
          solution: r`Étudions le reste de $n^2 + n + 1$ dans la division euclidienne par $3$, selon le reste de $n$ lui-même.

- Si $n = 3q$ : $n^2 + n + 1 = 9q^2 + 3q + 1 = 3(3q^2 + q) + 1$, de reste $1$.
- Si $n = 3q + 1$ : $n^2 + n + 1 = (9q^2 + 6q + 1) + (3q + 1) + 1 = 9q^2 + 9q + 3 = 3(3q^2 + 3q + 1)$, de reste $0$.
- Si $n = 3q + 2$ : d'après le calcul de la question 2, $n^2 = 3(3q^2 + 4q + 1) + 1$, donc
$$n^2 + n + 1 = 3(3q^2 + 4q + 1) + 1 + (3q + 2) + 1 = 3(3q^2 + 5q + 2) + 1,$$
de reste $1$.

Ainsi $n^2 + n + 1$ est divisible par $3$ si et seulement si $n$ est de la forme $3q + 1$.

Parmi les entiers $n \geqslant 2$, les valeurs qui conviennent sont donc $4\,;\,7\,;\,10\,;\,\ldots$. Testons les premières :
- $n = 2$ : $4 + 2 + 1 = 7$, non divisible par $3$ ;
- $n = 3$ : $9 + 3 + 1 = 13$, non divisible par $3$ ;
- $n = 4$ : $16 + 4 + 1 = 21 = 3 \times 7$, divisible par $3$.

Le plus petit entier naturel $n \geqslant 2$ qui convient est donc $n = 4$.`,
          skills: ["Disjonction de cas", "Divisibilité par 3", "Recherche exhaustive"],
        },
        {
          id: "4",
          label: "4.",
          prompt: r`La réciproque de l'implication « si $n^2$ est impair, alors $n$ est impair » est-elle vraie ? Répondre par oui ou par non.`,
          answer: { type: "short", accepted: ["oui"] },
          points: 1.5,
          solution: r`L'implication donnée est « $n^2$ impair $\Rightarrow$ $n$ impair ». Sa réciproque est l'implication « $n$ impair $\Rightarrow$ $n^2$ impair ».

Démontrons que cette réciproque est vraie. Si $n$ est impair, alors $n = 2k + 1$ pour un certain $k \in \mathbb{N}$. On calcule
$$n^2 = (2k + 1)^2 = 4k^2 + 4k + 1 = 2(2k^2 + 2k) + 1.$$
Or $2(2k^2 + 2k)$ est un entier pair, donc $n^2$ est impair.

La réciproque est donc vraie. Remarquons que l'implication initiale « $n^2$ impair $\Rightarrow$ $n$ impair » est elle aussi vraie : c'est exactement la contraposée de « $n$ pair $\Rightarrow$ $n^2$ pair ». Ici, l'implication et sa réciproque sont toutes deux vraies, ce qui donne l'équivalence « $n$ est impair si et seulement si $n^2$ est impair ».

La réponse est « oui ».`,
          skills: ["Réciproque", "Contraposée", "Parité", "Équivalence"],
        },
      ],
    },
  ],
};

export default exam;
