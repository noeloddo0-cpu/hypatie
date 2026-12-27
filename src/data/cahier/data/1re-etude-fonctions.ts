import type { CahierExerciseInput } from "../types";

/** Cahier d'entraînement — 1re-etude-fonctions (Étude des fonctions). Fichier généré : ne pas modifier à la main. */
const r = String.raw;

export const bank: Record<string, CahierExerciseInput[]> = {
  "1re-etude-fonctions-p0-s0": [
    { title: r`Signe de la dérivée et sens de variation`, prompt: r`Soit $f$ une fonction dérivable sur un intervalle $I$. Si $f'(x) > 0$ pour tout $x \in I$, alors :`, type: "qcm", options: [r`$f$ est croissante sur $I$.`, r`$f$ est décroissante sur $I$.`, r`$f$ est constante sur $I$.`, r`$f$ est négative sur $I$.`], answer: { type: "qcm", correct: [0] }, difficulty: 1 },
    { title: r`Abscisse du minimum d'une parabole`, prompt: r`Soit $f$ la fonction définie sur $\mathbb{R}$ par $f(x) = x^2 - 6x + 1$. En quelle valeur la fonction $f$ admet-elle son minimum ?`, type: "numeric", answer: { type: "numeric", value: 3 }, difficulty: 1 },
    { title: r`Expression de la dérivée d'un trinôme`, prompt: r`Soit $f$ la fonction définie sur $\mathbb{R}$ par $f(x) = x^2 - 4x + 1$. Donner l'expression de sa fonction dérivée $f'(x)$.`, type: "expression", answer: { type: "expression", expected: "2*x-4", variable: "x" }, difficulty: 1 },
    { title: r`Nature d'un extremum`, prompt: r`Soit $f$ la fonction définie sur $\mathbb{R}$ par $f(x) = -2x^2 + 8x$. La fonction $f$ admet-elle un maximum ou un minimum en $x = 2$ ? Répondre par « maximum » ou « minimum ».`, type: "short", answer: { type: "short", accepted: ["maximum"] }, difficulty: 1 },
    { title: r`Lien entre la dérivée et les variations`, prompt: r`Parmi les propositions suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`Si $f'(x) > 0$ pour tout $x \in I$, alors $f$ est strictement croissante sur $I$.`, r`Si $f'(x) \le 0$ pour tout $x \in I$, alors $f$ est décroissante sur $I$.`, r`Si $f$ est croissante et dérivable sur $I$, alors $f'(x) \ge 0$ pour tout $x \in I$.`, r`Si $f'(a) = 0$, alors $f$ admet un extremum en $a$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 2 },
    { title: r`Lire un tableau de signes de $f'$`, prompt: r`Soit $f$ une fonction dérivable sur $[-2\,;\,4]$ telle que $f'(x) < 0$ sur $[-2\,;\,1[$, $f'(1) = 0$ et $f'(x) > 0$ sur $]1\,;\,4]$. Alors :`, type: "qcm", options: [r`$f$ admet un maximum en $1$.`, r`$f$ admet un minimum en $1$.`, r`$f$ est croissante sur $[-2\,;\,4]$.`, r`$f$ est constante sur $[-2\,;\,4]$.`], answer: { type: "qcm", correct: [1] }, difficulty: 2 },
    { title: r`Valeur d'un minimum local`, prompt: r`Soit $f$ la fonction définie sur $\mathbb{R}$ par $f(x) = x^3 - 3x$. Quelle est la valeur du minimum local de $f$ ?`, type: "numeric", answer: { type: "numeric", value: -2 }, difficulty: 2 },
    { title: r`Dérivée nulle sans extremum`, prompt: r`Soit $f$ la fonction définie sur $\mathbb{R}$ par $f(x) = x^3$. On a $f'(0) = 0$. La fonction $f$ admet-elle un extremum en $0$ ? Répondre par « oui » ou « non ».`, type: "short", answer: { type: "short", accepted: ["non"] }, difficulty: 2 },
    { title: r`Variations déduites du signe d'un trinôme`, prompt: r`Soit $f$ une fonction dérivable sur $\mathbb{R}$ telle que $f'(x) = x^2 - 1$. Parmi les propositions suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`$f$ est croissante sur $]-\infty\,;\,-1]$.`, r`$f$ est décroissante sur $[-1\,;\,1]$.`, r`$f$ est croissante sur $[1\,;\,+\infty[$.`, r`$f'(0) = 1$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 3 },
    { title: r`Nombre de solutions d'une équation du second degré`, prompt: r`Soit $f$ la fonction définie sur $\mathbb{R}$ par $f(x) = x^2 - 6x + 5$. Combien l'équation $f(x) = 0$ admet-elle de solutions ?`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 3 },
    { title: r`Minimum de $x + \dfrac{4}{x}$ sur $]0\,;\,+\infty[$`, prompt: r`Soit $f$ la fonction définie sur $]0\,;\,+\infty[$ par $f(x) = x + \dfrac{4}{x}$. Alors :`, type: "qcm", options: [r`$f$ admet un minimum égal à $4$ en $x = 2$.`, r`$f$ admet un maximum égal à $4$ en $x = 2$.`, r`$f$ admet un minimum égal à $2$ en $x = 4$.`, r`$f$ n'admet pas d'extremum sur $]0\,;\,+\infty[$.`], answer: { type: "qcm", correct: [0] }, difficulty: 3 },
    { title: r`Maximum d'un polynôme sur un segment`, prompt: r`Soit $f$ la fonction définie sur $\mathbb{R}$ par $f(x) = x^3 - 12x$. Quel est le maximum de $f(x)$ pour $x \in [-3\,;\,3]$ ?`, type: "numeric", answer: { type: "numeric", value: 16 }, difficulty: 3 },
    { title: r`Dérivée d'un quotient`, prompt: r`Soit $f$ la fonction définie sur $\mathbb{R}$ par $f(x) = \dfrac{x}{x^2+1}$. Donner l'expression de sa fonction dérivée $f'(x)$.`, type: "expression", answer: { type: "expression", expected: "(1-x^2)/(x^2+1)^2", variable: "x" }, difficulty: 4 },
    { title: r`Signe du minimum d'un trinôme`, prompt: r`Soit $f$ la fonction définie sur $\mathbb{R}$ par $f(x) = x^2 - 2x + 3$. Le tableau de variations de $f$ montre qu'elle admet un minimum en $x = 1$. Ce minimum est-il strictement positif ? Répondre par « oui » ou « non ».`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 4 },
    { title: r`Lecture d'un tableau de variations`, prompt: r`Soit $f$ une fonction croissante sur $[-2\,;\,1]$ et décroissante sur $[1\,;\,4]$, avec $f(-2) = -1$, $f(1) = 5$ et $f(4) = 0$. Parmi les propositions suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`Le maximum de $f$ sur $[-2\,;\,4]$ est $5$.`, r`Pour tout $x \in [-2\,;\,4]$, on a $f(x) \ge -1$.`, r`L'équation $f(x) = 5$ admet une unique solution sur $[-2\,;\,4]$.`, r`L'équation $f(x) = -2$ admet une solution dans $[-2\,;\,4]$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 4 },
    { title: r`Nombre de solutions de $x^3 - 3x + 1 = 0$`, prompt: r`Soit $f$ la fonction définie sur $\mathbb{R}$ par $f(x) = x^3 - 3x + 1$. Combien l'équation $f(x) = 0$ admet-elle de solutions dans $\mathbb{R}$ ?`, type: "qcm", options: [r`$1$`, r`$2$`, r`$3$`, r`$4$`], answer: { type: "qcm", correct: [2] }, difficulty: 4 },
    { title: r`Encadrer la seconde solution de $x + \dfrac{1}{x} = 3$`, prompt: r`Soit $f$ la fonction définie sur $]0\,;\,+\infty[$ par $f(x) = x + \dfrac{1}{x}$. L'équation $f(x) = 3$ admet deux solutions : l'une vaut $\dfrac{3-\sqrt{5}}{2}$, l'autre est supérieure à $1$. Donner la valeur approchée de cette seconde solution arrondie à $10^{-2}$ près.`, type: "numeric", answer: { type: "numeric", value: 2.62, tolerance: 0.01 }, difficulty: 5 },
    { title: r`Dérivée factorisée d'un produit`, prompt: r`Soit $f$ la fonction définie sur $\mathbb{R}$ par $f(x) = (x-2)^2(x+1)$. Donner l'expression factorisée de sa fonction dérivée $f'(x)$.`, type: "expression", answer: { type: "expression", expected: "3*x*(x-2)", variable: "x" }, difficulty: 5 },
    { title: r`Signe du minimum de $x^4 - 4x$`, prompt: r`Soit $f$ la fonction définie sur $\mathbb{R}$ par $f(x) = x^4 - 4x$. Après avoir déterminé le minimum de $f$ sur $\mathbb{R}$, préciser si ce minimum est strictement négatif. Répondre par « oui » ou « non ».`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 6 },
    { title: r`Signe d'un polynôme de degré $3$`, prompt: r`Soit $f$ la fonction définie sur $\mathbb{R}$ par $f(x) = x^3 - 3x + 1$. On admet que l'équation $f(x) = 0$ admet trois solutions réelles, notées $\alpha < \beta < \gamma$. Parmi les propositions suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`Sur $]-\infty\,;\,\alpha[$, on a $f(x) < 0$.`, r`Sur $]\alpha\,;\,\beta[$, on a $f(x) > 0$.`, r`Pour tout $x \ge 1$, on a $f(x) \ge -1$.`, r`L'équation $f(x) = 4$ admet exactement deux solutions dans $\mathbb{R}$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 6 },
  ],
  "1re-etude-fonctions-p1-s0": [
    { title: r`Signe de la dérivée et sens de variation`, prompt: r`Soit $f$ une fonction dérivable sur un intervalle $I$. Si $f'(x)\ge 0$ pour tout $x\in I$, que peut-on affirmer ?`, type: "qcm", options: [r`$f$ est strictement croissante sur $I$.`, r`$f$ est constante sur $I$.`, r`$f$ est croissante sur $I$.`, r`$f$ est décroissante sur $I$.`], answer: { type: "qcm", correct: [2] }, difficulty: 1 },
    { title: r`Annulation de la dérivée de x² - 8x`, prompt: r`Soit $f(x)=x^2-8x$ définie sur $\mathbb{R}$. Résoudre l'équation $f'(x)=0$ : donner la solution.`, type: "numeric", answer: { type: "numeric", value: 4 }, difficulty: 1 },
    { title: r`Dérivée strictement négative`, prompt: r`Vrai ou faux : si $f$ est dérivable sur un intervalle $I$ et si $f'(x)<0$ pour tout $x\in I$, alors $f$ est strictement décroissante sur $I$. Répondre par « vrai » ou « faux ».`, type: "short", answer: { type: "short", accepted: ["vrai"] }, difficulty: 1 },
    { title: r`Fonction de dérivée identiquement nulle`, prompt: r`Soit $f$ une fonction dérivable sur $\mathbb{R}$ telle que $f'(x)=0$ pour tout réel $x$. On sait que $f(-1)=5$. Calculer $f(3)$.`, type: "numeric", answer: { type: "numeric", value: 5 }, difficulty: 1 },
    { title: r`Condition de stricte croissance`, prompt: r`Soit $f$ une fonction dérivable sur un intervalle $I$. Laquelle de ces conditions permet d'affirmer que $f$ est strictement croissante sur $I$ ?`, type: "qcm", options: [r`$f'(x)\ge 0$ pour tout $x\in I$.`, r`$f'(x)=0$ pour tout $x\in I$.`, r`$f'(x)\le 0$ pour tout $x\in I$.`, r`$f'(x)\ge 0$ sur $I$ et $f'$ ne s'annule qu'en des points isolés de $I$.`], answer: { type: "qcm", correct: [3] }, difficulty: 2 },
    { title: r`Plus grande solution de f'(x) = 0`, prompt: r`Soit $f(x)=x^3-9x^2+1$ définie sur $\mathbb{R}$. L'équation $f'(x)=0$ admet deux solutions. Donner la plus grande.`, type: "numeric", answer: { type: "numeric", value: 6 }, difficulty: 2 },
    { title: r`Variations de x² - 10x + 3`, prompt: r`Soit $f(x)=x^2-10x+3$ définie sur $\mathbb{R}$. Laquelle de ces descriptions correspond aux variations de $f$ ?`, type: "qcm", options: [r`$f$ est strictement décroissante sur $]-\infty\,;\,5]$ et strictement croissante sur $[5\,;\,+\infty[$.`, r`$f$ est strictement croissante sur $]-\infty\,;\,5]$ et strictement décroissante sur $[5\,;\,+\infty[$.`, r`$f$ est strictement croissante sur $\mathbb{R}$ tout entier.`, r`$f$ est strictement décroissante sur $\mathbb{R}$ tout entier.`], answer: { type: "qcm", correct: [0] }, difficulty: 2 },
    { title: r`Dérivée nulle et fonction constante`, prompt: r`Vrai ou faux : si $f$ est dérivable sur un intervalle $I$ et si $f'(x)=0$ pour tout $x\in I$, alors $f$ est constante sur $I$. Répondre par « vrai » ou « faux ».`, type: "short", answer: { type: "short", accepted: ["vrai"] }, difficulty: 2 },
    { title: r`Fonctions croissantes sur R`, prompt: r`Parmi les fonctions suivantes, lesquelles sont croissantes sur $\mathbb{R}$ ? Cocher toutes les bonnes réponses.`, type: "multi", options: [r`$x \mapsto 2x^3+3x$`, r`$x \mapsto x^3-3x$`, r`$x \mapsto x^3+3x^2+3x$`, r`$x \mapsto -x^3$`], answer: { type: "multi", correct: [0, 2] }, difficulty: 3 },
    { title: r`Dérivée d'un cube en 1`, prompt: r`Soit $f(x)=x^3-3x^2$ définie sur $\mathbb{R}$. On sait que $f$ est décroissante sur $[0\,;\,2]$. Calculer $f'(1)$.`, type: "numeric", answer: { type: "numeric", value: -3 }, difficulty: 3 },
    { title: r`Plus petit paramètre pour une fonction croissante`, prompt: r`Soit $a$ un réel et $f(x)=x^3+ax^2+12x+5$. Déterminer la plus petite valeur de $a$ telle que $f$ soit croissante sur $\mathbb{R}$.`, type: "numeric", answer: { type: "numeric", value: -6 }, difficulty: 3 },
    { title: r`Annulation isolée de la dérivée`, prompt: r`Soit $f$ une fonction dérivable sur $\mathbb{R}$ telle que $f'(x)=3(x-2)^2$ pour tout réel $x$. Que peut-on affirmer ?`, type: "qcm", options: [r`$f$ est croissante sur $\mathbb{R}$ mais pas strictement.`, r`$f$ est strictement croissante sur $\mathbb{R}$.`, r`$f$ est strictement décroissante sur $\mathbb{R}$.`, r`$f$ change de sens de variation en $2$.`], answer: { type: "qcm", correct: [1] }, difficulty: 3 },
    { title: r`Vraies implications du théorème`, prompt: r`Parmi les affirmations suivantes, lesquelles sont vraies ? Cocher toutes les bonnes réponses.`, type: "multi", options: [r`Si $f'(x)\ge 0$ pour tout $x$ d'un intervalle $I$, alors $f$ est croissante sur $I$.`, r`Si $f'(x)>0$ pour tout $x$ d'un intervalle $I$, alors $f$ est strictement croissante sur $I$.`, r`Si $f$ est strictement croissante sur un intervalle $I$, alors $f'(x)>0$ pour tout $x\in I$.`, r`Si $f'(x)=0$ pour tout $x$ d'un intervalle $I$, alors $f$ est constante sur $I$.`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 4 },
    { title: r`Croissance de x⁵ malgré f'(0) = 0`, prompt: r`Vrai ou faux : la fonction $f(x)=x^5$ est strictement croissante sur $\mathbb{R}$ bien que $f'(0)=0$. Répondre par « vrai » ou « faux ».`, type: "short", answer: { type: "short", accepted: ["vrai"] }, difficulty: 4 },
    { title: r`Annulation sans changement de signe en -2`, prompt: r`Soit $f(x)=x^3+6x^2+12x-3$. Déterminer la valeur de $x$ en laquelle $f'$ s'annule sans changer de signe.`, type: "numeric", answer: { type: "numeric", value: -2 }, difficulty: 4 },
    { title: r`Plus petit paramètre pour une dérivée positive ou nulle`, prompt: r`Soit $m$ un réel et $f(x)=2x^3+3x^2+6mx+1$. Déterminer la plus petite valeur de $m$ telle que $f'(x)\ge 0$ pour tout réel $x$.`, type: "numeric", answer: { type: "numeric", value: 0.25 }, difficulty: 4 },
    { title: r`Vraie affirmation sur le théorème`, prompt: r`Soit $f$ une fonction dérivable sur un intervalle $I$. Laquelle des affirmations suivantes est vraie ?`, type: "qcm", options: [r`Si $f'(x)\ge 0$ sur $I$ et si $f'$ s'annule en un seul point de $I$, alors $f$ est strictement croissante sur $I$.`, r`Si $f'(x)\ge 0$ sur $I$, alors $f$ est strictement croissante sur $I$.`, r`Si $f'(x)=0$ en un point de $I$, alors $f$ est constante sur $I$.`, r`Si $f'(x)\ge 0$ sur $I$, alors $f$ est décroissante sur $I$.`], answer: { type: "qcm", correct: [0] }, difficulty: 5 },
    { title: r`Fonctions strictement croissantes sur R`, prompt: r`Parmi les fonctions suivantes, lesquelles sont strictement croissantes sur $\mathbb{R}$ ? Cocher toutes les bonnes réponses.`, type: "multi", options: [r`$x \mapsto x^5$`, r`$x \mapsto x^4$`, r`$x \mapsto x^3+x^2+x$`, r`$x \mapsto x^3-x^2$`], answer: { type: "multi", correct: [0, 2] }, difficulty: 5 },
    { title: r`Expression de la dérivée de x³ - 6x² + 5x - 2`, prompt: r`Soit $f(x)=x^3-6x^2+5x-2$. Donner l'expression de $f'(x)$ en fonction de $x$.`, type: "expression", answer: { type: "expression", expected: "3*x^2-12*x+5", variable: "x" }, difficulty: 6 },
    { title: r`Dérivée d'un cube translaté en 2`, prompt: r`Soit $f(x)=x^3-3x^2+3x-5$ définie sur $\mathbb{R}$. Calculer $f'(2)$.`, type: "numeric", answer: { type: "numeric", value: 3 }, difficulty: 6 },
  ],
  "1re-etude-fonctions-p1-s1": [
    { title: r`Réciproque partielle du théorème`, prompt: r`Soit $f$ une fonction dérivable et croissante sur un intervalle $I$. Que peut-on affirmer sur $f'$ ?`, type: "qcm", options: [r`$f'(x)\ge 0$ pour tout $x\in I$`, r`$f'(x)>0$ pour tout $x\in I$`, r`$f'(x)\le 0$ pour tout $x\in I$`, r`$f'(x)=0$ pour tout $x\in I$`], answer: { type: "qcm", correct: [0] }, difficulty: 1 },
    { title: r`Dérivée en 0 de x³ - 3x`, prompt: r`Soit $f(x)=x^3-3x$ définie sur $\mathbb{R}$. Cette fonction est décroissante sur $[-1\,;\,1]$. Calculer $f'(0)$.`, type: "numeric", answer: { type: "numeric", value: -3 }, difficulty: 1 },
    { title: r`Stricte croissance et dérivée strictement positive`, prompt: r`Vrai ou faux : si $f$ est dérivable et strictement croissante sur un intervalle $I$, alors $f'(x)>0$ pour tout $x\in I$. Répondre par « vrai » ou « faux ».`, type: "short", answer: { type: "short", accepted: ["faux"] }, difficulty: 1 },
    { title: r`Décroissance de la fonction inverse`, prompt: r`On considère $f(x)=\dfrac{1}{x}$. Sur lequel des ensembles suivants la fonction $f$ est-elle strictement décroissante ?`, type: "qcm", options: [r`sur $]-\infty\,;\,0[\cup]0\,;\,+\infty[$, car $f$ est décroissante sur cette réunion`, r`sur $]-\infty\,;\,0[$ et sur $]0\,;\,+\infty[$ séparément`, r`sur $]0\,;\,+\infty[$ uniquement`, r`sur $]-\infty\,;\,0[$ uniquement`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Réciproque partielle pour une fonction décroissante`, prompt: r`Vrai ou faux : si $f$ est dérivable et décroissante sur un intervalle $I$, alors $f'(x)\le 0$ pour tout $x\in I$. Répondre par « vrai » ou « faux ».`, type: "short", answer: { type: "short", accepted: ["vrai"] }, difficulty: 2 },
    { title: r`Longueur de l'intervalle de décroissance de x³ - 6x² + 9x`, prompt: r`Soit $f(x)=x^3-6x^2+9x$ définie sur $\mathbb{R}$. Donner la longueur de l'intervalle sur lequel $f$ est décroissante.`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 2 },
    { title: r`La fonction inverse et sa réunion d'intervalles`, prompt: r`On considère $f(x)=\dfrac{1}{x}$. Laquelle des affirmations suivantes est exacte ?`, type: "qcm", options: [r`$f$ est décroissante sur $\mathbb{R}$ tout entier.`, r`$f$ est croissante sur $]-\infty\,;\,0[$ et sur $]0\,;\,+\infty[$.`, r`$f$ est strictement décroissante sur chacun des intervalles $]-\infty\,;\,0[$ et $]0\,;\,+\infty[$, mais pas sur leur réunion.`, r`$f$ est strictement décroissante sur la réunion $]-\infty\,;\,0[\cup]0\,;\,+\infty[$, car sa dérivée $f'(x)=-\dfrac{1}{x^2}$ est strictement négative sur chacun des deux intervalles.`], answer: { type: "qcm", correct: [2] }, difficulty: 2 },
    { title: r`Dérivée en 2 de x³ - 3x²`, prompt: r`Soit $f(x)=x^3-3x^2$ définie sur $\mathbb{R}$. Cette fonction est décroissante sur $[0\,;\,2]$. Calculer $f'(2)$.`, type: "numeric", answer: { type: "numeric", value: 0 }, difficulty: 2 },
    { title: r`Fonctions croissantes sur un intervalle`, prompt: r`Parmi les fonctions suivantes, lesquelles sont croissantes sur l'intervalle indiqué ? Cocher toutes les bonnes réponses.`, type: "multi", options: [r`$x\mapsto x^2-2x$ sur $[1\,;\,+\infty[$`, r`$x\mapsto -x^2+4x$ sur $[2\,;\,+\infty[$`, r`$x\mapsto x^3-3x$ sur $[0\,;\,2]$`, r`$x\mapsto x+\dfrac{1}{x}$ sur $[1\,;\,+\infty[$`], answer: { type: "multi", correct: [0, 3] }, difficulty: 3 },
    { title: r`Expression de la dérivée de x³ - 4x² + 1`, prompt: r`Soit $f(x)=x^3-4x^2+1$. Donner l'expression de $f'(x)$ en fonction de $x$.`, type: "expression", answer: { type: "expression", expected: "3*x^2-8*x", variable: "x" }, difficulty: 3 },
    { title: r`Longueur de l'intervalle de décroissance de x³ - 3x² - 9x + 5`, prompt: r`Soit $f(x)=x^3-3x^2-9x+5$ définie sur $\mathbb{R}$. Donner la longueur de l'intervalle sur lequel $f$ est décroissante.`, type: "numeric", answer: { type: "numeric", value: 4 }, difficulty: 3 },
    { title: r`Signe du taux d'accroissement`, prompt: r`Dans la démonstration de la réciproque partielle, on considère $a\in I$ et $h\ne 0$ tel que $a+h\in I$. Pourquoi le taux d'accroissement $\dfrac{f(a+h)-f(a)}{h}$ est-il positif ou nul lorsque $f$ est croissante sur $I$ ?`, type: "qcm", options: [r`Parce que $h$ est toujours strictement positif au voisinage de $0$.`, r`Parce que $f$ est dérivable sur $I$, ce qui rend le quotient positif ou nul.`, r`Parce que $f(a+h)-f(a)$ est toujours positif ou nul, même lorsque $h<0$.`, r`Parce que le numérateur et le dénominateur ont le même signe.`], answer: { type: "qcm", correct: [3] }, difficulty: 3 },
    { title: r`Dérivée nulle en un point d'une fonction croissante`, prompt: r`Vrai ou faux : une fonction dérivable et croissante sur un intervalle $I$ peut avoir une dérivée nulle en un point de $I$. Répondre par « vrai » ou « faux ».`, type: "short", answer: { type: "short", accepted: ["vrai"] }, difficulty: 4 },
    { title: r`Bornes de croissance de x³ + 3x² - 9x + 2`, prompt: r`Soit $f(x)=x^3+3x^2-9x+2$ définie sur $\mathbb{R}$. La fonction $f$ est croissante sur $]-\infty\,;\,a]$ et sur $[b\,;\,+\infty[$, où $a<b$. Déterminer $a+b$.`, type: "numeric", answer: { type: "numeric", value: -2 }, difficulty: 4 },
    { title: r`Vraies affirmations sur la réciproque partielle`, prompt: r`Parmi les affirmations suivantes, lesquelles sont vraies ? Cocher toutes les bonnes réponses.`, type: "multi", options: [r`Si $f$ est dérivable et croissante sur un intervalle $I$, alors $f'(x)\ge 0$ pour tout $x\in I$.`, r`Si $f$ est dérivable et strictement croissante sur un intervalle $I$, alors $f'(x)>0$ pour tout $x\in I$.`, r`La fonction $x\mapsto \dfrac{1}{x}$ est strictement décroissante sur chacun des intervalles $]-\infty\,;\,0[$ et $]0\,;\,+\infty[$.`, r`La fonction $x\mapsto \dfrac{1}{x}$ est strictement décroissante sur la réunion $]-\infty\,;\,0[\cup]0\,;\,+\infty[$.`], answer: { type: "multi", correct: [0, 2] }, difficulty: 4 },
    { title: r`Plus petit paramètre pour une croissance sur [2 ; +∞[`, prompt: r`Soit $a$ un réel et $f(x)=x^3-3x^2+ax+1$. Déterminer la plus petite valeur de $a$ telle que $f$ soit croissante sur $[2\,;\,+\infty[$.`, type: "numeric", answer: { type: "numeric", value: 0 }, difficulty: 4 },
    { title: r`Affirmation vraie sur la réciproque partielle`, prompt: r`Soit $f$ une fonction dérivable sur un intervalle $I$. Laquelle des affirmations suivantes est vraie ?`, type: "qcm", options: [r`Si $f$ est croissante sur $I$, alors $f'(x)>0$ pour tout $x\in I$.`, r`Si $f'(x)\ge 0$ pour tout $x\in I$, alors $f$ est strictement croissante sur $I$.`, r`Si $f'(x)\ge 0$ pour tout $x\in I$, alors $f$ est constante sur $I$.`, r`Si $f$ est croissante sur $I$, alors $f'(x)\ge 0$ pour tout $x\in I$.`], answer: { type: "qcm", correct: [3] }, difficulty: 5 },
    { title: r`Synthèse sur la réciproque partielle`, prompt: r`Parmi les affirmations suivantes, lesquelles sont vraies ? Cocher toutes les bonnes réponses.`, type: "multi", options: [r`Si $f$ est dérivable sur $I$ et si $f'(x)\ge 0$ sur $I$, alors $f$ est croissante sur $I$.`, r`Si $f$ est dérivable et croissante sur $I$, alors $f'(x)\ge 0$ sur $I$.`, r`Si $f$ est dérivable et décroissante sur $I$, alors $f'(x)<0$ pour tout $x\in I$.`, r`Si $f'(x)\le 0$ sur $]-\infty\,;\,0[$ et sur $]0\,;\,+\infty[$, alors $f$ est décroissante sur $]-\infty\,;\,0[\cup]0\,;\,+\infty[$.`], answer: { type: "multi", correct: [0, 1] }, difficulty: 5 },
    { title: r`Variation de f entre les bornes de décroissance`, prompt: r`Soit $f(x)=x^3-3x^2+2$ définie sur $\mathbb{R}$. La fonction $f$ est décroissante sur un intervalle $[\alpha\,;\,\beta]$. Calculer $f(\beta)-f(\alpha)$.`, type: "numeric", answer: { type: "numeric", value: -4 }, difficulty: 6 },
    { title: r`Expression de la dérivée de -2x³ + 5x² - 3x + 4`, prompt: r`Soit $f(x)=-2x^3+5x^2-3x+4$. Donner l'expression de $f'(x)$ en fonction de $x$.`, type: "expression", answer: { type: "expression", expected: "-6*x^2+10*x-3", variable: "x" }, difficulty: 6 },
  ],
  "1re-etude-fonctions-p2-s0": [
    { title: r`Définition d'un maximum local`, prompt: r`Soit $f$ définie sur un intervalle $I$ et $a \in I$. Dire que $f(a)$ est un maximum local de $f$ en $a$ signifie :`, type: "qcm", options: [r`il existe un intervalle ouvert $J$ contenant $a$ tel que $f(x) \le f(a)$ pour tout $x \in J \cap I$`, r`pour tout $x \in I$, on a $f(x) \le f(a)$`, r`il existe un intervalle ouvert $J$ contenant $a$ tel que $f(x) \ge f(a)$ pour tout $x \in J \cap I$`, r`$f(a) = 0$`], answer: { type: "qcm", correct: [0] }, difficulty: 1 },
    { title: r`Maximum global lu sur un tableau de variations`, prompt: r`Sur $[-2\,;\,4]$, une fonction $f$ vérifie $f(-2)=1$, $f(0)=5$, $f(2)=2$, $f(4)=3$ ; elle est croissante sur $[-2\,;\,0]$, décroissante sur $[0\,;\,2]$ et croissante sur $[2\,;\,4]$. Quel est le maximum global de $f$ sur $[-2\,;\,4]$ ?`, type: "numeric", answer: { type: "numeric", value: 5 }, difficulty: 1 },
    { title: r`Un extremum global intérieur est-il local ?`, prompt: r`Soit $f$ définie sur un intervalle $I$. Si $f$ admet un extremum global en un point $a$ intérieur à $I$, alors $f$ admet aussi un extremum local en $a$. Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 1 },
    { title: r`Nature d'un extremum`, prompt: r`Pour une fonction $f$, un extremum (local ou global) désigne :`, type: "qcm", options: [r`l'abscisse $x$ où la fonction change de sens`, r`une valeur de $f$`, r`le nombre $0$`, r`le point de la courbe de plus haute ordonnée`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Minimum global d'un trinôme`, prompt: r`Pour tout réel $x$, on pose $f(x) = x^2 - 6x + 5 = (x-3)^2 - 4$. Quel est le minimum global de $f$ sur $\mathbb{R}$ ?`, type: "numeric", answer: { type: "numeric", value: -4 }, difficulty: 2 },
    { title: r`Lire les extrema globaux sur un intervalle`, prompt: r`Sur $[0\,;\,5]$, une fonction $f$ vérifie $f(0)=2$, $f(2)=6$, $f(4)=1$, $f(5)=4$ ; elle est croissante sur $[0\,;\,2]$, décroissante sur $[2\,;\,4]$ et croissante sur $[4\,;\,5]$. Quelle affirmation est vraie ?`, type: "qcm", options: [r`le maximum global de $f$ sur $[0\,;\,5]$ est $6$, atteint en $x=2$`, r`le maximum global de $f$ sur $[0\,;\,5]$ est $4$, atteint en $x=5$`, r`le minimum global de $f$ sur $[0\,;\,5]$ est $1$, atteint en $x=0$`, r`$f$ n'admet pas de minimum global sur $[0\,;\,5]$`], answer: { type: "qcm", correct: [0] }, difficulty: 2 },
    { title: r`Maximum global d'un carré sur un intervalle`, prompt: r`Pour tout réel $x$, on pose $f(x) = x^2$. Quel est le maximum global de $f$ sur l'intervalle $[-1\,;\,2]$ ?`, type: "numeric", answer: { type: "numeric", value: 4 }, difficulty: 2 },
    { title: r`Local, global et bornes de l'intervalle`, prompt: r`Cocher toutes les affirmations vraies.`, type: "multi", options: [r`Tout extremum global atteint en un point intérieur à $I$ est un extremum local.`, r`Tout extremum local est un extremum global.`, r`Un extremum global sur $[a\,;\,b]$ peut être atteint en une borne de l'intervalle.`, r`Une fonction peut admettre plusieurs maxima locaux ayant la même valeur.`], answer: { type: "multi", correct: [0, 2, 3] }, difficulty: 2 },
    { title: r`Minimum global d'une parabole sur un intervalle`, prompt: r`Pour tout réel $x$, on pose $f(x) = -x^2 + 4x$. Quel est le minimum global de $f$ sur l'intervalle $[0\,;\,5]$ ?`, type: "numeric", answer: { type: "numeric", value: -5 }, difficulty: 3 },
    { title: r`Point où le minimum global est atteint`, prompt: r`Pour tout réel $x$, on pose $f(x) = x^2 + 4x + 7$. En quel réel $x$ le minimum global de $f$ sur $\mathbb{R}$ est-il atteint ?`, type: "numeric", answer: { type: "numeric", value: -2 }, difficulty: 3 },
    { title: r`Valeur du maximum local d'un polynôme cubique`, prompt: r`Pour tout réel $x$, on pose $f(x) = x^3 - 3x + 2$. La fonction $f$ admet un maximum local en $x = -1$. Quelle est la valeur de ce maximum local ?`, type: "qcm", options: [r`$4$`, r`$0$`, r`$2$`, r`$-4$`], answer: { type: "qcm", correct: [0] }, difficulty: 3 },
    { title: r`Minimum global d'un polynôme cubique sur un intervalle fermé`, prompt: r`Pour tout réel $x$, on pose $f(x) = x^3 - 3x + 2$. Quel est le minimum global de $f$ sur l'intervalle $[-2\,;\,2]$ ?`, type: "numeric", answer: { type: "numeric", value: 0 }, difficulty: 3 },
    { title: r`Extrema locaux et globaux de $x^3 - 3x + 2$ sur $\mathbb{R}$`, prompt: r`Pour tout réel $x$, on pose $f(x) = x^3 - 3x + 2$. Cocher toutes les affirmations vraies.`, type: "multi", options: [r`$f$ admet un maximum local en $x=-1$, égal à $4$.`, r`$f$ admet un minimum local en $x=1$, égal à $0$.`, r`$f$ admet un maximum global sur $\mathbb{R}$.`, r`$f$ admet un minimum global sur $\mathbb{R}$.`], answer: { type: "multi", correct: [0, 1] }, difficulty: 4 },
    { title: r`Nombre d'extrema locaux de $x^4 - 2x^2$`, prompt: r`Pour tout réel $x$, on pose $f(x) = x^4 - 2x^2$, de dérivée $f'(x) = 4x(x-1)(x+1)$. Combien de points de maximum ou de minimum locaux la fonction $f$ admet-elle sur $\mathbb{R}$ ?`, type: "numeric", answer: { type: "numeric", value: 3 }, difficulty: 4 },
    { title: r`Minimum global de $x + \frac{4}{x}$`, prompt: r`Pour tout réel $x > 0$, on pose $f(x) = x + \frac{4}{x}$. Quel est le minimum global de $f$ sur $]0\,;\,+\infty[$ ?`, type: "numeric", answer: { type: "numeric", value: 4 }, difficulty: 4 },
    { title: r`Maximum global sur un intervalle fermé`, prompt: r`Pour tout réel $x$, on pose $f(x) = x^3 - 3x^2 + 2$. Quelle est la valeur du maximum global de $f$ sur l'intervalle $[0\,;\,3]$ ?`, type: "qcm", options: [r`$-2$`, r`$0$`, r`$2$`, r`$3$`], answer: { type: "qcm", correct: [2] }, difficulty: 4 },
    { title: r`Déterminer un paramètre à partir du minimum global`, prompt: r`Soit $m > 0$. La fonction $f$ définie sur $\mathbb{R}$ par $f(x) = x^2 - 2mx + 3$ admet un minimum global égal à $-1$. Quelle est la valeur de $m$ ?`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 5 },
    { title: r`Local, global et comparaison des valeurs`, prompt: r`Cocher toutes les affirmations vraies.`, type: "multi", options: [r`Si $f$ admet un maximum global sur $I$ atteint en un point $a$ intérieur à $I$, alors $f$ admet un maximum local en $a$.`, r`Si $f$ admet un maximum local en $a$, alors $f$ admet un maximum global sur $I$.`, r`Un extremum global peut être atteint en une borne de l'intervalle.`, r`Un maximum local peut être strictement supérieur au maximum global de $f$ sur $I$.`], answer: { type: "multi", correct: [0, 2] }, difficulty: 5 },
    { title: r`Maximum global de $x + \frac{1}{x}$ sur $[\frac{1}{2}\,;\,2]$`, prompt: r`Pour tout réel $x > 0$, on pose $f(x) = x + \frac{1}{x}$. Quelle affirmation est vraie pour $f$ sur l'intervalle $[\frac{1}{2}\,;\,2]$ ?`, type: "qcm", options: [r`le maximum global est $2$, atteint en $x=1$`, r`le maximum global est $\frac{5}{2}$, atteint en $x=\frac{1}{2}$ et en $x=2$`, r`le maximum global est $\frac{5}{2}$, atteint seulement en $x=2$`, r`$f$ n'admet pas de minimum global sur $[\frac{1}{2}\,;\,2]$`], answer: { type: "qcm", correct: [1] }, difficulty: 6 },
    { title: r`Aire maximale d'un rectangle de périmètre donné`, prompt: r`Un rectangle a un périmètre égal à $20$. Quelle est la plus grande aire possible pour un tel rectangle ?`, type: "numeric", answer: { type: "numeric", value: 25 }, difficulty: 6 },
  ],
  "1re-etude-fonctions-p2-s1": [
    { title: r`Énoncé de la condition nécessaire`, prompt: r`Soit $f$ dérivable sur un intervalle ouvert contenant $a$. Si $f$ admet un extremum local en $a$, alors :`, type: "qcm", options: [r`$f'(a) = 0$`, r`$f(a) = 0$`, r`$f'(a) > 0$`, r`$f'(a) \ne 0$`], answer: { type: "qcm", correct: [0] }, difficulty: 1 },
    { title: r`Résoudre $f'(a)=0$ pour un trinôme`, prompt: r`Pour tout réel $x$, on pose $f(x) = x^2 - 4x$. Quel réel $a$ vérifie $f'(a) = 0$ ?`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 1 },
    { title: r`Contraposée de la condition nécessaire`, prompt: r`Soit $f$ dérivable sur un intervalle ouvert contenant $a$. Si $f'(a) \ne 0$, la fonction $f$ peut-elle admettre un extremum local en $a$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["non"] }, difficulty: 1 },
    { title: r`Calculer $f'(2)$`, prompt: r`Pour tout réel $x$, on pose $f(x) = x^3 - 6x$. Que vaut $f'(2)$ ?`, type: "qcm", options: [r`$0$`, r`$12$`, r`$6$`, r`$18$`], answer: { type: "qcm", correct: [2] }, difficulty: 1 },
    { title: r`Abscisse où la dérivée s'annule`, prompt: r`Pour tout réel $x$, on pose $f(x) = x^2 + 2x + 3$. En quel réel $a$ a-t-on $f'(a) = 0$ ?`, type: "numeric", answer: { type: "numeric", value: -1 }, difficulty: 2 },
    { title: r`Abscisses candidates pour un polynôme cubique`, prompt: r`Pour tout réel $x$, on pose $f(x) = x^3 - 12x$. L'ensemble des réels $a$ tels que $f'(a) = 0$ est :`, type: "qcm", options: [r`$\{0\}$`, r`$\{-4\,;\,4\}$`, r`$\{-2\,;\,2\}$`, r`$\{2\}$`], answer: { type: "qcm", correct: [2] }, difficulty: 2 },
    { title: r`Somme des abscisses où $f'$ s'annule`, prompt: r`Pour tout réel $x$, on pose $f(x) = x^3 - 3x^2$. Quelle est la somme des réels $a$ tels que $f'(a) = 0$ ?`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 2 },
    { title: r`Condition nécessaire et contraposée`, prompt: r`Soit $f$ dérivable sur un intervalle ouvert contenant $a$. Cocher toutes les affirmations vraies.`, type: "multi", options: [r`Si $f$ admet un extremum local en $a$, alors $f'(a) = 0$.`, r`Si $f'(a) = 0$, alors $f$ admet nécessairement un extremum local en $a$.`, r`Si $f'(a) \ne 0$, alors $f$ n'admet pas d'extremum local en $a$.`, r`Si $f$ admet un extremum local en $a$, alors $f(a) = 0$.`], answer: { type: "multi", correct: [0, 2] }, difficulty: 2 },
    { title: r`Dérivée d'un quotient simple`, prompt: r`Pour tout réel $x \ne 0$, on pose $f(x) = x + \frac{1}{x}$. Quel réel $a > 0$ vérifie $f'(a) = 0$ ?`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 3 },
    { title: r`Aucune annulation de la dérivée`, prompt: r`Pour tout réel $x$, on pose $f(x) = x^3 + 3x$. Que peut-on affirmer ?`, type: "qcm", options: [r`$f$ admet un extremum local en $x = 0$`, r`$f$ n'admet aucun extremum local sur $\mathbb{R}$`, r`$f$ admet un maximum local en $x = 0$`, r`$f'(0) = 0$`], answer: { type: "qcm", correct: [1] }, difficulty: 3 },
    { title: r`Déterminer un coefficient avec la condition nécessaire`, prompt: r`Soit $b$ un réel. La fonction $f$ définie sur $\mathbb{R}$ par $f(x) = x^3 + bx$ admet un extremum local en $x = 2$. Quelle est la valeur de $b$ ?`, type: "numeric", answer: { type: "numeric", value: -12 }, difficulty: 3 },
    { title: r`Interpréter $f'(1)=0$ et $f'(2)=5$`, prompt: r`Soit $f$ dérivable sur $\mathbb{R}$. On sait que $f'(1) = 0$ et $f'(2) = 5$. Que peut-on affirmer ?`, type: "qcm", options: [r`$f$ admet un extremum local en $1$`, r`$f$ admet un extremum local en $2$`, r`$f$ admet peut-être un extremum local en $1$, mais certainement pas en $2$`, r`$f$ n'admet aucun extremum local sur $\mathbb{R}$`], answer: { type: "qcm", correct: [2] }, difficulty: 3 },
    { title: r`Condition nécessaire pour $x + \frac{1}{x}$`, prompt: r`Pour tout réel $x > 0$, on pose $f(x) = \frac{x}{2} + \frac{1}{x}$. Si $f$ admet un extremum local en un réel $a > 0$, alors $f'(a) = 0$. Quelle est la valeur de $a^2$ ?`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 4 },
    { title: r`Signe des taux d'accroissement dans la démonstration`, prompt: r`Dans la démonstration du théorème, on suppose que $f$ admet un maximum local en $a$. Cocher toutes les affirmations vraies.`, type: "multi", options: [r`Pour $h > 0$ assez petit, on a $\frac{f(a+h)-f(a)}{h} \le 0$.`, r`Pour $h < 0$ assez petit, on a $\frac{f(a+h)-f(a)}{h} \ge 0$.`, r`En faisant tendre $h$ vers $0$ par valeurs positives on obtient $f'(a) \le 0$, et par valeurs négatives $f'(a) \ge 0$, donc $f'(a) = 0$.`, r`La démonstration suppose que $f(a+h) \le f(a)$ pour tout réel $h$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 4 },
    { title: r`Retrouver un coefficient constant`, prompt: r`La fonction $f$ définie sur $\mathbb{R}$ par $f(x) = x^2 + bx + c$ admet un extremum local en $x = -2$ et vérifie $f(-2) = 7$. Quelle est la valeur de $c$ ?`, type: "numeric", answer: { type: "numeric", value: 11 }, difficulty: 4 },
    { title: r`Paramètre et nature de l'extremum`, prompt: r`Soit $m$ un réel. La fonction $f(x) = x^3 - 3mx + 2$ admet un extremum local en $x = 2$. Quelle proposition est vraie ?`, type: "qcm", options: [r`$m=4$ et $f$ admet un maximum local en $2$`, r`$m=4$ et $f$ admet un minimum local en $2$`, r`$m=-4$ et $f$ admet un minimum local en $2$`, r`$m=12$ et $f$ admet un maximum local en $2$`], answer: { type: "qcm", correct: [1] }, difficulty: 4 },
    { title: r`Deux extrema locaux imposés`, prompt: r`La fonction $f$ définie sur $\mathbb{R}$ par $f(x) = x^3 + ax^2 + bx + 1$ admet un extremum local en $x = 1$ et en $x = 3$. Quelle est la valeur de $a + b$ ?`, type: "numeric", answer: { type: "numeric", value: 3 }, difficulty: 5 },
    { title: r`Tangente horizontale et extremum local`, prompt: r`Soit $f$ dérivable sur un intervalle ouvert $I$ et $a \in I$. Cocher toutes les affirmations vraies.`, type: "multi", options: [r`Si $f$ admet un extremum local en $a$, alors la tangente à la courbe de $f$ en $a$ est horizontale.`, r`Si $f'(a) = 0$, la tangente en $a$ est horizontale, mais $f$ n'admet pas forcément d'extremum local en $a$.`, r`Si la tangente en $a$ est horizontale, alors $f$ admet un extremum local en $a$.`, r`Si $f'(a) \ne 0$, la tangente en $a$ n'est pas horizontale et $f$ n'admet pas d'extremum local en $a$.`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 5 },
    { title: r`Condition nécessaire pour $x + \frac{3}{x}$`, prompt: r`Pour tout réel $x > 0$, on pose $f(x) = x + \frac{3}{x}$. On sait que $f$ admet un extremum local en un réel $a > 0$. Que vaut $a^2$ ?`, type: "numeric", answer: { type: "numeric", value: 3 }, difficulty: 6 },
    { title: r`Extrema locaux d'un polynôme cubique`, prompt: r`Pour tout réel $x$, on pose $f(x) = x^3 + 3x^2 - 9x$. Quelle proposition décrit les extrema locaux de $f$ ?`, type: "qcm", options: [r`maximum local en $-3$ (valeur $27$) et minimum local en $1$ (valeur $-5$)`, r`maximum local en $1$ (valeur $-5$) et minimum local en $-3$ (valeur $27$)`, r`maximum local en $0$ (valeur $0$) et minimum local en $1$ (valeur $-5$)`, r`maximum local en $1$ (valeur $27$) et minimum local en $-3$ (valeur $-5$)`], answer: { type: "qcm", correct: [0] }, difficulty: 6 },
  ],
  "1re-etude-fonctions-p2-s2": [
    { title: r`Signe de la dérivée et nature de l'extremum`, prompt: r`Soit $f$ dérivable sur un intervalle ouvert contenant $a$. On suppose $f'(a)=0$ et que $f'$ change de signe en $a$. Quelle proposition est vraie ?`, type: "qcm", options: [r`si $f'$ passe de $+$ à $-$ en $a$, $f$ admet un maximum local en $a$`, r`si $f'$ passe de $+$ à $-$ en $a$, $f$ admet un minimum local en $a$`, r`si $f'$ passe de $-$ à $+$ en $a$, $f$ admet un maximum local en $a$`, r`$f$ admet toujours un maximum local en $a$`], answer: { type: "qcm", correct: [0] }, difficulty: 1 },
    { title: r`Nature de l'extremum pour un signe $+$ puis $-$`, prompt: r`Soit $f$ dérivable au voisinage de $a$, avec $f'(x) > 0$ pour $x < a$ et $f'(x) < 0$ pour $x > a$ assez proches de $a$. La fonction $f$ admet en $a$ :`, type: "qcm", options: [r`un minimum local`, r`ni un maximum ni un minimum local`, r`un maximum local`, r`on ne peut pas savoir`], answer: { type: "qcm", correct: [2] }, difficulty: 1 },
    { title: r`Nature de l'extremum pour un signe $-$ puis $+$`, prompt: r`Soit $f$ dérivable au voisinage de $a$. On sait que $f'$ s'annule en $a$ en passant de $-$ à $+$. La fonction $f$ admet en $a$ un extremum local : s'agit-il d'un maximum ou d'un minimum ?`, type: "short", answer: { type: "short", accepted: ["minimum"] }, difficulty: 1 },
    { title: r`Valeur du minimum local d'un trinôme`, prompt: r`Pour tout réel $x$, on pose $f(x) = x^2 - 6x + 1$. La dérivée $f'(x) = 2x - 6$ s'annule en $x = 3$ en passant de $-$ à $+$. Quelle est la valeur du minimum local de $f$ en $3$ ?`, type: "numeric", answer: { type: "numeric", value: -8 }, difficulty: 1 },
    { title: r`Valeur du maximum local d'un trinôme`, prompt: r`Pour tout réel $x$, on pose $f(x) = -x^2 + 4x + 5$. La dérivée $f'(x) = -2x + 4$ s'annule en $x = 2$ en passant de $+$ à $-$. Quelle est la valeur du maximum local de $f$ en $2$ ?`, type: "numeric", answer: { type: "numeric", value: 9 }, difficulty: 2 },
    { title: r`Extrema locaux à partir du signe de $f'$`, prompt: r`Pour tout réel $x$, on pose $f(x) = \frac{x^3}{3} - 2x^2 + 3x$. Sa dérivée vérifie $f'(x) = (x-1)(x-3)$. Quelle affirmation est vraie ?`, type: "qcm", options: [r`$f$ admet un maximum local en $1$ et un minimum local en $3$`, r`$f$ admet un minimum local en $1$ et un maximum local en $3$`, r`$f$ admet un maximum local en $1$ et un maximum local en $3$`, r`$f$ n'admet aucun extremum local`], answer: { type: "qcm", correct: [0] }, difficulty: 2 },
    { title: r`Valeur du minimum local d'un polynôme cubique`, prompt: r`Pour tout réel $x$, on pose $f(x) = x^3 - 3x^2 + 1$. Sa dérivée est $f'(x) = 3x(x-2)$. Quelle est la valeur du minimum local de $f$ ?`, type: "numeric", answer: { type: "numeric", value: -3 }, difficulty: 2 },
    { title: r`Changement de signe et condition nécessaire`, prompt: r`Cocher toutes les affirmations vraies.`, type: "multi", options: [r`Si $f'$ s'annule en $a$ en passant de $+$ à $-$, alors $f$ admet un maximum local en $a$.`, r`Si $f'$ s'annule en $a$ en passant de $-$ à $+$, alors $f$ admet un minimum local en $a$.`, r`Si $f'(a)=0$ sans changement de signe de $f'$, alors $f$ admet un extremum local en $a$.`, r`Si $f$ admet un minimum local en $a$ et si $f$ est dérivable sur un intervalle ouvert contenant $a$, alors $f'(a)=0$.`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 2 },
    { title: r`Valeur du maximum local de $x^3 - 12x$`, prompt: r`Pour tout réel $x$, on pose $f(x) = x^3 - 12x$. Sa dérivée est $f'(x) = 3(x-2)(x+2)$. Quelle est la valeur du maximum local de $f$ ?`, type: "numeric", answer: { type: "numeric", value: 16 }, difficulty: 3 },
    { title: r`Lire un tableau de signes de $f'$`, prompt: r`Soit $f$ dérivable sur $\mathbb{R}$. Le signe de $f'(x)$ est : négatif sur $]-\infty\,;\,0[$, positif sur $]0\,;\,2[$, négatif sur $]2\,;\,+\infty[$. Que peut-on conclure pour $f$ ?`, type: "qcm", options: [r`$f$ admet un maximum local en $0$ et un minimum local en $2$`, r`$f$ admet un minimum local en $0$ et un maximum local en $2$`, r`$f$ admet un maximum local en $0$ et un maximum local en $2$`, r`$f$ admet un minimum local en $0$ et un minimum local en $2$`], answer: { type: "qcm", correct: [1] }, difficulty: 3 },
    { title: r`Valeur du minimum local de $x^3 - 3x^2 - 9x + 1$`, prompt: r`Pour tout réel $x$, on pose $f(x) = x^3 - 3x^2 - 9x + 1$. Sa dérivée est $f'(x) = 3(x-3)(x+1)$. Quelle est la valeur du minimum local de $f$ ?`, type: "numeric", answer: { type: "numeric", value: -26 }, difficulty: 3 },
    { title: r`Dérivée nulle sans changement de signe`, prompt: r`Soit $f$ une fonction dérivable sur $\mathbb{R}$ telle que $f'(x) = (x-1)^2$ pour tout réel $x$. Que peut-on affirmer ?`, type: "qcm", options: [r`$f$ admet un minimum local en $1$`, r`$f$ admet un maximum local en $1$`, r`$f$ n'admet pas d'extremum local en $1$`, r`$f$ admet un extremum local en $1$ sans qu'on puisse préciser sa nature`], answer: { type: "qcm", correct: [2] }, difficulty: 3 },
    { title: r`Suffisance, nécessité et contre-exemple`, prompt: r`Cocher toutes les affirmations vraies.`, type: "multi", options: [r`Pour $f(x)=x^3$, $f'(0)=0$ mais $f'$ ne change pas de signe en $0$ ; $f$ n'admet pas d'extremum local en $0$.`, r`Si $f'(a)=0$ et si $f'$ change de signe en $a$, alors $f$ admet un extremum local en $a$.`, r`Si $f'$ s'annule en $a$ sans changer de signe, alors $f$ admet un extremum local en $a$.`, r`Si $f'$ passe de $-$ à $+$ en $a$, alors $f$ admet un minimum local en $a$.`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 4 },
    { title: r`Valeur du maximum local de $x^3 - 6x^2 + 9x$`, prompt: r`Pour tout réel $x$, on pose $f(x) = x^3 - 6x^2 + 9x$. Sa dérivée est $f'(x) = 3(x-1)(x-3)$. Quelle est la valeur du maximum local de $f$ ?`, type: "numeric", answer: { type: "numeric", value: 4 }, difficulty: 4 },
    { title: r`Extremum local de $x + \frac{1}{x}$ sur $]0\,;\,+\infty[$`, prompt: r`Pour tout réel $x > 0$, on pose $f(x) = x + \frac{1}{x}$. Sa dérivée vérifie $f'(x) = \frac{x^2-1}{x^2}$. Que peut-on affirmer ?`, type: "qcm", options: [r`$f$ admet un maximum local en $1$`, r`$f$ admet un minimum local en $1$`, r`$f$ admet un maximum local en $0$`, r`$f$ n'admet pas d'extremum local sur $]0\,;\,+\infty[$`], answer: { type: "qcm", correct: [1] }, difficulty: 4 },
    { title: r`Paramètre pour un extremum local en $1$`, prompt: r`Soit $a$ un réel. La fonction $f(x) = x^3 + ax^2 + x + 1$ admet un extremum local en $x = 1$. Quelle proposition est vraie ?`, type: "qcm", options: [r`$a=-2$ et $f$ admet un minimum local en $1$`, r`$a=-2$ et $f$ admet un maximum local en $1$`, r`$a=-1$ et $f$ admet un minimum local en $1$`, r`$a=2$ et $f$ admet un maximum local en $1$`], answer: { type: "qcm", correct: [0] }, difficulty: 4 },
    { title: r`Valeur du maximum local de $x^4 - 4x^3 + 4x^2$`, prompt: r`Pour tout réel $x$, on pose $f(x) = x^4 - 4x^3 + 4x^2$. Sa dérivée est $f'(x) = 4x(x-1)(x-2)$. Quelle est la valeur du maximum local de $f$ ?`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 5 },
    { title: r`Condition nécessaire et condition suffisante`, prompt: r`Cocher toutes les affirmations vraies.`, type: "multi", options: [r`Si $f$ est dérivable sur un intervalle ouvert contenant $a$, si $f'(a)=0$ et si $f'$ change de signe en $a$, alors $f$ admet un extremum local en $a$.`, r`Si $f$ admet un extremum local en $a$ et si $f$ est dérivable sur un intervalle ouvert contenant $a$, alors $f'(a)=0$.`, r`Si $f'(a)=0$, alors $f'$ change nécessairement de signe en $a$.`, r`Le changement de signe de $f'$ en $a$ donne la nature de l'extremum : $+$ puis $-$ donne un maximum local, $-$ puis $+$ donne un minimum local.`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 5 },
    { title: r`Paramètre pour un minimum local en $x=3$`, prompt: r`Soit $m > 0$. La fonction $f(x) = x + \frac{m}{x}$, définie sur $]0\,;\,+\infty[$, admet un minimum local en $x = 3$. Quelle est la valeur de $m$ ?`, type: "numeric", answer: { type: "numeric", value: 9 }, difficulty: 6 },
    { title: r`Un cube sans extremum local`, prompt: r`Pour tout réel $x$, on pose $f(x) = x^3 - 3x^2 + 3x - 1 = (x-1)^3$. Sa dérivée est $f'(x) = 3(x-1)^2$. Que peut-on affirmer ?`, type: "qcm", options: [r`$f$ admet un maximum local en $1$`, r`$f$ admet un minimum local en $1$`, r`$f$ admet un extremum local en $1$ sans qu'on puisse préciser sa nature`, r`$f$ n'admet aucun extremum local sur $\mathbb{R}$`], answer: { type: "qcm", correct: [3] }, difficulty: 6 },
  ],
  "1re-etude-fonctions-p2-s3": [
    { title: r`La condition $f'(a)=0$ est-elle suffisante ?`, prompt: r`L'égalité $f'(a)=0$ est-elle une condition suffisante pour qu'une fonction $f$ dérivable en $a$ admette un extremum local en $a$ ?`, type: "qcm", options: [r`oui, pour toute fonction dérivable en $a$`, r`non, par exemple $f(x)=x^3$ en $a=0$`, r`oui, à condition que $f$ soit un polynôme`, r`non, sauf si $f(a)=0$`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Nature de $f(x)=x^3$ en $0$`, prompt: r`Pour tout réel $x$, on pose $f(x) = x^3$. Que peut-on affirmer en $x = 0$ ?`, type: "qcm", options: [r`$f$ admet un maximum local en $0$`, r`$f$ admet un minimum local en $0$`, r`$f$ n'admet pas d'extremum local en $0$ : elle est strictement croissante sur $\mathbb{R}$`, r`on ne peut pas conclure`], answer: { type: "qcm", correct: [2] }, difficulty: 1 },
    { title: r`Dérivabilité de la valeur absolue en $0$`, prompt: r`La fonction $f(x) = |x|$ admet un minimum global en $x = 0$. La fonction $f$ est-elle dérivable en $0$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["non"] }, difficulty: 1 },
    { title: r`Dérivée de $x^3$ en $0$`, prompt: r`Pour tout réel $x$, on pose $f(x) = x^3$. Que vaut $f'(0)$ ?`, type: "numeric", answer: { type: "numeric", value: 0 }, difficulty: 1 },
    { title: r`Dérivée à la borne d'un intervalle`, prompt: r`La fonction $f(x) = x$, définie sur $[0\,;\,1]$, atteint son minimum global en $x = 0$. Que vaut $f'(0)$ ?`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 2 },
    { title: r`Le cas de $f(x)=x^5$ en $0$`, prompt: r`Pour tout réel $x$, on pose $f(x) = x^5$. Sa dérivée vérifie $f'(x) = 5x^4$. Quelle affirmation est vraie ?`, type: "qcm", options: [r`$f$ admet un minimum local en $0$`, r`$f$ admet un maximum local en $0$`, r`$f'(0) \ne 0$`, r`$f'(0)=0$ mais $f$ n'admet pas d'extremum local en $0$`], answer: { type: "qcm", correct: [3] }, difficulty: 2 },
    { title: r`Minimum global d'une valeur absolue décalée`, prompt: r`Pour tout réel $x$, on pose $f(x) = |x-2| + 1$. En quel réel $x$ la fonction $f$ atteint-elle son minimum global ?`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 2 },
    { title: r`Condition suffisante, dérivabilité et contre-exemples`, prompt: r`Cocher toutes les affirmations vraies.`, type: "multi", options: [r`Si $f'(a)=0$, alors $f$ admet un extremum local en $a$.`, r`La fonction $f(x)=x^3$ vérifie $f'(0)=0$ mais n'admet pas d'extremum local en $0$.`, r`La fonction $f(x)=|x|$ admet un minimum global en $0$ bien qu'elle ne soit pas dérivable en $0$.`, r`Si $f$ admet un extremum local en $a$ et est dérivable sur un intervalle ouvert contenant $a$, alors $f'(a)=0$.`], answer: { type: "multi", correct: [1, 2, 3] }, difficulty: 2 },
    { title: r`Annulation de la dérivée d'un cube translaté`, prompt: r`Pour tout réel $x$, on pose $f(x) = x^3 - 3x^2 + 3x - 2$. Sa dérivée est $f'(x) = 3(x-1)^2$. En quel réel $f'$ s'annule-t-elle ?`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 3 },
    { title: r`Dérivée en une borne de l'intervalle`, prompt: r`La fonction $f(x) = x$ est définie sur $[0\,;\,1]$. Son minimum global sur cet intervalle est atteint en $x = 0$. Que vaut $f'(0)$ ?`, type: "qcm", options: [r`$0$`, r`$1$`, r`$-1$`, r`$f$ n'est pas dérivable en $0$`], answer: { type: "qcm", correct: [1] }, difficulty: 3 },
    { title: r`Minimum global de $|x|+|x-2|$`, prompt: r`Pour tout réel $x$, on pose $f(x) = |x| + |x-2|$. Quel est le minimum global de $f$ sur $\mathbb{R}$ ?`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 3 },
    { title: r`Pourquoi $f'(a)=0$ ne suffit pas`, prompt: r`Pourquoi l'égalité $f'(a)=0$ n'est-elle pas suffisante pour conclure à un extremum local en $a$ ?`, type: "qcm", options: [r`parce que $f'(0)$ n'existe pas pour $f(x)=x^3$`, r`parce que pour $f(x)=x^3$, $f'(0)=0$ mais $f'$ ne change pas de signe en $0$, et $f$ est strictement croissante`, r`parce que $f(0) \ne 0$ pour $f(x)=x^3$`, r`parce que $f(x)=x^3$ n'est pas dérivable sur $\mathbb{R}$`], answer: { type: "qcm", correct: [1] }, difficulty: 3 },
    { title: r`Annulation sans changement de signe`, prompt: r`Cocher toutes les affirmations vraies.`, type: "multi", options: [r`La fonction $f(x)=x^3$ est strictement croissante sur $\mathbb{R}$ bien que $f'(0)=0$.`, r`Pour $f(x)=x^3$, $f'$ s'annule en $0$ sans changer de signe.`, r`Si $f$ est dérivable au voisinage de $a$, $f'(a)=0$ et $f$ n'admet pas d'extremum local en $a$, alors $f'$ ne change pas de signe en $a$.`, r`La fonction $f(x)=|x|$ est dérivable en $0$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 4 },
    { title: r`Abscisse d'annulation de la dérivée d'un cube`, prompt: r`Pour tout réel $x$, on pose $f(x) = x^3 - 3x^2 + 3x$. Sa dérivée est $f'(x) = 3(x-1)^2$. En quel réel $f'$ s'annule-t-elle ?`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 4 },
    { title: r`Cube translaté sans extremum`, prompt: r`Pour tout réel $x$, on pose $f(x) = x^3 - 3x^2 + 3x + 2 = (x-1)^3 + 3$. Quelle affirmation est vraie ?`, type: "qcm", options: [r`$f$ admet un maximum local en $1$`, r`$f$ admet un minimum local en $1$`, r`$f'(1)=0$ mais $f$ n'admet pas d'extremum local en $1$`, r`$f$ n'est pas dérivable en $1$`], answer: { type: "qcm", correct: [2] }, difficulty: 4 },
    { title: r`Extrema locaux de $x^5-5x^3$`, prompt: r`Pour tout réel $x$, on pose $f(x) = x^5 - 5x^3$. Sa dérivée est $f'(x) = 5x^2(x^2-3)$. Quelle proposition est vraie ?`, type: "qcm", options: [r`$f$ admet un maximum local en $-\sqrt{3}$, un minimum local en $\sqrt{3}$, et aucun extremum local en $0$`, r`$f$ admet un maximum local en $\sqrt{3}$, un minimum local en $-\sqrt{3}$, et un maximum local en $0$`, r`$f$ admet un minimum local en $-\sqrt{3}$ et un maximum local en $\sqrt{3}$ seulement`, r`$f$ admet un extremum local en $0$`], answer: { type: "qcm", correct: [0] }, difficulty: 4 },
    { title: r`Points stationnaires sans extremum de $(x^2-1)^3$`, prompt: r`Pour tout réel $x$, on pose $f(x) = (x^2-1)^3$. Sa dérivée est $f'(x) = 6x(x^2-1)^2$. Parmi les réels $a$ tels que $f'(a)=0$, combien ne sont pas des points d'extremum local ?`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 5 },
    { title: r`Synthèse sur les limites de la condition nécessaire`, prompt: r`Cocher toutes les affirmations vraies.`, type: "multi", options: [r`Il existe des fonctions dérivables vérifiant $f'(a)=0$ sans admettre d'extremum local en $a$.`, r`La fonction $f(x)=|x|$ admet un minimum global en $0$ et n'est pas dérivable en $0$.`, r`La fonction $f(x)=x$ sur $[0\,;\,1]$ admet un minimum global en $0$ alors que $f'(0)=1$.`, r`Si $f'(a)=0$, alors $f$ admet nécessairement un extremum local en $a$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 5 },
    { title: r`Maximum global atteint à une borne`, prompt: r`Pour tout réel $x$, on pose $f(x) = x^2 - 2x$. Quel est le maximum global de $f$ sur l'intervalle $[0\,;\,3]$ ?`, type: "numeric", answer: { type: "numeric", value: 3 }, difficulty: 6 },
    { title: r`Minimum global sans dérivabilité`, prompt: r`Pour tout réel $x$, on pose $f(x) = |x-2| + 3$. La fonction $f$ admet un minimum global en $x = 2$. Que peut-on affirmer ?`, type: "qcm", options: [r`$f'(2) = 0$`, r`$f$ est dérivable en $2$ et $f'(2) = 1$`, r`$f$ n'est pas dérivable en $2$, ce qui montre que la condition $f'(a)=0$ n'est pas nécessaire pour un extremum`, r`$f$ n'admet pas de minimum global`], answer: { type: "qcm", correct: [2] }, difficulty: 6 },
  ],
  "1re-etude-fonctions-p3-s0": [
    { title: r`Première étape d'une étude de fonction`, prompt: r`Dans une étude complète de fonction, quelle étape vient en premier ?`, type: "qcm", options: [r`Étudier le signe de $f'(x)$`, r`Déterminer l'ensemble de définition de $f$`, r`Calculer les limites aux bornes de l'ensemble de définition`, r`Dresser le tableau de variations de $f$`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Valeur interdite d'une fonction rationnelle simple`, prompt: r`Soit $f$ la fonction définie par $f(x) = \frac{1}{x-3}$. Son ensemble de définition est $\mathbb{R} \setminus \{a\}$. Quelle est la valeur de $a$ ?`, type: "numeric", answer: { type: "numeric", value: 3 }, difficulty: 1 },
    { title: r`Définition en un point exclu`, prompt: r`Soit $f$ la fonction définie par $f(x) = \frac{2}{x-1}$. La fonction $f$ est-elle définie en $x = 1$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["non", "faux"] }, difficulty: 1 },
    { title: r`Borne inférieure d'une racine carrée`, prompt: r`Soit $f$ la fonction définie par $f(x) = \sqrt{x+7}$. Quel est le plus petit réel appartenant à l'ensemble de définition de $f$ ?`, type: "numeric", answer: { type: "numeric", value: -7 }, difficulty: 1 },
    { title: r`Étapes d'une étude complète`, prompt: r`Parmi les propositions suivantes, lesquelles sont des étapes d'une étude complète de fonction ?`, type: "multi", options: [r`Déterminer l'ensemble de définition de $f$`, r`Déterminer l'ensemble de dérivabilité de $f$ et calculer $f'(x)$`, r`Factoriser $f'(x)$ et étudier son signe`, r`Résoudre l'équation $f(x)=0$ pour déterminer le sens de variation de $f$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 2 },
    { title: r`Nombre de valeurs interdites d'une fraction rationnelle`, prompt: r`Soit $f(x) = \frac{x+1}{x^2-4}$. Combien de valeurs réelles sont exclues de l'ensemble de définition de $f$ ?`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 2 },
    { title: r`Ensemble de définition d'une racine carrée`, prompt: r`Soit $f$ la fonction définie par $f(x) = \sqrt{3-x}$. Son ensemble de définition est :`, type: "qcm", options: [r`$]-\infty\,;\,3]$`, r`$[3\,;\,+\infty[$`, r`$]-\infty\,;\,-3]$`, r`$[-3\,;\,+\infty[$`], answer: { type: "qcm", correct: [0] }, difficulty: 2 },
    { title: r`Deux conditions de définition réunies`, prompt: r`Soit $f$ la fonction définie par $f(x) = \frac{\sqrt{x}}{x-1}$. La fonction $f$ est-elle définie en $x = 0$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui", "vrai"] }, difficulty: 2 },
    { title: r`Annulation de la dérivée d'un trinôme`, prompt: r`Soit $f$ définie sur $\mathbb{R}$ par $f(x) = x^2 - 6x + 5$. En quelle valeur $x_0$ la dérivée $f'(x_0)$ s'annule-t-elle ?`, type: "numeric", answer: { type: "numeric", value: 3 }, difficulty: 3 },
    { title: r`Ensemble de dérivabilité de la fonction inverse`, prompt: r`Soit $f$ la fonction définie par $f(x) = \frac{1}{x}$. Sur quel ensemble $f$ est-elle dérivable ?`, type: "qcm", options: [r`$\mathbb{R}$`, r`$\mathbb{R} \setminus \{0\}$`, r`$[0\,;\,+\infty[$`, r`$\{0\}$`], answer: { type: "qcm", correct: [1] }, difficulty: 3 },
    { title: r`Limite d'une fraction rationnelle en plus l'infini`, prompt: r`Soit $f(x) = \frac{2x+3}{x-1}$. Quelle est la valeur de la limite de $f$ quand $x$ tend vers $+\infty$ ?`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 3 },
    { title: r`Limite à droite d'un pôle simple`, prompt: r`Soit $f(x) = \frac{1}{x-2}$. Que vaut la limite de $f(x)$ quand $x$ tend vers $2$ par valeurs strictement supérieures ?`, type: "qcm", options: [r`$-\infty$`, r`$0$`, r`$2$`, r`$+\infty$`], answer: { type: "qcm", correct: [3] }, difficulty: 3 },
    { title: r`Numérateur de la dérivée d'un quotient`, prompt: r`Soit $f$ définie sur $]1\,;\,+\infty[$ par $f(x) = \frac{3x+1}{x-1}$. Sa dérivée s'écrit $f'(x) = \frac{a}{(x-1)^2}$ pour un réel $a$. Quelle est la valeur de $a$ ?`, type: "numeric", answer: { type: "numeric", value: -4 }, difficulty: 4 },
    { title: r`Sens de variation d'une fonction homographique`, prompt: r`Soit $f$ définie sur $]1\,;\,+\infty[$ par $f(x) = \frac{2x+5}{x-1}$. La fonction $f$ est-elle croissante ou décroissante sur cet intervalle ?`, type: "short", answer: { type: "short", accepted: ["décroissante", "strictement décroissante"] }, difficulty: 4 },
    { title: r`Maximum local d'un polynôme de degré trois`, prompt: r`Soit $f$ définie sur $\mathbb{R}$ par $f(x) = x^3 - 3x$. La fonction $f$ admet un maximum local en $x = -1$. Quelle est la valeur de ce maximum local ?`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 4 },
    { title: r`Ensemble de définition avec racine et quotient`, prompt: r`Soit $f$ la fonction définie par $f(x) = \frac{\sqrt{x+2}}{x-1}$. Quel est l'ensemble de définition de $f$ ?`, type: "qcm", options: [r`$[-2\,;\,+\infty[$`, r`$]-2\,;\,1[\,\cup\,]1\,;\,+\infty[$`, r`$[-2\,;\,1[\,\cup\,]1\,;\,+\infty[$`, r`$[1\,;\,+\infty[$`], answer: { type: "qcm", correct: [2] }, difficulty: 4 },
    { title: r`Affirmations sur les étapes d'une étude`, prompt: r`Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`L'ensemble de dérivabilité d'une fonction peut être strictement plus petit que son ensemble de définition.`, r`Si le dénominateur de l'expression de $f(x)$ s'annule en $a$, alors $a$ n'appartient pas à l'ensemble de définition de $f$.`, r`Le signe de $f'(x)$ permet de déterminer le sens de variation de $f$.`, r`Les limites de $f$ aux bornes de son ensemble de définition suffisent à dresser son tableau de variations complet.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 5 },
    { title: r`Minimum de x plus quatre sur x`, prompt: r`Soit $f$ définie sur $]1\,;\,+\infty[$ par $f(x) = x + \frac{4}{x}$. Après avoir dressé son tableau de variations, déterminer la valeur du minimum de $f$ sur $]1\,;\,+\infty[$.`, type: "numeric", answer: { type: "numeric", value: 4 }, difficulty: 5 },
    { title: r`Minimum local d'un polynôme de degré trois`, prompt: r`Soit $f$ définie sur $\mathbb{R}$ par $f(x) = x^3 - 3x^2 + 1$. La fonction $f$ admet un minimum local en $x = 2$. Quelle est la valeur de ce minimum local ?`, type: "numeric", answer: { type: "numeric", value: -3 }, difficulty: 6 },
    { title: r`Dérivée d'un quotient sans pôle réel`, prompt: r`Soit $f$ la fonction définie sur $\mathbb{R}$ par $f(x) = \frac{x-1}{x^2+1}$. Justifier que $f$ est dérivable sur $\mathbb{R}$, puis donner l'expression de $f'(x)$.`, type: "expression", answer: { type: "expression", expected: "(-x^2+2*x+1)/(x^2+1)^2", variable: "x" }, difficulty: 6 },
  ],
  "1re-etude-fonctions-p3-s1": [
    { title: r`Contenu de la ligne du signe de f'`, prompt: r`Dans un tableau de variations, que contient la ligne « signe de $f'(x)$ » ?`, type: "qcm", options: [r`Les valeurs de $f$ aux bornes de l'intervalle`, r`Le signe de $f'(x)$ sur chaque intervalle et $0$ aux points où $f'$ s'annule`, r`Les antécédents des extremums de $f$`, r`Les limites de $f$ aux bornes de l'ensemble de définition`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Sens de variation déduit du signe de f'`, prompt: r`Soit $f$ dérivable sur $[-1\,;\,3]$ telle que $f'(x) > 0$ sur $]-1\,;\,3[$ et $f'(-1) = f'(3) = 0$. La fonction $f$ est-elle croissante ou décroissante sur $[-1\,;\,3]$ ?`, type: "short", answer: { type: "short", accepted: ["croissante", "strictement croissante"] }, difficulty: 1 },
    { title: r`Valeur minimale lue sur une flèche descendante`, prompt: r`Le tableau de variations de $f$ indique que $f$ décroît de $f(-2) = 7$ jusqu'à $f(1) = -3$. Quelle est la valeur minimale atteinte par $f$ sur $[-2\,;\,1]$ ?`, type: "numeric", answer: { type: "numeric", value: -3 }, difficulty: 1 },
    { title: r`Nature d'un extremum d'après les flèches`, prompt: r`Un tableau de variations indique que $f$ est strictement décroissante sur $]-\infty\,;\,1]$ et strictement croissante sur $[1\,;\,+\infty[$. Que peut-on dire de $f(1)$ ?`, type: "qcm", options: [r`C'est un maximum de $f$`, r`$f(1)=0$`, r`C'est un minimum de $f$`, r`$f$ est constante sur $\mathbb{R}$`], answer: { type: "qcm", correct: [2] }, difficulty: 1 },
    { title: r`Éléments d'un tableau de variations complet`, prompt: r`Parmi les propositions suivantes, lesquelles figurent dans un tableau de variations complet de $f$ sur son ensemble de définition ?`, type: "multi", options: [r`Les bornes de l'ensemble de définition`, r`Les valeurs de $x$ où $f'$ s'annule ou change de signe`, r`Le signe de $f'(x)$ sur chaque intervalle`, r`Les valeurs de $f''(x)$ sur chaque intervalle`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 2 },
    { title: r`Description du tableau de x² - 2x`, prompt: r`Laquelle des descriptions suivantes correspond au tableau de variations de $f(x) = x^2 - 2x$ sur $\mathbb{R}$ ?`, type: "qcm", options: [r`$f$ croît sur $]-\infty\,;\,1]$ de $+\infty$ à $-1$, puis décroît sur $[1\,;\,+\infty[$ de $-1$ à $+\infty$`, r`$f$ décroît sur $\mathbb{R}$ de $+\infty$ à $-\infty$`, r`$f$ croît sur $]-\infty\,;\,0]$ de $+\infty$ à $0$, puis croît sur $[0\,;\,+\infty[$ de $0$ à $+\infty$`, r`$f$ décroît sur $]-\infty\,;\,1]$ de $+\infty$ à $-1$, puis croît sur $[1\,;\,+\infty[$ de $-1$ à $+\infty$`], answer: { type: "qcm", correct: [3] }, difficulty: 2 },
    { title: r`Abscisse du maximum dans un tableau`, prompt: r`Un tableau de variations indique que $f$ croît de $3$ à $8$ sur $[-2\,;\,1]$, puis décroît de $8$ à $-5$ sur $[1\,;\,5]$. Quelle valeur de $x$ donne le maximum de $f$ sur $[-2\,;\,5]$ ?`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 2 },
    { title: r`Changement de signe de f' en zéro`, prompt: r`Soit $f$ une fonction dérivable telle que $f'(x) > 0$ sur $]-\infty\,;\,0[$, $f'(0) = 0$ et $f'(x) < 0$ sur $]0\,;\,+\infty[$. La fonction $f$ présente-t-elle un maximum ou un minimum en $0$ ?`, type: "short", answer: { type: "short", accepted: ["maximum"] }, difficulty: 2 },
    { title: r`Valeur du minimum d'un trinôme`, prompt: r`Soit $f$ définie sur $\mathbb{R}$ par $f(x) = x^2 - 4x + 1$. Son tableau de variations présente un minimum en $x = 2$. Quelle est la valeur de ce minimum ?`, type: "numeric", answer: { type: "numeric", value: -3 }, difficulty: 3 },
    { title: r`Lecture d'une ligne de signe de f'`, prompt: r`Dans un tableau de variations, on lit sur la ligne de $f'$ : $+$ sur $]-3\,;\,1[$, $0$ en $1$, $-$ sur $]1\,;\,5[$. Que fait $f$ sur $]-3\,;\,5]$ ?`, type: "qcm", options: [r`$f$ est croissante sur $]-3\,;\,1]$ puis décroissante sur $[1\,;\,5]$`, r`$f$ est décroissante sur $]-3\,;\,1]$ puis croissante sur $[1\,;\,5]$`, r`$f$ est constante sur $]-3\,;\,5]$`, r`$f$ est décroissante sur $]-3\,;\,5]$`], answer: { type: "qcm", correct: [0] }, difficulty: 3 },
    { title: r`Maximum local d'un polynôme de degré trois`, prompt: r`Soit $f$ définie sur $\mathbb{R}$ par $f(x) = x^3 - 3x^2 - 9x + 1$. Dresser son tableau de variations, puis donner la valeur de son maximum local.`, type: "numeric", answer: { type: "numeric", value: 6 }, difficulty: 3 },
    { title: r`Description du tableau de -x² + 4x`, prompt: r`Laquelle des descriptions suivantes correspond au tableau de variations de $f(x) = -x^2 + 4x$ sur $\mathbb{R}$ ?`, type: "qcm", options: [r`$f$ décroît sur $]-\infty\,;\,2]$ de $+\infty$ à $4$, puis croît sur $[2\,;\,+\infty[$ de $4$ à $+\infty$`, r`$f$ croît sur $\mathbb{R}$ de $-\infty$ à $+\infty$`, r`$f$ décroît sur $\mathbb{R}$ de $+\infty$ à $-\infty$`, r`$f$ croît sur $]-\infty\,;\,2]$ de $-\infty$ à $4$, puis décroît sur $[2\,;\,+\infty[$ de $4$ à $-\infty$`], answer: { type: "qcm", correct: [3] }, difficulty: 3 },
    { title: r`Nombre de solutions de f(x) = 0 d'après un tableau`, prompt: r`Un tableau de variations indique que $f$ décroît de $+\infty$ à $-2$ sur $]-\infty\,;\,1]$, puis croît de $-2$ à $+\infty$ sur $[1\,;\,+\infty[$. Combien de solutions l'équation $f(x) = 0$ admet-elle sur $\mathbb{R}$ ?`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 4 },
    { title: r`Existence d'une solution par stricte monotonie`, prompt: r`Un tableau de variations indique que $f$ est strictement croissante sur $[-4\,;\,2]$ avec $f(-4) = -3$ et $f(2) = 6$, puis strictement décroissante sur $[2\,;\,5]$ avec $f(5) = 1$. L'équation $f(x) = 4$ admet-elle une solution sur $[-4\,;\,2]$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui", "vrai"] }, difficulty: 4 },
    { title: r`Paramètre k pour un minimum imposé`, prompt: r`Soit $f$ définie sur $\mathbb{R}$ par $f(x) = x^2 - 6x + k$, où $k$ est un réel. Son tableau de variations présente un minimum égal à $4$. Quelle est la valeur de $k$ ?`, type: "numeric", answer: { type: "numeric", value: 13 }, difficulty: 4 },
    { title: r`Description du tableau de x³ - 3x + 1`, prompt: r`Laquelle des descriptions suivantes correspond au tableau de variations de $f(x) = x^3 - 3x + 1$ sur $\mathbb{R}$ ?`, type: "qcm", options: [r`$f$ décroît sur $]-\infty\,;\,-1]$ de $+\infty$ à $3$, croît sur $[-1\,;\,1]$ de $3$ à $-1$, puis décroît sur $[1\,;\,+\infty[$ de $-1$ à $-\infty$`, r`$f$ croît sur $]-\infty\,;\,-1]$ de $-\infty$ à $1$, décroît sur $[-1\,;\,1]$ de $1$ à $-3$, puis croît sur $[1\,;\,+\infty[$ de $-3$ à $+\infty$`, r`$f$ croît sur $]-\infty\,;\,-1]$ de $-\infty$ à $3$, décroît sur $[-1\,;\,1]$ de $3$ à $-1$, puis croît sur $[1\,;\,+\infty[$ de $-1$ à $+\infty$`, r`$f$ est strictement croissante sur $\mathbb{R}$`], answer: { type: "qcm", correct: [2] }, difficulty: 4 },
    { title: r`Affirmations lues sur un tableau de variations`, prompt: r`Un tableau de variations indique que $f$ est strictement croissante sur $[-3\,;\,1]$ avec $f(-3) = -2$ et $f(1) = 5$, puis strictement décroissante sur $[1\,;\,4]$ avec $f(4) = 0$. Quelles affirmations sont vraies ?`, type: "multi", options: [r`Le maximum de $f$ sur $[-3\,;\,4]$ vaut $5$.`, r`L'équation $f(x) = 3$ admet exactement deux solutions sur $[-3\,;\,4]$.`, r`L'équation $f(x) = 6$ admet exactement deux solutions sur $[-3\,;\,4]$.`, r`Pour tout $x \in [-3\,;\,4]$, on a $f(x) \ge 0$.`], answer: { type: "multi", correct: [0, 1] }, difficulty: 5 },
    { title: r`Nombre de solutions de f(x) = 0 pour un cube`, prompt: r`Soit $f$ définie sur $\mathbb{R}$ par $f(x) = x^3 - 3x^2 + 2$. Après avoir dressé son tableau de variations, déterminer le nombre de solutions de l'équation $f(x) = 0$ sur $\mathbb{R}$.`, type: "numeric", answer: { type: "numeric", value: 3 }, difficulty: 5 },
    { title: r`Minimum d'une fonction rationnelle sur ]0 ; +∞[`, prompt: r`Soit $f$ définie sur $]0\,;\,+\infty[$ par $f(x) = \frac{x^2 + 4x + 9}{x}$. Après avoir dressé son tableau de variations, donner la valeur du minimum de $f$ sur $]0\,;\,+\infty[$.`, type: "numeric", answer: { type: "numeric", value: 10 }, difficulty: 6 },
    { title: r`Paramètre m pour un minimum local imposé`, prompt: r`Soit $m > 0$ et $f$ la fonction définie sur $\mathbb{R}$ par $f(x) = x^3 - 3mx + 1$. Son tableau de variations présente un minimum local égal à $-1$. Quelle est la valeur de $m$ ?`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 6 },
  ],
  "1re-etude-fonctions-p3-s2": [
    { title: r`Minimum lu sur un tableau de variations`, prompt: r`Un tableau de variations indique que $f$ décroît de $+\infty$ à $3$ sur $]-\infty\,;\,0]$, puis croît de $3$ à $+\infty$ sur $[0\,;\,+\infty[$. Que vaut le minimum de $f$ sur $\mathbb{R}$ ?`, type: "qcm", options: [r`$0$`, r`$+\infty$`, r`$3$`, r`On ne peut pas le déterminer`], answer: { type: "qcm", correct: [2] }, difficulty: 1 },
    { title: r`Valeur de f en un point d'extremum`, prompt: r`Un tableau de variations indique que $f$ admet un maximum local de valeur $7$ atteint en $x = -2$. Que vaut $f(-2)$ ?`, type: "numeric", answer: { type: "numeric", value: 7 }, difficulty: 1 },
    { title: r`Sommet du tableau et maximum local`, prompt: r`Un tableau de variations indique que $f$ est strictement croissante sur $[-1\,;\,2]$ et strictement décroissante sur $[2\,;\,5]$. La fonction $f$ admet-elle un maximum local en $2$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui", "vrai"] }, difficulty: 1 },
    { title: r`Signification d'une flèche montante`, prompt: r`Dans un tableau de variations, une flèche dirigée vers le haut signifie que, sur l'intervalle considéré :`, type: "qcm", options: [r`$f$ est croissante`, r`$f$ est décroissante`, r`$f$ est constante`, r`$f$ est négative`], answer: { type: "qcm", correct: [0] }, difficulty: 1 },
    { title: r`Informations contenues dans un tableau de variations`, prompt: r`Parmi les affirmations suivantes, lesquelles se lisent directement sur un tableau de variations de $f$ ?`, type: "multi", options: [r`Les valeurs des extremums locaux de $f$`, r`Le sens de variation de $f$ sur chaque intervalle`, r`Les limites de $f$ aux bornes de son ensemble de définition`, r`La valeur de $f''(x)$ pour tout réel $x$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 2 },
    { title: r`Équation sans solution car valeur sous le minimum`, prompt: r`Un tableau de variations indique que $f$ décroît de $+\infty$ à $1$ sur $]-\infty\,;\,0]$, puis croît de $1$ à $+\infty$ sur $[0\,;\,+\infty[$. Combien de solutions l'équation $f(x) = 0$ admet-elle sur $\mathbb{R}$ ?`, type: "qcm", options: [r`Une solution`, r`Deux solutions`, r`Aucune solution`, r`Trois solutions`], answer: { type: "qcm", correct: [2] }, difficulty: 2 },
    { title: r`Nombre de solutions sur deux branches monotones`, prompt: r`Un tableau de variations indique que $f$ croît de $-3$ à $5$ sur $[-2\,;\,1]$, puis décroît de $5$ à $-4$ sur $[1\,;\,4]$. Combien de solutions l'équation $f(x) = 0$ admet-elle sur $[-2\,;\,4]$ ?`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 2 },
    { title: r`Solution unique égale au maximum`, prompt: r`Un tableau de variations indique que $f$ croît sur $]-\infty\,;\,1]$ de $-\infty$ à $4$, puis décroît sur $[1\,;\,+\infty[$ de $4$ à $-1$. L'équation $f(x) = 4$ admet-elle exactement une solution sur $\mathbb{R}$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui", "vrai"] }, difficulty: 2 },
    { title: r`Équation sans solution sous le minimum global`, prompt: r`Un tableau de variations indique que $f$ décroît de $+\infty$ à $-2$ sur $]-\infty\,;\,1]$, puis croît de $-2$ à $+\infty$ sur $[1\,;\,+\infty[$. Combien de solutions l'équation $f(x) = -3$ admet-elle sur $\mathbb{R}$ ?`, type: "numeric", answer: { type: "numeric", value: 0 }, difficulty: 3 },
    { title: r`Solutions dont une extrémité d'intervalle`, prompt: r`Un tableau de variations indique que $f$ croît de $-1$ à $3$ sur $[-4\,;\,0]$, puis décroît de $3$ à $2$ sur $[0\,;\,5]$. Que peut-on dire de l'équation $f(x) = 2$ sur $[-4\,;\,5]$ ?`, type: "qcm", options: [r`Elle admet exactement une solution`, r`Elle admet exactement deux solutions`, r`Elle admet exactement trois solutions`, r`Elle n'admet aucune solution`], answer: { type: "qcm", correct: [1] }, difficulty: 3 },
    { title: r`Solutions de f(x) = 1 pour un polynôme de degré trois`, prompt: r`Soit $f$ définie sur $\mathbb{R}$ par $f(x) = -x^3 + 3x + 2$. Après avoir dressé son tableau de variations, déterminer le nombre de solutions de l'équation $f(x) = 1$ sur $\mathbb{R}$.`, type: "numeric", answer: { type: "numeric", value: 3 }, difficulty: 3 },
    { title: r`Équation dont une racine est double`, prompt: r`Soit $f$ définie sur $\mathbb{R}$ par $f(x) = x^3 - 3x + 2$. Combien de solutions l'équation $f(x) = 0$ admet-elle sur $\mathbb{R}$ ?`, type: "qcm", options: [r`Aucune solution`, r`Exactement une solution`, r`Exactement trois solutions`, r`Exactement deux solutions`], answer: { type: "qcm", correct: [3] }, difficulty: 3 },
    { title: r`Deux solutions attendues au-delà du maximum`, prompt: r`Un tableau de variations indique que $f$ croît sur $]-\infty\,;\,-1]$ de $-\infty$ à $4$, décroît sur $[-1\,;\,1]$ de $4$ à $0$, puis croît sur $[1\,;\,+\infty[$ de $0$ à $+\infty$. L'équation $f(x) = 5$ admet-elle exactement deux solutions sur $\mathbb{R}$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["non", "faux"] }, difficulty: 4 },
    { title: r`Plus grand entier donnant trois solutions`, prompt: r`Une fonction $f$ a pour tableau de variations sur $\mathbb{R}$ : $f$ décroît de $+\infty$ à $0$ sur $]-\infty\,;\,-1]$, croît de $0$ à $4$ sur $[-1\,;\,2]$, puis décroît de $4$ à $-\infty$ sur $[2\,;\,+\infty[$. Pour quelle plus grande valeur entière de $k$ l'équation $f(x) = k$ admet-elle exactement trois solutions sur $\mathbb{R}$ ?`, type: "numeric", answer: { type: "numeric", value: 3 }, difficulty: 4 },
    { title: r`Rigueur de la justification du signe de f'`, prompt: r`Un élève a dressé un tableau de variations juste mais n'a pas écrit le tableau de signes de $f'(x)$ sur sa copie. Que peut-on dire ?`, type: "qcm", options: [r`Rien : le tableau de variations se suffit à lui-même`, r`Cela prouve que $f$ n'est pas dérivable`, r`Il sera sanctionné, car les flèches résument le sens de variation et ne remplacent pas la justification du signe de $f'(x)$`, r`Son tableau de variations est faux`], answer: { type: "qcm", correct: [2] }, difficulty: 4 },
    { title: r`Intervalle des k donnant trois solutions`, prompt: r`Un tableau de variations sur $\mathbb{R}$ indique que $f$ décroît de $+\infty$ à $0$ sur $]-\infty\,;\,-1]$, croît de $0$ à $5$ sur $[-1\,;\,2]$, puis décroît de $5$ à $-\infty$ sur $[2\,;\,+\infty[$. Pour quelles valeurs du réel $k$ l'équation $f(x) = k$ admet-elle exactement trois solutions sur $\mathbb{R}$ ?`, type: "qcm", options: [r`$k \in ]0\,;\,5[$`, r`$k \in [0\,;\,5]$`, r`$k \in ]-\infty\,;\,0[$`, r`$k \in ]5\,;\,+\infty[$`], answer: { type: "qcm", correct: [0] }, difficulty: 4 },
    { title: r`Affirmations sur les équations f(x) = k`, prompt: r`Un tableau de variations sur $\mathbb{R}$ indique que $f$ décroît de $+\infty$ à $-2$ sur $]-\infty\,;\,1]$, croît de $-2$ à $6$ sur $[1\,;\,4]$, puis décroît de $6$ à $-\infty$ sur $[4\,;\,+\infty[$. Quelles affirmations sont vraies ?`, type: "multi", options: [r`L'équation $f(x) = 0$ admet exactement trois solutions sur $\mathbb{R}$.`, r`L'équation $f(x) = 6$ admet exactement deux solutions sur $\mathbb{R}$.`, r`L'équation $f(x) = -2$ admet exactement trois solutions sur $\mathbb{R}$.`, r`L'équation $f(x) = 7$ admet exactement une solution sur $\mathbb{R}$.`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 5 },
    { title: r`Seuil positif donnant deux solutions pour un cube`, prompt: r`Soit $f$ définie sur $\mathbb{R}$ par $f(x) = x^3 - 12x + 1$. Pour quelle valeur strictement positive de $k$ l'équation $f(x) = k$ admet-elle exactement deux solutions sur $\mathbb{R}$ ?`, type: "numeric", answer: { type: "numeric", value: 17 }, difficulty: 5 },
    { title: r`Solutions de f(x) = 0 avec extremum nul`, prompt: r`Soit $f$ définie sur $\mathbb{R}$ par $f(x) = x^3 - 6x^2 + 9x$. Après avoir dressé son tableau de variations, déterminer le nombre de solutions de l'équation $f(x) = 0$ sur $\mathbb{R}$.`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 6 },
    { title: r`Maximum local déduit du signe de f'`, prompt: r`Soit $f$ une fonction dérivable sur $\mathbb{R}$ dont la dérivée vérifie $f'(x) = (x-1)(x+3)$ pour tout réel $x$. En quelle valeur $x_0$ la fonction $f$ admet-elle un maximum local ?`, type: "numeric", answer: { type: "numeric", value: -3 }, difficulty: 6 },
  ],
  "1re-etude-fonctions-p4-s0": [
    { title: r`Ensemble de définition d'une fonction homographique`, prompt: r`Quel est l'ensemble de définition de la fonction $f$ définie par $f(x) = \dfrac{2x+1}{x-3}$ ?`, type: "qcm", options: [r`$\mathbb{R}$`, r`$\mathbb{R} \setminus \{3\}$`, r`$\mathbb{R} \setminus \{-3\}$`, r`$]3\,;\,+\infty[$`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Valeur interdite d'une fraction rationnelle`, prompt: r`Soit $f$ la fonction définie par $f(x) = \dfrac{3x-1}{2x+4}$. Quelle valeur de $x$ est interdite ?`, type: "numeric", answer: { type: "numeric", value: -2 }, difficulty: 1 },
    { title: r`Dérivée de $x + \dfrac{4}{x}$`, prompt: r`Soit $f$ la fonction définie sur $\mathbb{R} \setminus \{0\}$ par $f(x) = \dfrac{x^2+4}{x}$. Donner l'expression de sa fonction dérivée $f'(x)$.`, type: "expression", answer: { type: "expression", expected: "(x^2-4)/x^2", variable: "x" }, difficulty: 1 },
    { title: r`Signe du nombre dérivé en $0$`, prompt: r`Soit $f$ la fonction définie sur $\mathbb{R} \setminus \{1\}$ par $f(x) = \dfrac{x}{x-1}$. Le nombre dérivé $f'(0)$ est-il positif ? Répondre par « oui » ou « non ».`, type: "short", answer: { type: "short", accepted: ["non"] }, difficulty: 1 },
    { title: r`Propriétés générales des fonctions rationnelles`, prompt: r`Soit $f = \dfrac{P}{Q}$ une fonction rationnelle. Parmi les propositions suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`L'ensemble de définition de $f$ est $\mathbb{R}$ privé des racines de $Q$.`, r`Le dénominateur de $f'(x)$ est $Q(x)^2$.`, r`Le signe de $f'(x)$ est celui de son numérateur.`, r`Toute fonction rationnelle est définie sur $\mathbb{R}$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 2 },
    { title: r`Dérivée d'un quotient affine`, prompt: r`Soit $f$ la fonction définie sur $\mathbb{R} \setminus \{-1\}$ par $f(x) = \dfrac{3x-2}{x+1}$. Quelle est l'expression de $f'(x)$ ?`, type: "qcm", options: [r`$\dfrac{5}{(x+1)^2}$`, r`$-\dfrac{5}{(x+1)^2}$`, r`$\dfrac{1}{(x+1)^2}$`, r`$\dfrac{5}{(x-1)^2}$`], answer: { type: "qcm", correct: [0] }, difficulty: 2 },
    { title: r`Nombre dérivé d'un quotient`, prompt: r`Soit $f$ la fonction définie sur $\mathbb{R}$ par $f(x) = \dfrac{x}{x^2+1}$. Calculer $f'(2)$.`, type: "numeric", answer: { type: "numeric", value: -0.12 }, difficulty: 2 },
    { title: r`Sens de variation de $\dfrac{1}{x^2+1}$`, prompt: r`Soit $f$ la fonction définie sur $\mathbb{R}$ par $f(x) = \dfrac{1}{x^2+1}$. La fonction $f$ est-elle croissante sur $]0\,;\,+\infty[$ ? Répondre par « oui » ou « non ».`, type: "short", answer: { type: "short", accepted: ["non"] }, difficulty: 2 },
    { title: r`Étude rapide d'une homographique`, prompt: r`Soit $f$ la fonction définie sur $\mathbb{R} \setminus \{-2\}$ par $f(x) = \dfrac{2x-1}{x+2}$. Parmi les propositions suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`$f$ est définie sur $\mathbb{R} \setminus \{-2\}$.`, r`Pour tout $x \neq -2$, $f'(x) = \dfrac{5}{(x+2)^2}$.`, r`Pour tout $x \neq -2$, $f'(x) > 0$.`, r`$f$ est décroissante sur $]-\infty\,;\,-2[$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 3 },
    { title: r`Dérivée après simplification`, prompt: r`Soit $f$ la fonction définie sur $\mathbb{R} \setminus \{1\}$ par $f(x) = \dfrac{x^2-4x+3}{x-1}$. Calculer $f'(2)$.`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 3 },
    { title: r`Extremums locaux de $x + \dfrac{4}{x}$`, prompt: r`Soit $f$ la fonction définie sur $\mathbb{R} \setminus \{0\}$ par $f(x) = \dfrac{x^2+4}{x}$. La fonction $f$ admet :`, type: "qcm", options: [r`un maximum local égal à $-4$ en $x=-2$ et un minimum local égal à $4$ en $x=2$`, r`un minimum local égal à $-4$ en $x=-2$ et un maximum local égal à $4$ en $x=2$`, r`un minimum local égal à $4$ en $x=2$ seulement`, r`aucun extremum`], answer: { type: "qcm", correct: [0] }, difficulty: 3 },
    { title: r`Maximum de $\dfrac{x}{x^2+1}$`, prompt: r`Soit $f$ la fonction définie sur $\mathbb{R}$ par $f(x) = \dfrac{x}{x^2+1}$. Quel est le maximum de $f(x)$ sur $\mathbb{R}$ ?`, type: "numeric", answer: { type: "numeric", value: 0.5 }, difficulty: 3 },
    { title: r`Dérivée d'un quotient de degrés $2$ et $1$`, prompt: r`Soit $f$ la fonction définie sur $\mathbb{R} \setminus \{0\}$ par $f(x) = \dfrac{2x^2-3x+1}{x}$. Donner l'expression de sa fonction dérivée $f'(x)$.`, type: "expression", answer: { type: "expression", expected: "(2*x^2-1)/x^2", variable: "x" }, difficulty: 4 },
    { title: r`Valeur du minimum de $x + \dfrac{4}{x}$`, prompt: r`Soit $f$ la fonction définie sur $]0\,;\,+\infty[$ par $f(x) = \dfrac{x^2+4}{x}$. La fonction $f$ admet un minimum en $x = 2$. Ce minimum est-il égal à $4$ ? Répondre par « oui » ou « non ».`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 4 },
    { title: r`Sens de variation d'une homographique`, prompt: r`Soit $f$ la fonction définie sur $\mathbb{R} \setminus \{1\}$ par $f(x) = \dfrac{3x+2}{x-1}$. Parmi les propositions suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`Pour tout $x \neq 1$, $f'(x) = -\dfrac{5}{(x-1)^2}$.`, r`$f$ est strictement croissante sur $]-\infty\,;\,1[$.`, r`$f$ est strictement décroissante sur $]1\,;\,+\infty[$.`, r`$f$ est décroissante sur $\mathbb{R} \setminus \{1\}$.`], answer: { type: "multi", correct: [0, 2] }, difficulty: 4 },
    { title: r`Minimum local d'une fonction rationnelle`, prompt: r`Soit $f$ la fonction définie sur $\mathbb{R} \setminus \{1\}$ par $f(x) = \dfrac{x^2-2x+2}{x-1}$. La fonction $f$ admet un minimum local. Que vaut ce minimum local ?`, type: "qcm", options: [r`$-2$`, r`$0$`, r`$1$`, r`$2$`], answer: { type: "qcm", correct: [3] }, difficulty: 4 },
    { title: r`Optimisation d'un périmètre`, prompt: r`Un rectangle a pour aire $36$ cm$^2$. On note $x > 0$ sa longueur en cm ; sa largeur vaut alors $\dfrac{36}{x}$ et son périmètre est $P(x) = 2\left(x + \dfrac{36}{x}\right)$. Pour quelle valeur de $x$ le périmètre est-il minimal ?`, type: "numeric", answer: { type: "numeric", value: 6 }, difficulty: 5 },
    { title: r`Dérivée après simplification d'un quotient`, prompt: r`Soit $f$ la fonction définie sur $\mathbb{R} \setminus \{-1\,;\,1\}$ par $f(x) = \dfrac{x^3+1}{x^2-1}$. Donner l'expression de sa fonction dérivée $f'(x)$ pour $x \neq -1$ et $x \neq 1$.`, type: "expression", answer: { type: "expression", expected: "(x^2-2*x)/(x-1)^2", variable: "x" }, difficulty: 5 },
    { title: r`Monotonie sur une réunion d'intervalles`, prompt: r`Soit $f$ la fonction définie sur $\mathbb{R} \setminus \{1\}$ par $f(x) = \dfrac{3x+2}{x-1}$. La fonction $f$ est-elle décroissante sur $\mathbb{R} \setminus \{1\}$ ? Répondre par « oui » ou « non ».`, type: "short", answer: { type: "short", accepted: ["non"] }, difficulty: 6 },
    { title: r`Étude complète de $x + \dfrac{2}{x}$`, prompt: r`Soit $f$ la fonction définie sur $\mathbb{R} \setminus \{0\}$ par $f(x) = \dfrac{x^2+2}{x}$. Parmi les propositions suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`$f'$ s'annule en $x = \sqrt{2}$ et en $x = -\sqrt{2}$.`, r`$f$ est strictement décroissante sur $]0\,;\,\sqrt{2}]$.`, r`$f$ admet un maximum local égal à $2\sqrt{2}$ en $x = -\sqrt{2}$.`, r`$f$ est strictement croissante sur $]\sqrt{2}\,;\,+\infty[$.`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 6 },
  ],
  "1re-etude-fonctions-p4-s1": [
    { title: r`Définition d'une asymptote verticale`, prompt: r`La droite d'équation $x = 2$ est une asymptote verticale à la courbe de $f$ si et seulement si :`, type: "qcm", options: [r`$\lim_{x \to 2} f(x) = \pm\infty$`, r`$\lim_{x \to \pm\infty} f(x) = 2$`, r`$f(2) = 2$`, r`$\lim_{x \to \pm\infty} f(x) = 0$`], answer: { type: "qcm", correct: [0] }, difficulty: 1 },
    { title: r`Abscisse de l'asymptote verticale`, prompt: r`Soit $f$ la fonction définie sur $\mathbb{R} \setminus \{3\}$ par $f(x) = \dfrac{1}{x-3}$. Quelle est l'abscisse de l'asymptote verticale à la courbe de $f$ ?`, type: "numeric", answer: { type: "numeric", value: 3 }, difficulty: 1 },
    { title: r`Asymptote horizontale d'une homographique`, prompt: r`Soit $f$ la fonction définie sur $\mathbb{R} \setminus \{1\}$ par $f(x) = \dfrac{2x+1}{x-1}$. La droite d'équation $y = 2$ est-elle une asymptote horizontale à la courbe de $f$ ? Répondre par « oui » ou « non ».`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 1 },
    { title: r`Asymptotes de la courbe de $1/x$`, prompt: r`Soit $f$ la fonction définie sur $\mathbb{R} \setminus \{0\}$ par $f(x) = \dfrac{1}{x}$. Parmi les propositions suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`La droite d'équation $x=0$ est une asymptote verticale à la courbe de $f$.`, r`La droite d'équation $y=0$ est une asymptote horizontale à la courbe de $f$.`, r`La droite d'équation $y=x$ est une asymptote oblique à la courbe de $f$.`, r`La courbe de $f$ admet une asymptote verticale en $x=1$.`], answer: { type: "multi", correct: [0, 1] }, difficulty: 1 },
    { title: r`Asymptote oblique de $x + \dfrac{2}{x}$`, prompt: r`Soit $f$ la fonction définie sur $\mathbb{R} \setminus \{0\}$ par $f(x) = \dfrac{x^2+2}{x}$. La courbe de $f$ admet une asymptote oblique d'équation :`, type: "qcm", options: [r`$y = x$`, r`$y = x + 2$`, r`$y = 2x$`, r`$y = 2$`], answer: { type: "qcm", correct: [0] }, difficulty: 2 },
    { title: r`Asymptotes d'une fonction homographique`, prompt: r`Soit $f$ la fonction définie sur $\mathbb{R} \setminus \{-2\}$ par $f(x) = \dfrac{3x-1}{x+2}$. Quelles sont les asymptotes de la courbe de $f$ ?`, type: "qcm", options: [r`$x = 2$ et $y = 3$`, r`$x = -2$ et $y = 3$`, r`$x = -2$ et $y = -\dfrac{1}{2}$`, r`$x = 3$ et $y = -2$`], answer: { type: "qcm", correct: [1] }, difficulty: 2 },
    { title: r`Ordonnée de l'asymptote horizontale`, prompt: r`Soit $f$ la fonction définie sur $\mathbb{R} \setminus \{2\}$ par $f(x) = \dfrac{5x+1}{x-2}$. Quelle est l'ordonnée de l'asymptote horizontale à la courbe de $f$ ?`, type: "numeric", answer: { type: "numeric", value: 5 }, difficulty: 2 },
    { title: r`Sens de variation d'une homographique`, prompt: r`Soit $f$ la fonction définie sur $\mathbb{R} \setminus \{-3\}$ par $f(x) = \dfrac{2x-1}{x+3}$. La fonction $f$ est-elle décroissante sur $]-\infty\,;\,-3[$ ? Répondre par « oui » ou « non ».`, type: "short", answer: { type: "short", accepted: ["non"] }, difficulty: 2 },
    { title: r`Position relative par rapport à une asymptote`, prompt: r`Soit $f$ la fonction définie sur $\mathbb{R} \setminus \{0\}$ par $f(x) = \dfrac{x^2+1}{x}$. Parmi les propositions suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`La droite d'équation $x=0$ est une asymptote verticale à la courbe de $f$.`, r`La droite d'équation $y=x$ est une asymptote oblique à la courbe de $f$ en $+\infty$ et en $-\infty$.`, r`Pour $x>0$, la courbe de $f$ est au-dessus de l'asymptote $y=x$.`, r`Pour $x<0$, la courbe de $f$ est au-dessus de l'asymptote $y=x$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 3 },
    { title: r`Asymptote horizontale d'un quotient affine`, prompt: r`Soit $f$ la fonction définie sur $\mathbb{R} \setminus \left\{-\dfrac{1}{2}\right\}$ par $f(x) = \dfrac{4x-3}{2x+1}$. Quelle est l'ordonnée de son asymptote horizontale ?`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 3 },
    { title: r`Équation d'une asymptote oblique`, prompt: r`Soit $f$ la fonction définie sur $\mathbb{R} \setminus \{1\}$ par $f(x) = \dfrac{x^2-3x+5}{x-1}$. Quelle est l'équation de l'asymptote oblique à la courbe de $f$ ?`, type: "qcm", options: [r`$y = x + 2$`, r`$y = x - 1$`, r`$y = x - 2$`, r`$y = 3x$`], answer: { type: "qcm", correct: [2] }, difficulty: 3 },
    { title: r`Ordonnée à l'origine de l'asymptote oblique`, prompt: r`Soit $f$ la fonction définie sur $\mathbb{R} \setminus \{-1\}$ par $f(x) = \dfrac{x^2+5x+2}{x+1}$. La courbe de $f$ admet une asymptote oblique d'équation $y = x + b$. Que vaut $b$ ?`, type: "numeric", answer: { type: "numeric", value: 4 }, difficulty: 3 },
    { title: r`Expression de l'asymptote oblique`, prompt: r`Soit $f$ la fonction définie sur $\mathbb{R} \setminus \{0\}$ par $f(x) = \dfrac{2x^2+3}{x}$. L'asymptote oblique à la courbe de $f$ a pour équation $y = ax + b$. Donner l'expression $ax + b$.`, type: "expression", answer: { type: "expression", expected: "2*x", variable: "x" }, difficulty: 4 },
    { title: r`Existence d'une asymptote oblique`, prompt: r`Soit $f$ la fonction définie sur $\mathbb{R} \setminus \{1\}$ par $f(x) = \dfrac{x^2+1}{x-1}$. La courbe de $f$ admet-elle une asymptote oblique en $+\infty$ ? Répondre par « oui » ou « non ».`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 4 },
    { title: r`Asymptotes et variation d'une homographique`, prompt: r`Soit $f$ la fonction définie sur $\mathbb{R} \setminus \{-1\}$ par $f(x) = \dfrac{3x-2}{x+1}$. Parmi les propositions suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`La droite d'équation $x=-1$ est une asymptote verticale à la courbe de $f$.`, r`La droite d'équation $y=3$ est une asymptote horizontale à la courbe de $f$.`, r`La courbe de $f$ admet une asymptote oblique.`, r`$f$ est strictement croissante sur $]-\infty\,;\,-1[$.`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 4 },
    { title: r`Intersection avec l'asymptote oblique`, prompt: r`Soit $f$ la fonction définie sur $\mathbb{R} \setminus \{1\}$ par $f(x) = \dfrac{x^2-2x+4}{x-1}$. La courbe de $f$ coupe-t-elle son asymptote oblique ?`, type: "qcm", options: [r`Oui, en $x = 0$.`, r`Oui, en $x = 2$.`, r`Oui, en $x = 1$.`, r`Non, jamais, car $f(x) - (x-1) = \dfrac{3}{x-1}$ ne s'annule pas.`], answer: { type: "qcm", correct: [3] }, difficulty: 4 },
    { title: r`Point d'intersection avec une asymptote oblique`, prompt: r`Soit $f$ la fonction définie sur $\mathbb{R}$ par $f(x) = \dfrac{x^3+1}{x^2+1}$. La droite d'équation $y = x$ est une asymptote oblique à la courbe de $f$ en $+\infty$ et en $-\infty$. En quelle valeur la courbe de $f$ coupe-t-elle cette asymptote ?`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 5 },
    { title: r`Asymptote oblique d'un quotient`, prompt: r`Soit $f$ la fonction définie sur $\mathbb{R} \setminus \{-1\}$ par $f(x) = \dfrac{x^2+2x+5}{x+1}$. L'asymptote oblique à la courbe de $f$ a pour équation $y = ax + b$. Donner l'expression $ax + b$.`, type: "expression", answer: { type: "expression", expected: "x+1", variable: "x" }, difficulty: 5 },
    { title: r`Position relative pour $x$ négatif`, prompt: r`Soit $f$ la fonction définie sur $\mathbb{R} \setminus \{0\}$ par $f(x) = \dfrac{x^2+1}{x}$. La courbe de $f$ est-elle située au-dessus de son asymptote oblique $y=x$ pour $x<0$ ? Répondre par « oui » ou « non ».`, type: "short", answer: { type: "short", accepted: ["non"] }, difficulty: 6 },
    { title: r`Étude complète des asymptotes`, prompt: r`Soit $f$ la fonction définie sur $\mathbb{R} \setminus \{2\}$ par $f(x) = \dfrac{x^2-3x+3}{x-2}$. Parmi les propositions suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`La courbe de $f$ admet pour asymptote oblique la droite d'équation $y = x - 1$.`, r`La droite d'équation $x = 2$ est une asymptote verticale à la courbe de $f$.`, r`Pour $x > 2$, la courbe de $f$ est située au-dessus de son asymptote oblique.`, r`La courbe de $f$ admet une asymptote horizontale.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 6 },
  ],
  "1re-etude-fonctions-p5-s0": [
    { title: r`Ensemble de définition de $\sqrt{x-2}$`, prompt: r`Quel est l'ensemble de définition de la fonction $f$ définie par $f(x) = \sqrt{x-2}$ ?`, type: "qcm", options: [r`$\mathbb{R}$`, r`$[2\,;\,+\infty[$`, r`$]2\,;\,+\infty[$`, r`$[-2\,;\,+\infty[$`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Plus grande valeur du domaine de $\sqrt{3-2x}$`, prompt: r`Soit $f$ la fonction définie par $f(x) = \sqrt{3-2x}$. Quelle est la plus grande valeur de $x$ pour laquelle $f(x)$ existe ?`, type: "numeric", answer: { type: "numeric", value: 1.5 }, difficulty: 1 },
    { title: r`Dérivabilité de $\sqrt{x+1}$ en $-1$`, prompt: r`Soit $f$ la fonction définie sur $[-1\,;\,+\infty[$ par $f(x) = \sqrt{x+1}$. La fonction $f$ est-elle dérivable en $-1$ ? Répondre par « oui » ou « non ».`, type: "short", answer: { type: "short", accepted: ["non"] }, difficulty: 1 },
    { title: r`Dérivée de $\sqrt{x^2+1}$`, prompt: r`Soit $f$ la fonction définie sur $\mathbb{R}$ par $f(x) = \sqrt{x^2+1}$. Donner l'expression de sa fonction dérivée $f'(x)$.`, type: "expression", answer: { type: "expression", expected: "x/sqrt(x^2+1)", variable: "x" }, difficulty: 1 },
    { title: r`Propriétés de la racine carrée d'une fonction`, prompt: r`Soit $u$ une fonction définie sur un intervalle $I$ et $f$ la fonction définie par $f(x) = \sqrt{u(x)}$. Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`L'ensemble de définition de $f$ est l'ensemble des $x \in I$ tels que $u(x) \ge 0$.`, r`Là où $u(x) > 0$ et où $u$ est dérivable, $f$ est dérivable et $f'(x) = \dfrac{u'(x)}{2\sqrt{u(x)}}$.`, r`Pour tout $x \in I$ tel que $u(x) \ge 0$, $f$ est dérivable et $f'(x) = \dfrac{u'(x)}{2\sqrt{u(x)}}$.`, r`En un point où $u$ s'annule, la courbe de $f$ peut admettre une tangente verticale.`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 2 },
    { title: r`Dérivée de $\sqrt{4x+1}$`, prompt: r`Soit $f$ la fonction définie sur $\left[-\dfrac{1}{4}\,;\,+\infty\right[$ par $f(x) = \sqrt{4x+1}$. Pour $x > -\dfrac{1}{4}$, la dérivée $f'(x)$ est égale à :`, type: "qcm", options: [r`$\dfrac{2}{\sqrt{4x+1}}$`, r`$\dfrac{4}{\sqrt{4x+1}}$`, r`$\dfrac{1}{2\sqrt{4x+1}}$`, r`$\dfrac{1}{\sqrt{4x+1}}$`], answer: { type: "qcm", correct: [0] }, difficulty: 2 },
    { title: r`Nombre dérivé de $\sqrt{x^2+9}$ en $4$`, prompt: r`Soit $f$ la fonction définie sur $\mathbb{R}$ par $f(x) = \sqrt{x^2+9}$. Calculer $f'(4)$.`, type: "numeric", answer: { type: "numeric", value: 0.8 }, difficulty: 2 },
    { title: r`Dérivabilité de $(x+1)\sqrt{x}$ en $0$`, prompt: r`Soit $f$ la fonction définie sur $[0\,;\,+\infty[$ par $f(x) = (x+1)\sqrt{x}$. La fonction $f$ est-elle dérivable en $0$ ? Répondre par « oui » ou « non ».`, type: "short", answer: { type: "short", accepted: ["non"] }, difficulty: 2 },
    { title: r`Dérivée de $\sqrt{3-2x}$`, prompt: r`Soit $f$ la fonction définie sur $\left]-\infty\,;\,\dfrac{3}{2}\right]$ par $f(x) = \sqrt{3-2x}$. Donner l'expression de $f'(x)$ pour $x < \dfrac{3}{2}$.`, type: "expression", answer: { type: "expression", expected: "-1/sqrt(3-2*x)", variable: "x" }, difficulty: 3 },
    { title: r`Fonctions dérivables sur un intervalle`, prompt: r`Parmi les fonctions suivantes, lesquelles sont dérivables sur l'intervalle indiqué ?`, type: "multi", options: [r`$f(x) = \sqrt{x-4}$ sur $]4\,;\,+\infty[$`, r`$f(x) = \sqrt{2x+1}$ sur $\left[-\dfrac{1}{2}\,;\,+\infty\right[$`, r`$f(x) = \sqrt{x^2+1}$ sur $\mathbb{R}$`, r`$f(x) = \sqrt{3-x}$ sur $]-\infty\,;\,3[$`], answer: { type: "multi", correct: [0, 2, 3] }, difficulty: 3 },
    { title: r`Étude de $\sqrt{x^2+1}$`, prompt: r`Soit $f$ la fonction définie sur $\mathbb{R}$ par $f(x) = \sqrt{x^2+1}$. Parmi les affirmations suivantes, laquelle est vraie ?`, type: "qcm", options: [r`$f$ est strictement décroissante sur $\mathbb{R}$.`, r`Pour tout réel $x$, $f'(x) = -\dfrac{x}{\sqrt{x^2+1}}$.`, r`$f$ admet un minimum global égal à $1$ en $x = 0$.`, r`$f$ est strictement croissante sur $]-\infty\,;\,0]$.`], answer: { type: "qcm", correct: [2] }, difficulty: 3 },
    { title: r`Nombre dérivé de $x\sqrt{x}$ en $4$`, prompt: r`Soit $f$ la fonction définie sur $[0\,;\,+\infty[$ par $f(x) = x\sqrt{x}$. Calculer $f'(4)$.`, type: "numeric", answer: { type: "numeric", value: 3 }, difficulty: 3 },
    { title: r`Signe de $f'(0)$ pour $\sqrt{x^2+1}$`, prompt: r`Soit $f$ la fonction définie sur $\mathbb{R}$ par $f(x) = \sqrt{x^2+1}$. Le nombre $f'(0)$ est-il strictement positif ? Répondre par « oui » ou « non ».`, type: "short", answer: { type: "short", accepted: ["non"] }, difficulty: 4 },
    { title: r`Dérivée de $(x+1)\sqrt{x}$`, prompt: r`Soit $f$ la fonction définie sur $[0\,;\,+\infty[$ par $f(x) = (x+1)\sqrt{x}$. Donner l'expression de $f'(x)$ pour $x > 0$.`, type: "expression", answer: { type: "expression", expected: "(3*x+1)/(2*sqrt(x))", variable: "x" }, difficulty: 4 },
    { title: r`Étude de $\sqrt{3-2x}$`, prompt: r`Soit $f$ la fonction définie par $f(x) = \sqrt{3-2x}$. Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`L'ensemble de définition de $f$ est $\left]-\infty\,;\,\dfrac{3}{2}\right]$.`, r`$f$ est dérivable sur $\left]-\infty\,;\,\dfrac{3}{2}\right[$.`, r`Pour tout $x < \dfrac{3}{2}$, $f'(x) = -\dfrac{1}{\sqrt{3-2x}}$.`, r`$f$ est strictement croissante sur $\left]-\infty\,;\,\dfrac{3}{2}\right]$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 4 },
    { title: r`Maximum de $\sqrt{x} - x$`, prompt: r`Soit $f$ la fonction définie sur $[0\,;\,+\infty[$ par $f(x) = \sqrt{x} - x$. La fonction $f$ admet un maximum sur $[0\,;\,+\infty[$. Que vaut ce maximum ?`, type: "qcm", options: [r`$\dfrac{1}{4}$`, r`$\dfrac{1}{2}$`, r`$1$`, r`$\dfrac{1}{16}$`], answer: { type: "qcm", correct: [0] }, difficulty: 4 },
    { title: r`Maximum de $x\sqrt{1-x^2}$`, prompt: r`Soit $f$ la fonction définie sur $[-1\,;\,1]$ par $f(x) = x\sqrt{1-x^2}$. Quel est le maximum de $f(x)$ sur $[-1\,;\,1]$ ?`, type: "numeric", answer: { type: "numeric", value: 0.5 }, difficulty: 5 },
    { title: r`Monotonie de $(x+1)\sqrt{x}$`, prompt: r`Soit $f$ la fonction définie sur $[0\,;\,+\infty[$ par $f(x) = (x+1)\sqrt{x}$. La fonction $f$ est-elle strictement croissante sur $[0\,;\,+\infty[$ ? Répondre par « oui » ou « non ».`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 5 },
    { title: r`Bilan sur les fonctions avec racine carrée`, prompt: r`Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`Si $u(x) = 0$, alors la fonction $f(x) = \sqrt{u(x)}$ est dérivable en $x$.`, r`Si $u$ est dérivable et strictement positive sur un intervalle $I$, alors $f(x) = \sqrt{u(x)}$ est dérivable sur $I$ et $f'(x) = \dfrac{u'(x)}{2\sqrt{u(x)}}$.`, r`Si $f$ est continue sur $[a\,;\,+\infty[$, dérivable sur $]a\,;\,+\infty[$ et si $f'(x) > 0$ pour tout $x > a$, alors $f$ est strictement croissante sur $[a\,;\,+\infty[$.`, r`Pour $f(x) = \sqrt{x^2+1}$, on a $f'(x) = \dfrac{x}{\sqrt{x^2+1}}$ et $f'$ change de signe en $x = 0$.`], answer: { type: "multi", correct: [1, 2, 3] }, difficulty: 6 },
    { title: r`Dérivée de $(2x-1)\sqrt{x+1}$`, prompt: r`Soit $f$ la fonction définie sur $[-1\,;\,+\infty[$ par $f(x) = (2x-1)\sqrt{x+1}$. Donner l'expression de $f'(x)$ pour $x > -1$.`, type: "expression", answer: { type: "expression", expected: "(6*x+3)/(2*sqrt(x+1))", variable: "x" }, difficulty: 6 },
  ],
  "1re-etude-fonctions-p6-s0": [
    { title: r`Hypothèses du théorème des valeurs intermédiaires`, prompt: r`Soit $f$ une fonction définie sur $[a\,;\,b]$ et $k$ un réel. Quelle condition suffit pour affirmer, par le théorème des valeurs intermédiaires, que l'équation $f(x)=k$ admet au moins une solution dans $[a\,;\,b]$ ?`, type: "qcm", options: [r`$f$ est continue sur $[a\,;\,b]$ et $k$ est compris entre $f(a)$ et $f(b)$.`, r`$f$ est croissante sur $[a\,;\,b]$, sans condition de continuité.`, r`$k$ est compris entre $f(a)$ et $f(b)$, sans condition de continuité.`, r`$f$ est continue sur $[a\,;\,b]$ et $k$ est quelconque.`], answer: { type: "qcm", correct: [0] }, difficulty: 1 },
    { title: r`Solution d'une équation affine`, prompt: r`Soit $f$ la fonction définie sur $[0\,;\,3]$ par $f(x)=2x+1$. Le théorème des valeurs intermédiaires garantit que l'équation $f(x)=4$ admet au moins une solution dans $[0\,;\,3]$. Déterminer cette solution.`, type: "numeric", answer: { type: "numeric", value: 1.5 }, difficulty: 1 },
    { title: r`Ce que garantit le TVI`, prompt: r`Le théorème des valeurs intermédiaires affirme que l'équation $f(x)=k$ admet au moins une solution : il garantit l'... d'une solution, mais pas son unicité. Compléter par un mot.`, type: "short", answer: { type: "short", accepted: ["existence"] }, difficulty: 1 },
    { title: r`Résoudre $x^3=\frac18$ sur $[0\,;\,2]$`, prompt: r`Soit $f$ la fonction définie sur $[0\,;\,2]$ par $f(x)=x^3$. Le théorème des valeurs intermédiaires garantit qu'il existe une solution de $f(x)=\frac18$ dans $[0\,;\,2]$. Déterminer cette solution.`, type: "numeric", answer: { type: "numeric", value: 0.5 }, difficulty: 1 },
    { title: r`Conclusion d'un TVI sur $[1\,;\,4]$`, prompt: r`Soit $f$ une fonction continue sur $[1\,;\,4]$ telle que $f(1)=2$ et $f(4)=10$. Quelle affirmation est vraie ?`, type: "qcm", options: [r`L'équation $f(x)=6$ n'admet aucune solution dans $[1\,;\,4]$.`, r`L'équation $f(x)=6$ admet exactement une solution dans $[1\,;\,4]$.`, r`L'équation $f(x)=12$ admet au moins une solution dans $[1\,;\,4]$.`, r`L'équation $f(x)=6$ admet au moins une solution dans $[1\,;\,4]$.`], answer: { type: "qcm", correct: [3] }, difficulty: 2 },
    { title: r`Résoudre $\frac1x=\frac12$ sur $[1\,;\,4]$`, prompt: r`Soit $f$ la fonction définie sur $[1\,;\,4]$ par $f(x)=\frac1x$. Le théorème des valeurs intermédiaires garantit que l'équation $f(x)=\frac12$ admet au moins une solution dans $[1\,;\,4]$. Déterminer cette solution.`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 2 },
    { title: r`Le TVI ne donne pas l'unicité`, prompt: r`Sur $[-1\,;\,1]$, la fonction $x \mapsto x^2$ est continue et prend la valeur $0$ en $0$ et la valeur $1$ en $1$. L'équation $x^2=\frac14$ admet deux solutions, $\frac12$ et $-\frac12$. Pourquoi le TVI ne suffit-il pas à conclure à l'unicité ?`, type: "qcm", options: [r`Parce que $f$ n'est pas continue sur $[-1\,;\,1]$.`, r`Parce que $\frac14$ n'appartient pas à $[0\,;\,1]$.`, r`Parce que $f$ n'est pas monotone sur $[-1\,;\,1]$ : le TVI s'applique séparément sur $[-1\,;\,0]$ et sur $[0\,;\,1]$ et donne deux solutions.`, r`Parce que le TVI ne s'applique qu'aux fonctions affines.`], answer: { type: "qcm", correct: [2] }, difficulty: 2 },
    { title: r`Hypothèse de continuité`, prompt: r`Le théorème des valeurs intermédiaires exige que $f$ soit ... sur l'intervalle $[a\,;\,b]$. Compléter par un mot.`, type: "short", answer: { type: "short", accepted: ["continue"] }, difficulty: 2 },
    { title: r`Résoudre $x^3+x=2$ sur $[0\,;\,2]$`, prompt: r`Soit $f$ la fonction définie sur $[0\,;\,2]$ par $f(x)=x^3+x$. Le théorème des valeurs intermédiaires garantit que l'équation $f(x)=2$ admet au moins une solution dans $[0\,;\,2]$. Déterminer cette solution.`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 3 },
    { title: r`Situations où le TVI s'applique`, prompt: r`Pour chacune des situations suivantes, le théorème des valeurs intermédiaires permet-il d'affirmer que l'équation $f(x)=k$ admet au moins une solution sur $[a\,;\,b]$ ?`, type: "multi", options: [r`$f$ est continue sur $[0\,;\,2]$, $f(0)=-1$, $f(2)=3$ et $k=1$.`, r`$f$ est continue sur $[1\,;\,3]$, $f(1)=5$, $f(3)=2$ et $k=4$.`, r`$f$ est continue sur $[0\,;\,1]$, $f(0)=1$, $f(1)=3$ et $k=0$.`, r`$f$ est continue sur $[0\,;\,2]$, $f(0)=1$, $f(2)=4$ et $k=2$.`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 3 },
    { title: r`Partie entière d'une solution`, prompt: r`Soit $f$ la fonction définie sur $\mathbb{R}$ par $f(x)=x^3+x-3$. On a $f(1)=-1$ et $f(2)=7$. Le TVI garantit l'existence d'une solution $\alpha$ de $f(x)=0$ dans $]1\,;\,2[$. Donner la partie entière de $\alpha$.`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 3 },
    { title: r`Équation avec une racine carrée`, prompt: r`Soit $f$ la fonction définie sur $[0\,;\,15]$ par $f(x)=\sqrt{x+1}$. Le théorème des valeurs intermédiaires garantit que l'équation $f(x)=3$ admet au moins une solution dans $[0\,;\,15]$. Déterminer cette solution.`, type: "numeric", answer: { type: "numeric", value: 8 }, difficulty: 3 },
    { title: r`Cas d'une fonction discontinue`, prompt: r`Soit $f$ définie sur $[0\,;\,2]$ par $f(0)=-1$ et $f(x)=\frac1x$ pour $x \in ]0\,;\,2]$. On a $f(0)=-1<0$ et $f(2)=\frac12>0$. Pourquoi ne peut-on pas appliquer le TVI pour affirmer que $f(x)=0$ admet une solution dans $[0\,;\,2]$ ?`, type: "qcm", options: [r`Parce que $f$ n'est pas continue en $0$.`, r`Parce que $f(0)$ et $f(2)$ ne sont pas de signes contraires.`, r`Parce que $0$ n'est pas compris entre $f(0)$ et $f(2)$.`, r`Parce que $f$ est décroissante sur $]0\,;\,2]$.`], answer: { type: "qcm", correct: [0] }, difficulty: 4 },
    { title: r`TVI et équation $f(x)=0$`, prompt: r`Pour chacune des fonctions suivantes, le théorème des valeurs intermédiaires permet-il d'affirmer que l'équation $f(x)=0$ admet au moins une solution dans l'intervalle indiqué ?`, type: "multi", options: [r`$f(x)=x^2-2$ sur $[0\,;\,2]$`, r`$f(x)=x^2+1$ sur $[-1\,;\,1]$`, r`$f(x)=\sqrt{x}-1$ sur $[0\,;\,4]$`, r`$f(x)=\frac1x$ sur $[-1\,;\,1]$`], answer: { type: "multi", correct: [0, 2] }, difficulty: 4 },
    { title: r`Paramètre pour appliquer le TVI`, prompt: r`Soit $m$ un réel et $f$ la fonction définie sur $[0\,;\,2]$ par $f(x)=x^2+mx$. Pour $k=3$, déterminer la valeur minimale de $m$ telle que le TVI garantisse l'existence d'une solution de $f(x)=3$ dans $[0\,;\,2]$.`, type: "numeric", answer: { type: "numeric", value: -0.5 }, difficulty: 4 },
    { title: r`Conclusion possible d'un TVI sur $[0\,;\,3]$`, prompt: r`Soit $f$ une fonction continue sur $[0\,;\,3]$ telle que $f(0)=1$ et $f(3)=5$. Quelle affirmation est vraie ?`, type: "qcm", options: [r`L'équation $f(x)=3$ admet exactement une solution dans $[0\,;\,3]$.`, r`L'équation $f(x)=3$ admet au moins deux solutions dans $[0\,;\,3]$.`, r`L'équation $f(x)=3$ admet au moins une solution dans $[0\,;\,3]$.`, r`L'équation $f(x)=6$ admet au moins une solution dans $[0\,;\,3]$.`], answer: { type: "qcm", correct: [2] }, difficulty: 4 },
    { title: r`Point fixe d'une fonction continue`, prompt: r`Soit $f$ une fonction continue sur $[0\,;\,1]$ telle que $f(0)=1$ et $f(1)=0$. On pose $g(x)=f(x)-x$. Le TVI appliqué à $g$ sur $[0\,;\,1]$ garantit que $g(x)=0$ admet au moins une solution. Donner la valeur de $g(1)$.`, type: "numeric", answer: { type: "numeric", value: -1 }, difficulty: 5 },
    { title: r`Solutions entières garanties par le TVI`, prompt: r`Soit $f$ la fonction définie sur $[0\,;\,3]$ par $f(x)=x^2$. Pour chaque entier $k$ tel que $0 \le k \le 9$, le TVI garantit l'existence d'une solution de $f(x)=k$ dans $[0\,;\,3]$. Combien de ces valeurs entières de $k$ donnent une solution entière ?`, type: "numeric", answer: { type: "numeric", value: 4 }, difficulty: 5 },
    { title: r`Étude de $g(x)=f(x)-x$`, prompt: r`Soit $f$ une fonction continue sur $[0\,;\,1]$ telle que $f(0)=1$ et $f(1)=0$. On pose $g(x)=f(x)-x$. Quelles affirmations sont vraies ?`, type: "multi", options: [r`$g$ est continue sur $[0\,;\,1]$.`, r`$g(0)=1$ et $g(1)=-1$.`, r`Le TVI appliqué à $g$ sur $[0\,;\,1]$ garantit l'existence d'au moins une solution de $f(x)=x$ dans $[0\,;\,1]$.`, r`Le TVI garantit que $f(x)=x$ admet exactement une solution dans $[0\,;\,1]$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 6 },
    { title: r`Nombre minimal de solutions`, prompt: r`Soit $f$ une fonction continue sur $[-2\,;\,2]$ telle que $f(-2)=-3$, $f(0)=2$ et $f(2)=-1$. Combien de solutions l'équation $f(x)=0$ admet-elle au moins sur $[-2\,;\,2]$ ?`, type: "qcm", options: [r`$0$`, r`$1$`, r`$2$`, r`$3$`], answer: { type: "qcm", correct: [2] }, difficulty: 6 },
  ],
  "1re-etude-fonctions-p6-s1": [
    { title: r`Hypothèses du corollaire du TVI`, prompt: r`Soit $f$ une fonction définie sur $[a\,;\,b]$ et $k$ un réel. Quelle condition suffit pour affirmer que l'équation $f(x)=k$ admet une unique solution dans $[a\,;\,b]$ ?`, type: "qcm", options: [r`$f$ est continue et strictement monotone sur $[a\,;\,b]$, et $k$ est compris entre $f(a)$ et $f(b)$.`, r`$f$ est continue sur $[a\,;\,b]$, et $k$ est compris entre $f(a)$ et $f(b)$.`, r`$f$ est strictement monotone sur $[a\,;\,b]$, et $k$ est compris entre $f(a)$ et $f(b)$.`, r`$f$ est continue et strictement monotone sur $[a\,;\,b]$, et $k$ est un réel quelconque.`], answer: { type: "qcm", correct: [0] }, difficulty: 1 },
    { title: r`Solution unique d'une équation affine`, prompt: r`Soit $f$ la fonction définie sur $[-1\,;\,2]$ par $f(x)=2x+3$. L'équation $f(x)=5$ admet une unique solution dans $[-1\,;\,2]$. Déterminer cette solution.`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 1 },
    { title: r`Existence ou unicité`, prompt: r`Le corollaire du théorème des valeurs intermédiaires permet d'affirmer l'... d'une solution lorsque $f$ est continue et strictement monotone. Compléter par un mot.`, type: "short", answer: { type: "short", accepted: ["unicite"] }, difficulty: 1 },
    { title: r`Solution d'une équation affine avec paramètre`, prompt: r`Soit $f$ la fonction définie sur $\mathbb{R}$ par $f(x)=5x+2$. Pour tout réel $k$, l'équation $f(x)=k$ admet une unique solution. Exprimer cette solution en fonction de $k$.`, type: "expression", answer: { type: "expression", expected: "(k-2)/5", variable: "k" }, difficulty: 1 },
    { title: r`Stricte monotonie de la fonction carré`, prompt: r`Soit $f$ la fonction définie sur $[0\,;\,+\infty[$ par $f(x)=x^2$. Quelle affirmation est vraie ?`, type: "qcm", options: [r`$f$ est continue et strictement croissante sur $[0\,;\,+\infty[$ ; pour tout $k \ge 0$, l'équation $f(x)=k$ admet l'unique solution $\sqrt{k}$ dans $[0\,;\,+\infty[$.`, r`$f$ est strictement croissante sur $[0\,;\,+\infty[$ et l'équation $f(x)=4$ admet deux solutions dans $[0\,;\,+\infty[$.`, r`$f$ n'est pas continue sur $[0\,;\,+\infty[$.`, r`Pour $k<0$, l'équation $f(x)=k$ admet une unique solution dans $[0\,;\,+\infty[$.`], answer: { type: "qcm", correct: [0] }, difficulty: 2 },
    { title: r`Résoudre $x^3+x=10$ sur $\mathbb{R}$`, prompt: r`Soit $f$ la fonction définie sur $\mathbb{R}$ par $f(x)=x^3+x$. L'équation $f(x)=10$ admet une unique solution dans $\mathbb{R}$. Déterminer cette solution.`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 2 },
    { title: r`Solution unique de l'équation $f(x)=\frac13$`, prompt: r`Soit $f$ la fonction définie sur $]0\,;\,+\infty[$ par $f(x)=\frac1x$. Quelle est la solution de l'équation $f(x)=\frac13$ ?`, type: "qcm", options: [r`$3$`, r`$-3$`, r`$\frac13$`, r`aucune solution`], answer: { type: "qcm", correct: [0] }, difficulty: 2 },
    { title: r`Hypothèse du corollaire`, prompt: r`Le corollaire du théorème des valeurs intermédiaires s'applique sur un intervalle $[a\,;\,b]$ où $f$ est continue et strictement ... . Compléter par un mot.`, type: "short", answer: { type: "short", accepted: ["monotone"] }, difficulty: 2 },
    { title: r`Solution de $\sqrt{x}=k$ avec paramètre`, prompt: r`Soit $f$ la fonction définie sur $[0\,;\,+\infty[$ par $f(x)=\sqrt{x}$. Pour tout réel $k \ge 0$, l'équation $f(x)=k$ admet une unique solution. Exprimer cette solution en fonction de $k$.`, type: "expression", answer: { type: "expression", expected: "k^2", variable: "k" }, difficulty: 3 },
    { title: r`Étude de la fonction cube`, prompt: r`Soit $f$ la fonction définie sur $\mathbb{R}$ par $f(x)=x^3$. Quelles affirmations sont vraies ?`, type: "multi", options: [r`$f$ est continue sur $\mathbb{R}$.`, r`$f$ est strictement croissante sur $\mathbb{R}$.`, r`Pour tout réel $k$, l'équation $f(x)=k$ admet une unique solution dans $\mathbb{R}$.`, r`L'équation $f(x)=8$ admet deux solutions dans $\mathbb{R}$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 3 },
    { title: r`Résoudre $x^5+x^3+x+42=0$`, prompt: r`Soit $f$ la fonction définie sur $\mathbb{R}$ par $f(x)=x^5+x^3+x+42$. L'équation $f(x)=0$ admet une unique solution dans $\mathbb{R}$. Déterminer cette solution.`, type: "numeric", answer: { type: "numeric", value: -2 }, difficulty: 3 },
    { title: r`Racine exacte de $x^3-3x=0$ sur $[1\,;\,+\infty[$`, prompt: r`Soit $f$ la fonction définie sur $[1\,;\,+\infty[$ par $f(x)=x^3-3x$. L'équation $f(x)=0$ admet une unique solution $\alpha$ dans $[1\,;\,+\infty[$. Donner la valeur exacte de $\alpha$.`, type: "expression", answer: { type: "expression", expected: "sqrt(3)", variable: "x" }, difficulty: 3 },
    { title: r`Nombre de solutions de $f(x)=0$ sur $[-1\,;\,2]$`, prompt: r`Soit $f$ la fonction définie sur $[-1\,;\,2]$ par $f(x)=x^3-3x+1$. Quel est le nombre exact de solutions de l'équation $f(x)=0$ dans $[-1\,;\,2]$ ?`, type: "qcm", options: [r`$0$`, r`$1$`, r`$2$`, r`$3$`], answer: { type: "qcm", correct: [2] }, difficulty: 4 },
    { title: r`Étude d'un polynôme de degré trois`, prompt: r`Soit $f$ la fonction définie sur $[-1\,;\,2]$ par $f(x)=x^3-3x+1$. Quelles affirmations sont vraies ?`, type: "multi", options: [r`$f$ est continue sur $[-1\,;\,2]$.`, r`$f$ est strictement décroissante sur $[-1\,;\,1]$.`, r`L'équation $f(x)=0$ admet exactement une solution dans $[-1\,;\,2]$.`, r`L'équation $f(x)=0$ admet exactement une solution dans $[1\,;\,2]$.`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 4 },
    { title: r`Résoudre $x^3+3x^2+3x=26$`, prompt: r`Soit $f$ la fonction définie sur $\mathbb{R}$ par $f(x)=x^3+3x^2+3x$. L'équation $f(x)=26$ admet une unique solution dans $\mathbb{R}$. Déterminer cette solution.`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 4 },
    { title: r`Somme des parties entières de deux solutions`, prompt: r`Soit $f$ la fonction définie sur $[-1\,;\,2]$ par $f(x)=x^3-3x+1$. L'équation $f(x)=0$ admet exactement deux solutions dans $[-1\,;\,2]$. Calculer la somme de leurs parties entières.`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 4 },
    { title: r`Solution d'une équation homographique avec paramètre`, prompt: r`Soit $f$ la fonction définie sur $]1\,;\,+\infty[$ par $f(x)=\frac{x+1}{x-1}$. Pour tout réel $k>1$, l'équation $f(x)=k$ admet une unique solution. Exprimer cette solution en fonction de $k$.`, type: "expression", answer: { type: "expression", expected: "(k+1)/(k-1)", variable: "k" }, difficulty: 5 },
    { title: r`Image d'un intervalle par un polynôme`, prompt: r`Soit $f$ la fonction définie sur $[-1\,;\,2]$ par $f(x)=x^3-3x+1$. Quelles affirmations sont vraies ?`, type: "multi", options: [r`$f$ est continue et strictement décroissante sur $[-1\,;\,1]$.`, r`Pour tout $k \in [-1\,;\,3]$, l'équation $f(x)=k$ admet au moins une solution dans $[-1\,;\,2]$.`, r`L'équation $f(x)=0$ admet exactement une solution dans $[-1\,;\,1]$.`, r`L'équation $f(x)=2$ admet exactement une solution dans $[-1\,;\,2]$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 5 },
    { title: r`Valeurs entières du paramètre pour deux solutions`, prompt: r`Soit $m$ un réel. Déterminer le nombre de valeurs entières de $m$ pour lesquelles l'équation $x^3-3x+1=m$ admet exactement deux solutions dans $[-1\,;\,2]$.`, type: "numeric", answer: { type: "numeric", value: 4 }, difficulty: 6 },
    { title: r`Nombre de solutions dans $\mathbb{R}$`, prompt: r`Soit $f$ la fonction définie sur $\mathbb{R}$ par $f(x)=x^3-3x+1$. Quelle affirmation est vraie ?`, type: "qcm", options: [r`L'équation $f(x)=0$ admet une seule solution dans $\mathbb{R}$.`, r`L'équation $f(x)=0$ admet exactement trois solutions dans $\mathbb{R}$.`, r`$f$ est strictement croissante sur $\mathbb{R}$.`, r`Pour tout réel $k$, l'équation $f(x)=k$ admet exactement une solution dans $\mathbb{R}$.`], answer: { type: "qcm", correct: [1] }, difficulty: 6 },
  ],
  "1re-etude-fonctions-p7-s0": [
    { title: r`Première étape d'un problème d'optimisation`, prompt: r`Dans un problème d'optimisation, quelle est la première étape de la démarche présentée dans le cours ?`, type: "qcm", options: [r`Calculer immédiatement la dérivée de la grandeur à optimiser, sans se préoccuper de l'intervalle des valeurs possibles.`, r`Dresser le tableau de variations de la grandeur à optimiser sur son intervalle d'étude.`, r`Choisir la variable et exprimer la grandeur à optimiser en fonction de cette variable.`, r`Comparer les valeurs de la grandeur aux bornes de l'intervalle pour conclure.`], answer: { type: "qcm", correct: [2] }, difficulty: 1 },
    { title: r`Minimum de x² - 8x + 3`, prompt: r`Soit $G(x)=x^2-8x+3$ définie sur $\mathbb{R}$. Donner la valeur minimale de $G$.`, type: "numeric", answer: { type: "numeric", value: -13 }, difficulty: 1 },
    { title: r`Intervalle de validité avant l'étude`, prompt: r`Vrai ou faux : dans un problème d'optimisation, il faut déterminer l'intervalle $I$ des valeurs possibles de la variable $x$ avant d'étudier le signe de $G'(x)$. Répondre par « vrai » ou « faux ».`, type: "short", answer: { type: "short", accepted: ["vrai"] }, difficulty: 1 },
    { title: r`Changement de signe de la dérivée`, prompt: r`Soit $G$ une fonction dérivable sur un intervalle $I$. Sa dérivée $G'$ s'annule en $x_0\in I$ en changeant de signe : elle est négative avant $x_0$ et positive après $x_0$. Que peut-on conclure ?`, type: "qcm", options: [r`$G$ admet un maximum en $x_0$, car la dérivée s'annule en changeant de signe.`, r`$G$ est constante sur $I$.`, r`$G$ n'admet pas d'extremum en $x_0$.`, r`$G$ admet un minimum en $x_0$.`], answer: { type: "qcm", correct: [3] }, difficulty: 1 },
    { title: r`Aire maximale d'un rectangle de périmètre 24`, prompt: r`Un rectangle a un périmètre de $24$ cm. On note $x$ la largeur du rectangle, en cm, de sorte que sa longueur vaut $12-x$. Donner la valeur de $x$ qui maximise l'aire du rectangle.`, type: "numeric", answer: { type: "numeric", value: 6 }, difficulty: 2 },
    { title: r`Aire maximale d'un enclos adossé à un mur`, prompt: r`Un enclos rectangulaire est adossé à un mur. On dispose de $36$ m de grillage pour les trois autres côtés. On note $x$ la largeur, en m, mesurée perpendiculairement au mur. Donner l'aire maximale de l'enclos, en m².`, type: "numeric", answer: { type: "numeric", value: 162 }, difficulty: 2 },
    { title: r`Étude de G'(x) = -2x + 4 sur [0 ; 5]`, prompt: r`Soit $G$ une fonction dérivable sur $[0\,;\,5]$ telle que $G'(x)=-2x+4$ pour tout $x\in[0\,;\,5]$. Que peut-on affirmer ?`, type: "qcm", options: [r`$G$ admet un maximum en $x=2$.`, r`$G$ admet un minimum en $x=2$.`, r`$G$ admet un maximum en $x=4$.`, r`$G$ est croissante sur tout l'intervalle $[0\,;\,5]$, car sa dérivée est positive sur cet intervalle.`], answer: { type: "qcm", correct: [0] }, difficulty: 2 },
    { title: r`Minimum de x + 9/x sur ]0 ; +∞[`, prompt: r`Soit $G(x)=x+\dfrac{9}{x}$ pour $x\in]0\,;\,+\infty[$. Donner la valeur minimale de $G$ sur cet intervalle.`, type: "numeric", answer: { type: "numeric", value: 6 }, difficulty: 2 },
    { title: r`Étapes de la méthode d'optimisation`, prompt: r`Parmi les affirmations suivantes, lesquelles font partie de la démarche d'optimisation présentée dans le cours ? Cocher toutes les bonnes réponses.`, type: "multi", options: [r`Choisir la variable et exprimer la grandeur à optimiser en fonction de cette variable.`, r`Déterminer l'intervalle des valeurs possibles de la variable.`, r`Étudier le signe de la dérivée et dresser le tableau de variations.`, r`Se contenter de résoudre $G'(x)=0$, sans vérifier l'intervalle ni le changement de signe.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 3 },
    { title: r`Aire d'un rectangle de dimensions x et 8 - x`, prompt: r`Un rectangle a pour dimensions $x$ et $8-x$, où $x\in]0\,;\,8[$. Donner l'expression développée et réduite de son aire $A(x)$ en fonction de $x$.`, type: "expression", answer: { type: "expression", expected: "8*x-x^2", variable: "x" }, difficulty: 3 },
    { title: r`Surface minimale d'une boîte sans couvercle`, prompt: r`Une boîte sans couvercle a une base carrée de côté $x$ (en cm) et une hauteur $h$ (en cm). Son volume est $108$ cm³. La surface formée du fond et des quatre faces latérales vaut $S(x)=x^2+4xh$. Donner la surface minimale, en cm².`, type: "numeric", answer: { type: "numeric", value: 108 }, difficulty: 3 },
    { title: r`Signe d'une dérivée avec un facteur sans racine`, prompt: r`On cherche à minimiser une grandeur $S$ sur $]0\,;\,+\infty[$ et on obtient $S'(x)=\dfrac{2(x-3)(x^2+3x+9)}{x^2}$. Que peut-on conclure ?`, type: "qcm", options: [r`$S$ est maximale en $x=3$.`, r`$S$ est minimale en $x=3$.`, r`$S$ est minimale en $x=9$.`, r`$S$ n'admet aucun extremum sur $]0\,;\,+\infty[$, car le facteur $x^2+3x+9$ ne s'annule jamais.`], answer: { type: "qcm", correct: [1] }, difficulty: 3 },
    { title: r`Annulation sans changement de signe`, prompt: r`Vrai ou faux : si $G'$ s'annule en $x_0\in I$ sans changer de signe, alors $G$ admet un extremum en $x_0$. Répondre par « vrai » ou « faux ».`, type: "short", answer: { type: "short", accepted: ["faux"] }, difficulty: 4 },
    { title: r`Volume maximal d'une boîte fabriquée dans une plaque de 12 cm`, prompt: r`Dans une plaque carrée de côté $12$ cm, on découpe un carré de côté $x$ (en cm) à chaque coin, puis on plie pour obtenir une boîte sans couvercle. Le volume, en cm³, est $V(x)=x(12-2x)^2$ pour $x\in]0\,;\,6[$. Donner le volume maximal, en cm³.`, type: "numeric", answer: { type: "numeric", value: 128 }, difficulty: 4 },
    { title: r`Changement de signe et extremum`, prompt: r`Parmi les affirmations suivantes, lesquelles sont vraies ? Cocher toutes les bonnes réponses.`, type: "multi", options: [r`Si $G'$ s'annule en changeant de signe de $+$ à $-$ en $x_0\in I$, alors $G$ admet un maximum en $x_0$.`, r`Si $G'$ s'annule en changeant de signe de $-$ à $+$ en $x_0\in I$, alors $G$ admet un minimum en $x_0$.`, r`Il faut vérifier que $x_0$ appartient à l'intervalle $I$ des valeurs possibles.`, r`La valeur optimale de $G$ est toujours égale à la valeur de $x$ qui réalise l'optimum.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 4 },
    { title: r`Surface minimale d'une boîte fermée de volume 64 cm³`, prompt: r`Une boîte parallélépipédique à base carrée a un côté de base $x$ (en cm) et une hauteur $h$ (en cm). Son volume est $64$ cm³. La surface totale (fond, couvercle et quatre faces latérales) vaut $S(x)=2x^2+4xh$. Donner la surface totale minimale, en cm².`, type: "numeric", answer: { type: "numeric", value: 96 }, difficulty: 4 },
    { title: r`Valeur minimale de x² + 16/x`, prompt: r`Soit $G(x)=x^2+\dfrac{16}{x}$ pour $x\in]0\,;\,+\infty[$. Quelle est la valeur minimale de $G$ sur cet intervalle ?`, type: "qcm", options: [r`$4$`, r`$8$`, r`$12$`, r`$16$`], answer: { type: "qcm", correct: [2] }, difficulty: 5 },
    { title: r`Bornes de l'intervalle et sens de variation`, prompt: r`Parmi les affirmations suivantes, lesquelles sont vraies ? Cocher toutes les bonnes réponses.`, type: "multi", options: [r`Si $G'$ reste strictement positive sur un intervalle fermé $[a\,;\,b]$, alors le minimum de $G$ sur $[a\,;\,b]$ est atteint en $a$.`, r`Si $G'$ s'annule en $x_0$ sans changer de signe, alors $G$ admet un extremum en $x_0$.`, r`Si $G'$ change de signe de $+$ à $-$ en $x_0$, alors $G$ admet un maximum en $x_0$.`, r`Si $G'$ change de signe de $-$ à $+$ en $x_0$, alors $G$ admet un maximum en $x_0$.`], answer: { type: "multi", correct: [0, 2] }, difficulty: 5 },
    { title: r`Rayon minimal d'un récipient cylindrique sans couvercle`, prompt: r`Un récipient cylindrique sans couvercle a un rayon $r$ (en cm) et une hauteur $h$ (en cm). Son volume est $64\pi$ cm³. La surface formée du fond et de la face latérale vaut $S(r)=\pi r^2+2\pi r h$. La surface minimale s'écrit $k\pi$ cm². Donner la valeur de $k$.`, type: "numeric", answer: { type: "numeric", value: 48 }, difficulty: 6 },
    { title: r`Volume d'une boîte fabriquée dans une plaque de 10 cm`, prompt: r`Dans une plaque carrée de côté $10$ cm, on découpe un carré de côté $x$ (en cm) à chaque coin, puis on plie pour obtenir une boîte sans couvercle. Le volume est $V(x)=x(10-2x)^2$ pour $x\in]0\,;\,5[$. Donner l'expression développée et réduite de $V(x)$ en fonction de $x$.`, type: "expression", answer: { type: "expression", expected: "4*x^3-40*x^2+100*x", variable: "x" }, difficulty: 6 },
  ],
  "1re-etude-fonctions-p8-s0": [
    { title: r`Lecture d'un encadrement`, prompt: r`Soit $f$ une fonction définie sur un intervalle $I$, de minimum $m$ et de maximum $M$ sur $I$. Pour tout $x \in I$, on a :`, type: "qcm", options: [r`$m \le f(x) \le M$`, r`$f(x) \le m \le M$`, r`$f(x) \le m$`, r`$f(x) \ge M$`], answer: { type: "qcm", correct: [0] }, difficulty: 1 },
    { title: r`Minimum lu sur un tableau de variations`, prompt: r`Une fonction $f$ est définie sur $\mathbb{R}$. Son tableau de variations indique que $f$ est décroissante sur $]-\infty\,;\,0]$ et croissante sur $[0\,;\,+\infty[$, avec $f(0) = -3$. Quel est le minimum de $f$ sur $\mathbb{R}$ ?`, type: "numeric", answer: { type: "numeric", value: -3 }, difficulty: 1 },
    { title: r`Minimum de $x + \frac{1}{x}$`, prompt: r`Sur $]0\,;\,+\infty[$, le minimum de la fonction $f(x) = x + \frac{1}{x}$ vaut :`, type: "qcm", options: [r`$0$`, r`$1$`, r`$2$`, r`$4$`], answer: { type: "qcm", correct: [2] }, difficulty: 1 },
    { title: r`Minimum d'un trinôme`, prompt: r`Soit $f$ la fonction définie sur $\mathbb{R}$ par $f(x) = x^2 - 4x + 5$. Quel est le minimum de $f$ sur $\mathbb{R}$ ?`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 1 },
    { title: r`Inégalités vraies pour tout réel`, prompt: r`Parmi les inégalités suivantes, lesquelles sont vraies pour tout réel $x$ ?`, type: "multi", options: [r`$x^2 + 1 \ge 2x$`, r`$x^2 + 1 \ge 1$`, r`$x^2 + 1 \le 2x$`, r`$x^2 + 1 \ge x$`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 2 },
    { title: r`Maximum de $\frac{x}{x^2+1}$`, prompt: r`Soit $f$ la fonction définie sur $\mathbb{R}$ par $f(x) = \frac{x}{x^2+1}$. Quel est le maximum de $f$ sur $\mathbb{R}$ ?`, type: "numeric", answer: { type: "numeric", value: 0.5 }, difficulty: 2 },
    { title: r`Minimum de $x^2 - 6x + 11$`, prompt: r`Soit $f$ la fonction définie sur $\mathbb{R}$ par $f(x) = x^2 - 6x + 11$. Quel est le minimum de $f$ sur $\mathbb{R}$ ?`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 2 },
    { title: r`Égalité $x + \frac{1}{x} = 2$`, prompt: r`Soit $f(x) = x + \frac{1}{x}$ définie sur $]0\,;\,+\infty[$. L'égalité $f(x) = 2$ a lieu :`, type: "qcm", options: [r`pour tout $x > 0$`, r`uniquement pour $x = 1$`, r`uniquement pour $x = 2$`, r`pour aucun $x > 0$`], answer: { type: "qcm", correct: [1] }, difficulty: 2 },
    { title: r`Équivalence de $x^2 + 1 \ge 2x$`, prompt: r`Pour tout réel $x$, l'inégalité $x^2 + 1 \ge 2x$ équivaut à :`, type: "qcm", options: [r`$(x - 1)^2 \ge 0$`, r`$(x + 1)^2 \ge 0$`, r`$(x - 1)^2 \le 0$`, r`$(x + 1)^2 \le 0$`], answer: { type: "qcm", correct: [0] }, difficulty: 3 },
    { title: r`Propriétés d'un encadrement`, prompt: r`Soit $f$ une fonction définie sur un intervalle $I$, de minimum $m$ et de maximum $M$ sur $I$. Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`Pour tout $x \in I$, $m \le f(x) \le M$.`, r`Si $f(x) \ge 0$ pour tout $x \in I$, alors $m \ge 0$.`, r`Le minimum $m$ est toujours atteint en $x = 0$.`, r`Si $M < 0$, alors $f(x) < 0$ pour tout $x \in I$.`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 3 },
    { title: r`Maximum de $x^3 - 3x$ sur $[-2\,;\,2]$`, prompt: r`Soit $f$ la fonction définie sur $[-2\,;\,2]$ par $f(x) = x^3 - 3x$. Quel est le maximum de $f$ sur $[-2\,;\,2]$ ?`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 3 },
    { title: r`Minimum de $x^4 - 2x^2$`, prompt: r`Soit $f$ la fonction définie sur $\mathbb{R}$ par $f(x) = x^4 - 2x^2$. Quel est le minimum de $f$ sur $\mathbb{R}$ ?`, type: "numeric", answer: { type: "numeric", value: -1 }, difficulty: 3 },
    { title: r`Encadrement de $\frac{x}{x^2+1}$`, prompt: r`Soit $f(x) = \frac{x}{x^2+1}$ définie sur $\mathbb{R}$. Pour tout réel $x$, on a :`, type: "qcm", options: [r`$-\frac{1}{2} \le f(x) \le \frac{1}{2}$`, r`$0 \le f(x) \le 1$`, r`$f(x) \ge \frac{1}{2}$`, r`$f(x) \le -\frac{1}{2}$`], answer: { type: "qcm", correct: [0] }, difficulty: 4 },
    { title: r`Constante de Lipschitz pour $x^2$ sur $[1\,;\,2]$`, prompt: r`Pour tous réels $x$ et $y$ de $[1\,;\,2]$, on a $|x^2 - y^2| \le k|x - y|$. Quelle est la plus petite constante $k$ possible ?`, type: "qcm", options: [r`$2$`, r`$3$`, r`$4$`, r`$5$`], answer: { type: "qcm", correct: [2] }, difficulty: 4 },
    { title: r`Propriétés de $\frac{x}{x^2+1}$`, prompt: r`Soit $f$ la fonction définie sur $\mathbb{R}$ par $f(x) = \frac{x}{x^2+1}$. Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`$f$ est impaire.`, r`Pour tout réel $x$, $|f(x)| \le \frac{1}{2}$.`, r`$f$ atteint son maximum $\frac{1}{2}$ en $x = 1$.`, r`Pour tout réel $x$, $f(x) \ge \frac{1}{2}$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 4 },
    { title: r`Solutions de $f(x) = \frac{1}{4}$`, prompt: r`Soit $f(x) = \frac{x}{x^2+1}$ définie sur $\mathbb{R}$. Combien l'équation $f(x) = \frac{1}{4}$ possède-t-elle de solutions réelles ?`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 4 },
    { title: r`Méthode de la différence`, prompt: r`Pour démontrer que $f(x) \ge g(x)$ pour tout $x \in I$, on pose $h = f - g$. Il suffit de montrer que :`, type: "qcm", options: [r`le maximum de $h$ sur $I$ est positif ou nul`, r`$h$ est croissante sur $I$`, r`$h(0) \ge 0$`, r`le minimum de $h$ sur $I$ est positif ou nul`], answer: { type: "qcm", correct: [3] }, difficulty: 5 },
    { title: r`Points où le maximum est atteint`, prompt: r`Soit $f(x) = x^3 - 3x$ définie sur $[-2\,;\,2]$. Le maximum de $f$ sur $[-2\,;\,2]$ est atteint :`, type: "qcm", options: [r`uniquement en $x = -1$`, r`uniquement en $x = 2$`, r`en $x = -1$ et en $x = 2$`, r`en $x = 1$`], answer: { type: "qcm", correct: [2] }, difficulty: 5 },
    { title: r`Variations et encadrement de $x^3 - 3x$`, prompt: r`Soit $f(x) = x^3 - 3x$ définie sur $[-2\,;\,2]$. Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`$f$ est croissante sur $[-2\,;\,-1]$.`, r`$f$ est décroissante sur $[-1\,;\,1]$.`, r`Pour tout $x \in [-2\,;\,2]$, $-2 \le f(x) \le 2$.`, r`$f$ est croissante sur $[-1\,;\,2]$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 6 },
    { title: r`Nombre de solutions de $x^3 - 3x = 0$`, prompt: r`Soit $f(x) = x^3 - 3x$. Combien l'équation $f(x) = 0$ possède-t-elle de solutions dans l'intervalle $[-2\,;\,2]$ ?`, type: "numeric", answer: { type: "numeric", value: 3 }, difficulty: 6 },
  ],
  "1re-etude-fonctions-p8-s1": [
    { title: r`Minimum strictement positif`, prompt: r`Soit $f$ une fonction définie sur un intervalle $I$. Si le minimum de $f$ sur $I$ est strictement positif, alors :`, type: "qcm", options: [r`$f(x) > 0$ pour tout $x \in I$`, r`$f(x) < 0$ pour tout $x \in I$`, r`$f$ s'annule une fois sur $I$`, r`$f(x) \ge 1$ pour tout $x \in I$`], answer: { type: "qcm", correct: [0] }, difficulty: 1 },
    { title: r`Équation $x^2 - 4x + 5 = 0$`, prompt: r`Soit $f(x) = x^2 - 4x + 5$. Combien l'équation $f(x) = 0$ possède-t-elle de solutions réelles ?`, type: "numeric", answer: { type: "numeric", value: 0 }, difficulty: 1 },
    { title: r`Zéro d'une fonction croissante`, prompt: r`Soit $f$ une fonction continue sur $[-2\,;\,3]$, strictement croissante, avec $f(-2) = -1$ et $f(3) = 4$. Alors :`, type: "qcm", options: [r`$f(x) > 0$ pour tout $x \in [-2\,;\,3]$`, r`$f$ s'annule exactement une fois sur $[-2\,;\,3]$`, r`$f$ ne s'annule jamais sur $[-2\,;\,3]$`, r`$f$ s'annule exactement deux fois sur $[-2\,;\,3]$`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Plus petite solution de $x^2 - 2x - 3 = 0$`, prompt: r`Donner la plus petite solution de l'équation $x^2 - 2x - 3 = 0$.`, type: "numeric", answer: { type: "numeric", value: -1 }, difficulty: 1 },
    { title: r`Fonctions strictement positives`, prompt: r`Parmi les fonctions suivantes, lesquelles sont strictement positives sur $\mathbb{R}$ ?`, type: "multi", options: [r`$f(x) = x^2 + 1$`, r`$f(x) = x^2 - 2x + 2$`, r`$f(x) = x^2 - 4x + 3$`, r`$f(x) = x^4 + 1$`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 2 },
    { title: r`Unicité par décroissance stricte`, prompt: r`Soit $f$ une fonction continue et strictement décroissante sur $[-1\,;\,4]$, avec $f(-1) = 6$ et $f(4) = -3$. Combien l'équation $f(x) = 0$ possède-t-elle de solutions sur $[-1\,;\,4]$ ?`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 2 },
    { title: r`Nombre de zéros d'après un tableau`, prompt: r`Le tableau de variations d'une fonction $f$ sur $\mathbb{R}$ indique que $f$ est croissante sur $]-\infty\,;\,-2]$, décroissante sur $[-2\,;\,1]$, croissante sur $[1\,;\,+\infty[$, avec $f(-2) = 5$, $f(1) = -4$, $\lim_{x \to -\infty} f(x) = -\infty$ et $\lim_{x \to +\infty} f(x) = +\infty$. Combien l'équation $f(x) = 0$ possède-t-elle de solutions réelles ?`, type: "numeric", answer: { type: "numeric", value: 3 }, difficulty: 2 },
    { title: r`Signe d'après les variations`, prompt: r`Sur $[-3\,;\,2]$, une fonction continue $f$ décroît de $4$ à $-1$, puis croît de $-1$ à $5$. Le signe de $f$ sur $[-3\,;\,2]$ est le suivant :`, type: "qcm", options: [r`$f(x) > 0$ pour tout $x \in [-3\,;\,2]$`, r`$f(x) < 0$ pour tout $x \in [-3\,;\,2]$`, r`$f(x)$ est négative sur un intervalle contenant le minimum, positive ailleurs`, r`$f(x)$ est positive sur un intervalle contenant le minimum, négative ailleurs`], answer: { type: "qcm", correct: [2] }, difficulty: 2 },
    { title: r`Signe de $x^3 + 1$`, prompt: r`Soit $f(x) = x^3 + 1$ définie sur $\mathbb{R}$. À l'aide de ses variations, on peut affirmer que :`, type: "qcm", options: [r`$f$ est strictement croissante et s'annule en $x = -1$`, r`$f$ est strictement décroissante et s'annule en $x = 1$`, r`$f$ est croissante et ne s'annule jamais`, r`$f$ est décroissante puis croissante`], answer: { type: "qcm", correct: [0] }, difficulty: 3 },
    { title: r`Signe et variations : affirmations générales`, prompt: r`Soit $f$ une fonction dérivable sur un intervalle $I$. Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`Si $f'(x) > 0$ sur $I$, alors $f$ est strictement croissante sur $I$.`, r`Si le minimum de $f$ sur $I$ est strictement positif, alors $f(x) > 0$ pour tout $x \in I$.`, r`Si $f$ est strictement croissante sur $I$ et change de signe, alors $f$ s'annule exactement une fois sur $I$.`, r`Si $f$ est strictement croissante sur $I$, alors $f(x) > 0$ pour tout $x \in I$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 3 },
    { title: r`Solutions de $x^3 - 3x + 4 = 0$`, prompt: r`Soit $f(x) = x^3 - 3x + 4$. Combien l'équation $f(x) = 0$ possède-t-elle de solutions réelles ?`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 3 },
    { title: r`Solutions de $x^3 - 3x + 2 = 0$`, prompt: r`Soit $f(x) = x^3 - 3x + 2$. Combien l'équation $f(x) = 0$ possède-t-elle de solutions réelles distinctes ?`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 3 },
    { title: r`Deux zéros d'après le tableau`, prompt: r`Soit $f$ une fonction continue sur $\mathbb{R}$, strictement décroissante sur $]-\infty\,;\,0]$ et strictement croissante sur $[0\,;\,+\infty[$, avec $f(0) = -2$ et $\lim_{x \to \pm\infty} f(x) = +\infty$. Combien l'équation $f(x) = 0$ possède-t-elle de solutions ?`, type: "qcm", options: [r`$0$`, r`$1$`, r`$2$`, r`$3$`], answer: { type: "qcm", correct: [2] }, difficulty: 4 },
    { title: r`Extrema locaux de $x^3 - 3x$`, prompt: r`Soit $f(x) = x^3 - 3x$ définie sur $\mathbb{R}$. Laquelle des affirmations suivantes est vraie ?`, type: "qcm", options: [r`$f$ est strictement croissante sur $\mathbb{R}$`, r`$f$ admet un maximum local en $x = -1$ et un minimum local en $x = 1$`, r`$f$ est strictement décroissante sur $\mathbb{R}$`, r`$f$ admet un minimum local en $x = -1$ et un maximum local en $x = 1$`], answer: { type: "qcm", correct: [1] }, difficulty: 4 },
    { title: r`Lecture complète d'un tableau de variations`, prompt: r`Soit $f$ une fonction dérivable sur $\mathbb{R}$, croissante sur $]-\infty\,;\,-2]$, décroissante sur $[-2\,;\,1]$, croissante sur $[1\,;\,+\infty[$, avec $f(-2) = 4$, $f(1) = 0$, $\lim_{x \to -\infty} f(x) = -\infty$ et $\lim_{x \to +\infty} f(x) = +\infty$. Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`L'équation $f(x) = 0$ possède exactement deux solutions réelles distinctes.`, r`$f(x) > 0$ pour tout $x \in ]1\,;\,+\infty[$.`, r`$f(x) < 0$ pour tout $x \in ]-\infty\,;\,-2]$.`, r`L'équation $f(x) = 0$ possède une unique solution sur $[-2\,;\,1]$.`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 4 },
    { title: r`Paramètre $m$ pour une solution unique`, prompt: r`Soit $m$ un entier compris entre $-3$ et $3$, et $f_m(x) = x^3 - 3x + m$. Combien de valeurs de $m$ donnent exactement une solution réelle à l'équation $f_m(x) = 0$ ?`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 4 },
    { title: r`Solutions de $x + \frac{1}{x} = \frac{5}{2}$`, prompt: r`Soit $f(x) = x + \frac{1}{x}$ définie sur $]0\,;\,+\infty[$. Combien l'équation $f(x) = \frac{5}{2}$ possède-t-elle de solutions ?`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 5 },
    { title: r`Nombre de solutions de $f(x) = k$`, prompt: r`Le tableau de variations d'une fonction $f$ sur $\mathbb{R}$ indique que $f$ est croissante sur $]-\infty\,;\,-1]$, décroissante sur $[-1\,;\,2]$, croissante sur $[2\,;\,+\infty[$, avec $f(-1) = 3$, $f(2) = -1$, $\lim_{x \to -\infty} f(x) = -\infty$ et $\lim_{x \to +\infty} f(x) = +\infty$. Pour quelles valeurs du réel $k$ l'équation $f(x) = k$ possède-t-elle exactement trois solutions ?`, type: "qcm", options: [r`$k < -1$`, r`$k > 3$`, r`$k = -1$ ou $k = 3$`, r`$-1 < k < 3$`], answer: { type: "qcm", correct: [3] }, difficulty: 5 },
    { title: r`Étude du signe de $x^3 - 3x + 1$`, prompt: r`Soit $f(x) = x^3 - 3x + 1$. Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`$f$ est strictement croissante sur $]-\infty\,;\,-1]$ et sur $[1\,;\,+\infty[$.`, r`$f$ est strictement décroissante sur $[-1\,;\,1]$.`, r`L'équation $f(x) = 0$ possède trois solutions réelles distinctes.`, r`$f(x) > 0$ pour tout $x \in \mathbb{R}$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 6 },
    { title: r`Solutions de $x^3 - 3x + 1 = 2$`, prompt: r`Soit $f(x) = x^3 - 3x + 1$. Combien l'équation $f(x) = 2$ possède-t-elle de solutions réelles ?`, type: "numeric", answer: { type: "numeric", value: 3 }, difficulty: 6 },
  ],
  "2nde-variations-p7-s0": [
    { title: r`Parité de la fonction carré`, prompt: r`La fonction $f$ définie sur $\mathbb{R}$ par $f(x)=x^2$ est-elle paire ou impaire ? Répondre par un seul mot.`, type: "short", answer: { type: "short", accepted: ["paire"] }, difficulty: 1 },
    { title: r`Identifier une fonction impaire`, prompt: r`Parmi les fonctions suivantes définies sur $\mathbb{R}$, laquelle est impaire ?`, type: "qcm", options: [r`$f(x)=x^2$`, r`$f(x)=\lvert x \rvert$`, r`$f(x)=x^3$`, r`$f(x)=x+1$`], answer: { type: "qcm", correct: [2] }, difficulty: 1 },
    { title: r`Calcul avec une fonction impaire`, prompt: r`Soit $f$ une fonction impaire définie sur $\mathbb{R}$ telle que $f(3)=7$. Quelle est la valeur de $f(-3)$ ?`, type: "numeric", answer: { type: "numeric", value: -7 }, difficulty: 1 },
    { title: r`Parité de la fonction racine carrée`, prompt: r`Vrai ou faux : la fonction $f$ définie sur $[0\,;\,+\infty[$ par $f(x)=\sqrt{x}$ est paire.`, type: "short", answer: { type: "short", accepted: ["faux", "fausse"] }, difficulty: 1 },
    { title: r`Parité de $f(x)=x^2+x$`, prompt: r`La fonction $f$ définie sur $\mathbb{R}$ par $f(x)=x^2+x$ est :`, type: "qcm", options: [r`ni paire ni impaire`, r`paire`, r`impaire`, r`à la fois paire et impaire`], answer: { type: "qcm", correct: [0] }, difficulty: 2 },
    { title: r`Valeur en $-4$ d'une fonction paire`, prompt: r`Soit $f$ une fonction paire définie sur $\mathbb{R}$. On sait que $f(-4)=9$. Quelle est la valeur de $f(4)$ ?`, type: "numeric", answer: { type: "numeric", value: 9 }, difficulty: 2 },
    { title: r`Parité de la fonction inverse`, prompt: r`On considère la fonction $f$ définie sur $\mathbb{R}^*$ par $f(x)=\frac{1}{x}$. Que peut-on affirmer ?`, type: "qcm", options: [r`elle est paire car $f(-x)=f(x)$`, r`elle est impaire car $f(-x)=-f(x)$`, r`elle n'est ni paire ni impaire car $0$ n'appartient pas à son domaine`, r`elle est à la fois paire et impaire`], answer: { type: "qcm", correct: [1] }, difficulty: 2 },
    { title: r`Valeur de $f(-3)$ pour $f(x)=\frac{1}{x^2+1}$`, prompt: r`On considère la fonction $f$ définie sur $\mathbb{R}$ par $f(x)=\frac{1}{x^2+1}$. Quelle est la valeur exacte de $f(-3)$ ?`, type: "numeric", answer: { type: "numeric", value: 0.1 }, difficulty: 2 },
    { title: r`Somme de valeurs d'une fonction impaire`, prompt: r`Soit $f$ une fonction impaire définie sur $\mathbb{R}$ telle que $f(5)=-3$ et $f(2)=4$. Calculer $f(-5)+f(-2)$.`, type: "numeric", answer: { type: "numeric", value: -1 }, difficulty: 3 },
    { title: r`Propriétés générales de la parité`, prompt: r`Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`La fonction nulle $x \mapsto 0$ est à la fois paire et impaire.`, r`Si $f$ est impaire et si $0\in D_f$, alors $f(0)=0$.`, r`La fonction $x \mapsto \sqrt{x}$ définie sur $[0\,;\,+\infty[$ est paire.`, r`Une fonction paire est toujours définie sur $\mathbb{R}$.`], answer: { type: "multi", correct: [0, 1] }, difficulty: 3 },
    { title: r`Paramètre $a$ pour une fonction paire`, prompt: r`Pour quelle valeur de $a$ la fonction $f$ définie sur $\mathbb{R}$ par $f(x)=(x+a)^2$ est-elle paire ?`, type: "numeric", answer: { type: "numeric", value: 0 }, difficulty: 3 },
    { title: r`Parité de $f(x)=\frac{x}{x^2+1}$`, prompt: r`Soit $f$ la fonction définie sur $\mathbb{R}$ par $f(x)=\frac{x}{x^2+1}$. Que peut-on dire de la parité de $f$ ?`, type: "qcm", options: [r`$f$ est paire`, r`$f$ est impaire`, r`$f$ n'est ni paire ni impaire`, r`$f$ est paire et impaire`], answer: { type: "qcm", correct: [1] }, difficulty: 3 },
    { title: r`Condition sur l'ensemble de définition`, prompt: r`Vrai ou faux : pour qu'une fonction puisse être paire ou impaire, son ensemble de définition doit être symétrique par rapport à $0$.`, type: "short", answer: { type: "short", accepted: ["vrai", "vraie"] }, difficulty: 4 },
    { title: r`Calcul de $f(-3)$ pour $f(x)=(x-1)^2-(x+1)^2$`, prompt: r`On considère la fonction $f$ définie sur $\mathbb{R}$ par $f(x)=(x-1)^2-(x+1)^2$. Calculer $f(-3)$.`, type: "numeric", answer: { type: "numeric", value: 12 }, difficulty: 4 },
    { title: r`Reconnaître des fonctions paires`, prompt: r`Parmi les fonctions suivantes définies sur $\mathbb{R}$, lesquelles sont paires ?`, type: "multi", options: [r`$f(x)=x^4-3x^2+1$`, r`$f(x)=x^3-2x$`, r`$f(x)=\lvert x \rvert+1$`, r`$f(x)=\frac{x}{x^2+1}$`], answer: { type: "multi", correct: [0, 2] }, difficulty: 4 },
    { title: r`Calcul de $f(2)$ avec un paramètre`, prompt: r`On sait que la fonction $f$ définie sur $\mathbb{R}$ par $f(x)=x^2+mx+3$ est paire. Calculer $f(2)$.`, type: "numeric", answer: { type: "numeric", value: 7 }, difficulty: 4 },
    { title: r`Parité de $f(x)=(x-2)^2+(x+2)^2$`, prompt: r`Soit $f$ la fonction définie sur $\mathbb{R}$ par $f(x)=(x-2)^2+(x+2)^2$. Quelle est la nature de $f$ ?`, type: "qcm", options: [r`$f$ est impaire`, r`$f$ n'est ni paire ni impaire`, r`$f$ est paire et impaire`, r`$f$ est paire`], answer: { type: "qcm", correct: [3] }, difficulty: 5 },
    { title: r`Courbe d'une fonction impaire et origine`, prompt: r`Vrai ou faux : si $f$ est une fonction impaire définie sur $\mathbb{R}$, alors la courbe $\mathcal{C}_f$ passe par l'origine $O(0\,;\,0)$.`, type: "short", answer: { type: "short", accepted: ["vrai", "vraie"] }, difficulty: 5 },
    { title: r`Calcul de $f(-2)$ pour $f(x)=x^5-3x^3+x$`, prompt: r`On considère la fonction $f$ définie sur $\mathbb{R}$ par $f(x)=x^5-3x^3+x$. Calculer $f(-2)$.`, type: "numeric", answer: { type: "numeric", value: -10 }, difficulty: 6 },
    { title: r`Parité de $x^2-4$ et de $x^3-4x$`, prompt: r`On considère les fonctions $f(x)=x^2-4$ et $g(x)=x^3-4x$, définies sur $\mathbb{R}$. Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`$f$ est paire.`, r`$g$ est impaire.`, r`Le produit $h(x)=f(x)g(x)$ est une fonction paire.`, r`La somme $f+g$ est une fonction impaire.`], answer: { type: "multi", correct: [0, 1] }, difficulty: 6 },
  ],
  "2nde-variations-p7-s1": [
    { title: r`Axe de symétrie d'une fonction paire`, prompt: r`Si $f$ est une fonction paire, sa courbe $\mathcal{C}_f$ est symétrique par rapport à :`, type: "qcm", options: [r`l'axe des abscisses`, r`l'axe des ordonnées`, r`l'origine du repère`, r`la droite d'équation $y=x$`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Point symétrique sur une courbe paire`, prompt: r`La courbe $\mathcal{C}_f$ est symétrique par rapport à l'axe des ordonnées et le point $M(3\,;\,5)$ appartient à $\mathcal{C}_f$. Quelle est l'ordonnée du point de $\mathcal{C}_f$ d'abscisse $-3$ ?`, type: "numeric", answer: { type: "numeric", value: 5 }, difficulty: 1 },
    { title: r`Symétrie d'une courbe impaire`, prompt: r`Vrai ou faux : si $f$ est impaire, sa courbe $\mathcal{C}_f$ est symétrique par rapport à l'axe des ordonnées.`, type: "short", answer: { type: "short", accepted: ["faux", "fausse"] }, difficulty: 1 },
    { title: r`Ordonnée du symétrique par rapport à $O$`, prompt: r`La courbe d'une fonction impaire $f$ passe par le point $A(2\,;\,-7)$. Son symétrique par rapport à l'origine $O$ appartient aussi à la courbe. Quelle est l'ordonnée de ce point symétrique ?`, type: "numeric", answer: { type: "numeric", value: 7 }, difficulty: 1 },
    { title: r`Point d'une courbe paire`, prompt: r`Le point $M(-4\,;\,3)$ appartient à la courbe d'une fonction paire $f$. Quel autre point appartient nécessairement à $\mathcal{C}_f$ ?`, type: "qcm", options: [r`$(4\,;\,3)$`, r`$(4\,;\,-3)$`, r`$(-4\,;\,-3)$`, r`$(3\,;\,-4)$`], answer: { type: "qcm", correct: [0] }, difficulty: 2 },
    { title: r`Somme de valeurs pour une fonction paire`, prompt: r`La courbe d'une fonction paire $f$ passe par $A(-2\,;\,5)$ et $B(1\,;\,-3)$. Calculer $f(2)+f(-1)$.`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 2 },
    { title: r`Symétrique d'un point par rapport à l'origine`, prompt: r`Le point $M(a\,;\,b)$ appartient à la courbe d'une fonction impaire $f$. Parmi les points suivants, lequel est le symétrique de $M$ par rapport à l'origine $O$ ?`, type: "qcm", options: [r`$(a\,;\,-b)$`, r`$(-a\,;\,b)$`, r`$(-a\,;\,-b)$`, r`$(b\,;\,a)$`], answer: { type: "qcm", correct: [2] }, difficulty: 2 },
    { title: r`Symétrie des points d'une courbe paire`, prompt: r`Vrai ou faux : si $f$ est paire, alors pour tout réel $x$, les points $M(x\,;\,f(x))$ et $M'(-x\,;\,f(x))$ sont symétriques par rapport à l'axe des ordonnées.`, type: "short", answer: { type: "short", accepted: ["vrai", "vraie"] }, difficulty: 2 },
    { title: r`Différence de valeurs pour une fonction paire`, prompt: r`La courbe d'une fonction paire $f$ passe par $A(2\,;\,7)$ et par $B(-3\,;\,1)$. Calculer $f(-2)-f(3)$.`, type: "numeric", answer: { type: "numeric", value: 6 }, difficulty: 3 },
    { title: r`Propriétés des points symétriques`, prompt: r`Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`Si $f$ est paire, les points $M(x\,;\,f(x))$ et $M'(-x\,;\,f(x))$ sont symétriques par rapport à l'axe des ordonnées.`, r`Si $f$ est impaire, les points $M(x\,;\,f(x))$ et $M'(-x\,;\,-f(x))$ sont symétriques par rapport à l'origine.`, r`Si $f$ est impaire, $\mathcal{C}_f$ est symétrique par rapport à l'axe des abscisses.`, r`Si $f$ est paire, $\mathcal{C}_f$ est symétrique par rapport à l'origine.`], answer: { type: "multi", correct: [0, 1] }, difficulty: 3 },
    { title: r`Somme de valeurs pour une fonction impaire`, prompt: r`La courbe d'une fonction impaire $f$ est symétrique par rapport à l'origine $O$. On sait que $f(-4)=3$ et $f(1)=-2$. Calculer $f(4)+f(-1)$.`, type: "numeric", answer: { type: "numeric", value: -1 }, difficulty: 3 },
    { title: r`Valeur en $0$ pour une courbe symétrique par rapport à $O$`, prompt: r`La courbe d'une fonction $f$ définie sur $\mathbb{R}$ est symétrique par rapport à l'origine du repère. Que peut-on dire de $f(0)$ ?`, type: "qcm", options: [r`$f(0)=0$`, r`$f(0)=1$`, r`$f(0)=-1$`, r`On ne peut pas le déterminer`], answer: { type: "qcm", correct: [0] }, difficulty: 3 },
    { title: r`Symétrie par rapport à l'axe des ordonnées`, prompt: r`Vrai ou faux : si la courbe $\mathcal{C}_f$ est symétrique par rapport à l'axe des ordonnées, alors la fonction $f$ est paire.`, type: "short", answer: { type: "short", accepted: ["vrai", "vraie"] }, difficulty: 4 },
    { title: r`Somme d'ordonnées de points symétriques`, prompt: r`La courbe d'une fonction impaire $f$ passe par $A(-2\,;\,3)$ et $B(4\,;\,-5)$. Quelle est la somme des ordonnées des points de $\mathcal{C}_f$ d'abscisses $2$ et $-4$ ?`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 4 },
    { title: r`Points appartenant à une courbe paire`, prompt: r`La courbe $\mathcal{C}_f$ est symétrique par rapport à l'axe des ordonnées. Les points $(2\,;\,7)$ et $(-5\,;\,-1)$ appartiennent à $\mathcal{C}_f$. Parmi les points suivants, lesquels appartiennent nécessairement à $\mathcal{C}_f$ ?`, type: "multi", options: [r`$(-2\,;\,7)$`, r`$(5\,;\,-1)$`, r`$(2\,;\,-7)$`, r`$(-5\,;\,1)$`], answer: { type: "multi", correct: [0, 1] }, difficulty: 4 },
    { title: r`Maximum d'une fonction paire`, prompt: r`La fonction $f$ est paire et définie sur $[-4\,;\,4]$. Sur $[0\,;\,4]$, son maximum vaut $6$ et il est atteint en $x=2$. En quel réel négatif le maximum de $f$ sur $[-4\,;\,4]$ est-il aussi atteint ?`, type: "numeric", answer: { type: "numeric", value: -2 }, difficulty: 4 },
    { title: r`Symétrie de la courbe de $g(x)=f(x)+2$`, prompt: r`Soit $f$ une fonction paire définie sur $\mathbb{R}$ et $g$ la fonction définie par $g(x)=f(x)+2$. La courbe de $g$ est-elle symétrique par rapport à l'axe des ordonnées ?`, type: "qcm", options: [r`Non, car $g$ est impaire.`, r`Oui, car $g(-x)=-g(x)$.`, r`Non, car ajouter $2$ déplace la courbe.`, r`Oui, car $g(-x)=f(-x)+2=f(x)+2=g(x)$.`], answer: { type: "qcm", correct: [3] }, difficulty: 5 },
    { title: r`Symétrie par rapport à l'axe des abscisses`, prompt: r`Vrai ou faux : si $f$ est une fonction impaire définie sur $\mathbb{R}$, alors sa courbe $\mathcal{C}_f$ est symétrique par rapport à l'axe des abscisses.`, type: "short", answer: { type: "short", accepted: ["faux", "fausse"] }, difficulty: 5 },
    { title: r`Somme de valeurs pour $f$ paire définie sur $\mathbb{R}$`, prompt: r`La courbe d'une fonction paire $f$ définie sur $\mathbb{R}$ passe par $A(-4\,;\,1)$ et $B(2\,;\,-3)$. Calculer $f(-2)+f(4)$.`, type: "numeric", answer: { type: "numeric", value: -2 }, difficulty: 6 },
    { title: r`Courbe symétrique par rapport à l'origine`, prompt: r`La courbe $\mathcal{C}_f$ d'une fonction $f$ définie sur $\mathbb{R}$ est symétrique par rapport à l'origine $O$. Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`$f$ est impaire.`, r`Pour tout réel $x$, $f(-x)=-f(x)$.`, r`Si $A(2\,;\,3)\in\mathcal{C}_f$, alors $(-2\,;\,3)\in\mathcal{C}_f$.`, r`La courbe $\mathcal{C}_f$ est symétrique par rapport à l'axe des ordonnées.`], answer: { type: "multi", correct: [0, 1] }, difficulty: 6 },
  ],
  "2nde-variations-p7-s2": [
    { title: r`Sens de variation d'une fonction paire sur $]-\infty\,;\,0]$`, prompt: r`Si $f$ est une fonction paire et croissante sur $[0\,;\,+\infty[$, alors $f$ est quelle fonction sur $]-\infty\,;\,0]$ ? Répondre par un seul mot.`, type: "short", answer: { type: "short", accepted: ["decroissante"] }, difficulty: 1 },
    { title: r`Fonction impaire décroissante sur $[0\,;\,+\infty[$`, prompt: r`Soit $f$ une fonction impaire définie sur $\mathbb{R}$ et décroissante sur $[0\,;\,+\infty[$. Comment varie $f$ sur $]-\infty\,;\,0]$ ?`, type: "qcm", options: [r`$f$ est croissante sur $]-\infty\,;\,0]$`, r`$f$ est décroissante sur $]-\infty\,;\,0]$`, r`$f$ est constante sur $]-\infty\,;\,0]$`, r`$f$ n'est ni croissante ni décroissante sur $]-\infty\,;\,0]$`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Valeur en $-5$ d'une fonction impaire`, prompt: r`Soit $f$ une fonction impaire définie sur $\mathbb{R}$ et décroissante sur $[0\,;\,+\infty[$. On sait que $f(2)=7$ et $f(5)=3$. Que vaut $f(-5)$ ?`, type: "numeric", answer: { type: "numeric", value: -3 }, difficulty: 1 },
    { title: r`Fonction paire décroissante sur $[0\,;\,+\infty[$`, prompt: r`Soit $f$ une fonction paire définie sur $\mathbb{R}$ et décroissante sur $[0\,;\,+\infty[$. Comment varie $f$ sur $]-\infty\,;\,0]$ ?`, type: "qcm", options: [r`$f$ est croissante sur $]-\infty\,;\,0]$`, r`$f$ est décroissante sur $]-\infty\,;\,0]$`, r`$f$ est constante sur $]-\infty\,;\,0]$`, r`$f$ n'est ni croissante ni décroissante sur $]-\infty\,;\,0]$`], answer: { type: "qcm", correct: [0] }, difficulty: 1 },
    { title: r`Principe de réduction du domaine d'étude`, prompt: r`Vrai ou faux : pour étudier les variations d'une fonction paire définie sur $\mathbb{R}$, il suffit de les étudier sur $[0\,;\,+\infty[$ puis de compléter par symétrie.`, type: "short", answer: { type: "short", accepted: ["vrai", "vraie"] }, difficulty: 2 },
    { title: r`Différence de valeurs pour une fonction paire croissante`, prompt: r`Soit $f$ une fonction paire définie sur $\mathbb{R}$ et croissante sur $[0\,;\,+\infty[$. On sait que $f(2)=1$ et $f(5)=4$. Calculer $f(-5)-f(-2)$.`, type: "numeric", answer: { type: "numeric", value: 3 }, difficulty: 2 },
    { title: r`Variations de la fonction cube sur $]-\infty\,;\,0]$`, prompt: r`La fonction $f$ définie sur $\mathbb{R}$ par $f(x)=x^3$ est impaire et croissante sur $[0\,;\,+\infty[$. Sans calcul, comment varie-t-elle sur $]-\infty\,;\,0]$ ?`, type: "qcm", options: [r`$f$ est décroissante sur $]-\infty\,;\,0]$`, r`on ne peut pas le savoir`, r`$f$ est croissante sur $]-\infty\,;\,0]$`, r`$f$ est constante sur $]-\infty\,;\,0]$`], answer: { type: "qcm", correct: [2] }, difficulty: 2 },
    { title: r`Fonction paire décroissante : cas symétrique`, prompt: r`Vrai ou faux : si $f$ est paire et décroissante sur $[0\,;\,+\infty[$, alors $f$ est croissante sur $]-\infty\,;\,0]$.`, type: "short", answer: { type: "short", accepted: ["vrai", "vraie"] }, difficulty: 2 },
    { title: r`Différence de valeurs pour une fonction paire décroissante`, prompt: r`Soit $f$ une fonction paire définie sur $\mathbb{R}$ et décroissante sur $[0\,;\,+\infty[$. On sait que $f(1)=8$ et $f(4)=2$. Calculer $f(-4)-f(-1)$.`, type: "numeric", answer: { type: "numeric", value: -6 }, difficulty: 3 },
    { title: r`Règles de variation par parité`, prompt: r`Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`Si $f$ est paire et croissante sur $[0\,;\,+\infty[$, alors $f$ est décroissante sur $]-\infty\,;\,0]$.`, r`Si $f$ est impaire et croissante sur $[0\,;\,+\infty[$, alors $f$ est croissante sur $]-\infty\,;\,0]$.`, r`Si $f$ est impaire et décroissante sur $[0\,;\,+\infty[$, alors $f$ est croissante sur $]-\infty\,;\,0]$.`, r`Si $f$ est paire et décroissante sur $[0\,;\,+\infty[$, alors $f$ est décroissante sur $]-\infty\,;\,0]$.`], answer: { type: "multi", correct: [0, 1] }, difficulty: 3 },
    { title: r`Maximum global par réduction du domaine`, prompt: r`Soit $f$ la fonction définie sur $\mathbb{R}$ par $f(x)=3-x^2$. On admet que $f$ est paire et strictement décroissante sur $[0\,;\,+\infty[$. Quel est le maximum global de $f$ sur $\mathbb{R}$ ?`, type: "numeric", answer: { type: "numeric", value: 3 }, difficulty: 3 },
    { title: r`Encadrement d'une valeur par parité et croissance`, prompt: r`Soit $f$ une fonction paire définie sur $\mathbb{R}$ et croissante sur $[0\,;\,+\infty[$. On sait que $f(-1)=2$ et $f(-3)=6$. Parmi les encadrements suivants, lequel est nécessairement vrai pour $f(-2)$ ?`, type: "qcm", options: [r`$f(-2)\le 2$`, r`$f(-2)\ge 6$`, r`$-2\le f(-2)\le 6$`, r`$2\le f(-2)\le 6$`], answer: { type: "qcm", correct: [3] }, difficulty: 3 },
    { title: r`Condition préalable au théorème`, prompt: r`Vrai ou faux : pour appliquer le théorème de réduction du domaine d'étude, il faut d'abord vérifier que l'ensemble de définition de $f$ est symétrique par rapport à $0$.`, type: "short", answer: { type: "short", accepted: ["vrai", "vraie"] }, difficulty: 4 },
    { title: r`Différence de valeurs pour une fonction impaire croissante`, prompt: r`Soit $f$ une fonction impaire définie sur $\mathbb{R}$ et croissante sur $[0\,;\,+\infty[$. On sait que $f(1)=-3$ et $f(4)=2$. Calculer $f(-4)-f(-1)$.`, type: "numeric", answer: { type: "numeric", value: -5 }, difficulty: 4 },
    { title: r`Fonctions dont l'étude se réduit à $[0\,;\,+\infty[$`, prompt: r`Parmi les fonctions suivantes, lesquelles peut-on étudier sur $[0\,;\,+\infty[$ puis compléter par symétrie pour connaître les variations sur $\mathbb{R}$ ?`, type: "multi", options: [r`$f(x)=x^2$`, r`$f(x)=x^3$`, r`$f(x)=x^2+x$`, r`$f(x)=\frac{1}{x^2+1}$`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 4 },
    { title: r`Somme de valeurs pour une fonction paire décroissante`, prompt: r`Soit $f$ une fonction paire définie sur $\mathbb{R}$, décroissante sur $[0\,;\,+\infty[$. On donne $f(1)=9$, $f(2)=5$ et $f(3)=2$. Calculer $f(-3)+f(-2)+f(-1)$.`, type: "numeric", answer: { type: "numeric", value: 16 }, difficulty: 4 },
    { title: r`Encadrement pour une fonction impaire croissante`, prompt: r`Soit $f$ une fonction impaire définie sur $\mathbb{R}$, croissante sur $[0\,;\,+\infty[$. On donne $f(1)=-2$ et $f(4)=6$. Parmi les encadrements suivants, lequel est nécessairement vrai pour $f(-2)$ ?`, type: "qcm", options: [r`$-2\le f(-2)\le 6$`, r`$-6\le f(-2)\le 2$`, r`$2\le f(-2)\le 6$`, r`$-6\le f(-2)\le -2$`], answer: { type: "qcm", correct: [1] }, difficulty: 5 },
    { title: r`Fonction impaire décroissante sur $[0\,;\,+\infty[$`, prompt: r`Vrai ou faux : si $f$ est impaire et décroissante sur $[0\,;\,+\infty[$, alors $f$ est croissante sur $]-\infty\,;\,0]$.`, type: "short", answer: { type: "short", accepted: ["faux", "fausse"] }, difficulty: 5 },
    { title: r`Somme de valeurs pour une fonction impaire croissante`, prompt: r`Soit $f$ une fonction impaire définie sur $\mathbb{R}$ et croissante sur $[0\,;\,+\infty[$. On sait que $f(2)=3$ et $f(5)=8$. Calculer $f(-5)+f(-2)$.`, type: "numeric", answer: { type: "numeric", value: -11 }, difficulty: 6 },
    { title: r`Conséquences pour une fonction paire croissante`, prompt: r`Soit $f$ une fonction définie sur $\mathbb{R}$, paire et croissante sur $[0\,;\,+\infty[$. Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`Pour tous réels $a$ et $b$ tels que $a<b\le 0$, on a $f(a)\ge f(b)$.`, r`Si $f$ admet un minimum sur $\mathbb{R}$, alors ce minimum est $f(0)$.`, r`Pour tout réel $x$, $f(-x)\le f(x)$.`, r`Si $f(2)=1$, alors $f(-5)\le 1$.`], answer: { type: "multi", correct: [0, 1] }, difficulty: 6 },
  ],
  "1re-etude-fonctions-symetries-s0": [
    { title: r`Un domaine d'étude non centré en 0`, prompt: r`Pour étudier la parité d'une fonction, son domaine de définition doit être centré en $0$, c'est-à-dire contenir $-x$ dès qu'il contient $x$. Parmi les ensembles suivants, lequel n'est pas centré en $0$ ?`, type: "qcm", options: [r`L'intervalle $[-4\,;\,4]$`, r`L'intervalle $[-1\,;\,2]$`, r`L'ensemble $\mathbb{R}$`, r`L'ensemble $\mathbb{R}^*$`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Exprimer f(-x) pour un polynôme de degré 3`, prompt: r`Soit $f$ la fonction définie sur $\mathbb{R}$ par $f(x) = x^3 - 4x$. Exprimer $f(-x)$ en fonction de $x$, sous forme développée et réduite.`, type: "expression", answer: { type: "expression", expected: "-x^3+4*x", variable: "x" }, difficulty: 1 },
    { title: r`Parité d'une puissance de x`, prompt: r`La fonction $f$ définie sur $\mathbb{R}$ par $f(x) = x^7$ est-elle paire, impaire, ou ni paire ni impaire ? Répondre par « paire », « impaire » ou « ni paire ni impaire ».`, type: "short", answer: { type: "short", accepted: ["impaire"] }, difficulty: 1 },
    { title: r`Utiliser la parité pour calculer une image`, prompt: r`Soit $f$ une fonction paire définie sur $\mathbb{R}$ telle que $f(3) = -1$. Que vaut $f(-3)$ ?`, type: "qcm", options: [r`$1$`, r`$0$`, r`$-1$`, r`$-3$`], answer: { type: "qcm", correct: [2] }, difficulty: 1 },
    { title: r`Parité d'une fonction rationnelle`, prompt: r`Soit $f$ la fonction définie sur $\mathbb{R}^*$ par $f(x) = \dfrac{x^2+1}{x}$. Quelle est la parité de $f$ ?`, type: "qcm", options: [r`$f$ est paire.`, r`$f$ est impaire.`, r`$f$ n'est ni paire ni impaire.`, r`On ne peut pas savoir car le domaine n'est pas centré en $0$.`], answer: { type: "qcm", correct: [1] }, difficulty: 2 },
    { title: r`Somme d'une image et de f(0) pour une fonction impaire`, prompt: r`Soit $f$ une fonction impaire définie sur $\mathbb{R}$ telle que $f(2) = 3$. Calculer $f(-2) + f(0)$.`, type: "numeric", answer: { type: "numeric", value: -3 }, difficulty: 2 },
    { title: r`Vrai ou faux sur les règles de parité`, prompt: r`Parmi les affirmations suivantes, lesquelles sont vraies ? (On précise que $f$ et $g$ désignent des fonctions définies sur $\mathbb{R}$.)`, type: "multi", options: [r`Si $f$ est impaire, alors $f(0)=0$.`, r`La somme d'une fonction paire et d'une fonction impaire est une fonction paire.`, r`Le produit de deux fonctions impaires est une fonction paire.`, r`Il existe une fonction à la fois paire et impaire qui n'est pas la fonction nulle.`], answer: { type: "multi", correct: [0, 2] }, difficulty: 2 },
    { title: r`Dérivée d'une fonction paire`, prompt: r`Soit $f$ la fonction définie sur $\mathbb{R}$ par $f(x) = x^4 - 2x^2 + 5$. Calculer $f'(x)$.`, type: "expression", answer: { type: "expression", expected: "4*x^3-4*x", variable: "x" }, difficulty: 2 },
    { title: r`Déterminer un paramètre pour qu'une fonction soit impaire`, prompt: r`Soit $a$ un réel et $f$ la fonction définie sur $\mathbb{R}$ par $f(x) = 2x^3 + ax^2 + 5x$. La fonction $f$ est impaire. Calculer $f(2)$.`, type: "numeric", answer: { type: "numeric", value: 26 }, difficulty: 3 },
    { title: r`Parité d'une fonction racine carrée`, prompt: r`Soit $f$ la fonction définie sur $[-2\,;\,2]$ par $f(x) = \sqrt{4-x^2}$. Quelle est la parité de $f$ ? Répondre par « paire », « impaire » ou « ni paire ni impaire ».`, type: "short", answer: { type: "short", accepted: ["paire"] }, difficulty: 3 },
    { title: r`Exploiter la symétrie centrale d'une courbe`, prompt: r`Soit $f$ une fonction définie sur $[-3\,;\,3]$ dont la courbe dans un repère est symétrique par rapport à l'origine $O$ du repère. On sait que $f(2) = 4$ et que le point $A(1\,;\,3)$ appartient à cette courbe. Calculer $f(-1) + f(-2)$.`, type: "qcm", options: [r`$1$`, r`$7$`, r`$-1$`, r`$-7$`], answer: { type: "qcm", correct: [3] }, difficulty: 3 },
    { title: r`Combinaisons d'une fonction paire et d'une fonction impaire`, prompt: r`Soit $f$ une fonction paire et $g$ une fonction impaire, toutes deux définies sur $\mathbb{R}$. Parmi les fonctions suivantes, lesquelles sont paires ?`, type: "multi", options: [r`La fonction $x \mapsto f(x) + g(x)$.`, r`La fonction $x \mapsto f(x) \times g(x)$.`, r`La fonction $x \mapsto (g(x))^2$.`, r`La fonction $x \mapsto f(x) + 3$.`], answer: { type: "multi", correct: [2, 3] }, difficulty: 3 },
    { title: r`Trouver le paramètre puis calculer une image`, prompt: r`Soit $a$ un réel. On considère la fonction $f$ définie sur $\mathbb{R}$ par $f(x) = (a-1)x^3 + (a^2-4)x^2 + (a+1)x + 2a - 4$. Dans un repère, la courbe de $f$ est symétrique par rapport à l'origine du repère. Calculer $f(2)$.`, type: "numeric", answer: { type: "numeric", value: 14 }, difficulty: 4 },
    { title: r`Simplifier avant de dériver`, prompt: r`Soit $f$ la fonction définie sur $\mathbb{R}$ par $f(x) = \dfrac{x^3+x}{x^2+1}$. Après avoir justifié que $f$ est impaire, calculer $f'(x)$.`, type: "expression", answer: { type: "expression", expected: "1", variable: "x" }, difficulty: 4 },
    { title: r`Identifier un polynôme pair de degré 4`, prompt: r`Soit $f$ une fonction polynôme de degré inférieur ou égal à $4$ qui est paire. On sait que $f(0)=1$, $f(1)=5$ et $f(2)=17$. Calculer $f(3)$.`, type: "numeric", answer: { type: "numeric", value: 37 }, difficulty: 4 },
    { title: r`Vrai ou faux : dérivée, valeur absolue et parité`, prompt: r`Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`Si $f$ est paire et dérivable sur $\mathbb{R}$, alors $f'(0)=0$.`, r`La fonction définie sur $\mathbb{R}$ par $f(x)=x^2+\lvert x\rvert$ est paire.`, r`Si $f$ est impaire sur $\mathbb{R}$, alors la fonction $x\mapsto (f(x))^2$ est impaire.`, r`La fonction définie sur $\mathbb{R}$ par $f(x)=x^3-x^2$ est impaire.`], answer: { type: "multi", correct: [0, 1] }, difficulty: 4 },
    { title: r`Partie impaire d'un polynôme`, prompt: r`On dit qu'une fonction $f$ définie sur $\mathbb{R}$ se décompose en $f=p+q$, où $p$ est la partie paire de $f$ et $q$ sa partie impaire, avec $p$ paire et $q$ impaire. Soit $f$ la fonction définie sur $\mathbb{R}$ par $f(x)=x^3+2x^2-3x+4$. En calculant $f(x)$ et $f(-x)$, déterminer l'expression de la partie impaire $q(x)$.`, type: "expression", answer: { type: "expression", expected: "x^3-3*x", variable: "x" }, difficulty: 5 },
    { title: r`Parité d'une expression avec de grandes puissances`, prompt: r`Soit $P$ la fonction définie sur $\mathbb{R}$ par $P(x) = (x+1)^{26} - (x-1)^{26}$. Montrer que $P$ est impaire, puis calculer $P(-1)$.`, type: "numeric", answer: { type: "numeric", value: -67108864, tolerance: 0.5 }, difficulty: 5 },
    { title: r`Étude complète d'une fonction rationnelle impaire`, prompt: r`Soit $f$ la fonction définie sur $\mathbb{R}$ par $f(x) = \dfrac{3x}{x^2+1}$. 1. Justifier que $f$ est impaire. 2. Calculer $f'(x)$ et vérifier que $f'$ est paire. 3. En déduire la valeur exacte de $f'(-2)$.`, type: "numeric", answer: { type: "numeric", value: -0.36 }, difficulty: 6 },
    { title: r`Vrai ou faux sur la parité de fonctions composées`, prompt: r`Soit $f$ une fonction quelconque définie sur $\mathbb{R}$. Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`La fonction $x \mapsto f(x^2)$ est paire.`, r`La fonction $x \mapsto x\,f(x^2)$ est impaire.`, r`Si $f$ est impaire, alors la fonction $x \mapsto f(x^2)$ est impaire.`, r`La fonction $x \mapsto f(\lvert x\rvert)$ est paire.`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 6 },
  ],
  "1re-etude-fonctions-symetries-s1": [
    { title: r`Axe de symétrie d'une parabole`, prompt: r`Soit $f$ la fonction définie sur $\mathbb{R}$ par $f(x)=x^2+4x-1$. Quelle est l'équation de l'axe de symétrie de la parabole représentant $f$ ?`, type: "qcm", options: [r`$x=2$`, r`$x=4$`, r`$x=-2$`, r`$x=-4$`], answer: { type: "qcm", correct: [2] }, difficulty: 1 },
    { title: r`Centre de symétrie d'une hyperbole`, prompt: r`Soit $f$ la fonction définie sur $\mathbb{R}\setminus\{5\}$ par $f(x)=\dfrac{3}{x-5}+2$. Le point $\Omega(a\,;\,b)$ est le centre de symétrie de la courbe de $f$. Calculer $a+b$.`, type: "numeric", answer: { type: "numeric", value: 7 }, difficulty: 1 },
    { title: r`Vrai ou faux sur l'axe d'une parabole`, prompt: r`Vrai ou faux : la courbe de la fonction $f$ définie sur $\mathbb{R}$ par $f(x)=x^2-4x+7$ admet la droite d'équation $x=2$ pour axe de symétrie. Répondre par « vrai » ou par « faux ».`, type: "short", answer: { type: "short", accepted: ["vrai"] }, difficulty: 1 },
    { title: r`Centre de symétrie d'une cubique`, prompt: r`Soit $f$ la fonction définie sur $\mathbb{R}$ par $f(x)=x^3+3x^2-2$. La courbe de $f$ admet un centre de symétrie $\Omega$. Quelles sont les coordonnées de $\Omega$ ?`, type: "qcm", options: [r`$(1\,;\,0)$`, r`$(-1\,;\,0)$`, r`$(0\,;\,-2)$`, r`$(-1\,;\,2)$`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Reconnaître les caractérisations d'une symétrie`, prompt: r`Soit $f$ une fonction définie sur $\mathcal{D}_f$ et $\mathcal{C}_f$ sa courbe dans un repère. Pour deux réels $a$ et $b$, parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`La droite d'équation $x=a$ est un axe de symétrie de $\mathcal{C}_f$ si et seulement si la fonction $X\mapsto f(a+X)$ est paire.`, r`Le point $\Omega(a\,;\,b)$ est un centre de symétrie de $\mathcal{C}_f$ si et seulement si la fonction $X\mapsto f(a+X)-b$ est impaire.`, r`Si $\Omega(a\,;\,b)$ est un centre de symétrie de $\mathcal{C}_f$, alors $\Omega$ appartient à $\mathcal{C}_f$.`, r`Si $\Omega$ est un centre de symétrie de $\mathcal{C}_f$, il est le milieu de tout segment joignant deux points symétriques de $\mathcal{C}_f$.`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 2 },
    { title: r`Ordonnée du sommet d'une parabole`, prompt: r`Soit $f$ la fonction définie sur $\mathbb{R}$ par $f(x)=x^2-8x+1$. La droite d'équation $x=a$ est l'axe de symétrie de la parabole représentant $f$. Calculer $f(a)$.`, type: "numeric", answer: { type: "numeric", value: -15 }, difficulty: 2 },
    { title: r`Expression de f(a+h) pour une parabole`, prompt: r`Soit $f$ la fonction définie sur $\mathbb{R}$ par $f(x)=x^2-6x+11$. La droite d'équation $x=a$ est un axe de symétrie de la courbe de $f$. Donner l'expression développée et réduite de $f(a+h)$ en fonction de $h$.`, type: "expression", answer: { type: "expression", expected: "h^2+2", variable: "h" }, difficulty: 2 },
    { title: r`Point symétrique par rapport au centre`, prompt: r`Soit $f$ une fonction définie sur $\mathbb{R}$ dont la courbe admet le point $\Omega(3\,;\,2)$ pour centre de symétrie. On sait que le point $A(5\,;\,1)$ appartient à cette courbe. Le symétrique $B$ de $A$ par rapport à $\Omega$ appartient aussi à la courbe. Quelles sont les coordonnées de $B$ ?`, type: "qcm", options: [r`$(1\,;\,1)$`, r`$(1\,;\,3)$`, r`$(5\,;\,3)$`, r`$(-2\,;\,1)$`], answer: { type: "qcm", correct: [1] }, difficulty: 2 },
    { title: r`Corde parallèle à l'axe d'une parabole`, prompt: r`Soit $f$ la fonction définie sur $\mathbb{R}$ par $f(x)=x^2-2x+3$ et $\mathcal{C}_f$ sa courbe. La droite d'équation $y=5$ coupe $\mathcal{C}_f$ en deux points $A$ et $B$, symétriques par rapport à l'axe de symétrie de $\mathcal{C}_f$. Calculer $AB^2$.`, type: "numeric", answer: { type: "numeric", value: 12 }, difficulty: 3 },
    { title: r`Étudier la symétrie d'une cubique`, prompt: r`Soit $f$ la fonction définie sur $\mathbb{R}$ par $f(x)=x^3-3x^2+3x+1$ et $\mathcal{C}_f$ sa courbe. Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`Le point $\Omega(1\,;\,2)$ est un centre de symétrie de $\mathcal{C}_f$.`, r`La fonction $f$ est impaire.`, r`La droite d'équation $x=1$ est un axe de symétrie de $\mathcal{C}_f$.`, r`La fonction $g$ définie sur $\mathbb{R}$ par $g(X)=f(1+X)-2$ est impaire.`], answer: { type: "multi", correct: [0, 3] }, difficulty: 3 },
    { title: r`Exprimer f(1+h) pour un polynôme de degré 4`, prompt: r`Soit $f$ la fonction définie sur $\mathbb{R}$ par $f(x)=x^4-4x^3+6x^2-4x+3$. On admet que la droite d'équation $x=1$ est un axe de symétrie de la courbe de $f$. Donner l'expression développée et réduite de $f(1+h)$ en fonction de $h$.`, type: "expression", answer: { type: "expression", expected: "h^4+2", variable: "h" }, difficulty: 3 },
    { title: r`Axe de symétrie d'une somme de valeurs absolues`, prompt: r`Soit $f$ la fonction définie sur $\mathbb{R}$ par $f(x)=\lvert x-3 \rvert+\lvert x+1 \rvert$. La courbe de $f$ admet un axe de symétrie vertical. Quelle est son équation ?`, type: "qcm", options: [r`$x=1$`, r`$x=2$`, r`$x=-1$`, r`$x=3$`], answer: { type: "qcm", correct: [0] }, difficulty: 3 },
    { title: r`Centre de symétrie d'un trinôme cubique`, prompt: r`Soit $f$ la fonction définie sur $\mathbb{R}$ par $f(x)=x^3-3x^2+5x+1$ et $\mathcal{C}_f$ sa courbe. Le point $\Omega(a\,;\,b)$ est le centre de symétrie de $\mathcal{C}_f$. Calculer $a+b$.`, type: "numeric", answer: { type: "numeric", value: 5 }, difficulty: 4 },
    { title: r`Centre de symétrie d'une transformée de fonction impaire`, prompt: r`Soit $g$ une fonction impaire définie sur $\mathbb{R}$. On définit la fonction $f$ sur $\mathbb{R}$ par $f(x)=g(2x-6)-1$. La courbe de $f$ admet un centre de symétrie. Quelles sont ses coordonnées ?`, type: "qcm", options: [r`$(6\,;\,-1)$`, r`$(-3\,;\,-1)$`, r`$(3\,;\,1)$`, r`$(3\,;\,-1)$`], answer: { type: "qcm", correct: [3] }, difficulty: 4 },
    { title: r`Centre de symétrie d'une fonction rationnelle`, prompt: r`Soit $f$ la fonction définie sur $\mathbb{R}\setminus\{2\}$ par $f(x)=\dfrac{x^2-3x+6}{x-2}$ et $\mathcal{C}_f$ sa courbe. Le point $\Omega(a\,;\,b)$ est le centre de symétrie de $\mathcal{C}_f$. Calculer $a+b$.`, type: "numeric", answer: { type: "numeric", value: 3 }, difficulty: 4 },
    { title: r`Exprimer f(-1+h) et reconnaître une parité décalée`, prompt: r`Soit $f$ la fonction définie sur $\mathbb{R}\setminus\{-1\}$ par $f(x)=\dfrac{x^2+2x+3}{x+1}$. Donner l'expression développée et réduite de $f(-1+h)$ en fonction de $h$ (avec $h\neq 0$).`, type: "expression", answer: { type: "expression", expected: "h+2/h", variable: "h" }, difficulty: 4 },
    { title: r`Déterminer l'ordonnée du centre d'une cubique paramétrée`, prompt: r`Soit $a$ un réel et $f$ la fonction définie sur $\mathbb{R}$ par $f(x)=x^3+ax^2+3x$. La courbe de $f$ admet un centre de symétrie $\Omega(-1\,;\,b)$. Calculer $a+b$.`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 5 },
    { title: r`Composer un axe et un centre de symétrie`, prompt: r`Soit $f$ une fonction définie sur $\mathbb{R}$ dont la courbe $\mathcal{C}_f$ admet le point $\Omega(2\,;\,3)$ pour centre de symétrie et la droite d'équation $x=5$ pour axe de symétrie. On sait que $f(1)=4$. Calculer $f(13)$.`, type: "numeric", answer: { type: "numeric", value: 4 }, difficulty: 5 },
    { title: r`Paramètre pour un centre imposé`, prompt: r`Soit $m$ un réel. On considère la fonction $f$ définie sur $\mathbb{R}\setminus\{1\}$ par $f(x)=\dfrac{x^2+mx+3}{x-1}$. On suppose que la courbe de $f$ admet le point $\Omega(1\,;\,4)$ pour centre de symétrie. Calculer $f(2)$.`, type: "numeric", answer: { type: "numeric", value: 11 }, difficulty: 6 },
    { title: r`Synthèse sur une famille de fonctions rationnelles`, prompt: r`Soit $m$ un réel. On considère la fonction $f$ définie sur $\mathbb{R}\setminus\{1\}$ par $f(x)=\dfrac{x^2+2x+m}{x-1}$ et $\mathcal{C}_f$ sa courbe. Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`Pour tout réel $m$, $\mathcal{C}_f$ admet $\Omega(1\,;\,4)$ pour centre de symétrie.`, r`$\mathcal{C}_f$ admet $\Omega(1\,;\,4)$ pour centre de symétrie si et seulement si $m=-3$.`, r`Pour $m=-3$, $\mathcal{C}_f$ est la droite d'équation $y=x+3$ privée du point $(1\,;\,4)$.`, r`Pour tout réel $m$ et tout $h\neq 0$, $f(1+h)+f(1-h)=8$.`], answer: { type: "multi", correct: [0, 2, 3] }, difficulty: 6 },
  ],
  "1re-etude-fonctions-symetries-s2": [
    { title: r`Reconnaître une fonction paire parmi quatre`, prompt: r`Parmi les fonctions suivantes, définies sur $\mathbb{R}$, quelle est la seule fonction paire ?`, type: "qcm", options: [r`$x \mapsto x^{5}$`, r`$x \mapsto x^{4}$`, r`$x \mapsto x^{3} + x^{2}$`, r`$x \mapsto \mathrm{e}^{x}$`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Parité d'un polynôme aux puissances paires`, prompt: r`Déterminer la parité de la fonction $f$ définie sur $\mathbb{R}$ par $f(x) = 3x^{6} - 5x^{2} + 1$. Répondre par « paire », « impaire » ou « ni paire ni impaire ».`, type: "short", answer: { type: "short", accepted: ["paire"] }, difficulty: 1 },
    { title: r`Reconnaître une fonction impaire parmi quatre`, prompt: r`Parmi les fonctions suivantes, définies sur $\mathbb{R}$, quelle est la seule fonction impaire ?`, type: "qcm", options: [r`$x \mapsto \cos x$`, r`$x \mapsto \lvert x \rvert$`, r`$x \mapsto x^{2} + 1$`, r`$x \mapsto x\lvert x \rvert$`], answer: { type: "qcm", correct: [3] }, difficulty: 1 },
    { title: r`Parité d'un polynôme aux puissances impaires`, prompt: r`Déterminer la parité de la fonction $g$ définie sur $\mathbb{R}$ par $g(x) = 4x^{5} - 7x^{3} + 2x$. Répondre par « paire », « impaire » ou « ni paire ni impaire ».`, type: "short", answer: { type: "short", accepted: ["impaire"] }, difficulty: 1 },
    { title: r`Symétrie de la courbe d'une fonction paire`, prompt: r`Dans un repère orthonormé, la courbe représentative d'une fonction paire définie sur $\mathbb{R}$ est symétrique par rapport :`, type: "qcm", options: [r`à l'origine du repère`, r`à l'axe des abscisses`, r`à l'axe des ordonnées`, r`à la droite d'équation $y = x$`], answer: { type: "qcm", correct: [2] }, difficulty: 2 },
    { title: r`Images opposées d'une fonction paire et d'une fonction impaire`, prompt: r`Soit $f$ une fonction paire et $g$ une fonction impaire, toutes deux définies sur $\mathbb{R}$. On sait que $f(2) = 5$ et $g(2) = 3$. Calculer $f(-2) + g(-2)$.`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 2 },
    { title: r`Règles de parité d'une somme et d'un produit`, prompt: r`Les fonctions considérées sont définies sur $\mathbb{R}$. Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`La somme de deux fonctions impaires est une fonction impaire.`, r`Le produit de deux fonctions impaires est une fonction paire.`, r`Le produit d'une fonction paire et d'une fonction impaire est une fonction paire.`, r`La somme d'une fonction paire et d'une fonction impaire est toujours une fonction paire.`], answer: { type: "multi", correct: [0, 1] }, difficulty: 2 },
    { title: r`Domaine de définition non centré en zéro`, prompt: r`Soit $f$ la fonction définie par $f(x) = \dfrac{1}{x - 2}$. Quelle affirmation est exacte ?`, type: "qcm", options: [r`$f$ n'est ni paire ni impaire, car son domaine de définition $\mathbb{R}\setminus\{2\}$ n'est pas centré en $0$.`, r`$f$ est impaire, car $f(-x) = -f(x)$ pour tout $x \neq 2$.`, r`$f$ est paire, car $f(-x) = f(x)$ pour tout $x \neq 2$.`, r`$f$ est paire, car elle est de la forme $\dfrac{1}{u}$ avec $u$ paire.`], answer: { type: "qcm", correct: [0] }, difficulty: 2 },
    { title: r`Parité d'un quotient rationnel`, prompt: r`Soit $f$ la fonction définie par $f(x) = \dfrac{x}{x^{2} - 4}$. Laquelle des descriptions suivantes est exacte ?`, type: "qcm", options: [r`$f$ est paire sur $\mathbb{R}\setminus\{-2\,;\,2\}$.`, r`$f$ est impaire sur $\mathbb{R}\setminus\{-2\,;\,2\}$.`, r`$f$ n'est ni paire ni impaire, car son domaine n'est pas centré en $0$.`, r`$f$ n'est ni paire ni impaire, car $f(-1) = -\dfrac{1}{3}$ et $-f(1) = \dfrac{1}{3}$.`], answer: { type: "qcm", correct: [1] }, difficulty: 3 },
    { title: r`Calculer l'image de moins x par une somme de carrés`, prompt: r`Soit $f$ la fonction définie sur $\mathbb{R}$ par $f(x) = (2x - 1)^{2} + (2x + 1)^{2}$. Calculer $f(-x)$ et donner son expression développée et réduite.`, type: "expression", answer: { type: "expression", expected: "8*x^2+2" }, difficulty: 3 },
    { title: r`Valeur absolue et racine carrée sur un intervalle centré`, prompt: r`Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`Sur $[-1\,;\,1]$, la fonction $x \mapsto \sqrt{1 - x^{2}}$ est paire.`, r`Sur $[-1\,;\,1]$, la fonction $x \mapsto x\sqrt{1 - x^{2}}$ est impaire.`, r`La fonction $x \mapsto \sqrt{1 - x^{2}}$ est définie sur $\mathbb{R}$ tout entier.`, r`Sur $[-1\,;\,1]$, la fonction $x \mapsto x\sqrt{1 - x^{2}}$ est paire.`], answer: { type: "multi", correct: [0, 1] }, difficulty: 3 },
    { title: r`Parité de la fonction exponentielle`, prompt: r`Soit $f$ la fonction définie sur $\mathbb{R}$ par $f(x) = \mathrm{e}^{x}$. Quelle affirmation est exacte ?`, type: "qcm", options: [r`$f$ est paire, car $\mathrm{e}^{-x} = \mathrm{e}^{x}$ pour tout réel $x$.`, r`$f$ est impaire, car $\mathrm{e}^{-x} = -\mathrm{e}^{x}$ pour tout réel $x$.`, r`$f$ n'est ni paire ni impaire, car $\mathrm{e}^{-1} \neq \mathrm{e}$ et $\mathrm{e}^{0} = 1 \neq 0$.`, r`$f$ n'est ni paire ni impaire, car son domaine de définition n'est pas centré en $0$.`], answer: { type: "qcm", correct: [2] }, difficulty: 3 },
    { title: r`Calculer l'image de moins x par une fonction rationnelle`, prompt: r`Soit $f$ la fonction définie sur $\mathbb{R}$ par $f(x) = \dfrac{x^{5} - 2x}{x^{2} + 3}$. Calculer $f(-x)$ et donner l'expression obtenue.`, type: "expression", answer: { type: "expression", expected: "(-x^5+2*x)/(x^2+3)" }, difficulty: 4 },
    { title: r`Somme d'un terme pair et d'un terme impair`, prompt: r`Soit $f$ la fonction définie sur $\mathbb{R}$ par $f(x) = \dfrac{x^{2}}{x^{2} + 1} + \dfrac{x}{x^{2} + 2}$. Quelle affirmation est exacte ?`, type: "qcm", options: [r`$f$ est paire.`, r`$f$ n'est ni paire ni impaire, car $f(1) = f(-1)$.`, r`$f$ est impaire.`, r`$f$ n'est ni paire ni impaire, car $f(1) = \dfrac{5}{6}$ et $f(-1) = \dfrac{1}{6}$.`], answer: { type: "qcm", correct: [3] }, difficulty: 4 },
    { title: r`Parité d'une différence de cubes`, prompt: r`Déterminer la parité de la fonction $f$ définie sur $\mathbb{R}$ par $f(x) = (x + 1)^{3} - (x - 1)^{3}$. Répondre par « paire », « impaire » ou « ni paire ni impaire ».`, type: "short", answer: { type: "short", accepted: ["paire"] }, difficulty: 4 },
    { title: r`Reconnaître des fonctions impaires parmi quatre quotients`, prompt: r`Parmi les fonctions suivantes, lesquelles sont impaires sur leur domaine de définition ?`, type: "multi", options: [r`$x \mapsto \dfrac{x}{x^{2} + 1}$`, r`$x \mapsto \dfrac{x^{2}}{x^{2} + 1}$`, r`$x \mapsto \dfrac{x^{3} + x}{x^{2} - 4}$`, r`$x \mapsto \dfrac{1}{x^{2}}$`], answer: { type: "multi", correct: [0, 2] }, difficulty: 4 },
    { title: r`Partie paire d'une fonction définie sur R`, prompt: r`Soit $f$ la fonction définie sur $\mathbb{R}$ par $f(x) = \dfrac{x^{3} + x^{2} + x}{x^{2} + 1}$. On pose $p(x) = \dfrac{f(x) + f(-x)}{2}$ et $i(x) = \dfrac{f(x) - f(-x)}{2}$. Après avoir justifié que $p$ est paire et $i$ impaire, donner l'expression réduite de $p(x)$.`, type: "expression", answer: { type: "expression", expected: "x^2/(x^2+1)" }, difficulty: 5 },
    { title: r`Déterminer un polynôme impair sous contraintes`, prompt: r`Soit $f$ la fonction polynôme définie sur $\mathbb{R}$ par $f(x) = ax^{3} + bx^{2} + cx + d$, où $a$, $b$, $c$ et $d$ sont des réels. On sait que $f$ est impaire, que $f(1) = 4$ et que $f(2) = 14$. Donner l'expression de $f(x)$.`, type: "expression", answer: { type: "expression", expected: "x^3+3*x" }, difficulty: 5 },
    { title: r`Synthèse sur une fonction rationnelle impaire`, prompt: r`Soit $f$ la fonction définie par $f(x) = \dfrac{x^{3} - 3x}{x^{2} - 4}$. Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`Le domaine de définition de $f$ est $\mathbb{R}\setminus\{-2\,;\,2\}$.`, r`$f$ est paire.`, r`$f$ est impaire.`, r`$f(-1) = -\dfrac{2}{3}$.`], answer: { type: "multi", correct: [0, 2, 3] }, difficulty: 6 },
    { title: r`Exploiter l'imparité pour calculer des images négatives`, prompt: r`Soit $f$ une fonction impaire définie sur $\mathbb{R}$. On sait que, pour tout réel $x \ge 0$, on a $f(x) = x^{2} - 4x$. Calculer $f(-3) + f(-1)$.`, type: "numeric", answer: { type: "numeric", value: 6 }, difficulty: 6 },
  ],
  "1re-etude-fonctions-symetries-s3": [
    { title: r`Parité d'une fonction polynôme de degré 3`, prompt: r`Soit $f$ la fonction définie sur $\mathbb{R}$ par $f(x) = 5x^3 - 2x$. La fonction $f$ est :`, type: "qcm", options: [r`paire`, r`impaire`, r`ni paire ni impaire`, r`paire et impaire`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Image d'un réel négatif par une fonction paire`, prompt: r`Soit $f$ une fonction paire définie sur $[-4\,;\,4]$. On sait que $f(3) = 7$. Quelle est la valeur de $f(-3)$ ?`, type: "numeric", answer: { type: "numeric", value: 7 }, difficulty: 1 },
    { title: r`Valeur en zéro d'une fonction impaire`, prompt: r`Vrai ou faux : si $f$ est une fonction impaire définie sur $\mathbb{R}$, alors $f(0) = 0$. Répondre par « vrai » ou par « faux ».`, type: "short", answer: { type: "short", accepted: ["vrai"] }, difficulty: 1 },
    { title: r`Sens de variation d'une fonction paire sur la partie négative`, prompt: r`Soit $f$ une fonction paire définie sur $[-3\,;\,3]$, strictement décroissante sur $[0\,;\,3]$. Sur l'intervalle $[-3\,;\,0]$, la fonction $f$ est :`, type: "qcm", options: [r`décroissante`, r`constante`, r`croissante`, r`ni croissante ni décroissante`], answer: { type: "qcm", correct: [2] }, difficulty: 1 },
    { title: r`Valeur d'un extremum d'une fonction impaire`, prompt: r`Soit $f$ une fonction impaire définie sur $\mathbb{R}$. Sur $]0\,;\,+\infty[$, $f$ admet un maximum égal à $5$ atteint en $x = 2$. Quelle est la valeur du minimum de $f$ sur $]-\infty\,;\,0[$ ?`, type: "numeric", answer: { type: "numeric", value: -5 }, difficulty: 2 },
    { title: r`Parité d'une fonction rationnelle`, prompt: r`Soit $f$ la fonction définie sur $\mathbb{R}^*$ par $f(x) = \dfrac{3x}{x^2 + 1}$. La fonction $f$ est :`, type: "qcm", options: [r`paire`, r`ni paire ni impaire`, r`paire et impaire`, r`impaire`], answer: { type: "qcm", correct: [3] }, difficulty: 2 },
    { title: r`Parité, fonction nulle et dérivabilité en zéro`, prompt: r`Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`Si $f$ est impaire et définie en $0$, alors $f(0) = 0$.`, r`Si $f(0) = 0$, alors $f$ est impaire.`, r`La fonction nulle est à la fois paire et impaire.`, r`Si $f$ est paire et dérivable en $0$, alors $f'(0) = 0$.`], answer: { type: "multi", correct: [0, 2, 3] }, difficulty: 2 },
    { title: r`Parité et domaine non centré en zéro`, prompt: r`Soit $f$ la fonction définie sur $\mathbb{R} \setminus \{1\}$ par $f(x) = \dfrac{1}{x - 1}$. Est-elle paire, impaire, ou ni paire ni impaire ? Répondre par « paire », « impaire » ou « ni paire ni impaire ».`, type: "short", answer: { type: "short", accepted: ["ni paire ni impaire", "ni l'un ni l'autre", "ni l'une ni l'autre", "aucune des deux"] }, difficulty: 2 },
    { title: r`Minimum d'une fonction paire du quatrième degré`, prompt: r`Soit $f$ la fonction définie sur $\mathbb{R}$ par $f(x) = x^4 - 8x^2$. En étudiant $f$ sur $[0\,;\,+\infty[$ puis en utilisant la parité, déterminer la valeur du minimum de $f$ sur $\mathbb{R}$.`, type: "numeric", answer: { type: "numeric", value: -16 }, difficulty: 3 },
    { title: r`Expression d'une fonction impaire sur les réels négatifs`, prompt: r`Soit $f$ une fonction impaire définie sur $\mathbb{R}$. On sait que, pour tout réel $x \ge 0$, $f(x) = x^2 - 4x$. Donner l'expression de $f(x)$ en fonction de $x$ pour tout réel $x \le 0$.`, type: "expression", answer: { type: "expression", expected: "-x^2-4x", variable: "x" }, difficulty: 3 },
    { title: r`Variations d'une fonction impaire sur la partie négative`, prompt: r`Soit $f$ une fonction impaire définie sur $\mathbb{R}$. On sait que $f$ est croissante sur $[0\,;\,2]$ et décroissante sur $[2\,;\,+\infty[$. Laquelle des affirmations suivantes est vraie ?`, type: "qcm", options: [r`$f$ est décroissante sur $]-\infty\,;\,-2]$ et croissante sur $[-2\,;\,0]$.`, r`$f$ est croissante sur $]-\infty\,;\,-2]$ et décroissante sur $[-2\,;\,0]$.`, r`$f$ est décroissante sur $\mathbb{R}$.`, r`$f$ est croissante sur $\mathbb{R}$.`], answer: { type: "qcm", correct: [0] }, difficulty: 3 },
    { title: r`Maximum sur les réels négatifs d'une fonction impaire`, prompt: r`Soit $g$ la fonction définie sur $\mathbb{R}^*$ par $g(x) = 2x + \dfrac{8}{x}$. En étudiant $g$ sur $]0\,;\,+\infty[$ puis en utilisant sa parité, déterminer la valeur du maximum de $g$ sur $]-\infty\,;\,0[$.`, type: "numeric", answer: { type: "numeric", value: -8 }, difficulty: 3 },
    { title: r`Paramètre pour un minimum imposé d'une fonction paire`, prompt: r`Soit $a$ un réel strictement positif et $f_a$ la fonction définie sur $\mathbb{R}$ par $f_a(x) = x^4 - 2ax^2 + 1$. Déterminer la valeur de $a$ pour laquelle le minimum de $f_a$ sur $\mathbb{R}$ est égal à $-3$.`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 4 },
    { title: r`Tableau de variations d'une fonction paire sur un intervalle`, prompt: r`Soit $f$ une fonction paire définie sur $[-4\,;\,4]$. On sait que $f$ est strictement croissante sur $[0\,;\,2]$, strictement décroissante sur $[2\,;\,4]$, et que $f(0) = -1$, $f(2) = 3$ et $f(4) = 0$. Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`$f$ est croissante sur $[-4\,;\,-2]$ et décroissante sur $[-2\,;\,0]$.`, r`Le maximum de $f$ sur $[-4\,;\,4]$ est $3$, atteint en $x = 2$ et en $x = -2$.`, r`Le minimum de $f$ sur $[-4\,;\,4]$ est $0$, atteint en $x = 4$ et en $x = -4$.`, r`Le minimum de $f$ sur $[-4\,;\,4]$ est $-1$, atteint en $x = 0$.`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 4 },
    { title: r`Maximum local d'une fonction impaire avec valeur absolue`, prompt: r`Soit $f$ la fonction définie sur $\mathbb{R}$ par $f(x) = x\lvert x\rvert - 3x$. En utilisant la parité de $f$, déterminer la valeur du maximum local de $f$ sur $\mathbb{R}$.`, type: "numeric", answer: { type: "numeric", value: 2.25 }, difficulty: 4 },
    { title: r`Parité de la fonction dérivée d'une fonction paire`, prompt: r`Soit $f$ une fonction paire définie et dérivable sur $\mathbb{R}$. Pour tout réel $x > 0$, on sait que $f'(x) = x^2 - 2x$. Donner l'expression de $f'(x)$ en fonction de $x$ pour tout réel $x < 0$.`, type: "expression", answer: { type: "expression", expected: "-x^2-2x", variable: "x" }, difficulty: 4 },
    { title: r`Nombre d'entiers donnant trois solutions par symétrie`, prompt: r`On considère la fonction $f$ définie sur $\mathbb{R}$ par $f(x) = x^3 - 12x$. Déterminer le nombre d'entiers relatifs $m$ tels que l'équation $f(x) = m$ admette exactement trois solutions réelles distinctes.`, type: "numeric", answer: { type: "numeric", value: 31 }, difficulty: 5 },
    { title: r`Parties paire et impaire d'une fonction quelconque`, prompt: r`Soit $f$ une fonction définie sur $\mathbb{R}$. On pose, pour tout réel $x$, $g(x) = f(x) + f(-x)$ et $h(x) = f(x) - f(-x)$. Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`$g$ est paire.`, r`$h$ est impaire.`, r`$f$ est nécessairement paire ou impaire.`, r`Si $f$ est paire, alors $h$ est la fonction nulle.`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 5 },
    { title: r`Étude complète d'une fonction impaire du troisième degré`, prompt: r`Soit $f$ la fonction définie sur $\mathbb{R}$ par $f(x) = x^3 - 27x$. Laquelle des affirmations suivantes est vraie ?`, type: "qcm", options: [r`$f$ est croissante sur $\mathbb{R}$.`, r`$f$ admet un maximum local égal à $54$ atteint en $x = 3$.`, r`$f$ est décroissante sur $[-3\,;\,3]$ et $f(-3) = 54$.`, r`$f$ est croissante sur $[-3\,;\,3]$ et $f(3) = -54$.`], answer: { type: "qcm", correct: [2] }, difficulty: 6 },
    { title: r`Minimum local déduit de la dérivée et de l'imparité`, prompt: r`Soit $f$ une fonction impaire définie et dérivable sur $\mathbb{R}$, telle que $f(1) = 2$ et, pour tout réel $x \ge 0$, $f'(x) = x^2 - 4x + 3$. Déterminer la valeur du minimum local de $f$ sur $]-\infty\,;\,0[$.`, type: "numeric", answer: { type: "numeric", value: -2 }, difficulty: 6 },
  ],
  "1re-etude-fonctions-p9-s0": [
    { title: r`Dérivée nulle et stricte croissance`, prompt: r`Soit $f$ la fonction définie sur $\mathbb{R}$ par $f(x)=x^5$. Laquelle des affirmations suivantes est vraie ?`, type: "qcm", options: [r`$f$ est strictement croissante sur $\mathbb{R}$ seulement si $f'(x)>0$ pour tout réel $x$.`, r`$f$ n'est pas strictement croissante sur $\mathbb{R}$ parce que $f'(0)=0$.`, r`$f$ est strictement croissante sur $\mathbb{R}$ bien que $f'(0)=0$.`, r`$f$ admet un extremum en $0$ parce que $f'(0)=0$.`], answer: { type: "qcm", correct: [2] }, difficulty: 1 },
    { title: r`Dérivée nulle implique-t-elle un extremum`, prompt: r`Soit $f$ une fonction dérivable sur un intervalle ouvert contenant $a$. Si $f'(a)=0$, la fonction $f$ admet-elle nécessairement un extremum local en $a$ ? Répondre oui ou non.`, type: "short", answer: { type: "short", accepted: ["non"] }, difficulty: 1 },
    { title: r`Position du maximum sur un intervalle fermé`, prompt: r`Soit $f$ une fonction dérivable sur l'intervalle fermé $[-2\,;\,5]$, dont la dérivée vérifie $f'(x)>0$ pour tout $x\in\,]-2\,;\,5[$. Où le maximum de $f$ sur $[-2\,;\,5]$ est-il nécessairement atteint ?`, type: "qcm", options: [r`En un point intérieur de $[-2\,;\,5]$ où $f'(x)=0$.`, r`En la borne $x=5$, où la dérivée ne s'annule pas nécessairement.`, r`En la borne $x=-2$, car $f'(-2)\ge 0$.`, r`Il n'existe pas de maximum sur $[-2\,;\,5]$.`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Restreindre le domaine avant de dériver`, prompt: r`Pour lesquelles des fonctions suivantes faut-il restreindre l'ensemble $\mathbb{R}$ (valeur interdite ou condition sous une racine) avant de calculer la dérivée ?`, type: "multi", options: [r`$f(x)=\dfrac{x+1}{x-2}$`, r`$f(x)=\sqrt{3x-6}$`, r`$f(x)=x^3-2x$`, r`$f(x)=\dfrac{1}{\sqrt{x-1}}$`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 1 },
    { title: r`Minimum sans dérivabilité`, prompt: r`La fonction $f$ définie sur $\mathbb{R}$ par $f(x)=\lvert x-2 \rvert$ admet un minimum en $x=2$. Est-elle dérivable en $2$ ? Répondre oui ou non.`, type: "short", answer: { type: "short", accepted: ["non"] }, difficulty: 2 },
    { title: r`Valeur minimale d'un trinôme`, prompt: r`Soit $f$ la fonction définie sur $[0\,;\,5]$ par $f(x)=x^2-6x+5$. Quelle est la valeur minimale de $f$ sur cet intervalle ?`, type: "numeric", answer: { type: "numeric", value: -4 }, difficulty: 2 },
    { title: r`Monotonie sur une réunion d'intervalles`, prompt: r`La fonction $f$ définie sur $\mathbb{R}\setminus\{1\}$ par $f(x)=\dfrac{1}{x-1}$ est décroissante sur $]-\infty\,;\,1[$ et sur $]1\,;\,+\infty[$. Est-elle décroissante sur $\mathbb{R}\setminus\{1\}$ ? Répondre oui ou non.`, type: "short", answer: { type: "short", accepted: ["non"] }, difficulty: 2 },
    { title: r`Compter les solutions sur chaque intervalle`, prompt: r`Une fonction $f$ est continue sur $\mathbb{R}$. Son tableau de variations indique que $f$ est strictement croissante sur $]-\infty\,;\,0]$, strictement décroissante sur $[0\,;\,3]$ et strictement croissante sur $[3\,;\,+\infty[$, avec $f(0)=4$, $f(3)=-2$, $\lim\limits_{x\to-\infty}f(x)=-\infty$ et $\lim\limits_{x\to+\infty}f(x)=+\infty$. Combien l'équation $f(x)=1$ admet-elle de solutions dans $\mathbb{R}$ ?`, type: "numeric", answer: { type: "numeric", value: 3 }, difficulty: 2 },
    { title: r`Appliquer le théorème des valeurs intermédiaires`, prompt: r`Soit $f$ une fonction continue et strictement croissante sur $[0\,;\,4]$, telle que $f(0)=-1$ et $f(4)=3$. Laquelle des affirmations suivantes est vraie ?`, type: "qcm", options: [r`L'équation $f(x)=1$ admet une unique solution dans $[0\,;\,4]$.`, r`L'équation $f(x)=1$ admet exactement deux solutions dans $[0\,;\,4]$.`, r`On ne peut pas savoir si l'équation $f(x)=1$ admet une solution dans $[0\,;\,4]$.`, r`L'équation $f(x)=1$ admet une solution si et seulement si $f$ est dérivable sur $[0\,;\,4]$.`], answer: { type: "qcm", correct: [0] }, difficulty: 3 },
    { title: r`Réduire le numérateur d'une dérivée quotient`, prompt: r`Soit $f$ la fonction définie sur $]1\,;\,+\infty[$ par $f(x)=\dfrac{x^2+1}{x-1}$. Calculer $f'(x)$ et donner son expression réduite sous la forme d'un quotient.`, type: "expression", answer: { type: "expression", expected: "(x^2-2*x-1)/(x-1)^2", variable: "x" }, difficulty: 3 },
    { title: r`Extremum ou simple annulation de la dérivée`, prompt: r`Soit $f$ une fonction dérivable sur $\mathbb{R}$, dont la dérivée est $f'(x)=(x-1)^2(x+2)$ pour tout réel $x$. La fonction $f$ admet un extremum local :`, type: "qcm", options: [r`En $x=1$ et en $x=-2$.`, r`Seulement en $x=-2$.`, r`Seulement en $x=1$.`, r`Ni en $x=1$ ni en $x=-2$.`], answer: { type: "qcm", correct: [1] }, difficulty: 3 },
    { title: r`Ce que garantit le TVI sans monotonie`, prompt: r`Soit $f$ une fonction continue sur $[0\,;\,5]$, non monotone, telle que $f(0)=-1$ et $f(5)=3$. Quel est le nombre minimal de solutions de l'équation $f(x)=1$ que l'on peut garantir sur $[0\,;\,5]$ ?`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 3 },
    { title: r`Tableau de variations et valeur interdite`, prompt: r`Soit $f$ la fonction définie sur $\mathbb{R}\setminus\{3\}$ par $f(x)=\dfrac{1}{x-3}$. Dans un tableau de variations, laquelle des descriptions suivantes est correcte ?`, type: "qcm", options: [r`Une seule flèche décroissante, de $-\infty$ à $+\infty$, sans valeur interdite.`, r`Une flèche croissante sur $]-\infty\,;\,3[$ puis une flèche croissante sur $]3\,;\,+\infty[$, séparées par une double barre en $3$.`, r`Une flèche décroissante sur $]-\infty\,;\,3[$ puis une flèche croissante sur $]3\,;\,+\infty[$, séparées par une double barre en $3$.`, r`Une flèche décroissante sur $]-\infty\,;\,3[$ puis une flèche décroissante sur $]3\,;\,+\infty[$, séparées par une double barre en $3$, avec $-\infty$ à gauche de la barre et $+\infty$ à droite.`], answer: { type: "qcm", correct: [3] }, difficulty: 4 },
    { title: r`Multiplier par une quantité de signe inconnu`, prompt: r`Parmi les quatre affirmations suivantes concernant l'inéquation $x+\dfrac{2}{x}\le 3$, lesquelles sont vraies ?`, type: "multi", options: [r`Pour tout réel $x>0$, elle équivaut à $x^2-3x+2\le 0$.`, r`Pour tout réel $x<0$, elle équivaut à $x^2-3x+2\le 0$.`, r`Pour tout réel $x\neq 0$, on peut multiplier les deux membres par $x$ sans changer le sens de l'inégalité.`, r`Pour tout réel $x>0$, elle équivaut à $(x-1)(x-2)\le 0$.`], answer: { type: "multi", correct: [0, 3] }, difficulty: 4 },
    { title: r`Point critique hors de l'intervalle géométrique`, prompt: r`On découpe quatre carrés de côté $x$ (en cm) aux coins d'une plaque carrée de $12$ cm de côté, puis on plie pour obtenir une boîte sans couvercle. Le volume, en cm³, est $V(x)=x(12-2x)^2$ pour $x\in\,]0\,;\,6[$. La dérivée s'annule en $x=2$ et en $x=6$. Quelle valeur de $x$ rend le volume maximal ?`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 4 },
    { title: r`Nombre de solutions d'une équation cubique`, prompt: r`Soit $f$ la fonction définie sur $\mathbb{R}$ par $f(x)=x^3-3x+1$. Combien l'équation $f(x)=0$ admet-elle de solutions dans l'intervalle $[-2\,;\,2]$ ?`, type: "numeric", answer: { type: "numeric", value: 3 }, difficulty: 4 },
    { title: r`Hypothèses du théorème des valeurs intermédiaires`, prompt: r`Parmi les quatre affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`Si $f$ est continue et strictement monotone sur $[a\,;\,b]$, et si $k$ est compris entre $f(a)$ et $f(b)$, alors l'équation $f(x)=k$ admet une unique solution sur $[a\,;\,b]$.`, r`Si $f$ est continue sur $[a\,;\,b]$ et si $f(a)f(b)<0$, alors l'équation $f(x)=0$ admet exactement une solution sur $[a\,;\,b]$.`, r`Si $f$ n'est pas continue sur $[a\,;\,b]$, le théorème des valeurs intermédiaires ne permet pas de conclure à l'existence d'une solution de $f(x)=k$.`, r`Si $f$ est dérivable sur $[a\,;\,b]$, alors $f$ est continue sur $[a\,;\,b]$ et le théorème des valeurs intermédiaires s'applique.`], answer: { type: "multi", correct: [0, 2, 3] }, difficulty: 5 },
    { title: r`Numérateur réduit d'une dérivée quotient`, prompt: r`Soit $f$ la fonction définie sur $]1\,;\,+\infty[$ par $f(x)=\dfrac{x^3}{x^2-1}$. Après réduction au même dénominateur, le numérateur de $f'(x)$ est un polynôme $N(x)$. Donner l'expression réduite de $N(x)$.`, type: "expression", answer: { type: "expression", expected: "x^4-3*x^2", variable: "x" }, difficulty: 5 },
    { title: r`Minimum avec un point critique écarté`, prompt: r`Soit $f$ la fonction définie sur $]-1\,;\,+\infty[$ par $f(x)=x+\dfrac{9}{x+1}$. Quelle est la valeur minimale de $f$ sur cet intervalle ?`, type: "numeric", answer: { type: "numeric", value: 5 }, difficulty: 6 },
    { title: r`Résoudre une inéquation avec $x>0$`, prompt: r`On cherche les solutions de l'inéquation $x+\dfrac{1}{x}\le\dfrac{5}{2}$ appartenant à $]0\,;\,+\infty[$. Combien de solutions entières cette inéquation admet-elle ?`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 6 },
  ],
  "1re-etude-fonctions-p10-s0": [
    { title: r`Hypothèse du théorème des valeurs intermédiaires`, prompt: r`Soit $f$ une fonction définie sur un intervalle $[a\,;\,b]$. Pour appliquer le théorème des valeurs intermédiaires à $f$ sur $[a\,;\,b]$, quelle hypothèse est indispensable ?`, type: "qcm", options: [r`$f$ est dérivable sur $]a\,;\,b[$`, r`$f$ est continue sur $[a\,;\,b]$`, r`$f$ est strictement croissante sur $[a\,;\,b]$`, r`$f$ est paire`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Unicité d'une solution sur un intervalle`, prompt: r`Soit $f$ la fonction définie sur $\mathbb{R}$ par $f(x) = x^3 + x - 1$. On admet que $f$ est continue et strictement croissante sur $\mathbb{R}$. Combien l'équation $f(x) = 0$ admet-elle de solutions dans l'intervalle $[0\,;\,1]$ ?`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 1 },
    { title: r`Existence d'une valeur intermédiaire`, prompt: r`Soit $f$ une fonction continue sur $[1\,;\,4]$ telle que $f(1) = 2$ et $f(4) = 7$. Existe-t-il un réel $c \in [1\,;\,4]$ tel que $f(c) = 5$ ? Répondre par « oui » ou « non ».`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 1 },
    { title: r`Conditions du théorème des valeurs intermédiaires`, prompt: r`Soit $f$ une fonction continue sur $[a\,;\,b]$. Parmi les propositions suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`Si $k$ est compris entre $f(a)$ et $f(b)$, alors il existe $c \in [a\,;\,b]$ tel que $f(c) = k$.`, r`Si $f(a) < 0$ et $f(b) > 0$, alors l'équation $f(x) = 0$ admet au moins une solution dans $[a\,;\,b]$.`, r`Si $f$ est strictement monotone sur $[a\,;\,b]$ et si $f(a)$ et $f(b)$ sont de signes contraires, la solution de $f(x) = 0$ est unique dans $[a\,;\,b]$.`, r`Si $f(a)$ et $f(b)$ sont de même signe, l'équation $f(x) = 0$ n'admet aucune solution dans $[a\,;\,b]$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 1 },
    { title: r`Équation dont on garantit une solution`, prompt: r`Soit $f$ une fonction continue sur $[0\,;\,3]$ telle que $f(0) = -2$ et $f(3) = 5$. Laquelle de ces équations admet nécessairement au moins une solution dans $[0\,;\,3]$ ?`, type: "qcm", options: [r`$f(x) = 6$`, r`$f(x) = -3$`, r`$f(x) = 0$`, r`$f(x) = 7$`], answer: { type: "qcm", correct: [2] }, difficulty: 2 },
    { title: r`Nombre de solutions dans $\mathbb{R}$`, prompt: r`Soit $f$ la fonction définie sur $\mathbb{R}$ par $f(x) = x^3 + 2x - 5$. Combien l'équation $f(x) = 0$ admet-elle de solutions dans $\mathbb{R}$ ?`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 2 },
    { title: r`Corollaire du TVI et stricte monotonie`, prompt: r`Soit $f$ une fonction continue et strictement croissante sur $[a\,;\,b]$. On suppose que $f(a) < 0 < f(b)$. Alors :`, type: "qcm", options: [r`l'équation $f(x) = 0$ admet une unique solution dans $[a\,;\,b]$.`, r`l'équation $f(x) = 0$ admet au moins deux solutions dans $[a\,;\,b]$.`, r`l'équation $f(x) = 0$ n'admet aucune solution dans $[a\,;\,b]$.`, r`l'équation $f(x) = 0$ admet une infinité de solutions dans $[a\,;\,b]$.`], answer: { type: "qcm", correct: [0] }, difficulty: 2 },
    { title: r`Le TVI ne s'applique pas`, prompt: r`Soit $f$ la fonction définie sur $[-1\,;\,1]$ par $f(x) = \dfrac{1}{x}$ pour $x \neq 0$ et $f(0) = 1$. Comme $f(-1) = -1 < 0 < 1 = f(1)$, le théorème des valeurs intermédiaires permet-il d'affirmer que l'équation $f(x) = 0$ admet une solution dans $[-1\,;\,1]$ ? Répondre par « oui » ou « non ».`, type: "short", answer: { type: "short", accepted: ["non"] }, difficulty: 2 },
    { title: r`Largeur d'un encadrement par dichotomie`, prompt: r`On encadre une solution de $f(x) = 0$ sur l'intervalle $[0\,;\,4]$ par la méthode de dichotomie. Après $6$ étapes, quelle est la largeur maximale de l'intervalle obtenu ?`, type: "numeric", answer: { type: "numeric", value: 0.0625 }, difficulty: 3 },
    { title: r`Propriétés du TVI et de la dichotomie`, prompt: r`Soit $f$ une fonction continue sur $[a\,;\,b]$. Parmi les propositions suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`Si $f(a)f(b) < 0$, alors l'équation $f(x) = 0$ admet au moins une solution dans $]a\,;\,b[$.`, r`Si $f$ est strictement monotone sur $[a\,;\,b]$, l'équation $f(x) = k$ admet au plus une solution dans $[a\,;\,b]$.`, r`La dichotomie divise la largeur de l'intervalle par $2$ à chaque étape.`, r`Si $f(a)f(b) > 0$, l'équation $f(x) = 0$ n'admet aucune solution dans $[a\,;\,b]$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 3 },
    { title: r`Localiser une racine par le TVI`, prompt: r`Soit $f$ la fonction définie sur $\mathbb{R}$ par $f(x) = x^3 - 3x - 1$. On admet que l'équation $f(x) = 0$ admet une unique solution $\alpha$ dans $[1\,;\,2]$. Sachant que $f(1) = -3$, $f(1{,}5) = -2{,}125$ et $f(2) = 1$, dans quel intervalle se trouve $\alpha$ ?`, type: "qcm", options: [r`$]1\,;\,1{,}5[$`, r`$]1{,}5\,;\,2[$`, r`$]0\,;\,1[$`, r`$]2\,;\,3[$`], answer: { type: "qcm", correct: [1] }, difficulty: 3 },
    { title: r`Milieu d'un intervalle de dichotomie`, prompt: r`Soit $f$ la fonction définie sur $\mathbb{R}$ par $f(x) = x^3 + 2x - 5$. On applique la méthode de dichotomie à l'équation $f(x) = 0$ sur $[1\,;\,2]$. On a $f(1) = -2$, $f(2) = 7$, $f(1{,}5) = 1{,}375$ et $f(1{,}25) = -0{,}546875$. Après ces deux étapes, quel est le milieu de l'intervalle obtenu ?`, type: "numeric", answer: { type: "numeric", value: 1.375 }, difficulty: 3 },
    { title: r`Théorème du point fixe`, prompt: r`Soit $f$ une fonction continue sur $[0\,;\,1]$ telle que $0 \le f(x) \le 1$ pour tout $x \in [0\,;\,1]$. L'équation $f(x) = x$ admet-elle toujours au moins une solution dans $[0\,;\,1]$ ? Répondre par « oui » ou « non ».`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 4 },
    { title: r`Analyse d'une équation par TVI`, prompt: r`Soit $f$ la fonction définie sur $\mathbb{R}$ par $f(x) = x^3 + 2x - 5$. Parmi les propositions suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`$f(1) < 0$ et $f(2) > 0$.`, r`$f$ est strictement croissante sur $\mathbb{R}$.`, r`L'équation $f(x) = 0$ admet une unique solution dans $\mathbb{R}$.`, r`L'équation $f(x) = 0$ admet deux solutions dans $[1\,;\,2]$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 4 },
    { title: r`Nombre de solutions sur un segment`, prompt: r`Soit $f$ la fonction définie sur $\mathbb{R}$ par $f(x) = x^3 - 3x^2 + 1$. Combien l'équation $f(x) = 0$ admet-elle de solutions dans l'intervalle $[0\,;\,3]$ ?`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 4 },
    { title: r`Nombre d'étapes pour une précision donnée`, prompt: r`On encadre une solution de $f(x) = 0$ sur l'intervalle $[0\,;\,2]$ par la méthode de dichotomie. Combien d'étapes sont nécessaires au minimum pour que la largeur de l'intervalle obtenu soit strictement inférieure à $10^{-4}$ ?`, type: "numeric", answer: { type: "numeric", value: 15 }, difficulty: 4 },
    { title: r`Nombre de solutions d'une équation bicarrée`, prompt: r`Soit $f$ la fonction définie sur $\mathbb{R}$ par $f(x) = x^4 - 4x^2 + 2$. Combien l'équation $f(x) = 0$ admet-elle de solutions dans l'intervalle $[-2\,;\,2]$ ?`, type: "qcm", options: [r`$2$`, r`$3$`, r`$4$`, r`$5$`], answer: { type: "qcm", correct: [2] }, difficulty: 5 },
    { title: r`Point fixe avec valeurs imposées`, prompt: r`Soit $f$ une fonction continue sur $[0\,;\,1]$ telle que $f(0) = \dfrac{1}{2}$ et $f(1) = \dfrac{1}{2}$. L'équation $f(x) = x$ admet-elle nécessairement une solution dans $[0\,;\,1]$ ? Répondre par « oui » ou « non ».`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 5 },
    { title: r`Dichotomie et stricte monotonie`, prompt: r`Soit $f$ la fonction définie sur $[0\,;\,1]$ par $f(x) = x^3 + x - 1$. On note $\alpha$ l'unique solution de $f(x) = 0$ dans $[0\,;\,1]$. On donne $f(0) = -1$, $f(0{,}5) = -0{,}375$ et $f(0{,}75) = 0{,}171875$. Parmi les propositions suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`$f$ est continue et strictement croissante sur $[0\,;\,1]$.`, r`$f(0{,}5) < 0$.`, r`$\alpha \in ]0{,}5\,;\,0{,}75[$.`, r`Après une première étape de dichotomie sur $[0\,;\,1]$, on sait que $\alpha \in ]0\,;\,0{,}5[$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 6 },
    { title: r`Troisième étape de dichotomie`, prompt: r`On applique la méthode de dichotomie à l'équation $f(x) = 0$ sur $[0\,;\,1]$, où $f(x) = x^3 + x - 1$. On rappelle que $f(0{,}5) = -0{,}375$, $f(0{,}75) = 0{,}171875$ et $f(0{,}625) = -0{,}130859375$. Après ces trois étapes, quel est le milieu de l'intervalle obtenu ?`, type: "numeric", answer: { type: "numeric", value: 0.6875 }, difficulty: 6 },
  ],
  "1re-etude-fonctions-p10-s1": [
    { title: r`Hypothèses du théorème des accroissements finis`, prompt: r`Soit $f$ une fonction définie sur $[a\,;\,b]$. Quelles hypothèses permettent d'appliquer le théorème des accroissements finis ?`, type: "qcm", options: [r`$f$ est continue sur $]a\,;\,b[$ et dérivable sur $[a\,;\,b]$`, r`$f$ est continue sur $[a\,;\,b]$ et dérivable sur $]a\,;\,b[$`, r`$f$ est dérivable sur $\mathbb{R}$ uniquement`, r`$f$ est croissante sur $[a\,;\,b]$`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Point $c$ annoncé par le TAF`, prompt: r`Soit $f$ la fonction définie sur $\mathbb{R}$ par $f(x) = x^2$. Le théorème des accroissements finis appliqué à $f$ sur $[1\,;\,3]$ affirme l'existence de $c \in ]1\,;\,3[$ tel que $f(3) - f(1) = f'(c)(3 - 1)$. Quelle est la valeur de $c$ ?`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 1 },
    { title: r`Vérifier un point $c$ pour $1/x$`, prompt: r`Soit $f$ la fonction définie sur $]0\,;\,+\infty[$ par $f(x) = \dfrac{1}{x}$. Sur $[1\,;\,2]$, le TAF donne l'existence de $c \in ]1\,;\,2[$ tel que $f(2) - f(1) = f'(c)(2 - 1)$. Le réel $c = \sqrt{2}$ convient-il ? Répondre par « oui » ou « non ».`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 1 },
    { title: r`Hypothèses et conséquences du TAF`, prompt: r`Parmi les propositions suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`Le TAF exige la continuité de $f$ sur $[a\,;\,b]$.`, r`Le TAF exige la dérivabilité de $f$ sur $]a\,;\,b[$.`, r`Si $f'(x) \ge 0$ sur un intervalle $I$, alors $f$ est croissante sur $I$.`, r`Si $f'(x) = 0$ sur $I$, alors $f$ est strictement croissante sur $I$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 1 },
    { title: r`Rolle déguisé en TAF`, prompt: r`Soit $f$ la fonction définie sur $\mathbb{R}$ par $f(x) = x^2 - 4x + 3$. On a $f(0) = f(4) = 3$. Le TAF appliqué sur $[0\,;\,4]$ donne l'existence de $c \in ]0\,;\,4[$ tel que $f'(c) = 0$. Quelle valeur de $c$ convient ?`, type: "qcm", options: [r`$c = 0$`, r`$c = 1$`, r`$c = 2$`, r`$c = 4$, car $f(4) = 3$`], answer: { type: "qcm", correct: [2] }, difficulty: 2 },
    { title: r`Taux d'accroissement d'un trinôme`, prompt: r`Soit $f$ la fonction définie sur $\mathbb{R}$ par $f(x) = x^2 + 3x$. Le TAF appliqué sur $[0\,;\,2]$ donne un réel $c \in ]0\,;\,2[$ tel que $f(2) - f(0) = f'(c)(2 - 0)$. Quelle est la valeur de $c$ ?`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 2 },
    { title: r`Preuve de la croissance par le TAF`, prompt: r`Soit $f$ une fonction dérivable sur un intervalle $I$. Pour démontrer que $f'(x) \ge 0$ pour tout $x \in I$ entraîne que $f$ est croissante sur $I$, quelle démarche est correcte ?`, type: "qcm", options: [r`Il suffit de calculer $f'(0)$ et de conclure.`, r`On invoque le théorème des valeurs intermédiaires sans autre hypothèse.`, r`On vérifie que $f(a) \le f(b)$ pour un seul couple $a < b$.`, r`Pour tous $a < b$ dans $I$, le TAF donne $c \in ]a\,;\,b[$ tel que $f(b) - f(a) = f'(c)(b - a) \ge 0$.`], answer: { type: "qcm", correct: [3] }, difficulty: 2 },
    { title: r`Dérivée nulle en un point et stricte croissance`, prompt: r`Soit $f$ la fonction définie sur $\mathbb{R}$ par $f(x) = x^3$. On a $f'(0) = 0$. La fonction $f$ est-elle strictement croissante sur $\mathbb{R}$ ? Répondre par « oui » ou « non ».`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 2 },
    { title: r`Point $c$ d'un polynôme de degré $3$`, prompt: r`Soit $f$ la fonction définie sur $\mathbb{R}$ par $f(x) = x^3 - 3x$. Le TAF appliqué sur $[-1\,;\,2]$ donne un réel $c \in ]-1\,;\,2[$ tel que $f(2) - f(-1) = f'(c)(2 - (-1))$. Quelle est la seule valeur de $c$ qui convient ?`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 3 },
    { title: r`Dérivée nulle et fonction constante`, prompt: r`Soit $f$ une fonction dérivable sur un intervalle $I$. Parmi les propositions suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`Si $f'(x) = 0$ pour tout $x \in I$, alors $f$ est constante sur $I$.`, r`Si $f'(x) \ge 0$ pour tout $x \in I$, alors $f$ est croissante sur $I$.`, r`Si $f'(x) < 0$ pour tout $x \in I$, alors $f$ est strictement décroissante sur $I$.`, r`Si $f'(x) \ge 0$ sur $I$ et si $f'$ s'annule en un point isolé de $I$, alors $f$ n'est pas strictement croissante sur $I$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 3 },
    { title: r`Point $c$ pour la fonction racine carrée`, prompt: r`Soit $f$ la fonction définie sur $[0\,;\,+\infty[$ par $f(x) = \sqrt{x}$. Le TAF appliqué à $f$ sur $[1\,;\,4]$ donne un réel $c \in ]1\,;\,4[$ tel que $f(4) - f(1) = f'(c)(4 - 1)$. Quelle est la valeur exacte de $c$ ?`, type: "numeric", answer: { type: "numeric", value: 2.25 }, difficulty: 3 },
    { title: r`Encadrement d'une différence par le TAF`, prompt: r`Soit $f$ une fonction dérivable sur $\mathbb{R}$ telle que $-2 \le f'(x) \le 5$ pour tout réel $x$. Que peut-on garantir sur $f(3) - f(0)$ ?`, type: "qcm", options: [r`$-6 \le f(3) - f(0) \le 15$`, r`$0 \le f(3) - f(0) \le 15$`, r`$f(3) - f(0) = 3$`, r`$-2 \le f(3) - f(0) \le 5$`], answer: { type: "qcm", correct: [0] }, difficulty: 3 },
    { title: r`Point $c$ pour $x + \dfrac{1}{x}$`, prompt: r`Soit $f$ la fonction définie sur $]0\,;\,+\infty[$ par $f(x) = x + \dfrac{1}{x}$. Sur $[1\,;\,2]$, le TAF affirme l'existence de $c \in ]1\,;\,2[$ tel que $f(2) - f(1) = f'(c)(2 - 1)$. Le réel $c = \sqrt{2}$ est-il ce réel ? Répondre par « oui » ou « non ».`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 4 },
    { title: r`Zéros isolés de la dérivée`, prompt: r`Soit $f$ une fonction dérivable sur un intervalle $I$. Parmi les propositions suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`Si $f'(x) = 0$ pour tout $x \in I$, alors $f$ est constante sur $I$.`, r`Si $f'$ s'annule en un seul point de $I$, alors $f$ est constante sur $I$.`, r`Si $f'(x) \ge 0$ sur $I$ et si $f'$ ne s'annule qu'en un point isolé de $I$, alors $f$ est strictement croissante sur $I$.`, r`Si $f'(x) \ge 0$ sur $I$, alors $f$ est strictement croissante sur $I$.`], answer: { type: "multi", correct: [0, 2] }, difficulty: 4 },
    { title: r`Somme des points critiques`, prompt: r`Soit $f$ la fonction définie sur $\mathbb{R}$ par $f(x) = x^3 - 3x^2 + 2x$. On a $f(0) = f(2) = 0$. Donner la somme des réels $c \in ]0\,;\,2[$ tels que $f'(c) = 0$.`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 4 },
    { title: r`Encadrement de $\sqrt{101}$ par le TAF`, prompt: r`En appliquant le TAF à $f(x) = \sqrt{x}$ sur $[100\,;\,101]$, on écrit $\sqrt{101} - 10 = \dfrac{1}{2\sqrt{c}}$ avec $c \in ]100\,;\,101[$. Quelle inégalité est vraie ?`, type: "qcm", options: [r`$\dfrac{1}{21} < \sqrt{101} - 10 < \dfrac{1}{20}$`, r`$\sqrt{101} - 10 > \dfrac{1}{20}$`, r`$\sqrt{101} - 10 < \dfrac{1}{21}$`, r`$\sqrt{101} - 10 = \dfrac{1}{20}$`], answer: { type: "qcm", correct: [0] }, difficulty: 4 },
    { title: r`Nombre de points $c$ pour un polynôme bicarré`, prompt: r`Soit $f$ la fonction définie sur $\mathbb{R}$ par $f(x) = x^4 - 2x^2$. Combien de réels $c \in ]-2\,;\,2[$ vérifient $f(2) - f(-2) = f'(c)(2 - (-2))$ ?`, type: "numeric", answer: { type: "numeric", value: 3 }, difficulty: 5 },
    { title: r`Dérivée positive à zéros multiples`, prompt: r`Soit $f$ la fonction définie sur $\mathbb{R}$ par $f(x) = \dfrac{x^5}{5} - \dfrac{2x^3}{3} + x$. On a $f'(x) = (x^2 - 1)^2 \ge 0$ pour tout réel $x$. La fonction $f$ est-elle constante sur $\mathbb{R}$ ? Répondre par « oui » ou « non ».`, type: "short", answer: { type: "short", accepted: ["non"] }, difficulty: 5 },
    { title: r`Existence de plusieurs points $c$`, prompt: r`Soit $f$ la fonction définie sur $\mathbb{R}$ par $f(x) = x^3 - 3x$. Parmi les propositions suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`$f(-2) = -2$ et $f(2) = 2$.`, r`Le taux d'accroissement de $f$ entre $-2$ et $2$ vaut $1$.`, r`Il existe $c \in ]-2\,;\,2[$ tel que $f'(c) = 1$.`, r`Le réel $c = 0$ convient.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 6 },
    { title: r`Point $c$ d'un polynôme cubique`, prompt: r`Soit $f$ la fonction définie sur $\mathbb{R}$ par $f(x) = x^3 - 3x + 1$. Il existe un unique réel $c \in ]0\,;\,2[$ tel que $f(2) - f(0) = f'(c)(2 - 0)$. Donner la valeur arrondie de $c$ à $10^{-2}$ près.`, type: "numeric", answer: { type: "numeric", value: 1.15, tolerance: 0.01 }, difficulty: 6 },
  ],
  "1re-etude-fonctions-p10-s2": [
    { title: r`Définition d'une fonction convexe`, prompt: r`Soit $f$ une fonction deux fois dérivable sur un intervalle $I$. On dit que $f$ est convexe sur $I$ lorsque :`, type: "qcm", options: [r`$f$ est décroissante sur $I$`, r`$f$ est concave sur $I$`, r`$f''(x) \ge 0$ pour tout $x \in I$`, r`$f$ est constante sur $I$`], answer: { type: "qcm", correct: [2] }, difficulty: 1 },
    { title: r`Ordonnée à l'origine d'une tangente`, prompt: r`Soit $f$ la fonction définie sur $\mathbb{R}$ par $f(x) = x^2$. La tangente à la courbe de $f$ au point d'abscisse $2$ a pour équation $y = 4x + b$. Que vaut $b$ ?`, type: "numeric", answer: { type: "numeric", value: -4 }, difficulty: 1 },
    { title: r`Inégalité de tangente pour $x^2$`, prompt: r`Soit $f$ la fonction définie sur $\mathbb{R}$ par $f(x) = x^2$. A-t-on $x^2 \ge 2x - 1$ pour tout réel $x$ ? Répondre par « oui » ou « non ».`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 1 },
    { title: r`Reconnaître des fonctions convexes`, prompt: r`Parmi les fonctions suivantes, lesquelles sont convexes sur l'intervalle indiqué ?`, type: "multi", options: [r`$f(x) = x^2$ sur $\mathbb{R}$`, r`$f(x) = \dfrac{1}{x}$ sur $]0\,;\,+\infty[$`, r`$f(x) = x^3$ sur $\mathbb{R}$`, r`$f(x) = \sqrt{x}$ sur $]0\,;\,+\infty[$`], answer: { type: "multi", correct: [0, 1] }, difficulty: 1 },
    { title: r`Position d'une courbe concave`, prompt: r`Soit $f$ une fonction deux fois dérivable et concave sur un intervalle $I$. Alors la courbe de $f$ est située :`, type: "qcm", options: [r`au-dessus de toutes ses tangentes sur $I$`, r`en dessous de toutes ses tangentes sur $I$`, r`exactement sur sa tangente en tout point de $I$`, r`toujours en dessous de l'axe des abscisses`], answer: { type: "qcm", correct: [1] }, difficulty: 2 },
    { title: r`Ordonnée à l'origine de la tangente à $1/x$`, prompt: r`Soit $f$ la fonction définie sur $]0\,;\,+\infty[$ par $f(x) = \dfrac{1}{x}$. La tangente à la courbe de $f$ au point d'abscisse $2$ a pour équation $y = -\dfrac{1}{4}x + b$. Que vaut $b$ ?`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 2 },
    { title: r`Inégalité de convexité pour $1/x$`, prompt: r`Soit $f$ la fonction définie sur $]0\,;\,+\infty[$ par $f(x) = \dfrac{1}{x}$, et soit $a > 0$. La fonction $f$ est convexe sur $]0\,;\,+\infty[$. Quelle inégalité en résulte pour tout $x > 0$ ?`, type: "qcm", options: [r`$\dfrac{1}{x} \le \dfrac{1}{a} - \dfrac{x - a}{a^2}$`, r`$\dfrac{1}{x} \ge \dfrac{1}{a} + \dfrac{x - a}{a^2}$`, r`$\dfrac{1}{x} \le \dfrac{1}{a} + \dfrac{x - a}{a^2}$`, r`$\dfrac{1}{x} \ge \dfrac{1}{a} - \dfrac{x - a}{a^2}$`], answer: { type: "qcm", correct: [3] }, difficulty: 2 },
    { title: r`Inégalité de tangente pour la racine`, prompt: r`Soit $f$ la fonction définie sur $]0\,;\,+\infty[$ par $f(x) = \sqrt{x}$. A-t-on $\sqrt{x} \le \dfrac{x+1}{2}$ pour tout $x > 0$ ? Répondre par « oui » ou « non ».`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 2 },
    { title: r`Intersection d'une tangente avec l'axe des abscisses`, prompt: r`Soit $f$ la fonction définie sur $\mathbb{R}$ par $f(x) = x^2$. La tangente à la courbe de $f$ au point d'abscisse $-1$ coupe l'axe des abscisses en un point d'abscisse $x_0$. Que vaut $x_0$ ?`, type: "numeric", answer: { type: "numeric", value: -0.5 }, difficulty: 3 },
    { title: r`Propriétés de la convexité`, prompt: r`Soit $f$ une fonction deux fois dérivable sur un intervalle $I$. Parmi les propositions suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`Si $f'' \ge 0$ sur $I$, alors pour tout $a \in I$ et tout $x \in I$, $f(x) \ge f(a) + f'(a)(x-a)$.`, r`Si $f$ est convexe sur $I$, alors pour tous $x,y \in I$, $f\left(\dfrac{x+y}{2}\right) \le \dfrac{f(x)+f(y)}{2}$.`, r`Si $f$ est concave sur $I$, alors sa courbe est au-dessus de chacune de ses tangentes.`, r`La somme de deux fonctions convexes sur $I$ est convexe sur $I$.`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 3 },
    { title: r`Égalité dans une inégalité de tangente`, prompt: r`Soit $f$ la fonction définie sur $]0\,;\,+\infty[$ par $f(x) = \sqrt{x}$. Sa concavité donne, pour tout $x > 0$, $\sqrt{x} \le \dfrac{x}{4} + 1$. Pour quelle valeur de $x > 0$ cette inégalité est-elle une égalité ?`, type: "numeric", answer: { type: "numeric", value: 4 }, difficulty: 3 },
    { title: r`Signe de la dérivée seconde`, prompt: r`Soit $f$ une fonction deux fois dérivable sur un intervalle $I$ telle que $f''(x) \ge 0$ pour tout $x \in I$. Alors :`, type: "qcm", options: [r`la courbe de $f$ est située au-dessus de chacune de ses tangentes sur $I$`, r`la courbe de $f$ est située en dessous de chacune de ses tangentes sur $I$`, r`la fonction $f'$ est décroissante sur $I$`, r`la fonction $f$ est concave sur $I$`], answer: { type: "qcm", correct: [0] }, difficulty: 3 },
    { title: r`Convexité d'un polynôme de degré $4$`, prompt: r`Soit $f$ la fonction définie sur $\mathbb{R}$ par $f(x) = x^4 - 2x^2$. La fonction $f$ est-elle convexe sur l'intervalle $[-1\,;\,1]$ ? Répondre par « oui » ou « non ».`, type: "short", answer: { type: "short", accepted: ["non"] }, difficulty: 4 },
    { title: r`Inégalités classiques de convexité`, prompt: r`Parmi les inégalités suivantes, lesquelles sont vraies pour tout réel $x > 0$ ?`, type: "multi", options: [r`$\sqrt{x} \le \dfrac{x+1}{2}$`, r`$\dfrac{1}{x} \ge 2 - x$`, r`$x^2 \ge 2x - 1$`, r`$\sqrt{x} \ge \dfrac{x+1}{2}$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 4 },
    { title: r`Écart de convexité`, prompt: r`Soit $f$ la fonction définie sur $\mathbb{R}$ par $f(x) = x^2$. Pour $x = 0$, $y = 3$ et $t = \dfrac{1}{3}$, calculer $t\,f(x) + (1-t)\,f(y) - f\big(tx + (1-t)y\big)$.`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 4 },
    { title: r`Meilleure constante dans une inégalité`, prompt: r`Quelle est la plus petite constante réelle $C$ telle que $\sqrt{x} \le \dfrac{x}{4} + C$ pour tout réel $x > 0$ ?`, type: "qcm", options: [r`$\dfrac{1}{2}$`, r`$1$`, r`$2$`, r`$4$`], answer: { type: "qcm", correct: [1] }, difficulty: 4 },
    { title: r`Meilleur minorant d'un polynôme`, prompt: r`Quel est le plus grand réel $b$ tel que $x^3 \ge 3x + b$ pour tout réel $x \ge 0$ ?`, type: "numeric", answer: { type: "numeric", value: -2 }, difficulty: 5 },
    { title: r`Fonction convexe nulle aux bornes`, prompt: r`Soit $f$ une fonction deux fois dérivable sur $\mathbb{R}$, convexe, telle que $f(0) = 0$ et $f(1) = 0$. La fonction $f$ peut-elle être strictement positive en un point de $]0\,;\,1[$ ? Répondre par « oui » ou « non ».`, type: "short", answer: { type: "short", accepted: ["non"] }, difficulty: 5 },
    { title: r`Convexité, tangentes et milieu`, prompt: r`Parmi les propositions suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`Pour $f(x) = x^2$, on a $\left(\dfrac{x+y}{2}\right)^2 \le \dfrac{x^2+y^2}{2}$ pour tous réels $x,y$.`, r`Si $f$ est concave sur $I$, alors $f\left(\dfrac{x+y}{2}\right) \ge \dfrac{f(x)+f(y)}{2}$ pour tous $x,y \in I$.`, r`La fonction $f(x) = \sqrt{x}$ est convexe sur $]0\,;\,+\infty[$.`, r`Si $f'' \ge 0$ sur $I$, alors $f(x) \ge f(a) + f'(a)(x-a)$ pour tous $a,x \in I$.`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 6 },
    { title: r`Meilleur minorant affine`, prompt: r`Quel est le plus grand réel $b$ tel que $x^4 - 4x^3 + 6x^2 \ge 4x + b$ pour tout réel $x$ ?`, type: "numeric", answer: { type: "numeric", value: -1 }, difficulty: 6 },
  ],
  "1re-etude-fonctions-p10-s3": [
    { title: r`Énoncé de l'inégalité des accroissements finis`, prompt: r`Soit $f$ une fonction dérivable sur un intervalle $I$ et soit $M \ge 0$ tel que $|f'(x)| \le M$ pour tout $x \in I$. Alors, pour tous $a,b \in I$ :`, type: "qcm", options: [r`$|f(b)-f(a)| \ge M|b-a|$`, r`$|f(b)-f(a)| \le M|b-a|$`, r`$f(b)-f(a) = M(b-a)$`, r`$|f(b)-f(a)| \le |b-a|$`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Constante de Lipschitz d'une fonction affine`, prompt: r`Soit $f$ la fonction définie sur $\mathbb{R}$ par $f(x) = 3x + 1$. Quel est le plus petit réel $M \ge 0$ tel que $|f(b)-f(a)| \le M|b-a|$ pour tous réels $a$ et $b$ ?`, type: "numeric", answer: { type: "numeric", value: 3 }, difficulty: 1 },
    { title: r`Majoration pour $x^2$ sur $[0\,;\,1]$`, prompt: r`Soit $f$ la fonction définie sur $[0\,;\,1]$ par $f(x) = x^2$. A-t-on $|f(b)-f(a)| \le 2|b-a|$ pour tous $a,b \in [0\,;\,1]$ ? Répondre par « oui » ou « non ».`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 1 },
    { title: r`Conséquences de l'IAF`, prompt: r`Soit $f$ une fonction dérivable sur un intervalle $I$. Parmi les propositions suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`Si $|f'(x)| \le M$ sur $I$, alors $|f(b)-f(a)| \le M|b-a|$ pour tous $a,b \in I$.`, r`Si $f'(x) \le M$ sur $I$, alors $|f(b)-f(a)| \le M|b-a|$ pour tous $a,b \in I$.`, r`Si $|f'(x)| \le M$ sur $I$, alors $f$ est $M$-lipschitzienne sur $I$.`, r`Si $|f'(x)| \le M$ sur $I$ et si $a < b$, alors $f(b)-f(a) \le M(b-a)$.`], answer: { type: "multi", correct: [0, 2, 3] }, difficulty: 1 },
    { title: r`Constante de Lipschitz de la racine carrée`, prompt: r`Soit $f$ la fonction définie sur $[1\,;\,+\infty[$ par $f(x) = \sqrt{x}$. Quel est le plus petit réel $M \ge 0$ tel que $|f(b)-f(a)| \le M|b-a|$ pour tous $a,b \ge 1$ ?`, type: "qcm", options: [r`$2$`, r`$1$`, r`$\dfrac{1}{2}$`, r`$\dfrac{1}{4}$`], answer: { type: "qcm", correct: [2] }, difficulty: 2 },
    { title: r`Constante de Lipschitz sur un segment`, prompt: r`Soit $f$ la fonction définie sur $[0\,;\,3]$ par $f(x) = x^2$. Quel est le plus petit réel $M \ge 0$ tel que $|f(b)-f(a)| \le M|b-a|$ pour tous $a,b \in [0\,;\,3]$ ?`, type: "numeric", answer: { type: "numeric", value: 6 }, difficulty: 2 },
    { title: r`Majoration d'une variation`, prompt: r`Soit $f$ une fonction dérivable sur $\mathbb{R}$ telle que $|f'(x)| \le 3$ pour tout réel $x$ et $f(1) = 2$. Quelle majoration de $|f(5)-2|$ obtient-on par l'inégalité des accroissements finis ?`, type: "qcm", options: [r`$|f(5)-2| \le 3$`, r`$|f(5)-2| \le 5$`, r`$|f(5)-2| \le 15$`, r`$|f(5)-2| \le 12$`], answer: { type: "qcm", correct: [3] }, difficulty: 2 },
    { title: r`Majoration pour $x^3$ sur $[0\,;\,1]$`, prompt: r`Soit $f$ la fonction définie sur $[0\,;\,1]$ par $f(x) = x^3$. A-t-on $|f(b)-f(a)| \le 3|b-a|$ pour tous $a,b \in [0\,;\,1]$ ? Répondre par « oui » ou « non ».`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 2 },
    { title: r`Majoration de $\sqrt{1{,}08}-1$`, prompt: r`En appliquant l'inégalité des accroissements finis à $f(x) = \sqrt{x}$ sur $[1\,;\,1{,}08]$, quelle majoration obtient-on pour $\sqrt{1{,}08} - 1$ ?`, type: "numeric", answer: { type: "numeric", value: 0.04 }, difficulty: 3 },
    { title: r`Lipschitz et dérivée bornée`, prompt: r`Parmi les propositions suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`Si $f$ est dérivable sur $I$ et $|f'(x)| \le M$ sur $I$, alors $f$ est $M$-lipschitzienne sur $I$.`, r`Si $f$ est $M$-lipschitzienne sur $I$ et dérivable en $x_0 \in I$, alors $|f'(x_0)| \le M$.`, r`Si $|f'(x)| \le M$ sur $I$, alors $|f(b)-f(a)| \le M|b-a|$ pour tous $a,b \in I$.`, r`Si $|f'(x)| \le M$ sur $I$ et si $f(a) = f(b)$ pour deux réels distincts $a,b$ de $I$, alors $f$ est constante sur $I$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 3 },
    { title: r`Majoration de $|f(2)|$ par l'IAF`, prompt: r`Soit $f$ une fonction dérivable sur $[0\,;\,2]$ telle que $f(0) = 1$ et $|f'(x)| \le 4$ pour tout $x \in [0\,;\,2]$. Quelle est la meilleure majoration de $|f(2)|$ que l'on puisse garantir ?`, type: "qcm", options: [r`$|f(2)| \le 9$`, r`$|f(2)| \le 8$`, r`$|f(2)| \le 1$`, r`$|f(2)| \le 17$`], answer: { type: "qcm", correct: [0] }, difficulty: 3 },
    { title: r`Plus grand minorant possible`, prompt: r`Soit $f$ une fonction dérivable sur $[0\,;\,2]$ telle que $f(0) = 1$ et $|f'(x)| \le 3$ pour tout $x \in [0\,;\,2]$. Quel est le plus grand minorant que l'on puisse garantir pour $f(2)$ ?`, type: "numeric", answer: { type: "numeric", value: -5 }, difficulty: 3 },
    { title: r`Unicité d'un point fixe par contraction`, prompt: r`Soit $f$ une fonction dérivable sur $\mathbb{R}$ telle que $|f'(x)| \le \dfrac{1}{2}$ pour tout réel $x$. L'équation $f(x) = x$ admet-elle au plus une solution dans $\mathbb{R}$ ? Répondre par « oui » ou « non ».`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 4 },
    { title: r`Fonctions lipschitziennes`, prompt: r`Parmi les propositions suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`La fonction $f(x) = \sqrt{x}$ est $\dfrac{1}{2}$-lipschitzienne sur $[1\,;\,+\infty[$.`, r`La fonction $f(x) = \dfrac{1}{x}$ est $1$-lipschitzienne sur $[1\,;\,+\infty[$.`, r`La fonction $f(x) = x^2$ est $4$-lipschitzienne sur $[1\,;\,2]$.`, r`La fonction $f(x) = x^3$ est $3$-lipschitzienne sur $[0\,;\,2]$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 4 },
    { title: r`Constante de Lipschitz de $x + \dfrac{1}{x}$`, prompt: r`Soit $f$ la fonction définie sur $[1\,;\,2]$ par $f(x) = x + \dfrac{1}{x}$. Quel est le plus petit réel $M \ge 0$ tel que $|f(b)-f(a)| \le M|b-a|$ pour tous $a,b \in [1\,;\,2]$ ?`, type: "numeric", answer: { type: "numeric", value: 0.75 }, difficulty: 4 },
    { title: r`Point fixe d'une contraction`, prompt: r`Soit $f$ une fonction dérivable sur $\mathbb{R}$ telle que $|f'(x)| \le \dfrac{1}{2}$ pour tout réel $x$. Que peut-on dire de l'équation $f(x) = x$ ?`, type: "qcm", options: [r`Elle admet toujours une unique solution dans $\mathbb{R}$.`, r`Elle admet au plus une solution, sans garantie d'existence.`, r`Elle n'admet aucune solution dans $\mathbb{R}$.`, r`Elle admet une infinité de solutions dans $\mathbb{R}$.`], answer: { type: "qcm", correct: [0] }, difficulty: 4 },
    { title: r`Constante de Lipschitz de $\sqrt{x^2+1}$`, prompt: r`Soit $f$ la fonction définie sur $[0\,;\,1]$ par $f(x) = \sqrt{x^2+1}$. Soit $M$ le plus petit réel $M \ge 0$ tel que $|f(b)-f(a)| \le M|b-a|$ pour tous $a,b \in [0\,;\,1]$. Que vaut $M^2$ ?`, type: "numeric", answer: { type: "numeric", value: 0.5 }, difficulty: 5 },
    { title: r`Dérivée atteignant $1$`, prompt: r`Soit $f$ une fonction dérivable sur $[0\,;\,1]$ telle que $f(0) = 0$ et $f(1) = 1$. Existe-t-il nécessairement un réel $x \in ]0\,;\,1[$ tel que $|f'(x)| \ge 1$ ? Répondre par « oui » ou « non ».`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 5 },
    { title: r`Caractérisation des fonctions lipschitziennes`, prompt: r`Parmi les propositions suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`Si $f$ est dérivable sur $I$ et $|f'(x)| \le M$ sur $I$, alors $f$ est $M$-lipschitzienne sur $I$.`, r`Si $f$ est $M$-lipschitzienne sur $I$, alors pour tout $x$ où $f$ est dérivable, $|f'(x)| \le M$.`, r`La fonction $x \mapsto \sqrt{x}$ est $\dfrac{1}{2}$-lipschitzienne sur $[1\,;\,+\infty[$.`, r`La fonction $x \mapsto x^2$ est $2$-lipschitzienne sur $[0\,;\,+\infty[$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 6 },
    { title: r`Constante de Lipschitz d'un polynôme`, prompt: r`Soit $f$ la fonction définie sur $[0\,;\,2]$ par $f(x) = x^3 - 3x$. Quel est le plus petit réel $M \ge 0$ tel que $|f(b)-f(a)| \le M|b-a|$ pour tous $a,b \in [0\,;\,2]$ ?`, type: "numeric", answer: { type: "numeric", value: 9 }, difficulty: 6 },
  ],
  "1re-etude-fonctions-p10-s4": [
    { title: r`Définition formelle de $\lim_{x \to +\infty} f(x) = +\infty$`, prompt: r`Quelle écriture quantifiée traduit exactement $\lim_{x \to +\infty} f(x) = +\infty$ ?`, type: "qcm", options: [r`$\forall M>0,\ \exists A>0,\ \forall x,\ x \ge A \Rightarrow f(x) \le M$`, r`$\forall M>0,\ \exists A>0,\ \forall x,\ x \ge A \Rightarrow f(x) \ge M$`, r`$\exists M>0,\ \forall A>0,\ \forall x,\ x \ge A \Rightarrow f(x) \ge M$`, r`$\forall A>0,\ \exists M>0,\ \forall x,\ x \ge A \Rightarrow f(x) \ge M$`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Limite d'un quotient en $+\infty$`, prompt: r`Calculer $\lim_{x \to +\infty} \dfrac{3x^2-5}{x^2+1}$.`, type: "numeric", answer: { type: "numeric", value: 3 }, difficulty: 1 },
    { title: r`Asymptote verticale de $1/(x-2)$`, prompt: r`Soit $f$ la fonction définie sur $\mathbb{R} \setminus \{2\}$ par $f(x) = \dfrac{1}{x-2}$. La droite d'équation $x=2$ est-elle une asymptote verticale à la courbe de $f$ ? Répondre par « oui » ou « non ».`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 1 },
    { title: r`Définitions des asymptotes`, prompt: r`Parmi les propositions suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`La droite d'équation $x=a$ est une asymptote verticale à la courbe de $f$ lorsque $\lim_{x \to a} f(x) = \pm\infty$.`, r`La droite d'équation $y=b$ est une asymptote horizontale à la courbe de $f$ lorsque $\lim_{x \to \pm\infty} f(x) = b$.`, r`Toute fonction rationnelle admet au moins une asymptote verticale.`, r`Toute fonction rationnelle admet une asymptote horizontale ou oblique en $+\infty$.`], answer: { type: "multi", correct: [0, 1] }, difficulty: 1 },
    { title: r`Limite d'une homographique en $+\infty$`, prompt: r`Quelle est la valeur de $\lim_{x \to +\infty} \dfrac{2x+3}{x-1}$ ?`, type: "qcm", options: [r`$0$`, r`$1$`, r`$2$`, r`$3$`], answer: { type: "qcm", correct: [2] }, difficulty: 2 },
    { title: r`Ordonnée à l'origine de l'asymptote oblique`, prompt: r`Soit $f$ la fonction définie sur $\mathbb{R} \setminus \{-1\}$ par $f(x) = \dfrac{x^2+2x+3}{x+1}$. La courbe de $f$ admet une asymptote oblique d'équation $y = x + b$. Que vaut $b$ ?`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 2 },
    { title: r`Limite avec une racine carrée`, prompt: r`Quelle est la valeur de $\lim_{x \to +\infty} \dfrac{\sqrt{x}+2}{x+1}$ ?`, type: "qcm", options: [r`$0$`, r`$\dfrac{1}{2}$`, r`$1$`, r`$+\infty$`], answer: { type: "qcm", correct: [0] }, difficulty: 2 },
    { title: r`Limite à droite en une valeur interdite`, prompt: r`Soit $f$ la fonction définie sur $\mathbb{R} \setminus \{-1\,;\,1\}$ par $f(x) = \dfrac{x^2+1}{x^2-1}$. A-t-on $\lim_{x \to 1^+} f(x) = +\infty$ ? Répondre par « oui » ou « non ».`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 2 },
    { title: r`Limite d'une différence avec une racine`, prompt: r`Calculer $\lim_{x \to +\infty} \big(\sqrt{x^2+1} - x\big)$.`, type: "numeric", answer: { type: "numeric", value: 0 }, difficulty: 3 },
    { title: r`Asymptotes d'une fonction rationnelle`, prompt: r`Soit $f$ la fonction définie sur $\mathbb{R} \setminus \{1\}$ par $f(x) = \dfrac{2x^2-3x+3}{x-1}$. Parmi les propositions suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`La droite d'équation $x=1$ est une asymptote verticale à la courbe de $f$.`, r`La droite d'équation $y=2x-1$ est une asymptote oblique à la courbe de $f$ en $+\infty$ et en $-\infty$.`, r`La droite d'équation $y=2$ est une asymptote horizontale à la courbe de $f$.`, r`On a $\lim_{x \to +\infty} \big(f(x)-(2x-1)\big)=0$.`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 3 },
    { title: r`Limite d'une différence avec une racine`, prompt: r`Calculer $\lim_{x \to +\infty} \big(\sqrt{x^2+x} - x\big)$.`, type: "numeric", answer: { type: "numeric", value: 0.5 }, difficulty: 3 },
    { title: r`Comportement aux bornes de $\dfrac{x+2}{x-1}$`, prompt: r`Soit $f$ la fonction définie sur $\mathbb{R} \setminus \{1\}$ par $f(x) = \dfrac{x+2}{x-1}$. Que vaut $\displaystyle\lim_{x \to 1^-} f(x)$ ?`, type: "qcm", options: [r`$-\infty$`, r`$+\infty$`, r`$0$`, r`$3$`], answer: { type: "qcm", correct: [0] }, difficulty: 3 },
    { title: r`Asymptote horizontale et valeur interdite`, prompt: r`Soit $f$ la fonction définie sur $\mathbb{R} \setminus \{-2\,;\,2\}$ par $f(x) = \dfrac{3x^2+1}{x^2-4}$. La droite d'équation $y=3$ est-elle une asymptote horizontale à la courbe de $f$ en $+\infty$ et en $-\infty$ ? Répondre par « oui » ou « non ».`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 4 },
    { title: r`Asymptotes d'une fonction rationnelle`, prompt: r`Soit $f$ la fonction définie sur $\mathbb{R} \setminus \{0\}$ par $f(x) = \dfrac{2x^2+1}{x}$. Parmi les propositions suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`La droite d'équation $x=0$ est une asymptote verticale à la courbe de $f$.`, r`La droite d'équation $y=2x$ est une asymptote oblique à la courbe de $f$ en $+\infty$ et en $-\infty$.`, r`On a $f(x) - 2x = \dfrac{1}{x}$.`, r`La droite d'équation $y=0$ est une asymptote horizontale à la courbe de $f$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 4 },
    { title: r`Ordonnée à l'origine d'une asymptote oblique`, prompt: r`Soit $f$ la fonction définie sur $\mathbb{R} \setminus \{-2\}$ par $f(x) = \dfrac{-2x^2+3x+5}{x+2}$. La courbe de $f$ admet une asymptote oblique d'équation $y = ax + b$. Que vaut $b$ ?`, type: "numeric", answer: { type: "numeric", value: 7 }, difficulty: 4 },
    { title: r`Choix du rang $A$ dans une limite`, prompt: r`Soit $\varepsilon > 0$. Pour la fonction $f(x) = \dfrac{1}{x}$ sur $]0\,;\,+\infty[$, quelle valeur de $A > 0$ permet de garantir que $x \ge A$ entraîne $0 < f(x) \le \varepsilon$ ?`, type: "qcm", options: [r`$A = \varepsilon$`, r`$A = \dfrac{1}{\varepsilon}$`, r`$A = \varepsilon^2$`, r`$A = \dfrac{1}{\varepsilon^2}$`], answer: { type: "qcm", correct: [1] }, difficulty: 4 },
    { title: r`Limite par quantité conjuguée`, prompt: r`Calculer $\lim_{x \to +\infty} \big(\sqrt{x^2+3x+1} - x\big)$.`, type: "numeric", answer: { type: "numeric", value: 1.5 }, difficulty: 5 },
    { title: r`Asymptote oblique d'une fonction irrationnelle`, prompt: r`Soit $f$ la fonction définie sur $\mathbb{R}$ par $f(x) = x + \sqrt{x^2+1}$. La courbe de $f$ admet-elle une asymptote oblique en $+\infty$ ? Répondre par « oui » ou « non ».`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 5 },
    { title: r`Simplification par factorisation`, prompt: r`Soit $f$ la fonction définie sur $\mathbb{R} \setminus \{1\}$ par $f(x) = \dfrac{x^2-3x+2}{x-1}$. Parmi les propositions suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`La droite d'équation $x=1$ est une asymptote verticale à la courbe de $f$.`, r`On a $\lim_{x \to 1} f(x) = -1$.`, r`Pour tout $x \neq 1$, $f(x) = x - 2$.`, r`La courbe de $f$ est la droite d'équation $y = x - 2$, privée du point de coordonnées $(1\,;\,-1)$.`], answer: { type: "multi", correct: [1, 2, 3] }, difficulty: 6 },
    { title: r`Paramètre pour une asymptote oblique donnée`, prompt: r`Soit $a$ un réel et $f$ la fonction définie sur $\mathbb{R} \setminus \{-1\}$ par $f(x) = \dfrac{x^2+ax+1}{x+1}$. La courbe de $f$ admet la droite d'équation $y = x+3$ comme asymptote oblique. Que vaut $a$ ?`, type: "numeric", answer: { type: "numeric", value: 4 }, difficulty: 6 },
  ],
  "1re-etude-fonctions-p10-s5": [
    { title: r`Dérivée de $f_m(x) = x^3 - 3mx + 1$`, prompt: r`Soit $m$ un réel fixé et $f_m$ la fonction définie sur $\mathbb{R}$ par $f_m(x) = x^3 - 3mx + 1$. Quelle est l'expression de $f_m'(x)$ ?`, type: "qcm", options: [r`$3x^2 - 3m$`, r`$x^2 - 3m$`, r`$3x^2 - 3mx$`, r`$3x^2 + 3m$`], answer: { type: "qcm", correct: [0] }, difficulty: 1 },
    { title: r`Minimum local pour $m = 4$`, prompt: r`Soit $f_4$ la fonction définie sur $\mathbb{R}$ par $f_4(x) = x^3 - 12x + 1$. La fonction $f_4$ admet un minimum local en $x = 2$. Que vaut ce minimum local ?`, type: "numeric", answer: { type: "numeric", value: -15 }, difficulty: 1 },
    { title: r`Cas $m < 0$`, prompt: r`Soit $m < 0$ et $f_m$ la fonction définie sur $\mathbb{R}$ par $f_m(x) = x^3 - 3mx + 1$. La fonction $f_m$ est-elle strictement croissante sur $\mathbb{R}$ ? Répondre par « oui » ou « non ».`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 1 },
    { title: r`Premières propriétés de la famille $f_m$`, prompt: r`Soit $m$ un réel fixé et $f_m$ la fonction définie sur $\mathbb{R}$ par $f_m(x) = x^3 - 3mx + 1$. Parmi les propositions suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`Pour tout réel $x$, $f_m'(x) = 3(x^2 - m)$.`, r`Si $m < 0$, alors $f_m'(x) > 0$ pour tout réel $x$.`, r`Si $m > 0$, alors $f_m$ admet deux extrema locaux.`, r`Si $m = 0$, alors $f_0$ admet un minimum local en $0$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 1 },
    { title: r`Variations lorsque $m < 0$`, prompt: r`Soit $m < 0$ et $f_m$ la fonction définie sur $\mathbb{R}$ par $f_m(x) = x^3 - 3mx + 1$. Quel est le sens de variation de $f_m$ sur $\mathbb{R}$ ?`, type: "qcm", options: [r`$f_m$ est strictement décroissante sur $\mathbb{R}$`, r`$f_m$ est décroissante puis croissante sur $\mathbb{R}$`, r`$f_m$ est croissante puis décroissante sur $\mathbb{R}$`, r`$f_m$ est strictement croissante sur $\mathbb{R}$`], answer: { type: "qcm", correct: [3] }, difficulty: 2 },
    { title: r`Abscisse du maximum local pour $m = 9$`, prompt: r`Soit $f_9$ la fonction définie sur $\mathbb{R}$ par $f_9(x) = x^3 - 27x + 1$. La fonction $f_9$ admet un maximum local en un réel $x_0$. Que vaut $x_0$ ?`, type: "numeric", answer: { type: "numeric", value: -3 }, difficulty: 2 },
    { title: r`Minimum de $x^2 - 2mx + 1$`, prompt: r`Soit $m$ un réel et $g_m$ la fonction définie sur $\mathbb{R}$ par $g_m(x) = x^2 - 2mx + 1$. Quelle est la valeur du minimum de $g_m$ sur $\mathbb{R}$ ?`, type: "qcm", options: [r`$1 + m^2$`, r`$-m^2$`, r`$1 - m^2$`, r`$m - 1$`], answer: { type: "qcm", correct: [2] }, difficulty: 2 },
    { title: r`Minimum de $x + \dfrac{m}{x}$`, prompt: r`Soit $m > 0$ et $h_m$ la fonction définie sur $]0\,;\,+\infty[$ par $h_m(x) = x + \dfrac{m}{x}$. La fonction $h_m$ admet-elle un minimum en $x = \sqrt{m}$ ? Répondre par « oui » ou « non ».`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 2 },
    { title: r`Extrema locaux pour $m > 0$`, prompt: r`Soit $m > 0$ et $f_m$ la fonction définie sur $\mathbb{R}$ par $f_m(x) = x^3 - 3mx + 1$. Parmi les propositions suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`$f_m'$ s'annule en $-\sqrt{m}$ et en $\sqrt{m}$.`, r`$f_m$ admet un maximum local en $x = \sqrt{m}$.`, r`Le minimum local de $f_m$ vaut $1 - 2m\sqrt{m}$.`, r`Le maximum local de $f_m$ vaut $1 + 2m\sqrt{m}$.`], answer: { type: "multi", correct: [0, 2, 3] }, difficulty: 3 },
    { title: r`Minimum local imposé`, prompt: r`Soit $m > 0$ et $f_m$ la fonction définie sur $\mathbb{R}$ par $f_m(x) = x^3 - 3mx + 1$. Pour quelle valeur de $m$ le minimum local de $f_m$ vaut-il $-15$ ?`, type: "numeric", answer: { type: "numeric", value: 4 }, difficulty: 3 },
    { title: r`Écart entre les extrema`, prompt: r`Soit $m > 0$ et $f_m$ la fonction définie sur $\mathbb{R}$ par $f_m(x) = x^3 - 3mx + 1$. Les deux extrema locaux de $f_m$ ont pour abscisses $-\sqrt{m}$ et $\sqrt{m}$. Pour quelle valeur de $m$ leur écart est-il égal à $4$ ?`, type: "numeric", answer: { type: "numeric", value: 4 }, difficulty: 3 },
    { title: r`Trois solutions réelles distinctes`, prompt: r`Soit $m > 0$. Pour quelle condition sur $m$ l'équation $x^3 - 3x + m = 0$ admet-elle exactement trois solutions réelles distinctes ?`, type: "qcm", options: [r`$m > 2$`, r`$-2 < m < 0$`, r`$m < 0$`, r`$0 < m < 2$`], answer: { type: "qcm", correct: [3] }, difficulty: 3 },
    { title: r`Monotonie sur $[\sqrt{m}\,;\,+\infty[$`, prompt: r`Soit $m > 0$. La fonction $f_m$ définie sur $\mathbb{R}$ par $f_m(x) = x^3 - 3mx + 1$ est-elle strictement croissante sur $[\sqrt{m}\,;\,+\infty[$ ? Répondre par « oui » ou « non ».`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 4 },
    { title: r`Étude de $x + \dfrac{m}{x}$`, prompt: r`Soit $m > 0$ et $h_m$ la fonction définie sur $]0\,;\,+\infty[$ par $h_m(x) = x + \dfrac{m}{x}$. Parmi les propositions suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`Pour tout $x > 0$, $h_m'(x) = 1 + \dfrac{m}{x^2}$.`, r`$h_m$ est strictement décroissante sur $]0\,;\,\sqrt{m}]$.`, r`$h_m(\sqrt{m}) = 2\sqrt{m}$.`, r`On a $\lim_{x \to 0^+} h_m(x) = +\infty$.`], answer: { type: "multi", correct: [1, 2, 3] }, difficulty: 4 },
    { title: r`Minimum local nul`, prompt: r`Soit $m > 0$ et $f_m$ la fonction définie sur $\mathbb{R}$ par $f_m(x) = x^3 - 3mx + 1$. Pour quelle valeur de $m$ le minimum local de $f_m$ est-il égal à $0$ ? Donner la valeur arrondie à $10^{-2}$ près.`, type: "numeric", answer: { type: "numeric", value: 0.63, tolerance: 0.01 }, difficulty: 4 },
    { title: r`Produit des extrema locaux`, prompt: r`Soit $m > 0$ et $f_m$ la fonction définie sur $\mathbb{R}$ par $f_m(x) = x^3 - 3mx + 1$. Le maximum local vaut $1 + 2m\sqrt{m}$ et le minimum local vaut $1 - 2m\sqrt{m}$. Que vaut leur produit ?`, type: "qcm", options: [r`$1 + 4m^3$`, r`$1 - 4m^3$`, r`$1 - 4m^2$`, r`$1 - 2m^3$`], answer: { type: "qcm", correct: [1] }, difficulty: 4 },
    { title: r`Extremum local de valeur $9$`, prompt: r`Soit $m > 0$ et $f_m$ la fonction définie sur $\mathbb{R}$ par $f_m(x) = x^3 - 3mx + 1$. Pour quelle valeur de $m$ l'un des extrema locaux de $f_m$ vaut-il $9$ ? Donner la valeur arrondie à $10^{-2}$ près.`, type: "numeric", answer: { type: "numeric", value: 2.52, tolerance: 0.01 }, difficulty: 5 },
    { title: r`Nombre de racines de $f_m$`, prompt: r`Soit $m > 0$ et $f_m$ la fonction définie sur $\mathbb{R}$ par $f_m(x) = x^3 - 3mx + 1$. Pour tout $m > 0$, l'équation $f_m(x) = 0$ admet-elle exactement trois solutions réelles distinctes ? Répondre par « oui » ou « non ».`, type: "short", answer: { type: "short", accepted: ["non"] }, difficulty: 5 },
    { title: r`Tableau de variations pour $m > 0$`, prompt: r`Soit $m > 0$ et $f_m$ la fonction définie sur $\mathbb{R}$ par $f_m(x) = x^3 - 3mx + 1$. Parmi les propositions suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`$f_m$ admet un maximum local en $x = -\sqrt{m}$, de valeur $1 + 2m\sqrt{m}$.`, r`$f_m$ admet un minimum local en $x = \sqrt{m}$, de valeur $1 - 2m\sqrt{m}$.`, r`$f_m$ est strictement croissante sur $[-\sqrt{m}\,;\,\sqrt{m}]$.`, r`Pour tout réel $x$, $f_m'(x) = 3(x - \sqrt{m})(x + \sqrt{m})$.`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 6 },
    { title: r`Minimum imposé pour $x^2 + \dfrac{m}{x}$`, prompt: r`Soit $m > 0$ et $g_m$ la fonction définie sur $]0\,;\,+\infty[$ par $g_m(x) = x^2 + \dfrac{m}{x}$. Pour quelle valeur de $m$ le minimum de $g_m$ sur $]0\,;\,+\infty[$ vaut-il $3$ ?`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 6 },
  ],
  "1re-etude-fonctions-p11-s0": [
    { title: r`Dérivée strictement positive et variations`, prompt: r`Soit $f$ une fonction dérivable sur un intervalle $I$. Si $f'(x) > 0$ pour tout $x \in I$, alors :`, type: "qcm", options: [r`$f$ est constante sur $I$.`, r`$f$ est strictement croissante sur $I$.`, r`$f$ est strictement décroissante sur $I$.`, r`$f$ est seulement croissante sur $I$.`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Dérivée nulle sur un intervalle`, prompt: r`Soit $f$ une fonction dérivable sur un intervalle $I$ telle que $f'(x) = 0$ pour tout $x \in I$. La fonction $f$ est-elle constante sur $I$ ? Répondre par « oui » ou « non ».`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 1 },
    { title: r`Annulation de la dérivée d'une parabole`, prompt: r`Soit $f$ la fonction définie sur $\mathbb{R}$ par $f(x) = -2x^2 + 8x + 1$. Pour quelle valeur de $x$ la dérivée $f'(x)$ s'annule-t-elle ?`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 1 },
    { title: r`Liens entre signe de la dérivée et monotonie`, prompt: r`Soit $f$ une fonction dérivable sur un intervalle $I$. Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`Si $f' \ge 0$ sur $I$, alors $f$ est croissante sur $I$.`, r`Si $f' \le 0$ sur $I$, alors $f$ est décroissante sur $I$.`, r`Si $f$ est décroissante sur $I$, alors $f'(x) < 0$ pour tout $x \in I$.`, r`Si $f' = 0$ sur $I$, alors $f$ est constante sur $I$.`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 1 },
    { title: r`Dérivée d'un trinôme du second degré`, prompt: r`Soit $f$ la fonction définie sur $\mathbb{R}$ par $f(x) = x^2 - 2x + 3$. Donner l'expression de sa fonction dérivée $f'(x)$.`, type: "expression", answer: { type: "expression", expected: "2*x-2", variable: "x" }, difficulty: 2 },
    { title: r`Annulations isolées de la dérivée`, prompt: r`Soit $f$ une fonction dérivable sur $\mathbb{R}$ telle que $f'(x) \ge 0$ pour tout réel $x$, l'égalité $f'(x) = 0$ n'ayant lieu qu'en $x = 1$ et $x = 2$. Alors :`, type: "qcm", options: [r`$f$ est constante sur $\mathbb{R}$.`, r`$f$ est décroissante sur $\mathbb{R}$.`, r`$f$ est strictement croissante sur $\mathbb{R}$.`, r`$f$ n'est pas monotone sur $\mathbb{R}$.`], answer: { type: "qcm", correct: [2] }, difficulty: 2 },
    { title: r`Annulation positive de la dérivée de $x^3-3x$`, prompt: r`Soit $f$ la fonction définie sur $\mathbb{R}$ par $f(x) = x^3 - 3x$. Pour quelle valeur strictement positive de $x$ la dérivée $f'(x)$ s'annule-t-elle ?`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 2 },
    { title: r`Monotonie de $x^3$`, prompt: r`Soit $f$ la fonction définie sur $\mathbb{R}$ par $f(x) = x^3$. La fonction $f$ est-elle strictement croissante sur $\mathbb{R}$ ? Répondre par « oui » ou « non ».`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 2 },
    { title: r`Dérivée de $x + \dfrac{1}{x}$`, prompt: r`Soit $f$ la fonction définie sur $\mathbb{R}^*$ par $f(x) = x + \dfrac{1}{x}$. Donner l'expression de $f'(x)$ sous forme d'un quotient de polynômes.`, type: "expression", answer: { type: "expression", expected: "(x^2-1)/x^2", variable: "x" }, difficulty: 3 },
    { title: r`Monotonie de la fonction inverse`, prompt: r`Soit $f$ la fonction définie sur $\mathbb{R}^*$ par $f(x) = \dfrac{1}{x}$. Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`$f$ est strictement décroissante sur $]-\infty\,;\,0[$ et sur $]0\,;\,+\infty[$.`, r`$f$ est décroissante sur $\mathbb{R}^*$.`, r`Pour tout $x \neq 0$, $f'(x) = -\dfrac{1}{x^2} < 0$.`, r`Le signe de $f'$ s'étudie sur la réunion $]-\infty\,;\,0[ \cup ]0\,;\,+\infty[$.`], answer: { type: "multi", correct: [0, 2] }, difficulty: 3 },
    { title: r`Variations données par le signe de $x(x^2-1)$`, prompt: r`Soit $f$ une fonction dérivable sur $\mathbb{R}$ dont la dérivée vérifie $f'(x) = x(x^2-1)$. Parmi les affirmations suivantes, laquelle est vraie ?`, type: "qcm", options: [r`$f$ est strictement croissante sur $[-1\,;\,0]$ et sur $[1\,;\,+\infty[$.`, r`$f$ est strictement croissante sur $[-1\,;\,1]$.`, r`$f$ est strictement décroissante sur $[0\,;\,+\infty[$.`, r`$f$ est strictement croissante sur $\mathbb{R}$.`], answer: { type: "qcm", correct: [0] }, difficulty: 3 },
    { title: r`Annulation de la dérivée de $x + \dfrac{9}{x}$`, prompt: r`Soit $f$ la fonction définie sur $]0\,;\,+\infty[$ par $f(x) = x + \dfrac{9}{x}$. Pour quelle valeur de $x$ la dérivée $f'(x)$ s'annule-t-elle sur $]0\,;\,+\infty[$ ?`, type: "numeric", answer: { type: "numeric", value: 3 }, difficulty: 3 },
    { title: r`Annulations isolées de la dérivée sur $\mathbb{R}$`, prompt: r`Soit $f$ une fonction dérivable sur $\mathbb{R}$ telle que $f'(x) \ge 0$ sur $\mathbb{R}$, l'égalité $f'(x) = 0$ n'ayant lieu qu'en un nombre fini de points. La fonction $f$ est-elle strictement croissante sur $\mathbb{R}$ ? Répondre par « oui » ou « non ».`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 4 },
    { title: r`Dérivée de $\dfrac{x^2+3}{x}$`, prompt: r`Soit $f$ la fonction définie sur $\mathbb{R}^*$ par $f(x) = \dfrac{x^2+3}{x}$. Donner l'expression de $f'(x)$ sous forme d'un quotient de polynômes.`, type: "expression", answer: { type: "expression", expected: "(x^2-3)/x^2", variable: "x" }, difficulty: 4 },
    { title: r`Signe de la dérivée et sens réciproque`, prompt: r`Soit $f$ une fonction dérivable sur un intervalle $I$. Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`Si $f' \ge 0$ sur $I$ et si $f'$ s'annule en un seul point de $I$, alors $f$ est strictement croissante sur $I$.`, r`Si $f$ est dérivable et croissante sur $I$, alors $f'(x) \ge 0$ pour tout $x \in I$.`, r`Si $f'(x) \le 0$ sur $I$, alors $f$ est strictement décroissante sur $I$.`, r`Si $f$ est croissante sur $I$ sans être strictement croissante, alors $f' = 0$ sur $I$ tout entier.`], answer: { type: "multi", correct: [0, 1] }, difficulty: 4 },
    { title: r`Étude de $x + \dfrac{1}{x}$ sur $\mathbb{R}^*$`, prompt: r`Soit $f$ la fonction définie sur $\mathbb{R}^*$ par $f(x) = x + \dfrac{1}{x}$. Parmi les affirmations suivantes, laquelle est vraie ?`, type: "qcm", options: [r`$f$ est strictement croissante sur $[-1\,;\,1]$.`, r`$f$ est strictement décroissante sur $[-1\,;\,0[$ et sur $]0\,;\,1]$.`, r`Pour tout $x \neq 0$, $f'(x) = \dfrac{x^2+1}{x^2}$.`, r`$f$ est croissante sur $[-1\,;\,1]$.`], answer: { type: "qcm", correct: [1] }, difficulty: 4 },
    { title: r`Minimum de $x + \dfrac{4}{x}$ sur $]0\,;\,+\infty[$`, prompt: r`Soit $f$ la fonction définie sur $]0\,;\,+\infty[$ par $f(x) = x + \dfrac{4}{x}$. Pour quelle valeur de $x$ le minimum de $f$ est-il atteint ?`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 5 },
    { title: r`Décroissance de la fonction inverse sur $\mathbb{R}^*$`, prompt: r`Soit $f$ la fonction définie sur $\mathbb{R}^*$ par $f(x) = \dfrac{1}{x}$. La fonction $f$ est-elle décroissante sur $\mathbb{R}^*$ ? Répondre par « oui » ou « non ».`, type: "short", answer: { type: "short", accepted: ["non"] }, difficulty: 5 },
    { title: r`Lecture d'un tableau de signes de la dérivée`, prompt: r`Soit $f$ une fonction dérivable sur $\mathbb{R}$. On sait que $f'(x) > 0$ sur $]-\infty\,;\,-2[$, que $f'(x) < 0$ sur $]-2\,;\,1[$, que $f'(x) > 0$ sur $]1\,;\,+\infty[$, et que $f'(-2) = f'(1) = 0$. Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`$f$ est strictement croissante sur $]-\infty\,;\,-2]$ et sur $[1\,;\,+\infty[$.`, r`$f$ est strictement décroissante sur $[-2\,;\,1]$.`, r`$f$ admet un maximum local en $x = 1$.`, r`$f'(1) = 0$.`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 6 },
    { title: r`Dérivée de $2x + \dfrac{3}{x}$`, prompt: r`Soit $f$ la fonction définie sur $\mathbb{R}^*$ par $f(x) = 2x + \dfrac{3}{x}$. Donner l'expression de $f'(x)$ sous forme d'un quotient de polynômes.`, type: "expression", answer: { type: "expression", expected: "(2*x^2-3)/x^2", variable: "x" }, difficulty: 6 },
  ],
  "1re-etude-fonctions-p11-s1": [
    { title: r`Condition nécessaire d'extremum local`, prompt: r`Soit $f$ une fonction dérivable sur un intervalle ouvert contenant $a$. Si $f$ admet un extremum local en $a$, alors :`, type: "qcm", options: [r`$f'(a) > 0$`, r`$f'(a) = 0$`, r`$f'(a) < 0$`, r`on ne peut rien dire sur $f'(a)$`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`$x^3$ admet-elle un extremum en $0$ ?`, prompt: r`Soit $f$ la fonction définie sur $\mathbb{R}$ par $f(x) = x^3$. La fonction $f$ admet-elle un extremum local en $0$ ? Répondre par « oui » ou « non ».`, type: "short", answer: { type: "short", accepted: ["non"] }, difficulty: 1 },
    { title: r`Abscisse du minimum d'une parabole`, prompt: r`Soit $f$ la fonction définie sur $\mathbb{R}$ par $f(x) = x^2 - 4x + 5$. En quelle valeur de $x$ la fonction $f$ admet-elle un minimum ?`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 1 },
    { title: r`Extremums locaux et globaux : définitions`, prompt: r`Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`Si $f(a)$ est le maximum global de $f$ sur $I$, alors $f(x) \le f(a)$ pour tout $x \in I$.`, r`Si $f$ admet un extremum local en $a$ et est dérivable sur un intervalle ouvert contenant $a$, alors $f'(a) = 0$.`, r`Si $f'(a) = 0$, alors $f$ admet un extremum local en $a$.`, r`Si $f(a)$ est un minimum local de $f$, alors $f(x) \ge f(a)$ au voisinage de $a$.`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 1 },
    { title: r`Dérivée de $x^2 - 6x + 1$`, prompt: r`Soit $f$ la fonction définie sur $\mathbb{R}$ par $f(x) = x^2 - 6x + 1$. Donner l'expression de sa fonction dérivée $f'(x)$.`, type: "expression", answer: { type: "expression", expected: "2*x-6", variable: "x" }, difficulty: 2 },
    { title: r`Changement de signe de $+$ à $-$`, prompt: r`Soit $f$ une fonction dérivable sur un intervalle ouvert contenant $a$, telle que $f'(a) = 0$ et que $f'$ change de signe en $a$ en passant du positif (avant $a$) au négatif (après $a$). Alors $f$ admet en $a$ :`, type: "qcm", options: [r`un maximum local`, r`un minimum local`, r`aucun extremum local`, r`un minimum global`], answer: { type: "qcm", correct: [0] }, difficulty: 2 },
    { title: r`Maximum local de $x^3 - 3x$`, prompt: r`Soit $f$ la fonction définie sur $\mathbb{R}$ par $f(x) = x^3 - 3x$. Quel est le maximum local de $f$ ?`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 2 },
    { title: r`Maximum d'une fonction sur un intervalle fermé`, prompt: r`Soit $f$ la fonction définie sur l'intervalle fermé $[0\,;\,2]$ par $f(x) = x^2$. Le maximum de $f$ sur $[0\,;\,2]$ est-il atteint en un point où $f'$ s'annule ? Répondre par « oui » ou « non ».`, type: "short", answer: { type: "short", accepted: ["non"] }, difficulty: 2 },
    { title: r`Dérivée de $x^3 - 3x^2 + 5$`, prompt: r`Soit $f$ la fonction définie sur $\mathbb{R}$ par $f(x) = x^3 - 3x^2 + 5$. Donner l'expression de sa fonction dérivée $f'(x)$.`, type: "expression", answer: { type: "expression", expected: "3*x^2-6*x", variable: "x" }, difficulty: 3 },
    { title: r`Tableau de signes de la dérivée et extremums`, prompt: r`Soit $f$ une fonction dérivable sur $\mathbb{R}$. On sait que $f'(x) > 0$ sur $]-\infty\,;\,1[$, que $f'(x) < 0$ sur $]1\,;\,3[$, que $f'(x) > 0$ sur $]3\,;\,+\infty[$, et que $f'(1) = f'(3) = 0$. Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`$f$ admet un maximum local en $1$.`, r`$f$ admet un minimum local en $3$.`, r`$f$ admet un maximum local en $3$.`, r`$f'(1) = 0$ et $f'(3) = 0$.`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 3 },
    { title: r`Pourquoi $x^3$ n'a-t-elle pas d'extremum en $0$ ?`, prompt: r`Soit $f$ la fonction définie sur $\mathbb{R}$ par $f(x) = x^3$. Pourquoi $f$ n'admet-elle pas d'extremum local en $0$ ?`, type: "qcm", options: [r`Parce que $f'(0) \neq 0$.`, r`Parce que $f'(0) = 0$ mais $f'$ ne change pas de signe en $0$ : $f'(x) = 3x^2 \ge 0$ des deux côtés.`, r`Parce que $f$ n'est pas dérivable en $0$.`, r`Parce que $f(0) = 0$.`], answer: { type: "qcm", correct: [1] }, difficulty: 3 },
    { title: r`Minimum de $x^2 + \dfrac{16}{x}$`, prompt: r`Soit $f$ la fonction définie sur $]0\,;\,+\infty[$ par $f(x) = x^2 + \dfrac{16}{x}$. Quelle est la valeur du minimum de $f$ sur $]0\,;\,+\infty[$ ?`, type: "numeric", answer: { type: "numeric", value: 12 }, difficulty: 3 },
    { title: r`$x \mapsto -x^3$ admet-elle un extremum en $0$ ?`, prompt: r`Soit $f$ la fonction définie sur $\mathbb{R}$ par $f(x) = -x^3$. La fonction $f$ admet-elle un extremum local en $0$ ? Répondre par « oui » ou « non ».`, type: "short", answer: { type: "short", accepted: ["non"] }, difficulty: 4 },
    { title: r`Dérivée de $x^3 - 3x^2 - 9x + 2$`, prompt: r`Soit $f$ la fonction définie sur $\mathbb{R}$ par $f(x) = x^3 - 3x^2 - 9x + 2$. Donner l'expression de sa fonction dérivée $f'(x)$.`, type: "expression", answer: { type: "expression", expected: "3*x^2-6*x-9", variable: "x" }, difficulty: 4 },
    { title: r`Condition nécessaire et non suffisante`, prompt: r`Soit $f$ une fonction dérivable sur un intervalle ouvert $I$ et $a \in I$. Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`Si $f'(a) = 0$ et si $f'$ s'annule sans changer de signe en $a$, alors $f$ n'admet pas d'extremum local en $a$.`, r`Si $f(a)$ est un maximum local de $f$, alors $f(x) \le f(a)$ pour tout réel $x$.`, r`Si $f'(a) = 0$ et si $f'$ passe du négatif au positif en $a$, alors $f$ admet un minimum local en $a$.`, r`La condition $f'(a) = 0$ est nécessaire mais non suffisante pour avoir un extremum local en $a$.`], answer: { type: "multi", correct: [0, 2, 3] }, difficulty: 4 },
    { title: r`Extremums de $x^4 - 2x^2 + 1$`, prompt: r`Soit $f$ la fonction définie sur $\mathbb{R}$ par $f(x) = x^4 - 2x^2 + 1$. Parmi les affirmations suivantes, laquelle est vraie ?`, type: "qcm", options: [r`$f$ admet un maximum global égal à $1$ en $0$.`, r`$f$ admet un minimum local en $0$.`, r`$f$ admet deux minima globaux égaux à $0$, atteints en $x = -1$ et en $x = 1$.`, r`$f'(x) = 4x^3 - 4x$ s'annule uniquement en $0$.`], answer: { type: "qcm", correct: [2] }, difficulty: 4 },
    { title: r`Maximum sur $[0\,;\,4]$ de $x^3 - 6x^2 + 9x + 1$`, prompt: r`Soit $f$ la fonction définie sur $[0\,;\,4]$ par $f(x) = x^3 - 6x^2 + 9x + 1$. Quel est le maximum de $f$ sur $[0\,;\,4]$ ?`, type: "numeric", answer: { type: "numeric", value: 5 }, difficulty: 5 },
    { title: r`Extremum global et point critique intérieur`, prompt: r`Soit $f$ une fonction dérivable sur un intervalle fermé $[a\,;\,b]$. Si $f'(c) = 0$ pour un réel $c \in ]a\,;\,b[$, l'extremum global de $f$ sur $[a\,;\,b]$ est-il nécessairement atteint en $c$ ? Répondre par « oui » ou par « non ».`, type: "short", answer: { type: "short", accepted: ["non"] }, difficulty: 5 },
    { title: r`Étude des extremums de $x^3 - 3x^2$`, prompt: r`Soit $f$ la fonction définie sur $\mathbb{R}$ par $f(x) = x^3 - 3x^2$. Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`$f'(x)$ s'annule en $0$ et en $2$.`, r`$f$ admet un maximum local égal à $0$ en $x = 0$.`, r`$f$ admet un minimum local égal à $-4$ en $x = 2$.`, r`$f$ admet un maximum global sur $\mathbb{R}$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 6 },
    { title: r`Dérivée de $(x^2-1)^2$`, prompt: r`Soit $f$ la fonction définie sur $\mathbb{R}$ par $f(x) = (x^2-1)^2$. Donner l'expression développée de sa fonction dérivée $f'(x)$.`, type: "expression", answer: { type: "expression", expected: "4*x^3-4*x", variable: "x" }, difficulty: 6 },
  ],
  "1re-etude-fonctions-p11-s2": [
    { title: r`Première étape de l'étude d'une fonction`, prompt: r`Dans l'étude d'une fonction $f$, quelle est la première étape ?`, type: "qcm", options: [r`calculer la dérivée $f'(x)$`, r`déterminer l'ensemble de définition de $f$`, r`dresser le tableau de variations`, r`calculer les limites aux bornes`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Dernière étape de l'étude`, prompt: r`Dans l'étude d'une fonction $f$, la sixième et dernière étape consiste à dresser le tableau de variations (avec les lignes des $x$, du signe de $f'$ et des variations de $f$) puis à conclure. Répondre par « oui » ou par « non ».`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 1 },
    { title: r`Valeur remarquable de $x^2 - 2x + 3$`, prompt: r`Soit $f$ la fonction définie sur $\mathbb{R}$ par $f(x) = x^2 - 2x + 3$. En $x = 1$, point où $f'$ s'annule, quelle est la valeur remarquable $f(1)$ ?`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 1 },
    { title: r`Contenu d'un tableau de variations`, prompt: r`Parmi les éléments suivants, lesquels figurent dans un tableau de variations complet d'une fonction $f$ ?`, type: "multi", options: [r`la ligne des $x$ (valeurs de la variable)`, r`la ligne du signe de $f'$`, r`la ligne des variations de $f$`, r`la ligne des valeurs de $f''$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 1 },
    { title: r`Étape 2 : dérivée de $x^2 - 4x + 1$`, prompt: r`Soit $f$ la fonction définie sur $\mathbb{R}$ par $f(x) = x^2 - 4x + 1$. Donner l'expression de $f'(x)$.`, type: "expression", answer: { type: "expression", expected: "2*x-4", variable: "x" }, difficulty: 2 },
    { title: r`Ensemble de définition d'une fraction rationnelle`, prompt: r`Quel est l'ensemble de définition de la fonction $f$ définie par $f(x) = \dfrac{2x+1}{x-1}$ ?`, type: "qcm", options: [r`$\mathbb{R}$`, r`$\mathbb{R} \setminus \{-1\}$`, r`$\mathbb{R} \setminus \{1\}$`, r`$]1\,;\,+\infty[$`], answer: { type: "qcm", correct: [2] }, difficulty: 2 },
    { title: r`Valeur remarquable de $x^3 - 3x$ en $1$`, prompt: r`Soit $f$ la fonction définie sur $\mathbb{R}$ par $f(x) = x^3 - 3x$. En $x = 1$, point où $f'$ s'annule, calculer $f(1)$.`, type: "numeric", answer: { type: "numeric", value: -2 }, difficulty: 2 },
    { title: r`Dérivabilité de $\sqrt{x-1}$`, prompt: r`Soit $f$ la fonction définie sur $[1\,;\,+\infty[$ par $f(x) = \sqrt{x-1}$. La formule $f'(x) = \dfrac{1}{2\sqrt{x-1}}$ est-elle valable sur $]1\,;\,+\infty[$ ? Répondre par « oui » ou par « non ».`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 2 },
    { title: r`Forme factorisée de la dérivée de $x^3 - 3x^2 + 2$`, prompt: r`Soit $f$ la fonction définie sur $\mathbb{R}$ par $f(x) = x^3 - 3x^2 + 2$. Donner la forme factorisée de $f'(x)$.`, type: "expression", answer: { type: "expression", expected: "3*x*(x-2)", variable: "x" }, difficulty: 3 },
    { title: r`Étude de $x^2 - 4x + 3$`, prompt: r`Soit $f$ la fonction définie sur $\mathbb{R}$ par $f(x) = x^2 - 4x + 3$. Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`$f$ est dérivable sur $\mathbb{R}$ et $f'(x) = 2x - 4$.`, r`$f'$ s'annule en $x = 2$.`, r`La valeur remarquable au point critique est $f(2) = -1$.`, r`$f'$ est négative sur $]2\,;\,+\infty[$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 3 },
    { title: r`Lecture d'un tableau de variations`, prompt: r`Le tableau de variations d'une fonction $f$ indique que $f$ est strictement croissante sur $]-\infty\,;\,1]$, strictement décroissante sur $[1\,;\,+\infty[$, avec $f(1) = 3$. Parmi les affirmations suivantes, laquelle est vraie ?`, type: "qcm", options: [r`$f$ admet un maximum global égal à $3$ en $x = 1$.`, r`$f$ admet un minimum global égal à $3$ en $x = 1$.`, r`$f$ est décroissante sur $\mathbb{R}$.`, r`$f$ admet un maximum local en $x = 3$.`], answer: { type: "qcm", correct: [0] }, difficulty: 3 },
    { title: r`Valeur remarquable de $x + \dfrac{4}{x}$ en $2$`, prompt: r`Soit $f$ la fonction définie sur $]0\,;\,+\infty[$ par $f(x) = x + \dfrac{4}{x}$. Dans le tableau de variations, quelle est la valeur remarquable $f(2)$ ?`, type: "numeric", answer: { type: "numeric", value: 4 }, difficulty: 3 },
    { title: r`Domaine de validité de $\left(\dfrac{1}{x-2}\right)'$`, prompt: r`Soit $f$ la fonction définie sur $\mathbb{R} \setminus \{2\}$ par $f(x) = \dfrac{1}{x-2}$. La formule $f'(x) = -\dfrac{1}{x^2}$ est-elle valable sur $\mathbb{R}$ tout entier ? Répondre par « oui » ou par « non ».`, type: "short", answer: { type: "short", accepted: ["non"] }, difficulty: 4 },
    { title: r`Forme factorisée de la dérivée de $\dfrac{x^2+1}{x}$`, prompt: r`Soit $f$ la fonction définie sur $\mathbb{R}^*$ par $f(x) = \dfrac{x^2+1}{x}$. Donner la forme factorisée de $f'(x)$.`, type: "expression", answer: { type: "expression", expected: "(x-1)*(x+1)/x^2", variable: "x" }, difficulty: 4 },
    { title: r`Les étapes appliquées à $x^3 - 3x$`, prompt: r`Soit $f$ la fonction définie sur $\mathbb{R}$ par $f(x) = x^3 - 3x$. Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`L'ensemble de définition de $f$ est $\mathbb{R}$.`, r`$f'(x) = 3(x-1)(x+1)$.`, r`Les valeurs remarquables sont $f(-1) = 2$ et $f(1) = -2$.`, r`$f'$ est positive sur $]-1\,;\,1[$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 4 },
    { title: r`Conclusion d'une étude par tableau de variations`, prompt: r`Le tableau de variations d'une fonction $f$ dérivable sur $\mathbb{R}$ indique que $f$ est croissante sur $]-\infty\,;\,-1]$, décroissante sur $[-1\,;\,2]$, croissante sur $[2\,;\,+\infty[$, avec $f(-1) = 5$ et $f(2) = 1$. Parmi les affirmations suivantes, laquelle est vraie ?`, type: "qcm", options: [r`Le maximum global de $f$ sur $\mathbb{R}$ est $5$.`, r`Le minimum global de $f$ sur $\mathbb{R}$ est $1$.`, r`On a $f(-1) = 1$ et $f(2) = 5$.`, r`$f$ est strictement croissante sur $\mathbb{R}$.`], answer: { type: "qcm", correct: [1] }, difficulty: 4 },
    { title: r`Minimum local de $x^3 - 3x^2 + 1$`, prompt: r`Soit $f$ la fonction définie sur $\mathbb{R}$ par $f(x) = x^3 - 3x^2 + 1$. Quelle est la valeur du minimum local de $f$ ?`, type: "numeric", answer: { type: "numeric", value: -3 }, difficulty: 5 },
    { title: r`Ensemble de dérivabilité de $\sqrt{x}$`, prompt: r`Soit $f$ la fonction définie sur $[0\,;\,+\infty[$ par $f(x) = \sqrt{x}$. L'ensemble de dérivabilité de $f$ est-il égal à son ensemble de définition ? Répondre par « oui » ou par « non ».`, type: "short", answer: { type: "short", accepted: ["non"] }, difficulty: 5 },
    { title: r`Exploitation complète d'un tableau de variations`, prompt: r`Soit $f$ une fonction dérivable sur $\mathbb{R}$ dont le tableau de variations indique : $f$ strictement croissante sur $]-\infty\,;\,0]$, strictement décroissante sur $[0\,;\,+\infty[$, $f(0) = 4$, et $f(x) \to -\infty$ quand $x \to -\infty$ et quand $x \to +\infty$. Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`$f$ admet un maximum global égal à $4$, atteint en $x = 0$.`, r`$f$ n'admet pas de minimum global sur $\mathbb{R}$.`, r`$f'(0) = 0$ et $f'$ change de signe en $0$.`, r`$f$ admet un minimum local en $0$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 6 },
    { title: r`Forme factorisée de la dérivée de $x^3 - 6x^2 + 9x + 1$`, prompt: r`Soit $f$ la fonction définie sur $\mathbb{R}$ par $f(x) = x^3 - 6x^2 + 9x + 1$. Donner la forme factorisée de $f'(x)$.`, type: "expression", answer: { type: "expression", expected: "3*(x-1)*(x-3)", variable: "x" }, difficulty: 6 },
  ],
  "1re-etude-fonctions-p11-s3": [
    { title: r`Ensemble de définition de $\dfrac{1}{x-3}$`, prompt: r`Quel est l'ensemble de définition de la fonction $f$ définie par $f(x) = \dfrac{1}{x-3}$ ?`, type: "qcm", options: [r`$\mathbb{R}$`, r`$\mathbb{R} \setminus \{3\}$`, r`$\mathbb{R} \setminus \{-3\}$`, r`$]3\,;\,+\infty[$`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Annulation de la dérivée de $x + \dfrac{1}{x}$ sur $]0\,;\,+\infty[$`, prompt: r`Soit $f$ la fonction définie sur $]0\,;\,+\infty[$ par $f(x) = x + \dfrac{1}{x}$. Pour quelle valeur de $x$ la dérivée $f'(x)$ s'annule-t-elle sur $]0\,;\,+\infty[$ ?`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 1 },
    { title: r`Domaine de définition de $\sqrt{2x+4}$`, prompt: r`Soit $f$ la fonction définie par $f(x) = \sqrt{2x+4}$. La fonction $f$ est-elle définie pour tout réel $x \ge -2$ ? Répondre par « oui » ou par « non ».`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 1 },
    { title: r`Dérivée de $\dfrac{x}{x^2+1}$`, prompt: r`Soit $f$ la fonction définie sur $\mathbb{R}$ par $f(x) = \dfrac{x}{x^2+1}$. Donner l'expression de sa fonction dérivée $f'(x)$.`, type: "expression", answer: { type: "expression", expected: "(1-x^2)/(x^2+1)^2", variable: "x" }, difficulty: 1 },
    { title: r`Dérivée d'une fonction rationnelle $f = \dfrac{P}{Q}$`, prompt: r`Soit $f = \dfrac{P}{Q}$ une fonction rationnelle, avec $P$ et $Q$ dérivables. Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`$f$ est définie là où $Q(x) \neq 0$.`, r`Là où $Q(x) \neq 0$, $f'(x) = \dfrac{P'(x)Q(x) - P(x)Q'(x)}{(Q(x))^2}$.`, r`Là où $Q(x) \neq 0$, le signe de $f'(x)$ est celui de $P'(x)Q(x) - P(x)Q'(x)$.`, r`Là où $Q(x) \neq 0$, $f'(x) = \dfrac{P'(x)Q(x) + P(x)Q'(x)}{(Q(x))^2}$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 2 },
    { title: r`Dérivée de $\dfrac{1}{x}$`, prompt: r`Soit $f$ la fonction définie sur $\mathbb{R}^*$ par $f(x) = \dfrac{1}{x}$. Pour tout $x \neq 0$, la dérivée $f'(x)$ est égale à :`, type: "qcm", options: [r`$-\dfrac{1}{x^2}$`, r`$\dfrac{1}{x^2}$`, r`$-\dfrac{1}{x}$`, r`$-\dfrac{2}{x^3}$`], answer: { type: "qcm", correct: [0] }, difficulty: 2 },
    { title: r`Nombre dérivé de $\dfrac{x}{x^2+1}$ en $1$`, prompt: r`Soit $f$ la fonction définie sur $\mathbb{R}$ par $f(x) = \dfrac{x}{x^2+1}$. Calculer $f'(1)$.`, type: "numeric", answer: { type: "numeric", value: 0 }, difficulty: 2 },
    { title: r`Définition de $\dfrac{x}{x^2+1}$ sur $\mathbb{R}$`, prompt: r`Soit $f$ la fonction définie par $f(x) = \dfrac{x}{x^2+1}$. La fonction $f$ est-elle définie sur $\mathbb{R}$ tout entier ? Répondre par « oui » ou par « non ».`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 2 },
    { title: r`Dérivée de $\dfrac{x^2+3}{x}$`, prompt: r`Soit $f$ la fonction définie sur $\mathbb{R}^*$ par $f(x) = \dfrac{x^2+3}{x}$. Donner l'expression de sa fonction dérivée $f'(x)$ sous forme d'un quotient de polynômes.`, type: "expression", answer: { type: "expression", expected: "(x^2-3)/x^2", variable: "x" }, difficulty: 3 },
    { title: r`Ensembles de définition de fonctions usuelles`, prompt: r`Parmi les fonctions suivantes, lesquelles sont définies sur l'ensemble indiqué ?`, type: "multi", options: [r`$f(x) = \sqrt{x-5}$ sur $[5\,;\,+\infty[$`, r`$f(x) = \dfrac{1}{x^2+1}$ sur $\mathbb{R} \setminus \{-1\,;\,1\}$`, r`$f(x) = \dfrac{1}{x-2}$ sur $\mathbb{R} \setminus \{2\}$`, r`$f(x) = \sqrt{3-x}$ sur $]-\infty\,;\,3]$`], answer: { type: "multi", correct: [0, 2, 3] }, difficulty: 3 },
    { title: r`Signe de la dérivée de $\dfrac{x}{x^2+1}$`, prompt: r`Soit $f$ la fonction définie sur $\mathbb{R}$ par $f(x) = \dfrac{x}{x^2+1}$. Le signe de $f'(x)$ est celui de :`, type: "qcm", options: [r`$x^2 - 1$`, r`$(x^2+1)^2$`, r`$1 - x^2$`, r`$1 + x^2$`], answer: { type: "qcm", correct: [2] }, difficulty: 3 },
    { title: r`Minimum de $x + \dfrac{1}{x}$ sur $]0\,;\,+\infty[$`, prompt: r`Soit $f$ la fonction définie sur $]0\,;\,+\infty[$ par $f(x) = x + \dfrac{1}{x}$. Quelle est la valeur du minimum de $f$ sur $]0\,;\,+\infty[$ ?`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 3 },
    { title: r`Valeur interdite de $\dfrac{x^2+3}{x}$`, prompt: r`Soit $f$ la fonction définie par $f(x) = \dfrac{x^2+3}{x}$. La fonction $f$ est-elle définie en $0$ ? Répondre par « oui » ou par « non ».`, type: "short", answer: { type: "short", accepted: ["non"] }, difficulty: 4 },
    { title: r`Dérivée de $\sqrt{5x+2}$`, prompt: r`Soit $f$ la fonction définie sur $\left[-\dfrac{2}{5}\,;\,+\infty\right[$ par $f(x) = \sqrt{5x+2}$. Donner l'expression de $f'(x)$ pour $x > -\dfrac{2}{5}$.`, type: "expression", answer: { type: "expression", expected: "5/(2*sqrt(5*x+2))", variable: "x" }, difficulty: 4 },
    { title: r`Étude de $\dfrac{x}{x^2+1}$`, prompt: r`Soit $f$ la fonction définie sur $\mathbb{R}$ par $f(x) = \dfrac{x}{x^2+1}$. Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`$f$ est définie sur $\mathbb{R}$.`, r`$f'(x) = \dfrac{1-x^2}{(x^2+1)^2}$.`, r`$f'(x)$ s'annule en $x = -1$ et en $x = 1$.`, r`$f'(x) > 0$ sur $]1\,;\,+\infty[$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 4 },
    { title: r`Maximum global de $\dfrac{x}{x^2+1}$`, prompt: r`Soit $f$ la fonction définie sur $\mathbb{R}$ par $f(x) = \dfrac{x}{x^2+1}$. Parmi les affirmations suivantes, laquelle est vraie ?`, type: "qcm", options: [r`$f'(x) = \dfrac{x^2-1}{(x^2+1)^2}$.`, r`$f$ est strictement croissante sur $\mathbb{R}$.`, r`$f$ admet un minimum global égal à $-\dfrac{1}{2}$, atteint en $x = 1$.`, r`$f$ admet un maximum global égal à $\dfrac{1}{2}$, atteint en $x = 1$.`], answer: { type: "qcm", correct: [3] }, difficulty: 4 },
    { title: r`Minimum de $\dfrac{x^2+16}{x}$ sur $]0\,;\,+\infty[$`, prompt: r`Soit $f$ la fonction définie sur $]0\,;\,+\infty[$ par $f(x) = \dfrac{x^2+16}{x}$. Quelle est la valeur du minimum de $f$ sur $]0\,;\,+\infty[$ ?`, type: "numeric", answer: { type: "numeric", value: 8 }, difficulty: 5 },
    { title: r`Dérivabilité de $\sqrt{x^2+1}$ sur $\mathbb{R}$`, prompt: r`Soit $f$ la fonction définie sur $\mathbb{R}$ par $f(x) = \sqrt{x^2+1}$. La fonction $f$ est-elle dérivable sur $\mathbb{R}$ tout entier ? Répondre par « oui » ou par « non ».`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 5 },
    { title: r`Bilan sur les fonctions usuelles`, prompt: r`Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`Pour $u > 0$, $\left(\sqrt{u}\right)' = \dfrac{u'}{2\sqrt{u}}$.`, r`La fonction $f = \sqrt{u}$ est définie là où $u(x) \ge 0$.`, r`Pour $x \neq 0$, $\left(x + \dfrac{1}{x}\right)' = \dfrac{(x-1)(x+1)}{x^2}$.`, r`Pour $x \neq 0$, $\left(\dfrac{x^2+3}{x}\right)' = \dfrac{x^2+3}{x^2}$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 6 },
    { title: r`Dérivée de $\dfrac{2x}{x^2+1}$`, prompt: r`Soit $f$ la fonction définie sur $\mathbb{R}$ par $f(x) = \dfrac{2x}{x^2+1}$. Donner l'expression de sa fonction dérivée $f'(x)$.`, type: "expression", answer: { type: "expression", expected: "2*(1-x^2)/(x^2+1)^2", variable: "x" }, difficulty: 6 },
  ],
  "1re-etude-fonctions-p11-s4": [
    { title: r`Énoncé du théorème des valeurs intermédiaires`, prompt: r`Soit $f$ une fonction continue sur un intervalle $[a\,;\,b]$ et $k$ un réel compris entre $f(a)$ et $f(b)$. Le théorème des valeurs intermédiaires affirme que :`, type: "qcm", options: [r`il existe un unique réel $c \in [a\,;\,b]$ tel que $f(c) = k$.`, r`il existe au moins un réel $c \in [a\,;\,b]$ tel que $f(c) = k$.`, r`pour tout réel $c \in [a\,;\,b]$, on a $f(c) = k$.`, r`il existe un réel $c \in ]a\,;\,b[$ tel que $f'(c) = k$.`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Résoudre $2x+1 = 5$ sur $[0\,;\,3]$`, prompt: r`Soit $f$ la fonction définie sur $[0\,;\,3]$ par $f(x) = 2x+1$. Elle est continue et strictement croissante sur $[0\,;\,3]$, avec $f(0) = 1$ et $f(3) = 7$. Résoudre l'équation $f(x) = 5$ sur $[0\,;\,3]$.`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 1 },
    { title: r`TVI et fonction inverse sur $[-1\,;\,1]$`, prompt: r`Soit $f$ la fonction définie sur $\mathbb{R}^*$ par $f(x) = \dfrac{1}{x}$. Peut-on appliquer le théorème des valeurs intermédiaires à $f$ sur l'intervalle $[-1\,;\,1]$ ? Répondre par « oui » ou par « non ».`, type: "short", answer: { type: "short", accepted: ["non"] }, difficulty: 1 },
    { title: r`Hypothèses du TVI`, prompt: r`Soit $f$ une fonction définie sur un intervalle $[a\,;\,b]$. Parmi les conditions suivantes, lesquelles sont exigées par le théorème des valeurs intermédiaires pour l'existence d'une solution de $f(x) = k$ ?`, type: "multi", options: [r`$f$ est continue sur $[a\,;\,b]$.`, r`$k$ est compris entre $f(a)$ et $f(b)$.`, r`$f$ est strictement monotone sur $[a\,;\,b]$.`, r`$f$ est dérivable sur $[a\,;\,b]$.`], answer: { type: "multi", correct: [0, 1] }, difficulty: 1 },
    { title: r`Unicité de la solution sous stricte monotonie`, prompt: r`Soit $f$ une fonction continue et strictement croissante sur $[a\,;\,b]$, et $k$ un réel tel que $f(a) \le k \le f(b)$. L'équation $f(x) = k$ admet :`, type: "qcm", options: [r`aucune solution dans $[a\,;\,b]$.`, r`au moins deux solutions dans $[a\,;\,b]$.`, r`exactement une solution dans $[a\,;\,b]$.`, r`une infinité de solutions dans $[a\,;\,b]$.`], answer: { type: "qcm", correct: [2] }, difficulty: 2 },
    { title: r`Résoudre $x^2 + x = 6$ sur $[0\,;\,3]$`, prompt: r`Soit $f$ la fonction définie sur $[0\,;\,3]$ par $f(x) = x^2 + x$. Elle est continue et strictement croissante sur $[0\,;\,3]$. Résoudre l'équation $f(x) = 6$ sur $[0\,;\,3]$.`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 2 },
    { title: r`Unicité de la solution de $f(x) = 0$`, prompt: r`Soit $f$ une fonction continue et strictement croissante sur $[0\,;\,2]$, telle que $f(0) = -1$ et $f(2) = 3$. L'équation $f(x) = 0$ admet-elle une unique solution dans $[0\,;\,2]$ ? Répondre par « oui » ou par « non ».`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 2 },
    { title: r`Conséquences du TVI`, prompt: r`Soit $f$ une fonction définie sur un intervalle $[a\,;\,b]$. Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`Si $f$ est continue sur $[a\,;\,b]$ et si $k$ est compris entre $f(a)$ et $f(b)$, alors il existe $c \in [a\,;\,b]$ tel que $f(c) = k$.`, r`Si de plus $f$ est strictement monotone sur $[a\,;\,b]$, alors la solution $c$ de $f(x) = k$ est unique.`, r`Si $f$ est continue sur $[a\,;\,b]$ et si $f(a)f(b) < 0$, alors l'équation $f(x) = 0$ admet au moins une solution dans $]a\,;\,b[$.`, r`Le TVI permet de calculer la valeur exacte de la solution $c$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 2 },
    { title: r`Application du TVI sur $[0\,;\,3]$`, prompt: r`Soit $f$ une fonction continue sur $[0\,;\,3]$ telle que $f(0) = 1$ et $f(3) = -2$. Parmi les affirmations suivantes, laquelle est garantie par le théorème des valeurs intermédiaires ?`, type: "qcm", options: [r`L'équation $f(x) = 0$ admet au moins une solution dans $]0\,;\,3[$.`, r`$f$ est strictement décroissante sur $[0\,;\,3]$.`, r`L'équation $f(x) = 0$ admet une unique solution dans $]0\,;\,3[$.`, r`L'équation $f(x) = 0$ n'admet aucune solution dans $[0\,;\,3]$.`], answer: { type: "qcm", correct: [0] }, difficulty: 3 },
    { title: r`Nombre de solutions de $x^3 - 3x + 1 = 0$`, prompt: r`Soit $f$ la fonction définie sur $\mathbb{R}$ par $f(x) = x^3 - 3x + 1$. Elle est continue sur $\mathbb{R}$, avec $f(-2) = -1$, $f(-1) = 3$, $f(0) = 1$, $f(1) = -1$ et $f(2) = 3$. Combien l'équation $f(x) = 0$ admet-elle de solutions dans $\mathbb{R}$ ?`, type: "numeric", answer: { type: "numeric", value: 3 }, difficulty: 3 },
    { title: r`Nombre de solutions de $f(x) = 2$ sur $[1\,;\,4]$`, prompt: r`Soit $f$ une fonction continue et strictement décroissante sur $[1\,;\,4]$, telle que $f(1) = 5$ et $f(4) = -1$. L'équation $f(x) = 2$ admet dans $[1\,;\,4]$ :`, type: "qcm", options: [r`aucune solution.`, r`au moins deux solutions.`, r`un nombre de solutions impossible à déterminer.`, r`exactement une solution.`], answer: { type: "qcm", correct: [3] }, difficulty: 3 },
    { title: r`Résoudre $x^3 + 3x = 4$`, prompt: r`Soit $f$ la fonction définie sur $\mathbb{R}$ par $f(x) = x^3 + 3x$. Elle est continue et strictement croissante sur $\mathbb{R}$, avec $f(0) = 0$ et $f(2) = 14$. L'équation $f(x) = 4$ admet une unique solution dans $\mathbb{R}$ : la déterminer.`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 3 },
    { title: r`Unicité pour $x^2 - 2 = 0$ sur $[0\,;\,2]$`, prompt: r`Soit $f$ la fonction définie sur $[0\,;\,2]$ par $f(x) = x^2 - 2$. Elle est continue et strictement croissante sur $[0\,;\,2]$, avec $f(0) = -2$ et $f(2) = 2$. L'équation $f(x) = 0$ admet-elle une unique solution dans $[0\,;\,2]$ ? Répondre par « oui » ou par « non ».`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 4 },
    { title: r`TVI et racines de $x^3 - 3x + 1$`, prompt: r`Soit $f$ la fonction définie sur $\mathbb{R}$ par $f(x) = x^3 - 3x + 1$. On donne $f(-2) = -1$, $f(-1) = 3$, $f(0) = 1$, $f(1) = -1$ et $f(2) = 3$. Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`$f$ est continue sur $\mathbb{R}$.`, r`$f(0) = 1 > 0$ et $f(1) = -1 < 0$, donc le TVI donne une solution de $f(x) = 0$ dans $]0\,;\,1[$.`, r`$f(-2) = -1 < 0$ et $f(-1) = 3 > 0$, donc le TVI donne une solution de $f(x) = 0$ dans $]-2\,;\,-1[$.`, r`L'équation $f(x) = 0$ admet exactement deux solutions dans $\mathbb{R}$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 4 },
    { title: r`Pourquoi le TVI ne s'applique pas à $\dfrac{1}{x}$ sur $[-1\,;\,1]$`, prompt: r`Soit $f$ la fonction définie sur $\mathbb{R}^*$ par $f(x) = \dfrac{1}{x}$. On a $f(-1) = -1 < 0 < f(1) = 1$, pourtant l'équation $f(x) = 0$ n'a aucune solution. Quelle hypothèse du théorème des valeurs intermédiaires n'est pas vérifiée sur $[-1\,;\,1]$ ?`, type: "qcm", options: [r`$f$ est définie sur $[-1\,;\,1]$.`, r`$f$ est continue sur $[-1\,;\,1]$.`, r`$0$ est compris entre $f(-1)$ et $f(1)$.`, r`$f$ est croissante sur $[-1\,;\,1]$.`], answer: { type: "qcm", correct: [1] }, difficulty: 4 },
    { title: r`Étude de $x^3 + x - 1 = 0$ sur $[0\,;\,1]$`, prompt: r`Soit $f$ la fonction définie sur $\mathbb{R}$ par $f(x) = x^3 + x - 1$. Elle est continue et strictement croissante sur $\mathbb{R}$, avec $f(0) = -1$ et $f(1) = 1$. Parmi les affirmations suivantes, laquelle est vraie ?`, type: "qcm", options: [r`L'équation $f(x) = 0$ admet une unique solution dans $]0\,;\,1[$.`, r`L'équation $f(x) = 0$ n'admet aucune solution dans $[0\,;\,1]$.`, r`L'équation $f(x) = 0$ admet exactement deux solutions dans $[0\,;\,1]$.`, r`Le TVI ne s'applique pas car $f'(x) > 0$ sur $\mathbb{R}$.`], answer: { type: "qcm", correct: [0] }, difficulty: 4 },
    { title: r`Nombre de solutions de $x^3 - 3x + 1 = 0$ sur $[0\,;\,2]$`, prompt: r`Soit $f$ la fonction définie sur $\mathbb{R}$ par $f(x) = x^3 - 3x + 1$. On donne $f(0) = 1$, $f(1) = -1$ et $f(2) = 3$. Combien l'équation $f(x) = 0$ admet-elle de solutions dans l'intervalle $[0\,;\,2]$ ?`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 5 },
    { title: r`Unicité sans stricte monotonie`, prompt: r`Soit $f$ une fonction continue sur $[0\,;\,1]$, telle que $f(0) = -2$ et $f(1) = 3$, mais $f$ n'est pas strictement monotone sur $[0\,;\,1]$. Peut-on affirmer que l'équation $f(x) = 0$ admet une unique solution dans $[0\,;\,1]$ ? Répondre par « oui » ou par « non ».`, type: "short", answer: { type: "short", accepted: ["non"] }, difficulty: 5 },
    { title: r`Bilan sur le théorème des valeurs intermédiaires`, prompt: r`Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`Le TVI exige la continuité de $f$ sur $[a\,;\,b]$.`, r`L'unicité de la solution de $f(x) = k$ exige la stricte monotonie de $f$ sur $[a\,;\,b]$.`, r`Si $f$ est continue et strictement croissante sur $[a\,;\,b]$ avec $f(a) < 0 < f(b)$, l'unique solution de $f(x) = 0$ est dans $]a\,;\,b[$.`, r`Si $f(a) < 0 < f(b)$ sans continuité, l'équation $f(x) = 0$ admet toujours une solution dans $]a\,;\,b[$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 6 },
    { title: r`Nombre de solutions de $x^3 - 3x = 1$`, prompt: r`Soit $f$ la fonction définie sur $\mathbb{R}$ par $f(x) = x^3 - 3x$. Elle admet un maximum local égal à $2$ en $x = -1$ et un minimum local égal à $-2$ en $x = 1$. Combien l'équation $f(x) = 1$ admet-elle de solutions dans $\mathbb{R}$ ?`, type: "numeric", answer: { type: "numeric", value: 3 }, difficulty: 6 },
  ],
  "1re-etude-fonctions-p11-s5": [
    { title: r`Première étape d'un problème d'optimisation`, prompt: r`Dans un problème d'optimisation, quelle est la première étape de la méthode ?`, type: "qcm", options: [r`Exprimer la grandeur $G(x)$ en fonction d'une variable $x$ et préciser l'intervalle d'étude $I$.`, r`Calculer $G(0)$.`, r`Dresser le tableau de variations de $G$.`, r`Conclure en donnant la valeur $G(x_0)$.`], answer: { type: "qcm", correct: [0] }, difficulty: 1 },
    { title: r`Minimum de $x^2 - 6x + 5$ sur $[0\,;\,5]$`, prompt: r`Soit $G$ la fonction définie sur $[0\,;\,5]$ par $G(x) = x^2 - 6x + 5$. Quelle est la valeur du minimum de $G$ sur $[0\,;\,5]$ ?`, type: "numeric", answer: { type: "numeric", value: -4 }, difficulty: 1 },
    { title: r`Optimisation d'une fonction affine`, prompt: r`Soit $G$ la fonction définie sur $[0\,;\,4]$ par $G(x) = 2x+3$. La fonction $G$ admet-elle un extremum en un point intérieur à $[0\,;\,4]$ ? Répondre par « oui » ou par « non ».`, type: "short", answer: { type: "short", accepted: ["non"] }, difficulty: 1 },
    { title: r`Méthode d'optimisation`, prompt: r`Parmi les affirmations suivantes sur la méthode d'optimisation, lesquelles sont vraies ?`, type: "multi", options: [r`On exprime la grandeur $G(x)$ en fonction de la variable $x$ sur un intervalle $I$.`, r`On calcule $G'(x)$, on étudie son signe et on dresse le tableau de variations.`, r`On conclut par la valeur $G(x_0)$ en vérifiant que $x_0 \in I$ et en précisant les unités.`, r`Si $G'$ ne s'annule pas sur $I$, l'optimum est toujours atteint à l'intérieur de $I$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 1 },
    { title: r`Maximum de $x(10-x)$ sur $[0\,;\,10]$`, prompt: r`Soit $G$ la fonction définie sur $[0\,;\,10]$ par $G(x) = x(10-x)$. Quelle est la valeur du maximum de $G$ sur $[0\,;\,10]$ ?`, type: "numeric", answer: { type: "numeric", value: 25 }, difficulty: 2 },
    { title: r`Minimum de $4x + \dfrac{1}{x}$ sur $]0\,;\,+\infty[$`, prompt: r`Soit $G$ la fonction définie sur $]0\,;\,+\infty[$ par $G(x) = 4x + \dfrac{1}{x}$. Quelle est la valeur du minimum de $G$ sur $]0\,;\,+\infty[$ ?`, type: "qcm", options: [r`$2$`, r`$4$`, r`$8$`, r`$\dfrac{1}{2}$`], answer: { type: "qcm", correct: [1] }, difficulty: 2 },
    { title: r`Minimum de $x + \dfrac{9}{x}$ sur $]0\,;\,+\infty[$`, prompt: r`Soit $G$ la fonction définie sur $]0\,;\,+\infty[$ par $G(x) = x + \dfrac{9}{x}$. Quelle est la valeur du minimum de $G$ sur $]0\,;\,+\infty[$ ?`, type: "numeric", answer: { type: "numeric", value: 6 }, difficulty: 2 },
    { title: r`Appartenance d'un point critique à l'intervalle`, prompt: r`Soit $G$ la fonction définie sur $]0\,;\,+\infty[$ par $G(x) = x^2 - 4x + 7$. Sa dérivée $G'(x) = 2x-4$ s'annule en $x = 2$. Le point critique $x = 2$ appartient-il à l'intervalle d'étude $]0\,;\,+\infty[$ ? Répondre par « oui » ou par « non ».`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 2 },
    { title: r`Étude de $x^2 - 6x + 2$ sur $[0\,;\,4]$`, prompt: r`Soit $G$ la fonction définie sur $[0\,;\,4]$ par $G(x) = x^2 - 6x + 2$. Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`$G'(x) = 2x - 6$.`, r`$G'$ s'annule en $x = 3$.`, r`Le point critique $x = 3$ appartient à l'intervalle $[0\,;\,4]$.`, r`Le minimum de $G$ sur $[0\,;\,4]$ est $G(0) = 2$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 3 },
    { title: r`Optimum d'une fonction affine à une borne`, prompt: r`Soit $G$ la fonction définie sur $[0\,;\,5]$ par $G(x) = 3x - 1$. L'optimum (le maximum) de $G$ sur $[0\,;\,5]$ est-il atteint à une borne de l'intervalle ? Répondre par « oui » ou par « non ».`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 3 },
    { title: r`Maximum de $x(20 - x)$ sur $[0\,;\,20]$`, prompt: r`Soit $G$ la fonction définie sur $[0\,;\,20]$ par $G(x) = x(20-x)$. En quelle valeur de $x$ la fonction $G$ atteint-elle son maximum ?`, type: "qcm", options: [r`$x = 5$`, r`$x = 15$`, r`$x = 10$`, r`$x = 20$`], answer: { type: "qcm", correct: [2] }, difficulty: 3 },
    { title: r`Minimum de $2x + \dfrac{8}{x}$ sur $]0\,;\,+\infty[$`, prompt: r`Soit $G$ la fonction définie sur $]0\,;\,+\infty[$ par $G(x) = 2x + \dfrac{8}{x}$. Quelle est la valeur du minimum de $G$ sur $]0\,;\,+\infty[$ ?`, type: "numeric", answer: { type: "numeric", value: 8 }, difficulty: 3 },
    { title: r`Point critique de $x^2 + \dfrac{4}{x}$`, prompt: r`Soit $G$ la fonction définie sur $]0\,;\,+\infty[$ par $G(x) = x^2 + \dfrac{4}{x}$. Sa dérivée est $G'(x) = 2x - \dfrac{4}{x^2}$. La fonction $G$ admet-elle son minimum en $x = 2$ sur $]0\,;\,+\infty[$ ? Répondre par « oui » ou par « non ».`, type: "short", answer: { type: "short", accepted: ["non"] }, difficulty: 4 },
    { title: r`Aire maximale d'un rectangle de périmètre $20$`, prompt: r`Un rectangle a un périmètre de $20$ cm. On note $x$ sa longueur (en cm) et $A(x)$ son aire (en cm$^2$). Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`La largeur vaut $10 - x$ (en cm).`, r`$A(x) = x(10-x)$ pour $x \in ]0\,;\,10[$.`, r`L'intervalle d'étude est $I = ]0\,;\,10[$.`, r`L'aire maximale vaut $100$ cm$^2$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 4 },
    { title: r`Aire maximale d'un rectangle de périmètre $24$`, prompt: r`Un rectangle a un périmètre de $24$ cm. Quelle est la valeur maximale de son aire (en cm$^2$) ?`, type: "numeric", answer: { type: "numeric", value: 36 }, difficulty: 4 },
    { title: r`Minimum de $2x + \dfrac{50}{x}$ sur $]0\,;\,+\infty[$`, prompt: r`Soit $G$ la fonction définie sur $]0\,;\,+\infty[$ par $G(x) = 2x + \dfrac{50}{x}$. Quelle est la valeur du minimum de $G$ sur $]0\,;\,+\infty[$ ?`, type: "qcm", options: [r`$10$`, r`$15$`, r`$25$`, r`$20$`], answer: { type: "qcm", correct: [3] }, difficulty: 4 },
    { title: r`Minimum de $x^2 + \dfrac{16}{x}$ sur $]0\,;\,+\infty[$`, prompt: r`Soit $G$ la fonction définie sur $]0\,;\,+\infty[$ par $G(x) = x^2 + \dfrac{16}{x}$. Quelle est la valeur du minimum de $G$ sur $]0\,;\,+\infty[$ ?`, type: "numeric", answer: { type: "numeric", value: 12 }, difficulty: 5 },
    { title: r`Optimum de $x^2 - 2x + 3$ sur $[2\,;\,5]$`, prompt: r`Soit $G$ la fonction définie sur $[2\,;\,5]$ par $G(x) = x^2 - 2x + 3$. Son minimum sur $[2\,;\,5]$ est-il atteint à une borne de l'intervalle ? Répondre par « oui » ou par « non ».`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 5 },
    { title: r`Aire maximale d'un rectangle de périmètre $24$ : le détail`, prompt: r`Un rectangle a un périmètre de $24$ cm. On note $x$ sa longueur (en cm) et $A(x)$ son aire (en cm$^2$), pour $x \in ]0\,;\,12[$. Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`$A(x) = x(12-x)$.`, r`$A'(x) = 12 - 2x$.`, r`L'aire maximale vaut $36$ cm$^2$, atteinte pour $x = 6$ cm.`, r`L'aire maximale est atteinte pour $x = 3$ cm.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 6 },
    { title: r`Étude de $x^3 - 12x + 5$ sur $]0\,;\,+\infty[$`, prompt: r`Soit $G$ la fonction définie sur $]0\,;\,+\infty[$ par $G(x) = x^3 - 12x + 5$. Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`$G'(x) = 3x^2 - 12$.`, r`$G'$ s'annule en $x = 2$ et en $x = -2$.`, r`Sur $]0\,;\,+\infty[$, le seul point critique est $x = 2$ et $G$ y admet un minimum égal à $-11$.`, r`Le minimum de $G$ sur $]0\,;\,+\infty[$ est $G(0) = 5$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 6 },
  ],
  "1re-etude-fonctions-p11-s6": [
    { title: r`Méthode pour montrer $f(x) \ge g(x)$ sur $I$`, prompt: r`Pour montrer qu'une fonction $f$ vérifie $f(x) \ge g(x)$ pour tout $x$ d'un intervalle $I$, on étudie la fonction $h$ définie par :`, type: "qcm", options: [r`$h(x) = f(x) - g(x)$ et on montre que le minimum de $h$ sur $I$ est positif ou nul.`, r`$h(x) = f(x) + g(x)$ et on montre que $h$ est positive sur $I$.`, r`$h(x) = f'(x) - g'(x)$ et on montre que $h$ est positive sur $I$.`, r`$h(x) = g(x) - f(x)$ et on montre que $h$ est positive sur $I$.`], answer: { type: "qcm", correct: [0] }, difficulty: 1 },
    { title: r`Égalité dans $x + \dfrac{1}{x} \ge 2$`, prompt: r`Pour tout réel $x > 0$, on a $x + \dfrac{1}{x} \ge 2$. Pour quelle valeur de $x$ cette inégalité est-elle une égalité ?`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 1 },
    { title: r`Inégalité $2\sqrt{x} \le x+1$`, prompt: r`L'inégalité $2\sqrt{x} \le x+1$ est-elle vraie pour tout réel $x \ge 0$ ? Répondre par « oui » ou par « non ».`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 1 },
    { title: r`Inégalités classiques pour $x > 0$`, prompt: r`Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`Pour tout $x > 0$, $x + \dfrac{1}{x} \ge 2$.`, r`Pour tout $x \ge 0$, $2\sqrt{x} \le x+1$.`, r`Pour tout $x > 0$, l'égalité $x + \dfrac{1}{x} = 2$ a lieu en $x = -1$.`, r`Pour tout $x \ge 0$, $\sqrt{x} \ge x$.`], answer: { type: "multi", correct: [0, 1] }, difficulty: 1 },
    { title: r`Minimum de $x + \dfrac{4}{x}$ sur $]0\,;\,+\infty[$`, prompt: r`Soit $f$ la fonction définie sur $]0\,;\,+\infty[$ par $f(x) = x + \dfrac{4}{x}$. Quelle est la valeur du minimum de $f$ sur $]0\,;\,+\infty[$ ?`, type: "numeric", answer: { type: "numeric", value: 4 }, difficulty: 2 },
    { title: r`Égalités dans l'encadrement de $\dfrac{x}{x^2+1}$`, prompt: r`Pour tout réel $x$, on a $-\dfrac{1}{2} \le \dfrac{x}{x^2+1} \le \dfrac{1}{2}$. Les égalités sont atteintes pour :`, type: "qcm", options: [r`$x = 0$ et $x = 1$.`, r`$x = 1$ et $x = -1$.`, r`$x = 2$ et $x = -2$.`, r`aucune valeur de $x$.`], answer: { type: "qcm", correct: [1] }, difficulty: 2 },
    { title: r`Maximum de $\dfrac{x}{x^2+1}$ sur $\mathbb{R}$`, prompt: r`Soit $f$ la fonction définie sur $\mathbb{R}$ par $f(x) = \dfrac{x}{x^2+1}$. Quelle est la valeur du maximum de $f$ sur $\mathbb{R}$ ?`, type: "numeric", answer: { type: "numeric", value: 0.5 }, difficulty: 2 },
    { title: r`Maximum de $\dfrac{x}{x^2+1}$ atteint en $-1$ ?`, prompt: r`Soit $f$ la fonction définie sur $\mathbb{R}$ par $f(x) = \dfrac{x}{x^2+1}$. Le maximum de $f$ sur $\mathbb{R}$ est-il atteint en $x = -1$ ? Répondre par « oui » ou par « non ».`, type: "short", answer: { type: "short", accepted: ["non"] }, difficulty: 2 },
    { title: r`Méthode par différence`, prompt: r`Pour montrer une inégalité $f(x) \ge g(x)$ sur un intervalle $I$, on pose $h = f - g$. Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`On peut montrer que le minimum de $h$ sur $I$ est positif ou nul.`, r`Il suffit de vérifier que $h(x_0) \ge 0$ pour un seul réel $x_0 \in I$.`, r`Si $h$ est croissante sur $[a\,;\,b]$ et $h(a) \ge 0$, alors $h(x) \ge 0$ pour tout $x \in [a\,;\,b]$.`, r`Si $h$ est dérivable sur $I$ et $h' \ge 0$ sur $I$, $h$ est croissante sur $I$.`], answer: { type: "multi", correct: [0, 2, 3] }, difficulty: 3 },
    { title: r`Inégalité $x^2 \ge 2ax - a^2$`, prompt: r`L'inégalité $x^2 \ge 2ax - a^2$ est-elle vraie pour tous réels $x$ et $a$ ? Répondre par « oui » ou par « non ».`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 3 },
    { title: r`Égalité dans $2\sqrt{x} \le x+1$`, prompt: r`Pour quelles valeurs de $x \ge 0$ l'inégalité $2\sqrt{x} \le x+1$ est-elle une égalité ?`, type: "qcm", options: [r`$x = 0$`, r`$x = 2$`, r`$x = \dfrac{1}{2}$`, r`$x = 1$`], answer: { type: "qcm", correct: [3] }, difficulty: 3 },
    { title: r`Minimum de $x + \dfrac{9}{x}$ sur $]0\,;\,+\infty[$`, prompt: r`Soit $f$ la fonction définie sur $]0\,;\,+\infty[$ par $f(x) = x + \dfrac{9}{x}$. Quelle est la valeur du minimum de $f$ sur $]0\,;\,+\infty[$ ?`, type: "numeric", answer: { type: "numeric", value: 6 }, difficulty: 3 },
    { title: r`Encadrement de $\dfrac{x}{x^2+1}$ sur $\mathbb{R}$`, prompt: r`L'encadrement $-\dfrac{1}{2} \le \dfrac{x}{x^2+1} \le \dfrac{1}{2}$ est-il vrai pour tout réel $x$ ? Répondre par « oui » ou par « non ».`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 4 },
    { title: r`Inégalité des accroissements pour $\sqrt{x}$`, prompt: r`Soit $f$ la fonction définie sur $[1\,;\,+\infty[$ par $f(x) = \sqrt{x}$. Pour tous réels $a$ et $b$ de $[1\,;\,+\infty[$, on a $f'(x) = \dfrac{1}{2\sqrt{x}} \le \dfrac{1}{2}$. Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`Pour tous $a, b \in [1\,;\,+\infty[$, $|\sqrt{b} - \sqrt{a}| = \dfrac{|b-a|}{\sqrt{b}+\sqrt{a}}$.`, r`Pour tous $a, b \in [1\,;\,+\infty[$, $\sqrt{a}+\sqrt{b} \ge 2$, donc $|\sqrt{b} - \sqrt{a}| \le \dfrac{1}{2}|b-a|$.`, r`L'inégalité $|\sqrt{b} - \sqrt{a}| \le \dfrac{1}{2}|b-a|$ découle de $|f'(x)| \le \dfrac{1}{2}$ sur $[1\,;\,+\infty[$.`, r`L'inégalité $|\sqrt{b} - \sqrt{a}| \le \dfrac{1}{2}|b-a|$ est fausse pour $a = 1$ et $b = 4$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 4 },
    { title: r`Constante $M$ pour $f(x) = x^2$ sur $[0\,;\,2]$`, prompt: r`Soit $f$ la fonction définie sur $[0\,;\,2]$ par $f(x) = x^2$. Quelle est la plus petite constante $M$ telle que $|f'(x)| \le M$ pour tout $x \in [0\,;\,2]$ ?`, type: "numeric", answer: { type: "numeric", value: 4 }, difficulty: 4 },
    { title: r`Plus petite constante $M$ pour $f(x) = x^2$ sur $[0\,;\,3]$`, prompt: r`Soit $f$ la fonction définie sur $[0\,;\,3]$ par $f(x) = x^2$. On a $f'(x) = 2x$. Quelle est la plus petite constante $M$ telle que $|f'(x)| \le M$ pour tout $x \in [0\,;\,3]$ ?`, type: "qcm", options: [r`$M = 2$`, r`$M = 3$`, r`$M = 4$`, r`$M = 6$`], answer: { type: "qcm", correct: [3] }, difficulty: 4 },
    { title: r`Maximum de $\dfrac{2x}{x^2+1}$ sur $\mathbb{R}$`, prompt: r`Soit $f$ la fonction définie sur $\mathbb{R}$ par $f(x) = \dfrac{2x}{x^2+1}$. Quelle est la valeur du maximum de $f$ sur $\mathbb{R}$ ?`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 5 },
    { title: r`Inégalité de convexité`, prompt: r`Soit $f$ une fonction convexe et dérivable sur un intervalle $I$, et $a \in I$. La courbe de $f$ est-elle située au-dessus de sa tangente au point d'abscisse $a$, c'est-à-dire $f(x) \ge f(a) + f'(a)(x-a)$ pour tout $x \in I$ ? Répondre par « oui » ou par « non ».`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 5 },
    { title: r`Bilan sur les encadrements`, prompt: r`Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`Pour tout $x > 0$, $x + \dfrac{1}{x} \ge 2$, avec égalité en $x = 1$.`, r`Pour tout $x \ge 0$, $2\sqrt{x} \le x+1$.`, r`Pour tout réel $x$, $-\dfrac{1}{2} \le \dfrac{x}{x^2+1} \le \dfrac{1}{2}$, avec égalités en $x = -1$ et $x = 1$.`, r`Pour tous réels $x$ et $a$, $x^2 \ge 2ax + a^2$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 6 },
    { title: r`Inégalité des accroissements finis`, prompt: r`Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`Si $|f'(x)| \le M$ sur un intervalle $I$, alors pour tous $a, b \in I$, $|f(b) - f(a)| \le M|b-a|$.`, r`Pour $f(x) = \sqrt{x}$ sur $[1\,;\,+\infty[$, on a $f'(x) = \dfrac{1}{2\sqrt{x}} \le \dfrac{1}{2}$.`, r`Pour tous $a, b \ge 1$, $|\sqrt{b} - \sqrt{a}| \le \dfrac{1}{2}|b-a|$.`, r`Pour $f(x) = x^2$ sur $[0\,;\,2]$, on a $|f(b) - f(a)| \le 2|b-a|$ pour tous $a, b \in [0\,;\,2]$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 6 },
  ],
  "1re-etude-fonctions-p11-s7": [
    { title: r`Définition d'une asymptote verticale`, prompt: r`La droite d'équation $x = a$ est une asymptote verticale à la courbe d'une fonction $f$ lorsque :`, type: "qcm", options: [r`$f(x)$ tend vers $\pm\infty$ quand $x$ tend vers $a$.`, r`$f(x)$ tend vers $a$ quand $x$ tend vers $\pm\infty$.`, r`$f(x) - (ax+b)$ tend vers $0$ quand $x$ tend vers $+\infty$.`, r`$f(a) = 0$.`], answer: { type: "qcm", correct: [0] }, difficulty: 1 },
    { title: r`Asymptote verticale de $\dfrac{1}{x-2}$`, prompt: r`Soit $f$ la fonction définie sur $\mathbb{R} \setminus \{2\}$ par $f(x) = \dfrac{1}{x-2}$. Quelle est l'abscisse $a$ de l'asymptote verticale $x = a$ à la courbe de $f$ ?`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 1 },
    { title: r`Asymptote horizontale de $\dfrac{1}{x}$`, prompt: r`Soit $f$ la fonction définie sur $\mathbb{R}^*$ par $f(x) = \dfrac{1}{x}$. La droite d'équation $y = 0$ est-elle une asymptote horizontale à la courbe de $f$ ? Répondre par « oui » ou par « non ».`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 1 },
    { title: r`Définitions des trois types d'asymptotes`, prompt: r`Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`La droite $x = a$ est asymptote verticale à la courbe de $f$ si $f(x)$ tend vers $\pm\infty$ quand $x$ tend vers $a$.`, r`La droite $y = b$ est asymptote horizontale à la courbe de $f$ si $f(x)$ tend vers $b$ quand $x$ tend vers $\pm\infty$.`, r`La droite $y = ax+b$ est asymptote oblique en $+\infty$ si $f(x) - (ax+b)$ tend vers $0$ quand $x$ tend vers $+\infty$.`, r`La droite $y = ax+b$ est asymptote oblique en $+\infty$ si $f(x) - (ax+b)$ tend vers $+\infty$ quand $x$ tend vers $+\infty$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 1 },
    { title: r`Pente de l'asymptote oblique de $x + \dfrac{3}{x}$`, prompt: r`Soit $f$ la fonction définie sur $\mathbb{R}^*$ par $f(x) = x + \dfrac{3}{x}$. Sa courbe admet en $+\infty$ une asymptote oblique d'équation $y = ax + b$. Quelle est la valeur de $a$ ?`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 2 },
    { title: r`Asymptote horizontale de $\dfrac{2x+1}{x-1}$`, prompt: r`Soit $f$ la fonction définie sur $\mathbb{R} \setminus \{1\}$ par $f(x) = \dfrac{2x+1}{x-1}$. Quelle droite d'équation $y = b$ est asymptote horizontale à la courbe de $f$ en $+\infty$ et en $-\infty$ ?`, type: "qcm", options: [r`$y = 1$`, r`$y = 2$`, r`$y = -1$`, r`$y = 0$`], answer: { type: "qcm", correct: [1] }, difficulty: 2 },
    { title: r`Asymptote horizontale de $\dfrac{3x-2}{x+1}$`, prompt: r`Soit $f$ la fonction définie sur $\mathbb{R} \setminus \{-1\}$ par $f(x) = \dfrac{3x-2}{x+1}$. Sa courbe admet une asymptote horizontale d'équation $y = b$ en $+\infty$. Quelle est la valeur de $b$ ?`, type: "numeric", answer: { type: "numeric", value: 3 }, difficulty: 2 },
    { title: r`Asymptote verticale de $\dfrac{2x+1}{x-1}$`, prompt: r`Soit $f$ la fonction définie sur $\mathbb{R} \setminus \{1\}$ par $f(x) = \dfrac{2x+1}{x-1}$. La droite d'équation $x = 1$ est-elle une asymptote verticale à la courbe de $f$ ? Répondre par « oui » ou par « non ».`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 2 },
    { title: r`Asymptotes de $\dfrac{2x+1}{x-1}$`, prompt: r`Soit $f$ la fonction définie sur $\mathbb{R} \setminus \{1\}$ par $f(x) = \dfrac{2x+1}{x-1}$. On peut écrire $f(x) = 2 + \dfrac{3}{x-1}$. Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`$f$ est définie sur $\mathbb{R} \setminus \{1\}$.`, r`Pour tout $x \neq 1$, $f(x) = 2 + \dfrac{3}{x-1}$.`, r`La droite d'équation $y = 2$ est une asymptote horizontale à la courbe de $f$.`, r`La droite d'équation $y = 2$ est une asymptote verticale à la courbe de $f$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 3 },
    { title: r`Écart avec l'asymptote oblique de $x + \dfrac{5}{x}$`, prompt: r`Soit $f$ la fonction définie sur $\mathbb{R}^*$ par $f(x) = x + \dfrac{5}{x}$. Sa courbe admet l'asymptote oblique d'équation $y = x$ en $+\infty$. Vers quelle valeur $f(x) - x$ tend-elle quand $x$ tend vers $+\infty$ ?`, type: "numeric", answer: { type: "numeric", value: 0 }, difficulty: 3 },
    { title: r`Asymptote oblique de $\dfrac{x^2+1}{x}$`, prompt: r`Soit $f$ la fonction définie sur $\mathbb{R}^*$ par $f(x) = \dfrac{x^2+1}{x}$. La courbe de $f$ admet en $+\infty$ une asymptote oblique. Quelle est son équation ?`, type: "qcm", options: [r`$y = 1$`, r`$y = x - 1$`, r`$y = x$`, r`$y = x^2$`], answer: { type: "qcm", correct: [2] }, difficulty: 3 },
    { title: r`Asymptote horizontale de $\dfrac{4x+3}{x-2}$`, prompt: r`Soit $f$ la fonction définie sur $\mathbb{R} \setminus \{2\}$ par $f(x) = \dfrac{4x+3}{x-2}$. Sa courbe admet une asymptote horizontale d'équation $y = b$ en $+\infty$. Quelle est la valeur de $b$ ?`, type: "numeric", answer: { type: "numeric", value: 4 }, difficulty: 3 },
    { title: r`Asymptote oblique de $\dfrac{x^2+3}{x-1}$`, prompt: r`Soit $f$ la fonction définie sur $\mathbb{R} \setminus \{1\}$ par $f(x) = \dfrac{x^2+3}{x-1}$. On peut écrire $f(x) = x + 1 + \dfrac{4}{x-1}$. La droite d'équation $y = x+1$ est-elle une asymptote oblique à la courbe de $f$ en $+\infty$ ? Répondre par « oui » ou par « non ».`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 4 },
    { title: r`Asymptotes de $x + \dfrac{3}{x}$`, prompt: r`Soit $f$ la fonction définie sur $\mathbb{R}^*$ par $f(x) = x + \dfrac{3}{x}$. Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`$f$ est définie sur $\mathbb{R}^*$.`, r`$f(x) - x = \dfrac{3}{x}$ tend vers $0$ quand $x$ tend vers $+\infty$.`, r`La droite d'équation $y = x$ est une asymptote oblique à la courbe de $f$ en $+\infty$.`, r`La droite d'équation $x = 0$ est une asymptote horizontale à la courbe de $f$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 4 },
    { title: r`Asymptote verticale de $2 + \dfrac{5}{x+4}$`, prompt: r`Soit $f$ la fonction définie sur $\mathbb{R} \setminus \{-4\}$ par $f(x) = 2 + \dfrac{5}{x+4}$. Quelle est l'abscisse $a$ de l'asymptote verticale $x = a$ à la courbe de $f$ ?`, type: "numeric", answer: { type: "numeric", value: -4 }, difficulty: 4 },
    { title: r`Asymptote oblique de $\dfrac{3x^2+1}{x}$`, prompt: r`Soit $f$ la fonction définie sur $\mathbb{R}^*$ par $f(x) = \dfrac{3x^2+1}{x}$. Parmi les affirmations suivantes, laquelle est vraie ?`, type: "qcm", options: [r`La droite d'équation $y = 3$ est une asymptote horizontale à la courbe de $f$.`, r`La droite d'équation $x = 1$ est une asymptote verticale à la courbe de $f$.`, r`La droite d'équation $y = x+3$ est une asymptote oblique à la courbe de $f$ en $+\infty$.`, r`La droite d'équation $y = 3x$ est une asymptote oblique à la courbe de $f$ en $+\infty$.`], answer: { type: "qcm", correct: [3] }, difficulty: 4 },
    { title: r`Pente de l'asymptote oblique de $\dfrac{2x^2+5}{x}$`, prompt: r`Soit $f$ la fonction définie sur $\mathbb{R}^*$ par $f(x) = \dfrac{2x^2+5}{x}$. Sa courbe admet en $+\infty$ une asymptote oblique d'équation $y = ax+b$. Quelle est la valeur de $a$ ?`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 5 },
    { title: r`Asymptote horizontale de $\dfrac{x^2+1}{x}$`, prompt: r`Soit $f$ la fonction définie sur $\mathbb{R}^*$ par $f(x) = \dfrac{x^2+1}{x}$. La courbe de $f$ admet-elle une asymptote horizontale en $+\infty$ ? Répondre par « oui » ou par « non ».`, type: "short", answer: { type: "short", accepted: ["non"] }, difficulty: 5 },
    { title: r`Asymptotes de $\dfrac{x^2+3}{x-1}$`, prompt: r`Soit $f$ la fonction définie sur $\mathbb{R} \setminus \{1\}$ par $f(x) = \dfrac{x^2+3}{x-1} = x + 1 + \dfrac{4}{x-1}$. Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`$f(x) - (x+1) = \dfrac{4}{x-1}$ tend vers $0$ quand $x$ tend vers $+\infty$.`, r`La droite d'équation $y = x+1$ est une asymptote oblique à la courbe de $f$ en $+\infty$.`, r`La droite d'équation $x = 1$ est une asymptote verticale à la courbe de $f$.`, r`La droite d'équation $y = 1$ est une asymptote horizontale à la courbe de $f$ en $+\infty$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 6 },
    { title: r`Bilan sur les asymptotes`, prompt: r`Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`Si $f(x)$ tend vers un réel $b$ quand $x$ tend vers $\pm\infty$, alors la droite $y = b$ est une asymptote horizontale à la courbe de $f$.`, r`Si $f(x)$ tend vers $\pm\infty$ quand $x$ tend vers $a$, alors la droite $x = a$ est une asymptote verticale à la courbe de $f$.`, r`La courbe de $f(x) = \dfrac{2x+1}{x-1}$ admet les asymptotes $x = 1$ et $y = 2$.`, r`Une courbe ne peut jamais admettre à la fois une asymptote horizontale et une asymptote verticale.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 6 },
  ],
};

export const solutions: Record<string, string[]> = {
  "1re-etude-fonctions-p0-s0": [
    r`**Étape 1 — Rappeler le théorème liant $f'$ et $f$.**
Si $f$ est dérivable sur un intervalle $I$ et si $f'(x) > 0$ pour tout $x \in I$, alors $f$ est strictement croissante sur $I$ (et donc croissante).

**Étape 2 — Éliminer les autres propositions.**
- B décrit le cas $f' < 0$ : c'est faux ici.
- C décrit le cas $f' = 0$ sur $I$ : c'est faux puisque $f' > 0$.
- D confond le signe de $f$ et celui de $f'$ : une fonction dérivée positive ne dit rien du signe de $f$ (par exemple $f(x) = x$ a $f' = 1 > 0$ mais $f$ est négative sur $]-\infty\,;\,0[$).

**Étape 3 — Exemple de contrôle.**
Pour $f(x) = x^2 + 1$ sur $]0\,;\,+\infty[$, $f'(x) = 2x > 0$ et $f$ est bien croissante.

> **Conclusion.** La bonne réponse est la proposition A : « $f$ est croissante sur $I$. ».`,
    r`**Étape 1 — Calculer la fonction dérivée.**
Pour $f(x) = x^2 - 6x + 1$, on dérive terme à terme :
$$f'(x) = 2x - 6.$$

**Étape 2 — Résoudre $f'(x) = 0$.**
$$2x - 6 = 0 \iff 2x = 6 \iff x = 3.$$
On a $f'(x) < 0$ pour $x < 3$ et $f'(x) > 0$ pour $x > 3$ : $f$ est décroissante puis croissante, elle atteint donc son minimum en $x = 3$.

**Étape 3 — Vérifier la valeur du minimum.**
$f(3) = 9 - 18 + 1 = -8$. En écrivant $f(x) = (x-3)^2 - 8$, on voit que $f(x) \ge -8$ pour tout réel $x$, avec égalité en $x = 3$.

> **Conclusion.** Le minimum est atteint en $x = \boxed{3}$.`,
    r`**Étape 1 — Dériver terme à terme.**
La fonction $f(x) = x^2 - 4x + 1$ est un polynôme, donc dérivable sur $\mathbb{R}$. On utilise $(x^2)' = 2x$, $(x)' = 1$ et la dérivée d'une constante nulle :
$$f'(x) = 2x - 4 \times 1 + 0 = 2x - 4.$$

**Étape 2 — Vérifier sur le signe.**
$f'(x) = 2(x - 2)$ s'annule en $x = 2$, est négatif sur $]-\infty\,;\,2[$ et positif sur $]2\,;\,+\infty[$ : $f$ admet bien un minimum en $x = 2$.

**Étape 3 — Contrôler par le taux d'accroissement.**
Pour $h \neq 0$, $\frac{f(x+h) - f(x)}{h} = \frac{2xh + h^2 - 4h}{h} = 2x - 4 + h$, qui tend vers $2x - 4$ quand $h$ tend vers $0$.

> **Conclusion.** La fonction dérivée est $f'(x) = \boxed{2x - 4}$.`,
    r`**Étape 1 — Calculer $f'(x)$.**
Pour $f(x) = -2x^2 + 8x$, on a
$$f'(x) = -2 \times 2x + 8 = -4x + 8.$$

**Étape 2 — Étudier le signe de $f'$.**
$f'(x) = -4(x - 2)$ : $f'(x) > 0$ pour $x < 2$ et $f'(x) < 0$ pour $x > 2$. La fonction $f$ est donc croissante sur $]-\infty\,;\,2]$ puis décroissante sur $[2\,;\,+\infty[$.

**Étape 3 — Conclure sur la nature de l'extremum.**
Le sens de variation passe de la croissance à la décroissance en $x = 2$ : $f$ admet un maximum en $2$, qui vaut $f(2) = -8 + 16 = 8$. On peut aussi remarquer que la parabole est tournée vers le bas car le coefficient de $x^2$ est $-2 < 0$.

> **Conclusion.** La fonction $f$ admet un **maximum** en $x = 2$.`,
    r`**Étape 1 — Vérifier A et B.**
- A : si $f' > 0$ sur l'intervalle $I$, le théorème de variation donne $f$ strictement croissante sur $I$. Vraie.
- B : si $f' \le 0$ sur $I$, alors $f$ est décroissante sur $I$. Vraie.

**Étape 2 — Vérifier C.**
Si $f$ est croissante et dérivable sur $I$, pour tout $x \in I$ et tout $h > 0$ assez petit, $\frac{f(x+h)-f(x)}{h} \ge 0$. En passant à la limite quand $h$ tend vers $0$, on obtient $f'(x) \ge 0$. Vraie.

**Étape 3 — Éliminer D.**
$f'(a) = 0$ ne suffit pas : par exemple $f(x) = x^3$ vérifie $f'(0) = 0$, mais $f' = 3x^2 \ge 0$ est du signe $+$ des deux côtés de $0$ et $f$ est strictement croissante sur $\mathbb{R}$ : il n'y a pas d'extremum en $0$. D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Si $f'(x) > 0$ pour tout $x \in I$, alors $f$ est strictement croissante sur $I$. », la proposition B : « Si $f'(x) \le 0$ pour tout $x \in I$, alors $f$ est décroissante sur $I$. » et la proposition C : « Si $f$ est croissante et dérivable sur $I$, alors $f'(x) \ge 0$ pour tout $x \in I$. ».`,
    r`**Étape 1 — Dresser le tableau de signes de $f'$.**
Sur $[-2\,;\,1[$, $f' < 0$ ; en $1$, $f'(1) = 0$ ; sur $]1\,;\,4]$, $f' > 0$. Ainsi $f$ est décroissante sur $[-2\,;\,1]$, puis croissante sur $[1\,;\,4]$.

**Étape 2 — Identifier l'extremum.**
Le sens de variation change de la décroissance à la croissance en $x = 1$ : $f$ admet donc un minimum en $1$.

**Étape 3 — Éliminer les autres propositions.**
- A décrit un maximum (cas $f' > 0$ à gauche et $f' < 0$ à droite) : faux.
- C et D contredisent le tableau de signes : $f$ n'est ni croissante ni constante sur $[-2\,;\,4]$.

> **Conclusion.** La bonne réponse est la proposition B : « $f$ admet un minimum en $1$. ».`,
    r`**Étape 1 — Calculer $f'$ et chercher ses zéros.**
Pour $f(x) = x^3 - 3x$, on a
$$f'(x) = 3x^2 - 3 = 3(x-1)(x+1).$$
Les zéros sont $x = -1$ et $x = 1$.

**Étape 2 — Étudier le signe de $f'$.**
Le trinôme $3x^2 - 3$ est positif à l'extérieur des racines et négatif entre elles : $f$ est croissante sur $]-\infty\,;\,-1]$, décroissante sur $[-1\,;\,1]$ et croissante sur $[1\,;\,+\infty[$.

**Étape 3 — Calculer la valeur du minimum local.**
Le sens de variation passe de la décroissance à la croissance en $x = 1$ : $f$ admet un minimum local en $1$, de valeur
$$f(1) = 1^3 - 3 \times 1 = 1 - 3 = -2.$$
La valeur $f(-1) = -1 + 3 = 2$ est, elle, le maximum local.

> **Conclusion.** Le minimum local de $f$ vaut $\boxed{-2}$.`,
    r`**Étape 1 — Étudier le signe de la dérivée.**
Pour $f(x) = x^3$, on a $f'(x) = 3x^2$. Pour tout réel $x$, $3x^2 \ge 0$, avec $f'(x) = 0$ seulement en $x = 0$.

**Étape 2 — Conclure sur le sens de variation.**
La dérivée est positive sur $\mathbb{R}$ tout entier et ne change pas de signe en $0$ : la fonction $f$ est strictement croissante sur $\mathbb{R}$.

**Étape 3 — Conclure sur l'extremum.**
Une fonction strictement croissante sur $\mathbb{R}$ ne peut pas présenter d'extremum : $f(x) < f(0) = 0$ pour $x < 0$ et $f(x) > 0$ pour $x > 0$. La condition $f'(0) = 0$ est nécessaire mais pas suffisante pour avoir un extremum.

> **Conclusion.** La réponse est « non ».`,
    r`**Étape 1 — Étudier le signe de $f'(x) = x^2 - 1$.**
Le trinôme $x^2 - 1 = (x-1)(x+1)$ est positif sur $]-\infty\,;\,-1[\cup]1\,;\,+\infty[$ et négatif sur $]-1\,;\,1[$. Il s'annule en $-1$ et en $1$.

**Étape 2 — Vérifier A, B et C.**
- A : sur $]-\infty\,;\,-1]$, $f' \ge 0$ avec $f' > 0$ sauf en $-1$, donc $f$ est croissante. Vraie.
- B : sur $[-1\,;\,1]$, $f' \le 0$ et s'annule seulement aux bornes, donc $f$ est décroissante. Vraie.
- C : sur $[1\,;\,+\infty[$, $f' \ge 0$ et $f' > 0$ sauf en $1$, donc $f$ est croissante. Vraie.

**Étape 3 — Éliminer D.**
$f'(0) = 0^2 - 1 = -1 \neq 1$ : la proposition D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $f$ est croissante sur $]-\infty\,;\,-1]$. », la proposition B : « $f$ est décroissante sur $[-1\,;\,1]$. » et la proposition C : « $f$ est croissante sur $[1\,;\,+\infty[$. ».`,
    r`**Étape 1 — Factoriser $f(x)$.**
Pour $f(x) = x^2 - 6x + 5$, on cherche deux nombres de somme $-6$ et de produit $5$ : ce sont $-1$ et $-5$. Donc
$$f(x) = (x-1)(x-5).$$

**Étape 2 — Résoudre l'équation.**
$f(x) = 0 \iff x - 1 = 0$ ou $x - 5 = 0$, soit $x = 1$ ou $x = 5$. L'équation admet donc exactement deux solutions.

**Étape 3 — Contrôler par le discriminant.**
$\Delta = (-6)^2 - 4 \times 1 \times 5 = 36 - 20 = 16 > 0$ : il y a deux solutions distinctes, $x = \frac{6-4}{2} = 1$ et $x = \frac{6+4}{2} = 5$. On peut aussi lire sur le tableau de variations que le minimum vaut $f(3) = -4 < 0$, ce qui coupe l'axe des abscisses deux fois.

> **Conclusion.** L'équation admet $\boxed{2}$ solutions.`,
    r`**Étape 1 — Calculer $f'$ sur $]0\,;\,+\infty[$.**
Pour $f(x) = x + \frac{4}{x}$, on a
$$f'(x) = 1 - \frac{4}{x^2} = \frac{x^2 - 4}{x^2} = \frac{(x-2)(x+2)}{x^2}.$$

**Étape 2 — Étudier le signe de $f'$.**
Sur $]0\,;\,+\infty[$, $x^2 > 0$ et $x + 2 > 0$ : le signe de $f'(x)$ est celui de $x - 2$. Donc $f'(x) < 0$ sur $]0\,;\,2[$ et $f'(x) > 0$ sur $]2\,;\,+\infty[$.

**Étape 3 — Identifier l'extremum.**
$f$ est décroissante sur $]0\,;\,2]$ puis croissante sur $[2\,;\,+\infty[$ : elle admet un minimum en $x = 2$, de valeur $f(2) = 2 + \frac{4}{2} = 4$. C'est bien un minimum, pas un maximum, et il vaut $4$ et non $2$.

> **Conclusion.** La bonne réponse est la proposition A : « $f$ admet un minimum égal à $4$ en $x = 2$. ».`,
    r`**Étape 1 — Calculer $f'$ et étudier son signe.**
Pour $f(x) = x^3 - 12x$, on a $f'(x) = 3x^2 - 12 = 3(x^2 - 4) = 3(x-2)(x+2)$. Les racines sont $-2$ et $2$ : $f$ est croissante sur $]-\infty\,;\,-2]$, décroissante sur $[-2\,;\,2]$ et croissante sur $[2\,;\,+\infty[$.

**Étape 2 — Restreindre à l'intervalle $[-3\,;\,3]$.**
Sur $[-3\,;\,3]$, $f$ est croissante sur $[-3\,;\,-2]$, décroissante sur $[-2\,;\,2]$ et croissante sur $[2\,;\,3]$. Le maximum est donc atteint soit en $-2$, soit en $3$.

**Étape 3 — Comparer les valeurs candidates.**
On calcule :
- $f(-3) = -27 + 36 = 9$ ;
- $f(-2) = -8 + 24 = 16$ ;
- $f(2) = 8 - 24 = -16$ ;
- $f(3) = 27 - 36 = -9$.
Le plus grand de ces nombres est $16$.

> **Conclusion.** Le maximum de $f$ sur $[-3\,;\,3]$ vaut $\boxed{16}$.`,
    r`**Étape 1 — Reconnaître la forme $\frac{u}{v}$.**
Pour $f(x) = \frac{x}{x^2+1}$, on pose $u(x) = x$ et $v(x) = x^2+1$. On a $u'(x) = 1$, $v'(x) = 2x$ et $v(x) \neq 0$ pour tout réel $x$.

**Étape 2 — Appliquer la formule du quotient.**
$$\left(\frac{u}{v}\right)' = \frac{u'v - uv'}{v^2},$$
d'où
$$f'(x) = \frac{1 \times (x^2+1) - x \times 2x}{(x^2+1)^2} = \frac{x^2 + 1 - 2x^2}{(x^2+1)^2} = \frac{1 - x^2}{(x^2+1)^2}.$$

**Étape 3 — Vérifier et lire le signe.**
Le dénominateur $(x^2+1)^2$ est toujours strictement positif ; $f'(x)$ a donc le signe de $1 - x^2 = (1-x)(1+x)$. On en déduit que $f$ est décroissante sur $]-\infty\,;\,-1]$, croissante sur $[-1\,;\,1]$ et décroissante sur $[1\,;\,+\infty[$.

> **Conclusion.** La fonction dérivée est $f'(x) = \boxed{\dfrac{1-x^2}{(x^2+1)^2}}$, ce qui s'écrit aussi $f'(x) = (1-x^2)/(x^2+1)^2$.`,
    r`**Étape 1 — Calculer le minimum de $f$.**
Pour $f(x) = x^2 - 2x + 3$, on a $f'(x) = 2x - 2$, qui s'annule en $x = 1$, est négatif avant et positif après : $f$ admet un minimum en $x = 1$.

**Étape 2 — Calculer la valeur du minimum.**
$$f(1) = 1^2 - 2 \times 1 + 3 = 1 - 2 + 3 = 2.$$
On peut aussi écrire $f(x) = (x-1)^2 + 2$, ce qui montre directement que $f(x) \ge 2$ pour tout réel $x$.

**Étape 3 — Conclure sur le signe.**
Le minimum vaut $2$, et $2 > 0$ est strictement positif. La fonction $f$ est donc strictement positive sur $\mathbb{R}$.

> **Conclusion.** La réponse est « oui ».`,
    r`**Étape 1 — Analyser les variations décrites.**
$f$ croît sur $[-2\,;\,1]$ de $f(-2) = -1$ jusqu'à $f(1) = 5$, puis décroît sur $[1\,;\,4]$ de $5$ jusqu'à $f(4) = 0$.

**Étape 2 — Vérifier A, B et C.**
- A : la plus grande valeur est $f(1) = 5$, atteinte en $x = 1$. Vraie.
- B : sur $[-2\,;\,1]$, $f(x) \ge f(-2) = -1$ ; sur $[1\,;\,4]$, $f(x) \ge f(4) = 0 > -1$. Donc $f(x) \ge -1$ sur tout l'intervalle. Vraie.
- C : $f$ est strictement croissante sur $[-2\,;\,1]$ et $f(-2) = -1 < 5$, donc $f(x) = 5$ a une unique solution sur $[-2\,;\,1]$, à savoir $x = 1$ ; sur $[1\,;\,4]$, $f(x) \le 5$ avec égalité seulement en $1$. L'équation a donc une unique solution sur $[-2\,;\,4]$. Vraie.

**Étape 3 — Éliminer D.**
La plus petite valeur de $f$ sur $[-2\,;\,4]$ est $-1$, donc $f(x) \ge -1 > -2$ pour tout $x$ : l'équation $f(x) = -2$ n'a aucune solution. D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Le maximum de $f$ sur $[-2\,;\,4]$ est $5$. », la proposition B : « Pour tout $x \in [-2\,;\,4]$, on a $f(x) \ge -1$. » et la proposition C : « L'équation $f(x) = 5$ admet une unique solution sur $[-2\,;\,4]$. ».`,
    r`**Étape 1 — Calculer $f'$ et dresser le tableau de variations.**
Pour $f(x) = x^3 - 3x + 1$, on a $f'(x) = 3x^2 - 3 = 3(x-1)(x+1)$. Ainsi $f$ est croissante sur $]-\infty\,;\,-1]$, décroissante sur $[-1\,;\,1]$ et croissante sur $[1\,;\,+\infty[$. De plus $f(-1) = -1 + 3 + 1 = 3$ est un maximum local et $f(1) = 1 - 3 + 1 = -1$ est un minimum local.

**Étape 2 — Localiser les solutions.**
- Sur $]-\infty\,;\,-1]$, $f$ croît de $-\infty$ à $3$, et $0$ est dans cet intervalle de valeurs : il y a une unique solution.
- Sur $[-1\,;\,1]$, $f$ décroît de $3$ à $-1$, qui encadre $0$ : il y a une unique solution.
- Sur $[1\,;\,+\infty[$, $f$ croît de $-1$ à $+\infty$ : il y a une unique solution.

**Étape 3 — Vérifier par des valeurs.**
$f(-2) = -1 < 0$ et $f(-1) = 3 > 0$ : une solution dans $]-2\,;\,-1[$. $f(0) = 1 > 0$ et $f(1) = -1 < 0$ : une solution dans $]0\,;\,1[$. $f(1) = -1 < 0$ et $f(2) = 3 > 0$ : une solution dans $]1\,;\,2[$. Il y a donc exactement trois solutions.

> **Conclusion.** La bonne réponse est la proposition C : « $3$ ».`,
    r`**Étape 1 — Résoudre l'équation $f(x) = 3$.**
Sur $]0\,;\,+\infty[$,
$$x + \frac{1}{x} = 3 \iff x^2 + 1 = 3x \iff x^2 - 3x + 1 = 0.$$
Le discriminant vaut $\Delta = 9 - 4 = 5 > 0$, d'où deux solutions :
$$x_1 = \frac{3 - \sqrt{5}}{2} \approx 0{,}38 \quad \text{et} \quad x_2 = \frac{3 + \sqrt{5}}{2}.$$

**Étape 2 — Calculer la seconde solution.**
On a $\sqrt{5} \approx 2{,}23607$, donc
$$x_2 = \frac{3 + 2{,}23607}{2} = \frac{5{,}23607}{2} \approx 2{,}61803.$$
Arrondie à $10^{-2}$ près, cette valeur est $2{,}62$.

**Étape 3 — Vérifier et situer.**
On a bien $x_2 > 1$ et $x_1 x_2 = 1$ : $x_2 = \frac{1}{x_1} \approx \frac{1}{0{,}382} \approx 2{,}62$. De plus $f(2) = 2 + \frac{1}{2} = 2{,}5 < 3$ et $f(3) = 3 + \frac{1}{3} \approx 3{,}33 > 3$, ce qui encadre la solution entre $2$ et $3$.

> **Conclusion.** La seconde solution vaut environ $\boxed{2{,}62}$.`,
    r`**Étape 1 — Développer puis dériver.**
On développe $f(x) = (x-2)^2(x+1) = (x^2 - 4x + 4)(x+1) = x^3 - 3x^2 + 4$. Alors
$$f'(x) = 3x^2 - 6x.$$

**Étape 2 — Factoriser le résultat.**
$$f'(x) = 3x^2 - 6x = 3x(x - 2).$$

**Étape 3 — Vérifier par la dérivée d'un produit.**
Avec $u(x) = (x-2)^2$ et $v(x) = x+1$, on a $u'(x) = 2(x-2)$ et $v'(x) = 1$, donc
$$f'(x) = 2(x-2)(x+1) + (x-2)^2 = (x-2)\big(2(x+1) + (x-2)\big) = (x-2)(3x) = 3x(x-2).$$
On lit le signe de $f'$ : $f$ est croissante sur $]-\infty\,;\,0]$, décroissante sur $[0\,;\,2]$ et croissante sur $[2\,;\,+\infty[$.

> **Conclusion.** La fonction dérivée est $f'(x) = \boxed{3x(x-2)}$.`,
    r`**Étape 1 — Calculer $f'$ et étudier son signe.**
Pour $f(x) = x^4 - 4x$, on a
$$f'(x) = 4x^3 - 4 = 4(x-1)(x^2 + x + 1).$$
Le trinôme $x^2 + x + 1$ a pour discriminant $\Delta = 1 - 4 = -3 < 0$ et un coefficient $1 > 0$ : il est strictement positif pour tout réel $x$. Le signe de $f'(x)$ est donc celui de $x - 1$.

**Étape 2 — Dresser le tableau de variations.**
$f'(x) < 0$ pour $x < 1$ et $f'(x) > 0$ pour $x > 1$ : $f$ est décroissante sur $]-\infty\,;\,1]$ et croissante sur $[1\,;\,+\infty[$. Elle admet donc un minimum en $x = 1$.

**Étape 3 — Calculer le minimum et conclure.**
$$f(1) = 1^4 - 4 \times 1 = 1 - 4 = -3.$$
Le minimum de $f$ sur $\mathbb{R}$ vaut $-3$, qui est strictement négatif (et $f(0) = 0 > -3$). Les limites aux bornes sont $+\infty$ en $-\infty$ comme en $+\infty$.

> **Conclusion.** La réponse est « oui ».`,
    r`**Étape 1 — Étudier les variations de $f$ et situer $\alpha$, $\beta$, $\gamma$.**
On a $f'(x) = 3x^2 - 3 = 3(x-1)(x+1)$ : $f$ est croissante sur $]-\infty\,;\,-1]$, décroissante sur $[-1\,;\,1]$ et croissante sur $[1\,;\,+\infty[$. De plus $f(-1) = 3 > 0$, $f(1) = -1 < 0$, $f(-2) = -1 < 0$, $f(0) = 1 > 0$ et $f(2) = 3 > 0$. On a donc $\alpha \in ]-2\,;\,-1[$, $\beta \in ]0\,;\,1[$ et $\gamma \in ]1\,;\,2[$.

**Étape 2 — Vérifier A et B par le signe.**
Comme $f(x) = (x-\alpha)(x-\beta)(x-\gamma)$ : pour $x < \alpha$, les trois facteurs sont négatifs et $f(x) < 0$ : A est vraie. Pour $\alpha < x < \beta$, on a $(+)(-)(-)$, donc $f(x) > 0$ : B est vraie.

**Étape 3 — Vérifier C.**
Sur $[1\,;\,+\infty[$, $f$ est croissante et son minimum est $f(1) = -1$ : pour tout $x \ge 1$, $f(x) \ge -1$. C est vraie.

**Étape 4 — Éliminer D.**
Résoudre $f(x) = 4$ : sur $]-\infty\,;\,-1]$, $f(x) \le f(-1) = 3 < 4$ ; sur $[-1\,;\,1]$, $f(x) \le 3 < 4$ ; sur $[1\,;\,+\infty[$, $f$ croît strictement de $-1$ à $+\infty$, donc l'équation $f(x) = 4$ y admet exactement une solution (située entre $2$ et $3$, car $f(2) = 3 < 4$ et $f(3) = 19 > 4$). D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Sur $]-\infty\,;\,\alpha[$, on a $f(x) < 0$. », la proposition B : « Sur $]\alpha\,;\,\beta[$, on a $f(x) > 0$. » et la proposition C : « Pour tout $x \ge 1$, on a $f(x) \ge -1$. ».`,
  ],
  "1re-etude-fonctions-p1-s0": [
    r`**Étape 1 — Appliquer le théorème fondamental.**
Si $f$ est dérivable sur un intervalle $I$ et si $f'(x)\ge 0$ pour tout $x\in I$, alors $f$ est croissante sur $I$. C'est la proposition C.

**Étape 2 — Écarter la stricte croissance.**
Le théorème donne seulement la croissance au sens large. Par exemple, la fonction constante $f(x)=2$ a pour dérivée $f'(x)=0\ge 0$ sur $\mathbb{R}$ : elle est croissante, mais pas strictement. La proposition A est donc trop forte.

**Étape 3 — Écarter B et D.**
Pour que $f$ soit constante, il faut que $f'$ soit identiquement nulle, ce qui n'est pas supposé ici (B). Enfin, une dérivée positive ou nulle donne une fonction croissante, et non décroissante (D).

> **Conclusion.** La bonne réponse est la proposition C : « $f$ est croissante sur $I$. ».`,
    r`**Étape 1 — Calculer $f'(x)$.**
Pour $f(x)=x^2-8x$, on a
$$f'(x)=2x-8.$$

**Étape 2 — Résoudre l'équation $f'(x)=0$.**
$$2x-8=0 \iff 2x=8 \iff x=4.$$

**Étape 3 — Interpréter le signe.**
Pour $x<4$, $f'(x)<0$ : $f$ est décroissante. Pour $x>4$, $f'(x)>0$ : $f$ est croissante. La dérivée s'annule bien en $x=4$, où le sens de variation change. On peut vérifier que $f(4)=16-32=-16$ et que, par exemple, $f(0)=0$ puis $f(5)=25-40=-15$ : la fonction descend jusqu'en $4$ puis remonte, ce qui confirme le rôle de la solution de $f'(x)=0$.

> **Conclusion.** La solution de l'équation est $x=\boxed{4}$.`,
    r`**Étape 1 — Rappeler le théorème pour la décroissance.**
Le cours affirme que si $f$ est dérivable sur $I$ et si $f'(x)\le 0$ pour tout $x\in I$, alors $f$ est décroissante sur $I$. Le résultat analogue vaut avec $f'(x)<0$ : $f$ est alors strictement décroissante sur $I$.

**Étape 2 — Vérifier l'hypothèse.**
Si $f'(x)<0$ pour tout $x\in I$, alors en particulier $f'(x)\le 0$ sur $I$ et $f'$ ne s'annule jamais. La version stricte du théorème s'applique donc.

**Étape 3 — Conclure.**
La fonction $f$ est bien strictement décroissante sur $I$. En effet, pour tous réels $a<b$ de $I$, la dérivée strictement négative sur $[a\,;\,b]$ interdit toute hausse et même toute constance : on a $f(a)>f(b)$. L'affirmation est donc vraie.

> **Conclusion.** La réponse est « vrai ».`,
    r`**Étape 1 — Appliquer le théorème du cours.**
$f$ est dérivable sur l'intervalle $\mathbb{R}$ et $f'(x)=0$ pour tout réel $x$. Le théorème fondamental affirme alors que $f$ est constante sur $\mathbb{R}$.

**Étape 2 — Utiliser la valeur donnée.**
Puisque $f$ est constante, $f(x)=f(-1)$ pour tout réel $x$. Or $f(-1)=5$, donc $f(x)=5$ pour tout $x$.

**Étape 3 — Calculer $f(3)$.**
En remplaçant $x$ par $3$, on obtient $f(3)=5$. On n'a pas besoin de connaître l'expression de $f$.

> **Conclusion.** On obtient $f(3)=\boxed{5}$.`,
    r`**Étape 1 — Appliquer le théorème fondamental.**
Le cours énonce que si $f'(x)\ge 0$ sur $I$ et si $f'$ ne s'annule qu'en des points isolés de $I$, alors $f$ est strictement croissante sur $I$. C'est la proposition D.

**Étape 2 — Écarter A.**
La seule condition $f'(x)\ge 0$ donne la croissance au sens large : la fonction constante $f(x)=3$ a $f'(x)=0\ge 0$ sur $\mathbb{R}$ et n'est pas strictement croissante. A est donc fausse en général.

**Étape 3 — Écarter B et C.**
B impose $f'=0$ partout, ce qui donne une fonction constante, pas croissante. C impose $f'\le 0$, ce qui donne une fonction décroissante. Seule D convient.

> **Conclusion.** La bonne réponse est la proposition D : « $f'(x)\ge 0$ sur $I$ et $f'$ ne s'annule qu'en des points isolés de $I$. ».`,
    r`**Étape 1 — Calculer $f'(x)$.**
Pour $f(x)=x^3-9x^2+1$, on a
$$f'(x)=3x^2-18x.$$

**Étape 2 — Résoudre $f'(x)=0$.**
On factorise :
$$3x^2-18x=3x(x-6)=0 \iff x=0 \text{ ou } x=6.$$
Les deux solutions sont donc $0$ et $6$.

**Étape 3 — Lire la plus grande.**
La plus grande des deux solutions est $6$. On vérifie : $f'(6)=3\times 36-18\times 6=108-108=0$. On peut aussi écrire $f'(x)=3x(x-6)$ : ce produit s'annule bien pour $x=0$ ou $x=6$, et la plus grande de ces deux valeurs est $6$.

> **Conclusion.** La plus grande solution est $x=\boxed{6}$.`,
    r`**Étape 1 — Calculer et factoriser $f'(x)$.**
Pour $f(x)=x^2-10x+3$, on a
$$f'(x)=2x-10=2(x-5).$$

**Étape 2 — Étudier le signe de $f'(x)$.**
Pour $x<5$, $f'(x)<0$ : $f$ est strictement décroissante sur $]-\infty\,;\,5]$.
Pour $x>5$, $f'(x)>0$ : $f$ est strictement croissante sur $[5\,;\,+\infty[$.
En $x=5$, $f'$ s'annule en changeant de signe : $f$ admet un minimum local en $5$.

**Étape 3 — Conclure.**
C'est la proposition A. B inverse les deux intervalles, C et D décrivent une fonction monotone sur $\mathbb{R}$ entier, ce qui est faux ici.

> **Conclusion.** La bonne réponse est la proposition A : « $f$ est strictement décroissante sur $]-\infty\,;\,5]$ et strictement croissante sur $[5\,;\,+\infty[$. ».`,
    r`**Étape 1 — Rappeler le troisième point du théorème.**
Le cours affirme que si $f$ est dérivable sur un intervalle $I$ et si $f'(x)=0$ pour tout $x\in I$, alors $f$ est constante sur $I$.

**Étape 2 — Comprendre l'hypothèse.**
Une dérivée nulle en tout point de l'intervalle signifie que la fonction ne varie ni à la hausse ni à la baisse : sa courbe est une droite horizontale sur $I$.

**Étape 3 — Conclure.**
L'affirmation est exactement celle du théorème, elle est donc vraie. On rappelle que l'hypothèse doit valoir sur l'intervalle tout entier : si $f'(x)=0$ seulement en quelques points isolés, on n'a pas affaire à une fonction constante. Par exemple, $f(x)=x^3$ vérifie $f'(0)=0$ mais n'est pas constante.

> **Conclusion.** La réponse est « vrai ».`,
    r`**Étape 1 — Analyser $x\mapsto 2x^3+3x$.**
Sa dérivée est $6x^2+3$. Pour tout réel $x$, $6x^2\ge 0$, donc $6x^2+3\ge 3>0$. La dérivée est strictement positive sur $\mathbb{R}$ : la fonction est strictement croissante, donc croissante sur $\mathbb{R}$. A convient.

**Étape 2 — Analyser $x\mapsto x^3-3x$ et $x\mapsto -x^3$.**
Pour $x^3-3x$, la dérivée est $3x^2-3=3(x-1)(x+1)$, qui est négative sur $]-1\,;\,1[$ : la fonction n'est pas croissante sur $\mathbb{R}$. B est exclue.
Pour $-x^3$, la dérivée est $-3x^2\le 0$ : la fonction est décroissante sur $\mathbb{R}$. D est exclue.

**Étape 3 — Analyser $x\mapsto x^3+3x^2+3x$.**
Sa dérivée vaut $3x^2+6x+3=3(x+1)^2\ge 0$, avec une annulation seulement en $-1$, point isolé. Par le théorème, la fonction est strictement croissante, donc croissante sur $\mathbb{R}$. C convient.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $x \mapsto 2x^3+3x$ » et la proposition C : « $x \mapsto x^3+3x^2+3x$ ».`,
    r`**Étape 1 — Calculer $f'(x)$.**
Pour $f(x)=x^3-3x^2$, on a
$$f'(x)=3x^2-6x.$$

**Étape 2 — Évaluer en $x=1$.**
$$f'(1)=3\times 1^2-6\times 1=3-6=-3.$$

**Étape 3 — Vérifier la cohérence.**
On obtient $f'(1)=-3\le 0$. C'est cohérent avec le fait que $f$ est décroissante sur $[0\,;\,2]$ : la réciproque partielle du théorème impose en effet $f'(x)\le 0$ sur cet intervalle. On peut aussi factoriser $f'(x)=3x(x-2)$ et vérifier que $3\times 1\times(1-2)=-3$.

> **Conclusion.** On obtient $f'(1)=\boxed{-3}$.`,
    r`**Étape 1 — Calculer $f'(x)$.**
Pour $f(x)=x^3+ax^2+12x+5$, on a
$$f'(x)=3x^2+2ax+12.$$

**Étape 2 — Traduire « $f$ croissante sur $\mathbb{R}$ ».**
D'après le théorème et sa réciproque partielle, $f$ est croissante sur $\mathbb{R}$ si et seulement si $f'(x)\ge 0$ pour tout réel $x$. Le trinôme $3x^2+2ax+12$ a un coefficient de $x^2$ égal à $3>0$ ; il est positif ou nul partout si et seulement si son discriminant est négatif ou nul :
$$\Delta=(2a)^2-4\times 3\times 12=4a^2-144\le 0.$$

**Étape 3 — Résoudre et conclure.**
On obtient $a^2\le 36$, soit $-6\le a\le 6$. La plus petite valeur de $a$ est donc $-6$. Pour $a=-6$, $f'(x)=3x^2-12x+12=3(x-2)^2\ge 0$, ce qui confirme que $f$ est croissante (même strictement) sur $\mathbb{R}$.

> **Conclusion.** La plus petite valeur cherchée est $a=\boxed{-6}$.`,
    r`**Étape 1 — Étudier le signe de $f'(x)$.**
On a $f'(x)=3(x-2)^2$. Un carré est toujours positif ou nul, donc $f'(x)\ge 0$ pour tout réel $x$. De plus, $f'(x)=0$ si et seulement si $x=2$.

**Étape 2 — Appliquer le théorème de stricte monotonie.**
$f'$ est positive ou nulle sur $\mathbb{R}$ et ne s'annule qu'en $2$, qui est un point isolé. Le théorème affirme alors que $f$ est strictement croissante sur $\mathbb{R}$. C'est la proposition B.

**Étape 3 — Écarter les autres propositions.**
A est fausse puisque $f$ est strictement croissante. C est fausse : $f'$ est positive ou nulle, donc $f$ est croissante et non décroissante. D est fausse : $f'$ ne change pas de signe en $2$ (elle reste positive ou nulle de part et d'autre), donc $f$ ne change pas de sens de variation.

> **Conclusion.** La bonne réponse est la proposition B : « $f$ est strictement croissante sur $\mathbb{R}$. ».`,
    r`**Étape 1 — Analyser A et B.**
A est vraie : c'est le premier point du théorème fondamental.
B est vraie : si $f'(x)>0$ sur $I$, alors en particulier $f'(x)\ge 0$ sur $I$ et $f'$ ne s'annule en aucun point ; le théorème donne la stricte croissance.

**Étape 2 — Analyser C.**
C est fausse : la réciproque partielle donne $f'(x)\ge 0$ pour une fonction croissante, pas $f'(x)>0$. Par exemple $f(x)=x^5$ est strictement croissante sur $\mathbb{R}$, mais $f'(0)=0$.

**Étape 3 — Analyser D.**
D est vraie : c'est le troisième point du théorème fondamental, si $f'$ est identiquement nulle sur $I$, alors $f$ est constante sur $I$.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Si $f'(x)\ge 0$ pour tout $x$ d'un intervalle $I$, alors $f$ est croissante sur $I$. », la proposition B : « Si $f'(x)>0$ pour tout $x$ d'un intervalle $I$, alors $f$ est strictement croissante sur $I$. » et la proposition D : « Si $f'(x)=0$ pour tout $x$ d'un intervalle $I$, alors $f$ est constante sur $I$. ».`,
    r`**Étape 1 — Calculer la dérivée.**
Pour $f(x)=x^5$, on a $f'(x)=5x^4$. En particulier, $f'(0)=5\times 0^4=0$.

**Étape 2 — Étudier le signe de $f'$.**
Pour tout réel $x\ne 0$, $x^4>0$, donc $f'(x)=5x^4>0$. La dérivée s'annule uniquement en $0$, qui est un point isolé, et elle est positive partout ailleurs.

**Étape 3 — Appliquer le théorème.**
Le cours affirme que si $f'(x)\ge 0$ sur $I$ et si $f'$ ne s'annule qu'en des points isolés, alors $f$ est strictement croissante sur $I$. C'est le cas ici : $f$ est strictement croissante sur $\mathbb{R}$ bien que $f'(0)=0$. L'affirmation est vraie.

> **Conclusion.** La réponse est « vrai ».`,
    r`**Étape 1 — Calculer et factoriser $f'(x)$.**
Pour $f(x)=x^3+6x^2+12x-3$, on a
$$f'(x)=3x^2+12x+12=3(x^2+4x+4)=3(x+2)^2.$$

**Étape 2 — Étudier le signe de $f'(x)$.**
Pour tout réel $x$, $3(x+2)^2\ge 0$, et $f'(x)=0$ si et seulement si $x=-2$. De plus, $f'(x)>0$ pour $x\ne -2$ : la dérivée ne change pas de signe en $-2$, elle reste positive ou nulle des deux côtés.

**Étape 3 — Interpréter.**
La dérivée s'annule en $x=-2$ sans changer de signe. La fonction $f$ reste strictement croissante sur $\mathbb{R}$ et n'admet pas d'extremum en $-2$. La valeur demandée est donc $-2$.

> **Conclusion.** La valeur cherchée est $x=\boxed{-2}$.`,
    r`**Étape 1 — Calculer $f'(x)$.**
Pour $f(x)=2x^3+3x^2+6mx+1$, on a
$$f'(x)=6x^2+6x+6m.$$

**Étape 2 — Condition pour que $f'(x)\ge 0$ partout.**
Le coefficient de $x^2$ dans $f'(x)$ vaut $6>0$. Le trinôme est donc positif ou nul pour tout réel $x$ si et seulement si son discriminant est négatif ou nul :
$$\Delta=6^2-4\times 6\times 6m=36-144m\le 0.$$
Ainsi $144m\ge 36$, c'est-à-dire $m\ge \dfrac{36}{144}=\dfrac14$.

**Étape 3 — Conclure et vérifier.**
La plus petite valeur possible est $m=\dfrac14=0{,}25$. Pour $m=\dfrac14$ :
$$f'(x)=6x^2+6x+\frac{6}{4}=6\left(x+\frac12\right)^2\ge 0.$$
Par le théorème, $f$ est croissante sur $\mathbb{R}$ (même strictement, car $f'$ ne s'annule qu'en $-\frac12$).

> **Conclusion.** La plus petite valeur cherchée est $m=\boxed{0.25}$.`,
    r`**Étape 1 — Analyser la proposition A.**
Si $f'(x)\ge 0$ sur $I$ et si $f'$ s'annule en un seul point de $I$, alors $f'$ est strictement positive sur $I$ sauf en ce point isolé. Le théorème du cours affirme que $f$ est alors strictement croissante sur $I$. A est vraie.

**Étape 2 — Écarter B.**
B est fausse : la condition $f'(x)\ge 0$ ne suffit pas pour la stricte croissance. La fonction constante $f(x)=2$ sur $\mathbb{R}$ a $f'=0\ge 0$ et n'est pas strictement croissante.

**Étape 3 — Écarter C et D.**
C est fausse : pour $f(x)=x^3$, $f'(0)=0$ et pourtant $f$ n'est pas constante. D est fausse : une dérivée positive ou nulle donne une fonction croissante, pas décroissante.

> **Conclusion.** La bonne réponse est la proposition A : « Si $f'(x)\ge 0$ sur $I$ et si $f'$ s'annule en un seul point de $I$, alors $f$ est strictement croissante sur $I$. ».`,
    r`**Étape 1 — Analyser $x\mapsto x^5$ et $x\mapsto x^4$.**
Pour $x^5$, la dérivée est $5x^4\ge 0$, nulle seulement en $0$, point isolé : la fonction est strictement croissante sur $\mathbb{R}$. A convient.
Pour $x^4$, la dérivée est $4x^3$, négative pour $x<0$ : la fonction est décroissante sur $]-\infty\,;\,0]$, donc pas strictement croissante sur $\mathbb{R}$. B est exclue.

**Étape 2 — Analyser $x\mapsto x^3+x^2+x$.**
Sa dérivée est $f'(x)=3x^2+2x+1$. Son discriminant vaut $\Delta=2^2-4\times 3\times 1=4-12=-8<0$. Comme le coefficient de $x^2$ est $3>0$, on a $f'(x)>0$ pour tout réel $x$ : la fonction est strictement croissante sur $\mathbb{R}$. C convient.

**Étape 3 — Analyser $x\mapsto x^3-x^2$.**
Sa dérivée est $f'(x)=3x^2-2x=x(3x-2)$, qui est négative sur $]0\,;\,\frac23[$ : la fonction n'est pas strictement croissante sur $\mathbb{R}$. D est exclue.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $x \mapsto x^5$ » et la proposition C : « $x \mapsto x^3+x^2+x$ ».`,
    r`**Étape 1 — Dériver terme à terme.**
Pour $f(x)=x^3-6x^2+5x-2$, la dérivée de $x^3$ est $3x^2$, celle de $-6x^2$ est $-12x$, celle de $5x$ est $5$, et celle de la constante $-2$ est $0$.

**Étape 2 — Écrire le résultat.**
On obtient
$$f'(x)=3x^2-12x+5.$$

**Étape 3 — Vérification.**
En $x=1$, la formule donne $f'(1)=3-12+5=-4$. On peut aussi vérifier les variations : $f'(x)$ est un trinôme de discriminant $144-60=84>0$, qui change de signe en deux points ; $f$ n'est donc pas monotone sur $\mathbb{R}$.

> **Conclusion.** L'expression cherchée est $\boxed{3x^2-12x+5}$.`,
    r`**Étape 1 — Calculer $f'(x)$.**
Pour $f(x)=x^3-3x^2+3x-5$, on a
$$f'(x)=3x^2-6x+3.$$

**Étape 2 — Évaluer en $x=2$.**
$$f'(2)=3\times 2^2-6\times 2+3=3\times 4-12+3=12-12+3=3.$$

**Étape 3 — Vérifier.**
On peut factoriser $f'(x)=3(x^2-2x+1)=3(x-1)^2$. En $x=2$, on retrouve $f'(2)=3\times(2-1)^2=3$. Cette valeur est strictement positive, et plus généralement $f'(x)\ge 0$ avec une annulation seulement en $1$ : $f$ est strictement croissante sur $\mathbb{R}$.

> **Conclusion.** On obtient $f'(2)=\boxed{3}$.`,
  ],
  "1re-etude-fonctions-p1-s1": [
    r`**Étape 1 — Énoncer la réciproque partielle.**
Si $f$ est dérivable et croissante sur un intervalle $I$, alors $f'(x)\ge 0$ pour tout $x\in I$. C'est exactement la proposition A.

**Étape 2 — Justifier par le taux d'accroissement.**
Pour $a\in I$ et $h\ne 0$ tel que $a+h\in I$, le quotient $\dfrac{f(a+h)-f(a)}{h}$ est positif ou nul : en effet, $f(a+h)-f(a)$ et $h$ ont le même signe. En faisant tendre $h$ vers $0$, on obtient $f'(a)\ge 0$.

**Étape 3 — Écarter les autres propositions.**
B est trop forte : $f(x)=x^3$ est strictement croissante sur $\mathbb{R}$ mais $f'(0)=0$. C donne le mauvais signe, celui d'une fonction décroissante. D décrirait une fonction constante, ce qui n'est pas l'hypothèse.

> **Conclusion.** La bonne réponse est la proposition A : « $f'(x)\ge 0$ pour tout $x\in I$ ».`,
    r`**Étape 1 — Calculer $f'(x)$.**
Pour $f(x)=x^3-3x$, la dérivée vaut
$$f'(x)=3x^2-3.$$

**Étape 2 — Évaluer en $0$.**
En remplaçant $x$ par $0$ :
$$f'(0)=3\times 0^2-3=-3.$$

**Étape 3 — Vérifier la cohérence.**
Sur $[-1\,;\,1]$, on a $x^2\le 1$, donc $f'(x)=3(x^2-1)\le 0$. La fonction $f$ est bien décroissante sur cet intervalle, conformément à la réciproque partielle, et la valeur $f'(0)=-3$ est négative comme attendu.

> **Conclusion.** On obtient $f'(0)=\boxed{-3}$.`,
    r`**Étape 1 — Rappeler ce que donne la stricte croissance.**
Si $f$ est dérivable et strictement croissante sur $I$, la réciproque partielle donne seulement $f'(x)\ge 0$ pour tout $x\in I$. Elle n'impose pas $f'(x)>0$ en tout point.

**Étape 2 — Trouver un contre-exemple.**
La fonction $f(x)=x^3$ est dérivable et strictement croissante sur $\mathbb{R}$. Pourtant $f'(x)=3x^2$, donc $f'(0)=0$ alors que $0\in\mathbb{R}$.

**Étape 3 — Conclure.**
Une dérivée peut s'annuler en un point isolé sans empêcher la stricte croissance. L'implication de l'énoncé est donc fausse.

> **Conclusion.** La réponse est « faux ».`,
    r`**Étape 1 — Calculer la dérivée de $f(x)=\dfrac{1}{x}$.**
Sur $]-\infty\,;\,0[$ et sur $]0\,;\,+\infty[$, on a
$$f'(x)=-\frac{1}{x^2}<0.$$
La dérivée est strictement négative sur chacun des deux intervalles : $f$ y est strictement décroissante.

**Étape 2 — Montrer que la réunion ne convient pas.**
Prenons $-1<1$. On a $f(-1)=-1$ et $f(1)=1$, donc $f(-1)<f(1)$ : la fonction a augmenté entre $-1$ et $1$. Elle n'est donc pas décroissante sur $]-\infty\,;\,0[\cup]0\,;\,+\infty[$.

**Étape 3 — Choisir la proposition.**
La proposition B décrit exactement la situation : décroissance sur chaque intervalle séparément, mais pas sur leur réunion. Dans un tableau de variations, on place une double barre en $0$ pour interdire d'enjamber cette valeur. A et D sont fausses, C et D sont incomplètes.

> **Conclusion.** La bonne réponse est la proposition B : « sur $]-\infty\,;\,0[$ et sur $]0\,;\,+\infty[$ séparément ».`,
    r`**Étape 1 — Énoncer la réciproque partielle pour la décroissance.**
Le cours affirme que si $f$ est dérivable et croissante sur $I$, alors $f'(x)\ge 0$ sur $I$. Le résultat analogue pour une fonction décroissante s'écrit : si $f$ est dérivable et décroissante sur $I$, alors $f'(x)\le 0$ pour tout $x\in I$.

**Étape 2 — Le vérifier avec le taux d'accroissement.**
Soit $a\in I$ et $h\ne 0$ tel que $a+h\in I$. Si $h>0$, alors $a+h>a$ et $f(a+h)\le f(a)$ : le numérateur est négatif ou nul et le dénominateur est positif, donc le quotient est négatif ou nul. Si $h<0$, le numérateur est positif ou nul et le dénominateur est négatif : le quotient est encore négatif ou nul. Sa limite $f'(a)$ est donc négative ou nulle.

**Étape 3 — Conclure.**
L'affirmation est donc vraie pour tout $a\in I$.

> **Conclusion.** La réponse est « vrai ».`,
    r`**Étape 1 — Calculer et factoriser $f'(x)$.**
Pour $f(x)=x^3-6x^2+9x$, on a
$$f'(x)=3x^2-12x+9=3(x^2-4x+3)=3(x-1)(x-3).$$

**Étape 2 — Étudier le signe de $f'(x)$.**
Le trinôme $3(x-1)(x-3)$ est du signe de $3>0$ à l'extérieur des racines $1$ et $3$, et négatif entre elles. Ainsi $f'(x)\le 0$ sur $[1\,;\,3]$ et $f'(x)\ge 0$ en dehors. Par le théorème fondamental, $f$ est décroissante sur $[1\,;\,3]$.

**Étape 3 — Calculer la longueur.**
La longueur de l'intervalle $[1\,;\,3]$ vaut
$$3-1=2.$$
On peut vérifier que $f'(2)=3\times 2^2-12\times 2+9=12-24+9=-3<0$.

> **Conclusion.** La longueur cherchée est $\boxed{2}$.`,
    r`**Étape 1 — Étudier la dérivée sur chaque intervalle.**
Pour $f(x)=\dfrac{1}{x}$, on a $f'(x)=-\dfrac{1}{x^2}<0$ sur $]-\infty\,;\,0[$ et sur $]0\,;\,+\infty[$. Sur chacun de ces intervalles, $f$ est donc strictement décroissante.

**Étape 2 — Montrer que la réunion ne convient pas.**
On a $-1<1$, mais $f(-1)=-1$ et $f(1)=1$, soit $f(-1)<f(1)$. La fonction n'est donc pas décroissante sur $]-\infty\,;\,0[\cup]0\,;\,+\infty[$.

**Étape 3 — Choisir la proposition.**
La proposition C est exacte : décroissance stricte sur chaque intervalle séparément, mais pas sur leur réunion. A est fausse car $f$ n'est pas définie en $0$. B donne le mauvais sens de variation. D est fausse d'après le contre-exemple de l'étape 2.

> **Conclusion.** La bonne réponse est la proposition C : « $f$ est strictement décroissante sur chacun des intervalles $]-\infty\,;\,0[$ et $]0\,;\,+\infty[$, mais pas sur leur réunion. ».`,
    r`**Étape 1 — Calculer $f'(x)$.**
Pour $f(x)=x^3-3x^2$, on a
$$f'(x)=3x^2-6x=3x(x-2).$$

**Étape 2 — Évaluer en $x=2$.**
$$f'(2)=3\times 2^2-6\times 2=12-12=0.$$

**Étape 3 — Interpréter.**
Sur $[0\,;\,2]$, on a $3x\ge 0$ et $x-2\le 0$, donc $f'(x)\le 0$ : $f$ est bien décroissante sur cet intervalle. La dérivée s'annule à l'extrémité $2$, ce qui est compatible avec la réciproque partielle, qui impose seulement $f'(x)\le 0$ sur l'intervalle de décroissance.

> **Conclusion.** On obtient $f'(2)=\boxed{0}$.`,
    r`**Étape 1 — Analyser $x\mapsto x^2-2x$ sur $[1\,;\,+\infty[$.**

Sa dérivée est $2x-2=2(x-1)$. Pour $x\ge 1$, elle est positive ou nulle : la fonction est croissante sur $[1\,;\,+\infty[$ (strictement sur $]1\,;\,+\infty[$). A convient.

**Étape 2 — Analyser $x\mapsto -x^2+4x$ et $x\mapsto x^3-3x$.**
Pour $-x^2+4x$, la dérivée est $-2x+4=-2(x-2)$. Pour $x\ge 2$, elle est négative ou nulle : la fonction est décroissante sur $[2\,;\,+\infty[$. B est exclue.
Pour $x^3-3x$, la dérivée est $3x^2-3=3(x-1)(x+1)$. Sur $]0\,;\,1[$, elle est strictement négative : la fonction n'est pas croissante sur $[0\,;\,2]$. C est exclue.

**Étape 3 — Analyser $x\mapsto x+\dfrac{1}{x}$ sur $[1\,;\,+\infty[$.**

Sa dérivée est $1-\dfrac{1}{x^2}=\dfrac{x^2-1}{x^2}$. Pour $x\ge 1$, on a $x^2-1\ge 0$ et $x^2>0$, donc la dérivée est positive ou nulle : la fonction est croissante sur $[1\,;\,+\infty[$ (strictement sur $]1\,;\,+\infty[$). D convient.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $x\mapsto x^2-2x$ sur $[1\,;\,+\infty[$ » et la proposition D : « $x\mapsto x+\dfrac{1}{x}$ sur $[1\,;\,+\infty[$ ».`,
    r`**Étape 1 — Dériver terme à terme.**
Pour $f(x)=x^3-4x^2+1$, la dérivée de $x^3$ est $3x^2$, celle de $-4x^2$ est $-8x$, et celle de la constante $1$ est $0$.

**Étape 2 — Écrire le résultat.**
On obtient
$$f'(x)=3x^2-8x.$$

**Étape 3 — Vérifier.**
On peut factoriser $f'(x)=x(3x-8)$. En $x=2$, la formule donne $f'(2)=3\times 4-8\times 2=12-16=-4$, ce qui est cohérent avec le fait que $f$ est décroissante sur $]0\,;\,\frac83[$ puisque $f'(x)=x(3x-8)<0$ sur cet intervalle.

> **Conclusion.** L'expression cherchée est $\boxed{3x^2-8x}$.`,
    r`**Étape 1 — Calculer et factoriser $f'(x)$.**
Pour $f(x)=x^3-3x^2-9x+5$, on a
$$f'(x)=3x^2-6x-9=3(x^2-2x-3)=3(x-3)(x+1).$$

**Étape 2 — Étudier le signe.**
Le trinôme $3(x-3)(x+1)$ est du signe de $3>0$ à l'extérieur des racines $-1$ et $3$, et négatif entre elles. Ainsi $f'(x)\le 0$ sur $[-1\,;\,3]$ et $f'(x)\ge 0$ ailleurs. La fonction $f$ est donc décroissante sur $[-1\,;\,3]$.

**Étape 3 — Calculer la longueur.**
La longueur de l'intervalle $[-1\,;\,3]$ vaut
$$3-(-1)=4.$$
Vérification : $f'(0)=-9<0$ et $f'(4)=48-24-9=15>0$.

> **Conclusion.** La longueur cherchée est $\boxed{4}$.`,
    r`**Étape 1 — Étudier le signe du numérateur et du dénominateur.**
Soit $a\in I$ et $h\ne 0$ tel que $a+h\in I$. Si $h>0$, alors $a+h>a$ ; comme $f$ est croissante, $f(a+h)\ge f(a)$, donc $f(a+h)-f(a)\ge 0$ et le quotient est positif ou nul. Si $h<0$, alors $a+h<a$ et $f(a+h)\le f(a)$ : le numérateur est négatif ou nul et le dénominateur est négatif, donc le quotient est encore positif ou nul. Dans les deux cas, le numérateur et le dénominateur ont le même signe. C'est la proposition D.

**Étape 2 — Passer à la limite.**
Le taux d'accroissement $\dfrac{f(a+h)-f(a)}{h}$ est positif ou nul pour tout $h$ non nul tel que $a+h\in I$. Sa limite quand $h$ tend vers $0$, qui est $f'(a)$, est donc positive ou nulle.

**Étape 3 — Écarter les autres propositions.**
A est fausse car $h$ peut être négatif. B est fausse : la dérivabilité ne suffit pas, comme le montre $f(x)=-x$ dont le taux d'accroissement vaut $-1$. C est fausse : lorsque $h<0$, on a $a+h<a$ et donc $f(a+h)-f(a)\le 0$.

> **Conclusion.** La bonne réponse est la proposition D : « Parce que le numérateur et le dénominateur ont le même signe. ».`,
    r`**Étape 1 — Rappeler la réciproque partielle.**
Si $f$ est dérivable et croissante sur un intervalle $I$, alors $f'(x)\ge 0$ pour tout $x\in I$. Cette inégalité peut être une égalité en certains points : la dérivée n'est pas obligée d'être strictement positive.

**Étape 2 — Donner un exemple.**
La fonction $f(x)=x^3$ est dérivable et strictement croissante sur $\mathbb{R}$. Sa dérivée est $f'(x)=3x^2$, qui s'annule en $x=0$. Le point $0$ appartient bien à l'intervalle $I=\mathbb{R}$.

**Étape 3 — Conclure.**
Il est donc possible qu'une fonction dérivable et croissante sur $I$ ait une dérivée nulle en un point de $I$. L'affirmation est vraie.

> **Conclusion.** La réponse est « vrai ».`,
    r`**Étape 1 — Calculer et factoriser $f'(x)$.**
Pour $f(x)=x^3+3x^2-9x+2$, on a
$$f'(x)=3x^2+6x-9=3(x^2+2x-3)=3(x+3)(x-1).$$

**Étape 2 — Déterminer les intervalles de croissance.**
Le trinôme est du signe de $3>0$ à l'extérieur des racines $-3$ et $1$, et négatif entre elles. Donc $f'(x)\ge 0$ sur $]-\infty\,;\,-3]$ et sur $[1\,;\,+\infty[$ : $f$ y est croissante. Par identification, $a=-3$ et $b=1$.

**Étape 3 — Calculer la somme.**
On a bien $a<b$ et
$$a+b=-3+1=-2.$$
Vérification : $f'(-4)=48-24-9=15>0$, $f'(0)=-9<0$ et $f'(2)=12+12-9=15>0$.

> **Conclusion.** On obtient $a+b=\boxed{-2}$.`,
    r`**Étape 1 — Analyser A.**
A est vraie : c'est exactement la réciproque partielle du théorème fondamental. Si $f$ est dérivable et croissante sur $I$, alors $f'(x)\ge 0$ pour tout $x\in I$.

**Étape 2 — Analyser B.**
B est fausse : la stricte croissance ne donne que $f'(x)\ge 0$. Par exemple, $f(x)=x^3$ est strictement croissante sur $\mathbb{R}$ et pourtant $f'(0)=0$.

**Étape 3 — Analyser C et D.**
C est vraie : $f'(x)=-\dfrac{1}{x^2}<0$ sur chacun des intervalles $]-\infty\,;\,0[$ et $]0\,;\,+\infty[$, donc $f$ y est strictement décroissante.
D est fausse : sur la réunion, on a $-1<1$ mais $f(-1)=-1<1=f(1)$, ce qui contredit la décroissance.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Si $f$ est dérivable et croissante sur un intervalle $I$, alors $f'(x)\ge 0$ pour tout $x\in I$. » et la proposition C : « La fonction $x\mapsto \dfrac{1}{x}$ est strictement décroissante sur chacun des intervalles $]-\infty\,;\,0[$ et $]0\,;\,+\infty[$. ».`,
    r`**Étape 1 — Calculer $f'(x)$.**
Pour $f(x)=x^3-3x^2+ax+1$, on a
$$f'(x)=3x^2-6x+a.$$

**Étape 2 — Traduire la croissance sur $[2\,;\,+\infty[$.**
D'après le théorème fondamental et sa réciproque partielle, $f$ est croissante sur $[2\,;\,+\infty[$ si et seulement si $f'(x)\ge 0$ pour tout $x\ge 2$. Posons $g(x)=3x^2-6x+a$. Sa dérivée $g'(x)=6x-6$ est strictement positive pour $x\ge 2$, donc $g$ est croissante sur $[2\,;\,+\infty[$ et son minimum y est atteint en $x=2$.

**Étape 3 — Résoudre et vérifier.**
On a $g(2)=3\times 4-6\times 2+a=12-12+a=a$. La condition $g(x)\ge 0$ pour tout $x\ge 2$ équivaut donc à $a\ge 0$. La plus petite valeur de $a$ est $0$. Pour $a=0$, $f'(x)=3x^2-6x=3x(x-2)\ge 0$ sur $[2\,;\,+\infty[$, ce qui confirme que $f$ est croissante sur cet intervalle.

> **Conclusion.** La plus petite valeur cherchée est $a=\boxed{0}$.`,
    r`**Étape 1 — Analyser la proposition D.**
D est la réciproque partielle : si $f$ est dérivable et croissante sur $I$, alors $f'(x)\ge 0$ pour tout $x\in I$. C'est la proposition D qui est vraie.

**Étape 2 — Écarter A.**
A est fausse : la stricte croissance n'impose pas une dérivée strictement positive partout. La fonction $f(x)=x^3$ est strictement croissante sur $\mathbb{R}$ et $f'(0)=0$.

**Étape 3 — Écarter B et C.**
B est fausse : $f'(x)\ge 0$ sur $I$ donne seulement que $f$ est croissante au sens large ; la fonction constante $f(x)=2$ vérifie $f'=0\ge 0$ et n'est pas strictement croissante. C est fausse : $f'(x)\ge 0$ ne force pas $f$ à être constante, comme le montre $f(x)=x$.

> **Conclusion.** La bonne réponse est la proposition D : « Si $f$ est croissante sur $I$, alors $f'(x)\ge 0$ pour tout $x\in I$. ».`,
    r`**Étape 1 — Analyser A et B.**
A est vraie : c'est le premier point du théorème fondamental, si $f'(x)\ge 0$ sur $I$, alors $f$ est croissante sur $I$.
B est vraie : c'est la réciproque partielle, si $f$ est dérivable et croissante sur $I$, alors $f'(x)\ge 0$ sur $I$.

**Étape 2 — Analyser C.**
C est fausse : la réciproque partielle donne $f'(x)\le 0$ pour une fonction décroissante, et non $f'(x)<0$. Par exemple, $f(x)=-x^3$ est strictement décroissante sur $\mathbb{R}$ et pourtant $f'(0)=0$.

**Étape 3 — Analyser D.**
D est fausse : la fonction $f(x)=\dfrac{1}{x}$ vérifie $f'(x)=-\dfrac{1}{x^2}\le 0$ sur $]-\infty\,;\,0[$ et sur $]0\,;\,+\infty[$, mais elle n'est pas décroissante sur la réunion puisque $f(-1)=-1<1=f(1)$.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Si $f$ est dérivable sur $I$ et si $f'(x)\ge 0$ sur $I$, alors $f$ est croissante sur $I$. » et la proposition B : « Si $f$ est dérivable et croissante sur $I$, alors $f'(x)\ge 0$ sur $I$. ».`,
    r`**Étape 1 — Calculer et factoriser $f'(x)$.**
Pour $f(x)=x^3-3x^2+2$, on a
$$f'(x)=3x^2-6x=3x(x-2).$$

**Étape 2 — Déterminer l'intervalle de décroissance.**
Le produit $3x(x-2)$ est négatif ou nul pour $x\in[0\,;\,2]$ et positif à l'extérieur. Ainsi $f$ est décroissante sur $[0\,;\,2]$, donc $\alpha=0$ et $\beta=2$.

**Étape 3 — Calculer la différence demandée.**
On a $f(0)=2$ et
$$f(2)=2^3-3\times 2^2+2=8-12+2=-2.$$
Donc
$$f(\beta)-f(\alpha)=f(2)-f(0)=-2-2=-4.$$

> **Conclusion.** On obtient $f(\beta)-f(\alpha)=\boxed{-4}$.`,
    r`**Étape 1 — Dériver terme à terme.**
Pour $f(x)=-2x^3+5x^2-3x+4$, la dérivée de $-2x^3$ est $-6x^2$, celle de $5x^2$ est $10x$, celle de $-3x$ est $-3$, et celle de la constante $4$ est $0$.

**Étape 2 — Écrire le résultat.**
On obtient
$$f'(x)=-6x^2+10x-3.$$

**Étape 3 — Vérifier.**
En $x=1$, la formule donne $f'(1)=-6+10-3=1$. On peut aussi vérifier le signe de $f'$ : le discriminant vaut $\Delta=10^2-4\times(-6)\times(-3)=100-72=28>0$, donc $f'$ s'annule en deux points et change de signe : $f$ n'est pas monotone sur $\mathbb{R}$, ce qui est cohérent avec une dérivée qui n'est pas de signe constant.

> **Conclusion.** L'expression cherchée est $\boxed{-6x^2+10x-3}$.`,
  ],
  "1re-etude-fonctions-p2-s0": [
    r`**Étape 1 — Rappeler la définition.**
$f(a)$ est un maximum local de $f$ en $a$ s'il existe un intervalle ouvert $J$ contenant $a$ tel que $f(x) \le f(a)$ pour tout $x \in J \cap I$. L'inégalité ne porte que sur les points proches de $a$, pas sur tout $I$.

**Étape 2 — Analyser les propositions.**
A est exactement la définition. B correspond à un maximum global sur $I$. C renverse l'inégalité : c'est la définition d'un minimum local. D n'a aucun rapport avec la définition : rien n'oblige $f(a)$ à être nul.

**Étape 3 — Conclure.**
La seule proposition correcte est A.

> **Conclusion.** La bonne réponse est la proposition A : « il existe un intervalle ouvert $J$ contenant $a$ tel que $f(x) \le f(a)$ pour tout $x \in J \cap I$ ».`,
    r`**Étape 1 — Utiliser la croissance de $f$.**
Sur $[-2\,;\,0]$, $f$ croît de $f(-2)=1$ à $f(0)=5$. Sur $[0\,;\,2]$, elle décroît de $5$ à $f(2)=2$. Sur $[2\,;\,4]$, elle croît de $2$ à $f(4)=3$.

**Étape 2 — Comparer les valeurs candidates.**
Le maximum global est le plus grand nombre parmi les valeurs aux bornes des intervalles de monotonie : $1$, $5$, $2$ et $3$. Le plus grand est $5$.

**Étape 3 — Interpréter.**
La valeur $5$ est atteinte en $x=0$, et pour tout $x$ de $[-2\,;\,4]$, on a $f(x) \le 5$ puisque $f$ augmente jusqu'à $5$ puis ne fait que descendre avant de remonter jusqu'à $3$.

> **Conclusion.** Le maximum global de $f$ sur $[-2\,;\,4]$ est $\boxed{5}$.`,
    r`**Étape 1 — Exploiter le caractère global.**
Soit $a$ un point intérieur à $I$ où $f$ atteint un extremum global. Supposons par exemple qu'il s'agisse d'un maximum global : pour tout $x \in I$, $f(x) \le f(a)$.

**Étape 2 — Restreindre à un voisinage de $a$.**
Comme $a$ est intérieur à $I$, il existe un intervalle ouvert $J$ contenant $a$ et contenu dans $I$. Pour tout $x \in J$, on a $x \in I$, donc $f(x) \le f(a)$. Ainsi $f(x) \le f(a)$ pour tout $x \in J \cap I$ : $f(a)$ est un maximum local.

**Étape 3 — Adapter au minimum.**
Le raisonnement est identique si $f(a)$ est un minimum global, en remplaçant $f(x) \le f(a)$ par $f(x) \ge f(a)$.

> **Conclusion.** La réponse est « oui » : un extremum global atteint à l'intérieur de $I$ est aussi un extremum local.`,
    r`**Étape 1 — Distinguer valeur et abscisse.**
Un extremum est une valeur prise par la fonction, c'est-à-dire un nombre de la forme $f(a)$. Le réel $a$ est l'abscisse en laquelle cet extremum est atteint.

**Étape 2 — Éliminer les distracteurs.**
A décrit l'abscisse $a$, pas la valeur de l'extremum. C est absurde : un extremum n'est pas forcément nul, par exemple le minimum de $x^2+1$ vaut $1$. D décrit un point de la courbe, de coordonnées $(a\,;\,f(a))$ : c'est un point, pas la valeur de l'extremum.

**Étape 3 — Conclure.**
Un extremum est bien une valeur de la fonction.

> **Conclusion.** La bonne réponse est la proposition B : « une valeur de $f$ ».`,
    r`**Étape 1 — Reconnaître la forme canonique.**
On a $f(x) = (x-3)^2 - 4$. Pour tout réel $x$, le carré $(x-3)^2$ est positif ou nul.

**Étape 2 — En déduire un minorant.**
Ainsi $f(x) = (x-3)^2 - 4 \ge -4$ pour tout réel $x$. La valeur $-4$ est donc un minorant de $f$ sur $\mathbb{R}$.

**Étape 3 — Montrer que le minorant est atteint.**
Pour $x = 3$, on a $f(3) = (3-3)^2 - 4 = -4$. La valeur $-4$ est donc atteinte : c'est le minimum global de $f$ sur $\mathbb{R}$.

> **Conclusion.** Le minimum global de $f$ sur $\mathbb{R}$ est $\boxed{-4}$.`,
    r`**Étape 1 — Suivre les variations de $f$.**
Sur $[0\,;\,2]$, $f$ croît de $f(0)=2$ à $f(2)=6$. Sur $[2\,;\,4]$, elle décroît de $6$ à $f(4)=1$. Sur $[4\,;\,5]$, elle croît de $1$ à $f(5)=4$.

**Étape 2 — Déterminer le maximum global.**
Les valeurs maximales candidates sont $2$, $6$, $1$ et $4$ : la plus grande est $6$, atteinte en $x=2$. La proposition A est vraie.

**Étape 3 — Éliminer les autres propositions.**
B est fausse car $4 < 6$. C est fausse : le minimum global vaut $1$ et il est atteint en $x=4$, pas en $x=0$. D est fausse puisque $f$ atteint effectivement son minimum global $1$ en $x=4$.

> **Conclusion.** La bonne réponse est la proposition A : « le maximum global de $f$ sur $[0\,;\,5]$ est $6$, atteint en $x=2$ ».`,
    r`**Étape 1 — Étudier les variations de $f$.**
La fonction $f(x)=x^2$ est décroissante sur $[-1\,;\,0]$ et croissante sur $[0\,;\,2]$. Le maximum global sur $[-1\,;\,2]$ est donc atteint à l'une des bornes de l'intervalle.

**Étape 2 — Calculer les valeurs aux bornes.**
On a $f(-1) = (-1)^2 = 1$ et $f(2) = 2^2 = 4$. Comme $4 > 1$, le maximum global vaut $4$.

**Étape 3 — Vérifier.**
Pour tout $x \in [-1\,;\,2]$, on a $-1 \le x \le 2$, donc $x^2 \le 4$ (le carré est croissant sur les réels positifs et $|x| \le 2$). Le maximum est bien atteint en $x=2$.

> **Conclusion.** Le maximum global de $f$ sur $[-1\,;\,2]$ est $\boxed{4}$.`,
    r`**Étape 1 — Vérifier la proposition A.**
Si $f$ atteint son maximum global en $a$ intérieur à $I$, alors $f(x) \le f(a)$ pour tout $x \in I$, donc en particulier pour tout $x$ d'un intervalle ouvert $J$ contenant $a$ et contenu dans $I$. C'est la définition d'un maximum local : A est vraie.

**Étape 2 — Réfuter B.**
Un maximum local n'est le plus grand que près de $a$. Par exemple $f(x)=x^3-3x$ admet un maximum local $2$ en $-1$, mais $f(3)=20>2$ : ce maximum local n'est pas global. B est fausse.

**Étape 3 — Vérifier C et D.**
C est vraie : $f(x)=x$ sur $[0\,;\,1]$ atteint son maximum global $1$ en la borne $x=1$. D est vraie : $f(x)=x^4-2x^2$ admet deux minima locaux égaux à $-1$, atteints en $x=-1$ et $x=1$.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Tout extremum global atteint en un point intérieur à $I$ est un extremum local. », la proposition C : « Un extremum global sur $[a\,;\,b]$ peut être atteint en une borne de l'intervalle. » et la proposition D : « Une fonction peut admettre plusieurs maxima locaux ayant la même valeur. ».`,
    r`**Étape 1 — Mettre sous forme canonique.**
On a $f(x) = -x^2 + 4x = -(x^2 - 4x) = -(x-2)^2 + 4$. La fonction admet donc un maximum global $4$ en $x=2$, mais on cherche le minimum sur $[0\,;\,5]$.

**Étape 2 — Étudier les variations sur $[0\,;\,5]$.**
$f$ est croissante sur $[0\,;\,2]$, décroissante sur $[2\,;\,5]$. Le minimum global est donc atteint à l'une des bornes : $f(0)=0$ et $f(5) = -25+20 = -5$.

**Étape 3 — Conclure.**
Comme $-5 < 0$, le minimum global de $f$ sur $[0\,;\,5]$ est $-5$, atteint en $x=5$.

> **Conclusion.** Le minimum global de $f$ sur $[0\,;\,5]$ est $\boxed{-5}$.`,
    r`**Étape 1 — Utiliser la forme canonique.**
On a $f(x) = x^2 + 4x + 7 = (x+2)^2 - 4 + 7 = (x+2)^2 + 3$. Pour tout réel $x$, $(x+2)^2 \ge 0$, donc $f(x) \ge 3$.

**Étape 2 — Identifier le cas d'égalité.**
L'égalité $f(x) = 3$ équivaut à $(x+2)^2 = 0$, c'est-à-dire $x = -2$. Le minimum global de $f$ sur $\mathbb{R}$ vaut donc $3$ et il est atteint en $x=-2$.

**Étape 3 — Vérifier.**
Pour $x=-2$ : $f(-2) = 4 - 8 + 7 = 3$. Pour $x=0$ : $f(0)=7>3$. Le point trouvé donne bien la plus petite valeur.

> **Conclusion.** Le minimum global de $f$ est atteint en $x = \boxed{-2}$.`,
    r`**Étape 1 — Étudier le signe de la dérivée.**
On a $f'(x) = 3x^2 - 3 = 3(x-1)(x+1)$. Ce produit est positif sur $]-\infty\,;\,-1[$, négatif sur $]-1\,;\,1[$ et positif sur $]1\,;\,+\infty[$.

**Étape 2 — Identifier le maximum local.**
En $x=-1$, $f'$ s'annule en passant de $+$ à $-$ : $f$ admet donc un maximum local en $-1$. Sa valeur est
$$f(-1) = (-1)^3 - 3 \times (-1) + 2 = -1 + 3 + 2 = 4.$$

**Étape 3 — Éliminer les distracteurs.**
Le minimum local est atteint en $x=1$ avec $f(1) = 1-3+2 = 0$ (proposition B). La valeur $2$ est $f(0)$ (proposition C). La valeur $-4$ vient d'une erreur de signe dans le calcul de $f(-1)$ (proposition D).

> **Conclusion.** La bonne réponse est la proposition A : « $4$ ».`,
    r`**Étape 1 — Dresser le tableau de variations.**
Avec $f'(x) = 3(x-1)(x+1)$, $f$ est croissante sur $[-2\,;\,-1]$, décroissante sur $[-1\,;\,1]$ et croissante sur $[1\,;\,2]$.

**Étape 2 — Calculer les valeurs aux points clés.**
$f(-2) = -8 + 6 + 2 = 0$ ; $f(-1) = 4$ ; $f(1) = 1 - 3 + 2 = 0$ ; $f(2) = 8 - 6 + 2 = 4$.

**Étape 3 — Comparer.**
Les valeurs candidates pour le minimum sont $0$, $4$, $0$ et $4$. La plus petite est $0$, atteinte en $x=-2$ (borne de l'intervalle) et en $x=1$. Le minimum global sur $[-2\,;\,2]$ est donc $0$.

> **Conclusion.** Le minimum global de $f$ sur $[-2\,;\,2]$ est $\boxed{0}$.`,
    r`**Étape 1 — Étudier les variations sur $\mathbb{R}$.**
On a $f'(x) = 3x^2 - 3 = 3(x-1)(x+1)$. $f'$ est positif sur $]-\infty\,;\,-1[$, négatif sur $]-1\,;\,1[$ et positif sur $]1\,;\,+\infty[$ : $f$ croît, décroît, puis croît.

**Étape 2 — Vérifier A et B.**
En $-1$, $f'$ passe de $+$ à $-$ : maximum local, de valeur $f(-1) = -1 + 3 + 2 = 4$. A est vraie. En $1$, $f'$ passe de $-$ à $+$ : minimum local, de valeur $f(1) = 1 - 3 + 2 = 0$. B est vraie.

**Étape 3 — Réfuter C et D.**
Quand $x \to +\infty$, $f(x) \to +\infty$ : par exemple $f(3) = 27 - 9 + 2 = 20 > 4$, donc $f$ n'a pas de maximum global sur $\mathbb{R}$. C est fausse. Quand $x \to -\infty$, $f(x) \to -\infty$ : par exemple $f(-3) = -27 + 9 + 2 = -16 < 0$, donc $f$ n'a pas de minimum global. D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $f$ admet un maximum local en $x=-1$, égal à $4$. » et la proposition B : « $f$ admet un minimum local en $x=1$, égal à $0$. ».`,
    r`**Étape 1 — Étudier le signe de $f'(x)$.**
On a $f'(x) = 4x(x-1)(x+1)$. Le signe s'obtient par un tableau de signes :
- sur $]-\infty\,;\,-1[$, $f'(x) < 0$ ;
- sur $]-1\,;\,0[$, $f'(x) > 0$ ;
- sur $]0\,;\,1[$, $f'(x) < 0$ ;
- sur $]1\,;\,+\infty[$, $f'(x) > 0$.

**Étape 2 — Identifier les changements de signe.**
En $x=-1$, $f'$ passe de $-$ à $+$ : minimum local. En $x=0$, $f'$ passe de $+$ à $-$ : maximum local. En $x=1$, $f'$ passe de $-$ à $+$ : minimum local.

**Étape 3 — Conclure.**
Il y a donc trois points où $f$ admet un extremum local : $-1$, $0$ et $1$.

> **Conclusion.** Le nombre de points d'extremum local est $\boxed{3}$.`,
    r`**Étape 1 — Comparer $f(x)$ à $4$.**
Pour $x > 0$, on peut calculer
$$f(x) - 4 = x + \frac{4}{x} - 4 = \frac{x^2 - 4x + 4}{x} = \frac{(x-2)^2}{x}.$$

**Étape 2 — Étudier le signe.**
Le numérateur $(x-2)^2$ est positif ou nul et le dénominateur $x$ est strictement positif. Donc $f(x) - 4 \ge 0$, soit $f(x) \ge 4$ pour tout $x > 0$.

**Étape 3 — Vérifier que la borne est atteinte.**
On a $f(2) = 2 + \frac{4}{2} = 4$. La valeur $4$ est donc un minorant atteint : c'est le minimum global de $f$ sur $]0\,;\,+\infty[$.

> **Conclusion.** Le minimum global de $f$ sur $]0\,;\,+\infty[$ est $\boxed{4}$.`,
    r`**Étape 1 — Étudier le signe de la dérivée.**
$f'(x) = 3x^2 - 6x = 3x(x-2)$. Sur $[0\,;\,3]$, ce produit est négatif sur $]0\,;\,2[$ et positif sur $]2\,;\,3]$. Donc $f$ décroît sur $[0\,;\,2]$ puis croît sur $[2\,;\,3]$.

**Étape 2 — Calculer les valeurs utiles.**
$f(0) = 2$, $f(2) = 8 - 12 + 2 = -2$ et $f(3) = 27 - 27 + 2 = 2$.

**Étape 3 — Comparer.**
Le maximum global sur $[0\,;\,3]$ est le plus grand des valeurs $2$, $-2$ et $2$, soit $2$. Il est atteint aux deux bornes $x=0$ et $x=3$. La valeur $-2$ est le minimum global.

> **Conclusion.** La bonne réponse est la proposition C : « $2$ ».`,
    r`**Étape 1 — Mettre le trinôme sous forme canonique.**
On a
$$f(x) = x^2 - 2mx + 3 = (x-m)^2 - m^2 + 3 = (x-m)^2 + 3 - m^2.$$

**Étape 2 — Identifier le minimum global.**
Comme $(x-m)^2 \ge 0$, on a $f(x) \ge 3 - m^2$ pour tout réel $x$, avec égalité en $x=m$. Le minimum global de $f$ sur $\mathbb{R}$ est donc $3 - m^2$.

**Étape 3 — Résoudre l'équation.**
L'énoncé impose $3 - m^2 = -1$, donc $m^2 = 4$. Comme $m > 0$, on obtient $m = 2$. Vérification : $f(x) = x^2 - 4x + 3 = (x-2)^2 - 1$ a bien pour minimum $-1$.

> **Conclusion.** La valeur de $m$ est $\boxed{2}$.`,
    r`**Étape 1 — Vérifier A.**
Si $f$ admet un maximum global sur $I$ atteint en $a$ intérieur à $I$, alors $f(x) \le f(a)$ pour tout $x \in I$. En se restreignant à un intervalle ouvert $J$ contenant $a$ et contenu dans $I$, on obtient la définition d'un maximum local : A est vraie.

**Étape 2 — Réfuter B et D.**
B est fausse : $f(x) = x^3 - 3x$ a un maximum local $2$ en $-1$, mais $f(3) = 20 > 2$, donc pas de maximum global sur $\mathbb{R}$. D est fausse : si $M = f(a)$ est le maximum global sur $I$ et si $b \in I$, alors $f(b) \le M$ ; aucun maximum local ne peut dépasser $M$.

**Étape 3 — Vérifier C.**
C est vraie : $f(x)=x$ sur $[0\,;\,1]$ atteint son minimum global $0$ en la borne $x=0$ et son maximum global $1$ en $x=1$.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Si $f$ admet un maximum global sur $I$ atteint en un point $a$ intérieur à $I$, alors $f$ admet un maximum local en $a$. » et la proposition C : « Un extremum global peut être atteint en une borne de l'intervalle. ».`,
    r`**Étape 1 — Étudier les variations de $f$.**
Sur $]0\,;\,+\infty[$, $f'(x) = 1 - \frac{1}{x^2} = \frac{x^2-1}{x^2} = \frac{(x-1)(x+1)}{x^2}$. Sur $[\frac{1}{2}\,;\,2]$, $f'$ est négatif sur $[\frac{1}{2}\,;\,1[$ et positif sur $]1\,;\,2]$. Ainsi $f$ décroît de $f(\frac{1}{2})$ à $f(1)$, puis croît jusqu'à $f(2)$.

**Étape 2 — Calculer les valeurs remarquables.**
$f(\frac{1}{2}) = \frac{1}{2} + 2 = \frac{5}{2}$, $f(1) = 1 + 1 = 2$ et $f(2) = 2 + \frac{1}{2} = \frac{5}{2}$.

**Étape 3 — Conclure.**
Le minimum global est $2$, atteint en $x=1$. Le maximum global est $\frac{5}{2}$, atteint à la fois en $x=\frac{1}{2}$ et en $x=2$. La proposition B est donc vraie ; A, C et D sont fausses.

> **Conclusion.** La bonne réponse est la proposition B : « le maximum global est $\frac{5}{2}$, atteint en $x=\frac{1}{2}$ et en $x=2$ ».`,
    r`**Étape 1 — Exprimer l'aire en fonction d'un côté.**
Notons $x$ la longueur d'un côté, avec $0 < x < 10$. Le périmètre vaut $20$, donc la somme de deux côtés consécutifs est $10$ et l'autre côté mesure $10 - x$. L'aire est
$$A(x) = x(10-x) = 10x - x^2.$$

**Étape 2 — Mettre sous forme canonique.**
On a $A(x) = -(x^2 - 10x) = -(x-5)^2 + 25$. Comme $(x-5)^2 \ge 0$, on obtient $A(x) \le 25$ pour tout $x \in ]0\,;\,10[$.

**Étape 3 — Vérifier que le maximum est atteint.**
Pour $x = 5$, l'autre côté vaut aussi $5$ et $A(5) = 5 \times 5 = 25$. Le rectangle est donc un carré de côté $5$, d'aire $25$.

> **Conclusion.** La plus grande aire possible est $\boxed{25}$.`,
  ],
  "1re-etude-fonctions-p2-s1": [
    r`**Étape 1 — Énoncer le théorème.**
Si $f$ est dérivable sur un intervalle ouvert contenant $a$ et si $f$ admet un extremum local en $a$, alors $f'(a) = 0$. C'est une condition nécessaire : l'annulation de la dérivée est indispensable.

**Étape 2 — Éliminer les autres propositions.**
B est fausse : l'extremum est une valeur de $f$, pas nécessairement $0$ ; le minimum de $x^2+1$ vaut $1$ en $x=0$. C est fausse : le théorème impose $f'(a)=0$, pas $f'(a)>0$. D contredit directement le théorème.

**Étape 3 — Conclure.**
La proposition correcte est A.

> **Conclusion.** La bonne réponse est la proposition A : « $f'(a) = 0$ ».`,
    r`**Étape 1 — Calculer la dérivée.**
Pour tout réel $x$, la fonction $f(x) = x^2 - 4x$ est dérivable et $f'(x) = 2x - 4$.

**Étape 2 — Résoudre $f'(a)=0$.**
On a
$$f'(a) = 0 \iff 2a - 4 = 0 \iff 2a = 4 \iff a = 2.$$

**Étape 3 — Vérifier.**
On a bien $f'(2) = 2 \times 2 - 4 = 0$. De plus $f(x) = (x-2)^2 - 4$ admet un minimum global $-4$ en $x=2$, donc $a=2$ est bien le point d'extremum attendu. Pour $a=0$ par exemple, $f'(0)=-4 \ne 0$, ce qui exclut un extremum local en $0$.

> **Conclusion.** Le réel cherché est $\boxed{2}$.`,
    r`**Étape 1 — Énoncer la contraposée.**
Le théorème dit : si $f$ est dérivable sur un intervalle ouvert contenant $a$ et si $f$ admet un extremum local en $a$, alors $f'(a) = 0$. La contraposée est : si $f'(a) \ne 0$, alors $f$ n'admet pas d'extremum local en $a$.

**Étape 2 — Appliquer à l'hypothèse.**
Ici les hypothèses de dérivabilité sont vérifiées et $f'(a) \ne 0$. Si $f$ admettait un extremum local en $a$, le théorème imposerait $f'(a)=0$, ce qui contredit l'hypothèse. Par contraposée, $f$ ne peut donc pas admettre d'extremum local en $a$.

**Étape 3 — Illustrer et conclure.**
Par exemple, $f(x)=x^2$ vérifie $f'(1)=2 \ne 0$ et n'admet pas d'extremum local en $x=1$ (son minimum est atteint en $0$). Attention, la réciproque du théorème n'est pas vraie : $f'(a)=0$ ne garantit pas un extremum local. Ici la réponse est donc non : un extremum local en $a$ impose $f'(a)=0$.

> **Conclusion.** La réponse est « non » : si $f'(a) \ne 0$, alors $f$ n'admet pas d'extremum local en $a$.`,
    r`**Étape 1 — Dériver $f$.**
Pour tout réel $x$, $f'(x) = 3x^2 - 6$.

**Étape 2 — Remplacer $x$ par $2$.**
On obtient $f'(2) = 3 \times 2^2 - 6 = 3 \times 4 - 6 = 12 - 6 = 6$.

**Étape 3 — Éliminer les distracteurs.**
La valeur $0$ viendrait de $3x^2-6$ en $x=\sqrt{2}$ ; $12$ est le terme $3x^2$ seul, sans retrancher $6$ ; $18$ vient de $3 \times 2^2 + 6$ au lieu de $3 \times 2^2 - 6$.

> **Conclusion.** La bonne réponse est la proposition C : « $6$ ».`,
    r`**Étape 1 — Calculer la dérivée.**
Pour tout réel $x$, $f'(x) = 2x + 2$.

**Étape 2 — Résoudre l'équation.**
$$f'(a) = 0 \iff 2a + 2 = 0 \iff 2a = -2 \iff a = -1.$$

**Étape 3 — Vérifier.**
$f'(-1) = 2 \times (-1) + 2 = 0$. De plus $f(x) = (x+1)^2 + 2$ admet un minimum global $2$ en $x=-1$ : le réel $-1$ est bien l'abscisse de l'extremum. Pour tout réel $h$, $f(-1+h) - f(-1) = h^2 \ge 0$, ce qui confirme que $f$ ne descend pas plus bas au voisinage de $-1$.

> **Conclusion.** Le réel cherché est $\boxed{-1}$.`,
    r`**Étape 1 — Calculer la dérivée.**
Pour tout réel $x$, $f'(x) = 3x^2 - 12$.

**Étape 2 — Factoriser et résoudre.**
$f'(x) = 3(x^2 - 4) = 3(x-2)(x+2)$. Donc
$$f'(a) = 0 \iff a - 2 = 0 \ \text{ou}\ a + 2 = 0 \iff a = 2 \ \text{ou}\ a = -2.$$

**Étape 3 — Éliminer les distracteurs.**
L'ensemble des solutions est $\{-2\,;\,2\}$. $0$ annule $3x^2-12$ ? Non : $f'(0) = -12$. $\{-4\,;\,4\}$ vient de l'oubli du facteur $3$ ou d'une erreur dans $x^2=4$. $\{2\}$ oublie la solution négative.

> **Conclusion.** La bonne réponse est la proposition C : « $\{-2\,;\,2\}$ ».`,
    r`**Étape 1 — Calculer la dérivée.**
Pour tout réel $x$, $f'(x) = 3x^2 - 6x = 3x(x-2)$.

**Étape 2 — Résoudre $f'(a)=0$.**
Un produit est nul si et seulement si l'un de ses facteurs est nul :
$$f'(a) = 0 \iff a = 0 \ \text{ou}\ a = 2.$$

**Étape 3 — Faire la somme et vérifier.**
Les réels solutions sont $0$ et $2$, leur somme vaut $0 + 2 = 2$. On vérifie que $f'$ change de signe en ces deux points : $f$ admet un maximum local en $0$ et un minimum local en $2$, ce qui est cohérent avec la condition nécessaire.

> **Conclusion.** La somme des réels $a$ tels que $f'(a)=0$ est $\boxed{2}$.`,
    r`**Étape 1 — Vérifier A.**
C'est l'énoncé du théorème : si $f$ est dérivable sur un intervalle ouvert contenant $a$ et si $f$ admet un extremum local en $a$, alors $f'(a)=0$. A est vraie.

**Étape 2 — Réfuter B.**
La réciproque est fausse : pour $f(x)=x^3$, $f'(x)=3x^2$ et $f'(0)=0$, mais $f$ est strictement croissante sur $\mathbb{R}$ et n'admet pas d'extremum en $0$. B est fausse.

**Étape 3 — Vérifier C et réfuter D.**
C est la contraposée de A, donc vraie. D est fausse : un extremum est une valeur de $f$, pas nécessairement $0$ ; par exemple $f(x)=x^2+1$ a un minimum local $1$ en $0$.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Si $f$ admet un extremum local en $a$, alors $f'(a) = 0$. » et la proposition C : « Si $f'(a) \ne 0$, alors $f$ n'admet pas d'extremum local en $a$. ».`,
    r`**Étape 1 — Dériver sur $]0\,;\,+\infty[$.**
On a $f'(x) = 1 - \frac{1}{x^2}$ pour $x > 0$.

**Étape 2 — Résoudre $f'(a)=0$ avec $a>0$.**
$$1 - \frac{1}{a^2} = 0 \iff \frac{1}{a^2} = 1 \iff a^2 = 1.$$
Comme $a > 0$, on obtient $a = 1$.

**Étape 3 — Vérifier.**
$f'(1) = 1 - 1 = 0$. D'ailleurs $f(x) = x + \frac{1}{x} \ge 2$ pour $x>0$, avec égalité en $x=1$ : $f$ admet bien un minimum local en $a=1$.

> **Conclusion.** Le réel positif cherché est $\boxed{1}$.`,
    r`**Étape 1 — Calculer la dérivée.**
Pour tout réel $x$, $f'(x) = 3x^2 + 3 = 3(x^2 + 1)$.

**Étape 2 — Étudier le signe de $f'$.**
Pour tout réel $x$, $x^2 \ge 0$, donc $x^2 + 1 \ge 1 > 0$, et ainsi $f'(x) > 0$. En particulier $f'(x) \ne 0$ pour tout réel $x$.

**Étape 3 — Utiliser la contraposée.**
Si $f$ admettait un extremum local en un réel $a$, le théorème imposerait $f'(a) = 0$, ce qui est impossible. Donc $f$ n'admet aucun extremum local sur $\mathbb{R}$. Les propositions A, C supposent un extremum en $0$ et D est fausse car $f'(0)=3 \ne 0$.

> **Conclusion.** La bonne réponse est la proposition B : « $f$ n'admet aucun extremum local sur $\mathbb{R}$ ».`,
    r`**Étape 1 — Calculer la dérivée.**
Pour tout réel $x$, $f'(x) = 3x^2 + b$.

**Étape 2 — Appliquer la condition nécessaire.**
Si $f$ admet un extremum local en $x=2$, alors $f'(2) = 0$. Or $f'(2) = 3 \times 2^2 + b = 12 + b$. On en déduit
$$12 + b = 0 \iff b = -12.$$

**Étape 3 — Vérifier.**
Avec $b=-12$, $f(x)=x^3-12x$ et $f'(x)=3x^2-12=3(x-2)(x+2)$. En $x=2$, $f'$ passe de $-$ à $+$ : $f$ admet bien un minimum local en $2$.

> **Conclusion.** La valeur de $b$ est $\boxed{-12}$.`,
    r`**Étape 1 — Exploiter $f'(2)=5$.**
Comme $f$ est dérivable sur $\mathbb{R}$ et $f'(2) = 5 \ne 0$, la contraposée du théorème donne : $f$ n'admet pas d'extremum local en $2$.

**Étape 2 — Interpréter $f'(1)=0$.**
L'égalité $f'(1)=0$ est une condition nécessaire, pas suffisante : elle ne permet pas de conclure que $f$ admet un extremum local en $1$. L'exemple $f(x) = x^3$ montre que $f'(0)=0$ sans extremum en $0$. On peut seulement dire que c'est possible.

**Étape 3 — Éliminer les distracteurs.**
A est trop affirmatif, B est faux d'après l'étape 1, D est faux car on ne sait rien des autres points de $\mathbb{R}$. La proposition C est la seule correcte.

> **Conclusion.** La bonne réponse est la proposition C : « $f$ admet peut-être un extremum local en $1$, mais certainement pas en $2$ ».`,
    r`**Étape 1 — Calculer la dérivée.**
Sur $]0\,;\,+\infty[$, $f(x) = \frac{x}{2} + \frac{1}{x}$, donc
$$f'(x) = \frac{1}{2} - \frac{1}{x^2}.$$

**Étape 2 — Appliquer la condition nécessaire.**
Si $f$ admet un extremum local en $a > 0$, alors $f'(a) = 0$, c'est-à-dire
$$\frac{1}{2} - \frac{1}{a^2} = 0 \iff \frac{1}{a^2} = \frac{1}{2} \iff a^2 = 2.$$

**Étape 3 — Conclure.**
On obtient $a^2 = 2$. Comme $a>0$, $a = \sqrt{2}$ (qui est bien dans $]0\,;\,+\infty[$). La valeur demandée de $a^2$ est donc $2$.

> **Conclusion.** On a $a^2 = \boxed{2}$.`,
    r`**Étape 1 — Signe du quotient pour $h>0$.**
Si $f$ admet un maximum local en $a$, il existe un intervalle ouvert $J$ contenant $a$ tel que $f(a+h) \le f(a)$ pour $a+h \in J$. Pour $h>0$ assez petit, $f(a+h)-f(a) \le 0$ et $h>0$, donc le quotient est $\le 0$ : A est vraie.

**Étape 2 — Signe du quotient pour $h<0$.**
Pour $h<0$ assez petit, le numérateur reste $\le 0$ mais le dénominateur $h$ est négatif : le quotient du numérateur par un nombre négatif est positif, donc $\ge 0$. B est vraie.

**Étape 3 — Passage à la limite et proposition D.**
En $h \to 0^+$, le quotient tend vers $f'(a)$ et sa limite est $\le 0$ ; en $h \to 0^-$, elle est $\ge 0$. Donc $f'(a)=0$. C est vraie. D est fausse : l'inégalité $f(a+h) \le f(a)$ n'est pas imposée par la définition d'un extremum local. Seule l'inégalité pour $a+h$ dans un voisinage assez petit intervient.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Pour $h > 0$ assez petit, on a $\frac{f(a+h)-f(a)}{h} \le 0$. », la proposition B : « Pour $h < 0$ assez petit, on a $\frac{f(a+h)-f(a)}{h} \ge 0$. » et la proposition C : « En faisant tendre $h$ vers $0$ par valeurs positives on obtient $f'(a) \le 0$, et par valeurs négatives $f'(a) \ge 0$, donc $f'(a) = 0$. ».`,
    r`**Étape 1 — Traduire la condition nécessaire.**
Pour tout réel $x$, $f'(x) = 2x + b$. Si $f$ admet un extremum local en $x=-2$, alors
$$f'(-2) = 0 \iff 2 \times (-2) + b = 0 \iff b = 4.$$

**Étape 2 — Utiliser la valeur de $f$.**
Avec $b=4$, on a $f(x) = x^2 + 4x + c$. L'énoncé donne
$$f(-2) = 7 \iff (-2)^2 + 4 \times (-2) + c = 7 \iff 4 - 8 + c = 7 \iff c - 4 = 7 \iff c = 11.$$

**Étape 3 — Vérifier.**
$f(x) = x^2 + 4x + 11 = (x+2)^2 + 7$ admet bien un minimum local $7$ en $x=-2$, donc $f'(-2)=0$.

> **Conclusion.** La valeur de $c$ est $\boxed{11}$.`,
    r`**Étape 1 — Appliquer la condition nécessaire.**
Pour tout réel $x$, $f'(x) = 3x^2 - 3m$. Si $f$ admet un extremum local en $x=2$, alors
$$f'(2) = 0 \iff 3 \times 2^2 - 3m = 0 \iff 12 - 3m = 0 \iff m = 4.$$

**Étape 2 — Déterminer la nature de l'extremum avec $m=4$.**
On a alors $f(x)=x^3-12x+2$ et $f'(x)=3x^2-12=3(x-2)(x+2)$. Sur $]-2\,;\,2[$, $f'(x)<0$ ; sur $]2\,;\,+\infty[$, $f'(x)>0$. En $x=2$, $f'$ passe donc de $-$ à $+$ : $f$ admet un minimum local en $2$.

**Étape 3 — Éliminer les distracteurs.**
A est fausse car le signe de $f'$ donne un minimum, pas un maximum. C correspond à $m=-4$, qui ne vérifie pas $f'(2)=0$ (on aurait $f'(2)=24$). D vient d'une erreur dans $f'(x)$ : $m=12$ ne convient pas.

> **Conclusion.** La bonne réponse est la proposition B : « $m=4$ et $f$ admet un minimum local en $2$ ».`,
    r`**Étape 1 — Calculer la dérivée.**
Pour tout réel $x$, $f'(x) = 3x^2 + 2ax + b$.

**Étape 2 — Utiliser les deux extrema locaux.**
Si $f$ admet des extrema locaux en $x=1$ et $x=3$, la condition nécessaire donne $f'(1)=0$ et $f'(3)=0$. Ainsi $1$ et $3$ sont les deux racines du trinôme $3x^2+2ax+b$. Donc
$$f'(x) = 3(x-1)(x-3) = 3x^2 - 12x + 9.$$

**Étape 3 — Identifier $a$ et $b$.**
Par comparaison des coefficients : $2a = -12$, donc $a = -6$ ; et $b = 9$. Ainsi $a + b = -6 + 9 = 3$. Vérification : $f'(x)=3(x-1)(x-3)$ s'annule bien en changeant de signe en $1$ et en $3$.

> **Conclusion.** On a $a + b = \boxed{3}$.`,
    r`**Étape 1 — Vérifier A.**
Si $f$ admet un extremum local en $a$, le théorème donne $f'(a)=0$. Le nombre dérivé est le coefficient directeur de la tangente en $a$ : la tangente est donc horizontale. A est vraie.

**Étape 2 — Vérifier B et réfuter C.**
B est vraie : $f'(a)=0$ signifie que la tangente est horizontale, mais cela ne suffit pas à garantir un extremum local (penser à $f(x)=x^3$ en $0$). C affirme la réciproque et est donc fausse.

**Étape 3 — Vérifier D.**
Si $f'(a) \ne 0$, le coefficient directeur de la tangente n'est pas nul : elle n'est pas horizontale. Et par contraposée du théorème, $f$ n'admet pas d'extremum local en $a$. D est vraie.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Si $f$ admet un extremum local en $a$, alors la tangente à la courbe de $f$ en $a$ est horizontale. », la proposition B : « Si $f'(a) = 0$, la tangente en $a$ est horizontale, mais $f$ n'admet pas forcément d'extremum local en $a$. » et la proposition D : « Si $f'(a) \ne 0$, la tangente en $a$ n'est pas horizontale et $f$ n'admet pas d'extremum local en $a$. ».`,
    r`**Étape 1 — Calculer la dérivée.**
Sur $]0\,;\,+\infty[$, $f(x) = x + \frac{3}{x}$, donc
$$f'(x) = 1 - \frac{3}{x^2}.$$

**Étape 2 — Appliquer la condition nécessaire.**
Si $f$ admet un extremum local en $a > 0$, alors $f'(a)=0$, soit
$$1 - \frac{3}{a^2} = 0 \iff \frac{3}{a^2} = 1 \iff a^2 = 3.$$

**Étape 3 — Conclure.**
Comme $a>0$, on a $a = \sqrt{3}$ ; la valeur demandée de $a^2$ est $3$. Pour cette valeur, $f(a) = \sqrt{3} + \frac{3}{\sqrt{3}} = 2\sqrt{3}$, minimum global de $f$ sur $]0\,;\,+\infty[$.

> **Conclusion.** On a $a^2 = \boxed{3}$.`,
    r`**Étape 1 — Calculer et factoriser la dérivée.**
Pour tout réel $x$,
$$f'(x) = 3x^2 + 6x - 9 = 3(x^2 + 2x - 3) = 3(x-1)(x+3).$$

**Étape 2 — Étudier le signe et identifier les extrema.**
Le trinôme $3(x-1)(x+3)$ est positif sur $]-\infty\,;\,-3[$, négatif sur $]-3\,;\,1[$ et positif sur $]1\,;\,+\infty[$. Ainsi $f$ croît, décroît, puis croît : $f'$ passe de $+$ à $-$ en $-3$ (maximum local) et de $-$ à $+$ en $1$ (minimum local).

**Étape 3 — Calculer les valeurs.**
$f(-3) = -27 + 27 + 27 = 27$ et $f(1) = 1 + 3 - 9 = -5$. Le maximum local vaut $27$ en $-3$, le minimum local vaut $-5$ en $1$. Les autres propositions échangent les rôles ou se trompent de points.

> **Conclusion.** La bonne réponse est la proposition A : « maximum local en $-3$ (valeur $27$) et minimum local en $1$ (valeur $-5$) ».`,
  ],
  "1re-etude-fonctions-p2-s2": [
    r`**Étape 1 — Énoncer le théorème.**
Si $f$ est dérivable sur un intervalle ouvert contenant $a$, si $f'(a)=0$ et si $f'$ change de signe en $a$, alors $f$ admet un extremum local en $a$. Le signe de $f'$ avant et après $a$ donne la nature de cet extremum.

**Étape 2 — Justifier la règle du signe.**
Si $f'$ passe de $+$ à $-$ en $a$, alors $f$ croît avant $a$ et décroît après : $f(a)$ est plus grand que les valeurs voisines, c'est un maximum local. Si $f'$ passe de $-$ à $+$, $f$ décroît puis croît : c'est un minimum local.

**Étape 3 — Éliminer les distracteurs.**
B et C inversent la correspondance entre le sens du changement de signe et la nature de l'extremum. D est fausse car toutes les situations de changement de signe ne donnent pas un maximum.

> **Conclusion.** La bonne réponse est la proposition A : « si $f'$ passe de $+$ à $-$ en $a$, $f$ admet un maximum local en $a$ ».`,
    r`**Étape 1 — Interpréter le signe de $f'$.**
Pour $x < a$ assez proche de $a$, $f'(x) > 0$ : la fonction $f$ est croissante sur un intervalle à gauche de $a$. Pour $x > a$ assez proche, $f'(x) < 0$ : $f$ est décroissante sur un intervalle à droite de $a$.

**Étape 2 — Comparer $f(x)$ à $f(a)$.**
Ainsi $f$ monte jusqu'à $f(a)$ puis redescend : pour tout $x$ assez proche de $a$, on a $f(x) \le f(a)$. C'est exactement la définition d'un maximum local.

**Étape 3 — Éliminer les distracteurs.**
A décrirait le cas où $f'$ passe de $-$ à $+$. B est faux puisque $f$ change bien de sens. D est faux : le changement de signe suffit à conclure.

> **Conclusion.** La bonne réponse est la proposition C : « un maximum local ».`,
    r`**Étape 1 — Énoncer la règle du signe.**
Si $f'$ s'annule en $a$ en changeant de signe, deux cas se présentent : $+$ puis $-$ donne un maximum local, $-$ puis $+$ donne un minimum local.

**Étape 2 — Appliquer au cas étudié.**
Ici $f'$ passe de $-$ à $+$ en $a$ : $f$ est décroissante avant $a$ et croissante après $a$. Donc $f$ descend jusqu'à $f(a)$ puis remonte : au voisinage de $a$, $f(x) \ge f(a)$.

**Étape 3 — Conclure.**
$f(a)$ est donc un minimum local de $f$ en $a$. Le mot attendu est « minimum ».

> **Conclusion.** La réponse est « minimum » : $f$ admet un minimum local en $a$.`,
    r`**Étape 1 — Vérifier le changement de signe.**
On a $f'(x) = 2x - 6 = 2(x-3)$. Pour $x < 3$, $f'(x) < 0$ ; pour $x > 3$, $f'(x) > 0$. En $x=3$, $f'$ passe bien de $-$ à $+$ : $f$ admet un minimum local en $3$.

**Étape 2 — Calculer la valeur de l'extremum.**
On remplace $x$ par $3$ dans $f(x) = x^2 - 6x + 1$ :
$$f(3) = 3^2 - 6 \times 3 + 1 = 9 - 18 + 1 = -8.$$

**Étape 3 — Vérifier.**
On a $f(x) = (x-3)^2 - 8 \ge -8$, avec égalité seulement en $x=3$. Le minimum global vaut donc $-8$, ce qui confirme le résultat.

> **Conclusion.** La valeur du minimum local est $\boxed{-8}$.`,
    r`**Étape 1 — Vérifier le changement de signe.**
$f'(x) = -2x + 4 = -2(x-2)$. Pour $x < 2$, $f'(x) > 0$ ; pour $x > 2$, $f'(x) < 0$. En $x=2$, $f'$ passe de $+$ à $-$ : $f$ admet un maximum local en $2$.

**Étape 2 — Calculer la valeur du maximum.**
$$f(2) = -2^2 + 4 \times 2 + 5 = -4 + 8 + 5 = 9.$$

**Étape 3 — Vérifier.**
On a $f(x) = -(x-2)^2 + 9 \le 9$ pour tout réel $x$, avec égalité en $x=2$. Le maximum est donc bien $9$, atteint en $2$.

> **Conclusion.** La valeur du maximum local est $\boxed{9}$.`,
    r`**Étape 1 — Étudier le signe de $f'(x) = (x-1)(x-3)$.**
Le produit de deux facteurs est nul en $1$ et $3$. Il est positif sur $]-\infty\,;\,1[$, négatif sur $]1\,;\,3[$ et positif sur $]3\,;\,+\infty[$.

**Étape 2 — Déterminer la nature des extrema.**
En $x=1$, $f'$ passe de $+$ à $-$ : $f$ admet un maximum local en $1$. En $x=3$, $f'$ passe de $-$ à $+$ : $f$ admet un minimum local en $3$.

**Étape 3 — Éliminer les distracteurs.**
B échange les deux points ; C fait de $3$ un maximum alors que le signe $-$ puis $+$ donne un minimum ; D est faux puisque $f'$ change bien de signe en $1$ et en $3$.

> **Conclusion.** La bonne réponse est la proposition A : « $f$ admet un maximum local en $1$ et un minimum local en $3$ ».`,
    r`**Étape 1 — Étudier le signe de $f'$.**
On a $f'(x) = 3x(x-2)$. Le produit s'annule en $0$ et $2$, est positif sur $]-\infty\,;\,0[$, négatif sur $]0\,;\,2[$ et positif sur $]2\,;\,+\infty[$.

**Étape 2 — Identifier le minimum local.**
En $x=2$, $f'$ passe de $-$ à $+$ : $f$ admet un minimum local en $2$. Sa valeur est
$$f(2) = 2^3 - 3 \times 2^2 + 1 = 8 - 12 + 1 = -3.$$

**Étape 3 — Vérifier.**
En $x=0$, $f'$ passe de $+$ à $-$ : c'est un maximum local, de valeur $f(0)=1$. Le minimum local est bien celui atteint en $2$.

> **Conclusion.** La valeur du minimum local est $\boxed{-3}$.`,
    r`**Étape 1 — Vérifier A et B.**
A et B sont exactement le théorème de la condition suffisante : si $f'$ s'annule en $a$ en changeant de signe, alors $f$ admet un extremum local en $a$ ; $+$ puis $-$ donne un maximum local, $-$ puis $+$ donne un minimum local. A et B sont vraies.

**Étape 2 — Réfuter C.**
Pour $f(x)=x^3$, $f'(x)=3x^2$ s'annule en $0$ sans changer de signe ($f' \ge 0$ des deux côtés). Or $f$ est strictement croissante et n'admet pas d'extremum local en $0$. C est fausse.

**Étape 3 — Vérifier D.**
D est le théorème de la condition nécessaire : un minimum local en $a$, pour une fonction dérivable au voisinage de $a$, impose $f'(a)=0$. D est vraie.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Si $f'$ s'annule en $a$ en passant de $+$ à $-$, alors $f$ admet un maximum local en $a$. », la proposition B : « Si $f'$ s'annule en $a$ en passant de $-$ à $+$, alors $f$ admet un minimum local en $a$. » et la proposition D : « Si $f$ admet un minimum local en $a$ et si $f$ est dérivable sur un intervalle ouvert contenant $a$, alors $f'(a)=0$. ».`,
    r`**Étape 1 — Étudier le signe de $f'$.**
$f'(x) = 3(x-2)(x+2)$ s'annule en $-2$ et $2$. Il est positif sur $]-\infty\,;\,-2[$, négatif sur $]-2\,;\,2[$ et positif sur $]2\,;\,+\infty[$.

**Étape 2 — Identifier le maximum local.**
En $x=-2$, $f'$ passe de $+$ à $-$ : $f$ admet un maximum local en $-2$. Sa valeur est
$$f(-2) = (-2)^3 - 12 \times (-2) = -8 + 24 = 16.$$

**Étape 3 — Vérifier.**
En $x=2$, $f'$ passe de $-$ à $+$ : c'est un minimum local, de valeur $f(2)=8-24=-16$. Le maximum local est bien $16$.

> **Conclusion.** La valeur du maximum local est $\boxed{16}$.`,
    r`**Étape 1 — Lire le signe de $f'$ autour de $0$.**
Sur $]-\infty\,;\,0[$, $f'(x) < 0$ ; sur $]0\,;\,2[$, $f'(x) > 0$. En $x=0$, $f'$ passe donc de $-$ à $+$ : $f$ admet un minimum local en $0$.

**Étape 2 — Lire le signe de $f'$ autour de $2$.**
Sur $]0\,;\,2[$, $f'(x) > 0$ ; sur $]2\,;\,+\infty[$, $f'(x) < 0$. En $x=2$, $f'$ passe de $+$ à $-$ : $f$ admet un maximum local en $2$.

**Étape 3 — Éliminer les distracteurs.**
A échange les rôles de $0$ et $2$. C et D attribuent la même nature aux deux points, ce qui contredit le changement de signe observé.

> **Conclusion.** La bonne réponse est la proposition B : « $f$ admet un minimum local en $0$ et un maximum local en $2$ ».`,
    r`**Étape 1 — Étudier le signe de $f'$.**
$f'(x) = 3(x-3)(x+1)$ s'annule en $3$ et $-1$. Il est positif sur $]-\infty\,;\,-1[$, négatif sur $]-1\,;\,3[$ et positif sur $]3\,;\,+\infty[$.

**Étape 2 — Identifier le minimum local.**
En $x=3$, $f'$ passe de $-$ à $+$ : $f$ admet un minimum local en $3$. Sa valeur est
$$f(3) = 3^3 - 3 \times 3^2 - 9 \times 3 + 1 = 27 - 27 - 27 + 1 = -26.$$

**Étape 3 — Vérifier.**
En $x=-1$, $f'$ passe de $+$ à $-$ : maximum local, de valeur $f(-1) = -1 - 3 + 9 + 1 = 6$. Le minimum local est bien $-26$.

> **Conclusion.** La valeur du minimum local est $\boxed{-26}$.`,
    r`**Étape 1 — Étudier le signe de $f'$.**
On a $f'(x) = (x-1)^2 \ge 0$ pour tout réel $x$. Cette expression s'annule en $x=1$, mais elle est positive à gauche comme à droite de $1$ : elle ne change pas de signe.

**Étape 2 — En déduire le sens de variation.**
Comme $f' \ge 0$ sur $\mathbb{R}$ et que $f'$ ne s'annule qu'en un seul point, $f$ est strictement croissante sur $\mathbb{R}$. Elle ne change donc pas de sens en $1$.

**Étape 3 — Appliquer le théorème.**
La condition $f'(1)=0$ est vérifiée, mais pas le changement de signe : le théorème de la condition suffisante ne s'applique pas. On vérifie directement que $f$ n'admet pas d'extremum local en $1$. A, B et D sont donc fausses.

> **Conclusion.** La bonne réponse est la proposition C : « $f$ n'admet pas d'extremum local en $1$ ».`,
    r`**Étape 1 — Vérifier A.**
Pour $f(x)=x^3$, $f'(x)=3x^2$. On a $f'(0)=0$, mais $f'(x) > 0$ pour tout $x \ne 0$ : $f'$ ne change pas de signe en $0$. $f$ est strictement croissante sur $\mathbb{R}$ et n'admet pas d'extremum local en $0$. A est vraie.

**Étape 2 — Vérifier B et D.**
B est le théorème de la condition suffisante : vraie. D en est le cas $-$ puis $+$ : $f$ admet un minimum local en $a$, donc D est vraie.

**Étape 3 — Réfuter C.**
C est la même affirmation fausse que dans l'exemple précédent : $f(x)=x^3$ vérifie $f'(0)=0$ sans changement de signe, et pourtant $f$ n'admet aucun extremum local en $0$. C est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Pour $f(x)=x^3$, $f'(0)=0$ mais $f'$ ne change pas de signe en $0$ ; $f$ n'admet pas d'extremum local en $0$. », la proposition B : « Si $f'(a)=0$ et si $f'$ change de signe en $a$, alors $f$ admet un extremum local en $a$. » et la proposition D : « Si $f'$ passe de $-$ à $+$ en $a$, alors $f$ admet un minimum local en $a$. ».`,
    r`**Étape 1 — Étudier le signe de $f'$.**
$f'(x) = 3(x-1)(x-3)$ s'annule en $1$ et $3$. Il est positif sur $]-\infty\,;\,1[$, négatif sur $]1\,;\,3[$ et positif sur $]3\,;\,+\infty[$.

**Étape 2 — Identifier le maximum local.**
En $x=1$, $f'$ passe de $+$ à $-$ : $f$ admet un maximum local en $1$. Sa valeur est
$$f(1) = 1^3 - 6 \times 1^2 + 9 \times 1 = 1 - 6 + 9 = 4.$$

**Étape 3 — Vérifier.**
En $x=3$, $f'$ passe de $-$ à $+$ : minimum local, de valeur $f(3)=27-54+27=0$. Le maximum local est bien $4$.

> **Conclusion.** La valeur du maximum local est $\boxed{4}$.`,
    r`**Étape 1 — Étudier le signe de $f'$.**
Sur $]0\,;\,+\infty[$, $f'(x) = \frac{x^2-1}{x^2} = \frac{(x-1)(x+1)}{x^2}$. Le dénominateur est positif ; pour $0 < x < 1$, $f'(x) < 0$ ; pour $x > 1$, $f'(x) > 0$.

**Étape 2 — Identifier l'extremum.**
En $x=1$, $f'$ s'annule en passant de $-$ à $+$ : $f$ admet un minimum local en $1$, de valeur $f(1) = 1 + 1 = 2$.

**Étape 3 — Éliminer les distracteurs.**
A inverse la nature de l'extremum. C est faux car $0$ n'appartient pas à $]0\,;\,+\infty[$. D est faux puisque le minimum local existe bien en $1$.

> **Conclusion.** La bonne réponse est la proposition B : « $f$ admet un minimum local en $1$ ».`,
    r`**Étape 1 — Appliquer la condition nécessaire.**
Pour tout réel $x$, $f'(x) = 3x^2 + 2ax + 1$. Si $f$ admet un extremum local en $x=1$, alors
$$f'(1) = 0 \iff 3 + 2a + 1 = 0 \iff 2a = -4 \iff a = -2.$$

**Étape 2 — Étudier le signe de $f'$ avec $a=-2$.**
On a $f'(x) = 3x^2 - 4x + 1 = (3x-1)(x-1)$. Ses racines sont $\frac{1}{3}$ et $1$. Le produit est positif sur $]-\infty\,;\,\frac{1}{3}[$, négatif sur $]\frac{1}{3}\,;\,1[$ et positif sur $]1\,;\,+\infty[$.

**Étape 3 — Conclure sur la nature.**
En $x=1$, $f'$ passe de $-$ à $+$ : $f$ admet un minimum local en $1$. La proposition A est donc vraie ; B se trompe de nature et C, D donnent une mauvaise valeur de $a$.

> **Conclusion.** La bonne réponse est la proposition A : « $a=-2$ et $f$ admet un minimum local en $1$ ».`,
    r`**Étape 1 — Étudier le signe de $f'$.**
$f'(x) = 4x(x-1)(x-2)$ s'annule en $0$, $1$ et $2$. Par un tableau de signes : $f' < 0$ sur $]-\infty\,;\,0[$, $f' > 0$ sur $]0\,;\,1[$, $f' < 0$ sur $]1\,;\,2[$ et $f' > 0$ sur $]2\,;\,+\infty[$.

**Étape 2 — Identifier les extrema et leur nature.**
En $0$, $f'$ passe de $-$ à $+$ : minimum local. En $1$, $f'$ passe de $+$ à $-$ : maximum local. En $2$, $f'$ passe de $-$ à $+$ : minimum local.

**Étape 3 — Calculer la valeur du maximum.**
$$f(1) = 1^4 - 4 \times 1^3 + 4 \times 1^2 = 1 - 4 + 4 = 1.$$
Le maximum local vaut donc $1$, atteint en $x=1$.

> **Conclusion.** La valeur du maximum local est $\boxed{1}$.`,
    r`**Étape 1 — Vérifier A et B.**
A est le théorème de la condition suffisante : $f'(a)=0$ et changement de signe de $f'$ en $a$ donnent un extremum local. Vraie. B est le théorème de la condition nécessaire : un extremum local en $a$, pour $f$ dérivable au voisinage de $a$, impose $f'(a)=0$. Vraie.

**Étape 2 — Réfuter C.**
Pour $f(x)=x^3$, $f'(0)=0$ mais $f'$ garde le signe positif de part et d'autre de $0$ : $f'$ ne change pas de signe en $0$. C est fausse.

**Étape 3 — Vérifier D.**
Lorsque $f'$ passe de $+$ à $-$ en $a$, $f$ croît puis décroît : maximum local. Lorsque $f'$ passe de $-$ à $+$, $f$ décroît puis croît : minimum local. D est vraie.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Si $f$ est dérivable sur un intervalle ouvert contenant $a$, si $f'(a)=0$ et si $f'$ change de signe en $a$, alors $f$ admet un extremum local en $a$. », la proposition B : « Si $f$ admet un extremum local en $a$ et si $f$ est dérivable sur un intervalle ouvert contenant $a$, alors $f'(a)=0$. » et la proposition D : « Le changement de signe de $f'$ en $a$ donne la nature de l'extremum : $+$ puis $-$ donne un maximum local, $-$ puis $+$ donne un minimum local. ».`,
    r`**Étape 1 — Appliquer la condition nécessaire.**
Sur $]0\,;\,+\infty[$, $f(x) = x + \frac{m}{x}$ donc $f'(x) = 1 - \frac{m}{x^2}$. Si $f$ admet un minimum local en $x=3$, alors
$$f'(3) = 0 \iff 1 - \frac{m}{9} = 0 \iff m = 9.$$

**Étape 2 — Vérifier la condition suffisante avec $m=9$.**
On a alors $f'(x) = 1 - \frac{9}{x^2} = \frac{x^2-9}{x^2} = \frac{(x-3)(x+3)}{x^2}$. Sur $]0\,;\,3[$, $f'(x) < 0$ ; sur $]3\,;\,+\infty[$, $f'(x) > 0$. En $x=3$, $f'$ passe bien de $-$ à $+$ : $f$ admet un minimum local en $3$.

**Étape 3 — Conclure.**
La valeur de $m$ qui convient est donc $9$. Le minimum local vaut alors $f(3) = 3 + \frac{9}{3} = 6$.

> **Conclusion.** La valeur de $m$ est $\boxed{9}$.`,
    r`**Étape 1 — Étudier le signe de $f'$.**
On a $f'(x) = 3(x-1)^2 \ge 0$ pour tout réel $x$. Cette dérivée s'annule seulement en $x=1$, sans changer de signe : elle est positive à gauche comme à droite de $1$.

**Étape 2 — En déduire les variations.**
Comme $f' \ge 0$ sur $\mathbb{R}$ et que $f'$ ne s'annule qu'en un point isolé, $f$ est strictement croissante sur $\mathbb{R}$. En particulier, $f(x) < f(1)$ pour $x < 1$ et $f(x) > f(1)$ pour $x > 1$ : $f(1)$ n'est ni un maximum ni un minimum local.

**Étape 3 — Éliminer les distracteurs.**
A et B sont faux puisque $f$ ne change pas de sens en $1$. C est faux car aucun extremum local n'existe en $1$. Seule D est correcte.

> **Conclusion.** La bonne réponse est la proposition D : « $f$ n'admet aucun extremum local sur $\mathbb{R}$ ».`,
  ],
  "1re-etude-fonctions-p2-s3": [
    r`**Étape 1 — Distinguer condition nécessaire et suffisante.**
Le théorème dit que $f'(a)=0$ est nécessaire pour un extremum local en $a$ (pour $f$ dérivable au voisinage de $a$). Il ne dit pas que c'est suffisant : l'annulation de $f'$ peut se produire sans changement de signe.

**Étape 2 — Donner un contre-exemple.**
Pour $f(x)=x^3$, on a $f'(x)=3x^2$, donc $f'(0)=0$. Or $f'(x) > 0$ pour tout $x \ne 0$ : $f'$ ne change pas de signe en $0$ et $f$ est strictement croissante. Elle n'admet donc pas d'extremum local en $0$.

**Étape 3 — Éliminer les distracteurs.**
A et C sont contredites par ce contre-exemple, qui est un polynôme. D est sans rapport : la valeur de $f(a)$ n'intervient pas dans la condition.

> **Conclusion.** La bonne réponse est la proposition B : « non, par exemple $f(x)=x^3$ en $a=0$ ».`,
    r`**Étape 1 — Calculer la dérivée.**
Pour tout réel $x$, $f'(x) = 3x^2$. En particulier $f'(0)=0$, mais $f'(x) > 0$ pour tout $x \ne 0$.

**Étape 2 — Étudier les variations.**
La dérivée est positive ou nulle sur $\mathbb{R}$ et ne s'annule qu'en un seul point : $f$ est strictement croissante sur $\mathbb{R}$. Ainsi, pour $x < 0$, $f(x) < f(0)=0$, et pour $x > 0$, $f(x) > 0$ : $f$ prend des valeurs inférieures et supérieures à $f(0)$ au voisinage de $0$.

**Étape 3 — Conclure.**
$f(0)=0$ n'est ni un maximum local ni un minimum local : $f'$ s'annule en $0$ sans changer de signe. A et B sont fausses, D est faux car l'étude de $f'$ permet de conclure.

> **Conclusion.** La bonne réponse est la proposition C : « $f$ n'admet pas d'extremum local en $0$ : elle est strictement croissante sur $\mathbb{R}$ ».`,
    r`**Étape 1 — Calculer la dérivée à gauche et à droite en $0$.**
Pour $h > 0$, $\frac{|0+h|-|0|}{h} = \frac{h}{h} = 1$, donc le taux d'accroissement tend vers $1$ quand $h \to 0^+$.
Pour $h < 0$, $\frac{|0+h|-|0|}{h} = \frac{-h}{h} = -1$, donc il tend vers $-1$ quand $h \to 0^-$.

**Étape 2 — Conclure sur la dérivabilité.**
Les limites à gauche et à droite sont différentes ($-1 \ne 1$) : la fonction valeur absolue n'est pas dérivable en $0$.

**Étape 3 — Interpréter.**
Pourtant $f(x)=|x| \ge 0 = f(0)$ pour tout réel $x$ : $f$ admet bien un minimum global $0$ en $0$. La condition « $f'(0)=0$ » n'est donc pas nécessaire pour un extremum lorsque $f$ n'est pas dérivable.

> **Conclusion.** La réponse est « non » : $f(x)=|x|$ n'est pas dérivable en $0$ bien qu'elle y atteigne son minimum global.`,
    r`**Étape 1 — Calculer la dérivée.**
Pour tout réel $x$, $f'(x) = 3x^2$.

**Étape 2 — Remplacer $x$ par $0$.**
On obtient $f'(0) = 3 \times 0^2 = 0$.

**Étape 3 — Interpréter.**
La dérivée s'annule bien en $0$, ce qui illustre que la condition nécessaire est vérifiée. Mais $f'(x) = 3x^2 > 0$ pour $x \ne 0$ : $f$ est strictement croissante et n'admet pas d'extremum local en $0$. Cet exemple montre que la condition nécessaire n'est pas suffisante.

> **Conclusion.** $f'(0) = \boxed{0}$.`,
    r`**Étape 1 — Calculer la dérivée.**
Sur $]0\,;\,1[$, $f(x)=x$ donc $f'(x) = 1$. La fonction est dérivable sur $[0\,;\,1]$ au sens où le taux d'accroissement en $0$ admet la limite $1$.

**Étape 2 — Évaluer en $0$.**
On a donc $f'(0) = 1$. Le minimum global de $f$ sur $[0\,;\,1]$ est $f(0)=0$, atteint à la borne $x=0$.

**Étape 3 — Interpréter.**
On a $f'(0)=1 \ne 0$ alors que $f$ admet un minimum global en $0$. Le théorème de la condition nécessaire ne s'applique pas ici : il exige que $a$ soit intérieur à un intervalle ouvert où $f$ est dérivable, ce qui n'est pas le cas pour une borne.

> **Conclusion.** $f'(0) = \boxed{1}$, alors que $f$ atteint son minimum global en $0$.`,
    r`**Étape 1 — Étudier le signe de $f'$.**
$f'(x) = 5x^4$ est positif pour $x \ne 0$ et nul en $0$. La dérivée ne change donc pas de signe en $0$ : elle est positive à gauche comme à droite.

**Étape 2 — En déduire les variations.**
Comme $f' \ge 0$ sur $\mathbb{R}$ et que $f'$ ne s'annule qu'en $0$, la fonction $f$ est strictement croissante sur $\mathbb{R}$. Pour $x < 0$, $f(x) < f(0)$ ; pour $x > 0$, $f(x) > f(0)$.

**Étape 3 — Éliminer les distracteurs.**
A et B sont faux car $f$ ne change pas de sens en $0$. C est faux puisque $f'(0) = 5 \times 0^4 = 0$. Seule D est correcte : la condition nécessaire est vérifiée mais pas la condition suffisante.

> **Conclusion.** La bonne réponse est la proposition D : « $f'(0)=0$ mais $f$ n'admet pas d'extremum local en $0$ ».`,
    r`**Étape 1 — Interpréter $|x-2|$.**
Pour tout réel $x$, $|x-2| \ge 0$, avec égalité si et seulement si $x-2=0$, c'est-à-dire $x=2$.

**Étape 2 — En déduire le minimum de $f$.**
En ajoutant $1$, on obtient $f(x) = |x-2| + 1 \ge 1$ pour tout réel $x$, et $f(2) = 0 + 1 = 1$. Le minimum global de $f$ vaut donc $1$.

**Étape 3 — Identifier l'abscisse.**
L'égalité $f(x)=1$ équivaut à $|x-2|=0$, soit $x=2$. Le minimum global est donc atteint en $x=2$. La fonction n'est pas dérivable en $2$, ce qui ne l'empêche pas d'avoir un extremum.

> **Conclusion.** Le minimum global est atteint en $x = \boxed{2}$.`,
    r`**Étape 1 — Réfuter A.**
A est fausse : pour $f(x)=x^3$, $f'(x)=3x^2$ et $f'(0)=0$, mais $f$ est strictement croissante et n'admet pas d'extremum local en $0$. L'annulation de la dérivée ne suffit pas.

**Étape 2 — Vérifier B et C.**
B est vraie : $f'(0)=0$, et $f'$ est strictement positif pour $x \ne 0$, donc $f$ ne change pas de sens en $0$ ; $f$ est strictement croissante. C est vraie : $|x| \ge 0 = |0|$ pour tout réel $x$, donc $f(x)=|x|$ admet un minimum global $0$ en $0$, où elle n'est pas dérivable (taux d'accroissement égal à $-1$ à gauche et $1$ à droite).

**Étape 3 — Vérifier D.**
D est le théorème de la condition nécessaire, valable lorsque $f$ est dérivable sur un intervalle ouvert contenant $a$ : D est vraie.

> **Conclusion.** Les bonnes réponses sont la proposition B : « La fonction $f(x)=x^3$ vérifie $f'(0)=0$ mais n'admet pas d'extremum local en $0$. », la proposition C : « La fonction $f(x)=|x|$ admet un minimum global en $0$ bien qu'elle ne soit pas dérivable en $0$. » et la proposition D : « Si $f$ admet un extremum local en $a$ et est dérivable sur un intervalle ouvert contenant $a$, alors $f'(a)=0$. ».`,
    r`**Étape 1 — Calculer la dérivée.**
Pour tout réel $x$, $f(x) = x^3 - 3x^2 + 3x - 2$, donc
$$f'(x) = 3x^2 - 6x + 3 = 3(x^2 - 2x + 1) = 3(x-1)^2.$$

**Étape 2 — Résoudre $f'(x)=0$.**
Un carré est nul si et seulement si sa base est nulle :
$$f'(x) = 0 \iff (x-1)^2 = 0 \iff x = 1.$$

**Étape 3 — Interpréter.**
La dérivée s'annule uniquement en $x=1$, et elle reste positive de part et d'autre. On vérifie d'ailleurs que $f(x) = (x-1)^3 - 1$ est strictement croissante : $f$ n'admet pas d'extremum local en $1$.

> **Conclusion.** La dérivée s'annule en $x = \boxed{1}$.`,
    r`**Étape 1 — Calculer la dérivée.**
Sur $[0\,;\,1]$, $f(x)=x$, donc $f'(x)=1$ pour tout $x \in [0\,;\,1]$, y compris en $0$ (la limite du taux d'accroissement en $0$ vaut $1$).

**Étape 2 — Observer le minimum.**
Comme $f$ est croissante sur $[0\,;\,1]$, son minimum global est $f(0) = 0$, atteint en la borne $x=0$.

**Étape 3 — Éliminer les distracteurs.**
Le minimum est atteint en $0$ alors que $f'(0)=1 \ne 0$ : la condition « $f'(a)=0$ » n'est pas nécessaire pour un extremum situé au bord de l'intervalle. $f$ est bien dérivable en $0$, donc D est fausse, et $f'(0)$ vaut $1$, pas $0$ ni $-1$.

> **Conclusion.** La bonne réponse est la proposition B : « $1$ ».`,
    r`**Étape 1 — Traiter le cas $x \in [0\,;\,2]$.**
Si $0 \le x \le 2$, alors $|x| = x$ et $|x-2| = 2-x$, donc
$$f(x) = x + (2-x) = 2.$$

**Étape 2 — Traiter les cas extérieurs.**
Si $x < 0$, alors $f(x) = -x + (2-x) = 2 - 2x > 2$. Si $x > 2$, alors $f(x) = x + (x-2) = 2x - 2 > 2$.

**Étape 3 — Conclure.**
Pour tout réel $x$, $f(x) \ge 2$, avec égalité pour tout $x \in [0\,;\,2]$. Le minimum global de $f$ sur $\mathbb{R}$ vaut donc $2$, atteint sur tout le segment $[0\,;\,2]$. Aux points intérieurs $]0\,;\,2[$, la fonction est constante, de dérivée nulle.

> **Conclusion.** Le minimum global de $f$ sur $\mathbb{R}$ est $\boxed{2}$.`,
    r`**Étape 1 — Rappeler le rôle de $f'(a)=0$.**
Le théorème affirme seulement que $f'(a)=0$ est nécessaire pour un extremum local en $a$ lorsque $f$ est dérivable au voisinage de $a$. Pour qu'il y ait extremum, il faut en plus que $f'$ change de signe en $a$.

**Étape 2 — Examiner le contre-exemple $f(x)=x^3$.**
Pour $f(x)=x^3$, on a $f'(x)=3x^2$, donc $f'(0)=0$. Mais $f'(x) \ge 0$ pour tout $x$ et $f'(x) > 0$ pour $x \ne 0$ : la dérivée ne change pas de signe en $0$. La fonction est strictement croissante sur $\mathbb{R}$ et n'admet pas d'extremum local en $0$.

**Étape 3 — Éliminer les distracteurs.**
A est faux car $f'(0)=0$ existe bien. C est faux : $(x^3)'$ en $0$ vaut $0$ et $f(0)$ n'intervient pas. D est faux : $x^3$ est un polynôme, dérivable sur $\mathbb{R}$.

> **Conclusion.** La bonne réponse est la proposition B : « parce que pour $f(x)=x^3$, $f'(0)=0$ mais $f'$ ne change pas de signe en $0$, et $f$ est strictement croissante ».`,
    r`**Étape 1 — Vérifier A et B.**
A : $f(x)=x^3$ a pour dérivée $3x^2 \ge 0$, nulle seulement en $0$ ; la fonction est donc strictement croissante sur $\mathbb{R}$ bien que $f'(0)=0$. Vraie. B : $f'(x)=3x^2$ est positif pour $x \ne 0$ et nul en $0$ : il ne change pas de signe en $0$. Vraie.

**Étape 2 — Vérifier C.**
C est la contraposée de la condition suffisante : si $f'(a)=0$ et si $f'$ changeait de signe en $a$, alors $f$ admettrait un extremum local en $a$. Comme ce n'est pas le cas, $f'$ ne change pas de signe en $a$. Vraie.

**Étape 3 — Réfuter D.**
Pour $f(x)=|x|$, le taux d'accroissement en $0$ tend vers $1$ à droite et vers $-1$ à gauche : deux limites différentes, donc $f$ n'est pas dérivable en $0$. D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « La fonction $f(x)=x^3$ est strictement croissante sur $\mathbb{R}$ bien que $f'(0)=0$. », la proposition B : « Pour $f(x)=x^3$, $f'$ s'annule en $0$ sans changer de signe. » et la proposition C : « Si $f$ est dérivable au voisinage de $a$, $f'(a)=0$ et $f$ n'admet pas d'extremum local en $a$, alors $f'$ ne change pas de signe en $a$. ».`,
    r`**Étape 1 — Calculer la dérivée.**
Pour tout réel $x$, $f(x) = x^3 - 3x^2 + 3x$, donc
$$f'(x) = 3x^2 - 6x + 3 = 3(x^2 - 2x + 1) = 3(x-1)^2.$$

**Étape 2 — Résoudre l'équation.**
$$f'(x) = 0 \iff (x-1)^2 = 0 \iff x = 1.$$

**Étape 3 — Interpréter.**
La dérivée s'annule uniquement en $x=1$ et garde le signe positif de part et d'autre : $f'$ ne change pas de signe. On vérifie que $f(x) = (x-1)^3 + 1$ est strictement croissante sur $\mathbb{R}$ : il n'y a pas d'extremum local en $1$.

> **Conclusion.** La dérivée s'annule en $x = \boxed{1}$.`,
    r`**Étape 1 — Calculer la dérivée.**
On a $f(x) = x^3 - 3x^2 + 3x + 2$, donc
$$f'(x) = 3x^2 - 6x + 3 = 3(x-1)^2.$$
Ainsi $f'(1) = 0$.

**Étape 2 — Étudier le signe de $f'$.**
Pour tout réel $x$, $(x-1)^2 \ge 0$, donc $f'(x) \ge 0$, avec égalité seulement en $x=1$. La dérivée ne change pas de signe en $1$ : elle est positive à gauche comme à droite.

**Étape 3 — Conclure sur les variations.**
La fonction $f$ est strictement croissante sur $\mathbb{R}$ (on peut aussi écrire $f(x)=(x-1)^3+3$). Elle ne change pas de sens en $1$ : elle n'y admet ni maximum ni minimum local. A et B sont fausses, D est fausse car $f$ est un polynôme, dérivable partout.

> **Conclusion.** La bonne réponse est la proposition C : « $f'(1)=0$ mais $f$ n'admet pas d'extremum local en $1$ ».`,
    r`**Étape 1 — Étudier le signe de $f'$.**
$f'(x) = 5x^2(x^2-3) = 5x^2(x-\sqrt{3})(x+\sqrt{3})$. Le facteur $5x^2$ est positif ou nul, donc $f'$ a le signe de $x^2-3$, sauf en $0$ où il s'annule : $f' > 0$ sur $]-\infty\,;\,-\sqrt{3}[$, $f' < 0$ sur $]-\sqrt{3}\,;\,0[$ et sur $]0\,;\,\sqrt{3}[$, $f' > 0$ sur $]\sqrt{3}\,;\,+\infty[$.

**Étape 2 — Identifier les extrema.**
En $-\sqrt{3}$, $f'$ passe de $+$ à $-$ : maximum local. En $\sqrt{3}$, $f'$ passe de $-$ à $+$ : minimum local. En $0$, $f'$ est négatif à gauche et à droite (il s'annule sans changer de signe) : pas d'extremum local.

**Étape 3 — Éliminer les distracteurs.**
B et C inversent les rôles de $\pm\sqrt{3}$. D est faux car $f$ décroît de part et d'autre de $0$ : $f(0)=0$ n'est pas un extremum local. Seule A est correcte.

> **Conclusion.** La bonne réponse est la proposition A : « $f$ admet un maximum local en $-\sqrt{3}$, un minimum local en $\sqrt{3}$, et aucun extremum local en $0$ ».`,
    r`**Étape 1 — Trouver les points stationnaires.**
$f'(x) = 6x(x^2-1)^2 = 6x(x-1)^2(x+1)^2$. Ce produit s'annule en $x=0$, $x=1$ et $x=-1$.

**Étape 2 — Étudier le signe de $f'$.**
Le facteur $(x^2-1)^2$ est positif ou nul, donc pour $x \ne \pm 1$, $f'$ a le signe de $6x$. Ainsi $f' < 0$ pour $x < 0$ (sauf en $-1$ où il s'annule) et $f' > 0$ pour $x > 0$ (sauf en $1$). En $0$, $f'$ passe de $-$ à $+$ : minimum local. En $-1$ et en $1$, $f'$ s'annule sans changer de signe : pas d'extremum local.

**Étape 3 — Compter.**
Parmi les trois réels où $f'$ s'annule, seuls $-1$ et $1$ ne sont pas des points d'extremum local, soit $2$ réels.

> **Conclusion.** Le nombre cherché est $\boxed{2}$.`,
    r`**Étape 1 — Vérifier A.**
A est vraie : $f(x)=x^3$ vérifie $f'(0)=0$ et n'admet pas d'extremum local en $0$, car $f$ est strictement croissante.

**Étape 2 — Vérifier B et C.**
B est vraie : $f(x)=|x|$ vérifie $f(x) \ge 0 = f(0)$ pour tout réel $x$, donc $f(0)=0$ est un minimum global ; et $f$ n'est pas dérivable en $0$ (taux d'accroissement $-1$ à gauche, $1$ à droite). C est vraie : sur $[0\,;\,1]$, $f(x)=x$ atteint son minimum global $0$ en $x=0$ et $f'(0)=1 \ne 0$, car $0$ est une borne de l'intervalle.

**Étape 3 — Réfuter D.**
D est la réciproque fausse du théorème : le contre-exemple $f(x)=x^3$ en $0$ montre que $f'(a)=0$ ne garantit pas un extremum local.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Il existe des fonctions dérivables vérifiant $f'(a)=0$ sans admettre d'extremum local en $a$. », la proposition B : « La fonction $f(x)=|x|$ admet un minimum global en $0$ et n'est pas dérivable en $0$. » et la proposition C : « La fonction $f(x)=x$ sur $[0\,;\,1]$ admet un minimum global en $0$ alors que $f'(0)=1$. ».`,
    r`**Étape 1 — Étudier les variations sur $[0\,;\,3]$.**
Pour tout réel $x$, $f'(x) = 2x - 2 = 2(x-1)$. Sur $[0\,;\,3]$, $f'$ est négatif sur $[0\,;\,1[$ et positif sur $]1\,;\,3]$ : $f$ décroît de $f(0)$ à $f(1)$, puis croît jusqu'à $f(3)$.

**Étape 2 — Calculer les valeurs candidates.**
$f(0) = 0$, $f(1) = 1 - 2 = -1$ et $f(3) = 9 - 6 = 3$. Le minimum global est $-1$, atteint en $x=1$ (point intérieur où $f'(1)=0$).

**Étape 3 — Identifier le maximum global.**
Le plus grand des valeurs candidates est $3$, atteint en $x=3$, borne de l'intervalle. En cette borne, $f'(3) = 4 \ne 0$ : un extremum peut être atteint au bord de l'intervalle sans que la dérivée s'y annule.

> **Conclusion.** Le maximum global de $f$ sur $[0\,;\,3]$ est $\boxed{3}$.`,
    r`**Étape 1 — Identifier le minimum.**
Pour tout réel $x$, $|x-2| \ge 0$, donc $f(x) = |x-2| + 3 \ge 3$, avec égalité en $x=2$. Ainsi $f$ admet un minimum global $3$ en $x=2$.

**Étape 2 — Étudier la dérivabilité en $2$.**
Pour $h > 0$, $\frac{f(2+h)-f(2)}{h} = \frac{|h|}{h} = 1$ ; pour $h < 0$, ce quotient vaut $-1$. Les limites à gauche et à droite sont différentes : $f$ n'est pas dérivable en $2$.

**Étape 3 — Éliminer les distracteurs.**
A est faux car $f'(2)$ n'existe pas. B est faux car $f$ n'est pas dérivable en $2$. D est faux puisque le minimum global $3$ existe bien. La proposition C est correcte : elle montre que la condition « $f'(a)=0$ » n'est pas nécessaire sans hypothèse de dérivabilité.

> **Conclusion.** La bonne réponse est la proposition C : « $f$ n'est pas dérivable en $2$, ce qui montre que la condition $f'(a)=0$ n'est pas nécessaire pour un extremum ».`,
  ],
  "1re-etude-fonctions-p3-s0": [
    r`**Étape 1 — Se rappeler l'ordre des six étapes.**
Une étude complète commence par déterminer l'ensemble de définition $D_f$ : sans domaine, on ne sait ni où la fonction existe, ni sur quel ensemble chercher sa dérivée. Viennent ensuite l'ensemble de dérivabilité et le calcul de $f'(x)$, l'étude du signe de $f'$, les valeurs remarquables, les limites aux bornes, puis le tableau de variations.

**Étape 2 — Écarter les autres propositions.**
L'étude du signe de $f'(x)$ (A) suppose que $f'$ soit déjà calculée : ce n'est pas la première étape. Les limites aux bornes (C) et le tableau de variations (D) interviennent en fin d'étude, une fois le signe de $f'$ connu.

**Étape 3 — Conclure.**
La première étape est donc la détermination de l'ensemble de définition, décrite par la proposition B.

> **Conclusion.** La bonne réponse est la proposition B : « Déterminer l'ensemble de définition de $f$ ».`,
    r`**Étape 1 — Identifier la contrainte de définition.**
$f(x)=\frac{1}{x-3}$ est un quotient. La fonction est définie si et seulement si son dénominateur est non nul : $x-3 \ne 0$.

**Étape 2 — Résoudre l'équation interdite.**
$x - 3 = 0$ équivaut à $x = 3$. La valeur $a = 3$ est donc la seule valeur exclue du domaine.

**Étape 3 — Vérifier.**
En $x = 3$, l'expression $\frac{1}{0}$ n'a pas de sens. Pour tout autre réel $x$, $x-3 \ne 0$ et le quotient existe : $D_f = \mathbb{R}\setminus\{3\}$. La valeur cherchée est bien $3$.

> **Conclusion.** La valeur exclue est $\boxed{3}$.`,
    r`**Étape 1 — Écrire la condition de définition.**
$f(x)=\frac{2}{x-1}$ est définie lorsque son dénominateur est non nul, c'est-à-dire $x - 1 \ne 0$, soit $x \ne 1$.

**Étape 2 — Conclure en $x = 1$.**
En $x = 1$, le dénominateur vaut $1 - 1 = 0$ : le quotient $\frac{2}{0}$ n'est pas défini. Le réel $1$ est donc la valeur interdite de $f$.

**Étape 3 — Contrôler sur un autre point.**
En $x = 2$, on obtient $f(2) = \frac{2}{2-1} = 2$, ce qui est bien défini. Seul $x = 1$ pose problème : la réponse à la question posée est donc négative.

> **Conclusion.** La réponse est « non » : $f$ n'est pas définie en $x = 1$.`,
    r`**Étape 1 — Écrire la condition de définition d'une racine carrée.**
$\sqrt{x+7}$ n'existe dans $\mathbb{R}$ que si l'expression sous la racine est positive ou nulle : $x + 7 \ge 0$.

**Étape 2 — Résoudre l'inéquation.**
$x + 7 \ge 0$ équivaut à $x \ge -7$. L'ensemble de définition est donc $D_f = [-7\,;\,+\infty[$.

**Étape 3 — Lire la borne inférieure.**
Le plus petit réel de cet intervalle est $-7$. On contrôle que $\sqrt{-7+7} = \sqrt{0} = 0$ est bien défini : $-7$ appartient bien au domaine.

> **Conclusion.** Le plus petit réel de l'ensemble de définition est $\boxed{-7}$.`,
    r`**Étape 1 — Valider A et B.**
Déterminer $D_f$ (A) est la première étape : la fonction doit être définie avant toute étude. On détermine ensuite l'ensemble de dérivabilité et on calcule $f'(x)$ (B) : c'est la deuxième étape.

**Étape 2 — Valider C.**
Factoriser $f'(x)$ puis étudier son signe (C) constitue la troisième étape : c'est le signe de $f'$ qui donne les variations de $f$.

**Étape 3 — Réfuter D.**
Résoudre $f(x)=0$ n'est pas une étape de l'étude : les zéros de $f$ ne renseignent pas sur son sens de variation. C'est le signe de $f'(x)$, et non les antécédents de $0$ par $f$, qui détermine si $f$ croît ou décroît.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Déterminer l'ensemble de définition de $f$ », la proposition B : « Déterminer l'ensemble de dérivabilité de $f$ et calculer $f'(x)$ » et la proposition C : « Factoriser $f'(x)$ et étudier son signe ».`,
    r`**Étape 1 — Poser la condition de non-annulation.**
$f(x)=\frac{x+1}{x^2-4}$ est définie si et seulement si $x^2 - 4 \ne 0$.

**Étape 2 — Résoudre l'équation $x^2 - 4 = 0$.**
On factorise : $x^2 - 4 = (x-2)(x+2)$. Ce produit est nul si et seulement si $x = 2$ ou $x = -2$.

**Étape 3 — Conclure.**
Les valeurs interdites sont $2$ et $-2$ : il y en a deux. On vérifie que pour ces deux valeurs le dénominateur s'annule bien, et que pour toute autre valeur il est non nul.

> **Conclusion.** Le nombre de valeurs exclues est $\boxed{2}$.`,
    r`**Étape 1 — Poser la condition sous la racine.**
$f(x)=\sqrt{3-x}$ est définie si et seulement si $3 - x \ge 0$.

**Étape 2 — Résoudre l'inéquation.**
$3 - x \ge 0$ équivaut à $3 \ge x$, c'est-à-dire $x \le 3$. L'ensemble de définition est donc $]-\infty\,;\,3]$.

**Étape 3 — Éliminer les autres propositions.**
B propose $[3\,;\,+\infty[$, qui correspondrait à $x-3 \ge 0$ et non à $3-x \ge 0$. Pour C et D, on teste $x = 0$ : $\sqrt{3}$ existe, donc $0$ appartient à $D_f$, ce qui élimine C. On teste $x = 4$ : $\sqrt{-1}$ n'existe pas, donc $4 \notin D_f$, ce qui élimine B et D.

> **Conclusion.** La bonne réponse est la proposition A : « $]-\infty\,;\,3]$ ».`,
    r`**Étape 1 — Condition sur la racine.**
$\sqrt{x}$ est définie pour $x \ge 0$. En $x = 0$, la racine vaut $\sqrt{0} = 0$, qui est bien défini.

**Étape 2 — Condition sur le quotient.**
$f(x)=\frac{\sqrt{x}}{x-1}$ exige aussi $x - 1 \ne 0$. En $x = 0$, le dénominateur vaut $0 - 1 = -1 \ne 0$.

**Étape 3 — Conclure.**
Les deux conditions sont réunies en $x = 0$ : on peut calculer $f(0) = \frac{0}{-1} = 0$. La fonction $f$ est donc bien définie en $0$.

> **Conclusion.** La réponse est « oui » : $f$ est définie en $x = 0$.`,
    r`**Étape 1 — Calculer la dérivée.**
$f(x) = x^2 - 6x + 5$ est un polynôme, dérivable sur $\mathbb{R}$. Sa dérivée est $f'(x) = 2x - 6$.

**Étape 2 — Résoudre $f'(x) = 0$.**
On résout $2x - 6 = 0$, soit $2x = 6$, d'où $x = 3$.

**Étape 3 — Vérifier.**
On contrôle $f'(3) = 2 \times 3 - 6 = 0$. De plus $f'(x) < 0$ pour $x < 3$ et $f'(x) > 0$ pour $x > 3$ : la dérivée change bien de signe en $3$.

> **Conclusion.** La dérivée s'annule en $\boxed{3}$.`,
    r`**Étape 1 — Identifier la fonction et sa dérivée.**
Pour $x \ne 0$, $f(x) = \frac{1}{x}$ a pour dérivée $f'(x) = -\frac{1}{x^2}$.

**Étape 2 — Chercher les $x$ où $f'$ existe.**
$f'(x) = -\frac{1}{x^2}$ est défini si et seulement si $x \ne 0$. L'ensemble de dérivabilité est donc $\mathbb{R}\setminus\{0\}$.

**Étape 3 — Écarter les autres propositions.**
A est faux car $f$ n'est pas définie en $0$. C est faux pour la même raison : $0$ n'appartient pas au domaine. D est faux car $\{0\}$ est précisément la valeur exclue. Seule la proposition B convient : la fonction inverse est dérivable sur $\mathbb{R}\setminus\{0\}$.

> **Conclusion.** La bonne réponse est la proposition B : « $\mathbb{R}\setminus\{0\}$ ».`,
    r`**Étape 1 — Lever l'indétermination en factorisant par $x$.**
Pour $x \ne 0$, on écrit
$$\frac{2x+3}{x-1} = \frac{x\left(2 + \frac{3}{x}\right)}{x\left(1 - \frac{1}{x}\right)} = \frac{2 + \frac{3}{x}}{1 - \frac{1}{x}}.$$

**Étape 2 — Passer à la limite.**
Quand $x \to +\infty$, $\frac{3}{x} \to 0$ et $\frac{1}{x} \to 0$, donc l'expression tend vers $\frac{2+0}{1-0} = 2$.

**Étape 3 — Interpréter.**
La droite d'équation $y = 2$ est une asymptote horizontale à la courbe en $+\infty$. La limite cherchée est bien $2$.

> **Conclusion.** La limite de $f$ en $+\infty$ est $\boxed{2}$.`,
    r`**Étape 1 — Étudier le signe du dénominateur.**
Quand $x$ tend vers $2$ par valeurs supérieures, on a $x > 2$, donc $x - 2 > 0$ et $x - 2$ tend vers $0$ par valeurs positives.

**Étape 2 — Comparer avec le numérateur.**
Le numérateur vaut $1 > 0$. En divisant $1$ par un nombre positif qui tend vers $0$, on obtient une quantité qui tend vers $+\infty$.

**Étape 3 — Écarter les autres propositions.**
$-\infty$ serait la limite quand $x$ tend vers $2$ par valeurs inférieures, car alors $x - 2 < 0$. La limite ne peut être ni $0$ ni $2$ : le quotient n'est pas défini en $2$ et ses valeurs deviennent arbitrairement grandes. La proposition D est la bonne.

> **Conclusion.** La bonne réponse est la proposition D : « $+\infty$ ».`,
    r`**Étape 1 — Appliquer la formule du quotient.**
Pour $f(x) = \frac{3x+1}{x-1}$, on pose $u(x) = 3x+1$ et $v(x) = x-1$, d'où $u'(x) = 3$ et $v'(x) = 1$.

**Étape 2 — Calculer le numérateur.**
$$f'(x) = \frac{u'v - uv'}{v^2} = \frac{3(x-1) - (3x+1) \times 1}{(x-1)^2} = \frac{3x - 3 - 3x - 1}{(x-1)^2} = \frac{-4}{(x-1)^2}.$$

**Étape 3 — Identifier $a$ et vérifier.**
On lit $a = -4$. On contrôle que $f'(x) < 0$ sur $]1\,;\,+\infty[$ : la fonction $f$ est donc strictement décroissante sur cet intervalle, ce qui est cohérent avec un numérateur constant négatif.

> **Conclusion.** La valeur cherchée est $\boxed{-4}$.`,
    r`**Étape 1 — Calculer la dérivée.**
Pour $f(x)=\frac{2x+5}{x-1}$ sur $]1\,;\,+\infty[$, on a
$$f'(x) = \frac{2(x-1) - (2x+5) \times 1}{(x-1)^2} = \frac{2x - 2 - 2x - 5}{(x-1)^2} = \frac{-7}{(x-1)^2}.$$

**Étape 2 — Étudier le signe de $f'$.**
Le numérateur $-7$ est strictement négatif et le dénominateur $(x-1)^2$ est strictement positif pour $x > 1$. Donc $f'(x) < 0$ sur $]1\,;\,+\infty[$.

**Étape 3 — Conclure sur le sens de variation.**
Une dérivée strictement négative signifie que la fonction $f$ est strictement décroissante sur $]1\,;\,+\infty[$.

> **Conclusion.** La réponse est « strictement décroissante » : $f$ est strictement décroissante sur $]1\,;\,+\infty[$.`,
    r`**Étape 1 — Calculer et factoriser la dérivée.**
$f(x) = x^3 - 3x$ est dérivable sur $\mathbb{R}$ et $f'(x) = 3x^2 - 3 = 3(x^2-1) = 3(x-1)(x+1)$.

**Étape 2 — Étudier le signe de $f'$.**
Le trinôme $3(x-1)(x+1)$ est du signe de $+3$, donc positif à l'extérieur des racines : $f'(x) > 0$ sur $]-\infty\,;\,-1[$, $f'(x) < 0$ sur $]-1\,;\,1[$ et $f'(x) > 0$ sur $]1\,;\,+\infty[$.

**Étape 3 — Calculer la valeur du maximum local.**
La dérivée s'annule en $-1$ et passe du signe $+$ au signe $-$ : $f$ admet un maximum local en $x = -1$. Sa valeur est $f(-1) = (-1)^3 - 3 \times (-1) = -1 + 3 = 2$.

> **Conclusion.** La valeur du maximum local est $\boxed{2}$.`,
    r`**Étape 1 — Poser les deux conditions.**
$f(x)=\frac{\sqrt{x+2}}{x-1}$ exige $x + 2 \ge 0$ pour la racine et $x - 1 \ne 0$ pour le dénominateur.

**Étape 2 — Résoudre chaque condition.**
$x + 2 \ge 0$ donne $x \ge -2$, soit $x \in [-2\,;\,+\infty[$. La seconde condition exclut $x = 1$. On retire donc $1$ de l'intervalle : $D_f = [-2\,;\,1[\,\cup\,]1\,;\,+\infty[$.

**Étape 3 — Écarter les autres propositions.**
A oublie d'exclure $1$. B exclut aussi $-2$, pourtant défini car $\sqrt{-2+2} = 0$ et le dénominateur vaut $-3 \ne 0$. D oublie la condition de la racine. Seule C est exacte.

> **Conclusion.** La bonne réponse est la proposition C : « $[-2\,;\,1[\,\cup\,]1\,;\,+\infty[$ ».`,
    r`**Étape 1 — Valider A.**
L'ensemble de dérivabilité peut être strictement plus petit que $D_f$ : par exemple $f(x) = \sqrt{x}$ est définie sur $[0\,;\,+\infty[$ mais n'est pas dérivable en $0$, où la tangente est verticale. A est vraie.

**Étape 2 — Valider B et C.**
Si le dénominateur s'annule en $a$, le quotient n'a pas de sens en $a$ : $a \notin D_f$, donc B est vraie. Le signe de $f'(x)$ sur un intervalle donne le sens de variation de $f$ sur cet intervalle (théorème du cours) : C est vraie.

**Étape 3 — Réfuter D.**
Les limites aux bornes ne donnent que le comportement aux extrémités ; elles ne disent pas si $f$ croît ou décroît entre deux valeurs. Il faut le signe de $f'(x)$ pour dresser les flèches du tableau. D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « L'ensemble de dérivabilité d'une fonction peut être strictement plus petit que son ensemble de définition. », la proposition B : « Si le dénominateur de l'expression de $f(x)$ s'annule en $a$, alors $a$ n'appartient pas à l'ensemble de définition de $f$. » et la proposition C : « Le signe de $f'(x)$ permet de déterminer le sens de variation de $f$. ».`,
    r`**Étape 1 — Calculer la dérivée sur l'intervalle d'étude.**
Pour $x > 1$, $f(x) = x + \frac{4}{x}$ est dérivable et
$$f'(x) = 1 - \frac{4}{x^2} = \frac{x^2-4}{x^2} = \frac{(x-2)(x+2)}{x^2}.$$

**Étape 2 — Déterminer le signe de $f'$.**
Sur $]1\,;\,+\infty[$, $x^2 > 0$ et $x + 2 > 0$ : le signe de $f'(x)$ est celui de $x-2$. Donc $f'(x) < 0$ sur $]1\,;\,2[$ et $f'(x) > 0$ sur $]2\,;\,+\infty[$.

**Étape 3 — Calculer la valeur du minimum.**
La dérivée s'annule en $2$ en passant du signe $-$ au signe $+$ : la fonction atteint son minimum en $x = 2$ (valeur remarquable de l'étape 4). On calcule
$$f(2) = 2 + \frac{4}{2} = 2 + 2 = 4.$$

> **Conclusion.** La valeur du minimum de $f$ sur $]1\,;\,+\infty[$ est $\boxed{4}$.`,
    r`**Étape 1 — Calculer et factoriser la dérivée.**
$f(x) = x^3 - 3x^2 + 1$ est dérivable sur $\mathbb{R}$ et
$$f'(x) = 3x^2 - 6x = 3x(x-2).$$

**Étape 2 — Étudier le signe de $f'$.**
Le trinôme $3x(x-2)$ est positif à l'extérieur des racines $0$ et $2$ : $f'(x) > 0$ sur $]-\infty\,;\,0[$, $f'(x) < 0$ sur $]0\,;\,2[$ et $f'(x) > 0$ sur $]2\,;\,+\infty[$.

**Étape 3 — Identifier le minimum et calculer sa valeur.**
En $x = 2$, $f'$ s'annule en passant du signe $-$ au signe $+$ : $f$ y admet un minimum local. Sa valeur est
$$f(2) = 2^3 - 3 \times 2^2 + 1 = 8 - 12 + 1 = -3.$$

**Étape 4 — Vérifier.**
On contrôle $f(0) = 1$, qui est un maximum local, et $f'(1) = 3 - 6 = -3 < 0$, cohérent avec la décroissance sur $]0\,;\,2[$.

> **Conclusion.** La valeur du minimum local est $\boxed{-3}$.`,
    r`**Étape 1 — Justifier que $f$ est dérivable sur $\mathbb{R}$.**
$f(x) = \frac{x-1}{x^2+1}$. Le dénominateur $x^2 + 1$ est strictement positif pour tout réel $x$, car c'est la somme du carré $x^2 \ge 0$ et de $1$. $f$ est donc définie et dérivable sur $\mathbb{R}$.

**Étape 2 — Appliquer la formule du quotient.**
Avec $u(x) = x-1$, $u'(x) = 1$, $v(x) = x^2+1$ et $v'(x) = 2x$ :
$$f'(x) = \frac{u'(x)v(x) - u(x)v'(x)}{v(x)^2} = \frac{(x^2+1) - (x-1) \times 2x}{(x^2+1)^2}.$$

**Étape 3 — Développer et réduire le numérateur.**
On a $(x-1) \times 2x = 2x^2 - 2x$, donc
$$x^2 + 1 - (2x^2 - 2x) = -x^2 + 2x + 1.$$
Ainsi $f'(x) = \frac{-x^2+2x+1}{(x^2+1)^2}$.

**Étape 4 — Vérifier.**
En $x = 0$, $f(0) = -1$ et $f'(0) = \frac{1}{1} = 1$. Le numérateur en $0$ vaut bien $1 > 0$ et le dénominateur $1$ : l'expression est définie sur $\mathbb{R}$.

> **Conclusion.** La dérivée est $f'(x) = \boxed{\dfrac{-x^2+2x+1}{(x^2+1)^2}}$, ce qui s'écrit aussi $f'(x) = (-x^2+2x+1)/(x^2+1)^2$.`,
  ],
  "1re-etude-fonctions-p3-s1": [
    r`**Étape 1 — Se rappeler le rôle de chaque ligne.**
Un tableau de variations comporte trois lignes : celle des $x$ (bornes et valeurs où $f'$ s'annule ou change de signe), celle du signe de $f'(x)$, et celle des variations de $f$ avec les flèches et les valeurs de $f$ aux extrémités.

**Étape 2 — Décrire la ligne du signe.**
Sur la ligne « signe de $f'(x)$ », on inscrit le signe de $f'(x)$ sur chaque intervalle entre deux valeurs de la ligne des $x$, et la valeur $0$ aux points où $f'$ s'annule.

**Étape 3 — Écarter les autres propositions.**
Les valeurs de $f$ (A) et les limites (D) appartiennent à la ligne des variations de $f$. Les antécédents des extremums (C) se lisent sur la ligne des $x$, pas sur celle du signe.

> **Conclusion.** La bonne réponse est la proposition B : « Le signe de $f'(x)$ sur chaque intervalle et $0$ aux points où $f'$ s'annule ».`,
    r`**Étape 1 — Lire le signe de la dérivée.**
Sur $]-1\,;\,3[$, l'énoncé donne $f'(x) > 0$. Le signe de la dérivée est donc strictement positif sur tout l'intervalle.

**Étape 2 — Appliquer le lien entre signe de $f'$ et variations.**
Si $f'(x) > 0$ sur un intervalle $I$, alors $f$ est strictement croissante sur $I$. Les valeurs $f'(-1) = 0$ et $f'(3) = 0$ aux bornes ne changent pas cette conclusion.

**Étape 3 — Vérifier la formulation.**
La flèche du tableau est donc dirigée vers le haut sur $]-1\,;\,3[$ : on dit que $f$ est strictement croissante sur $[-1\,;\,3]$.

> **Conclusion.** La réponse est « strictement croissante » : $f$ est croissante sur $[-1\,;\,3]$.`,
    r`**Étape 1 — Repérer l'intervalle et le sens de la flèche.**
Le tableau indique que $f$ décroît sur $[-2\,;\,1]$ : la flèche descend de $f(-2) = 7$ jusqu'à $f(1) = -3$.

**Étape 2 — Identifier la valeur minimale.**
Puisque $f$ décroît, ses valeurs diminuent quand $x$ augmente : la plus petite valeur est atteinte à l'extrémité droite de l'intervalle, c'est-à-dire en $x = 1$, et elle vaut $f(1) = -3$.

**Étape 3 — Contrôler.**
On a bien $7 > -3$ et, pour tout $x \in [-2\,;\,1]$, $f(x) \ge f(1) = -3$. Le minimum vaut donc $-3$.

> **Conclusion.** La valeur minimale atteinte par $f$ sur $[-2\,;\,1]$ est $\boxed{-3}$.`,
    r`**Étape 1 — Lire les flèches autour de $x = 1$.**
Le tableau indique que $f$ est strictement décroissante sur $]-\infty\,;\,1]$ et strictement croissante sur $[1\,;\,+\infty[$.

**Étape 2 — Interpréter le creux du tableau.**
En $x = 1$, la flèche descend puis remonte : les valeurs de $f$ diminuaient avant $1$ et augmentent après $1$. Le point de coordonnées $(1\,;\,f(1))$ est donc le creux de la courbe.

**Étape 3 — Écarter les autres propositions.**
A est faux : un maximum correspondrait à une flèche qui monte puis descend. B et D sont faux : le tableau ne donne pas la valeur $f(1)$ (elle peut être non nulle) et $f$ n'est pas constante puisque ses flèches ne sont pas horizontales. Seule C convient.

> **Conclusion.** La bonne réponse est la proposition C : « C'est un minimum de $f$ ».`,
    r`**Étape 1 — Valider A et B.**
La ligne des $x$ énumère, de gauche à droite, les bornes de $D_f$ et les valeurs où $f'$ s'annule ou change de signe : A et B sont vraies.

**Étape 2 — Valider C.**
La ligne du signe de $f'(x)$ donne précisément le signe sur chaque intervalle : C est vraie.

**Étape 3 — Réfuter D.**
La dérivée seconde $f''(x)$ n'intervient pas dans le tableau de variations de $f$ : elle servirait à étudier la convexité, pas le sens de variation. D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Les bornes de l'ensemble de définition », la proposition B : « Les valeurs de $x$ où $f'$ s'annule ou change de signe » et la proposition C : « Le signe de $f'(x)$ sur chaque intervalle ».`,
    r`**Étape 1 — Calculer la dérivée et son signe.**
$f(x) = x^2 - 2x$ a pour dérivée $f'(x) = 2x - 2 = 2(x-1)$. Donc $f'(x) < 0$ pour $x < 1$ et $f'(x) > 0$ pour $x > 1$.

**Étape 2 — Calculer la valeur remarquable.**
En $x = 1$, $f(1) = 1^2 - 2 \times 1 = -1$. Comme $f'$ passe du signe $-$ au signe $+$, $f$ décroît jusqu'à $-1$ puis croît à partir de $-1$.

**Étape 3 — Comparer avec les descriptions proposées.**
A inverse les flèches (elle décrit un maximum). B est fausse car $f$ n'est pas décroissante sur $\mathbb{R}$. C utilise $x = 0$ au lieu de $x = 1$. D décrit exactement le tableau : décroissance de $+\infty$ à $-1$ sur $]-\infty\,;\,1]$, puis croissance de $-1$ à $+\infty$ sur $[1\,;\,+\infty[$.

> **Conclusion.** La bonne réponse est la proposition D : « $f$ décroît sur $]-\infty\,;\,1]$ de $+\infty$ à $-1$, puis croît sur $[1\,;\,+\infty[$ de $-1$ à $+\infty$ ».`,
    r`**Étape 1 — Lire le tableau.**
Sur $[-2\,;\,1]$, $f$ croît de $3$ à $8$ : le maximum sur cet intervalle est $f(1) = 8$. Sur $[1\,;\,5]$, $f$ décroît de $8$ à $-5$ : le maximum est encore $f(1) = 8$.

**Étape 2 — Identifier l'abscisse du maximum.**
Le sommet de la flèche est atteint en $x = 1$ : $f$ monte jusqu'à $x = 1$ puis descend. Le maximum de $f$ sur $[-2\,;\,5]$ vaut $8$ et il est atteint en $x = 1$.

**Étape 3 — Vérifier.**
On a $f(1) = 8$, tandis que $f(-2) = 3 \le 8$ et $f(5) = -5 \le 8$. L'abscisse cherchée est bien $x = 1$.

> **Conclusion.** La valeur de $x$ qui donne le maximum est $\boxed{1}$.`,
    r`**Étape 1 — Lire le signe de $f'$ de part et d'autre de $0$.**
$f'(x) > 0$ sur $]-\infty\,;\,0[$ : $f$ est croissante avant $0$. $f'(x) < 0$ sur $]0\,;\,+\infty[$ : $f$ est décroissante après $0$.

**Étape 2 — Interpréter le changement de signe.**
La dérivée s'annule en $0$ en passant du signe $+$ au signe $-$. Les valeurs de $f$ augmentent jusqu'à $f(0)$, puis diminuent : $f(0)$ est donc la plus grande valeur locale de $f$.

**Étape 3 — Conclure.**
Le sommet du tableau est en $x = 0$ : $f$ y présente un maximum. On vérifie bien que la flèche monte puis descend.

> **Conclusion.** La réponse est « maximum » : la fonction $f$ présente un maximum en $0$.`,
    r`**Étape 1 — Calculer la dérivée et son signe.**
$f(x) = x^2 - 4x + 1$ a pour dérivée $f'(x) = 2x - 4 = 2(x-2)$ : $f'(x) < 0$ pour $x < 2$ et $f'(x) > 0$ pour $x > 2$.

**Étape 2 — Justifier le minimum en $x = 2$.**
La dérivée s'annule en $2$ en passant du signe $-$ au signe $+$ : la fonction $f$ décroît puis croît, donc son minimum est atteint en $x = 2$, comme l'indique le tableau.

**Étape 3 — Calculer la valeur du minimum.**
On remplace $x$ par $2$ dans l'expression de $f$ :
$$f(2) = 2^2 - 4 \times 2 + 1 = 4 - 8 + 1 = -3.$$

> **Conclusion.** La valeur du minimum de $f$ est $\boxed{-3}$.`,
    r`**Étape 1 — Traduire le signe de $f'$ en variations.**
Sur $]-3\,;\,1[$, $f'(x) > 0$, donc $f$ est croissante sur $]-3\,;\,1]$. Sur $]1\,;\,5[$, $f'(x) < 0$, donc $f$ est décroissante sur $[1\,;\,5]$.

**Étape 2 — Lire le changement de signe en $x = 1$.**
La dérivée s'annule en $1$ en passant du signe $+$ au signe $-$. La fonction $f$ monte jusqu'à $x = 1$ puis descend : $f$ admet un maximum en $1$.

**Étape 3 — Écarter les autres propositions.**
B inverse les flèches. C est faux car $f$ n'est pas constante (les flèches montent puis descendent). D est faux car $f$ croît d'abord sur $]-3\,;\,1]$. Seule A est correcte.

> **Conclusion.** La bonne réponse est la proposition A : « $f$ est croissante sur $]-3\,;\,1]$ puis décroissante sur $[1\,;\,5]$ ».`,
    r`**Étape 1 — Calculer et factoriser la dérivée.**
$f(x) = x^3 - 3x^2 - 9x + 1$ est dérivable sur $\mathbb{R}$ et
$$f'(x) = 3x^2 - 6x - 9 = 3(x^2 - 2x - 3) = 3(x-3)(x+1).$$

**Étape 2 — Dresser le tableau de signes de $f'$.**
Les racines sont $-1$ et $3$. Le trinôme est du signe de $+3$ à l'extérieur : $f'(x) > 0$ sur $]-\infty\,;\,-1[$, $f'(x) < 0$ sur $]-1\,;\,3[$ et $f'(x) > 0$ sur $]3\,;\,+\infty[$.

**Étape 3 — Repérer le maximum local et le calculer.**
En $-1$, $f'$ passe de $+$ à $-$ : $f$ admet un maximum local en $x = -1$ (en $3$, c'est un minimum local). On calcule
$$f(-1) = (-1)^3 - 3 \times (-1)^2 - 9 \times (-1) + 1 = -1 - 3 + 9 + 1 = 6.$$

**Étape 4 — Contrôler.**
Le tableau de variations décrit : $f$ croît de $-\infty$ à $6$, décroît de $6$ à $f(3) = -26$, puis croît de $-26$ à $+\infty$. Le maximum local vaut bien $6$.

> **Conclusion.** La valeur du maximum local de $f$ est $\boxed{6}$.`,
    r`**Étape 1 — Calculer la dérivée et son signe.**
$f(x) = -x^2 + 4x$ a pour dérivée $f'(x) = -2x + 4 = -2(x-2)$. Donc $f'(x) > 0$ pour $x < 2$ et $f'(x) < 0$ pour $x > 2$.

**Étape 2 — Calculer la valeur remarquable et les limites.**
On a $f(2) = -4 + 8 = 4$. Aux bornes, comme le coefficient de $x^2$ est $-1 < 0$, on a $\lim_{x \to -\infty} f(x) = -\infty$ et $\lim_{x \to +\infty} f(x) = -\infty$.

**Étape 3 — Décrire le tableau.**
$f$ croît de $-\infty$ à $4$ sur $]-\infty\,;\,2]$, puis décroît de $4$ à $-\infty$ sur $[2\,;\,+\infty[$. A et C inversent les flèches, B est fausse car $f$ n'est pas croissante sur $\mathbb{R}$. La description D est exacte.

> **Conclusion.** La bonne réponse est la proposition D : « $f$ croît sur $]-\infty\,;\,2]$ de $-\infty$ à $4$, puis décroît sur $[2\,;\,+\infty[$ de $4$ à $-\infty$ ».`,
    r`**Étape 1 — Dresser le tableau de variations.**
Sur $]-\infty\,;\,1]$, $f$ décroît de $+\infty$ à $-2$. Sur $[1\,;\,+\infty[$, $f$ croît de $-2$ à $+\infty$. Le tableau montre un minimum global égal à $-2$ en $x = 1$.

**Étape 2 — Examiner chaque branche.**
Sur $]-\infty\,;\,1]$, $f$ est strictement décroissante et ses valeurs vont de $+\infty$ à $-2$ : comme $0$ est compris entre $-2$ et $+\infty$, l'équation $f(x) = 0$ admet exactement une solution sur cet intervalle. De même, sur $[1\,;\,+\infty[$, $f$ croît de $-2$ à $+\infty$ : il y a exactement une solution.

**Étape 3 — Conclure.**
Les deux solutions sont distinctes (l'une avant $1$, l'autre après $1$) et il n'y en a pas d'autre car chaque branche est strictement monotone. Au total, l'équation admet $1 + 1 = 2$ solutions.

> **Conclusion.** L'équation $f(x)=0$ admet $\boxed{2}$ solutions sur $\mathbb{R}$.`,
    r`**Étape 1 — Lire le tableau sur $[-4\,;\,2]$.**
Sur $[-4\,;\,2]$, $f$ est strictement croissante et varie de $f(-4) = -3$ à $f(2) = 6$.

**Étape 2 — Vérifier que $4$ est compris entre les valeurs extrêmes.**
On a $-3 \le 4 \le 6$. Le nombre $4$ est donc une valeur prise par $f$ sur $[-4\,;\,2]$.

**Étape 3 — Conclure sur l'unicité.**
Comme $f$ est strictement croissante sur $[-4\,;\,2]$, toute valeur de $f$ n'est atteinte qu'une seule fois : l'équation $f(x)=4$ admet une unique solution dans $[-4\,;\,2]$. La réponse à la question posée est donc positive.

> **Conclusion.** La réponse est « oui » : l'équation $f(x)=4$ admet une solution sur $[-4\,;\,2]$.`,
    r`**Étape 1 — Déterminer l'abscisse du minimum.**
$f(x) = x^2 - 6x + k$ a pour dérivée $f'(x) = 2x - 6$. Le tableau (ou le signe de $f'$) montre que $f'$ s'annule en $x = 3$ et passe de $-$ à $+$ : le minimum est atteint en $x = 3$.

**Étape 2 — Exprimer ce minimum en fonction de $k$.**
On calcule $f(3) = 3^2 - 6 \times 3 + k = 9 - 18 + k = k - 9$. Le tableau indique que ce minimum vaut $4$ : on résout $k - 9 = 4$.

**Étape 3 — Résoudre et vérifier.**
On obtient $k = 13$. En remplaçant, $f(x) = x^2 - 6x + 13$ et $f(3) = 9 - 18 + 13 = 4$, ce qui correspond bien au minimum annoncé.

> **Conclusion.** La valeur de $k$ est $\boxed{13}$.`,
    r`**Étape 1 — Calculer la dérivée et son signe.**
$f(x) = x^3 - 3x + 1$ est dérivable sur $\mathbb{R}$ et $f'(x) = 3x^2 - 3 = 3(x-1)(x+1)$. Ce trinôme est positif sur $]-\infty\,;\,-1[$, négatif sur $]-1\,;\,1[$ et positif sur $]1\,;\,+\infty[$.

**Étape 2 — Calculer les extrema et les limites.**
$f$ admet un maximum local en $-1$ et un minimum local en $1$ :
$$f(-1) = (-1)^3 - 3 \times (-1) + 1 = -1 + 3 + 1 = 3, \qquad f(1) = 1 - 3 + 1 = -1.$$
De plus $\lim_{x \to -\infty} f(x) = -\infty$ et $\lim_{x \to +\infty} f(x) = +\infty$.

**Étape 3 — Comparer avec les descriptions.**
A inverse le sens des flèches. B utilise les mauvaises valeurs $1$ et $-3$ au lieu de $3$ et $-1$. D est faux car $f$ n'est pas monotone sur $\mathbb{R}$. C décrit exactement le tableau.

> **Conclusion.** La bonne réponse est la proposition C : « $f$ croît sur $]-\infty\,;\,-1]$ de $-\infty$ à $3$, décroît sur $[-1\,;\,1]$ de $3$ à $-1$, puis croît sur $[1\,;\,+\infty[$ de $-1$ à $+\infty$ ».`,
    r`**Étape 1 — Lire les valeurs remarquables.**
Le tableau indique que $f$ croît de $-2$ à $5$ sur $[-3\,;\,1]$, puis décroît de $5$ à $0$ sur $[1\,;\,4]$. Le maximum sur $[-3\,;\,4]$ est donc $5$, atteint en $x = 1$ : A est vraie.

**Étape 2 — Étudier l'équation $f(x)=3$.**
Sur $[-3\,;\,1]$, $f$ croît de $-2$ à $5$ : comme $-2 < 3 < 5$, il y a exactement une solution dans $]-3\,;\,1[$. Sur $[1\,;\,4]$, $f$ décroît de $5$ à $0$ : comme $0 < 3 < 5$, il y a exactement une solution dans $]1\,;\,4[$. L'équation admet donc exactement deux solutions : B est vraie.

**Étape 3 — Réfuter C et D.**
L'équation $f(x)=6$ n'a aucune solution car le maximum de $f$ est $5 < 6$ : C est fausse. Enfin $f(-3) = -2 < 0$, donc l'inégalité $f(x) \ge 0$ pour tout $x \in [-3\,;\,4]$ est fausse : D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Le maximum de $f$ sur $[-3\,;\,4]$ vaut $5$. » et la proposition B : « L'équation $f(x) = 3$ admet exactement deux solutions sur $[-3\,;\,4]$. ».`,
    r`**Étape 1 — Calculer la dérivée et l'étudier.**
$f(x) = x^3 - 3x^2 + 2$ est dérivable sur $\mathbb{R}$ et $f'(x) = 3x^2 - 6x = 3x(x-2)$. Donc $f'(x) > 0$ sur $]-\infty\,;\,0[$, $f'(x) < 0$ sur $]0\,;\,2[$ et $f'(x) > 0$ sur $]2\,;\,+\infty[$.

**Étape 2 — Dresser le tableau de variations.**
$f$ admet un maximum local en $0$ et un minimum local en $2$ :
$$f(0) = 2, \qquad f(2) = 8 - 12 + 2 = -2.$$
De plus $\lim_{x \to -\infty} f(x) = -\infty$ et $\lim_{x \to +\infty} f(x) = +\infty$. Ainsi $f$ croît de $-\infty$ à $2$, décroît de $2$ à $-2$, puis croît de $-2$ à $+\infty$.

**Étape 3 — Compter les solutions de $f(x)=0$.**
Sur $]-\infty\,;\,0]$, $f$ croît de $-\infty$ à $2$ : $0$ est atteint une fois. Sur $[0\,;\,2]$, $f$ décroît de $2$ à $-2$ : $0$ est atteint une fois. Sur $[2\,;\,+\infty[$, $f$ croît de $-2$ à $+\infty$ : $0$ est atteint une fois. Chaque branche est strictement monotone, donc il y a $1 + 1 + 1 = 3$ solutions.

> **Conclusion.** L'équation $f(x)=0$ admet $\boxed{3}$ solutions sur $\mathbb{R}$.`,
    r`**Étape 1 — Simplifier l'expression de $f$.**
Pour $x > 0$, on peut écrire $f(x) = \frac{x^2+4x+9}{x} = x + 4 + \frac{9}{x}$.

**Étape 2 — Calculer la dérivée et son signe.**
On dérive : $f'(x) = 1 - \frac{9}{x^2} = \frac{x^2-9}{x^2} = \frac{(x-3)(x+3)}{x^2}$. Pour $x > 0$, on a $x+3 > 0$ et $x^2 > 0$, donc $f'(x)$ est du signe de $x-3$ : négatif sur $]0\,;\,3[$ et positif sur $]3\,;\,+\infty[$.

**Étape 3 — Lire le tableau et calculer le minimum.**
$f$ décroît de $+\infty$ à $f(3)$, puis croît de $f(3)$ à $+\infty$ : le minimum est atteint en $x = 3$. On calcule
$$f(3) = \frac{3^2 + 4 \times 3 + 9}{3} = \frac{9 + 12 + 9}{3} = \frac{30}{3} = 10.$$

> **Conclusion.** La valeur du minimum de $f$ sur $]0\,;\,+\infty[$ est $\boxed{10}$.`,
    r`**Étape 1 — Calculer la dérivée et repérer le minimum local.**
$f(x) = x^3 - 3mx + 1$ est dérivable sur $\mathbb{R}$ et $f'(x) = 3x^2 - 3m = 3(x^2 - m)$. Comme $m > 0$, l'équation $f'(x) = 0$ équivaut à $x = \sqrt{m}$ ou $x = -\sqrt{m}$.

**Étape 2 — Dresser le tableau de signes de $f'$.**
$f'$ est positif à l'extérieur des racines et négatif entre elles : $f$ croît sur $]-\infty\,;\,-\sqrt{m}[$, décroît sur $]-\sqrt{m}\,;\,\sqrt{m}[$, puis croît sur $]\sqrt{m}\,;\,+\infty[$. Le minimum local est donc atteint en $x = \sqrt{m}$.

**Étape 3 — Traduire la condition sur le minimum local.**
Le tableau indique que ce minimum vaut $-1$ :
$$f(\sqrt{m}) = (\sqrt{m})^3 - 3m\sqrt{m} + 1 = m\sqrt{m} - 3m\sqrt{m} + 1 = 1 - 2m\sqrt{m}.$$
Ainsi $1 - 2m\sqrt{m} = -1$, soit $2m\sqrt{m} = 2$ et $m\sqrt{m} = 1$.

**Étape 4 — Résoudre et vérifier.**
Comme $m > 0$, l'égalité $m\sqrt{m} = 1$ équivaut à $m = 1$ (la fonction $m \mapsto m\sqrt{m}$ est strictement croissante sur $]0\,;\,+\infty[$ et vaut $1$ en $m = 1$). On vérifie : pour $m = 1$, $f(x) = x^3 - 3x + 1$ admet bien un minimum local $f(1) = -1$.

> **Conclusion.** La valeur cherchée est $\boxed{1}$.`,
  ],
  "1re-etude-fonctions-p3-s2": [
    r`**Étape 1 — Lire les flèches du tableau.**
Le tableau indique que $f$ décroît de $+\infty$ à $3$ sur $]-\infty\,;\,0]$, puis croît de $3$ à $+\infty$ sur $[0\,;\,+\infty[$.

**Étape 2 — Identifier le minimum.**
En $x = 0$, la flèche descend puis remonte : $f$ atteint son minimum global en $0$, et ce minimum vaut $f(0) = 3$. Sur tout $\mathbb{R}$, on a donc $f(x) \ge 3$.

**Étape 3 — Écarter les autres propositions.**
$0$ est l'abscisse du minimum, pas sa valeur. $+\infty$ est une limite aux bornes, pas une valeur atteinte. Enfin, le tableau permet bien de déterminer le minimum : la proposition D est fausse.

> **Conclusion.** La bonne réponse est la proposition C : « $3$ ».`,
    r`**Étape 1 — Relier maximum local et valeur de $f$.**
Le tableau de variations indique que $f$ admet un maximum local de valeur $7$ atteint en $x = -2$.

**Étape 2 — Traduire en valeur de fonction.**
« Maximum local atteint en $x = -2$ » signifie que la valeur de $f$ en $-2$ est ce maximum local : on a donc $f(-2) = 7$.

**Étape 3 — Vérifier la lecture.**
Sur la ligne des variations, la flèche qui monte puis descend culmine à la hauteur $7$, en face de $x = -2$. On lit donc bien $f(-2) = 7$.

> **Conclusion.** On a $f(-2) = \boxed{7}$.`,
    r`**Étape 1 — Lire les flèches autour de $x = 2$.**
Le tableau indique que $f$ est strictement croissante sur $[-1\,;\,2]$ et strictement décroissante sur $[2\,;\,5]$.

**Étape 2 — Interpréter le sommet.**
La flèche monte jusqu'à $x = 2$, puis descend : les valeurs de $f$ augmentent avant $2$ et diminuent après $2$. La valeur $f(2)$ est donc un maximum local de $f$.

**Étape 3 — Conclure.**
Le tableau présente un sommet en $x = 2$, donc $f$ admet bien un maximum local en $2$. La réponse est affirmative.

> **Conclusion.** La réponse est « oui » : $f$ admet un maximum local en $2$.`,
    r`**Étape 1 — Se rappeler la signification des flèches.**
Dans un tableau de variations, la ligne des variations de $f$ comporte une flèche par intervalle : une flèche montante signifie que $f$ est croissante sur cet intervalle.

**Étape 2 — Justifier par le cours.**
La flèche vers le haut résume le fait que $f'(x) \ge 0$ sur l'intervalle considéré, ce qui équivaut à la croissance de $f$.

**Étape 3 — Écarter les autres propositions.**
Une flèche vers le bas (B) signifie que $f$ est décroissante ; une flèche horizontale (C) signifie que $f$ est constante ; la position de la courbe par rapport à l'axe des abscisses (D) n'est pas représentée par le sens de la flèche. Seule A convient.

> **Conclusion.** La bonne réponse est la proposition A : « $f$ est croissante ».`,
    r`**Étape 1 — Valider A et B.**
La ligne des variations place aux extrémités des flèches les valeurs des extremums locaux (A) et le sens des flèches donne le sens de variation sur chaque intervalle (B). A et B sont vraies.

**Étape 2 — Valider C.**
Aux bornes de l'ensemble de définition, les flèches portent les limites de $f$ (par exemple la limite en $+\infty$) : C est vraie.

**Étape 3 — Réfuter D.**
La dérivée seconde $f''(x)$ n'apparaît pas dans le tableau de variations : elle concerne la convexité. D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Les valeurs des extremums locaux de $f$ », la proposition B : « Le sens de variation de $f$ sur chaque intervalle » et la proposition C : « Les limites de $f$ aux bornes de son ensemble de définition ».`,
    r`**Étape 1 — Lire le minimum du tableau.**
Le tableau indique que $f$ décroît de $+\infty$ à $1$ sur $]-\infty\,;\,0]$, puis croît de $1$ à $+\infty$ sur $[0\,;\,+\infty[$. Le minimum de $f$ sur $\mathbb{R}$ est donc $f(0) = 1$.

**Étape 2 — Comparer $0$ au minimum.**
Pour tout réel $x$, on a $f(x) \ge 1$. Comme $1 > 0$, l'équation $f(x) = 0$ n'admet aucune solution.

**Étape 3 — Écarter les autres propositions.**
Une solution (A ou B) supposerait que $f$ prenne la valeur $0$, ce qui est impossible puisque toutes les valeurs de $f$ sont supérieures ou égales à $1$. Il en va de même pour trois solutions (D). La proposition C est la bonne.

> **Conclusion.** La bonne réponse est la proposition C : « Aucune solution ».`,
    r`**Étape 1 — Examiner la première branche.**
Sur $[-2\,;\,1]$, $f$ croît de $f(-2) = -3$ à $f(1) = 5$. Comme $-3 \le 0 \le 5$, l'équation $f(x) = 0$ admet exactement une solution sur $[-2\,;\,1]$.

**Étape 2 — Examiner la seconde branche.**
Sur $[1\,;\,4]$, $f$ décroît de $f(1) = 5$ à $f(4) = -4$. Comme $-4 \le 0 \le 5$, l'équation $f(x) = 0$ admet exactement une solution sur $[1\,;\,4]$.

**Étape 3 — Additionner et vérifier.**
Les deux solutions sont distinctes : l'une est dans $]-2\,;\,1[$, l'autre dans $]1\,;\,4]$ (la valeur $x = 1$ donne $f(1) = 5 \ne 0$). Au total, il y a $1 + 1 = 2$ solutions.

> **Conclusion.** L'équation $f(x)=0$ admet $\boxed{2}$ solutions sur $[-2\,;\,4]$.`,
    r`**Étape 1 — Lire le tableau.**
Sur $]-\infty\,;\,1]$, $f$ est strictement croissante de $-\infty$ à $4$ : l'équation $f(x) = 4$ admet au plus une solution, et $f(1) = 4$ en donne une. Sur $[1\,;\,+\infty[$, $f$ est strictement décroissante de $4$ à $-1$ : pour $x > 1$, on a $f(x) < 4$.

**Étape 2 — Conclure sur l'unicité.**
La seule solution de $f(x) = 4$ est donc $x = 1$. L'équation admet bien exactement une solution sur $\mathbb{R}$.

**Étape 3 — Vérifier.**
Le maximum global de $f$ vaut $4$, atteint en $x = 1$ : la droite d'équation $y = 4$ touche la courbe en un seul point, d'abscisse $1$. La réponse est affirmative.

> **Conclusion.** La réponse est « oui » : l'équation $f(x)=4$ admet exactement une solution sur $\mathbb{R}$.`,
    r`**Étape 1 — Identifier le minimum global.**
Le tableau indique que $f$ décroît de $+\infty$ à $-2$ sur $]-\infty\,;\,1]$, puis croît de $-2$ à $+\infty$ sur $[1\,;\,+\infty[$. Le minimum de $f$ sur $\mathbb{R}$ est donc $-2$, atteint en $x = 1$.

**Étape 2 — Comparer $-3$ au minimum.**
Pour tout réel $x$, on a $f(x) \ge -2 > -3$. La valeur $-3$ n'est jamais atteinte par $f$.

**Étape 3 — Conclure.**
L'équation $f(x) = -3$ n'admet donc aucune solution sur $\mathbb{R}$ : le nombre de solutions est $0$.

> **Conclusion.** L'équation $f(x)=-3$ admet $\boxed{0}$ solution sur $\mathbb{R}$.`,
    r`**Étape 1 — Étudier $f(x)=2$ sur $[-4\,;\,0]$.**
$f$ croît de $f(-4) = -1$ à $f(0) = 3$. Comme $-1 < 2 < 3$, l'équation $f(x) = 2$ admet exactement une solution dans $]-4\,;\,0[$.

**Étape 2 — Étudier $f(x)=2$ sur $[0\,;\,5]$.**
$f$ décroît de $f(0) = 3$ à $f(5) = 2$. La valeur $2$ n'est atteinte qu'à l'extrémité droite : l'unique solution sur cet intervalle est $x = 5$.

**Étape 3 — Rassembler.**
Les deux solutions sont distinctes (l'une dans $]-4\,;\,0[$, l'autre égale à $5$) : l'équation admet exactement deux solutions sur $[-4\,;\,5]$.

> **Conclusion.** La bonne réponse est la proposition B : « Elle admet exactement deux solutions ».`,
    r`**Étape 1 — Calculer et factoriser la dérivée.**
$f(x) = -x^3 + 3x + 2$ est dérivable sur $\mathbb{R}$ et
$$f'(x) = -3x^2 + 3 = 3(1-x^2) = 3(1-x)(1+x).$$

**Étape 2 — Dresser le tableau de variations.**
$f'$ est négatif sur $]-\infty\,;\,-1[$, positif sur $]-1\,;\,1[$ et négatif sur $]1\,;\,+\infty[$. De plus,
$$f(-1) = -(-1)^3 + 3 \times (-1) + 2 = 0, \qquad f(1) = -1 + 3 + 2 = 4.$$
Aux bornes : $\lim_{x \to -\infty} f(x) = +\infty$ et $\lim_{x \to +\infty} f(x) = -\infty$. Ainsi $f$ décroît de $+\infty$ à $0$, croît de $0$ à $4$, puis décroît de $4$ à $-\infty$.

**Étape 3 — Compter les solutions de $f(x)=1$.**
Sur $]-\infty\,;\,-1]$, $f$ décroît de $+\infty$ à $0$ : $1$ est atteint une fois. Sur $[-1\,;\,1]$, $f$ croît de $0$ à $4$ : $1$ est atteint une fois. Sur $[1\,;\,+\infty[$, $f$ décroît de $4$ à $-\infty$ : $1$ est atteint une fois. Chaque branche est strictement monotone : il y a $1 + 1 + 1 = 3$ solutions.

> **Conclusion.** L'équation $f(x)=1$ admet $\boxed{3}$ solutions sur $\mathbb{R}$.`,
    r`**Étape 1 — Étudier la fonction $f(x) = x^3 - 3x + 2$.**
$f$ est dérivable sur $\mathbb{R}$ et $f'(x) = 3x^2 - 3 = 3(x-1)(x+1)$. Donc $f$ croît sur $]-\infty\,;\,-1]$, décroît sur $[-1\,;\,1]$ et croît sur $[1\,;\,+\infty[$.

**Étape 2 — Calculer les valeurs remarquables.**
On a $f(-1) = -1 + 3 + 2 = 4$ (maximum local) et $f(1) = 1 - 3 + 2 = 0$ (minimum local). Les limites sont $-\infty$ en $-\infty$ et $+\infty$ en $+\infty$.

**Étape 3 — Compter les solutions de $f(x)=0$.**
Sur $]-\infty\,;\,-1]$, $f$ croît de $-\infty$ à $4$ : $0$ est atteint une fois (en $x = -2$). Sur $[-1\,;\,1]$, $f$ décroît de $4$ à $0$ : la seule solution est $x = 1$. Sur $[1\,;\,+\infty[$, $f$ croît à partir de $0$ : on a $f(x) > 0$ pour $x > 1$. Les solutions sont donc $x = -2$ et $x = 1$ : il y en a exactement deux.

> **Conclusion.** La bonne réponse est la proposition D : « Exactement deux solutions ».`,
    r`**Étape 1 — Lire le tableau.**
Le tableau donne : $f$ croît sur $]-\infty\,;\,-1]$ de $-\infty$ à $4$ ; décroît sur $[-1\,;\,1]$ de $4$ à $0$ ; croît sur $[1\,;\,+\infty[$ de $0$ à $+\infty$.

**Étape 2 — Chercher les solutions de $f(x)=5$.**
Sur $]-\infty\,;\,-1]$, on a $f(x) \le 4 < 5$ : aucune solution. Sur $[-1\,;\,1]$, on a encore $f(x) \le 4 < 5$ : aucune solution. Sur $[1\,;\,+\infty[$, $f$ croît de $0$ à $+\infty$ : la valeur $5$ est atteinte exactement une fois.

**Étape 3 — Conclure.**
L'équation $f(x)=5$ admet donc exactement une solution et non deux : la réponse est négative. En effet, la droite d'équation $y = 5$ coupe la courbe une seule fois, sur la troisième branche.

> **Conclusion.** La réponse est « non » : l'équation $f(x)=5$ n'admet pas exactement deux solutions sur $\mathbb{R}$.`,
    r`**Étape 1 — Lire le tableau de variations.**
$f$ décroît de $+\infty$ à $0$ sur $]-\infty\,;\,-1]$, croît de $0$ à $4$ sur $[-1\,;\,2]$, puis décroît de $4$ à $-\infty$ sur $[2\,;\,+\infty[$. Les extremums locaux sont $0$ en $-1$ et $4$ en $2$.

**Étape 2 — Déterminer les $k$ donnant trois solutions.**
Sur la première branche, $f$ prend exactement une fois chaque valeur de $]0\,;\,+\infty[$ ; sur la deuxième, chaque valeur de $]0\,;\,4[$ ; sur la troisième, chaque valeur de $]-\infty\,;\,4[$. Une valeur $k$ est prise une fois par chacune des trois branches si et seulement si $0 < k < 4$.

**Étape 3 — Choisir la plus grande valeur entière.**
Les entiers $k$ tels que $0 < k < 4$ sont $1$, $2$ et $3$. Le plus grand est $3$. Pour $k = 4$, la valeur est un maximum local (deux solutions distinctes) ; pour $k = 5$, il n'y a qu'une solution.

> **Conclusion.** La plus grande valeur entière de $k$ donnant exactement trois solutions est $\boxed{3}$.`,
    r`**Étape 1 — Rappeler l'exigence de rédaction.**
Les flèches d'un tableau de variations résument le sens de variation : elles indiquent que $f$ croît ou décroît, mais elles ne démontrent pas pourquoi.

**Étape 2 — Identifier la justification manquante.**
Le sens de variation provient du signe de $f'(x)$ (théorème du cours). Une copie doit donc comporter le tableau de signes de $f'(x)$ qui justifie les flèches.

**Étape 3 — Écarter les autres propositions.**
A est faux : le tableau ne se suffit pas à lui-même. B est faux : l'absence de justification ne prouve pas que $f$ n'est pas dérivable. D est faux : le tableau peut être juste tout en étant insuffisamment justifié. C est la bonne réponse.

> **Conclusion.** La bonne réponse est la proposition C : « Il sera sanctionné, car les flèches résument le sens de variation et ne remplacent pas la justification du signe de $f'(x)$ ».`,
    r`**Étape 1 — Lire les trois branches du tableau.**
Sur $]-\infty\,;\,-1]$, $f$ décroît de $+\infty$ à $0$ : elle prend une fois chaque valeur de $]0\,;\,+\infty[$. Sur $[-1\,;\,2]$, $f$ croît de $0$ à $5$ : elle prend une fois chaque valeur de $]0\,;\,5[$. Sur $[2\,;\,+\infty[$, $f$ décroît de $5$ à $-\infty$ : elle prend une fois chaque valeur de $]-\infty\,;\,5[$.

**Étape 2 — Compter les solutions selon la position de $k$.**
Pour $k \in ]0\,;\,5[$, chacune des trois branches fournit exactement une solution : il y a trois solutions. Pour $k = 0$, les deux premières branches se rejoignent en $x = -1$ et la troisième donne une autre solution : deux solutions. Pour $k = 5$, la deuxième et la troisième se rejoignent en $x = 2$ et la première donne une autre solution : deux solutions. Pour $k < 0$ ou $k > 5$, il y a au plus une solution.

**Étape 3 — Conclure.**
L'équation admet exactement trois solutions si et seulement si $0 < k < 5$, soit $k \in ]0\,;\,5[$. Les intervalles fermés ou extérieurs sont donc faux : la proposition A est la bonne.

> **Conclusion.** La bonne réponse est la proposition A : « $k \in ]0\,;\,5[$ ».`,
    r`**Étape 1 — Lire les valeurs remarquables.**
Le tableau indique : $f$ décroît de $+\infty$ à $-2$ sur $]-\infty\,;\,1]$, croît de $-2$ à $6$ sur $[1\,;\,4]$, puis décroît de $6$ à $-\infty$ sur $[4\,;\,+\infty[$. Le minimum local est $-2$, le maximum local est $6$.

**Étape 2 — Étudier $f(x)=0$, $f(x)=6$ et $f(x)=-2$.**
Comme $0 \in ]-2\,;\,6[$, la valeur $0$ est prise une fois par chaque branche : A est vraie. Pour $k = 6$, la première branche (de $+\infty$ à $-2$) donne une solution, tandis que les deuxième et troisième se rejoignent en $x = 4$ : il y a deux solutions, B est vraie. Pour $k = -2$, les deux premières branches se rejoignent en $x = 1$ et la troisième donne une autre solution : il y a deux solutions et non trois, C est fausse.

**Étape 3 — Étudier $f(x)=7$.**
Comme $7 > 6$, seule la première branche, qui descend de $+\infty$ à $-2$, coupe la droite d'équation $y = 7$ : il y a exactement une solution, D est vraie.

> **Conclusion.** Les bonnes réponses sont la proposition A : « L'équation $f(x) = 0$ admet exactement trois solutions sur $\mathbb{R}$. », la proposition B : « L'équation $f(x) = 6$ admet exactement deux solutions sur $\mathbb{R}$. » et la proposition D : « L'équation $f(x) = 7$ admet exactement une solution sur $\mathbb{R}$. ».`,
    r`**Étape 1 — Calculer la dérivée et dresser le tableau de variations.**
$f(x) = x^3 - 12x + 1$ est dérivable sur $\mathbb{R}$ et $f'(x) = 3x^2 - 12 = 3(x-2)(x+2)$. Donc $f$ croît sur $]-\infty\,;\,-2]$, décroît sur $[-2\,;\,2]$ et croît sur $[2\,;\,+\infty[$.

**Étape 2 — Calculer les extremums locaux.**
On a
$$f(-2) = (-2)^3 - 12 \times (-2) + 1 = -8 + 24 + 1 = 17, \qquad f(2) = 8 - 24 + 1 = -15.$$
Le maximum local vaut $17$, le minimum local vaut $-15$. Les limites sont $-\infty$ en $-\infty$ et $+\infty$ en $+\infty$.

**Étape 3 — Identifier les $k$ donnant exactement deux solutions.**
Pour $k \in ]-15\,;\,17[$, il y a trois solutions (une par branche). Pour $k = 17$, la première et la deuxième branche se rejoignent en $x = -2$, et la troisième fournit une autre solution : deux solutions. Pour $k = -15$, la deuxième et la troisième se rejoignent en $x = 2$, et la première fournit une autre solution : deux solutions. Pour $k > 17$ ou $k < -15$, il n'y a qu'une solution.

**Étape 4 — Choisir la valeur positive.**
Les valeurs donnant exactement deux solutions sont $-15$ et $17$. La seule strictement positive est $k = 17$.

> **Conclusion.** La valeur strictement positive cherchée est $\boxed{17}$.`,
    r`**Étape 1 — Calculer la dérivée et étudier son signe.**
$f(x) = x^3 - 6x^2 + 9x$ est dérivable sur $\mathbb{R}$ et
$$f'(x) = 3x^2 - 12x + 9 = 3(x^2 - 4x + 3) = 3(x-1)(x-3).$$
Ce trinôme est positif sur $]-\infty\,;\,1[$, négatif sur $]1\,;\,3[$ et positif sur $]3\,;\,+\infty[$.

**Étape 2 — Dresser le tableau de variations.**
On calcule $f(1) = 1 - 6 + 9 = 4$ et $f(3) = 27 - 54 + 27 = 0$. De plus $\lim_{x \to -\infty} f(x) = -\infty$ et $\lim_{x \to +\infty} f(x) = +\infty$. Ainsi $f$ croît de $-\infty$ à $4$ sur $]-\infty\,;\,1]$, décroît de $4$ à $0$ sur $[1\,;\,3]$, puis croît de $0$ à $+\infty$ sur $[3\,;\,+\infty[$.

**Étape 3 — Compter les solutions de $f(x)=0$.**
Sur $]-\infty\,;\,1]$, $f$ croît de $-\infty$ à $4$ : $0$ est atteint une fois (en $x = 0$). Sur $[1\,;\,3]$, $f$ décroît de $4$ à $0$ : la seule solution est $x = 3$. Sur $[3\,;\,+\infty[$, $f$ croît à partir de $0$ : on a $f(x) > 0$ pour $x > 3$. Les solutions sont $0$ et $3$ : il y en a exactement deux.

> **Conclusion.** L'équation $f(x)=0$ admet $\boxed{2}$ solutions sur $\mathbb{R}$.`,
    r`**Étape 1 — Dresser le tableau de signes de $f'$.**
$f'(x) = (x-1)(x+3)$ est un produit de deux facteurs du premier degré, du signe de $+1$ à l'extérieur des racines $-3$ et $1$. Donc $f'(x) > 0$ sur $]-\infty\,;\,-3[$, $f'(x) < 0$ sur $]-3\,;\,1[$ et $f'(x) > 0$ sur $]1\,;\,+\infty[$.

**Étape 2 — En déduire les variations de $f$.**
$f$ est croissante sur $]-\infty\,;\,-3]$, décroissante sur $[-3\,;\,1]$ et croissante sur $[1\,;\,+\infty[$.

**Étape 3 — Lire le maximum local dans le tableau.**
En $x = -3$, $f'$ s'annule en passant du signe $+$ au signe $-$ : $f$ admet un maximum local en $-3$. En $x = 1$, $f'$ passe du signe $-$ au signe $+$ : c'est un minimum local.

> **Conclusion.** La fonction $f$ admet son maximum local en $\boxed{-3}$.`,
  ],
  "1re-etude-fonctions-p4-s0": [
    r`**Étape 1 — Chercher la valeur interdite.**
La fonction $f(x) = \dfrac{2x+1}{x-3}$ est un quotient de deux polynômes : elle est définie partout où son dénominateur est non nul.

**Étape 2 — Résoudre $x - 3 = 0$.**
$x - 3 = 0 \iff x = 3$. La seule valeur interdite est donc $3$, et l'ensemble de définition est $\mathbb{R} \setminus \{3\}$.

**Étape 3 — Éliminer les autres propositions.**
- A oublie la valeur interdite : $f(3)$ n'existe pas (division par $0$).
- C confond $x - 3$ et $x + 3$ : en $x = -3$, le dénominateur vaut $-6 \neq 0$.
- D ne donne qu'un intervalle alors que la fonction est aussi définie sur $]-\infty\,;\,3[$.

> **Conclusion.** La bonne réponse est la proposition B : « $\mathbb{R} \setminus \{3\}$ ».`,
    r`**Étape 1 — Poser la condition de définition.**
La fonction $f(x) = \dfrac{3x-1}{2x+4}$ est définie lorsque son dénominateur $2x+4$ est différent de $0$.

**Étape 2 — Résoudre l'équation.**
$$2x + 4 = 0 \iff 2x = -4 \iff x = -2.$$

**Étape 3 — Vérifier.**
En $x = -2$, le dénominateur s'annule bien, tandis qu'en $x = 0$, il vaut $4 \neq 0$. La valeur interdite est donc $x = -2$.

> **Conclusion.** La valeur interdite est $x = \boxed{-2}$.`,
    r`**Étape 1 — Simplifier l'expression de $f$.**
Pour $x \neq 0$,
$$f(x) = \frac{x^2+4}{x} = \frac{x^2}{x} + \frac{4}{x} = x + \frac{4}{x}.$$

**Étape 2 — Dériver terme à terme.**
On sait que $(x)' = 1$ et que $\left(\dfrac{1}{x}\right)' = -\dfrac{1}{x^2}$. Donc
$$f'(x) = 1 - \frac{4}{x^2} = \frac{x^2 - 4}{x^2}.$$

**Étape 3 — Contrôler par la règle du quotient.**
Avec $u(x) = x^2+4$ et $v(x) = x$, on a $u'(x) = 2x$ et $v'(x) = 1$, d'où
$$f'(x) = \frac{2x \times x - (x^2+4) \times 1}{x^2} = \frac{2x^2 - x^2 - 4}{x^2} = \frac{x^2 - 4}{x^2}.$$
Les deux méthodes donnent le même résultat.

> **Conclusion.** La fonction dérivée est $f'(x) = \boxed{\dfrac{x^2-4}{x^2}}$, ce qui s'écrit aussi $f'(x) = (x^2-4)/x^2$.`,
    r`**Étape 1 — Calculer $f'(x)$.**
Pour $f(x) = \dfrac{x}{x-1}$, on applique la règle du quotient avec $u(x) = x$, $v(x) = x-1$, $u'(x) = 1$ et $v'(x) = 1$ :
$$f'(x) = \frac{1 \times (x-1) - x \times 1}{(x-1)^2} = \frac{x - 1 - x}{(x-1)^2} = -\frac{1}{(x-1)^2}.$$

**Étape 2 — Évaluer en $0$.**
$$f'(0) = -\frac{1}{(0-1)^2} = -\frac{1}{1} = -1.$$

**Étape 3 — Conclure sur le signe.**
Le nombre $f'(0) = -1$ est strictement négatif : il n'est donc pas positif. On pouvait aussi remarquer que $f'(x) = -\dfrac{1}{(x-1)^2} < 0$ pour tout $x \neq 1$.

> **Conclusion.** La réponse est « non ».`,
    r`**Étape 1 — Vérifier A et B.**
Pour $f = \frac{P}{Q}$, la fonction n'est pas définie là où $Q(x) = 0$ : son ensemble de définition est $\mathbb{R}$ privé des racines de $Q$. A est vraie. La formule de dérivation d'un quotient donne
$$f'(x) = \frac{P'(x)Q(x) - P(x)Q'(x)}{Q(x)^2},$$
le dénominateur est bien $Q(x)^2$. B est vraie.

**Étape 2 — Vérifier C.**
Sur chaque intervalle où $f$ est dérivable, $Q(x) \neq 0$, donc $Q(x)^2 > 0$. Le quotient $f'(x)$ a donc le même signe que son numérateur $P'Q - PQ'$. C est vraie.

**Étape 3 — Éliminer D.**
La fonction $f(x) = \dfrac{1}{x}$ est rationnelle mais n'est pas définie en $0$ : D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « L'ensemble de définition de $f$ est $\mathbb{R}$ privé des racines de $Q$. », la proposition B : « Le dénominateur de $f'(x)$ est $Q(x)^2$. » et la proposition C : « Le signe de $f'(x)$ est celui de son numérateur. ».`,
    r`**Étape 1 — Appliquer la règle du quotient.**
Pour $f(x) = \dfrac{3x-2}{x+1}$, on pose $u(x) = 3x-2$ et $v(x) = x+1$, avec $u'(x) = 3$ et $v'(x) = 1$. Pour $x \neq -1$,
$$f'(x) = \frac{u'v - uv'}{v^2} = \frac{3(x+1) - (3x-2) \times 1}{(x+1)^2}.$$

**Étape 2 — Simplifier le numérateur.**
$$3(x+1) - (3x-2) = 3x + 3 - 3x + 2 = 5.$$
Ainsi $f'(x) = \dfrac{5}{(x+1)^2}$.

**Étape 3 — Éliminer les distracteurs.**
- B a un signe moins parasite alors que le numérateur vaut $+5$.
- C oublie le facteur $5$ : c'est l'erreur classique qui consiste à recopier $3 - 2 = 1$.
- D a le mauvais signe dans le carré du dénominateur ($x - 1$ au lieu de $x + 1$).

> **Conclusion.** La bonne réponse est la proposition A : « $\dfrac{5}{(x+1)^2}$ ».`,
    r`**Étape 1 — Calculer $f'(x)$.**
Pour $f(x) = \dfrac{x}{x^2+1}$, on pose $u(x) = x$ et $v(x) = x^2+1$, d'où $u'(x) = 1$ et $v'(x) = 2x$. Pour tout réel $x$,
$$f'(x) = \frac{1 \times (x^2+1) - x \times 2x}{(x^2+1)^2} = \frac{x^2 + 1 - 2x^2}{(x^2+1)^2} = \frac{1 - x^2}{(x^2+1)^2}.$$

**Étape 2 — Évaluer en $x = 2$.**
$$f'(2) = \frac{1 - 2^2}{(2^2+1)^2} = \frac{1 - 4}{5^2} = \frac{-3}{25}.$$

**Étape 3 — Écrire le résultat décimal.**
$-\dfrac{3}{25} = -\dfrac{12}{100} = -0{,}12$.

> **Conclusion.** $f'(2) = \boxed{-0{,}12}$.`,
    r`**Étape 1 — Calculer $f'(x)$.**
Pour $f(x) = \dfrac{1}{x^2+1}$, on peut écrire $f = \dfrac{u}{v}$ avec $u(x) = 1$, $u'(x) = 0$, $v(x) = x^2+1$, $v'(x) = 2x$. Pour tout réel $x$,
$$f'(x) = \frac{0 \times (x^2+1) - 1 \times 2x}{(x^2+1)^2} = -\frac{2x}{(x^2+1)^2}.$$

**Étape 2 — Étudier le signe sur $]0\,;\,+\infty[$.**
Pour $x > 0$, on a $2x > 0$ et $(x^2+1)^2 > 0$, donc $f'(x) < 0$ sur $]0\,;\,+\infty[$.

**Étape 3 — Conclure sur le sens de variation.**
La dérivée est strictement négative sur $]0\,;\,+\infty[$ : $f$ est strictement décroissante sur cet intervalle. Par exemple $f(0) = 1 > f(1) = \dfrac{1}{2} > f(2) = \dfrac{1}{5}$.

> **Conclusion.** La réponse est « non ».`,
    r`**Étape 1 — Vérifier A, B et C.**
Le dénominateur $x+2$ s'annule en $-2$ : $f$ est définie sur $\mathbb{R} \setminus \{-2\}$, A est vraie. Avec $u(x) = 2x-1$, $u'(x) = 2$, $v(x) = x+2$, $v'(x) = 1$ :
$$f'(x) = \frac{2(x+2) - (2x-1)}{(x+2)^2} = \frac{2x+4-2x+1}{(x+2)^2} = \frac{5}{(x+2)^2}.$$
B est vraie. Pour $x \neq -2$, $(x+2)^2 > 0$ et $5 > 0$, donc $f'(x) > 0$ : C est vraie.

**Étape 2 — Éliminer D.**
Sur $]-\infty\,;\,-2[$, $f'(x) > 0$ : $f$ est strictement croissante et non décroissante. D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $f$ est définie sur $\mathbb{R} \setminus \{-2\}$. », la proposition B : « Pour tout $x \neq -2$, $f'(x) = \dfrac{5}{(x+2)^2}$. » et la proposition C : « Pour tout $x \neq -2$, $f'(x) > 0$. ».`,
    r`**Étape 1 — Factoriser le numérateur.**
On cherche deux nombres de somme $-4$ et de produit $3$ : ce sont $-1$ et $-3$. Donc
$$x^2 - 4x + 3 = (x-1)(x-3).$$

**Étape 2 — Simplifier $f(x)$ sur son domaine.**
Pour $x \neq 1$,
$$f(x) = \frac{(x-1)(x-3)}{x-1} = x - 3.$$
La fonction $f$ coïncide avec la fonction affine $x \mapsto x-3$ sur $\mathbb{R} \setminus \{1\}$.

**Étape 3 — Dériver et évaluer en $2$.**
Sur $\mathbb{R} \setminus \{1\}$, $f'(x) = 1$. Donc $f'(2) = 1$ (et $2 \neq 1$, la valeur est bien dans le domaine).

> **Conclusion.** $f'(2) = \boxed{1}$.`,
    r`**Étape 1 — Simplifier $f$ et calculer $f'$.**
Pour $x \neq 0$, $f(x) = \dfrac{x^2+4}{x} = x + \dfrac{4}{x}$, donc
$$f'(x) = 1 - \frac{4}{x^2} = \frac{x^2 - 4}{x^2} = \frac{(x-2)(x+2)}{x^2}.$$
Le dénominateur $x^2$ est strictement positif : $f'$ a le signe de $(x-2)(x+2)$.

**Étape 2 — Dresser le tableau de signes.**
$f'(x) > 0$ sur $]-\infty\,;\,-2[$ et sur $]2\,;\,+\infty[$ ; $f'(x) < 0$ sur $]-2\,;\,0[$ et sur $]0\,;\,2[$. La fonction $f$ est donc croissante, puis décroissante de part et d'autre de la valeur interdite $0$, puis croissante.

**Étape 3 — Identifier les extremums locaux.**
- En $x = -2$, $f'$ passe de $+$ à $-$ : c'est un maximum local, de valeur $f(-2) = \dfrac{4+4}{-2} = -4$.
- En $x = 2$, $f'$ passe de $-$ à $+$ : c'est un minimum local, de valeur $f(2) = \dfrac{4+4}{2} = 4$.

> **Conclusion.** La bonne réponse est la proposition A : « un maximum local égal à $-4$ en $x=-2$ et un minimum local égal à $4$ en $x=2$ ».`,
    r`**Étape 1 — Calculer $f'(x)$.**
Pour $f(x) = \dfrac{x}{x^2+1}$, la règle du quotient donne, pour tout réel $x$,
$$f'(x) = \frac{1 \times (x^2+1) - x \times 2x}{(x^2+1)^2} = \frac{1 - x^2}{(x^2+1)^2}.$$

**Étape 2 — Étudier le signe de $f'$.**
Le dénominateur $(x^2+1)^2$ est toujours strictement positif. Le numérateur $1 - x^2 = (1-x)(1+x)$ est positif sur $]-1\,;\,1[$ et négatif à l'extérieur. Ainsi $f$ est décroissante sur $]-\infty\,;\,-1]$, croissante sur $[-1\,;\,1]$ et décroissante sur $[1\,;\,+\infty[$.

**Étape 3 — Calculer le maximum.**
Le maximum est atteint en $x = 1$ et vaut
$$f(1) = \frac{1}{1^2+1} = \frac{1}{2}.$$
De même, le minimum vaut $f(-1) = -\dfrac{1}{2}$.

> **Conclusion.** Le maximum de $f$ sur $\mathbb{R}$ vaut $\boxed{0{,}5}$.`,
    r`**Étape 1 — Simplifier $f(x)$.**
Pour $x \neq 0$,
$$f(x) = \frac{2x^2 - 3x + 1}{x} = \frac{2x^2}{x} - \frac{3x}{x} + \frac{1}{x} = 2x - 3 + \frac{1}{x}.$$

**Étape 2 — Dériver terme à terme.**
On sait que $(2x)' = 2$, $(-3)' = 0$ et $\left(\dfrac{1}{x}\right)' = -\dfrac{1}{x^2}$. Donc
$$f'(x) = 2 - \frac{1}{x^2} = \frac{2x^2 - 1}{x^2}.$$

**Étape 3 — Contrôler par la règle du quotient.**
Avec $u(x) = 2x^2 - 3x + 1$ et $v(x) = x$, on a $u'(x) = 4x - 3$ et $v'(x) = 1$ :
$$f'(x) = \frac{(4x-3)x - (2x^2-3x+1)}{x^2} = \frac{4x^2 - 3x - 2x^2 + 3x - 1}{x^2} = \frac{2x^2 - 1}{x^2}.$$

> **Conclusion.** La fonction dérivée est $f'(x) = \boxed{\dfrac{2x^2-1}{x^2}}$, ce qui s'écrit aussi $f'(x) = (2x^2-1)/x^2$.`,
    r`**Étape 1 — Calculer la valeur de $f$ en $x = 2$.**
Pour $f(x) = \dfrac{x^2+4}{x}$ et $x = 2 > 0$,
$$f(2) = \frac{2^2 + 4}{2} = \frac{8}{2} = 4.$$

**Étape 2 — Vérifier qu'il s'agit bien d'un minimum.**
On a $f(x) = x + \dfrac{4}{x}$, donc $f'(x) = 1 - \dfrac{4}{x^2} = \dfrac{x^2-4}{x^2}$. Sur $]0\,;\,+\infty[$, $f'$ a le signe de $x^2 - 4 = (x-2)(x+2)$ : négatif sur $]0\,;\,2[$ et positif sur $]2\,;\,+\infty[$. La fonction $f$ décroît puis croît : $f$ admet bien un minimum en $x = 2$.

**Étape 3 — Conclure.**
Ce minimum vaut $f(2) = 4$, ce qui est bien la valeur annoncée.

> **Conclusion.** La réponse est « oui ».`,
    r`**Étape 1 — Calculer $f'$ et vérifier A.**
Pour $f(x) = \dfrac{3x+2}{x-1}$, on a $u(x) = 3x+2$, $u'(x) = 3$, $v(x) = x-1$, $v'(x) = 1$, donc
$$f'(x) = \frac{3(x-1) - (3x+2)}{(x-1)^2} = \frac{3x - 3 - 3x - 2}{(x-1)^2} = -\frac{5}{(x-1)^2}.$$
A est vraie.

**Étape 2 — Vérifier B et C.**
Pour tout $x \neq 1$, $(x-1)^2 > 0$ donc $f'(x) < 0$. $f$ est strictement décroissante sur chacun des intervalles $]-\infty\,;\,1[$ et $]1\,;\,+\infty[$. B est fausse (elle annonce la croissance) et C est vraie.

**Étape 3 — Éliminer D.**
La décroissance sur chaque intervalle ne se transporte pas à leur réunion : $0 < 2$ mais $f(0) = \dfrac{2}{-1} = -2$ et $f(2) = \dfrac{8}{1} = 8$, donc $f(0) < f(2)$. $f$ n'est pas décroissante sur $\mathbb{R} \setminus \{1\}$. D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Pour tout $x \neq 1$, $f'(x) = -\dfrac{5}{(x-1)^2}$. » et la proposition C : « $f$ est strictement décroissante sur $]1\,;\,+\infty[$. ».`,
    r`**Étape 1 — Simplifier $f(x)$.**
Pour $x \neq 1$, écrivons $x^2 - 2x + 2 = (x-1)^2 + 1$. Alors
$$f(x) = \frac{(x-1)^2 + 1}{x-1} = x - 1 + \frac{1}{x-1}.$$

**Étape 2 — Calculer $f'$ et analyser son signe.**
Pour $x \neq 1$,
$$f'(x) = 1 - \frac{1}{(x-1)^2} = \frac{(x-1)^2 - 1}{(x-1)^2} = \frac{x^2 - 2x}{(x-1)^2} = \frac{x(x-2)}{(x-1)^2}.$$
Le dénominateur est strictement positif ; $f'(x)$ a donc le signe de $x(x-2)$ : positif sur $]-\infty\,;\,0[$, négatif sur $]0\,;\,1[$, négatif sur $]1\,;\,2[$ et positif sur $]2\,;\,+\infty[$.

**Étape 3 — Identifier les extremums locaux.**
En $x = 0$, $f'$ passe de $+$ à $-$ : maximum local de valeur $f(0) = \dfrac{2}{-1} = -2$. En $x = 2$, $f'$ passe de $-$ à $+$ : minimum local de valeur
$$f(2) = \frac{4 - 4 + 2}{2 - 1} = 2.$$

**Étape 4 — Éliminer les distracteurs.**
$-2$ est le maximum local, $0$ et $1$ ne sont pas des valeurs de $f$ aux points d'annulation utiles. Le minimum local vaut bien $2$.

> **Conclusion.** La bonne réponse est la proposition D : « $2$ ».`,
    r`**Étape 1 — Calculer $P'(x)$.**
Pour $x > 0$, $P(x) = 2\left(x + \dfrac{36}{x}\right) = 2x + \dfrac{72}{x}$. Donc
$$P'(x) = 2 - \frac{72}{x^2} = \frac{2x^2 - 72}{x^2} = \frac{2(x-6)(x+6)}{x^2}.$$

**Étape 2 — Étudier le signe de $P'$ sur $]0\,;\,+\infty[$.**
Pour $x > 0$, $2 > 0$, $x + 6 > 0$ et $x^2 > 0$ : $P'(x)$ a le signe de $x - 6$. Donc $P'(x) < 0$ sur $]0\,;\,6[$ et $P'(x) > 0$ sur $]6\,;\,+\infty[$.

**Étape 3 — Conclure.**
Le périmètre $P$ est décroissant sur $]0\,;\,6]$ puis croissant sur $[6\,;\,+\infty[$ : il atteint son minimum en $x = 6$. Le rectangle est alors un carré de côté $6$ cm, et $P(6) = 2(6 + 6) = 24$ cm.

> **Conclusion.** Le périmètre est minimal pour $x = \boxed{6}$.`,
    r`**Étape 1 — Simplifier $f(x)$ sur son domaine.**
On factorise : $x^3 + 1 = (x+1)(x^2 - x + 1)$ et $x^2 - 1 = (x+1)(x-1)$. Pour $x \neq -1$ et $x \neq 1$,
$$f(x) = \frac{(x+1)(x^2-x+1)}{(x+1)(x-1)} = \frac{x^2 - x + 1}{x-1}.$$

**Étape 2 — Écrire $f$ sous une forme facile à dériver.**
En divisant $x^2 - x + 1$ par $x - 1$ : $x^2 - x + 1 = x(x-1) + 1$, donc pour $x \neq 1$,
$$f(x) = x + \frac{1}{x-1}.$$

**Étape 3 — Dériver.**
Pour $x \neq 1$ (et $x \neq -1$ pour rester dans le domaine initial),
$$f'(x) = 1 - \frac{1}{(x-1)^2} = \frac{(x-1)^2 - 1}{(x-1)^2} = \frac{x^2 - 2x}{(x-1)^2}.$$

**Étape 4 — Vérifier.**
Avec la forme $f(x) = \dfrac{x^2-x+1}{x-1}$, la règle du quotient donne
$$f'(x) = \frac{(2x-1)(x-1) - (x^2-x+1)}{(x-1)^2} = \frac{2x^2-3x+1 - x^2 + x - 1}{(x-1)^2} = \frac{x^2-2x}{(x-1)^2}.$$

> **Conclusion.** La fonction dérivée est $f'(x) = \boxed{\dfrac{x^2-2x}{(x-1)^2}}$, ce qui s'écrit aussi $f'(x) = (x^2-2x)/(x-1)^2$.`,
    r`**Étape 1 — Calculer $f'$.**
Pour $f(x) = \dfrac{3x+2}{x-1}$ sur $\mathbb{R} \setminus \{1\}$, on a
$$f'(x) = \frac{3(x-1) - (3x+2)}{(x-1)^2} = -\frac{5}{(x-1)^2} < 0.$$

**Étape 2 — Interpréter le signe de $f'$.**
La dérivée est strictement négative sur chacun des intervalles $]-\infty\,;\,1[$ et $]1\,;\,+\infty[$ : $f$ est strictement décroissante sur chacun d'eux séparément.

**Étape 3 — Tester la réunion.**
Cela ne signifie pas que $f$ est décroissante sur $\mathbb{R} \setminus \{1\}$ tout entier, car la valeur interdite sépare deux « branches ». Par exemple $0 < 2$ mais $f(0) = \dfrac{2}{-1} = -2$ et $f(2) = \dfrac{8}{1} = 8$ : on a $f(0) < f(2)$, ce qui contredit la décroissance.

> **Conclusion.** La réponse est « non ».`,
    r`**Étape 1 — Calculer $f'$ et vérifier A.**
Pour $x \neq 0$, $f(x) = \dfrac{x^2+2}{x} = x + \dfrac{2}{x}$, donc
$$f'(x) = 1 - \frac{2}{x^2} = \frac{x^2 - 2}{x^2}.$$
$f'(x) = 0 \iff x^2 = 2 \iff x = \sqrt{2}$ ou $x = -\sqrt{2}$. A est vraie.

**Étape 2 — Vérifier B et D.**
Le dénominateur $x^2$ est positif : $f'$ a le signe de $x^2 - 2$, négatif sur $]-\sqrt{2}\,;\,\sqrt{2}[$ (privé de $0$) et positif à l'extérieur. Donc $f$ est strictement décroissante sur $]0\,;\,\sqrt{2}]$ : B est vraie, et strictement croissante sur $[\sqrt{2}\,;\,+\infty[$ : D est vraie.

**Étape 3 — Éliminer C.**
En $x = -\sqrt{2}$, $f'$ passe de $+$ à $-$ : c'est un maximum local, mais sa valeur est
$$f(-\sqrt{2}) = -\sqrt{2} + \frac{2}{-\sqrt{2}} = -\sqrt{2} - \sqrt{2} = -2\sqrt{2},$$
et non $2\sqrt{2}$ (qui est la valeur du minimum local en $\sqrt{2}$). C est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $f'$ s'annule en $x = \sqrt{2}$ et en $x = -\sqrt{2}$. », la proposition B : « $f$ est strictement décroissante sur $]0\,;\,\sqrt{2}]$. » et la proposition D : « $f$ est strictement croissante sur $]\sqrt{2}\,;\,+\infty[$. ».`,
  ],
  "1re-etude-fonctions-p4-s1": [
    r`**Étape 1 — Rappeler la définition d'une asymptote verticale.**
La droite d'équation $x = a$ est une asymptote verticale à la courbe de $f$ lorsque $\lim_{x \to a} f(x) = +\infty$ ou $-\infty$ (à droite, à gauche, ou des deux côtés).

**Étape 2 — Appliquer à $a = 2$.**
Ici, $x = 2$ est une asymptote verticale si et seulement si $\lim_{x \to 2} f(x) = \pm\infty$.

**Étape 3 — Éliminer les autres propositions.**
- B décrit une asymptote horizontale d'équation $y = 2$ (limite en $\pm\infty$ égale à $2$).
- C décrit une simple valeur prise par $f$ en $2$, ce qui n'a aucun rapport avec une asymptote.
- D décrit une asymptote horizontale d'équation $y = 0$.

> **Conclusion.** La bonne réponse est la proposition A : « $\lim_{x \to 2} f(x) = \pm\infty$ ».`,
    r`**Étape 1 — Chercher la valeur interdite.**
La fonction $f(x) = \dfrac{1}{x-3}$ est définie pour $x \neq 3$ : le dénominateur s'annule en $x = 3$.

**Étape 2 — Calculer les limites en $3$.**
Quand $x$ tend vers $3$ par valeurs supérieures, $x - 3$ tend vers $0^+$ et $f(x)$ tend vers $+\infty$. Quand $x$ tend vers $3$ par valeurs inférieures, $x - 3$ tend vers $0^-$ et $f(x)$ tend vers $-\infty$.

**Étape 3 — Conclure.**
La droite d'équation $x = 3$ est donc une asymptote verticale à la courbe de $f$. De plus $\lim_{x \to \pm\infty} f(x) = 0$ : l'axe des abscisses est une asymptote horizontale.

> **Conclusion.** L'abscisse de l'asymptote verticale est $\boxed{3}$.`,
    r`**Étape 1 — Transformer l'expression de $f$.**
Pour $x \neq 1$, on peut écrire
$$f(x) = \frac{2x+1}{x-1} = \frac{2(x-1) + 2 + 1}{x-1} = 2 + \frac{3}{x-1}.$$

**Étape 2 — Calculer la limite en $\pm\infty$.**
Quand $x$ tend vers $+\infty$ ou vers $-\infty$, $x - 1$ tend vers $\pm\infty$, donc $\dfrac{3}{x-1}$ tend vers $0$. Ainsi
$$\lim_{x \to \pm\infty} f(x) = 2.$$

**Étape 3 — Conclure.**
La droite d'équation $y = 2$ est bien une asymptote horizontale à la courbe de $f$ en $+\infty$ et en $-\infty$. (La droite $x = 1$ est, elle, une asymptote verticale.)

> **Conclusion.** La réponse est « oui ».`,
    r`**Étape 1 — Vérifier A et B.**
En $x = 0$, le dénominateur s'annule : $\lim_{x \to 0^+} \dfrac{1}{x} = +\infty$ et $\lim_{x \to 0^-} \dfrac{1}{x} = -\infty$. La droite $x = 0$ est donc une asymptote verticale : A est vraie. De plus $\lim_{x \to \pm\infty} \dfrac{1}{x} = 0$, donc la droite $y = 0$ est une asymptote horizontale : B est vraie.

**Étape 2 — Éliminer C.**
Une asymptote oblique est une droite d'équation $y = ax + b$ telle que $f(x) - (ax+b) \to 0$ en $\pm\infty$. Or ici $\dfrac{1}{x} - x = \dfrac{1 - x^2}{x}$ tend vers $\mp\infty$ en $\pm\infty$, donc la droite $y = x$ n'est pas une asymptote. C est fausse.

**Étape 3 — Éliminer D.**
La fonction $1/x$ n'a qu'une valeur interdite, $0$, et est définie en $x = 1$ : il n'y a pas d'asymptote verticale en $x = 1$. D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « La droite d'équation $x=0$ est une asymptote verticale à la courbe de $f$. » et la proposition B : « La droite d'équation $y=0$ est une asymptote horizontale à la courbe de $f$. ».`,
    r`**Étape 1 — Simplifier $f(x)$.**
Pour $x \neq 0$,
$$f(x) = \frac{x^2+2}{x} = \frac{x^2}{x} + \frac{2}{x} = x + \frac{2}{x}.$$

**Étape 2 — Calculer $f(x) - x$.**
$$f(x) - x = \frac{2}{x}.$$
Quand $x$ tend vers $+\infty$ ou vers $-\infty$, $\dfrac{2}{x}$ tend vers $0$. La droite d'équation $y = x$ est donc une asymptote oblique à la courbe de $f$.

**Étape 3 — Éliminer les autres propositions.**
L'asymptote oblique est la droite $y = x$ : $y = x + 2$ ou $y = 2x$ ne conviennent pas, car $f(x) - (x+2) = \frac{2}{x} - 2$ tend vers $-2$ et non vers $0$ ; quant à $y = 2$, c'est une droite horizontale qui n'est pas asymptote ici.

> **Conclusion.** La bonne réponse est la proposition A : « $y = x$ ».`,
    r`**Étape 1 — Asymptote verticale.**
La fonction $f(x) = \dfrac{3x-1}{x+2}$ est définie sur $\mathbb{R} \setminus \{-2\}$. Quand $x$ tend vers $-2$, le numérateur tend vers $-7 \neq 0$ et le dénominateur vers $0$, donc $f(x)$ tend vers $\pm\infty$. La droite d'équation $x = -2$ est une asymptote verticale.

**Étape 2 — Asymptote horizontale.**
Pour $x \neq -2$,
$$f(x) = \frac{3(x+2) - 7}{x+2} = 3 - \frac{7}{x+2}.$$
Quand $x$ tend vers $\pm\infty$, $\dfrac{7}{x+2}$ tend vers $0$, donc $\lim_{x \to \pm\infty} f(x) = 3$ : la droite $y = 3$ est une asymptote horizontale.

**Étape 3 — Éliminer les autres propositions.**
- A a un signe faux pour l'abscisse ($x = 2$ au lieu de $x = -2$).
- C donne l'ordonnée à l'origine $f(0) = -\dfrac{1}{2}$ au lieu de la limite en l'infini.
- D échange les rôles de $x$ et $y$ : $x = 3$ et $y = -2$ ne conviennent pas.

> **Conclusion.** La bonne réponse est la proposition B : « $x = -2$ et $y = 3$ ».`,
    r`**Étape 1 — Écrire $f$ sous la forme $a + \dfrac{c}{x-2}$.**
Pour $x \neq 2$,
$$f(x) = \frac{5x+1}{x-2} = \frac{5(x-2) + 10 + 1}{x-2} = 5 + \frac{11}{x-2}.$$

**Étape 2 — Calculer la limite en $\pm\infty$.**
Quand $x$ tend vers $+\infty$ ou vers $-\infty$, $x - 2$ tend vers $\pm\infty$, donc $\dfrac{11}{x-2}$ tend vers $0$. Ainsi
$$\lim_{x \to \pm\infty} f(x) = 5.$$

**Étape 3 — Conclure.**
La droite d'équation $y = 5$ est l'asymptote horizontale à la courbe de $f$ (et $x = 2$ est l'asymptote verticale).

> **Conclusion.** L'ordonnée de l'asymptote horizontale est $\boxed{5}$.`,
    r`**Étape 1 — Calculer $f'(x)$.**
Pour $f(x) = \dfrac{2x-1}{x+3}$, avec $u(x) = 2x-1$, $u'(x) = 2$, $v(x) = x+3$, $v'(x) = 1$, on obtient pour $x \neq -3$ :
$$f'(x) = \frac{2(x+3) - (2x-1)}{(x+3)^2} = \frac{2x + 6 - 2x + 1}{(x+3)^2} = \frac{7}{(x+3)^2}.$$

**Étape 2 — Étudier le signe de $f'$.**
Pour tout $x \neq -3$, $(x+3)^2 > 0$ et $7 > 0$, donc $f'(x) > 0$.

**Étape 3 — Conclure sur le sens de variation.**
La fonction $f$ est strictement croissante sur $]-\infty\,;\,-3[$ (et aussi sur $]-3\,;\,+\infty[$). Elle n'est donc pas décroissante sur $]-\infty\,;\,-3[$.

> **Conclusion.** La réponse est « non ».`,
    r`**Étape 1 — Vérifier A et B.**
En $0$, le dénominateur s'annule et $f(x) = x + \dfrac{1}{x}$ tend vers $\pm\infty$ : la droite $x = 0$ est une asymptote verticale. A est vraie. De plus
$$f(x) - x = \frac{1}{x},$$
qui tend vers $0$ quand $x$ tend vers $+\infty$ ou vers $-\infty$ : la droite $y = x$ est une asymptote oblique aux deux bouts. B est vraie.

**Étape 2 — Vérifier C et éliminer D.**
Pour $x > 0$, $f(x) - x = \dfrac{1}{x} > 0$ : la courbe est au-dessus de l'asymptote. C est vraie. Pour $x < 0$, $\dfrac{1}{x} < 0$ : la courbe est en dessous de l'asymptote. D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « La droite d'équation $x=0$ est une asymptote verticale à la courbe de $f$. », la proposition B : « La droite d'équation $y=x$ est une asymptote oblique à la courbe de $f$ en $+\infty$ et en $-\infty$. » et la proposition C : « Pour $x>0$, la courbe de $f$ est au-dessus de l'asymptote $y=x$. ».`,
    r`**Étape 1 — Simplifier $f(x)$.**
Pour $x \neq -\dfrac{1}{2}$, on écrit
$$f(x) = \frac{4x-3}{2x+1} = \frac{2(2x+1) - 2 - 3}{2x+1} = 2 - \frac{5}{2x+1}.$$

**Étape 2 — Calculer la limite en $\pm\infty$.**
Quand $x$ tend vers $+\infty$ ou vers $-\infty$, $2x+1$ tend vers $\pm\infty$, donc $\dfrac{5}{2x+1}$ tend vers $0$. Ainsi
$$\lim_{x \to \pm\infty} f(x) = 2.$$

**Étape 3 — Conclure.**
La droite d'équation $y = 2$ est l'asymptote horizontale à la courbe de $f$ ; la droite $x = -\dfrac{1}{2}$ est son asymptote verticale.

> **Conclusion.** L'ordonnée de l'asymptote horizontale est $\boxed{2}$.`,
    r`**Étape 1 — Effectuer la division euclidienne des polynômes.**
On cherche $a$ et $b$ tels que $x^2 - 3x + 5 = (x-1)(ax+b) + c$. En posant $a = 1$, on a $(x-1)(x+b) = x^2 + (b-1)x - b$. Pour obtenir le coefficient $-3$ en $x$, il faut $b - 1 = -3$, soit $b = -2$. Alors $(x-1)(x-2) = x^2 - 3x + 2$ et le reste vaut $5 - 2 = 3$.

**Étape 2 — Écrire $f$ sous la forme $y_{\text{asymptote}} + \text{reste}$.**
Pour $x \neq 1$,
$$f(x) = \frac{x^2-3x+5}{x-1} = x - 2 + \frac{3}{x-1}.$$

**Étape 3 — Conclure.**
Quand $x$ tend vers $\pm\infty$, $\dfrac{3}{x-1}$ tend vers $0$, donc $f(x) - (x-2)$ tend vers $0$. La droite d'équation $y = x - 2$ est l'asymptote oblique à la courbe de $f$.

> **Conclusion.** La bonne réponse est la proposition C : « $y = x - 2$ ».`,
    r`**Étape 1 — Écrire $f(x)$ sous la forme $x + b + \dfrac{c}{x+1}$.**
On développe $(x+1)(x+4) = x^2 + 5x + 4$. Donc
$$x^2 + 5x + 2 = (x+1)(x+4) - 2.$$
Pour $x \neq -1$,
$$f(x) = \frac{x^2+5x+2}{x+1} = x + 4 - \frac{2}{x+1}.$$

**Étape 2 — Identifier l'asymptote oblique.**
Quand $x$ tend vers $\pm\infty$, $\dfrac{2}{x+1}$ tend vers $0$, donc $f(x) - (x+4)$ tend vers $0$. L'asymptote oblique a pour équation $y = x + 4$.

**Étape 3 — Lire $b$.**
En comparant avec $y = x + b$, on obtient $b = 4$. Contrôle : la droite $y = x+4$ passe par $(0\,;\,4)$.

> **Conclusion.** $b = \boxed{4}$.`,
    r`**Étape 1 — Simplifier $f(x)$.**
Pour $x \neq 0$,
$$f(x) = \frac{2x^2+3}{x} = \frac{2x^2}{x} + \frac{3}{x} = 2x + \frac{3}{x}.$$

**Étape 2 — Calculer $f(x) - 2x$.**
$$f(x) - 2x = \frac{3}{x}.$$
Quand $x$ tend vers $+\infty$ ou vers $-\infty$, $\dfrac{3}{x}$ tend vers $0$. La droite d'équation $y = 2x$ est donc une asymptote oblique à la courbe de $f$, en $+\infty$ comme en $-\infty$.

**Étape 3 — Conclure.**
L'équation est $y = 2x + 0$, donc $ax + b = 2x$ : on a $a = 2$ et $b = 0$. La droite $x = 0$ est par ailleurs une asymptote verticale.

> **Conclusion.** L'expression de l'asymptote oblique est $\boxed{2x}$.`,
    r`**Étape 1 — Écrire $f(x)$ sous la forme $x + 1 + \dfrac{2}{x-1}$.**
On a $(x-1)(x+1) = x^2 - 1$, donc $x^2 + 1 = (x-1)(x+1) + 2$. Pour $x \neq 1$,
$$f(x) = \frac{x^2+1}{x-1} = x + 1 + \frac{2}{x-1}.$$

**Étape 2 — Calculer $f(x) - (x+1)$.**
$$f(x) - (x+1) = \frac{2}{x-1}.$$
Quand $x$ tend vers $+\infty$, $x - 1$ tend vers $+\infty$ et $\dfrac{2}{x-1}$ tend vers $0$.

**Étape 3 — Conclure.**
La droite d'équation $y = x + 1$ est une asymptote oblique à la courbe de $f$ en $+\infty$ (et aussi en $-\infty$). La courbe admet donc bien une asymptote oblique en $+\infty$.

> **Conclusion.** La réponse est « oui ».`,
    r`**Étape 1 — Asymptotes verticale et horizontale.**
La fonction $f(x) = \dfrac{3x-2}{x+1}$ est définie sur $\mathbb{R} \setminus \{-1\}$. En $x = -1$, le numérateur vaut $-5 \neq 0$ et le dénominateur s'annule : $f(x) \to \pm\infty$, donc $x = -1$ est une asymptote verticale. A est vraie. D'autre part
$$f(x) = \frac{3(x+1) - 5}{x+1} = 3 - \frac{5}{x+1},$$
donc $\lim_{x \to \pm\infty} f(x) = 3$ : la droite $y = 3$ est une asymptote horizontale. B est vraie.

**Étape 2 — Éliminer C.**
Une asymptote oblique en $\pm\infty$ exigerait $\lim_{x \to \pm\infty} (f(x) - (ax+b)) = 0$ avec $a \neq 0$ ; or $f(x)$ tend vers $3$, donc toute droite oblique s'écarte de la courbe. C est fausse.

**Étape 3 — Vérifier D.**
Pour $x \neq -1$,
$$f'(x) = \frac{3(x+1) - (3x-2)}{(x+1)^2} = \frac{5}{(x+1)^2} > 0.$$
La fonction $f$ est strictement croissante sur $]-\infty\,;\,-1[$ (et sur $]-1\,;\,+\infty[$). D est vraie.

> **Conclusion.** Les bonnes réponses sont la proposition A : « La droite d'équation $x=-1$ est une asymptote verticale à la courbe de $f$. », la proposition B : « La droite d'équation $y=3$ est une asymptote horizontale à la courbe de $f$. » et la proposition D : « $f$ est strictement croissante sur $]-\infty\,;\,-1[$ ».`,
    r`**Étape 1 — Écrire $f(x)$ sous la forme d'une asymptote plus un reste.**
Pour $x \neq 1$, on développe $(x-1)^2 = x^2 - 2x + 1$, donc
$$x^2 - 2x + 4 = (x-1)^2 + 3.$$
En divisant par $x - 1$, on obtient
$$f(x) = \frac{x^2 - 2x + 4}{x - 1} = x - 1 + \frac{3}{x - 1}.$$

**Étape 2 — Identifier l'asymptote oblique et tester l'intersection.**
Quand $x$ tend vers $+\infty$ ou vers $-\infty$, $\dfrac{3}{x-1}$ tend vers $0$, donc $f(x) - (x-1)$ tend vers $0$. La droite d'équation $y = x - 1$ est donc l'asymptote oblique à la courbe de $f$.
Un point d'intersection vérifierait $f(x) = x - 1$, soit
$$x - 1 + \frac{3}{x-1} = x - 1 \iff \frac{3}{x-1} = 0,$$
ce qui est impossible car le numérateur $3$ n'est jamais nul. La courbe ne coupe donc jamais son asymptote oblique.

**Étape 3 — Éliminer les autres propositions.**
- En $x = 0$, $f(0) = \dfrac{4}{-1} = -4$, tandis que l'asymptote donne $y = 0 - 1 = -1$ : pas d'intersection en $0$.
- En $x = 2$, $f(2) = \dfrac{4 - 4 + 4}{1} = 4$, tandis que l'asymptote donne $y = 2 - 1 = 1$ : pas d'intersection en $2$.
- La valeur $x = 1$ est interdite, car elle annule le dénominateur.

> **Conclusion.** La bonne réponse est la proposition D : « Non, jamais, car $f(x) - (x-1) = \dfrac{3}{x-1}$ ne s'annule pas. ».`,
    r`**Étape 1 — Vérifier l'asymptote oblique.**
Pour $f(x) = \dfrac{x^3+1}{x^2+1}$ et $x \in \mathbb{R}$, on calcule
$$f(x) - x = \frac{x^3 + 1 - x(x^2 + 1)}{x^2 + 1} = \frac{x^3 + 1 - x^3 - x}{x^2 + 1} = \frac{1 - x}{x^2 + 1}.$$
Quand $x$ tend vers $+\infty$ ou vers $-\infty$, le numérateur est de degré $1$ et le dénominateur de degré $2$, donc $\dfrac{1-x}{x^2+1}$ tend vers $0$. La droite d'équation $y = x$ est bien une asymptote oblique à la courbe de $f$ aux deux bornes.

**Étape 2 — Résoudre l'équation $f(x) = x$.**
Comme $x^2 + 1 > 0$ pour tout réel $x$, l'équation $f(x) = x$ équivaut à
$$\frac{x^3+1}{x^2+1} = x \iff x^3 + 1 = x(x^2 + 1) \iff x^3 + 1 = x^3 + x \iff 1 = x.$$
La seule valeur possible est donc $x = 1$.

**Étape 3 — Contrôler le point obtenu.**
On a $f(1) = \dfrac{1^3+1}{1^2+1} = \dfrac{2}{2} = 1$. Le point de coordonnées $(1\,;\,1)$ appartient à la courbe et à la droite $y = x$ : c'est bien le point d'intersection. De plus $f(0) = 1 \neq 0$, donc il n'y a pas d'autre intersection en $0$.

> **Conclusion.** La courbe de $f$ coupe son asymptote oblique en $x = \boxed{1}$.`,
    r`**Étape 1 — Décomposer la fraction.**
On remarque que $(x+1)^2 = x^2 + 2x + 1$, donc
$$x^2 + 2x + 5 = (x+1)^2 + 4.$$
Pour $x \neq -1$, on peut alors écrire
$$f(x) = \frac{x^2+2x+5}{x+1} = \frac{(x+1)^2 + 4}{x+1} = x + 1 + \frac{4}{x+1}.$$

**Étape 2 — Identifier l'asymptote oblique.**
Quand $x$ tend vers $+\infty$ ou vers $-\infty$, $x + 1$ tend vers $\pm\infty$, donc $\dfrac{4}{x+1}$ tend vers $0$. Ainsi
$$f(x) - (x+1) = \frac{4}{x+1} \longrightarrow 0.$$
La droite d'équation $y = x + 1$ est donc l'asymptote oblique à la courbe de $f$ (en $+\infty$ comme en $-\infty$). La droite $x = -1$ est par ailleurs une asymptote verticale, car le numérateur vaut $4 \neq 0$ en $x = -1$.

**Étape 3 — Contrôler par une valeur.**
En $x = 0$, on a $f(0) = \dfrac{5}{1} = 5$. L'asymptote donne $y = 0 + 1 = 1$, et l'écart vaut $5 - 1 = 4 = \dfrac{4}{0+1}$, ce qui confirme la décomposition.

> **Conclusion.** L'expression de l'asymptote oblique est $y = \boxed{x+1}$.`,
    r`**Étape 1 — Simplifier $f(x)$ et identifier l'asymptote.**
Pour tout $x \neq 0$,
$$f(x) = \frac{x^2+1}{x} = \frac{x^2}{x} + \frac{1}{x} = x + \frac{1}{x}.$$
On en déduit
$$f(x) - x = \frac{1}{x}.$$
Quand $x$ tend vers $+\infty$ ou vers $-\infty$, $\dfrac{1}{x}$ tend vers $0$ : la droite d'équation $y = x$ est donc une asymptote oblique à la courbe de $f$.

**Étape 2 — Étudier la position relative pour $x < 0$.**
La position de la courbe par rapport à son asymptote est donnée par le signe de $f(x) - x = \dfrac{1}{x}$.
Pour $x < 0$, le quotient $\dfrac{1}{x}$ est strictement négatif, donc $f(x) - x < 0$, c'est-à-dire $f(x) < x$. La courbe de $f$ est située en dessous de la droite $y = x$. (Pour $x > 0$, en revanche, $\dfrac{1}{x} > 0$ et la courbe est au-dessus.)

**Étape 3 — Conclure.**
La courbe n'est pas située au-dessus de son asymptote pour $x < 0$ : elle est en dessous. La droite $x = 0$ est de plus une asymptote verticale.

> **Conclusion.** La réponse est « non ».`,
    r`**Étape 1 — Décomposer $f(x)$ et vérifier A.**
Pour $x \neq 2$, on développe $(x-2)(x-1) = x^2 - 3x + 2$, donc
$$x^2 - 3x + 3 = (x-2)(x-1) + 1.$$
En divisant par $x - 2$, on obtient
$$f(x) = \frac{x^2-3x+3}{x-2} = x - 1 + \frac{1}{x-2}.$$
Quand $x$ tend vers $+\infty$ ou vers $-\infty$, $\dfrac{1}{x-2}$ tend vers $0$, donc $f(x) - (x-1)$ tend vers $0$. La droite d'équation $y = x - 1$ est une asymptote oblique à la courbe de $f$ : A est vraie.

**Étape 2 — Vérifier B et C.**
En $x = 2$, le numérateur vaut $2^2 - 3 \times 2 + 3 = 4 - 6 + 3 = 1 \neq 0$ et le dénominateur s'annule. Donc $f(x)$ tend vers $-\infty$ quand $x$ tend vers $2$ par valeurs inférieures et vers $+\infty$ quand $x$ tend vers $2$ par valeurs supérieures : la droite $x = 2$ est une asymptote verticale. B est vraie.
Pour $x > 2$, on a $x - 2 > 0$, donc
$$f(x) - (x-1) = \frac{1}{x-2} > 0,$$
c'est-à-dire $f(x) > x - 1$ : la courbe est située au-dessus de son asymptote oblique. C est vraie.

**Étape 3 — Éliminer D.**
Quand $x$ tend vers $+\infty$, $f(x) = x - 1 + \dfrac{1}{x-2}$ tend vers $+\infty$ ; quand $x$ tend vers $-\infty$, $f(x)$ tend vers $-\infty$. La fonction n'a donc aucune limite finie en l'infini et la courbe n'admet pas d'asymptote horizontale. D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « La courbe de $f$ admet pour asymptote oblique la droite d'équation $y = x - 1$. », la proposition B : « La droite d'équation $x = 2$ est une asymptote verticale à la courbe de $f$. » et la proposition C : « Pour $x > 2$, la courbe de $f$ est située au-dessus de son asymptote oblique. ».`,
  ],
  "1re-etude-fonctions-p5-s0": [
    r`**Étape 1 — Poser la condition $u(x) \ge 0$.**
La fonction $f(x) = \sqrt{x-2}$ est définie si et seulement si le contenu de la racine est positif ou nul : $x - 2 \ge 0$.

**Étape 2 — Résoudre l'inéquation.**
$x - 2 \ge 0 \iff x \ge 2$. L'ensemble de définition est donc $[2\,;\,+\infty[$.

**Étape 3 — Éliminer les autres propositions.**
A oublie la condition : $f(0) = \sqrt{-2}$ n'existe pas. C exclut la valeur $2$, alors que $\sqrt{2-2} = 0$ est bien défini. D utilise la condition $x \ge -2$, qui donnerait un contenu négatif pour $x = 0$.

> **Conclusion.** La bonne réponse est la proposition B : « $[2\,;\,+\infty[$ ».`,
    r`**Étape 1 — Condition d'existence.**
La fonction $f(x) = \sqrt{3-2x}$ existe si et seulement si $3 - 2x \ge 0$.

**Étape 2 — Résoudre l'inéquation.**
$$3 - 2x \ge 0 \iff 3 \ge 2x \iff x \le \frac{3}{2}.$$
L'ensemble de définition est donc $\left]-\infty\,;\,\frac{3}{2}\right]$.

**Étape 3 — Lire la borne.**
La plus grande valeur de $x$ pour laquelle $f(x)$ existe est $\frac{3}{2} = 1{,}5$. En cette valeur, $f(x) = \sqrt{0} = 0$ existe bien.

> **Conclusion.** La plus grande valeur est $x = \boxed{\dfrac{3}{2}}$, soit $1{,}5$.`,
    r`**Étape 1 — Calculer le taux d'accroissement en $-1$.**
Pour $h > 0$,
$$\frac{f(-1+h) - f(-1)}{h} = \frac{\sqrt{h} - 0}{h} = \frac{\sqrt{h}}{h} = \frac{1}{\sqrt{h}}.$$

**Étape 2 — Étudier la limite.**
Quand $h \to 0^+$, on a $\sqrt{h} \to 0^+$, donc $\frac{1}{\sqrt{h}} \to +\infty$. Le taux d'accroissement n'a pas de limite finie.

**Étape 3 — Interpréter.**
La fonction $f$ n'est pas dérivable en $-1$ ; sa courbe admet une tangente verticale en ce point. La formule $\frac{u'}{2\sqrt{u}}$ ne s'applique que là où $u > 0$, ce qui n'est pas le cas en $x = -1$.

> **Conclusion.** La réponse est « non ».`,
    r`**Étape 1 — Vérifier le domaine de dérivabilité.**
Ici $u(x) = x^2+1$ est dérivable sur $\mathbb{R}$ et vérifie $u(x) \ge 1 > 0$ pour tout réel $x$. La fonction $f = \sqrt{u}$ est donc dérivable sur $\mathbb{R}$.

**Étape 2 — Appliquer la formule.**
Avec $u'(x) = 2x$,
$$f'(x) = \frac{u'(x)}{2\sqrt{u(x)}} = \frac{2x}{2\sqrt{x^2+1}} = \frac{x}{\sqrt{x^2+1}}.$$

**Étape 3 — Contrôler le signe.**
Le dénominateur est strictement positif, donc $f'(x)$ a le signe de $x$ : $f' < 0$ sur $]-\infty\,;\,0[$ et $f' > 0$ sur $]0\,;\,+\infty[$. C'est cohérent avec le minimum $f(0) = 1$.

> **Conclusion.** La fonction dérivée est $f'(x) = \boxed{x/\sqrt{x^2+1}}$.`,
    r`**Étape 1 — Justifier A et B.**
La racine carrée $\sqrt{X}$ n'existe que pour $X \ge 0$ : $f(x) = \sqrt{u(x)}$ est défini si et seulement si $x \in I$ et $u(x) \ge 0$. A est vraie. Sur un intervalle où $u > 0$ et où $u$ est dérivable, la composée $f = \sqrt{u}$ est dérivable et la formule donne $f'(x) = \frac{u'(x)}{2\sqrt{u(x)}}$. B est vraie.

**Étape 2 — Réfuter C.**
La formule contient $\sqrt{u(x)}$ au dénominateur : elle n'a de sens que si $u(x) \neq 0$. En un point où $u(x) = 0$, $f$ n'est pas nécessairement dérivable, comme le montre $f(x) = \sqrt{x}$ en $0$. C est fausse.

**Étape 3 — Justifier D.**
En un point où $u$ s'annule, le taux d'accroissement de $f$ peut tendre vers $+\infty$ : la courbe admet alors une tangente verticale, comme $\sqrt{x}$ en $0$. D est vraie.

> **Conclusion.** Les bonnes réponses sont les propositions A : « L'ensemble de définition de $f$ est l'ensemble des $x \in I$ tels que $u(x) \ge 0$. », B : « Là où $u(x) > 0$ et où $u$ est dérivable, $f$ est dérivable et $f'(x) = \dfrac{u'(x)}{2\sqrt{u(x)}}$. » et D : « En un point où $u$ s'annule, la courbe de $f$ peut admettre une tangente verticale. ».`,
    r`**Étape 1 — Identifier $u$.**
On pose $u(x) = 4x+1$, donc $u'(x) = 4$. Pour $x > -\frac{1}{4}$, on a $u(x) > 0$.

**Étape 2 — Appliquer la formule.**
$$f'(x) = \frac{u'(x)}{2\sqrt{u(x)}} = \frac{4}{2\sqrt{4x+1}} = \frac{2}{\sqrt{4x+1}}.$$

**Étape 3 — Éliminer les distracteurs.**
B oublie de simplifier $\frac{4}{2} = 2$. C divise deux fois par $2$ (par $2$ puis par $2$ dans la racine). D oublie le facteur $2$ du numérateur. La bonne réponse est A.

> **Conclusion.** La bonne réponse est la proposition A : « $\dfrac{2}{\sqrt{4x+1}}$ ».`,
    r`**Étape 1 — Dériver $f$.**
Avec $u(x) = x^2+9 > 0$ et $u'(x) = 2x$,
$$f'(x) = \frac{2x}{2\sqrt{x^2+9}} = \frac{x}{\sqrt{x^2+9}}.$$

**Étape 2 — Évaluer en $x = 4$.**
$$f'(4) = \frac{4}{\sqrt{4^2+9}} = \frac{4}{\sqrt{25}} = \frac{4}{5} = 0{,}8.$$

**Étape 3 — Contrôler.**
Le nombre $f'(4) = 0{,}8$ est positif, donc $f$ est croissante en $4$. De plus $4^2+9 = 25 > 0$, donc $f$ est bien dérivable en $4$.

> **Conclusion.** On a $f'(4) = \boxed{0{,}8}$.`,
    r`**Étape 1 — Calculer le taux d'accroissement en $0$.**
Pour $h > 0$,
$$\frac{f(h) - f(0)}{h} = \frac{(h+1)\sqrt{h} - 0}{h} = \frac{h+1}{\sqrt{h}}.$$

**Étape 2 — Passer à la limite.**
Quand $h \to 0^+$, on a $h + 1 \to 1$ et $\sqrt{h} \to 0^+$, donc $\frac{h+1}{\sqrt{h}} \to +\infty$. Le taux d'accroissement n'a pas de limite finie.

**Étape 3 — Interpréter.**
La fonction $f$ n'est pas dérivable en $0$ ; sa courbe admet une tangente verticale en $0$. Sur $]0\,;\,+\infty[$, en revanche, $f'(x) = \sqrt{x} + \frac{x+1}{2\sqrt{x}} = \frac{3x+1}{2\sqrt{x}} > 0$.

> **Conclusion.** La réponse est « non ».`,
    r`**Étape 1 — Poser $u(x) = 3-2x$.**
On a $u'(x) = -2$. Pour $x < \frac{3}{2}$, on a $u(x) > 0$ : la fonction $f$ est dérivable sur $\left]-\infty\,;\,\frac{3}{2}\right[$.

**Étape 2 — Appliquer la formule.**
$$f'(x) = \frac{u'(x)}{2\sqrt{u(x)}} = \frac{-2}{2\sqrt{3-2x}} = -\frac{1}{\sqrt{3-2x}}.$$

**Étape 3 — Contrôler le signe.**
Pour $x < \frac{3}{2}$, on a $\sqrt{3-2x} > 0$, donc $f'(x) < 0$. La fonction $f$ est strictement décroissante sur $\left]-\infty\,;\,\frac{3}{2}\right]$ (elle est continue en $\frac{3}{2}$).

> **Conclusion.** On a $f'(x) = \boxed{-1/\sqrt{3-2x}}$.`,
    r`**Étape 1 — Vérifier A.**
Sur $]4\,;\,+\infty[$, on a $u(x) = x - 4 > 0$ et $u'(x) = 1$. Donc $f$ est dérivable sur $]4\,;\,+\infty[$ avec $f'(x) = \frac{1}{2\sqrt{x-4}}$. A est vraie.

**Étape 2 — Vérifier B.**
Sur $\left[-\frac{1}{2}\,;\,+\infty\right[$, le contenu $2x+1$ s'annule en $x = -\frac{1}{2}$. En ce point, le taux d'accroissement de $\sqrt{2x+1}$ tend vers $+\infty$ : $f$ n'est pas dérivable en $-\frac{1}{2}$. B est fausse.

**Étape 3 — Vérifier C et D.**
Pour C, $u(x) = x^2+1 \ge 1 > 0$ sur $\mathbb{R}$ : $f$ est dérivable sur $\mathbb{R}$ et $f'(x) = \frac{x}{\sqrt{x^2+1}}$. C est vraie.
Pour D, sur $]-\infty\,;\,3[$, on a $3 - x > 0$ : $f$ est dérivable sur cet intervalle avec $f'(x) = -\frac{1}{2\sqrt{3-x}}$. D est vraie.

> **Conclusion.** Les bonnes réponses sont les propositions A : « $f(x) = \sqrt{x-4}$ sur $]4\,;\,+\infty[$ », C : « $f(x) = \sqrt{x^2+1}$ sur $\mathbb{R}$ » et D : « $f(x) = \sqrt{3-x}$ sur $]-\infty\,;\,3[$ ».`,
    r`**Étape 1 — Dériver $f$.**
Avec $u(x) = x^2+1 \ge 1 > 0$ et $u'(x) = 2x$, la fonction $f$ est dérivable sur $\mathbb{R}$ et
$$f'(x) = \frac{2x}{2\sqrt{x^2+1}} = \frac{x}{\sqrt{x^2+1}}.$$
La proposition B est fausse (signe opposé).

**Étape 2 — Étudier le signe de $f'$.**
Le dénominateur $\sqrt{x^2+1}$ est strictement positif, donc $f'(x)$ a le signe de $x$ : $f' < 0$ sur $]-\infty\,;\,0[$ et $f' > 0$ sur $]0\,;\,+\infty[$.

**Étape 3 — Dresser le tableau de variations.**
$f$ est strictement décroissante sur $]-\infty\,;\,0]$ et strictement croissante sur $[0\,;\,+\infty[$ : A et D sont fausses. Elle admet un minimum global en $0$, égal à $f(0) = \sqrt{0+1} = 1$. C est vraie.

> **Conclusion.** La bonne réponse est la proposition C : « $f$ admet un minimum global égal à $1$ en $x = 0$. ».`,
    r`**Étape 1 — Calculer $f'(x)$ pour $x > 0$.**
Par la règle du produit, avec $u(x) = x$ et $v(x) = \sqrt{x}$ :
$$f'(x) = 1 \times \sqrt{x} + x \times \frac{1}{2\sqrt{x}} = \sqrt{x} + \frac{x}{2\sqrt{x}}.$$

**Étape 2 — Simplifier.**
Comme $x = (\sqrt{x})^2$, on a $\frac{x}{2\sqrt{x}} = \frac{\sqrt{x}}{2}$, donc
$$f'(x) = \sqrt{x} + \frac{\sqrt{x}}{2} = \frac{3}{2}\sqrt{x}.$$

**Étape 3 — Évaluer en $x = 4$.**
$$f'(4) = \frac{3}{2} \times \sqrt{4} = \frac{3}{2} \times 2 = 3.$$
On vérifie que $f$ n'est pas dérivable en $0$ (tangente verticale), mais qu'elle l'est en $4$.

> **Conclusion.** On a $f'(4) = \boxed{3}$.`,
    r`**Étape 1 — Dériver $f$ sur $\mathbb{R}$.**
Avec $u(x) = x^2+1 \ge 1 > 0$ et $u'(x) = 2x$,
$$f'(x) = \frac{2x}{2\sqrt{x^2+1}} = \frac{x}{\sqrt{x^2+1}}.$$

**Étape 2 — Évaluer en $x = 0$.**
$$f'(0) = \frac{0}{\sqrt{0^2+1}} = \frac{0}{1} = 0.$$

**Étape 3 — Conclure sur le signe.**
Le nombre $f'(0) = 0$ n'est pas strictement positif : il est nul. La dérivée change de signe en $0$ (négative avant, positive après), ce qui traduit le minimum de $f$ en $0$.

> **Conclusion.** La réponse est « non ».`,
    r`**Étape 1 — Appliquer la règle du produit.**
Posons $u(x) = x+1$, donc $u'(x) = 1$, et $v(x) = \sqrt{x}$, donc $v'(x) = \frac{1}{2\sqrt{x}}$. Pour $x > 0$,
$$f'(x) = 1 \times \sqrt{x} + (x+1) \times \frac{1}{2\sqrt{x}}.$$

**Étape 2 — Mettre au même dénominateur $2\sqrt{x}$.**
$$f'(x) = \frac{2x}{2\sqrt{x}} + \frac{x+1}{2\sqrt{x}} = \frac{2x + x + 1}{2\sqrt{x}} = \frac{3x+1}{2\sqrt{x}}.$$

**Étape 3 — Contrôler le signe.**
Pour $x > 0$, on a $3x+1 > 0$ et $2\sqrt{x} > 0$, donc $f'(x) > 0$. La fonction $f$ est strictement croissante sur $]0\,;\,+\infty[$, donc sur $[0\,;\,+\infty[$ par continuité en $0$.

> **Conclusion.** On a $f'(x) = \boxed{(3x+1)/(2\sqrt{x})}$.`,
    r`**Étape 1 — Justifier A.**
$f(x)$ existe si et seulement si $3 - 2x \ge 0$, c'est-à-dire $x \le \frac{3}{2}$. L'ensemble de définition est donc $\left]-\infty\,;\,\frac{3}{2}\right]$. A est vraie.

**Étape 2 — Justifier B et C.**
Pour $x < \frac{3}{2}$, on a $u(x) = 3-2x > 0$ et $u'(x) = -2$. La fonction $f$ est donc dérivable sur $\left]-\infty\,;\,\frac{3}{2}\right[$ avec
$$f'(x) = \frac{-2}{2\sqrt{3-2x}} = -\frac{1}{\sqrt{3-2x}}.$$
B et C sont vraies.

**Étape 3 — Réfuter D.**
Sur $\left]-\infty\,;\,\frac{3}{2}\right[$, on a $\sqrt{3-2x} > 0$, donc $f'(x) < 0$ : $f$ est strictement décroissante (et continue en $\frac{3}{2}$), pas croissante. D est fausse.

> **Conclusion.** Les bonnes réponses sont les propositions A : « L'ensemble de définition de $f$ est $\left]-\infty\,;\,\dfrac{3}{2}\right]$. », B : « $f$ est dérivable sur $\left]-\infty\,;\,\dfrac{3}{2}\right[$. » et C : « Pour tout $x < \dfrac{3}{2}$, $f'(x) = -\dfrac{1}{\sqrt{3-2x}}$. ».`,
    r`**Étape 1 — Dériver $f$ sur $]0\,;\,+\infty[$.**
$$f'(x) = \frac{1}{2\sqrt{x}} - 1 = \frac{1 - 2\sqrt{x}}{2\sqrt{x}}.$$

**Étape 2 — Étudier le signe.**
Le dénominateur $2\sqrt{x}$ est strictement positif. On a
$$f'(x) = 0 \iff 1 - 2\sqrt{x} = 0 \iff \sqrt{x} = \frac{1}{2} \iff x = \frac{1}{4}.$$
Pour $0 < x < \frac{1}{4}$, $1 - 2\sqrt{x} > 0$ donc $f' > 0$ ; pour $x > \frac{1}{4}$, $f' < 0$.

**Étape 3 — Calculer le maximum.**
$f$ est continue sur $[0\,;\,+\infty[$ et strictement croissante sur $[0\,;\,\frac{1}{4}]$ puis strictement décroissante sur $[\frac{1}{4}\,;\,+\infty[$. Le maximum est atteint en $x = \frac{1}{4}$ et vaut
$$f\left(\frac{1}{4}\right) = \sqrt{\frac{1}{4}} - \frac{1}{4} = \frac{1}{2} - \frac{1}{4} = \frac{1}{4}.$$

> **Conclusion.** La bonne réponse est la proposition A : « $\dfrac{1}{4}$ ».`,
    r`**Étape 1 — Dériver sur $]-1\,;\,1[$.**
Posons $u(x) = x$ et $v(x) = \sqrt{1-x^2}$. Alors $u'(x) = 1$ et $v'(x) = \frac{-2x}{2\sqrt{1-x^2}} = -\frac{x}{\sqrt{1-x^2}}$. Donc
$$f'(x) = \sqrt{1-x^2} - \frac{x^2}{\sqrt{1-x^2}} = \frac{1 - x^2 - x^2}{\sqrt{1-x^2}} = \frac{1 - 2x^2}{\sqrt{1-x^2}}.$$

**Étape 2 — Étudier le signe.**
Sur $]-1\,;\,1[$, le dénominateur est strictement positif. $f'(x) > 0 \iff 1 - 2x^2 > 0 \iff |x| < \frac{\sqrt{2}}{2}$. Ainsi $f$ est croissante sur $\left[-\frac{\sqrt{2}}{2}\,;\,\frac{\sqrt{2}}{2}\right]$ et décroissante sur $\left[-1\,;\,-\frac{\sqrt{2}}{2}\right]$ et sur $\left[\frac{\sqrt{2}}{2}\,;\,1\right]$.

**Étape 3 — Calculer le maximum.**
Le maximum est atteint en $x = \frac{\sqrt{2}}{2}$ :
$$f\left(\frac{\sqrt{2}}{2}\right) = \frac{\sqrt{2}}{2}\sqrt{1 - \frac{1}{2}} = \frac{\sqrt{2}}{2} \times \frac{\sqrt{2}}{2} = \frac{1}{2}.$$
On vérifie que $f\left(-\frac{\sqrt{2}}{2}\right) = -\frac{1}{2}$ et que $f(-1) = f(1) = 0$.

> **Conclusion.** Le maximum de $f$ sur $[-1\,;\,1]$ est $\boxed{0{,}5}$.`,
    r`**Étape 1 — Dériver sur $]0\,;\,+\infty[$.**
Par la règle du produit,
$$f'(x) = \sqrt{x} + \frac{x+1}{2\sqrt{x}} = \frac{2x + x + 1}{2\sqrt{x}} = \frac{3x+1}{2\sqrt{x}}.$$

**Étape 2 — Étudier le signe.**
Pour tout $x > 0$, on a $3x+1 > 0$ et $2\sqrt{x} > 0$, donc $f'(x) > 0$. La fonction $f$ est strictement croissante sur $]0\,;\,+\infty[$.

**Étape 3 — Prolonger en $0$.**
La fonction $f$ est continue sur $[0\,;\,+\infty[$ (produit de fonctions continues, et $x \mapsto \sqrt{x}$ est continue sur $[0\,;\,+\infty[$). Une fonction continue sur $[0\,;\,+\infty[$ et strictement croissante sur $]0\,;\,+\infty[$ est strictement croissante sur $[0\,;\,+\infty[$. Le fait que $f$ ne soit pas dérivable en $0$ ne change rien à la monotonie.

> **Conclusion.** La réponse est « oui ».`,
    r`**Étape 1 — Réfuter A.**
En un point où $u(x) = 0$, la formule $\frac{u'}{2\sqrt{u}}$ n'est pas définie et $f$ peut ne pas être dérivable : $f(x) = \sqrt{x}$ n'est pas dérivable en $0$, car le taux d'accroissement $\frac{\sqrt{h}}{h} = \frac{1}{\sqrt{h}}$ tend vers $+\infty$. A est fausse.

**Étape 2 — Justifier B et C.**
Pour B, si $u$ est dérivable et $u > 0$ sur $I$, la composée $f = \sqrt{u}$ est dérivable sur $I$ et la formule de dérivation donne $f'(x) = \frac{u'(x)}{2\sqrt{u(x)}}$. B est vraie.
Pour C, $f' > 0$ sur $]a\,;\,+\infty[$ entraîne que $f$ est strictement croissante sur $]a\,;\,+\infty[$. La continuité en $a$ permet de prolonger la croissance à $[a\,;\,+\infty[$ : pour $a < x < y$, on a $f(a) \le f(x) < f(y)$. C est vraie.

**Étape 3 — Justifier D.**
Pour $f(x) = \sqrt{x^2+1}$, on a $f'(x) = \frac{2x}{2\sqrt{x^2+1}} = \frac{x}{\sqrt{x^2+1}}$. Le dénominateur est positif, donc $f'(x)$ a le signe de $x$ : négatif pour $x < 0$, positif pour $x > 0$. La dérivée change bien de signe en $0$. D est vraie.

> **Conclusion.** Les bonnes réponses sont les propositions B : « Si $u$ est dérivable et strictement positive sur un intervalle $I$, alors $f(x) = \sqrt{u(x)}$ est dérivable sur $I$ et $f'(x) = \dfrac{u'(x)}{2\sqrt{u(x)}}$. », C : « Si $f$ est continue sur $[a\,;\,+\infty[$, dérivable sur $]a\,;\,+\infty[$ et si $f'(x) > 0$ pour tout $x > a$, alors $f$ est strictement croissante sur $[a\,;\,+\infty[$. » et D : « Pour $f(x) = \sqrt{x^2+1}$, on a $f'(x) = \dfrac{x}{\sqrt{x^2+1}}$ et $f'$ change de signe en $x = 0$. ».`,
    r`**Étape 1 — Appliquer la règle du produit.**
Posons $u(x) = 2x-1$ et $v(x) = \sqrt{x+1}$. Pour $x > -1$, on a $u'(x) = 2$ et $v'(x) = \frac{1}{2\sqrt{x+1}}$. Donc
$$f'(x) = 2\sqrt{x+1} + \frac{2x-1}{2\sqrt{x+1}}.$$

**Étape 2 — Réduire au même dénominateur $2\sqrt{x+1}$.**
$$f'(x) = \frac{4(x+1)}{2\sqrt{x+1}} + \frac{2x-1}{2\sqrt{x+1}} = \frac{4x + 4 + 2x - 1}{2\sqrt{x+1}} = \frac{6x+3}{2\sqrt{x+1}}.$$

**Étape 3 — Contrôler.**
Le numérateur se factorise en $6x+3 = 3(2x+1)$. Pour $x > -1$, le dénominateur est strictement positif, donc $f'(x)$ a le signe de $2x+1$, qui s'annule en $x = -\frac{1}{2}$ : $f$ est décroissante sur $\left[-1\,;\,-\frac{1}{2}\right]$ puis croissante sur $\left[-\frac{1}{2}\,;\,+\infty\right[$.

> **Conclusion.** On a $f'(x) = \boxed{(6x+3)/(2\sqrt{x+1})}$.`,
  ],
  "1re-etude-fonctions-p6-s0": [
    r`**Étape 1 — Énoncer le TVI.**
Si $f$ est continue sur $[a\,;\,b]$ et si $k$ est compris entre $f(a)$ et $f(b)$, alors l'équation $f(x)=k$ admet au moins une solution dans $[a\,;\,b]$. Les deux hypothèses sont donc la continuité de $f$ sur $[a\,;\,b]$ et la position de $k$ entre $f(a)$ et $f(b)$.

**Étape 2 — Identifier la bonne proposition.**
La proposition A reprend exactement ces deux conditions : c'est elle qui permet d'appliquer le théorème.

**Étape 3 — Éliminer les autres propositions.**
B omet la continuité : une fonction croissante peut avoir un saut et manquer la valeur $k$. C omet aussi la continuité. D oublie que $k$ doit être compris entre $f(a)$ et $f(b)$.

> **Conclusion.** La bonne réponse est la proposition A : « $f$ est continue sur $[a\,;\,b]$ et $k$ est compris entre $f(a)$ et $f(b)$. ».`,
    r`**Étape 1 — Vérifier les hypothèses du TVI.**
La fonction $f(x)=2x+1$ est affine, donc continue sur $[0\,;\,3]$. De plus $f(0)=1$ et $f(3)=7$. Le réel $4$ est bien compris entre $1$ et $7$ : le TVI s'applique.

**Étape 2 — Résoudre l'équation.**
$$2x+1=4 \iff 2x=3 \iff x=\frac32=1.5.$$

**Étape 3 — Vérifier l'appartenance à l'intervalle.**
$1.5$ appartient bien à $[0\,;\,3]$. C'est la solution garantie par le théorème.

> **Conclusion.** La solution cherchée est $x=\boxed{1.5}$.`,
    r`**Étape 1 — Rappeler l'énoncé du TVI.**
Si $f$ est continue sur $[a\,;\,b]$ et si $k$ est compris entre $f(a)$ et $f(b)$, alors l'équation $f(x)=k$ admet au moins une solution dans $[a\,;\,b]$. Le théorème affirme donc l'existence d'une solution, c'est-à-dire qu'il y en a une au moins.

**Étape 2 — Ce que le TVI ne dit pas.**
Le TVI ne permet pas de conclure à l'unicité : il peut y avoir plusieurs solutions. Par exemple, $x^2=\frac14$ admet deux solutions sur $[-1\,;\,1]$, à savoir $\frac12$ et $-\frac12$.

**Étape 3 — Conclure.**
Pour obtenir l'unicité, il faut ajouter l'hypothèse de stricte monotonie (corollaire du TVI). Le mot attendu est « existence ».

> **Conclusion.** La réponse est « existence » : le TVI garantit l'existence d'au moins une solution, pas son unicité.`,
    r`**Étape 1 — Vérifier les hypothèses.**
La fonction $f(x)=x^3$ est continue sur $[0\,;\,2]$. On a $f(0)=0$ et $f(2)=8$. Le réel $\frac18$ est compris entre $0$ et $8$ : le TVI garantit au moins une solution dans $[0\,;\,2]$.

**Étape 2 — Résoudre l'équation.**
$$x^3=\frac18 \iff x=\frac12=0.5.$$

**Étape 3 — Vérifier.**
On a bien $\left(\frac12\right)^3=\frac18$ et $0.5 \in [0\,;\,2]$. La solution garantie par le théorème est donc $0.5$.

> **Conclusion.** La solution cherchée est $x=\boxed{0.5}$.`,
    r`**Étape 1 — Appliquer le TVI.**
$f$ est continue sur $[1\,;\,4]$, avec $f(1)=2$ et $f(4)=10$. Le réel $6$ est compris entre $2$ et $10$ : d'après le TVI, l'équation $f(x)=6$ admet au moins une solution dans $[1\,;\,4]$. C'est la proposition D.

**Étape 2 — Éliminer A et C.**
$6$ étant compris entre $f(1)$ et $f(4)$, l'équation $f(x)=6$ admet au moins une solution : A est fausse. Le réel $12$ n'est pas compris entre $2$ et $10$ : le TVI ne permet rien d'affirmer pour $f(x)=12$, donc C est fausse.

**Étape 3 — Éliminer B.**
Rien ne dit que $f$ est strictement monotone sur $[1\,;\,4]$ : le TVI ne permet pas de conclure à l'unicité. B est fausse.

> **Conclusion.** La bonne réponse est la proposition D : « L'équation $f(x)=6$ admet au moins une solution dans $[1\,;\,4]$. ».`,
    r`**Étape 1 — Vérifier les hypothèses du TVI.**
Sur $[1\,;\,4]$, le dénominateur $x$ ne s'annule pas : $f(x)=\frac1x$ est continue sur $[1\,;\,4]$. De plus $f(1)=1$ et $f(4)=\frac14$. Le réel $\frac12$ est compris entre $\frac14$ et $1$ : le TVI s'applique.

**Étape 2 — Résoudre l'équation.**
$$\frac1x=\frac12 \iff x=2.$$

**Étape 3 — Vérifier.**
$2$ appartient bien à $[1\,;\,4]$ et $\frac{1}{2}=\frac12$. La solution garantie par le théorème est donc $2$.

> **Conclusion.** La solution cherchée est $x=\boxed{2}$.`,
    r`**Étape 1 — Pourquoi le TVI donne au moins une solution.**
La fonction $f(x)=x^2$ est continue sur $[-1\,;\,0]$ avec $f(-1)=1$ et $f(0)=0$. Comme $\frac14$ est compris entre $0$ et $1$, le TVI donne au moins une solution de $x^2=\frac14$ dans $[-1\,;\,0]$ (c'est $-\frac12$). De même, sur $[0\,;\,1]$, il en donne au moins une (c'est $\frac12$).

**Étape 2 — Pourquoi l'unicité échoue.**
Sur $[-1\,;\,1]$, la fonction $x \mapsto x^2$ n'est pas monotone : elle décroît sur $[-1\,;\,0]$ puis croît sur $[0\,;\,1]$. Le TVI s'applique sur chaque intervalle et fournit deux solutions distinctes. C'est la proposition C.

**Étape 3 — Éliminer les autres propositions.**
A est fausse : un polynôme est continu. B est fausse : $\frac14 \in [0\,;\,1]$. D est fausse : le TVI s'applique à toute fonction continue.

> **Conclusion.** La bonne réponse est la proposition C : « Parce que $f$ n'est pas monotone sur $[-1\,;\,1]$ : le TVI s'applique séparément sur $[-1\,;\,0]$ et sur $[0\,;\,1]$ et donne deux solutions. ».`,
    r`**Étape 1 — Rappeler le TVI.**
Le théorème des valeurs intermédiaires s'applique à une fonction $f$ continue sur un intervalle $[a\,;\,b]$ : si $k$ est compris entre $f(a)$ et $f(b)$, alors l'équation $f(x)=k$ admet au moins une solution dans $[a\,;\,b]$.

**Étape 2 — Pourquoi la continuité est indispensable.**
Si $f$ n'est pas continue, sa courbe peut « sauter » par-dessus la valeur $k$ sans jamais la prendre. Par exemple, avec $f(0)=-1$ et $f(x)=\frac1x$ pour $x>0$, on a $f(0)<0<f(2)$ pourtant l'équation $f(x)=0$ n'a aucune solution sur $[0\,;\,2]$.

**Étape 3 — Conclure.**
La fonction doit donc être continue sur tout l'intervalle $[a\,;\,b]$. Le mot attendu est « continue ».

> **Conclusion.** La réponse est « continue » : le TVI exige que $f$ soit continue sur $[a\,;\,b]$.`,
    r`**Étape 1 — Vérifier les hypothèses.**
La fonction $f(x)=x^3+x$ est un polynôme, donc continue sur $[0\,;\,2]$. On a $f(0)=0$ et $f(2)=8+2=10$. Le réel $2$ est compris entre $0$ et $10$ : le TVI s'applique.

**Étape 2 — Trouver une solution.**
On cherche $x \in [0\,;\,2]$ tel que $x^3+x=2$. En essayant $x=1$ :
$$1^3+1=1+1=2.$$
Donc $x=1$ est une solution.

**Étape 3 — Vérifier.**
$1$ appartient bien à $[0\,;\,2]$. Le TVI garantit l'existence d'au moins une solution ; $x=1$ en est une.

> **Conclusion.** La solution cherchée est $x=\boxed{1}$.`,
    r`**Étape 1 — Vérifier A et B.**
A : $f$ est continue sur $[0\,;\,2]$, $f(0)=-1$ et $f(2)=3$. Le réel $k=1$ est compris entre $-1$ et $3$ : le TVI s'applique. A est vraie. B : $f$ est continue sur $[1\,;\,3]$, $f(1)=5$ et $f(3)=2$. Le réel $k=4$ est compris entre $2$ et $5$ : le TVI s'applique. B est vraie.

**Étape 2 — Éliminer C.**
C : $f$ est continue sur $[0\,;\,1]$, avec $f(0)=1$ et $f(1)=3$. Le réel $k=0$ n'est pas compris entre $1$ et $3$ : le TVI ne s'applique pas. C est fausse.

**Étape 3 — Vérifier D.**
D : $f$ est continue sur $[0\,;\,2]$, $f(0)=1$ et $f(2)=4$. Le réel $k=2$ est compris entre $1$ et $4$ : le TVI s'applique. D est vraie.

> **Conclusion.** Les bonnes réponses sont les propositions A : « $f$ est continue sur $[0\,;\,2]$, $f(0)=-1$, $f(2)=3$ et $k=1$. », B : « $f$ est continue sur $[1\,;\,3]$, $f(1)=5$, $f(3)=2$ et $k=4$. » et D : « $f$ est continue sur $[0\,;\,2]$, $f(0)=1$, $f(2)=4$ et $k=2$. ».`,
    r`**Étape 1 — Appliquer le TVI.**
$f$ est continue sur $\mathbb{R}$ (c'est un polynôme). Sur $[1\,;\,2]$, $f(1)=-1$ et $f(2)=7$. Le réel $0$ est compris entre $-1$ et $7$ : d'après le TVI, l'équation $f(x)=0$ admet au moins une solution $\alpha$ dans $[1\,;\,2]$.

**Étape 2 — Préciser l'intervalle.**
On a $f(1)=-1 \ne 0$ et $f(2)=7 \ne 0$, donc $\alpha$ n'est égal ni à $1$ ni à $2$. Ainsi $\alpha \in ]1\,;\,2[$ : on a $1<\alpha<2$.

**Étape 3 — Lire la partie entière.**
Tout réel strictement compris entre $1$ et $2$ a pour partie entière $1$.

> **Conclusion.** La partie entière de $\alpha$ est $\boxed{1}$.`,
    r`**Étape 1 — Vérifier les hypothèses.**
La fonction $f(x)=\sqrt{x+1}$ est continue sur $[0\,;\,15]$ car $x+1 \ge 1>0$. De plus $f(0)=1$ et $f(15)=\sqrt{16}=4$. Le réel $3$ est compris entre $1$ et $4$ : le TVI s'applique.

**Étape 2 — Résoudre l'équation.**
$$\sqrt{x+1}=3 \iff x+1=9 \iff x=8.$$

**Étape 3 — Vérifier.**
$8$ appartient bien à $[0\,;\,15]$ et $\sqrt{8+1}=\sqrt9=3$. La solution garantie par le théorème est donc $8$.

> **Conclusion.** La solution cherchée est $x=\boxed{8}$.`,
    r`**Étape 1 — Vérifier les valeurs aux bornes.**
On a $f(0)=-1<0$ et $f(2)=\frac12>0$. Le réel $0$ est bien compris entre $f(0)$ et $f(2)$ : de ce point de vue, rien n'empêche le TVI de s'appliquer.

**Étape 2 — Identifier la rupture de continuité.**
Pour $x>0$, $f(x)=\frac1x$ tend vers $+\infty$ quand $x$ tend vers $0^+$, alors que $f(0)=-1$. La fonction n'est donc pas continue en $0$, et par suite pas continue sur l'intervalle $[0\,;\,2]$ tout entier. L'hypothèse de continuité du TVI n'est pas satisfaite : c'est la proposition A.

**Étape 3 — Éliminer les autres propositions.**
B et C sont fausses d'après l'étape 1. D est fausse et sans rapport avec l'hypothèse du TVI. On remarque d'ailleurs que $\frac1x=0$ n'a aucune solution pour $x>0$.

> **Conclusion.** La bonne réponse est la proposition A : « Parce que $f$ n'est pas continue en $0$. ».`,
    r`**Étape 1 — Vérifier A et B.**
A : $f(x)=x^2-2$ est continue sur $[0\,;\,2]$, avec $f(0)=-2<0$ et $f(2)=2>0$. Le réel $0$ est compris entre $f(0)$ et $f(2)$ : le TVI s'applique, A est vraie.
B : $f(x)=x^2+1 \ge 1>0$ sur $[-1\,;\,1]$, donc $0$ n'est pas compris entre $f(-1)=2$ et $f(1)=2$ : le TVI ne s'applique pas, B est fausse.

**Étape 2 — Vérifier C.**
C : $f(x)=\sqrt{x}-1$ est continue sur $[0\,;\,4]$, avec $f(0)=-1<0$ et $f(4)=1>0$. Le réel $0$ est compris entre $f(0)$ et $f(4)$ : le TVI s'applique, C est vraie.

**Étape 3 — Éliminer D.**
D : $f(x)=\frac1x$ n'est pas définie en $0$, donc pas continue sur $[-1\,;\,1]$ : le TVI ne s'applique pas, D est fausse.

> **Conclusion.** Les bonnes réponses sont les propositions A : « $f(x)=x^2-2$ sur $[0\,;\,2]$ » et C : « $f(x)=\sqrt{x}-1$ sur $[0\,;\,4]$ ».`,
    r`**Étape 1 — Calculer les valeurs aux bornes.**
La fonction $f(x)=x^2+mx$ est un polynôme, donc continue sur $[0\,;\,2]$. On a
$$f(0)=0, \qquad f(2)=4+2m.$$

**Étape 2 — Traduire la condition du TVI.**
Pour $k=3$, le TVI garantit une solution de $f(x)=3$ dans $[0\,;\,2]$ si $3$ est compris entre $f(0)=0$ et $f(2)=4+2m$. Comme $3>0$, cela équivaut à
$$4+2m \ge 3 \iff 2m \ge -1 \iff m \ge -0.5.$$

**Étape 3 — Vérifier la valeur minimale.**
Pour $m=-0.5$, $f(2)=4-1=3$ : l'équation $f(x)=3$ admet bien la solution $x=2$ dans $[0\,;\,2]$.

> **Conclusion.** La valeur minimale cherchée est $m=\boxed{-0.5}$.`,
    r`**Étape 1 — Appliquer le TVI.**
$f$ est continue sur $[0\,;\,3]$, avec $f(0)=1$ et $f(3)=5$. Le réel $3$ est compris entre $1$ et $5$ : le TVI affirme que l'équation $f(x)=3$ admet au moins une solution dans $[0\,;\,3]$. C'est la proposition C.

**Étape 2 — Éliminer A et B.**
Le TVI ne donne aucune information sur le nombre exact de solutions : il peut y en avoir une seule ou plusieurs. Les affirmations « exactement une » (A) et « au moins deux » (B) ne sont donc pas justifiées.

**Étape 3 — Éliminer D.**
Le réel $6$ n'est pas compris entre $f(0)=1$ et $f(3)=5$ : le TVI ne permet pas d'affirmer que $f(x)=6$ admet une solution dans $[0\,;\,3]$. D est fausse.

> **Conclusion.** La bonne réponse est la proposition C : « L'équation $f(x)=3$ admet au moins une solution dans $[0\,;\,3]$. ».`,
    r`**Étape 1 — Calculer $g(0)$ et $g(1)$.**
On pose $g(x)=f(x)-x$. Alors
$$g(0)=f(0)-0=1, \qquad g(1)=f(1)-1=0-1=-1.$$

**Étape 2 — Vérifier la continuité et appliquer le TVI.**
$f$ est continue sur $[0\,;\,1]$ et la fonction $x \mapsto x$ l'est aussi : par différence, $g$ est continue sur $[0\,;\,1]$. De plus $g(0)=1>0$ et $g(1)=-1<0$, donc $0$ est compris entre $g(0)$ et $g(1)$. D'après le TVI, il existe $c \in [0\,;\,1]$ tel que $g(c)=0$, c'est-à-dire $f(c)=c$.

**Étape 3 — Répondre à la question.**
La valeur demandée est $g(1)$, c'est-à-dire $-1$.

> **Conclusion.** On obtient $g(1)=\boxed{-1}$.`,
    r`**Étape 1 — Vérifier les hypothèses du TVI.**
La fonction $f(x)=x^2$ est continue sur $[0\,;\,3]$, avec $f(0)=0$ et $f(3)=9$. Pour tout entier $k$ tel que $0 \le k \le 9$, le réel $k$ est compris entre $0$ et $9$ : le TVI garantit au moins une solution de $x^2=k$ dans $[0\,;\,3]$.

**Étape 2 — Trouver la solution dans $[0\,;\,3]$.**
Pour $k \ge 0$, l'unique solution positive de $x^2=k$ est $x=\sqrt{k}$, et elle appartient à $[0\,;\,3]$ car $k \le 9$. Cette solution est un entier si et seulement si $\sqrt{k} \in \{0\,;\,1\,;\,2\,;\,3\}$.

**Étape 3 — Compter les valeurs de $k$.**
Les entiers $k$ correspondants sont $0^2=0$, $1^2=1$, $2^2=4$ et $3^2=9$. Il y a donc $4$ valeurs de $k$ : $0$, $1$, $4$ et $9$.

> **Conclusion.** Il y a $\boxed{4}$ valeurs entières de $k$ donnant une solution entière.`,
    r`**Étape 1 — Vérifier A et B.**
A : $f$ est continue sur $[0\,;\,1]$ et $x \mapsto x$ aussi, donc $g=f-\mathrm{id}$ est continue sur $[0\,;\,1]$. A est vraie.
B : $g(0)=f(0)-0=1$ et $g(1)=f(1)-1=0-1=-1$. B est vraie.

**Étape 2 — Vérifier C.**
On a $g(0)=1>0$ et $g(1)=-1<0$. Le réel $0$ est compris entre $g(0)$ et $g(1)$, et $g$ est continue sur $[0\,;\,1]$. D'après le TVI, il existe $c \in [0\,;\,1]$ tel que $g(c)=0$, soit $f(c)=c$. C est vraie.

**Étape 3 — Éliminer D.**
Le TVI garantit seulement l'existence d'au moins une solution ; il ne permet pas d'affirmer l'unicité. D est fausse.

> **Conclusion.** Les bonnes réponses sont les propositions A : « $g$ est continue sur $[0\,;\,1]$. », B : « $g(0)=1$ et $g(1)=-1$. » et C : « Le TVI appliqué à $g$ sur $[0\,;\,1]$ garantit l'existence d'au moins une solution de $f(x)=x$ dans $[0\,;\,1]$. ».`,
    r`**Étape 1 — Appliquer le TVI sur $[-2\,;\,0]$.**
$f$ est continue sur $[-2\,;\,0]$, avec $f(-2)=-3<0$ et $f(0)=2>0$. Le réel $0$ est compris entre $f(-2)$ et $f(0)$ : le TVI garantit l'existence d'au moins une solution de $f(x)=0$ dans $[-2\,;\,0]$. Comme $f(-2) \ne 0$ et $f(0) \ne 0$, cette solution est en fait dans $]-2\,;\,0[$.

**Étape 2 — Appliquer le TVI sur $[0\,;\,2]$.**
$f$ est continue sur $[0\,;\,2]$, avec $f(0)=2>0$ et $f(2)=-1<0$. Le réel $0$ est compris entre $f(0)$ et $f(2)$ : le TVI garantit au moins une solution de $f(x)=0$ dans $[0\,;\,2]$, et même dans $]0\,;\,2[$ puisque $f(0) \ne 0$ et $f(2) \ne 0$.

**Étape 3 — Conclure.**
Les deux solutions obtenues appartiennent à des intervalles disjoints $]-2\,;\,0[$ et $]0\,;\,2[$ : elles sont distinctes. L'équation admet donc au moins deux solutions sur $[-2\,;\,2]$. C'est la proposition C.

> **Conclusion.** La bonne réponse est la proposition C : « $2$ ».`,
  ],
  "1re-etude-fonctions-p6-s1": [
    r`**Étape 1 — Énoncer le corollaire.**
Si $f$ est continue et strictement monotone sur $[a\,;\,b]$, alors pour tout $k$ compris entre $f(a)$ et $f(b)$, l'équation $f(x)=k$ admet une unique solution dans $[a\,;\,b]$. Les hypothèses sont donc la continuité et la stricte monotonie sur tout l'intervalle, et $k$ doit être compris entre les valeurs aux bornes.

**Étape 2 — Identifier la bonne proposition.**
La proposition A réunit exactement ces conditions : c'est elle qui permet de conclure à l'existence et à l'unicité de la solution.

**Étape 3 — Éliminer les autres propositions.**
B omet la stricte monotonie : le TVI seul ne donne que l'existence, pas l'unicité (par exemple $x^2=\frac14$ admet deux solutions dans $[-1\,;\,1]$). C omet la continuité. D autorise un réel $k$ quelconque, qui peut être hors de l'intervalle des valeurs prises par $f$ sur $[a\,;\,b]$.

> **Conclusion.** La bonne réponse est la proposition A : « $f$ est continue et strictement monotone sur $[a\,;\,b]$, et $k$ est compris entre $f(a)$ et $f(b)$. ».`,
    r`**Étape 1 — Vérifier les hypothèses.**
La fonction $f(x)=2x+3$ est affine, donc continue sur $[-1\,;\,2]$. Son coefficient directeur $2$ est strictement positif : $f$ est strictement croissante sur $[-1\,;\,2]$. De plus $f(-1)=2 \times (-1)+3=1$ et $f(2)=2 \times 2+3=7$.

**Étape 2 — Appliquer le corollaire du TVI.**
Le réel $5$ est compris entre $f(-1)=1$ et $f(2)=7$. Comme $f$ est continue et strictement croissante sur $[-1\,;\,2]$, l'équation $f(x)=5$ admet une unique solution dans $[-1\,;\,2]$.

**Étape 3 — Résoudre l'équation.**
$$2x+3=5 \iff 2x=2 \iff x=1.$$
On vérifie que $1 \in [-1\,;\,2]$ et que $f(1)=5$.

> **Conclusion.** La solution cherchée est $x=\boxed{1}$.`,
    r`**Étape 1 — Rappeler le corollaire.**
Si $f$ est continue et strictement monotone sur $[a\,;\,b]$, alors pour tout $k$ compris entre $f(a)$ et $f(b)$, l'équation $f(x)=k$ admet une unique solution dans $[a\,;\,b]$. La stricte monotonie interdit en effet que $f$ prenne deux fois la même valeur : une solution, si elle existe, est forcément unique.

**Étape 2 — Distinguer existence et unicité.**
Le théorème des valeurs intermédiaires seul garantit l'existence d'au moins une solution. L'hypothèse supplémentaire de stricte monotonie permet de conclure à l'unicité de cette solution.

**Étape 3 — Conclure.**
Le corollaire du TVI permet donc d'affirmer l'unicité de la solution. Le mot attendu est « unicité ».

> **Conclusion.** La réponse est « unicité » : lorsque $f$ est continue et strictement monotone, l'équation $f(x)=k$ admet une unique solution.`,
    r`**Étape 1 — Justifier l'unicité.**
La fonction $f(x)=5x+2$ est dérivable sur $\mathbb{R}$ avec $f'(x)=5>0$ : elle est strictement croissante sur $\mathbb{R}$. Elle est aussi continue, et pour tout réel $k$, le réel $k$ est compris entre les valeurs de $f$ prises de part et d'autre : l'équation $f(x)=k$ admet donc une unique solution dans $\mathbb{R}$.

**Étape 2 — Résoudre l'équation.**
$$5x+2=k \iff 5x=k-2 \iff x=\frac{k-2}{5}.$$

**Étape 3 — Vérifier.**
En remplaçant $x$ par $\frac{k-2}{5}$ : $5 \times \frac{k-2}{5}+2=k-2+2=k$. La solution est donc bien $\frac{k-2}{5}$.

> **Conclusion.** La solution cherchée est $x=\boxed{(k-2)/5}$.`,
    r`**Étape 1 — Étudier la fonction carré.**
Sur $[0\,;\,+\infty[$, la fonction $f(x)=x^2$ est continue et strictement croissante : si $0 \le x<y$, alors $x^2<y^2$. Pour tout $k \ge 0$, l'équation $x^2=k$ admet une unique solution dans $[0\,;\,+\infty[$, à savoir $x=\sqrt{k}$. La proposition A est vraie.

**Étape 2 — Éliminer B.**
L'équation $x^2=4$ admet deux solutions dans $\mathbb{R}$, $2$ et $-2$, mais une seule appartient à $[0\,;\,+\infty[$ : c'est $2$. B est fausse.

**Étape 3 — Éliminer C et D.**
La fonction $x \mapsto x^2$ est continue sur $[0\,;\,+\infty[$ : C est fausse. Pour $k<0$, l'équation $x^2=k$ n'a aucune solution puisque $x^2 \ge 0$ : D est fausse.

> **Conclusion.** La bonne réponse est la proposition A : « $f$ est continue et strictement croissante sur $[0\,;\,+\infty[$ ; pour tout $k \ge 0$, l'équation $f(x)=k$ admet l'unique solution $\sqrt{k}$ dans $[0\,;\,+\infty[$. ».`,
    r`**Étape 1 — Montrer la stricte monotonie.**
La fonction $f(x)=x^3+x$ est dérivable sur $\mathbb{R}$ et $f'(x)=3x^2+1$. Or $3x^2 \ge 0$, donc $f'(x) \ge 1>0$ pour tout réel $x$. La fonction $f$ est donc strictement croissante sur $\mathbb{R}$. Elle est continue comme polynôme.

**Étape 2 — Appliquer le corollaire.**
On calcule $f(2)=2^3+2=8+2=10$. La fonction $f$ étant continue et strictement croissante sur $\mathbb{R}$, l'équation $f(x)=10$ admet une unique solution dans $\mathbb{R}$ : en effet, pour $x<2$ on a $f(x)<f(2)=10$ et pour $x>2$ on a $f(x)>10$.

**Étape 3 — Conclure.**
La valeur $x=2$ est donc l'unique solution de l'équation $f(x)=10$.

> **Conclusion.** La solution cherchée est $x=\boxed{2}$.`,
    r`**Étape 1 — Étudier la fonction inverse.**
La fonction $f(x)=\frac1x$ est dérivable sur $]0\,;\,+\infty[$ avec $f'(x)=-\frac{1}{x^2}<0$ : elle est strictement décroissante sur $]0\,;\,+\infty[$. Elle est continue sur cet intervalle. De plus $f(1)=1>\frac13$ et $f(4)=\frac14<\frac13$.

**Étape 2 — Appliquer le corollaire du TVI.**
Le réel $\frac13$ est compris entre $f(4)=\frac14$ et $f(1)=1$. Sur $[1\,;\,4]$, $f$ est continue et strictement décroissante : l'équation $f(x)=\frac13$ admet donc une unique solution dans $[1\,;\,4]$, et par suite dans $]0\,;\,+\infty[$.

**Étape 3 — Résoudre.**
$$\frac1x=\frac13 \iff x=3.$$
Le réel $3$ appartient bien à $[1\,;\,4]$. C'est la proposition A.

> **Conclusion.** La bonne réponse est la proposition A : « $3$ ».`,
    r`**Étape 1 — Énoncer le corollaire.**
Si $f$ est continue et strictement monotone sur $[a\,;\,b]$, alors pour tout $k$ compris entre $f(a)$ et $f(b)$, l'équation $f(x)=k$ admet une unique solution dans $[a\,;\,b]$.

**Étape 2 — Identifier l'hypothèse.**
Le corollaire renforce le théorème des valeurs intermédiaires en ajoutant la stricte monotonie de $f$ sur $[a\,;\,b]$. C'est cette hypothèse qui garantit l'unicité de la solution ; sans elle, le théorème ne donne que l'existence.

**Étape 3 — Conclure.**
Sur $[a\,;\,b]$, la fonction $f$ doit donc être continue et strictement monotone. Le mot attendu est « monotone ».

> **Conclusion.** La réponse est « monotone » : le corollaire du TVI s'applique lorsque $f$ est continue et strictement monotone sur $[a\,;\,b]$.`,
    r`**Étape 1 — Justifier l'unicité.**
La fonction $f(x)=\sqrt{x}$ est continue et strictement croissante sur $[0\,;\,+\infty[$ : si $0 \le x<y$, alors $\sqrt{x}<\sqrt{y}$. Pour tout $k \ge 0$, l'équation $\sqrt{x}=k$ admet donc au plus une solution. Comme $f(k^2)=k$ avec $k^2 \ge 0$, elle en admet bien une.

**Étape 2 — Résoudre l'équation.**
Pour $x \ge 0$ et $k \ge 0$ :
$$\sqrt{x}=k \iff x=k^2,$$
car les deux membres sont positifs et on peut élever au carré.

**Étape 3 — Vérifier.**
On a bien $k^2 \ge 0$ et $\sqrt{k^2}=k$ puisque $k \ge 0$. La solution unique est donc $k^2$.

> **Conclusion.** La solution cherchée est $x=\boxed{k^2}$.`,
    r`**Étape 1 — Vérifier A et B.**
La fonction $f(x)=x^3$ est un polynôme, donc continue sur $\mathbb{R}$ : A est vraie. Pour $x<y$,
$$y^3-x^3=(y-x)(y^2+xy+x^2)>0,$$
car $y-x>0$ et $y^2+xy+x^2=\left(y+\frac{x}{2}\right)^2+\frac{3x^2}{4}>0$ sauf si $x=y=0$. Donc $f$ est strictement croissante sur $\mathbb{R}$ : B est vraie.

**Étape 2 — Vérifier C.**
$f$ est continue et strictement croissante sur $\mathbb{R}$, avec $\lim_{x \to -\infty}f(x)=-\infty$ et $\lim_{x \to +\infty}f(x)=+\infty$. Pour tout réel $k$, le corollaire du TVI donne donc une unique solution à l'équation $f(x)=k$ : C est vraie.

**Étape 3 — Éliminer D.**
L'équation $x^3=8$ équivaut à $x=2$ : elle admet une seule solution dans $\mathbb{R}$, pas deux. D est fausse.

> **Conclusion.** Les bonnes réponses sont les propositions A : « $f$ est continue sur $\mathbb{R}$. », B : « $f$ est strictement croissante sur $\mathbb{R}$. » et C : « Pour tout réel $k$, l'équation $f(x)=k$ admet une unique solution dans $\mathbb{R}$. ».`,
    r`**Étape 1 — Dériver et étudier le signe.**
La fonction $f(x)=x^5+x^3+x+42$ est dérivable sur $\mathbb{R}$ et
$$f'(x)=5x^4+3x^2+1.$$
Or $5x^4 \ge 0$ et $3x^2 \ge 0$, donc $f'(x) \ge 1>0$ pour tout réel $x$. La fonction $f$ est strictement croissante sur $\mathbb{R}$.

**Étape 2 — Résoudre l'équation.**
On remarque que
$$f(-2)=(-2)^5+(-2)^3+(-2)+42=-32-8-2+42=0.$$
Ainsi $x=-2$ est une solution.

**Étape 3 — Justifier l'unicité.**
Comme $f$ est continue et strictement croissante sur $\mathbb{R}$, pour $x<-2$ on a $f(x)<f(-2)=0$ et pour $x>-2$ on a $f(x)>0$. La solution $x=-2$ est donc l'unique solution.

> **Conclusion.** La solution cherchée est $x=\boxed{-2}$.`,
    r`**Étape 1 — Étudier les variations.**
La fonction $f(x)=x^3-3x$ est dérivable sur $[1\,;\,+\infty[$ avec
$$f'(x)=3x^2-3=3(x-1)(x+1).$$
Pour $x>1$, on a $x-1>0$ et $x+1>0$, donc $f'(x)>0$ : $f$ est strictement croissante sur $[1\,;\,+\infty[$. Elle est continue sur cet intervalle.

**Étape 2 — Localiser la solution.**
On a $f(1)=1-3=-2<0$ et $f(2)=8-6=2>0$. Le réel $0$ est compris entre $f(1)$ et $f(2)$ : d'après le corollaire du TVI, l'équation $f(x)=0$ admet une unique solution $\alpha$ dans $[1\,;\,+\infty[$, et même dans $]1\,;\,2[$.

**Étape 3 — Calculer $\alpha$.**
$$x^3-3x=0 \iff x(x^2-3)=0 \iff x=0 \ \text{ou}\ x=\sqrt{3} \ \text{ou}\ x=-\sqrt{3}.$$
Seul $\sqrt{3}$ appartient à $[1\,;\,+\infty[$ (en effet $\sqrt{3} \approx 1.732$). Donc $\alpha=\sqrt{3}$.

> **Conclusion.** La valeur exacte cherchée est $\alpha=\boxed{\sqrt{3}}$.`,
    r`**Étape 1 — Calculer la dérivée et les variations.**
Pour $f(x)=x^3-3x+1$, on a $f'(x)=3x^2-3=3(x-1)(x+1)$. Sur $[-1\,;\,1]$, $x-1 \le 0$ et $x+1 \ge 0$, donc $f'(x) \le 0$, avec égalité isolée aux bornes : $f$ est strictement décroissante sur $[-1\,;\,1]$. Sur $[1\,;\,2]$, $f'(x)>0$ pour $x>1$ : $f$ est strictement croissante sur $[1\,;\,2]$. Enfin $f$ est continue sur $[-1\,;\,2]$.

**Étape 2 — Compter sur $[-1\,;\,1]$.**
$f(-1)=(-1)^3-3 \times (-1)+1=3$ et $f(1)=1-3+1=-1$. Le réel $0$ est compris entre $-1$ et $3$ : $f(x)=0$ admet une unique solution dans $]-1\,;\,1[$.

**Étape 3 — Compter sur $[1\,;\,2]$.**
$f(1)=-1$ et $f(2)=8-6+1=3$. Le réel $0$ est compris entre $-1$ et $3$ : $f(x)=0$ admet une unique solution dans $]1\,;\,2[$. Les deux intervalles sont disjoints : il y a exactement $2$ solutions. C'est la proposition C.

> **Conclusion.** La bonne réponse est la proposition C : « $2$ ».`,
    r`**Étape 1 — Vérifier A et B.**
La fonction $f(x)=x^3-3x+1$ est un polynôme, donc continue sur $[-1\,;\,2]$ : A est vraie. Sa dérivée vaut $f'(x)=3x^2-3=3(x-1)(x+1)$, qui est négative ou nulle sur $[-1\,;\,1]$, avec égalité isolée aux bornes. Donc $f$ est strictement décroissante sur $[-1\,;\,1]$ : B est vraie.

**Étape 2 — Étudier C.**
Sur $[-1\,;\,1]$, $f$ décroît strictement de $f(-1)=3$ à $f(1)=-1$ : l'équation $f(x)=0$ y admet une unique solution. Sur $[1\,;\,2]$, $f$ croît strictement de $f(1)=-1$ à $f(2)=3$ : elle y admet aussi une unique solution. Il y a donc exactement deux solutions dans $[-1\,;\,2]$. C est fausse.

**Étape 3 — Vérifier D.**
Sur $[1\,;\,2]$, $f$ est continue et strictement croissante, avec $f(1)=-1<0$ et $f(2)=3>0$. D'après le corollaire du TVI, l'équation $f(x)=0$ admet exactement une solution dans $[1\,;\,2]$ : D est vraie.

> **Conclusion.** Les bonnes réponses sont les propositions A : « $f$ est continue sur $[-1\,;\,2]$. », B : « $f$ est strictement décroissante sur $[-1\,;\,1]$. » et D : « L'équation $f(x)=0$ admet exactement une solution dans $[1\,;\,2]$. ».`,
    r`**Étape 1 — Réécrire et dériver.**
On remarque que $x^3+3x^2+3x=(x+1)^3-1$. Ainsi $f(x)=(x+1)^3-1$, dérivable sur $\mathbb{R}$ avec
$$f'(x)=3(x+1)^2 \ge 0.$$
La fonction $t \mapsto t^3$ étant strictement croissante, $x \mapsto (x+1)^3-1$ l'est aussi : $f$ est strictement croissante sur $\mathbb{R}$.

**Étape 2 — Résoudre l'équation.**
$$f(x)=26 \iff (x+1)^3-1=26 \iff (x+1)^3=27 \iff x+1=3 \iff x=2.$$

**Étape 3 — Conclure.**
La fonction $f$ est continue et strictement croissante sur $\mathbb{R}$ : l'équation $f(x)=26$ admet donc une unique solution, qui est $x=2$.

> **Conclusion.** La solution cherchée est $x=\boxed{2}$.`,
    r`**Étape 1 — Étudier les variations.**
Pour $f(x)=x^3-3x+1$, on a $f'(x)=3x^2-3=3(x-1)(x+1)$. $f$ est donc strictement décroissante sur $[-1\,;\,1]$ et strictement croissante sur $[1\,;\,2]$. On calcule $f(-1)=3$, $f(0)=1$, $f(1)=-1$ et $f(2)=3$.

**Étape 2 — Localiser les deux solutions.**
Sur $[-1\,;\,1]$, $f$ passe continûment et strictement de $3$ à $-1$ : l'équation $f(x)=0$ y admet une unique solution $\alpha$. Comme $f(0)=1>0$ et $f(1)=-1<0$, on a $0<\alpha<1$, donc la partie entière de $\alpha$ est $0$. Sur $[1\,;\,2]$, $f$ passe strictement de $-1$ à $3$ : il existe une unique solution $\beta \in ]1\,;\,2[$, dont la partie entière est $1$.

**Étape 3 — Sommer les parties entières.**
La somme vaut $0+1=1$.

> **Conclusion.** La somme des parties entières est $\boxed{1}$.`,
    r`**Étape 1 — Montrer la stricte décroissance.**
La fonction $f(x)=\frac{x+1}{x-1}$ est dérivable sur $]1\,;\,+\infty[$ et
$$f'(x)=\frac{(x-1)-(x+1)}{(x-1)^2}=\frac{-2}{(x-1)^2}<0.$$
La fonction $f$ est donc strictement décroissante sur $]1\,;\,+\infty[$, et elle y est continue.

**Étape 2 — Justifier l'existence de la solution.**
Quand $x$ tend vers $1$ par valeurs supérieures, $f(x)$ tend vers $+\infty$ ; quand $x$ tend vers $+\infty$, $f(x)$ tend vers $1$. Pour tout réel $k>1$, l'équation $f(x)=k$ admet donc une solution, et une seule d'après la stricte décroissance.

**Étape 3 — Exprimer la solution.**
$$\frac{x+1}{x-1}=k \iff x+1=k(x-1) \iff x(k-1)=k+1 \iff x=\frac{k+1}{k-1}.$$
Comme $k>1$, ce quotient est bien strictement supérieur à $1$.

> **Conclusion.** La solution cherchée est $x=\boxed{(k+1)/(k-1)}$.`,
    r`**Étape 1 — Vérifier A et C.**
La fonction $f(x)=x^3-3x+1$ est continue sur $[-1\,;\,2]$ et $f'(x)=3(x-1)(x+1) \le 0$ sur $[-1\,;\,1]$ : $f$ est strictement décroissante sur $[-1\,;\,1]$. A est vraie. Sur cet intervalle, $f$ décroît de $f(-1)=3$ à $f(1)=-1$ : $0$ est compris entre ces valeurs et $f(x)=0$ admet une unique solution dans $[-1\,;\,1]$. C est vraie.

**Étape 2 — Vérifier B.**
Sur $[-1\,;\,2]$, $f$ est continue et son image est l'intervalle $[-1\,;\,3]$ : le minimum $-1$ est atteint en $1$, et le maximum $3$ est atteint en $-1$ et en $2$. Tout réel $k \in [-1\,;\,3]$ admet donc au moins une solution, sur l'une des deux parties où $f$ est monotone. B est vraie.

**Étape 3 — Éliminer D.**
Pour $f(x)=2$ : sur $[-1\,;\,1]$, $f$ décroît de $3$ à $-1$, donc il y a une solution ; sur $[1\,;\,2]$, $f$ croît de $-1$ à $3$, donc il y a une autre solution. L'équation admet deux solutions, pas une : D est fausse.

> **Conclusion.** Les bonnes réponses sont les propositions A : « $f$ est continue et strictement décroissante sur $[-1\,;\,1]$. », B : « Pour tout $k \in [-1\,;\,3]$, l'équation $f(x)=k$ admet au moins une solution dans $[-1\,;\,2]$. » et C : « L'équation $f(x)=0$ admet exactement une solution dans $[-1\,;\,1]$. ».`,
    r`**Étape 1 — Dresser le tableau de variations.**
Pour $f(x)=x^3-3x+1$, on a $f'(x)=3(x-1)(x+1)$. Sur $[-1\,;\,2]$, on calcule $f(-1)=3$, $f(1)=-1$ et $f(2)=3$. $f$ est strictement décroissante sur $[-1\,;\,1]$ (de $3$ à $-1$) et strictement croissante sur $[1\,;\,2]$ (de $-1$ à $3$).

**Étape 2 — Discuter suivant $m$.**
Si $m \in ]-1\,;\,3[$, l'équation $f(x)=m$ admet une solution dans $]-1\,;\,1[$ et une dans $]1\,;\,2[$ : exactement deux. Si $m=3$, les solutions sont $-1$ et $2$ : exactement deux. Si $m=-1$, la seule solution est $1$ : une seule. Si $m<-1$ ou $m>3$, il n'y a aucune solution.

**Étape 3 — Compter les valeurs entières.**
L'équation admet exactement deux solutions dans $[-1\,;\,2]$ si et seulement si $-1<m \le 3$. Les entiers $m$ correspondants sont $0$, $1$, $2$ et $3$, soit $4$ valeurs.

> **Conclusion.** Il y a $\boxed{4}$ valeurs entières de $m$ qui conviennent.`,
    r`**Étape 1 — Étudier les variations sur $\mathbb{R}$.**
Pour $f(x)=x^3-3x+1$, on a $f'(x)=3x^2-3=3(x-1)(x+1)$. $f$ est strictement croissante sur $]-\infty\,;\,-1]$, strictement décroissante sur $[-1\,;\,1]$ et strictement croissante sur $[1\,;\,+\infty[$. De plus $f(-1)=3$ est un maximum local et $f(1)=-1$ un minimum local.

**Étape 2 — Compter les solutions de $f(x)=0$.**
Sur $]-\infty\,;\,-1]$, $f$ croît de $-\infty$ à $3$ : une solution. Sur $[-1\,;\,1]$, $f$ décroît de $3$ à $-1$ : une solution. Sur $[1\,;\,+\infty[$, $f$ croît de $-1$ à $+\infty$ : une solution. Il y a donc exactement trois solutions dans $\mathbb{R}$ : A est fausse et B est vraie.

**Étape 3 — Éliminer C et D.**
$f$ n'est pas croissante sur $\mathbb{R}$ puisqu'elle décroît sur $[-1\,;\,1]$ : C est fausse. Comme $f$ n'est pas monotone sur $\mathbb{R}$, certaines valeurs, par exemple $k=1$, sont prises trois fois : D est fausse.

> **Conclusion.** La bonne réponse est la proposition B : « L'équation $f(x)=0$ admet exactement trois solutions dans $\mathbb{R}$. ».`,
  ],
  "1re-etude-fonctions-p7-s0": [
    r`**Étape 1 — Identifier la première étape de la méthode.**
La démarche du cours commence par le choix de la variable $x$ et par l'expression de la grandeur $G(x)$ à optimiser en fonction de cette variable. C'est la proposition C.

**Étape 2 — Situer les autres étapes.**
Viennent ensuite la détermination de l'intervalle $I$ des valeurs possibles de $x$, le calcul de $G'(x)$ et l'étude de son signe avec un tableau de variations, puis la conclusion et la vérification que le point trouvé appartient bien à $I$.

**Étape 3 — Écarter les autres propositions.**
A est fausse : on ne peut pas dériver tant que la grandeur n'est pas exprimée en fonction de la variable choisie. B et D correspondent à des étapes ultérieures de la méthode, pas à la première.

> **Conclusion.** La bonne réponse est la proposition C : « Choisir la variable et exprimer la grandeur à optimiser en fonction de cette variable. ».`,
    r`**Étape 1 — Calculer $G'(x)$.**
Pour $G(x)=x^2-8x+3$, on a
$$G'(x)=2x-8.$$

**Étape 2 — Étudier le signe de $G'(x)$.**
On résout $G'(x)=0$ : $2x-8=0$ donne $x=4$. Pour $x<4$, $G'(x)<0$ ; pour $x>4$, $G'(x)>0$. La dérivée s'annule en changeant de signe de $-$ à $+$ en $x=4$ : la fonction $G$ admet donc un minimum en $x=4$.

**Étape 3 — Calculer la valeur minimale.**
On remplace $x$ par $4$ :
$$G(4)=4^2-8\times 4+3=16-32+3=-13.$$
On peut vérifier que $G(x)+13=x^2-8x+16=(x-4)^2\ge 0$, donc $G(x)\ge -13$ pour tout réel $x$.

> **Conclusion.** La valeur minimale de $G$ est $\boxed{-13}$.`,
    r`**Étape 1 — Rappeler la méthode du cours.**
La démarche d'optimisation demande d'abord de choisir la variable $x$ et d'exprimer la grandeur à optimiser $G(x)$, puis de déterminer l'intervalle $I$ des valeurs possibles de $x$ avant de calculer $G'(x)$ et d'étudier son signe sur $I$.

**Étape 2 — Expliquer pourquoi l'intervalle est indispensable.**
Le signe de $G'$ et le tableau de variations n'ont de sens que sur l'intervalle où la variable est autorisée. C'est cet intervalle qui permet de vérifier que le point $x_0$ trouvé est valable et de savoir si l'optimum est atteint à une borne.

**Étape 3 — Illustrer par un exemple.**
Pour un rectangle de périmètre $24$ cm, la largeur $x$ doit vérifier $x>0$ et $12-x>0$, donc $x\in]0\,;\,12[$. Sans cette contrainte, on ne saurait pas sur quel ensemble étudier l'aire $x(12-x)$.

> **Conclusion.** La réponse est « vrai ».`,
    r`**Étape 1 — Traduire le signe de $G'$ en sens de variation.**
Avant $x_0$, $G'(x)<0$ : la fonction $G$ est décroissante. Après $x_0$, $G'(x)>0$ : la fonction $G$ est croissante. La dérivée s'annule donc en changeant de signe de $-$ à $+$ en $x_0$.

**Étape 2 — Conclure à un minimum.**
La fonction $G$ commence par décroître jusqu'à $x_0$, puis croît à partir de $x_0$ : la valeur $G(x_0)$ est la plus petite valeur atteinte au voisinage de $x_0$. $G$ admet donc un minimum en $x_0$. C'est la proposition D.

**Étape 3 — Écarter les autres propositions.**
A décrit le cas inverse, où $G'$ change de signe de $+$ à $-$. B serait vraie si $G'$ était nulle sur tout $I$, ce qui n'est pas l'hypothèse. C contredit le changement de signe, qui garantit précisément l'existence d'un extremum.

> **Conclusion.** La bonne réponse est la proposition D : « $G$ admet un minimum en $x_0$. ».`,
    r`**Étape 1 — Exprimer l'aire en fonction de $x$.**
Le demi-périmètre vaut $12$ cm, donc la longueur est $12-x$. La largeur $x$ et la longueur $12-x$ doivent être strictement positives : $x\in]0\,;\,12[$. L'aire du rectangle est
$$A(x)=x(12-x)=12x-x^2.$$

**Étape 2 — Étudier les variations de $A$.**
On dérive : $A'(x)=12-2x=2(6-x)$. Ainsi $A'(x)>0$ pour $x<6$ et $A'(x)<0$ pour $x>6$. La dérivée s'annule en changeant de signe de $+$ à $-$ en $x=6$ : la fonction $A$ admet un maximum en $x=6$.

**Étape 3 — Vérifier et conclure.**
Le point $x=6$ appartient bien à $]0\,;\,12[$. Le rectangle optimal est un carré de côté $6$ cm, d'aire $A(6)=6\times 6=36$ cm². La valeur de $x$ qui maximise l'aire est donc $6$.

> **Conclusion.** La valeur cherchée est $x=\boxed{6}$.`,
    r`**Étape 1 — Exprimer l'aire et son intervalle.**
La largeur mesure $x$ m et les deux largeurs utilisent $2x$ m de grillage. La longueur restante vaut donc $36-2x$ m. Pour que les longueurs soient positives, il faut $x>0$ et $36-2x>0$, soit $x\in]0\,;\,18[$. L'aire de l'enclos est
$$A(x)=x(36-2x)=36x-2x^2.$$

**Étape 2 — Étudier le signe de $A'(x)$.**
On a $A'(x)=36-4x=4(9-x)$. Pour $x<9$, $A'(x)>0$ ; pour $x>9$, $A'(x)<0$. La dérivée s'annule en changeant de signe de $+$ à $-$ en $x=9$ : $A$ est maximale pour $x=9$.

**Étape 3 — Calculer l'aire maximale.**
Pour $x=9$, la longueur vaut $36-2\times 9=18$ m et
$$A(9)=9\times 18=162\ \text{m}^2.$$
On vérifie que $9\in]0\,;\,18[$ ; l'aire maximale est bien $162$ m².

> **Conclusion.** L'aire maximale est $\boxed{162}$ m².`,
    r`**Étape 1 — Étudier le signe de $G'(x)$.**
On a $G'(x)=-2x+4=-2(x-2)$. Pour $x<2$, $G'(x)>0$ ; pour $x>2$, $G'(x)<0$. La dérivée s'annule en $x=2$ en changeant de signe de $+$ à $-$.

**Étape 2 — En déduire le sens de variation.**
Sur $[0\,;\,2]$, $G'$ est positive : $G$ est croissante. Sur $[2\,;\,5]$, $G'$ est négative : $G$ est décroissante. La fonction $G$ admet donc un maximum en $x=2$ : c'est la proposition A.

**Étape 3 — Écarter les autres propositions.**
B est fausse : le changement de signe de $+$ à $-$ donne un maximum, pas un minimum. C est fausse : $G'(4)=-2\times 4+4=-4\ne 0$, donc $x=4$ n'est pas un point d'annulation. D est fausse : $G'$ n'est pas positive sur tout $[0\,;\,5]$, elle est négative après $2$.

> **Conclusion.** La bonne réponse est la proposition A : « $G$ admet un maximum en $x=2$. ».`,
    r`**Étape 1 — Calculer et factoriser $G'(x)$.**
Pour $G(x)=x+\dfrac{9}{x}$ et $x>0$, on a
$$G'(x)=1-\frac{9}{x^2}=\frac{x^2-9}{x^2}=\frac{(x-3)(x+3)}{x^2}.$$

**Étape 2 — Étudier le signe de $G'(x)$.**
Pour $x>0$, le dénominateur $x^2$ est strictement positif et $x+3>0$. Le signe de $G'(x)$ est donc celui de $x-3$ : négatif sur $]0\,;\,3[$, positif sur $]3\,;\,+\infty[$. Ainsi $G$ est décroissante sur $]0\,;\,3]$ et croissante sur $[3\,;\,+\infty[$.

**Étape 3 — Calculer la valeur minimale.**
La dérivée s'annule en changeant de signe de $-$ à $+$ en $x=3$, qui appartient bien à $]0\,;\,+\infty[$ : $G$ admet un minimum en $x=3$. Ce minimum vaut
$$G(3)=3+\frac{9}{3}=3+3=6.$$

> **Conclusion.** La valeur minimale de $G$ est $\boxed{6}$.`,
    r`**Étape 1 — Analyser A, B et C.**
A est vraie : c'est la première étape de la méthode, choisir la variable et exprimer la grandeur à optimiser en fonction de celle-ci.
B est vraie : il faut déterminer l'intervalle $I$ des valeurs possibles de la variable, imposé par les longueurs positives ou les contraintes géométriques.
C est vraie : la méthode demande ensuite de calculer $G'(x)$, d'étudier son signe et de dresser le tableau de variations sur $I$.

**Étape 2 — Analyser D.**
D est fausse : résoudre $G'(x)=0$ ne suffit pas. Il faut encore vérifier que la solution appartient à l'intervalle $I$ et que $G'$ change de signe en ce point. Si $G'$ ne s'annule pas sur $I$, l'optimum peut être atteint à une borne de $I$.

**Étape 3 — Conclure.**
Les affirmations qui font partie de la démarche sont donc A, B et C.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Choisir la variable et exprimer la grandeur à optimiser en fonction de cette variable. », la proposition B : « Déterminer l'intervalle des valeurs possibles de la variable. » et la proposition C : « Étudier le signe de la dérivée et dresser le tableau de variations. ».`,
    r`**Étape 1 — Exprimer l'aire.**
L'aire d'un rectangle est le produit de ses dimensions : longueur fois largeur. Ici les dimensions sont $x$ et $8-x$, donc
$$A(x)=x(8-x).$$

**Étape 2 — Développer et réduire.**
En distribuant $x$ :
$$A(x)=x\times 8-x\times x=8x-x^2.$$
L'expression est bien développée et réduite. La condition $x\in]0\,;\,8[$ assure que les deux dimensions sont strictement positives et que l'aire l'est aussi.

**Étape 3 — Vérifier.**
Pour $x=2$, les dimensions sont $2$ et $6$, l'aire vaut $12$. La formule donne $8\times 2-2^2=16-4=12$. Pour $x=4$, on obtient $8\times 4-4^2=32-16=16$, ce qui correspond au carré de côté $4$.

> **Conclusion.** L'expression cherchée est $\boxed{8x-x^2}$.`,
    r`**Étape 1 — Exprimer $h$ puis la surface.**
La base est un carré de côté $x$, donc son aire vaut $x^2$ et le volume est $x^2h$. La contrainte $x^2h=108$ donne $h=\dfrac{108}{x^2}$ avec $x>0$. En reportant dans $S(x)=x^2+4xh$ :
$$S(x)=x^2+4x\times\frac{108}{x^2}=x^2+\frac{432}{x}.$$

**Étape 2 — Dériver et étudier le signe.**
On a
$$S'(x)=2x-\frac{432}{x^2}=\frac{2x^3-432}{x^2}=\frac{2(x^3-216)}{x^2}=\frac{2(x-6)(x^2+6x+36)}{x^2}.$$
Sur $]0\,;\,+\infty[$, $x^2>0$ et le trinôme $x^2+6x+36$ est strictement positif (son discriminant vaut $6^2-4\times 36=-108<0$). Donc $S'(x)$ a le signe de $x-6$ : négatif sur $]0\,;\,6[$, positif sur $]6\,;\,+\infty[$. La surface $S$ est donc minimale en $x=6$.

**Étape 3 — Calculer la surface minimale.**
On remplace $x$ par $6$ :
$$S(6)=6^2+\frac{432}{6}=36+72=108\ \text{cm}^2.$$
La hauteur correspondante vaut $h=\dfrac{108}{36}=3$ cm. Le point $x=6$ appartient bien à $]0\,;\,+\infty[$.

> **Conclusion.** La surface minimale est $\boxed{108}$ cm².`,
    r`**Étape 1 — Étudier le signe du facteur $x^2+3x+9$.**
Pour $x>0$, le dénominateur $x^2$ est strictement positif et le facteur $2$ l'est aussi. Le trinôme $x^2+3x+9$ a pour discriminant $\Delta=3^2-4\times 1\times 9=9-36=-27<0$ et son coefficient de $x^2$ vaut $1>0$ : il est donc strictement positif pour tout réel $x$.

**Étape 2 — En déduire le signe de $S'(x)$.**
Le signe de $S'(x)$ est donc celui de $x-3$ : $S'(x)<0$ sur $]0\,;\,3[$ et $S'(x)>0$ sur $]3\,;\,+\infty[$. La fonction $S$ est décroissante sur $]0\,;\,3]$ et croissante sur $[3\,;\,+\infty[$ : elle admet un minimum en $x=3$.

**Étape 3 — Écarter les autres propositions.**
A décrit un maximum, contraire au changement de signe de $-$ à $+$. C est fausse car $x=9$ n'est pas racine de $x-3$. D est fausse : le facteur $x^2+3x+9$ ne s'annule pas, mais $x-3$ change bien de signe en $3$, ce qui produit un minimum. La proposition B est exacte.

> **Conclusion.** La bonne réponse est la proposition B : « $S$ est minimale en $x=3$. ».`,
    r`**Étape 1 — Interpréter une annulation sans changement de signe.**
Si $G'$ s'annule en $x_0$ sans changer de signe, alors $G'$ garde le même signe de part et d'autre de $x_0$. La fonction $G$ continue donc de varier dans le même sens avant et après $x_0$ : elle ne change pas de sens de variation en $x_0$.

**Étape 2 — Donner un contre-exemple.**
Prenons $G(x)=x^3$ sur $\mathbb{R}$. Sa dérivée est $G'(x)=3x^2$, qui s'annule en $x_0=0$. Pourtant $G'(x)>0$ pour tout $x\ne 0$ : la fonction $G$ est strictement croissante sur $\mathbb{R}$ et n'admet ni maximum ni minimum en $0$.

**Étape 3 — Conclure.**
Une annulation de la dérivée sans changement de signe ne produit pas d'extremum. L'affirmation est donc fausse.

> **Conclusion.** La réponse est « faux ».`,
    r`**Étape 1 — Calculer et factoriser $V'(x)$.**
Pour $V(x)=x(12-2x)^2$, on utilise la formule du produit :
$$V'(x)=(12-2x)^2+x\times 2(12-2x)\times(-2)=(12-2x)\bigl[(12-2x)-4x\bigr].$$
Ainsi
$$V'(x)=(12-2x)(12-6x).$$

**Étape 2 — Étudier le signe de $V'(x)$ sur $]0\,;\,6[$.**
Sur $]0\,;\,6[$, on a $12-2x>0$. Le facteur $12-6x=6(2-x)$ est positif pour $x<2$, nul en $x=2$ et négatif pour $x>2$. Donc $V'(x)>0$ sur $]0\,;\,2[$, $V'(x)=0$ en $x=2$ et $V'(x)<0$ sur $]2\,;\,6[$. La fonction $V$ admet un maximum en $x=2$.

**Étape 3 — Calculer le volume maximal.**
On remplace $x$ par $2$ :
$$V(2)=2\times(12-2\times 2)^2=2\times 8^2=2\times 64=128\ \text{cm}^3.$$
Le point $x=2$ appartient bien à $]0\,;\,6[$.

> **Conclusion.** Le volume maximal est $\boxed{128}$ cm³.`,
    r`**Étape 1 — Analyser A et B.**
A est vraie : si $G'$ est positive avant $x_0$ et négative après, alors $G$ est croissante puis décroissante : $G$ admet un maximum en $x_0$.
B est vraie : si $G'$ est négative avant $x_0$ et positive après, alors $G$ est décroissante puis croissante : $G$ admet un minimum en $x_0$.

**Étape 2 — Analyser C.**
C est vraie : la méthode impose de vérifier que $x_0$ appartient à l'intervalle $I$ des valeurs possibles. Si $x_0\notin I$, le changement de signe de $G'$ en $x_0$ ne donne pas d'extremum de $G$ sur $I$.

**Étape 3 — Analyser D.**
D est fausse : $x_0$ est une valeur de la variable, tandis que la valeur optimale est $G(x_0)$. Par exemple, pour l'enclos adossé à un mur avec $36$ m de grillage, l'aire est maximale pour $x_0=9$ m, mais l'aire maximale vaut $162$ m² : ces deux nombres ne sont pas égaux.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Si $G'$ s'annule en changeant de signe de $+$ à $-$ en $x_0\in I$, alors $G$ admet un maximum en $x_0$. », la proposition B : « Si $G'$ s'annule en changeant de signe de $-$ à $+$ en $x_0\in I$, alors $G$ admet un minimum en $x_0$. » et la proposition C : « Il faut vérifier que $x_0$ appartient à l'intervalle $I$ des valeurs possibles. ».`,
    r`**Étape 1 — Exprimer $h$ puis la surface totale.**
La base est un carré de côté $x$, donc le volume est $x^2h$. La contrainte $x^2h=64$ donne $h=\dfrac{64}{x^2}$ avec $x>0$. La surface totale vaut
$$S(x)=2x^2+4xh=2x^2+4x\times\frac{64}{x^2}=2x^2+\frac{256}{x}.$$

**Étape 2 — Dériver et étudier le signe.**
On a
$$S'(x)=4x-\frac{256}{x^2}=\frac{4x^3-256}{x^2}=\frac{4(x^3-64)}{x^2}=\frac{4(x-4)(x^2+4x+16)}{x^2}.$$
Sur $]0\,;\,+\infty[$, $x^2>0$ et $x^2+4x+16>0$ (discriminant $16-64=-48<0$). Le signe de $S'(x)$ est donc celui de $x-4$ : négatif sur $]0\,;\,4[$, positif sur $]4\,;\,+\infty[$. La surface est minimale en $x=4$.

**Étape 3 — Calculer la surface minimale.**
Pour $x=4$, la hauteur vaut $h=\dfrac{64}{16}=4$ cm et
$$S(4)=2\times 4^2+\frac{256}{4}=32+64=96\ \text{cm}^2.$$
La boîte optimale est donc un cube de côté $4$ cm.

> **Conclusion.** La surface totale minimale est $\boxed{96}$ cm².`,
    r`**Étape 1 — Calculer et factoriser $G'(x)$.**
Pour $G(x)=x^2+\dfrac{16}{x}$ et $x>0$, on a
$$G'(x)=2x-\frac{16}{x^2}=\frac{2x^3-16}{x^2}=\frac{2(x^3-8)}{x^2}=\frac{2(x-2)(x^2+2x+4)}{x^2}.$$

**Étape 2 — Étudier le signe et les variations.**
Le trinôme $x^2+2x+4$ a pour discriminant $2^2-4\times 4=4-16=-12<0$ et son coefficient de $x^2$ est $1>0$ : il est strictement positif pour tout réel $x$. Sur $]0\,;\,+\infty[$, $x^2>0$, donc $G'(x)$ a le signe de $x-2$. La fonction $G$ est décroissante sur $]0\,;\,2]$ et croissante sur $[2\,;\,+\infty[$ : elle admet un minimum en $x=2$.

**Étape 3 — Calculer la valeur minimale.**
On remplace $x$ par $2$ :
$$G(2)=2^2+\frac{16}{2}=4+8=12.$$
Les autres propositions $4$, $8$ et $16$ ne correspondent pas à cette valeur minimale. La bonne réponse est la proposition C.

> **Conclusion.** La bonne réponse est la proposition C : « $12$ ».`,
    r`**Étape 1 — Analyser A.**
A est vraie : si $G'$ reste strictement positive sur $[a\,;\,b]$, alors $G$ est strictement croissante sur cet intervalle. Sa plus petite valeur est donc atteinte au début de l'intervalle, c'est-à-dire en $x=a$, et sa plus grande valeur en $x=b$.

**Étape 2 — Analyser C et D.**
C est vraie : si $G'$ change de signe de $+$ à $-$ en $x_0$, alors $G$ est croissante avant $x_0$ et décroissante après : $G$ admet un maximum en $x_0$.
D est fausse : un changement de signe de $-$ à $+$ donne un minimum, pas un maximum.

**Étape 3 — Analyser B.**
B est fausse : une annulation sans changement de signe ne produit pas d'extremum. Par exemple, $G(x)=x^3$ vérifie $G'(0)=0$ et $G'(x)=3x^2\ge 0$ sans changement de signe en $0$ ; pourtant $G$ est strictement croissante sur $\mathbb{R}$ et n'a pas d'extremum en $0$.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Si $G'$ reste strictement positive sur un intervalle fermé $[a\,;\,b]$, alors le minimum de $G$ sur $[a\,;\,b]$ est atteint en $a$. » et la proposition C : « Si $G'$ change de signe de $+$ à $-$ en $x_0$, alors $G$ admet un maximum en $x_0$. ».`,
    r`**Étape 1 — Exprimer $h$ puis la surface.**
Le volume du cylindre est $\pi r^2h$. La contrainte $\pi r^2h=64\pi$ donne $r^2h=64$, soit $h=\dfrac{64}{r^2}$ avec $r>0$. En reportant dans $S(r)=\pi r^2+2\pi r h$ :
$$S(r)=\pi r^2+2\pi r\times\frac{64}{r^2}=\pi r^2+\frac{128\pi}{r}=\pi\left(r^2+\frac{128}{r}\right).$$

**Étape 2 — Dériver et étudier le signe.**
On a
$$S'(r)=\pi\left(2r-\frac{128}{r^2}\right)=\frac{2\pi(r^3-64)}{r^2}=\frac{2\pi(r-4)(r^2+4r+16)}{r^2}.$$
Sur $]0\,;\,+\infty[$, $r^2>0$ et $r^2+4r+16>0$ (discriminant $16-64=-48<0$). $S'(r)$ a donc le signe de $r-4$ : négatif sur $]0\,;\,4[$, positif sur $]4\,;\,+\infty[$. La surface est minimale en $r=4$.

**Étape 3 — Calculer la surface minimale.**
Pour $r=4$, la hauteur vaut $h=\dfrac{64}{16}=4$ cm et
$$S(4)=\pi\left(4^2+\frac{128}{4}\right)=\pi(16+32)=48\pi\ \text{cm}^2.$$
La surface minimale s'écrit donc $k\pi$ avec $k=48$.

> **Conclusion.** La valeur cherchée est $k=\boxed{48}$.`,
    r`**Étape 1 — Développer le carré.**
On commence par développer $(10-2x)^2$ à l'aide de l'identité remarquable $(a-b)^2=a^2-2ab+b^2$ :
$$(10-2x)^2=10^2-2\times 10\times 2x+(2x)^2=100-40x+4x^2.$$

**Étape 2 — Multiplier par $x$ et réduire.**
On multiplie alors par $x$ :
$$V(x)=x(100-40x+4x^2)=100x-40x^2+4x^3.$$
En rangeant les termes par degrés décroissants, on obtient
$$V(x)=4x^3-40x^2+100x.$$

**Étape 3 — Vérifier.**
Pour $x=1$, la forme initiale donne $V(1)=1\times(10-2)^2=64$ et la forme développée donne $4-40+100=64$. Les deux expressions coïncident. Pour $x=2$, on obtient $2\times 6^2=72$ et $4\times 8-40\times 4+100\times 2=32-160+200=72$, ce qui confirme le calcul.

> **Conclusion.** L'expression cherchée est $\boxed{4x^3-40x^2+100x}$.`,
  ],
  "1re-etude-fonctions-p8-s0": [
    r`**Étape 1 — Exploiter la définition du minimum et du maximum.**
Le minimum $m$ de $f$ sur $I$ est le plus petit nombre atteint par $f$ sur $I$ : pour tout $x \in I$, $f(x) \ge m$. Le maximum $M$ est le plus grand nombre atteint par $f$ sur $I$ : pour tout $x \in I$, $f(x) \le M$.

**Étape 2 — Rassembler les deux inégalités.**
Pour tout $x \in I$, on a à la fois $f(x) \ge m$ et $f(x) \le M$, ce qui s'écrit en un seul encadrement :
$$m \le f(x) \le M.$$

**Étape 3 — Éliminer les autres propositions.**
La proposition B affirme en particulier $f(x) \le m$, ce qui n'est vrai que si $f$ est constante sur $I$ (égale à $m = M$), pas en général. Les inégalités $f(x) \le m$ et $f(x) \ge M$ ne sont elles aussi vraies que dans ce cas constant.

> **Conclusion.** La bonne réponse est la proposition A : « $m \le f(x) \le M$ ».`,
    r`**Étape 1 — Lire le sens de variation.**
Le tableau de variations indique que $f$ décroît sur $]-\infty\,;\,0]$ puis croît sur $[0\,;\,+\infty[$. La valeur $f(0) = -3$ est donc le point le plus bas du tableau.

**Étape 2 — Justifier qu'il s'agit du minimum global.**
Pour tout $x \le 0$, la décroissance sur $]-\infty\,;\,0]$ donne $f(x) \ge f(0) = -3$. Pour tout $x \ge 0$, la croissance sur $[0\,;\,+\infty[$ donne également $f(x) \ge f(0) = -3$. Ainsi $f(x) \ge -3$ pour tout réel $x$, et l'égalité est atteinte en $x = 0$.

**Étape 3 — Conclure.**
Le minimum de $f$ sur $\mathbb{R}$ est donc $-3$, atteint en $x = 0$.

> **Conclusion.** Le minimum de $f$ sur $\mathbb{R}$ est $\boxed{-3}$.`,
    r`**Étape 1 — Dériver la fonction.**
Sur $]0\,;\,+\infty[$, $f(x) = x + \frac{1}{x}$ est dérivable et :
$$f'(x) = 1 - \frac{1}{x^2} = \frac{x^2 - 1}{x^2} = \frac{(x - 1)(x + 1)}{x^2}.$$

**Étape 2 — Étudier le signe de la dérivée.**
Sur $]0\,;\,+\infty[$, on a $x + 1 > 0$ et $x^2 > 0$. Le signe de $f'(x)$ est donc celui de $x - 1$ : $f'(x) < 0$ sur $]0\,;\,1[$ et $f'(x) > 0$ sur $]1\,;\,+\infty[$.

**Étape 3 — Dresser le tableau et lire le minimum.**
La fonction $f$ décroît sur $]0\,;\,1]$ et croît sur $[1\,;\,+\infty[$. Elle admet donc un minimum en $x = 1$, qui vaut :
$$f(1) = 1 + \frac{1}{1} = 2.$$
Les autres valeurs proposées ne conviennent pas : $f(x)$ n'est jamais inférieur à $2$ sur $]0\,;\,+\infty[$.

> **Conclusion.** La bonne réponse est la proposition C : « $2$ ».`,
    r`**Étape 1 — Calculer la dérivée.**
La fonction $f(x) = x^2 - 4x + 5$ est dérivable sur $\mathbb{R}$ et :
$$f'(x) = 2x - 4 = 2(x - 2).$$

**Étape 2 — Étudier les variations.**
$f'(x) < 0$ pour $x < 2$ et $f'(x) > 0$ pour $x > 2$. Ainsi $f$ est décroissante sur $]-\infty\,;\,2]$ et croissante sur $[2\,;\,+\infty[$.

**Étape 3 — Calculer le minimum.**
Le minimum est atteint en $x = 2$ et vaut :
$$f(2) = 2^2 - 4 \times 2 + 5 = 4 - 8 + 5 = 1.$$
On vérifie aussi que $f(x) = (x - 2)^2 + 1 \ge 1$ pour tout réel $x$.

> **Conclusion.** Le minimum de $f$ sur $\mathbb{R}$ est $\boxed{1}$.`,
    r`**Étape 1 — Vérifier la proposition A.**
Pour tout réel $x$, $(x - 1)^2 \ge 0$. En développant :
$$x^2 - 2x + 1 \ge 0 \quad\text{donc}\quad x^2 + 1 \ge 2x.$$
La proposition A est vraie.

**Étape 2 — Vérifier B et D.**
- B : pour tout réel $x$, $x^2 \ge 0$, donc en ajoutant $1$, $x^2 + 1 \ge 1$. B est vraie.
- D : on a $x^2 + 1 - x = \left(x - \frac{1}{2}\right)^2 + \frac{3}{4}$. Cette quantité est strictement positive pour tout réel $x$, donc $x^2 + 1 \ge x$. D est vraie.

**Étape 3 — Éliminer la proposition C.**
L'inégalité $x^2 + 1 \le 2x$ équivaut à $(x - 1)^2 \le 0$, ce qui n'est vrai qu'en $x = 1$. Elle n'est donc pas vraie pour tout réel $x$ : C est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $x^2 + 1 \ge 2x$ », la proposition B : « $x^2 + 1 \ge 1$ » et la proposition D : « $x^2 + 1 \ge x$ ».`,
    r`**Étape 1 — Dériver $f$.**
Pour tout réel $x$, $x^2 + 1 > 0$ donc $f$ est dérivable sur $\mathbb{R}$ et :
$$f'(x) = \frac{(x^2 + 1) - x(2x)}{(x^2 + 1)^2} = \frac{1 - x^2}{(x^2 + 1)^2}.$$

**Étape 2 — Étudier le signe de $f'(x)$.**
Le dénominateur $(x^2 + 1)^2$ est strictement positif. $1 - x^2 = (1 - x)(1 + x)$ est négatif sur $]-\infty\,;\,-1[$, positif sur $]-1\,;\,1[$ et négatif sur $]1\,;\,+\infty[$. Ainsi $f$ décroît sur $]-\infty\,;\,-1]$, croît sur $[-1\,;\,1]$ et décroît sur $[1\,;\,+\infty[$.

**Étape 3 — Lire le maximum.**
On a $f(-1) = -\frac{1}{2}$, $f(1) = \frac{1}{2}$ et les limites en $\pm\infty$ valent $0$. Le tableau de variations montre que le maximum de $f$ sur $\mathbb{R}$ est atteint en $x = 1$ et vaut $\frac{1}{2}$.

> **Conclusion.** Le maximum de $f$ sur $\mathbb{R}$ est $\boxed{\frac{1}{2}}$.`,
    r`**Étape 1 — Calculer la dérivée.**
La fonction $f(x) = x^2 - 6x + 11$ est dérivable sur $\mathbb{R}$ et :
$$f'(x) = 2x - 6 = 2(x - 3).$$

**Étape 2 — Étudier les variations.**
$f'(x) < 0$ pour $x < 3$ et $f'(x) > 0$ pour $x > 3$. Donc $f$ décroît sur $]-\infty\,;\,3]$ et croît sur $[3\,;\,+\infty[$.

**Étape 3 — Calculer le minimum.**
Le minimum est atteint en $x = 3$ et vaut :
$$f(3) = 3^2 - 6 \times 3 + 11 = 9 - 18 + 11 = 2.$$
On peut aussi écrire $f(x) = (x - 3)^2 + 2 \ge 2$.

> **Conclusion.** Le minimum de $f$ sur $\mathbb{R}$ est $\boxed{2}$.`,
    r`**Étape 1 — Résoudre l'équation.**
Pour $x > 0$, on a :
$$x + \frac{1}{x} = 2 \iff \frac{x^2 + 1}{x} = 2 \iff x^2 + 1 = 2x,$$
en multipliant par $x > 0$, ce qui ne change pas le sens de l'égalité.

**Étape 2 — Factoriser.**
L'équation devient :
$$x^2 - 2x + 1 = 0 \iff (x - 1)^2 = 0 \iff x = 1.$$
La solution $x = 1$ appartient bien à $]0\,;\,+\infty[$.

**Étape 3 — Conclure.**
L'égalité $f(x) = 2$ a donc lieu uniquement pour $x = 1$. C'est cohérent avec le fait que $f$ atteint son minimum $2$ en $1$.

> **Conclusion.** La bonne réponse est la proposition B : « uniquement pour $x = 1$ ».`,
    r`**Étape 1 — Faire apparaître une identité remarquable.**
Pour tout réel $x$ :
$$x^2 + 1 \ge 2x \iff x^2 - 2x + 1 \ge 0.$$

**Étape 2 — Reconnaître le carré.**
On a $x^2 - 2x + 1 = (x - 1)^2$. L'inégalité de départ est donc équivalente à :
$$(x - 1)^2 \ge 0.$$

**Étape 3 — Éliminer les autres propositions.**
$(x + 1)^2 \ge 0$ est vraie pour tout $x$, mais ne correspond pas au développement de $x^2 - 2x + 1$ (qui donne $x^2 + 2x + 1$). Les inégalités $(x - 1)^2 \le 0$ et $(x + 1)^2 \le 0$ ne sont vraies qu'en un seul point, pas pour tout réel $x$.

> **Conclusion.** La bonne réponse est la proposition A : « $(x - 1)^2 \ge 0$ ».`,
    r`**Étape 1 — Vérifier les propositions A et B.**
- A : par définition du minimum $m$ et du maximum $M$ sur $I$, tout $x \in I$ vérifie $m \le f(x) \le M$. A est vraie.
- B : si $f(x) \ge 0$ pour tout $x \in I$, le minimum de $f$, qui est une des valeurs prises par $f$, est positif ou nul : $m \ge 0$. B est vraie.

**Étape 2 — Éliminer la proposition C.**
Le minimum n'est pas nécessairement atteint en $x = 0$. Par exemple, la fonction $f(x) = (x - 2)^2$ sur $\mathbb{R}$ a pour minimum $0$, atteint en $x = 2$ et non en $x = 0$ (où $f(0) = 4$). C est fausse.

**Étape 3 — Vérifier la proposition D.**
Si $M < 0$, alors pour tout $x \in I$, $f(x) \le M < 0$. Donc $f(x) < 0$ pour tout $x \in I$. D est vraie.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Pour tout $x \in I$, $m \le f(x) \le M$. », la proposition B : « Si $f(x) \ge 0$ pour tout $x \in I$, alors $m \ge 0$. » et la proposition D : « Si $M < 0$, alors $f(x) < 0$ pour tout $x \in I$. »`,
    r`**Étape 1 — Calculer la dérivée.**
$f(x) = x^3 - 3x$ est dérivable sur $[-2\,;\,2]$ et :
$$f'(x) = 3x^2 - 3 = 3(x^2 - 1) = 3(x - 1)(x + 1).$$

**Étape 2 — Étudier le signe et les variations.**
Le trinôme $3(x - 1)(x + 1)$ est positif à l'extérieur de $[-1\,;\,1]$ et négatif entre $-1$ et $1$. Ainsi $f$ est croissante sur $[-2\,;\,-1]$, décroissante sur $[-1\,;\,1]$ et croissante sur $[1\,;\,2]$.

**Étape 3 — Comparer les valeurs aux bornes et aux sommets.**
On calcule :
$$f(-2) = -8 + 6 = -2, \qquad f(-1) = -1 + 3 = 2,$$
$$f(1) = 1 - 3 = -2, \qquad f(2) = 8 - 6 = 2.$$
Le maximum de $f$ sur $[-2\,;\,2]$ est donc $2$, atteint en $x = -1$ et en $x = 2$.

> **Conclusion.** Le maximum de $f$ sur $[-2\,;\,2]$ est $\boxed{2}$.`,
    r`**Étape 1 — Dériver la fonction.**
$f(x) = x^4 - 2x^2$ est dérivable sur $\mathbb{R}$ et :
$$f'(x) = 4x^3 - 4x = 4x(x^2 - 1) = 4x(x - 1)(x + 1).$$

**Étape 2 — Étudier le signe de $f'(x)$.**
Le signe de $4x(x - 1)(x + 1)$ s'obtient par un tableau de signes :
- sur $]-\infty\,;\,-1[$, $f'(x) < 0$ ;
- sur $]-1\,;\,0[$, $f'(x) > 0$ ;
- sur $]0\,;\,1[$, $f'(x) < 0$ ;
- sur $]1\,;\,+\infty[$, $f'(x) > 0$.

Donc $f$ décroît sur $]-\infty\,;\,-1]$, croît sur $[-1\,;\,0]$, décroît sur $[0\,;\,1]$ et croît sur $[1\,;\,+\infty[$.

**Étape 3 — Calculer le minimum.**
Les minima locaux sont atteints en $x = -1$ et $x = 1$ :
$$f(-1) = f(1) = 1 - 2 = -1.$$
De plus $f(x) \to +\infty$ en $\pm\infty$, donc le minimum global sur $\mathbb{R}$ est $-1$.

> **Conclusion.** Le minimum de $f$ sur $\mathbb{R}$ est $\boxed{-1}$.`,
    r`**Étape 1 — Dériver et étudier les variations.**
On reprend l'étude de $f(x) = \frac{x}{x^2+1}$ :
$$f'(x) = \frac{1 - x^2}{(x^2 + 1)^2}.$$
$f$ décroît sur $]-\infty\,;\,-1]$, croît sur $[-1\,;\,1]$ et décroît sur $[1\,;\,+\infty[$, avec :
$$f(-1) = -\frac{1}{2}, \qquad f(1) = \frac{1}{2}, \qquad \lim_{x \to \pm\infty} f(x) = 0.$$

**Étape 2 — Lire l'encadrement global.**
Le tableau de variations montre que la plus petite valeur de $f$ sur $\mathbb{R}$ est $-\frac{1}{2}$ (en $x = -1$) et que sa plus grande valeur est $\frac{1}{2}$ (en $x = 1$). Donc, pour tout réel $x$ :
$$-\frac{1}{2} \le f(x) \le \frac{1}{2}.$$

**Étape 3 — Éliminer les autres propositions.**
L'encadrement $0 \le f(x) \le 1$ est faux car $f(-1) = -\frac{1}{2} < 0$. Les inégalités $f(x) \ge \frac{1}{2}$ et $f(x) \le -\frac{1}{2}$ sont fausses pour tout $x$ : par exemple $f(0) = 0$ ne vérifie ni l'une ni l'autre.

> **Conclusion.** La bonne réponse est la proposition A : « $-\frac{1}{2} \le f(x) \le \frac{1}{2}$ ».`,
    r`**Étape 1 — Factoriser la différence.**
Pour tous réels $x$ et $y$ :
$$x^2 - y^2 = (x - y)(x + y).$$
Donc :
$$|x^2 - y^2| = |x - y| \, |x + y|.$$

**Étape 2 — Majorer le facteur $|x + y|$.**
Si $x \in [1\,;\,2]$ et $y \in [1\,;\,2]$, alors $x > 0$ et $y > 0$, donc :
$$2 \le x + y \le 4.$$
Ainsi $|x + y| = x + y \le 4$, et par conséquent :
$$|x^2 - y^2| = |x - y| \, |x + y| \le 4|x - y|.$$
La constante $k = 4$ convient.

**Étape 3 — Montrer que $4$ est la plus petite possible.**
Prenons $x = 2$ et $y = 2 - h$ avec $0 < h < 1$. Alors $x, y \in [1\,;\,2]$ et :
$$\frac{|x^2 - y^2|}{|x - y|} = |x + y| = |4 - h| = 4 - h.$$
En choisissant $h$ aussi petit que l'on veut, ce quotient s'approche de $4$ par valeurs inférieures. Toute constante $k < 4$ serait donc dépassée pour un $h$ assez petit. La plus petite constante est donc $4$.

> **Conclusion.** La bonne réponse est la proposition C : « $4$ ».`,
    r`**Étape 1 — Vérifier les propositions A et B.**
- A : pour tout réel $x$, $f(-x) = \frac{-x}{(-x)^2+1} = -\frac{x}{x^2+1} = -f(x)$. La fonction $f$ est impaire. A est vraie.
- B : d'après l'encadrement $-\frac{1}{2} \le f(x) \le \frac{1}{2}$, on a $|f(x)| \le \frac{1}{2}$ pour tout réel $x$. B est vraie.

**Étape 2 — Vérifier la proposition C.**
Le maximum de $f$ sur $\mathbb{R}$ vaut $\frac{1}{2}$ et il est atteint en $x = 1$, puisque $f(1) = \frac{1}{1^2+1} = \frac{1}{2}$. C est vraie.

**Étape 3 — Éliminer la proposition D.**
La proposition $f(x) \ge \frac{1}{2}$ pour tout réel $x$ est fausse. Par exemple $f(0) = 0 < \frac{1}{2}$ (et $f(-1) = -\frac{1}{2}$). D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $f$ est impaire. », la proposition B : « Pour tout réel $x$, $|f(x)| \le \frac{1}{2}$. » et la proposition C : « $f$ atteint son maximum $\frac{1}{2}$ en $x = 1$. »`,
    r`**Étape 1 — Transformer l'équation.**
Pour tout réel $x$, $x^2 + 1 > 0$. L'équation $f(x) = \frac{1}{4}$ équivaut donc à :
$$\frac{x}{x^2 + 1} = \frac{1}{4} \iff 4x = x^2 + 1 \iff x^2 - 4x + 1 = 0.$$

**Étape 2 — Résoudre l'équation du second degré.**
Le discriminant de $x^2 - 4x + 1$ vaut :
$$\Delta = (-4)^2 - 4 \times 1 \times 1 = 16 - 4 = 12 > 0.$$
L'équation possède donc deux solutions réelles distinctes :
$$x_1 = \frac{4 - \sqrt{12}}{2} = 2 - \sqrt{3}, \qquad x_2 = \frac{4 + \sqrt{12}}{2} = 2 + \sqrt{3}.$$

**Étape 3 — Vérifier et compter.**
Les deux nombres $2 - \sqrt{3} \approx 0{,}268$ et $2 + \sqrt{3} \approx 3{,}732$ sont bien réels et différents, et aucun ne rend le dénominateur nul. L'équation admet donc exactement deux solutions. On peut aussi le lire sur le tableau de variations : la droite d'équation $y = \frac{1}{4}$ coupe la courbe en deux points.

> **Conclusion.** L'équation $f(x) = \frac{1}{4}$ possède $\boxed{2}$ solutions réelles.`,
    r`**Étape 1 — Se ramener à l'étude de la différence.**
Pour tout $x \in I$ :
$$f(x) \ge g(x) \iff f(x) - g(x) \ge 0 \iff h(x) \ge 0,$$
où $h = f - g$.

**Étape 2 — Interpréter avec le minimum de $h$.**
Dire que $h(x) \ge 0$ pour tout $x \in I$, c'est dire que $h$ ne prend que des valeurs positives ou nulles sur $I$. Le plus petit nombre pris par $h$ sur $I$, c'est-à-dire son minimum, est alors positif ou nul. Réciproquement, si le minimum de $h$ sur $I$ est positif ou nul, alors $h(x) \ge 0$ pour tout $x \in I$.

**Étape 3 — Éliminer les autres conditions.**
Un maximum positif ou nul ne garantit pas que $h$ soit positive partout (elle peut devenir négative ailleurs). Le fait que $h$ soit croissante ne suffit pas si $h$ démarre avec des valeurs négatives. Enfin, la seule condition $h(0) \ge 0$ ne dit rien sur les autres valeurs de $x$. La condition correcte est donc le minimum positif ou nul.

> **Conclusion.** La bonne réponse est la proposition D : « le minimum de $h$ sur $I$ est positif ou nul ».`,
    r`**Étape 1 — Étudier les variations de $f$.**
On a déjà établi que pour $f(x) = x^3 - 3x$ :
$$f'(x) = 3(x - 1)(x + 1),$$
et que $f$ est croissante sur $[-2\,;\,-1]$, décroissante sur $[-1\,;\,1]$ et croissante sur $[1\,;\,2]$.

**Étape 2 — Comparer les sommets du tableau de variations.**
Les valeurs aux extrémités et aux bornes des intervalles de monotonie sont :
$$f(-2) = -2, \qquad f(-1) = 2, \qquad f(1) = -2, \qquad f(2) = 2.$$
Le maximum vaut donc $2$, et il est atteint deux fois : en $x = -1$ (sommet local) et en $x = 2$ (borne droite de l'intervalle).

**Étape 3 — Éliminer les autres propositions.**
Le maximum n'est pas atteint uniquement en $-1$ ni uniquement en $2$, puisque $f(-1) = f(2) = 2$. En $x = 1$, on a $f(1) = -2$, qui est un minimum et non un maximum. Seule la proposition C convient.

> **Conclusion.** La bonne réponse est la proposition C : « en $x = -1$ et en $x = 2$ ».`,
    r`**Étape 1 — Vérifier les propositions A, B et C.**
On a $f'(x) = 3(x - 1)(x + 1)$.
- A : sur $[-2\,;\,-1[$, $x - 1 < 0$ et $x + 1 < 0$, donc $f'(x) > 0$ : $f$ est croissante sur $[-2\,;\,-1]$. A est vraie.
- B : sur $]-1\,;\,1[$, $x - 1 < 0$ et $x + 1 > 0$, donc $f'(x) < 0$ : $f$ est décroissante sur $[-1\,;\,1]$. B est vraie.
- C : le tableau de variations donne $f(-1) = f(2) = 2$ pour maximum et $f(-2) = f(1) = -2$ pour minimum. Donc $-2 \le f(x) \le 2$ pour tout $x \in [-2\,;\,2]$. C est vraie.

**Étape 2 — Éliminer la proposition D.**
Sur $[-1\,;\,2]$, la fonction $f$ commence par décroître sur $[-1\,;\,1]$ puis croît sur $[1\,;\,2]$. Elle n'est donc pas croissante sur tout l'intervalle $[-1\,;\,2]$ : D est fausse. Par exemple $f(-1) = 2$ et $f(0) = 0$, donc $f(-1) > f(0)$ alors que $-1 < 0$.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $f$ est croissante sur $[-2\,;\,-1]$. », la proposition B : « $f$ est décroissante sur $[-1\,;\,1]$. » et la proposition C : « Pour tout $x \in [-2\,;\,2]$, $-2 \le f(x) \le 2$. »`,
    r`**Étape 1 — Factoriser l'équation.**
Pour tout réel $x$ :
$$x^3 - 3x = 0 \iff x(x^2 - 3) = 0.$$
C'est un produit nul, donc :
$$x = 0 \qquad\text{ou}\qquad x^2 - 3 = 0.$$

**Étape 2 — Résoudre $x^2 = 3$.**
L'équation $x^2 = 3$ possède deux solutions réelles :
$$x = \sqrt{3} \qquad\text{et}\qquad x = -\sqrt{3}.$$

**Étape 3 — Vérifier l'appartenance à $[-2\,;\,2]$.**
On a $1 < 3 < 4$, donc $1 < \sqrt{3} < 2$, soit $-2 < -\sqrt{3} < -1$. Les trois nombres $-\sqrt{3}$, $0$ et $\sqrt{3}$ appartiennent donc bien à l'intervalle $[-2\,;\,2]$. Ils sont distincts, et ce sont les seules solutions.

> **Conclusion.** L'équation $f(x) = 0$ possède $\boxed{3}$ solutions dans $[-2\,;\,2]$.`,
  ],
  "1re-etude-fonctions-p8-s1": [
    r`**Étape 1 — Traduire l'hypothèse sur le minimum.**
Soit $m$ le minimum de $f$ sur $I$. L'énoncé suppose $m > 0$. Par définition du minimum, pour tout $x \in I$, on a $f(x) \ge m$.

**Étape 2 — Combiner les deux inégalités.**
Pour tout $x \in I$ :
$$f(x) \ge m > 0,$$
donc $f(x) > 0$. La fonction $f$ est strictement positive sur tout l'intervalle $I$.

**Étape 3 — Éliminer les autres propositions.**
La fonction ne peut pas être négative sur $I$ puisque $f(x) > 0$ partout. Comme elle est strictement positive, elle ne s'annule jamais : la proposition C est fausse. Enfin, un minimum strictement positif n'est pas forcément supérieur ou égal à $1$ : par exemple $f(x) = 0{,}5$ sur $I$ a pour minimum $0{,}5 > 0$, sans vérifier $f(x) \ge 1$.

> **Conclusion.** La bonne réponse est la proposition A : « $f(x) > 0$ pour tout $x \in I$ ».`,
    r`**Étape 1 — Mettre le trinôme sous forme canonique.**
Pour tout réel $x$ :
$$x^2 - 4x + 5 = (x - 2)^2 - 4 + 5 = (x - 2)^2 + 1.$$

**Étape 2 — En déduire le signe de $f$.**
Pour tout réel $x$, $(x - 2)^2 \ge 0$, donc :
$$f(x) = (x - 2)^2 + 1 \ge 1 > 0.$$
La fonction $f$ est strictement positive sur $\mathbb{R}$ : son minimum vaut $1$, atteint en $x = 2$, et il est strictement positif.

**Étape 3 — Conclure sur l'équation.**
L'équation $f(x) = 0$ n'a donc aucune solution réelle, puisque $f(x)$ ne peut jamais valoir $0$. On peut aussi le vérifier par le discriminant : $\Delta = (-4)^2 - 4 \times 1 \times 5 = 16 - 20 = -4 < 0$.

> **Conclusion.** L'équation $f(x) = 0$ possède $\boxed{0}$ solution réelle.`,
    r`**Étape 1 — Utiliser la stricte croissance.**
La fonction $f$ est strictement croissante sur $[-2\,;\,3]$. Cela signifie que pour tous $x_1 < x_2$ dans cet intervalle, $f(x_1) < f(x_2)$. En particulier, $f$ ne peut pas prendre deux fois la même valeur : l'équation $f(x) = 0$ a au plus une solution.

**Étape 2 — Montrer qu'une solution existe.**
On a $f(-2) = -1 < 0$ et $f(3) = 4 > 0$. La fonction $f$ est continue sur $[-2\,;\,3]$ et change de signe entre $-2$ et $3$. D'après le théorème des valeurs intermédiaires, il existe au moins un réel $x_0 \in [-2\,;\,3]$ tel que $f(x_0) = 0$.

**Étape 3 — Conclure à l'unicité.**
L'équation a au moins une solution et au plus une solution : elle en possède donc exactement une. Les propositions A, C et D sont fausses.

> **Conclusion.** La bonne réponse est la proposition B : « $f$ s'annule exactement une fois sur $[-2\,;\,3]$ ».`,
    r`**Étape 1 — Factoriser le trinôme.**
On cherche deux nombres dont la somme vaut $2$ et le produit vaut $-3$ : ce sont $3$ et $-1$. Donc :
$$x^2 - 2x - 3 = (x - 3)(x + 1).$$

**Étape 2 — Résoudre l'équation.**
L'équation $x^2 - 2x - 3 = 0$ équivaut à :
$$(x - 3)(x + 1) = 0 \iff x = 3 \quad\text{ou}\quad x = -1.$$
Les solutions sont donc $-1$ et $3$.

**Étape 3 — Choisir la plus petite.**
Parmi $-1$ et $3$, la plus petite solution est $-1$.

> **Conclusion.** La plus petite solution est $\boxed{-1}$.`,
    r`**Étape 1 — Étudier $f(x) = x^2 + 1$.**
Pour tout réel $x$, $x^2 \ge 0$, donc $x^2 + 1 \ge 1 > 0$. La fonction A est strictement positive sur $\mathbb{R}$.

**Étape 2 — Étudier $f(x) = x^2 - 2x + 2$.**
On reconnaît le début d'une identité remarquable :
$$x^2 - 2x + 2 = (x - 1)^2 - 1 + 2 = (x - 1)^2 + 1.$$
Comme $(x - 1)^2 \ge 0$, on a $f(x) \ge 1 > 0$ pour tout réel $x$. La fonction B convient.

**Étape 3 — Éliminer C et retenir D.**
- C : $f(x) = x^2 - 4x + 3$. En $x = 2$, $f(2) = 4 - 8 + 3 = -1 < 0$. La fonction C n'est pas strictement positive sur $\mathbb{R}$.
- D : $x^4 \ge 0$ pour tout réel $x$, donc $x^4 + 1 \ge 1 > 0$. La fonction D convient.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $f(x) = x^2 + 1$ », la proposition B : « $f(x) = x^2 - 2x + 2$ » et la proposition D : « $f(x) = x^4 + 1$ ».`,
    r`**Étape 1 — Montrer l'existence d'une solution.**
La fonction $f$ est continue sur $[-1\,;\,4]$. On a $f(-1) = 6 > 0$ et $f(4) = -3 < 0$. Le nombre $0$ est compris entre $f(4)$ et $f(-1)$, donc d'après le théorème des valeurs intermédiaires, l'équation $f(x) = 0$ possède au moins une solution dans $[-1\,;\,4]$.

**Étape 2 — Montrer l'unicité.**
La fonction $f$ est strictement décroissante sur $[-1\,;\,4]$. Deux nombres différents de cet intervalle ne peuvent donc pas avoir la même image : l'équation $f(x) = 0$ possède au plus une solution.

**Étape 3 — Conclure.**
L'équation possède exactement une solution sur $[-1\,;\,4]$. Cette solution est l'unique réel $x_0$ tel que $f(x_0) = 0$.

> **Conclusion.** L'équation $f(x) = 0$ possède $\boxed{1}$ solution sur $[-1\,;\,4]$.`,
    r`**Étape 1 — Analyser chaque intervalle de monotonie.**
Le tableau de variations donne trois intervalles :
- sur $]-\infty\,;\,-2]$, $f$ croît de $-\infty$ à $5$ ;
- sur $[-2\,;\,1]$, $f$ décroît de $5$ à $-4$ ;
- sur $[1\,;\,+\infty[$, $f$ croît de $-4$ à $+\infty$.

**Étape 2 — Compter les zéros sur chaque intervalle.**
- Sur $]-\infty\,;\,-2]$, $f$ est continue et strictement croissante de $-\infty$ à $5 > 0$ : elle s'annule exactement une fois.
- Sur $[-2\,;\,1]$, $f$ décroît de $5 > 0$ à $-4 < 0$ : elle s'annule exactement une fois.
- Sur $[1\,;\,+\infty[$, $f$ croît de $-4 < 0$ à $+\infty$ : elle s'annule exactement une fois.

**Étape 3 — Conclure.**
Ces trois solutions sont distinctes, car situées dans des intervalles disjoints (à part leurs extrémités, où $f$ ne vaut ni $5$ ni $-4$ égal à zéro). L'équation possède donc trois solutions réelles.

> **Conclusion.** L'équation $f(x) = 0$ possède $\boxed{3}$ solutions réelles.`,
    r`**Étape 1 — Lire le tableau de variations.**
La fonction $f$ est continue sur $[-3\,;\,2]$. Elle décroît de $f(-3) = 4$ jusqu'à son minimum $f(x_0) = -1$, puis croît de $-1$ jusqu'à $f(2) = 5$. Le minimum est négatif et les valeurs aux extrémités sont positives.

**Étape 2 — Localiser les zéros.**
Sur la branche décroissante, $f$ passe continûment de $4 > 0$ à $-1 < 0$ : elle s'annule une fois. Sur la branche croissante, elle passe continûment de $-1 < 0$ à $5 > 0$ : elle s'annule une fois. Entre ces deux zéros, $f$ est négative ; à l'extérieur de cet intervalle, $f$ est positive.

**Étape 3 — Choisir la proposition.**
$f$ est donc négative sur un intervalle contenant le minimum, et positive ailleurs sur $[-3\,;\,2]$. C'est exactement la proposition C.

> **Conclusion.** La bonne réponse est la proposition C : « $f(x)$ est négative sur un intervalle contenant le minimum, positive ailleurs ».`,
    r`**Étape 1 — Calculer la dérivée et étudier son signe.**
La fonction $f(x) = x^3 + 1$ est dérivable sur $\mathbb{R}$ et :
$$f'(x) = 3x^2.$$
Pour tout réel $x$, $3x^2 \ge 0$, et $f'(x) = 0$ seulement en $x = 0$. La fonction $f$ est donc strictement croissante sur $\mathbb{R}$.

**Étape 2 — Chercher le zéro.**
On résout $f(x) = 0$ :
$$x^3 + 1 = 0 \iff x^3 = -1 \iff x = -1.$$
La fonction s'annule donc en $x = -1$.

**Étape 3 — Éliminer les autres propositions.**
$f$ n'est pas décroissante, elle ne s'annule pas en $x = 1$ (car $f(1) = 2$), ne reste pas sans zéro et n'est pas décroissante puis croissante. Seule la proposition A convient.

> **Conclusion.** La bonne réponse est la proposition A : « $f$ est strictement croissante et s'annule en $x = -1$ ».`,
    r`**Étape 1 — Vérifier les propositions A et B.**
- A : si $f'(x) > 0$ sur $I$, alors $f$ est strictement croissante sur $I$. C'est le lien entre signe de la dérivée et sens de variation. A est vraie.
- B : si le minimum de $f$ sur $I$ est strictement positif, alors pour tout $x \in I$, $f(x) \ge \min f > 0$, donc $f(x) > 0$. B est vraie.

**Étape 2 — Vérifier la proposition C.**
Si $f$ est strictement croissante sur $I$ et change de signe, elle prend une valeur négative puis une valeur positive. Comme $f$ est dérivable, elle est continue sur $I$. Le théorème des valeurs intermédiaires assure l'existence d'un zéro ; la stricte croissance assure l'unicité. C est vraie.

**Étape 3 — Éliminer la proposition D.**
Une fonction strictement croissante n'est pas nécessairement positive. Par exemple $f(x) = x$ est strictement croissante sur $\mathbb{R}$, mais $f(-2) = -2 < 0$. D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Si $f'(x) > 0$ sur $I$, alors $f$ est strictement croissante sur $I$. », la proposition B : « Si le minimum de $f$ sur $I$ est strictement positif, alors $f(x) > 0$ pour tout $x \in I$. » et la proposition C : « Si $f$ est strictement croissante sur $I$ et change de signe, alors $f$ s'annule exactement une fois sur $I$. »`,
    r`**Étape 1 — Étudier les variations de $f$.**
$f(x) = x^3 - 3x + 4$ est dérivable sur $\mathbb{R}$ et :
$$f'(x) = 3x^2 - 3 = 3(x - 1)(x + 1).$$
$f'(x) > 0$ sur $]-\infty\,;\,-1[$ et sur $]1\,;\,+\infty[$, $f'(x) < 0$ sur $]-1\,;\,1[$. Donc $f$ croît sur $]-\infty\,;\,-1]$, décroît sur $[-1\,;\,1]$ et croît sur $[1\,;\,+\infty[$.

**Étape 2 — Calculer les extrema locaux.**
$$f(-1) = -1 + 3 + 4 = 6, \qquad f(1) = 1 - 3 + 4 = 2.$$
Le maximum local vaut $6$ et le minimum local vaut $2$. De plus, $\lim_{x \to -\infty} f(x) = -\infty$ et $\lim_{x \to +\infty} f(x) = +\infty$.

**Étape 3 — Compter les zéros.**
Sur $[1\,;\,+\infty[$, $f$ croît à partir de $f(1) = 2 > 0$ : pas de zéro. Sur $[-1\,;\,1]$, $f$ décroît de $6$ à $2$, donc reste strictement positive : pas de zéro. Sur $]-\infty\,;\,-1]$, $f$ croît continûment de $-\infty$ à $6 > 0$ : elle s'annule exactement une fois. L'équation possède donc une seule solution réelle.

> **Conclusion.** L'équation $f(x) = 0$ possède $\boxed{1}$ solution réelle.`,
    r`**Étape 1 — Étudier les variations de $f$.**
$f(x) = x^3 - 3x + 2$ est dérivable sur $\mathbb{R}$ et :
$$f'(x) = 3x^2 - 3 = 3(x - 1)(x + 1).$$
$f$ croît sur $]-\infty\,;\,-1]$, décroît sur $[-1\,;\,1]$ et croît sur $[1\,;\,+\infty[$.

**Étape 2 — Calculer les extrema locaux.**
$$f(-1) = -1 + 3 + 2 = 4, \qquad f(1) = 1 - 3 + 2 = 0.$$
Le minimum local vaut $0$, atteint en $x = 1$ : la courbe est tangente à l'axe des abscisses en ce point.

**Étape 3 — Compter les solutions distinctes.**
- Sur $]-\infty\,;\,-1]$, $f$ croît de $-\infty$ à $4$ : un zéro (qui est $x = -2$, car $f(-2) = 0$).
- Sur $[-1\,;\,1]$, $f$ décroît de $4$ à $0$ : elle ne s'annule qu'en $x = 1$.
- Sur $[1\,;\,+\infty[$, $f$ croît à partir de $0$ : elle ne s'annule qu'en $x = 1$.

Le zéro $x = 1$ est compté une seule fois comme solution distincte. On peut vérifier par factorisation : $x^3 - 3x + 2 = (x - 1)^2(x + 2)$, donc les solutions sont $-2$ et $1$.

> **Conclusion.** L'équation $f(x) = 0$ possède $\boxed{2}$ solutions réelles distinctes.`,
    r`**Étape 1 — Utiliser la décroissance sur $]-\infty\,;\,0]$.**
Sur $]-\infty\,;\,0]$, $f$ est continue et strictement décroissante. Elle passe de $\lim_{x \to -\infty} f(x) = +\infty$ à $f(0) = -2 < 0$. D'après le théorème des valeurs intermédiaires, l'équation $f(x) = 0$ possède exactement une solution sur $]-\infty\,;\,0]$.

**Étape 2 — Utiliser la croissance sur $[0\,;\,+\infty[$.**
Sur $[0\,;\,+\infty[$, $f$ est continue et strictement croissante. Elle passe de $f(0) = -2 < 0$ à $\lim_{x \to +\infty} f(x) = +\infty$. L'équation $f(x) = 0$ possède donc exactement une solution sur $[0\,;\,+\infty[$.

**Étape 3 — Conclure.**
Les deux solutions sont distinctes (l'une est strictement négative, l'autre strictement positive) et il n'y en a pas d'autres. L'équation possède donc exactement deux solutions réelles. La valeur $f(0) = -2$ exclut $x = 0$.

> **Conclusion.** La bonne réponse est la proposition C : « $2$ ».`,
    r`**Étape 1 — Calculer la dérivée.**
$f(x) = x^3 - 3x$ est dérivable sur $\mathbb{R}$ et :
$$f'(x) = 3x^2 - 3 = 3(x - 1)(x + 1).$$

**Étape 2 — Dresser le tableau de signes de $f'(x)$.**
Le trinôme $3(x - 1)(x + 1)$ est positif à l'extérieur de $[-1\,;\,1]$ et négatif à l'intérieur :
- $f'(x) > 0$ sur $]-\infty\,;\,-1[$ ;
- $f'(x) < 0$ sur $]-1\,;\,1[$ ;
- $f'(x) > 0$ sur $]1\,;\,+\infty[$.

**Étape 3 — Identifier les extrema locaux.**
La dérivée s'annule en changeant de signe :
- en $x = -1$, elle passe de $+$ à $-$ : $f$ admet un maximum local en $x = -1$, valant $f(-1) = 2$ ;
- en $x = 1$, elle passe de $-$ à $+$ : $f$ admet un minimum local en $x = 1$, valant $f(1) = -2$.

La fonction n'est donc ni strictement croissante ni strictement décroissante sur $\mathbb{R}$. Seule la proposition B convient.

> **Conclusion.** La bonne réponse est la proposition B : « $f$ admet un maximum local en $x = -1$ et un minimum local en $x = 1$ ».`,
    r`**Étape 1 — Lire les variations et les limites.**
La fonction $f$ croît sur $]-\infty\,;\,-2]$ de $-\infty$ à $f(-2) = 4$, puis décroît sur $[-2\,;\,1]$ de $4$ à $f(1) = 0$, puis croît sur $[1\,;\,+\infty[$ de $0$ à $+\infty$.

**Étape 2 — Vérifier les propositions A, B et D.**
- A : sur $]-\infty\,;\,-2]$, $f$ croît continûment de $-\infty$ à $4 > 0$ : un premier zéro. Sur $[-2\,;\,1]$, $f$ décroît de $4$ à $0$ : elle ne s'annule qu'en $x = 1$. Sur $[1\,;\,+\infty[$, $f$ croît à partir de $0$ : elle ne s'annule qu'en $x = 1$, déjà compté. Il y a donc exactement deux solutions réelles distinctes. A est vraie.
- B : sur $]1\,;\,+\infty[$, $f$ est strictement croissante et $f(1) = 0$, donc pour $x > 1$, $f(x) > f(1) = 0$. B est vraie.
- D : sur $[-2\,;\,1]$, $f$ est continue et strictement décroissante de $4$ à $0$ : l'équation $f(x) = 0$ y possède l'unique solution $x = 1$. D est vraie.

**Étape 3 — Éliminer la proposition C.**
Sur $]-\infty\,;\,-2]$, $f$ croît de $-\infty$ à $4$ et change donc de signe : elle n'est pas négative sur tout cet intervalle (elle est négative avant son zéro, puis positive). C est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « L'équation $f(x) = 0$ possède exactement deux solutions réelles distinctes. », la proposition B : « $f(x) > 0$ pour tout $x \in ]1\,;\,+\infty[$. » et la proposition D : « L'équation $f(x) = 0$ possède une unique solution sur $[-2\,;\,1]$. »`,
    r`**Étape 1 — Étudier les variations de $f_m$.**
Pour $m$ réel, $f_m(x) = x^3 - 3x + m$ est dérivable sur $\mathbb{R}$ et :
$$f_m'(x) = 3x^2 - 3 = 3(x - 1)(x + 1).$$
Comme la constante $m$ ne change pas la dérivée, $f_m$ croît sur $]-\infty\,;\,-1]$, décroît sur $[-1\,;\,1]$ et croît sur $[1\,;\,+\infty[$.

**Étape 2 — Calculer les extrema locaux en fonction de $m$.**
Le maximum local est atteint en $x = -1$ :
$$f_m(-1) = (-1)^3 - 3(-1) + m = m + 2.$$
Le minimum local est atteint en $x = 1$ :
$$f_m(1) = 1^3 - 3 \times 1 + m = m - 2.$$
De plus, $\lim_{x \to -\infty} f_m(x) = -\infty$ et $\lim_{x \to +\infty} f_m(x) = +\infty$.

**Étape 3 — Discuter le nombre de solutions.**
- Si $m > 2$, alors $m - 2 > 0$ : le minimum local est strictement positif, donc $f_m(x) > 0$ sur $[-1\,;\,+\infty[$. Seule la branche $]-\infty\,;\,-1]$ croise $0$, une fois : une solution.
- Si $m < -2$, alors $m + 2 < 0$ : le maximum local est strictement négatif, donc $f_m(x) < 0$ sur $]-\infty\,;\,1]$. Seule la branche $[1\,;\,+\infty[$ croise $0$, une fois : une solution.
- Si $m = 2$, alors $f_m(1) = 0$ et $f_m(-1) = 4$ : les solutions sont $x = -2$ et $x = 1$, soit deux solutions distinctes.
- Si $m = -2$, alors $f_m(-1) = 0$ et $f_m(1) = -4$ : les solutions sont $x = -1$ et $x = 2$, soit deux solutions distinctes.
- Si $-2 < m < 2$, alors le maximum est positif et le minimum est négatif : chaque branche croise $0$ une fois, soit trois solutions distinctes.

Parmi les entiers $m \in [-3\,;\,3]$, l'équation possède exactement une solution réelle pour $m = -3$ et pour $m = 3$, c'est-à-dire pour $2$ valeurs de $m$.

> **Conclusion.** Il y a $\boxed{2}$ valeurs de $m$ qui donnent exactement une solution réelle.`,
    r`**Étape 1 — Étudier les variations de $f$.**
Sur $]0\,;\,+\infty[$, $f(x) = x + \frac{1}{x}$ est dérivable et :
$$f'(x) = 1 - \frac{1}{x^2} = \frac{x^2 - 1}{x^2} = \frac{(x - 1)(x + 1)}{x^2}.$$
Sur $]0\,;\,+\infty[$, $x^2 > 0$ et $x + 1 > 0$, donc $f'(x)$ a le signe de $x - 1$. Ainsi $f$ décroît sur $]0\,;\,1]$ et croît sur $[1\,;\,+\infty[$.

**Étape 2 — Lire le minimum.**
Le minimum de $f$ est atteint en $x = 1$ et vaut :
$$f(1) = 1 + \frac{1}{1} = 2.$$
De plus, $\lim_{x \to 0^+} f(x) = +\infty$ et $\lim_{x \to +\infty} f(x) = +\infty$.

**Étape 3 — Discuter suivant la valeur $\frac{5}{2}$.**
Comme $\frac{5}{2} = 2{,}5 > 2$ :
- sur $]0\,;\,1]$, $f$ est continue et strictement décroissante de $+\infty$ à $2$ : l'équation $f(x) = \frac{5}{2}$ y possède exactement une solution ;
- sur $[1\,;\,+\infty[$, $f$ est continue et strictement croissante de $2$ à $+\infty$ : l'équation y possède exactement une solution.

Il y a donc deux solutions au total. On peut les retrouver par le calcul :
$$x + \frac{1}{x} = \frac{5}{2} \iff 2x^2 - 5x + 2 = 0 \iff (2x - 1)(x - 2) = 0,$$
d'où $x = \frac{1}{2}$ et $x = 2$.

> **Conclusion.** L'équation $f(x) = \frac{5}{2}$ possède $\boxed{2}$ solutions.`,
    r`**Étape 1 — Lire le tableau de variations.**
La fonction $f$ :
- croît sur $]-\infty\,;\,-1]$ de $-\infty$ à $f(-1) = 3$ ;
- décroît sur $[-1\,;\,2]$ de $3$ à $f(2) = -1$ ;
- croît sur $[2\,;\,+\infty[$ de $-1$ à $+\infty$.

**Étape 2 — Compter les intersections avec la droite $y = k$.**
Pour $k \in \mathbb{R}$, on cherche les points d'intersection de la courbe avec la droite horizontale d'équation $y = k$ :
- sur $]-\infty\,;\,-1]$, $f$ prend exactement les valeurs de $]-\infty\,;\,3]$ : une intersection si $k \le 3$, aucune si $k > 3$ ;
- sur $[-1\,;\,2]$, $f$ prend exactement les valeurs de $[-1\,;\,3]$ : une intersection si $-1 \le k \le 3$, aucune sinon ;
- sur $[2\,;\,+\infty[$, $f$ prend exactement les valeurs de $[-1\,;\,+\infty[$ : une intersection si $k \ge -1$, aucune si $k < -1$.

**Étape 3 — Identifier les valeurs donnant trois solutions distinctes.**
Il faut une intersection sur chacune des trois branches, et ces intersections doivent être distinctes. Cela se produit lorsque :
$$k \le 3 \quad\text{et}\quad -1 \le k \le 3 \quad\text{et}\quad k \ge -1,$$
avec en outre $k \neq 3$ et $k \neq -1$, car pour $k = 3$ les deux premières branches se rencontrent en $x = -1$ (deux solutions distinctes), et pour $k = -1$ les deux dernières se rencontrent en $x = 2$ (deux solutions distinctes). On obtient donc exactement trois solutions distinctes lorsque :
$$-1 < k < 3.$$
Les autres propositions donnent une seule solution ($k < -1$ ou $k > 3$) ou deux solutions ($k = -1$ ou $k = 3$).

> **Conclusion.** La bonne réponse est la proposition D : « $-1 < k < 3$ ».`,
    r`**Étape 1 — Étudier les variations de $f$.**
$f(x) = x^3 - 3x + 1$ est dérivable sur $\mathbb{R}$ et :
$$f'(x) = 3x^2 - 3 = 3(x - 1)(x + 1).$$
Le signe de $f'(x)$ est positif sur $]-\infty\,;\,-1[$ et sur $]1\,;\,+\infty[$, négatif sur $]-1\,;\,1[$. Donc $f$ est strictement croissante sur $]-\infty\,;\,-1]$, strictement décroissante sur $[-1\,;\,1]$ et strictement croissante sur $[1\,;\,+\infty[$.

**Étape 2 — Vérifier les propositions A et B.**
La proposition A est exactement le résultat de l'étape 1 : elle est vraie. La proposition B l'est aussi, puisque $f$ décroît strictement sur $[-1\,;\,1]$.

**Étape 3 — Vérifier C et éliminer D.**
Calculons les extrema :
$$f(-1) = (-1)^3 - 3(-1) + 1 = -1 + 3 + 1 = 3,$$
$$f(1) = 1^3 - 3 \times 1 + 1 = -1.$$
De plus $\lim_{x \to -\infty} f(x) = -\infty$ et $\lim_{x \to +\infty} f(x) = +\infty$. Sur chacune des trois branches de monotonie, $f$ change de signe :
- sur $]-\infty\,;\,-1]$, elle croît de $-\infty$ à $3 > 0$ : un zéro ;
- sur $[-1\,;\,1]$, elle décroît de $3 > 0$ à $-1 < 0$ : un zéro ;
- sur $[1\,;\,+\infty[$, elle croît de $-1 < 0$ à $+\infty$ : un zéro.
Ces trois zéros sont distincts, donc l'équation $f(x) = 0$ possède trois solutions réelles distinctes. C est vraie. En revanche, $f(1) = -1 < 0$, donc $f$ n'est pas strictement positive sur $\mathbb{R}$ : D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $f$ est strictement croissante sur $]-\infty\,;\,-1]$ et sur $[1\,;\,+\infty[$. », la proposition B : « $f$ est strictement décroissante sur $[-1\,;\,1]$. » et la proposition C : « L'équation $f(x) = 0$ possède trois solutions réelles distinctes. »`,
    r`**Étape 1 — Se ramener à l'étude de $f$ et d'une droite horizontale.**
L'équation $f(x) = 2$ s'écrit $x^3 - 3x + 1 = 2$, soit $x^3 - 3x - 1 = 0$. Pour utiliser le tableau de variations de $f(x) = x^3 - 3x + 1$, on cherche les intersections de la courbe de $f$ avec la droite d'équation $y = 2$.

**Étape 2 — Rappeler les variations et les extrema de $f$.**
On a $f'(x) = 3(x - 1)(x + 1)$, donc $f$ croît sur $]-\infty\,;\,-1]$, décroît sur $[-1\,;\,1]$ et croît sur $[1\,;\,+\infty[$. Les extrema valent :
$$f(-1) = 3, \qquad f(1) = -1.$$
De plus $\lim_{x \to -\infty} f(x) = -\infty$ et $\lim_{x \to +\infty} f(x) = +\infty$.

**Étape 3 — Compter les solutions.**
La valeur $2$ vérifie $-1 < 2 < 3$. La droite $y = 2$ coupe donc la courbe en trois points :
- un sur $]-\infty\,;\,-1[$, car $f$ y croît de $-\infty$ à $3$ ;
- un sur $]-1\,;\,1[$, car $f$ y décroît de $3$ à $-1$ ;
- un sur $]1\,;\,+\infty[$, car $f$ y croît de $-1$ à $+\infty$.

Ces trois points sont distincts (les extrema ne valent pas $2$), donc l'équation $f(x) = 2$ possède exactement trois solutions réelles.

> **Conclusion.** L'équation $f(x) = 2$ possède $\boxed{3}$ solutions réelles.`,
  ],
  "2nde-variations-p7-s0": [
    r`**Étape 1 — Vérifier l'ensemble de définition.**
La fonction $f(x)=x^2$ est définie sur $\mathbb{R}$. Pour tout $x\in\mathbb{R}$, $-x\in\mathbb{R}$ : l'ensemble de définition est symétrique par rapport à $0$.

**Étape 2 — Calculer $f(-x)$.**
Pour tout réel $x$,
$$f(-x)=(-x)^2=x^2=f(x).$$
La fonction $f$ vérifie donc $f(-x)=f(x)$ : elle est paire. Elle n'est pas impaire, car $f(1)=1$ tandis que $-f(1)=-1$.

> **Conclusion.** La fonction $f(x)=x^2$ est « paire ».`,
    r`**Étape 1 — Rappeler la définition.**
Une fonction $f$ est impaire lorsque son ensemble de définition est symétrique par rapport à $0$ et que $f(-x)=-f(x)$ pour tout $x$ de cet ensemble.

**Étape 2 — Tester les propositions.**
Pour $f(x)=x^3$, on a $f(-x)=(-x)^3=-x^3=-f(x)$ : la fonction cube est impaire, donc C convient.
A : $(-x)^2=x^2=f(x)$, fonction paire. B : $\lvert -x \rvert=\lvert x \rvert$, fonction paire. D : $f(-x)=-x+1$ n'est ni égal à $x+1$, ni à $-(x+1)$.

**Étape 3 — Conclure.**
Seule la fonction cube est impaire.

> **Conclusion.** La bonne réponse est la proposition C : « $f(x)=x^3$ ».`,
    r`**Étape 1 — Utiliser la définition d'une fonction impaire.**
Comme $f$ est impaire, pour tout réel $x$ on a $f(-x)=-f(x)$. En particulier, pour $x=3$ :
$$f(-3)=-f(3).$$

**Étape 2 — Remplacer par la valeur donnée.**
On sait que $f(3)=7$, donc $f(-3)=-7$.

**Étape 3 — Vérifier la cohérence.**
Les valeurs en $3$ et en $-3$ sont opposées, ce qui correspond bien à la symétrie par rapport à l'origine de la courbe d'une fonction impaire.

> **Conclusion.** On a $f(-3)=\boxed{-7}$.`,
    r`**Étape 1 — Examiner l'ensemble de définition.**
La fonction $f(x)=\sqrt{x}$ est définie sur $D_f=[0\,;\,+\infty[$.

**Étape 2 — Tester la symétrie du domaine.**
Le nombre $x=4$ appartient à $D_f$, mais $-4$ n'appartient pas à $D_f$. L'ensemble de définition n'est donc pas symétrique par rapport à $0$ : la question de la parité ne se pose même pas.

**Étape 3 — Conclure.**
La fonction racine carrée n'est ni paire ni impaire. L'affirmation est fausse.

> **Conclusion.** La réponse est « faux ».`,
    r`**Étape 1 — Calculer $f(-x)$.**
Pour $f(x)=x^2+x$, on a
$$f(-x)=(-x)^2+(-x)=x^2-x.$$
Cette expression n'est ni égale à $f(x)=x^2+x$, ni égale à $-f(x)=-x^2-x$.

**Étape 2 — Donner un contre-exemple.**
On peut aussi calculer $f(-1)=1-1=0$ et $f(1)=1+1=2$. On a $f(-1)\ne f(1)$ : $f$ n'est pas paire. Et $f(-1)=0\ne -2=-f(1)$ : $f$ n'est pas impaire.

**Étape 3 — Éliminer les autres propositions.**
B et C sont donc exclues, et D aussi puisqu'une fonction à la fois paire et impaire serait la fonction nulle. Seule la proposition A convient.

> **Conclusion.** La bonne réponse est la proposition A : « ni paire ni impaire ».`,
    r`**Étape 1 — Utiliser la parité.**
La fonction $f$ est paire, donc pour tout réel $x$, $f(-x)=f(x)$.

**Étape 2 — Appliquer avec $x=4$.**
Comme $4$ et $-4$ appartiennent à l'ensemble de définition $\mathbb{R}$, on obtient $f(4)=f(-4)$.

**Étape 3 — Conclure.**
Comme $f(-4)=9$, on a $f(4)=9$. Les points $(-4\,;\,9)$ et $(4\,;\,9)$ de la courbe ont la même ordonnée et des abscisses opposées : ils sont symétriques par rapport à l'axe des ordonnées.

> **Conclusion.** On a $f(4)=\boxed{9}$.`,
    r`**Étape 1 — Vérifier le domaine de définition.**
La fonction $f(x)=\frac{1}{x}$ est définie sur $\mathbb{R}^*=\mathbb{R}\setminus\{0\}$. Pour tout $x\ne 0$, on a $-x\ne 0$ : cet ensemble est symétrique par rapport à $0$.

**Étape 2 — Calculer $f(-x)$.**
Pour $x\ne 0$,
$$f(-x)=\frac{1}{-x}=-\frac{1}{x}=-f(x).$$
La fonction est donc impaire.

**Étape 3 — Éliminer les autres propositions.**
A est fausse car $f(-x)\ne f(x)$. C est fausse : le fait que $0$ n'appartienne pas au domaine n'empêche pas la parité, seule la symétrie de $D_f$ compte. D est fausse car $f$ n'est pas nulle. Seule la proposition B convient.

> **Conclusion.** La bonne réponse est la proposition B : « elle est impaire car $f(-x)=-f(x)$ ».`,
    r`**Étape 1 — Remplacer $x$ par $-3$.**
On a $f(x)=\frac{1}{x^2+1}$, donc
$$f(-3)=\frac{1}{(-3)^2+1}=\frac{1}{9+1}=\frac{1}{10}=0{,}1.$$

**Étape 2 — Contrôler par la parité.**
La fonction $f$ est paire : $f(-x)=\frac{1}{(-x)^2+1}=\frac{1}{x^2+1}=f(x)$. On peut donc aussi calculer $f(3)=\frac{1}{3^2+1}=\frac{1}{10}$, ce qui confirme le résultat.

**Étape 3 — Conclure.**
La valeur exacte est $0{,}1$.

> **Conclusion.** On a $f(-3)=\boxed{0.1}$.`,
    r`**Étape 1 — Utiliser la parité pour chaque terme.**
Comme $f$ est impaire, $f(-x)=-f(x)$ pour tout réel $x$. Ainsi
$$f(-5)=-f(5)=-(-3)=3, \qquad f(-2)=-f(2)=-4.$$

**Étape 2 — Additionner.**
$$f(-5)+f(-2)=3+(-4)=-1.$$

**Étape 3 — Vérifier.**
On a bien $f(-5)=3$, opposé de $f(5)=-3$, et $f(-2)=-4$, opposé de $f(2)=4$. Les deux calculs sont indépendants : chaque valeur en un réel négatif est l'opposé de la valeur en le réel positif correspondant. La somme cherchée vaut donc $-1$.

> **Conclusion.** On a $f(-5)+f(-2)=\boxed{-1}$.`,
    r`**Étape 1 — Analyser A et B.**
A : la fonction nulle $f(x)=0$ vérifie $f(-x)=0=f(x)$ et $f(-x)=0=-0=-f(x)$ : elle est à la fois paire et impaire. Vrai.
B : si $f$ est impaire et $0\in D_f$, alors $f(-0)=-f(0)$, soit $f(0)=-f(0)$, donc $2f(0)=0$ et $f(0)=0$. Vrai.

**Étape 2 — Analyser C.**
C : $f(x)=\sqrt{x}$ est définie sur $[0\,;\,+\infty[$, qui n'est pas symétrique par rapport à $0$ (par exemple $-1$ n'est pas dans le domaine). Elle n'est ni paire ni impaire. Faux.

**Étape 3 — Analyser D.**
D : une fonction paire n'est pas forcément définie sur $\mathbb{R}$ ; il suffit que son domaine soit symétrique par rapport à $0$, comme $\mathbb{R}^*$ pour $f(x)=\frac{1}{x^2}$. Faux. Les affirmations vraies sont A et B.

> **Conclusion.** Les bonnes réponses sont la proposition A : « La fonction nulle $x \mapsto 0$ est à la fois paire et impaire. » et la proposition B : « Si $f$ est impaire et si $0\in D_f$, alors $f(0)=0$. ».`,
    r`**Étape 1 — Écrire la condition de parité.**
La fonction $f(x)=(x+a)^2$ est définie sur $\mathbb{R}$, ensemble symétrique par rapport à $0$. Elle est paire si et seulement si, pour tout réel $x$,
$$f(-x)=f(x) \iff (-x+a)^2=(x+a)^2.$$

**Étape 2 — Développer et simplifier.**
$$(a-x)^2-(a+x)^2=-4ax.$$
La condition devient donc $-4ax=0$ pour tout réel $x$.

**Étape 3 — Résoudre.**
Cette égalité est vraie pour tout $x$ si et seulement si $a=0$. Pour $a=0$, on retrouve $f(x)=x^2$, qui est bien paire.

> **Conclusion.** La valeur cherchée est $a=\boxed{0}$.`,
    r`**Étape 1 — Vérifier le domaine.**
La fonction $f(x)=\frac{x}{x^2+1}$ est définie sur $\mathbb{R}$, puisque $x^2+1>0$ pour tout réel $x$. Le domaine est symétrique par rapport à $0$.

**Étape 2 — Calculer $f(-x)$.**
Pour tout réel $x$,
$$f(-x)=\frac{-x}{(-x)^2+1}=\frac{-x}{x^2+1}=-\frac{x}{x^2+1}=-f(x).$$
La fonction $f$ vérifie donc $f(-x)=-f(x)$ : elle est impaire.

**Étape 3 — Éliminer les autres propositions.**
A est exclue puisque $f(-x)=-f(x)$ et non $f(x)$ ; C est exclue pour la même raison ; D est exclue car $f$ n'est pas la fonction nulle (par exemple $f(1)=\frac{1}{2}\ne 0$). Seule la proposition B convient.

> **Conclusion.** La bonne réponse est la proposition B : « $f$ est impaire ».`,
    r`**Étape 1 — Rappeler la définition.**
Une fonction $f$ est paire ou impaire seulement si elle est définie sur un ensemble $D_f$ symétrique par rapport à $0$, c'est-à-dire tel que pour tout $x\in D_f$, on ait $-x\in D_f$.

**Étape 2 — Expliquer pourquoi.**
Sans cette condition, l'égalité $f(-x)=f(x)$ ou $f(-x)=-f(x)$ n'a pas de sens pour certains $x$ du domaine : par exemple, pour $f(x)=\sqrt{x}$ définie sur $[0\,;\,+\infty[$, le nombre $-x$ n'est pas dans le domaine lorsque $x>0$.

**Étape 3 — Conclure.**
La condition de symétrie du domaine est donc indispensable : l'affirmation est vraie.

> **Conclusion.** La réponse est « vrai ».`,
    r`**Étape 1 — Remplacer $x$ par $-3$.**
Pour $f(x)=(x-1)^2-(x+1)^2$, on a
$$f(-3)=(-3-1)^2-(-3+1)^2=(-4)^2-(-2)^2.$$

**Étape 2 — Calculer.**
$$f(-3)=16-4=12.$$

**Étape 3 — Vérifier par une simplification.**
On peut développer : $(x-1)^2-(x+1)^2=(x^2-2x+1)-(x^2+2x+1)=-4x$. Ainsi $f(-3)=-4 \times (-3)=12$, ce qui confirme le résultat. La fonction $f(x)=-4x$ est d'ailleurs impaire.

> **Conclusion.** On a $f(-3)=\boxed{12}$.`,
    r`**Étape 1 — Analyser A et B.**
A : $f(x)=x^4-3x^2+1$ ne contient que des puissances paires, donc $f(-x)=x^4-3x^2+1=f(x)$ : $f$ est paire. Vraie.
B : $f(x)=x^3-2x$ vérifie $f(-x)=-x^3+2x=-(x^3-2x)=-f(x)$ : $f$ est impaire, donc pas paire. Fausse.

**Étape 2 — Analyser C.**
C : $f(x)=\lvert x \rvert+1$ vérifie $f(-x)=\lvert -x \rvert+1=\lvert x \rvert+1=f(x)$ : $f$ est paire. Vraie.

**Étape 3 — Analyser D.**
D : on a déjà vu que $f(x)=\frac{x}{x^2+1}$ vérifie $f(-x)=-f(x)$ : elle est impaire. Fausse. Les fonctions paires sont A et C.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $f(x)=x^4-3x^2+1$ » et la proposition C : « $f(x)=\lvert x \rvert+1$ ».`,
    r`**Étape 1 — Traduire la parité en équation.**
La fonction $f(x)=x^2+mx+3$ est définie sur $\mathbb{R}$. Elle est paire si et seulement si, pour tout réel $x$,
$$f(-x)=f(x) \iff x^2-mx+3=x^2+mx+3.$$

**Étape 2 — Simplifier.**
En retranchant $x^2+3$ des deux côtés, on obtient $-mx=mx$, soit $2mx=0$ pour tout réel $x$. La seule valeur possible est donc $m=0$.

**Étape 3 — Calculer $f(2)$.**
Avec $m=0$, on a $f(x)=x^2+3$, donc
$$f(2)=2^2+3=4+3=7.$$

> **Conclusion.** On a $f(2)=\boxed{7}$.`,
    r`**Étape 1 — Calculer $f(-x)$.**
Pour $f(x)=(x-2)^2+(x+2)^2$,
$$f(-x)=(-x-2)^2+(-x+2)^2=(x+2)^2+(x-2)^2=f(x).$$
La fonction $f$ est donc paire.

**Étape 2 — Vérifier qu'elle n'est pas impaire.**
On a $f(0)=(-2)^2+2^2=4+4=8\ne 0$. Si $f$ était impaire, on aurait $f(0)=0$ ; ce n'est pas le cas. Elle n'est donc pas à la fois paire et impaire.

**Étape 3 — Éliminer les autres propositions.**
A et C sont exclues ; B est exclue car $f(-x)=f(x)$. Seule la proposition D convient. On peut aussi développer : $f(x)=2x^2+8$, qui ne contient que des puissances paires.

> **Conclusion.** La bonne réponse est la proposition D : « $f$ est paire ».`,
    r`**Étape 1 — Utiliser la définition d'une fonction impaire en $0$.**
La fonction $f$ est impaire et définie sur $\mathbb{R}$, donc $0$ appartient à son domaine et
$$f(-0)=-f(0), \qquad \text{donc } f(0)=-f(0).$$

**Étape 2 — Résoudre.**
L'égalité $f(0)=-f(0)$ équivaut à $2f(0)=0$, donc $f(0)=0$.

**Étape 3 — Interpréter graphiquement.**
Le point de $\mathcal{C}_f$ d'abscisse $0$ a pour ordonnée $f(0)=0$ : c'est l'origine $O(0\,;\,0)$. La courbe passe bien par l'origine.

> **Conclusion.** La réponse est « vrai ».`,
    r`**Étape 1 — Montrer que $f$ est impaire.**
Pour $f(x)=x^5-3x^3+x$ et pour tout réel $x$,
$$f(-x)=(-x)^5-3(-x)^3+(-x)=-x^5+3x^3-x=-f(x).$$
La fonction $f$ est donc impaire.

**Étape 2 — Calculer $f(2)$.**
$$f(2)=2^5-3 \times 2^3+2=32-24+2=10.$$

**Étape 3 — Utiliser l'imparité.**
Comme $f$ est impaire, $f(-2)=-f(2)=-10$. On peut vérifier directement : $(-2)^5-3(-2)^3+(-2)=-32+24-2=-10$.

> **Conclusion.** On a $f(-2)=\boxed{-10}$.`,
    r`**Étape 1 — Analyser A et B.**
A : $f(-x)=(-x)^2-4=x^2-4=f(x)$, donc $f$ est paire. Vraie.
B : $g(-x)=(-x)^3-4(-x)=-x^3+4x=-(x^3-4x)=-g(x)$, donc $g$ est impaire. Vraie.

**Étape 2 — Analyser C.**
C : $h(-x)=f(-x)g(-x)=f(x)\times(-g(x))=-f(x)g(x)=-h(x)$. Le produit $h$ est impair, et non pair. Fausse.

**Étape 3 — Analyser D.**
D : calculons $(f+g)(1)=f(1)+g(1)=-3+(-3)=-6$ et $(f+g)(-1)=f(-1)+g(-1)=-3+3=0$. Comme $0\ne -(-6)$, la somme n'est pas impaire. Fausse. Les affirmations vraies sont A et B.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $f$ est paire. » et la proposition B : « $g$ est impaire. ».`,
  ],
  "2nde-variations-p7-s1": [
    r`**Étape 1 — Rappeler l'interprétation graphique de la parité.**
Si $f$ est paire, alors pour tout $x$ de $D_f$, $f(-x)=f(x)$. Les points $M(x\,;\,f(x))$ et $M'(-x\,;\,f(x))$ ont la même ordonnée et des abscisses opposées.

**Étape 2 — Identifier la symétrie.**
Le milieu du segment $[MM']$ a pour coordonnées $(0\,;\,f(x))$ : il appartient à l'axe des ordonnées, et le segment est horizontal, donc perpendiculaire à cet axe. $M$ et $M'$ sont symétriques par rapport à l'axe des ordonnées.

**Étape 3 — Éliminer les autres propositions.**
La symétrie par rapport à l'origine correspond aux fonctions impaires ; l'axe des abscisses ou la droite $y=x$ ne traduisent pas la parité. Seule la proposition B convient.

> **Conclusion.** La bonne réponse est la proposition B : « l'axe des ordonnées ».`,
    r`**Étape 1 — Utiliser la symétrie de la courbe.**
La courbe $\mathcal{C}_f$ est symétrique par rapport à l'axe des ordonnées. Le symétrique du point $M(3\,;\,5)$ par rapport à cet axe est le point $M'(-3\,;\,5)$.

**Étape 2 — En déduire l'appartenance.**
Par symétrie de la courbe, $M'\in\mathcal{C}_f$. Le point de $\mathcal{C}_f$ d'abscisse $-3$ a donc pour ordonnée $5$.

**Étape 3 — Vérifier.**
On a bien $f(3)=f(-3)=5$ : la fonction est paire. Les deux points ont des abscisses opposées et la même ordonnée.

> **Conclusion.** L'ordonnée cherchée est $\boxed{5}$.`,
    r`**Étape 1 — Rappeler le cas impair.**
Si $f$ est impaire, alors pour tout $x$ de $D_f$, $f(-x)=-f(x)$. Le point $M(x\,;\,f(x))$ et le point $M'(-x\,;\,-f(x))$ sont symétriques par rapport à l'origine $O$.

**Étape 2 — Identifier la symétrie.**
Une courbe symétrique par rapport à l'axe des ordonnées correspond à une fonction paire ($f(-x)=f(x)$), et non impaire. Ici, $M$ et $M'$ ont des ordonnées opposées, et non égales.

**Étape 3 — Conclure.**
La courbe d'une fonction impaire est symétrique par rapport à l'origine, pas par rapport à l'axe des ordonnées. L'affirmation est fausse.

> **Conclusion.** La réponse est « faux ».`,
    r`**Étape 1 — Construire le symétrique.**
Le symétrique du point $A(2\,;\,-7)$ par rapport à l'origine $O$ est le point $A'$ de coordonnées $(-2\,;\,7)$ : on change les signes des deux coordonnées.

**Étape 2 — Relier à la parité.**
La fonction $f$ est impaire, donc sa courbe est symétrique par rapport à $O$. Par conséquent, $A'$ appartient aussi à $\mathcal{C}_f$.

**Étape 3 — Répondre à la question.**
Le point symétrique est $A'(-2\,;\,7)$ ; son ordonnée vaut donc $7$.

> **Conclusion.** L'ordonnée du point symétrique est $\boxed{7}$.`,
    r`**Étape 1 — Utiliser la symétrie de la courbe.**
La fonction $f$ est paire, donc sa courbe $\mathcal{C}_f$ est symétrique par rapport à l'axe des ordonnées.

**Étape 2 — Construire le point symétrique.**
Le symétrique de $M(-4\,;\,3)$ par rapport à l'axe des ordonnées est le point de coordonnées $(4\,;\,3)$ : on change le signe de l'abscisse et on conserve l'ordonnée. Ce point appartient à $\mathcal{C}_f$.

**Étape 3 — Éliminer les autres propositions.**
B et C changent le signe de l'ordonnée, ce qui correspondrait à une autre symétrie ; D échange les coordonnées. Seule la proposition A convient.

> **Conclusion.** La bonne réponse est la proposition A : « $(4\,;\,3)$ ».`,
    r`**Étape 1 — Exploiter la parité de $f$.**
La fonction $f$ est paire, donc $f(-x)=f(x)$ pour tout réel $x$. Sa courbe est symétrique par rapport à l'axe des ordonnées.

**Étape 2 — Calculer chaque terme.**
Le point $A(-2\,;\,5)$ appartient à $\mathcal{C}_f$, donc $f(-2)=5$, et par parité $f(2)=f(-2)=5$.
Le point $B(1\,;\,-3)$ appartient à $\mathcal{C}_f$, donc $f(1)=-3$, et par parité $f(-1)=f(1)=-3$.

**Étape 3 — Additionner.**
$$f(2)+f(-1)=5+(-3)=2.$$

> **Conclusion.** On a $f(2)+f(-1)=\boxed{2}$.`,
    r`**Étape 1 — Rappeler la symétrie pour une fonction impaire.**
Si $f$ est impaire, sa courbe est symétrique par rapport à l'origine $O$. Le symétrique d'un point $M(a\,;\,b)$ par rapport à $O$ a pour coordonnées $(-a\,;\,-b)$.

**Étape 2 — Vérifier avec la parité.**
On a $f(-a)=-f(a)=-b$. Le point $(-a\,;\,-b)$ appartient donc bien à $\mathcal{C}_f$.

**Étape 3 — Éliminer les autres propositions.**
A correspond à la symétrie par rapport à l'axe des abscisses ; B à la symétrie par rapport à l'axe des ordonnées ; D échange les coordonnées. Seule la proposition C convient.

> **Conclusion.** La bonne réponse est la proposition C : « $(-a\,;\,-b)$ ».`,
    r`**Étape 1 — Utiliser la définition d'une fonction paire.**
Si $f$ est paire, alors pour tout réel $x$, $f(-x)=f(x)$.

**Étape 2 — Comparer les points.**
Le point $M$ a pour coordonnées $(x\,;\,f(x))$ et le point $M'$ a pour coordonnées $(-x\,;\,f(x))$. Leurs ordonnées sont égales et leurs abscisses sont opposées.

**Étape 3 — Identifier la symétrie.**
Le milieu de $[MM']$ est $(0\,;\,f(x))$, situé sur l'axe des ordonnées, et le segment $[MM']$ est horizontal. Les deux points sont donc symétriques par rapport à l'axe des ordonnées. L'affirmation est vraie.

> **Conclusion.** La réponse est « vrai ».`,
    r`**Étape 1 — Exploiter la parité de $f$.**
La fonction $f$ est paire, donc $f(-x)=f(x)$ pour tout réel $x$.

**Étape 2 — Calculer chaque terme.**
Comme $A(2\,;\,7)\in\mathcal{C}_f$, on a $f(2)=7$, donc $f(-2)=f(2)=7$.
Comme $B(-3\,;\,1)\in\mathcal{C}_f$, on a $f(-3)=1$, donc $f(3)=f(-3)=1$.

**Étape 3 — Calculer la différence.**
$$f(-2)-f(3)=7-1=6.$$
Les symétriques de $A$ et $B$ par rapport à l'axe des ordonnées sont $(-2\,;\,7)$ et $(3\,;\,1)$, ce qui redonne bien $f(-2)=7$ et $f(3)=1$.

> **Conclusion.** On a $f(-2)-f(3)=\boxed{6}$.`,
    r`**Étape 1 — Analyser A et B.**
A : si $f$ est paire, $f(-x)=f(x)$. Les points $M(x\,;\,f(x))$ et $M'(-x\,;\,f(x))$ ont des abscisses opposées et la même ordonnée : ils sont symétriques par rapport à l'axe des ordonnées. Vrai.
B : si $f$ est impaire, $f(-x)=-f(x)$. Le point $M'(-x\,;\,-f(x))$ a des coordonnées opposées à celles de $M(x\,;\,f(x))$ : ils sont symétriques par rapport à l'origine. Vrai.

**Étape 2 — Analyser C.**
C : une fonction impaire donne une symétrie par rapport à l'origine, pas par rapport à l'axe des abscisses. Faux.

**Étape 3 — Analyser D.**
D : une fonction paire donne une symétrie par rapport à l'axe des ordonnées, pas par rapport à l'origine. Faux. Les affirmations vraies sont A et B.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Si $f$ est paire, les points $M(x\,;\,f(x))$ et $M'(-x\,;\,f(x))$ sont symétriques par rapport à l'axe des ordonnées. » et la proposition B : « Si $f$ est impaire, les points $M(x\,;\,f(x))$ et $M'(-x\,;\,-f(x))$ sont symétriques par rapport à l'origine. ».`,
    r`**Étape 1 — Exploiter l'imparité de $f$.**
La fonction $f$ est impaire, donc $f(-x)=-f(x)$ pour tout réel $x$. Sa courbe est symétrique par rapport à l'origine.

**Étape 2 — Calculer chaque terme.**
On sait que $f(-4)=3$, donc $f(4)=-f(-4)=-3$.
On sait que $f(1)=-2$, donc $f(-1)=-f(1)=2$.

**Étape 3 — Additionner.**
$$f(4)+f(-1)=(-3)+2=-1.$$
Les points $(4\,;\,-3)$ et $(-1\,;\,2)$ sont les symétriques par rapport à $O$ des points de $\mathcal{C}_f$ d'abscisses $-4$ et $1$.

> **Conclusion.** On a $f(4)+f(-1)=\boxed{-1}$.`,
    r`**Étape 1 — Identifier la parité de $f$.**
La courbe de $f$ est symétrique par rapport à l'origine $O$. C'est l'interprétation graphique du fait que $f$ est impaire : pour tout réel $x$, $f(-x)=-f(x)$.

**Étape 2 — Appliquer en $x=0$.**
Comme $f$ est définie sur $\mathbb{R}$, on peut remplacer $x$ par $0$ :
$$f(-0)=-f(0), \quad\text{soit}\quad f(0)=-f(0).$$

**Étape 3 — Résoudre.**
L'égalité $f(0)=-f(0)$ donne $2f(0)=0$, donc $f(0)=0$. La courbe passe donc par l'origine. B, C et D sont exclues.

> **Conclusion.** La bonne réponse est la proposition A : « $f(0)=0$ ».`,
    r`**Étape 1 — Traduire la symétrie en égalité.**
Si $\mathcal{C}_f$ est symétrique par rapport à l'axe des ordonnées, alors pour tout $x$ de $D_f$, le point $M(x\,;\,f(x))$ a pour symétrique $M'(-x\,;\,f(x))$ sur la courbe.

**Étape 2 — En déduire la parité.**
Le point $M'$ appartenant à $\mathcal{C}_f$ a pour ordonnée $f(-x)$. Or son ordonnée vaut aussi $f(x)$. Donc $f(-x)=f(x)$ pour tout $x\in D_f$, ce qui signifie que $f$ est paire.

**Étape 3 — Conclure.**
La symétrie de la courbe par rapport à l'axe des ordonnées équivaut à la parité de $f$ : l'affirmation est vraie.

> **Conclusion.** La réponse est « vrai ».`,
    r`**Étape 1 — Utiliser l'imparité de $f$.**
La fonction $f$ est impaire, donc $f(-x)=-f(x)$ pour tout réel $x$.

**Étape 2 — Déterminer les points demandés.**
Comme $A(-2\,;\,3)\in\mathcal{C}_f$, on a $f(-2)=3$, donc $f(2)=-f(-2)=-3$. Le point $(2\,;\,-3)$ appartient à $\mathcal{C}_f$.
Comme $B(4\,;\,-5)\in\mathcal{C}_f$, on a $f(4)=-5$, donc $f(-4)=-f(4)=5$. Le point $(-4\,;\,5)$ appartient à $\mathcal{C}_f$.

**Étape 3 — Additionner les ordonnées.**
$$(-3)+5=2.$$

> **Conclusion.** La somme cherchée est $\boxed{2}$.`,
    r`**Étape 1 — Traduire la symétrie.**
La courbe est symétrique par rapport à l'axe des ordonnées : si $(x\,;\,y)\in\mathcal{C}_f$, alors $(-x\,;\,y)\in\mathcal{C}_f$.

**Étape 2 — Construire les points symétriques.**
Le symétrique de $(2\,;\,7)$ est $(-2\,;\,7)$ : ce point appartient à $\mathcal{C}_f$.
Le symétrique de $(-5\,;\,-1)$ est $(5\,;\,-1)$ : ce point appartient à $\mathcal{C}_f$.

**Étape 3 — Éliminer les autres propositions.**
C et D modifient le signe de l'ordonnée, ce qui ne correspond pas à la symétrie par rapport à l'axe des ordonnées. Les points qui conviennent sont A et B.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $(-2\,;\,7)$ » et la proposition B : « $(5\,;\,-1)$ ».`,
    r`**Étape 1 — Exploiter la parité de $f$.**
La fonction $f$ est paire, donc pour tout réel $x$ de $[-4\,;\,4]$, on a $f(-x)=f(x)$. Sa courbe est symétrique par rapport à l'axe des ordonnées.

**Étape 2 — Transporter le maximum.**
Sur $[0\,;\,4]$, le maximum vaut $6$ et il est atteint en $x=2$, donc $f(2)=6$. Par parité, $f(-2)=f(2)=6$. Le maximum sur $[-4\,;\,4]$ est donc aussi atteint en $x=-2$.

**Étape 3 — Vérifier.**
Les valeurs prises sur $[-4\,;\,0]$ sont les mêmes que celles prises sur $[0\,;\,4]$, dans l'ordre inverse : le maximum global reste $6$, atteint en $2$ et en $-2$.

> **Conclusion.** Le maximum est aussi atteint en $x=\boxed{-2}$.`,
    r`**Étape 1 — Montrer que $g$ est paire.**
Pour tout réel $x$,
$$g(-x)=f(-x)+2.$$
Comme $f$ est paire, $f(-x)=f(x)$, donc
$$g(-x)=f(x)+2=g(x).$$

**Étape 2 — Interpréter graphiquement.**
La fonction $g$ vérifie $g(-x)=g(x)$ pour tout réel $x$ : elle est paire. Sa courbe est donc symétrique par rapport à l'axe des ordonnées. Ajouter $2$ translate la courbe verticalement, ce qui ne modifie pas la symétrie par rapport à l'axe des ordonnées.

**Étape 3 — Éliminer les autres propositions.**
A est fausse car $g$ n'est pas impaire ; B est fausse car la relation écrite est celle d'une fonction impaire ; C est fausse car la translation verticale conserve la symétrie. Seule la proposition D convient.

> **Conclusion.** La bonne réponse est la proposition D : « Oui, car $g(-x)=f(-x)+2=f(x)+2=g(x)$. ».`,
    r`**Étape 1 — Rappeler la symétrie graphique.**
Si $f$ est impaire, alors pour tout $x$, $f(-x)=-f(x)$, et les points $M(x\,;\,f(x))$ et $M'(-x\,;\,-f(x))$ sont symétriques par rapport à l'origine $O$.

**Étape 2 — Comparer avec l'axe des abscisses.**
La symétrie par rapport à l'axe des abscisses transformerait $(x\,;\,y)$ en $(x\,;\,-y)$, à abscisse inchangée. Or la symétrie par rapport à $O$ transforme $(x\,;\,y)$ en $(-x\,;\,-y)$ : l'abscisse change aussi de signe, sauf en $x=0$.

**Étape 3 — Conclure.**
La courbe d'une fonction impaire est symétrique par rapport à l'origine, pas par rapport à l'axe des abscisses. L'affirmation est fausse.

> **Conclusion.** La réponse est « faux ».`,
    r`**Étape 1 — Exploiter la parité de $f$.**
La fonction $f$ est paire, donc $f(-x)=f(x)$ pour tout réel $x$. En particulier, la courbe est symétrique par rapport à l'axe des ordonnées.

**Étape 2 — Calculer chaque terme.**
Le point $A(-4\,;\,1)$ appartient à $\mathcal{C}_f$, donc $f(-4)=1$ et $f(4)=f(-4)=1$.
Le point $B(2\,;\,-3)$ appartient à $\mathcal{C}_f$, donc $f(2)=-3$ et $f(-2)=f(2)=-3$.

**Étape 3 — Additionner.**
$$f(-2)+f(4)=(-3)+1=-2.$$

> **Conclusion.** On a $f(-2)+f(4)=\boxed{-2}$.`,
    r`**Étape 1 — Interpréter la symétrie par rapport à l'origine.**
La courbe de $f$ est symétrique par rapport à $O$. Pour tout réel $x$, le point $M(x\,;\,f(x))$ a pour symétrique $M'(-x\,;\,-f(x))$, qui appartient aussi à $\mathcal{C}_f$. Donc $f(-x)=-f(x)$ : $f$ est impaire. A et B sont vraies.

**Étape 2 — Analyser C.**
C : si $A(2\,;\,3)\in\mathcal{C}_f$, son symétrique par rapport à $O$ est $(-2\,;\,-3)$, et non $(-2\,;\,3)$. Le point $(-2\,;\,3)$ correspondrait à une symétrie par rapport à l'axe des ordonnées. C est fausse.

**Étape 3 — Analyser D.**
D : une courbe symétrique par rapport à l'axe des ordonnées correspond à une fonction paire, ce qui n'est pas le cas ici. D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $f$ est impaire. » et la proposition B : « Pour tout réel $x$, $f(-x)=-f(x)$. ».`,
  ],
  "2nde-variations-p7-s2": [
    r`**Étape 1 — Énoncer le théorème pour une fonction paire.**
Si $f$ est paire et croissante sur $[0\,;\,+\infty[$, alors $f$ est décroissante sur $]-\infty\,;\,0]$.

**Étape 2 — Comprendre le changement de sens.**
En effet, si $a<b\le 0$, alors $0\le -b<-a$. La croissance sur $[0\,;\,+\infty[$ donne $f(-b)\le f(-a)$, et la parité donne $f(b)\le f(a)$ : les inégalités sont renversées.

**Étape 3 — Conclure.**
La fonction $f$ est donc décroissante sur $]-\infty\,;\,0]$.

> **Conclusion.** La fonction $f$ est « décroissante » sur $]-\infty\,;\,0]$.`,
    r`**Étape 1 — Énoncer le théorème pour une fonction impaire.**
Si $f$ est impaire, la courbe de $f$ est symétrique par rapport à l'origine : les variations sur $]-\infty\,;\,0]$ ont le même sens que sur $[0\,;\,+\infty[$.

**Étape 2 — Appliquer aux données.**
Ici, $f$ est décroissante sur $[0\,;\,+\infty[$. Le théorème affirme donc que $f$ est également décroissante sur $]-\infty\,;\,0]$. Vérifions-le : pour $a<b\le 0$, on a $0\le -b<-a$, donc $f(-b)\le f(-a)$ ; comme $f$ est impaire, $-f(b)\le -f(a)$, soit $f(b)\ge f(a)$.

**Étape 3 — Éliminer les autres propositions.**
A est le cas d'une fonction paire décroissante ; C et D ne correspondent pas au théorème. Seule la proposition B convient.

> **Conclusion.** La bonne réponse est la proposition B : « $f$ est décroissante sur $]-\infty\,;\,0]$ ».`,
    r`**Étape 1 — Utiliser l'imparité.**
La fonction $f$ est impaire, donc pour tout réel $x$, $f(-x)=-f(x)$. En particulier, pour $x=5$ :
$$f(-5)=-f(5).$$

**Étape 2 — Remplacer par la valeur connue.**
On sait que $f(5)=3$, donc $f(-5)=-3$.

**Étape 3 — Vérifier la cohérence.**
La fonction est décroissante sur $[0\,;\,+\infty[$ et $f(2)=7>3=f(5)$, ce qui est cohérent avec $2<5$. Sur $]-\infty\,;\,0]$, elle est encore décroissante : $-5<-2$ donne $f(-5)=-3<7=f(-2)$.

> **Conclusion.** On a $f(-5)=\boxed{-3}$.`,
    r`**Étape 1 — Énoncer le théorème pour une fonction paire.**
Si $f$ est paire et décroissante sur $[0\,;\,+\infty[$, alors $f$ est croissante sur $]-\infty\,;\,0]$.

**Étape 2 — Justifier le changement de sens.**
Soit $a<b\le 0$. Alors $0\le -b<-a$. Comme $f$ est décroissante sur $[0\,;\,+\infty[$, on obtient $f(-b)\ge f(-a)$. Or $f$ est paire, donc $f(b)\ge f(a)$ : les inégalités sont renversées, $f$ est croissante sur $]-\infty\,;\,0]$.

**Étape 3 — Éliminer les autres propositions.**
B est le cas d'une fonction impaire décroissante ; C et D ne sont pas prévues par le théorème. Seule la proposition A convient.

> **Conclusion.** La bonne réponse est la proposition A : « $f$ est croissante sur $]-\infty\,;\,0]$ ».`,
    r`**Étape 1 — Rappeler la démarche.**
Quand une fonction est paire (ou impaire), on peut limiter l'étude à $[0\,;\,+\infty[$, puis compléter le tableau de variations par symétrie. Pour une fonction paire définie sur $\mathbb{R}$, il suffit donc d'étudier les variations sur $[0\,;\,+\infty[$.

**Étape 2 — Préciser le cas d'une fonction paire.**
Si $f$ est croissante sur $[0\,;\,+\infty[$, elle est décroissante sur $]-\infty\,;\,0]$ ; si elle est décroissante sur $[0\,;\,+\infty[$, elle est croissante sur $]-\infty\,;\,0]$. Le sens est renversé.

**Étape 3 — Conclure.**
L'affirmation est bien la remarque du cours : elle est vraie.

> **Conclusion.** La réponse est « vrai ».`,
    r`**Étape 1 — Utiliser la parité.**
La fonction $f$ est paire, donc $f(-x)=f(x)$ pour tout réel $x$. En particulier,
$$f(-5)=f(5)=4 \quad\text{et}\quad f(-2)=f(2)=1.$$

**Étape 2 — Calculer la différence.**
$$f(-5)-f(-2)=4-1=3.$$

**Étape 3 — Contrôler avec les variations.**
Sur $]-\infty\,;\,0]$, la fonction $f$ est décroissante (car paire et croissante sur $[0\,;\,+\infty[$). Comme $-5<-2$, on doit avoir $f(-5)\ge f(-2)$, soit $4\ge 1$ : c'est cohérent.

> **Conclusion.** On a $f(-5)-f(-2)=\boxed{3}$.`,
    r`**Étape 1 — Identifier la parité de $f$.**
La fonction $f(x)=x^3$ vérifie $f(-x)=(-x)^3=-x^3=-f(x)$ : elle est impaire.

**Étape 2 — Appliquer le théorème de réduction.**
Si $f$ est impaire et croissante sur $[0\,;\,+\infty[$, alors $f$ est aussi croissante sur $]-\infty\,;\,0]$ : pour une fonction impaire, le sens de variation est conservé par symétrie par rapport à l'origine.

**Étape 3 — Éliminer les autres propositions.**
A et D contredisent le théorème appliqué à la fonction cube, dont la courbe est symétrique par rapport à l'origine ; B est exclue car le théorème donne une réponse certaine. Seule la proposition C convient.

> **Conclusion.** La bonne réponse est la proposition C : « $f$ est croissante sur $]-\infty\,;\,0]$ ».`,
    r`**Étape 1 — Énoncer le théorème pour une fonction paire.**
Si $f$ est paire et décroissante sur $[0\,;\,+\infty[$, alors $f$ est croissante sur $]-\infty\,;\,0]$.

**Étape 2 — Vérifier par le calcul.**
Soit $a<b\le 0$. Alors $0\le -b<-a$. Comme $f$ est décroissante sur $[0\,;\,+\infty[$, on a $f(-b)\ge f(-a)$. Par parité, $f(b)=f(-b)$ et $f(a)=f(-a)$, donc $f(b)\ge f(a)$ : $f$ est bien croissante sur $]-\infty\,;\,0]$.

**Étape 3 — Conclure.**
L'affirmation correspond exactement au théorème : elle est vraie.

> **Conclusion.** La réponse est « vrai ».`,
    r`**Étape 1 — Utiliser la parité.**
La fonction $f$ est paire, donc $f(-x)=f(x)$ pour tout réel $x$. Ainsi,
$$f(-4)=f(4)=2 \quad\text{et}\quad f(-1)=f(1)=8.$$

**Étape 2 — Calculer la différence.**
$$f(-4)-f(-1)=2-8=-6.$$

**Étape 3 — Contrôler avec les variations.**
Sur $]-\infty\,;\,0]$, $f$ est croissante (car paire et décroissante sur $[0\,;\,+\infty[$). Comme $-4<-1$, on doit avoir $f(-4)\le f(-1)$, soit $2\le 8$ : c'est cohérent.

> **Conclusion.** On a $f(-4)-f(-1)=\boxed{-6}$.`,
    r`**Étape 1 — Analyser A et B.**
A : si $f$ est paire et croissante sur $[0\,;\,+\infty[$, les inégalités sont renversées sur $]-\infty\,;\,0]$ : $f$ y est décroissante. Vraie.
B : si $f$ est impaire et croissante sur $[0\,;\,+\infty[$, le sens est conservé sur $]-\infty\,;\,0]$ : $f$ y est croissante. Vraie.

**Étape 2 — Analyser C.**
C : si $f$ est impaire et décroissante sur $[0\,;\,+\infty[$, elle reste décroissante sur $]-\infty\,;\,0]$, comme le montre la fonction cube ou la fonction inverse. Fausse.

**Étape 3 — Analyser D.**
D : si $f$ est paire et décroissante sur $[0\,;\,+\infty[$, elle est croissante (et non décroissante) sur $]-\infty\,;\,0]$. Fausse. Les affirmations vraies sont A et B.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Si $f$ est paire et croissante sur $[0\,;\,+\infty[$, alors $f$ est décroissante sur $]-\infty\,;\,0]$. » et la proposition B : « Si $f$ est impaire et croissante sur $[0\,;\,+\infty[$, alors $f$ est croissante sur $]-\infty\,;\,0]$. ».`,
    r`**Étape 1 — Réduire le domaine d'étude.**
La fonction $f(x)=3-x^2$ est paire et strictement décroissante sur $[0\,;\,+\infty[$. D'après le théorème, elle est strictement croissante sur $]-\infty\,;\,0]$.

**Étape 2 — Localiser le maximum.**
Sur $[0\,;\,+\infty[$, $f$ décroît à partir de $f(0)=3$, donc $f(x)\le f(0)$ pour $x\ge 0$. Sur $]-\infty\,;\,0]$, $f$ croît jusqu'à $f(0)$, donc $f(x)\le f(0)$ pour $x\le 0$. Le maximum global est donc atteint en $0$.

**Étape 3 — Calculer.**
$$f(0)=3-0^2=3.$$

> **Conclusion.** Le maximum global est $\boxed{3}$.`,
    r`**Étape 1 — Traduire les données avec la parité.**
La fonction $f$ est paire, donc $f(-1)=f(1)=2$ et $f(-3)=f(3)=6$. Ainsi $f(1)=2$ et $f(3)=6$.

**Étape 2 — Encadrer $f(2)$.**
Comme $f$ est croissante sur $[0\,;\,+\infty[$ et que $1<2<3$, on a
$$f(1)\le f(2)\le f(3), \quad\text{soit}\quad 2\le f(2)\le 6.$$

**Étape 3 — Revenir à $f(-2)$.**
La parité donne $f(-2)=f(2)$. Donc $2\le f(-2)\le 6$. A et B sont des inégalités trop restrictives ; C est un encadrement avec un signe erroné. Seule la proposition D convient.

> **Conclusion.** La bonne réponse est la proposition D : « $2\le f(-2)\le 6$ ».`,
    r`**Étape 1 — Rappeler l'hypothèse du théorème.**
Le théorème de réduction du domaine d'étude s'applique à une fonction $f$ définie sur un ensemble $D_f$ symétrique par rapport à $0$, c'est-à-dire tel que pour tout $x\in D_f$, on ait $-x\in D_f$.

**Étape 2 — Expliquer l'importance de cette condition.**
C'est cette symétrie qui permet de comparer $f(x)$ et $f(-x)$ pour tout $x$ du domaine. Par exemple, pour $f(x)=\sqrt{x}$ définie sur $[0\,;\,+\infty[$, le domaine n'est pas symétrique : on ne peut pas parler de parité ni appliquer le théorème.

**Étape 3 — Conclure.**
La vérification préalable de la symétrie de $D_f$ est indispensable : l'affirmation est vraie.

> **Conclusion.** La réponse est « vrai ».`,
    r`**Étape 1 — Utiliser l'imparité.**
La fonction $f$ est impaire, donc $f(-x)=-f(x)$. Ainsi,
$$f(-4)=-f(4)=-2 \quad\text{et}\quad f(-1)=-f(1)=3.$$

**Étape 2 — Calculer la différence.**
$$f(-4)-f(-1)=(-2)-3=-5.$$

**Étape 3 — Contrôler avec les variations.**
Sur $]-\infty\,;\,0]$, $f$ est croissante (car impaire et croissante sur $[0\,;\,+\infty[$). Comme $-4<-1$, on doit avoir $f(-4)\le f(-1)$, soit $-2\le 3$ : c'est cohérent.

> **Conclusion.** On a $f(-4)-f(-1)=\boxed{-5}$.`,
    r`**Étape 1 — Analyser A et B.**
A : $f(x)=x^2$ est paire, définie sur $\mathbb{R}$ : on peut étudier ses variations sur $[0\,;\,+\infty[$ puis compléter par symétrie par rapport à l'axe des ordonnées. A convient.
B : $f(x)=x^3$ est impaire, définie sur $\mathbb{R}$ : on étudie ses variations sur $[0\,;\,+\infty[$ puis on complète par symétrie par rapport à l'origine. B convient.

**Étape 2 — Analyser C.**
C : $f(x)=x^2+x$ n'est ni paire ni impaire : par exemple $f(-1)=0$ et $f(1)=2$. On ne peut pas réduire l'étude à $[0\,;\,+\infty[$ par symétrie. C est exclue.

**Étape 3 — Analyser D.**
D : $f(x)=\frac{1}{x^2+1}$ est paire car $f(-x)=\frac{1}{(-x)^2+1}=f(x)$, et définie sur $\mathbb{R}$. D convient. Les fonctions qui conviennent sont A, B et D.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $f(x)=x^2$ », la proposition B : « $f(x)=x^3$ » et la proposition D : « $f(x)=\frac{1}{x^2+1}$ ».`,
    r`**Étape 1 — Utiliser la parité.**
La fonction $f$ est paire, donc $f(-x)=f(x)$. En particulier,
$$f(-3)=f(3)=2,\quad f(-2)=f(2)=5,\quad f(-1)=f(1)=9.$$

**Étape 2 — Additionner.**
$$f(-3)+f(-2)+f(-1)=2+5+9=16.$$

**Étape 3 — Contrôler avec les variations.**
Sur $]-\infty\,;\,0]$, $f$ est croissante (car paire et décroissante sur $[0\,;\,+\infty[$). On vérifie bien : $-3<-2<-1$ et $2\le 5\le 9$. Le résultat est cohérent.

> **Conclusion.** On a $f(-3)+f(-2)+f(-1)=\boxed{16}$.`,
    r`**Étape 1 — Encadrer $f(2)$ sur $[0\,;\,+\infty[$.**
La fonction $f$ est croissante sur $[0\,;\,+\infty[$ et $1<2<4$, donc
$$f(1)\le f(2)\le f(4), \quad\text{soit}\quad -2\le f(2)\le 6.$$

**Étape 2 — Passer à $f(-2)$ par imparité.**
Comme $f$ est impaire, $f(-2)=-f(2)$. En multipliant l'encadrement par $-1$, les inégalités sont renversées :
$$-6\le f(-2)\le 2.$$

**Étape 3 — Éliminer les autres propositions.**
A est l'encadrement de $f(2)$ (cas d'une fonction paire) ; C et D sont incompatibles avec l'encadrement obtenu. Seule la proposition B convient.

> **Conclusion.** La bonne réponse est la proposition B : « $-6\le f(-2)\le 2$ ».`,
    r`**Étape 1 — Énoncer le théorème pour une fonction impaire.**
Si $f$ est impaire, le sens de variation est conservé : si $f$ est décroissante sur $[0\,;\,+\infty[$, alors $f$ est décroissante sur $]-\infty\,;\,0]$, et non croissante.

**Étape 2 — Vérifier par le calcul.**
Soit $a<b\le 0$. Alors $0\le -b<-a$. La décroissance sur $[0\,;\,+\infty[$ donne $f(-b)\ge f(-a)$. Comme $f$ est impaire, $-f(b)\ge -f(a)$, donc en multipliant par $-1$ : $f(b)\le f(a)$. Ainsi $f$ est décroissante sur $]-\infty\,;\,0]$.

**Étape 3 — Conclure.**
L'affirmation est fausse : la fonction reste décroissante sur $]-\infty\,;\,0]$.

> **Conclusion.** La réponse est « faux ».`,
    r`**Étape 1 — Utiliser l'imparité.**
La fonction $f$ est impaire, donc $f(-x)=-f(x)$. En particulier,
$$f(-5)=-f(5)=-8 \quad\text{et}\quad f(-2)=-f(2)=-3.$$

**Étape 2 — Additionner.**
$$f(-5)+f(-2)=(-8)+(-3)=-11.$$

**Étape 3 — Contrôler avec les variations.**
Sur $]-\infty\,;\,0]$, $f$ est croissante (car impaire et croissante sur $[0\,;\,+\infty[$). Comme $-5<-2$, on doit avoir $f(-5)\le f(-2)$, soit $-8\le -3$ : c'est cohérent.

> **Conclusion.** On a $f(-5)+f(-2)=\boxed{-11}$.`,
    r`**Étape 1 — Analyser A.**
La fonction $f$ est paire et croissante sur $[0\,;\,+\infty[$. D'après le théorème, elle est décroissante sur $]-\infty\,;\,0]$. Donc pour $a<b\le 0$, on a $f(a)\ge f(b)$. A est vraie.

**Étape 2 — Analyser B.**
Pour $x\ge 0$, la croissance donne $f(x)\ge f(0)$. Pour $x<0$, on a $-x>0$, donc $f(x)=f(-x)\ge f(0)$ par parité. Ainsi $f(x)\ge f(0)$ pour tout réel $x$ : si un minimum existe, c'est $f(0)$. B est vraie.

**Étape 3 — Analyser C et D.**
C : $f(-x)=f(x)$ pour tout $x$, donc l'inégalité $f(-x)\le f(x)$ est fausse en général (elle serait une égalité). C est fausse.
D : $f(-5)=f(5)$ et $5>2$, donc $f(-5)\ge f(2)=1$, et non $f(-5)\le 1$. D est fausse. Les affirmations vraies sont A et B.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Pour tous réels $a$ et $b$ tels que $a<b\le 0$, on a $f(a)\ge f(b)$. » et la proposition B : « Si $f$ admet un minimum sur $\mathbb{R}$, alors ce minimum est $f(0)$. ».`,
  ],
  "1re-etude-fonctions-symetries-s0": [
    r`**Étape 1 — Tester l'intervalle $[-4\,;\,4]$.**
Si $x \in [-4\,;\,4]$, alors $-4 \le x \le 4$, donc $-4 \le -x \le 4$ et $-x \in [-4\,;\,4]$. Cet intervalle est centré en $0$.

**Étape 2 — Tester les trois autres ensembles.**
Pour $\mathbb{R}^*$ : si $x \neq 0$, alors $-x \neq 0$, donc $-x \in \mathbb{R}^*$. Pour $\mathbb{R}$, il n'y a aucune condition. En revanche, dans $[-1\,;\,2]$, le nombre $2$ est présent mais son opposé $-2$ ne l'est pas : cet intervalle n'est pas centré en $0$.

**Étape 3 — Éliminer les distracteurs.**
A, C et D sont centrés en $0$, seul B ne l'est pas.

> **Conclusion.** La bonne réponse est la proposition B : « L'intervalle $[-1\,;\,2]$ ».`,
    r`**Étape 1 — Remplacer $x$ par $-x$.**
Pour tout réel $x$, $f(-x) = (-x)^3 - 4(-x)$.

**Étape 2 — Calculer en tenant compte des signes.**
On a $(-x)^3 = -(x^3) = -x^3$ et $-4(-x) = +4x$. Donc
$$f(-x) = -x^3 + 4x.$$

**Étape 3 — Interpréter le résultat.**
On remarque que $f(-x) = -(x^3 - 4x) = -f(x)$ : la fonction $f$ est donc impaire, ce qui est cohérent avec la présence de puissances impaires uniquement.

> **Conclusion.** Pour tout réel $x$, $f(-x) = \boxed{-x^3+4x}$.`,
    r`**Étape 1 — Vérifier le domaine.**
La fonction $f(x) = x^7$ est définie sur $\mathbb{R}$, qui est bien centré en $0$ : pour tout réel $x$, $-x$ est aussi dans $\mathbb{R}$.

**Étape 2 — Calculer $f(-x)$.**
$$f(-x) = (-x)^7 = -x^7 = -f(x),$$
car $7$ est un exposant impair : le signe moins sort de la puissance.

**Étape 3 — Conclure.**
Pour tout réel $x$, $f(-x) = -f(x)$ : la fonction $f$ est impaire. Sa courbe est symétrique par rapport à l'origine du repère.

> **Conclusion.** La fonction $f$ est impaire : la réponse est « impaire ».`,
    r`**Étape 1 — Traduire la parité de $f$.**
Comme $f$ est paire, pour tout réel $x$ de son domaine, $f(-x) = f(x)$.

**Étape 2 — Appliquer la relation en $x = 3$.**
En remplaçant $x$ par $3$, on obtient
$$f(-3) = f(3) = -1.$$

**Étape 3 — Écarter les distracteurs.**
La proposition A correspond à l'imparité ($f(-3) = -f(3) = 1$), pas à la parité. La proposition B confond avec la propriété $f(0)=0$ des fonctions impaires. La proposition D recopie l'opposé de l'abscisse. Seule C est correcte.

> **Conclusion.** La bonne réponse est la proposition C : « $-1$ ».`,
    r`**Étape 1 — Vérifier que le domaine est centré en $0$.**
Le domaine est $\mathbb{R}^*$ : si $x \neq 0$, alors $-x \neq 0$, donc $-x \in \mathbb{R}^*$. La proposition D est donc fausse.

**Étape 2 — Calculer $f(-x)$.**
Pour tout $x \neq 0$,
$$f(-x) = \dfrac{(-x)^2+1}{-x} = \dfrac{x^2+1}{-x} = -\dfrac{x^2+1}{x} = -f(x).$$

**Étape 3 — Écarter les autres propositions.**
On a $f(-x) = -f(x)$ : la fonction est impaire (proposition B). Elle n'est pas paire (propositions A et C fausses), car $f(-x)$ est l'opposé de $f(x)$, et non $f(x)$ : par exemple $f(1)=2$ alors que $f(-1)=-2$.

> **Conclusion.** La bonne réponse est la proposition B : « $f$ est impaire. ».`,
    r`**Étape 1 — Exploiter l'imparité en $x = 2$.**
Comme $f$ est impaire, $f(-x) = -f(x)$ pour tout réel $x$. Ainsi
$$f(-2) = -f(2) = -3.$$

**Étape 2 — Exploiter la propriété en $0$.**
Le domaine est $\mathbb{R}$, donc $0$ appartient au domaine. Comme $f$ est impaire, $f(0) = -f(0)$ (car $-0 = 0$). On en déduit $2f(0) = 0$, donc $f(0) = 0$.

**Étape 3 — Additionner.**
$$f(-2) + f(0) = -3 + 0 = -3.$$
La courbe d'une fonction impaire passe toujours par l'origine du repère.

> **Conclusion.** $f(-2) + f(0) = \boxed{-3}$.`,
    r`**Étape 1 — Analyser A.**
Si $f$ est impaire sur $\mathbb{R}$, alors $0$ est dans son domaine et $f(0) = -f(0)$, donc $f(0) = 0$. A est vraie.

**Étape 2 — Analyser B et C.**
Pour B, avec $f(x)=x^2$ et $g(x)=x^3$, $(f+g)(1) = 2$ et $(f+g)(-1) = 0$ : la somme n'est pas paire, B est fausse. Pour C, $(fg)(-x) = (-f(x))(-g(x)) = f(x)g(x)$ : le produit de deux fonctions impaires est pair. C est vraie.

**Étape 3 — Analyser D.**
Si $f$ est paire et impaire, $f(x) = f(-x) = -f(x)$, donc $f(x)=0$ pour tout $x$ : seule la fonction nulle est à la fois paire et impaire. D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Si $f$ est impaire, alors $f(0)=0$. » et la proposition C : « Le produit de deux fonctions impaires est une fonction paire. ».`,
    r`**Étape 1 — Dériver terme à terme.**
Pour tout réel $x$, $f(x) = x^4 - 2x^2 + 5$. On sait que $(x^4)' = 4x^3$ et $(x^2)' = 2x$, donc
$$f'(x) = 4x^3 - 2 \times 2x + 0 = 4x^3 - 4x.$$

**Étape 2 — Contrôler le résultat par la parité.**
On a $f(-x) = x^4 - 2x^2 + 5 = f(x)$ : $f$ est paire. La dérivée d'une fonction paire doit être impaire. Or $f'(-x) = 4(-x)^3 - 4(-x) = -4x^3 + 4x = -f'(x)$ : le résultat est cohérent.

> **Conclusion.** $f'(x) = \boxed{4x^3-4x}$.`,
    r`**Étape 1 — Traduire l'hypothèse d'imparité.**
Pour tout réel $x$, $f(-x) = -f(x)$. Or $f(-x) = 2(-x)^3 + a(-x)^2 + 5(-x) = -2x^3 + ax^2 - 5x$ et $-f(x) = -2x^3 - ax^2 - 5x$. L'égalité donne donc $ax^2 = -ax^2$, soit $2ax^2 = 0$ pour tout réel $x$.

**Étape 2 — Déterminer $a$.**
En $x = 1$, on obtient $2a = 0$, donc $a = 0$. Ainsi $f(x) = 2x^3 + 5x$.

**Étape 3 — Calculer $f(2)$.**
$$f(2) = 2 \times 2^3 + 5 \times 2 = 16 + 10 = 26.$$

**Étape 4 — Vérifier.**
$f(-2) = 2(-8) + 5(-2) = -26 = -f(2)$, ce qui confirme l'imparité.

> **Conclusion.** $f(2) = \boxed{26}$.`,
    r`**Étape 1 — Vérifier que le domaine est centré en $0$.**
La fonction est définie lorsque $4 - x^2 \ge 0$, c'est-à-dire $x \in [-2\,;\,2]$. Cet intervalle est centré en $0$ : si $x \in [-2\,;\,2]$, alors $-x \in [-2\,;\,2]$.

**Étape 2 — Calculer $f(-x)$.**
Pour tout $x \in [-2\,;\,2]$,
$$f(-x) = \sqrt{4 - (-x)^2} = \sqrt{4 - x^2} = f(x),$$
car $(-x)^2 = x^2$.

**Étape 3 — Conclure.**
Pour tout $x$ du domaine, $f(-x) = f(x)$ : la fonction $f$ est paire. Sa courbe est un demi-cercle de centre $O$, symétrique par rapport à l'axe des ordonnées.

> **Conclusion.** La fonction $f$ est paire : la réponse est « paire ».`,
    r`**Étape 1 — Traduire la symétrie de la courbe.**
La courbe de $f$ est symétrique par rapport à l'origine $O$ : la fonction $f$ est donc impaire sur $[-3\,;\,3]$, c'est-à-dire $f(-x) = -f(x)$ pour tout $x \in [-3\,;\,3]$.

**Étape 2 — Lire les images connues.**
Le point $A(1\,;\,3)$ appartient à la courbe, donc $f(1) = 3$. L'énoncé donne aussi $f(2) = 4$.

**Étape 3 — Calculer la somme demandée.**
Par imparité, $f(-1) = -f(1) = -3$ et $f(-2) = -f(2) = -4$. Ainsi
$$f(-1) + f(-2) = -3 - 4 = -7.$$

**Étape 4 — Écarter les distracteurs.**
La proposition B ($7$) oublie les signes, la proposition C ($-1$) et la proposition A ($1$) proviennent d'erreurs de calcul. Seule D convient.

> **Conclusion.** La bonne réponse est la proposition D : « $-7$ ».`,
    r`**Étape 1 — Étudier $x \mapsto f(x)+g(x)$.**
En $-x$ : $f(-x)+g(-x) = f(x)-g(x)$, qui n'est en général ni $f(x)+g(x)$, ni son opposé (prendre $f(x)=x^2$ et $g(x)=x$). A est fausse.

**Étape 2 — Étudier $x \mapsto f(x)g(x)$ et $x \mapsto (g(x))^2$.**
Pour le produit : $f(-x)g(-x) = f(x)\times(-g(x)) = -f(x)g(x)$. Le produit est impair, donc pas pair : B est fausse. Pour le carré : $(g(-x))^2 = (-g(x))^2 = (g(x))^2$. La fonction est paire : C est vraie.

**Étape 3 — Étudier $x \mapsto f(x)+3$.**
En $-x$ : $f(-x)+3 = f(x)+3$. La somme d'une fonction paire et de la constante $3$ (qui est paire) est paire : D est vraie.

> **Conclusion.** Les bonnes réponses sont la proposition C : « La fonction $x \mapsto (g(x))^2$. » et la proposition D : « La fonction $x \mapsto f(x) + 3$. ».`,
    r`**Étape 1 — Traduire la symétrie par rapport à l'origine.**
La courbe de $f$ est symétrique par rapport à l'origine du repère : la fonction $f$ est donc impaire sur $\mathbb{R}$.

**Étape 2 — Utiliser la propriété en $0$.**
Comme $f$ est impaire et que $0 \in \mathbb{R}$, on a $f(0) = 0$. Or $f(0) = 2a - 4$, donc $2a - 4 = 0$, soit $a = 2$.

**Étape 3 — Vérifier que $a = 2$ convient.**
Pour $a = 2$ : $f(x) = (2-1)x^3 + (4-4)x^2 + (2+1)x + 0 = x^3 + 3x$. Alors $f(-x) = -x^3 - 3x = -f(x)$ : $f$ est bien impaire.

**Étape 4 — Calculer $f(2)$.**
$$f(2) = 2^3 + 3 \times 2 = 8 + 6 = 14.$$

> **Conclusion.** $f(2) = \boxed{14}$.`,
    r`**Étape 1 — Justifier que $f$ est impaire.**
Pour tout réel $x$,
$$f(-x) = \dfrac{(-x)^3 + (-x)}{(-x)^2 + 1} = \dfrac{-x^3 - x}{x^2 + 1} = -f(x).$$
La fonction $f$ est donc impaire sur $\mathbb{R}$.

**Étape 2 — Simplifier l'expression de $f(x)$.**
Pour tout réel $x$, $x^3 + x = x(x^2 + 1)$. Comme $x^2 + 1 > 0$, on peut simplifier :
$$f(x) = \dfrac{x(x^2+1)}{x^2+1} = x.$$

**Étape 3 — Dériver.**
La fonction $f$ est donc la fonction identité : $f'(x) = 1$ pour tout réel $x$. On vérifie la cohérence : $f'$ est constante, donc paire, comme attendu pour la dérivée d'une fonction impaire.

> **Conclusion.** $f'(x) = \boxed{1}$.`,
    r`**Étape 1 — Exploiter la parité du polynôme.**
Comme $f$ est un polynôme de degré au plus $4$, on peut l'écrire $f(x) = ax^4 + bx^3 + cx^2 + dx + e$. La parité donne $f(-x) = f(x)$ pour tout $x$, donc $f(x) - f(-x) = 2bx^3 + 2dx = 0$ pour tout $x$. Un polynôme nul a tous ses coefficients nuls, donc $b = d = 0$ et $f(x) = ax^4 + cx^2 + e$.

**Étape 2 — Utiliser les trois valeurs données.**
$f(0)=1$ donne $e = 1$. $f(1)=5$ donne $a + c + 1 = 5$, soit $a + c = 4$. $f(2)=17$ donne $16a + 4c + 1 = 17$, soit $4a + c = 4$.

**Étape 3 — Résoudre le système.**
En soustrayant les deux équations : $3a = 0$, donc $a = 0$, puis $c = 4$. Ainsi $f(x) = 4x^2 + 1$.

**Étape 4 — Calculer $f(3)$.**
$$f(3) = 4 \times 3^2 + 1 = 36 + 1 = 37.$$

> **Conclusion.** $f(3) = \boxed{37}$.`,
    r`**Étape 1 — Analyser A.**
Si $f$ est paire et dérivable sur $\mathbb{R}$, sa dérivée $f'$ est impaire : $f'(-x) = -f'(x)$. Or $0 \in \mathbb{R}$, donc $f'(0) = -f'(0)$ et $f'(0) = 0$. A est vraie.

**Étape 2 — Analyser B.**
$x \mapsto x^2$ et $x \mapsto \lvert x\rvert$ sont paires (car $\lvert -x\rvert = \lvert x\rvert$) ; la somme de deux fonctions paires est paire. B est vraie.

**Étape 3 — Analyser C et D.**
Pour C : $(f(-x))^2 = (-f(x))^2 = (f(x))^2$ : le carré d'une fonction impaire est pair. C est fausse. Pour D : $f(1) = 0$ et $f(-1) = -2$, donc $f(-1) \neq f(1)$ et $f(-1) \neq -f(1) = 0$ : ni paire ni impaire. D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Si $f$ est paire et dérivable sur $\mathbb{R}$, alors $f'(0)=0$. » et la proposition B : « La fonction définie sur $\mathbb{R}$ par $f(x)=x^2+\lvert x\rvert$ est paire. ».`,
    r`**Étape 1 — Écrire le système liant $p$ et $q$.**
Pour tout réel $x$, $f(x) = p(x) + q(x)$. En remplaçant $x$ par $-x$ et en utilisant $p(-x) = p(x)$ et $q(-x) = -q(x)$, on obtient $f(-x) = p(x) - q(x)$.

**Étape 2 — Isoler la partie impaire $q$.**
En soustrayant les deux égalités : $f(x) - f(-x) = 2q(x)$, donc
$$q(x) = \dfrac{f(x) - f(-x)}{2}.$$

**Étape 3 — Calculer $q(x)$.**
On a $f(-x) = (-x)^3 + 2(-x)^2 - 3(-x) + 4 = -x^3 + 2x^2 + 3x + 4$. Donc
$$f(x) - f(-x) = (x^3 + 2x^2 - 3x + 4) - (-x^3 + 2x^2 + 3x + 4) = 2x^3 - 6x,$$
d'où $q(x) = x^3 - 3x$. On vérifie que $q$ est impaire et que la partie paire restante est $p(x) = 2x^2 + 4$.

> **Conclusion.** La partie impaire est $q(x) = \boxed{x^3-3x}$.`,
    r`**Étape 1 — Calculer $P(-x)$.**
Pour tout réel $x$, $P(-x) = (-x+1)^{26} - (-x-1)^{26} = (1-x)^{26} - (-(x+1))^{26}$. Comme $26$ est pair, $(1-x)^{26} = (x-1)^{26}$ et $(-(x+1))^{26} = (x+1)^{26}$. Ainsi
$$P(-x) = (x-1)^{26} - (x+1)^{26} = -\left[(x+1)^{26} - (x-1)^{26}\right] = -P(x).$$
La fonction $P$ est impaire.

**Étape 2 — Exploiter l'imparité en $-1$.**
Comme $P$ est impaire, $P(-1) = -P(1)$.

**Étape 3 — Calculer $P(1)$ puis conclure.**
$P(1) = 2^{26} - 0^{26} = 2^{26}$. Or $2^{26} = 2^{20} \times 2^6 = 1\,048\,576 \times 64 = 67\,108\,864$. Donc $P(-1) = -67\,108\,864$.

> **Conclusion.** $P(-1) = \boxed{-67108864}$.`,
    r`**Étape 1 — Justifier que $f$ est impaire (question 1).**
Le domaine $\mathbb{R}$ est centré en $0$, et pour tout réel $x$,
$$f(-x) = \dfrac{3(-x)}{(-x)^2+1} = \dfrac{-3x}{x^2+1} = -f(x).$$
La fonction $f$ est donc impaire.

**Étape 2 — Calculer $f'(x)$ (question 2).**
On dérive le quotient avec $u(x)=3x$ et $v(x)=x^2+1$ : $u'(x)=3$ et $v'(x)=2x$.
$$f'(x) = \dfrac{3(x^2+1) - 3x \times 2x}{(x^2+1)^2} = \dfrac{3 - 3x^2}{(x^2+1)^2}.$$
Alors $f'(-x) = \dfrac{3 - 3(-x)^2}{((-x)^2+1)^2} = f'(x)$ : $f'$ est paire, ce qui est cohérent avec la propriété du cours (la dérivée d'une fonction impaire est paire).

**Étape 3 — Calculer $f'(-2)$ (question 3).**
Par parité, $f'(-2) = f'(2) = \dfrac{3 - 3 \times 4}{(4+1)^2} = \dfrac{-9}{25} = -0.36$.

> **Conclusion.** $f'(-2) = \boxed{-0.36}$.`,
    r`**Étape 1 — Analyser A et B.**
Pour $g(x)=f(x^2)$ : $g(-x)=f((-x)^2)=f(x^2)=g(x)$, donc $g$ est paire quelle que soit $f$ : A est vraie. Pour $h(x)=x\,f(x^2)$ : $h(-x)=(-x)f((-x)^2)=-x\,f(x^2)=-h(x)$, donc $h$ est impaire : B est vraie.

**Étape 2 — Analyser C.**
Si $f$ est impaire, $g(x)=f(x^2)$ reste paire ; pour être aussi impaire, elle serait nulle. Or $f(x)=x^3$ (impaire) donne $g(x)=x^6$, paire mais pas impaire car $g(-1)=1\neq -g(1)$. C est fausse.

**Étape 3 — Analyser D.**
Pour $k(x)=f(\lvert x\rvert)$ : comme $\lvert -x\rvert=\lvert x\rvert$, $k(-x)=f(\lvert -x\rvert)=f(\lvert x\rvert)=k(x)$. $k$ est paire : D est vraie.

> **Conclusion.** Les bonnes réponses sont la proposition A : « La fonction $x \mapsto f(x^2)$ est paire. », la proposition B : « La fonction $x \mapsto x\,f(x^2)$ est impaire. » et la proposition D : « La fonction $x \mapsto f(\lvert x\rvert)$ est paire. ».`,
  ],
  "1re-etude-fonctions-symetries-s1": [
    r`**Étape 1 — Écrire la forme canonique.**
On reconnaît le début d'un carré : $x^2+4x=(x+2)^2-4$. Donc
$$f(x)=(x+2)^2-4-1=(x+2)^2-5.$$

**Étape 2 — Lire l'axe de symétrie.**
Pour tout réel $h$, $f(-2+h)=h^2-5=f(-2-h)$. La droite d'équation $x=-2$ est donc l'axe de symétrie de la parabole, et son sommet est le point de coordonnées $(-2\,;\,-5)$.

**Étape 3 — Éliminer les autres propositions.**
$x=2$ et $x=4$ sont fausses : $f(0)=-1$ alors que $f(4)=16+16-1=31$. Pour $x=-4$, on obtient $-b/a=-4$ au lieu de $-b/(2a)=-2$, erreur classique. La proposition C est la seule correcte.

> **Conclusion.** La bonne réponse est la proposition C : « $x=-2$ ».`,
    r`**Étape 1 — Calculer $f(5+h)+f(5-h)$.**
Pour tout réel $h$ non nul,
$$f(5+h)+f(5-h)=\left(\frac{3}{h}+2\right)+\left(\frac{3}{-h}+2\right)=\frac{3}{h}-\frac{3}{h}+4=4.$$

**Étape 2 — Identifier l'ordonnée du centre.**
On a $f(5+h)+f(5-h)=4=2\times 2$, donc le point de coordonnées $(5\,;\,2)$ est un centre de symétrie de la courbe : $a=5$ et $b=2$. La courbe est une hyperbole d'asymptotes les droites d'équations $x=5$ et $y=2$.

**Étape 3 — Conclure.**
Ainsi $a+b=5+2=7$.

> **Conclusion.** On obtient $\boxed{7}$.`,
    r`**Étape 1 — Calculer $f(2+h)$ et $f(2-h)$.**
Pour tout réel $h$,
$$f(2+h)=(2+h)^2-4(2+h)+7=h^2+4h+4-8-4h+7=h^2+3.$$
De même, $f(2-h)=(2-h)^2-4(2-h)+7=h^2-4h+4-8+4h+7=h^2+3$.

**Étape 2 — Appliquer la caractérisation.**
On a $f(2+h)=f(2-h)$ pour tout réel $h$, donc la droite d'équation $x=2$ est bien un axe de symétrie de la courbe. On pouvait aussi écrire $f(x)=(x-2)^2+3$.

**Étape 3 — Conclure.**
L'affirmation est donc vraie.

> **Conclusion.** La réponse est « vrai ».`,
    r`**Étape 1 — Calculer $f(-1+h)$ et $f(-1-h)$.**
On développe :
$$f(-1+h)=(-1+h)^3+3(-1+h)^2-2=h^3-3h,$$
$$f(-1-h)=(-1-h)^3+3(-1-h)^2-2=-h^3+3h.$$

**Étape 2 — Additionner et identifier $b$.**
Pour tout réel $h$, $f(-1+h)+f(-1-h)=0=2\times 0$. Le point $\Omega(-1\,;\,0)$ est donc un centre de symétrie de la courbe.

**Étape 3 — Éliminer les autres propositions.**
$f(1)=2$ et $f(-1)=0$, donc $f(1)+f(-1)=2\neq -4$ : le point $(0\,;\,-2)$ n'est pas centre de symétrie. De même $f(-1)+f(1)=2\neq 4$ écarte $(-1\,;\,2)$, et $f(1+h)+f(1-h)$ vaut $2f(1)=4\neq 0$ pour $h=0$, ce qui écarte $(1\,;\,0)$. La proposition B est correcte.

> **Conclusion.** La bonne réponse est la proposition B : « $(-1\,;\,0)$ ».`,
    r`**Étape 1 — Justifier A et B.**
En posant $X=x-a$ et $Y=y-b$, le point $\Omega(a\,;\,b)$ devient l'origine du nouveau repère. La fonction $g(X)=f(a+X)$ est paire si et seulement si $\mathcal{C}_f$ est symétrique par rapport à la droite d'équation $x=a$ : A est vraie. La fonction $g(X)=f(a+X)-b$ est impaire si et seulement si $\Omega$ est centre de symétrie : B est vraie.

**Étape 2 — Réfuter C.**
Le centre de symétrie n'appartient pas forcément à la courbe. Par exemple, la courbe de $f(x)=\frac{3}{x-5}+2$ a pour centre $(5\,;\,2)$, mais $5$ n'appartient pas au domaine de définition de $f$. C est fausse.

**Étape 3 — Justifier D.**
Si $M(a+h\,;\,f(a+h))$ et $M'(a-h\,;\,f(a-h))$ sont deux points symétriques de la courbe, leur milieu a pour coordonnées $(a\,;\,\frac{f(a+h)+f(a-h)}{2})=(a\,;\,b)$ car $f(a+h)+f(a-h)=2b$. C'est bien $\Omega$ : D est vraie.

> **Conclusion.** Les bonnes réponses sont la proposition A : « La droite d'équation $x=a$ est un axe de symétrie de $\mathcal{C}_f$ si et seulement si la fonction $X\mapsto f(a+X)$ est paire. », la proposition B : « Le point $\Omega(a\,;\,b)$ est un centre de symétrie de $\mathcal{C}_f$ si et seulement si la fonction $X\mapsto f(a+X)-b$ est impaire. » et la proposition D : « Si $\Omega$ est un centre de symétrie de $\mathcal{C}_f$, il est le milieu de tout segment joignant deux points symétriques de $\mathcal{C}_f$. ».`,
    r`**Étape 1 — Trouver l'abscisse $a$ de l'axe.**
On écrit $f$ sous forme canonique :
$$f(x)=x^2-8x+1=(x-4)^2-16+1=(x-4)^2-15.$$
Pour tout réel $h$, $f(4+h)=h^2-15=f(4-h)$, donc l'axe de symétrie est la droite d'équation $x=4$ et $a=4$.

**Étape 2 — Calculer $f(a)$.**
$f(4)=4^2-8\times 4+1=16-32+1=-15$. C'est l'ordonnée du sommet de la parabole, point de coordonnées $(4\,;\,-15)$.

**Étape 3 — Vérifier.**
On contrôle avec la forme canonique : $f(4)=(4-4)^2-15=-15$.

> **Conclusion.** On obtient $\boxed{-15}$.`,
    r`**Étape 1 — Déterminer $a$.**
On met $f$ sous forme canonique : $x^2-6x=(x-3)^2-9$, donc
$$f(x)=(x-3)^2-9+11=(x-3)^2+2.$$
Ainsi $f(3+h)=f(3-h)$ pour tout réel $h$ : l'axe de symétrie est la droite d'équation $x=3$, donc $a=3$.

**Étape 2 — Calculer $f(3+h)$.**
En remplaçant $x$ par $3+h$ :
$$f(3+h)=((3+h)-3)^2+2=h^2+2.$$

**Étape 3 — Vérifier la symétrie.**
On a bien $f(3-h)=(-h)^2+2=h^2+2=f(3+h)$. L'expression développée et réduite est $h^2+2$.

> **Conclusion.** L'expression demandée est $\boxed{h^2+2}$.`,
    r`**Étape 1 — Traduire la symétrie centrale.**
Dire que $\Omega$ est le centre de symétrie de la courbe signifie que $\Omega$ est le milieu de tout segment joignant deux points symétriques de la courbe. Si $B(x_B\,;\,y_B)$ est le symétrique de $A(5\,;\,1)$ par rapport à $\Omega(3\,;\,2)$, alors
$$\frac{5+x_B}{2}=3 \qquad\text{et}\qquad \frac{1+y_B}{2}=2.$$

**Étape 2 — Résoudre.**
On obtient $5+x_B=6$, soit $x_B=1$, et $1+y_B=4$, soit $y_B=3$. Donc $B(1\,;\,3)$.

**Étape 3 — Vérifier et éliminer.**
On contrôle avec la propriété du cours : $f(3+h)+f(3-h)=4$. Pour $x=5$, $h=2$, donc $f(1)=4-f(5)=3$ : le point $(1\,;\,3)$ est bien sur la courbe. $(1\,;\,1)$ et $(-2\,;\,1)$ ont une ordonnée fausse ; $(5\,;\,3)$ conserve l'abscisse de $A$.

> **Conclusion.** La bonne réponse est la proposition B : « $(1\,;\,3)$ ».`,
    r`**Étape 1 — Déterminer l'axe de symétrie.**
$f(x)=x^2-2x+3=(x-1)^2+2$, donc pour tout réel $h$, $f(1+h)=h^2+2=f(1-h)$ : l'axe de symétrie est la droite d'équation $x=1$.

**Étape 2 — Trouver les abscisses de $A$ et $B$.**
Les points d'intersection vérifient $f(x)=5$, soit $(x-1)^2+2=5$, donc $(x-1)^2=3$, d'où $x=1-\sqrt{3}$ ou $x=1+\sqrt{3}$. Les deux points sont bien symétriques par rapport à la droite d'équation $x=1$.

**Étape 3 — Calculer $AB^2$.**
La distance entre $A$ et $B$ vaut $AB=(1+\sqrt{3})-(1-\sqrt{3})=2\sqrt{3}$. Ainsi $AB^2=(2\sqrt{3})^2=4\times 3=12$.

> **Conclusion.** On obtient $\boxed{12}$.`,
    r`**Étape 1 — Calculer $f(1+h)$ et $f(1-h)$.**
On développe :
$$f(1+h)=1+3h+3h^2+h^3-3-6h-3h^2+3+3h+1=h^3+2,$$
et de même $f(1-h)=-h^3+2$.

**Étape 2 — Tester le centre et l'axe.**
La somme vaut $f(1+h)+f(1-h)=4=2\times 2$ pour tout réel $h$ : $\Omega(1\,;\,2)$ est un centre de symétrie, A est vraie. En revanche $f(1+h)\neq f(1-h)$ dès que $h\neq 0$, donc la droite d'équation $x=1$ n'est pas un axe de symétrie : C est fausse.

**Étape 3 — Tester la parité.**
$f(0)=1\neq 0$, donc $f$ n'est pas impaire : B est fausse. Enfin $g(X)=f(1+X)-2=X^3$, fonction impaire : D est vraie.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Le point $\Omega(1\,;\,2)$ est un centre de symétrie de $\mathcal{C}_f$. » et la proposition D : « La fonction $g$ définie sur $\mathbb{R}$ par $g(X)=f(1+X)-2$ est impaire. ».`,
    r`**Étape 1 — Développer $f(1+h)$.**
On utilise le binôme de Newton :
$$(1+h)^4=1+4h+6h^2+4h^3+h^4,\quad (1+h)^3=1+3h+3h^2+h^3.$$
Donc
$$f(1+h)=(1+4h+6h^2+4h^3+h^4)-4(1+3h+3h^2+h^3)+6(1+2h+h^2)-4(1+h)+3.$$

**Étape 2 — Réduire.**
Constantes : $1-4+6-4+3=2$. Termes en $h$ : $4-12+12-4=0$. Termes en $h^2$ : $6-12+6=0$. Termes en $h^3$ : $4-4=0$. Il reste $f(1+h)=h^4+2$.

**Étape 3 — Vérifier la symétrie.**
Ainsi $f(1-h)=(-h)^4+2=h^4+2=f(1+h)$, ce qui confirme que la droite d'équation $x=1$ est un axe de symétrie de la courbe. Astuce : on pouvait aussi remarquer que $f(x)=(x-1)^4+2$.

> **Conclusion.** L'expression demandée est $\boxed{h^4+2}$.`,
    r`**Étape 1 — Calculer $f(1+h)$ et $f(1-h)$.**
Pour tout réel $h$,
$$f(1+h)=\lvert h-2 \rvert+\lvert h+2 \rvert,$$
$$f(1-h)=\lvert -h-2 \rvert+\lvert -h+2 \rvert=\lvert h+2 \rvert+\lvert h-2 \rvert.$$

**Étape 2 — Conclure à l'axe de symétrie.**
On a $f(1+h)=f(1-h)$ pour tout réel $h$, donc la droite d'équation $x=1$ est un axe de symétrie de la courbe. Interprétation : $f(x)$ est la somme des distances de $x$ aux points d'abscisses $3$ et $-1$, dont le milieu a pour abscisse $\frac{3+(-1)}{2}=1$.

**Étape 3 — Éliminer les autres propositions.**
Pour $x=2$, on aurait $f(4)=f(0)$ : or $f(4)=6$ et $f(0)=4$. Pour $x=-1$, on aurait $f(0)=f(-2)$ : or $f(-2)=6$. Pour $x=3$, on aurait $f(4)=f(2)$ : or $f(2)=4$. Seule la proposition A convient.

> **Conclusion.** La bonne réponse est la proposition A : « $x=1$ ».`,
    r`**Étape 1 — Choisir l'abscisse du centre.**
En développant $f(a+h)$, le coefficient de $h^2$ vaut $3a-3$. Pour que $f(a+h)+f(a-h)$ soit constant, il faut que les termes en $h^2$ disparaissent, donc $3a-3=0$, soit $a=1$. Calculons avec $a=1$ :
$$f(1+h)=(1+3h+3h^2+h^3)-3(1+2h+h^2)+5(1+h)+1=h^3+2h+4.$$
En remplaçant $h$ par $-h$, on obtient $f(1-h)=-h^3-2h+4$.

**Étape 2 — Identifier le centre.**
Pour tout réel $h$,
$$f(1+h)+f(1-h)=8=2\times 4.$$
Donc $\Omega(1\,;\,4)$ est un centre de symétrie de $\mathcal{C}_f$ : $a=1$ et $b=4$.

**Étape 3 — Vérifier et conclure.**
On contrôle que $f(1)=1-3+5+1=4$, ordonnée du centre. Ainsi $a+b=1+4=5$.

> **Conclusion.** On obtient $\boxed{5}$.`,
    r`**Étape 1 — Se placer au point candidat $\Omega(3\,;\,-1)$.**
Remarquons que $2x-6=2(x-3)$. Pour tout réel $h$,
$$f(3+h)=g(2h)-1 \qquad\text{et}\qquad f(3-h)=g(-2h)-1.$$

**Étape 2 — Utiliser l'imparité de $g$.**
Comme $g$ est impaire, $g(-2h)=-g(2h)$. Donc
$$f(3+h)+f(3-h)=g(2h)-1-g(2h)-1=-2=2\times(-1).$$
Ainsi $\Omega(3\,;\,-1)$ est un centre de symétrie de la courbe de $f$.

**Étape 3 — Éliminer les autres propositions.**
Le décalage $x-3$ donne l'abscisse $3$ et non $-3$ ou $6$ ; le $-1$ ajouté à $g(2x-6)$ donne l'ordonnée $-1$ et non $1$. La proposition D est correcte.

> **Conclusion.** La bonne réponse est la proposition D : « $(3\,;\,-1)$ ».`,
    r`**Étape 1 — Écrire $f(2+h)$.**
Pour $h\neq 0$,
$$f(2+h)=\frac{(2+h)^2-3(2+h)+6}{h}=\frac{h^2+h+4}{h}=h+1+\frac{4}{h}.$$

**Étape 2 — Écrire $f(2-h)$ puis additionner.**
En remplaçant $h$ par $-h$ : $f(2-h)=-h+1-\frac{4}{h}$. Donc
$$f(2+h)+f(2-h)=\left(h+1+\frac{4}{h}\right)+\left(-h+1-\frac{4}{h}\right)=2=2\times 1.$$

**Étape 3 — Conclure.**
Le point $\Omega(2\,;\,1)$ est donc le centre de symétrie de $\mathcal{C}_f$ : $a=2$, $b=1$, d'où $a+b=3$. On retrouve que les asymptotes sont les droites d'équations $x=2$ et $y=x-1$.

> **Conclusion.** On obtient $\boxed{3}$.`,
    r`**Étape 1 — Calculer le numérateur.**
Pour $x=-1+h$ :
$$(-1+h)^2+2(-1+h)+3=(1-2h+h^2)+(-2+2h)+3=h^2+2.$$
Le dénominateur vaut $x+1=(-1+h)+1=h$.

**Étape 2 — Simplifier.**
Ainsi, pour $h\neq 0$,
$$f(-1+h)=\frac{h^2+2}{h}=h+\frac{2}{h}.$$

**Étape 3 — Interpréter la symétrie.**
La fonction $g(h)=f(-1+h)=h+\frac{2}{h}$ vérifie $g(-h)=-h-\frac{2}{h}=-g(h)$ : elle est impaire. Donc $f(-1+h)+f(-1-h)=0$ et le point $\Omega(-1\,;\,0)$ est un centre de symétrie de la courbe de $f$.

> **Conclusion.** L'expression demandée est $\boxed{h+2/h}$.`,
    r`**Étape 1 — Calculer $f(-1+h)+f(-1-h)$.**
On développe séparément :
$$f(-1+h)=(a-4)+(6-2a)h+(a-3)h^2+h^3,$$
$$f(-1-h)=(a-4)-(6-2a)h+(a-3)h^2-h^3.$$

**Étape 2 — Imposer que la somme soit constante.**
En additionnant, les termes en $h$ et $h^3$ s'éliminent :
$$f(-1+h)+f(-1-h)=2(a-4)+2(a-3)h^2.$$
Pour que $\Omega(-1\,;\,b)$ soit un centre de symétrie, cette somme doit être constante, égale à $2b$, pour tout réel $h$. Il faut donc $a-3=0$, soit $a=3$.

**Étape 3 — Calculer $b$ puis $a+b$.**
Avec $a=3$, la somme vaut $2(3-4)=-2=2\times(-1)$, donc $b=-1$. Contrôle : $f(x)=x^3+3x^2+3x=(x+1)^3-1$. Ainsi $a+b=3+(-1)=2$.

> **Conclusion.** On obtient $\boxed{2}$.`,
    r`**Étape 1 — Traduire les deux symétries.**
Le centre $\Omega(2\,;\,3)$ donne, pour tout réel $x$ : $f(x)+f(4-x)=6$.
L'axe d'équation $x=5$ donne, pour tout réel $x$ : $f(x)=f(10-x)$.

**Étape 2 — Ramener $f(13)$ à une valeur connue.**
D'après l'axe : $f(13)=f(10-13)=f(-3)$.
D'après le centre appliqué à $x=-3$ : $f(-3)=6-f(4-(-3))=6-f(7)$.
D'après l'axe : $f(7)=f(10-7)=f(3)$.
D'après le centre appliqué à $x=3$ : $f(3)=6-f(4-3)=6-f(1)=6-4=2$.

**Étape 3 — Remonter la chaîne.**
On obtient $f(-3)=6-2=4$, donc $f(13)=4$. En composant les deux symétries, on montre d'ailleurs que $f$ est périodique de période $12$.

> **Conclusion.** On obtient $\boxed{4}$.`,
    r`**Étape 1 — Traduire la symétrie.**
Pour tout réel $h\neq 0$,
$$f(1+h)=\frac{1+2h+h^2+m+mh+3}{h}=h+(m+2)+\frac{m+4}{h},$$
$$f(1-h)=\frac{1-2h+h^2+m-mh+3}{-h}=-h+(m+2)-\frac{m+4}{h}.$$

**Étape 2 — Déterminer $m$.**
En additionnant : $f(1+h)+f(1-h)=2(m+2)$. Or $\Omega(1\,;\,4)$ est centre de symétrie, donc cette somme vaut $2\times 4=8$. Ainsi $2(m+2)=8$, soit $m+2=4$ et $m=2$.

**Étape 3 — Calculer $f(2)$.**
Avec $m=2$ : $f(2)=\frac{4+4+3}{2-1}=11$. Contrôle par symétrie : $f(0)=\frac{3}{-1}=-3$ et $f(0)+f(2)=8$, d'où $f(2)=8-(-3)=11$.

> **Conclusion.** On obtient $\boxed{11}$.`,
    r`**Étape 1 — Calculer $f(1+h)+f(1-h)$.**
Pour $h\neq 0$,
$$f(1+h)=\frac{1+2h+h^2+2+2h+m}{h}=h+4+\frac{m+3}{h},$$
$$f(1-h)=\frac{1-2h+h^2+2-2h+m}{-h}=-h+4-\frac{m+3}{h}.$$
La somme vaut donc $8$ pour tout réel $m$ et tout $h\neq 0$ : A et D sont vraies, et la condition de B n'est pas nécessaire.

**Étape 2 — Étudier le cas $m=-3$.**
Alors $f(x)=\frac{x^2+2x-3}{x-1}=\frac{(x-1)(x+3)}{x-1}=x+3$ pour tout $x\neq 1$. La courbe est la droite d'équation $y=x+3$ privée du point $(1\,;\,4)$ : C est vraie.

**Étape 3 — Éliminer B.**
B est fausse : pour $m=0$ par exemple, $f(x)=\frac{x^2+2x}{x-1}$ admet déjà $\Omega(1\,;\,4)$ pour centre de symétrie puisque la somme précédente vaut $8$ pour tout $m$.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Pour tout réel $m$, $\mathcal{C}_f$ admet $\Omega(1\,;\,4)$ pour centre de symétrie. », la proposition C : « Pour $m=-3$, $\mathcal{C}_f$ est la droite d'équation $y=x+3$ privée du point $(1\,;\,4)$. » et la proposition D : « Pour tout réel $m$ et tout $h\neq 0$, $f(1+h)+f(1-h)=8$. ».`,
  ],
  "1re-etude-fonctions-symetries-s2": [
    r`**Étape 1 — Appliquer la règle des puissances.**
Pour $n \in \mathbb{N}^*$, on a $(-x)^n = (-1)^n x^n$ : la fonction $x \mapsto x^n$ est paire si $n$ est pair et impaire si $n$ est impair. Ainsi $x \mapsto x^4$ est paire et $x \mapsto x^5$ est impaire.
**Étape 2 — Éliminer les autres propositions.**
La fonction $x \mapsto x^3 + x^2$ mêle une puissance impaire et une puissance paire : elle n'est ni paire ni impaire. La fonction $x \mapsto \mathrm{e}^x$ n'est ni paire ni impaire, car $\mathrm{e}^{-1} \neq \mathrm{e}$ et $\mathrm{e}^0 = 1 \neq 0$.
**Étape 3 — Vérifier la bonne réponse.**
Pour tout réel $x$, $(-x)^4 = x^4$, donc la fonction $x \mapsto x^4$ vérifie bien $f(-x) = f(x)$.

> **Conclusion.** La bonne réponse est la proposition B : « $x \mapsto x^{4}$ ».`,
    r`**Étape 1 — Identifier les exposants présents.**
La fonction $f$ est une fonction polynôme. Les exposants des termes en $x$ sont $6$ et $2$, qui sont pairs ; le terme constant $1$ s'écrit $x^0$ avec $0$ pair également.
**Étape 2 — Calculer $f(-x)$.**
En remplaçant $x$ par $-x$ :
$$f(-x) = 3(-x)^6 - 5(-x)^2 + 1 = 3x^6 - 5x^2 + 1 = f(x)$$
car $(-x)^6 = x^6$ et $(-x)^2 = x^2$.
**Étape 3 — Conclure.**
Comme $f(-x) = f(x)$ pour tout réel $x$, la fonction $f$ est paire et sa courbe est symétrique par rapport à l'axe des ordonnées.

> **Conclusion.** La fonction $f$ est paire : la réponse est « paire ».`,
    r`**Étape 1 — Rappeler les parités de référence.**
La fonction cosinus est paire : $\cos(-x) = \cos x$. La fonction valeur absolue est paire : $\lvert -x \rvert = \lvert x \rvert$. La fonction $x \mapsto x^2 + 1$ est une fonction polynôme dont toutes les puissances sont paires, donc elle est paire.
**Étape 2 — Étudier la dernière fonction.**
Pour $x \mapsto x\lvert x \rvert$, on a
$$(-x)\lvert -x \rvert = -x\lvert x \rvert,$$
car $\lvert -x \rvert = \lvert x \rvert$. La fonction est donc impaire.
**Étape 3 — Contrôler sur un exemple.**
Pour $x = 2$ : $f(-2) = (-2)\times 2 = -4$ et $-f(2) = -(2\times 2) = -4$. L'égalité $f(-x) = -f(x)$ est vérifiée, donc $x \mapsto x\lvert x \rvert$ est impaire.

> **Conclusion.** La bonne réponse est la proposition D : « $x \mapsto x\lvert x \rvert$ ».`,
    r`**Étape 1 — Repérer les exposants.**
Dans l'expression de $g$, tous les exposants sont impairs : $5$, $3$ et $1$ pour le terme $2x = 2x^1$. Il n'y a ni terme constant ni puissance paire de $x$.
**Étape 2 — Calculer $g(-x)$.**
Pour tout réel $x$,
$$g(-x) = 4(-x)^5 - 7(-x)^3 + 2(-x) = -4x^5 + 7x^3 - 2x.$$
**Étape 3 — Comparer avec $-g(x)$.**
On a $-g(x) = -4x^5 + 7x^3 - 2x$, donc $g(-x) = -g(x)$ pour tout réel $x$. La fonction $g$ est impaire et sa courbe est symétrique par rapport à l'origine du repère.

> **Conclusion.** La fonction $g$ est impaire : la réponse est « impaire ».`,
    r`**Étape 1 — Traduire la parité en égalité.**
Une fonction $f$ est paire lorsque, pour tout $x$ de son domaine, $f(-x) = f(x)$. Les points de la courbe de coordonnées $(x\,;\,f(x))$ et $(-x\,;\,f(-x))$ ont donc la même ordonnée et des abscisses opposées.
**Étape 2 — Interpréter géométriquement.**
Le point $(-x\,;\,f(x))$ est l'image du point $(x\,;\,f(x))$ par la symétrie orthogonale par rapport à l'axe des ordonnées. La courbe est donc globalement invariante par cette symétrie.
**Étape 3 — Écarter les autres propositions.**
La symétrie par rapport à l'origine du repère correspond aux fonctions impaires. La symétrie par rapport à l'axe des abscisses ne convient pas à la courbe d'une fonction, et la droite d'équation $y = x$ échange abscisse et ordonnée.

> **Conclusion.** La bonne réponse est la proposition C : « à l'axe des ordonnées ».`,
    r`**Étape 1 — Exploiter la parité de $f$.**
La fonction $f$ est paire, donc $f(-2) = f(2) = 5$.
**Étape 2 — Exploiter l'imparité de $g$.**
La fonction $g$ est impaire, donc $g(-2) = -g(2) = -3$.
**Étape 3 — Additionner et vérifier.**
On obtient
$$f(-2) + g(-2) = 5 + (-3) = 2.$$
Attention, la fonction paire conserve la valeur tandis que la fonction impaire change le signe : l'ordre des signes est essentiel dans ce calcul.

> **Conclusion.** On a $f(-2) + g(-2) = \boxed{2}$.`,
    r`**Étape 1 — Justifier A.**
Si $f$ et $g$ sont impaires, alors $(f+g)(-x) = f(-x) + g(-x) = -f(x) - g(x) = -(f+g)(x)$. La somme de deux fonctions impaires est impaire : A est vraie.
**Étape 2 — Justifier B et réfuter C.**
Si $f$ et $g$ sont impaires, $(fg)(-x) = f(-x)g(-x) = (-f(x))(-g(x)) = f(x)g(x)$ : le produit de deux fonctions impaires est pair, B est vraie. Pour $f$ paire et $g$ impaire, $(fg)(-x) = f(x)(-g(x)) = -(fg)(x)$ : le produit est impair, donc C est fausse.
**Étape 3 — Réfuter D.**
Avec $f(x) = x^2$ (paire) et $g(x) = x$ (impaire), $(f+g)(x) = x^2 + x$ n'est ni paire ni impaire : $(f+g)(1) = 2$ alors que $(f+g)(-1) = 0$. D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « La somme de deux fonctions impaires est une fonction impaire. » et la proposition B : « Le produit de deux fonctions impaires est une fonction paire. ».`,
    r`**Étape 1 — Déterminer le domaine de définition.**
La fonction $f$ est définie lorsque $x - 2 \neq 0$, c'est-à-dire $x \neq 2$. Son domaine est donc $\mathcal{D}_f = \mathbb{R}\setminus\{2\}$.
**Étape 2 — Vérifier que le domaine est centré en $0$.**
La parité exige que $x \in \mathcal{D}_f$ entraîne $-x \in \mathcal{D}_f$. Or $2 \in \mathcal{D}_f$ mais $-2 \notin \mathcal{D}_f$ : le domaine n'est pas centré en $0$.
**Étape 3 — Conclure et écarter les autres propositions.**
La fonction $f$ n'est donc ni paire ni impaire. Les égalités $f(-x) = -f(x)$ et $f(-x) = f(x)$ ne peuvent pas être vérifiées pour tout $x$ du domaine, ce qui élimine B et C. Enfin, $u(x) = x - 2$ n'est pas paire, donc D est fausse.

> **Conclusion.** La bonne réponse est la proposition A : « $f$ n'est ni paire ni impaire, car son domaine de définition $\mathbb{R}\setminus\{2\}$ n'est pas centré en $0$. ».`,
    r`**Étape 1 — Déterminer le domaine de définition.**
On résout $x^2 - 4 = 0$, soit $x = -2$ ou $x = 2$. Donc $\mathcal{D}_f = \mathbb{R}\setminus\{-2\,;\,2\}$, ensemble bien centré en $0$ : si $x \neq \pm 2$, alors $-x \neq \pm 2$.
**Étape 2 — Calculer $f(-x)$.**
Pour tout $x \in \mathcal{D}_f$,
$$f(-x) = \frac{-x}{(-x)^2 - 4} = \frac{-x}{x^2 - 4} = -f(x).$$
La fonction $f$ est donc impaire.
**Étape 3 — Écarter les autres propositions.**
A et C sont fausses d'après ce qui précède. Pour D, calculons $f(-1) = \dfrac{-1}{1 - 4} = \dfrac{1}{3}$ et $-f(1) = -\dfrac{1}{1 - 4} = \dfrac{1}{3}$ : l'égalité $f(-1) = -f(1)$ est vraie, donc D est fausse.

> **Conclusion.** La bonne réponse est la proposition B : « $f$ est impaire sur $\mathbb{R}\setminus\{-2\,;\,2\}$. ».`,
    r`**Étape 1 — Remplacer $x$ par $-x$ avec des parenthèses.**
$$f(-x) = (2(-x) - 1)^2 + (2(-x) + 1)^2 = (-2x - 1)^2 + (-2x + 1)^2.$$
**Étape 2 — Développer chaque carré.**
D'une part $(-2x - 1)^2 = (2x + 1)^2 = 4x^2 + 4x + 1$. D'autre part $(-2x + 1)^2 = (1 - 2x)^2 = 4x^2 - 4x + 1$.
**Étape 3 — Réduire.**
En additionnant :
$$f(-x) = (4x^2 + 4x + 1) + (4x^2 - 4x + 1) = 8x^2 + 2.$$
On constate que $f(-x) = f(x)$ : la fonction $f$ est paire.

> **Conclusion.** On obtient $f(-x) = \boxed{8x^2+2}$, soit $f(-x) = 8*x^2+2$.`,
    r`**Étape 1 — Justifier A.**
Pour $x \in [-1\,;\,1]$, on a $-x \in [-1\,;\,1]$ et
$$\sqrt{1 - (-x)^2} = \sqrt{1 - x^2}.$$
La fonction $x \mapsto \sqrt{1 - x^2}$ est donc paire.
**Étape 2 — Justifier B et réfuter D.**
En multipliant par $x$, on obtient
$$(-x)\sqrt{1 - (-x)^2} = -x\sqrt{1 - x^2},$$
donc la fonction $x \mapsto x\sqrt{1 - x^2}$ est impaire : B est vraie et D est fausse.
**Étape 3 — Réfuter C.**
La racine carrée $\sqrt{1 - x^2}$ n'existe que si $1 - x^2 \ge 0$, c'est-à-dire $x \in [-1\,;\,1]$. La fonction n'est pas définie sur $\mathbb{R}$ tout entier, par exemple pas en $x = 2$. Les affirmations vraies sont A et B.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Sur $[-1\,;\,1]$, la fonction $x \mapsto \sqrt{1 - x^{2}}$ est paire. » et la proposition B : « Sur $[-1\,;\,1]$, la fonction $x \mapsto x\sqrt{1 - x^{2}}$ est impaire. ».`,
    r`**Étape 1 — Vérifier le domaine.**
La fonction exponentielle est définie sur $\mathbb{R}$, domaine centré en $0$ : la parité peut être étudiée. La proposition D est fausse.
**Étape 2 — Tester la parité.**
Si $f$ était paire, on aurait $\mathrm{e}^{-x} = \mathrm{e}^{x}$ pour tout réel $x$. Or pour $x = 1$, $\mathrm{e}^{-1} \approx 0{,}368$ et $\mathrm{e}^{1} \approx 2{,}718$, donc $\mathrm{e}^{-1} \neq \mathrm{e}$ : $f$ n'est pas paire. Cela réfute aussi A.
**Étape 3 — Tester l'imparité.**
Si $f$ était impaire, on aurait $\mathrm{e}^{-x} = -\mathrm{e}^{x}$ pour tout réel $x$. En $x = 0$, cela donnerait $\mathrm{e}^{0} = -\mathrm{e}^{0}$, soit $1 = -1$, ce qui est absurde. Donc $f$ n'est pas impaire et B est fausse.

> **Conclusion.** La bonne réponse est la proposition C : « $f$ n'est ni paire ni impaire, car $\mathrm{e}^{-1} \neq \mathrm{e}$ et $\mathrm{e}^{0} = 1 \neq 0$. ».`,
    r`**Étape 1 — Remplacer $x$ par $-x$.**
Pour tout réel $x$,
$$f(-x) = \frac{(-x)^5 - 2(-x)}{(-x)^2 + 3}.$$
**Étape 2 — Simplifier les puissances.**
Comme $5$ est impair, $(-x)^5 = -x^5$ ; comme $2$ est pair, $(-x)^2 = x^2$. Ainsi
$$f(-x) = \frac{-x^5 + 2x}{x^2 + 3}.$$
**Étape 3 — Reconnaître l'imparité.**
On peut écrire $f(-x) = -\dfrac{x^5 - 2x}{x^2 + 3} = -f(x)$. Le numérateur est impair, le dénominateur est pair et ne s'annule jamais, donc $f$ est impaire.

> **Conclusion.** On obtient $f(-x) = \boxed{\dfrac{-x^5 + 2x}{x^2 + 3}}$, ce qui s'écrit aussi $(-x^5+2*x)/(x^2+3)$.`,
    r`**Étape 1 — Étudier chaque terme séparément.**
Le terme $x \mapsto \dfrac{x^2}{x^2 + 1}$ est pair : en remplaçant $x$ par $-x$, il est inchangé. Le terme $x \mapsto \dfrac{x}{x^2 + 2}$ est impair : seul le numérateur change de signe.
**Étape 2 — Additionner un terme pair et un terme impair.**
La somme d'une fonction paire et d'une fonction impaire n'est en général ni paire ni impaire. Calculons pour $x = 1$ :
$$f(1) = \frac{1}{2} + \frac{1}{3} = \frac{5}{6}, \qquad f(-1) = \frac{1}{2} - \frac{1}{3} = \frac{1}{6}.$$
**Étape 3 — Conclure.**
Comme $f(-1) \neq f(1)$, $f$ n'est pas paire ; comme $f(-1) = \dfrac{1}{6} \neq -\dfrac{5}{6} = -f(1)$, $f$ n'est pas impaire. Les propositions A, B et C sont donc fausses, et D est exacte.

> **Conclusion.** La bonne réponse est la proposition D : « $f$ n'est ni paire ni impaire, car $f(1) = \dfrac{5}{6}$ et $f(-1) = \dfrac{1}{6}$. ».`,
    r`**Étape 1 — Calculer $f(-x)$.**
En remplaçant $x$ par $-x$ :
$$f(-x) = (-x + 1)^3 - (-x - 1)^3 = (1 - x)^3 - (-(x + 1))^3.$$
**Étape 2 — Simplifier les signes.**
Comme $(-(x + 1))^3 = -(x + 1)^3$ et $(1 - x)^3 = -(x - 1)^3$, on obtient
$$f(-x) = -(x - 1)^3 + (x + 1)^3 = (x + 1)^3 - (x - 1)^3 = f(x).$$
**Étape 3 — Vérifier par le développement.**
On peut aussi développer : $(x + 1)^3 - (x - 1)^3 = (x^3 + 3x^2 + 3x + 1) - (x^3 - 3x^2 + 3x - 1) = 6x^2 + 2$. Toutes les puissances sont paires, donc $f$ est paire.

> **Conclusion.** La fonction $f$ est paire : la réponse est « paire ».`,
    r`**Étape 1 — Étudier A et B.**
Pour $f(x) = \dfrac{x}{x^2 + 1}$, définie sur $\mathbb{R}$ : $f(-x) = \dfrac{-x}{(-x)^2 + 1} = \dfrac{-x}{x^2 + 1} = -f(x)$, donc A est impaire. Pour $g(x) = \dfrac{x^2}{x^2 + 1}$ : $g(-x) = \dfrac{x^2}{x^2 + 1} = g(x)$, donc B est paire.
**Étape 2 — Étudier C.**
Le domaine est $\mathbb{R}\setminus\{-2\,;\,2\}$, centré en $0$. Pour $x$ dans ce domaine,
$$h(-x) = \frac{(-x)^3 + (-x)}{(-x)^2 - 4} = \frac{-x^3 - x}{x^2 - 4} = -h(x).$$
C est impaire.
**Étape 3 — Étudier D.**
Sur $\mathbb{R}^*$, $k(-x) = \dfrac{1}{(-x)^2} = \dfrac{1}{x^2} = k(x)$ : D est paire. Les seules fonctions impaires sont donc A et C.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $x \mapsto \dfrac{x}{x^{2} + 1}$ » et la proposition C : « $x \mapsto \dfrac{x^{3} + x}{x^{2} - 4}$ ».`,
    r`**Étape 1 — Justifier la parité de $p$ et de $i$.**
Pour tout réel $x$,
$$p(-x) = \frac{f(-x) + f(x)}{2} = p(x), \qquad i(-x) = \frac{f(-x) - f(x)}{2} = -i(x).$$
La fonction $p$ est donc paire et la fonction $i$ est impaire. De plus, $p(x) + i(x) = f(x)$.
**Étape 2 — Calculer $p(x)$.**
On a $f(x) = \dfrac{x^3 + x^2 + x}{x^2 + 1}$ et $f(-x) = \dfrac{-x^3 + x^2 - x}{x^2 + 1}$. En additionnant, les termes en $x^3$ et en $x$ s'annulent :
$$f(x) + f(-x) = \frac{2x^2}{x^2 + 1}.$$
**Étape 3 — Diviser par $2$.**
Ainsi
$$p(x) = \frac{1}{2}\times\frac{2x^2}{x^2 + 1} = \frac{x^2}{x^2 + 1}.$$
On vérifie que $i(x) = f(x) - p(x) = \dfrac{x^3 + x}{x^2 + 1} = x$ est bien impaire.

> **Conclusion.** La partie paire est $p(x) = \boxed{\dfrac{x^2}{x^2 + 1}}$, ce qui s'écrit aussi $x^2/(x^2+1)$.`,
    r`**Étape 1 — Exploiter l'imparité.**
Pour tout réel $x$, $f(-x) = -f(x)$ donne
$$-ax^3 + bx^2 - cx + d = -ax^3 - bx^2 - cx - d.$$
En identifiant les coefficients, $b = -b$ et $d = -d$, donc $b = 0$ et $d = 0$. Une fonction polynôme impaire ne contient que des puissances impaires : $f(x) = ax^3 + cx$.
**Étape 2 — Traduire les deux valeurs.**
$f(1) = 4$ donne $a + c = 4$. $f(2) = 14$ donne $8a + 2c = 14$, soit en divisant par $2$ : $4a + c = 7$.
**Étape 3 — Résoudre le système.**
En soustrayant les deux équations : $(4a + c) - (a + c) = 7 - 4$, donc $3a = 3$ et $a = 1$. Puis $c = 4 - a = 3$.
**Étape 4 — Vérifier.**
$f(-x) = -x^3 - 3x = -f(x)$ : $f$ est impaire. $f(1) = 1 + 3 = 4$ et $f(2) = 8 + 6 = 14$. Tout est cohérent.

> **Conclusion.** La fonction cherchée est $f(x) = \boxed{x^3 + 3x}$, soit $f(x) = x^3+3*x$.`,
    r`**Étape 1 — Déterminer le domaine.**
La fonction $f$ existe si $x^2 - 4 \neq 0$, c'est-à-dire $x \neq -2$ et $x \neq 2$. Donc $\mathcal{D}_f = \mathbb{R}\setminus\{-2\,;\,2\}$ : A est vraie. Ce domaine est centré en $0$.
**Étape 2 — Étudier la parité.**
Pour tout $x \in \mathcal{D}_f$,
$$f(-x) = \frac{(-x)^3 - 3(-x)}{(-x)^2 - 4} = \frac{-x^3 + 3x}{x^2 - 4} = -\frac{x^3 - 3x}{x^2 - 4} = -f(x).$$
La fonction $f$ est impaire : C est vraie et B est fausse.
**Étape 3 — Calculer $f(-1)$.**
$$f(-1) = \frac{(-1)^3 - 3(-1)}{(-1)^2 - 4} = \frac{-1 + 3}{1 - 4} = \frac{2}{-3} = -\frac{2}{3}.$$
D est donc vraie. Les affirmations vraies sont A, C et D.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Le domaine de définition de $f$ est $\mathbb{R}\setminus\{-2\,;\,2\}$. », la proposition C : « $f$ est impaire. » et la proposition D : « $f(-1) = -\dfrac{2}{3}$. ».`,
    r`**Étape 1 — Calculer les images des réels positifs.**
La formule $f(x) = x^2 - 4x$ est valable pour $x \ge 0$. Pour $x = 3$ : $f(3) = 3^2 - 4 \times 3 = 9 - 12 = -3$. Pour $x = 1$ : $f(1) = 1^2 - 4 \times 1 = 1 - 4 = -3$.
**Étape 2 — Passer aux réels négatifs par imparité.**
La fonction $f$ est impaire, donc $f(-x) = -f(x)$ pour tout réel $x$. Ainsi $f(-3) = -f(3) = 3$ et $f(-1) = -f(1) = 3$.
**Étape 3 — Additionner et vérifier.**
On obtient
$$f(-3) + f(-1) = 3 + 3 = 6.$$
On peut contrôler que $f(-3) = -f(3)$ : la courbe est symétrique par rapport à l'origine, donc les images de $3$ et de $-3$ sont opposées, ici toutes deux égales à $3$ car $f(3) = -3$.

> **Conclusion.** On a $f(-3) + f(-1) = \boxed{6}$.`,
  ],
  "1re-etude-fonctions-symetries-s3": [
    r`**Étape 1 — Calculer $f(-x)$.**
Pour tout réel $x$ :
$$f(-x) = 5(-x)^3 - 2(-x) = -5x^3 + 2x = -(5x^3 - 2x) = -f(x).$$
La fonction $f$ est donc impaire.

**Étape 2 — Éliminer les autres propositions.**
$f$ n'est pas paire : $f(1) = 5 - 2 = 3$ alors que $f(-1) = -5 + 2 = -3$, donc $f(-1) \neq f(1)$. Elle n'est pas non plus « paire et impaire » : la seule fonction à la fois paire et impaire est la fonction nulle, or $f(1) = 3 \neq 0$.

> **Conclusion.** La bonne réponse est la proposition B : « impaire ».`,
    r`**Étape 1 — Traduire la parité.**
Dire que $f$ est paire signifie que, pour tout $x$ de $[-4\,;\,4]$, on a $f(-x) = f(x)$. L'intervalle $[-4\,;\,4]$ est bien centré en $0$ : si $x$ y est, alors $-x$ y est aussi.

**Étape 2 — Appliquer à $x = 3$.**
Les nombres $3$ et $-3$ appartiennent à $[-4\,;\,4]$, donc
$$f(-3) = f(3) = 7.$$

**Étape 3 — Interpréter graphiquement.**
Les points de la courbe d'abscisses $3$ et $-3$ ont la même ordonnée $7$ : ils sont symétriques par rapport à l'axe des ordonnées, ce qui est cohérent avec la parité de $f$.

> **Conclusion.** On a $f(-3) = \boxed{7}$.`,
    r`**Étape 1 — Écrire la définition de l'imparité.**
Comme $f$ est impaire et définie en $0$, on a, pour tout réel $x$ : $f(-x) = -f(x)$.

**Étape 2 — Prendre $x = 0$.**
En remplaçant $x$ par $0$, on obtient $f(-0) = -f(0)$, c'est-à-dire $f(0) = -f(0)$. Donc $2f(0) = 0$, soit $f(0) = 0$.

**Étape 3 — Vérifier que la réciproque est fausse.**
La fonction définie par $f(x) = x^2$ vérifie $f(0) = 0$, mais elle est paire : $f(-1) = f(1) = 1 \neq -f(1)$. Avoir $f(0) = 0$ ne suffit donc pas à être impaire ; c'est l'hypothèse « $f$ impaire » qui impose $f(0) = 0$.

> **Conclusion.** L'affirmation est vraie : la réponse est « vrai ».`,
    r`**Étape 1 — Prendre deux réels de $[-3\,;\,0]$.**
Soient $a < b$ deux réels de $[-3\,;\,0]$. En multipliant par $-1$, l'ordre s'inverse : $0 \le -b < -a \le 3$.

**Étape 2 — Utiliser la décroissance sur $[0\,;\,3]$.**
Comme $f$ est décroissante sur $[0\,;\,3]$ et $-b < -a$, on obtient $f(-b) \ge f(-a)$.

**Étape 3 — Utiliser la parité.**
La fonction $f$ est paire, donc $f(-b) = f(b)$ et $f(-a) = f(a)$. L'inégalité devient $f(b) \ge f(a)$ : pour $a < b$, on a $f(a) \le f(b)$.

**Étape 4 — Conclure et écarter les distracteurs.**
$f$ est donc croissante sur $[-3\,;\,0]$, ce qui correspond à la proposition C. Pour une fonction paire, les variations s'inversent de part et d'autre de $0$ : répondre « décroissante » revient à oublier cette inversion. $f$ n'est pas constante puisqu'elle est strictement décroissante sur $[0\,;\,3]$.

> **Conclusion.** La bonne réponse est la proposition C : « croissante ».`,
    r`**Étape 1 — Traduire l'hypothèse.**
Sur $]0\,;\,+\infty[$, le maximum de $f$ vaut $5$ et est atteint en $2$ : pour tout $x > 0$, $f(x) \le 5$, avec $f(2) = 5$.

**Étape 2 — Passer aux réels négatifs.**
Soit $x < 0$. Alors $-x > 0$, donc $f(-x) \le 5$. Comme $f$ est impaire, $f(-x) = -f(x)$, d'où $-f(x) \le 5$, c'est-à-dire $f(x) \ge -5$.

**Étape 3 — Vérifier que la borne est atteinte.**
En $x = -2$, on a $f(-2) = -f(2) = -5$. Ainsi $f(x) \ge -5$ pour tout $x < 0$, avec égalité en $-2$ : $-5$ est bien le minimum de $f$ sur $]-\infty\,;\,0[$.

> **Conclusion.** Le minimum de $f$ sur $]-\infty\,;\,0[$ vaut $\boxed{-5}$.`,
    r`**Étape 1 — Vérifier que le domaine est centré en $0$.**
Le domaine est $\mathbb{R}^* = \mathbb{R} \setminus \{0\}$ : si $x \neq 0$, alors $-x \neq 0$. Ce domaine est symétrique par rapport à $0$, on peut donc tester la parité.

**Étape 2 — Calculer $f(-x)$.**
Pour tout $x \neq 0$ :
$$f(-x) = \frac{3(-x)}{(-x)^2 + 1} = \frac{-3x}{x^2 + 1} = -f(x).$$
La fonction $f$ est donc impaire.

**Étape 3 — Éliminer les autres propositions.**
$f$ n'est pas paire : $f(1) = \dfrac{3}{2}$ et $f(-1) = -\dfrac{3}{2}$, donc $f(-1) \neq f(1)$. Elle n'est pas « paire et impaire » : cela imposerait $f(x) = 0$ pour tout $x \neq 0$, ce qui est faux puisque $f(1) = \dfrac{3}{2}$.

> **Conclusion.** La bonne réponse est la proposition D : « impaire ».`,
    r`**Étape 1 — Analyser les propositions A et B.**
Si $f$ est impaire, $f(-0) = -f(0)$, soit $f(0) = -f(0)$, donc $f(0) = 0$ : A est vraie. La réciproque est fausse : $f(x) = x^2$ vérifie $f(0) = 0$ mais $f(-1) = f(1) = 1$ ; elle est paire, pas impaire. B est fausse.

**Étape 2 — Analyser la proposition C.**
La fonction nulle vérifie $f(-x) = 0 = f(x)$ et $f(-x) = 0 = -f(x)$ : elle est paire et impaire. C est vraie.

**Étape 3 — Analyser la proposition D.**
Si $f$ est paire, $f(-x) = f(x)$. En dérivant, $-f'(-x) = f'(x)$ : $f'$ est impaire, donc $f'(0) = 0$. D est vraie. Pour une fonction impaire, rien de tel : $f(x) = x$ a $f'(0) = 1$.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Si $f$ est impaire et définie en $0$, alors $f(0) = 0$. », la proposition C : « La fonction nulle est à la fois paire et impaire. » et la proposition D : « Si $f$ est paire et dérivable en $0$, alors $f'(0) = 0$. ».`,
    r`**Étape 1 — Examiner le domaine.**
Le domaine de $f$ est $\mathcal{D}_f = \mathbb{R} \setminus \{1\}$. Il n'est pas centré en $0$ : le réel $-1$ appartient à $\mathcal{D}_f$ (car $-1 \neq 1$), mais son opposé $1$ n'appartient pas à $\mathcal{D}_f$.

**Étape 2 — Rappeler la condition nécessaire.**
Pour qu'une fonction soit paire ou impaire, son domaine doit être symétrique par rapport à $0$ : si $x \in \mathcal{D}_f$, alors $-x \in \mathcal{D}_f$. Ce n'est pas le cas ici, donc $f$ n'est ni paire ni impaire.

**Étape 3 — Vérifier par le calcul.**
$f(2) = \dfrac{1}{2 - 1} = 1$ et $f(-2) = \dfrac{1}{-2 - 1} = -\dfrac{1}{3}$. Ainsi $f(-2) \neq f(2)$ et $f(-2) \neq -f(2)$ : la conclusion est confirmée.

> **Conclusion.** La fonction $f$ n'est ni paire ni impaire : la réponse est « ni paire ni impaire ».`,
    r`**Étape 1 — Justifier la parité et réduire le domaine.**
Pour tout réel $x$, $f(-x) = (-x)^4 - 8(-x)^2 = x^4 - 8x^2 = f(x)$ : $f$ est paire. Les valeurs sur $]-\infty\,;\,0]$ recopient celles sur $[0\,;\,+\infty[$ ; il suffit donc d'étudier $f$ sur $[0\,;\,+\infty[$.

**Étape 2 — Dériver et étudier le signe sur $[0\,;\,+\infty[$.**
$$f'(x) = 4x^3 - 16x = 4x(x^2 - 4) = 4x(x - 2)(x + 2).$$
Sur $[0\,;\,+\infty[$, $4x \ge 0$ et $x + 2 > 0$ : $f'(x)$ a le signe de $x - 2$. Il est négatif sur $]0\,;\,2[$, nul en $2$, positif sur $]2\,;\,+\infty[$.

**Étape 3 — Variations et minimum.**
$f$ est décroissante sur $[0\,;\,2]$, croissante sur $[2\,;\,+\infty[$, et $f(2) = 16 - 32 = -16$. Par parité, les variations s'inversent sur $]-\infty\,;\,0]$ : $f$ décroît sur $]-\infty\,;\,-2]$ et croît sur $[-2\,;\,0]$, avec $f(-2) = f(2) = -16$. Le minimum sur $\mathbb{R}$ vaut donc $-16$, atteint en $2$ et en $-2$.

> **Conclusion.** Le minimum de $f$ sur $\mathbb{R}$ est $\boxed{-16}$.`,
    r`**Étape 1 — Se ramener à un réel positif.**
Soit $x \le 0$ un réel. Alors $-x \ge 0$, donc on peut appliquer la formule donnée à $-x$ :
$$f(-x) = (-x)^2 - 4(-x) = x^2 + 4x.$$

**Étape 2 — Utiliser l'imparité.**
Comme $f$ est impaire, $f(x) = -f(-x)$. Ainsi, pour tout $x \le 0$ :
$$f(x) = -(x^2 + 4x) = -x^2 - 4x.$$

**Étape 3 — Vérifier.**
En $x = 0$, les deux formules donnent $f(0) = 0$, ce qui est cohérent avec l'imparité d'une fonction définie en $0$. Pour $x = -2$ : $f(-2) = -4 + 8 = 4$ et $f(2) = 4 - 8 = -4$, donc bien $f(-2) = -f(2)$.

> **Conclusion.** Pour tout réel $x \le 0$, on a $f(x) = \boxed{-x^2 - 4x}$.`,
    r`**Étape 1 — Rappeler la règle pour une fonction impaire.**
Si $f$ est impaire, $f(-x) = -f(x)$ pour tout réel $x$. Sur la partie négative du domaine, les variations se conservent (contrairement au cas d'une fonction paire) et les extremums changent de signe.

**Étape 2 — Traduire la croissance sur $[0\,;\,2]$.**
Soient $a < b$ dans $[-2\,;\,0]$. Alors $0 \le -b < -a \le 2$ ; comme $f$ croît sur $[0\,;\,2]$, $f(-b) \le f(-a)$, soit $-f(b) \le -f(a)$, donc $f(a) \le f(b)$. Ainsi $f$ est croissante sur $[-2\,;\,0]$.

**Étape 3 — Traduire la décroissance sur $[2\,;\,+\infty[$.**
Soient $a < b \le -2$. Alors $2 \le -b < -a$ ; comme $f$ décroît sur $[2\,;\,+\infty[$, $f(-b) \ge f(-a)$, soit $-f(b) \ge -f(a)$, donc $f(a) \ge f(b)$ : $f$ est décroissante sur $]-\infty\,;\,-2]$.

**Étape 4 — Éliminer les autres propositions.**
A est vraie ; B, qui échange les deux intervalles, est fausse. C et D sont fausses : sur $[0\,;\,+\infty[$, $f$ croît puis décroît à partir de $2$, elle n'est pas monotone sur $\mathbb{R}$.

> **Conclusion.** La bonne réponse est la proposition A : « $f$ est décroissante sur $]-\infty\,;\,-2]$ et croissante sur $[-2\,;\,0]$. ».`,
    r`**Étape 1 — Vérifier la parité.**
Pour tout $x \neq 0$, $g(-x) = 2(-x) + \dfrac{8}{-x} = -2x - \dfrac{8}{x} = -g(x)$ : $g$ est impaire. Il suffit donc d'étudier $g$ sur $]0\,;\,+\infty[$.

**Étape 2 — Dériver et étudier le signe sur $]0\,;\,+\infty[$.**
$$g'(x) = 2 - \frac{8}{x^2} = \frac{2x^2 - 8}{x^2} = \frac{2(x - 2)(x + 2)}{x^2}.$$
Sur $]0\,;\,+\infty[$, $x^2 > 0$ et $x + 2 > 0$ : $g'(x)$ a le signe de $x - 2$. Donc $g$ est décroissante sur $]0\,;\,2]$ et croissante sur $[2\,;\,+\infty[$.

**Étape 3 — Extremum sur $]0\,;\,+\infty[$.**
$g$ admet un minimum en $x = 2$, égal à $g(2) = 4 + 4 = 8$.

**Étape 4 — Passer aux réels négatifs par imparité.**
Pour une fonction impaire, un minimum de valeur $M$ en $a > 0$ correspond à un maximum de valeur $-M$ en $-a < 0$. Le maximum de $g$ sur $]-\infty\,;\,0[$ vaut donc $-8$, atteint en $x = -2$ (en effet $g(-2) = -4 - 4 = -8$).

> **Conclusion.** Le maximum de $g$ sur $]-\infty\,;\,0[$ vaut $\boxed{-8}$.`,
    r`**Étape 1 — Exploiter la parité.**
$f_a(-x) = (-x)^4 - 2a(-x)^2 + 1 = x^4 - 2ax^2 + 1 = f_a(x)$ : $f_a$ est paire. Les valeurs sur $]-\infty\,;\,0]$ recopient celles sur $[0\,;\,+\infty[$ : le minimum sur $\mathbb{R}$ est donc le minimum sur $[0\,;\,+\infty[$.

**Étape 2 — Dériver sur $[0\,;\,+\infty[$.**
$$f_a'(x) = 4x^3 - 4ax = 4x(x^2 - a) = 4x(x - \sqrt{a})(x + \sqrt{a}).$$
Sur $[0\,;\,+\infty[$, $4x \ge 0$ et $x + \sqrt{a} > 0$ : $f_a'(x)$ a le signe de $x - \sqrt{a}$.

**Étape 3 — Dresser les variations.**
$f_a$ est décroissante sur $[0\,;\,\sqrt{a}]$, croissante sur $[\sqrt{a}\,;\,+\infty[$ : le minimum est atteint en $\sqrt{a}$ et vaut
$$f_a(\sqrt{a}) = (\sqrt{a})^4 - 2a(\sqrt{a})^2 + 1 = a^2 - 2a^2 + 1 = 1 - a^2.$$

**Étape 4 — Résoudre l'équation.**
On veut $1 - a^2 = -3$, soit $a^2 = 4$. Comme $a > 0$, la seule solution est $a = 2$. Vérification : $f_2(\sqrt{2}) = 4 - 8 + 1 = -3$.

> **Conclusion.** La valeur cherchée est $\boxed{2}$.`,
    r`**Étape 1 — Utiliser la parité pour les variations.**
$f$ est paire : les variations s'inversent de part et d'autre de $0$. Sur $[0\,;\,4]$, $f$ croît sur $[0\,;\,2]$ puis décroît sur $[2\,;\,4]$ ; donc $f$ décroît sur $[-2\,;\,0]$ et croît sur $[-4\,;\,-2]$. La proposition A est vraie.

**Étape 2 — Déterminer le maximum.**
Sur $[0\,;\,4]$, $f$ croît de $f(0) = -1$ jusqu'à $f(2) = 3$, puis décroît jusqu'à $f(4) = 0$ : le maximum sur $[0\,;\,4]$ est $3$, atteint en $2$. Par parité, $f(-2) = f(2) = 3$ et les valeurs sur $[-4\,;\,0]$ recopient celles sur $[0\,;\,4]$. Le maximum sur $[-4\,;\,4]$ est donc $3$, atteint en $2$ et en $-2$ : B est vraie.

**Étape 3 — Déterminer le minimum et écarter C.**
Sur $[2\,;\,4]$, $f$ décroît de $3$ à $0$, donc $f(x) \ge 0$ ; sur $[0\,;\,2]$, $f$ croît à partir de $f(0) = -1$. Le minimum sur $[0\,;\,4]$ est donc $-1$, atteint uniquement en $0$ (stricte monotonie). Par parité, le minimum sur $[-4\,;\,4]$ est $-1$, atteint uniquement en $0$. C est fausse et D est vraie.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $f$ est croissante sur $[-4\,;\,-2]$ et décroissante sur $[-2\,;\,0]$. », la proposition B : « Le maximum de $f$ sur $[-4\,;\,4]$ est $3$, atteint en $x = 2$ et en $x = -2$. » et la proposition D : « Le minimum de $f$ sur $[-4\,;\,4]$ est $-1$, atteint en $x = 0$. ».`,
    r`**Étape 1 — Vérifier la parité et réduire le domaine.**
Pour tout réel $x$, $f(-x) = (-x)\lvert -x\rvert - 3(-x) = -x\lvert x\rvert + 3x = -f(x)$ : $f$ est impaire. Il suffit d'étudier $f$ sur $[0\,;\,+\infty[$ puis de compléter.

**Étape 2 — Étudier sur $[0\,;\,+\infty[$.**
Pour $x \ge 0$, $f(x) = x^2 - 3x$ et $f'(x) = 2x - 3$, qui s'annule en $\dfrac{3}{2}$ en changeant de signe de $-$ en $+$. $f$ admet un minimum local en $\dfrac{3}{2}$, de valeur
$$f\left(\frac{3}{2}\right) = \frac{9}{4} - \frac{9}{2} = -\frac{9}{4}.$$
Sur $[0\,;\,+\infty[$, $f$ tend vers $+\infty$ : elle n'a pas de maximum local.

**Étape 3 — Compléter par imparité.**
Par imparité, un minimum local de valeur $M$ en $a > 0$ donne un maximum local de valeur $-M$ en $-a < 0$. Le minimum local $-\dfrac{9}{4}$ en $\dfrac{3}{2}$ donne donc un maximum local $\dfrac{9}{4}$ en $-\dfrac{3}{2}$.

**Étape 4 — Vérifier directement.**
Pour $x \le 0$, $f(x) = -x^2 - 3x = -\left(x + \frac{3}{2}\right)^2 + \frac{9}{4}$ : le maximum vaut bien $\dfrac{9}{4} = 2.25$ en $x = -\dfrac{3}{2}$.

> **Conclusion.** Le maximum local de $f$ sur $\mathbb{R}$ vaut $\boxed{2.25}$.`,
    r`**Étape 1 — Dériver la relation de parité.**
La parité de $f$ s'écrit $f(-x) = f(x)$ pour tout réel $x$. En dérivant par rapport à $x$, le membre de gauche donne $-f'(-x)$ et le membre de droite donne $f'(x)$. Ainsi $-f'(-x) = f'(x)$, soit $f'(-x) = -f'(x)$ : la fonction $f'$ est impaire.

**Étape 2 — Exprimer $f'(x)$ pour $x < 0$.**
Soit $x < 0$. Alors $-x > 0$, donc la formule donnée s'applique à $-x$ :
$$f'(-x) = (-x)^2 - 2(-x) = x^2 + 2x.$$
Comme $f'$ est impaire, $f'(x) = -f'(-x) = -(x^2 + 2x) = -x^2 - 2x$.

**Étape 3 — Vérifier sur un exemple.**
La fonction $f(x) = \dfrac{\lvert x\rvert^3}{3} - x^2$ est paire et dérivable sur $\mathbb{R}$. Pour $x > 0$, $f'(x) = x^2 - 2x$ ; pour $x < 0$, $f(x) = -\dfrac{x^3}{3} - x^2$, donc $f'(x) = -x^2 - 2x$, ce qui confirme le résultat.

> **Conclusion.** Pour tout réel $x < 0$, on a $f'(x) = \boxed{-x^2 - 2x}$.`,
    r`**Étape 1 — Exploiter la parité de $f$.**
$f(-x) = (-x)^3 - 12(-x) = -x^3 + 12x = -f(x)$ : $f$ est impaire. On étudie $f$ sur $[0\,;\,+\infty[$.

**Étape 2 — Étudier $f$ sur $[0\,;\,+\infty[$.**
$f'(x) = 3x^2 - 12 = 3(x - 2)(x + 2)$ a le signe de $x - 2$ sur $[0\,;\,+\infty[$. $f$ décroît sur $[0\,;\,2]$, croît sur $[2\,;\,+\infty[$, avec $f(0) = 0$ et $f(2) = 8 - 24 = -16$.

**Étape 3 — Compléter le tableau par imparité.**
Les variations se conservent : $f$ croît sur $]-\infty\,;\,-2]$, décroît sur $[-2\,;\,2]$, croît sur $[2\,;\,+\infty[$. Le minimum local $-16$ en $2$ correspond au maximum local $16$ en $-2$.

**Étape 4 — Discuter le nombre de solutions de $f(x) = m$.**
D'après ce tableau : si $m < -16$ ou $m > 16$, une seule solution ; si $m = 16$ ou $m = -16$, deux solutions ; si $-16 < m < 16$, exactement trois solutions distinctes, une dans chacun des intervalles $]-\infty\,;\,-2[$, $]-2\,;\,2[$ et $]2\,;\,+\infty[$.

**Étape 5 — Compter les entiers.**
Les entiers cherchés vérifient $-15 \le m \le 15$, soit $15 - (-15) + 1 = 31$ entiers.

> **Conclusion.** Il y a $\boxed{31}$ entiers relatifs $m$ qui conviennent.`,
    r`**Étape 1 — Étudier la parité de $g$.**
Pour tout réel $x$ :
$$g(-x) = f(-x) + f(-(-x)) = f(-x) + f(x) = g(x).$$
La fonction $g$ est donc paire : A est vraie.

**Étape 2 — Étudier la parité de $h$.**
De même, $h(-x) = f(-x) - f(-(-x)) = f(-x) - f(x) = -\bigl(f(x) - f(-x)\bigr) = -h(x)$. La fonction $h$ est donc impaire : B est vraie.

**Étape 3 — Réfuter C par un contre-exemple.**
Prenons $f(x) = x^2 + x$. Alors $f(1) = 2$ et $f(-1) = 0$. Comme $f(-1) \neq f(1)$, $f$ n'est pas paire ; comme $f(-1) \neq -f(1)$, $f$ n'est pas impaire. C est fausse.

**Étape 4 — Vérifier D.**
Si $f$ est paire, alors $f(-x) = f(x)$ pour tout réel $x$, donc $h(x) = f(x) - f(-x) = 0$ pour tout $x$ : $h$ est la fonction nulle. D est vraie.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $g$ est paire. », la proposition B : « $h$ est impaire. » et la proposition D : « Si $f$ est paire, alors $h$ est la fonction nulle. ».`,
    r`**Étape 1 — Exploiter la parité.**
Pour tout réel $x$, $f(-x) = -x^3 + 27x = -f(x)$ : $f$ est impaire. On étudie $f$ sur $[0\,;\,+\infty[$ puis on complète.

**Étape 2 — Étudier $f$ sur $[0\,;\,+\infty[$.**
$$f'(x) = 3x^2 - 27 = 3(x - 3)(x + 3).$$
Sur $[0\,;\,+\infty[$, $f'(x) = 3(x - 3)(x + 3)$ a le signe de $x - 3$. $f$ décroît sur $[0\,;\,3]$, croît sur $[3\,;\,+\infty[$, et $f(3) = 27 - 81 = -54$ est un minimum local en $3$.

**Étape 3 — Compléter par imparité sur $]-\infty\,;\,0]$.**
Les variations se conservent : $f$ croît sur $]-\infty\,;\,-3]$ et décroît sur $[-3\,;\,0]$. Le minimum local $-54$ en $3$ devient un maximum local $54$ en $-3$ : $f(-3) = -f(3) = 54$.

**Étape 4 — Conclure et éliminer les distracteurs.**
Au total, $f$ croît sur $]-\infty\,;\,-3]$, décroît sur $[-3\,;\,3]$, croît sur $[3\,;\,+\infty[$ : A et D sont fausses. Le maximum local $54$ est atteint en $-3$, pas en $3$ : B est fausse. C est vraie.

> **Conclusion.** La bonne réponse est la proposition C : « $f$ est décroissante sur $[-3\,;\,3]$ et $f(-3) = 54$. ».`,
    r`**Étape 1 — Exploiter la parité de $f$ et de $f'$.**
$f$ est impaire : $f(-x) = -f(x)$ pour tout réel $x$. En dérivant, $-f'(-x) = -f'(x)$, soit $f'(-x) = f'(x)$ : $f'$ est paire. Ainsi, pour tout $x < 0$,
$$f'(x) = f'(-x) = (-x)^2 - 4(-x) + 3 = x^2 + 4x + 3.$$

**Étape 2 — Étudier le signe de $f'$ sur $]-\infty\,;\,0[$.**
Or $x^2 + 4x + 3 = (x + 1)(x + 3)$ : sur $]-\infty\,;\,0[$, $f'$ est positif sur $]-\infty\,;\,-3[$, négatif sur $]-3\,;\,-1[$, positif sur $]-1\,;\,0[$. $f$ croît sur $]-\infty\,;\,-3]$, décroît sur $[-3\,;\,-1]$, croît sur $[-1\,;\,0[$.

**Étape 3 — Identifier et calculer le minimum local.**
Le seul changement de signe de $-$ en $+$ se produit en $x = -1$ : $f$ admet un minimum local en $-1$ (et un maximum local en $-3$). Par imparité, $f(-1) = -f(1) = -2$.

**Étape 4 — Vérifier par la partie positive.**
Sur $[0\,;\,+\infty[$, $f'(x) = (x - 1)(x - 3)$ change de signe de $+$ en $-$ en $x = 1$ : $f$ admet un maximum local $f(1) = 2$ en $1$, qui correspond bien au minimum local $-2$ en $-1$.

> **Conclusion.** Le minimum local de $f$ sur $]-\infty\,;\,0[$ vaut $\boxed{-2}$.`,
  ],
  "1re-etude-fonctions-p9-s0": [
    r`**Étape 1 — Calculer la dérivée.**
Pour $f(x)=x^5$, on a $f'(x)=5x^4$ pour tout réel $x$. Comme $x^4\ge 0$, on a $f'(x)\ge 0$ sur $\mathbb{R}$, et $f'(x)=0$ seulement en $x=0$.

**Étape 2 — Appliquer la règle de stricte croissance.**
La dérivée est positive ou nulle sur $\mathbb{R}$ et ne s'annule qu'en un point isolé, $x=0$. Le théorème du cours permet alors de conclure que $f$ est strictement croissante sur $\mathbb{R}$, bien que $f'(0)=0$.

**Étape 3 — Éliminer les autres propositions.**
A est fausse : $f'\ge 0$ suffit pour la croissance, la condition $f'>0$ partout n'est pas nécessaire. B est fausse : l'annulation isolée de $f'$ en $0$ n'empêche pas la stricte croissance. D est fausse : $f'$ reste positive de part et d'autre de $0$, elle ne change pas de signe, donc il n'y a pas d'extremum en $0$. Seule C est vraie.

> **Conclusion.** La bonne réponse est la proposition C : « $f$ est strictement croissante sur $\mathbb{R}$ bien que $f'(0)=0$. ».`,
    r`**Étape 1 — Interpréter $f'(a)=0$.**
L'égalité $f'(a)=0$ signifie que la tangente à la courbe en $a$ est horizontale. Cela ne renseigne pas sur le signe de $f'$ avant et après $a$, donc ne permet pas de conclure à un extremum.

**Étape 2 — Donner un contre-exemple.**
Prenons $f(x)=x^3$ sur $\mathbb{R}$. Alors $f'(x)=3x^2$ et $f'(0)=0$. Pourtant $f'(x)>0$ pour $x>0$ comme pour $x<0$ : la dérivée ne change pas de signe. La fonction $f$ est strictement croissante sur $\mathbb{R}$ et n'admet aucun extremum en $0$.

**Étape 3 — Énoncer la condition correcte.**
Pour qu'il y ait un extremum local en $a$, il faut que $f'$ change de signe en $a$ : de positif à négatif pour un maximum, de négatif à positif pour un minimum. Un extremum peut aussi être atteint en un point où $f$ n'est pas dérivable, comme $\lvert x \rvert$ en $0$.

> **Conclusion.** La réponse est « non » : $f'(a)=0$ n'entraîne pas nécessairement un extremum en $a$.`,
    r`**Étape 1 — Exploiter le signe de la dérivée.**
Sur l'intervalle $[-2\,;\,5]$, la fonction $f$ est dérivable et $f'(x)>0$ pour tout $x\in\,]-2\,;\,5[$. La fonction $f$ est donc strictement croissante sur $[-2\,;\,5]$.

**Étape 2 — Localiser le maximum.**
Puisque $f$ est strictement croissante sur $[-2\,;\,5]$, pour tout $x<5$ on a $f(x)<f(5)$. La valeur maximale est donc $f(5)$, atteinte à la borne $x=5$. Le point $x=5$ est une borne de l'intervalle : la dérivée n'a pas à s'y annuler, et elle ne s'annule d'ailleurs nulle part à l'intérieur.

**Étape 3 — Éliminer les autres propositions.**
A est fausse : il n'existe aucun point intérieur où $f'(x)=0$, puisque $f'>0$ partout sur $]-2\,;\,5[$. C est fausse : $x=-2$ est la borne inférieure, $f(-2)$ est le minimum et non le maximum. D est fausse : une fonction dérivable est continue, et une fonction continue sur un segment y est bornée et atteint ses bornes. Seule B est exacte.

> **Conclusion.** La bonne réponse est la proposition B : « En la borne $x=5$, où la dérivée ne s'annule pas nécessairement. ».`,
    r`**Étape 1 — Rappeler les contraintes de domaine.**
Avant de dériver, il faut vérifier que la fonction est définie et dérivable : un dénominateur doit être non nul, une expression sous une racine carrée doit être positive (et strictement positive pour la dérivée de $\sqrt{u}$).

**Étape 2 — Étudier les fonctions A, B et D.**
A : le dénominateur $x-2$ doit être non nul, donc $x\neq 2$ et le domaine est $\mathbb{R}\setminus\{2\}$. B : il faut $3x-6\ge 0$, soit $x\ge 2$ ; la fonction est dérivable sur $]2\,;\,+\infty[$. D : il faut $x-1>0$, donc $x>1$ ; le domaine est $]1\,;\,+\infty[$. Ces trois fonctions nécessitent bien une restriction de $\mathbb{R}$.

**Étape 3 — Étudier la fonction C.**
C : $f(x)=x^3-2x$ est une fonction polynôme, définie et dérivable sur $\mathbb{R}$ tout entier. Aucune restriction n'est nécessaire.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $f(x)=\dfrac{x+1}{x-2}$ », la proposition B : « $f(x)=\sqrt{3x-6}$ » et la proposition D : « $f(x)=\dfrac{1}{\sqrt{x-1}}$ ».`,
    r`**Étape 1 — Calculer le taux d'accroissement en $2$.**
Pour $h\neq 0$, on a $\dfrac{f(2+h)-f(2)}{h}=\dfrac{\lvert 2+h-2 \rvert-\lvert 2-2 \rvert}{h}=\dfrac{\lvert h \rvert}{h}$. Si $h>0$, ce quotient vaut $1$ ; si $h<0$, il vaut $-1$.

**Étape 2 — Conclure sur la dérivabilité.**
La limite du taux d'accroissement quand $h$ tend vers $0$ à droite vaut $1$, tandis qu'à gauche elle vaut $-1$. Ces deux limites sont différentes : la fonction $f$ n'est donc pas dérivable en $2$.

**Étape 3 — Justifier le minimum.**
Pour tout réel $x$, $\lvert x-2 \rvert\ge 0$, et $f(2)=0$. La fonction admet bien un minimum en $x=2$, atteint en un point où elle n'est pas dérivable : un extremum n'oblige pas la fonction à être dérivable en ce point.

> **Conclusion.** La réponse est « non » : $f$ admet un minimum en $2$ mais n'est pas dérivable en ce point.`,
    r`**Étape 1 — Chercher les points critiques.**
On dérive $f(x)=x^2-6x+5$ : $f'(x)=2x-6$. On résout $f'(x)=0$, soit $2x-6=0$, ce qui donne $x=3$. Ce point appartient bien à l'intervalle $[0\,;\,5]$.

**Étape 2 — Étudier le signe de la dérivée.**
On factorise $f'(x)=2(x-3)$. Donc $f'(x)<0$ pour $x<3$ et $f'(x)>0$ pour $x>3$. La fonction $f$ est décroissante sur $[0\,;\,3]$ puis croissante sur $[3\,;\,5]$ : elle atteint son minimum en $x=3$.

**Étape 3 — Calculer la valeur minimale.**
On remplace $x$ par $3$ : $f(3)=3^2-6\times 3+5=9-18+5=-4$. Aux bornes, $f(0)=5$ et $f(5)=25-30+5=0$, qui sont supérieurs à $-4$. La valeur minimale est donc $-4$.

> **Conclusion.** La valeur minimale de $f$ sur $[0\,;\,5]$ est $\boxed{-4}$.`,
    r`**Étape 1 — Justifier la décroissance sur chaque intervalle.**
Pour $x\neq 1$, on a $f'(x)=-\dfrac{1}{(x-1)^2}$. Comme $(x-1)^2>0$, on a $f'(x)<0$ sur $]-\infty\,;\,1[$ et sur $]1\,;\,+\infty[$. La fonction $f$ est donc décroissante séparément sur chacun de ces deux intervalles.

**Étape 2 — Prendre deux valeurs de part et d'autre de la valeur interdite.**
Choisissons $x_1=0$ et $x_2=2$, qui appartiennent à $\mathbb{R}\setminus\{1\}$ et vérifient $0<2$. On a $f(0)=\dfrac{1}{-1}=-1$ et $f(2)=\dfrac{1}{1}=1$, donc $f(0)<f(2)$. Si $f$ était décroissante sur $\mathbb{R}\setminus\{1\}$, on aurait au contraire $f(0)\ge f(2)$. C'est faux.

**Étape 3 — Interpréter graphiquement.**
La valeur interdite $x=1$ sépare deux branches de l'hyperbole. On ne peut pas passer d'une branche à l'autre avec une seule flèche : il faut une double barre en $1$ et deux flèches décroissantes distinctes.

> **Conclusion.** La réponse est « non » : $f$ est décroissante sur chaque intervalle séparément, mais pas sur leur réunion $\mathbb{R}\setminus\{1\}$.`,
    r`**Étape 1 — Étudier le premier intervalle $]-\infty\,;\,0]$.**
La fonction $f$ est continue et strictement croissante sur $]-\infty\,;\,0]$, avec $\lim\limits_{x\to-\infty}f(x)=-\infty$ et $f(0)=4$. Comme $-\infty<1<4$, le théorème des valeurs intermédiaires, complété par la stricte monotonie, donne une unique solution de $f(x)=1$ sur $]-\infty\,;\,0[$.

**Étape 2 — Étudier l'intervalle $[0\,;\,3]$.**
La fonction $f$ est continue et strictement décroissante sur $[0\,;\,3]$, avec $f(0)=4$ et $f(3)=-2$. Comme $-2<1<4$, l'équation $f(x)=1$ admet une unique solution sur $]0\,;\,3[$.

**Étape 3 — Étudier l'intervalle $[3\,;\,+\infty[$.**
La fonction $f$ est continue et strictement croissante sur $[3\,;\,+\infty[$, avec $f(3)=-2$ et $\lim\limits_{x\to+\infty}f(x)=+\infty$. Comme $-2<1$, l'équation $f(x)=1$ admet une unique solution sur $]3\,;\,+\infty[$.

**Étape 4 — Additionner les solutions.**
Les valeurs $f(0)=4$ et $f(3)=-2$ sont différentes de $1$, donc les trois solutions trouvées sont distinctes et situées dans trois intervalles disjoints. L'équation admet donc $1+1+1=3$ solutions dans $\mathbb{R}$.

> **Conclusion.** L'équation $f(x)=1$ admet $\boxed{3}$ solutions dans $\mathbb{R}$.`,
    r`**Étape 1 — Vérifier les hypothèses du théorème.**
La fonction $f$ est continue sur $[0\,;\,4]$. De plus, $f(0)=-1$ et $f(4)=3$, donc le nombre $1$ est compris entre $f(0)$ et $f(4)$. Le théorème des valeurs intermédiaires garantit l'existence d'au moins une solution à l'équation $f(x)=1$ dans $[0\,;\,4]$.

**Étape 2 — Utiliser la stricte monotonie.**
La fonction $f$ est strictement croissante sur $[0\,;\,4]$ : si $x_1<x_2$, alors $f(x_1)<f(x_2)$. Deux réels distincts ne peuvent donc pas avoir la même image $1$. L'équation $f(x)=1$ admet au plus une solution. Avec l'existence, on obtient l'unicité.

**Étape 3 — Éliminer les autres propositions.**
B est fausse : la stricte monotonie interdit d'avoir deux solutions. C est fausse : le TVI donne directement l'existence, sans condition supplémentaire. D est fausse : la continuité suffit pour appliquer le TVI, la dérivabilité n'est pas nécessaire. Seule A est exacte.

> **Conclusion.** La bonne réponse est la proposition A : « L'équation $f(x)=1$ admet une unique solution dans $[0\,;\,4]$. ».`,
    r`**Étape 1 — Identifier $u$, $v$ et leurs dérivées.**
On pose $u(x)=x^2+1$ et $v(x)=x-1$. Alors $u'(x)=2x$ et $v'(x)=1$. Sur $]1\,;\,+\infty[$, on a $v(x)\neq 0$, donc $f=\dfrac{u}{v}$ est dérivable et
$$ f'(x)=\dfrac{u'(x)v(x)-u(x)v'(x)}{v(x)^2}. $$

**Étape 2 — Développer et réduire le numérateur.**
Le numérateur vaut
$$ 2x(x-1)-(x^2+1)=2x^2-2x-x^2-1=x^2-2x-1. $$
Le dénominateur est $(x-1)^2$. Ainsi, pour tout $x>1$,
$$ f'(x)=\dfrac{x^2-2x-1}{(x-1)^2}. $$

**Étape 3 — Interpréter le résultat.**
Le dénominateur $(x-1)^2$ est strictement positif sur $]1\,;\,+\infty[$. Le signe de $f'(x)$ est donc celui du seul numérateur $x^2-2x-1$ : il ne faut pas tenir compte du signe du dénominateur, qui est toujours positif.

> **Conclusion.** On obtient $f'(x)=\boxed{(x^2-2x-1)/(x-1)^2}$.`,
    r`**Étape 1 — Étudier le signe de chaque facteur.**
On a $f'(x)=(x-1)^2(x+2)$. Le facteur $(x-1)^2$ est positif ou nul, et il s'annule uniquement en $x=1$. Le facteur $x+2$ est négatif pour $x<-2$, nul en $x=-2$ et positif pour $x>-2$.

**Étape 2 — Repérer les changements de signe de $f'$.**
Pour $x<-2$, $f'(x)<0$ ; pour $x>-2$ et $x\neq 1$, $f'(x)>0$. En $x=-2$, $f'$ change de signe de négatif à positif : $f$ admet un minimum local en $-2$. En $x=1$, $f'$ s'annule mais reste positive de part et d'autre, car le facteur $(x-1)^2$ ne change pas de signe : il n'y a pas d'extremum en $1$.

**Étape 3 — Éliminer les autres propositions.**
A et C attribuent à tort un extremum en $x=1$. D oublie l'extremum en $x=-2$, où $f'$ change pourtant de signe. Seule B est correcte : l'extremum local est atteint seulement en $x=-2$.

> **Conclusion.** La bonne réponse est la proposition B : « Seulement en $x=-2$. ».`,
    r`**Étape 1 — Appliquer le théorème des valeurs intermédiaires.**
La fonction $f$ est continue sur $[0\,;\,5]$, avec $f(0)=-1$ et $f(5)=3$. Le nombre $1$ est compris entre $-1$ et $3$. Le théorème des valeurs intermédiaires garantit donc l'existence d'au moins une solution à l'équation $f(x)=1$ sur $[0\,;\,5]$.

**Étape 2 — Montrer qu'on ne peut pas garantir plus d'une solution.**
Sans monotonie, le théorème ne donne que l'existence : il ne permet pas de compter les solutions. De plus, la non-monotonie ne force pas la courbe à passer plusieurs fois par la valeur $1$. Par exemple, une fonction affine par morceaux passant par les points $(0\,;\,-1)$, $(1\,;\,0)$, $(2\,;\,-0{,}2)$ et $(5\,;\,3)$ est continue, non monotone, vérifie $f(0)=-1$ et $f(5)=3$, et pourtant $f(x)=1$ n'a qu'une seule solution, située dans $]2\,;\,5[$.

**Étape 3 — Conclure.**
On peut toujours garantir au moins une solution, mais on ne peut pas garantir qu'il y en ait deux. Le nombre minimal garanti est donc $1$.

> **Conclusion.** Le nombre minimal de solutions garanti est $\boxed{1}$.`,
    r`**Étape 1 — Dériver et repérer la valeur interdite.**
Pour $x\neq 3$, on a $f'(x)=-\dfrac{1}{(x-3)^2}$. Comme $(x-3)^2>0$, on a $f'(x)<0$ sur chacun des deux intervalles du domaine. La fonction est définie sur $\mathbb{R}\setminus\{3\}$ : le tableau comporte une double barre en $x=3$ et deux flèches distinctes, une sur $]-\infty\,;\,3[$ et une sur $]3\,;\,+\infty[$.

**Étape 2 — Préciser les limites de chaque côté de la barre.**
Quand $x$ tend vers $3$ par la gauche, $x-3$ est négatif et tend vers $0$, donc $\dfrac{1}{x-3}$ tend vers $-\infty$. Quand $x$ tend vers $3$ par la droite, $x-3$ est positif et tend vers $0$, donc $\dfrac{1}{x-3}$ tend vers $+\infty$. Les deux flèches sont donc décroissantes et ne se raccordent pas : celle de gauche descend vers $-\infty$, celle de droite descend depuis $+\infty$.

**Étape 3 — Éliminer les autres propositions.**
A est fausse : une flèche unique traverserait la valeur interdite et ferait comme si $f$ était définie en $3$. B est fausse : $f'<0$, donc les flèches ne sont pas croissantes. C est fausse : la flèche de droite est également décroissante. Seule D décrit correctement le tableau.

> **Conclusion.** La bonne réponse est la proposition D : « Une flèche décroissante sur $]-\infty\,;\,3[$ puis une flèche décroissante sur $]3\,;\,+\infty[$, séparées par une double barre en $3$, avec $-\infty$ à gauche de la barre et $+\infty$ à droite. ».`,
    r`**Étape 1 — Multiplier par $x>0$.**
Pour $x>0$, multiplier les deux membres de l'inégalité par $x$ conserve son sens :
$$ x+\dfrac{2}{x}\le 3 \iff x^2+2\le 3x \iff x^2-3x+2\le 0. $$
La proposition A est donc vraie. De plus, $x^2-3x+2=(x-1)(x-2)$, donc la proposition D est vraie aussi.

**Étape 2 — Étudier le cas $x<0$.**
Si $x<0$, multiplier par $x$ renverse l'inégalité :
$$ x+\dfrac{2}{x}\le 3 \iff x^2+2\ge 3x \iff x^2-3x+2\ge 0. $$
La proposition B, qui annonce l'inégalité $\le 0$, est donc fausse.

**Étape 3 — Réfuter C et conclure.**
C est fausse : le sens de la multiplication par $x$ dépend justement du signe de $x$, il faut donc traiter séparément $x>0$ et $x<0$. Les seules propositions vraies sont A et D.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Pour tout réel $x>0$, elle équivaut à $x^2-3x+2\le 0$. » et la proposition D : « Pour tout réel $x>0$, elle équivaut à $(x-1)(x-2)\le 0$. ».`,
    r`**Étape 1 — Calculer et factoriser la dérivée.**
On développe d'abord $V(x)=x(144-48x+4x^2)=4x^3-48x^2+144x$. Alors
$$ V'(x)=12x^2-96x+144=12(x^2-8x+12)=12(x-2)(x-6). $$
On retrouve bien les deux annulations $x=2$ et $x=6$.

**Étape 2 — Étudier le signe sur l'intervalle $]0\,;\,6[$.**
Sur $]0\,;\,6[$, le facteur $x-6$ est strictement négatif. Le signe de $V'(x)=12(x-2)(x-6)$ est donc l'opposé de celui de $x-2$ : $V'(x)>0$ pour $x<2$ et $V'(x)<0$ pour $x>2$. La fonction $V$ est croissante sur $]0\,;\,2]$ puis décroissante sur $[2\,;\,6[$ : le maximum est atteint en $x=2$.

**Étape 3 — Écarter le point critique hors intervalle.**
La valeur $x=6$ est exclue, car $x\in\,]0\,;\,6[$ ; elle correspond de toute façon à une plaque repliée de volume nul. La valeur $x=2$ est bien dans l'intervalle et donne $V(2)=2(12-4)^2=2\times 64=128$ cm³. La question demande la valeur de $x$, et non le volume maximal.

> **Conclusion.** Le volume est maximal pour $\boxed{2}$ cm.`,
    r`**Étape 1 — Dériver et dresser les variations.**
On a $f'(x)=3x^2-3=3(x-1)(x+1)$. La dérivée s'annule en $-1$ et $1$. Elle est positive sur $]-\infty\,;\,-1[$, négative sur $]-1\,;\,1[$ et positive sur $]1\,;\,+\infty[$. Sur $[-2\,;\,2]$, la fonction $f$ est donc croissante sur $[-2\,;\,-1]$, décroissante sur $[-1\,;\,1]$ et croissante sur $[1\,;\,2]$.

**Étape 2 — Calculer les valeurs aux bornes et aux extremums.**
On obtient :
$$ f(-2)=-8+6+1=-1, \qquad f(-1)=-1+3+1=3, $$
$$ f(1)=1-3+1=-1, \qquad f(2)=8-6+1=3. $$

**Étape 3 — Compter les solutions sur chaque intervalle de monotonie.**
Sur $[-2\,;\,-1]$, $f$ est continue et strictement croissante de $-1$ à $3$ : l'équation $f(x)=0$ admet une unique solution dans $]-2\,;\,-1[$. Sur $[-1\,;\,1]$, $f$ décroît strictement de $3$ à $-1$ : une unique solution dans $]-1\,;\,1[$. Sur $[1\,;\,2]$, $f$ croît strictement de $-1$ à $3$ : une unique solution dans $]1\,;\,2[$. Les valeurs en $-1$ et en $1$ ne sont pas nulles, donc ces trois solutions sont distinctes.

> **Conclusion.** L'équation $f(x)=0$ admet $\boxed{3}$ solutions dans $[-2\,;\,2]$.`,
    r`**Étape 1 — Valider la proposition A.**
Si $f$ est continue sur $[a\,;\,b]$, le théorème des valeurs intermédiaires donne l'existence d'une solution à $f(x)=k$ dès que $k$ est compris entre $f(a)$ et $f(b)$. Si de plus $f$ est strictement monotone, deux réels distincts ont des images distinctes, donc la solution est unique. A est vraie.

**Étape 2 — Réfuter la proposition B.**
La condition $f(a)f(b)<0$ et la continuité donnent l'existence d'au moins une solution à $f(x)=0$, mais pas l'unicité. Par exemple, $f(x)=x^3-x$ est continue sur $[-2\,;\,2]$, avec $f(-2)=-6$ et $f(2)=6$, donc $f(-2)f(2)<0$ ; pourtant $f(x)=0$ a trois solutions : $-1$, $0$ et $1$. B est fausse.

**Étape 3 — Valider C et D.**
C est vraie : le TVI exige la continuité sur $[a\,;\,b]$ ; sans cette hypothèse, le théorème ne permet pas de conclure, même si une solution peut exister par ailleurs. D est vraie : toute fonction dérivable sur $[a\,;\,b]$ est continue sur $[a\,;\,b]$, donc les hypothèses du TVI sont satisfaites. Les propositions vraies sont A, C et D.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Si $f$ est continue et strictement monotone sur $[a\,;\,b]$, et si $k$ est compris entre $f(a)$ et $f(b)$, alors l'équation $f(x)=k$ admet une unique solution sur $[a\,;\,b]$. », la proposition C : « Si $f$ n'est pas continue sur $[a\,;\,b]$, le théorème des valeurs intermédiaires ne permet pas de conclure à l'existence d'une solution de $f(x)=k$. » et la proposition D : « Si $f$ est dérivable sur $[a\,;\,b]$, alors $f$ est continue sur $[a\,;\,b]$ et le théorème des valeurs intermédiaires s'applique. ».`,
    r`**Étape 1 — Identifier $u$, $v$ et appliquer la formule du quotient.**
On pose $u(x)=x^3$ et $v(x)=x^2-1$. Alors $u'(x)=3x^2$ et $v'(x)=2x$. Sur $]1\,;\,+\infty[$, on a $v(x)>0$, donc $v(x)\neq 0$ et
$$ f'(x)=\dfrac{u'(x)v(x)-u(x)v'(x)}{v(x)^2}=\dfrac{3x^2(x^2-1)-x^3(2x)}{(x^2-1)^2}. $$

**Étape 2 — Développer et réduire le numérateur.**
Le numérateur vaut
$$ N(x)=3x^2(x^2-1)-x^3(2x)=3x^4-3x^2-2x^4=x^4-3x^2. $$
Ainsi, pour tout $x>1$,
$$ f'(x)=\dfrac{x^4-3x^2}{(x^2-1)^2}. $$

**Étape 3 — Vérifier et interpréter.**
On peut factoriser $N(x)=x^2(x^2-3)$. Sur $]1\,;\,+\infty[$, le facteur $x^2$ est strictement positif et le dénominateur $(x^2-1)^2$ aussi : le signe de $f'(x)$ est donc celui de $x^2-3$. Le numérateur réduit est bien $x^4-3x^2$.

> **Conclusion.** On obtient $N(x)=\boxed{x^4-3x^2}$.`,
    r`**Étape 1 — Dériver et factoriser.**
On a $f(x)=x+\dfrac{9}{x+1}$ sur $]-1\,;\,+\infty[$. Donc
$$ f'(x)=1-\dfrac{9}{(x+1)^2}=\dfrac{(x+1)^2-9}{(x+1)^2}. $$
En utilisant $a^2-b^2=(a-b)(a+b)$ avec $a=x+1$ et $b=3$ :
$$ f'(x)=\dfrac{(x+1-3)(x+1+3)}{(x+1)^2}=\dfrac{(x-2)(x+4)}{(x+1)^2}. $$

**Étape 2 — Étudier le signe sur $]-1\,;\,+\infty[$.**
Pour $x>-1$, on a $x+1>0$, donc $(x+1)^2>0$, et $x+4>3>0$. Le signe de $f'(x)$ est donc celui de $x-2$ : $f'(x)<0$ sur $]-1\,;\,2[$ et $f'(x)>0$ sur $]2\,;\,+\infty[$. La fonction $f$ est décroissante puis croissante : elle atteint son minimum en $x=2$. L'autre annulation $x=-4$ est hors du domaine et doit être écartée.

**Étape 3 — Calculer la valeur minimale.**
On calcule $f(2)=2+\dfrac{9}{2+1}=2+3=5$. De plus, $f(x)$ tend vers $+\infty$ quand $x$ tend vers $-1$ par la droite ou vers $+\infty$, donc $5$ est bien le minimum global. Le point optimal est $x=2$, la valeur minimale est $5$.

> **Conclusion.** La valeur minimale de $f$ sur $]-1\,;\,+\infty[$ est $\boxed{5}$.`,
    r`**Étape 1 — Multiplier par $x>0$.**
Pour $x\in\,]0\,;\,+\infty[$, on a $x>0$ : multiplier les deux membres de l'inégalité par $x$ conserve son sens. Ainsi,
$$ x+\dfrac{1}{x}\le\dfrac{5}{2} \iff x^2+1\le\dfrac{5}{2}x \iff 2x^2-5x+2\le 0, $$
la dernière équivalence provenant de la multiplication par $2>0$.

**Étape 2 — Résoudre l'inéquation du second degré.**
Le discriminant de $2x^2-5x+2$ est $\Delta=(-5)^2-4\times 2\times 2=25-16=9$, et ses racines sont
$$ x_1=\dfrac{5-3}{4}=\dfrac{1}{2} \qquad\text{et}\qquad x_2=\dfrac{5+3}{4}=2. $$
Comme le coefficient $2$ est positif, $2x^2-5x+2\le 0$ si et seulement si $x\in\left[\dfrac{1}{2}\,;\,2\right]$. Cet intervalle est bien contenu dans $]0\,;\,+\infty[$.

**Étape 3 — Compter les solutions entières.**
Les entiers appartenant à $\left[\dfrac{1}{2}\,;\,2\right]$ sont $1$ et $2$. Vérification : pour $x=1$, $1+1=2\le 2{,}5$ ; pour $x=2$, $2+\dfrac{1}{2}=2{,}5\le 2{,}5$.

> **Conclusion.** L'inéquation admet $\boxed{2}$ solutions entières dans $]0\,;\,+\infty[$.`,
  ],
  "1re-etude-fonctions-p10-s0": [
    r`**Étape 1 — Énoncer précisément le théorème des valeurs intermédiaires.**
Si $f$ est continue sur $[a\,;\,b]$, alors pour tout réel $k$ compris entre $f(a)$ et $f(b)$, il existe au moins un réel $c \in [a\,;\,b]$ tel que $f(c) = k$.

**Étape 2 — Identifier l'hypothèse indispensable.**
L'hypothèse qui permet d'appliquer le théorème est la continuité de $f$ sur $[a\,;\,b]$. La stricte monotonie n'est pas nécessaire pour l'existence (elle sert seulement à garantir l'unicité), et la parité n'a aucun rôle ici.

**Étape 3 — Écarter les distracteurs.**
- A : la dérivabilité n'est pas demandée par le TVI ; de plus elle n'est pas toujours définie aux bornes.
- C : une fonction strictement croissante peut très bien ne pas être continue, et le TVI ne l'exige pas pour l'existence.
- D : la parité de $f$ n'intervient pas dans l'énoncé du théorème.

> **Conclusion.** La bonne réponse est la proposition B : « $f$ est continue sur $[a\,;\,b]$ ».`,
    r`**Étape 1 — Vérifier l'existence d'une solution.**
Pour $f(x) = x^3 + x - 1$, on calcule
$$f(0) = -1 < 0 \qquad \text{et} \qquad f(1) = 1 + 1 - 1 = 1 > 0.$$
La fonction $f$ est continue sur $[0\,;\,1]$ et le réel $0$ est compris entre $f(0)$ et $f(1)$. D'après le théorème des valeurs intermédiaires, il existe au moins un $c \in [0\,;\,1]$ tel que $f(c) = 0$.

**Étape 2 — Utiliser la stricte monotonie.**
La fonction $f$ est strictement croissante sur $\mathbb{R}$, donc sur $[0\,;\,1]$ : deux réels distincts ne peuvent pas avoir la même image. Il ne peut donc pas exister deux solutions distinctes de $f(x) = 0$.

**Étape 3 — Conclure.**
L'équation admet au moins une solution par le TVI et au plus une par la stricte monotonie : elle admet exactement une solution dans $[0\,;\,1]$ (située en fait dans $]0\,;\,1[$ car $f(0) \neq 0$ et $f(1) \neq 0$).

> **Conclusion.** L'équation admet $\boxed{1}$ solution dans $[0\,;\,1]$.`,
    r`**Étape 1 — Vérifier la position de $5$ entre $f(1)$ et $f(4)$.**
On a $f(1) = 2$ et $f(4) = 7$. Le réel $5$ vérifie bien
$$f(1) = 2 < 5 < 7 = f(4).$$

**Étape 2 — Appliquer le théorème des valeurs intermédiaires.**
La fonction $f$ est continue sur $[1\,;\,4]$ par hypothèse. Le réel $5$ est compris entre $f(1)$ et $f(4)$, donc le TVI garantit l'existence d'au moins un réel $c \in [1\,;\,4]$ tel que $f(c) = 5$.

**Étape 3 — Conclure.**
Un tel réel $c$ existe : la réponse est affirmative. On ne peut pas en revanche affirmer l'unicité sans hypothèse supplémentaire de stricte monotonie.

> **Conclusion.** La réponse est « oui ».`,
    r`**Étape 1 — Vérifier A et B.**
- A est exactement l'énoncé du TVI : si $f$ est continue sur $[a\,;\,b]$ et si $k$ est compris entre $f(a)$ et $f(b)$, il existe $c \in [a\,;\,b]$ tel que $f(c) = k$. Vraie.
- B : si $f(a) < 0 < f(b)$, alors $0$ est compris entre $f(a)$ et $f(b)$ ; le TVI appliqué à $k = 0$ donne un $c$ tel que $f(c) = 0$. Vraie.

**Étape 2 — Vérifier C.**
Si $f$ est continue, strictement monotone et si $f(a)$ et $f(b)$ sont de signes contraires, le TVI assure l'existence d'une solution de $f(x) = 0$ dans $]a\,;\,b[$. La stricte monotonie assure l'unicité : deux solutions distinctes auraient la même image $0$, ce qui est impossible. C est vraie.

**Étape 3 — Éliminer D.**
Le TVI n'interdit pas une solution lorsque les valeurs aux bornes ont le même signe. Par exemple $f(x) = (x - 1)^2$ sur $[0\,;\,2]$ vérifie $f(0) = 1 > 0$ et $f(2) = 1 > 0$, pourtant $f(1) = 0$. D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Si $k$ est compris entre $f(a)$ et $f(b)$, alors il existe $c \in [a\,;\,b]$ tel que $f(c) = k$. », la proposition B : « Si $f(a) < 0$ et $f(b) > 0$, alors l'équation $f(x) = 0$ admet au moins une solution dans $[a\,;\,b]$. » et la proposition C : « Si $f$ est strictement monotone sur $[a\,;\,b]$ et si $f(a)$ et $f(b)$ sont de signes contraires, la solution de $f(x) = 0$ est unique dans $[a\,;\,b]$. ».`,
    r`**Étape 1 — Déterminer l'intervalle des valeurs intermédiaires.**
La fonction $f$ est continue sur $[0\,;\,3]$, avec $f(0) = -2$ et $f(3) = 5$. Le théorème des valeurs intermédiaires garantit une solution à l'équation $f(x) = k$ pour tout réel $k$ tel que
$$-2 \le k \le 5.$$

**Étape 2 — Tester chaque proposition.**
- A : $k = 6$ n'est pas compris entre $-2$ et $5$ ; rien ne garantit de solution.
- B : $k = -3 < -2$ ; rien ne garantit de solution.
- C : $k = 0$ vérifie $-2 \le 0 \le 5$ ; le TVI garantit donc au moins une solution de $f(x) = 0$ dans $[0\,;\,3]$.
- D : $k = 7 > 5$ ; rien ne garantit de solution.

**Étape 3 — Conclure.**
Seule l'équation $f(x) = 0$ a nécessairement une solution dans $[0\,;\,3]$, car $0$ est la seule valeur proposée située entre $f(0)$ et $f(3)$.

> **Conclusion.** La bonne réponse est la proposition C : « $f(x) = 0$ ».`,
    r`**Étape 1 — Étudier les variations de $f$.**
Pour $f(x) = x^3 + 2x - 5$, on a
$$f'(x) = 3x^2 + 2.$$
Or $3x^2 \ge 0$ pour tout réel $x$, donc $f'(x) \ge 2 > 0$ pour tout $x \in \mathbb{R}$. La fonction $f$ est strictement croissante sur $\mathbb{R}$.

**Étape 2 — Prouver l'existence d'une solution.**
On calcule
$$f(1) = 1 + 2 - 5 = -2 < 0 \qquad \text{et} \qquad f(2) = 8 + 4 - 5 = 7 > 0.$$
La fonction $f$ est continue sur $[1\,;\,2]$ et $0$ est compris entre $f(1)$ et $f(2)$ : d'après le TVI, il existe au moins un $c \in [1\,;\,2]$ tel que $f(c) = 0$.

**Étape 3 — Prouver l'unicité.**
La stricte monotonie de $f$ interdit deux solutions distinctes. L'équation admet donc exactement une solution dans $\mathbb{R}$, située dans $]1\,;\,2[$.

> **Conclusion.** L'équation admet $\boxed{1}$ solution dans $\mathbb{R}$.`,
    r`**Étape 1 — Existence de la solution.**
La fonction $f$ est continue sur $[a\,;\,b]$ et strictement croissante. Comme $f(a) < 0 < f(b)$, le réel $0$ est compris entre $f(a)$ et $f(b)$. Le théorème des valeurs intermédiaires donne donc au moins un $c \in [a\,;\,b]$ tel que $f(c) = 0$.

**Étape 2 — Unicité de la solution.**
Supposons deux solutions $c_1 < c_2$ dans $[a\,;\,b]$. Alors $c_1 < c_2$ entraîne $f(c_1) < f(c_2)$ par stricte croissance, ce qui contredit $f(c_1) = f(c_2) = 0$. Il y a donc une seule solution. De plus, elle n'est ni $a$ ni $b$ puisque $f(a) \neq 0$ et $f(b) \neq 0$ : elle appartient à $]a\,;\,b[$.

**Étape 3 — Écarter les autres propositions.**
- B annonce au moins deux solutions : c'est faux d'après l'unicité.
- C annonce aucune solution : c'est faux d'après l'existence.
- D annonce une infinité de solutions : c'est faux pour la même raison.

> **Conclusion.** La bonne réponse est la proposition A : « l'équation $f(x) = 0$ admet une unique solution dans $[a\,;\,b]$. ».`,
    r`**Étape 1 — Identifier la rupture de continuité.**
Pour $x \neq 0$, $f(x) = \dfrac{1}{x}$. Quand $x$ tend vers $0$ par valeurs inférieures, $f(x)$ tend vers $-\infty$ ; quand $x$ tend vers $0$ par valeurs supérieures, $f(x)$ tend vers $+\infty$. La fonction $f$ n'est donc pas continue en $0$, et par conséquent pas continue sur $[-1\,;\,1]$.

**Étape 2 — Conclure sur l'emploi du TVI.**
Le théorème des valeurs intermédiaires exige la continuité sur tout l'intervalle $[a\,;\,b]$. Cette hypothèse n'étant pas vérifiée, on ne peut pas appliquer le théorème : les signes contraires de $f(-1) = -1$ et de $f(1) = 1$ ne suffisent pas.

**Étape 3 — Vérifier qu'il n'y a effectivement pas de solution.**
Pour $x \neq 0$, $\dfrac{1}{x}$ n'est jamais nul. En $x = 0$, $f(0) = 1 \neq 0$. L'équation $f(x) = 0$ n'admet donc aucune solution dans $[-1\,;\,1]$, ce qui confirme que le TVI ne pouvait pas s'appliquer.

> **Conclusion.** La réponse est « non ».`,
    r`**Étape 1 — Rappeler l'effet d'une étape de dichotomie.**
Si l'on dispose d'un intervalle de largeur $L$ contenant une solution, le calcul de la valeur au milieu partage cet intervalle en deux sous-intervalles de largeur $\dfrac{L}{2}$. On conserve celui dont les valeurs aux bornes encadrent le signe recherché. La largeur est donc divisée par $2$ à chaque étape.

**Étape 2 — Calculer la largeur après $6$ étapes.**
La largeur initiale de $[0\,;\,4]$ est $L_0 = 4 - 0 = 4$. Après $6$ étapes, la largeur vaut
$$L_6 = \frac{4}{2^6} = \frac{4}{64} = \frac{1}{16} = 0{,}0625.$$

**Étape 3 — Contrôler le résultat.**
Après une étape on obtient $2$, après deux étapes $1$, après trois étapes $0{,}5$, puis $0{,}25$, $0{,}125$ et enfin $0{,}0625$ après six étapes. La largeur maximale de l'intervalle obtenu est bien $0{,}0625$.

> **Conclusion.** La largeur maximale est $\boxed{0{,}0625}$.`,
    r`**Étape 1 — Vérifier A et B.**
- A : si $f(a)f(b) < 0$, les réels $f(a)$ et $f(b)$ sont de signes contraires, donc $0$ est compris entre eux. La continuité de $f$ et le TVI donnent $c \in [a\,;\,b]$ avec $f(c) = 0$. Comme $f(a) \neq 0$ et $f(b) \neq 0$, on a $c \in ]a\,;\,b[$. Vraie.
- B : si $f$ est strictement monotone sur $[a\,;\,b]$, deux solutions distinctes de $f(x) = k$ auraient la même image $k$, ce qui est impossible. Il y a donc au plus une solution. Vraie.

**Étape 2 — Vérifier C et éliminer D.**
- C : à chaque étape, la dichotomie remplace l'intervalle courant par l'une de ses deux moitiés, de même largeur, donc la largeur est divisée par $2$. Vraie.
- D : $f(a)f(b) > 0$ n'empêche pas une solution. Par exemple $f(x) = \left(x - \dfrac{1}{2}\right)^2$ sur $[0\,;\,1]$ vérifie $f(0) = f(1) = \dfrac{1}{4} > 0$ et pourtant $f\left(\dfrac{1}{2}\right) = 0$. D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Si $f(a)f(b) < 0$, alors l'équation $f(x) = 0$ admet au moins une solution dans $]a\,;\,b[$. », la proposition B : « Si $f$ est strictement monotone sur $[a\,;\,b]$, l'équation $f(x) = k$ admet au plus une solution dans $[a\,;\,b]$. » et la proposition C : « La dichotomie divise la largeur de l'intervalle par $2$ à chaque étape. ».`,
    r`**Étape 1 — Comparer $f(1{,}5)$ et $f(2)$ à $0$.**
Pour $f(x) = x^3 - 3x - 1$,
$$f(1{,}5) = -2{,}125 < 0 \qquad \text{et} \qquad f(2) = 1 > 0.$$
La fonction $f$ est un polynôme, donc continue sur $[1{,}5\,;\,2]$. Le réel $0$ est compris entre $f(1{,}5)$ et $f(2)$ : le théorème des valeurs intermédiaires assure l'existence d'une solution de $f(x) = 0$ dans $]1{,}5\,;\,2[$.

**Étape 2 — Utiliser l'unicité admise.**
L'énoncé précise que l'équation $f(x) = 0$ admet une unique solution $\alpha$ dans $[1\,;\,2]$. La solution trouvée dans $]1{,}5\,;\,2[$ est donc nécessairement $\alpha$.

**Étape 3 — Écarter les autres intervalles.**
- A : sur $[1\,;\,1{,}5]$, on a $f(1) = -3$ et $f(1{,}5) = -2{,}125$, tous deux négatifs ; de plus $f$ y est strictement croissante, donc $f$ y reste négative. Pas de racine.
- C : $1 < \alpha$, donc $\alpha \notin ]0\,;\,1[$.
- D : $f$ est strictement croissante sur $[2\,;\,3]$ et $f(2) = 1 > 0$, donc $f(x) > 0$ sur $[2\,;\,3]$ ; pas de racine.

> **Conclusion.** La bonne réponse est la proposition B : « $]1{,}5\,;\,2[$ ».`,
    r`**Étape 1 — Première étape de dichotomie.**
On a $f(1) = -2 < 0$ et $f(2) = 7 > 0$. Le milieu de $[1\,;\,2]$ est $1{,}5$, et
$$f(1{,}5) = 1{,}375 > 0.$$
Comme $f(1) < 0$ et $f(1{,}5) > 0$, la solution se trouve dans $[1\,;\,1{,}5]$.

**Étape 2 — Deuxième étape de dichotomie.**
Le milieu de $[1\,;\,1{,}5]$ est $1{,}25$, et
$$f(1{,}25) = -0{,}546875 < 0.$$
Comme $f(1{,}25) < 0$ et $f(1{,}5) > 0$, la solution se trouve dans $[1{,}25\,;\,1{,}5]$.

**Étape 3 — Calculer le milieu de l'intervalle obtenu.**
Le milieu de $[1{,}25\,;\,1{,}5]$ vaut
$$\frac{1{,}25 + 1{,}5}{2} = \frac{2{,}75}{2} = 1{,}375.$$
On vérifie que $f(1{,}25) < 0 < f(1{,}5)$, ce qui confirme l'encadrement.

> **Conclusion.** Le milieu de l'intervalle obtenu est $\boxed{1{,}375}$.`,
    r`**Étape 1 — Construire une fonction auxiliaire.**
Pour étudier l'équation $f(x) = x$, on pose $g(x) = f(x) - x$. La fonction $f$ est continue sur $[0\,;\,1]$, donc $g$, différence de fonctions continues, l'est aussi.

**Étape 2 — Calculer $g$ aux bornes.**
On a $g(0) = f(0) - 0 = f(0)$. Or $0 \le f(0) \le 1$, donc $g(0) \ge 0$. De même $g(1) = f(1) - 1 \le 0$ car $f(1) \le 1$.

**Étape 3 — Appliquer le TVI et traiter les cas d'égalité.**
- Si $g(0) = 0$, alors $f(0) = 0$ et $0$ est solution.
- Si $g(1) = 0$, alors $f(1) = 1$ et $1$ est solution.
- Sinon, $g(0) > 0$ et $g(1) < 0$ : le réel $0$ est compris entre $g(0)$ et $g(1)$, donc le TVI donne $c \in ]0\,;\,1[$ tel que $g(c) = 0$, c'est-à-dire $f(c) = c$.

Dans tous les cas, il existe au moins une solution dans $[0\,;\,1]$.

> **Conclusion.** La réponse est « oui ».`,
    r`**Étape 1 — Vérifier A et B.**
Pour $f(x) = x^3 + 2x - 5$ :
- $f(1) = 1 + 2 - 5 = -2 < 0$ et $f(2) = 8 + 4 - 5 = 7 > 0$ : A est vraie.
- $f'(x) = 3x^2 + 2 \ge 2 > 0$ pour tout réel $x$ : $f$ est strictement croissante sur $\mathbb{R}$. B est vraie.

**Étape 2 — Vérifier C.**
La fonction $f$ est continue et strictement croissante sur $\mathbb{R}$. De plus $\lim_{x \to -\infty} f(x) = -\infty$ et $\lim_{x \to +\infty} f(x) = +\infty$ (ou simplement $f(1) < 0 < f(2)$ pour l'existence, la stricte croissance donnant l'unicité). Le TVI assure l'existence d'une solution, la stricte monotonie en assure l'unicité : C est vraie.

**Étape 3 — Éliminer D.**
L'équation $f(x) = 0$ admet une unique solution dans $\mathbb{R}$, donc a fortiori une seule dans $[1\,;\,2]$. D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $f(1) < 0$ et $f(2) > 0$. », la proposition B : « $f$ est strictement croissante sur $\mathbb{R}$. » et la proposition C : « L'équation $f(x) = 0$ admet une unique solution dans $\mathbb{R}$. ».`,
    r`**Étape 1 — Étudier les variations de $f$.**
Pour $f(x) = x^3 - 3x^2 + 1$, on a
$$f'(x) = 3x^2 - 6x = 3x(x - 2).$$
Sur $[0\,;\,2]$, $x \ge 0$ et $x - 2 \le 0$, donc $f'(x) \le 0$ : $f$ est strictement décroissante sur $[0\,;\,2]$ (la dérivée ne s'annule qu'aux bornes $0$ et $2$). Sur $[2\,;\,3]$, $x \ge 0$ et $x - 2 \ge 0$, donc $f'(x) \ge 0$ : $f$ est strictement croissante sur $[2\,;\,3]$.

**Étape 2 — Localiser les solutions sur chaque intervalle.**
- Sur $[0\,;\,2]$ : $f(0) = 1 > 0$ et $f(2) = 8 - 12 + 1 = -3 < 0$. La fonction $f$ est continue et strictement décroissante, donc le TVI donne une unique solution dans $]0\,;\,2[$.
- Sur $[2\,;\,3]$ : $f(2) = -3 < 0$ et $f(3) = 27 - 27 + 1 = 1 > 0$. De même, il existe une unique solution dans $]2\,;\,3[$.

**Étape 3 — Conclure.**
Les deux solutions sont distinctes puisque situées dans des intervalles disjoints, et il n'y en a pas d'autre sur $[0\,;\,3]$ : $f$ est strictement monotone sur chacun des deux intervalles qui recouvrent $[0\,;\,3]$.

> **Conclusion.** L'équation admet $\boxed{2}$ solutions dans $[0\,;\,3]$.`,
    r`**Étape 1 — Exprimer la largeur après $n$ étapes.**
L'intervalle initial $[0\,;\,2]$ a pour largeur $L_0 = 2$. À chaque étape de dichotomie, la largeur est divisée par $2$. Après $n$ étapes, la largeur vaut donc
$$L_n = \frac{2}{2^n} = 2^{1-n}.$$

**Étape 2 — Résoudre l'inégalité.**
On veut $L_n < 10^{-4}$, c'est-à-dire
$$\frac{2}{2^n} < \frac{1}{10^4} \iff 2^{n-1} > 10^4 = 10\,000.$$
Or $2^{13} = 8192 < 10\,000$ et $2^{14} = 16\,384 > 10\,000$. Il faut donc $n - 1 \ge 14$, soit $n \ge 15$.

**Étape 3 — Vérifier aux environs de la valeur trouvée.**
Pour $n = 14$ : $L_{14} = \dfrac{2}{16\,384} = \dfrac{1}{8192} \approx 0{,}000122 > 10^{-4}$, ce qui ne suffit pas.
Pour $n = 15$ : $L_{15} = \dfrac{2}{32\,768} = \dfrac{1}{16\,384} \approx 0{,}000061 < 10^{-4}$, ce qui convient.

> **Conclusion.** Il faut au minimum $\boxed{15}$ étapes.`,
    r`**Étape 1 — Étudier les variations de $f$.**
Pour $f(x) = x^4 - 4x^2 + 2$,
$$f'(x) = 4x^3 - 8x = 4x(x^2 - 2) = 4x(x - \sqrt{2})(x + \sqrt{2}).$$
Le signe de $f'$ donne : $f$ est décroissante sur $[-2\,;\,-\sqrt{2}]$, croissante sur $[-\sqrt{2}\,;\,0]$, décroissante sur $[0\,;\,\sqrt{2}]$ et croissante sur $[\sqrt{2}\,;\,2]$.

**Étape 2 — Calculer les valeurs aux points clés.**
On a
$$f(-2) = f(2) = 16 - 16 + 2 = 2, \qquad f(0) = 2,$$
et
$$f(-\sqrt{2}) = f(\sqrt{2}) = 4 - 8 + 2 = -2.$$

**Étape 3 — Appliquer le TVI sur chaque intervalle de monotonie.**
- Sur $[-2\,;\,-\sqrt{2}]$, $f$ décroît strictement de $2$ à $-2$ : une unique solution.
- Sur $[-\sqrt{2}\,;\,0]$, $f$ croît strictement de $-2$ à $2$ : une unique solution.
- Sur $[0\,;\,\sqrt{2}]$, $f$ décroît strictement de $2$ à $-2$ : une unique solution.
- Sur $[\sqrt{2}\,;\,2]$, $f$ croît strictement de $-2$ à $2$ : une unique solution.

On obtient $4$ solutions distinctes au total.

> **Conclusion.** La bonne réponse est la proposition C : « $4$ ».`,
    r`**Étape 1 — Construire une fonction auxiliaire.**
Pour résoudre $f(x) = x$, on pose $g(x) = f(x) - x$. La fonction $f$ est continue sur $[0\,;\,1]$, donc $g$ est continue sur $[0\,;\,1]$ comme différence de fonctions continues.

**Étape 2 — Calculer $g$ aux bornes.**
On a
$$g(0) = f(0) - 0 = \frac{1}{2} > 0, \qquad g(1) = f(1) - 1 = \frac{1}{2} - 1 = -\frac{1}{2} < 0.$$
Le réel $0$ est donc compris entre $g(0)$ et $g(1)$.

**Étape 3 — Appliquer le TVI.**
Il existe $c \in ]0\,;\,1[$ tel que $g(c) = 0$, c'est-à-dire $f(c) - c = 0$, soit $f(c) = c$. L'équation admet donc nécessairement une solution dans $[0\,;\,1]$.

> **Conclusion.** La réponse est « oui ».`,
    r`**Étape 1 — Vérifier A et B.**
Pour $f(x) = x^3 + x - 1$ sur $[0\,;\,1]$ :
- $f$ est un polynôme, donc continue, et $f'(x) = 3x^2 + 1 > 0$ pour tout réel $x$ : $f$ est strictement croissante sur $[0\,;\,1]$. A est vraie.
- $f(0{,}5) = 0{,}125 + 0{,}5 - 1 = -0{,}375 < 0$. B est vraie.

**Étape 2 — Vérifier C.**
On a $f(0) = -1 < 0$ et $f(1) = 1 > 0$ : l'équation $f(x) = 0$ admet une unique solution $\alpha$ dans $]0\,;\,1[$ (existence par le TVI, unicité par stricte croissance). De plus $f(0{,}5) = -0{,}375 < 0$ et $f(0{,}75) = 0{,}171875 > 0$ : le TVI appliqué à $[0{,}5\,;\,0{,}75]$ montre que $\alpha \in ]0{,}5\,;\,0{,}75[$. C est vraie.

**Étape 3 — Éliminer D.**
Le milieu de $[0\,;\,1]$ est $0{,}5$. Comme $f(0) = -1$ et $f(0{,}5) = -0{,}375$ sont de même signe, la racine ne se trouve pas dans $]0\,;\,0{,}5[$ après la première étape : elle est dans $]0{,}5\,;\,1[$. D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $f$ est continue et strictement croissante sur $[0\,;\,1]$. », la proposition B : « $f(0{,}5) < 0$. » et la proposition C : « $\alpha \in ]0{,}5\,;\,0{,}75[$ ».`,
    r`**Étape 1 — Première étape de dichotomie.**
L'intervalle de départ est $[0\,;\,1]$. Son milieu est $0{,}5$ et $f(0{,}5) = -0{,}375 < 0$. Comme $f(0) = -1 < 0$ et $f(0{,}5) < 0$ sont de même signe, la solution se trouve dans $[0{,}5\,;\,1]$.

**Étape 2 — Deuxième puis troisième étape.**
- Le milieu de $[0{,}5\,;\,1]$ est $0{,}75$ et $f(0{,}75) = 0{,}171875 > 0$. Comme $f(0{,}5) < 0$ et $f(0{,}75) > 0$, la solution est dans $[0{,}5\,;\,0{,}75]$.
- Le milieu de $[0{,}5\,;\,0{,}75]$ est $0{,}625$ et $f(0{,}625) = -0{,}130859375 < 0$. Comme $f(0{,}5) < 0$ et $f(0{,}625) < 0$, la solution est dans $[0{,}625\,;\,0{,}75]$.

**Étape 3 — Calculer le milieu de l'intervalle obtenu.**
Le milieu de $[0{,}625\,;\,0{,}75]$ vaut
$$\frac{0{,}625 + 0{,}75}{2} = \frac{1{,}375}{2} = 0{,}6875.$$

> **Conclusion.** Le milieu de l'intervalle obtenu est $\boxed{0{,}6875}$.`,
  ],
  "1re-etude-fonctions-p10-s1": [
    r`**Étape 1 — Énoncer le théorème des accroissements finis.**
Si $f$ est continue sur $[a\,;\,b]$ et dérivable sur $]a\,;\,b[$, alors il existe $c \in ]a\,;\,b[$ tel que
$$f(b) - f(a) = f'(c)(b - a).$$

**Étape 2 — Identifier les bonnes hypothèses.**
La continuité est demandée sur l'intervalle fermé $[a\,;\,b]$ tout entier, tandis que la dérivabilité n'est demandée que sur l'intervalle ouvert $]a\,;\,b[$. La proposition B reprend exactement ces deux hypothèses.

**Étape 3 — Écarter les autres propositions.**
- A inverse les rôles des intervalles : ce n'est pas l'énoncé du TAF.
- C est trop restrictive : $f$ n'a pas besoin d'être dérivable sur tout $\mathbb{R}$.
- D est inutile : la monotonie n'est pas une hypothèse du théorème, c'en est parfois une conséquence.

> **Conclusion.** La bonne réponse est la proposition B : « $f$ est continue sur $[a\,;\,b]$ et dérivable sur $]a\,;\,b[$ ».`,
    r`**Étape 1 — Calculer le taux d'accroissement.**
Pour $f(x) = x^2$ sur $[1\,;\,3]$,
$$f(3) - f(1) = 3^2 - 1^2 = 9 - 1 = 8.$$
Le TAF affirme l'existence de $c \in ]1\,;\,3[$ tel que
$$f(3) - f(1) = f'(c)(3 - 1), \quad \text{soit} \quad 8 = 2\,f'(c).$$

**Étape 2 — Résoudre l'équation.**
Comme $f'(x) = 2x$, l'équation devient
$$8 = 2c \times 2 = 4c \iff c = 2.$$

**Étape 3 — Vérifier l'appartenance à l'intervalle.**
On a bien $2 \in ]1\,;\,3[$. De plus $f'(2) = 4$ et $4 \times (3 - 1) = 8 = f(3) - f(1)$, ce qui confirme le résultat.

> **Conclusion.** Le réel annoncé par le TAF est $c = \boxed{2}$.`,
    r`**Étape 1 — Calculer les deux membres de l'égalité du TAF.**
Pour $f(x) = \dfrac{1}{x}$ sur $[1\,;\,2]$,
$$f(2) - f(1) = \frac{1}{2} - 1 = -\frac{1}{2}.$$
Comme $f'(x) = -\dfrac{1}{x^2}$, en $c = \sqrt{2}$ on obtient
$$f'(\sqrt{2}) = -\frac{1}{(\sqrt{2})^2} = -\frac{1}{2}.$$

**Étape 2 — Comparer avec le TAF.**
On a
$$f'(c)(2 - 1) = -\frac{1}{2} \times 1 = -\frac{1}{2} = f(2) - f(1).$$
L'égalité du TAF est donc bien vérifiée pour $c = \sqrt{2}$.

**Étape 3 — Vérifier les hypothèses et l'appartenance.**
La fonction $f$ est continue sur $[1\,;\,2]$ et dérivable sur $]1\,;\,2[$. De plus $1 < \sqrt{2} < 2$ (car $1 < 2 < 4$), donc $c = \sqrt{2} \in ]1\,;\,2[$. Ce réel convient.

> **Conclusion.** La réponse est « oui ».`,
    r`**Étape 1 — Vérifier A et B.**
Le TAF s'applique à une fonction continue sur $[a\,;\,b]$ et dérivable sur $]a\,;\,b[$ : la continuité sur $[a\,;\,b]$ et la dérivabilité sur $]a\,;\,b[$ sont bien les deux hypothèses de l'énoncé. A et B sont vraies.

**Étape 2 — Démontrer C avec le TAF.**
Soient $a < b$ deux éléments de $I$. La fonction $f$ est dérivable sur $I$, donc continue sur $[a\,;\,b]$ et dérivable sur $]a\,;\,b[$. Le TAF donne $c \in ]a\,;\,b[$ tel que
$$f(b) - f(a) = f'(c)(b - a).$$
Comme $b - a > 0$ et $f'(c) \ge 0$, on obtient $f(b) - f(a) \ge 0$, soit $f(a) \le f(b)$. La fonction $f$ est donc croissante sur $I$. C est vraie.

**Étape 3 — Éliminer D.**
Si $f'(x) = 0$ pour tout $x \in I$, le même calcul donne $f(b) - f(a) = 0$ pour tous $a, b \in I$ : $f$ est constante sur $I$, et non strictement croissante. D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Le TAF exige la continuité de $f$ sur $[a\,;\,b]$. », la proposition B : « Le TAF exige la dérivabilité de $f$ sur $]a\,;\,b[$. » et la proposition C : « Si $f'(x) \ge 0$ sur un intervalle $I$, alors $f$ est croissante sur $I$. ».`,
    r`**Étape 1 — Calculer $f(4) - f(0)$.**
Pour $f(x) = x^2 - 4x + 3$,
$$f(0) = 3 \qquad \text{et} \qquad f(4) = 16 - 16 + 3 = 3.$$
Ainsi $f(4) - f(0) = 0$. Le TAF appliqué sur $[0\,;\,4]$ donne donc un $c \in ]0\,;\,4[$ tel que
$$0 = f'(c)(4 - 0), \quad \text{soit} \quad f'(c) = 0.$$

**Étape 2 — Résoudre $f'(c) = 0$.**
On a $f'(x) = 2x - 4$. Donc
$$2c - 4 = 0 \iff c = 2.$$
Or $2 \in ]0\,;\,4[$ : cette valeur convient.

**Étape 3 — Écarter les autres propositions.**
- $c = 0$ et $c = 4$ sont aux bornes, donc exclus de l'intervalle ouvert $]0\,;\,4[$ ; de plus $f'(0) = -4$ et $f'(4) = 4$ ne sont pas nuls.
- Pour $c = 1$, $f'(1) = -2 \neq 0$.
- La valeur $c = 2$ est la seule qui annule $f'$ et appartient à $]0\,;\,4[$.

> **Conclusion.** La bonne réponse est la proposition C : « $c = 2$ ».`,
    r`**Étape 1 — Calculer $f(2) - f(0)$.**
Pour $f(x) = x^2 + 3x$,
$$f(2) = 2^2 + 3 \times 2 = 4 + 6 = 10, \qquad f(0) = 0.$$
Donc $f(2) - f(0) = 10$, et l'égalité du TAF s'écrit
$$10 = f'(c)(2 - 0) = 2\,f'(c).$$

**Étape 2 — Résoudre l'équation.**
Comme $f'(x) = 2x + 3$, on obtient
$$2(2c + 3) = 10 \iff 4c + 6 = 10 \iff 4c = 4 \iff c = 1.$$

**Étape 3 — Vérifier.**
On a $1 \in ]0\,;\,2[$, $f'(1) = 2 \times 1 + 3 = 5$ et $5 \times (2 - 0) = 10 = f(2) - f(0)$. La valeur convient.

> **Conclusion.** Le réel annoncé par le TAF est $c = \boxed{1}$.`,
    r`**Étape 1 — Appliquer le TAF sur $[a\,;\,b]$.**
Soit $f$ dérivable sur $I$, donc continue sur tout segment $[a\,;\,b] \subset I$ et dérivable sur $]a\,;\,b[$. Pour tous $a < b$ dans $I$, le TAF donne $c \in ]a\,;\,b[$ tel que
$$f(b) - f(a) = f'(c)(b - a).$$

**Étape 2 — Utiliser le signe de $f'$ et de $b - a$.**
Par hypothèse, $f'(c) \ge 0$. De plus $b - a > 0$ puisque $a < b$. Le produit $f'(c)(b - a)$ est donc positif ou nul, d'où
$$f(b) - f(a) \ge 0, \quad \text{soit} \quad f(a) \le f(b).$$
Ainsi $f$ est croissante sur $I$.

**Étape 3 — Écarter les autres démarches.**
- A ne teste qu'un point et ne prouve rien sur tout l'intervalle.
- B invoque un théorème qui ne relie pas directement $f'$ et $f$.
- C ne vérifie l'inégalité que pour un seul couple de points.
La seule démonstration valable est donc la démarche D.

> **Conclusion.** La bonne réponse est la proposition D : « Pour tous $a < b$ dans $I$, le TAF donne $c \in ]a\,;\,b[$ tel que $f(b) - f(a) = f'(c)(b - a) \ge 0$. ».`,
    r`**Étape 1 — Étudier le signe de $f'$.**
Pour $f(x) = x^3$, on a $f'(x) = 3x^2 \ge 0$ pour tout réel $x$. La fonction $f$ est donc croissante sur $\mathbb{R}$ d'après le TAF : pour $a < b$, $f(b) - f(a) = f'(c)(b - a) \ge 0$.

**Étape 2 — Prouver la stricte croissance.**
Soient $a < b$. On factorise :
$$b^3 - a^3 = (b - a)(a^2 + ab + b^2).$$
Or
$$a^2 + ab + b^2 = \left(a + \frac{b}{2}\right)^2 + \frac{3b^2}{4} > 0,$$
car $a$ et $b$ ne peuvent pas être simultanément nuls lorsque $a < b$. Comme $b - a > 0$, on obtient $b^3 - a^3 > 0$, soit $f(b) > f(a)$.

**Étape 3 — Conclure sur le rôle du point isolé.**
La dérivée s'annule en $0$, mais elle reste strictement positive partout ailleurs. Une annulation isolée de $f'$ ne crée pas de palier : elle ne suffit pas à empêcher la stricte croissance.

> **Conclusion.** La réponse est « oui ».`,
    r`**Étape 1 — Calculer $f(2) - f(-1)$.**
Pour $f(x) = x^3 - 3x$,
$$f(2) = 8 - 6 = 2, \qquad f(-1) = -1 + 3 = 2.$$
Ainsi $f(2) - f(-1) = 0$. L'égalité du TAF sur $[-1\,;\,2]$ s'écrit
$$0 = f'(c)(2 - (-1)) = 3\,f'(c), \quad \text{donc} \quad f'(c) = 0.$$

**Étape 2 — Résoudre $f'(c) = 0$.**
On a $f'(x) = 3x^2 - 3 = 3(x - 1)(x + 1)$. Donc
$$f'(c) = 0 \iff c = 1 \quad \text{ou} \quad c = -1.$$

**Étape 3 — Restreindre à l'intervalle ouvert.**
On demande $c \in ]-1\,;\,2[$. La valeur $c = -1$ est exclue (borne de l'intervalle), tandis que $c = 1$ vérifie bien $-1 < 1 < 2$. La seule valeur qui convient est donc $c = 1$.

> **Conclusion.** Le réel annoncé par le TAF est $c = \boxed{1}$.`,
    r`**Étape 1 — Vérifier A et B.**
- A : si $f' = 0$ sur $I$, alors pour tous $a < b$ dans $I$, le TAF donne $f(b) - f(a) = f'(c)(b - a) = 0$, donc $f(a) = f(b)$ : $f$ est constante. Vraie.
- B : si $f' \ge 0$ sur $I$, le TAF donne $f(b) - f(a) = f'(c)(b - a) \ge 0$ pour $a < b$, donc $f$ est croissante. Vraie.

**Étape 2 — Vérifier C.**
Si $f'(x) < 0$ sur $I$, alors pour $a < b$, le TAF donne $c \in ]a\,;\,b[$ avec $f(b) - f(a) = f'(c)(b - a)$. Ici $f'(c) < 0$ et $b - a > 0$, donc $f(b) - f(a) < 0$, soit $f(b) < f(a)$ : $f$ est strictement décroissante. Vraie.

**Étape 3 — Éliminer D.**
Si $f' \ge 0$ sur $I$ et si $f'$ s'annule en un point isolé, $f$ reste strictement croissante. Par exemple $f(x) = x^3$ sur $\mathbb{R}$ a $f'(x) = 3x^2 \ge 0$, $f'(0) = 0$ seulement en $0$, et $f$ est strictement croissante. D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Si $f'(x) = 0$ pour tout $x \in I$, alors $f$ est constante sur $I$. », la proposition B : « Si $f'(x) \ge 0$ pour tout $x \in I$, alors $f$ est croissante sur $I$. » et la proposition C : « Si $f'(x) < 0$ pour tout $x \in I$, alors $f$ est strictement décroissante sur $I$. ».`,
    r`**Étape 1 — Calculer le taux d'accroissement.**
Pour $f(x) = \sqrt{x}$ sur $[1\,;\,4]$,
$$f(4) - f(1) = \sqrt{4} - \sqrt{1} = 2 - 1 = 1.$$
Le TAF donne donc $c \in ]1\,;\,4[$ tel que
$$1 = f'(c)(4 - 1) = 3\,f'(c), \quad \text{soit} \quad f'(c) = \frac{1}{3}.$$

**Étape 2 — Résoudre l'équation.**
Sur $]0\,;\,+\infty[$, $f'(x) = \dfrac{1}{2\sqrt{x}}$. Ainsi
$$\frac{1}{2\sqrt{c}} = \frac{1}{3} \iff 2\sqrt{c} = 3 \iff \sqrt{c} = \frac{3}{2} \iff c = \frac{9}{4}.$$

**Étape 3 — Vérifier l'appartenance à l'intervalle.**
On a $\dfrac{9}{4} = 2{,}25$ et $1 < 2{,}25 < 4$. De plus $f'\left(\dfrac{9}{4}\right) = \dfrac{1}{2 \times \frac{3}{2}} = \dfrac{1}{3}$, ce qui redonne bien $f(4) - f(1) = 1$.

> **Conclusion.** Le réel annoncé par le TAF est $c = \boxed{2{,}25}$.`,
    r`**Étape 1 — Appliquer le TAF sur $[0\,;\,3]$.**
La fonction $f$ est dérivable sur $\mathbb{R}$, donc sur $[0\,;\,3]$. Le TAF donne un réel $c \in ]0\,;\,3[$ tel que
$$f(3) - f(0) = f'(c)(3 - 0) = 3\,f'(c).$$

**Étape 2 — Encadrer $f'(c)$.**
Par hypothèse, $-2 \le f'(c) \le 5$. En multipliant par $3 > 0$, on conserve les inégalités :
$$-6 \le 3\,f'(c) \le 15.$$
Comme $3\,f'(c) = f(3) - f(0)$, on obtient
$$-6 \le f(3) - f(0) \le 15.$$

**Étape 3 — Écarter les autres propositions.**
- B et C imposent des bornes positives ou une valeur exacte que rien ne garantit : par exemple $f(x) = -x$ donne $f(3) - f(0) = -3$.
- D borne la différence par les bornes de $f'$ elles-mêmes, en oubliant la multiplication par $b - a = 3$.
Seule la proposition A est donc garantie.

> **Conclusion.** La bonne réponse est la proposition A : « $-6 \le f(3) - f(0) \le 15$ ».`,
    r`**Étape 1 — Calculer $f(2) - f(1)$.**
Pour $f(x) = x + \dfrac{1}{x}$,
$$f(2) = 2 + \frac{1}{2} = \frac{5}{2}, \qquad f(1) = 1 + 1 = 2,$$
donc
$$f(2) - f(1) = \frac{5}{2} - 2 = \frac{1}{2}.$$

**Étape 2 — Calculer $f'(\sqrt{2})(2 - 1)$.**
On a $f'(x) = 1 - \dfrac{1}{x^2}$. En $x = \sqrt{2}$,
$$f'(\sqrt{2}) = 1 - \frac{1}{2} = \frac{1}{2},$$
d'où
$$f'(\sqrt{2})(2 - 1) = \frac{1}{2} \times 1 = \frac{1}{2} = f(2) - f(1).$$

**Étape 3 — Vérifier l'appartenance à l'intervalle.**
On a $1 < \sqrt{2} < 2$, donc $c = \sqrt{2} \in ]1\,;\,2[$. Le réel proposé vérifie bien l'égalité du TAF.

> **Conclusion.** La réponse est « oui ».`,
    r`**Étape 1 — Vérifier A et C.**
- A : si $f'(x) = 0$ sur $I$, le TAF donne $f(b) - f(a) = 0$ pour tous $a < b$ dans $I$, donc $f$ est constante. Vraie.
- C : supposons $f'(x) \ge 0$ sur $I$ et $f'$ nulle seulement en un point isolé $p$ de $I$. Soient $a < b$ dans $I$.
  - Si $p$ n'est pas dans $]a\,;\,b[$, le TAF fournit $c \in ]a\,;\,b[$ où $f'(c) > 0$, donc $f(b) > f(a)$.
  - Si $a < p < b$, l'inégalité $f(a) < f(p)$ et $f(p) < f(b)$ s'obtient en appliquant le TAF sur $[a\,;\,p]$ puis sur $[p\,;\,b]$, car les points $c$ correspondants sont distincts de $p$.
  Dans tous les cas $f(b) > f(a)$ : $f$ est strictement croissante. Vraie.

**Étape 2 — Éliminer B.**
Si $f'$ s'annule en un seul point de $I$, cela ne l'annule pas partout. Par exemple $f(x) = x^3$ sur $\mathbb{R}$ a $f'(x) = 3x^2$, nulle seulement en $0$, et $f$ n'est pas constante. B est fausse.

**Étape 3 — Éliminer D.**
La fonction constante $f(x) = 2$ sur $\mathbb{R}$ vérifie $f'(x) = 0 \ge 0$ partout, mais elle n'est pas strictement croissante. D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Si $f'(x) = 0$ pour tout $x \in I$, alors $f$ est constante sur $I$. » et la proposition C : « Si $f'(x) \ge 0$ sur $I$ et si $f'$ ne s'annule qu'en un point isolé de $I$, alors $f$ est strictement croissante sur $I$. ».`,
    r`**Étape 1 — Calculer $f'(x)$.**
Pour $f(x) = x^3 - 3x^2 + 2x$, on a
$$f'(x) = 3x^2 - 6x + 2.$$
La condition $f'(c) = 0$ est donc l'équation $3c^2 - 6c + 2 = 0$.

**Étape 2 — Résoudre l'équation du second degré.**
Le discriminant vaut
$$\Delta = (-6)^2 - 4 \times 3 \times 2 = 36 - 24 = 12 > 0.$$
Les deux solutions sont
$$c_1 = \frac{6 - \sqrt{12}}{6} = 1 - \frac{\sqrt{3}}{3}, \qquad c_2 = \frac{6 + \sqrt{12}}{6} = 1 + \frac{\sqrt{3}}{3}.$$

**Étape 3 — Vérifier qu'elles sont dans $]0\,;\,2[$ et faire la somme.**
Comme $0 < \dfrac{\sqrt{3}}{3} < 1$, on a $0 < c_1 < 1 < c_2 < 2$. Les deux valeurs conviennent. Leur somme vaut
$$c_1 + c_2 = 1 - \frac{\sqrt{3}}{3} + 1 + \frac{\sqrt{3}}{3} = 2.$$

> **Conclusion.** La somme des réels $c$ tels que $f'(c) = 0$ dans $]0\,;\,2[$ vaut $\boxed{2}$.`,
    r`**Étape 1 — Appliquer le TAF à $\sqrt{x}$ sur $[100\,;\,101]$.**
La fonction racine carrée est continue sur $[100\,;\,101]$ et dérivable sur $]100\,;\,101[$. Il existe donc $c \in ]100\,;\,101[$ tel que
$$\sqrt{101} - \sqrt{100} = \frac{1}{2\sqrt{c}}(101 - 100) = \frac{1}{2\sqrt{c}}.$$
Comme $\sqrt{100} = 10$, on obtient bien $\sqrt{101} - 10 = \dfrac{1}{2\sqrt{c}}$.

**Étape 2 — Majorer la différence.**
On a $c > 100$, donc $\sqrt{c} > 10$ et $2\sqrt{c} > 20$. En passant à l'inverse (les quantités sont positives),
$$\sqrt{101} - 10 = \frac{1}{2\sqrt{c}} < \frac{1}{20}.$$

**Étape 3 — Minorer la différence.**
On a $c < 101 < 110{,}25 = 10{,}5^2$, donc $\sqrt{c} < 10{,}5$ et $2\sqrt{c} < 21$. Ainsi
$$\sqrt{101} - 10 = \frac{1}{2\sqrt{c}} > \frac{1}{21}.$$
En regroupant, $\dfrac{1}{21} < \sqrt{101} - 10 < \dfrac{1}{20}$. Les propositions B, C et D sont donc fausses.

> **Conclusion.** La bonne réponse est la proposition A : « $\dfrac{1}{21} < \sqrt{101} - 10 < \dfrac{1}{20}$ ».`,
    r`**Étape 1 — Calculer $f(2) - f(-2)$.**
Pour $f(x) = x^4 - 2x^2$,
$$f(2) = 16 - 8 = 8, \qquad f(-2) = 16 - 8 = 8.$$
Ainsi $f(2) - f(-2) = 0$, et l'égalité demandée devient
$$0 = f'(c)(2 - (-2)) = 4\,f'(c), \quad \text{soit} \quad f'(c) = 0.$$

**Étape 2 — Résoudre $f'(c) = 0$.**
On a
$$f'(x) = 4x^3 - 4x = 4x(x^2 - 1) = 4x(x - 1)(x + 1).$$
Donc $f'(c) = 0$ si et seulement si $c = 0$, $c = 1$ ou $c = -1$.

**Étape 3 — Vérifier l'appartenance à $]-2\,;\,2[$.**
Les trois valeurs $-1$, $0$ et $1$ vérifient $-2 < -1 < 0 < 1 < 2$. Il y a donc exactement trois réels $c$ qui conviennent.

> **Conclusion.** Il y a $\boxed{3}$ réels $c$ solutions.`,
    r`**Étape 1 — Étudier le signe de $f'$.**
Pour $f(x) = \dfrac{x^5}{5} - \dfrac{2x^3}{3} + x$, on a
$$f'(x) = x^4 - 2x^2 + 1 = (x^2 - 1)^2 \ge 0$$
pour tout réel $x$. La fonction $f$ est donc croissante sur $\mathbb{R}$ d'après le TAF.

**Étape 2 — Montrer que $f$ n'est pas constante.**
On calcule par exemple
$$f(0) = 0, \qquad f(1) = \frac{1}{5} - \frac{2}{3} + 1 = \frac{3 - 10 + 15}{15} = \frac{8}{15}.$$
Comme $f(1) \neq f(0)$, la fonction $f$ n'est pas constante sur $\mathbb{R}$.

**Étape 3 — Interpréter.**
La dérivée s'annule en deux points ($-1$ et $1$), mais elle reste positive partout ailleurs. Des annulations isolées de $f'$ ne créent pas de palier : $f$ est en réalité strictement croissante, et certainement pas constante.

> **Conclusion.** La réponse est « non ».`,
    r`**Étape 1 — Vérifier A et B.**
Pour $f(x) = x^3 - 3x$ :
- $f(-2) = -8 + 6 = -2$ et $f(2) = 8 - 6 = 2$ : A est vraie.
- Le taux d'accroissement entre $-2$ et $2$ vaut
$$\frac{f(2) - f(-2)}{2 - (-2)} = \frac{2 - (-2)}{4} = \frac{4}{4} = 1.$$
B est vraie.

**Étape 2 — Vérifier C.**
La fonction $f$ est dérivable sur $\mathbb{R}$, donc le TAF sur $[-2\,;\,2]$ donne un $c \in ]-2\,;\,2[$ tel que $f'(c) = 1$. Explicitement, $f'(x) = 3x^2 - 3$, et l'équation $3c^2 - 3 = 1$ donne $c^2 = \dfrac{4}{3}$, soit $c = \pm \dfrac{2}{\sqrt{3}}$, valeurs bien situées dans $]-2\,;\,2[$. C est vraie.

**Étape 3 — Éliminer D.**
En $c = 0$, $f'(0) = -3 \neq 1$. La valeur $c = 0$ ne convient donc pas. D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $f(-2) = -2$ et $f(2) = 2$. », la proposition B : « Le taux d'accroissement de $f$ entre $-2$ et $2$ vaut $1$. » et la proposition C : « Il existe $c \in ]-2\,;\,2[$ tel que $f'(c) = 1$. ».`,
    r`**Étape 1 — Poser l'équation du TAF.**
Pour $f(x) = x^3 - 3x + 1$ sur $[0\,;\,2]$,
$$f(0) = 1, \qquad f(2) = 8 - 6 + 1 = 3.$$
Le taux d'accroissement vaut
$$\frac{f(2) - f(0)}{2 - 0} = \frac{3 - 1}{2} = 1.$$
Le TAF donne donc $c \in ]0\,;\,2[$ tel que $f'(c) = 1$.

**Étape 2 — Résoudre $f'(c) = 1$.**
On a $f'(x) = 3x^2 - 3$. Ainsi
$$3c^2 - 3 = 1 \iff 3c^2 = 4 \iff c^2 = \frac{4}{3}.$$
Les solutions sont $c = \dfrac{2}{\sqrt{3}}$ et $c = -\dfrac{2}{\sqrt{3}}$. La seule située dans $]0\,;\,2[$ est
$$c = \frac{2}{\sqrt{3}} \approx 1{,}1547.$$

**Étape 3 — Arrondir à $10^{-2}$ près.**
Le chiffre des centièmes est $5$ et le chiffre suivant est $4 < 5$, donc
$$c \approx 1{,}15.$$
On vérifie que $0 < 1{,}15 < 2$.

> **Conclusion.** La valeur arrondie à $10^{-2}$ près est $c \approx \boxed{1{,}15}$.`,
  ],
  "1re-etude-fonctions-p10-s2": [
    r`**Étape 1 — Rappeler la caractérisation via la dérivée seconde.**
Pour une fonction $f$ deux fois dérivable sur un intervalle $I$, la convexité se lit sur le signe de $f''$ : $f$ est convexe sur $I$ si et seulement si $f''(x) \ge 0$ pour tout $x \in I$.

**Étape 2 — Identifier la bonne proposition.**
Cette caractérisation correspond exactement à la proposition C. Géométriquement, la dérivée seconde positive signifie que la pente $f'$ augmente, donc que la courbe tourne vers le haut.

**Étape 3 — Écarter les autres propositions.**
- A et D décrivent des comportements de $f$ lui-même (décroissance, constance), sans rapport avec la convexité.
- B est la définition de la concavité, qui correspond à $f'' \le 0$.

> **Conclusion.** La bonne réponse est la proposition C : « $f''(x) \ge 0$ pour tout $x \in I$ ».`,
    r`**Étape 1 — Calculer $f(2)$ et $f'(2)$.**
Pour $f(x) = x^2$, on a $f'(x) = 2x$. Donc
$$f(2) = 2^2 = 4, \qquad f'(2) = 2 \times 2 = 4.$$

**Étape 2 — Écrire l'équation de la tangente.**
La tangente au point d'abscisse $2$ a pour équation
$$y = f(2) + f'(2)(x - 2) = 4 + 4(x - 2) = 4x - 4.$$

**Étape 3 — Identifier $b$.**
En comparant avec $y = 4x + b$, on obtient $b = -4$. La tangente passe bien par le point $(0\,;\,-4)$.

> **Conclusion.** On a $b = \boxed{-4}$.`,
    r`**Étape 1 — Calculer la différence.**
On étudie le signe de $x^2 - (2x - 1)$ :
$$x^2 - (2x - 1) = x^2 - 2x + 1 = (x - 1)^2.$$

**Étape 2 — Conclure sur le signe.**
Un carré est toujours positif ou nul, donc $(x - 1)^2 \ge 0$ pour tout réel $x$. On en déduit
$$x^2 - (2x - 1) \ge 0, \quad \text{soit} \quad x^2 \ge 2x - 1.$$

**Étape 3 — Interpréter géométriquement.**
La droite d'équation $y = 2x - 1$ est la tangente à la parabole $y = x^2$ au point d'abscisse $1$. L'inégalité traduit le fait que la parabole, convexe, est située au-dessus de cette tangente, avec égalité uniquement en $x = 1$.

> **Conclusion.** La réponse est « oui ».`,
    r`**Étape 1 — Vérifier A et B.**
- A : $f(x) = x^2$ vérifie $f''(x) = 2 > 0$ pour tout réel $x$. Elle est donc convexe sur $\mathbb{R}$. Vraie.
- B : pour $f(x) = \dfrac{1}{x}$, on a $f'(x) = -\dfrac{1}{x^2}$ puis $f''(x) = \dfrac{2}{x^3}$. Pour $x > 0$, $f''(x) > 0$, donc $f$ est convexe sur $]0\,;\,+\infty[$. Vraie.

**Étape 2 — Éliminer C.**
Pour $f(x) = x^3$, $f''(x) = 6x$, qui est négatif pour $x < 0$ et positif pour $x > 0$. La fonction $x^3$ n'est donc pas convexe sur $\mathbb{R}$ tout entier. C est fausse.

**Étape 3 — Éliminer D.**
Pour $f(x) = \sqrt{x}$, on a $f'(x) = \dfrac{1}{2\sqrt{x}}$ puis
$$f''(x) = -\frac{1}{4x\sqrt{x}} < 0$$
pour tout $x > 0$. La racine carrée est concave, et non convexe, sur $]0\,;\,+\infty[$. D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $f(x) = x^2$ sur $\mathbb{R}$ » et la proposition B : « $f(x) = \dfrac{1}{x}$ sur $]0\,;\,+\infty[$ ».`,
    r`**Étape 1 — Utiliser le lien entre concavité et convexité.**
La fonction $f$ est concave sur $I$ lorsque $f''(x) \le 0$ sur $I$, c'est-à-dire lorsque $-f$ est convexe. Pour une fonction convexe $g$, la courbe est située au-dessus de ses tangentes. En remplaçant $g$ par $-f$, la courbe de $f$ est située en dessous de ses tangentes.

**Étape 2 — Vérifier sur un exemple.**
Pour $f(x) = \sqrt{x}$ sur $]0\,;\,+\infty[$, on a $f''(x) = -\dfrac{1}{4x\sqrt{x}} < 0$ : $f$ est concave. En $a = 1$, la tangente est $y = 1 + \dfrac{1}{2}(x - 1) = \dfrac{x+1}{2}$, et l'on a bien $\sqrt{x} \le \dfrac{x+1}{2}$ pour tout $x > 0$.

**Étape 3 — Écarter les autres propositions.**
- A est la propriété des fonctions convexes.
- C et D sont fausses : une fonction concave n'est pas « exactement sur » sa tangente en tout point, ni forcément sous l'axe des abscisses (par exemple $\sqrt{x}$ est positive).

> **Conclusion.** La bonne réponse est la proposition B : « en dessous de toutes ses tangentes sur $I$ ».`,
    r`**Étape 1 — Calculer $f(2)$ et $f'(2)$.**
Pour $f(x) = \dfrac{1}{x}$ sur $]0\,;\,+\infty[$,
$$f(2) = \frac{1}{2}, \qquad f'(x) = -\frac{1}{x^2}, \qquad f'(2) = -\frac{1}{4}.$$

**Étape 2 — Écrire l'équation de la tangente.**
La tangente au point d'abscisse $2$ est
$$y = f(2) + f'(2)(x - 2) = \frac{1}{2} - \frac{1}{4}(x - 2).$$
En développant :
$$y = \frac{1}{2} - \frac{x}{4} + \frac{1}{2} = -\frac{1}{4}x + 1.$$

**Étape 3 — Identifier $b$.**
En comparant avec $y = -\dfrac{1}{4}x + b$, on lit $b = 1$. La tangente passe par le point $(0\,;\,1)$.

> **Conclusion.** On a $b = \boxed{1}$.`,
    r`**Étape 1 — Écrire l'équation de la tangente en $a$.**
Pour $f(x) = \dfrac{1}{x}$, on a $f(a) = \dfrac{1}{a}$ et $f'(a) = -\dfrac{1}{a^2}$. La tangente en $a$ a pour équation
$$y = f(a) + f'(a)(x - a) = \frac{1}{a} - \frac{x - a}{a^2}.$$

**Étape 2 — Utiliser la convexité.**
La fonction $f$ est convexe sur $]0\,;\,+\infty[$ car $f''(x) = \dfrac{2}{x^3} > 0$ pour $x > 0$. Sa courbe est donc située au-dessus de chacune de ses tangentes. Pour tout $x > 0$, on a donc
$$\frac{1}{x} \ge \frac{1}{a} - \frac{x - a}{a^2}.$$

**Étape 3 — Écarter les autres propositions.**
- A et C inversent le sens de l'inégalité.
- B utilise un signe $+$ devant $\dfrac{x-a}{a^2}$, alors que $f'(a) = -\dfrac{1}{a^2}$ est négatif.
Seule la proposition D est correcte.

> **Conclusion.** La bonne réponse est la proposition D : « $\dfrac{1}{x} \ge \dfrac{1}{a} - \dfrac{x - a}{a^2}$ ».`,
    r`**Étape 1 — Étudier la concavité de la racine carrée.**
Pour $f(x) = \sqrt{x}$ sur $]0\,;\,+\infty[$,
$$f'(x) = \frac{1}{2\sqrt{x}}, \qquad f''(x) = -\frac{1}{4x\sqrt{x}} < 0.$$
La fonction $f$ est donc concave : sa courbe est située en dessous de ses tangentes.

**Étape 2 — Écrire la tangente en $a = 1$.**
On a $f(1) = 1$ et $f'(1) = \dfrac{1}{2}$. La tangente en $1$ est
$$y = f(1) + f'(1)(x - 1) = 1 + \frac{1}{2}(x - 1) = \frac{x+1}{2}.$$

**Étape 3 — Conclure.**
La courbe étant en dessous de cette tangente sur $]0\,;\,+\infty[$, on obtient
$$\sqrt{x} \le \frac{x+1}{2}$$
pour tout $x > 0$. L'égalité a lieu au point de contact $x = 1$.

> **Conclusion.** La réponse est « oui ».`,
    r`**Étape 1 — Calculer $f(-1)$ et $f'(-1)$.**
Pour $f(x) = x^2$, on a $f'(x) = 2x$. Donc
$$f(-1) = (-1)^2 = 1, \qquad f'(-1) = 2 \times (-1) = -2.$$

**Étape 2 — Écrire l'équation de la tangente.**
La tangente au point d'abscisse $-1$ a pour équation
$$y = f(-1) + f'(-1)(x + 1) = 1 - 2(x + 1) = -2x - 1.$$

**Étape 3 — Chercher l'intersection avec l'axe des abscisses.**
L'axe des abscisses a pour équation $y = 0$. On résout
$$-2x - 1 = 0 \iff -2x = 1 \iff x = -\frac{1}{2} = -0{,}5.$$
La tangente coupe donc l'axe des abscisses au point d'abscisse $-0{,}5$.

> **Conclusion.** On a $x_0 = \boxed{-0{,}5}$.`,
    r`**Étape 1 — Vérifier A et B.**
- A : si $f'' \ge 0$ sur $I$, alors $f$ est convexe sur $I$, donc sa courbe est au-dessus de ses tangentes : $f(x) \ge f(a) + f'(a)(x-a)$ pour tous $a,x \in I$. Vraie.
- B : c'est l'inégalité de convexité au milieu. Pour $f$ convexe, en prenant $t = \dfrac{1}{2}$ dans $f(tx+(1-t)y) \le t f(x) + (1-t)f(y)$, on obtient $f\left(\dfrac{x+y}{2}\right) \le \dfrac{f(x)+f(y)}{2}$. Vraie.

**Étape 2 — Éliminer C.**
Une fonction concave est située en dessous de ses tangentes, et non au-dessus. Par exemple $\sqrt{x}$ est concave sur $]0\,;\,+\infty[$ et vérifie $\sqrt{x} \le \dfrac{x+1}{2}$, ce qui contredit l'affirmation « au-dessus ». C est fausse.

**Étape 3 — Vérifier D.**
Si $f$ et $g$ sont convexes et deux fois dérivables sur $I$, alors $(f+g)'' = f'' + g'' \ge 0$ sur $I$, donc $f+g$ est convexe sur $I$. D est vraie.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Si $f'' \ge 0$ sur $I$, alors pour tout $a \in I$ et tout $x \in I$, $f(x) \ge f(a) + f'(a)(x-a)$. », la proposition B : « Si $f$ est convexe sur $I$, alors pour tous $x,y \in I$, $f\left(\dfrac{x+y}{2}\right) \le \dfrac{f(x)+f(y)}{2}$. » et la proposition D : « La somme de deux fonctions convexes sur $I$ est convexe sur $I$. ».`,
    r`**Étape 1 — Reconnaître la tangente utilisée.**
Pour $f(x) = \sqrt{x}$ sur $]0\,;\,+\infty[$, on a
$$f(4) = 2, \qquad f'(x) = \frac{1}{2\sqrt{x}}, \qquad f'(4) = \frac{1}{4}.$$
La tangente en $x = 4$ a donc pour équation
$$y = f(4) + f'(4)(x - 4) = 2 + \frac{1}{4}(x - 4) = \frac{x}{4} + 1.$$

**Étape 2 — Utiliser la concavité.**
La fonction racine carrée est concave sur $]0\,;\,+\infty[$ car $f''(x) = -\dfrac{1}{4x\sqrt{x}} < 0$. Sa courbe est donc en dessous de cette tangente, ce qui donne $\sqrt{x} \le \dfrac{x}{4} + 1$ pour tout $x > 0$.

**Étape 3 — Chercher le cas d'égalité.**
L'égalité entre une courbe strictement concave et l'une de ses tangentes n'a lieu qu'au point de contact, c'est-à-dire en $x = 4$. On vérifie : $\sqrt{4} = 2$ et $\dfrac{4}{4} + 1 = 2$.

> **Conclusion.** L'égalité a lieu pour $x = \boxed{4}$.`,
    r`**Étape 1 — Interpréter $f'' \ge 0$.**
Si $f''(x) \ge 0$ pour tout $x \in I$, alors $f'$ est croissante sur $I$ et $f$ est convexe sur $I$. La courbe de $f$ est donc située au-dessus de chacune de ses tangentes.

**Étape 2 — Vérifier la propriété sur un exemple.**
Pour $f(x) = x^2$, on a $f''(x) = 2 > 0$ et, en $a = 1$, la tangente est $y = 2x - 1$. On a bien $x^2 \ge 2x - 1$ pour tout réel $x$, car $x^2 - 2x + 1 = (x - 1)^2 \ge 0$.

**Étape 3 — Écarter les autres propositions.**
- B décrit les fonctions concaves ($f'' \le 0$).
- C est faux : $f'' \ge 0$ entraîne que $f'$ est croissante, non décroissante.
- D est faux : $f'' \ge 0$ est la définition de la convexité, pas de la concavité.

> **Conclusion.** La bonne réponse est la proposition A : « la courbe de $f$ est située au-dessus de chacune de ses tangentes sur $I$ ».`,
    r`**Étape 1 — Calculer $f''(x)$.**
Pour $f(x) = x^4 - 2x^2$,
$$f'(x) = 4x^3 - 4x, \qquad f''(x) = 12x^2 - 4.$$

**Étape 2 — Chercher le signe de $f''$ sur $[-1\,;\,1]$.**
En $x = 0$, on a $f''(0) = -4 < 0$. La dérivée seconde est donc négative en au moins un point de $[-1\,;\,1]$. La fonction $f$ n'est pas convexe sur tout cet intervalle (elle y est d'ailleurs concave au voisinage de $0$).

**Étape 3 — Conclure.**
La condition $f'' \ge 0$ sur $[-1\,;\,1]$ n'est pas vérifiée : $f$ n'est pas convexe sur $[-1\,;\,1]$.

> **Conclusion.** La réponse est « non ».`,
    r`**Étape 1 — Vérifier A.**
La fonction $\sqrt{x}$ est concave sur $]0\,;\,+\infty[$ et sa tangente en $1$ a pour équation $y = 1 + \dfrac{1}{2}(x - 1) = \dfrac{x+1}{2}$. La courbe étant en dessous de ses tangentes, on a $\sqrt{x} \le \dfrac{x+1}{2}$ pour tout $x > 0$. A est vraie. (On peut aussi écrire $x + 1 - 2\sqrt{x} = (\sqrt{x} - 1)^2 \ge 0$.)

**Étape 2 — Vérifier B et C.**
- B : pour $x > 0$,
$$\frac{1}{x} - (2 - x) = \frac{1 - 2x + x^2}{x} = \frac{(x - 1)^2}{x} \ge 0,$$
donc $\dfrac{1}{x} \ge 2 - x$. C'est l'inégalité de tangente pour $1/x$ en $a = 1$. B est vraie.
- C : $x^2 - (2x - 1) = (x - 1)^2 \ge 0$, donc $x^2 \ge 2x - 1$. C est vraie.

**Étape 3 — Éliminer D.**
Pour $x = 4$, $\sqrt{4} = 2$ tandis que $\dfrac{4+1}{2} = 2{,}5$ : on a $2 < 2{,}5$, donc l'inégalité $\sqrt{x} \ge \dfrac{x+1}{2}$ est fausse en $x = 4$. D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $\sqrt{x} \le \dfrac{x+1}{2}$ », la proposition B : « $\dfrac{1}{x} \ge 2 - x$ » et la proposition C : « $x^2 \ge 2x - 1$ ».`,
    r`**Étape 1 — Calculer $tx + (1 - t)y$.**
Avec $t = \dfrac{1}{3}$, $x = 0$ et $y = 3$ :
$$tx + (1 - t)y = \frac{1}{3} \times 0 + \frac{2}{3} \times 3 = 2.$$

**Étape 2 — Calculer les deux membres de l'expression.**
Pour $f(x) = x^2$ :
$$t\,f(x) + (1 - t)\,f(y) = \frac{1}{3} \times 0^2 + \frac{2}{3} \times 3^2 = \frac{2}{3} \times 9 = 6.$$
D'autre part,
$$f\big(tx + (1 - t)y\big) = f(2) = 2^2 = 4.$$

**Étape 3 — Faire la différence.**
On obtient
$$t\,f(x) + (1 - t)\,f(y) - f\big(tx + (1 - t)y\big) = 6 - 4 = 2.$$
On retrouve bien la formule générale $t(1 - t)(x - y)^2 = \dfrac{1}{3} \times \dfrac{2}{3} \times 9 = 2$.

> **Conclusion.** La valeur demandée est $\boxed{2}$.`,
    r`**Étape 1 — Montrer que $C = 1$ convient.**
Pour $f(x) = \sqrt{x}$ sur $]0\,;\,+\infty[$, la tangente au point d'abscisse $4$ a pour équation
$$y = f(4) + f'(4)(x - 4) = 2 + \frac{1}{4}(x - 4) = \frac{x}{4} + 1.$$
La fonction racine carrée est concave, donc sa courbe est en dessous de cette tangente :
$$\sqrt{x} \le \frac{x}{4} + 1 \quad \text{pour tout } x > 0.$$
Ainsi $C = 1$ convient.

**Étape 2 — Montrer qu'aucune constante plus petite ne convient.**
Si $C$ vérifie $\sqrt{x} \le \dfrac{x}{4} + C$ pour tout $x > 0$, alors en particulier pour $x = 4$ :
$$2 \le \frac{4}{4} + C = 1 + C, \quad \text{donc} \quad C \ge 1.$$
Il est donc impossible de prendre $C < 1$.

**Étape 3 — Conclure.**
La plus petite constante possible est donc $C = 1$, atteinte comme valeur minimale en $x = 4$. On peut aussi étudier la fonction $g(x) = \sqrt{x} - \dfrac{x}{4}$, dont le maximum vaut $1$ en $x = 4$.

> **Conclusion.** La bonne réponse est la proposition B : « $1$ ».`,
    r`**Étape 1 — Se ramener au minimum d'une fonction.**
L'inégalité $x^3 \ge 3x + b$ pour tout $x \ge 0$ équivaut à
$$b \le x^3 - 3x \quad \text{pour tout } x \ge 0.$$
Le plus grand $b$ possible est donc le minimum de $h(x) = x^3 - 3x$ sur $[0\,;\,+\infty[$.

**Étape 2 — Étudier les variations de $h$.**
On a
$$h'(x) = 3x^2 - 3 = 3(x - 1)(x + 1).$$
Sur $[0\,;\,+\infty[$, $x + 1 > 0$, donc $h'(x)$ a le signe de $x - 1$ : $h$ est décroissante sur $[0\,;\,1]$ et croissante sur $[1\,;\,+\infty[$.

**Étape 3 — Calculer le minimum.**
Le minimum est atteint en $x = 1$ et vaut
$$h(1) = 1^3 - 3 \times 1 = -2.$$
Ainsi $x^3 - 3x \ge -2$ pour tout $x \ge 0$, et l'égalité a lieu en $x = 1$. Le plus grand $b$ est donc $-2$. (On retrouve que la tangente en $1$ à la courbe convexe $x^3$ est $y = 3x - 2$.)

> **Conclusion.** Le plus grand réel $b$ est $b = \boxed{-2}$.`,
    r`**Étape 1 — Écrire $x$ comme barycentre de $0$ et $1$.**
Pour tout $x \in [0\,;\,1]$, on peut écrire
$$x = (1 - x) \times 0 + x \times 1,$$
avec $1 - x \ge 0$, $x \ge 0$ et $(1 - x) + x = 1$.

**Étape 2 — Appliquer l'inégalité de convexité.**
La fonction $f$ est convexe sur $\mathbb{R}$, donc sur $[0\,;\,1]$ :
$$f(x) \le (1 - x)\,f(0) + x\,f(1) = (1 - x) \times 0 + x \times 0 = 0.$$
Ainsi $f(x) \le 0$ pour tout $x \in [0\,;\,1]$.

**Étape 3 — Conclure.**
La fonction $f$ est négative ou nulle sur $[0\,;\,1]$. Elle ne peut donc pas être strictement positive en un point de $]0\,;\,1[$.

> **Conclusion.** La réponse est « non ».`,
    r`**Étape 1 — Vérifier A et B.**
- A : pour $f(x) = x^2$, l'inégalité de convexité au milieu donne
$$\left(\frac{x+y}{2}\right)^2 \le \frac{x^2+y^2}{2}$$
pour tous réels $x,y$. Vraie (on peut aussi développer : $\dfrac{x^2+y^2}{2} - \left(\dfrac{x+y}{2}\right)^2 = \dfrac{(x-y)^2}{4} \ge 0$).
- B : si $f$ est concave, alors $-f$ est convexe. L'inégalité de convexité pour $-f$ donne $-f\left(\dfrac{x+y}{2}\right) \le \dfrac{-f(x)-f(y)}{2}$, soit en multipliant par $-1$ : $f\left(\dfrac{x+y}{2}\right) \ge \dfrac{f(x)+f(y)}{2}$. Vraie.

**Étape 2 — Éliminer C.**
La fonction $f(x) = \sqrt{x}$ a pour dérivée seconde $f''(x) = -\dfrac{1}{4x\sqrt{x}} < 0$ sur $]0\,;\,+\infty[$. Elle est concave et non convexe. C est fausse.

**Étape 3 — Vérifier D.**
Si $f'' \ge 0$ sur $I$, $f$ est convexe sur $I$ et sa courbe est au-dessus de ses tangentes : $f(x) \ge f(a) + f'(a)(x-a)$ pour tous $a,x \in I$. D est vraie.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Pour $f(x) = x^2$, on a $\left(\dfrac{x+y}{2}\right)^2 \le \dfrac{x^2+y^2}{2}$ pour tous réels $x,y$. », la proposition B : « Si $f$ est concave sur $I$, alors $f\left(\dfrac{x+y}{2}\right) \ge \dfrac{f(x)+f(y)}{2}$ pour tous $x,y \in I$. » et la proposition D : « Si $f'' \ge 0$ sur $I$, alors $f(x) \ge f(a) + f'(a)(x-a)$ pour tous $a,x \in I$. ».`,
    r`**Étape 1 — Se ramener au minimum d'une fonction.**
L'inégalité $x^4 - 4x^3 + 6x^2 \ge 4x + b$ pour tout réel $x$ équivaut à
$$b \le x^4 - 4x^3 + 6x^2 - 4x \quad \text{pour tout } x \in \mathbb{R}.$$
Le plus grand $b$ possible est donc le minimum de
$$F(x) = x^4 - 4x^3 + 6x^2 - 4x.$$

**Étape 2 — Reconnaître un carré parfait.**
On développe $(x - 1)^4$ :
$$(x - 1)^4 = x^4 - 4x^3 + 6x^2 - 4x + 1.$$
Donc
$$F(x) = (x - 1)^4 - 1.$$

**Étape 3 — Conclure sur le minimum.**
Pour tout réel $x$, $(x - 1)^4 \ge 0$, donc $F(x) \ge -1$, avec égalité en $x = 1$. Ainsi $x^4 - 4x^3 + 6x^2 - 4x \ge -1$ pour tout $x$, et le plus grand $b$ possible est $-1$. On peut aussi voir que la droite $y = 4x - 1$ est la tangente en $1$ à la courbe convexe $x^4 - 4x^3 + 6x^2$, d'où l'inégalité de tangente.

> **Conclusion.** Le plus grand réel $b$ est $b = \boxed{-1}$.`,
  ],
  "1re-etude-fonctions-p10-s3": [
    r`**Étape 1 — Appliquer le théorème des accroissements finis.**
Soient $a,b \in I$ avec $a \neq b$. La fonction $f$ est dérivable sur $I$, donc continue sur le segment d'extrémités $a$ et $b$ et dérivable sur son intérieur. Le TAF donne un réel $c$ strictement compris entre $a$ et $b$ tel que
$$f(b) - f(a) = f'(c)(b - a).$$

**Étape 2 — Passer à la valeur absolue.**
En prenant la valeur absolue :
$$|f(b) - f(a)| = |f'(c)|\,|b - a|.$$
Or $c \in I$, donc $|f'(c)| \le M$ par hypothèse. Ainsi
$$|f(b) - f(a)| \le M|b - a|.$$
Le cas $a = b$ est immédiat (les deux membres valent $0$).

**Étape 3 — Écarter les autres propositions.**
- A inverse le sens de l'inégalité.
- C est une égalité, alors que l'IAF est une inégalité (elle n'est une égalité que pour les fonctions affines de pente $M$).
- D omet la constante $M$ : elle n'est vraie que si $M \le 1$.

> **Conclusion.** La bonne réponse est la proposition B : « $|f(b)-f(a)| \le M|b-a|$ ».`,
    r`**Étape 1 — Calculer $f'(x)$.**
Pour $f(x) = 3x + 1$, la dérivée est constante : $f'(x) = 3$. On a donc $|f'(x)| = 3$ pour tout réel $x$.

**Étape 2 — Appliquer l'IAF.**
Pour tous réels $a$ et $b$, l'inégalité des accroissements finis donne
$$|f(b) - f(a)| \le 3|b - a|.$$
La constante $M = 3$ convient.

**Étape 3 — Montrer que $M = 3$ est optimal.**
On peut calculer directement :
$$f(b) - f(a) = (3b + 1) - (3a + 1) = 3(b - a),$$
donc $|f(b) - f(a)| = 3|b - a|$. Si $M < 3$, l'inégalité échoue dès que $a \neq b$. La plus petite constante possible est donc $3$.

> **Conclusion.** Le plus petit réel $M$ est $M = \boxed{3}$.`,
    r`**Étape 1 — Majorer $|f'|$ sur $[0\,;\,1]$.**
Pour $f(x) = x^2$, on a $f'(x) = 2x$. Pour tout $x \in [0\,;\,1]$, on a $0 \le 2x \le 2$, donc
$$|f'(x)| \le 2.$$

**Étape 2 — Appliquer l'IAF.**
La fonction $f$ est dérivable sur $[0\,;\,1]$, donc l'inégalité des accroissements finis s'applique avec $M = 2$ : pour tous $a,b \in [0\,;\,1]$,
$$|f(b) - f(a)| \le 2|b - a|.$$

**Étape 3 — Contrôler par un exemple.**
Pour $a = 0$ et $b = 1$, on a $|f(1) - f(0)| = 1$ et $2|1 - 0| = 2$ : l'inégalité $1 \le 2$ est bien vérifiée. On peut aussi écrire $|b^2 - a^2| = |b - a|\,|b + a|$ et remarquer que $|b + a| \le 2$ sur $[0\,;\,1]$.

> **Conclusion.** La réponse est « oui ».`,
    r`**Étape 1 — Vérifier A, C et D.**
- A : c'est exactement l'inégalité des accroissements finis, conséquence du TAF. Vraie.
- C : une fonction $f$ telle que $|f(b)-f(a)| \le M|b-a|$ pour tous $a,b$ est par définition $M$-lipschitzienne. Vraie.
- D : pour $a < b$, l'IAF donne $|f(b)-f(a)| \le M(b-a)$. Comme $f(b)-f(a) \le |f(b)-f(a)|$, on obtient $f(b)-f(a) \le M(b-a)$. Vraie.

**Étape 2 — Éliminer B.**
L'inégalité $f'(x) \le M$ ne contrôle que les variations positives. Par exemple $f(x) = -5x$ vérifie $f'(x) = -5 \le 1$ sur $\mathbb{R}$, mais pour $a = 0$ et $b = 1$ :
$$|f(1) - f(0)| = 5 > 1 = 1 \times |1 - 0|.$$
Il faut la valeur absolue $|f'(x)| \le M$ pour obtenir l'IAF. B est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Si $|f'(x)| \le M$ sur $I$, alors $|f(b)-f(a)| \le M|b-a|$ pour tous $a,b \in I$. », la proposition C : « Si $|f'(x)| \le M$ sur $I$, alors $f$ est $M$-lipschitzienne sur $I$. » et la proposition D : « Si $|f'(x)| \le M$ sur $I$ et si $a < b$, alors $f(b)-f(a) \le M(b-a)$. ».`,
    r`**Étape 1 — Majorer $|f'|$ sur $[1\,;\,+\infty[$.**
Pour $f(x) = \sqrt{x}$ et $x \ge 1$,
$$f'(x) = \frac{1}{2\sqrt{x}}.$$
Comme $\sqrt{x} \ge 1$, on a $2\sqrt{x} \ge 2$, donc
$$0 < f'(x) \le \frac{1}{2}.$$
Ainsi $|f'(x)| \le \dfrac{1}{2}$ sur $[1\,;\,+\infty[$.

**Étape 2 — Appliquer l'IAF.**
L'inégalité des accroissements finis donne, pour tous $a,b \ge 1$,
$$|\sqrt{b} - \sqrt{a}| \le \frac{1}{2}|b - a|.$$
La constante $M = \dfrac{1}{2}$ convient.

**Étape 3 — Montrer qu'elle est minimale.**
Pour $a = 1$ et $b > 1$,
$$\frac{\sqrt{b} - \sqrt{1}}{b - 1} = \frac{1}{\sqrt{b} + 1}.$$
Quand $b$ tend vers $1$ par valeurs supérieures, ce quotient tend vers $\dfrac{1}{2}$. Si $M < \dfrac{1}{2}$, il existe donc $b > 1$ assez proche de $1$ tel que $\sqrt{b} - 1 > M(b - 1)$, ce qui contredit l'inégalité. Donc $M \ge \dfrac{1}{2}$.

> **Conclusion.** La bonne réponse est la proposition C : « $\dfrac{1}{2}$ ».`,
    r`**Étape 1 — Majorer $|f'|$ sur $[0\,;\,3]$.**
Pour $f(x) = x^2$, on a $f'(x) = 2x$. Pour $x \in [0\,;\,3]$, $0 \le 2x \le 6$, donc
$$|f'(x)| \le 6.$$
L'IAF donne donc $|f(b)-f(a)| \le 6|b-a|$ pour tous $a,b \in [0\,;\,3]$ : la constante $M = 6$ convient.

**Étape 2 — Montrer que $M$ ne peut pas être plus petit.**
Pour $a \neq b$ dans $[0\,;\,3]$,
$$\frac{|f(b)-f(a)|}{|b-a|} = \frac{|b^2-a^2|}{|b-a|} = |b+a|.$$
En choisissant $b = 3$ et $a = 3 - \varepsilon$ avec $\varepsilon > 0$ assez petit, ce quotient vaut $6 - \varepsilon$, qui devient arbitrairement proche de $6$. Si $M < 6$, on peut donc trouver $a,b \in [0\,;\,3]$ tels que $|f(b)-f(a)| > M|b-a|$. Il faut donc $M \ge 6$.

**Étape 3 — Conclure.**
La plus petite constante est donc $M = 6$. On retrouve que $6$ est le maximum de $|f'(x)| = 2x$ sur $[0\,;\,3]$, atteint en $x = 3$.

> **Conclusion.** Le plus petit réel $M$ est $M = \boxed{6}$.`,
    r`**Étape 1 — Appliquer l'IAF entre $1$ et $5$.**
La fonction $f$ est dérivable sur $\mathbb{R}$ et $|f'(x)| \le 3$ partout. L'inégalité des accroissements finis donne, pour $a = 1$ et $b = 5$ :
$$|f(5) - f(1)| \le 3|5 - 1| = 3 \times 4 = 12.$$
Comme $f(1) = 2$, on obtient
$$|f(5) - 2| \le 12.$$

**Étape 2 — Vérifier que $12$ est la meilleure majoration possible.**
La fonction $f(x) = 2 + 3(x - 1) = 3x - 1$ vérifie $f'(x) = 3$, donc $|f'| \le 3$, et $f(1) = 2$. Pour cette fonction, $f(5) = 14$, d'où $|f(5) - 2| = 12$. La borne $12$ est donc atteinte.

**Étape 3 — Écarter les autres propositions.**
- $3$ et $5$ ne tiennent pas compte de la longueur de l'intervalle $[1\,;\,5]$, égale à $4$.
- $15$ correspondrait à $M = 3$ multiplié par $5$ au lieu de $4$, ce qui est trop grand.
La majoration correcte est $12$.

> **Conclusion.** La bonne réponse est la proposition D : « $|f(5)-2| \le 12$ ».`,
    r`**Étape 1 — Majorer $|f'|$ sur $[0\,;\,1]$.**
Pour $f(x) = x^3$, on a $f'(x) = 3x^2$. Pour tout $x \in [0\,;\,1]$, $0 \le 3x^2 \le 3$, donc
$$|f'(x)| \le 3.$$

**Étape 2 — Appliquer l'IAF.**
La fonction $f$ est dérivable sur $[0\,;\,1]$. L'inégalité des accroissements finis s'applique avec $M = 3$ : pour tous $a,b \in [0\,;\,1]$,
$$|f(b) - f(a)| \le 3|b - a|.$$

**Étape 3 — Vérifier par un exemple.**
Pour $a = 0$ et $b = 1$, $|f(1)-f(0)| = 1$ et $3|1-0| = 3$ : l'inégalité $1 \le 3$ est vraie. On peut aussi factoriser $|b^3-a^3| = |b-a|(a^2+ab+b^2)$ et majorer $a^2+ab+b^2 \le 3$ sur $[0\,;\,1]$.

> **Conclusion.** La réponse est « oui ».`,
    r`**Étape 1 — Majorer $|f'|$ sur $[1\,;\,1{,}08]$.**
Pour $f(x) = \sqrt{x}$, on a $f'(x) = \dfrac{1}{2\sqrt{x}}$. Comme $x \ge 1$, $\sqrt{x} \ge 1$, donc
$$0 < f'(x) \le \frac{1}{2}.$$
Ainsi $|f'(x)| \le \dfrac{1}{2}$ sur $[1\,;\,1{,}08]$.

**Étape 2 — Appliquer l'IAF.**
L'inégalité des accroissements finis donne, pour $a = 1$ et $b = 1{,}08$ :
$$|\sqrt{1{,}08} - \sqrt{1}| \le \frac{1}{2}|1{,}08 - 1| = \frac{1}{2} \times 0{,}08 = 0{,}04.$$
Comme $\sqrt{1} = 1$ et $\sqrt{1{,}08} > 1$, on obtient
$$\sqrt{1{,}08} - 1 \le 0{,}04.$$

**Étape 3 — Conclure.**
On obtient donc la majoration $\sqrt{1{,}08} \le 1{,}04$. La majoration demandée pour $\sqrt{1{,}08} - 1$ est $0{,}04$.

> **Conclusion.** La majoration obtenue est $\boxed{0{,}04}$.`,
    r`**Étape 1 — Vérifier A et C.**
- A : c'est l'inégalité des accroissements finis : si $|f'| \le M$ sur $I$, alors pour tous $a,b \in I$, $|f(b)-f(a)| \le M|b-a|$, ce qui définit une fonction $M$-lipschitzienne. Vraie.
- C : même énoncé que A, sous une autre forme. Vraie.

**Étape 2 — Vérifier B.**
Supposons $f$ $M$-lipschitzienne et dérivable en $x_0 \in I$. Pour tout $h \neq 0$ assez petit,
$$|f(x_0 + h) - f(x_0)| \le M|h|, \quad \text{donc} \quad \left|\frac{f(x_0 + h) - f(x_0)}{h}\right| \le M.$$
En faisant tendre $h$ vers $0$, on obtient $|f'(x_0)| \le M$. Vraie.

**Étape 3 — Éliminer D.**
La condition $f(a) = f(b)$ pour un couple de points distincts ne suffit pas à rendre $f$ constante. Par exemple $f(x) = x^2$ sur $[-1\,;\,1]$ vérifie $|f'(x)| = |2x| \le 2$ et $f(-1) = f(1) = 1$, mais $f$ n'est pas constante ($f(0) = 0$). D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Si $f$ est dérivable sur $I$ et $|f'(x)| \le M$ sur $I$, alors $f$ est $M$-lipschitzienne sur $I$. », la proposition B : « Si $f$ est $M$-lipschitzienne sur $I$ et dérivable en $x_0 \in I$, alors $|f'(x_0)| \le M$. » et la proposition C : « Si $|f'(x)| \le M$ sur $I$, alors $|f(b)-f(a)| \le M|b-a|$ pour tous $a,b \in I$. ».`,
    r`**Étape 1 — Appliquer l'IAF entre $0$ et $2$.**
La fonction $f$ est dérivable sur $[0\,;\,2]$ et $|f'(x)| \le 4$. L'inégalité des accroissements finis donne
$$|f(2) - f(0)| \le 4|2 - 0| = 8.$$
Comme $f(0) = 1$, on a $|f(2) - 1| \le 8$.

**Étape 2 — En déduire un encadrement de $f(2)$.**
L'inégalité $|f(2)-1| \le 8$ équivaut à
$$-8 \le f(2) - 1 \le 8, \quad \text{soit} \quad -7 \le f(2) \le 9.$$
On en déduit $|f(2)| \le 9$, car si $-7 \le t \le 9$, alors $|t| \le \max(7,9) = 9$.

**Étape 3 — Vérifier que $9$ est atteignable.**
La fonction $f(x) = 1 + 4x$ vérifie $f(0) = 1$ et $|f'(x)| = 4 \le 4$, avec $f(2) = 9$. La borne $9$ ne peut donc pas être abaissée. Les propositions B, C et D sont fausses.

> **Conclusion.** La bonne réponse est la proposition A : « $|f(2)| \le 9$ ».`,
    r`**Étape 1 — Encadrer $f(2)$ par l'IAF.**
La fonction $f$ est dérivable sur $[0\,;\,2]$ et $|f'(x)| \le 3$. Pour $a = 0$ et $b = 2$, l'IAF donne
$$|f(2) - f(0)| \le 3|2 - 0| = 6.$$
Avec $f(0) = 1$, cela s'écrit $|f(2) - 1| \le 6$, soit
$$-6 \le f(2) - 1 \le 6 \iff -5 \le f(2) \le 7.$$
Le plus grand minorant que l'on puisse garantir est donc $-5$.

**Étape 2 — Vérifier que $-5$ est atteignable.**
Considérons $f(x) = 1 - 3x$ sur $[0\,;\,2]$. On a $f(0) = 1$, $f'(x) = -3$ donc $|f'(x)| = 3 \le 3$, et
$$f(2) = 1 - 3 \times 2 = -5.$$
La valeur $-5$ est donc possible : on ne peut pas garantir un minorant plus grand.

**Étape 3 — Conclure.**
Le plus grand minorant possible est $f(2) = -5$, atteint dans le cas extrême où la pente vaut $-3$ sur tout l'intervalle.

> **Conclusion.** Le plus grand minorant que l'on puisse garantir est $\boxed{-5}$.`,
    r`**Étape 1 — Supposer deux solutions.**
Supposons que l'équation $f(x) = x$ admette deux solutions $a$ et $b$ dans $\mathbb{R}$. On a alors
$$f(a) = a \qquad \text{et} \qquad f(b) = b.$$

**Étape 2 — Appliquer l'IAF.**
La fonction $f$ est dérivable sur $\mathbb{R}$ avec $|f'(x)| \le \dfrac{1}{2}$. L'inégalité des accroissements finis donne
$$|a - b| = |f(a) - f(b)| \le \frac{1}{2}|a - b|.$$
En retranchant $\dfrac{1}{2}|a-b|$ aux deux membres :
$$\frac{1}{2}|a - b| \le 0.$$
Comme $|a-b| \ge 0$, on obtient $|a-b| = 0$, donc $a = b$.

**Étape 3 — Conclure.**
Deux solutions sont nécessairement égales : l'équation $f(x) = x$ admet donc au plus une solution dans $\mathbb{R}$.

> **Conclusion.** La réponse est « oui ».`,
    r`**Étape 1 — Vérifier A et B.**
- A : pour $f(x) = \sqrt{x}$ sur $[1\,;\,+\infty[$, $f'(x) = \dfrac{1}{2\sqrt{x}}$ et $|f'(x)| \le \dfrac{1}{2}$, donc $f$ est $\dfrac{1}{2}$-lipschitzienne par l'IAF. Vraie.
- B : pour $f(x) = \dfrac{1}{x}$ sur $[1\,;\,+\infty[$, $f'(x) = -\dfrac{1}{x^2}$ et $|f'(x)| = \dfrac{1}{x^2} \le 1$, donc $f$ est $1$-lipschitzienne. Vraie.

**Étape 2 — Vérifier C.**
Pour $f(x) = x^2$ sur $[1\,;\,2]$, on a $f'(x) = 2x$ et $1 \le x \le 2$ donne $2 \le 2x \le 4$. Donc $|f'(x)| \le 4$ et $f$ est $4$-lipschitzienne sur $[1\,;\,2]$. Vraie.

**Étape 3 — Éliminer D.**
Pour $f(x) = x^3$ sur $[0\,;\,2]$, $f'(x) = 3x^2$ et en $x = 2$, $f'(2) = 12 > 3$. La fonction n'est pas $3$-lipschitzienne : par exemple $a = 1{,}99$ et $b = 2$ donnent un taux d'accroissement proche de $12$, très supérieur à $3$. D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « La fonction $f(x) = \sqrt{x}$ est $\dfrac{1}{2}$-lipschitzienne sur $[1\,;\,+\infty[$. », la proposition B : « La fonction $f(x) = \dfrac{1}{x}$ est $1$-lipschitzienne sur $[1\,;\,+\infty[$. » et la proposition C : « La fonction $f(x) = x^2$ est $4$-lipschitzienne sur $[1\,;\,2]$. ».`,
    r`**Étape 1 — Calculer et majorer $|f'|$ sur $[1\,;\,2]$.**
Pour $f(x) = x + \dfrac{1}{x}$, on a
$$f'(x) = 1 - \frac{1}{x^2}.$$
Pour $x \in [1\,;\,2]$, on a $1 \le x^2 \le 4$, donc $\dfrac{1}{4} \le \dfrac{1}{x^2} \le 1$. Ainsi
$$0 \le f'(x) \le 1 - \frac{1}{4} = \frac{3}{4}.$$
En particulier $|f'(x)| \le \dfrac{3}{4}$ sur $[1\,;\,2]$ : l'IAF montre que $f$ est $\dfrac{3}{4}$-lipschitzienne.

**Étape 2 — Montrer que $\dfrac{3}{4}$ est le plus petit possible.**
La fonction $f'$ est croissante sur $[1\,;\,2]$ (sa dérivée $f''(x) = \dfrac{2}{x^3} > 0$) et atteint son maximum en $x = 2$ :
$$f'(2) = 1 - \frac{1}{2^2} = \frac{3}{4}.$$
La constante $M$ d'une inégalité de Lipschitz doit être au moins égale à $|f'(2)| = \dfrac{3}{4}$ (limite du taux d'accroissement quand $b$ tend vers $2$).

**Étape 3 — Conclure.**
Le plus petit réel $M$ est donc $\dfrac{3}{4} = 0{,}75$.

> **Conclusion.** Le plus petit réel $M$ est $M = \boxed{0{,}75}$.`,
    r`**Étape 1 — Construire la fonction auxiliaire.**
Posons $g(x) = f(x) - x$. La fonction $g$ est dérivable sur $\mathbb{R}$ et
$$g'(x) = f'(x) - 1.$$
Comme $f'(x) \le |f'(x)| \le \dfrac{1}{2}$, on a
$$g'(x) \le \frac{1}{2} - 1 = -\frac{1}{2} < 0.$$
La fonction $g$ est donc strictement décroissante sur $\mathbb{R}$ : l'équation $g(x) = 0$ admet au plus une solution.

**Étape 2 — Prouver l'existence d'une solution.**
L'IAF appliqué entre $0$ et $x$ donne, puisque $|f'| \le \dfrac{1}{2}$,
$$|f(x) - f(0)| \le \frac{1}{2}|x|.$$
Pour $x > 0$, $f(x) \le f(0) + \dfrac{x}{2}$, donc
$$g(x) = f(x) - x \le f(0) - \frac{x}{2} \longrightarrow -\infty \quad \text{quand } x \to +\infty.$$
Pour $x < 0$, $f(x) \ge f(0) - \dfrac{|x|}{2} = f(0) + \dfrac{x}{2}$, donc
$$g(x) \ge f(0) + \frac{x}{2} - x = f(0) - \frac{x}{2} \longrightarrow +\infty \quad \text{quand } x \to -\infty.$$

**Étape 3 — Appliquer le TVI.**
La fonction $g$ est continue et strictement décroissante, avec $\lim_{x \to -\infty} g(x) = +\infty$ et $\lim_{x \to +\infty} g(x) = -\infty$. Le théorème des valeurs intermédiaires donne l'existence d'un réel $x_0$ tel que $g(x_0) = 0$, c'est-à-dire $f(x_0) = x_0$. L'unicité vient de la stricte décroissance.

> **Conclusion.** La bonne réponse est la proposition A : « Elle admet toujours une unique solution dans $\mathbb{R}$. ».`,
    r`**Étape 1 — Calculer et majorer $|f'|$ sur $[0\,;\,1]$.**
Pour $f(x) = \sqrt{x^2+1}$, on a
$$f'(x) = \frac{2x}{2\sqrt{x^2+1}} = \frac{x}{\sqrt{x^2+1}}.$$
Pour $x \in [0\,;\,1]$, $f'(x) \ge 0$ et
$$f''(x) = \frac{1}{(x^2+1)^{3/2}} > 0,$$
donc $f'$ est croissante sur $[0\,;\,1]$. Son maximum est atteint en $x = 1$ :
$$|f'(x)| \le f'(1) = \frac{1}{\sqrt{2}}.$$
L'IAF montre que $M = \dfrac{1}{\sqrt{2}}$ convient.

**Étape 2 — Montrer que cette constante est minimale.**
Toute constante $M$ telle que $|f(b)-f(a)| \le M|b-a|$ pour tous $a,b \in [0\,;\,1]$ doit vérifier $M \ge |f'(1)| = \dfrac{1}{\sqrt{2}}$, car $|f'(1)|$ est la limite du taux d'accroissement $\dfrac{|f(1)-f(a)|}{|1-a|}$ quand $a$ tend vers $1$. Le plus petit $M$ est donc $M = \dfrac{1}{\sqrt{2}}$.

**Étape 3 — Calculer $M^2$.**
$$M^2 = \left(\frac{1}{\sqrt{2}}\right)^2 = \frac{1}{2} = 0{,}5.$$

> **Conclusion.** On a $M^2 = \boxed{0{,}5}$.`,
    r`**Étape 1 — Appliquer le théorème des accroissements finis.**
La fonction $f$ est dérivable sur $[0\,;\,1]$, donc continue sur $[0\,;\,1]$ et dérivable sur $]0\,;\,1[$. Le TAF donne un réel $c \in ]0\,;\,1[$ tel que
$$f(1) - f(0) = f'(c)(1 - 0).$$

**Étape 2 — Remplacer par les valeurs connues.**
On sait que $f(1) = 1$ et $f(0) = 0$, donc
$$1 - 0 = f'(c) \times 1, \quad \text{soit} \quad f'(c) = 1.$$
En particulier $|f'(c)| = 1 \ge 1$.

**Étape 3 — Conclure.**
Le réel $c$ fourni par le TAF appartient à $]0\,;\,1[$ et vérifie $|f'(c)| \ge 1$. Un tel réel existe donc nécessairement.

> **Conclusion.** La réponse est « oui ».`,
    r`**Étape 1 — Vérifier A et B.**
- A : c'est l'inégalité des accroissements finis : si $|f'| \le M$ sur $I$, alors $|f(b)-f(a)| \le M|b-a|$ pour tous $a,b \in I$, donc $f$ est $M$-lipschitzienne. Vraie.
- B : si $f$ est $M$-lipschitzienne et dérivable en $x_0$, alors pour $h \neq 0$, $\left|\dfrac{f(x_0+h)-f(x_0)}{h}\right| \le M$. En faisant tendre $h$ vers $0$, on obtient $|f'(x_0)| \le M$. Vraie.

**Étape 2 — Vérifier C.**
Pour $f(x) = \sqrt{x}$ sur $[1\,;\,+\infty[$, $f'(x) = \dfrac{1}{2\sqrt{x}}$ et $|f'(x)| \le \dfrac{1}{2}$ car $\sqrt{x} \ge 1$. L'IAF donne $|\sqrt{b}-\sqrt{a}| \le \dfrac{1}{2}|b-a|$ : $f$ est $\dfrac{1}{2}$-lipschitzienne. Vraie.

**Étape 3 — Éliminer D.**
La fonction $f(x) = x^2$ a pour dérivée $f'(x) = 2x$, qui n'est pas bornée sur $[0\,;\,+\infty[$. Elle ne peut pas être $2$-lipschitzienne : pour $a = 0$ et $b = 4$, $|f(4)-f(0)| = 16$ tandis que $2|4-0| = 8$. D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Si $f$ est dérivable sur $I$ et $|f'(x)| \le M$ sur $I$, alors $f$ est $M$-lipschitzienne sur $I$. », la proposition B : « Si $f$ est $M$-lipschitzienne sur $I$, alors pour tout $x$ où $f$ est dérivable, $|f'(x)| \le M$. » et la proposition C : « La fonction $x \mapsto \sqrt{x}$ est $\dfrac{1}{2}$-lipschitzienne sur $[1\,;\,+\infty[$. ».`,
    r`**Étape 1 — Étudier $f'(x)$ sur $[0\,;\,2]$.**
Pour $f(x) = x^3 - 3x$, on a
$$f'(x) = 3x^2 - 3.$$
Sur $[0\,;\,2]$, $f'$ est croissante (sa dérivée $6x \ge 0$), donc $f'(x)$ varie entre
$$f'(0) = -3 \qquad \text{et} \qquad f'(2) = 3 \times 4 - 3 = 9.$$
Ainsi $f'(x) \in [-3\,;\,9]$, d'où $|f'(x)| \le 9$ pour tout $x \in [0\,;\,2]$.

**Étape 2 — Appliquer l'IAF.**
L'inégalité des accroissements finis donne, pour tous $a,b \in [0\,;\,2]$,
$$|f(b) - f(a)| \le 9|b - a|.$$
La constante $M = 9$ convient.

**Étape 3 — Montrer que $9$ est minimale.**
En $x = 2$, $|f'(2)| = 9$. Toute constante de Lipschitz $M$ doit vérifier $M \ge |f'(2)| = 9$, car $|f'(2)|$ est la limite des taux d'accroissement $\dfrac{|f(2)-f(a)|}{|2-a|}$ quand $a$ tend vers $2$. Le plus petit réel possible est donc $M = 9$.

> **Conclusion.** Le plus petit réel $M$ est $M = \boxed{9}$.`,
  ],
  "1re-etude-fonctions-p10-s4": [
    r`**Étape 1 — Traduire la définition de la limite.**
Dire que $\lim_{x \to +\infty} f(x) = +\infty$ signifie que tout nombre réel $M > 0$ peut être dépassé par $f(x)$ dès que $x$ est assez grand. Formellement :
$$\forall M > 0,\ \exists A > 0,\ \forall x,\ x \ge A \Rightarrow f(x) \ge M.$$
L'ordre des quantificateurs est essentiel : $A$ dépend de $M$, mais $M$ est choisi avant $A$.

**Étape 2 — Identifier la bonne écriture.**
Cette formulation correspond exactement à la proposition B.

**Étape 3 — Écarter les autres propositions.**
- A décrit la limite $-\infty$, avec $f(x) \le M$.
- C place le quantificateur existentiel sur $M$ avant le quantificateur universel sur $A$ : cela affaiblit l'énoncé.
- D inverse l'ordre : $M$ dépendrait alors de $A$, ce qui n'est pas la définition.

> **Conclusion.** La bonne réponse est la proposition B : « $\forall M>0,\ \exists A>0,\ \forall x,\ x \ge A \Rightarrow f(x) \ge M$ ».`,
    r`**Étape 1 — Mettre $x^2$ en facteur.**
Pour $x \neq 0$,
$$\frac{3x^2-5}{x^2+1} = \frac{x^2\left(3 - \dfrac{5}{x^2}\right)}{x^2\left(1 + \dfrac{1}{x^2}\right)} = \frac{3 - \dfrac{5}{x^2}}{1 + \dfrac{1}{x^2}}.$$

**Étape 2 — Passer à la limite.**
Quand $x \to +\infty$, $\dfrac{5}{x^2} \to 0$ et $\dfrac{1}{x^2} \to 0$. Le quotient tend donc vers
$$\frac{3 - 0}{1 + 0} = 3.$$

**Étape 3 — Conclure.**
Le résultat est le rapport des coefficients dominants : $3$ sur $1$.

> **Conclusion.** On a $\lim_{x \to +\infty} \dfrac{3x^2-5}{x^2+1} = \boxed{3}$.`,
    r`**Étape 1 — Étudier la limite en $2$.**
La fonction $f(x) = \dfrac{1}{x-2}$ tend vers l'infini lorsque $x$ tend vers $2$ : le numérateur est constant égal à $1$ et le dénominateur tend vers $0$.
Plus précisément, si $x \to 2^+$, alors $x - 2 > 0$ et $f(x) \to +\infty$ ; si $x \to 2^-$, alors $x - 2 < 0$ et $f(x) \to -\infty$.

**Étape 2 — Reconnaître l'asymptote verticale.**
La droite d'équation $x = 2$ est asymptote verticale à la courbe de $f$ lorsque $\lim_{x \to 2} f(x) = \pm\infty$. C'est bien le cas ici.

**Étape 3 — Conclure.**
La droite $x = 2$ est asymptote verticale à la courbe de $f$.

> **Conclusion.** La réponse est « oui ».`,
    r`**Étape 1 — Vérifier A et B.**
- A : si $\lim_{x \to a} f(x) = \pm\infty$, la droite $x = a$ est asymptote verticale à la courbe. C'est la définition. Vraie.
- B : si $\lim_{x \to \pm\infty} f(x) = b$, la droite $y = b$ est asymptote horizontale. C'est la définition. Vraie.

**Étape 2 — Éliminer C.**
Une fonction rationnelle n'admet pas toujours d'asymptote verticale. Par exemple $f(x) = x^2$, qui est une fonction rationnelle, est définie et continue sur $\mathbb{R}$ tout entier : elle n'a aucune asymptote verticale. C est fausse.

**Étape 3 — Éliminer D.**
La fonction $f(x) = x^2$ (rationnelle) n'a ni asymptote horizontale ni asymptote oblique en $+\infty$ : $f(x) \to +\infty$ et $\dfrac{f(x)}{x} = x \to +\infty$, donc la courbe est une branche parabolique. D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « La droite d'équation $x=a$ est une asymptote verticale à la courbe de $f$ lorsque $\lim_{x \to a} f(x) = \pm\infty$. » et la proposition B : « La droite d'équation $y=b$ est une asymptote horizontale à la courbe de $f$ lorsque $\lim_{x \to \pm\infty} f(x) = b$. ».`,
    r`**Étape 1 — Mettre en évidence les termes dominants.**
Pour $x \neq 0$,
$$\frac{2x+3}{x-1} = \frac{x\left(2 + \dfrac{3}{x}\right)}{x\left(1 - \dfrac{1}{x}\right)} = \frac{2 + \dfrac{3}{x}}{1 - \dfrac{1}{x}}.$$

**Étape 2 — Passer à la limite.**
Quand $x \to +\infty$, $\dfrac{3}{x} \to 0$ et $\dfrac{1}{x} \to 0$. Le quotient tend donc vers
$$\frac{2 + 0}{1 - 0} = 2.$$

**Étape 3 — Identifier la bonne réponse.**
La limite vaut $2$, ce qui correspond à la proposition C. Les propositions A, B et D sont donc fausses.

> **Conclusion.** La bonne réponse est la proposition C : « $2$ ».`,
    r`**Étape 1 — Effectuer la division euclidienne.**
On écrit
$$x^2+2x+3 = (x+1)(x+1) + 2 = (x+1)^2 + 2.$$
En divisant par $x+1$ (non nul), on obtient
$$f(x) = \frac{(x+1)^2+2}{x+1} = x+1 + \frac{2}{x+1}.$$

**Étape 2 — Passer à la limite.**
Quand $x \to \pm\infty$, $\dfrac{2}{x+1} \to 0$, donc
$$f(x) - (x+1) \longrightarrow 0.$$
La droite d'équation $y = x+1$ est donc asymptote oblique à la courbe de $f$ en $+\infty$ et en $-\infty$.

**Étape 3 — Identifier $b$.**
En comparant $y = x+1$ à $y = x+b$, on lit $b = 1$.

> **Conclusion.** On a $b = \boxed{1}$.`,
    r`**Étape 1 — Mettre en facteur le terme dominant.**
Pour $x > 0$,
$$\frac{\sqrt{x}+2}{x+1} = \frac{\sqrt{x}\left(1 + \dfrac{2}{\sqrt{x}}\right)}{x\left(1 + \dfrac{1}{x}\right)} = \frac{1}{\sqrt{x}} \times \frac{1 + \dfrac{2}{\sqrt{x}}}{1 + \dfrac{1}{x}}.$$

**Étape 2 — Passer à la limite.**
Quand $x \to +\infty$, $\dfrac{1}{\sqrt{x}} \to 0$, $\dfrac{2}{\sqrt{x}} \to 0$ et $\dfrac{1}{x} \to 0$. Le second facteur tend vers $1$, tandis que le premier tend vers $0$. Le produit tend donc vers $0$.

**Étape 3 — Identifier la bonne réponse.**
La limite vaut $0$, ce qui correspond à la proposition A. Les autres propositions sont fausses : en particulier la limite n'est pas $+\infty$, car le numérateur croît comme $\sqrt{x}$, bien plus lentement que le dénominateur qui croît comme $x$.

> **Conclusion.** La bonne réponse est la proposition A : « $0$ ».`,
    r`**Étape 1 — Étudier le signe des deux facteurs au voisinage de $1$.**
Pour $f(x) = \dfrac{x^2+1}{x^2-1}$, quand $x \to 1^+$, le numérateur tend vers $1^2+1 = 2 > 0$. Le dénominateur se factorise :
$$x^2-1 = (x-1)(x+1).$$
Pour $x > 1$ assez proche de $1$, $x-1 > 0$ et $x+1 \to 2 > 0$, donc $x^2-1 \to 0^+$.

**Étape 2 — Conclure sur la limite.**
Le quotient d'une quantité qui tend vers $2 > 0$ par une quantité qui tend vers $0^+$ tend vers $+\infty$ :
$$\lim_{x \to 1^+} \frac{x^2+1}{x^2-1} = +\infty.$$

**Étape 3 — Interpréter.**
La droite d'équation $x = 1$ est asymptote verticale à la courbe de $f$ (de même que $x = -1$).

> **Conclusion.** La réponse est « oui ».`,
    r`**Étape 1 — Multiplier par la quantité conjuguée.**
Pour $x > 0$,
$$\sqrt{x^2+1} - x = \frac{\left(\sqrt{x^2+1} - x\right)\left(\sqrt{x^2+1} + x\right)}{\sqrt{x^2+1} + x} = \frac{(x^2+1) - x^2}{\sqrt{x^2+1} + x} = \frac{1}{\sqrt{x^2+1} + x}.$$

**Étape 2 — Passer à la limite.**
Quand $x \to +\infty$, $\sqrt{x^2+1} \to +\infty$ et $x \to +\infty$, donc le dénominateur tend vers $+\infty$. Son inverse tend vers $0$ :
$$\lim_{x \to +\infty} \left(\sqrt{x^2+1} - x\right) = 0.$$

**Étape 3 — Conclure.**
La limite cherchée est $0$. On retiendra que la quantité conjuguée est l'outil naturel pour lever l'indétermination $+\infty - \infty$ avec une racine carrée.

> **Conclusion.** On a $\lim_{x \to +\infty} \big(\sqrt{x^2+1} - x\big) = \boxed{0}$.`,
    r`**Étape 1 — Effectuer la division euclidienne.**
On divise $2x^2-3x+3$ par $x-1$ :
$$2x^2-3x+3 = (x-1)(2x-1) + 2.$$
En effet, $(x-1)(2x-1) = 2x^2-3x+1$. Ainsi, pour $x \neq 1$,
$$f(x) = 2x-1 + \frac{2}{x-1}.$$

**Étape 2 — Asymptote verticale.**
Quand $x \to 1$, $\dfrac{2}{x-1} \to \pm\infty$ et $2x-1 \to 1$, donc $f(x) \to \pm\infty$. La droite $x = 1$ est asymptote verticale : A est vraie.

**Étape 3 — Asymptote oblique et autres propositions.**
Quand $x \to \pm\infty$, $\dfrac{2}{x-1} \to 0$, donc $f(x) - (2x-1) \to 0$. La droite $y = 2x-1$ est asymptote oblique en $+\infty$ et en $-\infty$ : B et D sont vraies. Par ailleurs $f(x) \to \pm\infty$ et non vers $2$, donc $y = 2$ n'est pas asymptote horizontale : C est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « La droite d'équation $x=1$ est une asymptote verticale à la courbe de $f$. », la proposition B : « La droite d'équation $y=2x-1$ est une asymptote oblique à la courbe de $f$ en $+\infty$ et en $-\infty$. » et la proposition D : « On a $\lim_{x \to +\infty} \big(f(x)-(2x-1)\big)=0$. ».`,
    r`**Étape 1 — Multiplier par la quantité conjuguée.**
Pour $x > 0$,
$$\sqrt{x^2+x} - x = \frac{\left(\sqrt{x^2+x} - x\right)\left(\sqrt{x^2+x} + x\right)}{\sqrt{x^2+x} + x} = \frac{x^2+x - x^2}{\sqrt{x^2+x} + x} = \frac{x}{\sqrt{x^2+x} + x}.$$

**Étape 2 — Factoriser par $x$.**
Pour $x > 0$, divisons numérateur et dénominateur par $x$ :
$$\frac{x}{\sqrt{x^2+x} + x} = \frac{1}{\sqrt{1 + \dfrac{1}{x}} + 1}.$$
Quand $x \to +\infty$, $\dfrac{1}{x} \to 0$, donc le dénominateur tend vers $\sqrt{1} + 1 = 2$.

**Étape 3 — Conclure.**
La limite vaut donc $\dfrac{1}{2} = 0{,}5$. On vérifie que la forme initiale était bien indéterminée ($+\infty - \infty$), et que la quantité conjuguée a permis de la lever.

> **Conclusion.** On a $\lim_{x \to +\infty} \big(\sqrt{x^2+x} - x\big) = \boxed{0{,}5}$.`,
    r`**Étape 1 — Étudier le signe du numérateur et du dénominateur.**
Pour $x \to 1^-$, le numérateur $x+2$ tend vers $1+2 = 3 > 0$, tandis que le dénominateur $x-1$ tend vers $0^-$ (car $x < 1$).

**Étape 2 — Conclure sur la limite.**
Le quotient d'une quantité positive par une quantité négative tendant vers $0$ tend vers $-\infty$ :
$$\lim_{x \to 1^-} \frac{x+2}{x-1} = -\infty.$$

**Étape 3 — Identifier la bonne réponse.**
La limite vaut $-\infty$, ce qui correspond à la proposition A. On vérifie aussi que $f(x) = 1 + \dfrac{3}{x-1}$ : quand $x \to 1^-$, $\dfrac{3}{x-1} \to -\infty$, d'où $f(x) \to -\infty$.

> **Conclusion.** La bonne réponse est la proposition A : « $-\infty$ ».`,
    r`**Étape 1 — Mettre $x^2$ en facteur.**
Pour $x \neq \pm 2$,
$$f(x) = \frac{3x^2+1}{x^2-4} = \frac{x^2\left(3 + \dfrac{1}{x^2}\right)}{x^2\left(1 - \dfrac{4}{x^2}\right)} = \frac{3 + \dfrac{1}{x^2}}{1 - \dfrac{4}{x^2}}.$$

**Étape 2 — Passer à la limite en $\pm\infty$.**
Quand $x \to +\infty$ ou $x \to -\infty$, on a $\dfrac{1}{x^2} \to 0$ et $\dfrac{4}{x^2} \to 0$. Donc
$$\lim_{x \to +\infty} f(x) = \lim_{x \to -\infty} f(x) = \frac{3 + 0}{1 - 0} = 3.$$

**Étape 3 — Reconnaître l'asymptote.**
La droite d'équation $y = 3$ est donc asymptote horizontale à la courbe de $f$ en $+\infty$ et en $-\infty$. (La courbe admet aussi les asymptotes verticales $x = 2$ et $x = -2$.)


> **Conclusion.** La réponse est « oui ».`,
    r`**Étape 1 — Simplifier l'expression de $f$.**
Pour $x \neq 0$,
$$f(x) = \frac{2x^2+1}{x} = \frac{2x^2}{x} + \frac{1}{x} = 2x + \frac{1}{x}.$$
En particulier $f(x) - 2x = \dfrac{1}{x}$ : C est vraie.

**Étape 2 — Asymptotes.**
- Quand $x \to 0^+$, $\dfrac{1}{x} \to +\infty$ et $2x \to 0$, donc $f(x) \to +\infty$. De même $f(x) \to -\infty$ quand $x \to 0^-$. La droite $x = 0$ est asymptote verticale : A est vraie.
- Quand $x \to \pm\infty$, $\dfrac{1}{x} \to 0$, donc $f(x) - 2x \to 0$. La droite $y = 2x$ est asymptote oblique en $+\infty$ et en $-\infty$ : B est vraie.

**Étape 3 — Éliminer D.**
Comme $f(x) = 2x + \dfrac{1}{x}$, on a $f(x) \to \pm\infty$ quand $x \to \pm\infty$, et non $0$. La droite $y = 0$ n'est pas asymptote horizontale : D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « La droite d'équation $x=0$ est une asymptote verticale à la courbe de $f$. », la proposition B : « La droite d'équation $y=2x$ est une asymptote oblique à la courbe de $f$ en $+\infty$ et en $-\infty$. » et la proposition C : « On a $f(x) - 2x = \dfrac{1}{x}$. ».`,
    r`**Étape 1 — Effectuer la division euclidienne.**
On divise $-2x^2+3x+5$ par $x+2$. Le terme dominant du quotient est $-2x$ :
$$(x+2)(-2x) = -2x^2-4x.$$
En soustrayant, il reste $7x+5$. Le terme suivant est $+7$ :
$$(x+2)\times 7 = 7x+14.$$
Le reste vaut alors $(7x+5) - (7x+14) = -9$.

**Étape 2 — Écrire la décomposition.**
On a donc
$$-2x^2+3x+5 = (x+2)(-2x+7) - 9,$$
d'où, pour $x \neq -2$,
$$f(x) = -2x+7 - \frac{9}{x+2}.$$

**Étape 3 — Identifier l'asymptote.**
Quand $x \to \pm\infty$, $\dfrac{9}{x+2} \to 0$, donc $f(x) - (-2x+7) \to 0$ : la courbe se rapproche de la droite d'équation $y = -2x+7$. C'est une asymptote oblique, et on lit $b = 7$.

> **Conclusion.** On a $b = \boxed{7}$.`,
    r`**Étape 1 — Résoudre l'inéquation $\dfrac{1}{x} \le \varepsilon$.**
Pour $x > 0$ et $\varepsilon > 0$, on a
$$0 < \frac{1}{x} \le \varepsilon \iff x \ge \frac{1}{\varepsilon}.$$
Le seuil naturel est donc $A = \dfrac{1}{\varepsilon}$.

**Étape 2 — Vérifier que $A = \dfrac{1}{\varepsilon}$ convient.**
Si $x \ge A = \dfrac{1}{\varepsilon} > 0$, alors en passant à l'inverse (les deux membres sont positifs), $0 < \dfrac{1}{x} \le \varepsilon$. La condition est bien garantie.

**Étape 3 — Écarter les autres valeurs.**
- $A = \varepsilon$ et $A = \varepsilon^2$ sont trop petits lorsque $\varepsilon$ est petit : avec $\varepsilon = \dfrac{1}{2}$, on a $A = \varepsilon = 0{,}5$, et pour $x = 1 \ge 0{,}5$ on obtient $\dfrac{1}{x} = 1 > 0{,}5 = \varepsilon$.
- $A = \dfrac{1}{\varepsilon^2}$ est trop petit lorsque $\varepsilon > 1$ : avec $\varepsilon = 2$, on a $A = \dfrac{1}{4}$, et pour $x = 0{,}3 \ge 0{,}25$ on obtient $\dfrac{1}{x} = \dfrac{10}{3} > 2 = \varepsilon$. Seule la valeur $A = \dfrac{1}{\varepsilon}$ fonctionne pour tout $\varepsilon > 0$.

> **Conclusion.** La bonne réponse est la proposition B : « $A = \dfrac{1}{\varepsilon}$ ».`,
    r`**Étape 1 — Multiplier par la quantité conjuguée.**
Pour $x > 0$,
$$\sqrt{x^2+3x+1} - x = \frac{\left(\sqrt{x^2+3x+1} - x\right)\left(\sqrt{x^2+3x+1} + x\right)}{\sqrt{x^2+3x+1} + x}.$$
Le numérateur devient
$$(x^2+3x+1) - x^2 = 3x+1.$$
Ainsi
$$\sqrt{x^2+3x+1} - x = \frac{3x+1}{\sqrt{x^2+3x+1} + x}.$$

**Étape 2 — Mettre $x$ en facteur.**
Pour $x > 0$, divisons numérateur et dénominateur par $x$ :
$$\frac{3x+1}{\sqrt{x^2+3x+1} + x} = \frac{3 + \dfrac{1}{x}}{\sqrt{1 + \dfrac{3}{x} + \dfrac{1}{x^2}} + 1}.$$

**Étape 3 — Passer à la limite.**
Quand $x \to +\infty$, les termes en $\dfrac{1}{x}$ et $\dfrac{1}{x^2}$ tendent vers $0$, donc l'expression tend vers
$$\frac{3 + 0}{\sqrt{1+0+0} + 1} = \frac{3}{2} = 1{,}5.$$

> **Conclusion.** On a $\lim_{x \to +\infty} \big(\sqrt{x^2+3x+1} - x\big) = \boxed{1{,}5}$.`,
    r`**Étape 1 — Chercher la pente de l'asymptote éventuelle.**
Pour $f(x) = x + \sqrt{x^2+1}$, on a
$$\frac{f(x)}{x} = 1 + \frac{\sqrt{x^2+1}}{x}.$$
Pour $x > 0$, $\dfrac{\sqrt{x^2+1}}{x} = \sqrt{1 + \dfrac{1}{x^2}} \to 1$. Donc
$$\lim_{x \to +\infty} \frac{f(x)}{x} = 1 + 1 = 2.$$
Si une asymptote oblique existe en $+\infty$, elle a pour équation $y = 2x + b$.

**Étape 2 — Chercher $b$.**
On calcule $f(x) - 2x = \sqrt{x^2+1} - x$ et on multiplie par la quantité conjuguée :
$$\sqrt{x^2+1} - x = \frac{(x^2+1) - x^2}{\sqrt{x^2+1} + x} = \frac{1}{\sqrt{x^2+1} + x}.$$
Quand $x \to +\infty$, le dénominateur tend vers $+\infty$, donc $f(x) - 2x \to 0$.

**Étape 3 — Conclure.**
La droite d'équation $y = 2x$ est asymptote oblique à la courbe de $f$ en $+\infty$. Une telle asymptote existe bien.

> **Conclusion.** La réponse est « oui ».`,
    r`**Étape 1 — Factoriser le numérateur.**
On remarque que $x = 1$ est racine de $x^2-3x+2$. Plus précisément,
$$x^2-3x+2 = (x-1)(x-2).$$
Ainsi, pour tout $x \neq 1$,
$$f(x) = \frac{(x-1)(x-2)}{x-1} = x-2.$$
La proposition C est vraie.

**Étape 2 — Étudier la limite en $1$ et l'asymptote éventuelle.**
Quand $x \to 1$, $f(x) = x-2 \to 1-2 = -1$. La limite est finie, donc la droite $x = 1$ n'est pas asymptote verticale : A est fausse, B est vraie.

**Étape 3 — Décrire la courbe.**
Pour $x \neq 1$, le point de la courbe est sur la droite $y = x-2$. En $x = 1$, $f$ n'est pas définie. La courbe est donc la droite $y = x-2$ privée du point de coordonnées $(1\,;\,-1)$ : D est vraie.

> **Conclusion.** Les bonnes réponses sont la proposition B : « On a $\lim_{x \to 1} f(x) = -1$. », la proposition C : « Pour tout $x \neq 1$, $f(x) = x - 2$. » et la proposition D : « La courbe de $f$ est la droite d'équation $y = x - 2$, privée du point de coordonnées $(1\,;\,-1)$. ».`,
    r`**Étape 1 — Effectuer la division euclidienne.**
On divise $x^2+ax+1$ par $x+1$. Le terme dominant du quotient est $x$ :
$$(x+1)x = x^2+x.$$
En soustrayant, il reste $(a-1)x+1$. Le terme suivant du quotient est $a-1$ :
$$(x+1)(a-1) = (a-1)x + (a-1).$$
Le reste vaut alors
$$((a-1)x+1) - ((a-1)x+(a-1)) = 2-a.$$

**Étape 2 — Écrire la décomposition.**
On a donc
$$x^2+ax+1 = (x+1)\big(x+(a-1)\big) + (2-a),$$
d'où, pour $x \neq -1$,
$$f(x) = x + (a-1) + \frac{2-a}{x+1}.$$

**Étape 3 — Identifier l'asymptote et résoudre.**
Quand $x \to \pm\infty$, $\dfrac{2-a}{x+1} \to 0$, donc la droite d'équation $y = x + (a-1)$ est asymptote oblique. L'énoncé impose l'asymptote $y = x+3$, donc
$$a - 1 = 3 \iff a = 4.$$
On peut vérifier : pour $a = 4$, $x^2+4x+1 = (x+1)(x+3) - 2$.

> **Conclusion.** On a $a = \boxed{4}$.`,
  ],
  "1re-etude-fonctions-p10-s5": [
    r`**Étape 1 — Dériver terme à terme.**
La fonction $f_m(x) = x^3 - 3mx + 1$ est un polynôme dérivable sur $\mathbb{R}$. La dérivée de $x^3$ est $3x^2$, celle de $-3mx$ est $-3m$ (car $m$ est une constante), et celle de $1$ est $0$. Ainsi
$$f_m'(x) = 3x^2 - 3m.$$

**Étape 2 — Factoriser si besoin.**
On peut aussi écrire
$$f_m'(x) = 3(x^2 - m).$$
L'étude du signe de $f_m'$ se ramènera donc à celle de $x^2 - m$, ce qui explique le rôle central du signe de $m$ dans la discussion.

**Étape 3 — Identifier la bonne réponse.**
L'expression obtenue correspond à la proposition A. Les propositions B, C et D comportent une erreur de coefficient ou de signe.

> **Conclusion.** La bonne réponse est la proposition A : « $3x^2 - 3m$ ».`,
    r`**Étape 1 — Vérifier l'emplacement du minimum.**
Pour $m = 4$, on a $f_4(x) = x^3 - 12x + 1$ et $f_4'(x) = 3x^2 - 12 = 3(x^2 - 4) = 3(x - 2)(x + 2)$. La dérivée s'annule en $-2$ et en $2$, et elle change de signe de négatif à positif en $x = 2$ : il s'agit bien d'un minimum local.

**Étape 2 — Calculer la valeur du minimum.**
On évalue $f_4$ en $x = 2$ :
$$f_4(2) = 2^3 - 12 \times 2 + 1 = 8 - 24 + 1 = -15.$$

**Étape 3 — Contrôler avec la formule générale.**
Pour $m > 0$, le minimum local vaut $f_m(\sqrt{m}) = 1 - 2m\sqrt{m}$. Avec $m = 4$, on obtient $1 - 2 \times 4 \times 2 = -15$, ce qui confirme le résultat.

> **Conclusion.** Le minimum local vaut $\boxed{-15}$.`,
    r`**Étape 1 — Étudier le signe de $f_m'$ quand $m < 0$.**
On a $f_m'(x) = 3(x^2 - m)$. Si $m < 0$, alors $-m > 0$, donc
$$x^2 - m = x^2 + (-m) \ge -m > 0$$
pour tout réel $x$. Ainsi $f_m'(x) > 0$ pour tout réel $x$.

**Étape 2 — Conclure sur les variations.**
La dérivée est strictement positive sur $\mathbb{R}$, donc $f_m$ est strictement croissante sur $\mathbb{R}$. La courbe ne présente ni maximum ni minimum local : elle traverse tout au plus l'axe des abscisses une seule fois.

**Étape 3 — Interpréter.**
Geométriquement, la dérivée $f_m'$ est strictement positive partout : les deux racines éventuelles $\pm\sqrt{m}$ n'existent pas lorsque $m < 0$, et le tableau de variations ne comporte qu'une seule flèche montante.

> **Conclusion.** La réponse est « oui ».`,
    r`**Étape 1 — Vérifier A et B.**
- A : $f_m'(x) = 3x^2 - 3m = 3(x^2 - m)$. Vraie.
- B : si $m < 0$, alors $x^2 - m > 0$ pour tout réel $x$, donc $f_m'(x) > 0$ sur $\mathbb{R}$. Vraie.

**Étape 2 — Vérifier C.**
Si $m > 0$, alors $f_m'(x) = 3(x - \sqrt{m})(x + \sqrt{m})$ s'annule en $-\sqrt{m}$ et $\sqrt{m}$, et change de signe en chacun de ces points : maximum local en $-\sqrt{m}$, minimum local en $\sqrt{m}$. La fonction admet bien deux extrema locaux. C est vraie.

**Étape 3 — Éliminer D.**
Pour $m = 0$, $f_0(x) = x^3 + 1$ et $f_0'(x) = 3x^2 \ge 0$, nulle seulement en $0$. La fonction $f_0$ est strictement croissante sur $\mathbb{R}$ : elle n'admet aucun extremum local, en particulier pas de minimum local en $0$. D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Pour tout réel $x$, $f_m'(x) = 3(x^2 - m)$. », la proposition B : « Si $m < 0$, alors $f_m'(x) > 0$ pour tout réel $x$. » et la proposition C : « Si $m > 0$, alors $f_m$ admet deux extrema locaux. ».`,
    r`**Étape 1 — Calculer la dérivée.**
Pour $m < 0$, on a $f_m'(x) = 3(x^2 - m)$. Comme $m < 0$, le nombre $-m$ est strictement positif et
$$x^2 - m = x^2 + (-m) > 0$$
pour tout réel $x$.

**Étape 2 — Dresser l'allure du tableau de variations.**
La dérivée $f_m'$ est strictement positive sur $\mathbb{R}$ tout entier. Le tableau de variations ne comporte donc qu'une seule ligne de flèche, montante de $-\infty$ à $+\infty$ : il n'y a aucun changement de signe de $f_m'$.

**Étape 3 — Identifier la bonne réponse.**
La fonction $f_m$ est strictement croissante sur $\mathbb{R}$, ce qui correspond à la proposition D. Les trois autres propositions décrivent des variations qui nécessiteraient l'existence de racines de $f_m'$, inexistantes ici.

> **Conclusion.** La bonne réponse est la proposition D : « $f_m$ est strictement croissante sur $\mathbb{R}$ ».`,
    r`**Étape 1 — Calculer et factoriser la dérivée.**
Pour $f_9(x) = x^3 - 27x + 1$, on a
$$f_9'(x) = 3x^2 - 27 = 3(x^2 - 9) = 3(x - 3)(x + 3).$$
La dérivée s'annule donc en $x = -3$ et en $x = 3$.

**Étape 2 — Étudier le signe de $f_9'$.**
Le trinôme $3(x-3)(x+3)$ est positif à l'extérieur des racines et négatif entre elles :
- $f_9'(x) > 0$ sur $]-\infty\,;\,-3[$ et sur $]3\,;\,+\infty[$ ;
- $f_9'(x) < 0$ sur $]-3\,;\,3[$.

**Étape 3 — Identifier le maximum local.**
La fonction $f_9$ croît puis décroît en $x = -3$ : elle y admet un maximum local. L'abscisse cherchée est donc $x_0 = -3$ (et le maximum vaut $f_9(-3) = -27 + 81 + 1 = 55$).

> **Conclusion.** On a $x_0 = \boxed{-3}$.`,
    r`**Étape 1 — Calculer la dérivée.**
Pour $g_m(x) = x^2 - 2mx + 1$, on a
$$g_m'(x) = 2x - 2m = 2(x - m).$$

**Étape 2 — Identifier le minimum.**
La dérivée s'annule en $x = m$, est négative pour $x < m$ et positive pour $x > m$. La fonction $g_m$ est donc décroissante sur $]-\infty\,;\,m]$ et croissante sur $[m\,;\,+\infty[$ : elle admet un minimum en $x = m$.

**Étape 3 — Calculer ce minimum.**
On évalue :
$$g_m(m) = m^2 - 2m \times m + 1 = m^2 - 2m^2 + 1 = 1 - m^2.$$
On peut aussi reconnaître la forme canonique $g_m(x) = (x - m)^2 + 1 - m^2$.

> **Conclusion.** La bonne réponse est la proposition C : « $1 - m^2$ ».`,
    r`**Étape 1 — Calculer la dérivée de $h_m$.**
Pour $h_m(x) = x + \dfrac{m}{x}$ sur $]0\,;\,+\infty[$, on a
$$h_m'(x) = 1 - \frac{m}{x^2} = \frac{x^2 - m}{x^2}.$$

**Étape 2 — Étudier le signe de $h_m'$.**
Comme $x^2 > 0$ et $m > 0$, le signe de $h_m'(x)$ est celui de $x^2 - m = (x - \sqrt{m})(x + \sqrt{m})$. Sur $]0\,;\,+\infty[$ :
- si $0 < x < \sqrt{m}$, alors $x^2 - m < 0$, donc $h_m'(x) < 0$ ;
- si $x > \sqrt{m}$, alors $x^2 - m > 0$, donc $h_m'(x) > 0$.

**Étape 3 — Conclure.**
La fonction $h_m$ est strictement décroissante sur $]0\,;\,\sqrt{m}]$ puis strictement croissante sur $[\sqrt{m}\,;\,+\infty[$ : elle admet bien un minimum en $x = \sqrt{m}$, de valeur $h_m(\sqrt{m}) = \sqrt{m} + \dfrac{m}{\sqrt{m}} = 2\sqrt{m}$.

> **Conclusion.** La réponse est « oui ».`,
    r`**Étape 1 — Vérifier A et B.**
- A : pour $m > 0$, $f_m'(x) = 3(x^2 - m) = 3(x - \sqrt{m})(x + \sqrt{m})$, qui s'annule bien en $-\sqrt{m}$ et en $\sqrt{m}$. Vraie.
- B : $f_m'$ est du signe de $x^2 - m$, donc positif à l'extérieur de $[-\sqrt{m}\,;\,\sqrt{m}]$ et négatif à l'intérieur. En $-\sqrt{m}$, la dérivée passe du signe $+$ au signe $-$ : c'est un maximum local. En $\sqrt{m}$, elle passe du signe $-$ au signe $+$ : c'est un minimum local. B est fausse.

**Étape 2 — Vérifier C.**
Le minimum local est atteint en $x = \sqrt{m}$ :
$$f_m(\sqrt{m}) = (\sqrt{m})^3 - 3m\sqrt{m} + 1 = m\sqrt{m} - 3m\sqrt{m} + 1 = 1 - 2m\sqrt{m}.$$
C est vraie.

**Étape 3 — Vérifier D.**
Le maximum local est atteint en $x = -\sqrt{m}$ :
$$f_m(-\sqrt{m}) = -m\sqrt{m} + 3m\sqrt{m} + 1 = 1 + 2m\sqrt{m}.$$
D est vraie.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $f_m'$ s'annule en $-\sqrt{m}$ et en $\sqrt{m}$. », la proposition C : « Le minimum local de $f_m$ vaut $1 - 2m\sqrt{m}$. » et la proposition D : « Le maximum local de $f_m$ vaut $1 + 2m\sqrt{m}$. ».`,
    r`**Étape 1 — Écrire l'équation du minimum local.**
Pour $m > 0$, le minimum local de $f_m$ vaut $1 - 2m\sqrt{m}$. On cherche $m > 0$ tel que
$$1 - 2m\sqrt{m} = -15.$$

**Étape 2 — Résoudre l'équation.**
On isole le terme en $m$ :
$$-2m\sqrt{m} = -16 \iff m\sqrt{m} = 8.$$
Or $m\sqrt{m} = m^{3/2}$. En élevant au carré (les deux membres sont positifs) :
$$m^3 = 64, \quad \text{donc} \quad m = 4.$$
On peut aussi remarquer directement que $4\sqrt{4} = 4 \times 2 = 8$.

**Étape 3 — Vérifier.**
Pour $m = 4$, le minimum local vaut $1 - 2 \times 4 \times \sqrt{4} = 1 - 16 = -15$, comme demandé. La solution $m = 4$ est bien positive et unique.

> **Conclusion.** La valeur cherchée est $m = \boxed{4}$.`,
    r`**Étape 1 — Exprimer l'écart des abscisses.**
Pour $m > 0$, les deux extrema locaux de $f_m$ ont pour abscisses $-\sqrt{m}$ et $\sqrt{m}$, avec $-\sqrt{m} < \sqrt{m}$. Leur écart vaut donc
$$\sqrt{m} - (-\sqrt{m}) = 2\sqrt{m}.$$

**Étape 2 — Résoudre l'équation.**
On cherche $m > 0$ tel que
$$2\sqrt{m} = 4 \iff \sqrt{m} = 2 \iff m = 4.$$

**Étape 3 — Vérifier.**
Pour $m = 4$, les extrema sont en $x = -2$ et $x = 2$, et l'écart vaut $2 - (-2) = 4$. La valeur $m = 4$ convient, et c'est la seule puisque $\sqrt{m}$ est strictement croissante sur $]0\,;\,+\infty[$.

> **Conclusion.** La valeur cherchée est $m = \boxed{4}$.`,
    r`**Étape 1 — Étudier la fonction $x \mapsto x^3 - 3x + m$.**
Posons $\varphi(x) = x^3 - 3x + m$. On a
$$\varphi'(x) = 3x^2 - 3 = 3(x - 1)(x + 1).$$
La fonction $\varphi$ est donc croissante sur $]-\infty\,;\,-1]$, décroissante sur $[-1\,;\,1]$ et croissante sur $[1\,;\,+\infty[$. Elle admet un maximum local en $-1$ et un minimum local en $1$.

**Étape 2 — Calculer les valeurs des extrema.**
$$\varphi(-1) = -1 + 3 + m = m + 2, \qquad \varphi(1) = 1 - 3 + m = m - 2.$$
De plus $\lim_{x \to -\infty} \varphi(x) = -\infty$ et $\lim_{x \to +\infty} \varphi(x) = +\infty$.

**Étape 3 — Conditionner le nombre de racines.**
La courbe traverse l'axe des abscisses trois fois si et seulement si le maximum est strictement positif et le minimum strictement négatif :
$$m + 2 > 0 \quad \text{et} \quad m - 2 < 0, \quad \text{soit} \quad -2 < m < 2.$$
Avec l'hypothèse $m > 0$, la condition devient $0 < m < 2$.

> **Conclusion.** La bonne réponse est la proposition D : « $0 < m < 2$ ».`,
    r`**Étape 1 — Calculer la dérivée.**
Pour $m > 0$ et $f_m(x) = x^3 - 3mx + 1$, on a
$$f_m'(x) = 3x^2 - 3m = 3(x^2 - m).$$

**Étape 2 — Étudier le signe sur $[\sqrt{m}\,;\,+\infty[$.**
Soit $x \in [\sqrt{m}\,;\,+\infty[$, donc $x \ge \sqrt{m} > 0$. Alors $x^2 \ge m$, avec égalité seulement en $x = \sqrt{m}$. On en déduit $f_m'(x) \ge 0$ sur l'intervalle, et même $f_m'(x) > 0$ pour tout $x > \sqrt{m}$.

**Étape 3 — Conclure.**
La dérivée est strictement positive sur $]\sqrt{m}\,;\,+\infty[$, donc $f_m$ est strictement croissante sur $[\sqrt{m}\,;\,+\infty[$. (Le point isolé $\sqrt{m}$, où la dérivée s'annule, ne crée pas de palier.)

> **Conclusion.** La réponse est « oui ».`,
    r`**Étape 1 — Vérifier A et D.**
- A : la dérivée de $h_m(x) = x + \dfrac{m}{x}$ est $h_m'(x) = 1 - \dfrac{m}{x^2}$, et non $1 + \dfrac{m}{x^2}$ (la dérivée de $\dfrac{m}{x}$ est $-\dfrac{m}{x^2}$). A est fausse.
- D : quand $x \to 0^+$, $x \to 0$ et $\dfrac{m}{x} \to +\infty$ car $m > 0$. Donc $h_m(x) \to +\infty$. D est vraie.

**Étape 2 — Vérifier B.**
On a
$$h_m'(x) = 1 - \frac{m}{x^2} = \frac{x^2 - m}{x^2}.$$
Pour $x \in ]0\,;\,\sqrt{m}[$, $x^2 < m$, donc $x^2 - m < 0$ et $h_m'(x) < 0$. La fonction $h_m$ est strictement décroissante sur $]0\,;\,\sqrt{m}]$. B est vraie.

**Étape 3 — Vérifier C.**
En $x = \sqrt{m}$ :
$$h_m(\sqrt{m}) = \sqrt{m} + \frac{m}{\sqrt{m}} = \sqrt{m} + \sqrt{m} = 2\sqrt{m}.$$
C est vraie.

> **Conclusion.** Les bonnes réponses sont la proposition B : « $h_m$ est strictement décroissante sur $]0\,;\,\sqrt{m}]$. », la proposition C : « $h_m(\sqrt{m}) = 2\sqrt{m}$. » et la proposition D : « On a $\lim_{x \to 0^+} h_m(x) = +\infty$. ».`,
    r`**Étape 1 — Écrire l'équation portant sur $m$.**
Pour $m > 0$, le minimum local de $f_m$ vaut $1 - 2m\sqrt{m}$. On cherche $m > 0$ tel que
$$1 - 2m\sqrt{m} = 0.$$

**Étape 2 — Isoler $m$.**
On obtient
$$2m\sqrt{m} = 1 \iff m\sqrt{m} = \frac{1}{2} \iff m^{3/2} = \frac{1}{2}.$$
En élevant au carré : $m^3 = \dfrac{1}{4}$, donc
$$m = \left(\frac{1}{4}\right)^{1/3} = 2^{-2/3} = \frac{1}{2^{2/3}}.$$

**Étape 3 — Donner une valeur arrondie.**
On a $2^{2/3} = (2^2)^{1/3} = 4^{1/3} \approx 1{,}5874$, donc
$$m = \frac{1}{4^{1/3}} \approx 0{,}62996.$$
Arrondi à $10^{-2}$ près, cela donne $m \approx 0{,}63$. On vérifie qu'une valeur positive et une seule convient, car $m \mapsto m^{3/2}$ est strictement croissante sur $]0\,;\,+\infty[$.

> **Conclusion.** La valeur arrondie à $10^{-2}$ près est $m \approx \boxed{0{,}63}$.`,
    r`**Étape 1 — Poser le produit.**
Pour $m > 0$, le maximum local vaut $1 + 2m\sqrt{m}$ et le minimum local vaut $1 - 2m\sqrt{m}$. Leur produit est
$$\big(1 + 2m\sqrt{m}\big)\big(1 - 2m\sqrt{m}\big).$$

**Étape 2 — Reconnaître une identité remarquable.**
C'est la forme $(a + b)(a - b) = a^2 - b^2$ avec $a = 1$ et $b = 2m\sqrt{m}$. Donc
$$\big(1 + 2m\sqrt{m}\big)\big(1 - 2m\sqrt{m}\big) = 1^2 - \big(2m\sqrt{m}\big)^2.$$

**Étape 3 — Calculer le carré.**
On a
$$\big(2m\sqrt{m}\big)^2 = 4m^2 \times (\sqrt{m})^2 = 4m^2 \times m = 4m^3.$$
Le produit vaut donc $1 - 4m^3$. On remarque que ce produit est strictement négatif dès que $m > 4^{-1/3}$ : le minimum local est alors négatif, tandis que le maximum reste positif.

> **Conclusion.** La bonne réponse est la proposition B : « $1 - 4m^3$ ».`,
    r`**Étape 1 — Identifier le plus grand extremum local.**
Pour $m > 0$, le maximum local vaut $1 + 2m\sqrt{m} > 1$ et le minimum local vaut $1 - 2m\sqrt{m} < 1$. Seul le maximum local peut donc être égal à $9$.

**Étape 2 — Résoudre l'équation.**
On cherche $m > 0$ tel que
$$1 + 2m\sqrt{m} = 9 \iff 2m\sqrt{m} = 8 \iff m\sqrt{m} = 4 \iff m^{3/2} = 4.$$
En élevant au carré : $m^3 = 16$, donc
$$m = 16^{1/3} = 2^{4/3} = 2 \times 2^{1/3}.$$

**Étape 3 — Donner une valeur arrondie.**
On a $2^{1/3} \approx 1{,}2599$, donc
$$m \approx 2 \times 1{,}2599 = 2{,}5198.$$
Arrondi à $10^{-2}$ près, cela donne $m \approx 2{,}52$. La solution est unique car $m \mapsto m^{3/2}$ est strictement croissante sur $]0\,;\,+\infty[$.

> **Conclusion.** La valeur arrondie à $10^{-2}$ près est $m \approx \boxed{2{,}52}$.`,
    r`**Étape 1 — Rappeler les extrema de $f_m$.**
Pour $m > 0$, $f_m$ admet un maximum local en $-\sqrt{m}$ de valeur $1 + 2m\sqrt{m}$ et un minimum local en $\sqrt{m}$ de valeur $1 - 2m\sqrt{m}$. De plus $\lim_{x \to -\infty} f_m(x) = -\infty$ et $\lim_{x \to +\infty} f_m(x) = +\infty$.

**Étape 2 — Conditionner l'existence de trois racines.**
La fonction $f_m$ est croissante sur $]-\infty\,;\,-\sqrt{m}]$, décroissante sur $[-\sqrt{m}\,;\,\sqrt{m}]$ et croissante sur $[\sqrt{m}\,;\,+\infty[$. L'équation $f_m(x) = 0$ admet trois solutions distinctes si et seulement si le minimum local est strictement négatif, c'est-à-dire
$$1 - 2m\sqrt{m} < 0 \iff m\sqrt{m} > \frac{1}{2} \iff m > 2^{-2/3}.$$

**Étape 3 — Donner un contre-exemple.**
Pour $m = \dfrac{1}{100}$, on a $2m\sqrt{m} = 2 \times 0{,}01 \times 0{,}1 = 0{,}002$, donc le minimum local vaut $0{,}998 > 0$. La fonction $f_m$ est alors strictement positive sur $\mathbb{R}$ : l'équation $f_m(x) = 0$ n'admet aucune solution. L'affirmation est donc fausse en général.

> **Conclusion.** La réponse est « non ».`,
    r`**Étape 1 — Vérifier A, B et D.**
- A : $f_m'$ est du signe de $x^2 - m$, positif sur $]-\infty\,;\,-\sqrt{m}[$, négatif sur $]-\sqrt{m}\,;\,\sqrt{m}[$. En $-\sqrt{m}$, la dérivée passe de $+$ à $-$ : maximum local, de valeur $f_m(-\sqrt{m}) = -m\sqrt{m} + 3m\sqrt{m} + 1 = 1 + 2m\sqrt{m}$. Vraie.
- B : en $\sqrt{m}$, la dérivée passe de $-$ à $+$ : minimum local, de valeur $f_m(\sqrt{m}) = m\sqrt{m} - 3m\sqrt{m} + 1 = 1 - 2m\sqrt{m}$. Vraie.
- D : $3(x - \sqrt{m})(x + \sqrt{m}) = 3(x^2 - m) = 3x^2 - 3m = f_m'(x)$. Vraie.

**Étape 2 — Éliminer C.**
Sur $[-\sqrt{m}\,;\,\sqrt{m}]$, on a $x^2 \le m$, donc $f_m'(x) \le 0$ : la fonction $f_m$ est décroissante et non croissante sur cet intervalle. C est fausse.

**Étape 3 — Conclure.**
Les propositions vraies sont donc A, B et D.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $f_m$ admet un maximum local en $x = -\sqrt{m}$, de valeur $1 + 2m\sqrt{m}$. », la proposition B : « $f_m$ admet un minimum local en $x = \sqrt{m}$, de valeur $1 - 2m\sqrt{m}$. » et la proposition D : « Pour tout réel $x$, $f_m'(x) = 3(x - \sqrt{m})(x + \sqrt{m})$. ».`,
    r`**Étape 1 — Calculer la dérivée de $g_m$.**
Pour $g_m(x) = x^2 + \dfrac{m}{x}$ sur $]0\,;\,+\infty[$,
$$g_m'(x) = 2x - \frac{m}{x^2} = \frac{2x^3 - m}{x^2}.$$

**Étape 2 — Déterminer le minimum.**
Comme $x^2 > 0$, $g_m'(x)$ a le signe de $2x^3 - m$. En posant
$$x_0 = \left(\frac{m}{2}\right)^{1/3} > 0,$$
on a $g_m'(x) < 0$ pour $0 < x < x_0$ et $g_m'(x) > 0$ pour $x > x_0$ : $g_m$ admet un minimum en $x_0$.

**Étape 3 — Calculer la valeur du minimum.**
On utilise $m = 2x_0^3$, donc $\dfrac{m}{x_0} = 2x_0^2$. Ainsi
$$g_m(x_0) = x_0^2 + \frac{m}{x_0} = x_0^2 + 2x_0^2 = 3x_0^2 = 3\left(\frac{m}{2}\right)^{2/3}.$$
La condition $g_m(x_0) = 3$ donne
$$3\left(\frac{m}{2}\right)^{2/3} = 3 \iff \left(\frac{m}{2}\right)^{2/3} = 1 \iff \frac{m}{2} = 1 \iff m = 2.$$

> **Conclusion.** La valeur cherchée est $m = \boxed{2}$.`,
  ],
  "1re-etude-fonctions-p11-s0": [
    r`**Étape 1 — Rappeler le lien entre dérivée et variations.**
Sur un intervalle $I$, si $f$ est dérivable et si $f'(x) > 0$ pour tout $x \in I$, alors $f$ est strictement croissante sur $I$.

**Étape 2 — Comparer avec les autres propositions.**
L'hypothèse $f' \ge 0$ donne la croissance (au sens large) ; avec $f' \le 0$ on obtient la décroissance ; $f' = 0$ donnerait la constance. Ici $f' > 0$ partout, ce qui exclut toute constance et même tout palier.

**Étape 3 — Conclure.**
La proposition B est correcte. A et C sont fausses, et D est incomplète : $f$ est en fait strictement croissante.

> **Conclusion.** La bonne réponse est la proposition B : « $f$ est strictement croissante sur $I$. ».`,
    r`**Étape 1 — Interpréter $f' = 0$ sur $I$.**
Le formulaire indique que si $f' = 0$ sur un intervalle $I$, alors $f$ est constante sur $I$.

**Étape 2 — Justifier.**
Pour tous réels $a$ et $b$ de $I$ avec $a < b$, l'égalité des accroissements finis donne $f(b) - f(a) = f'(c)(b - a)$ pour un certain $c \in ]a\,;\,b[$. Comme $f'(c) = 0$, on obtient $f(b) = f(a)$ : la fonction prend la même valeur en tout point de $I$.

**Étape 3 — Conclure.**
La fonction $f$ est bien constante sur $I$.

> **Conclusion.** La réponse est « oui ».`,
    r`**Étape 1 — Calculer $f'(x)$.**
La fonction $f(x) = -2x^2 + 8x + 1$ est dérivable sur $\mathbb{R}$ et
$$f'(x) = -2 \times 2x + 8 = -4x + 8.$$

**Étape 2 — Résoudre $f'(x) = 0$.**
$$-4x + 8 = 0 \iff 4x = 8 \iff x = 2.$$

**Étape 3 — Contrôler le signe.**
Pour $x < 2$, $-4x + 8 > 0$ donc $f' > 0$ ; pour $x > 2$, $f' < 0$. La dérivée change bien de signe en $x = 2$, ce qui correspond à un maximum de $f$.

> **Conclusion.** La dérivée s'annule pour $x = \boxed{2}$.`,
    r`**Étape 1 — Justifier A, B et D.**
Ce sont les trois implications du formulaire : si $f' \ge 0$ sur $I$, alors $f$ est croissante sur $I$ ; si $f' \le 0$ sur $I$, alors $f$ est décroissante sur $I$ ; si $f' = 0$ sur $I$, alors $f$ est constante sur $I$. A, B et D sont vraies.

**Étape 2 — Réfuter C.**
Le sens réciproque est faux avec une inégalité stricte. Si $f$ est dérivable et décroissante sur $I$, on sait seulement que $f'(x) \le 0$ sur $I$. Par exemple, $f(x) = -x^3$ est strictement décroissante sur $\mathbb{R}$, mais $f'(0) = 0$ : la dérivée n'est pas strictement négative partout. C est fausse.

**Étape 3 — Conclure.**
Les trois affirmations correctes sont A, B et D.

> **Conclusion.** Les bonnes réponses sont les propositions A : « Si $f' \ge 0$ sur $I$, alors $f$ est croissante sur $I$. », B : « Si $f' \le 0$ sur $I$, alors $f$ est décroissante sur $I$. » et D : « Si $f' = 0$ sur $I$, alors $f$ est constante sur $I$. ».`,
    r`**Étape 1 — Dériver terme à terme.**
La fonction $f(x) = x^2 - 2x + 3$ est dérivable sur $\mathbb{R}$ : la dérivée de $x^2$ est $2x$, celle de $-2x$ est $-2$, et celle de la constante $3$ est $0$.

**Étape 2 — Écrire $f'(x)$.**
$$f'(x) = 2x - 2.$$

**Étape 3 — Contrôler le signe.**
$f'(x) \ge 0 \iff 2x \ge 2 \iff x \ge 1$, et $f'(x) \le 0 \iff x \le 1$. La fonction $f$ est donc décroissante sur $]-\infty\,;\,1]$ puis croissante sur $[1\,;\,+\infty[$ : c'est cohérent avec l'allure d'une parabole tournée vers le haut.

> **Conclusion.** La fonction dérivée est $f'(x) = \boxed{2x-2}$.`,
    r`**Étape 1 — Appliquer le formulaire.**
La dérivée $f'$ est positive sur $\mathbb{R}$, et elle ne s'annule qu'en $x = 1$ et $x = 2$, c'est-à-dire en des points isolés. C'est le cas « $f' \ge 0$ avec annulations isolées » : $f$ est strictement croissante sur $\mathbb{R}$.

**Étape 2 — Éliminer les autres propositions.**
A est fausse : $f'$ n'est pas identiquement nulle. B est fausse : $f' \ge 0$ ne donne pas la décroissance. D est fausse : $f$ est monotone, puisqu'elle est croissante sur $\mathbb{R}$ tout entier.

**Étape 3 — Conclure.**
La seule affirmation vraie est la proposition C.

> **Conclusion.** La bonne réponse est la proposition C : « $f$ est strictement croissante sur $\mathbb{R}$. ».`,
    r`**Étape 1 — Calculer $f'(x)$.**
La fonction $f(x) = x^3 - 3x$ est dérivable sur $\mathbb{R}$ et
$$f'(x) = 3x^2 - 3 = 3(x^2 - 1) = 3(x-1)(x+1).$$

**Étape 2 — Résoudre $f'(x) = 0$.**
$$3(x-1)(x+1) = 0 \iff x = 1 \text{ ou } x = -1.$$
La valeur strictement positive est donc $x = 1$.

**Étape 3 — Contrôler le signe.**
$f'(x) > 0$ pour $x < -1$ ou $x > 1$, et $f'(x) < 0$ pour $-1 < x < 1$. En $x = 1$, $f'$ passe de négatif à positif : $f$ admet un minimum local en $1$.

> **Conclusion.** La dérivée s'annule pour $x = \boxed{1}$ (valeur positive).`,
    r`**Étape 1 — Calculer $f'(x)$.**
La fonction $f(x) = x^3$ est dérivable sur $\mathbb{R}$ et $f'(x) = 3x^2$.

**Étape 2 — Étudier le signe de $f'$.**
Pour tout réel $x$, $x^2 \ge 0$, donc $f'(x) = 3x^2 \ge 0$. La dérivée s'annule uniquement en $x = 0$ : c'est une annulation isolée.

**Étape 3 — Conclure.**
$f' \ge 0$ sur $\mathbb{R}$ avec des annulations isolées : $f$ est strictement croissante sur $\mathbb{R}$. On le vérifie directement : si $a < b$, alors $a^3 < b^3$.

> **Conclusion.** La réponse est « oui ».`,
    r`**Étape 1 — Dériver.**
Pour $x \neq 0$, $f(x) = x + \frac{1}{x}$, donc
$$f'(x) = 1 - \frac{1}{x^2}.$$

**Étape 2 — Mettre au même dénominateur.**
$$f'(x) = \frac{x^2 - 1}{x^2}.$$

**Étape 3 — Contrôler le signe.**
Pour $x \neq 0$, $x^2 > 0$ : le signe de $f'$ est celui de $x^2 - 1 = (x-1)(x+1)$. Ainsi $f' > 0$ sur $]-\infty\,;\,-1[$ et sur $]1\,;\,+\infty[$, et $f' < 0$ sur $]-1\,;\,0[$ et sur $]0\,;\,1[$.

> **Conclusion.** On a $f'(x) = \boxed{(x^2-1)/x^2}$.`,
    r`**Étape 1 — Justifier A et C.**
Pour $x \neq 0$, $f'(x) = -\frac{1}{x^2} < 0$. Sur chacun des intervalles $]-\infty\,;\,0[$ et $]0\,;\,+\infty[$, séparément, $f$ est donc strictement décroissante. A et C sont vraies.

**Étape 2 — Réfuter B.**
Il est interdit de réunir les deux intervalles qui encadrent la valeur interdite $0$. D'ailleurs $f(-1) = -1$ et $f(1) = 1$ : on a $-1 < 1$ mais $f(-1) < f(1)$, donc $f$ n'est pas décroissante sur $\mathbb{R}^*$. B est fausse.

**Étape 3 — Réfuter D.**
Le signe de $f'$ s'étudie intervalle par intervalle, jamais sur une réunion d'intervalles qui enjambe une valeur interdite. D est fausse.

> **Conclusion.** Les bonnes réponses sont les propositions A : « $f$ est strictement décroissante sur $]-\infty\,;\,0[$ et sur $]0\,;\,+\infty[$. » et C : « Pour tout $x \neq 0$, $f'(x) = -\dfrac{1}{x^2} < 0$. ».`,
    r`**Étape 1 — Étudier le signe de $f'(x)$.**
On a $f'(x) = x(x^2-1) = x(x-1)(x+1)$. Le produit s'annule en $-1$, $0$ et $1$. En étudiant le signe de chaque facteur :
- sur $]-\infty\,;\,-1[$ : $x < 0$, $x-1 < 0$, $x+1 < 0$, le produit est négatif ;
- sur $]-1\,;\,0[$ : $x < 0$, $x-1 < 0$, $x+1 > 0$, le produit est positif ;
- sur $]0\,;\,1[$ : $x > 0$, $x-1 < 0$, $x+1 > 0$, le produit est négatif ;
- sur $]1\,;\,+\infty[$ : les trois facteurs sont positifs, le produit est positif.

**Étape 2 — En déduire les variations.**
$f$ est strictement décroissante sur $]-\infty\,;\,-1]$, strictement croissante sur $[-1\,;\,0]$, strictement décroissante sur $[0\,;\,1]$ et strictement croissante sur $[1\,;\,+\infty[$.

**Étape 3 — Conclure.**
La seule affirmation conforme à ces variations est A : B est fausse car $f$ décroît sur $[0\,;\,1]$, C est fausse car $f$ croît sur $[1\,;\,+\infty[$, et D est fausse car $f$ n'est pas croissante sur $\mathbb{R}$.

> **Conclusion.** La bonne réponse est la proposition A : « $f$ est strictement croissante sur $[-1\,;\,0]$ et sur $[1\,;\,+\infty[$. ».`,
    r`**Étape 1 — Calculer $f'(x)$.**
Pour $x > 0$, $f(x) = x + \frac{9}{x}$, donc
$$f'(x) = 1 - \frac{9}{x^2} = \frac{x^2 - 9}{x^2} = \frac{(x-3)(x+3)}{x^2}.$$

**Étape 2 — Résoudre sur $]0\,;\,+\infty[$.**
Pour $x > 0$, $x^2 > 0$ et $x + 3 > 0$, donc $f'(x)$ a le signe de $x - 3$. Ainsi $f'(x) = 0 \iff x = 3$.

**Étape 3 — Contrôler le signe.**
Pour $0 < x < 3$, $f'(x) < 0$ ; pour $x > 3$, $f'(x) > 0$. La fonction $f$ est décroissante sur $]0\,;\,3]$ puis croissante sur $[3\,;\,+\infty[$ : $x = 3$ donne le minimum de $f$.

> **Conclusion.** La dérivée s'annule pour $x = \boxed{3}$.`,
    r`**Étape 1 — Énoncer la règle du formulaire.**
Si $f' \ge 0$ sur un intervalle $I$ et si les annulations de $f'$ sont isolées (par exemple en un nombre fini de points), alors $f$ est strictement croissante sur $I$.

**Étape 2 — Appliquer l'hypothèse.**
Ici $f$ est dérivable sur $\mathbb{R}$, $f'(x) \ge 0$ pour tout réel $x$, et $f'$ ne s'annule qu'en un nombre fini de points : les annulations sont bien isolées.

**Étape 3 — Conclure.**
La règle s'applique : $f$ est strictement croissante sur $\mathbb{R}$. Une annulation isolée de la dérivée ne crée pas de palier, comme le montre $x^3$ en $0$.

> **Conclusion.** La réponse est « oui ».`,
    r`**Étape 1 — Simplifier l'expression de $f$.**
Pour $x \neq 0$, $f(x) = \frac{x^2+3}{x} = x + \frac{3}{x}$.

**Étape 2 — Dériver.**
$$f'(x) = 1 - \frac{3}{x^2} = \frac{x^2 - 3}{x^2}.$$

**Étape 3 — Contrôler le signe.**
Pour $x \neq 0$, $x^2 > 0$ : le signe de $f'$ est celui de $x^2 - 3 = (x-\sqrt{3})(x+\sqrt{3})$. Donc $f' > 0$ sur $]-\infty\,;\,-\sqrt{3}[$ et sur $]\sqrt{3}\,;\,+\infty[$, et $f' < 0$ sur $]-\sqrt{3}\,;\,0[$ et sur $]0\,;\,\sqrt{3}[$.

> **Conclusion.** On a $f'(x) = \boxed{(x^2-3)/x^2}$.`,
    r`**Étape 1 — Justifier A et B.**
Pour A : $f' \ge 0$ sur $I$ et $f'$ ne s'annule qu'en un seul point de $I$, qui est une annulation isolée ; donc $f$ est strictement croissante sur $I$. A est vraie.
Pour B : c'est le sens direct du formulaire, si $f$ est dérivable et croissante sur $I$, alors $f'(x) \ge 0$ pour tout $x \in I$. B est vraie.

**Étape 2 — Réfuter C.**
L'hypothèse $f'(x) \le 0$ sur $I$ donne la décroissance au sens large, pas la stricte décroissance. Par exemple, la fonction constante $f(x) = 5$ vérifie $f' = 0 \le 0$ sur $I$ sans être strictement décroissante. C est fausse.

**Étape 3 — Réfuter D.**
La dérivée peut s'annuler sur une partie seulement de $I$. Par exemple, la fonction définie par $f(x) = 0$ pour $x \le 0$ et $f(x) = x^2$ pour $x \ge 0$ est dérivable et croissante sur $\mathbb{R}$, non strictement croissante (constante sur $]-\infty\,;\,0]$), et $f'(x) = 0$ seulement pour $x \le 0$, pas sur tout $\mathbb{R}$. D est fausse.

> **Conclusion.** Les bonnes réponses sont les propositions A : « Si $f' \ge 0$ sur $I$ et si $f'$ s'annule en un seul point de $I$, alors $f$ est strictement croissante sur $I$. » et B : « Si $f$ est dérivable et croissante sur $I$, alors $f'(x) \ge 0$ pour tout $x \in I$. ».`,
    r`**Étape 1 — Calculer $f'(x)$.**
Pour $x \neq 0$, $f(x) = x + \frac{1}{x}$, donc
$$f'(x) = 1 - \frac{1}{x^2} = \frac{x^2 - 1}{x^2} = \frac{(x-1)(x+1)}{x^2}.$$

**Étape 2 — Étudier le signe sur chaque intervalle.**
Sur $]-\infty\,;\,0[$ : $f'(x) > 0$ pour $x < -1$ et $f'(x) < 0$ pour $-1 < x < 0$. Donc $f$ est croissante sur $]-\infty\,;\,-1]$ et décroissante sur $[-1\,;\,0[$.
Sur $]0\,;\,+\infty[$ : $f'(x) < 0$ pour $0 < x < 1$ et $f'(x) > 0$ pour $x > 1$. Donc $f$ est décroissante sur $]0\,;\,1]$ et croissante sur $[1\,;\,+\infty[$.

**Étape 3 — Conclure.**
La proposition B est vraie. A et D sont fausses (la fonction n'est pas croissante sur $[-1\,;\,1]$, et n'y est même pas définie en $0$). C est fausse : on a $f'(x) = \frac{x^2-1}{x^2}$ et non $\frac{x^2+1}{x^2}$.

> **Conclusion.** La bonne réponse est la proposition B : « $f$ est strictement décroissante sur $[-1\,;\,0[$ et sur $]0\,;\,1]$. ».`,
    r`**Étape 1 — Dériver.**
Pour $x > 0$, $f(x) = x + \frac{4}{x}$, donc
$$f'(x) = 1 - \frac{4}{x^2} = \frac{x^2 - 4}{x^2} = \frac{(x-2)(x+2)}{x^2}.$$

**Étape 2 — Étudier le signe sur $]0\,;\,+\infty[$.**
Pour $x > 0$, $x^2 > 0$ et $x + 2 > 0$, donc $f'(x)$ a le signe de $x - 2$. Ainsi $f'(x) < 0$ pour $0 < x < 2$ et $f'(x) > 0$ pour $x > 2$.

**Étape 3 — Conclure.**
La fonction $f$ est strictement décroissante sur $]0\,;\,2]$ et strictement croissante sur $[2\,;\,+\infty[$ : elle admet un minimum en $x = 2$. Ce minimum vaut $f(2) = 2 + \frac{4}{2} = 4$.

> **Conclusion.** Le minimum est atteint pour $x = \boxed{2}$.`,
    r`**Étape 1 — Calculer $f'(x)$.**
Pour $x \neq 0$, $f(x) = \frac{1}{x}$ et $f'(x) = -\frac{1}{x^2} < 0$.

**Étape 2 — Utiliser la règle correcte.**
On en déduit que $f$ est strictement décroissante sur $]-\infty\,;\,0[$ et strictement décroissante sur $]0\,;\,+\infty[$, séparément. Il est interdit de réunir ces deux intervalles en une seule affirmation sur $\mathbb{R}^*$, car la valeur interdite $0$ est enjambée.

**Étape 3 — Donner un contre-exemple.**
On a $-1 < 1$, mais $f(-1) = -1$ et $f(1) = 1$, donc $f(-1) < f(1)$ : l'ordre n'est pas inversé. La fonction $f$ n'est donc pas décroissante sur $\mathbb{R}^*$.

> **Conclusion.** La réponse est « non ».`,
    r`**Étape 1 — Lire le tableau de signes de $f'$.**
La dérivée est positive sur $]-\infty\,;\,-2[$, négative sur $]-2\,;\,1[$, positive sur $]1\,;\,+\infty[$, et nulle en $-2$ et en $1$.

**Étape 2 — En déduire les variations.**
$f$ est strictement croissante sur $]-\infty\,;\,-2]$, strictement décroissante sur $[-2\,;\,1]$, et strictement croissante sur $[1\,;\,+\infty[$. Les propositions A et B sont vraies.

**Étape 3 — Étudier les extremums.**
En $x = -2$, $f'$ passe de $+$ à $-$ : $f$ admet un maximum local en $-2$. En $x = 1$, $f'$ passe de $-$ à $+$ : $f$ admet un minimum local en $1$. La proposition C est donc fausse. Enfin $f'(1) = 0$ d'après le tableau : D est vraie.

> **Conclusion.** Les bonnes réponses sont les propositions A : « $f$ est strictement croissante sur $]-\infty\,;\,-2]$ et sur $[1\,;\,+\infty[$. », B : « $f$ est strictement décroissante sur $[-2\,;\,1]$. » et D : « $f'(1) = 0$. ».`,
    r`**Étape 1 — Dériver.**
Pour $x \neq 0$, $f(x) = 2x + \frac{3}{x}$, donc
$$f'(x) = 2 - \frac{3}{x^2}.$$

**Étape 2 — Réduire au même dénominateur.**
$$f'(x) = \frac{2x^2 - 3}{x^2}.$$

**Étape 3 — Contrôler le signe.**
Pour $x \neq 0$, $x^2 > 0$ : le signe de $f'$ est celui de $2x^2 - 3$. Celui-ci s'annule pour $x = \frac{\sqrt{6}}{2}$ et $x = -\frac{\sqrt{6}}{2}$ ; il est positif sur $\left]-\infty\,;\,-\frac{\sqrt{6}}{2}\right[$ et sur $\left]\frac{\sqrt{6}}{2}\,;\,+\infty\right[$, négatif sur $\left]-\frac{\sqrt{6}}{2}\,;\,0\right[$ et sur $\left]0\,;\,\frac{\sqrt{6}}{2}\right[$.

> **Conclusion.** On a $f'(x) = \boxed{(2x^2-3)/x^2}$.`,
  ],
  "1re-etude-fonctions-p11-s1": [
    r`**Étape 1 — Énoncer la condition nécessaire.**
Si $f$ est dérivable sur un intervalle ouvert contenant $a$ et si $f$ admet un extremum local en $a$, alors la tangente en $a$ est horizontale : $f'(a) = 0$.

**Étape 2 — Écarter les autres propositions.**
Les conditions $f'(a) > 0$ ou $f'(a) < 0$ ne caractérisent pas un extremum : elles décrivent le sens de variation local. La proposition D est fausse puisque le théorème donne précisément l'égalité $f'(a) = 0$.

**Étape 3 — Conclure.**
La bonne réponse est la proposition B.

> **Conclusion.** La bonne réponse est la proposition B : « $f'(a) = 0$ ».`,
    r`**Étape 1 — Calculer $f'(x)$.**
La fonction $f(x) = x^3$ est dérivable sur $\mathbb{R}$ et $f'(x) = 3x^2$.

**Étape 2 — Étudier le signe de $f'$.**
Pour tout réel $x$, $f'(x) = 3x^2 \ge 0$, avec $f'(0) = 0$. La dérivée est positive à gauche et à droite de $0$ : elle ne change pas de signe en $0$.

**Étape 3 — Conclure.**
La fonction $f$ est strictement croissante sur $\mathbb{R}$ : elle ne change pas de sens en $0$ et n'admet donc pas d'extremum local en $0$. L'égalité $f'(0) = 0$ est une condition nécessaire mais non suffisante.

> **Conclusion.** La réponse est « non ».`,
    r`**Étape 1 — Dériver.**
La fonction $f(x) = x^2 - 4x + 5$ est dérivable sur $\mathbb{R}$ et $f'(x) = 2x - 4$.

**Étape 2 — Résoudre $f'(x) = 0$.**
$$2x - 4 = 0 \iff 2x = 4 \iff x = 2.$$

**Étape 3 — Vérifier qu'il s'agit d'un minimum.**
Pour $x < 2$, $f'(x) < 0$ ; pour $x > 2$, $f'(x) > 0$. La dérivée passe du négatif au positif en $2$ : $f$ admet un minimum en $x = 2$, égal à $f(2) = 4 - 8 + 5 = 1$.

> **Conclusion.** Le minimum est atteint pour $x = \boxed{2}$.`,
    r`**Étape 1 — Justifier A et D.**
Un maximum global sur $I$ vérifie $f(x) \le f(a)$ pour tout $x \in I$ : A est vraie. Un minimum local en $a$ vérifie $f(x) \ge f(a)$ pour tout $x$ voisin de $a$ : D est vraie.

**Étape 2 — Justifier B.**
C'est la condition nécessaire du formulaire : si $f$ est dérivable sur un intervalle ouvert contenant $a$ et si $f$ admet un extremum local en $a$, alors $f'(a) = 0$. B est vraie.

**Étape 3 — Réfuter C.**
La réciproque est fausse. Par exemple, $f(x) = x^3$ vérifie $f'(0) = 0$, mais $f$ n'admet pas d'extremum en $0$ car $f'(x) = 3x^2$ ne change pas de signe. C est fausse.

> **Conclusion.** Les bonnes réponses sont les propositions A : « Si $f(a)$ est le maximum global de $f$ sur $I$, alors $f(x) \le f(a)$ pour tout $x \in I$. », B : « Si $f$ admet un extremum local en $a$ et est dérivable sur un intervalle ouvert contenant $a$, alors $f'(a) = 0$. » et D : « Si $f(a)$ est un minimum local de $f$, alors $f(x) \ge f(a)$ au voisinage de $a$. ».`,
    r`**Étape 1 — Dériver terme à terme.**
La fonction $f(x) = x^2 - 6x + 1$ est dérivable sur $\mathbb{R}$ : la dérivée de $x^2$ est $2x$, celle de $-6x$ est $-6$, celle de $1$ est $0$.

**Étape 2 — Écrire $f'(x)$.**
$$f'(x) = 2x - 6.$$

**Étape 3 — Contrôler.**
$f'(x) = 0 \iff x = 3$. Pour $x < 3$, $f'(x) < 0$ ; pour $x > 3$, $f'(x) > 0$ : $f$ admet bien un minimum en $x = 3$, ce qui est cohérent avec l'étude d'une parabole.

> **Conclusion.** La fonction dérivée est $f'(x) = \boxed{2x-6}$.`,
    r`**Étape 1 — Rappeler la règle.**
Si $f'(a) = 0$ et si $f'$ change de signe en $a$, alors $f$ admet un extremum local en $a$ : signe $+$ puis $-$ donne un maximum local, signe $-$ puis $+$ donne un minimum local.

**Étape 2 — Appliquer à la situation.**
Ici $f'$ est positive avant $a$ et négative après $a$ : c'est la configuration $+$ puis $-$.

**Étape 3 — Conclure.**
La fonction $f$ admet donc un maximum local en $a$. La proposition A est la bonne.

> **Conclusion.** La bonne réponse est la proposition A : « un maximum local ».`,
    r`**Étape 1 — Dériver.**
La fonction $f(x) = x^3 - 3x$ est dérivable sur $\mathbb{R}$ et
$$f'(x) = 3x^2 - 3 = 3(x^2 - 1) = 3(x-1)(x+1).$$

**Étape 2 — Étudier le signe.**
$f'(x) > 0$ sur $]-\infty\,;\,-1[$, $f'(x) < 0$ sur $]-1\,;\,1[$ et $f'(x) > 0$ sur $]1\,;\,+\infty[$. En $x = -1$, $f'$ passe du positif au négatif : $f$ admet un maximum local en $-1$. En $x = 1$, $f'$ passe du négatif au positif : $f$ admet un minimum local en $1$.

**Étape 3 — Calculer la valeur du maximum.**
$$f(-1) = (-1)^3 - 3 \times (-1) = -1 + 3 = 2.$$

> **Conclusion.** Le maximum local de $f$ vaut $\boxed{2}$.`,
    r`**Étape 1 — Identifier la fonction et sa dérivée.**
La fonction $f(x) = x^2$ est dérivable sur $[0\,;\,2]$ et $f'(x) = 2x$. La dérivée s'annule seulement en $x = 0$.

**Étape 2 — Chercher le maximum.**
Pour $x > 0$, $f'(x) > 0$ : $f$ est strictement croissante sur $[0\,;\,2]$. Son maximum sur $[0\,;\,2]$ est donc $f(2) = 4$, atteint à la borne $x = 2$.

**Étape 3 — Vérifier la condition.**
En $x = 2$, on a $f'(2) = 4 \neq 0$. Le maximum n'est donc pas atteint en un point où $f'$ s'annule : sur un intervalle fermé, un extremum global peut être atteint à une borne.

> **Conclusion.** La réponse est « non ».`,
    r`**Étape 1 — Dériver.**
La fonction $f(x) = x^3 - 3x^2 + 5$ est dérivable sur $\mathbb{R}$ et
$$f'(x) = 3x^2 - 6x.$$

**Étape 2 — Factoriser.**
$$f'(x) = 3x(x - 2).$$
La dérivée s'annule en $x = 0$ et en $x = 2$.

**Étape 3 — Contrôler le signe.**
$f'(x) > 0$ sur $]-\infty\,;\,0[$, $f'(x) < 0$ sur $]0\,;\,2[$, $f'(x) > 0$ sur $]2\,;\,+\infty[$. $f$ admet un maximum local en $0$ ($f(0) = 5$) et un minimum local en $2$ ($f(2) = 8 - 12 + 5 = 1$).

> **Conclusion.** La fonction dérivée est $f'(x) = \boxed{3x^2-6x}$.`,
    r`**Étape 1 — Lire le tableau de signes.**
$f'$ est positive sur $]-\infty\,;\,1[$, s'annule en $1$, est négative sur $]1\,;\,3[$, s'annule en $3$, et est positive sur $]3\,;\,+\infty[$.

**Étape 2 — Déterminer les extremums.**
En $x = 1$, $f'$ passe du positif au négatif : $f$ admet un maximum local en $1$. En $x = 3$, $f'$ passe du négatif au positif : $f$ admet un minimum local en $3$. A et B sont vraies, C est fausse.

**Étape 3 — Vérifier D.**
Le tableau indique bien $f'(1) = 0$ et $f'(3) = 0$. D est vraie.

> **Conclusion.** Les bonnes réponses sont les propositions A : « $f$ admet un maximum local en $1$. », B : « $f$ admet un minimum local en $3$. » et D : « $f'(1) = 0$ et $f'(3) = 0$. ».`,
    r`**Étape 1 — Calculer $f'$.**
La fonction $f(x) = x^3$ est dérivable sur $\mathbb{R}$ et $f'(x) = 3x^2$, donc $f'(0) = 0$. La proposition A est fausse et la proposition C aussi, puisque $f$ est dérivable en $0$.

**Étape 2 — Étudier le signe de $f'$.**
Pour tout réel $x$, $f'(x) = 3x^2 \ge 0$, l'égalité n'ayant lieu qu'en $0$. La dérivée est donc positive à gauche et à droite de $0$ : elle ne change pas de signe.

**Étape 3 — Conclure.**
La condition $f'(0) = 0$ est nécessaire mais non suffisante : il faut un changement de signe de $f'$ pour obtenir un extremum. Ici $f$ est strictement croissante sur $\mathbb{R}$ et n'admet pas d'extremum en $0$ : la proposition B donne la bonne raison. La proposition D mentionne $f(0) = 0$, qui est vrai mais sans rapport avec la question.

> **Conclusion.** La bonne réponse est la proposition B : « Parce que $f'(0) = 0$ mais $f'$ ne change pas de signe en $0$ : $f'(x) = 3x^2 \ge 0$ des deux côtés. ».`,
    r`**Étape 1 — Dériver sur $]0\,;\,+\infty[$.**
La fonction $f(x) = x^2 + \frac{16}{x}$ est dérivable sur $]0\,;\,+\infty[$ et
$$f'(x) = 2x - \frac{16}{x^2} = \frac{2x^3 - 16}{x^2} = \frac{2(x^3 - 8)}{x^2}.$$

**Étape 2 — Étudier le signe.**
Pour $x > 0$, $x^2 > 0$. Or $x^3 - 8 = 0 \iff x^3 = 2^3 \iff x = 2$. Pour $0 < x < 2$, $x^3 < 8$ donc $f'(x) < 0$ ; pour $x > 2$, $f'(x) > 0$.

**Étape 3 — Calculer le minimum.**
$f$ est strictement décroissante sur $]0\,;\,2]$ puis strictement croissante sur $[2\,;\,+\infty[$ : le minimum est atteint en $x = 2$ et vaut
$$f(2) = 2^2 + \frac{16}{2} = 4 + 8 = 12.$$

> **Conclusion.** Le minimum de $f$ sur $]0\,;\,+\infty[$ vaut $\boxed{12}$.`,
    r`**Étape 1 — Dériver.**
La fonction $f(x) = -x^3$ est dérivable sur $\mathbb{R}$ et $f'(x) = -3x^2$.

**Étape 2 — Étudier le signe.**
Pour tout réel $x$, $f'(x) = -3x^2 \le 0$, avec $f'(0) = 0$. La dérivée est négative à gauche et à droite de $0$ : elle ne change pas de signe.

**Étape 3 — Conclure.**
$f$ est strictement décroissante sur $\mathbb{R}$ : elle ne change pas de sens en $0$ et n'admet pas d'extremum local en $0$. L'annulation $f'(0) = 0$ ne suffit pas.

> **Conclusion.** La réponse est « non ».`,
    r`**Étape 1 — Dériver.**
La fonction $f(x) = x^3 - 3x^2 - 9x + 2$ est dérivable sur $\mathbb{R}$ et
$$f'(x) = 3x^2 - 6x - 9.$$

**Étape 2 — Factoriser.**
$$f'(x) = 3(x^2 - 2x - 3) = 3(x-3)(x+1).$$
La dérivée s'annule en $x = -1$ et en $x = 3$.

**Étape 3 — Contrôler le signe.**
$f'(x) > 0$ sur $]-\infty\,;\,-1[$, $f'(x) < 0$ sur $]-1\,;\,3[$ et $f'(x) > 0$ sur $]3\,;\,+\infty[$. $f$ admet un maximum local en $-1$ et un minimum local en $3$.

> **Conclusion.** La fonction dérivée est $f'(x) = \boxed{3x^2-6x-9}$.`,
    r`**Étape 1 — Justifier A et C.**
Si $f'(a) = 0$ et si $f'$ ne change pas de signe en $a$, alors $f$ ne change pas de sens de variation : il n'y a pas d'extremum local en $a$ (cas de $x^3$ en $0$). A est vraie. Si $f'(a) = 0$ et si $f'$ passe du négatif au positif en $a$, la règle $-$ puis $+$ donne un minimum local en $a$. C est vraie.

**Étape 2 — Justifier D.**
La condition $f'(a) = 0$ est nécessaire (pour une fonction dérivable sur un intervalle ouvert contenant $a$) mais non suffisante, comme le montre $x^3$ en $0$. D est vraie.

**Étape 3 — Réfuter B.**
Un maximum local ne compare $f(a)$ qu'aux valeurs voisines de $a$, pas à toutes les valeurs réelles. Par exemple, $f(x) = x^3 - 3x$ admet un maximum local $f(-1) = 2$, mais $f(3) = 18 > 2$. B est fausse.

> **Conclusion.** Les bonnes réponses sont les propositions A : « Si $f'(a) = 0$ et si $f'$ s'annule sans changer de signe en $a$, alors $f$ n'admet pas d'extremum local en $a$. », C : « Si $f'(a) = 0$ et si $f'$ passe du négatif au positif en $a$, alors $f$ admet un minimum local en $a$. » et D : « La condition $f'(a) = 0$ est nécessaire mais non suffisante pour avoir un extremum local en $a$. ».`,
    r`**Étape 1 — Dériver.**
La fonction $f(x) = x^4 - 2x^2 + 1$ est dérivable sur $\mathbb{R}$ et
$$f'(x) = 4x^3 - 4x = 4x(x^2 - 1) = 4x(x-1)(x+1).$$
La dérivée s'annule en $-1$, $0$ et $1$ : la proposition D est fausse.

**Étape 2 — Étudier le signe.**
$f'(x) < 0$ sur $]-\infty\,;\,-1[$, $f'(x) > 0$ sur $]-1\,;\,0[$, $f'(x) < 0$ sur $]0\,;\,1[$ et $f'(x) > 0$ sur $]1\,;\,+\infty[$. Ainsi $f$ est strictement décroissante sur $]-\infty\,;\,-1]$, croissante sur $[-1\,;\,0]$, décroissante sur $[0\,;\,1]$ et croissante sur $[1\,;\,+\infty[$.

**Étape 3 — Identifier les extremums.**
En $0$, $f'$ passe du positif au négatif : c'est un maximum local, pas un minimum (C est fausse). Il n'est pas global car $f(2) = 16 - 8 + 1 = 9 > f(0) = 1$ (A est fausse). En $-1$ et en $1$, $f'$ passe du négatif au positif : ce sont des minima locaux, et $f(-1) = f(1) = 1 - 2 + 1 = 0$. Comme $f(x) = (x^2-1)^2 \ge 0$ pour tout réel $x$, ces minima locaux sont des minima globaux égaux à $0$. B est vraie.

> **Conclusion.** La bonne réponse est la proposition C : « $f$ admet deux minima globaux égaux à $0$, atteints en $x = -1$ et en $x = 1$. ».`,
    r`**Étape 1 — Dériver.**
La fonction $f(x) = x^3 - 6x^2 + 9x + 1$ est dérivable sur $[0\,;\,4]$ et
$$f'(x) = 3x^2 - 12x + 9 = 3(x^2 - 4x + 3) = 3(x-1)(x-3).$$

**Étape 2 — Dresser les variations sur $[0\,;\,4]$.**
$f'(x) > 0$ sur $[0\,;\,1[$, $f'(x) < 0$ sur $]1\,;\,3[$ et $f'(x) > 0$ sur $]3\,;\,4]$. Donc $f$ est strictement croissante sur $[0\,;\,1]$, strictement décroissante sur $[1\,;\,3]$ et strictement croissante sur $[3\,;\,4]$.

**Étape 3 — Comparer les valeurs remarquables.**
$$f(0) = 1, \quad f(1) = 1 - 6 + 9 + 1 = 5, \quad f(3) = 27 - 54 + 27 + 1 = 1, \quad f(4) = 64 - 96 + 36 + 1 = 5.$$
Le maximum sur $[0\,;\,4]$ vaut donc $5$, atteint en $x = 1$ (point critique) et en $x = 4$ (borne de l'intervalle).

> **Conclusion.** Le maximum de $f$ sur $[0\,;\,4]$ est $\boxed{5}$.`,
    r`**Étape 1 — Énoncer la situation.**
Sur un intervalle fermé $[a\,;\,b]$, un extremum global peut être atteint à une borne, où $f'$ n'est pas forcément nulle. La condition $f'(c) = 0$ en un point intérieur ne garantit donc pas que l'extremum global soit atteint en $c$.

**Étape 2 — Donner un contre-exemple.**
Prenons $f(x) = x^2$ sur $[0\,;\,2]$. On a $f'(x) = 2x$, donc $f'(0) = 0$ : le point critique intérieur est $c = 0$. Or le maximum de $f$ sur $[0\,;\,2]$ est $f(2) = 4$, atteint à la borne $x = 2$, où $f'(2) = 4 \neq 0$.

**Étape 3 — Conclure.**
L'extremum global n'est pas nécessairement atteint au point critique intérieur : il faut comparer aussi les valeurs aux bornes.

> **Conclusion.** La réponse est « non ».`,
    r`**Étape 1 — Dériver et identifier les points critiques.**
La fonction $f(x) = x^3 - 3x^2$ est dérivable sur $\mathbb{R}$ et
$$f'(x) = 3x^2 - 6x = 3x(x-2),$$
qui s'annule en $0$ et en $2$. A est vraie.

**Étape 2 — Étudier le signe et les extremums locaux.**
$f'(x) > 0$ sur $]-\infty\,;\,0[$, $f'(x) < 0$ sur $]0\,;\,2[$ et $f'(x) > 0$ sur $]2\,;\,+\infty[$. En $0$, $f'$ passe du positif au négatif : maximum local $f(0) = 0$. En $2$, $f'$ passe du négatif au positif : minimum local $f(2) = 8 - 12 = -4$. B et C sont vraies.

**Étape 3 — Réfuter D.**
Pour $x \ge 3$, $x^3 - 3x^2 = x^2(x-3) \ge 0$, et cette expression tend vers $+\infty$ quand $x \to +\infty$. La fonction $f$ n'est pas majorée sur $\mathbb{R}$ : elle n'admet pas de maximum global. D est fausse.

> **Conclusion.** Les bonnes réponses sont les propositions A : « $f'(x)$ s'annule en $0$ et en $2$. », B : « $f$ admet un maximum local égal à $0$ en $x = 0$. » et C : « $f$ admet un minimum local égal à $-4$ en $x = 2$. ».`,
    r`**Étape 1 — Dériver directement.**
Posons $u(x) = x^2 - 1$, donc $u'(x) = 2x$. La fonction $f(x) = (x^2-1)^2 = u(x)^2$ est dérivable sur $\mathbb{R}$ et
$$f'(x) = 2u(x)u'(x) = 2(x^2-1) \times 2x = 4x(x^2-1).$$

**Étape 2 — Développer.**
$$f'(x) = 4x^3 - 4x.$$

**Étape 3 — Contrôler le signe.**
$f'(x) = 4x(x-1)(x+1)$ s'annule en $-1$, $0$ et $1$. $f' < 0$ sur $]-\infty\,;\,-1[$, $f' > 0$ sur $]-1\,;\,0[$, $f' < 0$ sur $]0\,;\,1[$ et $f' > 0$ sur $]1\,;\,+\infty[$. $f$ admet des minima globaux égaux à $0$ en $-1$ et en $1$, et un maximum local égal à $1$ en $0$.

> **Conclusion.** La fonction dérivée est $f'(x) = \boxed{4x^3-4x}$.`,
  ],
  "1re-etude-fonctions-p11-s2": [
    r`**Étape 1 — Citer les 6 étapes dans l'ordre.**
1. Ensemble de définition. 2. Ensemble de dérivabilité et calcul de $f'(x)$. 3. Factorisation et signe de $f'(x)$. 4. Valeurs remarquables $f(a)$ aux points où $f'$ s'annule. 5. Limites aux bornes. 6. Tableau de variations puis conclusion.

**Étape 2 — Répondre à la question.**
La première étape est l'ensemble de définition : sans lui, on ne sait ni où dériver ni où calculer les limites. Le calcul de $f'$ est l'étape 2, les limites aux bornes l'étape 5 et le tableau de variations l'étape 6.

**Étape 3 — Conclure.**
La bonne réponse est la proposition B.

> **Conclusion.** La bonne réponse est la proposition B : « déterminer l'ensemble de définition de $f$ ».`,
    r`**Étape 1 — Rappeler l'ordre des étapes.**
L'étude d'une fonction comporte six étapes : ensemble de définition, dérivabilité et calcul de $f'$, signe de $f'$, valeurs remarquables, limites aux bornes, puis tableau de variations et conclusion.

**Étape 2 — Situer la dernière étape.**
Les cinq premières étapes rassemblent les données (définition, dérivée, signe, valeurs, limites). La sixième consiste à réunir ces données dans le tableau de variations — ligne des $x$, ligne du signe de $f'$, ligne des variations de $f$ — puis à conclure.

**Étape 3 — Conclure.**
L'affirmation est conforme au formulaire : la réponse est oui.

> **Conclusion.** La réponse est « oui ».`,
    r`**Étape 1 — Dériver $f$.**
La fonction $f(x) = x^2 - 2x + 3$ est dérivable sur $\mathbb{R}$ et $f'(x) = 2x - 2$.

**Étape 2 — Repérer le point où $f'$ s'annule.**
$f'(x) = 0 \iff 2x - 2 = 0 \iff x = 1$. Le point critique est donc $x = 1$.

**Étape 3 — Calculer la valeur remarquable.**
$$f(1) = 1^2 - 2 \times 1 + 3 = 1 - 2 + 3 = 2.$$
Comme $f'$ passe du négatif au positif en $1$, cette valeur est un minimum local.

> **Conclusion.** On a $f(1) = \boxed{2}$.`,
    r`**Étape 1 — Justifier A, B et C.**
Un tableau de variations complet comporte trois lignes : la ligne des $x$ (les valeurs de la variable et les bornes), la ligne du signe de $f'$ et la ligne des variations de $f$. A, B et C sont vraies.

**Étape 2 — Réfuter D.**
La dérivée seconde $f''$ n'intervient pas dans le tableau de variations de $f$ : elle sert à étudier la convexité, ce qui ne fait pas partie des six étapes du formulaire. D est fausse.

**Étape 3 — Conclure.**
Les éléments corrects sont A, B et C.

> **Conclusion.** Les bonnes réponses sont les propositions A : « la ligne des $x$ (valeurs de la variable) », B : « la ligne du signe de $f'$ » et C : « la ligne des variations de $f$ ».`,
    r`**Étape 1 — Dériver terme à terme.**
La fonction $f(x) = x^2 - 4x + 1$ est dérivable sur $\mathbb{R}$ : la dérivée de $x^2$ est $2x$, celle de $-4x$ est $-4$, celle de $1$ est $0$.

**Étape 2 — Écrire $f'(x)$.**
$$f'(x) = 2x - 4.$$

**Étape 3 — Contrôler.**
$f'(x) = 0 \iff x = 2$. Pour $x < 2$, $f'(x) < 0$ ; pour $x > 2$, $f'(x) > 0$ : $f$ admet un minimum en $2$, valeur $f(2) = 4 - 8 + 1 = -3$.

> **Conclusion.** On a $f'(x) = \boxed{2x-4}$.`,
    r`**Étape 1 — Poser la condition de définition.**
La fonction $f(x) = \frac{2x+1}{x-1}$ est un quotient : elle existe si et seulement si son dénominateur est non nul, soit $x - 1 \neq 0$.

**Étape 2 — Résoudre.**
$x - 1 = 0 \iff x = 1$. La valeur $1$ est donc interdite et l'ensemble de définition est $\mathbb{R} \setminus \{1\}$.

**Étape 3 — Éliminer les autres propositions.**
A oublie la valeur interdite : $f(1)$ n'existe pas. B confond $x - 1$ et $x + 1$ : en $x = -1$, le dénominateur vaut $-2 \neq 0$. D ne donne qu'un intervalle alors que $f$ est aussi définie sur $]-\infty\,;\,1[$.

> **Conclusion.** La bonne réponse est la proposition C : « $\mathbb{R} \setminus \{1\}$ ».`,
    r`**Étape 1 — Dériver.**
La fonction $f(x) = x^3 - 3x$ est dérivable sur $\mathbb{R}$ et $f'(x) = 3x^2 - 3 = 3(x-1)(x+1)$, qui s'annule en $x = 1$ et en $x = -1$.

**Étape 2 — Calculer la valeur remarquable demandée.**
En $x = 1$ :
$$f(1) = 1^3 - 3 \times 1 = 1 - 3 = -2.$$

**Étape 3 — Vérifier.**
En $x = 1$, $f'$ passe du négatif au positif : $f$ admet un minimum local égal à $-2$. En $x = -1$, on obtient $f(-1) = -1 + 3 = 2$, maximum local.

> **Conclusion.** On a $f(1) = \boxed{-2}$.`,
    r`**Étape 1 — Ensemble de définition.**
La fonction $f(x) = \sqrt{x-1}$ existe si et seulement si $x - 1 \ge 0$, soit $x \ge 1$. Son ensemble de définition est $[1\,;\,+\infty[$.

**Étape 2 — Ensemble de dérivabilité.**
Pour $x > 1$, on a $u(x) = x - 1 > 0$ et $u'(x) = 1$, donc
$$f'(x) = \frac{u'(x)}{2\sqrt{u(x)}} = \frac{1}{2\sqrt{x-1}}.$$
En $x = 1$, $u$ s'annule : le taux d'accroissement de $f$ tend vers $+\infty$ et $f$ n'est pas dérivable en $1$.

**Étape 3 — Conclure.**
La formule est valable sur $]1\,;\,+\infty[$ : l'ensemble de dérivabilité est bien $]1\,;\,+\infty[$.

> **Conclusion.** La réponse est « oui ».`,
    r`**Étape 1 — Dériver.**
La fonction $f(x) = x^3 - 3x^2 + 2$ est dérivable sur $\mathbb{R}$ et $f'(x) = 3x^2 - 6x$.

**Étape 2 — Factoriser.**
$3x$ est un facteur commun : $f'(x) = 3x(x - 2)$.

**Étape 3 — Contrôler le signe.**
$f'(x) > 0$ sur $]-\infty\,;\,0[$, $f'(x) < 0$ sur $]0\,;\,2[$ et $f'(x) > 0$ sur $]2\,;\,+\infty[$. $f$ admet un maximum local en $0$ ($f(0) = 2$) et un minimum local en $2$ ($f(2) = 8 - 12 + 2 = -2$).

> **Conclusion.** On a $f'(x) = \boxed{3x(x-2)}$.`,
    r`**Étape 1 — Justifier A, B et C.**
Pour $f(x) = x^2 - 4x + 3$, on a $f'(x) = 2x - 4$, donc $f$ est dérivable sur $\mathbb{R}$ : A est vraie. $f'(x) = 0 \iff 2x - 4 = 0 \iff x = 2$ : B est vraie. La valeur remarquable est $f(2) = 2^2 - 4 \times 2 + 3 = 4 - 8 + 3 = -1$ : C est vraie.

**Étape 2 — Réfuter D.**
Pour $x > 2$, $2x - 4 > 0$, donc $f'(x) > 0$ sur $]2\,;\,+\infty[$ : $f'$ est positive sur cet intervalle, pas négative. D est fausse.

**Étape 3 — Conclure.**
Les affirmations correctes sont A, B et C.

> **Conclusion.** Les bonnes réponses sont les propositions A : « $f$ est dérivable sur $\mathbb{R}$ et $f'(x) = 2x - 4$. », B : « $f'$ s'annule en $x = 2$. » et C : « La valeur remarquable au point critique est $f(2) = -1$. ».`,
    r`**Étape 1 — Lire le tableau de variations.**
La fonction $f$ est strictement croissante sur $]-\infty\,;\,1]$, strictement décroissante sur $[1\,;\,+\infty[$, et $f(1) = 3$.

**Étape 2 — Interpréter.**
En $x = 1$, la fonction passe de la croissance à la décroissance : $f$ admet un maximum local en $1$. Comme $f$ croît avant $1$ et décroît après, on a $f(x) \le f(1) = 3$ pour tout réel $x$ : ce maximum local est aussi global. La proposition A est vraie.

**Étape 3 — Éliminer les autres propositions.**
B confond maximum et minimum. C est fausse : $f$ n'est pas décroissante sur $\mathbb{R}$. D confond l'abscisse $x = 1$ et la valeur $f(1) = 3$.

> **Conclusion.** La bonne réponse est la proposition A : « $f$ admet un maximum global égal à $3$ en $x = 1$. ».`,
    r`**Étape 1 — Dériver sur $]0\,;\,+\infty[$.**
La fonction $f(x) = x + \frac{4}{x}$ est dérivable sur $]0\,;\,+\infty[$ et
$$f'(x) = 1 - \frac{4}{x^2} = \frac{x^2 - 4}{x^2} = \frac{(x-2)(x+2)}{x^2}.$$

**Étape 2 — Trouver le point critique.**
Pour $x > 0$, $f'(x) = 0 \iff x - 2 = 0 \iff x = 2$ (la solution $x = -2$ est exclue de l'intervalle d'étude).

**Étape 3 — Calculer la valeur remarquable.**
$$f(2) = 2 + \frac{4}{2} = 2 + 2 = 4.$$
Comme $f'$ passe du négatif au positif en $2$, cette valeur est le minimum de $f$ sur $]0\,;\,+\infty[$.

> **Conclusion.** On a $f(2) = \boxed{4}$.`,
    r`**Étape 1 — Étudier la fonction proposée.**
La fonction $f(x) = \frac{1}{x-2}$ est définie sur $\mathbb{R} \setminus \{2\}$. Pour $x \neq 2$, elle est dérivable et $f'(x) = -\frac{1}{(x-2)^2}$.

**Étape 2 — Analyser la formule de l'énoncé.**
La formule $f'(x) = -\frac{1}{x^2}$ est celle de la dérivée de $x \mapsto \frac{1}{x}$, pas celle de $x \mapsto \frac{1}{x-2}$. De plus, même pour $\frac{1}{x}$, elle n'est valable que sur $\mathbb{R}^*$ et non sur $\mathbb{R}$ tout entier.

**Étape 3 — Conclure.**
La formule n'est pas valable sur $\mathbb{R}$ : la réponse est non.

> **Conclusion.** La réponse est « non ».`,
    r`**Étape 1 — Dériver.**
Pour $x \neq 0$, $f(x) = \frac{x^2+1}{x} = x + \frac{1}{x}$, donc
$$f'(x) = 1 - \frac{1}{x^2}.$$

**Étape 2 — Réduire et factoriser.**
$$f'(x) = \frac{x^2 - 1}{x^2} = \frac{(x-1)(x+1)}{x^2}.$$

**Étape 3 — Contrôler le signe.**
Pour $x \neq 0$, $x^2 > 0$ : le signe de $f'$ est celui de $(x-1)(x+1)$. $f' > 0$ sur $]-\infty\,;\,-1[$ et sur $]1\,;\,+\infty[$, $f' < 0$ sur $]-1\,;\,0[$ et sur $]0\,;\,1[$.

> **Conclusion.** On a $f'(x) = \boxed{(x-1)(x+1)/x^2}$.`,
    r`**Étape 1 — Justifier A et B.**
$f$ est une fonction polynôme : elle est définie sur $\mathbb{R}$, donc A est vraie. Sa dérivée est $f'(x) = 3x^2 - 3 = 3(x^2 - 1) = 3(x-1)(x+1)$ : B est vraie.

**Étape 2 — Justifier C.**
$f'$ s'annule en $x = -1$ et en $x = 1$. Les valeurs remarquables sont $f(-1) = (-1)^3 - 3(-1) = -1 + 3 = 2$ et $f(1) = 1^3 - 3 \times 1 = 1 - 3 = -2$. C est vraie.

**Étape 3 — Réfuter D.**
$f'(0) = -3 < 0$ : la dérivée est négative sur $]-1\,;\,1[$, pas positive. D est fausse.

> **Conclusion.** Les bonnes réponses sont les propositions A : « L'ensemble de définition de $f$ est $\mathbb{R}$. », B : « $f'(x) = 3(x-1)(x+1)$. » et C : « Les valeurs remarquables sont $f(-1) = 2$ et $f(1) = -2$. ».`,
    r`**Étape 1 — Lire le tableau de variations.**
$f$ est croissante sur $]-\infty\,;\,-1]$, décroissante sur $[-1\,;\,2]$, croissante sur $[2\,;\,+\infty[$, avec $f(-1) = 5$ et $f(2) = 1$.

**Étape 2 — Analyser les extremums.**
En $x = 2$, $f'$ passe du négatif au positif : $f$ admet un minimum local égal à $1$. Comme $f$ décroît jusqu'à $2$ puis croît après, on a $f(x) \ge 1$ pour tout réel $x$ : c'est un minimum global. La proposition B est vraie.

**Étape 3 — Éliminer les autres propositions.**
A : $f(-1) = 5$ est un maximum local, pas global, car sur $[2\,;\,+\infty[$ la fonction croît à partir de $1$ et finit par dépasser $5$. C inverse les valeurs : $f(-1) = 5$ et $f(2) = 1$. D est fausse puisque $f$ décroît sur $[-1\,;\,2]$.

> **Conclusion.** La bonne réponse est la proposition B : « Le minimum global de $f$ sur $\mathbb{R}$ est $1$. ».`,
    r`**Étape 1 — Dériver.**
La fonction $f(x) = x^3 - 3x^2 + 1$ est dérivable sur $\mathbb{R}$ et
$$f'(x) = 3x^2 - 6x = 3x(x-2).$$

**Étape 2 — Étudier le signe.**
$f'(x) > 0$ sur $]-\infty\,;\,0[$, $f'(x) < 0$ sur $]0\,;\,2[$ et $f'(x) > 0$ sur $]2\,;\,+\infty[$. En $x = 0$, $f'$ passe du positif au négatif : maximum local $f(0) = 1$. En $x = 2$, $f'$ passe du négatif au positif : minimum local.

**Étape 3 — Calculer la valeur du minimum.**
$$f(2) = 2^3 - 3 \times 2^2 + 1 = 8 - 12 + 1 = -3.$$

> **Conclusion.** Le minimum local de $f$ vaut $\boxed{-3}$.`,
    r`**Étape 1 — Ensemble de définition.**
La fonction $f(x) = \sqrt{x}$ existe si et seulement si $x \ge 0$ : son ensemble de définition est $[0\,;\,+\infty[$.

**Étape 2 — Ensemble de dérivabilité.**
Pour $x > 0$, $f'(x) = \frac{1}{2\sqrt{x}}$. En $x = 0$, le taux d'accroissement vaut $\frac{\sqrt{h} - 0}{h} = \frac{1}{\sqrt{h}}$, qui tend vers $+\infty$ quand $h \to 0^+$ : $f$ n'est pas dérivable en $0$, sa courbe admet une tangente verticale.

**Étape 3 — Conclure.**
L'ensemble de dérivabilité est $]0\,;\,+\infty[$, strictement plus petit que l'ensemble de définition $[0\,;\,+\infty[$ : ces ensembles ne sont pas égaux.

> **Conclusion.** La réponse est « non ».`,
    r`**Étape 1 — Lire le tableau de variations.**
$f$ est strictement croissante sur $]-\infty\,;\,0]$, strictement décroissante sur $[0\,;\,+\infty[$, $f(0) = 4$, et $f(x) \to -\infty$ quand $x \to -\infty$ et quand $x \to +\infty$.

**Étape 2 — Justifier A et B.**
La fonction croît jusqu'à $4$ en $0$ puis décroît : pour tout réel $x$, $f(x) \le f(0) = 4$. Donc $f$ admet un maximum global égal à $4$, atteint en $0$ : A est vraie. Comme $f(x) \to -\infty$ quand $x \to +\infty$, la fonction n'est pas minorée : elle n'admet pas de minimum global sur $\mathbb{R}$. B est vraie.

**Étape 3 — Justifier C et réfuter D.**
$f$ est dérivable sur $\mathbb{R}$ et admet un extremum local en $0$, point intérieur : la condition nécessaire donne $f'(0) = 0$. De plus $f'$ passe du positif au négatif en $0$ : C est vraie. En $0$, il s'agit d'un maximum, pas d'un minimum : D est fausse.

> **Conclusion.** Les bonnes réponses sont les propositions A : « $f$ admet un maximum global égal à $4$, atteint en $x = 0$. », B : « $f$ n'admet pas de minimum global sur $\mathbb{R}$. » et C : « $f'(0) = 0$ et $f'$ change de signe en $0$. ».`,
    r`**Étape 1 — Dériver.**
La fonction $f(x) = x^3 - 6x^2 + 9x + 1$ est dérivable sur $\mathbb{R}$ et
$$f'(x) = 3x^2 - 12x + 9.$$

**Étape 2 — Factoriser.**
On factorise par $3$ : $f'(x) = 3(x^2 - 4x + 3)$. Or $(x-1)(x-3) = x^2 - 4x + 3$, donc
$$f'(x) = 3(x-1)(x-3).$$

**Étape 3 — Contrôler le signe.**
$f'(x) > 0$ sur $]-\infty\,;\,1[$, $f'(x) < 0$ sur $]1\,;\,3[$ et $f'(x) > 0$ sur $]3\,;\,+\infty[$. $f$ admet un maximum local en $1$ ($f(1) = 5$) et un minimum local en $3$ ($f(3) = 1$).

> **Conclusion.** On a $f'(x) = \boxed{3(x-1)(x-3)}$.`,
  ],
  "1re-etude-fonctions-p11-s3": [
    r`**Étape 1 — Repérer la valeur interdite.**
La fonction $f(x) = \frac{1}{x-3}$ est un quotient : elle existe si et seulement si son dénominateur est non nul, soit $x - 3 \neq 0$.

**Étape 2 — Résoudre.**
$x - 3 = 0 \iff x = 3$. La valeur $3$ est donc interdite et l'ensemble de définition est $\mathbb{R} \setminus \{3\}$.

**Étape 3 — Éliminer les autres propositions.**
A oublie la valeur interdite. C confond $x-3$ et $x+3$ : en $x = -3$, le dénominateur vaut $-6 \neq 0$. D ne donne qu'un intervalle alors que $f$ est aussi définie pour $x < 3$.

> **Conclusion.** La bonne réponse est la proposition B : « $\mathbb{R} \setminus \{3\}$ ».`,
    r`**Étape 1 — Dériver sur $]0\,;\,+\infty[$ .**
La fonction $f(x) = x + \frac{1}{x}$ est dérivable sur $]0\,;\,+\infty[$ et
$$f'(x) = 1 - \frac{1}{x^2} = \frac{x^2 - 1}{x^2} = \frac{(x-1)(x+1)}{x^2}.$$

**Étape 2 — Résoudre $f'(x) = 0$.**
Pour $x > 0$, $x^2 > 0$ et $x + 1 > 0$, donc $f'(x) = 0 \iff x - 1 = 0 \iff x = 1$.

**Étape 3 — Contrôler le signe.**
Pour $0 < x < 1$, $f'(x) < 0$ ; pour $x > 1$, $f'(x) > 0$. La dérivée change bien de signe en $1$, qui donne le minimum de $f$ sur $]0\,;\,+\infty[$.

> **Conclusion.** La dérivée s'annule pour $x = \boxed{1}$.`,
    r`**Étape 1 — Poser la condition d'existence.**
La fonction $f(x) = \sqrt{2x+4}$ est définie si et seulement si le contenu de la racine est positif ou nul : $2x + 4 \ge 0$.

**Étape 2 — Résoudre l'inéquation.**
$$2x + 4 \ge 0 \iff 2x \ge -4 \iff x \ge -2.$$
L'ensemble de définition est donc $[-2\,;\,+\infty[$.

**Étape 3 — Conclure.**
Pour tout réel $x \ge -2$, on a $2x+4 \ge 0$, donc $f(x)$ existe. La réponse est oui.

> **Conclusion.** La réponse est « oui ».`,
    r`**Étape 1 — Poser $P$ et $Q$.**
On a $f = \frac{P}{Q}$ avec $P(x) = x$ et $Q(x) = x^2+1$, donc $P'(x) = 1$ et $Q'(x) = 2x$. Comme $Q(x) \ge 1 > 0$, $f$ est définie et dérivable sur $\mathbb{R}$.

**Étape 2 — Appliquer la formule du quotient.**
$$f'(x) = \frac{P'(x)Q(x) - P(x)Q'(x)}{(Q(x))^2} = \frac{1 \times (x^2+1) - x \times 2x}{(x^2+1)^2} = \frac{x^2 + 1 - 2x^2}{(x^2+1)^2}.$$

**Étape 3 — Simplifier et contrôler.**
$$f'(x) = \frac{1 - x^2}{(x^2+1)^2}.$$
Le dénominateur est strictement positif : $f'(x)$ a le signe de $1 - x^2$, positif sur $]-1\,;\,1[$ et négatif à l'extérieur. En $x = 0$, $f'(0) = 1$, ce qui correspond à une pente positive.

> **Conclusion.** On a $f'(x) = \boxed{(1-x^2)/(x^2+1)^2}$.`,
    r`**Étape 1 — Justifier A.**
Une fonction rationnelle $f = \frac{P}{Q}$ n'existe que si son dénominateur est non nul : son ensemble de définition est l'ensemble des $x$ tels que $Q(x) \neq 0$. A est vraie.

**Étape 2 — Justifier B et C.**
La formule de dérivation d'un quotient donne $f'(x) = \frac{P'(x)Q(x) - P(x)Q'(x)}{(Q(x))^2}$. B est vraie. Le dénominateur $(Q(x))^2$ est un carré, donc strictement positif là où $Q(x) \neq 0$ : le signe de $f'(x)$ est celui du numérateur $P'(x)Q(x) - P(x)Q'(x)$. C est vraie.

**Étape 3 — Réfuter D.**
Le numérateur comporte un signe moins, pas un signe plus : $(PQ)' = P'Q + PQ'$ est la dérivée d'un produit, pas d'un quotient. D est fausse.

> **Conclusion.** Les bonnes réponses sont les propositions A : « $f$ est définie là où $Q(x) \neq 0$. », B : « Là où $Q(x) \neq 0$, $f'(x) = \dfrac{P'(x)Q(x) - P(x)Q'(x)}{(Q(x))^2}$. » et C : « Là où $Q(x) \neq 0$, le signe de $f'(x)$ est celui de $P'(x)Q(x) - P(x)Q'(x)$. ».`,
    r`**Étape 1 — Reconnaître la fonction de référence.**
La fonction $f(x) = \frac{1}{x}$ est la fonction inverse, définie et dérivable sur $\mathbb{R}^*$.

**Étape 2 — Appliquer la formule.**
Pour tout $x \neq 0$,
$$f'(x) = -\frac{1}{x^2}.$$

**Étape 3 — Éliminer les distracteurs.**
B donne $+\frac{1}{x^2}$, ce qui est faux puisque $f$ est strictement décroissante sur chaque intervalle de son domaine. C donne la fonction elle-même et non sa dérivée. D correspondrait à la dérivée de $\frac{1}{x^2}$. La bonne réponse est A.

> **Conclusion.** La bonne réponse est la proposition A : « $-\dfrac{1}{x^2}$ ».`,
    r`**Étape 1 — Dériver $f$.**
Avec la formule du quotient,
$$f'(x) = \frac{1 \times (x^2+1) - x \times 2x}{(x^2+1)^2} = \frac{1 - x^2}{(x^2+1)^2}.$$

**Étape 2 — Évaluer en $x = 1$.**
$$f'(1) = \frac{1 - 1^2}{(1^2+1)^2} = \frac{0}{2^2} = 0.$$

**Étape 3 — Interpréter.**
La tangente à la courbe en $x = 1$ est horizontale. Comme $f'$ passe du positif au négatif en $1$, la fonction $f$ admet un maximum local en $1$, égal à $f(1) = \frac{1}{2}$.

> **Conclusion.** On a $f'(1) = \boxed{0}$.`,
    r`**Étape 1 — Identifier le quotient.**
La fonction $f(x) = \frac{x}{x^2+1}$ est un quotient dont le dénominateur est $x^2+1$.

**Étape 2 — Étudier le dénominateur.**
Pour tout réel $x$, $x^2 \ge 0$, donc $x^2 + 1 \ge 1 > 0$. Le dénominateur ne s'annule jamais : la fonction $f$ est définie sur $\mathbb{R}$ tout entier.

**Étape 3 — Conclure.**
Il n'y a aucune valeur interdite, donc la réponse est oui.

> **Conclusion.** La réponse est « oui ».`,
    r`**Étape 1 — Simplifier l'expression de $f$.**
Pour $x \neq 0$, $f(x) = \frac{x^2+3}{x} = x + \frac{3}{x}$.

**Étape 2 — Dériver.**
$$f'(x) = 1 - \frac{3}{x^2} = \frac{x^2 - 3}{x^2}.$$

**Étape 3 — Contrôler le signe.**
Pour $x \neq 0$, $x^2 > 0$ : le signe de $f'$ est celui de $x^2 - 3 = (x-\sqrt{3})(x+\sqrt{3})$. $f' > 0$ sur $]-\infty\,;\,-\sqrt{3}[$ et sur $]\sqrt{3}\,;\,+\infty[$, $f' < 0$ sur $]-\sqrt{3}\,;\,0[$ et sur $]0\,;\,\sqrt{3}[$.

> **Conclusion.** On a $f'(x) = \boxed{(x^2-3)/x^2}$.`,
    r`**Étape 1 — Justifier A.**
$f(x) = \sqrt{x-5}$ existe si et seulement si $x - 5 \ge 0$, soit $x \ge 5$. L'ensemble de définition est $[5\,;\,+\infty[$ : A est vraie.

**Étape 2 — Réfuter B.**
Pour $f(x) = \frac{1}{x^2+1}$, le dénominateur $x^2+1$ ne s'annule jamais (il est toujours supérieur ou égal à $1$). La fonction est définie sur $\mathbb{R}$, pas seulement sur $\mathbb{R} \setminus \{-1\,;\,1\}$ : B est fausse.

**Étape 3 — Justifier C et D.**
Pour C, $\frac{1}{x-2}$ existe si et seulement si $x \neq 2$ : l'ensemble de définition est $\mathbb{R} \setminus \{2\}$. C est vraie.
Pour D, $\sqrt{3-x}$ existe si et seulement si $3 - x \ge 0$, soit $x \le 3$ : l'ensemble de définition est $]-\infty\,;\,3]$. D est vraie.

> **Conclusion.** Les bonnes réponses sont les propositions A : « $f(x) = \sqrt{x-5}$ sur $[5\,;\,+\infty[$ », C : « $f(x) = \dfrac{1}{x-2}$ sur $\mathbb{R} \setminus \{2\}$ » et D : « $f(x) = \sqrt{3-x}$ sur $]-\infty\,;\,3]$ ».`,
    r`**Étape 1 — Calculer $f'(x)$.**
Pour $f(x) = \frac{x}{x^2+1}$,
$$f'(x) = \frac{1 - x^2}{(x^2+1)^2}.$$

**Étape 2 — Identifier le signe.**
Pour tout réel $x$, $(x^2+1)^2 > 0$. Le quotient a donc le même signe que son numérateur : le signe de $f'(x)$ est celui de $1 - x^2$.

**Étape 3 — Éliminer les autres propositions.**
La proposition A donne le numérateur de l'opposé. B est le dénominateur, toujours positif, qui ne détermine pas le signe. D est le dénominateur avant élévation au carré, lui aussi toujours positif.

> **Conclusion.** La bonne réponse est la proposition C : « $1 - x^2$ ».`,
    r`**Étape 1 — Dériver et étudier le signe.**
Pour $x > 0$, $f(x) = x + \frac{1}{x}$ et
$$f'(x) = 1 - \frac{1}{x^2} = \frac{x^2 - 1}{x^2} = \frac{(x-1)(x+1)}{x^2}.$$
Pour $x > 0$, $x^2 > 0$ et $x+1 > 0$ : $f'(x) < 0$ sur $]0\,;\,1[$ et $f'(x) > 0$ sur $]1\,;\,+\infty[$.

**Étape 2 — En déduire le minimum.**
$f$ est strictement décroissante sur $]0\,;\,1]$ puis strictement croissante sur $[1\,;\,+\infty[$ : le minimum est atteint en $x = 1$.

**Étape 3 — Calculer ce minimum.**
$$f(1) = 1 + \frac{1}{1} = 2.$$
On retrouve l'inégalité $x + \frac{1}{x} \ge 2$ pour $x > 0$, avec égalité en $x = 1$.

> **Conclusion.** Le minimum de $f$ sur $]0\,;\,+\infty[$ vaut $\boxed{2}$.`,
    r`**Étape 1 — Poser la condition de définition.**
La fonction $f(x) = \frac{x^2+3}{x}$ est un quotient : elle existe si et seulement si son dénominateur $x$ est non nul.

**Étape 2 — Conclure sur $x = 0$.**
En $x = 0$, le dénominateur vaut $0$ : le quotient n'a pas de sens. La valeur $0$ est interdite, l'ensemble de définition est $\mathbb{R}^*$.

**Étape 3 — Vérifier autrement.**
On peut écrire $f(x) = x + \frac{3}{x}$ pour $x \neq 0$, mais cette écriture ne permet pas de prolonger $f$ en $0$ : la fonction n'y est pas définie. La réponse est non.

> **Conclusion.** La réponse est « non ».`,
    r`**Étape 1 — Vérifier le domaine de dérivabilité.**
On pose $u(x) = 5x+2$, donc $u'(x) = 5$. Pour $x > -\frac{2}{5}$, on a $u(x) > 0$ : la fonction $f = \sqrt{u}$ est dérivable sur $\left]-\frac{2}{5}\,;\,+\infty\right[$.

**Étape 2 — Appliquer la formule.**
$$f'(x) = \frac{u'(x)}{2\sqrt{u(x)}} = \frac{5}{2\sqrt{5x+2}}.$$

**Étape 3 — Contrôler.**
Pour $x > -\frac{2}{5}$, le dénominateur est strictement positif et le numérateur vaut $5 > 0$, donc $f'(x) > 0$ : $f$ est strictement croissante sur son domaine. En $-\frac{2}{5}$, $u$ s'annule et $f$ n'est pas dérivable (tangente verticale).

> **Conclusion.** On a $f'(x) = \boxed{5/(2*sqrt(5*x+2))}$.`,
    r`**Étape 1 — Justifier A et B.**
Le dénominateur $x^2+1$ ne s'annule jamais, donc $f(x) = \frac{x}{x^2+1}$ est définie sur $\mathbb{R}$ : A est vraie. La formule du quotient donne
$$f'(x) = \frac{1 \times (x^2+1) - x \times 2x}{(x^2+1)^2} = \frac{1 - x^2}{(x^2+1)^2}.$$
B est vraie.

**Étape 2 — Justifier C.**
$f'(x) = 0 \iff 1 - x^2 = 0 \iff x = 1$ ou $x = -1$ (le dénominateur ne s'annule pas). C est vraie.

**Étape 3 — Réfuter D.**
Pour $x > 1$, on a $x^2 > 1$, donc $1 - x^2 < 0$ et $f'(x) < 0$ : $f$ est décroissante sur $]1\,;\,+\infty[$. D est fausse.

> **Conclusion.** Les bonnes réponses sont les propositions A : « $f$ est définie sur $\mathbb{R}$. », B : « $f'(x) = \dfrac{1-x^2}{(x^2+1)^2}$. » et C : « $f'(x)$ s'annule en $x = -1$ et en $x = 1$. ».`,
    r`**Étape 1 — Dériver et étudier le signe.**
Pour $f(x) = \frac{x}{x^2+1}$,
$$f'(x) = \frac{1 - x^2}{(x^2+1)^2} = \frac{(1-x)(1+x)}{(x^2+1)^2}.$$
Le dénominateur est strictement positif, donc $f'(x) > 0$ sur $]-1\,;\,1[$, $f'(x) < 0$ sur $]-\infty\,;\,-1[$ et sur $]1\,;\,+\infty[$. La proposition A est fausse (signe opposé) et B est fausse car $f$ n'est pas croissante sur $\mathbb{R}$.

**Étape 2 — Dresser les variations.**
$f$ est strictement décroissante sur $]-\infty\,;\,-1]$, croissante sur $[-1\,;\,1]$ et décroissante sur $[1\,;\,+\infty[$. Elle admet donc un minimum global en $-1$ et un maximum global en $1$.

**Étape 3 — Comparer les valeurs.**
$$f(-1) = \frac{-1}{1+1} = -\frac{1}{2}, \qquad f(1) = \frac{1}{1+1} = \frac{1}{2}.$$
Le minimum global vaut $-\frac{1}{2}$ en $x = -1$ (donc C est fausse : la valeur est associée au mauvais point) et le maximum global vaut $\frac{1}{2}$ en $x = 1$ : D est vraie.

> **Conclusion.** La bonne réponse est la proposition D : « $f$ admet un maximum global égal à $\dfrac{1}{2}$, atteint en $x = 1$. ».`,
    r`**Étape 1 — Simplifier et dériver sur $]0\,;\,+\infty[$ .**
Pour $x > 0$, $f(x) = \frac{x^2+16}{x} = x + \frac{16}{x}$, donc
$$f'(x) = 1 - \frac{16}{x^2} = \frac{x^2 - 16}{x^2} = \frac{(x-4)(x+4)}{x^2}.$$

**Étape 2 — Étudier le signe.**
Pour $x > 0$, $x^2 > 0$ et $x+4 > 0$ : $f'(x)$ a le signe de $x - 4$. Donc $f'(x) < 0$ sur $]0\,;\,4[$ et $f'(x) > 0$ sur $]4\,;\,+\infty[$.

**Étape 3 — Calculer le minimum.**
$f$ est strictement décroissante sur $]0\,;\,4]$ puis strictement croissante sur $[4\,;\,+\infty[$ : le minimum est atteint en $x = 4$ et vaut
$$f(4) = 4 + \frac{16}{4} = 4 + 4 = 8.$$

> **Conclusion.** Le minimum de $f$ sur $]0\,;\,+\infty[$ vaut $\boxed{8}$.`,
    r`**Étape 1 — Identifier $u$ et vérifier le domaine.**
On pose $u(x) = x^2+1$, donc $u'(x) = 2x$. Pour tout réel $x$, $u(x) \ge 1 > 0$ : le contenu de la racine est strictement positif et $u$ est dérivable sur $\mathbb{R}$.

**Étape 2 — Appliquer la formule.**
La fonction $f = \sqrt{u}$ est dérivable sur $\mathbb{R}$ et
$$f'(x) = \frac{u'(x)}{2\sqrt{u(x)}} = \frac{2x}{2\sqrt{x^2+1}} = \frac{x}{\sqrt{x^2+1}}.$$

**Étape 3 — Conclure.**
Aucune valeur réelle n'annule $u$, donc la condition $u > 0$ est satisfaite partout : $f$ est dérivable sur $\mathbb{R}$ tout entier. La réponse est oui.

> **Conclusion.** La réponse est « oui ».`,
    r`**Étape 1 — Justifier A et B.**
Pour $u > 0$, la formule de dérivation d'une racine carrée est $\left(\sqrt{u}\right)' = \frac{u'}{2\sqrt{u}}$ : A est vraie. La racine carrée $\sqrt{X}$ n'existe que pour $X \ge 0$, donc $f = \sqrt{u}$ est définie là où $u(x) \ge 0$ : B est vraie.

**Étape 2 — Justifier C.**
Pour $x \neq 0$, $\left(x + \frac{1}{x}\right)' = 1 - \frac{1}{x^2} = \frac{x^2-1}{x^2} = \frac{(x-1)(x+1)}{x^2}$. C est vraie.

**Étape 3 — Réfuter D.**
Pour $x \neq 0$, $\frac{x^2+3}{x} = x + \frac{3}{x}$, donc sa dérivée est $1 - \frac{3}{x^2} = \frac{x^2-3}{x^2}$ et non $\frac{x^2+3}{x^2}$. D est fausse.

> **Conclusion.** Les bonnes réponses sont les propositions A : « Pour $u > 0$, $\left(\sqrt{u}\right)' = \dfrac{u'}{2\sqrt{u}}$. », B : « La fonction $f = \sqrt{u}$ est définie là où $u(x) \ge 0$. » et C : « Pour $x \neq 0$, $\left(x + \dfrac{1}{x}\right)' = \dfrac{(x-1)(x+1)}{x^2}$. ».`,
    r`**Étape 1 — Poser $P$ et $Q$.**
On a $f = \frac{P}{Q}$ avec $P(x) = 2x$, $Q(x) = x^2+1$, donc $P'(x) = 2$ et $Q'(x) = 2x$. Le dénominateur $x^2+1$ ne s'annule jamais : $f$ est définie et dérivable sur $\mathbb{R}$.

**Étape 2 — Appliquer la formule du quotient.**
$$f'(x) = \frac{P'(x)Q(x) - P(x)Q'(x)}{(Q(x))^2} = \frac{2(x^2+1) - 2x \times 2x}{(x^2+1)^2} = \frac{2x^2 + 2 - 4x^2}{(x^2+1)^2}.$$

**Étape 3 — Simplifier et contrôler.**
$$f'(x) = \frac{2 - 2x^2}{(x^2+1)^2} = \frac{2(1-x^2)}{(x^2+1)^2}.$$
On vérifie que $f'(0) = 2$ et que $f'(x)$ s'annule en $x = -1$ et $x = 1$, où $f$ admet respectivement un minimum et un maximum.

> **Conclusion.** On a $f'(x) = \boxed{2(1-x^2)/(x^2+1)^2}$.`,
  ],
  "1re-etude-fonctions-p11-s4": [
    r`**Étape 1 — Énoncer le théorème.**
Si $f$ est continue sur $[a\,;\,b]$ et si $k$ est compris entre $f(a)$ et $f(b)$, alors l'équation $f(x) = k$ admet au moins une solution $c$ dans $[a\,;\,b]$.

**Étape 2 — Analyser les propositions.**
A ajoute l'unicité, qui n'est pas garantie sans stricte monotonie. C est absurde : $f$ n'est pas constante. D confond le TVI (qui porte sur $f$, pas sur $f'$) avec le théorème des accroissements finis.

**Étape 3 — Conclure.**
Le TVI donne l'existence d'au moins un $c \in [a\,;\,b]$ tel que $f(c) = k$ : la proposition B est la bonne.

> **Conclusion.** La bonne réponse est la proposition B : « il existe au moins un réel $c \in [a\,;\,b]$ tel que $f(c) = k$. ».`,
    r`**Étape 1 — Vérifier les hypothèses du corollaire.**
La fonction $f(x) = 2x+1$ est continue (affine) et strictement croissante sur $[0\,;\,3]$. De plus $k = 5$ vérifie $f(0) = 1 \le 5 \le 7 = f(3)$.

**Étape 2 — Conclure à l'existence et à l'unicité.**
D'après le TVI, l'équation $f(x) = 5$ admet au moins une solution dans $[0\,;\,3]$. Comme $f$ est strictement croissante, cette solution est unique.

**Étape 3 — Résoudre.**
$$f(x) = 5 \iff 2x + 1 = 5 \iff 2x = 4 \iff x = 2.$$
On vérifie que $2 \in [0\,;\,3]$.

> **Conclusion.** La solution est $x = \boxed{2}$.`,
    r`**Étape 1 — Rappeler les hypothèses du TVI.**
Le théorème des valeurs intermédiaires exige que $f$ soit définie et continue sur l'intervalle fermé $[a\,;\,b]$ tout entier.

**Étape 2 — Vérifier sur $[-1\,;\,1]$ .**
La fonction $f(x) = \frac{1}{x}$ n'est pas définie en $0$, qui appartient à $[-1\,;\,1]$. Elle n'est donc pas continue sur $[-1\,;\,1]$ : l'hypothèse manque.

**Étape 3 — Illustrer l'échec.**
On a pourtant $f(-1) = -1 < 0 < 1 = f(1)$, mais $f(x) = \frac{1}{x}$ ne peut jamais être nul. La conclusion du TVI tombe en défaut, ce qui confirme que la continuité est indispensable.

> **Conclusion.** La réponse est « non ».`,
    r`**Étape 1 — Justifier A et B.**
Le TVI requiert deux hypothèses : la continuité de $f$ sur $[a\,;\,b]$ et le fait que $k$ soit compris entre $f(a)$ et $f(b)$. A et B sont vraies.

**Étape 2 — Réfuter C.**
La stricte monotonie n'est pas nécessaire pour l'existence : elle sert seulement à garantir l'unicité de la solution. Une fonction continue non monotone peut prendre la valeur $k$ plusieurs fois. C est fausse.

**Étape 3 — Réfuter D.**
Le TVI ne demande pas que $f$ soit dérivable : la continuité suffit. Par exemple $f(x) = |x|$ est continue sur $[-1\,;\,1]$ sans être dérivable en $0$, et le TVI s'y applique. D est fausse.

> **Conclusion.** Les bonnes réponses sont les propositions A : « $f$ est continue sur $[a\,;\,b]$. » et B : « $k$ est compris entre $f(a)$ et $f(b)$. ».`,
    r`**Étape 1 — Existence.**
$f$ est continue sur $[a\,;\,b]$ et $k$ est compris entre $f(a)$ et $f(b)$ : d'après le TVI, il existe au moins un $c \in [a\,;\,b]$ tel que $f(c) = k$.

**Étape 2 — Unicité.**
Supposons deux solutions $c_1 < c_2$ dans $[a\,;\,b]$. Comme $f$ est strictement croissante, on aurait $f(c_1) < f(c_2)$, ce qui contredit $f(c_1) = f(c_2) = k$. Il y a donc une seule solution.

**Étape 3 — Conclure.**
Le corollaire du TVI donne l'existence et l'unicité : exactement une solution dans $[a\,;\,b]$. La proposition C est la bonne.

> **Conclusion.** La bonne réponse est la proposition C : « exactement une solution dans $[a\,;\,b]$. ».`,
    r`**Étape 1 — Justifier l'existence et l'unicité.**
$f(x) = x^2+x$ est continue et strictement croissante sur $[0\,;\,3]$. On a $f(0) = 0 \le 6 \le 12 = f(3)$ : le corollaire du TVI donne une unique solution à $f(x) = 6$ dans $[0\,;\,3]$.

**Étape 2 — Résoudre l'équation.**
$$x^2 + x = 6 \iff x^2 + x - 6 = 0 \iff (x-2)(x+3) = 0.$$
Les solutions sont $x = 2$ et $x = -3$.

**Étape 3 — Sélectionner la solution de l'intervalle.**
La valeur $-3$ n'appartient pas à $[0\,;\,3]$. La seule solution dans $[0\,;\,3]$ est donc $x = 2$. On vérifie $f(2) = 4 + 2 = 6$.

> **Conclusion.** La solution est $x = \boxed{2}$.`,
    r`**Étape 1 — Existence de la solution.**
$f$ est continue sur $[0\,;\,2]$ et $0$ est compris entre $f(0) = -1$ et $f(2) = 3$. D'après le TVI, il existe au moins un $c \in [0\,;\,2]$ tel que $f(c) = 0$.

**Étape 2 — Unicité.**
Comme $f$ est strictement croissante sur $[0\,;\,2]$, elle ne peut pas prendre deux fois la même valeur : la solution est unique.

**Étape 3 — Conclure.**
L'équation $f(x) = 0$ admet donc une unique solution dans $[0\,;\,2]$. La réponse est oui.

> **Conclusion.** La réponse est « oui ».`,
    r`**Étape 1 — Justifier A et B.**
A est l'énoncé même du TVI : $f$ continue sur $[a\,;\,b]$ et $k$ entre $f(a)$ et $f(b)$ donnent l'existence d'un $c \in [a\,;\,b]$ tel que $f(c) = k$. B est le corollaire du TVI : si $f$ est de plus strictement monotone, la solution est unique. A et B sont vraies.

**Étape 2 — Justifier C.**
Si $f(a)f(b) < 0$, alors $0$ est compris entre $f(a)$ et $f(b)$ (l'un est négatif, l'autre positif). Le TVI donne $c \in [a\,;\,b]$ tel que $f(c) = 0$. Comme $f(a) \neq 0$ et $f(b) \neq 0$, on a $c \neq a$ et $c \neq b$, donc $c \in ]a\,;\,b[$. C est vraie.

**Étape 3 — Réfuter D.**
Le TVI est un théorème d'existence : il assure qu'une solution existe mais ne permet pas de calculer sa valeur exacte. D est fausse.

> **Conclusion.** Les bonnes réponses sont les propositions A : « Si $f$ est continue sur $[a\,;\,b]$ et si $k$ est compris entre $f(a)$ et $f(b)$, alors il existe $c \in [a\,;\,b]$ tel que $f(c) = k$. », B : « Si de plus $f$ est strictement monotone sur $[a\,;\,b]$, alors la solution $c$ de $f(x) = k$ est unique. » et C : « Si $f$ est continue sur $[a\,;\,b]$ et si $f(a)f(b) < 0$, alors l'équation $f(x) = 0$ admet au moins une solution dans $]a\,;\,b[$. ».`,
    r`**Étape 1 — Vérifier les hypothèses.**
$f$ est continue sur $[0\,;\,3]$ et $0$ est compris entre $f(0) = 1$ et $f(3) = -2$ (on a $-2 \le 0 \le 1$).

**Étape 2 — Appliquer le TVI.**
Il existe donc un réel $c \in [0\,;\,3]$ tel que $f(c) = 0$. Comme $f(0) = 1 \neq 0$ et $f(3) = -2 \neq 0$, la solution n'est ni en $0$ ni en $3$ : $c \in ]0\,;\,3[$.

**Étape 3 — Écarter les affirmations trop fortes.**
Le TVI donne l'existence, pas l'unicité : C n'est pas garanti (il faudrait la stricte monotonie). B est faux : la continuité ne donne pas la monotonie. D contredit le TVI. A est bien l'affirmation garantie.

> **Conclusion.** La bonne réponse est la proposition A : « L'équation $f(x) = 0$ admet au moins une solution dans $]0\,;\,3[$. ».`,
    r`**Étape 1 — Repérer les changements de signe.**
$f$ est continue sur $\mathbb{R}$. Sur $[-2\,;\,-1]$ : $f(-2) = -1 < 0$ et $f(-1) = 3 > 0$, donc le TVI donne une solution dans $]-2\,;\,-1[$. Sur $[0\,;\,1]$ : $f(0) = 1 > 0$ et $f(1) = -1 < 0$, donc une solution dans $]0\,;\,1[$. Sur $[1\,;\,2]$ : $f(1) = -1 < 0$ et $f(2) = 3 > 0$, donc une solution dans $]1\,;\,2[$.

**Étape 2 — Majorer le nombre de solutions.**
$f$ est une fonction polynôme de degré $3$ : l'équation $f(x) = 0$ a au plus $3$ solutions dans $\mathbb{R}$.

**Étape 3 — Conclure.**
On a mis en évidence trois solutions distinctes, et il ne peut pas y en avoir davantage : l'équation admet exactement $3$ solutions dans $\mathbb{R}$.

> **Conclusion.** L'équation admet $\boxed{3}$ solutions dans $\mathbb{R}$.`,
    r`**Étape 1 — Vérifier les hypothèses.**
$f$ est continue et strictement décroissante sur $[1\,;\,4]$, avec $f(1) = 5$ et $f(4) = -1$. Le réel $k = 2$ vérifie $f(4) = -1 \le 2 \le 5 = f(1)$.

**Étape 2 — Appliquer le corollaire du TVI.**
Le TVI donne l'existence d'une solution $c \in [1\,;\,4]$ telle que $f(c) = 2$. La stricte décroissance garantit l'unicité : si $c_1 < c_2$ et $f(c_1) = f(c_2)$, on aurait $f(c_1) > f(c_2)$, contradiction.

**Étape 3 — Conclure.**
L'équation $f(x) = 2$ admet exactement une solution dans $[1\,;\,4]$. La proposition D est la bonne.

> **Conclusion.** La bonne réponse est la proposition D : « exactement une solution. ».`,
    r`**Étape 1 — Justifier l'existence et l'unicité.**
$f(x) = x^3+3x$ est continue et strictement croissante sur $\mathbb{R}$. On a $f(0) = 0 \le 4 \le 14 = f(2)$ : le corollaire du TVI donne une unique solution à $f(x) = 4$ dans $[0\,;\,2]$, donc dans $\mathbb{R}$.

**Étape 2 — Résoudre.**
$$f(x) = 4 \iff x^3 + 3x = 4 \iff x^3 + 3x - 4 = 0.$$
On remarque que $x = 1$ est solution : $1^3 + 3 \times 1 = 4$. On peut factoriser :
$$x^3 + 3x - 4 = (x-1)(x^2 + x + 4).$$

**Étape 3 — Écarter les autres solutions éventuelles.**
Le discriminant de $x^2 + x + 4$ vaut $1 - 16 = -15 < 0$ : le facteur quadratique ne s'annule jamais. La seule solution réelle est donc $x = 1$.

> **Conclusion.** La solution est $x = \boxed{1}$.`,
    r`**Étape 1 — Vérifier les hypothèses.**
La fonction $f(x) = x^2 - 2$ est continue sur $[0\,;\,2]$ et strictement croissante sur cet intervalle. De plus $f(0) = -2 \le 0 \le 2 = f(2)$.

**Étape 2 — Appliquer le corollaire du TVI.**
Le TVI garantit l'existence d'au moins une solution $c \in [0\,;\,2]$ à $f(x) = 0$. La stricte monotonie garantit l'unicité : deux solutions distinctes donneraient deux images différentes.

**Étape 3 — Vérifier.**
On a $f(x) = 0 \iff x^2 = 2 \iff x = \sqrt{2}$ ou $x = -\sqrt{2}$. Seule $\sqrt{2} \approx 1{,}41$ appartient à $[0\,;\,2]$. La réponse est oui.

> **Conclusion.** La réponse est « oui ».`,
    r`**Étape 1 — Justifier A, B et C.**
$f$ est une fonction polynôme, donc continue sur $\mathbb{R}$ : A est vraie. Comme $f(0) = 1 > 0$ et $f(1) = -1 < 0$, le réel $0$ est compris entre $f(0)$ et $f(1)$ : le TVI donne une solution dans $]0\,;\,1[$. B est vraie. De même, $f(-2) = -1 < 0$ et $f(-1) = 3 > 0$ donnent une solution dans $]-2\,;\,-1[$. C est vraie.

**Étape 2 — Réfuter D.**
Sur $[1\,;\,2]$, on a $f(1) = -1 < 0$ et $f(2) = 3 > 0$ : le TVI donne une troisième solution dans $]1\,;\,2[$. Les trois solutions sont distinctes (dans $]-2\,;\,-1[$, $]0\,;\,1[$ et $]1\,;\,2[$). Il y en a donc au moins trois, pas exactement deux. D est fausse.

**Étape 3 — Conclure.**
Les affirmations correctes sont A, B et C.

> **Conclusion.** Les bonnes réponses sont les propositions A : « $f$ est continue sur $\mathbb{R}$. », B : « $f(0) = 1 > 0$ et $f(1) = -1 < 0$, donc le TVI donne une solution de $f(x) = 0$ dans $]0\,;\,1[$. » et C : « $f(-2) = -1 < 0$ et $f(-1) = 3 > 0$, donc le TVI donne une solution de $f(x) = 0$ dans $]-2\,;\,-1[$. ».`,
    r`**Étape 1 — Vérifier chaque hypothèse.**
La fonction $f(x) = \frac{1}{x}$ est bien définie sur $[-1\,;\,1] \setminus \{0\}$ mais pas en $0$, donc pas sur tout $[-1\,;\,1]$. Le réel $0$ est bien compris entre $f(-1) = -1$ et $f(1) = 1$, et $f$ n'est pas croissante sur $[-1\,;\,1]$ (elle est décroissante sur chaque intervalle de son domaine).

**Étape 2 — Identifier l'hypothèse manquante.**
Le TVI exige la continuité de $f$ sur l'intervalle fermé $[a\,;\,b]$ tout entier. Ici $f$ n'est pas définie en $0$, donc pas continue sur $[-1\,;\,1]$ : c'est l'hypothèse qui manque.

**Étape 3 — Conclure.**
Sans continuité sur $[-1\,;\,1]$, le TVI ne s'applique pas, et l'absence de solution à $f(x) = 0$ n'a rien de contradictoire. La proposition B est la bonne.

> **Conclusion.** La bonne réponse est la proposition B : « $f$ est continue sur $[-1\,;\,1]$. ».`,
    r`**Étape 1 — Vérifier les hypothèses du corollaire.**
La fonction $f(x) = x^3+x-1$ est une fonction polynôme : elle est continue sur $\mathbb{R}$, donc sur $[0\,;\,1]$. Sa dérivée $f'(x) = 3x^2+1 > 0$ pour tout réel $x$, donc $f$ est strictement croissante sur $[0\,;\,1]$.

**Étape 2 — Appliquer le TVI.**
On a $f(0) = -1 < 0$ et $f(1) = 1 > 0$ : $0$ est compris entre $f(0)$ et $f(1)$. Le TVI donne une solution dans $]0\,;\,1[$ et la stricte monotonie la rend unique.

**Étape 3 — Écarter les autres propositions.**
B et C contredisent le résultat. D est faux : le TVI ne demande pas $f' < 0$ ; avoir $f' > 0$ est au contraire l'argument qui donne la stricte monotonie et l'unicité.

> **Conclusion.** La bonne réponse est la proposition A : « L'équation $f(x) = 0$ admet une unique solution dans $]0\,;\,1[$. ».`,
    r`**Étape 1 — Étudier sur $[0\,;\,1]$ .**
$f$ est continue sur $\mathbb{R}$. On a $f(0) = 1 > 0$ et $f(1) = -1 < 0$ : d'après le TVI, il existe une solution $\alpha \in ]0\,;\,1[$ à $f(x) = 0$.

**Étape 2 — Étudier sur $[1\,;\,2]$ .**
On a $f(1) = -1 < 0$ et $f(2) = 3 > 0$ : d'après le TVI, il existe une solution $\beta \in ]1\,;\,2[$ à $f(x) = 0$.

**Étape 3 — Conclure sur $[0\,;\,2]$ .**
Les deux solutions $\alpha$ et $\beta$ sont distinctes. De plus $f$ est un polynôme de degré $3$, donc l'équation $f(x) = 0$ a au plus $3$ solutions réelles ; la troisième est dans $]-2\,;\,-1[$, hors de $[0\,;\,2]$. Il y a donc exactement $2$ solutions dans $[0\,;\,2]$ (et la stricte monotonie sur chacun des deux intervalles garantit qu'il n'y en a pas d'autre sur chaque intervalle).

> **Conclusion.** L'équation admet $\boxed{2}$ solutions dans $[0\,;\,2]$.`,
    r`**Étape 1 — Ce que donne le TVI.**
$f$ est continue sur $[0\,;\,1]$ et $0$ est compris entre $f(0) = -2$ et $f(1) = 3$. Le TVI permet donc d'affirmer que l'équation $f(x) = 0$ admet au moins une solution dans $[0\,;\,1]$.

**Étape 2 — Ce que le TVI ne donne pas.**
L'unicité exige la stricte monotonie de $f$ sur $[0\,;\,1]$. Or $f$ n'est pas strictement monotone : elle peut passer deux ou trois fois par la valeur $0$.

**Étape 3 — Contre-exemple.**
Considérons la fonction affine par morceaux telle que $f(0) = -2$, $f(0{,}25) = 1$, $f(0{,}5) = -1$ et $f(1) = 3$ : elle est continue sur $[0\,;\,1]$, non monotone, et vérifie les valeurs aux bornes. Comme $f(0{,}25) = 1 > 0 > -1 = f(0{,}5)$, le TVI donne une solution dans $]0{,}25\,;\,0{,}5[$ ; comme $f(0{,}5) = -1 < 0 < 3 = f(1)$, il en donne une seconde dans $]0{,}5\,;\,1[$. L'équation $f(x) = 0$ admet donc deux solutions : l'unicité n'est pas garantie, on ne peut pas l'affirmer.

> **Conclusion.** La réponse est « non ».`,
    r`**Étape 1 — Justifier A et B.**
Le TVI suppose $f$ continue sur $[a\,;\,b]$ : A est vraie. Pour l'unicité, il faut ajouter la stricte monotonie de $f$ sur $[a\,;\,b]$ : B est vraie.

**Étape 2 — Justifier C.**
Si $f$ est continue et strictement croissante sur $[a\,;\,b]$ avec $f(a) < 0 < f(b)$, le corollaire du TVI donne une unique solution $c \in [a\,;\,b]$ à $f(x) = 0$. Comme $f(a) < 0$ et $f(b) > 0$, on a $c \neq a$ et $c \neq b$, donc $c \in ]a\,;\,b[$. C est vraie.

**Étape 3 — Réfuter D.**
Sans continuité, le TVI ne s'applique pas. Par exemple $f(x) = \frac{1}{x}$ sur $[-1\,;\,1]$ vérifie $f(-1) = -1 < 0 < 1 = f(1)$ mais $f(x) = 0$ n'a aucune solution. D est fausse.

> **Conclusion.** Les bonnes réponses sont les propositions A : « Le TVI exige la continuité de $f$ sur $[a\,;\,b]$. », B : « L'unicité de la solution de $f(x) = k$ exige la stricte monotonie de $f$ sur $[a\,;\,b]$. » et C : « Si $f$ est continue et strictement croissante sur $[a\,;\,b]$ avec $f(a) < 0 < f(b)$, l'unique solution de $f(x) = 0$ est dans $]a\,;\,b[$. ».`,
    r`**Étape 1 — Localiser les solutions.**
$f(x) = x^3 - 3x$ est continue sur $\mathbb{R}$. On calcule $f(-2) = -8 + 6 = -2$, $f(-1) = 2$, $f(0) = 0$, $f(1) = -2$, $f(2) = 2$. L'équation $f(x) = 1$ équivaut à $f(x) - 1 = 0$.

**Étape 2 — Appliquer le TVI sur trois intervalles.**
Sur $[-2\,;\,-1]$ : $f(-2) = -2 < 1 < 2 = f(-1)$ donne une solution. Sur $[-1\,;\,0]$ : $f(-1) = 2 > 1 > 0 = f(0)$ donne une solution. Sur $[0\,;\,1]$ : $f(0) = 0 < 1$ et $f(1) = -2 < 1$ : pas de conclusion par TVI directement ; en revanche sur $[0\,;\,2]$, $f(0) = 0 < 1 < 2 = f(2)$ donne une solution dans $]0\,;\,2[$.

**Étape 3 — Conclure.**
Les intervalles $[-2\,;\,-1]$, $[-1\,;\,0]$ et $]0\,;\,2[$ sont disjoints deux à deux (sauf en $-1$ et $0$ où $f$ ne vaut pas $1$) : on obtient trois solutions distinctes. Comme $f$ est de degré $3$, $f(x) = 1$ a au plus $3$ solutions. Il y en a donc exactement $3$.

> **Conclusion.** L'équation admet $\boxed{3}$ solutions dans $\mathbb{R}$.`,
  ],
  "1re-etude-fonctions-p11-s5": [
    r`**Étape 1 — Rappeler la méthode.**
La méthode d'optimisation comporte cinq temps : choisir la variable $x$ et l'intervalle $I$, exprimer $G(x)$, calculer $G'(x)$ et étudier son signe, dresser le tableau de variations, puis conclure avec $G(x_0)$ en vérifiant $x_0 \in I$ et les unités.

**Étape 2 — Situer la première étape.**
Sans expression de $G(x)$ ni intervalle d'étude, on ne peut ni dériver ni dresser de tableau. La première étape est donc de modéliser : exprimer $G(x)$ en fonction de $x$ et préciser $I$.

**Étape 3 — Éliminer les autres propositions.**
B est une simple évaluation, C et D sont les étapes finales de la méthode. La bonne réponse est A.

> **Conclusion.** La bonne réponse est la proposition A : « Exprimer la grandeur $G(x)$ en fonction d'une variable $x$ et préciser l'intervalle d'étude $I$. ».`,
    r`**Étape 1 — Dériver et étudier le signe.**
$G(x) = x^2 - 6x + 5$ est dérivable sur $[0\,;\,5]$ et $G'(x) = 2x - 6$. On a $G'(x) = 0 \iff x = 3$, et $G'(x) < 0$ pour $x < 3$, $G'(x) > 0$ pour $x > 3$.

**Étape 2 — Vérifier l'appartenance du point critique.**
On a $3 \in [0\,;\,5]$ : le point critique appartient bien à l'intervalle d'étude.

**Étape 3 — Calculer la valeur du minimum.**
$G$ est décroissante sur $[0\,;\,3]$ puis croissante sur $[3\,;\,5]$ : le minimum est atteint en $x = 3$ et vaut
$$G(3) = 3^2 - 6 \times 3 + 5 = 9 - 18 + 5 = -4.$$
On contrôle les valeurs aux bornes : $G(0) = 5$ et $G(5) = 0$, toutes deux supérieures à $-4$.

> **Conclusion.** Le minimum de $G$ sur $[0\,;\,5]$ est $\boxed{-4}$.`,
    r`**Étape 1 — Calculer la dérivée.**
$G(x) = 2x+3$ est dérivable sur $[0\,;\,4]$ et $G'(x) = 2$.

**Étape 2 — Étudier le signe.**
Pour tout $x \in [0\,;\,4]$, $G'(x) = 2 > 0$ : la dérivée ne s'annule jamais sur $[0\,;\,4]$.

**Étape 3 — Conclure.**
$G$ est strictement croissante sur $[0\,;\,4]$. Son maximum est atteint à la borne $x = 4$ (valeur $11$) et son minimum à la borne $x = 0$ (valeur $3$). Aucun extremum n'est atteint à l'intérieur de l'intervalle : la réponse est non.

> **Conclusion.** La réponse est « non ».`,
    r`**Étape 1 — Justifier A, B et C.**
La méthode d'optimisation commence par l'expression de $G(x)$ sur un intervalle $I$ (A), se poursuit par le calcul de $G'(x)$, l'étude de son signe et le tableau de variations (B), et se termine par la conclusion $G(x_0)$ avec vérification que $x_0 \in I$ et des unités (C). A, B et C sont vraies.

**Étape 2 — Réfuter D.**
Si $G'$ ne s'annule pas sur $I$, $G$ est strictement monotone sur $I$ : son optimum est atteint à une borne de $I$, pas à l'intérieur. Par exemple $G(x) = 2x+3$ sur $[0\,;\,4]$ atteint son maximum en $4$, une borne. D est fausse.

**Étape 3 — Conclure.**
Les trois affirmations correctes sont A, B et C.

> **Conclusion.** Les bonnes réponses sont les propositions A : « On exprime la grandeur $G(x)$ en fonction de la variable $x$ sur un intervalle $I$. », B : « On calcule $G'(x)$, on étudie son signe et on dresse le tableau de variations. » et C : « On conclut par la valeur $G(x_0)$ en vérifiant que $x_0 \in I$ et en précisant les unités. ».`,
    r`**Étape 1 — Développer et dériver.**
Pour $x \in [0\,;\,10]$, $G(x) = x(10-x) = 10x - x^2$, donc
$$G'(x) = 10 - 2x.$$

**Étape 2 — Étudier le signe.**
$G'(x) = 0 \iff x = 5$, et $5 \in [0\,;\,10]$. Pour $x < 5$, $G'(x) > 0$ ; pour $x > 5$, $G'(x) < 0$. $G$ est donc croissante sur $[0\,;\,5]$ puis décroissante sur $[5\,;\,10]$.

**Étape 3 — Calculer le maximum.**
Le maximum est atteint en $x = 5$ et vaut
$$G(5) = 5 \times (10 - 5) = 5 \times 5 = 25.$$
On vérifie $G(0) = G(10) = 0 < 25$.

> **Conclusion.** Le maximum de $G$ sur $[0\,;\,10]$ est $\boxed{25}$.`,
    r`**Étape 1 — Dériver sur $]0\,;\,+\infty[$ .**
$G(x) = 4x + \frac{1}{x}$ est dérivable sur $]0\,;\,+\infty[$ et
$$G'(x) = 4 - \frac{1}{x^2} = \frac{4x^2 - 1}{x^2} = \frac{(2x-1)(2x+1)}{x^2}.$$

**Étape 2 — Étudier le signe.**
Pour $x > 0$, $x^2 > 0$ et $2x+1 > 0$ : $G'(x)$ a le signe de $2x-1$. Donc $G'(x) < 0$ sur $]0\,;\,\frac{1}{2}[$ et $G'(x) > 0$ sur $]\frac{1}{2}\,;\,+\infty[$.

**Étape 3 — Calculer le minimum.**
Le point critique $x = \frac{1}{2}$ appartient à $]0\,;\,+\infty[$ et donne le minimum :
$$G\left(\frac{1}{2}\right) = 4 \times \frac{1}{2} + \frac{1}{\frac{1}{2}} = 2 + 2 = 4.$$
La proposition B est la bonne.

> **Conclusion.** La bonne réponse est la proposition B : « $4$ ».`,
    r`**Étape 1 — Dériver et factoriser.**
Pour $x > 0$, $G(x) = x + \frac{9}{x}$ et
$$G'(x) = 1 - \frac{9}{x^2} = \frac{x^2 - 9}{x^2} = \frac{(x-3)(x+3)}{x^2}.$$

**Étape 2 — Étudier le signe.**
Pour $x > 0$, $x^2 > 0$ et $x+3 > 0$ : $G'(x)$ a le signe de $x-3$. Donc $G'(x) < 0$ sur $]0\,;\,3[$ et $G'(x) > 0$ sur $]3\,;\,+\infty[$.

**Étape 3 — Calculer le minimum.**
$G$ décroît sur $]0\,;\,3]$ puis croît sur $[3\,;\,+\infty[$ : le minimum est atteint en $x = 3 \in ]0\,;\,+\infty[$ et vaut
$$G(3) = 3 + \frac{9}{3} = 3 + 3 = 6.$$

> **Conclusion.** Le minimum de $G$ sur $]0\,;\,+\infty[$ est $\boxed{6}$.`,
    r`**Étape 1 — Résoudre $G'(x) = 0$.**
$G'(x) = 2x - 4 = 0 \iff 2x = 4 \iff x = 2$. Le point critique est donc $x = 2$.

**Étape 2 — Vérifier l'appartenance à l'intervalle d'étude.**
L'intervalle d'étude est $I = ]0\,;\,+\infty[$. On a $2 > 0$, donc $2 \in ]0\,;\,+\infty[$.

**Étape 3 — Contrôler.**
$G'(x) < 0$ sur $]0\,;\,2[$ et $G'(x) > 0$ sur $]2\,;\,+\infty[$ : $G$ admet un minimum en $x = 2$, qui appartient bien à $I$. La réponse est oui.

> **Conclusion.** La réponse est « oui ».`,
    r`**Étape 1 — Justifier A et B.**
$G(x) = x^2 - 6x + 2$ est dérivable sur $[0\,;\,4]$ et $G'(x) = 2x - 6$ : A est vraie. $G'(x) = 0 \iff 2x - 6 = 0 \iff x = 3$ : B est vraie.

**Étape 2 — Justifier C.**
On a $0 \le 3 \le 4$, donc le point critique $x = 3$ appartient à l'intervalle $[0\,;\,4]$ : C est vraie.

**Étape 3 — Réfuter D.**
$G'(x) < 0$ pour $x < 3$ et $G'(x) > 0$ pour $x > 3$ : $G$ décroît puis croît, le minimum est en $x = 3$ et vaut $G(3) = 9 - 18 + 2 = -7$. Or $G(0) = 2 \neq -7$ : D est fausse ( $G(0) = 2$ est en réalité le maximum sur $[0\,;\,4]$).

> **Conclusion.** Les bonnes réponses sont les propositions A : « $G'(x) = 2x - 6$. », B : « $G'$ s'annule en $x = 3$. » et C : « Le point critique $x = 3$ appartient à l'intervalle $[0\,;\,4]$. ».`,
    r`**Étape 1 — Calculer la dérivée.**
$G(x) = 3x - 1$ est dérivable sur $[0\,;\,5]$ et $G'(x) = 3$.

**Étape 2 — Étudier le signe.**
Pour tout $x \in [0\,;\,5]$, $G'(x) = 3 > 0$ : la dérivée ne s'annule jamais sur $I$.

**Étape 3 — Conclure.**
$G$ est strictement croissante sur $[0\,;\,5]$ : son maximum est atteint à la borne $x = 5$ et vaut $G(5) = 14$, son minimum à la borne $x = 0$ et vaut $-1$. L'optimum est bien atteint à une borne : la réponse est oui.

> **Conclusion.** La réponse est « oui ».`,
    r`**Étape 1 — Développer et dériver.**
$G(x) = x(20-x) = 20x - x^2$ sur $[0\,;\,20]$, donc $G'(x) = 20 - 2x$.

**Étape 2 — Résoudre $G'(x) = 0$.**
$$20 - 2x = 0 \iff 2x = 20 \iff x = 10.$$
De plus $10 \in [0\,;\,20]$.

**Étape 3 — Vérifier qu'il s'agit du maximum.**
Pour $x < 10$, $G'(x) > 0$ ; pour $x > 10$, $G'(x) < 0$ : $G$ croît puis décroît, son maximum est donc atteint en $x = 10$ (et vaut $10 \times 10 = 100$). La proposition C est la bonne.

> **Conclusion.** La bonne réponse est la proposition C : « $x = 10$ ».`,
    r`**Étape 1 — Dériver et factoriser.**
Pour $x > 0$, $G(x) = 2x + \frac{8}{x}$ et
$$G'(x) = 2 - \frac{8}{x^2} = \frac{2x^2 - 8}{x^2} = \frac{2(x-2)(x+2)}{x^2}.$$

**Étape 2 — Étudier le signe.**
Pour $x > 0$, $x^2 > 0$ et $x+2 > 0$ : $G'(x)$ a le signe de $x - 2$. Donc $G'(x) < 0$ sur $]0\,;\,2[$ et $G'(x) > 0$ sur $]2\,;\,+\infty[$.

**Étape 3 — Calculer le minimum.**
Le point critique $x = 2$ appartient à $]0\,;\,+\infty[$ et donne le minimum :
$$G(2) = 2 \times 2 + \frac{8}{2} = 4 + 4 = 8.$$

> **Conclusion.** Le minimum de $G$ sur $]0\,;\,+\infty[$ est $\boxed{8}$.`,
    r`**Étape 1 — Résoudre $G'(x) = 0$ sur $]0\,;\,+\infty[$ .**
$$G'(x) = 2x - \frac{4}{x^2} = 0 \iff 2x = \frac{4}{x^2} \iff 2x^3 = 4 \iff x^3 = 2 \iff x = \sqrt[3]{2}.$$
Le point critique est $x = \sqrt[3]{2} \approx 1{,}26$, et non $x = 2$.

**Étape 2 — Vérifier la valeur de $G'(2)$.**
En $x = 2$, $G'(2) = 4 - \frac{4}{4} = 3 > 0$ : la dérivée n'est pas nulle en $2$, la fonction est encore croissante en ce point.

**Étape 3 — Conclure.**
$G'$ s'annule en $x = \sqrt[3]{2}$, où $G'$ passe du négatif au positif : c'est là que $G$ admet son minimum, pas en $x = 2$. La réponse est non.

> **Conclusion.** La réponse est « non ».`,
    r`**Étape 1 — Justifier A et C.**
Un rectangle de périmètre $20$ cm a pour demi-périmètre $10$ cm. Si la longueur est $x$, la largeur est $10 - x$ : A est vraie. La longueur et la largeur doivent être strictement positives : $x > 0$ et $10 - x > 0$, soit $0 < x < 10$. L'intervalle d'étude est donc $I = ]0\,;\,10[$ : C est vraie.

**Étape 2 — Justifier B.**
L'aire vaut $A(x) = x(10-x)$ pour $x \in ]0\,;\,10[$ : B est vraie.

**Étape 3 — Réfuter D.**
$A(x) = 10x - x^2$, donc $A'(x) = 10 - 2x$, qui s'annule en $x = 5 \in ]0\,;\,10[$. $A'$ est positive avant $5$, négative après : le maximum vaut $A(5) = 5 \times 5 = 25$ cm$^2$, pas $100$ cm$^2$. D est fausse.

> **Conclusion.** Les bonnes réponses sont les propositions A : « La largeur vaut $10 - x$ (en cm). », B : « $A(x) = x(10-x)$ pour $x \in ]0\,;\,10[$. » et C : « L'intervalle d'étude est $I = ]0\,;\,10[$. ».`,
    r`**Étape 1 — Modéliser le problème.**
Soit $x$ la longueur (en cm) du rectangle, avec $0 < x < 12$ (demi-périmètre égal à $12$ cm). La largeur vaut $12 - x$ et l'aire est
$$A(x) = x(12-x) = 12x - x^2.$$

**Étape 2 — Dériver et étudier le signe.**
$A'(x) = 12 - 2x$, qui s'annule en $x = 6$. Pour $x < 6$, $A'(x) > 0$ ; pour $x > 6$, $A'(x) < 0$. Le point critique $x = 6$ appartient bien à $]0\,;\,12[$.

**Étape 3 — Conclure avec l'unité.**
$A$ est croissante sur $]0\,;\,6]$ puis décroissante sur $[6\,;\,12[$ : l'aire maximale est atteinte en $x = 6$ cm (rectangle de largeur $12 - 6 = 6$ cm, c'est un carré) et vaut
$$A(6) = 6 \times 6 = 36\ \text{cm}^2.$$

> **Conclusion.** L'aire maximale vaut $\boxed{36}$ cm$^2$.`,
    r`**Étape 1 — Dériver et factoriser.**
Pour $x > 0$, $G(x) = 2x + \frac{50}{x}$ et
$$G'(x) = 2 - \frac{50}{x^2} = \frac{2x^2 - 50}{x^2} = \frac{2(x-5)(x+5)}{x^2}.$$

**Étape 2 — Étudier le signe.**
Pour $x > 0$, $x^2 > 0$ et $x+5 > 0$ : $G'(x)$ a le signe de $x - 5$. Donc $G'(x) < 0$ sur $]0\,;\,5[$ et $G'(x) > 0$ sur $]5\,;\,+\infty[$.

**Étape 3 — Calculer le minimum.**
Le point critique $x = 5$ appartient à $]0\,;\,+\infty[$ et donne le minimum :
$$G(5) = 2 \times 5 + \frac{50}{5} = 10 + 10 = 20.$$
La proposition D est la bonne.

> **Conclusion.** La bonne réponse est la proposition D : « $20$ ».`,
    r`**Étape 1 — Dériver et factoriser.**
Pour $x > 0$, $G(x) = x^2 + \frac{16}{x}$ et
$$G'(x) = 2x - \frac{16}{x^2} = \frac{2x^3 - 16}{x^2} = \frac{2(x^3 - 8)}{x^2}.$$

**Étape 2 — Étudier le signe.**
Pour $x > 0$, $x^2 > 0$ et $x^3 - 8 = 0 \iff x = 2$. Donc $G'(x) < 0$ sur $]0\,;\,2[$ et $G'(x) > 0$ sur $]2\,;\,+\infty[$.

**Étape 3 — Calculer le minimum.**
Le point critique $x = 2$ appartient à $]0\,;\,+\infty[$ et donne le minimum :
$$G(2) = 2^2 + \frac{16}{2} = 4 + 8 = 12.$$

> **Conclusion.** Le minimum de $G$ sur $]0\,;\,+\infty[$ est $\boxed{12}$.`,
    r`**Étape 1 — Dériver et étudier le signe.**
$G(x) = x^2 - 2x + 3$ est dérivable sur $[2\,;\,5]$ et $G'(x) = 2x - 2$. Or $x \ge 2$ entraîne $2x - 2 \ge 2 > 0$.

**Étape 2 — Conclure sur les variations.**
$G'(x) > 0$ sur $[2\,;\,5]$ : la dérivée ne s'annule pas sur $[2\,;\,5]$ et $G$ est strictement croissante sur cet intervalle. Le point critique $x = 1$ (où $G'$ s'annule sur $\mathbb{R}$) n'appartient pas à $[2\,;\,5]$.

**Étape 3 — Identifier l'optimum.**
Le minimum de $G$ sur $[2\,;\,5]$ est atteint à la borne $x = 2$ et vaut $G(2) = 4 - 4 + 3 = 3$ ; le maximum est atteint à la borne $x = 5$ et vaut $18$. L'optimum est donc bien atteint à une borne : la réponse est oui.

> **Conclusion.** La réponse est « oui ».`,
    r`**Étape 1 — Justifier A et B.**
Le demi-périmètre vaut $12$ cm : si la longueur est $x$, la largeur est $12 - x$, donc l'aire est $A(x) = x(12-x)$ : A est vraie. En développant, $A(x) = 12x - x^2$, donc $A'(x) = 12 - 2x$ : B est vraie.

**Étape 2 — Justifier C.**
$A'(x) = 0 \iff 12 - 2x = 0 \iff x = 6$. On a $6 \in ]0\,;\,12[$. $A'$ est positive sur $]0\,;\,6[$ et négative sur $]6\,;\,12[$ : $A$ admet un maximum en $x = 6$, égal à
$$A(6) = 6(12 - 6) = 36\ \text{cm}^2.$$
C est vraie.

**Étape 3 — Réfuter D.**
En $x = 3$, $A(3) = 3 \times 9 = 27$ cm$^2 < 36$ cm$^2$ : le maximum n'est pas atteint en $x = 3$. D est fausse.

> **Conclusion.** Les bonnes réponses sont les propositions A : « $A(x) = x(12-x)$. », B : « $A'(x) = 12 - 2x$. » et C : « L'aire maximale vaut $36$ cm$^2$, atteinte pour $x = 6$ cm. ».`,
    r`**Étape 1 — Justifier A et B.**
$G(x) = x^3 - 12x + 5$ est dérivable sur $]0\,;\,+\infty[$ et $G'(x) = 3x^2 - 12$ : A est vraie. $G'(x) = 0 \iff 3x^2 = 12 \iff x^2 = 4 \iff x = 2$ ou $x = -2$ : B est vraie.

**Étape 2 — Justifier C.**
Sur $I = ]0\,;\,+\infty[$ (l'intervalle d'étude), la racine négative $-2$ est exclue : le seul point critique de $I$ est $x = 2$, qui appartient bien à $I$. Pour $0 < x < 2$, $G'(x) < 0$ ; pour $x > 2$, $G'(x) > 0$. $G$ admet donc un minimum en $x = 2$, égal à
$$G(2) = 2^3 - 12 \times 2 + 5 = 8 - 24 + 5 = -11.$$
C est vraie.

**Étape 3 — Réfuter D.**
La valeur $G(0) = 5$ n'est pas le minimum : $G(2) = -11 < 5$, et $0$ n'appartient pas à $]0\,;\,+\infty[$. D est fausse.

> **Conclusion.** Les bonnes réponses sont les propositions A : « $G'(x) = 3x^2 - 12$. », B : « $G'$ s'annule en $x = 2$ et en $x = -2$. » et C : « Sur $]0\,;\,+\infty[$, le seul point critique est $x = 2$ et $G$ y admet un minimum égal à $-11$. ».`,
  ],
  "1re-etude-fonctions-p11-s6": [
    r`**Étape 1 — Se ramener à une comparaison à zéro.**
L'inégalité $f(x) \ge g(x)$ équivaut à $f(x) - g(x) \ge 0$. On pose donc $h(x) = f(x) - g(x)$ et on étudie le signe de $h$ sur $I$.

**Étape 2 — Utiliser le minimum de $h$.**
Si le minimum de $h$ sur $I$ est positif ou nul, alors $h(x) \ge 0$ pour tout $x \in I$, donc $f(x) \ge g(x)$ sur $I$.

**Étape 3 — Éliminer les autres propositions.**
B utilise la somme, qui ne renseigne pas sur la différence. C compare les dérivées, ce qui donne la monotonie mais pas directement le signe de $f - g$. D inverse l'ordre et montrerait $g \ge f$. La bonne réponse est A.

> **Conclusion.** La bonne réponse est la proposition A : « $h(x) = f(x) - g(x)$ et on montre que le minimum de $h$ sur $I$ est positif ou nul. ».`,
    r`**Étape 1 — Étudier la fonction $h(x) = x + \frac{1}{x} - 2$ sur $]0\,;\,+\infty[$ .**
Pour $x > 0$,
$$h(x) = \frac{x^2 - 2x + 1}{x} = \frac{(x-1)^2}{x}.$$

**Étape 2 — Étudier le signe et repérer l'égalité.**
Pour $x > 0$, le dénominateur $x$ est strictement positif et $(x-1)^2 \ge 0$, donc $h(x) \ge 0$. L'égalité $h(x) = 0$ a lieu si et seulement si $(x-1)^2 = 0$, c'est-à-dire $x = 1$.

**Étape 3 — Vérifier.**
En $x = 1$, on a bien $1 + \frac{1}{1} = 2$. L'égalité est donc atteinte en $x = 1$.

> **Conclusion.** L'égalité a lieu pour $x = \boxed{1}$.`,
    r`**Étape 1 — Se ramener à une comparaison à zéro.**
Pour $x \ge 0$, $2\sqrt{x} \le x+1 \iff x + 1 - 2\sqrt{x} \ge 0$.

**Étape 2 — Reconnaître une identité remarquable.**
$$x + 1 - 2\sqrt{x} = (\sqrt{x})^2 - 2\sqrt{x} + 1 = (\sqrt{x} - 1)^2.$$
Or un carré est toujours positif ou nul : $(\sqrt{x} - 1)^2 \ge 0$ pour tout $x \ge 0$.

**Étape 3 — Conclure.**
On a donc $x + 1 \ge 2\sqrt{x}$ pour tout $x \ge 0$, avec égalité en $x = 1$. L'inégalité est vraie : la réponse est oui.

> **Conclusion.** La réponse est « oui ».`,
    r`**Étape 1 — Justifier A.**
Pour $x > 0$, $x + \frac{1}{x} - 2 = \frac{(x-1)^2}{x} \ge 0$, avec égalité en $x = 1$. A est vraie.

**Étape 2 — Justifier B et réfuter C.**
Pour $x \ge 0$, $x + 1 - 2\sqrt{x} = (\sqrt{x}-1)^2 \ge 0$, donc $2\sqrt{x} \le x+1$ : B est vraie. L'égalité dans A a lieu en $x = 1$, pas en $x = -1$ (qui n'est d'ailleurs pas dans $]0\,;\,+\infty[$) : C est fausse.

**Étape 3 — Réfuter D.**
Pour $x = 4$, $\sqrt{4} = 2$ et $4 > 2$ : l'inégalité $\sqrt{x} \ge x$ est fausse pour $x = 4 > 1$. D est fausse.

> **Conclusion.** Les bonnes réponses sont les propositions A : « Pour tout $x > 0$, $x + \dfrac{1}{x} \ge 2$. » et B : « Pour tout $x \ge 0$, $2\sqrt{x} \le x+1$. ».`,
    r`**Étape 1 — Utiliser l'inégalité $x + \frac{a}{x} \ge 2\sqrt{a}$ ou dériver.**
Pour $x > 0$, $f(x) = x + \frac{4}{x}$ et
$$f'(x) = 1 - \frac{4}{x^2} = \frac{(x-2)(x+2)}{x^2}.$$

**Étape 2 — Étudier le signe.**
Pour $x > 0$, $x^2 > 0$ et $x+2 > 0$ : $f'(x)$ a le signe de $x-2$. Donc $f'(x) < 0$ sur $]0\,;\,2[$ et $f'(x) > 0$ sur $]2\,;\,+\infty[$.

**Étape 3 — Calculer le minimum.**
Le minimum est atteint en $x = 2$ et vaut
$$f(2) = 2 + \frac{4}{2} = 2 + 2 = 4.$$
On retrouve $x + \frac{4}{x} \ge 2\sqrt{4} = 4$ pour $x > 0$, avec égalité en $x = 2$.

> **Conclusion.** Le minimum de $f$ sur $]0\,;\,+\infty[$ est $\boxed{4}$.`,
    r`**Étape 1 — Analyser l'encadrement.**
Pour tout réel $x$, $-\frac{1}{2} \le \frac{x}{x^2+1} \le \frac{1}{2}$. L'égalité $\frac{x}{x^2+1} = \frac{1}{2}$ équivaut à $2x = x^2+1$, soit $(x-1)^2 = 0$, donc $x = 1$. L'égalité $\frac{x}{x^2+1} = -\frac{1}{2}$ équivaut à $2x = -(x^2+1)$, soit $(x+1)^2 = 0$, donc $x = -1$.

**Étape 2 — Vérifier les valeurs.**
En $x = 1$ : $\frac{1}{2}$. En $x = -1$ : $\frac{-1}{2} = -\frac{1}{2}$.

**Étape 3 — Conclure.**
Les égalités sont atteintes en $x = 1$ et $x = -1$ : la proposition B est la bonne.

> **Conclusion.** La bonne réponse est la proposition B : « $x = 1$ et $x = -1$. ».`,
    r`**Étape 1 — Dériver $f$.**
Pour $f(x) = \frac{x}{x^2+1}$,
$$f'(x) = \frac{1 - x^2}{(x^2+1)^2} = \frac{(1-x)(1+x)}{(x^2+1)^2}.$$

**Étape 2 — Étudier le signe.**
Le dénominateur est strictement positif, donc $f'(x) > 0$ sur $]-1\,;\,1[$, $f'(x) < 0$ sur $]-\infty\,;\,-1[$ et sur $]1\,;\,+\infty[$. $f$ est donc croissante sur $[-1\,;\,1]$ puis décroissante après $1$ : le maximum est atteint en $x = 1$.

**Étape 3 — Calculer le maximum.**
$$f(1) = \frac{1}{1^2+1} = \frac{1}{2} = 0{,}5.$$
On vérifie que $f(-1) = -\frac{1}{2}$ est le minimum global.

> **Conclusion.** Le maximum de $f$ sur $\mathbb{R}$ est $\boxed{0{,}5}$.`,
    r`**Étape 1 — Identifier le maximum de $f$.**
Pour $f(x) = \frac{x}{x^2+1}$, on a $f'(x) = \frac{1-x^2}{(x^2+1)^2}$ et
$$f(x) = \frac{1}{2} \iff \frac{x}{x^2+1} = \frac{1}{2} \iff 2x = x^2+1 \iff (x-1)^2 = 0 \iff x = 1.$$

**Étape 2 — Vérifier la valeur en $-1$.**
En $x = -1$, $f(-1) = \frac{-1}{1+1} = -\frac{1}{2}$, qui est le minimum de $f$, pas son maximum.

**Étape 3 — Conclure.**
Le maximum $\frac{1}{2}$ est atteint en $x = 1$, pas en $x = -1$ : la réponse est non.

> **Conclusion.** La réponse est « non ».`,
    r`**Étape 1 — Justifier A et B? — A.**
Poser $h = f - g$ ramène l'inégalité $f \ge g$ à $h \ge 0$. Si le minimum de $h$ sur $I$ est positif ou nul, alors $h(x) \ge 0$ pour tout $x \in I$. A est vraie.

**Étape 2 — Réfuter B et justifier C.**
Vérifier $h(x_0) \ge 0$ en un seul point ne prouve rien pour les autres points de $I$ : B est fausse. Si $h$ est croissante sur $[a\,;\,b]$ et $h(a) \ge 0$, alors pour tout $x \in [a\,;\,b]$, $h(x) \ge h(a) \ge 0$ : C est vraie.

**Étape 3 — Justifier D.**
Si $h' \ge 0$ sur $I$, le lien entre signe de la dérivée et variations donne que $h$ est croissante sur $I$ : D est vraie. (C'est d'ailleurs le premier pas de la méthode par différence.)

> **Conclusion.** Les bonnes réponses sont les propositions A : « On peut montrer que le minimum de $h$ sur $I$ est positif ou nul. », C : « Si $h$ est croissante sur $[a\,;\,b]$ et $h(a) \ge 0$, alors $h(x) \ge 0$ pour tout $x \in [a\,;\,b]$. » et D : « Si $h$ est dérivable sur $I$ et $h' \ge 0$ sur $I$, $h$ est croissante sur $I$. ».`,
    r`**Étape 1 — Se ramener à une comparaison à zéro.**
$$x^2 \ge 2ax - a^2 \iff x^2 - 2ax + a^2 \ge 0.$$

**Étape 2 — Reconnaître une identité remarquable.**
$$x^2 - 2ax + a^2 = (x-a)^2.$$
Un carré est toujours positif ou nul pour tous réels $x$ et $a$.

**Étape 3 — Conclure.**
On a donc $x^2 \ge 2ax - a^2$ pour tous réels $x$ et $a$, avec égalité si et seulement si $x = a$. C'est l'inégalité de convexité pour $x^2$ en $a$. La réponse est oui.

> **Conclusion.** La réponse est « oui ».`,
    r`**Étape 1 — Se ramener à une comparaison à zéro.**
L'égalité $2\sqrt{x} = x+1$ équivaut à $x + 1 - 2\sqrt{x} = 0$, c'est-à-dire $(\sqrt{x} - 1)^2 = 0$.

**Étape 2 — Résoudre.**
$(\sqrt{x} - 1)^2 = 0 \iff \sqrt{x} = 1 \iff x = 1$ (avec $x \ge 0$).

**Étape 3 — Vérifier.**
En $x = 1$ : $2\sqrt{1} = 2$ et $1 + 1 = 2$. L'égalité a bien lieu en $x = 1$. La proposition D est la bonne.

> **Conclusion.** La bonne réponse est la proposition D : « $x = 1$ ».`,
    r`**Étape 1 — Dériver et factoriser.**
Pour $x > 0$, $f(x) = x + \frac{9}{x}$ et
$$f'(x) = 1 - \frac{9}{x^2} = \frac{x^2 - 9}{x^2} = \frac{(x-3)(x+3)}{x^2}.$$

**Étape 2 — Étudier le signe.**
Pour $x > 0$, $x^2 > 0$ et $x+3 > 0$ : $f'(x)$ a le signe de $x - 3$. Donc $f'(x) < 0$ sur $]0\,;\,3[$ et $f'(x) > 0$ sur $]3\,;\,+\infty[$.

**Étape 3 — Calculer le minimum.**
Le minimum est atteint en $x = 3$ et vaut
$$f(3) = 3 + \frac{9}{3} = 3 + 3 = 6.$$
On retrouve $x + \frac{9}{x} \ge 2\sqrt{9} = 6$ pour $x > 0$, avec égalité en $x = 3$.

> **Conclusion.** Le minimum de $f$ sur $]0\,;\,+\infty[$ est $\boxed{6}$.`,
    r`**Étape 1 — Établir l'inégalité $\frac{x}{x^2+1} \le \frac{1}{2}$.**
Pour tout réel $x$,
$$\frac{x}{x^2+1} \le \frac{1}{2} \iff 2x \le x^2+1 \iff x^2 - 2x + 1 \ge 0 \iff (x-1)^2 \ge 0.$$
Or $(x-1)^2 \ge 0$ est vrai pour tout réel $x$.

**Étape 2 — Établir l'inégalité $\frac{x}{x^2+1} \ge -\frac{1}{2}$.**
$$\frac{x}{x^2+1} \ge -\frac{1}{2} \iff 2x \ge -(x^2+1) \iff x^2 + 2x + 1 \ge 0 \iff (x+1)^2 \ge 0,$$
vrai pour tout réel $x$.

**Étape 3 — Conclure.**
Les deux inégalités sont vraies pour tout réel $x$ : l'encadrement $-\frac{1}{2} \le \frac{x}{x^2+1} \le \frac{1}{2}$ est vrai sur $\mathbb{R}$. La réponse est oui.

> **Conclusion.** La réponse est « oui ».`,
    r`**Étape 1 — Justifier A.**
Pour $a, b \ge 1$ (donc strictement positifs), on a par différence des carrés :
$$b - a = (\sqrt{b})^2 - (\sqrt{a})^2 = (\sqrt{b} - \sqrt{a})(\sqrt{b} + \sqrt{a}).$$
Comme $\sqrt{b} + \sqrt{a} > 0$, on en déduit $|\sqrt{b} - \sqrt{a}| = \frac{|b-a|}{\sqrt{b}+\sqrt{a}}$. A est vraie.

**Étape 2 — Justifier B.**
Pour $a, b \ge 1$, on a $\sqrt{a} \ge 1$ et $\sqrt{b} \ge 1$, donc $\sqrt{a}+\sqrt{b} \ge 2$, d'où $\frac{1}{\sqrt{a}+\sqrt{b}} \le \frac{1}{2}$ et $|\sqrt{b} - \sqrt{a}| \le \frac{1}{2}|b-a|$. B est vraie.

**Étape 3 — Justifier C et réfuter D.**
Pour $f(x) = \sqrt{x}$ sur $[1\,;\,+\infty[$, $f'(x) = \frac{1}{2\sqrt{x}}$. Or $x \ge 1 \implies \sqrt{x} \ge 1 \implies 0 < f'(x) \le \frac{1}{2}$ : l'inégalité des accroissements finis avec $M = \frac{1}{2}$ donne $|\sqrt{b} - \sqrt{a}| \le \frac{1}{2}|b-a|$. C est vraie. Pour $a = 1$ et $b = 4$ : $|\sqrt{4} - \sqrt{1}| = 1$ et $\frac{1}{2}|4-1| = 1{,}5$, donc $1 \le 1{,}5$ : l'inégalité n'est pas fausse pour ces valeurs, D est fausse.

> **Conclusion.** Les bonnes réponses sont les propositions A : « Pour tous $a, b \in [1\,;\,+\infty[$, $|\sqrt{b} - \sqrt{a}| = \dfrac{|b-a|}{\sqrt{b}+\sqrt{a}}$. », B : « Pour tous $a, b \in [1\,;\,+\infty[$, $\sqrt{a}+\sqrt{b} \ge 2$, donc $|\sqrt{b} - \sqrt{a}| \le \dfrac{1}{2}|b-a|$. » et C : « L'inégalité $|\sqrt{b} - \sqrt{a}| \le \dfrac{1}{2}|b-a|$ découle de $|f'(x)| \le \dfrac{1}{2}$ sur $[1\,;\,+\infty[$. ».`,
    r`**Étape 1 — Calculer la dérivée.**
Pour $f(x) = x^2$ sur $[0\,;\,2]$, on a $f'(x) = 2x$.

**Étape 2 — Majorer $|f'(x)|$ sur $[0\,;\,2]$ .**
Pour $x \in [0\,;\,2]$, $0 \le 2x \le 4$, donc $|f'(x)| = 2x \le 4$. La constante $M = 4$ convient.

**Étape 3 — Vérifier que $4$ est la plus petite possible.**
En $x = 2$, $f'(2) = 4$. Toute constante $M$ vérifiant $|f'(x)| \le M$ pour tout $x \in [0\,;\,2]$ doit donc vérifier $M \ge 4$. La plus petite constante est donc $M = 4$.

> **Conclusion.** La plus petite constante est $M = \boxed{4}$.`,
    r`**Étape 1 — Calculer et majorer $f'$.**
Pour $f(x) = x^2$ sur $[0\,;\,3]$, on a $f'(x) = 2x$. Pour $x \in [0\,;\,3]$, $0 \le 2x \le 6$, donc $|f'(x)| \le 6$.

**Étape 2 — Montrer que $6$ est minimal.**
En $x = 3$, $f'(3) = 6$ : la borne est atteinte, donc aucune constante plus petite que $6$ ne peut convenir. La plus petite constante est $M = 6$.

**Étape 3 — Conclure.**
On en déduit que pour tous $a, b \in [0\,;\,3]$, $|b^2 - a^2| \le 6|b-a|$. La proposition D est la bonne.

> **Conclusion.** La bonne réponse est la proposition D : « $M = 6$ ».`,
    r`**Étape 1 — Utiliser l'encadrement de $\frac{x}{x^2+1}$.**
Pour tout réel $x$, on sait que $-\frac{1}{2} \le \frac{x}{x^2+1} \le \frac{1}{2}$. En multipliant par $2 > 0$ :
$$-1 \le \frac{2x}{x^2+1} \le 1.$$

**Étape 2 — Vérifier que la borne $1$ est atteinte.**
On a $f(x) = 1 \iff \frac{2x}{x^2+1} = 1 \iff 2x = x^2+1 \iff (x-1)^2 = 0 \iff x = 1$. En $x = 1$, $f(1) = \frac{2}{2} = 1$.

**Étape 3 — Conclure.**
Le maximum de $f$ sur $\mathbb{R}$ vaut donc $1$, atteint en $x = 1$ (tandis que le minimum vaut $-1$, atteint en $x = -1$).

> **Conclusion.** Le maximum de $f$ sur $\mathbb{R}$ est $\boxed{1}$.`,
    r`**Étape 1 — Énoncer l'inégalité de convexité.**
Si $f$ est convexe et dérivable sur $I$, la courbe de $f$ est située au-dessus de toutes ses tangentes : pour tout $a \in I$ et tout $x \in I$,
$$f(x) \ge f(a) + f'(a)(x-a).$$

**Étape 2 — Vérifier sur l'exemple $f(x) = x^2$.**
Ici $f'(x) = 2x$, donc en $a$ : $f(a) + f'(a)(x-a) = a^2 + 2a(x-a) = 2ax - a^2$. L'inégalité $x^2 \ge 2ax - a^2$ équivaut à $(x-a)^2 \ge 0$, ce qui est vrai pour tous réels $x$ et $a$.

**Étape 3 — Conclure.**
La propriété générale est celle du formulaire (ouverture) et l'exemple la confirme : la réponse est oui.

> **Conclusion.** La réponse est « oui ».`,
    r`**Étape 1 — Justifier A et B.**
Pour $x > 0$, $x + \frac{1}{x} - 2 = \frac{(x-1)^2}{x} \ge 0$, avec égalité en $x = 1$ : A est vraie. Pour $x \ge 0$, $x + 1 - 2\sqrt{x} = (\sqrt{x}-1)^2 \ge 0$, donc $2\sqrt{x} \le x+1$ : B est vraie.

**Étape 2 — Justifier C.**
L'encadrement $-\frac{1}{2} \le \frac{x}{x^2+1} \le \frac{1}{2}$ équivaut à $(x+1)^2 \ge 0$ et $(x-1)^2 \ge 0$, vrais pour tout réel $x$. L'égalité à droite a lieu en $x = 1$ et celle à gauche en $x = -1$. C est vraie.

**Étape 3 — Réfuter D.**
L'inégalité correcte est $x^2 \ge 2ax - a^2$, avec un signe moins devant $a^2$. Avec un signe plus, contre-exemple : $x = 0$ et $a = 1$ donnent $0 \ge 1$, ce qui est faux. D est fausse.

> **Conclusion.** Les bonnes réponses sont les propositions A : « Pour tout $x > 0$, $x + \dfrac{1}{x} \ge 2$, avec égalité en $x = 1$. », B : « Pour tout $x \ge 0$, $2\sqrt{x} \le x+1$. » et C : « Pour tout réel $x$, $-\dfrac{1}{2} \le \dfrac{x}{x^2+1} \le \dfrac{1}{2}$, avec égalités en $x = -1$ et $x = 1$. ».`,
    r`**Étape 1 — Justifier A.**
C'est l'inégalité des accroissements finis : si $f$ est dérivable sur $I$ et $|f'(x)| \le M$ sur $I$, alors pour tous $a, b \in I$, $|f(b) - f(a)| \le M|b-a|$. A est vraie.

**Étape 2 — Justifier B et C.**
Pour $f(x) = \sqrt{x}$ sur $[1\,;\,+\infty[$, $f'(x) = \frac{1}{2\sqrt{x}}$. Comme $x \ge 1$, $\sqrt{x} \ge 1$, donc $0 < f'(x) \le \frac{1}{2}$ : B est vraie. L'inégalité des accroissements finis avec $M = \frac{1}{2}$ donne alors $|\sqrt{b} - \sqrt{a}| \le \frac{1}{2}|b-a|$ pour tous $a, b \ge 1$ : C est vraie.

**Étape 3 — Réfuter D.**
Pour $f(x) = x^2$ sur $[0\,;\,2]$, $f'(x) = 2x$ atteint $4$ en $x = 2$ : la constante $M = 2$ ne majore pas $|f'|$. Contre-exemple : $a = 1$, $b = 2$ donnent $|f(2) - f(1)| = 4 - 1 = 3 > 2 \times 1 = 2$. D est fausse.

> **Conclusion.** Les bonnes réponses sont les propositions A : « Si $|f'(x)| \le M$ sur un intervalle $I$, alors pour tous $a, b \in I$, $|f(b) - f(a)| \le M|b-a|$. », B : « Pour $f(x) = \sqrt{x}$ sur $[1\,;\,+\infty[$, on a $f'(x) = \dfrac{1}{2\sqrt{x}} \le \dfrac{1}{2}$. » et C : « Pour tous $a, b \ge 1$, $|\sqrt{b} - \sqrt{a}| \le \dfrac{1}{2}|b-a|$. ».`,
  ],
  "1re-etude-fonctions-p11-s7": [
    r`**Étape 1 — Rappeler la définition.**
Une asymptote verticale est une droite verticale $x = a$ vers laquelle la courbe s'approche lorsque $x$ s'approche de $a$ : cela se traduit par $f(x) \to \pm\infty$ quand $x \to a$.

**Étape 2 — Éliminer les autres propositions.**
B décrit une asymptote horizontale ($f(x) \to a$ quand $x \to \pm\infty$). C décrit une asymptote oblique en $+\infty$. D est une simple condition ponctuelle sans lien avec le comportement à l'infini.

**Étape 3 — Conclure.**
La bonne réponse est la proposition A.

> **Conclusion.** La bonne réponse est la proposition A : « $f(x)$ tend vers $\pm\infty$ quand $x$ tend vers $a$. ».`,
    r`**Étape 1 — Repérer la valeur interdite.**
La fonction $f(x) = \frac{1}{x-2}$ est définie sur $\mathbb{R} \setminus \{2\}$ : le dénominateur s'annule en $x = 2$.

**Étape 2 — Étudier la limite en $x = 2$.**
Quand $x \to 2^+$, $x - 2 \to 0^+$ et $\frac{1}{x-2} \to +\infty$. Quand $x \to 2^-$, $x - 2 \to 0^-$ et $\frac{1}{x-2} \to -\infty$. Dans les deux cas, $f(x) \to \pm\infty$ quand $x \to 2$.

**Étape 3 — Conclure.**
La droite d'équation $x = 2$ est asymptote verticale à la courbe de $f$.

> **Conclusion.** L'asymptote verticale est $x = \boxed{2}$.`,
    r`**Étape 1 — Étudier la limite à l'infini.**
La fonction $f(x) = \frac{1}{x}$ est définie sur $\mathbb{R}^*$. Quand $x \to +\infty$, $\frac{1}{x} \to 0$ ; quand $x \to -\infty$, $\frac{1}{x} \to 0$ également.

**Étape 2 — Interpréter graphiquement.**
La courbe de $f$ se rapproche de la droite d'équation $y = 0$ (l'axe des abscisses) lorsque $|x|$ devient grand : $f(x) - 0 \to 0$ quand $x \to \pm\infty$.

**Étape 3 — Conclure.**
La droite $y = 0$ est bien une asymptote horizontale à la courbe de $f$ en $+\infty$ et en $-\infty$ : la réponse est oui.

> **Conclusion.** La réponse est « oui ».`,
    r`**Étape 1 — Justifier A et B.**
A est la définition de l'asymptote verticale : $f(x) \to \pm\infty$ quand $x \to a$. B est la définition de l'asymptote horizontale : $f(x) \to b$ quand $x \to \pm\infty$. A et B sont vraies.

**Étape 2 — Justifier C et réfuter D.**
C est la définition de l'asymptote oblique en $+\infty$ : l'écart $f(x) - (ax+b)$ tend vers $0$. C est vraie. D est fausse : un écart qui tend vers $+\infty$ signifie que la courbe s'éloigne indéfiniment de la droite, ce n'est pas une asymptote.

**Étape 3 — Conclure.**
Les affirmations correctes sont A, B et C.

> **Conclusion.** Les bonnes réponses sont les propositions A : « La droite $x = a$ est asymptote verticale à la courbe de $f$ si $f(x)$ tend vers $\pm\infty$ quand $x$ tend vers $a$. », B : « La droite $y = b$ est asymptote horizontale à la courbe de $f$ si $f(x)$ tend vers $b$ quand $x$ tend vers $\pm\infty$. » et C : « La droite $y = ax+b$ est asymptote oblique en $+\infty$ si $f(x) - (ax+b)$ tend vers $0$ quand $x$ tend vers $+\infty$. ».`,
    r`**Étape 1 — Calculer l'écart à la droite $y = ax$.**
Pour $f(x) = x + \frac{3}{x}$ et la droite $y = ax$,
$$f(x) - ax = x + \frac{3}{x} - ax = (1-a)x + \frac{3}{x}.$$

**Étape 2 — Chercher la limite quand $x \to +\infty$ .**
Pour que $f(x) - ax \to 0$ quand $x \to +\infty$, il faut que le terme $(1-a)x$ disparaisse, sinon il tend vers $\pm\infty$. Donc $1 - a = 0$, soit $a = 1$.

**Étape 3 — Vérifier avec $a = 1$ .**
On a alors $f(x) - x = \frac{3}{x} \to 0$ quand $x \to +\infty$ : la droite $y = x$ est bien asymptote oblique, de pente $a = 1$.

> **Conclusion.** On a $a = \boxed{1}$.`,
    r`**Étape 1 — Mettre sous la forme $b + \frac{c}{x-1}$.**
Pour $x \neq 1$,
$$f(x) = \frac{2x+1}{x-1} = \frac{2(x-1) + 3}{x-1} = 2 + \frac{3}{x-1}.$$

**Étape 2 — Étudier la limite à l'infini.**
Quand $x \to +\infty$ (ou $-\infty$), $\frac{3}{x-1} \to 0$, donc $f(x) \to 2$.

**Étape 3 — Conclure.**
La droite d'équation $y = 2$ est asymptote horizontale à la courbe de $f$ en $+\infty$ et en $-\infty$. La proposition B est la bonne.

> **Conclusion.** La bonne réponse est la proposition B : « $y = 2$ ».`,
    r`**Étape 1 — Simplifier l'expression de $f$.**
Pour $x \neq -1$,
$$f(x) = \frac{3x-2}{x+1} = \frac{3(x+1) - 5}{x+1} = 3 - \frac{5}{x+1}.$$

**Étape 2 — Étudier la limite à l'infini.**
Quand $x \to +\infty$, $x+1 \to +\infty$, donc $\frac{5}{x+1} \to 0$ et $f(x) \to 3$.

**Étape 3 — Conclure.**
La droite $y = 3$ est asymptote horizontale à la courbe de $f$ en $+\infty$ (et aussi en $-\infty$). Donc $b = 3$.

> **Conclusion.** On a $b = \boxed{3}$.`,
    r`**Étape 1 — Repérer la valeur interdite.**
La fonction $f(x) = \frac{2x+1}{x-1}$ est définie sur $\mathbb{R} \setminus \{1\}$ : le dénominateur s'annule en $x = 1$.

**Étape 2 — Étudier la limite en $x = 1$.**
Quand $x \to 1^+$, $2x+1 \to 3 > 0$ et $x-1 \to 0^+$, donc $f(x) \to +\infty$. Quand $x \to 1^-$, $2x+1 \to 3 > 0$ et $x-1 \to 0^-$, donc $f(x) \to -\infty$.

**Étape 3 — Conclure.**
$f(x)$ tend vers $\pm\infty$ quand $x$ tend vers $1$ : la droite $x = 1$ est bien asymptote verticale à la courbe de $f$. La réponse est oui.

> **Conclusion.** La réponse est « oui ».`,
    r`**Étape 1 — Justifier A et B.**
Le dénominateur $x-1$ s'annule en $1$, donc $f$ est définie sur $\mathbb{R} \setminus \{1\}$ : A est vraie. Pour $x \neq 1$,
$$2 + \frac{3}{x-1} = \frac{2(x-1)+3}{x-1} = \frac{2x+1}{x-1} = f(x).$$
B est vraie.

**Étape 2 — Justifier C.**
Quand $x \to \pm\infty$, $\frac{3}{x-1} \to 0$, donc $f(x) \to 2$ : la droite $y = 2$ est asymptote horizontale. C est vraie.

**Étape 3 — Réfuter D.**
L'asymptote verticale est $x = 1$ (quand $x \to 1$, $\frac{3}{x-1} \to \pm\infty$), pas $y = 2$. D est fausse.

> **Conclusion.** Les bonnes réponses sont les propositions A : « $f$ est définie sur $\mathbb{R} \setminus \{1\}$. », B : « Pour tout $x \neq 1$, $f(x) = 2 + \dfrac{3}{x-1}$. » et C : « La droite d'équation $y = 2$ est une asymptote horizontale à la courbe de $f$. ».`,
    r`**Étape 1 — Calculer l'écart.**
Pour $f(x) = x + \frac{5}{x}$ et la droite $y = x$,
$$f(x) - x = \frac{5}{x}.$$

**Étape 2 — Passer à la limite.**
Quand $x \to +\infty$, $\frac{5}{x} \to 0$. L'écart entre la courbe et la droite $y = x$ tend vers $0$.

**Étape 3 — Interpréter.**
C'est exactement la définition d'une asymptote oblique : la droite $y = x$ est asymptote à la courbe en $+\infty$ (et aussi en $-\infty$), et la limite de l'écart est $0$.

> **Conclusion.** La limite de $f(x) - x$ est $\boxed{0}$.`,
    r`**Étape 1 — Simplifier $f(x)$.**
Pour $x \neq 0$,
$$f(x) = \frac{x^2+1}{x} = x + \frac{1}{x}.$$

**Étape 2 — Chercher l'asymptote oblique.**
$f(x) - x = \frac{1}{x} \to 0$ quand $x \to +\infty$ : la droite d'équation $y = x$ est asymptote oblique à la courbe en $+\infty$.

**Étape 3 — Éliminer les autres propositions.**
A proposerait une asymptote horizontale, ce qui est faux puisque $f(x) \to \pm\infty$ quand $x \to \pm\infty$. B et D ne donnent pas un écart tendant vers $0$ : $f(x) - (x-1) = 1 + \frac{1}{x} \to 1$ et $f(x) - x^2$ n'a pas de limite finie. La bonne réponse est C.

> **Conclusion.** La bonne réponse est la proposition C : « $y = x$ ».`,
    r`**Étape 1 — Mettre sous la forme $b + \frac{c}{x-2}$.**
Pour $x \neq 2$,
$$f(x) = \frac{4x+3}{x-2} = \frac{4(x-2) + 11}{x-2} = 4 + \frac{11}{x-2}.$$

**Étape 2 — Étudier la limite à l'infini.**
Quand $x \to +\infty$, $\frac{11}{x-2} \to 0$, donc $f(x) \to 4$.

**Étape 3 — Conclure.**
La droite $y = 4$ est asymptote horizontale à la courbe de $f$ en $+\infty$ (et en $-\infty$) : donc $b = 4$.

> **Conclusion.** On a $b = \boxed{4}$.`,
    r`**Étape 1 — Utiliser la forme donnée.**
Pour $x \neq 1$, $f(x) = x + 1 + \frac{4}{x-1}$, donc
$$f(x) - (x+1) = \frac{4}{x-1}.$$

**Étape 2 — Étudier la limite quand $x \to +\infty$ .**
Quand $x \to +\infty$, $x-1 \to +\infty$, donc $\frac{4}{x-1} \to 0$. L'écart entre la courbe et la droite $y = x+1$ tend vers $0$.

**Étape 3 — Conclure.**
La droite $y = x+1$ est bien asymptote oblique à la courbe de $f$ en $+\infty$. La réponse est oui.

> **Conclusion.** La réponse est « oui ».`,
    r`**Étape 1 — Justifier A et B.**
La fonction $f(x) = x + \frac{3}{x}$ est définie si et seulement si $x \neq 0$ : $f$ est définie sur $\mathbb{R}^*$. A est vraie. De plus $f(x) - x = \frac{3}{x}$, qui tend vers $0$ quand $x \to +\infty$ : B est vraie.

**Étape 2 — Justifier C.**
L'écart $f(x) - x$ tend vers $0$ quand $x \to +\infty$ : la droite d'équation $y = x$ est asymptote oblique à la courbe en $+\infty$. C est vraie.

**Étape 3 — Réfuter D.**
La droite $x = 0$ est l'axe des ordonnées, une droite verticale. Comme $f(x) \to \pm\infty$ quand $x \to 0$, c'est une asymptote verticale, pas une asymptote horizontale. D est fausse.

> **Conclusion.** Les bonnes réponses sont les propositions A : « $f$ est définie sur $\mathbb{R}^*$. », B : « $f(x) - x = \dfrac{3}{x}$ tend vers $0$ quand $x$ tend vers $+\infty$. » et C : « La droite d'équation $y = x$ est une asymptote oblique à la courbe de $f$ en $+\infty$. ».`,
    r`**Étape 1 — Repérer la valeur interdite.**
La fonction $f(x) = 2 + \frac{5}{x+4}$ est définie sur $\mathbb{R} \setminus \{-4\}$ : le dénominateur $x+4$ s'annule en $x = -4$.

**Étape 2 — Étudier la limite en $x = -4$.**
Quand $x \to -4^+$, $x+4 \to 0^+$ et $\frac{5}{x+4} \to +\infty$, donc $f(x) \to +\infty$. Quand $x \to -4^-$, $\frac{5}{x+4} \to -\infty$, donc $f(x) \to -\infty$.

**Étape 3 — Conclure.**
La droite d'équation $x = -4$ est asymptote verticale à la courbe de $f$ : l'abscisse cherchée est $a = -4$. (La droite $y = 2$ est, elle, asymptote horizontale.)

> **Conclusion.** On a $a = \boxed{-4}$.`,
    r`**Étape 1 — Simplifier $f(x)$.**
Pour $x \neq 0$,
$$f(x) = \frac{3x^2+1}{x} = 3x + \frac{1}{x}.$$

**Étape 2 — Chercher l'asymptote oblique.**
$f(x) - 3x = \frac{1}{x} \to 0$ quand $x \to +\infty$ : la droite d'équation $y = 3x$ est asymptote oblique à la courbe en $+\infty$. La proposition D est vraie.

**Étape 3 — Éliminer les autres propositions.**
A est fausse : $f(x) \to \pm\infty$ quand $x \to \pm\infty$, pas vers $3$. B est fausse : la valeur interdite est $x = 0$, donc l'asymptote verticale est $x = 0$ et non $x = 1$. C est fausse : $f(x) - (x+3) = 2x - 3 + \frac{1}{x}$ ne tend pas vers $0$.

> **Conclusion.** La bonne réponse est la proposition D : « La droite d'équation $y = 3x$ est une asymptote oblique à la courbe de $f$ en $+\infty$. ».`,
    r`**Étape 1 — Simplifier $f(x)$.**
Pour $x \neq 0$, $f(x) = \frac{2x^2+5}{x} = 2x + \frac{5}{x}$.

**Étape 2 — Chercher l'asymptote oblique.**
Pour la droite $y = ax$, l'écart vaut $f(x) - ax = (2-a)x + \frac{5}{x}$. Pour que cet écart tende vers $0$ quand $x \to +\infty$, il faut $2 - a = 0$, soit $a = 2$.

**Étape 3 — Vérifier.**
Avec $a = 2$, $f(x) - 2x = \frac{5}{x} \to 0$ quand $x \to +\infty$ : la droite $y = 2x$ est asymptote oblique, de pente $a = 2$.

> **Conclusion.** On a $a = \boxed{2}$.`,
    r`**Étape 1 — Simplifier $f(x)$.**
Pour $x \neq 0$, $f(x) = \frac{x^2+1}{x} = x + \frac{1}{x}$.

**Étape 2 — Étudier la limite à l'infini.**
Quand $x \to +\infty$, $x \to +\infty$ et $\frac{1}{x} \to 0$, donc $f(x) \to +\infty$. La fonction ne tend vers aucun réel $b$ quand $x \to +\infty$.

**Étape 3 — Conclure.**
Il n'y a donc pas d'asymptote horizontale. En revanche, $f(x) - x = \frac{1}{x} \to 0$ : la courbe admet l'asymptote oblique $y = x$. La réponse est non.

> **Conclusion.** La réponse est « non ».`,
    r`**Étape 1 — Justifier A et B.**
Pour $x \neq 1$, $f(x) - (x+1) = \frac{4}{x-1}$. Quand $x \to +\infty$, $\frac{4}{x-1} \to 0$ : A est vraie. L'écart tend vers $0$, donc la droite d'équation $y = x+1$ est asymptote oblique à la courbe en $+\infty$ : B est vraie.

**Étape 2 — Justifier C.**
Quand $x \to 1^+$, $x+1 \to 2$ et $\frac{4}{x-1} \to +\infty$, donc $f(x) \to +\infty$. Quand $x \to 1^-$, $f(x) \to -\infty$. Ainsi $f(x) \to \pm\infty$ quand $x \to 1$ : la droite $x = 1$ est asymptote verticale. C est vraie.

**Étape 3 — Réfuter D.**
Quand $x \to +\infty$, $f(x) = x + 1 + \frac{4}{x-1} \to +\infty$, et non vers $1$. Il n'y a pas d'asymptote horizontale. D est fausse.

> **Conclusion.** Les bonnes réponses sont les propositions A : « $f(x) - (x+1) = \dfrac{4}{x-1}$ tend vers $0$ quand $x$ tend vers $+\infty$. », B : « La droite d'équation $y = x+1$ est une asymptote oblique à la courbe de $f$ en $+\infty$. » et C : « La droite d'équation $x = 1$ est une asymptote verticale à la courbe de $f$. ».`,
    r`**Étape 1 — Justifier A et B.**
A est la définition de l'asymptote horizontale : si $f(x) \to b$ quand $x \to \pm\infty$, la droite $y = b$ est asymptote horizontale. B est la définition de l'asymptote verticale : si $f(x) \to \pm\infty$ quand $x \to a$, la droite $x = a$ est asymptote verticale. A et B sont vraies.

**Étape 2 — Justifier C.**
Pour $f(x) = \frac{2x+1}{x-1} = 2 + \frac{3}{x-1}$, on a $f(x) \to 2$ quand $x \to \pm\infty$ : $y = 2$ est asymptote horizontale. Et $f(x) \to \pm\infty$ quand $x \to 1$ : $x = 1$ est asymptote verticale. C est vraie.

**Étape 3 — Réfuter D.**
L'exemple même de la fonction $\frac{2x+1}{x-1}$ montre qu'une courbe peut avoir simultanément une asymptote horizontale $y = 2$ et une asymptote verticale $x = 1$. D est fausse.

> **Conclusion.** Les bonnes réponses sont les propositions A : « Si $f(x)$ tend vers un réel $b$ quand $x$ tend vers $\pm\infty$, alors la droite $y = b$ est une asymptote horizontale à la courbe de $f$. », B : « Si $f(x)$ tend vers $\pm\infty$ quand $x$ tend vers $a$, alors la droite $x = a$ est une asymptote verticale à la courbe de $f$. » et C : « La courbe de $f(x) = \dfrac{2x+1}{x-1}$ admet les asymptotes $x = 1$ et $y = 2$. ».`,
  ],
};
