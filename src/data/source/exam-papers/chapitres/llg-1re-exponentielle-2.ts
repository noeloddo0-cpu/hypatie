import type { Exam } from "../../../types";

const r = String.raw;

/**
 * Devoir type LLG / Henry-IV — Fonction exponentielle n°2.
 * 1. Équations et inéquations exponentielles (changement de variable X = e^x) ;
 * 2. Étude guidée de g(x) = (3 - 2x)e^{2x} et maximum ;
 * 3. Problème de refroidissement modélisé par T(t) = 20 + 280e^{-0,05t}.
 */
const exam: Exam = {
  id: "llg-1re-exponentielle-2",
  levelId: "premiere",
  chapterId: "1re-exponentielle",
  title: "Devoir type LLG / Henry-IV — Fonction exponentielle (1re spé) n°2",
  kind: "grand",
  durationMin: 105,
  description:
    "Trois exercices et douze questions notées séparément, type grands lycées (LLG, Henry-IV) : équations et inéquations exponentielles par changement de variable, étude guidée de (3 - 2x)e^{2x}, refroidissement modélisé par une exponentielle décroissante. Sujet original, non officiel.",
  questions: [],
  calculator: "none",
  tags: ["Type LLG / Henry-IV", "Sujet original", "Équations exponentielles", "Étude de fonction", "Modélisation"],
  paper: [
    {
      id: "ex1",
      title: "Exercice 1 — Équations et inéquations exponentielles",
      statement: r`Dans cet exercice, $x$ désigne un réel. On rappelle que la fonction exponentielle est strictement croissante sur $\mathbb{R}$, que $\mathrm{e}^x > 0$ pour tout réel $x$, et que $\mathrm{e}^0 = 1$. Pour les questions 1 et 2, on pourra poser $X = \mathrm{e}^x$.`,
      questions: [
        {
          id: "1",
          label: "1.",
          prompt: r`Résoudre dans $\mathbb{R}$ l'équation
$$\mathrm{e}^{2x} - (1+\mathrm{e})\,\mathrm{e}^{x} + \mathrm{e} = 0.$$
Donner la valeur de la plus grande solution.`,
          answer: { type: "numeric", value: 1, tolerance: 0 },
          points: 2,
          solution: r`On pose $X = \mathrm{e}^x$. Comme $X > 0$ et $\mathrm{e}^{2x} = X^2$, l'équation devient
$$X^2 - (1+\mathrm{e})X + \mathrm{e} = 0.$$
Son discriminant vaut
$$\Delta = (-(1+\mathrm{e}))^2 - 4 \times 1 \times \mathrm{e} = 1 + 2\mathrm{e} + \mathrm{e}^2 - 4\mathrm{e} = 1 - 2\mathrm{e} + \mathrm{e}^2 = (\mathrm{e}-1)^2 > 0.$$
L'équation admet donc deux racines réelles :
$$X_1 = \dfrac{1+\mathrm{e} - (\mathrm{e}-1)}{2} = \dfrac{2}{2} = 1, \qquad X_2 = \dfrac{1+\mathrm{e} + (\mathrm{e}-1)}{2} = \dfrac{2\mathrm{e}}{2} = \mathrm{e}.$$
On peut aussi factoriser directement : $X^2 - (1+\mathrm{e})X + \mathrm{e} = (X-1)(X-\mathrm{e})$. Les deux racines $1$ et $\mathrm{e}$ sont strictement positives, donc acceptables. On revient à $x$ :
$$\mathrm{e}^x = 1 \iff x = 0, \qquad \mathrm{e}^x = \mathrm{e} \iff x = 1.$$
L'ensemble des solutions est $S = \{0\,;\,1\}$, la plus grande solution est $1$.`,
          skills: ["Changement de variable", "Second degré", "Équation exponentielle"],
        },
        {
          id: "2",
          label: "2.",
          prompt: r`Résoudre dans $\mathbb{R}$ l'inéquation
$$\mathrm{e}^{2x} - (1+\mathrm{e})\,\mathrm{e}^{x} + \mathrm{e} \leqslant 0.$$
Quel est l'ensemble des solutions ?`,
          options: [
            r`$\left[0\,;\,1\right]$`,
            r`$\left]-\infty\,;\,0\right] \cup \left[1\,;\,+\infty\right[$`,
            r`$\left[1\,;\,\mathrm{e}\right]$`,
            r`$\left]0\,;\,1\right[$`,
          ],
          answer: { type: "qcm", correct: [0] },
          points: 1.5,
          solution: r`Avec $X = \mathrm{e}^x$, l'inéquation s'écrit
$$X^2 - (1+\mathrm{e})X + \mathrm{e} \leqslant 0 \iff (X-1)(X-\mathrm{e}) \leqslant 0.$$
Le trinôme $(X-1)(X-\mathrm{e})$ est négatif entre ses racines $1$ et $\mathrm{e}$, donc
$$(X-1)(X-\mathrm{e}) \leqslant 0 \iff 1 \leqslant X \leqslant \mathrm{e}.$$
Or $X = \mathrm{e}^x$, donc
$$1 \leqslant \mathrm{e}^x \leqslant \mathrm{e} \iff \mathrm{e}^0 \leqslant \mathrm{e}^x \leqslant \mathrm{e}^1 \iff 0 \leqslant x \leqslant 1,$$
par stricte croissance de la fonction exponentielle. L'ensemble des solutions est donc $\left[0\,;\,1\right]$.

Analysons les autres propositions :
- $\left]-\infty\,;\,0\right] \cup \left[1\,;\,+\infty\right[$ est l'ensemble des solutions de l'inéquation opposée $\geqslant 0$, pas de celle-ci ;
- $\left[1\,;\,\mathrm{e}\right]$ est l'intervalle des valeurs de $X$, pas de $x$ ;
- $\left]0\,;\,1\right[$ oublie les valeurs $x = 0$ et $x = 1$, pour lesquelles le trinôme vaut $0$.

La bonne réponse est la première proposition.`,
          skills: ["Inéquation exponentielle", "Changement de variable", "Signe d'un trinôme"],
        },
        {
          id: "3",
          label: "3.",
          prompt: r`Pour tout réel $x$, simplifier l'expression
$$A(x) = \left(\mathrm{e}^{x} + \mathrm{e}^{-x}\right)^2 - \left(\mathrm{e}^{x} - \mathrm{e}^{-x}\right)^2$$
et donner sa valeur.`,
          answer: { type: "numeric", value: 4, tolerance: 0 },
          points: 1.5,
          solution: r`Développons les deux carrés en utilisant les identités remarquables :
$$\left(\mathrm{e}^{x} + \mathrm{e}^{-x}\right)^2 = \mathrm{e}^{2x} + 2\mathrm{e}^{x}\mathrm{e}^{-x} + \mathrm{e}^{-2x},$$
$$\left(\mathrm{e}^{x} - \mathrm{e}^{-x}\right)^2 = \mathrm{e}^{2x} - 2\mathrm{e}^{x}\mathrm{e}^{-x} + \mathrm{e}^{-2x}.$$
Or $\mathrm{e}^x\,\mathrm{e}^{-x} = \mathrm{e}^{x-x} = \mathrm{e}^0 = 1$. En soustrayant les deux égalités, les termes $\mathrm{e}^{2x}$ et $\mathrm{e}^{-2x}$ s'éliminent et il reste
$$A(x) = 4\,\mathrm{e}^x\mathrm{e}^{-x} = 4 \times 1 = 4.$$
Plus rapidement, l'identité $(a+b)^2 - (a-b)^2 = 4ab$ avec $a = \mathrm{e}^x$ et $b = \mathrm{e}^{-x}$ donne directement $A(x) = 4$. L'expression est constante, égale à $4$.`,
          skills: ["Identités remarquables", "Propriétés algébriques", "Exponentielle"],
        },
        {
          id: "4",
          label: "4.",
          prompt: r`Résoudre dans $\mathbb{R}$ l'équation $\mathrm{e}^{x^2} = \mathrm{e}^{2x+3}$, puis donner le produit de ses solutions.`,
          answer: { type: "numeric", value: -3, tolerance: 0 },
          points: 1.5,
          solution: r`Par stricte croissance de la fonction exponentielle,
$$\mathrm{e}^{x^2} = \mathrm{e}^{2x+3} \iff x^2 = 2x + 3 \iff x^2 - 2x - 3 = 0.$$
Le discriminant vaut $\Delta = (-2)^2 - 4 \times 1 \times (-3) = 4 + 12 = 16$, donc les racines sont
$$x_1 = \dfrac{2 - 4}{2} = -1, \qquad x_2 = \dfrac{2 + 4}{2} = 3.$$
L'ensemble des solutions est $S = \{-1\,;\,3\}$. Leur produit vaut
$$(-1) \times 3 = -3.$$
On contrôle que pour $x = -1$ comme pour $x = 3$, on a bien $x^2 = 2x + 3$ (égal à $1$ et à $9$ respectivement), donc $\mathrm{e}^{x^2} = \mathrm{e}^{2x+3}$. Le produit demandé est $-3$.`,
          skills: ["Équation exponentielle", "Second degré", "Produit des racines"],
        },
      ],
    },
    {
      id: "ex2",
      title: "Exercice 2 — Étude guidée d'une fonction",
      statement: r`Soit $g$ la fonction définie sur $\mathbb{R}$ par
$$g(x) = (3 - 2x)\,\mathrm{e}^{2x}.$$
On note $\mathcal{C}_g$ sa courbe représentative dans un repère orthonormé. On rappelle que $\left(\mathrm{e}^{2x}\right)' = 2\,\mathrm{e}^{2x}$.`,
      questions: [
        {
          id: "1",
          label: "1.",
          prompt: r`Montrer que $g$ est dérivable sur $\mathbb{R}$ et donner l'expression de $g'(x)$ en fonction de $x$ (on écrira exp(...) pour l'exponentielle).`,
          answer: { type: "expression", expected: "4*(1-x)*exp(2*x)", variable: "x" },
          points: 2,
          solution: r`La fonction $x \mapsto 3 - 2x$ est dérivable sur $\mathbb{R}$, de dérivée $-2$, et la fonction $x \mapsto \mathrm{e}^{2x}$ est dérivable sur $\mathbb{R}$, de dérivée $2\mathrm{e}^{2x}$. Par produit, $g$ est dérivable sur $\mathbb{R}$ et, pour tout réel $x$,
$$g'(x) = -2\,\mathrm{e}^{2x} + (3 - 2x)\times 2\,\mathrm{e}^{2x}.$$
On factorise par $\mathrm{e}^{2x}$ :
$$g'(x) = \mathrm{e}^{2x}\bigl(-2 + 2(3 - 2x)\bigr) = \mathrm{e}^{2x}(-2 + 6 - 4x) = (4 - 4x)\,\mathrm{e}^{2x}.$$
Ainsi, pour tout réel $x$, $g'(x) = 4(1 - x)\mathrm{e}^{2x}$. L'expression demandée est $g'(x) = 4(1-x)\mathrm{e}^{2x}$.`,
          skills: ["Dérivée", "Produit", "Dérivée de e^{2x}"],
        },
        {
          id: "2",
          label: "2.",
          prompt: r`En admettant l'expression de $g'(x)$ obtenue à la question 1, étudier son signe et en déduire les variations de $g$ sur $\mathbb{R}$. Quelle affirmation est vraie ?`,
          options: [
            r`$g$ est strictement croissante sur $\mathbb{R}$.`,
            r`$g$ est strictement croissante sur $]-\infty\,;\,1]$ et strictement décroissante sur $[1\,;\,+\infty[$.`,
            r`$g$ est strictement décroissante sur $]-\infty\,;\,1]$ et strictement croissante sur $[1\,;\,+\infty[$.`,
            r`$g$ est strictement décroissante sur $\mathbb{R}$.`,
          ],
          answer: { type: "qcm", correct: [1] },
          points: 1.5,
          solution: r`On a $g'(x) = 4(1 - x)\mathrm{e}^{2x}$. Comme $4 > 0$ et $\mathrm{e}^{2x} > 0$ pour tout réel $x$, le signe de $g'(x)$ est celui de $1 - x$ :
- si $x < 1$, alors $1 - x > 0$, donc $g'(x) > 0$ ;
- si $x = 1$, alors $g'(x) = 0$ ;
- si $x > 1$, alors $1 - x < 0$, donc $g'(x) < 0$.

La fonction $g$ est donc strictement croissante sur $]-\infty\,;\,1]$ et strictement décroissante sur $[1\,;\,+\infty[$. Elle admet un maximum en $x = 1$, de valeur
$$g(1) = (3 - 2)\mathrm{e}^{2} = \mathrm{e}^{2}.$$
La bonne réponse est la deuxième proposition.`,
          skills: ["Signe de la dérivée", "Variations", "Maximum"],
        },
        {
          id: "3",
          label: "3.",
          prompt: r`En admettant les variations de $g$ établies à la question 2, donner la valeur exacte du maximum de $g$ sur $\mathbb{R}$.`,
          answer: { type: "numeric", value: Math.exp(2) },
          points: 1.5,
          solution: r`D'après le tableau de variations déduit de la question précédente, $g$ est croissante sur $]-\infty\,;\,1]$ puis décroissante sur $[1\,;\,+\infty[$ : elle atteint donc son maximum (global) en $x = 1$.

Calculons cette valeur :
$$g(1) = (3 - 2 \times 1)\,\mathrm{e}^{2 \times 1} = 1 \times \mathrm{e}^{2} = \mathrm{e}^{2}.$$
Pour tout réel $x$, on a donc $g(x) \leqslant \mathrm{e}^{2}$, avec égalité si et seulement si $x = 1$. Le maximum de $g$ sur $\mathbb{R}$ vaut $\mathrm{e}^{2}$ (soit environ $7{,}389$). La valeur demandée est $\mathrm{e}^2$.`,
          skills: ["Maximum", "Exponentielle", "Variations"],
        },
        {
          id: "4",
          label: "4.",
          prompt: r`Résoudre dans $\mathbb{R}$ l'inéquation $g(x) > 0$, puis donner le plus grand entier relatif solution de cette inéquation.`,
          answer: { type: "numeric", value: 1, tolerance: 0 },
          points: 2,
          solution: r`Pour tout réel $x$, $\mathrm{e}^{2x} > 0$, donc $g(x) = (3 - 2x)\mathrm{e}^{2x}$ a le signe de $3 - 2x$. Ainsi,
$$g(x) > 0 \iff 3 - 2x > 0 \iff x < \dfrac{3}{2}.$$
L'ensemble des solutions est donc $\left]-\infty\,;\,\dfrac{3}{2}\right[$.

Les entiers relatifs strictement inférieurs à $\dfrac{3}{2} = 1{,}5$ sont $1, 0, -1, -2$, etc. Le plus grand d'entre eux est $1$. On vérifie que $g(1) = \mathrm{e}^2 > 0$ et que $g(2) = (-1)\mathrm{e}^4 < 0$. La valeur demandée est $1$.`,
          skills: ["Signe", "Inéquation", "Exponentielle"],
        },
      ],
    },
    {
      id: "ex3",
      title: "Exercice 3 — Refroidissement d'un four",
      statement: r`Un four vient d'être éteint. À partir de l'instant $t = 0$ (exprimé en minutes), on modélise sa température intérieure, en degrés Celsius, par
$$T(t) = 20 + 280\,\mathrm{e}^{-0{,}05\,t}, \qquad t \geqslant 0.$$
La température de la pièce dans laquelle se trouve le four est constante et égale à $20$ °C. On rappelle que $\left(\mathrm{e}^{at}\right)' = a\,\mathrm{e}^{at}$ pour tout réel $a$.`,
      questions: [
        {
          id: "1",
          label: "1.",
          prompt: r`Justifier que $T$ est dérivable sur $[0\,;\,+\infty[$ et donner l'expression de $T'(t)$ en fonction de $t$ (on écrira exp(...) pour l'exponentielle, et l'on prendra la variable t).`,
          answer: { type: "expression", expected: "-14*exp(-0.05*t)", variable: "t" },
          points: 1.5,
          solution: r`La fonction $t \mapsto 20 + 280\mathrm{e}^{-0{,}05t}$ est la somme d'une constante et de $280$ fois l'exponentielle de $at$ avec $a = -0{,}05$. Elle est donc dérivable sur $[0\,;\,+\infty[$ et, pour tout $t \geqslant 0$,
$$T'(t) = 280 \times (-0{,}05)\,\mathrm{e}^{-0{,}05t} = -14\,\mathrm{e}^{-0{,}05t}.$$
On vérifie la cohérence : $280 \times (-0{,}05) = -14$. L'expression demandée est $T'(t) = -14\mathrm{e}^{-0{,}05t}$.`,
          skills: ["Dérivée de e^{at}", "Dérivabilité"],
        },
        {
          id: "2",
          label: "2.",
          prompt: r`Calculer $T(0)$, la température du four à l'instant $t = 0$, et donner sa valeur en degrés Celsius.`,
          answer: { type: "numeric", value: 300, tolerance: 0 },
          points: 1,
          solution: r`On remplace $t$ par $0$ dans l'expression de $T(t)$ :
$$T(0) = 20 + 280\,\mathrm{e}^{-0{,}05 \times 0} = 20 + 280\,\mathrm{e}^{0} = 20 + 280 \times 1 = 300.$$
À l'instant $t = 0$, la température du four vaut donc $300$ °C. Ce résultat est cohérent avec l'énoncé : le four vient d'être éteint et il est encore très chaud. La valeur demandée est $300$.`,
          skills: ["Calcul d'image", "Exponentielle", "Modélisation"],
        },
        {
          id: "3",
          label: "3.",
          prompt: r`Déterminer l'instant $t \geqslant 0$ (en minutes) auquel l'écart entre la température du four et la température de la pièce, c'est-à-dire $T(t) - 20$, est égal à $280\,\mathrm{e}^{-2}$.`,
          answer: { type: "numeric", value: 40, tolerance: 0 },
          points: 2,
          solution: r`L'écart entre la température du four et celle de la pièce vaut
$$T(t) - 20 = 280\,\mathrm{e}^{-0{,}05t}.$$
Cherchons $t \geqslant 0$ tel que
$$280\,\mathrm{e}^{-0{,}05t} = 280\,\mathrm{e}^{-2}.$$
Comme $280 > 0$, on divise par $280$ :
$$\mathrm{e}^{-0{,}05t} = \mathrm{e}^{-2}.$$
La fonction exponentielle étant strictement croissante (donc injective), on obtient
$$-0{,}05t = -2 \iff t = \dfrac{2}{0{,}05} = 40.$$
L'écart est donc égal à $280\mathrm{e}^{-2}$ au bout de $40$ minutes. On peut contrôler : $T(40) = 20 + 280\mathrm{e}^{-2} \approx 20 + 37{,}9 = 57{,}9$ °C. La valeur demandée est $40$.`,
          skills: ["Équation exponentielle", "Injectivité", "Modélisation"],
        },
        {
          id: "4",
          label: "4.",
          prompt: r`En utilisant les résultats précédents sur la température du four, parmi les affirmations suivantes, lesquelles sont vraies ?`,
          options: [
            r`La température du four à l'instant $t = 0$ est $300$ °C.`,
            r`Pour tout $t \geqslant 0$, on a $T(t) > 20$.`,
            r`L'équation $T(t) = 20$ admet une solution $t \geqslant 0$.`,
            r`La température du four décroît de plus en plus vite au fil du temps.`,
          ],
          answer: { type: "multi", correct: [0, 1] },
          points: 2,
          solution: r`Reprenons chaque affirmation.
- La première est vraie : on a calculé $T(0) = 20 + 280 = 300$ °C.
- La deuxième est vraie : pour tout $t \geqslant 0$, $\mathrm{e}^{-0{,}05t} > 0$, donc $280\,\mathrm{e}^{-0{,}05t} > 0$ et $T(t) = 20 + 280\,\mathrm{e}^{-0{,}05t} > 20$.
- La troisième est fausse : $T(t) = 20 \iff 280\,\mathrm{e}^{-0{,}05t} = 0 \iff \mathrm{e}^{-0{,}05t} = 0$, ce qui est impossible car une exponentielle est toujours strictement positive. La température se rapproche de $20$ °C sans jamais l'atteindre.
- La quatrième est fausse : $T'(t) = -14\,\mathrm{e}^{-0{,}05t} < 0$, donc la température décroît, mais la valeur absolue de la vitesse de refroidissement est $14\,\mathrm{e}^{-0{,}05t}$, qui diminue quand $t$ augmente (car $-0{,}05t$ diminue et l'exponentielle est croissante). Le refroidissement ralentit donc au fil du temps.

Les affirmations vraies sont la première et la deuxième.`,
          skills: ["Signe de l'exponentielle", "Dérivée", "Interprétation"],
        },
      ],
    },
  ],
};

export default exam;
