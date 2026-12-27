import type { CahierExerciseInput } from "../types";

/** Cahier d'entraînement — 2nde-equations (Équations, inéquations et tableaux de signes). Fichier généré : ne pas modifier à la main. */
const r = String.raw;

export const bank: Record<string, CahierExerciseInput[]> = {
  "2nde-equations-p0-s0": [
    { title: r`Ce que signifie résoudre une équation`, prompt: r`Que signifie précisément « résoudre une équation » ?`, type: "qcm", options: [r`Calculer la valeur numérique de l'expression située à gauche du signe $=$`, r`Déterminer l'ensemble de tous les nombres qui rendent l'égalité vraie`, r`Isoler l'inconnue en une seule étape de calcul`, r`Développer puis réduire les deux membres de l'équation`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Résoudre une équation du premier degré simple`, prompt: r`Résoudre l'équation $5x - 4 = 11$. Quelle est la valeur de la solution ?`, type: "numeric", answer: { type: "numeric", value: 3 }, difficulty: 1 },
    { title: r`Ensemble des solutions d'une équation sans solution`, prompt: r`L'équation $x^2 = -4$ n'admet aucune solution réelle. Son ensemble de solutions est-il vide ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui", "vrai"] }, difficulty: 1 },
    { title: r`Intervalle fermé : lecture des crochets`, prompt: r`Quelle écriture représente l'ensemble des nombres réels compris entre $-2$ et $3$, bornes incluses ?`, type: "qcm", options: [r`$[-2\,;\,3]$`, r`$]-2\,;\,3[$`, r`$[-2\,;\,3[$`, r`$]-2\,;\,3]$`], answer: { type: "qcm", correct: [0] }, difficulty: 1 },
    { title: r`Appartenance à un intervalle`, prompt: r`Parmi les nombres suivants, lesquels appartiennent à l'intervalle $S = [-1\,;\,4[$ ?`, type: "multi", options: [r`$-2$`, r`$-1$`, r`$0$`, r`$4$`], answer: { type: "multi", correct: [1, 2] }, difficulty: 1 },
    { title: r`Résoudre une équation du premier degré à deux membres`, prompt: r`Résoudre l'équation $5x - 7 = 2x + 8$. Quelle est la valeur de la solution ?`, type: "numeric", answer: { type: "numeric", value: 5 }, difficulty: 2 },
    { title: r`Inéquation du premier degré et division par un négatif`, prompt: r`Quel est l'ensemble des solutions de l'inéquation $-2x + 1 \le 5$ ?`, type: "qcm", options: [r`$x \le -2$`, r`$x \ge -2$`, r`$x \le 2$`, r`$x \ge 2$`], answer: { type: "qcm", correct: [1] }, difficulty: 2 },
    { title: r`Effet d'une multiplication par un nombre négatif`, prompt: r`Vrai ou faux : en multipliant les deux membres d'une inéquation par $-3$, on obtient une inéquation équivalente sans changer le sens de l'inégalité. Répondre par « vrai » ou « faux ».`, type: "short", answer: { type: "short", accepted: ["faux", "non"] }, difficulty: 2 },
    { title: r`Valeur interdite d'un quotient`, prompt: r`Pour quelle valeur de $x$ l'expression $\frac{3x+1}{x-3}$ n'est-elle pas définie ?`, type: "numeric", answer: { type: "numeric", value: 3 }, difficulty: 2 },
    { title: r`Transformations qui conservent les solutions`, prompt: r`Parmi les transformations suivantes, lesquelles conservent exactement l'ensemble des solutions d'une équation ?`, type: "multi", options: [r`Ajouter $5$ aux deux membres d'une équation`, r`Multiplier les deux membres d'une équation par $x - 1$`, r`Élever les deux membres d'une équation au carré`, r`Diviser les deux membres d'une équation par $2$`], answer: { type: "multi", correct: [0, 3] }, difficulty: 2 },
    { title: r`Erreur de division par l'inconnue`, prompt: r`Un élève résout l'équation $x^2 = 3x$ en divisant les deux membres par $x$, puis conclut que $S = \{3\}$. Quelle erreur a-t-il commise ?`, type: "qcm", options: [r`Il aurait fallu diviser par $3$`, r`Il a oublié de changer le signe de $x$`, r`L'équation n'admet aucune solution`, r`Il a oublié la solution $x = 0$`], answer: { type: "qcm", correct: [3] }, difficulty: 3 },
    { title: r`Résoudre une équation quotient`, prompt: r`Résoudre l'équation $\frac{3x+6}{x-5} = 0$. Quelle est la valeur de la solution ?`, type: "numeric", answer: { type: "numeric", value: -2 }, difficulty: 3 },
    { title: r`Valeur interdite dans une inéquation`, prompt: r`Vrai ou faux : le nombre $2$ est une solution de l'inéquation $\frac{1}{x-2} \ge 0$. Répondre par « vrai » ou « faux ».`, type: "short", answer: { type: "short", accepted: ["faux", "non"] }, difficulty: 3 },
    { title: r`Équation avec valeur absolue`, prompt: r`Résoudre l'équation $\lvert x - 3 \rvert = 5$. Quelle est la plus grande solution ?`, type: "numeric", answer: { type: "numeric", value: 8 }, difficulty: 3 },
    { title: r`Équation produit après factorisation`, prompt: r`Résoudre l'équation $x^2 - 4x = 0$. Quelle est la plus grande solution ?`, type: "numeric", answer: { type: "numeric", value: 4 }, difficulty: 3 },
    { title: r`Inéquation quotient et tableau de signes`, prompt: r`Quel est l'ensemble des solutions de l'inéquation $\frac{x-1}{x+2} \ge 0$ ?`, type: "qcm", options: [r`$]-2\,;\,1]$`, r`$[-2\,;\,1]$`, r`$]-\infty\,;\,-2[\,\cup\,[1\,;\,+\infty[$`, r`$]-\infty\,;\,-2] \cup [1\,;\,+\infty[$`], answer: { type: "qcm", correct: [2] }, difficulty: 4 },
    { title: r`Entiers relatifs vérifiant une inégalité de valeur absolue`, prompt: r`Combien d'entiers relatifs $x$ vérifient l'inégalité $\lvert x \rvert \le 3$ ?`, type: "numeric", answer: { type: "numeric", value: 7 }, difficulty: 4 },
    { title: r`Deux équations sont-elles équivalentes ?`, prompt: r`Vrai ou faux : les équations $x^2 = 9$ et $x = 3$ ont le même ensemble de solutions. Répondre par « vrai » ou « faux ».`, type: "short", answer: { type: "short", accepted: ["faux", "non"] }, difficulty: 4 },
    { title: r`Problème d'âges mis en équation`, prompt: r`Un père a $42$ ans et son fils $12$ ans. Dans combien d'années l'âge du père sera-t-il égal à trois fois l'âge du fils ?`, type: "numeric", answer: { type: "numeric", value: 3 }, difficulty: 4 },
    { title: r`Équivalence, tableau de signes et valeurs interdites`, prompt: r`Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`L'ensemble des solutions de l'équation $x^2 = 4$ est $S = \{2\}$`, r`Le tableau de signes permet de déterminer le signe d'un produit ou d'un quotient sur chaque intervalle`, r`Dans l'équation $\frac{1}{x-1} = 0$, le nombre $1$ est solution`, r`Deux équations sont équivalentes lorsqu'elles ont le même ensemble de solutions`], answer: { type: "multi", correct: [1, 3] }, difficulty: 4 },
  ],
  "2nde-equations-p1-s0": [
    { title: r`Résoudre une équation dans un ensemble de référence`, prompt: r`Résoudre une équation dans un ensemble de référence $E$, c'est :`, type: "qcm", options: [r`déterminer l'ensemble $S$ de tous les éléments de $E$ qui rendent l'égalité vraie.`, r`déterminer une seule valeur de l'inconnue qui rend l'égalité vraie.`, r`transformer l'équation en une autre équation, sans se préoccuper des solutions.`, r`remplacer l'inconnue par $0$ dans l'égalité.`], answer: { type: "qcm", correct: [0] }, difficulty: 1 },
    { title: r`Résoudre $2x + 3 = 7$ dans $\mathbb{R}$`, prompt: r`Résoudre dans $\mathbb{R}$ l'équation $2x + 3 = 7$. Quelle est la solution ?`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 1 },
    { title: r`Résoudre $3x = 7$ dans $\mathbb{Z}$`, prompt: r`L'équation $3x = 7$ admet-elle une solution dans $\mathbb{Z}$ ? Répondre par « oui » ou par « non ».`, type: "short", answer: { type: "short", accepted: ["non"] }, difficulty: 1 },
    { title: r`Vocabulaire des équations`, prompt: r`Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`Une équation est une égalité dans laquelle figure une inconnue.`, r`Les éléments de l'ensemble $S$ sont appelés les solutions de l'équation.`, r`Deux équations équivalentes ont exactement le même ensemble de solutions sur un même ensemble de référence.`, r`Deux équations équivalentes ont toujours le même ensemble de solutions quel que soit l'ensemble de référence.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 1 },
    { title: r`Ensemble de solutions de $2x + 3 = 7$`, prompt: r`Dans $\mathbb{R}$, l'équation $2x + 3 = 7$ a pour ensemble de solutions :`, type: "qcm", options: [r`$S = 2$`, r`$S = \{2\}$`, r`$S = \varnothing$`, r`$S = \mathbb{R}$`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Équation équivalente à $2x + 3 = 7$`, prompt: r`Parmi les équations suivantes, laquelle est équivalente dans $\mathbb{R}$ à l'équation $2x + 3 = 7$ ?`, type: "qcm", options: [r`$2x = 10$`, r`$x = 5$`, r`$2x = 4$`, r`$2x + 3 = 5$`], answer: { type: "qcm", correct: [2] }, difficulty: 2 },
    { title: r`Résoudre $5x - 7 = 2x + 8$`, prompt: r`Résoudre dans $\mathbb{R}$ l'équation $5x - 7 = 2x + 8$. Quelle est la solution ?`, type: "numeric", answer: { type: "numeric", value: 5 }, difficulty: 2 },
    { title: r`L'équation $0x = 3$`, prompt: r`L'équation $0x = 3$ admet-elle une solution dans $\mathbb{R}$ ? Répondre par « oui » ou par « non ».`, type: "short", answer: { type: "short", accepted: ["non"] }, difficulty: 2 },
    { title: r`L'équation $0x = 0$`, prompt: r`À propos de l'équation $0x = 0$ dans $\mathbb{R}$, quelles affirmations sont vraies ?`, type: "multi", options: [r`Elle équivaut à $0 = 0$.`, r`Tout réel est solution : $S = \mathbb{R}$.`, r`Elle a pour unique solution $x = 0$.`, r`Elle n'admet aucune solution.`], answer: { type: "multi", correct: [0, 1] }, difficulty: 2 },
    { title: r`Résoudre $4x = -12$`, prompt: r`Résoudre dans $\mathbb{R}$ l'équation $4x = -12$. Quelle est la solution ?`, type: "numeric", answer: { type: "numeric", value: -3 }, difficulty: 2 },
    { title: r`L'équation $3x = 7$ dans $\mathbb{Z}$`, prompt: r`Dans $\mathbb{Z}$, l'équation $3x = 7$ a pour ensemble de solutions :`, type: "qcm", options: [r`$S = \left\{\dfrac{7}{3}\right\}$`, r`$S = \varnothing$`, r`$S = \mathbb{Z}$`, r`$S = \{7\}$`], answer: { type: "qcm", correct: [1] }, difficulty: 3 },
    { title: r`Résoudre $3(2x - 1) = 5x + 4$`, prompt: r`Résoudre dans $\mathbb{R}$ l'équation $3(2x - 1) = 5x + 4$. Quelle est la solution ?`, type: "numeric", answer: { type: "numeric", value: 7 }, difficulty: 3 },
    { title: r`Équivalence de $2x + 3 = 7$ et $2x = 4$`, prompt: r`Les équations $2x + 3 = 7$ et $2x = 4$ sont-elles équivalentes dans $\mathbb{R}$ ? Répondre par « oui » ou par « non ».`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 3 },
    { title: r`Équations équivalentes à $2x + 3 = 7$`, prompt: r`Parmi les équations suivantes, lesquelles sont équivalentes dans $\mathbb{R}$ à l'équation $2x + 3 = 7$ ?`, type: "multi", options: [r`$5x = 10$`, r`$2x = 4$`, r`$x^2 = 4$`, r`$x - 2 = 0$`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 3 },
    { title: r`Résoudre $7 - 3x = 1 + x$`, prompt: r`Résoudre dans $\mathbb{R}$ l'équation $7 - 3x = 1 + x$. Quelle est la solution ?`, type: "numeric", answer: { type: "numeric", value: 1.5 }, difficulty: 3 },
    { title: r`Résoudre $2x + 3 = 2x + 5$`, prompt: r`On veut résoudre dans $\mathbb{R}$ l'équation $2x + 3 = 2x + 5$. Quelle est la bonne conclusion ?`, type: "qcm", options: [r`$S = \{2\}$`, r`$S = \mathbb{R}$`, r`$S = \{5\}$`, r`$S = \varnothing$`], answer: { type: "qcm", correct: [3] }, difficulty: 4 },
    { title: r`Résoudre $3(x + 2) = 2(x - 1) + 9$`, prompt: r`Résoudre dans $\mathbb{R}$ l'équation $3(x + 2) = 2(x - 1) + 9$. Quelle est la solution ?`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 4 },
    { title: r`Existence d'une solution pour $2x + 3 = 2x + 5$`, prompt: r`L'équation $2x + 3 = 2x + 5$ admet-elle une solution dans $\mathbb{R}$ ? Répondre par « oui » ou par « non ».`, type: "short", answer: { type: "short", accepted: ["non"] }, difficulty: 4 },
    { title: r`À propos de $4x - 1 = 4x + 2$`, prompt: r`À propos de l'équation $4x - 1 = 4x + 2$ dans $\mathbb{R}$, quelles affirmations sont vraies ?`, type: "multi", options: [r`Elle équivaut à $-1 = 2$.`, r`Elle n'admet aucune solution dans $\mathbb{R}$.`, r`Son ensemble de solutions est $S = \varnothing$.`, r`$x = 0$ est solution de cette équation.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 4 },
    { title: r`Résoudre $\dfrac{x}{2} + 1 = \dfrac{x}{3} + 2$`, prompt: r`Résoudre dans $\mathbb{R}$ l'équation $\dfrac{x}{2} + 1 = \dfrac{x}{3} + 2$. Quelle est la solution ?`, type: "numeric", answer: { type: "numeric", value: 6 }, difficulty: 4 },
  ],
  "2nde-equations-p1-s1": [
    { title: r`Règle qui conserve l'équivalence`, prompt: r`Parmi les opérations suivantes sur les deux membres d'une équation, laquelle conserve toujours l'équivalence ?`, type: "qcm", options: [r`Multiplier les deux membres par $0$.`, r`Ajouter un même réel aux deux membres.`, r`Multiplier les deux membres par une expression qui peut s'annuler.`, r`Diviser les deux membres par une expression contenant l'inconnue, sans discuter.`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Résoudre $x + 5 = -2$`, prompt: r`Résoudre dans $\mathbb{R}$ l'équation $x + 5 = -2$. Quelle est la solution ?`, type: "numeric", answer: { type: "numeric", value: -7 }, difficulty: 1 },
    { title: r`Équivalence de $3x = 12$ et $3x + 5 = 17$`, prompt: r`Les équations $3x = 12$ et $3x + 5 = 17$ sont-elles équivalentes dans $\mathbb{R}$ ? Répondre par « oui » ou par « non ».`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 1 },
    { title: r`Règles de transformation vraies`, prompt: r`Parmi les affirmations suivantes sur les règles de transformation, lesquelles sont vraies ?`, type: "multi", options: [r`Ajouter un même réel aux deux membres conserve l'équivalence.`, r`Multiplier les deux membres par un même réel non nul conserve l'équivalence.`, r`Diviser les deux membres par $0$ conserve l'équivalence.`, r`Retrancher un même réel aux deux membres conserve l'équivalence.`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 1 },
    { title: r`Équation équivalente à $2x = 6$`, prompt: r`Parmi les équations suivantes, laquelle est équivalente dans $\mathbb{R}$ à l'équation $2x = 6$ ?`, type: "qcm", options: [r`$x = 12$`, r`$x = 4$`, r`$x = 3$`, r`$x = 9$`], answer: { type: "qcm", correct: [2] }, difficulty: 1 },
    { title: r`Résoudre $4x - 1 = 11$`, prompt: r`Résoudre dans $\mathbb{R}$ l'équation $4x - 1 = 11$. Quelle est la solution ?`, type: "numeric", answer: { type: "numeric", value: 3 }, difficulty: 2 },
    { title: r`Équivalence de $x = 2$ et $3x = 6$`, prompt: r`Les équations $x = 2$ et $3x = 6$ sont-elles équivalentes dans $\mathbb{R}$ ? Répondre par « oui » ou par « non ».`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 2 },
    { title: r`Transformer $x = 3$ en $2x = 6$`, prompt: r`On passe de l'équation $x = 3$ à l'équation $2x = 6$. Quelle règle de transformation a été utilisée ?`, type: "qcm", options: [r`Ajouter $2$ aux deux membres.`, r`Diviser les deux membres par $2$.`, r`Multiplier les deux membres par $0$.`, r`Multiplier les deux membres par $2$.`], answer: { type: "qcm", correct: [3] }, difficulty: 2 },
    { title: r`Transformations équivalentes à partir de $x = 2$`, prompt: r`À partir de l'équation $x = 2$, quelles transformations donnent une équation équivalente dans $\mathbb{R}$ ?`, type: "multi", options: [r`Ajouter $5$ aux deux membres : $x + 5 = 7$.`, r`Multiplier les deux membres par $3$ : $3x = 6$.`, r`Multiplier les deux membres par $0$ : $0 = 0$.`, r`Diviser les deux membres par $2$ : $\dfrac{x}{2} = 1$.`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 2 },
    { title: r`Résoudre $\dfrac{x}{3} = -2$`, prompt: r`Résoudre dans $\mathbb{R}$ l'équation $\dfrac{x}{3} = -2$. Quelle est la solution ?`, type: "numeric", answer: { type: "numeric", value: -6 }, difficulty: 2 },
    { title: r`Résoudre $\dfrac{x - 1}{2} = 3$`, prompt: r`Résoudre dans $\mathbb{R}$ l'équation $\dfrac{x - 1}{2} = 3$. Quelle est la solution ?`, type: "numeric", answer: { type: "numeric", value: 7 }, difficulty: 3 },
    { title: r`Équivalence de $x = 2$ et $x^2 = 4$`, prompt: r`Les équations $x = 2$ et $x^2 = 4$ sont-elles équivalentes dans $\mathbb{R}$ ? Répondre par « oui » ou par « non ».`, type: "short", answer: { type: "short", accepted: ["non"] }, difficulty: 3 },
    { title: r`Résoudre $x^2 = 2x$`, prompt: r`Pour résoudre dans $\mathbb{R}$ l'équation $x^2 = 2x$, quelle transformation est correcte ?`, type: "qcm", options: [r`Diviser les deux membres par $x$ : $x = 2$.`, r`Factoriser : $x^2 - 2x = 0 \iff x(x - 2) = 0$.`, r`Multiplier les deux membres par $x - 1$ : $x^3 - x^2 = 2x^2 - 2x$.`, r`Conclure directement $x = 2$.`], answer: { type: "qcm", correct: [1] }, difficulty: 3 },
    { title: r`Transformations qui ne conservent pas l'équivalence`, prompt: r`Parmi les transformations suivantes, lesquelles ne conservent pas l'équivalence ?`, type: "multi", options: [r`Multiplier les deux membres par $0$.`, r`Diviser les deux membres par une expression qui peut s'annuler, sans discuter.`, r`Ajouter $3$ aux deux membres.`, r`Multiplier les deux membres par $5$.`], answer: { type: "multi", correct: [0, 1] }, difficulty: 3 },
    { title: r`Résoudre $\dfrac{2x + 1}{3} = \dfrac{x - 1}{2}$`, prompt: r`Résoudre dans $\mathbb{R}$ l'équation $\dfrac{2x + 1}{3} = \dfrac{x - 1}{2}$. Quelle est la solution ?`, type: "numeric", answer: { type: "numeric", value: -5 }, difficulty: 3 },
    { title: r`Résoudre $\dfrac{x - 2}{x - 3} = 1$`, prompt: r`Résoudre dans $\mathbb{R} \setminus \{3\}$ l'équation $\dfrac{x - 2}{x - 3} = 1$. Quel est l'ensemble des solutions ?`, type: "qcm", options: [r`$S = \{3\}$`, r`$S = \{-3\}$`, r`$S = \varnothing$`, r`$S = \{2\}$`], answer: { type: "qcm", correct: [2] }, difficulty: 4 },
    { title: r`Résoudre $(x+1)(x-3) = x^2$`, prompt: r`Résoudre dans $\mathbb{R}$ l'équation $(x + 1)(x - 3) = x^2$. Quelle est la solution ?`, type: "numeric", answer: { type: "numeric", value: -1.5 }, difficulty: 4 },
    { title: r`Équivalence de $(x-1)(x-2) = 0$ et $x - 1 = 0$`, prompt: r`Les équations $(x - 1)(x - 2) = 0$ et $x - 1 = 0$ sont-elles équivalentes dans $\mathbb{R}$ ? Répondre par « oui » ou par « non ».`, type: "short", answer: { type: "short", accepted: ["non"] }, difficulty: 4 },
    { title: r`À propos de $x^2 = 2x$`, prompt: r`À propos de l'équation $x^2 = 2x$ dans $\mathbb{R}$, quelles affirmations sont vraies ?`, type: "multi", options: [r`Diviser par $x$ (en supposant $x \neq 0$) ne donne qu'une partie des solutions.`, r`$x^2 = 2x \iff x(x-2) = 0$.`, r`L'ensemble des solutions est $S = \{0\,;\,2\}$.`, r`$x = 0$ est l'unique solution.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 4 },
    { title: r`Résoudre $\dfrac{2x - 1}{x + 2} = 3$`, prompt: r`Résoudre dans $\mathbb{R} \setminus \{-2\}$ l'équation $\dfrac{2x - 1}{x + 2} = 3$. Quelle est la solution ?`, type: "numeric", answer: { type: "numeric", value: -7 }, difficulty: 4 },
  ],
  "2nde-equations-p1-s2": [
    { title: r`Théorème de l'équation $ax + b = 0$ avec $a \neq 0$`, prompt: r`Soient $a$ et $b$ deux réels avec $a \neq 0$. L'équation $ax + b = 0$ :`, type: "qcm", options: [r`n'admet aucune solution.`, r`a pour ensemble de solutions $\mathbb{R}$.`, r`admet une unique solution $x = -\dfrac{b}{a}$.`, r`admet une unique solution $x = \dfrac{b}{a}$.`], answer: { type: "qcm", correct: [2] }, difficulty: 1 },
    { title: r`Résoudre $3x + 6 = 0$`, prompt: r`Résoudre dans $\mathbb{R}$ l'équation $3x + 6 = 0$. Quelle est la solution ?`, type: "numeric", answer: { type: "numeric", value: -2 }, difficulty: 1 },
    { title: r`L'équation $0x + 5 = 0$`, prompt: r`L'équation $0x + 5 = 0$ admet-elle une solution dans $\mathbb{R}$ ? Répondre par « oui » ou par « non ».`, type: "short", answer: { type: "short", accepted: ["non"] }, difficulty: 1 },
    { title: r`Les trois cas du théorème`, prompt: r`Parmi les affirmations suivantes sur l'équation $ax + b = 0$ (où $a$ et $b$ sont des réels), lesquelles sont vraies ?`, type: "multi", options: [r`Si $a \neq 0$, l'équation admet une unique solution $x = -\dfrac{b}{a}$.`, r`Si $a = 0$ et $b = 0$, tout réel est solution : $S = \mathbb{R}$.`, r`Si $a = 0$ et $b \neq 0$, l'équation n'a aucune solution : $S = \varnothing$.`, r`Si $a = 0$ et $b \neq 0$, tout réel est solution : $S = \mathbb{R}$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 1 },
    { title: r`Résoudre $2x - 8 = 0$`, prompt: r`Résoudre dans $\mathbb{R}$ l'équation $2x - 8 = 0$. Quelle est la solution ?`, type: "numeric", answer: { type: "numeric", value: 4 }, difficulty: 1 },
    { title: r`Identifier $a$ et $b$ dans $-5x + 3 = 0$`, prompt: r`Pour l'équation $-5x + 3 = 0$, quelles sont les valeurs de $a$ et de $b$ dans l'écriture $ax + b = 0$ ?`, type: "qcm", options: [r`$a = -5$ et $b = 3$`, r`$a = 5$ et $b = 3$`, r`$a = -5$ et $b = -3$`, r`$a = 3$ et $b = -5$`], answer: { type: "qcm", correct: [0] }, difficulty: 2 },
    { title: r`Résoudre $-2x + 7 = 0$`, prompt: r`Résoudre dans $\mathbb{R}$ l'équation $-2x + 7 = 0$. Quelle est la solution ?`, type: "numeric", answer: { type: "numeric", value: 3.5 }, difficulty: 2 },
    { title: r`Solutions de $0x - 4 = 0$`, prompt: r`L'équation $0x - 4 = 0$ a-t-elle pour ensemble de solutions $\mathbb{R}$ ? Répondre par « oui » ou par « non ».`, type: "short", answer: { type: "short", accepted: ["non"] }, difficulty: 2 },
    { title: r`À propos de $0x + 7 = 0$`, prompt: r`À propos de l'équation $0x + 7 = 0$ dans $\mathbb{R}$, quelles affirmations sont vraies ?`, type: "multi", options: [r`Elle équivaut à $7 = 0$.`, r`Son ensemble de solutions est $S = \varnothing$.`, r`Elle admet une unique solution $x = -7$.`, r`Aucun réel n'est solution de cette équation.`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 2 },
    { title: r`Résoudre $\dfrac{2}{3}x - 4 = 0$`, prompt: r`Résoudre dans $\mathbb{R}$ l'équation $\dfrac{2}{3}x - 4 = 0$. Quelle est la solution ?`, type: "numeric", answer: { type: "numeric", value: 6 }, difficulty: 2 },
    { title: r`Résoudre $5(x - 2) = 3x + 4$`, prompt: r`Résoudre dans $\mathbb{R}$ l'équation $5(x - 2) = 3x + 4$. Quelle est la solution ?`, type: "numeric", answer: { type: "numeric", value: 7 }, difficulty: 3 },
    { title: r`Cas $a = 0$ et $b = 0$`, prompt: r`On considère l'équation $ax + b = 0$ avec $a = 0$ et $b = 0$. Quel est son ensemble de solutions dans $\mathbb{R}$ ?`, type: "qcm", options: [r`$S = \varnothing$`, r`$S = \{0\}$`, r`$S = \left\{\dfrac{1}{2}\right\}$`, r`$S = \mathbb{R}$`], answer: { type: "qcm", correct: [3] }, difficulty: 3 },
    { title: r`L'équation $0x = 0$ a-t-elle pour unique solution $0$ ?`, prompt: r`L'équation $0x = 0$ a-t-elle pour unique solution $x = 0$ dans $\mathbb{R}$ ? Répondre par « oui » ou par « non ».`, type: "short", answer: { type: "short", accepted: ["non"] }, difficulty: 3 },
    { title: r`Équations avec exactement une solution`, prompt: r`Parmi les équations suivantes, lesquelles admettent exactement une solution dans $\mathbb{R}$ ?`, type: "multi", options: [r`$3x + 5 = 0$`, r`$0x - 2 = 0$`, r`$0x + 0 = 0$`, r`$-7x = 0$`], answer: { type: "multi", correct: [0, 3] }, difficulty: 3 },
    { title: r`Résoudre $\dfrac{3x - 1}{2} = \dfrac{x + 5}{4}$`, prompt: r`Résoudre dans $\mathbb{R}$ l'équation $\dfrac{3x - 1}{2} = \dfrac{x + 5}{4}$. Quelle est la solution ?`, type: "numeric", answer: { type: "numeric", value: 1.4 }, difficulty: 3 },
    { title: r`Rôle de la vérification`, prompt: r`Une fois une solution $x_0$ trouvée et vérifiée dans l'équation de départ, que peut-on dire de la vérification ?`, type: "qcm", options: [r`Elle prouve qu'il n'y a pas d'autre solution.`, r`Elle confirme que la valeur trouvée est solution, mais ne prouve pas l'unicité.`, r`Elle remplace la résolution de l'équation.`, r`Elle est inutile puisqu'on a utilisé des équivalences.`], answer: { type: "qcm", correct: [1] }, difficulty: 4 },
    { title: r`Résoudre $\dfrac{2x - 3}{5} = \dfrac{x + 1}{2} - 1$`, prompt: r`Résoudre dans $\mathbb{R}$ l'équation $\dfrac{2x - 3}{5} = \dfrac{x + 1}{2} - 1$. Quelle est la solution ?`, type: "numeric", answer: { type: "numeric", value: -1 }, difficulty: 4 },
    { title: r`Solutions de $3x - 1 = 3x + 2$`, prompt: r`L'équation $3x - 1 = 3x + 2$ admet-elle une unique solution dans $\mathbb{R}$ ? Répondre par « oui » ou par « non ».`, type: "short", answer: { type: "short", accepted: ["non"] }, difficulty: 4 },
    { title: r`À propos de $2x + 1 = 2x - 3$`, prompt: r`À propos de l'équation $2x + 1 = 2x - 3$ dans $\mathbb{R}$, quelles affirmations sont vraies ?`, type: "multi", options: [r`Elle équivaut à $1 = -3$.`, r`Son ensemble de solutions est $S = \varnothing$.`, r`Elle admet une unique solution $x = -3$.`, r`Elle est de la forme $ax + b = 0$ avec $a = 0$ et $b \neq 0$.`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 4 },
    { title: r`Résoudre $(2x - 1)(x + 3) = 2x^2 + 17$`, prompt: r`Résoudre dans $\mathbb{R}$ l'équation $(2x - 1)(x + 3) = 2x^2 + 17$. Quelle est la solution ?`, type: "numeric", answer: { type: "numeric", value: 4 }, difficulty: 4 },
  ],
  "2nde-equations-p1-s3": [
    { title: r`Première étape face à $(m - 5)x = m - 1$`, prompt: r`Pour résoudre dans $\mathbb{R}$ l'équation $(m - 5)x = m - 1$, où $m$ est un réel fixé, quelle est la première étape ?`, type: "qcm", options: [r`Étudier le signe de $m - 1$ pour décider du sens de l'inégalité.`, r`Discuter selon que le coefficient $m - 5$ de $x$ est nul ou non nul.`, r`Diviser directement les deux membres par $m - 5$.`, r`Remplacer $x$ par $0$ dans l'équation.`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Valeur interdite du paramètre dans $(m - 5)x = m - 1$`, prompt: r`Pour quelle valeur du réel $m$ le coefficient de $x$ dans l'équation $(m - 5)x = m - 1$ s'annule-t-il ?`, type: "numeric", answer: { type: "numeric", value: 5 }, difficulty: 1 },
    { title: r`Cas $m = 5$ dans $(m - 5)x = m - 1$`, prompt: r`Dans l'équation $(m - 5)x = m - 1$, si $m = 5$, l'équation admet-elle une solution dans $\mathbb{R}$ ? Répondre par « oui » ou par « non ».`, type: "short", answer: { type: "short", accepted: ["non"] }, difficulty: 1 },
    { title: r`Discussion de $(m - 5)x = m - 1$`, prompt: r`À propos de l'équation $(m - 5)x = m - 1$ dans $\mathbb{R}$ (où $m$ est un réel fixé), quelles affirmations sont vraies ?`, type: "multi", options: [r`Si $m \neq 5$, l'équation admet l'unique solution $x = \dfrac{m - 1}{m - 5}$.`, r`Si $m = 5$, l'équation devient $0x = 4$.`, r`Si $m = 5$, l'équation n'a aucune solution : $S = \varnothing$.`, r`On peut écrire $x = \dfrac{m - 1}{m - 5}$ sans aucune condition sur $m$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 1 },
    { title: r`Résoudre $(m - 5)x = m - 1$ pour $m = 7$`, prompt: r`Résoudre dans $\mathbb{R}$ l'équation $(m - 5)x = m - 1$ pour $m = 7$. Quelle est la solution ?`, type: "numeric", answer: { type: "numeric", value: 3 }, difficulty: 1 },
    { title: r`Solutions de $(m - 5)x = m - 1$ pour $m = 5$`, prompt: r`Pour $m = 5$, quel est l'ensemble des solutions dans $\mathbb{R}$ de l'équation $(m - 5)x = m - 1$ ?`, type: "qcm", options: [r`$S = \mathbb{R}$`, r`$S = \varnothing$`, r`$S = \{4\}$`, r`$S = \{5\}$`], answer: { type: "qcm", correct: [1] }, difficulty: 2 },
    { title: r`Résoudre $(m - 5)x = m - 1$ pour $m = 0$`, prompt: r`Résoudre dans $\mathbb{R}$ l'équation $(m - 5)x = m - 1$ pour $m = 0$. Quelle est la solution ?`, type: "numeric", answer: { type: "numeric", value: 0.2 }, difficulty: 2 },
    { title: r`Existence d'une solution pour $m = 3$`, prompt: r`Dans l'équation $(m - 5)x = m - 1$, si $m = 3$, l'équation admet-elle une unique solution ? Répondre par « oui » ou par « non ».`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 2 },
    { title: r`Valeurs de $m$ donnant une unique solution`, prompt: r`Pour quelles valeurs de $m$ l'équation $(m - 5)x = m - 1$ admet-elle une unique solution dans $\mathbb{R}$ ?`, type: "multi", options: [r`$m = 5$`, r`$m = 2$`, r`$m = 7$`, r`$m = 0$`], answer: { type: "multi", correct: [1, 2, 3] }, difficulty: 2 },
    { title: r`Résoudre $(m - 5)x = m - 1$ pour $m = 1$`, prompt: r`Résoudre dans $\mathbb{R}$ l'équation $(m - 5)x = m - 1$ pour $m = 1$. Quelle est la solution ?`, type: "numeric", answer: { type: "numeric", value: 0 }, difficulty: 2 },
    { title: r`Équation $(m - 2)x = m^2 - 4$ pour $m = 2$`, prompt: r`Pour $m = 2$, l'équation $(m - 2)x = m^2 - 4$ devient :`, type: "qcm", options: [r`$0x = 4$`, r`$2x = 0$`, r`$0x = 0$`, r`$0x = 8$`], answer: { type: "qcm", correct: [2] }, difficulty: 3 },
    { title: r`Résoudre $(m - 2)x = m^2 - 4$ pour $m = 3$`, prompt: r`Résoudre dans $\mathbb{R}$ l'équation $(m - 2)x = m^2 - 4$ pour $m = 3$. Quelle est la solution ?`, type: "numeric", answer: { type: "numeric", value: 5 }, difficulty: 3 },
    { title: r`Cas $m = 2$ de $(m - 2)x = m^2 - 4$`, prompt: r`Dans l'équation $(m - 2)x = m^2 - 4$, si $m = 2$, l'ensemble des solutions dans $\mathbb{R}$ est-il $\mathbb{R}$ ? Répondre par « oui » ou par « non ».`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 3 },
    { title: r`Discussion de $(m - 2)x = m^2 - 4$`, prompt: r`À propos de l'équation $(m - 2)x = m^2 - 4$ dans $\mathbb{R}$ (où $m$ est un réel fixé), quelles affirmations sont vraies ?`, type: "multi", options: [r`Si $m \neq 2$, l'unique solution est $x = \dfrac{m^2 - 4}{m - 2} = m + 2$.`, r`Si $m = 2$, tout réel est solution : $S = \mathbb{R}$.`, r`Si $m = 2$, l'équation n'a aucune solution : $S = \varnothing$.`, r`Si $m = 2$, l'équation devient $0x = 0$.`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 3 },
    { title: r`Résoudre $(2m - 3)x = m + 1$ pour $m = 2$`, prompt: r`Résoudre dans $\mathbb{R}$ l'équation $(2m - 3)x = m + 1$ pour $m = 2$. Quelle est la solution ?`, type: "numeric", answer: { type: "numeric", value: 3 }, difficulty: 3 },
    { title: r`Solutions de $(m - 1)x = m^2 - 1$ pour $m = 1$`, prompt: r`Pour $m = 1$, quel est l'ensemble des solutions dans $\mathbb{R}$ de l'équation $(m - 1)x = m^2 - 1$ ?`, type: "qcm", options: [r`$S = \varnothing$`, r`$S = \{0\}$`, r`$S = \{1\}$`, r`$S = \mathbb{R}$`], answer: { type: "qcm", correct: [3] }, difficulty: 4 },
    { title: r`Résoudre $(m - 1)x = m^2 - 1$ pour $m = 3$`, prompt: r`Résoudre dans $\mathbb{R}$ l'équation $(m - 1)x = m^2 - 1$ pour $m = 3$. Quelle est la solution ?`, type: "numeric", answer: { type: "numeric", value: 4 }, difficulty: 4 },
    { title: r`Cas $m = 4$ de $(m - 4)x = 2m - 8$`, prompt: r`Dans l'équation $(m - 4)x = 2m - 8$, si $m = 4$, l'ensemble des solutions dans $\mathbb{R}$ est-il $\mathbb{R}$ ? Répondre par « oui » ou par « non ».`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 4 },
    { title: r`Discussion de $(m - 4)x = 2m - 8$`, prompt: r`À propos de l'équation $(m - 4)x = 2m - 8$ dans $\mathbb{R}$ (où $m$ est un réel fixé), quelles affirmations sont vraies ?`, type: "multi", options: [r`Si $m \neq 4$, l'unique solution est $x = \dfrac{2m - 8}{m - 4} = 2$.`, r`Si $m = 4$, l'équation devient $0x = 0$.`, r`Si $m = 4$, tout réel est solution : $S = \mathbb{R}$.`, r`Si $m = 4$, l'équation n'a aucune solution : $S = \varnothing$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 4 },
    { title: r`Équation $(m + 3)x = 5$ sans solution`, prompt: r`Pour quelle valeur du réel $m$ l'équation $(m + 3)x = 5$ n'admet-elle aucune solution dans $\mathbb{R}$ ?`, type: "numeric", answer: { type: "numeric", value: -3 }, difficulty: 4 },
  ],
  "2nde-equations-p2-s0": [
    { title: r`Résoudre une équation avec parenthèses`, prompt: r`Quelle est la solution de l'équation $2(x+3)=10$ ?`, type: "qcm", options: [r`$x=5$`, r`$x=8$`, r`$x=2$`, r`$x=-2$`], answer: { type: "qcm", correct: [2] }, difficulty: 1 },
    { title: r`Rassembler les termes en $x$`, prompt: r`Résoudre l'équation $3(x-1)=x+5$.`, type: "numeric", answer: { type: "numeric", value: 4 }, difficulty: 1 },
    { title: r`Équation linéaire simple`, prompt: r`Résoudre l'équation $5x-2=3x+8$.`, type: "expression", answer: { type: "expression", expected: "5", variable: "x" }, difficulty: 1 },
    { title: r`Vérifier une solution`, prompt: r`Le nombre $x=3$ est-il solution de l'équation $4x-5=7$ ? Répondre oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 1 },
    { title: r`Reconnaître les équations ayant pour solution 2`, prompt: r`Lesquelles des équations suivantes ont pour solution $x=2$ ?`, type: "multi", options: [r`$3x-1=5$`, r`$2x+4=0$`, r`$5x-6=4$`, r`$x+7=10$`], answer: { type: "multi", correct: [0, 2] }, difficulty: 1 },
    { title: r`Développer puis résoudre`, prompt: r`Résoudre l'équation $4(x-2)-3(x+1)=2$.`, type: "numeric", answer: { type: "numeric", value: 13 }, difficulty: 2 },
    { title: r`Équation avec deux fractions`, prompt: r`Résoudre l'équation $\dfrac{x+1}{2}-\dfrac{x-3}{3}=2$.`, type: "expression", answer: { type: "expression", expected: "3", variable: "x" }, difficulty: 2 },
    { title: r`Développer des deux côtés`, prompt: r`Quelle est la solution de l'équation $5(x+2)=3x+16$ ?`, type: "qcm", options: [r`$x=13$`, r`$x=3$`, r`$x=-3$`, r`$x=6$`], answer: { type: "qcm", correct: [1] }, difficulty: 2 },
    { title: r`Tester une valeur négative`, prompt: r`Le nombre $x=-2$ est-il solution de l'équation $3(x+4)=2x+10$ ? Répondre oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 2 },
    { title: r`Reconnaître les équations ayant pour solution $-1$`, prompt: r`Lesquelles des équations suivantes ont pour solution $x=-1$ ?`, type: "multi", options: [r`$2x+3=1$`, r`$4x+1=-3$`, r`$3x-2=-5$`, r`$5x+2=3$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 2 },
    { title: r`Égalité de deux quotients`, prompt: r`Résoudre l'équation $\dfrac{2x-1}{3}=\dfrac{x+2}{4}$.`, type: "expression", answer: { type: "expression", expected: "2", variable: "x" }, difficulty: 3 },
    { title: r`Somme de deux fractions`, prompt: r`Quelle est la solution de l'équation $\dfrac{x+1}{2}+\dfrac{x-1}{3}=2$ ?`, type: "qcm", options: [r`$x=\dfrac{13}{5}$`, r`$x=1$`, r`$x=\dfrac{11}{5}$`, r`$x=\dfrac{11}{6}$`], answer: { type: "qcm", correct: [2] }, difficulty: 3 },
    { title: r`Les termes en $x$ s'éliminent d'un côté`, prompt: r`Résoudre l'équation $3(2x-1)-2(3x+4)=5x-16$.`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 3 },
    { title: r`Trois fractions`, prompt: r`Résoudre l'équation $\dfrac{x-2}{3}-\dfrac{2x+1}{5}=\dfrac{x}{15}$.`, type: "expression", answer: { type: "expression", expected: "-13/2", variable: "x" }, difficulty: 3 },
    { title: r`Reconnaître les équations ayant pour solution $2/3$`, prompt: r`Lesquelles des équations suivantes ont pour solution $x=\dfrac{2}{3}$ ?`, type: "multi", options: [r`$3x=2$`, r`$6x-4=0$`, r`$2x+3=5$`, r`$9x-6=0$`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 3 },
    { title: r`Équation avec trois quotients`, prompt: r`Résoudre l'équation $\dfrac{3x-1}{4}-\dfrac{2x+3}{5}=\dfrac{x-2}{10}$.`, type: "expression", answer: { type: "expression", expected: "13/5", variable: "x" }, difficulty: 4 },
    { title: r`Équation avec des nombres décimaux`, prompt: r`Quelle est la solution de l'équation $0{,}5(x-3)+0{,}25(x+1)=1$ ?`, type: "qcm", options: [r`$x=1$`, r`$x=\dfrac{7}{3}$`, r`$x=-3$`, r`$x=3$`], answer: { type: "qcm", correct: [3] }, difficulty: 4 },
    { title: r`Équation avec un quotient en $x$`, prompt: r`Résoudre l'équation $\dfrac{2(x-3)}{3}-\dfrac{x+1}{2}=\dfrac{x}{3}-1$.`, type: "numeric", answer: { type: "numeric", value: -9 }, difficulty: 4 },
    { title: r`Vérifier une solution fractionnaire`, prompt: r`Le nombre $x=16$ est-il solution de l'équation $\dfrac{2(x-1)}{3}=\dfrac{x+4}{2}$ ? Répondre oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 4 },
    { title: r`Reconnaître les équations ayant pour solution $-3/2$`, prompt: r`Lesquelles des équations suivantes ont pour solution $x=-\dfrac{3}{2}$ ?`, type: "multi", options: [r`$2x+3=0$`, r`$4x+6=0$`, r`$3x-2=0$`, r`$-2x-3=0$`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 4 },
  ],
  "2nde-equations-p2-s1": [
    { title: r`Une identité qui donne $\mathbb{R}$`, prompt: r`Quel est l'ensemble des solutions de l'équation $(x+2)^2=x^2+4x+4$ ?`, type: "qcm", options: [r`$S=\{0\}$`, r`$S=\mathbb{R}$`, r`$S=\varnothing$`, r`$S=\{-2\}$`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Reconnaître une identité`, prompt: r`L'équation $(x+3)^2=x^2+6x+9$ est-elle vérifiée pour tout réel $x$ ? Répondre oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 1 },
    { title: r`Une équation impossible`, prompt: r`L'équation $(x+1)^2=x^2+2x+5$ admet-elle au moins une solution réelle ? Répondre oui ou non.`, type: "short", answer: { type: "short", accepted: ["non"] }, difficulty: 1 },
    { title: r`Repérer les identités`, prompt: r`Parmi les équations suivantes, lesquelles ont pour ensemble de solutions $\mathbb{R}$ ?`, type: "multi", options: [r`$(x+1)^2=x^2+2x+1$`, r`$(x-2)^2=x^2-4x+4$`, r`$(x+3)^2=x^2+9$`, r`$(x-1)(x+1)=x^2-1$`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 1 },
    { title: r`Le terme en $x^2$ s'annule`, prompt: r`Résoudre l'équation $(x+4)^2=x^2+9x+7$.`, type: "numeric", answer: { type: "numeric", value: 9 }, difficulty: 1 },
    { title: r`Une équation qui redevient linéaire`, prompt: r`Quelle est la solution de l'équation $(x-3)^2=x^2-5x+2$ ?`, type: "qcm", options: [r`$x=-7$`, r`$x=1$`, r`$x=7$`, r`Aucune solution`], answer: { type: "qcm", correct: [2] }, difficulty: 2 },
    { title: r`Développer puis réduire`, prompt: r`Résoudre l'équation $(x+5)^2=x^2+11x-3$.`, type: "numeric", answer: { type: "numeric", value: 28 }, difficulty: 2 },
    { title: r`Vérifier une identité avec un signe moins`, prompt: r`L'équation $(x-1)^2=x^2-2x+1$ est-elle vérifiée pour tout réel $x$ ? Répondre oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 2 },
    { title: r`Repérer les équations sans solution`, prompt: r`Parmi les équations suivantes, lesquelles n'ont aucune solution réelle ?`, type: "multi", options: [r`$(x+2)^2=x^2+4x+5$`, r`$(x-1)^2=x^2-2x+1$`, r`$(x+3)^2=x^2+6x+10$`, r`$(x+4)^2=x^2+8x+16$`], answer: { type: "multi", correct: [0, 2] }, difficulty: 2 },
    { title: r`Produit de deux binômes`, prompt: r`Résoudre l'équation $(x+2)(x+3)=x^2+6x+2$.`, type: "expression", answer: { type: "expression", expected: "4", variable: "x" }, difficulty: 2 },
    { title: r`Carré d'une somme à coefficients`, prompt: r`Quelle est la solution de l'équation $(2x+1)^2=4x^2+5x-3$ ?`, type: "qcm", options: [r`$x=-4$`, r`$x=4$`, r`$x=2$`, r`Aucune solution`], answer: { type: "qcm", correct: [1] }, difficulty: 3 },
    { title: r`Élimination de $9x^2$`, prompt: r`Résoudre l'équation $(3x-2)^2=9x^2-5x+18$.`, type: "numeric", answer: { type: "numeric", value: -2 }, difficulty: 3 },
    { title: r`Une infinité de solutions`, prompt: r`L'équation $(2x-3)^2=4x^2-12x+9$ a-t-elle une infinité de solutions réelles ? Répondre oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 3 },
    { title: r`Repérer les équations à solution unique`, prompt: r`Parmi les équations suivantes, lesquelles ont exactement une solution réelle ?`, type: "multi", options: [r`$(x+1)^2=x^2+3x+2$`, r`$(x-2)^2=x^2-4x+4$`, r`$(x+3)^2=x^2+7x+5$`, r`$(x+1)(x+2)=x^2+3x+2$`], answer: { type: "multi", correct: [0, 2] }, difficulty: 3 },
    { title: r`Encore un produit de binômes`, prompt: r`Résoudre l'équation $(x+3)(x-2)=x^2+3x-10$.`, type: "expression", answer: { type: "expression", expected: "2", variable: "x" }, difficulty: 3 },
    { title: r`Somme de deux carrés`, prompt: r`Quelle est la solution de l'équation $(x+1)^2+(x-1)^2=2x^2+4x-2$ ?`, type: "qcm", options: [r`$x=-1$`, r`$x=0$`, r`$S=\mathbb{R}$`, r`$x=1$`], answer: { type: "qcm", correct: [3] }, difficulty: 4 },
    { title: r`Différence de deux carrés`, prompt: r`Résoudre l'équation $(2x-1)^2-(x+2)^2=3x^2-7x+5$.`, type: "numeric", answer: { type: "numeric", value: -8 }, difficulty: 4 },
    { title: r`Vérifier une identité`, prompt: r`L'équation $(x+2)^2-(x-2)^2=8x$ est-elle vérifiée pour tout réel $x$ ? Répondre oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 4 },
    { title: r`Repérer les équations sans solution`, prompt: r`Parmi les équations suivantes, lesquelles ont pour ensemble de solutions $\varnothing$ ?`, type: "multi", options: [r`$(x+1)^2=x^2+2x+3$`, r`$(x-2)^2=x^2-4x+4$`, r`$(2x+1)^2=4x^2+4x+2$`, r`$(x+3)(x-3)=x^2-9$`], answer: { type: "multi", correct: [0, 2] }, difficulty: 4 },
    { title: r`Différence de carrés à coefficients`, prompt: r`Résoudre l'équation $(2x+3)^2-(2x-1)^2=8x+12$.`, type: "expression", answer: { type: "expression", expected: "1/2", variable: "x" }, difficulty: 4 },
  ],
  "2nde-equations-p2-s2": [
    { title: r`Ne pas diviser par $x$`, prompt: r`Quel est l'ensemble des solutions de l'équation $x^2=3x$ ?`, type: "qcm", options: [r`$S=\{3\}$`, r`$S=\{0\,;\,3\}$`, r`$S=\{0\}$`, r`$S=\{-3\,;\,3\}$`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Plus grande solution de $x^2=5x$`, prompt: r`Résoudre l'équation $x^2=5x$. Quelle est sa plus grande solution ?`, type: "numeric", answer: { type: "numeric", value: 5 }, difficulty: 1 },
    { title: r`Peut-on diviser par $x$ ?`, prompt: r`Pour résoudre l'équation $x^2=4x$, peut-on diviser les deux membres par $x$ sans perdre de solution ? Répondre oui ou non.`, type: "short", answer: { type: "short", accepted: ["non"] }, difficulty: 1 },
    { title: r`Produit de facteurs nul`, prompt: r`Lesquelles des valeurs suivantes sont solutions de l'équation $(x-2)(x+5)=0$ ?`, type: "multi", options: [r`$x=2$`, r`$x=-5$`, r`$x=5$`, r`$x=-2$`], answer: { type: "multi", correct: [0, 1] }, difficulty: 1 },
    { title: r`Somme des solutions d'un produit nul`, prompt: r`Résoudre l'équation $(x-1)(x+4)=0$. Quelle est la somme de ses solutions ?`, type: "numeric", answer: { type: "numeric", value: -3 }, difficulty: 1 },
    { title: r`Factoriser par le facteur commun`, prompt: r`Quel est l'ensemble des solutions de l'équation $(x-1)(x-3)=(x-1)(2x+5)$ ?`, type: "qcm", options: [r`$S=\{1\}$`, r`$S=\{-8\}$`, r`$S=\{-8\,;\,1\}$`, r`$S=\varnothing$`], answer: { type: "qcm", correct: [2] }, difficulty: 2 },
    { title: r`Somme des solutions après factorisation`, prompt: r`Résoudre l'équation $(x+2)(x-1)=(x+2)(2x-3)$. Quelle est la somme de ses solutions ?`, type: "numeric", answer: { type: "numeric", value: 0 }, difficulty: 2 },
    { title: r`Tester la valeur qui annule le facteur commun`, prompt: r`Dans l'équation $(x-3)(x+1)=(x-3)(2x-4)$, le nombre $x=3$ est-il solution ? Répondre oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 2 },
    { title: r`Solutions de $x^3=x$`, prompt: r`Lesquelles des valeurs suivantes sont solutions de l'équation $x^3=x$ ?`, type: "multi", options: [r`$x=0$`, r`$x=1$`, r`$x=-1$`, r`$x=2$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 2 },
    { title: r`Solution non nulle de $x^2=7x$`, prompt: r`Résoudre l'équation $x^2=7x$. Donner sa solution non nulle.`, type: "expression", answer: { type: "expression", expected: "7", variable: "x" }, difficulty: 2 },
    { title: r`Solutions de $x^3=4x$`, prompt: r`Quel est l'ensemble des solutions de l'équation $x^3=4x$ ?`, type: "qcm", options: [r`$S=\{-2\,;\,0\,;\,2\}$`, r`$S=\{-2\,;\,2\}$`, r`$S=\{0\,;\,2\}$`, r`$S=\{0\,;\,4\}$`], answer: { type: "qcm", correct: [0] }, difficulty: 3 },
    { title: r`Nombre de solutions de $x^3=9x$`, prompt: r`Combien l'équation $x^3=9x$ admet-elle de solutions réelles ?`, type: "numeric", answer: { type: "numeric", value: 3 }, difficulty: 3 },
    { title: r`Division par $x$ et perte de solution`, prompt: r`En divisant les deux membres de l'équation $x^3=x$ par $x$, obtient-on toutes les solutions ? Répondre oui ou non.`, type: "short", answer: { type: "short", accepted: ["non"] }, difficulty: 3 },
    { title: r`Produit de trois facteurs nul`, prompt: r`Lesquelles des valeurs suivantes sont solutions de l'équation $(x-1)(x+2)(x-3)=0$ ?`, type: "multi", options: [r`$x=1$`, r`$x=-2$`, r`$x=3$`, r`$x=-3$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 3 },
    { title: r`Plus grande solution après factorisation`, prompt: r`Résoudre l'équation $(x+1)(x-4)=(x+1)(2x-1)$. Donner sa plus grande solution.`, type: "expression", answer: { type: "expression", expected: "-1", variable: "x" }, difficulty: 3 },
    { title: r`Un facteur commun qui s'annule`, prompt: r`Quel est l'ensemble des solutions de l'équation $(x-2)(x+1)=(x-2)(3x-4)$ ?`, type: "qcm", options: [r`$S=\{2\}$`, r`$S=\left\{\dfrac{5}{2}\right\}$`, r`$S=\left\{2\,;\,\dfrac{5}{2}\right\}$`, r`$S=\left\{-2\,;\,\dfrac{5}{2}\right\}$`], answer: { type: "qcm", correct: [2] }, difficulty: 4 },
    { title: r`Somme des carrés des solutions`, prompt: r`Résoudre l'équation $x^3=16x$. Quelle est la somme des carrés de ses solutions ?`, type: "numeric", answer: { type: "numeric", value: 32 }, difficulty: 4 },
    { title: r`Tester la valeur interdite à la division`, prompt: r`Dans l'équation $(x-1)(x+2)=(x-1)(x+5)$, le nombre $x=1$ est-il solution ? Répondre oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 4 },
    { title: r`Repérer les équations à deux solutions`, prompt: r`Parmi les équations suivantes, lesquelles ont exactement deux solutions réelles ?`, type: "multi", options: [r`$x^2=5x$`, r`$x^3=x$`, r`$(x-2)(x+3)=0$`, r`$(x-1)^2=0$`], answer: { type: "multi", correct: [0, 2] }, difficulty: 4 },
    { title: r`Une solution unique malgré un facteur commun`, prompt: r`Résoudre l'équation $(2x-1)(x+3)=(2x-1)(x-2)$. Donner son unique solution.`, type: "expression", answer: { type: "expression", expected: "1/2", variable: "x" }, difficulty: 4 },
  ],
  "2nde-equations-p3-s0": [
    { title: r`Énoncé du théorème du produit nul`, prompt: r`Pour tous réels $A$ et $B$, l'équation $A \times B = 0$ équivaut à :`, type: "qcm", options: [r`$A=0$ et $B=0$`, r`$A=0$ ou $B=0$`, r`$A=0$ seulement`, r`$A+B=0$`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Résoudre $(x-2)(x+5)=0$`, prompt: r`L'équation $(x-2)(x+5)=0$ a deux solutions. Quelle est la plus petite ?`, type: "numeric", answer: { type: "numeric", value: -5 }, difficulty: 1 },
    { title: r`Un facteur nul annule le produit`, prompt: r`Si $A=0$, a-t-on $A \times B=0$ pour tout réel $B$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 1 },
    { title: r`Solutions de $(x-1)(x+3)=0$`, prompt: r`L'ensemble des solutions de l'équation $(x-1)(x+3)=0$ est :`, type: "qcm", options: [r`$\{-1\,;\,3\}$`, r`$\{1\,;\,3\}$`, r`$\{1\,;\,-3\}$`, r`$\{-3\}$`], answer: { type: "qcm", correct: [2] }, difficulty: 1 },
    { title: r`Somme des solutions de $(2x-4)(x+1)=0$`, prompt: r`L'équation $(2x-4)(x+1)=0$ a deux solutions. Quelle est leur somme ?`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 1 },
    { title: r`Solutions de $(x+4)(x-4)(x+1)=0$`, prompt: r`L'ensemble des solutions de l'équation $(x+4)(x-4)(x+1)=0$ est :`, type: "qcm", options: [r`$\{-4\,;\,4\}$`, r`$\{-1\,;\,4\}$`, r`$\{4\,;\,-4\,;\,1\}$`, r`$\{-4\,;\,4\,;\,-1\}$`], answer: { type: "qcm", correct: [3] }, difficulty: 2 },
    { title: r`Résoudre $(x-3)^2=0$`, prompt: r`Quelle est la solution de l'équation $(x-3)^2=0$ ?`, type: "numeric", answer: { type: "numeric", value: 3 }, difficulty: 2 },
    { title: r`Vérifier une solution`, prompt: r`Le réel $2$ est-il solution de l'équation $(x-1)(x-2)=0$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 2 },
    { title: r`Équations ayant $x=3$ pour solution`, prompt: r`Lesquelles de ces équations ont $x=3$ pour solution ?`, type: "multi", options: [r`$(x-3)(x+2)=0$`, r`$(x+3)(x-1)=0$`, r`$(2x-6)(x+5)=0$`, r`$(x-3)(x^2+1)=0$`], answer: { type: "multi", correct: [0, 2, 3] }, difficulty: 2 },
    { title: r`Solution non nulle de $x(3x+12)=0$`, prompt: r`L'équation $x(3x+12)=0$ a deux solutions. Quelle est la solution non nulle ?`, type: "numeric", answer: { type: "numeric", value: -4 }, difficulty: 2 },
    { title: r`Résoudre $(3x-2)(x^2+1)=0$`, prompt: r`L'ensemble des solutions de l'équation $(3x-2)(x^2+1)=0$ est :`, type: "qcm", options: [r`$\left\{\dfrac{2}{3}\,;\,-1\,;\,1\right\}$`, r`$\left\{\dfrac{2}{3}\right\}$`, r`$\left\{-\dfrac{2}{3}\right\}$`, r`$\varnothing$`], answer: { type: "qcm", correct: [1] }, difficulty: 3 },
    { title: r`Somme des solutions de $(x-1)(x+2)(x-3)=0$`, prompt: r`L'équation $(x-1)(x+2)(x-3)=0$ a trois solutions. Quelle est leur somme ?`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 3 },
    { title: r`Produit nul à trois facteurs`, prompt: r`Si $A \times B \times C=0$ pour des réels $A$, $B$ et $C$, peut-on conclure que $A=0$ ou $B=0$ ou $C=0$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 3 },
    { title: r`Résoudre $(x^2-4)(x+3)=0$`, prompt: r`L'ensemble des solutions de l'équation $(x^2-4)(x+3)=0$ est :`, type: "qcm", options: [r`$\{-2\,;\,2\}$`, r`$\{-3\,;\,-2\,;\,2\}$`, r`$\{-3\,;\,2\}$`, r`$\{-3\,;\,-2\,;\,3\}$`], answer: { type: "qcm", correct: [1] }, difficulty: 3 },
    { title: r`Nombre de solutions de $(x-1)(x^2+4)=0$`, prompt: r`Combien de solutions réelles l'équation $(x-1)(x^2+4)=0$ possède-t-elle ?`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 3 },
    { title: r`Plus grande solution de $(x-1)(x+2)(2x-3)=0$`, prompt: r`L'équation $(x-1)(x+2)(2x-3)=0$ a trois solutions. Quelle est la plus grande ?`, type: "numeric", answer: { type: "numeric", value: 1.5 }, difficulty: 4 },
    { title: r`Résoudre $(x^2-1)(x+2)(x-4)=0$`, prompt: r`L'ensemble des solutions de l'équation $(x^2-1)(x+2)(x-4)=0$ est :`, type: "qcm", options: [r`$\{-2\,;\,-1\,;\,1\,;\,4\}$`, r`$\{-1\,;\,1\,;\,4\}$`, r`$\{-2\,;\,-1\,;\,1\}$`, r`$\{-2\,;\,1\,;\,4\}$`], answer: { type: "qcm", correct: [0] }, difficulty: 4 },
    { title: r`Paramètre pour deux solutions distinctes`, prompt: r`Soit $m$ un réel. L'équation $(x-2)(x+m)=0$ admet exactement deux solutions distinctes. Quelle valeur de $m$ est à exclure ?`, type: "numeric", answer: { type: "numeric", value: -2 }, difficulty: 4 },
    { title: r`Équations à exactement deux solutions distinctes`, prompt: r`Lesquelles de ces équations ont exactement deux solutions réelles distinctes ?`, type: "multi", options: [r`$(x-3)(x+5)=0$`, r`$(x-3)(x^2+1)=0$`, r`$(x-3)^2=0$`, r`$x(x-4)(x^2+1)=0$`], answer: { type: "multi", correct: [0, 3] }, difficulty: 4 },
    { title: r`Somme de quatre solutions`, prompt: r`L'équation $(x-1)(x-2)(x-3)(x-4)=0$ a quatre solutions. Quelle est leur somme ?`, type: "numeric", answer: { type: "numeric", value: 10 }, difficulty: 4 },
  ],
  "2nde-equations-p3-s1": [
    { title: r`Objectif d'une résolution par produit nul`, prompt: r`Pour résoudre une équation avec la règle du produit nul, il faut d'abord obtenir :`, type: "qcm", options: [r`une somme égale à $0$`, r`un produit égal à $0$`, r`un produit égal à $2$`, r`un quotient égal à $0$`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Résoudre $x^2-5x=0$`, prompt: r`L'équation $x^2-5x=0$ a deux solutions. Quelle est la plus grande ?`, type: "numeric", answer: { type: "numeric", value: 5 }, difficulty: 1 },
    { title: r`Produit égal à $2$`, prompt: r`Peut-on affirmer que si $A \times B=2$, alors $A=2$ ou $B=2$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["non"] }, difficulty: 1 },
    { title: r`Factoriser $x^2+3x=0$`, prompt: r`L'équation $x^2+3x=0$ équivaut à :`, type: "qcm", options: [r`$x(x+3)=0$`, r`$(x+3)^2=0$`, r`$x=0$`, r`$x(x+3)=3$`], answer: { type: "qcm", correct: [0] }, difficulty: 1 },
    { title: r`Résoudre $2x^2+6x=0$`, prompt: r`L'équation $2x^2+6x=0$ a deux solutions. Quelle est la plus petite ?`, type: "numeric", answer: { type: "numeric", value: -3 }, difficulty: 1 },
    { title: r`Appliquer le produit nul à $(x-1)(x+2)=0$`, prompt: r`Pour résoudre l'équation $(x-1)(x+2)=0$, on peut écrire :`, type: "qcm", options: [r`$x-1=0$ ou $x+2=0$`, r`$x-1=0$ et $x+2=0$`, r`$x-1=0$ seulement`, r`$x-1+x+2=0$`], answer: { type: "qcm", correct: [0] }, difficulty: 2 },
    { title: r`Résoudre $x^2-9=0$`, prompt: r`L'équation $x^2-9=0$ a deux solutions. Quelle est la solution positive ?`, type: "numeric", answer: { type: "numeric", value: 3 }, difficulty: 2 },
    { title: r`Vérifier une factorisation`, prompt: r`L'équation $x^2-4x=0$ équivaut-elle à $x(x-4)=0$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 2 },
    { title: r`Reconnaître la forme produit nul`, prompt: r`Lesquelles de ces équations sont déjà écrites sous la forme d'un produit égal à zéro ?`, type: "multi", options: [r`$(x-1)(x+2)=0$`, r`$x^2-3x=0$`, r`$x(2x-5)=0$`, r`$(x+1)(x-1)=1$`], answer: { type: "multi", correct: [0, 2] }, difficulty: 2 },
    { title: r`Somme des solutions de $3x^2-12x=0$`, prompt: r`L'équation $3x^2-12x=0$ a deux solutions. Quelle est leur somme ?`, type: "numeric", answer: { type: "numeric", value: 4 }, difficulty: 2 },
    { title: r`Résoudre $(x-1)(x+3)=x+3$`, prompt: r`L'équation $(x-1)(x+3)=x+3$ équivaut à :`, type: "qcm", options: [r`$(x+3)(x-2)=0$`, r`$(x+3)(x+4)=0$`, r`$(x+3)(x-1)=0$`, r`$(x-2)(x+3)=2$`], answer: { type: "qcm", correct: [0] }, difficulty: 3 },
    { title: r`Somme des solutions de $(2x-1)(x+4)=0$`, prompt: r`L'équation $(2x-1)(x+4)=0$ a deux solutions. Quelle est leur somme ?`, type: "numeric", answer: { type: "numeric", value: -3.5 }, difficulty: 3 },
    { title: r`Division par $x$ et perte de solution`, prompt: r`Pour résoudre $x^2=5x$, peut-on diviser les deux membres par $x$ sans discussion ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["non"] }, difficulty: 3 },
    { title: r`Solutions de $x^2=3x$`, prompt: r`L'ensemble des solutions de l'équation $x^2=3x$ est :`, type: "qcm", options: [r`$\{3\}$`, r`$\{0\}$`, r`$\{0\,;\,-3\}$`, r`$\{0\,;\,3\}$`], answer: { type: "qcm", correct: [3] }, difficulty: 3 },
    { title: r`Résoudre $x^2+7x=0$`, prompt: r`L'équation $x^2+7x=0$ a deux solutions. Quelle est la solution non nulle ?`, type: "numeric", answer: { type: "numeric", value: -7 }, difficulty: 3 },
    { title: r`Nombre de solutions de $x^3-4x=0$`, prompt: r`Combien de solutions réelles l'équation $x^3-4x=0$ possède-t-elle ?`, type: "numeric", answer: { type: "numeric", value: 3 }, difficulty: 4 },
    { title: r`Résoudre $(x+1)(x-2)=(x+1)(2x-3)$`, prompt: r`L'ensemble des solutions de l'équation $(x+1)(x-2)=(x+1)(2x-3)$ est :`, type: "qcm", options: [r`$\{-1\,;\,3\}$`, r`$\{1\}$`, r`$\{-1\,;\,1\}$`, r`$\{0\,;\,1\}$`], answer: { type: "qcm", correct: [2] }, difficulty: 4 },
    { title: r`Résoudre $(x-2)^2=(x-2)(x+5)$`, prompt: r`L'équation $(x-2)^2=(x-2)(x+5)$ admet une seule solution. Quelle est cette solution ?`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 4 },
    { title: r`Équations de solutions $\{0\,;\,4\}$`, prompt: r`Lesquelles de ces équations ont pour ensemble de solutions $\{0\,;\,4\}$ ?`, type: "multi", options: [r`$x^2-4x=0$`, r`$x(x+4)=0$`, r`$x^2=4x$`, r`$(x-4)(x+1)=0$`], answer: { type: "multi", correct: [0, 2] }, difficulty: 4 },
    { title: r`Somme des solutions de $(x^2-4)(x+1)=0$`, prompt: r`L'équation $(x^2-4)(x+1)=0$ a trois solutions. Quelle est leur somme ?`, type: "numeric", answer: { type: "numeric", value: -1 }, difficulty: 4 },
  ],
  "2nde-equations-p3-s2": [
    { title: r`Équation équivalente à $(x-1)(x-2)=2$`, prompt: r`L'équation $(x-1)(x-2)=2$ équivaut à :`, type: "qcm", options: [r`$x-1=0$ ou $x-2=0$`, r`$x^2-3x=0$`, r`$x=1$ ou $x=2$`, r`$x^2-3x=4$`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Plus petite solution de $(x-1)(x-2)=2$`, prompt: r`L'équation $(x-1)(x-2)=2$ a deux solutions. Quelle est la plus petite ?`, type: "numeric", answer: { type: "numeric", value: 0 }, difficulty: 1 },
    { title: r`Fausse équivalence du contre-exemple`, prompt: r`Peut-on affirmer que $(x-1)(x-2)=2$ équivaut à « $x-1=2$ ou $x-2=2$ » ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["non"] }, difficulty: 1 },
    { title: r`Que déduire de $A \times B=2$ ?`, prompt: r`Si deux réels $A$ et $B$ vérifient $A \times B=2$, que peut-on affirmer ?`, type: "qcm", options: [r`$A$ et $B$ sont non nuls`, r`$A=2$ ou $B=2$`, r`$A=0$ ou $B=2$`, r`$A$ et $B$ sont égaux`], answer: { type: "qcm", correct: [0] }, difficulty: 1 },
    { title: r`Plus petite solution de $(x+1)(x-2)=4$`, prompt: r`L'équation $(x+1)(x-2)=4$ a deux solutions. Quelle est la plus petite ?`, type: "numeric", answer: { type: "numeric", value: -2 }, difficulty: 1 },
    { title: r`Ensemble des solutions de $(x-1)(x-2)=2$`, prompt: r`L'ensemble des solutions de l'équation $(x-1)(x-2)=2$ est :`, type: "qcm", options: [r`$\{1\,;\,2\}$`, r`$\{0\,;\,3\}$`, r`$\{2\,;\,3\}$`, r`$\{-1\,;\,3\}$`], answer: { type: "qcm", correct: [1] }, difficulty: 2 },
    { title: r`Somme des solutions de $(x+2)(x-1)=4$`, prompt: r`L'équation $(x+2)(x-1)=4$ a deux solutions. Quelle est leur somme ?`, type: "numeric", answer: { type: "numeric", value: -1 }, difficulty: 2 },
    { title: r`Vérifier $x=2$ dans $(x-1)(x-2)=2$`, prompt: r`Le réel $2$ est-il solution de l'équation $(x-1)(x-2)=2$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["non"] }, difficulty: 2 },
    { title: r`Équations de solutions $0$ et $3$`, prompt: r`Lesquelles de ces équations ont pour solutions $0$ et $3$ ?`, type: "multi", options: [r`$(x-1)(x-2)=2$`, r`$x^2-3x=0$`, r`$x(x-3)=2$`, r`$(x-3)(x-1)=2$`], answer: { type: "multi", correct: [0, 1] }, difficulty: 2 },
    { title: r`Écart entre les deux solutions`, prompt: r`L'équation $(x-1)(x-2)=2$ a deux solutions. Quelle est la différence entre la plus grande et la plus petite ?`, type: "numeric", answer: { type: "numeric", value: 3 }, difficulty: 2 },
    { title: r`Transformation correcte de $(x-1)(x-2)=2$`, prompt: r`Pour résoudre l'équation $(x-1)(x-2)=2$, quelle transformation est correcte ?`, type: "qcm", options: [r`$(x-1)(x-2)-2=0 \iff x^2-3x=0$`, r`$(x-1)(x-2)=0 \iff x=1$ ou $x=2$`, r`$x-1=2$ ou $x-2=2$`, r`$(x-1)(x-2)-2=0 \iff x^2-3x+4=0$`], answer: { type: "qcm", correct: [0] }, difficulty: 3 },
    { title: r`Plus grande solution de $(x-2)(x+3)=6$`, prompt: r`L'équation $(x-2)(x+3)=6$ a deux solutions. Quelle est la plus grande ?`, type: "numeric", answer: { type: "numeric", value: 3 }, difficulty: 3 },
    { title: r`Vérifier $x=0$ dans $(2x-1)(x+2)=2$`, prompt: r`Le réel $0$ est-il solution de l'équation $(2x-1)(x+2)=2$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["non"] }, difficulty: 3 },
    { title: r`Ensemble des solutions de $(x-2)(x+1)=4$`, prompt: r`L'ensemble des solutions de l'équation $(x-2)(x+1)=4$ est :`, type: "qcm", options: [r`$\{-1\,;\,2\}$`, r`$\{-3\,;\,2\}$`, r`$\{2\,;\,3\}$`, r`$\{-2\,;\,3\}$`], answer: { type: "qcm", correct: [3] }, difficulty: 3 },
    { title: r`Somme des solutions de $(x+4)(x-1)=6$`, prompt: r`L'équation $(x+4)(x-1)=6$ a deux solutions. Quelle est leur somme ?`, type: "numeric", answer: { type: "numeric", value: -3 }, difficulty: 3 },
    { title: r`Ensemble des solutions de $(2x-1)(x+3)=x+3$`, prompt: r`L'ensemble des solutions de l'équation $(2x-1)(x+3)=x+3$ est :`, type: "qcm", options: [r`$\{1\}$`, r`$\{3\,;\,-1\}$`, r`$\{-3\,;\,1\}$`, r`$\{-3\,;\,-1\}$`], answer: { type: "qcm", correct: [2] }, difficulty: 4 },
    { title: r`Plus petite solution de $(x-2)(x+1)=10$`, prompt: r`L'équation $(x-2)(x+1)=10$ a deux solutions. Quelle est la plus petite ?`, type: "numeric", answer: { type: "numeric", value: -3 }, difficulty: 4 },
    { title: r`Division par $x-3$ et solution perdue`, prompt: r`L'équation $(x-3)(x+1)=x-3$ équivaut-elle à $x+1=1$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["non"] }, difficulty: 4 },
    { title: r`Équations ayant $2$ pour solution`, prompt: r`Lesquelles de ces équations ont $2$ pour solution ?`, type: "multi", options: [r`$(x-2)(x+5)=0$`, r`$(x-1)(x-3)=1$`, r`$(x+2)(x-3)=-4$`, r`$(x-1)(x-2)=2$`], answer: { type: "multi", correct: [0, 2] }, difficulty: 4 },
    { title: r`Produit des solutions de $(x+1)(x-3)=5$`, prompt: r`L'équation $(x+1)(x-3)=5$ a deux solutions. Quel est leur produit ?`, type: "numeric", answer: { type: "numeric", value: -8 }, difficulty: 4 },
  ],
  "2nde-equations-p3-s3": [
    { title: r`Résoudre $x^2=7$`, prompt: r`L'équation $x^2=7$ a pour ensemble de solutions :`, type: "qcm", options: [r`$\{\sqrt7\}$`, r`$\{-\sqrt7\,;\,\sqrt7\}$`, r`$\{7\,;\,-7\}$`, r`$\varnothing$`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Solution positive de $x^2=16$`, prompt: r`L'équation $x^2=16$ a deux solutions. Quelle est la solution positive ?`, type: "numeric", answer: { type: "numeric", value: 4 }, difficulty: 1 },
    { title: r`Équation $x^2=-4$`, prompt: r`L'équation $x^2=-4$ a-t-elle des solutions réelles ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["non"] }, difficulty: 1 },
    { title: r`Résoudre $x^2=0$`, prompt: r`L'équation $x^2=0$ a pour ensemble de solutions :`, type: "qcm", options: [r`$\varnothing$`, r`$\{0\}$`, r`$\mathbb{R}$`, r`$\{1\}$`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Solution positive de $x^2=0{,}25$`, prompt: r`L'équation $x^2=0{,}25$ a deux solutions. Quelle est la solution positive ?`, type: "numeric", answer: { type: "numeric", value: 0.5 }, difficulty: 1 },
    { title: r`Résoudre $(x-2)^2=3$`, prompt: r`L'équation $(x-2)^2=3$ a pour ensemble de solutions :`, type: "qcm", options: [r`$\{2+\sqrt3\}$`, r`$\{2-\sqrt3\}$`, r`$\{2-\sqrt3\,;\,2+\sqrt3\}$`, r`$\{-2-\sqrt3\,;\,-2+\sqrt3\}$`], answer: { type: "qcm", correct: [2] }, difficulty: 2 },
    { title: r`Nombre de solutions de $x^2+1=0$`, prompt: r`Combien de solutions réelles l'équation $x^2+1=0$ possède-t-elle ?`, type: "numeric", answer: { type: "numeric", value: 0 }, difficulty: 2 },
    { title: r`Vérifier $-\sqrt5$`, prompt: r`Le réel $-\sqrt5$ est-il solution de l'équation $x^2=5$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 2 },
    { title: r`Équations sans solution réelle`, prompt: r`Lesquelles de ces équations n'ont aucune solution réelle ?`, type: "multi", options: [r`$x^2=-9$`, r`$x^2=9$`, r`$x^2+4=0$`, r`$(x-1)^2=0$`], answer: { type: "multi", correct: [0, 2] }, difficulty: 2 },
    { title: r`Solution négative de $x^2=2{,}25$`, prompt: r`L'équation $x^2=2{,}25$ a deux solutions. Quelle est la solution négative ?`, type: "numeric", answer: { type: "numeric", value: -1.5 }, difficulty: 2 },
    { title: r`Somme des solutions de $(x-2)^2=3$`, prompt: r`L'équation $(x-2)^2=3$ a deux solutions. Quelle est leur somme ?`, type: "numeric", answer: { type: "numeric", value: 4 }, difficulty: 3 },
    { title: r`Une seule solution pour $x^2=7$ ?`, prompt: r`L'équation $x^2=7$ a-t-elle une seule solution réelle ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["non"] }, difficulty: 3 },
    { title: r`Somme des solutions de $(2x-1)^2=5$`, prompt: r`L'équation $(2x-1)^2=5$ a deux solutions. Quelle est leur somme ?`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 3 },
    { title: r`Équivalence pour $x^2=a$ avec $a>0$`, prompt: r`Pour $a>0$, l'équation $x^2=a$ équivaut à :`, type: "qcm", options: [r`$x=\sqrt a$`, r`$x=a$ ou $x=-a$`, r`$x=\sqrt a$ ou $x=-a$`, r`$x=\sqrt a$ ou $x=-\sqrt a$`], answer: { type: "qcm", correct: [3] }, difficulty: 3 },
    { title: r`Plus petite solution de $(x-3)^2=16$`, prompt: r`L'équation $(x-3)^2=16$ a deux solutions. Quelle est la plus petite ?`, type: "numeric", answer: { type: "numeric", value: -1 }, difficulty: 3 },
    { title: r`Résoudre $(2x-3)^2=5$`, prompt: r`L'équation $(2x-3)^2=5$ a pour ensemble de solutions :`, type: "qcm", options: [r`$\left\{\dfrac{3-\sqrt5}{2}\,;\,\dfrac{3+\sqrt5}{2}\right\}$`, r`$\left\{\dfrac{3-\sqrt5}{2}\right\}$`, r`$\left\{\dfrac{-3-\sqrt5}{2}\,;\,\dfrac{-3+\sqrt5}{2}\right\}$`, r`$\left\{\dfrac{3-5}{2}\,;\,\dfrac{3+5}{2}\right\}$`], answer: { type: "qcm", correct: [0] }, difficulty: 4 },
    { title: r`Développer $(x-\sqrt7)(x+\sqrt7)$`, prompt: r`Développer et réduire l'expression $(x-\sqrt7)(x+\sqrt7)$.`, type: "expression", answer: { type: "expression", expected: "x^2-7", variable: "x" }, difficulty: 4 },
    { title: r`Produit des solutions de $(2x-1)^2=5$`, prompt: r`L'équation $(2x-1)^2=5$ a deux solutions. Quel est leur produit ?`, type: "numeric", answer: { type: "numeric", value: -1 }, difficulty: 4 },
    { title: r`Équations à solution unique`, prompt: r`Lesquelles de ces équations ont exactement une solution réelle ?`, type: "multi", options: [r`$x^2=0$`, r`$(x-3)^2=0$`, r`$x^2=4$`, r`$(x+1)^2=-2$`], answer: { type: "multi", correct: [0, 1] }, difficulty: 4 },
    { title: r`Équation $(x+2)^2=-5$`, prompt: r`L'équation $(x+2)^2=-5$ a-t-elle des solutions réelles ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["non"] }, difficulty: 4 },
  ],
  "2nde-equations-p3-s4": [
    { title: r`Équivalence $A^2=B^2$`, prompt: r`Pour tous réels $A$ et $B$, l'équation $A^2=B^2$ équivaut à :`, type: "qcm", options: [r`$A=B$`, r`$A=B$ ou $A=-B$`, r`$A=-B$`, r`$A=B$ et $A=-B$`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Résoudre $x^2=(x-4)^2$`, prompt: r`L'équation $x^2=(x-4)^2$ admet une seule solution. Quelle est cette solution ?`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 1 },
    { title: r`$A^2=B^2$ implique-t-il $A=B$ ?`, prompt: r`Pour tous réels $A$ et $B$, $A^2=B^2$ implique-t-il toujours $A=B$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["non"] }, difficulty: 1 },
    { title: r`Résoudre $(x-2)^2=(x+2)^2$`, prompt: r`L'équation $(x-2)^2=(x+2)^2$ a pour ensemble de solutions :`, type: "qcm", options: [r`$\{0\}$`, r`$\{2\,;\,-2\}$`, r`$\{0\,;\,2\}$`, r`$\varnothing$`], answer: { type: "qcm", correct: [0] }, difficulty: 1 },
    { title: r`Somme des solutions de $(2x-3)^2=x^2$`, prompt: r`L'équation $(2x-3)^2=x^2$ a deux solutions. Quelle est leur somme ?`, type: "numeric", answer: { type: "numeric", value: 4 }, difficulty: 1 },
    { title: r`Équivalence pour $(x-1)^2=(x+2)^2$`, prompt: r`L'équation $(x-1)^2=(x+2)^2$ équivaut à :`, type: "qcm", options: [r`$x-1=-(x+2)$`, r`$x-1=x+2$`, r`$x-1=x+2$ ou $x-1=-(x+2)$`, r`$x-1=x+2$ et $x-1=-(x+2)$`], answer: { type: "qcm", correct: [2] }, difficulty: 2 },
    { title: r`Résoudre $(x-3)^2=(x+1)^2$`, prompt: r`L'équation $(x-3)^2=(x+1)^2$ admet une seule solution. Quelle est cette solution ?`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 2 },
    { title: r`Règle $A^2=B^2$`, prompt: r`Pour tous réels $A$ et $B$, a-t-on $A^2=B^2 \iff A=B$ ou $A=-B$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 2 },
    { title: r`Formes équivalentes de $(x-2)^2=(x+5)^2$`, prompt: r`Lesquelles de ces écritures sont équivalentes à $(x-2)^2=(x+5)^2$ ?`, type: "multi", options: [r`$x-2=x+5$ ou $x-2=-(x+5)$`, r`$(x-2)^2-(x+5)^2=0$`, r`$(x-2)(x+5)=0$`, r`$x-2=x+5$`], answer: { type: "multi", correct: [0, 1] }, difficulty: 2 },
    { title: r`Somme des solutions de $(2x-1)^2=(3x+1)^2$`, prompt: r`L'équation $(2x-1)^2=(3x+1)^2$ a deux solutions. Quelle est leur somme ?`, type: "numeric", answer: { type: "numeric", value: -2 }, difficulty: 2 },
    { title: r`Résoudre $(2x-1)^2=(x+3)^2$`, prompt: r`L'équation $(2x-1)^2=(x+3)^2$ a pour ensemble de solutions :`, type: "qcm", options: [r`$\left\{-\dfrac{2}{3}\,;\,4\right\}$`, r`$\{4\}$`, r`$\left\{\dfrac{2}{3}\,;\,4\right\}$`, r`$\left\{-4\,;\,\dfrac{2}{3}\right\}$`], answer: { type: "qcm", correct: [0] }, difficulty: 3 },
    { title: r`Plus petite solution de $(3x-2)^2=(x+4)^2$`, prompt: r`L'équation $(3x-2)^2=(x+4)^2$ a deux solutions. Quelle est la plus petite ?`, type: "numeric", answer: { type: "numeric", value: -0.5 }, difficulty: 3 },
    { title: r`Solution unique de $(x-2)^2=(x+5)^2$`, prompt: r`L'équation $(x-2)^2=(x+5)^2$ a-t-elle pour unique solution $x=-1{,}5$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 3 },
    { title: r`Résoudre $(x+1)^2=(2x-1)^2$`, prompt: r`L'équation $(x+1)^2=(2x-1)^2$ a pour ensemble de solutions :`, type: "qcm", options: [r`$\{2\}$`, r`$\{0\,;\,-2\}$`, r`$\{2\,;\,-2\}$`, r`$\{0\,;\,2\}$`], answer: { type: "qcm", correct: [3] }, difficulty: 3 },
    { title: r`Somme des solutions de $(3x-1)^2=(x-3)^2$`, prompt: r`L'équation $(3x-1)^2=(x-3)^2$ a deux solutions. Quelle est leur somme ?`, type: "numeric", answer: { type: "numeric", value: 0 }, difficulty: 3 },
    { title: r`Résoudre $(x-1)^2=(2x+1)^2$`, prompt: r`L'équation $(x-1)^2=(2x+1)^2$ a pour ensemble de solutions :`, type: "qcm", options: [r`$\{-2\}$`, r`$\{0\,;\,2\}$`, r`$\{0\,;\,-2\}$`, r`$\{0\}$`], answer: { type: "qcm", correct: [2] }, difficulty: 4 },
    { title: r`Produit des solutions de $(2x-1)^2=(x-2)^2$`, prompt: r`L'équation $(2x-1)^2=(x-2)^2$ a deux solutions. Quel est leur produit ?`, type: "numeric", answer: { type: "numeric", value: -1 }, difficulty: 4 },
    { title: r`Équivalence incomplète pour $(x+2)^2=(2x+1)^2$`, prompt: r`L'équation $(x+2)^2=(2x+1)^2$ équivaut-elle à $x+2=2x+1$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["non"] }, difficulty: 4 },
    { title: r`Équations de solutions $-1$ et $3$`, prompt: r`Lesquelles de ces équations ont pour solutions $-1$ et $3$ ?`, type: "multi", options: [r`$(x-1)^2=4$`, r`$(2x-3)^2=x^2$`, r`$(x+3)^2=(2x)^2$`, r`$(x-1)^2=(x+1)^2$`], answer: { type: "multi", correct: [0, 2] }, difficulty: 4 },
    { title: r`Plus grande solution de $(2x-5)^2=(3x-1)^2$`, prompt: r`L'équation $(2x-5)^2=(3x-1)^2$ a deux solutions. Quelle est la plus grande ?`, type: "numeric", answer: { type: "numeric", value: 1.2 }, difficulty: 4 },
  ],
  "2nde-equations-p3-s5": [
    { title: r`Traduire $(x-1)(x+2)(2x-3)=0$`, prompt: r`L'équation $(x-1)(x+2)(2x-3)=0$ équivaut à :`, type: "qcm", options: [r`$x-1=0$ ou $x+2=0$ ou $2x-3=0$`, r`$x-1=0$ et $x+2=0$ et $2x-3=0$`, r`$x-1=0$ ou $x+2=0$`, r`$(x-1)+(x+2)+(2x-3)=0$`], answer: { type: "qcm", correct: [0] }, difficulty: 1 },
    { title: r`Plus petite solution de $(x-1)(x+2)(2x-3)=0$`, prompt: r`L'équation $(x-1)(x+2)(2x-3)=0$ a trois solutions. Quelle est la plus petite ?`, type: "numeric", answer: { type: "numeric", value: -2 }, difficulty: 1 },
    { title: r`Vérifier $x=1$`, prompt: r`Le réel $1$ est-il solution de l'équation $(x-1)(x+2)(2x-3)=0$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 1 },
    { title: r`Résoudre $(x-2)(x+1)(x-4)=0$`, prompt: r`L'ensemble des solutions de l'équation $(x-2)(x+1)(x-4)=0$ est :`, type: "qcm", options: [r`$\{-1\,;\,2\}$`, r`$\{2\,;\,4\}$`, r`$\{-1\,;\,2\,;\,4\}$`, r`$\{1\,;\,2\,;\,4\}$`], answer: { type: "qcm", correct: [2] }, difficulty: 1 },
    { title: r`Somme des solutions de $(x+3)(x-2)(x-5)=0$`, prompt: r`L'équation $(x+3)(x-2)(x-5)=0$ a trois solutions. Quelle est leur somme ?`, type: "numeric", answer: { type: "numeric", value: 4 }, difficulty: 1 },
    { title: r`Résoudre $(x^2-1)(x+3)=0$`, prompt: r`L'ensemble des solutions de l'équation $(x^2-1)(x+3)=0$ est :`, type: "qcm", options: [r`$\{-1\,;\,1\}$`, r`$\{-3\,;\,1\}$`, r`$\{-3\,;\,-1\}$`, r`$\{-3\,;\,-1\,;\,1\}$`], answer: { type: "qcm", correct: [3] }, difficulty: 2 },
    { title: r`Nombre de solutions de $(x-4)(x^2+9)=0$`, prompt: r`Combien de solutions réelles l'équation $(x-4)(x^2+9)=0$ possède-t-elle ?`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 2 },
    { title: r`Vérifier $x=2$`, prompt: r`Le réel $2$ est-il solution de l'équation $(x-1)(x+2)(2x-3)=0$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["non"] }, difficulty: 2 },
    { title: r`Équations ayant $0$ pour solution`, prompt: r`Lesquelles de ces équations ont $0$ pour solution ?`, type: "multi", options: [r`$x(x-1)(x+2)=0$`, r`$(x-1)(x+2)(2x-3)=0$`, r`$x^2(x+5)=0$`, r`$(x+1)(x-1)(x-2)=0$`], answer: { type: "multi", correct: [0, 2] }, difficulty: 2 },
    { title: r`Somme des solutions de $(x-1)(x+2)(2x-3)=0$`, prompt: r`L'équation $(x-1)(x+2)(2x-3)=0$ a trois solutions. Quelle est leur somme ?`, type: "numeric", answer: { type: "numeric", value: 0.5 }, difficulty: 2 },
    { title: r`Résoudre $(2x-1)(x+3)(x-2)=0$`, prompt: r`L'ensemble des solutions de l'équation $(2x-1)(x+3)(x-2)=0$ est :`, type: "qcm", options: [r`$\{-3\,;\,2\}$`, r`$\left\{-3\,;\,\dfrac{1}{2}\,;\,2\right\}$`, r`$\left\{\dfrac{1}{2}\,;\,2\right\}$`, r`$\left\{-2\,;\,-\dfrac{1}{2}\,;\,3\right\}$`], answer: { type: "qcm", correct: [1] }, difficulty: 3 },
    { title: r`Nombre de solutions de $(x-2)(2x+1)(x^2+1)=0$`, prompt: r`Combien de solutions réelles l'équation $(x-2)(2x+1)(x^2+1)=0$ possède-t-elle ?`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 3 },
    { title: r`Trois solutions distinctes`, prompt: r`L'équation $(x-1)(x+2)(2x-3)=0$ a-t-elle exactement trois solutions réelles distinctes ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 3 },
    { title: r`Nombre de solutions distinctes de $(x+1)(x-2)(2x-4)=0$`, prompt: r`Combien de solutions réelles distinctes l'équation $(x+1)(x-2)(2x-4)=0$ possède-t-elle ?`, type: "qcm", options: [r`Une seule solution`, r`Deux solutions distinctes`, r`Trois solutions distinctes`, r`Quatre solutions distinctes`], answer: { type: "qcm", correct: [1] }, difficulty: 3 },
    { title: r`Produit des solutions de $(x+2)(x-1)(x-3)=0$`, prompt: r`L'équation $(x+2)(x-1)(x-3)=0$ a trois solutions. Quel est leur produit ?`, type: "numeric", answer: { type: "numeric", value: -6 }, difficulty: 3 },
    { title: r`Résoudre $(x^2-9)(x^2+4)=0$`, prompt: r`L'ensemble des solutions de l'équation $(x^2-9)(x^2+4)=0$ est :`, type: "qcm", options: [r`$\{-3\}$`, r`$\{-2\,;\,2\,;\,3\}$`, r`$\{-3\,;\,-2\,;\,2\,;\,3\}$`, r`$\{-3\,;\,3\}$`], answer: { type: "qcm", correct: [3] }, difficulty: 4 },
    { title: r`Somme des solutions distinctes de $(x-1)^2(x+4)=0$`, prompt: r`Quelle est la somme des solutions réelles distinctes de l'équation $(x-1)^2(x+4)=0$ ?`, type: "numeric", answer: { type: "numeric", value: -3 }, difficulty: 4 },
    { title: r`Trois solutions distinctes pour $(x-1)^2(x+4)=0$ ?`, prompt: r`L'équation $(x-1)^2(x+4)=0$ a-t-elle trois solutions réelles distinctes ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["non"] }, difficulty: 4 },
    { title: r`Équations à deux solutions distinctes`, prompt: r`Lesquelles de ces équations ont exactement deux solutions réelles distinctes ?`, type: "multi", options: [r`$(x-1)^2(x+4)=0$`, r`$(x^2-9)(x^2+4)=0$`, r`$(x-1)(x+2)(2x-3)=0$`, r`$(x-3)(x^2+1)=0$`], answer: { type: "multi", correct: [0, 1] }, difficulty: 4 },
    { title: r`Somme des solutions de $(2x-1)(x+3)(x-4)=0$`, prompt: r`L'équation $(2x-1)(x+3)(x-4)=0$ a trois solutions. Quelle est leur somme ?`, type: "numeric", answer: { type: "numeric", value: 1.5 }, difficulty: 4 },
  ],
  "2nde-equations-p4-s0": [
    { title: r`Équation $\frac{x-3}{x+1}=0$`, prompt: r`Quel est l'ensemble des solutions de l'équation $\frac{x-3}{x+1}=0$ ?`, type: "qcm", options: [r`$\{-1\}$`, r`$\{3\}$`, r`$\{-1\,;\,3\}$`, r`$\varnothing$`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Résoudre $\frac{x-2}{x+4}=0$`, prompt: r`Quelle est la solution de l'équation $\frac{x-2}{x+4}=0$ ?`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 1 },
    { title: r`Solution de $\frac{x+5}{x-2}=0$`, prompt: r`Vrai ou faux : l'équation $\frac{x+5}{x-2}=0$ a pour solution $x=-5$.`, type: "short", answer: { type: "short", accepted: ["vrai", "vraie"] }, difficulty: 1 },
    { title: r`Valeur interdite de $\frac{x-3}{x+1}$`, prompt: r`Quelle valeur de $x$ est interdite dans le quotient $\frac{x-3}{x+1}$ ?`, type: "numeric", answer: { type: "numeric", value: -1 }, difficulty: 1 },
    { title: r`Reconnaître l'équation de solution $\{-2\}$`, prompt: r`Laquelle des équations suivantes a pour ensemble de solutions $S=\{-2\}$ ?`, type: "qcm", options: [r`$\frac{x^2-4}{x+2}=0$`, r`$\frac{x^2+4}{x-2}=0$`, r`$\frac{x-2}{x+2}=0$`, r`$\frac{x^2-4}{x-2}=0$`], answer: { type: "qcm", correct: [3] }, difficulty: 1 },
    { title: r`Plus grande solution de $\frac{x^2-9}{x-2}=0$`, prompt: r`Quelle est la plus grande solution de l'équation $\frac{x^2-9}{x-2}=0$ ?`, type: "numeric", answer: { type: "numeric", value: 3 }, difficulty: 2 },
    { title: r`Factoriser pour résoudre $\frac{x^2-5x+6}{x-3}=0$`, prompt: r`Quelle est la solution de l'équation $\frac{x^2-5x+6}{x-3}=0$ ?`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 2 },
    { title: r`Piège d'une solution interdite`, prompt: r`Vrai ou faux : l'équation $\frac{x^2-1}{x-1}=0$ a pour ensemble de solutions $S=\{-1\,;\,1\}$.`, type: "short", answer: { type: "short", accepted: ["faux", "fausse"] }, difficulty: 2 },
    { title: r`Équation $\frac{x^2-4x+4}{x-2}=0$`, prompt: r`Quel est l'ensemble des solutions de l'équation $\frac{x^2-4x+4}{x-2}=0$ ?`, type: "qcm", options: [r`$\{2\}$`, r`$\{0\}$`, r`$\varnothing$`, r`$\{-2\,;\,2\}$`], answer: { type: "qcm", correct: [2] }, difficulty: 2 },
    { title: r`Solutions de $\frac{x(x-1)}{x+2}=0$`, prompt: r`Parmi les nombres suivants, lesquels sont solutions de l'équation $\frac{x(x-1)}{x+2}=0$ ?`, type: "multi", options: [r`$-2$`, r`$0$`, r`$1$`, r`$2$`], answer: { type: "multi", correct: [1, 2] }, difficulty: 2 },
    { title: r`Somme des solutions de $\frac{x^2-7x+12}{x-3}=0$`, prompt: r`Quelle est la somme des solutions de l'équation $\frac{x^2-7x+12}{x-3}=0$ ?`, type: "numeric", answer: { type: "numeric", value: 4 }, difficulty: 3 },
    { title: r`Équation $\frac{(x+1)(x-4)}{x^2-1}=0$`, prompt: r`Quel est l'ensemble des solutions de l'équation $\frac{(x+1)(x-4)}{x^2-1}=0$ ?`, type: "qcm", options: [r`$\{-1\,;\,4\}$`, r`$\{-1\,;\,1\}$`, r`$\{1\,;\,4\}$`, r`$\{4\}$`], answer: { type: "qcm", correct: [3] }, difficulty: 3 },
    { title: r`Nombre de solutions de $\frac{x^2-16}{x^2+1}=0$`, prompt: r`Combien de solutions réelles l'équation $\frac{x^2-16}{x^2+1}=0$ possède-t-elle ?`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 3 },
    { title: r`Simplification avec facteur $x$`, prompt: r`Vrai ou faux : l'équation $\frac{x(x+3)}{x}=0$ a pour unique solution $x=-3$.`, type: "short", answer: { type: "short", accepted: ["vrai", "vraie"] }, difficulty: 3 },
    { title: r`Reconnaître la solution $x = 1$`, prompt: r`Parmi les équations suivantes, lesquelles ont pour solution $x = 1$ ?`, type: "multi", options: [r`$\frac{x-1}{x+2}=0$`, r`$\frac{x^2-1}{x-1}=0$`, r`$\frac{x^2-3x+2}{x+3}=0$`, r`$\frac{2x-2}{x-1}=0$`], answer: { type: "multi", correct: [0, 2] }, difficulty: 3 },
    { title: r`Unique solution de $\frac{x^2-9}{x^2-5x+6}=0$`, prompt: r`Quelle est l'unique solution de l'équation $\frac{x^2-9}{x^2-5x+6}=0$ ?`, type: "numeric", answer: { type: "numeric", value: -3 }, difficulty: 4 },
    { title: r`Équation $\frac{x^2+x}{x^2-1}=0$`, prompt: r`Quel est l'ensemble des solutions de l'équation $\frac{x^2+x}{x^2-1}=0$ ?`, type: "qcm", options: [r`$\{0\}$`, r`$\{-1\,;\,0\}$`, r`$\{0\,;\,1\}$`, r`$\varnothing$`], answer: { type: "qcm", correct: [0] }, difficulty: 4 },
    { title: r`Somme des solutions de $\frac{x^3-4x}{x^2-3x+2}=0$`, prompt: r`Quelle est la somme des solutions de l'équation $\frac{x^3-4x}{x^2-3x+2}=0$ ?`, type: "numeric", answer: { type: "numeric", value: -2 }, difficulty: 4 },
    { title: r`Numérateur et dénominateur identiques`, prompt: r`Vrai ou faux : l'équation $\frac{(x-2)(x+2)}{x^2-4}=0$ n'a aucune solution.`, type: "short", answer: { type: "short", accepted: ["vrai", "vraie"] }, difficulty: 4 },
    { title: r`Solutions de $\frac{x(x^2-9)}{x^2-4}=0$`, prompt: r`Parmi les nombres suivants, lesquels sont solutions de l'équation $\frac{x(x^2-9)}{x^2-4}=0$ ?`, type: "multi", options: [r`$-3$`, r`$-2$`, r`$0$`, r`$3$`], answer: { type: "multi", correct: [0, 2, 3] }, difficulty: 4 },
  ],
  "2nde-equations-p4-s1": [
    { title: r`Résoudre $\frac{2x-5}{x-1}=3$`, prompt: r`Quelle est la solution de l'équation $\frac{2x-5}{x-1}=3$ ?`, type: "numeric", answer: { type: "numeric", value: -2 }, difficulty: 1 },
    { title: r`Valeur interdite avant de multiplier`, prompt: r`Avant de résoudre l'équation $\frac{3x+2}{x-5}=4$, quelle valeur de $x$ doit-on interdire ?`, type: "qcm", options: [r`$5$`, r`$-5$`, r`$4$`, r`$-\frac{2}{3}$`], answer: { type: "qcm", correct: [0] }, difficulty: 1 },
    { title: r`Équation $\frac{x+1}{x-1}=1$`, prompt: r`Vrai ou faux : l'équation $\frac{x+1}{x-1}=1$ n'a aucune solution.`, type: "short", answer: { type: "short", accepted: ["vrai", "vraie"] }, difficulty: 1 },
    { title: r`Résoudre $\frac{x}{x+2}=3$`, prompt: r`Quelle est la solution de l'équation $\frac{x}{x+2}=3$ ?`, type: "numeric", answer: { type: "numeric", value: -3 }, difficulty: 1 },
    { title: r`Solution de $\frac{3x-1}{x+1}=2$`, prompt: r`La solution de l'équation $\frac{3x-1}{x+1}=2$ est :`, type: "qcm", options: [r`$1$`, r`$3$`, r`$-3$`, r`$5$`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Résoudre $\frac{4x-3}{x-2}=5$`, prompt: r`Quelle est la solution de l'équation $\frac{4x-3}{x-2}=5$ ?`, type: "numeric", answer: { type: "numeric", value: 7 }, difficulty: 2 },
    { title: r`Résoudre $\frac{2x-1}{x+2}=-1$`, prompt: r`La solution de l'équation $\frac{2x-1}{x+2}=-1$ est :`, type: "qcm", options: [r`$\frac{1}{3}$`, r`$-3$`, r`$-\frac{1}{3}$`, r`$3$`], answer: { type: "qcm", correct: [2] }, difficulty: 2 },
    { title: r`Vérifier une solution`, prompt: r`Vrai ou faux : la solution de l'équation $\frac{3x+1}{x-1}=2$ est $x=-3$.`, type: "short", answer: { type: "short", accepted: ["vrai", "vraie"] }, difficulty: 2 },
    { title: r`Résoudre $\frac{2x+5}{x+1}=3$`, prompt: r`Quelle est la solution de l'équation $\frac{2x+5}{x+1}=3$ ?`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 2 },
    { title: r`Reconnaître la solution $x = 2$`, prompt: r`Parmi les équations suivantes, lesquelles ont pour solution $x = 2$ ?`, type: "multi", options: [r`$\frac{x+1}{x-1}=3$`, r`$\frac{2x-1}{x+1}=1$`, r`$\frac{x-2}{x+1}=2$`, r`$\frac{3x+1}{x-2}=7$`], answer: { type: "multi", correct: [0, 1] }, difficulty: 2 },
    { title: r`Résoudre $\frac{x^2-16}{x+4}=5$`, prompt: r`Quelle est la solution de l'équation $\frac{x^2-16}{x+4}=5$ ?`, type: "numeric", answer: { type: "numeric", value: 9 }, difficulty: 3 },
    { title: r`Ensemble des solutions de $\frac{x^2-1}{x+1}=5$`, prompt: r`Quel est l'ensemble des solutions de l'équation $\frac{x^2-1}{x+1}=5$ ?`, type: "qcm", options: [r`$\{-1\,;\,6\}$`, r`$\varnothing$`, r`$\{1\,;\,6\}$`, r`$\{6\}$`], answer: { type: "qcm", correct: [3] }, difficulty: 3 },
    { title: r`Résoudre $\frac{4x-1}{x-1}=2$`, prompt: r`Quelle est la solution de l'équation $\frac{4x-1}{x-1}=2$ ?`, type: "numeric", answer: { type: "numeric", value: -0.5 }, difficulty: 3 },
    { title: r`Équation $\frac{3x-1}{x+1}=3$`, prompt: r`Vrai ou faux : l'équation $\frac{3x-1}{x+1}=3$ n'a aucune solution.`, type: "short", answer: { type: "short", accepted: ["vrai", "vraie"] }, difficulty: 3 },
    { title: r`Équations sans solution`, prompt: r`Parmi les équations suivantes, lesquelles n'ont aucune solution ?`, type: "multi", options: [r`$\frac{3x-2}{x+1}=3$`, r`$\frac{x-1}{x+2}=1$`, r`$\frac{2x}{x-1}=0$`, r`$\frac{x+4}{x}=1$`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 3 },
    { title: r`Résoudre $\frac{x^2-7x+12}{x-3}=2$`, prompt: r`Quelle est la solution de l'équation $\frac{x^2-7x+12}{x-3}=2$ ?`, type: "numeric", answer: { type: "numeric", value: 6 }, difficulty: 4 },
    { title: r`Équation du second degré $\frac{x^2+x}{x+3}=2$`, prompt: r`Quel est l'ensemble des solutions de l'équation $\frac{x^2+x}{x+3}=2$ ?`, type: "qcm", options: [r`$\{-2\}$`, r`$\{-3\,;\,-2\}$`, r`$\{-2\,;\,3\}$`, r`$\{3\}$`], answer: { type: "qcm", correct: [2] }, difficulty: 4 },
    { title: r`Nombre de solutions de $\frac{x^2}{x+2}=1$`, prompt: r`Combien de solutions réelles l'équation $\frac{x^2}{x+2}=1$ possède-t-elle ?`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 4 },
    { title: r`Vérifier la solution $x = 4$`, prompt: r`Vrai ou faux : l'équation $\frac{x^2-6x+8}{x-2}=2$ a pour solution $x=4$.`, type: "short", answer: { type: "short", accepted: ["faux", "fausse"] }, difficulty: 4 },
    { title: r`Équations à solution unique`, prompt: r`Parmi les équations suivantes, lesquelles ont exactement une solution ?`, type: "multi", options: [r`$\frac{x^2-4}{x-2}=2$`, r`$\frac{x^2-16}{x-4}=8$`, r`$\frac{x^2-1}{x+1}=0$`, r`$\frac{x}{x-2}=1$`], answer: { type: "multi", correct: [0, 2] }, difficulty: 4 },
  ],
  "2nde-equations-p5-s0": [
    { title: r`Reconnaître une inéquation`, prompt: r`Parmi les propositions suivantes, laquelle est une inéquation ?`, type: "qcm", options: [r`$5x - 3 = 2$`, r`$5x - 3$`, r`$5x - 3 \le 2$`, r`$5x - 3 + 2$`], answer: { type: "qcm", correct: [2] }, difficulty: 1 },
    { title: r`Résoudre une inéquation simple`, prompt: r`Résoudre l'inéquation $2x + 1 \le 7$. Quelle est la plus grande solution ?`, type: "numeric", answer: { type: "numeric", value: 3 }, difficulty: 1 },
    { title: r`Tester une solution`, prompt: r`Le nombre $4$ est-il solution de l'inéquation $3x - 5 > 6$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui", "vrai"] }, difficulty: 1 },
    { title: r`Isoler l'inconnue dans une inéquation`, prompt: r`Pour l'inéquation $x + 2 \ge 5$, laquelle des écritures suivantes décrit son ensemble de solutions ?`, type: "qcm", options: [r`$x \le 3$`, r`$x \ge 3$`, r`$x \le 7$`, r`$x \ge 7$`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Nombres solutions d'une inéquation`, prompt: r`Parmi les nombres suivants, lesquels sont solutions de l'inéquation $2x - 3 \le 5$ ?`, type: "multi", options: [r`$-1$`, r`$0$`, r`$4$`, r`$5$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 1 },
    { title: r`Plus petit entier non solution`, prompt: r`On considère l'inéquation $3x - 7 < 8$. Quel est le plus petit entier qui n'est pas solution de cette inéquation ?`, type: "numeric", answer: { type: "numeric", value: 5 }, difficulty: 2 },
    { title: r`Traduire une phrase par une inéquation`, prompt: r`Le triple d'un nombre diminué de $4$ est au plus égal à $11$. Quelle inéquation traduit cette condition, pour $x$ ce nombre ?`, type: "qcm", options: [r`$3x - 4 \le 11$`, r`$3x - 4 \ge 11$`, r`$3x - 4 < 11$`, r`$3(x - 4) \le 11$`], answer: { type: "qcm", correct: [0] }, difficulty: 2 },
    { title: r`Problème de seuil avec un quotient`, prompt: r`Le cinquième d'un nombre, augmenté de $2$, est strictement supérieur à $4$. Quelle est la plus petite valeur entière possible de ce nombre ?`, type: "numeric", answer: { type: "numeric", value: 11 }, difficulty: 2 },
    { title: r`Inéquations équivalentes`, prompt: r`Vrai ou faux : les inéquations $2x - 1 > 3$ et $2x > 4$ sont équivalentes. Répondre par « vrai » ou « faux ».`, type: "short", answer: { type: "short", accepted: ["vrai", "oui"] }, difficulty: 2 },
    { title: r`Solutions d'une inéquation avec quotient`, prompt: r`Parmi les nombres suivants, lesquels sont solutions de l'inéquation $\frac{x-1}{2} \le 3$ ?`, type: "multi", options: [r`$7$`, r`$8$`, r`$6$`, r`$9$`], answer: { type: "multi", correct: [0, 2] }, difficulty: 2 },
    { title: r`Plus grand entier solution`, prompt: r`Quel est le plus grand entier solution de l'inéquation $3 - 2x \ge 7$ ?`, type: "qcm", options: [r`$-3$`, r`$-2$`, r`$2$`, r`$3$`], answer: { type: "qcm", correct: [1] }, difficulty: 3 },
    { title: r`Inéquation avec inconnue dans les deux membres`, prompt: r`Résoudre l'inéquation $x - 3 \le 2x + 5$. Quelle est la plus petite solution entière ?`, type: "numeric", answer: { type: "numeric", value: -8 }, difficulty: 3 },
    { title: r`Implication entre deux inégalités`, prompt: r`Vrai ou faux : si un réel $x$ vérifie $x \ge 2$, alors il vérifie $3x - 1 \ge 5$. Répondre par « vrai » ou « faux ».`, type: "short", answer: { type: "short", accepted: ["vrai", "oui"] }, difficulty: 3 },
    { title: r`Quantité d'eau restante`, prompt: r`Une citerne contient $120$ litres d'eau. On en retire $x$ litres par heure pendant $5$ heures, et il reste au moins $35$ litres. Quelle est la valeur maximale de $x$ ?`, type: "numeric", answer: { type: "numeric", value: 17 }, difficulty: 3 },
    { title: r`Inéquation avec quotient à gauche`, prompt: r`Résoudre l'inéquation $\frac{2x+1}{3} \ge 5$. Quelle est la bonne description de l'ensemble des solutions ?`, type: "qcm", options: [r`$x \le 7$`, r`$x \ge 2$`, r`$x \le 2$`, r`$x \ge 7$`], answer: { type: "qcm", correct: [3] }, difficulty: 3 },
    { title: r`Inéquation avec parenthèses et signe négatif`, prompt: r`Résoudre l'inéquation $5(x - 2) - 3(2x + 1) \le 4$. Quelle est la plus petite solution entière ?`, type: "numeric", answer: { type: "numeric", value: -17 }, difficulty: 4 },
    { title: r`Développer puis résoudre`, prompt: r`L'inéquation $2(x - 3) < 3x + 1$ équivaut à laquelle des propositions suivantes ?`, type: "qcm", options: [r`$x < -7$`, r`$x > -7$`, r`$x < 7$`, r`$x > 7$`], answer: { type: "qcm", correct: [1] }, difficulty: 4 },
    { title: r`Le nombre 3 est-il solution ?`, prompt: r`Vrai ou faux : l'ensemble des solutions de l'inéquation $2x - 1 < 5$ contient le nombre $3$. Répondre par « vrai » ou « faux ».`, type: "short", answer: { type: "short", accepted: ["faux", "non"] }, difficulty: 4 },
    { title: r`Encadrement et plus grande valeur`, prompt: r`On considère les réels $x$ tels que $2x + 3$ soit compris au sens large entre $5$ et $13$, c'est-à-dire $5 \le 2x + 3 \le 13$. Quelle est la plus grande valeur possible de $x$ ?`, type: "numeric", answer: { type: "numeric", value: 5 }, difficulty: 4 },
    { title: r`Reconnaître des inéquations équivalentes`, prompt: r`Parmi les inéquations suivantes, lesquelles sont équivalentes à $3x - 2 \le 4$ ?`, type: "multi", options: [r`$3x \le 6$`, r`$x \le 2$`, r`$3x \le 2$`, r`$x \ge 2$`], answer: { type: "multi", correct: [0, 1] }, difficulty: 4 },
  ],
  "2nde-equations-p5-s1": [
    { title: r`Effet d'une opération sur le sens`, prompt: r`Laquelle des opérations suivantes conserve le sens d'une inéquation lorsqu'on l'applique aux deux membres ?`, type: "qcm", options: [r`Diviser les deux membres par $-5$`, r`Multiplier les deux membres par $4$`, r`Multiplier les deux membres par $-1$`, r`Diviser les deux membres par $-3$`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Ajouter un nombre conserve-t-il le sens ?`, prompt: r`Vrai ou faux : ajouter $7$ aux deux membres d'une inéquation change le sens de l'inégalité. Répondre par « vrai » ou « faux ».`, type: "short", answer: { type: "short", accepted: ["faux", "non"] }, difficulty: 1 },
    { title: r`Translation et équivalence`, prompt: r`L'inéquation $2x + 3 \le 11$ est équivalente à $2x \le c$. Quelle est la valeur de $c$ ?`, type: "numeric", answer: { type: "numeric", value: 8 }, difficulty: 1 },
    { title: r`Inéquation avec signe négatif`, prompt: r`L'inéquation $4 - 3x \ge 7$ équivaut à laquelle des propositions suivantes ?`, type: "qcm", options: [r`$x \le -1$`, r`$x \ge -1$`, r`$x \le 1$`, r`$x \ge 1$`], answer: { type: "qcm", correct: [0] }, difficulty: 1 },
    { title: r`Transformations équivalentes`, prompt: r`Parmi les transformations suivantes, lesquelles transforment une inéquation en une inéquation équivalente ?`, type: "multi", options: [r`Ajouter $-3$ aux deux membres`, r`Multiplier les deux membres par $-2$ sans changer le sens`, r`Diviser les deux membres par $5$`, r`Multiplier les deux membres par $2$ en changeant le sens`], answer: { type: "multi", correct: [0, 2] }, difficulty: 1 },
    { title: r`Plus petit réel solution`, prompt: r`Résoudre l'inéquation $5 - 2x \le 9$. Quel est le plus petit réel solution ?`, type: "numeric", answer: { type: "numeric", value: -2 }, difficulty: 2 },
    { title: r`Inéquation avec fractions`, prompt: r`Laquelle des inéquations suivantes est équivalente à $\frac{2x-1}{3} - \frac{x+2}{2} \le 1$ ?`, type: "qcm", options: [r`$x \le 2$`, r`$x \ge 2$`, r`$x \ge 14$`, r`$x \le 14$`], answer: { type: "qcm", correct: [3] }, difficulty: 2 },
    { title: r`Équivalence par translation`, prompt: r`Vrai ou faux : les inéquations $3x - 5 \le 7$ et $3x \le 12$ sont équivalentes. Répondre par « vrai » ou « faux ».`, type: "short", answer: { type: "short", accepted: ["vrai", "oui"] }, difficulty: 2 },
    { title: r`Division par un nombre positif`, prompt: r`Résoudre l'inéquation $\frac{x}{4} > 3$. Quelle est la plus petite solution entière ?`, type: "numeric", answer: { type: "numeric", value: 13 }, difficulty: 2 },
    { title: r`Inéquations équivalentes à une inéquation donnée`, prompt: r`Parmi les inéquations suivantes, lesquelles sont équivalentes à $-2x + 5 \ge 1$ ?`, type: "multi", options: [r`$x \le 2$`, r`$-2x \ge -4$`, r`$x \ge 2$`, r`$x \le -2$`], answer: { type: "multi", correct: [0, 1] }, difficulty: 2 },
    { title: r`Suite d'étapes correcte`, prompt: r`Pour résoudre l'inéquation $-3x + 2 > 11$, laquelle des suites suivantes est correcte ?`, type: "qcm", options: [r`$-3x > 9$, puis $x > -3$`, r`$-3x > 13$, puis $x < -\frac{13}{3}$`, r`$-3x > 9$, puis $x < -3$`, r`$-3x < 9$, puis $x > -3$`], answer: { type: "qcm", correct: [2] }, difficulty: 3 },
    { title: r`Inéquation avec fractions dans les deux membres`, prompt: r`Résoudre l'inéquation $\frac{2x-3}{5} \le \frac{x+1}{2}$. Quelle est la plus petite solution entière ?`, type: "numeric", answer: { type: "numeric", value: -11 }, difficulty: 3 },
    { title: r`Erreur de sens en divisant par un négatif`, prompt: r`Vrai ou faux : en divisant les deux membres de $-4x \le 8$ par $-4$, on obtient $x \le -2$. Répondre par « vrai » ou « faux ».`, type: "short", answer: { type: "short", accepted: ["faux", "non"] }, difficulty: 3 },
    { title: r`Inéquation avec des tiers`, prompt: r`Résoudre l'inéquation $7 - \frac{2}{3}x > \frac{1}{3}x - 8$. Quel est le plus grand entier solution ?`, type: "numeric", answer: { type: "numeric", value: 14 }, difficulty: 3 },
    { title: r`Division par un paramètre négatif`, prompt: r`Soit $c$ un réel tel que $c < 0$. À quelle inéquation l'inéquation $cx \ge 3$ est-elle équivalente ?`, type: "qcm", options: [r`$x \ge \frac{3}{c}$`, r`$x \le \frac{3}{c}$`, r`$x \ge -\frac{3}{c}$`, r`$x \le -\frac{3}{c}$`], answer: { type: "qcm", correct: [1] }, difficulty: 3 },
    { title: r`Inéquation avec trois fractions`, prompt: r`Résoudre l'inéquation $\frac{3x-2}{4} - \frac{2x+1}{3} < \frac{x}{2} - 1$. Quel est le plus petit entier solution ?`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 4 },
    { title: r`Inégalité et multiplication par un négatif`, prompt: r`Soient $a$, $b$ et $c$ trois réels tels que $c < 0$. Si $a \le b$, laquelle des inégalités suivantes est vraie ?`, type: "qcm", options: [r`$ac \le bc$`, r`$ac \ge bc$`, r`$\frac{a}{c} \le \frac{b}{c}$`, r`$a + c \ge b + c$`], answer: { type: "qcm", correct: [1] }, difficulty: 4 },
    { title: r`Deux inéquations sont-elles équivalentes ?`, prompt: r`Vrai ou faux : les inéquations $3 - 4x \ge 11$ et $x \ge -2$ sont équivalentes. Répondre par « vrai » ou « faux ».`, type: "short", answer: { type: "short", accepted: ["faux", "non"] }, difficulty: 4 },
    { title: r`Périmètre d'un carré et inéquation`, prompt: r`Un carré a un côté de longueur $x$ centimètres, où $x$ est un entier. Son périmètre est strictement supérieur à $30$ cm. Quelle est la plus petite valeur possible de $x$ ?`, type: "numeric", answer: { type: "numeric", value: 8 }, difficulty: 4 },
    { title: r`Règles d'équivalence`, prompt: r`Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`Si $c > 0$, alors $a \le b \iff ac \le bc$`, r`Si $c < 0$, alors $a \le b \iff ac \ge bc$`, r`Ajouter $c$ aux deux membres d'une inéquation inverse le sens de l'inégalité`, r`Multiplier les deux membres d'une inéquation par $-1$ conserve le sens`], answer: { type: "multi", correct: [0, 1] }, difficulty: 4 },
  ],
  "2nde-equations-p5-s2": [
    { title: r`Inéquation toujours vraie`, prompt: r`Quel est l'ensemble des solutions de l'inéquation $0x \ge -2$ ?`, type: "qcm", options: [r`$\varnothing$`, r`$\mathbb{R}$`, r`$\{0\}$`, r`$[0\,;\,+\infty[$`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Inéquation impossible`, prompt: r`L'inéquation $0x \ge 3$ a-t-elle pour ensemble de solutions $\mathbb{R}$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["non", "faux"] }, difficulty: 1 },
    { title: r`Strictement inférieur à cinq`, prompt: r`Quel est l'ensemble des solutions de l'inéquation $0x < 5$ ?`, type: "qcm", options: [r`$\mathbb{R}$`, r`$\varnothing$`, r`$\{5\}$`, r`$]-\infty\,;\,5[$`], answer: { type: "qcm", correct: [0] }, difficulty: 1 },
    { title: r`Compter les nombres solutions`, prompt: r`Parmi les nombres $-2$, $0$, $7$ et $100$, combien sont solutions de l'inéquation $3x + 1 \le 3x + 5$ ?`, type: "numeric", answer: { type: "numeric", value: 4 }, difficulty: 1 },
    { title: r`Vérifier une inéquation sans solution`, prompt: r`Vrai ou faux : l'inéquation $0x \le -1$ n'a aucune solution. Répondre par « vrai » ou « faux ».`, type: "short", answer: { type: "short", accepted: ["vrai", "oui"] }, difficulty: 1 },
    { title: r`Même inconnue des deux côtés, sens strict`, prompt: r`Quel est l'ensemble des solutions de l'inéquation $2x + 3 < 2x + 1$ ?`, type: "qcm", options: [r`$\varnothing$`, r`$\mathbb{R}$`, r`$]-\infty\,;\,3[$`, r`$]3\,;\,+\infty[$`], answer: { type: "qcm", correct: [0] }, difficulty: 2 },
    { title: r`Valeur du coefficient qui annule x`, prompt: r`L'inéquation $ax \ge -2$ devient $0 \ge -2$ lorsque le coefficient $a$ prend une certaine valeur. Quelle est cette valeur de $a$ ?`, type: "numeric", answer: { type: "numeric", value: 0 }, difficulty: 2 },
    { title: r`Seconde inéquation impossible`, prompt: r`L'inéquation $5x - 2 > 5x + 7$ possède-t-elle une solution réelle ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["non", "faux"] }, difficulty: 2 },
    { title: r`Entiers solutions entre moins dix et dix`, prompt: r`Combien de nombres entiers compris entre $-10$ et $10$ au sens large sont solutions de l'inéquation $4x - 3 \le 4x + 2$ ?`, type: "numeric", answer: { type: "numeric", value: 21 }, difficulty: 2 },
    { title: r`Inéquations dont les solutions sont tous les réels`, prompt: r`Parmi les inéquations suivantes, lesquelles ont pour ensemble de solutions $\mathbb{R}$ ?`, type: "multi", options: [r`$0x \ge -2$`, r`$0x \ge 3$`, r`$2x + 1 \le 2x + 4$`, r`$5x + 2 < 5x + 2$`], answer: { type: "multi", correct: [0, 2] }, difficulty: 2 },
    { title: r`Développer puis reconnaître un cas dégénéré`, prompt: r`L'inéquation $3(x + 2) \le 3x + 7$ équivaut à laquelle des propositions suivantes ?`, type: "qcm", options: [r`$\varnothing$`, r`$x \le 1$`, r`$\mathbb{R}$`, r`$x \ge 1$`], answer: { type: "qcm", correct: [2] }, difficulty: 3 },
    { title: r`Paramètre pour annuler le terme en x`, prompt: r`L'inéquation $2(kx + 1) \ge 4x + 5$ se réduit, après développement, à l'inégalité $2 \ge 5$. Quelle est la valeur de $k$ ?`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 3 },
    { title: r`Ensemble vide et inéquation triviale`, prompt: r`Vrai ou faux : l'inéquation $x + 3 \le x + 1$ a pour ensemble de solutions l'ensemble vide. Répondre par « vrai » ou « faux ».`, type: "short", answer: { type: "short", accepted: ["vrai", "oui"] }, difficulty: 3 },
    { title: r`Inéquations identiques avec signe strict`, prompt: r`Combien de nombres réels sont solutions de l'inéquation $7x - 4 < 7x - 4$ ?`, type: "numeric", answer: { type: "numeric", value: 0 }, difficulty: 3 },
    { title: r`Erreur d'interprétation de 0x`, prompt: r`Un élève affirme : « L'inéquation $0x \ge 3$ est vraie pour tout réel $x$. » Quelle conclusion est correcte ?`, type: "qcm", options: [r`Il a raison, car $0 \ge 3$ est vrai`, r`Il a raison, car $0 \times x = 0$ pour tout réel $x$`, r`Il a tort : $0 \ge 3$ est faux, donc l'ensemble des solutions est vide`, r`Il a tort : l'ensemble des solutions est $\{3\}$`], answer: { type: "qcm", correct: [2] }, difficulty: 3 },
    { title: r`Paramètre pour supprimer le terme en x`, prompt: r`Pour quelle valeur du réel $m$ l'inéquation $(m - 3)x + 2 \le 5$ se réduit-elle à une inégalité toujours vraie, sans terme en $x$ ?`, type: "numeric", answer: { type: "numeric", value: 3 }, difficulty: 4 },
    { title: r`Inéquation paramétrique toujours vraie ?`, prompt: r`Soit $a$ un réel. L'inéquation $ax + 1 \ge 2$ est vérifiée par tout réel $x$ lorsque :`, type: "qcm", options: [r`$a = 0$`, r`$a > 0$`, r`$a < 0$`, r`Aucune valeur de $a$`], answer: { type: "qcm", correct: [3] }, difficulty: 4 },
    { title: r`Zéro strictement inférieur à zéro`, prompt: r`Vrai ou faux : l'inéquation $0x < 0$ est vérifiée par tout réel $x$. Répondre par « vrai » ou « faux ».`, type: "short", answer: { type: "short", accepted: ["faux", "non"] }, difficulty: 4 },
    { title: r`Entiers solutions entre moins cinq et cinq`, prompt: r`Combien de nombres entiers relatifs compris entre $-5$ et $5$ au sens large vérifient l'inéquation $2(x - 1) \ge 2x - 5$ ?`, type: "numeric", answer: { type: "numeric", value: 11 }, difficulty: 4 },
    { title: r`Inéquations sans solution réelle`, prompt: r`Parmi les inéquations suivantes, lesquelles n'ont aucune solution réelle ?`, type: "multi", options: [r`$0x \ge 7$`, r`$0x \le -4$`, r`$3x + 2 < 3x + 5$`, r`$4x - 1 > 4x + 2$`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 4 },
  ],
  "2nde-equations-p5-s3": [
    { title: r`Écrire l'ensemble des solutions de x ≤ 4`, prompt: r`Quel est l'ensemble des solutions de l'inéquation $x \le 4$ ?`, type: "qcm", options: [r`$]-\infty\,;\,4]$`, r`$]-\infty\,;\,4[$`, r`$[4\,;\,+\infty[$`, r`$]4\,;\,+\infty[$`], answer: { type: "qcm", correct: [0] }, difficulty: 1 },
    { title: r`Crochet du côté de plus l'infini`, prompt: r`Vrai ou faux : dans l'intervalle $[2\,;\,+\infty[$, le crochet du côté de $+\infty$ est fermé. Répondre par « vrai » ou « faux ».`, type: "short", answer: { type: "short", accepted: ["faux", "non"] }, difficulty: 1 },
    { title: r`Borne inférieure d'un intervalle`, prompt: r`Quelle est la borne inférieure de l'ensemble des solutions de l'inéquation $x > 7$ ?`, type: "numeric", answer: { type: "numeric", value: 7 }, difficulty: 1 },
    { title: r`Intervalle associé à x > -3`, prompt: r`Quel intervalle correspond à l'ensemble des solutions de l'inéquation $x > -3$ ?`, type: "qcm", options: [r`$[-3\,;\,+\infty[$`, r`$]-3\,;\,+\infty[$`, r`$]-\infty\,;\,-3[$`, r`$]-\infty\,;\,-3]$`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Appartenance du nombre 2 à plusieurs intervalles`, prompt: r`Parmi les intervalles suivants, lesquels contiennent le nombre $2$ ?`, type: "multi", options: [r`$[2\,;\,5[$`, r`$]2\,;\,5]$`, r`$]-1\,;\,3]$`, r`$[3\,;\,+\infty[$`], answer: { type: "multi", correct: [0, 2] }, difficulty: 1 },
    { title: r`Entiers d'un intervalle ouvert-fermé`, prompt: r`Combien d'entiers relatifs appartiennent à l'intervalle $]-2\,;\,3]$ ?`, type: "numeric", answer: { type: "numeric", value: 5 }, difficulty: 2 },
    { title: r`Intervalle associé à x ≥ -5`, prompt: r`Quel est l'ensemble des solutions de l'inéquation $x \ge -5$ ?`, type: "qcm", options: [r`$]-\infty\,;\,-5]$`, r`$[-5\,;\,+\infty[$`, r`$]-5\,;\,+\infty[$`, r`$]-\infty\,;\,-5[$`], answer: { type: "qcm", correct: [1] }, difficulty: 2 },
    { title: r`Crochet fermé en 3`, prompt: r`Vrai ou faux : l'intervalle $]-\infty\,;\,3]$ contient le nombre $3$. Répondre par « vrai » ou « faux ».`, type: "short", answer: { type: "short", accepted: ["vrai", "oui"] }, difficulty: 2 },
    { title: r`Entiers entre deux bornes`, prompt: r`Un réel $x$ vérifie $2 \le x < 6$ et $x$ est un entier. Combien y a-t-il de valeurs possibles ?`, type: "numeric", answer: { type: "numeric", value: 4 }, difficulty: 2 },
    { title: r`Appartenance à un intervalle ouvert`, prompt: r`Parmi les nombres suivants, lesquels appartiennent à l'intervalle $]-3\,;\,2[$ ?`, type: "multi", options: [r`$-3$`, r`$-1$`, r`$0$`, r`$2$`], answer: { type: "multi", correct: [1, 2] }, difficulty: 2 },
    { title: r`Double inégalité stricte et large`, prompt: r`Quel ensemble correspond aux réels $x$ tels que $1 < x \le 4$ ?`, type: "qcm", options: [r`$[1\,;\,4[$`, r`$]1\,;\,4[$`, r`$]1\,;\,4]$`, r`$[1\,;\,4]$`], answer: { type: "qcm", correct: [2] }, difficulty: 3 },
    { title: r`Somme des entiers solutions`, prompt: r`Un réel $x$ vérifie $x > -2$ et $x \le 4$. Quelle est la somme de tous les entiers relatifs solutions ?`, type: "numeric", answer: { type: "numeric", value: 9 }, difficulty: 3 },
    { title: r`Reconnaître l'intervalle d'une inéquation large`, prompt: r`L'ensemble des solutions de l'inéquation $x \ge 3$ est-il l'intervalle $[3\,;\,+\infty[$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui", "vrai"] }, difficulty: 3 },
    { title: r`Entiers d'un intervalle ouvert`, prompt: r`Combien de nombres entiers appartiennent à l'intervalle $]-1\,;\,1[$ ?`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 3 },
    { title: r`Double condition et crochets`, prompt: r`L'ensemble des réels vérifiant $x \ge -2$ et $x < 5$ se note :`, type: "qcm", options: [r`$]-2\,;\,5]$`, r`$]-2\,;\,5[$`, r`$[-2\,;\,5]$`, r`$[-2\,;\,5[$`], answer: { type: "qcm", correct: [3] }, difficulty: 3 },
    { title: r`Entiers vérifiant deux conditions`, prompt: r`Combien d'entiers relatifs vérifient à la fois $x \ge -3$ et $x < 2$ ?`, type: "numeric", answer: { type: "numeric", value: 5 }, difficulty: 4 },
    { title: r`Résoudre puis écrire l'ensemble des solutions`, prompt: r`L'inéquation $3x - 1 < 5$ a pour ensemble de solutions :`, type: "qcm", options: [r`$]-\infty\,;\,2]$`, r`$]-\infty\,;\,2[$`, r`$]2\,;\,+\infty[$`, r`$[2\,;\,+\infty[$`], answer: { type: "qcm", correct: [1] }, difficulty: 4 },
    { title: r`Crochet à l'infini dans une demi-droite`, prompt: r`Vrai ou faux : l'intervalle $[0\,;\,+\infty[$ est muni d'un crochet ouvert du côté de $+\infty$. Répondre par « vrai » ou « faux ».`, type: "short", answer: { type: "short", accepted: ["vrai", "oui"] }, difficulty: 4 },
    { title: r`Plus petit entier hors d'un intervalle`, prompt: r`Soit $S = ]-\infty\,;\,3[$ l'ensemble des solutions d'une inéquation. Quel est le plus petit entier relatif n'appartenant pas à $S$ ?`, type: "numeric", answer: { type: "numeric", value: 3 }, difficulty: 4 },
    { title: r`Vrai ou faux sur les intervalles`, prompt: r`Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`L'ensemble des solutions de $x < 4$ est $]-\infty\,;\,4[$`, r`Le nombre $-2$ appartient à l'intervalle $]-2\,;\,+\infty[$`, r`Le nombre $1$ appartient à l'intervalle $]0\,;\,1]$`, r`L'intervalle $[3\,;\,+\infty[$ est muni d'un crochet fermé du côté de $+\infty$`], answer: { type: "multi", correct: [0, 2] }, difficulty: 4 },
  ],
  "2nde-equations-p5-s4": [
    { title: r`Pourquoi ne pas multiplier par une expression contenant x`, prompt: r`Pourquoi ne peut-on pas multiplier les deux membres d'une inéquation par $x - 2$ sans précaution ?`, type: "qcm", options: [r`Parce que $x - 2$ peut être nul ou changer de signe selon $x$`, r`Parce que $x - 2$ n'est jamais positif`, r`Parce que multiplier par une expression n'est jamais permis`, r`Parce que $x$ est l'inconnue`], answer: { type: "qcm", correct: [0] }, difficulty: 1 },
    { title: r`Expression toujours strictement positive`, prompt: r`Vrai ou faux : on peut multiplier les deux membres d'une inéquation par $x^2 + 1$ sans changer le sens, car $x^2 + 1 > 0$ pour tout réel $x$. Répondre par « vrai » ou « faux ».`, type: "short", answer: { type: "short", accepted: ["vrai", "oui"] }, difficulty: 1 },
    { title: r`Multiplier par x dans un quotient`, prompt: r`L'inéquation $\frac{1}{x} \le 2$ est-elle équivalente à $1 \le 2x$ ?`, type: "qcm", options: [r`Oui, toujours`, r`Oui, si $x > 0$ seulement`, r`Oui, si $x < 0$ seulement`, r`Non, jamais`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Discuter le signe avant de multiplier`, prompt: r`Peut-on multiplier les deux membres de l'inéquation $\frac{x-1}{x} > 2$ par $x$ sans discuter le signe de $x$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["non", "faux"] }, difficulty: 1 },
    { title: r`Expressions strictement positives pour tout réel`, prompt: r`Parmi les expressions suivantes, lesquelles sont strictement positives pour tout réel $x$ ?`, type: "multi", options: [r`$x^2 + 1$`, r`$x^2$`, r`$x^2 + 3$`, r`$(x - 1)^2$`], answer: { type: "multi", correct: [0, 2] }, difficulty: 1 },
    { title: r`Valeur qui annule x moins quatre`, prompt: r`L'expression $x - 4$ peut être négative, nulle ou positive selon $x$. Pour quelle valeur de $x$ est-elle nulle ?`, type: "numeric", answer: { type: "numeric", value: 4 }, difficulty: 2 },
    { title: r`Méthode correcte pour une inéquation quotient`, prompt: r`Pour résoudre l'inéquation $\frac{x+1}{x-2} \ge 0$, quelle méthode est correcte ?`, type: "qcm", options: [r`Multiplier par $x - 2$ sans condition`, r`Multiplier par $x - 2$ en changeant le sens`, r`Étudier le signe du quotient dans un tableau de signes`, r`Multiplier par $x - 2$ si $x > 0$`], answer: { type: "qcm", correct: [2] }, difficulty: 2 },
    { title: r`Équivalence de trois sur x supérieur à un`, prompt: r`Vrai ou faux : l'inéquation $\frac{3}{x} > 1$ est équivalente à $3 > x$ pour tout réel $x \ne 0$. Répondre par « vrai » ou « faux ».`, type: "short", answer: { type: "short", accepted: ["faux", "non"] }, difficulty: 2 },
    { title: r`Inéquation quotient sur les réels positifs`, prompt: r`Résoudre dans $]0\,;\,+\infty[$ l'inéquation $\frac{6}{x} \le 3$. Quelle est la borne inférieure des solutions ?`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 2 },
    { title: r`Transformations correctes pour tout réel`, prompt: r`Parmi les transformations suivantes, lesquelles sont correctes pour tout réel $x$ ?`, type: "multi", options: [r`Ajouter $x - 2$ aux deux membres d'une inéquation`, r`Multiplier les deux membres par $x - 2$ sans changer le sens`, r`Diviser les deux membres par $x^2 + 1$ sans changer le sens`, r`Multiplier les deux membres par $x$ lorsque $x < 0$ sans changer le sens`], answer: { type: "multi", correct: [0, 2] }, difficulty: 2 },
    { title: r`Repérer l'erreur de multiplication par x`, prompt: r`Un élève résout $\frac{x-1}{x} > 2$ en écrivant $x - 1 > 2x$, puis conclut $x < -1$. Quel est le problème ?`, type: "qcm", options: [r`Aucun, la solution est correcte`, r`Il a multiplié par $x$ sans discuter le signe de $x$ ; sa conclusion n'est valable que pour $x > 0$`, r`Il aurait fallu écrire $x - 1 < 2x$`, r`Il fallait d'abord développer $x - 1$`], answer: { type: "qcm", correct: [1] }, difficulty: 3 },
    { title: r`Nombre d'entiers solutions d'une inéquation quotient`, prompt: r`Résoudre l'inéquation $\frac{x-1}{x} > 2$. Combien d'entiers relatifs sont solutions ?`, type: "numeric", answer: { type: "numeric", value: 0 }, difficulty: 3 },
    { title: r`Tester moins deux dans une inéquation quotient`, prompt: r`Vrai ou faux : le nombre $-2$ est solution de l'inéquation $\frac{x-1}{x} > 2$. Répondre par « vrai » ou « faux ».`, type: "short", answer: { type: "short", accepted: ["faux", "non"] }, difficulty: 3 },
    { title: r`Borne supérieure d'une inéquation quotient`, prompt: r`Quelle est la borne supérieure de l'ensemble des solutions de l'inéquation $\frac{6}{x} > 2$ ?`, type: "numeric", answer: { type: "numeric", value: 3 }, difficulty: 3 },
    { title: r`Inéquation quotient et ensemble des solutions`, prompt: r`L'inéquation $\frac{x+1}{2x-1} \le 0$ a pour ensemble de solutions :`, type: "qcm", options: [r`$]-1\,;\,\frac{1}{2}]$`, r`$]-\infty\,;\,-1] \cup ]\frac{1}{2}\,;\,+\infty[$`, r`$[-1\,;\,\frac{1}{2}]$`, r`$[-1\,;\,\frac{1}{2}[$`], answer: { type: "qcm", correct: [3] }, difficulty: 3 },
    { title: r`Ramener à zéro puis étudier le signe`, prompt: r`Résoudre l'inéquation $\frac{x-2}{x+1} \ge 1$. Quel est le plus grand entier solution ?`, type: "numeric", answer: { type: "numeric", value: -2 }, difficulty: 4 },
    { title: r`Transformation correcte sans multiplier par x moins trois`, prompt: r`Pour résoudre l'inéquation $\frac{1}{x-3} < 2$, laquelle des transformations est correcte ?`, type: "qcm", options: [r`$\frac{1}{x-3} - 2 < 0$, puis on ramène au même dénominateur et on étudie le signe`, r`$1 < 2(x-3)$`, r`$1 < 2x - 3$`, r`$1 > 2(x-3)$`], answer: { type: "qcm", correct: [0] }, difficulty: 4 },
    { title: r`Ensemble de solutions d'un quotient`, prompt: r`Vrai ou faux : l'inéquation $\frac{x-1}{x-2} > 0$ a pour ensemble de solutions $]-\infty\,;\,1[\, \cup\, ]2\,;\,+\infty[$. Répondre par « vrai » ou « faux ».`, type: "short", answer: { type: "short", accepted: ["vrai", "oui"] }, difficulty: 4 },
    { title: r`Quotient strictement négatif entre moins cinq et cinq`, prompt: r`Le quotient $\frac{x-5}{x+2}$ est strictement négatif. Combien d'entiers relatifs compris entre $-5$ et $5$ au sens large vérifient cette condition ?`, type: "numeric", answer: { type: "numeric", value: 6 }, difficulty: 4 },
    { title: r`Multiplier par une expression en x : vrai ou faux`, prompt: r`Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`Multiplier les deux membres d'une inéquation par une expression contenant $x$ est toujours une opération équivalente`, r`Pour résoudre une inéquation quotient, on peut étudier le signe du numérateur et du dénominateur dans un tableau de signes`, r`Le signe de $x - 2$ dépend de $x$, donc on ne peut pas multiplier par $x - 2$ sans discuter le signe`, r`Diviser les deux membres d'une inéquation par un réel strictement négatif conserve le sens de l'inégalité`], answer: { type: "multi", correct: [1, 2] }, difficulty: 4 },
  ],
  "2nde-equations-p6-s0": [
    { title: r`Signe d'un binôme affine`, prompt: r`Soient $a \ne 0$ et $b$ deux réels, et soit $x_0 = -\dfrac{b}{a}$ le zéro du binôme $ax + b$. Pour quelles valeurs de $x$ le binôme $ax + b$ a-t-il le signe de $a$ ?`, type: "qcm", options: [r`pour $x < x_0$`, r`pour $x = x_0$`, r`pour $x > x_0$`, r`pour tout réel $x$`], answer: { type: "qcm", correct: [2] }, difficulty: 1 },
    { title: r`Zéro du binôme $7x + 14$`, prompt: r`Pour quelle valeur de $x$ le binôme $7x + 14$ s'annule-t-il ?`, type: "numeric", answer: { type: "numeric", value: -2 }, difficulty: 1 },
    { title: r`Signe de $-3x + 6$`, prompt: r`Le binôme $-3x + 6$ est-il strictement positif pour $x < 2$ ? Répondre par « oui » ou « non ».`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 1 },
    { title: r`Signe de $2x - 8$`, prompt: r`Soit $f(x) = 2x - 8$. Parmi les propositions suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`$f$ s'annule en $x = 4$.`, r`$f(x) > 0$ pour $x > 4$.`, r`$f(x) < 0$ pour $x < 4$.`, r`$f(x) > 0$ pour $x < 4$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 1 },
    { title: r`Tableau de signes de $3x + 6$`, prompt: r`Quel est le tableau de signes du binôme $3x + 6$ ?`, type: "qcm", options: [r`positif sur $]-\infty\,;\,-2[$, nul en $-2$, négatif sur $]-2\,;\,+\infty[$`, r`négatif sur $]-\infty\,;\,-2[$, nul en $-2$, positif sur $]-2\,;\,+\infty[$`, r`négatif sur $]-\infty\,;\,2[$, nul en $2$, positif sur $]2\,;\,+\infty[$`, r`positif sur $]-\infty\,;\,2[$, nul en $2$, négatif sur $]2\,;\,+\infty[$`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Zéro de $\dfrac{1}{2}x - 3$`, prompt: r`Pour quelle valeur de $x$ le binôme $\dfrac{1}{2}x - 3$ s'annule-t-il ?`, type: "numeric", answer: { type: "numeric", value: 6 }, difficulty: 2 },
    { title: r`Résolution de $-2x + 5 > 0$`, prompt: r`Quel est l'ensemble des solutions de l'inéquation $-2x + 5 > 0$ ?`, type: "qcm", options: [r`$\left]\dfrac{5}{2}\,;\,+\infty\right[$`, r`$\left]-\infty\,;\,\dfrac{5}{2}\right[$`, r`$\left[\dfrac{5}{2}\,;\,+\infty\right[$`, r`$\left]-\infty\,;\,-\dfrac{5}{2}\right[$`], answer: { type: "qcm", correct: [1] }, difficulty: 2 },
    { title: r`Valeur en $x = 6$`, prompt: r`Le binôme $\dfrac{2}{3}x - 4$ est-il strictement positif en $x = 6$ ? Répondre par « oui » ou « non ».`, type: "short", answer: { type: "short", accepted: ["non"] }, difficulty: 2 },
    { title: r`Signe de $-5x + 15$`, prompt: r`Soit $f(x) = -5x + 15$. Parmi les propositions suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`$f$ s'annule en $x = 3$.`, r`$f(x) > 0$ pour $x < 3$.`, r`$f(x) < 0$ pour $x > 3$.`, r`$f(x) > 0$ pour $x > 3$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 2 },
    { title: r`Plus grand entier solution`, prompt: r`Quel est le plus grand entier $x$ tel que $4x + 9 < 0$ ?`, type: "numeric", answer: { type: "numeric", value: -3 }, difficulty: 2 },
    { title: r`Racine imposée`, prompt: r`Pour quelle valeur de $m$ le binôme $(m - 2)x + 5$ s'annule-t-il en $x = -1$ ?`, type: "numeric", answer: { type: "numeric", value: 7 }, difficulty: 3 },
    { title: r`Coefficient directeur et sens de variation`, prompt: r`Soit $m$ un réel. La fonction affine $f_m(x) = (m - 1)x + 3$ est strictement décroissante sur $\mathbb{R}$ si et seulement si :`, type: "qcm", options: [r`$m > 1$`, r`$m \le 1$`, r`$m > 0$`, r`$m < 1$`], answer: { type: "qcm", correct: [3] }, difficulty: 3 },
    { title: r`Signe du coefficient d'une différence`, prompt: r`Le binôme $\dfrac{x - 2}{3} - \dfrac{x + 1}{2}$ s'écrit $ax + b$ avec $a$ et $b$ réels. Le coefficient $a$ est-il strictement positif ? Répondre par « oui » ou « non ».`, type: "short", answer: { type: "short", accepted: ["non"] }, difficulty: 3 },
    { title: r`Forme factorisée et signe`, prompt: r`Soient $a \ne 0$ et $b$ deux réels, et $x_0 = -\dfrac{b}{a}$ le zéro du binôme $ax + b$. Parmi les propositions suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`Si $a > 0$, alors $ax + b > 0$ équivaut à $x > x_0$.`, r`Si $a < 0$, alors $ax + b > 0$ équivaut à $x < x_0$.`, r`Pour tout réel $x$, $ax + b = a(x - x_0)$.`, r`Le signe de $ax + b$ est toujours celui de $a$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 3 },
    { title: r`Zéro d'une différence de quotients`, prompt: r`Pour quelle valeur de $x$ le binôme $\dfrac{4x + 3}{5} - \dfrac{2x - 1}{2}$ s'annule-t-il ?`, type: "numeric", answer: { type: "numeric", value: 5.5 }, difficulty: 3 },
    { title: r`Positivité sur $[0\,;\,+\infty[$`, prompt: r`Soit $m$ un réel. Le binôme $(m - 3)x + (m + 1)$ est strictement positif pour tout réel $x \ge 0$ si et seulement si :`, type: "qcm", options: [r`$m > 3$`, r`$m \ge 3$`, r`$m < -1$`, r`$m \ge -1$`], answer: { type: "qcm", correct: [1] }, difficulty: 4 },
    { title: r`Racine égale à $2$`, prompt: r`Pour quelle valeur de $m$ le binôme $(m - 1)x + (2m - 3)$ s'annule-t-il en $x = 2$ ?`, type: "numeric", answer: { type: "numeric", value: 1.25 }, difficulty: 4 },
    { title: r`Signe pour $x < 2$`, prompt: r`Soit $m > 0$. Le binôme $2mx - 4m$ est-il strictement négatif pour tout réel $x < 2$ ? Répondre par « oui » ou « non ».`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 4 },
    { title: r`Discussion du signe avec paramètre`, prompt: r`Soit $m \ne 2$ et $f_m(x) = (m - 2)x + 3$. Parmi les propositions suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`Si $m > 2$, alors $f_m$ est strictement croissante sur $\mathbb{R}$.`, r`Si $m < 2$, alors $f_m(x) > 0$ équivaut à $x < \dfrac{3}{2 - m}$.`, r`Si $m > 2$, alors $f_m(x) > 0$ équivaut à $x > -\dfrac{3}{m - 2}$.`, r`Pour tout $m$, $f_m(0) = m + 3$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 4 },
    { title: r`Racine strictement positive`, prompt: r`Quel est la borne supérieure de l'ensemble des réels $m$ tels que le binôme $(2m - 1)x + 3$ s'annule en un réel strictement positif ?`, type: "numeric", answer: { type: "numeric", value: 0.5 }, difficulty: 4 },
  ],
  "2nde-equations-p6-s1": [
    { title: r`Énoncé du moyen mnémotechnique`, prompt: r`Pour étudier le signe d'un binôme $ax + b$ avec $a \ne 0$, quel moyen mnémotechnique utilise-t-on ?`, type: "qcm", options: [r`le signe de $a$ à gauche du zéro`, r`le signe de $a$ à droite du zéro`, r`le signe de $b$ à droite du zéro`, r`le binôme est toujours positif à droite du zéro`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Zéro du binôme $5x - 20$`, prompt: r`Pour quelle valeur de $x$ le binôme $5x - 20$ s'annule-t-il ?`, type: "numeric", answer: { type: "numeric", value: 4 }, difficulty: 1 },
    { title: r`Signe de $3 - x$ avant $3$`, prompt: r`Le binôme $3 - x$ est-il strictement positif pour $x < 3$ ? Répondre par « oui » ou « non ».`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 1 },
    { title: r`Signe de $4x - 12$`, prompt: r`Soit $f(x) = 4x - 12$. Parmi les propositions suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`$f$ s'annule en $x = 3$.`, r`$f(x) > 0$ pour $x > 3$.`, r`$f(x) < 0$ pour $x < 3$.`, r`$f(x) > 0$ pour $x < 3$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 1 },
    { title: r`Tableau de signes de $5 - 3x$`, prompt: r`Quel est le tableau de signes du binôme $5 - 3x$ ?`, type: "qcm", options: [r`négatif sur $]-\infty\,;\,\frac{5}{3}[$, nul en $\frac{5}{3}$, positif sur $]\frac{5}{3}\,;\,+\infty[$`, r`positif sur $]-\infty\,;\,\frac{3}{5}[$, nul en $\frac{3}{5}$, négatif sur $]\frac{3}{5}\,;\,+\infty[$`, r`positif sur $]-\infty\,;\,-\frac{5}{3}[$, nul en $-\frac{5}{3}$, négatif sur $]-\frac{5}{3}\,;\,+\infty[$`, r`positif sur $]-\infty\,;\,\frac{5}{3}[$, nul en $\frac{5}{3}$, négatif sur $]\frac{5}{3}\,;\,+\infty[$`], answer: { type: "qcm", correct: [3] }, difficulty: 1 },
    { title: r`Zéro du binôme $-4x + 7$`, prompt: r`Pour quelle valeur de $x$ le binôme $-4x + 7$ s'annule-t-il ?`, type: "numeric", answer: { type: "numeric", value: 1.75 }, difficulty: 2 },
    { title: r`Résolution de $5 - 2x \ge 0$`, prompt: r`Quel est l'ensemble des solutions de l'inéquation $5 - 2x \ge 0$ ?`, type: "qcm", options: [r`$\left[\dfrac{5}{2}\,;\,+\infty\right[$`, r`$\left]-\infty\,;\,\dfrac{5}{2}\right]$`, r`$\left]-\infty\,;\,-\dfrac{5}{2}\right]$`, r`$\left]-\infty\,;\,\dfrac{5}{2}\right[$`], answer: { type: "qcm", correct: [1] }, difficulty: 2 },
    { title: r`Signe de $-2x + 6$ après $3$`, prompt: r`Le binôme $-2x + 6$ est-il strictement positif pour $x > 3$ ? Répondre par « oui » ou « non ».`, type: "short", answer: { type: "short", accepted: ["non"] }, difficulty: 2 },
    { title: r`Signe de $6 - 2x$`, prompt: r`Soit $f(x) = 6 - 2x$. Parmi les propositions suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`$f$ s'annule en $x = 3$.`, r`$f(x) > 0$ pour $x > 3$.`, r`$f(x) > 0$ pour $x < 3$.`, r`$f(x) < 0$ pour $x > 3$.`], answer: { type: "multi", correct: [0, 2, 3] }, difficulty: 2 },
    { title: r`Plus grand entier solution`, prompt: r`Quel est le plus grand entier $x$ tel que $-3x + 12 > 0$ ?`, type: "numeric", answer: { type: "numeric", value: 3 }, difficulty: 2 },
    { title: r`Retrouver le coefficient $a$`, prompt: r`Soit $f(x) = ax + b$ un binôme affine avec $a > 0$. On sait que $f$ s'annule en $x = 5$ et que $f(0) = -10$. Que vaut $a$ ?`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 3 },
    { title: r`Lire un tableau de signes`, prompt: r`Le tableau de signes d'un binôme $ax + b$ (avec $a \ne 0$) est le suivant : positif sur $]-\infty\,;\,-4[$, nul en $-4$, négatif sur $]-4\,;\,+\infty[$. Que peut-on dire des signes de $a$ et de $b$ ?`, type: "qcm", options: [r`$a > 0$ et $b > 0$`, r`$a < 0$ et $b < 0$`, r`$a > 0$ et $b < 0$`, r`$a < 0$ et $b > 0$`], answer: { type: "qcm", correct: [1] }, difficulty: 3 },
    { title: r`Cas $a < 0$ avant le zéro`, prompt: r`Soit $a < 0$ et $b$ un réel, et soit $x_0$ le zéro du binôme $ax + b$. Le binôme $ax + b$ est-il strictement positif pour $x < x_0$ ? Répondre par « oui » ou « non ».`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 3 },
    { title: r`Signe d'un binôme et position par rapport au zéro`, prompt: r`Soit $a \ne 0$, $b$ un réel, $x_0$ le zéro de $ax + b$ et $f(x) = ax + b$. Parmi les propositions suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`Si $a > 0$, alors $f(x) < 0$ équivaut à $x < x_0$.`, r`Si $a < 0$, alors $f(x) < 0$ équivaut à $x > x_0$.`, r`Le signe de $f(x)$ est le signe de $a$ à droite de $x_0$.`, r`En $x = x_0$, $f(x)$ a le signe de $a$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 3 },
    { title: r`Paramètre pour un zéro donné`, prompt: r`Pour quelle valeur de $k$ le binôme $(k - 1)x + 4$ s'annule-t-il en $x = 2$ ?`, type: "numeric", answer: { type: "numeric", value: -1 }, difficulty: 3 },
    { title: r`Binôme à signes imposés`, prompt: r`Soit $m$ un réel. Le binôme $(m + 2)x + (3 - m)$ a pour tableau de signes : positif sur $]-\infty\,;\,5[$, nul en $5$, négatif sur $]5\,;\,+\infty[$. Quelle est la valeur de $m$ ?`, type: "qcm", options: [r`$m = \dfrac{13}{4}$`, r`$m = -3$`, r`$m = -\dfrac{13}{4}$`, r`$m = -\dfrac{7}{2}$`], answer: { type: "qcm", correct: [2] }, difficulty: 4 },
    { title: r`Zéro d'une fonction affine donnée par deux valeurs`, prompt: r`Soit $f(x) = ax + b$ une fonction affine avec $a \ne 0$, telle que $f(-2) = -5$ et $f(4) = 7$. En quelle valeur de $x$ la fonction $f$ s'annule-t-elle ?`, type: "numeric", answer: { type: "numeric", value: 0.5 }, difficulty: 4 },
    { title: r`Sens de variation déduit de deux valeurs`, prompt: r`Soit $f(x) = ax + b$ un binôme affine avec $a \ne 0$, tel que $f(1) = -2$ et $f(3) = 4$. La fonction $f$ est-elle strictement croissante sur $\mathbb{R}$ ? Répondre par « oui » ou « non ».`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 4 },
    { title: r`Discussion du signe avec paramètre`, prompt: r`Soit $m \ne 1$ et $f(x) = (m - 1)x + (2 - m)$. Parmi les propositions suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`Si $m > 1$, alors le zéro de $f$ est $x_0 = \dfrac{m - 2}{m - 1}$.`, r`Si $m > 1$, alors $f(x) > 0$ équivaut à $x > \dfrac{m - 2}{m - 1}$.`, r`Si $m < 1$, alors $f(x) > 0$ équivaut à $x < \dfrac{m - 2}{m - 1}$.`, r`Pour tout $m \ne 1$, $f(0) = m - 2$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 4 },
    { title: r`Zéro imposé égal à $3$`, prompt: r`Pour quelle valeur de $m$ le binôme $(m - 2)x + (m + 4)$ s'annule-t-il en $x = 3$ ?`, type: "numeric", answer: { type: "numeric", value: 0.5 }, difficulty: 4 },
  ],
  "2nde-equations-p6-s2": [
    { title: r`Valeurs qui annulent un produit`, prompt: r`Quelles sont les valeurs de $x$ qui annulent le produit $(x - 3)(x + 1)$ ?`, type: "qcm", options: [r`$3$ et $1$`, r`$-3$ et $-1$`, r`$3$ et $-1$`, r`$-3$ et $1$`], answer: { type: "qcm", correct: [2] }, difficulty: 1 },
    { title: r`Plus grand zéro d'un produit`, prompt: r`Le produit $(x - 4)(x + 7)$ s'annule en deux valeurs. Quelle est la plus grande de ces valeurs ?`, type: "numeric", answer: { type: "numeric", value: 4 }, difficulty: 1 },
    { title: r`Signe de $(x - 1)(x + 3)$ en $x = 2$`, prompt: r`Le produit $(x - 1)(x + 3)$ est-il strictement positif pour $x = 2$ ? Répondre par « oui » ou « non ».`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 1 },
    { title: r`Signe du produit $(x - 2)(x + 4)$`, prompt: r`Soit $P(x) = (x - 2)(x + 4)$. Parmi les propositions suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`$P$ s'annule en $-4$ et en $2$.`, r`$P(x) > 0$ sur $]-\infty\,;\,-4[ \cup ]2\,;\,+\infty[$.`, r`$P(x) < 0$ sur $]-4\,;\,2[$.`, r`$P(x) < 0$ sur $]2\,;\,+\infty[$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 1 },
    { title: r`Tableau de signes de $(x + 2)(x - 5)$`, prompt: r`Quel est le tableau de signes du produit $(x + 2)(x - 5)$ ?`, type: "qcm", options: [r`négatif sur $]-\infty\,;\,-2[ \cup ]5\,;\,+\infty[$, positif sur $]-2\,;\,5[$`, r`positif sur $]-\infty\,;\,-2[ \cup ]5\,;\,+\infty[$, négatif sur $]-2\,;\,5[$`, r`positif sur $]-\infty\,;\,-5[ \cup ]2\,;\,+\infty[$, négatif sur $]-5\,;\,2[$`, r`positif sur $]-2\,;\,5[$, négatif sur $]-\infty\,;\,-2[ \cup ]5\,;\,+\infty[$`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Plus grand zéro de $(2x - 1)(x + 3)$`, prompt: r`Le produit $(2x - 1)(x + 3)$ s'annule en deux valeurs. Quelle est la plus grande de ces valeurs ?`, type: "numeric", answer: { type: "numeric", value: 0.5 }, difficulty: 2 },
    { title: r`Résolution de $(3x - 1)(2 - x) \le 0$`, prompt: r`Quel est l'ensemble des solutions de l'inéquation $(3x - 1)(2 - x) \le 0$ ?`, type: "qcm", options: [r`$\left]-\infty\,;\,\dfrac{1}{3}\right] \cup [2\,;\,+\infty[$`, r`$\left[\dfrac{1}{3}\,;\,2\right]$`, r`$\left]\dfrac{1}{3}\,;\,2\right[$`, r`$\left]-\infty\,;\,\dfrac{1}{3}\right[ \cup ]2\,;\,+\infty[$`], answer: { type: "qcm", correct: [0] }, difficulty: 2 },
    { title: r`Signe de $(2x + 3)(x - 4)$ en $x = 0$`, prompt: r`Le produit $(2x + 3)(x - 4)$ est-il strictement négatif pour $x = 0$ ? Répondre par « oui » ou « non ».`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 2 },
    { title: r`Inéquations avec $(x - 1)(x + 4)$`, prompt: r`Soit $P(x) = (x - 1)(x + 4)$. Parmi les propositions suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`$P(x) > 0$ a pour ensemble de solutions $]-\infty\,;\,-4[ \cup ]1\,;\,+\infty[$.`, r`$P(x) > 0$ a pour ensemble de solutions $]-4\,;\,1[$.`, r`$P(x) \ge 0$ a pour ensemble de solutions $]-\infty\,;\,-4] \cup [1\,;\,+\infty[$.`, r`$P(x) < 0$ a pour ensemble de solutions $]-4\,;\,1[$.`], answer: { type: "multi", correct: [0, 2, 3] }, difficulty: 2 },
    { title: r`Plus grand entier solution`, prompt: r`Quel est le plus grand entier $x$ tel que $(x - 2)(x + 5) < 0$ ?`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 2 },
    { title: r`Paramètre pour un zéro donné`, prompt: r`Pour quelle valeur de $m$ le produit $(2x - m)(x + 3)$ s'annule-t-il en $x = 4$ ?`, type: "numeric", answer: { type: "numeric", value: 8 }, difficulty: 3 },
    { title: r`Signe de $(a - x)(x - b)$`, prompt: r`Soient $a$ et $b$ deux réels tels que $a < b$. Sur quel ensemble le produit $(a - x)(x - b)$ est-il strictement négatif ?`, type: "qcm", options: [r`$]a\,;\,b[$`, r`$[a\,;\,b]$`, r`$]-\infty\,;\,a[ \cup ]b\,;\,+\infty[$`, r`$]-\infty\,;\,a] \cup [b\,;\,+\infty[$`], answer: { type: "qcm", correct: [2] }, difficulty: 3 },
    { title: r`Signe de $(x + 2)(x - 5)$ après $5$`, prompt: r`Le produit $(x + 2)(x - 5)$ est-il strictement positif pour tout réel $x > 5$ ? Répondre par « oui » ou « non ».`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 3 },
    { title: r`Étude de signe de $(1 - 2x)(x + 3)$`, prompt: r`Soit $P(x) = (1 - 2x)(x + 3)$. Parmi les propositions suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`$P$ s'annule en $-3$ et en $\dfrac{1}{2}$.`, r`$P(x) > 0$ sur $\left]-3\,;\,\dfrac{1}{2}\right[$.`, r`$P(x) < 0$ sur $]-\infty\,;\,-3[ \cup \left]\dfrac{1}{2}\,;\,+\infty\right[$.`, r`$P(x) > 0$ sur $\left]\dfrac{1}{2}\,;\,+\infty\right[$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 3 },
    { title: r`Intervalle solution imposé`, prompt: r`Pour quelle valeur de $m$ l'ensemble des solutions de l'inéquation $(x - m)(x + 1) \le 0$ est-il l'intervalle $[-1\,;\,3]$ ?`, type: "numeric", answer: { type: "numeric", value: 3 }, difficulty: 3 },
    { title: r`Positivité à l'extérieur des racines`, prompt: r`Soit $m$ un réel non nul. Le produit $(x - m)(x - 2m)$ est strictement positif sur $]-\infty\,;\,m[ \cup ]2m\,;\,+\infty[$ si et seulement si :`, type: "qcm", options: [r`$m > 0$`, r`$m < 0$`, r`$m > 1$`, r`$m < -1$`], answer: { type: "qcm", correct: [0] }, difficulty: 4 },
    { title: r`Intervalle solution $[1\,;\,4]$`, prompt: r`Pour quelle valeur de $m$ l'ensemble des solutions de l'inéquation $(x - 1)(x - m) \le 0$ est-il l'intervalle $[1\,;\,4]$ ?`, type: "numeric", answer: { type: "numeric", value: 4 }, difficulty: 4 },
    { title: r`Signe avant les deux racines`, prompt: r`Soient $a$ et $b$ deux réels tels que $a < b$. Le produit $(x - a)(x - b)$ est-il strictement positif pour tout réel $x < a$ ? Répondre par « oui » ou « non ».`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 4 },
    { title: r`Inéquations et paramètre $m$`, prompt: r`Soit $m$ un réel et $P(x) = (x - m)(x + 1)$. Parmi les propositions suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`Si $m > -1$, alors $P(x) \le 0$ a pour ensemble de solutions $[-1\,;\,m]$.`, r`Si $m < -1$, alors $P(x) \le 0$ a pour ensemble de solutions $[m\,;\,-1]$.`, r`Si $m = -1$, alors $P(x) \ge 0$ pour tout réel $x$.`, r`Pour tout réel $m$, $P(x) > 0$ a pour ensemble de solutions $]-\infty\,;\,-1[ \cup ]m\,;\,+\infty[$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 4 },
    { title: r`Négativité sur un intervalle imposé`, prompt: r`Quel est le plus grand réel $m$ tel que le produit $(x - m)(x - 3)$ soit strictement négatif pour tout réel $x \in ]1\,;\,2[$ ?`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 4 },
  ],
  "2nde-equations-p6-s3": [
    { title: r`Zéros d'un produit de trois facteurs`, prompt: r`Quelles sont les valeurs de $x$ qui annulent le produit $(x + 1)(x - 2)(3 - x)$ ?`, type: "qcm", options: [r`$-1$, $2$ et $3$`, r`$1$, $-2$ et $3$`, r`$-1$, $-2$ et $-3$`, r`$1$, $2$ et $-3$`], answer: { type: "qcm", correct: [0] }, difficulty: 1 },
    { title: r`Plus petit zéro du produit`, prompt: r`Le produit $(x + 1)(x - 2)(3 - x)$ s'annule en trois valeurs. Quelle est la plus petite de ces valeurs ?`, type: "numeric", answer: { type: "numeric", value: -1 }, difficulty: 1 },
    { title: r`Signe en $x = 0$`, prompt: r`Le produit $(x + 1)(x - 2)(3 - x)$ est-il strictement négatif pour $x = 0$ ? Répondre par « oui » ou « non ».`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 1 },
    { title: r`Signe de $(x - 1)(x + 2)(x - 3)$`, prompt: r`Soit $P(x) = (x - 1)(x + 2)(x - 3)$. Parmi les propositions suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`$P$ s'annule en $-2$, $1$ et $3$.`, r`$P(x) > 0$ sur $]-2\,;\,1[ \cup ]3\,;\,+\infty[$.`, r`$P(x) < 0$ sur $]-\infty\,;\,-2[ \cup ]1\,;\,3[$.`, r`$P(x) > 0$ sur $]1\,;\,3[$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 1 },
    { title: r`Tableau de signes de $(x + 1)(x - 2)(3 - x)$`, prompt: r`Quel est le tableau de signes du produit $(x + 1)(x - 2)(3 - x)$ ?`, type: "qcm", options: [r`négatif sur $]-\infty\,;\,-1[ \cup ]2\,;\,3[$, positif sur $]-1\,;\,2[ \cup ]3\,;\,+\infty[$`, r`positif sur $]-\infty\,;\,-1[ \cup ]2\,;\,+\infty[$, négatif sur $]-1\,;\,2[$`, r`positif sur $]-\infty\,;\,-1[ \cup ]2\,;\,3[$, négatif sur $]-1\,;\,2[ \cup ]3\,;\,+\infty[$`, r`positif sur $]-1\,;\,2[ \cup ]3\,;\,+\infty[$, négatif sur $]-\infty\,;\,-1[ \cup ]2\,;\,3[$`], answer: { type: "qcm", correct: [2] }, difficulty: 1 },
    { title: r`Zéro compris entre $-1$ et $3$`, prompt: r`Le produit $(2x - 3)(x + 4)(5 - x)$ s'annule en trois valeurs. Laquelle de ces valeurs est strictement comprise entre $-1$ et $3$ ?`, type: "numeric", answer: { type: "numeric", value: 1.5 }, difficulty: 2 },
    { title: r`Résolution de $(x - 1)(x + 2)(x - 4) > 0$`, prompt: r`Quel est l'ensemble des solutions de l'inéquation $(x - 1)(x + 2)(x - 4) > 0$ ?`, type: "qcm", options: [r`$]-2\,;\,1[ \cup ]4\,;\,+\infty[$`, r`$]-\infty\,;\,-2[ \cup ]1\,;\,4[$`, r`$[-2\,;\,1] \cup [4\,;\,+\infty[$`, r`$]1\,;\,4[$`], answer: { type: "qcm", correct: [0] }, difficulty: 2 },
    { title: r`Signe en $x = 2$`, prompt: r`Le produit $(x - 3)(x + 1)(x - 5)$ est-il strictement positif pour $x = 2$ ? Répondre par « oui » ou « non ».`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 2 },
    { title: r`Étude de $(x - 2)(x + 3)(1 - x)$`, prompt: r`Soit $P(x) = (x - 2)(x + 3)(1 - x)$. Parmi les propositions suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`$P(x) > 0$ sur $]-\infty\,;\,-3[ \cup ]1\,;\,2[$.`, r`$P(x) < 0$ sur $]-3\,;\,1[ \cup ]2\,;\,+\infty[$.`, r`$P$ s'annule en $-3$, $1$ et $2$.`, r`$P(x) > 0$ sur $]-3\,;\,1[$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 2 },
    { title: r`Plus grand entier solution`, prompt: r`Quel est le plus grand entier $x$ tel que $(x - 2)(x + 1)(x - 4) < 0$ ?`, type: "numeric", answer: { type: "numeric", value: 3 }, difficulty: 2 },
    { title: r`Paramètre pour un zéro donné`, prompt: r`Pour quelle valeur de $m$ le produit $(x + 1)(2x - m)(x - 4)$ s'annule-t-il en $x = 3$ ?`, type: "numeric", answer: { type: "numeric", value: 6 }, difficulty: 3 },
    { title: r`Résolution de $(x + 1)(x - 2)(3 - x) \ge 0$`, prompt: r`Quel est l'ensemble des solutions de l'inéquation $(x + 1)(x - 2)(3 - x) \ge 0$ ?`, type: "qcm", options: [r`$[-1\,;\,2] \cup [3\,;\,+\infty[$`, r`$]-\infty\,;\,-1] \cup [2\,;\,3]$`, r`$]-\infty\,;\,-1[ \cup ]2\,;\,3[$`, r`$[-1\,;\,3]$`], answer: { type: "qcm", correct: [1] }, difficulty: 3 },
    { title: r`Signe sur $]1\,;\,2[$`, prompt: r`Le produit $(x - 2)(x - 1)(x - 3)$ est-il strictement négatif pour tout réel $x \in ]1\,;\,2[$ ? Répondre par « oui » ou « non ».`, type: "short", answer: { type: "short", accepted: ["non"] }, difficulty: 3 },
    { title: r`Étude de $(2x - 1)(x + 3)(2 - x)$`, prompt: r`Soit $P(x) = (2x - 1)(x + 3)(2 - x)$. Parmi les propositions suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`$P$ s'annule en $-3$, en $\dfrac{1}{2}$ et en $2$.`, r`$P(x) > 0$ sur $\left]-3\,;\,\dfrac{1}{2}\right[ \cup ]2\,;\,+\infty[$.`, r`$P(x) < 0$ sur $\left]-3\,;\,\dfrac{1}{2}\right[ \cup ]2\,;\,+\infty[$.`, r`$P(x) > 0$ sur $\left]-\infty\,;\,-3\right[ \cup \left]\dfrac{1}{2}\,;\,2\right[$.`], answer: { type: "multi", correct: [0, 2, 3] }, difficulty: 3 },
    { title: r`Plus petit entier solution`, prompt: r`Quel est le plus petit entier $x$ tel que $(x + 1)(x - 2)(x - 4) > 0$ ?`, type: "numeric", answer: { type: "numeric", value: 0 }, difficulty: 3 },
    { title: r`Trois facteurs avec paramètre $m > 2$`, prompt: r`Soit $m$ un réel tel que $m > 2$. Sur quel ensemble le produit $(x - 1)(x - 2)(x - m)$ est-il strictement négatif ?`, type: "qcm", options: [r`$]1\,;\,2[ \cup ]m\,;\,+\infty[$`, r`$]-\infty\,;\,1[ \cup ]2\,;\,m[$`, r`$]-\infty\,;\,1[ \cup ]m\,;\,+\infty[$`, r`$]1\,;\,m[$`], answer: { type: "qcm", correct: [1] }, difficulty: 4 },
    { title: r`Positivité sur $]2\,;\,3[$`, prompt: r`Quel est le plus grand réel $m$ tel que le produit $(x - m)(x - 1)(x + 2)$ soit strictement positif pour tout réel $x \in ]2\,;\,3[$ ?`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 4 },
    { title: r`Signe sur $]1\,;\,2[$ avec $m > 3$`, prompt: r`Soit $m > 3$. Le produit $(x - 1)(x - 2)(x - m)$ est-il strictement positif pour tout réel $x \in ]1\,;\,2[$ ? Répondre par « oui » ou « non ».`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 4 },
    { title: r`Discussion du signe avec paramètre $m$`, prompt: r`Soit $m$ un réel et $P_m(x) = (x - 1)(x - m)(x + 2)$. Parmi les propositions suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`Si $m > 1$, alors $P_m(x) \le 0$ a pour ensemble de solutions $]-\infty\,;\,-2] \cup [1\,;\,m]$.`, r`Si $-2 < m < 1$, alors $P_m(x) \le 0$ a pour ensemble de solutions $]-\infty\,;\,-2] \cup [m\,;\,1]$.`, r`Si $m < -2$, alors $P_m(x) \ge 0$ a pour ensemble de solutions $[m\,;\,-2] \cup [1\,;\,+\infty[$.`, r`Pour tout réel $m$, $P_m(0) = -2m$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 4 },
    { title: r`Intervalle solution imposé`, prompt: r`Pour quelle valeur de $m$ l'ensemble des solutions de l'inéquation $(x + 2)(x - m)(x - 3) \le 0$ est-il $]-\infty\,;\,-2] \cup [1\,;\,3]$ ?`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 4 },
  ],
  "2nde-equations-p6-s4": [
    { title: r`Signe d'un carré`, prompt: r`Pour tout réel $x$, le carré $(x - 2)^2$ est :`, type: "qcm", options: [r`positif ou nul`, r`strictement positif`, r`du signe de $x - 2$`, r`négatif ou nul`], answer: { type: "qcm", correct: [0] }, difficulty: 1 },
    { title: r`Zéro d'un carré`, prompt: r`Quelle valeur de $x$ annule $(x - 3)^2$ ?`, type: "numeric", answer: { type: "numeric", value: 3 }, difficulty: 1 },
    { title: r`Un carré est-il toujours strictement positif ?`, prompt: r`Le carré $(x + 1)^2$ est-il strictement positif pour tout réel $x$ ? Répondre par « oui » ou « non ».`, type: "short", answer: { type: "short", accepted: ["non"] }, difficulty: 1 },
    { title: r`Signe de $(x - 2)^2(x + 1)$`, prompt: r`Soit $P(x) = (x - 2)^2(x + 1)$. Parmi les propositions suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`$P$ s'annule en $-1$ et en $2$.`, r`$P(x) \ge 0$ pour tout réel $x \ge -1$.`, r`$P(x) < 0$ pour tout réel $x < -1$.`, r`$P(x) > 0$ sur $]-1\,;\,+\infty[$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 1 },
    { title: r`Tableau de signes de $(x - 1)^2(x + 3)$`, prompt: r`Quel est le tableau de signes du produit $(x - 1)^2(x + 3)$ ?`, type: "qcm", options: [r`négatif sur $]-\infty\,;\,-3[$, nul en $-3$, positif sur $]-3\,;\,+\infty[$`, r`positif sur $]-\infty\,;\,-3[ \cup ]1\,;\,+\infty[$, négatif sur $]-3\,;\,1[$`, r`négatif sur $]-\infty\,;\,-3[ \cup ]1\,;\,+\infty[$, positif sur $]-3\,;\,1[$`, r`négatif sur $]-\infty\,;\,-3[$, nul en $-3$, positif sur $]-3\,;\,1[ \cup ]1\,;\,+\infty[$, nul en $1$`], answer: { type: "qcm", correct: [3] }, difficulty: 1 },
    { title: r`Zéro de $(2x - 5)^2$`, prompt: r`Quelle est la seule valeur de $x$ qui annule $(2x - 5)^2$ ?`, type: "numeric", answer: { type: "numeric", value: 2.5 }, difficulty: 2 },
    { title: r`Résolution de $(x - 1)^2(x + 2) > 0$`, prompt: r`Quel est l'ensemble des solutions de l'inéquation $(x - 1)^2(x + 2) > 0$ ?`, type: "qcm", options: [r`$]-2\,;\,+\infty[$`, r`$]-2\,;\,1[ \cup ]1\,;\,+\infty[$`, r`$]-2\,;\,1[$`, r`$]-\infty\,;\,-2[ \cup ]1\,;\,+\infty[$`], answer: { type: "qcm", correct: [1] }, difficulty: 2 },
    { title: r`Signe de $(x - 2)^2(x + 3)$ en $x = -1$`, prompt: r`Le produit $(x - 2)^2(x + 3)$ est-il strictement négatif pour $x = -1$ ? Répondre par « oui » ou « non ».`, type: "short", answer: { type: "short", accepted: ["non"] }, difficulty: 2 },
    { title: r`Étude de $(x + 3)^2(x - 2)$`, prompt: r`Soit $P(x) = (x + 3)^2(x - 2)$. Parmi les propositions suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`$P$ s'annule en $-3$ et en $2$.`, r`$P(x) \le 0$ pour tout réel $x \le 2$.`, r`$P(x) < 0$ sur $]-\infty\,;\,-3[ \cup ]-3\,;\,2[$.`, r`$P(x) > 0$ sur $]-\infty\,;\,2[$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 2 },
    { title: r`Plus petit entier solution`, prompt: r`Quel est le plus petit entier $x$ tel que $(x - 3)^2(x + 1) > 0$ ?`, type: "numeric", answer: { type: "numeric", value: 0 }, difficulty: 2 },
    { title: r`Plus petit réel $m$ pour $x < 1$`, prompt: r`Quel est le plus petit réel $m$ tel que le produit $(x - 2)^2(x - m)$ soit strictement négatif pour tout réel $x < 1$ ?`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 3 },
    { title: r`Résolution de $(x + 1)^2(x - 2) \le 0$`, prompt: r`Quel est l'ensemble des solutions de l'inéquation $(x + 1)^2(x - 2) \le 0$ ?`, type: "qcm", options: [r`$[-1\,;\,2]$`, r`$]-\infty\,;\,-1] \cup [2\,;\,+\infty[$`, r`$]-\infty\,;\,2]$`, r`$]-\infty\,;\,2[$`], answer: { type: "qcm", correct: [2] }, difficulty: 3 },
    { title: r`Strictement positif sur $]-4\,;\,+\infty[$`, prompt: r`Le produit $(2x - 1)^2(x + 4)$ est-il strictement positif pour tout réel $x > -4$ ? Répondre par « oui » ou « non ».`, type: "short", answer: { type: "short", accepted: ["non"] }, difficulty: 3 },
    { title: r`Étude de $(x - 1)^3(x + 2)$`, prompt: r`Soit $P(x) = (x - 1)^3(x + 2)$. Parmi les propositions suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`$P$ s'annule en $-2$ et en $1$.`, r`$P(x) > 0$ sur $]-\infty\,;\,-2[ \cup ]1\,;\,+\infty[$.`, r`$P(x) < 0$ sur $]-2\,;\,1[$.`, r`$P(x) > 0$ sur $]-2\,;\,1[$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 3 },
    { title: r`Plus grand entier solution`, prompt: r`Quel est le plus grand entier $x$ tel que $(x + 2)^2(x - 5) < 0$ ?`, type: "numeric", answer: { type: "numeric", value: 4 }, difficulty: 3 },
    { title: r`Positivité pour $x > -1$`, prompt: r`Soit $m$ un réel. Le produit $(x - m)^2(x + 1)$ est strictement positif pour tout réel $x > -1$ si et seulement si :`, type: "qcm", options: [r`$m > -1$`, r`$m \ge -1$`, r`$m \le -1$`, r`$m < -1$`], answer: { type: "qcm", correct: [2] }, difficulty: 4 },
    { title: r`Positivité pour $x > 1$`, prompt: r`Quel est le plus grand réel $m$ tel que le produit $(x - m)^2(x - 1)$ soit strictement positif pour tout réel $x > 1$ ?`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 4 },
    { title: r`Signe sur $]-\infty\,;\,2[$ avec $m > 2$`, prompt: r`Soit $m > 2$. Le produit $(x - m)^2(x - 2)$ est-il strictement négatif pour tout réel $x < 2$ ? Répondre par « oui » ou « non ».`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 4 },
    { title: r`Discussion du signe de $(x - 1)^2(x - m)$`, prompt: r`Soit $m$ un réel et $P_m(x) = (x - 1)^2(x - m)$. Parmi les propositions suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`Si $m > 1$, alors $P_m(x) \ge 0$ pour tout réel $x \ge m$.`, r`Si $m < 1$, alors $P_m(x) \le 0$ pour tout réel $x \le m$.`, r`Si $m = 1$, alors $P_m(x) = (x - 1)^3$ et $P_m(x) > 0$ pour tout réel $x > 1$.`, r`Pour tout réel $m$, $P_m(x) < 0$ équivaut à $x < m$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 4 },
    { title: r`Ensemble de solutions imposé`, prompt: r`Quel est le plus petit réel $m$ tel que l'ensemble des solutions de l'inéquation $(x - m)^2(x - 2) < 0$ soit $]-\infty\,;\,2[$ ?`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 4 },
  ],
  "2nde-equations-p7-s0": [
    { title: r`Première étape d'une inéquation produit`, prompt: r`Pour résoudre une inéquation produit, quelle est la démarche à suivre en premier ?`, type: "qcm", options: [r`Développer le produit pour obtenir une somme.`, r`Tout ramener dans un même membre pour comparer à $0$, puis factoriser.`, r`Diviser les deux membres par le premier facteur.`, r`Remplacer $x$ par $0$ pour connaître le signe.`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Entiers solutions de $(x - 1)(x + 3) \ge 0$`, prompt: r`Combien y a-t-il d'entiers relatifs solutions de l'inéquation $(x - 1)(x + 3) \ge 0$ dans l'intervalle $[-5\,;\,5]$ ?`, type: "numeric", answer: { type: "numeric", value: 8 }, difficulty: 1 },
    { title: r`$x = -3$ est-il solution de $(x - 1)(x + 3) > 0$ ?`, prompt: r`Le réel $x = -3$ est-il solution de l'inéquation stricte $(x - 1)(x + 3) > 0$ ? Répondre par « oui » ou par « non ».`, type: "short", answer: { type: "short", accepted: ["non"] }, difficulty: 1 },
    { title: r`Étapes de la méthode générale`, prompt: r`Parmi les affirmations suivantes sur la méthode de résolution d'une inéquation produit, lesquelles sont vraies ?`, type: "multi", options: [r`On ramène tout dans un même membre pour comparer à $0$.`, r`On factorise le membre obtenu.`, r`On construit un tableau de signes.`, r`Pour une inéquation stricte, on inclut les valeurs qui annulent le produit.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 1 },
    { title: r`Valeurs qui annulent $(2x - 1)(3 - x)$`, prompt: r`Quelle est la plus grande valeur de $x$ qui annule le produit $(2x - 1)(3 - x)$ ?`, type: "numeric", answer: { type: "numeric", value: 3 }, difficulty: 1 },
    { title: r`Résoudre $(2x - 1)(3 - x) < 0$`, prompt: r`Quel est l'ensemble des solutions dans $\mathbb{R}$ de l'inéquation $(2x - 1)(3 - x) < 0$ ?`, type: "qcm", options: [r`$S = \left]\dfrac{1}{2}\,;\,3\right[$`, r`$S = \left]-\infty\,;\,\dfrac{1}{2}\right[ \cup ]3\,;\,+\infty[$`, r`$S = \left[\dfrac{1}{2}\,;\,3\right]$`, r`$S = \left]-\infty\,;\,\dfrac{1}{2}\right] \cup [3\,;\,+\infty[$`], answer: { type: "qcm", correct: [1] }, difficulty: 2 },
    { title: r`Entiers solutions de $(2x - 1)(3 - x) < 0$`, prompt: r`Combien y a-t-il d'entiers relatifs solutions de l'inéquation $(2x - 1)(3 - x) < 0$ dans l'intervalle $[-2\,;\,5]$ ?`, type: "numeric", answer: { type: "numeric", value: 5 }, difficulty: 2 },
    { title: r`Solutions de $(x - 1)(x - 3) \le 0$`, prompt: r`L'ensemble des solutions dans $\mathbb{R}$ de l'inéquation $(x - 1)(x - 3) \le 0$ est-il l'intervalle $[1\,;\,3]$ ? Répondre par « oui » ou par « non ».`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 2 },
    { title: r`À propos de $(x - 1)(x - 3) \le 0$`, prompt: r`À propos de l'inéquation $(x - 1)(x - 3) \le 0$ dans $\mathbb{R}$, quelles affirmations sont vraies ?`, type: "multi", options: [r`Les valeurs qui annulent le produit sont $1$ et $3$.`, r`Le produit est négatif ou nul entre $1$ et $3$.`, r`L'ensemble des solutions est $S = [1\,;\,3]$.`, r`L'ensemble des solutions est $S = ]-\infty\,;\,1] \cup [3\,;\,+\infty[$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 2 },
    { title: r`Plus grand entier solution de $x^2 \le 16$`, prompt: r`Quel est le plus grand entier relatif solution de l'inéquation $x^2 \le 16$ ?`, type: "numeric", answer: { type: "numeric", value: 4 }, difficulty: 2 },
    { title: r`Résoudre $x^2 \ge 9$`, prompt: r`Quel est l'ensemble des solutions dans $\mathbb{R}$ de l'inéquation $x^2 \ge 9$ ?`, type: "qcm", options: [r`$S = ]-\infty\,;\,-3] \cup [3\,;\,+\infty[$`, r`$S = [-3\,;\,3]$`, r`$S = ]-\infty\,;\,-3[ \cup ]3\,;\,+\infty[$`, r`$S = [3\,;\,+\infty[$`], answer: { type: "qcm", correct: [0] }, difficulty: 3 },
    { title: r`Entiers solutions de $x^2 \le 9$`, prompt: r`Combien y a-t-il d'entiers relatifs solutions de l'inéquation $x^2 \le 9$ ?`, type: "numeric", answer: { type: "numeric", value: 7 }, difficulty: 3 },
    { title: r`Solutions de $(x - 1)(x + 2)(x - 3) > 0$`, prompt: r`L'inéquation $(x - 1)(x + 2)(x - 3) > 0$ a-t-elle pour ensemble de solutions dans $\mathbb{R}$ la réunion $]-2\,;\,1[ \cup ]3\,;\,+\infty[$ ? Répondre par « oui » ou par « non ».`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 3 },
    { title: r`À propos de $(x - 1)(x + 2)(x - 3) > 0$`, prompt: r`À propos de l'inéquation $(x - 1)(x + 2)(x - 3) > 0$ dans $\mathbb{R}$, quelles affirmations sont vraies ?`, type: "multi", options: [r`Les valeurs qui annulent le produit sont $-2$, $1$ et $3$.`, r`Le produit est strictement positif sur $]-2\,;\,1[$.`, r`Le produit est strictement positif sur $]3\,;\,+\infty[$.`, r`L'ensemble des solutions est $]-\infty\,;\,-2[ \cup ]1\,;\,3[$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 3 },
    { title: r`Entiers solutions de $(x - 1)(x + 2)(x - 3) > 0$`, prompt: r`Combien y a-t-il d'entiers relatifs solutions de l'inéquation $(x - 1)(x + 2)(x - 3) > 0$ dans l'intervalle $[-4\,;\,4]$ ?`, type: "numeric", answer: { type: "numeric", value: 3 }, difficulty: 3 },
    { title: r`Résoudre $(x - 2)^2(x + 1) \le 0$`, prompt: r`Quel est l'ensemble des solutions dans $\mathbb{R}$ de l'inéquation $(x - 2)^2(x + 1) \le 0$ ?`, type: "qcm", options: [r`$S = [-1\,;\,2]$`, r`$S = ]-\infty\,;\,-1[ \cup \{2\}$`, r`$S = ]-\infty\,;\,-1] \cup \{2\}$`, r`$S = ]-\infty\,;\,-1[ \cup ]2\,;\,+\infty[$`], answer: { type: "qcm", correct: [2] }, difficulty: 4 },
    { title: r`Unique solution de $(2x + 6)^2 \le 0$`, prompt: r`Quel est l'unique réel solution de l'inéquation $(2x + 6)^2 \le 0$ ?`, type: "numeric", answer: { type: "numeric", value: -3 }, difficulty: 4 },
    { title: r`Solutions de $x^2 - 4x + 3 \le 0$`, prompt: r`L'ensemble des solutions dans $\mathbb{R}$ de l'inéquation $x^2 - 4x + 3 \le 0$ est-il l'intervalle $[1\,;\,3]$ ? Répondre par « oui » ou par « non ».`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 4 },
    { title: r`À propos de $(x - 2)^2(x + 1) \le 0$`, prompt: r`À propos de l'inéquation $(x - 2)^2(x + 1) \le 0$ dans $\mathbb{R}$, quelles affirmations sont vraies ?`, type: "multi", options: [r`Pour tout $x \neq 2$, on a $(x - 2)^2 > 0$.`, r`Pour $x \neq 2$, le signe du produit est celui de $x + 1$.`, r`L'ensemble des solutions est $S = ]-\infty\,;\,-1] \cup \{2\}$.`, r`L'ensemble des solutions est $S = [-1\,;\,2]$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 4 },
    { title: r`Entiers solutions de $(x - 2)^2(x + 1) \le 0$`, prompt: r`Combien y a-t-il d'entiers relatifs solutions de l'inéquation $(x - 2)^2(x + 1) \le 0$ dans l'intervalle $[-5\,;\,5]$ ?`, type: "numeric", answer: { type: "numeric", value: 6 }, difficulty: 4 },
  ],
  "2nde-equations-p7-s1": [
    { title: r`Signe d'un quotient`, prompt: r`Sur son ensemble de définition, le quotient $\dfrac{A(x)}{B(x)}$ a le même signe que :`, type: "qcm", options: [r`la somme $A(x) + B(x)$.`, r`la différence $A(x) - B(x)$.`, r`le produit $A(x)B(x)$.`, r`le quotient $\dfrac{B(x)}{A(x)}$.`], answer: { type: "qcm", correct: [2] }, difficulty: 1 },
    { title: r`Valeur interdite de $\dfrac{x - 1}{x + 2}$`, prompt: r`Quelle est la valeur interdite du quotient $\dfrac{x - 1}{x + 2}$ ?`, type: "numeric", answer: { type: "numeric", value: -2 }, difficulty: 1 },
    { title: r`$x = -2$ est-il solution de $\dfrac{x - 1}{x + 2} \ge 0$ ?`, prompt: r`Le réel $x = -2$ peut-il être solution de l'inéquation $\dfrac{x - 1}{x + 2} \ge 0$ ? Répondre par « oui » ou par « non ».`, type: "short", answer: { type: "short", accepted: ["non"] }, difficulty: 1 },
    { title: r`Règles des inéquations quotient`, prompt: r`Parmi les affirmations suivantes sur les inéquations quotient, lesquelles sont vraies ?`, type: "multi", options: [r`Sur son ensemble de définition, le quotient a le même signe que le produit du numérateur et du dénominateur.`, r`Les valeurs interdites sont exclues même pour une inégalité large.`, r`Un crochet fermé peut se trouver en une valeur interdite si l'inégalité est large.`, r`Un crochet fermé ne peut se trouver qu'en un zéro du numérateur.`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 1 },
    { title: r`Plus petit entier positif solution de $\dfrac{x - 1}{x + 2} \ge 0$`, prompt: r`Quel est le plus petit entier strictement positif solution de l'inéquation $\dfrac{x - 1}{x + 2} \ge 0$ ?`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 1 },
    { title: r`Résoudre $\dfrac{x - 1}{x + 2} < 0$`, prompt: r`Quel est l'ensemble des solutions dans $\mathbb{R}$ de l'inéquation $\dfrac{x - 1}{x + 2} < 0$ ?`, type: "qcm", options: [r`$S = ]-2\,;\,1[$`, r`$S = ]-\infty\,;\,-2[ \cup ]1\,;\,+\infty[$`, r`$S = [-2\,;\,1]$`, r`$S = ]-2\,;\,1]$`], answer: { type: "qcm", correct: [0] }, difficulty: 2 },
    { title: r`Entiers solutions de $\dfrac{x - 1}{x + 2} \le 0$`, prompt: r`Combien y a-t-il d'entiers relatifs solutions de l'inéquation $\dfrac{x - 1}{x + 2} \le 0$ dans l'intervalle $[-4\,;\,4]$ ?`, type: "numeric", answer: { type: "numeric", value: 3 }, difficulty: 2 },
    { title: r`Solutions de $\dfrac{x - 1}{x + 2} \le 0$`, prompt: r`L'ensemble des solutions dans $\mathbb{R}$ de l'inéquation $\dfrac{x - 1}{x + 2} \le 0$ est-il l'intervalle $]-2\,;\,1]$ ? Répondre par « oui » ou par « non ».`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 2 },
    { title: r`À propos de $\dfrac{x - 1}{x + 2} \le 0$`, prompt: r`À propos de l'inéquation $\dfrac{x - 1}{x + 2} \le 0$ dans $\mathbb{R}$, quelles affirmations sont vraies ?`, type: "multi", options: [r`La valeur interdite est $x = -2$.`, r`La valeur $x = 1$ annule le numérateur et est autorisée.`, r`L'ensemble des solutions est $S = ]-2\,;\,1]$.`, r`L'ensemble des solutions est $S = [-2\,;\,1]$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 2 },
    { title: r`Entiers solutions de $\dfrac{x - 1}{x + 2} \ge 0$`, prompt: r`Combien y a-t-il d'entiers relatifs solutions de l'inéquation $\dfrac{x - 1}{x + 2} \ge 0$ dans l'intervalle $[-4\,;\,4]$ ?`, type: "numeric", answer: { type: "numeric", value: 6 }, difficulty: 2 },
    { title: r`Résoudre $\dfrac{3x - 1}{x - 2} < 2$`, prompt: r`Quel est l'ensemble des solutions dans $\mathbb{R}$ de l'inéquation $\dfrac{3x - 1}{x - 2} < 2$ ?`, type: "qcm", options: [r`$S = ]2\,;\,+\infty[$`, r`$S = ]-\infty\,;\,-3[ \cup ]2\,;\,+\infty[$`, r`$S = [-3\,;\,2]$`, r`$S = ]-3\,;\,2[$`], answer: { type: "qcm", correct: [3] }, difficulty: 3 },
    { title: r`Entiers solutions de $\dfrac{3x - 1}{x - 2} < 2$`, prompt: r`Combien y a-t-il d'entiers relatifs solutions de l'inéquation $\dfrac{3x - 1}{x - 2} < 2$ dans l'intervalle $[-4\,;\,4]$ ?`, type: "numeric", answer: { type: "numeric", value: 4 }, difficulty: 3 },
    { title: r`Peut-on multiplier par $x - 2$ ?`, prompt: r`Pour résoudre l'inéquation $\dfrac{3x - 1}{x - 2} < 2$, peut-on multiplier directement les deux membres par $x - 2$ sans discuter son signe ? Répondre par « oui » ou par « non ».`, type: "short", answer: { type: "short", accepted: ["non"] }, difficulty: 3 },
    { title: r`Étapes de résolution de $\dfrac{3x - 1}{x - 2} < 2$`, prompt: r`Pour résoudre l'inéquation $\dfrac{3x - 1}{x - 2} < 2$, quelles étapes sont correctes ?`, type: "multi", options: [r`Repérer la valeur interdite $x = 2$.`, r`Tout ramener à gauche : $\dfrac{3x - 1}{x - 2} - 2 < 0$.`, r`Réduire au même dénominateur : $\dfrac{x + 3}{x - 2} < 0$.`, r`Multiplier les deux membres par $x - 2$ sans condition.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 3 },
    { title: r`Plus grand entier solution de $\dfrac{x + 3}{x - 2} < 0$`, prompt: r`Quel est le plus grand entier relatif solution de l'inéquation $\dfrac{x + 3}{x - 2} < 0$ ?`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 3 },
    { title: r`Résoudre $\dfrac{x^2 - 4}{x - 1} \le 0$`, prompt: r`Quel est l'ensemble des solutions dans $\mathbb{R}$ de l'inéquation $\dfrac{x^2 - 4}{x - 1} \le 0$ ?`, type: "qcm", options: [r`$S = ]-\infty\,;\,-2] \cup ]1\,;\,2]$`, r`$S = [-2\,;\,1[ \cup [2\,;\,+\infty[$`, r`$S = ]-2\,;\,1[ \cup ]1\,;\,2[$`, r`$S = [-2\,;\,2]$`], answer: { type: "qcm", correct: [0] }, difficulty: 4 },
    { title: r`Entiers solutions de $\dfrac{x^2 - 4}{x - 1} \le 0$`, prompt: r`Combien y a-t-il d'entiers relatifs solutions de l'inéquation $\dfrac{x^2 - 4}{x - 1} \le 0$ dans l'intervalle $[-4\,;\,4]$ ?`, type: "numeric", answer: { type: "numeric", value: 4 }, difficulty: 4 },
    { title: r`Valeur interdite et inégalité large`, prompt: r`Dans la résolution de l'inéquation $\dfrac{x^2 - 4}{x - 1} \le 0$, le réel $x = 1$ peut-il être retenu comme solution parce que l'inégalité est large ? Répondre par « oui » ou par « non ».`, type: "short", answer: { type: "short", accepted: ["non"] }, difficulty: 4 },
    { title: r`À propos de $\dfrac{x^2 - 4}{x - 1} \le 0$`, prompt: r`À propos de l'inéquation $\dfrac{x^2 - 4}{x - 1} \le 0$ dans $\mathbb{R}$, quelles affirmations sont vraies ?`, type: "multi", options: [r`La valeur interdite est $x = 1$.`, r`Pour $x \neq 1$, le quotient a le même signe que $(x - 2)(x + 2)(x - 1)$.`, r`L'ensemble des solutions est $S = ]-\infty\,;\,-2] \cup ]1\,;\,2]$.`, r`Le crochet en $2$ est ouvert car $2$ annule le numérateur.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 4 },
    { title: r`Entiers solutions de $\dfrac{x^2 - 9}{x + 1} \le 0$`, prompt: r`Combien y a-t-il d'entiers relatifs solutions de l'inéquation $\dfrac{x^2 - 9}{x + 1} \le 0$ dans l'intervalle $[-5\,;\,5]$ ?`, type: "numeric", answer: { type: "numeric", value: 7 }, difficulty: 4 },
  ],
  "2nde-equations-p8-s0": [
    { title: r`Distance associée à $|x-3|$`, prompt: r`Sur la droite des réels, $|x-3|$ est la distance entre $x$ et :`, type: "qcm", options: [r`$-3$`, r`$3$`, r`$0$`, r`$x+3$`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Calculer $|-17|$`, prompt: r`Combien vaut $|-17|$ ?`, type: "numeric", answer: { type: "numeric", value: 17 }, difficulty: 1 },
    { title: r`Valeur absolue et signe`, prompt: r`Vrai ou faux : pour tout réel $x$, on a $|x| = x$.`, type: "short", answer: { type: "short", accepted: ["faux", "fausse"] }, difficulty: 1 },
    { title: r`Calculer $|3-8|$`, prompt: r`Combien vaut $|3-8|$ ?`, type: "numeric", answer: { type: "numeric", value: 5 }, difficulty: 1 },
    { title: r`Distance associée à $|x+2|$`, prompt: r`Sur la droite des réels, $|x+2|$ est la distance entre $x$ et :`, type: "qcm", options: [r`$2$`, r`$0$`, r`$-2$`, r`$x+2$`], answer: { type: "qcm", correct: [2] }, difficulty: 1 },
    { title: r`Distance entre 5 et $-3$`, prompt: r`Quelle est la distance entre les réels $5$ et $-3$, c'est-à-dire $|5-(-3)|$ ?`, type: "numeric", answer: { type: "numeric", value: 8 }, difficulty: 2 },
    { title: r`Simplifier $|-x|$`, prompt: r`Pour tout réel $x$, à quoi est égal $|-x|$ ?`, type: "qcm", options: [r`$|x|$`, r`$x$`, r`$-x$`, r`$-|x|$`], answer: { type: "qcm", correct: [0] }, difficulty: 2 },
    { title: r`Égalité $|x|=-x$`, prompt: r`Vrai ou faux : l'égalité $|x| = -x$ est vraie pour tout réel $x \le 0$.`, type: "short", answer: { type: "short", accepted: ["vrai", "vraie"] }, difficulty: 2 },
    { title: r`Plus grande solution de $|x-3|=2$`, prompt: r`Quelle est la plus grande solution de l'équation $|x-3|=2$ ?`, type: "numeric", answer: { type: "numeric", value: 5 }, difficulty: 2 },
    { title: r`Nombres de valeur absolue 4`, prompt: r`Parmi les nombres suivants, lesquels ont pour valeur absolue $4$ ?`, type: "multi", options: [r`$-4$`, r`$4$`, r`$-2$`, r`$0$`], answer: { type: "multi", correct: [0, 1] }, difficulty: 2 },
    { title: r`Somme des solutions de $|x|=5$`, prompt: r`Quelle est la somme des solutions de l'équation $|x|=5$ ?`, type: "numeric", answer: { type: "numeric", value: 0 }, difficulty: 3 },
    { title: r`Résoudre $|x|=3$`, prompt: r`Quel est l'ensemble des réels $x$ tels que $|x|=3$ ?`, type: "qcm", options: [r`$\{3\}$`, r`$\{-3\}$`, r`$\varnothing$`, r`$\{-3\,;\,3\}$`], answer: { type: "qcm", correct: [3] }, difficulty: 3 },
    { title: r`Distance entre $\frac{1}{2}$ et $-\frac{3}{2}$`, prompt: r`Quelle est la distance entre $\frac{1}{2}$ et $-\frac{3}{2}$ ?`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 3 },
    { title: r`Symétrie de la distance`, prompt: r`Vrai ou faux : pour tous réels $a$ et $b$, on a $|a-b| = |b-a|$.`, type: "short", answer: { type: "short", accepted: ["vrai", "vraie"] }, difficulty: 3 },
    { title: r`Expressions égales à $|x-2|$`, prompt: r`Parmi les expressions suivantes, lesquelles sont égales à $|x-2|$ pour tout réel $x$ ?`, type: "multi", options: [r`$|2-x|$`, r`$|x+2|$`, r`$|-(x-2)|$`, r`$|x|-2$`], answer: { type: "multi", correct: [0, 2] }, difficulty: 3 },
    { title: r`Calculer $|x+5|-|x-1|$ en $x=-3$`, prompt: r`Combien vaut $|x+5|-|x-1|$ lorsque $x = -3$ ?`, type: "numeric", answer: { type: "numeric", value: -2 }, difficulty: 4 },
    { title: r`Résoudre $|x-1|=4$`, prompt: r`Quel est l'ensemble des réels $x$ tels que $|x-1|=4$ ?`, type: "qcm", options: [r`$\{-3\,;\,5\}$`, r`$\{5\}$`, r`$\{-3\}$`, r`$\{-4\,;\,4\}$`], answer: { type: "qcm", correct: [0] }, difficulty: 4 },
    { title: r`Produit des solutions de $|2x-1|=5$`, prompt: r`Quel est le produit des solutions de l'équation $|2x-1|=5$ ?`, type: "numeric", answer: { type: "numeric", value: -6 }, difficulty: 4 },
    { title: r`Positivité de la valeur absolue`, prompt: r`Vrai ou faux : pour tout réel $x$, on a $|x| \ge 0$.`, type: "short", answer: { type: "short", accepted: ["vrai", "vraie"] }, difficulty: 4 },
    { title: r`Solutions de $|2x-3|=7$`, prompt: r`Parmi les nombres suivants, lesquels sont solutions de l'équation $|2x-3|=7$ ?`, type: "multi", options: [r`$-2$`, r`$2$`, r`$5$`, r`$7$`], answer: { type: "multi", correct: [0, 2] }, difficulty: 4 },
  ],
  "2nde-equations-p8-s1": [
    { title: r`Plus grande solution de $|x-2|=3$`, prompt: r`Quelle est la plus grande solution de l'équation $|x-2|=3$ ?`, type: "numeric", answer: { type: "numeric", value: 5 }, difficulty: 1 },
    { title: r`Ensemble des solutions de $|x+1|=4$`, prompt: r`Quel est l'ensemble des solutions de l'équation $|x+1|=4$ ?`, type: "qcm", options: [r`$\{-5\,;\,3\}$`, r`$\{-3\,;\,5\}$`, r`$\{3\}$`, r`$\varnothing$`], answer: { type: "qcm", correct: [0] }, difficulty: 1 },
    { title: r`Équation $|x|=-2$`, prompt: r`Vrai ou faux : l'équation $|x|=-2$ n'a aucune solution.`, type: "short", answer: { type: "short", accepted: ["vrai", "vraie"] }, difficulty: 1 },
    { title: r`Plus petite solution de $|2x|=6$`, prompt: r`Quelle est la plus petite solution de l'équation $|2x|=6$ ?`, type: "numeric", answer: { type: "numeric", value: -3 }, difficulty: 1 },
    { title: r`Résoudre $|x-4|=0$`, prompt: r`Quel est l'ensemble des solutions de l'équation $|x-4|=0$ ?`, type: "qcm", options: [r`$\varnothing$`, r`$\{-4\,;\,4\}$`, r`$\{4\}$`, r`$\{0\}$`], answer: { type: "qcm", correct: [2] }, difficulty: 1 },
    { title: r`Somme des solutions de $|x+3|=5$`, prompt: r`Quelle est la somme des solutions de l'équation $|x+3|=5$ ?`, type: "numeric", answer: { type: "numeric", value: -6 }, difficulty: 2 },
    { title: r`Résoudre $|3x-1|=2$`, prompt: r`Quel est l'ensemble des solutions de l'équation $|3x-1|=2$ ?`, type: "qcm", options: [r`$\{1\}$`, r`$\{-\frac{1}{3}\,;\,1\}$`, r`$\{-\frac{1}{3}\}$`, r`$\{-1\,;\,1\}$`], answer: { type: "qcm", correct: [1] }, difficulty: 2 },
    { title: r`Équation $|2x+1|=0$`, prompt: r`Vrai ou faux : l'équation $|2x+1|=0$ a pour unique solution $x=-\frac{1}{2}$.`, type: "short", answer: { type: "short", accepted: ["vrai", "vraie"] }, difficulty: 2 },
    { title: r`Plus grande solution de $|4x-3|=9$`, prompt: r`Quelle est la plus grande solution de l'équation $|4x-3|=9$ ?`, type: "numeric", answer: { type: "numeric", value: 3 }, difficulty: 2 },
    { title: r`Nombres solutions de $|2x-3|=5$`, prompt: r`Parmi les nombres suivants, lesquels sont solutions de l'équation $|2x-3|=5$ ?`, type: "multi", options: [r`$-1$`, r`$1$`, r`$4$`, r`$5$`], answer: { type: "multi", correct: [0, 2] }, difficulty: 2 },
    { title: r`Produit des solutions de $|x-2|=5$`, prompt: r`Quel est le produit des solutions de l'équation $|x-2|=5$ ?`, type: "numeric", answer: { type: "numeric", value: -21 }, difficulty: 3 },
    { title: r`Équation $|x-1|=-4$`, prompt: r`Quel est l'ensemble des solutions de l'équation $|x-1|=-4$ ?`, type: "qcm", options: [r`$S=\{-5\,;\,3\}$`, r`$S=\{-3\,;\,5\}$`, r`$S=\varnothing$`, r`$S=\{4\}$`], answer: { type: "qcm", correct: [2] }, difficulty: 3 },
    { title: r`Équation $|x+4|=-2$`, prompt: r`Vrai ou faux : l'équation $|x+4|=-2$ a pour solution $x=-6$.`, type: "short", answer: { type: "short", accepted: ["faux", "fausse"] }, difficulty: 3 },
    { title: r`Plus grande solution de $|\frac{x}{2}+1|=3$`, prompt: r`Quelle est la plus grande solution de l'équation $\left|\frac{x}{2}+1\right|=3$ ?`, type: "numeric", answer: { type: "numeric", value: 4 }, difficulty: 3 },
    { title: r`Équations ayant pour solution $x=-2$`, prompt: r`Parmi les équations suivantes, lesquelles ont pour solution $x=-2$ ?`, type: "multi", options: [r`$|x|=2$`, r`$|x+2|=0$`, r`$|x-2|=4$`, r`$|x+1|=2$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 3 },
    { title: r`Nombre de solutions de $|x^2-1|=3$`, prompt: r`Combien de solutions réelles l'équation $|x^2-1|=3$ possède-t-elle ?`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 4 },
    { title: r`Résoudre $|x^2-4|=0$`, prompt: r`Quel est l'ensemble des solutions de l'équation $|x^2-4|=0$ ?`, type: "qcm", options: [r`$\{2\}$`, r`$\{-2\}$`, r`$\varnothing$`, r`$\{-2\,;\,2\}$`], answer: { type: "qcm", correct: [3] }, difficulty: 4 },
    { title: r`Produit des solutions de $|2x-1|=7$`, prompt: r`Quel est le produit des solutions de l'équation $|2x-1|=7$ ?`, type: "numeric", answer: { type: "numeric", value: -12 }, difficulty: 4 },
    { title: r`Équation $|x^2+1|=0$`, prompt: r`Vrai ou faux : l'équation $|x^2+1|=0$ a pour solutions $x=1$ et $x=-1$.`, type: "short", answer: { type: "short", accepted: ["faux", "fausse"] }, difficulty: 4 },
    { title: r`Équations ayant exactement deux solutions`, prompt: r`Parmi les équations suivantes, lesquelles ont exactement deux solutions réelles ?`, type: "multi", options: [r`$|x-5|=0$`, r`$|x^2-4|=5$`, r`$|x^2+1|=2$`, r`$|x|=-3$`], answer: { type: "multi", correct: [1, 2] }, difficulty: 4 },
  ],
  "2nde-equations-p8-s2": [
    { title: r`Résoudre $|x|=|x-4|$`, prompt: r`Quelle est la solution de l'équation $|x|=|x-4|$ ?`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 1 },
    { title: r`Résoudre $|x+1|=|3|$`, prompt: r`Quel est l'ensemble des solutions de l'équation $|x+1|=|3|$ ?`, type: "qcm", options: [r`$\{-4\,;\,2\}$`, r`$\{-2\,;\,4\}$`, r`$\{2\}$`, r`$\varnothing$`], answer: { type: "qcm", correct: [0] }, difficulty: 1 },
    { title: r`Égalité $|x|=|-x|$`, prompt: r`Vrai ou faux : pour tout réel $x$, on a $|x|=|-x|$.`, type: "short", answer: { type: "short", accepted: ["vrai", "vraie"] }, difficulty: 1 },
    { title: r`Plus petite solution de $|x-2|=|5|$`, prompt: r`Quelle est la plus petite solution de l'équation $|x-2|=|5|$ ?`, type: "numeric", answer: { type: "numeric", value: -3 }, difficulty: 1 },
    { title: r`Résoudre $|x|=|0|$`, prompt: r`Quel est l'ensemble des solutions de l'équation $|x|=|0|$ ?`, type: "qcm", options: [r`$\varnothing$`, r`$\{0\}$`, r`$\{-1\,;\,1\}$`, r`$\{1\}$`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Résoudre $|x+2|=|x|$`, prompt: r`Quelle est la solution de l'équation $|x+2|=|x|$ ?`, type: "numeric", answer: { type: "numeric", value: -1 }, difficulty: 2 },
    { title: r`Résoudre $|x-1|=|x+3|$`, prompt: r`Quel est l'ensemble des solutions de l'équation $|x-1|=|x+3|$ ?`, type: "qcm", options: [r`$\{-2\}$`, r`$\{1\}$`, r`$\{-1\}$`, r`$\varnothing$`], answer: { type: "qcm", correct: [2] }, difficulty: 2 },
    { title: r`Solutions de $|x-1|=|2x+3|$`, prompt: r`Vrai ou faux : l'équation $|x-1|=|2x+3|$ a pour solutions $-4$ et $-\frac{2}{3}$.`, type: "short", answer: { type: "short", accepted: ["vrai", "vraie"] }, difficulty: 2 },
    { title: r`Plus grande solution de $|2x-1|=|x+2|$`, prompt: r`Quelle est la plus grande solution de l'équation $|2x-1|=|x+2|$ ?`, type: "numeric", answer: { type: "numeric", value: 3 }, difficulty: 2 },
    { title: r`Nombres solutions de $|3x-1|=|x+1|$`, prompt: r`Parmi les nombres suivants, lesquels sont solutions de l'équation $|3x-1|=|x+1|$ ?`, type: "multi", options: [r`$-1$`, r`$0$`, r`$1$`, r`$2$`], answer: { type: "multi", correct: [1, 2] }, difficulty: 2 },
    { title: r`Plus petite solution de $|2x+3|=|x-1|$`, prompt: r`Quelle est la plus petite solution de l'équation $|2x+3|=|x-1|$ ?`, type: "numeric", answer: { type: "numeric", value: -4 }, difficulty: 3 },
    { title: r`Résoudre $|x^2-1|=|x-1|$`, prompt: r`Quel est l'ensemble des solutions de l'équation $|x^2-1|=|x-1|$ ?`, type: "qcm", options: [r`$\{-2\,;\,0\,;\,1\}$`, r`$\{0\,;\,1\}$`, r`$\{-2\,;\,0\}$`, r`$\{-2\,;\,1\}$`], answer: { type: "qcm", correct: [0] }, difficulty: 3 },
    { title: r`Solutions de $|x+2|=|2x-5|$`, prompt: r`Vrai ou faux : l'équation $|x+2|=|2x-5|$ a pour solutions $1$ et $7$.`, type: "short", answer: { type: "short", accepted: ["vrai", "vraie"] }, difficulty: 3 },
    { title: r`Produit des solutions de $|3x+1|=|x-3|$`, prompt: r`Quel est le produit des solutions de l'équation $|3x+1|=|x-3|$ ?`, type: "numeric", answer: { type: "numeric", value: -1 }, difficulty: 3 },
    { title: r`Nombres solutions de $|x+1|=|2x-1|$`, prompt: r`Parmi les nombres suivants, lesquels sont solutions de l'équation $|x+1|=|2x-1|$ ?`, type: "multi", options: [r`$-1$`, r`$0$`, r`$1$`, r`$2$`], answer: { type: "multi", correct: [1, 3] }, difficulty: 3 },
    { title: r`Somme des solutions de $|x^2-4|=|x+2|$`, prompt: r`Quelle est la somme des solutions de l'équation $|x^2-4|=|x+2|$ ?`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 4 },
    { title: r`Résoudre $|x^2-2x|=|x|$`, prompt: r`Quel est l'ensemble des solutions de l'équation $|x^2-2x|=|x|$ ?`, type: "qcm", options: [r`$\{0\,;\,1\}$`, r`$\{0\,;\,1\,;\,3\}$`, r`$\{0\,;\,3\}$`, r`$\{1\,;\,3\}$`], answer: { type: "qcm", correct: [1] }, difficulty: 4 },
    { title: r`Somme des solutions de $|x^2-1|=|x+1|$`, prompt: r`Quelle est la somme des solutions de l'équation $|x^2-1|=|x+1|$ ?`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 4 },
    { title: r`Solutions de $|x^2-16|=|x-4|$`, prompt: r`Vrai ou faux : l'équation $|x^2-16|=|x-4|$ a pour solutions $-5$, $-3$ et $4$.`, type: "short", answer: { type: "short", accepted: ["vrai", "vraie"] }, difficulty: 4 },
    { title: r`Équations ayant exactement deux solutions`, prompt: r`Parmi les équations suivantes, lesquelles ont exactement deux solutions réelles ?`, type: "multi", options: [r`$|x+1|=|2x-1|$`, r`$|x-3|=|2x|$`, r`$|x^2-1|=|x-1|$`, r`$|x^2-4|=|x+2|$`], answer: { type: "multi", correct: [0, 1] }, difficulty: 4 },
  ],
  "2nde-equations-p8-s3": [
    { title: r`Plus grand réel solution de $|x| \le 3$`, prompt: r`Quel est le plus grand réel solution de l'inéquation $|x| \le 3$ ?`, type: "numeric", answer: { type: "numeric", value: 3 }, difficulty: 1 },
    { title: r`Résoudre $|x-2| \le 4$`, prompt: r`Quel est l'ensemble des solutions de l'inéquation $|x-2| \le 4$ ?`, type: "qcm", options: [r`$[-2\,;\,6]$`, r`$[-6\,;\,2]$`, r`$]-\infty\,;\,-2] \cup [6\,;\,+\infty[$`, r`$[-4\,;\,4]$`], answer: { type: "qcm", correct: [0] }, difficulty: 1 },
    { title: r`Encadrement par $|x| \le 5$`, prompt: r`Vrai ou faux : l'inéquation $|x| \le 5$ équivaut à $-5 \le x \le 5$.`, type: "short", answer: { type: "short", accepted: ["vrai", "vraie"] }, difficulty: 1 },
    { title: r`Plus grand entier solution de $|x+1| < 3$`, prompt: r`Quel est le plus grand entier solution de l'inéquation $|x+1| < 3$ ?`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 1 },
    { title: r`Résoudre $|x-3| < 1$`, prompt: r`Quel est l'ensemble des solutions de l'inéquation $|x-3| < 1$ ?`, type: "qcm", options: [r`$[2\,;\,4]$`, r`$]2\,;\,4[$`, r`$]-\infty\,;\,2[ \cup ]4\,;\,+\infty[$`, r`$\varnothing$`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Plus petit entier positif solution de $|x-1| \ge 2$`, prompt: r`Quel est le plus petit entier strictement positif solution de l'inéquation $|x-1| \ge 2$ ?`, type: "numeric", answer: { type: "numeric", value: 3 }, difficulty: 2 },
    { title: r`Résoudre $|x+2| > 3$`, prompt: r`Quel est l'ensemble des solutions de l'inéquation $|x+2| > 3$ ?`, type: "qcm", options: [r`$]-5\,;\,1[$`, r`$[-5\,;\,1]$`, r`$]-\infty\,;\,-5[ \cup ]1\,;\,+\infty[$`, r`$]-\infty\,;\,-5] \cup [1\,;\,+\infty[$`], answer: { type: "qcm", correct: [2] }, difficulty: 2 },
    { title: r`Solutions de $|x-4| \ge 1$`, prompt: r`Vrai ou faux : l'ensemble des solutions de l'inéquation $|x-4| \ge 1$ est $]-\infty\,;\,3] \cup [5\,;\,+\infty[$.`, type: "short", answer: { type: "short", accepted: ["vrai", "vraie"] }, difficulty: 2 },
    { title: r`Plus grand entier solution de $|2x-1| \le 5$`, prompt: r`Quel est le plus grand entier solution de l'inéquation $|2x-1| \le 5$ ?`, type: "numeric", answer: { type: "numeric", value: 3 }, difficulty: 2 },
    { title: r`Entiers solutions de $|x| < 3$`, prompt: r`Parmi les nombres suivants, lesquels sont solutions de l'inéquation $|x| < 3$ ?`, type: "multi", options: [r`$-3$`, r`$-2$`, r`$0$`, r`$3$`], answer: { type: "multi", correct: [1, 2] }, difficulty: 2 },
    { title: r`Plus petit entier positif solution de $|3x+2| \ge 4$`, prompt: r`Quel est le plus petit entier strictement positif solution de l'inéquation $|3x+2| \ge 4$ ?`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 3 },
    { title: r`Résoudre $|2x-3| \le 7$`, prompt: r`Quel est l'ensemble des solutions de l'inéquation $|2x-3| \le 7$ ?`, type: "qcm", options: [r`$[-2\,;\,5]$`, r`$[-5\,;\,2]$`, r`$]-\infty\,;\,-2] \cup [5\,;\,+\infty[$`, r`$[-2\,;\,5[$`], answer: { type: "qcm", correct: [0] }, difficulty: 3 },
    { title: r`Solutions de $|x+3| > 2$`, prompt: r`Vrai ou faux : l'ensemble des solutions de l'inéquation $|x+3| > 2$ est $]-\infty\,;\,-5[ \cup ]-1\,;\,+\infty[$.`, type: "short", answer: { type: "short", accepted: ["vrai", "vraie"] }, difficulty: 3 },
    { title: r`Nombre d'entiers solutions de $|5-x| \le 2$`, prompt: r`Combien d'entiers sont solutions de l'inéquation $|5-x| \le 2$ ?`, type: "numeric", answer: { type: "numeric", value: 5 }, difficulty: 3 },
    { title: r`Solutions de $|2x-5| \ge 3$`, prompt: r`Parmi les nombres suivants, lesquels sont solutions de l'inéquation $|2x-5| \ge 3$ ?`, type: "multi", options: [r`$-1$`, r`$0$`, r`$2$`, r`$4$`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 3 },
    { title: r`Nombre d'entiers solutions de $|3x-4| \le 5$`, prompt: r`Combien d'entiers sont solutions de l'inéquation $|3x-4| \le 5$ ?`, type: "numeric", answer: { type: "numeric", value: 4 }, difficulty: 4 },
    { title: r`Résoudre $|2x-1| > 5$`, prompt: r`Quel est l'ensemble des solutions de l'inéquation $|2x-1| > 5$ ?`, type: "qcm", options: [r`$]-2\,;\,3[$`, r`$[-2\,;\,3]$`, r`$]-\infty\,;\,-2] \cup [3\,;\,+\infty[$`, r`$]-\infty\,;\,-2[ \cup ]3\,;\,+\infty[$`], answer: { type: "qcm", correct: [3] }, difficulty: 4 },
    { title: r`Nombre d'entiers solutions de $|x^2-1| < 3$`, prompt: r`Combien d'entiers sont solutions de l'inéquation $|x^2-1| < 3$ ?`, type: "numeric", answer: { type: "numeric", value: 3 }, difficulty: 4 },
    { title: r`Solutions de $|x^2-1| > 3$`, prompt: r`Vrai ou faux : l'ensemble des solutions de l'inéquation $|x^2-1| > 3$ est $]-\infty\,;\,-2[ \cup ]2\,;\,+\infty[$.`, type: "short", answer: { type: "short", accepted: ["vrai", "vraie"] }, difficulty: 4 },
    { title: r`Solutions de $|x^2-4| \le 5$`, prompt: r`Parmi les nombres suivants, lesquels sont solutions de l'inéquation $|x^2-4| \le 5$ ?`, type: "multi", options: [r`$-4$`, r`$-2$`, r`$0$`, r`$3$`], answer: { type: "multi", correct: [1, 2, 3] }, difficulty: 4 },
  ],
  "2nde-equations-p8-s4": [
    { title: r`Résoudre $|x-3| \le -1$`, prompt: r`Quel est l'ensemble des solutions de l'inéquation $|x-3| \le -1$ ?`, type: "qcm", options: [r`$\varnothing$`, r`$\mathbb{R}$`, r`$\{3\}$`, r`$[-1\,;\,3]$`], answer: { type: "qcm", correct: [0] }, difficulty: 1 },
    { title: r`Inéquation $|x+5| \ge -2$`, prompt: r`Vrai ou faux : l'inéquation $|x+5| \ge -2$ est vérifiée pour tout réel $x$.`, type: "short", answer: { type: "short", accepted: ["vrai", "vraie"] }, difficulty: 1 },
    { title: r`Résoudre $|x-4| \le 0$`, prompt: r`Quelle est la solution de l'inéquation $|x-4| \le 0$ ?`, type: "numeric", answer: { type: "numeric", value: 4 }, difficulty: 1 },
    { title: r`Résoudre $|2x+1| \ge 0$`, prompt: r`Quel est l'ensemble des solutions de l'inéquation $|2x+1| \ge 0$ ?`, type: "qcm", options: [r`$\varnothing$`, r`$\mathbb{R}$`, r`$\{-\frac{1}{2}\}$`, r`$[-\frac{1}{2}\,;\,+\infty[$`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Nombre de solutions de $|x+2| < -3$`, prompt: r`Combien de solutions réelles l'inéquation $|x+2| < -3$ possède-t-elle ?`, type: "numeric", answer: { type: "numeric", value: 0 }, difficulty: 1 },
    { title: r`Inéquation $|x-1| < 0$`, prompt: r`Vrai ou faux : l'inéquation $|x-1| < 0$ n'a aucune solution.`, type: "short", answer: { type: "short", accepted: ["vrai", "vraie"] }, difficulty: 2 },
    { title: r`Résoudre $|3x-2| \le 0$`, prompt: r`Quel est l'ensemble des solutions de l'inéquation $|3x-2| \le 0$ ?`, type: "qcm", options: [r`$\{\frac{2}{3}\}$`, r`$\varnothing$`, r`$\mathbb{R}$`, r`$\{-\frac{2}{3}\}$`], answer: { type: "qcm", correct: [0] }, difficulty: 2 },
    { title: r`Plus grande solution de $|x^2-9| \le 0$`, prompt: r`Quelle est la plus grande solution de l'inéquation $|x^2-9| \le 0$ ?`, type: "numeric", answer: { type: "numeric", value: 3 }, difficulty: 2 },
    { title: r`Entiers solutions de $|x-2| \ge 0$ dans $[-2\,;\,2]$`, prompt: r`Combien d'entiers de l'intervalle $[-2\,;\,2]$ sont solutions de l'inéquation $|x-2| \ge 0$ ?`, type: "numeric", answer: { type: "numeric", value: 5 }, difficulty: 2 },
    { title: r`Inéquations vraies pour tout réel`, prompt: r`Parmi les inéquations suivantes, lesquelles sont vérifiées pour tout réel $x$ ?`, type: "multi", options: [r`$|x-1| \ge 0$`, r`$|x+2| \le 0$`, r`$|x| \ge -5$`, r`$|x-3| < 0$`], answer: { type: "multi", correct: [0, 2] }, difficulty: 2 },
    { title: r`Nombre de solutions de $|x^2-4| \le -1$`, prompt: r`Combien de solutions réelles l'inéquation $|x^2-4| \le -1$ possède-t-elle ?`, type: "numeric", answer: { type: "numeric", value: 0 }, difficulty: 3 },
    { title: r`Résoudre $|x^2-1| \le 0$`, prompt: r`Quel est l'ensemble des solutions de l'inéquation $|x^2-1| \le 0$ ?`, type: "qcm", options: [r`$\{-1\,;\,1\}$`, r`$\{1\}$`, r`$\varnothing$`, r`$\mathbb{R}$`], answer: { type: "qcm", correct: [0] }, difficulty: 3 },
    { title: r`Solutions de $|x^2+1| \le 0$`, prompt: r`Vrai ou faux : l'inéquation $|x^2+1| \le 0$ a pour ensemble de solutions $\mathbb{R}$.`, type: "short", answer: { type: "short", accepted: ["faux", "fausse"] }, difficulty: 3 },
    { title: r`Entiers solutions de $|3x+6| \ge -4$ dans $[-3\,;\,3]$`, prompt: r`Combien d'entiers de l'intervalle $[-3\,;\,3]$ sont solutions de l'inéquation $|3x+6| \ge -4$ ?`, type: "numeric", answer: { type: "numeric", value: 7 }, difficulty: 3 },
    { title: r`Inéquations de solution $\mathbb{R}$`, prompt: r`Parmi les inéquations suivantes, lesquelles ont pour ensemble de solutions $\mathbb{R}$ ?`, type: "multi", options: [r`$|x| \le 0$`, r`$|x-3| \ge -2$`, r`$|x-2| < -1$`, r`$|x+1| \ge 0$`], answer: { type: "multi", correct: [1, 3] }, difficulty: 3 },
    { title: r`Résoudre $|x^2-6x+9| \le 0$`, prompt: r`Quelle est la solution de l'inéquation $|x^2-6x+9| \le 0$ ?`, type: "numeric", answer: { type: "numeric", value: 3 }, difficulty: 4 },
    { title: r`Résoudre $|x^2-2x+2| \le 0$`, prompt: r`Quel est l'ensemble des solutions de l'inéquation $|x^2-2x+2| \le 0$ ?`, type: "qcm", options: [r`$\{1\}$`, r`$\{0\,;\,2\}$`, r`$\varnothing$`, r`$\mathbb{R}$`], answer: { type: "qcm", correct: [2] }, difficulty: 4 },
    { title: r`Entiers solutions de $|x^2-5x+6| \ge 0$ dans $[0\,;\,5]$`, prompt: r`Combien d'entiers de l'intervalle $[0\,;\,5]$ sont solutions de l'inéquation $|x^2-5x+6| \ge 0$ ?`, type: "numeric", answer: { type: "numeric", value: 6 }, difficulty: 4 },
    { title: r`Solutions de $|x^2-4x+5| < 0$`, prompt: r`Vrai ou faux : l'inéquation $|x^2-4x+5| < 0$ a pour ensemble de solutions $\varnothing$.`, type: "short", answer: { type: "short", accepted: ["vrai", "vraie"] }, difficulty: 4 },
    { title: r`Inéquations à solution unique`, prompt: r`Parmi les inéquations suivantes, lesquelles ont exactement une solution réelle ?`, type: "multi", options: [r`$|x^2-1| \le 0$`, r`$|x+1| \le -2$`, r`$|x-4| \le 0$`, r`$|2x+1| \le 0$`], answer: { type: "multi", correct: [2, 3] }, difficulty: 4 },
  ],
  "2nde-equations-p9-s0": [
    { title: r`Résoudre $x^2 = 3x$`, prompt: r`Quel est l'ensemble des solutions de l'équation $x^2 = 3x$ ?`, type: "qcm", options: [r`$S=\{3\}$`, r`$S=\{0\,;\,3\}$`, r`$S=\{0\}$`, r`$S=\{-3\,;\,3\}$`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Somme des solutions de $x^2 = 9$`, prompt: r`Résoudre l'équation $x^2 = 9$. Quelle est la somme des solutions ?`, type: "numeric", answer: { type: "numeric", value: 0 }, difficulty: 1 },
    { title: r`Solutions réelles de $x^2 = -3$`, prompt: r`L'équation $x^2 = -3$ possède-t-elle des solutions réelles ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["non"] }, difficulty: 1 },
    { title: r`Résoudre $-3x > 9$`, prompt: r`Quel est l'ensemble des solutions de l'inéquation $-3x > 9$ ?`, type: "qcm", options: [r`$]-\infty\,;\,-3[$`, r`$]-3\,;\,+\infty[$`, r`$]-\infty\,;\,3[$`, r`$]3\,;\,+\infty[$`], answer: { type: "qcm", correct: [0] }, difficulty: 1 },
    { title: r`Plus petite solution de $(x-1)(x-3) = 0$`, prompt: r`Résoudre l'équation $(x-1)(x-3) = 0$. Quelle est la plus petite solution ?`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 1 },
    { title: r`Division par $x-1$`, prompt: r`Dans l'équation $(x-1)(x-3) = (x-1)(2x+5)$, que se passe-t-il si on divise les deux membres par $x-1$ ?`, type: "qcm", options: [r`on obtient toutes les solutions`, r`on perd la solution $x=1$`, r`on perd la solution $x=3$`, r`l'équation n'a plus de solution`], answer: { type: "qcm", correct: [1] }, difficulty: 2 },
    { title: r`Somme des solutions de $(x-1)(x-3) = (x-1)(2x+5)$`, prompt: r`Résoudre l'équation $(x-1)(x-3) = (x-1)(2x+5)$. Quelle est la somme des solutions ?`, type: "numeric", answer: { type: "numeric", value: -7 }, difficulty: 2 },
    { title: r`Produit égal à $2$`, prompt: r`L'équation $(x-1)(x-2) = 2$ équivaut-elle à $x-1 = 2$ ou $x-2 = 2$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["non"] }, difficulty: 2 },
    { title: r`Équations de solutions $\{-2\,;\,2\}$`, prompt: r`Cocher toutes les équations dont l'ensemble des solutions est $\{-2\,;\,2\}$.`, type: "multi", options: [r`$x^2 = 4$`, r`$x^2 = -4$`, r`$(x-2)(x+2) = 0$`, r`$x^2 = 2$`], answer: { type: "multi", correct: [0, 2] }, difficulty: 2 },
    { title: r`Plus petite solution de $(x-1)(x-2) = 2$`, prompt: r`Résoudre l'équation $(x-1)(x-2) = 2$. Quelle est la plus petite solution ?`, type: "numeric", answer: { type: "numeric", value: 0 }, difficulty: 2 },
    { title: r`Résoudre $\frac{x^2-4}{x-2} = 0$`, prompt: r`Quel est l'ensemble des solutions de l'équation $\frac{x^2-4}{x-2} = 0$ ?`, type: "qcm", options: [r`$S=\{-2\,;\,2\}$`, r`$S=\{2\}$`, r`$S=\{-2\}$`, r`$S=\varnothing$`], answer: { type: "qcm", correct: [2] }, difficulty: 3 },
    { title: r`Somme des solutions de $\frac{x^2-9}{x-3} = 0$`, prompt: r`Résoudre l'équation $\frac{x^2-9}{x-3} = 0$. Quelle est la somme des solutions ?`, type: "numeric", answer: { type: "numeric", value: -3 }, difficulty: 3 },
    { title: r`Écriture de l'ensemble vide`, prompt: r`L'ensemble vide s'écrit-il $\{\varnothing\}$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["non"] }, difficulty: 3 },
    { title: r`Écritures de l'ensemble vide`, prompt: r`Cocher toutes les écritures qui désignent l'ensemble vide.`, type: "multi", options: [r`$\varnothing$`, r`$\{\}$`, r`$\{\varnothing\}$`, r`$\{0\}$`], answer: { type: "multi", correct: [0, 1] }, difficulty: 3 },
    { title: r`Résoudre $x < 2$`, prompt: r`Quel est l'ensemble des solutions de l'inéquation $x < 2$ ?`, type: "qcm", options: [r`$]-\infty\,;\,2]$`, r`$[2\,;\,+\infty[$`, r`$]2\,;\,+\infty[$`, r`$]-\infty\,;\,2[$`], answer: { type: "qcm", correct: [3] }, difficulty: 3 },
    { title: r`Résoudre $\frac{x-1}{x} > 2$`, prompt: r`Quel est l'ensemble des solutions de l'inéquation $\frac{x-1}{x} > 2$ ?`, type: "qcm", options: [r`$]-1\,;\,0[$`, r`$]0\,;\,+\infty[$`, r`$]-\infty\,;\,-1[$`, r`$]-1\,;\,0]$`], answer: { type: "qcm", correct: [0] }, difficulty: 4 },
    { title: r`Entiers solutions de $\frac{x-1}{x+2} \ge 0$`, prompt: r`Parmi les entiers relatifs $x$ tels que $-5 \le x \le 5$, combien vérifient l'inéquation $\frac{x-1}{x+2} \ge 0$ ?`, type: "numeric", answer: { type: "numeric", value: 8 }, difficulty: 4 },
    { title: r`Équation et implication`, prompt: r`Cocher toutes les affirmations vraies.`, type: "multi", options: [r`$x = 2 \Rightarrow x^2 = 4$`, r`$x^2 = 4 \Rightarrow x = 2$`, r`$x^2 = 4$ équivaut à $x = 2$ ou $x = -2$`, r`$x = 2 \Leftrightarrow x^2 = 4$`], answer: { type: "multi", correct: [0, 2] }, difficulty: 4 },
    { title: r`Signe du binôme $5-2x$`, prompt: r`Pour le binôme $5-2x$, quelle ligne de signe est correcte ?`, type: "qcm", options: [r`négatif avant $\frac{5}{2}$, positif après`, r`positif avant $\frac{5}{2}$, négatif après`, r`positif partout`, r`négatif partout`], answer: { type: "qcm", correct: [1] }, difficulty: 4 },
    { title: r`Longueur d'un triangle rectangle`, prompt: r`Un triangle rectangle a pour hypoténuse $5$ et pour côtés de l'angle droit $x$ et $x+1$. Résoudre $x^2+(x+1)^2 = 25$. Quelle valeur positive de $x$ retient-on ?`, type: "numeric", answer: { type: "numeric", value: 3 }, difficulty: 4 },
  ],
  "2nde-equations-p10-s0": [
    { title: r`Équation produit simple`, prompt: r`Résoudre dans $\mathbb{R}$ l'équation $(x-2)(x+5)=0$.`, type: "qcm", options: [r`$\{-2\,;\,5\}$`, r`$\{2\,;\,-5\}$`, r`$\{2\,;\,5\}$`, r`$\{-2\,;\,-5\}$`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Somme des solutions d'un produit nul`, prompt: r`Résoudre l'équation $(2x-3)(x+4)=0$. Donner la somme de ses solutions.`, type: "numeric", answer: { type: "numeric", value: -2.5 }, difficulty: 1 },
    { title: r`Nombre de solutions d'un produit de trois facteurs`, prompt: r`Combien de solutions réelles l'équation $(x-1)(x+2)(x-3)=0$ admet-elle ?`, type: "short", answer: { type: "short", accepted: ["3"] }, difficulty: 1 },
    { title: r`Vérifier des solutions`, prompt: r`Quelles valeurs de $x$ sont solutions de l'équation $(x+1)(2x-5)=0$ ?`, type: "multi", options: [r`$x=-1$`, r`$x=\frac52$`, r`$x=1$`, r`$x=-\frac52$`], answer: { type: "multi", correct: [0, 1] }, difficulty: 1 },
    { title: r`Solutions de $x^2-9=0$`, prompt: r`Quel est l'ensemble des solutions de l'équation $x^2-9=0$ ?`, type: "qcm", options: [r`$\{-3\,;\,3\}$`, r`$\{3\}$`, r`$\{-9\,;\,9\}$`, r`$\{0\,;\,3\}$`], answer: { type: "qcm", correct: [0] }, difficulty: 1 },
    { title: r`Produit nul et différence de carrés`, prompt: r`Résoudre l'équation $(x-3)(x^2-4)=0$. Donner la somme des solutions.`, type: "numeric", answer: { type: "numeric", value: 3 }, difficulty: 2 },
    { title: r`Ne pas diviser par $x-1$`, prompt: r`Résoudre dans $\mathbb{R}$ l'équation $x^2-1=(x-1)(2x+3)$.`, type: "qcm", options: [r`$\{1\,;\,-2\}$`, r`$\{1\,;\,2\}$`, r`$\{-1\,;\,-2\}$`, r`$\{1\}$`], answer: { type: "qcm", correct: [0] }, difficulty: 2 },
    { title: r`Équation avec un facteur commun caché`, prompt: r`Résoudre l'équation $(x+3)^2=(x+3)(2x-1)$. Donner la somme des solutions.`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 2 },
    { title: r`Carré parfait dans un produit nul`, prompt: r`Quelles valeurs de $x$ sont solutions de l'équation $(x^2-2x+1)(x+4)=0$ ?`, type: "multi", options: [r`$x=1$`, r`$x=-1$`, r`$x=4$`, r`$x=-4$`], answer: { type: "multi", correct: [0, 3] }, difficulty: 2 },
    { title: r`Factoriser pour résoudre`, prompt: r`En factorisant, on transforme $(x+2)^2-(x+2)(3x-1)$ en un produit. Donner cette forme factorisée.`, type: "expression", answer: { type: "expression", expected: "(x+2)*(3-2*x)", variable: "x" }, difficulty: 2 },
    { title: r`Produit des solutions`, prompt: r`Résoudre dans $\mathbb{R}$ l'équation $(2x-1)^2=(2x-1)(x+3)$. Donner le produit des solutions.`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 3 },
    { title: r`Équation avec un cube`, prompt: r`Résoudre dans $\mathbb{R}$ l'équation $(x+1)^3=(x+1)(x^2-3x+2)$.`, type: "qcm", options: [r`$\{-1\,;\,-\frac15\}$`, r`$\{-1\,;\,5\}$`, r`$\{1\,;\,\frac15\}$`, r`$\{-1\,;\,\frac15\}$`], answer: { type: "qcm", correct: [3] }, difficulty: 3 },
    { title: r`Étude d'une équation produit`, prompt: r`Soit $(E)$ l'équation $(x-1)(x+2)=(x-1)(2x-3)$. Quelles affirmations sont vraies ?`, type: "multi", options: [r`Les solutions de $(E)$ sont $x=1$ et $x=5$.`, r`L'équation $(E)$ est équivalente à $(x-1)(x-5)=0$.`, r`On peut diviser les deux membres par $x-1$ sans perdre de solution.`, r`La somme des solutions de $(E)$ vaut $6$.`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 3 },
    { title: r`Somme des inverses des solutions`, prompt: r`Résoudre l'équation $(x-1)(x+2)(2x-3)=0$. Donner la somme des inverses de ses solutions.`, type: "numeric", answer: { type: "numeric", value: 1.1666666666666667 }, difficulty: 3 },
    { title: r`Ne pas diviser par $(x+2)^2$`, prompt: r`Résoudre dans $\mathbb{R}$ l'équation $(x+2)^2=(x+2)^3$. Donner la somme des solutions.`, type: "numeric", answer: { type: "numeric", value: -3 }, difficulty: 3 },
    { title: r`Un crochet qui ne s'annule jamais`, prompt: r`Résoudre dans $\mathbb{R}$ l'équation $(x-1)^3=(x-1)(x^2-2x+3)$. Donner la somme des solutions.`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 4 },
    { title: r`Somme des carrés des solutions`, prompt: r`Résoudre dans $\mathbb{R}$ l'équation $(x-1)(x+3)=(x-1)(2x-1)$. Donner la somme des carrés des solutions.`, type: "numeric", answer: { type: "numeric", value: 17 }, difficulty: 4 },
    { title: r`Deux carrés, un facteur commun`, prompt: r`Quel est l'ensemble des solutions de l'équation $(x-1)^2(x+2)=(x-1)(x+2)^2$ ?`, type: "qcm", options: [r`$\{-2\,;\,0\,;\,1\}$`, r`$\{-2\,;\,1\}$`, r`$\{1\}$`, r`$\{-2\}$`], answer: { type: "qcm", correct: [1] }, difficulty: 4 },
    { title: r`Étude de $(x^2-1)(x+2)=(x-1)(x+2)^2$`, prompt: r`Soit $(E)$ l'équation $(x^2-1)(x+2)=(x-1)(x+2)^2$. Quelles affirmations sont vraies ?`, type: "multi", options: [r`Les solutions de $(E)$ sont $x=-2$ et $x=1$.`, r`L'équation $(E)$ est équivalente à $(x-1)(x+2)=0$.`, r`$x=-2$ est une solution double de $(E)$.`, r`La somme des solutions de $(E)$ vaut $-1$.`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 4 },
    { title: r`Différence de deux carrés`, prompt: r`Résoudre dans $\mathbb{R}$ l'équation $(2x-1)^2=(x+3)^2$. Donner la somme des solutions.`, type: "numeric", answer: { type: "numeric", value: 3.3333333333333335 }, difficulty: 4 },
  ],
  "2nde-equations-p10-s1": [
    { title: r`Valeur interdite d'un quotient`, prompt: r`Quelle est la valeur interdite de l'expression $\frac{x^2-5x+6}{x-2}$ ?`, type: "qcm", options: [r`$x=2$`, r`$x=3$`, r`$x=-2$`, r`$x=0$`], answer: { type: "qcm", correct: [0] }, difficulty: 1 },
    { title: r`Quotient nul`, prompt: r`Résoudre dans $\mathbb{R}$ l'équation $\frac{x^2-5x+6}{x-2}=0$. Donner l'unique solution.`, type: "numeric", answer: { type: "numeric", value: 3 }, difficulty: 1 },
    { title: r`Résoudre $\frac{x-3}{x+1}=0$`, prompt: r`Résoudre dans $\mathbb{R}$ l'équation $\frac{x-3}{x+1}=0$.`, type: "qcm", options: [r`$\{-1\}$`, r`$\{3\}$`, r`$\{-1\,;\,3\}$`, r`$\varnothing$`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Valeurs interdites d'un produit au dénominateur`, prompt: r`Quelles valeurs de $x$ sont interdites pour l'expression $\frac{x+2}{(x-1)(x+4)}$ ?`, type: "multi", options: [r`$x=1$`, r`$x=-1$`, r`$x=4$`, r`$x=-4$`], answer: { type: "multi", correct: [0, 3] }, difficulty: 1 },
    { title: r`Zéro d'un quotient`, prompt: r`Résoudre dans $\mathbb{R}$ l'équation $\frac{x}{x-5}=0$. Donner la solution.`, type: "short", answer: { type: "short", accepted: ["0"] }, difficulty: 1 },
    { title: r`Quotient et différence de carrés`, prompt: r`Résoudre dans $\mathbb{R}$ l'équation $\frac{x^2-4}{x-2}=0$. Donner la solution.`, type: "numeric", answer: { type: "numeric", value: -2 }, difficulty: 2 },
    { title: r`Simplifier un quotient`, prompt: r`Pour $x \ne -1$, simplifier l'expression $\frac{x^2-1}{x+1}$.`, type: "expression", answer: { type: "expression", expected: "x-1", variable: "x" }, difficulty: 2 },
    { title: r`Inéquation quotient`, prompt: r`Résoudre dans $\mathbb{R}$ l'inéquation $\frac{x^2-9}{x-3} \le 0$.`, type: "qcm", options: [r`$]-\infty\,;\,-3[$`, r`$]-\infty\,;\,-3]$`, r`$[-3\,;\,+\infty[$`, r`$[-3\,;\,3[\cup]3\,;\,+\infty[$`], answer: { type: "qcm", correct: [1] }, difficulty: 2 },
    { title: r`Quotient nul après factorisation`, prompt: r`Résoudre dans $\mathbb{R}$ l'équation $\frac{x^2-2x}{x-2}=0$. Donner la solution.`, type: "numeric", answer: { type: "numeric", value: 0 }, difficulty: 2 },
    { title: r`Étude de $\frac{x^2-4}{x+2}=0$`, prompt: r`Soit l'équation $(E): \frac{x^2-4}{x+2}=0$. Quelles affirmations sont vraies ?`, type: "multi", options: [r`La valeur interdite est $x=-2$.`, r`Pour $x \ne -2$, l'équation équivaut à $x-2=0$.`, r`La solution de $(E)$ est $x=-2$.`, r`L'unique solution de $(E)$ est $x=2$.`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 2 },
    { title: r`Quotient avec un facteur commun`, prompt: r`Résoudre dans $\mathbb{R}$ l'équation $\frac{x^2-7x+10}{x-2}=0$. Donner la solution.`, type: "numeric", answer: { type: "numeric", value: 5 }, difficulty: 3 },
    { title: r`Inéquation quotient avec valeur interdite`, prompt: r`Résoudre dans $\mathbb{R}$ l'inéquation $\frac{x^2-1}{x+1} \le 0$.`, type: "qcm", options: [r`$]-\infty\,;\,1]$`, r`$[-1\,;\,1]$`, r`$]-\infty\,;\,-1[\cup]-1\,;\,1]$`, r`$]1\,;\,+\infty[$`], answer: { type: "qcm", correct: [2] }, difficulty: 3 },
    { title: r`Un quotient qui n'existe pas`, prompt: r`Résoudre dans $\mathbb{R}$ l'équation $\frac{x^2-4x+4}{x-2}=0$. Donner le nombre de solutions.`, type: "numeric", answer: { type: "numeric", value: 0 }, difficulty: 3 },
    { title: r`Étude d'une fraction rationnelle`, prompt: r`Soit $f(x)=\frac{x^2-3x+2}{x^2-1}$. Quelles affirmations sont vraies ?`, type: "multi", options: [r`L'ensemble de définition de $f$ est $\mathbb{R}$ privé de $-1$ et de $1$.`, r`Pour tout $x \ne -1$ et $x \ne 1$, on a $f(x)=\frac{x-2}{x+1}$.`, r`L'équation $f(x)=0$ a pour unique solution $x=2$.`, r`On a $f(1)=-\frac12$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 3 },
    { title: r`Quotient et trinôme factorisable`, prompt: r`Résoudre dans $\mathbb{R}$ l'équation $\frac{x^2+2x-3}{x-1}=0$. Donner la solution.`, type: "numeric", answer: { type: "numeric", value: -3 }, difficulty: 3 },
    { title: r`Inéquation quotient et simplification`, prompt: r`Résoudre dans $\mathbb{R}$ l'inéquation $\frac{x^2-4x+3}{x-1} \ge 0$.`, type: "qcm", options: [r`$]-\infty\,;\,3]$`, r`$]1\,;\,+\infty[$`, r`$[1\,;\,3]$`, r`$[3\,;\,+\infty[$`], answer: { type: "qcm", correct: [3] }, difficulty: 4 },
    { title: r`Égalité de deux quotients`, prompt: r`Résoudre dans $\mathbb{R}$ l'équation $\frac{x+2}{x-1}=\frac{x-1}{x+2}$. Donner la solution.`, type: "numeric", answer: { type: "numeric", value: -0.5 }, difficulty: 4 },
    { title: r`Étude de $\frac{x^2-9}{x-3}=2(x+1)$`, prompt: r`Soit $(E)$ l'équation $\frac{x^2-9}{x-3}=2(x+1)$. Quelles affirmations sont vraies ?`, type: "multi", options: [r`La valeur interdite est $x=3$.`, r`Pour $x \ne 3$, l'équation $(E)$ équivaut à $x+3=2x+2$.`, r`L'unique solution de $(E)$ est $x=1$.`, r`L'équation $(E)$ admet aussi la solution $x=3$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 4 },
    { title: r`Tableau de signes d'un quotient`, prompt: r`Soit $S$ l'ensemble des solutions de l'inéquation $\frac{x^2-4}{x+1} \le 0$. Combien d'entiers relatifs de l'intervalle $[-6\,;\,6]$ appartiennent à $S$ ?`, type: "numeric", answer: { type: "numeric", value: 8 }, difficulty: 4 },
    { title: r`Quotient avec un carré au dénominateur`, prompt: r`Résoudre dans $\mathbb{R}$ l'inéquation $\frac{x^2-5x+6}{x^2-4x+4} \ge 0$.`, type: "qcm", options: [r`$]-\infty\,;\,2[\cup[3\,;\,+\infty[$`, r`$]-\infty\,;\,2]\cup[3\,;\,+\infty[$`, r`$[2\,;\,3]$`, r`$]2\,;\,3]$`], answer: { type: "qcm", correct: [0] }, difficulty: 4 },
  ],
  "2nde-equations-p10-s2": [
    { title: r`Équation $|x|=3$`, prompt: r`Résoudre dans $\mathbb{R}$ l'équation $|x|=3$.`, type: "qcm", options: [r`$\{-3\,;\,3\}$`, r`$\{3\}$`, r`$\{-3\}$`, r`$\{0\,;\,3\}$`], answer: { type: "qcm", correct: [0] }, difficulty: 1 },
    { title: r`Équation $|x-2|=5$`, prompt: r`Résoudre dans $\mathbb{R}$ l'équation $|x-2|=5$. Donner la somme des solutions.`, type: "numeric", answer: { type: "numeric", value: 4 }, difficulty: 1 },
    { title: r`Valeur absolue nulle`, prompt: r`Résoudre dans $\mathbb{R}$ l'équation $|x+1|=0$.`, type: "qcm", options: [r`$\{1\}$`, r`$\varnothing$`, r`$\{-1\}$`, r`$\{0\}$`], answer: { type: "qcm", correct: [2] }, difficulty: 1 },
    { title: r`Solution positive`, prompt: r`Résoudre dans $\mathbb{R}$ l'équation $|x|=7$. Donner la solution positive.`, type: "short", answer: { type: "short", accepted: ["7"] }, difficulty: 1 },
    { title: r`Vérifier des solutions de $|x-1|=4$`, prompt: r`Quelles valeurs de $x$ vérifient l'équation $|x-1|=4$ ?`, type: "multi", options: [r`$x=5$`, r`$x=-3$`, r`$x=3$`, r`$x=-5$`], answer: { type: "multi", correct: [0, 1] }, difficulty: 1 },
    { title: r`Équation $|2x-1|=7$`, prompt: r`Résoudre dans $\mathbb{R}$ l'équation $|2x-1|=7$. Donner la somme des solutions.`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 2 },
    { title: r`Égalité de deux valeurs absolues`, prompt: r`Résoudre dans $\mathbb{R}$ l'équation $|x-1|=|x+3|$.`, type: "qcm", options: [r`$\{1\}$`, r`$\{-1\}$`, r`$\{0\}$`, r`$\{-2\}$`], answer: { type: "qcm", correct: [1] }, difficulty: 2 },
    { title: r`Équidistance`, prompt: r`Résoudre dans $\mathbb{R}$ l'équation $|x+2|=|x-4|$. Donner la solution.`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 2 },
    { title: r`Vérifier des solutions de $|2x-3|=1$`, prompt: r`Quelles valeurs de $x$ vérifient l'équation $|2x-3|=1$ ?`, type: "multi", options: [r`$x=1$`, r`$x=2$`, r`$x=-1$`, r`$x=-2$`], answer: { type: "multi", correct: [0, 1] }, difficulty: 2 },
    { title: r`Simplifier une somme de valeurs absolues`, prompt: r`Pour tout réel $x \ge 1$, simplifier l'expression $|x-1|+|x+2|$.`, type: "expression", answer: { type: "expression", expected: "2*x+1", variable: "x" }, difficulty: 2 },
    { title: r`Deux valeurs absolues, trois zones`, prompt: r`Résoudre dans $\mathbb{R}$ l'équation $|x-1|+|x+3|=6$. Donner le produit des solutions.`, type: "numeric", answer: { type: "numeric", value: -8 }, difficulty: 3 },
    { title: r`Équation $|x-2|+|x+1|=5$`, prompt: r`Résoudre dans $\mathbb{R}$ l'équation $|x-2|+|x+1|=5$.`, type: "qcm", options: [r`$\{-3\,;\,2\}$`, r`$\{2\,;\,3\}$`, r`$\{-2\,;\,-3\}$`, r`$\{-2\,;\,3\}$`], answer: { type: "qcm", correct: [3] }, difficulty: 3 },
    { title: r`Deux valeurs absolues de premier degré`, prompt: r`Résoudre dans $\mathbb{R}$ l'équation $|2x+1|=|x-3|$. Donner la somme des solutions.`, type: "numeric", answer: { type: "numeric", value: -3.3333333333333335 }, difficulty: 3 },
    { title: r`Étude de $|x-1|+|x+2|=3$`, prompt: r`Soit $(E)$ l'équation $|x-1|+|x+2|=3$. Quelles affirmations sont vraies ?`, type: "multi", options: [r`Les solutions sont les réels de l'intervalle $[-2\,;\,1]$.`, r`$x=0$ est solution de $(E)$.`, r`$x=2$ est solution de $(E)$.`, r`$(E)$ admet exactement $4$ solutions entières.`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 3 },
    { title: r`Valeur absolue imbriquée`, prompt: r`Résoudre dans $\mathbb{R}$ l'équation $\big||x-2|-1\big|=3$. Donner le produit des solutions.`, type: "numeric", answer: { type: "numeric", value: -12 }, difficulty: 3 },
    { title: r`Somme pondérée de valeurs absolues`, prompt: r`Résoudre dans $\mathbb{R}$ l'équation $|x-1|+2|x-2|=5$. Donner la plus grande solution.`, type: "numeric", answer: { type: "numeric", value: 3.3333333333333335 }, difficulty: 4 },
    { title: r`Différence de deux valeurs absolues`, prompt: r`Résoudre dans $\mathbb{R}$ l'équation $|x+1|-|x-3|=2$.`, type: "qcm", options: [r`$\{2\}$`, r`$[-1\,;\,3]$`, r`$\{-1\,;\,3\}$`, r`$\varnothing$`], answer: { type: "qcm", correct: [0] }, difficulty: 4 },
    { title: r`Double valeur absolue`, prompt: r`Résoudre dans $\mathbb{R}$ l'équation $\big||x-3|-2\big|=5$. Donner la somme des solutions.`, type: "numeric", answer: { type: "numeric", value: 6 }, difficulty: 4 },
    { title: r`Étude de $|x-2|+|x-5|=3$`, prompt: r`Soit $(E)$ l'équation $|x-2|+|x-5|=3$. Quelles affirmations sont vraies ?`, type: "multi", options: [r`L'ensemble des solutions de $(E)$ est $[2\,;\,5]$.`, r`$x=3.5$ est solution de $(E)$.`, r`$x=1$ est solution de $(E)$.`, r`L'équation $(E)$ admet une infinité de solutions.`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 4 },
    { title: r`Valeur absolue et second membre`, prompt: r`Résoudre dans $\mathbb{R}$ l'équation $|2x-1|=4-x$. Donner la somme des solutions.`, type: "numeric", answer: { type: "numeric", value: -1.3333333333333333 }, difficulty: 4 },
  ],
  "2nde-equations-p10-s3": [
    { title: r`Encadrement $|x| \le 3$`, prompt: r`Quel est l'ensemble des solutions de l'inéquation $|x| \le 3$ ?`, type: "qcm", options: [r`$]-\infty\,;\,-3]\cup[3\,;\,+\infty[$`, r`$[-3\,;\,3]$`, r`$[-3\,;\,3[$`, r`$[0\,;\,3]$`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Encadrement $|x-2| \le 5$`, prompt: r`Résoudre dans $\mathbb{R}$ l'inéquation $|x-2| \le 5$. Donner la somme des bornes de l'intervalle solution.`, type: "numeric", answer: { type: "numeric", value: 4 }, difficulty: 1 },
    { title: r`Encadrement strict $|x+1| < 2$`, prompt: r`Quel est l'ensemble des solutions de l'inéquation $|x+1| < 2$ ?`, type: "qcm", options: [r`$]-3\,;\,1[$`, r`$[-3\,;\,1]$`, r`$]-1\,;\,3[$`, r`$]-\infty\,;\,-3[\cup]1\,;\,+\infty[$`], answer: { type: "qcm", correct: [0] }, difficulty: 1 },
    { title: r`Valeur absolue strictement négative`, prompt: r`Combien de solutions réelles l'inéquation $|x|<0$ admet-elle ?`, type: "short", answer: { type: "short", accepted: ["0"] }, difficulty: 1 },
    { title: r`Vérifier des solutions de $|x-1| \le 3$`, prompt: r`Quelles valeurs de $x$ sont solutions de l'inéquation $|x-1| \le 3$ ?`, type: "multi", options: [r`$x=-2$`, r`$x=0$`, r`$x=4$`, r`$x=5$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 1 },
    { title: r`Nombre d'entiers solutions de $|2x-1| \le 7$`, prompt: r`Résoudre dans $\mathbb{R}$ l'inéquation $|2x-1| \le 7$. Combien d'entiers relatifs sont solutions ?`, type: "numeric", answer: { type: "numeric", value: 8 }, difficulty: 2 },
    { title: r`Simplifier une somme sur un intervalle`, prompt: r`Pour tout réel $x$ de l'intervalle $[1\,;\,4]$, simplifier l'expression $|x-1|+|x-4|$.`, type: "expression", answer: { type: "expression", expected: "3", variable: "x" }, difficulty: 2 },
    { title: r`Inéquation $|x-2| > 1$`, prompt: r`Quel est l'ensemble des solutions de l'inéquation $|x-2| > 1$ ?`, type: "qcm", options: [r`$[1\,;\,3]$`, r`$]-\infty\,;\,1]\cup[3\,;\,+\infty[$`, r`$]1\,;\,3[$`, r`$]-\infty\,;\,1[\cup]3\,;\,+\infty[$`], answer: { type: "qcm", correct: [3] }, difficulty: 2 },
    { title: r`Entiers solutions de $|x+3| \ge 2$`, prompt: r`Parmi les entiers relatifs de l'intervalle $[-6\,;\,0]$, combien sont solutions de l'inéquation $|x+3| \ge 2$ ?`, type: "numeric", answer: { type: "numeric", value: 4 }, difficulty: 2 },
    { title: r`Vérifier des solutions de $|2x+1| \le 5$`, prompt: r`Quelles valeurs de $x$ sont solutions de l'inéquation $|2x+1| \le 5$ ?`, type: "multi", options: [r`$x=-4$`, r`$x=-3$`, r`$x=2$`, r`$x=2.5$`], answer: { type: "multi", correct: [1, 2] }, difficulty: 2 },
    { title: r`Inéquation $|x-1| \le 2x+3$`, prompt: r`Résoudre dans $\mathbb{R}$ l'inéquation $|x-1| \le 2x+3$. Donner le plus petit entier relatif solution.`, type: "numeric", answer: { type: "numeric", value: 0 }, difficulty: 3 },
    { title: r`Inéquation $|2x-1| < x+4$`, prompt: r`Quel est l'ensemble des solutions de l'inéquation $|2x-1| < x+4$ ?`, type: "qcm", options: [r`$[-1\,;\,5]$`, r`$]-\infty\,;\,-1[\cup]5\,;\,+\infty[$`, r`$]-1\,;\,5[$`, r`$]-4\,;\,5[$`], answer: { type: "qcm", correct: [2] }, difficulty: 3 },
    { title: r`Étude de $|x-2| \le 2x-5$`, prompt: r`Soit $(I)$ l'inéquation $|x-2| \le 2x-5$. Quelles affirmations sont vraies ?`, type: "multi", options: [r`L'ensemble des solutions est $[3\,;\,+\infty[$.`, r`$x=2.5$ est solution de $(I)$.`, r`Le réel $x=3$ est solution de $(I)$.`, r`Pour tout $x \ge 3$, on a $2x-5 \ge 0$.`], answer: { type: "multi", correct: [0, 2, 3] }, difficulty: 3 },
    { title: r`Somme de deux valeurs absolues`, prompt: r`Résoudre dans $\mathbb{R}$ l'inéquation $|x+2|+|x-3| \le 7$. Donner la somme des bornes de l'intervalle solution.`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 3 },
    { title: r`Borne supérieure d'une inéquation`, prompt: r`Résoudre dans $\mathbb{R}$ l'inéquation $|x-1|+|x+2| \le 4$. Donner la plus grande solution.`, type: "numeric", answer: { type: "numeric", value: 1.5 }, difficulty: 3 },
    { title: r`Inéquation $|3x-2| \le x+6$`, prompt: r`Quel est l'ensemble des solutions de l'inéquation $|3x-2| \le x+6$ ?`, type: "qcm", options: [r`$[-1\,;\,4]$`, r`$]-1\,;\,4[$`, r`$[-6\,;\,4]$`, r`$]-\infty\,;\,-1]\cup[4\,;\,+\infty[$`], answer: { type: "qcm", correct: [0] }, difficulty: 4 },
    { title: r`Trois zones et second membre`, prompt: r`Résoudre dans $\mathbb{R}$ l'inéquation $|2x-1|+|x+2| \le 5$. Combien d'entiers relatifs sont solutions ?`, type: "numeric", answer: { type: "numeric", value: 4 }, difficulty: 4 },
    { title: r`Comparaison de deux distances`, prompt: r`Quel est l'ensemble des solutions de l'inéquation $|x-2| \ge |x+4|$ ?`, type: "qcm", options: [r`$[-1\,;\,+\infty[$`, r`$]-1\,;\,+\infty[$`, r`$]-\infty\,;\,-1]$`, r`$[-1\,;\,1]$`], answer: { type: "qcm", correct: [0] }, difficulty: 4 },
    { title: r`Étude de $|x-3| < 2x-1$`, prompt: r`Soit $(I)$ l'inéquation $|x-3| < 2x-1$. Quelles affirmations sont vraies ?`, type: "multi", options: [r`L'ensemble des solutions est $]\frac43\,;\,+\infty[$.`, r`$x=1$ est solution de $(I)$.`, r`$x=2$ est solution de $(I)$.`, r`Pour tout $x>\frac43$, on a $2x-1>0$.`], answer: { type: "multi", correct: [0, 2, 3] }, difficulty: 4 },
    { title: r`Inéquation $|x+1|+|x-3| \ge 6$`, prompt: r`Parmi les entiers relatifs de l'intervalle $[-6\,;\,6]$, combien sont solutions de l'inéquation $|x+1|+|x-3| \ge 6$ ?`, type: "numeric", answer: { type: "numeric", value: 8 }, difficulty: 4 },
  ],
  "2nde-equations-p10-s4": [
    { title: r`Cas dégénéré de $(m-1)x=m^2-1$`, prompt: r`Dans l'équation $(m-1)x=m^2-1$, que se passe-t-il lorsque $m=1$ ?`, type: "qcm", options: [r`Une unique solution $x=2$.`, r`Aucune solution.`, r`Une infinité de solutions : $S=\mathbb{R}$.`, r`Une unique solution $x=0$.`], answer: { type: "qcm", correct: [2] }, difficulty: 1 },
    { title: r`Valeur interdite du paramètre`, prompt: r`L'équation $(m-2)x=5$ admet une unique solution pour tout réel $m$ différent de quelle valeur ?`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 1 },
    { title: r`Équation vraie pour tout $x$`, prompt: r`Pour quelle valeur de $m$ l'équation $(m+3)x=m+3$ est-elle vraie pour tout réel $x$ ?`, type: "qcm", options: [r`$m=-3$`, r`$m=3$`, r`$m=0$`, r`$m=-1$`], answer: { type: "qcm", correct: [0] }, difficulty: 1 },
    { title: r`Paramètres donnant une solution unique`, prompt: r`Parmi les valeurs suivantes de $m$, lesquelles rendent l'équation $(m-1)x=m^2-1$ pourvue d'une unique solution ?`, type: "multi", options: [r`$m=0$`, r`$m=1$`, r`$m=2$`, r`$m=-1$`], answer: { type: "multi", correct: [0, 2, 3] }, difficulty: 1 },
    { title: r`Valeur du paramètre pour une infinité de solutions`, prompt: r`L'équation $(m-1)x=m^2-1$ admet une infinité de solutions pour $m$ égal à quelle valeur ?`, type: "short", answer: { type: "short", accepted: ["1"] }, difficulty: 1 },
    { title: r`Solution en fonction du paramètre`, prompt: r`Pour $m \ne 2$, l'équation $(m-2)x=m^2-5m+6$ admet une unique solution. Exprimer cette solution en fonction de $m$.`, type: "expression", answer: { type: "expression", expected: "m-3", variable: "m" }, difficulty: 2 },
    { title: r`Équation impossible`, prompt: r`Pour quelle valeur de $m$ l'équation $(2m-1)x=m+2$ n'admet-elle aucune solution ?`, type: "qcm", options: [r`$m=-2$`, r`$m=\frac12$`, r`$m=2$`, r`$m=0$`], answer: { type: "qcm", correct: [1] }, difficulty: 2 },
    { title: r`Compter les paramètres donnant une solution unique`, prompt: r`Combien d'entiers $m$ de l'intervalle $[-5\,;\,5]$ rendent l'équation $(m-2)x=m-2$ pourvue d'une unique solution ?`, type: "numeric", answer: { type: "numeric", value: 10 }, difficulty: 2 },
    { title: r`Discussion de $(m+1)x=m^2-1$`, prompt: r`Soit $(E)$ l'équation $(m+1)x=m^2-1$. Quelles affirmations sont vraies ?`, type: "multi", options: [r`Si $m=-1$, tout réel est solution.`, r`Si $m \ne -1$, l'unique solution est $x=m-1$.`, r`Si $m=0$, la solution est $x=1$.`, r`Si $m=2$, la solution est $x=1$.`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 2 },
    { title: r`Paramètre donnant une équation impossible`, prompt: r`Pour quelle valeur de $m$ l'équation $(m^2-1)x=m-1$ n'admet-elle aucune solution ?`, type: "numeric", answer: { type: "numeric", value: -1 }, difficulty: 2 },
    { title: r`Équation vraie pour tout réel`, prompt: r`Combien d'entiers $m$ de l'intervalle $[-5\,;\,5]$ rendent l'équation $(m^2-1)x=m^2+m$ vraie pour tout réel $x$ ?`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 3 },
    { title: r`Discussion complète de $(m-2)x=m^2-2m$`, prompt: r`Quelle est la discussion complète de l'équation $(m-2)x=m^2-2m$ ?`, type: "qcm", options: [r`Si $m \ne 2$, $S=\{2\}$ ; si $m=2$, $S=\mathbb{R}$.`, r`Pour tout $m$, $S=\{m\}$.`, r`Si $m \ne 2$, $S=\{m\}$ ; si $m=2$, $S=\varnothing$.`, r`Si $m \ne 2$, $S=\{m\}$ ; si $m=2$, $S=\mathbb{R}$.`], answer: { type: "qcm", correct: [3] }, difficulty: 3 },
    { title: r`Étude de $(m-1)x=m^2-1$`, prompt: r`Soit $(E)$ l'équation $(m-1)x=m^2-1$. Quelles affirmations sont vraies ?`, type: "multi", options: [r`L'équation $(E)$ équivaut à $(m-1)\big(x-(m+1)\big)=0$.`, r`Si $m=1$, $S=\mathbb{R}$.`, r`Si $m=0$, l'unique solution est $x=1$.`, r`Si $m=-2$, l'équation n'a pas de solution.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 3 },
    { title: r`Paramètres donnant exactement une solution`, prompt: r`Parmi les entiers $m$ de l'intervalle $[-3\,;\,3]$, combien rendent l'équation $(m^2-4)x=m^2-m-2$ pourvue d'exactement une solution ?`, type: "numeric", answer: { type: "numeric", value: 5 }, difficulty: 3 },
    { title: r`Solution paramétrique`, prompt: r`Pour $m \ne \frac12$, l'équation $(2m-1)x=m+2$ admet une unique solution. Exprimer cette solution en fonction de $m$.`, type: "expression", answer: { type: "expression", expected: "(m+2)/(2*m-1)", variable: "m" }, difficulty: 3 },
    { title: r`Solutions entières d'une équation paramétrique`, prompt: r`Parmi les entiers $m$ de l'intervalle $[-5\,;\,5]$, combien rendent l'équation $(m^2-3m+2)x=m^2-1$ pourvue d'une unique solution entière ?`, type: "numeric", answer: { type: "numeric", value: 3 }, difficulty: 4 },
    { title: r`Valeur absolue et paramètre`, prompt: r`Pour quelles valeurs de $m$ l'équation $|x-1|=2m-3$ admet-elle exactement deux solutions ?`, type: "qcm", options: [r`$m>\frac32$`, r`$m \ge \frac32$`, r`$m<\frac32$`, r`$m=\frac32$`], answer: { type: "qcm", correct: [0] }, difficulty: 4 },
    { title: r`Étude de $(m^2-1)x=m-1$`, prompt: r`Soit $(E)$ l'équation $(m^2-1)x=m-1$. Quelles affirmations sont vraies ?`, type: "multi", options: [r`Si $m=-1$, $(E)$ n'a aucune solution.`, r`Si $m=1$, tout réel est solution.`, r`Si $m \ne \pm 1$, l'unique solution est $x=\frac{1}{m+1}$.`, r`Si $m=2$, la solution est $x=3$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 4 },
    { title: r`Solution entière d'une équation paramétrique`, prompt: r`Parmi les entiers $m$ de l'intervalle $[-4\,;\,4]$, combien rendent la solution de l'équation $(m-1)x=m^2-4$ entière (lorsque cette solution est unique) ?`, type: "numeric", answer: { type: "numeric", value: 4 }, difficulty: 4 },
    { title: r`Équation paramétrique du second degré`, prompt: r`Combien d'entiers $m$ de l'intervalle $[-5\,;\,5]$ rendent l'équation $(m-2)x^2=m^2-4$ pourvue d'exactement deux solutions réelles ?`, type: "numeric", answer: { type: "numeric", value: 6 }, difficulty: 4 },
  ],
  "2nde-equations-p10-s5": [
    { title: r`Équation rationnelle simple`, prompt: r`Résoudre dans $\mathbb{R}$ l'équation $\frac{x+1}{x-1}=2$.`, type: "qcm", options: [r`$\varnothing$`, r`$\{-3\}$`, r`$\{3\}$`, r`$\{1\}$`], answer: { type: "qcm", correct: [2] }, difficulty: 1 },
    { title: r`Produit en croix`, prompt: r`Résoudre dans $\mathbb{R}$ l'équation $\frac{2x-1}{x+2}=3$. Donner la solution.`, type: "numeric", answer: { type: "numeric", value: -7 }, difficulty: 1 },
    { title: r`Valeur interdite`, prompt: r`Quelle est la valeur interdite de l'expression $\frac{x+3}{x-5}$ ?`, type: "qcm", options: [r`$x=-5$`, r`$x=5$`, r`$x=3$`, r`$x=-3$`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Valeurs interdites d'un quotient`, prompt: r`Quelles valeurs de $x$ sont interdites pour l'équation $\frac{x+1}{(x-1)(x+3)}=2$ ?`, type: "multi", options: [r`$x=1$`, r`$x=-3$`, r`$x=0$`, r`$x=3$`], answer: { type: "multi", correct: [0, 1] }, difficulty: 1 },
    { title: r`Quotient nul`, prompt: r`Résoudre dans $\mathbb{R}$ l'équation $\frac{x-2}{x+4}=0$. Donner la solution.`, type: "short", answer: { type: "short", accepted: ["2"] }, difficulty: 1 },
    { title: r`Égalité de deux quotients`, prompt: r`Résoudre dans $\mathbb{R}$ l'équation $\frac{x-1}{x+3}=\frac{x+2}{x-2}$. Donner la solution.`, type: "numeric", answer: { type: "numeric", value: -0.5 }, difficulty: 2 },
    { title: r`Une identité après multiplication`, prompt: r`Quel est l'ensemble des solutions de l'équation $\frac{x+3}{x-2}=1+\frac{5}{x-2}$ ?`, type: "qcm", options: [r`$S=\mathbb{R}\setminus\{2\}$`, r`$S=\varnothing$`, r`$S=\{2\}$`, r`$S=\{-3\}$`], answer: { type: "qcm", correct: [0] }, difficulty: 2 },
    { title: r`Simplifier une différence de quotients`, prompt: r`Pour $x \ne 1$ et $x \ne 2$, simplifier l'expression $\frac{x^2-1}{x-1}-\frac{x^2-4}{x-2}$.`, type: "expression", answer: { type: "expression", expected: "-1", variable: "x" }, difficulty: 2 },
    { title: r`Étude de $\frac{x+1}{x-2}=\frac{3}{x-2}$`, prompt: r`Soit $(E)$ l'équation $\frac{x+1}{x-2}=\frac{3}{x-2}$. Quelles affirmations sont vraies ?`, type: "multi", options: [r`La valeur interdite est $x=2$.`, r`Pour $x \ne 2$, l'équation équivaut à $x+1=3$.`, r`La solution est $x=2$.`, r`L'équation n'admet aucune solution.`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 2 },
    { title: r`Même dénominateur`, prompt: r`Résoudre dans $\mathbb{R}$ l'équation $\frac{x-2}{x+1}=\frac{2}{x+1}$. Donner la solution.`, type: "numeric", answer: { type: "numeric", value: 4 }, difficulty: 2 },
    { title: r`Somme de deux quotients`, prompt: r`Résoudre dans $\mathbb{R}$ l'équation $\frac{1}{x-1}+\frac{1}{x+1}=\frac{3}{x^2-1}$. Donner la solution.`, type: "numeric", answer: { type: "numeric", value: 1.5 }, difficulty: 3 },
    { title: r`Produit en croix et identité`, prompt: r`Résoudre dans $\mathbb{R}$ l'équation $\frac{x+2}{x-1}-\frac{x+1}{x+2}=0$.`, type: "qcm", options: [r`$x=-\frac45$`, r`$x=\frac54$`, r`$x=-\frac54$`, r`$S=\varnothing$`], answer: { type: "qcm", correct: [2] }, difficulty: 3 },
    { title: r`Étude de $\frac{x^2-1}{x-1}=x+3$`, prompt: r`Soit $(E)$ l'équation $\frac{x^2-1}{x-1}=x+3$. Quelles affirmations sont vraies ?`, type: "multi", options: [r`La valeur interdite est $x=1$.`, r`Pour $x \ne 1$, l'équation équivaut à $x+1=x+3$.`, r`L'équation admet la solution $x=1$.`, r`L'équation n'admet aucune solution.`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 3 },
    { title: r`Quotient et entier`, prompt: r`Résoudre dans $\mathbb{R}$ l'équation $\frac{x+1}{x-2}=2+\frac{1}{x-2}$. Donner la solution.`, type: "numeric", answer: { type: "numeric", value: 4 }, difficulty: 3 },
    { title: r`Trois quotients`, prompt: r`Résoudre dans $\mathbb{R}$ l'équation $\frac{3}{x-2}-\frac{2}{x-1}=\frac{1}{(x-1)(x-2)}$. Donner la solution.`, type: "numeric", answer: { type: "numeric", value: 0 }, difficulty: 3 },
    { title: r`Deux quotients du premier degré`, prompt: r`Résoudre dans $\mathbb{R}$ l'équation $\frac{2x-1}{x+2}=\frac{2x+3}{x-1}$.`, type: "qcm", options: [r`$x=\frac12$`, r`$x=-2$`, r`$S=\varnothing$`, r`$x=-\frac12$`], answer: { type: "qcm", correct: [3] }, difficulty: 4 },
    { title: r`Quotient de deux trinômes`, prompt: r`Résoudre dans $\mathbb{R}$ l'équation $\frac{x^2-1}{x^2-3x+2}=2$. Donner la solution.`, type: "numeric", answer: { type: "numeric", value: 5 }, difficulty: 4 },
    { title: r`Étude de $\frac{x+1}{x-2}=\frac{x-2}{x+1}$`, prompt: r`Soit $(E)$ l'équation $\frac{x+1}{x-2}=\frac{x-2}{x+1}$. Quelles affirmations sont vraies ?`, type: "multi", options: [r`Les valeurs interdites sont $x=-1$ et $x=2$.`, r`Pour $x \ne -1$ et $x \ne 2$, l'équation $(E)$ équivaut à $(x+1)^2=(x-2)^2$.`, r`En développant, on obtient $6x=3$.`, r`La solution de $(E)$ est $x=2$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 4 },
    { title: r`Trois quotients et un entier`, prompt: r`Résoudre dans $\mathbb{R}$ l'équation $\frac{2x+1}{x-2}-\frac{x+3}{x+1}=1$. Donner la solution.`, type: "numeric", answer: { type: "numeric", value: -3 }, difficulty: 4 },
    { title: r`Deux quotients sans solution`, prompt: r`Combien de solutions réelles l'équation $\frac{x^2-9}{x-3}=\frac{x^2-4x+3}{x-1}$ admet-elle ?`, type: "numeric", answer: { type: "numeric", value: 0 }, difficulty: 4 },
  ],
  "2nde-equations-p10-s6": [
    { title: r`Calcul du discriminant`, prompt: r`Quel est le discriminant $\Delta$ de l'équation $x^2-4x+3=0$ ?`, type: "qcm", options: [r`$12$`, r`$-4$`, r`$4$`, r`$16$`], answer: { type: "qcm", correct: [2] }, difficulty: 1 },
    { title: r`Somme des racines`, prompt: r`Résoudre dans $\mathbb{R}$ l'équation $x^2-5x+6=0$. Donner la somme de ses solutions.`, type: "numeric", answer: { type: "numeric", value: 5 }, difficulty: 1 },
    { title: r`Nombre de solutions`, prompt: r`Combien de solutions réelles l'équation $x^2+2x+5=0$ admet-elle ?`, type: "qcm", options: [r`$0$`, r`$1$`, r`$2$`, r`Une infinité.`], answer: { type: "qcm", correct: [0] }, difficulty: 1 },
    { title: r`Repérer deux solutions distinctes`, prompt: r`Parmi les équations suivantes, lesquelles admettent deux solutions réelles distinctes ?`, type: "multi", options: [r`$x^2-1=0$`, r`$x^2+1=0$`, r`$x^2-4x+4=0$`, r`$x^2-3x+2=0$`], answer: { type: "multi", correct: [0, 3] }, difficulty: 1 },
    { title: r`Équation $x^2=9$`, prompt: r`Combien de solutions réelles l'équation $x^2=9$ admet-elle ?`, type: "short", answer: { type: "short", accepted: ["2"] }, difficulty: 1 },
    { title: r`Discriminant d'un trinôme`, prompt: r`Donner la valeur du discriminant $\Delta$ de l'équation $2x^2-3x+1=0$.`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 2 },
    { title: r`Factoriser un trinôme`, prompt: r`Factoriser le trinôme $x^2-5x+6$, dont les racines sont $2$ et $3$.`, type: "expression", answer: { type: "expression", expected: "(x-2)*(x-3)", variable: "x" }, difficulty: 2 },
    { title: r`Résoudre $x^2-2x-3=0$`, prompt: r`Quel est l'ensemble des solutions de l'équation $x^2-2x-3=0$ ?`, type: "qcm", options: [r`$\{1\,;\,-3\}$`, r`$\{1\,;\,3\}$`, r`$\{-1\,;\,-3\}$`, r`$\{-1\,;\,3\}$`], answer: { type: "qcm", correct: [3] }, difficulty: 2 },
    { title: r`Produit des racines`, prompt: r`L'équation $2x^2-5x+3=0$ admet deux solutions réelles. Donner leur produit.`, type: "numeric", answer: { type: "numeric", value: 1.5 }, difficulty: 2 },
    { title: r`Étude de $x^2-4x+3=0$`, prompt: r`Soit $(E)$ l'équation $x^2-4x+3=0$. Quelles affirmations sont vraies ?`, type: "multi", options: [r`$\Delta=4$`, r`Les solutions sont $x=1$ et $x=3$.`, r`La somme des racines vaut $4$.`, r`Le produit des racines vaut $4$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 2 },
    { title: r`Paramètre et absence de solution`, prompt: r`Combien d'entiers $m$ de l'intervalle $[-10\,;\,10]$ rendent l'équation $x^2+mx+4=0$ dépourvue de solution réelle ?`, type: "numeric", answer: { type: "numeric", value: 7 }, difficulty: 3 },
    { title: r`Deux solutions réelles distinctes`, prompt: r`Pour quelles valeurs de $m$ l'équation $x^2-4x+m=0$ admet-elle deux solutions réelles distinctes ?`, type: "qcm", options: [r`$m>4$`, r`$m<4$`, r`$m=4$`, r`$m \le 4$`], answer: { type: "qcm", correct: [1] }, difficulty: 3 },
    { title: r`Étude de $x^2-2x-3=0$`, prompt: r`Soit $(E)$ l'équation $x^2-2x-3=0$. Quelles affirmations sont vraies ?`, type: "multi", options: [r`$\Delta=16$`, r`Les solutions sont $x=-1$ et $x=3$.`, r`La somme des racines vaut $-2$.`, r`Le produit des racines vaut $-3$.`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 3 },
    { title: r`Plus grande racine`, prompt: r`Résoudre dans $\mathbb{R}$ l'équation $3x^2-7x+2=0$. Donner la plus grande solution.`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 3 },
    { title: r`Factoriser $2x^2+5x+2$`, prompt: r`Factoriser le trinôme $2x^2+5x+2$ dans $\mathbb{R}$.`, type: "expression", answer: { type: "expression", expected: "(2*x+1)*(x+2)", variable: "x" }, difficulty: 3 },
    { title: r`Paramètre et discriminant`, prompt: r`L'équation $x^2+mx+4=0$ n'admet aucune solution réelle si et seulement si :`, type: "qcm", options: [r`$m \in ]-4\,;\,4[$`, r`$m \in [-4\,;\,4]$`, r`$m \in ]-\infty\,;\,-4[\cup]4\,;\,+\infty[$`, r`$m \in ]4\,;\,+\infty[$`], answer: { type: "qcm", correct: [0] }, difficulty: 4 },
    { title: r`Compter les paramètres`, prompt: r`Combien d'entiers $m$ de l'intervalle $[-10\,;\,10]$ rendent l'équation $x^2-mx+9=0$ pourvue de deux solutions réelles distinctes ?`, type: "numeric", answer: { type: "numeric", value: 8 }, difficulty: 4 },
    { title: r`Étude de $2x^2+3x-2=0$`, prompt: r`Soit $(E)$ l'équation $2x^2+3x-2=0$. Quelles affirmations sont vraies ?`, type: "multi", options: [r`$\Delta=25$`, r`Les solutions sont $x=-2$ et $x=\frac12$.`, r`La somme des racines vaut $-\frac32$.`, r`Le produit des racines vaut $1$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 4 },
    { title: r`Somme des carrés des racines`, prompt: r`L'équation $2x^2-7x+3=0$ admet deux solutions réelles $x_1$ et $x_2$. Sans les calculer, donner la valeur de $x_1^2+x_2^2$.`, type: "numeric", answer: { type: "numeric", value: 9.25 }, difficulty: 4 },
    { title: r`Paramètre devant $x^2$`, prompt: r`Combien d'entiers $m$ de l'intervalle $[-4\,;\,4]$ rendent l'équation $(m-1)x^2+2x+1=0$ pourvue de deux solutions réelles distinctes ?`, type: "numeric", answer: { type: "numeric", value: 5 }, difficulty: 4 },
  ],
  "2nde-equations-p10-s7": [
    { title: r`Signe d'un carré`, prompt: r`Quel est le signe de $(x-1)^2$ pour tout réel $x$ ?`, type: "qcm", options: [r`Toujours strictement positif.`, r`Toujours positif ou nul.`, r`Toujours strictement négatif.`, r`Positif pour $x>1$ et négatif pour $x<1$.`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Inéquation $(x-1)^2(x+2) \le 0$`, prompt: r`Résoudre dans $\mathbb{R}$ l'inéquation $(x-1)^2(x+2) \le 0$. Combien d'entiers relatifs de $[-4\,;\,4]$ sont solutions ?`, type: "numeric", answer: { type: "numeric", value: 4 }, difficulty: 1 },
    { title: r`Inéquation $(x+3)^2(x-2)>0$`, prompt: r`Quel est l'ensemble des solutions de l'inéquation $(x+3)^2(x-2)>0$ ?`, type: "qcm", options: [r`$]2\,;\,+\infty[$`, r`$[2\,;\,+\infty[$`, r`$]-\infty\,;\,-3[\cup]-3\,;\,2[$`, r`$]-\infty\,;\,2[$`], answer: { type: "qcm", correct: [0] }, difficulty: 1 },
    { title: r`Zéros d'un produit`, prompt: r`Pour quelles valeurs de $x$ le produit $(x-2)^2(x+1)$ est-il nul ?`, type: "multi", options: [r`$x=2$`, r`$x=-2$`, r`$x=-1$`, r`$x=1$`], answer: { type: "multi", correct: [0, 2] }, difficulty: 1 },
    { title: r`Annulation d'un facteur carré`, prompt: r`En quel réel le facteur $(x-5)^2$ s'annule-t-il ?`, type: "short", answer: { type: "short", accepted: ["5"] }, difficulty: 1 },
    { title: r`Inéquation $(x-2)^2(x+3)<0$`, prompt: r`Résoudre dans $\mathbb{R}$ l'inéquation $(x-2)^2(x+3)<0$. Combien d'entiers relatifs de $[-6\,;\,2]$ sont solutions ?`, type: "numeric", answer: { type: "numeric", value: 3 }, difficulty: 2 },
    { title: r`Inéquation $(x-1)^2(x+2) \ge 0$`, prompt: r`Quel est l'ensemble des solutions de l'inéquation $(x-1)^2(x+2) \ge 0$ ?`, type: "qcm", options: [r`$]-\infty\,;\,-2]\cup\{1\}$`, r`$[-2\,;\,1]$`, r`$[-2\,;\,+\infty[$`, r`$]-2\,;\,+\infty[$`], answer: { type: "qcm", correct: [2] }, difficulty: 2 },
    { title: r`Étude de $f(x)=(x-1)^2(x+2)$`, prompt: r`Soit $f(x)=(x-1)^2(x+2)$. Quelles affirmations sont vraies ?`, type: "multi", options: [r`$f(x) \le 0$ équivaut à $x \le -2$ ou $x=1$.`, r`$f(1)=0$.`, r`$f(0)=2$.`, r`$f(x)>0$ pour tout $x>-2$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 2 },
    { title: r`Simplifier un quotient`, prompt: r`Pour tout réel $x \ne 1$, simplifier l'expression $\frac{(x-1)^2(x+2)}{x-1}$.`, type: "expression", answer: { type: "expression", expected: "(x-1)*(x+2)", variable: "x" }, difficulty: 2 },
    { title: r`Une solution isolée`, prompt: r`Résoudre dans $\mathbb{R}$ l'inéquation $(x+1)^2(x-4) \ge 0$. Combien d'entiers relatifs de $[-5\,;\,5]$ sont solutions ?`, type: "numeric", answer: { type: "numeric", value: 3 }, difficulty: 2 },
    { title: r`Plus grand entier solution`, prompt: r`Résoudre dans $\mathbb{R}$ l'inéquation $(2x-1)^2(x+3) \le 0$. Donner le plus grand entier relatif solution.`, type: "numeric", answer: { type: "numeric", value: -3 }, difficulty: 3 },
    { title: r`Inéquation $(x-2)^2(x+1)>0$`, prompt: r`Quel est l'ensemble des solutions de l'inéquation $(x-2)^2(x+1)>0$ ?`, type: "qcm", options: [r`$]-1\,;\,+\infty[$`, r`$]-1\,;\,2[\cup]2\,;\,+\infty[$`, r`$[-1\,;\,+\infty[$`, r`$]2\,;\,+\infty[$`], answer: { type: "qcm", correct: [1] }, difficulty: 3 },
    { title: r`Étude de $(x-3)^2(x+1) \le 0$`, prompt: r`Soit $(I)$ l'inéquation $(x-3)^2(x+1) \le 0$. Quelles affirmations sont vraies ?`, type: "multi", options: [r`L'ensemble des solutions est $]-\infty\,;\,-1]\cup\{3\}$.`, r`$x=3$ est solution de $(I)$.`, r`$x=0$ est solution de $(I)$.`, r`Le facteur $(x-3)^2$ ne change pas le signe du produit.`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 3 },
    { title: r`Quotient avec facteur carré`, prompt: r`Résoudre dans $\mathbb{R}$ l'inéquation $\frac{(x-1)^2(x+2)}{(x-3)^2} \le 0$. Combien d'entiers relatifs de $[-5\,;\,5]$ sont solutions ?`, type: "numeric", answer: { type: "numeric", value: 5 }, difficulty: 3 },
    { title: r`Produit et facteur carré`, prompt: r`Résoudre dans $\mathbb{R}$ l'inéquation $(x^2-4)(x-1)^2<0$. Combien d'entiers relatifs sont solutions ?`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 3 },
    { title: r`Inéquation $(x^2-1)(x-2)^2<0$`, prompt: r`Quel est l'ensemble des solutions de l'inéquation $(x^2-1)(x-2)^2<0$ ?`, type: "qcm", options: [r`$[-1\,;\,1]$`, r`$]-1\,;\,1[\cup\{2\}$`, r`$]-\infty\,;\,-1[\cup]1\,;\,2[\cup]2\,;\,+\infty[$`, r`$]-1\,;\,1[$`], answer: { type: "qcm", correct: [3] }, difficulty: 4 },
    { title: r`Somme des solutions entières`, prompt: r`Résoudre dans $\mathbb{R}$ l'inéquation $(x^2-3x+2)(x+1)^2 \le 0$. Donner la somme des solutions entières.`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 4 },
    { title: r`Étude d'un quotient avec carré`, prompt: r`Soit $(I)$ l'inéquation $\frac{(x-1)^2(x+2)}{(x-3)^2} \le 0$. Quelles affirmations sont vraies ?`, type: "multi", options: [r`L'ensemble des solutions est $]-\infty\,;\,-2]\cup\{1\}$.`, r`$x=1$ est solution de $(I)$.`, r`$x=3$ est solution de $(I)$.`, r`Le quotient est défini pour tout réel $x \ne 3$.`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 4 },
    { title: r`Deux facteurs carrés`, prompt: r`Résoudre dans $\mathbb{R}$ l'inéquation $(x-1)^2(x+2)^2(x-3)<0$. Combien d'entiers relatifs de $[-4\,;\,4]$ sont solutions ?`, type: "numeric", answer: { type: "numeric", value: 5 }, difficulty: 4 },
    { title: r`Quotient et valeur interdite`, prompt: r`Parmi les entiers relatifs de $[-5\,;\,5]$, combien sont solutions de l'inéquation $\frac{(x^2-4)(x-1)^2}{(x+3)^2} \ge 0$ ?`, type: "numeric", answer: { type: "numeric", value: 8 }, difficulty: 4 },
  ],
  "2nde-equations-p11-s0": [
    { title: r`Résoudre $ax+b=0$`, prompt: r`Quelle est la solution de l'équation $3x-6=0$ ?`, type: "qcm", options: [r`$x=-2$`, r`$x=2$`, r`$x=\dfrac{1}{2}$`, r`$x=6$`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Résoudre $5x+15=0$`, prompt: r`Résoudre l'équation $5x+15=0$.`, type: "numeric", answer: { type: "numeric", value: -3 }, difficulty: 1 },
    { title: r`Le cas $a=0$ et $b\neq 0$`, prompt: r`L'équation $0x+4=0$ admet-elle une solution réelle ? Répondre oui ou non.`, type: "short", answer: { type: "short", accepted: ["non"] }, difficulty: 1 },
    { title: r`Reconnaître les équations ayant pour solution 4`, prompt: r`Lesquelles des équations suivantes ont pour solution $x=4$ ?`, type: "multi", options: [r`$2x-8=0$`, r`$3x+12=0$`, r`$\dfrac{x}{2}=2$`, r`$5x=25$`], answer: { type: "multi", correct: [0, 2] }, difficulty: 1 },
    { title: r`Équation du premier degré`, prompt: r`Résoudre l'équation $7x-3=4x+9$.`, type: "expression", answer: { type: "expression", expected: "4", variable: "x" }, difficulty: 1 },
    { title: r`Le cas $a=b=0$`, prompt: r`Quel est l'ensemble des solutions de l'équation $0x+0=0$ ?`, type: "qcm", options: [r`$S=\varnothing$`, r`$S=\{0\}$`, r`$S=\mathbb{R}$`, r`$S=\{1\}$`], answer: { type: "qcm", correct: [2] }, difficulty: 2 },
    { title: r`Rassembler les termes en $x$`, prompt: r`Résoudre l'équation $4x-9=2x+5$.`, type: "numeric", answer: { type: "numeric", value: 7 }, difficulty: 2 },
    { title: r`Propriété d'équivalence`, prompt: r`Si $a=b$, a-t-on $a+c=b+c$ pour tout réel $c$ ? Répondre oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 2 },
    { title: r`Équations équivalentes`, prompt: r`Lesquelles des équations suivantes sont équivalentes à $2x+1=7$ ?`, type: "multi", options: [r`$2x=6$`, r`$x=3$`, r`$2x+1-7=0$`, r`$x=4$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 2 },
    { title: r`Égalité de deux quotients`, prompt: r`Résoudre l'équation $\dfrac{x+1}{2}=\dfrac{2x-1}{3}$.`, type: "expression", answer: { type: "expression", expected: "5", variable: "x" }, difficulty: 2 },
    { title: r`Paramètre et absence de solution`, prompt: r`Pour quelle valeur de $m$ l'équation $(m-2)x+5=0$ n'admet-elle aucune solution ?`, type: "qcm", options: [r`$m=2$`, r`$m=0$`, r`$m=5$`, r`$m=-2$`], answer: { type: "qcm", correct: [0] }, difficulty: 3 },
    { title: r`Développer puis résoudre`, prompt: r`Résoudre l'équation $3(x-2)-2(x+1)=4x-5$.`, type: "numeric", answer: { type: "numeric", value: -1 }, difficulty: 3 },
    { title: r`Division par une expression contenant l'inconnue`, prompt: r`Peut-on diviser les deux membres de l'équation $x(x-1)=2(x-1)$ par $x-1$ sans discussion ? Répondre oui ou non.`, type: "short", answer: { type: "short", accepted: ["non"] }, difficulty: 3 },
    { title: r`Paramètre et solution unique`, prompt: r`Pour quelles valeurs de $m$ l'équation $(m+1)x+3=0$ admet-elle exactement une solution ?`, type: "multi", options: [r`$m=0$`, r`$m=1$`, r`$m=-1$`, r`$m=2$`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 3 },
    { title: r`Équation avec deux fractions`, prompt: r`Résoudre l'équation $\dfrac{2x-1}{3}-\dfrac{x+2}{4}=1$.`, type: "expression", answer: { type: "expression", expected: "22/5", variable: "x" }, difficulty: 3 },
    { title: r`Paramètre et ensemble $\mathbb{R}$`, prompt: r`Pour quelle valeur de $m$ l'équation $(m-3)x+m-3=0$ a-t-elle pour ensemble de solutions $\mathbb{R}$ ?`, type: "qcm", options: [r`$m=0$`, r`$m=-3$`, r`$m=3$`, r`$m=1$`], answer: { type: "qcm", correct: [2] }, difficulty: 4 },
    { title: r`Trois quotients`, prompt: r`Résoudre l'équation $\dfrac{x+2}{3}-\dfrac{2x-1}{5}=\dfrac{x}{15}+1$.`, type: "numeric", answer: { type: "numeric", value: -1 }, difficulty: 4 },
    { title: r`Paramètre et infinité de solutions`, prompt: r`L'équation $(m-1)x+m=0$, avec $m=1$, a-t-elle une infinité de solutions réelles ? Répondre oui ou non.`, type: "short", answer: { type: "short", accepted: ["non"] }, difficulty: 4 },
    { title: r`Repérer les identités`, prompt: r`Lesquelles des équations suivantes ont pour ensemble de solutions $\mathbb{R}$ ?`, type: "multi", options: [r`$0x+0=0$`, r`$0x+3=0$`, r`$2(x+1)=2x+2$`, r`$3x-1=3x+2$`], answer: { type: "multi", correct: [0, 2] }, difficulty: 4 },
    { title: r`Équation avec trois fractions`, prompt: r`Résoudre l'équation $\dfrac{3x-2}{4}-\dfrac{x+1}{3}=\dfrac{x-1}{6}$.`, type: "expression", answer: { type: "expression", expected: "8/3", variable: "x" }, difficulty: 4 },
  ],
  "2nde-equations-p11-s1": [
    { title: r`Résoudre $x^2=9$`, prompt: r`Quel est l'ensemble des solutions de l'équation $x^2=9$ ?`, type: "qcm", options: [r`$S=\{3\}$`, r`$S=\{-3\,;\,3\}$`, r`$S=\{-3\}$`, r`$S=\varnothing$`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Solution positive de $x^2=16$`, prompt: r`Résoudre l'équation $x^2=16$. Quelle est sa solution positive ?`, type: "numeric", answer: { type: "numeric", value: 4 }, difficulty: 1 },
    { title: r`Le cas $a<0$`, prompt: r`L'équation $x^2=-5$ admet-elle une solution réelle ? Répondre oui ou non.`, type: "short", answer: { type: "short", accepted: ["non"] }, difficulty: 1 },
    { title: r`Produit nul`, prompt: r`Lesquelles des valeurs suivantes sont solutions de l'équation $(x-1)(x+4)=0$ ?`, type: "multi", options: [r`$x=1$`, r`$x=-4$`, r`$x=4$`, r`$x=-1$`], answer: { type: "multi", correct: [0, 1] }, difficulty: 1 },
    { title: r`Solution négative de $x^2=25$`, prompt: r`Résoudre l'équation $x^2=25$. Donner sa solution négative.`, type: "expression", answer: { type: "expression", expected: "-5", variable: "x" }, difficulty: 1 },
    { title: r`Résoudre $x^2=0$`, prompt: r`Quel est l'ensemble des solutions de l'équation $x^2=0$ ?`, type: "qcm", options: [r`$S=\{0\}$`, r`$S=\varnothing$`, r`$S=\mathbb{R}$`, r`$S=\{1\}$`], answer: { type: "qcm", correct: [0] }, difficulty: 2 },
    { title: r`Somme des solutions d'un produit nul`, prompt: r`Résoudre l'équation $(x-2)(x+5)=0$. Quelle est la somme de ses solutions ?`, type: "numeric", answer: { type: "numeric", value: -3 }, difficulty: 2 },
    { title: r`Égalité de deux carrés`, prompt: r`A-t-on $A^2=B^2$ si et seulement si $A=B$ ou $A=-B$ ? Répondre oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 2 },
    { title: r`Solutions de $x^2=7$`, prompt: r`Lesquelles des valeurs suivantes sont solutions de l'équation $x^2=7$ ?`, type: "multi", options: [r`$x=\sqrt{7}$`, r`$x=-\sqrt{7}$`, r`$x=7$`, r`$x=-7$`], answer: { type: "multi", correct: [0, 1] }, difficulty: 2 },
    { title: r`Solution positive d'un produit nul`, prompt: r`Résoudre l'équation $(2x-1)(x+3)=0$. Donner sa solution positive.`, type: "expression", answer: { type: "expression", expected: "1/2", variable: "x" }, difficulty: 2 },
    { title: r`Carré égal à 16`, prompt: r`Quel est l'ensemble des solutions de l'équation $(x-3)^2=16$ ?`, type: "qcm", options: [r`$S=\{7\}$`, r`$S=\{1\,;\,-7\}$`, r`$S=\{-1\,;\,7\}$`, r`$S=\{-7\,;\,1\}$`], answer: { type: "qcm", correct: [2] }, difficulty: 3 },
    { title: r`Somme des solutions de $(x+1)^2=25$`, prompt: r`Résoudre l'équation $(x+1)^2=25$. Quelle est la somme de ses solutions ?`, type: "numeric", answer: { type: "numeric", value: -2 }, difficulty: 3 },
    { title: r`Forme factorisée de $x^3=x$`, prompt: r`A-t-on $x^3=x$ si et seulement si $x(x-1)(x+1)=0$ ? Répondre oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 3 },
    { title: r`Solutions de $x^3=x$`, prompt: r`Lesquelles des valeurs suivantes sont solutions de l'équation $x^3=x$ ?`, type: "multi", options: [r`$x=0$`, r`$x=1$`, r`$x=-1$`, r`$x=2$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 3 },
    { title: r`Plus grande solution de $(3x-2)^2=4$`, prompt: r`Résoudre l'équation $(3x-2)^2=4$. Donner sa plus grande solution.`, type: "expression", answer: { type: "expression", expected: "4/3", variable: "x" }, difficulty: 3 },
    { title: r`Égalité de deux carrés`, prompt: r`Quel est l'ensemble des solutions de l'équation $(x-2)^2=(x+3)^2$ ?`, type: "qcm", options: [r`$S=\left\{\dfrac{1}{2}\right\}$`, r`$S=\left\{-\dfrac{1}{2}\right\}$`, r`$S=\{-5\}$`, r`$S=\varnothing$`], answer: { type: "qcm", correct: [1] }, difficulty: 4 },
    { title: r`Somme des solutions de $x^3=4x$`, prompt: r`Résoudre l'équation $x^3=4x$. Quelle est la somme de ses solutions ?`, type: "numeric", answer: { type: "numeric", value: 0 }, difficulty: 4 },
    { title: r`Nombre de solutions de $(x-1)^2=0$`, prompt: r`L'équation $(x-1)^2=0$ admet-elle deux solutions réelles distinctes ? Répondre oui ou non.`, type: "short", answer: { type: "short", accepted: ["non"] }, difficulty: 4 },
    { title: r`Repérer les équations à deux solutions`, prompt: r`Parmi les équations suivantes, lesquelles ont exactement deux solutions réelles ?`, type: "multi", options: [r`$x^2=5$`, r`$x^2=0$`, r`$(x-1)(x+2)=0$`, r`$x^2=-1$`], answer: { type: "multi", correct: [0, 2] }, difficulty: 4 },
    { title: r`Plus grande solution de $(2x+1)^2=(x-3)^2$`, prompt: r`Résoudre l'équation $(2x+1)^2=(x-3)^2$. Donner sa plus grande solution.`, type: "expression", answer: { type: "expression", expected: "2/3", variable: "x" }, difficulty: 4 },
  ],
  "2nde-equations-p11-s2": [
    { title: r`Résoudre $\dfrac{x-1}{x+2}=0$`, prompt: r`Quel est l'ensemble des solutions de l'équation $\dfrac{x-1}{x+2}=0$ ?`, type: "qcm", options: [r`$S=\{1\}$`, r`$S=\{-2\}$`, r`$S=\{1\,;\,-2\}$`, r`$S=\varnothing$`], answer: { type: "qcm", correct: [0] }, difficulty: 1 },
    { title: r`Valeur interdite`, prompt: r`Quelle est la valeur interdite de l'expression $\dfrac{2x+1}{x-4}$ ?`, type: "numeric", answer: { type: "numeric", value: 4 }, difficulty: 1 },
    { title: r`Vérifier une solution`, prompt: r`Le nombre $x=2$ est-il solution de l'équation $\dfrac{x-2}{x-1}=0$ ? Répondre oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 1 },
    { title: r`Valeurs interdites`, prompt: r`Lesquelles des valeurs suivantes sont interdites pour l'expression $\dfrac{x+1}{(x-1)(x+3)}$ ?`, type: "multi", options: [r`$x=1$`, r`$x=-3$`, r`$x=-1$`, r`$x=3$`], answer: { type: "multi", correct: [0, 1] }, difficulty: 1 },
    { title: r`Résoudre $\dfrac{x}{x-3}=0$`, prompt: r`Résoudre l'équation $\dfrac{x}{x-3}=0$.`, type: "expression", answer: { type: "expression", expected: "0", variable: "x" }, difficulty: 1 },
    { title: r`Quotient égal à 3`, prompt: r`Quelle est la solution de l'équation $\dfrac{x+2}{x-1}=3$ ?`, type: "qcm", options: [r`$x=-\dfrac{5}{2}$`, r`$x=1$`, r`$x=\dfrac{5}{2}$`, r`$x=5$`], answer: { type: "qcm", correct: [2] }, difficulty: 2 },
    { title: r`Quotient égal à 1`, prompt: r`Résoudre l'équation $\dfrac{2x-1}{x+1}=1$.`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 2 },
    { title: r`Une équation sans solution`, prompt: r`L'équation $\dfrac{x}{x-1}=1$ admet-elle une solution réelle ? Répondre oui ou non.`, type: "short", answer: { type: "short", accepted: ["non"] }, difficulty: 2 },
    { title: r`Valeurs interdites d'un quotient`, prompt: r`Lesquelles des valeurs suivantes sont interdites pour l'expression $\dfrac{x+2}{x^2-9}$ ?`, type: "multi", options: [r`$x=3$`, r`$x=-3$`, r`$x=2$`, r`$x=9$`], answer: { type: "multi", correct: [0, 1] }, difficulty: 2 },
    { title: r`Quotient égal à 2`, prompt: r`Résoudre l'équation $\dfrac{3x+1}{x-2}=2$.`, type: "expression", answer: { type: "expression", expected: "-5", variable: "x" }, difficulty: 2 },
    { title: r`Un quotient qui s'annule`, prompt: r`Quel est l'ensemble des solutions de l'équation $\dfrac{x^2-9}{x-3}=0$ ?`, type: "qcm", options: [r`$S=\{-3\,;\,3\}$`, r`$S=\{-3\}$`, r`$S=\{3\}$`, r`$S=\varnothing$`], answer: { type: "qcm", correct: [1] }, difficulty: 3 },
    { title: r`Quotient égal à une fraction`, prompt: r`Résoudre l'équation $\dfrac{x-1}{x+2}=\dfrac{2}{3}$.`, type: "numeric", answer: { type: "numeric", value: 7 }, difficulty: 3 },
    { title: r`Valeur interdite et solution`, prompt: r`Le nombre $x=1$ est-il solution de l'équation $\dfrac{x-1}{x^2-1}=0$ ? Répondre oui ou non.`, type: "short", answer: { type: "short", accepted: ["non"] }, difficulty: 3 },
    { title: r`Repérer les équations de solution 2`, prompt: r`Parmi les équations suivantes, lesquelles ont pour ensemble de solutions $\{2\}$ ?`, type: "multi", options: [r`$\dfrac{x-2}{x+1}=0$`, r`$\dfrac{x-2}{x-2}=0$`, r`$\dfrac{2x-4}{x-3}=0$`, r`$\dfrac{x-2}{x-1}=1$`], answer: { type: "multi", correct: [0, 2] }, difficulty: 3 },
    { title: r`Quotient égal à 3`, prompt: r`Résoudre l'équation $\dfrac{2x+3}{x-1}=3$.`, type: "expression", answer: { type: "expression", expected: "6", variable: "x" }, difficulty: 3 },
    { title: r`Un numérateur qui se factorise`, prompt: r`Quel est l'ensemble des solutions de l'équation $\dfrac{x^2-4}{x-2}=0$ ?`, type: "qcm", options: [r`$S=\{2\}$`, r`$S=\{-2\,;\,2\}$`, r`$S=\varnothing$`, r`$S=\{-2\}$`], answer: { type: "qcm", correct: [3] }, difficulty: 4 },
    { title: r`Numérateur du second degré`, prompt: r`Résoudre l'équation $\dfrac{x^2-5x+6}{x-2}=0$.`, type: "numeric", answer: { type: "numeric", value: 3 }, difficulty: 4 },
    { title: r`Une valeur interdite`, prompt: r`Le nombre $x=1$ est-il solution de l'équation $\dfrac{x^2-1}{x-1}=2$ ? Répondre oui ou non.`, type: "short", answer: { type: "short", accepted: ["non"] }, difficulty: 4 },
    { title: r`Repérer les équations de solution 3`, prompt: r`Parmi les équations suivantes, lesquelles ont pour ensemble de solutions $\{3\}$ ?`, type: "multi", options: [r`$\dfrac{x^2-9}{x-3}=0$`, r`$\dfrac{x-3}{x-3}=2$`, r`$\dfrac{x^2-9}{x+3}=0$`, r`$\dfrac{x-3}{x-2}=0$`], answer: { type: "multi", correct: [2, 3] }, difficulty: 4 },
    { title: r`Quotient égal à $\dfrac{1}{2}$`, prompt: r`Résoudre l'équation $\dfrac{2x-1}{x+3}=\dfrac{1}{2}$.`, type: "expression", answer: { type: "expression", expected: "5/3", variable: "x" }, difficulty: 4 },
  ],
  "2nde-equations-p11-s3": [
    { title: r`Résoudre $2x+3\le 7$`, prompt: r`Quel est l'ensemble des solutions de l'inéquation $2x+3\le 7$ ?`, type: "qcm", options: [r`$]-\infty\,;\,2]$`, r`$[2\,;\,+\infty[$`, r`$]-\infty\,;\,2[$`, r`$[-2\,;\,+\infty[$`], answer: { type: "qcm", correct: [0] }, difficulty: 1 },
    { title: r`Plus grand entier solution`, prompt: r`Résoudre l'inéquation $3x-4<5$. Quel est le plus grand nombre entier solution ?`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 1 },
    { title: r`Vérifier une solution`, prompt: r`Le nombre $x=3$ est-il solution de l'inéquation $x+2\ge 5$ ? Répondre oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 1 },
    { title: r`Inéquations équivalentes à $x\le 4$`, prompt: r`Lesquelles des inéquations suivantes sont équivalentes à $x\le 4$ ?`, type: "multi", options: [r`$2x\le 8$`, r`$x+1\le 5$`, r`$-x\ge -4$`, r`$\dfrac{x}{2}\le 4$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 1 },
    { title: r`Borne supérieure`, prompt: r`Résoudre l'inéquation $4x-1\le 7$. Donner la borne supérieure de l'ensemble des solutions.`, type: "expression", answer: { type: "expression", expected: "2", variable: "x" }, difficulty: 1 },
    { title: r`Division par un nombre négatif`, prompt: r`Quel est l'ensemble des solutions de l'inéquation $-3x+2<8$ ?`, type: "qcm", options: [r`$]-\infty\,;\,-2[$`, r`$]-2\,;\,+\infty[$`, r`$[-2\,;\,+\infty[$`, r`$]-\infty\,;\,-2]$`], answer: { type: "qcm", correct: [1] }, difficulty: 2 },
    { title: r`Plus petit entier solution`, prompt: r`Résoudre l'inéquation $2x+1>5$. Quel est le plus petit nombre entier solution ?`, type: "numeric", answer: { type: "numeric", value: 3 }, difficulty: 2 },
    { title: r`Multiplication par un négatif`, prompt: r`En multipliant les deux membres d'une inégalité par un nombre $c<0$, faut-il changer le sens de l'inégalité ? Répondre oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 2 },
    { title: r`Inéquations équivalentes à $x>-2$`, prompt: r`Lesquelles des inéquations suivantes sont équivalentes à $x>-2$ ?`, type: "multi", options: [r`$-2x<4$`, r`$x+3>1$`, r`$3x>-6$`, r`$-x<-2$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 2 },
    { title: r`Borne inférieure`, prompt: r`Résoudre l'inéquation $3-2x\le 7$. Donner la borne inférieure de l'ensemble des solutions.`, type: "expression", answer: { type: "expression", expected: "-2", variable: "x" }, difficulty: 2 },
    { title: r`Inéquation avec deux fractions`, prompt: r`Quel est l'ensemble des solutions de l'inéquation $\dfrac{x+1}{2}-\dfrac{x-2}{3}\ge 1$ ?`, type: "qcm", options: [r`$]-1\,;\,+\infty[$`, r`$[-1\,;\,+\infty[$`, r`$]-\infty\,;\,-1[$`, r`$]-\infty\,;\,-1]$`], answer: { type: "qcm", correct: [1] }, difficulty: 3 },
    { title: r`Entiers naturels solutions`, prompt: r`Combien d'entiers naturels sont solutions de l'inéquation $2x-3<5$ ?`, type: "numeric", answer: { type: "numeric", value: 4 }, difficulty: 3 },
    { title: r`Sens de l'inégalité`, prompt: r`L'ensemble des solutions de l'inéquation $-x>2$ est-il $]-\infty\,;\,-2[$ ? Répondre oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 3 },
    { title: r`Inéquations de solution $[-2\,;\,+\infty[$`, prompt: r`Lesquelles des inéquations suivantes ont pour ensemble de solutions $[-2\,;\,+\infty[$ ?`, type: "multi", options: [r`$3x+6\ge 0$`, r`$-2x\le 4$`, r`$2x-4\ge 0$`, r`$4-x\le 6$`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 3 },
    { title: r`Borne supérieure d'un quotient`, prompt: r`Résoudre l'inéquation $\dfrac{2x-1}{3}<\dfrac{x+2}{2}$. Donner la borne supérieure de l'ensemble des solutions.`, type: "expression", answer: { type: "expression", expected: "8", variable: "x" }, difficulty: 3 },
    { title: r`Trois quotients`, prompt: r`Quel est l'ensemble des solutions de l'inéquation $\dfrac{3x-1}{4}-\dfrac{2x+1}{3}\le\dfrac{x}{6}$ ?`, type: "qcm", options: [r`$]-\infty\,;\,-7]$`, r`$]-\infty\,;\,-7[$`, r`$[-7\,;\,+\infty[$`, r`$]-7\,;\,+\infty[$`], answer: { type: "qcm", correct: [2] }, difficulty: 4 },
    { title: r`Entiers relatifs solutions`, prompt: r`Combien d'entiers relatifs sont solutions de l'inéquation $-3<2x+1\le 7$ ?`, type: "numeric", answer: { type: "numeric", value: 5 }, difficulty: 4 },
    { title: r`Inéquation toujours vraie`, prompt: r`L'inéquation $0x+3>0$ a-t-elle pour ensemble de solutions $\mathbb{R}$ ? Répondre oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 4 },
    { title: r`Inéquations de solution $]-\infty\,;\,4]$`, prompt: r`Lesquelles des inéquations suivantes ont pour ensemble de solutions $]-\infty\,;\,4]$ ?`, type: "multi", options: [r`$2x-3\le 5$`, r`$-x+1\ge -3$`, r`$3x+2\ge 14$`, r`$5-x\ge 1$`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 4 },
    { title: r`Borne supérieure avec deux fractions`, prompt: r`Résoudre l'inéquation $\dfrac{x+2}{3}-\dfrac{2x-1}{4}>\dfrac{1}{2}$. Donner la borne supérieure de l'ensemble des solutions.`, type: "expression", answer: { type: "expression", expected: "5/2", variable: "x" }, difficulty: 4 },
  ],
  "2nde-equations-p11-s4": [
    { title: r`Racine de $2x-6$`, prompt: r`Quelle est la racine de l'expression $2x-6$ ?`, type: "qcm", options: [r`$x=-3$`, r`$x=2$`, r`$x=3$`, r`$x=-2$`], answer: { type: "qcm", correct: [2] }, difficulty: 1 },
    { title: r`Racine de $-4x+8$`, prompt: r`Quelle est la racine de l'expression $-4x+8$ ?`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 1 },
    { title: r`Signe de $3x-2$`, prompt: r`Pour $f(x)=3x-2$, a-t-on $f(x)>0$ pour tout $x>\dfrac{2}{3}$ ? Répondre oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 1 },
    { title: r`Racine égale à 2`, prompt: r`Lesquels des couples $(a\,;\,b)$ suivants donnent à $ax+b$ la racine $2$ ?`, type: "multi", options: [r`$(1\,;\,-2)$`, r`$(2\,;\,-4)$`, r`$(-1\,;\,2)$`, r`$(1\,;\,2)$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 1 },
    { title: r`Racine de $5x+15$`, prompt: r`Quelle est la racine de l'expression $5x+15$ ?`, type: "expression", answer: { type: "expression", expected: "-3", variable: "x" }, difficulty: 1 },
    { title: r`Signe à droite de la racine`, prompt: r`Pour $f(x)=-2x+2$, quel est le signe de $f(x)$ sur $]1\,;\,+\infty[$ ?`, type: "qcm", options: [r`Positif`, r`Négatif`, r`Nul`, r`Impossible à déterminer`], answer: { type: "qcm", correct: [1] }, difficulty: 2 },
    { title: r`Plus petit entier solution`, prompt: r`Résoudre l'inéquation $3x+6>0$. Quel est le plus petit nombre entier solution ?`, type: "numeric", answer: { type: "numeric", value: -1 }, difficulty: 2 },
    { title: r`Signe à gauche de la racine`, prompt: r`Le signe de $ax+b$ à gauche de sa racine est-il le signe de $a$ ? Répondre oui ou non.`, type: "short", answer: { type: "short", accepted: ["non"] }, difficulty: 2 },
    { title: r`Repérer les affirmations vraies`, prompt: r`Lesquelles des affirmations suivantes sont vraies pour $a\neq 0$ ?`, type: "multi", options: [r`Si $a>0$, $ax+b$ est négatif à gauche de la racine et positif à droite.`, r`Si $a<0$, $ax+b$ est positif à gauche de la racine et négatif à droite.`, r`Pour tout réel $x$, $(ax+b)^2\ge 0$.`, r`Pour tout réel $x$, $(ax+b)^2>0$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 2 },
    { title: r`Borne supérieure`, prompt: r`Résoudre l'inéquation $-2x+5\ge 0$. Donner la borne supérieure de l'ensemble des solutions.`, type: "expression", answer: { type: "expression", expected: "5/2", variable: "x" }, difficulty: 2 },
    { title: r`Signe de $3-5x$`, prompt: r`Sur quel intervalle l'expression $3-5x$ est-elle positive ou nulle ?`, type: "qcm", options: [r`$]-\infty\,;\,\dfrac{3}{5}]$`, r`$[\dfrac{3}{5}\,;\,+\infty[$`, r`$]-\infty\,;\,\dfrac{3}{5}[$`, r`$]\dfrac{3}{5}\,;\,+\infty[$`], answer: { type: "qcm", correct: [0] }, difficulty: 3 },
    { title: r`Plus petit entier solution`, prompt: r`Résoudre l'inéquation $4-2x\le 0$. Quel est le plus petit nombre entier solution ?`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 3 },
    { title: r`Un carré toujours positif`, prompt: r`A-t-on $(2x-3)^2\ge 0$ pour tout réel $x$ ? Répondre oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 3 },
    { title: r`Valeurs qui annulent ou rendent négatif`, prompt: r`Lesquelles des valeurs suivantes vérifient $3x+6\le 0$ ?`, type: "multi", options: [r`$x=-3$`, r`$x=-2$`, r`$x=0$`, r`$x=-1$`], answer: { type: "multi", correct: [0, 1] }, difficulty: 3 },
    { title: r`Carré nul`, prompt: r`Résoudre l'équation $(5-2x)^2=0$. Donner sa solution.`, type: "expression", answer: { type: "expression", expected: "5/2", variable: "x" }, difficulty: 3 },
    { title: r`Inéquation avec un carré`, prompt: r`Quel est l'ensemble des solutions de l'inéquation $(2x-1)^2\ge 0$ ?`, type: "qcm", options: [r`$S=\left\{\dfrac{1}{2}\right\}$`, r`$S=\varnothing$`, r`$S=\left]\dfrac{1}{2}\,;\,+\infty\right[$`, r`$S=\mathbb{R}$`], answer: { type: "qcm", correct: [3] }, difficulty: 4 },
    { title: r`Nombre de solutions d'un carré négatif`, prompt: r`Combien de solutions réelles l'inéquation $(x+3)^2\le 0$ admet-elle ?`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 4 },
    { title: r`Carré strictement positif`, prompt: r`A-t-on $(3x-2)^2>0$ pour tout réel $x$ ? Répondre oui ou non.`, type: "short", answer: { type: "short", accepted: ["non"] }, difficulty: 4 },
    { title: r`Inéquations de solution $[2\,;\,+\infty[$`, prompt: r`Lesquelles des inéquations suivantes ont pour ensemble de solutions $[2\,;\,+\infty[$ ?`, type: "multi", options: [r`$3x-6\ge 0$`, r`$-2x+4\le 0$`, r`$5x+1\ge 0$`, r`$4-x\le 2$`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 4 },
    { title: r`Valeur exclue`, prompt: r`Quelle valeur est exclue de l'ensemble des solutions de l'inéquation $(4-3x)^2>0$ ?`, type: "expression", answer: { type: "expression", expected: "4/3", variable: "x" }, difficulty: 4 },
  ],
  "2nde-equations-p11-s5": [
    { title: r`Résoudre $(x-1)(x-3)\le 0$`, prompt: r`Quel est l'ensemble des solutions de l'inéquation $(x-1)(x-3)\le 0$ ?`, type: "qcm", options: [r`$]-\infty\,;\,1]\cup[3\,;\,+\infty[$`, r`$[1\,;\,3]$`, r`$]1\,;\,3[$`, r`$[1\,;\,3[$`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Entiers solutions d'un produit`, prompt: r`Combien d'entiers sont solutions de l'inéquation $(x+2)(x-4)<0$ ?`, type: "numeric", answer: { type: "numeric", value: 5 }, difficulty: 1 },
    { title: r`Le cas $a<0$`, prompt: r`L'inéquation $x^2\ge -3$ a-t-elle pour ensemble de solutions $\mathbb{R}$ ? Répondre oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 1 },
    { title: r`Inéquations de solution $[-2\,;\,2]$`, prompt: r`Lesquelles des inéquations suivantes ont pour ensemble de solutions $[-2\,;\,2]$ ?`, type: "multi", options: [r`$x^2\le 4$`, r`$x^2<4$`, r`$x^2-4\le 0$`, r`$x^2\ge 4$`], answer: { type: "multi", correct: [0, 2] }, difficulty: 1 },
    { title: r`Somme des bornes`, prompt: r`Résoudre l'inéquation $(x-5)(x+1)\ge 0$. Quelle est la somme des deux bornes finies de l'ensemble des solutions ?`, type: "expression", answer: { type: "expression", expected: "4", variable: "x" }, difficulty: 1 },
    { title: r`Résoudre $x^2\le 7$`, prompt: r`Quel est l'ensemble des solutions de l'inéquation $x^2\le 7$ ?`, type: "qcm", options: [r`$[-\sqrt{7}\,;\,\sqrt{7}]$`, r`$]-\infty\,;\,-\sqrt{7}]\cup[\sqrt{7}\,;\,+\infty[$`, r`$[-7\,;\,7]$`, r`$\varnothing$`], answer: { type: "qcm", correct: [0] }, difficulty: 2 },
    { title: r`Entiers naturels et carré`, prompt: r`Combien d'entiers naturels sont solutions de l'inéquation $x^2\le 9$ ?`, type: "numeric", answer: { type: "numeric", value: 4 }, difficulty: 2 },
    { title: r`Le cas $a<0$ pour $x^2\le a$`, prompt: r`L'inéquation $x^2\le -2$ admet-elle une solution réelle ? Répondre oui ou non.`, type: "short", answer: { type: "short", accepted: ["non"] }, difficulty: 2 },
    { title: r`Inéquations de solution $]-\infty\,;\,-3]\cup[3\,;\,+\infty[$`, prompt: r`Lesquelles des inéquations suivantes ont pour ensemble de solutions $]-\infty\,;\,-3]\cup[3\,;\,+\infty[$ ?`, type: "multi", options: [r`$x^2\ge 9$`, r`$x^2-9\ge 0$`, r`$x^2\ge -9$`, r`$x^2>9$`], answer: { type: "multi", correct: [0, 1] }, difficulty: 2 },
    { title: r`Plus petite borne`, prompt: r`Résoudre l'inéquation $(2x-1)(x+3)>0$. Donner la plus petite des deux bornes finies de l'ensemble des solutions.`, type: "expression", answer: { type: "expression", expected: "-3", variable: "x" }, difficulty: 2 },
    { title: r`Un quotient positif`, prompt: r`Quel est l'ensemble des solutions de l'inéquation $\dfrac{x-2}{x+1}\ge 0$ ?`, type: "qcm", options: [r`$]-1\,;\,2]$`, r`$[-1\,;\,2]$`, r`$]-\infty\,;\,-1[\cup[2\,;\,+\infty[$`, r`$]-\infty\,;\,-1]\cup[2\,;\,+\infty[$`], answer: { type: "qcm", correct: [2] }, difficulty: 3 },
    { title: r`Entiers solutions d'un quotient`, prompt: r`Combien d'entiers sont solutions de l'inéquation $\dfrac{x-1}{x+2}<0$ ?`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 3 },
    { title: r`Valeur interdite et crochet`, prompt: r`Pour une inéquation quotient $\dfrac{A}{B}\ge 0$, peut-on inclure une valeur interdite dans l'ensemble des solutions avec un crochet fermé ? Répondre oui ou non.`, type: "short", answer: { type: "short", accepted: ["non"] }, difficulty: 3 },
    { title: r`Repérer les ensembles $\mathbb{R}\setminus\{2\}$`, prompt: r`Lesquelles des inéquations suivantes ont pour ensemble de solutions $\mathbb{R}\setminus\{2\}$ ?`, type: "multi", options: [r`$(x-2)^2>0$`, r`$x^2\ge 4$`, r`$(x-2)^2\ge 0$`, r`$\dfrac{x-2}{x-2}>0$`], answer: { type: "multi", correct: [0, 3] }, difficulty: 3 },
    { title: r`Plus grand réel solution`, prompt: r`Résoudre l'inéquation $\dfrac{2x-1}{x+3}\le 1$. Donner le plus grand réel solution.`, type: "expression", answer: { type: "expression", expected: "4", variable: "x" }, difficulty: 3 },
    { title: r`Quotient supérieur ou égal à 2`, prompt: r`Quel est l'ensemble des solutions de l'inéquation $\dfrac{x+1}{x-2}\ge 2$ ?`, type: "qcm", options: [r`$[2\,;\,5]$`, r`$]2\,;\,5]$`, r`$]2\,;\,5[$`, r`$[2\,;\,5[$`], answer: { type: "qcm", correct: [1] }, difficulty: 4 },
    { title: r`Entiers relatifs et carré`, prompt: r`Combien d'entiers relatifs sont solutions de l'inéquation $x^2\le 5$ ?`, type: "numeric", answer: { type: "numeric", value: 5 }, difficulty: 4 },
    { title: r`Carré positif ou nul`, prompt: r`L'inéquation $x^2\ge 0$ a-t-elle pour ensemble de solutions $\mathbb{R}$ ? Répondre oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 4 },
    { title: r`Inéquations de solution $[-1\,;\,1]$`, prompt: r`Lesquelles des inéquations suivantes ont pour ensemble de solutions $[-1\,;\,1]$ ?`, type: "multi", options: [r`$x^2\le 1$`, r`$x^2-1\le 0$`, r`$\dfrac{x-1}{x+1}\le 0$`, r`$1-x^2\ge 0$`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 4 },
    { title: r`Plus petite borne d'un quotient`, prompt: r`Résoudre l'inéquation $\dfrac{2x+1}{x-1}\ge -2$. Donner la plus petite des deux bornes finies de l'ensemble des solutions.`, type: "expression", answer: { type: "expression", expected: "1/4", variable: "x" }, difficulty: 4 },
  ],
  "2nde-equations-p11-s6": [
    { title: r`Résoudre $|x-3|=5$`, prompt: r`Quel est l'ensemble des solutions de l'équation $|x-3|=5$ ?`, type: "qcm", options: [r`$S=\{8\}$`, r`$S=\{-2\,;\,8\}$`, r`$S=\{2\,;\,-8\}$`, r`$S=\varnothing$`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Résoudre $|x-4|=0$`, prompt: r`Résoudre l'équation $|x-4|=0$.`, type: "numeric", answer: { type: "numeric", value: 4 }, difficulty: 1 },
    { title: r`Deux solutions`, prompt: r`L'équation $|x-2|=7$ admet-elle deux solutions réelles ? Répondre oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 1 },
    { title: r`Valeurs de $|x|=6$`, prompt: r`Lesquelles des valeurs suivantes vérifient $|x|=6$ ?`, type: "multi", options: [r`$x=6$`, r`$x=-6$`, r`$x=0$`, r`$x=12$`], answer: { type: "multi", correct: [0, 1] }, difficulty: 1 },
    { title: r`Solution positive`, prompt: r`Résoudre l'équation $|x+1|=3$. Donner sa solution positive.`, type: "expression", answer: { type: "expression", expected: "2", variable: "x" }, difficulty: 1 },
    { title: r`Résoudre $|x-1|\le 3$`, prompt: r`Quel est l'ensemble des solutions de l'inéquation $|x-1|\le 3$ ?`, type: "qcm", options: [r`$[-2\,;\,4]$`, r`$]-\infty\,;\,-2]\cup[4\,;\,+\infty[$`, r`$[-4\,;\,2]$`, r`$]-4\,;\,2[$`], answer: { type: "qcm", correct: [0] }, difficulty: 2 },
    { title: r`Entiers solutions`, prompt: r`Combien d'entiers sont solutions de l'inéquation $|x-2|<3$ ?`, type: "numeric", answer: { type: "numeric", value: 5 }, difficulty: 2 },
    { title: r`Valeur absolue négative`, prompt: r`L'équation $|x+3|=-2$ admet-elle une solution réelle ? Répondre oui ou non.`, type: "short", answer: { type: "short", accepted: ["non"] }, difficulty: 2 },
    { title: r`Inéquations de solution $[-3\,;\,3]$`, prompt: r`Lesquelles des inéquations suivantes ont pour ensemble de solutions $[-3\,;\,3]$ ?`, type: "multi", options: [r`$|x|\le 3$`, r`$|x|\ge 3$`, r`$|x+1|\le 4$`, r`$|x|\le |-3|$`], answer: { type: "multi", correct: [0, 3] }, difficulty: 2 },
    { title: r`Plus petite borne`, prompt: r`Résoudre l'inéquation $|x+2|\ge 5$. Donner la plus petite des deux bornes finies de l'ensemble des solutions.`, type: "expression", answer: { type: "expression", expected: "-7", variable: "x" }, difficulty: 2 },
    { title: r`Résoudre $|2x-1|=7$`, prompt: r`Quel est l'ensemble des solutions de l'équation $|2x-1|=7$ ?`, type: "qcm", options: [r`$S=\{4\}$`, r`$S=\{-3\}$`, r`$S=\{-3\,;\,4\}$`, r`$S=\{3\,;\,-4\}$`], answer: { type: "qcm", correct: [2] }, difficulty: 3 },
    { title: r`Entiers solutions d'une valeur absolue`, prompt: r`Combien d'entiers sont solutions de l'inéquation $|x-1|\le 2$ ?`, type: "numeric", answer: { type: "numeric", value: 5 }, difficulty: 3 },
    { title: r`Valeur absolue positive ou nulle`, prompt: r`L'inéquation $|x+1|\ge 0$ a-t-elle pour ensemble de solutions $\mathbb{R}$ ? Répondre oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 3 },
    { title: r`Équations de solution $\{-2\,;\,6\}$`, prompt: r`Lesquelles des équations suivantes ont pour ensemble de solutions $\{-2\,;\,6\}$ ?`, type: "multi", options: [r`$|x-2|=4$`, r`$|x+2|=4$`, r`$|2x-4|=8$`, r`$|x-1|=5$`], answer: { type: "multi", correct: [0, 2] }, difficulty: 3 },
    { title: r`Plus petite borne`, prompt: r`Résoudre l'inéquation $|3x+1|\ge 2$. Donner la plus petite des deux bornes finies de l'ensemble des solutions.`, type: "expression", answer: { type: "expression", expected: "-1", variable: "x" }, difficulty: 3 },
    { title: r`Résoudre $|2x-3|\le 5$`, prompt: r`Quel est l'ensemble des solutions de l'inéquation $|2x-3|\le 5$ ?`, type: "qcm", options: [r`$[-1\,;\,4]$`, r`$]-1\,;\,4[$`, r`$[-4\,;\,1]$`, r`$]-\infty\,;\,-1]\cup[4\,;\,+\infty[$`], answer: { type: "qcm", correct: [0] }, difficulty: 4 },
    { title: r`Entiers solutions`, prompt: r`Combien d'entiers sont solutions de l'inéquation $|2x+1|\le 7$ ?`, type: "numeric", answer: { type: "numeric", value: 8 }, difficulty: 4 },
    { title: r`Égalité de deux valeurs absolues`, prompt: r`L'équation $|x-2|=|x+4|$ admet-elle une seule solution réelle ? Répondre oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 4 },
    { title: r`Inéquations de solution $]-\infty\,;\,-2]\cup[2\,;\,+\infty[$`, prompt: r`Lesquelles des inéquations suivantes ont pour ensemble de solutions $]-\infty\,;\,-2]\cup[2\,;\,+\infty[$ ?`, type: "multi", options: [r`$|x|\ge 2$`, r`$|x|\le 2$`, r`$|-x|\ge 2$`, r`$|x-1|\ge 3$`], answer: { type: "multi", correct: [0, 2] }, difficulty: 4 },
    { title: r`Plus grande solution`, prompt: r`Résoudre l'équation $|x-1|=|2x+3|$. Donner sa plus grande solution.`, type: "expression", answer: { type: "expression", expected: "-2/3", variable: "x" }, difficulty: 4 },
  ],
  "2nde-equations-p11-s7": [
    { title: r`Deux valeurs absolues`, prompt: r`Quel est l'ensemble des solutions de l'équation $|x|+|x-2|=2$ ?`, type: "qcm", options: [r`$S=\{0\,;\,2\}$`, r`$S=[0\,;\,2]$`, r`$S=]0\,;\,2[$`, r`$S=\mathbb{R}$`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Somme des bornes`, prompt: r`Résoudre l'équation $|x|+|x-1|=1$. Quelle est la somme des bornes de l'ensemble des solutions ?`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 1 },
    { title: r`Vérifier une solution`, prompt: r`Le nombre $x=2$ est-il solution de l'équation $|x-1|=|x-3|$ ? Répondre oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 1 },
    { title: r`Paramètre et solution unique`, prompt: r`Lesquelles des valeurs de $m$ donnent à l'équation $(m-2)x+3=0$ exactement une solution ?`, type: "multi", options: [r`$m=0$`, r`$m=2$`, r`$m=3$`, r`$m=-1$`], answer: { type: "multi", correct: [0, 2, 3] }, difficulty: 1 },
    { title: r`Plus grande solution`, prompt: r`Résoudre l'équation $|x-2|+|x-2|=4$. Donner sa plus grande solution.`, type: "expression", answer: { type: "expression", expected: "4", variable: "x" }, difficulty: 1 },
    { title: r`Somme égale à la distance`, prompt: r`Quel est l'ensemble des solutions de l'équation $|x+1|+|x-1|=2$ ?`, type: "qcm", options: [r`$[-1\,;\,1]$`, r`$\{-1\,;\,1\}$`, r`$]-1\,;\,1[$`, r`$\varnothing$`], answer: { type: "qcm", correct: [0] }, difficulty: 2 },
    { title: r`Nombre de solutions`, prompt: r`Combien l'équation $|x|+|x-1|=3$ admet-elle de solutions réelles ?`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 2 },
    { title: r`Somme inférieure à la distance`, prompt: r`L'équation $|x+2|+|x-3|=1$ admet-elle une solution réelle ? Répondre oui ou non.`, type: "short", answer: { type: "short", accepted: ["non"] }, difficulty: 2 },
    { title: r`Repérer les équations à deux solutions`, prompt: r`Parmi les équations suivantes, lesquelles ont exactement deux solutions réelles ?`, type: "multi", options: [r`$|x|=5$`, r`$|x-1|+|x-3|=2$`, r`$|x+2|=0$`, r`$|2x-1|=5$`], answer: { type: "multi", correct: [0, 3] }, difficulty: 2 },
    { title: r`Paramètre et ensemble $\mathbb{R}$`, prompt: r`Pour quelle valeur de $m$ l'équation $(m-3)x+2m-6=0$ a-t-elle pour ensemble de solutions $\mathbb{R}$ ?`, type: "expression", answer: { type: "expression", expected: "3", variable: "x" }, difficulty: 2 },
    { title: r`Somme égale à la distance 5`, prompt: r`Quel est l'ensemble des solutions de l'équation $|x-2|+|x+3|=5$ ?`, type: "qcm", options: [r`$\{-3\,;\,2\}$`, r`$]-3\,;\,2[$`, r`$[-3\,;\,2]$`, r`$\mathbb{R}$`], answer: { type: "qcm", correct: [2] }, difficulty: 3 },
    { title: r`Somme des solutions`, prompt: r`Résoudre l'équation $|x+1|+|x-2|=5$. Quelle est la somme de ses solutions ?`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 3 },
    { title: r`Encore une somme trop petite`, prompt: r`L'équation $|x|+|x-4|=3$ admet-elle une solution réelle ? Répondre oui ou non.`, type: "short", answer: { type: "short", accepted: ["non"] }, difficulty: 3 },
    { title: r`Inéquations de solution $]-\infty\,;\,2]\cup[4\,;\,+\infty[$`, prompt: r`Lesquelles des inéquations suivantes ont pour ensemble de solutions $]-\infty\,;\,2]\cup[4\,;\,+\infty[$ ?`, type: "multi", options: [r`$|x-3|\ge 1$`, r`$|x-3|\le 1$`, r`$|x-3|>1$`, r`$|2x-6|\ge 2$`], answer: { type: "multi", correct: [0, 3] }, difficulty: 3 },
    { title: r`Longueur de l'intervalle solution`, prompt: r`Résoudre l'équation $|x+1|+|x-2|=3$. Quelle est la longueur de l'intervalle des solutions ?`, type: "expression", answer: { type: "expression", expected: "3", variable: "x" }, difficulty: 3 },
    { title: r`Paramètre et absence de solution`, prompt: r`Pour quelle valeur de $m$ l'équation $(m-1)x+m-3=0$ n'admet-elle aucune solution ?`, type: "qcm", options: [r`$m=3$`, r`$m=-1$`, r`$m=0$`, r`$m=1$`], answer: { type: "qcm", correct: [3] }, difficulty: 4 },
    { title: r`Nombre de solutions`, prompt: r`Combien l'équation $|x+2|+|x-4|=8$ admet-elle de solutions réelles ?`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 4 },
    { title: r`Paramètre et inéquation`, prompt: r`L'inéquation $(m-2)x+1>0$, avec $m=2$, a-t-elle pour ensemble de solutions $\mathbb{R}$ ? Répondre oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 4 },
    { title: r`Valeur interdite en 2`, prompt: r`Lesquels des ensembles suivants sont cohérents avec une valeur interdite en $2$ ?`, type: "multi", options: [r`$[-1\,;\,2]$`, r`$]-\infty\,;\,2[\cup]2\,;\,+\infty[$`, r`$[2\,;\,+\infty[$`, r`$]2\,;\,5]$`], answer: { type: "multi", correct: [1, 3] }, difficulty: 4 },
    { title: r`Plus grande solution`, prompt: r`Résoudre l'équation $|2x-1|+|x+2|=5$. Donner sa plus grande solution.`, type: "expression", answer: { type: "expression", expected: "4/3", variable: "x" }, difficulty: 4 },
  ],
};

export const solutions: Record<string, string[]> = {
  "2nde-equations-p0-s0": [
    r`**Étape 1 — Distinguer calcul et résolution.**
Un calcul transforme une expression en une autre : développer, réduire ou évaluer une expression ne consistent pas à chercher les valeurs de l'inconnue. Les propositions A, C et D décrivent des étapes ou des techniques de calcul, pas la définition d'une résolution.

**Étape 2 — Énoncer la définition.**
Résoudre une équation, c'est déterminer l'ensemble de tous les nombres qui rendent l'égalité vraie. Cet ensemble s'appelle l'ensemble des solutions et se note $S$ : une seule valeur oubliée rend la résolution incomplète.

**Étape 3 — Conclure.**
La seule proposition qui donne cette définition exacte est la proposition B.

> **Conclusion.** La bonne réponse est la proposition B : « Déterminer l'ensemble de tous les nombres qui rendent l'égalité vraie ».`,
    r`**Étape 1 — Isoler le terme en $x$.**
On ajoute $4$ aux deux membres : $5x - 4 + 4 = 11 + 4$, soit $5x = 15$. L'égalité est conservée car on ajoute le même nombre aux deux membres.

**Étape 2 — Diviser par le coefficient de $x$.**
On divise les deux membres par $5$, qui est non nul : $x = \frac{15}{5} = 3$. L'ensemble des solutions est donc $S = \{3\}$.

**Étape 3 — Vérifier.**
On remplace $x$ par $3$ dans le membre de gauche : $5 \times 3 - 4 = 15 - 4 = 11$. On retrouve bien le membre de droite : la solution est confirmée.

> **Conclusion.** La solution de l'équation est $\boxed{3}$.`,
    r`**Étape 1 — Analyser l'équation.**
Pour tout réel $x$, un carré est positif ou nul : $x^2 \ge 0$. Il ne peut donc jamais être égal à $-4$, qui est strictement négatif. L'équation n'admet aucune solution.

**Étape 2 — Traduire en termes d'ensemble.**
L'ensemble des solutions est l'ensemble vide, noté $S = \varnothing$ : c'est l'ensemble qui ne contient aucun nombre. L'ensemble vide n'a rien à voir avec le nombre $0$, qui est bien un nombre.

**Étape 3 — Conclure.**
L'ensemble des solutions de l'équation est bien vide : la réponse à la question est affirmative.

> **Conclusion.** La réponse est « oui » : l'ensemble des solutions de $x^2 = -4$ est vide.`,
    r`**Étape 1 — Lire les bornes.**
Les bornes de l'intervalle sont $-2$ et $3$. « Bornes incluses » signifie que $-2$ et $3$ appartiennent tous les deux à l'ensemble : les crochets sont donc tournés vers l'intérieur, des deux côtés.

**Étape 2 — Écrire l'intervalle.**
L'ensemble cherché est $[-2\,;\,3]$. La proposition B exclut les deux bornes, la proposition C exclut seulement $3$ et la proposition D exclut seulement $-2$.

**Étape 3 — Vérifier.**
Les nombres $-2$ et $3$ appartiennent bien à $[-2\,;\,3]$, et tous les nombres intermédiaires aussi. La seule écriture conforme est la proposition A.

> **Conclusion.** La bonne réponse est la proposition A : « $[-2\,;\,3]$ ».`,
    r`**Étape 1 — Tester les deux premiers nombres.**
On a $-2 < -1$, donc $-2$ n'appartient pas à l'intervalle $[-1\,;\,4[$ : la proposition A est écartée. En revanche $-1$ est la borne incluse du côté gauche, donc $-1 \in S$ : la proposition B est retenue.

**Étape 2 — Tester les deux autres nombres.**
$0$ vérifie $-1 \le 0 < 4$, donc $0 \in S$ : la proposition C est retenue. Pour $4$, la borne est exclue car le crochet est ouvert de son côté : $4 \notin S$, la proposition D est écartée.

**Étape 3 — Conclure.**
Les nombres de la liste qui appartiennent à $S$ sont $-1$ et $0$, soit les propositions B et C.

> **Conclusion.** Les bonnes réponses sont la proposition B : « $-1$ » et la proposition C : « $0$ ».`,
    r`**Étape 1 — Regrouper les termes en $x$ dans un membre.**
On retranche $2x$ aux deux membres : $5x - 7 - 2x = 2x + 8 - 2x$, ce qui donne $3x - 7 = 8$. Les termes en $x$ sont maintenant du même côté.

**Étape 2 — Isoler $x$.**
On ajoute $7$ aux deux membres : $3x = 15$. On divise ensuite par $3$, qui est non nul : $x = \frac{15}{3} = 5$. Ainsi $S = \{5\}$.

**Étape 3 — Vérifier.**
Pour $x = 5$, le membre de gauche vaut $5 \times 5 - 7 = 25 - 7 = 18$ et le membre de droite vaut $2 \times 5 + 8 = 10 + 8 = 18$. L'égalité est vraie : la solution est bien $5$.

> **Conclusion.** La solution de l'équation est $\boxed{5}$.`,
    r`**Étape 1 — Isoler le terme en $x$.**
On retranche $1$ aux deux membres : $-2x + 1 - 1 \le 5 - 1$, soit $-2x \le 4$. L'inégalité est conservée car on ajoute le même nombre des deux côtés.

**Étape 2 — Diviser par un nombre strictement négatif.**
On divise les deux membres par $-2 < 0$ : le sens de l'inégalité change. On obtient $x \ge \frac{4}{-2}$, c'est-à-dire $x \ge -2$. L'ensemble des solutions est $[-2\,;\,+\infty[$.

**Étape 3 — Vérifier et écarter les autres propositions.**
Pour $x = 0$, $-2 \times 0 + 1 = 1 \le 5$ est vrai ; pour $x = -3$, l'inégalité donne $7 \le 5$, qui est fausse. La proposition A garde le mauvais sens, la proposition C se trompe sur la valeur et le sens, la proposition D se trompe sur la valeur. Seule la proposition B est exacte.

> **Conclusion.** La bonne réponse est la proposition B : « $x \ge -2$ ».`,
    r`**Étape 1 — Rappeler la règle.**
Multiplier ou diviser les deux membres d'une inéquation par un nombre strictement négatif conserve l'équivalence à une condition : il faut changer le sens de l'inégalité.

**Étape 2 — Appliquer la règle à $-3$.**
Ici $-3$ est négatif : l'inéquation $a \le b$ devient $-3a \ge -3b$. L'énoncé affirme qu'on peut obtenir une inéquation équivalente sans changer le sens, ce qui est faux.

**Étape 3 — Donner un contre-exemple.**
L'inégalité $1 \le 3$ est vraie. En multipliant par $-3$ sans changer le sens, on obtiendrait $-3 \le -9$, qui est fausse. Il faut bien écrire $-3 \ge -9$. La réponse à la question est donc négative.

> **Conclusion.** La réponse est « faux » : multiplier par $-3$ oblige à changer le sens de l'inégalité.`,
    r`**Étape 1 — Identifier la condition de définition.**
L'expression $\frac{3x+1}{x-3}$ est un quotient : elle est définie si et seulement si son dénominateur est différent de zéro. Il faut donc résoudre $x - 3 \ne 0$.

**Étape 2 — Déterminer la valeur interdite.**
On a $x - 3 = 0$ pour $x = 3$. Pour cette valeur, le dénominateur s'annule et le quotient n'existe pas : $3$ est la valeur interdite.

**Étape 3 — Conclure.**
L'expression n'est pas définie pour $x = 3$. On note que le numérateur, lui, peut s'annuler sans problème : seule l'annulation du dénominateur est interdite.

> **Conclusion.** La valeur interdite est $\boxed{3}$.`,
    r`**Étape 1 — Valider A et D.**
Ajouter $5$ aux deux membres ne modifie aucune égalité : l'ensemble des solutions est conservé, donc A convient. Diviser par $2$, qui est non nul, est une opération réversible (on peut remultiplier par $2$) : D convient aussi.

**Étape 2 — Réfuter B.**
Multiplier par $x - 1$ n'est pas une équivalence : pour $x = 1$, le facteur est nul. L'équation $x = 3$ a pour seule solution $3$ ; l'équation $(x-1)x = 3(x-1)$ admet aussi $x = 1$ comme solution, car les deux membres s'annulent. B ajoute une solution.

**Étape 3 — Réfuter C.**
Élever au carré peut ajouter des solutions : $x = 3$ et $x = -3$ ont le même carré $9$. Les équations $x = 3$ et $x^2 = 9$ n'ont pas le même ensemble de solutions. C n'est pas une équivalence.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Ajouter $5$ aux deux membres d'une équation » et la proposition D : « Diviser les deux membres d'une équation par $2$ ».`,
    r`**Étape 1 — Repérer l'étape fautive.**
Diviser les deux membres par $x$ suppose que $x$ est non nul. Or $x = 0$ est une valeur possible ici : $0^2 = 0$ et $3 \times 0 = 0$. La division par $x$ fait donc perdre la solution $x = 0$.

**Étape 2 — Résoudre correctement.**
On ramène tout dans un membre : $x^2 - 3x = 0$, puis on factorise par $x$ : $x(x - 3) = 0$. Un produit est nul si et seulement si l'un de ses facteurs est nul, donc $x = 0$ ou $x - 3 = 0$. Ainsi $S = \{0\,;\,3\}$.

**Étape 3 — Écarter les autres propositions.**
La proposition B évoque un changement de signe qui n'a pas lieu d'être, la proposition A une division par $3$ sans rapport avec la méthode, et la proposition C est fausse puisque l'équation admet bien deux solutions. Seule la proposition D décrit l'erreur commise.

> **Conclusion.** La bonne réponse est la proposition D : « Il a oublié la solution $x = 0$ ».`,
    r`**Étape 1 — Poser la condition de définition.**
Le quotient $\frac{3x+6}{x-5}$ est défini si et seulement si $x - 5 \ne 0$, c'est-à-dire $x \ne 5$. La valeur $5$ est interdite et ne pourra pas être retenue comme solution.

**Étape 2 — Résoudre l'équation.**
Un quotient est nul si et seulement si son numérateur est nul et son dénominateur non nul. On résout donc $3x + 6 = 0$, d'où $3x = -6$ et $x = -2$. Cette valeur est différente de $5$.

**Étape 3 — Vérifier.**
Pour $x = -2$, le numérateur vaut $3 \times (-2) + 6 = 0$ et le dénominateur vaut $-2 - 5 = -7 \ne 0$. Le quotient vaut donc $0$. L'unique solution est $-2$.

> **Conclusion.** La solution de l'équation est $\boxed{-2}$.`,
    r`**Étape 1 — Repérer la valeur interdite.**
Le quotient $\frac{1}{x-2}$ n'est pas défini lorsque $x - 2 = 0$, c'est-à-dire pour $x = 2$. Le nombre $2$ est donc une valeur interdite : il ne peut en aucun cas être une solution de l'inéquation.

**Étape 2 — Étudier l'inéquation.**
Pour $x \ne 2$, le numérateur $1$ est strictement positif, donc le quotient est du signe de $x - 2$. L'inéquation $\frac{1}{x-2} \ge 0$ équivaut donc à $x - 2 > 0$, soit $x > 2$. L'ensemble des solutions est $S = ]2\,;\,+\infty[$.

**Étape 3 — Conclure.**
Comme $2$ est exclu de l'ensemble des solutions, l'affirmation proposée est fausse.

> **Conclusion.** La réponse est « faux » : $2$ est une valeur interdite et non une solution.`,
    r`**Étape 1 — Traduire la valeur absolue par une distance.**
$\lvert x - 3 \rvert$ est la distance entre $x$ et $3$ sur la droite des réels. L'équation $\lvert x - 3 \rvert = 5$ signifie donc que $x$ est à une distance de $5$ du nombre $3$.

**Étape 2 — Trouver les deux solutions.**
Les nombres situés à distance $5$ de $3$ sont $3 - 5 = -2$ et $3 + 5 = 8$. L'ensemble des solutions est $S = \{-2\,;\,8\}$.

**Étape 3 — Vérifier.**
On a $\lvert -2 - 3 \rvert = \lvert -5 \rvert = 5$ et $\lvert 8 - 3 \rvert = \lvert 5 \rvert = 5$. Les deux nombres conviennent, et la plus grande solution est $8$.

> **Conclusion.** La plus grande solution est $\boxed{8}$.`,
    r`**Étape 1 — Factoriser par $x$.**
On ne divise pas par $x$, car $x$ pourrait être nul. On factorise à la place : $x^2 - 4x = x(x - 4)$. L'équation devient $x(x - 4) = 0$.

**Étape 2 — Appliquer la règle du produit nul.**
Un produit est nul si et seulement si l'un de ses facteurs est nul : $x = 0$ ou $x - 4 = 0$, c'est-à-dire $x = 0$ ou $x = 4$. L'ensemble des solutions est donc $S = \{0\,;\,4\}$.

**Étape 3 — Vérifier et choisir.**
Pour $x = 0$ : $0^2 - 4 \times 0 = 0$. Pour $x = 4$ : $4^2 - 4 \times 4 = 16 - 16 = 0$. Les deux solutions conviennent, la plus grande est $4$.

> **Conclusion.** La plus grande solution est $\boxed{4}$.`,
    r`**Étape 1 — Déterminer la valeur interdite.**
Le quotient $\frac{x-1}{x+2}$ n'est pas défini lorsque $x + 2 = 0$, soit $x = -2$. La valeur $-2$ est donc interdite : le crochet est ouvert en $-2$.

**Étape 2 — Étudier le signe avec un tableau de signes.**
Le numérateur $x - 1$ s'annule en $1$ et est positif pour $x > 1$. Le dénominateur $x + 2$ s'annule en $-2$ et est positif pour $x > -2$. Dans le tableau de signes, le quotient est positif ou nul lorsque le numérateur et le dénominateur ont le même signe : pour $x < -2$ et pour $x \ge 1$.

**Étape 3 — Écrire l'ensemble et écarter les autres propositions.**
On obtient $S = ]-\infty\,;\,-2[\, \cup\, [1\,;\,+\infty[$. La proposition B inclut la valeur interdite $-2$, la proposition A oublie une partie des solutions, la proposition D inclut aussi $-2$. Seule la proposition C est exacte.

> **Conclusion.** La bonne réponse est la proposition C : « $]-\infty\,;\,-2[\,\cup\,[1\,;\,+\infty[$ ».`,
    r`**Étape 1 — Traduire la valeur absolue.**
$\lvert x \rvert$ est la distance entre $x$ et $0$. L'inégalité $\lvert x \rvert \le 3$ signifie que $x$ est à une distance de $0$ inférieure ou égale à $3$, c'est-à-dire $-3 \le x \le 3$.

**Étape 2 — Lister les entiers relatifs solutions.**
Les entiers compris entre $-3$ et $3$ sont $-3$, $-2$, $-1$, $0$, $1$, $2$ et $3$.

**Étape 3 — Compter et vérifier.**
Il y en a $7$ en tout. Les bornes conviennent bien, car $\lvert -3 \rvert = 3 \le 3$ et $\lvert 3 \rvert = 3 \le 3$. Le nombre d'entiers relatifs solutions est donc $7$.

> **Conclusion.** Le nombre d'entiers relatifs solutions est $\boxed{7}$.`,
    r`**Étape 1 — Résoudre la première équation.**
$x^2 = 9$ équivaut à $x = 3$ ou $x = -3$, car les deux nombres ont pour carré $9$. Son ensemble de solutions est $S_1 = \{-3\,;\,3\}$.

**Étape 2 — Résoudre la seconde équation.**
L'équation $x = 3$ a pour unique solution $3$. Son ensemble de solutions est $S_2 = \{3\}$.

**Étape 3 — Comparer les ensembles.**
Le nombre $-3$ est solution de la première équation mais pas de la seconde. Comme $S_1 \ne S_2$, les deux équations ne sont pas équivalentes : l'affirmation proposée est fausse.

> **Conclusion.** La réponse est « faux » : $x^2 = 9$ admet aussi la solution $x = -3$, absente de $x = 3$.`,
    r`**Étape 1 — Mettre le problème en équation.**
Soit $x$ le nombre d'années cherchées. Dans $x$ années, le père aura $42 + x$ ans et le fils $12 + x$ ans. On cherche $x$ tel que l'âge du père soit égal à trois fois celui du fils :
$$42 + x = 3(12 + x).$$

**Étape 2 — Résoudre l'équation.**
On développe le membre de droite : $42 + x = 36 + 3x$. On retranche $x$ puis $36$ aux deux membres : $6 = 2x$, d'où $x = 3$.

**Étape 3 — Vérifier.**
Dans $3$ ans, le père aura $42 + 3 = 45$ ans et le fils $12 + 3 = 15$ ans. Or $3 \times 15 = 45$. De plus $x = 3$ est bien un nombre d'années positif : la solution convient au problème.

> **Conclusion.** Le nombre d'années cherché est $\boxed{3}$.`,
    r`**Étape 1 — Réfuter A.**
$x^2 = 4$ équivaut à $x = 2$ ou $x = -2$, car $(-2)^2 = 4$. L'ensemble des solutions est $S = \{-2\,;\,2\}$, et non $\{2\}$ : la proposition A est fausse.

**Étape 2 — Valider B et D.**
Le tableau de signes étudie le signe de chaque facteur ou quotient sur des intervalles et permet d'en déduire le signe du produit ou du quotient : la proposition B est vraie. Deux équations équivalentes sont par définition deux équations qui ont le même ensemble de solutions : la proposition D est vraie.

**Étape 3 — Réfuter C.**
Dans $\frac{1}{x-1} = 0$, le nombre $1$ annule le dénominateur : c'est une valeur interdite. De plus, un quotient est nul seulement si son numérateur l'est, et le numérateur $1$ n'est jamais nul : l'équation n'a aucune solution. La proposition C est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition B : « Le tableau de signes permet de déterminer le signe d'un produit ou d'un quotient sur chaque intervalle » et la proposition D : « Deux équations sont équivalentes lorsqu'elles ont le même ensemble de solutions ».`,
  ],
  "2nde-equations-p1-s0": [
    r`**Étape 1 — Relire la définition.**
Une équation est une égalité contenant une inconnue. Résoudre cette équation dans un ensemble de référence $E$, c'est trouver tous les éléments de $E$ qui, remplacés dans l'égalité, la rendent vraie.

**Étape 2 — Identifier l'ensemble des solutions.**
L'ensemble de ces éléments s'appelle l'ensemble des solutions et se note $S$. Une seule valeur trouvée ne suffit pas : il faut être certain de les avoir toutes.

**Étape 3 — Éliminer les autres propositions.**
B ne cherche qu'une valeur et oublie les autres solutions éventuelles. C décrit une transformation d'équation, pas la résolution. D ne teste qu'une valeur particulière ($0$). La bonne réponse est A.

> **Conclusion.** La bonne réponse est la proposition A : « déterminer l'ensemble $S$ de tous les éléments de $E$ qui rendent l'égalité vraie. ».`,
    r`**Étape 1 — Isoler le terme en $x$.**
On retranche $3$ aux deux membres :
$$2x + 3 = 7 \iff 2x = 7 - 3 \iff 2x = 4.$$

**Étape 2 — Diviser par le coefficient de $x$.**
On divise les deux membres par $2 \neq 0$ :
$$2x = 4 \iff x = \frac{4}{2} = 2.$$
Donc $S = \{2\}$.

**Étape 3 — Vérifier.**
En remplaçant $x$ par $2$ : $2 \times 2 + 3 = 4 + 3 = 7$. L'égalité est vraie, la solution $x = 2$ convient.

> **Conclusion.** La solution est $x = \boxed{2}$.`,
    r`**Étape 1 — Résoudre dans $\mathbb{R}$ .**
L'équation $3x = 7$ donne, dans $\mathbb{R}$, $x = \frac{7}{3}$ : l'unique solution réelle est $\frac{7}{3}$.

**Étape 2 — Revenir à l'ensemble de référence $\mathbb{Z}$ .**
Ici, l'ensemble de référence est $\mathbb{Z}$, l'ensemble des entiers relatifs. Or $7$ n'est pas divisible par $3$ : $\frac{7}{3} \approx 2{,}33$ n'est pas un entier.

**Étape 3 — Conclure.**
Aucun entier relatif ne vérifie $3x = 7$ : dans $\mathbb{Z}$, l'ensemble des solutions est $S = \varnothing$. La réponse est non.

> **Conclusion.** La réponse est « non ».`,
    r`**Étape 1 — Justifier A et B.**
Une équation est une égalité dans laquelle figure une inconnue : A est vraie. Les éléments de l'ensemble $S$ qui rendent l'égalité vraie sont appelés les solutions de l'équation : B est vraie.

**Étape 2 — Justifier C.**
Deux équations sont équivalentes lorsqu'elles ont exactement le même ensemble de solutions sur un même ensemble de référence : c'est la définition. C est vraie.

**Étape 3 — Réfuter D.**
L'ensemble de référence fait partie de la définition de l'équivalence. Par exemple, $3x = 7$ a pour solution $\frac{7}{3}$ dans $\mathbb{R}$, mais aucune solution dans $\mathbb{Z}$ : les équations ne sont pas équivalentes de la même façon selon l'ensemble de référence. D est fausse.

> **Conclusion.** Les bonnes réponses sont les propositions A : « Une équation est une égalité dans laquelle figure une inconnue. », B : « Les éléments de l'ensemble $S$ sont appelés les solutions de l'équation. » et C : « Deux équations équivalentes ont exactement le même ensemble de solutions sur un même ensemble de référence. ».`,
    r`**Étape 1 — Résoudre l'équation.**
$$2x + 3 = 7 \iff 2x = 4 \iff x = 2.$$
La seule solution est $2$, donc l'ensemble des solutions est $S = \{2\}$.

**Étape 2 — Éliminer les autres propositions.**
A écrit $S = 2$ : c'est faux, un ensemble de solutions se note avec des accolades, car $S$ est un ensemble, pas un nombre. C affirme qu'il n'y a pas de solution, ce que contredit $x = 2$. D affirme que tout réel est solution, ce qui est faux puisque $x = 0$ donne $3 \neq 7$.

**Étape 3 — Conclure.**
La bonne réponse est la proposition B.

> **Conclusion.** La bonne réponse est la proposition B : « $S = \{2\}$ ».`,
    r`**Étape 1 — Résoudre l'équation de référence.**
$$2x + 3 = 7 \iff 2x = 4 \iff x = 2.$$
Son ensemble de solutions dans $\mathbb{R}$ est $S = \{2\}$.

**Étape 2 — Résoudre chaque équation proposée.**
A : $2x = 10 \iff x = 5$, donc $S_A = \{5\} \neq S$.
B : $x = 5$, donc $S_B = \{5\} \neq S$.
C : $2x = 4 \iff x = 2$, donc $S_C = \{2\} = S$.
D : $2x + 3 = 5 \iff 2x = 2 \iff x = 1$, donc $S_D = \{1\} \neq S$.

**Étape 3 — Conclure.**
Seule l'équation $2x = 4$ a le même ensemble de solutions que $2x + 3 = 7$ : elle lui est équivalente. La bonne réponse est C.

> **Conclusion.** La bonne réponse est la proposition C : « $2x = 4$ ».`,
    r`**Étape 1 — Regrouper les termes en $x$ dans un membre.**
On retranche $2x$ aux deux membres et on ajoute $7$ aux deux membres :
$$5x - 7 = 2x + 8 \iff 5x - 2x = 8 + 7 \iff 3x = 15.$$

**Étape 2 — Diviser par $3$.**
$$3x = 15 \iff x = \frac{15}{3} = 5.$$
Donc $S = \{5\}$.

**Étape 3 — Vérifier.**
Premier membre : $5 \times 5 - 7 = 25 - 7 = 18$. Second membre : $2 \times 5 + 8 = 10 + 8 = 18$. Les deux membres sont égaux : $x = 5$ est bien solution.

> **Conclusion.** La solution est $x = \boxed{5}$.`,
    r`**Étape 1 — Simplifier le premier membre.**
Pour tout réel $x$, $0x = 0$. L'équation $0x = 3$ équivaut donc à $0 = 3$.

**Étape 2 — Analyser l'égalité obtenue.**
L'égalité $0 = 3$ est fausse, quelle que soit la valeur essayée pour $x$. Aucun réel ne peut la rendre vraie.

**Étape 3 — Conclure.**
L'ensemble des solutions dans $\mathbb{R}$ est $S = \varnothing$ : l'équation n'admet aucune solution. La réponse est non. (Écrire « $x = 3$ » ou « $x = 0$ » serait une erreur classique.)

> **Conclusion.** La réponse est « non ».`,
    r`**Étape 1 — Justifier A.**
Pour tout réel $x$, $0x = 0$. L'équation $0x = 0$ équivaut donc à $0 = 0$ : A est vraie.

**Étape 2 — Justifier B.**
L'égalité $0 = 0$ est vraie pour toute valeur de $x$ : tout réel est solution, donc $S = \mathbb{R}$. B est vraie.

**Étape 3 — Réfuter C et D.**
C est l'erreur classique : $x = 0$ est une solution parmi d'autres, mais pas la seule (si $x = 5$, $0 \times 5 = 0$ est aussi vérifié). D contredit B. Les affirmations correctes sont donc A et B.

> **Conclusion.** Les bonnes réponses sont les propositions A : « Elle équivaut à $0 = 0$. » et B : « Tout réel est solution : $S = \mathbb{R}$. ».`,
    r`**Étape 1 — Diviser par le coefficient de $x$.**
L'équation $4x = -12$ est de la forme $ax = b$ avec $a = 4 \neq 0$. On divise les deux membres par $4$ :
$$4x = -12 \iff x = \frac{-12}{4} = -3.$$

**Étape 2 — Écrire l'ensemble des solutions.**
La solution est $-3$, donc $S = \{-3\}$.

**Étape 3 — Vérifier.**
En remplaçant $x$ par $-3$ : $4 \times (-3) = -12$. L'égalité est vraie, la solution est confirmée.

> **Conclusion.** La solution est $x = \boxed{-3}$.`,
    r`**Étape 1 — Résoudre dans $\mathbb{R}$ .**
Dans $\mathbb{R}$, l'équation $3x = 7$ équivaut à $x = \frac{7}{3}$ : l'unique solution réelle est $\frac{7}{3}$. La proposition A correspond à ce résultat dans $\mathbb{R}$, pas dans $\mathbb{Z}$.

**Étape 2 — Revenir à $\mathbb{Z}$ .**
Ici l'ensemble de référence est $\mathbb{Z}$. Or $\frac{7}{3} \approx 2{,}33$ n'est pas un entier relatif : il n'appartient pas à $\mathbb{Z}$. Aucun autre réel n'est solution, donc aucun entier relatif ne l'est.

**Étape 3 — Éliminer les autres propositions.**
B est la bonne réponse ($S = \varnothing$). C est faux : $x = 1$ donne $3 \neq 7$. D est faux : $x = 7$ donne $21 \neq 7$.

> **Conclusion.** La bonne réponse est la proposition B : « $S = \varnothing$ ».`,
    r`**Étape 1 — Développer le premier membre.**
$$3(2x - 1) = 5x + 4 \iff 6x - 3 = 5x + 4.$$

**Étape 2 — Regrouper les termes en $x$.**
On retranche $5x$ et on ajoute $3$ aux deux membres :
$$6x - 3 = 5x + 4 \iff 6x - 5x = 4 + 3 \iff x = 7.$$

**Étape 3 — Vérifier.**
Premier membre : $3(2 \times 7 - 1) = 3 \times 13 = 39$. Second membre : $5 \times 7 + 4 = 35 + 4 = 39$. L'égalité est vraie : $S = \{7\}$.

> **Conclusion.** La solution est $x = \boxed{7}$.`,
    r`**Étape 1 — Résoudre la première équation.**
$$2x + 3 = 7 \iff 2x = 4 \iff x = 2,$$
donc son ensemble de solutions dans $\mathbb{R}$ est $S_1 = \{2\}$.

**Étape 2 — Résoudre la seconde équation.**
$$2x = 4 \iff x = 2,$$
donc $S_2 = \{2\}$.

**Étape 3 — Comparer les ensembles de solutions.**
Les deux équations ont exactement le même ensemble de solutions $S = \{2\}$ dans $\mathbb{R}$ : elles sont équivalentes. On peut relier les deux étapes par le symbole $\iff$ : $2x + 3 = 7 \iff 2x = 4$. La réponse est oui.

> **Conclusion.** La réponse est « oui ».`,
    r`**Étape 1 — Résoudre l'équation de référence.**
$$2x + 3 = 7 \iff 2x = 4 \iff x = 2.$$
L'ensemble de solutions dans $\mathbb{R}$ est $S = \{2\}$.

**Étape 2 — Résoudre chaque équation proposée.**
A : $5x = 10 \iff x = 2$, donc $S_A = \{2\} = S$ : équivalente.
B : $2x = 4 \iff x = 2$, donc $S_B = \{2\} = S$ : équivalente.
C : $x^2 = 4 \iff x = 2$ ou $x = -2$, donc $S_C = \{-2\,;\,2\} \neq S$ : non équivalente.
D : $x - 2 = 0 \iff x = 2$, donc $S_D = \{2\} = S$ : équivalente.

**Étape 3 — Conclure.**
Les équations équivalentes sont A, B et D. On remarque que $x^2 = 4$ a une solution de plus : $x = -2$.

> **Conclusion.** Les bonnes réponses sont les propositions A : « $5x = 10$ », B : « $2x = 4$ » et D : « $x - 2 = 0$ ».`,
    r`**Étape 1 — Regrouper les termes en $x$ à gauche.**
$$7 - 3x = 1 + x \iff -3x - x = 1 - 7 \iff -4x = -6.$$

**Étape 2 — Diviser par $-4$.**
$$-4x = -6 \iff x = \frac{-6}{-4} = \frac{3}{2} = 1{,}5.$$
Donc $S = \{1{,}5\}$.

**Étape 3 — Vérifier.**
Premier membre : $7 - 3 \times 1{,}5 = 7 - 4{,}5 = 2{,}5$. Second membre : $1 + 1{,}5 = 2{,}5$. Les deux membres sont égaux : la solution est correcte.

> **Conclusion.** La solution est $x = \boxed{1{,}5}$.`,
    r`**Étape 1 — Regrouper les termes en $x$.**
$$2x + 3 = 2x + 5 \iff 2x - 2x = 5 - 3 \iff 0x = 2.$$

**Étape 2 — Analyser l'équation obtenue.**
$0x = 2$ équivaut à $0 = 2$, ce qui est faux pour tout réel $x$. Aucune valeur de $x$ ne rend l'égalité vraie.

**Étape 3 — Conclure.**
L'ensemble des solutions dans $\mathbb{R}$ est $S = \varnothing$. Les propositions A, B et C donnent des valeurs ou des ensembles qui ne conviennent pas puisque $2x$ s'élimine. La bonne réponse est D.

> **Conclusion.** La bonne réponse est la proposition D : « $S = \varnothing$ ».`,
    r`**Étape 1 — Développer les deux membres.**
$$3(x + 2) = 2(x - 1) + 9 \iff 3x + 6 = 2x - 2 + 9 \iff 3x + 6 = 2x + 7.$$

**Étape 2 — Regrouper les termes en $x$.**
$$3x + 6 = 2x + 7 \iff 3x - 2x = 7 - 6 \iff x = 1.$$
Donc $S = \{1\}$.

**Étape 3 — Vérifier.**
Premier membre : $3(1 + 2) = 3 \times 3 = 9$. Second membre : $2(1 - 1) + 9 = 0 + 9 = 9$. L'égalité est vraie : la solution est $x = 1$.

> **Conclusion.** La solution est $x = \boxed{1}$.`,
    r`**Étape 1 — Simplifier l'équation.**
$$2x + 3 = 2x + 5 \iff 2x - 2x = 5 - 3 \iff 0x = 2.$$

**Étape 2 — Interpréter.**
L'équation obtenue équivaut à $0 = 2$, une égalité fausse. Aucun réel $x$ ne peut donc vérifier l'équation de départ.

**Étape 3 — Conclure.**
L'ensemble des solutions dans $\mathbb{R}$ est $S = \varnothing$ : l'équation n'admet aucune solution. La réponse est non.

> **Conclusion.** La réponse est « non ».`,
    r`**Étape 1 — Justifier A, B et C.**
$$4x - 1 = 4x + 2 \iff 4x - 4x = 2 + 1 \iff 0x = 3 \iff 0 = 3.$$
L'équation équivaut bien à $-1 = 2$ (en retranchant $4x$ aux deux membres) : A est vraie. L'égalité $-1 = 2$ est fausse pour tout réel $x$, donc l'équation n'admet aucune solution dans $\mathbb{R}$ : B est vraie. Son ensemble de solutions est donc $S = \varnothing$ : C est vraie.

**Étape 2 — Réfuter D.**
En remplaçant $x$ par $0$ : premier membre $4 \times 0 - 1 = -1$, second membre $4 \times 0 + 2 = 2$, et $-1 \neq 2$. Donc $x = 0$ n'est pas solution. D est fausse.

**Étape 3 — Conclure.**
Les affirmations correctes sont A, B et C.

> **Conclusion.** Les bonnes réponses sont les propositions A : « Elle équivaut à $-1 = 2$. », B : « Elle n'admet aucune solution dans $\mathbb{R}$. » et C : « Son ensemble de solutions est $S = \varnothing$. ».`,
    r`**Étape 1 — Mettre au même dénominateur.**
Les dénominateurs sont $2$ et $3$ ; leur plus petit multiple commun est $6$. On multiplie les deux membres par $6 \neq 0$ :
$$6\left(\frac{x}{2} + 1\right) = 6\left(\frac{x}{3} + 2\right) \iff 3x + 6 = 2x + 12.$$

**Étape 2 — Résoudre l'équation obtenue.**
$$3x + 6 = 2x + 12 \iff 3x - 2x = 12 - 6 \iff x = 6.$$
Donc $S = \{6\}$.

**Étape 3 — Vérifier.**
Premier membre : $\frac{6}{2} + 1 = 3 + 1 = 4$. Second membre : $\frac{6}{3} + 2 = 2 + 2 = 4$. Les deux membres valent $4$ : la solution $x = 6$ convient.

> **Conclusion.** La solution est $x = \boxed{6}$.`,
  ],
  "2nde-equations-p1-s1": [
    r`**Étape 1 — Rappeler les deux règles de transformation.**
Ajouter ou retrancher un même réel aux deux membres conserve l'équivalence : $a = b \iff a + c = b + c$. Multiplier ou diviser les deux membres par un même réel **non nul** conserve l'équivalence : $a = b \iff ac = bc$ pour $c \neq 0$.

**Étape 2 — Éliminer les propositions fautives.**
A multiplie par $0$ : l'égalité $0 = 0$ obtenue est vraie pour tout $x$ et ne renseigne plus sur l'équation de départ. C multiplie par une expression qui peut s'annuler, sans discuter les cas où elle vaut $0$ : l'équivalence peut être perdue. D divise par une expression contenant l'inconnue, sans discuter le cas où elle s'annule : c'est interdit.

**Étape 3 — Conclure.**
Ajouter un même réel aux deux membres est la seule opération qui conserve toujours l'équivalence. La bonne réponse est B.

> **Conclusion.** La bonne réponse est la proposition B : « Ajouter un même réel aux deux membres. ».`,
    r`**Étape 1 — Retrancher $5$ aux deux membres.**
On applique la règle $a = b \iff a + c = b + c$ avec $c = -5$ :
$$x + 5 = -2 \iff x + 5 - 5 = -2 - 5 \iff x = -7.$$

**Étape 2 — Écrire l'ensemble des solutions.**
La solution est $-7$, donc $S = \{-7\}$.

**Étape 3 — Vérifier.**
En remplaçant $x$ par $-7$ : $-7 + 5 = -2$. L'égalité est vraie : la solution est confirmée.

> **Conclusion.** La solution est $x = \boxed{-7}$.`,
    r`**Étape 1 — Résoudre la première équation.**
$$3x = 12 \iff x = \frac{12}{3} = 4,$$
en divisant les deux membres par $3 \neq 0$. Donc $S_1 = \{4\}$.

**Étape 2 — Résoudre la seconde équation.**
$$3x + 5 = 17 \iff 3x = 17 - 5 \iff 3x = 12 \iff x = 4,$$
donc $S_2 = \{4\}$.

**Étape 3 — Comparer et interpréter.**
Les deux équations ont exactement le même ensemble de solutions $S = \{4\}$ dans $\mathbb{R}$ : elles sont équivalentes. On passe d'ailleurs de la première à la seconde en ajoutant $5$ aux deux membres. La réponse est oui.

> **Conclusion.** La réponse est « oui ».`,
    r`**Étape 1 — Justifier A et D.**
La règle $a = b \iff a + c = b + c$ est valable pour tout réel $c$ : ajouter un même réel aux deux membres conserve l'équivalence (A est vraie), et retrancher un même réel revient à ajouter son opposé (D est vraie).

**Étape 2 — Justifier B et réfuter C.**
La règle $a = b \iff ac = bc$ exige $c \neq 0$ : multiplier les deux membres par un même réel non nul conserve l'équivalence, donc B est vraie. En revanche, la division par $0$ n'a pas de sens (on ne divise jamais par $0$) : C est fausse.

**Étape 3 — Conclure.**
Les affirmations correctes sont A, B et D.

> **Conclusion.** Les bonnes réponses sont les propositions A : « Ajouter un même réel aux deux membres conserve l'équivalence. », B : « Multiplier les deux membres par un même réel non nul conserve l'équivalence. » et D : « Retrancher un même réel aux deux membres conserve l'équivalence. ».`,
    r`**Étape 1 — Résoudre l'équation de référence.**
$$2x = 6 \iff x = \frac{6}{2} = 3,$$
en divisant les deux membres par $2 \neq 0$. L'ensemble des solutions est $S = \{3\}$.

**Étape 2 — Tester chaque proposition.**
A : $x = 12$ donne $2 \times 12 = 24 \neq 6$ : non. B : $x = 4$ donne $2 \times 4 = 8 \neq 6$ : non. C : $x = 3$ donne $2 \times 3 = 6$ : oui. D : $x = 9$ donne $2 \times 9 = 18 \neq 6$ : non.

**Étape 3 — Conclure.**
L'équation $x = 3$ a le même ensemble de solutions $\{3\}$ que $2x = 6$ : elle lui est équivalente. La bonne réponse est C.

> **Conclusion.** La bonne réponse est la proposition C : « $x = 3$ ».`,
    r`**Étape 1 — Ajouter $1$ aux deux membres.**
Ajouter un même réel aux deux membres conserve l'équivalence. En ajoutant $1$ :
$$4x - 1 = 11 \iff 4x - 1 + 1 = 11 + 1 \iff 4x = 12.$$

**Étape 2 — Diviser par $4$.**
Comme $4 \neq 0$, diviser les deux membres par $4$ conserve l'équivalence :
$$4x = 12 \iff x = \frac{12}{4} = 3.$$
L'ensemble des solutions est donc $S = \{3\}$. On peut vérifier qu'aucune autre valeur ne convient : si $x \neq 3$, alors $4x \neq 12$ et l'égalité $4x - 1 = 11$ est fausse.

**Étape 3 — Vérifier.**
En remplaçant $x$ par $3$ : $4 \times 3 - 1 = 12 - 1 = 11$. L'égalité est vraie : la solution $x = 3$ convient.

> **Conclusion.** La solution est $x = \boxed{3}$.`,
    r`**Étape 1 — Résoudre la première équation.**
L'équation $x = 2$ a pour ensemble de solutions $S_1 = \{2\}$.

**Étape 2 — Résoudre la seconde équation.**
$$3x = 6 \iff x = \frac{6}{3} = 2,$$
donc $S_2 = \{2\}$.

**Étape 3 — Comparer.**
Les deux équations ont exactement le même ensemble de solutions $S = \{2\}$ dans $\mathbb{R}$ : elles sont équivalentes. On passe de $x = 2$ à $3x = 6$ en multipliant les deux membres par $3 \neq 0$, ce qui conserve l'équivalence. La réponse est oui.

> **Conclusion.** La réponse est « oui ».`,
    r`**Étape 1 — Identifier l'opération effectuée.**
De $x = 3$ on passe à $2x = 6$ : chaque membre a été multiplié par $2$. Cela correspond à la règle $a = b \iff ac = bc$ avec $c = 2$.

**Étape 2 — Vérifier que la règle s'applique.**
Ici $c = 2 \neq 0$ : la multiplication par $2$ conserve l'équivalence. On a bien $x = 3 \iff 2x = 6$, les deux équations ayant pour solution $3$.

**Étape 3 — Éliminer les autres propositions.**
A donnerait $x + 2 = 5$, qui n'est pas $2x = 6$. B donnerait $\frac{x}{2} = \frac{3}{2}$. C donnerait $0 = 0$, vraie pour tout $x$, donc pas équivalente à $x = 3$. La bonne réponse est D.

> **Conclusion.** La bonne réponse est la proposition D : « Multiplier les deux membres par $2$. ».`,
    r`**Étape 1 — Justifier A et B.**
Ajouter $5$ aux deux membres de $x = 2$ donne $x + 5 = 7$ : c'est la règle $a = b \iff a + c = b + c$ avec $c = 5$, l'équivalence est conservée. A est vraie. Multiplier les deux membres par $3 \neq 0$ donne $3x = 6$ : l'équivalence est conservée. B est vraie.

**Étape 2 — Réfuter C et justifier D.**
Multiplier les deux membres par $0$ donne $0 = 0$, vraie pour tout réel $x$ : l'ensemble des solutions devient $\mathbb{R}$ au lieu de $\{2\}$, l'équivalence n'est pas conservée. C est fausse. Diviser les deux membres par $2 \neq 0$ donne $\frac{x}{2} = 1$, équivalente à $x = 2$. D est vraie.

**Étape 3 — Conclure.**
Les transformations correctes sont A, B et D.

> **Conclusion.** Les bonnes réponses sont les propositions A : « Ajouter $5$ aux deux membres : $x + 5 = 7$. », B : « Multiplier les deux membres par $3$ : $3x = 6$. » et D : « Diviser les deux membres par $2$ : $\dfrac{x}{2} = 1$. ».`,
    r`**Étape 1 — Multiplier les deux membres par $3$.**
Comme $3 \neq 0$, la règle $a = b \iff ac = bc$ s'applique avec $c = 3$ :
$$\frac{x}{3} = -2 \iff 3 \times \frac{x}{3} = 3 \times (-2) \iff x = -6.$$

**Étape 2 — Écrire l'ensemble des solutions.**
La solution est $-6$, donc $S = \{-6\}$.

**Étape 3 — Vérifier.**
En remplaçant $x$ par $-6$ : $\frac{-6}{3} = -2$. L'égalité est vraie : la solution est confirmée.

> **Conclusion.** La solution est $x = \boxed{-6}$.`,
    r`**Étape 1 — Multiplier les deux membres par $2$.**
Comme $2 \neq 0$,
$$\frac{x - 1}{2} = 3 \iff x - 1 = 2 \times 3 \iff x - 1 = 6.$$

**Étape 2 — Ajouter $1$ aux deux membres.**
$$x - 1 = 6 \iff x = 6 + 1 \iff x = 7.$$
Donc $S = \{7\}$.

**Étape 3 — Vérifier.**
En remplaçant $x$ par $7$ : $\frac{7 - 1}{2} = \frac{6}{2} = 3$. L'égalité est vraie : la solution $x = 7$ convient.

> **Conclusion.** La solution est $x = \boxed{7}$.`,
    r`**Étape 1 — Résoudre la première équation.**
L'équation $x = 2$ a pour ensemble de solutions $S_1 = \{2\}$.

**Étape 2 — Résoudre la seconde équation.**
$$x^2 = 4 \iff x^2 - 4 = 0 \iff (x - 2)(x + 2) = 0 \iff x = 2 \text{ ou } x = -2.$$
Donc $S_2 = \{-2\,;\,2\}$.

**Étape 3 — Comparer.**
$S_1 = \{2\}$ et $S_2 = \{-2\,;\,2\}$ sont différents : $-2$ est solution de $x^2 = 4$ mais pas de $x = 2$. Les équations ne sont pas équivalentes. L'élévation au carré n'est pas une des règles de transformation du cours (elle peut ajouter des solutions). La réponse est non.

> **Conclusion.** La réponse est « non ».`,
    r`**Étape 1 — Regrouper tous les termes dans un même membre.**
$$x^2 = 2x \iff x^2 - 2x = 0,$$
en retranchant $2x$ aux deux membres, ce qui conserve l'équivalence.

**Étape 2 — Factoriser par $x$.**
$$x^2 - 2x = x(x - 2), \quad \text{donc} \quad x^2 = 2x \iff x(x - 2) = 0.$$
Un produit de facteurs est nul si et seulement si l'un des facteurs est nul :
$$x(x - 2) = 0 \iff x = 0 \text{ ou } x = 2.$$
L'ensemble des solutions est $S = \{0\,;\,2\}$. La proposition B est la bonne.

**Étape 3 — Éliminer les autres propositions.**
A divise par $x$ sans discuter le cas $x = 0$ : la valeur $x = 0$, qui est solution ($0^2 = 0 = 2 \times 0$), est perdue. C multiplie par $x - 1$ : en $x = 1$, on obtient $0 = 0$ dans l'équation transformée alors que $1^2 \neq 2 \times 1$, donc $x = 1$ est une solution ajoutée. D oublie la solution $x = 0$.

> **Conclusion.** La bonne réponse est la proposition B : « Factoriser : $x^2 - 2x = 0 \iff x(x - 2) = 0$. ».`,
    r`**Étape 1 — Justifier A et B.**
Multiplier les deux membres par $0$ transforme toute équation en $0 = 0$, vraie pour tout réel : on ne peut plus rien conclure sur l'équation de départ, l'équivalence n'est pas conservée. A est donc une transformation à retenir. De même, diviser les deux membres par une expression contenant l'inconnue qui peut s'annuler fait perdre les solutions pour lesquelles cette expression vaut $0$ (c'est la division par $0$, interdite) : B ne conserve pas l'équivalence.

**Étape 2 — Écarter C et D.**
Ajouter $3$ aux deux membres conserve l'équivalence ($a = b \iff a + 3 = b + 3$) : C ne convient pas. Multiplier les deux membres par $5 \neq 0$ conserve l'équivalence ($a = b \iff 5a = 5b$) : D ne convient pas.

**Étape 3 — Conclure.**
Les transformations qui ne conservent pas l'équivalence sont A et B.

> **Conclusion.** Les bonnes réponses sont les propositions A : « Multiplier les deux membres par $0$. » et B : « Diviser les deux membres par une expression qui peut s'annuler, sans discuter. ».`,
    r`**Étape 1 — Multiplier les deux membres par $6$.**
Les dénominateurs sont $3$ et $2$, de plus petit multiple commun $6$. Comme $6 \neq 0$, on multiplie les deux membres par $6$ :
$$6 \times \frac{2x + 1}{3} = 6 \times \frac{x - 1}{2} \iff 2(2x + 1) = 3(x - 1).$$

**Étape 2 — Développer puis regrouper.**
$$2(2x + 1) = 3(x - 1) \iff 4x + 2 = 3x - 3 \iff 4x - 3x = -3 - 2 \iff x = -5.$$
Donc $S = \{-5\}$.

**Étape 3 — Vérifier.**
Premier membre : $\frac{2 \times (-5) + 1}{3} = \frac{-9}{3} = -3$. Second membre : $\frac{-5 - 1}{2} = \frac{-6}{2} = -3$. Les deux membres sont égaux : la solution $x = -5$ convient.

> **Conclusion.** La solution est $x = \boxed{-5}$.`,
    r`**Étape 1 — Tenir compte de l'ensemble de définition.**
L'équation est résolue dans $\mathbb{R} \setminus \{3\}$ : on sait que $x \neq 3$, donc $x - 3 \neq 0$.

**Étape 2 — Multiplier par $x - 3$.**
Comme $x - 3 \neq 0$, multiplier les deux membres par $x - 3$ conserve l'équivalence :
$$\frac{x - 2}{x - 3} = 1 \iff x - 2 = x - 3 \iff x - x = -3 + 2 \iff 0 = -1.$$

**Étape 3 — Conclure.**
L'équation obtenue $0 = -1$ est fausse pour tout réel $x$ : aucun réel de $\mathbb{R} \setminus \{3\}$ n'est solution. Donc $S = \varnothing$. La proposition A est exclue car $3$ n'appartient pas à l'ensemble de résolution (le dénominateur y serait nul), et $x = 2$ ne vérifie pas l'équation ($0 \neq 1$). La bonne réponse est C.

> **Conclusion.** La bonne réponse est la proposition C : « $S = \varnothing$ ».`,
    r`**Étape 1 — Développer le premier membre.**
$$(x + 1)(x - 3) = x^2 - 3x + x - 3 = x^2 - 2x - 3.$$
L'équation devient donc $x^2 - 2x - 3 = x^2$.

**Étape 2 — Simplifier et résoudre.**
En retranchant $x^2$ aux deux membres :
$$-2x - 3 = 0 \iff -2x = 3 \iff x = -\frac{3}{2} = -1{,}5.$$
Donc $S = \{-1{,}5\}$.

**Étape 3 — Vérifier.**
Pour $x = -1{,}5$ : $x + 1 = -0{,}5$, $x - 3 = -4{,}5$, leur produit vaut $2{,}25 = (-1{,}5)^2$. L'égalité est vraie : la solution est correcte.

> **Conclusion.** La solution est $x = \boxed{-1{,}5}$.`,
    r`**Étape 1 — Résoudre la première équation.**
Un produit de facteurs est nul si et seulement si l'un des facteurs au moins est nul :
$$(x - 1)(x - 2) = 0 \iff x - 1 = 0 \text{ ou } x - 2 = 0 \iff x = 1 \text{ ou } x = 2.$$
Donc $S_1 = \{1\,;\,2\}$.

**Étape 2 — Résoudre la seconde équation.**
$$x - 1 = 0 \iff x = 1,$$
donc $S_2 = \{1\}$.

**Étape 3 — Comparer.**
Les ensembles de solutions sont différents : $x = 2$ vérifie la première équation ($1 \times 0 = 0$) mais pas la seconde ($2 - 1 = 1 \neq 0$). Les équations ne sont pas équivalentes : un produit nul ne permet pas de conclure qu'un facteur choisi est nul. La réponse est non.

> **Conclusion.** La réponse est « non ».`,
    r`**Étape 1 — Justifier A et B.**
Résoudre $x^2 = 2x$ en regroupant : $x^2 - 2x = 0 \iff x(x - 2) = 0$ : B est vraie. Si on divise par $x$, il faut supposer $x \neq 0$ pour pouvoir diviser ; on obtient alors seulement $x = 2$, ce qui écarte la solution $x = 0$ (car $0^2 = 0 = 2 \times 0$). Diviser par $x$ ne donne donc qu'une partie des solutions : A est vraie.

**Étape 2 — Justifier C et réfuter D.**
Un produit de facteurs est nul si et seulement si l'un des facteurs est nul : $x(x - 2) = 0 \iff x = 0$ ou $x = 2$. L'ensemble des solutions est donc $S = \{0\,;\,2\}$ : C est vraie. Comme $x = 2$ est aussi solution ($2^2 = 4 = 2 \times 2$), $x = 0$ n'est pas l'unique solution : D est fausse.

**Étape 3 — Conclure.**
Les affirmations correctes sont A, B et C.

> **Conclusion.** Les bonnes réponses sont les propositions A : « Diviser par $x$ (en supposant $x \neq 0$) ne donne qu'une partie des solutions. », B : « $x^2 = 2x \iff x(x-2) = 0$. » et C : « L'ensemble des solutions est $S = \{0\,;\,2\}$. ».`,
    r`**Étape 1 — Tenir compte de l'ensemble de résolution.**
L'équation est résolue dans $\mathbb{R} \setminus \{-2\}$ : on sait que $x \neq -2$, donc $x + 2 \neq 0$.

**Étape 2 — Multiplier par $x + 2$.**
Comme $x + 2 \neq 0$, multiplier les deux membres par $x + 2$ conserve l'équivalence :
$$\frac{2x - 1}{x + 2} = 3 \iff 2x - 1 = 3(x + 2) \iff 2x - 1 = 3x + 6.$$

**Étape 3 — Résoudre et vérifier.**
$$2x - 1 = 3x + 6 \iff 2x - 3x = 6 + 1 \iff -x = 7 \iff x = -7.$$
On a $-7 \neq -2$, donc $x = -7$ est bien dans l'ensemble de résolution. Vérification : $\frac{2 \times (-7) - 1}{-7 + 2} = \frac{-15}{-5} = 3$. La solution convient.

> **Conclusion.** La solution est $x = \boxed{-7}$.`,
  ],
  "2nde-equations-p1-s2": [
    r`**Étape 1 — Énoncer le théorème.**
Soient $a$ et $b$ deux réels. Pour l'équation $ax + b = 0$ : si $a \neq 0$, elle admet une unique solution $x = -\frac{b}{a}$ ; si $a = 0$ et $b = 0$, $S = \mathbb{R}$ ; si $a = 0$ et $b \neq 0$, $S = \varnothing$.

**Étape 2 — Justifier la formule.**
En ajoutant $-b$ aux deux membres, $ax + b = 0 \iff ax = -b$. Comme $a \neq 0$, on multiplie par $\frac{1}{a}$ et on obtient $x = -\frac{b}{a}$.

**Étape 3 — Éliminer les autres propositions.**
A et B sont les cas $a = 0$ ($b \neq 0$ ou $b = 0$), exclus ici puisque $a \neq 0$. D oublie le signe moins : $\frac{b}{a}$ ne convient pas en général (par exemple pour $2x - 4 = 0$, la solution est $2 = -\frac{-4}{2}$, pas $\frac{-4}{2}$). La bonne réponse est C.

> **Conclusion.** La bonne réponse est la proposition C : « admet une unique solution $x = -\dfrac{b}{a}$. ».`,
    r`**Étape 1 — Identifier $a$ et $b$.**
L'équation $3x + 6 = 0$ est de la forme $ax + b = 0$ avec $a = 3$ et $b = 6$.

**Étape 2 — Appliquer le théorème.**
Comme $a = 3 \neq 0$, l'équation admet une unique solution :
$$x = -\frac{b}{a} = -\frac{6}{3} = -2.$$
Donc $S = \{-2\}$.

**Étape 3 — Vérifier.**
En remplaçant $x$ par $-2$ : $3 \times (-2) + 6 = -6 + 6 = 0$. L'égalité est vraie : la solution est confirmée.

> **Conclusion.** La solution est $x = \boxed{-2}$.`,
    r`**Étape 1 — Identifier $a$ et $b$.**
L'équation $0x + 5 = 0$ est de la forme $ax + b = 0$ avec $a = 0$ et $b = 5$.

**Étape 2 — Appliquer le théorème.**
On est dans le cas $a = 0$ et $b \neq 0$ : l'équation devient $0 \times x + 5 = 0$, c'est-à-dire $5 = 0$, une égalité fausse pour tout réel $x$. Aucun réel n'est solution : $S = \varnothing$.

**Étape 3 — Conclure.**
L'équation n'admet aucune solution dans $\mathbb{R}$ : la réponse est non. (Écrire $x = -5$ reviendrait à diviser par $a = 0$, ce qui est interdit.)

> **Conclusion.** La réponse est « non ».`,
    r`**Étape 1 — Justifier A.**
Si $a \neq 0$, on ajoute $-b$ puis on multiplie par $\frac{1}{a}$ : $ax + b = 0 \iff ax = -b \iff x = -\frac{b}{a}$. Cette valeur est unique : A est vraie.

**Étape 2 — Justifier B et C.**
Si $a = 0$ et $b = 0$, l'équation devient $0x + 0 = 0$, soit $0 = 0$, vraie pour tout réel $x$ : $S = \mathbb{R}$. B est vraie. Si $a = 0$ et $b \neq 0$, l'équation devient $0x + b = 0$, soit $b = 0$, ce qui est faux puisque $b \neq 0$ : aucune solution, $S = \varnothing$. C est vraie.

**Étape 3 — Réfuter D.**
D contredit C : quand $a = 0$ et $b \neq 0$, l'égalité $b = 0$ est fausse pour tout $x$, donc $S = \varnothing$ et non $\mathbb{R}$. D est fausse.

> **Conclusion.** Les bonnes réponses sont les propositions A : « Si $a \neq 0$, l'équation admet une unique solution $x = -\dfrac{b}{a}$. », B : « Si $a = 0$ et $b = 0$, tout réel est solution : $S = \mathbb{R}$. » et C : « Si $a = 0$ et $b \neq 0$, l'équation n'a aucune solution : $S = \varnothing$. ».`,
    r`**Étape 1 — Identifier $a$ et $b$.**
L'équation $2x - 8 = 0$ est de la forme $ax + b = 0$ avec $a = 2$ et $b = -8$.

**Étape 2 — Appliquer le théorème.**
Comme $a = 2 \neq 0$, l'équation admet une unique solution :
$$x = -\frac{b}{a} = -\frac{-8}{2} = \frac{8}{2} = 4.$$
Donc $S = \{4\}$.

**Étape 3 — Vérifier.**
En remplaçant $x$ par $4$ : $2 \times 4 - 8 = 8 - 8 = 0$. L'égalité est vraie : la solution $x = 4$ convient.

> **Conclusion.** La solution est $x = \boxed{4}$.`,
    r`**Étape 1 — Comparer avec la forme $ax + b = 0$.**
L'équation $-5x + 3 = 0$ est déjà écrite sous la forme $ax + b = 0$, avec le coefficient de $x$ égal à $a$ et le terme constant égal à $b$.

**Étape 2 — Lire $a$ et $b$.**
Le coefficient de $x$ est $-5$ (le signe moins fait partie de $a$), donc $a = -5$. Le terme constant est $+3$, donc $b = 3$.

**Étape 3 — Éliminer les autres propositions.**
B prend $a = 5$, en oubliant le signe moins. C prend $b = -3$, en se trompant de signe. D échange $a$ et $b$. La bonne réponse est A. On peut contrôler avec la solution : $x = -\frac{b}{a} = -\frac{3}{-5} = \frac{3}{5}$, et $-5 \times \frac{3}{5} + 3 = -3 + 3 = 0$.

> **Conclusion.** La bonne réponse est la proposition A : « $a = -5$ et $b = 3$ ».`,
    r`**Étape 1 — Identifier $a$ et $b$.**
L'équation $-2x + 7 = 0$ est de la forme $ax + b = 0$ avec $a = -2$ et $b = 7$.

**Étape 2 — Appliquer le théorème.**
Comme $a = -2 \neq 0$, l'équation admet une unique solution :
$$x = -\frac{b}{a} = -\frac{7}{-2} = \frac{7}{2} = 3{,}5.$$
Donc $S = \{3{,}5\}$.

**Étape 3 — Vérifier.**
En remplaçant $x$ par $3{,}5$ : $-2 \times 3{,}5 + 7 = -7 + 7 = 0$. L'égalité est vraie : la solution est confirmée.

> **Conclusion.** La solution est $x = \boxed{3{,}5}$.`,
    r`**Étape 1 — Identifier $a$ et $b$.**
L'équation $0x - 4 = 0$ est de la forme $ax + b = 0$ avec $a = 0$ et $b = -4$.

**Étape 2 — Appliquer le théorème.**
On est dans le cas $a = 0$ et $b \neq 0$ : l'équation devient $0 \times x - 4 = 0$, c'est-à-dire $-4 = 0$, une égalité fausse pour tout réel $x$. Donc $S = \varnothing$.

**Étape 3 — Conclure.**
L'ensemble des solutions est vide, et non $\mathbb{R}$ : la réponse est non. (L'ensemble $\mathbb{R}$ aurait été la réponse pour $0x + 0 = 0$.)

> **Conclusion.** La réponse est « non ».`,
    r`**Étape 1 — Justifier A et B.**
Pour tout réel $x$, $0x + 7 = 7$ : l'équation $0x + 7 = 0$ équivaut donc à $7 = 0$, ce qui est faux quel que soit $x$. A est vraie. Aucun réel n'étant solution, l'ensemble des solutions est $S = \varnothing$ : B est vraie.

**Étape 2 — Justifier D.**
D dit la même chose que B avec d'autres mots : aucun réel n'est solution de l'équation. D est vraie.

**Étape 3 — Réfuter C.**
C est l'erreur classique du cas dégénéré : $x = -7$ donnerait $0 \times (-7) + 7 = 7 \neq 0$. Écrire $x = -7$ reviendrait à diviser par $a = 0$, ce qui est interdit. C est fausse.

> **Conclusion.** Les bonnes réponses sont les propositions A : « Elle équivaut à $7 = 0$. », B : « Son ensemble de solutions est $S = \varnothing$. » et D : « Aucun réel n'est solution de cette équation. ».`,
    r`**Étape 1 — Identifier $a$ et $b$.**
L'équation $\frac{2}{3}x - 4 = 0$ est de la forme $ax + b = 0$ avec $a = \frac{2}{3}$ et $b = -4$.

**Étape 2 — Appliquer le théorème.**
Comme $a = \frac{2}{3} \neq 0$, l'équation admet une unique solution :
$$x = -\frac{b}{a} = -\frac{-4}{\frac{2}{3}} = 4 \times \frac{3}{2} = \frac{12}{2} = 6.$$
Donc $S = \{6\}$.

**Étape 3 — Vérifier.**
En remplaçant $x$ par $6$ : $\frac{2}{3} \times 6 - 4 = 4 - 4 = 0$. L'égalité est vraie : la solution est confirmée.

> **Conclusion.** La solution est $x = \boxed{6}$.`,
    r`**Étape 1 — Développer le premier membre.**
$$5(x - 2) = 3x + 4 \iff 5x - 10 = 3x + 4.$$

**Étape 2 — Regrouper les termes en $x$ dans un membre.**
En retranchant $3x$ et en ajoutant $10$ aux deux membres :
$$5x - 3x = 4 + 10 \iff 2x = 14.$$
L'équation est maintenant de la forme $ax + b = 0$ avec $a = 2 \neq 0$ et $b = -14$.

**Étape 3 — Appliquer le théorème et vérifier.**
$$x = -\frac{-14}{2} = 7.$$
Vérification : $5(7 - 2) = 5 \times 5 = 25$ et $3 \times 7 + 4 = 21 + 4 = 25$. Les deux membres sont égaux : $S = \{7\}$.

> **Conclusion.** La solution est $x = \boxed{7}$.`,
    r`**Étape 1 — Identifier $a$ et $b$.**
L'équation $ax + b = 0$ avec $a = 0$ et $b = 0$ s'écrit $0x + 0 = 0$, c'est-à-dire $0 = 0$.

**Étape 2 — Appliquer le théorème.**
Le théorème prévoit trois cas. Ici on est dans le deuxième : $a = 0$ et $b = 0$. L'égalité $0 = 0$ est vraie pour toute valeur de $x$ : tout réel est solution, donc $S = \mathbb{R}$.

**Étape 3 — Éliminer les autres propositions.**
A ($S = \varnothing$) correspond au cas $b \neq 0$, pas ici. B ($S = \{0\}$) est l'erreur classique : $x = 0$ est solution, mais aussi $x = 1$, $x = -3$, etc. C donne une valeur fantaisiste sans rapport avec l'équation. La bonne réponse est D.

> **Conclusion.** La bonne réponse est la proposition D : « $S = \mathbb{R}$ ».`,
    r`**Étape 1 — Simplifier l'équation.**
L'équation $0x = 0$ est de la forme $ax + b = 0$ avec $a = 0$ et $b = 0$ (elle équivaut à $0 = 0$).

**Étape 2 — Appliquer le théorème.**
Dans le cas $a = 0$ et $b = 0$, l'égalité $0 = 0$ est vraie pour tout réel $x$ : l'ensemble des solutions est $S = \mathbb{R}$.

**Étape 3 — Répondre à la question posée.**
La question demande si $x = 0$ est l'unique solution. C'est faux : $x = 0$ est bien une solution ($0 \times 0 = 0$), mais ce n'est pas la seule, puisque par exemple $x = 5$ vérifie aussi $0 \times 5 = 0$. La réponse est non.

> **Conclusion.** La réponse est « non ».`,
    r`**Étape 1 — Justifier A et D.**
A : l'équation $3x + 5 = 0$ est de la forme $ax + b = 0$ avec $a = 3 \neq 0$ : elle admet une unique solution $x = -\frac{5}{3}$. A convient. D : l'équation $-7x = 0$ est de la forme $ax + b = 0$ avec $a = -7 \neq 0$ et $b = 0$ : elle admet une unique solution $x = -\frac{0}{-7} = 0$. D convient.

**Étape 2 — Écarter B et C.**
B : $0x - 2 = 0$ a $a = 0$ et $b = -2 \neq 0$ : l'équation équivaut à $-2 = 0$, donc $S = \varnothing$ ; elle n'admet aucune solution. C : $0x + 0 = 0$ a $a = 0$ et $b = 0$ : $S = \mathbb{R}$ ; elle admet une infinité de solutions.

**Étape 3 — Conclure.**
Seules les équations $3x + 5 = 0$ et $-7x = 0$ ont exactement une solution.

> **Conclusion.** Les bonnes réponses sont les propositions A : « $3x + 5 = 0$ » et D : « $-7x = 0$ ».`,
    r`**Étape 1 — Multiplier les deux membres par $4$.**
Les dénominateurs sont $2$ et $4$. Comme $4 \neq 0$, on multiplie les deux membres par $4$ :
$$4 \times \frac{3x - 1}{2} = 4 \times \frac{x + 5}{4} \iff 2(3x - 1) = x + 5.$$

**Étape 2 — Développer et regrouper.**
$$2(3x - 1) = x + 5 \iff 6x - 2 = x + 5 \iff 6x - x = 5 + 2 \iff 5x = 7.$$

**Étape 3 — Appliquer le théorème et vérifier.**
L'équation $5x - 7 = 0$ a pour unique solution $x = \frac{7}{5} = 1{,}4$. Vérification : $\frac{3 \times 1{,}4 - 1}{2} = \frac{4{,}2 - 1}{2} = 1{,}6$ et $\frac{1{,}4 + 5}{4} = \frac{6{,}4}{4} = 1{,}6$. Les deux membres sont égaux.

> **Conclusion.** La solution est $x = \boxed{1{,}4}$.`,
    r`**Étape 1 — Distinguer vérification et résolution.**
Résoudre, c'est trouver **toutes** les solutions en transformant l'équation par équivalences successives. Vérifier, c'est remplacer $x$ par la valeur trouvée pour contrôler que l'égalité est vraie.

**Étape 2 — Analyser chaque proposition.**
A est fausse : la vérification ne dit rien sur l'existence éventuelle d'autres solutions. C est fausse : la vérification ne remplace pas les étapes de résolution. D est fausse : la vérification est une sécurité utile contre les erreurs de calcul. B est exacte : la vérification confirme que la valeur est solution, mais l'unicité vient du théorème (ou des équivalences utilisées), pas de la vérification.

**Étape 3 — Conclure.**
La bonne réponse est B.

> **Conclusion.** La bonne réponse est la proposition B : « Elle confirme que la valeur trouvée est solution, mais ne prouve pas l'unicité. ».`,
    r`**Étape 1 — Mettre au même dénominateur.**
Les dénominateurs sont $5$ et $2$, de plus petit multiple commun $10$. On multiplie les deux membres par $10 \neq 0$ :
$$10 \times \frac{2x - 3}{5} = 10\left(\frac{x + 1}{2} - 1\right) \iff 2(2x - 3) = 5(x + 1) - 10.$$

**Étape 2 — Développer et regrouper.**
$$2(2x - 3) = 5(x + 1) - 10 \iff 4x - 6 = 5x + 5 - 10 \iff 4x - 6 = 5x - 5.$$
En retranchant $5x$ et en ajoutant $6$ :
$$4x - 5x = -5 + 6 \iff -x = 1 \iff x = -1.$$

**Étape 3 — Vérifier.**
Premier membre : $\frac{2 \times (-1) - 3}{5} = \frac{-5}{5} = -1$. Second membre : $\frac{-1 + 1}{2} - 1 = 0 - 1 = -1$. Les deux membres sont égaux : la solution $x = -1$ convient.

> **Conclusion.** La solution est $x = \boxed{-1}$.`,
    r`**Étape 1 — Regrouper les termes en $x$.**
$$3x - 1 = 3x + 2 \iff 3x - 3x = 2 + 1 \iff 0x = 3.$$

**Étape 2 — Appliquer le théorème.**
On est dans le cas $a = 0$ et $b = 3 \neq 0$ : l'équation équivaut à $3 = 0$, une égalité fausse pour tout réel $x$. L'ensemble des solutions est $S = \varnothing$.

**Étape 3 — Répondre.**
L'équation n'admet aucune solution : elle n'admet donc pas une unique solution. La réponse est non. (Écrire $x = 3$ serait l'erreur classique sur le cas $0x = 3$.)

> **Conclusion.** La réponse est « non ».`,
    r`**Étape 1 — Justifier A et B.**
En retranchant $2x$ aux deux membres : $2x + 1 = 2x - 3 \iff 1 = -3$. A est vraie. L'égalité $1 = -3$ est fausse pour tout réel $x$, donc aucun réel n'est solution : $S = \varnothing$. B est vraie.

**Étape 2 — Réfuter C.**
C est l'erreur classique du cas dégénéré : $x = -3$ est une valeur inventée à partir du membre de droite, mais $2 \times (-3) + 1 = -5$ tandis que $2 \times (-3) - 3 = -9$, et $-5 \neq -9$. C est fausse.

**Étape 3 — Justifier D.**
En regroupant tous les termes dans le premier membre :
$$2x + 1 = 2x - 3 \iff 2x + 1 - (2x - 3) = 0 \iff 4 = 0.$$
On obtient bien la forme $ax + b = 0$ avec $a = 0$ (coefficient de $x$) et $b = 4 \neq 0$. D est vraie.

> **Conclusion.** Les bonnes réponses sont les propositions A : « Elle équivaut à $1 = -3$. », B : « Son ensemble de solutions est $S = \varnothing$. » et D : « Elle est de la forme $ax + b = 0$ avec $a = 0$ et $b \neq 0$. ».`,
    r`**Étape 1 — Développer le premier membre.**
$$(2x - 1)(x + 3) = 2x^2 + 6x - x - 3 = 2x^2 + 5x - 3.$$
L'équation devient donc $2x^2 + 5x - 3 = 2x^2 + 17$.

**Étape 2 — Simplifier en équation du premier degré.**
En retranchant $2x^2$ aux deux membres et $17$ à gauche :
$$5x - 3 = 17 \iff 5x = 20.$$
Les termes en $x^2$ se sont éliminés : on obtient une équation de la forme $ax + b = 0$ avec $a = 5 \neq 0$ et $b = -20$.

**Étape 3 — Appliquer le théorème et vérifier.**
$$x = -\frac{-20}{5} = 4.$$
Vérification : $(2 \times 4 - 1)(4 + 3) = 7 \times 7 = 49$ et $2 \times 4^2 + 17 = 32 + 17 = 49$. La solution convient : $S = \{4\}$.

> **Conclusion.** La solution est $x = \boxed{4}$.`,
  ],
  "2nde-equations-p1-s3": [
    r`**Étape 1 — Repérer le coefficient de $x$.**
Dans l'équation $(m - 5)x = m - 1$, le coefficient de $x$ est $m - 5$ : il dépend du paramètre $m$, contrairement à une équation numérique où ce coefficient est un nombre fixé.

**Étape 2 — Comprendre pourquoi il faut discuter.**
On ne peut diviser les deux membres par $m - 5$ que si $m - 5 \neq 0$, c'est-à-dire $m \neq 5$. Pour $m = 5$, on obtiendrait une division par $0$, interdite. Il faut donc séparer les cas $m = 5$ et $m \neq 5$.

**Étape 3 — Éliminer les autres propositions.**
A est hors sujet : il s'agit ici d'une équation, on ne résout pas une inéquation par le signe de $m - 1$. C est justement l'erreur à éviter. D ne teste qu'une valeur particulière de $x$ et ne résout rien. La bonne réponse est B.

> **Conclusion.** La bonne réponse est la proposition B : « Discuter selon que le coefficient $m - 5$ de $x$ est nul ou non nul. ».`,
    r`**Étape 1 — Lire le coefficient de $x$.**
Dans l'équation $(m - 5)x = m - 1$, le coefficient de $x$ est $m - 5$.

**Étape 2 — Résoudre l'équation en $m$.**
Le coefficient s'annule lorsque
$$m - 5 = 0 \iff m = 5.$$

**Étape 3 — Interpréter.**
C'est pour $m = 5$ que l'équation devient $0x = 4$ : le coefficient de $x$ est nul, et la division par $m - 5$ est impossible. La valeur cherchée est donc $5$.

> **Conclusion.** Le coefficient s'annule pour $m = \boxed{5}$.`,
    r`**Étape 1 — Remplacer $m$ par $5$.**
En posant $m = 5$ dans $(m - 5)x = m - 1$ :
$$(5 - 5)x = 5 - 1 \iff 0x = 4.$$

**Étape 2 — Analyser l'équation obtenue.**
Pour tout réel $x$, $0x = 0$. L'équation équivaut donc à $0 = 4$, une égalité fausse, quelle que soit la valeur de $x$.

**Étape 3 — Conclure.**
Aucun réel n'est solution : $S = \varnothing$. L'équation n'admet aucune solution dans $\mathbb{R}$ lorsque $m = 5$. La réponse est non.

> **Conclusion.** La réponse est « non ».`,
    r`**Étape 1 — Justifier A.**
Si $m \neq 5$, alors $m - 5 \neq 0$ : on peut diviser les deux membres par $m - 5$, ce qui donne l'unique solution $x = \frac{m - 1}{m - 5}$. A est vraie.

**Étape 2 — Justifier B et C.**
Si $m = 5$, l'équation devient $(5 - 5)x = 5 - 1$, soit $0x = 4$ : B est vraie. Or $0x = 4$ équivaut à $0 = 4$, faux pour tout réel $x$ : aucune solution, $S = \varnothing$. C est vraie.

**Étape 3 — Réfuter D.**
Écrire $x = \frac{m - 1}{m - 5}$ exige $m - 5 \neq 0$, donc $m \neq 5$. Sans cette condition, la formule n'a pas de sens pour $m = 5$ : D est fausse.

> **Conclusion.** Les bonnes réponses sont les propositions A : « Si $m \neq 5$, l'équation admet l'unique solution $x = \dfrac{m - 1}{m - 5}$. », B : « Si $m = 5$, l'équation devient $0x = 4$. » et C : « Si $m = 5$, l'équation n'a aucune solution : $S = \varnothing$. ».`,
    r`**Étape 1 — Remplacer $m$ par $7$.**
$$(7 - 5)x = 7 - 1 \iff 2x = 6.$$

**Étape 2 — Résoudre l'équation numérique.**
Comme $2 \neq 0$, on divise les deux membres par $2$ :
$$2x = 6 \iff x = \frac{6}{2} = 3.$$
Donc $S = \{3\}$.

**Étape 3 — Vérifier avec la formule générale.**
Pour $m = 7 \neq 5$, la formule $x = \frac{m - 1}{m - 5}$ donne $x = \frac{7 - 1}{7 - 5} = \frac{6}{2} = 3$. Vérification directe : $(7 - 5) \times 3 = 6 = 7 - 1$. La solution est confirmée.

> **Conclusion.** La solution est $x = \boxed{3}$.`,
    r`**Étape 1 — Remplacer $m$ par $5$.**
$$(5 - 5)x = 5 - 1 \iff 0x = 4.$$

**Étape 2 — Analyser $0x = 4$.**
L'équation équivaut à $0 = 4$, une égalité fausse pour tout réel $x$. Aucun réel n'est donc solution.

**Étape 3 — Éliminer les autres propositions.**
A ($S = \mathbb{R}$) serait le cas $0x = 0$, pas $0x = 4$. C ($S = \{4\}$) vient d'une lecture erronée de $0x = 4$ : en remplaçant $x$ par $4$, $0 \times 4 = 0 \neq 4$. D ($S = \{5\}$) confond la valeur du paramètre $m$ avec une solution. La bonne réponse est B.

> **Conclusion.** La bonne réponse est la proposition B : « $S = \varnothing$ ».`,
    r`**Étape 1 — Remplacer $m$ par $0$.**
$$(0 - 5)x = 0 - 1 \iff -5x = -1.$$

**Étape 2 — Résoudre l'équation numérique.**
Comme $-5 \neq 0$, on divise les deux membres par $-5$ :
$$-5x = -1 \iff x = \frac{-1}{-5} = \frac{1}{5} = 0{,}2.$$
Donc $S = \{0{,}2\}$.

**Étape 3 — Vérifier.**
La formule générale pour $m = 0 \neq 5$ donne $x = \frac{0 - 1}{0 - 5} = \frac{-1}{-5} = 0{,}2$. Vérification directe : $(0 - 5) \times 0{,}2 = -1 = 0 - 1$. La solution convient.

> **Conclusion.** La solution est $x = \boxed{0{,}2}$.`,
    r`**Étape 1 — Remplacer $m$ par $3$.**
$$(3 - 5)x = 3 - 1 \iff -2x = 2.$$

**Étape 2 — Résoudre.**
Comme $-2 \neq 0$, on divise les deux membres par $-2$ :
$$-2x = 2 \iff x = \frac{2}{-2} = -1.$$
Il y a une unique solution, $S = \{-1\}$ (on contrôle avec la formule $\frac{3 - 1}{3 - 5} = \frac{2}{-2} = -1$).

**Étape 3 — Conclure.**
Pour $m = 3$, donc $m \neq 5$, l'équation admet bien une unique solution : la réponse est oui. (L'équation n'aurait aucune solution uniquement pour $m = 5$.)

> **Conclusion.** La réponse est « oui ».`,
    r`**Étape 1 — Appliquer le théorème de discussion.**
L'équation $(m - 5)x = m - 1$ est de la forme $ax = b$ avec $a = m - 5$ et $b = m - 1$.
- Si $m - 5 \neq 0$, c'est-à-dire $m \neq 5$, elle admet une unique solution $x = \frac{m - 1}{m - 5}$.
- Si $m = 5$, elle devient $0x = 4$, qui n'a aucune solution.

**Étape 2 — Tester chaque valeur de $m$.**
$m = 5$ : pas de solution (on exclut). $m = 2$ : $2 \neq 5$, unique solution $x = \frac{1}{-3} = -\frac{1}{3}$. $m = 7$ : $x = \frac{6}{2} = 3$. $m = 0$ : $x = \frac{-1}{-5} = \frac{1}{5}$.

**Étape 3 — Conclure.**
L'équation admet une unique solution pour $m = 2$, $m = 7$ et $m = 0$.

> **Conclusion.** Les bonnes réponses sont les propositions B : « $m = 2$ », C : « $m = 7$ » et D : « $m = 0$ ».`,
    r`**Étape 1 — Remplacer $m$ par $1$.**
$$(1 - 5)x = 1 - 1 \iff -4x = 0.$$

**Étape 2 — Résoudre.**
Comme $-4 \neq 0$, on divise les deux membres par $-4$ :
$$-4x = 0 \iff x = \frac{0}{-4} = 0.$$
La solution est $0$, donc $S = \{0\}$. On retrouve la formule : $\frac{1 - 1}{1 - 5} = \frac{0}{-4} = 0$.

**Étape 3 — Vérifier et distinguer du cas dégénéré.**
En $x = 0$ : $-4 \times 0 = 0$, l'égalité est vraie. Attention : ici $m = 1 \neq 5$, le coefficient de $x$ n'est pas nul ; l'unique solution est $0$ parce que le second membre $m - 1$ vaut $0$. Ce n'est pas le cas $0x = 0$.

> **Conclusion.** La solution est $x = \boxed{0}$.`,
    r`**Étape 1 — Remplacer $m$ par $2$ dans $(m - 2)x = m^2 - 4$.**
Coefficient de $x$ : $m - 2 = 2 - 2 = 0$. Second membre : $m^2 - 4 = 2^2 - 4 = 4 - 4 = 0$.

**Étape 2 — Écrire l'équation obtenue.**
L'équation devient donc $0x = 0$.

**Étape 3 — Éliminer les autres propositions.**
A ($0x = 4$) viendrait d'un second membre $m^2 - 4 = 4$, faux en $m = 2$. B ($2x = 0$) utilise $m - 2 = 2$, faux. D ($0x = 8$) est sans rapport. La bonne réponse est C.

> **Conclusion.** La bonne réponse est la proposition C : « $0x = 0$ ».`,
    r`**Étape 1 — Remplacer $m$ par $3$.**
Coefficient de $x$ : $3 - 2 = 1$. Second membre : $3^2 - 4 = 9 - 4 = 5$.

**Étape 2 — Résoudre l'équation numérique.**
L'équation devient
$$1x = 5 \iff x = 5.$$
Donc $S = \{5\}$. On retrouve la forme générale $x = \frac{m^2 - 4}{m - 2} = m + 2 = 3 + 2 = 5$ (valable car $m \neq 2$).

**Étape 3 — Vérifier.**
En $x = 5$ : $(3 - 2) \times 5 = 5$ et $3^2 - 4 = 5$. Les deux membres sont égaux : la solution est confirmée.

> **Conclusion.** La solution est $x = \boxed{5}$.`,
    r`**Étape 1 — Remplacer $m$ par $2$.**
Coefficient de $x$ : $2 - 2 = 0$. Second membre : $2^2 - 4 = 0$. L'équation devient $0x = 0$.

**Étape 2 — Analyser $0x = 0$.**
Pour tout réel $x$, $0x = 0$ : l'équation équivaut à $0 = 0$, une égalité vraie pour toute valeur de $x$. Tout réel est donc solution.

**Étape 3 — Conclure.**
L'ensemble des solutions est $S = \mathbb{R}$ : la réponse est oui. (Pour $m \neq 2$, l'équation aurait une unique solution $x = m + 2$.)

> **Conclusion.** La réponse est « oui ».`,
    r`**Étape 1 — Discuter selon $m = 2$ ou $m \neq 2$.**
L'équation $(m - 2)x = m^2 - 4$ est de la forme $ax = b$ avec $a = m - 2$ et $b = m^2 - 4 = (m - 2)(m + 2)$.

**Étape 2 — Justifier A, B et D.**
Si $m \neq 2$, alors $m - 2 \neq 0$ et on divise par $m - 2$ : $x = \frac{(m - 2)(m + 2)}{m - 2} = m + 2$. Solution unique : A est vraie. Si $m = 2$, l'équation devient $0x = 0$ (car $2^2 - 4 = 0$) : D est vraie. Or $0x = 0$ équivaut à $0 = 0$, vrai pour tout $x$, donc $S = \mathbb{R}$ : B est vraie.

**Étape 3 — Réfuter C.**
Pour $m = 2$, l'équation n'est pas $0x = b$ avec $b \neq 0$, mais $0x = 0$ : elle a une infinité de solutions, pas aucune. C est fausse.

> **Conclusion.** Les bonnes réponses sont les propositions A : « Si $m \neq 2$, l'unique solution est $x = \dfrac{m^2 - 4}{m - 2} = m + 2$. », B : « Si $m = 2$, tout réel est solution : $S = \mathbb{R}$. » et D : « Si $m = 2$, l'équation devient $0x = 0$. ».`,
    r`**Étape 1 — Remplacer $m$ par $2$.**
Coefficient de $x$ : $2m - 3 = 2 \times 2 - 3 = 4 - 3 = 1$. Second membre : $m + 1 = 2 + 1 = 3$.

**Étape 2 — Résoudre.**
L'équation devient
$$1x = 3 \iff x = 3.$$
Donc $S = \{3\}$.

**Étape 3 — Vérifier.**
En $x = 3$ : $(2 \times 2 - 3) \times 3 = 1 \times 3 = 3$ et $2 + 1 = 3$. Les deux membres sont égaux : la solution $x = 3$ convient. On remarque que le coefficient $2m - 3$ s'annulerait pour $m = \frac{3}{2}$, valeur à exclure dans la discussion générale.

> **Conclusion.** La solution est $x = \boxed{3}$.`,
    r`**Étape 1 — Remplacer $m$ par $1$.**
Coefficient de $x$ : $m - 1 = 1 - 1 = 0$. Second membre : $m^2 - 1 = 1^2 - 1 = 1 - 1 = 0$. L'équation devient $0x = 0$.

**Étape 2 — Analyser $0x = 0$.**
L'équation équivaut à $0 = 0$, une égalité vraie pour tout réel $x$. Tout réel est solution.

**Étape 3 — Éliminer les autres propositions.**
A ($S = \varnothing$) confond avec le cas $0x = b$, $b \neq 0$. B ($S = \{0\}$) est l'erreur classique : $x = 0$ est solution, mais $x = 5$ aussi ($0 \times 5 = 0$). C ($S = \{1\}$) confond la valeur de $m$ avec une solution. La bonne réponse est D : $S = \mathbb{R}$.

> **Conclusion.** La bonne réponse est la proposition D : « $S = \mathbb{R}$ ».`,
    r`**Étape 1 — Remplacer $m$ par $3$.**
Coefficient de $x$ : $3 - 1 = 2$. Second membre : $3^2 - 1 = 9 - 1 = 8$.

**Étape 2 — Résoudre l'équation numérique.**
L'équation devient
$$2x = 8 \iff x = \frac{8}{2} = 4.$$
Donc $S = \{4\}$. On retrouve la forme générale pour $m \neq 1$ : $x = \frac{m^2 - 1}{m - 1} = m + 1 = 3 + 1 = 4$.

**Étape 3 — Vérifier.**
En $x = 4$ : $(3 - 1) \times 4 = 2 \times 4 = 8$ et $3^2 - 1 = 8$. Les deux membres sont égaux : la solution est confirmée.

> **Conclusion.** La solution est $x = \boxed{4}$.`,
    r`**Étape 1 — Remplacer $m$ par $4$.**
Coefficient de $x$ : $m - 4 = 4 - 4 = 0$. Second membre : $2m - 8 = 2 \times 4 - 8 = 8 - 8 = 0$. L'équation devient $0x = 0$.

**Étape 2 — Analyser $0x = 0$.**
L'équation équivaut à $0 = 0$, vraie pour tout réel $x$ : tout réel est solution, $S = \mathbb{R}$.

**Étape 3 — Conclure.**
L'ensemble des solutions est bien $\mathbb{R}$ lorsque $m = 4$ : la réponse est oui. (Pour $m \neq 4$, l'équation admet l'unique solution $x = 2$.)

> **Conclusion.** La réponse est « oui ».`,
    r`**Étape 1 — Discuter selon la valeur de $m - 4$.**
L'équation $(m - 4)x = 2m - 8$ s'écrit aussi $(m - 4)x = 2(m - 4)$, de la forme $ax = b$ avec $a = m - 4$ et $b = 2(m - 4)$.

**Étape 2 — Justifier A, B et C.**
Si $m \neq 4$, alors $m - 4 \neq 0$ et on divise les deux membres par $m - 4$ : $x = \frac{2(m - 4)}{m - 4} = 2$. Solution unique : A est vraie. Si $m = 4$, l'équation devient $0x = 2 \times 0 = 0$, soit $0x = 0$ : B est vraie. Or $0x = 0 \iff 0 = 0$ est vrai pour tout réel $x$, donc $S = \mathbb{R}$ : C est vraie.

**Étape 3 — Réfuter D.**
Pour $m = 4$, le second membre s'annule aussi : on obtient $0x = 0$, qui a des solutions (tous les réels), et non $0x = b$ avec $b \neq 0$. D est fausse.

> **Conclusion.** Les bonnes réponses sont les propositions A : « Si $m \neq 4$, l'unique solution est $x = \dfrac{2m - 8}{m - 4} = 2$. », B : « Si $m = 4$, l'équation devient $0x = 0$. » et C : « Si $m = 4$, tout réel est solution : $S = \mathbb{R}$. ».`,
    r`**Étape 1 — Discuter selon le coefficient de $x$.**
L'équation $(m + 3)x = 5$ est de la forme $ax = b$ avec $a = m + 3$ et $b = 5 \neq 0$.
- Si $m + 3 \neq 0$, soit $m \neq -3$, elle admet l'unique solution $x = \frac{5}{m + 3}$.
- Si $m + 3 = 0$, soit $m = -3$, elle devient $0x = 5$.

**Étape 2 — Analyser le cas sans solution.**
Pour $m = -3$, l'équation $0x = 5$ équivaut à $0 = 5$, une égalité fausse pour tout réel $x$ : aucune solution, $S = \varnothing$.

**Étape 3 — Conclure.**
C'est donc pour $m = -3$ que l'équation n'admet aucune solution. Pour toute autre valeur de $m$, elle admet une unique solution.

> **Conclusion.** L'équation n'a aucune solution pour $m = \boxed{-3}$.`,
  ],
  "2nde-equations-p2-s0": [
    r`**Étape 1 — Développer le membre de gauche.**
On a $2(x+3)=2x+6$. L'équation devient donc $2x+6=10$.

**Étape 2 — Isoler $x$.**
On retranche $6$ aux deux membres : $2x=4$. Puis on divise par $2$ : $x=2$.

**Étape 3 — Vérifier et éliminer les autres propositions.**
Pour $x=2$, $2(2+3)=2\times 5=10$. A donne $x=5$, qui annule $x+3$ et non $x+3=5$ : c'est une erreur. B et D ne conviennent pas. Seule C est exacte.

> **Conclusion.** La bonne réponse est la proposition C : « $x=2$ ».`,
    r`**Étape 1 — Développer le membre de gauche.**
On a $3(x-1)=3x-3$. L'équation devient $3x-3=x+5$.

**Étape 2 — Regrouper les termes en $x$ et les constantes.**
En retranchant $x$ puis en ajoutant $3$ :
$$ 3x-x=5+3 \iff 2x=8 \iff x=4. $$

**Étape 3 — Vérifier.**
Pour $x=4$, le membre de gauche vaut $3(4-1)=3\times 3=9$ et le membre de droite vaut $4+5=9$. La solution est bien $4$.

> **Conclusion.** La solution est $\boxed{4}$.`,
    r`**Étape 1 — Regrouper les termes en $x$ dans le membre de gauche.**
On retranche $3x$ aux deux membres : $5x-3x-2=8$, soit $2x-2=8$.

**Étape 2 — Isoler $x$.**
On ajoute $2$ : $2x=10$. On divise par $2$ : $x=5$.

**Étape 3 — Vérifier.**
Pour $x=5$, $5x-2=25-2=23$ et $3x+8=15+8=23$. Les deux membres sont égaux. L'erreur fréquente est de soustraire $5x$ à $3x$ en oubliant le signe : on écrit $5x-3x=2x$ et non $-2x$.

> **Conclusion.** La solution est $\boxed{5}$.`,
    r`**Étape 1 — Remplacer $x$ par $3$ dans le membre de gauche.**
On calcule $4x-5=4\times 3-5=12-5=7$.

**Étape 2 — Comparer au membre de droite.**
Le membre de droite vaut $7$. Les deux membres sont donc égaux lorsque $x=3$.

**Étape 3 — Conclure.**
Le nombre $3$ vérifie bien l'équation $4x-5=7$. On peut aussi résoudre l'équation : $4x=12$, donc $x=3$, ce qui confirme la réponse.

> **Conclusion.** La réponse est « oui » : $x=3$ est solution de l'équation.`,
    r`**Étape 1 — Tester la proposition A.**
A : pour $x=2$, $3x-1=3\times 2-1=6-1=5$. L'égalité est vraie : A convient.

**Étape 2 — Tester B et C.**
B : pour $x=2$, $2x+4=4+4=8\neq 0$. B ne convient pas. C : pour $x=2$, $5x-6=10-6=4$. L'égalité est vraie : C convient.

**Étape 3 — Tester D.**
D : pour $x=2$, $x+7=9\neq 10$. D ne convient pas. Les seules équations vérifiées par $x=2$ sont A et C.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $3x-1=5$ » et la proposition C : « $5x-6=4$ ».`,
    r`**Étape 1 — Développer chaque produit.**
On a $4(x-2)=4x-8$ et $3(x+1)=3x+3$. L'équation devient
$$ 4x-8-(3x+3)=2 \iff 4x-8-3x-3=2. $$

**Étape 2 — Réduire et résoudre.**
On obtient $x-11=2$, donc $x=13$.

**Étape 3 — Vérifier.**
Pour $x=13$, $4(13-2)-3(13+1)=4\times 11-3\times 14=44-42=2$. La solution est correcte. Attention au signe moins devant $3(x+1)$ : il porte sur les deux termes et donne $-3x-3$.

> **Conclusion.** La solution est $\boxed{13}$.`,
    r`**Étape 1 — Multiplier par le dénominateur commun $6$.**
Comme $6>0$, on multiplie les deux membres par $6$ :
$$ 3(x+1)-2(x-3)=12. $$

**Étape 2 — Développer et réduire.**
On obtient $3x+3-2x+6=12$, soit $x+9=12$, donc $x=3$.

**Étape 3 — Vérifier.**
Pour $x=3$, $\dfrac{3+1}{2}-\dfrac{3-3}{3}=2-0=2$. La solution est bien $3$. Le signe moins devant la seconde fraction porte sur tout le numérateur : $-2(x-3)=-2x+6$.

> **Conclusion.** La solution est $\boxed{3}$.`,
    r`**Étape 1 — Développer le membre de gauche.**
On a $5(x+2)=5x+10$. L'équation devient $5x+10=3x+16$.

**Étape 2 — Résoudre.**
En retranchant $3x$ et $10$ : $2x=6$, donc $x=3$.

**Étape 3 — Vérifier et éliminer les autres propositions.**
Pour $x=3$, $5(3+2)=25$ et $3\times 3+16=25$. A donne $x=13$, qui ne vérifie pas l'équation. C et D non plus. Seule B est exacte.

> **Conclusion.** La bonne réponse est la proposition B : « $x=3$ ».`,
    r`**Étape 1 — Calculer le membre de gauche pour $x=-2$.**
On a $3(x+4)=3(-2+4)=3\times 2=6$.

**Étape 2 — Calculer le membre de droite.**
On a $2x+10=2\times(-2)+10=-4+10=6$.

**Étape 3 — Conclure.**
Les deux membres valent $6$ lorsque $x=-2$. Le nombre $-2$ est donc bien solution. On peut aussi résoudre : $3x+12=2x+10$ donne $x=-2$, ce qui confirme le test.

> **Conclusion.** La réponse est « oui » : $x=-2$ est solution de l'équation.`,
    r`**Étape 1 — Tester A, B et C pour $x=-1$.**
A : $2(-1)+3=-2+3=1$, vraie. B : $4(-1)+1=-4+1=-3$, vraie. C : $3(-1)-2=-3-2=-5$, vraie.

**Étape 2 — Tester D.**
D : $5(-1)+2=-5+2=-3$, et $-3\neq 3$. Donc D ne convient pas.

**Étape 3 — Conclure.**
Les équations vérifiées par $x=-1$ sont A, B et C.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $2x+3=1$ », la proposition B : « $4x+1=-3$ » et la proposition C : « $3x-2=-5$ ».`,
    r`**Étape 1 — Multiplier par le dénominateur commun $12$.**
On multiplie les deux membres par $12$ :
$$ 4(2x-1)=3(x+2). $$

**Étape 2 — Développer et résoudre.**
On obtient $8x-4=3x+6$, donc $5x=10$, soit $x=2$.

**Étape 3 — Vérifier.**
Pour $x=2$, $\dfrac{2\times 2-1}{3}=\dfrac{3}{3}=1$ et $\dfrac{2+2}{4}=\dfrac{4}{4}=1$. La solution est correcte. L'erreur à éviter est de ne multiplier que les numérateurs : il faut multiplier chaque membre par $12$ tout entier.

> **Conclusion.** La solution est $\boxed{2}$.`,
    r`**Étape 1 — Multiplier par $6$.**
Le dénominateur commun est $6$. On obtient
$$ 3(x+1)+2(x-1)=12. $$

**Étape 2 — Développer et réduire.**
On a $3x+3+2x-2=12$, soit $5x+1=12$, donc $5x=11$ et $x=\dfrac{11}{5}$.

**Étape 3 — Éliminer les autres propositions.**
A donne $\dfrac{13}{5}$ : une erreur de constante. B donne $1$ : $5\times 1+1=6\neq 12$. D donne $\dfrac{11}{6}$ : le coefficient $5$ a été remplacé par $6$. Seule C est exacte.

> **Conclusion.** La bonne réponse est la proposition C : « $x=\dfrac{11}{5}$ ».`,
    r`**Étape 1 — Développer chaque produit.**
On a $3(2x-1)=6x-3$ et $2(3x+4)=6x+8$. L'équation devient
$$ 6x-3-(6x+8)=5x-16. $$

**Étape 2 — Réduire et résoudre.**
Le membre de gauche vaut $6x-3-6x-8=-11$. Ainsi $-11=5x-16$, donc $5x=5$ et $x=1$.

**Étape 3 — Vérifier.**
Pour $x=1$, le membre de gauche vaut $3(1)-2(7)=3-14=-11$ et le membre de droite vaut $5-16=-11$. La solution est correcte.

> **Conclusion.** La solution est $\boxed{1}$.`,
    r`**Étape 1 — Multiplier par $15$.**
On multiplie les deux membres par $15$ :
$$ 5(x-2)-3(2x+1)=x. $$

**Étape 2 — Développer et réduire.**
On obtient $5x-10-6x-3=x$, soit $-x-13=x$. Donc $-2x=13$ et $x=-\dfrac{13}{2}$.

**Étape 3 — Vérifier.**
Pour $x=-\dfrac{13}{2}$, le membre de gauche vaut $-\dfrac{17}{6}+\dfrac{12}{5}=-\dfrac{13}{30}$ et le membre de droite vaut $\dfrac{x}{15}=-\dfrac{13}{30}$. La solution est correcte.

> **Conclusion.** La solution est $\boxed{-13/2}$.`,
    r`**Étape 1 — Tester A et B.**
A : $3\times\dfrac{2}{3}=2$, vraie. B : $6\times\dfrac{2}{3}-4=4-4=0$, vraie.

**Étape 2 — Tester C.**
C : $2\times\dfrac{2}{3}+3=\dfrac{4}{3}+\dfrac{9}{3}=\dfrac{13}{3}$, et $\dfrac{13}{3}\neq 5$. C ne convient pas.

**Étape 3 — Tester D.**
D : $9\times\dfrac{2}{3}-6=6-6=0$, vraie. Les équations vérifiées par $x=\dfrac{2}{3}$ sont A, B et D.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $3x=2$ », la proposition B : « $6x-4=0$ » et la proposition D : « $9x-6=0$ ».`,
    r`**Étape 1 — Multiplier par $20$.**
Le dénominateur commun est $20$. On obtient
$$ 5(3x-1)-4(2x+3)=2(x-2). $$

**Étape 2 — Développer et réduire.**
On a $15x-5-8x-12=2x-4$, soit $7x-17=2x-4$. Donc $5x=13$ et $x=\dfrac{13}{5}$.

**Étape 3 — Vérifier.**
Pour $x=\dfrac{13}{5}$, le membre de gauche vaut $\dfrac{17}{10}-\dfrac{41}{25}=\dfrac{3}{50}$ et le membre de droite vaut $\dfrac{3}{50}$. La solution est correcte.

> **Conclusion.** La solution est $\boxed{13/5}$.`,
    r`**Étape 1 — Multiplier par $4$ pour supprimer les décimaux.**
On a $0{,}5=\dfrac{1}{2}$ et $0{,}25=\dfrac{1}{4}$. En multipliant par $4$ :
$$ 2(x-3)+(x+1)=4. $$

**Étape 2 — Développer et résoudre.**
On obtient $2x-6+x+1=4$, soit $3x-5=4$, donc $3x=9$ et $x=3$.

**Étape 3 — Éliminer les autres propositions.**
Pour $x=3$, $0{,}5(0)+0{,}25(4)=1$. A, B et C ne vérifient pas l'équation. Seule D est exacte.

> **Conclusion.** La bonne réponse est la proposition D : « $x=3$ ».`,
    r`**Étape 1 — Multiplier par $6$.**
On multiplie les deux membres par $6$ :
$$ 4(x-3)-3(x+1)=2x-6. $$

**Étape 2 — Développer et réduire.**
On obtient $4x-12-3x-3=2x-6$, soit $x-15=2x-6$. Donc $-x=9$ et $x=-9$.

**Étape 3 — Vérifier.**
Pour $x=-9$, le membre de gauche vaut $\dfrac{2(-12)}{3}-\dfrac{-8}{2}=-8+4=-4$ et le membre de droite vaut $\dfrac{-9}{3}-1=-3-1=-4$. La solution est correcte.

> **Conclusion.** La solution est $\boxed{-9}$.`,
    r`**Étape 1 — Calculer le membre de gauche pour $x=16$.**
On a $\dfrac{2(16-1)}{3}=\dfrac{2\times 15}{3}=\dfrac{30}{3}=10$.

**Étape 2 — Calculer le membre de droite.**
On a $\dfrac{16+4}{2}=\dfrac{20}{2}=10$.

**Étape 3 — Conclure.**
Les deux membres valent $10$ lorsque $x=16$. Le nombre $16$ est donc bien solution. On peut aussi résoudre : $4(x-1)=3(x+4)$ donne $4x-4=3x+12$, donc $x=16$.

> **Conclusion.** La réponse est « oui » : $x=16$ est solution de l'équation.`,
    r`**Étape 1 — Tester A et B.**
A : $2\times\left(-\dfrac{3}{2}\right)+3=-3+3=0$, vraie. B : $4\times\left(-\dfrac{3}{2}\right)+6=-6+6=0$, vraie.

**Étape 2 — Tester C.**
C : $3\times\left(-\dfrac{3}{2}\right)-2=-\dfrac{9}{2}-\dfrac{4}{2}=-\dfrac{13}{2}\neq 0$. C ne convient pas.

**Étape 3 — Tester D.**
D : $-2\times\left(-\dfrac{3}{2}\right)-3=3-3=0$, vraie. Les équations vérifiées par $x=-\dfrac{3}{2}$ sont A, B et D.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $2x+3=0$ », la proposition B : « $4x+6=0$ » et la proposition D : « $-2x-3=0$ ».`,
  ],
  "2nde-equations-p2-s1": [
    r`**Étape 1 — Développer le membre de gauche.**
On a $(x+2)^2=x^2+2\times x\times 2+2^2=x^2+4x+4$.

**Étape 2 — Comparer les deux membres.**
L'équation devient $x^2+4x+4=x^2+4x+4$. Les termes en $x^2$, en $x$ et les constantes sont identiques : l'égalité est vraie pour tout réel $x$.

**Étape 3 — Éliminer les autres propositions.**
A et D donnent une solution unique, ce qui est faux puisque tout réel convient. C donne l'ensemble vide, ce qui est faux également. Seule B est exacte.

> **Conclusion.** La bonne réponse est la proposition B : « $S=\mathbb{R}$ ».`,
    r`**Étape 1 — Développer le membre de gauche.**
On a $(x+3)^2=x^2+2\times x\times 3+3^2=x^2+6x+9$.

**Étape 2 — Comparer avec le membre de droite.**
Le membre de droite est exactement $x^2+6x+9$. L'égalité est donc vraie pour tout réel $x$.

**Étape 3 — Contrôler sur un exemple.**
Pour $x=1$, $(1+3)^2=16$ et $1^2+6\times 1+9=16$. L'identité est bien vérifiée.

> **Conclusion.** La réponse est « oui » : l'équation est vérifiée pour tout réel $x$.`,
    r`**Étape 1 — Développer le membre de gauche.**
On a $(x+1)^2=x^2+2x+1$. L'équation devient
$$ x^2+2x+1=x^2+2x+5. $$

**Étape 2 — Éliminer les termes en $x^2$ et en $x$.**
En retranchant $x^2+2x$ aux deux membres, on obtient $1=5$, ce qui est impossible.

**Étape 3 — Conclure.**
Aucun réel $x$ ne peut vérifier cette égalité : l'ensemble des solutions est vide.

> **Conclusion.** La réponse est « non » : l'équation n'admet aucune solution réelle.`,
    r`**Étape 1 — Vérifier A et B.**
A : $(x+1)^2=x^2+2x+1$, l'égalité est vraie pour tout $x$. B : $(x-2)^2=x^2-4x+4$, l'égalité est vraie pour tout $x$.

**Étape 2 — Réfuter C.**
C : $(x+3)^2=x^2+6x+9$, qui n'est pas égal à $x^2+9$ : le double produit $6x$ a été oublié. C ne convient pas.

**Étape 3 — Vérifier D.**
D : $(x-1)(x+1)=x^2-1$, l'égalité est vraie pour tout $x$. Les équations dont l'ensemble des solutions est $\mathbb{R}$ sont A, B et D.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $(x+1)^2=x^2+2x+1$ », la proposition B : « $(x-2)^2=x^2-4x+4$ » et la proposition D : « $(x-1)(x+1)=x^2-1$ ».`,
    r`**Étape 1 — Développer le membre de gauche.**
On a $(x+4)^2=x^2+8x+16$. L'équation devient
$$ x^2+8x+16=x^2+9x+7. $$

**Étape 2 — Éliminer $x^2$ et résoudre.**
En retranchant $x^2$ : $8x+16=9x+7$. Donc $16-7=9x-8x$, soit $x=9$.

**Étape 3 — Vérifier.**
Pour $x=9$, $(9+4)^2=13^2=169$ et $9^2+9\times 9+7=81+81+7=169$. La solution est correcte. L'erreur à éviter est de diviser par $x$ : ici $x^2$ s'élimine par soustraction, ce qui est légitime.

> **Conclusion.** La solution est $\boxed{9}$.`,
    r`**Étape 1 — Développer le membre de gauche.**
On a $(x-3)^2=x^2-6x+9$. L'équation devient
$$ x^2-6x+9=x^2-5x+2. $$

**Étape 2 — Résoudre l'équation linéaire obtenue.**
En retranchant $x^2$ : $-6x+9=-5x+2$. Donc $-6x+5x=2-9$, soit $-x=-7$ et $x=7$.

**Étape 3 — Éliminer les autres propositions.**
Pour $x=7$, $(7-3)^2=16$ et $7^2-5\times 7+2=49-35+2=16$. A, B et D ne conviennent pas. Seule C est exacte.

> **Conclusion.** La bonne réponse est la proposition C : « $x=7$ ».`,
    r`**Étape 1 — Développer le membre de gauche.**
On a $(x+5)^2=x^2+10x+25$. L'équation devient
$$ x^2+10x+25=x^2+11x-3. $$

**Étape 2 — Éliminer $x^2$ et résoudre.**
On obtient $10x+25=11x-3$, donc $25+3=11x-10x$, soit $x=28$.

**Étape 3 — Vérifier.**
Pour $x=28$, $(28+5)^2=33^2=1\,089$ et $28^2+11\times 28-3=784+308-3=1\,089$. La solution est correcte. Comme précédemment, seul le terme en $x^2$ s'annule : il reste une équation du premier degré.

> **Conclusion.** La solution est $\boxed{28}$.`,
    r`**Étape 1 — Développer le membre de gauche.**
On a $(x-1)^2=x^2-2\times x\times 1+1^2=x^2-2x+1$.

**Étape 2 — Comparer avec le membre de droite.**
Le membre de droite est exactement $x^2-2x+1$. L'égalité est donc vraie pour tout réel $x$.

**Étape 3 — Contrôler sur un exemple.**
Pour $x=2$, $(2-1)^2=1$ et $2^2-2\times 2+1=1$. L'identité est bien vérifiée.

> **Conclusion.** La réponse est « oui » : l'équation est vérifiée pour tout réel $x$.`,
    r`**Étape 1 — Tester A.**
A : $(x+2)^2=x^2+4x+4$. L'équation $x^2+4x+4=x^2+4x+5$ donne $4=5$, ce qui est impossible. A n'a aucune solution.

**Étape 2 — Tester B et C.**
B : $(x-1)^2=x^2-2x+1$, c'est une identité, donc B a pour solutions tous les réels. C : $(x+3)^2=x^2+6x+9$. L'équation $x^2+6x+9=x^2+6x+10$ donne $9=10$, impossible. C n'a aucune solution.

**Étape 3 — Tester D.**
D : $(x+4)^2=x^2+8x+16$, c'est une identité. D a pour solutions tous les réels. Les équations sans solution sont A et C.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $(x+2)^2=x^2+4x+5$ » et la proposition C : « $(x+3)^2=x^2+6x+10$ ».`,
    r`**Étape 1 — Développer le membre de gauche.**
On a $(x+2)(x+3)=x^2+3x+2x+6=x^2+5x+6$.

**Étape 2 — Éliminer $x^2$ et résoudre.**
L'équation devient $x^2+5x+6=x^2+6x+2$, donc $5x+6=6x+2$. Ainsi $6-2=6x-5x$, soit $x=4$.

**Étape 3 — Vérifier.**
Pour $x=4$, $(4+2)(4+3)=6\times 7=42$ et $4^2+6\times 4+2=16+24+2=42$. La solution est correcte. Le développement de $(x+2)(x+3)$ donne bien $x^2+5x+6$ ; le terme $x^2$ s'élimine ensuite.

> **Conclusion.** La solution est $\boxed{4}$.`,
    r`**Étape 1 — Développer le membre de gauche.**
On a $(2x+1)^2=(2x)^2+2\times 2x\times 1+1^2=4x^2+4x+1$.

**Étape 2 — Éliminer $4x^2$ et résoudre.**
L'équation devient $4x^2+4x+1=4x^2+5x-3$, donc $4x+1=5x-3$. Ainsi $1+3=5x-4x$, soit $x=4$.

**Étape 3 — Éliminer les autres propositions.**
Pour $x=4$, $(2\times 4+1)^2=9^2=81$ et $4\times 16+5\times 4-3=64+20-3=81$. A, C et D ne conviennent pas. Seule B est exacte.

> **Conclusion.** La bonne réponse est la proposition B : « $x=4$ ».`,
    r`**Étape 1 — Développer le membre de gauche.**
On a $(3x-2)^2=(3x)^2-2\times 3x\times 2+2^2=9x^2-12x+4$.

**Étape 2 — Éliminer $9x^2$ et résoudre.**
L'équation devient $9x^2-12x+4=9x^2-5x+18$, donc $-12x+4=-5x+18$. Ainsi $-7x=14$, soit $x=-2$.

**Étape 3 — Vérifier.**
Pour $x=-2$, $(3\times(-2)-2)^2=(-8)^2=64$ et $9\times 4-5\times(-2)+18=36+10+18=64$. La solution est correcte.

> **Conclusion.** La solution est $\boxed{-2}$.`,
    r`**Étape 1 — Développer le membre de gauche.**
On a $(2x-3)^2=(2x)^2-2\times 2x\times 3+3^2=4x^2-12x+9$.

**Étape 2 — Comparer les deux membres.**
Le membre de droite est exactement $4x^2-12x+9$. L'égalité est donc vraie pour tout réel $x$.

**Étape 3 — Conclure.**
L'ensemble des solutions est $\mathbb{R}$ : l'équation admet bien une infinité de solutions.

> **Conclusion.** La réponse est « oui » : l'équation a une infinité de solutions réelles.`,
    r`**Étape 1 — Tester A.**
A : $(x+1)^2=x^2+2x+1$. L'équation donne $x^2+2x+1=x^2+3x+2$, donc $-x=1$ et $x=-1$. A a exactement une solution.

**Étape 2 — Tester B et C.**
B : $(x-2)^2=x^2-4x+4$, c'est une identité : B a une infinité de solutions. C : $(x+3)^2=x^2+6x+9$. L'équation donne $x^2+6x+9=x^2+7x+5$, donc $-x=-4$ et $x=4$. C a exactement une solution.

**Étape 3 — Tester D.**
D : $(x+1)(x+2)=x^2+3x+2$, c'est une identité : D a une infinité de solutions. Les équations à solution unique sont A et C.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $(x+1)^2=x^2+3x+2$ » et la proposition C : « $(x+3)^2=x^2+7x+5$ ».`,
    r`**Étape 1 — Développer le membre de gauche.**
On a $(x+3)(x-2)=x^2-2x+3x-6=x^2+x-6$.

**Étape 2 — Éliminer $x^2$ et résoudre.**
L'équation devient $x^2+x-6=x^2+3x-10$, donc $x-6=3x-10$. Ainsi $-2x=-4$, soit $x=2$.

**Étape 3 — Vérifier.**
Pour $x=2$, $(2+3)(2-2)=5\times 0=0$ et $2^2+3\times 2-10=4+6-10=0$. La solution est correcte. L'erreur fréquente est d'oublier le terme $+x$ dans le développement de $(x+3)(x-2)$.

> **Conclusion.** La solution est $\boxed{2}$.`,
    r`**Étape 1 — Développer chaque carré.**
On a $(x+1)^2=x^2+2x+1$ et $(x-1)^2=x^2-2x+1$. Leur somme vaut
$$ (x^2+2x+1)+(x^2-2x+1)=2x^2+2. $$

**Étape 2 — Éliminer $2x^2$ et résoudre.**
L'équation devient $2x^2+2=2x^2+4x-2$, donc $2=4x-2$. Ainsi $4x=4$ et $x=1$.

**Étape 3 — Éliminer les autres propositions.**
Pour $x=1$, $(2)^2+(0)^2=4$ et $2+4-2=4$. A, B et C ne conviennent pas. Seule D est exacte.

> **Conclusion.** La bonne réponse est la proposition D : « $x=1$ ».`,
    r`**Étape 1 — Développer chaque carré.**
On a $(2x-1)^2=4x^2-4x+1$ et $(x+2)^2=x^2+4x+4$. Leur différence vaut
$$ (4x^2-4x+1)-(x^2+4x+4)=3x^2-8x-3. $$

**Étape 2 — Éliminer $3x^2$ et résoudre.**
L'équation devient $3x^2-8x-3=3x^2-7x+5$, donc $-8x-3=-7x+5$. Ainsi $-x=8$, soit $x=-8$.

**Étape 3 — Vérifier.**
Pour $x=-8$, $(2x-1)^2-(x+2)^2=(-17)^2-(-6)^2=289-36=253$ et $3\times 64-7\times(-8)+5=192+56+5=253$. La solution est correcte.

> **Conclusion.** La solution est $\boxed{-8}$.`,
    r`**Étape 1 — Développer chaque carré.**
On a $(x+2)^2=x^2+4x+4$ et $(x-2)^2=x^2-4x+4$.

**Étape 2 — Former la différence.**
En soustrayant :
$$ (x^2+4x+4)-(x^2-4x+4)=8x. $$
Les termes en $x^2$ et les constantes s'annulent : l'égalité est vraie pour tout réel $x$.

**Étape 3 — Contrôler sur un exemple.**
Pour $x=1$, $(3)^2-(-1)^2=9-1=8$ et $8\times 1=8$. L'identité est bien vérifiée.

> **Conclusion.** La réponse est « oui » : l'équation est vérifiée pour tout réel $x$.`,
    r`**Étape 1 — Tester A.**
A : $(x+1)^2=x^2+2x+1$. L'équation donne $x^2+2x+1=x^2+2x+3$, donc $1=3$, ce qui est impossible. A n'a aucune solution.

**Étape 2 — Tester B et C.**
B : $(x-2)^2=x^2-4x+4$, c'est une identité : B a pour solutions tous les réels. C : $(2x+1)^2=4x^2+4x+1$. L'équation donne $4x^2+4x+1=4x^2+4x+2$, donc $1=2$, impossible. C n'a aucune solution.

**Étape 3 — Tester D.**
D : $(x+3)(x-3)=x^2-9$, c'est une identité : D a pour solutions tous les réels. Les équations sans solution sont A et C.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $(x+1)^2=x^2+2x+3$ » et la proposition C : « $(2x+1)^2=4x^2+4x+2$ ».`,
    r`**Étape 1 — Développer chaque carré.**
On a $(2x+3)^2=4x^2+12x+9$ et $(2x-1)^2=4x^2-4x+1$. Leur différence vaut
$$ (4x^2+12x+9)-(4x^2-4x+1)=16x+8. $$

**Étape 2 — Éliminer $x^2$ et résoudre.**
L'équation devient $16x+8=8x+12$, donc $8x=4$, soit $x=\dfrac{1}{2}$.

**Étape 3 — Vérifier.**
Pour $x=\dfrac{1}{2}$, $(2x+3)^2-(2x-1)^2=4^2-0^2=16$ et $8\times\dfrac{1}{2}+12=4+12=16$. La solution est correcte.

> **Conclusion.** La solution est $\boxed{1/2}$.`,
  ],
  "2nde-equations-p2-s2": [
    r`**Étape 1 — Transposer pour avoir zéro à droite.**
On ne divise pas par $x$, car $x$ peut s'annuler. On écrit
$$ x^2=3x \iff x^2-3x=0. $$

**Étape 2 — Factoriser par $x$.**
On obtient $x(x-3)=0$. Un produit de facteurs est nul si et seulement si l'un des facteurs est nul, donc $x=0$ ou $x=3$.

**Étape 3 — Éliminer les autres propositions.**
A oublie la solution $x=0$, perdue si l'on divise par $x$. C oublie $x=3$. D donne des solutions qui ne vérifient pas l'équation. Seule B est exacte.

> **Conclusion.** La bonne réponse est la proposition B : « $S=\{0\,;\,3\}$ ».`,
    r`**Étape 1 — Transposer et factoriser.**
On a
$$ x^2=5x \iff x^2-5x=0 \iff x(x-5)=0. $$

**Étape 2 — Résoudre.**
Un produit de facteurs est nul si et seulement si l'un des facteurs est nul : $x=0$ ou $x=5$. Les solutions sont donc $0$ et $5$.

**Étape 3 — Choisir la plus grande.**
La plus grande solution est $5$. Vérification : $5^2=25$ et $5\times 5=25$. L'autre solution est $0$ : elle correspond au facteur $x$ et ne doit pas être oubliée.

> **Conclusion.** La plus grande solution est $\boxed{5}$.`,
    r`**Étape 1 — Montrer le danger de la division.**
Si l'on divise les deux membres de $x^2=4x$ par $x$, on obtient $x=4$. Mais $x=0$ vérifie aussi l'équation initiale, car $0^2=4\times 0=0$.

**Étape 2 — Résoudre correctement.**
On transpose : $x^2-4x=0$, puis on factorise : $x(x-4)=0$. Les solutions sont $x=0$ et $x=4$.

**Étape 3 — Conclure.**
La division par $x$ fait perdre la solution $x=0$ : il ne faut donc pas diviser par une expression qui peut s'annuler.

> **Conclusion.** La réponse est « non » : diviser par $x$ ferait perdre la solution $x=0$.`,
    r`**Étape 1 — Utiliser la règle du produit nul.**
L'équation $(x-2)(x+5)=0$ est déjà factorisée. Un produit de facteurs est nul si et seulement si l'un des facteurs est nul.

**Étape 2 — Résoudre chaque facteur.**
$x-2=0$ donne $x=2$, et $x+5=0$ donne $x=-5$. Les solutions sont donc $2$ et $-5$.

**Étape 3 — Tester les autres valeurs.**
Pour $x=5$, $(5-2)(5+5)=3\times 10=30\neq 0$. Pour $x=-2$, $(-4)(3)=-12\neq 0$. Les seules bonnes réponses sont A et B.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $x=2$ » et la proposition B : « $x=-5$ ».`,
    r`**Étape 1 — Résoudre l'équation factorisée.**
$(x-1)(x+4)=0$ donne $x-1=0$ ou $x+4=0$, donc $x=1$ ou $x=-4$.

**Étape 2 — Calculer la somme des solutions.**
La somme vaut $1+(-4)=-3$.

**Étape 3 — Vérifier.**
Pour $x=1$, $(0)(5)=0$. Pour $x=-4$, $(-5)(0)=0$. Les deux solutions sont correctes et leur somme est bien $-3$. L'erreur à éviter est de développer puis de diviser par $x$ : la forme factorisée donne directement les deux solutions.

> **Conclusion.** La somme des solutions est $\boxed{-3}$.`,
    r`**Étape 1 — Transposer et factoriser par $x-1$.**
On ne divise pas par $x-1$. On écrit
$$ (x-1)(x-3)-(x-1)(2x+5)=0 \iff (x-1)\big[(x-3)-(2x+5)\big]=0. $$

**Étape 2 — Simplifier le crochet.**
$(x-3)-(2x+5)=x-3-2x-5=-x-8$. Donc $(x-1)(-x-8)=0$, ce qui donne $x=1$ ou $x=-8$.

**Étape 3 — Éliminer les autres propositions.**
A oublie $x=-8$ et B oublie $x=1$ : ces oublis viennent d'une division par $x-1$. D est faux. Seule C est exacte.

> **Conclusion.** La bonne réponse est la proposition C : « $S=\{-8\,;\,1\}$ ».`,
    r`**Étape 1 — Transposer et factoriser par $x+2$.**
On a
$$ (x+2)(x-1)-(x+2)(2x-3)=0 \iff (x+2)\big[(x-1)-(2x-3)\big]=0. $$

**Étape 2 — Résoudre.**
Le crochet vaut $x-1-2x+3=-x+2$. Donc $(x+2)(-x+2)=0$, d'où $x=-2$ ou $x=2$.

**Étape 3 — Calculer la somme.**
La somme des solutions vaut $-2+2=0$. Vérification : pour $x=2$, $(4)(1)=4$ et $(4)(1)=4$ ; pour $x=-2$, les deux membres sont nuls.

> **Conclusion.** La somme des solutions est $\boxed{0}$.`,
    r`**Étape 1 — Calculer chaque membre pour $x=3$.**
À gauche : $(3-3)(3+1)=0\times 4=0$. À droite : $(3-3)(2\times 3-4)=0\times 2=0$.

**Étape 2 — Comparer.**
Les deux membres sont égaux à $0$ lorsque $x=3$. Le nombre $3$ est donc bien solution.

**Étape 3 — Interpréter.**
$x=3$ annule le facteur commun $x-3$ : c'est précisément la solution que l'on perdrait en divisant par $x-3$.

> **Conclusion.** La réponse est « oui » : $x=3$ est solution de l'équation.`,
    r`**Étape 1 — Transposer et factoriser par $x$.**
On a
$$ x^3=x \iff x^3-x=0 \iff x(x^2-1)=0. $$

**Étape 2 — Factoriser $x^2-1$.**
On reconnaît une différence de deux carrés : $x^2-1=(x-1)(x+1)$. Donc $x(x-1)(x+1)=0$, ce qui donne $x=0$, $x=1$ ou $x=-1$.

**Étape 3 — Tester les autres valeurs.**
Pour $x=2$, $2^3=8\neq 2$. Les valeurs $0$, $1$ et $-1$ conviennent : A, B et C sont exactes.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $x=0$ », la proposition B : « $x=1$ » et la proposition C : « $x=-1$ ».`,
    r`**Étape 1 — Transposer et factoriser.**
On a
$$ x^2=7x \iff x^2-7x=0 \iff x(x-7)=0. $$

**Étape 2 — Résoudre.**
Les solutions sont $x=0$ et $x=7$. La solution non nulle est donc $7$.

**Étape 3 — Vérifier.**
Pour $x=7$, $7^2=49$ et $7\times 7=49$. La solution non nulle est bien $7$. L'autre solution est $x=0$, obtenue en factorisant $x(x-7)=0$ ; elle est exclue par la question.

> **Conclusion.** La solution non nulle est $\boxed{7}$.`,
    r`**Étape 1 — Transposer et factoriser par $x$.**
On a
$$ x^3=4x \iff x^3-4x=0 \iff x(x^2-4)=0. $$

**Étape 2 — Factoriser $x^2-4$.**
On reconnaît une différence de deux carrés : $x^2-4=(x-2)(x+2)$. Donc $x(x-2)(x+2)=0$, ce qui donne $x=0$, $x=2$ ou $x=-2$.

**Étape 3 — Éliminer les autres propositions.**
B oublie $x=0$, perdue si l'on divise par $x$. C oublie $x=-2$. D propose $4$, qui ne vérifie pas l'équation. Seule A est exacte.

> **Conclusion.** La bonne réponse est la proposition A : « $S=\{-2\,;\,0\,;\,2\}$ ».`,
    r`**Étape 1 — Transposer et factoriser.**
On a
$$ x^3=9x \iff x^3-9x=0 \iff x(x^2-9)=0. $$

**Étape 2 — Résoudre.**
Or $x^2-9=(x-3)(x+3)$, donc $x(x-3)(x+3)=0$. Les solutions sont $x=0$, $x=3$ et $x=-3$.

**Étape 3 — Compter les solutions.**
Il y a trois solutions réelles distinctes : $-3$, $0$ et $3$. Diviser par $x$ aurait fait perdre la solution $0$.

> **Conclusion.** L'équation admet $\boxed{3}$ solutions réelles.`,
    r`**Étape 1 — Ce que donne la division par $x$.**
En divisant $x^3=x$ par $x$, on obtient $x^2=1$, donc $x=1$ ou $x=-1$. On a bien trouvé deux solutions, mais pas toutes.

**Étape 2 — Résoudre sans diviser.**
On transpose : $x^3-x=0$, puis on factorise : $x(x^2-1)=x(x-1)(x+1)=0$. Les solutions sont $x=0$, $x=1$ et $x=-1$.

**Étape 3 — Conclure.**
La division par $x$ fait perdre la solution $x=0$. Il ne faut donc jamais diviser par une expression qui peut s'annuler.

> **Conclusion.** La réponse est « non » : diviser par $x$ ferait perdre la solution $x=0$.`,
    r`**Étape 1 — Utiliser la règle du produit nul.**
L'équation $(x-1)(x+2)(x-3)=0$ est déjà factorisée. Un produit de facteurs est nul si et seulement si l'un des facteurs est nul.

**Étape 2 — Résoudre chaque facteur.**
$x-1=0$ donne $x=1$ ; $x+2=0$ donne $x=-2$ ; $x-3=0$ donne $x=3$. Les solutions sont donc $1$, $-2$ et $3$.

**Étape 3 — Tester la valeur restante.**
Pour $x=-3$, $(-4)(-1)(-6)=-24\neq 0$. Les valeurs correctes sont A, B et C.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $x=1$ », la proposition B : « $x=-2$ » et la proposition C : « $x=3$ ».`,
    r`**Étape 1 — Transposer et factoriser par $x+1$.**
On ne divise pas par $x+1$. On écrit
$$ (x+1)(x-4)-(x+1)(2x-1)=0 \iff (x+1)\big[(x-4)-(2x-1)\big]=0. $$

**Étape 2 — Simplifier le crochet.**
$(x-4)-(2x-1)=x-4-2x+1=-x-3$. Donc $(x+1)(-x-3)=0$, ce qui donne $x=-1$ ou $x=-3$.

**Étape 3 — Choisir la plus grande solution.**
Les solutions sont $-3$ et $-1$. La plus grande est $-1$. Vérification pour $x=-1$ : les deux membres sont nuls.

> **Conclusion.** La plus grande solution est $\boxed{-1}$.`,
    r`**Étape 1 — Transposer et factoriser par $x-2$.**
On a
$$ (x-2)(x+1)-(x-2)(3x-4)=0 \iff (x-2)\big[(x+1)-(3x-4)\big]=0. $$

**Étape 2 — Résoudre.**
Le crochet vaut $x+1-3x+4=-2x+5$. Donc $(x-2)(-2x+5)=0$, d'où $x=2$ ou $x=\dfrac{5}{2}$.

**Étape 3 — Éliminer les autres propositions.**
A oublie $x=\dfrac{5}{2}$ et B oublie $x=2$ : ces oublis viennent d'une division par $x-2$. D donne $-2$, qui ne convient pas. Seule C est exacte.

> **Conclusion.** La bonne réponse est la proposition C : « $S=\left\{2\,;\,\dfrac{5}{2}\right\}$ ».`,
    r`**Étape 1 — Transposer et factoriser.**
On a
$$ x^3=16x \iff x^3-16x=0 \iff x(x^2-16)=0. $$

**Étape 2 — Résoudre.**
Or $x^2-16=(x-4)(x+4)$, donc $x(x-4)(x+4)=0$. Les solutions sont $x=0$, $x=4$ et $x=-4$.

**Étape 3 — Calculer la somme des carrés.**
On calcule $0^2+4^2+(-4)^2=0+16+16=32$. La somme demandée est donc $32$. On vérifie que $x=0$ est bien solution : $0^3=0=16\times 0$. Les trois solutions sont donc $-4$, $0$ et $4$.

> **Conclusion.** La somme des carrés des solutions est $\boxed{32}$.`,
    r`**Étape 1 — Calculer chaque membre pour $x=1$.**
À gauche : $(1-1)(1+2)=0\times 3=0$. À droite : $(1-1)(1+5)=0\times 6=0$.

**Étape 2 — Comparer.**
Les deux membres sont égaux à $0$ lorsque $x=1$. Le nombre $1$ est donc bien solution.

**Étape 3 — Interpréter.**
$x=1$ annule le facteur commun $x-1$ : c'est la solution que l'on perdrait en divisant par $x-1$. En factorisant, on obtient $(x-1)\big[(x+2)-(x+5)\big]=(x-1)(-3)=0$, donc $x=1$ est l'unique solution.

> **Conclusion.** La réponse est « oui » : $x=1$ est solution de l'équation.`,
    r`**Étape 1 — Tester A.**
A : $x^2=5x \iff x(x-5)=0$, donc $x=0$ ou $x=5$. A a exactement deux solutions.

**Étape 2 — Tester B et C.**
B : $x^3=x \iff x(x-1)(x+1)=0$, donc trois solutions : $-1$, $0$ et $1$. B n'en a pas exactement deux. C : $(x-2)(x+3)=0$ donne $x=2$ ou $x=-3$. C a exactement deux solutions.

**Étape 3 — Tester D.**
D : $(x-1)^2=0$ donne $x=1$, une seule solution. Les équations ayant exactement deux solutions sont A et C.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $x^2=5x$ » et la proposition C : « $(x-2)(x+3)=0$ ».`,
    r`**Étape 1 — Transposer et factoriser par $2x-1$.**
On ne divise pas par $2x-1$. On écrit
$$ (2x-1)(x+3)-(2x-1)(x-2)=0 \iff (2x-1)\big[(x+3)-(x-2)\big]=0. $$

**Étape 2 — Simplifier le crochet.**
$(x+3)-(x-2)=x+3-x+2=5$. L'équation devient donc $5(2x-1)=0$, soit $2x-1=0$ et $x=\dfrac{1}{2}$.

**Étape 3 — Interpréter.**
Diviser par $2x-1$ aurait conduit à $x+3=x-2$, c'est-à-dire $5=0$, une impossibilité : on aurait perdu l'unique solution $x=\dfrac{1}{2}$.

> **Conclusion.** L'unique solution est $\boxed{1/2}$.`,
  ],
  "2nde-equations-p3-s0": [
    r`**Étape 1 — Énoncer le théorème du produit nul.**
Dans $\mathbb{R}$, un produit de deux facteurs est nul si et seulement si l'un au moins des facteurs est nul : $A \times B = 0 \iff A = 0$ ou $B = 0$.

**Étape 2 — Éliminer les distracteurs.**
A impose que les deux facteurs soient nuls à la fois : c'est trop fort, car $0 \times 5 = 0$ avec $B = 5 \neq 0$. C oublie le cas $B = 0$ et $A \neq 0$. D est une condition sur la somme, sans rapport avec le produit : $A = 1$, $B = -1$ donne $A+B = 0$ mais $AB = -1 \neq 0$.

**Étape 3 — Conclure.**
La seule formulation correcte est « $A = 0$ ou $B = 0$ », proposition B.

> **Conclusion.** La bonne réponse est la proposition B : « $A=0$ ou $B=0$ ».`,
    r`**Étape 1 — Appliquer le produit nul.**
$(x-2)(x+5)=0 \iff x-2=0$ ou $x+5=0$. On résout chaque facteur : $x=2$ ou $x=-5$.

**Étape 2 — Comparer les solutions.**
Les deux solutions sont $2$ et $-5$. Comme $-5 < 2$, la plus petite est $-5$.

**Étape 3 — Vérifier.**
Pour $x=-5$ : $(x-2)(x+5)=(-7) \times 0 = 0$. Pour $x=2$ : $0 \times 7 = 0$. Les deux valeurs conviennent bien.

> **Conclusion.** La plus petite solution est $\boxed{-5}$.`,
    r`**Étape 1 — Utiliser la propriété.**
Si $A=0$, alors pour tout réel $B$, le produit $A \times B = 0 \times B = 0$.

**Étape 2 — Interpréter.**
Le théorème du produit nul dit qu'un produit est nul dès que l'un de ses facteurs est nul. Ici le facteur $A$ est nul, donc le produit est nul, quelle que soit la valeur de l'autre facteur.

**Étape 3 — Vérifier sur des exemples.**
Pour $B=7$ : $0 \times 7 = 0$ ; pour $B=-3$ : $0 \times (-3) = 0$. La réponse est donc oui.

> **Conclusion.** La réponse est « oui » : si $A=0$, alors $A \times B=0$ pour tout réel $B$.`,
    r`**Étape 1 — Séparer les facteurs.**
$(x-1)(x+3)=0 \iff x-1=0$ ou $x+3=0$.

**Étape 2 — Résoudre chaque équation.**
$x-1=0$ donne $x=1$ ; $x+3=0$ donne $x=-3$. L'ensemble des solutions est donc $\{1\,;\,-3\}$.

**Étape 3 — Vérifier et éliminer.**
Pour $x=1$ : $0 \times 4 = 0$ ; pour $x=-3$ : $(-4) \times 0 = 0$. A et B confondent les signes des solutions, D oublie la solution $1$. Seule C convient.

> **Conclusion.** La bonne réponse est la proposition C : « $\{1\,;\,-3\}$ ».`,
    r`**Étape 1 — Résoudre l'équation.**
$(2x-4)(x+1)=0 \iff 2x-4=0$ ou $x+1=0$. La première donne $x=2$, la seconde $x=-1$.

**Étape 2 — Calculer la somme.**
Les solutions sont $2$ et $-1$, donc leur somme vaut $2+(-1)=1$.

**Étape 3 — Vérifier.**
Pour $x=2$ : $(4-4)(2+1)=0$ ; pour $x=-1$ : $(2 \times (-1)-4)(-1+1)=0$. Les deux solutions sont correctes et leur somme est bien $1$.

> **Conclusion.** La somme des solutions est $\boxed{1}$.`,
    r`**Étape 1 — Appliquer le produit nul à trois facteurs.**
$(x+4)(x-4)(x+1)=0 \iff x+4=0$ ou $x-4=0$ ou $x+1=0$.

**Étape 2 — Lister les solutions.**
On obtient $x=-4$, $x=4$ ou $x=-1$. L'ensemble des solutions est $\{-4\,;\,4\,;\,-1\}$.

**Étape 3 — Éliminer les distracteurs.**
A oublie la solution $-1$ ; B oublie $4$ ; C donne $1$ au lieu de $-1$ et oublie $4$. Seule D contient les trois solutions, qu'on vérifie facilement en remplaçant $x$ par chacune d'elles.

> **Conclusion.** La bonne réponse est la proposition D : « $\{-4\,;\,4\,;\,-1\}$ ».`,
    r`**Étape 1 — Reconnaître un carré nul.**
$(x-3)^2=0$ s'écrit aussi $(x-3)(x-3)=0$. Par le théorème du produit nul, cela équivaut à $x-3=0$.

**Étape 2 — Résoudre.**
$x-3=0$ donne l'unique solution $x=3$. L'ensemble des solutions est $\{3\}$.

**Étape 3 — Vérifier.**
Pour $x=3$ : $(3-3)^2=0^2=0$. Pour $x=2$ : $(2-3)^2=1 \neq 0$. La solution est bien $3$. On peut aussi remarquer qu'un carré est nul seulement si sa base est nulle : $(x-3)^2=0$ impose directement $x-3=0$.

> **Conclusion.** La solution est $\boxed{3}$.`,
    r`**Étape 1 — Substituer $x=2$ dans le premier facteur.**
Pour $x=2$ : $x-1=1$ et $x-2=0$.

**Étape 2 — Calculer le produit.**
$(x-1)(x-2) = 1 \times 0 = 0$. Le produit est nul, donc $2$ est bien solution de l'équation.

**Étape 3 — Interpréter.**
Le théorème du produit nul dit que le produit s'annule dès qu'un facteur est nul ; ici le second facteur $x-2$ vaut $0$ lorsque $x=2$. La réponse est oui.

> **Conclusion.** La réponse est « oui » : $2$ est solution de $(x-1)(x-2)=0$.`,
    r`**Étape 1 — Vérifier A et C.**
- A : pour $x=3$, le facteur $x-3$ vaut $0$, donc le produit est nul. $3$ est solution.
- C : $2x-6=0 \iff x=3$, donc $x=3$ annule le premier facteur. $3$ est solution.

**Étape 2 — Vérifier D.**
Pour $x=3$, le facteur $x-3$ vaut $0$, donc $(x-3)(x^2+1)=0 \times 10 = 0$. $3$ est solution.

**Étape 3 — Réfuter B.**
Pour $x=3$ : $(3+3)(3-1)=6 \times 2=12 \neq 0$. Donc $3$ n'est pas solution de B. Les bonnes réponses sont A, C et D.

> **Conclusion.** La bonne réponse est la proposition A : « $(x-3)(x+2)=0$ », la proposition C : « $(2x-6)(x+5)=0$ » et la proposition D : « $(x-3)(x^2+1)=0$ ».`,
    r`**Étape 1 — Résoudre l'équation.**
$x(3x+12)=0 \iff x=0$ ou $3x+12=0$. La seconde équation donne $3x=-12$, soit $x=-4$.

**Étape 2 — Identifier la solution non nulle.**
Les solutions sont $0$ et $-4$. La solution non nulle est donc $-4$.

**Étape 3 — Vérifier.**
Pour $x=-4$ : $(-4) \times (3 \times (-4)+12) = (-4) \times 0 = 0$. La valeur $-4$ convient bien. Pour $x=0$, le produit vaut aussi $0$, mais c'est la solution nulle qu'il fallait écarter.

> **Conclusion.** La solution non nulle est $\boxed{-4}$.`,
    r`**Étape 1 — Séparer les facteurs.**
$(3x-2)(x^2+1)=0 \iff 3x-2=0$ ou $x^2+1=0$.

**Étape 2 — Résoudre chaque équation.**
$3x-2=0$ donne $x=\dfrac{2}{3}$. En revanche, $x^2+1=0$ équivaut à $x^2=-1$, ce qui est impossible dans $\mathbb{R}$ car $x^2 \ge 0$.

**Étape 3 — Conclure et éliminer.**
L'unique solution est donc $\dfrac{2}{3}$. A ajoute à tort les solutions de $x^2+1=0$ ; C est une erreur de signe ; D oublie la solution. Seule B convient.

> **Conclusion.** La bonne réponse est la proposition B : « $\left\{\dfrac{2}{3}\right\}$ ».`,
    r`**Étape 1 — Appliquer le produit nul.**
$(x-1)(x+2)(x-3)=0 \iff x-1=0$ ou $x+2=0$ ou $x-3=0$. Les solutions sont $1$, $-2$ et $3$.

**Étape 2 — Calculer la somme.**
$1+(-2)+3 = 1-2+3 = 2$.

**Étape 3 — Vérifier.**
Chaque valeur annule l'un des trois facteurs : $1-1=0$, $-2+2=0$, $3-3=0$. La somme des trois solutions est bien $2$. Il n'y a pas d'autre solution, car un produit de trois facteurs ne s'annule que si l'un d'eux est nul.

> **Conclusion.** La somme des solutions est $\boxed{2}$.`,
    r`**Étape 1 — Généraliser le théorème.**
Le théorème du produit nul s'étend à un nombre fini de facteurs : un produit est nul si et seulement si l'un au moins de ses facteurs est nul.

**Étape 2 — Appliquer à trois facteurs.**
Ainsi $A \times B \times C=0$ équivaut à $A=0$ ou $B=0$ ou $C=0$.

**Étape 3 — Vérifier.**
Si l'un des trois réels est nul, le produit est nul. Réciproquement, si les trois facteurs étaient non nuls, leur produit serait non nul. La réponse est donc oui.

> **Conclusion.** La réponse est « oui » : $A \times B \times C=0$ implique $A=0$ ou $B=0$ ou $C=0$.`,
    r`**Étape 1 — Factoriser $x^2-4$.**
$x^2-4=(x-2)(x+2)$, donc $(x^2-4)(x+3)=(x-2)(x+2)(x+3)$.

**Étape 2 — Appliquer le produit nul.**
$(x-2)(x+2)(x+3)=0 \iff x=2$ ou $x=-2$ ou $x=-3$. L'ensemble des solutions est $\{-3\,;\,-2\,;\,2\}$.

**Étape 3 — Éliminer les distracteurs.**
A oublie la solution $-3$ ; C oublie $-2$ ; D donne $3$ au lieu de $-3$. Seule B contient les trois solutions. On vérifie que $x=2$ annule $x-2$, $x=-2$ annule $x+2$ et $x=-3$ annule $x+3$.

> **Conclusion.** La bonne réponse est la proposition B : « $\{-3\,;\,-2\,;\,2\}$ ».`,
    r`**Étape 1 — Analyser les facteurs.**
$(x-1)(x^2+4)=0 \iff x-1=0$ ou $x^2+4=0$.

**Étape 2 — Résoudre chaque équation.**
$x-1=0$ donne $x=1$. L'équation $x^2+4=0$ équivaut à $x^2=-4$, impossible dans $\mathbb{R}$ car $x^2 \ge 0$ pour tout réel $x$.

**Étape 3 — Compter les solutions.**
Le second facteur ne s'annule jamais : l'équation admet donc une seule solution, $x=1$.

> **Conclusion.** L'équation possède $\boxed{1}$ solution réelle.`,
    r`**Étape 1 — Séparer les trois facteurs.**
$(x-1)(x+2)(2x-3)=0 \iff x-1=0$ ou $x+2=0$ ou $2x-3=0$. Les solutions sont $1$, $-2$ et $\dfrac{3}{2}=1{,}5$.

**Étape 2 — Comparer.**
On a $-2 < 1 < 1{,}5$. La plus grande solution est donc $\dfrac{3}{2}$.

**Étape 3 — Vérifier.**
Pour $x=1{,}5$ : $2x-3=0$, donc le produit est nul. Les deux autres solutions sont plus petites.

> **Conclusion.** La plus grande solution est $\boxed{1.5}$.`,
    r`**Étape 1 — Factoriser $x^2-1$.**
$x^2-1=(x-1)(x+1)$, donc l'équation devient $(x-1)(x+1)(x+2)(x-4)=0$.

**Étape 2 — Appliquer le produit nul.**
Chaque facteur peut être nul : $x-1=0$ donne $x=1$ ; $x+1=0$ donne $x=-1$ ; $x+2=0$ donne $x=-2$ ; $x-4=0$ donne $x=4$. L'ensemble des solutions est $\{-2\,;\,-1\,;\,1\,;\,4\}$.

**Étape 3 — Éliminer les distracteurs.**
B oublie $-2$ ; C oublie $4$ ; D oublie $-1$. Seule A contient les quatre solutions.

> **Conclusion.** La bonne réponse est la proposition A : « $\{-2\,;\,-1\,;\,1\,;\,4\}$ ».`,
    r`**Étape 1 — Résoudre l'équation en fonction de $m$.**
$(x-2)(x+m)=0 \iff x-2=0$ ou $x+m=0$, soit $x=2$ ou $x=-m$.

**Étape 2 — Imposer deux solutions distinctes.**
Les deux solutions sont distinctes si et seulement si $-m \neq 2$, c'est-à-dire $m \neq -2$. Si $m=-2$, l'équation s'écrit $(x-2)(x-2)=0$, donc $(x-2)^2=0$, qui n'a qu'une solution, $x=2$.

**Étape 3 — Conclure.**
La valeur à exclure est donc $m=-2$. Pour $m=0$, par exemple, les solutions sont $2$ et $0$, bien distinctes.

> **Conclusion.** La valeur à exclure est $\boxed{-2}$.`,
    r`**Étape 1 — Analyser A.**
$(x-3)(x+5)=0 \iff x=3$ ou $x=-5$ : deux solutions distinctes. A convient.

**Étape 2 — Analyser B et C.**
- B : $(x-3)(x^2+1)=0 \iff x=3$ ou $x^2=-1$ ; la seconde équation est impossible. Une seule solution. B ne convient pas.
- C : $(x-3)^2=0 \iff x=3$ : une seule solution. C ne convient pas.

**Étape 3 — Analyser D.**
$x(x-4)(x^2+1)=0 \iff x=0$ ou $x=4$ ou $x^2=-1$. Les solutions sont $0$ et $4$ : deux solutions distinctes. D convient.

> **Conclusion.** La bonne réponse est la proposition A : « $(x-3)(x+5)=0$ » et la proposition D : « $x(x-4)(x^2+1)=0$ ».`,
    r`**Étape 1 — Appliquer le produit nul.**
$(x-1)(x-2)(x-3)(x-4)=0 \iff x=1$ ou $x=2$ ou $x=3$ ou $x=4$.

**Étape 2 — Calculer la somme.**
$1+2+3+4 = 10$.

**Étape 3 — Vérifier.**
Chaque entier de $1$ à $4$ annule l'un des quatre facteurs, et aucun autre réel ne peut annuler le produit puisque les quatre facteurs ne s'annulent qu'en ces valeurs. La somme est bien $10$.

> **Conclusion.** La somme des solutions est $\boxed{10}$.`,
  ],
  "2nde-equations-p3-s1": [
    r`**Étape 1 — Rappeler la conséquence majeure.**
Le théorème du produit nul permet de résoudre une équation lorsque celle-ci est écrite sous la forme d'un produit égal à zéro : $A \times B=0 \iff A=0$ ou $B=0$.

**Étape 2 — Éliminer les distracteurs.**
Une somme égale à $0$ ne permet pas de conclure facteur par facteur : $(-2)+2=0$ sans qu'aucun terme soit nul. Un produit égal à $2$ ne donne aucune information du type « l'un des facteurs vaut $2$ » : $1 \times 2=2$ mais aussi $4 \times 0{,}5=2$. Un quotient nul se traite avec un numérateur nul, pas avec le produit nul.

**Étape 3 — Conclure.**
Il faut donc d'abord obtenir un produit égal à $0$, ce qui correspond à la proposition B.

> **Conclusion.** La bonne réponse est la proposition B : « un produit égal à $0$ ».`,
    r`**Étape 1 — Factoriser par $x$.**
$x^2-5x = x \times x-5x = x(x-5)$. L'équation devient donc $x(x-5)=0$.

**Étape 2 — Appliquer le produit nul.**
$x(x-5)=0 \iff x=0$ ou $x-5=0$, c'est-à-dire $x=0$ ou $x=5$. Les solutions sont $0$ et $5$.

**Étape 3 — Comparer et vérifier.**
La plus grande solution est $5$. Pour $x=5$ : $5^2-5 \times 5=25-25=0$. Pour $x=0$ : $0^2-5 \times 0=0$. Les deux solutions sont correctes.

> **Conclusion.** La plus grande solution est $\boxed{5}$.`,
    r`**Étape 1 — Chercher un contre-exemple.**
La règle évoquée serait : « si $A \times B=2$, alors $A=2$ ou $B=2$ ». Pour la réfuter, il suffit de trouver deux réels dont le produit vaut $2$ sans qu'aucun ne vaille $2$.

**Étape 2 — Tester des valeurs.**
Prenons $A=1$ et $B=2$ : le produit vaut $2$ et $B=2$, la règle fonctionne pour cet exemple. Prenons plutôt $A=4$ et $B=\dfrac{1}{2}$ : alors $A \times B = 4 \times 0{,}5 = 2$, mais $A \neq 2$ et $B \neq 2$.

**Étape 3 — Conclure.**
Le théorème du produit nul ne s'applique qu'à un produit égal à $0$, jamais à un produit égal à $2$. La réponse est donc non.

> **Conclusion.** La réponse est « non » : avec $A=4$ et $B=\dfrac{1}{2}$, on a $A \times B=2$ sans avoir $A=2$ ni $B=2$.`,
    r`**Étape 1 — Mettre en évidence le facteur commun.**
$x^2+3x = x \times x+3x = x(x+3)$. L'équation $x^2+3x=0$ s'écrit donc $x(x+3)=0$.

**Étape 2 — Appliquer le produit nul.**
$x(x+3)=0 \iff x=0$ ou $x+3=0$, soit $x=0$ ou $x=-3$. L'ensemble des solutions est $\{0\,;\,-3\}$.

**Étape 3 — Éliminer les distracteurs.**
B développe $(x+3)^2=x^2+6x+9$, qui n'est pas $x^2+3x$. C oublie la solution $-3$. D ajoute $3$ au second membre, ce qui change l'équation. Seule A donne une équation équivalente.

> **Conclusion.** La bonne réponse est la proposition A : « $x(x+3)=0$ ».`,
    r`**Étape 1 — Factoriser l'expression.**
$2x^2+6x = 2x(x+3)$. L'équation $2x^2+6x=0$ équivaut donc à $2x(x+3)=0$.

**Étape 2 — Appliquer le produit nul.**
Un produit de facteurs est nul si l'un des facteurs est nul : $2x=0$ ou $x+3=0$. On obtient $x=0$ ou $x=-3$.

**Étape 3 — Comparer et vérifier.**
Les solutions sont $0$ et $-3$ ; la plus petite est $-3$. Pour $x=-3$ : $2 \times (-3)^2+6 \times (-3)=18-18=0$. Pour $x=0$ : $0=0$.

> **Conclusion.** La plus petite solution est $\boxed{-3}$.`,
    r`**Étape 1 — Identifier la forme produit nul.**
L'équation $(x-1)(x+2)=0$ est déjà un produit de deux facteurs égal à zéro. Le théorème du produit nul s'applique directement.

**Étape 2 — Écrire l'équivalence.**
$(x-1)(x+2)=0 \iff x-1=0$ ou $x+2=0$. On obtient $x=1$ ou $x=-2$.

**Étape 3 — Éliminer les distracteurs.**
B exige que les deux facteurs soient nuls simultanément, ce qui est impossible ici ($1 \neq -2$). C oublie la solution $-2$. D remplace le produit par la somme des facteurs, ce qui n'a aucun sens. Seule A traduit correctement le théorème.

> **Conclusion.** La bonne réponse est la proposition A : « $x-1=0$ ou $x+2=0$ ».`,
    r`**Étape 1 — Reconnaître une différence de carrés.**
$x^2-9 = x^2-3^2 = (x-3)(x+3)$. L'équation devient $(x-3)(x+3)=0$.

**Étape 2 — Appliquer le produit nul.**
$(x-3)(x+3)=0 \iff x-3=0$ ou $x+3=0$, donc $x=3$ ou $x=-3$. Les solutions sont $-3$ et $3$.

**Étape 3 — Vérifier.**
Pour $x=3$ : $3^2-9=9-9=0$. Pour $x=-3$ : $(-3)^2-9=9-9=0$. La solution positive est bien $3$.

> **Conclusion.** La solution positive est $\boxed{3}$.`,
    r`**Étape 1 — Factoriser le premier membre.**
$x^2-4x = x(x-4)$. Donc l'équation $x^2-4x=0$ s'écrit $x(x-4)=0$.

**Étape 2 — Résoudre l'équation obtenue.**
$x(x-4)=0 \iff x=0$ ou $x=4$. L'ensemble des solutions est $\{0\,;\,4\}$.

**Étape 3 — Comparer les deux équations.**
Les deux équations ont le même ensemble de solutions $\{0\,;\,4\}$ et sont équivalentes par factorisation. La réponse est donc oui.

> **Conclusion.** La réponse est « oui » : $x^2-4x=0$ équivaut à $x(x-4)=0$.`,
    r`**Étape 1 — Vérifier A et C.**
- A : $(x-1)(x+2)=0$ est un produit de deux facteurs égal à zéro. Vraie.
- C : $x(2x-5)=0$ est un produit de deux facteurs égal à zéro. Vraie.

**Étape 2 — Réfuter B.**
$x^2-3x=0$ est une somme (différence) de deux termes, pas un produit. Il faut d'abord factoriser en $x(x-3)=0$ pour appliquer le théorème. B ne convient pas.

**Étape 3 — Réfuter D.**
$(x+1)(x-1)=1$ est un produit, mais il n'est pas égal à zéro : la règle du produit nul ne s'applique pas. D ne convient pas.

> **Conclusion.** La bonne réponse est la proposition A : « $(x-1)(x+2)=0$ » et la proposition C : « $x(2x-5)=0$ ».`,
    r`**Étape 1 — Factoriser par $3x$.**
$3x^2-12x = 3x(x-4)$. L'équation équivaut donc à $3x(x-4)=0$.

**Étape 2 — Appliquer le produit nul.**
$3x=0$ ou $x-4=0$, donc $x=0$ ou $x=4$. Les solutions sont $0$ et $4$.

**Étape 3 — Calculer la somme.**
$0+4=4$. On vérifie : pour $x=4$, $3 \times 16-12 \times 4=48-48=0$ ; pour $x=0$, l'expression vaut $0$. La somme est bien $4$.

> **Conclusion.** La somme des solutions est $\boxed{4}$.`,
    r`**Étape 1 — Regrouper dans un même membre.**
On ne divise pas par $x+3$, car ce facteur peut être nul. On transpose à la place : $(x-1)(x+3)-(x+3)=0$.

**Étape 2 — Factoriser par $x+3$.**
$(x-1)(x+3)-(x+3) = (x+3)\bigl((x-1)-1\bigr) = (x+3)(x-2)$. L'équation équivaut donc à $(x+3)(x-2)=0$.

**Étape 3 — Éliminer les distracteurs.**
B développe $(x-3)(x-2)=x^2-5x+6$, qui n'est pas équivalent. C n'a pas soustrait $1$ dans la parenthèse. D garde un second membre $2$ au lieu de $0$. Seule A donne le produit nul correct, de solutions $-3$ et $2$.

> **Conclusion.** La bonne réponse est la proposition A : « $(x+3)(x-2)=0$ ».`,
    r`**Étape 1 — Identifier les deux solutions.**
$(2x-1)(x+4)=0 \iff 2x-1=0$ ou $x+4=0$. La première donne $x=\dfrac{1}{2}=0{,}5$ ; la seconde donne $x=-4$.

**Étape 2 — Additionner.**
La somme vaut $\dfrac{1}{2}+(-4) = 0{,}5-4 = -3{,}5$.

**Étape 3 — Vérifier.**
Pour $x=0{,}5$ : $2 \times 0{,}5-1=0$. Pour $x=-4$ : $-4+4=0$. Les deux solutions sont exactes et leur somme est $-3{,}5$.

> **Conclusion.** La somme des solutions est $\boxed{-3.5}$.`,
    r`**Étape 1 — Montrer le danger de la division.**
Si l'on divise les deux membres de $x^2=5x$ par $x$, il faut supposer $x \neq 0$. Or $x=0$ est bien solution de l'équation initiale, puisque $0^2=5 \times 0=0$.

**Étape 2 — Résoudre correctement.**
On transpose : $x^2-5x=0$, puis on factorise : $x(x-5)=0$. Les solutions sont $x=0$ ou $x=5$.

**Étape 3 — Conclure.**
La division par $x$ ferait perdre la solution $x=0$ : il ne faut donc pas diviser sans discussion. La réponse est non.

> **Conclusion.** La réponse est « non » : diviser par $x$ ferait perdre la solution $x=0$ ; il faut factoriser $x(x-5)=0$.`,
    r`**Étape 1 — Transposer et factoriser.**
$x^2=3x \iff x^2-3x=0 \iff x(x-3)=0$.

**Étape 2 — Appliquer le produit nul.**
$x(x-3)=0 \iff x=0$ ou $x-3=0$, soit $x=0$ ou $x=3$. L'ensemble des solutions est $\{0\,;\,3\}$.

**Étape 3 — Éliminer les distracteurs.**
A oublie $0$, ce qui correspond à l'erreur de division par $x$. B oublie $3$. C donne $-3$ au lieu de $3$, car $x-3=0$ donne $x=3$. Seule D convient.

> **Conclusion.** La bonne réponse est la proposition D : « $\{0\,;\,3\}$ ».`,
    r`**Étape 1 — Factoriser par $x$.**
$x^2+7x = x(x+7)$. L'équation $x^2+7x=0$ équivaut à $x(x+7)=0$.

**Étape 2 — Résoudre.**
$x(x+7)=0 \iff x=0$ ou $x+7=0$, donc $x=0$ ou $x=-7$. La solution non nulle est $-7$.

**Étape 3 — Vérifier.**
Pour $x=-7$ : $(-7)^2+7 \times (-7)=49-49=0$. La valeur $x=0$ est l'autre solution, mais c'est la solution nulle à écarter. En effet, $0^2+7 \times 0=0$ : l'équation a bien deux solutions distinctes, $0$ et $-7$, et la question demande celle qui n'est pas nulle.

> **Conclusion.** La solution non nulle est $\boxed{-7}$.`,
    r`**Étape 1 — Factoriser par $x$.**
$x^3-4x = x(x^2-4)$. Puis on reconnaît une différence de carrés : $x^2-4=(x-2)(x+2)$. Donc $x^3-4x=x(x-2)(x+2)$.

**Étape 2 — Appliquer le produit nul.**
$x(x-2)(x+2)=0 \iff x=0$ ou $x=2$ ou $x=-2$. L'équation admet trois solutions : $-2$, $0$ et $2$.

**Étape 3 — Vérifier.**
Pour $x=2$ : $8-8=0$ ; pour $x=-2$ : $-8+8=0$ ; pour $x=0$ : $0$. Il y a bien trois solutions réelles distinctes.

> **Conclusion.** L'équation possède $\boxed{3}$ solutions réelles.`,
    r`**Étape 1 — Regrouper dans un même membre.**
$(x+1)(x-2)=(x+1)(2x-3) \iff (x+1)(x-2)-(x+1)(2x-3)=0$.

**Étape 2 — Factoriser par $x+1$.**
$(x+1)\bigl((x-2)-(2x-3)\bigr) = (x+1)(x-2-2x+3) = (x+1)(-x+1)$. L'équation équivaut à $(x+1)(1-x)=0$.

**Étape 3 — Résoudre et éliminer.**
$x+1=0$ ou $1-x=0$ donnent $x=-1$ ou $x=1$. Les solutions sont donc $\{-1\,;\,1\}$. On vérifie pour $x=1$ : $2 \times (-1)=-2$ et $2 \times (-1)=-2$ ; pour $x=-1$, les deux membres valent $0$. Seule C convient.

> **Conclusion.** La bonne réponse est la proposition C : « $\{-1\,;\,1\}$ ».`,
    r`**Étape 1 — Transposer et factoriser.**
$(x-2)^2=(x-2)(x+5) \iff (x-2)^2-(x-2)(x+5)=0$. On factorise par $x-2$ : $(x-2)\bigl((x-2)-(x+5)\bigr)=0$.

**Étape 2 — Simplifier le second facteur.**
$(x-2)-(x+5)=x-2-x-5=-7$. L'équation devient $(x-2) \times (-7)=0$, ce qui équivaut à $x-2=0$, donc $x=2$.

**Étape 3 — Vérifier.**
Pour $x=2$ : $(2-2)^2=0$ et $(2-2)(2+5)=0$. Pour $x=0$ : $(-2)^2=4$ mais $(-2)(5)=-10 \neq 4$. Il n'y a donc pas d'autre solution, car le facteur $-7$ n'est jamais nul : il ne faut pas diviser par $x-2$ mais factoriser.

> **Conclusion.** La solution est $\boxed{2}$.`,
    r`**Étape 1 — Vérifier A et C.**
- A : $x^2-4x=x(x-4)$, donc les solutions sont $0$ et $4$. Vraie.
- C : $x^2=4x \iff x^2-4x=0 \iff x(x-4)=0$, donc les solutions sont $0$ et $4$. Vraie.

**Étape 2 — Réfuter B.**
$x(x+4)=0 \iff x=0$ ou $x=-4$. L'ensemble des solutions est $\{0\,;\,-4\}$, et non $\{0\,;\,4\}$. Fausse.

**Étape 3 — Réfuter D.**
$(x-4)(x+1)=0 \iff x=4$ ou $x=-1$. L'ensemble est $\{-1\,;\,4\}$, différent de $\{0\,;\,4\}$. Fausse.

> **Conclusion.** La bonne réponse est la proposition A : « $x^2-4x=0$ » et la proposition C : « $x^2=4x$ ».`,
    r`**Étape 1 — Factoriser entièrement.**
$x^2-4=(x-2)(x+2)$, donc $(x^2-4)(x+1)=(x-2)(x+2)(x+1)$. L'équation équivaut à $(x-2)(x+2)(x+1)=0$.

**Étape 2 — Appliquer le produit nul.**
$x-2=0$ ou $x+2=0$ ou $x+1=0$, ce qui donne $x=2$, $x=-2$ ou $x=-1$. Les solutions sont $-2$, $-1$ et $2$.

**Étape 3 — Calculer la somme et vérifier.**
$(-2)+(-1)+2 = -1$. Chaque valeur annule l'un des facteurs ; la somme est bien $-1$.

> **Conclusion.** La somme des solutions est $\boxed{-1}$.`,
  ],
  "2nde-equations-p3-s2": [
    r`**Étape 1 — Développer le premier membre.**
$(x-1)(x-2)=x^2-2x-x+2=x^2-3x+2$. L'équation devient donc $x^2-3x+2=2$.

**Étape 2 — Transposer puis factoriser.**
En retranchant $2$ aux deux membres : $x^2-3x+2-2=0$, soit $x^2-3x=0$. On factorise par $x$ : $x(x-3)=0$.

**Étape 3 — Éliminer les distracteurs.**
Le théorème du produit nul ne s'applique qu'à un produit égal à zéro. A et C traitent à tort l'équation comme $(x-1)(x-2)=0$ ; D a ajouté $2$ au lieu de le retrancher, car $2+2=4$. Seule B est équivalente.

> **Conclusion.** La bonne réponse est la proposition B : « $x^2-3x=0$ ».`,
    r`**Étape 1 — Se ramener à un produit nul.**
On développe : $(x-1)(x-2)=x^2-3x+2$. L'équation $x^2-3x+2=2$ devient, en retranchant $2$ : $x^2-3x=0$, soit $x(x-3)=0$.

**Étape 2 — Appliquer le théorème du produit nul.**
$x(x-3)=0 \iff x=0$ ou $x-3=0$, donc $x=0$ ou $x=3$. Les solutions sont $0$ et $3$.

**Étape 3 — Comparer et vérifier.**
La plus petite est $0$. Pour $x=0$ : $(0-1)(0-2)=(-1) \times (-2)=2$. Pour $x=3$ : $(3-1)(3-2)=2 \times 1=2$. Les deux solutions conviennent.

> **Conclusion.** La plus petite solution est $\boxed{0}$.`,
    r`**Étape 1 — Tester la règle proposée.**
La règle « $x-1=2$ ou $x-2=2$ » donne $x=3$ ou $x=4$.

**Étape 2 — Vérifier ces valeurs.**
Pour $x=3$ : $(3-1)(3-2)=2 \times 1=2$, donc $3$ est bien solution. Pour $x=4$ : $(4-1)(4-2)=3 \times 2=6 \neq 2$, donc $4$ n'est pas solution.

**Étape 3 — Montrer que la règle oublie aussi une solution.**
La résolution correcte donne $x^2-3x=0$, soit $x(x-3)=0$, donc $x=0$ ou $x=3$. La règle proposée oublie $x=0$ et ajoute à tort $x=4$ : elle n'est pas équivalente. La réponse est non.

> **Conclusion.** La réponse est « non » : $(x-1)(x-2)=2$ n'équivaut pas à « $x-1=2$ ou $x-2=2$ ».`,
    r`**Étape 1 — Utiliser la propriété du produit.**
Si $A \times B=2$ et si $A=0$, alors $A \times B=0$, ce qui contredit $2$. De même $B \neq 0$. Donc $A$ et $B$ sont tous deux non nuls.

**Étape 2 — Réfuter « $A=2$ ou $B=2$ ».**
Avec $A=4$ et $B=\dfrac{1}{2}=0{,}5$, on a $A \times B=2$ alors que ni $A$ ni $B$ ne vaut $2$. La proposition B est fausse.

**Étape 3 — Réfuter C et D.**
C est impossible car un facteur nul annulerait le produit. Pour D, $A=1$ et $B=2$ donnent un produit égal à $2$ sans que $A$ et $B$ soient égaux. Seule A est correcte.

> **Conclusion.** La bonne réponse est la proposition A : « $A$ et $B$ sont non nuls ».`,
    r`**Étape 1 — Développer et transposer.**
$(x+1)(x-2)=x^2-2x+x-2=x^2-x-2$. L'équation $x^2-x-2=4$ équivaut à $x^2-x-6=0$.

**Étape 2 — Factoriser.**
On cherche deux nombres de somme $-1$ et de produit $-6$ : ce sont $-3$ et $2$. Donc $x^2-x-6=(x-3)(x+2)$, et $(x-3)(x+2)=0 \iff x=3$ ou $x=-2$.

**Étape 3 — Comparer et vérifier.**
Les solutions sont $-2$ et $3$ ; la plus petite est $-2$. Pour $x=-2$ : $(-1) \times (-4)=4$ ; pour $x=3$ : $4 \times 1=4$. Les deux valeurs sont bien solutions.

> **Conclusion.** La plus petite solution est $\boxed{-2}$.`,
    r`**Étape 1 — Transformer l'équation.**
$(x-1)(x-2)=x^2-3x+2$, donc $(x-1)(x-2)=2 \iff x^2-3x+2=2 \iff x^2-3x=0$.

**Étape 2 — Résoudre.**
$x^2-3x=0 \iff x(x-3)=0 \iff x=0$ ou $x=3$. L'ensemble des solutions est donc $\{0\,;\,3\}$.

**Étape 3 — Éliminer les distracteurs.**
A donne les valeurs qui annulent chaque facteur, ce qui résout $(x-1)(x-2)=0$ et non $=2$ : pour $x=1$, le produit vaut $0$. C et D contiennent des valeurs qui ne vérifient pas l'équation, par exemple $x=2$ donne $0 \neq 2$. Seule B convient.

> **Conclusion.** La bonne réponse est la proposition B : « $\{0\,;\,3\}$ ».`,
    r`**Étape 1 — Développer et transposer.**
$(x+2)(x-1)=x^2-x+2x-2=x^2+x-2$. L'équation $x^2+x-2=4$ équivaut à $x^2+x-6=0$.

**Étape 2 — Factoriser.**
Deux nombres de somme $1$ et de produit $-6$ sont $3$ et $-2$. Donc $x^2+x-6=(x+3)(x-2)$, et les solutions sont $x=-3$ ou $x=2$.

**Étape 3 — Calculer la somme et vérifier.**
La somme vaut $(-3)+2=-1$. Pour $x=-3$ : $(-1) \times (-4)=4$ ; pour $x=2$ : $4 \times 1=4$. Les deux solutions sont exactes.

> **Conclusion.** La somme des solutions est $\boxed{-1}$.`,
    r`**Étape 1 — Remplacer $x$ par $2$.**
Dans le premier facteur : $2-1=1$. Dans le second facteur : $2-2=0$.

**Étape 2 — Calculer le produit.**
$(2-1)(2-2)=1 \times 0=0$. Or le second membre de l'équation vaut $2$, et $0 \neq 2$.

**Étape 3 — Conclure.**
Le réel $2$ annule le produit, mais l'équation demande que le produit vaille $2$ : $2$ n'est donc pas solution. C'est justement le piège du contre-exemple $(x-1)(x-2)=2$, où l'on ne peut pas écrire « $x-2=0$ » puisque le second membre n'est pas nul.

> **Conclusion.** La réponse est « non » : $2$ n'est pas solution de $(x-1)(x-2)=2$.`,
    r`**Étape 1 — Étudier A.**
$(x-1)(x-2)=2 \iff x^2-3x=0 \iff x(x-3)=0$, donc les solutions sont $0$ et $3$. A convient.

**Étape 2 — Étudier B.**
$x^2-3x=0 \iff x(x-3)=0 \iff x=0$ ou $x=3$. B a bien pour solutions $0$ et $3$. B convient.

**Étape 3 — Réfuter C et D.**
Pour C, $x=0$ donne $0 \times (-3)=0 \neq 2$ : $0$ n'est pas solution. Pour D, $x=0$ donne $(-3) \times (-1)=3 \neq 2$ : $0$ n'est pas solution non plus. Les seules bonnes réponses sont A et B.

> **Conclusion.** La bonne réponse est la proposition A : « $(x-1)(x-2)=2$ » et la proposition B : « $x^2-3x=0$ ».`,
    r`**Étape 1 — Trouver les solutions.**
$(x-1)(x-2)=2 \iff x^2-3x+2=2 \iff x^2-3x=0 \iff x(x-3)=0$. Les solutions sont $0$ et $3$.

**Étape 2 — Calculer la différence.**
La plus grande solution est $3$, la plus petite est $0$. Leur différence vaut $3-0=3$.

**Étape 3 — Vérifier.**
Pour $x=3$ : $(3-1)(3-2)=2 \times 1=2$ ; pour $x=0$ : $(-1) \times (-2)=2$. L'écart entre les deux solutions est bien $3$.

> **Conclusion.** La différence demandée est $\boxed{3}$.`,
    r`**Étape 1 — Développer le premier membre.**
$(x-1)(x-2)=x^2-3x+2$. L'équation s'écrit $x^2-3x+2=2$.

**Étape 2 — Transposer le second membre.**
On retranche $2$ aux deux membres : $x^2-3x+2-2=0$, soit $x^2-3x=0$. C'est la transformation de la proposition A.

**Étape 3 — Éliminer les distracteurs.**
B remplace le second membre $2$ par $0$, ce qui change l'équation. C découpe le produit en écrivant que chaque facteur vaut $2$, règle inventée qui ne s'applique jamais à un produit non nul. D se trompe dans la soustraction : $2-2=0$ et non $4$. Seule A est correcte.

> **Conclusion.** La bonne réponse est la proposition A : « $(x-1)(x-2)-2=0 \iff x^2-3x=0$ ».`,
    r`**Étape 1 — Développer et transposer.**
$(x-2)(x+3)=x^2+3x-2x-6=x^2+x-6$. L'équation $x^2+x-6=6$ équivaut à $x^2+x-12=0$.

**Étape 2 — Factoriser.**
Deux nombres de somme $1$ et de produit $-12$ sont $4$ et $-3$. Donc $x^2+x-12=(x+4)(x-3)$, et les solutions sont $x=-4$ ou $x=3$.

**Étape 3 — Comparer et vérifier.**
La plus grande solution est $3$. Pour $x=3$ : $(3-2)(3+3)=1 \times 6=6$ ; pour $x=-4$ : $(-6) \times (-1)=6$. Les deux valeurs conviennent.

> **Conclusion.** La plus grande solution est $\boxed{3}$.`,
    r`**Étape 1 — Remplacer $x$ par $0$.**
Dans le premier facteur : $2 \times 0-1=-1$. Dans le second facteur : $0+2=2$.

**Étape 2 — Calculer le produit.**
$(2 \times 0-1)(0+2)=(-1) \times 2=-2$. Or le second membre vaut $2$, et $-2 \neq 2$.

**Étape 3 — Conclure.**
Le réel $0$ ne vérifie pas l'équation : il n'est pas solution. Pour retrouver les solutions, il faut développer avant de transposer, puis factoriser, car le second membre $2$ n'est pas nul.

> **Conclusion.** La réponse est « non » : $0$ n'est pas solution de $(2x-1)(x+2)=2$.`,
    r`**Étape 1 — Développer et transposer.**
$(x-2)(x+1)=x^2+x-2x-2=x^2-x-2$. L'équation $x^2-x-2=4$ équivaut à $x^2-x-6=0$.

**Étape 2 — Factoriser.**
Deux nombres de somme $-1$ et de produit $-6$ sont $-3$ et $2$. Donc $x^2-x-6=(x-3)(x+2)$, et les solutions sont $x=3$ ou $x=-2$.

**Étape 3 — Éliminer les distracteurs.**
L'ensemble des solutions est $\{-2\,;\,3\}$. A donne les valeurs qui annulent les facteurs du produit initial, ce qui résout $=0$. B, C et D contiennent des valeurs fausses : $x=2$ donne $0 \neq 4$ et $x=-1$ donne $0 \neq 4$. Seule D est correcte.

> **Conclusion.** La bonne réponse est la proposition D : « $\{-2\,;\,3\}$ ».`,
    r`**Étape 1 — Développer et transposer.**
$(x+4)(x-1)=x^2-x+4x-4=x^2+3x-4$. L'équation $x^2+3x-4=6$ équivaut à $x^2+3x-10=0$.

**Étape 2 — Factoriser.**
Deux nombres de somme $3$ et de produit $-10$ sont $5$ et $-2$. Donc $x^2+3x-10=(x+5)(x-2)$, et les solutions sont $x=-5$ ou $x=2$.

**Étape 3 — Calculer la somme et vérifier.**
La somme vaut $(-5)+2=-3$. Pour $x=-5$ : $(-1) \times (-6)=6$ ; pour $x=2$ : $6 \times 1=6$. Les deux valeurs sont bien solutions.

> **Conclusion.** La somme des solutions est $\boxed{-3}$.`,
    r`**Étape 1 — Regrouper dans un même membre.**
$(2x-1)(x+3)=x+3 \iff (2x-1)(x+3)-(x+3)=0$.

**Étape 2 — Factoriser par $x+3$.**
$(2x-1)(x+3)-(x+3)=(x+3)\bigl((2x-1)-1\bigr)=(x+3)(2x-2)=2(x+3)(x-1)$. L'équation équivaut donc à $(x+3)(x-1)=0$.

**Étape 3 — Résoudre et éliminer.**
$x+3=0$ ou $x-1=0$ donnent $x=-3$ ou $x=1$. L'ensemble est $\{-3\,;\,1\}$. A oublie la solution $x=-3$, perdue si l'on divise par $x+3$ sans précaution. B, C et D contiennent des valeurs fausses : $x=3$ donne $5 \times 6=30$ et $3+3=6$. Seule C convient.

> **Conclusion.** La bonne réponse est la proposition C : « $\{-3\,;\,1\}$ ».`,
    r`**Étape 1 — Développer et transposer.**
$(x-2)(x+1)=x^2+x-2x-2=x^2-x-2$. L'équation $x^2-x-2=10$ équivaut à $x^2-x-12=0$.

**Étape 2 — Factoriser.**
Deux nombres de somme $-1$ et de produit $-12$ sont $-4$ et $3$. Donc $x^2-x-12=(x-4)(x+3)$, et les solutions sont $x=4$ ou $x=-3$.

**Étape 3 — Comparer et vérifier.**
Les solutions sont $-3$ et $4$ ; la plus petite est $-3$. Pour $x=-3$ : $(-5) \times (-2)=10$ ; pour $x=4$ : $2 \times 5=10$. Les deux valeurs conviennent.

> **Conclusion.** La plus petite solution est $\boxed{-3}$.`,
    r`**Étape 1 — Regrouper dans un même membre.**
$(x-3)(x+1)=x-3 \iff (x-3)(x+1)-(x-3)=0$.

**Étape 2 — Factoriser par $x-3$.**
$(x-3)(x+1)-(x-3)=(x-3)\bigl((x+1)-1\bigr)=(x-3)x$. L'équation équivaut à $x(x-3)=0$, donc $x=0$ ou $x=3$.

**Étape 3 — Comparer avec la règle proposée.**
Diviser par $x-3$ fait perdre la solution $x=3$. L'équation $x+1=1$ ne donne que $x=0$. Les ensembles de solutions $\{0\,;\,3\}$ et $\{0\}$ sont différents : la réponse est non.

> **Conclusion.** La réponse est « non » : $(x-3)(x+1)=x-3$ équivaut à $x(x-3)=0$, et non à $x+1=1$.`,
    r`**Étape 1 — Vérifier A.**
Pour $x=2$ : $(2-2)(2+5)=0 \times 7=0$. Donc $2$ est solution. A convient.

**Étape 2 — Vérifier B.**
Pour $x=2$ : $(2-1)(2-3)=1 \times (-1)=-1 \neq 1$. Donc $2$ n'est pas solution. B ne convient pas.

**Étape 3 — Vérifier C et D.**
Pour C : $(2+2)(2-3)=4 \times (-1)=-4$, l'égalité est vérifiée : $2$ est solution. C convient. Pour D : $(2-1)(2-2)=1 \times 0=0 \neq 2$, donc $2$ n'est pas solution. Les bonnes réponses sont A et C.

> **Conclusion.** La bonne réponse est la proposition A : « $(x-2)(x+5)=0$ » et la proposition C : « $(x+2)(x-3)=-4$ ».`,
    r`**Étape 1 — Développer et transposer.**
$(x+1)(x-3)=x^2-3x+x-3=x^2-2x-3$. L'équation $x^2-2x-3=5$ équivaut à $x^2-2x-8=0$.

**Étape 2 — Factoriser.**
Deux nombres de somme $-2$ et de produit $-8$ sont $-4$ et $2$. Donc $x^2-2x-8=(x-4)(x+2)$, et les solutions sont $x=4$ ou $x=-2$.

**Étape 3 — Calculer le produit et vérifier.**
Le produit vaut $4 \times (-2)=-8$. Pour $x=4$ : $5 \times 1=5$ ; pour $x=-2$ : $(-1) \times (-5)=5$. Les deux valeurs sont bien solutions.

> **Conclusion.** Le produit des solutions est $\boxed{-8}$.`,
  ],
  "2nde-equations-p3-s3": [
    r`**Étape 1 — Reconnaître la forme $x^2=a$ avec $a>0$.**
Ici $a=7>0$. Le cours donne $x^2=a \iff x=\sqrt a$ ou $x=-\sqrt a$, donc $x=\sqrt7$ ou $x=-\sqrt7$.

**Étape 2 — Écrire l'ensemble des solutions.**
L'ensemble des solutions est donc $S=\{-\sqrt7\,;\,\sqrt7\}$.

**Étape 3 — Éliminer les distracteurs.**
A oublie la solution négative : $(-\sqrt7)^2=7$ aussi. C confond $x^2=7$ avec $x=7$ ou $x=-7$, or $7^2=49 \neq 7$. D oublie que $7>0$. Seule B convient.

> **Conclusion.** La bonne réponse est la proposition B : « $\{-\sqrt7\,;\,\sqrt7\}$ ».`,
    r`**Étape 1 — Appliquer la règle $x^2=a$ avec $a>0$.**
$16>0$, donc $x^2=16 \iff x=\sqrt{16}$ ou $x=-\sqrt{16}$.

**Étape 2 — Calculer la racine carrée.**
$\sqrt{16}=4$, car $4 \ge 0$ et $4^2=16$. Les deux solutions sont donc $x=4$ et $x=-4$.

**Étape 3 — Répondre et vérifier.**
La solution positive est $4$. On vérifie : $4^2=16$ et $(-4)^2=16$. Le piège serait d'écrire seulement $x=\sqrt{16}$ et d'oublier $-4$, mais ici on demande la solution positive.

> **Conclusion.** La solution positive est $\boxed{4}$.`,
    r`**Étape 1 — Observer le signe du second membre.**
L'équation $x^2=-4$ est de la forme $x^2=a$ avec $a=-4<0$.

**Étape 2 — Utiliser la positivité des carrés.**
Pour tout réel $x$, $x^2 \ge 0$. Un carré ne peut donc jamais être égal à un nombre strictement négatif comme $-4$.

**Étape 3 — Conclure.**
L'ensemble des solutions dans $\mathbb{R}$ est vide : l'équation n'a aucune solution réelle. Attention, la racine carrée d'un nombre négatif n'existe pas dans $\mathbb{R}$ : on n'écrit jamais $x=\sqrt{-4}$.

> **Conclusion.** La réponse est « non » : l'équation $x^2=-4$ n'a aucune solution réelle.`,
    r`**Étape 1 — Reconnaître le cas $a=0$.**
L'équation $x^2=0$ est de la forme $x^2=a$ avec $a=0$.

**Étape 2 — Résoudre.**
Un carré est nul si et seulement si sa base est nulle, donc $x^2=0 \iff x=0$. L'unique solution est $0$, et l'ensemble des solutions est $\{0\}$.

**Étape 3 — Éliminer les distracteurs.**
A est faux car $0^2=0$ : $0$ est bien solution. C est faux car $x=2$ donne $x^2=4 \neq 0$. D est faux car $1^2=1 \neq 0$. Seule B convient.

> **Conclusion.** La bonne réponse est la proposition B : « $\{0\}$ ».`,
    r`**Étape 1 — Se ramener à $x^2=a$.**
On a $0{,}25>0$, donc $x^2=0{,}25 \iff x=\sqrt{0{,}25}$ ou $x=-\sqrt{0{,}25}$.

**Étape 2 — Calculer la racine.**
On reconnaît $0{,}25=\dfrac{1}{4}=\left(\dfrac{1}{2}\right)^2$, donc $\sqrt{0{,}25}=\dfrac{1}{2}=0{,}5$. Les solutions sont $x=0{,}5$ et $x=-0{,}5$.

**Étape 3 — Répondre et vérifier.**
La solution positive est $0{,}5$. On vérifie : $0{,}5^2=0{,}25$ et $(-0{,}5)^2=0{,}25$.

> **Conclusion.** La solution positive est $\boxed{0.5}$.`,
    r`**Étape 1 — Isoler le carré.**
$(x-2)^2=3$ est de la forme $A^2=a$ avec $A=x-2$ et $a=3>0$.

**Étape 2 — Appliquer la règle.**
$A^2=a \iff A=\sqrt a$ ou $A=-\sqrt a$, donc $x-2=\sqrt3$ ou $x-2=-\sqrt3$.

**Étape 3 — Résoudre chaque équation.**
$x-2=\sqrt3$ donne $x=2+\sqrt3$ ; $x-2=-\sqrt3$ donne $x=2-\sqrt3$. L'ensemble est $\{2-\sqrt3\,;\,2+\sqrt3\}$. A et B oublient une solution ; D se trompe de signe sur le $2$. Seule C convient.

> **Conclusion.** La bonne réponse est la proposition C : « $\{2-\sqrt3\,;\,2+\sqrt3\}$ ».`,
    r`**Étape 1 — Isoler $x^2$.**
$x^2+1=0 \iff x^2=-1$ en retranchant $1$ aux deux membres.

**Étape 2 — Étudier le signe.**
On est dans le cas $x^2=a$ avec $a=-1<0$. Or pour tout réel $x$, $x^2 \ge 0$, donc $x^2$ ne peut pas valoir $-1$.

**Étape 3 — Conclure.**
L'ensemble des solutions dans $\mathbb{R}$ est vide : l'équation possède $0$ solution réelle. Il ne faut pas écrire $x=\sqrt{-1}$, car $\sqrt{-1}$ n'existe pas dans $\mathbb{R}$.

> **Conclusion.** L'équation possède $\boxed{0}$ solution réelle.`,
    r`**Étape 1 — Remplacer $x$ par $-\sqrt5$.**
On calcule $(-\sqrt5)^2 = (-\sqrt5) \times (-\sqrt5)$.

**Étape 2 — Appliquer la règle des signes.**
Le produit de deux nombres négatifs est positif : $(-\sqrt5)^2=(\sqrt5)^2=5$.

**Étape 3 — Conclure.**
L'équation $x^2=5$ a donc bien pour solutions $\sqrt5$ et $-\sqrt5$. La valeur $-\sqrt5$ est l'une des deux solutions : la réponse est oui.

> **Conclusion.** La réponse est « oui » : $-\sqrt5$ est solution de $x^2=5$.`,
    r`**Étape 1 — Étudier A.**
$x^2=-9$ est du type $x^2=a$ avec $a=-9<0$. Un carré étant positif ou nul, l'équation n'a aucune solution réelle. A convient.

**Étape 2 — Étudier B et D.**
B : $x^2=9 \iff x=\sqrt9$ ou $x=-\sqrt9$, soit $x=3$ ou $x=-3$ : deux solutions. D : $(x-1)^2=0 \iff x-1=0 \iff x=1$ : une solution.

**Étape 3 — Étudier C.**
$x^2+4=0 \iff x^2=-4$ : aucune solution réelle. C convient. Les bonnes réponses sont A et C.

> **Conclusion.** La bonne réponse est la proposition A : « $x^2=-9$ » et la proposition C : « $x^2+4=0$ ».`,
    r`**Étape 1 — Appliquer la règle $x^2=a$ avec $a>0$.**
$2{,}25>0$, donc $x^2=2{,}25 \iff x=\sqrt{2{,}25}$ ou $x=-\sqrt{2{,}25}$.

**Étape 2 — Calculer la racine.**
On a $1{,}5^2=2{,}25$, donc $\sqrt{2{,}25}=1{,}5$. Les solutions sont $x=1{,}5$ et $x=-1{,}5$.

**Étape 3 — Répondre et vérifier.**
La solution négative est $-1{,}5$. On vérifie : $(-1{,}5)^2=2{,}25$.

> **Conclusion.** La solution négative est $\boxed{-1.5}$.`,
    r`**Étape 1 — Résoudre $(x-2)^2=3$.**
Comme $3>0$ : $x-2=\sqrt3$ ou $x-2=-\sqrt3$, donc $x=2+\sqrt3$ ou $x=2-\sqrt3$.

**Étape 2 — Additionner les solutions.**
La somme vaut $(2+\sqrt3)+(2-\sqrt3)=4$ : les termes en $\sqrt3$ s'annulent.

**Étape 3 — Vérifier et interpréter.**
Les deux solutions sont bien distinctes et leur somme est $4$. On peut vérifier en développant $(x-2)^2=3 \iff x^2-4x+1=0$ : la somme des racines vaut $-(-4)=4$.

> **Conclusion.** La somme des solutions est $\boxed{4}$.`,
    r`**Étape 1 — Utiliser la règle du cours.**
L'équation $x^2=7$ est du type $x^2=a$ avec $a=7>0$ : elle admet deux solutions, $x=\sqrt7$ et $x=-\sqrt7$.

**Étape 2 — Répondre à la question.**
Elle possède deux solutions distinctes et non une seule : la réponse est non. L'ensemble des solutions est $\{-\sqrt7\,;\,\sqrt7\}$.

**Étape 3 — Vérifier.**
$(\sqrt7)^2=7$ et $(-\sqrt7)^2=7$. Le piège consistait à confondre $x^2=7$ avec $x=\sqrt7$, ce qui correspondrait à l'équation $x^2=7$ avec $x \ge 0$ seulement.

> **Conclusion.** La réponse est « non » : $x^2=7$ a deux solutions, $\sqrt7$ et $-\sqrt7$.`,
    r`**Étape 1 — Résoudre l'équation.**
$(2x-1)^2=5$ et $5>0$, donc $2x-1=\sqrt5$ ou $2x-1=-\sqrt5$.

**Étape 2 — Exprimer les deux solutions.**
$2x-1=\sqrt5$ donne $x=\dfrac{1+\sqrt5}{2}$ ; $2x-1=-\sqrt5$ donne $x=\dfrac{1-\sqrt5}{2}$.

**Étape 3 — Calculer la somme.**
$\dfrac{1+\sqrt5}{2}+\dfrac{1-\sqrt5}{2}=\dfrac{1+\sqrt5+1-\sqrt5}{2}=\dfrac{2}{2}=1$. Les racines s'éliminent et la somme vaut $1$.

> **Conclusion.** La somme des solutions est $\boxed{1}$.`,
    r`**Étape 1 — Traiter le cas $a>0$.**
Si $a>0$, le cours donne $x^2=a \iff x=\sqrt a$ ou $x=-\sqrt a$.

**Étape 2 — Éliminer les distracteurs.**
A oublie la solution négative. B confond $a$ et $\sqrt a$ : $x=a$ donnerait $x^2=a^2 \neq a$ en général. C mélange les deux erreurs : le second membre est $-a$ au lieu de $-\sqrt a$.

**Étape 3 — Conclure.**
L'écriture correcte est donc $x=\sqrt a$ ou $x=-\sqrt a$, ce qui correspond à la proposition D. On vérifie avec $a=9$ : $x=3$ ou $x=-3$.

> **Conclusion.** La bonne réponse est la proposition D : « $x=\sqrt a$ ou $x=-\sqrt a$ ».`,
    r`**Étape 1 — Isoler un carré.**
$(x-3)^2=16$ est du type $A^2=a$ avec $A=x-3$ et $a=16>0$.

**Étape 2 — Appliquer la règle.**
$x-3=\sqrt{16}$ ou $x-3=-\sqrt{16}$, donc $x-3=4$ ou $x-3=-4$.

**Étape 3 — Résoudre et comparer.**
$x-3=4$ donne $x=7$ ; $x-3=-4$ donne $x=-1$. La plus petite solution est $-1$. On vérifie : $(-1-3)^2=(-4)^2=16$ et $(7-3)^2=4^2=16$. Les deux valeurs sont donc bien solutions, et comme $-1<7$, la réponse est $-1$.

> **Conclusion.** La plus petite solution est $\boxed{-1}$.`,
    r`**Étape 1 — Isoler $2x-3$.**
$(2x-3)^2=5$ avec $5>0$, donc $2x-3=\sqrt5$ ou $2x-3=-\sqrt5$.

**Étape 2 — Résoudre chaque équation.**
$2x-3=\sqrt5$ donne $2x=3+\sqrt5$, soit $x=\dfrac{3+\sqrt5}{2}$. $2x-3=-\sqrt5$ donne $2x=3-\sqrt5$, soit $x=\dfrac{3-\sqrt5}{2}$.

**Étape 3 — Éliminer les distracteurs.**
B oublie la solution avec $-\sqrt5$. C se trompe de signe sur $3$. D oublie la racine carrée et écrit $3-5$ et $3+5$. Seule A donne les deux solutions.

> **Conclusion.** La bonne réponse est la proposition A : « $\left\{\dfrac{3-\sqrt5}{2}\,;\,\dfrac{3+\sqrt5}{2}\right\}$ ».`,
    r`**Étape 1 — Reconnaître une identité remarquable.**
$(x-\sqrt7)(x+\sqrt7)$ est de la forme $(A-B)(A+B)=A^2-B^2$ avec $A=x$ et $B=\sqrt7$.

**Étape 2 — Développer.**
$(x-\sqrt7)(x+\sqrt7)=x^2-(\sqrt7)^2=x^2-7$.

**Étape 3 — Interpréter.**
Cette identité est exactement celle qui permet de résoudre $x^2=7$ : $x^2-7=0 \iff (x-\sqrt7)(x+\sqrt7)=0 \iff x=\sqrt7$ ou $x=-\sqrt7$. L'expression réduite est $x^2-7$.

> **Conclusion.** L'expression réduite est $\boxed{x^2-7}$.`,
    r`**Étape 1 — Écrire les deux solutions.**
$(2x-1)^2=5 \iff 2x-1=\sqrt5$ ou $2x-1=-\sqrt5$. Donc $x_1=\dfrac{1+\sqrt5}{2}$ et $x_2=\dfrac{1-\sqrt5}{2}$.

**Étape 2 — Multiplier les deux solutions.**
$x_1 \times x_2=\dfrac{(1+\sqrt5)(1-\sqrt5)}{4}=\dfrac{1-(\sqrt5)^2}{4}=\dfrac{1-5}{4}=\dfrac{-4}{4}=-1$.

**Étape 3 — Vérifier autrement.**
En développant, $(2x-1)^2=5 \iff 4x^2-4x+1=5 \iff 4x^2-4x-4=0 \iff x^2-x-1=0$. Le produit des racines vaut bien $-1$ dans cette équation du second degré.

> **Conclusion.** Le produit des solutions est $\boxed{-1}$.`,
    r`**Étape 1 — Analyser A et B.**
A : $x^2=0 \iff x=0$ : exactement une solution. A convient. B : $(x-3)^2=0 \iff x-3=0 \iff x=3$ : exactement une solution. B convient.

**Étape 2 — Analyser C et D.**
C : $x^2=4 \iff x=2$ ou $x=-2$ : deux solutions. D : $(x+1)^2=-2$ ; un carré ne peut pas être égal à $-2$, donc aucune solution réelle. Ni C ni D ne convient.

> **Conclusion.** La bonne réponse est la proposition A : « $x^2=0$ » et la proposition B : « $(x-3)^2=0$ ».`,
    r`**Étape 1 — Reconnaître la forme $A^2=a$.**
$(x+2)^2=-5$ est de la forme $A^2=a$ avec $A=x+2$ et $a=-5<0$.

**Étape 2 — Utiliser la positivité d'un carré.**
Pour tout réel $x$, $(x+2)^2 \ge 0$. Ce carré ne peut donc pas être égal à $-5$, qui est strictement négatif.

**Étape 3 — Conclure.**
L'ensemble des solutions dans $\mathbb{R}$ est vide : l'équation n'a pas de solution réelle. La réponse est non.

> **Conclusion.** La réponse est « non » : $(x+2)^2=-5$ n'a aucune solution réelle.`,
  ],
  "2nde-equations-p3-s4": [
    r`**Étape 1 — Factoriser la différence de carrés.**
Pour tous réels $A$ et $B$ : $A^2=B^2 \iff A^2-B^2=0 \iff (A-B)(A+B)=0$.

**Étape 2 — Appliquer le produit nul.**
$(A-B)(A+B)=0 \iff A-B=0$ ou $A+B=0$, c'est-à-dire $A=B$ ou $A=-B$.

**Étape 3 — Éliminer les distracteurs.**
A oublie le cas $A=-B$, illustré par $3^2=(-3)^2$ avec $3 \neq -3$. C oublie le cas $A=B$. D exigerait $A=B$ et $A=-B$ en même temps, donc $A=B=0$ seulement. Seule B convient.

> **Conclusion.** La bonne réponse est la proposition B : « $A=B$ ou $A=-B$ ».`,
    r`**Étape 1 — Écrire les deux cas.**
$x^2=(x-4)^2 \iff x=x-4$ ou $x=-(x-4)$.

**Étape 2 — Résoudre chaque cas.**
Le premier cas donne $x=x-4$, soit $0=-4$, ce qui est impossible : il ne fournit aucune solution. Le second donne $x=-x+4$, donc $2x=4$ et $x=2$.

**Étape 3 — Vérifier.**
Pour $x=2$ : $x^2=4$ et $(x-4)^2=(-2)^2=4$. L'égalité est bien vérifiée : l'unique solution est $2$.

> **Conclusion.** La solution est $\boxed{2}$.`,
    r`**Étape 1 — Chercher un contre-exemple.**
L'affirmation « $A^2=B^2$ implique $A=B$ » est fausse dès qu'on trouve deux réels distincts ayant le même carré.

**Étape 2 — Tester des opposés.**
Prenons $A=1$ et $B=-1$. Alors $A^2=1$ et $B^2=(-1)^2=1$, donc $A^2=B^2$, et pourtant $A \neq B$.

**Étape 3 — Expliquer la règle correcte.**
En général $A^2=B^2 \iff A=B$ ou $A=-B$ : il y a deux possibilités, pas une seule. Donc l'implication est fausse, la réponse est non.

> **Conclusion.** La réponse est « non » : $A^2=B^2$ n'implique pas toujours $A=B$, comme le montre $1^2=(-1)^2$.`,
    r`**Étape 1 — Séparer les deux cas.**
$(x-2)^2=(x+2)^2 \iff x-2=x+2$ ou $x-2=-(x+2)$.

**Étape 2 — Résoudre chaque équation.**
Le premier cas donne $x-2=x+2$, soit $-2=2$, impossible. Le second donne $x-2=-x-2$, donc $2x=0$ et $x=0$.

**Étape 3 — Vérifier et éliminer.**
Pour $x=0$ : $(-2)^2=4$ et $2^2=4$. L'ensemble est $\{0\}$. B donne les valeurs qui annulent les expressions, ce qui résout $(x-2)(x+2)=0$. C et D contiennent des valeurs non solutions : $x=2$ donne $0 \neq 16$. Seule A convient.

> **Conclusion.** La bonne réponse est la proposition A : « $\{0\}$ ».`,
    r`**Étape 1 — Écrire l'équivalence.**
$(2x-3)^2=x^2 \iff 2x-3=x$ ou $2x-3=-x$.

**Étape 2 — Résoudre chaque cas.**
$2x-3=x$ donne $x=3$. $2x-3=-x$ donne $3x=3$, soit $x=1$. Les deux solutions sont donc $1$ et $3$.

**Étape 3 — Calculer la somme et vérifier.**
La somme vaut $1+3=4$. Pour $x=1$ : $(2-3)^2=(-1)^2=1=1^2$. Pour $x=3$ : $(6-3)^2=9=3^2$. Les deux valeurs conviennent.

> **Conclusion.** La somme des solutions est $\boxed{4}$.`,
    r`**Étape 1 — Appliquer la règle $A^2=B^2$.**
Ici $A=x-1$ et $B=x+2$. Donc $(x-1)^2=(x+2)^2 \iff x-1=x+2$ ou $x-1=-(x+2)$.

**Étape 2 — Éliminer les distracteurs.**
A oublie le premier cas. B oublie le second cas. D exige les deux cas simultanément, ce qui est impossible ici. Seule C donne l'alternative complète.

**Étape 3 — Résoudre pour vérifier.**
$x-1=x+2$ donne $-1=2$, impossible. $x-1=-x-2$ donne $2x=-1$, soit $x=-0{,}5$. On vérifie : $(-1{,}5)^2=2{,}25$ et $(1{,}5)^2=2{,}25$. L'ensemble des solutions est donc $\{-0{,}5\}$.

> **Conclusion.** La bonne réponse est la proposition C : « $x-1=x+2$ ou $x-1=-(x+2)$ ».`,
    r`**Étape 1 — Écrire les deux cas.**
$(x-3)^2=(x+1)^2 \iff x-3=x+1$ ou $x-3=-(x+1)$.

**Étape 2 — Résoudre.**
Le premier cas donne $-3=1$, impossible. Le second donne $x-3=-x-1$, donc $2x=2$ et $x=1$.

**Étape 3 — Vérifier.**
Pour $x=1$ : $(1-3)^2=(-2)^2=4$ et $(1+1)^2=2^2=4$. L'égalité est bien vérifiée : l'unique solution est $1$. Le premier cas $x-3=x+1$ aurait donné $-3=1$, impossible : il n'apporte aucune solution, et l'équation n'a donc qu'une seule solution.

> **Conclusion.** La solution est $\boxed{1}$.`,
    r`**Étape 1 — Démontrer l'équivalence.**
Pour tous réels $A$ et $B$, $A^2=B^2 \iff A^2-B^2=0 \iff (A-B)(A+B)=0$.

**Étape 2 — Appliquer le produit nul.**
$(A-B)(A+B)=0 \iff A-B=0$ ou $A+B=0$, c'est-à-dire $A=B$ ou $A=-B$.

**Étape 3 — Conclure.**
La réciproque est immédiate : si $A=B$, alors $A^2=B^2$ ; si $A=-B$, alors $A^2=(-B)^2=B^2$. L'équivalence est donc vraie pour tous réels $A$ et $B$. La réponse est oui.

> **Conclusion.** La réponse est « oui » : $A^2=B^2 \iff A=B$ ou $A=-B$.`,
    r`**Étape 1 — Vérifier A.**
A est exactement la traduction de $A^2=B^2 \iff A=B$ ou $A=-B$ avec $A=x-2$ et $B=x+5$. Vraie.

**Étape 2 — Vérifier B.**
B est la forme $A^2-B^2=0$, obtenue en retranchant $(x+5)^2$ aux deux membres : c'est équivalent. Vraie.

**Étape 3 — Réfuter C et D.**
C remplace une différence de carrés par un produit de facteurs qui ne correspond pas : pour $x=0$, C donne $-10 \neq 0$. D oublie le cas $x-2=-(x+5)$. Les bonnes réponses sont A et B.

> **Conclusion.** La bonne réponse est la proposition A : « $x-2=x+5$ ou $x-2=-(x+5)$ » et la proposition B : « $(x-2)^2-(x+5)^2=0$ ».`,
    r`**Étape 1 — Écrire les deux cas.**
$(2x-1)^2=(3x+1)^2 \iff 2x-1=3x+1$ ou $2x-1=-(3x+1)$.

**Étape 2 — Résoudre chaque cas.**
$2x-1=3x+1$ donne $-x=2$, donc $x=-2$. $2x-1=-3x-1$ donne $5x=0$, donc $x=0$. Les solutions sont $-2$ et $0$.

**Étape 3 — Calculer la somme et vérifier.**
La somme vaut $-2+0=-2$. Pour $x=-2$ : $(-5)^2=25$ et $(-5)^2=25$. Pour $x=0$ : $(-1)^2=1$ et $1^2=1$. Les deux valeurs conviennent.

> **Conclusion.** La somme des solutions est $\boxed{-2}$.`,
    r`**Étape 1 — Écrire les deux cas.**
$(2x-1)^2=(x+3)^2 \iff 2x-1=x+3$ ou $2x-1=-(x+3)$.

**Étape 2 — Résoudre chaque équation.**
$2x-1=x+3$ donne $x=4$. $2x-1=-x-3$ donne $3x=-2$, soit $x=-\dfrac{2}{3}$. L'ensemble est donc $\left\{-\dfrac{2}{3}\,;\,4\right\}$.

**Étape 3 — Éliminer les distracteurs et vérifier.**
B oublie la solution négative ; C se trompe de signe sur $-\dfrac{2}{3}$ ; D inverse les signes des deux solutions. Pour $x=4$ : $7^2=49=7^2$. Pour $x=-\dfrac{2}{3}$ : les deux membres valent $\dfrac{49}{9}$. Seule A convient.

> **Conclusion.** La bonne réponse est la proposition A : « $\left\{-\dfrac{2}{3}\,;\,4\right\}$ ».`,
    r`**Étape 1 — Écrire les deux cas.**
$(3x-2)^2=(x+4)^2 \iff 3x-2=x+4$ ou $3x-2=-(x+4)$.

**Étape 2 — Résoudre chaque équation.**
$3x-2=x+4$ donne $2x=6$, soit $x=3$. $3x-2=-x-4$ donne $4x=-2$, soit $x=-\dfrac{1}{2}=-0{,}5$.

**Étape 3 — Comparer et vérifier.**
Les solutions sont $-0{,}5$ et $3$ ; la plus petite est $-0{,}5$. Pour $x=-0{,}5$ : $(3x-2)^2=(-3{,}5)^2=12{,}25$ et $(x+4)^2=(3{,}5)^2=12{,}25$. Le calcul est correct.

> **Conclusion.** La plus petite solution est $\boxed{-0.5}$.`,
    r`**Étape 1 — Écrire les deux cas.**
$(x-2)^2=(x+5)^2 \iff x-2=x+5$ ou $x-2=-(x+5)$.

**Étape 2 — Résoudre chaque cas.**
$x-2=x+5$ donne $-2=5$, impossible. $x-2=-x-5$ donne $2x=-3$, soit $x=-\dfrac{3}{2}=-1{,}5$.

**Étape 3 — Vérifier.**
Il y a bien une seule solution, $x=-1{,}5$. Pour cette valeur : $x-2=-3{,}5$ et $x+5=3{,}5$, donc $(-3{,}5)^2=(3{,}5)^2=12{,}25$. La réponse est oui.

> **Conclusion.** La réponse est « oui » : l'équation $(x-2)^2=(x+5)^2$ a pour unique solution $x=-1{,}5$.`,
    r`**Étape 1 — Écrire les deux cas.**
$(x+1)^2=(2x-1)^2 \iff x+1=2x-1$ ou $x+1=-(2x-1)$.

**Étape 2 — Résoudre chaque équation.**
$x+1=2x-1$ donne $x=2$. $x+1=-2x+1$ donne $3x=0$, soit $x=0$. L'ensemble des solutions est donc $\{0\,;\,2\}$.

**Étape 3 — Éliminer les distracteurs et vérifier.**
A oublie $x=0$ ; B se trompe de signe sur $0$ et ajoute $-2$ ; C oublie $0$. Pour $x=2$ : $3^2=9=(3)^2$. Pour $x=0$ : $1^2=1=(-1)^2$. Seule D convient.

> **Conclusion.** La bonne réponse est la proposition D : « $\{0\,;\,2\}$ ».`,
    r`**Étape 1 — Écrire les deux cas.**
$(3x-1)^2=(x-3)^2 \iff 3x-1=x-3$ ou $3x-1=-(x-3)$.

**Étape 2 — Résoudre chaque équation.**
$3x-1=x-3$ donne $2x=-2$, soit $x=-1$. $3x-1=-x+3$ donne $4x=4$, soit $x=1$. Les solutions sont $-1$ et $1$.

**Étape 3 — Calculer la somme et vérifier.**
La somme vaut $(-1)+1=0$. Pour $x=-1$ : $(-4)^2=16=(-4)^2$. Pour $x=1$ : $2^2=4=(-2)^2$. Les solutions sont bien opposées et leur somme est nulle.

> **Conclusion.** La somme des solutions est $\boxed{0}$.`,
    r`**Étape 1 — Écrire les deux cas.**
$(x-1)^2=(2x+1)^2 \iff x-1=2x+1$ ou $x-1=-(2x+1)$.

**Étape 2 — Résoudre chaque équation.**
$x-1=2x+1$ donne $-x=2$, soit $x=-2$. $x-1=-2x-1$ donne $3x=0$, soit $x=0$. L'ensemble des solutions est $\{-2\,;\,0\}$.

**Étape 3 — Éliminer les distracteurs et vérifier.**
A oublie $0$ ; B se trompe de signe sur $-2$ ; D oublie $-2$. Pour $x=-2$ : $(-3)^2=9=(-3)^2$. Pour $x=0$ : $(-1)^2=1=1^2$. Seule C convient.

> **Conclusion.** La bonne réponse est la proposition C : « $\{0\,;\,-2\}$ ».`,
    r`**Étape 1 — Écrire les deux cas.**
$(2x-1)^2=(x-2)^2 \iff 2x-1=x-2$ ou $2x-1=-(x-2)$.

**Étape 2 — Résoudre chaque équation.**
$2x-1=x-2$ donne $x=-1$. $2x-1=-x+2$ donne $3x=3$, soit $x=1$.

**Étape 3 — Calculer le produit et vérifier.**
Le produit vaut $(-1) \times 1=-1$. Pour $x=-1$ : $(-3)^2=9=(-3)^2$. Pour $x=1$ : $1^2=1=(-1)^2$. Les deux valeurs sont bien solutions.

> **Conclusion.** Le produit des solutions est $\boxed{-1}$.`,
    r`**Étape 1 — Écrire l'équivalence complète.**
$(x+2)^2=(2x+1)^2 \iff x+2=2x+1$ ou $x+2=-(2x+1)$.

**Étape 2 — Résoudre les deux cas.**
$x+2=2x+1$ donne $x=1$. $x+2=-2x-1$ donne $3x=-3$, soit $x=-1$. L'ensemble des solutions est $\{-1\,;\,1\}$.

**Étape 3 — Comparer avec l'équation proposée.**
L'équation $x+2=2x+1$ ne donne que $x=1$ : elle oublie la solution $x=-1$. Les deux équations ne sont donc pas équivalentes, la réponse est non.

> **Conclusion.** La réponse est « non » : $(x+2)^2=(2x+1)^2$ équivaut à $x+2=2x+1$ ou $x+2=-(2x+1)$, et a deux solutions, $-1$ et $1$.`,
    r`**Étape 1 — Vérifier A.**
$(x-1)^2=4 \iff x-1=2$ ou $x-1=-2$, donc $x=3$ ou $x=-1$. A convient.

**Étape 2 — Vérifier B et D.**
B : $(2x-3)^2=x^2 \iff 2x-3=x$ ou $2x-3=-x$, donc $x=3$ ou $x=1$. Les solutions sont $1$ et $3$, pas $-1$ et $3$. B ne convient pas. D : $(x-1)^2=(x+1)^2 \iff x-1=x+1$ ou $x-1=-(x+1)$ ; seul $x=0$ convient. D ne convient pas.

**Étape 3 — Vérifier C.**
$(x+3)^2=(2x)^2 \iff x+3=2x$ ou $x+3=-2x$, donc $x=3$ ou $x=-1$. C convient.

> **Conclusion.** La bonne réponse est la proposition A : « $(x-1)^2=4$ » et la proposition C : « $(x+3)^2=(2x)^2$ ».`,
    r`**Étape 1 — Écrire les deux cas.**
$(2x-5)^2=(3x-1)^2 \iff 2x-5=3x-1$ ou $2x-5=-(3x-1)$.

**Étape 2 — Résoudre chaque équation.**
$2x-5=3x-1$ donne $-x=4$, soit $x=-4$. $2x-5=-3x+1$ donne $5x=6$, soit $x=\dfrac{6}{5}=1{,}2$.

**Étape 3 — Comparer et vérifier.**
Les solutions sont $-4$ et $1{,}2$ ; la plus grande est $1{,}2$. Pour $x=1{,}2$ : $2 \times 1{,}2-5=-2{,}6$ et $3 \times 1{,}2-1=2{,}6$, donc $(-2{,}6)^2=(2{,}6)^2$. Le calcul est correct.

> **Conclusion.** La plus grande solution est $\boxed{1.2}$.`,
  ],
  "2nde-equations-p3-s5": [
    r`**Étape 1 — Généraliser le théorème du produit nul.**
Un produit de plusieurs facteurs est nul si et seulement si l'un au moins des facteurs est nul : $A \times B \times C=0 \iff A=0$ ou $B=0$ ou $C=0$.

**Étape 2 — Appliquer aux trois facteurs.**
Avec $A=x-1$, $B=x+2$ et $C=2x-3$ : $(x-1)(x+2)(2x-3)=0 \iff x-1=0$ ou $x+2=0$ ou $2x-3=0$.

**Étape 3 — Éliminer les distracteurs.**
B exige que les trois facteurs soient nuls en même temps, ce qui est impossible ici. C oublie le facteur $2x-3$. D remplace le produit par la somme des facteurs, ce qui n'a aucun rapport. Seule A convient.

> **Conclusion.** La bonne réponse est la proposition A : « $x-1=0$ ou $x+2=0$ ou $2x-3=0$ ».`,
    r`**Étape 1 — Résoudre chaque facteur nul.**
$x-1=0$ donne $x=1$ ; $x+2=0$ donne $x=-2$ ; $2x-3=0$ donne $2x=3$, soit $x=\dfrac{3}{2}=1{,}5$.

**Étape 2 — Lister et comparer les solutions.**
Les trois solutions sont $-2$, $1$ et $1{,}5$. Comme $-2<1<1{,}5$, la plus petite est $-2$.

**Étape 3 — Vérifier.**
Pour $x=-2$ : le second facteur vaut $0$, donc le produit est nul. Pour $x=1$ et $x=1{,}5$, ce sont d'autres facteurs qui s'annulent. La plus petite solution est bien $-2$.

> **Conclusion.** La plus petite solution est $\boxed{-2}$.`,
    r`**Étape 1 — Remplacer $x$ par $1$.**
On calcule chaque facteur : $x-1=1-1=0$, $x+2=1+2=3$ et $2x-3=2 \times 1-3=-1$.

**Étape 2 — Calculer le produit.**
$(1-1)(1+2)(2 \times 1-3)=0 \times 3 \times (-1)=0$. Le produit est nul.

**Étape 3 — Conclure.**
Le facteur $x-1$ s'annule pour $x=1$, donc le produit entier est nul, quelles que soient les valeurs des autres facteurs. Le réel $1$ est bien solution de l'équation. La réponse est oui.

> **Conclusion.** La réponse est « oui » : $1$ est solution de $(x-1)(x+2)(2x-3)=0$ car le facteur $x-1$ s'annule.`,
    r`**Étape 1 — Séparer les trois facteurs.**
$(x-2)(x+1)(x-4)=0 \iff x-2=0$ ou $x+1=0$ ou $x-4=0$.

**Étape 2 — Résoudre chaque équation.**
$x-2=0$ donne $x=2$ ; $x+1=0$ donne $x=-1$ ; $x-4=0$ donne $x=4$. L'ensemble des solutions est donc $\{-1\,;\,2\,;\,4\}$.

**Étape 3 — Éliminer les distracteurs.**
A oublie $4$ ; B oublie $-1$ ; D donne $1$ au lieu de $-1$, or $1-2=-1 \neq 0$ et $1+1=2 \neq 0$. Seule C contient les trois solutions.

> **Conclusion.** La bonne réponse est la proposition C : « $\{-1\,;\,2\,;\,4\}$ ».`,
    r`**Étape 1 — Résoudre chaque facteur nul.**
$x+3=0$ donne $x=-3$ ; $x-2=0$ donne $x=2$ ; $x-5=0$ donne $x=5$.

**Étape 2 — Additionner les solutions.**
La somme vaut $(-3)+2+5=-1+5=4$.

**Étape 3 — Vérifier.**
Chaque valeur annule l'un des facteurs : $-3+3=0$, $2-2=0$, $5-5=0$. Les trois solutions sont donc exactes et leur somme est bien $4$. Aucun autre réel ne peut annuler ce produit de trois facteurs, car un produit est nul si et seulement si l'un de ses facteurs est nul.

> **Conclusion.** La somme des solutions est $\boxed{4}$.`,
    r`**Étape 1 — Séparer les facteurs.**
$(x^2-1)(x+3)=0 \iff x^2-1=0$ ou $x+3=0$.

**Étape 2 — Résoudre chaque équation.**
$x^2-1=0 \iff x^2=1 \iff x=1$ ou $x=-1$. $x+3=0$ donne $x=-3$. L'ensemble des solutions est donc $\{-3\,;\,-1\,;\,1\}$.

**Étape 3 — Éliminer les distracteurs.**
A oublie $-3$ ; B oublie $-1$ ; C oublie $1$. Seule D contient les trois solutions, qu'on vérifie en remplaçant $x$ par chacune d'elles.

> **Conclusion.** La bonne réponse est la proposition D : « $\{-3\,;\,-1\,;\,1\}$ ».`,
    r`**Étape 1 — Séparer les facteurs.**
$(x-4)(x^2+9)=0 \iff x-4=0$ ou $x^2+9=0$.

**Étape 2 — Résoudre chaque équation.**
$x-4=0$ donne $x=4$. L'équation $x^2+9=0$ équivaut à $x^2=-9$, impossible dans $\mathbb{R}$ car un carré est positif ou nul.

**Étape 3 — Compter les solutions.**
Seul $x=4$ est solution : l'équation possède une seule solution réelle. Le facteur $x^2+9$ ne s'annule jamais.

> **Conclusion.** L'équation possède $\boxed{1}$ solution réelle.`,
    r`**Étape 1 — Remplacer $x$ par $2$.**
On calcule chaque facteur : $2-1=1$, $2+2=4$ et $2 \times 2-3=1$.

**Étape 2 — Calculer le produit.**
$(2-1)(2+2)(2 \times 2-3)=1 \times 4 \times 1=4$. Or le second membre de l'équation est $0$, et $4 \neq 0$.

**Étape 3 — Conclure.**
Aucun facteur n'est nul pour $x=2$, donc le produit n'est pas nul : $2$ n'est pas solution. La réponse est non.

> **Conclusion.** La réponse est « non » : $2$ n'est pas solution de $(x-1)(x+2)(2x-3)=0$.`,
    r`**Étape 1 — Étudier A et C.**
Pour A : $0 \times (0-1) \times (0+2)=0 \times (-1) \times 2=0$. Donc $0$ est solution. Pour C : $0^2 \times (0+5)=0 \times 5=0$. Donc $0$ est solution.

**Étape 2 — Étudier B.**
Pour B : $(0-1)(0+2)(2 \times 0-3)=(-1) \times 2 \times (-3)=6 \neq 0$. Donc $0$ n'est pas solution.

**Étape 3 — Étudier D.**
Pour D : $(0+1)(0-1)(0-2)=1 \times (-1) \times (-2)=2 \neq 0$. Donc $0$ n'est pas solution. Les bonnes réponses sont A et C.

> **Conclusion.** La bonne réponse est la proposition A : « $x(x-1)(x+2)=0$ » et la proposition C : « $x^2(x+5)=0$ ».`,
    r`**Étape 1 — Trouver les trois solutions.**
Les facteurs nuls donnent $x-1=0$, donc $x=1$ ; $x+2=0$, donc $x=-2$ ; $2x-3=0$, donc $x=\dfrac{3}{2}=1{,}5$.

**Étape 2 — Calculer la somme.**
$1+(-2)+1{,}5=1-2+1{,}5=0{,}5$.

**Étape 3 — Vérifier.**
Les trois valeurs annulent chacune un facteur différent du produit : elles sont bien solutions. Leur somme est $0{,}5$.

> **Conclusion.** La somme des solutions est $\boxed{0.5}$.`,
    r`**Étape 1 — Séparer les facteurs.**
$(2x-1)(x+3)(x-2)=0 \iff 2x-1=0$ ou $x+3=0$ ou $x-2=0$.

**Étape 2 — Résoudre chaque facteur.**
$2x-1=0$ donne $x=\dfrac{1}{2}$ ; $x+3=0$ donne $x=-3$ ; $x-2=0$ donne $x=2$. L'ensemble est donc $\left\{-3\,;\,\dfrac{1}{2}\,;\,2\right\}$.

**Étape 3 — Éliminer les distracteurs.**
A oublie $\dfrac{1}{2}$ ; C oublie $-3$ ; D se trompe sur les signes de toutes les solutions. Seule B convient.

> **Conclusion.** La bonne réponse est la proposition B : « $\left\{-3\,;\,\dfrac{1}{2}\,;\,2\right\}$ ».`,
    r`**Étape 1 — Séparer les facteurs.**
$(x-2)(2x+1)(x^2+1)=0 \iff x-2=0$ ou $2x+1=0$ ou $x^2+1=0$.

**Étape 2 — Résoudre les deux premiers facteurs.**
$x-2=0$ donne $x=2$ ; $2x+1=0$ donne $x=-\dfrac{1}{2}=-0{,}5$.

**Étape 3 — Étudier le troisième facteur.**
$x^2+1=0 \iff x^2=-1$, ce qui est impossible dans $\mathbb{R}$ puisqu'un carré est positif ou nul. L'équation possède donc exactement deux solutions réelles, $2$ et $-0{,}5$.

> **Conclusion.** L'équation possède $\boxed{2}$ solutions réelles.`,
    r`**Étape 1 — Résoudre chaque facteur nul.**
$x-1=0$ donne $x=1$ ; $x+2=0$ donne $x=-2$ ; $2x-3=0$ donne $x=\dfrac{3}{2}=1{,}5$.

**Étape 2 — Vérifier qu'elles sont distinctes.**
Les trois valeurs $-2$, $1$ et $1{,}5$ sont deux à deux différentes. Aucun autre réel ne peut annuler le produit, car un produit est nul seulement si l'un des facteurs est nul.

**Étape 3 — Conclure.**
L'équation admet donc exactement trois solutions réelles distinctes : $-2$, $1$ et $1{,}5$. La réponse est oui.

> **Conclusion.** La réponse est « oui » : $(x-1)(x+2)(2x-3)=0$ a exactement trois solutions réelles distinctes, $-2$, $1$ et $1{,}5$.`,
    r`**Étape 1 — Séparer les facteurs.**
$(x+1)(x-2)(2x-4)=0 \iff x+1=0$ ou $x-2=0$ ou $2x-4=0$.

**Étape 2 — Résoudre chaque facteur.**
$x+1=0$ donne $x=-1$. $x-2=0$ donne $x=2$. $2x-4=0$ donne $2x=4$, soit $x=2$.

**Étape 3 — Compter les solutions distinctes.**
Les valeurs trouvées sont $-1$ et $2$ ; la valeur $2$ apparaît deux fois, mais c'est la même solution. Il y a donc deux solutions réelles distinctes, $-1$ et $2$. Seule la proposition B convient.

> **Conclusion.** La bonne réponse est la proposition B : « Deux solutions distinctes ».`,
    r`**Étape 1 — Trouver les solutions.**
$x+2=0$ donne $x=-2$ ; $x-1=0$ donne $x=1$ ; $x-3=0$ donne $x=3$. Les solutions sont $-2$, $1$ et $3$.

**Étape 2 — Multiplier les solutions.**
$(-2) \times 1 \times 3=-6$.

**Étape 3 — Vérifier.**
Chaque valeur annule l'un des trois facteurs : $-2+2=0$, $1-1=0$, $3-3=0$. Les solutions sont exactes et leur produit vaut bien $-6$.

> **Conclusion.** Le produit des solutions est $\boxed{-6}$.`,
    r`**Étape 1 — Séparer les facteurs.**
$(x^2-9)(x^2+4)=0 \iff x^2-9=0$ ou $x^2+4=0$.

**Étape 2 — Résoudre $x^2-9=0$.**
$x^2=9 \iff x=\sqrt9$ ou $x=-\sqrt9$, donc $x=3$ ou $x=-3$.

**Étape 3 — Étudier le second facteur et éliminer.**
$x^2+4=0 \iff x^2=-4$ : aucune solution réelle. L'ensemble est $\{-3\,;\,3\}$. A oublie $3$ ; B et C ajoutent à tort les solutions de $x^2=-4$. Seule D convient.

> **Conclusion.** La bonne réponse est la proposition D : « $\{-3\,;\,3\}$ ».`,
    r`**Étape 1 — Séparer les facteurs.**
$(x-1)^2(x+4)=0 \iff (x-1)^2=0$ ou $x+4=0$.

**Étape 2 — Résoudre chaque équation.**
$(x-1)^2=0 \iff x-1=0$, soit $x=1$. Puis $x+4=0$ donne $x=-4$. Les solutions réelles distinctes sont donc $1$ et $-4$.

**Étape 3 — Calculer la somme.**
$1+(-4)=-3$. On vérifie : pour $x=1$, le premier facteur est nul ; pour $x=-4$, le second facteur est nul. La somme est bien $-3$.

> **Conclusion.** La somme des solutions distinctes est $\boxed{-3}$.`,
    r`**Étape 1 — Trouver les solutions.**
$(x-1)^2(x+4)=0 \iff (x-1)^2=0$ ou $x+4=0$. La première équation donne $x=1$, la seconde donne $x=-4$.

**Étape 2 — Analyser la multiplicité.**
La valeur $x=1$ est racine double du premier facteur : elle ne compte qu'une seule fois comme solution réelle. L'ensemble des solutions réelles est donc $\{-4\,;\,1\}$.

**Étape 3 — Conclure.**
Il n'y a que deux solutions réelles distinctes, $-4$ et $1$, et non trois. La réponse est non.

> **Conclusion.** La réponse est « non » : $(x-1)^2(x+4)=0$ a seulement deux solutions réelles distinctes, $-4$ et $1$.`,
    r`**Étape 1 — Analyser A.**
$(x-1)^2(x+4)=0 \iff x=1$ ou $x=-4$ : deux solutions distinctes. A convient.

**Étape 2 — Analyser B.**
$(x^2-9)(x^2+4)=0 \iff x^2=9$ ou $x^2=-4$. Seule la première donne des solutions, $3$ et $-3$ : deux solutions distinctes. B convient.

**Étape 3 — Analyser C et D.**
C : les facteurs nuls donnent $x=1$, $x=-2$ et $x=\dfrac{3}{2}$ : trois solutions distinctes. D : $(x-3)(x^2+1)=0 \iff x=3$ ou $x^2=-1$ impossible : une seule solution. Les bonnes réponses sont A et B.

> **Conclusion.** La bonne réponse est la proposition A : « $(x-1)^2(x+4)=0$ » et la proposition B : « $(x^2-9)(x^2+4)=0$ ».`,
    r`**Étape 1 — Trouver les trois solutions.**
$2x-1=0$ donne $x=\dfrac{1}{2}=0{,}5$ ; $x+3=0$ donne $x=-3$ ; $x-4=0$ donne $x=4$.

**Étape 2 — Calculer la somme.**
$0{,}5+(-3)+4=0{,}5-3+4=1{,}5$.

**Étape 3 — Vérifier.**
Chaque valeur annule l'un des trois facteurs : $2 \times 0{,}5-1=0$, $-3+3=0$, $4-4=0$. Les trois solutions sont exactes et leur somme vaut $1{,}5$.

> **Conclusion.** La somme des solutions est $\boxed{1.5}$.`,
  ],
  "2nde-equations-p4-s0": [
    r`**Étape 1 — Déterminer la valeur interdite.**
Le dénominateur $x+1$ s'annule pour $x = -1$ : la valeur $-1$ est interdite.

**Étape 2 — Annuler le numérateur.**
Pour $x \ne -1$ :
$$\frac{x-3}{x+1} = 0 \iff x-3 = 0 \iff x = 3.$$
La valeur $3$ est différente de $-1$ : elle est acceptée.

**Étape 3 — Éliminer les autres propositions.**
$S = \{3\}$. A, $\{-1\}$, est la valeur interdite. C cumule la valeur interdite et la solution. D est faux puisque $3$ convient. Seule B convient.

> **Conclusion.** La bonne réponse est la proposition B : « $\{3\}$ ».`,
    r`**Étape 1 — Déterminer la valeur interdite.**
Le dénominateur $x+4$ s'annule pour $x = -4$ : on impose $x \ne -4$.

**Étape 2 — Annuler le numérateur.**
Pour $x \ne -4$ :
$$\frac{x-2}{x+4} = 0 \iff x-2 = 0 \iff x = 2.$$

**Étape 3 — Vérifier.**
La valeur $2$ est différente de $-4$, donc elle est acceptée. En remplaçant : $\frac{2-2}{2+4} = \frac{0}{6} = 0$. L'ensemble des solutions est $S = \{2\}$.

> **Conclusion.** La solution est $\boxed{2}$.`,
    r`**Étape 1 — Déterminer la valeur interdite.**
Le dénominateur $x-2$ s'annule pour $x = 2$ : on impose $x \ne 2$.

**Étape 2 — Annuler le numérateur.**
Pour $x \ne 2$ :
$$\frac{x+5}{x-2} = 0 \iff x+5 = 0 \iff x = -5.$$

**Étape 3 — Vérifier.**
La valeur $-5$ est différente de $2$, donc elle est acceptée. Contrôle : $\frac{-5+5}{-5-2} = \frac{0}{-7} = 0$. L'équation a bien pour solution $x = -5$ : l'affirmation est vraie.

> **Conclusion.** La réponse est « vrai ».`,
    r`**Étape 1 — Identifier le dénominateur.**
Dans le quotient $\frac{x-3}{x+1}$, le dénominateur est $x+1$.

**Étape 2 — Chercher la valeur qui l'annule.**
$x+1 = 0$ donne $x = -1$. Pour cette valeur, le numérateur vaut $-1-3 = -4$, mais c'est le dénominateur nul qui rend le quotient inutilisable.

**Étape 3 — Vérifier.**
En $x = -1$, l'écriture $\frac{-4}{0}$ n'a pas de sens : la division par $0$ est impossible. Pour $x = 0$, le quotient vaut $\frac{-3}{1} = -3$, il est bien défini. La valeur interdite est donc $-1$.

> **Conclusion.** La valeur interdite est $\boxed{-1}$.`,
    r`**Étape 1 — Énoncer le théorème du quotient nul.**
$$\frac{A(x)}{B(x)} = 0 \iff A(x) = 0 \quad \text{et} \quad B(x) \ne 0.$$
Il faut donc chercher les zéros du numérateur en écartant ceux du dénominateur.

**Étape 2 — Étudier A, B et C.**
A : $x \ne -2$ et $(x-2)(x+2) = 0$ donne $x = 2$ (car $-2$ est exclu) : $S = \{2\}$. B : $x^2+4 > 0$ n'est jamais nul : $S = \varnothing$. C : $x \ne -2$ et $x-2 = 0$ donne $x = 2$ : $S = \{2\}$.

**Étape 3 — Étudier D.**
D : $x \ne 2$ et $(x-2)(x+2) = 0$ donne $x = -2$, qui est autorisé : $S = \{-2\}$. Seule D convient.

> **Conclusion.** La bonne réponse est la proposition D : « $\frac{x^2-4}{x-2}=0$ ».`,
    r`**Étape 1 — Déterminer la valeur interdite.**
Le dénominateur $x-2$ s'annule pour $x = 2$ : on impose $x \ne 2$.

**Étape 2 — Annuler le numérateur.**
$x^2-9 = (x-3)(x+3) = 0$ donne $x = 3$ ou $x = -3$.

**Étape 3 — Vérifier et choisir la plus grande.**
Les valeurs $3$ et $-3$ sont différentes de $2$, donc toutes deux acceptées : $S = \{-3\,;\,3\}$. La plus grande solution est $3$. Contrôle : $\frac{3^2-9}{3-2} = \frac{0}{1} = 0$.

> **Conclusion.** La plus grande solution est $\boxed{3}$.`,
    r`**Étape 1 — Déterminer la valeur interdite.**
Le dénominateur $x-3$ s'annule pour $x = 3$ : on impose $x \ne 3$.

**Étape 2 — Factoriser et résoudre.**
$x^2-5x+6 = (x-2)(x-3)$. Pour $x \ne 3$ :
$$\frac{(x-2)(x-3)}{x-3} = 0 \iff x-2 = 0 \iff x = 2.$$
La valeur $x = 3$, qui annule aussi le numérateur, est exclue.

**Étape 3 — Vérifier.**
$2 \ne 3$ : la solution est acceptée. Contrôle : $\frac{4-10+6}{2-3} = \frac{0}{-1} = 0$. Donc $S = \{2\}$.

> **Conclusion.** La solution est $\boxed{2}$.`,
    r`**Étape 1 — Déterminer la valeur interdite.**
Le dénominateur $x-1$ s'annule pour $x = 1$ : on impose $x \ne 1$.

**Étape 2 — Résoudre.**
$x^2-1 = (x-1)(x+1)$, donc pour $x \ne 1$ l'équation devient $x+1 = 0$, soit $x = -1$, qui est autorisé.

**Étape 3 — Conclure.**
La seule solution est $-1$ : $S = \{-1\}$. La valeur $x = 1$ annule le numérateur mais aussi le dénominateur : elle est interdite. Écrire $S = \{-1\,;\,1\}$ est donc faux.

> **Conclusion.** La réponse est « faux ».`,
    r`**Étape 1 — Déterminer la valeur interdite.**
Le dénominateur $x-2$ s'annule pour $x = 2$ : la fraction n'est définie que pour $x \ne 2$.

**Étape 2 — Résoudre.**
$x^2-4x+4 = (x-2)^2$. L'équation $\frac{(x-2)^2}{x-2} = 0$ donne, pour $x \ne 2$, $x-2 = 0$, soit $x = 2$. Mais cette valeur est justement interdite.

**Étape 3 — Éliminer les autres propositions.**
Aucune valeur autorisée n'est solution : $S = \varnothing$. A, $\{2\}$, est faux car $2$ est interdit. B, $\{0\}$, est faux : en $x = 0$ la fraction vaut $\frac{4}{-2} = -2 \ne 0$. D inclut $2$ et $-2$, qui ne convient pas. Seule C convient.

> **Conclusion.** La bonne réponse est la proposition C : « $\varnothing$ ».`,
    r`**Étape 1 — Déterminer la valeur interdite.**
Le dénominateur $x+2$ s'annule pour $x = -2$ : on impose $x \ne -2$.

**Étape 2 — Annuler le numérateur.**
$x(x-1) = 0$ donne $x = 0$ ou $x = 1$. Ces deux valeurs sont différentes de $-2$ : elles sont acceptées. Ainsi $S = \{0\,;\,1\}$.

**Étape 3 — Tester les nombres proposés.**
En $x = -2$, la fraction n'est pas définie : $-2$ ne convient pas. En $x = 2$, la fraction vaut $\frac{2 \times 1}{4} = \frac{1}{2} \ne 0$. Seuls $0$ et $1$ sont solutions : propositions B et C.

> **Conclusion.** Les bonnes réponses sont la proposition B : « $0$ » et la proposition C : « $1$ ».`,
    r`**Étape 1 — Déterminer la valeur interdite.**
Le dénominateur $x-3$ s'annule pour $x = 3$ : on impose $x \ne 3$.

**Étape 2 — Factoriser et résoudre.**
$x^2-7x+12 = (x-3)(x-4)$. Pour $x \ne 3$ :
$$\frac{(x-3)(x-4)}{x-3} = 0 \iff x-4 = 0 \iff x = 4.$$
La valeur $x = 3$ est exclue. Ainsi $S = \{4\}$.

**Étape 3 — Calculer la somme.**
La somme des solutions vaut $4$. Vérification : $\frac{4^2-7 \times 4+12}{4-3} = \frac{16-28+12}{1} = 0$.

> **Conclusion.** La somme des solutions est $\boxed{4}$.`,
    r`**Étape 1 — Déterminer les valeurs interdites.**
$x^2-1 = (x-1)(x+1)$ s'annule pour $x = 1$ et $x = -1$ : la fraction est définie pour $x \notin \{-1\,;\,1\}$.

**Étape 2 — Résoudre.**
Le numérateur $(x+1)(x-4)$ s'annule pour $x = -1$ ou $x = 4$. La valeur $-1$ est interdite, donc elle est rejetée : il reste $x = 4$.

**Étape 3 — Éliminer les autres propositions.**
$S = \{4\}$. A et B incluent $-1$, interdit. C inclut $1$, interdit. Vérification : $\frac{(4+1)(4-4)}{16-1} = \frac{0}{15} = 0$. Seule D convient.

> **Conclusion.** La bonne réponse est la proposition D : « $\{4\}$ ».`,
    r`**Étape 1 — Étudier le dénominateur.**
Pour tout réel $x$, $x^2+1 \ge 1 > 0$. Le dénominateur ne s'annule jamais : il n'y a aucune valeur interdite.

**Étape 2 — Résoudre.**
$$\frac{x^2-16}{x^2+1} = 0 \iff x^2-16 = 0 \iff x = 4 \text{ ou } x = -4.$$

**Étape 3 — Vérifier et compter.**
Les deux valeurs conviennent : en $x = 4$ comme en $x = -4$, le numérateur est nul et le dénominateur vaut $17 \ne 0$. L'ensemble des solutions est $S = \{-4\,;\,4\}$, qui contient deux solutions.

> **Conclusion.** Le nombre de solutions est $\boxed{2}$.`,
    r`**Étape 1 — Déterminer la valeur interdite.**
Le dénominateur $x$ s'annule pour $x = 0$ : on impose $x \ne 0$.

**Étape 2 — Annuler le numérateur.**
$x(x+3) = 0$ donne $x = 0$ ou $x = -3$. La valeur $x = 0$ est interdite : elle est exclue. Il reste $x = -3$.

**Étape 3 — Vérifier.**
En $x = -3$ : $\frac{-3 \times 0}{-3} = 0$. L'équation a pour unique solution $-3$ : l'affirmation est vraie.

> **Conclusion.** La réponse est « vrai ».`,
    r`**Étape 1 — Tester A.**
A : en $x = 1$, le numérateur $x-1$ vaut $0$ et le dénominateur $x+2$ vaut $3 \ne 0$. La fraction vaut $0$ : $x = 1$ est solution. A convient.

**Étape 2 — Tester B et D.**
B : en $x = 1$, le dénominateur $x-1$ s'annule : la fraction n'est pas définie, donc $1$ n'est pas solution. B est fausse. D : en $x = 1$, le dénominateur $x-1$ s'annule aussi : D est fausse (cette équation n'a d'ailleurs aucune solution).

**Étape 3 — Tester C.**
C : en $x = 1$, le numérateur vaut $1-3+2 = 0$ et le dénominateur vaut $4 \ne 0$ : $x = 1$ est solution. Les propositions A et C conviennent.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $\frac{x-1}{x+2}=0$ » et la proposition C : « $\frac{x^2-3x+2}{x+3}=0$ ».`,
    r`**Étape 1 — Déterminer les valeurs interdites.**
$x^2-5x+6 = (x-2)(x-3)$ s'annule pour $x = 2$ et $x = 3$ : la fraction est définie pour $x \notin \{2\,;\,3\}$.

**Étape 2 — Résoudre.**
$x^2-9 = (x-3)(x+3)$ s'annule pour $x = 3$ ou $x = -3$. La valeur $x = 3$ est interdite : elle est rejetée. La seule solution est donc $x = -3$.

**Étape 3 — Vérifier.**
En $x = -3$, le numérateur vaut $9-9 = 0$ et le dénominateur vaut $9+15+6 = 30 \ne 0$. Ainsi $S = \{-3\}$ : l'unique solution est bien $-3$.

> **Conclusion.** L'unique solution est $\boxed{-3}$.`,
    r`**Étape 1 — Déterminer les valeurs interdites.**
$x^2-1 = (x-1)(x+1)$ s'annule pour $x = 1$ et $x = -1$ : la fraction est définie pour $x \notin \{-1\,;\,1\}$.

**Étape 2 — Résoudre.**
$x^2+x = x(x+1)$ s'annule pour $x = 0$ ou $x = -1$. La valeur $x = -1$ est interdite et doit être rejetée : il reste $x = 0$.

**Étape 3 — Conclure et éliminer.**
$S = \{0\}$. Vérification : $\frac{0+0}{0-1} = 0$. B inclut $-1$, interdit ; C inclut $1$, interdit ; D est faux car $0$ convient. Seule A convient.

> **Conclusion.** La bonne réponse est la proposition A : « $\{0\}$ ».`,
    r`**Étape 1 — Factoriser et déterminer le domaine.**
$x^2-3x+2 = (x-1)(x-2)$ s'annule pour $x = 1$ et $x = 2$ : la fraction est définie pour $x \notin \{1\,;\,2\}$.

**Étape 2 — Résoudre.**
$x^3-4x = x(x^2-4) = x(x-2)(x+2)$ s'annule pour $x = 0$, $x = 2$ ou $x = -2$. La valeur $x = 2$ est interdite, donc $S = \{-2\,;\,0\}$.

**Étape 3 — Calculer la somme.**
$-2+0 = -2$. On vérifie en $x = -2$ : $\frac{-8+8}{4+6+2} = \frac{0}{12} = 0$, et en $x = 0$ la fraction vaut $\frac{0}{2} = 0$.

> **Conclusion.** La somme des solutions est $\boxed{-2}$.`,
    r`**Étape 1 — Déterminer les valeurs interdites.**
$x^2-4 = (x-2)(x+2)$ s'annule pour $x = 2$ et $x = -2$ : la fraction est définie pour $x \notin \{-2\,;\,2\}$.

**Étape 2 — Résoudre.**
Le numérateur $(x-2)(x+2)$ s'annule pour $x = 2$ ou $x = -2$, mais ces deux valeurs sont précisément les valeurs interdites : elles sont toutes les deux exclues.

**Étape 3 — Conclure.**
Aucune valeur autorisée n'annule le numérateur : $S = \varnothing$. En effet, pour $x \notin \{-2\,;\,2\}$, la fraction vaut $1 \ne 0$. L'équation n'a aucune solution : l'affirmation est vraie.

> **Conclusion.** La réponse est « vrai ».`,
    r`**Étape 1 — Déterminer les valeurs interdites.**
$x^2-4 = (x-2)(x+2)$ s'annule pour $x = 2$ et $x = -2$ : la fraction est définie pour $x \notin \{-2\,;\,2\}$.

**Étape 2 — Résoudre.**
Le numérateur $x(x^2-9) = x(x-3)(x+3)$ s'annule pour $x = 0$, $x = 3$ ou $x = -3$. Aucune de ces trois valeurs n'est interdite : $S = \{-3\,;\,0\,;\,3\}$.

**Étape 3 — Choisir les propositions.**
Parmi les nombres proposés, $-3$, $0$ et $3$ sont solutions : propositions A, C et D. La valeur $-2$ est interdite : elle ne convient pas. Vérification en $x = 3$ : $\frac{3 \times 0}{5} = 0$.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $-3$ », la proposition C : « $0$ » et la proposition D : « $3$ ».`,
  ],
  "2nde-equations-p4-s1": [
    r`**Étape 1 — Noter la valeur interdite.**
Le dénominateur $x-1$ s'annule pour $x = 1$ : on impose $x \ne 1$.

**Étape 2 — Multiplier par $x-1$.**
Pour $x \ne 1$ :
$$\frac{2x-5}{x-1} = 3 \iff 2x-5 = 3(x-1) \iff 2x-5 = 3x-3.$$

**Étape 3 — Résoudre et vérifier.**
$2x-5 = 3x-3 \iff -2 = x$. La valeur $-2$ est différente de $1$, donc elle est acceptée. Vérification : $\frac{2 \times (-2)-5}{-2-1} = \frac{-9}{-3} = 3$. Ainsi $S = \{-2\}$.

> **Conclusion.** La solution est $\boxed{-2}$.`,
    r`**Étape 1 — Identifier le dénominateur.**
Dans l'équation $\frac{3x+2}{x-5} = 4$, le dénominateur est $x-5$.

**Étape 2 — Chercher sa valeur d'annulation.**
$x-5 = 0$ donne $x = 5$. Pour cette valeur, le quotient $\frac{3x+2}{x-5}$ n'est pas défini : c'est la valeur interdite à écarter avant toute multiplication.

**Étape 3 — Éliminer les autres propositions.**
B, $-5$, annule $x+5$ et non $x-5$. C, $4$, est la constante du second membre, pas une valeur interdite. D, $-\frac{2}{3}$, annule le numérateur $3x+2$, ce qui est autorisé. Seule A convient.

> **Conclusion.** La bonne réponse est la proposition A : « $5$ ».`,
    r`**Étape 1 — Noter la valeur interdite.**
Le dénominateur $x-1$ s'annule pour $x = 1$ : on impose $x \ne 1$.

**Étape 2 — Multiplier par $x-1$.**
Pour $x \ne 1$ :
$$\frac{x+1}{x-1} = 1 \iff x+1 = x-1 \iff 1 = -1,$$
ce qui est impossible.

**Étape 3 — Conclure.**
L'équation n'a aucune solution : $S = \varnothing$. On peut aussi écrire $\frac{x+1}{x-1} = 1 + \frac{2}{x-1}$, qui n'est jamais égal à $1$ puisque $\frac{2}{x-1} \ne 0$. L'affirmation est vraie.

> **Conclusion.** La réponse est « vrai ».`,
    r`**Étape 1 — Noter la valeur interdite.**
Le dénominateur $x+2$ s'annule pour $x = -2$ : on impose $x \ne -2$.

**Étape 2 — Multiplier par $x+2$.**
Pour $x \ne -2$ :
$$\frac{x}{x+2} = 3 \iff x = 3(x+2) \iff x = 3x+6.$$

**Étape 3 — Résoudre et vérifier.**
$x = 3x+6 \iff -2x = 6 \iff x = -3$. La valeur $-3$ est différente de $-2$, donc elle est acceptée. Vérification : $\frac{-3}{-3+2} = \frac{-3}{-1} = 3$. Ainsi $S = \{-3\}$.

> **Conclusion.** La solution est $\boxed{-3}$.`,
    r`**Étape 1 — Noter la valeur interdite.**
L'équation $\frac{3x-1}{x+1} = 2$ impose $x+1 \ne 0$, soit $x \ne -1$.

**Étape 2 — Multiplier par $x+1$.**
Pour $x \ne -1$ :
$$3x-1 = 2(x+1) \iff 3x-1 = 2x+2.$$

**Étape 3 — Résoudre, vérifier et éliminer.**
$3x-1 = 2x+2 \iff x = 3$. Cette valeur est différente de $-1$ : elle est acceptée. Vérification : $\frac{3 \times 3-1}{3+1} = \frac{8}{4} = 2$. A, $1$, donne $\frac{2}{2} = 1$ ; C, $-3$, donne $\frac{-10}{-2} = 5$ ; D, $5$, donne $\frac{14}{6} \ne 2$. Seule B convient.

> **Conclusion.** La bonne réponse est la proposition B : « $3$ ».`,
    r`**Étape 1 — Noter la valeur interdite.**
L'équation $\frac{4x-3}{x-2} = 5$ impose $x \ne 2$.

**Étape 2 — Multiplier par $x-2$.**
Pour $x \ne 2$ :
$$4x-3 = 5(x-2) \iff 4x-3 = 5x-10.$$

**Étape 3 — Résoudre et vérifier.**
$4x-3 = 5x-10 \iff 7 = x$. La valeur $7$ est différente de $2$, donc acceptée. Vérification : $\frac{4 \times 7-3}{7-2} = \frac{25}{5} = 5$. L'ensemble des solutions est $S = \{7\}$.

> **Conclusion.** La solution est $\boxed{7}$.`,
    r`**Étape 1 — Noter la valeur interdite.**
L'équation $\frac{2x-1}{x+2} = -1$ impose $x+2 \ne 0$, soit $x \ne -2$.

**Étape 2 — Multiplier par $x+2$.**
Pour $x \ne -2$ :
$$2x-1 = -(x+2) \iff 2x-1 = -x-2.$$

**Étape 3 — Résoudre, vérifier et éliminer.**
$2x-1 = -x-2 \iff 3x = -1 \iff x = -\frac{1}{3}$. Cette valeur est différente de $-2$ : elle est acceptée. Vérification : $\frac{2 \times (-\frac{1}{3})-1}{-\frac{1}{3}+2} = \frac{-\frac{5}{3}}{\frac{5}{3}} = -1$. A, $\frac{1}{3}$, ne convient pas ; B, $-3$, donne $\frac{-7}{-1} = 7 \ne -1$ ; D, $3$, donne $\frac{5}{5} = 1 \ne -1$. Seule C convient.

> **Conclusion.** La bonne réponse est la proposition C : « $-\frac{1}{3}$ ».`,
    r`**Étape 1 — Noter la valeur interdite.**
L'équation $\frac{3x+1}{x-1} = 2$ impose $x \ne 1$.

**Étape 2 — Multiplier par $x-1$.**
Pour $x \ne 1$ :
$$3x+1 = 2(x-1) \iff 3x+1 = 2x-2.$$

**Étape 3 — Résoudre et vérifier.**
$3x+1 = 2x-2 \iff x = -3$. Cette valeur est différente de $1$, donc elle est acceptée. Vérification : $\frac{3 \times (-3)+1}{-3-1} = \frac{-8}{-4} = 2$. L'affirmation est vraie.

> **Conclusion.** La réponse est « vrai ».`,
    r`**Étape 1 — Noter la valeur interdite.**
L'équation $\frac{2x+5}{x+1} = 3$ impose $x+1 \ne 0$, soit $x \ne -1$.

**Étape 2 — Multiplier par $x+1$.**
Pour $x \ne -1$ :
$$2x+5 = 3(x+1) \iff 2x+5 = 3x+3.$$

**Étape 3 — Résoudre et vérifier.**
$2x+5 = 3x+3 \iff 2 = x$. La valeur $2$ est différente de $-1$, donc elle est acceptée. Vérification : $\frac{2 \times 2+5}{2+1} = \frac{9}{3} = 3$. L'ensemble des solutions est $S = \{2\}$.

> **Conclusion.** La solution est $\boxed{2}$.`,
    r`**Étape 1 — Tester A et B en $x = 2$.**
A : $\frac{2+1}{2-1} = \frac{3}{1} = 3$ : $x = 2$ est solution. B : $\frac{2 \times 2-1}{2+1} = \frac{3}{3} = 1$ : $x = 2$ est solution.

**Étape 2 — Tester C.**
C : en $x = 2$, le numérateur vaut $2-2 = 0$ et le quotient vaut $\frac{0}{3} = 0 \ne 2$ : $x = 2$ n'est pas solution.

**Étape 3 — Tester D.**
D : en $x = 2$, le dénominateur $x-2$ s'annule : l'équation n'est pas définie en $2$, donc $2$ n'est pas solution. Les bonnes réponses sont A et B.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $\frac{x+1}{x-1}=3$ » et la proposition B : « $\frac{2x-1}{x+1}=1$ ».`,
    r`**Étape 1 — Noter la valeur interdite et simplifier.**
L'équation $\frac{x^2-16}{x+4} = 5$ impose $x \ne -4$. Pour $x \ne -4$ :
$$\frac{x^2-16}{x+4} = \frac{(x-4)(x+4)}{x+4} = x-4.$$

**Étape 2 — Résoudre.**
L'équation devient $x-4 = 5$, soit $x = 9$.

**Étape 3 — Vérifier.**
La valeur $9$ est différente de $-4$, donc elle est acceptée. Vérification : $\frac{9^2-16}{9+4} = \frac{81-16}{13} = \frac{65}{13} = 5$. Ainsi $S = \{9\}$.

> **Conclusion.** La solution est $\boxed{9}$.`,
    r`**Étape 1 — Simplifier pour $x \ne -1$.**
L'équation $\frac{x^2-1}{x+1} = 5$ impose $x \ne -1$. Pour $x \ne -1$ :
$$\frac{x^2-1}{x+1} = \frac{(x-1)(x+1)}{x+1} = x-1.$$

**Étape 2 — Résoudre.**
$x-1 = 5$ donne $x = 6$, qui est différent de $-1$ : $S = \{6\}$.

**Étape 3 — Éliminer les autres propositions.**
A et C incluent $-1$ ou $1$, qui ne conviennent pas : en $x = 1$, la fraction vaut $0 \ne 5$. B, $\varnothing$, est faux puisque $6$ convient : $\frac{36-1}{7} = \frac{35}{7} = 5$. Seule D convient.

> **Conclusion.** La bonne réponse est la proposition D : « $\{6\}$ ».`,
    r`**Étape 1 — Noter la valeur interdite.**
L'équation $\frac{4x-1}{x-1} = 2$ impose $x \ne 1$.

**Étape 2 — Multiplier par $x-1$.**
Pour $x \ne 1$ :
$$4x-1 = 2(x-1) \iff 4x-1 = 2x-2.$$

**Étape 3 — Résoudre et vérifier.**
$4x-1 = 2x-2 \iff 2x = -1 \iff x = -\frac{1}{2} = -0{,}5$. Cette valeur est différente de $1$, donc acceptée. Vérification : $\frac{4 \times (-0{,}5)-1}{-0{,}5-1} = \frac{-3}{-1{,}5} = 2$. Ainsi $S = \{-0{,}5\}$.

> **Conclusion.** La solution est $\boxed{-0{,}5}$.`,
    r`**Étape 1 — Noter la valeur interdite.**
L'équation $\frac{3x-1}{x+1} = 3$ impose $x \ne -1$.

**Étape 2 — Multiplier par $x+1$.**
Pour $x \ne -1$ :
$$3x-1 = 3(x+1) \iff 3x-1 = 3x+3.$$

**Étape 3 — Conclure.**
En retranchant $3x$ aux deux membres, on obtient $-1 = 3$, qui est impossible. L'équation n'a aucune solution. On peut aussi écrire $\frac{3x-1}{x+1} = 3 - \frac{4}{x+1}$, qui n'est jamais égal à $3$. L'affirmation est vraie.

> **Conclusion.** La réponse est « vrai ».`,
    r`**Étape 1 — Étudier A et B.**
A : $\frac{3x-2}{x+1} = 3 \iff 3x-2 = 3x+3 \iff -2 = 3$ : aucune solution. A convient. B : $\frac{x-1}{x+2} = 1 \iff x-1 = x+2 \iff -1 = 2$ : aucune solution. B convient.

**Étape 2 — Étudier C.**
C : $\frac{2x}{x-1} = 0 \iff 2x = 0$ et $x \ne 1$, donc $x = 0$. La solution $0$ existe : C ne convient pas.

**Étape 3 — Étudier D et conclure.**
D : $\frac{x+4}{x} = 1 \iff x+4 = x \iff 4 = 0$ : aucune solution. D convient. Les équations sans solution sont A, B et D.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $\frac{3x-2}{x+1}=3$ », la proposition B : « $\frac{x-1}{x+2}=1$ » et la proposition D : « $\frac{x+4}{x}=1$ ».`,
    r`**Étape 1 — Noter la valeur interdite et simplifier.**
L'équation $\frac{x^2-7x+12}{x-3} = 2$ impose $x \ne 3$. Or $x^2-7x+12 = (x-3)(x-4)$, donc pour $x \ne 3$ la fraction vaut $x-4$.

**Étape 2 — Résoudre.**
$x-4 = 2$ donne $x = 6$, qui est différent de $3$.

**Étape 3 — Vérifier.**
La valeur $6$ est acceptée. Contrôle dans la fraction initiale : $\frac{6^2-7 \times 6+12}{6-3} = \frac{36-42+12}{3} = \frac{6}{3} = 2$. La solution est bien $6$.

> **Conclusion.** La solution est $\boxed{6}$.`,
    r`**Étape 1 — Noter la valeur interdite et multiplier.**
L'équation $\frac{x^2+x}{x+3} = 2$ impose $x \ne -3$. Pour $x \ne -3$ :
$$x^2+x = 2(x+3) \iff x^2+x = 2x+6.$$

**Étape 2 — Résoudre l'équation du second degré.**
$x^2-x-6 = 0$. Le discriminant vaut $\Delta = 1+24 = 25$, donc $x = \frac{1-5}{2} = -2$ ou $x = \frac{1+5}{2} = 3$.

**Étape 3 — Vérifier et éliminer.**
Aucune des deux valeurs n'annule $x+3$. Vérification : en $x = -2$, $\frac{4-2}{1} = 2$ ; en $x = 3$, $\frac{9+3}{6} = 2$. A et D oublient une solution, B inclut $-3$ qui est interdit. Seule C convient.

> **Conclusion.** La bonne réponse est la proposition C : « $\{-2\,;\,3\}$ ».`,
    r`**Étape 1 — Noter la valeur interdite.**
L'équation $\frac{x^2}{x+2} = 1$ impose $x \ne -2$.

**Étape 2 — Multiplier par $x+2$.**
Pour $x \ne -2$ :
$$x^2 = x+2 \iff x^2-x-2 = 0.$$

**Étape 3 — Résoudre et filtrer.**
$x^2-x-2 = (x-2)(x+1) = 0$ donne $x = 2$ ou $x = -1$. La valeur $-1$ est différente de $-2$, donc acceptée : $S = \{2\,;\,-1\}$. Vérification : $\frac{4}{4} = 1$ et $\frac{1}{1} = 1$. Il y a donc deux solutions réelles.

> **Conclusion.** Le nombre de solutions est $\boxed{2}$.`,
    r`**Étape 1 — Noter la valeur interdite et simplifier.**
L'équation $\frac{x^2-6x+8}{x-2} = 2$ impose $x \ne 2$. Or $x^2-6x+8 = (x-2)(x-4)$, donc pour $x \ne 2$ la fraction vaut $x-4$.

**Étape 2 — Résoudre.**
$x-4 = 2$ donne $x = 6$, qui est différent de $2$. La solution est donc $x = 6$.

**Étape 3 — Réfuter l'affirmation.**
En $x = 4$, la fraction vaut $\frac{16-24+8}{4-2} = \frac{0}{2} = 0 \ne 2$. La solution n'est pas $4$ mais $6$ : l'affirmation est fausse.

> **Conclusion.** La réponse est « faux ».`,
    r`**Étape 1 — Résoudre A et B.**
A : $\frac{x^2-4}{x-2} = 2$ avec $x \ne 2$ devient $\frac{(x-2)(x+2)}{x-2} = x+2 = 2$, soit $x = 0$, qui est autorisé : une seule solution. A convient. B : $\frac{x^2-16}{x-4} = 8$ avec $x \ne 4$ devient $x+4 = 8$, soit $x = 4$, qui est interdit : aucune solution. B ne convient pas.

**Étape 2 — Résoudre C.**
C : $\frac{x^2-1}{x+1} = 0$ avec $x \ne -1$ devient $x-1 = 0$, soit $x = 1$ : une seule solution. C convient.

**Étape 3 — Résoudre D et conclure.**
D : $\frac{x}{x-2} = 1$ avec $x \ne 2$ devient $x = x-2$, soit $0 = -2$ : aucune solution. D ne convient pas. Les bonnes réponses sont A et C.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $\frac{x^2-4}{x-2}=2$ » et la proposition C : « $\frac{x^2-1}{x+1}=0$ ».`,
  ],
  "2nde-equations-p5-s0": [
    r`**Étape 1 — Rappeler ce qu'est une inéquation.**
Une inéquation est une inégalité contenant une inconnue : on y trouve l'un des symboles $\le$, $<$, $\ge$ ou $>$ en plus de l'inconnue $x$. La proposition A comporte un signe $=$ : c'est une équation, pas une inéquation.

**Étape 2 — Écarter les expressions.**
Les propositions B et D sont des expressions : elles ne comportent aucun symbole de comparaison. Seule la proposition C associe l'expression $5x - 3$ et le nombre $2$ par un symbole d'inégalité $\le$.

**Étape 3 — Conclure.**
La seule inéquation de la liste est donc la proposition C.

> **Conclusion.** La bonne réponse est la proposition C : « $5x - 3 \le 2$ ».`,
    r`**Étape 1 — Isoler le terme en $x$.**
On retranche $1$ aux deux membres de l'inégalité : $2x + 1 - 1 \le 7 - 1$, ce qui donne $2x \le 6$. L'inégalité est conservée car on soustrait le même nombre des deux côtés.

**Étape 2 — Diviser par le coefficient de $x$.**
On divise les deux membres par $2$. Comme $2 > 0$, le sens de l'inégalité ne change pas : $x \le 3$. L'ensemble des solutions est $]-\infty\,;\,3]$.

**Étape 3 — Vérifier.**
Pour $x = 3$, $2 \times 3 + 1 = 7 \le 7$ est vrai. Pour $x = 4$, $2 \times 4 + 1 = 9 \le 7$ est faux. La plus grande solution est donc bien $3$.

> **Conclusion.** La plus grande solution est $\boxed{3}$.`,
    r`**Étape 1 — Remplacer $x$ par $4$ dans le membre de gauche.**
On calcule $3 \times 4 - 5 = 12 - 5 = 7$. Le membre de gauche vaut donc $7$ lorsque $x = 4$.

**Étape 2 — Comparer au second membre.**
L'inéquation $3x - 5 > 6$ devient, pour $x = 4$, l'affirmation $7 > 6$. Cette affirmation est vraie.

**Étape 3 — Conclure.**
Le nombre $4$ rend l'inégalité vraie : il appartient à l'ensemble des solutions de l'inéquation. La réponse à la question posée est donc affirmative.

> **Conclusion.** La réponse est « oui » : $4$ est solution de l'inéquation $3x - 5 > 6$.`,
    r`**Étape 1 — Isoler $x$.**
On retranche $2$ aux deux membres : $x + 2 - 2 \ge 5 - 2$, soit $x \ge 3$. L'ensemble des solutions est donc l'ensemble des réels supérieurs ou égaux à $3$.

**Étape 2 — Comparer avec les propositions.**
La proposition A décrit $x \le 3$ (mauvais sens), la proposition C $x \le 7$ et la proposition D $x \ge 7$ : ces trois propositions se trompent sur le sens ou sur la valeur de la borne. Seule la proposition B correspond à $x \ge 3$.

**Étape 3 — Vérifier.**
Pour $x = 3$, $3 + 2 = 5 \ge 5$ est vrai ; pour $x = 2$, $2 + 2 = 4 \ge 5$ est faux. La borne $3$ est bien incluse.

> **Conclusion.** La bonne réponse est la proposition B : « $x \ge 3$ ».`,
    r`**Étape 1 — Résoudre l'inéquation.**
On ajoute $3$ aux deux membres : $2x \le 8$. On divise par $2 > 0$, sans changer le sens : $x \le 4$. Les solutions sont tous les réels inférieurs ou égaux à $4$.

**Étape 2 — Tester chaque nombre proposé.**
$-1 \le 4$ : oui. $0 \le 4$ : oui. $4 \le 4$ : oui, la borne est incluse. $5 \le 4$ : non. Ainsi $-1$, $0$ et $4$ sont solutions, $5$ ne l'est pas.

**Étape 3 — Conclure.**
Les nombres de la liste qui conviennent sont donc $-1$, $0$ et $4$, soit les propositions A, B et C.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $-1$ », la proposition B : « $0$ » et la proposition C : « $4$ ».`,
    r`**Étape 1 — Résoudre l'inéquation.**
On ajoute $7$ aux deux membres : $3x < 15$. On divise par $3 > 0$, le sens est conservé : $x < 5$. Les solutions réelles sont les nombres strictement inférieurs à $5$.

**Étape 2 — Caractériser les non-solutions.**
Un entier $n$ n'est pas solution lorsque $n \ge 5$. Les entiers qui ne sont pas solutions sont donc $5$, $6$, $7$, etc. Le plus petit d'entre eux est $5$.

**Étape 3 — Vérifier.**
Pour $x = 4$ : $3 \times 4 - 7 = 5 < 8$, vrai. Pour $x = 5$ : $3 \times 5 - 7 = 8$, et $8 < 8$ est faux car l'inégalité est stricte. Le plus petit entier non solution est bien $5$.

> **Conclusion.** Le plus petit entier non solution est $\boxed{5}$.`,
    r`**Étape 1 — Traduire chaque morceau de la phrase.**
« Le triple d'un nombre diminué de $4$ » signifie qu'on multiplie $x$ par $3$ puis qu'on retranche $4$ : on obtient $3x - 4$. « Au plus égal à $11$ » signifie « inférieur ou égal à $11$ », ce qui se traduit par $\le 11$.

**Étape 2 — Assembler et écarter les autres propositions.**
La condition s'écrit donc $3x - 4 \le 11$. La proposition B traduit « au moins égal » ($\ge$), la proposition C une inégalité stricte ($<$), et la proposition D calcule le triple de $x - 4$ au lieu de retrancher $4$ au triple de $x$.

**Étape 3 — Conclure.**
La seule traduction fidèle de la phrase est la proposition A.

> **Conclusion.** La bonne réponse est la proposition A : « $3x - 4 \le 11$ ».`,
    r`**Étape 1 — Mettre le problème en inéquation.**
Soit $x$ le nombre cherché. Son cinquième s'écrit $\frac{x}{5}$ ; augmenté de $2$, il vaut $\frac{x}{5} + 2$. La condition « strictement supérieur à $4$ » donne $\frac{x}{5} + 2 > 4$.

**Étape 2 — Résoudre l'inéquation.**
On retranche $2$ : $\frac{x}{5} > 2$. On multiplie par $5 > 0$, sans changer le sens : $x > 10$. Les solutions réelles sont donc les nombres strictement supérieurs à $10$.

**Étape 3 — Chercher la plus petite valeur entière.**
Le plus petit entier strictement supérieur à $10$ est $11$. Vérification : pour $x = 11$, $\frac{11}{5} + 2 = 2{,}2 + 2 = 4{,}2 > 4$ ; pour $x = 10$, $\frac{10}{5} + 2 = 4$, qui n'est pas strictement supérieur à $4$.

> **Conclusion.** La plus petite valeur entière possible est $\boxed{11}$.`,
    r`**Étape 1 — Transformer la première inéquation.**
On ajoute $1$ aux deux membres de $2x - 1 > 3$ : on obtient $2x > 4$. L'ensemble des solutions n'a pas changé.

**Étape 2 — Comparer les deux inéquations.**
La seconde inéquation est précisément $2x > 4$. Les deux inéquations se ramènent donc l'une à l'autre par une opération qui conserve les solutions : elles ont le même ensemble de solutions, à savoir $x > 2$. Elles sont équivalentes.

**Étape 3 — Vérifier sur deux valeurs.**
Pour $x = 3$ : $2 \times 3 - 1 = 5 > 3$ et $2 \times 3 = 6 > 4$ : les deux inégalités sont vraies. Pour $x = 2$ : $3 > 3$ est faux et $4 > 4$ est faux : les deux sont fausses. Les deux inéquations se comportent bien de la même façon.

> **Conclusion.** La réponse est « vrai » : les inéquations $2x - 1 > 3$ et $2x > 4$ sont équivalentes.`,
    r`**Étape 1 — Résoudre l'inéquation.**
On multiplie les deux membres par $2 > 0$, sans changer le sens : $x - 1 \le 6$. On ajoute $1$ : $x \le 7$. Les solutions sont tous les réels inférieurs ou égaux à $7$.

**Étape 2 — Tester chaque nombre proposé.**
$7 \le 7$ : oui, la borne est incluse. $8 \le 7$ : non. $6 \le 7$ : oui. $9 \le 7$ : non. Les nombres solutions de la liste sont donc $7$ et $6$.

**Étape 3 — Conclure.**
Les propositions A et C sont les bonnes réponses.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $7$ » et la proposition C : « $6$ ».`,
    r`**Étape 1 — Résoudre l'inéquation.**
On retranche $3$ aux deux membres : $-2x \ge 4$. On divise ensuite par $-2$. Comme $-2 < 0$, le sens de l'inégalité change : $x \le \frac{4}{-2} = -2$. Les solutions réelles sont les nombres inférieurs ou égaux à $-2$.

**Étape 2 — Chercher le plus grand entier solution.**
L'ensemble des solutions est $]-\infty\,;\,-2]$. Le plus grand entier qu'il contient est $-2$ lui-même, puisque la borne est incluse.

**Étape 3 — Vérifier et écarter les autres propositions.**
Pour $x = -2$ : $3 - 2 \times (-2) = 3 + 4 = 7 \ge 7$, vrai. Pour $x = -1$ : $3 - 2 \times (-1) = 5 \ge 7$, faux. La proposition A ($-3$) est une solution, mais elle est plus petite que $-2$ ; les propositions C et D ne sont pas solutions. Seule la proposition B convient.

> **Conclusion.** La bonne réponse est la proposition B : « $-2$ ».`,
    r`**Étape 1 — Regrouper les $x$ dans le membre de gauche.**
On retranche $2x$ aux deux membres : $x - 3 - 2x \le 2x + 5 - 2x$, soit $-x - 3 \le 5$. On ajoute $3$ : $-x \le 8$.

**Étape 2 — Diviser par $-1$.**
Comme $-1 < 0$, le sens de l'inégalité change : $x \ge -8$. L'ensemble des solutions est $[-8\,;\,+\infty[$.

**Étape 3 — Plus petite solution entière et vérification.**
Le plus petit entier supérieur ou égal à $-8$ est $-8$. Pour $x = -8$ : membre de gauche $= -8 - 3 = -11$, membre de droite $= 2 \times (-8) + 5 = -11$, et on a bien $-11 \le -11$. La valeur $-8$ convient.

> **Conclusion.** La plus petite solution entière est $\boxed{-8}$.`,
    r`**Étape 1 — Exploiter l'hypothèse par étapes.**
On suppose $x \ge 2$. En multipliant par $3 > 0$, le sens est conservé : $3x \ge 6$. En retranchant $1$ aux deux membres : $3x - 1 \ge 5$.

**Étape 2 — Conclure sur l'implication.**
Tout réel $x$ vérifiant $x \ge 2$ vérifie donc $3x - 1 \ge 5$ : l'implication proposée est vraie.

**Étape 3 — Vérifier sur la borne.**
Pour $x = 2$, on a $3 \times 2 - 1 = 5 \ge 5$, vrai. Pour $x = 2{,}5$, on obtient $6{,}5 \ge 5$, vrai également. L'affirmation est confirmée.

> **Conclusion.** La réponse est « vrai » : si $x \ge 2$, alors $3x - 1 \ge 5$.`,
    r`**Étape 1 — Mettre le problème en inéquation.**
Après $5$ heures de retrait à $x$ litres par heure, la quantité retirée est $5x$ litres. Il reste donc $120 - 5x$ litres. La condition « il reste au moins $35$ litres » s'écrit $120 - 5x \ge 35$.

**Étape 2 — Résoudre l'inéquation.**
On retranche $120$ : $-5x \ge 35 - 120 = -85$. On divise par $-5 < 0$ : le sens change, d'où $x \le \frac{-85}{-5} = 17$. La valeur de $x$ ne peut donc pas dépasser $17$.

**Étape 3 — Vérifier.**
Pour $x = 17$, il reste $120 - 5 \times 17 = 120 - 85 = 35$ litres : la condition est respectée. Pour $x = 18$, il reste $120 - 90 = 30$ litres : c'est insuffisant. La valeur maximale est bien $17$.

> **Conclusion.** La valeur maximale de $x$ est $\boxed{17}$.`,
    r`**Étape 1 — Multiplier par $3$.**
On multiplie les deux membres de $\frac{2x+1}{3} \ge 5$ par $3$. Comme $3 > 0$, le sens est conservé : $2x + 1 \ge 15$.

**Étape 2 — Isoler $x$.**
On retranche $1$ : $2x \ge 14$. On divise par $2 > 0$ : $x \ge 7$. L'ensemble des solutions est $[7\,;\,+\infty[$.

**Étape 3 — Écarter les autres propositions et vérifier.**
Les propositions A et C donnent $x \le \ldots$, donc le mauvais sens ; la proposition B donne $x \ge 2$, valeur fausse. Pour $x = 7$ : $\frac{2 \times 7 + 1}{3} = \frac{15}{3} = 5 \ge 5$, vrai ; pour $x = 6$ : $\frac{13}{3} < 5$, faux. Seule la proposition D est exacte.

> **Conclusion.** La bonne réponse est la proposition D : « $x \ge 7$ ».`,
    r`**Étape 1 — Développer chaque terme du membre de gauche.**
On a $5(x - 2) = 5x - 10$ et $-3(2x + 1) = -6x - 3$. Le membre de gauche vaut donc
$$5x - 10 - 6x - 3 = -x - 13.$$

**Étape 2 — Résoudre l'inéquation.**
L'inéquation s'écrit $-x - 13 \le 4$. En ajoutant $13$ : $-x \le 17$. En divisant par $-1 < 0$, le sens change : $x \ge -17$. L'ensemble des solutions est $[-17\,;\,+\infty[$.

**Étape 3 — Plus petite solution entière et vérification.**
Le plus petit entier supérieur ou égal à $-17$ est $-17$. Vérification pour $x = -17$ : $5(-17 - 2) - 3(2 \times (-17) + 1) = 5 \times (-19) - 3 \times (-33) = -95 + 99 = 4$, et on a bien $4 \le 4$.

> **Conclusion.** La plus petite solution entière est $\boxed{-17}$.`,
    r`**Étape 1 — Développer le membre de gauche.**
On développe : $2(x - 3) = 2x - 6$. L'inéquation devient $2x - 6 < 3x + 1$.

**Étape 2 — Regrouper les $x$ dans un membre.**
On retranche $3x$ aux deux membres : $2x - 3x - 6 < 1$, soit $-x - 6 < 1$. On ajoute $6$ : $-x < 7$.

**Étape 3 — Diviser par $-1$ et choisir.**
Comme $-1 < 0$, le sens change : $x > -7$. Les propositions A et C donnent le mauvais sens, la proposition D la mauvaise valeur. Vérification pour $x = 0$ : $2(0 - 3) = -6 < 3 \times 0 + 1 = 1$, vrai ; pour $x = -8$ : $2(-11) = -22 < -23$, faux. Seule la proposition B est exacte.

> **Conclusion.** La bonne réponse est la proposition B : « $x > -7$ ».`,
    r`**Étape 1 — Résoudre l'inéquation.**
On ajoute $1$ aux deux membres : $2x < 6$. On divise par $2 > 0$ : $x < 3$. L'ensemble des solutions est $]-\infty\,;\,3[$.

**Étape 2 — Tester le nombre $3$.**
Pour $x = 3$, le membre de gauche vaut $2 \times 3 - 1 = 5$, et l'inégalité stricte $5 < 5$ est fausse. Le nombre $3$ n'appartient donc pas à l'ensemble des solutions, qui est ouvert en $3$.

**Étape 3 — Conclure.**
L'affirmation « l'ensemble des solutions contient $3$ » est fausse.

> **Conclusion.** La réponse est « faux » : $3$ n'appartient pas à l'ensemble des solutions de $2x - 1 < 5$.`,
    r`**Étape 1 — Traduire la condition par un encadrement.**
« $2x + 3$ compris au sens large entre $5$ et $13$ » signifie que $2x + 3$ est supérieur ou égal à $5$ et inférieur ou égal à $13$ : $5 \le 2x + 3 \le 13$.

**Étape 2 — Résoudre l'encadrement.**
On retranche $3$ dans chaque membre : $5 - 3 \le 2x \le 13 - 3$, soit $2 \le 2x \le 10$. On divise ensuite chaque membre par $2 > 0$, sans changer les sens : $1 \le x \le 5$.

**Étape 3 — Plus grande valeur et vérification.**
La plus grande valeur possible de $x$ est $5$. Pour $x = 5$, $2 \times 5 + 3 = 13$, qui est bien la borne supérieure autorisée. Pour $x = 6$, $2 \times 6 + 3 = 15 > 13$, valeur refusée.

> **Conclusion.** La plus grande valeur possible de $x$ est $\boxed{5}$.`,
    r`**Étape 1 — Résoudre l'inéquation de référence.**
On ajoute $2$ aux deux membres : $3x \le 6$. On divise par $3 > 0$ : $x \le 2$. L'ensemble des solutions est $]-\infty\,;\,2]$.

**Étape 2 — Tester chaque proposition.**
A : $3x \le 6 \iff x \le 2$ : c'est la même inéquation que l'inéquation de référence, donc équivalente. B : $x \le 2$ décrit exactement le même ensemble de solutions : équivalente aussi. C : $3x \le 2 \iff x \le \frac{2}{3}$ : pas le même ensemble. D : $x \ge 2$ : sens opposé.

**Étape 3 — Conclure.**
Les seules propositions équivalentes à $3x - 2 \le 4$ sont les propositions A et B.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $3x \le 6$ » et la proposition B : « $x \le 2$ ».`,
  ],
  "2nde-equations-p5-s1": [
    r`**Étape 1 — Rappeler les trois règles d'équivalence.**
Ajouter ou retrancher un même réel aux deux membres conserve le sens et les solutions. Multiplier ou diviser par un réel strictement positif conserve le sens. Multiplier ou diviser par un réel strictement négatif inverse le sens.

**Étape 2 — Tester chaque proposition.**
A : diviser par $-5 < 0$ inverse le sens : faux. C : multiplier par $-1 < 0$ inverse le sens : faux. D : diviser par $-3 < 0$ inverse le sens : faux. B : multiplier par $4 > 0$ conserve le sens : c'est la seule opération qui convient.

**Étape 3 — Conclure.**
La proposition B est la bonne réponse.

> **Conclusion.** La bonne réponse est la proposition B : « Multiplier les deux membres par $4$ ».`,
    r`**Étape 1 — Rappeler la règle de translation.**
Ajouter ou retrancher un même réel aux deux membres d'une inéquation conserve le sens de l'inégalité et ne modifie pas l'ensemble des solutions.

**Étape 2 — Appliquer à l'ajout de $7$.**
Pour tous réels $a$ et $b$, $a \le b \iff a + 7 \le b + 7$. Le sens de l'inégalité reste donc $\le$ : il ne change pas. L'affirmation de l'énoncé est fausse.

**Étape 3 — Vérifier sur un exemple.**
L'inégalité $2 \le 5$ est vraie. En ajoutant $7$, on obtient $9 \le 12$, qui est vraie également et garde le même sens.

> **Conclusion.** La réponse est « faux » : ajouter $7$ aux deux membres ne change pas le sens de l'inégalité.`,
    r`**Étape 1 — Appliquer la règle de translation.**
On retranche $3$ aux deux membres de $2x + 3 \le 11$ : $2x + 3 - 3 \le 11 - 3$. Le sens de l'inégalité est conservé car on soustrait le même nombre des deux côtés.

**Étape 2 — Simplifier.**
On obtient $2x \le 8$. La valeur de $c$ est donc $8$.

**Étape 3 — Vérifier.**
Pour $x = 4$ : $2 \times 4 + 3 = 11 \le 11$ est vrai et $2 \times 4 = 8 \le 8$ est vrai. Pour $x = 5$ : $13 \le 11$ est faux et $10 \le 8$ est faux. Les deux inéquations ont bien le même ensemble de solutions.

> **Conclusion.** La valeur de $c$ est $\boxed{8}$.`,
    r`**Étape 1 — Retrancher $4$ aux deux membres.**
On a $4 - 3x \ge 7 \iff -3x \ge 7 - 4$, soit $-3x \ge 3$. La translation conserve le sens de l'inégalité.

**Étape 2 — Diviser par $-3$.**
Comme $-3 < 0$, le sens de l'inégalité change : $x \le \frac{3}{-3} = -1$. L'ensemble des solutions est $]-\infty\,;\,-1]$.

**Étape 3 — Vérifier et écarter les autres propositions.**
Pour $x = -1$ : $4 - 3 \times (-1) = 4 + 3 = 7 \ge 7$, vrai. Pour $x = 0$ : $4 \ge 7$, faux. Les propositions B et D gardent le mauvais sens, la proposition C se trompe sur la borne. Seule la proposition A est exacte.

> **Conclusion.** La bonne réponse est la proposition A : « $x \le -1$ ».`,
    r`**Étape 1 — Valider A et C.**
Ajouter $-3$ revient à retrancher $3$ : c'est une translation, qui conserve l'ensemble des solutions. A convient. Diviser par $5 > 0$ conserve le sens : l'inéquation obtenue est équivalente. C convient.

**Étape 2 — Réfuter B.**
Multiplier par $-2 < 0$ sans changer le sens ne donne pas une inéquation équivalente : la règle impose d'inverser l'inégalité. B est fausse.

**Étape 3 — Réfuter D.**
Multiplier par $2 > 0$ en changeant le sens produit l'inégalité opposée : l'ensemble des solutions est complémentaire, pas identique. D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Ajouter $-3$ aux deux membres » et la proposition C : « Diviser les deux membres par $5$ ».`,
    r`**Étape 1 — Isoler le terme en $x$.**
On retranche $5$ aux deux membres : $-2x \le 9 - 5$, soit $-2x \le 4$. Le sens est conservé car on retranche le même nombre des deux côtés.

**Étape 2 — Diviser par $-2$.**
Comme $-2 < 0$, le sens change : $x \ge \frac{4}{-2} = -2$. L'ensemble des solutions est $[-2\,;\,+\infty[$. Le plus petit réel solution est la borne $-2$.

**Étape 3 — Vérifier.**
Pour $x = -2$ : $5 - 2 \times (-2) = 5 + 4 = 9 \le 9$, vrai. Pour $x = -3$ : $5 + 6 = 11 \le 9$, faux. La borne $-2$ est donc bien le plus petit réel solution.

> **Conclusion.** Le plus petit réel solution est $\boxed{-2}$.`,
    r`**Étape 1 — Multiplier par $6$.**
Le dénominateur commun est $6$. On multiplie les deux membres par $6 > 0$, sans changer le sens :
$$6 \times \frac{2x-1}{3} - 6 \times \frac{x+2}{2} \le 6 \iff 2(2x-1) - 3(x+2) \le 6.$$

**Étape 2 — Développer et résoudre.**
On développe : $4x - 2 - 3x - 6 \le 6$, soit $x - 8 \le 6$. En ajoutant $8$ : $x \le 14$.

**Étape 3 — Vérifier et écarter les autres propositions.**
Pour $x = 14$ : $\frac{27}{3} - \frac{16}{2} = 9 - 8 = 1 \le 1$, vrai. Pour $x = 15$ : $\frac{29}{3} - \frac{17}{2} = \frac{58 - 51}{6} = \frac{7}{6} > 1$, faux. A et B donnent une borne fausse ($2$), C donne le mauvais sens. Seule la proposition D est exacte.

> **Conclusion.** La bonne réponse est la proposition D : « $x \le 14$ ».`,
    r`**Étape 1 — Appliquer une translation.**
À partir de $3x - 5 \le 7$, on ajoute $5$ aux deux membres : $3x - 5 + 5 \le 7 + 5$, soit $3x \le 12$. Le sens de l'inégalité est conservé.

**Étape 2 — Comparer les deux inéquations.**
On obtient exactement la seconde inéquation $3x \le 12$. Les deux inéquations ont le même ensemble de solutions, à savoir $x \le 4$ : elles sont équivalentes.

**Étape 3 — Vérifier sur deux valeurs.**
Pour $x = 4$ : $3 \times 4 - 5 = 7 \le 7$ et $3 \times 4 = 12 \le 12$ : vrai. Pour $x = 5$ : $10 \le 7$ et $15 \le 12$ : faux. Les deux inéquations se comportent de la même façon.

> **Conclusion.** La réponse est « vrai » : les inéquations $3x - 5 \le 7$ et $3x \le 12$ sont équivalentes.`,
    r`**Étape 1 — Multiplier par $4$.**
On multiplie les deux membres de $\frac{x}{4} > 3$ par $4$. Comme $4 > 0$, le sens de l'inégalité est conservé : $x > 12$.

**Étape 2 — Chercher la plus petite solution entière.**
Les solutions réelles sont tous les nombres strictement supérieurs à $12$. Le plus petit entier qui convienne est donc $13$.

**Étape 3 — Vérifier.**
Pour $x = 13$ : $\frac{13}{4} = 3{,}25 > 3$, vrai. Pour $x = 12$ : $\frac{12}{4} = 3$, et $3 > 3$ est faux car l'inégalité est stricte. La plus petite solution entière est bien $13$.

> **Conclusion.** La plus petite solution entière est $\boxed{13}$.`,
    r`**Étape 1 — Résoudre l'inéquation de référence.**
On retranche $5$ aux deux membres : $-2x \ge -4$. On divise par $-2 < 0$, donc le sens change : $x \le 2$. L'ensemble des solutions est $]-\infty\,;\,2]$.

**Étape 2 — Tester chaque proposition.**
A : $x \le 2$ décrit exactement le même ensemble : équivalente. B : $-2x \ge -4$ s'obtient en retranchant $5$ : équivalente. C : $x \ge 2$ donne le sens opposé : non. D : $x \le -2$ donne la mauvaise borne : non.

**Étape 3 — Conclure.**
Les seules propositions équivalentes sont donc A et B.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $x \le 2$ » et la proposition B : « $-2x \ge -4$ ».`,
    r`**Étape 1 — Traduire l'inéquation.**
On retranche $2$ aux deux membres de $-3x + 2 > 11$ : $-3x > 11 - 2$, soit $-3x > 9$.

**Étape 2 — Diviser par $-3$.**
Comme $-3 < 0$, le sens de l'inégalité change : $x < \frac{9}{-3}$, soit $x < -3$.

**Étape 3 — Repérer la bonne suite et vérifier.**
La proposition A garde le mauvais sens ($x > -3$). La proposition B se trompe dès la translation ($-3x > 13$). La proposition D change le sens dès la translation ($-3x < 9$). La proposition C donne bien $-3x > 9$ puis $x < -3$. Vérification : pour $x = -4$, $-3 \times (-4) + 2 = 14 > 11$, vrai ; pour $x = -2$, $-3 \times (-2) + 2 = 8 > 11$, faux.

> **Conclusion.** La bonne réponse est la proposition C : « $-3x > 9$, puis $x < -3$ ».`,
    r`**Étape 1 — Multiplier par $10$.**
Le dénominateur commun de $5$ et $2$ est $10$. On multiplie les deux membres par $10 > 0$, sans changer le sens :
$$10 \times \frac{2x-3}{5} \le 10 \times \frac{x+1}{2} \iff 2(2x-3) \le 5(x+1).$$

**Étape 2 — Développer et résoudre.**
On obtient $4x - 6 \le 5x + 5$. En retranchant $5x$ puis en ajoutant $6$ : $-x \le 11$. En divisant par $-1 < 0$, le sens change : $x \ge -11$.

**Étape 3 — Plus petite solution entière et vérification.**
La borne $-11$ est incluse dans l'ensemble des solutions, donc la plus petite solution entière est $-11$. Vérification pour $x = -11$ : $\frac{2 \times (-11) - 3}{5} = \frac{-25}{5} = -5$ et $\frac{-11 + 1}{2} = -5$, donc $-5 \le -5$ est vrai.

> **Conclusion.** La plus petite solution entière est $\boxed{-11}$.`,
    r`**Étape 1 — Appliquer la règle de division par un négatif.**
On divise les deux membres de $-4x \le 8$ par $-4$. Comme $-4 < 0$, le sens de l'inégalité doit être inversé : on obtient $x \ge \frac{8}{-4}$, soit $x \ge -2$.

**Étape 2 — Comparer à l'affirmation.**
L'énoncé propose $x \le -2$ : le sens n'a pas été changé. L'affirmation est donc fausse.

**Étape 3 — Vérifier par un contre-exemple.**
Le nombre $x = 0$ vérifie l'inéquation de départ : $-4 \times 0 = 0 \le 8$. En revanche, il ne vérifie pas $x \le -2$. L'inéquation $x \le -2$ n'est donc pas équivalente à $-4x \le 8$.

> **Conclusion.** La réponse est « faux » : en divisant par $-4$, on obtient $x \ge -2$ et non $x \le -2$.`,
    r`**Étape 1 — Regrouper les termes en $x$.**
On ajoute $\frac{2}{3}x$ aux deux membres et $8$ aux deux membres :
$$7 - \frac{2}{3}x > \frac{1}{3}x - 8 \iff 7 + 8 > \frac{1}{3}x + \frac{2}{3}x.$$

**Étape 2 — Simplifier.**
On obtient $15 > x$, c'est-à-dire $x < 15$. L'ensemble des solutions est $]-\infty\,;\,15[$.

**Étape 3 — Plus grand entier solution et vérification.**
Le plus grand entier strictement inférieur à $15$ est $14$. Pour $x = 14$ : à gauche $7 - \frac{28}{3} = \frac{21 - 28}{3} = -\frac{7}{3}$, à droite $\frac{14}{3} - 8 = \frac{14 - 24}{3} = -\frac{10}{3}$, et $-\frac{7}{3} > -\frac{10}{3}$. Pour $x = 15$, les deux membres valent $-3$, l'inégalité stricte est fausse.

> **Conclusion.** Le plus grand entier solution est $\boxed{14}$.`,
    r`**Étape 1 — Diviser par $c$.**
On divise les deux membres de $cx \ge 3$ par $c$. Comme $c < 0$, le sens de l'inégalité est inversé : on obtient $x \le \frac{3}{c}$.

**Étape 2 — Écarter les autres propositions.**
La proposition A garde le sens ($\ge$), ce qui est faux pour $c < 0$. Les propositions C et D changent le signe de $\frac{3}{c}$ sans justification : on n'a pas $-\frac{3}{c} = \frac{3}{c}$ en général. Seule la proposition B est exacte.

**Étape 3 — Vérifier sur un exemple.**
Prenons $c = -2$. L'inéquation devient $-2x \ge 3$, qui équivaut à $x \le -\frac{3}{2}$. Or $\frac{3}{c} = \frac{3}{-2} = -\frac{3}{2}$ : on retrouve bien l'inéquation $x \le \frac{3}{c}$.

> **Conclusion.** La bonne réponse est la proposition B : « $x \le \frac{3}{c}$ ».`,
    r`**Étape 1 — Multiplier par $12$.**
Le dénominateur commun de $4$, $3$ et $2$ est $12$. On multiplie les deux membres par $12 > 0$, sans changer le sens :
$$3(3x-2) - 4(2x+1) < 6x - 12.$$

**Étape 2 — Développer et réduire.**
On obtient $9x - 6 - 8x - 4 < 6x - 12$, soit $x - 10 < 6x - 12$. En retranchant $6x$ puis en ajoutant $10$ : $-5x < -2$. On divise par $-5 < 0$, le sens change : $x > \frac{-2}{-5} = \frac{2}{5}$.

**Étape 3 — Plus petit entier solution et vérification.**
Le plus petit entier strictement supérieur à $0{,}4$ est $1$. Vérification pour $x = 1$ : à gauche, $\frac{1}{4} - \frac{3}{3} = \frac{1}{4} - 1 = -\frac{3}{4}$ ; à droite, $\frac{1}{2} - 1 = -\frac{1}{2} = -\frac{2}{4}$. On a bien $-\frac{3}{4} < -\frac{2}{4}$.

> **Conclusion.** Le plus petit entier solution est $\boxed{1}$.`,
    r`**Étape 1 — Multiplier par $c < 0$.**
Pour $c < 0$, multiplier les deux membres de $a \le b$ par $c$ inverse le sens de l'inégalité : on obtient $ac \ge bc$. La proposition B est vraie.

**Étape 2 — Réfuter A, C et D.**
A garde le sens : faux. C divise par $c < 0$ sans changer le sens : faux, car on a en réalité $\frac{a}{c} \ge \frac{b}{c}$. D ajoute $c$ aux deux membres en changeant le sens : faux, car une translation conserve le sens et donne $a + c \le b + c$.

**Étape 3 — Vérifier sur un exemple.**
Prenons $a = 1$, $b = 2$ et $c = -3$. Alors $ac = -3$ et $bc = -6$, et on a bien $-3 \ge -6$, ce qui confirme la proposition B.

> **Conclusion.** La bonne réponse est la proposition B : « $ac \ge bc$ ».`,
    r`**Étape 1 — Résoudre la première inéquation.**
On retranche $3$ aux deux membres : $-4x \ge 11 - 3$, soit $-4x \ge 8$. On divise par $-4 < 0$, le sens change : $x \le \frac{8}{-4} = -2$.

**Étape 2 — Comparer les ensembles de solutions.**
La première inéquation équivaut à $x \le -2$, alors que la seconde s'écrit $x \ge -2$. Ces deux ensembles de solutions sont différents : les inéquations ne sont pas équivalentes.

**Étape 3 — Vérifier par un contre-exemple.**
Le nombre $x = 0$ vérifie $x \ge -2$, mais il ne vérifie pas $3 - 4 \times 0 = 3 \ge 11$. Les deux inéquations n'ont donc pas le même ensemble de solutions.

> **Conclusion.** La réponse est « faux » : $3 - 4x \ge 11$ équivaut à $x \le -2$, et non à $x \ge -2$.`,
    r`**Étape 1 — Mettre le problème en inéquation.**
Le périmètre d'un carré de côté $x$ est $4x$. La condition « strictement supérieur à $30$ cm » s'écrit $4x > 30$.

**Étape 2 — Résoudre l'inéquation.**
On divise les deux membres par $4 > 0$, sans changer le sens : $x > \frac{30}{4} = 7{,}5$. Les solutions réelles sont donc les nombres strictement supérieurs à $7{,}5$.

**Étape 3 — Plus petite valeur entière et vérification.**
Le plus petit entier strictement supérieur à $7{,}5$ est $8$. Pour $x = 8$, le périmètre vaut $4 \times 8 = 32 > 30$, ce qui convient. Pour $x = 7$, il vaut $28$, ce qui est insuffisant. La plus petite valeur possible est donc $8$.

> **Conclusion.** La plus petite valeur possible de $x$ est $\boxed{8}$.`,
    r`**Étape 1 — Valider A et B.**
A : si $c > 0$, multiplier par $c$ conserve le sens, donc $a \le b \iff ac \le bc$ : c'est la règle 2, A est vraie. B : si $c < 0$, multiplier par $c$ inverse le sens, donc $a \le b \iff ac \ge bc$ : c'est la règle 3, B est vraie.

**Étape 2 — Réfuter C.**
Ajouter $c$ aux deux membres est une translation : elle conserve toujours le sens, et on a $a \le b \iff a + c \le b + c$. La proposition C est fausse.

**Étape 3 — Réfuter D.**
Multiplier par $-1$, qui est strictement négatif, inverse le sens : $a \le b \iff -a \ge -b$. La proposition D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Si $c > 0$, alors $a \le b \iff ac \le bc$ » et la proposition B : « Si $c < 0$, alors $a \le b \iff ac \ge bc$ ».`,
  ],
  "2nde-equations-p5-s2": [
    r`**Étape 1 — Simplifier le membre de gauche.**
Pour tout réel $x$, $0x = 0$. L'inéquation $0x \ge -2$ devient donc $0 \ge -2$, une inégalité numérique qui ne dépend plus de $x$.

**Étape 2 — Interpréter l'inégalité obtenue.**
L'inégalité $0 \ge -2$ est vraie. Tout réel $x$ vérifie donc l'inéquation initiale : l'ensemble des solutions est $\mathbb{R}$.

**Étape 3 — Écarter les autres propositions.**
La proposition A ($\varnothing$) est fausse, et les propositions C et D limitent les solutions à tort. Seule la proposition B correspond au résultat.

> **Conclusion.** La bonne réponse est la proposition B : « $\mathbb{R}$ ».`,
    r`**Étape 1 — Simplifier l'inéquation.**
On a $0x = 0$ pour tout réel $x$. L'inéquation $0x \ge 3$ se réduit donc à $0 \ge 3$.

**Étape 2 — Interpréter.**
L'inégalité $0 \ge 3$ est fausse. Aucun réel $x$ ne vérifie l'inéquation : l'ensemble des solutions est $\varnothing$. Il n'est donc pas égal à $\mathbb{R}$.

**Étape 3 — Conclure.**
L'ensemble des solutions de $0x \ge 3$ n'est pas $\mathbb{R}$ : la réponse à la question est négative.

> **Conclusion.** La réponse est « non » : l'inéquation $0x \ge 3$ n'a aucune solution, son ensemble de solutions est $\varnothing$.`,
    r`**Étape 1 — Simplifier le membre de gauche.**
Pour tout réel $x$, $0x = 0$. L'inéquation $0x < 5$ devient donc $0 < 5$.

**Étape 2 — Interpréter l'inégalité obtenue.**
L'inégalité $0 < 5$ est vraie, indépendamment de $x$. Tout réel $x$ est donc solution : l'ensemble des solutions est $\mathbb{R}$.

**Étape 3 — Écarter les autres propositions.**
$\varnothing$ correspond à une inéquation fausse pour tout $x$ ; $\{5\}$ et $]-\infty\,;\,5[$ limitent les solutions à tort. Seule la proposition A convient.

> **Conclusion.** La bonne réponse est la proposition A : « $\mathbb{R}$ ».`,
    r`**Étape 1 — Regrouper les termes en $x$.**
On retranche $3x$ aux deux membres de $3x + 1 \le 3x + 5$ : $1 \le 5$. Les termes en $x$ ont disparu.

**Étape 2 — Interpréter.**
L'inégalité $1 \le 5$ est vraie pour tout réel $x$ : l'ensemble des solutions est $\mathbb{R}$. Les quatre nombres proposés, $-2$, $0$, $7$ et $100$, sont donc tous solutions.

**Étape 3 — Compter.**
Il y a $4$ nombres de la liste qui sont solutions de l'inéquation.

> **Conclusion.** Le nombre de nombres solutions parmi ceux proposés est $\boxed{4}$.`,
    r`**Étape 1 — Simplifier l'inéquation.**
On a $0x = 0$ pour tout réel $x$. L'inéquation $0x \le -1$ devient donc $0 \le -1$.

**Étape 2 — Interpréter.**
L'inégalité $0 \le -1$ est fausse. Aucun réel $x$ ne la vérifie : l'ensemble des solutions est $\varnothing$.

**Étape 3 — Conclure.**
L'inéquation n'admet bien aucune solution : l'affirmation proposée est vraie.

> **Conclusion.** La réponse est « vrai » : l'inéquation $0x \le -1$ n'a aucune solution.`,
    r`**Étape 1 — Regrouper les termes en $x$.**
On retranche $2x$ aux deux membres de $2x + 3 < 2x + 1$ : $3 < 1$. Les termes en $x$ se sont annulés.

**Étape 2 — Interpréter.**
L'inégalité $3 < 1$ est fausse. Aucun réel $x$ ne vérifie donc l'inéquation : l'ensemble des solutions est $\varnothing$.

**Étape 3 — Écarter les autres propositions.**
$\mathbb{R}$ correspondrait à une inégalité toujours vraie ; les intervalles $]-\infty\,;\,3[$ et $]3\,;\,+\infty[$ supposent à tort qu'il reste un terme en $x$. Seule la proposition A est exacte.

> **Conclusion.** La bonne réponse est la proposition A : « $\varnothing$ ».`,
    r`**Étape 1 — Analyser l'inéquation.**
Dans $ax \ge -2$, le terme en $x$ est $ax$. Pour que l'inéquation se réduise à $0 \ge -2$, il faut que $ax$ soit égal à $0$ pour tout réel $x$.

**Étape 2 — Déterminer $a$.**
Le produit $ax$ vaut $0$ pour tout $x$ si et seulement si le coefficient $a$ est nul. On a donc $a = 0$.

**Étape 3 — Vérifier.**
Avec $a = 0$, l'inéquation s'écrit $0 \times x \ge -2$, soit $0 \ge -2$, qui est vraie pour tout $x$. La valeur $a = 0$ convient bien.

> **Conclusion.** La valeur du coefficient est $\boxed{0}$.`,
    r`**Étape 1 — Regrouper les termes en $x$.**
On retranche $5x$ aux deux membres de $5x - 2 > 5x + 7$ : on obtient $-2 > 7$.

**Étape 2 — Interpréter.**
L'inégalité $-2 > 7$ est fausse. Aucun réel $x$ ne vérifie l'inéquation : l'ensemble des solutions est $\varnothing$.

**Étape 3 — Conclure.**
L'inéquation ne possède aucune solution réelle : la réponse à la question est négative.

> **Conclusion.** La réponse est « non » : l'inéquation $5x - 2 > 5x + 7$ n'a aucune solution réelle.`,
    r`**Étape 1 — Simplifier l'inéquation.**
On retranche $4x$ aux deux membres de $4x - 3 \le 4x + 2$ : $-3 \le 2$.

**Étape 2 — Interpréter.**
L'inégalité $-3 \le 2$ est vraie pour tout réel $x$ : l'ensemble des solutions est $\mathbb{R}$. Tous les entiers compris entre $-10$ et $10$ conviennent donc.

**Étape 3 — Compter les entiers.**
De $-10$ à $10$ inclus, il y a $10 - (-10) + 1 = 21$ entiers.

> **Conclusion.** Le nombre d'entiers solutions est $\boxed{21}$.`,
    r`**Étape 1 — Tester A et B.**
A : $0x \ge -2 \iff 0 \ge -2$, vrai pour tout $x$, donc l'ensemble des solutions est $\mathbb{R}$. B : $0x \ge 3 \iff 0 \ge 3$, faux pour tout $x$, donc l'ensemble des solutions est $\varnothing$.

**Étape 2 — Tester C et D.**
C : $2x + 1 \le 2x + 4 \iff 1 \le 4$, vrai pour tout $x$, donc l'ensemble des solutions est $\mathbb{R}$. D : $5x + 2 < 5x + 2 \iff 2 < 2$, faux pour tout $x$, donc l'ensemble des solutions est $\varnothing$.

**Étape 3 — Conclure.**
Les inéquations dont l'ensemble des solutions est $\mathbb{R}$ sont donc les propositions A et C.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $0x \ge -2$ » et la proposition C : « $2x + 1 \le 2x + 4$ ».`,
    r`**Étape 1 — Développer le membre de gauche.**
On a $3(x + 2) = 3x + 6$. L'inéquation devient $3x + 6 \le 3x + 7$.

**Étape 2 — Simplifier.**
On retranche $3x$ aux deux membres : $6 \le 7$. Les termes en $x$ ont disparu et l'inégalité obtenue est vraie.

**Étape 3 — Conclure et écarter les autres propositions.**
Tout réel $x$ vérifie l'inéquation : l'ensemble des solutions est $\mathbb{R}$. La proposition A ($\varnothing$) est fausse, et les propositions B et D supposent à tort qu'il reste un terme en $x$. Seule la proposition C est exacte.

> **Conclusion.** La bonne réponse est la proposition C : « $\mathbb{R}$ ».`,
    r`**Étape 1 — Développer le membre de gauche.**
$2(kx + 1) = 2kx + 2$. L'inéquation devient $2kx + 2 \ge 4x + 5$.

**Étape 2 — Regrouper les termes en $x$.**
On retranche $4x + 2$ aux deux membres : $(2k - 4)x \ge 3$. Pour que l'inéquation se réduise à $2 \ge 5$, le terme en $x$ doit s'annuler : $2k - 4 = 0$, donc $k = 2$.

**Étape 3 — Vérifier.**
Avec $k = 2$, on a $2(2x + 1) = 4x + 2$, et l'inéquation devient $4x + 2 \ge 4x + 5$, soit $2 \ge 5$, qui est bien fausse pour tout $x$.

> **Conclusion.** La valeur de $k$ est $\boxed{2}$.`,
    r`**Étape 1 — Simplifier l'inéquation.**
On retranche $x$ aux deux membres de $x + 3 \le x + 1$ : $3 \le 1$. Les termes en $x$ se sont annulés.

**Étape 2 — Interpréter.**
L'inégalité $3 \le 1$ est fausse. Aucun réel $x$ ne vérifie l'inéquation : l'ensemble des solutions est $\varnothing$, c'est-à-dire l'ensemble vide.

**Étape 3 — Conclure.**
L'affirmation proposée est vraie : l'ensemble des solutions est bien l'ensemble vide.

> **Conclusion.** La réponse est « vrai » : l'inéquation $x + 3 \le x + 1$ a pour ensemble de solutions $\varnothing$.`,
    r`**Étape 1 — Simplifier l'inéquation.**
On retranche $7x - 4$ aux deux membres de $7x - 4 < 7x - 4$. Les deux membres deviennent nuls et l'inégalité s'écrit $0 < 0$.

**Étape 2 — Interpréter.**
L'inégalité $0 < 0$ est fausse : il n'existe aucun réel $x$ qui la vérifie. L'ensemble des solutions est $\varnothing$.

**Étape 3 — Compter les solutions.**
L'ensemble des solutions ne contient aucun nombre réel : le nombre de solutions réelles est $0$.

> **Conclusion.** Le nombre de nombres réels solutions est $\boxed{0}$.`,
    r`**Étape 1 — Simplifier l'inéquation.**
Pour tout réel $x$, $0x = 0$. L'inéquation $0x \ge 3$ devient donc $0 \ge 3$.

**Étape 2 — Interpréter.**
L'inégalité $0 \ge 3$ est fausse. Aucun réel $x$ ne vérifie l'inéquation : l'ensemble des solutions est $\varnothing$. L'élève a donc tort.

**Étape 3 — Écarter les autres propositions.**
A affirme à tort que $0 \ge 3$ est vrai ; B confond le fait que $0x = 0$ avec la véracité de $0 \ge 3$ ; D propose $\{3\}$, qui ne rend pas l'inégalité vraie ($0 \ge 3$ reste faux). Seule la proposition C est correcte.

> **Conclusion.** La bonne réponse est la proposition C : « Il a tort : $0 \ge 3$ est faux, donc l'ensemble des solutions est vide ».`,
    r`**Étape 1 — Regrouper les termes en $x$.**
On a $(m - 3)x + 2 \le 5 \iff (m - 3)x \le 3$ en retranchant $2$ aux deux membres.

**Étape 2 — Supprimer le terme en $x$.**
Pour qu'il n'y ait plus de terme en $x$, le coefficient $m - 3$ doit être nul : $m - 3 = 0$, donc $m = 3$. L'inéquation devient alors $2 \le 5$.

**Étape 3 — Vérifier.**
Avec $m = 3$, l'inéquation de départ s'écrit $0 \times x + 2 \le 5$, soit $2 \le 5$, qui est vraie pour tout réel $x$. La valeur $m = 3$ convient bien.

> **Conclusion.** La valeur de $m$ est $\boxed{3}$.`,
    r`**Étape 1 — Simplifier l'inéquation.**
On retranche $1$ aux deux membres de $ax + 1 \ge 2$ : $ax \ge 1$.

**Étape 2 — Étudier selon le signe de $a$.**
Si $a = 0$, l'inéquation devient $0 \ge 1$, fausse : l'ensemble des solutions est $\varnothing$. Si $a > 0$, on divise par $a$ sans changer le sens : $x \ge \frac{1}{a}$, qui n'est pas $\mathbb{R}$. Si $a < 0$, on divise par $a$ en changeant le sens : $x \le \frac{1}{a}$, qui n'est pas $\mathbb{R}$ non plus.

**Étape 3 — Conclure.**
Aucune valeur de $a$ ne rend l'inéquation vraie pour tout réel $x$ : la proposition D est exacte.

> **Conclusion.** La bonne réponse est la proposition D : « Aucune valeur de $a$ ».`,
    r`**Étape 1 — Simplifier l'inéquation.**
Pour tout réel $x$, $0x = 0$. L'inéquation $0x < 0$ devient donc $0 < 0$.

**Étape 2 — Interpréter.**
L'inégalité $0 < 0$ est fausse. Aucun réel $x$ ne la vérifie : l'ensemble des solutions est $\varnothing$.

**Étape 3 — Conclure.**
L'inéquation n'est pas vérifiée par tout réel $x$, elle n'est vérifiée par aucun réel. L'affirmation proposée est donc fausse.

> **Conclusion.** La réponse est « faux » : l'inéquation $0x < 0$ n'est vérifiée par aucun réel.`,
    r`**Étape 1 — Développer.**
On a $2(x - 1) = 2x - 2$. L'inéquation devient $2x - 2 \ge 2x - 5$.

**Étape 2 — Simplifier.**
On retranche $2x$ aux deux membres : $-2 \ge -5$. Cette inégalité est vraie, donc tout réel $x$ est solution.

**Étape 3 — Compter les entiers.**
Tous les entiers compris entre $-5$ et $5$ conviennent. De $-5$ à $5$ inclus, il y a $5 - (-5) + 1 = 11$ entiers.

> **Conclusion.** Le nombre d'entiers solutions est $\boxed{11}$.`,
    r`**Étape 1 — Tester A et B.**
A : $0x \ge 7 \iff 0 \ge 7$, faux pour tout $x$, donc l'ensemble des solutions est $\varnothing$ : A convient. B : $0x \le -4 \iff 0 \le -4$, faux pour tout $x$, donc l'ensemble des solutions est $\varnothing$ : B convient aussi.

**Étape 2 — Tester C.**
C : $3x + 2 < 3x + 5 \iff 2 < 5$, vrai pour tout $x$, donc l'ensemble des solutions est $\mathbb{R}$, et non $\varnothing$. C est écartée.

**Étape 3 — Tester D.**
D : $4x - 1 > 4x + 2 \iff -1 > 2$, faux pour tout $x$, donc l'ensemble des solutions est $\varnothing$ : D convient.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $0x \ge 7$ », la proposition B : « $0x \le -4$ » et la proposition D : « $4x - 1 > 4x + 2$ ».`,
  ],
  "2nde-equations-p5-s3": [
    r`**Étape 1 — Identifier le type d'inégalité.**
L'inéquation $x \le 4$ est une inégalité large : la borne $4$ est incluse dans l'ensemble des solutions. Le crochet du côté de $4$ est donc fermé.

**Étape 2 — Écrire l'intervalle.**
Les solutions sont tous les réels inférieurs ou égaux à $4$. Comme $-\infty$ n'est pas un nombre réel, le crochet de ce côté est toujours ouvert : $S = ]-\infty\,;\,4]$.

**Étape 3 — Écarter les autres propositions.**
La proposition B exclut $4$ à tort. Les propositions C et D décrivent les réels supérieurs ou égaux à $4$, et non l'ensemble cherché. Seule la proposition A est exacte.

> **Conclusion.** La bonne réponse est la proposition A : « $]-\infty\,;\,4]$ ».`,
    r`**Étape 1 — Rappeler la règle pour l'infini.**
$-\infty$ et $+\infty$ ne sont pas des nombres réels : dans l'écriture d'un intervalle, le crochet situé de leur côté est toujours ouvert.

**Étape 2 — Appliquer à l'intervalle proposé.**
Dans $[2\,;\,+\infty[$, le crochet du côté de $2$ est fermé (ce qui signifie que $2$ appartient à l'intervalle), tandis que le crochet du côté de $+\infty$ est ouvert. L'affirmation qui prétend qu'il est fermé est donc fausse.

**Étape 3 — Conclure.**
La réponse à la question est négative.

> **Conclusion.** La réponse est « faux » : le crochet du côté de $+\infty$ est toujours ouvert.`,
    r`**Étape 1 — Écrire l'ensemble des solutions.**
L'inéquation $x > 7$ est stricte : la borne $7$ est exclue, donc le crochet est ouvert en $7$. L'ensemble des solutions est $S = ]7\,;\,+\infty[$.

**Étape 2 — Lire la borne.**
Le nombre $7$ est la borne inférieure de cet intervalle : c'est la plus petite valeur vers laquelle tendent les éléments de $S$, même s'il n'appartient pas à $S$.

**Étape 3 — Vérifier.**
Tous les nombres de $S$ sont supérieurs à $7$, et des nombres comme $7{,}1$ ou $7{,}01$ appartiennent à $S$ et s'approchent de $7$. La borne inférieure est bien $7$.

> **Conclusion.** La borne inférieure est $\boxed{7}$.`,
    r`**Étape 1 — Identifier le type d'inégalité.**
L'inéquation $x > -3$ est stricte : la borne $-3$ est exclue. Le crochet du côté de $-3$ est donc ouvert.

**Étape 2 — Écrire l'intervalle.**
Les solutions sont les réels strictement supérieurs à $-3$, soit $]-3\,;\,+\infty[$. Du côté de $+\infty$, le crochet est ouvert.

**Étape 3 — Écarter les autres propositions.**
La proposition A inclut $-3$ à tort, et les propositions C et D décrivent les réels inférieurs à $-3$. Seule la proposition B convient.

> **Conclusion.** La bonne réponse est la proposition B : « $]-3\,;\,+\infty[$ ».`,
    r`**Étape 1 — Tester les propositions A et B.**
A : $[2\,;\,5[$ a son crochet fermé en $2$, donc $2$ appartient à cet intervalle. B : $]2\,;\,5]$ a son crochet ouvert en $2$, donc $2$ n'appartient pas à cet intervalle.

**Étape 2 — Tester les propositions C et D.**
C : $]-1\,;\,3]$ est l'ensemble des réels $x$ tels que $-1 < x \le 3$. Or $-1 < 2 \le 3$, donc $2$ appartient à cet intervalle. D : dans $[3\,;\,+\infty[$, tous les réels sont supérieurs ou égaux à $3$ ; comme $2 < 3$, le nombre $2$ n'y appartient pas.

**Étape 3 — Conclure.**
Les intervalles qui contiennent $2$ sont donc les propositions A et C.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $[2\,;\,5[$ » et la proposition C : « $]-1\,;\,3]$ ».`,
    r`**Étape 1 — Traduire l'intervalle.**
$]-2\,;\,3]$ est l'ensemble des réels $x$ tels que $-2 < x \le 3$. La borne $-2$ est exclue (crochet ouvert), la borne $3$ est incluse (crochet fermé).

**Étape 2 — Lister les entiers.**
Les entiers strictement supérieurs à $-2$ et inférieurs ou égaux à $3$ sont $-1$, $0$, $1$, $2$ et $3$.

**Étape 3 — Compter.**
Il y a $5$ entiers. On vérifie que $-2$ est bien exclu et que $3$ est bien inclus.

> **Conclusion.** Le nombre d'entiers relatifs de l'intervalle est $\boxed{5}$.`,
    r`**Étape 1 — Identifier le sens de l'inégalité.**
$x \ge -5$ signifie que $x$ est supérieur ou égal à $-5$ : les solutions sont les réels situés du côté droit de $-5$ sur la droite des réels.

**Étape 2 — Choisir les crochets.**
L'inégalité est large : la borne $-5$ est incluse, donc le crochet est fermé en $-5$. Du côté de $+\infty$, le crochet est toujours ouvert : $S = [-5\,;\,+\infty[$.

**Étape 3 — Écarter les autres propositions.**
Les propositions A et D décrivent les réels inférieurs ou égaux à $-5$. La proposition C exclut $-5$ à tort. Seule la proposition B est exacte.

> **Conclusion.** La bonne réponse est la proposition B : « $[-5\,;\,+\infty[$ ».`,
    r`**Étape 1 — Lire les bornes de l'intervalle.**
$]-\infty\,;\,3]$ est l'ensemble des réels $x$ tels que $x \le 3$. Le crochet situé du côté de $3$ est fermé.

**Étape 2 — Interpréter le crochet fermé.**
Un crochet fermé signifie que la borne appartient à l'intervalle. On a donc $3 \in ]-\infty\,;\,3]$.

**Étape 3 — Vérifier.**
Le nombre $3$ vérifie bien l'inégalité $x \le 3$, ce qui confirme qu'il appartient à l'intervalle. L'affirmation proposée est vraie.

> **Conclusion.** La réponse est « vrai » : l'intervalle $]-\infty\,;\,3]$ contient le nombre $3$.`,
    r`**Étape 1 — Écrire l'ensemble sous forme d'intervalle.**
La condition $2 \le x < 6$ correspond à l'intervalle $[2\,;\,6[$ : la borne $2$ est incluse et la borne $6$ est exclue.

**Étape 2 — Lister les entiers.**
Les entiers qui appartiennent à $[2\,;\,6[$ sont $2$, $3$, $4$ et $5$. Le nombre $6$ est exclu car l'inégalité $x < 6$ est stricte.

**Étape 3 — Compter.**
Il y a donc $4$ valeurs possibles pour l'entier $x$.

> **Conclusion.** Le nombre de valeurs possibles est $\boxed{4}$.`,
    r`**Étape 1 — Traduire l'intervalle.**
$]-3\,;\,2[$ est l'ensemble des réels $x$ tels que $-3 < x < 2$ : les deux bornes sont exclues, les crochets sont ouverts des deux côtés.

**Étape 2 — Tester chaque nombre.**
$-3$ : il est égal à la borne exclue, donc il n'appartient pas à l'intervalle. $-1$ : $-3 < -1 < 2$, il appartient à l'intervalle. $0$ : $-3 < 0 < 2$, il appartient à l'intervalle. $2$ : il est égal à la borne exclue, donc il n'appartient pas à l'intervalle.

**Étape 3 — Conclure.**
Les nombres de la liste qui appartiennent à l'intervalle sont $-1$ et $0$, soit les propositions B et C.

> **Conclusion.** Les bonnes réponses sont la proposition B : « $-1$ » et la proposition C : « $0$ ».`,
    r`**Étape 1 — Lire chaque inégalité.**
La condition $1 < x$ est stricte : la borne $1$ est exclue, le crochet est ouvert en $1$. La condition $x \le 4$ est large : la borne $4$ est incluse, le crochet est fermé en $4$.

**Étape 2 — Écrire l'ensemble.**
Les réels vérifiant les deux conditions forment l'intervalle $]1\,;\,4]$.

**Étape 3 — Écarter les autres propositions.**
La proposition A exclut $4$ et inclut $1$, la proposition B exclut les deux bornes, la proposition D les inclut toutes les deux. Seule la proposition C est exacte.

> **Conclusion.** La bonne réponse est la proposition C : « $]1\,;\,4]$ ».`,
    r`**Étape 1 — Écrire l'ensemble des solutions.**
Les conditions $x > -2$ et $x \le 4$ se traduisent par l'intervalle $]-2\,;\,4]$ : la borne $-2$ est exclue et la borne $4$ est incluse.

**Étape 2 — Lister les entiers solutions.**
Les entiers appartenant à $]-2\,;\,4]$ sont $-1$, $0$, $1$, $2$, $3$ et $4$. Le nombre $-2$ est exclu.

**Étape 3 — Calculer la somme.**
On additionne : $(-1) + 0 + 1 + 2 + 3 + 4 = 9$. Les nombres $-1$ et $1$ s'annulent, et $0 + 2 + 3 + 4 = 9$.

> **Conclusion.** La somme des entiers solutions est $\boxed{9}$.`,
    r`**Étape 1 — Traduire l'inéquation.**
$x \ge 3$ signifie que $x$ est supérieur ou égal à $3$. L'inégalité est large : la borne $3$ est incluse, le crochet est fermé en $3$.

**Étape 2 — Écrire l'intervalle.**
Les solutions sont les réels supérieurs ou égaux à $3$, soit $[3\,;\,+\infty[$. Du côté de $+\infty$, le crochet est ouvert.

**Étape 3 — Conclure.**
On obtient exactement l'intervalle proposé $[3\,;\,+\infty[$ : la réponse à la question est affirmative.

> **Conclusion.** La réponse est « oui » : l'ensemble des solutions de $x \ge 3$ est $[3\,;\,+\infty[$.`,
    r`**Étape 1 — Traduire l'intervalle.**
$]-1\,;\,1[$ est l'ensemble des réels $x$ tels que $-1 < x < 1$ : les deux bornes sont exclues.

**Étape 2 — Chercher les entiers.**
Le seul entier strictement compris entre $-1$ et $1$ est $0$. Les nombres $-1$ et $1$ sont des bornes exclues et ne conviennent pas.

**Étape 3 — Compter.**
Il y a donc un seul entier dans l'intervalle $]-1\,;\,1[$.

> **Conclusion.** Le nombre d'entiers appartenant à l'intervalle est $\boxed{1}$.`,
    r`**Étape 1 — Traduire chaque condition.**
$x \ge -2$ est une inégalité large : la borne $-2$ est incluse, le crochet est fermé à gauche. $x < 5$ est une inégalité stricte : la borne $5$ est exclue, le crochet est ouvert à droite.

**Étape 2 — Assembler les deux conditions.**
Les réels qui vérifient à la fois $x \ge -2$ et $x < 5$ forment l'intervalle $[-2\,;\,5[$.

**Étape 3 — Écarter les autres propositions.**
La proposition A exclut $-2$ et inclut $5$, la proposition B exclut les deux bornes, la proposition C inclut les deux bornes. Seule la proposition D est exacte.

> **Conclusion.** La bonne réponse est la proposition D : « $[-2\,;\,5[$ ».`,
    r`**Étape 1 — Écrire l'ensemble des solutions.**
Les conditions $x \ge -3$ (borne incluse) et $x < 2$ (borne exclue) se traduisent par l'intervalle $[-3\,;\,2[$.

**Étape 2 — Lister les entiers.**
Les entiers appartenant à $[-3\,;\,2[$ sont $-3$, $-2$, $-1$, $0$ et $1$. La borne $2$ est exclue.

**Étape 3 — Compter.**
Il y a donc $5$ entiers relatifs qui vérifient les deux conditions.

> **Conclusion.** Le nombre d'entiers relatifs solutions est $\boxed{5}$.`,
    r`**Étape 1 — Résoudre l'inéquation.**
On ajoute $1$ aux deux membres : $3x < 6$. On divise par $3 > 0$, sans changer le sens : $x < 2$.

**Étape 2 — Écrire l'ensemble des solutions.**
L'inégalité $x < 2$ est stricte : la borne $2$ est exclue, le crochet est ouvert en $2$. L'ensemble des solutions est donc $]-\infty\,;\,2[$.

**Étape 3 — Écarter les autres propositions.**
La proposition A inclut $2$ à tort ; les propositions C et D décrivent les réels supérieurs ou égaux à $2$. Seule la proposition B est exacte.

> **Conclusion.** La bonne réponse est la proposition B : « $]-\infty\,;\,2[$ ».`,
    r`**Étape 1 — Rappeler la règle pour $+\infty$.**
$+\infty$ n'est pas un nombre réel : dans tout intervalle, le crochet situé du côté de $+\infty$ est toujours ouvert.

**Étape 2 — Appliquer à l'intervalle proposé.**
Dans $[0\,;\,+\infty[$, le crochet du côté de $0$ est fermé (ce qui signifie que $0$ appartient à l'intervalle), et le crochet du côté de $+\infty$ est ouvert. L'affirmation proposée est donc vraie.

**Étape 3 — Conclure.**
La réponse à la question est affirmative.

> **Conclusion.** La réponse est « vrai » : le crochet du côté de $+\infty$ est ouvert dans $[0\,;\,+\infty[$.`,
    r`**Étape 1 — Traduire l'intervalle.**
$S = ]-\infty\,;\,3[$ est l'ensemble des réels $x$ tels que $x < 3$. Un réel n'appartient pas à $S$ si et seulement si $x \ge 3$.

**Étape 2 — Chercher le plus petit entier hors de $S$.**
Les entiers qui n'appartiennent pas à $S$ sont $3$, $4$, $5$, etc. Le plus petit d'entre eux est $3$.

**Étape 3 — Vérifier.**
Le nombre $3$ n'appartient pas à $S$ car le crochet en $3$ est ouvert. Le nombre $2$ appartient à $S$ car $2 < 3$. Le plus petit entier relatif hors de $S$ est donc bien $3$.

> **Conclusion.** Le plus petit entier relatif n'appartenant pas à $S$ est $\boxed{3}$.`,
    r`**Étape 1 — Valider A.**
$x < 4$ est une inégalité stricte : la borne $4$ est exclue, le crochet est ouvert en $4$. Du côté de $-\infty$, le crochet est ouvert aussi. L'ensemble des solutions est donc $]-\infty\,;\,4[$ : la proposition A est vraie.

**Étape 2 — Réfuter B et valider C.**
B : $]-2\,;\,+\infty[$ est l'ensemble des réels $x > -2$ ; la borne $-2$ est exclue, donc $-2$ n'appartient pas à cet intervalle : B est fausse. C : $1$ vérifie $0 < 1 \le 1$, et le crochet est fermé en $1$, donc $1$ appartient à $]0\,;\,1]$ : C est vraie.

**Étape 3 — Réfuter D.**
$+\infty$ n'est pas un nombre réel : le crochet situé du côté de $+\infty$ est toujours ouvert, jamais fermé. La proposition D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « L'ensemble des solutions de $x < 4$ est $]-\infty\,;\,4[$ » et la proposition C : « Le nombre $1$ appartient à l'intervalle $]0\,;\,1]$ ».`,
  ],
  "2nde-equations-p5-s4": [
    r`**Étape 1 — Analyser le signe de $x - 2$.**
L'expression $x - 2$ contient l'inconnue : son signe n'est pas fixe. Elle est négative pour $x < 2$, nulle pour $x = 2$ et positive pour $x > 2$.

**Étape 2 — Relier le signe au sens de l'inégalité.**
Multiplier les deux membres d'une inéquation par une quantité strictement positive conserve le sens, par une quantité strictement négative l'inverse, et multiplier par zéro est interdit. Comme le signe de $x - 2$ dépend de $x$, on ne peut pas multiplier par $x - 2$ sans discuter ce signe : la proposition A est correcte.

**Étape 3 — Écarter les autres propositions.**
B est faux car $x - 2 > 0$ dès que $x > 2$. C est faux : on peut multiplier par un réel non nul de signe connu. D ne donne pas la bonne raison : une expression comme $x^2 + 1$ contient $x$ et reste pourtant toujours strictement positive.

> **Conclusion.** La bonne réponse est la proposition A : « Parce que $x - 2$ peut être nul ou changer de signe selon $x$ ».`,
    r`**Étape 1 — Étudier le signe de $x^2 + 1$.**
Pour tout réel $x$, on a $x^2 \ge 0$, donc $x^2 + 1 \ge 1 > 0$. L'expression $x^2 + 1$ est strictement positive pour tout réel $x$.

**Étape 2 — Appliquer la règle de multiplication.**
Multiplier les deux membres d'une inéquation par un réel strictement positif conserve le sens et l'ensemble des solutions. Ici l'expression est strictement positive quel que soit $x$ : la multiplication par $x^2 + 1$ est donc une équivalence.

**Étape 3 — Conclure.**
L'affirmation proposée est vraie.

> **Conclusion.** La réponse est « vrai » : $x^2 + 1 > 0$ pour tout réel $x$, donc multiplier par $x^2 + 1$ conserve le sens.`,
    r`**Étape 1 — Rappeler le rôle du signe de $x$.**
Pour multiplier les deux membres de $\frac{1}{x} \le 2$ par $x$, il faut connaître le signe de $x$. L'inéquation est définie sur $\mathbb{R} \setminus \{0\}$.

**Étape 2 — Discuter selon le signe de $x$.**
Si $x > 0$, multiplier par $x$ conserve le sens : on obtient $1 \le 2x$. Si $x < 0$, le sens est inversé : on obtient $1 \ge 2x$. L'équivalence avec $1 \le 2x$ n'est donc valable que dans le cas $x > 0$.

**Étape 3 — Conclure.**
La proposition B est la bonne réponse : l'opération n'est légitime que si $x > 0$.

> **Conclusion.** La bonne réponse est la proposition B : « Oui, si $x > 0$ seulement ».`,
    r`**Étape 1 — Identifier la difficulté.**
L'inéquation $\frac{x-1}{x} > 2$ contient $x$ au dénominateur : elle est définie pour $x \ne 0$. Pour multiplier les deux membres par $x$, il faut connaître le signe de $x$.

**Étape 2 — Appliquer la règle selon le signe.**
Si $x > 0$, multiplier par $x$ conserve le sens : $x - 1 > 2x$. Si $x < 0$, le sens est inversé : $x - 1 < 2x$. Les deux cas donnent des inéquations différentes : on ne peut donc pas multiplier par $x$ sans discuter son signe.

**Étape 3 — Conclure.**
La réponse à la question est négative. La méthode correcte consiste à ramener tout dans un membre puis à étudier le signe du quotient dans un tableau de signes.

> **Conclusion.** La réponse est « non » : il faut discuter le signe de $x$ avant de multiplier par $x$.`,
    r`**Étape 1 — Tester les propositions A et C.**
Pour tout réel $x$, $x^2 \ge 0$, donc $x^2 + 1 \ge 1 > 0$ et $x^2 + 3 \ge 3 > 0$. Les expressions $x^2 + 1$ et $x^2 + 3$ sont strictement positives pour tout réel $x$.

**Étape 2 — Tester les propositions B et D.**
L'expression $x^2$ s'annule pour $x = 0$ ; l'expression $(x - 1)^2$ s'annule pour $x = 1$. Ces deux expressions ne sont pas strictement positives pour tout réel $x$ : elles s'annulent, ce qui interdit de multiplier par elles sans précaution.

**Étape 3 — Conclure.**
Les seules expressions strictement positives pour tout réel $x$ sont celles des propositions A et C.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $x^2 + 1$ » et la proposition C : « $x^2 + 3$ ».`,
    r`**Étape 1 — Étudier le signe de $x - 4$.**
L'expression $x - 4$ est négative pour $x < 4$, nulle pour $x = 4$ et positive pour $x > 4$. Son signe dépend donc bien de $x$, et il faudrait discuter ce signe avant de multiplier une inéquation par $x - 4$.

**Étape 2 — Résoudre l'équation $x - 4 = 0$.**
On ajoute $4$ aux deux membres : $x = 4$. Pour $x = 4$, l'expression est nulle, et multiplier les deux membres d'une inéquation par $0$ n'a pas de sens.

**Étape 3 — Conclure.**
La valeur de $x$ pour laquelle l'expression $x - 4$ est nulle est $4$.

> **Conclusion.** La valeur cherchée est $\boxed{4}$.`,
    r`**Étape 1 — Identifier le type d'inéquation.**
$\frac{x+1}{x-2} \ge 0$ est une inéquation quotient. Le dénominateur $x - 2$ contient $x$ et son signe dépend de $x$ : on ne peut pas multiplier par $x - 2$ sans discussion.

**Étape 2 — Choisir la méthode correcte.**
La méthode sûre consiste à étudier le signe du numérateur $x + 1$ et du dénominateur $x - 2$ dans un tableau de signes, en excluant la valeur interdite $x = 2$. C'est exactement ce que propose la proposition C.

**Étape 3 — Écarter les autres propositions.**
A est incorrect car $x - 2$ peut être négatif ou nul. B change le sens systématiquement, ce qui est faux lorsque $x > 2$. D ne règle rien : ce qui importe est le signe de $x - 2$, pas celui de $x$. Seule la proposition C est correcte.

> **Conclusion.** La bonne réponse est la proposition C : « Étudier le signe du quotient dans un tableau de signes ».`,
    r`**Étape 1 — Discuter selon le signe de $x$.**
L'inéquation $\frac{3}{x} > 1$ est définie pour $x \ne 0$. Si $x > 0$, multiplier par $x$ conserve le sens : $3 > x$. Si $x < 0$, multiplier par $x$ inverse le sens : $3 < x$, ce qui est impossible puisque $x < 0 < 3$.

**Étape 2 — Comparer à l'énoncé.**
L'énoncé affirme l'équivalence avec $3 > x$ pour tout réel $x \ne 0$. Or pour $x < 0$, l'inéquation de départ équivaut à $3 < x$ et non à $3 > x$. L'équivalence n'est donc vraie que pour $x > 0$ : l'affirmation est fausse.

**Étape 3 — Donner un contre-exemple.**
Pour $x = -1$ : $\frac{3}{-1} = -3 > 1$ est faux, alors que $3 > -1$ est vrai. Les deux inéquations ne sont pas équivalentes sur $\mathbb{R} \setminus \{0\}$.

> **Conclusion.** La réponse est « faux » : $\frac{3}{x} > 1$ n'équivaut à $3 > x$ que pour $x > 0$.`,
    r`**Étape 1 — Justifier la multiplication par $x$.**
Sur l'intervalle $]0\,;\,+\infty[$, on a $x > 0$. Multiplier les deux membres de $\frac{6}{x} \le 3$ par $x$ conserve donc le sens de l'inégalité : $6 \le 3x$.

**Étape 2 — Résoudre l'inéquation.**
On divise par $3 > 0$, sans changer le sens : $2 \le x$, soit $x \ge 2$. L'ensemble des solutions dans $]0\,;\,+\infty[$ est donc $[2\,;\,+\infty[$.

**Étape 3 — Lire la borne inférieure.**
La borne inférieure est $2$. Vérification : pour $x = 2$, $\frac{6}{2} = 3 \le 3$, vrai ; pour $x = 1$, $\frac{6}{1} = 6 \le 3$, faux.

> **Conclusion.** La borne inférieure des solutions est $\boxed{2}$.`,
    r`**Étape 1 — Valider A et C.**
Ajouter $x - 2$ aux deux membres est une translation : elle conserve toujours le sens et les solutions, quel que soit $x$. A est correcte. On sait que $x^2 + 1 > 0$ pour tout réel $x$ : diviser par cette expression strictement positive conserve le sens, donc C est correcte.

**Étape 2 — Réfuter B.**
Multiplier par $x - 2$ sans changer le sens est incorrect : pour $x < 2$, l'expression $x - 2$ est négative et il faudrait inverser l'inégalité. B est fausse.

**Étape 3 — Réfuter D.**
Lorsque $x < 0$, multiplier par $x$ inverse le sens de l'inégalité : il ne faut donc pas le conserver. D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Ajouter $x - 2$ aux deux membres d'une inéquation » et la proposition C : « Diviser les deux membres par $x^2 + 1$ sans changer le sens ».`,
    r`**Étape 1 — Identifier la transformation effectuée.**
L'élève passe de $\frac{x-1}{x} > 2$ à $x - 1 > 2x$ en multipliant les deux membres par $x$. Or le signe de $x$ n'est pas fixe : $x$ est positif si $x > 0$ et négatif si $x < 0$.

**Étape 2 — Préciser la validité de la transformation.**
Multiplier par $x$ conserve le sens seulement si $x > 0$ ; si $x < 0$, il faut inverser l'inégalité et on obtient $x - 1 < 2x$. La conclusion $x < -1$ n'est donc valable que dans le cas $x > 0$, où elle est d'ailleurs incompatible avec $x > 0$ : ce cas ne donne aucune solution.

**Étape 3 — Conclure.**
Le problème est que l'élève a multiplié par $x$ sans discuter son signe : la proposition B est correcte.

> **Conclusion.** La bonne réponse est la proposition B : « Il a multiplié par $x$ sans discuter le signe de $x$ ; sa conclusion n'est valable que pour $x > 0$ ».`,
    r`**Étape 1 — Ramener tout dans un membre.**
On retranche $2$ : $\frac{x-1}{x} - 2 > 0$. On met au même dénominateur : $\frac{x-1-2x}{x} > 0$, soit $\frac{-x-1}{x} > 0$.

**Étape 2 — Déterminer le signe du quotient.**
En multipliant les deux membres par $-1$, le sens change : $\frac{x+1}{x} < 0$. Le numérateur s'annule en $-1$, le dénominateur en $0$ (valeur interdite). Le quotient est du signe de $x + 1$ divisé par $x$ : il est négatif pour $-1 < x < 0$. L'ensemble des solutions est donc $]-1\,;\,0[$.

**Étape 3 — Chercher les entiers solutions.**
Les solutions sont tous les réels strictement compris entre $-1$ et $0$. Aucun entier relatif n'appartient à cet intervalle : il y a $0$ entier solution. On vérifie que $x = -1$ donne $\frac{-2}{-1} = 2$, qui n'est pas strictement supérieur à $2$.

> **Conclusion.** Le nombre d'entiers relatifs solutions est $\boxed{0}$.`,
    r`**Étape 1 — Remplacer $x$ par $-2$.**
On calcule $\frac{x-1}{x}$ pour $x = -2$ : $\frac{-2-1}{-2} = \frac{-3}{-2} = 1{,}5$.

**Étape 2 — Comparer au second membre.**
L'inégalité demandée est $1{,}5 > 2$. Elle est fausse. Le nombre $-2$ n'est donc pas solution de l'inéquation.

**Étape 3 — Vérifier avec l'ensemble des solutions.**
En ramenant à zéro, l'inéquation équivaut à $\frac{x+1}{x} < 0$, dont l'ensemble des solutions est $]-1\,;\,0[$. Le nombre $-2$ n'appartient pas à cet intervalle, ce qui confirme qu'il n'est pas solution.

> **Conclusion.** La réponse est « faux » : le nombre $-2$ n'est pas solution de $\frac{x-1}{x} > 2$.`,
    r`**Étape 1 — Ramener tout dans un membre.**
On retranche $2$ : $\frac{6}{x} - 2 > 0$, soit $\frac{6 - 2x}{x} > 0$. La valeur $x = 0$ est interdite.

**Étape 2 — Étudier le signe du quotient.**
Le numérateur $6 - 2x$ s'annule en $x = 3$ et est positif pour $x < 3$. Le dénominateur $x$ est positif pour $x > 0$. Le quotient est strictement positif lorsque numérateur et dénominateur ont le même signe : pour $0 < x < 3$. Pour $x < 0$, le numérateur est positif et le dénominateur négatif, donc le quotient est négatif. Pour $x > 3$, le numérateur est négatif et le dénominateur positif, donc le quotient est négatif. Ainsi $S = ]0\,;\,3[$.

**Étape 3 — Lire la borne supérieure.**
La borne supérieure de $S$ est $3$. Vérification : pour $x = 1$, $\frac{6}{1} = 6 > 2$, vrai ; pour $x = 3$, $\frac{6}{3} = 2 > 2$, faux ; pour $x = -1$, $-6 > 2$, faux.

> **Conclusion.** La borne supérieure des solutions est $\boxed{3}$.`,
    r`**Étape 1 — Repérer la valeur interdite et le zéro du numérateur.**
Le dénominateur $2x - 1$ s'annule pour $x = \frac{1}{2}$ : c'est une valeur interdite. Le numérateur $x + 1$ s'annule pour $x = -1$.

**Étape 2 — Étudier le signe du quotient.**
Pour $x < -1$, le numérateur est négatif et le dénominateur est négatif : le quotient est positif. Pour $-1 < x < \frac{1}{2}$, le numérateur est positif et le dénominateur est négatif : le quotient est négatif. Pour $x > \frac{1}{2}$, le numérateur et le dénominateur sont positifs : le quotient est positif. Le quotient s'annule en $x = -1$. On veut un quotient négatif ou nul : $S = [-1\,;\,\frac{1}{2}[$.

**Étape 3 — Écarter les autres propositions.**
La proposition A exclut $-1$ à tort et inclut la valeur interdite $\frac{1}{2}$. La proposition B décrit les zones où le quotient est positif. La proposition C inclut la valeur interdite $\frac{1}{2}$. Seule la proposition D est exacte.

> **Conclusion.** La bonne réponse est la proposition D : « $[-1\,;\,\frac{1}{2}[$ ».`,
    r`**Étape 1 — Ramener tout dans un membre.**
On retranche $1$ : $\frac{x-2}{x+1} - 1 \ge 0$. On met au même dénominateur : $\frac{x-2-(x+1)}{x+1} \ge 0$, soit $\frac{-3}{x+1} \ge 0$. La valeur $x = -1$ est interdite.

**Étape 2 — Étudier le signe.**
Le numérateur $-3$ est strictement négatif. Un quotient de signe négatif sur un dénominateur est positif ou nul lorsque le dénominateur est négatif : $x + 1 < 0$, c'est-à-dire $x < -1$. L'ensemble des solutions est $]-\infty\,;\,-1[$.

**Étape 3 — Chercher le plus grand entier solution.**
Les entiers solutions sont $-2$, $-3$, $-4$, etc. Le plus grand d'entre eux est $-2$. Vérification : pour $x = -2$, $\frac{-4}{-1} = 4 \ge 1$, vrai ; pour $x = 0$, $\frac{-2}{1} = -2 \ge 1$, faux ; $x = -1$ est interdite.

> **Conclusion.** Le plus grand entier solution est $\boxed{-2}$.`,
    r`**Étape 1 — Refuser la multiplication par $x - 3$.**
L'expression $x - 3$ contient $x$ et change de signe selon $x$. Multiplier les deux membres par $x - 3$ donnerait $1 < 2(x-3)$ lorsque $x > 3$ et $1 > 2(x-3)$ lorsque $x < 3$, sans compter la valeur interdite $x = 3$. Les propositions B, C et D sont donc incorrectes.

**Étape 2 — Utiliser la méthode sûre.**
On ramène tout dans le membre de gauche : $\frac{1}{x-3} - 2 < 0$, puis on met au même dénominateur : $\frac{1 - 2(x-3)}{x-3} < 0$, et on étudie le signe du quotient dans un tableau de signes. C'est la proposition A.

**Étape 3 — Conclure.**
La seule transformation correcte est celle de la proposition A.

> **Conclusion.** La bonne réponse est la proposition A : « $\frac{1}{x-3} - 2 < 0$, puis on ramène au même dénominateur et on étudie le signe ».`,
    r`**Étape 1 — Repérer zéro et valeur interdite.**
Le numérateur $x - 1$ s'annule pour $x = 1$. Le dénominateur $x - 2$ s'annule pour $x = 2$ : c'est une valeur interdite.

**Étape 2 — Étudier le signe du quotient.**
Pour $x < 1$, le numérateur et le dénominateur sont négatifs : le quotient est positif. Pour $1 < x < 2$, le numérateur est positif et le dénominateur négatif : le quotient est négatif. Pour $x > 2$, le numérateur et le dénominateur sont positifs : le quotient est positif. Le quotient est strictement positif sur $]-\infty\,;\,1[$ et sur $]2\,;\,+\infty[$.

**Étape 3 — Conclure.**
L'ensemble des solutions est $]-\infty\,;\,1[\, \cup\, ]2\,;\,+\infty[$. L'affirmation proposée est donc vraie.

> **Conclusion.** La réponse est « vrai » : l'ensemble des solutions est $]-\infty\,;\,1[\, \cup\, ]2\,;\,+\infty[$.`,
    r`**Étape 1 — Étudier le signe du quotient.**
Le numérateur $x - 5$ s'annule en $5$. Le dénominateur $x + 2$ s'annule en $-2$ : c'est une valeur interdite. Pour $x < -2$, le numérateur et le dénominateur sont négatifs : le quotient est positif. Pour $-2 < x < 5$, le numérateur est négatif et le dénominateur est positif : le quotient est négatif. Pour $x > 5$, le numérateur et le dénominateur sont positifs : le quotient est positif. Le quotient est strictement négatif sur $]-2\,;\,5[$.

**Étape 2 — Lister les entiers de la liste.**
Les entiers compris entre $-5$ et $5$ au sens large qui appartiennent à $]-2\,;\,5[$ sont $-1$, $0$, $1$, $2$, $3$ et $4$.

**Étape 3 — Compter et vérifier les bornes.**
Il y a $6$ entiers. Le nombre $-2$ est exclu car il annule le dénominateur ; le nombre $5$ est exclu car il annule le numérateur, donc le quotient vaut $0$ et n'est pas strictement négatif.

> **Conclusion.** Le nombre d'entiers vérifiant la condition est $\boxed{6}$.`,
    r`**Étape 1 — Réfuter A et D.**
A est fausse : multiplier par une expression contenant $x$ n'est pas toujours une opération équivalente, car son signe peut dépendre de $x$ et elle peut s'annuler. D est fausse : diviser par un réel strictement négatif inverse le sens de l'inégalité.

**Étape 2 — Valider B et C.**
B est vraie : pour une inéquation quotient, on étudie le signe du numérateur et du dénominateur dans un tableau de signes, en excluant les valeurs interdites. C est vraie : $x - 2$ est négatif pour $x < 2$, positif pour $x > 2$ et nul en $2$ ; son signe dépend de $x$, donc on ne peut pas multiplier par $x - 2$ sans discuter ce signe.

**Étape 3 — Conclure.**
Les seules affirmations vraies sont les propositions B et C.

> **Conclusion.** Les bonnes réponses sont la proposition B : « Pour résoudre une inéquation quotient, on peut étudier le signe du numérateur et du dénominateur dans un tableau de signes » et la proposition C : « Le signe de $x - 2$ dépend de $x$, donc on ne peut pas multiplier par $x - 2$ sans discuter le signe ».`,
  ],
  "2nde-equations-p6-s0": [
    r`**Étape 1 — Factoriser le binôme.**
Comme $x_0 = -\dfrac{b}{a}$, on a $\dfrac{b}{a} = -x_0$, donc
$$ax + b = a\left(x + \frac{b}{a}\right) = a(x - x_0).$$

**Étape 2 — Discuter le signe de $x - x_0$.**
- Si $x > x_0$, alors $x - x_0 > 0$ : le produit $a(x - x_0)$ a le signe de $a$.
- Si $x < x_0$, alors $x - x_0 < 0$ : le produit a le signe opposé à celui de $a$.
- Si $x = x_0$, le binôme s'annule.

**Étape 3 — Identifier la bonne réponse.**
Le binôme a donc le signe de $a$ pour $x > x_0$, ce qui correspond à la proposition C. Les propositions A et B décrivent le signe opposé ou l'annulation, et D est fausse car le signe change en $x_0$.

> **Conclusion.** La bonne réponse est la proposition C : « pour $x > x_0$ ».`,
    r`**Étape 1 — Poser l'équation.**
Le binôme $7x + 14$ s'annule lorsque
$$7x + 14 = 0.$$

**Étape 2 — Isoler $x$.**
On retranche $14$ puis on divise par $7 \ne 0$ :
$$7x = -14 \iff x = -\frac{14}{7} = -2.$$

**Étape 3 — Vérifier.**
En remplaçant : $7 \times (-2) + 14 = -14 + 14 = 0$. Ici $a = 7 > 0$, donc le binôme est négatif pour $x < -2$ et positif pour $x > -2$.

> **Conclusion.** Le binôme s'annule en $x = \boxed{-2}$.`,
    r`**Étape 1 — Résoudre l'inéquation.**
On a
$$-3x + 6 > 0 \iff -3x > -6.$$
En divisant par $-3 < 0$, on change le sens de l'inégalité :
$$x < \frac{-6}{-3} = 2.$$

**Étape 2 — Conclure.**
Le binôme $-3x + 6$ est strictement positif exactement lorsque $x < 2$. Comme $a = -3 < 0$, on retrouve la règle : le signe de $a$ est à droite du zéro $2$, donc le signe opposé à gauche.

**Étape 3 — Vérifier sur un exemple.**
Pour $x = 1 < 2$, on obtient $-3 + 6 = 3 > 0$. Pour $x = 3 > 2$, on obtient $-9 + 6 = -3 < 0$.

> **Conclusion.** La réponse est « oui ».`,
    r`**Étape 1 — Zéro et signe de $f(x) = 2x - 8$.**
On résout $2x - 8 = 0$, soit $2x = 8$, donc $x = 4$. Le coefficient $a = 2$ est positif, donc $f(x)$ a le signe de $a$ à droite de $4$ et le signe opposé à gauche :
$$f(x) < 0 \text{ pour } x < 4, \qquad f(x) > 0 \text{ pour } x > 4.$$

**Étape 2 — Vérifier A, B et C.**
- A : $f(4) = 2 \times 4 - 8 = 0$. Vraie.
- B : $f(x) > 0$ pour $x > 4$. Vraie.
- C : $f(x) < 0$ pour $x < 4$. Vraie.

**Étape 3 — Éliminer D.**
Pour $x = 0 < 4$, on a $f(0) = -8 < 0$, donc $f(x) > 0$ pour $x < 4$ est faux. D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $f$ s'annule en $x = 4$. », la proposition B : « $f(x) > 0$ pour $x > 4$. » et la proposition C : « $f(x) < 0$ pour $x < 4$. ».`,
    r`**Étape 1 — Chercher le zéro de $3x + 6$.**
On résout $3x + 6 = 0$, soit $3x = -6$, donc $x = -2$. Le binôme s'annule en $-2$.

**Étape 2 — Appliquer la règle du signe.**
Le coefficient $a = 3$ est strictement positif. Le binôme est donc du signe de $a$, c'est-à-dire positif, à droite de $-2$, et du signe opposé, négatif, à gauche de $-2$ :
$$3x + 6 < 0 \text{ sur } ]-\infty\,;\,-2[, \qquad 3x + 6 > 0 \text{ sur } ]-2\,;\,+\infty[.$$

**Étape 3 — Identifier la bonne réponse.**
On obtient : négatif sur $]-\infty\,;\,-2[$, nul en $-2$, positif sur $]-2\,;\,+\infty[$. Cela correspond à la proposition B. Les propositions C et D placent le zéro en $2$ au lieu de $-2$, et A inverse les signes.

> **Conclusion.** La bonne réponse est la proposition B : « négatif sur $]-\infty\,;\,-2[$, nul en $-2$, positif sur $]-2\,;\,+\infty[$ ».`,
    r`**Étape 1 — Poser l'équation.**
Le binôme $\dfrac{1}{2}x - 3$ s'annule lorsque
$$\frac{1}{2}x - 3 = 0.$$

**Étape 2 — Résoudre.**
On ajoute $3$ aux deux membres :
$$\frac{1}{2}x = 3 \iff x = 3 \times 2 = 6.$$

**Étape 3 — Vérifier.**
On remplace : $\dfrac{1}{2} \times 6 - 3 = 3 - 3 = 0$. Le coefficient $a = \dfrac{1}{2}$ est positif, donc le binôme est négatif pour $x < 6$ et positif pour $x > 6$.

> **Conclusion.** Le binôme s'annule en $x = \boxed{6}$.`,
    r`**Étape 1 — Résoudre l'inéquation.**
On a
$$-2x + 5 > 0 \iff -2x > -5.$$
En divisant par $-2 < 0$, on change le sens de l'inégalité :
$$x < \frac{-5}{-2} = \frac{5}{2}.$$

**Étape 2 — Écrire l'ensemble des solutions.**
L'ensemble des réels $x$ tels que $x < \dfrac{5}{2}$ est l'intervalle ouvert
$$S = \left]-\infty\,;\,\frac{5}{2}\right[.$$

**Étape 3 — Identifier la bonne réponse.**
Cela correspond à la proposition B. La proposition A donne le mauvais côté de la droite, C inclut la valeur interdite $\dfrac{5}{2}$ (qui annule le binôme), et D utilise $-\dfrac{5}{2}$ par erreur de signe.

> **Conclusion.** La bonne réponse est la proposition B : « $\left]-\infty\,;\,\dfrac{5}{2}\right[$ ».`,
    r`**Étape 1 — Calculer la valeur du binôme en $x = 6$.**
Pour $x = 6$,
$$\frac{2}{3} \times 6 - 4 = \frac{12}{3} - 4 = 4 - 4 = 0.$$

**Étape 2 — Conclure sur le signe.**
Le binôme s'annule en $x = 6$ : il n'est donc pas strictement positif en cette valeur. On peut aussi remarquer que son zéro est $x_0 = \dfrac{4}{2/3} = 6$.

**Étape 3 — Reformuler.**
La question demandait si le binôme était strictement positif en $x = 6$ : la réponse est non, puisqu'il vaut exactement $0$ en ce point.

> **Conclusion.** La réponse est « non ».`,
    r`**Étape 1 — Zéro et signe de $f(x) = -5x + 15$.**
On résout $-5x + 15 = 0$, soit $-5x = -15$, donc $x = 3$. Le coefficient $a = -5$ est négatif : le binôme est du signe de $a$, c'est-à-dire négatif, à droite de $3$, et du signe opposé, positif, à gauche de $3$ :
$$f(x) > 0 \text{ pour } x < 3, \qquad f(x) < 0 \text{ pour } x > 3.$$

**Étape 2 — Vérifier A, B et C.**
- A : $f(3) = -15 + 15 = 0$. Vraie.
- B : $f(x) > 0$ pour $x < 3$. Vraie.
- C : $f(x) < 0$ pour $x > 3$. Vraie.

**Étape 3 — Éliminer D.**
Pour $x = 4 > 3$, on a $f(4) = -20 + 15 = -5 < 0$, donc $f(x) > 0$ pour $x > 3$ est faux. D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $f$ s'annule en $x = 3$. », la proposition B : « $f(x) > 0$ pour $x < 3$. » et la proposition C : « $f(x) < 0$ pour $x > 3$. ».`,
    r`**Étape 1 — Résoudre l'inéquation.**
On a
$$4x + 9 < 0 \iff 4x < -9 \iff x < -\frac{9}{4} = -2{,}25.$$

**Étape 2 — Chercher le plus grand entier solution.**
Les entiers solutions sont tous les entiers strictement inférieurs à $-2{,}25$, c'est-à-dire
$$\dots, -5, -4, -3.$$
Le plus grand d'entre eux est $-3$.

**Étape 3 — Vérifier.**
Pour $x = -3$ : $4 \times (-3) + 9 = -12 + 9 = -3 < 0$, donc $-3$ convient. Pour l'entier suivant, $x = -2$ : $4 \times (-2) + 9 = 1 > 0$, donc $-2$ ne convient pas.

> **Conclusion.** Le plus grand entier solution est $\boxed{-3}$.`,
    r`**Étape 1 — Traduire la condition.**
Dire que le binôme $(m - 2)x + 5$ s'annule en $x = -1$ signifie que $x = -1$ est solution de l'équation $(m - 2)x + 5 = 0$. En remplaçant $x$ par $-1$ :
$$(m - 2) \times (-1) + 5 = 0.$$

**Étape 2 — Résoudre l'équation en $m$.**
On développe :
$$-m + 2 + 5 = 0 \iff -m + 7 = 0 \iff m = 7.$$

**Étape 3 — Vérifier.**
Pour $m = 7$, le binôme devient $5x + 5$. Il s'annule bien en $x = -1$, car $5 \times (-1) + 5 = 0$.

> **Conclusion.** La valeur cherchée est $m = \boxed{7}$.`,
    r`**Étape 1 — Identifier le coefficient directeur.**
La fonction affine $f_m(x) = (m - 1)x + 3$ a pour coefficient directeur $a = m - 1$. Une fonction affine est strictement décroissante sur $\mathbb{R}$ si et seulement si son coefficient directeur est strictement négatif.

**Étape 2 — Résoudre l'inéquation.**
On a donc
$$m - 1 < 0 \iff m < 1.$$

**Étape 3 — Identifier la bonne réponse.**
La condition est $m < 1$, ce qui correspond à la proposition D. Les propositions A et B autorisent $m = 1$ ou $m > 1$, pour lesquels $f_m$ est constante ou croissante ; C est une condition sur le signe de $m$ qui n'a pas de lien direct avec la décroissance.

> **Conclusion.** La bonne réponse est la proposition D : « $m < 1$ ».`,
    r`**Étape 1 — Mettre au même dénominateur.**
Pour $x$ réel,
$$\frac{x - 2}{3} - \frac{x + 1}{2} = \frac{2(x - 2) - 3(x + 1)}{6} = \frac{2x - 4 - 3x - 3}{6} = \frac{-x - 7}{6}.$$

**Étape 2 — Lire le coefficient $a$.**
Ainsi le binôme s'écrit $ax + b$ avec
$$a = -\frac{1}{6} \qquad \text{et} \qquad b = -\frac{7}{6} = -\frac{7}{6}.$$
Le coefficient $a = -\dfrac{1}{6}$ est strictement négatif.

**Étape 3 — Conclure.**
Le coefficient $a$ n'est pas strictement positif : la réponse est non. On en déduit d'ailleurs que ce binôme est strictement décroissant.

> **Conclusion.** La réponse est « non ».`,
    r`**Étape 1 — Vérifier A et B.**
- A : si $a > 0$, alors $ax + b = a(x - x_0) > 0$ équivaut à $x - x_0 > 0$ (car $a > 0$), soit $x > x_0$. Vraie.
- B : si $a < 0$, alors $a(x - x_0) > 0$ équivaut à $x - x_0 < 0$ (on divise par $a < 0$ en changeant le sens), soit $x < x_0$. Vraie.

**Étape 2 — Vérifier C.**
Par définition de $x_0 = -\dfrac{b}{a}$, on a $ax + b = a\left(x + \dfrac{b}{a}\right) = a(x - x_0)$. Vraie.

**Étape 3 — Éliminer D.**
Le signe de $ax + b$ change en $x_0$ : il n'est pas toujours celui de $a$. Par exemple, pour $a = 2$ et $b = -6$, le binôme $2x - 6$ est négatif pour $x < 3$, donc du signe opposé à $a$ avant son zéro. D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Si $a > 0$, alors $ax + b > 0$ équivaut à $x > x_0$. », la proposition B : « Si $a < 0$, alors $ax + b > 0$ équivaut à $x < x_0$. » et la proposition C : « Pour tout réel $x$, $ax + b = a(x - x_0)$. ».`,
    r`**Étape 1 — Réduire au même dénominateur.**
Le binôme s'écrit
$$\frac{4x + 3}{5} - \frac{2x - 1}{2} = \frac{2(4x + 3) - 5(2x - 1)}{10} = \frac{8x + 6 - 10x + 5}{10} = \frac{-2x + 11}{10}.$$

**Étape 2 — Chercher le zéro.**
Ce binôme s'annule lorsque son numérateur est nul :
$$-2x + 11 = 0 \iff -2x = -11 \iff x = \frac{11}{2} = 5{,}5.$$

**Étape 3 — Vérifier.**
Pour $x = \dfrac{11}{2}$ : $\dfrac{4 \times 5{,}5 + 3}{5} = \dfrac{25}{5} = 5$ et $\dfrac{2 \times 5{,}5 - 1}{2} = \dfrac{10}{2} = 5$. La différence est bien nulle.

> **Conclusion.** Le binôme s'annule en $x = \boxed{5{,}5}$.`,
    r`**Étape 1 — Séparer les cas selon le signe de $m - 3$.**
Soit $g_m(x) = (m - 3)x + (m + 1)$.
- Si $m < 3$, alors $m - 3 < 0$ : $g_m$ est strictement décroissante et $\lim_{x \to +\infty} g_m(x) = -\infty$. Elle prend donc des valeurs négatives pour $x$ assez grand, et la condition échoue.
- Si $m = 3$, alors $g_3(x) = 4 > 0$ pour tout réel $x$ : la condition est vérifiée.
- Si $m > 3$, alors $m - 3 > 0$ : $g_m$ est strictement croissante, donc pour $x \ge 0$, $g_m(x) \ge g_m(0) = m + 1$. Comme $m > 3$, on a $m + 1 > 4 > 0$ : la condition est vérifiée.

**Étape 2 — Rassembler les cas.**
La condition est satisfaite exactement pour $m = 3$ ou $m > 3$, c'est-à-dire pour $m \ge 3$.

**Étape 3 — Identifier la bonne réponse.**
Cela correspond à la proposition B. La proposition A oublie le cas $m = 3$, C et D donnent des conditions sur le signe de $m + 1$ qui ne suffisent pas.

> **Conclusion.** La bonne réponse est la proposition B : « $m \ge 3$ ».`,
    r`**Étape 1 — Traduire la condition.**
Le binôme $(m - 1)x + (2m - 3)$ s'annule en $x = 2$ si et seulement si
$$(m - 1) \times 2 + (2m - 3) = 0.$$

**Étape 2 — Développer et résoudre.**
On obtient
$$2m - 2 + 2m - 3 = 0 \iff 4m - 5 = 0 \iff m = \frac{5}{4} = 1{,}25.$$

**Étape 3 — Vérifier.**
Pour $m = 1{,}25$, le binôme vaut
$$(1{,}25 - 1)x + (2{,}5 - 3) = 0{,}25x - 0{,}5,$$
qui s'annule bien en $x = \dfrac{0{,}5}{0{,}25} = 2$.

> **Conclusion.** La valeur cherchée est $m = \boxed{1{,}25}$.`,
    r`**Étape 1 — Factoriser le binôme.**
Pour tout réel $x$,
$$2mx - 4m = 2m(x - 2).$$
Comme $m > 0$, le facteur $2m$ est strictement positif : le produit $2m(x - 2)$ a donc le même signe que $x - 2$.

**Étape 2 — Étudier le signe de $x - 2$.**
Si $x < 2$, alors $x - 2 < 0$, donc $2m(x - 2) < 0$. Le binôme est bien strictement négatif sur $]-\infty\,;\,2[$.

**Étape 3 — Vérifier.**
Le zéro du binôme est $x_0 = \dfrac{4m}{2m} = 2$, et son coefficient $a = 2m$ est positif : il est donc négatif avant $2$ et positif après. Le résultat est cohérent.

> **Conclusion.** La réponse est « oui ».`,
    r`**Étape 1 — Vérifier A.**
Si $m > 2$, alors le coefficient directeur $m - 2$ est strictement positif : la fonction affine $f_m$ est strictement croissante sur $\mathbb{R}$. A est vraie.

**Étape 2 — Vérifier B et C.**
- B : si $m < 2$, alors $m - 2 < 0$. On a
$$(m - 2)x + 3 > 0 \iff (m - 2)x > -3 \iff x < \frac{-3}{m - 2} = \frac{3}{2 - m},$$
la division par $m - 2 < 0$ ayant changé le sens de l'inégalité. B est vraie.
- C : si $m > 2$, alors $m - 2 > 0$ et $(m - 2)x + 3 > 0 \iff x > -\dfrac{3}{m - 2}$. C est vraie.

**Étape 3 — Éliminer D.**
On a $f_m(0) = (m - 2) \times 0 + 3 = 3$ pour tout $m$, et non $m + 3$. D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Si $m > 2$, alors $f_m$ est strictement croissante sur $\mathbb{R}$. », la proposition B : « Si $m < 2$, alors $f_m(x) > 0$ équivaut à $x < \dfrac{3}{2 - m}$. » et la proposition C : « Si $m > 2$, alors $f_m(x) > 0$ équivaut à $x > -\dfrac{3}{m - 2}$. ».`,
    r`**Étape 1 — Chercher le zéro du binôme.**
Soit $m$ un réel. Le binôme $(2m - 1)x + 3$ a pour coefficient $a = 2m - 1$ et pour zéro, lorsque $m \ne \dfrac{1}{2}$,
$$x_0 = -\frac{3}{2m - 1}.$$
Lorsque $m = \dfrac{1}{2}$, le binôme vaut constamment $3$ et ne s'annule jamais.

**Étape 2 — Conditionner la positivité du zéro.**
On cherche $x_0 > 0$. Comme $2m - 1 \ne 0$, le quotient $\dfrac{-3}{2m - 1}$ est strictement positif si et seulement si son dénominateur est strictement négatif :
$$2m - 1 < 0 \iff m < \frac{1}{2}.$$
L'ensemble des réels $m$ cherchés est donc l'intervalle $\left]-\infty\,;\,\dfrac{1}{2}\right[$.

**Étape 3 — Lire la borne supérieure.**
La borne supérieure de cet intervalle est $\dfrac{1}{2} = 0{,}5$.

> **Conclusion.** La borne supérieure cherchée est $\boxed{0{,}5}$.`,
  ],
  "2nde-equations-p6-s1": [
    r`**Étape 1 — Retenir la règle.**
Le moyen mnémotechnique est : « le signe de $a$ à droite du zéro ». En effet, si $x_0 = -\dfrac{b}{a}$, alors
$$ax + b = a(x - x_0).$$
Pour $x > x_0$, on a $x - x_0 > 0$, donc $ax + b$ a le signe de $a$.

**Étape 2 — Identifier la bonne réponse.**
La formulation correcte est donc « le signe de $a$ à droite du zéro », c'est-à-dire la proposition B.

**Étape 3 — Écarter les autres propositions.**
- A décrit le signe à gauche du zéro : c'est le signe opposé à celui de $a$, pas celui de $a$.
- C confond $a$ et $b$ : le signe de $b$ n'intervient pas dans la règle.
- D oublie que le signe à droite dépend du signe de $a$ : si $a < 0$, le binôme est négatif à droite du zéro.

> **Conclusion.** La bonne réponse est la proposition B : « le signe de $a$ à droite du zéro ».`,
    r`**Étape 1 — Poser l'équation.**
Le binôme $5x - 20$ s'annule lorsque
$$5x - 20 = 0.$$

**Étape 2 — Résoudre.**
On ajoute $20$ puis on divise par $5$ :
$$5x = 20 \iff x = \frac{20}{5} = 4.$$

**Étape 3 — Vérifier et interpréter.**
En remplaçant : $5 \times 4 - 20 = 20 - 20 = 0$. Ici $a = 5 > 0$, donc le binôme est négatif avant $4$ et positif après $4$. Le moyen mnémotechnique « le signe de $a$ à droite du zéro » donne bien le signe $+$ sur $]4\,;\,+\infty[$ et le signe $-$ sur $]-\infty\,;\,4[$.

> **Conclusion.** Le binôme s'annule en $x = \boxed{4}$.`,
    r`**Étape 1 — Résoudre l'inéquation.**
On a
$$3 - x > 0 \iff -x > -3 \iff x < 3.$$
On peut aussi écrire $3 - x = -1(x - 3)$ : le coefficient $a = -1$ est négatif et le zéro est $3$.

**Étape 2 — Appliquer le moyen mnémotechnique.**
Le signe de $a = -1$ est placé à droite du zéro $3$ : le binôme est donc négatif sur $]3\,;\,+\infty[$ et positif sur $]-\infty\,;\,3[$, par signe opposé à gauche du zéro.

**Étape 3 — Conclure.**
Le binôme $3 - x$ est bien strictement positif pour $x < 3$.

> **Conclusion.** La réponse est « oui ».`,
    r`**Étape 1 — Trouver le zéro de $f(x) = 4x - 12$.**
On résout $4x - 12 = 0$, soit $4x = 12$, donc $x = 3$. Le binôme s'annule en $3$.

**Étape 2 — Appliquer le moyen mnémotechnique.**
Le coefficient $a = 4$ est strictement positif. On place le signe $+$ à droite du zéro $3$ et le signe opposé $-$ à gauche :
$$f(x) < 0 \text{ pour } x < 3, \qquad f(x) > 0 \text{ pour } x > 3.$$

**Étape 3 — Vérifier chaque proposition.**
- A : $f(3) = 12 - 12 = 0$. Vraie.
- B : $f(x) > 0$ pour $x > 3$. Vraie.
- C : $f(x) < 0$ pour $x < 3$. Vraie.
- D : pour $x = 0 < 3$, $f(0) = -12 < 0$, donc D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $f$ s'annule en $x = 3$. », la proposition B : « $f(x) > 0$ pour $x > 3$. » et la proposition C : « $f(x) < 0$ pour $x < 3$. ».`,
    r`**Étape 1 — Chercher le zéro de $5 - 3x$.**
On résout
$$5 - 3x = 0 \iff -3x = -5 \iff x = \frac{5}{3}.$$
Le binôme s'annule en $x = \dfrac{5}{3}$.

**Étape 2 — Placer le signe de $a$ à droite du zéro.**
Le coefficient $a = -3$ est négatif. Le moyen mnémotechnique donne donc le signe $-$ à droite de $\dfrac{5}{3}$, et le signe opposé $+$ à gauche :
$$5 - 3x > 0 \text{ sur } \left]-\infty\,;\,\frac{5}{3}\right[, \qquad 5 - 3x < 0 \text{ sur } \left]\frac{5}{3}\,;\,+\infty\right[.$$

**Étape 3 — Identifier la bonne réponse.**
Le tableau est : positif sur $]-\infty\,;\,\frac{5}{3}[$, nul en $\frac{5}{3}$, négatif sur $]\frac{5}{3}\,;\,+\infty[$. Cela correspond à la proposition D. La proposition A inverse les signes, B et C se trompent sur la valeur du zéro.

> **Conclusion.** La bonne réponse est la proposition D : « positif sur $]-\infty\,;\,\frac{5}{3}[$, nul en $\frac{5}{3}$, négatif sur $]\frac{5}{3}\,;\,+\infty[$ ».`,
    r`**Étape 1 — Poser l'équation.**
Le binôme $-4x + 7$ s'annule lorsque
$$-4x + 7 = 0.$$

**Étape 2 — Résoudre.**
On retranche $7$ puis on divise par $-4$ :
$$-4x = -7 \iff x = \frac{-7}{-4} = \frac{7}{4} = 1{,}75.$$

**Étape 3 — Vérifier et interpréter.**
En remplaçant : $-4 \times 1{,}75 + 7 = -7 + 7 = 0$. Ici $a = -4 < 0$ : le binôme est positif avant $1{,}75$ et négatif après, conformément au moyen mnémotechnique.

> **Conclusion.** Le binôme s'annule en $x = \boxed{1{,}75}$.`,
    r`**Étape 1 — Résoudre l'inéquation.**
On a
$$5 - 2x \ge 0 \iff -2x \ge -5.$$
En divisant par $-2 < 0$, on change le sens de l'inégalité :
$$x \le \frac{-5}{-2} = \frac{5}{2}.$$

**Étape 2 — Écrire l'ensemble des solutions.**
Les réels $x$ tels que $x \le \dfrac{5}{2}$ forment l'intervalle fermé
$$S = \left]-\infty\,;\,\frac{5}{2}\right].$$
Le crochet est fermé en $\dfrac{5}{2}$ car l'inégalité est large : $5 - 2 \times \dfrac{5}{2} = 0$.

**Étape 3 — Identifier la bonne réponse.**
Cela correspond à la proposition B. La proposition A donne le mauvais côté, C se trompe de signe sur la borne et D exclut à tort la valeur $\dfrac{5}{2}$.

> **Conclusion.** La bonne réponse est la proposition B : « $\left]-\infty\,;\,\dfrac{5}{2}\right]$ ».`,
    r`**Étape 1 — Factoriser le binôme.**
On a
$$-2x + 6 = -2(x - 3).$$
Le binôme s'annule donc en $x = 3$, et son coefficient $a = -2$ est strictement négatif.

**Étape 2 — Appliquer le moyen mnémotechnique.**
Le signe de $a$, qui est $-$ , se place à droite du zéro $3$. Donc $-2x + 6 < 0$ pour $x > 3$, et le binôme est positif pour $x < 3$.

**Étape 3 — Conclure.**
Pour $x > 3$, le binôme $-2x + 6$ est strictement négatif, et non strictement positif.

> **Conclusion.** La réponse est « non ».`,
    r`**Étape 1 — Zéro et signe de $f(x) = 6 - 2x$.**
On résout $6 - 2x = 0$, soit $-2x = -6$, donc $x = 3$. Le coefficient $a = -2$ est négatif : le signe de $a$ est placé à droite du zéro, donc $f(x) < 0$ pour $x > 3$, et le signe opposé, positif, est à gauche : $f(x) > 0$ pour $x < 3$.

**Étape 2 — Vérifier A, C et D.**
- A : $f(3) = 6 - 6 = 0$. Vraie.
- C : $f(x) > 0$ pour $x < 3$. Vraie.
- D : $f(x) < 0$ pour $x > 3$. Vraie.

**Étape 3 — Éliminer B.**
Pour $x = 4 > 3$, $f(4) = 6 - 8 = -2 < 0$, donc $f(x) > 0$ pour $x > 3$ est faux. B est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $f$ s'annule en $x = 3$. », la proposition C : « $f(x) > 0$ pour $x < 3$. » et la proposition D : « $f(x) < 0$ pour $x > 3$. ».`,
    r`**Étape 1 — Résoudre l'inéquation.**
On a
$$-3x + 12 > 0 \iff -3x > -12.$$
En divisant par $-3 < 0$, on change le sens de l'inégalité :
$$x < \frac{-12}{-3} = 4.$$

**Étape 2 — Chercher le plus grand entier solution.**
Les entiers solutions sont tous les entiers strictement inférieurs à $4$ : $\dots, 1, 2, 3$. Le plus grand d'entre eux est $3$.

**Étape 3 — Vérifier.**
Pour $x = 3$ : $-3 \times 3 + 12 = -9 + 12 = 3 > 0$, donc $3$ convient. Pour l'entier suivant, $x = 4$ : $-12 + 12 = 0$, qui n'est pas strictement positif, donc $4$ ne convient pas.

> **Conclusion.** Le plus grand entier solution est $\boxed{3}$.`,
    r`**Étape 1 — Traduire les données.**
Pour $f(x) = ax + b$, la condition $f(0) = -10$ donne
$$a \times 0 + b = -10, \quad \text{donc} \quad b = -10.$$
La condition « $f$ s'annule en $5$ » donne $f(5) = 0$, soit
$$5a + b = 0.$$

**Étape 2 — Résoudre.**
En remplaçant $b$ par $-10$ :
$$5a - 10 = 0 \iff 5a = 10 \iff a = 2.$$
On a bien $a = 2 > 0$, ce qui est compatible avec l'hypothèse.

**Étape 3 — Vérifier.**
La fonction est $f(x) = 2x - 10$. On a $f(0) = -10$ et $f(5) = 10 - 10 = 0$. Le binôme est négatif avant $5$ et positif après, comme attendu.

> **Conclusion.** On a $a = \boxed{2}$.`,
    r`**Étape 1 — Lire le signe de $a$ sur le tableau.**
Le binôme est négatif à droite de son zéro $-4$. Or, d'après le moyen mnémotechnique, le signe à droite du zéro est celui de $a$. On en déduit
$$a < 0.$$

**Étape 2 — Utiliser la valeur du zéro.**
Le zéro est $x_0 = -\dfrac{b}{a} = -4$, donc
$$b = 4a.$$
Comme $a < 0$, on obtient $b = 4a < 0$.

**Étape 3 — Identifier la bonne réponse.**
On a bien $a < 0$ et $b < 0$, ce qui correspond à la proposition B. Vérification avec $a = -1$ et $b = -4$ : le binôme $-x - 4$ s'annule en $-4$ et il est positif sur $]-\infty\,;\,-4[$.

> **Conclusion.** La bonne réponse est la proposition B : « $a < 0$ et $b < 0$ ».`,
    r`**Étape 1 — Appliquer le moyen mnémotechnique.**
Le binôme $ax + b$ s'écrit $a(x - x_0)$ où $x_0$ est son zéro. Le signe de $ax + b$ à droite de $x_0$ est celui de $a$.

**Étape 2 — En déduire le signe à gauche.**
Ici $a < 0$, donc le binôme est négatif à droite de $x_0$. En passant à gauche du zéro, le binôme change de signe : il est donc positif sur $]-\infty\,;\,x_0[$.

**Étape 3 — Conclure.**
Ainsi $ax + b > 0$ pour tout $x < x_0$. La réponse est oui.

> **Conclusion.** La réponse est « oui ».`,
    r`**Étape 1 — Vérifier A et B.**
- A : si $a > 0$, alors $f(x) < 0$ équivaut à $a(x - x_0) < 0$, soit $x - x_0 < 0$ (on divise par $a > 0$ sans changer le sens), donc $x < x_0$. Vraie.
- B : si $a < 0$, alors $a(x - x_0) < 0$ équivaut à $x - x_0 > 0$ (on divise par $a < 0$ en changeant le sens), donc $x > x_0$. Vraie.

**Étape 2 — Vérifier C et éliminer D.**
- C : c'est exactement le moyen mnémotechnique : à droite de $x_0$, $x - x_0 > 0$, donc $f(x) = a(x - x_0)$ a le signe de $a$. Vraie.
- D : en $x = x_0$, on a $f(x_0) = a(x_0 - x_0) = 0$. Le binôme est nul, il n'a pas le signe de $a$. D est fausse.

**Étape 3 — Conclure.**
Les propositions A, B et C sont vraies.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Si $a > 0$, alors $f(x) < 0$ équivaut à $x < x_0$. », la proposition B : « Si $a < 0$, alors $f(x) < 0$ équivaut à $x > x_0$. » et la proposition C : « Le signe de $f(x)$ est le signe de $a$ à droite de $x_0$. ».`,
    r`**Étape 1 — Traduire la condition.**
Le binôme $(k - 1)x + 4$ s'annule en $x = 2$ si et seulement si
$$(k - 1) \times 2 + 4 = 0.$$

**Étape 2 — Résoudre l'équation en $k$.**
On développe :
$$2k - 2 + 4 = 0 \iff 2k + 2 = 0 \iff k = -1.$$

**Étape 3 — Vérifier.**
Pour $k = -1$, le binôme devient $-2x + 4$. Il s'annule en $x = 2$ puisque $-2 \times 2 + 4 = 0$. Son coefficient $a = -2$ est négatif, donc il est positif avant $2$ et négatif après.

> **Conclusion.** La valeur cherchée est $k = \boxed{-1}$.`,
    r`**Étape 1 — Lire le signe de $a$ et le zéro sur le tableau.**
Le binôme $(m + 2)x + (3 - m)$ est négatif à droite de son zéro $5$. D'après le moyen mnémotechnique, le signe à droite du zéro est celui de $a = m + 2$. Donc
$$m + 2 < 0 \iff m < -2.$$

**Étape 2 — Traduire la valeur du zéro.**
Le zéro vaut $5$, donc
$$-\frac{3 - m}{m + 2} = 5 \iff \frac{m - 3}{m + 2} = 5.$$
Comme $m \ne -2$, on multiplie par $m + 2$ :
$$m - 3 = 5(m + 2) \iff m - 3 = 5m + 10 \iff -13 = 4m \iff m = -\frac{13}{4}.$$

**Étape 3 — Vérifier la compatibilité et la réponse.**
On a bien $-\dfrac{13}{4} = -3{,}25 < -2$. Pour cette valeur, le binôme est $-\dfrac{5}{4}x + \dfrac{25}{4}$, qui s'annule en $x = 5$ et qui est négatif après $5$. La proposition C est donc la bonne ; les valeurs A, B et D ne donnent pas le bon zéro ou le bon signe.

> **Conclusion.** La bonne réponse est la proposition C : « $m = -\dfrac{13}{4}$ ».`,
    r`**Étape 1 — Calculer le coefficient directeur $a$.**
Pour une fonction affine $f(x) = ax + b$, le coefficient directeur est le taux d'accroissement entre deux points :
$$a = \frac{f(4) - f(-2)}{4 - (-2)} = \frac{7 - (-5)}{6} = \frac{12}{6} = 2.$$

**Étape 2 — Déterminer $b$.**
On utilise $f(4) = 7$ :
$$2 \times 4 + b = 7 \iff 8 + b = 7 \iff b = -1.$$
Ainsi $f(x) = 2x - 1$.

**Étape 3 — Chercher le zéro.**
On résout
$$2x - 1 = 0 \iff 2x = 1 \iff x = \frac{1}{2} = 0{,}5.$$
On vérifie que $f(0{,}5) = 2 \times 0{,}5 - 1 = 0$.

> **Conclusion.** La fonction $f$ s'annule en $x = \boxed{0{,}5}$.`,
    r`**Étape 1 — Calculer le coefficient directeur.**
Pour $f(x) = ax + b$, le coefficient directeur se calcule par
$$a = \frac{f(3) - f(1)}{3 - 1} = \frac{4 - (-2)}{2} = \frac{6}{2} = 3.$$

**Étape 2 — Conclure sur le sens de variation.**
On a $a = 3 > 0$. Une fonction affine dont le coefficient directeur est strictement positif est strictement croissante sur $\mathbb{R}$.

**Étape 3 — Vérifier.**
On peut expliciter $f$ : $f(1) = -2$ donne $3 + b = -2$, donc $b = -5$ et $f(x) = 3x - 5$. On a bien $f(3) = 9 - 5 = 4$. Le binôme $3x - 5$ est négatif avant son zéro $\dfrac{5}{3}$ et positif après, ce qui confirme la stricte croissance.

> **Conclusion.** La réponse est « oui ».`,
    r`**Étape 1 — Chercher le zéro de $f(x) = (m - 1)x + (2 - m)$.**
Pour $m \ne 1$, on résout
$$(m - 1)x + (2 - m) = 0 \iff (m - 1)x = m - 2 \iff x_0 = \frac{m - 2}{m - 1}.$$
Ainsi la proposition A est vraie.

**Étape 2 — Vérifier B et C.**
- B : si $m > 1$, alors $a = m - 1 > 0$. Le binôme est du signe de $a$ à droite de $x_0$ : $f(x) > 0$ équivaut à $x > \dfrac{m - 2}{m - 1}$. Vraie.
- C : si $m < 1$, alors $a = m - 1 < 0$. Le binôme est du signe de $a$, donc négatif, à droite de $x_0$, et positif à gauche : $f(x) > 0$ équivaut à $x < \dfrac{m - 2}{m - 1}$. Vraie.

**Étape 3 — Éliminer D.**
On a $f(0) = (m - 1) \times 0 + (2 - m) = 2 - m$, et non $m - 2$. D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Si $m > 1$, alors le zéro de $f$ est $x_0 = \dfrac{m - 2}{m - 1}$. », la proposition B : « Si $m > 1$, alors $f(x) > 0$ équivaut à $x > \dfrac{m - 2}{m - 1}$. » et la proposition C : « Si $m < 1$, alors $f(x) > 0$ équivaut à $x < \dfrac{m - 2}{m - 1}$. ».`,
    r`**Étape 1 — Traduire la condition.**
Le binôme $(m - 2)x + (m + 4)$ s'annule en $x = 3$ si et seulement si
$$(m - 2) \times 3 + (m + 4) = 0.$$

**Étape 2 — Résoudre l'équation en $m$.**
On développe :
$$3m - 6 + m + 4 = 0 \iff 4m - 2 = 0 \iff m = \frac{1}{2} = 0{,}5.$$

**Étape 3 — Vérifier.**
Pour $m = 0{,}5$, le binôme devient
$$(-1{,}5)x + 4{,}5.$$
Il s'annule bien en $x = 3$ car $-1{,}5 \times 3 + 4{,}5 = -4{,}5 + 4{,}5 = 0$. Son coefficient est négatif, donc il est positif avant $3$ et négatif après.

> **Conclusion.** La valeur cherchée est $m = \boxed{0{,}5}$.`,
  ],
  "2nde-equations-p6-s2": [
    r`**Étape 1 — Appliquer la règle du produit nul.**
Un produit de facteurs est nul si et seulement si l'un au moins des facteurs est nul. Ainsi
$$(x - 3)(x + 1) = 0 \iff x - 3 = 0 \quad \text{ou} \quad x + 1 = 0.$$

**Étape 2 — Résoudre chaque facteur.**
On obtient
$$x - 3 = 0 \iff x = 3, \qquad x + 1 = 0 \iff x = -1.$$
Les valeurs qui annulent le produit sont donc $3$ et $-1$.

**Étape 3 — Identifier la bonne réponse.**
Cela correspond à la proposition C. La proposition A oublie le signe de $-1$, B se trompe sur les deux valeurs et D échange les rôles de $3$ et $-1$.

> **Conclusion.** La bonne réponse est la proposition C : « $3$ et $-1$ ».`,
    r`**Étape 1 — Chercher les zéros de chaque facteur.**
On résout
$$x - 4 = 0 \iff x = 4, \qquad x + 7 = 0 \iff x = -7.$$
Le produit $(x - 4)(x + 7)$ s'annule donc en $-7$ et en $4$.

**Étape 2 — Comparer les deux valeurs.**
On a $-7 < 4$. La plus grande des deux valeurs qui annulent le produit est donc $4$.

**Étape 3 — Vérifier.**
En $x = 4$ : $(4 - 4)(4 + 7) = 0 \times 11 = 0$. En $x = -7$ : $(-7 - 4)(-7 + 7) = -11 \times 0 = 0$. Les deux zéros sont bien $-7$ et $4$.

> **Conclusion.** La plus grande valeur est $\boxed{4}$.`,
    r`**Étape 1 — Calculer la valeur du produit en $x = 2$.**
Pour $x = 2$,
$$(x - 1)(x + 3) = (2 - 1)(2 + 3) = 1 \times 5 = 5.$$

**Étape 2 — Conclure sur le signe.**
On obtient $5 > 0$, donc le produit est strictement positif en $x = 2$. On peut le confirmer par le tableau de signes : les zéros sont $-3$ et $1$, et $2$ est situé à droite des deux zéros, là où les deux facteurs sont positifs.

**Étape 3 — Répondre.**
La question demandait si le produit était strictement positif en $x = 2$ : la réponse est oui.

> **Conclusion.** La réponse est « oui ».`,
    r`**Étape 1 — Déterminer les zéros et le signe de chaque facteur.**
- $x - 2$ s'annule en $2$ et son coefficient $a = 1$ est positif : signe $-$ avant $2$, signe $+$ après.
- $x + 4$ s'annule en $-4$ et son coefficient $a = 1$ est positif : signe $-$ avant $-4$, signe $+$ après.

**Étape 2 — Remplir la ligne du produit.**
Les zéros rangés dans l'ordre croissant sont $-4$ et $2$. En appliquant la règle des signes :
- sur $]-\infty\,;\,-4[$ : $(-) \times (-) = +$ ;
- sur $]-4\,;\,2[$ : $(+) \times (-) = -$ ;
- sur $]2\,;\,+\infty[$ : $(+) \times (+) = +$.

**Étape 3 — Vérifier les propositions.**
- A : $P(-4) = 0$ et $P(2) = 0$. Vraie.
- B : $P(x) > 0$ sur $]-\infty\,;\,-4[ \cup ]2\,;\,+\infty[$. Vraie.
- C : $P(x) < 0$ sur $]-4\,;\,2[$. Vraie.
- D : sur $]2\,;\,+\infty[$, le produit est positif et non négatif. D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $P$ s'annule en $-4$ et en $2$. », la proposition B : « $P(x) > 0$ sur $]-\infty\,;\,-4[ \cup ]2\,;\,+\infty[$. » et la proposition C : « $P(x) < 0$ sur $]-4\,;\,2[$. ».`,
    r`**Étape 1 — Étudier le signe de chaque facteur.**
- $x + 2$ s'annule en $-2$ ; son coefficient $a = 1 > 0$ : signe $-$ sur $]-\infty\,;\,-2[$, signe $+$ sur $]-2\,;\,+\infty[$.
- $x - 5$ s'annule en $5$ ; son coefficient $a = 1 > 0$ : signe $-$ sur $]-\infty\,;\,5[$, signe $+$ sur $]5\,;\,+\infty[$.

**Étape 2 — Multiplier les signes.**
Les zéros sont $-2$ et $5$ :
- sur $]-\infty\,;\,-2[$ : $(-) \times (-) = +$ ;
- sur $]-2\,;\,5[$ : $(+) \times (-) = -$ ;
- sur $]5\,;\,+\infty[$ : $(+) \times (+) = +$.

**Étape 3 — Identifier la bonne réponse.**
Le produit est positif sur $]-\infty\,;\,-2[ \cup ]5\,;\,+\infty[$ et négatif sur $]-2\,;\,5[$. Cela correspond à la proposition B. La proposition A inverse les signes, C place les zéros en $-5$ et $2$, et D échange les intervalles.

> **Conclusion.** La bonne réponse est la proposition B : « positif sur $]-\infty\,;\,-2[ \cup ]5\,;\,+\infty[$, négatif sur $]-2\,;\,5[$ ».`,
    r`**Étape 1 — Chercher les zéros des deux facteurs.**
On résout
$$2x - 1 = 0 \iff x = \frac{1}{2}, \qquad x + 3 = 0 \iff x = -3.$$
Le produit s'annule donc en $-3$ et en $\dfrac{1}{2}$.

**Étape 2 — Comparer les deux valeurs.**
On a $-3 < \dfrac{1}{2}$. La plus grande des deux valeurs qui annulent le produit est donc $\dfrac{1}{2}$.

**Étape 3 — Vérifier.**
En $x = \dfrac{1}{2}$ : $(2 \times \dfrac{1}{2} - 1)(\dfrac{1}{2} + 3) = 0 \times \dfrac{7}{2} = 0$. En $x = -3$ : $(-7)(0) = 0$. Les deux zéros sont bien ceux annoncés.

> **Conclusion.** La plus grande valeur est $\boxed{0{,}5}$.`,
    r`**Étape 1 — Étudier le signe de chaque facteur.**
- $3x - 1$ s'annule en $\dfrac{1}{3}$ ; son coefficient $a = 3 > 0$ : signe $-$ avant $\dfrac{1}{3}$, signe $+$ après.
- $2 - x$ s'annule en $2$ ; son coefficient $a = -1 < 0$ : signe $+$ avant $2$, signe $-$ après.

**Étape 2 — Dresser le tableau de signes du produit.**
Les zéros rangés dans l'ordre croissant sont $\dfrac{1}{3}$ et $2$ :
- sur $\left]-\infty\,;\,\dfrac{1}{3}\right[$ : $(-) \times (+) = -$ ;
- sur $\left]\dfrac{1}{3}\,;\,2\right[$ : $(+) \times (+) = +$ ;
- sur $]2\,;\,+\infty[$ : $(+) \times (-) = -$.

**Étape 3 — Résoudre l'inéquation.**
Le produit est négatif ou nul sur $\left]-\infty\,;\,\dfrac{1}{3}\right]$ (on inclut le zéro $\dfrac{1}{3}$) et sur $[2\,;\,+\infty[$ (on inclut le zéro $2$). Donc
$$S = \left]-\infty\,;\,\frac{1}{3}\right] \cup [2\,;\,+\infty[.$$
Cela correspond à la proposition A ; B et C donnent le mauvais intervalle central, D oublie d'inclure les zéros.

> **Conclusion.** La bonne réponse est la proposition A : « $\left]-\infty\,;\,\dfrac{1}{3}\right] \cup [2\,;\,+\infty[$ ».`,
    r`**Étape 1 — Calculer la valeur du produit en $x = 0$.**
Pour $x = 0$,
$$(2x + 3)(x - 4) = (2 \times 0 + 3)(0 - 4) = 3 \times (-4) = -12.$$

**Étape 2 — Conclure sur le signe.**
On obtient $-12 < 0$, donc le produit est strictement négatif en $x = 0$. On peut le vérifier par le tableau de signes : les zéros sont $-\dfrac{3}{2}$ et $4$, et $0$ est situé entre ces deux zéros, là où le produit est négatif.

**Étape 3 — Répondre.**
La question demandait si le produit était strictement négatif en $x = 0$ : la réponse est oui.

> **Conclusion.** La réponse est « oui ».`,
    r`**Étape 1 — Établir le tableau de signes de $P(x) = (x - 1)(x + 4)$.**
- $x - 1$ s'annule en $1$, coefficient $a = 1 > 0$ : signe $-$ avant $1$, signe $+$ après.
- $x + 4$ s'annule en $-4$, coefficient $a = 1 > 0$ : signe $-$ avant $-4$, signe $+$ après.
Les zéros dans l'ordre sont $-4$ et $1$. En multipliant les signes :
- sur $]-\infty\,;\,-4[$ : $(-) \times (-) = +$ ;
- sur $]-4\,;\,1[$ : $(+) \times (-) = -$ ;
- sur $]1\,;\,+\infty[$ : $(+) \times (+) = +$.

**Étape 2 — Vérifier A, C et D.**
- A : $P(x) > 0$ sur $]-\infty\,;\,-4[ \cup ]1\,;\,+\infty[$. Vraie.
- C : en ajoutant les zéros $-4$ et $1$, $P(x) \ge 0$ sur $]-\infty\,;\,-4] \cup [1\,;\,+\infty[$. Vraie.
- D : $P(x) < 0$ sur $]-4\,;\,1[$. Vraie.

**Étape 3 — Éliminer B.**
Sur $]-4\,;\,1[$, le produit est négatif et non positif : B est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $P(x) > 0$ a pour ensemble de solutions $]-\infty\,;\,-4[ \cup ]1\,;\,+\infty[$. », la proposition C : « $P(x) \ge 0$ a pour ensemble de solutions $]-\infty\,;\,-4] \cup [1\,;\,+\infty[$. » et la proposition D : « $P(x) < 0$ a pour ensemble de solutions $]-4\,;\,1[$. ».`,
    r`**Étape 1 — Déterminer le signe du produit.**
Les facteurs $x - 2$ et $x + 5$ ont tous deux le coefficient $a = 1 > 0$, et s'annulent en $2$ et $-5$. Le produit est donc positif à l'extérieur de l'intervalle $]-5\,;\,2[$ et négatif à l'intérieur :
$$(x - 2)(x + 5) < 0 \iff -5 < x < 2.$$
L'ensemble des solutions est l'intervalle ouvert $]-5\,;\,2[$.

**Étape 2 — Chercher le plus grand entier solution.**
Les entiers strictement compris entre $-5$ et $2$ sont
$$-4, -3, -2, -1, 0, 1.$$
Le plus grand d'entre eux est $1$.

**Étape 3 — Vérifier.**
Pour $x = 1$ : $(1 - 2)(1 + 5) = (-1) \times 6 = -6 < 0$, donc $1$ convient. Pour $x = 2$, le produit vaut $0$, il n'est pas strictement négatif : $2$ ne convient pas.

> **Conclusion.** Le plus grand entier solution est $\boxed{1}$.`,
    r`**Étape 1 — Traduire la condition.**
Le produit $(2x - m)(x + 3)$ s'annule en $x = 4$ si et seulement si l'un de ses facteurs est nul en $4$. Le facteur $x + 3$ vaut $4 + 3 = 7 \ne 0$, donc c'est le facteur $2x - m$ qui doit s'annuler en $x = 4$.

**Étape 2 — Résoudre.**
On a donc
$$2 \times 4 - m = 0 \iff 8 - m = 0 \iff m = 8.$$

**Étape 3 — Vérifier.**
Pour $m = 8$, le produit devient $(2x - 8)(x + 3) = 2(x - 4)(x + 3)$. En $x = 4$, le facteur $x - 4$ est nul, donc le produit est nul. Les zéros sont $-3$ et $4$.

> **Conclusion.** La valeur cherchée est $m = \boxed{8}$.`,
    r`**Étape 1 — Étudier le signe de chaque facteur.**
Avec $a < b$ :
- $a - x$ s'annule en $a$ et son coefficient est $-1 < 0$ : signe $+$ avant $a$, signe $-$ après $a$.
- $x - b$ s'annule en $b$ et son coefficient est $1 > 0$ : signe $-$ avant $b$, signe $+$ après $b$.

**Étape 2 — Multiplier les signes.**
Les zéros sont $a$ et $b$, avec $a < b$ :
- sur $]-\infty\,;\,a[$ : $(+) \times (-) = -$ ;
- sur $]a\,;\,b[$ : $(-) \times (-) = +$ ;
- sur $]b\,;\,+\infty[$ : $(-) \times (+) = -$.

**Étape 3 — Identifier la bonne réponse.**
Le produit est strictement négatif sur $]-\infty\,;\,a[ \cup ]b\,;\,+\infty[$, ce qui correspond à la proposition C. La proposition A est l'intervalle où le produit est positif, B inclut les zéros (produit nul) et D inclut aussi les zéros.

> **Conclusion.** La bonne réponse est la proposition C : « $]-\infty\,;\,a[ \cup ]b\,;\,+\infty[$ ».`,
    r`**Étape 1 — Étudier le signe de chaque facteur pour $x > 5$.**
Si $x > 5$, alors :
- $x + 2 > 7 > 0$ ;
- $x - 5 > 0$.

**Étape 2 — Conclure sur le signe du produit.**
Le produit de deux nombres strictement positifs est strictement positif. Ainsi, pour tout réel $x > 5$,
$$(x + 2)(x - 5) > 0.$$
Cela est cohérent avec le tableau de signes : les zéros sont $-2$ et $5$, et à droite de $5$, les deux facteurs sont positifs.

**Étape 3 — Répondre.**
Le produit est bien strictement positif pour tout réel $x > 5$.

> **Conclusion.** La réponse est « oui ».`,
    r`**Étape 1 — Déterminer les zéros et les signes des facteurs.**
- $1 - 2x$ s'annule en $x = \dfrac{1}{2}$ ; son coefficient $a = -2 < 0$ : signe $+$ avant $\dfrac{1}{2}$, signe $-$ après.
- $x + 3$ s'annule en $-3$ ; son coefficient $a = 1 > 0$ : signe $-$ avant $-3$, signe $+$ après.

**Étape 2 — Dresser le tableau de signes de $P$.**
Les zéros rangés dans l'ordre sont $-3$ et $\dfrac{1}{2}$ :
- sur $]-\infty\,;\,-3[$ : $(+) \times (-) = -$ ;
- sur $\left]-3\,;\,\dfrac{1}{2}\right[$ : $(+) \times (+) = +$ ;
- sur $\left]\dfrac{1}{2}\,;\,+\infty\right[$ : $(-) \times (+) = -$.

**Étape 3 — Vérifier les propositions.**
- A : $P(-3) = 0$ et $P\left(\dfrac{1}{2}\right) = 0$. Vraie.
- B : $P(x) > 0$ sur $\left]-3\,;\,\dfrac{1}{2}\right[$. Vraie.
- C : $P(x) < 0$ sur $]-\infty\,;\,-3[ \cup \left]\dfrac{1}{2}\,;\,+\infty\right[$. Vraie.
- D : sur $\left]\dfrac{1}{2}\,;\,+\infty\right[$, le produit est négatif et non positif. D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $P$ s'annule en $-3$ et en $\dfrac{1}{2}$. », la proposition B : « $P(x) > 0$ sur $\left]-3\,;\,\dfrac{1}{2}\right[$. » et la proposition C : « $P(x) < 0$ sur $]-\infty\,;\,-3[ \cup \left]\dfrac{1}{2}\,;\,+\infty\right[$. ».`,
    r`**Étape 1 — Identifier les zéros du produit.**
Le produit $(x - m)(x + 1)$ s'annule en $x = m$ et en $x = -1$. Comme le coefficient de chacun des facteurs est $1 > 0$, le produit est positif à l'extérieur de l'intervalle délimité par ces deux zéros et négatif entre eux.

**Étape 2 — Comparer avec l'intervalle solution.**
L'ensemble des solutions de $(x - m)(x + 1) \le 0$ est l'intervalle fermé dont les bornes sont les deux zéros, c'est-à-dire l'intervalle d'extrémités $m$ et $-1$. L'énoncé impose que cet intervalle soit $[-1\,;\,3]$. On en déduit que l'autre borne est $m = 3$.

**Étape 3 — Vérifier.**
Pour $m = 3$, le produit est $(x - 3)(x + 1)$. Il est négatif sur $]-1\,;\,3[$ et nul en $-1$ et en $3$, donc $(x - 3)(x + 1) \le 0$ a bien pour ensemble de solutions $[-1\,;\,3]$.

> **Conclusion.** La valeur cherchée est $m = \boxed{3}$.`,
    r`**Étape 1 — Étudier le cas $m > 0$.**
Les zéros du produit $(x - m)(x - 2m)$ sont $m$ et $2m$. Le coefficient de chaque facteur est $1 > 0$, donc le produit est positif à l'extérieur de l'intervalle délimité par les deux zéros. Si $m > 0$, alors $m < 2m$ et l'extérieur est $]-\infty\,;\,m[ \cup ]2m\,;\,+\infty[$ : la condition est vérifiée.

**Étape 2 — Écarter $m < 0$.**
Si $m < 0$, alors $2m < m$. Le produit est positif à l'extérieur de $[2m\,;\,m]$, c'est-à-dire sur $]-\infty\,;\,2m[ \cup ]m\,;\,+\infty[$, et non sur l'ensemble demandé. La condition échoue.

**Étape 3 — Identifier la bonne réponse.**
La condition est donc $m > 0$, ce qui correspond à la proposition A. Les propositions C et D sont trop restrictives (elles ne donnent que des conditions suffisantes ou concernent les négatifs), et B donne le contraire.

> **Conclusion.** La bonne réponse est la proposition A : « $m > 0$ ».`,
    r`**Étape 1 — Identifier les zéros du produit.**
Le produit $(x - 1)(x - m)$ s'annule en $x = 1$ et en $x = m$. Les deux facteurs ont pour coefficient $1 > 0$, donc le produit est positif à l'extérieur de l'intervalle délimité par ces zéros et négatif à l'intérieur.

**Étape 2 — Comparer avec l'intervalle solution.**
L'ensemble des solutions de $(x - 1)(x - m) \le 0$ est l'intervalle fermé dont les bornes sont $1$ et $m$. L'énoncé impose que cet intervalle soit $[1\,;\,4]$. On en déduit que l'autre borne est $m = 4$.

**Étape 3 — Vérifier.**
Pour $m = 4$, le produit est $(x - 1)(x - 4)$. Il est négatif sur $]1\,;\,4[$ et nul en $1$ et en $4$, donc $(x - 1)(x - 4) \le 0$ a bien pour ensemble de solutions $[1\,;\,4]$.

> **Conclusion.** La valeur cherchée est $m = \boxed{4}$.`,
    r`**Étape 1 — Étudier le signe des deux facteurs pour $x < a$.**
Soient $a < b$ et $x < a$. Alors :
- $x - a < 0$ ;
- $x - b < 0$, car $x < a < b$.

**Étape 2 — Appliquer la règle des signes.**
Le produit de deux nombres strictement négatifs est strictement positif :
$$(x - a)(x - b) > 0.$$
Cela est cohérent avec le tableau de signes : le produit est positif à l'extérieur de l'intervalle $[a\,;\,b]$, donc en particulier sur $]-\infty\,;\,a[$.

**Étape 3 — Répondre.**
Le produit est bien strictement positif pour tout réel $x < a$.

> **Conclusion.** La réponse est « oui ».`,
    r`**Étape 1 — Vérifier A et B.**
Le produit $P(x) = (x - m)(x + 1)$ a pour zéros $m$ et $-1$, et le coefficient de chaque facteur est $1 > 0$ : $P(x) \le 0$ sur l'intervalle fermé délimité par les deux zéros.
- A : si $m > -1$, l'intervalle est $[-1\,;\,m]$. Vraie.
- B : si $m < -1$, l'intervalle est $[m\,;\,-1]$. Vraie.

**Étape 2 — Vérifier C.**
Si $m = -1$, alors $P(x) = (x + 1)(x + 1) = (x + 1)^2 \ge 0$ pour tout réel $x$. Vraie.

**Étape 3 — Éliminer D.**
L'ensemble des solutions de $P(x) > 0$ dépend de l'ordre de $m$ et de $-1$. Par exemple, si $m < -1$, $P(x) > 0$ sur $]-\infty\,;\,m[ \cup ]-1\,;\,+\infty[$, ce qui n'est pas $]-\infty\,;\,-1[ \cup ]m\,;\,+\infty[$. D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Si $m > -1$, alors $P(x) \le 0$ a pour ensemble de solutions $[-1\,;\,m]$. », la proposition B : « Si $m < -1$, alors $P(x) \le 0$ a pour ensemble de solutions $[m\,;\,-1]$. » et la proposition C : « Si $m = -1$, alors $P(x) \ge 0$ pour tout réel $x$. ».`,
    r`**Étape 1 — Analyser le signe du facteur $x - 3$.**
Pour tout réel $x \in ]1\,;\,2[$, on a $x < 3$, donc
$$x - 3 < 0.$$
Pour que le produit $(x - m)(x - 3)$ soit strictement négatif sur $]1\,;\,2[$, il faut donc que l'autre facteur $x - m$ soit strictement positif pour tout $x \in ]1\,;\,2[$.

**Étape 2 — Trouver la condition sur $m$.**
La condition « $x - m > 0$ pour tout $x \in ]1\,;\,2[$ » s'écrit $x > m$ pour tout $x \in ]1\,;\,2[$. Cela équivaut à $m \le 1$, car le plus petit réel de l'intervalle $]1\,;\,2[$ est arbitrairement proche de $1$.

**Étape 3 — Vérifier la borne.**
Pour $m = 1$, sur $]1\,;\,2[$, on a $x - 1 > 0$ et $x - 3 < 0$, donc le produit est strictement négatif : $m = 1$ convient. Si $m > 1$, en choisissant $x \in ]1\,;\,\min(m\,;\,2)[$, les deux facteurs $x - m$ et $x - 3$ sont négatifs et leur produit est positif : la condition échoue. Le plus grand réel $m$ est donc $1$.

> **Conclusion.** Le plus grand réel $m$ est $m = \boxed{1}$.`,
  ],
  "2nde-equations-p6-s3": [
    r`**Étape 1 — Appliquer la règle du produit nul.**
Un produit de trois facteurs est nul si et seulement si l'un au moins des facteurs est nul :
$$(x + 1)(x - 2)(3 - x) = 0 \iff x + 1 = 0 \quad \text{ou} \quad x - 2 = 0 \quad \text{ou} \quad 3 - x = 0.$$

**Étape 2 — Résoudre chaque facteur.**
$$x + 1 = 0 \iff x = -1, \qquad x - 2 = 0 \iff x = 2, \qquad 3 - x = 0 \iff x = 3.$$
Les valeurs qui annulent le produit sont donc $-1$, $2$ et $3$.

**Étape 3 — Identifier la bonne réponse.**
Cela correspond à la proposition A. Les propositions B et D se trompent sur le signe de $-1$ ou de $3$, et C donne $-3$ au lieu de $3$.

> **Conclusion.** La bonne réponse est la proposition A : « $-1$, $2$ et $3$ ».`,
    r`**Étape 1 — Chercher les zéros de chaque facteur.**
On résout séparément :
$$x + 1 = 0 \iff x = -1, \qquad x - 2 = 0 \iff x = 2, \qquad 3 - x = 0 \iff x = 3.$$
Le produit s'annule donc en $-1$, en $2$ et en $3$.

**Étape 2 — Comparer les trois valeurs.**
On a
$$-1 < 2 < 3.$$
La plus petite des trois valeurs qui annulent le produit est donc $-1$.

**Étape 3 — Vérifier.**
En remplaçant $x$ par $-1$ : $(-1 + 1)(-1 - 2)(3 + 1) = 0 \times (-3) \times 4 = 0$. Le facteur $x + 1$ est bien celui qui s'annule en premier.

> **Conclusion.** La plus petite valeur est $\boxed{-1}$.`,
    r`**Étape 1 — Remplacer $x$ par $0$ dans le produit.**
Pour $x = 0$,
$$(x + 1)(x - 2)(3 - x) = (0 + 1)(0 - 2)(3 - 0) = 1 \times (-2) \times 3.$$

**Étape 2 — Calculer le produit.**
On a $1 \times (-2) = -2$, puis $(-2) \times 3 = -6$. Ainsi le produit vaut $-6$, qui est strictement négatif.

**Étape 3 — Vérifier avec le tableau de signes.**
Les zéros du produit sont $-1$, $2$ et $3$. Le réel $0$ est situé dans l'intervalle $]-1\,;\,2[$. Sur cet intervalle, $x + 1 > 0$, $x - 2 < 0$ et $3 - x > 0$, donc le produit est négatif, ce qui confirme le calcul.

> **Conclusion.** La réponse est « oui ».`,
    r`**Étape 1 — Déterminer les zéros et le signe de chaque facteur.**
- $x - 1$ : zéro $1$, coefficient $a = 1 > 0$ : signe $-$ avant $1$, signe $+$ après.
- $x + 2$ : zéro $-2$, coefficient $a = 1 > 0$ : signe $-$ avant $-2$, signe $+$ après.
- $x - 3$ : zéro $3$, coefficient $a = 1 > 0$ : signe $-$ avant $3$, signe $+$ après.
Les zéros rangés dans l'ordre croissant sont $-2$, $1$ et $3$.

**Étape 2 — Multiplier les signes sur chaque intervalle.**
- sur $]-\infty\,;\,-2[$ : $(-) \times (-) \times (-) = -$ ;
- sur $]-2\,;\,1[$ : $(+) \times (-) \times (-) = +$ ;
- sur $]1\,;\,3[$ : $(+) \times (+) \times (-) = -$ ;
- sur $]3\,;\,+\infty[$ : $(+) \times (+) \times (+) = +$.

**Étape 3 — Vérifier les propositions.**
- A : les zéros sont bien $-2$, $1$ et $3$. Vraie.
- B : $P(x) > 0$ sur $]-2\,;\,1[ \cup ]3\,;\,+\infty[$. Vraie.
- C : $P(x) < 0$ sur $]-\infty\,;\,-2[ \cup ]1\,;\,3[$. Vraie.
- D : sur $]1\,;\,3[$, le produit est négatif et non positif. D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $P$ s'annule en $-2$, $1$ et $3$. », la proposition B : « $P(x) > 0$ sur $]-2\,;\,1[ \cup ]3\,;\,+\infty[$. » et la proposition C : « $P(x) < 0$ sur $]-\infty\,;\,-2[ \cup ]1\,;\,3[$. ».`,
    r`**Étape 1 — Étudier le signe de chaque facteur.**
- $x + 1$ s'annule en $-1$, coefficient $a = 1 > 0$ : signe $-$ avant $-1$, signe $+$ après.
- $x - 2$ s'annule en $2$, coefficient $a = 1 > 0$ : signe $-$ avant $2$, signe $+$ après.
- $3 - x$ s'annule en $3$, coefficient $a = -1 < 0$ : signe $+$ avant $3$, signe $-$ après.
Les zéros rangés dans l'ordre sont $-1$, $2$ et $3$.

**Étape 2 — Remplir la ligne du produit.**
- sur $]-\infty\,;\,-1[$ : $(-) \times (-) \times (+) = +$ ;
- sur $]-1\,;\,2[$ : $(+) \times (-) \times (+) = -$ ;
- sur $]2\,;\,3[$ : $(+) \times (+) \times (+) = +$ ;
- sur $]3\,;\,+\infty[$ : $(+) \times (+) \times (-) = -$.

**Étape 3 — Identifier la bonne réponse.**
Le produit est positif sur $]-\infty\,;\,-1[ \cup ]2\,;\,3[$ et négatif sur $]-1\,;\,2[ \cup ]3\,;\,+\infty[$, ce qui correspond à la proposition C. La proposition A inverse les signes, B oublie l'intervalle $]2\,;\,3[$, et D échange les deux ensembles.

> **Conclusion.** La bonne réponse est la proposition C : « positif sur $]-\infty\,;\,-1[ \cup ]2\,;\,3[$, négatif sur $]-1\,;\,2[ \cup ]3\,;\,+\infty[$ ».`,
    r`**Étape 1 — Chercher les zéros des trois facteurs.**
On résout séparément :
$$2x - 3 = 0 \iff x = \frac{3}{2} = 1{,}5, \qquad x + 4 = 0 \iff x = -4, \qquad 5 - x = 0 \iff x = 5.$$
Le produit s'annule donc en $-4$, en $1{,}5$ et en $5$.

**Étape 2 — Repérer la valeur située entre $-1$ et $3$.**
On a
$$-4 < -1 < 1{,}5 < 3 < 5.$$
Seule la valeur $1{,}5$ est strictement comprise entre $-1$ et $3$.

**Étape 3 — Vérifier.**
En $x = 1{,}5$ : $2 \times 1{,}5 - 3 = 0$, donc le produit est nul, tandis que les deux autres facteurs valent $5{,}5$ et $3{,}5$, tous deux non nuls.

> **Conclusion.** La valeur cherchée est $\boxed{1{,}5}$.`,
    r`**Étape 1 — Étudier le signe de chaque facteur.**
- $x - 1$ s'annule en $1$, coefficient $a = 1 > 0$ : signe $-$ avant $1$, signe $+$ après.
- $x + 2$ s'annule en $-2$, coefficient $a = 1 > 0$ : signe $-$ avant $-2$, signe $+$ après.
- $x - 4$ s'annule en $4$, coefficient $a = 1 > 0$ : signe $-$ avant $4$, signe $+$ après.
Les zéros rangés dans l'ordre sont $-2$, $1$ et $4$.

**Étape 2 — Multiplier les signes.**
- sur $]-\infty\,;\,-2[$ : $(-) \times (-) \times (-) = -$ ;
- sur $]-2\,;\,1[$ : $(+) \times (-) \times (-) = +$ ;
- sur $]1\,;\,4[$ : $(+) \times (+) \times (-) = -$ ;
- sur $]4\,;\,+\infty[$ : $(+) \times (+) \times (+) = +$.

**Étape 3 — Identifier la bonne réponse.**
L'inéquation $(x - 1)(x + 2)(x - 4) > 0$ est vérifiée sur $]-2\,;\,1[ \cup ]4\,;\,+\infty[$, ce qui correspond à la proposition A. La proposition B donne l'ensemble où le produit est négatif, C inclut à tort les zéros et D oublie l'intervalle $]4\,;\,+\infty[$.

> **Conclusion.** La bonne réponse est la proposition A : « $]-2\,;\,1[ \cup ]4\,;\,+\infty[$ ».`,
    r`**Étape 1 — Remplacer $x$ par $2$ dans le produit.**
Pour $x = 2$,
$$(x - 3)(x + 1)(x - 5) = (2 - 3)(2 + 1)(2 - 5) = (-1) \times 3 \times (-3).$$

**Étape 2 — Calculer le produit.**
On a $(-1) \times 3 = -3$, puis $(-3) \times (-3) = 9$. Le produit vaut donc $9$, qui est strictement positif.

**Étape 3 — Vérifier avec le tableau de signes.**
Les zéros du produit sont $-1$, $3$ et $5$. Le réel $2$ est compris entre $-1$ et $3$ : sur $]-1\,;\,3[$, on a $x - 3 < 0$, $x + 1 > 0$ et $x - 5 < 0$, donc le produit de deux nombres négatifs et d'un nombre positif est positif, ce qui confirme le calcul.

> **Conclusion.** La réponse est « oui ».`,
    r`**Étape 1 — Étudier le signe de chaque facteur.**
- $x - 2$ s'annule en $2$, coefficient $a = 1 > 0$ : signe $-$ avant $2$, signe $+$ après.
- $x + 3$ s'annule en $-3$, coefficient $a = 1 > 0$ : signe $-$ avant $-3$, signe $+$ après.
- $1 - x$ s'annule en $1$, coefficient $a = -1 < 0$ : signe $+$ avant $1$, signe $-$ après.
Les zéros rangés dans l'ordre sont $-3$, $1$ et $2$.

**Étape 2 — Multiplier les signes sur chaque intervalle.**
- sur $]-\infty\,;\,-3[$ : $(-) \times (-) \times (+) = +$ ;
- sur $]-3\,;\,1[$ : $(-) \times (+) \times (+) = -$ ;
- sur $]1\,;\,2[$ : $(-) \times (+) \times (-) = +$ ;
- sur $]2\,;\,+\infty[$ : $(+) \times (+) \times (-) = -$.

**Étape 3 — Vérifier les propositions.**
- A : $P(x) > 0$ sur $]-\infty\,;\,-3[ \cup ]1\,;\,2[$. Vraie.
- B : $P(x) < 0$ sur $]-3\,;\,1[ \cup ]2\,;\,+\infty[$. Vraie.
- C : les zéros sont $-3$, $1$ et $2$. Vraie.
- D : sur $]-3\,;\,1[$, le produit est négatif et non positif. D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $P(x) > 0$ sur $]-\infty\,;\,-3[ \cup ]1\,;\,2[$. », la proposition B : « $P(x) < 0$ sur $]-3\,;\,1[ \cup ]2\,;\,+\infty[$. » et la proposition C : « $P$ s'annule en $-3$, $1$ et $2$. ».`,
    r`**Étape 1 — Déterminer les zéros du produit.**
On résout
$$x - 2 = 0 \iff x = 2, \qquad x + 1 = 0 \iff x = -1, \qquad x - 4 = 0 \iff x = 4.$$
Les trois facteurs ont pour coefficient $a = 1 > 0$. Le produit est donc positif à droite de $4$, puis son signe alterne à chaque zéro : positif sur $]4\,;\,+\infty[$, négatif sur $]2\,;\,4[$, positif sur $]-1\,;\,2[$, négatif sur $]-\infty\,;\,-1[$.

**Étape 2 — Chercher le plus grand entier solution.**
L'inéquation $(x - 2)(x + 1)(x - 4) < 0$ équivaut à
$$x \in ]-\infty\,;\,-1[ \cup ]2\,;\,4[.$$
Les entiers solutions sont donc les entiers $\le -2$, puis l'entier $3$. Le plus grand d'entre eux est $3$.

**Étape 3 — Vérifier.**
Pour $x = 3$ : $(3 - 2)(3 + 1)(3 - 4) = 1 \times 4 \times (-1) = -4 < 0$, donc $3$ convient. Pour $x = 4$, le produit vaut $0$ et n'est pas strictement négatif : $4$ ne convient pas, et aucun entier plus grand ne convient.

> **Conclusion.** Le plus grand entier solution est $\boxed{3}$.`,
    r`**Étape 1 — Traduire la condition.**
Le produit $(x + 1)(2x - m)(x - 4)$ s'annule en $x = 3$ si et seulement si l'un de ses facteurs est nul lorsque $x = 3$. Or, en $x = 3$ :
$$x + 1 = 4 
e 0, \qquad x - 4 = -1 
e 0.$$
C'est donc le facteur $2x - m$ qui doit s'annuler en $x = 3$.

**Étape 2 — Résoudre l'équation en $m$.**
On a
$$2 \times 3 - m = 0 \iff 6 - m = 0 \iff m = 6.$$

**Étape 3 — Vérifier.**
Pour $m = 6$, le produit devient $(x + 1)(2x - 6)(x - 4) = 2(x + 1)(x - 3)(x - 4)$. En $x = 3$, le facteur $x - 3$ est nul, donc le produit est nul. Les trois zéros sont $-1$, $3$ et $4$.

> **Conclusion.** La valeur cherchée est $m = \boxed{6}$.`,
    r`**Étape 1 — Étudier le signe de chaque facteur.**
- $x + 1$ s'annule en $-1$, coefficient $a = 1 > 0$ : signe $-$ avant $-1$, signe $+$ après.
- $x - 2$ s'annule en $2$, coefficient $a = 1 > 0$ : signe $-$ avant $2$, signe $+$ après.
- $3 - x$ s'annule en $3$, coefficient $a = -1 < 0$ : signe $+$ avant $3$, signe $-$ après.
Les zéros rangés dans l'ordre sont $-1$, $2$ et $3$.

**Étape 2 — Multiplier les signes.**
- sur $]-\infty\,;\,-1[$ : $(-) \times (-) \times (+) = +$ ;
- sur $]-1\,;\,2[$ : $(+) \times (-) \times (+) = -$ ;
- sur $]2\,;\,3[$ : $(+) \times (+) \times (+) = +$ ;
- sur $]3\,;\,+\infty[$ : $(+) \times (+) \times (-) = -$.

**Étape 3 — Résoudre l'inéquation et choisir la réponse.**
Le produit est positif ou nul sur $]-\infty\,;\,-1] \cup [2\,;\,3]$, en incluant les zéros $-1$, $2$ et $3$. Cela correspond à la proposition B. La proposition A omet le zéro $-1$, C exclut les zéros et D ne donne qu'un seul intervalle.

> **Conclusion.** La bonne réponse est la proposition B : « $]-\infty\,;\,-1] \cup [2\,;\,3]$ ».`,
    r`**Étape 1 — Déterminer les zéros du produit.**
On résout $x - 2 = 0$, $x - 1 = 0$ et $x - 3 = 0$, ce qui donne les zéros $1$, $2$ et $3$. Les trois facteurs ont pour coefficient $a = 1 > 0$, donc le produit est positif à droite de $3$ et son signe alterne à chaque zéro :
$$\text{positif sur } ]3\,;\,+\infty[, \quad \text{négatif sur } ]2\,;\,3[, \quad \text{positif sur } ]1\,;\,2[, \quad \text{négatif sur } ]-\infty\,;\,1[.$$

**Étape 2 — Étudier le signe sur $]1\,;\,2[$.**
Pour tout réel $x \in ]1\,;\,2[$ : $x - 2 < 0$, $x - 1 > 0$ et $x - 3 < 0$. Le produit d'un nombre positif par deux nombres négatifs est strictement positif.

**Étape 3 — Vérifier sur un exemple.**
Pour $x = 1{,}5$ : $(1{,}5 - 2)(1{,}5 - 1)(1{,}5 - 3) = (-0{,}5) \times 0{,}5 \times (-1{,}5) = 0{,}375 > 0$. Le produit n'est donc pas strictement négatif sur $]1\,;\,2[$.

> **Conclusion.** La réponse est « non ».`,
    r`**Étape 1 — Étudier le signe de chaque facteur.**
- $2x - 1$ s'annule en $\dfrac{1}{2}$, coefficient $a = 2 > 0$ : signe $-$ avant $\dfrac{1}{2}$, signe $+$ après.
- $x + 3$ s'annule en $-3$, coefficient $a = 1 > 0$ : signe $-$ avant $-3$, signe $+$ après.
- $2 - x$ s'annule en $2$, coefficient $a = -1 < 0$ : signe $+$ avant $2$, signe $-$ après.
Les zéros rangés dans l'ordre sont $-3$, $\dfrac{1}{2}$ et $2$.

**Étape 2 — Multiplier les signes.**
- sur $]-\infty\,;\,-3[$ : $(-) \times (-) \times (+) = +$ ;
- sur $\left]-3\,;\,\dfrac{1}{2}\right[$ : $(+) \times (-) \times (+) = -$ ;
- sur $\left]\dfrac{1}{2}\,;\,2\right[$ : $(+) \times (+) \times (+) = +$ ;
- sur $]2\,;\,+\infty[$ : $(+) \times (+) \times (-) = -$.

**Étape 3 — Vérifier les propositions.**
- A : les zéros sont $-3$, $\dfrac{1}{2}$ et $2$. Vraie.
- B : sur $]2\,;\,+\infty[$, le produit est négatif et non positif. B est fausse.
- C : $P(x) < 0$ sur $\left]-3\,;\,\dfrac{1}{2}\right[ \cup ]2\,;\,+\infty[$. Vraie.
- D : $P(x) > 0$ sur $\left]-\infty\,;\,-3\right[ \cup \left]\dfrac{1}{2}\,;\,2\right[$. Vraie.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $P$ s'annule en $-3$, en $\dfrac{1}{2}$ et en $2$. », la proposition C : « $P(x) < 0$ sur $\left]-3\,;\,\dfrac{1}{2}\right[ \cup ]2\,;\,+\infty[$. » et la proposition D : « $P(x) > 0$ sur $\left]-\infty\,;\,-3\right[ \cup \left]\dfrac{1}{2}\,;\,2\right[$. ».`,
    r`**Étape 1 — Déterminer les zéros et le signe du produit.**
Les facteurs $x + 1$, $x - 2$ et $x - 4$ ont tous pour coefficient $a = 1 > 0$ et s'annulent en $-1$, $2$ et $4$. Le produit est donc positif à droite de $4$ et son signe alterne à chaque zéro :
$$\text{négatif sur } ]-\infty\,;\,-1[, \quad \text{positif sur } ]-1\,;\,2[, \quad \text{négatif sur } ]2\,;\,4[, \quad \text{positif sur } ]4\,;\,+\infty[.$$

**Étape 2 — Chercher le plus petit entier solution.**
L'inéquation $(x + 1)(x - 2)(x - 4) > 0$ équivaut à
$$x \in ]-1\,;\,2[ \cup ]4\,;\,+\infty[.$$
Les entiers solutions sont donc $0$, $1$, puis $5$, $6$, etc. Le plus petit d'entre eux est $0$.

**Étape 3 — Vérifier.**
Pour $x = 0$ : $(0 + 1)(0 - 2)(0 - 4) = 1 \times (-2) \times (-4) = 8 > 0$, donc $0$ convient. Pour $x = -1$, le produit est nul et ne convient pas, et pour $x \le -2$, le produit est négatif.

> **Conclusion.** Le plus petit entier solution est $\boxed{0}$.`,
    r`**Étape 1 — Ranger les zéros dans l'ordre croissant.**
Pour $m > 2$, les zéros des trois facteurs sont $1$, $2$ et $m$. Comme $1 < 2 < m$, ils se rangent dans cet ordre. Les trois facteurs ont pour coefficient $a = 1 > 0$ : chacun est négatif avant son zéro et positif après.

**Étape 2 — Appliquer la règle des signes.**
- sur $]-\infty\,;\,1[$ : $(-) \times (-) \times (-) = -$ ;
- sur $]1\,;\,2[$ : $(+) \times (-) \times (-) = +$ ;
- sur $]2\,;\,m[$ : $(+) \times (+) \times (-) = -$ ;
- sur $]m\,;\,+\infty[$ : $(+) \times (+) \times (+) = +$.

**Étape 3 — Identifier la bonne réponse.**
Le produit est strictement négatif sur $]-\infty\,;\,1[ \cup ]2\,;\,m[$, ce qui correspond à la proposition B. La proposition A donne l'ensemble où le produit est positif, C oublie l'intervalle $]2\,;\,m[$ et D ne donne que l'intervalle central positif.

> **Conclusion.** La bonne réponse est la proposition B : « $]-\infty\,;\,1[ \cup ]2\,;\,m[$ ».`,
    r`**Étape 1 — Analyser le signe des facteurs fixes.**
Pour tout réel $x \in ]2\,;\,3[$, on a $x > 2 > 1$ et $x > 2 > -2$. Donc
$$x - 1 > 0 \qquad \text{et} \qquad x + 2 > 0.$$
Le produit $(x - m)(x - 1)(x + 2)$ a donc le même signe que le seul facteur $x - m$.

**Étape 2 — Traduire la condition.**
Le produit est strictement positif sur $]2\,;\,3[$ si et seulement si $x - m > 0$, c'est-à-dire $x > m$, pour tout réel $x \in ]2\,;\,3[$. Les réels de cet intervalle sont arbitrairement proches de $2$ par valeurs supérieures, donc la condition équivaut à $m \le 2$.

**Étape 3 — Vérifier la borne.**
Pour $m = 2$, le produit vaut $(x - 2)(x - 1)(x + 2)$ ; sur $]2\,;\,3[$, les trois facteurs sont strictement positifs, donc le produit est strictement positif : $m = 2$ convient. Pour $m > 2$, en choisissant $x \in ]2\,;\,\min(m\,;\,3)[$, le facteur $x - m$ est négatif et le produit aussi. Le plus grand réel $m$ est donc $2$.

> **Conclusion.** Le plus grand réel $m$ est $m = \boxed{2}$.`,
    r`**Étape 1 — Étudier le signe de chaque facteur sur $]1\,;\,2[$.**
Soit $x \in ]1\,;\,2[$ et $m > 3$. Alors :
- $x - 1 > 0$ ;
- $x - 2 < 0$ ;
- $x - m < 0$, car $x < 2 < 3 < m$.

**Étape 2 — Appliquer la règle des signes.**
Le produit comporte un seul facteur strictement positif et deux facteurs strictement négatifs :
$$(x - 1)(x - 2)(x - m) = (+) \times (-) \times (-) > 0.$$

**Étape 3 — Vérifier avec le tableau de signes.**
Les zéros du produit sont $1$, $2$ et $m$, avec $1 < 2 < m$. Le coefficient de chaque facteur est $1 > 0$, donc le produit est positif sur $]1\,;\,2[$ et négatif sur $]2\,;\,m[$ : le résultat est cohérent.

> **Conclusion.** La réponse est « oui ».`,
    r`**Étape 1 — Vérifier A et B à l'aide des zéros.**
Le produit $P_m(x) = (x - 1)(x - m)(x + 2)$ a pour coefficient $1 > 0$ et pour zéros $-2$, $1$ et $m$. Son signe alterne à chaque zéro et il est positif à droite du plus grand zéro.
- A : si $m > 1$, les zéros rangés sont $-2$, $1$, $m$. Le produit est négatif sur $]-\infty\,;\,-2[ \cup ]1\,;\,m[$, donc $P_m(x) \le 0$ sur $]-\infty\,;\,-2] \cup [1\,;\,m]$. Vraie.
- B : si $-2 < m < 1$, les zéros rangés sont $-2$, $m$, $1$. Le produit est négatif sur $]-\infty\,;\,-2[ \cup ]m\,;\,1[$, donc $P_m(x) \le 0$ sur $]-\infty\,;\,-2] \cup [m\,;\,1]$. Vraie.

**Étape 2 — Vérifier C.**
Si $m < -2$, les zéros rangés sont $m$, $-2$, $1$. Le produit est positif sur $]m\,;\,-2[$ et sur $]1\,;\,+\infty[$, donc $P_m(x) \ge 0$ sur $[m\,;\,-2] \cup [1\,;\,+\infty[$. Vraie.

**Étape 3 — Éliminer D.**
On a $P_m(0) = (0 - 1)(0 - m)(0 + 2) = (-1) \times (-m) \times 2 = 2m$, et non $-2m$. D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Si $m > 1$, alors $P_m(x) \le 0$ a pour ensemble de solutions $]-\infty\,;\,-2] \cup [1\,;\,m]$. », la proposition B : « Si $-2 < m < 1$, alors $P_m(x) \le 0$ a pour ensemble de solutions $]-\infty\,;\,-2] \cup [m\,;\,1]$. » et la proposition C : « Si $m < -2$, alors $P_m(x) \ge 0$ a pour ensemble de solutions $[m\,;\,-2] \cup [1\,;\,+\infty[$. ».`,
    r`**Étape 1 — Identifier les zéros et le signe du produit.**
Le produit $(x + 2)(x - m)(x - 3)$ a pour coefficient $1 > 0$ et pour zéros $-2$, $m$ et $3$. Pour que son signe soit négatif à l'extérieur d'un intervalle fermé dont $3$ est la borne supérieure, il faut que $m$ soit compris entre $-2$ et $3$. Dans ce cas, les zéros rangés sont $-2$, $m$, $3$ et le produit est négatif sur $]-\infty\,;\,-2[ \cup ]m\,;\,3[$.

**Étape 2 — Comparer avec l'ensemble imposé.**
On en déduit que l'ensemble des solutions de $(x + 2)(x - m)(x - 3) \le 0$ est
$$]-\infty\,;\,-2] \cup [m\,;\,3].$$
L'énoncé impose que cet ensemble soit $]-\infty\,;\,-2] \cup [1\,;\,3]$. On identifie donc $m = 1$, qui vérifie bien $-2 < 1 < 3$.

**Étape 3 — Vérifier.**
Pour $m = 1$, le produit est $(x + 2)(x - 1)(x - 3)$. Il est négatif sur $]-\infty\,;\,-2[ \cup ]1\,;\,3[$ et nul en $-2$, $1$ et $3$, donc l'inéquation $(x + 2)(x - 1)(x - 3) \le 0$ a bien pour ensemble de solutions $]-\infty\,;\,-2] \cup [1\,;\,3]$.

> **Conclusion.** La valeur cherchée est $m = \boxed{1}$.`,
  ],
  "2nde-equations-p6-s4": [
    r`**Étape 1 — Étudier le signe d'un carré.**
Pour tout réel $x$, le nombre $x - 2$ est réel, donc son carré est positif ou nul :
$$(x - 2)^2 \ge 0.$$
De plus, $(x - 2)^2 = 0 \iff x - 2 = 0 \iff x = 2$.

**Étape 2 — Identifier la bonne réponse.**
Le carré est donc positif ou nul pour tout réel $x$, ce qui correspond à la proposition A. La proposition B est fausse en $x = 2$, où le carré vaut $0$ ; C est fausse car $(x - 2)^2$ ne change pas de signe en $2$ ; D est fausse car un carré n'est jamais strictement négatif.

**Étape 3 — Vérifier sur un exemple.**
Pour $x = 0$, $(0 - 2)^2 = 4 > 0$ ; pour $x = 2$, $(2 - 2)^2 = 0$. On obtient bien un nombre positif ou nul dans les deux cas.

> **Conclusion.** La bonne réponse est la proposition A : « positif ou nul ».`,
    r`**Étape 1 — Poser l'équation.**
Le carré $(x - 3)^2$ s'annule lorsque
$$(x - 3)^2 = 0.$$

**Étape 2 — Résoudre.**
Un carré est nul si et seulement si son contenu est nul :
$$(x - 3)^2 = 0 \iff x - 3 = 0 \iff x = 3.$$
La valeur $3$ est la seule solution, car le carré est strictement positif pour tout $x \ne 3$.

**Étape 3 — Vérifier.**
En remplaçant : $(3 - 3)^2 = 0^2 = 0$. Pour $x = 4$ par exemple, $(4 - 3)^2 = 1 > 0$, donc $4$ n'est pas solution.

> **Conclusion.** La valeur cherchée est $x = \boxed{3}$.`,
    r`**Étape 1 — Chercher les valeurs qui annulent le carré.**
On a
$$(x + 1)^2 = 0 \iff x + 1 = 0 \iff x = -1.$$
Le carré s'annule donc en $x = -1$, et il est strictement positif pour tout réel $x \ne -1$.

**Étape 2 — Répondre à la question posée.**
La question demande si $(x + 1)^2$ est strictement positif pour tout réel $x$. Or, pour $x = -1$, le carré vaut $0$, qui n'est pas strictement positif.

**Étape 3 — Conclure.**
Il existe donc au moins un réel $x$ pour lequel le carré n'est pas strictement positif : la réponse est non.

> **Conclusion.** La réponse est « non ».`,
    r`**Étape 1 — Déterminer les zéros et le signe des facteurs.**
- $(x - 2)^2$ est positif ou nul pour tout réel $x$, et nul seulement en $x = 2$.
- $x + 1$ s'annule en $-1$, avec coefficient $a = 1 > 0$ : il est négatif sur $]-\infty\,;\,-1[$ et positif sur $]-1\,;\,+\infty[$.

**Étape 2 — Dresser le tableau de signes de $P$.**
- sur $]-\infty\,;\,-1[$ : $(+) \times (-) = -$ ;
- en $-1$ : $P(-1) = 0$ ;
- sur $]-1\,;\,2[$ : $(+) \times (+) = +$ ;
- en $2$ : $P(2) = 0$ ;
- sur $]2\,;\,+\infty[$ : $(+) \times (+) = +$.

**Étape 3 — Vérifier les propositions.**
- A : $P(-1) = 0$ et $P(2) = 0$. Vraie.
- B : pour $x \ge -1$, on a $x + 1 \ge 0$ et $(x - 2)^2 \ge 0$, donc $P(x) \ge 0$. Vraie.
- C : pour $x < -1$, $(x - 2)^2 > 0$ et $x + 1 < 0$, donc $P(x) < 0$. Vraie.
- D : en $x = 2$, $P(2) = 0$ et non strictement positif. D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $P$ s'annule en $-1$ et en $2$. », la proposition B : « $P(x) \ge 0$ pour tout réel $x \ge -1$. » et la proposition C : « $P(x) < 0$ pour tout réel $x < -1$. ».`,
    r`**Étape 1 — Étudier le signe de chaque facteur.**
- $(x - 1)^2$ est positif ou nul pour tout réel $x$, et nul seulement en $x = 1$ : son signe ne change pas en $1$.
- $x + 3$ s'annule en $-3$, coefficient $a = 1 > 0$ : signe $-$ avant $-3$, signe $+$ après.

**Étape 2 — Remplir la ligne du produit.**
- sur $]-\infty\,;\,-3[$ : $(+) \times (-) = -$ ;
- en $-3$ : le produit s'annule ;
- sur $]-3\,;\,1[$ : $(+) \times (+) = +$ ;
- en $1$ : $(x - 1)^2 = 0$, donc le produit s'annule ;
- sur $]1\,;\,+\infty[$ : $(+) \times (+) = +$.

**Étape 3 — Identifier la bonne réponse.**
Le produit est négatif sur $]-\infty\,;\,-3[$, nul en $-3$, positif sur $]-3\,;\,1[ \cup ]1\,;\,+\infty[$, nul en $1$. Cela correspond à la proposition D. La proposition A oublie le zéro $1$, B et C se comportent comme si $(x - 1)^2$ changeait de signe en $1$.

> **Conclusion.** La bonne réponse est la proposition D : « négatif sur $]-\infty\,;\,-3[$, nul en $-3$, positif sur $]-3\,;\,1[ \cup ]1\,;\,+\infty[$, nul en $1$ ».`,
    r`**Étape 1 — Poser l'équation.**
Le carré $(2x - 5)^2$ s'annule lorsque
$$(2x - 5)^2 = 0.$$

**Étape 2 — Résoudre.**
Un carré est nul si et seulement si son contenu est nul :
$$(2x - 5)^2 = 0 \iff 2x - 5 = 0 \iff 2x = 5 \iff x = \frac{5}{2} = 2{,}5.$$

**Étape 3 — Vérifier.**
En remplaçant : $2 \times 2{,}5 - 5 = 5 - 5 = 0$, donc $(2 \times 2{,}5 - 5)^2 = 0$. Pour toute autre valeur de $x$, le contenu $2x - 5$ est non nul et son carré est strictement positif : $2{,}5$ est bien la seule solution.

> **Conclusion.** La valeur cherchée est $x = \boxed{2{,}5}$.`,
    r`**Étape 1 — Étudier le signe de chaque facteur.**
- $(x - 1)^2$ est positif ou nul pour tout réel $x$, et nul seulement en $x = 1$.
- $x + 2$ s'annule en $-2$, coefficient $a = 1 > 0$ : signe $-$ avant $-2$, signe $+$ après.

**Étape 2 — Résoudre l'inéquation stricte.**
Pour que le produit $(x - 1)^2(x + 2)$ soit strictement positif, il faut que les deux facteurs soient strictement positifs, car un produit de facteurs positifs ou nuls est strictement positif si et seulement si tous les facteurs sont strictement positifs. Ainsi :
$$(x - 1)^2 > 0 \iff x \ne 1, \qquad x + 2 > 0 \iff x > -2.$$

**Étape 3 — Identifier la bonne réponse.**
L'ensemble des solutions est donc $]-2\,;\,1[ \cup ]1\,;\,+\infty[$, ce qui correspond à la proposition B. La proposition A oublie d'exclure $x = 1$, C oublie la partie $x > 1$ et D prend le mauvais côté de $-2$.

> **Conclusion.** La bonne réponse est la proposition B : « $]-2\,;\,1[ \cup ]1\,;\,+\infty[$ ».`,
    r`**Étape 1 — Remplacer $x$ par $-1$ dans le produit.**
Pour $x = -1$,
$$(x - 2)^2(x + 3) = (-1 - 2)^2 \times (-1 + 3) = (-3)^2 \times 2.$$

**Étape 2 — Calculer.**
On a $(-3)^2 = 9$, puis $9 \times 2 = 18$. Le produit vaut donc $18$, qui est strictement positif.

**Étape 3 — Vérifier avec le tableau de signes.**
Le produit s'annule en $-3$ et en $2$. Le réel $-1$ est compris entre $-3$ et $2$ : sur $]-3\,;\,2[$, le carré $(x - 2)^2$ est strictement positif (car $x \ne 2$) et $x + 3$ est strictement positif, donc le produit est strictement positif. Il n'est donc pas strictement négatif en $x = -1$.

> **Conclusion.** La réponse est « non ».`,
    r`**Étape 1 — Déterminer les zéros et le signe des facteurs.**
- $(x + 3)^2$ est positif ou nul pour tout réel $x$, et nul seulement en $x = -3$.
- $x - 2$ s'annule en $2$, coefficient $a = 1 > 0$ : signe $-$ avant $2$, signe $+$ après.

**Étape 2 — Dresser le tableau de signes de $P$.**
- sur $]-\infty\,;\,-3[$ : $(+) \times (-) = -$ ;
- en $-3$ : $P(-3) = 0$ ;
- sur $]-3\,;\,2[$ : $(+) \times (-) = -$ ;
- en $2$ : $P(2) = 0$ ;
- sur $]2\,;\,+\infty[$ : $(+) \times (+) = +$.

**Étape 3 — Vérifier les propositions.**
- A : $P(-3) = 0$ et $P(2) = 0$. Vraie.
- B : pour $x \le 2$, on a $(x + 3)^2 \ge 0$ et $x - 2 \le 0$, donc $P(x) \le 0$. Vraie.
- C : sur $]-\infty\,;\,-3[ \cup ]-3\,;\,2[$, le carré est strictement positif et $x - 2 < 0$, donc $P(x) < 0$. Vraie.
- D : sur $]-\infty\,;\,-3[$, le produit est négatif, donc D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $P$ s'annule en $-3$ et en $2$. », la proposition B : « $P(x) \le 0$ pour tout réel $x \le 2$. » et la proposition C : « $P(x) < 0$ sur $]-\infty\,;\,-3[ \cup ]-3\,;\,2[$. ».`,
    r`**Étape 1 — Déterminer le signe du produit.**
Le carré $(x - 3)^2$ est strictement positif pour tout réel $x \ne 3$, et nul en $x = 3$. Le facteur $x + 1$ est strictement positif pour $x > -1$. Ainsi :
$$(x - 3)^2(x + 1) > 0 \iff x > -1 \quad \text{et} \quad x \ne 3.$$
L'ensemble des solutions est donc $]-1\,;\,3[ \cup ]3\,;\,+\infty[$.

**Étape 2 — Chercher le plus petit entier solution.**
Les entiers solutions sont $0$, $1$, $2$, puis $4$, $5$, etc. Le plus petit d'entre eux est $0$.

**Étape 3 — Vérifier.**
Pour $x = 0$ : $(0 - 3)^2(0 + 1) = 9 \times 1 = 9 > 0$, donc $0$ convient. Pour $x = -1$, le produit vaut $0$ et ne convient pas ; pour $x \le -2$, le produit est négatif. Le plus petit entier solution est bien $0$.

> **Conclusion.** Le plus petit entier solution est $\boxed{0}$.`,
    r`**Étape 1 — Analyser le signe du carré pour $x < 1$.**
Pour tout réel $x < 1$, on a $x < 1 < 2$, donc $x \ne 2$ et
$$(x - 2)^2 > 0.$$
Le produit $(x - 2)^2(x - m)$ a donc, pour $x < 1$, le même signe que le facteur $x - m$.

**Étape 2 — Traduire la condition.**
Le produit est strictement négatif pour tout réel $x < 1$ si et seulement si $x - m < 0$, c'est-à-dire $x < m$, pour tout $x < 1$. Les réels $x < 1$ sont arbitrairement proches de $1$ par valeurs inférieures, donc cette condition équivaut à $m \ge 1$.

**Étape 3 — Vérifier la borne et conclure.**
Pour $m = 1$, le produit vaut $(x - 2)^2(x - 1)$ : si $x < 1$, alors $x - 1 < 0$ et $(x - 2)^2 > 0$, donc le produit est strictement négatif : $m = 1$ convient. Pour $m < 1$, en choisissant $x \in ]m\,;\,1[$, on a $x - m > 0$ et le produit est positif : la condition échoue. Le plus petit réel $m$ est donc $1$.

> **Conclusion.** Le plus petit réel $m$ est $m = \boxed{1}$.`,
    r`**Étape 1 — Étudier le signe du carré.**
Pour tout réel $x$, $(x + 1)^2 \ge 0$, et $(x + 1)^2 = 0$ seulement en $x = -1$. Le carré ne change donc pas le signe du produit : celui-ci est donné par le facteur $x - 2$, sauf en $x = -1$ où le produit s'annule.

**Étape 2 — Résoudre l'inéquation.**
- Si $x \le 2$, alors $x - 2 \le 0$ et $(x + 1)^2 \ge 0$, donc $(x + 1)^2(x - 2) \le 0$.
- Si $x > 2$, alors $x - 2 > 0$ et $(x + 1)^2 > 0$, donc le produit est strictement positif.
L'ensemble des solutions est donc $]-\infty\,;\,2]$.

**Étape 3 — Identifier la bonne réponse.**
Cela correspond à la proposition C. La proposition A est l'intervalle entre les deux zéros (où le produit est négatif, mais pas nul en $-1$ seulement), B est l'extérieur où le produit est positif, et D exclut à tort le zéro $2$.

> **Conclusion.** La bonne réponse est la proposition C : « $]-\infty\,;\,2]$ ».`,
    r`**Étape 1 — Chercher la valeur interdite du carré.**
On a
$$(2x - 1)^2 = 0 \iff 2x - 1 = 0 \iff x = \frac{1}{2}.$$
Le carré est strictement positif pour tout $x \ne \dfrac{1}{2}$.

**Étape 2 — Tester $x = \dfrac{1}{2}$, qui appartient à $]-4\,;\,+\infty[$.**
Pour $x = \dfrac{1}{2}$,
$$(2x - 1)^2(x + 4) = 0 \times \frac{9}{2} = 0.$$
Le produit n'est donc pas strictement positif en cette valeur, bien que $\dfrac{1}{2} > -4$.

**Étape 3 — Conclure.**
L'affirmation « strictement positif pour tout réel $x > -4$ » est fausse : il existe un contre-exemple, $x = \dfrac{1}{2}$. La réponse est non.

> **Conclusion.** La réponse est « non ».`,
    r`**Étape 1 — Étudier le signe de chaque facteur.**
- $(x - 1)^3$ a le même signe que $x - 1$ : négatif avant $1$, nul en $1$, positif après $1$.
- $x + 2$ s'annule en $-2$, coefficient $a = 1 > 0$ : négatif avant $-2$, positif après $-2$.
Les zéros du produit sont donc $-2$ et $1$.

**Étape 2 — Multiplier les signes.**
- sur $]-\infty\,;\,-2[$ : $(-) \times (-) = +$ ;
- sur $]-2\,;\,1[$ : $(-) \times (+) = -$ ;
- sur $]1\,;\,+\infty[$ : $(+) \times (+) = +$.

**Étape 3 — Vérifier les propositions.**
- A : les zéros sont $-2$ et $1$. Vraie.
- B : $P(x) > 0$ sur $]-\infty\,;\,-2[ \cup ]1\,;\,+\infty[$. Vraie.
- C : $P(x) < 0$ sur $]-2\,;\,1[$. Vraie.
- D : sur $]-2\,;\,1[$, le produit est négatif et non positif. D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $P$ s'annule en $-2$ et en $1$. », la proposition B : « $P(x) > 0$ sur $]-\infty\,;\,-2[ \cup ]1\,;\,+\infty[$. » et la proposition C : « $P(x) < 0$ sur $]-2\,;\,1[$. ».`,
    r`**Étape 1 — Déterminer le signe du produit.**
Le carré $(x + 2)^2$ est strictement positif pour tout réel $x \ne -2$, et nul en $x = -2$. Le facteur $x - 5$ est strictement négatif pour $x < 5$. Ainsi :
$$(x + 2)^2(x - 5) < 0 \iff x < 5 \quad \text{et} \quad x \ne -2.$$
L'ensemble des solutions est donc $]-\infty\,;\,-2[ \cup ]-2\,;\,5[$.

**Étape 2 — Chercher le plus grand entier solution.**
Les entiers strictement inférieurs à $5$, différents de $-2$, sont $\dots, -4, -3, -1, 0, 1, 2, 3, 4$. Le plus grand d'entre eux est $4$.

**Étape 3 — Vérifier.**
Pour $x = 4$ : $(4 + 2)^2(4 - 5) = 36 \times (-1) = -36 < 0$, donc $4$ convient. Pour $x = 5$, le produit vaut $0$ et ne convient pas : aucun entier plus grand ne convient.

> **Conclusion.** Le plus grand entier solution est $\boxed{4}$.`,
    r`**Étape 1 — Simplifier la condition grâce au signe de $x + 1$.**
Pour tout réel $x > -1$, on a $x + 1 > 0$. Le produit $(x - m)^2(x + 1)$ est donc strictement positif si et seulement si $(x - m)^2 > 0$, c'est-à-dire $x \ne m$.

**Étape 2 — Traduire la condition sur $m$.**
Il faut donc que $m$ n'appartienne pas à l'intervalle $]-1\,;\,+\infty[$, c'est-à-dire
$$m \le -1.$$
En effet, si $m > -1$, alors $x = m \in ]-1\,;\,+\infty[$ annule le produit.

**Étape 3 — Identifier la bonne réponse.**
La condition est $m \le -1$, ce qui correspond à la proposition C. La proposition A est fausse pour $m = 0$, B est fausse pour $m = 0$, et D est trop restrictive car $m = -1$ convient aussi : si $m = -1$, alors $x \ne m$ pour tout $x > -1$.

> **Conclusion.** La bonne réponse est la proposition C : « $m \le -1$ ».`,
    r`**Étape 1 — Analyser le signe du facteur $x - 1$.**
Pour tout réel $x > 1$, on a $x - 1 > 0$. Le produit $(x - m)^2(x - 1)$ est donc strictement positif si et seulement si $(x - m)^2 > 0$, c'est-à-dire $x \ne m$.

**Étape 2 — Traduire la condition.**
Il faut donc que $x \ne m$ pour tout réel $x > 1$, ce qui signifie que $m$ n'appartient pas à l'intervalle $]1\,;\,+\infty[$. Autrement dit,
$$m \le 1.$$
L'ensemble des réels $m$ qui conviennent est $]-\infty\,;\,1]$.

**Étape 3 — Lire le plus grand réel et vérifier.**
Le plus grand réel de cet ensemble est $1$. Pour $m = 1$, le produit vaut $(x - 1)^2(x - 1) = (x - 1)^3$, strictement positif pour tout $x > 1$. Si $m > 1$, en prenant $x = m > 1$, le produit s'annule et la condition échoue.

> **Conclusion.** Le plus grand réel $m$ est $m = \boxed{1}$.`,
    r`**Étape 1 — Étudier les facteurs pour $x < 2$.**
Soit $x < 2$ et $m > 2$. Alors :
- $x - 2 < 0$ ;
- $x - m < 0$, donc $(x - m)^2 > 0$ puisque $x \ne m$ (en effet $x < 2 < m$).

**Étape 2 — Appliquer la règle des signes.**
Le carré est strictement positif et le facteur $x - 2$ est strictement négatif, donc
$$(x - m)^2(x - 2) < 0.$$
Le produit est bien strictement négatif pour tout réel $x < 2$.

**Étape 3 — Vérifier avec le tableau de signes.**
Les zéros du produit sont $m$ et $2$, avec $2 < m$. Le carré $(x - m)^2$ ne change pas de signe en $m$ ; le produit a donc le signe de $x - 2$ : négatif sur $]-\infty\,;\,2[$, nul en $2$, positif sur $]2\,;\,m[ \cup ]m\,;\,+\infty[$.

> **Conclusion.** La réponse est « oui ».`,
    r`**Étape 1 — Vérifier A.**
Si $m > 1$ et $x \ge m$, alors $x - m \ge 0$ et, comme $x \ge m > 1$, on a $x - 1 > 0$, donc $(x - 1)^2 > 0$. Le produit de $(x - 1)^2$ par $x - m \ge 0$ est positif ou nul : $P_m(x) \ge 0$. Vraie.

**Étape 2 — Vérifier B et C.**
- B : si $m < 1$ et $x \le m$, alors $x - m \le 0$ et $x - 1 \le m - 1 < 0$, donc $(x - 1)^2 > 0$. Le produit est négatif ou nul : $P_m(x) \le 0$. Vraie.
- C : si $m = 1$, alors $P_m(x) = (x - 1)^2(x - 1) = (x - 1)^3$. Pour $x > 1$, on a $x - 1 > 0$, donc $(x - 1)^3 > 0$. Vraie.

**Étape 3 — Éliminer D.**
On a $P_m(x) < 0$ si et seulement si $x < m$ et $x \ne 1$. Par exemple, pour $m = 2$ et $x = 1$, on a $x < m$ mais $P_2(1) = 0$. L'équivalence annoncée pour tout $m$ est donc fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Si $m > 1$, alors $P_m(x) \ge 0$ pour tout réel $x \ge m$. », la proposition B : « Si $m < 1$, alors $P_m(x) \le 0$ pour tout réel $x \le m$. » et la proposition C : « Si $m = 1$, alors $P_m(x) = (x - 1)^3$ et $P_m(x) > 0$ pour tout réel $x > 1$. ».`,
    r`**Étape 1 — Analyser le signe du produit.**
Le carré $(x - m)^2$ est strictement positif pour tout $x \ne m$, et nul en $x = m$. Le facteur $x - 2$ est strictement négatif pour $x < 2$. Ainsi :
$$(x - m)^2(x - 2) < 0 \iff x < 2 \quad \text{et} \quad x \ne m.$$

**Étape 2 — Discuter selon la position de $m$ par rapport à $2$.**
- Si $m < 2$, alors $m$ appartient à l'intervalle $]-\infty\,;\,2[$ et doit être exclu : l'ensemble des solutions est $]-\infty\,;\,m[ \cup ]m\,;\,2[$.
- Si $m \ge 2$, alors tout réel $x < 2$ vérifie $x \ne m$ : l'ensemble des solutions est exactement $]-\infty\,;\,2[$.

**Étape 3 — Conclure.**
Les réels $m$ pour lesquels l'ensemble des solutions est $]-\infty\,;\,2[$ sont ceux tels que $m \ge 2$. Le plus petit d'entre eux est $2$. Pour $m = 2$, le produit vaut d'ailleurs $(x - 2)^3$, strictement négatif pour $x < 2$.

> **Conclusion.** Le plus petit réel $m$ est $m = \boxed{2}$.`,
  ],
  "2nde-equations-p7-s0": [
    r`**Étape 1 — Rappeler la méthode générale.**
Pour résoudre une inéquation produit ou quotient : 1) tout ramener dans un même membre pour comparer à $0$ ; 2) factoriser le membre obtenu ; 3) déterminer les valeurs interdites et les valeurs qui annulent ; 4) construire le tableau de signes ; 5) lire l'ensemble des solutions.

**Étape 2 — Identifier le premier temps.**
Avant de pouvoir étudier le signe d'un produit, il faut que l'inéquation soit de la forme « produit comparé à $0$ ». On commence donc par tout ramener dans un même membre et par factoriser.

**Étape 3 — Éliminer les autres propositions.**
A développe et transforme le produit en somme, ce qui fait perdre la forme factorisée utile pour le tableau de signes. C est interdit sans connaître le signe du facteur. D ne donne le signe qu'en un seul point. La bonne réponse est B.

> **Conclusion.** La bonne réponse est la proposition B : « Tout ramener dans un même membre pour comparer à $0$, puis factoriser. ».`,
    r`**Étape 1 — Étudier le signe du produit.**
Le produit $(x - 1)(x + 3)$ s'annule en $x = 1$ et $x = -3$. Son coefficient de plus haut degré vaut $1 > 0$ : il est positif à l'extérieur des zéros et négatif entre eux. Donc
$$(x - 1)(x + 3) \ge 0 \iff x \in ]-\infty\,;\,-3] \cup [1\,;\,+\infty[.$$

**Étape 2 — Compter les entiers dans $[-5\,;\,5]$.**
Dans $[-5\,;\,-3]$ : $-5$, $-4$, $-3$, soit $3$ entiers. Dans $[1\,;\,5]$ : $1$, $2$, $3$, $4$, $5$, soit $5$ entiers.

**Étape 3 — Additionner.**
$3 + 5 = 8$ : il y a $8$ entiers relatifs solutions dans $[-5\,;\,5]$.

> **Conclusion.** Il y a $\boxed{8}$ entiers relatifs solutions dans $[-5\,;\,5]$.`,
    r`**Étape 1 — Remplacer $x$ par $-3$.**
$$(x - 1)(x + 3) \text{ en } x = -3 \text{ vaut } (-3 - 1)(-3 + 3) = (-4) \times 0 = 0.$$

**Étape 2 — Confronter au sens de l'inégalité.**
L'inéquation est stricte : $(x - 1)(x + 3) > 0$ exige un produit strictement positif. Or le produit vaut exactement $0$ en $x = -3$ (car le facteur $x + 3$ s'annule).

**Étape 3 — Conclure.**
$-3$ est la borne de l'intervalle de solutions, exclue pour une inégalité stricte : $S$ contient $-3$ uniquement pour $\ge 0$. Donc $x = -3$ n'est pas solution : la réponse est non.

> **Conclusion.** La réponse est « non ».`,
    r`**Étape 1 — Justifier A, B et C.**
La méthode générale impose de ramener tout dans un même membre pour comparer à $0$ (A), de factoriser (B) et de dresser un tableau de signes (C). Ces trois affirmations sont vraies.

**Étape 2 — Réfuter D.**
Pour une inéquation **stricte** ($> 0$ ou $< 0$), les valeurs qui annulent le produit donnent un produit nul, qui ne vérifie pas l'inégalité stricte : elles sont exclues (crochets ouverts). D est fausse. Ces valeurs sont incluses seulement pour $\ge 0$ ou $\le 0$.

**Étape 3 — Conclure.**
Les affirmations correctes sont A, B et C.

> **Conclusion.** Les bonnes réponses sont les propositions A : « On ramène tout dans un même membre pour comparer à $0$. », B : « On factorise le membre obtenu. » et C : « On construit un tableau de signes. ».`,
    r`**Étape 1 — Annuler chaque facteur.**
Un produit de facteurs est nul si et seulement si l'un des facteurs est nul :
$$2x - 1 = 0 \iff x = \frac{1}{2} \qquad \text{et} \qquad 3 - x = 0 \iff x = 3.$$

**Étape 2 — Comparer les deux valeurs.**
Les valeurs qui annulent le produit sont donc $\frac{1}{2}$ et $3$. On a $\frac{1}{2} < 3$.

**Étape 3 — Conclure.**
La plus grande de ces deux valeurs est $3$.

> **Conclusion.** La plus grande valeur qui annule le produit est $x = \boxed{3}$.`,
    r`**Étape 1 — Déterminer les zéros.**
$$2x - 1 = 0 \iff x = \frac{1}{2}, \qquad 3 - x = 0 \iff x = 3.$$
Le produit s'annule en $\frac{1}{2}$ et en $3$.

**Étape 2 — Dresser le tableau de signes.**
Le coefficient de plus haut degré est $2 \times (-1) = -2 < 0$ : le produit est négatif à l'extérieur des zéros et positif entre eux. On obtient donc :
- $(2x - 1)(3 - x) < 0$ sur $]-\infty\,;\,\frac{1}{2}[$ et sur $]3\,;\,+\infty[$ ;
- produit positif sur $]\frac{1}{2}\,;\,3[$ ; produit nul en $\frac{1}{2}$ et en $3$.

**Étape 3 — Lire les solutions.**
L'inégalité est stricte : les zéros sont exclus. Donc $S = ]-\infty\,;\,\frac{1}{2}[ \cup ]3\,;\,+\infty[$. La bonne réponse est B. (Vérification rapide : en $x = 0$, le produit vaut $-3 < 0$ et $0$ est bien dans $S$.)

> **Conclusion.** La bonne réponse est la proposition B : « $S = \left]-\infty\,;\,\dfrac{1}{2}\right[ \cup ]3\,;\,+\infty[$ ».`,
    r`**Étape 1 — Utiliser l'ensemble des solutions.**
D'après le tableau de signes, $(2x - 1)(3 - x) < 0 \iff x < \frac{1}{2}$ ou $x > 3$. Donc
$$S = ]-\infty\,;\,1/2[ \cup ]3\,;\,+\infty[.$$

**Étape 2 — Sélectionner les entiers de $[-2\,;\,5]$.**
Pour $x < \frac{1}{2}$ dans $[-2\,;\,5]$ : $-2$, $-1$, $0$, soit $3$ entiers (car $1 > \frac{1}{2}$). Pour $x > 3$ dans $[-2\,;\,5]$ : $4$, $5$, soit $2$ entiers.

**Étape 3 — Additionner.**
$3 + 2 = 5$ : il y a $5$ entiers relatifs solutions dans $[-2\,;\,5]$.

> **Conclusion.** Il y a $\boxed{5}$ entiers relatifs solutions dans $[-2\,;\,5]$.`,
    r`**Étape 1 — Dresser le tableau de signes.**
Le produit $(x - 1)(x - 3)$ s'annule en $1$ et $3$. Son coefficient de plus haut degré est $1 > 0$ : il est positif à l'extérieur des zéros et négatif entre eux.

**Étape 2 — Lire l'inéquation $\le 0$.**
Le produit est négatif sur $]1\,;\,3[$ et nul en $1$ et $3$. L'inégalité étant large, les zéros sont inclus : $S = [1\,;\,3]$.

**Étape 3 — Conclure.**
L'ensemble des solutions est bien l'intervalle fermé $[1\,;\,3]$ : la réponse est oui.

> **Conclusion.** La réponse est « oui ».`,
    r`**Étape 1 — Justifier A et B.**
Un produit s'annule si l'un de ses facteurs est nul : $x - 1 = 0 \iff x = 1$ et $x - 3 = 0 \iff x = 3$. A est vraie. Le coefficient de plus haut degré vaut $1 > 0$ : le produit est négatif entre les zéros $1$ et $3$, et nul en $1$ et $3$. B est vraie.

**Étape 2 — Justifier C et réfuter D.**
L'inéquation est $\le 0$ : on garde la zone négative **et** les zéros, d'où $S = [1\,;\,3]$ : C est vraie. D décrit la zone positive extérieure, qui est la solution de $(x - 1)(x - 3) \ge 0$, pas de $\le 0$. D est fausse.

**Étape 3 — Conclure.**
Les bonnes réponses sont A, B et C.

> **Conclusion.** Les bonnes réponses sont les propositions A : « Les valeurs qui annulent le produit sont $1$ et $3$. », B : « Le produit est négatif ou nul entre $1$ et $3$. » et C : « L'ensemble des solutions est $S = [1\,;\,3]$. ».`,
    r`**Étape 1 — Ramener tout à zéro et factoriser.**
$$x^2 \le 16 \iff x^2 - 16 \le 0 \iff (x - 4)(x + 4) \le 0.$$

**Étape 2 — Résoudre l'inéquation produit.**
Le produit s'annule en $-4$ et $4$, son coefficient de plus haut degré vaut $1 > 0$ : il est négatif ou nul entre les zéros. Donc
$$x^2 \le 16 \iff x \in [-4\,;\,4].$$

**Étape 3 — Chercher le plus grand entier.**
Les entiers solutions sont $-4$ à $4$ inclus. Le plus grand d'entre eux est $4$.

> **Conclusion.** Le plus grand entier solution est $\boxed{4}$.`,
    r`**Étape 1 — Ramener tout dans un même membre.**
$$x^2 \ge 9 \iff x^2 - 9 \ge 0.$$

**Étape 2 — Factoriser avec une identité remarquable.**
$$x^2 - 9 = (x - 3)(x + 3), \quad \text{donc} \quad x^2 \ge 9 \iff (x - 3)(x + 3) \ge 0.$$

**Étape 3 — Lire le tableau de signes.**
Le produit s'annule en $-3$ et $3$, son coefficient de plus haut degré vaut $1 > 0$ : il est positif à l'extérieur des zéros. L'inégalité est large, donc les zéros sont inclus :
$$S = ]-\infty\,;\,-3] \cup [3\,;\,+\infty[.$$
La bonne réponse est A.

> **Conclusion.** La bonne réponse est la proposition A : « $S = ]-\infty\,;\,-3] \cup [3\,;\,+\infty[$ ».`,
    r`**Étape 1 — Résoudre l'inéquation.**
$$x^2 \le 9 \iff x^2 - 9 \le 0 \iff (x - 3)(x + 3) \le 0.$$
Le produit, de coefficient dominant $1 > 0$, est négatif ou nul entre ses zéros $-3$ et $3$ : $S = [-3\,;\,3]$.

**Étape 2 — Lister les entiers solutions.**
Les entiers compris entre $-3$ et $3$ sont : $-3$, $-2$, $-1$, $0$, $1$, $2$, $3$.

**Étape 3 — Compter.**
Il y en a $7$ (trois entiers strictement négatifs, $0$, et trois entiers strictement positifs).

> **Conclusion.** Il y a $\boxed{7}$ entiers solutions.`,
    r`**Étape 1 — Déterminer les zéros du produit.**
$$x - 1 = 0 \iff x = 1, \qquad x + 2 = 0 \iff x = -2, \qquad x - 3 = 0 \iff x = 3.$$
Les zéros sont donc $-2$, $1$ et $3$.

**Étape 2 — Dresser le tableau de signes.**
Le produit de trois facteurs du type $x - a$ a pour coefficient de plus haut degré $1 > 0$ : il est positif à droite de $3$, puis son signe alterne à chaque zéro. On obtient : $+$ sur $]-\infty\,;\,-2[$, $-$ sur $]-2\,;\,1[$, $+$ sur $]1\,;\,3[$, $-$ sur $]3\,;\,+\infty[$.

**Étape 3 — Lire l'inéquation stricte.**
On veut le produit strictement positif : on garde les zones $+$ en excluant les zéros. Donc
$$S = ]-2\,;\,1[ \cup ]3\,;\,+\infty[.$$
C'est bien l'ensemble proposé : la réponse est oui.

> **Conclusion.** La réponse est « oui ».`,
    r`**Étape 1 — Justifier A et B.**
Le produit s'annule si l'un des facteurs est nul : $x - 1 = 0$ ($x = 1$), $x + 2 = 0$ ($x = -2$), $x - 3 = 0$ ($x = 3$). A est vraie. Le tableau de signes du produit de trois facteurs $x - a$ (coefficient dominant $1 > 0$) donne $+$ sur $]-\infty\,;\,-2[$, $-$ sur $]-2\,;\,1[$, $+$ sur $]1\,;\,3[$ et $-$ sur $]3\,;\,+\infty[$. En particulier, le produit est strictement positif sur $]-2\,;\,1[$ : B est vraie.

**Étape 2 — Justifier C et réfuter D.**
Le produit est aussi strictement positif sur $]3\,;\,+\infty[$ : C est vraie. Donc $S = ]-2\,;\,1[ \cup ]3\,;\,+\infty[$. D décrit les zones où le produit est négatif, solution de l'inéquation $< 0$ : D est fausse.

**Étape 3 — Conclure.**
Les bonnes réponses sont A, B et C.

> **Conclusion.** Les bonnes réponses sont les propositions A : « Les valeurs qui annulent le produit sont $-2$, $1$ et $3$. », B : « Le produit est strictement positif sur $]-2\,;\,1[$. » et C : « Le produit est strictement positif sur $]3\,;\,+\infty[$. ».`,
    r`**Étape 1 — Utiliser l'ensemble des solutions.**
D'après le tableau de signes, $(x - 1)(x + 2)(x - 3) > 0 \iff x \in ]-2\,;\,1[ \cup ]3\,;\,+\infty[$.

**Étape 2 — Sélectionner les entiers de $[-4\,;\,4]$.**
Dans $]-2\,;\,1[$ : $-1$ et $0$, soit $2$ entiers (les bornes $-2$ et $1$ sont exclues car l'inégalité est stricte). Dans $]3\,;\,4]$ : $4$ seulement, soit $1$ entier ($3$ est exclu).

**Étape 3 — Additionner.**
$2 + 1 = 3$ : il y a $3$ entiers relatifs solutions dans $[-4\,;\,4]$.

> **Conclusion.** Il y a $\boxed{3}$ entiers relatifs solutions dans $[-4\,;\,4]$.`,
    r`**Étape 1 — Étudier le signe de chaque facteur.**
$(x - 2)^2 \ge 0$ pour tout réel $x$, et $(x - 2)^2 = 0$ seulement en $x = 2$. Pour $x \neq 2$, $(x - 2)^2 > 0$, donc le produit $(x - 2)^2(x + 1)$ a le signe de $x + 1$.

**Étape 2 — Résoudre l'inéquation $\le 0$.**
Le produit est strictement négatif quand $x \neq 2$ et $x + 1 < 0$, c'est-à-dire $x < -1$ (et $x \neq 2$, automatique ici). Il est nul quand $x + 1 = 0$ ($x = -1$) ou quand $(x - 2)^2 = 0$ ($x = 2$). En $x = 2$, le produit vaut $0 \le 0$ : $2$ est solution.

**Étape 3 — Réunir les solutions.**
$$S = ]-\infty\,;\,-1] \cup \{2\}.$$
La bonne réponse est C. (L'intervalle $[-1\,;\,2]$ contiendrait par exemple $0$, or $(0 - 2)^2 \times 1 = 4 > 0$.)

> **Conclusion.** La bonne réponse est la proposition C : « $S = ]-\infty\,;\,-1] \cup \{2\}$ ».`,
    r`**Étape 1 — Analyser le signe du carré.**
Pour tout réel $x$, un carré est positif ou nul : $(2x + 6)^2 \ge 0$. L'inéquation $(2x + 6)^2 \le 0$ demande donc un carré à la fois positif ou nul et négatif ou nul : il doit être exactement nul, c'est-à-dire $(2x + 6)^2 = 0$.

**Étape 2 — Résoudre l'équation obtenue.**
Un carré est nul si et seulement si le nombre élevé au carré est nul :
$$(2x + 6)^2 = 0 \iff 2x + 6 = 0 \iff 2x = -6 \iff x = -3.$$

**Étape 3 — Vérifier.**
En $x = -3$ : $2 \times (-3) + 6 = 0$, donc $(2 \times (-3) + 6)^2 = 0^2 = 0 \le 0$. Pour tout autre réel $x \neq -3$, $(2x + 6)^2 > 0$ et l'inégalité $\le 0$ est fausse. L'unique réel solution est donc $-3$.

> **Conclusion.** L'unique réel solution est $x = \boxed{-3}$.`,
    r`**Étape 1 — Factoriser le trinôme.**
On cherche deux réels de somme $4$ et de produit $3$ : ce sont $1$ et $3$. Donc
$$x^2 - 4x + 3 = (x - 1)(x - 3).$$

**Étape 2 — Résoudre l'inéquation produit.**
$$x^2 - 4x + 3 \le 0 \iff (x - 1)(x - 3) \le 0.$$
Le produit, de coefficient dominant $1 > 0$, est négatif ou nul entre ses zéros $1$ et $3$. L'inégalité est large : les zéros sont inclus. Donc $S = [1\,;\,3]$.

**Étape 3 — Conclure.**
L'ensemble des solutions est bien l'intervalle $[1\,;\,3]$ : la réponse est oui.

> **Conclusion.** La réponse est « oui ».`,
    r`**Étape 1 — Justifier A et B.**
Un carré est toujours positif ou nul : $(x - 2)^2 \ge 0$ pour tout réel $x$, et il est nul seulement en $x = 2$. Donc pour $x \neq 2$, $(x - 2)^2 > 0$ : A est vraie. Multiplier par un nombre strictement positif ne change pas le signe : pour $x \neq 2$, le produit $(x - 2)^2(x + 1)$ a le signe de $x + 1$. B est vraie.

**Étape 2 — Justifier C.**
Le produit est négatif lorsque $x < -1$ et $x \neq 2$ ; il est nul lorsque $x = -1$ ou $x = 2$. On garde les zones où le produit est $\le 0$ : $S = ]-\infty\,;\,-1] \cup \{2\}$. C est vraie.

**Étape 3 — Réfuter D.**
$[-1\,;\,2]$ contient par exemple $x = 0$, pour lequel $(0 - 2)^2(0 + 1) = 4 > 0$ : $0$ n'est pas solution. D est fausse.

> **Conclusion.** Les bonnes réponses sont les propositions A : « Pour tout $x \neq 2$, on a $(x - 2)^2 > 0$. », B : « Pour $x \neq 2$, le signe du produit est celui de $x + 1$. » et C : « L'ensemble des solutions est $S = ]-\infty\,;\,-1] \cup \{2\}$. ».`,
    r`**Étape 1 — Utiliser l'ensemble des solutions.**
D'après l'étude précédente, $(x - 2)^2(x + 1) \le 0 \iff x \in ]-\infty\,;\,-1] \cup \{2\}$.

**Étape 2 — Sélectionner les entiers de $[-5\,;\,5]$.**
Dans $]-\infty\,;\,-1] \cap [-5\,;\,5]$ : $-5$, $-4$, $-3$, $-2$, $-1$, soit $5$ entiers. La valeur isolée $2$ donne $1$ entier de plus.

**Étape 3 — Additionner.**
$5 + 1 = 6$ : il y a $6$ entiers relatifs solutions dans $[-5\,;\,5]$.

> **Conclusion.** Il y a $\boxed{6}$ entiers relatifs solutions dans $[-5\,;\,5]$.`,
  ],
  "2nde-equations-p7-s1": [
    r`**Étape 1 — Relier quotient et produit.**
Sur son ensemble de définition, $B(x) \neq 0$. Diviser par $B(x)$ revient à multiplier par $\frac{1}{B(x)}$, qui a le même signe que $B(x)$ (car $\frac{1}{B(x)} = \frac{B(x)}{B(x)^2}$ et $B(x)^2 > 0$). Donc $\frac{A(x)}{B(x)}$ a le même signe que $A(x)B(x)$.

**Étape 2 — Éliminer les autres propositions.**
A et B font intervenir une somme ou une différence, dont le signe n'a aucun rapport avec celui du quotient. D inverse numérateur et dénominateur : le signe du quotient $\frac{B(x)}{A(x)}$ est le même que celui de $A(x)B(x)$ aussi, mais il n'est pas défini là où $A$ s'annule, alors que le quotient de départ y est défini. La relation du cours est celle avec le produit.

**Étape 3 — Conclure.**
La bonne réponse est C.

> **Conclusion.** La bonne réponse est la proposition C : « le produit $A(x)B(x)$. ».`,
    r`**Étape 1 — Écrire la condition d'existence.**
Le quotient $\frac{x - 1}{x + 2}$ existe si et seulement si son dénominateur $x + 2$ est non nul.

**Étape 2 — Résoudre.**
$$x + 2 = 0 \iff x = -2.$$
La valeur interdite est donc $x = -2$ : l'ensemble de définition est $\mathbb{R} \setminus \{-2\}$.

**Étape 3 — Conclure.**
La valeur interdite du quotient est $-2$.

> **Conclusion.** La valeur interdite est $x = \boxed{-2}$.`,
    r`**Étape 1 — Identifier la valeur interdite.**
Le dénominateur $x + 2$ s'annule en $x = -2$ : le quotient $\frac{x - 1}{x + 2}$ n'est pas défini en $-2$.

**Étape 2 — Confronter à l'inéquation.**
Même si l'inégalité est large ($\ge 0$), une valeur interdite ne peut jamais être solution : en $x = -2$, on ne peut pas calculer le quotient (division par $0$), et le crochet correspondant reste ouvert.

**Étape 3 — Conclure.**
$x = -2$ ne peut pas être solution : la réponse est non. L'ensemble des solutions est $]-\infty\,;\,-2[ \cup [1\,;\,+\infty[$.

> **Conclusion.** La réponse est « non ».`,
    r`**Étape 1 — Justifier A et B.**
Sur son ensemble de définition, le quotient $\frac{A(x)}{B(x)}$ a le même signe que le produit $A(x)B(x)$ : A est vraie. Les valeurs interdites (dénominateur nul) sont exclues de l'ensemble de résolution, même quand l'inégalité est large ($\ge 0$ ou $\le 0$) : B est vraie.

**Étape 2 — Réfuter C et justifier D.**
Un crochet fermé en une valeur interdite sous-entendrait que cette valeur est solution, donc que le quotient y est calculable : c'est impossible. C est fausse. Un crochet fermé ne se place qu'en un zéro du numérateur (le quotient y vaut $0$, ce qui convient pour une inégalité large) : D est vraie.

**Étape 3 — Conclure.**
Les affirmations correctes sont A, B et D.

> **Conclusion.** Les bonnes réponses sont les propositions A : « Sur son ensemble de définition, le quotient a le même signe que le produit du numérateur et du dénominateur. », B : « Les valeurs interdites sont exclues même pour une inégalité large. » et D : « Un crochet fermé ne peut se trouver qu'en un zéro du numérateur. ».`,
    r`**Étape 1 — Étudier le signe du quotient.**
Valeur interdite : $x = -2$. Pour $x \neq -2$, $\frac{x - 1}{x + 2}$ a le même signe que $(x - 1)(x + 2)$, produit de coefficient dominant $1 > 0$, positif à l'extérieur des zéros $-2$ et $1$. Donc
$$\frac{x - 1}{x + 2} \ge 0 \iff x \in ]-\infty\,;\,-2[ \cup [1\,;\,+\infty[.$$

**Étape 2 — Chercher le plus petit entier strictement positif.**
Dans $[1\,;\,+\infty[$, les entiers strictement positifs sont $1, 2, 3, \ldots$ Le plus petit est $1$.

**Étape 3 — Vérifier.**
En $x = 1$ : $\frac{1 - 1}{1 + 2} = \frac{0}{3} = 0 \ge 0$. La valeur $1$ est bien solution (c'est le zéro du numérateur, donc un crochet fermé).

> **Conclusion.** Le plus petit entier strictement positif solution est $\boxed{1}$.`,
    r`**Étape 1 — Repérer la valeur interdite.**
Le dénominateur $x + 2$ s'annule en $x = -2$ : le quotient n'est pas défini en $-2$, qui est exclu de l'ensemble de résolution.

**Étape 2 — Étudier le signe.**
Pour $x \neq -2$, le quotient a le même signe que le produit $(x - 1)(x + 2)$. Ce produit s'annule en $-2$ et $1$, et son coefficient dominant est $1 > 0$ : il est négatif entre les zéros, c'est-à-dire sur $]-2\,;\,1[$.

**Étape 3 — Lire l'inéquation stricte.**
L'inégalité est stricte : les zéros sont exclus. Donc
$$S = ]-2\,;\,1[.$$
La bonne réponse est A (vérification : en $x = 0$, $\frac{-1}{2} < 0$ convient).

> **Conclusion.** La bonne réponse est la proposition A : « $S = ]-2\,;\,1[$ ».`,
    r`**Étape 1 — Déterminer l'ensemble des solutions.**
Valeur interdite : $x = -2$. Pour $x \neq -2$, le quotient a le même signe que $(x - 1)(x + 2)$, négatif entre $-2$ et $1$. L'inégalité est large : le zéro du numérateur $1$ est inclus, la valeur interdite $-2$ reste exclue. Donc
$$\frac{x - 1}{x + 2} \le 0 \iff x \in ]-2\,;\,1].$$

**Étape 2 — Sélectionner les entiers de $[-4\,;\,4]$.**
Dans $]-2\,;\,1] \cap [-4\,;\,4]$ : $-1$, $0$, $1$, soit $3$ entiers. La borne $-2$ est exclue (valeur interdite).

**Étape 3 — Conclure.**
Il y a $3$ entiers relatifs solutions dans $[-4\,;\,4]$.

> **Conclusion.** Il y a $\boxed{3}$ entiers relatifs solutions dans $[-4\,;\,4]$.`,
    r`**Étape 1 — Résoudre l'inéquation.**
Valeur interdite : $x = -2$. Pour $x \neq -2$, $\frac{x - 1}{x + 2}$ a le même signe que $(x - 1)(x + 2)$, négatif sur $]-2\,;\,1[$. L'inégalité $\le 0$ est large : on ajoute le zéro du numérateur $1$, et on continue d'exclure $-2$. Donc $S = ]-2\,;\,1]$.

**Étape 2 — Contrôler les crochets.**
En $-2$ : crochet ouvert, car c'est la valeur interdite. En $1$ : crochet fermé, car $1$ annule le numérateur et le quotient y vaut $0$ (autorisé par $\le 0$).

**Étape 3 — Conclure.**
L'ensemble des solutions est bien $]-2\,;\,1]$ : la réponse est oui.

> **Conclusion.** La réponse est « oui ».`,
    r`**Étape 1 — Justifier A et B.**
Le dénominateur $x + 2$ s'annule en $-2$ : $-2$ est la valeur interdite. A est vraie. En $x = 1$, le numérateur $x - 1$ s'annule et le dénominateur vaut $3 \neq 0$ : le quotient vaut $0$, la valeur est autorisée. B est vraie.

**Étape 2 — Justifier C et réfuter D.**
Pour $x \neq -2$, le quotient a le signe de $(x - 1)(x + 2)$, négatif entre $-2$ et $1$. Avec $\le 0$, on prend $]-2\,;\,1[$ et on ajoute le zéro du numérateur $1$, sans jamais inclure la valeur interdite $-2$ : $S = ]-2\,;\,1]$. C est vraie. D écrirait un crochet fermé en $-2$, valeur interdite : c'est faux.

**Étape 3 — Conclure.**
Les bonnes réponses sont A, B et C.

> **Conclusion.** Les bonnes réponses sont les propositions A : « La valeur interdite est $x = -2$. », B : « La valeur $x = 1$ annule le numérateur et est autorisée. » et C : « L'ensemble des solutions est $S = ]-2\,;\,1]$. ».`,
    r`**Étape 1 — Déterminer l'ensemble des solutions.**
Valeur interdite : $x = -2$. Pour $x \neq -2$, le quotient a le même signe que $(x - 1)(x + 2)$, positif à l'extérieur des zéros. L'inégalité est large : le zéro du numérateur $1$ est inclus, la valeur interdite $-2$ exclue. Donc
$$\frac{x - 1}{x + 2} \ge 0 \iff x \in ]-\infty\,;\,-2[ \cup [1\,;\,+\infty[.$$

**Étape 2 — Sélectionner les entiers de $[-4\,;\,4]$.**
Dans $]-\infty\,;\,-2[$ : $-4$ et $-3$, soit $2$ entiers ($-2$ exclu). Dans $[1\,;\,+\infty[$ : $1$, $2$, $3$, $4$, soit $4$ entiers ($1$ inclus).

**Étape 3 — Additionner.**
$2 + 4 = 6$ : il y a $6$ entiers relatifs solutions dans $[-4\,;\,4]$.

> **Conclusion.** Il y a $\boxed{6}$ entiers relatifs solutions dans $[-4\,;\,4]$.`,
    r`**Étape 1 — Repérer la valeur interdite.**
Le dénominateur $x - 2$ s'annule en $x = 2$ : la valeur $2$ est interdite et devra être exclue de l'ensemble des solutions.

**Étape 2 — Ramener tout dans le même membre.**
On ne multiplie pas par $x - 2$, dont le signe varie selon $x$. On retranche $2$ aux deux membres :
$$\frac{3x - 1}{x - 2} < 2 \iff \frac{3x - 1}{x - 2} - 2 < 0.$$

**Étape 3 — Réduire au même dénominateur.**
$$\frac{3x - 1}{x - 2} - 2 = \frac{3x - 1 - 2(x - 2)}{x - 2} = \frac{3x - 1 - 2x + 4}{x - 2} = \frac{x + 3}{x - 2}.$$
Pour $x \neq 2$, ce quotient a le signe de $(x + 3)(x - 2)$, négatif entre les zéros $-3$ et $2$. L'inégalité est stricte et $2$ est interdit :
$$S = ]-3\,;\,2[.$$
La bonne réponse est D.

> **Conclusion.** La bonne réponse est la proposition D : « $S = ]-3\,;\,2[$ ».`,
    r`**Étape 1 — Utiliser l'ensemble des solutions.**
D'après la résolution de l'inéquation, $\frac{3x - 1}{x - 2} < 2 \iff x \in ]-3\,;\,2[$. La valeur $2$ est la valeur interdite et $-3$ la borne due au zéro du numérateur de la forme réduite.

**Étape 2 — Sélectionner les entiers de $[-4\,;\,4]$.**
Dans $]-3\,;\,2[ \cap [-4\,;\,4]$ : $-2$, $-1$, $0$, $1$, soit $4$ entiers. Les bornes $-3$ et $2$ sont exclues (inégalité stricte et valeur interdite).

**Étape 3 — Conclure.**
Il y a $4$ entiers relatifs solutions dans $[-4\,;\,4]$.

> **Conclusion.** Il y a $\boxed{4}$ entiers relatifs solutions dans $[-4\,;\,4]$.`,
    r`**Étape 1 — Identifier le problème.**
Dans $\frac{3x - 1}{x - 2} < 2$, le dénominateur $x - 2$ n'a pas un signe constant : il est négatif pour $x < 2$ et positif pour $x > 2$. Multiplier les deux membres par $x - 2$ obligerait donc à **changer le sens de l'inégalité** quand $x < 2$, et à le conserver quand $x > 2$, en excluant $x = 2$.

**Étape 2 — Appliquer la méthode sûre.**
On ramène tout à gauche et on réduit au même dénominateur, ce qui ne multiplie jamais par une expression de signe inconnu :
$$\frac{3x - 1}{x - 2} - 2 < 0 \iff \frac{x + 3}{x - 2} < 0 \iff S = ]-3\,;\,2[.$$

**Étape 3 — Conclure.**
Multiplier sans discuter le signe de $x - 2$ est incorrect : la réponse est non.

> **Conclusion.** La réponse est « non ».`,
    r`**Étape 1 — Justifier A et B.**
Le dénominateur $x - 2$ s'annule en $x = 2$ : c'est la valeur interdite, à exclure. A est vraie. Pour comparer le quotient à $2$ sans multiplier par un dénominateur de signe inconnu, on ramène tout à gauche : $\frac{3x - 1}{x - 2} - 2 < 0$. B est vraie.

**Étape 2 — Justifier C.**
$$\frac{3x - 1}{x - 2} - 2 = \frac{3x - 1 - 2(x - 2)}{x - 2} = \frac{3x - 1 - 2x + 4}{x - 2} = \frac{x + 3}{x - 2}.$$
L'inéquation équivaut donc à $\frac{x + 3}{x - 2} < 0$. C est vraie.

**Étape 3 — Réfuter D.**
$D$ proposerait une multiplication par $x - 2$, qui n'a pas un signe constant sur $\mathbb{R}$ : le sens de l'inégalité changerait selon $x$, et $x = 2$ reste interdit. Cette méthode sans discussion est fausse. D est fausse.

> **Conclusion.** Les bonnes réponses sont les propositions A : « Repérer la valeur interdite $x = 2$. », B : « Tout ramener à gauche : $\dfrac{3x - 1}{x - 2} - 2 < 0$. » et C : « Réduire au même dénominateur : $\dfrac{x + 3}{x - 2} < 0$. ».`,
    r`**Étape 1 — Résoudre l'inéquation.**
Le quotient $\frac{x + 3}{x - 2}$ a pour valeur interdite $x = 2$. Pour $x \neq 2$, il a le même signe que $(x + 3)(x - 2)$, produit de coefficient dominant $1 > 0$, négatif entre les zéros $-3$ et $2$. L'inégalité est stricte :
$$\frac{x + 3}{x - 2} < 0 \iff x \in ]-3\,;\,2[.$$

**Étape 2 — Chercher le plus grand entier.**
Les entiers de $]-3\,;\,2[$ sont $-2$, $-1$, $0$, $1$. La borne $2$ est exclue (valeur interdite) et $-3$ aussi (inégalité stricte).

**Étape 3 — Conclure.**
Le plus grand entier solution est $1$.

> **Conclusion.** Le plus grand entier solution est $\boxed{1}$.`,
    r`**Étape 1 — Repérer la valeur interdite et factoriser le numérateur.**
Le dénominateur $x - 1$ s'annule en $x = 1$ : valeur interdite. Au numérateur, $x^2 - 4 = (x - 2)(x + 2)$.

**Étape 2 — Étudier le signe du quotient.**
Pour $x \neq 1$,
$$\frac{x^2 - 4}{x - 1} = \frac{(x - 2)(x + 2)}{x - 1} = \frac{(x - 2)(x + 2)(x - 1)}{(x - 1)^2}.$$
Comme $(x - 1)^2 > 0$, le quotient a le même signe que le produit à trois facteurs $(x - 2)(x + 2)(x - 1)$, de coefficient dominant $1 > 0$. Ses zéros rangés sont $-2$, $1$, $2$ : le produit est négatif sur $]-\infty\,;\,-2[$, positif sur $]-2\,;\,1[$, négatif sur $]1\,;\,2[$, positif sur $]2\,;\,+\infty[$.

**Étape 3 — Lire $\le 0$ en excluant $1$.**
On garde les zones négatives et les zéros du numérateur $-2$ et $2$ (crochets fermés), en excluant la valeur interdite $1$ :
$$S = ]-\infty\,;\,-2] \cup ]1\,;\,2].$$
La bonne réponse est A.

> **Conclusion.** La bonne réponse est la proposition A : « $S = ]-\infty\,;\,-2] \cup ]1\,;\,2]$ ».`,
    r`**Étape 1 — Utiliser l'ensemble des solutions.**
D'après l'étude précédente, $\frac{x^2 - 4}{x - 1} \le 0 \iff x \in ]-\infty\,;\,-2] \cup ]1\,;\,2]$.

**Étape 2 — Sélectionner les entiers de $[-4\,;\,4]$.**
Dans $]-\infty\,;\,-2] \cap [-4\,;\,4]$ : $-4$, $-3$, $-2$, soit $3$ entiers ($-2$ inclus, crochet fermé). Dans $]1\,;\,2] \cap [-4\,;\,4]$ : $2$ seulement, soit $1$ entier ($1$ exclu, $2$ inclus car il annule le numérateur).

**Étape 3 — Additionner.**
$3 + 1 = 4$ : il y a $4$ entiers relatifs solutions dans $[-4\,;\,4]$.

> **Conclusion.** Il y a $\boxed{4}$ entiers relatifs solutions dans $[-4\,;\,4]$.`,
    r`**Étape 1 — Identifier le statut de $x = 1$.**
En $x = 1$, le dénominateur $x - 1$ vaut $0$ : le quotient $\frac{x^2 - 4}{x - 1}$ n'est pas défini, $x = 1$ est une valeur interdite.

**Étape 2 — Rappeler la règle des crochets.**
Même quand l'inégalité est large ($\le 0$), une valeur interdite ne peut jamais appartenir à l'ensemble des solutions : elle est toujours exclue (crochet ouvert). Seuls les zéros du **numérateur** peuvent recevoir un crochet fermé pour une inégalité large.

**Étape 3 — Conclure.**
$x = 1$ ne peut pas être retenu comme solution : la réponse est non. Dans $S = ]-\infty\,;\,-2] \cup ]1\,;\,2]$, le crochet en $1$ est bien ouvert.

> **Conclusion.** La réponse est « non ».`,
    r`**Étape 1 — Justifier A et B.**
Le dénominateur $x - 1$ s'annule en $x = 1$ : c'est la valeur interdite. A est vraie. Pour $x \neq 1$, $\frac{x^2 - 4}{x - 1} = \frac{(x - 2)(x + 2)(x - 1)}{(x - 1)^2}$ et $(x - 1)^2 > 0$, donc le quotient a le même signe que $(x - 2)(x + 2)(x - 1)$. B est vraie.

**Étape 2 — Justifier C.**
Le produit $(x - 2)(x + 2)(x - 1)$, de coefficient dominant $1 > 0$, est négatif sur $]-\infty\,;\,-2[$, positif sur $]-2\,;\,1[$, négatif sur $]1\,;\,2[$ et positif sur $]2\,;\,+\infty[$. Pour $\le 0$, on garde les zones négatives et les zéros du numérateur $-2$ et $2$ (fermés), en excluant $1$ : $S = ]-\infty\,;\,-2] \cup ]1\,;\,2]$. C est vraie.

**Étape 3 — Réfuter D.**
En $2$, le quotient vaut $0$ (numérateur nul, dénominateur non nul) et l'inégalité large $\le 0$ accepte $0$ : le crochet en $2$ est fermé. D est fausse.

> **Conclusion.** Les bonnes réponses sont les propositions A : « La valeur interdite est $x = 1$. », B : « Pour $x \neq 1$, le quotient a le même signe que $(x - 2)(x + 2)(x - 1)$. » et C : « L'ensemble des solutions est $S = ]-\infty\,;\,-2] \cup ]1\,;\,2]$. ».`,
    r`**Étape 1 — Factoriser et repérer la valeur interdite.**
Le dénominateur $x + 1$ s'annule en $x = -1$ : valeur interdite. Le numérateur se factorise : $x^2 - 9 = (x - 3)(x + 3)$. Pour $x \neq -1$,
$$\frac{x^2 - 9}{x + 1} = \frac{(x - 3)(x + 3)(x + 1)}{(x + 1)^2},$$
qui a le même signe que $(x - 3)(x + 3)(x + 1)$ puisque $(x + 1)^2 > 0$.

**Étape 2 — Étudier le signe et résoudre.**
Le produit a pour zéros $-3$, $-1$, $3$ et pour coefficient dominant $1 > 0$ : il est positif sur $]-\infty\,;\,-3[$, négatif sur $]-3\,;\,-1[$, positif sur $]-1\,;\,3[$, négatif sur $]3\,;\,+\infty[$. Pour $\le 0$, on garde les zones négatives et les zéros du numérateur, en excluant $-1$ :
$$S = ]-\infty\,;\,-3] \cup ]-1\,;\,3].$$

**Étape 3 — Compter les entiers de $[-5\,;\,5]$.**
Dans $]-\infty\,;\,-3]$ : $-5$, $-4$, $-3$, soit $3$ entiers. Dans $]-1\,;\,3]$ : $0$, $1$, $2$, $3$, soit $4$ entiers. Total : $3 + 4 = 7$.

> **Conclusion.** Il y a $\boxed{7}$ entiers relatifs solutions dans $[-5\,;\,5]$.`,
  ],
  "2nde-equations-p8-s0": [
    r`**Étape 1 — Rappeler la définition géométrique.**
Sur la droite des réels, $|x-a|$ est la distance entre les points d'abscisses $x$ et $a$.

**Étape 2 — Identifier $a$.**
Ici $|x-3| = |x-a|$ avec $a = 3$. C'est donc la distance entre $x$ et $3$.

**Étape 3 — Éliminer les autres propositions.**
A, $-3$, correspondrait à $|x+3|$. C, $0$, correspondrait à $|x|$. D, $x+3$, n'est pas une constante : ce n'est pas une distance fixe. Seule B convient.

> **Conclusion.** La bonne réponse est la proposition B : « $3$ ».`,
    r`**Étape 1 — Utiliser la définition.**
Pour tout réel $x$ négatif, $|x| = -x$. Ici $x = -17 < 0$.

**Étape 2 — Calculer.**
$$|-17| = -(-17) = 17.$$

**Étape 3 — Vérifier le signe.**
Une valeur absolue est toujours positive ou nulle : le résultat $17 > 0$ est cohérent. L'erreur classique serait d'écrire $-17$, en oubliant le signe moins devant la valeur. On peut aussi lire $|-17|$ comme la distance entre $-17$ et $0$ sur la droite des réels, distance qui vaut bien $17$.

> **Conclusion.** Le résultat est $\boxed{17}$.`,
    r`**Étape 1 — Rappeler la définition de $|x|$.**
$$|x| = x \text{ si } x \ge 0, \qquad |x| = -x \text{ si } x < 0.$$

**Étape 2 — Donner un contre-exemple.**
Pour $x = -3$, on a $|x| = |-3| = 3$, alors que $x = -3$. On a donc $|x| = -x$ et non $|x| = x$.

**Étape 3 — Conclure.**
L'égalité $|x| = x$ n'est vraie que pour $x \ge 0$. Elle est fausse pour tout réel strictement négatif. L'affirmation est donc fausse.

> **Conclusion.** La réponse est « faux ».`,
    r`**Étape 1 — Calculer l'intérieur de la valeur absolue.**
$3-8 = -5$.

**Étape 2 — Appliquer la valeur absolue.**
$|3-8| = |-5| = 5$, car $|-5| = -(-5) = 5$.

**Étape 3 — Interpréter géométriquement.**
$|3-8|$ est la distance entre $3$ et $8$ sur la droite des réels : cette distance vaut bien $8-3 = 5$. Le résultat est positif, comme toute valeur absolue. On retient que la valeur absolue d'une différence donne toujours la distance, jamais un nombre négatif.

> **Conclusion.** Le résultat est $\boxed{5}$.`,
    r`**Étape 1 — Mettre sous la forme $|x-a|$.**
$|x+2| = |x-(-2)|$, car $x-(-2) = x+2$.

**Étape 2 — Interpréter comme une distance.**
$|x-(-2)|$ est la distance entre $x$ et $-2$.

**Étape 3 — Éliminer les autres propositions.**
A, $2$, correspondrait à $|x-2|$. B, $0$, correspondrait à $|x|$. D, $x+2$, n'est pas une constante. Seule C convient. Pour vérifier, prenons $x=0$ : $|0+2|=2$, ce qui est bien la distance de $0$ à $-2$.

> **Conclusion.** La bonne réponse est la proposition C : « $-2$ ».`,
    r`**Étape 1 — Écrire la distance comme une valeur absolue.**
La distance entre $5$ et $-3$ est $|5-(-3)| = |5+3| = |8|$.

**Étape 2 — Calculer.**
$|8| = 8$. On pouvait aussi écrire $|-3-5| = |-8| = 8$.

**Étape 3 — Vérifier.**
La distance entre deux points est toujours positive ou nulle, et $8 > 0$. Sur l'axe gradué, on parcourt $5$ unités de $5$ à $0$, puis $3$ unités de $0$ à $-3$, soit $8$ au total.

> **Conclusion.** Le résultat est $\boxed{8}$.`,
    r`**Étape 1 — Utiliser la définition.**
Pour tout réel $x$, $|-x| = -x$ si $-x \ge 0$ (c'est-à-dire $x \le 0$), et $|-x| = x$ si $x \ge 0$.

**Étape 2 — Comparer avec $|x|$.**
De même, $|x| = -x$ si $x \le 0$ et $|x| = x$ si $x \ge 0$. Les deux expressions prennent donc les mêmes valeurs dans tous les cas.

**Étape 3 — Vérifier sur des exemples et conclure.**
Pour $x = -4$ : $|-4| = 4$ et $|4| = 4$. Pour $x = 3$ : $|-3| = 3$ et $|3| = 3$. L'égalité $|-x| = |x|$ est vraie pour tout réel $x$, ce qui correspond à la proposition A.

> **Conclusion.** La bonne réponse est la proposition A : « $|x|$ ».`,
    r`**Étape 1 — Distinguer les signes.**
Si $x \le 0$, alors $-x \ge 0$.

**Étape 2 — Appliquer la définition.**
Pour $x \le 0$, on a $|x| = -x$. Le second membre de l'égalité proposée est aussi $-x$. L'égalité $|x| = -x$ est donc vraie pour tout réel $x \le 0$.

**Étape 3 — Vérifier et conclure.**
Par exemple, pour $x = -5$, $|x| = 5$ et $-x = 5$. En revanche, pour $x = 2 > 0$, $|x| = 2$ alors que $-x = -2$ : l'égalité est fausse pour les réels strictement positifs. L'affirmation est vraie.

> **Conclusion.** La réponse est « vrai ».`,
    r`**Étape 1 — Appliquer la règle de l'équation $|X| = r$.**
Pour $r = 2 > 0$ :
$$|x-3| = 2 \iff x-3 = 2 \quad \text{ou} \quad x-3 = -2.$$

**Étape 2 — Résoudre les deux équations.**
$x-3 = 2$ donne $x = 5$ ; $x-3 = -2$ donne $x = 1$. Ainsi $S = \{1\,;\,5\}$.

**Étape 3 — Choisir la plus grande solution.**
La plus grande solution est $5$. Vérification : $|5-3| = |2| = 2$, et $|1-3| = |-2| = 2$.

> **Conclusion.** La plus grande solution est $\boxed{5}$.`,
    r`**Étape 1 — Traduire la condition.**
$|x| = 4$ signifie que la distance de $x$ à $0$ vaut $4$. Il y a deux points de l'axe à distance $4$ de $0$ : $4$ et $-4$.

**Étape 2 — Tester les nombres proposés.**
A : $|-4| = 4$, donc $-4$ convient. B : $|4| = 4$, donc $4$ convient. C : $|-2| = 2 \ne 4$, donc $-2$ ne convient pas. D : $|0| = 0 \ne 4$, donc $0$ ne convient pas.

**Étape 3 — Conclure.**
Les nombres proposés de valeur absolue $4$ sont $-4$ et $4$ : propositions A et B.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $-4$ » et la proposition B : « $4$ ».`,
    r`**Étape 1 — Résoudre l'équation.**
$|x| = 5 \iff x = 5$ ou $x = -5$. Les deux solutions sont bien de valeur absolue $5$.

**Étape 2 — Identifier les solutions.**
L'ensemble des solutions est $S = \{-5\,;\,5\}$.

**Étape 3 — Calculer la somme.**
$-5+5 = 0$. On dit que les deux solutions sont opposées : leur somme est nulle. Vérification : $|5| = 5$ et $|-5| = 5$.

> **Conclusion.** La somme des solutions est $\boxed{0}$.`,
    r`**Étape 1 — Rappeler la règle.**
Pour $r > 0$, $|X| = r \iff X = r$ ou $X = -r$. Ici $X = x$ et $r = 3$.

**Étape 2 — Résoudre.**
$|x| = 3 \iff x = 3$ ou $x = -3$. L'ensemble des solutions est donc $\{-3\,;\,3\}$.

**Étape 3 — Éliminer les autres propositions.**
A, $\{3\}$, oublie la solution négative $-3$. B, $\{-3\}$, oublie la solution positive $3$. C, $\varnothing$, est faux car $3$ et $-3$ conviennent. Seule D convient.

> **Conclusion.** La bonne réponse est la proposition D : « $\{-3\,;\,3\}$ ».`,
    r`**Étape 1 — Écrire la distance comme une valeur absolue.**
La distance entre $\frac{1}{2}$ et $-\frac{3}{2}$ vaut $\left|\frac{1}{2}-\left(-\frac{3}{2}\right)\right|$.

**Étape 2 — Calculer.**
$$\left|\frac{1}{2}+\frac{3}{2}\right| = \left|\frac{4}{2}\right| = |2| = 2.$$

**Étape 3 — Vérifier.**
Sur l'axe gradué, on va de $-\frac{3}{2}$ à $0$ sur une distance de $1{,}5$, puis de $0$ à $\frac{1}{2} = 0{,}5$ sur une distance de $0{,}5$. La distance totale est $1{,}5+0{,}5 = 2$.

> **Conclusion.** La distance vaut $\boxed{2}$.`,
    r`**Étape 1 — Utiliser la propriété de la valeur absolue.**
Pour tous réels $u$ et $v$, $|u \times v| = |u| \times |v|$. Ici $b-a = -(a-b)$.

**Étape 2 — Appliquer la propriété.**
$$|b-a| = |-(a-b)| = |-1| \times |a-b| = 1 \times |a-b| = |a-b|.$$

**Étape 3 — Interpréter et conclure.**
$|a-b|$ et $|b-a|$ sont tous deux égaux à la distance entre $a$ et $b$ : la distance est symétrique. Par exemple $|2-5| = |-3| = 3$ et $|5-2| = |3| = 3$. L'affirmation est vraie.

> **Conclusion.** La réponse est « vrai ».`,
    r`**Étape 1 — Comparer A et C à $|x-2|$.**
A : $|2-x| = |-(x-2)| = |x-2|$ pour tout réel $x$ : vraie. C : $|-(x-2)| = |x-2|$ pour tout réel $x$ : vraie.

**Étape 2 — Réfuter B et D.**
B : $|x+2|$ ne convient pas : pour $x = 0$, $|x-2| = 2$ alors que $|x+2| = 2$ ? En $x = 1$, $|1-2| = 1$ alors que $|1+2| = 3$. B est fausse. D : pour $x = 0$, $|0-2| = 2$ alors que $|0|-2 = -2$. D est fausse.

**Étape 3 — Conclure.**
Les expressions égales à $|x-2|$ pour tout réel $x$ sont $|2-x|$ et $|-(x-2)|$ : propositions A et C.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $|2-x|$ » et la proposition C : « $|-(x-2)|$ ».`,
    r`**Étape 1 — Remplacer $x$ par $-3$.**
$|x+5| = |-3+5| = |2| = 2$ et $|x-1| = |-3-1| = |-4| = 4$.

**Étape 2 — Effectuer la différence.**
$$|x+5|-|x-1| = 2-4 = -2.$$

**Étape 3 — Vérifier.**
Une différence de deux valeurs absolues n'est pas forcément positive : ici le résultat $-2$ est négatif, ce qui est autorisé. Le calcul donne bien $-2$. On vérifie aussi que $|-3+5|=2$ et que $|-3-1|=4$, d'où la différence $2-4=-2$.

> **Conclusion.** La valeur obtenue est $\boxed{-2}$.`,
    r`**Étape 1 — Appliquer la règle.**
Pour $r = 4 > 0$ :
$$|x-1| = 4 \iff x-1 = 4 \quad \text{ou} \quad x-1 = -4.$$

**Étape 2 — Résoudre.**
$x-1 = 4$ donne $x = 5$ ; $x-1 = -4$ donne $x = -3$. L'ensemble des solutions est $S = \{-3\,;\,5\}$.

**Étape 3 — Éliminer les autres propositions.**
B, $\{5\}$, oublie $-3$. C, $\{-3\}$, oublie $5$. D, $\{-4\,;\,4\}$, oublie le décalage de $1$. Vérification : $|-3-1| = |-4| = 4$ et $|5-1| = |4| = 4$. Seule A convient. On pouvait aussi lire $|x-1|=4$ comme la distance de $x$ à $1$ égale à $4$, ce qui donne les points $1-4=-3$ et $1+4=5$.

> **Conclusion.** La bonne réponse est la proposition A : « $\{-3\,;\,5\}$ ».`,
    r`**Étape 1 — Appliquer la règle de l'équation $|X| = 5$.**
$$|2x-1| = 5 \iff 2x-1 = 5 \quad \text{ou} \quad 2x-1 = -5.$$

**Étape 2 — Résoudre les deux équations.**
$2x-1 = 5$ donne $2x = 6$, soit $x = 3$. $2x-1 = -5$ donne $2x = -4$, soit $x = -2$. Ainsi $S = \{-2\,;\,3\}$.

**Étape 3 — Calculer le produit.**
$(-2) \times 3 = -6$. Vérification : $|2 \times 3-1| = |5| = 5$ et $|2 \times (-2)-1| = |-5| = 5$. L'équation $|X| = 5$ avec $X = 2x-1$ fournit bien deux solutions distinctes, car $5 > 0$.

> **Conclusion.** Le produit des solutions est $\boxed{-6}$.`,
    r`**Étape 1 — Utiliser la définition.**
Si $x \ge 0$, $|x| = x \ge 0$. Si $x < 0$, $|x| = -x > 0$.

**Étape 2 — Conclure sur le signe.**
Dans tous les cas, $|x| \ge 0$ pour tout réel $x$. La valeur absolue ne peut jamais être strictement négative ; elle n'est nulle que pour $x = 0$.

**Étape 3 — Vérifier sur des exemples.**
$|-7| = 7 \ge 0$, $|0| = 0 \ge 0$, $|4| = 4 \ge 0$. L'affirmation $|x| \ge 0$ est vraie pour tout réel $x$.

> **Conclusion.** La réponse est « vrai ».`,
    r`**Étape 1 — Résoudre l'équation.**
$$|2x-3| = 7 \iff 2x-3 = 7 \quad \text{ou} \quad 2x-3 = -7.$$
La première donne $2x = 10$, soit $x = 5$ ; la seconde donne $2x = -4$, soit $x = -2$.

**Étape 2 — Tester les nombres proposés.**
A : $-2$ vérifie $|2 \times (-2)-3| = |-7| = 7$ : solution. B : en $x = 2$, $|4-3| = 1 \ne 7$ : pas solution. C : $5$ vérifie $|10-3| = |7| = 7$ : solution. D : en $x = 7$, $|14-3| = 11 \ne 7$ : pas solution.

**Étape 3 — Conclure.**
Les solutions proposées sont $-2$ et $5$ : propositions A et C.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $-2$ » et la proposition C : « $5$ ».`,
  ],
  "2nde-equations-p8-s1": [
    r`**Étape 1 — Appliquer la règle pour $r>0$.**
Ici $r=3>0$, donc :
$$|x-2|=3 \iff x-2=3 \quad \text{ou} \quad x-2=-3.$$

**Étape 2 — Résoudre les deux équations.**
$x-2=3$ donne $x=5$. $x-2=-3$ donne $x=-1$. L'ensemble des solutions est donc $S=\{-1\,;\,5\}$.

**Étape 3 — Choisir la plus grande solution.**
Entre $-1$ et $5$, la plus grande est $5$. Vérification : $|5-2|=|3|=3$ et $|-1-2|=|-3|=3$.

> **Conclusion.** La plus grande solution est $\boxed{5}$.`,
    r`**Étape 1 — Écrire les deux équations.**
Pour $r=4>0$ :
$$|x+1|=4 \iff x+1=4 \quad \text{ou} \quad x+1=-4.$$

**Étape 2 — Résoudre.**
$x+1=4$ donne $x=3$ ; $x+1=-4$ donne $x=-5$. Ainsi $S=\{-5\,;\,3\}$.

**Étape 3 — Éliminer les autres propositions.**
B, $\{-3\,;\,5\}$, inverse les signes : en $x=5$, $|5+1|=6 \ne 4$. C oublie la solution négative. D est faux car $-5$ et $3$ conviennent. Vérification : $|-5+1|=|-4|=4$ et $|3+1|=4$. Seule A convient.

> **Conclusion.** La bonne réponse est la proposition A : « $\{-5\,;\,3\}$ ».`,
    r`**Étape 1 — Rappeler le signe d'une valeur absolue.**
Pour tout réel $x$, $|x| \ge 0$. Une valeur absolue ne peut donc jamais être égale à un nombre strictement négatif.

**Étape 2 — Appliquer à l'équation.**
Ici le second membre est $-2 < 0$. L'équation $|x|=-2$ est donc impossible : $S=\varnothing$.

**Étape 3 — Vérifier et conclure.**
Si $x \ge 0$, $|x|=x \ge 0 \ne -2$. Si $x<0$, $|x|=-x>0 \ne -2$. Aucun réel n'est solution : l'équation n'a effectivement aucune solution. L'affirmation est vraie.

> **Conclusion.** La réponse est « vrai ».`,
    r`**Étape 1 — Appliquer la règle.**
$|2x|=6$ avec $6>0$ donne :
$$2x=6 \quad \text{ou} \quad 2x=-6.$$

**Étape 2 — Résoudre les deux équations.**
$2x=6$ donne $x=3$ ; $2x=-6$ donne $x=-3$. L'ensemble des solutions est $S=\{-3\,;\,3\}$.

**Étape 3 — Choisir la plus petite solution.**
La plus petite des deux solutions est $-3$. Vérification : $|2 \times (-3)|=|-6|=6$ et $|2 \times 3|=|6|=6$.

> **Conclusion.** La plus petite solution est $\boxed{-3}$.`,
    r`**Étape 1 — Utiliser le cas $r=0$.**
Pour tout réel $X$, $|X|=0 \iff X=0$. Ici $X=x-4$ et $r=0$.

**Étape 2 — Résoudre.**
$$|x-4|=0 \iff x-4=0 \iff x=4.$$
L'ensemble des solutions est donc $S=\{4\}$.

**Étape 3 — Éliminer les autres propositions.**
A, $\varnothing$, est faux car $4$ convient : $|4-4|=0$. B est faux car en $x=-4$, $|-4-4|=8 \ne 0$. D est faux car en $x=0$, $|0-4|=4 \ne 0$. Seule C convient.

> **Conclusion.** La bonne réponse est la proposition C : « $\{4\}$ ».`,
    r`**Étape 1 — Écrire les deux équations.**
$|x+3|=5$ avec $5>0$ donne :
$$x+3=5 \quad \text{ou} \quad x+3=-5.$$

**Étape 2 — Résoudre et identifier les solutions.**
$x+3=5$ donne $x=2$ ; $x+3=-5$ donne $x=-8$. Ainsi $S=\{-8\,;\,2\}$.

**Étape 3 — Calculer la somme.**
La somme des solutions vaut $(-8)+2=-6$. Vérification : $|2+3|=|5|=5$ et $|-8+3|=|-5|=5$. Les deux solutions sont de signes contraires ; leur somme est donc négative et vaut bien $-6$.

> **Conclusion.** La somme des solutions est $\boxed{-6}$.`,
    r`**Étape 1 — Écrire les deux équations.**
$|3x-1|=2$ avec $2>0$ donne :
$$3x-1=2 \quad \text{ou} \quad 3x-1=-2.$$

**Étape 2 — Résoudre.**
$3x-1=2$ donne $3x=3$, soit $x=1$. $3x-1=-2$ donne $3x=-1$, soit $x=-\frac{1}{3}$. Ainsi $S=\{-\frac{1}{3}\,;\,1\}$.

**Étape 3 — Éliminer les autres propositions.**
A oublie $-\frac{1}{3}$. C oublie $1$. D est faux car en $x=-1$, $|-3-1|=4 \ne 2$. Vérification : $|3 \times 1-1|=2$ et $|3 \times (-\frac{1}{3})-1|=|-2|=2$. Seule B convient.

> **Conclusion.** La bonne réponse est la proposition B : « $\{-\frac{1}{3}\,;\,1\}$ ».`,
    r`**Étape 1 — Utiliser le cas $r=0$.**
$|2x+1|=0 \iff 2x+1=0$.

**Étape 2 — Résoudre.**
$2x+1=0$ donne $2x=-1$, soit $x=-\frac{1}{2}$. Il n'y a qu'une seule solution : $S=\{-\frac{1}{2}\}$.

**Étape 3 — Vérifier et conclure.**
En remplaçant : $|2 \times (-\frac{1}{2})+1|=|-1+1|=0$. Aucune autre valeur ne peut annuler $2x+1$, donc la solution est unique. L'affirmation est vraie.

> **Conclusion.** La réponse est « vrai ».`,
    r`**Étape 1 — Écrire les deux équations.**
$|4x-3|=9$ avec $9>0$ donne :
$$4x-3=9 \quad \text{ou} \quad 4x-3=-9.$$

**Étape 2 — Résoudre.**
$4x-3=9$ donne $4x=12$, soit $x=3$. $4x-3=-9$ donne $4x=-6$, soit $x=-\frac{3}{2}$. Ainsi $S=\{-\frac{3}{2}\,;\,3\}$.

**Étape 3 — Choisir la plus grande solution.**
La plus grande solution est $3$. Vérification : $|4 \times 3-3|=|9|=9$ et $|4 \times (-\frac{3}{2})-3|=|-9|=9$.

> **Conclusion.** La plus grande solution est $\boxed{3}$.`,
    r`**Étape 1 — Écrire les deux équations.**
$|2x-3|=5$ avec $5>0$ donne :
$$2x-3=5 \quad \text{ou} \quad 2x-3=-5.$$

**Étape 2 — Résoudre.**
$2x-3=5$ donne $2x=8$, soit $x=4$. $2x-3=-5$ donne $2x=-2$, soit $x=-1$. Ainsi $S=\{-1\,;\,4\}$.

**Étape 3 — Tester les nombres proposés.**
A : $-1$ convient. B : en $x=1$, $|2-3|=1 \ne 5$. C : $4$ convient car $|8-3|=5$. D : en $x=5$, $|10-3|=7 \ne 5$. Les solutions proposées sont $-1$ et $4$.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $-1$ » et la proposition C : « $4$ ».`,
    r`**Étape 1 — Écrire les deux équations.**
$|x-2|=5$ avec $5>0$ donne :
$$x-2=5 \quad \text{ou} \quad x-2=-5.$$

**Étape 2 — Résoudre.**
$x-2=5$ donne $x=7$ ; $x-2=-5$ donne $x=-3$. L'ensemble des solutions est $S=\{-3\,;\,7\}$.

**Étape 3 — Calculer le produit.**
Le produit des solutions vaut $(-3) \times 7=-21$. Vérification : $|7-2|=5$ et $|-3-2|=|-5|=5$.

> **Conclusion.** Le produit des solutions est $\boxed{-21}$.`,
    r`**Étape 1 — Rappeler le signe d'une valeur absolue.**
Pour tout réel $X$, $|X| \ge 0$. Le second membre $-4$ est strictement négatif : l'équation est donc impossible.

**Étape 2 — Conclure sur l'ensemble des solutions.**
Aucun réel $x$ ne peut vérifier $|x-1|=-4$, donc $S=\varnothing$.

**Étape 3 — Éliminer les autres propositions.**
A et B ressemblent aux solutions de $|x-1|=4$, qui sont $-3$ et $5$, mais le second membre est ici $-4$ et non $4$. D est faux car en $x=4$, $|4-1|=3 \ne -4$. Seule C convient.

> **Conclusion.** La bonne réponse est la proposition C : « $S=\varnothing$ ».`,
    r`**Étape 1 — Rappeler le signe d'une valeur absolue.**
Pour tout réel $x$, $|x+4| \ge 0$. Or le second membre de l'équation est $-2$, qui est strictement négatif.

**Étape 2 — Conclure sur les solutions.**
L'équation $|x+4|=-2$ n'a donc aucune solution : $S=\varnothing$.

**Étape 3 — Tester la valeur proposée.**
Si $x=-6$, alors $|x+4|=|-6+4|=|-2|=2$, et $2 \ne -2$. Ainsi $x=-6$ n'est pas solution. L'affirmation qui lui attribue cette solution est fausse.

> **Conclusion.** La réponse est « faux ».`,
    r`**Étape 1 — Écrire les deux équations.**
$\left|\frac{x}{2}+1\right|=3$ avec $3>0$ donne :
$$\frac{x}{2}+1=3 \quad \text{ou} \quad \frac{x}{2}+1=-3.$$

**Étape 2 — Résoudre.**
$\frac{x}{2}+1=3$ donne $\frac{x}{2}=2$, soit $x=4$. $\frac{x}{2}+1=-3$ donne $\frac{x}{2}=-4$, soit $x=-8$. Ainsi $S=\{-8\,;\,4\}$.

**Étape 3 — Choisir la plus grande solution.**
La plus grande solution est $4$. Vérification : $|\frac{4}{2}+1|=|3|=3$ et $|\frac{-8}{2}+1|=|-3|=3$.

> **Conclusion.** La plus grande solution est $\boxed{4}$.`,
    r`**Étape 1 — Tester A et B en $x=-2$.**
A : $|-2|=2$, donc $-2$ est solution. B : $|-2+2|=|0|=0$, donc $-2$ est solution.

**Étape 2 — Tester C.**
C : $|-2-2|=|-4|=4$, donc $-2$ est solution. L'équation $|x-2|=4$ a d'ailleurs deux solutions, $-2$ et $6$.

**Étape 3 — Tester D et conclure.**
D : $|-2+1|=|-1|=1 \ne 2$, donc $-2$ n'est pas solution de $|x+1|=2$. Les équations qui conviennent sont A, B et C.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $|x|=2$ », la proposition B : « $|x+2|=0$ » et la proposition C : « $|x-2|=4$ ».`,
    r`**Étape 1 — Poser $X=x^2-1$ et écrire les deux cas.**
$|X|=3$ avec $3>0$ donne $X=3$ ou $X=-3$, c'est-à-dire :
$$x^2-1=3 \quad \text{ou} \quad x^2-1=-3.$$

**Étape 2 — Résoudre chaque cas.**
$x^2-1=3$ donne $x^2=4$, soit $x=2$ ou $x=-2$. $x^2-1=-3$ donne $x^2=-2$, ce qui est impossible dans $\mathbb{R}$ car un carré est positif ou nul.

**Étape 3 — Compter les solutions.**
L'ensemble des solutions est $S=\{-2\,;\,2\}$. Vérification : $|2^2-1|=|3|=3$ et $|(-2)^2-1|=3$. Il y a donc exactement deux solutions réelles.

> **Conclusion.** Le nombre de solutions est $\boxed{2}$.`,
    r`**Étape 1 — Utiliser le cas $r=0$.**
$|x^2-4|=0 \iff x^2-4=0$.

**Étape 2 — Factoriser et résoudre.**
$x^2-4=(x-2)(x+2)$, donc $x^2-4=0 \iff x=2$ ou $x=-2$. L'ensemble des solutions est $S=\{-2\,;\,2\}$.

**Étape 3 — Éliminer les autres propositions.**
A et B sont incomplètes : elles ne donnent qu'une seule des deux solutions. C est faux car $2$ et $-2$ annulent $x^2-4$, donc vérifient $|x^2-4|=0$. Seule D convient.

> **Conclusion.** La bonne réponse est la proposition D : « $\{-2\,;\,2\}$ ».`,
    r`**Étape 1 — Écrire les deux équations.**
$|2x-1|=7$ avec $7>0$ donne :
$$2x-1=7 \quad \text{ou} \quad 2x-1=-7.$$

**Étape 2 — Résoudre.**
$2x-1=7$ donne $2x=8$, soit $x=4$. $2x-1=-7$ donne $2x=-6$, soit $x=-3$. Ainsi $S=\{-3\,;\,4\}$.

**Étape 3 — Calculer le produit.**
Le produit vaut $(-3) \times 4=-12$. Vérification : $|2 \times 4-1|=|7|=7$ et $|2 \times (-3)-1|=|-7|=7$.

> **Conclusion.** Le produit des solutions est $\boxed{-12}$.`,
    r`**Étape 1 — Utiliser le cas $r=0$.**
$|x^2+1|=0 \iff x^2+1=0$, c'est-à-dire $x^2=-1$.

**Étape 2 — Conclure sur les solutions.**
Pour tout réel $x$, $x^2 \ge 0$, donc $x^2+1 \ge 1>0$. L'équation $x^2=-1$ n'a aucune solution dans $\mathbb{R}$ : $S=\varnothing$.

**Étape 3 — Tester les valeurs proposées.**
Si $x=1$, alors $|1^2+1|=|2|=2 \ne 0$. Si $x=-1$, alors $|(-1)^2+1|=2 \ne 0$. Les valeurs $1$ et $-1$ ne sont donc pas solutions : l'affirmation est fausse.

> **Conclusion.** La réponse est « faux ».`,
    r`**Étape 1 — Étudier A.**
A : $|x-5|=0 \iff x-5=0$, soit $x=5$. Cette équation a exactement une solution, donc A ne convient pas.

**Étape 2 — Étudier B et C.**
B : $|x^2-4|=5 \iff x^2-4=5$ ou $x^2-4=-5$. La première donne $x^2=9$, soit $x=3$ ou $x=-3$ ; la seconde donne $x^2=-1$, impossible. B a exactement deux solutions. C : $|x^2+1|=2 \iff x^2+1=2$ ou $x^2+1=-2$. La première donne $x^2=1$, soit $x=1$ ou $x=-1$ ; la seconde est impossible. C a exactement deux solutions.

**Étape 3 — Étudier D et conclure.**
D : $|x|=-3$ est impossible car une valeur absolue est positive ou nulle : aucune solution. Les équations qui ont exactement deux solutions sont B et C.

> **Conclusion.** Les bonnes réponses sont la proposition B : « $|x^2-4|=5$ » et la proposition C : « $|x^2+1|=2$ ».`,
  ],
  "2nde-equations-p8-s2": [
    r`**Étape 1 — Utiliser la règle $|A|=|B|$.**
$$|x|=|x-4| \iff x=x-4 \quad \text{ou} \quad x=-(x-4).$$

**Étape 2 — Résoudre les deux équations.**
$x=x-4$ donne $0=-4$, impossible. $x=-(x-4)$ donne $x=-x+4$, soit $2x=4$, donc $x=2$.

**Étape 3 — Vérifier.**
En $x=2$ : $|2|=2$ et $|2-4|=|-2|=2$. L'égalité est vérifiée. L'autre équation $x=x-4$ n'apporte aucune solution, donc $2$ est l'unique solution de l'équation initiale : $S=\{2\}$.

> **Conclusion.** La solution est $\boxed{2}$.`,
    r`**Étape 1 — Appliquer la règle.**
$|x+1|=|3|$ équivaut à :
$$x+1=3 \quad \text{ou} \quad x+1=-3.$$

**Étape 2 — Résoudre.**
$x+1=3$ donne $x=2$ ; $x+1=-3$ donne $x=-4$. L'ensemble des solutions est $S=\{-4\,;\,2\}$.

**Étape 3 — Éliminer les autres propositions.**
B, $\{-2\,;\,4\}$, inverse les signes : en $x=4$, $|4+1|=5 \ne 3$. C oublie $-4$. D est faux car $2$ et $-4$ conviennent. Seule A convient.

> **Conclusion.** La bonne réponse est la proposition A : « $\{-4\,;\,2\}$ ».`,
    r`**Étape 1 — Utiliser la propriété de la valeur absolue.**
Pour tout réel $x$, $|-x|=|x|$. En effet, $-x$ et $x$ sont opposés et ont donc la même distance à $0$.

**Étape 2 — Vérifier selon le signe.**
Si $x \ge 0$, alors $|x|=x$ et $|-x|=|-x|=x$, donc $|-x|=|x|$. Si $x<0$, alors $|x|=-x$ et $|-x|=-x$, donc $|-x|=|x|$.

**Étape 3 — Conclure.**
L'égalité $|x|=|-x|$ est vraie pour tout réel $x$. Par exemple $|5|=|-5|=5$ et $|-3|=|3|=3$. L'affirmation est vraie.

> **Conclusion.** La réponse est « vrai ».`,
    r`**Étape 1 — Écrire les deux équations.**
$|x-2|=|5|$ donne :
$$x-2=5 \quad \text{ou} \quad x-2=-5.$$

**Étape 2 — Résoudre.**
$x-2=5$ donne $x=7$ ; $x-2=-5$ donne $x=-3$. L'ensemble des solutions est $S=\{-3\,;\,7\}$.

**Étape 3 — Choisir la plus petite solution.**
La plus petite solution est $-3$. Vérification : $|-3-2|=|-5|=5$ et $|7-2|=|5|=5$. Les deux valeurs sont bien distinctes et sont toutes deux acceptées, car aucune n'annule un dénominateur.

> **Conclusion.** La plus petite solution est $\boxed{-3}$.`,
    r`**Étape 1 — Simplifier le second membre.**
$|0|=0$. L'équation devient donc $|x|=0$.

**Étape 2 — Utiliser le cas $r=0$.**
$|x|=0 \iff x=0$. L'ensemble des solutions est donc $S=\{0\}$.

**Étape 3 — Éliminer les autres propositions.**
A, $\varnothing$, est faux car $0$ convient. C est faux car $|-1|=1 \ne 0$ et $|1|=1 \ne 0$. D est faux car $|1|=1 \ne 0$. Seule B convient.

> **Conclusion.** La bonne réponse est la proposition B : « $\{0\}$ ».`,
    r`**Étape 1 — Appliquer la règle $|A|=|B|$.**
$$|x+2|=|x| \iff x+2=x \quad \text{ou} \quad x+2=-x.$$

**Étape 2 — Résoudre.**
$x+2=x$ donne $2=0$, impossible. $x+2=-x$ donne $2x=-2$, soit $x=-1$. La première équation n'apporte donc aucune solution.

**Étape 3 — Vérifier et interpréter.**
En $x=-1$ : $|-1+2|=|1|=1$ et $|-1|=1$. L'égalité est vérifiée. On peut aussi remarquer que $|x+2|$ est la distance de $x$ à $-2$ et $|x|$ la distance de $x$ à $0$ : l'égalité signifie que $x$ est le milieu de $-2$ et $0$, soit $x=-1$. Ainsi $S=\{-1\}$.

> **Conclusion.** La solution est $\boxed{-1}$.`,
    r`**Étape 1 — Appliquer la règle.**
$$|x-1|=|x+3| \iff x-1=x+3 \quad \text{ou} \quad x-1=-(x+3).$$

**Étape 2 — Résoudre.**
$x-1=x+3$ donne $-1=3$, impossible. $x-1=-x-3$ donne $2x=-2$, soit $x=-1$.

**Étape 3 — Vérifier et éliminer.**
En $x=-1$ : $|-2|=2$ et $|2|=2$, donc $-1$ convient. A, $-2$, donne $|-3|=3$ et $|1|=1$ : non. B, $1$, donne $0$ et $4$ : non. D, $\varnothing$, est faux car $-1$ convient. Seule C convient.

> **Conclusion.** La bonne réponse est la proposition C : « $\{-1\}$ ».`,
    r`**Étape 1 — Écrire les deux équations.**
$$|x-1|=|2x+3| \iff x-1=2x+3 \quad \text{ou} \quad x-1=-(2x+3).$$

**Étape 2 — Résoudre.**
$x-1=2x+3$ donne $x=-4$. $x-1=-2x-3$ donne $3x=-2$, soit $x=-\frac{2}{3}$.

**Étape 3 — Vérifier.**
En $x=-4$ : $|-5|=5$ et $|-8+3|=|-5|=5$. En $x=-\frac{2}{3}$ : $|-\frac{5}{3}|=\frac{5}{3}$ et $|-\frac{4}{3}+3|=|\frac{5}{3}|=\frac{5}{3}$. Les deux valeurs conviennent. L'affirmation est vraie.

> **Conclusion.** La réponse est « vrai ».`,
    r`**Étape 1 — Appliquer la règle.**
$$|2x-1|=|x+2| \iff 2x-1=x+2 \quad \text{ou} \quad 2x-1=-(x+2).$$

**Étape 2 — Résoudre.**
$2x-1=x+2$ donne $x=3$. $2x-1=-x-2$ donne $3x=-1$, soit $x=-\frac{1}{3}$. Ainsi $S=\{-\frac{1}{3}\,;\,3\}$.

**Étape 3 — Choisir la plus grande solution.**
La plus grande solution est $3$. Vérification : $|2 \times 3-1|=|5|=5$ et $|3+2|=5$.

> **Conclusion.** La plus grande solution est $\boxed{3}$.`,
    r`**Étape 1 — Écrire les deux équations.**
$$|3x-1|=|x+1| \iff 3x-1=x+1 \quad \text{ou} \quad 3x-1=-(x+1).$$

**Étape 2 — Résoudre.**
$3x-1=x+1$ donne $2x=2$, soit $x=1$. $3x-1=-x-1$ donne $4x=0$, soit $x=0$. Ainsi $S=\{0\,;\,1\}$.

**Étape 3 — Tester les nombres proposés.**
A : en $x=-1$, $|-4|=4$ et $|0|=0$, donc $-1$ ne convient pas. B : $x=0$ convient car $|-1|=|1|=1$. C : $x=1$ convient car $|2|=|2|=2$. D : en $x=2$, $|5|=5$ et $|3|=3$, donc $2$ ne convient pas. Les solutions proposées sont $0$ et $1$.

> **Conclusion.** Les bonnes réponses sont la proposition B : « $0$ » et la proposition C : « $1$ ».`,
    r`**Étape 1 — Appliquer la règle.**
$$|2x+3|=|x-1| \iff 2x+3=x-1 \quad \text{ou} \quad 2x+3=-(x-1).$$

**Étape 2 — Résoudre.**
$2x+3=x-1$ donne $x=-4$. $2x+3=-x+1$ donne $3x=-2$, soit $x=-\frac{2}{3}$. L'ensemble des solutions est $S=\{-4\,;\,-\frac{2}{3}\}$.

**Étape 3 — Choisir la plus petite solution.**
Entre $-4$ et $-\frac{2}{3}$, la plus petite est $-4$. Vérification : $|2 \times (-4)+3|=|-5|=5$ et $|-4-1|=|-5|=5$.

> **Conclusion.** La plus petite solution est $\boxed{-4}$.`,
    r`**Étape 1 — Factoriser et écrire les deux cas.**
$x^2-1=(x-1)(x+1)$, donc :
$$|x^2-1|=|x-1| \iff x^2-1=x-1 \quad \text{ou} \quad x^2-1=-(x-1).$$

**Étape 2 — Résoudre chaque cas.**
$x^2-1=x-1 \iff x^2-x=0 \iff x(x-1)=0$, donc $x=0$ ou $x=1$. $x^2-1=-x+1 \iff x^2+x-2=0 \iff (x+2)(x-1)=0$, donc $x=-2$ ou $x=1$.

**Étape 3 — Réunir les solutions et éliminer.**
$S=\{-2\,;\,0\,;\,1\}$. B et C oublient une solution, D oublie $0$. Vérification : en $x=-2$, $|3|=3$ et $|-3|=3$ ; en $x=0$, $|-1|=| -1|=1$ ; en $x=1$, $|0|=0$. Seule A convient.

> **Conclusion.** La bonne réponse est la proposition A : « $\{-2\,;\,0\,;\,1\}$ ».`,
    r`**Étape 1 — Écrire les deux équations.**
$$|x+2|=|2x-5| \iff x+2=2x-5 \quad \text{ou} \quad x+2=-(2x-5).$$

**Étape 2 — Résoudre.**
$x+2=2x-5$ donne $x=7$. $x+2=-2x+5$ donne $3x=3$, soit $x=1$. Ainsi $S=\{1\,;\,7\}$.

**Étape 3 — Vérifier.**
En $x=1$ : $|3|=3$ et $|2-5|=|-3|=3$. En $x=7$ : $|9|=9$ et $|14-5|=|9|=9$. Les deux solutions annoncées conviennent : l'affirmation est vraie.

> **Conclusion.** La réponse est « vrai ».`,
    r`**Étape 1 — Écrire les deux équations.**
$$|3x+1|=|x-3| \iff 3x+1=x-3 \quad \text{ou} \quad 3x+1=-(x-3).$$

**Étape 2 — Résoudre.**
$3x+1=x-3$ donne $2x=-4$, soit $x=-2$. $3x+1=-x+3$ donne $4x=2$, soit $x=\frac{1}{2}$. Ainsi $S=\{-2\,;\,\frac{1}{2}\}$.

**Étape 3 — Calculer le produit.**
Le produit des solutions vaut $(-2) \times \frac{1}{2}=-1$. Vérification : $|3 \times (-2)+1|=|-5|=5$ et $|-2-3|=|-5|=5$ ; en $x=\frac{1}{2}$, $|\frac{5}{2}|=\frac{5}{2}$ et $|-\frac{5}{2}|=\frac{5}{2}$.

> **Conclusion.** Le produit des solutions est $\boxed{-1}$.`,
    r`**Étape 1 — Écrire les deux équations.**
$$|x+1|=|2x-1| \iff x+1=2x-1 \quad \text{ou} \quad x+1=-(2x-1).$$

**Étape 2 — Résoudre.**
$x+1=2x-1$ donne $x=2$. $x+1=-2x+1$ donne $3x=0$, soit $x=0$. Ainsi $S=\{0\,;\,2\}$.

**Étape 3 — Tester les nombres proposés.**
A : en $x=-1$, $|0|=0$ et $|-3|=3$ : non. B : $x=0$ convient car $|1|=|-1|=1$. C : en $x=1$, $|2|=2$ et $|1|=1$ : non. D : $x=2$ convient car $|3|=|3|=3$. Les solutions proposées sont $0$ et $2$.

> **Conclusion.** Les bonnes réponses sont la proposition B : « $0$ » et la proposition D : « $2$ ».`,
    r`**Étape 1 — Écrire les deux équations.**
$$|x^2-4|=|x+2| \iff x^2-4=x+2 \quad \text{ou} \quad x^2-4=-(x+2).$$

**Étape 2 — Résoudre chaque cas.**
$x^2-4=x+2 \iff x^2-x-6=0 \iff (x-3)(x+2)=0$, donc $x=3$ ou $x=-2$. $x^2-4=-x-2 \iff x^2+x-2=0 \iff (x+2)(x-1)=0$, donc $x=-2$ ou $x=1$.

**Étape 3 — Réunir et calculer la somme.**
$S=\{-2\,;\,1\,;\,3\}$. La somme vaut $(-2)+1+3=2$. Vérification : en $x=-2$, $|0|=|0|$ ; en $x=1$, $|-3|=|3|=3$ ; en $x=3$, $|5|=|5|=5$.

> **Conclusion.** La somme des solutions est $\boxed{2}$.`,
    r`**Étape 1 — Écrire les deux équations.**
$$|x^2-2x|=|x| \iff x^2-2x=x \quad \text{ou} \quad x^2-2x=-x.$$

**Étape 2 — Résoudre chaque cas.**
$x^2-2x=x \iff x^2-3x=0 \iff x(x-3)=0$, donc $x=0$ ou $x=3$. $x^2-2x=-x \iff x^2-x=0 \iff x(x-1)=0$, donc $x=0$ ou $x=1$. En réunissant : $S=\{0\,;\,1\,;\,3\}$.

**Étape 3 — Vérifier et éliminer.**
En $x=0$, les deux membres valent $0$. En $x=1$, $|-1|=|1|=1$. En $x=3$, $|3|=|3|=3$. A et C oublient une solution, D oublie $0$. Seule B convient.

> **Conclusion.** La bonne réponse est la proposition B : « $\{0\,;\,1\,;\,3\}$ ».`,
    r`**Étape 1 — Écrire les deux équations.**
$$|x^2-1|=|x+1| \iff x^2-1=x+1 \quad \text{ou} \quad x^2-1=-(x+1).$$

**Étape 2 — Résoudre chaque cas.**
$x^2-1=x+1 \iff x^2-x-2=0 \iff (x-2)(x+1)=0$, donc $x=2$ ou $x=-1$. $x^2-1=-x-1 \iff x^2+x=0 \iff x(x+1)=0$, donc $x=0$ ou $x=-1$.

**Étape 3 — Réunir et calculer la somme.**
$S=\{-1\,;\,0\,;\,2\}$. La somme vaut $(-1)+0+2=1$. Vérification : en $x=-1$, $|0|=|0|$ ; en $x=0$, $|-1|=|1|=1$ ; en $x=2$, $|3|=|3|=3$.

> **Conclusion.** La somme des solutions est $\boxed{1}$.`,
    r`**Étape 1 — Écrire les deux équations.**
$$|x^2-16|=|x-4| \iff x^2-16=x-4 \quad \text{ou} \quad x^2-16=-(x-4).$$

**Étape 2 — Résoudre chaque cas.**
$x^2-16=x-4 \iff x^2-x-12=0 \iff (x-4)(x+3)=0$, donc $x=4$ ou $x=-3$. $x^2-16=-x+4 \iff x^2+x-20=0 \iff (x-4)(x+5)=0$, donc $x=4$ ou $x=-5$.

**Étape 3 — Réunir et vérifier.**
$S=\{-5\,;\,-3\,;\,4\}$. En $x=-5$ : $|25-16|=|9|=9$ et $|-9|=9$. En $x=-3$ : $|9-16|=|7|=7$ et $|-7|=7$. En $x=4$ : $|0|=|0|=0$. Les trois valeurs conviennent : l'affirmation est vraie.

> **Conclusion.** La réponse est « vrai ».`,
    r`**Étape 1 — Étudier A et B.**
A : $|x+1|=|2x-1| \iff x+1=2x-1$ ou $x+1=-(2x-1)$, ce qui donne $x=2$ ou $x=0$. A a exactement deux solutions. B : $|x-3|=|2x| \iff x-3=2x$ ou $x-3=-2x$, ce qui donne $x=-3$ ou $x=1$. B a exactement deux solutions.

**Étape 2 — Étudier C.**
C : $|x^2-1|=|x-1|$ a été résolue par factorisation : $x=1$ ou $|x+1|=1$, donc $x=1$, $x=0$ ou $x=-2$. C a trois solutions et ne convient pas.

**Étape 3 — Étudier D et conclure.**
D : $|x^2-4|=|x+2| \iff x^2-4=x+2$ ou $x^2-4=-(x+2)$, ce qui donne $x=3$, $-2$, $1$ ou $-2$. D a trois solutions et ne convient pas. Les équations qui ont exactement deux solutions sont A et B.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $|x+1|=|2x-1|$ » et la proposition B : « $|x-3|=|2x|$ ».`,
  ],
  "2nde-equations-p8-s3": [
    r`**Étape 1 — Appliquer la règle pour $|X| \le r$.**
Pour $r=3>0$ :
$$|x| \le 3 \iff -3 \le x \le 3.$$

**Étape 2 — Identifier l'intervalle.**
L'ensemble des solutions est $S=[-3\,;\,3]$.

**Étape 3 — Chercher le plus grand réel.**
Le plus grand réel de l'intervalle $[-3\,;\,3]$ est son extrémité droite, $3$. Vérification : $|3|=3 \le 3$, tandis que $3{,}1$ donne $|3{,}1|=3{,}1>3$.

> **Conclusion.** Le plus grand réel solution est $\boxed{3}$.`,
    r`**Étape 1 — Appliquer la règle $|X| \le r$.**
Pour $r=4>0$ :
$$|x-2| \le 4 \iff -4 \le x-2 \le 4.$$

**Étape 2 — Isoler $x$.**
En ajoutant $2$ à chaque membre :
$$-4+2 \le x \le 4+2 \iff -2 \le x \le 6.$$
Ainsi $S=[-2\,;\,6]$.

**Étape 3 — Éliminer les autres propositions.**
B, $[-6\,;\,2]$, est centré en $0$ au lieu de $2$. C correspond à $|x-2| \ge 4$, pas à $|x-2| \le 4$. D, $[-4\,;\,4]$, oublie le décalage de $2$. Vérification : en $x=0$, $|0-2|=2 \le 4$. Seule A convient.

> **Conclusion.** La bonne réponse est la proposition A : « $[-2\,;\,6]$ ».`,
    r`**Étape 1 — Rappeler la règle.**
Pour $r>0$, $|x| \le r \iff -r \le x \le r$. C'est la traduction du fait que la distance de $x$ à $0$ est au plus $r$.

**Étape 2 — Appliquer avec $r=5$.**
$$|x| \le 5 \iff -5 \le x \le 5.$$
L'ensemble des solutions est donc $S=[-5\,;\,5]$.

**Étape 3 — Vérifier.**
Par exemple $x=4$ vérifie $|4|=4 \le 5$ et $-5 \le 4 \le 5$. En revanche $x=6$ donne $|6|=6>5$ et n'est pas dans $[-5\,;\,5]$. L'équivalence annoncée est vraie.

> **Conclusion.** La réponse est « vrai ».`,
    r`**Étape 1 — Appliquer la règle $|X|<r$.**
$$|x+1|<3 \iff -3<x+1<3.$$

**Étape 2 — Isoler $x$.**
En retranchant $1$ :
$$-3-1<x<3-1 \iff -4<x<2.$$
Ainsi $S=]-4\,;\,2[$.

**Étape 3 — Chercher le plus grand entier.**
Les entiers de $]-4\,;\,2[$ sont $-3,-2,-1,0,1$. Le plus grand d'entre eux est $1$. Vérification : $|1+1|=2<3$, alors que $|2+1|=3$ n'est pas strictement inférieur à $3$.

> **Conclusion.** Le plus grand entier solution est $\boxed{1}$.`,
    r`**Étape 1 — Appliquer la règle $|X|<r$.**
Pour $r=1>0$ :
$$|x-3|<1 \iff -1<x-3<1.$$

**Étape 2 — Isoler $x$.**
En ajoutant $3$ :
$$-1+3<x<1+3 \iff 2<x<4.$$
L'ensemble des solutions est $S=]2\,;\,4[$.

**Étape 3 — Éliminer les autres propositions.**
A, $[2\,;\,4]$, inclut les bornes $2$ et $4$ qui donnent $|2-3|=1$ et $|4-3|=1$, et non strictement moins de $1$. C correspond à l'extérieur de l'intervalle. D est faux car $3$ convient : $|3-3|=0<1$. Seule B convient.

> **Conclusion.** La bonne réponse est la proposition B : « $]2\,;\,4[$ ».`,
    r`**Étape 1 — Appliquer la règle $|X| \ge r$.**
Pour $r=2>0$ :
$$|x-1| \ge 2 \iff x-1 \le -2 \quad \text{ou} \quad x-1 \ge 2.$$

**Étape 2 — Résoudre les deux inéquations.**
$x-1 \le -2$ donne $x \le -1$. $x-1 \ge 2$ donne $x \ge 3$. Ainsi $S=]-\infty\,;\,-1] \cup [3\,;\,+\infty[$.

**Étape 3 — Chercher le plus petit entier strictement positif.**
Les entiers strictement positifs de $S$ sont ceux qui sont supérieurs ou égaux à $3$ : $3,4,5,\ldots$. Le plus petit est $3$. Vérification : $|3-1|=2 \ge 2$, tandis que $|2-1|=1<2$.

> **Conclusion.** Le plus petit entier strictement positif solution est $\boxed{3}$.`,
    r`**Étape 1 — Appliquer la règle $|X|>r$.**
Pour $r=3>0$ :
$$|x+2|>3 \iff x+2<-3 \quad \text{ou} \quad x+2>3.$$

**Étape 2 — Résoudre.**
$x+2<-3$ donne $x<-5$. $x+2>3$ donne $x>1$. L'ensemble des solutions est donc $S=]-\infty\,;\,-5[ \cup ]1\,;\,+\infty[$.

**Étape 3 — Éliminer les autres propositions.**
A est l'intervalle entre les bornes, qui correspond à $|x+2|<3$. B et D incluent les bornes $-5$ et $1$, pour lesquelles $|x+2|=3$ et non strictement plus de $3$. Seule C convient.

> **Conclusion.** La bonne réponse est la proposition C : « $]-\infty\,;\,-5[ \cup ]1\,;\,+\infty[$ ».`,
    r`**Étape 1 — Appliquer la règle $|X| \ge 1$.**
$$|x-4| \ge 1 \iff x-4 \le -1 \quad \text{ou} \quad x-4 \ge 1.$$

**Étape 2 — Résoudre.**
$x-4 \le -1$ donne $x \le 3$. $x-4 \ge 1$ donne $x \ge 5$. Ainsi $S=]-\infty\,;\,3] \cup [5\,;\,+\infty[$.

**Étape 3 — Vérifier.**
En $x=3$, $|3-4|=|-1|=1 \ge 1$ : la borne $3$ est incluse. En $x=5$, $|5-4|=1 \ge 1$ : la borne $5$ est incluse. En $x=4$, $|4-4|=0<1$ : $4$ n'est pas solution. L'ensemble annoncé est correct, l'affirmation est vraie.

> **Conclusion.** La réponse est « vrai ».`,
    r`**Étape 1 — Appliquer la règle $|X| \le 5$.**
$$|2x-1| \le 5 \iff -5 \le 2x-1 \le 5.$$

**Étape 2 — Isoler $x$.**
En ajoutant $1$ : $-4 \le 2x \le 6$. En divisant par $2$, qui est positif : $-2 \le x \le 3$. Donc $S=[-2\,;\,3]$.

**Étape 3 — Chercher le plus grand entier.**
Les entiers solutions sont $-2,-1,0,1,2,3$. Le plus grand est $3$. Vérification : $|2 \times 3-1|=|5|=5 \le 5$, tandis que $|2 \times 4-1|=7>5$.

> **Conclusion.** Le plus grand entier solution est $\boxed{3}$.`,
    r`**Étape 1 — Résoudre l'inéquation.**
$|x|<3 \iff -3<x<3$. L'ensemble des solutions est $S=]-3\,;\,3[$.

**Étape 2 — Tester les nombres proposés.**
A : $|-3|=3$, or $3$ n'est pas strictement inférieur à $3$, donc $-3$ ne convient pas. B : $|-2|=2<3$, donc $-2$ convient. C : $|0|=0<3$, donc $0$ convient. D : $|3|=3$ n'est pas strictement inférieur à $3$, donc $3$ ne convient pas.

**Étape 3 — Conclure.**
Les nombres proposés qui sont solutions sont $-2$ et $0$ : propositions B et C.

> **Conclusion.** Les bonnes réponses sont la proposition B : « $-2$ » et la proposition C : « $0$ ».`,
    r`**Étape 1 — Appliquer la règle $|X| \ge 4$.**
$$|3x+2| \ge 4 \iff 3x+2 \le -4 \quad \text{ou} \quad 3x+2 \ge 4.$$

**Étape 2 — Résoudre.**
$3x+2 \le -4$ donne $3x \le -6$, soit $x \le -2$. $3x+2 \ge 4$ donne $3x \ge 2$, soit $x \ge \frac{2}{3}$. Ainsi $S=]-\infty\,;\,-2] \cup [\frac{2}{3}\,;\,+\infty[$.

**Étape 3 — Chercher le plus petit entier strictement positif.**
Les entiers strictement positifs de $S$ sont ceux qui vérifient $x \ge \frac{2}{3}$ : $1,2,3,\ldots$. Le plus petit est $1$. Vérification : $|3 \times 1+2|=5 \ge 4$.

> **Conclusion.** Le plus petit entier strictement positif solution est $\boxed{1}$.`,
    r`**Étape 1 — Appliquer la règle $|X| \le 7$.**
$$|2x-3| \le 7 \iff -7 \le 2x-3 \le 7.$$

**Étape 2 — Isoler $x$.**
En ajoutant $3$ : $-4 \le 2x \le 10$. En divisant par $2$ : $-2 \le x \le 5$. L'ensemble des solutions est $S=[-2\,;\,5]$.

**Étape 3 — Éliminer les autres propositions.**
B, $[-5\,;\,2]$, ne convient pas : en $x=3$, $|6-3|=3 \le 7$ alors que $3 \notin [-5\,;\,2]$. C est l'ensemble extérieur, associé à $|2x-3| \ge 7$. D exclut à tort la borne $5$, or $|2 \times 5-3|=7 \le 7$. Seule A convient.

> **Conclusion.** La bonne réponse est la proposition A : « $[-2\,;\,5]$ ».`,
    r`**Étape 1 — Appliquer la règle $|X|>2$.**
$$|x+3|>2 \iff x+3<-2 \quad \text{ou} \quad x+3>2.$$

**Étape 2 — Résoudre.**
$x+3<-2$ donne $x<-5$. $x+3>2$ donne $x>-1$. Ainsi $S=]-\infty\,;\,-5[ \cup ]-1\,;\,+\infty[$.

**Étape 3 — Vérifier les bornes.**
En $x=-5$, $|-5+3|=|-2|=2$, qui n'est pas strictement supérieur à $2$ : la borne $-5$ est exclue. En $x=-1$, $|-1+3|=2$, donc $-1$ est exclu aussi. L'ensemble annoncé est bien correct, l'affirmation est vraie.

> **Conclusion.** La réponse est « vrai ».`,
    r`**Étape 1 — Appliquer la règle $|X| \le 2$.**
$$|5-x| \le 2 \iff -2 \le 5-x \le 2.$$

**Étape 2 — Isoler $x$.**
En retranchant $5$ : $-7 \le -x \le -3$. En multipliant par $-1$, on change le sens des inégalités : $3 \le x \le 7$. Donc $S=[3\,;\,7]$.

**Étape 3 — Compter les entiers solutions.**
Les entiers de $[3\,;\,7]$ sont $3,4,5,6,7$, soit $5$ entiers. Vérification : en $x=3$, $|5-3|=2 \le 2$ ; en $x=7$, $|5-7|=|-2|=2 \le 2$.

> **Conclusion.** Le nombre d'entiers solutions est $\boxed{5}$.`,
    r`**Étape 1 — Appliquer la règle $|X| \ge 3$.**
$$|2x-5| \ge 3 \iff 2x-5 \le -3 \quad \text{ou} \quad 2x-5 \ge 3.$$

**Étape 2 — Résoudre.**
$2x-5 \le -3$ donne $2x \le 2$, soit $x \le 1$. $2x-5 \ge 3$ donne $2x \ge 8$, soit $x \ge 4$. Ainsi $S=]-\infty\,;\,1] \cup [4\,;\,+\infty[$.

**Étape 3 — Tester les nombres proposés.**
A : $-1 \le 1$, donc $-1$ convient ; en effet $|-7|=7 \ge 3$. B : $0 \le 1$, donc $0$ convient ; $|-5|=5 \ge 3$. C : $2$ n'est ni inférieur ou égal à $1$, ni supérieur ou égal à $4$ : $|4-5|=1<3$, donc $2$ ne convient pas. D : $4 \ge 4$, donc $4$ convient ; $|8-5|=3 \ge 3$.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $-1$ », la proposition B : « $0$ » et la proposition D : « $4$ ».`,
    r`**Étape 1 — Appliquer la règle $|X| \le 5$.**
$$|3x-4| \le 5 \iff -5 \le 3x-4 \le 5.$$

**Étape 2 — Isoler $x$.**
En ajoutant $4$ : $-1 \le 3x \le 9$. En divisant par $3$ : $-\frac{1}{3} \le x \le 3$. Donc $S=[-\frac{1}{3}\,;\,3]$.

**Étape 3 — Compter les entiers solutions.**
Les entiers compris entre $-\frac{1}{3}$ et $3$ sont $0,1,2,3$, soit $4$ entiers. Vérification : en $x=0$, $|-4|=4 \le 5$ ; en $x=3$, $|9-4|=5 \le 5$ ; en $x=4$, $|12-4|=8>5$.

> **Conclusion.** Le nombre d'entiers solutions est $\boxed{4}$.`,
    r`**Étape 1 — Appliquer la règle $|X|>5$.**
$$|2x-1|>5 \iff 2x-1<-5 \quad \text{ou} \quad 2x-1>5.$$

**Étape 2 — Résoudre.**
$2x-1<-5$ donne $2x<-4$, soit $x<-2$. $2x-1>5$ donne $2x>6$, soit $x>3$. L'ensemble des solutions est $S=]-\infty\,;\,-2[ \cup ]3\,;\,+\infty[$.

**Étape 3 — Éliminer les autres propositions.**
A est l'intervalle intérieur, associé à $|2x-1|<5$. B et C incluent les bornes $-2$ et $3$, pour lesquelles $|2x-1|=5$, ce qui ne vérifie pas l'inégalité stricte. Seule D convient.

> **Conclusion.** La bonne réponse est la proposition D : « $]-\infty\,;\,-2[ \cup ]3\,;\,+\infty[$ ».`,
    r`**Étape 1 — Appliquer la règle $|X|<3$.**
$$|x^2-1|<3 \iff -3<x^2-1<3.$$

**Étape 2 — Résoudre le double encadrement.**
En ajoutant $1$ : $-2<x^2<4$. L'inégalité $x^2>-2$ est toujours vraie car un carré est positif ou nul. Il reste $x^2<4$, qui équivaut à $-2<x<2$. Ainsi $S=]-2\,;\,2[$.

**Étape 3 — Compter les entiers solutions.**
Les entiers de $]-2\,;\,2[$ sont $-1,0,1$, soit $3$ entiers. Vérification : en $x=1$, $|1-1|=0<3$ ; en $x=2$, $|4-1|=3$ n'est pas strictement inférieur à $3$.

> **Conclusion.** Le nombre d'entiers solutions est $\boxed{3}$.`,
    r`**Étape 1 — Appliquer la règle $|X|>3$.**
$$|x^2-1|>3 \iff x^2-1<-3 \quad \text{ou} \quad x^2-1>3.$$

**Étape 2 — Résoudre chaque cas.**
$x^2-1<-3$ donne $x^2<-2$, ce qui est impossible dans $\mathbb{R}$ car $x^2 \ge 0$. $x^2-1>3$ donne $x^2>4$, soit $x<-2$ ou $x>2$. Ainsi $S=]-\infty\,;\,-2[ \cup ]2\,;\,+\infty[$.

**Étape 3 — Vérifier.**
En $x=3$, $|9-1|=8>3$ : $3$ est bien solution. En $x=2$, $|4-1|=3$ n'est pas strictement supérieur à $3$ : $2$ est exclu. L'ensemble annoncé est correct, l'affirmation est vraie.

> **Conclusion.** La réponse est « vrai ».`,
    r`**Étape 1 — Appliquer la règle $|X| \le 5$.**
$$|x^2-4| \le 5 \iff -5 \le x^2-4 \le 5.$$

**Étape 2 — Résoudre le double encadrement.**
En ajoutant $4$ : $-1 \le x^2 \le 9$. L'inégalité $x^2 \ge -1$ est toujours vraie. Il reste $x^2 \le 9$, qui équivaut à $-3 \le x \le 3$. Ainsi $S=[-3\,;\,3]$.

**Étape 3 — Tester les nombres proposés.**
A : en $x=-4$, $|16-4|=12>5$, donc $-4$ ne convient pas. B : en $x=-2$, $|4-4|=0 \le 5$, donc $-2$ convient. C : en $x=0$, $|0-4|=4 \le 5$, donc $0$ convient. D : en $x=3$, $|9-4|=5 \le 5$, donc $3$ convient.

> **Conclusion.** Les bonnes réponses sont la proposition B : « $-2$ », la proposition C : « $0$ » et la proposition D : « $3$ ».`,
  ],
  "2nde-equations-p8-s4": [
    r`**Étape 1 — Rappeler le signe d'une valeur absolue.**
Pour tout réel $X$, $|X| \ge 0$. Une valeur absolue ne peut donc jamais être inférieure ou égale à un nombre strictement négatif.

**Étape 2 — Appliquer au cas $|x-3| \le -1$.**
Ici le second membre est $-1<0$. L'inéquation est donc impossible pour tout réel $x$ : $S=\varnothing$.

**Étape 3 — Éliminer les autres propositions.**
B, $\mathbb{R}$, correspondrait à $|x-3| \ge -1$, toujours vraie. C, $\{3\}$, est la solution de $|x-3| \le 0$. D est un intervalle qui ne convient pas : en $x=0$, $|0-3|=3 \not\le -1$. Seule A convient.

> **Conclusion.** La bonne réponse est la proposition A : « $\varnothing$ ».`,
    r`**Étape 1 — Utiliser la positivité de la valeur absolue.**
Pour tout réel $x$, on a $|x+5| \ge 0$.

**Étape 2 — Comparer avec le second membre.**
Puisque $0 > -2$, on a pour tout réel $x$ :
$$|x+5| \ge 0 > -2.$$
L'inéquation $|x+5| \ge -2$ est donc vérifiée par tout réel $x$, son ensemble de solutions est $\mathbb{R}$.

**Étape 3 — Vérifier sur des exemples.**
En $x=0$, $|5|=5 \ge -2$. En $x=-10$, $|-5|=5 \ge -2$. En $x=-5$, $|0|=0 \ge -2$. L'affirmation est vraie.

> **Conclusion.** La réponse est « vrai ».`,
    r`**Étape 1 — Utiliser la positivité de la valeur absolue.**
Pour tout réel $x$, $|x-4| \ge 0$. L'inéquation $|x-4| \le 0$ impose donc à la fois $|x-4| \ge 0$ et $|x-4| \le 0$, soit $|x-4|=0$.

**Étape 2 — Résoudre.**
$|x-4|=0 \iff x-4=0 \iff x=4$. L'ensemble des solutions est $S=\{4\}$.

**Étape 3 — Vérifier.**
En $x=4$, $|4-4|=0 \le 0$. Pour tout autre réel, $|x-4|>0$ et l'inéquation n'est pas vérifiée. La solution est donc unique.

> **Conclusion.** La solution est $\boxed{4}$.`,
    r`**Étape 1 — Utiliser la positivité de la valeur absolue.**
Pour tout réel $x$, $|2x+1| \ge 0$. L'inéquation $|2x+1| \ge 0$ est donc vérifiée pour tout réel $x$ : $S=\mathbb{R}$.

**Étape 2 — Éliminer les autres propositions.**
A, $\varnothing$, est faux car $x=0$ convient : $|1|=1 \ge 0$. C, $\{-\frac{1}{2}\}$, est l'ensemble des solutions de $|2x+1|=0$, pas de l'inéquation large. D, $[-\frac{1}{2}\,;\,+\infty[$, oublie les réels inférieurs à $-\frac{1}{2}$, par exemple $x=-2$ donne $|-3|=3 \ge 0$.

**Étape 3 — Conclure.**
Tous les réels conviennent : seule B donne le bon ensemble.

> **Conclusion.** La bonne réponse est la proposition B : « $\mathbb{R}$ ».`,
    r`**Étape 1 — Rappeler le signe d'une valeur absolue.**
Pour tout réel $X$, $|X| \ge 0$.

**Étape 2 — Comparer avec $-3$.**
Puisque $|x+2| \ge 0 > -3$, l'inégalité $|x+2| < -3$ ne peut jamais être vérifiée. L'ensemble des solutions est $S=\varnothing$.

**Étape 3 — Conclure sur le nombre de solutions.**
Aucun réel n'est solution : le nombre de solutions réelles est $0$.

> **Conclusion.** Le nombre de solutions est $\boxed{0}$.`,
    r`**Étape 1 — Utiliser la positivité de la valeur absolue.**
Pour tout réel $x$, $|x-1| \ge 0$.

**Étape 2 — Comparer avec $0$.**
L'inégalité demandée est $|x-1|<0$, c'est-à-dire une valeur absolue strictement négative. C'est impossible : pour tout réel $x$, $|x-1| \ge 0$.

**Étape 3 — Conclure.**
Aucun réel n'est solution, donc $S=\varnothing$. L'inéquation n'a effectivement aucune solution : l'affirmation est vraie.

> **Conclusion.** La réponse est « vrai ».`,
    r`**Étape 1 — Utiliser le cas limite $r=0$.**
Pour tout réel $X$, $|X| \le 0 \iff X=0$, car $|X| \ge 0$ et la seule façon d'avoir $|X| \le 0$ est $|X|=0$.

**Étape 2 — Résoudre.**
Ici $X=3x-2$ :
$$|3x-2| \le 0 \iff 3x-2=0 \iff 3x=2 \iff x=\frac{2}{3}.$$
L'ensemble des solutions est $S=\{\frac{2}{3}\}$.

**Étape 3 — Éliminer les autres propositions.**
B, $\varnothing$, est faux car $\frac{2}{3}$ convient. C, $\mathbb{R}$, est faux : en $x=0$, $|-2|=2>0$. D, $\{-\frac{2}{3}\}$, est faux : en $x=-\frac{2}{3}$, $|-2-2|=4>0$. Seule A convient.

> **Conclusion.** La bonne réponse est la proposition A : « $\{\frac{2}{3}\}$ ».`,
    r`**Étape 1 — Utiliser le cas limite $r=0$.**
$|x^2-9| \le 0 \iff x^2-9=0$, car une valeur absolue est positive ou nulle.

**Étape 2 — Résoudre.**
$x^2-9=(x-3)(x+3)=0 \iff x=3$ ou $x=-3$. L'ensemble des solutions est $S=\{-3\,;\,3\}$.

**Étape 3 — Choisir la plus grande solution.**
La plus grande solution est $3$. Vérification : $|3^2-9|=|0|=0 \le 0$ et $|(-3)^2-9|=0$.

> **Conclusion.** La plus grande solution est $\boxed{3}$.`,
    r`**Étape 1 — Montrer que l'inéquation est toujours vraie.**
Pour tout réel $x$, $|x-2| \ge 0$. L'inéquation $|x-2| \ge 0$ est donc vérifiée pour tout réel $x$ : $S=\mathbb{R}$.

**Étape 2 — Identifier les entiers de l'intervalle.**
Les entiers de $[-2\,;\,2]$ sont $-2,-1,0,1,2$. Comme tous les réels sont solutions, ces cinq entiers sont solutions.

**Étape 3 — Compter.**
Il y a $5$ entiers solutions. Vérification : en $x=-2$, $|-4|=4 \ge 0$ ; en $x=2$, $|0|=0 \ge 0$.

> **Conclusion.** Le nombre d'entiers solutions est $\boxed{5}$.`,
    r`**Étape 1 — Étudier A et B.**
A : $|x-1| \ge 0$ est vraie pour tout réel $x$, car une valeur absolue est toujours positive ou nulle. A convient. B : $|x+2| \le 0$ n'est vraie que pour $x=-2$, car elle impose $|x+2|=0$. B ne convient pas.

**Étape 2 — Étudier C.**
C : $|x| \ge -5$. Or $|x| \ge 0$ et $0 > -5$, donc $|x| \ge -5$ est vraie pour tout réel $x$. C convient.

**Étape 3 — Étudier D et conclure.**
D : $|x-3| < 0$ est impossible car une valeur absolue est toujours positive ou nulle. D ne convient pas. Les inéquations toujours vraies sont A et C.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $|x-1| \ge 0$ » et la proposition C : « $|x| \ge -5$ ».`,
    r`**Étape 1 — Rappeler le signe d'une valeur absolue.**
Pour tout réel $X$, $|X| \ge 0$.

**Étape 2 — Comparer avec $-1$.**
Puisque $|x^2-4| \ge 0 > -1$, l'inégalité $|x^2-4| \le -1$ n'est jamais vérifiée. L'ensemble des solutions est $S=\varnothing$.

**Étape 3 — Conclure sur le nombre de solutions.**
Il n'existe aucun réel solution : le nombre de solutions réelles est $0$.

> **Conclusion.** Le nombre de solutions est $\boxed{0}$.`,
    r`**Étape 1 — Utiliser le cas limite $r=0$.**
$|x^2-1| \le 0 \iff x^2-1=0$, car la valeur absolue est toujours positive ou nulle.

**Étape 2 — Résoudre.**
$x^2-1=(x-1)(x+1)=0 \iff x=1$ ou $x=-1$. L'ensemble des solutions est $S=\{-1\,;\,1\}$.

**Étape 3 — Éliminer les autres propositions.**
B, $\{1\}$, oublie $-1$ ; en $x=-1$, $|1-1|=0 \le 0$, donc $-1$ convient. C, $\varnothing$, est faux car $1$ et $-1$ conviennent. D, $\mathbb{R}$, est faux : en $x=0$, $|0-1|=1>0$. Seule A convient.

> **Conclusion.** La bonne réponse est la proposition A : « $\{-1\,;\,1\}$ ».`,
    r`**Étape 1 — Étudier le signe de $x^2+1$.**
Pour tout réel $x$, $x^2 \ge 0$, donc $x^2+1 \ge 1>0$.

**Étape 2 — En déduire la valeur absolue.**
Comme $x^2+1$ est strictement positif, $|x^2+1|=x^2+1 \ge 1$. L'inéquation $|x^2+1| \le 0$ est donc impossible : $S=\varnothing$, et non $\mathbb{R}$.

**Étape 3 — Vérifier.**
En $x=0$, $|0+1|=1 \not\le 0$. En $x=1$, $|1+1|=2 \not\le 0$. Aucun réel n'est solution : l'affirmation est fausse.

> **Conclusion.** La réponse est « faux ».`,
    r`**Étape 1 — Montrer que l'inéquation est toujours vraie.**
Pour tout réel $x$, $|3x+6| \ge 0 > -4$. L'inéquation $|3x+6| \ge -4$ est donc vérifiée pour tout réel $x$ : $S=\mathbb{R}$.

**Étape 2 — Identifier les entiers de l'intervalle.**
Les entiers de $[-3\,;\,3]$ sont $-3,-2,-1,0,1,2,3$. Tous sont solutions puisque tout réel l'est.

**Étape 3 — Compter.**
Il y a $7$ entiers solutions. Vérification : en $x=-3$, $|-9+6|=|-3|=3 \ge -4$ ; en $x=3$, $|9+6|=15 \ge -4$.

> **Conclusion.** Le nombre d'entiers solutions est $\boxed{7}$.`,
    r`**Étape 1 — Étudier A.**
A : $|x| \le 0 \iff x=0$. L'ensemble des solutions est $\{0\}$, et non $\mathbb{R}$. A ne convient pas.

**Étape 2 — Étudier B et C.**
B : $|x-3| \ge -2$. Or $|x-3| \ge 0 > -2$, donc cette inéquation est vraie pour tout réel $x$ : $S=\mathbb{R}$. B convient. C : $|x-2| < -1$ est impossible car une valeur absolue est positive ou nulle : $S=\varnothing$. C ne convient pas.

**Étape 3 — Étudier D et conclure.**
D : $|x+1| \ge 0$ est vraie pour tout réel $x$, puisqu'une valeur absolue est toujours positive ou nulle : $S=\mathbb{R}$. D convient. Les inéquations de solution $\mathbb{R}$ sont B et D.

> **Conclusion.** Les bonnes réponses sont la proposition B : « $|x-3| \ge -2$ » et la proposition D : « $|x+1| \ge 0$ ».`,
    r`**Étape 1 — Reconnaître un carré parfait.**
$x^2-6x+9=(x-3)^2$. Pour tout réel $x$, $(x-3)^2 \ge 0$, donc :
$$|x^2-6x+9|=|(x-3)^2|=(x-3)^2.$$

**Étape 2 — Résoudre l'inéquation.**
$(x-3)^2 \le 0$ avec $(x-3)^2 \ge 0$ impose $(x-3)^2=0$, soit $x-3=0$, donc $x=3$.

**Étape 3 — Vérifier.**
En $x=3$ : $|9-18+9|=|0|=0 \le 0$. Pour tout autre réel, $(x-3)^2>0$, donc l'inégalité stricte dans l'autre sens exclut ces valeurs. L'unique solution est $3$.

> **Conclusion.** La solution est $\boxed{3}$.`,
    r`**Étape 1 — Étudier le signe du trinôme.**
$x^2-2x+2=(x-1)^2+1$. Pour tout réel $x$, $(x-1)^2 \ge 0$, donc $x^2-2x+2 \ge 1>0$.

**Étape 2 — En déduire la valeur absolue.**
Comme $x^2-2x+2>0$, on a $|x^2-2x+2|=x^2-2x+2 \ge 1$. L'inéquation $|x^2-2x+2| \le 0$ est donc impossible : $S=\varnothing$.

**Étape 3 — Éliminer les autres propositions.**
A, $\{1\}$, est faux : en $x=1$, le trinôme vaut $1-2+2=1$ et $|1|=1>0$. B, $\{0\,;\,2\}$, est faux : en $x=0$, $|2|=2>0$. D, $\mathbb{R}$, oublie la condition $\le 0$. Seule C convient.

> **Conclusion.** La bonne réponse est la proposition C : « $\varnothing$ ».`,
    r`**Étape 1 — Utiliser la positivité de la valeur absolue.**
Pour tout réel $x$, $|x^2-5x+6| \ge 0$. L'inéquation $|x^2-5x+6| \ge 0$ est donc vérifiée pour tout réel $x$ : $S=\mathbb{R}$.

**Étape 2 — Identifier les entiers de l'intervalle.**
Les entiers de $[0\,;\,5]$ sont $0,1,2,3,4,5$. Tous sont solutions puisque tout réel l'est.

**Étape 3 — Compter.**
Il y a $6$ entiers solutions. Vérification : en $x=2$, $|4-10+6|=0 \ge 0$ ; en $x=0$, $|6|=6 \ge 0$.

> **Conclusion.** Le nombre d'entiers solutions est $\boxed{6}$.`,
    r`**Étape 1 — Étudier le signe du trinôme.**
$x^2-4x+5=(x-2)^2+1$. Pour tout réel $x$, $(x-2)^2 \ge 0$, donc $x^2-4x+5 \ge 1>0$.

**Étape 2 — En déduire la valeur absolue.**
Comme $x^2-4x+5$ est strictement positif, $|x^2-4x+5|=x^2-4x+5 \ge 1$. Cette quantité ne peut jamais être strictement négative : l'inéquation $|x^2-4x+5|<0$ n'a aucune solution, $S=\varnothing$.

**Étape 3 — Conclure.**
L'ensemble des solutions est bien $\varnothing$ : l'affirmation est vraie.

> **Conclusion.** La réponse est « vrai ».`,
    r`**Étape 1 — Étudier A et B.**
A : $|x^2-1| \le 0 \iff x^2-1=0 \iff x=-1$ ou $x=1$. Cette inéquation a deux solutions, donc A ne convient pas. B : $|x+1| \le -2$ est impossible car une valeur absolue est positive ou nulle. B a zéro solution et ne convient pas.

**Étape 2 — Étudier C.**
C : $|x-4| \le 0 \iff x-4=0 \iff x=4$. Cette inéquation a exactement une solution. C convient.

**Étape 3 — Étudier D et conclure.**
D : $|2x+1| \le 0 \iff 2x+1=0 \iff x=-\frac{1}{2}$. Cette inéquation a exactement une solution. D convient. Les inéquations à solution unique sont C et D.

> **Conclusion.** Les bonnes réponses sont la proposition C : « $|x-4| \le 0$ » et la proposition D : « $|2x+1| \le 0$ ».`,
  ],
  "2nde-equations-p9-s0": [
    r`**Étape 1 — Transposer et factoriser.**
On ne divise pas par $x$, car $x$ peut être nul. On écrit $x^2-3x = 0$, puis $x(x-3) = 0$.

**Étape 2 — Utiliser le produit nul.**
Un produit est nul si et seulement si l'un de ses facteurs est nul : $x = 0$ ou $x-3 = 0$, donc $x = 0$ ou $x = 3$.

**Étape 3 — Éliminer les distracteurs.**
A oublie la solution $0$ perdue en divisant par $x$. C oublie $3$. D donne des solutions de $x^2 = -9$, qui n'existe pas. B est correcte.

> **Conclusion.** La bonne réponse est la proposition B : « $S=\{0\,;\,3\}$ ».`,
    r`**Étape 1 — Résoudre l'équation.**
$x^2 = 9$ équivaut à $x = \sqrt{9}$ ou $x = -\sqrt{9}$, c'est-à-dire $x = 3$ ou $x = -3$. L'ensemble des solutions est $S = \{-3\,;\,3\}$.

**Étape 2 — Calculer la somme.**
$$-3 + 3 = 0.$$

**Étape 3 — Vérifier.**
Pour $x = 3$ : $3^2 = 9$. Pour $x = -3$ : $(-3)^2 = 9$. Les deux solutions conviennent ; oublier $-3$ donnerait une somme fausse égale à $3$.

> **Conclusion.** La somme des solutions est $\boxed{0}$.`,
    r`**Étape 1 — Rappeler le signe d'un carré.**
Pour tout réel $x$, $x^2 \ge 0$. Un carré ne peut donc jamais être égal à un nombre strictement négatif.

**Étape 2 — Conclure pour $x^2 = -3$.**
Comme $-3 < 0$, l'équation $x^2 = -3$ n'a aucune solution réelle. Son ensemble de solutions est $S = \varnothing$.

**Étape 3 — Éviter le piège.**
Écrire $x = -\sqrt{3}$ est faux : $(-\sqrt{3})^2 = 3$ et non $-3$. De même, $\sqrt{-3}$ n'existe pas dans $\mathbb{R}$.

> **Conclusion.** La réponse est « non » : l'équation $x^2 = -3$ n'a aucune solution réelle.`,
    r`**Étape 1 — Isoler $x$ en divisant par $-3$.**
On divise les deux membres de $-3x > 9$ par $-3$, qui est strictement négatif : le sens de l'inégalité change. On obtient $x < \frac{9}{-3}$, soit $x < -3$.

**Étape 2 — Écrire l'ensemble des solutions.**
Les réels strictement inférieurs à $-3$ forment l'intervalle $]-\infty\,;\,-3[$.

**Étape 3 — Vérifier.**
Pour $x = -4$ : $-3 \times (-4) = 12 > 9$, vrai. Pour $x = 0$ : $-3 \times 0 = 0 > 9$, faux. A est correcte ; B, C et D correspondent à un sens non inversé ou à une erreur de calcul.

> **Conclusion.** La bonne réponse est la proposition A : « $]-\infty\,;\,-3[$ ».`,
    r`**Étape 1 — Utiliser le produit nul.**
$(x-1)(x-3) = 0$ équivaut à $x-1 = 0$ ou $x-3 = 0$, donc $x = 1$ ou $x = 3$.

**Étape 2 — Comparer les solutions.**
Les solutions sont $1$ et $3$. La plus petite est $1$.

**Étape 3 — Vérifier.**
Pour $x = 1$ : $(1-1)(1-3) = 0 \times (-2) = 0$. Pour $x = 3$ : $(3-1)(3-3) = 2 \times 0 = 0$. Les deux solutions sont bien $1$ et $3$.

> **Conclusion.** La plus petite solution est $\boxed{1}$.`,
    r`**Étape 1 — Identifier l'erreur.**
Diviser par $x-1$ suppose que $x-1 \ne 0$, c'est-à-dire $x \ne 1$. On exclut donc le cas $x = 1$ sans avoir vérifié s'il est solution.

**Étape 2 — Vérifier $x = 1$.**
Pour $x = 1$ : le membre de gauche vaut $(1-1)(1-3) = 0$ et le membre de droite vaut $(1-1)(2 \times 1+5) = 0$. L'égalité est vraie : $x = 1$ est solution.

**Étape 3 — Conclure.**
En divisant par $x-1$, on obtient $x-3 = 2x+5$, soit $x = -8$, et on perd la solution $x = 1$. Il faut transposer puis factoriser par $x-1$.

> **Conclusion.** La bonne réponse est la proposition B : « on perd la solution $x=1$ ».`,
    r`**Étape 1 — Transposer tous les termes.**
$$(x-1)(x-3) - (x-1)(2x+5) = 0.$$

**Étape 2 — Factoriser par $x-1$.**
$$(x-1)\bigl[(x-3)-(2x+5)\bigr] = (x-1)(-x-8) = 0.$$
Un produit est nul si et seulement si $x-1 = 0$ ou $-x-8 = 0$, donc $x = 1$ ou $x = -8$.

**Étape 3 — Calculer la somme et vérifier.**
$$1 + (-8) = -7.$$
Pour $x = -8$ : $(-9)(-11) = 99$ des deux côtés. Pour $x = 1$ : $0 = 0$. Les deux solutions conviennent.

> **Conclusion.** La somme des solutions est $\boxed{-7}$.`,
    r`**Étape 1 — Rappeler la règle du produit nul.**
Un produit $AB$ est nul si et seulement si $A = 0$ ou $B = 0$. En revanche, $AB = 2$ n'entraîne pas $A = 2$ ou $B = 2$.

**Étape 2 — Donner un contre-exemple.**
Prenons $x = 0$ : $(0-1)(0-2) = (-1)(-2) = 2$. Pourtant $x-1 = -1 \ne 2$ et $x-2 = -2 \ne 2$.

**Étape 3 — Conclure.**
L'équivalence proposée est donc fausse. Pour résoudre $(x-1)(x-2) = 2$, il faut développer puis transposer, ce qui donne $x^2-3x = 0$, soit $x = 0$ ou $x = 3$.

> **Conclusion.** La réponse est « non » : $AB = 2$ n'implique pas $A = 2$ ou $B = 2$.`,
    r`**Étape 1 — Vérifier A et B.**
A : $x^2 = 4$ donne $x = 2$ ou $x = -2$, donc $S = \{-2\,;\,2\}$ : A est vraie. B : $x^2 = -4$ n'a aucune solution réelle car un carré est positif ou nul : B est fausse.

**Étape 2 — Vérifier C et D.**
C : $(x-2)(x+2) = 0$ donne $x = 2$ ou $x = -2$ : C est vraie. D : $x^2 = 2$ donne $x = \sqrt{2}$ ou $x = -\sqrt{2}$, et non $-2$ et $2$ : D est fausse.

**Étape 3 — Conclure.**
Les équations qui ont pour ensemble de solutions $\{-2\,;\,2\}$ sont A et C.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $x^2 = 4$ » et la proposition C : « $(x-2)(x+2) = 0$ ».`,
    r`**Étape 1 — Développer et transposer.**
$$(x-1)(x-2) = 2 \iff x^2-3x+2 = 2 \iff x^2-3x = 0.$$

**Étape 2 — Factoriser.**
$x^2-3x = x(x-3) = 0$, donc $x = 0$ ou $x = 3$.

**Étape 3 — Comparer et vérifier.**
Les solutions sont $0$ et $3$ ; la plus petite est $0$. Vérification : $(0-1)(0-2) = 2$ et $(3-1)(3-2) = 2 \times 1 = 2$. Les deux solutions conviennent. On remarque que $x = 1$ et $x = 2$ ne sont pas solutions, car ils annulent le produit au lieu de lui donner la valeur $2$.

> **Conclusion.** La plus petite solution est $\boxed{0}$.`,
    r`**Étape 1 — Déterminer la valeur interdite.**
Le quotient $\frac{x^2-4}{x-2}$ existe si et seulement si $x-2 \ne 0$, c'est-à-dire $x \ne 2$.

**Étape 2 — Résoudre l'équation du numérateur.**
$x^2-4 = 0$ équivaut à $(x-2)(x+2) = 0$, donc $x = 2$ ou $x = -2$.

**Étape 3 — Écarter la valeur interdite.**
La valeur $x = 2$ annule aussi le dénominateur : elle est interdite. Il reste $S = \{-2\}$. A accepte à tort $2$, B ne garde que la valeur interdite, D est vide à tort. C est correcte.

> **Conclusion.** La bonne réponse est la proposition C : « $S=\{-2\}$ ».`,
    r`**Étape 1 — Déterminer la valeur interdite.**
Le quotient existe si et seulement si $x-3 \ne 0$, donc $x \ne 3$.

**Étape 2 — Résoudre l'équation du numérateur.**
$x^2-9 = (x-3)(x+3) = 0$ donne $x = 3$ ou $x = -3$.

**Étape 3 — Écarter la valeur interdite et calculer la somme.**
La valeur $x = 3$ est interdite, donc $S = \{-3\}$. La somme des solutions vaut $-3$. Vérification : pour $x = -3$, le numérateur vaut $0$ et le dénominateur vaut $-6 \ne 0$.

> **Conclusion.** La somme des solutions est $\boxed{-3}$.`,
    r`**Étape 1 — Rappeler la notation de l'ensemble vide.**
L'ensemble vide, qui ne contient aucun élément, se note $\varnothing$ ou $\{\}$.

**Étape 2 — Analyser $\{\varnothing\}$.**
L'écriture $\{\varnothing\}$ désigne un ensemble qui contient un élément : l'ensemble vide lui-même. Ce n'est donc pas l'ensemble vide, mais un ensemble à un élément.

**Étape 3 — Conclure.**
Écrire $S = \{\varnothing\}$ pour signifier qu'il n'y a pas de solution est une erreur : il faut écrire $S = \varnothing$.

> **Conclusion.** La réponse est « non » : l'ensemble vide s'écrit $\varnothing$ ou $\{\}$, pas $\{\varnothing\}$.`,
    r`**Étape 1 — Vérifier A et B.**
A : $\varnothing$ est la notation usuelle de l'ensemble vide : vraie. B : $\{\}$ est une autre écriture de l'ensemble vide, un ensemble sans élément : vraie.

**Étape 2 — Réfuter C.**
C : $\{\varnothing\}$ est un ensemble qui contient un élément, à savoir l'ensemble vide. Il n'est donc pas vide : fausse.

**Étape 3 — Réfuter D.**
D : $\{0\}$ contient l'élément $0$, ce n'est pas l'ensemble vide : fausse. Les bonnes écritures sont A et B.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $\varnothing$ » et la proposition B : « $\{\}$ ».`,
    r`**Étape 1 — Traduire l'inégalité stricte.**
$x < 2$ signifie que $x$ est strictement inférieur à $2$. La valeur $2$ n'est donc pas solution.

**Étape 2 — Écrire l'intervalle.**
Les réels strictement inférieurs à $2$ forment $]-\infty\,;\,2[$. Le crochet est ouvert en $2$ et toujours ouvert en $-\infty$.

**Étape 3 — Éliminer les distracteurs.**
A inclut à tort la borne $2$ ; B et C correspondent aux réels supérieurs ou égaux à $2$. D est correcte.

> **Conclusion.** La bonne réponse est la proposition D : « $]-\infty\,;\,2[$ ».`,
    r`**Étape 1 — Ne pas multiplier par $x$.**
Le signe de $x$ est inconnu : multiplier par $x$ changerait ou non le sens de l'inégalité selon le signe de $x$. On ramène tout dans le membre de gauche :
$$\frac{x-1}{x} - 2 = \frac{x-1-2x}{x} = \frac{-x-1}{x}.$$

**Étape 2 — Dresser le tableau de signes.**
Le numérateur $-x-1$ s'annule en $-1$ et est positif avant, négatif après. Le dénominateur $x$ s'annule en $0$ (valeur interdite) et est négatif avant, positif après. Le quotient est positif sur $]-1\,;\,0[$.

**Étape 3 — Vérifier et éliminer les distracteurs.**
Pour $x = -0{,}5$ : $\frac{-1{,}5}{-0{,}5} = 3 > 2$, vrai. Pour $x = 1$ : $0 > 2$, faux. B, C et D sont fausses ; A est correcte.

> **Conclusion.** La bonne réponse est la proposition A : « $]-1\,;\,0[$ ».`,
    r`**Étape 1 — Étudier le signe du quotient.**
Le quotient $\frac{x-1}{x+2}$ existe pour $x \ne -2$. Le numérateur s'annule en $1$ et le dénominateur en $-2$, valeur interdite. Le quotient est positif ou nul pour $x < -2$ ou $x \ge 1$.

**Étape 2 — Restreindre à l'intervalle $[-5\,;\,5]$.**
Pour $x < -2$ : les entiers $-5$, $-4$ et $-3$ conviennent, soit $3$ valeurs. Pour $x \ge 1$ : les entiers $1$, $2$, $3$, $4$ et $5$ conviennent, soit $5$ valeurs.

**Étape 3 — Compter et vérifier.**
Au total, $3+5 = 8$ entiers conviennent. La valeur $-2$ est exclue car elle annule le dénominateur ; le crochet en $-2$ est donc ouvert malgré l'inégalité large.

> **Conclusion.** Il y a $\boxed{8}$ entiers solutions.`,
    r`**Étape 1 — Vérifier A et B.**
A : si $x = 2$, alors $x^2 = 4$ : l'implication est vraie. B : si $x^2 = 4$, alors $x = 2$ ou $x = -2$ ; $x = -2$ est un contre-exemple, donc l'implication est fausse.

**Étape 2 — Vérifier C.**
C : $x^2 = 4$ équivaut à $x = 2$ ou $x = -2$ : c'est la résolution complète de l'équation, donc C est vraie.

**Étape 3 — Réfuter D.**
D : l'équivalence $x = 2 \Leftrightarrow x^2 = 4$ est fausse car la réciproque n'est pas vraie ($x = -2$). Les bonnes réponses sont A et C.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $x = 2 \Rightarrow x^2 = 4$ » et la proposition C : « $x^2 = 4$ équivaut à $x = 2$ ou $x = -2$ ».`,
    r`**Étape 1 — Chercher la racine.**
$5-2x = 0$ équivaut à $2x = 5$, soit $x = \frac{5}{2}$.

**Étape 2 — Déterminer le signe.**
Le coefficient de $x$ est $a = -2 < 0$. Le binôme est donc positif avant sa racine et négatif après : positif sur $]-\infty\,;\,\frac{5}{2}[$, négatif sur $]\frac{5}{2}\,;\,+\infty[$.

**Étape 3 — Vérifier.**
Pour $x = 0 < \frac{5}{2}$ : $5-2 \times 0 = 5 > 0$. Pour $x = 3 > \frac{5}{2}$ : $5-2 \times 3 = -1 < 0$. La ligne de signe est bien positive avant, négative après.

> **Conclusion.** La bonne réponse est la proposition B : « positif avant $\frac{5}{2}$, négatif après ».`,
    r`**Étape 1 — Développer et simplifier.**
$$x^2+(x+1)^2 = 25 \iff x^2+x^2+2x+1 = 25 \iff 2x^2+2x-24 = 0.$$
En divisant par $2$ : $x^2+x-12 = 0$.

**Étape 2 — Factoriser et résoudre.**
$(x+4)(x-3) = 0$ donne $x = -4$ ou $x = 3$.

**Étape 3 — Écarter la valeur impossible.**
$x$ est une longueur, donc $x > 0$ : la solution $x = -4$ est rejetée. On retient $x = 3$, et l'autre côté vaut $x+1 = 4$. Vérification : $3^2+4^2 = 9+16 = 25$.

> **Conclusion.** La valeur positive retenue est $\boxed{3}$.`,
  ],
  "2nde-equations-p10-s0": [
    r`**Étape 1 — Appliquer la règle du produit nul.**
Un produit de facteurs est nul si et seulement si l'un au moins des facteurs est nul :
$$(x-2)(x+5)=0 \iff x-2=0 \quad \text{ou} \quad x+5=0.$$

**Étape 2 — Résoudre chaque équation.**
$x-2=0 \iff x=2$ et $x+5=0 \iff x=-5$. Les deux solutions sont donc $2$ et $-5$.

**Étape 3 — Éliminer les autres propositions.**
L'ensemble des solutions est $S=\{2\,;\,-5\}$. A et C comportent une erreur de signe, et D est l'ensemble des solutions de $(x+2)(x+5)=0$. La proposition B est la seule correcte.

> **Conclusion.** La bonne réponse est la proposition B : « $\{2\,;\,-5\}$ ».`,
    r`**Étape 1 — Appliquer la règle du produit nul.**
$$(2x-3)(x+4)=0 \iff 2x-3=0 \quad \text{ou} \quad x+4=0.$$

**Étape 2 — Résoudre chaque facteur.**
$2x-3=0 \iff 2x=3 \iff x=\frac32$. Ensuite, $x+4=0 \iff x=-4$.

**Étape 3 — Calculer la somme.**
$$\frac32+(-4)=\frac32-\frac82=-\frac52=-2.5.$$
On contrôle en remplaçant : pour $x=\frac32$, le premier facteur vaut $0$ ; pour $x=-4$, le second vaut $0$.

> **Conclusion.** La somme des solutions est $\boxed{-2.5}$.`,
    r`**Étape 1 — Appliquer la règle du produit nul.**
Un produit de trois facteurs est nul si et seulement si l'un des trois facteurs est nul :
$$(x-1)(x+2)(x-3)=0 \iff x-1=0 \ \text{ou}\ x+2=0 \ \text{ou}\ x-3=0.$$

**Étape 2 — Résoudre chaque équation.**
On obtient $x=1$, $x=-2$ et $x=3$.

**Étape 3 — Compter les solutions.**
Les trois valeurs $1$, $-2$ et $3$ sont distinctes : l'équation admet donc 3 solutions réelles. Un produit de trois facteurs du premier degré distincts donne bien trois solutions.

> **Conclusion.** L'équation admet 3 solutions réelles.`,
    r`**Étape 1 — Écrire la condition.**
Un produit est nul si et seulement si l'un de ses facteurs est nul :
$$(x+1)(2x-5)=0 \iff x+1=0 \quad \text{ou} \quad 2x-5=0.$$

**Étape 2 — Résoudre.**
$x+1=0 \iff x=-1$, et $2x-5=0 \iff 2x=5 \iff x=\frac52$.

**Étape 3 — Vérifier les propositions.**
A : $x=-1$ annule le premier facteur, donc A est vraie. B : $x=\frac52$ annule le second facteur, donc B est vraie. C : pour $x=1$, on obtient $2 \times (-3)=-6 \ne 0$, C est fausse. D : $x=-\frac52$ donne $(-\frac32)(-10)=15 \ne 0$, D est fausse.

> **Conclusion.** Les bonnes réponses sont les propositions A : « $x=-1$ » et B : « $x=\frac52$ ».`,
    r`**Étape 1 — Factoriser $x^2-9$.**
On reconnaît une différence de carrés : $x^2-9=x^2-3^2=(x-3)(x+3)$. L'équation devient
$$(x-3)(x+3)=0.$$

**Étape 2 — Résoudre.**
Un produit est nul si et seulement si l'un de ses facteurs est nul : $x-3=0 \iff x=3$, ou $x+3=0 \iff x=-3$.

**Étape 3 — Éliminer les autres propositions.**
L'ensemble des solutions est $S=\{-3\,;\,3\}$, ce qui est la proposition A. B oublie la solution $-3$ ; C confond $x$ et $x^2$ ; D est faux car $0^2-9=-9 \ne 0$.

> **Conclusion.** La bonne réponse est la proposition A : « $\{-3\,;\,3\}$ ».`,
    r`**Étape 1 — Factoriser $x^2-4$.**
On reconnaît une différence de carrés : $x^2-4=(x-2)(x+2)$. L'équation s'écrit donc
$$(x-3)(x-2)(x+2)=0.$$

**Étape 2 — Résoudre chaque facteur.**
Un produit de facteurs est nul si et seulement si l'un des facteurs est nul :
$$x-3=0 \iff x=3, \quad x-2=0 \iff x=2, \quad x+2=0 \iff x=-2.$$

**Étape 3 — Calculer la somme.**
Les solutions sont $3$, $2$ et $-2$, donc
$$3+2+(-2)=3.$$
Les termes $2$ et $-2$ s'annulent : la somme vaut bien $3$.

> **Conclusion.** La somme des solutions est $\boxed{3}$.`,
    r`**Étape 1 — Tout ramener dans le même membre.**
On ne divise jamais par $x-1$, car $x-1$ peut être nul. On transpose :
$$x^2-1-(x-1)(2x+3)=0.$$

**Étape 2 — Factoriser par $x-1$.**
On écrit $x^2-1=(x-1)(x+1)$, donc
$$(x-1)(x+1)-(x-1)(2x+3)=0 \iff (x-1)\big[(x+1)-(2x+3)\big]=0.$$
Le crochet vaut $x+1-2x-3=-x-2$, donc $(x-1)(-x-2)=0$.

**Étape 3 — Résoudre et vérifier.**
$x-1=0 \iff x=1$ ou $-x-2=0 \iff x=-2$. Vérification pour $x=-2$ : $(-2)^2-1=3$ et $(-3)(-1)=3$. L'ensemble des solutions est $S=\{-2\,;\,1\}$, c'est la proposition A.

> **Conclusion.** La bonne réponse est la proposition A : « $\{1\,;\,-2\}$ ».`,
    r`**Étape 1 — Transposer et factoriser.**
On ramène tout dans le premier membre :
$$(x+3)^2-(x+3)(2x-1)=0.$$
Le facteur $x+3$ est commun :
$$(x+3)\big[(x+3)-(2x-1)\big]=0.$$

**Étape 2 — Simplifier le crochet.**
$$(x+3)-(2x-1)=x+3-2x+1=4-x.$$
L'équation équivaut donc à $(x+3)(4-x)=0$, d'où $x=-3$ ou $x=4$.

**Étape 3 — Calculer la somme.**
$$(-3)+4=1.$$
Contrôle direct pour $x=4$ : $(7)^2=49$ et $(7)(7)=49$. Pour $x=-3$, les deux membres sont nuls.

> **Conclusion.** La somme des solutions est $\boxed{1}$.`,
    r`**Étape 1 — Reconnaître un carré parfait.**
On a $x^2-2x+1=(x-1)^2$. L'équation devient
$$(x-1)^2(x+4)=0.$$

**Étape 2 — Appliquer la règle du produit nul.**
Un produit est nul si et seulement si l'un de ses facteurs est nul :
$$(x-1)^2=0 \iff x=1 \quad \text{ou} \quad x+4=0 \iff x=-4.$$

**Étape 3 — Vérifier les propositions.**
A : $x=1$ annule le carré, A est vraie. B : pour $x=-1$, $(x-1)^2(x+4)=4 \times 3=12 \ne 0$, B est fausse. C : pour $x=4$, $9 \times 8=72 \ne 0$, C est fausse. D : $x=-4$ annule $x+4$, D est vraie.

> **Conclusion.** Les bonnes réponses sont les propositions A : « $x=1$ » et D : « $x=-4$ ».`,
    r`**Étape 1 — Mettre $x+2$ en facteur.**
On reconnaît le facteur commun $x+2$ :
$$(x+2)^2-(x+2)(3x-1)=(x+2)\big[(x+2)-(3x-1)\big].$$

**Étape 2 — Simplifier le crochet.**
$$(x+2)-(3x-1)=x+2-3x+1=-2x+3=3-2x.$$
La forme factorisée est donc $(x+2)(3-2x)$.

**Étape 3 — Vérifier en développant.**
$(x+2)(3-2x)=3x+6-2x^2-4x=-2x^2-x+6$. Par ailleurs, $(x+2)^2-(x+2)(3x-1)=x^2+4x+4-(3x^2+5x-2)=-2x^2-x+6$. Les deux expressions coïncident.

> **Conclusion.** La forme factorisée est $\boxed{(x+2)(3-2x)}$.`,
    r`**Étape 1 — Transposer et factoriser par $2x-1$.**
On écrit $(2x-1)^2-(2x-1)(x+3)=0$, puis
$$(2x-1)\big[(2x-1)-(x+3)\big]=0.$$

**Étape 2 — Simplifier le crochet.**
$$(2x-1)-(x+3)=2x-1-x-3=x-4.$$
L'équation équivaut donc à $(2x-1)(x-4)=0$, ce qui donne $x=\frac12$ ou $x=4$.

**Étape 3 — Calculer le produit des solutions.**
$$\frac12 \times 4=2.$$
On contrôle : pour $x=\frac12$, les deux membres valent $0$ ; pour $x=4$, $(7)^2=49$ et $7 \times 7=49$. Le produit vaut bien $2$.

> **Conclusion.** Le produit des solutions est $\boxed{2}$.`,
    r`**Étape 1 — Transposer et mettre $x+1$ en facteur.**
On ramène tout dans le premier membre :
$$(x+1)^3-(x+1)(x^2-3x+2)=0.$$
Le facteur $x+1$ est commun :
$$(x+1)\big[(x+1)^2-(x^2-3x+2)\big]=0.$$

**Étape 2 — Développer et réduire le crochet.**
$$(x+1)^2-(x^2-3x+2)=x^2+2x+1-x^2+3x-2=5x-1.$$
L'équation équivaut donc à $(x+1)(5x-1)=0$, d'où $x=-1$ ou $x=\frac15$.

**Étape 3 — Comparer aux propositions.**
L'ensemble des solutions est $S=\{-1\,;\,\frac15\}$. C'est la proposition D ; A, B et C comportent une erreur de signe ou de valeur. On vérifie que $x=-1$ annule les deux membres et que $x=\frac15$ annule le crochet.

> **Conclusion.** La bonne réponse est la proposition D : « $\{-1\,;\,\frac15\}$ ».`,
    r`**Étape 1 — Tout ramener dans le premier membre.**
$$(x-1)(x+2)-(x-1)(2x-3)=0.$$
Le facteur $x-1$ est commun :
$$(x-1)\big[(x+2)-(2x-3)\big]=0.$$

**Étape 2 — Simplifier le crochet.**
$$(x+2)-(2x-3)=x+2-2x+3=5-x.$$
Donc $(x-1)(5-x)=0$, ce qui donne $x=1$ ou $x=5$. L'affirmation A est vraie.

**Étape 3 — Étudier les autres affirmations.**
Comme $(x-1)(5-x)=-(x-1)(x-5)$, l'équation équivaut bien à $(x-1)(x-5)=0$ : B est vraie. Diviser par $x-1$ est interdit sans discuter $x=1$ et ferait perdre la solution $1$ : C est fausse. Enfin $1+5=6$ : D est vraie.

> **Conclusion.** Les bonnes réponses sont les propositions A : « Les solutions de $(E)$ sont $x=1$ et $x=5$. », B : « L'équation $(E)$ est équivalente à $(x-1)(x-5)=0$. » et D : « La somme des solutions de $(E)$ vaut $6$. ».`,
    r`**Étape 1 — Appliquer la règle du produit nul.**
$$(x-1)(x+2)(2x-3)=0 \iff x=1 \ \text{ou}\ x=-2 \ \text{ou}\ x=\frac32.$$
Les trois solutions sont non nulles, on peut donc calculer leurs inverses.

**Étape 2 — Calculer les inverses.**
Les inverses sont respectivement $\frac11=1$, $-\frac12$ et $\frac{2}{3}$.

**Étape 3 — Additionner.**
$$1-\frac12+\frac23=\frac66-\frac36+\frac46=\frac{6-3+4}{6}=\frac76.$$
On vérifie que $\frac76 \approx 1.167$, valeur comprise entre $1$ et $2$, ce qui est cohérent avec le calcul.

> **Conclusion.** La somme des inverses vaut $\boxed{\frac{7}{6}}$.`,
    r`**Étape 1 — Transposer et factoriser par $(x+2)^2$.**
On écrit $(x+2)^2-(x+2)^3=0$. Le facteur commun est $(x+2)^2$ :
$$(x+2)^2\big[1-(x+2)\big]=0.$$

**Étape 2 — Simplifier le crochet.**
$$1-(x+2)=1-x-2=-x-1.$$
L'équation équivaut donc à $(x+2)^2(-x-1)=0$, ce qui donne $x=-2$ ou $x=-1$.

**Étape 3 — Calculer la somme.**
$$(-2)+(-1)=-3.$$
On contrôle : pour $x=-2$, les deux membres sont nuls ; pour $x=-1$, $(1)^2=(-1)^3$ ? On a $(x+2)^2=1$ et $(x+2)^3=1$, donc l'égalité est bien vérifiée.

> **Conclusion.** La somme des solutions est $\boxed{-3}$.`,
    r`**Étape 1 — Transposer et factoriser par $x-1$.**
$$(x-1)^3-(x-1)(x^2-2x+3)=0.$$
Le facteur $x-1$ est commun :
$$(x-1)\big[(x-1)^2-(x^2-2x+3)\big]=0.$$

**Étape 2 — Réduire le crochet.**
$$(x-1)^2-(x^2-2x+3)=x^2-2x+1-x^2+2x-3=-2.$$
L'équation équivaut donc à $(x-1) \times (-2)=0$, c'est-à-dire $x-1=0$.

**Étape 3 — Conclure.**
La seule solution est $x=1$. Le crochet vaut toujours $-2$, il ne peut jamais s'annuler : il n'y a pas d'autre solution. La somme des solutions vaut donc $1$.

> **Conclusion.** La somme des solutions est $\boxed{1}$.`,
    r`**Étape 1 — Transposer et factoriser par $x-1$.**
$$(x-1)(x+3)-(x-1)(2x-1)=0 \iff (x-1)\big[(x+3)-(2x-1)\big]=0.$$

**Étape 2 — Simplifier et résoudre.**
$$(x+3)-(2x-1)=x+3-2x+1=4-x.$$
Donc $(x-1)(4-x)=0$, d'où $x=1$ ou $x=4$.

**Étape 3 — Calculer la somme des carrés.**
$$1^2+4^2=1+16=17.$$
On vérifie la solution $x=4$ : $(3)(7)=21$ et $(3)(7)=21$. La solution $x=1$ annule les deux membres.

> **Conclusion.** La somme des carrés des solutions est $\boxed{17}$.`,
    r`**Étape 1 — Transposer et factoriser.**
$$(x-1)^2(x+2)-(x-1)(x+2)^2=0.$$
Le facteur commun est $(x-1)(x+2)$ :
$$(x-1)(x+2)\big[(x-1)-(x+2)\big]=0.$$

**Étape 2 — Simplifier le crochet.**
$$(x-1)-(x+2)=x-1-x-2=-3.$$
L'équation équivaut donc à $-3(x-1)(x+2)=0$, soit $(x-1)(x+2)=0$.

**Étape 3 — Conclure et éliminer les autres propositions.**
Les solutions sont $x=1$ et $x=-2$, ce qui est la proposition B. A est fausse (pour $x=0$, les deux membres valent $2$ et $-4$, donc $0$ n'est pas solution) ; C et D oublient l'une des deux solutions.

> **Conclusion.** La bonne réponse est la proposition B : « $\{-2\,;\,1\}$ ».`,
    r`**Étape 1 — Développer chaque membre pour se ramener à l'équation de référence.**
$(x^2-1)(x+2)=(x-1)(x+1)(x+2)$. L'équation s'écrit donc
$$(x-1)(x+1)(x+2)-(x-1)(x+2)^2=0.$$

**Étape 2 — Factoriser par $(x-1)(x+2)$.**
$$(x-1)(x+2)\big[(x+1)-(x+2)\big]=0 \iff (x-1)(x+2)(-1)=0.$$
Comme $-1 \ne 0$, l'équation équivaut à $(x-1)(x+2)=0$, d'où $x=1$ ou $x=-2$. Les affirmations A et B sont vraies.

**Étape 3 — Étudier C et D.**
Le facteur $(x-1)$ et le facteur $(x+2)$ apparaissent chacun à la puissance $1$ : $x=-2$ est une solution simple, pas double. C est fausse. Enfin $1+(-2)=-1$ : D est vraie.

> **Conclusion.** Les bonnes réponses sont les propositions A : « Les solutions de $(E)$ sont $x=-2$ et $x=1$. », B : « L'équation $(E)$ est équivalente à $(x-1)(x+2)=0$. » et D : « La somme des solutions de $(E)$ vaut $-1$. ».`,
    r`**Étape 1 — Utiliser une différence de carrés.**
On transpose :
$$(2x-1)^2-(x+3)^2=0.$$
C'est une différence de deux carrés, avec $a=2x-1$ et $b=x+3$ :
$$(2x-1-(x+3))(2x-1+(x+3))=0.$$

**Étape 2 — Simplifier chaque facteur.**
$$2x-1-x-3=x-4, \qquad 2x-1+x+3=3x+2.$$
L'équation équivaut donc à $(x-4)(3x+2)=0$, d'où $x=4$ ou $x=-\frac23$.

**Étape 3 — Calculer la somme.**
$$4+\left(-\frac23\right)=\frac{12}{3}-\frac23=\frac{10}{3}.$$
On contrôle : pour $x=-\frac23$, $2x-1=-\frac73$ et $x+3=\frac73$, dont les carrés sont égaux.

> **Conclusion.** La somme des solutions est $\boxed{\frac{10}{3}}$.`,
  ],
  "2nde-equations-p10-s1": [
    r`**Étape 1 — Identifier le dénominateur.**
L'expression $\frac{x^2-5x+6}{x-2}$ n'est définie que si son dénominateur est non nul :
$$x-2 \ne 0 \iff x \ne 2.$$

**Étape 2 — Conclure sur la valeur interdite.**
La valeur interdite est donc $x=2$. Les valeurs $x=3$, $x=-2$ et $x=0$ ne sont pas interdites : le dénominateur y vaut respectivement $1$, $-4$ et $-2$, tous non nuls.

**Étape 3 — Remarque utile.**
Le numérateur se factorise : $x^2-5x+6=(x-2)(x-3)$. Il s'annule en $x=2$ et $x=3$, mais seul $x=2$ est interdit, car c'est lui qui annule le dénominateur. Pour $x=3$, le quotient vaut $0$.

> **Conclusion.** La bonne réponse est la proposition A : « $x=2$ ».`,
    r`**Étape 1 — Donner la condition d'existence.**
Le quotient n'existe que si $x-2 \ne 0$, c'est-à-dire $x \ne 2$.

**Étape 2 — Factoriser le numérateur.**
On cherche deux nombres de somme $5$ et de produit $6$ : ce sont $2$ et $3$. Donc
$$x^2-5x+6=(x-2)(x-3).$$
Pour $x \ne 2$, l'équation devient $\frac{(x-2)(x-3)}{x-2}=0$, soit $x-3=0$.

**Étape 3 — Résoudre et vérifier.**
On obtient $x=3$. Cette valeur est bien différente de la valeur interdite $2$. Vérification : $\frac{9-15+6}{3-2}=\frac01=0$. L'unique solution est donc $3$.

> **Conclusion.** L'unique solution est $x=\boxed{3}$.`,
    r`**Étape 1 — Condition d'existence.**
Le quotient $\frac{x-3}{x+1}$ existe si et seulement si $x+1 \ne 0$, soit $x \ne -1$.

**Étape 2 — Résoudre l'équation.**
Un quotient est nul si et seulement si son numérateur est nul (et son dénominateur est non nul). Pour $x \ne -1$ :
$$\frac{x-3}{x+1}=0 \iff x-3=0 \iff x=3.$$

**Étape 3 — Vérifier et éliminer les propositions.**
La valeur $x=3$ est différente de $-1$. A propose $x=-1$, valeur interdite ; C conserve cette valeur interdite ; D oublie la solution. La proposition B est correcte.

> **Conclusion.** La bonne réponse est la proposition B : « $\{3\}$ ».`,
    r`**Étape 1 — Poser l'équation du dénominateur.**
L'expression n'existe que si le dénominateur est non nul :
$$(x-1)(x+4) \ne 0.$$

**Étape 2 — Résoudre le produit nul.**
Un produit est nul si et seulement si l'un de ses facteurs est nul :
$$x-1=0 \iff x=1, \qquad x+4=0 \iff x=-4.$$

**Étape 3 — Conclure sur les valeurs interdites.**
Les valeurs interdites sont donc $x=1$ et $x=-4$. Le numérateur $x+2$ ne joue aucun rôle dans les interdictions : il peut s'annuler en $x=-2$ sans que l'expression soit interdite.

> **Conclusion.** Les bonnes réponses sont les propositions A : « $x=1$ » et D : « $x=-4$ ».`,
    r`**Étape 1 — Condition d'existence.**
Le quotient $\frac{x}{x-5}$ existe si et seulement si $x-5 \ne 0$, soit $x \ne 5$.

**Étape 2 — Résoudre.**
Un quotient est nul si et seulement si son numérateur est nul :
$$\frac{x}{x-5}=0 \iff x=0.$$

**Étape 3 — Vérifier.**
La valeur $x=0$ n'est pas interdite (elle est différente de $5$). Vérification : $\frac{0}{0-5}=0$. La solution est donc $0$.

> **Conclusion.** La solution est $x=0$.`,
    r`**Étape 1 — Condition d'existence.**
Le quotient existe si et seulement si $x-2 \ne 0$, soit $x \ne 2$.

**Étape 2 — Factoriser le numérateur.**
On reconnaît une différence de carrés : $x^2-4=(x-2)(x+2)$. Pour $x \ne 2$ :
$$\frac{x^2-4}{x-2}=\frac{(x-2)(x+2)}{x-2}=x+2.$$
L'équation équivaut donc à $x+2=0$.

**Étape 3 — Résoudre et vérifier.**
On obtient $x=-2$, qui est bien différent de la valeur interdite $2$. Vérification : $\frac{(-2)^2-4}{-2-2}=\frac{0}{-4}=0$. La solution est donc $-2$.

> **Conclusion.** La solution est $x=\boxed{-2}$.`,
    r`**Étape 1 — Factoriser le numérateur.**
On reconnaît une différence de carrés : $x^2-1=(x-1)(x+1)$.

**Étape 2 — Simplifier pour $x \ne -1$.**
Puisque $x \ne -1$, le facteur $x+1$ est non nul et peut être simplifié :
$$\frac{x^2-1}{x+1}=\frac{(x-1)(x+1)}{x+1}=x-1.$$

**Étape 3 — Vérifier.**
En développant $(x-1)(x+1)=x^2-1$, on retrouve le numérateur. La simplification est donc légitime pour toute valeur de $x$ différente de $-1$.

> **Conclusion.** La forme simplifiée est $\boxed{x-1}$.`,
    r`**Étape 1 — Condition d'existence.**
Le quotient existe si et seulement si $x-3 \ne 0$, soit $x \ne 3$.

**Étape 2 — Simplifier le quotient.**
On factorise le numérateur : $x^2-9=(x-3)(x+3)$. Pour $x \ne 3$ :
$$\frac{x^2-9}{x-3}=\frac{(x-3)(x+3)}{x-3}=x+3.$$
L'inéquation équivaut donc à $x+3 \le 0$, soit $x \le -3$.

**Étape 3 — Tenir compte de la valeur interdite.**
La condition $x \ne 3$ est automatiquement vérifiée pour $x \le -3$. L'ensemble des solutions est donc $S=]-\infty\,;\,-3]$. Contrôle : $x=-4$ donne $\frac{7}{-7}=-1 \le 0$ ; $x=0$ donne $\frac{-9}{-3}=3>0$.

> **Conclusion.** La bonne réponse est la proposition B : « $]-\infty\,;\,-3]$ ».`,
    r`**Étape 1 — Condition d'existence.**
Le quotient existe si et seulement si $x-2 \ne 0$, soit $x \ne 2$.

**Étape 2 — Factoriser le numérateur.**
On met $x$ en facteur : $x^2-2x=x(x-2)$. Pour $x \ne 2$ :
$$\frac{x^2-2x}{x-2}=\frac{x(x-2)}{x-2}=x.$$
L'équation équivaut donc à $x=0$.

**Étape 3 — Vérifier.**
La valeur $x=0$ est différente de la valeur interdite $2$. Vérification : $\frac{0^2-2 \times 0}{0-2}=\frac{0}{-2}=0$. La solution est donc $0$.

> **Conclusion.** La solution est $x=\boxed{0}$.`,
    r`**Étape 1 — Condition d'existence.**
Le quotient existe si et seulement si $x+2 \ne 0$, soit $x \ne -2$. L'affirmation A est vraie.

**Étape 2 — Factoriser et simplifier.**
$x^2-4=(x-2)(x+2)$. Pour $x \ne -2$ :
$$\frac{x^2-4}{x+2}=\frac{(x-2)(x+2)}{x+2}=x-2.$$
L'équation équivaut donc à $x-2=0$, soit $x=2$. L'affirmation B est vraie.

**Étape 3 — Conclure.**
La valeur $x=2$ est différente de $-2$ : c'est l'unique solution. L'affirmation D est vraie. L'affirmation C est fausse : $x=-2$ est la valeur interdite, et l'expression n'y existe pas.

> **Conclusion.** Les bonnes réponses sont les propositions A : « La valeur interdite est $x=-2$. », B : « Pour $x \ne -2$, l'équation équivaut à $x-2=0$. » et D : « L'unique solution de $(E)$ est $x=2$. ».`,
    r`**Étape 1 — Condition d'existence.**
Le quotient existe si et seulement si $x-2 \ne 0$, soit $x \ne 2$.

**Étape 2 — Factoriser le numérateur.**
On cherche deux nombres de somme $7$ et de produit $10$ : ce sont $2$ et $5$. Donc
$$x^2-7x+10=(x-2)(x-5).$$

**Étape 3 — Simplifier et résoudre.**
Pour $x \ne 2$ :
$$\frac{x^2-7x+10}{x-2}=\frac{(x-2)(x-5)}{x-2}=x-5.$$
L'équation équivaut donc à $x-5=0$, soit $x=5$. Cette valeur n'est pas interdite. Vérification : $\frac{25-35+10}{3}=\frac{0}{3}=0$.

> **Conclusion.** La solution est $x=\boxed{5}$.`,
    r`**Étape 1 — Condition d'existence.**
Le quotient existe si et seulement si $x+1 \ne 0$, soit $x \ne -1$.

**Étape 2 — Simplifier le quotient.**
$x^2-1=(x-1)(x+1)$, donc pour $x \ne -1$ :
$$\frac{x^2-1}{x+1}=\frac{(x-1)(x+1)}{x+1}=x-1.$$
L'inéquation équivaut donc à $x-1 \le 0$, soit $x \le 1$.

**Étape 3 — Retirer la valeur interdite.**
Les solutions sont les réels $x \le 1$ sauf $x=-1$ :
$$S=]-\infty\,;\,-1[\cup]-1\,;\,1].$$
Contrôle : $x=0$ donne $\frac{-1}{1}=-1 \le 0$ (accepté) ; $x=2$ donne $\frac{3}{3}=1>0$ (exclu). C'est la proposition C.

> **Conclusion.** La bonne réponse est la proposition C : « $]-\infty\,;\,-1[\cup]-1\,;\,1]$ ».`,
    r`**Étape 1 — Condition d'existence.**
Le quotient existe si et seulement si $x-2 \ne 0$, soit $x \ne 2$.

**Étape 2 — Simplifier le quotient.**
Le numérateur est un carré parfait : $x^2-4x+4=(x-2)^2$. Pour $x \ne 2$ :
$$\frac{(x-2)^2}{x-2}=x-2.$$
L'équation équivaut donc à $x-2=0$, soit $x=2$.

**Étape 3 — Conclure.**
La seule valeur candidate est $x=2$, mais c'est précisément la valeur interdite. L'équation n'admet donc aucune solution : le nombre de solutions est $0$. Cet exemple montre qu'il ne faut jamais oublier de vérifier la condition d'existence.

> **Conclusion.** L'équation admet $\boxed{0}$ solution.`,
    r`**Étape 1 — Déterminer l'ensemble de définition.**
Le dénominateur $x^2-1=(x-1)(x+1)$ s'annule en $x=1$ et $x=-1$. Donc $f$ est définie sur $\mathbb{R}$ privé de $-1$ et de $1$. L'affirmation A est vraie.

**Étape 2 — Simplifier $f(x)$.**
Le numérateur se factorise : $x^2-3x+2=(x-1)(x-2)$. Pour $x \ne 1$ et $x \ne -1$ :
$$f(x)=\frac{(x-1)(x-2)}{(x-1)(x+1)}=\frac{x-2}{x+1}.$$
L'affirmation B est vraie.

**Étape 3 — Étudier $f(x)=0$ et $f(1)$.**
$f(x)=0 \iff x-2=0 \iff x=2$, valeur autorisée : C est vraie. En revanche $x=1$ est exclu du domaine : $f(1)$ n'existe pas, donc D est fausse.

> **Conclusion.** Les bonnes réponses sont les propositions A : « L'ensemble de définition de $f$ est $\mathbb{R}$ privé de $-1$ et de $1$. », B : « Pour tout $x \ne -1$ et $x \ne 1$, on a $f(x)=\frac{x-2}{x+1}$. » et C : « L'équation $f(x)=0$ a pour unique solution $x=2$. ».`,
    r`**Étape 1 — Condition d'existence.**
Le quotient existe si et seulement si $x-1 \ne 0$, soit $x \ne 1$.

**Étape 2 — Factoriser le numérateur.**
On cherche deux nombres de somme $-2$ et de produit $-3$ : ce sont $-3$ et $1$. Donc
$$x^2+2x-3=(x-1)(x+3).$$

**Étape 3 — Simplifier et résoudre.**
Pour $x \ne 1$ :
$$\frac{x^2+2x-3}{x-1}=\frac{(x-1)(x+3)}{x-1}=x+3.$$
L'équation équivaut donc à $x+3=0$, soit $x=-3$. Cette valeur est autorisée. Vérification : $\frac{9-6-3}{-4}=\frac{0}{-4}=0$.

> **Conclusion.** La solution est $x=\boxed{-3}$.`,
    r`**Étape 1 — Condition d'existence.**
Le quotient existe si et seulement si $x-1 \ne 0$, soit $x \ne 1$.

**Étape 2 — Simplifier le quotient.**
On factorise le numérateur : $x^2-4x+3=(x-1)(x-3)$. Pour $x \ne 1$ :
$$\frac{x^2-4x+3}{x-1}=\frac{(x-1)(x-3)}{x-1}=x-3.$$
L'inéquation équivaut donc à $x-3 \ge 0$, soit $x \ge 3$.

**Étape 3 — Conclure.**
La condition $x \ne 1$ est automatiquement satisfaite pour $x \ge 3$. L'ensemble des solutions est $S=[3\,;\,+\infty[$. Contrôle : $x=4$ donne $\frac{3}{3}=1 \ge 0$ ; $x=2$ donne $\frac{-1}{1}=-1<0$. C'est la proposition D.

> **Conclusion.** La bonne réponse est la proposition D : « $[3\,;\,+\infty[$ ».`,
    r`**Étape 1 — Conditions d'existence.**
Les dénominateurs $x-1$ et $x+2$ doivent être non nuls : $x \ne 1$ et $x \ne -2$.

**Étape 2 — Multiplier par le produit des dénominateurs.**
Pour $x \ne 1$ et $x \ne -2$, on multiplie les deux membres par $(x-1)(x+2) \ne 0$ :
$$(x+2)^2=(x-1)^2.$$
En développant : $x^2+4x+4=x^2-2x+1$, donc $6x=-3$, soit $x=-\frac12$.

**Étape 3 — Vérifier.**
La valeur $-\frac12$ est différente de $1$ et de $-2$. Contrôle numérique : $\frac{-1/2+2}{-1/2-1}=\frac{1.5}{-1.5}=-1$ et $\frac{-1/2-1}{-1/2+2}=\frac{-1.5}{1.5}=-1$. L'égalité est vérifiée.

> **Conclusion.** La solution est $x=\boxed{-0.5}$.`,
    r`**Étape 1 — Condition d'existence.**
Le quotient existe si et seulement si $x-3 \ne 0$, soit $x \ne 3$. L'affirmation A est vraie.

**Étape 2 — Simplifier et résoudre.**
$x^2-9=(x-3)(x+3)$, donc pour $x \ne 3$ :
$$\frac{x^2-9}{x-3}=x+3.$$
L'équation équivaut alors à $x+3=2(x+1)$, soit $x+3=2x+2$. L'affirmation B est vraie. On résout : $3-2=2x-x$, donc $x=1$.

**Étape 3 — Conclure.**
La valeur $x=1$ est différente de $3$ : c'est l'unique solution, C est vraie. Remplacer $x$ par $3$ n'a pas de sens dans le quotient initial : D est fausse.

> **Conclusion.** Les bonnes réponses sont les propositions A : « La valeur interdite est $x=3$. », B : « Pour $x \ne 3$, l'équation $(E)$ équivaut à $x+3=2x+2$. » et C : « L'unique solution de $(E)$ est $x=1$. ».`,
    r`**Étape 1 — Condition d'existence et factorisation.**
Le quotient existe si et seulement si $x+1 \ne 0$, soit $x \ne -1$. Le numérateur se factorise : $x^2-4=(x-2)(x+2)$.

**Étape 2 — Étudier le signe du quotient.**
Le quotient $\frac{(x-2)(x+2)}{x+1}$ s'annule en $-2$ et $2$, et n'est pas défini en $-1$. Un tableau de signes donne :
- sur $]-\infty\,;\,-2]$ : le quotient est négatif ou nul ;
- sur $[-2\,;\,-1[$ : il est positif ;
- sur $]-1\,;\,2]$ : il est négatif ou nul ;
- sur $[2\,;\,+\infty[$ : il est positif.
Donc $S=]-\infty\,;\,-2]\cup]-1\,;\,2]$.

**Étape 3 — Compter les entiers de $[-6\,;\,6]$.**
Dans $[-6\,;\,-2]$ : $-6,-5,-4,-3,-2$, soit $5$ entiers. Dans $]-1\,;\,2]$ : $0,1,2$, soit $3$ entiers. Au total $5+3=8$ entiers relatifs.

> **Conclusion.** $\boxed{8}$ entiers relatifs de $[-6\,;\,6]$ appartiennent à $S$.`,
    r`**Étape 1 — Condition d'existence et factorisation.**
Le dénominateur $x^2-4x+4=(x-2)^2$ s'annule en $x=2$, qui est donc interdit. Le numérateur se factorise : $x^2-5x+6=(x-2)(x-3)$.

**Étape 2 — Simplifier pour $x \ne 2$.**
Pour $x \ne 2$, $(x-2)^2>0$ et
$$\frac{x^2-5x+6}{x^2-4x+4}=\frac{(x-2)(x-3)}{(x-2)^2}=\frac{x-3}{x-2}.$$
Le quotient a le signe de $(x-3)(x-2)$, car $(x-2)^2>0$.

**Étape 3 — Résoudre l'inéquation.**
$(x-3)(x-2) \ge 0 \iff x \le 2$ ou $x \ge 3$. En retirant la valeur interdite $2$, on obtient
$$S=]-\infty\,;\,2[\cup[3\,;\,+\infty[.$$
Contrôle : $x=0$ donne $\frac{6}{4} \ge 0$ (accepté) ; $x=2.5$ donne un quotient négatif (exclu). C'est la proposition A.

> **Conclusion.** La bonne réponse est la proposition A : « $]-\infty\,;\,2[\cup[3\,;\,+\infty[$ ».`,
  ],
  "2nde-equations-p10-s2": [
    r`**Étape 1 — Traduire la valeur absolue.**
Pour tout réel $x$, $|x|$ est la distance entre $x$ et $0$. L'équation $|x|=3$ signifie donc que $x$ est à distance $3$ de $0$ :
$$|x|=3 \iff x=3 \quad \text{ou} \quad x=-3.$$

**Étape 2 — Écrire l'ensemble des solutions.**
L'ensemble des solutions est $S=\{-3\,;\,3\}$, ce qui correspond à la proposition A.

**Étape 3 — Éliminer les autres propositions.**
B oublie la solution négative. C oublie la solution positive. D est faux car $0$ n'est pas à distance $3$ de $0$ : $|0|=0 \ne 3$.

> **Conclusion.** La bonne réponse est la proposition A : « $\{-3\,;\,3\}$ ».`,
    r`**Étape 1 — Séparer les deux cas.**
L'équation $|X|=5$ équivaut à $X=5$ ou $X=-5$. Avec $X=x-2$ :
$$|x-2|=5 \iff x-2=5 \quad \text{ou} \quad x-2=-5.$$

**Étape 2 — Résoudre chaque cas.**
$x-2=5 \iff x=7$, et $x-2=-5 \iff x=-3$. Les solutions sont donc $7$ et $-3$.

**Étape 3 — Calculer la somme.**
$$7+(-3)=4.$$
On contrôle : $|7-2|=|5|=5$ et $|-3-2|=|-5|=5$. Les deux valeurs conviennent bien.

> **Conclusion.** La somme des solutions est $\boxed{4}$.`,
    r`**Étape 1 — Interpréter $|x+1|=0$.**
Une valeur absolue est toujours positive ou nulle, et elle est nulle si et seulement si l'expression qu'elle entoure est nulle :
$$|x+1|=0 \iff x+1=0.$$

**Étape 2 — Résoudre.**
$$x+1=0 \iff x=-1.$$
L'ensemble des solutions est donc $S=\{-1\}$.

**Étape 3 — Éliminer les autres propositions.**
A : pour $x=1$, $|1+1|=2 \ne 0$. B : l'ensemble vide est faux puisque $-1$ convient. D : pour $x=0$, $|0+1|=1 \ne 0$. Seule la proposition C est correcte.

> **Conclusion.** La bonne réponse est la proposition C : « $\{-1\}$ ».`,
    r`**Étape 1 — Traduire la valeur absolue.**
L'équation $|x|=7$ équivaut à
$$x=7 \quad \text{ou} \quad x=-7.$$

**Étape 2 — Identifier la solution positive.**
Les solutions sont $-7$ et $7$. On peut interpréter l'équation $|x|=7$ comme l'égalité de la distance de $x$ à $0$ avec $7$ : les deux points solutions sont symétriques par rapport à $0$. La solution positive est donc $7$.

**Étape 3 — Vérifier.**
$|7|=7$ et $|-7|=7$. La valeur $7$ est bien la seule solution positive de l'équation, et $-7$ en est la solution négative.

> **Conclusion.** La solution positive est $7$.`,
    r`**Étape 1 — Séparer les deux cas.**
$|x-1|=4$ équivaut à $x-1=4$ ou $x-1=-4$.

**Étape 2 — Résoudre.**
$x-1=4 \iff x=5$, et $x-1=-4 \iff x=-3$. Les solutions sont donc $-3$ et $5$.

**Étape 3 — Vérifier les propositions.**
A : $x=5$ donne $|4|=4$, vraie. B : $x=-3$ donne $|-4|=4$, vraie. C : $x=3$ donne $|2|=2 \ne 4$, fausse. D : $x=-5$ donne $|-6|=6 \ne 4$, fausse.

> **Conclusion.** Les bonnes réponses sont les propositions A : « $x=5$ » et B : « $x=-3$ ».`,
    r`**Étape 1 — Séparer les deux cas.**
$|2x-1|=7$ équivaut à
$$2x-1=7 \quad \text{ou} \quad 2x-1=-7.$$

**Étape 2 — Résoudre chaque équation.**
$2x-1=7 \iff 2x=8 \iff x=4$. Ensuite, $2x-1=-7 \iff 2x=-6 \iff x=-3$.

**Étape 3 — Calculer la somme.**
$$4+(-3)=1.$$
Contrôle : $|2 \times 4-1|=|7|=7$ et $|2 \times (-3)-1|=|-7|=7$. Les deux valeurs sont distinctes et chacune annule bien l'écart entre $2x-1$ et $0$ en valeur absolue. Les deux solutions sont donc correctes.

> **Conclusion.** La somme des solutions est $\boxed{1}$.`,
    r`**Étape 1 — Utiliser l'égalité des distances.**
$|x-1|$ est la distance de $x$ à $1$, et $|x+3|=|x-(-3)|$ est la distance de $x$ à $-3$. L'équation signifie que $x$ est équidistant de $1$ et de $-3$.

**Étape 2 — Résoudre par le calcul.**
On a $|A|=|B| \iff A=B$ ou $A=-B$. Donc $x-1=x+3$ (impossible, car $-1 \ne 3$) ou $x-1=-(x+3)$, soit $2x=-2$, d'où $x=-1$.

**Étape 3 — Vérifier.**
Pour $x=-1$ : $|-1-1|=|-2|=2$ et $|-1+3|=|2|=2$. L'unique solution est $x=-1$, ce qui correspond à la proposition B.

> **Conclusion.** La bonne réponse est la proposition B : « $\{-1\}$ ».`,
    r`**Étape 1 — Écrire les deux cas.**
$|x+2|=|x-4|$ équivaut à $x+2=x-4$ ou $x+2=-(x-4)$. Géométriquement, cela signifie que $x$ est équidistant des points d'abscisses respectives $-2$ et $4$.

**Étape 2 — Résoudre.**
Le premier cas donne $2=-4$, impossible : les deux expressions ne peuvent pas être égales. Le second donne
$$x+2=-x+4 \iff 2x=2 \iff x=1.$$

**Étape 3 — Vérifier.**
Pour $x=1$ : $|1+2|=3$ et $|1-4|=|-3|=3$. L'unique solution est donc $x=1$, le milieu de $-2$ et $4$ : en effet $\frac{-2+4}{2}=1$.

> **Conclusion.** La solution est $x=\boxed{1}$.`,
    r`**Étape 1 — Séparer les deux cas.**
$|2x-3|=1$ équivaut à $2x-3=1$ ou $2x-3=-1$.

**Étape 2 — Résoudre.**
$2x-3=1 \iff 2x=4 \iff x=2$. Et $2x-3=-1 \iff 2x=2 \iff x=1$.

**Étape 3 — Vérifier les propositions.**
A : $x=1$ donne $|2-3|=|-1|=1$, vraie. B : $x=2$ donne $|4-3|=1$, vraie. C : $x=-1$ donne $|-2-3|=5 \ne 1$, fausse. D : $x=-2$ donne $|-4-3|=7 \ne 1$, fausse.

> **Conclusion.** Les bonnes réponses sont les propositions A : « $x=1$ » et B : « $x=2$ ».`,
    r`**Étape 1 — Justifier les signes.**
Pour $x \ge 1$, on a $x-1 \ge 0$, donc $|x-1|=x-1$. De plus $x+2 \ge 3>0$, donc $|x+2|=x+2$. Les deux expressions situées dans les valeurs absolues sont donc positives sur l'intervalle considéré.

**Étape 2 — Remplacer et réduire.**
$$|x-1|+|x+2|=(x-1)+(x+2)=2x+1.$$
Les termes constants $-1$ et $+2$ s'additionnent pour donner $+1$, et les termes en $x$ donnent $2x$.

**Étape 3 — Vérifier sur des exemples.**
Pour $x=3$, l'expression vaut $|2|+|5|=7$, et $2 \times 3+1=7$. Pour $x=1$, elle vaut $|0|+|3|=3$, et $2 \times 1+1=3$. Les deux calculs coïncident : la formule est correcte.

> **Conclusion.** L'expression simplifiée est $\boxed{2x+1}$.`,
    r`**Étape 1 — Découper en trois zones.**
Les expressions $x-1$ et $x+3$ s'annulent en $1$ et $-3$, qui partagent $\mathbb{R}$ en trois zones : $x<-3$, $-3 \le x \le 1$ et $x>1$.

**Étape 2 — Résoudre dans chaque zone.**
Si $x<-3$ : $|x-1|=1-x$ et $|x+3|=-x-3$, donc $(1-x)+(-x-3)=6$, soit $-2x-2=6$, d'où $x=-4$. Or $-4<-3$ : on retient $-4$.
Si $-3 \le x \le 1$ : $(1-x)+(x+3)=4 \ne 6$ : aucune solution.
Si $x>1$ : $(x-1)+(x+3)=6$, soit $2x+2=6$, d'où $x=2$, qui vérifie $x>1$.

**Étape 3 — Calculer le produit.**
$$(-4) \times 2=-8.$$
Vérification : $|-4-1|+|-4+3|=5+1=6$ et $|2-1|+|2+3|=1+5=6$.

> **Conclusion.** Le produit des solutions est $\boxed{-8}$.`,
    r`**Étape 1 — Découper en trois zones.**
Les valeurs qui annulent $x-2$ et $x+1$ sont $2$ et $-1$. On étudie donc $x<-1$, puis $-1 \le x \le 2$, puis $x>2$.

**Étape 2 — Résoudre dans chaque zone.**
Si $x<-1$ : $|x-2|=2-x$ et $|x+1|=-x-1$, donc $2-x-x-1=5$, soit $1-2x=5$, d'où $x=-2$. Or $-2<-1$ : on retient $-2$.
Si $-1 \le x \le 2$ : $(2-x)+(x+1)=3 \ne 5$ : aucune solution.
Si $x>2$ : $(x-2)+(x+1)=5$, soit $2x-1=5$, d'où $x=3$, qui vérifie $x>2$.

**Étape 3 — Conclure.**
L'ensemble des solutions est $S=\{-2\,;\,3\}$, ce qui correspond à la proposition D. Contrôle : $|-2-2|+|-2+1|=4+1=5$ et $|3-2|+|3+1|=1+4=5$.

> **Conclusion.** La bonne réponse est la proposition D : « $\{-2\,;\,3\}$ ».`,
    r`**Étape 1 — Poser les deux cas.**
$|2x+1|=|x-3|$ équivaut à $2x+1=x-3$ ou $2x+1=-(x-3)$.

**Étape 2 — Résoudre chaque équation.**
Premier cas : $2x+1=x-3 \iff x=-4$.
Second cas : $2x+1=-x+3 \iff 3x=2 \iff x=\frac23$.

**Étape 3 — Calculer la somme.**
$$-4+\frac23=-\frac{12}{3}+\frac23=-\frac{10}{3}.$$
Contrôle pour $x=-4$ : $|-7|=7$ et $|-7|=7$. Pour $x=\frac23$ : $|\frac73|=\frac73$ et $|\frac23-3|=|-\frac73|=\frac73$.

> **Conclusion.** La somme des solutions est $\boxed{\frac{-10}{3}}$.`,
    r`**Étape 1 — Découper en trois zones.**
Les expressions $x-1$ et $x+2$ s'annulent en $1$ et $-2$. On étudie $x<-2$, puis $-2 \le x \le 1$, puis $x>1$.

**Étape 2 — Résoudre dans chaque zone.**
Si $x<-2$ : $(1-x)+(-x-2)=3$, soit $-2x-1=3$, d'où $x=-2$, qui n'est pas strictement inférieur à $-2$. En fait, pour $x=-2$ on est dans la zone centrale.
Si $-2 \le x \le 1$ : $(1-x)+(x+2)=3$, qui est une identité : tout réel de $[-2\,;\,1]$ est solution.
Si $x>1$ : $(x-1)+(x+2)=3$, soit $2x+1=3$, d'où $x=1$, qui n'est pas strictement supérieur à $1$.

**Étape 3 — Conclure sur les affirmations.**
L'ensemble des solutions est $S=[-2\,;\,1]$ : A est vraie. $0$ appartient à $S$ : B est vraie. $2$ n'appartient pas à $S$ (pour $x=2$, la somme vaut $1+4=5$) : C est fausse. Les entiers de $S$ sont $-2,-1,0,1$, soit $4$ : D est vraie.

> **Conclusion.** Les bonnes réponses sont les propositions A : « Les solutions sont les réels de l'intervalle $[-2\,;\,1]$. », B : « $x=0$ est solution de $(E)$. » et D : « $(E)$ admet exactement $4$ solutions entières. ».`,
    r`**Étape 1 — Poser $y=|x-2|$.**
On a $y \ge 0$ et l'équation devient $|y-1|=3$, ce qui équivaut à $y-1=3$ ou $y-1=-3$, soit $y=4$ ou $y=-2$.

**Étape 2 — Écarter la valeur négative.**
Comme $y=|x-2| \ge 0$, la possibilité $y=-2$ est impossible. Il reste donc
$$|x-2|=4 \iff x-2=4 \quad \text{ou} \quad x-2=-4 \iff x=6 \quad \text{ou} \quad x=-2.$$

**Étape 3 — Calculer le produit.**
$$(-2) \times 6=-12.$$
Contrôle : pour $x=-2$, $|x-2|=4$ et $|4-1|=3$ ; pour $x=6$, $|x-2|=4$ et $|3|=3$.

> **Conclusion.** Le produit des solutions est $\boxed{-12}$.`,
    r`**Étape 1 — Découper en trois zones.**
Les valeurs qui annulent $x-1$ et $x-2$ sont $1$ et $2$. On étudie $x<1$, puis $1 \le x \le 2$, puis $x>2$.

**Étape 2 — Résoudre dans chaque zone.**
Si $x<1$ : $|x-1|=1-x$ et $|x-2|=2-x$, donc $(1-x)+2(2-x)=5$, soit $5-3x=5$, d'où $x=0$. Or $0<1$ : on retient $0$.
Si $1 \le x \le 2$ : $(x-1)+2(2-x)=5$, soit $3-x=5$, d'où $x=-2$, qui n'appartient pas à $[1\,;\,2]$ : on l'écarte.
Si $x>2$ : $(x-1)+2(x-2)=5$, soit $3x-5=5$, d'où $x=\frac{10}{3}$, qui vérifie $x>2$.

**Étape 3 — Comparer les solutions.**
Les solutions sont $0$ et $\frac{10}{3}$. Comme $\frac{10}{3} \approx 3.33>0$, la plus grande solution est $\frac{10}{3}$.

> **Conclusion.** La plus grande solution est $x=\boxed{\frac{10}{3}}$.`,
    r`**Étape 1 — Découper en trois zones.**
Les expressions $x+1$ et $x-3$ s'annulent en $-1$ et $3$. On étudie $x<-1$, puis $-1 \le x \le 3$, puis $x>3$.

**Étape 2 — Résoudre dans chaque zone.**
Si $x<-1$ : $|x+1|=-x-1$ et $|x-3|=3-x$, donc $(-x-1)-(3-x)=-4 \ne 2$ : aucune solution.
Si $-1 \le x \le 3$ : $(x+1)-(3-x)=2x-2$, donc $2x-2=2$, d'où $x=2$, qui appartient bien à $[-1\,;\,3]$.
Si $x>3$ : $(x+1)-(x-3)=4 \ne 2$ : aucune solution.

**Étape 3 — Conclure.**
L'unique solution est $x=2$. Contrôle : $|2+1|-|2-3|=3-1=2$. Il n'y a donc ni intervalle de solutions ni ensemble vide.

> **Conclusion.** La bonne réponse est la proposition A : « $\{2\}$ ».`,
    r`**Étape 1 — Poser $y=|x-3|$.**
Pour tout réel $x$, $y \ge 0$. L'équation devient $|y-2|=5$, donc $y-2=5$ ou $y-2=-5$, soit $y=7$ ou $y=-3$.

**Étape 2 — Écarter la valeur négative et résoudre.**
Comme $y \ge 0$, on écarte $y=-3$. Il reste $|x-3|=7$, donc $x-3=7$ ou $x-3=-7$, d'où $x=10$ ou $x=-4$.

**Étape 3 — Calculer la somme.**
$$10+(-4)=6.$$
Contrôle : pour $x=10$, $|10-3|=7$ et $|7-2|=5$ ; pour $x=-4$, $|-4-3|=7$ et $|7-2|=5$.

> **Conclusion.** La somme des solutions est $\boxed{6}$.`,
    r`**Étape 1 — Découper en trois zones.**
Les expressions $x-2$ et $x-5$ s'annulent en $2$ et $5$. On étudie $x<2$, puis $2 \le x \le 5$, puis $x>5$.

**Étape 2 — Résoudre dans chaque zone.**
Si $x<2$ : $(2-x)+(5-x)=3$, soit $7-2x=3$, d'où $x=2$, qui n'est pas strictement inférieur à $2$.
Si $2 \le x \le 5$ : $(x-2)+(5-x)=3$, qui est une identité : tout réel de $[2\,;\,5]$ est solution.
Si $x>5$ : $(x-2)+(x-5)=3$, soit $2x-7=3$, d'où $x=5$, qui n'est pas strictement supérieur à $5$.

**Étape 3 — Conclure sur les affirmations.**
L'ensemble des solutions est $S=[2\,;\,5]$ : A est vraie. $3.5$ appartient à $S$ : B est vraie. $x=1$ donne $1+4=5 \ne 3$ : C est fausse. Un intervalle contient une infinité de réels : D est vraie.

> **Conclusion.** Les bonnes réponses sont les propositions A : « L'ensemble des solutions de $(E)$ est $[2\,;\,5]$. », B : « $x=3.5$ est solution de $(E)$. » et D : « L'équation $(E)$ admet une infinité de solutions. ».`,
    r`**Étape 1 — Condition sur le second membre.**
Une valeur absolue est positive ou nulle, donc $|2x-1|=4-x$ impose $4-x \ge 0$, soit $x \le 4$.

**Étape 2 — Résoudre les deux cas.**
Cas 1 : $2x-1=4-x \iff 3x=5 \iff x=\frac53$. Cette valeur vérifie $x \le 4$ : on la retient.
Cas 2 : $2x-1=-(4-x) \iff 2x-1=x-4 \iff x=-3$. Cette valeur vérifie $x \le 4$ : on la retient.

**Étape 3 — Calculer la somme.**
$$\frac53+(-3)=\frac53-\frac93=-\frac43.$$
Contrôle : pour $x=\frac53$, $|2 \times \frac53-1|=|\frac73|=\frac73$ et $4-\frac53=\frac73$. Pour $x=-3$, $|-7|=7$ et $4-(-3)=7$.

> **Conclusion.** La somme des solutions est $\boxed{\frac{-4}{3}}$.`,
  ],
  "2nde-equations-p10-s3": [
    r`**Étape 1 — Traduire l'inégalité en encadrement.**
Pour tout réel $x$, $|x|$ est la distance de $x$ à $0$. L'inégalité $|x| \le 3$ signifie que $x$ est à une distance inférieure ou égale à $3$ de $0$, donc
$$-3 \le x \le 3.$$

**Étape 2 — Écrire l'intervalle solution.**
L'ensemble des solutions est donc $S=[-3\,;\,3]$, ce qui correspond à la proposition B. Les bornes sont incluses car l'inégalité est large.

**Étape 3 — Éliminer les autres propositions.**
A est l'ensemble des solutions de $|x| \ge 3$, avec en plus une erreur aux bornes. C exclut la borne $3$, ce qui correspondrait à $|x|<3$. D oublie toutes les solutions négatives et exclut le $0$.

> **Conclusion.** La bonne réponse est la proposition B : « $[-3\,;\,3]$ ».`,
    r`**Étape 1 — Traduire $|x-2| \le 5$ en double inégalité.**
L'équation $|X| \le 5$ équivaut à $-5 \le X \le 5$. Avec $X=x-2$ :
$$-5 \le x-2 \le 5.$$

**Étape 2 — Isoler $x$.**
On ajoute $2$ à chaque membre :
$$-5+2 \le x \le 5+2 \iff -3 \le x \le 7.$$
L'intervalle solution est donc $S=[-3\,;\,7]$.

**Étape 3 — Calculer la somme des bornes.**
$$-3+7=4.$$
Contrôle : le centre de l'intervalle est $2$, qui est bien le milieu de $-3$ et $7$, et le rayon est $5$. Le nombre $x=2$ vérifie $|2-2|=0 \le 5$.

> **Conclusion.** La somme des bornes est $\boxed{4}$.`,
    r`**Étape 1 — Utiliser l'équivalence $|X|<a$.**
Pour $a>0$, $|X|<a \iff -a<X<a$. Ici $a=2$ et $X=x+1$, donc
$$-2<x+1<2.$$

**Étape 2 — Isoler $x$.**
On retranche $1$ à chaque membre :
$$-2-1<x<2-1 \iff -3<x<1.$$
L'ensemble des solutions est donc $S=]-3\,;\,1[$.

**Étape 3 — Éliminer les autres propositions.**
B inclut les bornes, ce qui correspondrait à $|x+1| \le 2$. C est centré en $1$ au lieu de $-1$. D donne les solutions de $|x+1| \ge 2$, c'est-à-dire l'extérieur de l'intervalle. Seule A convient.

> **Conclusion.** La bonne réponse est la proposition A : « $]-3\,;\,1[$ ».`,
    r`**Étape 1 — Observer le signe d'une valeur absolue.**
Pour tout réel $x$, on a $|x| \ge 0$. Une valeur absolue ne peut donc jamais être strictement négative.

**Étape 2 — Étudier l'inéquation.**
L'inéquation $|x|<0$ demanderait $|x|$ strictement inférieur à $0$, ce qui est impossible pour tout réel $x$. L'ensemble des solutions est donc l'ensemble vide : $S=\varnothing$.

**Étape 3 — Conclure sur le nombre de solutions.**
Puisque $S$ est vide, l'inéquation n'admet aucune solution réelle. Le nombre de solutions est donc $0$. On distingue bien $|x|=0$, qui a la solution $x=0$, de $|x|<0$, qui n'en a aucune.

> **Conclusion.** L'inéquation admet $0$ solution.`,
    r`**Étape 1 — Résoudre l'inéquation.**
$|x-1| \le 3$ équivaut à
$$-3 \le x-1 \le 3.$$
En ajoutant $1$ partout, on obtient $-2 \le x \le 4$. L'ensemble des solutions est donc $S=[-2\,;\,4]$.

**Étape 2 — Vérifier les propositions.**
A : $x=-2$ appartient à $S$ (bornes incluses), donc A est vraie. B : $x=0$ appartient à $S$, donc B est vraie. C : $x=4$ appartient à $S$, donc C est vraie. D : $x=5$ n'appartient pas à $S$, car $|5-1|=4>3$, donc D est fausse.

**Étape 3 — Conclure.**
Les valeurs $-2$, $0$ et $4$ vérifient toutes l'inégalité, tandis que $5$ donne $4$, qui dépasse $3$.

> **Conclusion.** Les bonnes réponses sont les propositions A : « $x=-2$ », B : « $x=0$ » et C : « $x=4$ ».`,
    r`**Étape 1 — Encadrer $2x-1$.**
$|2x-1| \le 7$ équivaut à
$$-7 \le 2x-1 \le 7.$$

**Étape 2 — Isoler $x$.**
On ajoute $1$ à chaque membre : $-6 \le 2x \le 8$. On divise ensuite par $2>0$, sans changer le sens des inégalités :
$$-3 \le x \le 4.$$
L'ensemble des solutions est donc $S=[-3\,;\,4]$.

**Étape 3 — Compter les entiers solutions.**
Les entiers relatifs de $[-3\,;\,4]$ sont
$$-3,\,-2,\,-1,\,0,\,1,\,2,\,3,\,4,$$
soit $4-(-3)+1=8$ entiers. Contrôle aux bornes : $|2 \times (-3)-1|=7$ et $|2 \times 4-1|=7$, donc les bornes sont bien incluses.

> **Conclusion.** $8$ entiers relatifs sont solutions de l'inéquation.`,
    r`**Étape 1 — Déterminer le signe des expressions.**
Pour $x \in [1\,;\,4]$, on a $x-1 \ge 0$, donc $|x-1|=x-1$. De plus $x-4 \le 0$, donc $|x-4|=-(x-4)=4-x$.

**Étape 2 — Remplacer et simplifier.**
$$|x-1|+|x-4|=(x-1)+(4-x)=x-1+4-x=3.$$
Les termes en $x$ s'annulent : la somme est constante sur $[1\,;\,4]$.

**Étape 3 — Interpréter le résultat.**
Pour tout $x$ entre $1$ et $4$, la somme des distances de $x$ à $1$ et à $4$ est égale à la longueur de l'intervalle $[1\,;\,4]$, c'est-à-dire $3$. Contrôle pour $x=2$ : $|1|+|-2|=1+2=3$.

> **Conclusion.** L'expression simplifiée est $\boxed{3}$.`,
    r`**Étape 1 — Utiliser l'équivalence $|X|>a$.**
Pour $a>0$, $|X|>a \iff X<-a$ ou $X>a$. Ici $a=1$ et $X=x-2$, donc
$$x-2<-1 \quad \text{ou} \quad x-2>1.$$

**Étape 2 — Résoudre chaque inégalité.**
$x-2<-1 \iff x<1$, et $x-2>1 \iff x>3$. L'ensemble des solutions est donc la réunion
$$S=]-\infty\,;\,1[\cup]3\,;\,+\infty[.$$

**Étape 3 — Éliminer les autres propositions.**
A est l'intervalle entre les deux valeurs, qui correspondrait à $|x-2| \le 1$. B inclut les bornes $1$ et $3$, ce qui donnerait $|x-2| \ge 1$. C est l'intérieur strict, soit $|x-2|<1$. Seule D convient.

> **Conclusion.** La bonne réponse est la proposition D : « $]-\infty\,;\,1[\cup]3\,;\,+\infty[$ ».`,
    r`**Étape 1 — Résoudre l'inéquation.**
$|x+3| \ge 2$ équivaut à $x+3 \le -2$ ou $x+3 \ge 2$, soit $x \le -5$ ou $x \ge -1$. L'ensemble des solutions est donc $S=]-\infty\,;\,-5]\cup[-1\,;\,+\infty[$.

**Étape 2 — Restreindre à l'intervalle $[-6\,;\,0]$.**
Les solutions de $S$ situées dans $[-6\,;\,0]$ forment $[-6\,;\,-5]\cup[-1\,;\,0]$.

**Étape 3 — Compter les entiers.**
Dans $[-6\,;\,-5]$, il y a $-6$ et $-5$, soit $2$ entiers. Dans $[-1\,;\,0]$, il y a $-1$ et $0$, soit $2$ entiers. Au total, $2+2=4$ entiers relatifs sont solutions. Contrôle : $x=-4$ n'est pas solution car $|-1|=1<2$.

> **Conclusion.** $4$ entiers relatifs de $[-6\,;\,0]$ sont solutions.`,
    r`**Étape 1 — Résoudre l'inéquation.**
$|2x+1| \le 5$ équivaut à
$$-5 \le 2x+1 \le 5.$$
On retranche $1$ : $-6 \le 2x \le 4$, puis on divise par $2$ : $-3 \le x \le 2$. Donc $S=[-3\,;\,2]$.

**Étape 2 — Vérifier les propositions.**
A : pour $x=-4$, $|2 \times (-4)+1|=|-7|=7>5$, donc A est fausse. B : pour $x=-3$, $|-6+1|=|-5|=5 \le 5$, donc B est vraie. C : pour $x=2$, $|4+1|=5 \le 5$, donc C est vraie. D : pour $x=2.5$, $|5+1|=6>5$, donc D est fausse.

**Étape 3 — Conclure.**
Les valeurs $-3$ et $2$ sont les bornes de l'intervalle solution, et elles conviennent puisque l'inégalité est large.

> **Conclusion.** Les bonnes réponses sont les propositions B : « $x=-3$ » et C : « $x=2$ ».`,
    r`**Étape 1 — Poser la condition sur le second membre.**
Une valeur absolue est positive ou nulle, donc $|x-1| \le 2x+3$ impose $2x+3 \ge 0$, c'est-à-dire $x \ge -\frac32$.

**Étape 2 — Traduire par un encadrement.**
Sous cette condition, l'inéquation équivaut à
$$-(2x+3) \le x-1 \le 2x+3.$$
À gauche : $-2x-3 \le x-1 \iff -2 \le 3x \iff x \ge -\frac23$.
À droite : $x-1 \le 2x+3 \iff -4 \le x$.

**Étape 3 — Réunir les conditions.**
Les conditions sont $x \ge -\frac32$, $x \ge -\frac23$ et $x \ge -4$. La plus forte est $x \ge -\frac23$, donc $S=[-\frac23\,;\,+\infty[$. Le plus petit entier relatif de $S$ est $0$, car $-1 < -\frac23$. Contrôle : pour $x=0$, $|-1|=1 \le 3$ ; pour $x=-1$, $|-2|=2 \not\le 1$.

> **Conclusion.** Le plus petit entier relatif solution est $\boxed{0}$.`,
    r`**Étape 1 — Poser la condition sur le second membre.**
$|2x-1|<x+4$ impose $x+4>0$, soit $x>-4$.

**Étape 2 — Traduire par un encadrement strict.**
Sous cette condition :
$$-(x+4)<2x-1<x+4.$$
À gauche : $-x-4<2x-1 \iff -3<3x \iff x>-1$.
À droite : $2x-1<x+4 \iff x<5$.

**Étape 3 — Réunir les conditions.**
On doit avoir $x>-4$, $x>-1$ et $x<5$. La condition $x>-1$ implique $x>-4$, donc l'ensemble des solutions est $S=]-1\,;\,5[$. C'est la proposition C. Contrôle : pour $x=0$, $|-1|=1<4$ ; pour $x=5$, $|9|=9 \not< 9$ (inégalité stricte).

> **Conclusion.** La bonne réponse est la proposition C : « $]-1\,;\,5[$ ».`,
    r`**Étape 1 — Condition sur le second membre.**
$|x-2| \le 2x-5$ impose $2x-5 \ge 0$, soit $x \ge \frac52$. Pour un tel $x$, l'inéquation équivaut à
$$-(2x-5) \le x-2 \le 2x-5.$$

**Étape 2 — Résoudre les deux inégalités.**
À gauche : $-2x+5 \le x-2 \iff 7 \le 3x \iff x \ge \frac73$.
À droite : $x-2 \le 2x-5 \iff 3 \le x$.
La condition la plus forte est $x \ge 3$, qui implique $x \ge \frac52$ et $x \ge \frac73$. Donc $S=[3\,;\,+\infty[$.

**Étape 3 — Étudier les affirmations.**
A est vraie. B est fausse : pour $x=2.5$, $|0.5|=0.5$ et $2x-5=0$, donc $0.5 \le 0$ est faux. C est vraie : pour $x=3$, $|1|=1$ et $2x-5=1$. D est vraie : $x \ge 3$ entraîne $2x-5 \ge 1>0$.

> **Conclusion.** Les bonnes réponses sont les propositions A : « L'ensemble des solutions est $[3\,;\,+\infty[$. », C : « Le réel $x=3$ est solution de $(I)$. » et D : « Pour tout $x \ge 3$, on a $2x-5 \ge 0$. ».`,
    r`**Étape 1 — Découper en trois zones.**
Les expressions $x+2$ et $x-3$ s'annulent en $-2$ et $3$. On étudie $x<-2$, puis $-2 \le x \le 3$, puis $x>3$.

**Étape 2 — Résoudre dans chaque zone.**
Si $x<-2$ : $|x+2|=-x-2$ et $|x-3|=3-x$, donc $(-x-2)+(3-x) \le 7$, soit $1-2x \le 7$, d'où $x \ge -3$. On retient $[-3\,;\,-2[$.
Si $-2 \le x \le 3$ : $(x+2)+(3-x)=5 \le 7$, toujours vrai. On retient $[-2\,;\,3]$.
Si $x>3$ : $(x+2)+(x-3)=2x-1 \le 7$, soit $x \le 4$. On retient $]3\,;\,4]$.

**Étape 3 — Réunir et calculer la somme des bornes.**
L'ensemble des solutions est $S=[-3\,;\,4]$. La somme des bornes vaut
$$-3+4=1.$$
Contrôle : pour $x=4$, $|6|+|1|=7$ ; pour $x=0$, $|2|+|-3|=5 \le 7$.

> **Conclusion.** La somme des bornes est $\boxed{1}$.`,
    r`**Étape 1 — Découper en trois zones.**
Les expressions $x-1$ et $x+2$ s'annulent en $1$ et $-2$. On étudie $x<-2$, puis $-2 \le x \le 1$, puis $x>1$.

**Étape 2 — Résoudre dans chaque zone.**
Si $x<-2$ : $|x-1|=1-x$ et $|x+2|=-x-2$, donc $(1-x)+(-x-2) \le 4$, soit $-2x-1 \le 4$, d'où $x \ge -2.5$. On retient $[-2.5\,;\,-2[$.
Si $-2 \le x \le 1$ : $(1-x)+(x+2)=3 \le 4$, toujours vrai. On retient $[-2\,;\,1]$.
Si $x>1$ : $(x-1)+(x+2) \le 4$, soit $2x+1 \le 4$, d'où $x \le 1.5$. On retient $]1\,;\,1.5]$.

**Étape 3 — Réunir et lire la borne supérieure.**
L'ensemble des solutions est $S=[-2.5\,;\,1.5]$. La plus grande solution est donc $1.5=\frac32$. Contrôle : pour $x=\frac32$, $|\frac12|+|\frac72|=0.5+3.5=4$, l'égalité est vérifiée.

> **Conclusion.** La plus grande solution est $\boxed{1.5}$.`,
    r`**Étape 1 — Condition sur le second membre.**
$|3x-2| \le x+6$ impose $x+6 \ge 0$, soit $x \ge -6$.

**Étape 2 — Traduire par un encadrement.**
Sous cette condition :
$$-(x+6) \le 3x-2 \le x+6.$$
À gauche : $-x-6 \le 3x-2 \iff -4 \le 4x \iff x \ge -1$.
À droite : $3x-2 \le x+6 \iff 2x \le 8 \iff x \le 4$.

**Étape 3 — Réunir les conditions.**
Les conditions $x \ge -6$, $x \ge -1$ et $x \le 4$ donnent $S=[-1\,;\,4]$, ce qui est la proposition A. Contrôle : pour $x=-1$, $|-5|=5$ et $x+6=5$ (égalité) ; pour $x=0$, $|-2|=2 \le 6$.

> **Conclusion.** La bonne réponse est la proposition A : « $[-1\,;\,4]$ ».`,
    r`**Étape 1 — Découper en trois zones.**
Les expressions $2x-1$ et $x+2$ s'annulent en $\frac12$ et $-2$. On étudie $x<-2$, puis $-2 \le x \le \frac12$, puis $x>\frac12$.

**Étape 2 — Résoudre dans chaque zone.**
Si $x<-2$ : $|2x-1|=1-2x$ et $|x+2|=-x-2$, donc $(1-2x)+(-x-2) \le 5$, soit $-3x-1 \le 5$, d'où $x \ge -2$. Aucun $x<-2$ ne convient, mais $x=-2$ sera étudié dans la zone centrale.
Si $-2 \le x \le \frac12$ : $(1-2x)+(x+2) \le 5$, soit $3-x \le 5$, d'où $x \ge -2$. Tout l'intervalle $[-2\,;\,\frac12]$ convient.
Si $x>\frac12$ : $(2x-1)+(x+2) \le 5$, soit $3x+1 \le 5$, d'où $x \le \frac43$. On retient $]\frac12\,;\,\frac43]$.

**Étape 3 — Réunir et compter les entiers.**
L'ensemble des solutions est $S=[-2\,;\,\frac43]$. Les entiers relatifs de cet intervalle sont $-2,-1,0,1$, soit $4$ entiers. Contrôle : $x=1$ donne $|1|+|3|=4 \le 5$ ; $x=2$ donne $|3|+|4|=7>5$.

> **Conclusion.** $\boxed{4}$ entiers relatifs sont solutions.`,
    r`**Étape 1 — Comparer les carrés ou utiliser les distances.**
Pour tous réels $a$ et $b$, $|a| \ge |b| \iff a^2 \ge b^2$. Ici :
$$(x-2)^2 \ge (x+4)^2.$$

**Étape 2 — Développer et réduire.**
$$x^2-4x+4 \ge x^2+8x+16 \iff -4x+4 \ge 8x+16 \iff -12 \ge 12x \iff x \le -1.$$
L'ensemble des solutions est donc $S=]-\infty\,;\,-1]$.

**Étape 3 — Éliminer les autres propositions.**
A et B sont les ensembles $x \ge -1$, qui correspondent au sens inverse $|x-2| \le |x+4|$. D est un intervalle fermé qui ne convient pas : pour $x=0$, $|0-2|=2$ et $|0+4|=4$, donc $2 \ge 4$ est faux. C est la seule proposition correcte.

> **Conclusion.** La bonne réponse est la proposition C : « $]-\infty\,;\,-1]$ ».`,
    r`**Étape 1 — Condition sur le second membre.**
$|x-3|<2x-1$ impose $2x-1>0$, soit $x>\frac12$.

**Étape 2 — Traduire par un encadrement strict.**
Sous cette condition :
$$-(2x-1)<x-3<2x-1.$$
À gauche : $-2x+1<x-3 \iff 4<3x \iff x>\frac43$.
À droite : $x-3<2x-1 \iff -2<x$.

**Étape 3 — Réunir et étudier les affirmations.**
Les conditions $x>\frac12$, $x>\frac43$ et $x>-2$ se résument à $x>\frac43$, donc $S=]\frac43\,;\,+\infty[$. A est vraie. B est fausse : pour $x=1$, $|{-2}|=2$ et $2x-1=1$, or $2<1$ est faux. C est vraie : pour $x=2$, $|{-1}|=1<3$. D est vraie car $x>\frac43$ entraîne $2x-1>\frac53>0$.

> **Conclusion.** Les bonnes réponses sont les propositions A : « L'ensemble des solutions est $]\frac43\,;\,+\infty[$. », C : « $x=2$ est solution de $(I)$. » et D : « Pour tout $x>\frac43$, on a $2x-1>0$. ».`,
    r`**Étape 1 — Découper en trois zones.**
Les expressions $x+1$ et $x-3$ s'annulent en $-1$ et $3$. On étudie $x<-1$, puis $-1 \le x \le 3$, puis $x>3$.

**Étape 2 — Résoudre dans chaque zone.**
Si $x<-1$ : $|x+1|=-x-1$ et $|x-3|=3-x$, donc $(-x-1)+(3-x) \ge 6$, soit $2-2x \ge 6$, d'où $x \le -2$. On retient $]-\infty\,;\,-2]$.
Si $-1 \le x \le 3$ : $(x+1)+(3-x)=4 \ge 6$ est faux : aucune solution.
Si $x>3$ : $(x+1)+(x-3) \ge 6$, soit $2x-2 \ge 6$, d'où $x \ge 4$. On retient $[4\,;\,+\infty[$.

**Étape 3 — Compter les entiers de $[-6\,;\,6]$.**
L'ensemble des solutions est $S=]-\infty\,;\,-2]\cup[4\,;\,+\infty[$. Dans $[-6\,;\,6]$, cela donne les entiers $-6,-5,-4,-3,-2$ (soit $5$) et $4,5,6$ (soit $3$). Au total $5+3=8$ entiers. Contrôle : $x=0$ donne $1+3=4<6$, donc $0$ n'est pas solution.

> **Conclusion.** $\boxed{8}$ entiers relatifs de $[-6\,;\,6]$ sont solutions.`,
  ],
  "2nde-equations-p10-s4": [
    r`**Étape 1 — Remplacer $m$ par $1$.**
Si $m=1$, alors $m-1=0$ et $m^2-1=1-1=0$. L'équation devient
$$0 \times x=0,$$
c'est-à-dire $0=0$.

**Étape 2 — Interpréter l'égalité obtenue.**
L'égalité $0=0$ est vraie pour toute valeur réelle de $x$. L'ensemble des solutions est donc $S=\mathbb{R}$ : l'équation admet une infinité de solutions.

**Étape 3 — Éliminer les autres propositions.**
A et D supposent une solution unique, ce qui n'a pas de sens ici. B est faux puisque $x=0$ est solution, comme tout autre réel. La proposition C est la seule correcte.

> **Conclusion.** La bonne réponse est la proposition C : « Une infinité de solutions : $S=\mathbb{R}$. ».`,
    r`**Étape 1 — Mettre l'équation sous la forme $ax=b$.**
L'équation $(m-2)x=5$ est déjà de la forme $ax=b$, avec $a=m-2$ et $b=5$.

**Étape 2 — Discuter suivant la valeur de $a$.**
Si $m-2 \ne 0$, c'est-à-dire $m \ne 2$, on peut diviser par $m-2$ et obtenir l'unique solution $x=\frac{5}{m-2}$. Si $m=2$, l'équation devient $0 \times x=5$, soit $0=5$, ce qui est impossible : il n'y a aucune solution.

**Étape 3 — Conclure sur la valeur interdite.**
L'équation admet donc une unique solution pour tout $m \ne 2$. La valeur à exclure est $m=2$.

> **Conclusion.** La valeur interdite est $m=\boxed{2}$.`,
    r`**Étape 1 — Remplacer $m$ par la valeur proposée.**
Si $m=-3$, alors $m+3=0$. L'équation $(m+3)x=m+3$ devient
$$0 \times x=0.$$

**Étape 2 — Interpréter.**
L'égalité $0=0$ est vraie pour tout réel $x$, donc $S=\mathbb{R}$. La valeur $m=-3$ convient.

**Étape 3 — Vérifier les autres valeurs.**
Si $m=3$, l'équation devient $6x=6$, soit $x=1$ : une seule solution. Si $m=0$, elle devient $3x=3$, soit $x=1$. Si $m=-1$, elle devient $2x=2$, soit $x=1$. Seule la valeur $-3$ donne une équation vraie pour tout $x$.

> **Conclusion.** La bonne réponse est la proposition A : « $m=-3$ ».`,
    r`**Étape 1 — Discuter le coefficient de $x$.**
L'équation $(m-1)x=m^2-1$ s'écrit aussi $(m-1)x=(m-1)(m+1)$.

**Étape 2 — Étudier le cas $m \ne 1$.**
Si $m \ne 1$, alors $m-1 \ne 0$ et on peut diviser par $m-1$ :
$$x=\frac{(m-1)(m+1)}{m-1}=m+1.$$
L'équation admet alors une unique solution. Les valeurs $m=0$, $m=2$ et $m=-1$ sont différentes de $1$ : elles donnent donc une unique solution.

**Étape 3 — Étudier le cas $m=1$.**
Si $m=1$, l'équation devient $0=0$, vraie pour tout réel $x$ : il y a une infinité de solutions, pas une solution unique. La valeur $m=1$ est donc exclue.

> **Conclusion.** Les bonnes réponses sont les propositions A : « $m=0$ », C : « $m=2$ » et D : « $m=-1$ ».`,
    r`**Étape 1 — Discuter suivant $m-1$.**
L'équation $(m-1)x=(m-1)(m+1)$ a une infinité de solutions si elle est de la forme $0 \times x=0$.

**Étape 2 — Résoudre les deux conditions.**
Le coefficient de $x$ est nul lorsque $m-1=0$, soit $m=1$. Pour cette valeur, le second membre $m^2-1=1^2-1=0$ est nul lui aussi. L'équation devient donc $0 \times x=0$.

**Étape 3 — Conclure.**
Pour $m=1$, tout réel $x$ est solution : $S=\mathbb{R}$. Pour $m \ne 1$, l'équation admet l'unique solution $x=m+1$. La valeur cherchée est donc $m=1$.

> **Conclusion.** L'équation admet une infinité de solutions pour $m=1$.`,
    r`**Étape 1 — Factoriser le second membre.**
On cherche deux nombres de somme $5$ et de produit $6$ : ce sont $2$ et $3$. Donc
$$m^2-5m+6=(m-2)(m-3).$$

**Étape 2 — Simplifier pour $m \ne 2$.**
L'équation devient $(m-2)x=(m-2)(m-3)$. Comme $m \ne 2$, on peut diviser par $m-2 \ne 0$ :
$$x=\frac{(m-2)(m-3)}{m-2}=m-3.$$

**Étape 3 — Vérifier.**
En remplaçant $x$ par $m-3$ dans le membre de gauche : $(m-2)(m-3)=m^2-5m+6$. L'égalité est donc vérifiée pour tout $m \ne 2$.

> **Conclusion.** L'unique solution est $\boxed{m-3}$.`,
    r`**Étape 1 — Identifier $a$ et $b$.**
L'équation $(2m-1)x=m+2$ est de la forme $ax=b$ avec $a=2m-1$ et $b=m+2$.

**Étape 2 — Condition d'impossibilité.**
Une équation $ax=b$ n'a aucune solution lorsque $a=0$ et $b \ne 0$. Ici $a=0$ donne $2m-1=0$, soit $m=\frac12$. Pour cette valeur, $b=m+2=\frac12+2=\frac52 \ne 0$.

**Étape 3 — Conclure et éliminer les autres valeurs.**
Pour $m=\frac12$, l'équation devient $0 \times x=\frac52$, impossible : aucune solution. Pour $m=-2$, $m=2$ ou $m=0$, le coefficient $2m-1$ est non nul et il y a une unique solution. Seule la valeur $\frac12$ convient.

> **Conclusion.** La bonne réponse est la proposition B : « $m=\frac12$ ».`,
    r`**Étape 1 — Discuter l'équation.**
$(m-2)x=m-2$ admet une unique solution si et seulement si le coefficient $m-2$ est non nul, c'est-à-dire $m \ne 2$. En effet, si $m=2$, l'équation devient $0=0$ et tout réel est solution.

**Étape 2 — Compter les entiers de $[-5\,;\,5]$.**
Les entiers de $[-5\,;\,5]$ sont au nombre de $5-(-5)+1=11$. Il faut retirer la valeur $m=2$, pour laquelle l'équation n'a pas une unique solution.

**Étape 3 — Conclure.**
Il reste $11-1=10$ entiers $m$ donnant une unique solution. Contrôle : $m=-5$ donne $-7x=-7$, soit $x=1$ ; $m=5$ donne $3x=3$, soit $x=1$.

> **Conclusion.** $\boxed{10}$ entiers $m$ de $[-5\,;\,5]$ conviennent.`,
    r`**Étape 1 — Factoriser et discuter.**
$(m+1)x=m^2-1$ s'écrit $(m+1)x=(m+1)(m-1)$. Si $m=-1$, l'équation devient $0=0$, donc $S=\mathbb{R}$. Si $m \ne -1$, on divise par $m+1 \ne 0$ et on obtient $x=m-1$.

**Étape 2 — Vérifier les affirmations A et B.**
A est vraie d'après le cas $m=-1$. B est vraie : pour $m \ne -1$, la simplification donne bien $x=m-1$.

**Étape 3 — Vérifier C et D.**
C : si $m=0$, la solution est $x=0-1=-1$, et non $1$ : C est fausse. D : si $m=2$, la solution est $x=2-1=1$ : D est vraie. Contrôle direct pour $m=2$ : $3x=3$, donc $x=1$.

> **Conclusion.** Les bonnes réponses sont les propositions A : « Si $m=-1$, tout réel est solution. », B : « Si $m \ne -1$, l'unique solution est $x=m-1$. » et D : « Si $m=2$, la solution est $x=1$. ».`,
    r`**Étape 1 — Discuter le coefficient.**
$(m^2-1)x=m-1$ s'écrit $(m-1)(m+1)x=m-1$. Le coefficient s'annule pour $m=1$ ou $m=-1$.

**Étape 2 — Étudier les deux valeurs singulières.**
Si $m=1$, l'équation devient $0 \times x=0$, donc $S=\mathbb{R}$ : une infinité de solutions. Si $m=-1$, elle devient $0 \times x=-2$, soit $0=-2$, impossible : aucune solution.

**Étape 3 — Conclure.**
L'équation n'admet aucune solution exactement lorsque $m=-1$. Pour $m \ne \pm 1$, elle admet l'unique solution $x=\frac{1}{m+1}$.

> **Conclusion.** La valeur cherchée est $m=\boxed{-1}$.`,
    r`**Étape 1 — Écrire les conditions d'une infinité de solutions.**
L'équation $(m^2-1)x=m^2+m$ est vraie pour tout réel $x$ si et seulement si les deux membres sont nuls : $m^2-1=0$ et $m^2+m=0$.

**Étape 2 — Résoudre chaque condition.**
$m^2-1=0 \iff (m-1)(m+1)=0 \iff m=1$ ou $m=-1$.
$m^2+m=0 \iff m(m+1)=0 \iff m=0$ ou $m=-1$.

**Étape 3 — Chercher les valeurs communes.**
La seule valeur qui vérifie les deux conditions est $m=-1$. En effet, pour $m=1$ on obtient $0=2$, et pour $m=0$ on obtient $-x=0$, soit $x=0$ seulement. Dans $[-5\,;\,5]$, il y a donc un seul entier $m$ qui convient : $-1$.

> **Conclusion.** $\boxed{1}$ entier $m$ de $[-5\,;\,5]$ convient.`,
    r`**Étape 1 — Factoriser le second membre.**
$m^2-2m=m(m-2)$. L'équation s'écrit donc
$$(m-2)x=m(m-2).$$

**Étape 2 — Discuter suivant $m$.**
Si $m \ne 2$, alors $m-2 \ne 0$ et on divise par $m-2$ : $x=m$. L'ensemble des solutions est $S=\{m\}$.
Si $m=2$, l'équation devient $0 \times x=0$, donc $S=\mathbb{R}$.

**Étape 3 — Comparer aux propositions.**
A donne $S=\{2\}$ au lieu de $S=\{m\}$. B oublie le cas $m=2$. C donne $S=\varnothing$ pour $m=2$, ce qui est faux puisque $0=0$. Seule D donne la discussion complète correcte.

> **Conclusion.** La bonne réponse est la proposition D : « Si $m \ne 2$, $S=\{m\}$ ; si $m=2$, $S=\mathbb{R}$. ».`,
    r`**Étape 1 — Réécrire l'équation.**
$(m-1)x=m^2-1=(m-1)(m+1)$. En transposant, on obtient
$$(m-1)x-(m-1)(m+1)=0 \iff (m-1)\big(x-(m+1)\big)=0.$$
L'affirmation A est vraie.

**Étape 2 — Discuter suivant $m$.**
Si $m=1$, l'équation devient $0 \times x=0$, donc $S=\mathbb{R}$ : B est vraie. Si $m \ne 1$, alors $x=m+1$. Pour $m=0$, on obtient $x=1$ : C est vraie.

**Étape 3 — Vérifier D.**
Pour $m=-2$, on a $m-1=-3 \ne 0$ et $x=m+1=-1$. L'équation admet donc la solution $x=-1$ : D est fausse. Contrôle : $-3 \times (-1)=3$ et $(-2)^2-1=3$.

> **Conclusion.** Les bonnes réponses sont les propositions A : « L'équation $(E)$ équivaut à $(m-1)\big(x-(m+1)\big)=0$. », B : « Si $m=1$, $S=\mathbb{R}$. » et C : « Si $m=0$, l'unique solution est $x=1$. ».`,
    r`**Étape 1 — Factoriser les deux membres.**
$m^2-4=(m-2)(m+2)$ et $m^2-m-2=(m-2)(m+1)$. L'équation devient
$$(m-2)(m+2)x=(m-2)(m+1).$$

**Étape 2 — Discuter suivant $m$.**
Si $m \ne 2$ et $m \ne -2$, on divise par $(m-2)(m+2) \ne 0$ : l'équation admet l'unique solution $x=\frac{m+1}{m+2}$.
Si $m=2$, elle devient $0=0$ : une infinité de solutions.
Si $m=-2$, elle devient $0=4$, car $(m-2)(m+1)=(-4)(-1)=4$ : aucune solution.

**Étape 3 — Compter dans $[-3\,;\,3]$.**
Les entiers de $[-3\,;\,3]$ sont $-3,-2,-1,0,1,2,3$, soit $7$ valeurs. On exclut $m=-2$ et $m=2$, qui ne donnent pas exactement une solution. Il reste $7-2=5$ entiers : $-3,-1,0,1,3$.

> **Conclusion.** $\boxed{5}$ entiers $m$ de $[-3\,;\,3]$ conviennent.`,
    r`**Étape 1 — Discuter le coefficient.**
L'équation $(2m-1)x=m+2$ a une unique solution si et seulement si $2m-1 \ne 0$, soit $m \ne \frac12$.

**Étape 2 — Isoler $x$.**
Sous la condition $m \ne \frac12$, on divise les deux membres par $2m-1 \ne 0$ :
$$x=\frac{m+2}{2m-1}.$$

**Étape 3 — Vérifier.**
En remplaçant $x$ par cette expression : $(2m-1) \times \frac{m+2}{2m-1}=m+2$, ce qui redonne bien le second membre. La solution est donc correcte pour tout $m \ne \frac12$.

> **Conclusion.** L'unique solution est $\boxed{(m+2)/(2m-1)}$.`,
    r`**Étape 1 — Factoriser les deux membres.**
$m^2-3m+2=(m-1)(m-2)$ et $m^2-1=(m-1)(m+1)$. L'équation s'écrit
$$(m-1)(m-2)x=(m-1)(m+1).$$

**Étape 2 — Discuter suivant $m$.**
Si $m=1$, l'équation devient $0=0$ : une infinité de solutions, donc pas de solution unique.
Si $m=2$, elle devient $0=3$ : aucune solution.
Si $m \ne 1$ et $m \ne 2$, l'unique solution est
$$x=\frac{m+1}{m-2}=1+\frac{3}{m-2}.$$

**Étape 3 — Chercher les solutions entières.**
Pour $m \in [-5\,;\,5]$ entier, $x$ est entier si et seulement si $m-2$ divise $3$. Donc $m-2 \in \{-3,-1,1,3\}$, ce qui donne $m \in \{-1,1,3,5\}$. La valeur $m=1$ est exclue (infinité de solutions). Les valeurs $m=-1$, $m=3$ et $m=5$ donnent respectivement $x=0$, $x=4$ et $x=2$. Il y a donc $3$ valeurs.

> **Conclusion.** $\boxed{3}$ entiers $m$ de $[-5\,;\,5]$ conviennent.`,
    r`**Étape 1 — Condition d'existence des solutions.**
L'équation $|x-1|=2m-3$ admet des solutions si et seulement si $2m-3 \ge 0$, soit $m \ge \frac32$.

**Étape 2 — Nombre de solutions suivant $m$.**
Si $2m-3<0$, aucune solution. Si $2m-3=0$, l'équation $|x-1|=0$ admet l'unique solution $x=1$. Si $2m-3>0$, l'équation équivaut à $x-1=2m-3$ ou $x-1=-(2m-3)$, ce qui donne deux solutions distinctes : $x=1+(2m-3)$ et $x=1-(2m-3)$.

**Étape 3 — Conclure.**
On obtient exactement deux solutions si et seulement si $2m-3>0$, c'est-à-dire $m>\frac32$. La valeur $m=\frac32$ donne une seule solution, et $m<\frac32$ aucune : A est la seule proposition correcte.

> **Conclusion.** La bonne réponse est la proposition A : « $m>\frac32$ ».`,
    r`**Étape 1 — Factoriser le coefficient.**
$(m^2-1)x=m-1$ s'écrit $(m-1)(m+1)x=m-1$. Le coefficient s'annule pour $m=1$ et $m=-1$.

**Étape 2 — Étudier les cas singuliers.**
Si $m=-1$, l'équation devient $0 \times x=-2$, impossible : aucune solution. A est vraie. Si $m=1$, elle devient $0=0$ : tout réel est solution. B est vraie.

**Étape 3 — Cas général et vérification de C et D.**
Si $m \ne \pm 1$, on divise par $(m-1)(m+1) \ne 0$ :
$$x=\frac{m-1}{(m-1)(m+1)}=\frac{1}{m+1}.$$
C est vraie. Pour $m=2$, on obtient $x=\frac13$ et non $3$ : D est fausse. Contrôle : $3x=1$, donc $x=\frac13$.

> **Conclusion.** Les bonnes réponses sont les propositions A : « Si $m=-1$, $(E)$ n'a aucune solution. », B : « Si $m=1$, tout réel est solution. » et C : « Si $m \ne \pm 1$, l'unique solution est $x=\frac{1}{m+1}$. ».`,
    r`**Étape 1 — Discuter l'équation.**
$(m-1)x=m^2-4$ admet une unique solution si et seulement si $m \ne 1$. Dans ce cas,
$$x=\frac{m^2-4}{m-1}.$$

**Étape 2 — Effectuer la division euclidienne.**
On écrit $m^2-4=(m-1)(m+1)-3$. En effet, $(m-1)(m+1)-3=m^2-1-3=m^2-4$. Donc
$$x=m+1-\frac{3}{m-1}.$$

**Étape 3 — Chercher les $m$ entiers de $[-4\,;\,4]$.**
Pour $m$ entier différent de $1$, $x$ est entier si et seulement si $m-1$ divise $3$, c'est-à-dire $m-1 \in \{-3,-1,1,3\}$. On obtient $m \in \{-2,0,2,4\}$, quatre valeurs toutes comprises dans $[-4\,;\,4]$ et différentes de $1$. Contrôle : $m=-2$ donne $x=0$, $m=0$ donne $x=4$, $m=2$ donne $x=0$, $m=4$ donne $x=4$.

> **Conclusion.** $\boxed{4}$ entiers $m$ de $[-4\,;\,4]$ conviennent.`,
    r`**Étape 1 — Isoler $x^2$ suivant $m$.**
L'équation $(m-2)x^2=m^2-4$ s'écrit $(m-2)x^2=(m-2)(m+2)$.

**Étape 2 — Discuter suivant $m$.**
Si $m=2$, l'équation devient $0 \times x^2=0$, vraie pour tout réel : une infinité de solutions.
Si $m \ne 2$, on divise par $m-2 \ne 0$ et on obtient $x^2=m+2$.
— Si $m+2<0$, soit $m<-2$ : aucune solution réelle.
— Si $m+2=0$, soit $m=-2$ : $x^2=0$, une seule solution $x=0$.
— Si $m+2>0$, soit $m>-2$ : $x^2=m+2$ admet deux solutions réelles distinctes $\sqrt{m+2}$ et $-\sqrt{m+2}$.

**Étape 3 — Compter les entiers de $[-5\,;\,5]$.**
Il faut $m>-2$ et $m \ne 2$. Les entiers de $[-5\,;\,5]$ strictement supérieurs à $-2$ sont $-1,0,1,2,3,4,5$, soit $7$ valeurs. On retire $m=2$, pour lequel l'équation a une infinité de solutions. Il reste $6$ valeurs : $-1,0,1,3,4,5$.

> **Conclusion.** $\boxed{6}$ entiers $m$ de $[-5\,;\,5]$ conviennent.`,
  ],
  "2nde-equations-p10-s5": [
    r`**Étape 1 — Donner la condition d'existence.**
Le quotient $\frac{x+1}{x-1}$ existe si et seulement si $x-1 \ne 0$, soit $x \ne 1$.

**Étape 2 — Multiplier par $x-1$.**
Pour $x \ne 1$, on multiplie les deux membres par $x-1 \ne 0$ :
$$x+1=2(x-1) \iff x+1=2x-2.$$
On isole $x$ : $1+2=2x-x$, soit $x=3$.

**Étape 3 — Vérifier et comparer aux propositions.**
La valeur $x=3$ est différente de la valeur interdite $1$. Contrôle : $\frac{3+1}{3-1}=\frac42=2$. L'ensemble des solutions est donc $S=\{3\}$. B propose $-3$ : pour $x=-3$, $\frac{-2}{-4}=\frac12 \ne 2$. D propose la valeur interdite $1$, qui annule le dénominateur.

> **Conclusion.** La bonne réponse est la proposition C : « $\{3\}$ ».`,
    r`**Étape 1 — Condition d'existence.**
Le quotient existe si et seulement si $x+2 \ne 0$, soit $x \ne -2$.

**Étape 2 — Multiplier par $x+2$.**
Pour $x \ne -2$, l'équation équivaut à
$$2x-1=3(x+2) \iff 2x-1=3x+6.$$
On isole $x$ : $-1-6=3x-2x$, soit $x=-7$.

**Étape 3 — Vérifier.**
La valeur $-7$ est différente de la valeur interdite $-2$. Contrôle : $\frac{2 \times (-7)-1}{-7+2}=\frac{-15}{-5}=3$. La solution est donc bien $-7$.

> **Conclusion.** La solution est $x=\boxed{-7}$.`,
    r`**Étape 1 — Identifier le dénominateur.**
L'expression $\frac{x+3}{x-5}$ n'existe que si son dénominateur est non nul :
$$x-5 \ne 0.$$

**Étape 2 — Résoudre.**
$$x-5=0 \iff x=5.$$
La valeur interdite est donc $x=5$.

**Étape 3 — Éliminer les autres propositions.**
A propose $x=-5$ : le dénominateur vaut alors $-10 \ne 0$, donc l'expression existe. C propose $x=3$, qui annule le numérateur mais pas le dénominateur : l'expression vaut alors $0$, elle est bien définie. D propose $x=-3$, qui annule le numérateur sans annuler le dénominateur. Seule la valeur $5$ est interdite.

> **Conclusion.** La bonne réponse est la proposition B : « $x=5$ ».`,
    r`**Étape 1 — Poser l'équation du dénominateur.**
L'équation n'a de sens que si le dénominateur est non nul :
$$(x-1)(x+3) \ne 0.$$

**Étape 2 — Résoudre le produit nul.**
Un produit est nul si et seulement si l'un de ses facteurs est nul :
$$x-1=0 \iff x=1, \qquad x+3=0 \iff x=-3.$$

**Étape 3 — Conclure sur les valeurs interdites.**
Les valeurs interdites sont donc $x=1$ et $x=-3$. Les valeurs $x=0$ et $x=3$ ne sont pas interdites : le dénominateur y vaut respectivement $-3$ et $12$, tous deux non nuls. Le numérateur $x+1$ ne joue aucun rôle dans les conditions d'existence.

> **Conclusion.** Les bonnes réponses sont les propositions A : « $x=1$ » et B : « $x=-3$ ».`,
    r`**Étape 1 — Condition d'existence.**
Le quotient $\frac{x-2}{x+4}$ existe si et seulement si $x+4 \ne 0$, soit $x \ne -4$.

**Étape 2 — Résoudre l'équation.**
Un quotient est nul si et seulement si son numérateur est nul et son dénominateur est non nul. Pour $x \ne -4$ :
$$\frac{x-2}{x+4}=0 \iff x-2=0 \iff x=2.$$

**Étape 3 — Vérifier.**
La valeur $x=2$ est différente de la valeur interdite $-4$. Contrôle : $\frac{2-2}{2+4}=\frac06=0$. La solution est donc $2$.

> **Conclusion.** La solution est $x=2$.`,
    r`**Étape 1 — Conditions d'existence.**
Les dénominateurs $x+3$ et $x-2$ doivent être non nuls : $x \ne -3$ et $x \ne 2$.

**Étape 2 — Multiplier en croix.**
Pour $x \ne -3$ et $x \ne 2$, l'égalité des quotients équivaut à l'égalité des produits en croix :
$$(x-1)(x-2)=(x+2)(x+3).$$
En développant : $x^2-3x+2=x^2+5x+6$. Les termes $x^2$ s'annulent, donc
$$-3x+2=5x+6 \iff -8x=4 \iff x=-\frac12.$$

**Étape 3 — Vérifier.**
La valeur $-\frac12$ est différente de $-3$ et de $2$. Contrôle : $\frac{-1.5}{2.5}=-0.6$ et $\frac{1.5}{-2.5}=-0.6$. L'égalité est bien vérifiée.

> **Conclusion.** La solution est $x=\boxed{-0.5}$.`,
    r`**Étape 1 — Condition d'existence.**
Le quotient existe si et seulement si $x-2 \ne 0$, soit $x \ne 2$.

**Étape 2 — Multiplier par $x-2$.**
Pour $x \ne 2$, on multiplie les deux membres par $x-2 \ne 0$ :
$$x+3=(x-2)+5=x+3.$$
Cette égalité est vraie pour tout $x$. L'équation est donc vérifiée par tout réel $x$ tel que $x \ne 2$.

**Étape 3 — Écrire l'ensemble des solutions.**
L'ensemble des solutions est $S=\mathbb{R}\setminus\{2\}$. La valeur $2$ reste exclue car elle annule le dénominateur : on ne peut pas l'inclure. C'est la proposition A. B oublie toutes les solutions, C réintroduit la valeur interdite et D ne donne qu'une solution particulière.

> **Conclusion.** La bonne réponse est la proposition A : « $S=\mathbb{R}\setminus\{2\}$ ».`,
    r`**Étape 1 — Simplifier chaque quotient.**
Pour $x \ne 1$, $x^2-1=(x-1)(x+1)$, donc
$$\frac{x^2-1}{x-1}=\frac{(x-1)(x+1)}{x-1}=x+1.$$
Pour $x \ne 2$, $x^2-4=(x-2)(x+2)$, donc
$$\frac{x^2-4}{x-2}=x+2.$$

**Étape 2 — Calculer la différence.**
$$\frac{x^2-1}{x-1}-\frac{x^2-4}{x-2}=(x+1)-(x+2)=x+1-x-2=-1.$$

**Étape 3 — Vérifier sur un exemple.**
Pour $x=0$, l'expression vaut $\frac{-1}{-1}-\frac{-4}{-2}=1-2=-1$. Le résultat est constant, égal à $-1$.

> **Conclusion.** L'expression simplifiée est $\boxed{-1}$.`,
    r`**Étape 1 — Condition d'existence et équation équivalente.**
Le dénominateur est $x-2$, donc $x \ne 2$. Pour $x \ne 2$, on multiplie les deux membres par $x-2 \ne 0$ :
$$x+1=3.$$

**Étape 2 — Résoudre et confronter à la condition.**
$x+1=3 \iff x=2$. Mais la valeur $x=2$ est précisément la valeur interdite : elle annule le dénominateur. Elle ne peut donc pas être retenue.

**Étape 3 — Conclure sur les affirmations.**
L'équation n'admet aucune solution. A est vraie (valeur interdite $2$), B est vraie (équation équivalente $x+1=3$), D est vraie (aucune solution). C est fausse : $x=2$ rendrait le quotient initial non défini.

> **Conclusion.** Les bonnes réponses sont les propositions A : « La valeur interdite est $x=2$. », B : « Pour $x \ne 2$, l'équation équivaut à $x+1=3$. » et D : « L'équation n'admet aucune solution. ».`,
    r`**Étape 1 — Condition d'existence.**
Le quotient existe si et seulement si $x+1 \ne 0$, soit $x \ne -1$.

**Étape 2 — Multiplier par $x+1$.**
Pour $x \ne -1$, les deux quotients ont le même dénominateur non nul ; l'égalité équivaut donc à l'égalité des numérateurs :
$$x-2=2 \iff x=4.$$

**Étape 3 — Vérifier.**
La valeur $4$ est différente de la valeur interdite $-1$. Contrôle : $\frac{4-2}{4+1}=\frac25$ et $\frac{2}{4+1}=\frac25$. L'égalité est bien vérifiée. La solution est donc $4$.

> **Conclusion.** La solution est $x=\boxed{4}$.`,
    r`**Étape 1 — Conditions d'existence et dénominateur commun.**
Les quotients existent si et seulement si $x-1 \ne 0$ et $x+1 \ne 0$, soit $x \ne 1$ et $x \ne -1$. Notons que $x^2-1=(x-1)(x+1)$.

**Étape 2 — Multiplier par $x^2-1$.**
Pour $x \ne \pm 1$, on multiplie les deux membres par $(x-1)(x+1) \ne 0$ :
$$(x+1)+(x-1)=3.$$
En réduisant : $2x=3$, donc $x=\frac32=1.5$.

**Étape 3 — Vérifier.**
La valeur $1.5$ est différente de $1$ et de $-1$. Contrôle : $\frac{1}{0.5}+\frac{1}{2.5}=2+0.4=2.4$ et $\frac{3}{1.5^2-1}=\frac{3}{1.25}=2.4$. La solution est correcte.

> **Conclusion.** La solution est $x=\boxed{1.5}$.`,
    r`**Étape 1 — Conditions d'existence.**
Les dénominateurs $x-1$ et $x+2$ doivent être non nuls : $x \ne 1$ et $x \ne -2$.

**Étape 2 — Ramener à une égalité de quotients.**
Pour $x \ne 1$ et $x \ne -2$, l'équation s'écrit
$$\frac{x+2}{x-1}=\frac{x+1}{x+2}.$$
En multipliant en croix :
$$(x+2)^2=(x+1)(x-1).$$

**Étape 3 — Développer et résoudre.**
$$x^2+4x+4=x^2-1 \iff 4x=-5 \iff x=-\frac54.$$
La valeur $-\frac54$ est différente de $1$ et de $-2$. Contrôle : pour $x=-1.25$, $\frac{0.75}{-2.25}=-\frac13$ et $\frac{-0.25}{0.75}=-\frac13$. C'est la proposition C.

> **Conclusion.** La bonne réponse est la proposition C : « $x=-\frac54$ ».`,
    r`**Étape 1 — Condition d'existence et simplification.**
Le quotient existe si et seulement si $x-1 \ne 0$, soit $x \ne 1$. Pour $x \ne 1$, on factorise $x^2-1=(x-1)(x+1)$ :
$$\frac{x^2-1}{x-1}=\frac{(x-1)(x+1)}{x-1}=x+1.$$

**Étape 2 — Résoudre l'équation simplifiée.**
L'équation équivaut alors à
$$x+1=x+3 \iff 1=3,$$
ce qui est impossible. Aucune valeur de $x$ ne convient.

**Étape 3 — Conclure sur les affirmations.**
A est vraie : $x=1$ est la valeur interdite. B est vraie : c'est l'équation obtenue après simplification. D est vraie : l'équation n'a aucune solution. C est fausse : $x=1$ est exclu du domaine, le quotient initial n'y existe pas.

> **Conclusion.** Les bonnes réponses sont les propositions A : « La valeur interdite est $x=1$. », B : « Pour $x \ne 1$, l'équation équivaut à $x+1=x+3$. » et D : « L'équation n'admet aucune solution. ».`,
    r`**Étape 1 — Condition d'existence.**
Le quotient existe si et seulement si $x-2 \ne 0$, soit $x \ne 2$.

**Étape 2 — Multiplier par $x-2$.**
Pour $x \ne 2$, on multiplie les deux membres par $x-2 \ne 0$ :
$$x+1=2(x-2)+1.$$
En développant : $x+1=2x-4+1=2x-3$. Donc $1+3=2x-x$, soit $x=4$.

**Étape 3 — Vérifier.**
La valeur $4$ est différente de la valeur interdite $2$. Contrôle : $\frac{4+1}{4-2}=\frac52$ et $2+\frac{1}{4-2}=2+\frac12=\frac52$. L'égalité est vérifiée.

> **Conclusion.** La solution est $x=\boxed{4}$.`,
    r`**Étape 1 — Conditions d'existence et dénominateur commun.**
Les quotients existent si et seulement si $x \ne 2$ et $x \ne 1$. Le dénominateur commun est $(x-1)(x-2)$.

**Étape 2 — Multiplier par $(x-1)(x-2)$.**
Pour $x \ne 1$ et $x \ne 2$, on multiplie les deux membres par $(x-1)(x-2) \ne 0$ :
$$3(x-1)-2(x-2)=1.$$
En développant : $3x-3-2x+4=1$, soit $x+1=1$, donc $x=0$.

**Étape 3 — Vérifier.**
La valeur $0$ est différente de $1$ et de $2$. Contrôle : $\frac{3}{0-2}-\frac{2}{0-1}=-\frac32+2=\frac12$ et $\frac{1}{(-1)(-2)}=\frac12$. La solution est correcte.

> **Conclusion.** La solution est $x=\boxed{0}$.`,
    r`**Étape 1 — Conditions d'existence.**
Les dénominateurs $x+2$ et $x-1$ doivent être non nuls : $x \ne -2$ et $x \ne 1$.

**Étape 2 — Multiplier en croix et développer.**
Pour $x \ne -2$ et $x \ne 1$ :
$$(2x-1)(x-1)=(2x+3)(x+2).$$
À gauche : $2x^2-3x+1$. À droite : $2x^2+7x+6$. Les termes $2x^2$ s'annulent :
$$-3x+1=7x+6 \iff -10x=5 \iff x=-\frac12.$$

**Étape 3 — Vérifier.**
La valeur $-\frac12$ est différente de $-2$ et de $1$. Contrôle : $\frac{2 \times (-0.5)-1}{-0.5+2}=\frac{-2}{1.5}=-\frac43$ et $\frac{2 \times (-0.5)+3}{-0.5-1}=\frac{2}{-1.5}=-\frac43$. C'est la proposition D.

> **Conclusion.** La bonne réponse est la proposition D : « $x=-\frac12$ ».`,
    r`**Étape 1 — Factoriser et déterminer les valeurs interdites.**
Le dénominateur $x^2-3x+2=(x-1)(x-2)$ s'annule en $x=1$ et $x=2$, qui sont interdits. Le numérateur se factorise : $x^2-1=(x-1)(x+1)$.

**Étape 2 — Simplifier pour $x \ne 1$ et $x \ne 2$.**
$$\frac{x^2-1}{x^2-3x+2}=\frac{(x-1)(x+1)}{(x-1)(x-2)}=\frac{x+1}{x-2}.$$
L'équation équivaut donc à $\frac{x+1}{x-2}=2$, soit, en multipliant par $x-2 \ne 0$ :
$$x+1=2(x-2) \iff x+1=2x-4 \iff x=5.$$

**Étape 3 — Vérifier.**
La valeur $5$ est différente de $1$ et de $2$. Contrôle : $\frac{5^2-1}{5^2-15+2}=\frac{24}{12}=2$. La solution est donc $5$.

> **Conclusion.** La solution est $x=\boxed{5}$.`,
    r`**Étape 1 — Conditions d'existence.**
Les dénominateurs $x-2$ et $x+1$ doivent être non nuls : $x \ne 2$ et $x \ne -1$. A est vraie.

**Étape 2 — Multiplier en croix.**
Pour $x \ne -1$ et $x \ne 2$, l'équation équivaut à
$$(x+1)^2=(x-2)^2.$$
B est vraie. En développant : $x^2+2x+1=x^2-4x+4$, donc $2x+1=-4x+4$, soit $6x=3$. C est vraie.

**Étape 3 — Résoudre et vérifier D.**
$6x=3 \iff x=\frac12=0.5$. Cette valeur est différente de $-1$ et de $2$ : c'est l'unique solution. D est fausse, car $x=2$ est une valeur interdite et ne peut pas être solution. Contrôle : $\frac{1.5}{-1.5}=-1$ et $\frac{-1.5}{1.5}=-1$.

> **Conclusion.** Les bonnes réponses sont les propositions A : « Les valeurs interdites sont $x=-1$ et $x=2$. », B : « Pour $x \ne -1$ et $x \ne 2$, l'équation $(E)$ équivaut à $(x+1)^2=(x-2)^2$. » et C : « En développant, on obtient $6x=3$. ».`,
    r`**Étape 1 — Conditions d'existence et dénominateur commun.**
Les quotients existent si et seulement si $x-2 \ne 0$ et $x+1 \ne 0$, soit $x \ne 2$ et $x \ne -1$. On multiplie par $(x-2)(x+1) \ne 0$.

**Étape 2 — Développer et réduire.**
$$(2x+1)(x+1)-(x+3)(x-2)=(x-2)(x+1).$$
Or $(2x+1)(x+1)=2x^2+3x+1$ et $(x+3)(x-2)=x^2+x-6$, donc le membre de gauche vaut $x^2+2x+7$. Le membre de droite vaut $x^2-x-2$. Ainsi
$$x^2+2x+7=x^2-x-2 \iff 3x=-9 \iff x=-3.$$

**Étape 3 — Vérifier.**
La valeur $-3$ est différente de $2$ et de $-1$. Contrôle : $\frac{-5}{-5}-\frac{0}{-2}=1-0=1$. La solution est donc $-3$.

> **Conclusion.** La solution est $x=\boxed{-3}$.`,
    r`**Étape 1 — Conditions d'existence.**
Le premier quotient existe si $x \ne 3$ ; le second si $x \ne 1$. Le domaine est donc $\mathbb{R}\setminus\{1\,;\,3\}$.

**Étape 2 — Simplifier chaque membre.**
Pour $x \ne 3$, $x^2-9=(x-3)(x+3)$, donc $\frac{x^2-9}{x-3}=x+3$.
Pour $x \ne 1$, $x^2-4x+3=(x-1)(x-3)$, donc $\frac{x^2-4x+3}{x-1}=x-3$.

**Étape 3 — Résoudre et conclure.**
L'équation équivaut à $x+3=x-3$, soit $3=-3$, ce qui est impossible. Elle n'admet donc aucune solution réelle : le nombre de solutions est $0$. Aucune valeur interdite ne peut être réintroduite comme solution.

> **Conclusion.** L'équation admet $\boxed{0}$ solution.`,
  ],
  "2nde-equations-p10-s6": [
    r`**Étape 1 — Identifier $a$, $b$ et $c$.**
Pour $x^2-4x+3=0$, on a $a=1$, $b=-4$ et $c=3$.

**Étape 2 — Appliquer la formule du discriminant.**
$$\Delta=b^2-4ac=(-4)^2-4 \times 1 \times 3=16-12=4.$$

**Étape 3 — Conclure et éliminer les autres propositions.**
Le discriminant vaut $4$. A propose $12$, qui est le produit $4ac$ ; B propose $-4$, erreur de signe ; D propose $16$, qui est seulement $b^2$. Seule la proposition C est correcte.

> **Conclusion.** La bonne réponse est la proposition C : « $4$ ».`,
    r`**Étape 1 — Calculer le discriminant.**
Pour $x^2-5x+6=0$, $a=1$, $b=-5$, $c=6$ :
$$\Delta=(-5)^2-4 \times 1 \times 6=25-24=1.$$

**Étape 2 — Calculer les solutions.**
Comme $\Delta>0$, l'équation admet deux solutions :
$$x_1=\frac{5-1}{2}=2, \qquad x_2=\frac{5+1}{2}=3.$$

**Étape 3 — Calculer la somme.**
$$2+3=5.$$
On peut aussi utiliser la formule de la somme des racines : $-\frac{b}{a}=-\frac{-5}{1}=5$. Les deux méthodes donnent le même résultat.

> **Conclusion.** La somme des solutions est $\boxed{5}$.`,
    r`**Étape 1 — Calculer le discriminant.**
Pour $x^2+2x+5=0$, on a $a=1$, $b=2$, $c=5$ :
$$\Delta=2^2-4 \times 1 \times 5=4-20=-16.$$

**Étape 2 — Interpréter le signe de $\Delta$.**
Ici $\Delta=-16<0$. Dans $\mathbb{R}$, un discriminant strictement négatif signifie que l'équation n'admet aucune solution réelle.

**Étape 3 — Conclure et éliminer les autres propositions.**
Le nombre de solutions réelles est donc $0$ : c'est la proposition A. B et C supposent des solutions réelles, et D est impossible pour une équation du second degré non identiquement nulle. On peut aussi écrire $x^2+2x+5=(x+1)^2+4>0$.

> **Conclusion.** La bonne réponse est la proposition A : « $0$ ».`,
    r`**Étape 1 — Étudier $x^2-1=0$ et $x^2+1=0$.**
$x^2-1=0 \iff (x-1)(x+1)=0 \iff x=1$ ou $x=-1$ : deux solutions distinctes, A convient. $x^2+1=0 \iff x^2=-1$, impossible dans $\mathbb{R}$ : B ne convient pas.

**Étape 2 — Étudier $x^2-4x+4=0$ et $x^2-3x+2=0$.**
$x^2-4x+4=(x-2)^2=0 \iff x=2$ : une seule solution double, C ne convient pas. $x^2-3x+2=(x-1)(x-2)=0 \iff x=1$ ou $x=2$ : deux solutions distinctes, D convient.

**Étape 3 — Conclure.**
Seules les équations A et D admettent deux solutions réelles distinctes. On peut aussi calculer leurs discriminants : $\Delta=4$ et $\Delta=1$, tous deux strictement positifs.

> **Conclusion.** Les bonnes réponses sont les propositions A : « $x^2-1=0$ » et D : « $x^2-3x+2=0$ ».`,
    r`**Étape 1 — Isoler $x^2$.**
L'équation $x^2=9$ s'écrit $x^2-9=0$.

**Étape 2 — Factoriser et résoudre.**
On reconnaît une différence de carrés : $x^2-9=(x-3)(x+3)$. Donc
$$x^2=9 \iff (x-3)(x+3)=0 \iff x=3 \quad \text{ou} \quad x=-3.$$

**Étape 3 — Compter les solutions.**
Les solutions sont $-3$ et $3$ : elles sont distinctes, donc l'équation admet $2$ solutions réelles. Il ne faut pas oublier la solution négative.

> **Conclusion.** L'équation admet $2$ solutions réelles.`,
    r`**Étape 1 — Identifier les coefficients.**
Pour $2x^2-3x+1=0$, on a $a=2$, $b=-3$ et $c=1$.

**Étape 2 — Calculer $\Delta$.**
$$\Delta=b^2-4ac=(-3)^2-4 \times 2 \times 1=9-8=1.$$

**Étape 3 — Interpréter.**
Le discriminant vaut $1>0$ : l'équation admet donc deux solutions réelles distinctes, qui sont $\frac{3-1}{4}=\frac12$ et $\frac{3+1}{4}=1$. La valeur demandée est bien $\Delta=1$.

> **Conclusion.** Le discriminant vaut $\boxed{1}$.`,
    r`**Étape 1 — Vérifier les racines données.**
On donne $x_1=2$ et $x_2=3$. Leur somme vaut $2+3=5$ et leur produit vaut $2 \times 3=6$, ce qui correspond bien au trinôme $x^2-5x+6$.

**Étape 2 — Appliquer la forme factorisée.**
Pour un trinôme unitaire de racines $x_1$ et $x_2$, on a
$$x^2-5x+6=(x-x_1)(x-x_2)=(x-2)(x-3).$$

**Étape 3 — Vérifier en développant.**
$$(x-2)(x-3)=x^2-3x-2x+6=x^2-5x+6.$$
On retrouve bien le trinôme de départ : la factorisation est correcte.

> **Conclusion.** La forme factorisée est $\boxed{(x-2)(x-3)}$.`,
    r`**Étape 1 — Calculer le discriminant.**
Pour $x^2-2x-3=0$, on a $a=1$, $b=-2$, $c=-3$ :
$$\Delta=(-2)^2-4 \times 1 \times (-3)=4+12=16.$$

**Étape 2 — Calculer les solutions.**
$\sqrt{\Delta}=4$, donc
$$x_1=\frac{2-4}{2}=-1, \qquad x_2=\frac{2+4}{2}=3.$$

**Étape 3 — Conclure et éliminer les autres propositions.**
L'ensemble des solutions est $S=\{-1\,;\,3\}$, ce qui est la proposition D. On vérifie : $(-1)^2-2(-1)-3=1+2-3=0$ et $9-6-3=0$. A et B ont des signes faux, C oublie la solution positive.

> **Conclusion.** La bonne réponse est la proposition D : « $\{-1\,;\,3\}$ ».`,
    r`**Étape 1 — Calculer le discriminant.**
Pour $2x^2-5x+3=0$, on a $a=2$, $b=-5$, $c=3$ :
$$\Delta=(-5)^2-4 \times 2 \times 3=25-24=1.$$

**Étape 2 — Calculer les solutions.**
Les solutions sont
$$x_1=\frac{5-1}{4}=1, \qquad x_2=\frac{5+1}{4}=\frac32.$$

**Étape 3 — Calculer le produit.**
$$1 \times \frac32=\frac32=1.5.$$
On peut contrôler avec la formule du produit des racines : $\frac{c}{a}=\frac32$. Les deux méthodes donnent le même résultat.

> **Conclusion.** Le produit des racines est $\boxed{1.5}$.`,
    r`**Étape 1 — Calculer le discriminant.**
Pour $x^2-4x+3=0$, $a=1$, $b=-4$, $c=3$ :
$$\Delta=(-4)^2-4 \times 1 \times 3=16-12=4.$$
L'affirmation A est vraie.

**Étape 2 — Calculer les solutions.**
$\sqrt{\Delta}=2$, donc les solutions sont $\frac{4-2}{2}=1$ et $\frac{4+2}{2}=3$. L'affirmation B est vraie.

**Étape 3 — Vérifier somme et produit.**
La somme vaut $1+3=4=-\frac{b}{a}$ : C est vraie. Le produit vaut $1 \times 3=3=\frac{c}{a}$, et non $4$ : D est fausse.

> **Conclusion.** Les bonnes réponses sont les propositions A : « $\Delta=4$ », B : « Les solutions sont $x=1$ et $x=3$. » et C : « La somme des racines vaut $4$. ».`,
    r`**Étape 1 — Calculer le discriminant.**
Pour $x^2+mx+4=0$, $a=1$, $b=m$, $c=4$ :
$$\Delta=m^2-4 \times 1 \times 4=m^2-16.$$

**Étape 2 — Condition d'absence de solution réelle.**
L'équation n'admet aucune solution réelle si et seulement si $\Delta<0$, c'est-à-dire
$$m^2-16<0 \iff (m-4)(m+4)<0 \iff -4<m<4.$$

**Étape 3 — Compter les entiers de $[-10\,;\,10]$.**
Les entiers strictement compris entre $-4$ et $4$ sont $-3,-2,-1,0,1,2,3$, soit $7$ valeurs. Les bornes $m=-4$ et $m=4$ donnent $\Delta=0$ et une solution double : elles ne conviennent pas.

> **Conclusion.** $\boxed{7}$ entiers $m$ de $[-10\,;\,10]$ conviennent.`,
    r`**Étape 1 — Calculer le discriminant.**
Pour $x^2-4x+m=0$, on a $a=1$, $b=-4$, $c=m$ :
$$\Delta=(-4)^2-4 \times 1 \times m=16-4m.$$

**Étape 2 — Condition de deux solutions distinctes.**
L'équation admet deux solutions réelles distinctes si et seulement si $\Delta>0$ :
$$16-4m>0 \iff 16>4m \iff m<4.$$

**Étape 3 — Conclure et éliminer les autres propositions.**
La condition est $m<4$, ce qui est la proposition B. A donne le contraire ; C correspond à $\Delta=0$ (une solution double) ; D inclut $m=4$, qui ne donne qu'une solution.

> **Conclusion.** La bonne réponse est la proposition B : « $m<4$ ».`,
    r`**Étape 1 — Calculer le discriminant.**
Pour $x^2-2x-3=0$, $a=1$, $b=-2$, $c=-3$ :
$$\Delta=(-2)^2-4 \times 1 \times (-3)=4+12=16.$$
A est vraie.

**Étape 2 — Calculer les solutions.**
$\sqrt{\Delta}=4$, donc les solutions sont $\frac{2-4}{2}=-1$ et $\frac{2+4}{2}=3$. B est vraie.

**Étape 3 — Vérifier somme et produit.**
La somme vaut $-1+3=2$, et non $-2$ : C est fausse. Le produit vaut $(-1) \times 3=-3=\frac{c}{a}$ : D est vraie. On contrôle aussi $-\frac{b}{a}=2$.

> **Conclusion.** Les bonnes réponses sont les propositions A : « $\Delta=16$ », B : « Les solutions sont $x=-1$ et $x=3$. » et D : « Le produit des racines vaut $-3$. ».`,
    r`**Étape 1 — Calculer le discriminant.**
Pour $3x^2-7x+2=0$, $a=3$, $b=-7$, $c=2$ :
$$\Delta=(-7)^2-4 \times 3 \times 2=49-24=25.$$

**Étape 2 — Calculer les solutions.**
$\sqrt{\Delta}=5$, donc
$$x_1=\frac{7-5}{6}=\frac{2}{6}=\frac13, \qquad x_2=\frac{7+5}{6}=\frac{12}{6}=2.$$

**Étape 3 — Comparer et conclure.**
Les solutions sont $\frac13$ et $2$. Comme $2>\frac13$, la plus grande solution est $2$. Contrôle : $3 \times 2^2-7 \times 2+2=12-14+2=0$.

> **Conclusion.** La plus grande solution est $\boxed{2}$.`,
    r`**Étape 1 — Calculer le discriminant.**
Pour $2x^2+5x+2$, $a=2$, $b=5$, $c=2$ :
$$\Delta=5^2-4 \times 2 \times 2=25-16=9.$$

**Étape 2 — Calculer les racines.**
$\sqrt{\Delta}=3$, donc les racines sont
$$x_1=\frac{-5-3}{4}=-2, \qquad x_2=\frac{-5+3}{4}=-\frac12.$$

**Étape 3 — Factoriser et vérifier.**
Pour $ax^2+bx+c$ de racines $x_1$ et $x_2$, on a $ax^2+bx+c=a(x-x_1)(x-x_2)$. Donc
$$2x^2+5x+2=2(x+2)\left(x+\frac12\right)=(x+2)(2x+1).$$
En développant : $(2x+1)(x+2)=2x^2+4x+x+2=2x^2+5x+2$.

> **Conclusion.** La forme factorisée est $\boxed{(2x+1)(x+2)}$.`,
    r`**Étape 1 — Calculer le discriminant.**
Pour $x^2+mx+4=0$, on a $a=1$, $b=m$, $c=4$ :
$$\Delta=m^2-16.$$

**Étape 2 — Traduire l'absence de solution réelle.**
L'équation n'admet aucune solution réelle si et seulement si $\Delta<0$ :
$$m^2-16<0 \iff (m-4)(m+4)<0 \iff -4<m<4.$$

**Étape 3 — Conclure et éliminer les autres propositions.**
L'ensemble des valeurs de $m$ est donc $]-4\,;\,4[$, ce qui est la proposition A. B inclut les bornes qui donnent $\Delta=0$ (une solution double) ; C est l'ensemble où $\Delta>0$ (deux solutions) ; D est incomplet.

> **Conclusion.** La bonne réponse est la proposition A : « $m \in ]-4\,;\,4[$ ».`,
    r`**Étape 1 — Calculer le discriminant.**
Pour $x^2-mx+9=0$, $a=1$, $b=-m$, $c=9$ :
$$\Delta=(-m)^2-4 \times 1 \times 9=m^2-36.$$

**Étape 2 — Condition de deux solutions distinctes.**
Il faut $\Delta>0$, soit
$$m^2-36>0 \iff (m-6)(m+6)>0 \iff m<-6 \quad \text{ou} \quad m>6.$$

**Étape 3 — Compter les entiers de $[-10\,;\,10]$.**
Les entiers inférieurs à $-6$ sont $-10,-9,-8,-7$ (soit $4$). Les entiers supérieurs à $6$ sont $7,8,9,10$ (soit $4$). Au total, $4+4=8$ entiers conviennent. Les valeurs $m=\pm 6$ donnent $\Delta=0$ et sont exclues.

> **Conclusion.** $\boxed{8}$ entiers $m$ de $[-10\,;\,10]$ conviennent.`,
    r`**Étape 1 — Calculer le discriminant.**
Pour $2x^2+3x-2=0$, $a=2$, $b=3$, $c=-2$ :
$$\Delta=3^2-4 \times 2 \times (-2)=9+16=25.$$
A est vraie.

**Étape 2 — Calculer les solutions.**
$\sqrt{\Delta}=5$, donc
$$x_1=\frac{-3-5}{4}=-2, \qquad x_2=\frac{-3+5}{4}=\frac12.$$
B est vraie.

**Étape 3 — Vérifier somme et produit.**
La somme vaut $-2+\frac12=-\frac32=-\frac{b}{a}$ : C est vraie. Le produit vaut $(-2) \times \frac12=-1=\frac{c}{a}$, et non $1$ : D est fausse.

> **Conclusion.** Les bonnes réponses sont les propositions A : « $\Delta=25$ », B : « Les solutions sont $x=-2$ et $x=\frac12$. » et C : « La somme des racines vaut $-\frac32$. ».`,
    r`**Étape 1 — Utiliser la somme et le produit des racines.**
Pour $2x^2-7x+3=0$, on a $a=2$, $b=-7$, $c=3$. Donc
$$x_1+x_2=-\frac{b}{a}=\frac72, \qquad x_1x_2=\frac{c}{a}=\frac32.$$

**Étape 2 — Exprimer $x_1^2+x_2^2$.**
On utilise l'identité
$$x_1^2+x_2^2=(x_1+x_2)^2-2x_1x_2.$$

**Étape 3 — Calculer.**
$$x_1^2+x_2^2=\left(\frac72\right)^2-2 \times \frac32=\frac{49}{4}-3=\frac{49}{4}-\frac{12}{4}=\frac{37}{4}=9.25.$$
Contrôle : les racines sont $\frac12$ et $3$, et $\left(\frac12\right)^2+3^2=0.25+9=9.25$.

> **Conclusion.** On obtient $x_1^2+x_2^2=\boxed{9.25}$.`,
    r`**Étape 1 — Vérifier que l'équation est bien du second degré.**
Le coefficient de $x^2$ est $m-1$. Pour avoir deux solutions réelles distinctes, il faut d'abord $m-1 \ne 0$, soit $m \ne 1$. Si $m=1$, l'équation devient $2x+1=0$, qui admet une seule solution.

**Étape 2 — Calculer et étudier le discriminant.**
Pour $m \ne 1$, $a=m-1$, $b=2$, $c=1$ :
$$\Delta=2^2-4(m-1) \times 1=4-4m+4=8-4m=4(2-m).$$
On veut $\Delta>0$ : $4(2-m)>0 \iff 2-m>0 \iff m<2$.

**Étape 3 — Compter les entiers de $[-4\,;\,4]$.**
Les conditions sont $m<2$ et $m \ne 1$. Les entiers de $[-4\,;\,4]$ strictement inférieurs à $2$ sont $-4,-3,-2,-1,0,1$, soit $6$ valeurs. On retire $m=1$, pour lequel l'équation est du premier degré. Il reste $5$ valeurs : $-4,-3,-2,-1,0$.

> **Conclusion.** $\boxed{5}$ entiers $m$ de $[-4\,;\,4]$ conviennent.`,
  ],
  "2nde-equations-p10-s7": [
    r`**Étape 1 — Utiliser la positivité d'un carré.**
Pour tout réel $x$, le carré $(x-1)^2$ est supérieur ou égal à $0$. Il ne peut jamais être strictement négatif.

**Étape 2 — Étudier le cas d'égalité.**
$(x-1)^2=0 \iff x-1=0 \iff x=1$. Le carré s'annule en $x=1$ et il est strictement positif pour tout $x \ne 1$.

**Étape 3 — Conclure et éliminer les autres propositions.**
Le carré est donc toujours positif ou nul : c'est la proposition B. A est faux car la valeur $x=1$ donne $0$, pas un nombre strictement positif. C est faux car un carré n'est jamais négatif. D est faux car $(x-1)^2 \ge 0$ aussi pour $x<1$.

> **Conclusion.** La bonne réponse est la proposition B : « Toujours positif ou nul. ».`,
    r`**Étape 1 — Étudier le signe du facteur carré.**
$(x-1)^2 \ge 0$ pour tout réel $x$, et $(x-1)^2=0$ seulement en $x=1$. Pour $x \ne 1$, le produit a donc le signe de $x+2$.

**Étape 2 — Résoudre l'inéquation.**
Le produit est négatif ou nul lorsque $x+2 \le 0$, c'est-à-dire $x \le -2$, ou lorsque le facteur carré s'annule, c'est-à-dire $x=1$. Ainsi
$$S=]-\infty\,;\,-2]\cup\{1\}.$$

**Étape 3 — Compter les entiers de $[-4\,;\,4]$.**
Dans $[-4\,;\,4]$, les entiers inférieurs ou égaux à $-2$ sont $-4,-3,-2$, et on ajoute l'entier isolé $1$. Cela donne $4$ entiers solutions : $-4,-3,-2,1$. Contrôle : $x=0$ donne $(-1)^2 \times 2=2>0$, donc $0$ est exclu.

> **Conclusion.** $\boxed{4}$ entiers relatifs de $[-4\,;\,4]$ sont solutions.`,
    r`**Étape 1 — Étudier le facteur carré.**
$(x+3)^2 \ge 0$ pour tout réel $x$, et $(x+3)^2=0$ seulement en $x=-3$. Pour que le produit soit strictement positif, il faut donc $x \ne -3$ et $x-2>0$.

**Étape 2 — Résoudre.**
$x-2>0 \iff x>2$. Cette condition exclut automatiquement $-3$. L'ensemble des solutions est donc
$$S=]2\,;\,+\infty[.$$

**Étape 3 — Éliminer les autres propositions.**
B inclut $2$, qui donne un produit nul et non strictement positif. C correspondrait au signe négatif du produit (avec exclusion de $-3$), et D inclut la zone où le produit est négatif. Seule A convient. Contrôle : $x=0$ donne $9 \times (-2)=-18<0$, exclu ; $x=3$ donne $36 \times 1>0$, accepté.

> **Conclusion.** La bonne réponse est la proposition A : « $]2\,;\,+\infty[$ ».`,
    r`**Étape 1 — Appliquer la règle du produit nul.**
Un produit est nul si et seulement si l'un de ses facteurs est nul :
$$(x-2)^2(x+1)=0 \iff (x-2)^2=0 \quad \text{ou} \quad x+1=0.$$

**Étape 2 — Résoudre chaque facteur.**
$(x-2)^2=0 \iff x-2=0 \iff x=2$. Ensuite $x+1=0 \iff x=-1$. Les valeurs qui annulent le produit sont donc $2$ et $-1$.

**Étape 3 — Vérifier les propositions.**
A : $x=2$ annule $(x-2)^2$, donc A est vraie. B : $x=-2$ donne $(-4)^2 \times (-1)=-16 \ne 0$, donc B est fausse. C : $x=-1$ annule $x+1$, donc C est vraie. D : $x=1$ donne $(-1)^2 \times 2=2 \ne 0$, donc D est fausse.

> **Conclusion.** Les bonnes réponses sont les propositions A : « $x=2$ » et C : « $x=-1$ ».`,
    r`**Étape 1 — Écrire l'équation d'annulation.**
Le facteur $(x-5)^2$ s'annule si et seulement si
$$(x-5)^2=0.$$

**Étape 2 — Résoudre.**
Un carré est nul si et seulement si son expression de base est nulle :
$$(x-5)^2=0 \iff x-5=0 \iff x=5.$$

**Étape 3 — Vérifier.**
Pour $x=5$, $(5-5)^2=0^2=0$. Pour toute autre valeur, $x-5 \ne 0$ donc $(x-5)^2>0$. La seule valeur d'annulation est donc $5$.

> **Conclusion.** Le facteur $(x-5)^2$ s'annule en $x=5$.`,
    r`**Étape 1 — Étudier le signe du facteur carré.**
$(x-2)^2 \ge 0$ pour tout réel $x$, et $(x-2)^2=0$ seulement en $x=2$. En $x=2$, le produit vaut $0$, donc il n'est pas strictement négatif.

**Étape 2 — Résoudre l'inéquation.**
Pour $x \ne 2$, le produit a le signe de $x+3$. Il est strictement négatif lorsque $x+3<0$, soit $x<-3$. Donc
$$S=]-\infty\,;\,-3[.$$

**Étape 3 — Compter les entiers de $[-6\,;\,2]$.**
Les entiers de $[-6\,;\,2]$ strictement inférieurs à $-3$ sont $-6,-5,-4$, soit $3$ entiers. Contrôle : $x=-3$ donne $25 \times 0=0$, exclu ; $x=-2$ donne $16 \times 1=16>0$, exclu.

> **Conclusion.** $\boxed{3}$ entiers relatifs de $[-6\,;\,2]$ sont solutions.`,
    r`**Étape 1 — Étudier le facteur carré.**
$(x-1)^2 \ge 0$ pour tout réel $x$, et $(x-1)^2=0$ seulement en $x=1$. Pour $x \ne 1$, le produit a le signe de $x+2$.

**Étape 2 — Résoudre l'inéquation.**
Le produit est positif ou nul dans deux cas : soit $x+2 \ge 0$, soit le carré s'annule, c'est-à-dire $x=1$. La condition $x+2 \ge 0$ donne $x \ge -2$. Or $x=1$ vérifie déjà $x \ge -2$. Donc
$$S=[-2\,;\,+\infty[.$$

**Étape 3 — Éliminer les autres propositions.**
A est l'ensemble des solutions de l'inéquation avec un facteur non carré, où $x=1$ est isolé. B est l'intervalle où le produit est négatif ou nul. D oublie la borne $-2$, qui donne un produit nul et doit être incluse. Seule C convient.

> **Conclusion.** La bonne réponse est la proposition C : « $[-2\,;\,+\infty[$ ».`,
    r`**Étape 1 — Étudier le signe de $f(x)$ et l'affirmation A.**
$(x-1)^2 \ge 0$ et $(x-1)^2=0$ en $x=1$. Pour $x \ne 1$, $f(x)$ a le signe de $x+2$. Ainsi $f(x) \le 0 \iff x+2 \le 0$ ou $x=1$, soit $x \le -2$ ou $x=1$. A est vraie.

**Étape 2 — Vérifier B et C par le calcul.**
$f(1)=(1-1)^2(1+2)=0$ : B est vraie. $f(0)=(-1)^2 \times 2=1 \times 2=2$ : C est vraie.

**Étape 3 — Étudier D.**
Pour $x=1$, qui vérifie pourtant $x>-2$, on a $f(1)=0$, et non $f(1)>0$. L'affirmation D est donc fausse. En fait, $f(x)>0$ pour $x \in ]-2\,;\,1[\cup]1\,;\,+\infty[$.

> **Conclusion.** Les bonnes réponses sont les propositions A : « $f(x) \le 0$ équivaut à $x \le -2$ ou $x=1$. », B : « $f(1)=0$. » et C : « $f(0)=2$. ».`,
    r`**Étape 1 — Factoriser le numérateur.**
$(x-1)^2=(x-1)(x-1)$. Pour $x \ne 1$, on peut écrire
$$\frac{(x-1)^2(x+2)}{x-1}=\frac{(x-1)(x-1)(x+2)}{x-1}.$$

**Étape 2 — Simplifier par $x-1 \ne 0$.**
En simplifiant un facteur $x-1$ au numérateur et au dénominateur, on obtient
$$\frac{(x-1)^2(x+2)}{x-1}=(x-1)(x+2).$$

**Étape 3 — Vérifier.**
En développant : $(x-1)(x+2)=x^2+2x-x-2=x^2+x-2$. Pour $x=0$, l'expression initiale vaut $\frac{(-1)^2 \times 2}{-1}=-2$ et la forme simplifiée vaut $(-1) \times 2=-2$. Les deux expressions coïncident pour $x \ne 1$.

> **Conclusion.** L'expression simplifiée est $\boxed{(x-1)(x+2)}$.`,
    r`**Étape 1 — Étudier le facteur carré.**
$(x+1)^2 \ge 0$ pour tout réel $x$, et $(x+1)^2=0$ seulement en $x=-1$. Pour $x \ne -1$, le produit a le signe de $x-4$.

**Étape 2 — Résoudre l'inéquation.**
Le produit est positif ou nul si $x-4 \ge 0$, c'est-à-dire $x \ge 4$, ou si le facteur carré s'annule, c'est-à-dire $x=-1$. Ainsi
$$S=\{ -1 \}\cup[4\,;\,+\infty[.$$

**Étape 3 — Compter les entiers de $[-5\,;\,5]$.**
Dans $[-5\,;\,5]$, les solutions sont l'entier isolé $-1$ et les entiers $4$ et $5$, soit $3$ entiers au total. Contrôle : $x=0$ donne $1 \times (-4)=-4<0$, exclu ; $x=-1$ donne $0$, accepté.

> **Conclusion.** $\boxed{3}$ entiers relatifs de $[-5\,;\,5]$ sont solutions.`,
    r`**Étape 1 — Étudier le facteur carré.**
$(2x-1)^2 \ge 0$ pour tout réel $x$, et $(2x-1)^2=0 \iff 2x-1=0 \iff x=\frac12$. Pour $x \ne \frac12$, le produit a le signe de $x+3$.

**Étape 2 — Résoudre l'inéquation.**
Le produit est négatif ou nul si $x+3 \le 0$, soit $x \le -3$, ou si le carré s'annule, soit $x=\frac12$. Donc
$$S=]-\infty\,;\,-3]\cup\left\{\frac12\right\}.$$

**Étape 3 — Chercher le plus grand entier solution.**
L'intervalle $]-\infty\,;\,-3]$ contient tous les entiers inférieurs ou égaux à $-3$ ; le nombre $\frac12$ n'est pas entier. Le plus grand entier solution est donc $-3$. Contrôle : $x=-3$ donne $(-7)^2 \times 0=0 \le 0$.

> **Conclusion.** Le plus grand entier solution est $\boxed{-3}$.`,
    r`**Étape 1 — Étudier le facteur carré.**
$(x-2)^2 \ge 0$ pour tout réel $x$, et $(x-2)^2=0$ seulement en $x=2$. Pour que le produit soit strictement positif, il faut $x \ne 2$ et $x+1>0$.

**Étape 2 — Résoudre.**
$x+1>0 \iff x>-1$. En excluant $x=2$, l'ensemble des solutions est
$$S=]-1\,;\,2[\cup]2\,;\,+\infty[.$$

**Étape 3 — Éliminer les autres propositions.**
A inclut $x=2$, où le produit vaut $0$ et n'est pas strictement positif. C inclut $x=-1$, où le produit est nul. D oublie les solutions de l'intervalle $]-1\,;\,2[$, où le produit est positif. Seule B convient.

> **Conclusion.** La bonne réponse est la proposition B : « $]-1\,;\,2[\cup]2\,;\,+\infty[$ ».`,
    r`**Étape 1 — Étudier le facteur carré.**
$(x-3)^2 \ge 0$ pour tout réel $x$, et $(x-3)^2=0$ seulement en $x=3$. Pour $x \ne 3$, le produit a le signe de $x+1$.

**Étape 2 — Résoudre l'inéquation.**
Le produit est négatif ou nul si $x+1 \le 0$, soit $x \le -1$, ou si le carré s'annule, soit $x=3$. Donc
$$S=]-\infty\,;\,-1]\cup\{3\}.$$
A est vraie et B est vraie.

**Étape 3 — Vérifier C et D.**
Pour $x=0$, le produit vaut $(-3)^2 \times 1=9>0$ : C est fausse. Le facteur $(x-3)^2$ est positif ou nul : il ne change pas le signe du produit, il ne fait que l'annuler en $x=3$. D est vraie.

> **Conclusion.** Les bonnes réponses sont les propositions A : « L'ensemble des solutions est $]-\infty\,;\,-1]\cup\{3\}$. », B : « $x=3$ est solution de $(I)$. » et D : « Le facteur $(x-3)^2$ ne change pas le signe du produit. ».`,
    r`**Étape 1 — Déterminer le domaine et le signe du dénominateur.**
Le quotient existe si et seulement si $x-3 \ne 0$, soit $x \ne 3$. Pour $x \ne 3$, $(x-3)^2>0$. Le quotient a donc le signe de $(x-1)^2(x+2)$.

**Étape 2 — Résoudre l'inéquation.**
$(x-1)^2 \ge 0$ et s'annule en $x=1$. Le quotient est négatif ou nul si $x+2 \le 0$, soit $x \le -2$, ou si le numérateur s'annule, soit $x=1$. La valeur interdite $3$ n'intervient pas dans ces solutions. Donc
$$S=]-\infty\,;\,-2]\cup\{1\}.$$

**Étape 3 — Compter les entiers de $[-5\,;\,5]$.**
Les entiers inférieurs ou égaux à $-2$ sont $-5,-4,-3,-2$, et on ajoute l'entier isolé $1$. Cela donne $5$ entiers solutions. Contrôle : $x=0$ donne un quotient positif, exclu.

> **Conclusion.** $\boxed{5}$ entiers relatifs de $[-5\,;\,5]$ sont solutions.`,
    r`**Étape 1 — Étudier le facteur carré.**
$(x-1)^2 \ge 0$ pour tout réel $x$, et $(x-1)^2=0$ seulement en $x=1$. Pour que le produit soit strictement négatif, il faut donc $x \ne 1$ et $x^2-4<0$.

**Étape 2 — Résoudre $x^2-4<0$.**
$x^2-4=(x-2)(x+2)$. Ce produit est strictement négatif entre les racines $-2$ et $2$ :
$$x^2-4<0 \iff -2<x<2.$$
En excluant $x=1$, on obtient $S=]-2\,;\,1[\cup]1\,;\,2[$.

**Étape 3 — Compter les entiers solutions.**
Les entiers de $]-2\,;\,2[$ sont $-1,0,1$. Comme $x=1$ est exclu (le produit y vaut $0$ et non un nombre strictement négatif), il reste $-1$ et $0$, soit $2$ entiers.

> **Conclusion.** $\boxed{2}$ entiers relatifs sont solutions.`,
    r`**Étape 1 — Étudier le facteur carré.**
$(x-2)^2 \ge 0$ pour tout réel $x$, et $(x-2)^2=0$ seulement en $x=2$. Pour que le produit soit strictement négatif, il faut $x \ne 2$ et $x^2-1<0$.

**Étape 2 — Résoudre $x^2-1<0$.**
$x^2-1=(x-1)(x+1)$, donc $x^2-1<0 \iff -1<x<1$. La valeur $2$ n'appartient pas à cet intervalle : la condition $x \ne 2$ est automatiquement vérifiée. Ainsi
$$S=]-1\,;\,1[.$$

**Étape 3 — Éliminer les autres propositions.**
A inclut les bornes $-1$ et $1$, où le produit est nul. B ajoute $2$, où le produit est nul. C correspond au signe positif du produit. Seule D convient. Contrôle : $x=0$ donne $(-1) \times 4=-4<0$, accepté.

> **Conclusion.** La bonne réponse est la proposition D : « $]-1\,;\,1[$ ».`,
    r`**Étape 1 — Factoriser le trinôme et étudier le carré.**
$x^2-3x+2=(x-1)(x-2)$ et $(x+1)^2 \ge 0$, avec $(x+1)^2=0$ en $x=-1$. Pour $x \ne -1$, le produit a le signe de $(x-1)(x-2)$.

**Étape 2 — Résoudre l'inéquation.**
$(x-1)(x-2) \le 0 \iff 1 \le x \le 2$. De plus, en $x=-1$, le facteur carré s'annule et le produit vaut $0 \le 0$. Donc
$$S=\{-1\}\cup[1\,;\,2].$$

**Étape 3 — Calculer la somme des solutions entières.**
Les solutions entières sont $-1$, $1$ et $2$. Leur somme vaut
$$-1+1+2=2.$$
Contrôle : $x=0$ donne $(0-1)(0-2) \times 1^2=2>0$, donc $0$ n'est pas solution.

> **Conclusion.** La somme des solutions entières est $\boxed{2}$.`,
    r`**Étape 1 — Déterminer le domaine et le signe du dénominateur.**
Le quotient existe si et seulement si $x-3 \ne 0$, soit $x \ne 3$. Pour $x \ne 3$, $(x-3)^2>0$. Le quotient a donc le signe de $(x-1)^2(x+2)$.

**Étape 2 — Résoudre l'inéquation.**
$(x-1)^2 \ge 0$ et s'annule en $x=1$. Le quotient est négatif ou nul si $x+2 \le 0$, soit $x \le -2$, ou si le numérateur s'annule, soit $x=1$. Donc
$$S=]-\infty\,;\,-2]\cup\{1\}.$$
A est vraie et B est vraie. Le quotient est bien défini pour tout $x \ne 3$ : D est vraie.

**Étape 3 — Vérifier C.**
La valeur $x=3$ annule le dénominateur : le quotient n'est pas défini en $3$, donc $3$ ne peut pas être solution. C est fausse. De plus, $3$ n'appartient pas à l'ensemble $S$ trouvé.

> **Conclusion.** Les bonnes réponses sont les propositions A : « L'ensemble des solutions est $]-\infty\,;\,-2]\cup\{1\}$. », B : « $x=1$ est solution de $(I)$. » et D : « Le quotient est défini pour tout réel $x \ne 3$. ».`,
    r`**Étape 1 — Étudier les facteurs carrés.**
$(x-1)^2 \ge 0$ et $(x+2)^2 \ge 0$ pour tout réel $x$. Le produit est strictement négatif si et seulement si $x-3<0$ et si aucun facteur carré n'est nul.

**Étape 2 — Résoudre l'inéquation.**
$x-3<0 \iff x<3$. Les facteurs carrés s'annulent en $x=1$ et $x=-2$, valeurs à exclure car le produit y vaut $0$. Donc
$$S=]-\infty\,;\,3[\setminus\{-2\,;\,1\}.$$

**Étape 3 — Compter les entiers de $[-4\,;\,4]$.**
Les entiers de $[-4\,;\,4]$ strictement inférieurs à $3$ sont $-4,-3,-2,-1,0,1,2$, soit $7$ valeurs. On retire $-2$ et $1$, qui annulent le produit. Il reste $5$ entiers : $-4,-3,-1,0,2$. Contrôle : $x=0$ donne $1 \times 4 \times (-3)=-12<0$, accepté.

> **Conclusion.** $\boxed{5}$ entiers relatifs de $[-4\,;\,4]$ sont solutions.`,
    r`**Étape 1 — Déterminer le domaine et le signe du dénominateur.**
Le quotient existe si et seulement si $x+3 \ne 0$, soit $x \ne -3$. Pour $x \ne -3$, $(x+3)^2>0$. Le quotient a donc le signe de $(x^2-4)(x-1)^2$.

**Étape 2 — Résoudre l'inéquation.**
$(x-1)^2 \ge 0$ et s'annule en $x=1$. Le quotient est positif ou nul si $x^2-4 \ge 0$, ou si $(x-1)^2=0$, c'est-à-dire $x=1$. Or $x^2-4 \ge 0 \iff x \le -2$ ou $x \ge 2$. Ainsi
$$S=]-\infty\,;\,-2]\cup\{1\}\cup[2\,;\,+\infty[,$$
avec la valeur interdite $x=-3$.

**Étape 3 — Compter les entiers de $[-5\,;\,5]$.**
Pour $x \le -2$, les entiers de $[-5\,;\,-2]$ sont $-5,-4,-3,-2$ ; on retire $-3$, interdit, ce qui donne $-5,-4,-2$, soit $3$ entiers. On ajoute l'entier isolé $1$, puis les entiers $2,3,4,5$, soit $4$ entiers. Au total : $3+1+4=8$ entiers solutions.

> **Conclusion.** $\boxed{8}$ entiers relatifs de $[-5\,;\,5]$ sont solutions.`,
  ],
  "2nde-equations-p11-s0": [
    r`**Étape 1 — Isoler le terme en $x$.**
On ajoute $6$ aux deux membres : $3x=6$.

**Étape 2 — Diviser par le coefficient de $x$.**
Comme $3\neq 0$, on divise par $3$ : $x=\dfrac{6}{3}=2$.

**Étape 3 — Vérifier et éliminer les autres propositions.**
Pour $x=2$, $3\times 2-6=6-6=0$. A donne $-2$, qui ne convient pas ; C et D non plus. Seule B est exacte.

> **Conclusion.** La bonne réponse est la proposition B : « $x=2$ ».`,
    r`**Étape 1 — Isoler le terme en $x$.**
On retranche $15$ aux deux membres : $5x=-15$.

**Étape 2 — Diviser par $5$.**
On obtient $x=\dfrac{-15}{5}=-3$.

**Étape 3 — Vérifier.**
Pour $x=-3$, $5x+15=5\times(-3)+15=-15+15=0$. La solution est correcte. On peut aussi diviser directement par $5$ : $x=-\dfrac{15}{5}=-3$. L'équation est bien du type $ax+b=0$ avec $a=5\neq 0$ et $b=15$, donc elle admet une unique solution.

> **Conclusion.** La solution est $\boxed{-3}$.`,
    r`**Étape 1 — Analyser l'équation.**
L'équation $0x+4=0$ s'écrit $0+4=0$, c'est-à-dire $4=0$, pour tout réel $x$.

**Étape 2 — Conclure.**
L'égalité $4=0$ est fausse quelle que soit la valeur de $x$. Aucun réel n'est donc solution.

**Étape 3 — Interpréter avec le cours.**
On est dans le cas $a=0$ et $b\neq 0$ : l'ensemble des solutions est $\varnothing$.

> **Conclusion.** La réponse est « non » : l'équation $0x+4=0$ n'admet aucune solution.`,
    r`**Étape 1 — Tester A et B.**
A : pour $x=4$, $2x-8=8-8=0$, donc A convient. B : pour $x=4$, $3x+12=12+12=24\neq 0$, donc B ne convient pas.

**Étape 2 — Tester C et D.**
C : pour $x=4$, $\dfrac{x}{2}=\dfrac{4}{2}=2$, donc C convient. D : pour $x=4$, $5x=20\neq 25$, donc D ne convient pas.

**Étape 3 — Conclure.**
Les équations vérifiées par $x=4$ sont A et C.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $2x-8=0$ » et la proposition C : « $\dfrac{x}{2}=2$ ».`,
    r`**Étape 1 — Regrouper les termes en $x$.**
On retranche $4x$ et on ajoute $3$ :
$$ 7x-3=4x+9 \iff 7x-4x=9+3 \iff 3x=12. $$

**Étape 2 — Résoudre.**
On divise par $3$ : $x=\dfrac{12}{3}=4$.

**Étape 3 — Vérifier.**
Pour $x=4$, $7x-3=28-3=25$ et $4x+9=16+9=25$. La solution est correcte. L'erreur fréquente est de mal changer les signes en transposant : on obtient $7x-4x=9+3$ et non $9-3$.

> **Conclusion.** La solution est $\boxed{4}$.`,
    r`**Étape 1 — Simplifier l'équation.**
L'équation $0x+0=0$ s'écrit $0=0$ pour tout réel $x$. C'est une égalité toujours vraie.

**Étape 2 — Conclure.**
Tout réel $x$ est solution : l'ensemble des solutions est $\mathbb{R}$.

**Étape 3 — Éliminer les autres propositions.**
A donne l'ensemble vide, B donne seulement $0$, D donne seulement $1$ : ces propositions sont fausses. Seule C est exacte.

> **Conclusion.** La bonne réponse est la proposition C : « $S=\mathbb{R}$ ».`,
    r`**Étape 1 — Regrouper les termes en $x$.**
On retranche $2x$ et on ajoute $9$ :
$$ 4x-9=2x+5 \iff 4x-2x=5+9 \iff 2x=14. $$

**Étape 2 — Résoudre.**
On divise par $2$ : $x=7$.

**Étape 3 — Vérifier.**
Pour $x=7$, $4x-9=28-9=19$ et $2x+5=14+5=19$. La solution est correcte. On peut aussi vérifier que $x=7$ annule la différence des deux membres : $4x-9-(2x+5)=2x-14=0$. Après réduction, l'équation est du type $ax+b=0$ avec $a=2\neq 0$ : elle admet une unique solution.

> **Conclusion.** La solution est $\boxed{7}$.`,
    r`**Étape 1 — Appliquer la propriété d'équivalence.**
Pour tous réels $a$, $b$ et $c$, si $a=b$, alors en ajoutant le même réel $c$ aux deux membres on obtient $a+c=b+c$.

**Étape 2 — Justifier.**
Cette opération conserve l'égalité : la différence $(a+c)-(b+c)=a-b$ reste nulle.

**Étape 3 — Conclure.**
La propriété est vraie pour tout réel $c$, sans condition.

> **Conclusion.** La réponse est « oui » : si $a=b$, alors $a+c=b+c$ pour tout réel $c$.`,
    r`**Étape 1 — Résoudre l'équation de référence.**
$2x+1=7 \iff 2x=6 \iff x=3$. L'ensemble des solutions est donc $\{3\}$.

**Étape 2 — Tester A, B et C.**
A : $2x=6 \iff x=3$, donc A est équivalente. B : $x=3$, donc B est équivalente. C : $2x+1-7=0 \iff 2x-6=0 \iff x=3$, donc C est équivalente.

**Étape 3 — Tester D.**
D : $x=4$ a pour solution $4$, différente de $3$ : D n'est pas équivalente. Les équations équivalentes sont A, B et C.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $2x=6$ », la proposition B : « $x=3$ » et la proposition C : « $2x+1-7=0$ ».`,
    r`**Étape 1 — Multiplier par le dénominateur commun $6$.**
On multiplie les deux membres par $6$ :
$$ 3(x+1)=2(2x-1). $$

**Étape 2 — Développer et résoudre.**
On obtient $3x+3=4x-2$, donc $3+2=4x-3x$, soit $x=5$.

**Étape 3 — Vérifier.**
Pour $x=5$, $\dfrac{5+1}{2}=3$ et $\dfrac{2\times 5-1}{3}=\dfrac{9}{3}=3$. La solution est correcte. L'erreur à éviter est de ne multiplier que les numérateurs : il faut multiplier chaque membre par $6$ tout entier.

> **Conclusion.** La solution est $\boxed{5}$.`,
    r`**Étape 1 — Analyser le coefficient de $x$.**
L'équation $(m-2)x+5=0$ est de la forme $ax+b=0$ avec $a=m-2$ et $b=5$.

**Étape 2 — Utiliser le cas sans solution.**
D'après le cours, l'équation n'a aucune solution lorsque $a=0$ et $b\neq 0$. Ici $b=5\neq 0$, donc il faut $m-2=0$, soit $m=2$.

**Étape 3 — Vérifier et éliminer les autres propositions.**
Pour $m=2$, l'équation devient $0x+5=0$, soit $5=0$, impossible. Pour $m=0$, elle devient $-2x+5=0$, qui a une solution. Seule A est exacte.

> **Conclusion.** La bonne réponse est la proposition A : « $m=2$ ».`,
    r`**Étape 1 — Développer chaque produit.**
On a $3(x-2)=3x-6$ et $2(x+1)=2x+2$. L'équation devient
$$ 3x-6-(2x+2)=4x-5 \iff 3x-6-2x-2=4x-5. $$

**Étape 2 — Réduire et résoudre.**
Le membre de gauche vaut $x-8$. Donc $x-8=4x-5$, soit $-3x=3$ et $x=-1$.

**Étape 3 — Vérifier.**
Pour $x=-1$, $3(-3)-2(0)=-9$ et $4(-1)-5=-9$. La solution est correcte. Attention au signe moins devant $2(x+1)$ : il donne $-2x-2$ et non $-2x+2$.

> **Conclusion.** La solution est $\boxed{-1}$.`,
    r`**Étape 1 — Montrer le danger de la division.**
L'équation $x(x-1)=2(x-1)$ est vérifiée pour $x=1$, car les deux membres sont nuls. Or diviser par $x-1$ donnerait $x=2$ et ferait perdre la solution $x=1$.

**Étape 2 — Résoudre sans diviser.**
On transpose : $(x-1)(x-2)=0$, donc $x=1$ ou $x=2$.

**Étape 3 — Conclure.**
Comme $x-1$ peut s'annuler, on ne peut pas diviser par $x-1$ sans discuter : il faut factoriser.

> **Conclusion.** La réponse est « non » : diviser par $x-1$ ferait perdre la solution $x=1$.`,
    r`**Étape 1 — Rappeler la condition d'unicité.**
L'équation $(m+1)x+3=0$ est du premier degré avec $a=m+1$ et $b=3$. Elle admet exactement une solution si et seulement si $a\neq 0$, c'est-à-dire $m\neq -1$.

**Étape 2 — Tester les valeurs proposées.**
Pour $m=0$, $m=1$ et $m=2$, on a bien $m\neq -1$ : ces valeurs conviennent. Pour $m=-1$, l'équation devient $0x+3=0$, soit $3=0$, impossible : elle n'a aucune solution.

**Étape 3 — Conclure.**
Les valeurs qui donnent exactement une solution sont $m=0$, $m=1$ et $m=2$.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $m=0$ », la proposition B : « $m=1$ » et la proposition D : « $m=2$ ».`,
    r`**Étape 1 — Multiplier par $12$.**
On multiplie les deux membres par $12$ :
$$ 4(2x-1)-3(x+2)=12. $$

**Étape 2 — Développer et résoudre.**
On obtient $8x-4-3x-6=12$, soit $5x-10=12$. Donc $5x=22$ et $x=\dfrac{22}{5}$.

**Étape 3 — Vérifier.**
Pour $x=\dfrac{22}{5}$, $\dfrac{2x-1}{3}=\dfrac{39}{15}=\dfrac{13}{5}$ et $\dfrac{x+2}{4}=\dfrac{32}{20}=\dfrac{8}{5}$ ; leur différence vaut $\dfrac{5}{5}=1$. La solution est correcte.

> **Conclusion.** La solution est $\boxed{22/5}$.`,
    r`**Étape 1 — Factoriser le membre de gauche.**
On a $(m-3)x+m-3=(m-3)(x+1)$. L'équation devient donc $(m-3)(x+1)=0$.

**Étape 2 — Chercher le cas où tout réel est solution.**
Pour que cette égalité soit vraie pour tout $x$, il faut que le coefficient $m-3$ soit nul, c'est-à-dire $m=3$. L'équation devient alors $0=0$.

**Étape 3 — Vérifier et éliminer les autres propositions.**
Pour $m=3$, tout réel $x$ convient. Pour $m=0$, l'équation devient $-3(x+1)=0$, qui n'a que $x=-1$ comme solution. Seule C est exacte.

> **Conclusion.** La bonne réponse est la proposition C : « $m=3$ ».`,
    r`**Étape 1 — Multiplier par $15$.**
On multiplie les deux membres par $15$ :
$$ 5(x+2)-3(2x-1)=x+15. $$

**Étape 2 — Développer et résoudre.**
On obtient $5x+10-6x+3=x+15$, soit $-x+13=x+15$. Donc $-2x=2$ et $x=-1$.

**Étape 3 — Vérifier.**
Pour $x=-1$, $\dfrac{1}{3}-\dfrac{-3}{5}=\dfrac{1}{3}+\dfrac{3}{5}=\dfrac{14}{15}$ et $\dfrac{-1}{15}+1=\dfrac{14}{15}$. La solution est correcte.

> **Conclusion.** La solution est $\boxed{-1}$.`,
    r`**Étape 1 — Remplacer $m$ par $1$.**
L'équation $(m-1)x+m=0$ devient $(1-1)x+1=0$, c'est-à-dire $0x+1=0$, soit $1=0$.

**Étape 2 — Analyser.**
L'égalité $1=0$ est fausse pour tout réel $x$. L'équation n'admet donc aucune solution.

**Étape 3 — Conclure.**
On est dans le cas $a=0$ et $b\neq 0$ : l'ensemble des solutions est $\varnothing$, et non $\mathbb{R}$.

> **Conclusion.** La réponse est « non » : pour $m=1$, l'équation n'a aucune solution.`,
    r`**Étape 1 — Tester A et B.**
A : $0x+0=0$ donne $0=0$, vrai pour tout $x$ : A a pour solutions $\mathbb{R}$. B : $0x+3=0$ donne $3=0$, impossible : B n'a aucune solution.

**Étape 2 — Tester C.**
C : $2(x+1)=2x+2 \iff 2x+2=2x+2$, ce qui est vrai pour tout $x$ : C a pour solutions $\mathbb{R}$.

**Étape 3 — Tester D.**
D : $3x-1=3x+2 \iff -1=2$, impossible : D n'a aucune solution. Les équations dont l'ensemble des solutions est $\mathbb{R}$ sont A et C.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $0x+0=0$ » et la proposition C : « $2(x+1)=2x+2$ ».`,
    r`**Étape 1 — Multiplier par $12$.**
On multiplie les deux membres par $12$ :
$$ 3(3x-2)-4(x+1)=2(x-1). $$

**Étape 2 — Développer et résoudre.**
On obtient $9x-6-4x-4=2x-2$, soit $5x-10=2x-2$. Donc $3x=8$ et $x=\dfrac{8}{3}$.

**Étape 3 — Vérifier.**
Pour $x=\dfrac{8}{3}$, $\dfrac{3x-2}{4}=\dfrac{6}{4}=\dfrac{3}{2}$ et $\dfrac{x+1}{3}=\dfrac{11}{9}$ ; leur différence vaut $\dfrac{5}{18}$, égale à $\dfrac{x-1}{6}=\dfrac{5}{18}$. La solution est correcte.

> **Conclusion.** La solution est $\boxed{8/3}$.`,
  ],
  "2nde-equations-p11-s1": [
    r`**Étape 1 — Appliquer la règle $x^2=a$ avec $a>0$.**
Ici $a=9>0$. Les solutions de $x^2=a$ sont alors $-\sqrt{a}$ et $\sqrt{a}$.

**Étape 2 — Calculer les racines.**
On a $\sqrt{9}=3$, donc les solutions sont $-3$ et $3$.

**Étape 3 — Éliminer les autres propositions.**
A oublie la solution négative, C oublie la solution positive, D est faux car $(-3)^2=9$. Seule B est exacte.

> **Conclusion.** La bonne réponse est la proposition B : « $S=\{-3\,;\,3\}$ ».`,
    r`**Étape 1 — Résoudre l'équation.**
L'équation $x^2=16$ a pour solutions $-\sqrt{16}=-4$ et $\sqrt{16}=4$.

**Étape 2 — Choisir la solution positive.**
La solution positive est $4$. L'autre solution, $-4$, est négative et ne répond donc pas à la question posée.

**Étape 3 — Vérifier.**
On a bien $4^2=16$ et $4>0$. La solution demandée est donc $4$. L'équation admet bien deux solutions réelles, $-4$ et $4$, car $16>0$.

> **Conclusion.** La solution positive est $\boxed{4}$.`,
    r`**Étape 1 — Étudier le signe du second membre.**
Dans l'équation $x^2=-5$, le nombre $a=-5$ est strictement négatif.

**Étape 2 — Utiliser le cours.**
Un carré est toujours positif ou nul pour tout réel $x$. Il ne peut donc jamais être égal à $-5$.

**Étape 3 — Conclure.**
Dans le cas $a<0$, l'ensemble des solutions de $x^2=a$ est $\varnothing$.

> **Conclusion.** La réponse est « non » : l'équation $x^2=-5$ n'admet aucune solution réelle.`,
    r`**Étape 1 — Appliquer la règle du produit nul.**
$(x-1)(x+4)=0$ équivaut à $x-1=0$ ou $x+4=0$.

**Étape 2 — Résoudre chaque facteur.**
$x-1=0$ donne $x=1$, et $x+4=0$ donne $x=-4$.

**Étape 3 — Tester les autres valeurs.**
Pour $x=4$ : $(3)(8)=24\neq 0$. Pour $x=-1$ : $(-2)(3)=-6\neq 0$. Les seules bonnes réponses sont A et B.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $x=1$ » et la proposition B : « $x=-4$ ».`,
    r`**Étape 1 — Résoudre $x^2=25$.**
Comme $25>0$, les solutions sont $-\sqrt{25}=-5$ et $\sqrt{25}=5$.

**Étape 2 — Choisir la solution négative.**
La solution négative est $-5$. L'autre solution, $5$, est positive et ne convient donc pas.

**Étape 3 — Vérifier.**
On a $(-5)^2=25$ et $-5<0$. La valeur demandée est donc bien $-5$. L'équation admet deux solutions réelles, $-5$ et $5$, car $25>0$.

> **Conclusion.** La solution négative est $\boxed{-5}$.`,
    r`**Étape 1 — Utiliser le cas $a=0$.**
L'équation $x^2=0$ correspond au cas $a=0$ de la règle $x^2=a$.

**Étape 2 — Résoudre.**
Le seul réel dont le carré est nul est $0$ : $x^2=0$ équivaut à $x=0$.

**Étape 3 — Éliminer les autres propositions.**
B est faux car $0$ est solution, C est faux car $1^2=1\neq 0$, D est faux pour la même raison. Seule A est exacte.

> **Conclusion.** La bonne réponse est la proposition A : « $S=\{0\}$ ».`,
    r`**Étape 1 — Résoudre le produit nul.**
$(x-2)(x+5)=0$ donne $x-2=0$ ou $x+5=0$, donc $x=2$ ou $x=-5$.

**Étape 2 — Calculer la somme.**
La somme des solutions vaut $2+(-5)=-3$. Il ne faut pas confondre la somme demandée avec le produit $2\times(-5)=-10$.

**Étape 3 — Vérifier.**
Pour $x=2$, $(0)(7)=0$ ; pour $x=-5$, $(-7)(0)=0$. Les deux solutions sont correctes et leur somme est bien $-3$.

> **Conclusion.** La somme des solutions est $\boxed{-3}$.`,
    r`**Étape 1 — Rappeler la règle du cours.**
Pour tous réels $A$ et $B$, on a l'équivalence $A^2=B^2 \iff A=B$ ou $A=-B$.

**Étape 2 — Justifier par la factorisation.**
En effet, $A^2-B^2=(A-B)(A+B)$. Ce produit est nul si et seulement si $A-B=0$ ou $A+B=0$, c'est-à-dire $A=B$ ou $A=-B$.

**Étape 3 — Conclure.**
L'équivalence annoncée est vraie pour tous réels $A$ et $B$.

> **Conclusion.** La réponse est « oui » : $A^2=B^2$ équivaut à $A=B$ ou $A=-B$.`,
    r`**Étape 1 — Appliquer la règle $x^2=a$ avec $a>0$.**
Ici $a=7>0$, donc les solutions sont $-\sqrt{7}$ et $\sqrt{7}$.

**Étape 2 — Tester les propositions.**
A donne $x=\sqrt{7}$ et B donne $x=-\sqrt{7}$ : ces deux valeurs conviennent car leur carré vaut $7$.

**Étape 3 — Réfuter C et D.**
Pour $x=7$, $x^2=49\neq 7$ ; pour $x=-7$, $x^2=49\neq 7$. Les seules bonnes réponses sont A et B.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $x=\sqrt{7}$ » et la proposition B : « $x=-\sqrt{7}$ ».`,
    r`**Étape 1 — Résoudre le produit nul.**
$(2x-1)(x+3)=0$ donne $2x-1=0$ ou $x+3=0$.

**Étape 2 — Calculer les solutions.**
$2x-1=0$ donne $x=\dfrac{1}{2}$ et $x+3=0$ donne $x=-3$.

**Étape 3 — Choisir la solution positive et vérifier.**
La solution positive est $\dfrac{1}{2}$. On vérifie : $(2\times\dfrac{1}{2}-1)(\dfrac{1}{2}+3)=0\times\dfrac{7}{2}=0$. L'autre solution, $-3$, est négative et ne répond donc pas à la question.

> **Conclusion.** La solution positive est $\boxed{1/2}$.`,
    r`**Étape 1 — Utiliser $A^2=a$ avec $a>0$.**
On a $(x-3)^2=16$ avec $16>0$, donc
$$ x-3=4 \quad\text{ou}\quad x-3=-4. $$

**Étape 2 — Résoudre les deux équations.**
$x-3=4$ donne $x=7$ ; $x-3=-4$ donne $x=-1$. L'ensemble des solutions est donc $\{-1\,;\,7\}$.

**Étape 3 — Éliminer les autres propositions.**
A oublie $x=-1$. B et D donnent des valeurs qui ne vérifient pas l'équation : $(1-3)^2=4\neq 16$. Seule C est exacte.

> **Conclusion.** La bonne réponse est la proposition C : « $S=\{-1\,;\,7\}$ ».`,
    r`**Étape 1 — Résoudre l'équation.**
$(x+1)^2=25$ donne $x+1=5$ ou $x+1=-5$.

**Étape 2 — Calculer les solutions.**
On obtient $x=4$ ou $x=-6$. Ces deux valeurs sont bien distinctes et toutes deux réelles.

**Étape 3 — Calculer la somme.**
La somme des solutions vaut $4+(-6)=-2$. Vérification : $(4+1)^2=25$ et $(-6+1)^2=(-5)^2=25$. Les deux solutions sont bien $4$ et $-6$, et leur somme est $-2$.

> **Conclusion.** La somme des solutions est $\boxed{-2}$.`,
    r`**Étape 1 — Factoriser $x^3-x$.**
On a $x^3=x \iff x^3-x=0 \iff x(x^2-1)=0$.

**Étape 2 — Reconnaître une différence de carrés.**
Comme $x^2-1=(x-1)(x+1)$, on obtient $x(x-1)(x+1)=0$.

**Étape 3 — Conclure.**
L'équivalence demandée est exactement celle du formulaire : $x^3=x$ équivaut bien à $x(x-1)(x+1)=0$. Cette factorisation évite de diviser par $x$, ce qui ferait perdre la solution $x=0$.

> **Conclusion.** La réponse est « oui » : $x^3=x$ équivaut à $x(x-1)(x+1)=0$.`,
    r`**Étape 1 — Résoudre l'équation factorisée.**
$x(x-1)(x+1)=0$ donne $x=0$ ou $x-1=0$ ou $x+1=0$.

**Étape 2 — Lister les solutions.**
On obtient $x=0$, $x=1$ ou $x=-1$. Les solutions de $x^3=x$ sont donc $-1$, $0$ et $1$.

**Étape 3 — Tester D.**
Pour $x=2$, $2^3=8\neq 2$ : D ne convient pas. Les bonnes valeurs sont A, B et C.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $x=0$ », la proposition B : « $x=1$ » et la proposition C : « $x=-1$ ».`,
    r`**Étape 1 — Appliquer $A^2=a$.**
$(3x-2)^2=4$ donne $3x-2=2$ ou $3x-2=-2$.

**Étape 2 — Résoudre chaque équation.**
$3x-2=2$ donne $3x=4$, soit $x=\dfrac{4}{3}$. $3x-2=-2$ donne $3x=0$, soit $x=0$.

**Étape 3 — Choisir la plus grande solution.**
Les solutions sont $0$ et $\dfrac{4}{3}$ ; la plus grande est $\dfrac{4}{3}$. Vérification : $(3\times\dfrac{4}{3}-2)^2=2^2=4$.

> **Conclusion.** La plus grande solution est $\boxed{4/3}$.`,
    r`**Étape 1 — Appliquer $A^2=B^2$.**
$(x-2)^2=(x+3)^2$ équivaut à $x-2=x+3$ ou $x-2=-(x+3)$.

**Étape 2 — Résoudre les deux équations.**
La première donne $-2=3$, impossible. La seconde donne $x-2=-x-3$, soit $2x=-1$ et $x=-\dfrac{1}{2}$.

**Étape 3 — Éliminer les autres propositions.**
Pour $x=-\dfrac{1}{2}$, les deux carrés valent $\left(-\dfrac{5}{2}\right)^2=\dfrac{25}{4}$ et $\left(\dfrac{5}{2}\right)^2=\dfrac{25}{4}$. A, C et D ne conviennent pas. Seule B est exacte.

> **Conclusion.** La bonne réponse est la proposition B : « $S=\left\{-\dfrac{1}{2}\right\}$ ».`,
    r`**Étape 1 — Factoriser l'équation.**
$x^3=4x \iff x^3-4x=0 \iff x(x^2-4)=0$.

**Étape 2 — Résoudre.**
Or $x^2-4=(x-2)(x+2)$, donc $x(x-2)(x+2)=0$. Les solutions sont $x=0$, $x=2$ et $x=-2$.

**Étape 3 — Calculer la somme.**
La somme vaut $0+2+(-2)=0$. Vérification : $2^3=8=4\times 2$ et $(-2)^3=-8=4\times(-2)$. La solution $x=0$ ne doit pas être oubliée : elle vient du facteur $x$.

> **Conclusion.** La somme des solutions est $\boxed{0}$.`,
    r`**Étape 1 — Appliquer la règle du carré nul.**
Un carré est nul si et seulement si son contenu est nul : $(x-1)^2=0 \iff x-1=0$.

**Étape 2 — Résoudre.**
On obtient $x=1$. L'équation admet donc une seule solution, $1$, et non deux solutions distinctes.

**Étape 3 — Conclure.**
L'équation $(x-1)^2=0$ n'admet pas deux solutions réelles distinctes.

> **Conclusion.** La réponse est « non » : l'équation $(x-1)^2=0$ admet une seule solution, $x=1$.`,
    r`**Étape 1 — Tester A.**
A : $x^2=5$ avec $5>0$ donne deux solutions, $-\sqrt{5}$ et $\sqrt{5}$. A convient.

**Étape 2 — Tester B et C.**
B : $x^2=0$ donne une seule solution, $0$. B ne convient pas. C : $(x-1)(x+2)=0$ donne $x=1$ ou $x=-2$, soit exactement deux solutions. C convient.

**Étape 3 — Tester D.**
D : $x^2=-1$ n'a aucune solution car un carré est positif ou nul. D ne convient pas. Les équations ayant exactement deux solutions sont A et C.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $x^2=5$ » et la proposition C : « $(x-1)(x+2)=0$ ».`,
    r`**Étape 1 — Appliquer $A^2=B^2$.**
$(2x+1)^2=(x-3)^2$ équivaut à $2x+1=x-3$ ou $2x+1=-(x-3)$.

**Étape 2 — Résoudre les deux équations.**
La première donne $x=-4$. La seconde donne $2x+1=-x+3$, soit $3x=2$ et $x=\dfrac{2}{3}$.

**Étape 3 — Choisir la plus grande solution.**
Les solutions sont $-4$ et $\dfrac{2}{3}$ ; la plus grande est $\dfrac{2}{3}$. Vérification : $\left(\dfrac{7}{3}\right)^2=\left(-\dfrac{7}{3}\right)^2$.

> **Conclusion.** La plus grande solution est $\boxed{2/3}$.`,
  ],
  "2nde-equations-p11-s2": [
    r`**Étape 1 — Poser la condition d'existence.**
Le dénominateur $x+2$ doit être non nul, donc $x\neq -2$. La valeur $-2$ est interdite.

**Étape 2 — Annuler le numérateur.**
Un quotient est nul si et seulement si son numérateur est nul et son dénominateur est non nul. Ici $x-1=0$ donne $x=1$, et $1\neq -2$ : la solution est valable.

**Étape 3 — Éliminer les autres propositions.**
B donne la valeur interdite, C associe la solution et la valeur interdite, D oublie la solution $x=1$. Seule A est exacte.

> **Conclusion.** La bonne réponse est la proposition A : « $S=\{1\}$ ».`,
    r`**Étape 1 — Identifier le dénominateur.**
L'expression $\dfrac{2x+1}{x-4}$ n'existe que si son dénominateur est différent de zéro.

**Étape 2 — Résoudre $x-4=0$.**
On obtient $x=4$. Cette valeur annule le dénominateur : elle est donc interdite.

**Étape 3 — Vérifier et conclure.**
Pour $x=4$, le dénominateur vaut $0$ et le quotient n'a pas de sens. La valeur interdite est bien $4$.

> **Conclusion.** La valeur interdite est $\boxed{4}$.`,
    r`**Étape 1 — Vérifier la valeur interdite.**
Le dénominateur est $x-1$. Pour $x=2$, il vaut $2-1=1\neq 0$ : le quotient est bien défini.

**Étape 2 — Calculer le numérateur.**
Pour $x=2$, le numérateur vaut $x-2=2-2=0$. Le quotient vaut donc $\dfrac{0}{1}=0$.

**Étape 3 — Conclure.**
Le quotient est nul pour $x=2$ et le dénominateur ne s'annule pas. Le nombre $2$ est donc bien solution de l'équation.

> **Conclusion.** La réponse est « oui » : $x=2$ est solution de l'équation.`,
    r`**Étape 1 — Chercher les zéros du dénominateur.**
Le dénominateur $(x-1)(x+3)$ s'annule lorsque $x-1=0$ ou $x+3=0$, c'est-à-dire $x=1$ ou $x=-3$.

**Étape 2 — Tester les autres valeurs.**
Pour $x=-1$, le dénominateur vaut $(-2)(2)=-4\neq 0$ : $-1$ n'est pas interdite. Pour $x=3$, il vaut $(2)(6)=12\neq 0$ : $3$ n'est pas interdite.

**Étape 3 — Conclure.**
Les seules valeurs interdites sont $1$ et $-3$, donc les propositions A et B.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $x=1$ » et la proposition B : « $x=-3$ ».`,
    r`**Étape 1 — Poser la condition d'existence.**
Le quotient $\dfrac{x}{x-3}$ existe si $x-3\neq 0$, c'est-à-dire $x\neq 3$.

**Étape 2 — Annuler le numérateur.**
Un quotient est nul si et seulement si son numérateur est nul et son dénominateur est non nul. Ici $x=0$, et $0\neq 3$ : la solution est valable.

**Étape 3 — Vérifier.**
Pour $x=0$, $\dfrac{0}{0-3}=\dfrac{0}{-3}=0$. La solution est bien $0$.

> **Conclusion.** La solution est $\boxed{0}$.`,
    r`**Étape 1 — Poser la condition d'existence.**
Le quotient $\dfrac{x+2}{x-1}$ existe si $x-1\neq 0$, soit $x\neq 1$.

**Étape 2 — Résoudre $\dfrac{x+2}{x-1}=3$.**
Pour $k=3$, l'équation équivaut à $x+2=3(x-1)$ avec $x\neq 1$. On développe : $x+2=3x-3$, donc $5=2x$ et $x=\dfrac{5}{2}$.

**Étape 3 — Vérifier et éliminer les autres propositions.**
La valeur $\dfrac{5}{2}$ est différente de $1$. Pour $x=\dfrac{5}{2}$, $\dfrac{x+2}{x-1}=\dfrac{9/2}{3/2}=3$. A, B et D ne conviennent pas. Seule C est exacte.

> **Conclusion.** La bonne réponse est la proposition C : « $x=\dfrac{5}{2}$ ».`,
    r`**Étape 1 — Poser la condition d'existence.**
Le quotient $\dfrac{2x-1}{x+1}$ existe si $x+1\neq 0$, soit $x\neq -1$.

**Étape 2 — Résoudre l'équation.**
$\dfrac{2x-1}{x+1}=1$ équivaut à $2x-1=x+1$ avec $x\neq -1$. On obtient $2x-x=1+1$, donc $x=2$.

**Étape 3 — Vérifier.**
La valeur $2$ est différente de $-1$. Pour $x=2$, $\dfrac{2\times 2-1}{2+1}=\dfrac{3}{3}=1$. La solution est correcte.

> **Conclusion.** La solution est $\boxed{2}$.`,
    r`**Étape 1 — Poser la condition d'existence.**
Le quotient $\dfrac{x}{x-1}$ existe si $x-1\neq 0$, soit $x\neq 1$.

**Étape 2 — Résoudre l'équation.**
$\dfrac{x}{x-1}=1$ équivaut à $x=x-1$ avec $x\neq 1$. On obtient $0=-1$, ce qui est impossible.

**Étape 3 — Conclure.**
Aucun réel $x$ ne peut vérifier cette égalité : l'ensemble des solutions est $\varnothing$.

> **Conclusion.** La réponse est « non » : l'équation $\dfrac{x}{x-1}=1$ n'admet aucune solution.`,
    r`**Étape 1 — Chercher les zéros du dénominateur.**
Le dénominateur $x^2-9$ s'annule lorsque $x^2=9$, c'est-à-dire $x=3$ ou $x=-3$.

**Étape 2 — Tester les autres valeurs.**
Pour $x=2$, le dénominateur vaut $4-9=-5\neq 0$ : $2$ n'est pas interdite. Pour $x=9$, il vaut $81-9=72\neq 0$ : $9$ n'est pas interdite.

**Étape 3 — Conclure.**
Les valeurs interdites sont $3$ et $-3$, donc les propositions A et B.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $x=3$ » et la proposition B : « $x=-3$ ».`,
    r`**Étape 1 — Poser la condition d'existence.**
Le quotient $\dfrac{3x+1}{x-2}$ existe si $x-2\neq 0$, soit $x\neq 2$.

**Étape 2 — Résoudre l'équation.**
$\dfrac{3x+1}{x-2}=2$ équivaut à $3x+1=2(x-2)$ avec $x\neq 2$. On développe : $3x+1=2x-4$, donc $x=-5$.

**Étape 3 — Vérifier.**
La valeur $-5$ est différente de $2$. Pour $x=-5$, $\dfrac{3\times(-5)+1}{-5-2}=\dfrac{-14}{-7}=2$. La solution est correcte.

> **Conclusion.** La solution est $\boxed{-5}$.`,
    r`**Étape 1 — Poser la condition d'existence.**
Le dénominateur $x-3$ doit être non nul, donc $x\neq 3$.

**Étape 2 — Annuler le numérateur.**
$x^2-9=0$ équivaut à $x^2=9$, donc $x=3$ ou $x=-3$. La valeur $x=3$ est exclue car elle annule le dénominateur. Il reste $x=-3$.

**Étape 3 — Vérifier et éliminer les autres propositions.**
Pour $x=-3$, le numérateur vaut $9-9=0$ et le dénominateur vaut $-3-3=-6\neq 0$. A et C contiennent la valeur interdite $3$, D oublie $-3$. Seule B est exacte.

> **Conclusion.** La bonne réponse est la proposition B : « $S=\{-3\}$ ».`,
    r`**Étape 1 — Poser la condition d'existence.**
Le quotient $\dfrac{x-1}{x+2}$ existe si $x+2\neq 0$, soit $x\neq -2$.

**Étape 2 — Résoudre l'équation.**
$\dfrac{x-1}{x+2}=\dfrac{2}{3}$ équivaut à $3(x-1)=2(x+2)$ avec $x\neq -2$. On développe : $3x-3=2x+4$, donc $x=7$.

**Étape 3 — Vérifier.**
La valeur $7$ est différente de $-2$. Pour $x=7$, $\dfrac{7-1}{7+2}=\dfrac{6}{9}=\dfrac{2}{3}$. La solution est correcte.

> **Conclusion.** La solution est $\boxed{7}$.`,
    r`**Étape 1 — Étudier le dénominateur pour $x=1$.**
Le dénominateur est $x^2-1$. Pour $x=1$, il vaut $1^2-1=0$. Le quotient n'est donc pas défini pour $x=1$.

**Étape 2 — Résoudre l'équation.**
$x^2-1=0$ donne $x=1$ ou $x=-1$. La valeur $1$ est interdite, donc la seule solution possible est $x=-1$.

**Étape 3 — Vérifier $x=-1$.**
Pour $x=-1$, le numérateur vaut $-2$ et le dénominateur vaut $0$ : la valeur $-1$ est aussi interdite. L'équation n'a aucune solution, et $1$ n'est pas solution.

> **Conclusion.** La réponse est « non » : $x=1$ annule le dénominateur, ce n'est pas une solution.`,
    r`**Étape 1 — Tester A.**
A : $\dfrac{x-2}{x+1}=0$ donne $x-2=0$ et $x+1\neq 0$, donc $x=2$ avec $2\neq -1$. A a pour ensemble de solutions $\{2\}$.

**Étape 2 — Tester B et C.**
B : $\dfrac{x-2}{x-2}=0$ donne $x-2=0$, mais le dénominateur s'annule aussi : aucun réel n'est solution. B ne convient pas. C : $\dfrac{2x-4}{x-3}=0$ donne $2x-4=0$, donc $x=2$, et le dénominateur vaut $-1\neq 0$. C a pour ensemble de solutions $\{2\}$.

**Étape 3 — Tester D.**
D : $\dfrac{x-2}{x-1}=1$ donne $x-2=x-1$, soit $-2=-1$, impossible. D ne convient pas. Les bonnes équations sont A et C.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $\dfrac{x-2}{x+1}=0$ » et la proposition C : « $\dfrac{2x-4}{x-3}=0$ ».`,
    r`**Étape 1 — Poser la condition d'existence.**
Le quotient $\dfrac{2x+3}{x-1}$ existe si $x-1\neq 0$, soit $x\neq 1$.

**Étape 2 — Résoudre l'équation.**
$\dfrac{2x+3}{x-1}=3$ équivaut à $2x+3=3(x-1)$ avec $x\neq 1$. On développe : $2x+3=3x-3$, donc $6=x$.

**Étape 3 — Vérifier.**
La valeur $6$ est différente de $1$. Pour $x=6$, $\dfrac{2\times 6+3}{6-1}=\dfrac{15}{5}=3$. La solution est correcte.

> **Conclusion.** La solution est $\boxed{6}$.`,
    r`**Étape 1 — Poser la condition d'existence.**
Le dénominateur $x-2$ doit être non nul, donc $x\neq 2$.

**Étape 2 — Annuler le numérateur.**
$x^2-4=0$ équivaut à $x^2=4$, donc $x=2$ ou $x=-2$. La valeur $x=2$ est exclue car elle annule le dénominateur. Il reste $x=-2$.

**Étape 3 — Vérifier et éliminer les autres propositions.**
Pour $x=-2$, le numérateur vaut $4-4=0$ et le dénominateur vaut $-4\neq 0$. A et B contiennent la valeur interdite $2$, C oublie $-2$. Seule D est exacte.

> **Conclusion.** La bonne réponse est la proposition D : « $S=\{-2\}$ ».`,
    r`**Étape 1 — Poser la condition d'existence.**
Le dénominateur $x-2$ doit être non nul, donc $x\neq 2$.

**Étape 2 — Annuler le numérateur.**
$x^2-5x+6=0$. On reconnaît $(x-2)(x-3)=x^2-5x+6$, donc $x=2$ ou $x=3$. La valeur $x=2$ est exclue car elle annule le dénominateur. Il reste $x=3$.

**Étape 3 — Vérifier.**
Pour $x=3$, le numérateur vaut $9-15+6=0$ et le dénominateur vaut $3-2=1\neq 0$. La solution est correcte.

> **Conclusion.** La solution est $\boxed{3}$.`,
    r`**Étape 1 — Étudier le dénominateur pour $x=1$.**
Pour $x=1$, le dénominateur $x-1$ vaut $0$. Le quotient $\dfrac{x^2-1}{x-1}$ n'est donc pas défini pour $x=1$.

**Étape 2 — Résoudre l'équation.**
$x^2-1=2(x-1)$ donne $x^2-1=2x-2$, soit $x^2-2x+1=0$, c'est-à-dire $(x-1)^2=0$. La seule valeur possible est $x=1$.

**Étape 3 — Conclure.**
La valeur $x=1$ annule le dénominateur : elle est interdite. L'équation n'a donc aucune solution, et $1$ n'est pas solution.

> **Conclusion.** La réponse est « non » : $x=1$ est une valeur interdite, pas une solution.`,
    r`**Étape 1 — Tester A.**
A : $\dfrac{x^2-9}{x-3}=0$ donne $x^2-9=0$, donc $x=3$ ou $x=-3$, avec $x\neq 3$. L'ensemble des solutions est $\{-3\}$ : A ne convient pas.

**Étape 2 — Tester B et C.**
B : $\dfrac{x-3}{x-3}=2$ donne $x-3=2(x-3)$, donc $x-3=0$ et $x=3$, mais le dénominateur s'annule : aucune solution. B ne convient pas. C : $\dfrac{x^2-9}{x+3}=0$ donne $x=3$ ou $x=-3$, avec $x\neq -3$ : l'ensemble des solutions est $\{3\}$. C convient.

**Étape 3 — Tester D.**
D : $\dfrac{x-3}{x-2}=0$ donne $x-3=0$ et $x\neq 2$, donc $x=3$, valable. D convient. Les bonnes équations sont C et D.

> **Conclusion.** Les bonnes réponses sont la proposition C : « $\dfrac{x^2-9}{x+3}=0$ » et la proposition D : « $\dfrac{x-3}{x-2}=0$ ».`,
    r`**Étape 1 — Poser la condition d'existence.**
Le quotient $\dfrac{2x-1}{x+3}$ existe si $x+3\neq 0$, soit $x\neq -3$.

**Étape 2 — Résoudre l'équation.**
$\dfrac{2x-1}{x+3}=\dfrac{1}{2}$ équivaut à $2(2x-1)=x+3$ avec $x\neq -3$. On développe : $4x-2=x+3$, donc $3x=5$ et $x=\dfrac{5}{3}$.

**Étape 3 — Vérifier.**
La valeur $\dfrac{5}{3}$ est différente de $-3$. Pour $x=\dfrac{5}{3}$, $\dfrac{2x-1}{x+3}=\dfrac{7/3}{14/3}=\dfrac{1}{2}$. La solution est correcte.

> **Conclusion.** La solution est $\boxed{5/3}$.`,
  ],
  "2nde-equations-p11-s3": [
    r`**Étape 1 — Isoler le terme en $x$.**
On retranche $3$ aux deux membres : $2x\le 7-3$, soit $2x\le 4$.

**Étape 2 — Diviser par $2$.**
Comme $2>0$, le sens de l'inégalité ne change pas : $x\le 2$. L'ensemble des solutions est $]-\infty\,;\,2]$.

**Étape 3 — Choisir le bon crochet.**
L'inégalité est large, donc $2$ est inclus : crochet fermé en $2$ et crochet ouvert en $-\infty$. Parmi les propositions, seule A convient ; C oublie que $2$ est solution.

> **Conclusion.** La bonne réponse est la proposition A : « $]-\infty\,;\,2]$ ».`,
    r`**Étape 1 — Résoudre l'inéquation.**
$3x-4<5 \iff 3x<9 \iff x<3$, car on divise par $3>0$ sans changer le sens.

**Étape 2 — Chercher le plus grand entier solution.**
Les entiers strictement inférieurs à $3$ sont $2$, $1$, $0$, $-1$, etc. Le plus grand d'entre eux est $2$.

**Étape 3 — Vérifier.**
Pour $x=2$, $3\times 2-4=2<5$ : la valeur convient. Pour $x=3$, $3\times 3-4=5$, l'inégalité est stricte et n'est pas vérifiée.

> **Conclusion.** Le plus grand entier solution est $\boxed{2}$.`,
    r`**Étape 1 — Remplacer $x$ par $3$.**
On calcule le membre de gauche : $x+2=3+2=5$.

**Étape 2 — Comparer au membre de droite.**
L'inégalité $5\ge 5$ est vraie, car l'inégalité est large et l'égalité est autorisée.

**Étape 3 — Conclure.**
Le nombre $3$ vérifie donc l'inéquation $x+2\ge 5$. On peut aussi résoudre : $x+2\ge 5 \iff x\ge 3$, ce qui confirme que $3$ est bien solution, et même la plus petite solution réelle.

> **Conclusion.** La réponse est « oui » : $x=3$ est solution de l'inéquation.`,
    r`**Étape 1 — Tester A et B.**
A : $2x\le 8$ donne $x\le 4$ en divisant par $2>0$ : A convient. B : $x+1\le 5$ donne $x\le 4$ en retranchant $1$ : B convient.

**Étape 2 — Tester C.**
C : $-x\ge -4$. En multipliant par $-1$, le sens change : $x\le 4$. C convient.

**Étape 3 — Tester D.**
D : $\dfrac{x}{2}\le 4$ donne $x\le 8$ en multipliant par $2>0$. D n'est pas équivalente à $x\le 4$. Les bonnes réponses sont A, B et C.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $2x\le 8$ », la proposition B : « $x+1\le 5$ » et la proposition C : « $-x\ge -4$ ».`,
    r`**Étape 1 — Isoler le terme en $x$.**
On ajoute $1$ aux deux membres : $4x\le 8$.

**Étape 2 — Diviser par $4$.**
Comme $4>0$, le sens est conservé : $x\le 2$. L'ensemble des solutions est $]-\infty\,;\,2]$.

**Étape 3 — Lire la borne supérieure.**
Le plus grand réel de cet ensemble est $2$, et il est inclus car l'inégalité est large. La borne supérieure est donc $2$.

> **Conclusion.** La borne supérieure est $\boxed{2}$.`,
    r`**Étape 1 — Isoler le terme en $x$.**
On retranche $2$ aux deux membres : $-3x<6$.

**Étape 2 — Diviser par $-3$.**
Comme $-3<0$, le sens de l'inégalité change : $x>\dfrac{6}{-3}$, soit $x>-2$.

**Étape 3 — Choisir le bon crochet.**
L'inégalité est stricte, donc $-2$ est exclu : l'ensemble est $]-2\,;\,+\infty[$. A et C sont faux, D utilise un crochet fermé du côté de $+\infty$, ce qui est interdit. Seule B est exacte.

> **Conclusion.** La bonne réponse est la proposition B : « $]-2\,;\,+\infty[$ ».`,
    r`**Étape 1 — Résoudre l'inéquation.**
$2x+1>5 \iff 2x>4 \iff x>2$, car on divise par $2>0$ sans changer le sens.

**Étape 2 — Chercher le plus petit entier solution.**
Les entiers strictement supérieurs à $2$ sont $3$, $4$, $5$, etc. Le plus petit d'entre eux est $3$.

**Étape 3 — Vérifier.**
Pour $x=3$, $2\times 3+1=7>5$ : la valeur convient. Pour $x=2$, $2\times 2+1=5$, l'inégalité stricte n'est pas vérifiée.

> **Conclusion.** Le plus petit entier solution est $\boxed{3}$.`,
    r`**Étape 1 — Rappeler la règle.**
Pour tous réels $a$ et $b$ et pour $c<0$ : $a\le b \iff ac\ge bc$. Le sens de l'inégalité est inversé.

**Étape 2 — Illustrer sur un exemple.**
On a $2<5$. En multipliant par $-3<0$, on obtient $-6$ et $-15$. Or $-6>-15$, donc l'inégalité change bien de sens.

**Étape 3 — Conclure.**
La règle est générale : multiplier ou diviser par un nombre strictement négatif inverse le sens de l'inégalité.

> **Conclusion.** La réponse est « oui » : multiplier par un nombre strictement négatif change le sens de l'inégalité.`,
    r`**Étape 1 — Tester A et B.**
A : $-2x<4$ donne $x>-2$ en divisant par $-2<0$ et en changeant le sens : A convient. B : $x+3>1$ donne $x>-2$ en retranchant $3$ : B convient.

**Étape 2 — Tester C.**
C : $3x>-6$ donne $x>-2$ en divisant par $3>0$ : C convient.

**Étape 3 — Tester D.**
D : $-x<-2$ donne $x>2$ en multipliant par $-1$ et en changeant le sens. D n'est pas équivalente à $x>-2$. Les bonnes réponses sont A, B et C.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $-2x<4$ », la proposition B : « $x+3>1$ » et la proposition C : « $3x>-6$ ».`,
    r`**Étape 1 — Isoler le terme en $x$.**
On retranche $3$ aux deux membres : $-2x\le 7-3$, soit $-2x\le 4$.

**Étape 2 — Diviser par $-2$.**
Comme $-2<0$, le sens change : $x\ge\dfrac{4}{-2}$, soit $x\ge -2$. L'ensemble des solutions est $[-2\,;\,+\infty[$.

**Étape 3 — Lire la borne inférieure.**
Le plus petit réel de cet ensemble est $-2$, inclus car l'inégalité est large. La borne inférieure est donc $-2$.

> **Conclusion.** La borne inférieure est $\boxed{-2}$.`,
    r`**Étape 1 — Multiplier par $6>0$.**
Le dénominateur commun est $6$. Comme $6>0$, le sens est conservé :
$$ 3(x+1)-2(x-2)\ge 6. $$

**Étape 2 — Développer et réduire.**
On obtient $3x+3-2x+4\ge 6$, soit $x+7\ge 6$, donc $x\ge -1$. L'ensemble des solutions est $[-1\,;\,+\infty[$.

**Étape 3 — Choisir le bon crochet.**
L'inégalité est large, donc $-1$ est inclus : crochet fermé en $-1$ et ouvert en $+\infty$. A oublie que $-1$ est solution, C et D sont de mauvais côtés. Seule B est exacte.

> **Conclusion.** La bonne réponse est la proposition B : « $[-1\,;\,+\infty[$ ».`,
    r`**Étape 1 — Résoudre l'inéquation.**
$2x-3<5 \iff 2x<8 \iff x<4$, car on divise par $2>0$ sans changer le sens.

**Étape 2 — Lister les entiers naturels solutions.**
Les entiers naturels strictement inférieurs à $4$ sont $0$, $1$, $2$ et $3$. Il y en a donc $4$.

**Étape 3 — Vérifier.**
Pour $x=3$, $2\times 3-3=3<5$ : la valeur convient. Pour $x=4$, $2\times 4-3=5$, l'inégalité stricte n'est pas vérifiée.

> **Conclusion.** Il y a $\boxed{4}$ entiers naturels solutions.`,
    r`**Étape 1 — Résoudre l'inéquation.**
$-x>2$. En multipliant par $-1<0$, le sens change : $x<-2$.

**Étape 2 — Écrire l'ensemble des solutions.**
Les réels strictement inférieurs à $-2$ forment l'intervalle $]-\infty\,;\,-2[$. Le crochet est ouvert en $-\infty$ et ouvert en $-2$ car l'inégalité est stricte.

**Étape 3 — Conclure.**
L'ensemble obtenu est bien $]-\infty\,;\,-2[$, conforme à l'énoncé.

> **Conclusion.** La réponse est « oui » : l'ensemble des solutions est $]-\infty\,;\,-2[$.`,
    r`**Étape 1 — Tester A et B.**
A : $3x+6\ge 0 \iff 3x\ge -6 \iff x\ge -2$ : A convient. B : $-2x\le 4 \iff x\ge -2$ en divisant par $-2<0$ et en changeant le sens : B convient.

**Étape 2 — Tester C.**
C : $2x-4\ge 0 \iff 2x\ge 4 \iff x\ge 2$. L'ensemble est $[2\,;\,+\infty[$, différent de $[-2\,;\,+\infty[$ : C ne convient pas.

**Étape 3 — Tester D.**
D : $4-x\le 6 \iff -x\le 2 \iff x\ge -2$ : D convient. Les bonnes inéquations sont A, B et D.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $3x+6\ge 0$ », la proposition B : « $-2x\le 4$ » et la proposition D : « $4-x\le 6$ ».`,
    r`**Étape 1 — Multiplier par $6>0$.**
Comme $6>0$, le sens est conservé :
$$ 2(2x-1)<3(x+2). $$

**Étape 2 — Développer et réduire.**
On obtient $4x-2<3x+6$, soit $x<8$. L'ensemble des solutions est $]-\infty\,;\,8[$.

**Étape 3 — Lire la borne supérieure.**
Le réel frontière est $8$ ; il n'appartient pas à l'ensemble car l'inégalité est stricte. La borne supérieure est tout de même $8$.

> **Conclusion.** La borne supérieure est $\boxed{8}$.`,
    r`**Étape 1 — Multiplier par $12>0$.**
Le dénominateur commun est $12$. Comme $12>0$, le sens est conservé :
$$ 3(3x-1)-4(2x+1)\le 2x. $$

**Étape 2 — Développer et réduire.**
On obtient $9x-3-8x-4\le 2x$, soit $x-7\le 2x$. Donc $-7\le x$, c'est-à-dire $x\ge -7$.

**Étape 3 — Choisir le bon crochet.**
L'ensemble est $[-7\,;\,+\infty[$ : crochet fermé en $-7$ car l'inégalité est large. A et B sont de mauvais côtés, D exclut $-7$ à tort. Seule C est exacte.

> **Conclusion.** La bonne réponse est la proposition C : « $[-7\,;\,+\infty[$ ».`,
    r`**Étape 1 — Isoler $2x$.**
On retranche $1$ à chaque membre de l'encadrement :
$$ -3<2x+1\le 7 \iff -4<2x\le 6. $$

**Étape 2 — Diviser par $2>0$.**
Le sens est conservé : $-2<x\le 3$.

**Étape 3 — Lister les entiers relatifs.**
Les entiers strictement supérieurs à $-2$ et inférieurs ou égaux à $3$ sont $-1$, $0$, $1$, $2$ et $3$. Il y en a donc $5$. Attention aux bornes : $-2$ est exclu car l'inégalité est stricte, tandis que $3$ est inclus car elle est large.

> **Conclusion.** Il y a $\boxed{5}$ entiers relatifs solutions.`,
    r`**Étape 1 — Simplifier l'inéquation.**
L'inéquation $0x+3>0$ s'écrit $3>0$, car $0x=0$ pour tout réel $x$.

**Étape 2 — Analyser l'inégalité obtenue.**
L'inégalité $3>0$ est vraie quelle que soit la valeur de $x$. Tout réel est donc solution.

**Étape 3 — Conclure.**
L'ensemble des solutions est $\mathbb{R}$ tout entier.

> **Conclusion.** La réponse est « oui » : l'ensemble des solutions de $0x+3>0$ est $\mathbb{R}$.`,
    r`**Étape 1 — Tester A et B.**
A : $2x-3\le 5 \iff 2x\le 8 \iff x\le 4$ : A convient. B : $-x+1\ge -3 \iff -x\ge -4 \iff x\le 4$ en changeant le sens : B convient.

**Étape 2 — Tester C.**
C : $3x+2\ge 14 \iff 3x\ge 12 \iff x\ge 4$. L'ensemble est $[4\,;\,+\infty[$, différent de $]-\infty\,;\,4]$ : C ne convient pas.

**Étape 3 — Tester D.**
D : $5-x\ge 1 \iff -x\ge -4 \iff x\le 4$ : D convient. Les bonnes inéquations sont A, B et D.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $2x-3\le 5$ », la proposition B : « $-x+1\ge -3$ » et la proposition D : « $5-x\ge 1$ ».`,
    r`**Étape 1 — Multiplier par $12>0$.**
Comme $12>0$, le sens est conservé :
$$ 4(x+2)-3(2x-1)>6. $$

**Étape 2 — Développer et réduire.**
On obtient $4x+8-6x+3>6$, soit $-2x+11>6$. Donc $-2x>-5$. En divisant par $-2<0$, le sens change : $x<\dfrac{5}{2}$.

**Étape 3 — Lire la borne supérieure.**
L'ensemble des solutions est $]-\infty\,;\,\dfrac{5}{2}[$. La borne supérieure est $\dfrac{5}{2}$, valeur exclue car l'inégalité est stricte.

> **Conclusion.** La borne supérieure est $\boxed{5/2}$.`,
  ],
  "2nde-equations-p11-s4": [
    r`**Étape 1 — Appliquer la formule de la racine.**
Pour $ax+b$ avec $a\neq 0$, la racine est $x_0=-\dfrac{b}{a}$.

**Étape 2 — Calculer.**
Ici $a=2$ et $b=-6$, donc $x_0=-\dfrac{-6}{2}=\dfrac{6}{2}=3$.

**Étape 3 — Vérifier et éliminer les autres propositions.**
Pour $x=3$, $2x-6=6-6=0$. A donne $-3$, qui ne convient pas, B et D non plus. Seule C est exacte.

> **Conclusion.** La bonne réponse est la proposition C : « $x=3$ ».`,
    r`**Étape 1 — Appliquer la formule de la racine.**
La racine de $ax+b$ est le réel qui annule cette expression. Pour $a\neq 0$, elle vaut $x_0=-\dfrac{b}{a}$.

**Étape 2 — Calculer.**
Ici $a=-4$ et $b=8$, donc $x_0=-\dfrac{8}{-4}=\dfrac{8}{4}=2$.

**Étape 3 — Vérifier.**
Pour $x=2$, $-4x+8=-4\times 2+8=-8+8=0$. La racine est bien $2$. On a aussi $a=-4\neq 0$, donc l'expression est bien du premier degré et admet une unique racine.

> **Conclusion.** La racine est $\boxed{2}$.`,
    r`**Étape 1 — Déterminer la racine et le signe de $a$.**
Pour $f(x)=3x-2$, on a $a=3>0$. La racine est $x_0=-\dfrac{-2}{3}=\dfrac{2}{3}$.

**Étape 2 — Utiliser la règle du signe.**
Comme $a>0$, $f(x)$ est du signe de $-a$, donc négatif, à gauche de la racine, et du signe de $a$, donc positif, à droite. Ainsi $f(x)>0$ pour $x>\dfrac{2}{3}$.

**Étape 3 — Vérifier sur un exemple.**
Pour $x=1>\dfrac{2}{3}$, $f(1)=3-2=1>0$. La propriété est bien vérifiée.

> **Conclusion.** La réponse est « oui » : $f(x)>0$ pour tout $x>\dfrac{2}{3}$.`,
    r`**Étape 1 — Tester A et B.**
A : $ax+b=x-2$, de racine $-\dfrac{-2}{1}=2$ : A convient. B : $ax+b=2x-4$, de racine $-\dfrac{-4}{2}=2$ : B convient.

**Étape 2 — Tester C.**
C : $ax+b=-x+2$, de racine $-\dfrac{2}{-1}=2$ : C convient.

**Étape 3 — Tester D.**
D : $ax+b=x+2$, de racine $-\dfrac{2}{1}=-2\neq 2$ : D ne convient pas. Les bons couples sont A, B et C.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $(1\,;\,-2)$ », la proposition B : « $(2\,;\,-4)$ » et la proposition C : « $(-1\,;\,2)$ ».`,
    r`**Étape 1 — Appliquer la formule de la racine.**
La racine de $ax+b$ est le réel qui annule cette expression. Pour $a\neq 0$, elle vaut $x_0=-\dfrac{b}{a}$.

**Étape 2 — Calculer.**
Ici $a=5$ et $b=15$, donc $x_0=-\dfrac{15}{5}=-3$.

**Étape 3 — Vérifier.**
Pour $x=-3$, $5x+15=5\times(-3)+15=-15+15=0$. La racine est correcte. Comme $a=5>0$, l'expression est négative à gauche de $-3$ et positive à droite.

> **Conclusion.** La racine est $\boxed{-3}$.`,
    r`**Étape 1 — Déterminer la racine et le signe de $a$.**
Pour $f(x)=-2x+2$, on a $a=-2<0$. La racine est $x_0=-\dfrac{2}{-2}=1$.

**Étape 2 — Utiliser la règle du signe.**
Comme $a<0$, $f(x)$ est du signe de $a$, donc négatif, à droite de la racine. Sur $]1\,;\,+\infty[$, $f(x)$ est donc négatif.

**Étape 3 — Vérifier et éliminer les autres propositions.**
Pour $x=2>1$, $f(2)=-4+2=-2<0$. Le signe n'est ni nul ni positif, et il ne dépend pas de $x$ sur cet intervalle. Seule B est exacte.

> **Conclusion.** La bonne réponse est la proposition B : « Négatif ».`,
    r`**Étape 1 — Résoudre l'inéquation.**
$3x+6>0 \iff 3x>-6 \iff x>-2$, car on divise par $3>0$ sans changer le sens.

**Étape 2 — Chercher le plus petit entier solution.**
Les entiers strictement supérieurs à $-2$ sont $-1$, $0$, $1$, etc. Le plus petit est $-1$.

**Étape 3 — Vérifier.**
Pour $x=-1$, $3\times(-1)+6=3>0$ : la valeur convient. Pour $x=-2$, on obtient $0$, l'inégalité stricte n'est pas vérifiée.

> **Conclusion.** Le plus petit entier solution est $\boxed{-1}$.`,
    r`**Étape 1 — Rappeler la règle du cours.**
Pour $ax+b$ avec $a\neq 0$, $ax+b$ est du signe de $-a$ à gauche de la racine et du signe de $a$ à droite.

**Étape 2 — Comparer avec l'affirmation.**
À gauche de la racine, le signe est donc celui de $-a$ et non celui de $a$. Ces deux signes sont opposés puisque $a\neq 0$.

**Étape 3 — Illustrer.**
Pour $2x-6$, on a $a=2>0$ et la racine vaut $3$. À gauche de $3$, par exemple pour $x=0$, $2x-6=-6<0$ : c'est le signe de $-a$, pas celui de $a$.

> **Conclusion.** La réponse est « non » : à gauche de la racine, le signe est celui de $-a$.`,
    r`**Étape 1 — Vérifier les deux premières affirmations.**
Si $a>0$, $ax+b$ est du signe de $-a<0$ à gauche de la racine et du signe de $a>0$ à droite : A est vraie. Si $a<0$, $-a>0$ à gauche et $a<0$ à droite : B est vraie.

**Étape 2 — Vérifier la troisième affirmation.**
Un carré est toujours positif ou nul pour tout réel $x$, donc $(ax+b)^2\ge 0$ pour tout réel $x$ : C est vraie.

**Étape 3 — Réfuter la quatrième affirmation.**
$(ax+b)^2$ s'annule lorsque $ax+b=0$, c'est-à-dire à la racine $x_0$. Ainsi $(ax+b)^2>0$ est faux pour $x=x_0$. D est fausse. Les affirmations vraies sont A, B et C.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Si $a>0$, $ax+b$ est négatif à gauche de la racine et positif à droite. », la proposition B : « Si $a<0$, $ax+b$ est positif à gauche de la racine et négatif à droite. » et la proposition C : « Pour tout réel $x$, $(ax+b)^2\ge 0$. ».`,
    r`**Étape 1 — Résoudre l'inéquation.**
$-2x+5\ge 0 \iff -2x\ge -5$. En divisant par $-2<0$, le sens change : $x\le\dfrac{5}{2}$.

**Étape 2 — Écrire l'ensemble des solutions.**
L'ensemble est $]-\infty\,;\,\dfrac{5}{2}]$, car l'inégalité est large et $\dfrac{5}{2}$ est inclus.

**Étape 3 — Lire la borne supérieure.**
Le plus grand réel solution est $\dfrac{5}{2}$. Vérification : $-2\times\dfrac{5}{2}+5=-5+5=0$.

> **Conclusion.** La borne supérieure est $\boxed{5/2}$.`,
    r`**Étape 1 — Déterminer la racine et le signe de $a$.**
Pour $3-5x$, on a $a=-5<0$ et $b=3$. La racine est $x_0=-\dfrac{3}{-5}=\dfrac{3}{5}$.

**Étape 2 — Dresser le signe.**
Comme $a<0$, l'expression est du signe de $-a=5$, donc positive, à gauche de $\dfrac{3}{5}$, et négative à droite. Elle s'annule en $\dfrac{3}{5}$.

**Étape 3 — Choisir le bon intervalle.**
$3-5x$ est positif ou nul sur $]-\infty\,;\,\dfrac{3}{5}]$, avec un crochet fermé car l'égalité à zéro est acceptée. B et D sont du mauvais côté, C exclut $\dfrac{3}{5}$ à tort. Seule A est exacte.

> **Conclusion.** La bonne réponse est la proposition A : « $]-\infty\,;\,\dfrac{3}{5}]$ ».`,
    r`**Étape 1 — Résoudre l'inéquation.**
$4-2x\le 0 \iff -2x\le -4$. En divisant par $-2<0$, le sens change : $x\ge 2$.

**Étape 2 — Chercher le plus petit entier solution.**
Les entiers supérieurs ou égaux à $2$ sont $2$, $3$, $4$, etc. Le plus petit est $2$.

**Étape 3 — Vérifier.**
Pour $x=2$, $4-2\times 2=0\le 0$ : la valeur convient, car l'inégalité est large. Pour $x=1$, on obtient $2\le 0$, ce qui est faux.

> **Conclusion.** Le plus petit entier solution est $\boxed{2}$.`,
    r`**Étape 1 — Rappeler la propriété du carré.**
Pour tout réel $X$, on a $X^2\ge 0$, car le carré d'un réel est toujours positif ou nul.

**Étape 2 — Appliquer avec $X=2x-3$.**
Pour tout réel $x$, $2x-3$ est un réel, donc $(2x-3)^2\ge 0$. Cette inégalité est vraie pour tout $x$.

**Étape 3 — Préciser le cas d'égalité.**
L'égalité $(2x-3)^2=0$ se produit uniquement lorsque $2x-3=0$, soit $x=\dfrac{3}{2}$, mais cela ne contredit pas l'inégalité large.

> **Conclusion.** La réponse est « oui » : $(2x-3)^2\ge 0$ pour tout réel $x$.`,
    r`**Étape 1 — Résoudre l'inéquation.**
$3x+6\le 0 \iff 3x\le -6 \iff x\le -2$, car on divise par $3>0$ sans changer le sens.

**Étape 2 — Tester les valeurs proposées.**
Pour $x=-3$ : $3\times(-3)+6=-3\le 0$, donc $-3$ convient. Pour $x=-2$ : $3\times(-2)+6=0\le 0$, donc $-2$ convient aussi.

**Étape 3 — Tester les autres valeurs.**
Pour $x=0$ : $3\times 0+6=6>0$, ne convient pas. Pour $x=-1$ : $-3+6=3>0$, ne convient pas. Les bonnes valeurs sont A et B.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $x=-3$ » et la proposition B : « $x=-2$ ».`,
    r`**Étape 1 — Utiliser la propriété du carré nul.**
Pour tout réel $X$, $X^2=0 \iff X=0$. Ici $X=5-2x$.

**Étape 2 — Résoudre.**
$5-2x=0 \iff -2x=-5 \iff x=\dfrac{5}{2}$.

**Étape 3 — Vérifier.**
Pour $x=\dfrac{5}{2}$, $5-2\times\dfrac{5}{2}=5-5=0$, donc son carré est nul. La solution est correcte. Comme $a=-2\neq 0$, $5-2x$ est bien du premier degré et $x=\dfrac{5}{2}$ est sa racine.

> **Conclusion.** La solution est $\boxed{5/2}$.`,
    r`**Étape 1 — Rappeler la propriété du carré.**
Pour tout réel $X$, $X^2\ge 0$. En particulier, $(2x-1)^2$ n'est jamais strictement négatif.

**Étape 2 — Résoudre l'inéquation.**
L'inégalité $(2x-1)^2\ge 0$ est donc vraie pour tout réel $x$. L'ensemble des solutions est $\mathbb{R}$.

**Étape 3 — Éliminer les autres propositions.**
A ne donne que le réel qui annule le carré, B est vide à tort, C exclut les réels inférieurs à $\dfrac{1}{2}$ sans raison. Seule D est exacte.

> **Conclusion.** La bonne réponse est la proposition D : « $S=\mathbb{R}$ ».`,
    r`**Étape 1 — Étudier le signe du carré.**
Pour tout réel $x$, $(x+3)^2\ge 0$. L'inéquation $(x+3)^2\le 0$ impose donc $(x+3)^2=0$.

**Étape 2 — Résoudre l'égalité.**
$(x+3)^2=0 \iff x+3=0 \iff x=-3$. Il y a donc une seule solution réelle, $x=-3$.

**Étape 3 — Vérifier.**
Pour $x=-3$, $(x+3)^2=0\le 0$ : la valeur convient. Pour tout autre réel, le carré est strictement positif et ne convient pas.

> **Conclusion.** L'inéquation admet $\boxed{1}$ solution réelle.`,
    r`**Étape 1 — Chercher où le carré s'annule.**
$(3x-2)^2=0 \iff 3x-2=0 \iff x=\dfrac{2}{3}$.

**Étape 2 — Étudier le signe.**
Pour $x\neq\dfrac{2}{3}$, $3x-2\neq 0$, donc $(3x-2)^2>0$. En revanche, pour $x=\dfrac{2}{3}$, le carré vaut $0$.

**Étape 3 — Conclure.**
L'inégalité stricte $(3x-2)^2>0$ est fausse pour $x=\dfrac{2}{3}$. Elle n'est donc pas vraie pour tout réel $x$.

> **Conclusion.** La réponse est « non » : $(3x-2)^2>0$ est faux pour $x=\dfrac{2}{3}$.`,
    r`**Étape 1 — Tester A et B.**
A : $3x-6\ge 0 \iff 3x\ge 6 \iff x\ge 2$ : A convient. B : $-2x+4\le 0 \iff -2x\le -4 \iff x\ge 2$ en changeant le sens : B convient.

**Étape 2 — Tester C.**
C : $5x+1\ge 0 \iff 5x\ge -1 \iff x\ge -\dfrac{1}{5}$. L'ensemble est $[-\dfrac{1}{5}\,;\,+\infty[$, différent de $[2\,;\,+\infty[$ : C ne convient pas.

**Étape 3 — Tester D.**
D : $4-x\le 2 \iff -x\le -2 \iff x\ge 2$ : D convient. Les bonnes inéquations sont A, B et D.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $3x-6\ge 0$ », la proposition B : « $-2x+4\le 0$ » et la proposition D : « $4-x\le 2$ ».`,
    r`**Étape 1 — Étudier le carré.**
Pour tout réel $x$, $(4-3x)^2\ge 0$. L'inégalité stricte $(4-3x)^2>0$ est vraie sauf lorsque le carré est nul.

**Étape 2 — Trouver la valeur exclue.**
$(4-3x)^2=0 \iff 4-3x=0 \iff 3x=4 \iff x=\dfrac{4}{3}$.

**Étape 3 — Conclure.**
L'ensemble des solutions est $\mathbb{R}\setminus\left\{\dfrac{4}{3}\right\}$. La seule valeur exclue est donc $\dfrac{4}{3}$.

> **Conclusion.** La valeur exclue est $\boxed{4/3}$.`,
  ],
  "2nde-equations-p11-s5": [
    r`**Étape 1 — Dresser le tableau de signes.**
Les facteurs s'annulent en $x=1$ et $x=3$, rangés dans l'ordre croissant. Chacun est du signe de $x$ précédé de son coefficient $1>0$ : négatif à gauche de sa racine, positif à droite.

**Étape 2 — Multiplier les signes colonne par colonne.**
Sur $]-\infty\,;\,1[$, le produit est $(-)\times(-)=+$. Sur $]1\,;\,3[$, il est $(+)\times(-)=-$. Sur $]3\,;\,+\infty[$, il est $(+)\times(+)=+$. Le produit s'annule en $1$ et en $3$.

**Étape 3 — Lire l'ensemble des solutions.**
On veut le produit négatif ou nul : on garde l'intervalle central et les deux zéros, soit $[1\,;\,3]$. A est le contraire, C exclut les bornes à tort, D oublie $3$. Seule B est exacte.

> **Conclusion.** La bonne réponse est la proposition B : « $[1\,;\,3]$ ».`,
    r`**Étape 1 — Étudier le signe du produit.**
Les facteurs $x+2$ et $x-4$ s'annulent en $-2$ et $4$. Le coefficient de $x$ est positif dans chaque facteur, donc le produit est positif à l'extérieur des racines et négatif entre elles.

**Étape 2 — Résoudre l'inéquation.**
$(x+2)(x-4)<0$ équivaut à $-2<x<4$. Les entiers solutions sont $-1$, $0$, $1$, $2$ et $3$.

**Étape 3 — Compter.**
Il y a $5$ entiers solutions. Les bornes $-2$ et $4$ sont exclues car l'inégalité est stricte et le produit y est nul.

> **Conclusion.** Il y a $\boxed{5}$ entiers solutions.`,
    r`**Étape 1 — Appliquer la règle $x^2\ge a$.**
D'après le formulaire, si $a\le 0$, alors $x^2\ge a$ est vrai pour tout réel $x$, donc $S=\mathbb{R}$.

**Étape 2 — Vérifier la condition.**
Ici $a=-3$, et $-3\le 0$. La condition est bien remplie.

**Étape 3 — Interpréter.**
En effet, $x^2\ge 0$ pour tout réel $x$, donc a fortiori $x^2\ge -3$. Tout réel est solution.

> **Conclusion.** La réponse est « oui » : l'inéquation $x^2\ge -3$ a pour ensemble de solutions $\mathbb{R}$.`,
    r`**Étape 1 — Tester A et B.**
A : $x^2\le 4$ donne $[-\sqrt{4}\,;\,\sqrt{4}]=[-2\,;\,2]$ : A convient. B : $x^2<4$ donne $]-2\,;\,2[$, qui exclut $-2$ et $2$ : B ne convient pas.

**Étape 2 — Tester C.**
C : $x^2-4\le 0 \iff x^2\le 4 \iff x\in[-2\,;\,2]$ : C convient.

**Étape 3 — Tester D.**
D : $x^2\ge 4$ donne $]-\infty\,;\,-2]\cup[2\,;\,+\infty[$, le contraire de l'ensemble demandé : D ne convient pas. Les bonnes réponses sont A et C.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $x^2\le 4$ » et la proposition C : « $x^2-4\le 0$ ».`,
    r`**Étape 1 — Étudier le signe du produit.**
Les facteurs s'annulent en $x=-1$ et $x=5$. Comme les coefficients de $x$ sont positifs, le produit est positif à l'extérieur des racines et négatif entre elles.

**Étape 2 — Résoudre l'inéquation.**
$(x-5)(x+1)\ge 0$ équivaut à $x\le -1$ ou $x\ge 5$. L'ensemble des solutions est $]-\infty\,;\,-1]\cup[5\,;\,+\infty[$.

**Étape 3 — Calculer la somme des bornes.**
Les deux bornes finies sont $-1$ et $5$, et leur somme vaut $-1+5=4$.

> **Conclusion.** La somme des bornes est $\boxed{4}$.`,
    r`**Étape 1 — Appliquer la règle $x^2\le a$.**
Pour $a\ge 0$, $x^2\le a$ équivaut à $-\sqrt{a}\le x\le\sqrt{a}$. Ici $a=7>0$.

**Étape 2 — Écrire l'ensemble des solutions.**
On obtient $-\sqrt{7}\le x\le\sqrt{7}$, soit $S=[-\sqrt{7}\,;\,\sqrt{7}]$.

**Étape 3 — Éliminer les autres propositions.**
B est la solution de $x^2\ge 7$, C remplace $\sqrt{7}$ par $7$, D est vide à tort. Seule A est exacte.

> **Conclusion.** La bonne réponse est la proposition A : « $[-\sqrt{7}\,;\,\sqrt{7}]$ ».`,
    r`**Étape 1 — Résoudre l'inéquation.**
$x^2\le 9$ équivaut à $-\sqrt{9}\le x\le\sqrt{9}$, soit $-3\le x\le 3$.

**Étape 2 — Lister les entiers naturels solutions.**
Les entiers naturels compris entre $-3$ et $3$ sont $0$, $1$, $2$ et $3$.

**Étape 3 — Compter et vérifier.**
Il y a $4$ solutions. Pour $x=3$, $3^2=9\le 9$ : la borne est incluse ; pour $x=4$, $4^2=16>9$ : $4$ ne convient pas.

> **Conclusion.** Il y a $\boxed{4}$ entiers naturels solutions.`,
    r`**Étape 1 — Appliquer la règle $x^2\le a$ avec $a<0$.**
D'après le formulaire, si $a<0$, alors $x^2\le a$ n'a aucune solution réelle : $S=\varnothing$.

**Étape 2 — Vérifier la condition.**
Ici $a=-2<0$. De plus, pour tout réel $x$, $x^2\ge 0>-2$, donc l'inégalité $x^2\le -2$ est impossible.

**Étape 3 — Conclure.**
Aucun réel n'est solution de l'inéquation.

> **Conclusion.** La réponse est « non » : l'inéquation $x^2\le -2$ n'admet aucune solution réelle.`,
    r`**Étape 1 — Tester A et B.**
A : $x^2\ge 9 \iff x\le -3$ ou $x\ge 3$, donc $S=]-\infty\,;\,-3]\cup[3\,;\,+\infty[$ : A convient. B : $x^2-9\ge 0 \iff x^2\ge 9$ : B convient.

**Étape 2 — Tester C.**
C : $x^2\ge -9$ est vrai pour tout réel $x$ car $x^2\ge 0\ge -9$. L'ensemble est $\mathbb{R}$ : C ne convient pas.

**Étape 3 — Tester D.**
D : $x^2>9$ donne $]-\infty\,;\,-3[\cup]3\,;\,+\infty[$, qui exclut $-3$ et $3$ : D ne convient pas. Les bonnes réponses sont A et B.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $x^2\ge 9$ » et la proposition B : « $x^2-9\ge 0$ ».`,
    r`**Étape 1 — Dresser le tableau de signes.**
Les facteurs s'annulent en $x=-3$ et $x=\dfrac{1}{2}$, dans cet ordre. Le coefficient de $x$ est positif dans $x+3$ et dans $2x-1$, donc le produit est positif à l'extérieur des racines et négatif entre elles.

**Étape 2 — Résoudre l'inéquation.**
$(2x-1)(x+3)>0$ équivaut à $x<-3$ ou $x>\dfrac{1}{2}$. L'ensemble est $]-\infty\,;\,-3[\cup]\dfrac{1}{2}\,;\,+\infty[$.

**Étape 3 — Lire la plus petite borne.**
Les deux bornes finies sont $-3$ et $\dfrac{1}{2}$ ; la plus petite est $-3$.

> **Conclusion.** La plus petite borne est $\boxed{-3}$.`,
    r`**Étape 1 — Poser la valeur interdite et les zéros.**
Le quotient existe si $x+1\neq 0$, donc $x\neq -1$. Le numérateur s'annule en $x=2$. Les valeurs à placer dans le tableau sont $-1$ et $2$, dans l'ordre croissant.

**Étape 2 — Dresser le tableau de signes.**
Le quotient a le même signe que le produit $(x-2)(x+1)$ : positif à l'extérieur des racines, négatif entre elles. Il s'annule en $2$ et est interdit en $-1$.

**Étape 3 — Lire l'ensemble des solutions.**
On veut le quotient positif ou nul : $S=]-\infty\,;\,-1[\cup[2\,;\,+\infty[$. Le crochet reste ouvert en $-1$ car c'est une valeur interdite. A et B sont de mauvais signe, D inclut $-1$ à tort. Seule C est exacte.

> **Conclusion.** La bonne réponse est la proposition C : « $]-\infty\,;\,-1[\cup[2\,;\,+\infty[$ ».`,
    r`**Étape 1 — Poser la valeur interdite et les zéros.**
Le quotient existe si $x+2\neq 0$, soit $x\neq -2$. Le numérateur s'annule en $x=1$. Les valeurs du tableau sont $-2$ et $1$.

**Étape 2 — Étudier le signe.**
Le quotient a le même signe que $(x-1)(x+2)$ : négatif entre les racines, positif à l'extérieur. Il est nul en $1$ et interdit en $-2$.

**Étape 3 — Résoudre et compter.**
$\dfrac{x-1}{x+2}<0$ équivaut à $-2<x<1$. Les entiers solutions sont $-1$ et $0$, soit $2$ entiers. Les bornes $-2$ et $1$ sont exclues.

> **Conclusion.** Il y a $\boxed{2}$ entiers solutions.`,
    r`**Étape 1 — Rappeler la règle du quotient.**
Un quotient $\dfrac{A}{B}$ n'est défini que si $B\neq 0$. Une valeur interdite ne peut donc jamais être une solution.

**Étape 2 — Conséquence sur les crochets.**
Dans l'ensemble des solutions d'une inéquation quotient, le crochet placé en une valeur interdite est toujours ouvert, que l'inégalité soit large ou stricte.

**Étape 3 — Conclure.**
On ne peut donc pas inclure une valeur interdite avec un crochet fermé : elle est exclue de l'ensemble des solutions.

> **Conclusion.** La réponse est « non » : une valeur interdite ne peut jamais être incluse avec un crochet fermé.`,
    r`**Étape 1 — Tester A.**
A : $(x-2)^2>0$ est vrai pour tout réel $x$ sauf lorsque $x-2=0$, soit $x=2$. L'ensemble est $\mathbb{R}\setminus\{2\}$ : A convient.

**Étape 2 — Tester B et C.**
B : $x^2\ge 4$ donne $]-\infty\,;\,-2]\cup[2\,;\,+\infty[$, différent de $\mathbb{R}\setminus\{2\}$ : B ne convient pas. C : $(x-2)^2\ge 0$ est vrai pour tout réel $x$, donc l'ensemble est $\mathbb{R}$ : C ne convient pas.

**Étape 3 — Tester D.**
D : pour $x\neq 2$, $\dfrac{x-2}{x-2}=1>0$, et pour $x=2$ le quotient n'existe pas. L'ensemble est $\mathbb{R}\setminus\{2\}$ : D convient. Les bonnes réponses sont A et D.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $(x-2)^2>0$ » et la proposition D : « $\dfrac{x-2}{x-2}>0$ ».`,
    r`**Étape 1 — Tout ramener dans le membre de gauche.**
On ne multiplie pas par $x+3$, dont le signe dépend de $x$. On écrit
$$ \dfrac{2x-1}{x+3}-1\le 0 \iff \dfrac{2x-1-(x+3)}{x+3}\le 0 \iff \dfrac{x-4}{x+3}\le 0. $$

**Étape 2 — Dresser le tableau de signes.**
Les valeurs sont $-3$ (valeur interdite) et $4$ (zéro du numérateur). Le quotient est négatif entre $-3$ et $4$, nul en $4$, et positif à l'extérieur.

**Étape 3 — Lire l'ensemble des solutions.**
On obtient $S=]-3\,;\,4]$. Le plus grand réel solution est $4$, inclus car l'inégalité est large.

> **Conclusion.** Le plus grand réel solution est $\boxed{4}$.`,
    r`**Étape 1 — Tout ramener dans le membre de gauche.**
On retranche $2$ :
$$ \dfrac{x+1}{x-2}-2\ge 0 \iff \dfrac{x+1-2(x-2)}{x-2}\ge 0 \iff \dfrac{5-x}{x-2}\ge 0. $$

**Étape 2 — Dresser le tableau de signes.**
Le quotient existe si $x\neq 2$. Le numérateur s'annule en $5$. Le quotient est du signe de $(5-x)(x-2)$ : positif entre $2$ et $5$, négatif à l'extérieur, nul en $5$.

**Étape 3 — Lire l'ensemble des solutions.**
On veut le quotient positif ou nul : $S=]2\,;\,5]$. En $2$, le crochet est ouvert car le dénominateur s'annule ; en $5$, il est fermé. A et D incluent $2$ à tort, C exclut $5$ à tort. Seule B est exacte.

> **Conclusion.** La bonne réponse est la proposition B : « $]2\,;\,5]$ ».`,
    r`**Étape 1 — Résoudre l'inéquation.**
$x^2\le 5$ équivaut à $-\sqrt{5}\le x\le\sqrt{5}$. L'ensemble des solutions est $[-\sqrt{5}\,;\,\sqrt{5}]$.

**Étape 2 — Encadrer les entiers.**
Comme $2<\sqrt{5}<3$, on a $-3<-\sqrt{5}<-2$ et $2<\sqrt{5}<3$. Les entiers compris entre $-\sqrt{5}$ et $\sqrt{5}$ sont donc $-2$, $-1$, $0$, $1$ et $2$.

**Étape 3 — Compter.**
Il y a $5$ entiers relatifs solutions. Les entiers $-3$ et $3$ ne conviennent pas car $9>5$.

> **Conclusion.** Il y a $\boxed{5}$ entiers relatifs solutions.`,
    r`**Étape 1 — Rappeler la propriété du carré.**
Pour tout réel $x$, $x^2\ge 0$, car le carré d'un réel est toujours positif ou nul.

**Étape 2 — Appliquer à l'inéquation.**
L'inégalité $x^2\ge 0$ est donc vraie pour tout réel $x$, sans exception. L'ensemble des solutions est $\mathbb{R}$.

**Étape 3 — Conclure.**
Le cas d'égalité $x^2=0$ se produit seulement pour $x=0$, ce qui ne retire aucune solution puisque l'inégalité est large.

> **Conclusion.** La réponse est « oui » : l'ensemble des solutions de $x^2\ge 0$ est $\mathbb{R}$.`,
    r`**Étape 1 — Tester A et B.**
A : $x^2\le 1$ donne $[-\sqrt{1}\,;\,\sqrt{1}]=[-1\,;\,1]$ : A convient. B : $x^2-1\le 0 \iff x^2\le 1$ : B convient.

**Étape 2 — Tester C.**
C : $\dfrac{x-1}{x+1}\le 0$ a pour valeur interdite $-1$. Le quotient est négatif entre $-1$ et $1$, nul en $1$, donc $S=]-1\,;\,1]$. Cela diffère de $[-1\,;\,1]$ car $-1$ est exclu : C ne convient pas.

**Étape 3 — Tester D.**
D : $1-x^2\ge 0 \iff x^2\le 1 \iff x\in[-1\,;\,1]$ : D convient. Les bonnes réponses sont A, B et D.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $x^2\le 1$ », la proposition B : « $x^2-1\le 0$ » et la proposition D : « $1-x^2\ge 0$ ».`,
    r`**Étape 1 — Tout ramener dans le membre de gauche.**
On ajoute $2$ :
$$ \dfrac{2x+1}{x-1}+2\ge 0 \iff \dfrac{2x+1+2(x-1)}{x-1}\ge 0 \iff \dfrac{4x-1}{x-1}\ge 0. $$

**Étape 2 — Dresser le tableau de signes.**
Le quotient existe si $x\neq 1$. Le numérateur s'annule en $x=\dfrac{1}{4}$. Le quotient est positif à l'extérieur des valeurs $\dfrac{1}{4}$ et $1$, négatif entre elles. Il s'annule en $\dfrac{1}{4}$, qui est inclus, et reste interdit en $1$.

**Étape 3 — Lire l'ensemble des solutions.**
On obtient $S=]-\infty\,;\,\dfrac{1}{4}]\cup]1\,;\,+\infty[$. Les deux bornes finies sont $\dfrac{1}{4}$ et $1$ ; la plus petite est $\dfrac{1}{4}$.

> **Conclusion.** La plus petite borne est $\boxed{1/4}$.`,
  ],
  "2nde-equations-p11-s6": [
    r`**Étape 1 — Utiliser $|X|=r$ avec $r>0$.**
Ici $X=x-3$ et $r=5>0$, donc
$$ |x-3|=5 \iff x-3=5 \quad\text{ou}\quad x-3=-5. $$

**Étape 2 — Résoudre les deux équations.**
$x-3=5$ donne $x=8$ ; $x-3=-5$ donne $x=-2$. L'ensemble des solutions est $\{-2\,;\,8\}$.

**Étape 3 — Éliminer les autres propositions.**
A oublie $x=-2$, C donne des valeurs qui ne vérifient pas l'équation, D est vide à tort. Seule B est exacte.

> **Conclusion.** La bonne réponse est la proposition B : « $S=\{-2\,;\,8\}$ ».`,
    r`**Étape 1 — Utiliser le cas $r=0$.**
D'après le cours, $|X|=0 \iff X=0$. Ici $X=x-4$ : la distance entre $x$ et $4$ doit être nulle.

**Étape 2 — Résoudre.**
$x-4=0$ donne $x=4$. C'est l'unique réel dont la distance à $4$ est nulle. Contrairement au cas $r>0$, il n'y a pas ici de seconde solution opposée.

**Étape 3 — Vérifier.**
Pour $x=4$, $|x-4|=|4-4|=0$. La solution est correcte et unique.

> **Conclusion.** La solution est $\boxed{4}$.`,
    r`**Étape 1 — Utiliser $|X|=r$ avec $r>0$.**
Ici $r=7>0$, donc $|x-2|=7$ équivaut à $x-2=7$ ou $x-2=-7$.

**Étape 2 — Résoudre les deux équations.**
On obtient $x=9$ ou $x=-5$. Ces deux valeurs sont distinctes et réelles.

**Étape 3 — Conclure.**
L'équation admet bien deux solutions réelles, $-5$ et $9$. En effet, $|9-2|=7$ et $|-5-2|=7$.

> **Conclusion.** La réponse est « oui » : l'équation $|x-2|=7$ admet deux solutions réelles.`,
    r`**Étape 1 — Appliquer la définition.**
$|x|=6$ équivaut à $x=6$ ou $x=-6$ : la valeur absolue d'un réel est sa distance à zéro.

**Étape 2 — Tester les autres valeurs.**
Pour $x=0$, $|0|=0\neq 6$ : $0$ ne convient pas. Pour $x=12$, $|12|=12\neq 6$ : $12$ ne convient pas.

**Étape 3 — Conclure.**
Les seules valeurs qui vérifient $|x|=6$ sont $6$ et $-6$, donc les propositions A et B.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $x=6$ » et la proposition B : « $x=-6$ ».`,
    r`**Étape 1 — Utiliser $|X|=r$ avec $r>0$.**
$|x+1|=3$ équivaut à $x+1=3$ ou $x+1=-3$.

**Étape 2 — Résoudre les deux équations.**
$x+1=3$ donne $x=2$ ; $x+1=-3$ donne $x=-4$. Les solutions sont donc $-4$ et $2$.

**Étape 3 — Choisir la solution positive.**
La solution positive est $2$. Vérification : $|2+1|=|3|=3$. L'autre solution, $-4$, est négative et ne répond donc pas à la question posée.

> **Conclusion.** La solution positive est $\boxed{2}$.`,
    r`**Étape 1 — Utiliser $|X|\le r$.**
Pour $r=3\ge 0$, $|x-1|\le 3$ équivaut à $-3\le x-1\le 3$.

**Étape 2 — Isoler $x$.**
On ajoute $1$ à chaque membre : $-3+1\le x\le 3+1$, soit $-2\le x\le 4$.

**Étape 3 — Choisir le bon intervalle.**
L'ensemble des solutions est $[-2\,;\,4]$, avec des crochets fermés car l'inégalité est large. B est l'ensemble de $|x-1|\ge 3$, C et D sont faux. Seule A est exacte.

> **Conclusion.** La bonne réponse est la proposition A : « $[-2\,;\,4]$ ».`,
    r`**Étape 1 — Utiliser $|X|<r$.**
$|x-2|<3$ équivaut à $-3<x-2<3$, car la valeur absolue mesure une distance à $2$ strictement inférieure à $3$.

**Étape 2 — Isoler $x$.**
On ajoute $2$ : $-1<x<5$.

**Étape 3 — Compter les entiers.**
Les entiers strictement compris entre $-1$ et $5$ sont $0$, $1$, $2$, $3$ et $4$. Il y en a donc $5$. Les bornes $-1$ et $5$ sont exclues car les inégalités issues de $|x-2|<3$ sont strictes.

> **Conclusion.** Il y a $\boxed{5}$ entiers solutions.`,
    r`**Étape 1 — Rappeler le signe d'une valeur absolue.**
Pour tout réel $X$, $|X|\ge 0$ : une valeur absolue ne peut jamais être strictement négative.

**Étape 2 — Appliquer à l'équation.**
L'équation $|x+3|=-2$ demanderait que $|x+3|$ soit égal à $-2<0$, ce qui est impossible.

**Étape 3 — Conclure.**
Dans le cas $r<0$, l'équation $|X|=r$ n'admet aucune solution.

> **Conclusion.** La réponse est « non » : l'équation $|x+3|=-2$ n'admet aucune solution réelle.`,
    r`**Étape 1 — Tester A et B.**
A : $|x|\le 3$ équivaut à $-3\le x\le 3$, donc $S=[-3\,;\,3]$ : A convient. B : $|x|\ge 3$ donne $]-\infty\,;\,-3]\cup[3\,;\,+\infty[$, différent de l'ensemble demandé : B ne convient pas.

**Étape 2 — Tester C.**
C : $|x+1|\le 4 \iff -4\le x+1\le 4 \iff -5\le x\le 3$. L'ensemble est $[-5\,;\,3]$ : C ne convient pas.

**Étape 3 — Tester D.**
D : $|x|\le|-3|$ et $|-3|=3$, donc $|x|\le 3 \iff x\in[-3\,;\,3]$ : D convient. Les bonnes réponses sont A et D.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $|x|\le 3$ » et la proposition D : « $|x|\le |-3|$ ».`,
    r`**Étape 1 — Utiliser $|X|\ge r$.**
Pour $r=5\ge 0$, $|x+2|\ge 5$ équivaut à $x+2\le -5$ ou $x+2\ge 5$.

**Étape 2 — Résoudre les deux inéquations.**
$x+2\le -5$ donne $x\le -7$ ; $x+2\ge 5$ donne $x\ge 3$. L'ensemble est $]-\infty\,;\,-7]\cup[3\,;\,+\infty[$.

**Étape 3 — Lire la plus petite borne.**
Les deux bornes finies sont $-7$ et $3$ ; la plus petite est $-7$.

> **Conclusion.** La plus petite borne est $\boxed{-7}$.`,
    r`**Étape 1 — Utiliser $|X|=r$ avec $r>0$.**
$|2x-1|=7$ équivaut à $2x-1=7$ ou $2x-1=-7$.

**Étape 2 — Résoudre les deux équations.**
$2x-1=7$ donne $2x=8$, soit $x=4$. $2x-1=-7$ donne $2x=-6$, soit $x=-3$. L'ensemble est $\{-3\,;\,4\}$.

**Étape 3 — Éliminer les autres propositions.**
A oublie $x=-3$, B oublie $x=4$, D donne des valeurs qui ne vérifient pas l'équation. Seule C est exacte.

> **Conclusion.** La bonne réponse est la proposition C : « $S=\{-3\,;\,4\}$ ».`,
    r`**Étape 1 — Utiliser $|X|\le r$.**
Pour $r=2\ge 0$, $|x-1|\le 2$ équivaut à $-2\le x-1\le 2$.

**Étape 2 — Isoler $x$.**
On ajoute $1$ à chaque membre : $-1\le x\le 3$. L'ensemble des solutions est $[-1\,;\,3]$.

**Étape 3 — Compter les entiers.**
Les entiers de $-1$ à $3$ inclus sont $-1$, $0$, $1$, $2$ et $3$. Il y en a donc $5$. Les bornes sont incluses car l'inégalité de départ est large.

> **Conclusion.** Il y a $\boxed{5}$ entiers solutions.`,
    r`**Étape 1 — Rappeler la propriété de la valeur absolue.**
Pour tout réel $X$, $|X|\ge 0$. Une valeur absolue est toujours positive ou nulle.

**Étape 2 — Appliquer à l'inéquation.**
Pour tout réel $x$, $x+1$ est un réel, donc $|x+1|\ge 0$. L'inégalité est vraie pour tout $x$.

**Étape 3 — Conclure.**
L'ensemble des solutions est $\mathbb{R}$ tout entier.

> **Conclusion.** La réponse est « oui » : l'ensemble des solutions de $|x+1|\ge 0$ est $\mathbb{R}$.`,
    r`**Étape 1 — Tester A.**
A : $|x-2|=4$ donne $x-2=4$ ou $x-2=-4$, donc $x=6$ ou $x=-2$. L'ensemble est $\{-2\,;\,6\}$ : A convient.

**Étape 2 — Tester B et C.**
B : $|x+2|=4$ donne $x+2=4$ ou $x+2=-4$, donc $x=2$ ou $x=-6$ : B ne convient pas. C : $|2x-4|=8$ donne $2x-4=8$ ou $2x-4=-8$, donc $x=6$ ou $x=-2$ : C convient.

**Étape 3 — Tester D.**
D : $|x-1|=5$ donne $x-1=5$ ou $x-1=-5$, donc $x=6$ ou $x=-4$ : D ne convient pas. Les bonnes équations sont A et C.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $|x-2|=4$ » et la proposition C : « $|2x-4|=8$ ».`,
    r`**Étape 1 — Utiliser $|X|\ge r$.**
Pour $r=2\ge 0$, $|3x+1|\ge 2$ équivaut à $3x+1\le -2$ ou $3x+1\ge 2$.

**Étape 2 — Résoudre les deux inéquations.**
$3x+1\le -2$ donne $3x\le -3$, soit $x\le -1$. $3x+1\ge 2$ donne $3x\ge 1$, soit $x\ge\dfrac{1}{3}$. L'ensemble est $]-\infty\,;\,-1]\cup[\dfrac{1}{3}\,;\,+\infty[$.

**Étape 3 — Lire la plus petite borne.**
Les deux bornes finies sont $-1$ et $\dfrac{1}{3}$ ; la plus petite est $-1$.

> **Conclusion.** La plus petite borne est $\boxed{-1}$.`,
    r`**Étape 1 — Utiliser $|X|\le r$.**
Pour $r=5\ge 0$, $|2x-3|\le 5$ équivaut à $-5\le 2x-3\le 5$.

**Étape 2 — Isoler $x$.**
On ajoute $3$ : $-2\le 2x\le 8$. On divise par $2>0$ : $-1\le x\le 4$. L'ensemble est $[-1\,;\,4]$.

**Étape 3 — Choisir le bon intervalle.**
Les inégalités sont larges, donc les crochets sont fermés en $-1$ et en $4$. B exclut les bornes à tort, C et D sont faux. Seule A est exacte.

> **Conclusion.** La bonne réponse est la proposition A : « $[-1\,;\,4]$ ».`,
    r`**Étape 1 — Utiliser $|X|\le r$.**
$|2x+1|\le 7$ équivaut à $-7\le 2x+1\le 7$.

**Étape 2 — Isoler $x$.**
On retranche $1$ : $-8\le 2x\le 6$. On divise par $2>0$ : $-4\le x\le 3$. L'ensemble est $[-4\,;\,3]$.

**Étape 3 — Compter les entiers.**
Les entiers de $-4$ à $3$ inclus sont $-4$, $-3$, $-2$, $-1$, $0$, $1$, $2$ et $3$. Il y en a donc $8$. Les deux bornes sont incluses car l'inégalité de départ est large.

> **Conclusion.** Il y a $\boxed{8}$ entiers solutions.`,
    r`**Étape 1 — Utiliser $|A|=|B|$.**
$|x-2|=|x+4|$ équivaut à $x-2=x+4$ ou $x-2=-(x+4)$.

**Étape 2 — Résoudre les deux équations.**
La première donne $-2=4$, ce qui est impossible. La seconde donne $x-2=-x-4$, soit $2x=-2$ et $x=-1$.

**Étape 3 — Vérifier.**
Pour $x=-1$, $|-1-2|=|-3|=3$ et $|-1+4|=|3|=3$. L'équation admet donc une seule solution, $x=-1$.

> **Conclusion.** La réponse est « oui » : l'équation $|x-2|=|x+4|$ admet une seule solution réelle.`,
    r`**Étape 1 — Tester A et B.**
A : $|x|\ge 2$ équivaut à $x\le -2$ ou $x\ge 2$, donc $S=]-\infty\,;\,-2]\cup[2\,;\,+\infty[$ : A convient. B : $|x|\le 2$ donne $[-2\,;\,2]$, le contraire : B ne convient pas.

**Étape 2 — Tester C.**
C : $|-x|=|x|$, donc $|-x|\ge 2 \iff |x|\ge 2$. L'ensemble est le même que celui de A : C convient.

**Étape 3 — Tester D.**
D : $|x-1|\ge 3$ donne $x-1\le -3$ ou $x-1\ge 3$, soit $x\le -2$ ou $x\ge 4$. L'ensemble est $]-\infty\,;\,-2]\cup[4\,;\,+\infty[$, différent : D ne convient pas. Les bonnes réponses sont A et C.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $|x|\ge 2$ » et la proposition C : « $|-x|\ge 2$ ».`,
    r`**Étape 1 — Utiliser $|A|=|B|$.**
$|x-1|=|2x+3|$ équivaut à $x-1=2x+3$ ou $x-1=-(2x+3)$.

**Étape 2 — Résoudre les deux équations.**
La première donne $x-1=2x+3$, soit $x=-4$. La seconde donne $x-1=-2x-3$, soit $3x=-2$ et $x=-\dfrac{2}{3}$.

**Étape 3 — Choisir la plus grande solution.**
Les solutions sont $-4$ et $-\dfrac{2}{3}$. Comme $-\dfrac{2}{3}>-4$, la plus grande est $-\dfrac{2}{3}$. Vérification : $\left|-\dfrac{5}{3}\right|=\left|\dfrac{5}{3}\right|$.

> **Conclusion.** La plus grande solution est $\boxed{-2/3}$.`,
  ],
  "2nde-equations-p11-s7": [
    r`**Étape 1 — Découper $\mathbb{R}$ selon les zéros.**
Les expressions $x$ et $x-2$ s'annulent en $0$ et $2$. On étudie donc les intervalles $]-\infty\,;\,0[$, $[0\,;\,2]$ et $]2\,;\,+\infty[$.

**Étape 2 — Résoudre sur chaque intervalle.**
Sur $]-\infty\,;\,0[$ : $-x+(2-x)=2$, donc $x=0$, exclu. Sur $[0\,;\,2]$ : $x+(2-x)=2$ est toujours vrai. Sur $]2\,;\,+\infty[$ : $x+(x-2)=2$, donc $x=2$, exclu.

**Étape 3 — Réunir et éliminer les autres propositions.**
L'ensemble des solutions est tout l'intervalle $[0\,;\,2]$. A oublie les réels intermédiaires, C exclut les bornes à tort, D est faux. Seule B est exacte.

> **Conclusion.** La bonne réponse est la proposition B : « $S=[0\,;\,2]$ ».`,
    r`**Étape 1 — Découper $\mathbb{R}$.**
Les zéros de $x$ et $x-1$ sont $0$ et $1$. Sur $[0\,;\,1]$, on a $|x|=x$ et $|x-1|=1-x$, donc la somme vaut $x+(1-x)=1$ : tout l'intervalle convient.

**Étape 2 — Vérifier les autres intervalles.**
Pour $x<0$, la somme vaut $1-2x>1$. Pour $x>1$, elle vaut $2x-1>1$. Aucune autre valeur n'est solution. Ainsi $S=[0\,;\,1]$.

**Étape 3 — Calculer la somme des bornes.**
Les bornes sont $0$ et $1$, leur somme vaut $0+1=1$.

> **Conclusion.** La somme des bornes est $\boxed{1}$.`,
    r`**Étape 1 — Calculer chaque membre pour $x=2$.**
On a $|x-1|=|2-1|=|1|=1$ et $|x-3|=|2-3|=|-1|=1$.

**Étape 2 — Comparer.**
Les deux membres valent $1$ lorsque $x=2$. L'égalité $|x-1|=|x-3|$ est donc vérifiée.

**Étape 3 — Interpréter.**
Le réel $2$ est le milieu de $1$ et $3$ : il est à égale distance de $1$ et de $3$. C'est bien la solution de l'équation.

> **Conclusion.** La réponse est « oui » : $x=2$ est solution de l'équation.`,
    r`**Étape 1 — Analyser l'équation.**
L'équation $(m-2)x+3=0$ est de la forme $ax+b=0$ avec $a=m-2$ et $b=3$.

**Étape 2 — Condition d'unicité.**
Elle admet exactement une solution si et seulement si $a\neq 0$, c'est-à-dire $m-2\neq 0$, soit $m\neq 2$.

**Étape 3 — Tester les valeurs proposées.**
Pour $m=0$, $m=3$ et $m=-1$, on a bien $m\neq 2$ : ces valeurs conviennent. Pour $m=2$, l'équation devient $0x+3=0$, soit $3=0$, impossible : elle n'a aucune solution. Les bonnes réponses sont A, C et D.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $m=0$ », la proposition C : « $m=3$ » et la proposition D : « $m=-1$ ».`,
    r`**Étape 1 — Simplifier le membre de gauche.**
$|x-2|+|x-2|=2|x-2|$. L'équation devient $2|x-2|=4$, soit $|x-2|=2$.

**Étape 2 — Résoudre.**
$|x-2|=2$ équivaut à $x-2=2$ ou $x-2=-2$, donc $x=4$ ou $x=0$.

**Étape 3 — Choisir la plus grande solution.**
Les solutions sont $0$ et $4$ ; la plus grande est $4$. Vérification : $|4-2|+|4-2|=2+2=4$. L'autre solution, $0$, est plus petite et ne répond donc pas à la question.

> **Conclusion.** La plus grande solution est $\boxed{4}$.`,
    r`**Étape 1 — Découper $\mathbb{R}$.**
Les zéros de $x+1$ et $x-1$ sont $-1$ et $1$. Sur $[-1\,;\,1]$, on a $|x+1|=x+1$ et $|x-1|=1-x$, donc la somme vaut $(x+1)+(1-x)=2$ : tout l'intervalle convient.

**Étape 2 — Vérifier les autres intervalles.**
Pour $x<-1$, la somme est strictement supérieure à $2$ ; pour $x>1$, elle est aussi strictement supérieure à $2$. Ainsi $S=[-1\,;\,1]$.

**Étape 3 — Éliminer les autres propositions.**
B oublie les réels entre $-1$ et $1$, C exclut les bornes à tort, D est faux. Seule A est exacte.

> **Conclusion.** La bonne réponse est la proposition A : « $[-1\,;\,1]$ ».`,
    r`**Étape 1 — Découper $\mathbb{R}$.**
Les zéros sont $0$ et $1$. Sur $[0\,;\,1]$, la somme vaut $x+(1-x)=1\neq 3$ : aucune solution dans cet intervalle.

**Étape 2 — Résoudre sur les autres intervalles.**
Pour $x<0$ : $|x|+|x-1|=-x+(1-x)=1-2x$. On résout $1-2x=3$, donc $x=-1$, qui est bien inférieur à $0$. Pour $x>1$ : $x+(x-1)=2x-1=3$, donc $x=2$, bien supérieur à $1$.

**Étape 3 — Conclure.**
Les solutions sont $-1$ et $2$ : il y en a exactement $2$.

> **Conclusion.** L'équation admet $\boxed{2}$ solutions réelles.`,
    r`**Étape 1 — Interpréter la somme.**
$|x+2|+|x-3|$ est la somme des distances de $x$ à $-2$ et à $3$. Or la distance entre $-2$ et $3$ vaut $3-(-2)=5$.

**Étape 2 — Utiliser l'inégalité triangulaire.**
Pour tout réel $x$, la somme des distances à $-2$ et à $3$ est au moins égale à la distance entre ces deux points, soit $5$. Elle ne peut donc jamais valoir $1$.

**Étape 3 — Conclure.**
L'équation $|x+2|+|x-3|=1$ n'admet aucune solution réelle.

> **Conclusion.** La réponse est « non » : l'équation n'admet aucune solution réelle.`,
    r`**Étape 1 — Tester A.**
A : $|x|=5$ donne $x=5$ ou $x=-5$, soit exactement deux solutions : A convient.

**Étape 2 — Tester B et C.**
B : $|x-1|+|x-3|=2$. La distance entre $1$ et $3$ vaut $2$, donc tout $x\in[1\,;\,3]$ est solution : il y a une infinité de solutions. B ne convient pas. C : $|x+2|=0$ donne $x=-2$, une seule solution. C ne convient pas.

**Étape 3 — Tester D.**
D : $|2x-1|=5$ donne $2x-1=5$ ou $2x-1=-5$, donc $x=3$ ou $x=-2$, soit exactement deux solutions : D convient. Les bonnes réponses sont A et D.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $|x|=5$ » et la proposition D : « $|2x-1|=5$ ».`,
    r`**Étape 1 — Factoriser le membre de gauche.**
On remarque $2m-6=2(m-3)$. L'équation devient
$$ (m-3)x+2(m-3)=0 \iff (m-3)(x+2)=0. $$

**Étape 2 — Discuter suivant $m$.**
Si $m\neq 3$, l'équation équivaut à $x+2=0$, donc $x=-2$ : une seule solution. Si $m=3$, l'équation devient $0=0$, vraie pour tout réel $x$ : $S=\mathbb{R}$.

**Étape 3 — Conclure.**
La valeur cherchée est donc $m=3$.

> **Conclusion.** La valeur du paramètre est $\boxed{3}$.`,
    r`**Étape 1 — Découper $\mathbb{R}$.**
Les zéros de $x-2$ et $x+3$ sont $2$ et $-3$. Sur $[-3\,;\,2]$, on a $|x+3|=x+3$ et $|x-2|=2-x$, donc la somme vaut $(x+3)+(2-x)=5$ : tout l'intervalle convient.

**Étape 2 — Vérifier les autres intervalles.**
Pour $x<-3$, la somme est strictement supérieure à $5$ ; pour $x>2$, elle est aussi strictement supérieure à $5$. Ainsi $S=[-3\,;\,2]$.

**Étape 3 — Éliminer les autres propositions.**
A oublie les réels entre $-3$ et $2$, B exclut les bornes à tort, D est faux. Seule C est exacte.

> **Conclusion.** La bonne réponse est la proposition C : « $[-3\,;\,2]$ ».`,
    r`**Étape 1 — Découper $\mathbb{R}$.**
Les zéros sont $-1$ et $2$. Sur $[-1\,;\,2]$, la somme vaut $(x+1)+(2-x)=3$, qui n'est pas égal à $5$ : aucune solution dans cet intervalle.

**Étape 2 — Résoudre sur les autres intervalles.**
Pour $x<-1$ : $|x+1|+|x-2|=-(x+1)-(x-2)=-2x+1$. On résout $-2x+1=5$, donc $x=-2$, bien inférieur à $-1$. Pour $x>2$ : $x+1+x-2=2x-1=5$, donc $x=3$, bien supérieur à $2$.

**Étape 3 — Calculer la somme.**
Les solutions sont $-2$ et $3$, leur somme vaut $-2+3=1$.

> **Conclusion.** La somme des solutions est $\boxed{1}$.`,
    r`**Étape 1 — Interpréter la somme.**
$|x|+|x-4|$ est la somme des distances de $x$ à $0$ et à $4$. La distance entre $0$ et $4$ vaut $4$.

**Étape 2 — Utiliser l'inégalité triangulaire.**
Pour tout réel $x$, la somme des distances à $0$ et à $4$ est au moins égale à $4$. Elle ne peut donc jamais être égale à $3$.

**Étape 3 — Conclure.**
L'équation $|x|+|x-4|=3$ n'admet aucune solution réelle.

> **Conclusion.** La réponse est « non » : l'équation n'admet aucune solution réelle.`,
    r`**Étape 1 — Tester A.**
A : $|x-3|\ge 1$ équivaut à $x-3\le -1$ ou $x-3\ge 1$, soit $x\le 2$ ou $x\ge 4$. L'ensemble est $]-\infty\,;\,2]\cup[4\,;\,+\infty[$ : A convient.

**Étape 2 — Tester B et C.**
B : $|x-3|\le 1$ donne $[2\,;\,4]$, différent de l'ensemble demandé : B ne convient pas. C : $|x-3|>1$ donne $]-\infty\,;\,2[\cup]4\,;\,+\infty[$, qui exclut $2$ et $4$ : C ne convient pas.

**Étape 3 — Tester D.**
D : $|2x-6|\ge 2 \iff 2|x-3|\ge 2 \iff |x-3|\ge 1$, ce qui redonne $]-\infty\,;\,2]\cup[4\,;\,+\infty[$ : D convient. Les bonnes réponses sont A et D.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $|x-3|\ge 1$ » et la proposition D : « $|2x-6|\ge 2$ ».`,
    r`**Étape 1 — Découper $\mathbb{R}$.**
Les zéros de $x+1$ et $x-2$ sont $-1$ et $2$. Sur $[-1\,;\,2]$, on a $|x+1|=x+1$ et $|x-2|=2-x$, donc la somme vaut $(x+1)+(2-x)=3$ : tout l'intervalle convient.

**Étape 2 — Vérifier les autres intervalles.**
Pour $x<-1$, la somme est strictement supérieure à $3$ ; pour $x>2$, elle est aussi strictement supérieure à $3$. L'ensemble des solutions est donc $[-1\,;\,2]$.

**Étape 3 — Calculer la longueur.**
La longueur de l'intervalle $[-1\,;\,2]$ vaut $2-(-1)=3$.

> **Conclusion.** La longueur de l'intervalle solution est $\boxed{3}$.`,
    r`**Étape 1 — Analyser l'équation.**
L'équation $(m-1)x+m-3=0$ est de la forme $ax+b=0$ avec $a=m-1$ et $b=m-3$.

**Étape 2 — Condition d'absence de solution.**
D'après le cours, il n'y a aucune solution lorsque $a=0$ et $b\neq 0$. Donc $m-1=0$, soit $m=1$, et il faut vérifier $m-3\neq 0$ : pour $m=1$, $m-3=-2\neq 0$, la condition est bien remplie.

**Étape 3 — Vérifier et éliminer les autres propositions.**
Pour $m=1$, l'équation devient $0x-2=0$, soit $-2=0$, impossible. Pour $m=3$, elle devient $2x=0$, qui a pour solution $0$. Seule D est exacte.

> **Conclusion.** La bonne réponse est la proposition D : « $m=1$ ».`,
    r`**Étape 1 — Découper $\mathbb{R}$.**
Les zéros sont $-2$ et $4$. Sur $[-2\,;\,4]$, la somme vaut $(x+2)+(4-x)=6$, différent de $8$ : aucune solution dans cet intervalle.

**Étape 2 — Résoudre sur les autres intervalles.**
Pour $x<-2$ : $|x+2|+|x-4|=-(x+2)-(x-4)=-2x+2$. On résout $-2x+2=8$, donc $x=-3$, bien inférieur à $-2$. Pour $x>4$ : $x+2+x-4=2x-2=8$, donc $x=5$, bien supérieur à $4$.

**Étape 3 — Conclure.**
Les solutions sont $-3$ et $5$ : il y en a exactement $2$.

> **Conclusion.** L'équation admet $\boxed{2}$ solutions réelles.`,
    r`**Étape 1 — Remplacer $m$ par $2$.**
L'inéquation $(m-2)x+1>0$ devient $(2-2)x+1>0$, c'est-à-dire $0x+1>0$, soit $1>0$.

**Étape 2 — Analyser l'inégalité obtenue.**
L'inégalité $1>0$ est vraie pour tout réel $x$. Le coefficient de $x$ est nul, mais le membre de gauche reste strictement positif.

**Étape 3 — Conclure.**
Tout réel est solution : l'ensemble des solutions est $\mathbb{R}$.

> **Conclusion.** La réponse est « oui » : pour $m=2$, l'ensemble des solutions est $\mathbb{R}$.`,
    r`**Étape 1 — Examiner A et B.**
A : $[-1\,;\,2]$ contient la valeur $2$ avec un crochet fermé. Or $2$ est une valeur interdite, donc cet ensemble est impossible : A n'est pas cohérent. B : $]-\infty\,;\,2[\cup]2\,;\,+\infty[$ exclut $2$ avec des crochets ouverts : B est cohérent.

**Étape 2 — Examiner C.**
C : $[2\,;\,+\infty[$ contient $2$ avec un crochet fermé, ce qui est interdit pour une valeur interdite : C n'est pas cohérent.

**Étape 3 — Examiner D.**
D : $]2\,;\,5]$ exclut $2$ avec un crochet ouvert et inclut $5$ avec un crochet fermé : c'est possible. Les ensembles cohérents sont B et D.

> **Conclusion.** Les bonnes réponses sont la proposition B : « $]-\infty\,;\,2[\cup]2\,;\,+\infty[$ » et la proposition D : « $]2\,;\,5]$ ».`,
    r`**Étape 1 — Découper $\mathbb{R}$ selon les zéros.**
$2x-1$ s'annule en $x=\dfrac{1}{2}$ et $x+2$ s'annule en $x=-2$. On étudie donc $]-\infty\,;\,-2[$, $[-2\,;\,\dfrac{1}{2}]$ et $]\dfrac{1}{2}\,;\,+\infty[$.

**Étape 2 — Résoudre sur chaque intervalle.**
Sur $]-\infty\,;\,-2[$ : $(1-2x)+(-x-2)=5$, soit $-3x-1=5$ et $x=-2$, exclu. Sur $[-2\,;\,\dfrac{1}{2}]$ : $(1-2x)+(x+2)=5$, soit $3-x=5$ et $x=-2$, valable. Sur $]\dfrac{1}{2}\,;\,+\infty[$ : $(2x-1)+(x+2)=5$, soit $3x+1=5$ et $x=\dfrac{4}{3}$, valable.

**Étape 3 — Choisir la plus grande solution.**
Les solutions sont $-2$ et $\dfrac{4}{3}$ ; la plus grande est $\dfrac{4}{3}$.

> **Conclusion.** La plus grande solution est $\boxed{4/3}$.`,
  ],
};
