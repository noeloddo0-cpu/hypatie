import type { Exam } from "../../types";

const r = String.raw;

/**
 * Devoir type LLG / Henry-IV — Seconde n°1.
 * Trois exercices : logique, quantificateurs et ensembles (7 pts) ; radicaux,
 * quantité conjuguée et valeur absolue (7 pts) ; parité, division euclidienne
 * et raisonnement arithmétique (6 pts). Quinze questions notées séparément.
 */
export const grand2de1: Exam = {
  id: "grand-2de-1",
  levelId: "seconde",
  title: "Devoir type LLG / Henry-IV — Seconde n°1",
  kind: "grand",
  durationMin: 120,
  description:
    "Trois exercices et quinze questions notées séparément, type grands lycées (LLG, Henry-IV) : logique et ensembles, radicaux et valeur absolue, arithmétique et raisonnement. Sujet original, non officiel.",
  questions: [],
  calculator: "none",
  tags: [
    "Type LLG / Henry-IV",
    "Sujet original",
    "Logique",
    "Ensembles",
    "Radicaux",
    "Valeur absolue",
    "Arithmétique",
  ],
  paper: [
    // -----------------------------------------------------------------------
    // Exercice 1 — Logique, quantificateurs et ensembles
    // -----------------------------------------------------------------------
    {
      id: "ex1",
      title: "Exercice 1 — Logique, quantificateurs et ensembles",
      statement: r`Ce premier exercice mêle logique, quantificateurs et théorie des ensembles. Dans les questions 3 à 5, on considère l'ensemble $E = \{1\,;\,2\,;\,\ldots\,;\,100\}$, $A$ l'ensemble des multiples de $3$ appartenant à $E$ et $B$ l'ensemble des multiples de $5$ appartenant à $E$. Toutes les réponses doivent être justifiées.`,
      questions: [
        {
          id: "1",
          label: "1.",
          prompt: r`Parmi les cinq propositions suivantes, cocher celles qui sont vraies (chaque réponse devra être justifiée).`,
          options: [
            r`Pour tout réel $x$, $x^2 \geqslant x$.`,
            r`Il existe un réel $x$ tel que $x^2 < x$.`,
            r`Pour tout réel $x$, $x^2 + 1 > 0$.`,
            r`Pour tout réel $x$, il existe un réel $y$ tel que $y > x^2$.`,
            r`Il existe un réel $y$ tel que, pour tout réel $x$, $y > x^2$.`,
          ],
          answer: { type: "multi", correct: [1, 2, 3] },
          points: 1.5,
          solution: r`Analysons chaque proposition l'une après l'autre.

- Proposition 1 (fausse) : « pour tout réel $x$, $x^2 \geqslant x$ ». Un seul contre-exemple suffit pour réfuter un « pour tout ». Pour $x = \dfrac{1}{2}$, on a $x^2 = \dfrac{1}{4}$ et $\dfrac{1}{4} < \dfrac{1}{2}$ : la proposition est fausse.

- Proposition 2 (vraie) : « il existe un réel $x$ tel que $x^2 < x$ ». Le même nombre $x = \dfrac{1}{2}$ vérifie $\dfrac{1}{4} < \dfrac{1}{2}$ : c'est un exemple qui prouve l'existence.

- Proposition 3 (vraie) : pour tout réel $x$, $x^2 \geqslant 0$, donc en ajoutant $1$ : $x^2 + 1 \geqslant 1 > 0$.

- Proposition 4 (vraie) : pour tout réel $x$, le réel $y = x^2 + 1$ convient, car $x^2 + 1 > x^2$. Ici, $y$ peut dépendre de $x$.

- Proposition 5 (fausse) : supposons qu'il existe un réel $y$ tel que $y > x^2$ pour tout réel $x$. En choisissant $x = |y| + 1$, on obtient $x^2 = (|y| + 1)^2 > |y| \geqslant y$, ce qui contredit $y > x^2$. Un tel $y$ n'existe donc pas : l'ordre des quantificateurs « pour tout » et « il existe » change complètement le sens.

Les propositions vraies sont donc les propositions 2, 3 et 4.`,
          skills: ["Logique", "Quantificateurs", "Contre-exemple"],
        },
        {
          id: "2",
          label: "2.",
          prompt: r`Déterminer la plus petite valeur de l'entier naturel $n$ pour laquelle la proposition « $2^n \geqslant n^2$ » est fausse.`,
          answer: { type: "numeric", value: 3, tolerance: 0 },
          points: 1.5,
          solution: r`Testons la proposition pour les premiers entiers naturels.

- Pour $n = 0$ : $2^0 = 1$ et $n^2 = 0$, donc $2^n \geqslant n^2$.
- Pour $n = 1$ : $2^1 = 2$ et $1^2 = 1$, donc $2^n \geqslant n^2$.
- Pour $n = 2$ : $2^2 = 4$ et $2^2 = 4$ : il y a égalité, la proposition est vraie.
- Pour $n = 3$ : $2^3 = 8$ et $3^2 = 9$. Or $8 < 9$, donc la proposition est fausse pour $n = 3$.

La proposition est vraie pour $n = 0$, $n = 1$ et $n = 2$, et fausse pour $n = 3$. La plus petite valeur de l'entier naturel $n$ qui la rend fausse est donc $n = 3$.`,
          skills: ["Logique", "Contre-exemple", "Puissances"],
        },
        {
          id: "3",
          label: "3.",
          prompt: r`Déterminer le cardinal de $A \cup B$.`,
          answer: { type: "numeric", value: 47, tolerance: 0 },
          points: 1.5,
          solution: r`Comptons séparément les éléments de $A$, de $B$ et de leur intersection.

- $A$ est l'ensemble des multiples de $3$ compris entre $1$ et $100$ : $A = \{3\,;\,6\,;\,\ldots\,;\,99\}$. Or $99 = 3 \times 33$ et $3 \times 34 = 102 > 100$, donc $|A| = 33$.
- $B$ est l'ensemble des multiples de $5$ compris entre $1$ et $100$ : $B = \{5\,;\,10\,;\,\ldots\,;\,100\}$. Or $100 = 5 \times 20$, donc $|B| = 20$.
- $A \cap B$ est l'ensemble des entiers divisibles à la fois par $3$ et par $5$, c'est-à-dire par $15$. Ses éléments sont $15\,;\,30\,;\,\ldots\,;\,90$ : il y en a $6$, car $15 \times 6 = 90$ et $15 \times 7 = 105 > 100$. Ainsi $|A \cap B| = 6$.

Dans la somme $|A| + |B|$, les $6$ éléments de $A \cap B$ sont comptés deux fois ; il faut donc les retrancher une fois :
$$|A \cup B| = |A| + |B| - |A \cap B| = 33 + 20 - 6 = 47.$$

Le cardinal de $A \cup B$ est donc $47$.`,
          skills: ["Ensembles", "Cardinal", "Inclusion-exclusion"],
        },
        {
          id: "4",
          label: "4.",
          prompt: r`Déterminer le nombre d'éléments de $E$ qui sont divisibles par $3$ ou par $5$, mais pas par $15$.`,
          answer: { type: "numeric", value: 41, tolerance: 0 },
          points: 1.5,
          solution: r`Un entier est divisible par $15$ si et seulement s'il est divisible à la fois par $3$ et par $5$. Les éléments cherchés sont donc ceux qui appartiennent à $A \cup B$ sans appartenir à $A \cap B$. On peut les partager en deux catégories disjointes.

- Les multiples de $3$ qui ne sont pas multiples de $5$ : ce sont les éléments de $A$ qui n'appartiennent pas à $A \cap B$, au nombre de $|A| - |A \cap B| = 33 - 6 = 27$.
- Les multiples de $5$ qui ne sont pas multiples de $3$ : ce sont les éléments de $B$ qui n'appartiennent pas à $A \cap B$, au nombre de $|B| - |A \cap B| = 20 - 6 = 14$.

Le nombre cherché est la somme de ces deux effectifs :
$$27 + 14 = 41.$$

On peut aussi l'obtenir directement à partir de la question 3 : $|A \cup B| - |A \cap B| = 47 - 6 = 41$.

Il y a donc $41$ éléments de $E$ divisibles par $3$ ou par $5$, mais pas par $15$.`,
          skills: ["Ensembles", "Cardinal", "Différence symétrique"],
        },
        {
          id: "5",
          label: "5.",
          prompt: r`En déduire le nombre d'éléments de $E$ qui ne sont divisibles ni par $3$ ni par $5$.`,
          answer: { type: "numeric", value: 53, tolerance: 0 },
          points: 1,
          solution: r`Les éléments de $E$ qui ne sont divisibles ni par $3$ ni par $5$ sont exactement ceux qui n'appartiennent pas à $A \cup B$ : ils forment le complémentaire de $A \cup B$ dans $E$.

Or $E = \{1\,;\,2\,;\,\ldots\,;\,100\}$ contient $100$ éléments et, d'après la question 3, $|A \cup B| = 47$. Le nombre cherché vaut donc
$$|E| - |A \cup B| = 100 - 47 = 53.$$

On peut contrôler ce résultat en partageant $E$ selon le nombre de diviseurs parmi $3$ et $5$ : $6$ éléments sont divisibles par $15$, $41$ le sont par $3$ ou par $5$ mais pas par $15$ (question 4), et les $53$ restants ne le sont ni par l'un ni par l'autre. On vérifie bien que $6 + 41 + 53 = 100$.

Il y a donc $53$ éléments de $E$ qui ne sont divisibles ni par $3$ ni par $5$.`,
          skills: ["Ensembles", "Cardinal", "Complémentaire"],
        },
      ],
    },
    // -----------------------------------------------------------------------
    // Exercice 2 — Radicaux, quantité conjuguée et valeur absolue
    // -----------------------------------------------------------------------
    {
      id: "ex2",
      title: "Exercice 2 — Radicaux, quantité conjuguée et valeur absolue",
      statement: r`On pose $a = \sqrt{3 + 2\sqrt{2}}$ et $b = \sqrt{3 - 2\sqrt{2}}$. Dans les questions 2 et 3, $x$ désigne un réel positif ou nul. On rappelle que deux nombres positifs sont égaux si et seulement si leurs carrés sont égaux, et que pour $x \geqslant 0$ le nombre $\sqrt{x}$ est l'unique réel positif dont le carré vaut $x$.`,
      questions: [
        {
          id: "1",
          label: "1.",
          prompt: r`Vérifier que $3 + 2\sqrt{2} = (1 + \sqrt{2})^2$ et que $3 - 2\sqrt{2} = (\sqrt{2} - 1)^2$. En déduire la valeur exacte de $a - b$.`,
          answer: { type: "numeric", value: 2, tolerance: 0 },
          points: 1.5,
          solution: r`Développons les deux carrés proposés à l'aide des identités remarquables.

$$(1 + \sqrt{2})^2 = 1^2 + 2 \times 1 \times \sqrt{2} + (\sqrt{2})^2 = 1 + 2\sqrt{2} + 2 = 3 + 2\sqrt{2},$$
$$(\sqrt{2} - 1)^2 = (\sqrt{2})^2 - 2 \times \sqrt{2} \times 1 + 1^2 = 2 - 2\sqrt{2} + 1 = 3 - 2\sqrt{2}.$$

Les deux nombres $1 + \sqrt{2}$ et $\sqrt{2} - 1$ sont strictement positifs, car $\sqrt{2} > 1$ (en effet $2 > 1$, donc $\sqrt{2} > \sqrt{1} = 1$). Pour un réel $u \geqslant 0$, on a $\sqrt{u^2} = u$. Par conséquent,
$$a = \sqrt{(1 + \sqrt{2})^2} = 1 + \sqrt{2} \qquad \text{et} \qquad b = \sqrt{(\sqrt{2} - 1)^2} = \sqrt{2} - 1.$$

On en déduit
$$a - b = (1 + \sqrt{2}) - (\sqrt{2} - 1) = 1 + \sqrt{2} - \sqrt{2} + 1 = 2.$$

La valeur exacte de $a - b$ est donc $2$.`,
          skills: ["Radicaux", "Identités remarquables", "Valeur absolue"],
        },
        {
          id: "2",
          label: "2.",
          prompt: r`Généralisation. Pour tout réel $x \geqslant 0$, simplifier l'expression $\sqrt{x + 1 + 2\sqrt{x}}$ (on donnera le résultat en fonction de $x$).`,
          answer: { type: "expression", expected: "sqrt(x)+1" },
          points: 1.25,
          solution: r`L'idée est de reconnaître dans $x + 1 + 2\sqrt{x}$ le développement d'un carré, comme à la question 1. Pour $x \geqslant 0$, posons $u = \sqrt{x}$ ; alors $u^2 = x$ et $u \geqslant 0$. On reconnaît l'identité $(u + 1)^2 = u^2 + 2u + 1$ :
$$x + 1 + 2\sqrt{x} = (\sqrt{x})^2 + 2\sqrt{x} \times 1 + 1^2 = (\sqrt{x} + 1)^2.$$

Or $\sqrt{x} + 1 \geqslant 1 > 0$ : la racine carrée du carré redonne donc le nombre lui-même,
$$\sqrt{x + 1 + 2\sqrt{x}} = \sqrt{(\sqrt{x} + 1)^2} = \sqrt{x} + 1.$$

On retrouve bien la question 1 en prenant $x = 2$ : $\sqrt{2 + 1 + 2\sqrt{2}} = \sqrt{3 + 2\sqrt{2}} = a = 1 + \sqrt{2}$.

L'expression simplifiée est donc $\sqrt{x} + 1$.`,
          skills: ["Radicaux", "Identités remarquables", "Généralisation"],
        },
        {
          id: "3",
          label: "3.",
          prompt: r`En utilisant la quantité conjuguée du dénominateur, simplifier pour tout réel $x \geqslant 0$ l'expression $\dfrac{1}{\sqrt{x + 1} - \sqrt{x}}$ (on donnera le résultat en fonction de $x$).`,
          answer: { type: "expression", expected: "sqrt(x+1)+sqrt(x)" },
          points: 1.25,
          solution: r`Pour $x \geqslant 0$, on a $x + 1 > x$, donc $\sqrt{x + 1} > \sqrt{x}$ et le dénominateur $\sqrt{x + 1} - \sqrt{x}$ est strictement positif : l'expression est bien définie pour tout $x \geqslant 0$.

Multiplions le numérateur et le dénominateur par la quantité conjuguée $\sqrt{x + 1} + \sqrt{x}$ :
$$\dfrac{1}{\sqrt{x + 1} - \sqrt{x}} = \dfrac{\sqrt{x + 1} + \sqrt{x}}{\left(\sqrt{x + 1} - \sqrt{x}\right)\left(\sqrt{x + 1} + \sqrt{x}\right)}.$$

Au dénominateur, l'identité $(u - v)(u + v) = u^2 - v^2$ avec $u = \sqrt{x + 1}$ et $v = \sqrt{x}$ donne
$$\left(\sqrt{x + 1} - \sqrt{x}\right)\left(\sqrt{x + 1} + \sqrt{x}\right) = \left(\sqrt{x + 1}\right)^2 - \left(\sqrt{x}\right)^2 = (x + 1) - x = 1.$$

Le dénominateur vaut donc $1$ et l'expression se simplifie en
$$\dfrac{1}{\sqrt{x + 1} - \sqrt{x}} = \sqrt{x + 1} + \sqrt{x}.$$

Pour $x = 1$, on retrouve $\dfrac{1}{\sqrt{2} - 1} = \sqrt{2} + 1$, c'est-à-dire $a \times b = (1 + \sqrt{2})(\sqrt{2} - 1) = 1$ : le mécanisme est le même qu'à la question 1.

L'expression simplifiée est $\sqrt{x + 1} + \sqrt{x}$.`,
          skills: ["Radicaux", "Quantité conjuguée", "Simplification"],
        },
        {
          id: "4",
          label: "4.",
          prompt: r`Résoudre dans $\mathbb{R}$ l'équation $|x - 2| + |x + 3| = 9$. L'ensemble des solutions est :`,
          options: [
            r`$\{-5\,;\,4\}$`,
            r`$\{4\}$`,
            r`$\{-5\,;\,5\}$`,
            r`$\varnothing$`,
          ],
          answer: { type: "qcm", correct: [0] },
          points: 1.5,
          solution: r`Interprétons $|x - 2|$ comme la distance entre $x$ et $2$ sur la droite réelle, et $|x + 3| = |x - (-3)|$ comme la distance entre $x$ et $-3$. L'équation signifie que la somme des distances de $x$ à $2$ et à $-3$ vaut $9$.

La distance entre les points d'abscisses $-3$ et $2$ est $2 - (-3) = 5$. Pour tout point $x$ situé dans l'intervalle $[-3\,;\,2]$, la somme des deux distances vaut exactement $5$, donc ne peut pas être égale à $9$. Les solutions éventuelles sont donc à chercher à l'extérieur de $[-3\,;\,2]$.

- Si $x \geqslant 2$, alors $|x - 2| = x - 2$ et $|x + 3| = x + 3$. L'équation devient $2x + 1 = 9$, soit $x = 4$. Comme $4 \geqslant 2$, cette solution est valable.
- Si $x \leqslant -3$, alors $|x - 2| = 2 - x$ et $|x + 3| = -x - 3$. L'équation devient $-2x - 1 = 9$, soit $x = -5$. Comme $-5 \leqslant -3$, cette solution est valable.

Vérifions : $|4 - 2| + |4 + 3| = 2 + 7 = 9$ et $|-5 - 2| + |-5 + 3| = 7 + 2 = 9$.

L'ensemble des solutions est donc $\{-5\,;\,4\}$ : la bonne réponse est la première proposition.`,
          skills: ["Valeur absolue", "Équation", "Distance"],
        },
        {
          id: "5",
          label: "5.",
          prompt: r`Résoudre dans $\mathbb{R}$ l'inéquation $|x - 2| + |x + 3| \leqslant 9$. Combien d'entiers relatifs $x$ sont solutions de cette inéquation ?`,
          answer: { type: "numeric", value: 10, tolerance: 0 },
          points: 1.5,
          solution: r`Étudions le signe de $x - 2$ et de $x + 3$ pour retirer les valeurs absolues ; les points de rupture sont $-3$ et $2$.

- Si $x \leqslant -3$ : $|x - 2| + |x + 3| = (2 - x) + (-x - 3) = -2x - 1$. L'inéquation $-2x - 1 \leqslant 9$ équivaut à $-2x \leqslant 10$, soit $x \geqslant -5$. Les solutions dans cette région sont donc les réels de $[-5\,;\,-3]$.
- Si $-3 \leqslant x \leqslant 2$ : $|x - 2| + |x + 3| = (2 - x) + (x + 3) = 5$. Or $5 \leqslant 9$, donc tout l'intervalle $[-3\,;\,2]$ est solution.
- Si $x \geqslant 2$ : $|x - 2| + |x + 3| = (x - 2) + (x + 3) = 2x + 1$. L'inéquation $2x + 1 \leqslant 9$ équivaut à $x \leqslant 4$. Les solutions dans cette région sont donc les réels de $[2\,;\,4]$.

En réunissant les trois cas, l'ensemble des solutions est
$$[-5\,;\,-3] \cup [-3\,;\,2] \cup [2\,;\,4] = [-5\,;\,4].$$

Les entiers relatifs solutions sont donc $-5$, $-4$, $-3$, $-2$, $-1$, $0$, $1$, $2$, $3$ et $4$. Il y en a $4 - (-5) + 1 = 10$.

Il y a $10$ entiers relatifs solutions de l'inéquation.`,
          skills: ["Valeur absolue", "Inéquation", "Intervalle"],
        },
      ],
    },
    // -----------------------------------------------------------------------
    // Exercice 3 — Parité, division euclidienne et raisonnement
    // -----------------------------------------------------------------------
    {
      id: "ex3",
      title: "Exercice 3 — Parité, division euclidienne et raisonnement",
      statement: r`Dans tout l'exercice, $n$ désigne un entier naturel et $x$ un réel. On rappelle que la division euclidienne de $n$ par $3$ s'écrit $n = 3q + r$ avec $q \in \mathbb{N}$ et $r \in \{0\,;\,1\,;\,2\}$. On rappelle aussi qu'un entier est pair s'il s'écrit $2k$ avec $k \in \mathbb{Z}$, et impair sinon.`,
      questions: [
        {
          id: "1",
          label: "1.",
          prompt: r`Développer et réduire l'expression $(x - 1)x(x + 1)$.`,
          answer: { type: "expression", expected: "x^3-x" },
          points: 1,
          solution: r`Commençons par développer le produit des deux facteurs extrêmes à l'aide de l'identité $(a - b)(a + b) = a^2 - b^2$ :
$$(x - 1)(x + 1) = x^2 - 1.$$

Multiplions ensuite par $x$ en distribuant :
$$(x - 1)x(x + 1) = x(x^2 - 1) = x^3 - x.$$

Contrôlons avec $x = 2$ : $(2 - 1) \times 2 \times (2 + 1) = 1 \times 2 \times 3 = 6$, et $2^3 - 2 = 8 - 2 = 6$.

L'expression développée et réduite est $x^3 - x$.`,
          skills: ["Développement", "Factorisation", "Identités remarquables"],
        },
        {
          id: "2",
          label: "2.",
          prompt: r`Pour $n \in \mathbb{N}$, cocher les propositions qui sont vraies.`,
          options: [
            r`Si $n$ est impair, alors $n^2$ est impair.`,
            r`Si $n^2$ est pair, alors $n$ est pair.`,
            r`La somme de deux entiers impairs est impaire.`,
            r`Pour tout entier naturel $n$, $n^2 - n$ est divisible par $3$.`,
            r`Le produit de trois entiers consécutifs est toujours divisible par $2$.`,
          ],
          answer: { type: "multi", correct: [0, 1, 4] },
          points: 1.5,
          solution: r`Analysons chaque proposition.

- Proposition 1 (vraie) : si $n$ est impair, alors $n = 2k + 1$ pour un certain $k \in \mathbb{N}$. On calcule $n^2 = (2k + 1)^2 = 4k^2 + 4k + 1 = 2(2k^2 + 2k) + 1$, qui est bien impair.

- Proposition 2 (vraie) : c'est la contraposée de la proposition 1. La négation de « $n$ est pair » est « $n$ est impair », et la négation de « $n^2$ est impair » est « $n^2$ est pair ». L'implication de la proposition 1 étant vraie, sa contraposée l'est aussi : si $n^2$ est pair, alors $n$ est pair.

- Proposition 3 (fausse) : la somme de deux entiers impairs est paire. En effet, si $n = 2k + 1$ et $m = 2l + 1$, alors $n + m = 2(k + l + 1)$. Contre-exemple : $3 + 5 = 8$, qui est pair.

- Proposition 4 (fausse) : pour $n = 2$, on a $n^2 - n = 4 - 2 = 2$, qui n'est pas divisible par $3$.

- Proposition 5 (vraie) : parmi trois entiers consécutifs $k$, $k + 1$ et $k + 2$, l'un au moins est pair (si $k$ est pair, c'est $k$ ; si $k$ est impair, $k + 1$ est pair). Le produit contient donc un facteur pair et il est divisible par $2$.

Les propositions vraies sont les propositions 1, 2 et 5.`,
          skills: ["Parité", "Contraposée", "Contre-exemple"],
        },
        {
          id: "3",
          label: "3.",
          prompt: r`Montrer que pour tout entier naturel $n$, le nombre $n^3 - n$ est divisible par $2$, puis montrer qu'il est divisible par $3$ en distinguant les trois cas $n = 3q$, $n = 3q + 1$ et $n = 3q + 2$. En déduire que $n^3 - n$ est divisible par $6$, puis déterminer le reste de la division euclidienne de $2026^3$ par $6$.`,
          answer: { type: "numeric", value: 4, tolerance: 0 },
          points: 1.25,
          solution: r`D'après la question 1, pour tout entier naturel $n$,
$$n^3 - n = (n - 1)n(n + 1),$$
ce qui est le produit de trois entiers consécutifs.

Divisibilité par $2$ : parmi les trois entiers consécutifs $n - 1$, $n$ et $n + 1$, l'un au moins est pair (c'est la proposition 5 de la question 2). Le produit $n^3 - n$ est donc divisible par $2$.

Divisibilité par $3$ : écrivons $n = 3q + r$ avec $r \in \{0\,;\,1\,;\,2\}$ et distinguons les trois cas.

- Si $n = 3q$ : le facteur $n$ est divisible par $3$, donc $n^3 - n = n(n^2 - 1)$ l'est aussi.
- Si $n = 3q + 1$ : le facteur $n - 1 = 3q$ est divisible par $3$.
- Si $n = 3q + 2$ : le facteur $n + 1 = 3q + 3 = 3(q + 1)$ est divisible par $3$.

Dans les trois cas, l'un des facteurs $n - 1$, $n$, $n + 1$ est divisible par $3$, donc $n^3 - n$ est divisible par $3$.

Conclusion : $n^3 - n$ est divisible à la fois par $2$ et par $3$, donc par $6$.

Application : pour $n = 2026$, le nombre $2026^3 - 2026$ est divisible par $6$, donc $2026^3$ et $2026$ ont le même reste dans la division euclidienne par $6$. Or
$$2026 = 6 \times 337 + 4 \qquad (\text{car } 6 \times 337 = 2022),$$
donc le reste de la division euclidienne de $2026$ par $6$ est $4$. Le reste de la division euclidienne de $2026^3$ par $6$ est donc $4$. On peut le vérifier directement : $4^3 = 64 = 6 \times 10 + 4$.`,
          skills: ["Division euclidienne", "Disjonction de cas", "Multiples"],
        },
        {
          id: "4",
          label: "4.",
          prompt: r`On s'intéresse maintenant au chiffre des unités des puissances de $7$. Déterminer le chiffre des unités du nombre $7^{2026}$.`,
          answer: { type: "numeric", value: 9, tolerance: 0 },
          points: 1.25,
          solution: r`Le chiffre des unités d'un entier est son reste dans la division euclidienne par $10$. Observons les premières puissances de $7$ en ne conservant à chaque étape que le chiffre des unités.

- $7^1 = 7$ se termine par $7$.
- $7^2 = 49$ se termine par $9$.
- $7^3 = 7^2 \times 7$ se termine par le chiffre des unités de $9 \times 7 = 63$, soit $3$.
- $7^4 = 7^3 \times 7$ se termine par le chiffre des unités de $3 \times 7 = 21$, soit $1$.
- $7^5 = 7^4 \times 7$ se termine par le chiffre des unités de $1 \times 7 = 7$ : on retrouve le chiffre de $7^1$.

Le chiffre des unités ne dépend que du chiffre des unités du facteur précédent : la suite des chiffres des unités de $7^1$, $7^2$, $7^3$, $7^4$, $\ldots$ est donc le cycle $7$, $9$, $3$, $1$, qui se répète de période $4$.

Écrivons la division euclidienne de l'exposant $2026$ par $4$ :
$$2026 = 4 \times 506 + 2.$$

Ainsi $7^{2026}$ a le même chiffre des unités que $7^2$, c'est-à-dire $9$.

Le chiffre des unités de $7^{2026}$ est donc $9$.`,
          skills: ["Division euclidienne", "Puissances", "Cycle"],
        },
        {
          id: "5",
          label: "5.",
          prompt: r`Déterminer le chiffre des unités du nombre $2026^3 + 7^{2026}$.`,
          answer: { type: "numeric", value: 5, tolerance: 0 },
          points: 1,
          solution: r`Déterminons séparément le chiffre des unités de chaque terme de la somme.

Pour $2026^3$ : le nombre $2026$ se termine par $6$. Or $6 \times 6 = 36$ se termine par $6$, donc $2026^2$ se termine par $6$, puis $2026^3 = 2026^2 \times 2026$ se termine par le chiffre des unités de $6 \times 6 = 36$, c'est-à-dire $6$.

Pour $7^{2026}$ : d'après la question 4, son chiffre des unités est $9$.

Le chiffre des unités d'une somme ne dépend que des chiffres des unités des termes : ici $6 + 9 = 15$, donc la somme se termine par $5$.

Le chiffre des unités de $2026^3 + 7^{2026}$ est donc $5$.`,
          skills: ["Chiffre des unités", "Puissances", "Synthèse"],
        },
      ],
    },
  ],
};
