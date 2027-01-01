import type { Exam } from "../../../types";

const r = String.raw;

/**
 * Devoir type LLG / Henry-IV — Fonctions n°4.
 * Trois exercices : réinvestissement des pourcentages et comparaison de deux
 * projets de prix (6,5 pts) ; étude d'une fonction homographique (6,5 pts) ;
 * problème de synthèse sur une somme de distances (7 pts). Treize questions.
 */
const exam: Exam = {
  id: "llg-2nde-fonctions-4",
  levelId: "seconde",
  chapterId: "2nde-fonctions",
  title: "Devoir type LLG / Henry-IV — Fonctions (2de) n°4",
  kind: "grand",
  durationMin: 135,
  description:
    "Trois exercices et treize questions notées séparément, type grands lycées (LLG, Henry-IV) : réinvestissement des pourcentages avec comparaison de deux projets de prix, étude d'une fonction homographique, problème de synthèse sur une somme de distances. Sujet original, non officiel.",
  questions: [],
  calculator: "allowed",
  tags: [
    "Type LLG / Henry-IV",
    "Sujet original",
    "Pourcentages",
    "Fonctions affines",
    "Fonction homographique",
    "Valeur absolue",
    "Problème de synthèse",
  ],
  paper: [
    {
      id: "ex1",
      title: "Exercice 1 — Deux projets de prix : pourcentages et fonctions affines",
      statement: r`Dans cet exercice, on réinvestit les pourcentages et les coefficients multiplicateurs étudiés au chapitre précédent.

Un artisan souhaite fixer le prix de vente d'un article dont le coût de fabrication est $x$ euros, avec $x > 0$. Il hésite entre deux projets :

- **Projet A** : augmenter le coût de fabrication de $30\,\%$, puis accorder une remise de $10\,\%$ sur le prix ainsi obtenu ;
- **Projet B** : ajouter un forfait de $34$ € au coût de fabrication.

On note $f(x)$ le prix de vente obtenu avec le projet A et $g(x)$ le prix de vente obtenu avec le projet B, pour un coût de fabrication $x > 0$.`,
      questions: [
        {
          id: "1",
          label: "1.",
          prompt: r`Exprimer, en fonction de $x$, le prix de vente $f(x)$ obtenu avec le projet A.`,
          answer: { type: "expression", expected: "1.17*x", variable: "x" },
          points: 1.5,
          solution: r`Une hausse de $30\,\%$ correspond au coefficient multiplicateur
$$1 + \frac{30}{100} = 1{,}3.$$
Après cette hausse, le prix est donc $1{,}3x$. La remise de $10\,\%$ s'applique au prix déjà augmenté et correspond au coefficient multiplicateur
$$1 - \frac{10}{100} = 0{,}9.$$
Le prix de vente du projet A vaut donc :
$$f(x) = 1{,}3x \times 0{,}9 = (1{,}3 \times 0{,}9)x = 1{,}17x.$$
Le coefficient multiplicateur global est $1{,}17$, ce qui correspond à une hausse globale de $17\,\%$ (et non de $30 - 10 = 20\,\%$ : les taux d'évolution ne s'additionnent pas).`,
          skills: ["Pourcentages", "Coefficient multiplicateur", "Expression littérale"],
        },
        {
          id: "2",
          label: "2.",
          prompt: r`Le prix de vente obtenu avec le projet A est de $234$ €. Calculer le coût de fabrication $x$ correspondant.`,
          answer: { type: "numeric", value: 200, tolerance: 0 },
          points: 1.5,
          solution: r`Le prix de vente du projet A est $f(x) = 1{,}17x$. La condition $f(x) = 234$ s'écrit :
$$1{,}17x = 234.$$
En divisant chaque membre par $1{,}17$, on obtient :
$$x = \frac{234}{1{,}17} = \frac{23\,400}{117} = \frac{23\,400 \div 117}{117 \div 117} = 200.$$
Le coût de fabrication est donc de $200$ €.

Vérifions : $200 \times 1{,}3 = 260$ € après la hausse, puis $260 \times 0{,}9 = 234$ € après la remise. Le résultat est cohérent.`,
          skills: ["Équation", "Pourcentages", "Calcul numérique"],
        },
        {
          id: "3",
          label: "3.",
          prompt: r`Résoudre dans $]0\,;\,+\infty[$ l'équation $f(x) = g(x)$.`,
          answer: { type: "numeric", value: 200, tolerance: 0 },
          points: 1.5,
          solution: r`Commençons par écrire $g(x)$ : le projet B ajoute un forfait de $34$ € au coût de fabrication, donc
$$g(x) = x + 34.$$
L'équation $f(x) = g(x)$ s'écrit alors :
$$1{,}17x = x + 34.$$
En retranchant $x$ à chaque membre :
$$1{,}17x - x = 34, \qquad\text{soit}\qquad 0{,}17x = 34.$$
En divisant par $0{,}17$ :
$$x = \frac{34}{0{,}17} = \frac{3\,400}{17} = 200.$$
La solution est donc $x = 200$, qui appartient bien à $]0\,;\,+\infty[$.

Vérification : $f(200) = 1{,}17 \times 200 = 234$ et $g(200) = 200 + 34 = 234$. Pour un coût de fabrication de $200$ €, les deux projets conduisent au même prix de vente, $234$ €.`,
          skills: ["Équation", "Fonctions affines", "Comparaison"],
        },
        {
          id: "4",
          label: "4.",
          prompt: r`Pour quelles valeurs de $x$ le prix de vente du projet A est-il strictement inférieur à celui du projet B ?`,
          options: [
            r`$0 < x < 200$`,
            r`$x > 200$`,
            r`$0 < x < 34$`,
            r`$x = 200$`,
            r`$200 < x < 234$`,
          ],
          answer: { type: "qcm", correct: [0] },
          points: 2,
          solution: r`On cherche les réels $x > 0$ tels que $f(x) < g(x)$, c'est-à-dire :
$$1{,}17x < x + 34.$$
En retranchant $x$ à chaque membre :
$$0{,}17x < 34.$$
Comme $0{,}17 > 0$, en divisant par $0{,}17$ le sens de l'inégalité ne change pas :
$$x < \frac{34}{0{,}17} = 200.$$
En tenant compte de la condition initiale $x > 0$, l'ensemble des solutions est donc l'intervalle $]0\,;\,200[$.

Vérifions sur des valeurs : pour $x = 100$, $f(100) = 117$ et $g(100) = 134$, donc le projet A est bien moins cher ; pour $x = 300$, $f(300) = 351$ et $g(300) = 334$, donc le projet A est plus cher. La bonne réponse est donc la première proposition : $0 < x < 200$.`,
          skills: ["Inéquation", "Fonctions affines", "Interprétation"],
        },
      ],
    },
    {
      id: "ex2",
      title: "Exercice 2 — Étude d'une fonction homographique",
      statement: r`Soit $f$ la fonction définie sur $]-1\,;\,+\infty[$ par
$$f(x) = \frac{3x + 2}{x + 1}.$$
On note $\mathcal{C}_f$ sa courbe représentative dans un repère orthonormé du plan.

On rappelle que pour tous réels $a$ et $b$ tels que $-1 < a < b$, le taux de variation de $f$ entre $a$ et $b$ est
$$\tau_f(a\,;\,b) = \frac{f(b) - f(a)}{b - a}.$$`,
      questions: [
        {
          id: "5",
          label: "5.",
          prompt: r`Montrer que pour tout réel $x > -1$, $f(x) = 3 - \dfrac{1}{x + 1}$, puis calculer $f(3)$.`,
          answer: { type: "numeric", value: 2.75, tolerance: 0 },
          points: 1.5,
          solution: r`Réduisons l'expression $3 - \dfrac{1}{x + 1}$ au même dénominateur :
$$3 - \frac{1}{x + 1} = \frac{3(x + 1)}{x + 1} - \frac{1}{x + 1} = \frac{3x + 3 - 1}{x + 1} = \frac{3x + 2}{x + 1} = f(x).$$
L'égalité $f(x) = 3 - \dfrac{1}{x + 1}$ est donc vraie pour tout réel $x > -1$.

Calculons $f(3)$ à l'aide de cette écriture :
$$f(3) = 3 - \frac{1}{3 + 1} = 3 - \frac{1}{4} = \frac{12}{4} - \frac{1}{4} = \frac{11}{4} = 2{,}75.$$
On vérifie avec l'expression initiale : $f(3) = \dfrac{3 \times 3 + 2}{3 + 1} = \dfrac{11}{4} = 2{,}75$.`,
          skills: ["Transformation d'expression", "Calcul de valeurs", "Fonction homographique"],
        },
        {
          id: "6",
          label: "6.",
          prompt: r`Quel est le sens de variation de la fonction $f$ sur $]-1\,;\,+\infty[$ ?`,
          options: [
            r`$f$ est strictement croissante sur $]-1\,;\,+\infty[$`,
            r`$f$ est strictement décroissante sur $]-1\,;\,+\infty[$`,
            r`$f$ est croissante sur $]-1\,;\,0]$ puis décroissante sur $[0\,;\,+\infty[$`,
            r`$f$ est décroissante sur $]-1\,;\,0[$ puis croissante sur $]0\,;\,+\infty[$`,
          ],
          answer: { type: "qcm", correct: [0] },
          points: 1.5,
          solution: r`Soient $a$ et $b$ deux réels tels que $-1 < a < b$. On a alors $0 < a + 1 < b + 1$. En passant à l'inverse, l'ordre est renversé :
$$\frac{1}{a + 1} > \frac{1}{b + 1} > 0.$$
En multipliant par $-1$, l'ordre est de nouveau renversé :
$$-\frac{1}{a + 1} < -\frac{1}{b + 1}.$$
Enfin, en ajoutant $3$ :
$$3 - \frac{1}{a + 1} < 3 - \frac{1}{b + 1}, \qquad\text{c'est-à-dire}\qquad f(a) < f(b).$$
Ainsi, pour tous réels $a < b$ de $]-1\,;\,+\infty[$, on a $f(a) < f(b)$ : la fonction $f$ est strictement croissante sur $]-1\,;\,+\infty[$.

On peut le retrouver avec le taux de variation : pour $-1 < a < b$,
$$f(b) - f(a) = -\frac{1}{b + 1} + \frac{1}{a + 1} = \frac{(b + 1) - (a + 1)}{(a + 1)(b + 1)} = \frac{b - a}{(a + 1)(b + 1)},$$
donc $\tau_f(a\,;\,b) = \dfrac{1}{(a + 1)(b + 1)} > 0$. La bonne réponse est la première proposition.`,
          skills: ["Sens de variation", "Composition", "Fonction inverse", "Taux de variation"],
        },
        {
          id: "7",
          label: "7.",
          prompt: r`Résoudre dans $]-1\,;\,+\infty[$ l'équation $f(x) = 2$.`,
          answer: { type: "numeric", value: 0, tolerance: 0 },
          points: 1.5,
          solution: r`Utilisons l'écriture $f(x) = 3 - \dfrac{1}{x + 1}$. L'équation $f(x) = 2$ s'écrit :
$$3 - \frac{1}{x + 1} = 2 \iff 3 - 2 = \frac{1}{x + 1} \iff 1 = \frac{1}{x + 1}.$$
Comme $x + 1 > 0$, les inverses de deux nombres de même signe sont rangés en sens contraire, ou plus simplement :
$$\frac{1}{x + 1} = 1 \iff x + 1 = 1 \iff x = 0.$$
La solution est donc $x = 0$, qui appartient bien à $]-1\,;\,+\infty[$.

Vérification : $f(0) = \dfrac{3 \times 0 + 2}{0 + 1} = 2$. L'équation admet donc une unique solution, $x = 0$.`,
          skills: ["Équation", "Fonction homographique", "Fonction inverse"],
        },
        {
          id: "8",
          label: "8.",
          prompt: r`Parmi les six affirmations suivantes sur la fonction $f$, cocher celles qui sont vraies.`,
          options: [
            r`Pour tout réel $x > -1$, on a $f(x) < 3$.`,
            r`Pour tout réel $x > -1$, on a $f(x) \geqslant 3$.`,
            r`La fonction $f$ est strictement décroissante sur $]-1\,;\,+\infty[$.`,
            r`La courbe $\mathcal{C}_f$ est située entièrement sous la droite d'équation $y = 3$ sur $]-1\,;\,+\infty[$.`,
            r`L'équation $f(x) = 3$ admet une solution dans $]-1\,;\,+\infty[$.`,
            r`Si $x > 0$, alors $f(x) > 2$.`,
          ],
          answer: { type: "multi", correct: [0, 3, 5] },
          points: 2,
          solution: r`Raisonnons à partir de l'écriture $f(x) = 3 - \dfrac{1}{x + 1}$, valable pour $x > -1$.

- Affirmation 1 (vraie) : pour $x > -1$, on a $x + 1 > 0$, donc $\dfrac{1}{x + 1} > 0$. En retranchant ce nombre strictement positif à $3$, on obtient $f(x) = 3 - \dfrac{1}{x + 1} < 3$.

- Affirmation 2 (fausse) : d'après ce qui précède, $f(x) < 3$ pour tout $x > -1$ ; par exemple $f(0) = 2 < 3$. L'inégalité $f(x) \geqslant 3$ n'est jamais vérifiée.

- Affirmation 3 (fausse) : d'après la question 6, $f$ est strictement croissante sur $]-1\,;\,+\infty[$.

- Affirmation 4 (vraie) : un point de $\mathcal{C}_f$ a pour coordonnées $(x\,;\,f(x))$ avec $x > -1$. Or $f(x) < 3$ pour tout $x > -1$, donc tous les points de $\mathcal{C}_f$ sont situés strictement en dessous de la droite d'équation $y = 3$.

- Affirmation 5 (fausse) : $f(x) = 3$ équivaudrait à $\dfrac{1}{x + 1} = 0$, ce qui est impossible (un quotient de numérateur non nul n'est jamais nul). L'équation n'a aucune solution.

- Affirmation 6 (vraie) : si $x > 0$, alors $x + 1 > 1$, donc $0 < \dfrac{1}{x + 1} < 1$ (l'inverse est strictement décroissant sur $]0\,;\,+\infty[$). Ainsi $f(x) = 3 - \dfrac{1}{x + 1} > 3 - 1 = 2$.

Les affirmations vraies sont donc les affirmations 1, 4 et 6.`,
          skills: ["Fonction homographique", "Comparaison", "Inéquation", "Lecture graphique"],
        },
      ],
    },
    {
      id: "ex3",
      title: "Exercice 3 — Problème : la somme des distances à deux points",
      statement: r`Sur une droite graduée, on considère les points $A$ d'abscisse $-1$ et $B$ d'abscisse $3$. Pour tout réel $x$, on note $M$ le point d'abscisse $x$ et on pose
$$f(x) = MA + MB = |x + 1| + |x - 3|.$$
On note $\mathcal{C}_f$ la courbe représentative de $f$ dans un repère orthonormé du plan.

On rappelle que la distance entre deux points d'abscisses $u$ et $v$ sur une droite graduée est $|u - v|$.`,
      questions: [
        {
          id: "9",
          label: "9.",
          prompt: r`Calculer $f(-3)$, puis $f(5)$. Donner uniquement la valeur de $f(-3)$.`,
          answer: { type: "numeric", value: 8, tolerance: 0 },
          points: 1.25,
          solution: r`Par définition, $f(x) = |x + 1| + |x - 3|$.

Pour $x = -3$ :
$$f(-3) = |-3 + 1| + |-3 - 3| = |-2| + |-6| = 2 + 6 = 8.$$
Pour $x = 5$ :
$$f(5) = |5 + 1| + |5 - 3| = |6| + |2| = 6 + 2 = 8.$$
On a donc $f(-3) = 8$ (et $f(5) = 8$ également).

Interprétation géométrique : pour $x = -3$, le point $M$ est à $2$ unités à gauche de $A$ et à $6$ unités à gauche de $B$, donc $MA + MB = 2 + 6 = 8$.`,
          skills: ["Valeur absolue", "Calcul de valeurs", "Distance"],
        },
        {
          id: "10",
          label: "10.",
          prompt: r`Pour tout réel $x \geqslant 3$, exprimer $f(x)$ sans valeur absolue.`,
          answer: { type: "expression", expected: "2*x-2", variable: "x" },
          points: 1.5,
          solution: r`Soit $x \geqslant 3$. Alors $x - 3 \geqslant 0$, donc $|x - 3| = x - 3$. De plus, $x + 1 \geqslant 4 > 0$, donc $|x + 1| = x + 1$. Ainsi :
$$f(x) = (x + 1) + (x - 3) = 2x - 2.$$
Donc, pour tout réel $x \geqslant 3$, on a $f(x) = 2x - 2$.

Vérification pour $x = 5$ : $2 \times 5 - 2 = 8$, ce qui correspond au calcul de la question 9. On pourra de même vérifier que, pour $x \leqslant -1$, on a $f(x) = -2x + 2$, et que, pour $-1 \leqslant x \leqslant 3$, on a $f(x) = 4$.`,
          skills: ["Valeur absolue", "Expression littérale", "Simplification"],
        },
        {
          id: "11",
          label: "11.",
          prompt: r`À l'aide des trois expressions de $f(x)$ obtenues selon la position de $x$ par rapport à $-1$ et à $3$, dresser le tableau de variations de $f$ sur $\mathbb{R}$, puis donner la valeur du minimum de $f$ sur $\mathbb{R}$.`,
          answer: { type: "numeric", value: 4, tolerance: 0 },
          points: 1.5,
          solution: r`Distinguons trois cas selon la position de $M$ par rapport à $A$ et $B$.

- Si $x \leqslant -1$ : alors $x + 1 \leqslant 0$ et $x - 3 \leqslant -4 < 0$, donc
$$f(x) = -(x + 1) - (x - 3) = -2x + 2.$$
La fonction $x \mapsto -2x + 2$ est affine de coefficient directeur $-2 < 0$, donc strictement décroissante. Elle décroît de $f(-1) = 4$ à $+\infty$ lorsque $x$ tend vers $-\infty$ ; en particulier $f(-3) = 2 \times 3 + 2 = 8$.

- Si $-1 \leqslant x \leqslant 3$ : alors $x + 1 \geqslant 0$ et $x - 3 \leqslant 0$, donc
$$f(x) = (x + 1) - (x - 3) = x + 1 - x + 3 = 4.$$
La fonction $f$ est constante, égale à $4$, sur $[-1\,;\,3]$.

- Si $x \geqslant 3$ : d'après la question 10, $f(x) = 2x - 2$. Cette fonction affine de coefficient directeur $2 > 0$ est strictement croissante, et $f(3) = 4$.

Le tableau de variations de $f$ sur $\mathbb{R}$ est donc le suivant : $f$ est strictement décroissante sur $]-\infty\,;\,-1]$, constante et égale à $4$ sur $[-1\,;\,3]$, puis strictement croissante sur $[3\,;\,+\infty[$. Les valeurs remarquables sont $f(-1) = 4$ et $f(3) = 4$.

Pour tout réel $x$, on a donc $f(x) \geqslant 4$, avec égalité si et seulement si $x \in [-1\,;\,3]$. Le minimum de $f$ sur $\mathbb{R}$ vaut donc $4$, et il est atteint pour tout $x \in [-1\,;\,3]$.

Interprétation : pour $M$ situé entre $A$ et $B$, la somme $MA + MB$ est égale à la distance $AB = 4$ ; pour $M$ à l'extérieur du segment $[AB]$, la somme est strictement supérieure à $AB$.`,
          skills: ["Valeur absolue", "Tableau de variations", "Minimum", "Fonctions affines"],
        },
        {
          id: "12",
          label: "12.",
          prompt: r`Résoudre dans $\mathbb{R}$ l'équation $f(x) = 6$, puis donner la somme des solutions obtenues.`,
          answer: { type: "numeric", value: 2, tolerance: 0 },
          points: 1.25,
          solution: r`Résolvons l'équation $f(x) = 6$ dans chacun des trois intervalles de la question 11.

- Si $x \leqslant -1$ : $f(x) = -2x + 2$, donc
$$-2x + 2 = 6 \iff -2x = 4 \iff x = -2.$$
Or $-2 \leqslant -1$, donc $-2$ est bien solution. Vérification : $f(-2) = |-1| + |-5| = 1 + 5 = 6$.

- Si $-1 \leqslant x \leqslant 3$ : $f(x) = 4$, donc l'équation $f(x) = 6$ devient $4 = 6$, ce qui est impossible. Aucune solution sur cet intervalle.

- Si $x \geqslant 3$ : $f(x) = 2x - 2$, donc
$$2x - 2 = 6 \iff 2x = 8 \iff x = 4.$$
Or $4 \geqslant 3$, donc $4$ est bien solution. Vérification : $f(4) = |5| + |1| = 6$.

L'ensemble des solutions est donc $S = \{-2\,;\,4\}$. La somme des solutions vaut :
$$-2 + 4 = 2.$$
Géométriquement, les points $M$ tels que $MA + MB = 6$ sont les deux points situés à $1$ unité à l'extérieur du segment $[AB]$, d'abscisses $-2$ et $4$.`,
          skills: ["Équation", "Valeur absolue", "Discussion par intervalles"],
        },
        {
          id: "13",
          label: "13.",
          prompt: r`Pour cette fonction $f$, cocher les trois affirmations qui sont vraies.`,
          options: [
            r`La fonction $f$ est constante sur l'intervalle $[-1\,;\,3]$.`,
            r`La fonction $f$ est strictement croissante sur $\mathbb{R}$.`,
            r`Pour tout réel $x$, on a $f(x) \geqslant 4$.`,
            r`L'équation $f(x) = 4$ admet exactement deux solutions réelles.`,
            r`On a $f(2) = 4$.`,
            r`Le minimum de $f$ est atteint pour un unique réel $x$.`,
          ],
          answer: { type: "multi", correct: [0, 2, 4] },
          points: 1.5,
          solution: r`Reprenons les résultats de la question 11.

- Affirmation 1 (vraie) : sur $[-1\,;\,3]$, on a $f(x) = (x + 1) - (x - 3) = 4$, donc $f$ est constante sur cet intervalle.

- Affirmation 2 (fausse) : sur $]-\infty\,;\,-1]$, $f$ est strictement décroissante ; par exemple $f(-2) = 6 > f(-1) = 4$ alors que $-2 < -1$. La fonction $f$ n'est donc pas croissante sur $\mathbb{R}$.

- Affirmation 3 (vraie) : pour tout réel $x$, on a d'après la question 11 $f(x) \geqslant 4$.

- Affirmation 4 (fausse) : $f(x) = 4$ équivaut à $x \in [-1\,;\,3]$, car $f$ est constante égale à $4$ sur cet intervalle. Il y a donc une infinité de solutions, et non exactement deux.

- Affirmation 5 (vraie) : $2$ appartient à $[-1\,;\,3]$ et $f(2) = |2 + 1| + |2 - 3| = 3 + 1 = 4$.

- Affirmation 6 (fausse) : le minimum $4$ est atteint pour tout $x \in [-1\,;\,3]$, donc pour une infinité de réels et non pour un seul.

Les affirmations vraies sont donc les affirmations 1, 3 et 5.`,
          skills: ["Valeur absolue", "Variations", "Équation", "Synthèse"],
        },
      ],
    },
  ],
};

export default exam;
