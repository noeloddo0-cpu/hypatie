import type { Exam } from "../../../types";

const r = String.raw;

/**
 * Devoir type LLG / Henry-IV — Fonction exponentielle n°3.
 * 1. Automatismes : propriétés algébriques et équation ;
 * 2. Inégalité fondamentale e^x >= 1 + x via l'étude de F(x) = e^x - x - 1 ;
 * 3. Somme géométrique S_n = 1 + e + ... + e^n ;
 * 4. Fonction paire h(x) = (e^x + e^{-x})/2 : dérivée, minimum et inégalité e^x + e^{-x} >= 2.
 */
const exam: Exam = {
  id: "llg-1re-exponentielle-3",
  levelId: "premiere",
  chapterId: "1re-exponentielle",
  title: "Devoir type LLG / Henry-IV — Fonction exponentielle (1re spé) n°3",
  kind: "grand",
  durationMin: 120,
  description:
    "Quatre exercices et douze questions notées séparément, type grands lycées (LLG, Henry-IV) : automatismes sur les propriétés de l'exponentielle, démonstration de l'inégalité e^x >= 1 + x, somme géométrique de puissances de e, étude de la fonction (e^x + e^{-x})/2 et inégalité e^x + e^{-x} >= 2. Sujet original, non officiel.",
  questions: [],
  calculator: "none",
  tags: ["Type LLG / Henry-IV", "Sujet original", "Fonction exponentielle", "Inégalités", "Suites géométriques"],
  paper: [
    {
      id: "ex1",
      title: "Exercice 1 — Automatismes et propriétés algébriques",
      statement: r`Cet exercice porte sur les propriétés algébriques de la fonction exponentielle. On rappelle que pour tous réels $a$ et $b$ et pour tout entier naturel $n$, $\mathrm{e}^{a+b} = \mathrm{e}^a\mathrm{e}^b$, $\mathrm{e}^{-a} = \dfrac{1}{\mathrm{e}^a}$ et $\left(\mathrm{e}^a\right)^n = \mathrm{e}^{na}$. La fonction exponentielle est strictement croissante sur $\mathbb{R}$.`,
      questions: [
        {
          id: "1",
          label: "1.",
          prompt: r`Pour tous réels $a$ et $b$, le quotient $\dfrac{\mathrm{e}^{a+b}}{\mathrm{e}^{a-b}}$ est égal à :`,
          options: [
            r`$\mathrm{e}^{2b}$`,
            r`$\mathrm{e}^{2a}$`,
            r`$\mathrm{e}^{2a+2b}$`,
            r`$1$`,
          ],
          answer: { type: "qcm", correct: [0] },
          points: 1.5,
          solution: r`Par les règles de calcul sur les exponentielles,
$$\dfrac{\mathrm{e}^{a+b}}{\mathrm{e}^{a-b}} = \mathrm{e}^{(a+b) - (a-b)} = \mathrm{e}^{a + b - a + b} = \mathrm{e}^{2b}.$$
Vérifions les autres propositions sur un exemple, avec $a = 1$ et $b = 0$ : le quotient vaut $\mathrm{e}^{1}/\mathrm{e}^{1} = 1$, ce qui écarte $\mathrm{e}^{2a} = \mathrm{e}^2$ et $\mathrm{e}^{2a+2b} = \mathrm{e}^2$ ; pour $b = 1$, on obtient $\mathrm{e}^{2}$, ce qui écarte $1$. La seule réponse correcte est $\mathrm{e}^{2b}$.`,
          skills: ["Quotient d'exponentielles", "Propriétés algébriques"],
        },
        {
          id: "2",
          label: "2.",
          prompt: r`Parmi les égalités suivantes, lesquelles sont vraies pour tout réel $x$ ?`,
          options: [
            r`$\mathrm{e}^{2x} = \left(\mathrm{e}^{x}\right)^2$`,
            r`$\mathrm{e}^{-x} = -\mathrm{e}^{x}$`,
            r`$\left(\mathrm{e}^{x}\right)^3 = \mathrm{e}^{3x}$`,
            r`$\mathrm{e}^{x+1} = \mathrm{e}\,\mathrm{e}^{x}$`,
            r`$\mathrm{e}^{x^2} = \mathrm{e}^{2x}$`,
          ],
          answer: { type: "multi", correct: [0, 2, 3] },
          points: 1.75,
          solution: r`Analysons chaque égalité.
- $\left(\mathrm{e}^{x}\right)^2 = \mathrm{e}^{x} \times \mathrm{e}^{x} = \mathrm{e}^{x+x} = \mathrm{e}^{2x}$ : la première est vraie.
- $\mathrm{e}^{-x} = \dfrac{1}{\mathrm{e}^{x}} > 0$, tandis que $-\mathrm{e}^{x} < 0$ : la deuxième est fausse (elle confond l'inverse et l'opposé).
- $\left(\mathrm{e}^{x}\right)^3 = \mathrm{e}^{3x}$ par la règle des puissances : la troisième est vraie.
- $\mathrm{e}^{x+1} = \mathrm{e}^{x}\,\mathrm{e}^{1} = \mathrm{e}\,\mathrm{e}^{x}$ : la quatrième est vraie.
- $\mathrm{e}^{x^2}$ et $\mathrm{e}^{2x}$ ne sont pas égaux en général : pour $x = 3$, $\mathrm{e}^{9} \neq \mathrm{e}^{6}$ (car $9 \neq 6$ et l'exponentielle est injective). La cinquième est fausse.

Les égalités vraies sont donc la première, la troisième et la quatrième.`,
          skills: ["Puissances de e", "Inverse et opposé", "Contre-exemple"],
        },
        {
          id: "3",
          label: "3.",
          prompt: r`Résoudre dans $\mathbb{R}$ l'équation $\mathrm{e}^{4x} = \mathrm{e}^{x+6}$ et donner la valeur de la solution.`,
          answer: { type: "numeric", value: 2, tolerance: 0 },
          points: 1.75,
          solution: r`La fonction exponentielle est strictement croissante sur $\mathbb{R}$, donc
$$\mathrm{e}^{4x} = \mathrm{e}^{x+6} \iff 4x = x + 6.$$
On résout cette équation du premier degré :
$$4x - x = 6 \iff 3x = 6 \iff x = 2.$$
Vérification : pour $x = 2$, $4x = 8$ et $x + 6 = 8$, donc les deux membres valent $\mathrm{e}^{8}$. L'équation admet une unique solution, $x = 2$.`,
          skills: ["Équation exponentielle", "Stricte croissance"],
        },
      ],
    },
    {
      id: "ex2",
      title: "Exercice 2 — L'inégalité e^x ≥ 1 + x",
      statement: r`Soit $F$ la fonction définie sur $\mathbb{R}$ par
$$F(x) = \mathrm{e}^{x} - x - 1.$$
On note $\mathcal{C}_F$ sa courbe représentative dans un repère orthonormé. L'objectif de l'exercice est d'établir une inégalité fondamentale liant $\mathrm{e}^x$ et $1 + x$.`,
      questions: [
        {
          id: "1",
          label: "1.",
          prompt: r`Justifier que $F$ est dérivable sur $\mathbb{R}$ et donner l'expression de $F'(x)$ en fonction de $x$ (on écrira exp(x) pour $\mathrm{e}^x$).`,
          answer: { type: "expression", expected: "exp(x)-1", variable: "x" },
          points: 1.5,
          solution: r`La fonction $x \mapsto \mathrm{e}^x$ est dérivable sur $\mathbb{R}$ et sa dérivée est $\mathrm{e}^x$ ; la fonction $x \mapsto -x$ et les fonctions constantes sont également dérivables. Ainsi $F$ est dérivable sur $\mathbb{R}$ et, pour tout réel $x$,
$$F'(x) = \mathrm{e}^{x} - 1.$$
L'expression demandée est donc $F'(x) = \mathrm{e}^{x} - 1$.`,
          skills: ["Dérivée", "Exponentielle"],
        },
        {
          id: "2",
          label: "2.",
          prompt: r`En admettant l'expression de $F'(x)$ obtenue à la question 1, résoudre dans $\mathbb{R}$ l'équation $F'(x) = 0$, étudier le signe de $F'(x)$ et dresser le tableau de variations de $F$. Que peut-on en déduire concernant $F$ ?`,
          options: [
            r`$F$ admet un minimum global égal à $0$, atteint en $x = 0$.`,
            r`$F$ admet un minimum global égal à $-1$, atteint en $x = 0$.`,
            r`$F$ admet un maximum global égal à $0$, atteint en $x = 0$.`,
            r`$F$ est strictement croissante sur $\mathbb{R}$.`,
          ],
          answer: { type: "qcm", correct: [0] },
          points: 1.5,
          solution: r`On a $F'(x) = \mathrm{e}^x - 1 = \mathrm{e}^x - \mathrm{e}^0$. Par stricte croissance de l'exponentielle,
$$F'(x) = 0 \iff \mathrm{e}^x = 1 \iff x = 0,$$
et $F'(x) < 0 \iff x < 0$ (car $\mathrm{e}^x < 1$), $F'(x) > 0 \iff x > 0$. On en déduit le tableau de variations :
$$F \text{ est strictement décroissante sur } ]-\infty\,;\,0] \text{ et strictement croissante sur } [0\,;\,+\infty[.$$
La fonction $F$ admet donc un minimum global en $x = 0$, qui vaut
$$F(0) = \mathrm{e}^{0} - 0 - 1 = 1 - 1 = 0.$$
Ainsi $F(x) \geqslant 0$ pour tout réel $x$, avec égalité en $x = 0$. La bonne réponse est la première proposition.`,
          skills: ["Variations", "Minimum", "Signe de e^x - 1"],
        },
        {
          id: "3",
          label: "3.",
          prompt: r`En admettant le résultat de la question précédente, montrer que, pour tout réel $x$, on a $\mathrm{e}^x \geqslant 1 + x$, avec égalité si et seulement si $x = 0$. Parmi les quatre affirmations suivantes, laquelle est vraie ?`,
          options: [
            r`$\mathrm{e}^{0{,}1} > 1{,}1$`,
            r`$\mathrm{e}^{-0{,}2} < 0{,}8$`,
            r`$\mathrm{e} < 2$`,
            r`$\mathrm{e}^{0{,}5} < 1{,}5$`,
          ],
          answer: { type: "qcm", correct: [0] },
          points: 2,
          solution: r`D'après la question précédente, $F(x) \geqslant 0$ pour tout réel $x$, c'est-à-dire
$$\mathrm{e}^{x} - x - 1 \geqslant 0 \iff \mathrm{e}^{x} \geqslant 1 + x,$$
avec égalité si et seulement si $x = 0$ (le minimum de $F$ vaut $0$ et est atteint uniquement en $0$).

Testons les quatre affirmations :
- pour $x = 0{,}1 \neq 0$, on a $\mathrm{e}^{0{,}1} > 1 + 0{,}1 = 1{,}1$ : la première est vraie ;
- pour $x = -0{,}2 \neq 0$, on a $\mathrm{e}^{-0{,}2} > 1 - 0{,}2 = 0{,}8$ (et non $< 0{,}8$) : la deuxième est fausse ;
- pour $x = 1 \neq 0$, on a $\mathrm{e}^{1} > 1 + 1 = 2$ : la troisième est fausse ;
- pour $x = 0{,}5 \neq 0$, on a $\mathrm{e}^{0{,}5} > 1 + 0{,}5 = 1{,}5$ : la quatrième est fausse.

La seule affirmation vraie est la première. On retiendra que l'inégalité $\mathrm{e}^x \geqslant 1 + x$ est stricte dès que $x \neq 0$.`,
          skills: ["Inégalité e^x ≥ 1 + x", "Application", "Cas d'égalité"],
        },
      ],
    },
    {
      id: "ex3",
      title: "Exercice 3 — Somme de puissances de e",
      statement: r`Pour tout entier naturel $n$, on pose
$$S_n = 1 + \mathrm{e} + \mathrm{e}^{2} + \cdots + \mathrm{e}^{n}.$$
Ainsi $S_0 = 1$, $S_1 = 1 + \mathrm{e}$, $S_2 = 1 + \mathrm{e} + \mathrm{e}^{2}$. On rappelle que pour tout réel $q \neq 1$ et tout entier naturel $n$,
$$1 + q + q^2 + \cdots + q^n = \dfrac{1 - q^{n+1}}{1 - q}.$$`,
      questions: [
        {
          id: "1",
          label: "1.",
          prompt: r`Exprimer $S_n$ en fonction de $n$ pour tout entier naturel $n$ (on écrira exp(...) pour l'exponentielle et la variable sera n).`,
          answer: { type: "expression", expected: "(exp(n+1)-1)/(exp(1)-1)", variable: "n" },
          points: 2,
          solution: r`La somme $S_n = 1 + \mathrm{e} + \mathrm{e}^2 + \cdots + \mathrm{e}^n$ est la somme des $n+1$ premiers termes de la suite géométrique de premier terme $1$ et de raison $q = \mathrm{e}$. Comme $\mathrm{e} \neq 1$, la formule de sommation donne
$$S_n = \dfrac{1 - \mathrm{e}^{n+1}}{1 - \mathrm{e}}.$$
En multipliant le numérateur et le dénominateur par $-1$, on obtient la forme équivalente
$$S_n = \dfrac{\mathrm{e}^{n+1} - 1}{\mathrm{e} - 1}.$$
Vérification pour $n = 1$ : $\dfrac{\mathrm{e}^{2} - 1}{\mathrm{e} - 1} = \mathrm{e} + 1 = S_1$. L'expression demandée est donc $\dfrac{\mathrm{e}^{n+1}-1}{\mathrm{e}-1}$.`,
          skills: ["Suite géométrique", "Somme des termes", "Exponentielle"],
        },
        {
          id: "2",
          label: "2.",
          prompt: r`Calculer $S_2 = 1 + \mathrm{e} + \mathrm{e}^{2}$. Donner sa valeur arrondie à $10^{-2}$ près.`,
          answer: { type: "numeric", value: 11.11, tolerance: 0.005 },
          points: 1.5,
          solution: r`Par définition,
$$S_2 = 1 + \mathrm{e} + \mathrm{e}^{2}.$$
Avec $\mathrm{e} \approx 2{,}718\,28$ et $\mathrm{e}^2 \approx 7{,}389\,06$, on obtient
$$S_2 \approx 1 + 2{,}718\,28 + 7{,}389\,06 = 11{,}107\,34.$$
On peut aussi utiliser la formule de la question précédente avec $n = 2$ :
$$S_2 = \dfrac{\mathrm{e}^{3} - 1}{\mathrm{e} - 1} \approx \dfrac{20{,}085\,5 - 1}{1{,}718\,28} \approx 11{,}107\,34.$$
Arrondie à $10^{-2}$ près, la valeur demandée est $S_2 \approx 11{,}11$.`,
          skills: ["Calcul numérique", "Suite géométrique", "Arrondi"],
        },
        {
          id: "3",
          label: "3.",
          prompt: r`Pour tout entier $n \geqslant 1$, quelle relation lie $S_n$ et $S_{n-1}$ ?`,
          options: [
            r`$S_n = \mathrm{e}\,S_{n-1} + 1$`,
            r`$S_n = \mathrm{e}\,S_{n-1} - 1$`,
            r`$S_n = \mathrm{e}^{n} + 1$`,
            r`$S_n = \dfrac{\mathrm{e}^{n} - 1}{\mathrm{e} - 1}$`,
          ],
          answer: { type: "qcm", correct: [0] },
          points: 1.5,
          solution: r`Pour $n \geqslant 1$,
$$S_n = 1 + \mathrm{e} + \mathrm{e}^{2} + \cdots + \mathrm{e}^{n} = 1 + \mathrm{e}\left(1 + \mathrm{e} + \cdots + \mathrm{e}^{n-1}\right) = 1 + \mathrm{e}\,S_{n-1}.$$
La première relation est donc vraie. Vérifions-la sur un exemple : $S_2 = 1 + \mathrm{e} + \mathrm{e}^2$ et $1 + \mathrm{e}S_1 = 1 + \mathrm{e}(1 + \mathrm{e}) = 1 + \mathrm{e} + \mathrm{e}^2$, ce qui confirme le résultat.

Les autres propositions sont fausses : $S_n = \mathrm{e}S_{n-1} - 1$ donnerait $S_1 = \mathrm{e}S_0 - 1 = \mathrm{e} - 1 \neq 1 + \mathrm{e}$ ; $S_n = \mathrm{e}^n + 1$ donnerait $S_2 = \mathrm{e}^2 + 1$, ce qui omet $\mathrm{e}$ ; enfin $\dfrac{\mathrm{e}^n - 1}{\mathrm{e} - 1}$ est la somme $1 + \mathrm{e} + \cdots + \mathrm{e}^{n-1}$, c'est-à-dire $S_{n-1}$ et non $S_n$. La bonne réponse est la première proposition.`,
          skills: ["Relation de récurrence", "Somme géométrique", "Propriétés algébriques"],
        },
      ],
    },
    {
      id: "ex4",
      title: "Exercice 4 — La fonction (e^x + e^{-x})/2",
      statement: r`Soit $h$ la fonction définie sur $\mathbb{R}$ par
$$h(x) = \dfrac{\mathrm{e}^{x} + \mathrm{e}^{-x}}{2}.$$
On note $\mathcal{C}_h$ sa courbe représentative dans un repère orthonormé du plan.`,
      questions: [
        {
          id: "1",
          label: "1.",
          prompt: r`Justifier que $h$ est dérivable sur $\mathbb{R}$ et donner l'expression de $h'(x)$ en fonction de $x$ (on écrira exp(...) pour l'exponentielle).`,
          answer: { type: "expression", expected: "(exp(x)-exp(-x))/2", variable: "x" },
          points: 1.5,
          solution: r`Les fonctions $x \mapsto \mathrm{e}^x$ et $x \mapsto \mathrm{e}^{-x}$ sont dérivables sur $\mathbb{R}$, de dérivées respectives $\mathrm{e}^x$ et $-\mathrm{e}^{-x}$. Par linéarité, $h$ est dérivable sur $\mathbb{R}$ et, pour tout réel $x$,
$$h'(x) = \dfrac{\mathrm{e}^{x} + \left(-\mathrm{e}^{-x}\right)}{2} = \dfrac{\mathrm{e}^{x} - \mathrm{e}^{-x}}{2}.$$
L'expression demandée est donc $h'(x) = \dfrac{\mathrm{e}^{x} - \mathrm{e}^{-x}}{2}$.`,
          skills: ["Dérivée", "Exponentielle", "Linéarité"],
        },
        {
          id: "2",
          label: "2.",
          prompt: r`En admettant l'expression de $h'(x)$ obtenue à la question 1, montrer que $h'(x)$ a le signe de $x$ sur $\mathbb{R}$, en déduire les variations de $h$, puis donner la valeur du minimum de $h$ sur $\mathbb{R}$.`,
          answer: { type: "numeric", value: 1, tolerance: 0 },
          points: 1.5,
          solution: r`Mettons $h'(x)$ au même dénominateur :
$$h'(x) = \dfrac{\mathrm{e}^{x} - \mathrm{e}^{-x}}{2} = \dfrac{\mathrm{e}^{2x} - 1}{2\mathrm{e}^{x}},$$
en multipliant numérateur et dénominateur par $\mathrm{e}^x > 0$. Comme $2\mathrm{e}^x > 0$, $h'(x)$ a le signe de $\mathrm{e}^{2x} - 1 = \mathrm{e}^{2x} - \mathrm{e}^{0}$, donc le signe de $2x$, c'est-à-dire celui de $x$.

Ainsi $h$ est strictement décroissante sur $]-\infty\,;\,0]$ et strictement croissante sur $[0\,;\,+\infty[$. Elle admet donc un minimum global en $x = 0$, de valeur
$$h(0) = \dfrac{\mathrm{e}^{0} + \mathrm{e}^{0}}{2} = \dfrac{1 + 1}{2} = 1.$$
Le minimum de $h$ sur $\mathbb{R}$ vaut $1$.`,
          skills: ["Signe de la dérivée", "Variations", "Minimum"],
        },
        {
          id: "3",
          label: "3.",
          prompt: r`En utilisant les résultats précédents sur la fonction $h$, parmi les quatre affirmations suivantes, lesquelles sont vraies ?`,
          options: [
            r`La fonction $h$ est paire.`,
            r`Pour tout réel $x$, $h(x) \geqslant 1$.`,
            r`Pour tout réel $x$, $\mathrm{e}^{x} + \mathrm{e}^{-x} \geqslant 2$.`,
            r`L'équation $h(x) = 0$ admet au moins une solution réelle.`,
          ],
          answer: { type: "multi", correct: [0, 1, 2] },
          points: 2,
          solution: r`Reprenons chaque affirmation.
- Pour tout réel $x$,
$$h(-x) = \dfrac{\mathrm{e}^{-x} + \mathrm{e}^{x}}{2} = h(x),$$
donc $h$ est paire : la première affirmation est vraie. La courbe $\mathcal{C}_h$ est symétrique par rapport à l'axe des ordonnées.
- D'après la question précédente, $h$ admet un minimum global égal à $1$, atteint en $x = 0$ : donc $h(x) \geqslant 1$ pour tout réel $x$. La deuxième affirmation est vraie.
- En multipliant $h(x) \geqslant 1$ par $2 > 0$, on obtient $\mathrm{e}^x + \mathrm{e}^{-x} \geqslant 2$ pour tout réel $x$ : la troisième affirmation est vraie.
- Enfin, $\mathrm{e}^x > 0$ et $\mathrm{e}^{-x} > 0$ pour tout réel $x$, donc $h(x) > 0$ : l'équation $h(x) = 0$ n'a aucune solution. La quatrième affirmation est fausse.

Les affirmations vraies sont la première, la deuxième et la troisième.`,
          skills: ["Parité", "Minimum", "Inégalité e^x + e^{-x} ≥ 2"],
        },
      ],
    },
  ],
};

export default exam;
