import type { Exam } from "../../../types";

const r = String.raw;

/**
 * Devoir type LLG / Henry-IV — Fonctions n°5.
 * Quatre exercices : fonction définie par un minimum (5 pts) ; fonction racine
 * carrée d'un trinôme pair (5 pts) ; bénéfice d'un atelier (5 pts) ; pour aller
 * plus loin, la fonction racine carrée moins l'identité (5 pts). Treize questions.
 */
const exam: Exam = {
  id: "llg-2nde-fonctions-5",
  levelId: "seconde",
  chapterId: "2nde-fonctions",
  title: "Devoir type LLG / Henry-IV — Fonctions (2de) n°5",
  kind: "grand",
  durationMin: 120,
  description:
    "Sujet défi en quatre exercices et treize questions notées séparément, type grands lycées (LLG, Henry-IV) : fonction définie par un minimum, étude de la racine carrée d'un trinôme pair, optimisation d'un bénéfice avec inéquations, et question pour aller plus loin sur la fonction racine carrée moins l'identité. Sujet original, non officiel.",
  questions: [],
  calculator: "none",
  tags: [
    "Type LLG / Henry-IV",
    "Sujet original",
    "Fonctions de référence",
    "Valeur absolue",
    "Inéquations",
    "Optimisation",
    "Pour aller plus loin",
  ],
  paper: [
    {
      id: "ex1",
      title: "Exercice 1 — Une fonction définie par un minimum",
      statement: r`Soient $a$ et $b$ deux nombres réels. On note $\min(a\,;\,b)$ le plus petit des deux nombres $a$ et $b$. Par exemple, $\min(5\,;\,3) = 3$ et $\min(-2\,;\,-2) = -2$.

Pour tout réel $x$, on pose
$$f(x) = \min(x + 2\,;\,4 - x).$$
On note $\mathcal{C}_f$ la courbe représentative de $f$ dans un repère orthonormé du plan.`,
      questions: [
        {
          id: "1",
          label: "1.",
          prompt: r`Calculer $f(-4)$, $f(1)$ et $f(6)$, puis donner la valeur de la somme $f(-4) + f(1) + f(6)$.`,
          answer: { type: "numeric", value: -1, tolerance: 0 },
          points: 1.25,
          solution: r`Appliquons la définition $f(x) = \min(x + 2\,;\,4 - x)$.

- Pour $x = -4$ : $x + 2 = -2$ et $4 - x = 4 - (-4) = 8$. Le plus petit des deux nombres est $-2$, donc $f(-4) = -2$.
- Pour $x = 1$ : $x + 2 = 3$ et $4 - x = 4 - 1 = 3$. Les deux nombres sont égaux, donc $f(1) = 3$.
- Pour $x = 6$ : $x + 2 = 8$ et $4 - x = 4 - 6 = -2$. Le plus petit des deux nombres est $-2$, donc $f(6) = -2$.

On en déduit :
$$f(-4) + f(1) + f(6) = -2 + 3 + (-2) = -1.$$
La somme demandée vaut donc $-1$.`,
          skills: ["Notion de fonction", "Calcul de valeurs", "Minimum de deux nombres"],
        },
        {
          id: "2",
          label: "2.",
          prompt: r`Pour tout réel $x \leqslant 1$, exprimer $f(x)$ en fonction de $x$.`,
          answer: { type: "expression", expected: "x+2", variable: "x" },
          points: 1.25,
          solution: r`Pour déterminer lequel des nombres $x + 2$ et $4 - x$ est le plus petit, étudions le signe de leur différence :
$$(x + 2) - (4 - x) = x + 2 - 4 + x = 2x - 2 = 2(x - 1).$$
- Si $x \leqslant 1$, alors $x - 1 \leqslant 0$, donc $2(x - 1) \leqslant 0$, c'est-à-dire $x + 2 \leqslant 4 - x$. Le plus petit des deux nombres est donc $x + 2$, et
$$f(x) = x + 2.$$
- De même, si $x \geqslant 1$, alors $x + 2 \geqslant 4 - x$, donc $f(x) = 4 - x$.

Pour tout réel $x \leqslant 1$, on a donc $f(x) = x + 2$. On vérifie au passage la cohérence avec la question 1 : $f(-4) = -4 + 2 = -2$ et $f(1) = 1 + 2 = 3$.`,
          skills: ["Valeur absolue", "Comparaison", "Expression littérale"],
        },
        {
          id: "3",
          label: "3.",
          prompt: r`Quel est l'ensemble des solutions de l'inéquation $f(x) \geqslant 2$ ?`,
          options: [
            r`$[0\,;\,2]$`,
            r`$[-2\,;\,2]$`,
            r`$[1\,;\,3]$`,
            r`$]-\infty\,;\,0] \cup [2\,;\,+\infty[$`,
          ],
          answer: { type: "qcm", correct: [0] },
          points: 1.25,
          solution: r`Résolvons l'inéquation sur chacun des deux intervalles mis en évidence à la question 2.

- Si $x \leqslant 1$ : $f(x) = x + 2$, donc
$$f(x) \geqslant 2 \iff x + 2 \geqslant 2 \iff x \geqslant 0.$$
Les solutions dans $]-\infty\,;\,1]$ sont donc les réels $x \in [0\,;\,1]$.

- Si $x \geqslant 1$ : $f(x) = 4 - x$, donc
$$f(x) \geqslant 2 \iff 4 - x \geqslant 2 \iff 4 - 2 \geqslant x \iff x \leqslant 2.$$
Les solutions dans $[1\,;\,+\infty[$ sont donc les réels $x \in [1\,;\,2]$.

En réunissant les deux cas, l'ensemble des solutions est :
$$S = [0\,;\,1] \cup [1\,;\,2] = [0\,;\,2].$$
La bonne réponse est la première proposition : $[0\,;\,2]$.

Vérification : $f(0) = 2$, $f(1) = 3$, $f(2) = 2$, et par exemple $f(-1) = 1 < 2$, $f(3) = 1 < 2$.`,
          skills: ["Inéquation", "Fonction affine par morceaux", "Réunion d'intervalles"],
        },
        {
          id: "4",
          label: "4.",
          prompt: r`Pour cette fonction $f$, cocher les trois affirmations qui sont vraies.`,
          options: [
            r`Pour tout réel $x$, on a $f(x) \leqslant 3$.`,
            r`Le maximum de $f$ sur $\mathbb{R}$ est $3$, atteint en $x = 1$.`,
            r`La fonction $f$ est croissante sur $\mathbb{R}$.`,
            r`L'équation $f(x) = 0$ admet exactement deux solutions : $-2$ et $4$.`,
            r`L'équation $f(x) = 4$ admet exactement deux solutions.`,
          ],
          answer: { type: "multi", correct: [0, 1, 3] },
          points: 1.25,
          solution: r`Utilisons les deux expressions obtenues à la question 2 : $f(x) = x + 2$ pour $x \leqslant 1$ et $f(x) = 4 - x$ pour $x \geqslant 1$.

- Affirmation 1 (vraie) : si $x \leqslant 1$, alors $f(x) = x + 2 \leqslant 1 + 2 = 3$ ; si $x \geqslant 1$, alors $f(x) = 4 - x \leqslant 4 - 1 = 3$. Donc $f(x) \leqslant 3$ pour tout réel $x$.

- Affirmation 2 (vraie) : on vient de voir que $f(x) \leqslant 3$ pour tout réel $x$, et $f(1) = 3$. Le maximum de $f$ sur $\mathbb{R}$ vaut donc $3$, atteint en $x = 1$.

- Affirmation 3 (fausse) : $f$ est croissante sur $]-\infty\,;\,1]$ (coefficient directeur $1$) mais décroissante sur $[1\,;\,+\infty[$ (coefficient directeur $-1$). Par exemple $f(1) = 3 > f(2) = 2$.

- Affirmation 4 (vraie) : pour $x \leqslant 1$, $f(x) = 0 \iff x + 2 = 0 \iff x = -2$, qui vérifie bien $-2 \leqslant 1$ ; pour $x \geqslant 1$, $f(x) = 0 \iff 4 - x = 0 \iff x = 4$, qui vérifie bien $4 \geqslant 1$. L'équation admet donc exactement deux solutions : $-2$ et $4$.

- Affirmation 5 (fausse) : comme $f(x) \leqslant 3$ pour tout réel $x$, l'équation $f(x) = 4$ n'admet aucune solution.

Les affirmations vraies sont donc les affirmations 1, 2 et 4.`,
          skills: ["Maximum", "Variations", "Équation", "Fonction affine par morceaux"],
        },
      ],
    },
    {
      id: "ex2",
      title: "Exercice 2 — La fonction racine carrée d'un trinôme pair",
      statement: r`Soit $f$ la fonction définie sur $\mathbb{R}$ par
$$f(x) = \sqrt{x^2 + 1}.$$
On note $\mathcal{C}_f$ sa courbe représentative dans un repère orthonormé du plan.

On rappelle que la fonction $t \mapsto \sqrt{t}$ est strictement croissante sur $[0\,;\,+\infty[$ et que la fonction $t \mapsto t^2$ est strictement croissante sur $[0\,;\,+\infty[$.`,
      questions: [
        {
          id: "5",
          label: "5.",
          prompt: r`Justifier que $f$ est définie sur $\mathbb{R}$ et qu'elle est paire, puis calculer $f(\sqrt{3})$.`,
          answer: { type: "numeric", value: 2, tolerance: 0 },
          points: 1.5,
          solution: r`Pour tout réel $x$, on a $x^2 \geqslant 0$, donc $x^2 + 1 \geqslant 1 > 0$. L'expression $\sqrt{x^2 + 1}$ est donc définie pour tout réel $x$ : l'ensemble de définition de $f$ est $\mathbb{R}$.

Parité : pour tout réel $x$, le réel $-x$ appartient à $\mathbb{R}$ et
$$f(-x) = \sqrt{(-x)^2 + 1} = \sqrt{x^2 + 1} = f(x),$$
car $(-x)^2 = x^2$. La fonction $f$ est donc paire, et sa courbe $\mathcal{C}_f$ est symétrique par rapport à l'axe des ordonnées.

Calculons $f(\sqrt{3})$ :
$$f(\sqrt{3}) = \sqrt{(\sqrt{3})^2 + 1} = \sqrt{3 + 1} = \sqrt{4} = 2.$$
On a donc $f(\sqrt{3}) = 2$.`,
          skills: ["Ensemble de définition", "Parité", "Racine carrée", "Calcul de valeurs"],
        },
        {
          id: "6",
          label: "6.",
          prompt: r`Quelle est l'image de l'intervalle $[0\,;\,2]$ par la fonction $f$ ?`,
          options: [
            r`$[1\,;\,\sqrt{5}]$`,
            r`$[1\,;\,5]$`,
            r`$[0\,;\,\sqrt{5}]$`,
            r`$[1\,;\,2]$`,
          ],
          answer: { type: "qcm", correct: [0] },
          points: 1.75,
          solution: r`Montrons d'abord que $f$ est strictement croissante sur $[0\,;\,+\infty[$. Soient $a$ et $b$ deux réels tels que $0 \leqslant a < b$. Alors, comme $t \mapsto t^2$ est strictement croissante sur $[0\,;\,+\infty[$ :
$$a^2 < b^2, \qquad\text{donc}\qquad a^2 + 1 < b^2 + 1.$$
Les nombres $a^2 + 1$ et $b^2 + 1$ sont strictement positifs, et la fonction racine carrée est strictement croissante sur $[0\,;\,+\infty[$, donc :
$$\sqrt{a^2 + 1} < \sqrt{b^2 + 1}, \qquad\text{c'est-à-dire}\qquad f(a) < f(b).$$
La fonction $f$ est donc strictement croissante sur $[0\,;\,+\infty[$.

Par conséquent, pour $x \in [0\,;\,2]$, on a $f(0) \leqslant f(x) \leqslant f(2)$, et $f$ parcourt toutes les valeurs de cet intervalle. Or
$$f(0) = \sqrt{0^2 + 1} = 1 \qquad\text{et}\qquad f(2) = \sqrt{2^2 + 1} = \sqrt{5}.$$
L'image de $[0\,;\,2]$ par $f$ est donc $[1\,;\,\sqrt{5}]$. La bonne réponse est la première proposition.

Remarque : par parité, l'image de $[-2\,;\,0]$ est la même, et l'image de $[-2\,;\,2]$ est $[1\,;\,\sqrt{5}]$.`,
          skills: ["Sens de variation", "Composition", "Image d'un intervalle", "Racine carrée"],
        },
        {
          id: "7",
          label: "7.",
          prompt: r`Parmi les six affirmations suivantes sur la fonction $f$, cocher celles qui sont vraies.`,
          options: [
            r`Pour tout réel $x$, on a $f(x) \geqslant 1$.`,
            r`L'équation $f(x) = 1$ admet exactement deux solutions réelles.`,
            r`Pour tout réel $x$, on a $f(x) > x$.`,
            r`La courbe $\mathcal{C}_f$ est symétrique par rapport à l'axe des ordonnées.`,
            r`L'équation $f(x) = 2$ admet exactement deux solutions réelles.`,
            r`Pour tout réel $x \geqslant 0$, on a $f(x) \geqslant x + 1$.`,
          ],
          answer: { type: "multi", correct: [0, 2, 3, 4] },
          points: 1.75,
          solution: r`Étudions chaque affirmation.

- Affirmation 1 (vraie) : pour tout réel $x$, $x^2 + 1 \geqslant 1$, et comme la fonction racine carrée est croissante sur $[0\,;\,+\infty[$ (avec $\sqrt{1} = 1$), on a $f(x) = \sqrt{x^2 + 1} \geqslant \sqrt{1} = 1$. L'égalité a lieu pour $x = 0$ uniquement.

- Affirmation 2 (fausse) : $f(x) = 1 \iff \sqrt{x^2 + 1} = 1 \iff x^2 + 1 = 1 \iff x^2 = 0 \iff x = 0$. L'équation admet une seule solution, $x = 0$.

- Affirmation 3 (vraie) : distinguons deux cas.
  - Si $x < 0$ : $f(x) = \sqrt{x^2 + 1} > 0 > x$, donc $f(x) > x$.
  - Si $x \geqslant 0$ : $x^2 + 1 > x^2 \geqslant 0$, donc en appliquant la racine carrée (strictement croissante sur $[0\,;\,+\infty[$) : $f(x) = \sqrt{x^2 + 1} > \sqrt{x^2} = x$.
  Dans tous les cas, $f(x) > x$.

- Affirmation 4 (vraie) : $f$ est paire (question 5), donc pour tout point $M(x\,;\,f(x))$ de $\mathcal{C}_f$, le point $M'(-x\,;\,f(-x)) = (-x\,;\,f(x))$ appartient aussi à $\mathcal{C}_f$. La courbe $\mathcal{C}_f$ est donc symétrique par rapport à l'axe des ordonnées.

- Affirmation 5 (vraie) : $f(x) = 2 \iff \sqrt{x^2 + 1} = 2 \iff x^2 + 1 = 4 \iff x^2 = 3 \iff x = \sqrt{3}$ ou $x = -\sqrt{3}$. L'équation admet bien deux solutions réelles distinctes.

- Affirmation 6 (fausse) : pour $x > 0$, comparons $(x + 1)^2$ et $x^2 + 1$ :
$$(x + 1)^2 = x^2 + 2x + 1 > x^2 + 1.$$
Comme les deux membres sont positifs, on en déduit $x + 1 > \sqrt{x^2 + 1} = f(x)$. Par exemple, pour $x = 1$, $f(1) = \sqrt{2} \approx 1{,}414 < 2$. L'affirmation est donc fausse (l'égalité n'a lieu qu'en $x = 0$).

Les affirmations vraies sont donc les affirmations 1, 3, 4 et 5.`,
          skills: ["Parité", "Comparaison", "Équation", "Racine carrée", "Raisonnement par cas"],
        },
      ],
    },
    {
      id: "ex3",
      title: "Exercice 3 — Le bénéfice d'un atelier artisanal",
      statement: r`Un atelier artisanal fabrique et vend chaque semaine $x$ objets, où $x$ est un nombre entier compris entre $0$ et $50$. Le bénéfice hebdomadaire, exprimé en euros, est modélisé par la fonction
$$B(x) = -x^2 + 60x - 500.$$
Ainsi, $B(x) > 0$ signifie que l'atelier réalise un bénéfice, $B(x) < 0$ qu'il subit une perte, et $B(x) = 0$ que son résultat est nul.`,
      questions: [
        {
          id: "8",
          label: "8.",
          prompt: r`Montrer que pour tout réel $x$, $B(x) = 400 - (x - 30)^2$. En déduire la valeur du bénéfice maximal, en euros.`,
          answer: { type: "numeric", value: 400, tolerance: 0 },
          points: 1.75,
          solution: r`Développons l'expression proposée :
$$400 - (x - 30)^2 = 400 - (x^2 - 60x + 900) = 400 - x^2 + 60x - 900 = -x^2 + 60x - 500 = B(x).$$
L'égalité $B(x) = 400 - (x - 30)^2$ est donc vraie pour tout réel $x$.

Pour tout réel $x$, on a $(x - 30)^2 \geqslant 0$, donc en multipliant par $-1$ : $-(x - 30)^2 \leqslant 0$, puis en ajoutant $400$ :
$$B(x) = 400 - (x - 30)^2 \leqslant 400.$$
De plus, $B(30) = 400 - (30 - 30)^2 = 400$. Ainsi, $B(x) \leqslant 400$ pour tout réel $x$, avec égalité si et seulement si $x = 30$.

Le bénéfice maximal vaut donc $400$ €, atteint pour $x = 30$ objets fabriqués et vendus. Comme $30$ est un entier compris entre $0$ et $50$, cette valeur est bien réalisable par l'atelier.`,
          skills: ["Forme canonique", "Maximum", "Optimisation", "Second degré"],
        },
        {
          id: "9",
          label: "9.",
          prompt: r`Montrer que pour tout réel $x$, $B(x) = -(x - 10)(x - 50)$. En déduire le nombre d'entiers $x$ de $[0\,;\,50]$ pour lesquels $B(x) \geqslant 0$.`,
          answer: { type: "numeric", value: 41, tolerance: 0 },
          points: 1.75,
          solution: r`Développons l'expression proposée :
$$-(x - 10)(x - 50) = -(x^2 - 50x - 10x + 500) = -(x^2 - 60x + 500) = -x^2 + 60x - 500 = B(x).$$
L'égalité est donc vraie pour tout réel $x$.

Résolvons l'inéquation $B(x) \geqslant 0$ :
$$-(x - 10)(x - 50) \geqslant 0 \iff (x - 10)(x - 50) \leqslant 0.$$
Le produit $(x - 10)(x - 50)$ est un produit de deux facteurs du premier degré. Il s'annule en $x = 10$ et $x = 50$, est positif à l'extérieur de $[10\,;\,50]$ et négatif à l'intérieur. Ainsi :
$$(x - 10)(x - 50) \leqslant 0 \iff x \in [10\,;\,50].$$
Vérifions : $B(30) = 400 > 0$, $B(0) = -500 < 0$, $B(10) = -100 + 600 - 500 = 0$ et $B(50) = -2500 + 3000 - 500 = 0$.

Les entiers $x$ de $[0\,;\,50]$ tels que $B(x) \geqslant 0$ sont donc les entiers de $10$ à $50$ inclus, c'est-à-dire $50 - 10 + 1 = 41$ entiers. L'atelier réalise un bénéfice positif ou nul pour $41$ valeurs de $x$.`,
          skills: ["Factorisation", "Inéquation produit", "Tableau de signes", "Dénombrement"],
        },
        {
          id: "10",
          label: "10.",
          prompt: r`Pour quelles valeurs réelles de $x$ de l'intervalle $[0\,;\,50]$ le bénéfice est-il strictement supérieur à $300$ € ?`,
          options: [
            r`$]20\,;\,40[$`,
            r`$[20\,;\,40]$`,
            r`$]10\,;\,50[$`,
            r`$]20\,;\,30[\,\cup\,]30\,;\,40[$`,
          ],
          answer: { type: "qcm", correct: [0] },
          points: 1.5,
          solution: r`Utilisons la forme canonique de la question 8 : $B(x) = 400 - (x - 30)^2$. L'inéquation $B(x) > 300$ s'écrit :
$$400 - (x - 30)^2 > 300 \iff 400 - 300 > (x - 30)^2 \iff (x - 30)^2 < 100.$$
Or $(x - 30)^2 < 100$ équivaut à $-10 < x - 30 < 10$ (car les réels dont le carré est strictement inférieur à $100$ sont ceux de $]-10\,;\,10[$). En ajoutant $30$ à chaque membre :
$$20 < x < 40.$$
L'ensemble des solutions est donc $]20\,;\,40[$, contenu dans $[0\,;\,50]$.

Vérifions aux bornes et à l'extérieur : $B(20) = 400 - (-10)^2 = 300$, $B(40) = 400 - 10^2 = 300$, et par exemple $B(30) = 400 > 300$, $B(25) = 400 - 25 = 375 > 300$, $B(15) = 400 - 225 = 175 < 300$. Le bénéfice est donc strictement supérieur à $300$ € pour $x \in ]20\,;\,40[$. La bonne réponse est la première proposition.`,
          skills: ["Inéquation", "Forme canonique", "Second degré", "Interprétation"],
        },
      ],
    },
    {
      id: "ex4",
      title: "Exercice 4 — Pour aller plus loin : la fonction racine carrée moins l'identité",
      statement: r`Cet exercice est un prolongement du chapitre : les questions portent sur la fonction $f$ définie sur $[0\,;\,+\infty[$ par
$$f(x) = \sqrt{x} - x.$$
On note $\mathcal{C}_f$ sa courbe représentative dans un repère orthonormé du plan. On rappelle que pour tout réel $x \geqslant 0$, $(\sqrt{x})^2 = x$.`,
      questions: [
        {
          id: "11",
          label: "11.",
          prompt: r`Pour aller plus loin. Montrer que pour tout réel $x \geqslant 0$, on a $f(x) = \dfrac{1}{4} - \left(\sqrt{x} - \dfrac{1}{2}\right)^2$. En déduire la valeur exacte du maximum de $f$ sur $[0\,;\,+\infty[$, que l'on donnera en écriture décimale.`,
          answer: { type: "numeric", value: 0.25, tolerance: 0 },
          points: 1.5,
          solution: r`Développons l'expression proposée, en utilisant l'identité remarquable $(a - b)^2 = a^2 - 2ab + b^2$ :
$$\left(\sqrt{x} - \frac{1}{2}\right)^2 = (\sqrt{x})^2 - 2 \times \sqrt{x} \times \frac{1}{2} + \left(\frac{1}{2}\right)^2 = x - \sqrt{x} + \frac{1}{4}.$$
On en déduit :
$$\frac{1}{4} - \left(\sqrt{x} - \frac{1}{2}\right)^2 = \frac{1}{4} - \left(x - \sqrt{x} + \frac{1}{4}\right) = \frac{1}{4} - x + \sqrt{x} - \frac{1}{4} = \sqrt{x} - x = f(x).$$
L'égalité est donc vraie pour tout réel $x \geqslant 0$.

Pour tout réel $x \geqslant 0$, on a $\left(\sqrt{x} - \dfrac{1}{2}\right)^2 \geqslant 0$, donc :
$$f(x) = \frac{1}{4} - \left(\sqrt{x} - \frac{1}{2}\right)^2 \leqslant \frac{1}{4}.$$
De plus, l'égalité est atteinte lorsque $\sqrt{x} - \dfrac{1}{2} = 0$, c'est-à-dire $\sqrt{x} = \dfrac{1}{2}$, soit $x = \dfrac{1}{4}$. Vérifions : $f\!\left(\dfrac{1}{4}\right) = \sqrt{\dfrac{1}{4}} - \dfrac{1}{4} = \dfrac{1}{2} - \dfrac{1}{4} = \dfrac{1}{4}$.

Le maximum de $f$ sur $[0\,;\,+\infty[$ vaut donc $\dfrac{1}{4} = 0{,}25$, atteint en $x = \dfrac{1}{4}$.`,
          skills: ["Identité remarquable", "Maximum", "Racine carrée", "Pour aller plus loin"],
        },
        {
          id: "12",
          label: "12.",
          prompt: r`Pour aller plus loin. Résoudre dans $[0\,;\,+\infty[$ l'équation $f(x) = 0$, puis donner la somme des solutions obtenues.`,
          answer: { type: "numeric", value: 1, tolerance: 0 },
          points: 1.5,
          solution: r`L'équation $f(x) = 0$ s'écrit :
$$\sqrt{x} - x = 0.$$
Mettons $\sqrt{x}$ en facteur, en remarquant que $x = (\sqrt{x})^2$ pour $x \geqslant 0$ :
$$\sqrt{x} - (\sqrt{x})^2 = 0 \iff \sqrt{x}\,(1 - \sqrt{x}) = 0.$$
Un produit de facteurs est nul si et seulement si l'un des facteurs est nul :
$$\sqrt{x} = 0 \qquad\text{ou}\qquad 1 - \sqrt{x} = 0.$$
- $\sqrt{x} = 0 \iff x = 0$.
- $\sqrt{x} = 1 \iff x = 1$.

Les deux solutions $0$ et $1$ appartiennent bien à $[0\,;\,+\infty[$. Vérifions : $f(0) = \sqrt{0} - 0 = 0$ et $f(1) = \sqrt{1} - 1 = 0$.

L'ensemble des solutions est $S = \{0\,;\,1\}$, et la somme des solutions vaut $0 + 1 = 1$.`,
          skills: ["Équation", "Factorisation", "Racine carrée", "Pour aller plus loin"],
        },
        {
          id: "13",
          label: "13.",
          prompt: r`Pour aller plus loin. Parmi les six affirmations suivantes sur la fonction $f$, cocher les trois qui sont vraies.`,
          options: [
            r`Pour tout réel $x \in [0\,;\,1]$, on a $f(x) \geqslant 0$.`,
            r`Pour tout réel $x > 1$, on a $f(x) < 0$.`,
            r`Pour tout réel $x \geqslant 0$, on a $f(x) \leqslant \dfrac{1}{4}$.`,
            r`La fonction $f$ est strictement croissante sur $[0\,;\,+\infty[$.`,
            r`L'équation $f(x) = \dfrac{1}{4}$ admet exactement deux solutions dans $[0\,;\,+\infty[$.`,
            r`L'équation $f(x) = x$ admet une unique solution dans $[0\,;\,+\infty[$.`,
          ],
          answer: { type: "multi", correct: [0, 1, 2] },
          points: 2,
          solution: r`Reprenons l'écriture $f(x) = \sqrt{x}\,(1 - \sqrt{x})$ et la forme canonique de la question 11.

- Affirmation 1 (vraie) : si $0 \leqslant x \leqslant 1$, alors $0 \leqslant \sqrt{x} \leqslant 1$. Le produit $\sqrt{x}\,(1 - \sqrt{x})$ est le produit de deux nombres positifs (car $1 - \sqrt{x} \geqslant 0$), donc $f(x) \geqslant 0$.

- Affirmation 2 (vraie) : si $x > 1$, alors $\sqrt{x} > 1$, donc $\sqrt{x} > 0$ et $1 - \sqrt{x} < 0$. Le produit $\sqrt{x}\,(1 - \sqrt{x})$ est donc strictement négatif : $f(x) < 0$.

- Affirmation 3 (vraie) : c'est la question 11, $f(x) \leqslant \dfrac{1}{4}$ pour tout réel $x \geqslant 0$.

- Affirmation 4 (fausse) : $f(0) = 0$, $f\!\left(\dfrac{1}{4}\right) = \dfrac{1}{4}$ et $f(1) = 0$. La fonction $f$ croît sur $\left[0\,;\,\dfrac{1}{4}\right]$ puis décroît sur $\left[\dfrac{1}{4}\,;\,+\infty\right[$ : elle n'est pas croissante sur tout $[0\,;\,+\infty[$.

- Affirmation 5 (fausse) : d'après la question 11, $f(x) = \dfrac{1}{4}$ équivaut à $\left(\sqrt{x} - \dfrac{1}{2}\right)^2 = 0$, donc à $\sqrt{x} = \dfrac{1}{2}$, soit $x = \dfrac{1}{4}$. L'équation admet donc une unique solution, et non deux.

- Affirmation 6 (fausse) : $f(x) = x \iff \sqrt{x} - x = x \iff \sqrt{x} = 2x$. Pour $x = 0$, l'égalité est vraie. Pour $x > 0$, $\sqrt{x} = 2x$ équivaut à $x = 4x^2$, soit $x(1 - 4x) = 0$, d'où $x = \dfrac{1}{4}$. L'équation admet donc deux solutions dans $[0\,;\,+\infty[$ : $0$ et $\dfrac{1}{4}$.

Les affirmations vraies sont donc les affirmations 1, 2 et 3.`,
          skills: ["Signe d'une expression", "Sens de variation", "Équation", "Racine carrée", "Pour aller plus loin"],
        },
      ],
    },
  ],
};

export default exam;
