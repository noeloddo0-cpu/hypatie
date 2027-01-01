import type { Exam } from "../../../types";

const r = String.raw;

/**
 * Devoir type LLG / Henry-IV — Calcul littéral et équations n°1.
 * Trois exercices : développement, factorisation et fraction algébrique (7 pts) ;
 * équations du premier degré, carré et quotient (6 pts) ; inéquations, tableau
 * de signes et problème de géométrie (7 pts). Dix questions notées séparément.
 */
const exam: Exam = {
  id: "llg-2nde-calcul-1",
  levelId: "seconde",
  chapterId: "2nde-calcul",
  title: "Devoir type LLG / Henry-IV — Calcul littéral et équations (2de) n°1",
  kind: "grand",
  durationMin: 75,
  description:
    "Trois exercices et dix questions notées séparément, type grands lycées (LLG, Henry-IV) : développement, factorisation et fraction algébrique, équations du premier degré, produit nul et quotient, inéquations avec tableau de signes et problème de géométrie. Sujet original, non officiel.",
  questions: [],
  calculator: "none",
  tags: [
    "Type LLG / Henry-IV",
    "Sujet original",
    "Développement",
    "Factorisation",
    "Équations",
    "Inéquations",
    "Tableau de signes",
  ],
  paper: [
    {
      id: "ex1",
      title: "Exercice 1 — Développement, factorisation et fraction algébrique",
      statement: r`Dans cet exercice, $x$ désigne un réel. On rappelle les identités remarquables :
$$(a + b)^2 = a^2 + 2ab + b^2, \qquad (a - b)^2 = a^2 - 2ab + b^2, \qquad (a - b)(a + b) = a^2 - b^2.$$
Lorsqu'une expression est demandée « développée », elle doit être développée puis réduite ; lorsqu'elle est demandée « factorisée », elle doit l'être au maximum.`,
      questions: [
        {
          id: "1",
          label: "1.",
          prompt: r`Développer et réduire l'expression $A(x) = (3x - 2)^2 - (2x + 1)(x - 3)$.`,
          answer: { type: "expression", expected: "7*x^2-7*x+7", variable: "x" },
          points: 2,
          solution: r`On développe chaque terme en utilisant $(a - b)^2 = a^2 - 2ab + b^2$ et la double distributivité :
$$(3x - 2)^2 = 9x^2 - 12x + 4, \qquad (2x + 1)(x - 3) = 2x^2 - 6x + x - 3 = 2x^2 - 5x - 3.$$
En retranchant la seconde expression de la première, en changeant le signe de chaque terme :
$$A(x) = 9x^2 - 12x + 4 - 2x^2 + 5x + 3 = 7x^2 - 7x + 7.$$
Contrôle pour $x = 1$ : $A(1) = 1^2 - 3 \times (-2) = 1 + 6 = 7$ et $7 - 7 + 7 = 7$.`,
          skills: ["Identités remarquables", "Développement", "Réduction"],
        },
        {
          id: "2",
          label: "2.",
          prompt: r`Factoriser l'expression $B(x) = (x + 1)^2 - (3x - 2)^2$.`,
          answer: { type: "expression", expected: "(3-2*x)*(4*x-1)", variable: "x" },
          points: 2,
          solution: r`On reconnaît la différence de deux carrés $u^2 - v^2 = (u - v)(u + v)$ avec $u = x + 1$ et $v = 3x - 2$ :
$$u - v = (x + 1) - (3x - 2) = x + 1 - 3x + 2 = -2x + 3,$$
$$u + v = (x + 1) + (3x - 2) = 4x - 1.$$
Ainsi
$$B(x) = (3 - 2x)(4x - 1).$$
Contrôle pour $x = 0$ : $B(0) = 1^2 - (-2)^2 = 1 - 4 = -3$ et $3 \times (-1) = -3$. Pour $x = 2$ : $B(2) = 3^2 - 4^2 = 9 - 16 = -7$ et $(-1) \times 7 = -7$.`,
          skills: ["Factorisation", "Différence de deux carrés", "Identités remarquables"],
        },
        {
          id: "3",
          label: "3.",
          prompt: r`Pour tout réel $x \neq -2$, simplifier l'expression $C(x) = \dfrac{2x^2 + 3x - 2}{x + 2}$ et donner l'expression obtenue en fonction de $x$.`,
          answer: { type: "expression", expected: "2*x-1", variable: "x" },
          points: 1.5,
          solution: r`Cherchons un polynôme du premier degré dont le produit par $x + 2$ redonne le numérateur. On remarque que $2x - 1$ convient :
$$(x + 2)(2x - 1) = 2x^2 - x + 4x - 2 = 2x^2 + 3x - 2.$$
Ainsi, pour tout réel $x \neq -2$, le dénominateur est non nul et
$$C(x) = \dfrac{(x + 2)(2x - 1)}{x + 2} = 2x - 1.$$
La condition $x \neq -2$ est indispensable : pour $x = -2$, le numérateur vaut $2 \times 4 - 6 - 2 = 0$ et le quotient n'est pas défini. On vérifie pour $x = 1$ : $C(1) = \dfrac{2 + 3 - 2}{3} = 1$ et $2 \times 1 - 1 = 1$.`,
          skills: ["Fractions algébriques", "Factorisation", "Simplification"],
        },
        {
          id: "4",
          label: "4.",
          prompt: r`Une seule des quatre factorisations suivantes de $9x^2 - 16$ est correcte. Laquelle ?`,
          options: [
            r`$(3x - 4)^2$`,
            r`$(3x - 4)(3x + 4)$`,
            r`$(9x - 4)(x + 4)$`,
            r`$(3x - 2)(3x + 8)$`,
          ],
          answer: { type: "qcm", correct: [1] },
          points: 1.5,
          solution: r`On reconnaît une différence de deux carrés : $9x^2 = (3x)^2$ et $16 = 4^2$. Donc, pour tout réel $x$,
$$9x^2 - 16 = (3x)^2 - 4^2 = (3x - 4)(3x + 4).$$
La bonne réponse est la deuxième proposition.

Vérifions les autres propositions :
- $(3x - 4)^2 = 9x^2 - 24x + 16$, qui n'est pas $9x^2 - 16$ ;
- $(9x - 4)(x + 4) = 9x^2 + 36x - 4x - 16 = 9x^2 + 32x - 16$ ;
- $(3x - 2)(3x + 8) = 9x^2 + 24x - 6x - 16 = 9x^2 + 18x - 16$.

Seule la factorisation $(3x - 4)(3x + 4)$ convient.`,
          skills: ["Factorisation", "Différence de deux carrés", "Contrôle du développement"],
        },
      ],
    },
    {
      id: "ex2",
      title: "Exercice 2 — Équations : premier degré, carré et quotient",
      statement: r`Dans cet exercice, on résout des équations dans $\mathbb{R}$. On rappelle qu'un produit de facteurs est nul si et seulement si l'un au moins des facteurs est nul, et qu'un quotient n'est défini que si son dénominateur est non nul. Une équation quotient se résout donc en déterminant d'abord les valeurs interdites, avant toute simplification.`,
      questions: [
        {
          id: "5",
          label: "5.",
          prompt: r`Résoudre dans $\mathbb{R}$ l'équation $3(2x - 1) - 5(x + 2) = 4 - (x - 3)$, puis donner sa solution.`,
          answer: { type: "numeric", value: 10, tolerance: 0 },
          points: 2,
          solution: r`Développons chaque membre :
$$3(2x - 1) - 5(x + 2) = 6x - 3 - 5x - 10 = x - 13,$$
$$4 - (x - 3) = 4 - x + 3 = 7 - x.$$
L'équation devient $x - 13 = 7 - x$. En ajoutant $x$ puis $13$ aux deux membres :
$$2x = 20, \qquad \text{donc} \qquad x = 10.$$
Vérification : pour $x = 10$, le membre de gauche vaut $3 \times 19 - 5 \times 12 = 57 - 60 = -3$ et le membre de droite vaut $4 - 7 = -3$. La solution est bien $x = 10$.`,
          skills: ["Équation du premier degré", "Développement", "Vérification"],
        },
        {
          id: "6",
          label: "6.",
          prompt: r`Résoudre dans $\mathbb{R}$ l'équation $(2x - 1)^2 = 49$, puis donner la somme des solutions.`,
          answer: { type: "numeric", value: 1, tolerance: 0 },
          points: 1.75,
          solution: r`Un réel $u$ vérifie $u^2 = 49$ si et seulement si $u = 7$ ou $u = -7$. En posant $u = 2x - 1$, on obtient donc deux équations :
$$2x - 1 = 7 \qquad \text{ou} \qquad 2x - 1 = -7.$$
La première donne $2x = 8$, soit $x = 4$. La seconde donne $2x = -6$, soit $x = -3$.
L'ensemble des solutions est $S = \{-3\,;\,4\}$, et la somme des solutions vaut
$$(-3) + 4 = 1.$$
Vérification : pour $x = 4$, $(2 \times 4 - 1)^2 = 7^2 = 49$ ; pour $x = -3$, $(2 \times (-3) - 1)^2 = (-7)^2 = 49$.`,
          skills: ["Équation carrée", "x² = a", "Somme de solutions"],
        },
        {
          id: "7",
          label: "7.",
          prompt: r`Résoudre dans $\mathbb{R}$ l'équation $\dfrac{2x^2 + x - 3}{x - 3} = 0$, puis donner la somme des solutions.`,
          answer: { type: "numeric", value: -0.5, tolerance: 0 },
          points: 2.25,
          solution: r`Le quotient n'est défini que si $x - 3 \neq 0$, c'est-à-dire $x \neq 3$. Sous cette condition, le quotient est nul si et seulement si son numérateur est nul :
$$2x^2 + x - 3 = 0.$$
On vérifie que $x = 1$ est une racine évidente : $2 + 1 - 3 = 0$. On factorise alors :
$$2x^2 + x - 3 = (x - 1)(2x + 3).$$
En effet, $(x - 1)(2x + 3) = 2x^2 + 3x - 2x - 3 = 2x^2 + x - 3$. L'équation produit nul donne
$$x - 1 = 0 \qquad \text{ou} \qquad 2x + 3 = 0,$$
soit $x = 1$ ou $x = -\dfrac{3}{2}$. Ces deux valeurs sont différentes de $3$, donc elles conviennent.
L'ensemble des solutions est $S = \left\{-\dfrac{3}{2}\,;\,1\right\}$, de somme
$$-\dfrac{3}{2} + 1 = -\dfrac{1}{2}.$$
La somme des solutions est donc $-\dfrac{1}{2}$.`,
          skills: ["Équation quotient", "Valeur interdite", "Factorisation", "Équation produit nul"],
        },
      ],
    },
    {
      id: "ex3",
      title: "Exercice 3 — Inéquations, tableau de signes et problème",
      statement: r`Dans cet exercice, on résout des inéquations dans $\mathbb{R}$ ; les ensembles de solutions seront donnés sous forme d'intervalles. On rappelle que pour étudier le signe d'un produit ou d'un quotient de binômes affines, on détermine le signe de chaque facteur puis on applique la règle des signes dans un tableau de signes. Dans la dernière question, on modélise une situation concrète par une double inéquation avant de la résoudre.`,
      questions: [
        {
          id: "8",
          label: "8.",
          prompt: r`Résoudre dans $\mathbb{R}$ l'inéquation $(2x - 1)(3 - x) \geqslant 0$. L'ensemble des solutions est :`,
          options: [
            r`$\left]-\infty\,;\,\dfrac{1}{2}\right] \cup \left[3\,;\,+\infty\right[$`,
            r`$\left[\dfrac{1}{2}\,;\,3\right[$`,
            r`$\left[\dfrac{1}{2}\,;\,3\right]$`,
            r`$\left]\dfrac{1}{2}\,;\,3\right]$`,
          ],
          answer: { type: "qcm", correct: [2] },
          points: 1.75,
          solution: r`Étudions le signe de chaque facteur. Le binôme $2x - 1$ s'annule pour $x = \dfrac{1}{2}$, est négatif pour $x < \dfrac{1}{2}$ et positif pour $x > \dfrac{1}{2}$. Le binôme $3 - x$ s'annule pour $x = 3$, est positif pour $x < 3$ et négatif pour $x > 3$.

Le produit de deux nombres de même signe est positif, et il est nul lorsque l'un des facteurs est nul. Ainsi :
- pour $x < \dfrac{1}{2}$ : $(-) \times (+) = -$, le produit est négatif ;
- pour $\dfrac{1}{2} \leqslant x \leqslant 3$ : $(+) \times (+) = +$, le produit est positif ou nul ;
- pour $x > 3$ : $(+) \times (-) = -$, le produit est négatif.

L'ensemble des solutions est donc $\left[\dfrac{1}{2}\,;\,3\right]$, bornes incluses car le produit s'annule en $\dfrac{1}{2}$ et en $3$. C'est la troisième proposition.

Vérification : pour $x = 0$, le produit vaut $(-1)(3) = -3 < 0$ ; pour $x = 1$, il vaut $(1)(2) = 2 \geqslant 0$ ; pour $x = 4$, il vaut $(7)(-1) = -7 < 0$.`,
          skills: ["Inéquation produit", "Tableau de signes", "Intervalles"],
        },
        {
          id: "9",
          label: "9.",
          prompt: r`Résoudre dans $\mathbb{R}$ l'inéquation $\dfrac{x - 1}{x + 2} \leqslant 0$, puis déterminer le nombre d'entiers relatifs solutions de cette inéquation.`,
          answer: { type: "numeric", value: 3, tolerance: 0 },
          points: 2.25,
          solution: r`La valeur $x = -2$ est interdite, car elle annule le dénominateur. Dressons le tableau de signes du quotient pour $x \neq -2$ :
- le numérateur $x - 1$ s'annule en $1$, est négatif pour $x < 1$ et positif pour $x > 1$ ;
- le dénominateur $x + 2$ s'annule en $-2$, est négatif pour $x < -2$ et positif pour $x > -2$.

Le quotient est du signe du numérateur divisé par celui du dénominateur :
- pour $x < -2$ : $(-) / (-) = +$, donc le quotient est strictement positif ;
- pour $-2 < x \leqslant 1$ : $(-) / (+) = -$, donc le quotient est négatif ou nul (nul en $x = 1$) ;
- pour $x > 1$ : $(+) / (+) = +$, donc le quotient est strictement positif.

L'ensemble des solutions est donc $S = \left]-2\,;\,1\right]$. Les entiers relatifs appartenant à cet intervalle sont $-1$, $0$ et $1$, soit $3$ entiers solutions.`,
          skills: ["Inéquation quotient", "Tableau de signes", "Valeur interdite", "Dénombrement"],
        },
        {
          id: "10",
          label: "10.",
          prompt: r`Un terrain rectangulaire a une longueur égale au double de sa largeur augmentée de $3$ mètres. On note $x$ la largeur du terrain, en mètres, avec $x > 0$. Le périmètre du terrain doit être compris entre $50$ mètres et $64$ mètres, bornes incluses. Déterminer la plus grande valeur entière possible de la largeur $x$.`,
          answer: { type: "numeric", value: 9, tolerance: 0 },
          points: 3,
          solution: r`La largeur du terrain est $x$ et sa longueur est $2x + 3$ (en mètres). Son périmètre vaut donc
$$P(x) = 2\left(x + (2x + 3)\right) = 2(3x + 3) = 6x + 6.$$
La condition « le périmètre est compris entre $50$ et $64$ mètres, bornes incluses » s'écrit
$$50 \leqslant 6x + 6 \leqslant 64.$$
Retranchons $6$ à chaque membre :
$$44 \leqslant 6x \leqslant 58.$$
Divisons par $6 > 0$, sans changer le sens des inégalités :
$$\dfrac{22}{3} \leqslant x \leqslant \dfrac{29}{3}.$$
Or $\dfrac{22}{3} = 7 + \dfrac{1}{3} \approx 7{,}33$ et $\dfrac{29}{3} = 9 + \dfrac{2}{3} \approx 9{,}67$. Les valeurs entières de $x$ comprises entre ces deux bornes sont donc $8$ et $9$.

La plus grande valeur entière possible de la largeur est donc $9$ mètres.

Vérification : pour $x = 9$, la longueur vaut $2 \times 9 + 3 = 21$ m et le périmètre vaut $2(9 + 21) = 60$ m, bien compris entre $50$ et $64$ m. Pour $x = 10$, la longueur vaut $23$ m et le périmètre vaut $66$ m $> 64$ m, donc $x = 10$ ne convient pas.`,
          skills: ["Mise en inéquation", "Inéquation du premier degré", "Problème de géométrie", "Nombres entiers"],
        },
      ],
    },
  ],
};

export default exam;
