import type { Exam } from "../../../types";

const r = String.raw;

/**
 * Devoir type LLG / Henry-IV — Calcul littéral et équations n°3.
 * Quatre exercices : automatismes de calcul littéral (5 pts), équations produit,
 * quotient et paramètre (6,5 pts), inéquations et tableaux de signes (4,5 pts),
 * problème d'agrandissement d'un rectangle (4 pts). Treize questions.
 */
const exam: Exam = {
  id: "llg-2nde-calcul-3",
  levelId: "seconde",
  chapterId: "2nde-calcul",
  title: "Devoir type LLG / Henry-IV — Calcul littéral et équations (2de) n°3",
  kind: "grand",
  durationMin: 120,
  description:
    "Quatre exercices et treize questions notées séparément, type grands lycées (LLG, Henry-IV) : automatismes de calcul littéral, équations produit, quotient et paramètre, inéquations avec tableaux de signes, problème d'agrandissement d'un rectangle. Sujet original, non officiel.",
  questions: [],
  calculator: "none",
  tags: [
    "Type LLG / Henry-IV",
    "Sujet original",
    "Calcul littéral",
    "Équations",
    "Inéquations",
    "Tableau de signes",
    "Paramètre",
  ],
  paper: [
    {
      id: "ex1",
      title: "Exercice 1 — Automatismes de calcul littéral",
      statement: r`Cet exercice vérifie la maîtrise des identités remarquables et du développement. On rappelle que pour tous réels $a$ et $b$ :
$$(a + b)^2 = a^2 + 2ab + b^2, \qquad (a - b)^2 = a^2 - 2ab + b^2, \qquad (a - b)(a + b) = a^2 - b^2.$$
Chaque réponse doit être justifiée ; pour réfuter une égalité, on peut donner un contre-exemple.`,
      questions: [
        {
          id: "1",
          label: "1.",
          prompt: r`Pour chacune des cinq égalités suivantes, dire si elle est vraie pour tous les réels $a$ et $b$, ou pour tout réel $x$, puis cocher les égalités vraies.`,
          options: [
            r`Pour tous réels $a$ et $b$, $(a + b)^2 = a^2 + b^2$.`,
            r`Pour tous réels $a$ et $b$, $(a - b)(a + b) = a^2 - b^2$.`,
            r`Pour tout réel $x$, $x^2 - 1 = (x - 1)(x + 1)$.`,
            r`Pour tout réel $x$, $(2x + 1)^2 = 4x^2 + 4x + 1$.`,
            r`Pour tout réel $x$, $x^2 + 4 = (x + 2)^2$.`,
          ],
          answer: { type: "multi", correct: [1, 2, 3] },
          points: 1.5,
          solution: r`Examinons chaque égalité.

- Égalité 1 (fausse) : en développant, $(a + b)^2 = a^2 + 2ab + b^2$. Il manque le terme $2ab$. Contre-exemple : pour $a = b = 1$, $(1 + 1)^2 = 4$ alors que $1^2 + 1^2 = 2$.

- Égalité 2 (vraie) : c'est l'identité $(a - b)(a + b) = a^2 - b^2$, valable pour tous réels $a$ et $b$.

- Égalité 3 (vraie) : en développant le membre de droite, $(x - 1)(x + 1) = x^2 - 1$.

- Égalité 4 (vraie) : avec $a = 2x$ et $b = 1$, $(2x + 1)^2 = (2x)^2 + 2 \times 2x \times 1 + 1^2 = 4x^2 + 4x + 1$.

- Égalité 5 (fausse) : $(x + 2)^2 = x^2 + 4x + 4$, qui n'est pas $x^2 + 4$ pour tout $x$. Contre-exemple : pour $x = 1$, $x^2 + 4 = 5$ alors que $(1 + 2)^2 = 9$.

Les égalités vraies sont les égalités 2, 3 et 4.`,
          skills: ["Identités remarquables", "Développement", "Contre-exemple"],
        },
        {
          id: "2",
          label: "2.",
          prompt: r`Développer et réduire l'expression $D(x) = (x + 3)(2x - 1) - (x - 2)^2$.`,
          answer: { type: "expression", expected: "x^2+9*x-7", variable: "x" },
          points: 1.5,
          solution: r`Développons chaque terme. Par double distributivité :
$$(x + 3)(2x - 1) = 2x^2 - x + 6x - 3 = 2x^2 + 5x - 3.$$
Avec l'identité $(a - b)^2 = a^2 - 2ab + b^2$ :
$$(x - 2)^2 = x^2 - 4x + 4.$$
On retranche cette seconde expression de la première :
$$D(x) = 2x^2 + 5x - 3 - x^2 + 4x - 4 = x^2 + 9x - 7.$$
Contrôle pour $x = 1$ : $D(1) = 4 \times 1 - (-1)^2 = 4 - 1 = 3$ et $1 + 9 - 7 = 3$. Pour $x = 0$ : $D(0) = 3 \times (-1) - (-2)^2 = -3 - 4 = -7$, ce qui correspond à $-7$.`,
          skills: ["Développement", "Identités remarquables", "Réduction"],
        },
        {
          id: "3",
          label: "3.",
          prompt: r`Pour tout réel $x$, l'expression $(2x - 3)^2 - 4$ est égale à :`,
          options: [
            r`$(2x - 5)(2x - 1)$`,
            r`$(2x - 7)(2x + 1)$`,
            r`$4x^2 - 5$`,
            r`$(2x - 3)(2x - 4)$`,
          ],
          answer: { type: "qcm", correct: [0] },
          points: 2,
          solution: r`On reconnaît dans $(2x - 3)^2 - 4$ une différence de deux carrés : $4 = 2^2$. Avec $u = 2x - 3$ et $v = 2$,
$$u^2 - v^2 = (u - v)(u + v),$$
donc
$$(2x - 3)^2 - 4 = \bigl((2x - 3) - 2\bigr)\bigl((2x - 3) + 2\bigr) = (2x - 5)(2x - 1).$$
La bonne réponse est la première proposition.

Vérifions en développant : $(2x - 5)(2x - 1) = 4x^2 - 2x - 10x + 5 = 4x^2 - 12x + 5$. D'autre part, $(2x - 3)^2 - 4 = 4x^2 - 12x + 9 - 4 = 4x^2 - 12x + 5$. Les deux expressions coïncident bien.
Les autres propositions donnent respectivement $4x^2 - 12x - 7$, $4x^2 - 5$ et $4x^2 - 14x + 12$, qui ne conviennent pas.`,
          skills: ["Différence de deux carrés", "Factorisation", "Contrôle du développement"],
        },
      ],
    },
    {
      id: "ex2",
      title: "Exercice 2 — Équations produit, quotient et paramètre",
      statement: r`Dans cet exercice, on résout des équations dans $\mathbb{R}$. On rappelle qu'un produit de facteurs est nul si et seulement si l'un des facteurs est nul, qu'un quotient n'est défini que si son dénominateur est non nul, et que l'on peut multiplier les deux membres d'une équation par une expression non nulle sans en changer les solutions. Pour l'équation comportant un paramètre $m$, on distinguera les cas selon la valeur de $m$.`,
      questions: [
        {
          id: "4",
          label: "4.",
          prompt: r`Résoudre dans $\mathbb{R}$ l'équation $x^3 - 6x^2 + 8x = 0$, puis donner la somme des solutions.`,
          answer: { type: "numeric", value: 6, tolerance: 0 },
          points: 1.5,
          solution: r`Mettons $x$ en facteur :
$$x^3 - 6x^2 + 8x = x\left(x^2 - 6x + 8\right).$$
L'équation équivaut donc à $x = 0$ ou $x^2 - 6x + 8 = 0$. On vérifie que $x = 2$ est une racine évidente : $4 - 12 + 8 = 0$. On factorise alors
$$x^2 - 6x + 8 = (x - 2)(x - 4).$$
En effet, $(x - 2)(x - 4) = x^2 - 4x - 2x + 8 = x^2 - 6x + 8$. L'équation produit nul donne donc
$$x = 0 \qquad \text{ou} \qquad x = 2 \qquad \text{ou} \qquad x = 4.$$
L'ensemble des solutions est $S = \{0\,;\,2\,;\,4\}$, et la somme des solutions vaut
$$0 + 2 + 4 = 6.$$
Vérification : pour $x = 2$, $8 - 24 + 16 = 0$ ; pour $x = 4$, $64 - 96 + 32 = 0$.`,
          skills: ["Équation produit nul", "Factorisation", "Racine évidente"],
        },
        {
          id: "5",
          label: "5.",
          prompt: r`Déterminer le nombre de solutions dans $\mathbb{R}$ de l'équation $\dfrac{2x - 1}{x + 3} = 2$.`,
          answer: { type: "numeric", value: 0, tolerance: 0 },
          points: 1.5,
          solution: r`L'expression n'est définie que si $x + 3 \neq 0$, c'est-à-dire $x \neq -3$. Sous cette condition, on peut multiplier les deux membres par $x + 3$ :
$$\dfrac{2x - 1}{x + 3} = 2 \iff 2x - 1 = 2(x + 3) \iff 2x - 1 = 2x + 6.$$
En retranchant $2x$ aux deux membres, on obtient $-1 = 6$, qui est une égalité fausse. Aucun réel $x \neq -3$ ne vérifie donc l'équation.

L'ensemble des solutions est vide : l'équation admet $0$ solution.`,
          skills: ["Équation quotient", "Valeur interdite", "Équation impossible"],
        },
        {
          id: "6",
          label: "6.",
          prompt: r`Soit $m$ un réel. On considère l'équation $(m - 2)x = m + 3$. Pour quelle valeur de $m$ cette équation n'admet-elle aucune solution dans $\mathbb{R}$ ?`,
          answer: { type: "numeric", value: 2, tolerance: 0 },
          points: 1.5,
          solution: r`Étudions selon le coefficient de $x$, c'est-à-dire selon la valeur de $m - 2$.

- Si $m \neq 2$, alors $m - 2 \neq 0$ et on peut diviser par $m - 2$ : l'équation admet l'unique solution
$$x = \dfrac{m + 3}{m - 2}.$$

- Si $m = 2$, l'équation devient $0 \times x = 2 + 3$, c'est-à-dire $0 = 5$. Cette égalité est fausse pour tout réel $x$, donc l'équation n'admet aucune solution.

La valeur cherchée est donc $m = 2$.`,
          skills: ["Équation paramétrique", "Discussion selon un paramètre", "Équation impossible"],
        },
        {
          id: "7",
          label: "7.",
          prompt: r`Résoudre dans $\mathbb{R}$ l'inéquation $(x - 2)(x + 3) > 0$. L'ensemble des solutions est :`,
          options: [
            r`$\left]-\infty\,;\,-3\right[ \cup \left]2\,;\,+\infty\right[$`,
            r`$\left[-3\,;\,2\right]$`,
            r`$\left]-3\,;\,2\right[$`,
            r`$\left]-\infty\,;\,-3\right] \cup \left[2\,;\,+\infty\right[$`,
          ],
          answer: { type: "qcm", correct: [0] },
          points: 2,
          solution: r`Étudions le signe du produit $(x - 2)(x + 3)$. Le facteur $x - 2$ s'annule en $2$, est négatif pour $x < 2$ et positif pour $x > 2$. Le facteur $x + 3$ s'annule en $-3$, est négatif pour $x < -3$ et positif pour $x > -3$.

Dans un tableau de signes :
- pour $x < -3$ : $(-) \times (-) = +$, le produit est strictement positif ;
- pour $-3 < x < 2$ : $(-) \times (+) = -$, le produit est strictement négatif ;
- pour $x > 2$ : $(+) \times (+) = +$, le produit est strictement positif.

L'inégalité étant stricte, les valeurs $-3$ et $2$, qui annulent le produit, ne conviennent pas. L'ensemble des solutions est donc
$$\left]-\infty\,;\,-3\right[ \cup \left]2\,;\,+\infty\right[,$$
ce qui est la première proposition. Vérification : pour $x = 0$, le produit vaut $(-2)(3) = -6 < 0$ ; pour $x = 3$, il vaut $(1)(6) = 6 > 0$.`,
          skills: ["Inéquation produit", "Tableau de signes", "Intervalles"],
        },
      ],
    },
    {
      id: "ex3",
      title: "Exercice 3 — Inéquations et tableaux de signes",
      statement: r`Dans cet exercice, on résout trois inéquations dans $\mathbb{R}$ à l'aide de tableaux de signes. On rappelle que le signe d'un produit ou d'un quotient de facteurs s'obtient en appliquant la règle des signes, et qu'une valeur interdite, qui annule un dénominateur, ne peut jamais appartenir à l'ensemble des solutions.`,
      questions: [
        {
          id: "8",
          label: "8.",
          prompt: r`Résoudre dans $\mathbb{R}$ l'inéquation $\dfrac{x + 1}{x - 2} \leqslant 0$. L'ensemble des solutions est :`,
          options: [
            r`$\left]-1\,;\,2\right[$`,
            r`$\left[-1\,;\,2\right[$`,
            r`$\left[-1\,;\,2\right]$`,
            r`$\left]-\infty\,;\,-1\right] \cup \left]2\,;\,+\infty\right[$`,
          ],
          answer: { type: "qcm", correct: [1] },
          points: 1.5,
          solution: r`Le quotient n'est défini que si $x - 2 \neq 0$, c'est-à-dire $x \neq 2$. Étudions le signe du numérateur $x + 1$ et du dénominateur $x - 2$ :
- pour $x < -1$ : le numérateur est négatif et le dénominateur aussi, donc le quotient est positif ;
- pour $-1 < x < 2$ : le numérateur est positif et le dénominateur négatif, donc le quotient est négatif ;
- pour $x > 2$ : les deux sont positifs, donc le quotient est positif.

Le quotient s'annule en $x = -1$, qui est autorisé et convient pour l'inégalité large. En revanche, $x = 2$ est interdit. L'ensemble des solutions est donc
$$\left[-1\,;\,2\right[,$$
ce qui correspond à la deuxième proposition.

Vérification : pour $x = 0$, $\dfrac{1}{-2} = -\dfrac{1}{2} \leqslant 0$ ; pour $x = -1$, le quotient vaut $0$ ; pour $x = 2$, il n'est pas défini ; pour $x = 3$, il vaut $4 > 0$.`,
          skills: ["Inéquation quotient", "Tableau de signes", "Valeur interdite"],
        },
        {
          id: "9",
          label: "9.",
          prompt: r`Résoudre dans $\mathbb{R}$ l'inéquation $(x + 2)(5 - x)(x - 1)^2 \geqslant 0$, puis déterminer le nombre d'entiers relatifs solutions.`,
          answer: { type: "numeric", value: 8, tolerance: 0 },
          points: 1.5,
          solution: r`Pour tout réel $x$, le carré $(x - 1)^2$ est positif ou nul. Il ne change donc pas le signe du produit et ne s'annule qu'en $x = 1$. Étudions le signe de $(x + 2)(5 - x)$ :
- $x + 2$ s'annule en $-2$, est négatif pour $x < -2$ et positif pour $x > -2$ ;
- $5 - x$ s'annule en $5$, est positif pour $x < 5$ et négatif pour $x > 5$.

Le produit $(x + 2)(5 - x)$ est donc négatif pour $x < -2$, positif pour $-2 < x < 5$, négatif pour $x > 5$, et nul en $-2$ et en $5$. En tenant compte du facteur $(x - 1)^2 \geqslant 0$, le produit complet est positif ou nul exactement pour
$$-2 \leqslant x \leqslant 5.$$
(Les bornes conviennent car le produit s'annule en $-2$ et en $5$.) L'ensemble des solutions est donc $\left[-2\,;\,5\right]$.

Les entiers relatifs de cet intervalle sont $-2$, $-1$, $0$, $1$, $2$, $3$, $4$ et $5$, soit $5 - (-2) + 1 = 8$ entiers solutions.`,
          skills: ["Inéquation produit", "Tableau de signes", "Signe d'un carré", "Dénombrement"],
        },
        {
          id: "10",
          label: "10.",
          prompt: r`Résoudre dans $\mathbb{R}$ l'inéquation $\dfrac{x + 4}{x - 1} \geqslant 2$, puis déterminer le nombre d'entiers relatifs solutions de cette inéquation.`,
          answer: { type: "numeric", value: 5, tolerance: 0 },
          points: 1.5,
          solution: r`La valeur $x = 1$ est interdite. Ne multiplions pas par $x - 1$, dont le signe dépend de $x$ : ramenons tout dans le membre de gauche :
$$\dfrac{x + 4}{x - 1} - 2 \geqslant 0 \iff \dfrac{x + 4 - 2(x - 1)}{x - 1} \geqslant 0 \iff \dfrac{x + 4 - 2x + 2}{x - 1} \geqslant 0 \iff \dfrac{6 - x}{x - 1} \geqslant 0.$$
Étudions le signe du quotient $\dfrac{6 - x}{x - 1}$ :
- pour $x < 1$ : $6 - x > 0$ et $x - 1 < 0$, donc le quotient est négatif ;
- pour $1 < x < 6$ : les deux facteurs sont positifs, donc le quotient est positif ;
- pour $x \geqslant 6$ : $6 - x \leqslant 0$ et $x - 1 > 0$, donc le quotient est négatif ou nul, nul en $x = 6$.

L'ensemble des solutions est donc $S = \left]1\,;\,6\right]$. Les entiers relatifs solutions sont $2$, $3$, $4$, $5$ et $6$, soit $5$ entiers.

Contrôle : pour $x = 2$, $\dfrac{6}{1} = 6 \geqslant 2$ ; pour $x = 6$, $\dfrac{10}{5} = 2$ ; pour $x = 7$, $\dfrac{11}{6} < 2$ ; pour $x = 1$, l'expression n'est pas définie.`,
          skills: ["Inéquation quotient", "Transformation d'une inéquation", "Tableau de signes", "Dénombrement"],
        },
      ],
    },
    {
      id: "ex4",
      title: "Exercice 4 — Problème : agrandissement d'un rectangle",
      statement: r`Un rectangle mesure $12$ cm de longueur et $8$ cm de largeur. On augmente la longueur et la largeur d'une même longueur $x$, exprimée en centimètres, avec $x > 0$. Le nouveau rectangle a donc pour dimensions $12 + x$ et $8 + x$ centimètres. On note $A(x)$ l'aire du nouveau rectangle, en cm$^2$.`,
      questions: [
        {
          id: "11",
          label: "11.",
          prompt: r`Exprimer l'aire $A(x)$ du nouveau rectangle en fonction de $x$, sous forme développée et réduite.`,
          answer: { type: "expression", expected: "x^2+20*x+96", variable: "x" },
          points: 1.25,
          solution: r`Le nouveau rectangle a pour dimensions $12 + x$ et $8 + x$ centimètres. Son aire est donc
$$A(x) = (12 + x)(8 + x).$$
Développons par double distributivité :
$$A(x) = 12 \times 8 + 12 \times x + x \times 8 + x \times x = 96 + 12x + 8x + x^2 = x^2 + 20x + 96.$$
Contrôle pour $x = 2$ : les dimensions sont $14$ et $10$, l'aire vaut $140$ cm$^2$, et $2^2 + 20 \times 2 + 96 = 4 + 40 + 96 = 140$.`,
          skills: ["Développement", "Double distributivité", "Aire d'un rectangle"],
        },
        {
          id: "12",
          label: "12.",
          prompt: r`Déterminer la valeur de $x$ pour laquelle l'aire du nouveau rectangle est égale à $192$ cm$^2$.`,
          answer: { type: "numeric", value: 4, tolerance: 0 },
          points: 1.25,
          solution: r`La condition $A(x) = 192$ s'écrit
$$x^2 + 20x + 96 = 192 \iff x^2 + 20x - 96 = 0.$$
Cherchons une racine évidente : pour $x = 4$, $4^2 + 20 \times 4 - 96 = 16 + 80 - 96 = 0$. On factorise donc
$$x^2 + 20x - 96 = (x - 4)(x + 24).$$
En effet, $(x - 4)(x + 24) = x^2 + 24x - 4x - 96 = x^2 + 20x - 96$. L'équation équivaut donc à $x = 4$ ou $x = -24$. Comme $x > 0$, la seule solution est $x = 4$.

Vérification : pour $x = 4$, les dimensions sont $16$ et $12$, et l'aire vaut $16 \times 12 = 192$ cm$^2$.`,
          skills: ["Mise en équation", "Équation produit nul", "Racine évidente", "Contrainte de signe"],
        },
        {
          id: "13",
          label: "13.",
          prompt: r`Déterminer la valeur minimale de $x$ pour que l'aire du nouveau rectangle soit au moins égale à $221$ cm$^2$.`,
          answer: { type: "numeric", value: 5, tolerance: 0 },
          points: 1.5,
          solution: r`La condition $A(x) \geqslant 221$ s'écrit
$$x^2 + 20x + 96 \geqslant 221 \iff x^2 + 20x - 125 \geqslant 0.$$
On vérifie que $x = 5$ est une racine du trinôme : $25 + 100 - 125 = 0$. On factorise :
$$x^2 + 20x - 125 = (x - 5)(x + 25).$$
En effet, $(x - 5)(x + 25) = x^2 + 25x - 5x - 125 = x^2 + 20x - 125$. L'inéquation devient
$$(x - 5)(x + 25) \geqslant 0.$$
Or $x > 0$, donc $x + 25 > 25 > 0$. Le produit est donc positif ou nul si et seulement si $x - 5 \geqslant 0$, c'est-à-dire $x \geqslant 5$.

La plus petite valeur possible de $x$ est donc $5$.

Vérification : pour $x = 5$, les dimensions sont $17$ et $13$, l'aire vaut $17 \times 13 = 221$ cm$^2$ ; pour $x = 4$, l'aire vaut $16 \times 12 = 192 < 221$ cm$^2$.`,
          skills: ["Mise en inéquation", "Inéquation produit", "Factorisation", "Contrainte de signe"],
        },
      ],
    },
  ],
};

export default exam;
