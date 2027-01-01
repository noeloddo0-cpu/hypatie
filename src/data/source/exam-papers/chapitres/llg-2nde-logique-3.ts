import type { Exam } from "../../../types";

const r = String.raw;

/**
 * Devoir type LLG / Henry-IV — Logique et ensembles n°3.
 * Quatre exercices équilibrés : négation, quantificateurs et vocabulaire (4,5 pts) ;
 * multiples de 2, 3 et 5 dans {1,...,300} et formule du crible (6 pts) ;
 * négation de propositions quantifiées et existence d'une racine (4,5 pts) ;
 * irrationalité de racine de 2 plus racine de 3, raisonnement par l'absurde (5 pts).
 * Treize questions.
 */
const exam: Exam = {
  id: "llg-2nde-logique-3",
  levelId: "seconde",
  chapterId: "2nde-logique",
  title: "Devoir type LLG / Henry-IV — Logique et ensembles (2de) n°3",
  kind: "grand",
  durationMin: 105,
  description:
    "Quatre exercices et treize questions notées séparément, type grands lycées (LLG, Henry-IV) : négation et quantificateurs, cardinaux des multiples de 2, 3 et 5, négation de propositions quantifiées et existence d'une racine, irrationalité de racine de 2 plus racine de 3 par l'absurde. Sujet original, non officiel.",
  questions: [],
  calculator: "none",
  tags: [
    "Type LLG / Henry-IV",
    "Sujet original",
    "Négation",
    "Quantificateurs",
    "Ensembles",
    "Raisonnement par l'absurde",
    "Contraposée",
  ],
  paper: [
    {
      id: "ex1",
      title: "Exercice 1 — Négation, quantificateurs et vocabulaire",
      statement: r`Cet exercice vérifie la maîtrise des bases du langage logique : négation d'une implication, valeur de vérité de propositions quantifiées et vocabulaire de l'implication. Sauf mention contraire, $x$ désigne un nombre réel. Chaque réponse doit être justifiée.`,
      questions: [
        {
          id: "1",
          label: "1.",
          prompt: r`Quelle est la négation de la proposition « pour tout réel $x$, si $x \leqslant 2$, alors $x^2 \leqslant 4$ » ?`,
          options: [
            r`Il existe un réel $x$ tel que $x \leqslant 2$ et $x^2 > 4$.`,
            r`Si $x > 2$, alors $x^2 > 4$.`,
            r`Il existe un réel $x$ tel que $x > 2$ et $x^2 \leqslant 4$.`,
            r`Pour tout réel $x$, $x \leqslant 2$ et $x^2 > 4$.`,
          ],
          answer: { type: "qcm", correct: [0] },
          points: 1.5,
          solution: r`La proposition a la forme $\forall x \in \mathbb{R},\ (P(x) \Rightarrow Q(x))$, avec $P(x)$ : « $x \leqslant 2$ » et $Q(x)$ : « $x^2 \leqslant 4$ ».

La négation d'un énoncé universel est un énoncé existentiel : on remplace « pour tout » par « il existe » et on nie l'implication. Or la négation de l'implication $P \Rightarrow Q$ est « $P$ et non $Q$ ». Ainsi la négation est
$$\exists x \in \mathbb{R},\ \big(x \leqslant 2 \text{ et } x^2 > 4\big),$$
ce qui correspond à la première proposition.

Vérifions que cette négation est vraie : pour $x = -3$, on a bien $-3 \leqslant 2$ mais $(-3)^2 = 9 > 4$. La proposition initiale était donc fausse, et sa négation vraie.

Les autres propositions sont incorrectes : la deuxième est la contraposée de l'implication (et non sa négation) ; la troisième nie la réciproque ; la quatrième garde le quantificateur universel, ce qui est faux puisqu'une proposition universelle se nie en proposition existentielle.

La bonne réponse est la première proposition.`,
          skills: ["Négation", "Implication", "Quantificateurs", "Contre-exemple"],
        },
        {
          id: "2",
          label: "2.",
          prompt: r`Parmi les cinq propositions suivantes, cocher celles qui sont vraies (chaque réponse devra être justifiée).`,
          options: [
            r`$\forall x \in \mathbb{R},\ (x - 1)(x + 1) = x^2 - 1$.`,
            r`$\forall x \in \mathbb{R},\ \sqrt{x^2} = x$.`,
            r`$\exists x \in \mathbb{R},\ |x| < x$.`,
            r`$\forall x \in \mathbb{R},\ |x| \geqslant 0$.`,
            r`$\forall x \in \mathbb{R},\ x^2 + 1 > x$.`,
          ],
          answer: { type: "multi", correct: [0, 3, 4] },
          points: 1.5,
          solution: r`Analysons chaque proposition.

- Proposition 1 (vraie) : c'est l'identité remarquable $(a - b)(a + b) = a^2 - b^2$ avec $a = x$ et $b = 1$, valable pour tout réel $x$.

- Proposition 2 (fausse) : on sait que $\sqrt{x^2} = |x|$, et non $x$ lorsque $x$ est négatif. Contre-exemple : pour $x = -2$, $\sqrt{(-2)^2} = \sqrt{4} = 2 \neq -2$.

- Proposition 3 (fausse) : pour tout réel $x$, $|x| \geqslant x$ (si $x \geqslant 0$, $|x| = x$ ; si $x < 0$, $|x| = -x > 0 > x$). Il n'existe donc aucun réel tel que $|x| < x$.

- Proposition 4 (vraie) : la valeur absolue d'un réel est sa distance à zéro, c'est un nombre positif ou nul.

- Proposition 5 (vraie) : pour tout réel $x$,
$$x^2 + 1 - x = x^2 - x + 1 = \left(x - \dfrac{1}{2}\right)^2 - \dfrac{1}{4} + 1 = \left(x - \dfrac{1}{2}\right)^2 + \dfrac{3}{4}.$$
Comme un carré est positif ou nul et $\dfrac{3}{4} > 0$, on a $x^2 - x + 1 > 0$, donc $x^2 + 1 > x$ pour tout réel $x$.

Les propositions vraies sont les propositions 1, 4 et 5.`,
          skills: ["Quantificateurs", "Valeur absolue", "Forme canonique", "Contre-exemple"],
        },
        {
          id: "3",
          label: "3.",
          prompt: r`Comment appelle-t-on l'implication « si non $Q$ alors non $P$ » associée à l'implication « si $P$ alors $Q$ » ? Répondre par un seul mot.`,
          answer: { type: "short", accepted: ["contraposée", "contraposee"] },
          points: 1.5,
          solution: r`L'implication « si non $Q$ alors non $P$ » est la **contraposée** de l'implication « si $P$ alors $Q$ ».

Elle a la même valeur de vérité que l'implication initiale : si $P \Rightarrow Q$ est vraie et que non $Q$ est vraie, alors $P$ ne peut pas être vraie (sinon $Q$ le serait), donc non $P$ est vraie. Réciproquement, la contraposée de la contraposée est l'implication initiale, ce qui prouve l'équivalence.

Il ne faut pas confondre avec la **réciproque** « si $Q$ alors $P$ », qui n'a pas toujours la même valeur de vérité, ni avec la **négation** de l'implication, qui est « $P$ et non $Q$ ».

Le mot attendu est « contraposée ».`,
          skills: ["Contraposée", "Vocabulaire", "Implication"],
        },
      ],
    },
    {
      id: "ex2",
      title: r`Exercice 2 — Multiples de $2$, de $3$ et de $5$`,
      statement: r`On considère l'ensemble fini $E = \{1\,;\,2\,;\,\ldots\,;\,300\}$. On note :
- $A$ l'ensemble des éléments de $E$ divisibles par $2$ ;
- $B$ l'ensemble des éléments de $E$ divisibles par $3$ ;
- $C$ l'ensemble des éléments de $E$ divisibles par $5$.

Pour un ensemble fini $X$, on note $|X|$ son nombre d'éléments. On rappelle que le nombre de multiples de $d$ compris entre $1$ et $300$ est le quotient de la division euclidienne de $300$ par $d$. Toutes les réponses doivent être justifiées.`,
      questions: [
        {
          id: "1",
          label: "1.",
          prompt: r`Calculer le cardinal $|A \cup B \cup C|$.`,
          answer: { type: "numeric", value: 220, tolerance: 0 },
          points: 1.5,
          solution: r`Commençons par calculer les cardinaux des ensembles et de leurs intersections. Un entier est divisible par $2$ et $3$ si et seulement s'il est divisible par $6$ ; par $3$ et $5$ si et seulement s'il est divisible par $15$ ; par $2$ et $5$ si et seulement s'il est divisible par $10$ ; par $2$, $3$ et $5$ si et seulement s'il est divisible par $30$.

- $|A| = \dfrac{300}{2} = 150$, car $300 = 2 \times 150$.
- $|B| = \dfrac{300}{3} = 100$, car $300 = 3 \times 100$.
- $|A \cap B| = 50$ (multiples de $6$, car $300 = 6 \times 50$).
- $|B \cap C| = 20$ (multiples de $15$, car $300 = 15 \times 20$).
- $|A \cap C| = 30$ (multiples de $10$, car $300 = 10 \times 30$).
- $|A \cap B \cap C| = 10$ (multiples de $30$, car $300 = 30 \times 10$).

La formule du crible pour trois ensembles donne
$$|A \cup B \cup C| = |A| + |B| + |C| - |A \cap B| - |B \cap C| - |A \cap C| + |A \cap B \cap C|.$$
En remplaçant :
$$|A \cup B \cup C| = 150 + 100 + 60 - 50 - 20 - 30 + 10 = 310 - 100 + 10 = 220.$$

Le cardinal cherché est donc $220$.`,
          skills: ["Ensembles", "Cardinal", "Formule du crible", "Multiples"],
        },
        {
          id: "2",
          label: "2.",
          prompt: r`Combien d'éléments de $E$ ne sont divisibles ni par $2$, ni par $3$, ni par $5$ ?`,
          answer: { type: "numeric", value: 80, tolerance: 0 },
          points: 1.5,
          solution: r`Les éléments de $E$ qui ne sont divisibles ni par $2$, ni par $3$, ni par $5$ sont ceux qui n'appartiennent pas à $A \cup B \cup C$. Ils forment donc le complémentaire de $A \cup B \cup C$ dans $E$.

Or $|E| = 300$ et, d'après la question 1, $|A \cup B \cup C| = 220$. Le nombre cherché vaut donc
$$300 - 220 = 80.$$

Contrôle : écrivons $300 = 30 \times 10$. Les entiers de $1$ à $300$ qui ne sont divisibles ni par $2$, ni par $3$, ni par $5$ sont les entiers dont le reste modulo $30$ appartient à $\{1\,;\,7\,;\,11\,;\,13\,;\,17\,;\,19\,;\,23\,;\,29\}$, soit $8$ restes par bloc de $30$ entiers. Sur $10$ blocs, on obtient $8 \times 10 = 80$ entiers.

Il y a donc $80$ éléments de $E$ divisibles ni par $2$, ni par $3$, ni par $5$.`,
          skills: ["Complémentaire", "Ensembles", "Multiples"],
        },
        {
          id: "3",
          label: "3.",
          prompt: r`Combien d'éléments de $E$ sont divisibles par exactement un des trois nombres $2$, $3$, $5$ ?`,
          answer: { type: "numeric", value: 140, tolerance: 0 },
          points: 1.5,
          solution: r`Décomposons $E$ selon le nombre de diviseurs parmi $2$, $3$ et $5$. Calculons les effectifs des régions disjointes.

- Divisible par $2$ seulement (ni par $3$, ni par $5$) : on part des $150$ multiples de $2$ et on retire ceux qui sont aussi multiples de $3$ ou de $5$ :
$$150 - 50 - 30 + 10 = 80.$$
- Divisible par $3$ seulement : $100 - 50 - 20 + 10 = 40$.
- Divisible par $5$ seulement : $60 - 30 - 20 + 10 = 20$.

Les trois catégories sont disjointes (un entier ne peut pas être divisible par exactement $2$ et exactement $3$ à la fois). Le nombre d'éléments divisibles par exactement un des trois nombres est donc
$$80 + 40 + 20 = 140.$$

Contrôle global : les entiers divisibles par exactement deux des trois nombres sont
$$(50 - 10) + (20 - 10) + (30 - 10) = 40 + 10 + 20 = 70,$$
ceux divisibles par les trois sont $10$, et ceux par aucun sont $80$. On vérifie que
$$140 + 70 + 10 + 80 = 300.$$

Le nombre cherché est donc $140$.`,
          skills: ["Partition", "Ensembles", "Cardinal", "Contrôle"],
        },
        {
          id: "4",
          label: "4.",
          prompt: r`Combien d'éléments de $E$ sont divisibles par $2$ et par $3$, mais pas par $5$ ?`,
          answer: { type: "numeric", value: 40, tolerance: 0 },
          points: 1.5,
          solution: r`Un entier est divisible par $2$ et par $3$ si et seulement s'il est divisible par $6$. Les éléments de $E$ divisibles par $2$ et par $3$ sont donc les éléments de $A \cap B$, au nombre de $50$ (multiples de $6$ jusqu'à $300$).

Parmi eux, ceux qui sont également divisibles par $5$ sont les multiples de $30$, au nombre de $10$ (ce sont les éléments de $A \cap B \cap C$). Il faut les exclure.

Ainsi, le nombre d'éléments divisibles par $2$ et par $3$ mais pas par $5$ vaut
$$|A \cap B| - |A \cap B \cap C| = 50 - 10 = 40.$$

On peut aussi raisonner directement : ces entiers sont les multiples de $6$ qui ne sont pas multiples de $30$, c'est-à-dire les entiers de la forme $6k$ avec $k \in \{1\,;\,\ldots\,;\,50\}$ et $k$ non divisible par $5$. Il y a $50 - 10 = 40$ valeurs de $k$ qui conviennent.

La réponse est $40$.`,
          skills: ["Ensembles", "Intersection", "Différence de cardinaux", "Multiples"],
        },
      ],
    },
    {
      id: "ex3",
      title: "Exercice 3 — Nier des propositions quantifiées",
      statement: r`Cet exercice porte sur la négation d'énoncés comportant plusieurs quantificateurs et sur l'existence d'une solution d'une inéquation. On rappelle que :
- la négation de « pour tout $x$, $P(x)$ » est « il existe $x$ tel que non $P(x)$ » ;
- la négation de « il existe $x$ tel que $P(x)$ » est « pour tout $x$, non $P(x)$ ».

Toutes les réponses doivent être justifiées.`,
      questions: [
        {
          id: "1",
          label: "1.",
          prompt: r`Quelle est la négation de la proposition « il existe un entier relatif $n$ tel que, pour tout entier relatif $m$, $m \leqslant n$ » ?`,
          options: [
            r`Pour tout entier relatif $n$, il existe un entier relatif $m$ tel que $m > n$.`,
            r`Il existe un entier relatif $n$ tel que, pour tout entier relatif $m$, $m > n$.`,
            r`Pour tout entier relatif $n$, pour tout entier relatif $m$, $m \leqslant n$.`,
            r`Il existe un entier relatif $n$ et un entier relatif $m$ tels que $m > n$.`,
          ],
          answer: { type: "qcm", correct: [0] },
          points: 1.5,
          solution: r`La proposition s'écrit
$$\exists n \in \mathbb{Z},\ \forall m \in \mathbb{Z},\ m \leqslant n.$$
Pour la nier, on applique les règles deux fois de suite :
- la négation de « il existe $n$ tel que … » est « pour tout $n$, non(…) » ;
- la négation de « pour tout $m$, $m \leqslant n$ » est « il existe $m$ tel que $m > n$ ».

Ainsi la négation est
$$\forall n \in \mathbb{Z},\ \exists m \in \mathbb{Z},\ m > n,$$
c'est-à-dire « pour tout entier $n$, il existe un entier $m$ tel que $m > n$ ». C'est la première proposition.

Vérifions que cette négation est vraie : pour tout entier $n$, l'entier $m = n + 1$ vérifie bien $m > n$. La proposition initiale, qui affirmait l'existence d'un entier plus grand que tous les autres, était donc fausse.

Les autres propositions sont incorrectes : la deuxième garde le « il existe $n$ » initial ; la troisième nie seulement la conclusion sans changer le « il existe » en « pour tout » ; la quatrième est beaucoup trop faible (elle affirme seulement qu'il existe deux entiers $m > n$, ce qui ne nie pas la proposition). La bonne réponse est la première proposition.`,
          skills: ["Négation", "Quantificateurs", "Ordre des quantificateurs"],
        },
        {
          id: "2",
          label: "2.",
          prompt: r`Soit $f$ une fonction définie sur $\mathbb{R}$. On considère la proposition $P$ : « il existe un réel $M$ tel que, pour tout réel $x$, $f(x) \leqslant M$ ». Parmi les cinq propositions suivantes, cocher celles qui sont vraies.`,
          options: [
            r`$P$ signifie que la fonction $f$ est majorée sur $\mathbb{R}$.`,
            r`La négation de $P$ est : « pour tout réel $M$, il existe un réel $x$ tel que $f(x) > M$ ».`,
            r`La négation de $P$ est : « il existe un réel $M$ tel que, pour tout réel $x$, $f(x) > M$ ».`,
            r`$P$ est vraie pour la fonction $f$ définie par $f(x) = -x^2$.`,
            r`$P$ est vraie pour la fonction $f$ définie par $f(x) = x^3$.`,
          ],
          answer: { type: "multi", correct: [0, 1, 3] },
          points: 1.5,
          solution: r`Analysons chaque proposition.

- Proposition 1 (vraie) : dire qu'il existe un réel $M$ tel que $f(x) \leqslant M$ pour tout réel $x$, c'est exactement la définition d'une fonction majorée sur $\mathbb{R}$ : $M$ est un majorant de $f$.

- Proposition 2 (vraie) : $P$ s'écrit $\exists M \in \mathbb{R},\ \forall x \in \mathbb{R},\ f(x) \leqslant M$. Sa négation s'obtient en échangeant les quantificateurs et en niant l'inégalité :
$$\forall M \in \mathbb{R},\ \exists x \in \mathbb{R},\ f(x) > M.$$
C'est bien « pour tout réel $M$, il existe un réel $x$ tel que $f(x) > M$ ».

- Proposition 3 (fausse) : elle garde le quantificateur « il existe $M$ » au lieu de le nier en « pour tout $M$ ». Ce n'est pas la négation de $P$.

- Proposition 4 (vraie) : pour tout réel $x$, $x^2 \geqslant 0$, donc $-x^2 \leqslant 0$. La fonction $f(x) = -x^2$ est majorée par $M = 0$ : la proposition $P$ est vraie.

- Proposition 5 (fausse) : la fonction $f(x) = x^3$ n'est pas majorée sur $\mathbb{R}$. En effet, pour tout réel $M$, le réel $x = M + 1$ vérifie $x^3 > M$ (si $M + 1 \geqslant 0$, $(M+1)^3 \geqslant M+1 > M$ ; si $M + 1 < 0$, le cube est négatif mais on peut choisir plus simplement $x = |M| + 1 > 0$, alors $x^3 > x > M$). Ainsi la négation de $P$ est vraie pour $f(x) = x^3$, et $P$ est fausse.

Les propositions vraies sont les propositions 1, 2 et 4.`,
          skills: ["Négation", "Quantificateurs", "Majoration", "Fonctions"],
        },
        {
          id: "3",
          label: "3.",
          prompt: r`Déterminer le plus petit entier naturel $n$ tel que la proposition « $\exists x \in \mathbb{R},\ x^2 + nx + 1 < 0$ » soit vraie.`,
          answer: { type: "numeric", value: 3, tolerance: 0 },
          points: 1.5,
          solution: r`Testons les entiers naturels dans l'ordre.

- $n = 0$ : $x^2 + 1 \geqslant 1 > 0$ pour tout réel $x$, donc l'inégalité $x^2 + 1 < 0$ n'a pas de solution. La proposition est fausse.

- $n = 1$ : $x^2 + x + 1 = \left(x + \dfrac{1}{2}\right)^2 - \dfrac{1}{4} + 1 = \left(x + \dfrac{1}{2}\right)^2 + \dfrac{3}{4} \geqslant \dfrac{3}{4} > 0$. La proposition est fausse.

- $n = 2$ : $x^2 + 2x + 1 = (x + 1)^2 \geqslant 0$ pour tout réel $x$. La proposition est fausse (l'inégalité est stricte).

- $n = 3$ : $x^2 + 3x + 1$. Pour $x = -1$, on obtient $(-1)^2 + 3 \times (-1) + 1 = 1 - 3 + 1 = -1 < 0$. La proposition est donc vraie.

Le plus petit entier naturel $n$ tel que la proposition soit vraie est donc $n = 3$.

Remarque : pour $n = 3$, on peut aussi mettre sous forme canonique :
$$x^2 + 3x + 1 = \left(x + \dfrac{3}{2}\right)^2 - \dfrac{9}{4} + 1 = \left(x + \dfrac{3}{2}\right)^2 - \dfrac{5}{4},$$
qui prend des valeurs négatives (par exemple en $x = -\dfrac{3}{2}$, où elle vaut $-\dfrac{5}{4}$).`,
          skills: ["Quantificateur existentiel", "Forme canonique", "Inéquation", "Essais successifs"],
        },
      ],
    },
    {
      id: "ex4",
      title: r`Exercice 4 — Irrationalité de $\sqrt{2} + \sqrt{3}$`,
      statement: r`On rappelle qu'un nombre réel est rationnel s'il peut s'écrire sous la forme $\dfrac{p}{q}$ avec $p \in \mathbb{Z}$ et $q \in \mathbb{N}^*$ ; un nombre qui n'est pas rationnel est dit irrationnel. On note
$$\alpha = \sqrt{2} + \sqrt{3}.$$
On se propose de démontrer, par l'absurde, que $\alpha$ est irrationnel.`,
      questions: [
        {
          id: "1",
          label: "1.",
          prompt: r`Montrer que $\alpha^2 = 5 + 2\sqrt{6}$, puis déterminer la partie entière de $\alpha^2$, c'est-à-dire le plus grand entier relatif inférieur ou égal à $\alpha^2$.`,
          answer: { type: "numeric", value: 9, tolerance: 0 },
          points: 1.5,
          solution: r`Développons $\alpha^2$ à l'aide de l'identité $(a + b)^2 = a^2 + 2ab + b^2$ :
$$\alpha^2 = (\sqrt{2} + \sqrt{3})^2 = (\sqrt{2})^2 + 2\sqrt{2}\sqrt{3} + (\sqrt{3})^2 = 2 + 2\sqrt{6} + 3 = 5 + 2\sqrt{6}.$$

Déterminons la partie entière de $\alpha^2$. On sait que $2 < \sqrt{6} < 3$, car $2^2 = 4 < 6 < 9 = 3^2$. Plus précisément, $\sqrt{6} < \dfrac{5}{2}$ puisque $6 < \dfrac{25}{4} = 6{,}25$. En multipliant par $2$ :
$$4 < 2\sqrt{6} < 5.$$
En ajoutant $5$ :
$$9 < 5 + 2\sqrt{6} < 10.$$
Ainsi $\alpha^2 = 5 + 2\sqrt{6}$ est strictement compris entre $9$ et $10$ : sa partie entière est donc $9$.

La partie entière de $\alpha^2$ est $9$.`,
          skills: ["Développement", "Racines carrées", "Encadrement", "Partie entière"],
        },
        {
          id: "2",
          label: "2.",
          prompt: r`On suppose par l'absurde que $\alpha$ est un nombre rationnel. Laquelle des étapes suivantes permet d'affirmer que $\sqrt{6}$ est alors rationnel ?`,
          options: [
            r`Si $\alpha$ est rationnel, alors $\alpha^2$ est rationnel, donc $\sqrt{6} = \dfrac{\alpha^2 - 5}{2}$ est rationnel.`,
            r`Si $\alpha$ est rationnel, alors $\alpha^2$ est irrationnel, donc $\sqrt{6}$ l'est aussi.`,
            r`La somme de deux nombres irrationnels est irrationnelle, donc $\sqrt{6}$ l'est aussi.`,
            r`Si $\alpha$ est rationnel, alors $\sqrt{6} = \alpha^2 + 5$ est rationnel.`,
          ],
          answer: { type: "qcm", correct: [0] },
          points: 1.75,
          solution: r`Rappelons que le carré d'un rationnel est rationnel : si $\alpha = \dfrac{p}{q}$ avec $p \in \mathbb{Z}$ et $q \in \mathbb{N}^*$, alors $\alpha^2 = \dfrac{p^2}{q^2}$ est rationnel.

D'après la question 1, $\alpha^2 = 5 + 2\sqrt{6}$. On peut isoler $\sqrt{6}$ :
$$2\sqrt{6} = \alpha^2 - 5, \qquad \text{donc} \qquad \sqrt{6} = \dfrac{\alpha^2 - 5}{2}.$$
Si $\alpha$ est rationnel, alors $\alpha^2$ est rationnel, puis $\alpha^2 - 5$ est rationnel (différence de deux rationnels) et enfin $\dfrac{\alpha^2 - 5}{2}$ est rationnel (quotient d'un rationnel par $2 \neq 0$). On en déduit que $\sqrt{6}$ est rationnel. C'est la première proposition.

Les autres propositions sont incorrectes :
- la deuxième affirme à tort que le carré d'un rationnel est irrationnel ;
- la troisième repose sur une affirmation fausse : la somme de deux irrationnels n'est pas toujours irrationnelle (par exemple $\sqrt{2} + (-\sqrt{2}) = 0$ est rationnel) ;
- la quatrième se trompe dans l'isolement de $\sqrt{6}$ : on a $\sqrt{6} = \dfrac{\alpha^2 - 5}{2}$ et non $\alpha^2 + 5$.

La bonne réponse est la première proposition.`,
          skills: ["Raisonnement par l'absurde", "Rationnels", "Calcul algébrique"],
        },
        {
          id: "3",
          label: "3.",
          prompt: r`Démontrer que $\sqrt{6}$ est irrationnel, puis conclure quant à la nature de $\alpha$. Répondre par « rationnel » ou « irrationnel » pour la conclusion.`,
          answer: { type: "short", accepted: ["irrationnel", "irrationnelle"] },
          points: 1.75,
          solution: r`**Irrationalité de $\sqrt{6}$.** Supposons par l'absurde que $\sqrt{6}$ soit rationnel. On peut alors l'écrire $\sqrt{6} = \dfrac{p}{q}$ avec $p \in \mathbb{N}^*$, $q \in \mathbb{N}^*$ et $p$, $q$ premiers entre eux (fraction irréductible). En élevant au carré :
$$6 = \dfrac{p^2}{q^2}, \qquad \text{soit} \qquad p^2 = 6q^2.$$
Ainsi $6$ divise $p^2$, donc $2$ divise $p^2$ et $3$ divise $p^2$.

- Si $2$ divise $p^2$, alors $p$ est pair : en effet, si $p$ était impair, $p = 2k + 1$, alors $p^2 = 4k^2 + 4k + 1 = 2(2k^2 + 2k) + 1$ serait impair, contradiction.
- Si $3$ divise $p^2$, alors $3$ divise $p$ : en effet, si $p$ n'était pas divisible par $3$, alors $p = 3k + 1$ ou $p = 3k + 2$, et dans les deux cas $p^2$ aurait pour reste $1$ dans la division par $3$ (calcul déjà fait), contradiction.

Donc $p$ est divisible par $2$ et par $3$, donc par $6$ : il existe $k \in \mathbb{N}^*$ tel que $p = 6k$. En remplaçant dans $p^2 = 6q^2$ :
$$36k^2 = 6q^2, \qquad \text{soit} \qquad q^2 = 6k^2.$$
Par le même raisonnement que pour $p$, on en déduit que $6$ divise $q$.

Ainsi $p$ et $q$ sont tous les deux divisibles par $6$, ce qui contredit le fait qu'ils sont premiers entre eux. L'hypothèse « $\sqrt{6}$ est rationnel » est donc fausse : $\sqrt{6}$ est irrationnel.

**Conclusion pour $\alpha$.** Supposons par l'absurde que $\alpha$ soit rationnel. D'après la question 2, $\sqrt{6} = \dfrac{\alpha^2 - 5}{2}$ serait alors rationnel, ce qui contredit le résultat précédent. Ainsi $\alpha$ n'est pas rationnel : $\alpha = \sqrt{2} + \sqrt{3}$ est irrationnel.

La conclusion attendue est « irrationnel ».`,
          skills: ["Raisonnement par l'absurde", "Contraposée", "Divisibilité", "Irrationalité"],
        },
      ],
    },
  ],
};

export default exam;
