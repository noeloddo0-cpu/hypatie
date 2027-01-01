import type { Exam } from "../../../types";

const r = String.raw;

/**
 * Devoir type LLG / Henry-IV — Nombres et calculs n°1.
 * Trois exercices : ensembles de nombres, intervalles et valeur absolue (6,5 pts) ;
 * puissances de dix et racines carrées (7 pts) ; fractions algébriques et
 * majoration (6,5 pts). Dix questions notées séparément.
 */
const exam: Exam = {
  id: "llg-2nde-reels-1",
  levelId: "seconde",
  chapterId: "2nde-reels",
  title: "Devoir type LLG / Henry-IV — Nombres et calculs (2de) n°1",
  kind: "grand",
  durationMin: 75,
  description:
    "Trois exercices et dix questions notées séparément, type grands lycées (LLG, Henry-IV) : ensembles de nombres, intervalles et valeur absolue, puissances de dix et racines carrées, fractions algébriques et majoration. Sujet original, non officiel.",
  questions: [],
  calculator: "none",
  tags: [
    "Type LLG / Henry-IV",
    "Sujet original",
    "Ensembles de nombres",
    "Intervalles",
    "Valeur absolue",
    "Puissances",
    "Racines carrées",
  ],
  paper: [
    {
      id: "ex1",
      title: "Exercice 1 — Ensembles, intervalles et valeur absolue",
      statement: r`Dans cet exercice, on rappelle que $\mathbb{D}$ désigne l'ensemble des nombres décimaux, $\mathbb{Q}$ l'ensemble des nombres rationnels et $\mathbb{R}$ l'ensemble des réels. Pour deux réels $a$ et $b$, la distance entre $a$ et $b$ sur la droite réelle est le nombre $|a-b|$. Toutes les réponses doivent être justifiées.`,
      questions: [
        {
          id: "1",
          label: "1.",
          prompt: r`Parmi les cinq propositions suivantes, cocher celles qui sont vraies (chaque réponse devra être justifiée).`,
          options: [
            r`$\dfrac{22}{7}$ est un nombre rationnel non décimal.`,
            r`$\sqrt{12} = 2\sqrt{3}$.`,
            r`Le nombre $\sqrt{2} + \sqrt{8}$ est irrationnel.`,
            r`Le produit de deux nombres irrationnels est toujours irrationnel.`,
            r`Le nombre $\dfrac{\sqrt{9}}{\sqrt{4}}$ est irrationnel.`,
          ],
          answer: { type: "multi", correct: [0, 1, 2] },
          points: 1.5,
          solution: r`Analysons chaque proposition l'une après l'autre.

- Proposition 1 (vraie) : $\dfrac{22}{7}$ est le quotient de deux entiers, c'est donc un rationnel. En effectuant la division, $22 = 7 \times 3 + 1$, puis les restes se répètent : $22/7 = 3{,}142857\,142857\ldots$, dont l'écriture décimale est illimitée et périodique. Ce n'est donc pas un décimal : $\dfrac{22}{7} \in \mathbb{Q}$ mais $\dfrac{22}{7} \notin \mathbb{D}$.

- Proposition 2 (vraie) : $12 = 4 \times 3 = 2^2 \times 3$, donc $\sqrt{12} = \sqrt{4 \times 3} = \sqrt{4} \times \sqrt{3} = 2\sqrt{3}$.

- Proposition 3 (vraie) : $\sqrt{8} = \sqrt{4 \times 2} = 2\sqrt{2}$, donc $\sqrt{2} + \sqrt{8} = \sqrt{2} + 2\sqrt{2} = 3\sqrt{2}$. Ce nombre est irrationnel : s'il s'écrivait $\dfrac{p}{q}$ avec $p \in \mathbb{Z}$ et $q \in \mathbb{N}^*$, alors $\sqrt{2} = \dfrac{p}{3q}$ serait rationnel, ce qui est faux.

- Proposition 4 (fausse) : il suffit d'un contre-exemple. Le nombre $\sqrt{2}$ est irrationnel, pourtant $\sqrt{2} \times \sqrt{2} = 2$ est un entier, donc un rationnel.

- Proposition 5 (fausse) : $\dfrac{\sqrt{9}}{\sqrt{4}} = \dfrac{3}{2} = 1{,}5$, qui est un nombre décimal, donc rationnel.

Les propositions vraies sont donc les propositions 1, 2 et 3.`,
          skills: ["Ensembles de nombres", "Rationnels et irrationnels", "Racines carrées"],
        },
        {
          id: "2",
          label: "2.",
          prompt: r`On considère les intervalles $I = \left]-4\,;\,3\right]$ et $J = \left[1\,;\,+\infty\right[$. Déterminer le nombre d'entiers relatifs appartenant à l'intervalle $I \cap J$.`,
          answer: { type: "numeric", value: 3, tolerance: 0 },
          points: 1.5,
          solution: r`Déterminons d'abord l'intersection $I \cap J$. Un réel $x$ appartient à $I \cap J$ si et seulement s'il vérifie à la fois
$$-4 < x \leqslant 3 \qquad \text{et} \qquad 1 \leqslant x.$$
La condition $x \geqslant 1$ rend la condition $x > -4$ automatiquement satisfaite. Ainsi
$$I \cap J = \left[1\,;\,3\right].$$

Les entiers relatifs appartenant à l'intervalle $\left[1\,;\,3\right]$ sont $1$, $2$ et $3$. Il y en a donc $3$.

On vérifie que $-1$ n'est pas dans $J$ et que $4$ n'est pas dans $I$ : il n'y a pas d'autre entier solution. Le nombre cherché est $3$.`,
          skills: ["Intervalles", "Intersection", "Entiers relatifs"],
        },
        {
          id: "3",
          label: "3.",
          prompt: r`Calculer $|2\sqrt{5} - 5| + |3 - \sqrt{5}|$ et donner la valeur exacte du résultat.`,
          answer: { type: "numeric", value: 8 - 3 * Math.sqrt(5) },
          points: 1.75,
          solution: r`Pour retirer les valeurs absolues, il faut déterminer le signe de chaque expression entre les barres.

- Comparons $2\sqrt{5}$ et $5$ : les deux nombres sont positifs, donc comparer leurs carrés revient à les comparer eux-mêmes. Or $(2\sqrt{5})^2 = 4 \times 5 = 20$ et $5^2 = 25$. Comme $20 < 25$, on a $2\sqrt{5} < 5$, donc $2\sqrt{5} - 5 < 0$ et
$$|2\sqrt{5} - 5| = 5 - 2\sqrt{5}.$$

- Comparons $3$ et $\sqrt{5}$ : $3^2 = 9 > 5 = (\sqrt{5})^2$, donc $3 > \sqrt{5}$ et $3 - \sqrt{5} > 0$. Ainsi
$$|3 - \sqrt{5}| = 3 - \sqrt{5}.$$

En additionnant :
$$|2\sqrt{5} - 5| + |3 - \sqrt{5}| = (5 - 2\sqrt{5}) + (3 - \sqrt{5}) = 8 - 3\sqrt{5}.$$

Contrôle numérique : $\sqrt{5} \approx 2{,}236$, donc $2\sqrt{5} \approx 4{,}472 < 5$ et $8 - 3\sqrt{5} \approx 1{,}292 > 0$, ce qui est cohérent avec une somme de deux valeurs absolues. La valeur exacte cherchée est $8 - 3\sqrt{5}$.`,
          skills: ["Valeur absolue", "Racines carrées", "Comparaison"],
        },
        {
          id: "4",
          label: "4.",
          prompt: r`Résoudre dans $\mathbb{R}$ l'inéquation $|x - 2| \leqslant 3$. L'ensemble des solutions est :`,
          options: [
            r`$\left[-1\,;\,5\right]$`,
            r`$\left]-1\,;\,5\right[$`,
            r`$\left]-\infty\,;\,-1\right] \cup \left[5\,;\,+\infty\right[$`,
            r`$\left[-5\,;\,-1\right]$`,
          ],
          answer: { type: "qcm", correct: [0] },
          points: 1.75,
          solution: r`Traduisons l'inéquation en langage de distance : $|x - 2|$ est la distance entre $x$ et $2$ sur la droite réelle. Dire que $|x - 2| \leqslant 3$ signifie donc que $x$ se trouve à une distance de $2$ inférieure ou égale à $3$.

Les points situés à distance exactement $3$ de $2$ sont $2 - 3 = -1$ et $2 + 3 = 5$. Les points situés à une distance inférieure ou égale à $3$ de $2$ sont ceux compris entre ces deux bornes :
$$|x - 2| \leqslant 3 \iff -3 \leqslant x - 2 \leqslant 3 \iff -1 \leqslant x \leqslant 5.$$

L'ensemble des solutions est donc l'intervalle fermé $\left[-1\,;\,5\right]$ : les bornes sont incluses car l'inégalité est large. La bonne réponse est la première proposition.

Vérification : pour $x = -1$, $|-1 - 2| = 3 \leqslant 3$ ; pour $x = 5$, $|5 - 2| = 3 \leqslant 3$ ; pour $x = 6$, $|6 - 2| = 4 > 3$.`,
          skills: ["Valeur absolue", "Inéquation", "Distance"],
        },
      ],
    },
    {
      id: "ex2",
      title: "Exercice 2 — Puissances de dix et racines carrées",
      statement: r`Cet exercice porte sur les puissances de dix et sur les racines carrées. On rappelle que pour tous réels $a \geqslant 0$ et $b \geqslant 0$, $\sqrt{ab} = \sqrt{a} \times \sqrt{b}$, et que pour $k \geqslant 0$ et $x \geqslant 0$, $\sqrt{k^2 x} = k\sqrt{x}$. De même, pour tous réels $a$ et $b$ non nuls et tous entiers relatifs $m$ et $n$, $\dfrac{a^m}{a^n} = a^{m-n}$. Les résultats seront donnés sous forme exacte.`,
      questions: [
        {
          id: "5",
          label: "5.",
          prompt: r`Calculer le nombre $A = \dfrac{(2 \times 10^{-3})^2 \times 5 \times 10^{8}}{4 \times 10^{-1}}$ et donner son écriture décimale.`,
          answer: { type: "numeric", value: 5000, tolerance: 0 },
          points: 2,
          solution: r`Calculons d'abord le numérateur en utilisant $(ab)^n = a^n b^n$ et $(10^m)^n = 10^{mn}$ :
$$(2 \times 10^{-3})^2 = 2^2 \times (10^{-3})^2 = 4 \times 10^{-6}.$$
On multiplie alors par $5 \times 10^{8}$ :
$$4 \times 10^{-6} \times 5 \times 10^{8} = (4 \times 5) \times 10^{-6 + 8} = 20 \times 10^{2}.$$

Le quotient devient :
$$A = \dfrac{20 \times 10^{2}}{4 \times 10^{-1}} = \dfrac{20}{4} \times 10^{2 - (-1)} = 5 \times 10^{3}.$$

Ainsi $A = 5 \times 1000 = 5000$. L'écriture décimale de $A$ est donc $5000$.

Contrôle : $A$ s'écrit bien sous forme de notation scientifique $5 \times 10^3$, avec un coefficient $5$ compris entre $1$ et $10$.`,
          skills: ["Puissances de dix", "Notation scientifique", "Calcul numérique"],
        },
        {
          id: "6",
          label: "6.",
          prompt: r`Pour tout réel $x \geqslant 0$, simplifier l'expression $\sqrt{50x} + \sqrt{18x} - \sqrt{8x}$ et donner l'expression obtenue en fonction de $x$.`,
          answer: { type: "expression", expected: "6*sqrt(2*x)", variable: "x" },
          points: 2.5,
          solution: r`Pour $x \geqslant 0$, chacun des radicandes $50x$, $18x$ et $8x$ est positif ou nul, donc les trois racines carrées sont définies. Faisons apparaître le facteur $2x$ dans chaque radicande :

- $50x = 25 \times 2x = 5^2 \times 2x$, donc $\sqrt{50x} = \sqrt{5^2 \times 2x} = 5\sqrt{2x}$ ;
- $18x = 9 \times 2x = 3^2 \times 2x$, donc $\sqrt{18x} = \sqrt{3^2 \times 2x} = 3\sqrt{2x}$ ;
- $8x = 4 \times 2x = 2^2 \times 2x$, donc $\sqrt{8x} = \sqrt{2^2 \times 2x} = 2\sqrt{2x}$.

En reportant dans l'expression :
$$\sqrt{50x} + \sqrt{18x} - \sqrt{8x} = 5\sqrt{2x} + 3\sqrt{2x} - 2\sqrt{2x} = (5 + 3 - 2)\sqrt{2x} = 6\sqrt{2x}.$$

On peut contrôler pour $x = 2$ : $\sqrt{100} + \sqrt{36} - \sqrt{16} = 10 + 6 - 4 = 12$, et $6\sqrt{4} = 6 \times 2 = 12$.

L'expression simplifiée est donc $6\sqrt{2x}$.`,
          skills: ["Racines carrées", "Simplification", "Factorisation du radicande"],
        },
        {
          id: "7",
          label: "7.",
          prompt: r`Rendre rationnel le dénominateur de $\dfrac{5}{\sqrt{7} - \sqrt{2}}$ et donner la valeur exacte du nombre obtenu.`,
          answer: { type: "numeric", value: Math.sqrt(7) + Math.sqrt(2) },
          points: 2.5,
          solution: r`Le dénominateur $\sqrt{7} - \sqrt{2}$ n'est pas nul car $\sqrt{7} \neq \sqrt{2}$. Multiplions le numérateur et le dénominateur par la quantité conjuguée $\sqrt{7} + \sqrt{2}$ :
$$\dfrac{5}{\sqrt{7} - \sqrt{2}} = \dfrac{5\left(\sqrt{7} + \sqrt{2}\right)}{\left(\sqrt{7} - \sqrt{2}\right)\left(\sqrt{7} + \sqrt{2}\right)}.$$

Au dénominateur, l'identité $(a - b)(a + b) = a^2 - b^2$ avec $a = \sqrt{7}$ et $b = \sqrt{2}$ donne
$$\left(\sqrt{7} - \sqrt{2}\right)\left(\sqrt{7} + \sqrt{2}\right) = \left(\sqrt{7}\right)^2 - \left(\sqrt{2}\right)^2 = 7 - 2 = 5.$$

Ainsi
$$\dfrac{5}{\sqrt{7} - \sqrt{2}} = \dfrac{5\left(\sqrt{7} + \sqrt{2}\right)}{5} = \sqrt{7} + \sqrt{2}.$$

Le dénominateur est bien devenu l'entier $5$, puis a été simplifié. Contrôle numérique : $\sqrt{7} \approx 2{,}646$ et $\sqrt{2} \approx 1{,}414$, donc $\sqrt{7} + \sqrt{2} \approx 4{,}060$ ; or $\sqrt{7} - \sqrt{2} \approx 1{,}232$ et $5 / 1{,}232 \approx 4{,}060$. La valeur exacte cherchée est $\sqrt{7} + \sqrt{2}$.`,
          skills: ["Racines carrées", "Quantité conjuguée", "Dénominateur rationnel"],
        },
      ],
    },
    {
      id: "ex3",
      title: "Exercice 3 — Fraction algébrique, définition et majoration",
      statement: r`Dans cet exercice, on étudie une fraction algébrique, un ensemble de définition et une expression dont on cherche la plus grande valeur. On rappelle qu'une fraction $\dfrac{A(x)}{B(x)}$ n'est définie que pour les réels $x$ tels que $B(x) \neq 0$, et que pour tous réels $u$ et $v$, $(u - v)(u + v) = u^2 - v^2$.`,
      questions: [
        {
          id: "8",
          label: "8.",
          prompt: r`Pour tout réel $x \neq 3$, simplifier la fraction $\dfrac{x^2 - 9}{x - 3}$ et donner l'expression obtenue en fonction de $x$.`,
          answer: { type: "expression", expected: "x+3", variable: "x" },
          points: 2,
          solution: r`Le numérateur $x^2 - 9$ est une différence de deux carrés : $x^2 - 9 = x^2 - 3^2 = (x - 3)(x + 3)$. Ainsi, pour tout réel $x \neq 3$ (condition qui assure $x - 3 \neq 0$) :
$$\dfrac{x^2 - 9}{x - 3} = \dfrac{(x - 3)(x + 3)}{x - 3} = x + 3.$$

On ne peut simplifier par $x - 3$ que parce que $x \neq 3$ : pour $x = 3$, la fraction n'est pas définie (dénominateur nul) et l'expression $x + 3$ vaudrait $6$, qui ne peut pas être la valeur de la fraction en $3$.

Contrôle pour $x = 5$ : $\dfrac{25 - 9}{5 - 3} = \dfrac{16}{2} = 8$ et $5 + 3 = 8$. Pour $x = 0$ : $\dfrac{-9}{-3} = 3$ et $0 + 3 = 3$.

L'expression simplifiée est donc $x + 3$.`,
          skills: ["Fractions algébriques", "Identités remarquables", "Simplification"],
        },
        {
          id: "9",
          label: "9.",
          prompt: r`Pour quel ensemble de réels la fraction $\dfrac{3x - 1}{x^2 - 5x + 6}$ est-elle définie ?`,
          options: [
            r`$\mathbb{R}\setminus\{2\,;\,3\}$`,
            r`$\mathbb{R}\setminus\{-3\,;\,-2\}$`,
            r`$\mathbb{R}\setminus\{3\}$`,
            r`$\mathbb{R}\setminus\{2\}$`,
          ],
          answer: { type: "qcm", correct: [0] },
          points: 2.25,
          solution: r`La fraction est définie si et seulement si son dénominateur est non nul. Développons le produit $(x - 2)(x - 3)$ :
$$(x - 2)(x - 3) = x^2 - 3x - 2x + 6 = x^2 - 5x + 6.$$
Ainsi $x^2 - 5x + 6 = (x - 2)(x - 3)$, et ce produit est nul si et seulement si $x - 2 = 0$ ou $x - 3 = 0$, c'est-à-dire $x = 2$ ou $x = 3$.

La fraction n'est donc pas définie en $2$ ni en $3$, et elle est définie pour tous les autres réels. Son ensemble de définition est
$$\mathbb{R}\setminus\{2\,;\,3\}.$$

C'est la première proposition. On écarte les propositions 2 et 3, qui oublient l'une des deux valeurs interdites, et la proposition 1, qui donne les opposés des valeurs interdites (en $x = -2$ ou $x = -3$, le dénominateur vaut respectivement $20$ et $30$, donc la fraction est bien définie).`,
          skills: ["Ensemble de définition", "Factorisation", "Valeurs interdites"],
        },
        {
          id: "10",
          label: "10.",
          prompt: r`Déterminer la plus grande valeur de l'expression $x^2 - 4x$ lorsque $x$ décrit l'intervalle $\left[0\,;\,3\right]$.`,
          answer: { type: "numeric", value: 0, tolerance: 0 },
          points: 2.25,
          solution: r`Mettons $x$ en facteur :
$$x^2 - 4x = x(x - 4).$$
Pour tout réel $x$ tel que $0 \leqslant x \leqslant 3$, on a $x \geqslant 0$ et $x - 4 \leqslant 3 - 4 = -1 < 0$. Le produit d'un nombre positif ou nul par un nombre strictement négatif est négatif ou nul :
$$x^2 - 4x = x(x - 4) \leqslant 0.$$

La valeur $0$ est atteinte pour $x = 0$, qui appartient bien à l'intervalle $\left[0\,;\,3\right]$. La plus grande valeur de l'expression sur cet intervalle est donc $0$.

Autre méthode : $x^2 - 4x = (x - 2)^2 - 4$. Pour $0 \leqslant x \leqslant 3$, on a $-2 \leqslant x - 2 \leqslant 1$, donc $0 \leqslant (x - 2)^2 \leqslant 4$ et, en retranchant $4$, $-4 \leqslant x^2 - 4x \leqslant 0$.

On vérifie par exemple que pour $x = 2$ l'expression vaut $-4$, pour $x = 1$ elle vaut $-3$ et pour $x = 3$ elle vaut $-3$ : la valeur maximale $0$ est bien atteinte au bord de l'intervalle, en $x = 0$.`,
          skills: ["Encadrement", "Majoration", "Signe d'un produit"],
        },
      ],
    },
  ],
};

export default exam;
