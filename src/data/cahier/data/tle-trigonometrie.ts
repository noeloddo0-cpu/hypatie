import type { CahierExerciseInput } from "../types";

/** Cahier d'entraînement — tle-trigonometrie (Fonctions trigonométriques). Fichier généré : ne pas modifier à la main. */
const r = String.raw;

export const bank: Record<string, CahierExerciseInput[]> = {
  "tle-trigonometrie-fonctions-s0": [
    { title: r`Valeur de sin de 5 pi sur 6`, prompt: r`La valeur de $\sin\left(\dfrac{5\pi}{6}\right)$ est :`, type: "qcm", options: [r`$-\dfrac{1}{2}$`, r`$-\dfrac{\sqrt{3}}{2}$`, r`$\dfrac{1}{2}$`, r`$\dfrac{\sqrt{3}}{2}$`], answer: { type: "qcm", correct: [2] }, difficulty: 1 },
    { title: r`Calcul de sin de 13 pi sur 6`, prompt: r`Calculer $\sin\left(\dfrac{13\pi}{6}\right)$.`, type: "numeric", answer: { type: "numeric", value: 0.5 }, difficulty: 1 },
    { title: r`Maximum de la fonction sinus`, prompt: r`Quelle est la valeur maximale de la fonction $f(x)=\sin x$ sur $\mathbb{R}$ ?`, type: "short", answer: { type: "short", accepted: ["1"] }, difficulty: 1 },
    { title: r`Réduction de cos de x plus pi sur 2`, prompt: r`Pour tout réel $x$, exprimer $\cos\left(x+\dfrac{\pi}{2}\right)$ en fonction de $\sin x$.`, type: "expression", answer: { type: "expression", expected: "-sin(x)", variable: "x" }, difficulty: 1 },
    { title: r`Valeur de cos de 2 pi sur 3`, prompt: r`La valeur de $\cos\left(\dfrac{2\pi}{3}\right)$ est :`, type: "qcm", options: [r`$-\dfrac{1}{2}$`, r`$\dfrac{1}{2}$`, r`$-\dfrac{\sqrt{3}}{2}$`, r`$\dfrac{\sqrt{3}}{2}$`], answer: { type: "qcm", correct: [0] }, difficulty: 2 },
    { title: r`Calcul de sin de 7 pi sur 6 plus cos de pi sur 3`, prompt: r`Calculer $\sin\left(\dfrac{7\pi}{6}\right)+\cos\left(\dfrac{\pi}{3}\right)$.`, type: "numeric", answer: { type: "numeric", value: 0 }, difficulty: 2 },
    { title: r`Parité et périodicité de sinus et cosinus`, prompt: r`Quelles égalités sont vraies pour tout réel $x$ ?`, type: "multi", options: [r`$\sin(x+2\pi)=\sin x$`, r`$\cos(-x)=-\cos x$`, r`$\sin(\pi-x)=\sin x$`, r`$\cos(x+\pi)=-\cos x$`], answer: { type: "multi", correct: [0, 2, 3] }, difficulty: 2 },
    { title: r`Calcul de cos de 11 pi sur 3`, prompt: r`Donner la valeur exacte de $\cos\left(\dfrac{11\pi}{3}\right)$.`, type: "short", answer: { type: "short", accepted: ["1/2"] }, difficulty: 2 },
    { title: r`Réduction de sin de x plus pi et cos de x plus pi`, prompt: r`Pour tout réel $x$, l'expression $\sin(x+\pi)+\cos(x+\pi)$ est égale à :`, type: "qcm", options: [r`$\sin x+\cos x$`, r`$\sin x-\cos x$`, r`$-\sin x+\cos x$`, r`$-\sin x-\cos x$`], answer: { type: "qcm", correct: [3] }, difficulty: 3 },
    { title: r`Calcul de sinus connaissant le cosinus`, prompt: r`Sachant que $\cos x=\dfrac{1}{3}$ et que $x\in\left[-\dfrac{\pi}{2}\,;\,0\right]$, calculer $\sin x$ arrondi à $10^{-3}$ près.`, type: "numeric", answer: { type: "numeric", value: -0.943, tolerance: 0.001 }, difficulty: 3 },
    { title: r`Propriétés de sinus plus cosinus`, prompt: r`Soit $f$ définie sur $\mathbb{R}$ par $f(x)=\sin x+\cos x$. Quelles affirmations sont vraies ?`, type: "multi", options: [r`$f$ est périodique de période $2\pi$.`, r`$f$ est impaire.`, r`$f$ est paire.`, r`$f\left(\dfrac{\pi}{4}\right)=\sqrt{2}$.`], answer: { type: "multi", correct: [0, 3] }, difficulty: 3 },
    { title: r`Réduction de sin de x plus pi sur 2`, prompt: r`Pour tout réel $x$, exprimer $\sin\left(x+\dfrac{\pi}{2}\right)$ en fonction de $\cos x$.`, type: "expression", answer: { type: "expression", expected: "cos(x)", variable: "x" }, difficulty: 3 },
    { title: r`Cosinus d'un angle du deuxième quadrant`, prompt: r`Sachant que $\sin x=\dfrac{\sqrt{5}}{5}$ et que $x\in\left]\dfrac{\pi}{2}\,;\,\pi\right[$, la valeur de $\cos x$ est :`, type: "qcm", options: [r`$\dfrac{2\sqrt{5}}{5}$`, r`$-\dfrac{2\sqrt{5}}{5}$`, r`$-\dfrac{\sqrt{5}}{5}$`, r`$\dfrac{4}{5}$`], answer: { type: "qcm", correct: [1] }, difficulty: 4 },
    { title: r`Cosinus d'un angle du troisième quadrant`, prompt: r`Sachant que $\sin x=-\dfrac{5}{13}$ et que $x\in\left]-\pi\,;\,-\dfrac{\pi}{2}\right[$, calculer $\cos x$ arrondi à $10^{-3}$ près.`, type: "numeric", answer: { type: "numeric", value: -0.923, tolerance: 0.001 }, difficulty: 4 },
    { title: r`Période, parité et symétries`, prompt: r`Quelles affirmations sont vraies ?`, type: "multi", options: [r`La fonction $x\mapsto\sin(3x)$ est de période $\dfrac{2\pi}{3}$.`, r`La fonction $x\mapsto\cos\left(x-\dfrac{\pi}{4}\right)$ est paire.`, r`Pour tout réel $x$, $\sin(-x)+\sin x=0$.`, r`La fonction $x\mapsto\sin x\cos x$ est paire.`], answer: { type: "multi", correct: [0, 2] }, difficulty: 4 },
    { title: r`Réduction de cos de x moins 5 pi sur 2`, prompt: r`Pour tout réel $x$, exprimer $\cos\left(x-\dfrac{5\pi}{2}\right)$ en fonction de $\sin x$.`, type: "expression", answer: { type: "expression", expected: "sin(x)", variable: "x" }, difficulty: 4 },
    { title: r`Nombre de solutions de cos x égale 1 sur 2`, prompt: r`L'équation $\cos x=\dfrac{1}{2}$ admet combien de solutions dans $[0\,;\,3\pi]$ ?`, type: "qcm", options: [r`$1$`, r`$2$`, r`$3$`, r`$4$`], answer: { type: "qcm", correct: [2] }, difficulty: 5 },
    { title: r`Valeur de cos de pi sur 3 moins x plus cos de pi sur 3 plus x`, prompt: r`On pose $f(x)=\cos\left(\dfrac{\pi}{3}-x\right)+\cos\left(\dfrac{\pi}{3}+x\right)$ pour tout réel $x$. Calculer $f\left(\dfrac{5\pi}{6}\right)$, arrondi à $10^{-3}$ près.`, type: "numeric", answer: { type: "numeric", value: -0.866, tolerance: 0.001 }, difficulty: 5 },
    { title: r`Plus petite période de sin de x sur 2 plus cos de x sur 3`, prompt: r`La fonction $f$ définie sur $\mathbb{R}$ par $f(x)=\sin\left(\dfrac{x}{2}\right)+\cos\left(\dfrac{x}{3}\right)$ est périodique. Sa plus petite période est :`, type: "qcm", options: [r`$12\pi$`, r`$6\pi$`, r`$5\pi$`, r`$2\pi$`], answer: { type: "qcm", correct: [0] }, difficulty: 6 },
    { title: r`Calcul de cos de x plus pi sur 3`, prompt: r`Soit $x\in\left]\pi\,;\,\dfrac{3\pi}{2}\right[$ tel que $\sin x=-\dfrac{12}{13}$. Calculer $\cos\left(x+\dfrac{\pi}{3}\right)$, arrondi à $10^{-3}$ près.`, type: "numeric", answer: { type: "numeric", value: 0.607, tolerance: 0.001 }, difficulty: 6 },
  ],
  "tle-trigonometrie-fonctions-s1": [
    { title: r`Dérivée de cosinus`, prompt: r`La dérivée sur $\mathbb{R}$ de $f(x)=\cos x$ est :`, type: "qcm", options: [r`$\sin x$`, r`$-\sin x$`, r`$\cos x$`, r`$-\cos x$`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Dérivée de sin de 3x en 0`, prompt: r`Soit $f(x)=\sin(3x)$. Calculer $f'(0)$.`, type: "numeric", answer: { type: "numeric", value: 3 }, difficulty: 1 },
    { title: r`Dérivée de sin de 5x en 0`, prompt: r`Soit $f(x)=\sin(5x)$. Calculer $f'(0)$.`, type: "short", answer: { type: "short", accepted: ["5"] }, difficulty: 1 },
    { title: r`Dérivée de cos de 4x`, prompt: r`Pour tout réel $x$, exprimer la dérivée de $f(x)=\cos(4x)$ en fonction de $x$.`, type: "expression", answer: { type: "expression", expected: "-4sin(4x)", variable: "x" }, difficulty: 1 },
    { title: r`Dérivée de sinus carré`, prompt: r`La dérivée sur $\mathbb{R}$ de $f(x)=\sin^2 x$ est :`, type: "qcm", options: [r`$2\sin x\cos x$`, r`$\cos^2 x$`, r`$-2\sin x\cos x$`, r`$2\sin x$`], answer: { type: "qcm", correct: [0] }, difficulty: 2 },
    { title: r`Dérivée de sin de 2x moins pi sur 3 en 0`, prompt: r`Soit $f(x)=\sin\left(2x-\dfrac{\pi}{3}\right)$. Calculer $f'(0)$.`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 2 },
    { title: r`Dérivées de fonctions trigonométriques composées`, prompt: r`Quelles dérivées sont correctes ?`, type: "multi", options: [r`$(\sin(3x))'=3\cos(3x)$`, r`$(\cos(5x))'=5\sin(5x)$`, r`$(\sin(x^2))'=2x\cos(x^2)$`, r`$(\cos(x^2))'=-2x\sin(x^2)$`], answer: { type: "multi", correct: [0, 2, 3] }, difficulty: 2 },
    { title: r`Dérivée de cos de pi sur 3 moins x en pi sur 6`, prompt: r`Soit $f(x)=\cos\left(\dfrac{\pi}{3}-x\right)$. Calculer $f'\left(\dfrac{\pi}{6}\right)$.`, type: "short", answer: { type: "short", accepted: ["1/2"] }, difficulty: 2 },
    { title: r`Dérivée de x sin x`, prompt: r`La dérivée sur $\mathbb{R}$ de $f(x)=x\sin x$ est :`, type: "qcm", options: [r`$\cos x$`, r`$\sin x$`, r`$\sin x-x\cos x$`, r`$\sin x+x\cos x$`], answer: { type: "qcm", correct: [3] }, difficulty: 3 },
    { title: r`Dérivée de sin de 2x plus cos x en pi`, prompt: r`Soit $f(x)=\sin(2x)+\cos x$. Calculer $f'(\pi)$.`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 3 },
    { title: r`Dérivée de cosinus carré`, prompt: r`Soit $f(x)=\cos^2 x$. Quelles affirmations sont vraies ?`, type: "multi", options: [r`$f'(x)=-2\sin x\cos x$ pour tout réel $x$.`, r`$f'(x)=2\sin x\cos x$ pour tout réel $x$.`, r`$f'(x)=-\sin(2x)$ pour tout réel $x$.`, r`$f'\left(\dfrac{\pi}{4}\right)=0$.`], answer: { type: "multi", correct: [0, 2] }, difficulty: 3 },
    { title: r`Dérivée de cos de pi moins 2x`, prompt: r`Soit $f(x)=\cos(\pi-2x)$. Exprimer $f'(x)$ en fonction de $x$.`, type: "expression", answer: { type: "expression", expected: "2sin(2x)", variable: "x" }, difficulty: 3 },
    { title: r`Dérivée seconde de x sin x`, prompt: r`Soit $f(x)=x\sin x$. La dérivée seconde $f''(x)$ est :`, type: "qcm", options: [r`$\sin x+x\cos x$`, r`$2\cos x+x\sin x$`, r`$2\cos x-x\sin x$`, r`$-\sin x$`], answer: { type: "qcm", correct: [2] }, difficulty: 4 },
    { title: r`Dérivée de sin x sur x en pi`, prompt: r`Soit $f$ définie sur $]0\,;\,+\infty[$ par $f(x)=\dfrac{\sin x}{x}$. Calculer $f'(\pi)$, arrondi à $10^{-3}$ près.`, type: "numeric", answer: { type: "numeric", value: -0.318, tolerance: 0.001 }, difficulty: 4 },
    { title: r`Dérivées de sinus et cosinus composés`, prompt: r`Quelles affirmations sont vraies ?`, type: "multi", options: [r`La dérivée de $\sin(2x)$ sur $\mathbb{R}$ est $2\cos(2x)$.`, r`La dérivée de $\cos(2x)$ sur $\mathbb{R}$ est $-2\sin(2x)$.`, r`La dérivée de $\sin^2 x$ sur $\mathbb{R}$ est $\sin(2x)$.`, r`La dérivée de $\cos^2 x$ sur $\mathbb{R}$ est $\sin(2x)$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 4 },
    { title: r`Dérivée de sin de 2x plus cos de 3x`, prompt: r`Soit $f(x)=\sin(2x)+\cos(3x)$. Exprimer $f'(x)$ en fonction de $x$.`, type: "expression", answer: { type: "expression", expected: "2cos(2x)-3sin(3x)", variable: "x" }, difficulty: 4 },
    { title: r`Nombre dérivé en 0 de sin de x sur 2 fois cos de 2x`, prompt: r`Soit $f(x)=\sin\left(\dfrac{x}{2}\right)\cos(2x)$. La valeur de $f'(0)$ est :`, type: "qcm", options: [r`$\dfrac{5}{2}$`, r`$-\dfrac{1}{2}$`, r`$\dfrac{1}{2}$`, r`$0$`], answer: { type: "qcm", correct: [2] }, difficulty: 5 },
    { title: r`Dérivée de sin x sin 2x en pi sur 4`, prompt: r`Soit $f(x)=\sin x\sin(2x)$. Calculer $f'\left(\dfrac{\pi}{4}\right)$, arrondi à $10^{-3}$ près.`, type: "numeric", answer: { type: "numeric", value: 0.707, tolerance: 0.001 }, difficulty: 5 },
    { title: r`Dérivée de sin x sur 1 plus cos x`, prompt: r`La dérivée sur $]-\pi\,;\,\pi[$ de $f(x)=\dfrac{\sin x}{1+\cos x}$ est :`, type: "qcm", options: [r`$\dfrac{1}{1+\cos x}$`, r`$\dfrac{1}{1-\cos x}$`, r`$\dfrac{\cos x}{1+\cos x}$`, r`$\dfrac{1}{(1+\cos x)^2}$`], answer: { type: "qcm", correct: [0] }, difficulty: 6 },
    { title: r`Dérivée de sin de x plus pi sur 6 fois cos de x moins pi sur 6`, prompt: r`Soit $f$ définie sur $\mathbb{R}$ par $f(x)=\sin\left(x+\dfrac{\pi}{6}\right)\cos\left(x-\dfrac{\pi}{6}\right)$. Calculer $f'\left(\dfrac{\pi}{3}\right)$.`, type: "numeric", answer: { type: "numeric", value: -0.5 }, difficulty: 6 },
  ],
  "tle-trigonometrie-fonctions-s2": [
    { title: r`Monotonie de sinus sur moins pi sur 2 pi sur 2`, prompt: r`Sur l'intervalle $\left[-\dfrac{\pi}{2}\,;\,\dfrac{\pi}{2}\right]$, la fonction sinus est :`, type: "qcm", options: [r`décroissante`, r`constante`, r`croissante`, r`paire`], answer: { type: "qcm", correct: [2] }, difficulty: 1 },
    { title: r`Valeur de sin de pi sur 4 plus cos de pi sur 4`, prompt: r`Calculer $\sin\left(\dfrac{\pi}{4}\right)+\cos\left(\dfrac{\pi}{4}\right)$, arrondi à $10^{-3}$ près.`, type: "numeric", answer: { type: "numeric", value: 1.414, tolerance: 0.001 }, difficulty: 1 },
    { title: r`Valeur de cos de pi`, prompt: r`Calculer $\cos\pi$.`, type: "short", answer: { type: "short", accepted: ["-1"] }, difficulty: 1 },
    { title: r`Dérivée de sin x plus cos x`, prompt: r`Pour tout réel $x$, exprimer la dérivée de $f(x)=\sin x+\cos x$ en fonction de $x$.`, type: "expression", answer: { type: "expression", expected: "cos(x)-sin(x)", variable: "x" }, difficulty: 1 },
    { title: r`Intervalle de croissance du cosinus`, prompt: r`La fonction $f(x)=\cos x$ est croissante sur :`, type: "qcm", options: [r`$[-\pi\,;\,0]$`, r`$[0\,;\,\pi]$`, r`$[-\pi\,;\,\pi]$`, r`$\left[0\,;\,\dfrac{\pi}{2}\right]$`], answer: { type: "qcm", correct: [0] }, difficulty: 2 },
    { title: r`Accroissement de sinus sur moins pi sur 2 pi sur 2`, prompt: r`Soit $f(x)=\sin x$. Calculer $f\left(\dfrac{\pi}{2}\right)-f\left(-\dfrac{\pi}{2}\right)$.`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 2 },
    { title: r`Monotonie de sinus et cosinus`, prompt: r`Quelles affirmations sont vraies ?`, type: "multi", options: [r`$\sin$ est strictement croissante sur $\left[-\dfrac{\pi}{2}\,;\,\dfrac{\pi}{2}\right]$.`, r`$\cos$ est strictement croissante sur $[-\pi\,;\,0]$.`, r`$\sin$ est strictement croissante sur $[-\pi\,;\,\pi]$.`, r`$\cos$ est strictement décroissante sur $[0\,;\,\pi]$.`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 2 },
    { title: r`Dérivée de sin x plus cos x en pi sur 4`, prompt: r`Soit $f(x)=\sin x+\cos x$. Calculer $f'\left(\dfrac{\pi}{4}\right)$.`, type: "short", answer: { type: "short", accepted: ["0"] }, difficulty: 2 },
    { title: r`Maximum de sin x plus cos x`, prompt: r`Soit $f(x)=\sin x+\cos x$ sur $[-\pi\,;\,\pi]$. La valeur maximale de $f$ est :`, type: "qcm", options: [r`$1$`, r`$2$`, r`$\dfrac{\sqrt2}{2}$`, r`$\sqrt2$`], answer: { type: "qcm", correct: [3] }, difficulty: 3 },
    { title: r`Minimum de sin x plus cos x`, prompt: r`Soit $f(x)=\sin x+\cos x$ sur $[-\pi\,;\,\pi]$. Calculer la valeur minimale de $f$, arrondie à $10^{-3}$ près.`, type: "numeric", answer: { type: "numeric", value: -1.414, tolerance: 0.001 }, difficulty: 3 },
    { title: r`Variations de sin x plus cos x`, prompt: r`Soit $f(x)=\sin x+\cos x$ sur $[-\pi\,;\,\pi]$. Quelles affirmations sont vraies ?`, type: "multi", options: [r`$f$ admet un maximum $\sqrt2$ atteint en $x=\dfrac{\pi}{4}$.`, r`$f$ est croissante sur $\left[-\dfrac{3\pi}{4}\,;\,\dfrac{\pi}{4}\right]$.`, r`$f$ est décroissante sur $\left[-\pi\,;\,-\dfrac{3\pi}{4}\right]$.`, r`$f(-\pi)=1$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 3 },
    { title: r`Dérivée de 2 sin x moins cos x`, prompt: r`Pour tout réel $x$, exprimer la dérivée de $f(x)=2\sin x-\cos x$ en fonction de $x$.`, type: "expression", answer: { type: "expression", expected: "2cos(x)+sin(x)", variable: "x" }, difficulty: 3 },
    { title: r`Nombre de solutions de sin x plus cos x égale 0`, prompt: r`Soit $f(x)=\sin x+\cos x$ sur $[-\pi\,;\,\pi]$. L'équation $f(x)=0$ admet combien de solutions dans $[-\pi\,;\,\pi]$ ?`, type: "qcm", options: [r`$1$`, r`$2$`, r`$3$`, r`$4$`], answer: { type: "qcm", correct: [1] }, difficulty: 4 },
    { title: r`Maximum de 2 sin x moins cos x`, prompt: r`Soit $f(x)=2\sin x-\cos x$ sur $[-\pi\,;\,\pi]$. Calculer la valeur maximale de $f$, arrondie à $10^{-3}$ près.`, type: "numeric", answer: { type: "numeric", value: 2.236, tolerance: 0.001 }, difficulty: 4 },
    { title: r`Monotonie et bornes de sinus et cosinus`, prompt: r`Quelles affirmations sont vraies ?`, type: "multi", options: [r`Sur $[0\,;\,\pi]$, la fonction $\cos$ est strictement décroissante.`, r`Sur $[-\pi\,;\,0]$, la fonction $\sin$ est strictement décroissante.`, r`Pour tout $x\in[-\pi\,;\,\pi]$, $\sin x\le1$.`, r`Le minimum de $\cos$ sur $[-\pi\,;\,\pi]$ est $-1$, atteint en $-\pi$ et en $\pi$.`], answer: { type: "multi", correct: [0, 2, 3] }, difficulty: 4 },
    { title: r`Dérivée de sin x plus sin 2x`, prompt: r`Pour tout réel $x$, exprimer la dérivée de $f(x)=\sin x+\sin(2x)$ en fonction de $x$.`, type: "expression", answer: { type: "expression", expected: "cos(x)+2cos(2x)", variable: "x" }, difficulty: 4 },
    { title: r`Maximum de sin x cos x`, prompt: r`Pour tout réel $x$, on pose $f(x)=\sin x\cos x$. La valeur maximale de $f$ sur $\mathbb{R}$ est :`, type: "qcm", options: [r`$2$`, r`$\dfrac{\sqrt2}{2}$`, r`$\dfrac{1}{2}$`, r`$1$`], answer: { type: "qcm", correct: [2] }, difficulty: 5 },
    { title: r`Dérivée de sinus carré en moins pi sur 3`, prompt: r`Soit $f(x)=\sin^2 x$ sur $[-\pi\,;\,\pi]$. Calculer $f'\left(-\dfrac{\pi}{3}\right)$, arrondi à $10^{-3}$ près.`, type: "numeric", answer: { type: "numeric", value: -0.866, tolerance: 0.001 }, difficulty: 5 },
    { title: r`Nombre de solutions de sin x plus cos x égale racine de 2 sur 2`, prompt: r`Soit $f(x)=\sin x+\cos x$ sur $[-\pi\,;\,\pi]$. Le nombre de solutions de l'équation $f(x)=\dfrac{\sqrt2}{2}$ dans $[-\pi\,;\,\pi]$ est :`, type: "qcm", options: [r`$2$`, r`$1$`, r`$3$`, r`$4$`], answer: { type: "qcm", correct: [0] }, difficulty: 6 },
    { title: r`Valeur de sin x cos x en 5 pi sur 12`, prompt: r`Soit $f(x)=\sin x\cos x$. Calculer $f\left(\dfrac{5\pi}{12}\right)$.`, type: "numeric", answer: { type: "numeric", value: 0.25 }, difficulty: 6 },
  ],
  "tle-trigonometrie-fonctions-s3": [
    { title: r`Période de sin de 2x`, prompt: r`La période de la fonction $f$ définie sur $\mathbb{R}$ par $f(x)=\sin(2x)$ est :`, type: "qcm", options: [r`$2\pi$`, r`$\pi$`, r`$\dfrac{\pi}{2}$`, r`$4\pi$`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Valeur en 0 de 2 sin de 2x moins pi sur 3`, prompt: r`Soit $f(x)=2\sin\left(2x-\dfrac{\pi}{3}\right)$. Calculer $f(0)$, arrondi à $10^{-3}$ près.`, type: "numeric", answer: { type: "numeric", value: -1.732, tolerance: 0.001 }, difficulty: 1 },
    { title: r`Valeur en pi sur 12 de 2 sin de 2x moins pi sur 3`, prompt: r`Soit $f(x)=2\sin\left(2x-\dfrac{\pi}{3}\right)$. Calculer $f\left(\dfrac{\pi}{12}\right)$.`, type: "short", answer: { type: "short", accepted: ["-1"] }, difficulty: 1 },
    { title: r`Dérivée de 3 sin de 2x`, prompt: r`Soit $f(x)=3\sin(2x)$. Exprimer $f'(x)$ en fonction de $x$.`, type: "expression", answer: { type: "expression", expected: "6cos(2x)", variable: "x" }, difficulty: 1 },
    { title: r`Période de cos de x sur 2 plus pi sur 4`, prompt: r`La période de la fonction $f$ définie sur $\mathbb{R}$ par $f(x)=\cos\left(\dfrac{x}{2}+\dfrac{\pi}{4}\right)$ est :`, type: "qcm", options: [r`$\pi$`, r`$2\pi$`, r`$\dfrac{\pi}{2}$`, r`$4\pi$`], answer: { type: "qcm", correct: [3] }, difficulty: 2 },
    { title: r`Maximum de moins 3 sin de 2x`, prompt: r`Soit $f(x)=-3\sin(2x)$. Calculer la valeur maximale de $f$ sur $\mathbb{R}$.`, type: "numeric", answer: { type: "numeric", value: 3 }, difficulty: 2 },
    { title: r`Propriétés de 2 sin de 2x moins pi sur 3`, prompt: r`Soit $f(x)=2\sin\left(2x-\dfrac{\pi}{3}\right)$. Quelles affirmations sont vraies ?`, type: "multi", options: [r`$f$ est périodique de période $\pi$.`, r`$f'(x)=4\cos\left(2x-\dfrac{\pi}{3}\right)$.`, r`$f'(x)=2\cos\left(2x-\dfrac{\pi}{3}\right)$.`, r`$f(0)=-\sqrt{3}$.`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 2 },
    { title: r`Maximum de 1 plus 2 sin de 3x`, prompt: r`Soit $f(x)=1+2\sin(3x)$. Calculer la valeur maximale de $f$ sur $\mathbb{R}$.`, type: "short", answer: { type: "short", accepted: ["3"] }, difficulty: 2 },
    { title: r`Abscisse du maximum de 2 sin de 2x moins pi sur 3`, prompt: r`Soit $f(x)=2\sin\left(2x-\dfrac{\pi}{3}\right)$ sur $[0\,;\,\pi]$. La valeur de $x$ pour laquelle $f$ atteint son maximum sur $[0\,;\,\pi]$ est :`, type: "qcm", options: [r`$\dfrac{5\pi}{12}$`, r`$\dfrac{\pi}{6}$`, r`$\dfrac{11\pi}{12}$`, r`$\dfrac{\pi}{3}$`], answer: { type: "qcm", correct: [0] }, difficulty: 3 },
    { title: r`Valeur en 11 pi sur 12 de 2 sin de 2x moins pi sur 3`, prompt: r`Soit $f(x)=2\sin\left(2x-\dfrac{\pi}{3}\right)$. Calculer $f\left(\dfrac{11\pi}{12}\right)$.`, type: "numeric", answer: { type: "numeric", value: -2 }, difficulty: 3 },
    { title: r`Variations de 2 sin de 2x moins pi sur 3`, prompt: r`Soit $f(x)=2\sin\left(2x-\dfrac{\pi}{3}\right)$ sur $[0\,;\,\pi]$. Quelles affirmations sont vraies ?`, type: "multi", options: [r`$f$ est croissante sur $\left[0\,;\,\dfrac{5\pi}{12}\right]$.`, r`$f$ est décroissante sur $\left[\dfrac{5\pi}{12}\,;\,\dfrac{11\pi}{12}\right]$.`, r`$f$ admet un minimum égal à $-2$ en $x=\dfrac{11\pi}{12}$.`, r`$f(\pi)=2$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 3 },
    { title: r`Dérivée de moins 2 sin de 3x`, prompt: r`Soit $f(x)=-2\sin(3x)$. Exprimer $f'(x)$ en fonction de $x$.`, type: "expression", answer: { type: "expression", expected: "-6cos(3x)", variable: "x" }, difficulty: 3 },
    { title: r`Nombre de zéros de 2 sin de 2x moins pi sur 3`, prompt: r`Soit $f(x)=2\sin\left(2x-\dfrac{\pi}{3}\right)$ sur $[0\,;\,\pi]$. Le nombre de solutions de l'équation $f(x)=0$ dans $[0\,;\,\pi]$ est :`, type: "qcm", options: [r`$1$`, r`$3$`, r`$2$`, r`$4$`], answer: { type: "qcm", correct: [2] }, difficulty: 4 },
    { title: r`Nombre dérivé en 0 de 3 cos de 2x plus pi sur 4`, prompt: r`Soit $f(x)=3\cos\left(2x+\dfrac{\pi}{4}\right)$. Calculer $f'(0)$, arrondi à $10^{-3}$ près.`, type: "numeric", answer: { type: "numeric", value: -4.243, tolerance: 0.001 }, difficulty: 4 },
    { title: r`Propriétés générales de A sin de omega x plus phi`, prompt: r`Soit $f(x)=A\sin(\omega x+\varphi)$ avec $A>0$, $\omega>0$ et $\varphi\in\mathbb{R}$. Quelles affirmations sont vraies ?`, type: "multi", options: [r`$f$ est périodique de période $\dfrac{2\pi}{\omega}$.`, r`$f'(x)=A\omega\cos(\omega x+\varphi)$.`, r`Le maximum de $f$ sur $\mathbb{R}$ vaut $A$.`, r`Le maximum de $f$ sur $\mathbb{R}$ vaut $A\omega$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 4 },
    { title: r`Dérivée de 3 cos de 2x`, prompt: r`Soit $f(x)=3\cos(2x)$. Exprimer $f'(x)$ en fonction de $x$.`, type: "expression", answer: { type: "expression", expected: "-6sin(2x)", variable: "x" }, difficulty: 4 },
    { title: r`Solutions de f prime de x égale 2`, prompt: r`Soit $f(x)=2\sin\left(2x-\dfrac{\pi}{3}\right)$ sur $[0\,;\,\pi]$. Le nombre de solutions de l'équation $f'(x)=2$ dans $[0\,;\,\pi]$ est :`, type: "qcm", options: [r`$1$`, r`$3$`, r`$2$`, r`$4$`], answer: { type: "qcm", correct: [1] }, difficulty: 5 },
    { title: r`Solutions de 2 sin de 2x moins pi sur 3 égale racine de 2`, prompt: r`Soit $f(x)=2\sin\left(2x-\dfrac{\pi}{3}\right)$ sur $[0\,;\,\pi]$. Calculer le nombre de solutions de l'équation $f(x)=\sqrt{2}$ dans $[0\,;\,\pi]$.`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 5 },
    { title: r`Intersections avec la droite y égale 1 sur 0 2 pi`, prompt: r`Soit $f(x)=2\sin\left(2x-\dfrac{\pi}{3}\right)$ sur $[0\,;\,2\pi]$. Le nombre de points d'intersection de la courbe de $f$ avec la droite d'équation $y=1$ est :`, type: "qcm", options: [r`$2$`, r`$3$`, r`$4$`, r`$5$`], answer: { type: "qcm", correct: [2] }, difficulty: 6 },
    { title: r`Somme des abscisses des minima sur 0 2 pi`, prompt: r`Soit $f(x)=2\sin\left(2x-\dfrac{\pi}{3}\right)$ sur $[0\,;\,2\pi]$. Calculer la somme des abscisses des points de la courbe où $f$ atteint son minimum sur $[0\,;\,2\pi]$, arrondie à $10^{-3}$ près.`, type: "numeric", answer: { type: "numeric", value: 8.901, tolerance: 0.001 }, difficulty: 6 },
  ],
  "1re-trigonometrie-p7-s0": [
    { title: r`Période de la fonction cosinus`, prompt: r`Quelle est la plus petite période strictement positive de la fonction $x\mapsto\cos x$ ?`, type: "qcm", options: [r`$2\pi$`, r`$\pi$`, r`$\frac{\pi}{2}$`, r`$4\pi$`], answer: { type: "qcm", correct: [0] }, difficulty: 1 },
    { title: r`Valeur de cos(pi/3 + 2pi)`, prompt: r`Quelle est la valeur de $\cos\left(\frac{\pi}{3}+2\pi\right)$ ?`, type: "numeric", answer: { type: "numeric", value: 0.5 }, difficulty: 1 },
    { title: r`Valeur de sin(x + 2pi)`, prompt: r`Pour tout réel $x$, à quoi est égal $\sin(x+2\pi)$ ?`, type: "qcm", options: [r`$-\sin x$`, r`$\sin x$`, r`$\cos x$`, r`$-\cos x$`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Propriétés de périodicité de sin et cos`, prompt: r`Pour tout réel $x$, quelles affirmations sont vraies ?`, type: "multi", options: [r`$\cos(x+2\pi)=\cos x$.`, r`$\sin(x+2\pi)=\sin x$.`, r`$\cos(x+4\pi)=\cos x$.`, r`$\sin(x+\pi)=\sin x$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 1 },
    { title: r`Plus petite période de la fonction sinus`, prompt: r`Quelle est la plus petite période strictement positive de la fonction $x\mapsto\sin x$ ?`, type: "short", answer: { type: "short", accepted: ["2π"] }, difficulty: 2 },
    { title: r`Valeur de sin(5pi/6 + 2pi)`, prompt: r`Quelle est la valeur de $\sin\left(\frac{5\pi}{6}+2\pi\right)$ ?`, type: "numeric", answer: { type: "numeric", value: 0.5 }, difficulty: 2 },
    { title: r`Valeur de sin(pi/3 + 2pi)`, prompt: r`Quelle est la valeur de $\sin\left(\frac{\pi}{3}+2\pi\right)$ ?`, type: "qcm", options: [r`$-\frac{\sqrt3}{2}$`, r`$\frac12$`, r`$\frac{\sqrt3}{2}$`, r`$-\frac12$`], answer: { type: "qcm", correct: [2] }, difficulty: 2 },
    { title: r`Propriétés de f(x) = cos(x + 2pi)`, prompt: r`Pour tout réel $x$, on pose $f(x)=\cos(x+2\pi)$. Quelles affirmations sont vraies ?`, type: "multi", options: [r`$f(x)=\cos x$.`, r`$f$ est $2\pi$-périodique.`, r`$f(0)=1$.`, r`$f(\pi)=1$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 2 },
    { title: r`Valeur de cos(pi + 2pi)`, prompt: r`Quelle est la valeur de $\cos(\pi+2\pi)$ ?`, type: "numeric", answer: { type: "numeric", value: -1 }, difficulty: 3 },
    { title: r`Valeur de sin(pi/2 + 2pi)`, prompt: r`Quelle est la valeur de $\sin\left(\frac{\pi}{2}+2\pi\right)$ ?`, type: "short", answer: { type: "short", accepted: ["1"] }, difficulty: 3 },
    { title: r`Valeur de cos(2pi/3 + 2pi)`, prompt: r`Quelle est la valeur de $\cos\left(\frac{2\pi}{3}+2\pi\right)$ ?`, type: "numeric", answer: { type: "numeric", value: -0.5 }, difficulty: 3 },
    { title: r`Preuve de la minimalité de 2pi pour cos`, prompt: r`Pourquoi $2\pi$ est-il la plus petite période strictement positive de $\cos$ ?`, type: "qcm", options: [r`En $x=\frac{\pi}{2}$, $\cos T=0$ donc $T\in\frac{\pi}{2}+\pi\mathbb{Z}$.`, r`En $x=\pi$, $\cos T=-1$ donc $T\in\pi+2\pi\mathbb{Z}$.`, r`La fonction $\cos$ est paire, donc $T=\pi$.`, r`En $x=0$, $\cos T=1$ donc $T\in2\pi\mathbb{Z}$.`], answer: { type: "qcm", correct: [3] }, difficulty: 3 },
    { title: r`Propriétés de f(x) = sin(x + 2pi)`, prompt: r`Pour tout réel $x$, on pose $f(x)=\sin(x+2\pi)$. Quelles affirmations sont vraies ?`, type: "multi", options: [r`$f(x)=\sin x$.`, r`$f$ est $2\pi$-périodique.`, r`$f\left(\frac{\pi}{2}\right)=1$.`, r`$f(0)=1$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 4 },
    { title: r`Valeur de sin(-pi/6 + 2pi)`, prompt: r`Quelle est la valeur de $\sin\left(-\frac{\pi}{6}+2\pi\right)$ ?`, type: "numeric", answer: { type: "numeric", value: -0.5 }, difficulty: 4 },
    { title: r`Plus petite période de la fonction cosinus`, prompt: r`Quelle est la plus petite période strictement positive de la fonction $x\mapsto\cos x$ ?`, type: "short", answer: { type: "short", accepted: ["2π"] }, difficulty: 4 },
    { title: r`Valeur de sin(x + pi)`, prompt: r`Pour tout réel $x$, à quoi est égal $\sin(x+\pi)$ ?`, type: "qcm", options: [r`$-\sin x$`, r`$\sin x$`, r`$\cos x$`, r`$-\cos x$`], answer: { type: "qcm", correct: [0] }, difficulty: 4 },
    { title: r`Périodes et translations`, prompt: r`Quelles affirmations sur la périodicité de $\sin$ et $\cos$ sont vraies ?`, type: "multi", options: [r`Si $T>0$ est une période de $\cos$, alors $T\in2\pi\mathbb{Z}$.`, r`La plus petite période strictement positive de $\sin$ est $2\pi$.`, r`Pour tout $k\in\mathbb{Z}$, $\sin(x+2k\pi)=\sin x$.`, r`$\pi$ est une période de $\sin$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 5 },
    { title: r`Valeur maximale de la fonction cosinus`, prompt: r`Quelle est la valeur maximale de la fonction $x\mapsto\cos x$ sur $\mathbb{R}$ ?`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 5 },
    { title: r`Valeur minimale de la fonction sinus`, prompt: r`Quelle est la valeur minimale de la fonction $x\mapsto\sin x$ sur $\mathbb{R}$ ?`, type: "numeric", answer: { type: "numeric", value: -1 }, difficulty: 6 },
    { title: r`La fonction sinus est-elle 2pi-périodique ?`, prompt: r`La fonction $x\mapsto\sin x$ est-elle $2\pi$-périodique ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 6 },
  ],
  "1re-trigonometrie-p7-s1": [
    { title: r`Parité de la fonction cosinus`, prompt: r`La fonction $x\mapsto\cos x$ est :`, type: "qcm", options: [r`paire`, r`impaire`, r`ni paire ni impaire`, r`périodique de période $\pi$`], answer: { type: "qcm", correct: [0] }, difficulty: 1 },
    { title: r`Valeur de cos(-pi/3)`, prompt: r`Quelle est la valeur de $\cos\left(-\frac{\pi}{3}\right)$ ?`, type: "numeric", answer: { type: "numeric", value: 0.5 }, difficulty: 1 },
    { title: r`Valeur de sin(-x)`, prompt: r`Pour tout réel $x$, à quoi est égal $\sin(-x)$ ?`, type: "qcm", options: [r`$\sin x$`, r`$-\sin x$`, r`$\cos x$`, r`$-\cos x$`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Parité de sin et cos`, prompt: r`Quelles affirmations sont vraies pour tout réel $x$ ?`, type: "multi", options: [r`$\cos(-x)=\cos x$.`, r`$\sin(-x)=-\sin x$.`, r`La courbe de $\cos$ est symétrique par rapport à l'axe des ordonnées.`, r`La courbe de $\sin$ est symétrique par rapport à l'axe des ordonnées.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 1 },
    { title: r`Valeur de sin(-pi/6)`, prompt: r`Quelle est la valeur de $\sin\left(-\frac{\pi}{6}\right)$ ?`, type: "short", answer: { type: "short", accepted: ["-1/2"] }, difficulty: 2 },
    { title: r`Valeur de cos(-2pi/3)`, prompt: r`Quelle est la valeur de $\cos\left(-\frac{2\pi}{3}\right)$ ?`, type: "numeric", answer: { type: "numeric", value: -0.5 }, difficulty: 2 },
    { title: r`Égalité de parité correcte`, prompt: r`Laquelle des égalités suivantes est vraie pour tout réel $x$ ?`, type: "qcm", options: [r`$\cos(-x)=-\cos x$`, r`$\sin(-x)=\sin x$`, r`$\cos(-x)=\cos x$`, r`$\sin(-x)=\cos x$`], answer: { type: "qcm", correct: [2] }, difficulty: 2 },
    { title: r`Propriétés de la fonction sinus`, prompt: r`Pour $f(x)=\sin x$, quelles affirmations sont vraies ?`, type: "multi", options: [r`$f$ est impaire.`, r`$f(-x)=-f(x)$ pour tout réel $x$.`, r`La courbe de $f$ est symétrique par rapport à l'origine du repère.`, r`$f(-x)=f(x)$ pour tout réel $x$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 2 },
    { title: r`Valeur de sin(-pi/2)`, prompt: r`Quelle est la valeur de $\sin\left(-\frac{\pi}{2}\right)$ ?`, type: "numeric", answer: { type: "numeric", value: -1 }, difficulty: 3 },
    { title: r`Valeur de cos(-pi)`, prompt: r`Quelle est la valeur de $\cos(-\pi)$ ?`, type: "short", answer: { type: "short", accepted: ["-1"] }, difficulty: 3 },
    { title: r`Valeur de cos(-5pi/3)`, prompt: r`Quelle est la valeur de $\cos\left(-\frac{5\pi}{3}\right)$ ?`, type: "numeric", answer: { type: "numeric", value: 0.5 }, difficulty: 3 },
    { title: r`Symétrie des courbes de sin et cos`, prompt: r`Quelle affirmation sur la symétrie des courbes de $\sin$ et $\cos$ est vraie ?`, type: "qcm", options: [r`La courbe de $\cos$ est symétrique par rapport à l'origine du repère.`, r`La courbe de $\sin$ est symétrique par rapport à l'axe des ordonnées.`, r`La courbe de $\sin$ est symétrique par rapport à l'axe des abscisses.`, r`La courbe de $\sin$ est symétrique par rapport à l'origine du repère.`], answer: { type: "qcm", correct: [3] }, difficulty: 3 },
    { title: r`Égalités de parité avec pi/3`, prompt: r`Quelles égalités sont vraies ?`, type: "multi", options: [r`$\cos\left(-\frac{\pi}{3}\right)=\cos\frac{\pi}{3}$.`, r`$\sin\left(-\frac{\pi}{3}\right)=-\sin\frac{\pi}{3}$.`, r`$\cos(-x)=\cos x$ pour tout réel $x$.`, r`$\sin(-x)=\sin x$ pour tout réel $x$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 4 },
    { title: r`Valeur de sin(-5pi/6)`, prompt: r`Quelle est la valeur de $\sin\left(-\frac{5\pi}{6}\right)$ ?`, type: "numeric", answer: { type: "numeric", value: -0.5 }, difficulty: 4 },
    { title: r`Valeur de cos(-4pi/3)`, prompt: r`Quelle est la valeur de $\cos\left(-\frac{4\pi}{3}\right)$ ?`, type: "short", answer: { type: "short", accepted: ["-1/2"] }, difficulty: 4 },
    { title: r`Parité de la fonction cosinus`, prompt: r`Pour $f(x)=\cos x$, quelle affirmation est vraie pour tout réel $x$ ?`, type: "qcm", options: [r`$f(-x)=-f(x)$ pour tout réel $x$.`, r`$f(-x)=f(x)$ pour tout réel $x$.`, r`$f(-x)=\sin x$ pour tout réel $x$.`, r`$f$ n'est ni paire ni impaire.`], answer: { type: "qcm", correct: [1] }, difficulty: 4 },
    { title: r`Parité de sin et cos : synthèse`, prompt: r`Quelles affirmations sont vraies ?`, type: "multi", options: [r`$\cos$ est paire.`, r`$\sin$ est impaire.`, r`Pour tout réel $x$, $\cos(-x)=\cos x$.`, r`Pour tout réel $x$, $\sin(-x)=\sin x$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 5 },
    { title: r`Calcul de sin(-pi/6) + cos(-pi/3)`, prompt: r`Quelle est la valeur de $\sin\left(-\frac{\pi}{6}\right)+\cos\left(-\frac{\pi}{3}\right)$ ?`, type: "numeric", answer: { type: "numeric", value: 0 }, difficulty: 5 },
    { title: r`Calcul de cos(-pi/3) - sin(-pi/6)`, prompt: r`Quelle est la valeur de $\cos\left(-\frac{\pi}{3}\right)-\sin\left(-\frac{\pi}{6}\right)$ ?`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 6 },
    { title: r`Parité de la fonction sinus`, prompt: r`La fonction $x\mapsto\sin x$ est-elle paire ou impaire ?`, type: "short", answer: { type: "short", accepted: ["impaire"] }, difficulty: 6 },
  ],
  "1re-trigonometrie-p7-s2": [
    { title: r`Intervalle d'étude de longueur 2pi`, prompt: r`Quel intervalle de longueur $2\pi$ peut-on utiliser pour étudier les fonctions $\sin$ et $\cos$ ?`, type: "qcm", options: [r`$[0;2\pi]$`, r`$[0;\pi]$`, r`$[-\frac{\pi}{2};\frac{\pi}{2}]$`, r`$[0;\frac{\pi}{2}]$`], answer: { type: "qcm", correct: [0] }, difficulty: 1 },
    { title: r`Réduction de 5pi/2 modulo 2pi`, prompt: r`Combien de fois faut-il retirer $2\pi$ à $\frac{5\pi}{2}$ pour le ramener dans $[0;2\pi[$ ?`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 1 },
    { title: r`Intervalle d'étude de cos par parité`, prompt: r`Grâce à la parité de $\cos$, sur quel intervalle suffit-il d'étudier $\cos$ avant de symétriser ?`, type: "qcm", options: [r`$[0;2\pi]$`, r`$[0;\pi]$`, r`$[-\pi;\pi]$`, r`$[\frac{\pi}{2};\pi]$`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Restriction de l'étude et translation`, prompt: r`Quelles affirmations sur la restriction de l'étude de $\sin$ et $\cos$ sont vraies ?`, type: "multi", options: [r`On peut étudier $\sin$ sur $[0;2\pi]$ puis reproduire la courbe par translation de vecteur $2\pi\vec i$.`, r`On peut étudier $\cos$ sur $[0;\pi]$ puis symétriser par rapport à l'axe des ordonnées.`, r`La courbe de $\sin$ se déduit de celle de $\cos$ par translation de vecteur $\frac{\pi}{2}\vec i$.`, r`On peut limiter l'étude de $\cos$ à $[0;\frac{\pi}{2}]$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 1 },
    { title: r`Transformation de la courbe de cos en celle de sin`, prompt: r`La courbe de $\sin$ s'obtient à partir de celle de $\cos$ par quelle transformation ?`, type: "short", answer: { type: "short", accepted: ["translation"] }, difficulty: 2 },
    { title: r`Réduction de 7pi/3 modulo 2pi`, prompt: r`Combien de fois retire-t-on $2\pi$ pour réduire $\frac{7\pi}{3}$ dans $[0;2\pi[$ ?`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 2 },
    { title: r`Traduction de la translation de vecteur pi/2 i`, prompt: r`Quelle égalité traduit la translation de vecteur $\frac{\pi}{2}\vec i$ qui transforme la courbe de $\cos$ en celle de $\sin$ ?`, type: "qcm", options: [r`$\sin x=\cos\left(x+\frac{\pi}{2}\right)$`, r`$\sin x=-\cos x$`, r`$\sin x=\cos x$`, r`$\sin x=\cos\left(x-\frac{\pi}{2}\right)$`], answer: { type: "qcm", correct: [3] }, difficulty: 2 },
    { title: r`Étude de cos sur [0; pi]`, prompt: r`Pour l'étude de la fonction $\cos$, quelles affirmations sont vraies ?`, type: "multi", options: [r`On étudie sur $[0;\pi]$.`, r`On complète sur $[-\pi;0]$ par parité.`, r`On complète ensuite sur $\mathbb{R}$ par périodicité de période $2\pi$.`, r`On étudie seulement sur $[0;\frac{\pi}{2}]$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 2 },
    { title: r`Valeur de cos(7pi/3)`, prompt: r`Quelle est la valeur de $\cos\frac{7\pi}{3}$ ?`, type: "numeric", answer: { type: "numeric", value: 0.5 }, difficulty: 3 },
    { title: r`Symétrie de la courbe de cos`, prompt: r`La courbe de $\cos$ est-elle symétrique par rapport à l'axe des ordonnées ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 3 },
    { title: r`Valeur de sin(5pi/6)`, prompt: r`Quelle est la valeur de $\sin\frac{5\pi}{6}$ ?`, type: "numeric", answer: { type: "numeric", value: 0.5 }, difficulty: 3 },
    { title: r`Étude de sin sur [0; pi]`, prompt: r`Quelle affirmation sur la restriction de l'étude de $\sin$ est vraie ?`, type: "qcm", options: [r`On peut étudier $\sin$ sur $[0;\frac{\pi}{2}]$ seulement, car $\sin$ est paire.`, r`On peut étudier $\sin$ sur $[0;\pi]$, puis utiliser la parité de $\sin$ pour obtenir $[-\pi;0]$.`, r`On peut étudier $\sin$ sur $[0;\pi]$, puis utiliser l'imparité pour obtenir $[-\pi;0]$.`, r`On ne peut jamais restreindre l'étude de $\sin$.`], answer: { type: "qcm", correct: [2] }, difficulty: 3 },
    { title: r`Translation et décalage de pi/2`, prompt: r`Quelles égalités ou affirmations sont vraies pour tout réel $x$ ?`, type: "multi", options: [r`$\sin x=\cos\left(x-\frac{\pi}{2}\right)$.`, r`La courbe de $\sin$ est l'image de celle de $\cos$ par la translation de vecteur $\frac{\pi}{2}\vec i$.`, r`$\cos\left(x+\frac{\pi}{2}\right)=-\sin x$.`, r`$\sin x=\cos\left(x+\frac{\pi}{2}\right)$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 4 },
    { title: r`Valeur de sin(7pi/6)`, prompt: r`Quelle est la valeur de $\sin\frac{7\pi}{6}$ ?`, type: "numeric", answer: { type: "numeric", value: -0.5 }, difficulty: 4 },
    { title: r`Période de la fonction sinus`, prompt: r`Quelle est la période de la fonction $\sin$ ?`, type: "short", answer: { type: "short", accepted: ["2π"] }, difficulty: 4 },
    { title: r`Décalage de pi pour cos`, prompt: r`Quelle égalité est vraie pour tout réel $x$ ?`, type: "qcm", options: [r`$\cos(x+\pi)=-\cos x$`, r`$\cos(x+\pi)=\cos x$ pour tout réel $x$.`, r`$\sin(x+\pi)=\sin x$ pour tout réel $x$.`, r`$\sin(x+\pi)=\cos x$ pour tout réel $x$.`], answer: { type: "qcm", correct: [0] }, difficulty: 4 },
    { title: r`Reproduction de la courbe de cos`, prompt: r`Quelles affirmations sur la courbe de $\cos$ sont vraies ?`, type: "multi", options: [r`$\cos(x+2\pi)=\cos x$ pour tout réel $x$.`, r`$\sin(x+2\pi)=\sin x$ pour tout réel $x$.`, r`La courbe de $\cos$ se reproduit par translation de vecteur $2\pi\vec i$.`, r`La courbe de $\cos$ se reproduit par translation de vecteur $\pi\vec i$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 5 },
    { title: r`Valeur de sin(13pi/6)`, prompt: r`Quelle est la valeur de $\sin\frac{13\pi}{6}$ ?`, type: "numeric", answer: { type: "numeric", value: 0.5 }, difficulty: 5 },
    { title: r`Valeur de cos(2pi/3)`, prompt: r`Quelle est la valeur de $\cos\frac{2\pi}{3}$ ?`, type: "numeric", answer: { type: "numeric", value: -0.5 }, difficulty: 6 },
    { title: r`Symétrie de la courbe de sin`, prompt: r`La courbe de $\sin$ est-elle symétrique par rapport à l'origine du repère ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 6 },
  ],
  "1re-trigonometrie-p7-s3": [
    { title: r`Variation de cos sur [0; pi]`, prompt: r`Sur $[0;\pi]$, la fonction $x\mapsto\cos x$ est :`, type: "qcm", options: [r`décroissante`, r`croissante`, r`constante`, r`croissante puis décroissante`], answer: { type: "qcm", correct: [0] }, difficulty: 1 },
    { title: r`Valeur de cos(pi/2)`, prompt: r`Quelle est la valeur de $\cos\frac{\pi}{2}$ ?`, type: "numeric", answer: { type: "numeric", value: 0 }, difficulty: 1 },
    { title: r`Variation de sin sur [0; pi]`, prompt: r`Sur $[0;\pi]$, la fonction $x\mapsto\sin x$ est :`, type: "qcm", options: [r`décroissante`, r`croissante puis décroissante`, r`croissante seulement`, r`constante`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Variations de sin et cos sur [0; pi]`, prompt: r`Sur $[0;\pi]$, quelles affirmations sont vraies ?`, type: "multi", options: [r`$\cos$ décroît de $1$ à $-1$.`, r`$\sin$ croît de $0$ à $1$ en $\frac{\pi}{2}$ puis décroît de $1$ à $0$.`, r`$\cos\frac{\pi}{2}=0$.`, r`$\sin$ est décroissante sur tout $[0;\pi]$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 1 },
    { title: r`Valeur de sin(pi/2)`, prompt: r`Quelle est la valeur de $\sin\frac{\pi}{2}$ ?`, type: "short", answer: { type: "short", accepted: ["1"] }, difficulty: 2 },
    { title: r`Valeur de cos(pi)`, prompt: r`Quelle est la valeur de $\cos\pi$ ?`, type: "numeric", answer: { type: "numeric", value: -1 }, difficulty: 2 },
    { title: r`Expression de sin par translation de cos`, prompt: r`Quelle égalité exprime $\sin x$ à l'aide de $\cos$ par translation ?`, type: "qcm", options: [r`$\sin x=\cos\left(x+\frac{\pi}{2}\right)$`, r`$\sin x=-\cos\left(x-\frac{\pi}{2}\right)$`, r`$\sin x=\cos\left(x-\frac{\pi}{2}\right)$`, r`$\sin x=\cos(x-\pi)$`], answer: { type: "qcm", correct: [2] }, difficulty: 2 },
    { title: r`Sinus et cosinus translatés`, prompt: r`Quelles affirmations sont vraies pour tout réel $x$ ?`, type: "multi", options: [r`$\sin x=\cos\left(x-\frac{\pi}{2}\right)$.`, r`$\cos\left(\frac{\pi}{2}-u\right)=\sin u$ pour tout réel $u$.`, r`La courbe de $\sin$ est la translatée de celle de $\cos$ par le vecteur $\frac{\pi}{2}\vec i$.`, r`$\sin x=\cos\left(x+\frac{\pi}{2}\right)$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 2 },
    { title: r`Valeur de sin(pi/6)`, prompt: r`Quelle est la valeur de $\sin\frac{\pi}{6}$ ?`, type: "numeric", answer: { type: "numeric", value: 0.5 }, difficulty: 3 },
    { title: r`Annulation de cos sur [0; pi]`, prompt: r`Sur $[0;\pi]$, en quelle valeur $\cos x$ s'annule-t-il ?`, type: "short", answer: { type: "short", accepted: ["π/2"] }, difficulty: 3 },
    { title: r`Nombre d'intervalles pour cos x >= 1/2`, prompt: r`Combien d'intervalles composent l'ensemble des solutions de $\cos x\ge\frac12$ sur $[0;2\pi]$ ?`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 3 },
    { title: r`Solutions de cos x >= 1/2 sur [0; 2pi]`, prompt: r`Quel est l'ensemble des solutions de $\cos x\ge\frac12$ sur $[0;2\pi]$ ?`, type: "qcm", options: [r`$\left[\frac{\pi}{3};\frac{5\pi}{3}\right]$ (un seul intervalle)`, r`$\left[0;\frac{\pi}{3}\right]$`, r`$\left[\frac{\pi}{3};2\pi\right]$`, r`$\left[0;\frac{\pi}{3}\right]\cup\left[\frac{5\pi}{3};2\pi\right]$`], answer: { type: "qcm", correct: [3] }, difficulty: 3 },
    { title: r`Propriétés de cos x >= 1/2 sur [0; 2pi]`, prompt: r`Pour l'inéquation $\cos x\ge\frac12$ sur $[0;2\pi]$, quelles affirmations sont vraies ?`, type: "multi", options: [r`Les solutions sont $\left[0;\frac{\pi}{3}\right]\cup\left[\frac{5\pi}{3};2\pi\right]$.`, r`$\cos\frac{\pi}{3}=\frac12$.`, r`$\cos\frac{5\pi}{3}=\frac12$.`, r`Les solutions sont $\left[\frac{\pi}{3};\frac{5\pi}{3}\right]$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 4 },
    { title: r`Nombre d'intervalles pour sin x > sqrt2/2`, prompt: r`Combien d'intervalles composent l'ensemble des solutions de $\sin x>\frac{\sqrt2}{2}$ sur $[0;2\pi]$ ?`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 4 },
    { title: r`Borne supérieure de sin x > sqrt2/2`, prompt: r`Sur $[0;2\pi]$, quelle est la borne supérieure de l'intervalle solution de $\sin x>\frac{\sqrt2}{2}$ ?`, type: "short", answer: { type: "short", accepted: ["3π/4"] }, difficulty: 4 },
    { title: r`Solutions de cos x >= 1/2 sur R`, prompt: r`Quel est l'ensemble des solutions de $\cos x\ge\frac12$ sur $\mathbb{R}$ ?`, type: "qcm", options: [r`$\bigcup_{k\in\mathbb{Z}}\left[-\frac{\pi}{3}+2k\pi;\frac{\pi}{3}+2k\pi\right]$`, r`$\left[-\frac{\pi}{3};\frac{\pi}{3}\right]$`, r`$\bigcup_{k\in\mathbb{Z}}\left[\frac{\pi}{3}+2k\pi;\frac{5\pi}{3}+2k\pi\right]$`, r`$\bigcup_{k\in\mathbb{Z}}\left[-\frac{\pi}{3}+k\pi;\frac{\pi}{3}+k\pi\right]$`], answer: { type: "qcm", correct: [0] }, difficulty: 4 },
    { title: r`Inéquations trigonométriques : synthèse`, prompt: r`Quelles affirmations sont vraies ?`, type: "multi", options: [r`Sur $[0;2\pi]$, $\cos x\ge\frac12$ équivaut à $x\in\left[0;\frac{\pi}{3}\right]\cup\left[\frac{5\pi}{3};2\pi\right]$.`, r`Sur $\mathbb{R}$, les solutions de $\cos x\ge\frac12$ sont les intervalles $\left[-\frac{\pi}{3}+2k\pi;\frac{\pi}{3}+2k\pi\right]$, $k\in\mathbb{Z}$.`, r`Sur $[0;2\pi]$, $\sin x>\frac{\sqrt2}{2}$ équivaut à $x\in\left]\frac{\pi}{4};\frac{3\pi}{4}\right[$.`, r`On peut simplifier $\cos x\ge\frac12$ en $x\ge\frac{\pi}{3}$ sur $[0;2\pi]$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 5 },
    { title: r`Valeur de cos(pi/3)`, prompt: r`Quelle est la valeur de $\cos\frac{\pi}{3}$ ?`, type: "numeric", answer: { type: "numeric", value: 0.5 }, difficulty: 5 },
    { title: r`Intersections de la courbe de cos avec l'axe des abscisses`, prompt: r`Sur $[0;2\pi]$, combien de fois la courbe de $\cos$ coupe-t-elle l'axe des abscisses ?`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 6 },
    { title: r`Borne inférieure du second intervalle solution`, prompt: r`Sur $[0;2\pi]$, quelle est la borne inférieure du second intervalle solution de $\cos x\ge\frac12$ ?`, type: "short", answer: { type: "short", accepted: ["5π/3"] }, difficulty: 6 },
  ],
  "tle-derivation-convexite-p7-s0": [
    { title: r`Dérivée de sinus`, prompt: r`La dérivée de $f(x)=\sin x$ sur $\mathbb{R}$ est :`, type: "qcm", options: [r`$f'(x)=\cos x$`, r`$f'(x)=-\cos x$`, r`$f'(x)=-\sin x$`, r`$f'(x)=\tan x$`], answer: { type: "qcm", correct: [0] }, difficulty: 1 },
    { title: r`Dérivée de sinus en pi`, prompt: r`Soit $f(x)=\sin x$. Quelle est la valeur de $f'(\pi)$ ?`, type: "numeric", answer: { type: "numeric", value: -1 }, difficulty: 1 },
    { title: r`Dérivée de cosinus`, prompt: r`La dérivée de $f(x)=\cos x$ sur $\mathbb{R}$ est :`, type: "qcm", options: [r`$f'(x)=\sin x$`, r`$f'(x)=-\sin x$`, r`$f'(x)=\cos x$`, r`$f'(x)=-\cos x$`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Dérivées trigonométriques usuelles`, prompt: r`Quelles affirmations sont vraies ?`, type: "multi", options: [r`$(\sin x)'=\cos x$`, r`$(\cos x)'=-\sin x$`, r`$(\tan x)'=\frac{1}{\cos^2 x}$`, r`$(\tan x)'=1-\tan^2 x$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 1 },
    { title: r`Dérivée de cosinus en zéro`, prompt: r`Soit $f(x)=\cos x$. Quelle est la valeur de $f'(0)$ ?`, type: "numeric", answer: { type: "numeric", value: 0 }, difficulty: 2 },
    { title: r`Dérivée de tangente`, prompt: r`La dérivée de $f(x)=\tan x$ sur $\left]-\frac{\pi}{2},\frac{\pi}{2}\right[$ est :`, type: "qcm", options: [r`$f'(x)=\frac{1}{\sin^2 x}$`, r`$f'(x)=1-\tan^2 x$`, r`$f'(x)=1+\tan^2 x$`, r`$f'(x)=\cos^2 x$`], answer: { type: "qcm", correct: [2] }, difficulty: 2 },
    { title: r`Propriétés de la tangente`, prompt: r`Quelles affirmations sont vraies ?`, type: "multi", options: [r`$\frac{1}{\cos^2 x}=1+\tan^2 x$`, r`$\tan$ est strictement croissante sur $\left]-\frac{\pi}{2},\frac{\pi}{2}\right[$`, r`$\tan$ est strictement croissante sur $\mathbb{R}$`, r`Pour tout $x$ où $\tan$ est définie, $(\tan x)'=\frac{1}{\cos^2 x}>0$`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 2 },
    { title: r`Dérivée de tangente en zéro`, prompt: r`Soit $f(x)=\tan x$. Quelle est la valeur de $f'(0)$ ?`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 2 },
    { title: r`Croissance de la tangente`, prompt: r`La fonction $\tan$ est-elle strictement croissante sur $\left]-\frac{\pi}{2},\frac{\pi}{2}\right[$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 3 },
    { title: r`Dérivée de sinus en pi sur trois`, prompt: r`Soit $f(x)=\sin x$. Quelle est la valeur de $f'\left(\frac{\pi}{3}\right)$ ?`, type: "numeric", answer: { type: "numeric", value: 0.5 }, difficulty: 3 },
    { title: r`Dérivée de tangente en pi sur quatre`, prompt: r`Soit $f(x)=\tan x$. Quelle est la valeur de $f'\left(\frac{\pi}{4}\right)$ ?`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 3 },
    { title: r`Intervalle de croissance de la tangente`, prompt: r`Sur quel intervalle la fonction $\tan$ est-elle strictement croissante ?`, type: "qcm", options: [r`$\mathbb{R}$`, r`$[0,\pi]$`, r`$\left]0,\pi\right[$`, r`$\left]-\frac{\pi}{2},\frac{\pi}{2}\right[$`], answer: { type: "qcm", correct: [3] }, difficulty: 3 },
    { title: r`Dérivées et monotonie`, prompt: r`Quelles affirmations sont vraies ?`, type: "multi", options: [r`$(\sin x)'=\cos x$ pour tout réel $x$.`, r`$(\cos x)'=\sin x$ pour tout réel $x$.`, r`$(\tan x)'=1+\tan^2 x$ sur $\left]-\frac{\pi}{2},\frac{\pi}{2}\right[$.`, r`$\tan$ est strictement croissante sur $\left]-\frac{\pi}{2},\frac{\pi}{2}\right[$.`], answer: { type: "multi", correct: [0, 2, 3] }, difficulty: 4 },
    { title: r`Vrai ou faux sur la dérivée de tangente`, prompt: r`La dérivée de $\tan$ en $x=\frac{\pi}{3}$ vaut $4$. Vrai ou faux ? Répondre par vrai ou faux.`, type: "short", answer: { type: "short", accepted: ["vrai"] }, difficulty: 4 },
    { title: r`Domaine de définition de la tangente`, prompt: r`La fonction $\tan$ est-elle définie en $x=\frac{\pi}{2}$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["non"] }, difficulty: 4 },
    { title: r`Étude de la tangente sur un intervalle`, prompt: r`Soit $f(x)=\tan x$ sur $\left]-\frac{\pi}{2},\frac{\pi}{2}\right[$. Quelle affirmation est vraie ?`, type: "qcm", options: [r`$f'(x)=\frac{1}{\cos^2 x}=1+\tan^2 x>0$, donc $f$ est strictement croissante`, r`$f'(x)=-\frac{1}{\cos^2 x}<0$, donc $f$ est strictement décroissante`, r`$f'(x)=\tan^2 x-1$`, r`$f$ est strictement croissante sur $\mathbb{R}$`], answer: { type: "qcm", correct: [0] }, difficulty: 4 },
    { title: r`Dérivée de sinus plus cosinus`, prompt: r`Soit $f(x)=\sin x+\cos x$. Quelle est la valeur de $f'(0)$ ?`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 5 },
    { title: r`Dérivée en pi`, prompt: r`Soit $f(x)=2\sin x-\cos x$. Quelle est la valeur de $f'(\pi)$ ?`, type: "numeric", answer: { type: "numeric", value: -2 }, difficulty: 5 },
    { title: r`Signe de la dérivée de tangente`, prompt: r`Soit $f(x)=\tan x$. La dérivée $f'(x)$ est-elle toujours strictement positive sur $\left]-\frac{\pi}{2},\frac{\pi}{2}\right[$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 6 },
    { title: r`Synthèse sur les dérivées trigonométriques`, prompt: r`Quelles affirmations sont vraies ?`, type: "multi", options: [r`$(\sin x)'=\cos x$ et $(\cos x)'=-\sin x$`, r`$(\tan x)'=\frac{1}{\cos^2 x}=1+\tan^2 x$`, r`$\tan$ est strictement croissante sur chaque intervalle $\left]-\frac{\pi}{2}+k\pi,\frac{\pi}{2}+k\pi\right[$`, r`$\tan$ est strictement croissante sur $\mathbb{R}$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 6 },
  ],
  "tle-derivation-convexite-p7-s1": [
    { title: r`Dérivée de sinus de 2x`, prompt: r`La dérivée de $f(x)=\sin(2x)$ sur $\mathbb{R}$ est :`, type: "qcm", options: [r`$2\cos(2x)$`, r`$\cos(2x)$`, r`$-2\cos(2x)$`, r`$2\sin(2x)$`], answer: { type: "qcm", correct: [0] }, difficulty: 1 },
    { title: r`Dérivée de sinus de 3x en zéro`, prompt: r`Soit $f(x)=\sin(3x)$. Quelle est la valeur de $f'(0)$ ?`, type: "numeric", answer: { type: "numeric", value: 3 }, difficulty: 1 },
    { title: r`Dérivée de cosinus de 2x`, prompt: r`La dérivée de $f(x)=\cos(2x)$ sur $\mathbb{R}$ est :`, type: "qcm", options: [r`$2\sin(2x)$`, r`$-2\sin(2x)$`, r`$-\sin(2x)$`, r`$2\cos(2x)$`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Dérivées composées usuelles`, prompt: r`Quelles dérivées sont correctes ?`, type: "multi", options: [r`$(\sin(2x))'=2\cos(2x)$`, r`$(\cos(2x))'=-2\sin(2x)$`, r`$(\sin^2 x)'=2\sin x\cos x$`, r`$(\cos^2 x)'=2\sin x\cos x$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 1 },
    { title: r`Dérivée de cosinus de 3x en zéro`, prompt: r`Soit $f(x)=\cos(3x)$. Quelle est la valeur de $f'(0)$ ?`, type: "numeric", answer: { type: "numeric", value: 0 }, difficulty: 2 },
    { title: r`Dérivée de sinus de 2x plus pi sur trois`, prompt: r`La dérivée de $f(x)=\sin\left(2x+\frac{\pi}{3}\right)$ sur $\mathbb{R}$ est :`, type: "qcm", options: [r`$\cos\left(2x+\frac{\pi}{3}\right)$`, r`$2\sin\left(2x+\frac{\pi}{3}\right)$`, r`$2\cos\left(2x+\frac{\pi}{3}\right)$`, r`$-2\cos\left(2x+\frac{\pi}{3}\right)$`], answer: { type: "qcm", correct: [2] }, difficulty: 2 },
    { title: r`Dérivées composées et identités`, prompt: r`Quelles affirmations sont vraies ?`, type: "multi", options: [r`$(\cos^2 x)'=-\sin 2x$`, r`$(\sin^3 x)'=3\sin^2 x\cos x$`, r`$(\tan(3x))'=\frac{3}{\cos^2(3x)}$`, r`$(\sin(2x))'=\cos(2x)$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 2 },
    { title: r`Dérivée de sinus carré en pi sur quatre`, prompt: r`Soit $f(x)=\sin^2 x$. Quelle est la valeur de $f'\left(\frac{\pi}{4}\right)$ ?`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 2 },
    { title: r`Dérivée de cosinus de 2x`, prompt: r`La dérivée de $f(x)=\cos(2x)$ est-elle $f'(x)=-2\sin(2x)$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 3 },
    { title: r`Dérivée de sinus de 2x plus pi sur trois en zéro`, prompt: r`Soit $f(x)=\sin\left(2x+\frac{\pi}{3}\right)$. Quelle est la valeur de $f'(0)$ ?`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 3 },
    { title: r`Dérivée de tangente de 3x en zéro`, prompt: r`Soit $f(x)=\tan(3x)$. Quelle est la valeur de $f'(0)$ ?`, type: "numeric", answer: { type: "numeric", value: 3 }, difficulty: 3 },
    { title: r`Dérivée de cosinus carré`, prompt: r`La dérivée de $f(x)=\cos^2 x$ sur $\mathbb{R}$ est :`, type: "qcm", options: [r`$2\cos x$`, r`$\sin 2x$`, r`$-2\sin x$`, r`$-\sin 2x$`], answer: { type: "qcm", correct: [3] }, difficulty: 3 },
    { title: r`Dérivées composées avec 3x`, prompt: r`Quelles affirmations sont vraies ?`, type: "multi", options: [r`$(\sin(3x))'=3\cos(3x)$`, r`$(\cos(3x))'=-3\sin(3x)$`, r`$(\tan(3x))'=3(1+\tan^2(3x))$`, r`$(\sin^3 x)'=3\sin x\cos x$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 4 },
    { title: r`Dérivée de sinus au cube`, prompt: r`La dérivée de $f(x)=\sin^3 x$ est $f'(x)=3\sin^2 x\cos x$. Vrai ou faux ? Répondre par vrai ou faux.`, type: "short", answer: { type: "short", accepted: ["vrai"] }, difficulty: 4 },
    { title: r`Dérivée de cosinus carré en pi sur deux`, prompt: r`La dérivée de $f(x)=\cos^2 x$ s'annule-t-elle en $x=\frac{\pi}{2}$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 4 },
    { title: r`Synthèse sur sinus de 2x plus pi sur trois`, prompt: r`Soit $f(x)=\sin\left(2x+\frac{\pi}{3}\right)$. Quelle affirmation est vraie ?`, type: "qcm", options: [r`$f'(x)=2\cos\left(2x+\frac{\pi}{3}\right)$ et $f'(0)=1$`, r`$f'(x)=\cos\left(2x+\frac{\pi}{3}\right)$ et $f'(0)=\frac12$`, r`$f'(x)=-2\sin\left(2x+\frac{\pi}{3}\right)$ et $f'(0)=-2\sin\frac{\pi}{3}=-\sqrt3$`, r`$f'(x)=2\cos\left(2x+\frac{\pi}{3}\right)$ et $f'(0)=2$`], answer: { type: "qcm", correct: [0] }, difficulty: 4 },
    { title: r`Dérivée de sinus au cube en pi sur trois`, prompt: r`Soit $f(x)=\sin^3 x$. Quelle est la valeur de $f'\left(\frac{\pi}{3}\right)$ ?`, type: "numeric", answer: { type: "numeric", value: 1.125 }, difficulty: 5 },
    { title: r`Dérivée de tangente de 3x en pi sur douze`, prompt: r`Soit $f(x)=\tan(3x)$. Quelle est la valeur de $f'\left(\frac{\pi}{12}\right)$ ?`, type: "numeric", answer: { type: "numeric", value: 6 }, difficulty: 5 },
    { title: r`Dérivée de cosinus carré plus sinus carré`, prompt: r`La dérivée de $f(x)=\cos^2 x+\sin^2 x$ est-elle nulle pour tout réel $x$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 6 },
    { title: r`Synthèse sur les dérivées composées`, prompt: r`Quelles affirmations sont vraies ?`, type: "multi", options: [r`$(\sin(2x+\frac{\pi}{3}))'=2\cos(2x+\frac{\pi}{3})$`, r`$(\cos^2 x)'=-\sin 2x$`, r`$(\tan(3x))'=3(1+\tan^2(3x))$`, r`$(\cos(2x))'=2\sin(2x)$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 6 },
  ],
  "tle-derivation-convexite-p7-s2": [
    { title: r`Dérivée seconde de sinus`, prompt: r`La dérivée seconde de $f(x)=\sin x$ sur $\mathbb{R}$ est :`, type: "qcm", options: [r`$-\sin x$`, r`$\sin x$`, r`$-\cos x$`, r`$\cos x$`], answer: { type: "qcm", correct: [0] }, difficulty: 1 },
    { title: r`Dérivée seconde de sinus en zéro`, prompt: r`Soit $f(x)=\sin x$. Quelle est la valeur de $f''(0)$ ?`, type: "numeric", answer: { type: "numeric", value: 0 }, difficulty: 1 },
    { title: r`Dérivée seconde de cosinus`, prompt: r`La dérivée seconde de $f(x)=\cos x$ sur $\mathbb{R}$ est :`, type: "qcm", options: [r`$\cos x$`, r`$-\cos x$`, r`$-\sin x$`, r`$\sin x$`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Dérivées secondes usuelles`, prompt: r`Quelles affirmations sont vraies ?`, type: "multi", options: [r`$(\sin x)''=-\sin x$`, r`$(\cos x)''=-\cos x$`, r`$(\sin x)''=\cos x$`, r`$(\tan x)''=\frac{2\sin x}{\cos^3 x}$`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 1 },
    { title: r`Dérivée seconde de cosinus en zéro`, prompt: r`Soit $f(x)=\cos x$. Quelle est la valeur de $f''(0)$ ?`, type: "numeric", answer: { type: "numeric", value: -1 }, difficulty: 2 },
    { title: r`Dérivée seconde de tangente`, prompt: r`La dérivée seconde de $f(x)=\tan x$ sur $\left]-\frac{\pi}{2},\frac{\pi}{2}\right[$ est :`, type: "qcm", options: [r`$\frac{1}{\cos^2 x}$`, r`$\frac{2\sin x}{\cos^2 x}$`, r`$\frac{2\sin x}{\cos^3 x}$`, r`$\frac{2\cos x}{\sin^3 x}$`], answer: { type: "qcm", correct: [2] }, difficulty: 2 },
    { title: r`Propriétés de la dérivée seconde de tangente`, prompt: r`Quelles affirmations sont vraies ?`, type: "multi", options: [r`$(\tan x)''=\frac{2\sin x}{\cos^3 x}$`, r`$(\tan x)''=\frac{2\tan x}{\cos^2 x}$`, r`$(\tan x)''$ a le signe de $\sin x$ sur $\left]-\frac{\pi}{2},\frac{\pi}{2}\right[$`, r`$(\tan x)''=\frac{1}{\cos^2 x}$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 2 },
    { title: r`Dérivée seconde de sinus en pi sur deux`, prompt: r`Soit $f(x)=\sin x$. Quelle est la valeur de $f''\left(\frac{\pi}{2}\right)$ ?`, type: "numeric", answer: { type: "numeric", value: -1 }, difficulty: 2 },
    { title: r`Dérivée seconde de cosinus`, prompt: r`La dérivée seconde de $f(x)=\cos x$ est-elle $f''(x)=-\cos x$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 3 },
    { title: r`Dérivée seconde de tangente en zéro`, prompt: r`Soit $f(x)=\tan x$. Quelle est la valeur de $f''(0)$ ?`, type: "numeric", answer: { type: "numeric", value: 0 }, difficulty: 3 },
    { title: r`Dérivée seconde de tangente en pi sur quatre`, prompt: r`Soit $f(x)=\tan x$. Quelle est la valeur de $f''\left(\frac{\pi}{4}\right)$ ?`, type: "numeric", answer: { type: "numeric", value: 4 }, difficulty: 3 },
    { title: r`Dérivée seconde de sinus en pi`, prompt: r`La dérivée seconde de $f(x)=\sin x$ en $x=\pi$ vaut :`, type: "qcm", options: [r`$1$`, r`$\frac12$`, r`$-\frac12$`, r`$0$`], answer: { type: "qcm", correct: [3] }, difficulty: 3 },
    { title: r`Dérivées secondes et signe`, prompt: r`Quelles affirmations sont vraies ?`, type: "multi", options: [r`$(\sin x)''=-\sin x$`, r`$(\cos x)''=-\cos x$`, r`$(\tan x)''=\frac{2\sin x}{\cos^3 x}$`, r`$(\tan x)''$ est toujours positive sur $\left]-\frac{\pi}{2},\frac{\pi}{2}\right[$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 4 },
    { title: r`Signe de la dérivée seconde de tangente`, prompt: r`Sur $\left]-\frac{\pi}{2},0\right[$, la dérivée seconde de $\tan$ est-elle strictement négative ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 4 },
    { title: r`Dérivée seconde de sinus en pi`, prompt: r`La dérivée seconde de $f(x)=\sin x$ s'annule-t-elle en $x=\pi$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 4 },
    { title: r`Synthèse sur la dérivée seconde de tangente`, prompt: r`Soit $f(x)=\tan x$ sur $\left]-\frac{\pi}{2},\frac{\pi}{2}\right[$. Quelle affirmation est vraie ?`, type: "qcm", options: [r`$f''(x)=\frac{2\sin x}{\cos^3 x}$, donc $f''(x)$ a le signe de $\sin x$`, r`$f''(x)=\frac{2\sin x}{\cos^3 x}$, donc $f''(x)$ a le signe de $\cos x$`, r`$f''(x)=\frac{1}{\cos^2 x}$, donc $f''(x)>0$ sur tout l'intervalle`, r`$f''(x)=-\frac{2\sin x}{\cos^3 x}$, donc $f''(x)$ a le signe de $-\sin x$`], answer: { type: "qcm", correct: [0] }, difficulty: 4 },
    { title: r`Dérivée seconde de cosinus en pi sur trois`, prompt: r`Soit $f(x)=\cos x$. Quelle est la valeur de $f''\left(\frac{\pi}{3}\right)$ ?`, type: "numeric", answer: { type: "numeric", value: -0.5 }, difficulty: 5 },
    { title: r`Dérivée seconde de tangente en moins pi sur quatre`, prompt: r`Soit $f(x)=\tan x$. Quelle est la valeur de $f''\left(-\frac{\pi}{4}\right)$ ?`, type: "numeric", answer: { type: "numeric", value: -4 }, difficulty: 5 },
    { title: r`Équation différentielle de sinus`, prompt: r`Pour $f(x)=\sin x$, a-t-on $f''(x)+f(x)=0$ pour tout réel $x$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 6 },
    { title: r`Synthèse sur les dérivées secondes`, prompt: r`Quelles affirmations sont vraies ?`, type: "multi", options: [r`$(\sin x)''=-\sin x$`, r`$(\cos x)''=-\cos x$`, r`$(\tan x)''=\frac{2\tan x}{\cos^2 x}$`, r`$(\tan x)''=\frac{2\cos x}{\sin^3 x}$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 6 },
  ],
  "tle-derivation-convexite-p7-s3": [
    { title: r`Convexité de sinus sur moins pi zéro`, prompt: r`Sur $[-\pi,\pi]$, la fonction $\sin$ est convexe sur :`, type: "qcm", options: [r`$[-\pi,0]$`, r`$[0,\pi]$`, r`$[-\frac{\pi}{2},\frac{\pi}{2}]$`, r`$[0,\frac{\pi}{2}]$`], answer: { type: "qcm", correct: [0] }, difficulty: 1 },
    { title: r`Dérivée seconde de sinus en pi sur deux`, prompt: r`Soit $f(x)=\sin x$. Quelle est la valeur de $f''\left(\frac{\pi}{2}\right)$ ?`, type: "numeric", answer: { type: "numeric", value: -1 }, difficulty: 1 },
    { title: r`Concavité de cosinus`, prompt: r`La fonction $\cos$ est concave sur :`, type: "qcm", options: [r`$[0,\pi]$`, r`$[-\frac{\pi}{2},\frac{\pi}{2}]$`, r`$[\frac{\pi}{2},\frac{3\pi}{2}]$`, r`$[0,2\pi]$`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Convexité et concavité de sinus et cosinus`, prompt: r`Quelles affirmations sont vraies ?`, type: "multi", options: [r`$\sin$ est convexe sur $[-\pi,0]$`, r`$\sin$ est concave sur $[0,\pi]$`, r`$\cos$ est concave sur $[-\frac{\pi}{2},\frac{\pi}{2}]$`, r`$\cos$ est convexe sur $[-\frac{\pi}{2},\frac{\pi}{2}]$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 1 },
    { title: r`Dérivée seconde de cosinus en pi`, prompt: r`Soit $f(x)=\cos x$. Quelle est la valeur de $f''(\pi)$ ?`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 2 },
    { title: r`Convexité de cosinus sur zéro deux pi`, prompt: r`Sur $[0,2\pi]$, la fonction $\cos$ est convexe sur :`, type: "qcm", options: [r`$[0,\frac{\pi}{2}]$`, r`$[\frac{3\pi}{2},2\pi]$`, r`$[\frac{\pi}{2},\frac{3\pi}{2}]$`, r`$[0,\pi]$`], answer: { type: "qcm", correct: [2] }, difficulty: 2 },
    { title: r`Convexité périodique de sinus et cosinus`, prompt: r`Quelles affirmations sont vraies ?`, type: "multi", options: [r`$\sin$ est convexe sur $[-\pi+2k\pi,2k\pi]$ pour tout $k\in\mathbb{Z}$`, r`$\sin$ est concave sur $[2k\pi,\pi+2k\pi]$ pour tout $k\in\mathbb{Z}$`, r`$\cos$ est convexe sur $[\frac{\pi}{2}+2k\pi,\frac{3\pi}{2}+2k\pi]$ pour tout $k\in\mathbb{Z}$`, r`$\cos$ est convexe sur $[-\frac{\pi}{2}+2k\pi,\frac{\pi}{2}+2k\pi]$ pour tout $k\in\mathbb{Z}$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 2 },
    { title: r`Dérivée seconde de sinus en moins pi sur deux`, prompt: r`Soit $f(x)=\sin x$. Quelle est la valeur de $f''\left(-\frac{\pi}{2}\right)$ ?`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 2 },
    { title: r`Convexité de sinus sur zéro pi`, prompt: r`La fonction $\sin$ est-elle convexe sur $[0,\pi]$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["non"] }, difficulty: 3 },
    { title: r`Dérivée seconde de cosinus en pi sur deux`, prompt: r`Soit $f(x)=\cos x$. Quelle est la valeur de $f''\left(\frac{\pi}{2}\right)$ ?`, type: "numeric", answer: { type: "numeric", value: 0 }, difficulty: 3 },
    { title: r`Dérivée seconde de tangente en pi sur quatre`, prompt: r`Soit $f(x)=\tan x$. Quelle est la valeur de $f''\left(\frac{\pi}{4}\right)$ ?`, type: "numeric", answer: { type: "numeric", value: 4 }, difficulty: 3 },
    { title: r`Convexité de la tangente`, prompt: r`La fonction $\tan$ est :`, type: "qcm", options: [r`convexe sur $]-\frac{\pi}{2},0]$ et concave sur $[0,\frac{\pi}{2}[$`, r`concave sur $]-\frac{\pi}{2},\frac{\pi}{2}[$`, r`convexe sur $]-\frac{\pi}{2},\frac{\pi}{2}[$`, r`concave sur $]-\frac{\pi}{2},0]$ et convexe sur $[0,\frac{\pi}{2}[$`], answer: { type: "qcm", correct: [3] }, difficulty: 3 },
    { title: r`Synthèse sur sinus, cosinus et tangente`, prompt: r`Quelles affirmations sont vraies ?`, type: "multi", options: [r`$\sin$ est convexe sur $[-\pi,0]$`, r`$\sin$ est concave sur $[0,\pi]$`, r`$\cos$ est concave sur $[0,\frac{\pi}{2}]$`, r`$\tan$ est convexe sur $]-\frac{\pi}{2},0[$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 4 },
    { title: r`Convexité de tangente sur zéro pi sur deux`, prompt: r`La fonction $\tan$ est-elle convexe sur $[0,\frac{\pi}{2}[$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 4 },
    { title: r`Convexité de cosinus sur pi sur deux trois pi sur deux`, prompt: r`La fonction $\cos$ est-elle convexe sur $[\frac{\pi}{2},\frac{3\pi}{2}]$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 4 },
    { title: r`Synthèse sur la convexité de sinus`, prompt: r`Soit $f(x)=\sin x$ sur $[-\pi,\pi]$. Quelle affirmation est vraie ?`, type: "qcm", options: [r`$f''(x)=-\sin x$, donc $f$ est convexe sur $[-\pi,0]$ et concave sur $[0,\pi]$`, r`$f''(x)=\sin x$, donc $f$ est concave sur $[-\pi,0]$ et convexe sur $[0,\pi]$`, r`$f''(x)=-\sin x$, donc $f$ est concave sur $[-\pi,0]$ et convexe sur $[0,\pi]$`, r`$f''(x)=-\cos x$, donc $f$ est convexe sur $[-\pi,0]$ et concave sur $[0,\pi]$`], answer: { type: "qcm", correct: [0] }, difficulty: 4 },
    { title: r`Dérivée seconde de cosinus en deux pi sur trois`, prompt: r`Soit $f(x)=\cos x$. Quelle est la valeur de $f''\left(\frac{2\pi}{3}\right)$ ?`, type: "numeric", answer: { type: "numeric", value: 0.5 }, difficulty: 5 },
    { title: r`Dérivée seconde de tangente en moins pi sur quatre`, prompt: r`Soit $f(x)=\tan x$. Quelle est la valeur de $f''\left(-\frac{\pi}{4}\right)$ ?`, type: "numeric", answer: { type: "numeric", value: -4 }, difficulty: 5 },
    { title: r`Convexité de sinus sur moins pi zéro`, prompt: r`La fonction $\sin$ est-elle convexe sur $[-\pi,0]$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 6 },
    { title: r`Synthèse sur la convexité trigonométrique`, prompt: r`Quelles affirmations sont vraies ?`, type: "multi", options: [r`$\sin$ est convexe sur $[-\pi,0]$ et concave sur $[0,\pi]$`, r`$\cos$ est concave sur $[0,\frac{\pi}{2}]$, convexe sur $[\frac{\pi}{2},\frac{3\pi}{2}]$ et concave sur $[\frac{3\pi}{2},2\pi]$`, r`$\tan$ est concave sur $]-\frac{\pi}{2},0]$ et convexe sur $[0,\frac{\pi}{2}[$`, r`$\cos$ est convexe sur $[0,\frac{\pi}{2}]$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 6 },
  ],
  "tle-derivation-convexite-p7-s4": [
    { title: r`Point d'inflexion de sinus en zéro`, prompt: r`La courbe de la fonction $\sin$ admet un point d'inflexion en :`, type: "qcm", options: [r`$(0,0)$`, r`$(\frac{\pi}{2},1)$`, r`$(\pi,1)$`, r`$(\frac{\pi}{2},0)$`], answer: { type: "qcm", correct: [0] }, difficulty: 1 },
    { title: r`Ordonnée d'un point d'inflexion de sinus`, prompt: r`Quelle est l'ordonnée du point d'inflexion de la courbe de $\sin$ d'abscisse $\pi$ ?`, type: "numeric", answer: { type: "numeric", value: 0 }, difficulty: 1 },
    { title: r`Point d'inflexion de cosinus`, prompt: r`La courbe de la fonction $\cos$ admet un point d'inflexion en :`, type: "qcm", options: [r`$(0,1)$`, r`$(\frac{\pi}{2},0)$`, r`$(\pi,-1)$`, r`$(\pi,0)$`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Points d'inflexion usuels`, prompt: r`Quelles affirmations sont vraies ?`, type: "multi", options: [r`La courbe de $\sin$ admet un point d'inflexion en $(0,0)$`, r`La courbe de $\cos$ admet un point d'inflexion en $(\frac{\pi}{2},0)$`, r`La courbe de $\tan$ admet un point d'inflexion en $(0,0)$`, r`La courbe de $\sin$ admet un point d'inflexion en $(\frac{\pi}{2},1)$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 1 },
    { title: r`Ordonnée d'un point d'inflexion de cosinus`, prompt: r`Quelle est l'ordonnée du point d'inflexion de la courbe de $\cos$ d'abscisse $\frac{\pi}{2}$ ?`, type: "numeric", answer: { type: "numeric", value: 0 }, difficulty: 2 },
    { title: r`Points d'inflexion de sinus`, prompt: r`Les points d'inflexion de la courbe de $\sin$ sont :`, type: "qcm", options: [r`$(\frac{\pi}{2}+k\pi,0)$, $k\in\mathbb{Z}$`, r`$(k\pi,1)$, $k\in\mathbb{Z}$`, r`$(k\pi,0)$, $k\in\mathbb{Z}$`, r`$(2k\pi,0)$, $k\in\mathbb{Z}$`], answer: { type: "qcm", correct: [2] }, difficulty: 2 },
    { title: r`Points d'inflexion de sinus, cosinus et tangente`, prompt: r`Quelles affirmations sont vraies ?`, type: "multi", options: [r`Les points d'inflexion de la courbe de $\sin$ sont $(k\pi,0)$, $k\in\mathbb{Z}$`, r`Les points d'inflexion de la courbe de $\cos$ sont $(\frac{\pi}{2}+k\pi,0)$, $k\in\mathbb{Z}$`, r`Les points d'inflexion de la courbe de $\tan$ sont $(k\pi,0)$, $k\in\mathbb{Z}$`, r`Les points d'inflexion de la courbe de $\cos$ sont $(k\pi,0)$, $k\in\mathbb{Z}$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 2 },
    { title: r`Ordonnée d'un point d'inflexion de tangente`, prompt: r`Quelle est l'ordonnée du point d'inflexion de la courbe de $\tan$ d'abscisse $0$ ?`, type: "numeric", answer: { type: "numeric", value: 0 }, difficulty: 2 },
    { title: r`Point d'inflexion de sinus en pi`, prompt: r`La courbe de $\sin$ admet-elle un point d'inflexion en $(\pi,0)$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 3 },
    { title: r`Nombre de points d'inflexion de sinus`, prompt: r`Combien de points d'inflexion la courbe de $\sin$ admet-elle sur $[0,2\pi]$ ?`, type: "numeric", answer: { type: "numeric", value: 3 }, difficulty: 3 },
    { title: r`Nombre de points d'inflexion de cosinus`, prompt: r`Combien de points d'inflexion la courbe de $\cos$ admet-elle sur $[0,2\pi]$ ?`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 3 },
    { title: r`Tangente à la courbe de tangente`, prompt: r`La tangente à la courbe de $\tan$ au point d'abscisse $k\pi$ a pour équation :`, type: "qcm", options: [r`$y=-x+k\pi$`, r`$y=x+k\pi$`, r`$y=-x-k\pi$`, r`$y=x-k\pi$`], answer: { type: "qcm", correct: [3] }, difficulty: 3 },
    { title: r`Changement de signe et points d'inflexion`, prompt: r`Quelles affirmations sont vraies ?`, type: "multi", options: [r`La dérivée seconde de $\sin$ est $-\sin x$, qui change de signe en $k\pi$`, r`La dérivée seconde de $\cos$ est $-\cos x$, qui change de signe en $\frac{\pi}{2}+k\pi$`, r`La courbe de $\tan$ admet un point d'inflexion en $(k\pi,0)$`, r`La courbe de $\sin$ admet un point d'inflexion en $(\frac{\pi}{2},1)$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 4 },
    { title: r`Point d'inflexion de cosinus en zéro`, prompt: r`La courbe de $\cos$ admet-elle un point d'inflexion en $(0,1)$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["non"] }, difficulty: 4 },
    { title: r`Point d'inflexion de tangente en pi`, prompt: r`La courbe de $\tan$ admet-elle un point d'inflexion en $(\pi,0)$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 4 },
    { title: r`Synthèse sur les points d'inflexion de sinus`, prompt: r`Soit $f(x)=\sin x$. Quelle affirmation est vraie ?`, type: "qcm", options: [r`$f''(x)=-\sin x$ change de signe en $k\pi$, donc les points d'inflexion sont $(k\pi,0)$`, r`$f''(x)=\sin x$ change de signe en $k\pi$, donc les points d'inflexion sont $(k\pi,0)$`, r`$f''(x)=-\sin x$ ne change pas de signe, donc il n'y a pas de point d'inflexion`, r`$f''(x)=-\cos x$ change de signe en $\frac{\pi}{2}+k\pi$, donc les points d'inflexion sont $(\frac{\pi}{2}+k\pi,0)$`], answer: { type: "qcm", correct: [0] }, difficulty: 4 },
    { title: r`Nombre de points d'inflexion de tangente`, prompt: r`Combien de points d'inflexion la courbe de $\tan$ admet-elle sur $[-\pi,\pi]$ ?`, type: "numeric", answer: { type: "numeric", value: 3 }, difficulty: 5 },
    { title: r`Pente de la tangente en un point d'inflexion de tangente`, prompt: r`Quelle est la pente de la tangente à la courbe de $\tan$ en $x=0$ ?`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 5 },
    { title: r`Point d'inflexion de sinus en pi sur deux`, prompt: r`La courbe de $\sin$ admet-elle un point d'inflexion en $(\frac{\pi}{2},1)$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["non"] }, difficulty: 6 },
    { title: r`Synthèse sur les points d'inflexion`, prompt: r`Quelles affirmations sont vraies ?`, type: "multi", options: [r`La courbe de $\sin$ admet des points d'inflexion en $(k\pi,0)$`, r`La courbe de $\cos$ admet des points d'inflexion en $(\frac{\pi}{2}+k\pi,0)$`, r`La tangente à la courbe de $\tan$ en $(k\pi,0)$ a pour équation $y=x-k\pi$`, r`La courbe de $\tan$ n'admet aucun point d'inflexion`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 6 },
  ],
  "tle-derivation-convexite-p7-s5": [
    { title: r`Inégalité sinus et x`, prompt: r`Pour tout $x\ge0$, on a :`, type: "qcm", options: [r`$\sin x\le x$`, r`$\sin x\ge x$`, r`$\cos x\le1-\frac{x^2}{2}$`, r`$\cos x\ge1+\frac{x^2}{2}$`], answer: { type: "qcm", correct: [0] }, difficulty: 1 },
    { title: r`Valeur de cosinus en zéro`, prompt: r`Quelle est la valeur de $\cos 0$ ?`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 1 },
    { title: r`Inégalité cosinus et parabole`, prompt: r`Pour tout réel $x$, on a :`, type: "qcm", options: [r`$\cos x\le1-\frac{x^2}{2}$`, r`$\cos x\ge1-\frac{x^2}{2}$`, r`$\cos x\ge1+\frac{x^2}{2}$`, r`$\cos x\ge1$`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Inégalités trigonométriques pour x positif`, prompt: r`Quelles inégalités sont vraies pour tout $x\ge0$ ?`, type: "multi", options: [r`$\sin x\le x$`, r`$\cos x\ge1-\frac{x^2}{2}$`, r`$\sin x\ge x-\frac{x^3}{6}$`, r`$\sin x\ge x$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 1 },
    { title: r`Valeur de sinus en zéro`, prompt: r`Quelle est la valeur de $\sin 0$ ?`, type: "numeric", answer: { type: "numeric", value: 0 }, difficulty: 2 },
    { title: r`Encadrement de sinus par x et tangente`, prompt: r`Pour tout $x\in[0,\frac{\pi}{2}[$, on a :`, type: "qcm", options: [r`$\tan x\le x$`, r`$\sin x\ge x$`, r`$\sin x\le x\le\tan x$`, r`$\tan x\le\sin x$`], answer: { type: "qcm", correct: [2] }, difficulty: 2 },
    { title: r`Inégalités trigonométriques classiques`, prompt: r`Quelles affirmations sont vraies ?`, type: "multi", options: [r`Pour tout $x\ge0$, $\sin x\le x$`, r`Pour tout réel $x$, $\cos x\ge1-\frac{x^2}{2}$`, r`Pour tout $x\ge0$, $\sin x\ge x-\frac{x^3}{6}$`, r`Pour tout $x\le0$, $\sin x\le x$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 2 },
    { title: r`Égalité en zéro pour sinus moins x plus x cube sur six`, prompt: r`Pour $x=0$, quelle est la valeur de $\sin x-x+\frac{x^3}{6}$ ?`, type: "numeric", answer: { type: "numeric", value: 0 }, difficulty: 2 },
    { title: r`Inégalité sinus et x pour x négatif`, prompt: r`L'inégalité $\sin x\le x$ est-elle vraie pour tout $x\le0$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["non"] }, difficulty: 3 },
    { title: r`Valeur de tangente en zéro`, prompt: r`Quelle est la valeur de $\tan 0$ ?`, type: "numeric", answer: { type: "numeric", value: 0 }, difficulty: 3 },
    { title: r`Valeur de sinus en pi sur deux`, prompt: r`Quelle est la valeur de $\sin\frac{\pi}{2}$ ?`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 3 },
    { title: r`Cas d'égalité dans sinus inférieur ou égal à x`, prompt: r`Pour $x\ge0$, l'égalité $\sin x=x$ a lieu si et seulement si :`, type: "qcm", options: [r`$x=\pi$`, r`$x=\frac{\pi}{2}$`, r`$x=1$`, r`$x=0$`], answer: { type: "qcm", correct: [3] }, difficulty: 3 },
    { title: r`Encadrements trigonométriques`, prompt: r`Quelles affirmations sont vraies ?`, type: "multi", options: [r`Pour $x\in[0,\frac{\pi}{2}[$, $\sin x\le x\le\tan x$`, r`Pour $x\in]0,\frac{\pi}{2}[$, $\cos x\le\frac{\sin x}{x}\le1$`, r`Pour tout $x\ge0$, $\sin x\le x$`, r`Pour tout réel $x$, $\cos x\le1-\frac{x^2}{2}$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 4 },
    { title: r`Inégalité cosinus et parabole pour tout réel`, prompt: r`L'inégalité $\cos x\ge1-\frac{x^2}{2}$ est-elle vraie pour tout réel $x$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 4 },
    { title: r`Inégalité sinus et x moins x cube sur six`, prompt: r`L'inégalité $\sin x\ge x-\frac{x^3}{6}$ est-elle vraie pour tout $x\ge0$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 4 },
    { title: r`Étude de x moins sinus`, prompt: r`Soit $f(x)=x-\sin x$ sur $[0,\pi]$. Quelle affirmation est vraie ?`, type: "qcm", options: [r`$f'(x)=1-\cos x\ge0$ et $f(0)=0$, donc $x-\sin x\ge0$ sur $[0,\pi]$`, r`$f'(x)=1+\cos x\ge0$ et $f(0)=0$, donc $x-\sin x\ge0$ sur $[0,\pi]$`, r`$f'(x)=1-\cos x\le0$ et $f(0)=0$, donc $x-\sin x\le0$ sur $[0,\pi]$`, r`$f'(x)=\sin x-1\ge0$ et $f(0)=0$, donc $x-\sin x\ge0$ sur $[0,\pi]$`], answer: { type: "qcm", correct: [0] }, difficulty: 4 },
    { title: r`Valeur de cosinus en pi`, prompt: r`Quelle est la valeur de $\cos\pi$ ?`, type: "numeric", answer: { type: "numeric", value: -1 }, difficulty: 5 },
    { title: r`Valeur de sinus en pi sur six`, prompt: r`Quelle est la valeur de $\sin\frac{\pi}{6}$ ?`, type: "numeric", answer: { type: "numeric", value: 0.5 }, difficulty: 5 },
    { title: r`Inégalité sinus et x en moins pi sur deux`, prompt: r`L'inégalité $\sin x\le x$ est-elle vraie pour $x=-\frac{\pi}{2}$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["non"] }, difficulty: 6 },
    { title: r`Synthèse sur les inégalités trigonométriques`, prompt: r`Quelles affirmations sont vraies ?`, type: "multi", options: [r`Pour tout $x\ge0$, $\sin x\le x$, avec égalité si et seulement si $x=0$`, r`Pour tout réel $x$, $\cos x\ge1-\frac{x^2}{2}$, avec égalité si et seulement si $x=0$`, r`Pour tout $x\in[0,\frac{\pi}{2}[$, $\sin x\le x\le\tan x$`, r`Pour tout $x\le0$, $\sin x\le x$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 6 },
  ],
  "1re-trigonometrie-p4-s0": [
    { title: r`Solutions générales de $\cos x=\frac{1}{2}$`, prompt: r`On pose $\alpha=\frac{\pi}{3}$, de sorte que $\cos\alpha=\frac{1}{2}$. Quelle est l'ensemble des solutions de l'équation $\cos x=\frac{1}{2}$ sur $\mathbb{R}$ ?`, type: "qcm", options: [r`$x=\frac{\pi}{3}+2k\pi$ ou $x=-\frac{\pi}{3}+2k\pi$, $k\in\mathbb{Z}$`, r`$x=\frac{\pi}{3}+k\pi$ ou $x=-\frac{\pi}{3}+k\pi$, $k\in\mathbb{Z}$`, r`$x=\frac{\pi}{3}+2k\pi$ ou $x=\pi-\frac{\pi}{3}+2k\pi$, $k\in\mathbb{Z}$`, r`$x=-\frac{\pi}{3}+2k\pi$ seulement, $k\in\mathbb{Z}$`], answer: { type: "qcm", correct: [0] }, difficulty: 1 },
    { title: r`Nombre de solutions de $\cos x=\frac{1}{2}$ sur $[0\,;2\pi]$`, prompt: r`Combien de solutions l'équation $\cos x=\frac{1}{2}$ possède-t-elle dans l'intervalle $[0\,;2\pi]$ ?`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 1 },
    { title: r`Équation $\sin x=-\frac{3}{2}$`, prompt: r`L'équation $\sin x=-\frac{3}{2}$ admet-elle au moins une solution réelle ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["non"] }, difficulty: 1 },
    { title: r`Équations ayant au moins une solution`, prompt: r`Parmi les équations suivantes, lesquelles possèdent au moins une solution dans $\mathbb{R}$ ?`, type: "multi", options: [r`$\cos x=\frac{\sqrt{2}}{2}$`, r`$\sin x=1{,}2$`, r`$\cos x=-1$`, r`$\sin x=-\frac{3}{4}$`], answer: { type: "multi", correct: [0, 2, 3] }, difficulty: 1 },
    { title: r`Forme des solutions de $\sin x=b$`, prompt: r`Soit $b\in[-1\,;1]$ et $\beta$ un réel tel que $\sin\beta=b$. Quelle est la forme générale des solutions de l'équation $\sin x=b$ ?`, type: "qcm", options: [r`$x=\beta+2k\pi$ ou $x=-\beta+2k\pi$, $k\in\mathbb{Z}$`, r`$x=\beta+2k\pi$ ou $x=\pi-\beta+2k\pi$, $k\in\mathbb{Z}$`, r`$x=\beta+k\pi$ ou $x=\pi-\beta+k\pi$, $k\in\mathbb{Z}$`, r`$x=\beta+2k\pi$ seulement, $k\in\mathbb{Z}$`], answer: { type: "qcm", correct: [1] }, difficulty: 2 },
    { title: r`Solutions de $\sin x=\frac{\sqrt{3}}{2}$ sur $[0\,;\pi]$`, prompt: r`Combien de solutions l'équation $\sin x=\frac{\sqrt{3}}{2}$ possède-t-elle dans l'intervalle $[0\,;\pi]$ ?`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 2 },
    { title: r`Solutions de $\sin x=\frac{1}{2}$ sur $[0\,;\frac{\pi}{2}]$`, prompt: r`Combien de solutions l'équation $\sin x=\frac{1}{2}$ possède-t-elle dans l'intervalle $[0\,;\frac{\pi}{2}]$ ?`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 2 },
    { title: r`Vérifier qu'une valeur est solution`, prompt: r`L'équation $\cos x=\frac{\sqrt{3}}{2}$ admet-elle $x=\frac{\pi}{6}$ pour solution ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 2 },
    { title: r`Interprétation géométrique de $\cos x=a$`, prompt: r`Soit $a\in[-1\,;1]$. Quelles affirmations sont vraies à propos de l'équation $\cos x=a$ ?`, type: "multi", options: [r`La droite d'équation $X=a$ coupe le cercle trigonométrique en deux points symétriques par rapport à l'axe des abscisses.`, r`Si $\cos\alpha=a$, les solutions sont $x=\alpha+2k\pi$ ou $x=-\alpha+2k\pi$, $k\in\mathbb{Z}$.`, r`La droite d'équation $X=a$ coupe le cercle trigonométrique en deux points symétriques par rapport à l'axe des ordonnées.`, r`L'équation $\cos x=-1$ possède des solutions réelles.`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 3 },
    { title: r`Symétrie pour l'équation $\sin x=b$`, prompt: r`La droite d'équation $Y=b$, avec $b\in[-1\,;1]$, coupe le cercle trigonométrique en deux points symétriques par rapport à :`, type: "qcm", options: [r`l'axe des abscisses`, r`la droite d'équation $y=x$`, r`l'axe des ordonnées`, r`l'origine du repère`], answer: { type: "qcm", correct: [2] }, difficulty: 3 },
    { title: r`Solutions de $\sin x=\frac{1}{2}$ sur $[0\,;3\pi]$`, prompt: r`Combien de solutions l'équation $\sin x=\frac{1}{2}$ possède-t-elle dans l'intervalle $[0\,;3\pi]$ ?`, type: "numeric", answer: { type: "numeric", value: 4 }, difficulty: 3 },
    { title: r`Ensemble des solutions de $\cos x=\frac{\sqrt{2}}{2}$`, prompt: r`Quel est l'ensemble des solutions dans $\mathbb{R}$ de l'équation $\cos x=\frac{\sqrt{2}}{2}$ ?`, type: "qcm", options: [r`$x=\frac{\pi}{4}+2k\pi$ ou $x=\frac{3\pi}{4}+2k\pi$, $k\in\mathbb{Z}$`, r`$x=\frac{\pi}{4}+k\pi$, $k\in\mathbb{Z}$`, r`$x=-\frac{\pi}{4}+k\pi$, $k\in\mathbb{Z}$`, r`$x=\frac{\pi}{4}+2k\pi$ ou $x=-\frac{\pi}{4}+2k\pi$, $k\in\mathbb{Z}$`], answer: { type: "qcm", correct: [3] }, difficulty: 3 },
    { title: r`Deuxième solution de $\sin x=\frac{\sqrt{2}}{2}$`, prompt: r`Les solutions de $\sin x=\frac{\sqrt{2}}{2}$ dans $[0\,;2\pi]$ sont $x=\frac{\pi}{4}$ et $x=\frac{k\pi}{4}$ avec $k$ entier. Que vaut $k$ ?`, type: "numeric", answer: { type: "numeric", value: 3 }, difficulty: 4 },
    { title: r`Somme des deux solutions de $\sin x=\frac{\sqrt{2}}{2}$`, prompt: r`Les solutions de $\sin x=\frac{\sqrt{2}}{2}$ dans $[0\,;2\pi]$ sont $\frac{\pi}{4}$ et $\frac{3\pi}{4}$. Leur somme est-elle égale à $\pi$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 4 },
    { title: r`Familles de solutions de $\sin x=\frac{1}{2}$`, prompt: r`Quelles écritures donnent des solutions de l'équation $\sin x=\frac{1}{2}$ pour tout $k\in\mathbb{Z}$ ?`, type: "multi", options: [r`$x=\frac{\pi}{6}+2k\pi$`, r`$x=\frac{5\pi}{6}+2k\pi$`, r`$x=-\frac{\pi}{6}+2k\pi$`, r`$x=\frac{\pi}{6}+k\pi$`], answer: { type: "multi", correct: [0, 1] }, difficulty: 4 },
    { title: r`Solutions de $\cos x=\frac{\sqrt{3}}{2}$ sur $[0\,;4\pi]$`, prompt: r`Combien de solutions l'équation $\cos x=\frac{\sqrt{3}}{2}$ possède-t-elle dans l'intervalle $[0\,;4\pi]$ ?`, type: "numeric", answer: { type: "numeric", value: 4 }, difficulty: 4 },
    { title: r`Plus petite solution positive de $\sin x=-\frac{1}{2}$`, prompt: r`La plus petite solution strictement positive de l'équation $\sin x=-\frac{1}{2}$ s'écrit $x=\frac{k\pi}{6}$ avec $k$ entier. Que vaut $k$ ?`, type: "numeric", answer: { type: "numeric", value: 7 }, difficulty: 5 },
    { title: r`Symétrie des points d'abscisse $-\frac{\sqrt{3}}{2}$`, prompt: r`Les deux points du cercle trigonométrique d'abscisse $-\frac{\sqrt{3}}{2}$ sont symétriques par rapport à l'axe des ... Répondre par abscisses ou ordonnées.`, type: "short", answer: { type: "short", accepted: ["abscisses"] }, difficulty: 5 },
    { title: r`Théorème pour l'équation $\sin x=b$`, prompt: r`Soit $b\in[-1\,;1]$ et $\beta$ un réel tel que $\sin\beta=b$. Quelles affirmations sont vraies ?`, type: "multi", options: [r`Les points du cercle d'ordonnée $b$ sont symétriques par rapport à l'axe des ordonnées.`, r`Les solutions sont $x=\beta+2k\pi$ ou $x=\pi-\beta+2k\pi$, $k\in\mathbb{Z}$.`, r`Pour $b=2$, l'équation admet deux solutions par période.`, r`Si $\beta$ est solution, alors $\pi-\beta$ est aussi solution.`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 6 },
    { title: r`Solutions de $\sin x=\frac{\sqrt{2}}{2}$ sur $[0\,;5\pi]$`, prompt: r`Combien de solutions l'équation $\sin x=\frac{\sqrt{2}}{2}$ possède-t-elle dans l'intervalle $[0\,;5\pi]$ ?`, type: "numeric", answer: { type: "numeric", value: 6 }, difficulty: 6 },
  ],
  "1re-trigonometrie-p4-s1": [
    { title: r`Équation $\sin x=0$`, prompt: r`Sur $\mathbb{R}$, l'équation $\sin x=0$ équivaut à :`, type: "qcm", options: [r`$x=k\pi$, $k\in\mathbb{Z}$`, r`$x=2k\pi$, $k\in\mathbb{Z}$`, r`$x=\frac{\pi}{2}+k\pi$, $k\in\mathbb{Z}$`, r`$x=\pi+2k\pi$, $k\in\mathbb{Z}$`], answer: { type: "qcm", correct: [0] }, difficulty: 1 },
    { title: r`Solutions de $\sin x=1$ sur $[0\,;2\pi]$`, prompt: r`Combien de solutions l'équation $\sin x=1$ possède-t-elle dans l'intervalle $[0\,;2\pi]$ ?`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 1 },
    { title: r`Solution de $\cos x=0$ pour $k=0$`, prompt: r`L'équation $\cos x=0$ a pour solutions $x=\frac{\pi}{2}+k\pi$, $k\in\mathbb{Z}$. Pour $k=0$, quelle solution obtient-on ? Répondre sous la forme pi/2.`, type: "short", answer: { type: "short", accepted: ["pi/2"] }, difficulty: 1 },
    { title: r`Cas particuliers du cosinus et du sinus`, prompt: r`Quelles équivalences sont vraies pour tout réel $x$ ?`, type: "multi", options: [r`$\cos x=1 \iff x=2k\pi$, $k\in\mathbb{Z}$`, r`$\cos x=-1 \iff x=\pi+2k\pi$, $k\in\mathbb{Z}$`, r`$\sin x=1 \iff x=\frac{\pi}{2}+k\pi$, $k\in\mathbb{Z}$`, r`$\sin x=0 \iff x=k\pi$, $k\in\mathbb{Z}$`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 1 },
    { title: r`Équation $\cos x=0$`, prompt: r`Sur $\mathbb{R}$, l'équation $\cos x=0$ équivaut à :`, type: "qcm", options: [r`$x=\frac{\pi}{2}+2k\pi$, $k\in\mathbb{Z}$`, r`$x=k\pi$, $k\in\mathbb{Z}$`, r`$x=\pi+2k\pi$, $k\in\mathbb{Z}$`, r`$x=\frac{\pi}{2}+k\pi$, $k\in\mathbb{Z}$`], answer: { type: "qcm", correct: [3] }, difficulty: 2 },
    { title: r`Solutions de $2\sin x-1=0$ sur $[0\,;4\pi]$`, prompt: r`Combien de solutions l'équation $2\sin x-1=0$ possède-t-elle dans l'intervalle $[0\,;4\pi]$ ?`, type: "numeric", answer: { type: "numeric", value: 4 }, difficulty: 2 },
    { title: r`Plus petite solution positive de $\sin x=-\frac{\sqrt{2}}{2}$`, prompt: r`La plus petite solution strictement positive de l'équation $\sin x=-\frac{\sqrt{2}}{2}$ s'écrit $x=\frac{k\pi}{4}$ avec $k$ entier. Que vaut $k$ ?`, type: "numeric", answer: { type: "numeric", value: 5 }, difficulty: 2 },
    { title: r`Équation $\sin x=1{,}5$`, prompt: r`L'équation $\sin x=1{,}5$ admet-elle une solution dans $\mathbb{R}$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["non"] }, difficulty: 2 },
    { title: r`Cas particuliers du sinus`, prompt: r`Quelles équivalences sont vraies pour tout réel $x$ ?`, type: "multi", options: [r`$\sin x=-1 \iff x=-\frac{\pi}{2}+2k\pi$, $k\in\mathbb{Z}$`, r`$\sin x=1 \iff x=\frac{\pi}{2}+2k\pi$, $k\in\mathbb{Z}$`, r`$\sin x=0 \iff x=2k\pi$, $k\in\mathbb{Z}$`, r`$\sin x=-1 \iff x=-\frac{\pi}{2}+k\pi$, $k\in\mathbb{Z}$`], answer: { type: "multi", correct: [0, 1] }, difficulty: 3 },
    { title: r`Équivalence $\cos x=\sin y$`, prompt: r`Parmi les congruences suivantes, laquelle définit une famille de solutions de l'équation $\cos x=\sin y$ pour tous réels $x$ et $y$ ?`, type: "qcm", options: [r`$x \equiv \frac{\pi}{2}+y \pmod{2\pi}$`, r`$x \equiv \pi-y \pmod{2\pi}$`, r`$x \equiv \frac{\pi}{2}-y \pmod{2\pi}$`, r`$x \equiv -y \pmod{2\pi}$`], answer: { type: "qcm", correct: [2] }, difficulty: 3 },
    { title: r`Solutions de $\sin x=1$ sur $[0\,;3\pi]$`, prompt: r`Combien de solutions l'équation $\sin x=1$ possède-t-elle dans l'intervalle $[0\,;3\pi]$ ?`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 3 },
    { title: r`Équation $2\cos x+\sqrt{2}=0$`, prompt: r`Quelles sont les solutions sur $\mathbb{R}$ de l'équation $2\cos x+\sqrt{2}=0$ ?`, type: "qcm", options: [r`$x=\frac{3\pi}{4}+2k\pi$ ou $x=\pi-\frac{3\pi}{4}+2k\pi$, $k\in\mathbb{Z}$`, r`$x=\frac{3\pi}{4}+2k\pi$ ou $x=-\frac{3\pi}{4}+2k\pi$, $k\in\mathbb{Z}$`, r`$x=\frac{3\pi}{4}+k\pi$ ou $x=-\frac{3\pi}{4}+k\pi$, $k\in\mathbb{Z}$`, r`$x=\frac{\pi}{4}+2k\pi$ ou $x=-\frac{\pi}{4}+2k\pi$, $k\in\mathbb{Z}$`], answer: { type: "qcm", correct: [1] }, difficulty: 3 },
    { title: r`Solutions de $\cos x=-1$ sur $[0\,;6\pi]$`, prompt: r`Combien de solutions l'équation $\cos x=-1$ possède-t-elle dans l'intervalle $[0\,;6\pi]$ ?`, type: "numeric", answer: { type: "numeric", value: 3 }, difficulty: 4 },
    { title: r`Vérifier une solution de $\sin x=-1$`, prompt: r`On sait que $x=-\frac{\pi}{2}$ est solution de $\sin x=-1$. Le réel $x=\frac{3\pi}{2}$ est-il aussi solution ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 4 },
    { title: r`Pièges sur les cas particuliers et $\cos x=\sin y$`, prompt: r`Quelles affirmations sont vraies ?`, type: "multi", options: [r`Si $x \equiv \frac{\pi}{2}-y \pmod{2\pi}$, alors $\cos x=\sin y$.`, r`Si $x \equiv \frac{\pi}{2}+y \pmod{2\pi}$, alors $\cos x=\sin y$.`, r`Les solutions de $\cos x=\frac{\sqrt{3}}{2}$ sont $x=\frac{\pi}{6}+k\pi$, $k\in\mathbb{Z}$.`, r`Les solutions de $\sin x=\frac{1}{2}$ sont $x=\frac{\pi}{6}+2k\pi$ ou $x=\frac{5\pi}{6}+2k\pi$, $k\in\mathbb{Z}$.`], answer: { type: "multi", correct: [0, 3] }, difficulty: 4 },
    { title: r`Solutions de $\cos x=0$ sur $[0\,;5\pi]$`, prompt: r`Combien de solutions l'équation $\cos x=0$ possède-t-elle dans l'intervalle $[0\,;5\pi]$ ?`, type: "numeric", answer: { type: "numeric", value: 5 }, difficulty: 4 },
    { title: r`Plus petite solution de $\cos x=\sin\frac{\pi}{5}$`, prompt: r`La plus petite solution strictement positive de l'équation $\cos x=\sin\frac{\pi}{5}$ s'écrit $x=\frac{k\pi}{10}$ avec $k$ entier. Que vaut $k$ ?`, type: "numeric", answer: { type: "numeric", value: 3 }, difficulty: 5 },
    { title: r`Vérifier une solution de $\cos x=\sin\frac{\pi}{4}$`, prompt: r`L'équation $\cos x=\sin\frac{\pi}{4}$ admet-elle $x=\frac{\pi}{4}$ comme solution ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 5 },
    { title: r`Bilan sur les cas particuliers et $\cos x=\sin y$`, prompt: r`Quelles affirmations sont vraies ?`, type: "multi", options: [r`$\cos x=-1 \iff x=\pi+2k\pi$, $k\in\mathbb{Z}$`, r`$\sin x=-1 \iff x=-\frac{\pi}{2}+2k\pi$, $k\in\mathbb{Z}$`, r`L'écriture $x=\frac{\pi}{2}-y+2k\pi$, $k\in\mathbb{Z}$, donne des solutions de l'équation $\cos x=\sin y$.`, r`L'équation $\cos x=\frac{3}{2}$ possède deux solutions dans $[0\,;2\pi]$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 6 },
    { title: r`Solutions de $\sin x=-\frac{\sqrt{3}}{2}$ sur $[-2\pi\,;2\pi]$`, prompt: r`Combien de solutions l'équation $\sin x=-\frac{\sqrt{3}}{2}$ possède-t-elle dans l'intervalle $[-2\pi\,;2\pi]$ ?`, type: "numeric", answer: { type: "numeric", value: 4 }, difficulty: 6 },
  ],
  "tle-trigonometrie-inequations-s0": [
    { title: r`Coordonnées d'un point du cercle trigonométrique`, prompt: r`Sur le cercle trigonométrique, le point $M(x)$ associé au réel $x$ a pour coordonnées :`, type: "qcm", options: [r`$(\sin x\,;\,\cos x)$`, r`$(\cos x\,;\,\sin x)$`, r`$(\cos x\,;\,-\sin x)$`, r`$(\tan x\,;\,\sin x)$`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Cosinus de pi sur 3`, prompt: r`Calculer $\cos\left(\dfrac{\pi}{3}\right)$.`, type: "numeric", answer: { type: "numeric", value: 0.5 }, difficulty: 1 },
    { title: r`Ordonnée du point M de pi sur 6`, prompt: r`Sur le cercle trigonométrique, quelle est l'ordonnée du point $M\left(\dfrac{\pi}{6}\right)$ ?`, type: "short", answer: { type: "short", accepted: ["1/2"] }, difficulty: 1 },
    { title: r`Cosinus de l'opposé`, prompt: r`Pour tout réel $x$, exprimer $\cos(-x)$ en fonction de $\cos x$.`, type: "expression", answer: { type: "expression", expected: "cos(x)", variable: "x" }, difficulty: 1 },
    { title: r`Points du cercle d'abscisse moins racine de 3 sur 2`, prompt: r`Les points du cercle trigonométrique dont l'abscisse vaut $-\dfrac{\sqrt3}{2}$ correspondent aux angles :`, type: "qcm", options: [r`$\dfrac{\pi}{6}$ et $-\dfrac{\pi}{6}$`, r`$\dfrac{2\pi}{3}$ et $-\dfrac{2\pi}{3}$`, r`$\dfrac{5\pi}{6}$ et $-\dfrac{5\pi}{6}$`, r`$\dfrac{\pi}{3}$ et $-\dfrac{\pi}{3}$`], answer: { type: "qcm", correct: [2] }, difficulty: 2 },
    { title: r`Ordonnée d'un point d'abscisse moins 1 sur 2`, prompt: r`Sur le cercle trigonométrique, le point d'abscisse $-\dfrac{1}{2}$ situé dans le demi-plan supérieur ($y\ge0$) a pour ordonnée $y$. Calculer $y$, arrondi à $10^{-3}$ près.`, type: "numeric", answer: { type: "numeric", value: 0.866, tolerance: 0.001 }, difficulty: 2 },
    { title: r`Valeurs remarquables sur le cercle`, prompt: r`Quelles égalités sont vraies ?`, type: "multi", options: [r`$\cos\left(\dfrac{2\pi}{3}\right)=-\dfrac{1}{2}$`, r`$\sin\left(\dfrac{3\pi}{4}\right)=-\dfrac{\sqrt2}{2}$`, r`$\cos\left(\dfrac{5\pi}{6}\right)=-\dfrac{\sqrt3}{2}$`, r`$\sin\left(\dfrac{5\pi}{6}\right)=\dfrac{\sqrt3}{2}$`], answer: { type: "multi", correct: [0, 2] }, difficulty: 2 },
    { title: r`Nombre de zéros du cosinus sur moins pi pi`, prompt: r`Combien de solutions l'équation $\cos x=0$ admet-elle dans $]-\pi\,;\,\pi]$ ?`, type: "short", answer: { type: "short", accepted: ["2"] }, difficulty: 2 },
    { title: r`Lecture de cos x supérieur ou égal à 1 sur 2 sur la courbe`, prompt: r`Sur la courbe de la fonction $\cos$ tracée sur $[-\pi\,;\,\pi]$, les abscisses des points situés au-dessus ou sur la droite d'équation $y=\dfrac{1}{2}$ forment :`, type: "qcm", options: [r`$\left[-\dfrac{\pi}{3}\,;\,\dfrac{\pi}{3}\right]$`, r`$\left[\dfrac{\pi}{3}\,;\,\dfrac{5\pi}{3}\right]$`, r`$\left[-\pi\,;\,-\dfrac{\pi}{3}\right]\cup\left[\dfrac{\pi}{3}\,;\,\pi\right]$`, r`$\left[-\dfrac{\pi}{6}\,;\,\dfrac{\pi}{6}\right]$`], answer: { type: "qcm", correct: [0] }, difficulty: 3 },
    { title: r`Longueur de l'arc solution de sin x inférieur ou égal à moins 1 sur 2`, prompt: r`Sur $[-\pi\,;\,\pi]$, l'ensemble des solutions de $\sin x\le-\dfrac{1}{2}$ est un intervalle fermé. Calculer sa longueur, arrondie à $10^{-3}$ près.`, type: "numeric", answer: { type: "numeric", value: 2.094, tolerance: 0.001 }, difficulty: 3 },
    { title: r`Lecture sur le cercle et sur les courbes`, prompt: r`Quelles affirmations sont vraies ?`, type: "multi", options: [r`Sur le cercle trigonométrique, $\cos x\le a$ signifie que $M(x)$ est situé à gauche ou sur la droite d'équation $X=a$.`, r`Sur la courbe $y=\sin x$, l'inéquation $\sin x\le a$ correspond à la partie de la courbe située en dessous ou sur la droite d'équation $y=a$.`, r`Le point $M(x)$ a pour abscisse $\sin x$.`, r`L'inéquation $\cos x\le a$ équivaut toujours à $x\le\alpha$ où $\cos\alpha=a$.`], answer: { type: "multi", correct: [0, 1] }, difficulty: 3 },
    { title: r`Abscisse du point M de pi moins x`, prompt: r`Pour tout réel $x$, exprimer l'abscisse du point $M(\pi-x)$ du cercle trigonométrique en fonction de $\cos x$.`, type: "expression", answer: { type: "expression", expected: "-cos(x)", variable: "x" }, difficulty: 3 },
    { title: r`Ensemble solution de sin x supérieur ou égal à 1 sur 2`, prompt: r`L'inéquation $\sin x\ge\dfrac{1}{2}$ sur $[-\pi\,;\,\pi]$ a pour ensemble de solutions :`, type: "qcm", options: [r`$\left[\dfrac{\pi}{3}\,;\,\dfrac{2\pi}{3}\right]$`, r`$\left[-\dfrac{5\pi}{6}\,;\,-\dfrac{\pi}{6}\right]$`, r`$\left[-\pi\,;\,\dfrac{\pi}{6}\right]\cup\left[\dfrac{5\pi}{6}\,;\,\pi\right]$`, r`$\left[\dfrac{\pi}{6}\,;\,\dfrac{5\pi}{6}\right]$`], answer: { type: "qcm", correct: [3] }, difficulty: 4 },
    { title: r`Longueur totale de l'ensemble cos x strictement inférieur à moins racine de 2 sur 2`, prompt: r`Sur $[-\pi\,;\,\pi]$, on note $S$ l'ensemble des solutions de $\cos x<-\dfrac{\sqrt2}{2}$. Calculer la longueur totale de $S$ (somme des longueurs des intervalles qui le composent), arrondie à $10^{-3}$ près.`, type: "numeric", answer: { type: "numeric", value: 1.571, tolerance: 0.001 }, difficulty: 4 },
    { title: r`Équivalences sur moins pi pi`, prompt: r`Soit $x\in[-\pi\,;\,\pi]$. Quelles équivalences sont vraies ?`, type: "multi", options: [r`$\cos x\le0\iff x\in\left[-\pi\,;\,-\dfrac{\pi}{2}\right]\cup\left[\dfrac{\pi}{2}\,;\,\pi\right]$`, r`$\sin x\ge0\iff x\in[0\,;\,\pi]$`, r`$\cos x\ge\dfrac{\sqrt2}{2}\iff x\in\left[-\dfrac{\pi}{4}\,;\,\dfrac{\pi}{4}\right]$`, r`$\sin x\le0\iff x\in\left[-\dfrac{\pi}{2}\,;\,0\right]$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 4 },
    { title: r`Ordonnée du point M de pi plus x`, prompt: r`Pour tout réel $x$, exprimer l'ordonnée du point $M(\pi+x)$ du cercle trigonométrique en fonction de $\sin x$.`, type: "expression", answer: { type: "expression", expected: "-sin(x)", variable: "x" }, difficulty: 4 },
    { title: r`Inéquation sin x supérieur ou égal à cos x`, prompt: r`L'ensemble des solutions de l'inéquation $\sin x\ge\cos x$ sur $[-\pi\,;\,\pi]$ est :`, type: "qcm", options: [r`$\left[\dfrac{\pi}{4}\,;\,\pi\right]$`, r`$\left[-\pi\,;\,-\dfrac{3\pi}{4}\right]\cup\left[\dfrac{\pi}{4}\,;\,\pi\right]$`, r`$\left[-\dfrac{3\pi}{4}\,;\,\dfrac{\pi}{4}\right]$`, r`$\left[\dfrac{\pi}{4}\,;\,\dfrac{5\pi}{4}\right]$`], answer: { type: "qcm", correct: [1] }, difficulty: 5 },
    { title: r`Somme des solutions de sin x égale racine de 2 sur 2`, prompt: r`Soit $S$ l'ensemble des solutions de l'équation $\sin x=\dfrac{\sqrt2}{2}$ dans $[-\pi\,;\,\pi]$. Calculer la somme des éléments de $S$, arrondie à $10^{-3}$ près.`, type: "numeric", answer: { type: "numeric", value: 3.142, tolerance: 0.001 }, difficulty: 5 },
    { title: r`Intersection de deux conditions trigonométriques`, prompt: r`Sur $[-\pi\,;\,\pi]$, l'ensemble des réels $x$ tels que $\cos x\ge\dfrac{\sqrt3}{2}$ et $\sin x\ge0$ est :`, type: "qcm", options: [r`$\left[-\dfrac{\pi}{6}\,;\,\dfrac{\pi}{6}\right]$`, r`$\left[-\dfrac{\pi}{6}\,;\,0\right]$`, r`$\left[0\,;\,\dfrac{\pi}{6}\right]$`, r`$\left[\dfrac{\pi}{6}\,;\,\dfrac{\pi}{2}\right]$`], answer: { type: "qcm", correct: [2] }, difficulty: 6 },
    { title: r`Longueur de l'ensemble cos x strictement supérieur à moins 1 sur 2`, prompt: r`Sur $[-\pi\,;\,\pi]$, l'ensemble des solutions de l'inéquation $\cos x>-\dfrac{1}{2}$ est un intervalle ouvert. Calculer sa longueur, arrondie à $10^{-3}$ près.`, type: "numeric", answer: { type: "numeric", value: 4.189, tolerance: 0.001 }, difficulty: 6 },
  ],
  "tle-trigonometrie-inequations-s1": [
    { title: r`Inéquation cos x inférieur ou égal à 0`, prompt: r`L'ensemble des solutions de l'inéquation $\cos x\le0$ sur $[-\pi\,;\,\pi]$ est :`, type: "qcm", options: [r`$\left[-\pi\,;\,-\dfrac{\pi}{2}\right]\cup\left[\dfrac{\pi}{2}\,;\,\pi\right]$`, r`$\left[-\dfrac{\pi}{2}\,;\,\dfrac{\pi}{2}\right]$`, r`$\left[-\pi\,;\,0\right]$`, r`$\left[\dfrac{\pi}{2}\,;\,\pi\right]$`], answer: { type: "qcm", correct: [0] }, difficulty: 1 },
    { title: r`Plus grande solution de cos x égale moins racine de 2 sur 2`, prompt: r`Sur $[-\pi\,;\,\pi]$, l'équation $\cos x=-\dfrac{\sqrt2}{2}$ admet deux solutions. Donner la plus grande, arrondie à $10^{-3}$ près.`, type: "numeric", answer: { type: "numeric", value: 2.356, tolerance: 0.001 }, difficulty: 1 },
    { title: r`Nombre de solutions de cos x égale 1`, prompt: r`Sur $[-\pi\,;\,\pi]$, combien de solutions l'équation $\cos x=1$ admet-elle ?`, type: "short", answer: { type: "short", accepted: ["1"] }, difficulty: 1 },
    { title: r`Cosinus de 2 pi moins x`, prompt: r`Pour tout réel $x$, exprimer $\cos(2\pi-x)$ en fonction de $\cos x$.`, type: "expression", answer: { type: "expression", expected: "cos(x)", variable: "x" }, difficulty: 1 },
    { title: r`Inéquation cos x supérieur ou égal à racine de 3 sur 2`, prompt: r`L'ensemble des solutions de l'inéquation $\cos x\ge\dfrac{\sqrt3}{2}$ sur $[-\pi\,;\,\pi]$ est :`, type: "qcm", options: [r`$\left[-\dfrac{5\pi}{6}\,;\,\dfrac{5\pi}{6}\right]$`, r`$\left[-\dfrac{\pi}{6}\,;\,\dfrac{\pi}{6}\right]$`, r`$\left[-\pi\,;\,-\dfrac{\pi}{6}\right]\cup\left[\dfrac{\pi}{6}\,;\,\pi\right]$`, r`$\left[-\dfrac{\pi}{3}\,;\,\dfrac{\pi}{3}\right]$`], answer: { type: "qcm", correct: [1] }, difficulty: 2 },
    { title: r`Longueur de l'ensemble cos x supérieur ou égal à moins racine de 3 sur 2`, prompt: r`Calculer la longueur de l'ensemble des solutions de l'inéquation $\cos x\ge-\dfrac{\sqrt3}{2}$ sur $[-\pi\,;\,\pi]$, arrondie à $10^{-3}$ près.`, type: "numeric", answer: { type: "numeric", value: 5.236, tolerance: 0.001 }, difficulty: 2 },
    { title: r`Cas extrêmes a supérieur à 1 ou inférieur à moins 1`, prompt: r`Quelles affirmations sont vraies ?`, type: "multi", options: [r`L'inéquation $\cos x\ge2$ n'a aucune solution sur $[-\pi\,;\,\pi]$.`, r`L'inéquation $\cos x\le2$ a pour ensemble de solutions $[-\pi\,;\,\pi]$.`, r`L'inéquation $\cos x\ge1$ a pour ensemble de solutions $\{0\}$ sur $[-\pi\,;\,\pi]$.`, r`L'inéquation $\cos x\le-1$ n'a aucune solution sur $[-\pi\,;\,\pi]$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 2 },
    { title: r`Nombre de solutions de cos x égale moins 1`, prompt: r`Sur $[-\pi\,;\,\pi]$, combien de solutions l'équation $\cos x=-1$ admet-elle ?`, type: "short", answer: { type: "short", accepted: ["2"] }, difficulty: 2 },
    { title: r`Inéquation cos x inférieur ou égal à moins 1 sur 2`, prompt: r`L'ensemble des solutions de l'inéquation $\cos x\le-\dfrac{1}{2}$ sur $[-\pi\,;\,\pi]$ est :`, type: "qcm", options: [r`$\left[-\dfrac{2\pi}{3}\,;\,\dfrac{2\pi}{3}\right]$`, r`$\left[-\dfrac{\pi}{3}\,;\,\dfrac{\pi}{3}\right]$`, r`$\left[-\pi\,;\,-\dfrac{2\pi}{3}\right]\cup\left[\dfrac{2\pi}{3}\,;\,\pi\right]$`, r`$\left[-\pi\,;\,-\dfrac{\pi}{3}\right]\cup\left[\dfrac{\pi}{3}\,;\,\pi\right]$`], answer: { type: "qcm", correct: [2] }, difficulty: 3 },
    { title: r`Longueur totale de l'ensemble cos x inférieur ou égal à racine de 2 sur 2`, prompt: r`Sur $[-\pi\,;\,\pi]$, on note $S$ l'ensemble des solutions de l'inéquation $\cos x\le\dfrac{\sqrt2}{2}$. Calculer la longueur totale de $S$, arrondie à $10^{-3}$ près.`, type: "numeric", answer: { type: "numeric", value: 4.712, tolerance: 0.001 }, difficulty: 3 },
    { title: r`Forme générale des solutions de cos x supérieur ou égal à a`, prompt: r`Soit $a\in]-1\,;\,1[$ et soit $\alpha\in]0\,;\,\pi[$ l'unique réel tel que $\cos\alpha=a$. Quelles affirmations sont vraies ?`, type: "multi", options: [r`Sur $[-\pi\,;\,\pi]$, $\cos x\ge a\iff x\in[-\alpha\,;\,\alpha]$.`, r`Sur $[-\pi\,;\,\pi]$, $\cos x\le a\iff x\in[-\pi\,;\,-\alpha]\cup[\alpha\,;\,\pi]$.`, r`Les solutions de $\cos x=a$ dans $[-\pi\,;\,\pi]$ sont $-\alpha$ et $\alpha$.`, r`Sur $[-\pi\,;\,\pi]$, $\cos x\le a\iff x\in[-\alpha\,;\,\alpha]$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 3 },
    { title: r`Cosinus de pi moins x`, prompt: r`Pour tout réel $x$, exprimer $\cos(\pi-x)$ en fonction de $\cos x$.`, type: "expression", answer: { type: "expression", expected: "-cos(x)", variable: "x" }, difficulty: 3 },
    { title: r`Inéquation stricte cos x supérieur à 1 sur 2`, prompt: r`L'ensemble des solutions de l'inéquation $\cos x>\dfrac{1}{2}$ sur $[-\pi\,;\,\pi]$ est :`, type: "qcm", options: [r`$\left[-\dfrac{\pi}{3}\,;\,\dfrac{\pi}{3}\right]$`, r`$\left]-\pi\,;\,-\dfrac{\pi}{3}\right[\cup\left]\dfrac{\pi}{3}\,;\,\pi\right[$`, r`$\left]-\dfrac{\pi}{6}\,;\,\dfrac{\pi}{6}\right[$`, r`$\left]-\dfrac{\pi}{3}\,;\,\dfrac{\pi}{3}\right[$`], answer: { type: "qcm", correct: [3] }, difficulty: 4 },
    { title: r`Borne supérieure des solutions de 2 cos x moins racine de 2 supérieur ou égal à 0`, prompt: r`Sur $[-\pi\,;\,\pi]$, l'ensemble des solutions de l'inéquation $2\cos x-\sqrt2\ge0$ est un intervalle fermé $[a\,;\,b]$. Calculer $b$, arrondi à $10^{-3}$ près.`, type: "numeric", answer: { type: "numeric", value: 0.785, tolerance: 0.001 }, difficulty: 4 },
    { title: r`Équivalences avec le cosinus`, prompt: r`Sur $[-\pi\,;\,\pi]$, quelles équivalences sont vraies ?`, type: "multi", options: [r`$\cos x\le\dfrac12\iff x\in\left[-\pi\,;\,-\dfrac{\pi}{3}\right]\cup\left[\dfrac{\pi}{3}\,;\,\pi\right]$`, r`$\cos x\ge-\dfrac{\sqrt2}{2}\iff x\in\left[-\dfrac{3\pi}{4}\,;\,\dfrac{3\pi}{4}\right]$`, r`$\cos x<0\iff x\in\left[-\pi\,;\,-\dfrac{\pi}{2}\right[\cup\left]\dfrac{\pi}{2}\,;\,\pi\right]$`, r`$\cos x\ge\dfrac{\sqrt3}{2}\iff x\in\left[-\dfrac{\pi}{3}\,;\,\dfrac{\pi}{3}\right]$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 4 },
    { title: r`Cosinus de pi sur 2 moins x`, prompt: r`Pour tout réel $x$, exprimer $\cos\left(\dfrac{\pi}{2}-x\right)$ en fonction de $\sin x$.`, type: "expression", answer: { type: "expression", expected: "sin(x)", variable: "x" }, difficulty: 4 },
    { title: r`Système cos x supérieur ou égal à 1 sur 2 et inférieur ou égal à racine de 2 sur 2`, prompt: r`Sur $[-\pi\,;\,\pi]$, l'ensemble des solutions du système $\cos x\ge\dfrac12$ et $\cos x\le\dfrac{\sqrt2}{2}$ est :`, type: "qcm", options: [r`$\left[\dfrac{\pi}{4}\,;\,\dfrac{\pi}{3}\right]$`, r`$\left[-\dfrac{\pi}{3}\,;\,-\dfrac{\pi}{4}\right]\cup\left[\dfrac{\pi}{4}\,;\,\dfrac{\pi}{3}\right]$`, r`$\left[-\dfrac{\pi}{4}\,;\,-\dfrac{\pi}{3}\right]\cup\left[\dfrac{\pi}{3}\,;\,\dfrac{\pi}{4}\right]$`, r`$\left[-\dfrac{\pi}{6}\,;\,-\dfrac{\pi}{4}\right]\cup\left[\dfrac{\pi}{4}\,;\,\dfrac{\pi}{6}\right]$`], answer: { type: "qcm", correct: [1] }, difficulty: 5 },
    { title: r`Produit des solutions de cos x égale 1 sur 2`, prompt: r`Les solutions de l'équation $\cos x=\dfrac12$ dans $[-\pi\,;\,\pi]$ sont au nombre de deux. Calculer leur produit, arrondi à $10^{-3}$ près.`, type: "numeric", answer: { type: "numeric", value: -1.097, tolerance: 0.001 }, difficulty: 5 },
    { title: r`Système cos x inférieur ou égal à moins 1 sur 2 et sin x supérieur ou égal à 0`, prompt: r`Sur $[-\pi\,;\,\pi]$, l'ensemble des réels $x$ tels que $\cos x\le-\dfrac12$ et $\sin x\ge0$ est :`, type: "qcm", options: [r`$\left[\dfrac{2\pi}{3}\,;\,\pi\right]$`, r`$\left[-\pi\,;\,-\dfrac{2\pi}{3}\right]$`, r`$\left[-\dfrac{2\pi}{3}\,;\,\dfrac{2\pi}{3}\right]$`, r`$\left[\dfrac{\pi}{3}\,;\,\dfrac{2\pi}{3}\right]$`], answer: { type: "qcm", correct: [0] }, difficulty: 6 },
    { title: r`Longueur de l'ensemble 2 cos x moins 1 supérieur ou égal à 0 avec sin x supérieur ou égal à 0`, prompt: r`Soit $f$ définie sur $[-\pi\,;\,\pi]$ par $f(x)=2\cos x-1$. On note $S$ l'ensemble des réels $x\in[-\pi\,;\,\pi]$ tels que $f(x)\ge0$ et $\sin x\ge0$. Calculer la longueur de $S$, arrondie à $10^{-3}$ près.`, type: "numeric", answer: { type: "numeric", value: 1.047, tolerance: 0.001 }, difficulty: 6 },
  ],
  "tle-trigonometrie-inequations-s2": [
    { title: r`Inéquation sin x supérieur ou égal à 0`, prompt: r`L'ensemble des solutions de l'inéquation $\sin x\ge0$ sur $[-\pi\,;\,\pi]$ est :`, type: "qcm", options: [r`$[-\pi\,;\,0]$`, r`$[0\,;\,\pi]$`, r`$\left[-\dfrac{\pi}{2}\,;\,\dfrac{\pi}{2}\right]$`, r`$\left[\dfrac{\pi}{2}\,;\,\pi\right]$`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Plus petite solution de sin x égale 1 sur 2`, prompt: r`Sur $[-\pi\,;\,\pi]$, l'équation $\sin x=\dfrac12$ admet deux solutions. Donner la plus petite, arrondie à $10^{-3}$ près.`, type: "numeric", answer: { type: "numeric", value: 0.524, tolerance: 0.001 }, difficulty: 1 },
    { title: r`Nombre de solutions de sin x égale 1`, prompt: r`Sur $[-\pi\,;\,\pi]$, combien de solutions l'équation $\sin x=1$ admet-elle ?`, type: "short", answer: { type: "short", accepted: ["1"] }, difficulty: 1 },
    { title: r`Sinus de pi moins x`, prompt: r`Pour tout réel $x$, exprimer $\sin(\pi-x)$ en fonction de $\sin x$.`, type: "expression", answer: { type: "expression", expected: "sin(x)", variable: "x" }, difficulty: 1 },
    { title: r`Inéquation sin x supérieur ou égal à racine de 3 sur 2`, prompt: r`L'ensemble des solutions de l'inéquation $\sin x\ge\dfrac{\sqrt3}{2}$ sur $[-\pi\,;\,\pi]$ est :`, type: "qcm", options: [r`$\left[\dfrac{\pi}{3}\,;\,\dfrac{2\pi}{3}\right]$`, r`$\left[\dfrac{\pi}{6}\,;\,\dfrac{5\pi}{6}\right]$`, r`$\left[-\dfrac{2\pi}{3}\,;\,-\dfrac{\pi}{3}\right]$`, r`$\left[\dfrac{\pi}{6}\,;\,\dfrac{\pi}{2}\right]$`], answer: { type: "qcm", correct: [0] }, difficulty: 2 },
    { title: r`Longueur de l'ensemble sin x supérieur ou égal à moins racine de 3 sur 2`, prompt: r`Calculer la longueur de l'ensemble des solutions de l'inéquation $\sin x\ge-\dfrac{\sqrt3}{2}$ sur $[-\pi\,;\,\pi]$, arrondie à $10^{-3}$ près.`, type: "numeric", answer: { type: "numeric", value: 5.236, tolerance: 0.001 }, difficulty: 2 },
    { title: r`Cas extrêmes pour le sinus`, prompt: r`Quelles affirmations sont vraies ?`, type: "multi", options: [r`L'inéquation $\sin x\ge2$ n'a aucune solution sur $[-\pi\,;\,\pi]$.`, r`L'inéquation $\sin x\le-2$ n'a aucune solution sur $[-\pi\,;\,\pi]$.`, r`L'inéquation $\sin x\ge1$ a pour ensemble de solutions $\left\{\dfrac{\pi}{2}\right\}$ sur $[-\pi\,;\,\pi]$.`, r`L'équation $\sin x=-1$ n'a aucune solution sur $[-\pi\,;\,\pi]$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 2 },
    { title: r`Nombre de zéros du sinus sur moins pi pi`, prompt: r`Sur $[-\pi\,;\,\pi]$, combien de solutions l'équation $\sin x=0$ admet-elle ?`, type: "short", answer: { type: "short", accepted: ["3"] }, difficulty: 2 },
    { title: r`Inéquation sin x inférieur ou égal à moins 1 sur 2`, prompt: r`L'ensemble des solutions de l'inéquation $\sin x\le-\dfrac12$ sur $[-\pi\,;\,\pi]$ est :`, type: "qcm", options: [r`$\left[-\dfrac{\pi}{3}\,;\,-\dfrac{\pi}{6}\right]$`, r`$\left[\dfrac{\pi}{6}\,;\,\dfrac{5\pi}{6}\right]$`, r`$\left[-\dfrac{5\pi}{6}\,;\,-\dfrac{\pi}{6}\right]$`, r`$\left[-\dfrac{2\pi}{3}\,;\,-\dfrac{\pi}{3}\right]$`], answer: { type: "qcm", correct: [2] }, difficulty: 3 },
    { title: r`Longueur totale de l'ensemble sin x inférieur ou égal à racine de 2 sur 2`, prompt: r`Sur $[-\pi\,;\,\pi]$, on note $S$ l'ensemble des solutions de l'inéquation $\sin x\le\dfrac{\sqrt2}{2}$. Calculer la longueur totale de $S$, arrondie à $10^{-3}$ près.`, type: "numeric", answer: { type: "numeric", value: 4.712, tolerance: 0.001 }, difficulty: 3 },
    { title: r`Forme générale des solutions de sin x supérieur ou égal à a`, prompt: r`Soit $a\in]0\,;\,1[$ et soit $\beta\in\left]0\,;\,\dfrac{\pi}{2}\right[$ l'unique réel tel que $\sin\beta=a$. Quelles affirmations sont vraies ?`, type: "multi", options: [r`Sur $[-\pi\,;\,\pi]$, $\sin x\ge a\iff x\in[\beta\,;\,\pi-\beta]$.`, r`Sur $[-\pi\,;\,\pi]$, $\sin x\le a\iff x\in[-\pi\,;\,\beta]\cup[\pi-\beta\,;\,\pi]$.`, r`Les solutions de $\sin x=a$ dans $[-\pi\,;\,\pi]$ sont $\beta$ et $\pi-\beta$.`, r`Sur $[-\pi\,;\,\pi]$, $\sin x\le a\iff x\in[\beta\,;\,\pi-\beta]$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 3 },
    { title: r`Sinus de 2 pi plus x`, prompt: r`Pour tout réel $x$, exprimer $\sin(2\pi+x)$ en fonction de $\sin x$.`, type: "expression", answer: { type: "expression", expected: "sin(x)", variable: "x" }, difficulty: 3 },
    { title: r`Inéquation sin x supérieur ou égal à moins racine de 2 sur 2`, prompt: r`L'ensemble des solutions de l'inéquation $\sin x\ge-\dfrac{\sqrt2}{2}$ sur $[-\pi\,;\,\pi]$ est :`, type: "qcm", options: [r`$\left[-\dfrac{3\pi}{4}\,;\,-\dfrac{\pi}{4}\right]$`, r`$\left[-\pi\,;\,-\dfrac{3\pi}{4}\right]\cup\left[\dfrac{\pi}{4}\,;\,\pi\right]$`, r`$\left[-\pi\,;\,-\dfrac{\pi}{4}\right]\cup\left[\dfrac{3\pi}{4}\,;\,\pi\right]$`, r`$\left[-\pi\,;\,-\dfrac{3\pi}{4}\right]\cup\left[-\dfrac{\pi}{4}\,;\,\pi\right]$`], answer: { type: "qcm", correct: [3] }, difficulty: 4 },
    { title: r`Longueur totale de l'ensemble 2 sin x moins 1 inférieur ou égal à 0`, prompt: r`Sur $[-\pi\,;\,\pi]$, l'ensemble des solutions de l'inéquation $2\sin x-1\le0$ est la réunion de deux intervalles. Calculer la longueur totale de cet ensemble, arrondie à $10^{-3}$ près.`, type: "numeric", answer: { type: "numeric", value: 4.189, tolerance: 0.001 }, difficulty: 4 },
    { title: r`Équivalences avec le sinus`, prompt: r`Sur $[-\pi\,;\,\pi]$, quelles équivalences sont vraies ?`, type: "multi", options: [r`$\sin x\ge\dfrac12\iff x\in\left[\dfrac{\pi}{6}\,;\,\dfrac{5\pi}{6}\right]$`, r`$\sin x\le-\dfrac{\sqrt3}{2}\iff x\in\left[-\dfrac{2\pi}{3}\,;\,-\dfrac{\pi}{3}\right]$`, r`$\sin x\ge0\iff x\in[0\,;\,\pi]$`, r`$\sin x\le\dfrac12\iff x\in\left[\dfrac{5\pi}{6}\,;\,\pi\right]$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 4 },
    { title: r`Sinus de x moins pi`, prompt: r`Pour tout réel $x$, exprimer $\sin(x-\pi)$ en fonction de $\sin x$.`, type: "expression", answer: { type: "expression", expected: "-sin(x)", variable: "x" }, difficulty: 4 },
    { title: r`Inéquation stricte sin x inférieur à racine de 2 sur 2`, prompt: r`Sur $[-\pi\,;\,\pi]$, l'ensemble des solutions de l'inéquation $\sin x<\dfrac{\sqrt2}{2}$ est :`, type: "qcm", options: [r`$\left[-\pi\,;\,\dfrac{\pi}{4}\right[\cup\left]\dfrac{3\pi}{4}\,;\,\pi\right]$`, r`$\left[\dfrac{\pi}{4}\,;\,\dfrac{3\pi}{4}\right]$`, r`$\left[-\pi\,;\,-\dfrac{3\pi}{4}\right[\cup\left]-\dfrac{\pi}{4}\,;\,\pi\right]$`, r`$\left[-\pi\,;\,\dfrac{\pi}{4}\right[\cup\left]\dfrac{3\pi}{4}\,;\,\pi\right[$`], answer: { type: "qcm", correct: [0] }, difficulty: 5 },
    { title: r`Produit des solutions de sin x égale moins racine de 3 sur 2`, prompt: r`Les solutions de l'équation $\sin x=-\dfrac{\sqrt3}{2}$ dans $[-\pi\,;\,\pi]$ sont au nombre de deux. Calculer leur produit, arrondi à $10^{-3}$ près.`, type: "numeric", answer: { type: "numeric", value: 2.193, tolerance: 0.001 }, difficulty: 5 },
    { title: r`Système sin x supérieur ou égal à racine de 2 sur 2 et cos x inférieur ou égal à 0`, prompt: r`Sur $[-\pi\,;\,\pi]$, l'ensemble des réels $x$ tels que $\sin x\ge\dfrac{\sqrt2}{2}$ et $\cos x\le0$ est :`, type: "qcm", options: [r`$\left[\dfrac{\pi}{4}\,;\,\dfrac{\pi}{2}\right]$`, r`$\left[\dfrac{\pi}{2}\,;\,\dfrac{3\pi}{4}\right]$`, r`$\left[\dfrac{3\pi}{4}\,;\,\pi\right]$`, r`$\left[-\dfrac{3\pi}{4}\,;\,-\dfrac{\pi}{2}\right]$`], answer: { type: "qcm", correct: [1] }, difficulty: 6 },
    { title: r`Longueur de l'ensemble 2 sin x plus 1 supérieur ou égal à 0 avec cos x supérieur ou égal à 0`, prompt: r`Soit $f$ définie sur $[-\pi\,;\,\pi]$ par $f(x)=2\sin x+1$. On note $S$ l'ensemble des réels $x\in[-\pi\,;\,\pi]$ tels que $f(x)\ge0$ et $\cos x\ge0$. Calculer la longueur totale de $S$, arrondie à $10^{-3}$ près.`, type: "numeric", answer: { type: "numeric", value: 2.094, tolerance: 0.001 }, difficulty: 6 },
  ],
  "tle-trigonometrie-inequations-s3": [
    { title: r`Inéquation sin x supérieur ou égal à 1 sur 2 sur 0 2 pi`, prompt: r`Sur $[0\,;\,2\pi]$, l'ensemble des solutions de l'inéquation $\sin x\ge\dfrac12$ est :`, type: "qcm", options: [r`$\left[\dfrac{\pi}{6}\,;\,\dfrac{5\pi}{6}\right]$`, r`$\left[\dfrac{\pi}{3}\,;\,\dfrac{2\pi}{3}\right]$`, r`$\left[\dfrac{\pi}{6}\,;\,\dfrac{5\pi}{6}\right]\cup\left[\dfrac{13\pi}{6}\,;\,\dfrac{17\pi}{6}\right]$`, r`$\left[0\,;\,\dfrac{\pi}{6}\right]\cup\left[\dfrac{5\pi}{6}\,;\,2\pi\right]$`], answer: { type: "qcm", correct: [0] }, difficulty: 1 },
    { title: r`Borne inférieure des solutions de cos x inférieur ou égal à 1 sur 2 sur 0 2 pi`, prompt: r`Sur $[0\,;\,2\pi]$, l'ensemble des solutions de l'inéquation $\cos x\le\dfrac12$ est un intervalle fermé $[a\,;\,b]$. Calculer $a$, arrondi à $10^{-3}$ près.`, type: "numeric", answer: { type: "numeric", value: 1.047, tolerance: 0.001 }, difficulty: 1 },
    { title: r`Nombre de solutions de cos x égale moins 1 sur 2 sur 0 2 pi`, prompt: r`Sur $[0\,;\,2\pi]$, combien de solutions l'équation $\cos x=-\dfrac12$ admet-elle ?`, type: "short", answer: { type: "short", accepted: ["2"] }, difficulty: 1 },
    { title: r`Cosinus de x plus 2 pi`, prompt: r`Pour tout réel $x$, exprimer $\cos(x+2\pi)$ en fonction de $\cos x$.`, type: "expression", answer: { type: "expression", expected: "cos(x)", variable: "x" }, difficulty: 1 },
    { title: r`Inéquation cos x supérieur ou égal à 1 sur 2 sur 0 2 pi`, prompt: r`Sur $[0\,;\,2\pi]$, l'ensemble des solutions de l'inéquation $\cos x\ge\dfrac12$ est :`, type: "qcm", options: [r`$\left[-\dfrac{\pi}{3}\,;\,\dfrac{\pi}{3}\right]$`, r`$\left[\dfrac{\pi}{3}\,;\,\dfrac{5\pi}{3}\right]$`, r`$\left[0\,;\,\dfrac{\pi}{3}\right]\cup\left[\dfrac{5\pi}{3}\,;\,2\pi\right]$`, r`$\left[-\dfrac{\pi}{3}\,;\,\dfrac{\pi}{3}\right]\cup\left[\dfrac{5\pi}{3}\,;\,\dfrac{7\pi}{3}\right]$`], answer: { type: "qcm", correct: [2] }, difficulty: 2 },
    { title: r`Longueur totale de l'ensemble 2 sin x plus racine de 3 supérieur ou égal à 0 sur 0 2 pi`, prompt: r`Sur $[0\,;\,2\pi]$, l'ensemble des solutions de l'inéquation $2\sin x+\sqrt3\ge0$ est la réunion de deux intervalles. Calculer la longueur totale de cet ensemble, arrondie à $10^{-3}$ près.`, type: "numeric", answer: { type: "numeric", value: 5.236, tolerance: 0.001 }, difficulty: 2 },
    { title: r`Équivalences sur 0 2 pi`, prompt: r`Sur $[0\,;\,2\pi]$, quelles équivalences sont vraies ?`, type: "multi", options: [r`$\cos x\le-\dfrac12\iff x\in\left[\dfrac{2\pi}{3}\,;\,\dfrac{4\pi}{3}\right]$`, r`$\sin x\ge\dfrac{\sqrt2}{2}\iff x\in\left[\dfrac{\pi}{4}\,;\,\dfrac{3\pi}{4}\right]$`, r`$\sin x\le\dfrac12\iff x\in\left[0\,;\,\dfrac{\pi}{6}\right]\cup\left[\dfrac{5\pi}{6}\,;\,2\pi\right]$`, r`$\cos x\ge\dfrac{\sqrt3}{2}\iff x\in\left[\dfrac{\pi}{6}\,;\,\dfrac{11\pi}{6}\right]$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 2 },
    { title: r`Nombre de zéros du sinus sur 0 2 pi`, prompt: r`Sur $[0\,;\,2\pi]$, combien de solutions l'équation $\sin x=0$ admet-elle ?`, type: "short", answer: { type: "short", accepted: ["3"] }, difficulty: 2 },
    { title: r`Inéquation cos de 2x inférieur ou égal à 1 sur 2 sur 0 pi`, prompt: r`Sur $[0\,;\,\pi]$, l'ensemble des solutions de l'inéquation $\cos(2x)\le\dfrac12$ est :`, type: "qcm", options: [r`$\left[\dfrac{\pi}{3}\,;\,\dfrac{5\pi}{3}\right]$`, r`$\left[\dfrac{\pi}{6}\,;\,\dfrac{5\pi}{6}\right]$`, r`$\left[0\,;\,\dfrac{\pi}{6}\right]\cup\left[\dfrac{5\pi}{6}\,;\,\pi\right]$`, r`$\left[\dfrac{\pi}{6}\,;\,\dfrac{\pi}{3}\right]$`], answer: { type: "qcm", correct: [1] }, difficulty: 3 },
    { title: r`Longueur totale de l'ensemble 1 moins 2 sin x supérieur ou égal à 0`, prompt: r`Sur $[-\pi\,;\,\pi]$, l'ensemble des solutions de l'inéquation $1-2\sin x\ge0$ est la réunion de deux intervalles. Calculer la longueur totale de cet ensemble, arrondie à $10^{-3}$ près.`, type: "numeric", answer: { type: "numeric", value: 4.189, tolerance: 0.001 }, difficulty: 3 },
    { title: r`Réduction d'inéquations trigonométriques`, prompt: r`Sur $[-\pi\,;\,\pi]$, quelles équivalences sont vraies ?`, type: "multi", options: [r`$2\cos x-1\le0\iff x\in\left[-\pi\,;\,-\dfrac{\pi}{3}\right]\cup\left[\dfrac{\pi}{3}\,;\,\pi\right]$`, r`$1-2\sin x\ge0\iff x\in\left[-\pi\,;\,\dfrac{\pi}{6}\right]\cup\left[\dfrac{5\pi}{6}\,;\,\pi\right]$`, r`$-2\cos x\le1\iff x\in\left[-\dfrac{2\pi}{3}\,;\,\dfrac{2\pi}{3}\right]$`, r`$\sqrt3+2\sin x\le0\iff x\in\left[-\dfrac{\pi}{3}\,;\,\dfrac{4\pi}{3}\right]$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 3 },
    { title: r`Sinus de x plus 3 pi`, prompt: r`Pour tout réel $x$, exprimer $\sin(x+3\pi)$ en fonction de $\sin x$.`, type: "expression", answer: { type: "expression", expected: "-sin(x)", variable: "x" }, difficulty: 3 },
    { title: r`Inéquation sin x supérieur ou égal à 1 sur 2 sur moins pi 3 pi`, prompt: r`Sur $[-\pi\,;\,3\pi]$, l'ensemble des solutions de l'inéquation $\sin x\ge\dfrac12$ est :`, type: "qcm", options: [r`$\left[\dfrac{\pi}{6}\,;\,\dfrac{5\pi}{6}\right]$`, r`$\left[-\dfrac{11\pi}{6}\,;\,-\dfrac{7\pi}{6}\right]\cup\left[\dfrac{\pi}{6}\,;\,\dfrac{5\pi}{6}\right]$`, r`$\left[\dfrac{\pi}{6}\,;\,\dfrac{5\pi}{6}\right]\cup\left[\dfrac{7\pi}{6}\,;\,\dfrac{11\pi}{6}\right]$`, r`$\left[\dfrac{\pi}{6}\,;\,\dfrac{5\pi}{6}\right]\cup\left[\dfrac{13\pi}{6}\,;\,\dfrac{17\pi}{6}\right]$`], answer: { type: "qcm", correct: [3] }, difficulty: 4 },
    { title: r`Longueur totale de l'ensemble 2 cos x plus racine de 2 supérieur ou égal à 0 sur 0 2 pi`, prompt: r`Sur $[0\,;\,2\pi]$, on note $S$ l'ensemble des solutions de l'inéquation $2\cos x+\sqrt2\ge0$. Calculer la longueur totale de $S$, arrondie à $10^{-3}$ près.`, type: "numeric", answer: { type: "numeric", value: 4.712, tolerance: 0.001 }, difficulty: 4 },
    { title: r`Équivalences et facteurs sur 0 2 pi`, prompt: r`Sur $[0\,;\,2\pi]$, quelles équivalences sont vraies ?`, type: "multi", options: [r`$\sin x\le-\dfrac12\iff x\in\left[\dfrac{7\pi}{6}\,;\,\dfrac{11\pi}{6}\right]$`, r`$\cos x\ge-\dfrac{\sqrt3}{2}\iff x\in\left[0\,;\,\dfrac{5\pi}{6}\right]\cup\left[\dfrac{7\pi}{6}\,;\,2\pi\right]$`, r`$2\sin x-1\ge0\iff x\in\left[\dfrac{\pi}{6}\,;\,\dfrac{5\pi}{6}\right]$`, r`$2\cos x+1\le0\iff x\in\left[0\,;\,\dfrac{\pi}{3}\right]\cup\left[\dfrac{5\pi}{3}\,;\,2\pi\right]$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 4 },
    { title: r`Cosinus de x plus 3 pi sur 2`, prompt: r`Pour tout réel $x$, exprimer $\cos\left(x+\dfrac{3\pi}{2}\right)$ en fonction de $\sin x$.`, type: "expression", answer: { type: "expression", expected: "sin(x)", variable: "x" }, difficulty: 4 },
    { title: r`Inéquation sin de 2x supérieur ou égal à racine de 3 sur 2 sur 0 pi`, prompt: r`Sur $[0\,;\,\pi]$, l'ensemble des solutions de l'inéquation $\sin(2x)\ge\dfrac{\sqrt3}{2}$ est :`, type: "qcm", options: [r`$\left[\dfrac{\pi}{6}\,;\,\dfrac{\pi}{3}\right]$`, r`$\left[\dfrac{\pi}{3}\,;\,\dfrac{2\pi}{3}\right]$`, r`$\left[\dfrac{\pi}{6}\,;\,\dfrac{\pi}{3}\right]\cup\left[\dfrac{7\pi}{6}\,;\,\dfrac{4\pi}{3}\right]$`, r`$\left[\dfrac{\pi}{12}\,;\,\dfrac{\pi}{6}\right]$`], answer: { type: "qcm", correct: [0] }, difficulty: 5 },
    { title: r`Longueur totale de l'ensemble cos de 2x supérieur ou égal à 1 sur 2 sur 0 2 pi`, prompt: r`Sur $[0\,;\,2\pi]$, on note $S$ l'ensemble des solutions de l'inéquation $\cos(2x)\ge\dfrac12$. Calculer la longueur totale de $S$, arrondie à $10^{-3}$ près.`, type: "numeric", answer: { type: "numeric", value: 2.094, tolerance: 0.001 }, difficulty: 5 },
    { title: r`Système sin x supérieur ou égal à 1 sur 2 et cos x supérieur ou égal à racine de 2 sur 2`, prompt: r`Sur $[-\pi\,;\,\pi]$, l'ensemble des solutions du système $\sin x\ge\dfrac12$ et $\cos x\ge\dfrac{\sqrt2}{2}$ est :`, type: "qcm", options: [r`$\left[\dfrac{\pi}{4}\,;\,\dfrac{\pi}{2}\right]$`, r`$\left[\dfrac{\pi}{6}\,;\,\dfrac{5\pi}{6}\right]$`, r`$\left[\dfrac{\pi}{6}\,;\,\dfrac{\pi}{4}\right]$`, r`$\left[-\dfrac{\pi}{4}\,;\,\dfrac{\pi}{4}\right]$`], answer: { type: "qcm", correct: [2] }, difficulty: 6 },
    { title: r`Longueur totale de l'ensemble sin de 2x inférieur ou égal à racine de 2 sur 2 sur 0 pi`, prompt: r`Sur $[0\,;\,\pi]$, on note $S$ l'ensemble des solutions de l'inéquation $\sin(2x)\le\dfrac{\sqrt2}{2}$. Calculer la longueur totale de $S$, arrondie à $10^{-3}$ près.`, type: "numeric", answer: { type: "numeric", value: 2.356, tolerance: 0.001 }, difficulty: 6 },
  ],
  "1re-trigonometrie-p5-s0": [
    { title: r`Formule de $\cos(a+b)$`, prompt: r`Pour tous réels $a$ et $b$, l'égalité correcte est :`, type: "qcm", options: [r`$\cos(a+b)=\cos a\cos b-\sin a\sin b$`, r`$\cos(a+b)=\cos a\cos b+\sin a\sin b$`, r`$\cos(a+b)=\sin a\cos b-\cos a\sin b$`, r`$\cos(a+b)=\sin a\sin b-\cos a\cos b$`], answer: { type: "qcm", correct: [0] }, difficulty: 1 },
    { title: r`Formule de $\sin(a+b)$`, prompt: r`Pour tous réels $a$ et $b$, on a :`, type: "qcm", options: [r`$\sin(a+b)=\sin a\cos b-\cos a\sin b$`, r`$\sin(a+b)=\sin a\cos b+\cos a\sin b$`, r`$\sin(a+b)=\sin a\sin b+\cos a\cos b$`, r`$\sin(a+b)=\cos a\cos b-\sin a\sin b$`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Calculer $\sin\left(\frac{\pi}{2}-\frac{\pi}{3}\right)$`, prompt: r`En utilisant la formule d'addition du sinus, combien vaut $\sin\left(\frac{\pi}{2}-\frac{\pi}{3}\right)$ ?`, type: "numeric", answer: { type: "numeric", value: 0.5 }, difficulty: 1 },
    { title: r`Signe de $\sin(a-b)$`, prompt: r`Vrai ou faux : pour tous réels $a$ et $b$, on a $\sin(a-b)=\sin a\cos b+\cos a\sin b$. Répondre vrai ou faux.`, type: "short", answer: { type: "short", accepted: ["faux"] }, difficulty: 1 },
    { title: r`Reconnaître $\sin(a-b)$`, prompt: r`Pour tous réels $a$ et $b$, l'expression $\sin a\cos b-\cos a\sin b$ est égale à :`, type: "qcm", options: [r`$\sin(a+b)$`, r`$\cos(a-b)$`, r`$\sin(a-b)$`, r`$\cos(a+b)$`], answer: { type: "qcm", correct: [2] }, difficulty: 2 },
    { title: r`Valeur exacte de $\cos\left(\frac{\pi}{4}+\frac{\pi}{6}\right)$`, prompt: r`La valeur exacte de $\cos\left(\frac{\pi}{4}+\frac{\pi}{6}\right)$ est :`, type: "qcm", options: [r`$\frac{\sqrt6+\sqrt2}{4}$`, r`$\frac{\sqrt6-\sqrt2}{4}$`, r`$\frac{\sqrt2-\sqrt6}{4}$`, r`$\frac{\sqrt3+1}{4}$`], answer: { type: "qcm", correct: [1] }, difficulty: 2 },
    { title: r`Calculer $\sin\left(\frac{\pi}{4}+\frac{\pi}{4}\right)$`, prompt: r`En utilisant la formule d'addition du sinus, combien vaut $\sin\left(\frac{\pi}{4}+\frac{\pi}{4}\right)$ ?`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 2 },
    { title: r`Signe dans $\cos(a-b)$`, prompt: r`Vrai ou faux : pour tous réels $a$ et $b$, on a $\cos(a-b)=\cos a\cos b-\sin a\sin b$. Répondre vrai ou faux.`, type: "short", answer: { type: "short", accepted: ["faux"] }, difficulty: 2 },
    { title: r`Reconnaître $\cos a\cos b+\sin a\sin b$`, prompt: r`Pour tous réels $a$ et $b$, l'expression $\cos a\cos b+\sin a\sin b$ est égale à :`, type: "qcm", options: [r`$\cos(a-b)$`, r`$\cos(a+b)$`, r`$\sin(a-b)$`, r`$\sin(a+b)$`], answer: { type: "qcm", correct: [0] }, difficulty: 3 },
    { title: r`Égalités vraies pour tous réels`, prompt: r`Parmi les égalités suivantes, lesquelles sont vraies pour tous réels $a$ et $b$ ? (Plusieurs réponses possibles.)`, type: "multi", options: [r`$\cos(a+b)=\cos a\cos b-\sin a\sin b$`, r`$\sin(a-b)=\sin a\cos b-\cos a\sin b$`, r`$\cos(a-b)=\cos a\cos b-\sin a\sin b$`, r`$\sin(a+b)=\sin a\sin b+\cos a\cos b$`], answer: { type: "multi", correct: [0, 1] }, difficulty: 3 },
    { title: r`Cosinus de $a+\frac{\pi}{3}$ connaissant $\cos a$`, prompt: r`On sait que $\cos a=\frac{1}{3}$ et que $a\in\left[0\,;\frac{\pi}{2}\right]$. Que vaut $\cos\left(a+\frac{\pi}{3}\right)$ ?`, type: "qcm", options: [r`$\frac{1-2\sqrt6}{6}$`, r`$\frac{1+2\sqrt6}{6}$`, r`$\frac{1-2\sqrt2}{6}$`, r`$\frac{1-\sqrt6}{3}$`], answer: { type: "qcm", correct: [0] }, difficulty: 3 },
    { title: r`Cosinus de $a+\pi$ connaissant $\sin a$`, prompt: r`On sait que $\sin a=\frac{3}{5}$ et que $a\in\left[0\,;\frac{\pi}{2}\right]$. Combien vaut $\cos(a+\pi)$ ?`, type: "numeric", answer: { type: "numeric", value: -0.8 }, difficulty: 3 },
    { title: r`Somme $\cos(a+b)+\cos(a-b)$`, prompt: r`Vrai ou faux : pour tous réels $a$ et $b$, on a $\cos(a+b)+\cos(a-b)=2\cos a\cos b$. Répondre vrai ou faux.`, type: "short", answer: { type: "short", accepted: ["vrai"] }, difficulty: 4 },
    { title: r`Valeur de $\cos a\cos b-\sin a\sin b$`, prompt: r`On pose $a=\frac{\pi}{3}$ et $b=\frac{2\pi}{3}$. Combien vaut $\cos a\cos b-\sin a\sin b$ ?`, type: "numeric", answer: { type: "numeric", value: -1 }, difficulty: 4 },
    { title: r`Cosinus de $a+\frac{\pi}{2}$ en quadrature quatre`, prompt: r`On sait que $\cos a=\frac{3}{5}$ et que $a\in\left[\frac{3\pi}{2}\,;\,2\pi\right]$. Que vaut $\cos\left(a+\frac{\pi}{2}\right)$ ?`, type: "qcm", options: [r`$-\frac{4}{5}$`, r`$\frac{4}{5}$`, r`$\frac{3}{5}$`, r`$-\frac{3}{5}$`], answer: { type: "qcm", correct: [1] }, difficulty: 4 },
    { title: r`Sinus de $a+b$ avec $a$ aigu et $b$ obtus`, prompt: r`On sait que $\sin a=\frac{4}{5}$, $\cos a=\frac{3}{5}$, $\cos b=-\frac{4}{5}$ et que $b\in\left[\frac{\pi}{2}\,;\,\pi\right]$. Combien vaut $\sin(a+b)$ ?`, type: "numeric", answer: { type: "numeric", value: -0.28 }, difficulty: 4 },
    { title: r`Somme $\sin(a+b)+\sin(a-b)$`, prompt: r`Pour tous réels $a$ et $b$, l'expression $\sin(a+b)+\sin(a-b)$ est égale à :`, type: "qcm", options: [r`$2\cos a\sin b$`, r`$2\sin a\sin b$`, r`$2\cos a\cos b$`, r`$2\sin a\cos b$`], answer: { type: "qcm", correct: [3] }, difficulty: 5 },
    { title: r`Sommes et différences de cosinus et sinus`, prompt: r`Parmi les égalités suivantes, lesquelles sont vraies pour tous réels $a$ et $b$ ? (Plusieurs réponses possibles.)`, type: "multi", options: [r`$\cos(a+b)+\cos(a-b)=2\cos a\cos b$`, r`$\sin(a+b)+\sin(a-b)=2\sin a\cos b$`, r`$\cos(a+b)-\cos(a-b)=-2\sin a\sin b$`, r`$\sin(a+b)-\sin(a-b)=2\cos a\cos b$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 5 },
    { title: r`Application de $\cos(a+b)+\cos(a-b)$`, prompt: r`On sait que $\cos a=\frac{3}{5}$ et $\cos b=\frac{4}{5}$. Combien vaut $\cos(a+b)+\cos(a-b)$ ?`, type: "numeric", answer: { type: "numeric", value: 0.96 }, difficulty: 6 },
    { title: r`Calculs pour $a=\frac{5\pi}{6}$ et $b=\frac{\pi}{6}$`, prompt: r`On pose $a=\frac{5\pi}{6}$ et $b=\frac{\pi}{6}$. Parmi les affirmations suivantes, lesquelles sont vraies ? (Plusieurs réponses possibles.)`, type: "multi", options: [r`$\cos(a+b)=-1$`, r`$\sin(a+b)=0$`, r`$\sin(a-b)=\frac{1}{2}$`, r`$\cos(a-b)=-\frac{1}{2}$`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 6 },
  ],
  "1re-trigonometrie-p5-s1": [
    { title: r`Coordonnées du point d'angle $a$`, prompt: r`Dans le repère orthonormé direct $(O;I;J)$, on note $A$ le point du cercle trigonométrique d'angle $a$. Quelles sont les coordonnées de $A$ ?`, type: "qcm", options: [r`$(\cos a\,;\sin a)$`, r`$(\sin a\,;\cos a)$`, r`$(\cos a\,;-\sin a)$`, r`$(-\cos a\,;\sin a)$`], answer: { type: "qcm", correct: [0] }, difficulty: 1 },
    { title: r`Coordonnées du point d'angle $a+b$`, prompt: r`Dans le repère orthonormé direct $(O;I;J)$, on note $B$ le point du cercle trigonométrique d'angle $a+b$. Quelles sont les coordonnées de $B$ ?`, type: "qcm", options: [r`$(\sin(a+b)\,;\cos(a+b))$`, r`$(\cos(a+b)\,;\sin(a+b))$`, r`$(\cos(a+b)\,;-\sin(a+b))$`, r`$(-\sin(a+b)\,;\cos(a+b))$`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Produit scalaire pour $a=\frac{\pi}{3}$ et $b=\frac{\pi}{3}$`, prompt: r`On note $A$ le point du cercle trigonométrique d'angle $\frac{\pi}{3}$ et $B$ le point d'angle $\frac{2\pi}{3}$. Combien vaut le produit scalaire $\overrightarrow{OA}\cdot\overrightarrow{OB}$ ?`, type: "numeric", answer: { type: "numeric", value: 0.5 }, difficulty: 1 },
    { title: r`Interprétation géométrique du produit scalaire`, prompt: r`On note $A$ le point du cercle trigonométrique d'angle $a$ et $B$ celui d'angle $a+b$. Vrai ou faux : le produit scalaire $\overrightarrow{OA}\cdot\overrightarrow{OB}$ vaut $\cos b$. Répondre vrai ou faux.`, type: "short", answer: { type: "short", accepted: ["vrai"] }, difficulty: 1 },
    { title: r`Produit scalaire par les coordonnées`, prompt: r`On note $A$ le point du cercle trigonométrique d'angle $a$ et $B$ celui d'angle $a+b$. Le produit scalaire $\overrightarrow{OA}\cdot\overrightarrow{OB}$ calculé à l'aide des coordonnées vaut :`, type: "qcm", options: [r`$\sin a\sin(a+b)-\cos a\cos(a+b)$`, r`$\cos a\sin(a+b)+\sin a\cos(a+b)$`, r`$\cos a\cos(a+b)+\sin a\sin(a+b)$`, r`$\cos a\sin(a+b)-\sin a\cos(a+b)$`], answer: { type: "qcm", correct: [2] }, difficulty: 2 },
    { title: r`Égalité obtenue par double calcul du produit scalaire`, prompt: r`On note $A$ le point du cercle trigonométrique d'angle $a$ et $B$ celui d'angle $a+b$. En écrivant le produit scalaire $\overrightarrow{OA}\cdot\overrightarrow{OB}$ de deux manières, on obtient :`, type: "qcm", options: [r`$\cos a\cos(a+b)-\sin a\sin(a+b)=\cos b$`, r`$\sin a\cos(a+b)+\cos a\sin(a+b)=\cos b$`, r`$\cos a\cos(a+b)+\sin a\sin(a+b)=\sin b$`, r`$\cos a\cos(a+b)+\sin a\sin(a+b)=\cos b$`], answer: { type: "qcm", correct: [3] }, difficulty: 2 },
    { title: r`Produit scalaire pour $a=\frac{\pi}{2}$ et $b=\frac{2\pi}{3}$`, prompt: r`On note $A$ le point du cercle trigonométrique d'angle $\frac{\pi}{2}$ et $B$ le point d'angle $\frac{\pi}{2}+\frac{2\pi}{3}$. Combien vaut le produit scalaire $\overrightarrow{OA}\cdot\overrightarrow{OB}$ ?`, type: "numeric", answer: { type: "numeric", value: -0.5 }, difficulty: 2 },
    { title: r`Passage de $a+b$ à $a-b$`, prompt: r`Vrai ou faux : pour obtenir les formules avec $a-b$, on remplace $b$ par $-b$ et on utilise $\cos(-b)=\cos b$ et $\sin(-b)=-\sin b$. Répondre vrai ou faux.`, type: "short", answer: { type: "short", accepted: ["vrai"] }, difficulty: 2 },
    { title: r`Développement de $\cos(a-b)$`, prompt: r`Pour tous réels $a$ et $b$, l'expression $\cos(a-b)$ est égale à :`, type: "qcm", options: [r`$\cos a\cos b-\sin a\sin b$`, r`$\cos a\cos b+\sin a\sin b$`, r`$\sin a\cos b-\cos a\sin b$`, r`$\sin a\sin b-\cos a\cos b$`], answer: { type: "qcm", correct: [1] }, difficulty: 3 },
    { title: r`Éléments de la configuration de la preuve`, prompt: r`On note $A$ le point du cercle trigonométrique d'angle $a$ et $B$ celui d'angle $a+b$ dans le repère orthonormé direct $(O;I;J)$. Parmi les affirmations suivantes, lesquelles sont vraies ? (Plusieurs réponses possibles.)`, type: "multi", options: [r`Le repère $(O;I;J)$ est orthonormé direct.`, r`Les vecteurs $\overrightarrow{OA}$ et $\overrightarrow{OB}$ ont pour norme $1$.`, r`L'angle orienté entre $\overrightarrow{OA}$ et $\overrightarrow{OB}$ a pour mesure $b$.`, r`Le produit scalaire $\overrightarrow{OA}\cdot\overrightarrow{OB}$ vaut $\sin b$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 3 },
    { title: r`Développement de $\sin(a-b)$`, prompt: r`En remplaçant $b$ par $-b$ dans la formule de $\sin(a+b)$, on obtient :`, type: "qcm", options: [r`$\sin(a-b)=\sin a\cos b+\cos a\sin b$`, r`$\sin(a-b)=\cos a\sin b-\sin a\cos b$`, r`$\sin(a-b)=\sin a\sin b-\cos a\cos b$`, r`$\sin(a-b)=\sin a\cos b-\cos a\sin b$`], answer: { type: "qcm", correct: [3] }, difficulty: 3 },
    { title: r`Produit scalaire pour $a=\frac{\pi}{4}$ et $b=\pi$`, prompt: r`On note $A$ le point du cercle trigonométrique d'angle $\frac{\pi}{4}$ et $B$ le point d'angle $\frac{5\pi}{4}$. Combien vaut le produit scalaire $\overrightarrow{OA}\cdot\overrightarrow{OB}$ ?`, type: "numeric", answer: { type: "numeric", value: -1 }, difficulty: 3 },
    { title: r`Rotation d'un quart de tour et cosinus`, prompt: r`Vrai ou faux : pour tout réel $x$, on a $\cos\left(x+\frac{\pi}{2}\right)=\sin x$. Répondre vrai ou faux.`, type: "short", answer: { type: "short", accepted: ["faux"] }, difficulty: 4 },
    { title: r`Produit scalaire de deux points donnés par leurs coordonnées`, prompt: r`On note $A$ et $B$ les points du cercle trigonométrique de coordonnées respectives $\left(\frac{1}{2}\,;\,\frac{\sqrt3}{2}\right)$ et $\left(-\frac{\sqrt3}{2}\,;\,\frac{1}{2}\right)$. Combien vaut le produit scalaire $\overrightarrow{OA}\cdot\overrightarrow{OB}$ ?`, type: "numeric", answer: { type: "numeric", value: 0 }, difficulty: 4 },
    { title: r`Rotation d'un quart de tour et sinus`, prompt: r`Quelle égalité traduit le fait qu'une rotation d'un quart de tour transforme le cosinus en sinus ?`, type: "qcm", options: [r`$\sin\left(x+\frac{\pi}{2}\right)=\cos x$`, r`$\sin\left(x+\frac{\pi}{2}\right)=-\cos x$`, r`$\cos\left(x+\frac{\pi}{2}\right)=\sin x$`, r`$\cos\left(x+\frac{\pi}{2}\right)=\cos x$`], answer: { type: "qcm", correct: [0] }, difficulty: 4 },
    { title: r`Arrondi du produit scalaire pour $a=\frac{\pi}{6}$ et $b=\frac{\pi}{4}$`, prompt: r`On note $A$ le point du cercle trigonométrique d'angle $\frac{\pi}{6}$ et $B$ le point d'angle $\frac{5\pi}{12}$. Combien vaut le produit scalaire $\overrightarrow{OA}\cdot\overrightarrow{OB}$, arrondi au centième ?`, type: "numeric", answer: { type: "numeric", value: 0.71, tolerance: 0.005 }, difficulty: 4 },
    { title: r`Expression avec un décalage de $\frac{\pi}{2}$`, prompt: r`Pour tous réels $a$ et $b$, l'expression $\cos\left(a+\frac{\pi}{2}\right)\cos b-\sin\left(a+\frac{\pi}{2}\right)\sin b$ est égale à :`, type: "qcm", options: [r`$\sin(a-b)$`, r`$\sin(a+b)$`, r`$-\sin(a+b)$`, r`$-\cos(a+b)$`], answer: { type: "qcm", correct: [2] }, difficulty: 5 },
    { title: r`Parité, imparité et formules avec $a-b$`, prompt: r`Parmi les affirmations suivantes, lesquelles sont vraies ? (Plusieurs réponses possibles.)`, type: "multi", options: [r`Pour tous réels $a$ et $b$, $\cos(a-b)=\cos a\cos b+\sin a\sin b$.`, r`Pour tous réels $a$ et $b$, $\sin(a-b)=\sin a\cos b-\cos a\sin b$.`, r`La fonction sinus est paire, c'est-à-dire $\sin(-b)=-\sin b$.`, r`Pour tout réel $b$, $\cos(-b)=\cos b$.`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 5 },
    { title: r`Retrouver $b$ à partir du produit scalaire`, prompt: r`On note $A$ le point d'angle $\frac{\pi}{6}$ et $B$ le point d'angle $\frac{\pi}{6}+b$, où $b\in\left]0\,;\,\pi\right[$. On sait que $\overrightarrow{OA}\cdot\overrightarrow{OB}=\frac{1}{2}$ et que $b$ s'écrit $\frac{\pi}{k}$ avec $k$ entier naturel non nul. Combien vaut $k$ ?`, type: "numeric", answer: { type: "numeric", value: 3 }, difficulty: 6 },
    { title: r`Configuration pour $a=\frac{\pi}{3}$ et $b=\frac{\pi}{2}$`, prompt: r`On note $A$ le point du cercle trigonométrique d'angle $a=\frac{\pi}{3}$ et $B$ le point d'angle $a+b$ avec $b=\frac{\pi}{2}$. Parmi les affirmations suivantes, lesquelles sont vraies ? (Plusieurs réponses possibles.)`, type: "multi", options: [r`$A$ a pour coordonnées $\left(\frac{1}{2}\,;\,\frac{\sqrt3}{2}\right)$.`, r`$\overrightarrow{OA}\cdot\overrightarrow{OB}=0$.`, r`$B$ a pour coordonnées $\left(\frac{\sqrt3}{2}\,;\,\frac{1}{2}\right)$.`, r`Les droites $(OA)$ et $(OB)$ sont perpendiculaires.`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 6 },
  ],
  "1re-trigonometrie-p5-s2": [
    { title: r`Formule de $\cos 2a$ par duplication`, prompt: r`En prenant $b=a$ dans la formule $\cos(a+b)=\cos a\cos b-\sin a\sin b$, on obtient :`, type: "qcm", options: [r`$\cos 2a=\cos^2 a+\sin^2 a$`, r`$\cos 2a=\cos^2 a-\sin^2 a$`, r`$\cos 2a=\sin^2 a-\cos^2 a$`, r`$\cos 2a=2\sin a\cos a$`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Formule de $\sin 2a$ par duplication`, prompt: r`En prenant $b=a$ dans la formule $\sin(a+b)=\sin a\cos b+\cos a\sin b$, on obtient :`, type: "qcm", options: [r`$\sin 2a=2\sin a$`, r`$\sin 2a=\cos^2 a-\sin^2 a$`, r`$\sin 2a=2\sin a\cos a$`, r`$\sin 2a=\sin^2 a+\cos^2 a$`], answer: { type: "qcm", correct: [2] }, difficulty: 1 },
    { title: r`Calculer $\cos\frac{2\pi}{3}$ par duplication`, prompt: r`En utilisant la formule $\cos 2a=2\cos^2 a-1$, combien vaut $\cos\frac{2\pi}{3}$ ?`, type: "numeric", answer: { type: "numeric", value: -0.5 }, difficulty: 1 },
    { title: r`Formule de $\sin^2 x$`, prompt: r`Vrai ou faux : pour tout réel $x$, on a $\sin^2 x=\frac{1-\cos 2x}{2}$. Répondre vrai ou faux.`, type: "short", answer: { type: "short", accepted: ["vrai"] }, difficulty: 1 },
    { title: r`Reconnaître $2\cos^2 a-1$`, prompt: r`Pour tout réel $a$, l'expression $2\cos^2 a-1$ est égale à :`, type: "qcm", options: [r`$\cos 2a$`, r`$\sin 2a$`, r`$-\cos 2a$`, r`$2\sin^2 a-1$`], answer: { type: "qcm", correct: [0] }, difficulty: 2 },
    { title: r`Cosinus double connaissant $\cos a$`, prompt: r`On sait que $\cos a=\frac{1}{3}$. Combien vaut $\cos 2a$ ?`, type: "qcm", options: [r`$\frac{7}{9}$`, r`$-\frac{2}{9}$`, r`$-\frac{1}{9}$`, r`$-\frac{7}{9}$`], answer: { type: "qcm", correct: [3] }, difficulty: 2 },
    { title: r`Cosinus double connaissant $\sin a$`, prompt: r`On sait que $\sin a=\frac{1}{4}$ et que $a\in\left[0\,;\frac{\pi}{2}\right]$. Combien vaut $\cos 2a$ ?`, type: "numeric", answer: { type: "numeric", value: 0.875 }, difficulty: 2 },
    { title: r`Formule de $\sin 2a$ sans le facteur 2`, prompt: r`Vrai ou faux : pour tout réel $a$, on a $\sin 2a=\sin a\cos a$. Répondre vrai ou faux.`, type: "short", answer: { type: "short", accepted: ["faux"] }, difficulty: 2 },
    { title: r`Reconnaître $\cos^2 x$`, prompt: r`Pour tout réel $x$, l'expression $\cos^2 x$ est égale à :`, type: "qcm", options: [r`$\frac{1-\cos 2x}{2}$`, r`$\frac{1+\cos 2x}{2}$`, r`$1+\cos 2x$`, r`$\frac{\cos 2x}{2}$`], answer: { type: "qcm", correct: [1] }, difficulty: 3 },
    { title: r`Égalités de duplication`, prompt: r`Parmi les égalités suivantes, lesquelles sont vraies pour tout réel $a$ ? (Plusieurs réponses possibles.)`, type: "multi", options: [r`$\cos 2a=2\cos^2 a-1$`, r`$\cos 2a=1-2\sin^2 a$`, r`$\sin 2a=2\sin a\cos a$`, r`$\cos 2a=\cos^2 a+\sin^2 a$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 3 },
    { title: r`Sinus double avec deux valeurs données`, prompt: r`On sait que $\cos a=\frac{4}{5}$ et $\sin a=\frac{3}{5}$. Combien vaut $\sin 2a$ ?`, type: "qcm", options: [r`$\frac{12}{25}$`, r`$\frac{7}{25}$`, r`$-\frac{24}{25}$`, r`$\frac{24}{25}$`], answer: { type: "qcm", correct: [3] }, difficulty: 3 },
    { title: r`Calculer $2\sin\frac{\pi}{8}\cos\frac{\pi}{8}$`, prompt: r`En utilisant la formule de duplication, combien vaut $2\sin\frac{\pi}{8}\cos\frac{\pi}{8}$, arrondi au centième ?`, type: "numeric", answer: { type: "numeric", value: 0.71, tolerance: 0.005 }, difficulty: 3 },
    { title: r`Différence $\cos^2 x-\sin^2 x$`, prompt: r`Vrai ou faux : pour tout réel $x$, on a $\cos^2 x-\sin^2 x=\cos 2x$. Répondre vrai ou faux.`, type: "short", answer: { type: "short", accepted: ["vrai"] }, difficulty: 4 },
    { title: r`Sinus double connaissant $\cos x$`, prompt: r`On sait que $\cos x=\frac{1}{4}$ et que $x\in\left[0\,;\frac{\pi}{2}\right]$. Combien vaut $\sin 2x$, arrondi au centième ?`, type: "numeric", answer: { type: "numeric", value: 0.48, tolerance: 0.005 }, difficulty: 4 },
    { title: r`Cosinus carré connaissant $\cos 2x$`, prompt: r`On sait que $\cos 2x=\frac{1}{3}$. Combien vaut $\cos^2 x$ ?`, type: "qcm", options: [r`$\frac{1}{3}$`, r`$\frac{1}{6}$`, r`$\frac{2}{3}$`, r`$\frac{4}{3}$`], answer: { type: "qcm", correct: [2] }, difficulty: 4 },
    { title: r`Sinus de $2x$ pour $x$ obtus`, prompt: r`On sait que $\sin x=\frac{3}{5}$ et que $x\in\left[\frac{\pi}{2}\,;\pi\right]$. Combien vaut $\sin 2x$ ?`, type: "numeric", answer: { type: "numeric", value: -0.96 }, difficulty: 4 },
    { title: r`Simplifier $\cos^4 x-\sin^4 x$`, prompt: r`Pour tout réel $x$, l'expression $\cos^4 x-\sin^4 x$ est égale à :`, type: "qcm", options: [r`$\cos 2x$`, r`$\sin 2x$`, r`$1$`, r`$\cos^2 2x$`], answer: { type: "qcm", correct: [0] }, difficulty: 5 },
    { title: r`Formules de $\cos^2 x$ et $\sin^2 x$`, prompt: r`Parmi les égalités suivantes, lesquelles sont vraies pour tout réel $x$ ? (Plusieurs réponses possibles.)`, type: "multi", options: [r`$\cos^2 x=\frac{1+\cos 2x}{2}$`, r`$\sin^2 x=\frac{1-\cos 2x}{2}$`, r`$\cos 2x=1-2\cos^2 x$`, r`$\sin 2x=2\sin x\cos x$`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 5 },
    { title: r`Retrouver $\sin 2a$ à partir de $\sin a+\cos a$`, prompt: r`On sait que $\sin a+\cos a=\frac{1}{2}$. Combien vaut $\sin 2a$ ?`, type: "numeric", answer: { type: "numeric", value: -0.75 }, difficulty: 6 },
    { title: r`Vérifications pour $\cos a=\frac{3}{5}$ et $\sin a=\frac{4}{5}$`, prompt: r`On sait que $\cos a=\frac{3}{5}$ et $\sin a=\frac{4}{5}$. Parmi les affirmations suivantes, lesquelles sont vraies ? (Plusieurs réponses possibles.)`, type: "multi", options: [r`$\cos 2a=-\frac{7}{25}$`, r`$\sin 2a=\frac{24}{25}$`, r`$\cos^2 a=\frac{1+\cos 2a}{2}$`, r`$\sin 2a=\frac{12}{25}$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 6 },
  ],
  "1re-trigonometrie-p5-s3": [
    { title: r`Décomposer $\frac{11\pi}{12}$`, prompt: r`Pour calculer $\cos\frac{11\pi}{12}$ avec les formules d'addition, quelle décomposition peut-on utiliser ?`, type: "qcm", options: [r`$\frac{11\pi}{12}=\frac{\pi}{3}+\frac{\pi}{4}$`, r`$\frac{11\pi}{12}=\frac{2\pi}{3}+\frac{\pi}{4}$`, r`$\frac{11\pi}{12}=\frac{\pi}{2}+\frac{\pi}{4}$`, r`$\frac{11\pi}{12}=\frac{5\pi}{6}+\frac{\pi}{4}$`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Valeur exacte de $\cos\frac{5\pi}{12}$`, prompt: r`La valeur exacte de $\cos\frac{5\pi}{12}$ est :`, type: "qcm", options: [r`$\frac{\sqrt6+\sqrt2}{4}$`, r`$\frac{\sqrt2-\sqrt6}{4}$`, r`$\frac{\sqrt6-\sqrt2}{4}$`, r`$\frac{\sqrt3+1}{4}$`], answer: { type: "qcm", correct: [2] }, difficulty: 1 },
    { title: r`Arrondi de $\sin\frac{7\pi}{12}$`, prompt: r`En écrivant $\frac{7\pi}{12}=\frac{\pi}{3}+\frac{\pi}{4}$, combien vaut $\sin\frac{7\pi}{12}$, arrondi au centième ?`, type: "numeric", answer: { type: "numeric", value: 0.97, tolerance: 0.005 }, difficulty: 1 },
    { title: r`Décomposition de $\frac{5\pi}{12}$`, prompt: r`Vrai ou faux : pour calculer $\sin\frac{5\pi}{12}$, on peut écrire $\frac{5\pi}{12}=\frac{\pi}{6}+\frac{\pi}{4}$. Répondre vrai ou faux.`, type: "short", answer: { type: "short", accepted: ["vrai"] }, difficulty: 1 },
    { title: r`Valeur exacte de $\sin\frac{11\pi}{12}$`, prompt: r`La valeur exacte de $\sin\frac{11\pi}{12}$ est :`, type: "qcm", options: [r`$\frac{\sqrt6-\sqrt2}{4}$`, r`$\frac{\sqrt6+\sqrt2}{4}$`, r`$\frac{\sqrt2-\sqrt6}{4}$`, r`$\frac{1-\sqrt3}{4}$`], answer: { type: "qcm", correct: [0] }, difficulty: 2 },
    { title: r`Valeur exacte de $\cos\frac{11\pi}{12}$`, prompt: r`La valeur exacte de $\cos\frac{11\pi}{12}$ est :`, type: "qcm", options: [r`$\frac{\sqrt6+\sqrt2}{4}$`, r`$\frac{\sqrt6-\sqrt2}{4}$`, r`$\frac{\sqrt2-\sqrt6}{4}$`, r`$-\frac{\sqrt6+\sqrt2}{4}$`], answer: { type: "qcm", correct: [3] }, difficulty: 2 },
    { title: r`Arrondi de $\cos\frac{13\pi}{12}$`, prompt: r`En écrivant $\frac{13\pi}{12}=\frac{3\pi}{4}+\frac{\pi}{3}$, combien vaut $\cos\frac{13\pi}{12}$, arrondi au centième ?`, type: "numeric", answer: { type: "numeric", value: -0.97, tolerance: 0.005 }, difficulty: 2 },
    { title: r`Décomposition erronée de $\frac{11\pi}{12}$`, prompt: r`Vrai ou faux : on a $\cos\frac{11\pi}{12}=\cos\frac{\pi}{3}\cos\frac{\pi}{4}-\sin\frac{\pi}{3}\sin\frac{\pi}{4}$. Répondre vrai ou faux.`, type: "short", answer: { type: "short", accepted: ["faux"] }, difficulty: 2 },
    { title: r`Valeur exacte de $\sin\frac{13\pi}{12}$`, prompt: r`La valeur exacte de $\sin\frac{13\pi}{12}$ est :`, type: "qcm", options: [r`$\frac{\sqrt6+\sqrt2}{4}$`, r`$\frac{\sqrt6-\sqrt2}{4}$`, r`$\frac{\sqrt2-\sqrt6}{4}$`, r`$-\frac{\sqrt6+\sqrt2}{4}$`], answer: { type: "qcm", correct: [2] }, difficulty: 3 },
    { title: r`Décompositions en angles remarquables`, prompt: r`Parmi les décompositions suivantes, lesquelles sont correctes ? (Plusieurs réponses possibles.)`, type: "multi", options: [r`$\frac{5\pi}{12}=\frac{\pi}{6}+\frac{\pi}{4}$`, r`$\frac{11\pi}{12}=\frac{2\pi}{3}+\frac{\pi}{4}$`, r`$\frac{13\pi}{12}=\frac{3\pi}{4}+\frac{\pi}{3}$`, r`$\frac{7\pi}{12}=\frac{\pi}{2}+\frac{\pi}{3}$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 3 },
    { title: r`Valeur exacte de $\sin\frac{17\pi}{12}$`, prompt: r`En écrivant $\frac{17\pi}{12}=\frac{7\pi}{6}+\frac{\pi}{4}$, la valeur exacte de $\sin\frac{17\pi}{12}$ est :`, type: "qcm", options: [r`$-\frac{\sqrt6+\sqrt2}{4}$`, r`$\frac{\sqrt6+\sqrt2}{4}$`, r`$\frac{\sqrt6-\sqrt2}{4}$`, r`$-\frac{\sqrt6-\sqrt2}{4}$`], answer: { type: "qcm", correct: [0] }, difficulty: 3 },
    { title: r`Arrondi de $\cos\frac{17\pi}{12}$`, prompt: r`En écrivant $\frac{17\pi}{12}=\frac{7\pi}{6}+\frac{\pi}{4}$, combien vaut $\cos\frac{17\pi}{12}$, arrondi au centième ?`, type: "numeric", answer: { type: "numeric", value: -0.26, tolerance: 0.005 }, difficulty: 3 },
    { title: r`Propriété $\sin(\pi+x)=-\sin x$`, prompt: r`Vrai ou faux : pour tout réel $x$, on a $\sin(\pi+x)=-\sin x$ ; ainsi $\sin\frac{13\pi}{12}=-\sin\frac{\pi}{12}$. Répondre vrai ou faux.`, type: "short", answer: { type: "short", accepted: ["vrai"] }, difficulty: 4 },
    { title: r`Somme $\sin\frac{17\pi}{12}+\sin\frac{7\pi}{12}$`, prompt: r`Combien vaut $\sin\frac{17\pi}{12}+\sin\frac{7\pi}{12}$ ?`, type: "numeric", answer: { type: "numeric", value: 0 }, difficulty: 4 },
    { title: r`Angle dont le cosinus vaut $\frac{\sqrt6-\sqrt2}{4}$`, prompt: r`Quel réel $x$ de l'intervalle $\left[0\,;\,\pi\right]$ vérifie $\cos x=\frac{\sqrt6-\sqrt2}{4}$ ?`, type: "qcm", options: [r`$\frac{\pi}{12}$`, r`$\frac{5\pi}{12}$`, r`$\frac{7\pi}{12}$`, r`$\frac{11\pi}{12}$`], answer: { type: "qcm", correct: [1] }, difficulty: 4 },
    { title: r`Expression trigonométrique pour $\frac{7\pi}{12}$ et $\frac{\pi}{12}$`, prompt: r`Combien vaut $\cos\frac{7\pi}{12}\cos\frac{\pi}{12}-\sin\frac{7\pi}{12}\sin\frac{\pi}{12}$ ?`, type: "numeric", answer: { type: "numeric", value: -0.5 }, difficulty: 4 },
    { title: r`Égalité vraie parmi quatre valeurs exactes`, prompt: r`Parmi les égalités suivantes, laquelle est vraie ?`, type: "qcm", options: [r`$\cos\frac{11\pi}{12}=\frac{\sqrt6-\sqrt2}{4}$`, r`$\sin\frac{13\pi}{12}=\frac{\sqrt6-\sqrt2}{4}$`, r`$\cos\frac{7\pi}{12}=\frac{\sqrt6-\sqrt2}{4}$`, r`$\sin\frac{11\pi}{12}=\frac{\sqrt6-\sqrt2}{4}$`], answer: { type: "qcm", correct: [3] }, difficulty: 5 },
    { title: r`Valeurs exactes pour $\frac{13\pi}{12}$ et $\frac{17\pi}{12}$`, prompt: r`Parmi les égalités suivantes, lesquelles sont vraies ? (Plusieurs réponses possibles.)`, type: "multi", options: [r`$\cos\frac{13\pi}{12}=-\frac{\sqrt6+\sqrt2}{4}$`, r`$\sin\frac{17\pi}{12}=-\frac{\sqrt6+\sqrt2}{4}$`, r`$\cos\frac{17\pi}{12}=\frac{\sqrt6-\sqrt2}{4}$`, r`$\sin\frac{13\pi}{12}=\frac{\sqrt2-\sqrt6}{4}$`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 5 },
    { title: r`Expression trigonométrique pour $\frac{11\pi}{12}$ et $\frac{\pi}{12}$`, prompt: r`Combien vaut $\cos\frac{11\pi}{12}\cos\frac{\pi}{12}-\sin\frac{11\pi}{12}\sin\frac{\pi}{12}$ ?`, type: "numeric", answer: { type: "numeric", value: -1 }, difficulty: 6 },
    { title: r`Synthèse autour de $x=\frac{13\pi}{12}$`, prompt: r`On pose $x=\frac{13\pi}{12}$. Parmi les affirmations suivantes, lesquelles sont vraies ? (Plusieurs réponses possibles.)`, type: "multi", options: [r`$\cos x=-\frac{\sqrt6+\sqrt2}{4}$`, r`$\sin x=\frac{\sqrt2-\sqrt6}{4}$`, r`$x=\pi+\frac{\pi}{12}$`, r`$\cos x+\sin x=\frac{\sqrt6}{2}$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 6 },
  ],
  "1re-trigonometrie-p5-s4": [
    { title: r`Produit de deux cosinus`, prompt: r`Pour tous réels $a$ et $b$, le produit $\cos a\cos b$ est égal à :`, type: "qcm", options: [r`$\frac{\cos(a+b)-\cos(a-b)}{2}$`, r`$\frac{\sin(a+b)+\sin(a-b)}{2}$`, r`$\frac{\cos(a+b)+\cos(a-b)}{2}$`, r`$\frac{\cos(a-b)-\cos(a+b)}{2}$`], answer: { type: "qcm", correct: [2] }, difficulty: 1 },
    { title: r`Produit de deux sinus`, prompt: r`Pour tous réels $a$ et $b$, le produit $\sin a\sin b$ est égal à :`, type: "qcm", options: [r`$\frac{\cos(a+b)+\cos(a-b)}{2}$`, r`$\frac{\cos(a+b)-\cos(a-b)}{2}$`, r`$\frac{\sin(a+b)-\sin(a-b)}{2}$`, r`$\frac{\cos(a-b)-\cos(a+b)}{2}$`], answer: { type: "qcm", correct: [3] }, difficulty: 1 },
    { title: r`Calculer $\cos\frac{\pi}{4}\cos\frac{\pi}{4}$`, prompt: r`Combien vaut le produit $\cos\frac{\pi}{4}\cos\frac{\pi}{4}$ ?`, type: "numeric", answer: { type: "numeric", value: 0.5 }, difficulty: 1 },
    { title: r`Formule de $\cos a\cos b$`, prompt: r`Vrai ou faux : pour tous réels $a$ et $b$, on a $\cos a\cos b=\frac{\cos(a+b)+\cos(a-b)}{2}$. Répondre vrai ou faux.`, type: "short", answer: { type: "short", accepted: ["vrai"] }, difficulty: 1 },
    { title: r`Produit $\sin a\cos b$`, prompt: r`Pour tous réels $a$ et $b$, le produit $\sin a\cos b$ est égal à :`, type: "qcm", options: [r`$\frac{\sin(a+b)+\sin(a-b)}{2}$`, r`$\frac{\sin(a+b)-\sin(a-b)}{2}$`, r`$\frac{\cos(a+b)+\cos(a-b)}{2}$`, r`$\frac{\cos(a-b)-\cos(a+b)}{2}$`], answer: { type: "qcm", correct: [0] }, difficulty: 2 },
    { title: r`Reconnaître $\sin a\sin b$`, prompt: r`Pour tous réels $a$ et $b$, l'expression $\frac{\cos(a-b)-\cos(a+b)}{2}$ est égale à :`, type: "qcm", options: [r`$\cos a\cos b$`, r`$\sin a\cos b$`, r`$\cos a\sin b$`, r`$\sin a\sin b$`], answer: { type: "qcm", correct: [3] }, difficulty: 2 },
    { title: r`Calculer $\sin\frac{\pi}{3}\cos\frac{\pi}{6}$`, prompt: r`Combien vaut le produit $\sin\frac{\pi}{3}\cos\frac{\pi}{6}$ ?`, type: "numeric", answer: { type: "numeric", value: 0.75 }, difficulty: 2 },
    { title: r`Formule de $\sin a\cos b$`, prompt: r`Vrai ou faux : pour tous réels $a$ et $b$, on a $\sin a\cos b=\frac{\sin(a+b)+\sin(a-b)}{2}$. Répondre vrai ou faux.`, type: "short", answer: { type: "short", accepted: ["vrai"] }, difficulty: 2 },
    { title: r`Produit $\cos a\sin b$`, prompt: r`Pour tous réels $a$ et $b$, le produit $\cos a\sin b$ est égal à :`, type: "qcm", options: [r`$\frac{\sin(a+b)+\sin(a-b)}{2}$`, r`$\frac{\sin(a+b)-\sin(a-b)}{2}$`, r`$\frac{\sin(a-b)-\sin(a+b)}{2}$`, r`$\frac{\cos(a-b)-\cos(a+b)}{2}$`], answer: { type: "qcm", correct: [1] }, difficulty: 3 },
    { title: r`Formules de produit`, prompt: r`Parmi les égalités suivantes, lesquelles sont vraies pour tous réels $a$ et $b$ ? (Plusieurs réponses possibles.)`, type: "multi", options: [r`$\cos a\cos b=\frac{\cos(a+b)+\cos(a-b)}{2}$`, r`$\sin a\sin b=\frac{\cos(a-b)-\cos(a+b)}{2}$`, r`$\sin a\cos b=\frac{\sin(a+b)+\sin(a-b)}{2}$`, r`$\cos a\sin b=\frac{\sin(a+b)+\sin(a-b)}{2}$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 3 },
    { title: r`Calculer $\sin\frac{5\pi}{12}\sin\frac{\pi}{12}$`, prompt: r`Combien vaut le produit $\sin\frac{5\pi}{12}\sin\frac{\pi}{12}$ ?`, type: "qcm", options: [r`$-\frac{1}{4}$`, r`$\frac{1}{2}$`, r`$\frac{1}{4}$`, r`$\frac{\sqrt3}{4}$`], answer: { type: "qcm", correct: [2] }, difficulty: 3 },
    { title: r`Calculer $\cos\frac{7\pi}{12}\cos\frac{\pi}{12}$`, prompt: r`Combien vaut le produit $\cos\frac{7\pi}{12}\cos\frac{\pi}{12}$ ?`, type: "numeric", answer: { type: "numeric", value: -0.25 }, difficulty: 3 },
    { title: r`Arrondi de $\sin\frac{7\pi}{12}\cos\frac{\pi}{12}$`, prompt: r`Combien vaut le produit $\sin\frac{7\pi}{12}\cos\frac{\pi}{12}$, arrondi au centième ?`, type: "numeric", answer: { type: "numeric", value: 0.93, tolerance: 0.005 }, difficulty: 4 },
    { title: r`Signe de la formule $\sin a\sin b$`, prompt: r`Vrai ou faux : pour tous réels $a$ et $b$, on a $\sin a\sin b=\frac{\cos(a+b)-\cos(a-b)}{2}$. Répondre vrai ou faux.`, type: "short", answer: { type: "short", accepted: ["faux"] }, difficulty: 4 },
    { title: r`Égalités de produit à vérifier`, prompt: r`Parmi les égalités suivantes, lesquelles sont vraies pour tous réels $a$ et $b$ ? (Plusieurs réponses possibles.)`, type: "multi", options: [r`$\cos a\sin b=\frac{\sin(a+b)-\sin(a-b)}{2}$`, r`$\sin a\sin b=\frac{\cos(a-b)-\cos(a+b)}{2}$`, r`$\sin a\cos b=\frac{\sin(a+b)-\sin(a-b)}{2}$`, r`$\cos a\cos b=\frac{\cos(a+b)+\cos(a-b)}{2}$`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 4 },
    { title: r`Produit $\cos\left(x+\frac{\pi}{3}\right)\cos\left(x-\frac{\pi}{3}\right)$`, prompt: r`Pour tout réel $x$, l'expression $\cos\left(x+\frac{\pi}{3}\right)\cos\left(x-\frac{\pi}{3}\right)$ est égale à :`, type: "qcm", options: [r`$\frac{1}{2}\cos 2x+\frac{1}{4}$`, r`$\frac{1}{2}\cos 2x-\frac{1}{4}$`, r`$\cos 2x-\frac{1}{4}$`, r`$\frac{1}{2}\cos 2x-\frac{1}{2}$`], answer: { type: "qcm", correct: [1] }, difficulty: 4 },
    { title: r`Arrondi de $\cos\frac{5\pi}{12}\sin\frac{\pi}{12}$`, prompt: r`Combien vaut le produit $\cos\frac{5\pi}{12}\sin\frac{\pi}{12}$, arrondi au centième ?`, type: "numeric", answer: { type: "numeric", value: 0.07, tolerance: 0.005 }, difficulty: 5 },
    { title: r`Formules de produit avec le facteur 2`, prompt: r`Parmi les égalités suivantes, lesquelles sont vraies pour tous réels $a$ et $b$ ? (Plusieurs réponses possibles.)`, type: "multi", options: [r`$2\cos a\cos b=\cos(a+b)+\cos(a-b)$`, r`$2\sin a\sin b=\cos(a-b)-\cos(a+b)$`, r`$2\sin a\cos b=\sin(a+b)-\sin(a-b)$`, r`$2\cos a\sin b=\sin(a+b)-\sin(a-b)$`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 5 },
    { title: r`Produit $\cos(a+b)\cos(a-b)$`, prompt: r`Pour tous réels $a$ et $b$, le produit $\cos(a+b)\cos(a-b)$ est égal à :`, type: "qcm", options: [r`$\frac{\cos 2a-\cos 2b}{2}$`, r`$\frac{\sin 2a+\sin 2b}{2}$`, r`$\cos 2a+\cos 2b$`, r`$\frac{\cos 2a+\cos 2b}{2}$`], answer: { type: "qcm", correct: [3] }, difficulty: 6 },
    { title: r`Arrondi de $\cos\frac{\pi}{8}\sin\frac{\pi}{8}$`, prompt: r`Combien vaut le produit $\cos\frac{\pi}{8}\sin\frac{\pi}{8}$, arrondi au centième ?`, type: "numeric", answer: { type: "numeric", value: 0.35, tolerance: 0.005 }, difficulty: 6 },
  ],
  "1re-trigonometrie-p6-s0": [
    { title: r`Définition de la tangente`, prompt: r`Pour $x\not\equiv\frac{\pi}{2}\pmod{\pi}$, la tangente de $x$ est définie par :`, type: "qcm", options: [r`$\tan x=\frac{\cos x}{\sin x}$`, r`$\tan x=\frac{\sin x}{\cos x}$`, r`$\tan x=\frac{1}{\cos x}$`, r`$\tan x=-\frac{\sin x}{\cos x}$`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Valeur de $\tan 0$`, prompt: r`Combien vaut $\tan 0$ ?`, type: "numeric", answer: { type: "numeric", value: 0 }, difficulty: 1 },
    { title: r`Valeur de $\tan\frac{\pi}{3}$`, prompt: r`Combien vaut $\tan\frac{\pi}{3}$ ?`, type: "qcm", options: [r`$1$`, r`$\frac{\sqrt3}{3}$`, r`$\sqrt3$`, r`$0$`], answer: { type: "qcm", correct: [2] }, difficulty: 1 },
    { title: r`Valeur de $\tan\frac{\pi}{4}$`, prompt: r`Vrai ou faux : on a $\tan\frac{\pi}{4}=1$. Répondre vrai ou faux.`, type: "short", answer: { type: "short", accepted: ["vrai"] }, difficulty: 1 },
    { title: r`Arrondi de $\tan\frac{\pi}{6}$`, prompt: r`Combien vaut $\tan\frac{\pi}{6}$, arrondi au centième ?`, type: "numeric", answer: { type: "numeric", value: 0.58, tolerance: 0.005 }, difficulty: 2 },
    { title: r`Domaine de définition de la tangente`, prompt: r`La tangente $\tan x$ est définie pour les réels $x$ tels que :`, type: "qcm", options: [r`$x\ne k\pi$ avec $k\in\mathbb{Z}$`, r`$x\ne\frac{\pi}{2}+k\pi$ avec $k\in\mathbb{Z}$`, r`$x\ne\frac{\pi}{2}+2k\pi$ avec $k\in\mathbb{Z}$`, r`$x\ne\frac{\pi}{4}+k\pi$ avec $k\in\mathbb{Z}$`], answer: { type: "qcm", correct: [1] }, difficulty: 2 },
    { title: r`Arrondi de $\tan\left(-\frac{\pi}{3}\right)$`, prompt: r`Combien vaut $\tan\left(-\frac{\pi}{3}\right)$, arrondi au centième ?`, type: "numeric", answer: { type: "numeric", value: -1.73, tolerance: 0.005 }, difficulty: 2 },
    { title: r`Période de la tangente`, prompt: r`Vrai ou faux : pour tout réel $x$ où elle est définie, $\tan(x+\pi)=\tan x$. Répondre vrai ou faux.`, type: "short", answer: { type: "short", accepted: ["vrai"] }, difficulty: 2 },
    { title: r`Formule de $\tan 2a$`, prompt: r`Pour tout réel $a$ où les tangentes sont définies, $\tan 2a$ est égal à :`, type: "qcm", options: [r`$\frac{2\tan a}{1+\tan^2 a}$`, r`$2\tan a$`, r`$\frac{1-\tan^2 a}{2\tan a}$`, r`$\frac{2\tan a}{1-\tan^2 a}$`], answer: { type: "qcm", correct: [3] }, difficulty: 3 },
    { title: r`Valeurs remarquables de la tangente`, prompt: r`Parmi les égalités suivantes, lesquelles sont vraies ? (Plusieurs réponses possibles.)`, type: "multi", options: [r`$\tan 0=0$`, r`$\tan\frac{\pi}{6}=\frac{\sqrt3}{3}$`, r`$\tan\frac{\pi}{4}=1$`, r`$\tan\frac{\pi}{3}=\frac{\sqrt3}{3}$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 3 },
    { title: r`Formule de $\tan(a+b)$`, prompt: r`Pour tous réels $a$ et $b$ où les tangentes sont définies et $1-\tan a\tan b\ne0$, $\tan(a+b)$ est égal à :`, type: "qcm", options: [r`$\frac{\tan a-\tan b}{1+\tan a\tan b}$`, r`$\frac{\tan a+\tan b}{1+\tan a\tan b}$`, r`$\frac{\tan a+\tan b}{1-\tan a\tan b}$`, r`$\frac{\tan a-\tan b}{1-\tan a\tan b}$`], answer: { type: "qcm", correct: [2] }, difficulty: 3 },
    { title: r`Arrondi de $\tan\frac{5\pi}{12}$`, prompt: r`En écrivant $\frac{5\pi}{12}=\frac{\pi}{6}+\frac{\pi}{4}$, combien vaut $\tan\frac{5\pi}{12}$, arrondi au centième ?`, type: "numeric", answer: { type: "numeric", value: 3.73, tolerance: 0.005 }, difficulty: 3 },
    { title: r`Lien entre tangente et cosinus`, prompt: r`Vrai ou faux : pour tout réel $x$ où $\tan x$ est définie, on a $1+\tan^2 x=\frac{1}{\cos^2 x}$. Répondre vrai ou faux.`, type: "short", answer: { type: "short", accepted: ["vrai"] }, difficulty: 4 },
    { title: r`Propriétés de la tangente`, prompt: r`Parmi les égalités suivantes, lesquelles sont vraies là où les tangentes sont définies ? (Plusieurs réponses possibles.)`, type: "multi", options: [r`$\tan(a-b)=\frac{\tan a-\tan b}{1+\tan a\tan b}$`, r`$\tan 2a=\frac{2\tan a}{1-\tan^2 a}$`, r`$\tan(-x)=\tan x$`, r`$\tan(x+\pi)=\tan x$`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 4 },
    { title: r`Tangente connaissant le cosinus`, prompt: r`On sait que $\cos x=\frac{1}{3}$ et que $\sin x>0$. Combien vaut $\tan x$ ?`, type: "qcm", options: [r`$\sqrt2$`, r`$2\sqrt2$`, r`$\frac{2\sqrt2}{3}$`, r`$\frac{\sqrt2}{4}$`], answer: { type: "qcm", correct: [1] }, difficulty: 4 },
    { title: r`Calculer $\tan 2x$ connaissant $\tan x$`, prompt: r`On sait que $\tan x=2$. Combien vaut $\tan 2x$ ?`, type: "qcm", options: [r`$-\frac{4}{3}$`, r`$\frac{4}{3}$`, r`$-\frac{3}{4}$`, r`$4$`], answer: { type: "qcm", correct: [0] }, difficulty: 4 },
    { title: r`Arrondi du cosinus connaissant la tangente`, prompt: r`On sait que $\tan x=2$ et que $x\in\left]\pi\,;\,\frac{3\pi}{2}\right[$. Combien vaut $\cos x$, arrondi au centième ?`, type: "numeric", answer: { type: "numeric", value: -0.45, tolerance: 0.005 }, difficulty: 5 },
    { title: r`Formule de $\tan(a-b)$`, prompt: r`Pour tous réels $a$ et $b$ où les tangentes sont définies et $1+\tan a\tan b\ne0$, $\tan(a-b)$ est égal à :`, type: "qcm", options: [r`$\frac{\tan a+\tan b}{1-\tan a\tan b}$`, r`$\frac{\tan a-\tan b}{1-\tan a\tan b}$`, r`$\frac{\tan a+\tan b}{1+\tan a\tan b}$`, r`$\frac{\tan a-\tan b}{1+\tan a\tan b}$`], answer: { type: "qcm", correct: [3] }, difficulty: 5 },
    { title: r`Définition, parité et formule fondamentale`, prompt: r`Parmi les affirmations suivantes, lesquelles sont vraies là où les tangentes sont définies ? (Plusieurs réponses possibles.)`, type: "multi", options: [r`$\tan x=\frac{\sin x}{\cos x}$`, r`$1+\tan^2 x=\frac{1}{\cos^2 x}$`, r`$\tan(-x)=-\tan x$`, r`$\tan(\pi-x)=\tan x$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 6 },
    { title: r`Arrondi de $\tan\frac{\pi}{12}$`, prompt: r`En écrivant $\frac{\pi}{12}=\frac{\pi}{4}-\frac{\pi}{6}$, combien vaut $\tan\frac{\pi}{12}$, arrondi au centième ?`, type: "numeric", answer: { type: "numeric", value: 0.27, tolerance: 0.005 }, difficulty: 6 },
  ],
  "1re-trigonometrie-p6-s1": [
    { title: r`Solutions de $\tan x=\tan\alpha$`, prompt: r`Pour un réel $\alpha$ donné, les solutions de l'équation $\tan x=\tan\alpha$ sont :`, type: "qcm", options: [r`$x=\alpha+2n\pi$, $n\in\mathbb{Z}$`, r`$x=-\alpha+n\pi$, $n\in\mathbb{Z}$`, r`$x=\alpha+n\pi$, $n\in\mathbb{Z}$`, r`$x=\alpha+\frac{n\pi}{2}$, $n\in\mathbb{Z}$`], answer: { type: "qcm", correct: [2] }, difficulty: 1 },
    { title: r`Plus petite solution positive de $\tan x=1$`, prompt: r`La plus petite solution strictement positive de $\tan x=1$ s'écrit $\frac{\pi}{k}$ avec $k$ entier naturel non nul. Combien vaut $k$ ?`, type: "numeric", answer: { type: "numeric", value: 4 }, difficulty: 1 },
    { title: r`Solutions de $\tan x=0$`, prompt: r`Les solutions de l'équation $\tan x=0$ sont :`, type: "qcm", options: [r`$x=\frac{\pi}{2}+n\pi$, $n\in\mathbb{Z}$`, r`$x=n\pi$, $n\in\mathbb{Z}$`, r`$x=2n\pi$, $n\in\mathbb{Z}$`, r`$x=\frac{\pi}{4}+n\pi$, $n\in\mathbb{Z}$`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Solutions de $\tan x=1$`, prompt: r`Vrai ou faux : les solutions de l'équation $\tan x=1$ sont $x=\frac{\pi}{4}+n\pi$, $n\in\mathbb{Z}$. Répondre vrai ou faux.`, type: "short", answer: { type: "short", accepted: ["vrai"] }, difficulty: 1 },
    { title: r`Solutions de $\tan x=\sqrt3$`, prompt: r`Les solutions de l'équation $\tan x=\sqrt3$ sont :`, type: "qcm", options: [r`$x=\frac{\pi}{6}+n\pi$, $n\in\mathbb{Z}$`, r`$x=\frac{2\pi}{3}+n\pi$, $n\in\mathbb{Z}$`, r`$x=\frac{\pi}{3}+2n\pi$, $n\in\mathbb{Z}$`, r`$x=\frac{\pi}{3}+n\pi$, $n\in\mathbb{Z}$`], answer: { type: "qcm", correct: [3] }, difficulty: 2 },
    { title: r`Solution de $\tan x=-1$ dans un intervalle`, prompt: r`Dans l'intervalle $\left]-\frac{\pi}{2}\,;\,\frac{\pi}{2}\right[$, l'équation $\tan x=-1$ a pour solution :`, type: "qcm", options: [r`$\frac{\pi}{4}$`, r`$\frac{3\pi}{4}$`, r`$-\frac{\pi}{4}$`, r`$-\frac{\pi}{3}$`], answer: { type: "qcm", correct: [2] }, difficulty: 2 },
    { title: r`Plus petite solution positive de $\tan x=-1$`, prompt: r`La plus petite solution strictement positive de $\tan x=-1$ s'écrit $\frac{k\pi}{4}$ avec $k$ entier naturel non nul. Combien vaut $k$ ?`, type: "numeric", answer: { type: "numeric", value: 3 }, difficulty: 2 },
    { title: r`Période dans les solutions de $\tan x=\sqrt3$`, prompt: r`Vrai ou faux : les solutions de l'équation $\tan x=\sqrt3$ sont $x=\frac{\pi}{3}+2n\pi$, $n\in\mathbb{Z}$. Répondre vrai ou faux.`, type: "short", answer: { type: "short", accepted: ["faux"] }, difficulty: 2 },
    { title: r`Solutions de $\tan x=-\frac{1}{\sqrt3}$`, prompt: r`Les solutions de l'équation $\tan x=-\frac{1}{\sqrt3}$ sont :`, type: "qcm", options: [r`$x=-\frac{\pi}{6}+n\pi$, $n\in\mathbb{Z}$`, r`$x=-\frac{\pi}{3}+n\pi$, $n\in\mathbb{Z}$`, r`$x=\frac{\pi}{6}+n\pi$, $n\in\mathbb{Z}$`, r`$x=-\frac{\pi}{6}+2n\pi$, $n\in\mathbb{Z}$`], answer: { type: "qcm", correct: [0] }, difficulty: 3 },
    { title: r`Tester $x=\frac{\pi}{4}$ dans plusieurs équations`, prompt: r`Parmi les équations suivantes, lesquelles admettent $x=\frac{\pi}{4}$ comme solution ? (Plusieurs réponses possibles.)`, type: "multi", options: [r`$\tan x=1$`, r`$\tan 2x=1$`, r`$\tan(x+\pi)=1$`, r`$\tan(-x)=-1$`], answer: { type: "multi", correct: [0, 2, 3] }, difficulty: 3 },
    { title: r`Résoudre $\tan\left(x+\frac{\pi}{3}\right)=\sqrt3$`, prompt: r`Les solutions de l'équation $\tan\left(x+\frac{\pi}{3}\right)=\sqrt3$ sont :`, type: "qcm", options: [r`$x=n\pi$, $n\in\mathbb{Z}$`, r`$x=\frac{2\pi}{3}+n\pi$, $n\in\mathbb{Z}$`, r`$x=\frac{\pi}{3}+n\pi$, $n\in\mathbb{Z}$`, r`$x=-\frac{\pi}{3}+n\pi$, $n\in\mathbb{Z}$`], answer: { type: "qcm", correct: [0] }, difficulty: 3 },
    { title: r`Plus petite solution positive de $\tan 2x=1$`, prompt: r`La plus petite solution strictement positive de $\tan 2x=1$ s'écrit $\frac{\pi}{k}$ avec $k$ entier naturel non nul. Combien vaut $k$ ?`, type: "numeric", answer: { type: "numeric", value: 8 }, difficulty: 3 },
    { title: r`Solutions de $\tan x=\frac{\sqrt3}{3}$`, prompt: r`Vrai ou faux : les solutions de l'équation $\tan x=\frac{\sqrt3}{3}$ sont $x=\frac{\pi}{6}+n\pi$, $n\in\mathbb{Z}$. Répondre vrai ou faux.`, type: "short", answer: { type: "short", accepted: ["vrai"] }, difficulty: 4 },
    { title: r`Écritures des solutions de $\tan x=-\sqrt3$`, prompt: r`Parmi les écritures suivantes, lesquelles décrivent l'ensemble des solutions de $\tan x=-\sqrt3$ ? (Plusieurs réponses possibles.)`, type: "multi", options: [r`$x=-\frac{\pi}{3}+n\pi$, $n\in\mathbb{Z}$`, r`$x=\frac{2\pi}{3}+n\pi$, $n\in\mathbb{Z}$`, r`$x=\frac{\pi}{3}+n\pi$, $n\in\mathbb{Z}$`, r`$x=-\frac{\pi}{3}+2n\pi$, $n\in\mathbb{Z}$`], answer: { type: "multi", correct: [0, 1] }, difficulty: 4 },
    { title: r`Résoudre $\tan\left(x-\frac{\pi}{4}\right)=-1$`, prompt: r`Les solutions de l'équation $\tan\left(x-\frac{\pi}{4}\right)=-1$ sont :`, type: "qcm", options: [r`$x=\frac{\pi}{2}+n\pi$, $n\in\mathbb{Z}$`, r`$x=-\frac{\pi}{2}+n\pi$, $n\in\mathbb{Z}$`, r`$x=\frac{\pi}{4}+n\pi$, $n\in\mathbb{Z}$`, r`$x=n\pi$, $n\in\mathbb{Z}$`], answer: { type: "qcm", correct: [3] }, difficulty: 4 },
    { title: r`Résoudre $\tan\left(2x+\frac{\pi}{3}\right)=-1$`, prompt: r`Les solutions de l'équation $\tan\left(2x+\frac{\pi}{3}\right)=-1$ sont :`, type: "qcm", options: [r`$x=-\frac{\pi}{6}+\frac{n\pi}{2}$, $n\in\mathbb{Z}$`, r`$x=\frac{\pi}{12}+\frac{n\pi}{2}$, $n\in\mathbb{Z}$`, r`$x=-\frac{7\pi}{24}+\frac{n\pi}{2}$, $n\in\mathbb{Z}$`, r`$x=-\frac{7\pi}{12}+n\pi$, $n\in\mathbb{Z}$`], answer: { type: "qcm", correct: [2] }, difficulty: 4 },
    { title: r`Nombre de solutions de $\tan x=1$ dans $[0\,;\,3\pi[$`, prompt: r`Combien de solutions l'équation $\tan x=1$ possède-t-elle dans l'intervalle $[0\,;\,3\pi[$ ?`, type: "numeric", answer: { type: "numeric", value: 3 }, difficulty: 5 },
    { title: r`Nombre de solutions de $\tan x=\sqrt3$ dans $[0\,;\,2\pi[$`, prompt: r`Combien de solutions l'équation $\tan x=\sqrt3$ possède-t-elle dans l'intervalle $[0\,;\,2\pi[$ ?`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 5 },
    { title: r`Propriétés des équations $\tan x=k$`, prompt: r`Parmi les affirmations suivantes, lesquelles sont vraies ? (Plusieurs réponses possibles.)`, type: "multi", options: [r`Si $\tan\alpha=k$, alors $\tan x=k\iff x=\alpha+n\pi$, $n\in\mathbb{Z}$.`, r`L'équation $\tan x=2$ admet une infinité de solutions.`, r`L'équation $\tan x=\sqrt3$ admet exactement une solution dans $[0\,;\,\pi[$.`, r`L'équation $\tan x=0$ admet pour solutions $x=2n\pi$, $n\in\mathbb{Z}$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 6 },
    { title: r`Somme des solutions de $\tan 2x=\sqrt3$ dans $[0\,;\,\pi[$`, prompt: r`La somme des solutions de l'équation $\tan 2x=\sqrt3$ dans l'intervalle $[0\,;\,\pi[$ vaut $\frac{k\pi}{6}$. Combien vaut $k$ ?`, type: "numeric", answer: { type: "numeric", value: 5 }, difficulty: 6 },
  ],
  "1re-trigonometrie-p6-s2": [
    { title: r`Amplitude $R$ de $a\cos x+b\sin x$`, prompt: r`Pour $a$ et $b$ non tous nuls, on écrit $a\cos x+b\sin x=R\cos(x-\varphi)$ avec $R>0$. Que vaut $R$ ?`, type: "qcm", options: [r`$R=\sqrt{a^2-b^2}$`, r`$R=\sqrt{a^2+b^2}$`, r`$R=a^2+b^2$`, r`$R=\frac{a+b}{2}$`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Coordonnées de $\varphi$`, prompt: r`Si $a\cos x+b\sin x=R\cos(x-\varphi)$ avec $R>0$, alors :`, type: "qcm", options: [r`$\cos\varphi=\frac{b}{R}$ et $\sin\varphi=\frac{a}{R}$`, r`$\cos\varphi=\frac{a}{R}$ et $\sin\varphi=-\frac{b}{R}$`, r`$\cos\varphi=\frac{a}{R}$ et $\sin\varphi=\frac{b}{R}$`, r`$\cos\varphi=a$ et $\sin\varphi=b$`], answer: { type: "qcm", correct: [2] }, difficulty: 1 },
    { title: r`Arrondi de $R$ pour $\cos x+\sin x$`, prompt: r`On écrit $\cos x+\sin x=R\cos\left(x-\frac{\pi}{4}\right)$ avec $R>0$. Combien vaut $R$, arrondi au centième ?`, type: "numeric", answer: { type: "numeric", value: 1.41, tolerance: 0.005 }, difficulty: 1 },
    { title: r`Égalité pour $\cos x+\sin x$`, prompt: r`Vrai ou faux : pour tout réel $x$, on a $\cos x+\sin x=\sqrt2\cos\left(x-\frac{\pi}{4}\right)$. Répondre vrai ou faux.`, type: "short", answer: { type: "short", accepted: ["vrai"] }, difficulty: 1 },
    { title: r`Forme de $\sqrt3\cos x+\sin x$`, prompt: r`Pour tout réel $x$, l'expression $\sqrt3\cos x+\sin x$ est égale à :`, type: "qcm", options: [r`$2\cos\left(x-\frac{\pi}{6}\right)$`, r`$2\cos\left(x+\frac{\pi}{6}\right)$`, r`$2\cos\left(x-\frac{\pi}{3}\right)$`, r`$2\sin\left(x+\frac{\pi}{6}\right)$`], answer: { type: "qcm", correct: [0] }, difficulty: 2 },
    { title: r`Forme de $\cos x-\sin x$`, prompt: r`Pour tout réel $x$, l'expression $\cos x-\sin x$ est égale à :`, type: "qcm", options: [r`$\sqrt2\cos\left(x-\frac{\pi}{4}\right)$`, r`$\sqrt2\sin\left(x+\frac{\pi}{4}\right)$`, r`$\sqrt2\cos\left(x-\frac{3\pi}{4}\right)$`, r`$\sqrt2\cos\left(x+\frac{\pi}{4}\right)$`], answer: { type: "qcm", correct: [3] }, difficulty: 2 },
    { title: r`Calculer $R^2$ pour $\cos x-\sin x$`, prompt: r`On écrit $\cos x-\sin x=R\cos\left(x+\frac{\pi}{4}\right)$ avec $R>0$. Combien vaut $R^2$ ?`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 2 },
    { title: r`Égalité pour $\cos x-\sin x$`, prompt: r`Vrai ou faux : pour tout réel $x$, on a $\cos x-\sin x=\sqrt2\cos\left(x+\frac{\pi}{4}\right)$. Répondre vrai ou faux.`, type: "short", answer: { type: "short", accepted: ["vrai"] }, difficulty: 2 },
    { title: r`Forme en sinus de $\sqrt3\cos x+\sin x$`, prompt: r`Pour tout réel $x$, l'expression $\sqrt3\cos x+\sin x$ peut aussi s'écrire :`, type: "qcm", options: [r`$2\sin\left(x+\frac{\pi}{6}\right)$`, r`$2\sin\left(x-\frac{\pi}{3}\right)$`, r`$2\sin\left(x+\frac{\pi}{3}\right)$`, r`$2\sin\left(x+\frac{2\pi}{3}\right)$`], answer: { type: "qcm", correct: [2] }, difficulty: 3 },
    { title: r`Égalités de forme $R\cos(x-\varphi)$`, prompt: r`Parmi les égalités suivantes, lesquelles sont vraies pour tout réel $x$ ? (Plusieurs réponses possibles.)`, type: "multi", options: [r`$\cos x+\sin x=\sqrt2\cos\left(x-\frac{\pi}{4}\right)$`, r`$\cos x-\sin x=\sqrt2\cos\left(x+\frac{\pi}{4}\right)$`, r`$\sqrt3\cos x+\sin x=2\cos\left(x-\frac{\pi}{6}\right)$`, r`$\cos x+\sqrt3\sin x=2\cos\left(x-\frac{\pi}{6}\right)$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 3 },
    { title: r`Forme de $3\cos x+4\sin x$`, prompt: r`Pour tout réel $x$, on peut écrire $3\cos x+4\sin x=5\cos(x-\varphi)$. Quelle description de $\varphi$ convient ?`, type: "qcm", options: [r`$\cos\varphi=\frac{4}{5}$ et $\sin\varphi=\frac{3}{5}$`, r`$\cos\varphi=\frac{3}{5}$ et $\sin\varphi=\frac{4}{5}$`, r`$\cos\varphi=\frac{3}{5}$ et $\sin\varphi=-\frac{4}{5}$`, r`$\cos\varphi=\frac{5}{3}$ et $\sin\varphi=\frac{5}{4}$`], answer: { type: "qcm", correct: [1] }, difficulty: 3 },
    { title: r`Maximum de $3\cos x+4\sin x$`, prompt: r`Combien vaut la valeur maximale sur $\mathbb{R}$ de l'expression $3\cos x+4\sin x$ ?`, type: "numeric", answer: { type: "numeric", value: 5 }, difficulty: 3 },
    { title: r`Égalité pour $\cos x+\sqrt3\sin x$`, prompt: r`Vrai ou faux : pour tout réel $x$, on a $\cos x+\sqrt3\sin x=2\cos\left(x-\frac{\pi}{3}\right)$. Répondre vrai ou faux.`, type: "short", answer: { type: "short", accepted: ["vrai"] }, difficulty: 4 },
    { title: r`Valeurs de $R$ pour différentes expressions`, prompt: r`Parmi les affirmations suivantes, lesquelles sont vraies ? (Plusieurs réponses possibles.)`, type: "multi", options: [r`Pour $3\cos x+4\sin x$, on a $R=5$.`, r`Pour $2\cos x-2\sin x$, on a $R=2\sqrt2$.`, r`Pour $\cos x-\sqrt3\sin x$, on a $R=2$.`, r`Pour $5\cos x+12\sin x$, on a $R=17$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 4 },
    { title: r`Forme de $\sqrt3\cos x-\sin x$`, prompt: r`Pour tout réel $x$, l'expression $\sqrt3\cos x-\sin x$ est égale à :`, type: "qcm", options: [r`$2\cos\left(x-\frac{\pi}{6}\right)$`, r`$2\cos\left(x+\frac{\pi}{3}\right)$`, r`$2\sin\left(x+\frac{\pi}{6}\right)$`, r`$2\cos\left(x+\frac{\pi}{6}\right)$`], answer: { type: "qcm", correct: [3] }, difficulty: 4 },
    { title: r`Forme en sinus de $\cos x+\sin x$`, prompt: r`Pour tout réel $x$, l'expression $\cos x+\sin x$ est aussi égale à :`, type: "qcm", options: [r`$\sqrt2\sin\left(x-\frac{\pi}{4}\right)$`, r`$\sqrt2\sin\left(x+\frac{\pi}{4}\right)$`, r`$\sqrt2\sin\left(x+\frac{\pi}{2}\right)$`, r`$\sqrt2\cos\left(x+\frac{\pi}{4}\right)$`], answer: { type: "qcm", correct: [1] }, difficulty: 4 },
    { title: r`Identifier $k$ pour $\sqrt3\cos x-\sin x$`, prompt: r`On écrit $\sqrt3\cos x-\sin x=2\cos\left(x+\frac{\pi}{k}\right)$ pour tout réel $x$, où $k$ est un entier naturel non nul. Combien vaut $k$ ?`, type: "numeric", answer: { type: "numeric", value: 6 }, difficulty: 5 },
    { title: r`Extrema et écritures trigonométriques`, prompt: r`Parmi les affirmations suivantes, lesquelles sont vraies ? (Plusieurs réponses possibles.)`, type: "multi", options: [r`L'expression $5\cos x+12\sin x$ admet pour maximum $13$ sur $\mathbb{R}$.`, r`L'expression $5\cos x+12\sin x$ admet pour minimum $-13$ sur $\mathbb{R}$.`, r`Pour tout réel $x$, $3\cos x+4\sin x=5\cos(x-\varphi)$ avec $\cos\varphi=\frac{3}{5}$ et $\sin\varphi=\frac{4}{5}$.`, r`Pour tout réel $x$, $2\cos x+2\sqrt3\sin x=4\sin\left(x+\frac{\pi}{3}\right)$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 5 },
    { title: r`Identifier $k$ pour $2\cos x+2\sqrt3\sin x$`, prompt: r`On écrit $2\cos x+2\sqrt3\sin x=4\cos\left(x-\frac{\pi}{k}\right)$ pour tout réel $x$, où $k$ est un entier naturel non nul. Combien vaut $k$ ?`, type: "numeric", answer: { type: "numeric", value: 3 }, difficulty: 6 },
    { title: r`Calculer $\tan\varphi$ pour $5\cos x+12\sin x$`, prompt: r`On écrit $5\cos x+12\sin x=13\cos(x-\varphi)$ avec $\cos\varphi=\frac{5}{13}$ et $\sin\varphi=\frac{12}{13}$. Combien vaut $\tan\varphi$ ?`, type: "numeric", answer: { type: "numeric", value: 2.4 }, difficulty: 6 },
  ],
  "1re-trigonometrie-p6-s3": [
    { title: r`Condition d'existence de $a\cos x+b\sin x=c$`, prompt: r`Soit $R=\sqrt{a^2+b^2}>0$. L'équation $a\cos x+b\sin x=c$ admet au moins une solution si et seulement si :`, type: "qcm", options: [r`$c\le R$`, r`$\lvert c\rvert\le R$`, r`$c\ge R$`, r`$c^2\ge a^2+b^2$`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Équation équivalente en cosinus`, prompt: r`En posant $R=\sqrt{a^2+b^2}$ et $\varphi$ tel que $\cos\varphi=\frac{a}{R}$ et $\sin\varphi=\frac{b}{R}$, l'équation $a\cos x+b\sin x=c$ équivaut à :`, type: "qcm", options: [r`$\cos(x-\varphi)=c$`, r`$\sin(x-\varphi)=\frac{c}{R}$`, r`$\cos(x-\varphi)=\frac{c}{R}$`, r`$\cos(x+\varphi)=\frac{c}{R}$`], answer: { type: "qcm", correct: [2] }, difficulty: 1 },
    { title: r`Nombre de solutions de $2\cos x+2\sin x=3$`, prompt: r`Combien de solutions l'équation $2\cos x+2\sin x=3$ possède-t-elle sur $\mathbb{R}$ ?`, type: "numeric", answer: { type: "numeric", value: 0 }, difficulty: 1 },
    { title: r`Équation $\cos x+\sin x=2$`, prompt: r`Vrai ou faux : l'équation $\cos x+\sin x=2$ n'admet aucune solution. Répondre vrai ou faux.`, type: "short", answer: { type: "short", accepted: ["vrai"] }, difficulty: 1 },
    { title: r`Équation $\sqrt2\cos x+\sqrt2\sin x=1$`, prompt: r`L'équation $\sqrt2\cos x+\sqrt2\sin x=1$ équivaut à :`, type: "qcm", options: [r`$\cos\left(x-\frac{\pi}{4}\right)=\frac{1}{2}$`, r`$\cos\left(x-\frac{\pi}{4}\right)=\frac{\sqrt2}{2}$`, r`$\cos\left(x-\frac{\pi}{4}\right)=2$`, r`$\cos\left(x+\frac{\pi}{4}\right)=\frac{1}{2}$`], answer: { type: "qcm", correct: [0] }, difficulty: 2 },
    { title: r`Solutions de $2\cos x+2\sin x=\sqrt6$ dans $[0\,;\,2\pi[$`, prompt: r`Dans $[0\,;\,2\pi[$, l'équation $2\cos x+2\sin x=\sqrt6$ admet pour ensemble de solutions :`, type: "qcm", options: [r`$\left\{\frac{\pi}{6}\,;\,\frac{\pi}{3}\right\}$`, r`$\left\{\frac{\pi}{12}\,;\,\frac{\pi}{4}\right\}$`, r`$\left\{\frac{\pi}{12}\,;\,\frac{7\pi}{12}\right\}$`, r`$\left\{\frac{\pi}{12}\,;\,\frac{5\pi}{12}\right\}$`], answer: { type: "qcm", correct: [3] }, difficulty: 2 },
    { title: r`Plus grand entier $c$ pour $3\cos x+4\sin x=c$`, prompt: r`Combien vaut le plus grand entier $c$ tel que l'équation $3\cos x+4\sin x=c$ admette au moins une solution ?`, type: "numeric", answer: { type: "numeric", value: 5 }, difficulty: 2 },
    { title: r`Équation $3\cos x+4\sin x=6$`, prompt: r`Vrai ou faux : l'équation $3\cos x+4\sin x=6$ n'admet aucune solution. Répondre vrai ou faux.`, type: "short", answer: { type: "short", accepted: ["vrai"] }, difficulty: 2 },
    { title: r`Solutions de $\cos x+\sin x=1$`, prompt: r`Les solutions de l'équation $\cos x+\sin x=1$ sont :`, type: "qcm", options: [r`$x=\frac{\pi}{4}+2n\pi$ ou $x=\frac{3\pi}{4}+2n\pi$, $n\in\mathbb{Z}$`, r`$x=2n\pi$ ou $x=\frac{\pi}{2}+2n\pi$, $n\in\mathbb{Z}$`, r`$x=n\pi$, $n\in\mathbb{Z}$`, r`$x=\frac{\pi}{2}+n\pi$, $n\in\mathbb{Z}$`], answer: { type: "qcm", correct: [1] }, difficulty: 3 },
    { title: r`Équations ayant au moins une solution`, prompt: r`Parmi les équations suivantes, lesquelles admettent au moins une solution réelle ? (Plusieurs réponses possibles.)`, type: "multi", options: [r`$\cos x+\sin x=1$`, r`$\cos x+\sin x=\sqrt2$`, r`$\cos x+\sin x=\frac{3}{2}$`, r`$2\cos x+2\sin x=-2$`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 3 },
    { title: r`Solutions de $\sqrt3\cos x+\sin x=1$`, prompt: r`Les solutions de l'équation $\sqrt3\cos x+\sin x=1$ sont :`, type: "qcm", options: [r`$x=\frac{\pi}{3}+2n\pi$ ou $x=\pi+2n\pi$, $n\in\mathbb{Z}$`, r`$x=\frac{\pi}{2}+2n\pi$ ou $x=-\frac{\pi}{6}+2n\pi$, $n\in\mathbb{Z}$`, r`$x=\frac{\pi}{2}+2n\pi$ ou $x=\frac{\pi}{6}+2n\pi$, $n\in\mathbb{Z}$`, r`$x=\frac{\pi}{6}+n\pi$, $n\in\mathbb{Z}$`], answer: { type: "qcm", correct: [1] }, difficulty: 3 },
    { title: r`Nombre de solutions de $\cos x+\sqrt3\sin x=\sqrt3$`, prompt: r`Combien de solutions l'équation $\cos x+\sqrt3\sin x=\sqrt3$ possède-t-elle dans $[0\,;\,2\pi[$ ?`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 3 },
    { title: r`Deux solutions pour $2\cos x+2\sin x=2$`, prompt: r`Vrai ou faux : l'équation $2\cos x+2\sin x=2$ admet exactement deux solutions dans $[0\,;\,2\pi[$. Répondre vrai ou faux.`, type: "short", answer: { type: "short", accepted: ["vrai"] }, difficulty: 4 },
    { title: r`Propriétés de l'équation $a\cos x+b\sin x=c$`, prompt: r`On considère l'équation $a\cos x+b\sin x=c$, avec $R=\sqrt{a^2+b^2}>0$. Parmi les affirmations suivantes, lesquelles sont vraies ? (Plusieurs réponses possibles.)`, type: "multi", options: [r`Elle admet au moins une solution si et seulement si $c^2\le a^2+b^2$.`, r`Elle équivaut à $\cos(x-\varphi)=\frac{c}{R}$ où $\cos\varphi=\frac{a}{R}$ et $\sin\varphi=\frac{b}{R}$.`, r`Lorsque $c=R$, ses solutions sont $x=\varphi+2n\pi$, $n\in\mathbb{Z}$.`, r`Lorsque $c=0$, elle n'admet aucune solution.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 4 },
    { title: r`Solutions de $\sqrt3\cos x-\sin x=\sqrt3$`, prompt: r`Les solutions de l'équation $\sqrt3\cos x-\sin x=\sqrt3$ sont :`, type: "qcm", options: [r`$x=\frac{\pi}{3}+2n\pi$ ou $x=\pi+2n\pi$, $n\in\mathbb{Z}$`, r`$x=2n\pi$ ou $x=\frac{\pi}{3}+2n\pi$, $n\in\mathbb{Z}$`, r`$x=2n\pi$ ou $x=-\frac{\pi}{3}+2n\pi$, $n\in\mathbb{Z}$`, r`$x=\frac{\pi}{6}+n\pi$, $n\in\mathbb{Z}$`], answer: { type: "qcm", correct: [2] }, difficulty: 4 },
    { title: r`Solutions de $2\cos x+2\sin x=\sqrt2$`, prompt: r`Les solutions de l'équation $2\cos x+2\sin x=\sqrt2$ sont :`, type: "qcm", options: [r`$x=\frac{\pi}{12}+2n\pi$ ou $x=\frac{5\pi}{12}+2n\pi$, $n\in\mathbb{Z}$`, r`$x=\frac{7\pi}{12}+2n\pi$ ou $x=\frac{\pi}{12}+2n\pi$, $n\in\mathbb{Z}$`, r`$x=\frac{7\pi}{12}+2n\pi$ ou $x=-\frac{\pi}{12}+2n\pi$, $n\in\mathbb{Z}$`, r`$x=\frac{\pi}{4}+2n\pi$ ou $x=\frac{\pi}{6}+2n\pi$, $n\in\mathbb{Z}$`], answer: { type: "qcm", correct: [2] }, difficulty: 4 },
    { title: r`Nombre de solutions de $\cos x-\sin x=1$`, prompt: r`Combien de solutions l'équation $\cos x-\sin x=1$ possède-t-elle dans $[0\,;\,2\pi[$ ?`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 5 },
    { title: r`Somme des solutions de $2\cos x+2\sin x=\sqrt2$`, prompt: r`La somme des solutions de l'équation $2\cos x+2\sin x=\sqrt2$ dans $[0\,;\,2\pi[$ vaut $\frac{k\pi}{2}$. Combien vaut $k$ ?`, type: "numeric", answer: { type: "numeric", value: 5 }, difficulty: 5 },
    { title: r`Équations ayant exactement deux solutions dans $[0\,;\,2\pi[$`, prompt: r`Parmi les équations suivantes, lesquelles admettent exactement deux solutions dans $[0\,;\,2\pi[$ ? (Plusieurs réponses possibles.)`, type: "multi", options: [r`$\cos x+\sin x=0$`, r`$\cos x-\sin x=1$`, r`$\sqrt3\cos x+\sin x=2$`, r`$2\cos x+2\sin x=3$`], answer: { type: "multi", correct: [0, 1] }, difficulty: 6 },
    { title: r`Valeurs entières de $m$ pour $3\cos x+4\sin x=m$`, prompt: r`Combien y a-t-il de valeurs entières de $m$ pour lesquelles l'équation $3\cos x+4\sin x=m$ admet au moins une solution ?`, type: "numeric", answer: { type: "numeric", value: 11 }, difficulty: 6 },
  ],
  "1re-trigonometrie-p9-s2": [
    { title: r`Formule de la tangente de l'angle moitié`, prompt: r`Pour tout réel $x$ non congru à $\pi$ modulo $2\pi$, laquelle des égalités suivantes est vraie ?`, type: "qcm", options: [r`$\tan\frac x2=\frac{\sin x}{1-\sin x}$, car le sinus de l'angle moitié s'obtient en divisant par $1-\sin x$`, r`$\tan\frac x2=\frac{1+\cos x}{\sin x}$`, r`$\tan\frac x2=\frac{\sin x}{1-\cos x}$`, r`$\tan\frac x2=\frac{\sin x}{1+\cos x}$`], answer: { type: "qcm", correct: [3] }, difficulty: 1 },
    { title: r`Linéarisation de $\cos^2$ en $\frac{\pi}{6}$`, prompt: r`Que vaut $\frac{1+\cos(2x)}{2}$ lorsque $x=\frac{\pi}{6}$ ?`, type: "numeric", answer: { type: "numeric", value: 0.75 }, difficulty: 1 },
    { title: r`Formule de linéarisation du cosinus carré`, prompt: r`Vrai ou faux : pour tout réel $x$, on a $\cos^2x=\frac{1+\cos(2x)}{2}$. Répondre par « vrai » ou « faux ».`, type: "short", answer: { type: "short", accepted: ["vrai"] }, difficulty: 1 },
    { title: r`Tangente de $\frac{\pi}{4}$ par l'angle moitié`, prompt: r`En utilisant $\tan\frac x2=\frac{\sin x}{1+\cos x}$ avec $x=\frac{\pi}{2}$, que vaut $\tan\frac{\pi}{4}$ ?`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 1 },
    { title: r`Produit $2\sin x\cos x$`, prompt: r`Pour tout réel $x$, l'expression $2\sin x\cos x$ est égale à :`, type: "qcm", options: [r`$\sin 2x$`, r`$\cos 2x$`, r`$2\sin 2x$`, r`$\frac12\sin 2x$, car le produit $2\sin x\cos x$ est deux fois trop grand pour égaler $\sin 2x$`], answer: { type: "qcm", correct: [0] }, difficulty: 2 },
    { title: r`Produit trigonométrique en $\frac{\pi}{12}$`, prompt: r`Que vaut $2\sin\frac{\pi}{12}\cos\frac{\pi}{12}$ ?`, type: "numeric", answer: { type: "numeric", value: 0.5 }, difficulty: 2 },
    { title: r`Linéarisation de $\sin^2 x$`, prompt: r`Pour tout réel $x$, laquelle des égalités suivantes est vraie ?`, type: "qcm", options: [r`$\sin^2x=\frac{1+\cos(2x)}{2}$`, r`$\sin^2x=\frac{1-\cos(2x)}{2}$`, r`$\sin^2x=\frac{\cos(2x)-1}{2}$`, r`$\sin^2x=1-\cos(2x)$, car la formule de duplication du cosinus donne directement le carré du sinus sans diviser par $2$`], answer: { type: "qcm", correct: [1] }, difficulty: 2 },
    { title: r`Signe de la formule de l'angle moitié`, prompt: r`Vrai ou faux : pour tout réel $x$ tel que les quotients soient définis, on a $\tan\frac x2=\frac{\sin x}{1-\cos x}$. Répondre par « vrai » ou « faux ».`, type: "short", answer: { type: "short", accepted: ["faux"] }, difficulty: 2 },
    { title: r`Angle moitié avec un cosinus connu`, prompt: r`Soit $x\in]0\,;\,\frac{\pi}{2}[$ tel que $\cos x=\frac35$. Que vaut $\frac{\sin x}{1+\cos x}$ ?`, type: "numeric", answer: { type: "numeric", value: 0.5 }, difficulty: 3 },
    { title: r`Formules d'angle moitié et de linéarisation`, prompt: r`Parmi les égalités suivantes, lesquelles sont vraies pour tout réel $x$ pour lequel les expressions sont définies ? Cocher toutes les bonnes réponses.`, type: "multi", options: [r`$\cos^2x=\frac{1+\cos(2x)}{2}$`, r`$\sin^2x=\frac{1-\cos(2x)}{2}$`, r`$\tan\frac x2=\frac{\sin x}{1+\cos x}$`, r`$\tan\frac x2=\frac{\sin x}{\cos x-1}$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 3 },
    { title: r`Sinus connaissant la tangente de l'angle moitié`, prompt: r`Soit $x$ un réel non congru à $\pi$ modulo $2\pi$ tel que $\tan\frac x2=\frac13$. Que vaut $\sin x$ ?`, type: "numeric", answer: { type: "numeric", value: 0.6 }, difficulty: 3 },
    { title: r`Cosinus connaissant la tangente de l'angle moitié`, prompt: r`Soit $x$ un réel non congru à $\pi$ modulo $2\pi$ tel que $\tan\frac x2=2$. Que vaut $\cos x$ ?`, type: "qcm", options: [r`$\frac35$`, r`$-\frac35$`, r`$-\frac45$`, r`$-\frac45$, car on calcule $\frac{2t}{1+t^2}$ avec $t=2$, ce qui donne le cosinus de l'angle`], answer: { type: "qcm", correct: [1] }, difficulty: 3 },
    { title: r`Sinus rationnel en tangente de l'angle moitié`, prompt: r`Vrai ou faux : pour tout réel $x$ non congru à $\pi$ modulo $2\pi$, on a $\sin x=\frac{2\tan(x/2)}{1+\tan^2(x/2)}$. Répondre par « vrai » ou « faux ».`, type: "short", answer: { type: "short", accepted: ["vrai"] }, difficulty: 4 },
    { title: r`Puissance quatrième en $\frac{\pi}{8}$`, prompt: r`En utilisant la linéarisation, que vaut $\sin^4x+\cos^4x$ lorsque $x=\frac{\pi}{8}$ ?`, type: "numeric", answer: { type: "numeric", value: 0.75 }, difficulty: 4 },
    { title: r`Reconnaître les formules`, prompt: r`Parmi les égalités suivantes, lesquelles sont vraies pour tout réel $x$ pour lequel les expressions sont définies ? Cocher toutes les bonnes réponses.`, type: "multi", options: [r`$\sin(2x)=2\sin x\cos x$`, r`$\cos x=\frac{1-\tan^2(x/2)}{1+\tan^2(x/2)}$`, r`$\sin x=\frac{2\tan(x/2)}{1+\tan^2(x/2)}$`, r`$\cos x=\frac{1+\tan^2(x/2)}{1-\tan^2(x/2)}$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 4 },
    { title: r`Équation $\sin x=\tan\frac x2$`, prompt: r`Combien l'équation $\sin x=\tan\frac x2$ possède-t-elle de solutions dans l'intervalle $[0\,;\,2\pi[$ ?`, type: "numeric", answer: { type: "numeric", value: 3 }, difficulty: 4 },
    { title: r`Cosinus de $\frac{\pi}{8}$`, prompt: r`Que vaut $\cos\frac{\pi}{8}$ ?`, type: "qcm", options: [r`$\frac{\sqrt{2-\sqrt2}}{2}$`, r`$\frac{\sqrt2}{2}$`, r`$\frac{\sqrt{2+\sqrt2}}{2}$`, r`$\frac{\sqrt{2+\sqrt2}}{4}$, car la formule de l'angle moitié divise par $2$ sous la racine puis par $2$ devant`], answer: { type: "qcm", correct: [2] }, difficulty: 5 },
    { title: r`Simplification de $\sin 2x$`, prompt: r`Vrai ou faux : pour tout réel $x$, on a $\sin(2x)=2\sin x$. Répondre par « vrai » ou « faux ».`, type: "short", answer: { type: "short", accepted: ["faux"] }, difficulty: 5 },
    { title: r`Équation $\cos x=\sin^2\frac x2$`, prompt: r`Combien l'équation $\cos x=\sin^2\frac x2$ possède-t-elle de solutions dans l'intervalle $[0\,;\,2\pi[$ ?`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 6 },
    { title: r`Identités trigonométriques avancées`, prompt: r`Parmi les identités suivantes, lesquelles sont vraies pour tout réel $x$ pour lequel les expressions sont définies ? Cocher toutes les bonnes réponses.`, type: "multi", options: [r`$\cos^2x=\frac{1+\cos(2x)}{2}$`, r`$\sin^4x+\cos^4x=1-\frac12\sin^2(2x)$`, r`$\tan\frac x2=\frac{\sin x}{1-\cos x}$`, r`$\sin x\cos x=\frac12\sin(2x)$`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 6 },
  ],
  "1re-trigonometrie-p9-s3": [
    { title: r`Valeur exacte de $\cos\frac{\pi}{5}$`, prompt: r`Que vaut $\cos\frac{\pi}{5}$ ?`, type: "qcm", options: [r`$\frac{1+\sqrt5}{4}$`, r`$\frac{-1+\sqrt5}{4}$`, r`$\frac{1+\sqrt5}{2}$`, r`$\frac{1+\sqrt5}{8}$, car la résolution de l'équation du second degré divise deux fois par $2$ le numérateur`], answer: { type: "qcm", correct: [0] }, difficulty: 1 },
    { title: r`Calcul à partir de $\cos\frac{\pi}{5}$`, prompt: r`Sachant que $\cos\frac{\pi}{5}=\frac{1+\sqrt5}{4}$, que vaut $\left(4\cos\frac{\pi}{5}-1\right)^2$ ?`, type: "numeric", answer: { type: "numeric", value: 5 }, difficulty: 1 },
    { title: r`Comparaison de cosinus`, prompt: r`Vrai ou faux : on a $\cos\frac{\pi}{5}>\cos\frac{\pi}{4}$. Répondre par « vrai » ou « faux ».`, type: "short", answer: { type: "short", accepted: ["vrai"] }, difficulty: 1 },
    { title: r`Angle au centre du pentagone`, prompt: r`Dans un pentagone régulier inscrit dans un cercle, chaque angle au centre intercepte un cinquième de $360^\circ$. Combien vaut cet angle en degrés ?`, type: "numeric", answer: { type: "numeric", value: 72 }, difficulty: 1 },
    { title: r`Lien avec le nombre d'or`, prompt: r`On pose $\varphi=\frac{1+\sqrt5}{2}$. Quelle relation lie $\varphi$ et $\cos\frac{\pi}{5}$ ?`, type: "qcm", options: [r`$\cos\frac{\pi}{5}=\frac{\varphi}{2}$`, r`$\cos\frac{\pi}{5}=\varphi$`, r`$\cos\frac{\pi}{5}=2\varphi$`, r`$\cos\frac{\pi}{5}=\frac{1}{\varphi}$, car le cosinus de $\frac{\pi}{5}$ serait l'inverse du nombre d'or`], answer: { type: "qcm", correct: [0] }, difficulty: 2 },
    { title: r`Somme de cosinus`, prompt: r`En utilisant $\cos\frac{\pi}{5}=\frac{1+\sqrt5}{4}$ et $\cos\frac{2\pi}{5}=\frac{\sqrt5-1}{4}$, que vaut $\left(4\cos\frac{\pi}{5}+4\cos\frac{2\pi}{5}\right)^2$ ?`, type: "numeric", answer: { type: "numeric", value: 20 }, difficulty: 2 },
    { title: r`Carré du sinus de $\frac{\pi}{5}$`, prompt: r`Que vaut $\sin^2\frac{\pi}{5}$ ?`, type: "qcm", options: [r`$\frac{5+\sqrt5}{8}$`, r`$\frac{5-\sqrt5}{8}$`, r`$\frac{\sqrt5}{8}$`, r`$\frac{5-\sqrt5}{4}$, car la formule de duplication du cosinus donnerait directement le carré du sinus sans division supplémentaire`], answer: { type: "qcm", correct: [1] }, difficulty: 2 },
    { title: r`Racine de l'équation du second degré`, prompt: r`Vrai ou faux : $\cos\frac{\pi}{5}$ est solution de l'équation $4x^2+2x-1=0$. Répondre par « vrai » ou « faux ».`, type: "short", answer: { type: "short", accepted: ["faux"] }, difficulty: 2 },
    { title: r`Somme de carrés de cosinus`, prompt: r`En utilisant $\cos\frac{\pi}{5}=\frac{1+\sqrt5}{4}$ et $\cos\frac{2\pi}{5}=\frac{\sqrt5-1}{4}$, que vaut $4\cos^2\frac{\pi}{5}+4\cos^2\frac{2\pi}{5}$ ?`, type: "numeric", answer: { type: "numeric", value: 3 }, difficulty: 3 },
    { title: r`Propriétés angulaires du pentagone`, prompt: r`Parmi les égalités suivantes, lesquelles sont vraies ? Cocher toutes les bonnes réponses.`, type: "multi", options: [r`$\cos\frac{2\pi}{5}=\frac{\sqrt5-1}{4}$`, r`$\cos\frac{3\pi}{5}=-\cos\frac{2\pi}{5}$`, r`$\sin\frac{\pi}{5}=\cos\frac{3\pi}{10}$`, r`$\cos\frac{4\pi}{5}=\cos\frac{\pi}{5}$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 3 },
    { title: r`Nombre de solutions de $\cos(2x)=\cos(3x)$`, prompt: r`Combien l'équation $\cos(2x)=\cos(3x)$ possède-t-elle de solutions dans l'intervalle $[0\,;\,\pi]$ ?`, type: "numeric", answer: { type: "numeric", value: 3 }, difficulty: 3 },
    { title: r`Rapport diagonale sur côté`, prompt: r`Dans un pentagone régulier, que vaut le rapport de la longueur d'une diagonale à celle d'un côté ?`, type: "qcm", options: [r`$2$`, r`$\sqrt5$`, r`$\frac{1+\sqrt5}{2}$`, r`$\frac{1+\sqrt5}{4}$, car le rapport serait la moitié du nombre d'or pour un pentagone de rayon $1$`], answer: { type: "qcm", correct: [2] }, difficulty: 3 },
    { title: r`Diagonale et angle moitié`, prompt: r`Vrai ou faux : dans un pentagone régulier, le rapport de la longueur d'une diagonale à celle d'un côté est égal à $2\cos\frac{\pi}{5}$. Répondre par « vrai » ou « faux ».`, type: "short", answer: { type: "short", accepted: ["vrai"] }, difficulty: 4 },
    { title: r`Carré d'une somme de cosinus`, prompt: r`Que vaut $\left(\cos\frac{\pi}{5}+\cos\frac{2\pi}{5}\right)^2$ ?`, type: "numeric", answer: { type: "numeric", value: 1.25 }, difficulty: 4 },
    { title: r`Géométrie du pentagone régulier`, prompt: r`Parmi les affirmations suivantes concernant un pentagone régulier, lesquelles sont vraies ? Cocher toutes les bonnes réponses.`, type: "multi", options: [r`Chaque angle intérieur mesure $108^\circ$.`, r`Chaque angle au centre mesure $72^\circ$.`, r`Le rapport de la diagonale au côté vaut $\frac{1+\sqrt5}{2}$.`, r`Les diagonales se coupent en leur milieu.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 4 },
    { title: r`Nombre de solutions de $\cos(5x)=\cos(2x)$`, prompt: r`Combien l'équation $\cos(5x)=\cos(2x)$ possède-t-elle de solutions dans l'intervalle $[0\,;\,2\pi[$ ?`, type: "numeric", answer: { type: "numeric", value: 9 }, difficulty: 4 },
    { title: r`Produit de deux cosinus`, prompt: r`Que vaut $\cos\frac{\pi}{5}\cos\frac{2\pi}{5}$ ?`, type: "qcm", options: [r`$\frac{\sqrt5}{4}$`, r`$\frac12$`, r`$\frac18$`, r`$\frac14$`], answer: { type: "qcm", correct: [3] }, difficulty: 5 },
    { title: r`Solutions de $\cos(5\theta)=-1$`, prompt: r`Vrai ou faux : $\cos\frac{\pi}{5}$ est l'unique solution $\theta$ de l'équation $\cos(5\theta)=-1$ appartenant à $[0\,;\,\pi]$. Répondre par « vrai » ou « faux ».`, type: "short", answer: { type: "short", accepted: ["faux"] }, difficulty: 5 },
    { title: r`Produit côté fois diagonale`, prompt: r`Dans un pentagone régulier inscrit dans un cercle de rayon $1$, que vaut le carré du produit de la longueur d'un côté par celle d'une diagonale ?`, type: "numeric", answer: { type: "numeric", value: 5 }, difficulty: 6 },
    { title: r`Synthèse sur le pentagone`, prompt: r`Parmi les affirmations suivantes, lesquelles sont vraies ? Cocher toutes les bonnes réponses.`, type: "multi", options: [r`$\cos\frac{\pi}{5}=\frac{1+\sqrt5}{4}$`, r`$\cos\frac{2\pi}{5}=\frac{\sqrt5-1}{4}$`, r`$4\cos^2\frac{\pi}{5}-2\cos\frac{\pi}{5}-1=0$`, r`$\sin\frac{\pi}{5}=\frac{\sqrt{10+2\sqrt5}}{4}$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 6 },
  ],
  "1re-trigonometrie-p9-s4": [
    { title: r`Valeur exacte de $\cos\frac{\pi}{12}$`, prompt: r`Que vaut $\cos\frac{\pi}{12}$ ?`, type: "qcm", options: [r`$\frac{\sqrt6-\sqrt2}{4}$`, r`$\frac{\sqrt6+\sqrt2}{4}$`, r`$\frac{\sqrt3+1}{4}$`, r`$\frac{\sqrt6+\sqrt2}{8}$, car la formule de duplication divise par $2$ sous la racine puis par $2$ devant`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Identité fondamentale`, prompt: r`Que vaut $\cos^2\frac{\pi}{12}+\sin^2\frac{\pi}{12}$ ?`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 1 },
    { title: r`Différence des carrés`, prompt: r`Vrai ou faux : pour tout réel $x$, on a $\cos^2x-\sin^2x=\cos(2x)$. Répondre par « vrai » ou « faux ».`, type: "short", answer: { type: "short", accepted: ["vrai"] }, difficulty: 1 },
    { title: r`Duplication du cosinus`, prompt: r`Sachant que $\cos\frac{\pi}{6}=\frac{\sqrt3}{2}$, que vaut $\left(2\cos^2\frac{\pi}{12}-1\right)^2$ ?`, type: "numeric", answer: { type: "numeric", value: 0.75 }, difficulty: 1 },
    { title: r`Isoler le cosinus carré`, prompt: r`En partant de $\cos(2a)=2\cos^2a-1$, laquelle des égalités suivantes est vraie pour tout réel $a$ ?`, type: "qcm", options: [r`$\cos^2a=\frac{1-\cos(2a)}{2}$, car on soustrait le cosinus de la duplication au lieu de l'ajouter`, r`$\cos^2a=\frac{1-\cos(2a)}{2}$`, r`$\cos^2a=\frac{\cos(2a)-1}{2}$`, r`$\cos^2a=\frac{1+\cos(2a)}{2}$`], answer: { type: "qcm", correct: [3] }, difficulty: 2 },
    { title: r`Carré de la somme cosinus plus sinus`, prompt: r`Que vaut $\left(\cos\frac{\pi}{12}+\sin\frac{\pi}{12}\right)^2$ ?`, type: "numeric", answer: { type: "numeric", value: 1.5 }, difficulty: 2 },
    { title: r`Valeur exacte de $\sin\frac{\pi}{12}$`, prompt: r`Que vaut $\sin\frac{\pi}{12}$ ?`, type: "qcm", options: [r`$\frac{\sqrt6-\sqrt2}{4}$`, r`$\frac{\sqrt6+\sqrt2}{4}$`, r`$\frac{\sqrt2-\sqrt6}{4}$`, r`$\frac{\sqrt6-\sqrt2}{8}$, car le sinus de $\frac{\pi}{12}$ s'obtient en retirant un facteur $2$ supplémentaire`], answer: { type: "qcm", correct: [0] }, difficulty: 2 },
    { title: r`Valeur approchée du cosinus`, prompt: r`Vrai ou faux : on a $\cos\frac{\pi}{12}=\frac{\sqrt3+1}{4}$. Répondre par « vrai » ou « faux ».`, type: "short", answer: { type: "short", accepted: ["faux"] }, difficulty: 2 },
    { title: r`Tangente et inverse`, prompt: r`Sachant que $\tan\frac{\pi}{12}=2-\sqrt3$, que vaut $\tan\frac{\pi}{12}+\frac{1}{\tan\frac{\pi}{12}}$ ?`, type: "numeric", answer: { type: "numeric", value: 4 }, difficulty: 3 },
    { title: r`Valeurs associées à $\frac{\pi}{12}$`, prompt: r`Parmi les égalités suivantes, lesquelles sont vraies ? Cocher toutes les bonnes réponses.`, type: "multi", options: [r`Pour tout réel $x$, $\cos^2x+\sin^2x=1$.`, r`$\cos\frac{\pi}{12}=\frac{\sqrt6+\sqrt2}{4}$`, r`$\sin\frac{\pi}{12}=\frac{\sqrt6-\sqrt2}{4}$`, r`$\cos\frac{\pi}{12}=\frac{\sqrt6-\sqrt2}{4}$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 3 },
    { title: r`Produit du sinus et du cosinus`, prompt: r`Que vaut $\sin\frac{\pi}{12}\cos\frac{\pi}{12}$ ?`, type: "numeric", answer: { type: "numeric", value: 0.25 }, difficulty: 3 },
    { title: r`Produit de cosinus complémentaires`, prompt: r`Que vaut $\cos\frac{\pi}{12}\cos\frac{5\pi}{12}$ ?`, type: "qcm", options: [r`$\frac12$`, r`$\frac14$`, r`$\frac{\sqrt3}{4}$`, r`$\frac{\sqrt3}{2}$, car les deux cosinus seraient égaux et leur produit serait le carré de $\cos\frac{\pi}{12}$`], answer: { type: "qcm", correct: [1] }, difficulty: 3 },
    { title: r`Carré de la somme sinus plus cosinus`, prompt: r`Vrai ou faux : pour tout réel $x$, on a $(\cos x+\sin x)^2=1+\sin(2x)$. Répondre par « vrai » ou « faux ».`, type: "short", answer: { type: "short", accepted: ["vrai"] }, difficulty: 4 },
    { title: r`Différence de puissances quatrièmes`, prompt: r`Que vaut $\left(\cos^4\frac{\pi}{12}-\sin^4\frac{\pi}{12}\right)^2$ ?`, type: "numeric", answer: { type: "numeric", value: 0.75 }, difficulty: 4 },
    { title: r`Synthèse sur $\frac{\pi}{12}$`, prompt: r`Parmi les affirmations suivantes, lesquelles sont vraies ? Cocher toutes les bonnes réponses.`, type: "multi", options: [r`$\sin\frac{\pi}{12}=\frac{\sqrt6-\sqrt2}{4}$`, r`$\cos\frac{\pi}{12}\cos\frac{5\pi}{12}=\frac14$`, r`$\cos\frac{\pi}{6}=\frac{\sqrt3}{2}$`, r`$\tan\frac{\pi}{12}=2+\sqrt3$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 4 },
    { title: r`Équation $\cos(2x)=\sin x$`, prompt: r`Combien l'équation $\cos(2x)=\sin x$ possède-t-elle de solutions dans l'intervalle $[0\,;\,2\pi[$ ?`, type: "numeric", answer: { type: "numeric", value: 3 }, difficulty: 4 },
    { title: r`Racine carrée avec radical`, prompt: r`Que vaut $\sqrt{2+\sqrt3}$ ?`, type: "qcm", options: [r`$\frac{\sqrt6-\sqrt2}{2}$`, r`$\sqrt6+\sqrt2$`, r`$\frac{\sqrt6+\sqrt2}{2}$`, r`$\frac{\sqrt6+\sqrt2}{4}$, car on divise par $2$ sous la racine puis par $2$ devant`], answer: { type: "qcm", correct: [2] }, difficulty: 5 },
    { title: r`Racine carrée du cosinus carré`, prompt: r`Vrai ou faux : pour tout réel $x$, on a $\sqrt{\cos^2x}=\cos x$. Répondre par « vrai » ou « faux ».`, type: "short", answer: { type: "short", accepted: ["faux"] }, difficulty: 5 },
    { title: r`Équation $\cos(2x)=\sin^2x$`, prompt: r`Combien l'équation $\cos(2x)=\sin^2x$ possède-t-elle de solutions dans l'intervalle $[0\,;\,2\pi[$ ?`, type: "numeric", answer: { type: "numeric", value: 4 }, difficulty: 6 },
    { title: r`Identités de Pythagore et duplication`, prompt: r`Parmi les identités suivantes, lesquelles sont vraies pour tout réel $x$ ? Cocher toutes les bonnes réponses.`, type: "multi", options: [r`$\cos^2x+\sin^2x=1$`, r`$\cos(2x)=1-2\sin^2x$`, r`$(\cos x-\sin x)^2=1-\sin(2x)$`, r`$\sqrt{1-\sin^2x}=\cos x$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 6 },
  ],
  "1re-trigonometrie-p9-s5": [
    { title: r`Forme complexe de $\frac{\pi}{3}$`, prompt: r`Que vaut $e^{i\pi/3}$ ?`, type: "qcm", options: [r`$\frac{\sqrt3}{2}+\frac{i}{2}$`, r`$\frac12+i\frac{\sqrt3}{2}$`, r`$\frac12-i\frac{\sqrt3}{2}$`, r`$-\frac12+i\frac{\sqrt3}{2}$, car l'angle $\frac{\pi}{3}$ se trouverait dans le deuxième quadrant du cercle trigonométrique`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Partie réelle de $e^{i\pi/2}$`, prompt: r`Que vaut la partie réelle du nombre complexe $e^{i\pi/2}$ ?`, type: "numeric", answer: { type: "numeric", value: 0 }, difficulty: 1 },
    { title: r`Module d'une exponentielle imaginaire`, prompt: r`Vrai ou faux : pour tout réel $\theta$, on a $\lvert e^{i\theta}\rvert=1$. Répondre par « vrai » ou « faux ».`, type: "short", answer: { type: "short", accepted: ["vrai"] }, difficulty: 1 },
    { title: r`Exponentielle imaginaire de $\pi$`, prompt: r`Que vaut $e^{i\pi}+1$ ?`, type: "numeric", answer: { type: "numeric", value: 0 }, difficulty: 1 },
    { title: r`Formule de Moivre`, prompt: r`La formule de Moivre affirme que, pour tout entier naturel $n$ et tout réel $\theta$ :`, type: "qcm", options: [r`$(\cos\theta+i\sin\theta)^n=\cos(n\theta)-i\sin(n\theta)$`, r`$(\cos\theta+i\sin\theta)^n=\cos(\theta^n)+i\sin(\theta^n)$`, r`$(\cos\theta+i\sin\theta)^n=\cos(n\theta)+i\sin(n\theta)$`, r`$(\cos\theta+i\sin\theta)^n=n\cos(n\theta)+in\sin(n\theta)$, car l'exposant se reporte sur le module et sur l'argument`], answer: { type: "qcm", correct: [2] }, difficulty: 2 },
    { title: r`Partie imaginaire de $e^{i\pi/6}$`, prompt: r`Que vaut la partie imaginaire du nombre complexe $e^{i\pi/6}$ ?`, type: "numeric", answer: { type: "numeric", value: 0.5 }, difficulty: 2 },
    { title: r`Produit de deux exponentielles`, prompt: r`Que vaut $e^{i\pi/4}\times e^{i\pi/4}$ ?`, type: "qcm", options: [r`$i$`, r`$-i$`, r`$1$`, r`$-1$, car la somme des arguments $\frac{\pi}{4}+\frac{\pi}{4}=\frac{\pi}{2}$ correspondrait à un angle plat`], answer: { type: "qcm", correct: [0] }, difficulty: 2 },
    { title: r`Additivité des exponentielles`, prompt: r`Vrai ou faux : pour tous réels $a$ et $b$, on a $e^{i(a+b)}=e^{ia}+e^{ib}$. Répondre par « vrai » ou « faux ».`, type: "short", answer: { type: "short", accepted: ["faux"] }, difficulty: 2 },
    { title: r`Puissance sixième`, prompt: r`Que vaut $\left(e^{i\pi/6}\right)^6$ ?`, type: "numeric", answer: { type: "numeric", value: -1 }, difficulty: 3 },
    { title: r`Valeurs remarquables`, prompt: r`Parmi les égalités suivantes, lesquelles sont vraies ? Cocher toutes les bonnes réponses.`, type: "multi", options: [r`$e^{i\pi/2}=i$`, r`$e^{i\pi}=-1$`, r`$e^{i2\pi}=1$`, r`$e^{i\pi/3}=-\frac12+i\frac{\sqrt3}{2}$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 3 },
    { title: r`Partie réelle d'une puissance`, prompt: r`Que vaut la partie réelle de $\left(\cos\frac{\pi}{12}+i\sin\frac{\pi}{12}\right)^4$ ?`, type: "numeric", answer: { type: "numeric", value: 0.5 }, difficulty: 3 },
    { title: r`Expression de $\cos(3\theta)$`, prompt: r`En utilisant la formule de Moivre, $\cos(3\theta)$ s'exprime comme :`, type: "qcm", options: [r`$3\cos\theta-4\cos^3\theta$`, r`$4\cos^3\theta+3\cos\theta$`, r`$2\cos^3\theta-3\cos\theta$, car la partie réelle de $(\cos\theta+i\sin\theta)^3$ ne contiendrait que des termes en $\cos\theta$`, r`$4\cos^3\theta-3\cos\theta$`], answer: { type: "qcm", correct: [3] }, difficulty: 3 },
    { title: r`Puissance et duplication`, prompt: r`Vrai ou faux : pour tout réel $\theta$, on a $e^{i2\theta}=\left(e^{i\theta}\right)^2$. Répondre par « vrai » ou « faux ».`, type: "short", answer: { type: "short", accepted: ["vrai"] }, difficulty: 4 },
    { title: r`Somme de racines de l'unité`, prompt: r`Quelle est la partie réelle de $\sum_{k=0}^{5}e^{ik\pi/3}$ ?`, type: "numeric", answer: { type: "numeric", value: 0 }, difficulty: 4 },
    { title: r`Exponentielles et lignes trigonométriques`, prompt: r`Parmi les égalités suivantes, lesquelles sont vraies pour tous réels $a$, $b$ et $\theta$ ? Cocher toutes les bonnes réponses.`, type: "multi", options: [r`$e^{i(a-b)}=\frac{e^{ia}}{e^{ib}}$`, r`$\cos\theta=\frac{e^{i\theta}+e^{-i\theta}}{2}$`, r`$\sin\theta=\frac{e^{i\theta}-e^{-i\theta}}{2i}$`, r`$e^{i(\theta+\pi)}=e^{i\theta}$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 4 },
    { title: r`Produit de trois cosinus`, prompt: r`Que vaut $\prod_{k=1}^{3}\cos\frac{k\pi}{7}$ ?`, type: "numeric", answer: { type: "numeric", value: 0.125 }, difficulty: 4 },
    { title: r`Somme de cosinus de racines cinquièmes`, prompt: r`Que vaut $\sum_{k=1}^{4}\cos\frac{2k\pi}{5}$ ?`, type: "qcm", options: [r`$0$`, r`$1$`, r`$-1$`, r`$-\frac12$, car les termes symétriques s'annuleraient deux à deux en ne laissant que le terme correspondant à $k=0$`], answer: { type: "qcm", correct: [2] }, difficulty: 5 },
    { title: r`Somme d'exponentielles conjuguées`, prompt: r`Vrai ou faux : pour tout réel $\theta$, on a $e^{i\theta}+e^{-i\theta}=2i\sin\theta$. Répondre par « vrai » ou « faux ».`, type: "short", answer: { type: "short", accepted: ["faux"] }, difficulty: 5 },
    { title: r`Module au carré d'une différence`, prompt: r`Que vaut $\lvert e^{i2\pi/3}-1\rvert^2$ ?`, type: "numeric", answer: { type: "numeric", value: 3 }, difficulty: 6 },
    { title: r`Synthèse sur la forme complexe`, prompt: r`Parmi les affirmations suivantes, lesquelles sont vraies ? Cocher toutes les bonnes réponses.`, type: "multi", options: [r`Pour tout réel $\theta$, $e^{i\theta}=\cos\theta+i\sin\theta$.`, r`$e^{i\pi/2}\times e^{i\pi/2}=-1$`, r`$e^{i\pi/4}$ est une solution de l'équation $z^2=i$.`, r`Pour tout réel $\theta$, $e^{i\theta}=e^{-i\theta}$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 6 },
  ],
  "1re-trigonometrie-p9-s6": [
    { title: r`Puissance quatrième de sinus et cosinus`, prompt: r`Pour tout réel $x$, quelle est la valeur de $\sin^4x+\cos^4x$ ?`, type: "qcm", options: [r`$1$`, r`$1-2\sin^2x\cos^2x$`, r`$1-4\sin^2x\cos^2x$`, r`$1-2\sin x\cos x$, car on développerait $(\sin^2x+\cos^2x)^2$ sans faire apparaître le carré du produit`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Valeur en $\frac{\pi}{4}$`, prompt: r`Que vaut $\sin^4x+\cos^4x$ lorsque $x=\frac{\pi}{4}$ ?`, type: "numeric", answer: { type: "numeric", value: 0.5 }, difficulty: 1 },
    { title: r`Identité des puissances quatrièmes`, prompt: r`Vrai ou faux : pour tout réel $x$, on a $\sin^4x+\cos^4x=1-2\sin^2x\cos^2x$. Répondre par « vrai » ou « faux ».`, type: "short", answer: { type: "short", accepted: ["vrai"] }, difficulty: 1 },
    { title: r`Produit des carrés en $\frac{\pi}{4}$`, prompt: r`Que vaut $\sin^2x\cos^2x$ lorsque $x=\frac{\pi}{4}$ ?`, type: "numeric", answer: { type: "numeric", value: 0.25 }, difficulty: 1 },
    { title: r`Somme de deux cubes`, prompt: r`Si deux réels $u$ et $v$ vérifient $u+v=1$, alors $u^3+v^3$ est égal à :`, type: "qcm", options: [r`$1-3uv$`, r`$1+3uv$`, r`$1-uv$`, r`$1-3u^2v^2$, car le cube d'une somme ferait apparaître directement le produit des carrés`], answer: { type: "qcm", correct: [0] }, difficulty: 2 },
    { title: r`Valeur en $\frac{\pi}{4}$ pour les puissances sixièmes`, prompt: r`Que vaut $\sin^6x+\cos^6x$ lorsque $x=\frac{\pi}{4}$ ?`, type: "numeric", answer: { type: "numeric", value: 0.25 }, difficulty: 2 },
    { title: r`Expression de $\sin^6x+\cos^6x$`, prompt: r`Pour tout réel $x$, $\sin^6x+\cos^6x$ est égal à :`, type: "qcm", options: [r`$1-2\sin^2x\cos^2x$`, r`$1+3\sin^2x\cos^2x$`, r`$1-3\sin^2x\cos^2x$`, r`$1-3\sin^4x\cos^4x$, car en élevant $u+v=1$ au cube, le produit $uv$ serait lui aussi élevé au cube`], answer: { type: "qcm", correct: [2] }, difficulty: 2 },
    { title: r`Identité des puissances huitièmes`, prompt: r`Vrai ou faux : pour tout réel $x$, on a $\sin^8x+\cos^8x=1-2\sin^2x\cos^2x$. Répondre par « vrai » ou « faux ».`, type: "short", answer: { type: "short", accepted: ["faux"] }, difficulty: 2 },
    { title: r`Valeur en $\frac{\pi}{6}$ pour les puissances sixièmes`, prompt: r`Que vaut $\sin^6x+\cos^6x$ lorsque $x=\frac{\pi}{6}$ ?`, type: "numeric", answer: { type: "numeric", value: 0.4375 }, difficulty: 3 },
    { title: r`Premières identités symétriques`, prompt: r`Parmi les identités suivantes, lesquelles sont vraies pour tout réel $x$ ? Cocher toutes les bonnes réponses.`, type: "multi", options: [r`$\sin^4x+\cos^4x=1-2\sin^2x\cos^2x$`, r`$\sin^6x+\cos^6x=1-3\sin^2x\cos^2x$`, r`$(\sin^2x+\cos^2x)^3=1$`, r`$\sin^4x-\cos^4x=1$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 3 },
    { title: r`Valeur en $\frac{\pi}{4}$ pour les puissances huitièmes`, prompt: r`Que vaut $\sin^8x+\cos^8x$ lorsque $x=\frac{\pi}{4}$ ?`, type: "numeric", answer: { type: "numeric", value: 0.125 }, difficulty: 3 },
    { title: r`Expression de $\sin^8x+\cos^8x$`, prompt: r`En posant $p=\sin^2x\cos^2x$, $\sin^8x+\cos^8x$ est égal à :`, type: "qcm", options: [r`$1-2p$`, r`$1-4p$`, r`$1-2p+p^2$, car on élèverait simplement $\sin^2x+\cos^2x=1$ au carré`, r`$1-4p+2p^2$`], answer: { type: "qcm", correct: [3] }, difficulty: 3 },
    { title: r`Identité des puissances huitièmes`, prompt: r`Vrai ou faux : pour tout réel $x$, on a $\sin^8x+\cos^8x=1-4\sin^2x\cos^2x+2\sin^4x\cos^4x$. Répondre par « vrai » ou « faux ».`, type: "short", answer: { type: "short", accepted: ["vrai"] }, difficulty: 4 },
    { title: r`Puissances quatrièmes avec un produit connu`, prompt: r`Soit $x$ un réel tel que $\sin x\cos x=\frac12$. Que vaut $\sin^4x+\cos^4x$ ?`, type: "numeric", answer: { type: "numeric", value: 0.5 }, difficulty: 4 },
    { title: r`Propriétés des puissances symétriques`, prompt: r`Parmi les affirmations suivantes, lesquelles sont vraies ? Cocher toutes les bonnes réponses.`, type: "multi", options: [r`$\sin^6x+\cos^6x=1-3\sin^2x\cos^2x$`, r`Si $\sin x\cos x=\frac12$, alors $\sin^6x+\cos^6x=\frac14$.`, r`$\sin^8x+\cos^8x=1-4\sin^2x\cos^2x+2\sin^4x\cos^4x$`, r`$\sin^4x+\cos^4x\le\frac12$ pour tout réel $x$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 4 },
    { title: r`Puissances huitièmes en $\frac{\pi}{8}$`, prompt: r`Que vaut $\sin^8x+\cos^8x$ lorsque $x=\frac{\pi}{8}$ ?`, type: "numeric", answer: { type: "numeric", value: 0.53125 }, difficulty: 4 },
    { title: r`Puissances dixièmes`, prompt: r`Soit $x$ un réel tel que $\sin x\cos x=\frac12$. Que vaut $\sin^{10}x+\cos^{10}x$ ?`, type: "qcm", options: [r`$\frac18$`, r`$\frac1{32}$`, r`$\frac1{16}$`, r`$\frac1{64}$, car les puissances dixièmes diviseraient encore le résultat par un facteur $2$ supplémentaire`], answer: { type: "qcm", correct: [2] }, difficulty: 5 },
    { title: r`Puissances douzièmes`, prompt: r`Vrai ou faux : pour tout réel $x$, on a $\sin^{12}x+\cos^{12}x=1-3\sin^2x\cos^2x$. Répondre par « vrai » ou « faux ».`, type: "short", answer: { type: "short", accepted: ["faux"] }, difficulty: 5 },
    { title: r`Retrouver le produit à partir de la somme`, prompt: r`Sachant que $\sin^6x+\cos^6x=\frac14$, que vaut $\lvert\sin x\cos x\rvert$ ?`, type: "numeric", answer: { type: "numeric", value: 0.5 }, difficulty: 6 },
    { title: r`Synthèse sur les puissances symétriques`, prompt: r`Parmi les identités ou inégalités suivantes, lesquelles sont vraies pour tout réel $x$ ? Cocher toutes les bonnes réponses.`, type: "multi", options: [r`$\sin^6x+\cos^6x=1-3\sin^2x\cos^2x$`, r`$\sin^4x+\cos^4x=1-2\sin^2x\cos^2x$`, r`$\sin^8x+\cos^8x=1-4\sin^2x\cos^2x+2\sin^4x\cos^4x$`, r`$\sin^6x+\cos^6x\le\frac14$ pour tout réel $x$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 6 },
  ],
  "1re-trigonometrie-p10-s3": [
    { title: r`Nombre de solutions de $\cos x=0$`, prompt: r`Combien de solutions l'équation $\cos x=0$ possède-t-elle dans $[0\,;\,2\pi[$ ?`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 1 },
    { title: r`Équation $\cos x=\cos\alpha$`, prompt: r`L'équation $\cos x=\cos\alpha$ équivaut à :`, type: "qcm", options: [r`$x=\alpha+2k\pi$ ou $x=-\alpha+2k\pi$, $k\in\mathbb{Z}$`, r`$x=\alpha+k\pi$, $k\in\mathbb{Z}$`, r`$x=\alpha+2k\pi$ ou $x=\pi-\alpha+2k\pi$, $k\in\mathbb{Z}$`, r`$x=-\alpha+k\pi$, $k\in\mathbb{Z}$`], answer: { type: "qcm", correct: [0] }, difficulty: 1 },
    { title: r`Zéro du sinus`, prompt: r`$x=0$ est-il solution de l'équation $\sin x=0$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 1 },
    { title: r`Nombre de solutions de $\sin x=0$`, prompt: r`Combien de solutions l'équation $\sin x=0$ possède-t-elle dans $[0\,;\,2\pi[$ ?`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 1 },
    { title: r`Équation $\tan x=\tan\alpha$`, prompt: r`L'équation $\tan x=\tan\alpha$ équivaut à :`, type: "qcm", options: [r`$x=\alpha+2k\pi$, $k\in\mathbb{Z}$`, r`$x=-\alpha+k\pi$, $k\in\mathbb{Z}$`, r`$x=\alpha+k\pi$, $k\in\mathbb{Z}$`, r`$x=\alpha+2k\pi$ ou $x=-\alpha+2k\pi$, $k\in\mathbb{Z}$`], answer: { type: "qcm", correct: [2] }, difficulty: 2 },
    { title: r`Solutions de $\cos x=\cos\frac{\pi}{4}$`, prompt: r`Combien de solutions l'équation $\cos x=\cos\frac{\pi}{4}$ possède-t-elle dans $[0\,;\,2\pi[$ ?`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 2 },
    { title: r`Équation $\sin x=\sin\alpha$`, prompt: r`L'équation $\sin x=\sin\alpha$ équivaut à :`, type: "qcm", options: [r`$x=\alpha+2k\pi$ ou $x=-\alpha+2k\pi$, $k\in\mathbb{Z}$`, r`$x=\alpha+2k\pi$ ou $x=\pi-\alpha+2k\pi$, $k\in\mathbb{Z}$`, r`$x=\alpha+k\pi$, $k\in\mathbb{Z}$`, r`$x=\pi-\alpha+2k\pi$ seulement, $k\in\mathbb{Z}$`], answer: { type: "qcm", correct: [1] }, difficulty: 2 },
    { title: r`Solution de $\cos x=0$`, prompt: r`Le réel $x=\frac{\pi}{2}$ est-il solution de l'équation $\cos x=0$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 2 },
    { title: r`Équivalences de base`, prompt: r`Cocher les équivalences vraies, avec $k\in\mathbb{Z}$.`, type: "multi", options: [r`$\cos x=0\iff x=\frac{\pi}{2}+k\pi$`, r`$\sin x=0\iff x=k\pi$`, r`$\tan x=\tan\frac{\pi}{3}\iff x=\frac{\pi}{3}+k\pi$`, r`$\cos x=\cos\alpha\iff x=\alpha+k\pi$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 3 },
    { title: r`Reconnaître une solution de $\sin x=\frac12$`, prompt: r`Parmi ces réels, lequel est solution de $\sin x=\frac12$ ?`, type: "qcm", options: [r`$\frac{\pi}{3}$`, r`$\frac{\pi}{4}$`, r`$\frac{\pi}{2}$`, r`$\frac{5\pi}{6}$`], answer: { type: "qcm", correct: [3] }, difficulty: 3 },
    { title: r`Solutions sur trois périodes`, prompt: r`Combien de solutions l'équation $\sin x=\frac12$ possède-t-elle dans $[0\,;\,3\pi[$ ?`, type: "numeric", answer: { type: "numeric", value: 4 }, difficulty: 3 },
    { title: r`Ensemble de solutions de $\cos x=\cos\frac{2\pi}{3}$`, prompt: r`L'ensemble des solutions dans $[0\,;\,2\pi[$ de l'équation $\cos x=\cos\frac{2\pi}{3}$ est :`, type: "qcm", options: [r`$\left\{\frac{2\pi}{3}\right\}$`, r`$\left\{\frac{2\pi}{3}\,;\,\frac{5\pi}{3}\right\}$`, r`$\left\{\frac{2\pi}{3}\,;\,\frac{4\pi}{3}\right\}$`, r`$\left\{\frac{\pi}{3}\,;\,\frac{5\pi}{3}\right\}$`], answer: { type: "qcm", correct: [2] }, difficulty: 3 },
    { title: r`Nombre de solutions de $\sin x=\frac{\sqrt2}{2}$`, prompt: r`L'équation $\sin x=\frac{\sqrt2}{2}$ possède-t-elle exactement deux solutions dans $[0\,;\,2\pi[$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 4 },
    { title: r`Équations et ensembles de solutions`, prompt: r`Cocher les affirmations vraies, avec $k\in\mathbb{Z}$.`, type: "multi", options: [r`l'équation $\cos x=0$ a pour solutions $x=\frac{\pi}{2}+k\pi$`, r`l'équation $\sin x=0$ a pour solutions $x=k\pi$`, r`l'équation $\tan x=1$ a pour solutions $x=\frac{\pi}{4}+2k\pi$`, r`l'équation $\sin x=\sin\frac{\pi}{6}$ a pour solutions $x=\frac{\pi}{6}+2k\pi$ ou $x=\frac{5\pi}{6}+2k\pi$`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 4 },
    { title: r`Solutions de $\tan x=1$`, prompt: r`Combien de solutions l'équation $\tan x=1$ possède-t-elle dans $[0\,;\,2\pi[$ ?`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 4 },
    { title: r`Équation avec angle double`, prompt: r`Combien de solutions l'équation $\cos(2x)=\frac12$ possède-t-elle dans $[0\,;\,2\pi[$ ?`, type: "numeric", answer: { type: "numeric", value: 4 }, difficulty: 4 },
    { title: r`Solutions de $\sin(2x)=0$`, prompt: r`L'ensemble des solutions dans $[0\,;\,\pi]$ de l'équation $\sin(2x)=0$ est :`, type: "qcm", options: [r`$\left\{0\,;\,\frac{\pi}{2}\,;\,\pi\right\}$`, r`$\left\{0\,;\,\pi\right\}$`, r`$\left\{\frac{\pi}{2}\right\}$`, r`$\left\{0\,;\,\frac{\pi}{4}\,;\,\frac{\pi}{2}\,;\,\frac{3\pi}{4}\,;\,\pi\right\}$`], answer: { type: "qcm", correct: [0] }, difficulty: 5 },
    { title: r`Équation impossible`, prompt: r`L'équation $\cos x=2$ admet-elle une solution réelle ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["non"] }, difficulty: 5 },
    { title: r`Équations classiques`, prompt: r`Cocher les affirmations vraies.`, type: "multi", options: [r`l'équation $\sin x=\frac12$ n'a aucune solution dans $[0\,;\,2\pi[$`, r`l'équation $\cos x=\frac12$ a exactement deux solutions dans $[0\,;\,2\pi[$`, r`l'équation $\tan x=0$ a pour solutions $x=k\pi$, $k\in\mathbb{Z}$`, r`l'équation $\sin x=-1$ a pour solution $x=\frac{3\pi}{2}$ dans $[0\,;\,2\pi[$`], answer: { type: "multi", correct: [1, 2, 3] }, difficulty: 6 },
    { title: r`Équation $\sin(2x)=\frac{\sqrt3}{2}$`, prompt: r`Combien de solutions l'équation $\sin(2x)=\frac{\sqrt3}{2}$ possède-t-elle dans $[0\,;\,2\pi[$ ?`, type: "numeric", answer: { type: "numeric", value: 4 }, difficulty: 6 },
  ],
  "1re-trigonometrie-p10-s4": [
    { title: r`Cosinus d'une somme`, prompt: r`Quelle est la valeur de $\cos\frac{\pi}{3}\cos\frac{\pi}{6}-\sin\frac{\pi}{3}\sin\frac{\pi}{6}$ ?`, type: "numeric", answer: { type: "numeric", value: 0 }, difficulty: 1 },
    { title: r`Formule de $\cos(a+b)$`, prompt: r`Pour tous réels $a$ et $b$, le nombre $\cos(a+b)$ est égal à :`, type: "qcm", options: [r`$\cos a\cos b+\sin a\sin b$`, r`$\cos a\cos b-\sin a\sin b$`, r`$\sin a\cos b+\cos a\sin b$`, r`$\sin a\sin b-\cos a\cos b$`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Formule de $\sin(a+b)$`, prompt: r`A-t-on $\sin(a+b)=\sin a\cos b+\cos a\sin b$ pour tous réels $a$ et $b$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 1 },
    { title: r`Sinus d'une somme`, prompt: r`Quelle est la valeur de $\sin\frac{\pi}{6}\cos\frac{\pi}{3}+\cos\frac{\pi}{6}\sin\frac{\pi}{3}$ ?`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 1 },
    { title: r`Formule de $\cos(a-b)$`, prompt: r`Pour tous réels $a$ et $b$, le nombre $\cos(a-b)$ est égal à :`, type: "qcm", options: [r`$\cos a\cos b-\sin a\sin b$`, r`$\sin a\cos b-\cos a\sin b$`, r`$\sin a\cos b+\cos a\sin b$`, r`$\cos a\cos b+\sin a\sin b$`], answer: { type: "qcm", correct: [3] }, difficulty: 2 },
    { title: r`Tangente d'une somme`, prompt: r`On donne $\tan a=2$ et $\tan b=3$, avec $a+b\ne\frac{\pi}{2}+k\pi$. Quelle est la valeur de $\tan(a+b)$ ?`, type: "numeric", answer: { type: "numeric", value: -1 }, difficulty: 2 },
    { title: r`Formule de $\sin(a-b)$`, prompt: r`Pour tous réels $a$ et $b$, le nombre $\sin(a-b)$ est égal à :`, type: "qcm", options: [r`$\sin a\cos b+\cos a\sin b$`, r`$\cos a\sin b-\sin a\cos b$`, r`$\sin a\cos b-\cos a\sin b$`, r`$\sin a\sin b-\cos a\cos b$`], answer: { type: "qcm", correct: [2] }, difficulty: 2 },
    { title: r`Formule de $\cos(a-b)$`, prompt: r`A-t-on $\cos(a-b)=\cos a\cos b+\sin a\sin b$ pour tous réels $a$ et $b$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 2 },
    { title: r`Formules d'addition`, prompt: r`Cocher les formules vraies pour tous réels $a$ et $b$.`, type: "multi", options: [r`$\cos(a+b)=\cos a\cos b-\sin a\sin b$`, r`$\sin(a+b)=\sin a\cos b+\cos a\sin b$`, r`$\tan(a-b)=\frac{\tan a-\tan b}{1+\tan a\tan b}$`, r`$\cos(a-b)=\cos a\cos b-\sin a\sin b$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 3 },
    { title: r`Sinus d'un angle remarquable`, prompt: r`La valeur de $\sin\left(\frac{\pi}{3}+\frac{\pi}{6}\right)$ est :`, type: "qcm", options: [r`$1$`, r`$\frac{\sqrt3}{2}$`, r`$\frac12$`, r`$0$`], answer: { type: "qcm", correct: [0] }, difficulty: 3 },
    { title: r`Sinus d'une somme avec des cosinus connus`, prompt: r`On donne $\cos a=\frac35$, $\sin a=\frac45$, $\cos b=\frac45$ et $\sin b=\frac35$, avec $a,b\in\left[0\,;\,\frac{\pi}{2}\right]$. Quelle est la valeur de $\sin(a+b)$ ?`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 3 },
    { title: r`Développer $\cos\left(\frac{\pi}{3}+x\right)$`, prompt: r`Pour tout réel $x$, l'expression $\cos\left(\frac{\pi}{3}+x\right)$ est égale à :`, type: "qcm", options: [r`$\frac12\cos x+\frac{\sqrt3}{2}\sin x$`, r`$\frac12\cos x-\frac{\sqrt3}{2}\sin x$`, r`$\frac{\sqrt3}{2}\cos x-\frac12\sin x$`, r`$\frac{\sqrt3}{2}\cos x+\frac12\sin x$`], answer: { type: "qcm", correct: [1] }, difficulty: 3 },
    { title: r`Formule de la tangente`, prompt: r`A-t-on $\tan(a+b)=\frac{\tan a+\tan b}{1-\tan a\tan b}$ lorsque $1-\tan a\tan b\ne 0$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 4 },
    { title: r`Applications numériques`, prompt: r`Cocher les égalités vraies.`, type: "multi", options: [r`$\cos\left(\frac{\pi}{4}+\frac{\pi}{4}\right)=0$`, r`$\sin\left(\frac{\pi}{4}-\frac{\pi}{4}\right)=\frac{\sqrt2}{2}$`, r`$\cos\left(\frac{\pi}{6}-\frac{\pi}{6}\right)=1$`, r`$\sin\left(\frac{\pi}{6}+\frac{\pi}{3}\right)=1$`], answer: { type: "multi", correct: [0, 2, 3] }, difficulty: 4 },
    { title: r`Tangente d'une somme de tangentes simples`, prompt: r`On donne $\tan a=\frac12$ et $\tan b=\frac13$. Quelle est la valeur de $\tan(a+b)$ ?`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 4 },
    { title: r`Cosinus d'une différence`, prompt: r`On donne $\cos a=\frac35$, $\sin a=\frac45$, $\cos b=\frac45$ et $\sin b=\frac35$, avec $a,b\in\left[0\,;\,\frac{\pi}{2}\right]$. Quelle est la valeur de $\cos(a-b)$ ?`, type: "numeric", answer: { type: "numeric", value: 0.96 }, difficulty: 4 },
    { title: r`Développer $\sin\left(x+\frac{\pi}{6}\right)$`, prompt: r`Pour tout réel $x$, l'expression $\sin\left(x+\frac{\pi}{6}\right)$ est égale à :`, type: "qcm", options: [r`$\frac12\sin x+\frac{\sqrt3}{2}\cos x$`, r`$\frac{\sqrt3}{2}\sin x-\frac12\cos x$`, r`$\frac12\sin x-\frac{\sqrt3}{2}\cos x$`, r`$\frac{\sqrt3}{2}\sin x+\frac12\cos x$`], answer: { type: "qcm", correct: [3] }, difficulty: 5 },
    { title: r`Existence d'une égalité`, prompt: r`Existe-t-il des réels $a$ et $b$ tels que $\cos(a+b)=\cos a+\cos b$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 5 },
    { title: r`Formules d'addition à reconnaître`, prompt: r`Cocher les formules vraies pour tous réels $a$ et $b$ lorsque les expressions sont définies.`, type: "multi", options: [r`$\tan(a+b)=\frac{\tan a+\tan b}{1-\tan a\tan b}$`, r`$\cos(a-b)=\cos a\cos b+\sin a\sin b$`, r`$\sin(a-b)=\sin a\cos b+\cos a\sin b$`, r`$\sin(a+b)=\sin a\cos b+\cos a\sin b$`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 6 },
    { title: r`Tangente d'une somme mixte`, prompt: r`On donne $\cos a=\frac35$, $\sin a=\frac45$ avec $a\in\left[0\,;\,\frac{\pi}{2}\right]$, et $\tan b=\frac{5}{12}$. Quelle est la valeur de $\tan(a+b)$ ?`, type: "numeric", answer: { type: "numeric", value: 3.9375 }, difficulty: 6 },
  ],
  "1re-trigonometrie-p10-s5": [
    { title: r`Cosinus double avec un cosinus connu`, prompt: r`Si $\cos a=\frac12$, quelle est la valeur de $\cos 2a$ ?`, type: "numeric", answer: { type: "numeric", value: -0.5 }, difficulty: 1 },
    { title: r`Formule de $\sin 2a$`, prompt: r`Pour tout réel $a$, le nombre $\sin 2a$ est égal à :`, type: "qcm", options: [r`$\sin^2 a-\cos^2 a$`, r`$2\sin a$`, r`$2\sin a\cos a$`, r`$\cos^2 a-\sin^2 a$`], answer: { type: "qcm", correct: [2] }, difficulty: 1 },
    { title: r`Cosinus double et carré`, prompt: r`A-t-on $\cos 2a=2\cos^2 a-1$ pour tout réel $a$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 1 },
    { title: r`Sinus double avec un angle remarquable`, prompt: r`Si $\sin a=\frac{\sqrt2}{2}$ et $\cos a=\frac{\sqrt2}{2}$, quelle est la valeur de $\sin 2a$ ?`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 1 },
    { title: r`Linéarisation de $\cos^2 a$`, prompt: r`Pour tout réel $a$, le nombre $\cos^2 a$ est égal à :`, type: "qcm", options: [r`$\frac{1+\cos 2a}{2}$`, r`$\frac{1-\cos 2a}{2}$`, r`$2(1+\cos 2a)$`, r`$\frac{1+\cos a}{2}$`], answer: { type: "qcm", correct: [0] }, difficulty: 2 },
    { title: r`Cosinus double avec un sinus connu`, prompt: r`Si $\sin a=\frac12$, quelle est la valeur de $\cos 2a$ ?`, type: "numeric", answer: { type: "numeric", value: 0.5 }, difficulty: 2 },
    { title: r`Linéarisation de $\sin^2 a$`, prompt: r`Pour tout réel $a$, le nombre $\sin^2 a$ est égal à :`, type: "qcm", options: [r`$\frac{1+\cos 2a}{2}$`, r`$\frac{1-\cos 2a}{2}$`, r`$\frac{\cos 2a-1}{2}$`, r`$\frac{1-\cos a}{2}$`], answer: { type: "qcm", correct: [1] }, difficulty: 2 },
    { title: r`Identité avec la tangente`, prompt: r`A-t-on $1+\tan^2 x=\frac{1}{\cos^2 x}$ pour tout réel $x$ tel que $\cos x\ne 0$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 2 },
    { title: r`Formules de duplication et de linéarisation`, prompt: r`Cocher les formules vraies pour tout réel $a$ et tout $x$ tel que $\cos x\ne 0$.`, type: "multi", options: [r`$\sin 2a=2\sin^2 a$`, r`$\cos^2 a=\frac{1+\cos 2a}{2}$`, r`$\sin^2 a=\frac{1-\cos 2a}{2}$`, r`$1+\tan^2 x=\frac{1}{\cos^2 x}$`], answer: { type: "multi", correct: [1, 2, 3] }, difficulty: 3 },
    { title: r`Sinus double en $\frac{\pi}{12}$`, prompt: r`La valeur de $2\sin\frac{\pi}{12}\cos\frac{\pi}{12}$ est :`, type: "qcm", options: [r`$\frac{\sqrt3}{2}$`, r`$\frac{\sqrt2}{2}$`, r`$1$`, r`$\frac12$`], answer: { type: "qcm", correct: [3] }, difficulty: 3 },
    { title: r`Cosinus double en $\frac{\pi}{6}$`, prompt: r`Quelle est la valeur de $2\cos^2\frac{\pi}{6}-1$ ?`, type: "numeric", answer: { type: "numeric", value: 0.5 }, difficulty: 3 },
    { title: r`Produit $\sin a\cos b$`, prompt: r`Pour tous réels $a$ et $b$, le produit $\sin a\cos b$ est égal à :`, type: "qcm", options: [r`$\frac{\sin(a+b)-\sin(a-b)}{2}$`, r`$\frac{\cos(a-b)+\cos(a+b)}{2}$`, r`$\frac{\sin(a+b)+\sin(a-b)}{2}$`, r`$\frac{\cos(a-b)-\cos(a+b)}{2}$`], answer: { type: "qcm", correct: [2] }, difficulty: 3 },
    { title: r`Formule de $\tan 2a$`, prompt: r`A-t-on $\tan 2a=\frac{2\tan a}{1-\tan^2 a}$ lorsque les expressions sont définies ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 4 },
    { title: r`Formules produit-somme`, prompt: r`Cocher les formules vraies pour tous réels $a$ et $b$.`, type: "multi", options: [r`$\cos a\cos b=\frac{\cos(a-b)+\cos(a+b)}{2}$`, r`$\sin a\sin b=\frac{\cos(a-b)-\cos(a+b)}{2}$`, r`$\sin a\cos b=\frac{\sin(a-b)-\sin(a+b)}{2}$`, r`$\sin 2a=2\sin a\cos a$`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 4 },
    { title: r`Carré d'une différence de carrés`, prompt: r`Quelle est la valeur de $\left(\cos^2\frac{\pi}{12}-\sin^2\frac{\pi}{12}\right)^2$ ?`, type: "numeric", answer: { type: "numeric", value: 0.75 }, difficulty: 4 },
    { title: r`Cosinus double avec un triplet pythagoricien`, prompt: r`Sachant que $\cos a=\frac35$ et $\sin a=\frac45$, quelle est la valeur de $\cos 2a$ ?`, type: "numeric", answer: { type: "numeric", value: -0.28 }, difficulty: 4 },
    { title: r`Tangente double`, prompt: r`Sachant que $\tan a=\frac12$, la valeur de $\tan 2a$ est :`, type: "qcm", options: [r`$\frac43$`, r`$1$`, r`$\frac34$`, r`$\frac45$`], answer: { type: "qcm", correct: [0] }, difficulty: 5 },
    { title: r`Sinus double d'un angle remarquable`, prompt: r`Sachant que $\sin a=\frac12$ et $\cos a=\frac{\sqrt3}{2}$, a-t-on $\sin 2a=\frac{\sqrt3}{2}$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 5 },
    { title: r`Conséquences d'un cosinus connu`, prompt: r`Sachant que $\cos a=\frac12$, cocher les affirmations vraies.`, type: "multi", options: [r`$\cos 2a=-\frac12$`, r`$\cos^2 a=\frac34$`, r`$\sin^2 a=\frac34$`, r`$1+\tan^2 a=4$`], answer: { type: "multi", correct: [0, 2, 3] }, difficulty: 6 },
    { title: r`Simplification d'une expression`, prompt: r`Sachant que $\cos a=\frac23$, quelle est la valeur de $\cos 2a+2\sin^2 a$ ?`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 6 },
  ],
  "1re-trigonometrie-p10-s6": [
    { title: r`Amplitude de $3\cos x+4\sin x$`, prompt: r`Quelle est la valeur de $R$ pour l'expression $3\cos x+4\sin x$ écrite sous la forme $R\cos(x-\varphi)$ avec $R>0$ ?`, type: "numeric", answer: { type: "numeric", value: 5 }, difficulty: 1 },
    { title: r`Formule de l'amplitude`, prompt: r`Pour l'expression $a\cos x+b\sin x$, l'amplitude $R$ vaut :`, type: "qcm", options: [r`$a^2+b^2$`, r`$|a|+|b|$`, r`$\sqrt{a^2-b^2}$`, r`$\sqrt{a^2+b^2}$`], answer: { type: "qcm", correct: [3] }, difficulty: 1 },
    { title: r`Amplitude de $\cos x+\sin x$`, prompt: r`Peut-on écrire $\cos x+\sin x$ sous la forme $R\cos(x-\varphi)$ avec $R=\sqrt2$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 1 },
    { title: r`Amplitude de $5\cos x+12\sin x$`, prompt: r`Quelle est la valeur de $R$ pour l'expression $5\cos x+12\sin x$ écrite sous la forme $R\cos(x-\varphi)$ avec $R>0$ ?`, type: "numeric", answer: { type: "numeric", value: 13 }, difficulty: 1 },
    { title: r`Calcul de $\cos\varphi$`, prompt: r`Si $a\cos x+b\sin x=R\cos(x-\varphi)$, alors $\cos\varphi$ est égal à :`, type: "qcm", options: [r`$\frac{b}{R}$`, r`$\frac{a}{R}$`, r`$\frac{R}{a}$`, r`$-\frac{a}{R}$`], answer: { type: "qcm", correct: [1] }, difficulty: 2 },
    { title: r`Carré de l'amplitude`, prompt: r`Pour $a=1$ et $b=2$, quelle est la valeur de $R^2$ dans l'écriture $a\cos x+b\sin x=R\cos(x-\varphi)$ ?`, type: "numeric", answer: { type: "numeric", value: 5 }, difficulty: 2 },
    { title: r`Condition d'existence de solutions`, prompt: r`L'équation $a\cos x+b\sin x=c$ possède des solutions si et seulement si :`, type: "qcm", options: [r`$c^2\le a^2+b^2$`, r`$c^2\ge a^2+b^2$`, r`$c\le a+b$`, r`$c=0$`], answer: { type: "qcm", correct: [0] }, difficulty: 2 },
    { title: r`Équation sans solution`, prompt: r`L'équation $\cos x+\sin x=2$ possède-t-elle une solution ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["non"] }, difficulty: 2 },
    { title: r`Forme linéaire et existence`, prompt: r`Cocher les affirmations vraies.`, type: "multi", options: [r`si $a=3$ et $b=4$, alors $R=5$`, r`$a\cos x+b\sin x=R\cos(x-\varphi)$ avec $\cos\varphi=\frac{a}{R}$`, r`dans cette écriture, $\sin\varphi=\frac{b}{R}$`, r`l'équation $\cos x+\sin x=1$ n'a pas de solution`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 3 },
    { title: r`Équation $3\cos x+4\sin x=6$`, prompt: r`L'équation $3\cos x+4\sin x=6$ :`, type: "qcm", options: [r`a une infinité de solutions`, r`a exactement une solution`, r`n'a aucune solution`, r`a exactement deux solutions`], answer: { type: "qcm", correct: [2] }, difficulty: 3 },
    { title: r`Amplitude de $\sqrt3\cos x+\sin x$`, prompt: r`On écrit $\sqrt3\cos x+\sin x=R\cos(x-\varphi)$ avec $R>0$. Quelle est la valeur de $R$ ?`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 3 },
    { title: r`Réduire $\sqrt3\cos x+\sin x$`, prompt: r`Pour tout réel $x$, l'expression $\sqrt3\cos x+\sin x$ est égale à :`, type: "qcm", options: [r`$2\cos\left(x+\frac{\pi}{6}\right)$`, r`$\cos\left(x-\frac{\pi}{3}\right)$`, r`$\sqrt2\cos\left(x-\frac{\pi}{4}\right)$`, r`$2\cos\left(x-\frac{\pi}{6}\right)$`], answer: { type: "qcm", correct: [3] }, difficulty: 3 },
    { title: r`Équation au maximum de l'amplitude`, prompt: r`L'équation $\sqrt3\cos x+\sin x=2$ possède-t-elle une solution ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 4 },
    { title: r`Étude de $3\cos x+4\sin x$`, prompt: r`On considère $f(x)=3\cos x+4\sin x$. Cocher les affirmations vraies.`, type: "multi", options: [r`$R=5$`, r`l'équation $f(x)=5$ admet des solutions`, r`l'équation $f(x)=6$ admet des solutions`, r`$f(x)=5\cos(x-\varphi)$ avec $\cos\varphi=\frac35$ et $\sin\varphi=\frac45$`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 4 },
    { title: r`Nombre de solutions de $3\cos x+4\sin x=5$`, prompt: r`Combien de solutions l'équation $3\cos x+4\sin x=5$ possède-t-elle dans $[0\,;\,2\pi[$ ?`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 4 },
    { title: r`Équation $\cos x-\sqrt3\sin x=1$`, prompt: r`Combien de solutions l'équation $\cos x-\sqrt3\sin x=1$ possède-t-elle dans $[0\,;\,2\pi[$ ?`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 4 },
    { title: r`Nombre de solutions de $2\cos x+2\sin x=1$`, prompt: r`Combien de solutions l'équation $2\cos x+2\sin x=1$ possède-t-elle dans $[0\,;\,2\pi[$ ?`, type: "qcm", options: [r`$0$`, r`$2$`, r`$1$`, r`$4$`], answer: { type: "qcm", correct: [1] }, difficulty: 5 },
    { title: r`Équation au maximum pour $5$ et $12$`, prompt: r`L'équation $5\cos x+12\sin x=13$ possède-t-elle une solution ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 5 },
    { title: r`Bilan sur $3\cos x+4\sin x$`, prompt: r`Cocher les affirmations vraies concernant l'équation $3\cos x+4\sin x=c$.`, type: "multi", options: [r`l'équation $3\cos x+4\sin x=5$ admet une solution`, r`l'équation $3\cos x+4\sin x=5$ admet exactement deux solutions dans $[0\,;\,2\pi[$`, r`l'équation $3\cos x+4\sin x=6$ n'admet aucune solution`, r`l'équation $3\cos x+4\sin x=0$ admet deux solutions dans $[0\,;\,2\pi[$`], answer: { type: "multi", correct: [0, 2, 3] }, difficulty: 6 },
    { title: r`Déterminer l'angle $\varphi$`, prompt: r`On écrit $2\cos x+2\sin x=R\cos(x-\varphi)$ avec $R>0$ et $\varphi\in[0\,;\,2\pi[$. Quelle est la valeur de $\frac{\varphi}{\pi}$ ?`, type: "numeric", answer: { type: "numeric", value: 0.25 }, difficulty: 6 },
  ],
  "1re-trigonometrie-p10-s7": [
    { title: r`Dérivée de $\sin$ en $0$`, prompt: r`Quelle est la valeur de la dérivée de $\sin x$ en $x=0$ ?`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 1 },
    { title: r`Dérivée de $\cos$`, prompt: r`La dérivée de $\cos x$ est :`, type: "qcm", options: [r`$-\sin x$`, r`$\sin x$`, r`$\cos x$`, r`$-\cos x$`], answer: { type: "qcm", correct: [0] }, difficulty: 1 },
    { title: r`Limite usuelle du sinus`, prompt: r`A-t-on $\lim_{h\to 0}\frac{\sin h}{h}=1$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 1 },
    { title: r`Dérivée de $\cos$ en $\frac{\pi}{2}$`, prompt: r`Quelle est la valeur de la dérivée de $\cos x$ en $x=\frac{\pi}{2}$ ?`, type: "numeric", answer: { type: "numeric", value: -1 }, difficulty: 1 },
    { title: r`Limite de $(\cos h-1)/h$`, prompt: r`La limite $\lim_{h\to 0}\frac{\cos h-1}{h}$ est égale à :`, type: "qcm", options: [r`$1$`, r`$-1$`, r`$0$`, r`$+\infty$`], answer: { type: "qcm", correct: [2] }, difficulty: 2 },
    { title: r`Dérivée en $0$ d'une combinaison`, prompt: r`Soit $f(x)=2\sin x+3\cos x$. Quelle est la valeur de $f'(0)$ ?`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 2 },
    { title: r`Valeur exacte de $\cos\frac{\pi}{12}$`, prompt: r`La valeur de $\cos\frac{\pi}{12}$ est :`, type: "qcm", options: [r`$\frac{\sqrt6-\sqrt2}{4}$`, r`$\frac{\sqrt6+\sqrt2}{2}$`, r`$\frac{\sqrt6+\sqrt2}{4}$`, r`$\frac{\sqrt2-\sqrt6}{4}$`], answer: { type: "qcm", correct: [2] }, difficulty: 2 },
    { title: r`Cosinus de $\frac{\pi}{5}$`, prompt: r`A-t-on $\cos\frac{\pi}{5}=\frac{1+\sqrt5}{4}$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 2 },
    { title: r`Valeurs exactes à reconnaître`, prompt: r`Cocher les égalités exactes.`, type: "multi", options: [r`$\sin\frac{\pi}{12}=\frac{\sqrt6+\sqrt2}{4}$`, r`$\cos\frac{\pi}{12}=\frac{\sqrt6+\sqrt2}{4}$`, r`$\sin\frac{\pi}{12}=\frac{\sqrt6-\sqrt2}{4}$`, r`$\cos\frac{\pi}{5}=\frac{1+\sqrt5}{4}$`], answer: { type: "multi", correct: [1, 2, 3] }, difficulty: 3 },
    { title: r`Dérivée de $x\sin x$`, prompt: r`La dérivée de $f(x)=x\sin x$ est :`, type: "qcm", options: [r`$\cos x$`, r`$\sin x+x\cos x$`, r`$x\cos x$`, r`$\sin x-x\cos x$`], answer: { type: "qcm", correct: [1] }, difficulty: 3 },
    { title: r`Limite de $\sin(3h)/h$`, prompt: r`Quelle est la valeur de $\lim_{h\to 0}\frac{\sin(3h)}{h}$ ?`, type: "numeric", answer: { type: "numeric", value: 3 }, difficulty: 3 },
    { title: r`Limite de $(\cos x-1)/x^2$`, prompt: r`La limite $\lim_{x\to 0}\frac{\cos x-1}{x^2}$ est égale à :`, type: "qcm", options: [r`$0$`, r`$1$`, r`$-1$`, r`$-\frac12$`], answer: { type: "qcm", correct: [3] }, difficulty: 3 },
    { title: r`Dérivée de $\cos$`, prompt: r`La dérivée de la fonction $\cos x$ est-elle égale à $-\sin x$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 4 },
    { title: r`Limites et dérivées usuelles`, prompt: r`Cocher les affirmations vraies.`, type: "multi", options: [r`$\lim_{h\to 0}\frac{\sin h}{h}=1$`, r`$\lim_{h\to 0}\frac{\cos h-1}{h}=0$`, r`$\lim_{h\to 0}\frac{\sin h}{h}=0$`, r`la dérivée de $\sin x$ est $\cos x$`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 4 },
    { title: r`Dérivée en $\frac{\pi}{4}$`, prompt: r`Soit $f(x)=\sin x+\cos x$. Quelle est la valeur de $f'\left(\frac{\pi}{4}\right)$ ?`, type: "numeric", answer: { type: "numeric", value: 0 }, difficulty: 4 },
    { title: r`Combinaison de deux limites`, prompt: r`Quelle est la valeur de $\lim_{h\to 0}\left(\frac{\sin(2h)}{h}-\frac{\cos h-1}{h}\right)$ ?`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 4 },
    { title: r`Produit trigonométrique en $\frac{\pi}{12}$`, prompt: r`La valeur exacte de $\sin\frac{\pi}{12}\cos\frac{\pi}{12}$ est :`, type: "qcm", options: [r`$\frac12$`, r`$\frac{\sqrt3}{4}$`, r`$\frac14$`, r`$\frac{\sqrt2}{4}$`], answer: { type: "qcm", correct: [2] }, difficulty: 5 },
    { title: r`Dérivée d'une somme`, prompt: r`La fonction $f(x)=\sin x+\cos x$ a-t-elle pour dérivée $f'(x)=\cos x-\sin x$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 5 },
    { title: r`Limites de référence`, prompt: r`Cocher les limites vraies.`, type: "multi", options: [r`$\lim_{h\to 0}\frac{\sin h}{h}=1$`, r`$\lim_{h\to 0}\frac{\cos h-1}{h}=0$`, r`$\lim_{h\to 0}\frac{\sin(2h)}{h}=2$`, r`$\lim_{h\to 0}\frac{\sin h}{h^2}=1$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 6 },
    { title: r`Limite de $(\cos(2h)-1)/h^2$`, prompt: r`Quelle est la valeur de $\lim_{h\to 0}\frac{\cos(2h)-1}{h^2}$ ?`, type: "numeric", answer: { type: "numeric", value: -2 }, difficulty: 6 },
  ],
};

export const solutions: Record<string, string[]> = {
  "tle-trigonometrie-fonctions-s0": [
    r`**Étape 1 — Se ramener à un angle de référence.**
$\dfrac{5\pi}{6}=\pi-\dfrac{\pi}{6}$. La symétrie $\sin(\pi-x)=\sin x$ donne $\sin\left(\dfrac{5\pi}{6}\right)=\sin\left(\dfrac{\pi}{6}\right)$.
**Étape 2 — Utiliser une valeur remarquable.**
$\sin\left(\dfrac{\pi}{6}\right)=\dfrac{1}{2}$, donc $\sin\left(\dfrac{5\pi}{6}\right)=\dfrac{1}{2}$.
**Étape 3 — Écarter les distracteurs.**
$-\dfrac12$ et $-\dfrac{\sqrt3}{2}$ sont négatifs, impossible pour un angle du deuxième quadrant ; $\dfrac{\sqrt3}{2}$ est la valeur de $\sin\left(\dfrac{\pi}{3}\right)$ ou de $\cos\left(\dfrac{\pi}{6}\right)$.

> **Conclusion.** La bonne réponse est la proposition C : « $\dfrac{1}{2}$ ».`,
    r`**Étape 1 — Retrancher une période.**
$\dfrac{13\pi}{6}=\dfrac{12\pi}{6}+\dfrac{\pi}{6}=2\pi+\dfrac{\pi}{6}$. La fonction $\sin$ est périodique de période $2\pi$, donc $\sin\left(\dfrac{13\pi}{6}\right)=\sin\left(\dfrac{\pi}{6}\right)$.
**Étape 2 — Calculer.**
$\sin\left(\dfrac{\pi}{6}\right)=\dfrac{1}{2}=0{,}5$.
**Étape 3 — Vérifier sur le cercle.**
$x=\dfrac{13\pi}{6}$ et $x=\dfrac{\pi}{6}$ repèrent le même point du cercle trigonométrique : son ordonnée vaut bien $\dfrac{1}{2}$.

> **Conclusion.** On obtient $\sin\left(\dfrac{13\pi}{6}\right)=\boxed{0.5}$.`,
    r`**Étape 1 — Utiliser les bornes de la fonction sinus.**
Pour tout réel $x$, le point du cercle trigonométrique de coordonnées $(\cos x\,;\,\sin x)$ a une ordonnée comprise entre $-1$ et $1$ : $-1\le\sin x\le1$.
**Étape 2 — Montrer que la borne est atteinte.**
En $x=\dfrac{\pi}{2}$, $\sin\left(\dfrac{\pi}{2}\right)=1$. La valeur $1$ est donc atteinte, et c'est la plus grande valeur possible.
**Étape 3 — Conclure.**
La valeur maximale de $f(x)=\sin x$ sur $\mathbb{R}$ est $1$ (elle est atteinte en $\dfrac{\pi}{2}+2k\pi$, $k\in\mathbb{Z}$). Le minimum, lui, vaut $-1$.

> **Conclusion.** La valeur maximale est $\boxed{1}$, donc la réponse est « 1 ».`,
    r`**Étape 1 — Utiliser le lien entre cosinus et sinus.**
Pour tout réel $x$, on peut écrire $\cos\left(x+\dfrac{\pi}{2}\right)=\cos x\cos\dfrac{\pi}{2}-\sin x\sin\dfrac{\pi}{2}$.
**Étape 2 — Calculer.**
Comme $\cos\dfrac{\pi}{2}=0$ et $\sin\dfrac{\pi}{2}=1$, on obtient $\cos\left(x+\dfrac{\pi}{2}\right)=0-\sin x=-\sin x$.
**Étape 3 — Vérifier sur un exemple.**
Pour $x=0$ : $\cos\dfrac{\pi}{2}=0$ et $-\sin 0=0$. Pour $x=\dfrac{\pi}{2}$ : $\cos\pi=-1$ et $-\sin\dfrac{\pi}{2}=-1$.

> **Conclusion.** On obtient $\cos\left(x+\dfrac{\pi}{2}\right)=\boxed{-\sin x}$, soit $\text{-sin(x)}$.`,
    r`**Étape 1 — Situer l'angle.**
$\dfrac{2\pi}{3}=\pi-\dfrac{\pi}{3}$ est un angle du deuxième quadrant, où le cosinus est négatif.
**Étape 2 — Utiliser la symétrie.**
$\cos(\pi-x)=-\cos x$ donne $\cos\left(\dfrac{2\pi}{3}\right)=-\cos\left(\dfrac{\pi}{3}\right)=-\dfrac{1}{2}$.
**Étape 3 — Écarter les distracteurs.**
$\dfrac12$ est la valeur de $\cos\dfrac{\pi}{3}$ (oubli du signe) ; $\pm\dfrac{\sqrt3}{2}$ sont les sinus de $\dfrac{\pi}{3}$ et $\dfrac{2\pi}{3}$, pas les cosinus.

> **Conclusion.** La bonne réponse est la proposition A : « $-\dfrac{1}{2}$ ».`,
    r`**Étape 1 — Calculer chaque terme.**
$\dfrac{7\pi}{6}=\pi+\dfrac{\pi}{6}$, donc $\sin\left(\dfrac{7\pi}{6}\right)=-\sin\left(\dfrac{\pi}{6}\right)=-\dfrac{1}{2}$ (symétrie $\sin(x+\pi)=-\sin x$). D'autre part, $\cos\left(\dfrac{\pi}{3}\right)=\dfrac{1}{2}$.
**Étape 2 — Additionner.**
$\sin\left(\dfrac{7\pi}{6}\right)+\cos\left(\dfrac{\pi}{3}\right)=-\dfrac{1}{2}+\dfrac{1}{2}=0$.
**Étape 3 — Interpréter.**
Les angles $\dfrac{7\pi}{6}$ et $\dfrac{\pi}{3}$ sont diamétralement opposés sur le cercle : $\dfrac{7\pi}{6}=\dfrac{\pi}{3}+\pi$. Leurs sinus et cosinus changent de signe, d'où l'annulation.

> **Conclusion.** On obtient $\sin\left(\dfrac{7\pi}{6}\right)+\cos\left(\dfrac{\pi}{3}\right)=\boxed{0}$.`,
    r`**Étape 1 — Vérifier la proposition A.**
$\sin(x+2\pi)=\sin x$ pour tout réel $x$ : c'est la périodicité de période $2\pi$ du sinus. A est vraie.
**Étape 2 — Vérifier la proposition B.**
La fonction $\cos$ est paire : $\cos(-x)=\cos x$ et non $-\cos x$. B est fausse.
**Étape 3 — Vérifier les propositions C et D.**
$\sin(\pi-x)=\sin x$ (symétrie par rapport à l'axe des ordonnées) : C est vraie. $\cos(x+\pi)=-\cos x$ (symétrie centrale) : D est vraie.

> **Conclusion.** La proposition A est vraie, la proposition C est vraie et la proposition D est vraie ; la proposition B est fausse.`,
    r`**Étape 1 — Retrancher des périodes.**
$\dfrac{11\pi}{3}=\dfrac{12\pi}{3}-\dfrac{\pi}{3}=4\pi-\dfrac{\pi}{3}$. Or $4\pi=2\times2\pi$ est une période de $\cos$, donc $\cos\left(\dfrac{11\pi}{3}\right)=\cos\left(-\dfrac{\pi}{3}\right)$.
**Étape 2 — Utiliser la parité et la valeur remarquable.**
$\cos$ est paire, donc $\cos\left(-\dfrac{\pi}{3}\right)=\cos\left(\dfrac{\pi}{3}\right)=\dfrac{1}{2}$.
**Étape 3 — Vérifier.**
$\dfrac{11\pi}{3}$ et $-\dfrac{\pi}{3}$ diffèrent de $4\pi=2\times2\pi$ : ils repèrent le même point du cercle, d'abscisse $\dfrac12$.

> **Conclusion.** On obtient $\cos\left(\dfrac{11\pi}{3}\right)=\boxed{1/2}$, donc la réponse est « 1/2 ».`,
    r`**Étape 1 — Réduire chaque terme.**
Pour tout réel $x$, $\sin(x+\pi)=-\sin x$ et $\cos(x+\pi)=-\cos x$ : le point du cercle associé à $x+\pi$ est le symétrique de celui associé à $x$ par rapport à l'origine.
**Étape 2 — Additionner.**
$\sin(x+\pi)+\cos(x+\pi)=-\sin x-\cos x$.
**Étape 3 — Écarter les distracteurs.**
$\sin x+\cos x$ oublie le signe moins des deux termes ; $\sin x-\cos x$ et $-\sin x+\cos x$ ne changent qu'un seul signe.

> **Conclusion.** La bonne réponse est la proposition D : « $-\sin x-\cos x$ ».`,
    r`**Étape 1 — Utiliser l'identité fondamentale.**
Pour tout réel $x$, $\cos^2 x+\sin^2 x=1$, donc $\sin^2 x=1-\left(\dfrac{1}{3}\right)^2=1-\dfrac{1}{9}=\dfrac{8}{9}$.
**Étape 2 — Choisir le signe.**
$x\in\left[-\dfrac{\pi}{2}\,;\,0\right]$ : sur cet intervalle, le sinus est négatif. Donc $\sin x=-\sqrt{\dfrac{8}{9}}=-\dfrac{2\sqrt{2}}{3}$.
**Étape 3 — Arrondir.**
$\sqrt2\approx1{,}414\,214$, donc $\sin x\approx-\dfrac{2\times1{,}414\,214}{3}\approx-0{,}942\,809$. L'arrondi à $10^{-3}$ près est $-0{,}943$.

> **Conclusion.** On obtient $\sin x=-\dfrac{2\sqrt2}{3}\approx\boxed{-0.943}$.`,
    r`**Étape 1 — Vérifier la proposition A.**
$f(x+2\pi)=\sin(x+2\pi)+\cos(x+2\pi)=\sin x+\cos x=f(x)$ : $f$ est $2\pi$-périodique. A est vraie.
**Étape 2 — Vérifier les propositions B et C.**
$f(-x)=\sin(-x)+\cos(-x)=-\sin x+\cos x$, qui n'est ni égal à $f(x)$ ni à $-f(x)$ : $f$ n'est ni paire ni impaire. B et C sont fausses.
**Étape 3 — Vérifier la proposition D.**
$f\left(\dfrac{\pi}{4}\right)=\sin\dfrac{\pi}{4}+\cos\dfrac{\pi}{4}=\dfrac{\sqrt2}{2}+\dfrac{\sqrt2}{2}=\sqrt2$. D est vraie.

> **Conclusion.** La proposition A est vraie et la proposition D est vraie ; la proposition B est fausse et la proposition C est fausse.`,
    r`**Étape 1 — Développer $\sin\left(x+\dfrac{\pi}{2}\right)$.**
Pour tous réels $a$ et $b$, $\sin(a+b)=\sin a\cos b+\cos a\sin b$. Avec $a=x$ et $b=\dfrac{\pi}{2}$ : $\sin\left(x+\dfrac{\pi}{2}\right)=\sin x\cos\dfrac{\pi}{2}+\cos x\sin\dfrac{\pi}{2}$.
**Étape 2 — Calculer.**
Comme $\cos\dfrac{\pi}{2}=0$ et $\sin\dfrac{\pi}{2}=1$, on obtient $\sin\left(x+\dfrac{\pi}{2}\right)=0+\cos x=\cos x$.
**Étape 3 — Vérifier sur un exemple.**
Pour $x=0$ : $\sin\dfrac{\pi}{2}=1$ et $\cos 0=1$. Pour $x=\pi$ : $\sin\dfrac{3\pi}{2}=-1$ et $\cos\pi=-1$.

> **Conclusion.** On obtient $\sin\left(x+\dfrac{\pi}{2}\right)=\boxed{\cos x}$, soit $\text{cos(x)}$.`,
    r`**Étape 1 — Utiliser l'identité fondamentale.**
$\cos^2 x=1-\sin^2 x=1-\left(\dfrac{\sqrt5}{5}\right)^2=1-\dfrac{5}{25}=\dfrac{20}{25}=\dfrac{4}{5}$.
**Étape 2 — Choisir le signe.**
$x\in\left]\dfrac{\pi}{2}\,;\,\pi\right[$ : dans le deuxième quadrant, le cosinus est négatif. Donc $\cos x=-\sqrt{\dfrac45}=-\dfrac{2}{\sqrt5}=-\dfrac{2\sqrt5}{5}$.
**Étape 3 — Écarter les distracteurs.**
$\dfrac{2\sqrt5}{5}$ est l'oubli du signe ; $-\dfrac{\sqrt5}{5}$ est $-\sin x$ ; $\dfrac45$ est $\cos^2 x$ et non $\cos x$.

> **Conclusion.** La bonne réponse est la proposition B : « $-\dfrac{2\sqrt5}{5}$ ».`,
    r`**Étape 1 — Calculer $\cos^2 x$.**
$\cos^2 x=1-\sin^2 x=1-\left(-\dfrac{5}{13}\right)^2=1-\dfrac{25}{169}=\dfrac{144}{169}$.
**Étape 2 — Choisir le signe.**
$x\in\left]-\pi\,;\,-\dfrac{\pi}{2}\right[$ : cet intervalle correspond au troisième quadrant, où le cosinus est négatif. Donc $\cos x=-\sqrt{\dfrac{144}{169}}=-\dfrac{12}{13}$.
**Étape 3 — Arrondir.**
$\dfrac{12}{13}\approx0{,}923\,077$, donc $\cos x\approx-0{,}923\,077$. L'arrondi à $10^{-3}$ près est $-0{,}923$.

> **Conclusion.** On obtient $\cos x=-\dfrac{12}{13}\approx\boxed{-0.923}$.`,
    r`**Étape 1 — Vérifier la proposition A.**
$f(x)=\sin(3x)$. Pour tout réel $x$, $f\left(x+\dfrac{2\pi}{3}\right)=\sin\left(3x+2\pi\right)=\sin(3x)=f(x)$. La période est $\dfrac{2\pi}{3}$ : A est vraie.
**Étape 2 — Vérifier les propositions B et C.**
$g(x)=\cos\left(x-\dfrac{\pi}{4}\right)$. $g(-x)=\cos\left(-x-\dfrac{\pi}{4}\right)=\cos\left(x+\dfrac{\pi}{4}\right)\ne g(x)$ en général : $g$ n'est pas paire, B est fausse. En revanche $\sin(-x)+\sin x=-\sin x+\sin x=0$ car $\sin$ est impaire : C est vraie.
**Étape 3 — Vérifier la proposition D.**
$h(x)=\sin x\cos x$. $h(-x)=\sin(-x)\cos(-x)=(-\sin x)(\cos x)=-h(x)$ : $h$ est impaire, pas paire. D est fausse.

> **Conclusion.** La proposition A est vraie et la proposition C est vraie ; la proposition B est fausse et la proposition D est fausse.`,
    r`**Étape 1 — Faire apparaître une période.**
$\dfrac{5\pi}{2}=\dfrac{\pi}{2}+2\pi$. Donc $\cos\left(x-\dfrac{5\pi}{2}\right)=\cos\left(x-\dfrac{\pi}{2}-2\pi\right)=\cos\left(x-\dfrac{\pi}{2}\right)$ par périodicité de période $2\pi$.
**Étape 2 — Utiliser une formule d'addition.**
$\cos\left(x-\dfrac{\pi}{2}\right)=\cos x\cos\dfrac{\pi}{2}+\sin x\sin\dfrac{\pi}{2}$. Comme $\cos\dfrac{\pi}{2}=0$ et $\sin\dfrac{\pi}{2}=1$, on obtient $\cos\left(x-\dfrac{5\pi}{2}\right)=\sin x$.
**Étape 3 — Vérifier.**
Pour $x=0$ : $\cos\left(-\dfrac{5\pi}{2}\right)=\cos\left(-\dfrac{\pi}{2}\right)=0$ et $\sin 0=0$. Pour $x=\dfrac{\pi}{2}$ : $\cos(-2\pi)=1$ et $\sin\dfrac{\pi}{2}=1$.

> **Conclusion.** On obtient $\cos\left(x-\dfrac{5\pi}{2}\right)=\boxed{\sin x}$, soit $\text{sin(x)}$.`,
    r`**Étape 1 — Résoudre sur un intervalle de longueur $2\pi$.**
Sur $[0\,;\,2\pi[$, $\cos x=\dfrac12\iff x=\dfrac{\pi}{3}$ ou $x=\dfrac{5\pi}{3}$ : ce sont les deux points du cercle trigonométrique d'abscisse $\dfrac12$.
**Étape 2 — Compléter dans $[0\,;\,3\pi]$.**
En ajoutant $2\pi$ aux solutions : $\dfrac{\pi}{3}+2\pi=\dfrac{7\pi}{3}\approx2{,}33\pi\le3\pi$ et $\dfrac{5\pi}{3}+2\pi=\dfrac{11\pi}{3}\approx3{,}67\pi>3\pi$. Les solutions dans $[0\,;\,3\pi]$ sont donc $\dfrac{\pi}{3}$, $\dfrac{5\pi}{3}$ et $\dfrac{7\pi}{3}$.
**Étape 3 — Compter.**
Il y a exactement $3$ solutions.

> **Conclusion.** La bonne réponse est la proposition C : « $3$ ».`,
    r`**Étape 1 — Simplifier $f(x)$.**
Pour tout réel $x$, $\cos\left(\dfrac{\pi}{3}-x\right)=\cos\dfrac{\pi}{3}\cos x+\sin\dfrac{\pi}{3}\sin x=\dfrac12\cos x+\dfrac{\sqrt3}{2}\sin x$ et $\cos\left(\dfrac{\pi}{3}+x\right)=\cos\dfrac{\pi}{3}\cos x-\sin\dfrac{\pi}{3}\sin x=\dfrac12\cos x-\dfrac{\sqrt3}{2}\sin x$.
**Étape 2 — Additionner.**
Les termes en $\sin x$ s'annulent : $f(x)=\cos x$.
**Étape 3 — Calculer $f\left(\dfrac{5\pi}{6}\right)$ et arrondir.**
$f\left(\dfrac{5\pi}{6}\right)=\cos\left(\dfrac{5\pi}{6}\right)=-\dfrac{\sqrt3}{2}\approx-0{,}866\,025$. L'arrondi à $10^{-3}$ près est $-0{,}866$.

> **Conclusion.** On obtient $f\left(\dfrac{5\pi}{6}\right)=\boxed{-0.866}$.`,
    r`**Étape 1 — Période de chaque terme.**
Le terme $\sin\left(\dfrac{x}{2}\right)$ est de période $\dfrac{2\pi}{1/2}=4\pi$ ; le terme $\cos\left(\dfrac{x}{3}\right)$ est de période $\dfrac{2\pi}{1/3}=6\pi$.
**Étape 2 — Chercher un multiple commun.**
Une période de $f$ doit être commune aux deux termes. Le plus petit multiple commun strictement positif de $4\pi$ et $6\pi$ est $12\pi$ : en effet $12\pi=3\times4\pi=2\times6\pi$, et aucun multiple plus petit ne convient.
**Étape 3 — Vérifier.**
$f(x+12\pi)=\sin\left(\dfrac{x}{2}+6\pi\right)+\cos\left(\dfrac{x}{3}+4\pi\right)=\sin\left(\dfrac{x}{2}\right)+\cos\left(\dfrac{x}{3}\right)=f(x)$. La plus petite période est donc $12\pi$.

> **Conclusion.** La bonne réponse est la proposition A : « $12\pi$ ».`,
    r`**Étape 1 — Déterminer $\cos x$.**
$x\in\left]\pi\,;\,\dfrac{3\pi}{2}\right[$ est dans le troisième quadrant, où le cosinus est négatif. $\cos^2 x=1-\sin^2 x=1-\left(-\dfrac{12}{13}\right)^2=1-\dfrac{144}{169}=\dfrac{25}{169}$, donc $\cos x=-\dfrac{5}{13}$.
**Étape 2 — Développer $\cos\left(x+\dfrac{\pi}{3}\right)$.**
$\cos\left(x+\dfrac{\pi}{3}\right)=\cos x\cos\dfrac{\pi}{3}-\sin x\sin\dfrac{\pi}{3}=\left(-\dfrac{5}{13}\right)\times\dfrac12-\left(-\dfrac{12}{13}\right)\times\dfrac{\sqrt3}{2}$.
**Étape 3 — Calculer et arrondir.**
On obtient $\dfrac{-5+12\sqrt3}{26}$. Or $12\sqrt3\approx20{,}784\,610$, donc $\dfrac{15{,}784\,610}{26}\approx0{,}607\,100$. L'arrondi à $10^{-3}$ près est $0{,}607$.

> **Conclusion.** On obtient $\cos\left(x+\dfrac{\pi}{3}\right)=\dfrac{-5+12\sqrt3}{26}\approx\boxed{0.607}$.`,
  ],
  "tle-trigonometrie-fonctions-s1": [
    r`**Étape 1 — Connaître la formule de référence.**
La fonction $\cos$ est dérivable sur $\mathbb{R}$ et, pour tout réel $x$, $(\cos x)'=-\sin x$.
**Étape 2 — Interpréter le signe.**
Quand $x$ augmente au voisinage de $0$, $\cos x$ diminue (de $1$ vers $0$) : la dérivée en $0$ vaut $-\sin 0=0$. En $x=\dfrac{\pi}{2}$, $\cos$ décroît et $-\sin\dfrac{\pi}{2}=-1$.
**Étape 3 — Écarter les distracteurs.**
$\sin x$ est la dérivée de $-\cos x$ ; $\cos x$ et $-\cos x$ confondent la fonction avec sa dérivée ou avec le sinus.

> **Conclusion.** La bonne réponse est la proposition B : « $-\sin x$ ».`,
    r`**Étape 1 — Dériver avec $u(x)=3x$.**
$u$ est dérivable sur $\mathbb{R}$ avec $u'(x)=3$. La formule $(\sin u)'=u'\cos u$ donne $f'(x)=3\cos(3x)$.
**Étape 2 — Évaluer en $0$.**
$f'(0)=3\cos(0)=3\times1=3$.
**Étape 3 — Vérifier.**
Au voisinage de $0$, $\sin(3x)\approx3x$ : le coefficient directeur de la tangente à l'origine est bien $3$.
**Étape 4 — Contrôle par le taux d'accroissement.**
$\lim_{h\to0}\dfrac{\sin(3h)}{h}=3\lim_{h\to0}\dfrac{\sin(3h)}{3h}=3\times1=3$, ce qui confirme le résultat.

> **Conclusion.** On obtient $f'(0)=\boxed{3}$.`,
    r`**Étape 1 — Dériver.**
Avec $u(x)=5x$, $u'(x)=5$, donc $f'(x)=5\cos(5x)$.
**Étape 2 — Évaluer en $0$.**
$f'(0)=5\cos(0)=5\times1=5$.
**Étape 3 — Interpréter.**
La courbe de $f(x)=\sin(5x)$ a pour tangente à l'origine la droite d'équation $y=5x$ : le sinus est cinq fois plus raide que $\sin x$ en $0$.
**Étape 4 — Retrouver le résultat par le taux d'accroissement.**
$\lim_{h\to0}\dfrac{\sin(5h)}{h}=5\times\lim_{h\to0}\dfrac{\sin(5h)}{5h}=5\times1=5$ : on retrouve bien $f'(0)=5$.

> **Conclusion.** On obtient $f'(0)=\boxed{5}$, donc la réponse est « 5 ».`,
    r`**Étape 1 — Poser $u(x)=4x$.**
La fonction $u$ est dérivable sur $\mathbb{R}$ avec $u'(x)=4$. La formule $(\cos u)'=-u'\sin u$ donne $f'(x)=-4\sin(4x)$.
**Étape 2 — Vérifier en $0$.**
$f'(0)=-4\sin 0=0$ : la courbe de $x\mapsto\cos(4x)$ admet une tangente horizontale en $0$, ce qui est cohérent avec son maximum $f(0)=1$.
**Étape 3 — Contrôle en $\dfrac{\pi}{8}$.**
$f'(x)=-4\sin(4x)$ donne $f'\left(\dfrac{\pi}{8}\right)=-4\sin\dfrac{\pi}{2}=-4$, ce qui correspond à la pente de la courbe en ce point.
**Étape 4 — Contrôle en $\dfrac{\pi}{4}$.**
$f'\left(\dfrac{\pi}{4}\right)=-4\sin\pi=0$ : la courbe admet une tangente horizontale en $\dfrac{\pi}{4}$, ce qui est cohérent avec le minimum local $f\left(\dfrac{\pi}{4}\right)=\cos\pi=-1$.

> **Conclusion.** On obtient $f'(x)=\boxed{-4\sin(4x)}$, soit $\text{-4sin(4x)}$.`,
    r`**Étape 1 — Reconnaître un carré.**
$f(x)=\sin^2 x=(\sin x)^2$. Avec la formule $(u^2)'=2uu'$ où $u(x)=\sin x$, $u'(x)=\cos x$, on obtient $f'(x)=2\sin x\cos x$.
**Étape 2 — Vérifier avec une formule de duplication.**
On sait que $2\sin x\cos x=\sin(2x)$, donc $f'(x)=\sin(2x)$. En $x=0$, $f'(0)=0$, ce qui est cohérent avec le minimum $f(0)=0$.
**Étape 3 — Écarter les distracteurs.**
$\cos^2 x$ est le carré de la dérivée et non la dérivée du carré ; $-2\sin x\cos x$ est la dérivée de $\cos^2 x$ ; $2\sin x$ oublie le facteur $\cos x$.

> **Conclusion.** La bonne réponse est la proposition A : « $2\sin x\cos x$ ».`,
    r`**Étape 1 — Dériver.**
$f(x)=\sin\left(2x-\dfrac{\pi}{3}\right)$. Avec $u(x)=2x-\dfrac{\pi}{3}$, $u'(x)=2$, donc $f'(x)=2\cos\left(2x-\dfrac{\pi}{3}\right)$.
**Étape 2 — Évaluer en $0$.**
$f'(0)=2\cos\left(-\dfrac{\pi}{3}\right)=2\cos\dfrac{\pi}{3}=2\times\dfrac12=1$, car la fonction $\cos$ est paire.
**Étape 3 — Interpréter.**
La valeur $1$, positive, indique que la courbe de $f$ monte au point d'abscisse $0$.

> **Conclusion.** On obtient $f'(0)=\boxed{1}$.`,
    r`**Étape 1 — Vérifier la proposition A.**
$(\sin(3x))'=3\cos(3x)$ : avec $u(x)=3x$, $u'(x)=3$, la formule $(\sin u)'=u'\cos u$ confirme la proposition. A est vraie.
**Étape 2 — Vérifier la proposition B.**
$(\cos(5x))'=-5\sin(5x)$ et non $5\sin(5x)$ : il manque le signe moins. B est fausse.
**Étape 3 — Vérifier les propositions C et D.**
$(\sin(x^2))'=2x\cos(x^2)$ (avec $u(x)=x^2$, $u'(x)=2x$) : C est vraie. $(\cos(x^2))'=-2x\sin(x^2)$ : D est vraie.

> **Conclusion.** La proposition A est vraie, la proposition C est vraie et la proposition D est vraie ; la proposition B est fausse.`,
    r`**Étape 1 — Dériver.**
$f(x)=\cos\left(\dfrac{\pi}{3}-x\right)$. On pose $u(x)=\dfrac{\pi}{3}-x$, donc $u'(x)=-1$. La formule $(\cos u)'=-u'\sin u$ donne $f'(x)=-(-1)\sin\left(\dfrac{\pi}{3}-x\right)=\sin\left(\dfrac{\pi}{3}-x\right)$.
**Étape 2 — Évaluer en $\dfrac{\pi}{6}$.**
$f'\left(\dfrac{\pi}{6}\right)=\sin\left(\dfrac{\pi}{3}-\dfrac{\pi}{6}\right)=\sin\dfrac{\pi}{6}=\dfrac{1}{2}$.
**Étape 3 — Vérifier.**
$f\left(\dfrac{\pi}{6}\right)=\cos\dfrac{\pi}{6}=\dfrac{\sqrt3}{2}$ ; la valeur $\dfrac12$ est positive, donc $f$ est croissante en $\dfrac{\pi}{6}$.

> **Conclusion.** On obtient $f'\left(\dfrac{\pi}{6}\right)=\boxed{1/2}$, donc la réponse est « 1/2 ».`,
    r`**Étape 1 — Reconnaître un produit.**
$f=uv$ avec $u(x)=x$, $u'(x)=1$ et $v(x)=\sin x$, $v'(x)=\cos x$. La formule $(uv)'=u'v+uv'$ donne $f'(x)=1\times\sin x+x\cos x=\sin x+x\cos x$.
**Étape 2 — Écarter les distracteurs.**
$\cos x$ est la dérivée de $\sin x$ seul ; $\sin x$ oublie le terme $uv'$ ; $\sin x-x\cos x$ inverse le signe du second terme.
**Étape 3 — Vérifier en $0$.**
$f(0)=0$ et $f'(0)=\sin 0+0\times\cos 0=0$ : la tangente à l'origine est horizontale. En $\dfrac{\pi}{2}$ : $f'\left(\dfrac{\pi}{2}\right)=1+0=1$.

> **Conclusion.** La bonne réponse est la proposition D : « $\sin x+x\cos x$ ».`,
    r`**Étape 1 — Dériver terme à terme.**
$f(x)=\sin(2x)+\cos x$. Avec $u(x)=2x$, $(\sin(2x))'=2\cos(2x)$ et $(\cos x)'=-\sin x$. Donc $f'(x)=2\cos(2x)-\sin x$.
**Étape 2 — Évaluer en $\pi$.**
$\cos(2\pi)=1$ et $\sin\pi=0$, donc $f'(\pi)=2\times1-0=2$.
**Étape 3 — Vérifier.**
En $x=\pi$, $\sin(2x)$ est croissant (dérivée $2\cos 2\pi=2>0$) tandis que $\cos x$ a une dérivée nulle ($-\sin\pi=0$). Le total vaut bien $2$.

> **Conclusion.** On obtient $f'(\pi)=\boxed{2}$.`,
    r`**Étape 1 — Vérifier les propositions A, B et C.**
$f(x)=(\cos x)^2$, donc $f'(x)=2\cos x\times(-\sin x)=-2\sin x\cos x$ : A est vraie et B est fausse. Comme $2\sin x\cos x=\sin(2x)$, on a aussi $f'(x)=-\sin(2x)$ : C est vraie.
**Étape 2 — Vérifier la proposition D.**
$f'\left(\dfrac{\pi}{4}\right)=-\sin\left(2\times\dfrac{\pi}{4}\right)=-\sin\dfrac{\pi}{2}=-1\ne0$. D est fausse.
**Étape 3 — Interpréter.**
$f(0)=1$ et $f'(0)=0$ : le maximum $1$ est atteint en $0$. En $\dfrac{\pi}{4}$, la fonction $f$ décroît strictement, d'où une dérivée négative.

> **Conclusion.** La proposition A est vraie et la proposition C est vraie ; la proposition B est fausse et la proposition D est fausse.`,
    r`**Étape 1 — Poser $u(x)=\pi-2x$.**
$u$ est dérivable sur $\mathbb{R}$ avec $u'(x)=-2$. La formule $(\cos u)'=-u'\sin u$ donne $f'(x)=-(-2)\sin(\pi-2x)=2\sin(\pi-2x)$.
**Étape 2 — Simplifier.**
Comme $\sin(\pi-X)=\sin X$, on a $\sin(\pi-2x)=\sin(2x)$. Donc $f'(x)=2\sin(2x)$.
**Étape 3 — Vérifier autrement.**
On pouvait aussi écrire $f(x)=\cos(\pi-2x)=-\cos(2x)$, dont la dérivée est $-(-2\sin(2x))=2\sin(2x)$. En $0$, $f'(0)=0$, cohérent avec le minimum $f(0)=-1$.

> **Conclusion.** On obtient $f'(x)=\boxed{2\sin(2x)}$, soit $\text{2sin(2x)}$.`,
    r`**Étape 1 — Calculer $f'$.**
$f(x)=x\sin x$ est un produit : $f'(x)=1\times\sin x+x\times\cos x=\sin x+x\cos x$.
**Étape 2 — Dériver à nouveau.**
$f''(x)=(\sin x)'+(x\cos x)'=\cos x+\left(1\times\cos x+x\times(-\sin x)\right)=2\cos x-x\sin x$.
**Étape 3 — Écarter les distracteurs.**
$\sin x+x\cos x$ est $f'$ et non $f''$ ; $2\cos x+x\sin x$ est faux car la dérivée de $x\cos x$ contient $-x\sin x$ ; $-\sin x$ est la dérivée seconde de $\sin x$.

> **Conclusion.** La bonne réponse est la proposition C : « $2\cos x-x\sin x$ ».`,
    r`**Étape 1 — Dériver un quotient.**
$f=\dfrac{u}{v}$ avec $u(x)=\sin x$, $u'(x)=\cos x$, $v(x)=x$ et $v'(x)=1$. Pour $x>0$ :
$$f'(x)=\frac{x\cos x-\sin x}{x^2}.$$
**Étape 2 — Évaluer en $\pi$.**
$\cos\pi=-1$ et $\sin\pi=0$, donc $f'(\pi)=\dfrac{\pi\times(-1)-0}{\pi^2}=\dfrac{-\pi}{\pi^2}=-\dfrac{1}{\pi}$.
**Étape 3 — Arrondir.**
$\dfrac{1}{\pi}\approx0{,}318\,310$, donc $f'(\pi)\approx-0{,}318\,310$. L'arrondi à $10^{-3}$ près est $-0{,}318$.

> **Conclusion.** On obtient $f'(\pi)=-\dfrac{1}{\pi}\approx\boxed{-0.318}$.`,
    r`**Étape 1 — Vérifier les propositions A et B.**
$(\sin(2x))'=2\cos(2x)$ (avec $u(x)=2x$, $u'(x)=2$) : A est vraie. $(\cos(2x))'=-2\sin(2x)$ : B est vraie.
**Étape 2 — Vérifier les propositions C et D.**
$(\sin^2 x)'=2\sin x\cos x=\sin(2x)$ : C est vraie. $(\cos^2 x)'=2\cos x(-\sin x)=-2\sin x\cos x=-\sin(2x)\ne\sin(2x)$ : D est fausse.
**Étape 3 — Retenir.**
Les dérivées de $\sin^2 x$ et $\cos^2 x$ sont opposées, ce qui est cohérent avec $\sin^2 x+\cos^2 x=1$, de dérivée nulle.

> **Conclusion.** La proposition A est vraie, la proposition B est vraie et la proposition C est vraie ; la proposition D est fausse.`,
    r`**Étape 1 — Dériver chaque terme.**
$(\sin(2x))'=2\cos(2x)$ et $(\cos(3x))'=-3\sin(3x)$. Donc $f'(x)=2\cos(2x)-3\sin(3x)$.
**Étape 2 — Vérifier en $0$.**
$f'(0)=2\cos 0-3\sin 0=2$. Or $f(0)=\sin 0+\cos 0=1$ et, pour $x$ petit, $f(x)\approx1+2x$ : la pente en $0$ est bien $2$.
**Étape 3 — Contrôle en $\dfrac{\pi}{2}$.**
$f'\left(\dfrac{\pi}{2}\right)=2\cos\pi-3\sin\dfrac{3\pi}{2}=2\times(-1)-3\times(-1)=1$.

> **Conclusion.** On obtient $f'(x)=\boxed{2\cos(2x)-3\sin(3x)}$, soit $\text{2cos(2x)-3sin(3x)}$.`,
    r`**Étape 1 — Dériver un produit.**
$f=uv$ avec $u(x)=\sin\left(\dfrac{x}{2}\right)$, $u'(x)=\dfrac{1}{2}\cos\left(\dfrac{x}{2}\right)$ et $v(x)=\cos(2x)$, $v'(x)=-2\sin(2x)$. Donc
$$f'(x)=\frac{1}{2}\cos\left(\frac{x}{2}\right)\cos(2x)-2\sin\left(\frac{x}{2}\right)\sin(2x).$$
**Étape 2 — Évaluer en $0$.**
$\cos 0=1$ et $\sin 0=0$, donc $f'(0)=\dfrac{1}{2}\times1\times1-2\times0\times0=\dfrac{1}{2}$.
**Étape 3 — Écarter les distracteurs.**
$0$ oublie la dérivée du premier facteur ; $1$ oublie le coefficient $\dfrac12$ ; $\dfrac{5}{2}$ additionne au lieu de soustraire.

> **Conclusion.** La bonne réponse est la proposition C : « $\dfrac{1}{2}$ ».`,
    r`**Étape 1 — Dériver un produit.**
$f=uv$ avec $u(x)=\sin x$, $u'(x)=\cos x$ et $v(x)=\sin(2x)$, $v'(x)=2\cos(2x)$. Donc $f'(x)=\cos x\sin(2x)+2\sin x\cos(2x)$.
**Étape 2 — Évaluer en $\dfrac{\pi}{4}$.**
$\cos\dfrac{\pi}{4}=\dfrac{\sqrt2}{2}$, $\sin\left(2\times\dfrac{\pi}{4}\right)=\sin\dfrac{\pi}{2}=1$, $\sin\dfrac{\pi}{4}=\dfrac{\sqrt2}{2}$ et $\cos\dfrac{\pi}{2}=0$. Ainsi $f'\left(\dfrac{\pi}{4}\right)=\dfrac{\sqrt2}{2}\times1+2\times\dfrac{\sqrt2}{2}\times0=\dfrac{\sqrt2}{2}$.
**Étape 3 — Arrondir.**
$\dfrac{\sqrt2}{2}\approx0{,}707\,107$, donc l'arrondi à $10^{-3}$ près est $0{,}707$.

> **Conclusion.** On obtient $f'\left(\dfrac{\pi}{4}\right)=\dfrac{\sqrt2}{2}\approx\boxed{0.707}$.`,
    r`**Étape 1 — Dériver un quotient.**
$f=\dfrac{u}{v}$ avec $u(x)=\sin x$, $u'(x)=\cos x$, $v(x)=1+\cos x$, $v'(x)=-\sin x$. Donc
$$f'(x)=\frac{\cos x(1+\cos x)-\sin x(-\sin x)}{(1+\cos x)^2}=\frac{\cos x+\cos^2 x+\sin^2 x}{(1+\cos x)^2}.$$
**Étape 2 — Simplifier.**
Comme $\cos^2 x+\sin^2 x=1$, le numérateur vaut $1+\cos x$. Ainsi $f'(x)=\dfrac{1+\cos x}{(1+\cos x)^2}=\dfrac{1}{1+\cos x}$.
**Étape 3 — Conclure.**
Sur $]-\pi\,;\,\pi[$, $1+\cos x>0$, donc $f'(x)>0$ : $f$ est strictement croissante. Les distracteurs ont un signe ou un dénominateur erronés.

> **Conclusion.** La bonne réponse est la proposition A : « $\dfrac{1}{1+\cos x}$ ».`,
    r`**Étape 1 — Dériver un produit.**
Posons $u(x)=\sin\left(x+\dfrac{\pi}{6}\right)$ et $v(x)=\cos\left(x-\dfrac{\pi}{6}\right)$. Alors $u'(x)=\cos\left(x+\dfrac{\pi}{6}\right)$ et $v'(x)=-\sin\left(x-\dfrac{\pi}{6}\right)$.
**Étape 2 — Simplifier la dérivée.**
$f'(x)=\cos\left(x+\dfrac{\pi}{6}\right)\cos\left(x-\dfrac{\pi}{6}\right)-\sin\left(x+\dfrac{\pi}{6}\right)\sin\left(x-\dfrac{\pi}{6}\right)=\cos\left(\left(x+\dfrac{\pi}{6}\right)+\left(x-\dfrac{\pi}{6}\right)\right)=\cos(2x)$.
**Étape 3 — Évaluer en $\dfrac{\pi}{3}$.**
$f'\left(\dfrac{\pi}{3}\right)=\cos\left(\dfrac{2\pi}{3}\right)=-\dfrac{1}{2}=-0{,}5$.

> **Conclusion.** On obtient $f'\left(\dfrac{\pi}{3}\right)=\boxed{-0.5}$.`,
  ],
  "tle-trigonometrie-fonctions-s2": [
    r`**Étape 1 — Étudier le signe de la dérivée.**
La fonction $\sin$ est dérivable sur $\mathbb{R}$ et $(\sin x)'=\cos x$. Sur $\left[-\dfrac{\pi}{2}\,;\,\dfrac{\pi}{2}\right]$, on sait que $\cos x\ge0$, avec égalité seulement aux bornes.
**Étape 2 — Conclure sur la monotonie.**
La dérivée est positive sur l'intervalle, donc la fonction $\sin$ est croissante sur $\left[-\dfrac{\pi}{2}\,;\,\dfrac{\pi}{2}\right]$ : elle passe de $\sin\left(-\dfrac{\pi}{2}\right)=-1$ à $\sin\left(\dfrac{\pi}{2}\right)=1$.
**Étape 3 — Écarter les distracteurs.**
La fonction $\sin$ n'est pas paire (elle est impaire) et elle n'est pas constante ; elle n'est pas décroissante sur cet intervalle puisque $\sin 0=0>\sin\left(-\dfrac{\pi}{2}\right)=-1$.

> **Conclusion.** La bonne réponse est la proposition C : « croissante ».`,
    r`**Étape 1 — Calculer chaque terme.**
$\sin\left(\dfrac{\pi}{4}\right)=\dfrac{\sqrt2}{2}$ et $\cos\left(\dfrac{\pi}{4}\right)=\dfrac{\sqrt2}{2}$, d'après les valeurs remarquables du cercle trigonométrique.
**Étape 2 — Additionner.**
$\sin\left(\dfrac{\pi}{4}\right)+\cos\left(\dfrac{\pi}{4}\right)=\dfrac{\sqrt2}{2}+\dfrac{\sqrt2}{2}=\sqrt2$.
**Étape 3 — Arrondir.**
$\sqrt2\approx1{,}414\,214$. L'arrondi à $10^{-3}$ près est $1{,}414$.

> **Conclusion.** On obtient $\sin\left(\dfrac{\pi}{4}\right)+\cos\left(\dfrac{\pi}{4}\right)=\sqrt2\approx\boxed{1.414}$.`,
    r`**Étape 1 — Situer l'angle sur le cercle.**
$\pi$ correspond au point de coordonnées $(-1\,;\,0)$ du cercle trigonométrique : son abscisse est le cosinus de $\pi$, son ordonnée le sinus.
**Étape 2 — Lire le cosinus.**
On lit $\cos\pi=-1$ et $\sin\pi=0$.
**Étape 3 — Vérifier avec la parité.**
$\pi$ est l'opposé de $-\pi$, et $\cos(-\pi)=\cos\pi$ puisque $\cos$ est paire : les deux angles donnent bien la même valeur $-1$.

> **Conclusion.** On obtient $\cos\pi=\boxed{-1}$, donc la réponse est « -1 ».`,
    r`**Étape 1 — Dériver terme à terme.**
La dérivée de $\sin x$ est $\cos x$ et la dérivée de $\cos x$ est $-\sin x$. Donc, pour tout réel $x$, $f'(x)=\cos x-\sin x$.
**Étape 2 — Interpréter le résultat.**
Cette dérivée s'annule en $x=\dfrac{\pi}{4}$ (car $\cos\dfrac{\pi}{4}=\sin\dfrac{\pi}{4}$) : la courbe de $f$ admet une tangente horizontale en $\dfrac{\pi}{4}$, ce qui correspond au maximum $f\left(\dfrac{\pi}{4}\right)=\sqrt2$.
**Étape 3 — Contrôler en $0$.**
$f'(0)=\cos0-\sin0=1-0=1$ : la courbe monte à l'origine, cohérent avec $f(0)=\cos0+\sin0=1$.

> **Conclusion.** On obtient $f'(x)=\boxed{\cos x-\sin x}$, soit $\text{cos(x)-sin(x)}$.`,
    r`**Étape 1 — Utiliser le signe de la dérivée.**
$(\cos x)'=-\sin x$. Sur $[-\pi\,;\,0]$, le sinus est négatif, donc $-\sin x\ge0$ : la dérivée du cosinus est positive sur cet intervalle.
**Étape 2 — Conclure sur la monotonie.**
La fonction $\cos$ est donc croissante sur $[-\pi\,;\,0]$ : elle passe de $\cos(-\pi)=-1$ à $\cos 0=1$.
**Étape 3 — Écarter les distracteurs.**
Sur $[0\,;\,\pi]$, $\cos$ décroît de $1$ à $-1$ et n'est donc pas croissante ; sur $[-\pi\,;\,\pi]$ elle change de sens ; sur $\left[0\,;\,\dfrac{\pi}{2}\right]$ elle décroît également.

> **Conclusion.** La bonne réponse est la proposition A : « $[-\pi\,;\,0]$ ».`,
    r`**Étape 1 — Exploiter l'imparité du sinus.**
La fonction $\sin$ est impaire : $\sin\left(-\dfrac{\pi}{2}\right)=-\sin\left(\dfrac{\pi}{2}\right)=-1$.
**Étape 2 — Calculer la différence.**
$f\left(\dfrac{\pi}{2}\right)=1$ et $f\left(-\dfrac{\pi}{2}\right)=-1$, donc $f\left(\dfrac{\pi}{2}\right)-f\left(-\dfrac{\pi}{2}\right)=1-(-1)=2$.
**Étape 3 — Interpréter.**
Sur $\left[-\dfrac{\pi}{2}\,;\,\dfrac{\pi}{2}\right]$, $\sin$ croît de $-1$ à $1$ : l'accroissement total vaut bien $2$, la valeur de l'amplitude du sinus.

> **Conclusion.** On obtient $f\left(\dfrac{\pi}{2}\right)-f\left(-\dfrac{\pi}{2}\right)=\boxed{2}$.`,
    r`**Étape 1 — Vérifier la proposition A.**
Sur $\left[-\dfrac{\pi}{2}\,;\,\dfrac{\pi}{2}\right]$, $\cos x\ge0$, donc $(\sin x)'=\cos x\ge0$ : $\sin$ est strictement croissante. A est vraie.
**Étape 2 — Vérifier les propositions B et C.**
Sur $[-\pi\,;\,0]$, $(\cos x)'=-\sin x\ge0$ car $\sin x\le0$ : $\cos$ est strictement croissante. B est vraie. En revanche, sur $[-\pi\,;\,\pi]$, $\sin$ décroît sur $\left[-\pi\,;\,-\dfrac{\pi}{2}\right]$ puis croît : elle n'y est pas croissante. C est fausse.
**Étape 3 — Vérifier la proposition D.**
Sur $[0\,;\,\pi]$, $\sin x\ge0$, donc $(\cos x)'=-\sin x\le0$ : $\cos$ est strictement décroissante. D est vraie.

> **Conclusion.** La proposition A est vraie, la proposition B est vraie et la proposition D est vraie ; la proposition C est fausse.`,
    r`**Étape 1 — Dériver.**
$f(x)=\sin x+\cos x$, donc $f'(x)=\cos x-\sin x$.
**Étape 2 — Évaluer en $\dfrac{\pi}{4}$.**
$\cos\dfrac{\pi}{4}=\sin\dfrac{\pi}{4}=\dfrac{\sqrt2}{2}$, donc $f'\left(\dfrac{\pi}{4}\right)=\dfrac{\sqrt2}{2}-\dfrac{\sqrt2}{2}=0$.
**Étape 3 — Interpréter.**
La dérivée s'annule en $\dfrac{\pi}{4}$ : la tangente à la courbe en ce point est horizontale. Comme $f\left(\dfrac{\pi}{4}\right)=\sqrt2$ est la plus grande valeur de $f$, il s'agit bien d'un maximum.

> **Conclusion.** On obtient $f'\left(\dfrac{\pi}{4}\right)=\boxed{0}$, donc la réponse est « 0 ».`,
    r`**Étape 1 — Dériver et chercher les points critiques.**
$f'(x)=\cos x-\sin x$. Sur $[-\pi\,;\,\pi]$, $f'(x)=0\iff\cos x=\sin x\iff x=\dfrac{\pi}{4}$ ou $x=-\dfrac{3\pi}{4}$ (en effet $\tan x=1\iff x=\dfrac{\pi}{4}+k\pi$).
**Étape 2 — Étudier le signe de $f'$ et calculer les valeurs.**
$f'(x)=\sqrt2\cos\left(x+\dfrac{\pi}{4}\right)$ est positif sur $\left[-\dfrac{3\pi}{4}\,;\,\dfrac{\pi}{4}\right]$, négatif ailleurs. Donc $f$ croît sur $\left[-\dfrac{3\pi}{4}\,;\,\dfrac{\pi}{4}\right]$ et décroît sur les deux autres morceaux. $f\left(\dfrac{\pi}{4}\right)=\dfrac{\sqrt2}{2}+\dfrac{\sqrt2}{2}=\sqrt2$ ; $f\left(-\dfrac{3\pi}{4}\right)=-\dfrac{\sqrt2}{2}-\dfrac{\sqrt2}{2}=-\sqrt2$.
**Étape 3 — Conclure.**
Le maximum sur $[-\pi\,;\,\pi]$ est $\sqrt2$, atteint en $x=\dfrac{\pi}{4}$ ; les distracteurs $1$, $2$ et $\dfrac{\sqrt2}{2}$ ne correspondent à aucune valeur de $f$.

> **Conclusion.** La bonne réponse est la proposition D : « $\sqrt2$ ».`,
    r`**Étape 1 — Écrire $f$ sous forme d'une seule fonction trigonométrique.**
Pour tout réel $x$, $\sin x+\cos x=\sqrt2\left(\dfrac{\sqrt2}{2}\sin x+\dfrac{\sqrt2}{2}\cos x\right)=\sqrt2\sin\left(x+\dfrac{\pi}{4}\right)$.
**Étape 2 — Lire le minimum.**
Comme $\sin\left(x+\dfrac{\pi}{4}\right)$ décrit $[-1\,;\,1]$ lorsque $x$ parcourt $[-\pi\,;\,\pi]$ (l'intervalle $\left[-\dfrac{3\pi}{4}\,;\,\dfrac{5\pi}{4}\right]$ contient une période complète), le minimum de $f$ vaut $-\sqrt2$. Il est atteint quand $x+\dfrac{\pi}{4}=-\dfrac{\pi}{2}$, soit $x=-\dfrac{3\pi}{4}$.
**Étape 3 — Arrondir.**
$\sqrt2\approx1{,}414\,214$, donc $-\sqrt2\approx-1{,}414\,214$. L'arrondi à $10^{-3}$ près est $-1{,}414$.

> **Conclusion.** Le minimum de $f$ est $-\sqrt2\approx\boxed{-1.414}$.`,
    r`**Étape 1 — Vérifier la proposition A.**
$f(x)=\sqrt2\sin\left(x+\dfrac{\pi}{4}\right)$ atteint son maximum $\sqrt2$ quand $x+\dfrac{\pi}{4}=\dfrac{\pi}{2}+2k\pi$, soit $x=\dfrac{\pi}{4}+2k\pi$. Sur $[-\pi\,;\,\pi]$, le seul point est $x=\dfrac{\pi}{4}$. A est vraie.
**Étape 2 — Vérifier les propositions B et C.**
$f'(x)=\cos x-\sin x=\sqrt2\cos\left(x+\dfrac{\pi}{4}\right)$. Sur $\left[-\dfrac{3\pi}{4}\,;\,\dfrac{\pi}{4}\right]$, $x+\dfrac{\pi}{4}\in\left[-\dfrac{\pi}{2}\,;\,\dfrac{\pi}{2}\right]$, donc $\cos\left(x+\dfrac{\pi}{4}\right)\ge0$ : $f$ est croissante. B est vraie. Sur $\left[-\pi\,;\,-\dfrac{3\pi}{4}\right]$, $x+\dfrac{\pi}{4}\in\left[-\dfrac{3\pi}{4}\,;\,-\dfrac{\pi}{2}\right]$, donc $\cos\left(x+\dfrac{\pi}{4}\right)\le0$ : $f$ est décroissante. C est vraie.
**Étape 3 — Vérifier la proposition D.**
$f(-\pi)=\sin(-\pi)+\cos(-\pi)=0-1=-1\ne1$. D est fausse.

> **Conclusion.** La proposition A est vraie, la proposition B est vraie et la proposition C est vraie ; la proposition D est fausse.`,
    r`**Étape 1 — Dériver terme à terme.**
La dérivée de $2\sin x$ est $2\cos x$. La dérivée de $-\cos x$ est $-(-\sin x)=+\sin x$. Donc, pour tout réel $x$, $f'(x)=2\cos x+\sin x$.
**Étape 2 — Contrôler en $0$.**
$f'(0)=2\cos0+\sin0=2$. Or $f(0)=2\sin0-\cos0=-1$ et, pour $x$ voisin de $0$, $f(x)\approx-1+2x$ : la pente de la tangente à l'origine vaut bien $2$.
**Étape 3 — Contrôler en $\dfrac{\pi}{2}$.**
$f'\left(\dfrac{\pi}{2}\right)=2\cos\dfrac{\pi}{2}+\sin\dfrac{\pi}{2}=0+1=1$, ce qui est cohérent avec $f\left(\dfrac{\pi}{2}\right)=2\sin\dfrac{\pi}{2}-\cos\dfrac{\pi}{2}=2$.

> **Conclusion.** On obtient $f'(x)=\boxed{2\cos x+\sin x}$, soit $\text{2cos(x)+sin(x)}$.`,
    r`**Étape 1 — Se ramener à une équation simple.**
$f(x)=0\iff\sin x=-\cos x\iff\tan x=-1$ (car $\cos x=0$ ne convient pas : $\sin x$ vaudrait $\pm1$). Sur $]-\pi\,;\,\pi]$, $\tan x=-1\iff x=-\dfrac{\pi}{4}$ ou $x=\dfrac{3\pi}{4}$. Les bornes $-\pi$ et $\pi$ ne sont pas solutions car $\sin(\pm\pi)+\cos(\pm\pi)=-1$.
**Étape 2 — Vérifier autrement.**
$f(x)=\sqrt2\sin\left(x+\dfrac{\pi}{4}\right)$, donc $f(x)=0\iff x+\dfrac{\pi}{4}=k\pi$, soit $x=-\dfrac{\pi}{4}+k\pi$. Dans $[-\pi\,;\,\pi]$, seuls $k=0$ et $k=1$ conviennent : $x=-\dfrac{\pi}{4}$ et $x=\dfrac{3\pi}{4}$.
**Étape 3 — Compter.**
Il y a donc exactement deux solutions.

> **Conclusion.** La bonne réponse est la proposition B : « $2$ ».`,
    r`**Étape 1 — Mettre $f$ sous forme d'une seule sinusoïde.**
$f(x)=2\sin x-\cos x=\sqrt5\left(\dfrac{2}{\sqrt5}\sin x-\dfrac{1}{\sqrt5}\cos x\right)=\sqrt5\sin(x-\varphi)$, où $\varphi$ vérifie $\cos\varphi=\dfrac{2}{\sqrt5}$ et $\sin\varphi=\dfrac{1}{\sqrt5}$.
**Étape 2 — Montrer que le maximum est atteint.**
Le maximum de $f$ est $\sqrt5$, atteint lorsque $x-\varphi=\dfrac{\pi}{2}+2k\pi$, soit $x=\dfrac{\pi}{2}+\varphi+2k\pi$. Pour $k=0$, $x=\dfrac{\pi}{2}+\varphi\approx1{,}571+0{,}464=2{,}034$, qui appartient bien à $[-\pi\,;\,\pi]$.
**Étape 3 — Arrondir.**
$\sqrt5\approx2{,}236\,068$. L'arrondi à $10^{-3}$ près est $2{,}236$.

> **Conclusion.** Le maximum de $f$ est $\sqrt5\approx\boxed{2.236}$.`,
    r`**Étape 1 — Vérifier la proposition A.**
Pour tout $x\in[0\,;\,\pi]$, $(\cos x)'=-\sin x\le0$, avec égalité isolée : $\cos$ est strictement décroissante. A est vraie.
**Étape 2 — Vérifier la proposition B.**
$(\sin x)'=\cos x$ est négatif sur $\left[-\pi\,;\,-\dfrac{\pi}{2}\right]$ mais positif sur $\left[-\dfrac{\pi}{2}\,;\,0\right]$. Ainsi $\sin$ décroît de $0$ à $-1$ puis croît de $-1$ à $0$ : elle n'est pas strictement décroissante sur $[-\pi\,;\,0]$. B est fausse.
**Étape 3 — Vérifier les propositions C et D.**
Pour tout réel $x$, $\sin x\le1$, donc a fortiori sur $[-\pi\,;\,\pi]$. C est vraie. Sur $[-\pi\,;\,\pi]$, $\cos$ décroît sur $[0\,;\,\pi]$ de $1$ à $-1$ et croît sur $[-\pi\,;\,0]$ de $-1$ à $1$ : le minimum vaut $-1$, atteint en $-\pi$ et en $\pi$. D est vraie.

> **Conclusion.** La proposition A est vraie, la proposition C est vraie et la proposition D est vraie ; la proposition B est fausse.`,
    r`**Étape 1 — Dériver chaque terme.**
$(\sin x)'=\cos x$. Pour $\sin(2x)$, on pose $u(x)=2x$ ; comme $u'(x)=2$, on obtient $(\sin(2x))'=2\cos(2x)$. Donc $f'(x)=\cos x+2\cos(2x)$.
**Étape 2 — Contrôler en $0$.**
$f'(0)=\cos0+2\cos0=1+2=3$. Or $f(0)=\sin0+\sin0=0$ et, pour $x$ voisin de $0$, $\sin x+\sin(2x)\approx x+2x=3x$ : la pente en $0$ est bien $3$.
**Étape 3 — Contrôler en $\pi$.**
$f'(\pi)=\cos\pi+2\cos(2\pi)=-1+2=1$, ce qui est cohérent avec le fait que $f$ repasse par la valeur $0$ en $\pi$ en y étant croissante.

> **Conclusion.** On obtient $f'(x)=\boxed{\cos x+2\cos(2x)}$, soit $\text{cos(x)+2cos(2x)}$.`,
    r`**Étape 1 — Linéariser $f$.**
Pour tout réel $x$, $f(x)=\sin x\cos x=\dfrac{1}{2}\times(2\sin x\cos x)=\dfrac{1}{2}\sin(2x)$ en utilisant la formule de duplication $\sin(2x)=2\sin x\cos x$.
**Étape 2 — Lire le maximum.**
Pour tout réel $x$, $-1\le\sin(2x)\le1$, donc $-\dfrac{1}{2}\le f(x)\le\dfrac{1}{2}$. La valeur $\dfrac{1}{2}$ est atteinte lorsque $\sin(2x)=1$, c'est-à-dire $2x=\dfrac{\pi}{2}+2k\pi$, soit $x=\dfrac{\pi}{4}+k\pi$.
**Étape 3 — Écarter les distracteurs.**
$2$ est le maximum de $2\sin x\cos x=\sin(2x)$ (oubli du facteur $\dfrac12$) ; $1$ est le maximum de $\sin(2x)$ ; $\dfrac{\sqrt2}{2}$ est la valeur de $\sin\dfrac{\pi}{4}$, pas un maximum de $f$. Le maximum est bien $\dfrac{1}{2}$.

> **Conclusion.** La bonne réponse est la proposition C : « $\dfrac{1}{2}$ ».`,
    r`**Étape 1 — Dériver $f(x)=\sin^2 x$.**
En posant $u(x)=\sin x$, $u'(x)=\cos x$, la formule $(u^2)'=2uu'$ donne $f'(x)=2\sin x\cos x$, soit $f'(x)=\sin(2x)$.
**Étape 2 — Évaluer en $-\dfrac{\pi}{3}$.**
$f'\left(-\dfrac{\pi}{3}\right)=\sin\left(-\dfrac{2\pi}{3}\right)=-\sin\dfrac{2\pi}{3}=-\dfrac{\sqrt3}{2}$ (la fonction $\sin$ est impaire).
**Étape 3 — Arrondir.**
$\dfrac{\sqrt3}{2}\approx0{,}866\,025$, donc $f'\left(-\dfrac{\pi}{3}\right)\approx-0{,}866\,025$. L'arrondi à $10^{-3}$ près est $-0{,}866$.

> **Conclusion.** On obtient $f'\left(-\dfrac{\pi}{3}\right)=-\dfrac{\sqrt3}{2}\approx\boxed{-0.866}$.`,
    r`**Étape 1 — Transformer l'équation.**
$f(x)=\sin x+\cos x=\sqrt2\sin\left(x+\dfrac{\pi}{4}\right)$. L'équation $f(x)=\dfrac{\sqrt2}{2}$ équivaut donc à $\sqrt2\sin\left(x+\dfrac{\pi}{4}\right)=\dfrac{\sqrt2}{2}$, soit $\sin\left(x+\dfrac{\pi}{4}\right)=\dfrac{1}{2}$.
**Étape 2 — Résoudre dans $[-\pi\,;\,\pi]$.**
$x+\dfrac{\pi}{4}=\dfrac{\pi}{6}+2k\pi$ donne $x=-\dfrac{\pi}{12}+2k\pi$ : seul $k=0$ convient, $x=-\dfrac{\pi}{12}$. $x+\dfrac{\pi}{4}=\dfrac{5\pi}{6}+2k\pi$ donne $x=\dfrac{7\pi}{12}+2k\pi$ : seul $k=0$ convient, $x=\dfrac{7\pi}{12}$.
**Étape 3 — Compter.**
Les deux solutions $-\dfrac{\pi}{12}$ et $\dfrac{7\pi}{12}$ appartiennent à $[-\pi\,;\,\pi]$ ; il y en a exactement deux.

> **Conclusion.** La bonne réponse est la proposition A : « $2$ ».`,
    r`**Étape 1 — Linéariser $f$.**
$f(x)=\sin x\cos x=\dfrac{1}{2}\sin(2x)$.
**Étape 2 — Calculer en $\dfrac{5\pi}{12}$.**
$f\left(\dfrac{5\pi}{12}\right)=\dfrac{1}{2}\sin\left(2\times\dfrac{5\pi}{12}\right)=\dfrac{1}{2}\sin\dfrac{5\pi}{6}$.
**Étape 3 — Utiliser une valeur remarquable.**
$\sin\dfrac{5\pi}{6}=\sin\left(\pi-\dfrac{\pi}{6}\right)=\sin\dfrac{\pi}{6}=\dfrac{1}{2}$. Donc $f\left(\dfrac{5\pi}{12}\right)=\dfrac{1}{2}\times\dfrac{1}{2}=\dfrac{1}{4}$.

> **Conclusion.** On obtient $f\left(\dfrac{5\pi}{12}\right)=\dfrac{1}{4}=\boxed{0.25}$.`,
  ],
  "tle-trigonometrie-fonctions-s3": [
    r`**Étape 1 — Identifier $\omega$ et appliquer la formule.**
La fonction $f(x)=\sin(2x)$ est de la forme $A\sin(\omega x+\varphi)$ avec $A=1$, $\omega=2$ et $\varphi=0$. Sa période est $T=\dfrac{2\pi}{\omega}=\dfrac{2\pi}{2}=\pi$.
**Étape 2 — Vérifier directement.**
Pour tout réel $x$, $f(x+\pi)=\sin(2x+2\pi)=\sin(2x)=f(x)$ : $\pi$ est bien une période. Aucun nombre plus petit ne convient, car $\sin(2x)$ ne se répète que lorsque $2T$ est un multiple de $2\pi$.
**Étape 3 — Écarter les distracteurs.**
$2\pi$ est la période de $\sin x$ ; $\dfrac{\pi}{2}$ donnerait $\sin(2x+\pi)=-\sin(2x)$, qui n'est pas $f(x)$ ; $4\pi$ est quatre fois trop grand.

> **Conclusion.** La bonne réponse est la proposition B : « $\pi$ ».`,
    r`**Étape 1 — Remplacer $x$ par $0$.**
$f(0)=2\sin\left(2\times0-\dfrac{\pi}{3}\right)=2\sin\left(-\dfrac{\pi}{3}\right)$.
**Étape 2 — Utiliser l'imparité du sinus.**
$\sin\left(-\dfrac{\pi}{3}\right)=-\sin\dfrac{\pi}{3}=-\dfrac{\sqrt3}{2}$. Donc $f(0)=2\times\left(-\dfrac{\sqrt3}{2}\right)=-\sqrt3$.
**Étape 3 — Arrondir.**
$\sqrt3\approx1{,}732\,051$, donc $f(0)\approx-1{,}732\,051$. L'arrondi à $10^{-3}$ près est $-1{,}732$.

> **Conclusion.** On obtient $f(0)=-\sqrt3\approx\boxed{-1.732}$.`,
    r`**Étape 1 — Calculer l'argument du sinus.**
Pour $x=\dfrac{\pi}{12}$ : $2x-\dfrac{\pi}{3}=\dfrac{2\pi}{12}-\dfrac{4\pi}{12}=-\dfrac{2\pi}{12}=-\dfrac{\pi}{6}$.
**Étape 2 — Calculer le sinus puis $f$.**
$\sin\left(-\dfrac{\pi}{6}\right)=-\sin\dfrac{\pi}{6}=-\dfrac{1}{2}$, donc $f\left(\dfrac{\pi}{12}\right)=2\times\left(-\dfrac{1}{2}\right)=-1$.
**Étape 3 — Contrôler.**
L'angle $-\dfrac{\pi}{6}$ est associé au point du cercle trigonométrique d'ordonnée $-\dfrac12$ : en doublant l'amplitude, on obtient bien $f\left(\dfrac{\pi}{12}\right)=-1$, l'opposé du maximum.

> **Conclusion.** On obtient $f\left(\dfrac{\pi}{12}\right)=\boxed{-1}$, donc la réponse est « -1 ».`,
    r`**Étape 1 — Reconnaître la forme composée.**
$f(x)=3\sin(u(x))$ avec $u(x)=2x$. La fonction $u$ est dérivable sur $\mathbb{R}$ et $u'(x)=2$.
**Étape 2 — Appliquer la formule.**
$(\sin u)'=u'\cos u$, donc $f'(x)=3\times2\cos(2x)=6\cos(2x)$.
**Étape 3 — Contrôler en $0$.**
$f'(0)=6\cos0=6$. Or, pour $x$ voisin de $0$, $f(x)=3\sin(2x)\approx3\times2x=6x$ : la pente de la tangente à l'origine vaut bien $6$.

> **Conclusion.** On obtient $f'(x)=\boxed{6\cos(2x)}$, soit $\text{6cos(2x)}$.`,
    r`**Étape 1 — Identifier $\omega$.**
$f(x)=\cos\left(\dfrac{x}{2}+\dfrac{\pi}{4}\right)$ est de la forme $\cos(\omega x+\varphi)$ avec $\omega=\dfrac{1}{2}$ et $\varphi=\dfrac{\pi}{4}$. Le décalage $\varphi$ ne modifie pas la période.
**Étape 2 — Calculer la période.**
$T=\dfrac{2\pi}{\omega}=\dfrac{2\pi}{1/2}=2\pi\times2=4\pi$.
**Étape 3 — Vérifier et écarter les distracteurs.**
$f(x+4\pi)=\cos\left(\dfrac{x}{2}+2\pi+\dfrac{\pi}{4}\right)=\cos\left(\dfrac{x}{2}+\dfrac{\pi}{4}\right)=f(x)$. Les valeurs $\pi$, $2\pi$ et $\dfrac{\pi}{2}$ correspondraient à $\omega=2$, $\omega=1$ ou $\omega=4$, et non à $\omega=\dfrac12$.

> **Conclusion.** La bonne réponse est la proposition D : « $4\pi$ ».`,
    r`**Étape 1 — Encadrer le sinus.**
Pour tout réel $x$, $-1\le\sin(2x)\le1$.
**Étape 2 — Multiplier par $-3$.**
La multiplication par un nombre négatif renverse les inégalités : $3\ge-3\sin(2x)\ge-3$, c'est-à-dire $-3\le f(x)\le3$. Le maximum possible est donc $3$.
**Étape 3 — Vérifier qu'il est atteint.**
$f(x)=3\iff-3\sin(2x)=3\iff\sin(2x)=-1\iff2x=-\dfrac{\pi}{2}+2k\pi\iff x=-\dfrac{\pi}{4}+k\pi$, $k\in\mathbb{Z}$. Le maximum vaut bien $3$ : avec $A=-3<0$, le maximum est $|A|$ et non $A$.

> **Conclusion.** On obtient $\max f=\boxed{3}$.`,
    r`**Étape 1 — Vérifier la proposition A.**
$f(x)=2\sin\left(2x-\dfrac{\pi}{3}\right)$ a pour pulsation $\omega=2$, donc pour période $T=\dfrac{2\pi}{2}=\pi$ : $f(x+\pi)=2\sin\left(2x+2\pi-\dfrac{\pi}{3}\right)=f(x)$. A est vraie.
**Étape 2 — Vérifier les propositions B et C.**
Avec $u(x)=2x-\dfrac{\pi}{3}$, $u'(x)=2$, donc $f'(x)=2\times2\cos\left(2x-\dfrac{\pi}{3}\right)=4\cos\left(2x-\dfrac{\pi}{3}\right)$. B est vraie ; C est fausse car elle oublie le facteur $u'(x)=2$.
**Étape 3 — Vérifier la proposition D.**
$f(0)=2\sin\left(-\dfrac{\pi}{3}\right)=-2\times\dfrac{\sqrt3}{2}=-\sqrt3$. D est vraie.

> **Conclusion.** La proposition A est vraie, la proposition B est vraie et la proposition D est vraie ; la proposition C est fausse.`,
    r`**Étape 1 — Majorer $\sin(3x)$.**
Pour tout réel $x$, $\sin(3x)\le1$, avec égalité si et seulement si $3x=\dfrac{\pi}{2}+2k\pi$, soit $x=\dfrac{\pi}{6}+\dfrac{2k\pi}{3}$.
**Étape 2 — En déduire un majorant de $f$.**
En multipliant par $2>0$ puis en ajoutant $1$ : $1+2\sin(3x)\le1+2=3$, donc $f(x)\le3$.
**Étape 3 — Montrer que le maximum est atteint.**
Pour $x=\dfrac{\pi}{6}$, $f\left(\dfrac{\pi}{6}\right)=1+2\sin\dfrac{\pi}{2}=1+2=3$. Le maximum est donc $3$ (et le minimum, lui, vaut $1-2=-1$).

> **Conclusion.** On obtient $\max f=\boxed{3}$, donc la réponse est « 3 ».`,
    r`**Étape 1 — Dériver.**
Avec $u(x)=2x-\dfrac{\pi}{3}$, $u'(x)=2$, donc $f'(x)=2\times2\cos\left(2x-\dfrac{\pi}{3}\right)=4\cos\left(2x-\dfrac{\pi}{3}\right)$.
**Étape 2 — Résoudre $f'(x)=0$.**
$\cos\left(2x-\dfrac{\pi}{3}\right)=0\iff2x-\dfrac{\pi}{3}=\dfrac{\pi}{2}+k\pi\iff2x=\dfrac{5\pi}{6}+k\pi\iff x=\dfrac{5\pi}{12}+\dfrac{k\pi}{2}$.
**Étape 3 — Garder les solutions de $[0\,;\,\pi]$ et choisir le maximum.**
Pour $k=0$, $x=\dfrac{5\pi}{12}$ ; pour $k=1$, $x=\dfrac{5\pi}{12}+\dfrac{6\pi}{12}=\dfrac{11\pi}{12}$. Les valeurs $k=-1$ et $k=2$ sortent de $[0\,;\,\pi]$. Comme $f'(0)=4\cos\left(-\dfrac{\pi}{3}\right)=2>0$, $f$ croît puis décroît : le maximum est atteint en $x=\dfrac{5\pi}{12}$, où $f$ vaut $2\sin\dfrac{\pi}{2}=2$.

> **Conclusion.** La bonne réponse est la proposition A : « $\dfrac{5\pi}{12}$ ».`,
    r`**Étape 1 — Calculer l'argument du sinus.**
Pour $x=\dfrac{11\pi}{12}$ : $2x-\dfrac{\pi}{3}=\dfrac{22\pi}{12}-\dfrac{4\pi}{12}=\dfrac{18\pi}{12}=\dfrac{3\pi}{2}$.
**Étape 2 — Évaluer le sinus.**
$\sin\left(\dfrac{3\pi}{2}\right)=-1$, donc $f\left(\dfrac{11\pi}{12}\right)=2\times(-1)=-2$.
**Étape 3 — Interpréter.**
L'argument $\dfrac{3\pi}{2}$ correspond au bas du cercle trigonométrique : la fonction $2\sin$ y atteint son minimum $-2$. On vérifie que $f'\left(\dfrac{11\pi}{12}\right)=4\cos\dfrac{3\pi}{2}=0$, donc la tangente est horizontale en ce point.

> **Conclusion.** On obtient $f\left(\dfrac{11\pi}{12}\right)=\boxed{-2}$.`,
    r`**Étape 1 — Vérifier la proposition A.**
$f'(x)=4\cos\left(2x-\dfrac{\pi}{3}\right)$. Si $x\in\left[0\,;\,\dfrac{5\pi}{12}\right]$, alors $2x-\dfrac{\pi}{3}\in\left[-\dfrac{\pi}{3}\,;\,\dfrac{\pi}{2}\right]\subset\left]-\dfrac{\pi}{2}\,;\,\dfrac{\pi}{2}\right[$, donc $\cos\left(2x-\dfrac{\pi}{3}\right)>0$ et $f'(x)>0$ : $f$ est croissante. A est vraie.
**Étape 2 — Vérifier la proposition B.**
Si $x\in\left[\dfrac{5\pi}{12}\,;\,\dfrac{11\pi}{12}\right]$, alors $2x-\dfrac{\pi}{3}\in\left[\dfrac{\pi}{2}\,;\,\dfrac{3\pi}{2}\right]$, donc $\cos\left(2x-\dfrac{\pi}{3}\right)\le0$ avec égalité aux seules bornes : $f$ est décroissante. B est vraie.
**Étape 3 — Vérifier les propositions C et D.**
$f\left(\dfrac{11\pi}{12}\right)=2\sin\dfrac{3\pi}{2}=-2$ : le minimum sur $[0\,;\,\pi]$ vaut $-2$. C est vraie. Enfin $f(\pi)=2\sin\left(2\pi-\dfrac{\pi}{3}\right)=-2\sin\dfrac{\pi}{3}=-\sqrt3\ne2$. D est fausse.

> **Conclusion.** La proposition A est vraie, la proposition B est vraie et la proposition C est vraie ; la proposition D est fausse.`,
    r`**Étape 1 — Reconnaître la forme composée.**
$f(x)=-2\sin(3x)$, c'est-à-dire $-2\sin(u(x))$ avec $u(x)=3x$. On a $u'(x)=3$.
**Étape 2 — Appliquer la formule $(\sin u)'=u'\cos u$.**
$f'(x)=-2\times3\cos(3x)=-6\cos(3x)$.
**Étape 3 — Contrôler en $0$.**
$f'(0)=-6\cos0=-6$ et $f(0)=0$. Pour $x$ voisin de $0$, $f(x)=-2\sin(3x)\approx-2\times3x=-6x$ : la tangente à l'origine a bien pour pente $-6$.

> **Conclusion.** On obtient $f'(x)=\boxed{-6\cos(3x)}$, soit $\text{-6cos(3x)}$.`,
    r`**Étape 1 — Changer de variable.**
Posons $X=2x-\dfrac{\pi}{3}$. Lorsque $x$ décrit $[0\,;\,\pi]$, $X$ décrit $\left[-\dfrac{\pi}{3}\,;\,\dfrac{5\pi}{3}\right]$.
**Étape 2 — Résoudre $\sin X=0$.**
$f(x)=0\iff2\sin X=0\iff\sin X=0\iff X=k\pi$, $k\in\mathbb{Z}$. Dans $\left[-\dfrac{\pi}{3}\,;\,\dfrac{5\pi}{3}\right]$, seules conviennent $X=0$ (pour $k=0$) et $X=\pi$ (pour $k=1$) : en effet $-\pi<-\dfrac{\pi}{3}$ et $2\pi>\dfrac{5\pi}{3}$.
**Étape 3 — Revenir à $x$ et compter.**
$X=0$ donne $x=\dfrac{\pi}{6}$ ; $X=\pi$ donne $2x=\dfrac{4\pi}{3}$, soit $x=\dfrac{2\pi}{3}$. Les deux valeurs appartiennent à $[0\,;\,\pi]$ : il y a $2$ solutions.

> **Conclusion.** La bonne réponse est la proposition C : « $2$ ».`,
    r`**Étape 1 — Dériver.**
$f(x)=3\cos\left(2x+\dfrac{\pi}{4}\right)$. Avec $u(x)=2x+\dfrac{\pi}{4}$, $u'(x)=2$, et $(\cos u)'=-u'\sin u$, donc $f'(x)=-3\times2\sin\left(2x+\dfrac{\pi}{4}\right)=-6\sin\left(2x+\dfrac{\pi}{4}\right)$.
**Étape 2 — Évaluer en $0$.**
$f'(0)=-6\sin\dfrac{\pi}{4}=-6\times\dfrac{\sqrt2}{2}=-3\sqrt2$.
**Étape 3 — Arrondir.**
$3\sqrt2\approx3\times1{,}414\,214=4{,}242\,641$, donc $f'(0)\approx-4{,}242\,641$. L'arrondi à $10^{-3}$ près est $-4{,}243$.

> **Conclusion.** On obtient $f'(0)=-3\sqrt2\approx\boxed{-4.243}$.`,
    r`**Étape 1 — Vérifier la proposition A.**
Pour tout réel $x$, $f\left(x+\dfrac{2\pi}{\omega}\right)=A\sin\left(\omega x+\varphi+2\pi\right)=A\sin(\omega x+\varphi)=f(x)$ : $f$ est périodique de période $\dfrac{2\pi}{\omega}$. A est vraie.
**Étape 2 — Vérifier la proposition B.**
Avec $u(x)=\omega x+\varphi$, $u'(x)=\omega$, donc $(\sin u)'=u'\cos u$ donne $f'(x)=A\omega\cos(\omega x+\varphi)$. B est vraie.
**Étape 3 — Vérifier les propositions C et D.**
Pour tout $x$, $-1\le\sin(\omega x+\varphi)\le1$. Comme $A>0$, en multipliant par $A$ : $-A\le f(x)\le A$, et la valeur $A$ est atteinte lorsque $\omega x+\varphi=\dfrac{\pi}{2}+2k\pi$. Le maximum vaut donc $A$ : C est vraie. $A\omega$ est l'amplitude de $f'$, pas le maximum de $f$ : D est fausse.

> **Conclusion.** La proposition A est vraie, la proposition B est vraie et la proposition C est vraie ; la proposition D est fausse.`,
    r`**Étape 1 — Reconnaître la forme composée.**
$f(x)=3\cos(u(x))$ avec $u(x)=2x$, donc $u'(x)=2$.
**Étape 2 — Appliquer la formule $(\cos u)'=-u'\sin u$.**
$f'(x)=3\times\left(-2\sin(2x)\right)=-6\sin(2x)$.
**Étape 3 — Contrôler.**
En $0$, $f'(0)=-6\sin0=0$, ce qui est cohérent avec le maximum $f(0)=3$. En $\dfrac{\pi}{4}$, $f'\left(\dfrac{\pi}{4}\right)=-6\sin\dfrac{\pi}{2}=-6$ : la courbe y est fortement décroissante, ce qui correspond au passage de $f$ par $0$.

> **Conclusion.** On obtient $f'(x)=\boxed{-6\sin(2x)}$, soit $\text{-6sin(2x)}$.`,
    r`**Étape 1 — Se ramener à une équation en cosinus.**
$f'(x)=4\cos\left(2x-\dfrac{\pi}{3}\right)$. L'équation $f'(x)=2$ équivaut à $4\cos\left(2x-\dfrac{\pi}{3}\right)=2$, soit $\cos\left(2x-\dfrac{\pi}{3}\right)=\dfrac{1}{2}$.
**Étape 2 — Résoudre en $X=2x-\dfrac{\pi}{3}$.**
Pour $x\in[0\,;\,\pi]$, $X\in\left[-\dfrac{\pi}{3}\,;\,\dfrac{5\pi}{3}\right]$. Dans cet intervalle, $\cos X=\dfrac12$ équivaut à $X=-\dfrac{\pi}{3}$, $X=\dfrac{\pi}{3}$ ou $X=\dfrac{5\pi}{3}$ (les solutions générales sont $\pm\dfrac{\pi}{3}+2k\pi$).
**Étape 3 — Revenir à $x$ et compter.**
$X=-\dfrac{\pi}{3}$ donne $2x=0$, soit $x=0$ ; $X=\dfrac{\pi}{3}$ donne $2x=\dfrac{2\pi}{3}$, soit $x=\dfrac{\pi}{3}$ ; $X=\dfrac{5\pi}{3}$ donne $2x=2\pi$, soit $x=\pi$. Toutes trois sont dans $[0\,;\,\pi]$ : il y a $3$ solutions.

> **Conclusion.** La bonne réponse est la proposition B : « $3$ ».`,
    r`**Étape 1 — Écrire l'équation en sinus.**
$f(x)=\sqrt2\iff2\sin\left(2x-\dfrac{\pi}{3}\right)=\sqrt2\iff\sin\left(2x-\dfrac{\pi}{3}\right)=\dfrac{\sqrt2}{2}$.
**Étape 2 — Résoudre en $X=2x-\dfrac{\pi}{3}$.**
Pour $x\in[0\,;\,\pi]$, $X\in\left[-\dfrac{\pi}{3}\,;\,\dfrac{5\pi}{3}\right]$. Les solutions de $\sin X=\dfrac{\sqrt2}{2}$ y sont $X=\dfrac{\pi}{4}$ et $X=\dfrac{3\pi}{4}$ (les suivantes, $\dfrac{\pi}{4}+2\pi$ et $\dfrac{3\pi}{4}+2\pi$, dépassent $\dfrac{5\pi}{3}$).
**Étape 3 — Revenir à $x$ et compter.**
$X=\dfrac{\pi}{4}$ donne $2x=\dfrac{\pi}{4}+\dfrac{\pi}{3}=\dfrac{7\pi}{12}$, soit $x=\dfrac{7\pi}{24}$ ; $X=\dfrac{3\pi}{4}$ donne $2x=\dfrac{3\pi}{4}+\dfrac{\pi}{3}=\dfrac{13\pi}{12}$, soit $x=\dfrac{13\pi}{24}$. Les deux valeurs sont dans $[0\,;\,\pi]$ (car $\dfrac{13\pi}{24}<\pi$). Le nombre de solutions est donc $2$.

> **Conclusion.** On obtient $\boxed{2}$ solution(s).`,
    r`**Étape 1 — Poser le changement de variable.**
$f(x)=1\iff2\sin\left(2x-\dfrac{\pi}{3}\right)=1\iff\sin X=\dfrac{1}{2}$ avec $X=2x-\dfrac{\pi}{3}$. Lorsque $x$ décrit $[0\,;\,2\pi]$, $X$ décrit $\left[-\dfrac{\pi}{3}\,;\,\dfrac{11\pi}{3}\right]$.
**Étape 2 — Résoudre en $X$.**
$\sin X=\dfrac12\iff X=\dfrac{\pi}{6}+2k\pi$ ou $X=\dfrac{5\pi}{6}+2k\pi$. Dans $\left[-\dfrac{\pi}{3}\,;\,\dfrac{11\pi}{3}\right]$ (environ $[-0{,}33\pi\,;\,3{,}67\pi]$), on retient $\dfrac{\pi}{6}$, $\dfrac{5\pi}{6}$, $\dfrac{\pi}{6}+2\pi=\dfrac{13\pi}{6}$ et $\dfrac{5\pi}{6}+2\pi=\dfrac{17\pi}{6}$.
**Étape 3 — Revenir à $x$ et compter.**
Chaque $X$ donne une unique valeur $x=\dfrac{X+\pi/3}{2}$, et ces valeurs sont toutes dans $[0\,;\,2\pi]$ car $X\ge\dfrac{\pi}{6}>-\dfrac{\pi}{3}$ et $X\le\dfrac{17\pi}{6}<\dfrac{11\pi}{3}$. Il y a donc $4$ solutions, donc $4$ points d'intersection.

> **Conclusion.** La bonne réponse est la proposition C : « $4$ ».`,
    r`**Étape 1 — Caractériser les points de minimum.**
$f(x)=2\sin\left(2x-\dfrac{\pi}{3}\right)$ atteint son minimum $-2$ lorsque $\sin\left(2x-\dfrac{\pi}{3}\right)=-1$, c'est-à-dire $2x-\dfrac{\pi}{3}=-\dfrac{\pi}{2}+2k\pi$. Ainsi $2x=-\dfrac{\pi}{6}+2k\pi$, soit $x=-\dfrac{\pi}{12}+k\pi$, $k\in\mathbb{Z}$.
**Étape 2 — Sélectionner les abscisses dans $[0\,;\,2\pi]$.**
Pour $k=0$, $x=-\dfrac{\pi}{12}<0$. Pour $k=1$, $x=\dfrac{11\pi}{12}$. Pour $k=2$, $x=\dfrac{23\pi}{12}$. Pour $k=3$, $x=\dfrac{35\pi}{12}>\dfrac{24\pi}{12}=2\pi$. Il y a donc deux points : d'abscisses $\dfrac{11\pi}{12}$ et $\dfrac{23\pi}{12}$.
**Étape 3 — Calculer la somme et arrondir.**
$\dfrac{11\pi}{12}+\dfrac{23\pi}{12}=\dfrac{34\pi}{12}=\dfrac{17\pi}{6}\approx8{,}901\,179$. L'arrondi à $10^{-3}$ près est $8{,}901$.

> **Conclusion.** La somme cherchée vaut $\dfrac{17\pi}{6}\approx\boxed{8.901}$.`,
  ],
  "1re-trigonometrie-p7-s0": [
    r`**Étape 1 — Rappeler la périodicité.**
Pour tout réel $x$, on a $\cos(x+2\pi)=\cos x$. Le nombre $2\pi$ est donc une période de la fonction $\cos$.

**Étape 2 — Montrer que c'est la plus petite.**
Supposons que $T>0$ soit une période de $\cos$. En choisissant $x=0$, on obtient $\cos T=\cos 0=1$. Les réels dont le cosinus vaut $1$ sont les $2k\pi$ avec $k\in\mathbb{Z}$. Ainsi $T\in2\pi\mathbb{Z}$, et la plus petite valeur strictement positive possible est $2\pi$.

**Étape 3 — Éliminer les autres propositions.**
$\pi$ n'est pas une période car $\cos(0+\pi)=-1\neq1$. De même, $\cos\frac{\pi}{2}=0\neq1$, donc $\frac{\pi}{2}$ n'est pas une période. Enfin $4\pi$ est bien une période, mais ce n'est pas la plus petite. Seule la proposition A convient.

> **Conclusion.** La bonne réponse est la proposition A : « $2\pi$ ».`,
    r`**Étape 1 — Utiliser la périodicité.**
La fonction $\cos$ est $2\pi$-périodique, donc pour tout réel $x$, $\cos(x+2\pi)=\cos x$. En prenant $x=\frac{\pi}{3}$, on obtient $\cos\left(\frac{\pi}{3}+2\pi\right)=\cos\frac{\pi}{3}$.

**Étape 2 — Calculer la valeur.**
On sait que $\cos\frac{\pi}{3}=\frac12$. Ainsi $\cos\left(\frac{\pi}{3}+2\pi\right)=\frac12=0.5$.

**Étape 3 — Vérifier.**
L'angle $\frac{\pi}{3}+2\pi=\frac{7\pi}{3}$ représente le même point du cercle trigonométrique que $\frac{\pi}{3}$, puisque l'on a ajouté un tour complet. Le cosinus est donc bien $0.5$.

> **Conclusion.** La valeur est $\boxed{0.5}$.`,
    r`**Étape 1 — Rappeler la propriété.**
La fonction $\sin$ est $2\pi$-périodique : pour tout réel $x$, $\sin(x+2\pi)=\sin x$.

**Étape 2 — Conclure.**
L'expression $\sin(x+2\pi)$ est donc égale à $\sin x$ pour tout réel $x$. C'est la proposition B.

**Étape 3 — Éliminer les autres propositions.**
La proposition A correspondrait à $\sin(x+\pi)=-\sin x$, qui est une autre formule. Les propositions C et D remplacent le sinus par le cosinus, ce qui est faux en général : par exemple pour $x=0$, $\sin(2\pi)=0$ alors que $\cos 0=1$. Seule B convient.

> **Conclusion.** La bonne réponse est la proposition B : « $\sin x$ ».`,
    r`**Étape 1 — Vérifier A et B.**
La $2\pi$-périodicité de $\cos$ donne $\cos(x+2\pi)=\cos x$ : A est vraie. Celle de $\sin$ donne $\sin(x+2\pi)=\sin x$ : B est vraie.

**Étape 2 — Vérifier C.**
On applique deux fois la périodicité : $\cos(x+4\pi)=\cos((x+2\pi)+2\pi)=\cos(x+2\pi)=\cos x$. Donc C est vraie.

**Étape 3 — Éliminer D.**
On sait que $\sin(x+\pi)=-\sin x$, et non $\sin x$. Par exemple, pour $x=\frac{\pi}{2}$, $\sin\left(\frac{\pi}{2}+\pi\right)=\sin\frac{3\pi}{2}=-1$ alors que $\sin\frac{\pi}{2}=1$. D est fausse.

> **Conclusion.** Les bonnes réponses sont les propositions A : « $\cos(x+2\pi)=\cos x$. », B : « $\sin(x+2\pi)=\sin x$. » et C : « $\cos(x+4\pi)=\cos x$. ».`,
    r`**Étape 1 — Vérifier que 2pi est une période.**
Pour tout réel $x$, $\sin(x+2\pi)=\sin x$. Le nombre $2\pi$ est donc une période de la fonction $\sin$.

**Étape 2 — Montrer qu'aucune période plus petite n'existe.**
Supposons que $T>0$ soit une période de $\sin$. En choisissant $x=\frac{\pi}{2}$, on obtient $\sin\left(\frac{\pi}{2}+T\right)=\sin\frac{\pi}{2}=1$. Or $\sin\left(\frac{\pi}{2}+T\right)=\cos T$, donc $\cos T=1$. Les réels dont le cosinus vaut $1$ sont les $2k\pi$, $k\in\mathbb{Z}$. Ainsi $T\in2\pi\mathbb{Z}$, et la plus petite valeur strictement positive est $2\pi$.

**Étape 3 — Vérifier.**
Le nombre $\pi$ n'est pas une période : $\sin\left(\frac{\pi}{2}+\pi\right)=\sin\frac{3\pi}{2}=-1\neq1$. La plus petite période strictement positive est donc bien $2\pi$.

> **Conclusion.** La plus petite période strictement positive est « 2π ».`,
    r`**Étape 1 — Utiliser la périodicité.**
La fonction $\sin$ est $2\pi$-périodique, donc $\sin\left(\frac{5\pi}{6}+2\pi\right)=\sin\frac{5\pi}{6}$.

**Étape 2 — Calculer.**
On a $\frac{5\pi}{6}=\pi-\frac{\pi}{6}$. Donc $\sin\frac{5\pi}{6}=\sin\left(\pi-\frac{\pi}{6}\right)=\sin\frac{\pi}{6}=\frac12=0.5$.

**Étape 3 — Vérifier.**
L'angle $\frac{5\pi}{6}+2\pi=\frac{17\pi}{6}$ représente le même point du cercle que $\frac{5\pi}{6}$, situé dans le deuxième quadrant, où le sinus est positif et vaut $0.5$.

> **Conclusion.** La valeur est $\boxed{0.5}$.`,
    r`**Étape 1 — Utiliser la périodicité.**
La fonction $\sin$ est $2\pi$-périodique, donc $\sin\left(\frac{\pi}{3}+2\pi\right)=\sin\frac{\pi}{3}$.

**Étape 2 — Calculer la valeur.**
On sait que $\sin\frac{\pi}{3}=\frac{\sqrt3}{2}$. C'est la proposition C.

**Étape 3 — Éliminer les autres propositions.**
L'angle $\frac{\pi}{3}$ est dans le premier quadrant, où le sinus est positif : les propositions A et D, négatives, sont exclues. La proposition B vaut $\frac12$, qui est la valeur de $\cos\frac{\pi}{3}$ et non celle de $\sin\frac{\pi}{3}$. Seule C convient.

> **Conclusion.** La bonne réponse est la proposition C : « $\frac{\sqrt3}{2}$ ».`,
    r`**Étape 1 — Vérifier A.**
Par $2\pi$-périodicité de $\cos$, on a $f(x)=\cos(x+2\pi)=\cos x$ pour tout réel $x$. A est vraie.

**Étape 2 — Vérifier B.**
On calcule $f(x+2\pi)=\cos(x+4\pi)=\cos(x+2\pi)=f(x)$. La fonction $f$ est donc $2\pi$-périodique. B est vraie.

**Étape 3 — Vérifier C et éliminer D.**
On a $f(0)=\cos(2\pi)=1$ : C est vraie. En revanche, $f(\pi)=\cos(3\pi)=-1\neq1$ : D est fausse.

> **Conclusion.** Les bonnes réponses sont les propositions A : « $f(x)=\cos x$. », B : « $f$ est $2\pi$-périodique. » et C : « $f(0)=1$. ».`,
    r`**Étape 1 — Utiliser la périodicité.**
La fonction $\cos$ est $2\pi$-périodique, donc $\cos(\pi+2\pi)=\cos\pi$.

**Étape 2 — Calculer.**
On sait que $\cos\pi=-1$. Ainsi $\cos(\pi+2\pi)=-1$.

**Étape 3 — Vérifier.**
L'angle $\pi+2\pi=3\pi$ représente le même point du cercle trigonométrique que $\pi$, c'est-à-dire le point de coordonnées $(-1\,;0)$. Son abscisse, qui est le cosinus, vaut bien $-1$.

> **Conclusion.** La valeur est $\boxed{-1}$.`,
    r`**Étape 1 — Utiliser la périodicité.**
La fonction $\sin$ est $2\pi$-périodique, donc $\sin\left(\frac{\pi}{2}+2\pi\right)=\sin\frac{\pi}{2}$.

**Étape 2 — Calculer.**
On sait que $\sin\frac{\pi}{2}=1$. Ainsi $\sin\left(\frac{\pi}{2}+2\pi\right)=1$.

**Étape 3 — Vérifier.**
L'angle $\frac{\pi}{2}+2\pi=\frac{5\pi}{2}$ représente le même point du cercle que $\frac{\pi}{2}$, c'est-à-dire le sommet de coordonnées $(0\,;1)$. Son ordonnée vaut bien $1$.

> **Conclusion.** La valeur est « 1 ».`,
    r`**Étape 1 — Utiliser la périodicité.**
La fonction $\cos$ est $2\pi$-périodique, donc $\cos\left(\frac{2\pi}{3}+2\pi\right)=\cos\frac{2\pi}{3}$.

**Étape 2 — Calculer.**
On a $\frac{2\pi}{3}=\pi-\frac{\pi}{3}$. Donc $\cos\frac{2\pi}{3}=\cos\left(\pi-\frac{\pi}{3}\right)=-\cos\frac{\pi}{3}=-\frac12=-0.5$.

**Étape 3 — Vérifier.**
L'angle $\frac{2\pi}{3}$ est dans le deuxième quadrant, où le cosinus est négatif. L'angle $\frac{2\pi}{3}+2\pi=\frac{8\pi}{3}$ représente le même point du cercle, donc le même cosinus $-0.5$.

> **Conclusion.** La valeur est $\boxed{-0.5}$.`,
    r`**Étape 1 — Traduire l'hypothèse.**
Si $T>0$ est une période de $\cos$, alors $\cos(x+T)=\cos x$ pour tout réel $x$.

**Étape 2 — Choisir une valeur de x.**
En prenant $x=0$, on obtient $\cos T=\cos 0=1$. Les réels dont le cosinus vaut $1$ sont exactement les $2k\pi$ avec $k\in\mathbb{Z}$. Donc $T\in2\pi\mathbb{Z}$. La plus petite valeur strictement positive est $2\pi$. C'est la proposition D.

**Étape 3 — Éliminer les autres propositions.**
La proposition A utilise $x=\frac{\pi}{2}$ et donnerait $\cos T=0$, ce qui est faux pour une période. La proposition B utilise $x=\pi$ et donnerait $\cos T=-1$, également faux. La proposition C confond la parité de $\cos$ avec sa période. Seule D convient.

> **Conclusion.** La bonne réponse est la proposition D : « En $x=0$, $\cos T=1$ donc $T\in2\pi\mathbb{Z}$. ».`,
    r`**Étape 1 — Vérifier A.**
Par $2\pi$-périodicité de $\sin$, on a $f(x)=\sin(x+2\pi)=\sin x$ pour tout réel $x$. A est vraie.

**Étape 2 — Vérifier B.**
On calcule $f(x+2\pi)=\sin(x+4\pi)=\sin(x+2\pi)=f(x)$. La fonction $f$ est donc $2\pi$-périodique. B est vraie.

**Étape 3 — Vérifier C et éliminer D.**
On a $f\left(\frac{\pi}{2}\right)=\sin\left(\frac{5\pi}{2}\right)=\sin\frac{\pi}{2}=1$ : C est vraie. En revanche, $f(0)=\sin(2\pi)=0\neq1$ : D est fausse.

> **Conclusion.** Les bonnes réponses sont les propositions A : « $f(x)=\sin x$. », B : « $f$ est $2\pi$-périodique. » et C : « $f\left(\frac{\pi}{2}\right)=1$. ».`,
    r`**Étape 1 — Utiliser la périodicité.**
La fonction $\sin$ est $2\pi$-périodique, donc $\sin\left(-\frac{\pi}{6}+2\pi\right)=\sin\left(-\frac{\pi}{6}\right)$.

**Étape 2 — Utiliser la parité.**
La fonction $\sin$ est impaire, donc $\sin\left(-\frac{\pi}{6}\right)=-\sin\frac{\pi}{6}$. Comme $\sin\frac{\pi}{6}=\frac12$, on obtient $-\frac12=-0.5$.

**Étape 3 — Vérifier.**
L'angle $-\frac{\pi}{6}+2\pi=\frac{11\pi}{6}$ est dans le quatrième quadrant, où le sinus est négatif. Sa valeur est bien $-0.5$.

> **Conclusion.** La valeur est $\boxed{-0.5}$.`,
    r`**Étape 1 — Vérifier que 2pi est une période.**
Pour tout réel $x$, $\cos(x+2\pi)=\cos x$. Donc $2\pi$ est une période de la fonction $\cos$.

**Étape 2 — Montrer la minimalité.**
Si $T>0$ est une période de $\cos$, alors en $x=0$, $\cos T=\cos 0=1$. Les solutions de $\cos T=1$ sont $T=2k\pi$, $k\in\mathbb{Z}$. La plus petite valeur strictement positive est donc $2\pi$.

**Étape 3 — Vérifier.**
Le nombre $\pi$ n'est pas une période : $\cos(0+\pi)=-1\neq1$. La plus petite période strictement positive est donc bien $2\pi$.

> **Conclusion.** La plus petite période strictement positive est « 2π ».`,
    r`**Étape 1 — Utiliser un angle associé.**
Pour tout réel $x$, on sait que $\sin(x+\pi)=-\sin x$. On peut le retrouver sur le cercle : ajouter $\pi$ revient à prendre le point diamétralement opposé, dont l'ordonnée change de signe.

**Étape 2 — Conclure.**
L'expression $\sin(x+\pi)$ est donc égale à $-\sin x$. C'est la proposition A.

**Étape 3 — Éliminer les autres propositions.**
La proposition B correspondrait à $\sin(x+2\pi)=\sin x$. Les propositions C et D remplacent le sinus par le cosinus, ce qui est faux en général : pour $x=0$, $\sin\pi=0$ alors que $\cos 0=1$. Seule A convient.

> **Conclusion.** La bonne réponse est la proposition A : « $-\sin x$ ».`,
    r`**Étape 1 — Vérifier A.**
Si $T>0$ est une période de $\cos$, alors en $x=0$, $\cos T=1$. Les solutions sont $T=2k\pi$, $k\in\mathbb{Z}$, donc $T\in2\pi\mathbb{Z}$. A est vraie.

**Étape 2 — Vérifier B et C.**
La plus petite période positive de $\sin$ est $2\pi$ : B est vraie. Pour tout $k\in\mathbb{Z}$, ajouter $2k\pi$ revient à ajouter $k$ fois $2\pi$, donc $\sin(x+2k\pi)=\sin x$ : C est vraie.

**Étape 3 — Éliminer D.**
$\pi$ n'est pas une période de $\sin$ : par exemple, $\sin\left(\frac{\pi}{2}+\pi\right)=\sin\frac{3\pi}{2}=-1\neq\sin\frac{\pi}{2}=1$. D est fausse.

> **Conclusion.** Les bonnes réponses sont les propositions A : « Si $T>0$ est une période de $\cos$, alors $T\in2\pi\mathbb{Z}$. », B : « La plus petite période strictement positive de $\sin$ est $2\pi$. » et C : « Pour tout $k\in\mathbb{Z}$, $\sin(x+2k\pi)=\sin x$. ».`,
    r`**Étape 1 — Rappeler l'encadrement.**
Pour tout réel $x$, $\cos x$ est l'abscisse d'un point du cercle trigonométrique. On a donc $-1\le\cos x\le1$.

**Étape 2 — Montrer que le maximum est atteint.**
En $x=0$, $\cos 0=1$. La valeur $1$ est donc atteinte, et aucune valeur de $\cos x$ ne peut la dépasser.

**Étape 3 — Vérifier.**
On a aussi $\cos(2\pi)=1$, ce qui est cohérent avec la périodicité. Le maximum de la fonction $\cos$ sur $\mathbb{R}$ est bien $1$.

> **Conclusion.** La valeur maximale est $\boxed{1}$.`,
    r`**Étape 1 — Rappeler l'encadrement.**
Pour tout réel $x$, $\sin x$ est l'ordonnée d'un point du cercle trigonométrique. On a donc $-1\le\sin x\le1$.

**Étape 2 — Montrer que le minimum est atteint.**
En $x=-\frac{\pi}{2}$, $\sin\left(-\frac{\pi}{2}\right)=-1$. La valeur $-1$ est donc atteinte, et aucune valeur de $\sin x$ ne peut être inférieure.

**Étape 3 — Vérifier.**
On a aussi $\sin\left(\frac{3\pi}{2}\right)=-1$, ce qui est cohérent avec la périodicité. Le minimum de la fonction $\sin$ sur $\mathbb{R}$ est bien $-1$.

> **Conclusion.** La valeur minimale est $\boxed{-1}$.`,
    r`**Étape 1 — Rappeler la définition.**
Une fonction $f$ est $2\pi$-périodique si, pour tout réel $x$ de son domaine, $f(x+2\pi)=f(x)$.

**Étape 2 — Appliquer à la fonction sinus.**
Pour $f(x)=\sin x$, la propriété $\sin(x+2\pi)=\sin x$ est vraie pour tout réel $x$. La fonction $\sin$ vérifie donc la définition.

**Étape 3 — Conclure.**
La fonction $x\mapsto\sin x$ est bien $2\pi$-périodique. La réponse est donc oui.

> **Conclusion.** La fonction sinus est $2\pi$-périodique : « oui ».`,
  ],
  "1re-trigonometrie-p7-s1": [
    r`**Étape 1 — Rappeler la définition d'une fonction paire.**
Une fonction $f$ est paire si, pour tout réel $x$ de son domaine, $f(-x)=f(x)$. Sa courbe est alors symétrique par rapport à l'axe des ordonnées.

**Étape 2 — Appliquer à la fonction cosinus.**
Pour tout réel $x$, les points du cercle trigonométrique associés à $x$ et à $-x$ ont la même abscisse. Donc $\cos(-x)=\cos x$. La fonction $\cos$ est paire. C'est la proposition A.

**Étape 3 — Éliminer les autres propositions.**
La fonction $\cos$ n'est pas impaire, car $\cos(-x)=\cos x$ et non $-\cos x$. Elle n'est pas non plus « ni paire ni impaire ». Enfin, sa période est $2\pi$ et non $\pi$ : $\cos(x+\pi)=-\cos x$. Seule A convient.

> **Conclusion.** La bonne réponse est la proposition A : « paire ».`,
    r`**Étape 1 — Utiliser la parité de cos.**
La fonction $\cos$ est paire, donc pour tout réel $x$, $\cos(-x)=\cos x$. En prenant $x=\frac{\pi}{3}$, on obtient $\cos\left(-\frac{\pi}{3}\right)=\cos\frac{\pi}{3}$.

**Étape 2 — Calculer.**
On sait que $\cos\frac{\pi}{3}=\frac12$. Ainsi $\cos\left(-\frac{\pi}{3}\right)=\frac12=0.5$.

**Étape 3 — Vérifier sur le cercle.**
Les angles $\frac{\pi}{3}$ et $-\frac{\pi}{3}$ sont symétriques par rapport à l'axe des abscisses. Leurs points du cercle ont la même abscisse, donc le même cosinus $0.5$.

> **Conclusion.** La valeur est $\boxed{0.5}$.`,
    r`**Étape 1 — Rappeler la parité de sinus.**
La fonction $\sin$ est impaire : pour tout réel $x$, $\sin(-x)=-\sin x$.

**Étape 2 — Conclure.**
L'expression $\sin(-x)$ est donc égale à $-\sin x$. C'est la proposition B.

**Étape 3 — Éliminer les autres propositions.**
La proposition A donnerait $\sin(-x)=\sin x$, ce qui caractérise une fonction paire et est faux en général. Les propositions C et D remplacent le sinus par le cosinus : par exemple pour $x=\frac{\pi}{2}$, $\sin\left(-\frac{\pi}{2}\right)=-1$ alors que $\cos\frac{\pi}{2}=0$. Seule B convient.

> **Conclusion.** La bonne réponse est la proposition B : « $-\sin x$ ».`,
    r`**Étape 1 — Vérifier A et B.**
La fonction $\cos$ est paire, donc $\cos(-x)=\cos x$ : A est vraie. La fonction $\sin$ est impaire, donc $\sin(-x)=-\sin x$ : B est vraie.

**Étape 2 — Vérifier C.**
La courbe de la fonction $\cos$ est symétrique par rapport à l'axe des ordonnées, car $\cos(-x)=\cos x$. C est vraie.

**Étape 3 — Éliminer D.**
La courbe de $\sin$ est symétrique par rapport à l'origine du repère, car $\sin(-x)=-\sin x$. Elle n'est pas symétrique par rapport à l'axe des ordonnées : par exemple, le point $\left(\frac{\pi}{2}\,;1\right)$ appartient à la courbe, mais son symétrique par rapport à l'axe des ordonnées $\left(-\frac{\pi}{2}\,;1\right)$ n'y est pas, car $\sin\left(-\frac{\pi}{2}\right)=-1$. D est fausse.

> **Conclusion.** Les bonnes réponses sont les propositions A : « $\cos(-x)=\cos x$. », B : « $\sin(-x)=-\sin x$. » et C : « La courbe de $\cos$ est symétrique par rapport à l'axe des ordonnées. ».`,
    r`**Étape 1 — Utiliser la parité de sinus.**
La fonction $\sin$ est impaire, donc $\sin\left(-\frac{\pi}{6}\right)=-\sin\frac{\pi}{6}$.

**Étape 2 — Calculer.**
On sait que $\sin\frac{\pi}{6}=\frac12$. Ainsi $\sin\left(-\frac{\pi}{6}\right)=-\frac12$.

**Étape 3 — Vérifier sur le cercle.**
L'angle $-\frac{\pi}{6}$ est dans le quatrième quadrant, où le sinus est négatif. Son ordonnée vaut bien $-\frac12$.

> **Conclusion.** La valeur est « -1/2 ».`,
    r`**Étape 1 — Utiliser la parité de cos.**
La fonction $\cos$ est paire, donc $\cos\left(-\frac{2\pi}{3}\right)=\cos\frac{2\pi}{3}$.

**Étape 2 — Calculer.**
On a $\frac{2\pi}{3}=\pi-\frac{\pi}{3}$. Donc $\cos\frac{2\pi}{3}=\cos\left(\pi-\frac{\pi}{3}\right)=-\cos\frac{\pi}{3}=-\frac12=-0.5$.

**Étape 3 — Vérifier.**
L'angle $-\frac{2\pi}{3}$ est dans le troisième quadrant, où le cosinus est négatif. Sa valeur $-0.5$ est cohérente.

> **Conclusion.** La valeur est $\boxed{-0.5}$.`,
    r`**Étape 1 — Tester la parité de cos.**
La fonction $\cos$ est paire, donc $\cos(-x)=\cos x$ pour tout réel $x$. C'est la proposition C.

**Étape 2 — Éliminer A.**
La proposition A affirme $\cos(-x)=-\cos x$, ce qui est faux en général : pour $x=0$, $\cos 0=1$ alors que $-\cos 0=-1$.

**Étape 3 — Éliminer B et D.**
La fonction $\sin$ est impaire, donc $\sin(-x)=-\sin x$ : la proposition B est fausse. La proposition D affirme $\sin(-x)=\cos x$, ce qui est faux : pour $x=0$, $\sin 0=0$ alors que $\cos 0=1$. Seule C convient.

> **Conclusion.** La bonne réponse est la proposition C : « $\cos(-x)=\cos x$ ».`,
    r`**Étape 1 — Vérifier A et B.**
La fonction $\sin$ est impaire : pour tout réel $x$, $\sin(-x)=-\sin x$. Donc A et B sont vraies.

**Étape 2 — Vérifier C.**
La courbe de $f(x)=\sin x$ est symétrique par rapport à l'origine du repère, car pour tout point $M(x\,;\sin x)$ de la courbe, le point $M'(-x\,;-\sin x)$ appartient aussi à la courbe. C est vraie.

**Étape 3 — Éliminer D.**
La proposition D affirme $\sin(-x)=\sin x$, ce qui caractérise une fonction paire. C'est faux en général : pour $x=\frac{\pi}{2}$, $\sin\left(-\frac{\pi}{2}\right)=-1\neq\sin\frac{\pi}{2}=1$. D est fausse.

> **Conclusion.** Les bonnes réponses sont les propositions A : « $f$ est impaire. », B : « $f(-x)=-f(x)$ pour tout réel $x$. » et C : « La courbe de $f$ est symétrique par rapport à l'origine du repère. ».`,
    r`**Étape 1 — Utiliser la parité de sinus.**
La fonction $\sin$ est impaire, donc $\sin\left(-\frac{\pi}{2}\right)=-\sin\frac{\pi}{2}$.

**Étape 2 — Calculer.**
On sait que $\sin\frac{\pi}{2}=1$. Ainsi $\sin\left(-\frac{\pi}{2}\right)=-1$.

**Étape 3 — Vérifier.**
L'angle $-\frac{\pi}{2}$ correspond au point de coordonnées $(0\,;-1)$ du cercle trigonométrique. Son ordonnée est bien $-1$.

> **Conclusion.** La valeur est $\boxed{-1}$.`,
    r`**Étape 1 — Utiliser la parité de cos.**
La fonction $\cos$ est paire, donc pour tout réel $x$, $\cos(-x)=\cos x$. En prenant $x=\pi$, on obtient $\cos(-\pi)=\cos\pi$.

**Étape 2 — Calculer.**
On sait que $\cos\pi=-1$. Ainsi $\cos(-\pi)=-1$.

**Étape 3 — Vérifier.**
Les angles $\pi$ et $-\pi$ représentent le même point du cercle trigonométrique, le point de coordonnées $(-1\,;0)$. Son abscisse vaut bien $-1$. De plus, $\cos(-\pi)$ ne peut pas être positif puisque $-\pi$ correspond au point diamétralement opposé à $0$.

> **Conclusion.** La valeur est « -1 ».`,
    r`**Étape 1 — Utiliser la parité de cos.**
La fonction $\cos$ est paire, donc $\cos\left(-\frac{5\pi}{3}\right)=\cos\frac{5\pi}{3}$.

**Étape 2 — Calculer.**
On a $\frac{5\pi}{3}=2\pi-\frac{\pi}{3}$. Donc $\cos\frac{5\pi}{3}=\cos\left(2\pi-\frac{\pi}{3}\right)=\cos\left(-\frac{\pi}{3}\right)=\cos\frac{\pi}{3}=\frac12=0.5$.

**Étape 3 — Vérifier.**
L'angle $-\frac{5\pi}{3}$ est équivalent à $\frac{\pi}{3}$ modulo $2\pi$. Son cosinus vaut donc bien $0.5$.

> **Conclusion.** La valeur est $\boxed{0.5}$.`,
    r`**Étape 1 — Analyser la courbe de cos.**
La fonction $\cos$ est paire, donc sa courbe est symétrique par rapport à l'axe des ordonnées. Elle n'est pas symétrique par rapport à l'origine : la proposition A est fausse.

**Étape 2 — Analyser la courbe de sin.**
La fonction $\sin$ est impaire, donc sa courbe est symétrique par rapport à l'origine du repère. C'est la proposition D.

**Étape 3 — Éliminer B et C.**
La courbe de $\sin$ n'est pas symétrique par rapport à l'axe des ordonnées, car $\sin(-x)=-\sin x\neq\sin x$ en général : B est fausse. Elle n'est pas non plus symétrique par rapport à l'axe des abscisses : par exemple, le point $\left(\frac{\pi}{2}\,;1\right)$ appartient à la courbe, mais son symétrique par rapport à l'axe des abscisses $\left(\frac{\pi}{2}\,;-1\right)$ n'y est pas, car $\sin\frac{\pi}{2}=1\neq-1$. C est fausse. Seule D convient.

> **Conclusion.** La bonne réponse est la proposition D : « La courbe de $\sin$ est symétrique par rapport à l'origine du repère. ».`,
    r`**Étape 1 — Vérifier A et B.**
La fonction $\cos$ est paire, donc $\cos\left(-\frac{\pi}{3}\right)=\cos\frac{\pi}{3}$ : A est vraie. La fonction $\sin$ est impaire, donc $\sin\left(-\frac{\pi}{3}\right)=-\sin\frac{\pi}{3}$ : B est vraie.

**Étape 2 — Vérifier C.**
La parité de $\cos$ donne $\cos(-x)=\cos x$ pour tout réel $x$ : C est vraie.

**Étape 3 — Éliminer D.**
La proposition D affirme $\sin(-x)=\sin x$ pour tout réel $x$, ce qui est faux : la fonction $\sin$ est impaire, donc $\sin(-x)=-\sin x$. Par exemple, pour $x=\frac{\pi}{2}$, $\sin\left(-\frac{\pi}{2}\right)=-1\neq1$. D est fausse.

> **Conclusion.** Les bonnes réponses sont les propositions A : « $\cos\left(-\frac{\pi}{3}\right)=\cos\frac{\pi}{3}$. », B : « $\sin\left(-\frac{\pi}{3}\right)=-\sin\frac{\pi}{3}$. » et C : « $\cos(-x)=\cos x$ pour tout réel $x$. ».`,
    r`**Étape 1 — Utiliser la parité de sinus.**
La fonction $\sin$ est impaire, donc $\sin\left(-\frac{5\pi}{6}\right)=-\sin\frac{5\pi}{6}$.

**Étape 2 — Calculer.**
On a $\frac{5\pi}{6}=\pi-\frac{\pi}{6}$, donc $\sin\frac{5\pi}{6}=\sin\frac{\pi}{6}=\frac12$. Ainsi $\sin\left(-\frac{5\pi}{6}\right)=-\frac12=-0.5$.

**Étape 3 — Vérifier.**
L'angle $-\frac{5\pi}{6}$ est dans le troisième quadrant, où le sinus est négatif. Sa valeur $-0.5$ est cohérente.

> **Conclusion.** La valeur est $\boxed{-0.5}$.`,
    r`**Étape 1 — Utiliser la parité de cos.**
La fonction $\cos$ est paire, donc $\cos\left(-\frac{4\pi}{3}\right)=\cos\frac{4\pi}{3}$.

**Étape 2 — Calculer.**
On a $\frac{4\pi}{3}=\pi+\frac{\pi}{3}$. Donc $\cos\frac{4\pi}{3}=\cos\left(\pi+\frac{\pi}{3}\right)=-\cos\frac{\pi}{3}=-\frac12$.

**Étape 3 — Vérifier.**
L'angle $-\frac{4\pi}{3}$ est équivalent à $\frac{2\pi}{3}$ modulo $2\pi$. Or $\cos\frac{2\pi}{3}=-\frac12$. Le résultat est cohérent.

> **Conclusion.** La valeur est « -1/2 ».`,
    r`**Étape 1 — Rappeler la parité de cos.**
La fonction $\cos$ est paire : pour tout réel $x$, $\cos(-x)=\cos x$. C'est la proposition B.

**Étape 2 — Éliminer A.**
La proposition A affirme $f(-x)=-f(x)$, ce qui est la définition d'une fonction impaire. C'est faux pour $\cos$ : par exemple, $f(0)=1$ alors que $-f(0)=-1$.

**Étape 3 — Éliminer C et D.**
La proposition C affirme $\cos(-x)=\sin x$, ce qui est faux en général : pour $x=0$, $\cos 0=1$ alors que $\sin 0=0$. La proposition D est fausse puisque $\cos$ est paire. Seule B convient.

> **Conclusion.** La bonne réponse est la proposition B : « $f(-x)=f(x)$ pour tout réel $x$. ».`,
    r`**Étape 1 — Vérifier A et B.**
La fonction $\cos$ est paire : A est vraie. La fonction $\sin$ est impaire : B est vraie.

**Étape 2 — Vérifier C.**
La parité de $\cos$ s'écrit $\cos(-x)=\cos x$ pour tout réel $x$ : C est vraie.

**Étape 3 — Éliminer D.**
La proposition D affirme $\sin(-x)=\sin x$, ce qui est faux : la fonction $\sin$ est impaire, donc $\sin(-x)=-\sin x$. Par exemple, pour $x=\frac{\pi}{2}$, $\sin\left(-\frac{\pi}{2}\right)=-1\neq1$. D est fausse.

> **Conclusion.** Les bonnes réponses sont les propositions A : « $\cos$ est paire. », B : « $\sin$ est impaire. » et C : « Pour tout réel $x$, $\cos(-x)=\cos x$. ».`,
    r`**Étape 1 — Calculer chaque terme.**
La fonction $\sin$ est impaire, donc $\sin\left(-\frac{\pi}{6}\right)=-\sin\frac{\pi}{6}=-\frac12$. La fonction $\cos$ est paire, donc $\cos\left(-\frac{\pi}{3}\right)=\cos\frac{\pi}{3}=\frac12$.

**Étape 2 — Additionner.**
On obtient $\sin\left(-\frac{\pi}{6}\right)+\cos\left(-\frac{\pi}{3}\right)=-\frac12+\frac12=0$.

**Étape 3 — Vérifier.**
Les deux termes sont opposés : le premier vaut $-0.5$ et le second vaut $0.5$. Leur somme est bien nulle.

> **Conclusion.** La valeur est $\boxed{0}$.`,
    r`**Étape 1 — Calculer chaque terme.**
La fonction $\cos$ est paire, donc $\cos\left(-\frac{\pi}{3}\right)=\cos\frac{\pi}{3}=\frac12$. La fonction $\sin$ est impaire, donc $\sin\left(-\frac{\pi}{6}\right)=-\sin\frac{\pi}{6}=-\frac12$.

**Étape 2 — Soustraire.**
On obtient $\cos\left(-\frac{\pi}{3}\right)-\sin\left(-\frac{\pi}{6}\right)=\frac12-\left(-\frac12\right)=\frac12+\frac12=1$.

**Étape 3 — Vérifier.**
Le premier terme vaut $0.5$ et le second vaut $-0.5$. Leur différence est $0.5-(-0.5)=1$.

> **Conclusion.** La valeur est $\boxed{1}$.`,
    r`**Étape 1 — Rappeler la définition d'une fonction impaire.**
Une fonction $f$ est impaire si, pour tout réel $x$ de son domaine, $f(-x)=-f(x)$. Sa courbe est alors symétrique par rapport à l'origine du repère.

**Étape 2 — Appliquer à la fonction sinus.**
Pour tout réel $x$, les points du cercle trigonométrique associés à $x$ et à $-x$ ont des ordonnées opposées. Donc $\sin(-x)=-\sin x$. La fonction $\sin$ est impaire.

**Étape 3 — Vérifier.**
Par exemple, $\sin\left(-\frac{\pi}{2}\right)=-1$ et $-\sin\frac{\pi}{2}=-1$. La fonction $\sin$ n'est pas paire, car $\sin(-x)\neq\sin x$ en général.

> **Conclusion.** La fonction sinus est « impaire ».`,
  ],
  "1re-trigonometrie-p7-s2": [
    r`**Étape 1 — Rappeler la périodicité.**
Les fonctions $\sin$ et $\cos$ sont $2\pi$-périodiques. Pour connaître leurs courbes sur $\mathbb{R}$, il suffit donc de les étudier sur un intervalle de longueur $2\pi$, puis de reproduire le motif par translations successives.

**Étape 2 — Conclure.**
L'intervalle $[0;2\pi]$ a pour longueur $2\pi-0=2\pi$. Il convient donc pour l'étude. C'est la proposition A.

**Étape 3 — Éliminer les autres propositions.**
L'intervalle $[0;\pi]$ a pour longueur $\pi$, ce qui est insuffisant pour décrire un motif complet. De même, $[-\frac{\pi}{2};\frac{\pi}{2}]$ et $[0;\frac{\pi}{2}]$ ont pour longueurs respectives $\pi$ et $\frac{\pi}{2}$. Seule A convient.

> **Conclusion.** La bonne réponse est la proposition A : « $[0;2\pi]$ ».`,
    r`**Étape 1 — Retirer un premier tour.**
On calcule $\frac{5\pi}{2}-2\pi=\frac{5\pi}{2}-\frac{4\pi}{2}=\frac{\pi}{2}$.

**Étape 2 — Vérifier l'appartenance à l'intervalle.**
On a $0\le\frac{\pi}{2}<2\pi$, donc $\frac{\pi}{2}\in[0;2\pi[$. Une seule soustraction de $2\pi$ suffit.

**Étape 3 — Vérifier qu'on ne peut pas faire moins.**
Sans rien retirer, $\frac{5\pi}{2}>2\pi$, donc l'angle n'est pas dans $[0;2\pi[$. Il faut bien retirer $2\pi$ exactement une fois.

> **Conclusion.** Il faut retirer $2\pi$ exactement $\boxed{1}$ fois.`,
    r`**Étape 1 — Utiliser la parité de cos.**
La fonction $\cos$ est paire : pour tout réel $x$, $\cos(-x)=\cos x$. Sa courbe est symétrique par rapport à l'axe des ordonnées.

**Étape 2 — Restreindre l'étude.**
Il suffit donc d'étudier $\cos$ sur $[0;\pi]$, puis de compléter sur $[-\pi;0]$ par symétrie par rapport à l'axe des ordonnées. On obtient ainsi la courbe sur $[-\pi;\pi]$, intervalle de longueur $2\pi$. C'est la proposition B.

**Étape 3 — Éliminer les autres propositions.**
$[0;2\pi]$ est un intervalle de longueur $2\pi$ mais ne profite pas de la parité pour réduire l'étude. $[-\pi;\pi]$ est déjà l'intervalle complet après symétrisation. $[\frac{\pi}{2};\pi]$ est trop petit pour déterminer toute la courbe. Seule B convient.

> **Conclusion.** La bonne réponse est la proposition B : « $[0;\pi]$ ».`,
    r`**Étape 1 — Vérifier A.**
La fonction $\sin$ est $2\pi$-périodique. On peut donc l'étudier sur $[0;2\pi]$, puis reproduire sa courbe par translation de vecteur $2\pi\vec i$. A est vraie.

**Étape 2 — Vérifier B et C.**
La fonction $\cos$ est paire : on étudie sur $[0;\pi]$, puis on symétrise par rapport à l'axe des ordonnées pour obtenir $[-\pi;0]$. B est vraie. Enfin $\sin x=\cos\left(x-\frac{\pi}{2}\right)$, donc la courbe de $\sin$ est la translatée de celle de $\cos$ par le vecteur $\frac{\pi}{2}\vec i$. C est vraie.

**Étape 3 — Éliminer D.**
Sur $[0;\frac{\pi}{2}]$, $\cos$ décroît de $1$ à $0$. Cela ne détermine pas la partie de la courbe sur $[\frac{\pi}{2};\pi]$, où $\cos$ continue de décroître de $0$ à $-1$. L'étude sur $[0;\frac{\pi}{2}]$ est donc insuffisante. D est fausse.

> **Conclusion.** Les bonnes réponses sont les propositions A : « On peut étudier $\sin$ sur $[0;2\pi]$ puis reproduire la courbe par translation de vecteur $2\pi\vec i$. », B : « On peut étudier $\cos$ sur $[0;\pi]$ puis symétriser par rapport à l'axe des ordonnées. » et C : « La courbe de $\sin$ se déduit de celle de $\cos$ par translation de vecteur $\frac{\pi}{2}\vec i$. ».`,
    r`**Étape 1 — Relier sin et cos.**
Pour tout réel $x$, on a $\sin x=\cos\left(\frac{\pi}{2}-x\right)$. Comme $\cos$ est paire, $\cos\left(\frac{\pi}{2}-x\right)=\cos\left(x-\frac{\pi}{2}\right)$. Donc $\sin x=\cos\left(x-\frac{\pi}{2}\right)$.

**Étape 2 — Interpréter graphiquement.**
La courbe de la fonction $x\mapsto\cos\left(x-\frac{\pi}{2}\right)$ est l'image de la courbe de $\cos$ par la translation de vecteur $\frac{\pi}{2}\vec i$. La transformation est donc une translation.

**Étape 3 — Vérifier.**
Par exemple, le maximum de $\cos$ en $x=0$ devient le maximum de $\sin$ en $x=\frac{\pi}{2}$, ce qui correspond bien à un décalage de $\frac{\pi}{2}$ vers la droite.

> **Conclusion.** La transformation est une « translation ».`,
    r`**Étape 1 — Retirer un premier tour.**
On calcule $\frac{7\pi}{3}-2\pi=\frac{7\pi}{3}-\frac{6\pi}{3}=\frac{\pi}{3}$.

**Étape 2 — Vérifier l'appartenance à l'intervalle.**
On a $0\le\frac{\pi}{3}<2\pi$, donc $\frac{\pi}{3}\in[0;2\pi[$. Une seule soustraction de $2\pi$ suffit.

**Étape 3 — Vérifier qu'on ne peut pas faire moins.**
Sans rien retirer, $\frac{7\pi}{3}>2\pi$, donc l'angle n'est pas dans $[0;2\pi[$. Il faut bien retirer $2\pi$ exactement une fois.

> **Conclusion.** Il faut retirer $2\pi$ exactement $\boxed{1}$ fois.`,
    r`**Étape 1 — Utiliser la formule de décalage.**
Pour tout réel $x$, on a $\sin x=\cos\left(\frac{\pi}{2}-x\right)$. La fonction $\cos$ étant paire, $\cos\left(\frac{\pi}{2}-x\right)=\cos\left(x-\frac{\pi}{2}\right)$. Donc $\sin x=\cos\left(x-\frac{\pi}{2}\right)$.

**Étape 2 — Conclure.**
C'est la proposition D.

**Étape 3 — Éliminer les autres propositions.**
La proposition A donnerait $\cos\left(x+\frac{\pi}{2}\right)=-\sin x$, et non $\sin x$. La proposition B est fausse : $\sin x$ n'est pas égal à $-\cos x$ pour tout $x$ (par exemple en $x=0$, $\sin 0=0$ et $-\cos 0=-1$). La proposition C est fausse de même. Seule D convient.

> **Conclusion.** La bonne réponse est la proposition D : « $\sin x=\cos\left(x-\frac{\pi}{2}\right)$ ».`,
    r`**Étape 1 — Vérifier A.**
La fonction $\cos$ est paire. On peut donc limiter son étude à $[0;\pi]$, puis utiliser la symétrie par rapport à l'axe des ordonnées. A est vraie.

**Étape 2 — Vérifier B et C.**
La parité de $\cos$ permet de compléter la courbe sur $[-\pi;0]$ à partir de $[0;\pi]$ : B est vraie. Ensuite, la $2\pi$-périodicité permet de reproduire la courbe sur $\mathbb{R}$ tout entier par translations de vecteur $2\pi\vec i$ : C est vraie.

**Étape 3 — Éliminer D.**
Sur $[0;\frac{\pi}{2}]$, $\cos$ décroît de $1$ à $0$. Cela ne donne pas la partie de la courbe sur $[\frac{\pi}{2};\pi]$, où $\cos$ décroît de $0$ à $-1$. L'étude sur $[0;\frac{\pi}{2}]$ est donc insuffisante. D est fausse.

> **Conclusion.** Les bonnes réponses sont les propositions A : « On étudie sur $[0;\pi]$. », B : « On complète sur $[-\pi;0]$ par parité. » et C : « On complète ensuite sur $\mathbb{R}$ par périodicité de période $2\pi$. ».`,
    r`**Étape 1 — Utiliser la périodicité.**
La fonction $\cos$ est $2\pi$-périodique, donc $\cos\frac{7\pi}{3}=\cos\left(\frac{7\pi}{3}-2\pi\right)$.

**Étape 2 — Calculer.**
On a $\frac{7\pi}{3}-2\pi=\frac{7\pi}{3}-\frac{6\pi}{3}=\frac{\pi}{3}$. Donc $\cos\frac{7\pi}{3}=\cos\frac{\pi}{3}=\frac12=0.5$.

**Étape 3 — Vérifier.**
L'angle $\frac{7\pi}{3}$ est obtenu en ajoutant $2\pi$ à $\frac{\pi}{3}$ : il représente le même point du cercle trigonométrique. Le cosinus est donc bien $0.5$.

> **Conclusion.** La valeur est $\boxed{0.5}$.`,
    r`**Étape 1 — Rappeler la parité de cos.**
La fonction $\cos$ est paire : pour tout réel $x$, $\cos(-x)=\cos x$.

**Étape 2 — Interpréter graphiquement.**
La courbe de $\cos$ est donc symétrique par rapport à l'axe des ordonnées : si le point $M(x\,;\cos x)$ appartient à la courbe, alors le point $M'(-x\,;\cos x)$ y appartient aussi.

**Étape 3 — Conclure.**
La réponse à la question est donc oui.

> **Conclusion.** La courbe de $\cos$ est symétrique par rapport à l'axe des ordonnées : « oui ».`,
    r`**Étape 1 — Utiliser un angle associé.**
On a $\frac{5\pi}{6}=\pi-\frac{\pi}{6}$. Donc $\sin\frac{5\pi}{6}=\sin\left(\pi-\frac{\pi}{6}\right)=\sin\frac{\pi}{6}$.

**Étape 2 — Calculer.**
On sait que $\sin\frac{\pi}{6}=\frac12=0.5$. Ainsi $\sin\frac{5\pi}{6}=0.5$.

**Étape 3 — Vérifier.**
L'angle $\frac{5\pi}{6}$ est dans le deuxième quadrant, où le sinus est positif. Sa valeur $0.5$ est cohérente.

> **Conclusion.** La valeur est $\boxed{0.5}$.`,
    r`**Étape 1 — Rappeler la parité de sin.**
La fonction $\sin$ est impaire : pour tout réel $x$, $\sin(-x)=-\sin x$. Sa courbe est symétrique par rapport à l'origine du repère.

**Étape 2 — Restreindre l'étude.**
On étudie $\sin$ sur $[0;\pi]$, puis on complète sur $[-\pi;0]$ par la symétrie de centre l'origine. On obtient ainsi la courbe sur $[-\pi;\pi]$, intervalle de longueur $2\pi$. C'est la proposition C.

**Étape 3 — Éliminer les autres propositions.**
La proposition A est fausse car $\sin$ n'est pas paire. La proposition B utilise la parité au lieu de l'imparité : elle est fausse. La proposition D est fausse puisque la restriction de l'étude est possible. Seule C convient.

> **Conclusion.** La bonne réponse est la proposition C : « On peut étudier $\sin$ sur $[0;\pi]$, puis utiliser l'imparité pour obtenir $[-\pi;0]$. ».`,
    r`**Étape 1 — Vérifier A.**
Pour tout réel $x$, $\sin x=\cos\left(\frac{\pi}{2}-x\right)=\cos\left(x-\frac{\pi}{2}\right)$ car $\cos$ est paire. A est vraie.

**Étape 2 — Vérifier B et C.**
La courbe de $x\mapsto\cos\left(x-\frac{\pi}{2}\right)$ est l'image de celle de $\cos$ par la translation de vecteur $\frac{\pi}{2}\vec i$ : B est vraie. Enfin, $\cos\left(x+\frac{\pi}{2}\right)=-\sin x$ : C est vraie.

**Étape 3 — Éliminer D.**
La proposition D affirme $\sin x=\cos\left(x+\frac{\pi}{2}\right)$. Or $\cos\left(x+\frac{\pi}{2}\right)=-\sin x$, donc cela donnerait $\sin x=-\sin x$, ce qui est faux en général (par exemple en $x=\frac{\pi}{2}$, $\sin\frac{\pi}{2}=1$ et $-\sin\frac{\pi}{2}=-1$). D est fausse.

> **Conclusion.** Les bonnes réponses sont les propositions A : « $\sin x=\cos\left(x-\frac{\pi}{2}\right)$. », B : « La courbe de $\sin$ est l'image de celle de $\cos$ par la translation de vecteur $\frac{\pi}{2}\vec i$. » et C : « $\cos\left(x+\frac{\pi}{2}\right)=-\sin x$. ».`,
    r`**Étape 1 — Utiliser un angle associé.**
On a $\frac{7\pi}{6}=\pi+\frac{\pi}{6}$. Donc $\sin\frac{7\pi}{6}=\sin\left(\pi+\frac{\pi}{6}\right)=-\sin\frac{\pi}{6}$.

**Étape 2 — Calculer.**
On sait que $\sin\frac{\pi}{6}=\frac12$. Ainsi $\sin\frac{7\pi}{6}=-\frac12=-0.5$.

**Étape 3 — Vérifier.**
L'angle $\frac{7\pi}{6}$ est dans le troisième quadrant, où le sinus est négatif. Sa valeur $-0.5$ est cohérente.

> **Conclusion.** La valeur est $\boxed{-0.5}$.`,
    r`**Étape 1 — Vérifier que 2pi est une période.**
Pour tout réel $x$, $\sin(x+2\pi)=\sin x$. Le nombre $2\pi$ est donc une période de la fonction $\sin$.

**Étape 2 — Montrer la minimalité.**
Si $T>0$ est une période de $\sin$, alors en $x=\frac{\pi}{2}$, $\sin\left(\frac{\pi}{2}+T\right)=\sin\frac{\pi}{2}=1$. Or $\sin\left(\frac{\pi}{2}+T\right)=\cos T$, donc $\cos T=1$, ce qui donne $T\in2\pi\mathbb{Z}$. La plus petite valeur positive est $2\pi$.

**Étape 3 — Conclure.**
La période de la fonction $\sin$ est donc $2\pi$.

> **Conclusion.** La période de la fonction $\sin$ est « 2π ».`,
    r`**Étape 1 — Utiliser un angle associé.**
Pour tout réel $x$, on sait que $\cos(x+\pi)=-\cos x$. Ajouter $\pi$ revient à prendre le point diamétralement opposé sur le cercle trigonométrique, dont l'abscisse change de signe.

**Étape 2 — Conclure.**
L'égalité vraie est donc $\cos(x+\pi)=-\cos x$. C'est la proposition A.

**Étape 3 — Éliminer les autres propositions.**
La proposition B est fausse : $\cos(x+\pi)=-\cos x$, et non $\cos x$. La proposition C est fausse : $\sin(x+\pi)=-\sin x$, et non $\sin x$. La proposition D est fausse : $\sin(x+\pi)=-\sin x$, qui n'est pas égal à $\cos x$ en général. Seule A convient.

> **Conclusion.** La bonne réponse est la proposition A : « $\cos(x+\pi)=-\cos x$ ».`,
    r`**Étape 1 — Vérifier A et B.**
La fonction $\cos$ est $2\pi$-périodique : $\cos(x+2\pi)=\cos x$ pour tout réel $x$. A est vraie. La fonction $\sin$ est $2\pi$-périodique : $\sin(x+2\pi)=\sin x$. B est vraie.

**Étape 2 — Vérifier C.**
La courbe de $\cos$ se reproduit par translation de vecteur $2\pi\vec i$, car $\cos(x+2\pi)=\cos x$. C est vraie.

**Étape 3 — Éliminer D.**
La translation de vecteur $\pi\vec i$ donne $\cos(x+\pi)=-\cos x$, et non $\cos x$. La courbe n'est donc pas invariante par cette translation. D est fausse.

> **Conclusion.** Les bonnes réponses sont les propositions A : « $\cos(x+2\pi)=\cos x$ pour tout réel $x$. », B : « $\sin(x+2\pi)=\sin x$ pour tout réel $x$. » et C : « La courbe de $\cos$ se reproduit par translation de vecteur $2\pi\vec i$. ».`,
    r`**Étape 1 — Utiliser la périodicité.**
La fonction $\sin$ est $2\pi$-périodique, donc $\sin\frac{13\pi}{6}=\sin\left(\frac{13\pi}{6}-2\pi\right)$.

**Étape 2 — Calculer.**
On a $\frac{13\pi}{6}-2\pi=\frac{13\pi}{6}-\frac{12\pi}{6}=\frac{\pi}{6}$. Donc $\sin\frac{13\pi}{6}=\sin\frac{\pi}{6}=\frac12=0.5$.

**Étape 3 — Vérifier.**
L'angle $\frac{13\pi}{6}$ est obtenu en ajoutant $2\pi$ à $\frac{\pi}{6}$ : il représente le même point du cercle trigonométrique. Le sinus est donc bien $0.5$.

> **Conclusion.** La valeur est $\boxed{0.5}$.`,
    r`**Étape 1 — Utiliser un angle associé.**
On a $\frac{2\pi}{3}=\pi-\frac{\pi}{3}$. Donc $\cos\frac{2\pi}{3}=\cos\left(\pi-\frac{\pi}{3}\right)=-\cos\frac{\pi}{3}$.

**Étape 2 — Calculer.**
On sait que $\cos\frac{\pi}{3}=\frac12$. Ainsi $\cos\frac{2\pi}{3}=-\frac12=-0.5$.

**Étape 3 — Vérifier.**
L'angle $\frac{2\pi}{3}$ est dans le deuxième quadrant, où le cosinus est négatif. Sa valeur $-0.5$ est cohérente.

> **Conclusion.** La valeur est $\boxed{-0.5}$.`,
    r`**Étape 1 — Rappeler la parité de sin.**
La fonction $\sin$ est impaire : pour tout réel $x$, $\sin(-x)=-\sin x$.

**Étape 2 — Interpréter graphiquement.**
La courbe de $\sin$ est donc symétrique par rapport à l'origine du repère : si le point $M(x\,;\sin x)$ appartient à la courbe, alors le point $M'(-x\,;-\sin x)$ y appartient aussi.

**Étape 3 — Conclure.**
La réponse à la question est donc oui.

> **Conclusion.** La courbe de $\sin$ est symétrique par rapport à l'origine du repère : « oui ».`,
  ],
  "1re-trigonometrie-p7-s3": [
    r`**Étape 1 — Rappeler le tableau de variations.**
Sur $[0;\pi]$, la fonction $\cos$ décroît de $1$ (en $x=0$) à $-1$ (en $x=\pi$), en passant par $0$ en $x=\frac{\pi}{2}$.

**Étape 2 — Conclure.**
La fonction $x\mapsto\cos x$ est donc décroissante sur $[0;\pi]$. C'est la proposition A.

**Étape 3 — Éliminer les autres propositions.**
La proposition B est fausse : $\cos$ ne croît pas sur $[0;\pi]$. La proposition C est fausse : $\cos$ n'est pas constante, puisque $\cos 0=1$ et $\cos\pi=-1$. La proposition D décrit le comportement de $\sin$, qui croît puis décroît, et non celui de $\cos$. Seule A convient.

> **Conclusion.** La bonne réponse est la proposition A : « décroissante ».`,
    r`**Étape 1 — Placer l'angle sur le cercle.**
L'angle $\frac{\pi}{2}$ correspond au sommet du cercle trigonométrique, de coordonnées $(0\,;1)$.

**Étape 2 — Lire le cosinus.**
Le cosinus est l'abscisse de ce point. Ici l'abscisse vaut $0$. Donc $\cos\frac{\pi}{2}=0$.

**Étape 3 — Vérifier.**
C'est cohérent avec la décroissance de $\cos$ sur $[0;\pi]$ : $\cos$ part de $1$ en $0$, passe par $0$ en $\frac{\pi}{2}$, puis arrive à $-1$ en $\pi$.

> **Conclusion.** La valeur est $\boxed{0}$.`,
    r`**Étape 1 — Rappeler le tableau de variations.**
Sur $[0;\pi]$, la fonction $\sin$ croît de $0$ (en $x=0$) à $1$ (en $x=\frac{\pi}{2}$), puis décroît de $1$ à $0$ (en $x=\pi$).

**Étape 2 — Conclure.**
La fonction $x\mapsto\sin x$ est donc croissante puis décroissante sur $[0;\pi]$. C'est la proposition B.

**Étape 3 — Éliminer les autres propositions.**
La proposition A est fausse : $\sin$ ne décroît pas sur tout $[0;\pi]$, elle croît d'abord. La proposition C est fausse : $\sin$ ne croît pas seulement, elle décroît après $\frac{\pi}{2}$. La proposition D est fausse : $\sin$ n'est pas constante. Seule B convient.

> **Conclusion.** La bonne réponse est la proposition B : « croissante puis décroissante ».`,
    r`**Étape 1 — Vérifier A.**
Sur $[0;\pi]$, $\cos$ décroît de $1$ en $0$ à $-1$ en $\pi$. A est vraie.

**Étape 2 — Vérifier B et C.**
Sur $[0;\pi]$, $\sin$ croît de $0$ à $1$ sur $[0;\frac{\pi}{2}]$, puis décroît de $1$ à $0$ sur $[\frac{\pi}{2};\pi]$. B est vraie. En $x=\frac{\pi}{2}$, $\cos\frac{\pi}{2}=0$ : C est vraie.

**Étape 3 — Éliminer D.**
La proposition D affirme que $\sin$ est décroissante sur tout $[0;\pi]$. C'est faux : elle est croissante sur $[0;\frac{\pi}{2}]$. Par exemple, $\sin 0=0$ et $\sin\frac{\pi}{2}=1$, donc $\sin$ augmente. D est fausse.

> **Conclusion.** Les bonnes réponses sont les propositions A : « $\cos$ décroît de $1$ à $-1$. », B : « $\sin$ croît de $0$ à $1$ en $\frac{\pi}{2}$ puis décroît de $1$ à $0$. » et C : « $\cos\frac{\pi}{2}=0$. ».`,
    r`**Étape 1 — Placer l'angle sur le cercle.**
L'angle $\frac{\pi}{2}$ correspond au sommet du cercle trigonométrique, de coordonnées $(0\,;1)$.

**Étape 2 — Lire le sinus.**
Le sinus est l'ordonnée de ce point. Ici l'ordonnée vaut $1$. Donc $\sin\frac{\pi}{2}=1$.

**Étape 3 — Vérifier.**
C'est cohérent avec le tableau de variations : sur $[0;\pi]$, $\sin$ atteint son maximum $1$ en $x=\frac{\pi}{2}$.

> **Conclusion.** La valeur est « 1 ».`,
    r`**Étape 1 — Placer l'angle sur le cercle.**
L'angle $\pi$ correspond au point du cercle trigonométrique de coordonnées $(-1\,;0)$.

**Étape 2 — Lire le cosinus.**
Le cosinus est l'abscisse de ce point. Ici l'abscisse vaut $-1$. Donc $\cos\pi=-1$.

**Étape 3 — Vérifier.**
C'est cohérent avec la décroissance de $\cos$ sur $[0;\pi]$ : $\cos$ part de $1$ en $0$ et arrive à $-1$ en $\pi$.

> **Conclusion.** La valeur est $\boxed{-1}$.`,
    r`**Étape 1 — Utiliser la formule des angles associés.**
Pour tout réel $x$, on a $\sin x=\cos\left(\frac{\pi}{2}-x\right)$. La fonction $\cos$ étant paire, $\cos\left(\frac{\pi}{2}-x\right)=\cos\left(x-\frac{\pi}{2}\right)$. Donc $\sin x=\cos\left(x-\frac{\pi}{2}\right)$.

**Étape 2 — Conclure.**
C'est la proposition C.

**Étape 3 — Éliminer les autres propositions.**
La proposition A donnerait $\cos\left(x+\frac{\pi}{2}\right)=-\sin x$, et non $\sin x$. La proposition B est fausse : $\sin x$ n'est pas égal à $-\cos\left(x-\frac{\pi}{2}\right)$. La proposition D est fausse : $\cos(x-\pi)=-\cos x$, qui n'est pas $\sin x$ en général. Seule C convient.

> **Conclusion.** La bonne réponse est la proposition C : « $\sin x=\cos\left(x-\frac{\pi}{2}\right)$ ».`,
    r`**Étape 1 — Vérifier A.**
Pour tout réel $x$, $\sin x=\cos\left(\frac{\pi}{2}-x\right)=\cos\left(x-\frac{\pi}{2}\right)$ car $\cos$ est paire. A est vraie.

**Étape 2 — Vérifier B et C.**
La formule $\cos\left(\frac{\pi}{2}-u\right)=\sin u$ est vraie pour tout réel $u$ : B est vraie. La courbe de $x\mapsto\cos\left(x-\frac{\pi}{2}\right)$ est l'image de celle de $\cos$ par la translation de vecteur $\frac{\pi}{2}\vec i$ : C est vraie.

**Étape 3 — Éliminer D.**
La proposition D affirme $\sin x=\cos\left(x+\frac{\pi}{2}\right)$. Or $\cos\left(x+\frac{\pi}{2}\right)=-\sin x$, donc cela donnerait $\sin x=-\sin x$, ce qui est faux en général. Par exemple, en $x=\frac{\pi}{2}$, $\sin\frac{\pi}{2}=1$ alors que $\cos\pi=-1$. D est fausse.

> **Conclusion.** Les bonnes réponses sont les propositions A : « $\sin x=\cos\left(x-\frac{\pi}{2}\right)$. », B : « $\cos\left(\frac{\pi}{2}-u\right)=\sin u$ pour tout réel $u$. » et C : « La courbe de $\sin$ est la translatée de celle de $\cos$ par le vecteur $\frac{\pi}{2}\vec i$. ».`,
    r`**Étape 1 — Placer l'angle sur le cercle.**
L'angle $\frac{\pi}{6}$ correspond à un point du cercle trigonométrique situé dans le premier quadrant, de coordonnées $\left(\frac{\sqrt3}{2}\,;\frac12\right)$.

**Étape 2 — Lire le sinus.**
Le sinus est l'ordonnée de ce point. Ici l'ordonnée vaut $\frac12=0.5$. Donc $\sin\frac{\pi}{6}=0.5$.

**Étape 3 — Vérifier.**
C'est cohérent avec la croissance de $\sin$ sur $[0;\frac{\pi}{2}]$ : $\sin 0=0$ et $\sin\frac{\pi}{2}=1$, donc $\sin\frac{\pi}{6}$ est bien compris entre $0$ et $1$.

> **Conclusion.** La valeur est $\boxed{0.5}$.`,
    r`**Étape 1 — Utiliser le tableau de variations.**
Sur $[0;\pi]$, $\cos$ décroît de $1$ à $-1$ en passant par $0$ en $x=\frac{\pi}{2}$.

**Étape 2 — Résoudre l'équation.**
L'équation $\cos x=0$ admet donc une unique solution sur $[0;\pi]$, qui est $x=\frac{\pi}{2}$.

**Étape 3 — Vérifier.**
Sur le cercle trigonométrique, $\cos x=0$ correspond aux points d'abscisse nulle, c'est-à-dire $(0\,;1)$ et $(0\,;-1)$. Sur $[0;\pi]$, seul le point $(0\,;1)$ est atteint, pour $x=\frac{\pi}{2}$.

> **Conclusion.** La valeur est « π/2 ».`,
    r`**Étape 1 — Résoudre sur [0; 2pi].**
Sur $[0;2\pi]$, $\cos x\ge\frac12$ équivaut à $x\in\left[0;\frac{\pi}{3}\right]\cup\left[\frac{5\pi}{3};2\pi\right]$.

**Étape 2 — Compter les intervalles.**
Cet ensemble est la réunion de deux intervalles distincts : $\left[0;\frac{\pi}{3}\right]$ et $\left[\frac{5\pi}{3};2\pi\right]$.

**Étape 3 — Vérifier.**
La courbe de $\cos$ est au-dessus de la droite d'équation $y=\frac12$ sur deux portions : au voisinage de $0$ et au voisinage de $2\pi$. Il y a donc bien deux intervalles.

> **Conclusion.** Le nombre d'intervalles est $\boxed{2}$.`,
    r`**Étape 1 — Résoudre l'équation associée.**
Sur $[0;2\pi]$, $\cos x=\frac12$ équivaut à $x=\frac{\pi}{3}$ ou $x=\frac{5\pi}{3}$.

**Étape 2 — Utiliser le cercle ou la courbe.**
Le cosinus est supérieur ou égal à $\frac12$ sur la portion du cercle située à droite de la droite d'équation $x=\frac12$, c'est-à-dire autour du point $I(1\,;0)$. Sur $[0;2\pi]$, cela donne $\left[0;\frac{\pi}{3}\right]\cup\left[\frac{5\pi}{3};2\pi\right]$. C'est la proposition D.

**Étape 3 — Éliminer les autres propositions.**
La proposition A correspond à l'intervalle où $\cos x\le\frac12$, et non $\ge\frac12$. Les propositions B et C ne donnent qu'une partie des solutions. Seule D convient.

> **Conclusion.** La bonne réponse est la proposition D : « $\left[0;\frac{\pi}{3}\right]\cup\left[\frac{5\pi}{3};2\pi\right]$ ».`,
    r`**Étape 1 — Vérifier A.**
Sur $[0;2\pi]$, la résolution de $\cos x\ge\frac12$ donne $\left[0;\frac{\pi}{3}\right]\cup\left[\frac{5\pi}{3};2\pi\right]$. A est vraie.

**Étape 2 — Vérifier B et C.**
On sait que $\cos\frac{\pi}{3}=\frac12$ : B est vraie. De plus, $\frac{5\pi}{3}=2\pi-\frac{\pi}{3}$, donc $\cos\frac{5\pi}{3}=\cos\frac{\pi}{3}=\frac12$ : C est vraie.

**Étape 3 — Éliminer D.**
La proposition D donne l'intervalle $\left[\frac{\pi}{3};\frac{5\pi}{3}\right]$. Sur cet intervalle, le cosinus est inférieur ou égal à $\frac12$, et non supérieur ou égal. Par exemple, en $x=\pi$, $\cos\pi=-1<\frac12$. D est fausse.

> **Conclusion.** Les bonnes réponses sont les propositions A : « Les solutions sont $\left[0;\frac{\pi}{3}\right]\cup\left[\frac{5\pi}{3};2\pi\right]$. », B : « $\cos\frac{\pi}{3}=\frac12$. » et C : « $\cos\frac{5\pi}{3}=\frac12$. ».`,
    r`**Étape 1 — Résoudre sur [0; 2pi].**
Sur $[0;2\pi]$, $\sin x>\frac{\sqrt2}{2}$ équivaut à $x\in\left]\frac{\pi}{4};\frac{3\pi}{4}\right[$.

**Étape 2 — Compter les intervalles.**
Cet ensemble est un seul intervalle ouvert : $\left]\frac{\pi}{4};\frac{3\pi}{4}\right[$.

**Étape 3 — Vérifier.**
La courbe de $\sin$ est strictement au-dessus de la droite d'équation $y=\frac{\sqrt2}{2}$ sur une seule portion, centrée autour de $x=\frac{\pi}{2}$. Il y a donc bien un intervalle.

> **Conclusion.** Le nombre d'intervalles est $\boxed{1}$.`,
    r`**Étape 1 — Résoudre sur [0; 2pi].**
Sur $[0;2\pi]$, $\sin x>\frac{\sqrt2}{2}$ équivaut à $x\in\left]\frac{\pi}{4};\frac{3\pi}{4}\right[$.

**Étape 2 — Identifier la borne supérieure.**
L'intervalle solution est ouvert et a pour bornes $\frac{\pi}{4}$ et $\frac{3\pi}{4}$. Sa borne supérieure est donc $\frac{3\pi}{4}$.

**Étape 3 — Vérifier.**
En $x=\frac{3\pi}{4}$, $\sin\frac{3\pi}{4}=\frac{\sqrt2}{2}$, donc l'inégalité stricte n'est pas vérifiée : le crochet est bien ouvert. Pour $x$ juste avant $\frac{3\pi}{4}$, le sinus est supérieur à $\frac{\sqrt2}{2}$.

> **Conclusion.** La borne supérieure est « 3π/4 ».`,
    r`**Étape 1 — Résoudre sur [0; 2pi].**
Sur $[0;2\pi]$, $\cos x\ge\frac12$ équivaut à $x\in\left[0;\frac{\pi}{3}\right]\cup\left[\frac{5\pi}{3};2\pi\right]$.

**Étape 2 — Passer à R.**
La fonction $\cos$ est $2\pi$-périodique. On ajoute donc $2k\pi$, $k\in\mathbb{Z}$, à chaque borne. Sur $\mathbb{R}$, les solutions sont $\bigcup_{k\in\mathbb{Z}}\left[-\frac{\pi}{3}+2k\pi;\frac{\pi}{3}+2k\pi\right]$. C'est la proposition A.

**Étape 3 — Éliminer les autres propositions.**
La proposition B ne donne que le cas $k=0$. La proposition C correspond à $\cos x\le\frac12$. La proposition D utilise une période $\pi$ au lieu de $2\pi$, ce qui est faux. Seule A convient.

> **Conclusion.** La bonne réponse est la proposition A : « $\bigcup_{k\in\mathbb{Z}}\left[-\frac{\pi}{3}+2k\pi;\frac{\pi}{3}+2k\pi\right]$ ».`,
    r`**Étape 1 — Vérifier A.**
Sur $[0;2\pi]$, $\cos x\ge\frac12$ équivaut à $x\in\left[0;\frac{\pi}{3}\right]\cup\left[\frac{5\pi}{3};2\pi\right]$. A est vraie.

**Étape 2 — Vérifier B et C.**
En ajoutant $2k\pi$ aux bornes, on obtient sur $\mathbb{R}$ les intervalles $\left[-\frac{\pi}{3}+2k\pi;\frac{\pi}{3}+2k\pi\right]$, $k\in\mathbb{Z}$ : B est vraie. Sur $[0;2\pi]$, $\sin x>\frac{\sqrt2}{2}$ équivaut à $x\in\left]\frac{\pi}{4};\frac{3\pi}{4}\right[$ : C est vraie.

**Étape 3 — Éliminer D.**
La fonction $\cos$ n'est pas croissante sur $[0;2\pi]$ : elle décroît sur $[0;\pi]$ puis croît sur $[\pi;2\pi]$. On ne peut donc pas « simplifier » l'inégalité $\cos x\ge\frac12$ en $x\ge\frac{\pi}{3}$. Par exemple, $x=\pi\ge\frac{\pi}{3}$ mais $\cos\pi=-1<\frac12$. D est fausse.

> **Conclusion.** Les bonnes réponses sont les propositions A : « Sur $[0;2\pi]$, $\cos x\ge\frac12$ équivaut à $x\in\left[0;\frac{\pi}{3}\right]\cup\left[\frac{5\pi}{3};2\pi\right]$. », B : « Sur $\mathbb{R}$, les solutions de $\cos x\ge\frac12$ sont les intervalles $\left[-\frac{\pi}{3}+2k\pi;\frac{\pi}{3}+2k\pi\right]$, $k\in\mathbb{Z}$. » et C : « Sur $[0;2\pi]$, $\sin x>\frac{\sqrt2}{2}$ équivaut à $x\in\left]\frac{\pi}{4};\frac{3\pi}{4}\right[$. ».`,
    r`**Étape 1 — Placer l'angle sur le cercle.**
L'angle $\frac{\pi}{3}$ correspond à un point du cercle trigonométrique situé dans le premier quadrant, de coordonnées $\left(\frac12\,;\frac{\sqrt3}{2}\right)$.

**Étape 2 — Lire le cosinus.**
Le cosinus est l'abscisse de ce point. Ici l'abscisse vaut $\frac12=0.5$. Donc $\cos\frac{\pi}{3}=0.5$.

**Étape 3 — Vérifier.**
C'est cohérent avec la décroissance de $\cos$ sur $[0;\pi]$ : $\cos 0=1$ et $\cos\frac{\pi}{2}=0$, donc $\cos\frac{\pi}{3}$ est bien compris entre $0$ et $1$.

> **Conclusion.** La valeur est $\boxed{0.5}$.`,
    r`**Étape 1 — Résoudre l'équation cos x = 0.**
Sur $[0;2\pi]$, $\cos x=0$ équivaut à $x=\frac{\pi}{2}$ ou $x=\frac{3\pi}{2}$.

**Étape 2 — Interpréter graphiquement.**
Les points d'intersection de la courbe de $\cos$ avec l'axe des abscisses sont les points d'abscisse $\frac{\pi}{2}$ et $\frac{3\pi}{2}$. Il y a donc deux intersections.

**Étape 3 — Vérifier.**
Sur le cercle trigonométrique, $\cos x=0$ correspond aux points $(0\,;1)$ et $(0\,;-1)$, atteints respectivement en $\frac{\pi}{2}$ et $\frac{3\pi}{2}$ sur $[0;2\pi]$. Le compte est bien de deux.

> **Conclusion.** La courbe coupe l'axe des abscisses $\boxed{2}$ fois.`,
    r`**Étape 1 — Résoudre sur [0; 2pi].**
Sur $[0;2\pi]$, $\cos x\ge\frac12$ équivaut à $x\in\left[0;\frac{\pi}{3}\right]\cup\left[\frac{5\pi}{3};2\pi\right]$.

**Étape 2 — Identifier le second intervalle.**
Les deux intervalles solutions sont $\left[0;\frac{\pi}{3}\right]$ et $\left[\frac{5\pi}{3};2\pi\right]$. Le second intervalle est $\left[\frac{5\pi}{3};2\pi\right]$, dont la borne inférieure est $\frac{5\pi}{3}$.

**Étape 3 — Vérifier.**
En $x=\frac{5\pi}{3}$, $\cos\frac{5\pi}{3}=\cos\left(2\pi-\frac{\pi}{3}\right)=\cos\frac{\pi}{3}=\frac12$, donc le crochet est fermé. Pour $x$ juste après $\frac{5\pi}{3}$, le cosinus est supérieur à $\frac12$.

> **Conclusion.** La borne inférieure est « 5π/3 ».`,
  ],
  "tle-derivation-convexite-p7-s0": [
    r`**Étape 1 — Rappeler la dérivée de $\sin$.**
Pour tout réel $x$, $(\sin x)'=\cos x$.

**Étape 2 — Identifier la proposition correcte.**
C'est la proposition A : « $f'(x)=\cos x$ ».

**Étape 3 — Éliminer les autres propositions.**
La proposition B est fausse : $-\cos x$ est la dérivée de $-\sin x$. La proposition C est fausse : $-\sin x$ est la dérivée de $\cos x$. La proposition D est fausse : $\tan x=\frac{\sin x}{\cos x}$ n'est pas la dérivée de $\sin$. Seule A convient.

> **Conclusion.** La bonne réponse est la proposition A : « $f'(x)=\cos x$ ».`,
    r`**Étape 1 — Écrire la dérivée.**
Pour $f(x)=\sin x$, on a $f'(x)=\cos x$ pour tout réel $x$.

**Étape 2 — Évaluer en $\pi$.**
$f'(\pi)=\cos\pi=-1$.

**Étape 3 — Vérifier.**
Sur $[0,\pi]$, $\sin$ croît puis décroît : sa dérivée s'annule en $\frac{\pi}{2}$ et vaut $-1$ en $\pi$. On rappelle que $\cos\pi=-1$ et que $\cos\frac{\pi}{2}=0$ : la dérivée change bien de signe sur $[0,\pi]$. Le résultat est cohérent.

> **Conclusion.** La valeur est $\boxed{-1}$.`,
    r`**Étape 1 — Rappeler la dérivée de $\cos$.**
Pour tout réel $x$, $(\cos x)'=-\sin x$.

**Étape 2 — Identifier la proposition correcte.**
C'est la proposition B : « $f'(x)=-\sin x$ ».

**Étape 3 — Éliminer les autres propositions.**
La proposition A est fausse : $\sin x$ est la dérivée de $-\cos x$. La proposition C est fausse : $\cos x$ est la dérivée de $\sin x$. La proposition D est fausse : $-\cos x$ est la dérivée seconde de $\cos$, pas sa dérivée. Seule B convient.

> **Conclusion.** La bonne réponse est la proposition B : « $f'(x)=-\sin x$ ».`,
    r`**Étape 1 — Vérifier A et B.**
Pour tout réel $x$, $(\sin x)'=\cos x$ : A est vraie. Pour tout réel $x$, $(\cos x)'=-\sin x$ : B est vraie.

**Étape 2 — Vérifier C.**
Sur tout intervalle où $\tan$ est définie, $(\tan x)'=\frac{1}{\cos^2 x}$ : C est vraie.

**Étape 3 — Éliminer D.**
La proposition D est fausse : $(\tan x)'=\frac{1}{\cos^2 x}=1+\tan^2 x$, et non $1-\tan^2 x$.

> **Conclusion.** Les bonnes réponses sont les propositions A : « $(\sin x)'=\cos x$ », B : « $(\cos x)'=-\sin x$ » et C : « $(\tan x)'=\frac{1}{\cos^2 x}$ ».`,
    r`**Étape 1 — Écrire la dérivée.**
Pour $f(x)=\cos x$, on a $f'(x)=-\sin x$ pour tout réel $x$.

**Étape 2 — Évaluer en $0$.**
$f'(0)=-\sin 0=0$.

**Étape 3 — Vérifier.**
La courbe de $\cos$ admet une tangente horizontale en $x=0$, car $\cos$ atteint son maximum $1$ en $0$. Le résultat est cohérent. On vérifie que $\sin 0=0$, donc $f'(0)=-\sin 0=0$. La fonction $\cos$ est paire et son maximum en $0$ confirme ce résultat.

> **Conclusion.** La valeur est $\boxed{0}$.`,
    r`**Étape 1 — Dériver $\tan$.**
On a $\tan x=\frac{\sin x}{\cos x}$. En dérivant le quotient :
$$\left(\frac{\sin x}{\cos x}\right)'=\frac{\cos x\cdot\cos x-\sin x\cdot(-\sin x)}{\cos^2 x}=\frac{\cos^2 x+\sin^2 x}{\cos^2 x}=\frac{1}{\cos^2 x}.$$

**Étape 2 — Identifier la proposition correcte.**
Comme $\frac{1}{\cos^2 x}=1+\tan^2 x$, c'est la proposition C : « $f'(x)=1+\tan^2 x$ ».

**Étape 3 — Éliminer les autres propositions.**
Les propositions A, B et D sont fausses : la dérivée de $\tan$ n'est ni $\frac{1}{\sin^2 x}$, ni $1-\tan^2 x$, ni $\cos^2 x$. Seule C convient.

> **Conclusion.** La bonne réponse est la proposition C : « $f'(x)=1+\tan^2 x$ ».`,
    r`**Étape 1 — Vérifier A.**
On a $\frac{1}{\cos^2 x}=\frac{\cos^2 x+\sin^2 x}{\cos^2 x}=1+\tan^2 x$ : A est vraie.

**Étape 2 — Vérifier B et éliminer C.**
Sur $\left]-\frac{\pi}{2},\frac{\pi}{2}\right[$, $\cos x>0$ donc $(\tan x)'=\frac{1}{\cos^2 x}>0$ : $\tan$ est strictement croissante, B est vraie. La proposition C est fausse : $\tan$ n'est pas définie en $\frac{\pi}{2}$ et n'est pas croissante sur $\mathbb{R}$ tout entier.

**Étape 3 — Vérifier D.**
Pour tout $x$ où $\tan$ est définie, $\cos x\ne0$ donc $\frac{1}{\cos^2 x}>0$ : D est vraie.

> **Conclusion.** Les bonnes réponses sont les propositions A : « $\frac{1}{\cos^2 x}=1+\tan^2 x$ », B : « $\tan$ est strictement croissante sur $\left]-\frac{\pi}{2},\frac{\pi}{2}\right[$ » et D : « Pour tout $x$ où $\tan$ est définie, $(\tan x)'=\frac{1}{\cos^2 x}>0$ ».`,
    r`**Étape 1 — Écrire la dérivée.**
Pour $f(x)=\tan x$, on a $f'(x)=\frac{1}{\cos^2 x}=1+\tan^2 x$.

**Étape 2 — Évaluer en $0$.**
$f'(0)=\frac{1}{\cos^2 0}=\frac{1}{1^2}=1$.

**Étape 3 — Vérifier.**
Avec l'autre forme : $1+\tan^2 0=1+0=1$. Les deux expressions donnent le même résultat. La tangente à la courbe de $\tan$ en $0$ a donc pour coefficient directeur $1$. On a bien $\cos 0=1$ et $\tan 0=0$.

> **Conclusion.** La valeur est $\boxed{1}$.`,
    r`**Étape 1 — Calculer la dérivée.**
Sur $\left]-\frac{\pi}{2},\frac{\pi}{2}\right[$, $\cos x>0$ et $(\tan x)'=\frac{1}{\cos^2 x}>0$.

**Étape 2 — Conclure sur la monotonie.**
Une fonction dont la dérivée est strictement positive sur un intervalle y est strictement croissante. Donc $\tan$ est strictement croissante sur $\left]-\frac{\pi}{2},\frac{\pi}{2}\right[$. On peut aussi utiliser $(\tan x)'=1+\tan^2 x$ : sur cet intervalle, $\tan^2 x\ge0$, donc $f'(x)\ge1>0$.

**Étape 3 — Répondre.**
La réponse est « oui ».

> **Conclusion.** La réponse est « oui ».`,
    r`**Étape 1 — Écrire la dérivée.**
Pour $f(x)=\sin x$, on a $f'(x)=\cos x$.

**Étape 2 — Évaluer en $\frac{\pi}{3}$.**
$f'\left(\frac{\pi}{3}\right)=\cos\left(\frac{\pi}{3}\right)=\frac12=0.5$.

**Étape 3 — Vérifier.**
La valeur $\frac12$ est une valeur remarquable du cosinus. On vérifie que $\cos\frac{\pi}{3}=\frac12$ et que $\sin\frac{\pi}{3}=\frac{\sqrt3}{2}$. Le résultat est $0.5$.

> **Conclusion.** La valeur est $\boxed{0.5}$.`,
    r`**Étape 1 — Écrire la dérivée.**
Pour $f(x)=\tan x$, on a $f'(x)=\frac{1}{\cos^2 x}$.

**Étape 2 — Évaluer en $\frac{\pi}{4}$.**
On sait que $\cos\left(\frac{\pi}{4}\right)=\frac{\sqrt{2}}{2}$, donc $\cos^2\left(\frac{\pi}{4}\right)=\frac{2}{4}=\frac12$.

**Étape 3 — Calculer.**
$f'\left(\frac{\pi}{4}\right)=\frac{1}{\frac12}=2$. On vérifie avec l'autre forme : $1+\tan^2\left(\frac{\pi}{4}\right)=1+1^2=2$. On a bien $\tan\frac{\pi}{4}=1$ et $\cos\frac{\pi}{4}=\frac{\sqrt2}{2}$.

> **Conclusion.** La valeur est $\boxed{2}$.`,
    r`**Étape 1 — Rappeler le domaine de définition de $\tan$.**
$\tan x=\frac{\sin x}{\cos x}$ est définie sur chaque intervalle $\left]-\frac{\pi}{2}+k\pi,\frac{\pi}{2}+k\pi\right[$ avec $k\in\mathbb{Z}$.

**Étape 2 — Identifier la proposition correcte.**
Sur $\left]-\frac{\pi}{2},\frac{\pi}{2}\right[$, $(\tan x)'=\frac{1}{\cos^2 x}>0$, donc $\tan$ est strictement croissante. C'est la proposition D : « $\left]-\frac{\pi}{2},\frac{\pi}{2}\right[$ ».

**Étape 3 — Éliminer les autres propositions.**
La proposition A est fausse : $\tan$ n'est pas définie sur $\mathbb{R}$ et n'y est pas croissante. Les propositions B et C sont fausses : $\tan$ n'est pas définie en $\frac{\pi}{2}$, qui appartient à $[0,\pi]$ et à $]0,\pi[$. Seule D convient.

> **Conclusion.** La bonne réponse est la proposition D : « $\left]-\frac{\pi}{2},\frac{\pi}{2}\right[$ ».`,
    r`**Étape 1 — Vérifier A et éliminer B.**
Pour tout réel $x$, $(\sin x)'=\cos x$ : A est vraie. La proposition B est fausse : $(\cos x)'=-\sin x$, et non $\sin x$.

**Étape 2 — Vérifier C.**
Sur $\left]-\frac{\pi}{2},\frac{\pi}{2}\right[$, $(\tan x)'=\frac{1}{\cos^2 x}=1+\tan^2 x$ : C est vraie.

**Étape 3 — Vérifier D.**
Sur $\left]-\frac{\pi}{2},\frac{\pi}{2}\right[$, $\cos x>0$ donc $(\tan x)'=\frac{1}{\cos^2 x}>0$ : $\tan$ est strictement croissante, D est vraie.

> **Conclusion.** Les bonnes réponses sont les propositions A : « $(\sin x)'=\cos x$ pour tout réel $x$. », C : « $(\tan x)'=1+\tan^2 x$ sur $\left]-\frac{\pi}{2},\frac{\pi}{2}\right[$. » et D : « $\tan$ est strictement croissante sur $\left]-\frac{\pi}{2},\frac{\pi}{2}\right[$. ».`,
    r`**Étape 1 — Écrire la dérivée.**
Pour $f(x)=\tan x$, on a $f'(x)=\frac{1}{\cos^2 x}$.

**Étape 2 — Calculer en $\frac{\pi}{3}$.**
On sait que $\cos\left(\frac{\pi}{3}\right)=\frac12$, donc $\cos^2\left(\frac{\pi}{3}\right)=\frac14$ et $f'\left(\frac{\pi}{3}\right)=\frac{1}{\frac14}=4$. On vérifie que $\cos\frac{\pi}{3}=\frac12$ et $\cos^2\frac{\pi}{3}=\frac14$, donc l'inverse vaut $4$.

**Étape 3 — Répondre.**
L'affirmation est vraie. La réponse est « vrai ».

> **Conclusion.** La réponse est « vrai ».`,
    r`**Étape 1 — Identifier le domaine de $\tan$.**
$\tan x=\frac{\sin x}{\cos x}$ est définie si et seulement si $\cos x\ne0$.

**Étape 2 — Vérifier en $\frac{\pi}{2}$.**
Or $\cos\left(\frac{\pi}{2}\right)=0$, donc $\tan$ n'est pas définie en $\frac{\pi}{2}$. On peut aussi écrire $\tan x=\frac{\sin x}{\cos x}$ : le quotient n'a de sens que si $\cos x\ne0$, ce qui exclut $\frac{\pi}{2}$.

**Étape 3 — Répondre.**
La réponse est « non ». La fonction $\tan$ y admet une asymptote verticale.

> **Conclusion.** La réponse est « non ».`,
    r`**Étape 1 — Dériver $\tan$.**
Sur $\left]-\frac{\pi}{2},\frac{\pi}{2}\right[$, $(\tan x)'=\frac{1}{\cos^2 x}=1+\tan^2 x$.

**Étape 2 — Étudier le signe.**
Comme $\cos^2 x>0$ sur cet intervalle, $f'(x)>0$ pour tout $x$. Donc $f$ est strictement croissante sur $\left]-\frac{\pi}{2},\frac{\pi}{2}\right[$.

**Étape 3 — Identifier la proposition correcte.**
C'est la proposition A : « $f'(x)=\frac{1}{\cos^2 x}=1+\tan^2 x>0$, donc $f$ est strictement croissante ». Les propositions B et C sont fausses d'après le calcul. La proposition D est fausse : $\tan$ n'est pas définie sur $\mathbb{R}$. Seule A convient.

> **Conclusion.** La bonne réponse est la proposition A : « $f'(x)=\frac{1}{\cos^2 x}=1+\tan^2 x>0$, donc $f$ est strictement croissante ».`,
    r`**Étape 1 — Dériver terme à terme.**
$(\sin x)'=\cos x$ et $(\cos x)'=-\sin x$, donc $f'(x)=\cos x-\sin x$.

**Étape 2 — Évaluer en $0$.**
$f'(0)=\cos 0-\sin 0=1-0=1$. La courbe de $\sin$ admet donc en $0$ une tangente de pente $1$, ce qui correspond à $\sin x\approx x$ au voisinage de $0$.

**Étape 3 — Vérifier.**
On a $f(0)=1$ et, au voisinage de $0$, $f$ croît, ce qui est cohérent avec $f'(0)=1>0$.

> **Conclusion.** La valeur est $\boxed{1}$.`,
    r`**Étape 1 — Dériver terme à terme.**
$(2\sin x)'=2\cos x$ et $(-\cos x)'=\sin x$, donc $f'(x)=2\cos x+\sin x$.

**Étape 2 — Évaluer en $\pi$.**
$f'(\pi)=2\cos\pi+\sin\pi=2\times(-1)+0=-2$. On vérifie que $\cos\pi=-1$ et $\sin\pi=0$, donc $f'(\pi)=2\times(-1)+0=-2$.

**Étape 3 — Vérifier.**
On a bien utilisé $(\cos x)'=-\sin x$, donc la dérivée de $-\cos x$ est $+\sin x$. Le résultat est $-2$.

> **Conclusion.** La valeur est $\boxed{-2}$.`,
    r`**Étape 1 — Écrire la dérivée.**
Sur $\left]-\frac{\pi}{2},\frac{\pi}{2}\right[$, $f'(x)=\frac{1}{\cos^2 x}$.

**Étape 2 — Étudier le signe.**
Pour tout $x\in\left]-\frac{\pi}{2},\frac{\pi}{2}\right[$, $\cos x\ne0$ donc $\cos^2 x>0$ et $f'(x)>0$. On peut aussi écrire $f'(x)=1+\tan^2 x$ : sur cet intervalle, $\tan^2 x\ge0$, donc $f'(x)\ge1>0$.

**Étape 3 — Répondre.**
La dérivée est strictement positive sur tout l'intervalle. La réponse est « oui ».

> **Conclusion.** La réponse est « oui ».`,
    r`**Étape 1 — Vérifier A et B.**
$(\sin x)'=\cos x$ et $(\cos x)'=-\sin x$ : A est vraie. $(\tan x)'=\frac{1}{\cos^2 x}=1+\tan^2 x$ : B est vraie.

**Étape 2 — Vérifier C.**
Sur chaque intervalle $\left]-\frac{\pi}{2}+k\pi,\frac{\pi}{2}+k\pi\right[$, $\cos x\ne0$ donc $(\tan x)'=\frac{1}{\cos^2 x}>0$ : $\tan$ est strictement croissante, C est vraie.

**Étape 3 — Éliminer D.**
La proposition D est fausse : $\tan$ n'est pas définie en $\frac{\pi}{2}$ et elle n'est pas croissante sur $\mathbb{R}$ tout entier, car elle présente une asymptote verticale en chaque $\frac{\pi}{2}+k\pi$.

> **Conclusion.** Les bonnes réponses sont les propositions A : « $(\sin x)'=\cos x$ et $(\cos x)'=-\sin x$ », B : « $(\tan x)'=\frac{1}{\cos^2 x}=1+\tan^2 x$ » et C : « $\tan$ est strictement croissante sur chaque intervalle $\left]-\frac{\pi}{2}+k\pi,\frac{\pi}{2}+k\pi\right[$ ».`,
  ],
  "tle-derivation-convexite-p7-s1": [
    r`**Étape 1 — Reconnaître la forme composée.**
$f(x)=\sin(2x)$ est de la forme $\sin u$ avec $u(x)=2x$, donc $u'(x)=2$.

**Étape 2 — Appliquer la formule.**
$(\sin u)'=u'\cos u$, donc $f'(x)=2\cos(2x)$.

**Étape 3 — Identifier la proposition correcte.**
C'est la proposition A : « $2\cos(2x)$ ». La proposition B oublie le facteur $u'=2$. La proposition C a un signe faux. La proposition D confond $\cos$ et $\sin$. Seule A convient.

> **Conclusion.** La bonne réponse est la proposition A : « $2\cos(2x)$ ».`,
    r`**Étape 1 — Dériver.**
$f(x)=\sin(3x)=\sin u$ avec $u(x)=3x$, donc $u'(x)=3$ et $f'(x)=3\cos(3x)$.

**Étape 2 — Évaluer en $0$.**
$f'(0)=3\cos 0=3\times1=3$.

**Étape 3 — Vérifier.**
Au voisinage de $0$, $\sin(3x)\approx 3x$, ce qui est cohérent avec une pente $3$ en $0$. De plus $\cos 0=1$. La fonction $f$ est dérivable sur $\mathbb{R}$ car $x\mapsto\sin(3x)$ est la composée de $\sin$ et d'une fonction affine. La valeur est $3$.

> **Conclusion.** La valeur est $\boxed{3}$.`,
    r`**Étape 1 — Reconnaître la forme composée.**
$f(x)=\cos(2x)=\cos u$ avec $u(x)=2x$, donc $u'(x)=2$.

**Étape 2 — Appliquer la formule.**
$(\cos u)'=-u'\sin u$, donc $f'(x)=-2\sin(2x)$.

**Étape 3 — Identifier la proposition correcte.**
C'est la proposition B : « $-2\sin(2x)$ ». La proposition A a un signe faux, la proposition C oublie le facteur $2$, la proposition D confond $\cos$ et $\sin$. Seule B convient.

> **Conclusion.** La bonne réponse est la proposition B : « $-2\sin(2x)$ ».`,
    r`**Étape 1 — Vérifier A et B.**
$(\sin(2x))'=2\cos(2x)$ : A est vraie. $(\cos(2x))'=-2\sin(2x)$ : B est vraie.

**Étape 2 — Vérifier C.**
$(\sin^2 x)'=2\sin x\times(\sin x)'=2\sin x\cos x=\sin 2x$ : C est vraie.

**Étape 3 — Éliminer D.**
$(\cos^2 x)'=2\cos x\times(-\sin x)=-2\sin x\cos x=-\sin 2x$, et non $2\sin x\cos x$. D est fausse.

> **Conclusion.** Les bonnes réponses sont les propositions A : « $(\sin(2x))'=2\cos(2x)$ », B : « $(\cos(2x))'=-2\sin(2x)$ » et C : « $(\sin^2 x)'=2\sin x\cos x$ ».`,
    r`**Étape 1 — Dériver.**
$f(x)=\cos(3x)=\cos u$ avec $u(x)=3x$, donc $u'(x)=3$ et $f'(x)=-3\sin(3x)$.

**Étape 2 — Évaluer en $0$.**
$f'(0)=-3\sin 0=0$.

**Étape 3 — Vérifier.**
La fonction $\cos(3x)$ atteint son maximum $1$ en $0$, donc sa tangente y est horizontale : $f'(0)=0$ est cohérent. On a bien $\sin 0=0$. La fonction $x\mapsto\cos(3x)$ est paire et dérivable sur $\mathbb{R}$ ; sa dérivée en $0$ est bien nulle.

> **Conclusion.** La valeur est $\boxed{0}$.`,
    r`**Étape 1 — Poser $u$.**
$f(x)=\sin\left(2x+\frac{\pi}{3}\right)$ avec $u(x)=2x+\frac{\pi}{3}$, donc $u'(x)=2$.

**Étape 2 — Appliquer la formule.**
$f'(x)=u'\cos u=2\cos\left(2x+\frac{\pi}{3}\right)$.

**Étape 3 — Identifier la proposition correcte.**
C'est la proposition C : « $2\cos\left(2x+\frac{\pi}{3}\right)$ ». La proposition A oublie le facteur $2$, la proposition B confond $\sin$ et $\cos$, la proposition D a un signe faux. Seule C convient.

> **Conclusion.** La bonne réponse est la proposition C : « $2\cos\left(2x+\frac{\pi}{3}\right)$ ».`,
    r`**Étape 1 — Vérifier A et B.**
$(\cos^2 x)'=2\cos x(-\sin x)=-2\sin x\cos x=-\sin 2x$ : A est vraie. $(\sin^3 x)'=3\sin^2 x\cos x$ : B est vraie.

**Étape 2 — Vérifier C.**
$(\tan(3x))'=3\times\frac{1}{\cos^2(3x)}=\frac{3}{\cos^2(3x)}$ : C est vraie.

**Étape 3 — Éliminer D.**
$(\sin(2x))'=2\cos(2x)$, et non $\cos(2x)$ : D est fausse.

> **Conclusion.** Les bonnes réponses sont les propositions A : « $(\cos^2 x)'=-\sin 2x$ », B : « $(\sin^3 x)'=3\sin^2 x\cos x$ » et C : « $(\tan(3x))'=\frac{3}{\cos^2(3x)}$ ».`,
    r`**Étape 1 — Dériver.**
$f(x)=\sin^2 x$ est de la forme $u^2$ avec $u=\sin x$, donc $f'(x)=2\sin x\cos x=\sin 2x$.

**Étape 2 — Évaluer en $\frac{\pi}{4}$.**
$f'\left(\frac{\pi}{4}\right)=\sin\left(\frac{\pi}{2}\right)=1$.

**Étape 3 — Vérifier.**
Avec l'autre écriture : $2\sin\frac{\pi}{4}\cos\frac{\pi}{4}=2\times\frac{\sqrt2}{2}\times\frac{\sqrt2}{2}=1$. Le résultat est cohérent.

> **Conclusion.** La valeur est $\boxed{1}$.`,
    r`**Étape 1 — Dériver.**
$f(x)=\cos(2x)=\cos u$ avec $u(x)=2x$, donc $f'(x)=-2\sin(2x)$.

**Étape 2 — Comparer à l'affirmation.**
L'affirmation proposée est exactement $f'(x)=-2\sin(2x)$ : elle est vraie.

**Étape 3 — Conclure.**
La réponse est « oui ». On vérifie par exemple en $0$ : $f'(0)=-2\sin 0=0$, ce qui correspond au maximum de $\cos(2x)$ en $0$. On peut aussi écrire $f'(x)=-2\sin(2x)$ et vérifier que $f$ est dérivable sur $\mathbb{R}$.

> **Conclusion.** La réponse est « oui ».`,
    r`**Étape 1 — Dériver.**
$f(x)=\sin\left(2x+\frac{\pi}{3}\right)$ avec $u(x)=2x+\frac{\pi}{3}$, donc $f'(x)=2\cos\left(2x+\frac{\pi}{3}\right)$.

**Étape 2 — Évaluer en $0$.**
$f'(0)=2\cos\left(\frac{\pi}{3}\right)=2\times\frac12=1$.

**Étape 3 — Vérifier.**
On a bien $\cos\frac{\pi}{3}=\frac12$. La valeur de la dérivée en $0$ est $1$. La fonction $f$ est dérivable sur $\mathbb{R}$ comme composée de $\sin$ et d'une fonction affine.

> **Conclusion.** La valeur est $\boxed{1}$.`,
    r`**Étape 1 — Dériver.**
$f(x)=\tan(3x)=\tan u$ avec $u(x)=3x$, donc $f'(x)=3\times\frac{1}{\cos^2(3x)}=\frac{3}{\cos^2(3x)}$.

**Étape 2 — Évaluer en $0$.**
$f'(0)=\frac{3}{\cos^2 0}=\frac{3}{1}=3$.

**Étape 3 — Vérifier.**
Avec l'autre forme : $f'(x)=3(1+\tan^2(3x))$, donc $f'(0)=3(1+0)=3$. Les deux expressions donnent le même résultat. La fonction $f$ est dérivable sur chaque intervalle où $\cos(3x)\ne0$.

> **Conclusion.** La valeur est $\boxed{3}$.`,
    r`**Étape 1 — Dériver.**
$f(x)=\cos^2 x$ est de la forme $u^2$ avec $u=\cos x$, donc $f'(x)=2\cos x\times(-\sin x)=-2\sin x\cos x$.

**Étape 2 — Utiliser l'identité trigonométrique.**
Comme $2\sin x\cos x=\sin 2x$, on obtient $f'(x)=-\sin 2x$.

**Étape 3 — Identifier la proposition correcte.**
C'est la proposition D : « $-\sin 2x$ ». La proposition A oublie la dérivée de $\cos$, la proposition B a un signe faux, la proposition C oublie un facteur $\cos x$. Seule D convient.

> **Conclusion.** La bonne réponse est la proposition D : « $-\sin 2x$ ».`,
    r`**Étape 1 — Vérifier A et B.**
$(\sin(3x))'=3\cos(3x)$ : A est vraie. $(\cos(3x))'=-3\sin(3x)$ : B est vraie.

**Étape 2 — Vérifier C.**
$(\tan(3x))'=3\times\frac{1}{\cos^2(3x)}=3(1+\tan^2(3x))$ : C est vraie.

**Étape 3 — Éliminer D.**
$(\sin^3 x)'=3\sin^2 x\cos x$, et non $3\sin x\cos x$ : D est fausse.

> **Conclusion.** Les bonnes réponses sont les propositions A : « $(\sin(3x))'=3\cos(3x)$ », B : « $(\cos(3x))'=-3\sin(3x)$ » et C : « $(\tan(3x))'=3(1+\tan^2(3x))$ ».`,
    r`**Étape 1 — Dériver.**
$f(x)=\sin^3 x$ est de la forme $u^3$ avec $u=\sin x$, donc $f'(x)=3\sin^2 x\times\cos x$.

**Étape 2 — Comparer.**
L'affirmation est $f'(x)=3\sin^2 x\cos x$ : elle est vraie.

**Étape 3 — Conclure.**
La réponse est « vrai ». On vérifie en $0$ : $f'(0)=3\sin^2 0\cos 0=0$, ce qui est cohérent car $\sin^3 x$ s'annule en $0$ avec une tangente horizontale.

> **Conclusion.** La réponse est « vrai ».`,
    r`**Étape 1 — Dériver.**
$f(x)=\cos^2 x$ a pour dérivée $f'(x)=-2\sin x\cos x=-\sin 2x$.

**Étape 2 — Évaluer en $\frac{\pi}{2}$.**
$f'\left(\frac{\pi}{2}\right)=-\sin\pi=0$.

**Étape 3 — Conclure.**
La dérivée s'annule bien en $\frac{\pi}{2}$. La réponse est « oui ». On vérifie aussi que $f\left(\frac{\pi}{2}\right)=\cos^2\frac{\pi}{2}=0$, minimum de $f$. On peut aussi écrire $f'(x)=-\sin 2x$ et vérifier que $f$ est dérivable sur $\mathbb{R}$.

> **Conclusion.** La réponse est « oui ».`,
    r`**Étape 1 — Dériver.**
$f(x)=\sin\left(2x+\frac{\pi}{3}\right)$ avec $u(x)=2x+\frac{\pi}{3}$, donc $f'(x)=2\cos\left(2x+\frac{\pi}{3}\right)$.

**Étape 2 — Calculer $f'(0)$.**
$f'(0)=2\cos\frac{\pi}{3}=2\times\frac12=1$.

**Étape 3 — Identifier la proposition correcte.**
C'est la proposition A : « $f'(x)=2\cos\left(2x+\frac{\pi}{3}\right)$ et $f'(0)=1$ ». La proposition B oublie le facteur $2$, la proposition C confond $\sin$ et $\cos$, la proposition D donne $f'(0)=2$ au lieu de $1$. Seule A convient.

> **Conclusion.** La bonne réponse est la proposition A : « $f'(x)=2\cos\left(2x+\frac{\pi}{3}\right)$ et $f'(0)=1$ ».`,
    r`**Étape 1 — Dériver.**
$f(x)=\sin^3 x$ a pour dérivée $f'(x)=3\sin^2 x\cos x$.

**Étape 2 — Évaluer en $\frac{\pi}{3}$.**
$\sin\frac{\pi}{3}=\frac{\sqrt3}{2}$ donc $\sin^2\frac{\pi}{3}=\frac34$, et $\cos\frac{\pi}{3}=\frac12$. Ainsi $f'\left(\frac{\pi}{3}\right)=3\times\frac34\times\frac12=\frac98=1.125$.

**Étape 3 — Vérifier.**
Le calcul donne $9/8$, soit $1.125$. On vérifie que $3\times3\times1=9$ et $4\times2=8$.

> **Conclusion.** La valeur est $\boxed{1.125}$.`,
    r`**Étape 1 — Dériver.**
$f(x)=\tan(3x)$ a pour dérivée $f'(x)=\frac{3}{\cos^2(3x)}$.

**Étape 2 — Évaluer en $\frac{\pi}{12}$.**
$3\times\frac{\pi}{12}=\frac{\pi}{4}$ et $\cos\frac{\pi}{4}=\frac{\sqrt2}{2}$, donc $\cos^2\frac{\pi}{4}=\frac12$. Ainsi $f'\left(\frac{\pi}{12}\right)=\frac{3}{\frac12}=6$.

**Étape 3 — Vérifier.**
Avec l'autre forme : $3\left(1+\tan^2\frac{\pi}{4}\right)=3(1+1)=6$. Le résultat est cohérent.

> **Conclusion.** La valeur est $\boxed{6}$.`,
    r`**Étape 1 — Simplifier $f$.**
Pour tout réel $x$, $\cos^2 x+\sin^2 x=1$, donc $f(x)=1$ est constante.

**Étape 2 — Dériver.**
La dérivée d'une fonction constante est nulle : $f'(x)=0$ pour tout réel $x$.

**Étape 3 — Conclure.**
La dérivée est bien nulle pour tout réel $x$. La réponse est « oui ». On retrouve aussi $f'(x)=-2\sin x\cos x+2\sin x\cos x=0$. La fonction $f$ est donc constante et sa courbe est la droite d'équation $y=1$.

> **Conclusion.** La réponse est « oui ».`,
    r`**Étape 1 — Vérifier A et B.**
$(\sin(2x+\frac{\pi}{3}))'=2\cos(2x+\frac{\pi}{3})$ : A est vraie. $(\cos^2 x)'=-\sin 2x$ : B est vraie.

**Étape 2 — Vérifier C.**
$(\tan(3x))'=3(1+\tan^2(3x))$ : C est vraie.

**Étape 3 — Éliminer D.**
$(\cos(2x))'=-2\sin(2x)$, et non $2\sin(2x)$ : D est fausse.

> **Conclusion.** Les bonnes réponses sont les propositions A : « $(\sin(2x+\frac{\pi}{3}))'=2\cos(2x+\frac{\pi}{3})$ », B : « $(\cos^2 x)'=-\sin 2x$ » et C : « $(\tan(3x))'=3(1+\tan^2(3x))$ ».`,
  ],
  "tle-derivation-convexite-p7-s2": [
    r`**Étape 1 — Dériver une première fois.**
$(\sin x)'=\cos x$.

**Étape 2 — Dériver une seconde fois.**
$(\cos x)'=-\sin x$, donc $(\sin x)''=-\sin x$.

**Étape 3 — Identifier la proposition correcte.**
C'est la proposition A : « $-\sin x$ ». La proposition B est fausse car $(\sin x)''$ n'est pas $\sin x$. La proposition C est fausse : $-\cos x$ est la dérivée de $-\sin x$. La proposition D est fausse : $\cos x$ est la dérivée première. Seule A convient.

> **Conclusion.** La bonne réponse est la proposition A : « $-\sin x$ ».`,
    r`**Étape 1 — Calculer $f''$.**
$f(x)=\sin x$, $f'(x)=\cos x$, $f''(x)=-\sin x$.

**Étape 2 — Évaluer en $0$.**
$f''(0)=-\sin 0=0$.

**Étape 3 — Vérifier.**
La courbe de $f'=\cos$ admet une tangente horizontale en $0$, ce qui correspond à $f''(0)=0$. On a bien $\sin 0=0$. La fonction $f$ est deux fois dérivable sur $\mathbb{R}$. On peut aussi écrire $f''(x)=-\sin x$ et vérifier que $f''(\pi)=0$.

> **Conclusion.** La valeur est $\boxed{0}$.`,
    r`**Étape 1 — Dériver une première fois.**
$(\cos x)'=-\sin x$.

**Étape 2 — Dériver une seconde fois.**
$(-\sin x)'=-\cos x$, donc $(\cos x)''=-\cos x$.

**Étape 3 — Identifier la proposition correcte.**
C'est la proposition B : « $-\cos x$ ». La proposition A est fausse : $\cos x$ est la dérivée seconde de $-\cos x$. La proposition C est fausse : $-\sin x$ est la dérivée première. La proposition D est fausse : $\sin x$ est la dérivée de $-\cos x$. Seule B convient.

> **Conclusion.** La bonne réponse est la proposition B : « $-\cos x$ ».`,
    r`**Étape 1 — Vérifier A et B.**
$(\sin x)''=-\sin x$ : A est vraie. $(\cos x)''=-\cos x$ : B est vraie.

**Étape 2 — Éliminer C.**
La proposition C est fausse : $(\sin x)''=-\sin x$, et non $\cos x$.

**Étape 3 — Vérifier D.**
$(\tan x)'=\frac{1}{\cos^2 x}$, donc $(\tan x)''=\frac{2\sin x}{\cos^3 x}$ : D est vraie.

> **Conclusion.** Les bonnes réponses sont les propositions A : « $(\sin x)''=-\sin x$ », B : « $(\cos x)''=-\cos x$ » et D : « $(\tan x)''=\frac{2\sin x}{\cos^3 x}$ ».`,
    r`**Étape 1 — Calculer $f''$.**
$f(x)=\cos x$, $f'(x)=-\sin x$, $f''(x)=-\cos x$.

**Étape 2 — Évaluer en $0$.**
$f''(0)=-\cos 0=-1$.

**Étape 3 — Vérifier.**
La fonction $f'=-\sin$ est strictement décroissante au voisinage de $0$, ce qui est cohérent avec $f''(0)=-1<0$. On a bien $\cos 0=1$. La dérivée seconde de $\cos$ est $-\cos$, qui est bien définie et dérivable sur $\mathbb{R}$ ; en $0$, elle vaut $-1$.

> **Conclusion.** La valeur est $\boxed{-1}$.`,
    r`**Étape 1 — Dériver $\tan$ une première fois.**
$(\tan x)'=\frac{1}{\cos^2 x}$.

**Étape 2 — Dériver une seconde fois.**
En écrivant $\frac{1}{\cos^2 x}=\cos^{-2}x$, on obtient $(\tan x)''=-2\cos^{-3}x\times(-\sin x)=\frac{2\sin x}{\cos^3 x}$.

**Étape 3 — Identifier la proposition correcte.**
C'est la proposition C : « $\frac{2\sin x}{\cos^3 x}$ ». La proposition A est la dérivée première, la proposition B a un exposant faux au dénominateur, la proposition D est fausse. Seule C convient.

> **Conclusion.** La bonne réponse est la proposition C : « $\frac{2\sin x}{\cos^3 x}$ ».`,
    r`**Étape 1 — Vérifier A et B.**
$(\tan x)''=\frac{2\sin x}{\cos^3 x}$ : A est vraie. Comme $\frac{\sin x}{\cos^3 x}=\frac{\tan x}{\cos^2 x}$, on a aussi $(\tan x)''=\frac{2\tan x}{\cos^2 x}$ : B est vraie.

**Étape 2 — Vérifier C.**
Sur $\left]-\frac{\pi}{2},\frac{\pi}{2}\right[$, $\cos^3 x>0$, donc $(\tan x)''$ a le signe de $\sin x$ : C est vraie.

**Étape 3 — Éliminer D.**
La proposition D est fausse : $\frac{1}{\cos^2 x}$ est la dérivée première de $\tan$, pas sa dérivée seconde.

> **Conclusion.** Les bonnes réponses sont les propositions A : « $(\tan x)''=\frac{2\sin x}{\cos^3 x}$ », B : « $(\tan x)''=\frac{2\tan x}{\cos^2 x}$ » et C : « $(\tan x)''$ a le signe de $\sin x$ sur $\left]-\frac{\pi}{2},\frac{\pi}{2}\right[$ ».`,
    r`**Étape 1 — Calculer $f''$.**
$f(x)=\sin x$, $f'(x)=\cos x$, $f''(x)=-\sin x$.

**Étape 2 — Évaluer en $\frac{\pi}{2}$.**
$f''\left(\frac{\pi}{2}\right)=-\sin\frac{\pi}{2}=-1$.

**Étape 3 — Vérifier.**
On a $\sin\frac{\pi}{2}=1$. La dérivée $f'=\cos$ s'annule en $\frac{\pi}{2}$ et y est strictement décroissante, ce qui est cohérent avec $f''\left(\frac{\pi}{2}\right)=-1<0$.

> **Conclusion.** La valeur est $\boxed{-1}$.`,
    r`**Étape 1 — Dériver deux fois.**
$f(x)=\cos x$, $f'(x)=-\sin x$, $f''(x)=-\cos x$.

**Étape 2 — Comparer.**
L'affirmation est $f''(x)=-\cos x$ : elle est vraie.

**Étape 3 — Conclure.**
La réponse est « oui ». On vérifie en $0$ : $f''(0)=-\cos 0=-1$, ce qui correspond à la concavité de $\cos$ autour de $0$. On peut aussi vérifier en $\pi$ : $f''(\pi)=-\cos\pi=1$. La fonction $\cos$ est deux fois dérivable sur $\mathbb{R}$.

> **Conclusion.** La réponse est « oui ».`,
    r`**Étape 1 — Calculer $f''$.**
$f(x)=\tan x$, $f'(x)=\frac{1}{\cos^2 x}$, $f''(x)=\frac{2\sin x}{\cos^3 x}$.

**Étape 2 — Évaluer en $0$.**
$f''(0)=\frac{2\sin 0}{\cos^3 0}=\frac{0}{1}=0$.

**Étape 3 — Vérifier.**
Avec l'autre forme : $f''(x)=\frac{2\tan x}{\cos^2 x}$, donc $f''(0)=\frac{2\tan 0}{\cos^2 0}=0$. Le résultat est cohérent. La fonction $\tan$ est deux fois dérivable sur $\left]-\frac{\pi}{2},\frac{\pi}{2}\right[$.

> **Conclusion.** La valeur est $\boxed{0}$.`,
    r`**Étape 1 — Calculer $f''$.**
$f(x)=\tan x$, $f''(x)=\frac{2\sin x}{\cos^3 x}$.

**Étape 2 — Évaluer en $\frac{\pi}{4}$.**
$\sin\frac{\pi}{4}=\frac{\sqrt2}{2}$ et $\cos\frac{\pi}{4}=\frac{\sqrt2}{2}$, donc $\cos^3\frac{\pi}{4}=\frac{2\sqrt2}{8}=\frac{\sqrt2}{4}$. Ainsi $f''\left(\frac{\pi}{4}\right)=\frac{2\times\frac{\sqrt2}{2}}{\frac{\sqrt2}{4}}=\frac{\sqrt2}{\frac{\sqrt2}{4}}=4$.

**Étape 3 — Vérifier.**
Avec l'autre forme : $f''\left(\frac{\pi}{4}\right)=\frac{2\tan\frac{\pi}{4}}{\cos^2\frac{\pi}{4}}=\frac{2\times1}{\frac12}=4$. Le résultat est cohérent.

> **Conclusion.** La valeur est $\boxed{4}$.`,
    r`**Étape 1 — Calculer $f''$.**
$f(x)=\sin x$, $f'(x)=\cos x$, $f''(x)=-\sin x$.

**Étape 2 — Évaluer en $\pi$.**
$f''(\pi)=-\sin\pi=0$.

**Étape 3 — Identifier la proposition correcte.**
C'est la proposition D : « $0$ ». La proposition A est fausse : $f''(\pi)=0$ et non $1$. Les propositions B et C sont fausses : $\sin\pi=0$ n'est ni $\frac12$ ni $-\frac12$. Seule D convient.

> **Conclusion.** La bonne réponse est la proposition D : « $0$ ».`,
    r`**Étape 1 — Vérifier A et B.**
$(\sin x)''=-\sin x$ : A est vraie. $(\cos x)''=-\cos x$ : B est vraie.

**Étape 2 — Vérifier C.**
$(\tan x)''=\frac{2\sin x}{\cos^3 x}$ : C est vraie.

**Étape 3 — Éliminer D.**
La proposition D est fausse : sur $\left]-\frac{\pi}{2},0\right[$, $\sin x<0$ et $\cos^3 x>0$, donc $(\tan x)''<0$ ; elle n'est pas toujours positive.

> **Conclusion.** Les bonnes réponses sont les propositions A : « $(\sin x)''=-\sin x$ », B : « $(\cos x)''=-\cos x$ » et C : « $(\tan x)''=\frac{2\sin x}{\cos^3 x}$ ».`,
    r`**Étape 1 — Calculer $f''$.**
$f(x)=\tan x$, $f''(x)=\frac{2\sin x}{\cos^3 x}$.

**Étape 2 — Étudier le signe sur $\left]-\frac{\pi}{2},0\right[$.**
Sur cet intervalle, $\sin x<0$ et $\cos x>0$, donc $\cos^3 x>0$ et $f''(x)<0$.

**Étape 3 — Conclure.**
La dérivée seconde est strictement négative sur $\left]-\frac{\pi}{2},0\right[$. La réponse est « oui ». Cela signifie que $\tan$ est concave sur cet intervalle.

> **Conclusion.** La réponse est « oui ».`,
    r`**Étape 1 — Calculer $f''$.**
$f(x)=\sin x$, $f'(x)=\cos x$, $f''(x)=-\sin x$.

**Étape 2 — Évaluer en $\pi$.**
$f''(\pi)=-\sin\pi=0$.

**Étape 3 — Conclure.**
La dérivée seconde s'annule bien en $\pi$. La réponse est « oui ». De plus $-\sin x$ change de signe en $\pi$, ce qui correspond à un point d'inflexion de la courbe de $\sin$. On peut aussi écrire $f''(x)=-\sin x$ et vérifier que $f''(0)=0$.

> **Conclusion.** La réponse est « oui ».`,
    r`**Étape 1 — Calculer $f''$.**
$f(x)=\tan x$, $f'(x)=\frac{1}{\cos^2 x}$, $f''(x)=\frac{2\sin x}{\cos^3 x}$.

**Étape 2 — Étudier le signe.**
Sur $\left]-\frac{\pi}{2},\frac{\pi}{2}\right[$, $\cos x>0$ donc $\cos^3 x>0$. Ainsi $f''(x)$ a le signe de $\sin x$.

**Étape 3 — Identifier la proposition correcte.**
C'est la proposition A : « $f''(x)=\frac{2\sin x}{\cos^3 x}$, donc $f''(x)$ a le signe de $\sin x$ ». La proposition B confond le signe de $\sin$ et celui de $\cos$, la proposition C donne la dérivée première, la proposition D a un signe faux. Seule A convient.

> **Conclusion.** La bonne réponse est la proposition A : « $f''(x)=\frac{2\sin x}{\cos^3 x}$, donc $f''(x)$ a le signe de $\sin x$ ».`,
    r`**Étape 1 — Calculer $f''$.**
$f(x)=\cos x$, $f'(x)=-\sin x$, $f''(x)=-\cos x$.

**Étape 2 — Évaluer en $\frac{\pi}{3}$.**
$f''\left(\frac{\pi}{3}\right)=-\cos\frac{\pi}{3}=-\frac12=-0.5$.

**Étape 3 — Vérifier.**
On a bien $\cos\frac{\pi}{3}=\frac12$. La valeur de la dérivée seconde est donc $-0.5$. On peut aussi écrire $f''(x)=-\cos x$ et vérifier que $f''(0)=-1$. La fonction $\cos$ est deux fois dérivable sur $\mathbb{R}$.

> **Conclusion.** La valeur est $\boxed{-0.5}$.`,
    r`**Étape 1 — Calculer $f''$.**
$f(x)=\tan x$, $f''(x)=\frac{2\sin x}{\cos^3 x}$.

**Étape 2 — Évaluer en $-\frac{\pi}{4}$.**
$\sin\left(-\frac{\pi}{4}\right)=-\frac{\sqrt2}{2}$ et $\cos\left(-\frac{\pi}{4}\right)=\frac{\sqrt2}{2}$, donc $\cos^3\left(-\frac{\pi}{4}\right)=\frac{\sqrt2}{4}$. Ainsi $f''\left(-\frac{\pi}{4}\right)=\frac{2\times\left(-\frac{\sqrt2}{2}\right)}{\frac{\sqrt2}{4}}=\frac{-\sqrt2}{\frac{\sqrt2}{4}}=-4$.

**Étape 3 — Vérifier.**
Avec l'autre forme : $f''\left(-\frac{\pi}{4}\right)=\frac{2\tan\left(-\frac{\pi}{4}\right)}{\cos^2\left(-\frac{\pi}{4}\right)}=\frac{2\times(-1)}{\frac12}=-4$. Le résultat est cohérent.

> **Conclusion.** La valeur est $\boxed{-4}$.`,
    r`**Étape 1 — Calculer $f''$.**
$f(x)=\sin x$, $f'(x)=\cos x$, $f''(x)=-\sin x$.

**Étape 2 — Calculer la somme.**
$f''(x)+f(x)=-\sin x+\sin x=0$ pour tout réel $x$.

**Étape 3 — Conclure.**
L'égalité est vraie pour tout réel $x$. La réponse est « oui ». On dit que $\sin$ est solution de l'équation différentielle $y''+y=0$. On peut aussi vérifier que $f''(x)=-\sin x$ et que $f(x)=\sin x$.

> **Conclusion.** La réponse est « oui ».`,
    r`**Étape 1 — Vérifier A et B.**
$(\sin x)''=-\sin x$ : A est vraie. $(\cos x)''=-\cos x$ : B est vraie.

**Étape 2 — Vérifier C.**
$(\tan x)''=\frac{2\sin x}{\cos^3 x}=\frac{2\tan x}{\cos^2 x}$ : C est vraie.

**Étape 3 — Éliminer D.**
La proposition D est fausse : $(\tan x)''=\frac{2\sin x}{\cos^3 x}$, et non $\frac{2\cos x}{\sin^3 x}$.

> **Conclusion.** Les bonnes réponses sont les propositions A : « $(\sin x)''=-\sin x$ », B : « $(\cos x)''=-\cos x$ » et C : « $(\tan x)''=\frac{2\tan x}{\cos^2 x}$ ».`,
  ],
  "tle-derivation-convexite-p7-s3": [
    r`**Étape 1 — Calculer la dérivée seconde.**
$(\sin x)'=\cos x$ et $(\sin x)''=-\sin x$.

**Étape 2 — Étudier le signe sur $[-\pi,0]$.**
Sur $[-\pi,0]$, $\sin x\le0$, donc $-\sin x\ge0$ : $\sin$ est convexe sur $[-\pi,0]$.

**Étape 3 — Identifier la proposition correcte.**
C'est la proposition A : « $[-\pi,0]$ ». La proposition B est fausse : sur $[0,\pi]$, $\sin x\ge0$ donc $-\sin x\le0$, $\sin$ est concave. Les propositions C et D sont fausses car $\sin$ n'y est pas convexe sur tout l'intervalle. Seule A convient.

> **Conclusion.** La bonne réponse est la proposition A : « $[-\pi,0]$ ».`,
    r`**Étape 1 — Calculer $f''$.**
$f(x)=\sin x$, $f'(x)=\cos x$, $f''(x)=-\sin x$.

**Étape 2 — Évaluer en $\frac{\pi}{2}$.**
$f''\left(\frac{\pi}{2}\right)=-\sin\frac{\pi}{2}=-1$.

**Étape 3 — Vérifier.**
On a $\sin\frac{\pi}{2}=1$. Comme $f''\left(\frac{\pi}{2}\right)<0$, la courbe de $\sin$ est localement concave en $\frac{\pi}{2}$, ce qui est cohérent avec le maximum de $\sin$ en $\frac{\pi}{2}$.

> **Conclusion.** La valeur est $\boxed{-1}$.`,
    r`**Étape 1 — Calculer la dérivée seconde.**
$(\cos x)'=-\sin x$ et $(\cos x)''=-\cos x$.

**Étape 2 — Étudier le signe sur $[-\frac{\pi}{2},\frac{\pi}{2}]$.**
Sur cet intervalle, $\cos x\ge0$, donc $-\cos x\le0$ : $\cos$ est concave.

**Étape 3 — Identifier la proposition correcte.**
C'est la proposition B : « $[-\frac{\pi}{2},\frac{\pi}{2}]$ ». La proposition A est fausse : sur $[0,\pi]$, $\cos$ change de signe en $\frac{\pi}{2}$. La proposition C est fausse : sur $[\frac{\pi}{2},\frac{3\pi}{2}]$, $\cos x\le0$ donc $-\cos x\ge0$, $\cos$ est convexe. La proposition D est fausse car $\cos$ n'est pas concave sur tout $[0,2\pi]$. Seule B convient.

> **Conclusion.** La bonne réponse est la proposition B : « $[-\frac{\pi}{2},\frac{\pi}{2}]$ ».`,
    r`**Étape 1 — Vérifier A et B.**
Sur $[-\pi,0]$, $\sin x\le0$ donc $(\sin x)''=-\sin x\ge0$ : $\sin$ est convexe, A est vraie. Sur $[0,\pi]$, $\sin x\ge0$ donc $-\sin x\le0$ : $\sin$ est concave, B est vraie.

**Étape 2 — Vérifier C.**
Sur $[-\frac{\pi}{2},\frac{\pi}{2}]$, $\cos x\ge0$ donc $(\cos x)''=-\cos x\le0$ : $\cos$ est concave, C est vraie.

**Étape 3 — Éliminer D.**
La proposition D est fausse : sur $[-\frac{\pi}{2},\frac{\pi}{2}]$, $\cos$ est concave et non convexe.

> **Conclusion.** Les bonnes réponses sont les propositions A : « $\sin$ est convexe sur $[-\pi,0]$ », B : « $\sin$ est concave sur $[0,\pi]$ » et C : « $\cos$ est concave sur $[-\frac{\pi}{2},\frac{\pi}{2}]$ ».`,
    r`**Étape 1 — Calculer $f''$.**
$f(x)=\cos x$, $f'(x)=-\sin x$, $f''(x)=-\cos x$.

**Étape 2 — Évaluer en $\pi$.**
$f''(\pi)=-\cos\pi=-(-1)=1$.

**Étape 3 — Vérifier.**
On a $\cos\pi=-1$. Comme $f''(\pi)=1>0$, la courbe de $\cos$ est localement convexe en $\pi$, ce qui est cohérent avec le minimum de $\cos$ en $\pi$. On peut aussi écrire $f''(x)=-\cos x$ et vérifier que $f''(0)=-1$.

> **Conclusion.** La valeur est $\boxed{1}$.`,
    r`**Étape 1 — Calculer la dérivée seconde.**
$(\cos x)''=-\cos x$.

**Étape 2 — Étudier le signe sur $[0,2\pi]$.**
$\cos x\le0$ sur $[\frac{\pi}{2},\frac{3\pi}{2}]$, donc $-\cos x\ge0$ : $\cos$ est convexe sur cet intervalle.

**Étape 3 — Identifier la proposition correcte.**
C'est la proposition C : « $[\frac{\pi}{2},\frac{3\pi}{2}]$ ». La proposition A est fausse : sur $[0,\frac{\pi}{2}]$, $\cos x\ge0$ donc $-\cos x\le0$, $\cos$ est concave. La proposition B est fausse pour la même raison sur $[\frac{3\pi}{2},2\pi]$. La proposition D est fausse car $\cos$ change de concavité en $\frac{\pi}{2}$. Seule C convient.

> **Conclusion.** La bonne réponse est la proposition C : « $[\frac{\pi}{2},\frac{3\pi}{2}]$ ».`,
    r`**Étape 1 — Vérifier A et B.**
Sur $[-\pi+2k\pi,2k\pi]$, $\sin x\le0$ donc $-\sin x\ge0$ : $\sin$ est convexe, A est vraie. Sur $[2k\pi,\pi+2k\pi]$, $\sin x\ge0$ donc $-\sin x\le0$ : $\sin$ est concave, B est vraie.

**Étape 2 — Vérifier C.**
Sur $[\frac{\pi}{2}+2k\pi,\frac{3\pi}{2}+2k\pi]$, $\cos x\le0$ donc $-\cos x\ge0$ : $\cos$ est convexe, C est vraie.

**Étape 3 — Éliminer D.**
La proposition D est fausse : sur $[-\frac{\pi}{2}+2k\pi,\frac{\pi}{2}+2k\pi]$, $\cos x\ge0$ donc $-\cos x\le0$ : $\cos$ est concave.

> **Conclusion.** Les bonnes réponses sont les propositions A : « $\sin$ est convexe sur $[-\pi+2k\pi,2k\pi]$ pour tout $k\in\mathbb{Z}$ », B : « $\sin$ est concave sur $[2k\pi,\pi+2k\pi]$ pour tout $k\in\mathbb{Z}$ » et C : « $\cos$ est convexe sur $[\frac{\pi}{2}+2k\pi,\frac{3\pi}{2}+2k\pi]$ pour tout $k\in\mathbb{Z}$ ».`,
    r`**Étape 1 — Calculer $f''$.**
$f(x)=\sin x$, $f'(x)=\cos x$, $f''(x)=-\sin x$.

**Étape 2 — Évaluer en $-\frac{\pi}{2}$.**
$f''\left(-\frac{\pi}{2}\right)=-\sin\left(-\frac{\pi}{2}\right)=-(-1)=1$.

**Étape 3 — Vérifier.**
On a $\sin\left(-\frac{\pi}{2}\right)=-1$. Comme $f''\left(-\frac{\pi}{2}\right)=1>0$, la courbe de $\sin$ est localement convexe en $-\frac{\pi}{2}$, ce qui est cohérent avec le minimum de $\sin$ en $-\frac{\pi}{2}$.

> **Conclusion.** La valeur est $\boxed{1}$.`,
    r`**Étape 1 — Calculer $f''$.**
Pour $f(x)=\sin x$, $f''(x)=-\sin x$.

**Étape 2 — Étudier le signe sur $[0,\pi]$.**
Sur $[0,\pi]$, $\sin x\ge0$, donc $f''(x)=-\sin x\le0$.

**Étape 3 — Conclure.**
La dérivée seconde est négative sur $[0,\pi]$ : $\sin$ est concave sur $[0,\pi]$, pas convexe. La réponse est « non ». En effet, sur $[0,\pi]$, $\sin$ est concave ; sa courbe est au-dessus de ses cordes.

> **Conclusion.** La réponse est « non ».`,
    r`**Étape 1 — Calculer $f''$.**
$f(x)=\cos x$, $f'(x)=-\sin x$, $f''(x)=-\cos x$.

**Étape 2 — Évaluer en $\frac{\pi}{2}$.**
$f''\left(\frac{\pi}{2}\right)=-\cos\frac{\pi}{2}=0$.

**Étape 3 — Vérifier.**
On a $\cos\frac{\pi}{2}=0$. La dérivée seconde s'annule en $\frac{\pi}{2}$ et change de signe : $\cos$ passe de concave à convexe, ce qui correspond à un point d'inflexion.

> **Conclusion.** La valeur est $\boxed{0}$.`,
    r`**Étape 1 — Calculer $f''$.**
$f(x)=\tan x$, $f''(x)=\frac{2\sin x}{\cos^3 x}$.

**Étape 2 — Évaluer en $\frac{\pi}{4}$.**
$\sin\frac{\pi}{4}=\frac{\sqrt2}{2}$ et $\cos^3\frac{\pi}{4}=\frac{\sqrt2}{4}$, donc $f''\left(\frac{\pi}{4}\right)=\frac{2\times\frac{\sqrt2}{2}}{\frac{\sqrt2}{4}}=4$.

**Étape 3 — Vérifier.**
Avec l'autre forme : $f''\left(\frac{\pi}{4}\right)=\frac{2\tan\frac{\pi}{4}}{\cos^2\frac{\pi}{4}}=\frac{2\times1}{\frac12}=4$. Le résultat est cohérent.

> **Conclusion.** La valeur est $\boxed{4}$.`,
    r`**Étape 1 — Calculer $f''$.**
$f(x)=\tan x$, $f''(x)=\frac{2\sin x}{\cos^3 x}$.

**Étape 2 — Étudier le signe.**
Sur $\left]-\frac{\pi}{2},\frac{\pi}{2}\right[$, $\cos^3 x>0$, donc $f''(x)$ a le signe de $\sin x$. Sur $\left]-\frac{\pi}{2},0\right]$, $\sin x\le0$ donc $f''(x)\le0$ : $\tan$ est concave. Sur $\left[0,\frac{\pi}{2}\right[$, $\sin x\ge0$ donc $f''(x)\ge0$ : $\tan$ est convexe.

**Étape 3 — Identifier la proposition correcte.**
C'est la proposition D : « concave sur $]-\frac{\pi}{2},0]$ et convexe sur $[0,\frac{\pi}{2}[$ ». La proposition A inverse les deux notions, les propositions B et C sont fausses car la convexité change en $0$. Seule D convient.

> **Conclusion.** La bonne réponse est la proposition D : « concave sur $]-\frac{\pi}{2},0]$ et convexe sur $[0,\frac{\pi}{2}[$ ».`,
    r`**Étape 1 — Vérifier A et B.**
Sur $[-\pi,0]$, $\sin x\le0$ donc $-\sin x\ge0$ : $\sin$ est convexe, A est vraie. Sur $[0,\pi]$, $\sin x\ge0$ donc $-\sin x\le0$ : $\sin$ est concave, B est vraie.

**Étape 2 — Vérifier C.**
Sur $[0,\frac{\pi}{2}]$, $\cos x\ge0$ donc $-\cos x\le0$ : $\cos$ est concave, C est vraie.

**Étape 3 — Éliminer D.**
La proposition D est fausse : sur $\left]-\frac{\pi}{2},0\right[$, $\sin x<0$ donc $(\tan x)''<0$ : $\tan$ est concave et non convexe.

> **Conclusion.** Les bonnes réponses sont les propositions A : « $\sin$ est convexe sur $[-\pi,0]$ », B : « $\sin$ est concave sur $[0,\pi]$ » et C : « $\cos$ est concave sur $[0,\frac{\pi}{2}]$ ».`,
    r`**Étape 1 — Calculer $f''$.**
Pour $f(x)=\tan x$, $f''(x)=\frac{2\sin x}{\cos^3 x}$.

**Étape 2 — Étudier le signe sur $[0,\frac{\pi}{2}[$.**
Sur cet intervalle, $\sin x\ge0$ et $\cos x>0$, donc $\cos^3 x>0$ et $f''(x)\ge0$.

**Étape 3 — Conclure.**
La dérivée seconde est positive sur $[0,\frac{\pi}{2}[$ : $\tan$ est convexe sur cet intervalle. La réponse est « oui ». On peut aussi écrire $f''(x)=\frac{2\sin x}{\cos^3 x}$ et vérifier que $\sin x\ge0$ sur cet intervalle.

> **Conclusion.** La réponse est « oui ».`,
    r`**Étape 1 — Calculer $f''$.**
Pour $f(x)=\cos x$, $f''(x)=-\cos x$.

**Étape 2 — Étudier le signe sur $[\frac{\pi}{2},\frac{3\pi}{2}]$.**
Sur cet intervalle, $\cos x\le0$, donc $f''(x)=-\cos x\ge0$.

**Étape 3 — Conclure.**
La dérivée seconde est positive sur $[\frac{\pi}{2},\frac{3\pi}{2}]$ : $\cos$ est convexe sur cet intervalle. La réponse est « oui ». On peut aussi écrire $f''(x)=-\cos x$ et vérifier que $-\cos x\ge0$ sur cet intervalle.

> **Conclusion.** La réponse est « oui ».`,
    r`**Étape 1 — Calculer $f''$.**
$f(x)=\sin x$, $f'(x)=\cos x$, $f''(x)=-\sin x$.

**Étape 2 — Étudier le signe sur $[-\pi,\pi]$.**
Sur $[-\pi,0]$, $\sin x\le0$ donc $f''(x)\ge0$ : $f$ est convexe. Sur $[0,\pi]$, $\sin x\ge0$ donc $f''(x)\le0$ : $f$ est concave.

**Étape 3 — Identifier la proposition correcte.**
C'est la proposition A : « $f''(x)=-\sin x$, donc $f$ est convexe sur $[-\pi,0]$ et concave sur $[0,\pi]$ ». La proposition B donne la dérivée seconde de $-\sin$, la proposition C inverse convexe et concave, la proposition D donne $f''=-\cos x$. Seule A convient.

> **Conclusion.** La bonne réponse est la proposition A : « $f''(x)=-\sin x$, donc $f$ est convexe sur $[-\pi,0]$ et concave sur $[0,\pi]$ ».`,
    r`**Étape 1 — Calculer $f''$.**
$f(x)=\cos x$, $f'(x)=-\sin x$, $f''(x)=-\cos x$.

**Étape 2 — Évaluer en $\frac{2\pi}{3}$.**
$f''\left(\frac{2\pi}{3}\right)=-\cos\frac{2\pi}{3}=-\left(-\frac12\right)=\frac12=0.5$.

**Étape 3 — Vérifier.**
On a $\cos\frac{2\pi}{3}=-\frac12$. La dérivée seconde vaut donc $0.5>0$, ce qui est cohérent avec la convexité de $\cos$ sur $[\frac{\pi}{2},\frac{3\pi}{2}]$.

> **Conclusion.** La valeur est $\boxed{0.5}$.`,
    r`**Étape 1 — Calculer $f''$.**
$f(x)=\tan x$, $f''(x)=\frac{2\sin x}{\cos^3 x}$.

**Étape 2 — Évaluer en $-\frac{\pi}{4}$.**
$\sin\left(-\frac{\pi}{4}\right)=-\frac{\sqrt2}{2}$ et $\cos^3\left(-\frac{\pi}{4}\right)=\frac{\sqrt2}{4}$, donc $f''\left(-\frac{\pi}{4}\right)=\frac{2\times\left(-\frac{\sqrt2}{2}\right)}{\frac{\sqrt2}{4}}=-4$.

**Étape 3 — Vérifier.**
Avec l'autre forme : $f''\left(-\frac{\pi}{4}\right)=\frac{2\tan\left(-\frac{\pi}{4}\right)}{\cos^2\left(-\frac{\pi}{4}\right)}=\frac{2\times(-1)}{\frac12}=-4$. Le résultat est cohérent.

> **Conclusion.** La valeur est $\boxed{-4}$.`,
    r`**Étape 1 — Calculer $f''$.**
Pour $f(x)=\sin x$, $f''(x)=-\sin x$.

**Étape 2 — Étudier le signe sur $[-\pi,0]$.**
Sur $[-\pi,0]$, $\sin x\le0$, donc $f''(x)=-\sin x\ge0$.

**Étape 3 — Conclure.**
La dérivée seconde est positive sur $[-\pi,0]$ : $\sin$ est convexe sur cet intervalle. La réponse est « oui ». On peut aussi écrire $f''(x)=-\sin x$ et vérifier que $-\sin x\ge0$ sur $[-\pi,0]$.

> **Conclusion.** La réponse est « oui ».`,
    r`**Étape 1 — Vérifier A et B.**
Sur $[-\pi,0]$, $\sin x\le0$ donc $-\sin x\ge0$ : $\sin$ est convexe ; sur $[0,\pi]$, $\sin x\ge0$ donc $-\sin x\le0$ : $\sin$ est concave. A est vraie. Sur $[0,\frac{\pi}{2}]$, $\cos x\ge0$ donc $-\cos x\le0$ : $\cos$ est concave ; sur $[\frac{\pi}{2},\frac{3\pi}{2}]$, $\cos x\le0$ donc $-\cos x\ge0$ : $\cos$ est convexe ; sur $[\frac{3\pi}{2},2\pi]$, $\cos x\ge0$ donc $-\cos x\le0$ : $\cos$ est concave. B est vraie.

**Étape 2 — Vérifier C.**
Sur $\left]-\frac{\pi}{2},0\right]$, $\sin x\le0$ donc $(\tan x)''\le0$ : $\tan$ est concave. Sur $\left[0,\frac{\pi}{2}\right[$, $\sin x\ge0$ donc $(\tan x)''\ge0$ : $\tan$ est convexe. C est vraie.

**Étape 3 — Éliminer D.**
La proposition D est fausse : sur $[0,\frac{\pi}{2}]$, $\cos$ est concave et non convexe.

> **Conclusion.** Les bonnes réponses sont les propositions A : « $\sin$ est convexe sur $[-\pi,0]$ et concave sur $[0,\pi]$ », B : « $\cos$ est concave sur $[0,\frac{\pi}{2}]$, convexe sur $[\frac{\pi}{2},\frac{3\pi}{2}]$ et concave sur $[\frac{3\pi}{2},2\pi]$ » et C : « $\tan$ est concave sur $]-\frac{\pi}{2},0]$ et convexe sur $[0,\frac{\pi}{2}[$ ».`,
  ],
  "tle-derivation-convexite-p7-s4": [
    r`**Étape 1 — Calculer la dérivée seconde.**
$(\sin x)''=-\sin x$.

**Étape 2 — Étudier le changement de signe en $0$.**
En $0$, $-\sin x$ s'annule et change de signe : négative pour $x<0$ proche de $0$, positive pour $x>0$ proche de $0$. La courbe de $\sin$ admet donc un point d'inflexion en $(0,0)$.

**Étape 3 — Identifier la proposition correcte.**
C'est la proposition A : « $(0,0)$ ». La proposition B est fausse : en $\frac{\pi}{2}$, $-\sin\frac{\pi}{2}=-1\ne0$. La proposition C est fausse : $\sin\pi=0$ et non $1$. La proposition D est fausse : $\sin\frac{\pi}{2}=1$ et non $0$. Seule A convient.

> **Conclusion.** La bonne réponse est la proposition A : « $(0,0)$ ».`,
    r`**Étape 1 — Identifier le point d'inflexion.**
Les points d'inflexion de la courbe de $\sin$ sont $(k\pi,0)$ avec $k\in\mathbb{Z}$. Pour $k=1$, on obtient $(\pi,0)$.

**Étape 2 — Lire l'ordonnée.**
L'ordonnée de ce point est $0$.

**Étape 3 — Vérifier.**
On a bien $\sin\pi=0$ et $(\sin x)''=-\sin x$ s'annule et change de signe en $\pi$. L'ordonnée est donc $0$. Les points d'inflexion de la courbe de $\sin$ sont alignés sur l'axe des abscisses.

> **Conclusion.** La valeur est $\boxed{0}$.`,
    r`**Étape 1 — Calculer la dérivée seconde.**
$(\cos x)''=-\cos x$.

**Étape 2 — Étudier le changement de signe en $\frac{\pi}{2}$.**
En $\frac{\pi}{2}$, $-\cos x$ s'annule et change de signe : négative pour $x<\frac{\pi}{2}$ proche, positive pour $x>\frac{\pi}{2}$ proche. De plus $\cos\frac{\pi}{2}=0$. La courbe de $\cos$ admet donc un point d'inflexion en $(\frac{\pi}{2},0)$.

**Étape 3 — Identifier la proposition correcte.**
C'est la proposition B : « $(\frac{\pi}{2},0)$ ». La proposition A est fausse : en $0$, $-\cos 0=-1\ne0$. La proposition C est fausse : en $\pi$, $-\cos\pi=1\ne0$. La proposition D est fausse : $\cos\pi=-1$ et non $0$. Seule B convient.

> **Conclusion.** La bonne réponse est la proposition B : « $(\frac{\pi}{2},0)$ ».`,
    r`**Étape 1 — Vérifier A et B.**
En $0$, $(\sin x)''=-\sin x$ s'annule et change de signe : la courbe de $\sin$ admet un point d'inflexion en $(0,0)$, A est vraie. En $\frac{\pi}{2}$, $(\cos x)''=-\cos x$ s'annule et change de signe : la courbe de $\cos$ admet un point d'inflexion en $(\frac{\pi}{2},0)$, B est vraie.

**Étape 2 — Vérifier C.**
En $0$, $(\tan x)''=\frac{2\sin x}{\cos^3 x}$ s'annule et change de signe : la courbe de $\tan$ admet un point d'inflexion en $(0,0)$, C est vraie.

**Étape 3 — Éliminer D.**
La proposition D est fausse : en $\frac{\pi}{2}$, $(\sin x)''=-\sin\frac{\pi}{2}=-1\ne0$, donc la courbe de $\sin$ n'a pas de point d'inflexion en $(\frac{\pi}{2},1)$.

> **Conclusion.** Les bonnes réponses sont les propositions A : « La courbe de $\sin$ admet un point d'inflexion en $(0,0)$ », B : « La courbe de $\cos$ admet un point d'inflexion en $(\frac{\pi}{2},0)$ » et C : « La courbe de $\tan$ admet un point d'inflexion en $(0,0)$ ».`,
    r`**Étape 1 — Identifier le point d'inflexion.**
Les points d'inflexion de la courbe de $\cos$ sont $(\frac{\pi}{2}+k\pi,0)$. Pour $k=0$, on obtient $(\frac{\pi}{2},0)$.

**Étape 2 — Lire l'ordonnée.**
L'ordonnée de ce point est $0$.

**Étape 3 — Vérifier.**
On a bien $\cos\frac{\pi}{2}=0$ et $(\cos x)''=-\cos x$ s'annule et change de signe en $\frac{\pi}{2}$. L'ordonnée est donc $0$.

> **Conclusion.** La valeur est $\boxed{0}$.`,
    r`**Étape 1 — Calculer la dérivée seconde.**
$(\sin x)''=-\sin x$.

**Étape 2 — Chercher les zéros qui changent de signe.**
$-\sin x$ s'annule en $x=k\pi$, $k\in\mathbb{Z}$, et change de signe en chacun de ces points. En ces points, $\sin(k\pi)=0$.

**Étape 3 — Identifier la proposition correcte.**
Les points d'inflexion sont donc $(k\pi,0)$ : c'est la proposition C. La proposition A est fausse : $-\sin x$ ne s'annule pas en $\frac{\pi}{2}+k\pi$. La proposition B est fausse car l'ordonnée est $0$ et non $1$. La proposition D oublie les points d'abscisse impaire $k\pi$. Seule C convient.

> **Conclusion.** La bonne réponse est la proposition C : « $(k\pi,0)$, $k\in\mathbb{Z}$ ».`,
    r`**Étape 1 — Vérifier A et B.**
$(\sin x)''=-\sin x$ s'annule et change de signe en $k\pi$, avec $\sin(k\pi)=0$ : les points d'inflexion de $\sin$ sont $(k\pi,0)$, A est vraie. $(\cos x)''=-\cos x$ s'annule et change de signe en $\frac{\pi}{2}+k\pi$, avec $\cos(\frac{\pi}{2}+k\pi)=0$ : les points d'inflexion de $\cos$ sont $(\frac{\pi}{2}+k\pi,0)$, B est vraie.

**Étape 2 — Vérifier C.**
$(\tan x)''=\frac{2\sin x}{\cos^3 x}$ s'annule et change de signe en $k\pi$, avec $\tan(k\pi)=0$ : les points d'inflexion de $\tan$ sont $(k\pi,0)$, C est vraie.

**Étape 3 — Éliminer D.**
La proposition D est fausse : en $k\pi$, $(\cos x)''=-\cos(k\pi)=(-1)^{k+1}\ne0$, donc la courbe de $\cos$ n'a pas de point d'inflexion en $(k\pi,0)$.

> **Conclusion.** Les bonnes réponses sont les propositions A : « Les points d'inflexion de la courbe de $\sin$ sont $(k\pi,0)$, $k\in\mathbb{Z}$ », B : « Les points d'inflexion de la courbe de $\cos$ sont $(\frac{\pi}{2}+k\pi,0)$, $k\in\mathbb{Z}$ » et C : « Les points d'inflexion de la courbe de $\tan$ sont $(k\pi,0)$, $k\in\mathbb{Z}$ ».`,
    r`**Étape 1 — Identifier le point d'inflexion.**
Les points d'inflexion de la courbe de $\tan$ sont $(k\pi,0)$. Pour $k=0$, on obtient $(0,0)$.

**Étape 2 — Lire l'ordonnée.**
L'ordonnée de ce point est $0$.

**Étape 3 — Vérifier.**
On a bien $\tan 0=0$ et $(\tan x)''=\frac{2\sin x}{\cos^3 x}$ s'annule et change de signe en $0$. L'ordonnée est donc $0$. Les points d'inflexion de la courbe de $\tan$ sont alignés sur l'axe des abscisses.

> **Conclusion.** La valeur est $\boxed{0}$.`,
    r`**Étape 1 — Calculer la dérivée seconde.**
Pour $f(x)=\sin x$, $f''(x)=-\sin x$.

**Étape 2 — Étudier en $\pi$.**
$f''(\pi)=-\sin\pi=0$ et $-\sin x$ change de signe en $\pi$. De plus $f(\pi)=\sin\pi=0$.

**Étape 3 — Conclure.**
La courbe de $\sin$ admet bien un point d'inflexion en $(\pi,0)$. La réponse est « oui ». On vérifie que $f''(\pi)=0$ et que $f''$ change de signe en $\pi$.

> **Conclusion.** La réponse est « oui ».`,
    r`**Étape 1 — Identifier les points d'inflexion.**
Les points d'inflexion de la courbe de $\sin$ sont $(k\pi,0)$, $k\in\mathbb{Z}$.

**Étape 2 — Compter sur $[0,2\pi]$.**
Pour $k=0$, $k=1$ et $k=2$, on obtient $(0,0)$, $(\pi,0)$ et $(2\pi,0)$. Il y a donc $3$ points.

**Étape 3 — Vérifier.**
Les abscisses $0$, $\pi$ et $2\pi$ appartiennent bien à $[0,2\pi]$, et $-\sin x$ change de signe en chacune. Le nombre de points est $3$.

> **Conclusion.** La valeur est $\boxed{3}$.`,
    r`**Étape 1 — Identifier les points d'inflexion.**
Les points d'inflexion de la courbe de $\cos$ sont $(\frac{\pi}{2}+k\pi,0)$, $k\in\mathbb{Z}$.

**Étape 2 — Compter sur $[0,2\pi]$.**
Pour $k=0$, on obtient $(\frac{\pi}{2},0)$ ; pour $k=1$, on obtient $(\frac{3\pi}{2},0)$. Les valeurs $k=-1$ et $k=2$ donnent des abscisses hors de $[0,2\pi]$. Il y a donc $2$ points.

**Étape 3 — Vérifier.**
Les abscisses $\frac{\pi}{2}$ et $\frac{3\pi}{2}$ appartiennent bien à $[0,2\pi]$, et $-\cos x$ change de signe en chacune. Le nombre de points est $2$.

> **Conclusion.** La valeur est $\boxed{2}$.`,
    r`**Étape 1 — Calculer la dérivée en $k\pi$.**
$(\tan x)'=\frac{1}{\cos^2 x}$, donc la pente en $k\pi$ est $\frac{1}{\cos^2(k\pi)}=\frac{1}{1}=1$.

**Étape 2 — Écrire l'équation de la tangente.**
La tangente en $(k\pi,0)$ a pour équation $y=\tan(k\pi)+(\tan'(k\pi))(x-k\pi)=0+1\times(x-k\pi)=x-k\pi$.

**Étape 3 — Identifier la proposition correcte.**
C'est la proposition D : « $y=x-k\pi$ ». La proposition A a une pente fausse, la proposition B a une ordonnée à l'origine fausse, la proposition C a une pente et une ordonnée à l'origine fausses. Seule D convient.

> **Conclusion.** La bonne réponse est la proposition D : « $y=x-k\pi$ ».`,
    r`**Étape 1 — Vérifier A et B.**
$(\sin x)''=-\sin x$ s'annule et change de signe en $k\pi$ : A est vraie. $(\cos x)''=-\cos x$ s'annule et change de signe en $\frac{\pi}{2}+k\pi$ : B est vraie.

**Étape 2 — Vérifier C.**
$(\tan x)''=\frac{2\sin x}{\cos^3 x}$ s'annule et change de signe en $k\pi$, avec $\tan(k\pi)=0$ : la courbe de $\tan$ admet un point d'inflexion en $(k\pi,0)$, C est vraie.

**Étape 3 — Éliminer D.**
La proposition D est fausse : en $\frac{\pi}{2}$, $(\sin x)''=-\sin\frac{\pi}{2}=-1\ne0$, donc la courbe de $\sin$ n'a pas de point d'inflexion en $(\frac{\pi}{2},1)$.

> **Conclusion.** Les bonnes réponses sont les propositions A : « La dérivée seconde de $\sin$ est $-\sin x$, qui change de signe en $k\pi$ », B : « La dérivée seconde de $\cos$ est $-\cos x$, qui change de signe en $\frac{\pi}{2}+k\pi$ » et C : « La courbe de $\tan$ admet un point d'inflexion en $(k\pi,0)$ ».`,
    r`**Étape 1 — Calculer la dérivée seconde.**
Pour $f(x)=\cos x$, $f''(x)=-\cos x$.

**Étape 2 — Étudier en $0$.**
$f''(0)=-\cos 0=-1\ne0$.

**Étape 3 — Conclure.**
La dérivée seconde ne s'annule pas en $0$ : la courbe de $\cos$ n'admet pas de point d'inflexion en $(0,1)$. La réponse est « non ». En $0$, $f''(0)=-1$ : la courbe de $\cos$ est localement concave, pas de point d'inflexion.

> **Conclusion.** La réponse est « non ».`,
    r`**Étape 1 — Calculer la dérivée seconde.**
Pour $f(x)=\tan x$, $f''(x)=\frac{2\sin x}{\cos^3 x}$.

**Étape 2 — Étudier en $\pi$.**
$f''(\pi)=\frac{2\sin\pi}{\cos^3\pi}=0$ et $f''$ change de signe en $\pi$. De plus $f(\pi)=\tan\pi=0$.

**Étape 3 — Conclure.**
La courbe de $\tan$ admet bien un point d'inflexion en $(\pi,0)$. La réponse est « oui ». On vérifie que $f''(\pi)=0$ et que $f''$ change de signe en $\pi$.

> **Conclusion.** La réponse est « oui ».`,
    r`**Étape 1 — Calculer $f''$.**
$f(x)=\sin x$, $f'(x)=\cos x$, $f''(x)=-\sin x$.

**Étape 2 — Chercher les points d'inflexion.**
$-\sin x$ s'annule et change de signe en $k\pi$, et $f(k\pi)=\sin(k\pi)=0$. Les points d'inflexion sont donc $(k\pi,0)$.

**Étape 3 — Identifier la proposition correcte.**
C'est la proposition A : « $f''(x)=-\sin x$ change de signe en $k\pi$, donc les points d'inflexion sont $(k\pi,0)$ ». La proposition B donne $f''=\sin x$, la proposition C affirme à tort que $f''$ ne change pas de signe, la proposition D donne $f''=-\cos x$. Seule A convient.

> **Conclusion.** La bonne réponse est la proposition A : « $f''(x)=-\sin x$ change de signe en $k\pi$, donc les points d'inflexion sont $(k\pi,0)$ ».`,
    r`**Étape 1 — Identifier les points d'inflexion.**
Les points d'inflexion de la courbe de $\tan$ sont $(k\pi,0)$, $k\in\mathbb{Z}$.

**Étape 2 — Compter sur $[-\pi,\pi]$.**
Pour $k=-1$, $k=0$ et $k=1$, on obtient $(-\pi,0)$, $(0,0)$ et $(\pi,0)$. Il y a donc $3$ points.

**Étape 3 — Vérifier.**
Les abscisses $-\pi$, $0$ et $\pi$ appartiennent bien à $[-\pi,\pi]$, et $(\tan x)''$ change de signe en chacune. Le nombre de points est $3$.

> **Conclusion.** La valeur est $\boxed{3}$.`,
    r`**Étape 1 — Calculer la dérivée.**
$(\tan x)'=\frac{1}{\cos^2 x}$.

**Étape 2 — Évaluer en $0$.**
La pente de la tangente en $x=0$ est $\tan'(0)=\frac{1}{\cos^2 0}=1$.

**Étape 3 — Vérifier.**
La tangente en $(0,0)$ a pour équation $y=x$, ce qui correspond à la formule $y=x-k\pi$ avec $k=0$. La pente vaut bien $1$. On peut aussi utiliser $\tan'(x)=1+\tan^2 x$ : en $0$, $\tan'(0)=1+0=1$.

> **Conclusion.** La valeur est $\boxed{1}$.`,
    r`**Étape 1 — Calculer la dérivée seconde.**
Pour $f(x)=\sin x$, $f''(x)=-\sin x$.

**Étape 2 — Étudier en $\frac{\pi}{2}$.**
$f''\left(\frac{\pi}{2}\right)=-\sin\frac{\pi}{2}=-1\ne0$.

**Étape 3 — Conclure.**
La dérivée seconde ne s'annule pas en $\frac{\pi}{2}$ : la courbe de $\sin$ n'admet pas de point d'inflexion en $(\frac{\pi}{2},1)$. La réponse est « non ». En $\frac{\pi}{2}$, $f''(\frac{\pi}{2})=-1$ : la courbe de $\sin$ est localement concave.

> **Conclusion.** La réponse est « non ».`,
    r`**Étape 1 — Vérifier A et B.**
$(\sin x)''=-\sin x$ s'annule et change de signe en $k\pi$, avec $\sin(k\pi)=0$ : la courbe de $\sin$ admet des points d'inflexion en $(k\pi,0)$, A est vraie. $(\cos x)''=-\cos x$ s'annule et change de signe en $\frac{\pi}{2}+k\pi$, avec $\cos(\frac{\pi}{2}+k\pi)=0$ : la courbe de $\cos$ admet des points d'inflexion en $(\frac{\pi}{2}+k\pi,0)$, B est vraie.

**Étape 2 — Vérifier C.**
La tangente à la courbe de $\tan$ en $(k\pi,0)$ a pour pente $\tan'(k\pi)=1$ et pour équation $y=x-k\pi$ : C est vraie.

**Étape 3 — Éliminer D.**
La proposition D est fausse : la courbe de $\tan$ admet des points d'inflexion en $(k\pi,0)$ pour tout $k\in\mathbb{Z}$.

> **Conclusion.** Les bonnes réponses sont les propositions A : « La courbe de $\sin$ admet des points d'inflexion en $(k\pi,0)$ », B : « La courbe de $\cos$ admet des points d'inflexion en $(\frac{\pi}{2}+k\pi,0)$ » et C : « La tangente à la courbe de $\tan$ en $(k\pi,0)$ a pour équation $y=x-k\pi$ ».`,
  ],
  "tle-derivation-convexite-p7-s5": [
    r`**Étape 1 — Rappeler l'inégalité classique.**
Pour tout $x\ge0$, $\sin x\le x$, avec égalité si et seulement si $x=0$.

**Étape 2 — Identifier la proposition correcte.**
C'est la proposition A : « $\sin x\le x$ ».

**Étape 3 — Éliminer les autres propositions.**
La proposition B est fausse : pour $x=\frac{\pi}{2}$, $\sin\frac{\pi}{2}=1<\frac{\pi}{2}$. La proposition C est fausse : l'inégalité correcte est $\cos x\ge1-\frac{x^2}{2}$. La proposition D est fausse : $\cos x\ge1+\frac{x^2}{2}$ est impossible pour $x\ne0$ car $\cos x\le1$. Seule A convient.

> **Conclusion.** La bonne réponse est la proposition A : « $\sin x\le x$ ».`,
    r`**Étape 1 — Identifier la valeur remarquable.**
Pour tout réel $x$, $\cos 0=1$.

**Étape 2 — Calculer.**
La valeur de $\cos 0$ est $1$.

**Étape 3 — Vérifier.**
On a bien $\cos 0=1$, ce qui correspond au maximum de la fonction $\cos$ en $0$. De plus $\sin 0=0$. La fonction $\cos$ est paire et atteint son maximum $1$ en $0$ ; sa dérivée s'y annule. La courbe de $\cos$ passe par le point $(0,1)$.

> **Conclusion.** La valeur est $\boxed{1}$.`,
    r`**Étape 1 — Rappeler l'inégalité classique.**
Pour tout réel $x$, $\cos x\ge1-\frac{x^2}{2}$, avec égalité si et seulement si $x=0$.

**Étape 2 — Identifier la proposition correcte.**
C'est la proposition B : « $\cos x\ge1-\frac{x^2}{2}$ ».

**Étape 3 — Éliminer les autres propositions.**
La proposition A est fausse : pour $x=\pi$, $\cos\pi=-1$ et $1-\frac{\pi^2}{2}<0$, donc $\cos\pi\ge1-\frac{\pi^2}{2}$. La proposition C est fausse : $1+\frac{x^2}{2}\ge1$ alors que $\cos x\le1$. La proposition D est fausse : pour $x=\pi$, $\cos\pi=-1<1$. Seule B convient.

> **Conclusion.** La bonne réponse est la proposition B : « $\cos x\ge1-\frac{x^2}{2}$ ».`,
    r`**Étape 1 — Vérifier A et B.**
Pour tout $x\ge0$, $\sin x\le x$ : A est vraie. Pour tout réel $x$, $\cos x\ge1-\frac{x^2}{2}$ : B est vraie.

**Étape 2 — Vérifier C.**
Pour tout $x\ge0$, $\sin x\ge x-\frac{x^3}{6}$ : C est vraie.

**Étape 3 — Éliminer D.**
La proposition D est fausse : pour $x=\frac{\pi}{2}$, $\sin\frac{\pi}{2}=1<\frac{\pi}{2}$, donc $\sin x\ge x$ est faux.

> **Conclusion.** Les bonnes réponses sont les propositions A : « $\sin x\le x$ », B : « $\cos x\ge1-\frac{x^2}{2}$ » et C : « $\sin x\ge x-\frac{x^3}{6}$ ».`,
    r`**Étape 1 — Identifier la valeur remarquable.**
Pour tout réel $x$, $\sin 0=0$.

**Étape 2 — Calculer.**
La valeur de $\sin 0$ est $0$.

**Étape 3 — Vérifier.**
On a bien $\sin 0=0$, ce qui correspond au point d'inflexion de la courbe de $\sin$ en $(0,0)$. De plus $\cos 0=1$. La fonction $\sin$ est impaire et sa courbe passe par l'origine ; sa dérivée en $0$ vaut $1$. La courbe de $\sin$ passe par le point $(0,0)$.

> **Conclusion.** La valeur est $\boxed{0}$.`,
    r`**Étape 1 — Rappeler les inégalités classiques.**
Pour $x\in[0,\frac{\pi}{2}[$, on a $\sin x\le x$ et $x\le\tan x$, donc $\sin x\le x\le\tan x$.

**Étape 2 — Identifier la proposition correcte.**
C'est la proposition C : « $\sin x\le x\le\tan x$ ».

**Étape 3 — Éliminer les autres propositions.**
La proposition A est fausse : pour $x=\frac{\pi}{4}$, $\tan\frac{\pi}{4}=1>\frac{\pi}{4}$. La proposition B est fausse : pour $x=\frac{\pi}{2}$, $\sin\frac{\pi}{2}=1<\frac{\pi}{2}$. La proposition D est fausse : pour $x=\frac{\pi}{4}$, $\tan\frac{\pi}{4}=1>\frac{\sqrt2}{2}=\sin\frac{\pi}{4}$. Seule C convient.

> **Conclusion.** La bonne réponse est la proposition C : « $\sin x\le x\le\tan x$ ».`,
    r`**Étape 1 — Vérifier A et B.**
Pour tout $x\ge0$, $\sin x\le x$ : A est vraie. Pour tout réel $x$, $\cos x\ge1-\frac{x^2}{2}$ : B est vraie.

**Étape 2 — Vérifier C.**
Pour tout $x\ge0$, $\sin x\ge x-\frac{x^3}{6}$ : C est vraie.

**Étape 3 — Éliminer D.**
La proposition D est fausse : pour $x=-\frac{\pi}{2}$, $\sin(-\frac{\pi}{2})=-1>-\frac{\pi}{2}$, donc $\sin x\le x$ est faux pour $x\le0$.

> **Conclusion.** Les bonnes réponses sont les propositions A : « Pour tout $x\ge0$, $\sin x\le x$ », B : « Pour tout réel $x$, $\cos x\ge1-\frac{x^2}{2}$ » et C : « Pour tout $x\ge0$, $\sin x\ge x-\frac{x^3}{6}$ ».`,
    r`**Étape 1 — Calculer l'expression en $0$.**
Pour $x=0$, $\sin 0=0$ et $\frac{0^3}{6}=0$.

**Étape 2 — Calculer la valeur.**
$\sin 0-0+\frac{0^3}{6}=0$.

**Étape 3 — Vérifier.**
On a bien $\sin 0=0$, donc l'expression vaut $0$. C'est cohérent avec l'égalité $\sin x=x-\frac{x^3}{6}$ en $x=0$. On peut aussi écrire $\sin 0-0+\frac{0^3}{6}=0-0+0=0$. L'égalité $\sin x=x-\frac{x^3}{6}$ est donc bien vérifiée en $x=0$.

> **Conclusion.** La valeur est $\boxed{0}$.`,
    r`**Étape 1 — Rappeler le domaine de validité.**
L'inégalité $\sin x\le x$ est vraie pour tout $x\ge0$.

**Étape 2 — Chercher un contre-exemple pour $x\le0$.**
Pour $x=-\frac{\pi}{2}$, $\sin x=-1$ et $x\approx-1.57$, donc $\sin x>x$.

**Étape 3 — Conclure.**
L'inégalité $\sin x\le x$ est fausse pour $x=-\frac{\pi}{2}$. La réponse est « non ». En revanche, sur $[0,+\infty[$, l'inégalité $\sin x\le x$ est vraie.

> **Conclusion.** La réponse est « non ».`,
    r`**Étape 1 — Identifier la valeur remarquable.**
Pour tout réel $x$ où $\tan$ est définie, $\tan 0=0$.

**Étape 2 — Calculer.**
La valeur de $\tan 0$ est $0$.

**Étape 3 — Vérifier.**
On a bien $\tan 0=\frac{\sin 0}{\cos 0}=\frac{0}{1}=0$. C'est cohérent avec le point d'inflexion de la courbe de $\tan$ en $(0,0)$. La fonction $\tan$ est impaire et sa courbe passe par l'origine ; sa dérivée en $0$ vaut $1$.

> **Conclusion.** La valeur est $\boxed{0}$.`,
    r`**Étape 1 — Identifier la valeur remarquable.**
Pour $x=\frac{\pi}{2}$, $\sin\frac{\pi}{2}=1$.

**Étape 2 — Calculer.**
La valeur de $\sin\frac{\pi}{2}$ est $1$.

**Étape 3 — Vérifier.**
On a bien $\sin\frac{\pi}{2}=1$, maximum de la fonction $\sin$. De plus $\cos\frac{\pi}{2}=0$. La fonction $\sin$ atteint son maximum $1$ en $\frac{\pi}{2}$ ; sa dérivée s'y annule. La courbe de $\sin$ passe par le point $(\frac{\pi}{2},1)$.

> **Conclusion.** La valeur est $\boxed{1}$.`,
    r`**Étape 1 — Rappeler l'inégalité.**
Pour tout $x\ge0$, $\sin x\le x$, avec égalité si et seulement si $x=0$.

**Étape 2 — Identifier la proposition correcte.**
L'égalité $\sin x=x$ a donc lieu si et seulement si $x=0$. C'est la proposition D : « $x=0$ ».

**Étape 3 — Éliminer les autres propositions.**
La proposition A est fausse : $\sin\pi=0\ne\pi$. La proposition B est fausse : $\sin\frac{\pi}{2}=1\ne\frac{\pi}{2}$. La proposition C est fausse : $\sin 1<1$. Seule D convient.

> **Conclusion.** La bonne réponse est la proposition D : « $x=0$ ».`,
    r`**Étape 1 — Vérifier A et B.**
Pour $x\in[0,\frac{\pi}{2}[$, $\sin x\le x\le\tan x$ : A est vraie. En divisant par $x>0$, on obtient $\cos x\le\frac{\sin x}{x}\le1$ : B est vraie.

**Étape 2 — Vérifier C.**
Pour tout $x\ge0$, $\sin x\le x$ : C est vraie.

**Étape 3 — Éliminer D.**
La proposition D est fausse : l'inégalité correcte est $\cos x\ge1-\frac{x^2}{2}$, et non $\cos x\le1-\frac{x^2}{2}$.

> **Conclusion.** Les bonnes réponses sont les propositions A : « Pour $x\in[0,\frac{\pi}{2}[$, $\sin x\le x\le\tan x$ », B : « Pour $x\in]0,\frac{\pi}{2}[$, $\cos x\le\frac{\sin x}{x}\le1$ » et C : « Pour tout $x\ge0$, $\sin x\le x$ ».`,
    r`**Étape 1 — Rappeler l'inégalité classique.**
Pour tout réel $x$, $\cos x\ge1-\frac{x^2}{2}$, avec égalité si et seulement si $x=0$.

**Étape 2 — Justifier brièvement.**
En posant $g(x)=\cos x-1+\frac{x^2}{2}$, $g$ est paire et $g'(x)=x-\sin x\ge0$ sur $[0,+\infty[$, donc $g(x)\ge g(0)=0$.

**Étape 3 — Conclure.**
L'inégalité est vraie pour tout réel $x$. La réponse est « oui ».

> **Conclusion.** La réponse est « oui ».`,
    r`**Étape 1 — Rappeler l'inégalité classique.**
Pour tout $x\ge0$, $\sin x\ge x-\frac{x^3}{6}$, avec égalité si et seulement si $x=0$.

**Étape 2 — Justifier brièvement.**
En posant $h(x)=\sin x-x+\frac{x^3}{6}$, on a $h'(x)=\cos x-1+\frac{x^2}{2}\ge0$, donc $h$ est croissante et $h(x)\ge h(0)=0$.

**Étape 3 — Conclure.**
L'inégalité est vraie pour tout $x\ge0$. La réponse est « oui ».

> **Conclusion.** La réponse est « oui ».`,
    r`**Étape 1 — Dériver $f$.**
$f(x)=x-\sin x$, donc $f'(x)=1-\cos x$.

**Étape 2 — Étudier le signe.**
Pour tout réel $x$, $\cos x\le1$, donc $f'(x)=1-\cos x\ge0$. Ainsi $f$ est croissante sur $[0,\pi]$. Comme $f(0)=0$, on a $f(x)\ge0$, soit $x-\sin x\ge0$ sur $[0,\pi]$.

**Étape 3 — Identifier la proposition correcte.**
C'est la proposition A : « $f'(x)=1-\cos x\ge0$ et $f(0)=0$, donc $x-\sin x\ge0$ sur $[0,\pi]$ ». La proposition B donne $f'=1+\cos x$, la proposition C donne $f'\le0$, la proposition D donne $f'=\sin x-1\le0$. Seule A convient.

> **Conclusion.** La bonne réponse est la proposition A : « $f'(x)=1-\cos x\ge0$ et $f(0)=0$, donc $x-\sin x\ge0$ sur $[0,\pi]$ ».`,
    r`**Étape 1 — Identifier la valeur remarquable.**
Pour $x=\pi$, $\cos\pi=-1$.

**Étape 2 — Calculer.**
La valeur de $\cos\pi$ est $-1$.

**Étape 3 — Vérifier.**
On a bien $\cos\pi=-1$, minimum de la fonction $\cos$. De plus $\sin\pi=0$. La fonction $\cos$ atteint son minimum $-1$ en $\pi$ ; sa dérivée s'y annule. On peut aussi écrire $\cos\pi=\cos(\pi-0)=-\cos 0=-1$. La courbe de $\cos$ passe par le point $(\pi,-1)$.

> **Conclusion.** La valeur est $\boxed{-1}$.`,
    r`**Étape 1 — Identifier la valeur remarquable.**
Pour $x=\frac{\pi}{6}$, $\sin\frac{\pi}{6}=\frac12$.

**Étape 2 — Calculer.**
La valeur de $\sin\frac{\pi}{6}$ est $0.5$.

**Étape 3 — Vérifier.**
On a bien $\sin\frac{\pi}{6}=\frac12=0.5$. De plus $\cos\frac{\pi}{6}=\frac{\sqrt3}{2}$. On peut aussi écrire $\sin\frac{\pi}{6}=\cos\frac{\pi}{3}=\frac12$. La valeur $\frac12$ est une valeur remarquable du sinus.

> **Conclusion.** La valeur est $\boxed{0.5}$.`,
    r`**Étape 1 — Calculer les deux membres.**
Pour $x=-\frac{\pi}{2}$, $\sin x=-1$ et $x=-\frac{\pi}{2}\approx-1.57$.

**Étape 2 — Comparer.**
On a $-1>-1.57$, donc $\sin x>x$.

**Étape 3 — Conclure.**
L'inégalité $\sin x\le x$ est fausse en $x=-\frac{\pi}{2}$. La réponse est « non ». En revanche, pour $x\ge0$, l'inégalité $\sin x\le x$ est vraie. Le contre-exemple $x=-\frac{\pi}{2}$ montre que le domaine de validité est $[0,+\infty[$.

> **Conclusion.** La réponse est « non ».`,
    r`**Étape 1 — Vérifier A et B.**
Pour tout $x\ge0$, $\sin x\le x$, avec égalité si et seulement si $x=0$ : A est vraie. Pour tout réel $x$, $\cos x\ge1-\frac{x^2}{2}$, avec égalité si et seulement si $x=0$ : B est vraie.

**Étape 2 — Vérifier C.**
Pour tout $x\in[0,\frac{\pi}{2}[$, $\sin x\le x\le\tan x$ : C est vraie.

**Étape 3 — Éliminer D.**
La proposition D est fausse : pour $x=-\frac{\pi}{2}$, $\sin(-\frac{\pi}{2})=-1>-\frac{\pi}{2}$, donc $\sin x\le x$ est faux pour $x\le0$.

> **Conclusion.** Les bonnes réponses sont les propositions A : « Pour tout $x\ge0$, $\sin x\le x$, avec égalité si et seulement si $x=0$ », B : « Pour tout réel $x$, $\cos x\ge1-\frac{x^2}{2}$, avec égalité si et seulement si $x=0$ » et C : « Pour tout $x\in[0,\frac{\pi}{2}[$, $\sin x\le x\le\tan x$ ».`,
  ],
  "1re-trigonometrie-p4-s0": [
    r`**Étape 1 — Rappeler le théorème pour le cosinus.**
Si $\alpha$ est un réel tel que $\cos\alpha=a$, alors
$$\cos x=a \iff x=\alpha+2k\pi \quad\text{ou}\quad x=-\alpha+2k\pi, \qquad k\in\mathbb{Z}.$$

**Étape 2 — Appliquer avec $\alpha=\frac{\pi}{3}$.**
Comme $\cos\frac{\pi}{3}=\frac{1}{2}$, les solutions sont
$$x=\frac{\pi}{3}+2k\pi \quad\text{ou}\quad x=-\frac{\pi}{3}+2k\pi, \qquad k\in\mathbb{Z}.$$

**Étape 3 — Éliminer les autres propositions.**
B utilise $k\pi$ au lieu de $2k\pi$ : la période de $\cos$ est $2\pi$, donc B est fausse. C utilise la forme $\pi-\alpha$, propre au sinus : C est fausse. D oublie la famille $-\alpha+2k\pi$ : D est fausse.

> **Conclusion.** La bonne réponse est la proposition A : « $x=\frac{\pi}{3}+2k\pi$ ou $x=-\frac{\pi}{3}+2k\pi$, $k\in\mathbb{Z}$ ».`,
    r`**Étape 1 — Écrire les solutions générales.**
Pour $\cos x=\frac{1}{2}=\cos\frac{\pi}{3}$, le théorème donne
$$x=\frac{\pi}{3}+2k\pi \quad\text{ou}\quad x=-\frac{\pi}{3}+2k\pi, \qquad k\in\mathbb{Z}.$$

**Étape 2 — Chercher les solutions dans $[0\,;2\pi]$.**
Dans la première famille : pour $k=0$, $x=\frac{\pi}{3}$ convient ; pour $k=1$, $x=\frac{7\pi}{3}>2\pi$. Dans la seconde famille : pour $k=1$, $x=-\frac{\pi}{3}+2\pi=\frac{5\pi}{3}$ convient.

**Étape 3 — Compter.**
Les seules solutions dans $[0\,;2\pi]$ sont $\frac{\pi}{3}$ et $\frac{5\pi}{3}$. Il y en a donc $2$, ce qui correspond aux deux points d'abscisse $\frac{1}{2}$ sur le cercle.

> **Conclusion.** L'équation possède $\boxed{2}$ solutions dans $[0\,;2\pi]$.`,
    r`**Étape 1 — Rappeler l'encadrement du sinus.**
Pour tout réel $x$, on a $-1\le\sin x\le 1$. Le sinus d'un réel ne peut donc jamais être égal à $-\frac{3}{2}$.

**Étape 2 — Conclure sur l'équation.**
Ici $-\frac{3}{2}=-1{,}5<-1$ : la valeur est en dehors de l'intervalle $[-1\,;1]$. L'équation $\sin x=-\frac{3}{2}$ n'admet donc aucune solution réelle.

**Étape 3 — Vérifier la condition d'existence.**
Le théorème des équations de référence ne s'applique que pour $b\in[-1\,;1]$. Comme $-\frac{3}{2}\notin[-1\,;1]$, il n'y a rien à résoudre.

> **Conclusion.** L'équation n'admet aucune solution : la réponse est « non ».`,
    r`**Étape 1 — Énoncer la condition d'existence.**
Les équations $\cos x=a$ et $\sin x=b$ possèdent des solutions si et seulement si $a\in[-1\,;1]$ et $b\in[-1\,;1]$, car le cosinus et le sinus prennent toutes les valeurs de cet intervalle.

**Étape 2 — Tester chaque équation.**
Pour A, $\frac{\sqrt{2}}{2}\approx 0{,}71\in[-1\,;1]$ : il y a des solutions. Pour B, $1{,}2>1$ : aucune solution. Pour C, $-1\in[-1\,;1]$, et $\cos\pi=-1$ : il y a des solutions. Pour D, $-\frac{3}{4}=-0{,}75\in[-1\,;1]$ : il y a des solutions.

**Étape 3 — Conclure.**
Les équations qui possèdent au moins une solution sont A, C et D.

> **Conclusion.** Les bonnes réponses sont les propositions A : « $\cos x=\frac{\sqrt{2}}{2}$ », C : « $\cos x=-1$ » et D : « $\sin x=-\frac{3}{4}$ ».`,
    r`**Étape 1 — Rappeler le théorème pour le sinus.**
Si $\sin\beta=b$, alors
$$\sin x=b \iff x=\beta+2k\pi \quad\text{ou}\quad x=\pi-\beta+2k\pi, \qquad k\in\mathbb{Z}.$$

**Étape 2 — Justifier la seconde famille.**
Les deux points du cercle d'ordonnée $b$ sont symétriques par rapport à l'axe des ordonnées. Si l'un correspond à $\beta$, l'autre correspond à $\pi-\beta$, car $\sin(\pi-\beta)=\sin\beta$. Les solutions sont donc $\beta+2k\pi$ et $\pi-\beta+2k\pi$.

**Étape 3 — Éliminer les autres propositions.**
A est la forme valable pour le cosinus, pas pour le sinus. C remplace $2k\pi$ par $k\pi$, ce qui est faux car la période du sinus est $2\pi$. D omet la deuxième famille. La bonne réponse est B.

> **Conclusion.** La bonne réponse est la proposition B : « $x=\beta+2k\pi$ ou $x=\pi-\beta+2k\pi$, $k\in\mathbb{Z}$ ».`,
    r`**Étape 1 — Repérer une solution particulière.**
On sait que $\sin\frac{\pi}{3}=\frac{\sqrt{3}}{2}$. On peut donc prendre $\beta=\frac{\pi}{3}$ dans le théorème.

**Étape 2 — Écrire les deux familles.**
Les solutions sont $x=\frac{\pi}{3}+2k\pi$ et $x=\pi-\frac{\pi}{3}+2k\pi=\frac{2\pi}{3}+2k\pi$, avec $k\in\mathbb{Z}$.

**Étape 3 — Sélectionner celles de $[0\,;\pi]$.**
Pour $k=0$, on obtient $\frac{\pi}{3}$ et $\frac{2\pi}{3}$, qui appartiennent bien à $[0\,;\pi]$. Pour $k=1$, les valeurs dépassent $2\pi$ ; pour $k\le -1$, elles sont négatives. Il y a donc $2$ solutions.

> **Conclusion.** L'équation possède $\boxed{2}$ solutions dans $[0\,;\pi]$.`,
    r`**Étape 1 — Écrire les solutions générales.**
Comme $\sin\frac{\pi}{6}=\frac{1}{2}$, le théorème donne
$$x=\frac{\pi}{6}+2k\pi \quad\text{ou}\quad x=\pi-\frac{\pi}{6}+2k\pi=\frac{5\pi}{6}+2k\pi, \qquad k\in\mathbb{Z}.$$

**Étape 2 — Restreindre à $[0\,;\frac{\pi}{2}]$.**
Pour $k=0$, la première famille donne $x=\frac{\pi}{6}$, qui appartient à $[0\,;\frac{\pi}{2}]$. La seconde donne $x=\frac{5\pi}{6}$, qui est supérieur à $\frac{\pi}{2}$ et ne convient pas.

**Étape 3 — Vérifier qu'aucun autre $k$ ne convient.**
Pour $k=1$, les solutions dépassent $2\pi$ ; pour $k=-1$, elles sont négatives. Il n'y a donc qu'une seule solution dans l'intervalle demandé.

> **Conclusion.** L'équation possède $\boxed{1}$ solution dans $[0\,;\frac{\pi}{2}]$.`,
    r`**Étape 1 — Calculer le cosinus de $\frac{\pi}{6}$.**
$\frac{\pi}{6}$ est un angle remarquable du premier quadrant : $\cos\frac{\pi}{6}=\frac{\sqrt{3}}{2}$.

**Étape 2 — Confronter à l'équation.**
L'équation est $\cos x=\frac{\sqrt{3}}{2}$. En remplaçant $x$ par $\frac{\pi}{6}$, le membre de gauche vaut $\frac{\sqrt{3}}{2}$, qui est égal au membre de droite. L'égalité est donc vérifiée.

**Étape 3 — Conclure.**
Le réel $\frac{\pi}{6}$ est bien une solution de l'équation.

> **Conclusion.** L'équation admet $x=\frac{\pi}{6}$ pour solution : la réponse est « oui ».`,
    r`**Étape 1 — Justifier A et B.**
L'équation $\cos x=a$ signifie que le point $M(x)$ du cercle a pour abscisse $a$. La droite verticale d'équation $X=a$ coupe le cercle en deux points qui ont la même abscisse et des ordonnées opposées : ils sont symétriques par rapport à l'axe des abscisses. A est vraie. Le théorème donne alors les solutions $x=\alpha+2k\pi$ ou $x=-\alpha+2k\pi$ : B est vraie.

**Étape 2 — Réfuter C.**
La symétrie par rapport à l'axe des ordonnées concerne les points de même ordonnée, donc l'équation $\sin x=b$, et non $\cos x=a$. C est fausse.

**Étape 3 — Justifier D et conclure.**
Pour $a=-1$, qui appartient à $[-1\,;1]$, l'équation $\cos x=-1$ admet $x=\pi$ comme solution : D est vraie. Les affirmations correctes sont A, B et D.

> **Conclusion.** Les bonnes réponses sont les propositions A : « La droite d'équation $X=a$ coupe le cercle trigonométrique en deux points symétriques par rapport à l'axe des abscisses. », B : « Si $\cos\alpha=a$, les solutions sont $x=\alpha+2k\pi$ ou $x=-\alpha+2k\pi$, $k\in\mathbb{Z}$. » et D : « L'équation $\cos x=-1$ possède des solutions réelles. ».`,
    r`**Étape 1 — Interpréter l'équation $\sin x=b$.**
L'équation $\sin x=b$ signifie que le point $M(x)$ du cercle trigonométrique a pour ordonnée $b$. Les points du cercle d'ordonnée $b$ sont les intersections du cercle avec la droite horizontale d'équation $Y=b$.

**Étape 2 — Identifier l'axe de symétrie.**
Deux points de même ordonnée sont symétriques par rapport à l'axe des ordonnées. C'est d'ailleurs ce qui échange $\beta$ et $\pi-\beta$ dans le théorème du sinus.

**Étape 3 — Éliminer les autres propositions.**
L'axe des abscisses correspond à la symétrie des points de même abscisse, donc à $\cos x=a$ : A est fausse. La droite d'équation $y=x$ et l'origine du repère ne sont pas les axes de symétrie de ces deux points : B et D sont fausses.

> **Conclusion.** La bonne réponse est la proposition C : « l'axe des ordonnées ».`,
    r`**Étape 1 — Écrire les solutions générales.**
Comme $\sin\frac{\pi}{6}=\frac{1}{2}$, les solutions sont
$$x=\frac{\pi}{6}+2k\pi \quad\text{ou}\quad x=\frac{5\pi}{6}+2k\pi, \qquad k\in\mathbb{Z}.$$

**Étape 2 — Chercher les solutions dans $[0\,;3\pi]$.**
Première famille : $k=0$ donne $\frac{\pi}{6}$ et $k=1$ donne $\frac{13\pi}{6}\approx 2{,}17\pi$ ; pour $k=2$, $\frac{25\pi}{6}>3\pi$. Deuxième famille : $k=0$ donne $\frac{5\pi}{6}$ et $k=1$ donne $\frac{17\pi}{6}\approx 2{,}83\pi$ ; pour $k=2$, $\frac{29\pi}{6}>3\pi$.

**Étape 3 — Compter.**
Les solutions sont $\frac{\pi}{6}$, $\frac{5\pi}{6}$, $\frac{13\pi}{6}$ et $\frac{17\pi}{6}$, soit $4$ solutions.

> **Conclusion.** L'équation possède $\boxed{4}$ solutions dans $[0\,;3\pi]$.`,
    r`**Étape 1 — Reconnaître une valeur remarquable.**
On a $\cos\frac{\pi}{4}=\frac{\sqrt{2}}{2}$. L'équation s'écrit donc $\cos x=\cos\frac{\pi}{4}$.

**Étape 2 — Appliquer le théorème du cosinus.**
Avec $\alpha=\frac{\pi}{4}$, les solutions sont
$$x=\frac{\pi}{4}+2k\pi \quad\text{ou}\quad x=-\frac{\pi}{4}+2k\pi, \qquad k\in\mathbb{Z}.$$

**Étape 3 — Éliminer les autres propositions.**
A utilise la forme $\beta$ et $\pi-\beta$ : c'est celle du sinus, car $\cos\frac{3\pi}{4}=-\frac{\sqrt{2}}{2}$ et non $\frac{\sqrt{2}}{2}$. B et C remplacent $2k\pi$ par $k\pi$, ce qui est faux puisque la période du cosinus est $2\pi$. La proposition D est correcte.

> **Conclusion.** La bonne réponse est la proposition D : « $x=\frac{\pi}{4}+2k\pi$ ou $x=-\frac{\pi}{4}+2k\pi$, $k\in\mathbb{Z}$ ».`,
    r`**Étape 1 — Utiliser le théorème du sinus.**
On sait que $\sin\frac{\pi}{4}=\frac{\sqrt{2}}{2}$. Avec $\beta=\frac{\pi}{4}$, les solutions sont
$$x=\frac{\pi}{4}+2k\pi \quad\text{ou}\quad x=\pi-\frac{\pi}{4}+2k\pi=\frac{3\pi}{4}+2k\pi, \qquad k\in\mathbb{Z}.$$

**Étape 2 — Restreindre à $[0\,;2\pi]$.**
Pour $k=0$, on obtient $\frac{\pi}{4}$ et $\frac{3\pi}{4}$. Pour $k=1$, les valeurs dépassent $2\pi$ ; pour $k=-1$, elles sont négatives. Les deux seules solutions dans $[0\,;2\pi]$ sont donc $\frac{\pi}{4}$ et $\frac{3\pi}{4}$.

**Étape 3 — Lire $k$.**
La seconde solution s'écrit $\frac{3\pi}{4}$, donc $k=3$.

> **Conclusion.** La valeur demandée est $\boxed{3}$.`,
    r`**Étape 1 — Rappeler les deux solutions.**
Pour $\sin x=\frac{\sqrt{2}}{2}$ sur $[0\,;2\pi]$, le théorème du sinus avec $\beta=\frac{\pi}{4}$ donne les solutions $x=\frac{\pi}{4}$ et $x=\pi-\frac{\pi}{4}=\frac{3\pi}{4}$.

**Étape 2 — Additionner.**
Leur somme vaut
$$\frac{\pi}{4}+\frac{3\pi}{4}=\frac{4\pi}{4}=\pi.$$

**Étape 3 — Vérifier.**
La seconde solution s'écrit bien $\pi-\beta$, et la somme $\beta+(\pi-\beta)=\pi$ est générale pour les deux solutions d'une équation $\sin x=b$ dans $[0\,;2\pi]$ quand $\beta\in[0\,;\frac{\pi}{2}]$.

> **Conclusion.** La somme des deux solutions est égale à $\pi$ : la réponse est « oui ».`,
    r`**Étape 1 — Justifier A et B.**
Comme $\sin\frac{\pi}{6}=\frac{1}{2}$, la famille $x=\frac{\pi}{6}+2k\pi$ donne des solutions : A est correcte. La seconde famille du théorème est $x=\pi-\frac{\pi}{6}+2k\pi=\frac{5\pi}{6}+2k\pi$ : B est correcte.

**Étape 2 — Réfuter C et D.**
Pour $x=-\frac{\pi}{6}+2k\pi$, on obtient $\sin\left(-\frac{\pi}{6}\right)=-\frac{1}{2}$, et non $\frac{1}{2}$ : C est fausse. Pour $x=\frac{\pi}{6}+k\pi$ avec $k=1$, $x=\frac{7\pi}{6}$ et $\sin\frac{7\pi}{6}=-\frac{1}{2}$ : la période est $2\pi$ et non $\pi$, donc D est fausse.

**Étape 3 — Conclure.**
Les bonnes familles de solutions sont A et B.

> **Conclusion.** Les bonnes réponses sont les propositions A : « $x=\frac{\pi}{6}+2k\pi$ » et B : « $x=\frac{5\pi}{6}+2k\pi$ ».`,
    r`**Étape 1 — Écrire les solutions générales.**
Comme $\cos\frac{\pi}{6}=\frac{\sqrt{3}}{2}$, le théorème donne
$$x=\frac{\pi}{6}+2k\pi \quad\text{ou}\quad x=-\frac{\pi}{6}+2k\pi, \qquad k\in\mathbb{Z}.$$

**Étape 2 — Chercher les solutions dans $[0\,;4\pi]$.**
Première famille : $k=0$ donne $\frac{\pi}{6}$ et $k=1$ donne $\frac{13\pi}{6}$ ; pour $k=2$, $\frac{25\pi}{6}>4\pi$. Seconde famille : $k=1$ donne $\frac{11\pi}{6}$ et $k=2$ donne $\frac{23\pi}{6}$ ; pour $k=3$, $\frac{35\pi}{6}>4\pi$.

**Étape 3 — Compter.**
Les solutions sont $\frac{\pi}{6}$, $\frac{11\pi}{6}$, $\frac{13\pi}{6}$ et $\frac{23\pi}{6}$, soit $4$ solutions, deux par période de longueur $2\pi$.

> **Conclusion.** L'équation possède $\boxed{4}$ solutions dans $[0\,;4\pi]$.`,
    r`**Étape 1 — Repérer une solution particulière.**
On a $\sin\left(-\frac{\pi}{6}\right)=-\frac{1}{2}$. On peut donc prendre $\beta=-\frac{\pi}{6}$ dans le théorème du sinus.

**Étape 2 — Écrire les deux familles.**
Les solutions sont
$$x=-\frac{\pi}{6}+2k\pi \quad\text{ou}\quad x=\pi-\left(-\frac{\pi}{6}\right)+2k\pi=\frac{7\pi}{6}+2k\pi, \qquad k\in\mathbb{Z}.$$

**Étape 3 — Chercher la plus petite solution positive.**
Dans la seconde famille, $k=0$ donne $x=\frac{7\pi}{6}>0$. Dans la première famille, il faut $k=1$, ce qui donne $x=\frac{11\pi}{6}$. Comme $\frac{7\pi}{6}<\frac{11\pi}{6}$, la plus petite solution positive est $\frac{7\pi}{6}$, donc $k=7$.

> **Conclusion.** La valeur demandée est $\boxed{7}$.`,
    r`**Étape 1 — Interpréter l'équation.**
Chercher les points du cercle d'abscisse $-\frac{\sqrt{3}}{2}$ revient à résoudre $\cos x=-\frac{\sqrt{3}}{2}$. Ces points sont les intersections du cercle avec la droite verticale d'équation $X=-\frac{\sqrt{3}}{2}$.

**Étape 2 — Identifier l'axe de symétrie.**
Deux points de même abscisse ont des ordonnées opposées : ils sont symétriques par rapport à l'axe des abscisses. Les solutions associées sont de la forme $\alpha+2k\pi$ et $-\alpha+2k\pi$, par exemple $\frac{5\pi}{6}$ et $\frac{7\pi}{6}$.

**Étape 3 — Conclure.**
L'axe de symétrie est donc l'axe des abscisses.

> **Conclusion.** Les deux points sont symétriques par rapport à l'axe des « abscisses ».`,
    r`**Étape 1 — Justifier A et B.**
L'équation $\sin x=b$ signifie que le point $M(x)$ a pour ordonnée $b$. Les points du cercle d'ordonnée $b$ sont symétriques par rapport à l'axe des ordonnées : A est vraie. Le théorème du sinus donne alors $x=\beta+2k\pi$ ou $x=\pi-\beta+2k\pi$ : B est vraie.

**Étape 2 — Réfuter C.**
Pour $b=2$, on a $b>1$ : l'équation $\sin x=2$ n'a aucune solution, car $\sin x\le 1$ pour tout réel $x$. C est fausse.

**Étape 3 — Justifier D et conclure.**
Si $\sin\beta=b$, alors $\sin(\pi-\beta)=\sin\beta=b$ : le réel $\pi-\beta$ est aussi solution. D est vraie. Les affirmations correctes sont A, B et D.

> **Conclusion.** Les bonnes réponses sont les propositions A : « Les points du cercle d'ordonnée $b$ sont symétriques par rapport à l'axe des ordonnées. », B : « Les solutions sont $x=\beta+2k\pi$ ou $x=\pi-\beta+2k\pi$, $k\in\mathbb{Z}$. » et D : « Si $\beta$ est solution, alors $\pi-\beta$ est aussi solution. ».`,
    r`**Étape 1 — Écrire les solutions générales.**
Comme $\sin\frac{\pi}{4}=\frac{\sqrt{2}}{2}$, les solutions sont
$$x=\frac{\pi}{4}+2k\pi \quad\text{ou}\quad x=\pi-\frac{\pi}{4}+2k\pi=\frac{3\pi}{4}+2k\pi, \qquad k\in\mathbb{Z}.$$

**Étape 2 — Chercher les solutions dans $[0\,;5\pi]$.**
Première famille : $k=0$ donne $\frac{\pi}{4}$, $k=1$ donne $\frac{9\pi}{4}$, $k=2$ donne $\frac{17\pi}{4}\approx 4{,}25\pi$ ; pour $k=3$, $\frac{25\pi}{4}>5\pi$. Seconde famille : $k=0$ donne $\frac{3\pi}{4}$, $k=1$ donne $\frac{11\pi}{4}$, $k=2$ donne $\frac{19\pi}{4}\approx 4{,}75\pi$ ; pour $k=3$, $\frac{27\pi}{4}>5\pi$.

**Étape 3 — Compter.**
On obtient trois solutions par famille, soit $6$ solutions au total.

> **Conclusion.** L'équation possède $\boxed{6}$ solutions dans $[0\,;5\pi]$.`,
  ],
  "1re-trigonometrie-p4-s1": [
    r`**Étape 1 — Lire l'équation sur le cercle.**
L'équation $\sin x=0$ signifie que le point $M(x)$ du cercle trigonométrique a pour ordonnée $0$. Les deux points du cercle vérifiant cette condition sont $(1\,;0)$ et $(-1\,;0)$.

**Étape 2 — Associer les angles.**
Le point $(1\,;0)$ correspond aux angles $0+2k\pi=2k\pi$, et le point $(-1\,;0)$ aux angles $\pi+2k\pi$. En réunissant les deux familles, on obtient tous les multiples entiers de $\pi$, c'est-à-dire $x=k\pi$ avec $k\in\mathbb{Z}$.

**Étape 3 — Éliminer les autres propositions.**
B ne donne que les angles pairs, donc oublie $x=\pi$. C correspond aux points $(0\,;1)$ et $(0\,;-1)$, où le sinus vaut $\pm 1$ et non $0$. D ne donne que l'angle $\pi$ et ses tours complets. La bonne réponse est A.

> **Conclusion.** La bonne réponse est la proposition A : « $x=k\pi$, $k\in\mathbb{Z}$ ».`,
    r`**Étape 1 — Appliquer le cas particulier $\sin x=1$.**
Pour tout réel $x$, on a l'équivalence $\sin x=1 \iff x=\frac{\pi}{2}+2k\pi$, avec $k\in\mathbb{Z}$. En effet, le seul point du cercle d'ordonnée $1$ est $(0\,;1)$, associé aux angles $\frac{\pi}{2}+2k\pi$.

**Étape 2 — Restreindre à $[0\,;2\pi]$.**
Pour $k=0$, on obtient $x=\frac{\pi}{2}$, qui appartient à $[0\,;2\pi]$. Pour $k=1$, $x=\frac{5\pi}{2}>2\pi$ ; pour $k=-1$, $x=-\frac{3\pi}{2}<0$. Aucun autre entier $k$ ne convient.

**Étape 3 — Compter.**
Il y a donc une seule solution dans $[0\,;2\pi]$, et non deux, car la période est $2\pi$ et l'équation n'est pas symétrique comme $\sin x=\frac{1}{2}$.

> **Conclusion.** L'équation possède $\boxed{1}$ solution dans $[0\,;2\pi]$.`,
    r`**Étape 1 — Rappeler le cas particulier $\cos x=0$.**
L'équation $\cos x=0$ signifie que le point du cercle a pour abscisse $0$. Les points correspondants sont $(0\,;1)$ et $(0\,;-1)$, d'angles $\frac{\pi}{2}+2k\pi$ et $-\frac{\pi}{2}+2k\pi$. La réunion de ces deux familles s'écrit $x=\frac{\pi}{2}+k\pi$.

**Étape 2 — Prendre $k=0$.**
En remplaçant $k$ par $0$ dans $x=\frac{\pi}{2}+k\pi$, on obtient $x=\frac{\pi}{2}$.

**Étape 3 — Vérifier.**
On a bien $\cos\frac{\pi}{2}=0$ : le point associé est $(0\,;1)$. La solution demandée est donc $\frac{\pi}{2}$, à écrire « pi/2 ».

> **Conclusion.** Pour $k=0$, la solution obtenue est « pi/2 ».`,
    r`**Étape 1 — Justifier A et B.**
$\cos x=1$ signifie que le point du cercle a pour abscisse $1$ : seul le point $(1\,;0)$ convient, d'où $x=2k\pi$ : A est vraie. De même, $\cos x=-1$ correspond au seul point $(-1\,;0)$, d'où $x=\pi+2k\pi$ : B est vraie.

**Étape 2 — Réfuter C.**
$\sin x=1$ correspond au seul point $(0\,;1)$, donc $x=\frac{\pi}{2}+2k\pi$. L'écriture $\frac{\pi}{2}+k\pi$ est fausse : pour $k=1$, elle donne $\frac{3\pi}{2}$ et $\sin\frac{3\pi}{2}=-1$. C est fausse.

**Étape 3 — Justifier D et conclure.**
$\sin x=0$ correspond aux points $(1\,;0)$ et $(-1\,;0)$, soit $x=k\pi$ : D est vraie. Les affirmations correctes sont A, B et D.

> **Conclusion.** Les bonnes réponses sont les propositions A : « $\cos x=1 \iff x=2k\pi$, $k\in\mathbb{Z}$ », B : « $\cos x=-1 \iff x=\pi+2k\pi$, $k\in\mathbb{Z}$ » et D : « $\sin x=0 \iff x=k\pi$, $k\in\mathbb{Z}$ ».`,
    r`**Étape 1 — Interpréter $\cos x=0$ sur le cercle.**
L'équation $\cos x=0$ signifie que le point $M(x)$ a pour abscisse $0$. Les deux points du cercle sont $(0\,;1)$, d'angle $\frac{\pi}{2}$, et $(0\,;-1)$, d'angle $-\frac{\pi}{2}$.

**Étape 2 — Réunir les deux familles.**
Les solutions sont $x=\frac{\pi}{2}+2k\pi$ ou $x=-\frac{\pi}{2}+2k\pi$. Les angles pairs de la forme $\frac{\pi}{2}+2m\pi$ et les angles impairs de la forme $\frac{\pi}{2}+(2m+1)\pi=\frac{3\pi}{2}+2m\pi$ se regroupent en $x=\frac{\pi}{2}+k\pi$, $k\in\mathbb{Z}$.

**Étape 3 — Éliminer les autres propositions.**
A oublie la moitié des solutions : elle ne donne que $(0\,;1)$. B correspond à $\sin x=0$. C ne donne que le point $(0\,;-1)$. La proposition D est correcte.

> **Conclusion.** La bonne réponse est la proposition D : « $x=\frac{\pi}{2}+k\pi$, $k\in\mathbb{Z}$ ».`,
    r`**Étape 1 — Isoler le sinus.**
L'équation $2\sin x-1=0$ équivaut à $2\sin x=1$, puis à $\sin x=\frac{1}{2}$. On reconnaît la valeur remarquable $\sin\frac{\pi}{6}=\frac{1}{2}$.

**Étape 2 — Écrire les solutions générales.**
Le théorème du sinus donne
$$x=\frac{\pi}{6}+2k\pi \quad\text{ou}\quad x=\pi-\frac{\pi}{6}+2k\pi=\frac{5\pi}{6}+2k\pi, \qquad k\in\mathbb{Z}.$$

**Étape 3 — Sélectionner celles de $[0\,;4\pi]$.**
Pour $k=0$ : $\frac{\pi}{6}$ et $\frac{5\pi}{6}$. Pour $k=1$ : $\frac{13\pi}{6}\approx 2{,}17\pi$ et $\frac{17\pi}{6}\approx 2{,}83\pi$. Pour $k=2$ : $\frac{25\pi}{6}>4\pi$ et $\frac{29\pi}{6}>4\pi$. Il y a donc $4$ solutions, réparties sur deux périodes.

> **Conclusion.** L'équation possède $\boxed{4}$ solutions dans $[0\,;4\pi]$.`,
    r`**Étape 1 — Repérer une solution particulière.**
On sait que $\sin\frac{\pi}{4}=\frac{\sqrt{2}}{2}$, donc $\sin\left(-\frac{\pi}{4}\right)=-\frac{\sqrt{2}}{2}$. On peut prendre $\beta=-\frac{\pi}{4}$ dans le théorème du sinus.

**Étape 2 — Écrire les deux familles.**
Les solutions sont
$$x=-\frac{\pi}{4}+2k\pi \quad\text{ou}\quad x=\pi-\left(-\frac{\pi}{4}\right)+2k\pi=\frac{5\pi}{4}+2k\pi, \qquad k\in\mathbb{Z}.$$

**Étape 3 — Trouver la plus petite solution positive.**
Dans la seconde famille, $k=0$ donne $x=\frac{5\pi}{4}>0$. Dans la première famille, $k=1$ donne $x=\frac{7\pi}{4}$. Comme $\frac{5\pi}{4}<\frac{7\pi}{4}$, la plus petite solution positive est $\frac{5\pi}{4}$, qui s'écrit $\frac{k\pi}{4}$ avec $k=5$.

> **Conclusion.** La valeur demandée est $\boxed{5}$.`,
    r`**Étape 1 — Rappeler l'encadrement du sinus.**
Pour tout réel $x$, le sinus vérifie $-1\le\sin x\le 1$. Les valeurs possibles du sinus sont donc exactement l'intervalle $[-1\,;1]$.

**Étape 2 — Comparer la valeur à l'encadrement.**
Ici la valeur proposée est $1{,}5$, qui est strictement supérieur à $1$. Elle est donc en dehors de l'intervalle $[-1\,;1]$ : aucun réel $x$ ne peut vérifier $\sin x=1{,}5$.

**Étape 3 — Conclure.**
L'équation n'admet aucune solution dans $\mathbb{R}$.

> **Conclusion.** L'équation n'admet aucune solution : la réponse est « non ».`,
    r`**Étape 1 — Justifier A et B.**
Pour $\sin x=-1$, le seul point du cercle d'ordonnée $-1$ est $(0\,;-1)$, d'angle $-\frac{\pi}{2}+2k\pi$ : A est vraie. Pour $\sin x=1$, le seul point est $(0\,;1)$, d'angle $\frac{\pi}{2}+2k\pi$ : B est vraie.

**Étape 2 — Réfuter C et D.**
$\sin x=0$ correspond aux points $(1\,;0)$ et $(-1\,;0)$, donc $x=k\pi$ et non seulement $x=2k\pi$ : C est fausse. Pour D, l'écriture $-\frac{\pi}{2}+k\pi$ donne, avec $k=1$, $x=\frac{\pi}{2}$ et $\sin\frac{\pi}{2}=1\neq -1$ : D est fausse.

**Étape 3 — Conclure.**
Les équivalences correctes sont A et B.

> **Conclusion.** Les bonnes réponses sont les propositions A : « $\sin x=-1 \iff x=-\frac{\pi}{2}+2k\pi$, $k\in\mathbb{Z}$ » et B : « $\sin x=1 \iff x=\frac{\pi}{2}+2k\pi$, $k\in\mathbb{Z}$ ».`,
    r`**Étape 1 — Utiliser un angle complémentaire.**
Pour tout réel $y$, on a $\sin y=\cos\left(\frac{\pi}{2}-y\right)$. L'équation $\cos x=\sin y$ devient donc $\cos x=\cos\left(\frac{\pi}{2}-y\right)$.

**Étape 2 — Identifier la famille de solutions.**
L'égalité $\cos x=\cos\left(\frac{\pi}{2}-y\right)$ est vérifiée dès que
$$x\equiv\frac{\pi}{2}-y\pmod{2\pi},$$
c'est-à-dire $x=\frac{\pi}{2}-y+2k\pi$ avec $k\in\mathbb{Z}$. C'est la forme donnée par le formulaire.

**Étape 3 — Éliminer les autres propositions.**
Avec A, $\cos\left(\frac{\pi}{2}+y\right)=-\sin y$, ce qui change le signe : A est fausse. Avec B, $\cos(\pi-y)=-\cos y$, qui n'est pas $\sin y$ en général : B est fausse. Avec D, $\cos(-y)=\cos y$, qui n'est pas $\sin y$ en général : D est fausse. La bonne réponse est C.

> **Conclusion.** La bonne réponse est la proposition C : « $x \equiv \frac{\pi}{2}-y \pmod{2\pi}$ ».`,
    r`**Étape 1 — Écrire les solutions générales.**
Le cas particulier $\sin x=1$ donne $x=\frac{\pi}{2}+2k\pi$ avec $k\in\mathbb{Z}$. En effet, le seul point du cercle d'ordonnée $1$ est $(0\,;1)$.

**Étape 2 — Chercher les solutions dans $[0\,;3\pi]$.**
Pour $k=0$, on obtient $x=\frac{\pi}{2}$, qui convient. Pour $k=1$, $x=\frac{5\pi}{2}=2{,}5\pi$, qui est inférieur à $3\pi$ et convient aussi. Pour $k=2$, $x=\frac{9\pi}{2}=4{,}5\pi>3\pi$ ; pour $k=-1$, la valeur est négative.

**Étape 3 — Compter.**
Les solutions sont $\frac{\pi}{2}$ et $\frac{5\pi}{2}$, soit $2$ solutions. Attention à ne pas compter deux solutions par période : ici la période est $2\pi$ et la valeur $1$ est extrême.

> **Conclusion.** L'équation possède $\boxed{2}$ solutions dans $[0\,;3\pi]$.`,
    r`**Étape 1 — Isoler le cosinus.**
On résout $2\cos x+\sqrt{2}=0$, soit $2\cos x=-\sqrt{2}$, puis
$$\cos x=-\frac{\sqrt{2}}{2}.$$
On reconnaît $\cos\frac{3\pi}{4}=-\frac{\sqrt{2}}{2}$. On peut donc prendre $\alpha=\frac{3\pi}{4}$.

**Étape 2 — Appliquer le théorème du cosinus.**
Les solutions sont
$$x=\frac{3\pi}{4}+2k\pi \quad\text{ou}\quad x=-\frac{3\pi}{4}+2k\pi, \qquad k\in\mathbb{Z}.$$

**Étape 3 — Éliminer les autres propositions.**
A utilise $\pi-\frac{3\pi}{4}=\frac{\pi}{4}$, or $\cos\frac{\pi}{4}=+\frac{\sqrt{2}}{2}$ : A est fausse. C remplace $2k\pi$ par $k\pi$, ce qui est faux car la période du cosinus est $2\pi$. D correspond à $\cos x=+\frac{\sqrt{2}}{2}$. La bonne réponse est B.

> **Conclusion.** La bonne réponse est la proposition B : « $x=\frac{3\pi}{4}+2k\pi$ ou $x=-\frac{3\pi}{4}+2k\pi$, $k\in\mathbb{Z}$ ».`,
    r`**Étape 1 — Appliquer le cas particulier $\cos x=-1$.**
Pour tout réel $x$, on a $\cos x=-1 \iff x=\pi+2k\pi$, $k\in\mathbb{Z}$. Le seul point du cercle d'abscisse $-1$ est $(-1\,;0)$, associé aux angles $\pi$ modulo $2\pi$.

**Étape 2 — Chercher les solutions dans $[0\,;6\pi]$.**
Pour $k=0$, $x=\pi$ ; pour $k=1$, $x=3\pi$ ; pour $k=2$, $x=5\pi$. Pour $k=3$, $x=7\pi>6\pi$ ; pour $k=-1$, $x=-\pi<0$. Une solution tous les $2\pi$, donc une par période de longueur $2\pi$.

**Étape 3 — Compter.**
L'intervalle $[0\,;6\pi]$ contient trois périodes complètes, d'où $3$ solutions : $\pi$, $3\pi$ et $5\pi$.

> **Conclusion.** L'équation possède $\boxed{3}$ solutions dans $[0\,;6\pi]$.`,
    r`**Étape 1 — Écrire les solutions de $\sin x=-1$.**
Le cas particulier $\sin x=-1$ donne $x=-\frac{\pi}{2}+2k\pi$, avec $k\in\mathbb{Z}$. Le seul point du cercle d'ordonnée $-1$ est $(0\,;-1)$.

**Étape 2 — Tester $x=\frac{3\pi}{2}$.**
En prenant $k=1$, on obtient
$$x=-\frac{\pi}{2}+2\pi=\frac{3\pi}{2}.$$
Le réel $\frac{3\pi}{2}$ est donc bien de la forme $-\frac{\pi}{2}+2k\pi$ avec $k=1$.

**Étape 3 — Vérifier directement.**
On peut aussi lire sur le cercle : le point associé à $\frac{3\pi}{2}$ est $(0\,;-1)$, dont l'ordonnée vaut $-1$. Ainsi $\sin\frac{3\pi}{2}=-1$.

> **Conclusion.** Le réel $\frac{3\pi}{2}$ est aussi solution : la réponse est « oui ».`,
    r`**Étape 1 — Justifier A.**
Si $x\equiv\frac{\pi}{2}-y\pmod{2\pi}$, alors $x=\frac{\pi}{2}-y+2k\pi$ et
$$\cos x=\cos\left(\frac{\pi}{2}-y\right)=\sin y.$$
L'implication est donc vraie : A est correcte.

**Étape 2 — Réfuter B et C.**
Si $x\equiv\frac{\pi}{2}+y\pmod{2\pi}$, alors $\cos x=\cos\left(\frac{\pi}{2}+y\right)=-\sin y$, ce qui n'est pas $\sin y$ en général : B est fausse. Pour C, $\cos x=\frac{\sqrt{3}}{2}$ donne $x=\pm\frac{\pi}{6}+2k\pi$ ; avec $x=\frac{\pi}{6}+k\pi$ et $k=1$, on obtient $\frac{7\pi}{6}$ et $\cos\frac{7\pi}{6}=-\frac{\sqrt{3}}{2}$. C est fausse.

**Étape 3 — Justifier D et conclure.**
L'équation $\sin x=\frac{1}{2}$ a pour solutions $x=\frac{\pi}{6}+2k\pi$ ou $x=\frac{5\pi}{6}+2k\pi$ : D est vraie. Les affirmations correctes sont A et D.

> **Conclusion.** Les bonnes réponses sont les propositions A : « Si $x \equiv \frac{\pi}{2}-y \pmod{2\pi}$, alors $\cos x=\sin y$. » et D : « Les solutions de $\sin x=\frac{1}{2}$ sont $x=\frac{\pi}{6}+2k\pi$ ou $x=\frac{5\pi}{6}+2k\pi$, $k\in\mathbb{Z}$. ».`,
    r`**Étape 1 — Écrire les solutions de $\cos x=0$.**
Le cas particulier $\cos x=0$ donne $x=\frac{\pi}{2}+k\pi$, $k\in\mathbb{Z}$. En effet, les points du cercle d'abscisse $0$ sont $(0\,;1)$ et $(0\,;-1)$, d'angles $\frac{\pi}{2}+2m\pi$ et $-\frac{\pi}{2}+2m\pi$, que l'on regroupe en $\frac{\pi}{2}+k\pi$.

**Étape 2 — Chercher les solutions dans $[0\,;5\pi]$.**
Pour $k=0$, $x=\frac{\pi}{2}$ ; pour $k=1$, $x=\frac{3\pi}{2}$ ; pour $k=2$, $x=\frac{5\pi}{2}$ ; pour $k=3$, $x=\frac{7\pi}{2}$ ; pour $k=4$, $x=\frac{9\pi}{2}=4{,}5\pi$. Pour $k=5$, $x=\frac{11\pi}{2}=5{,}5\pi>5\pi$ ; pour $k=-1$, $x=-\frac{\pi}{2}<0$.

**Étape 3 — Compter.**
Les solutions sont $\frac{\pi}{2}$, $\frac{3\pi}{2}$, $\frac{5\pi}{2}$, $\frac{7\pi}{2}$ et $\frac{9\pi}{2}$, soit une solution par demi-période $\pi$ et donc $5$ solutions au total.

> **Conclusion.** L'équation possède $\boxed{5}$ solutions dans $[0\,;5\pi]$.`,
    r`**Étape 1 — Transformer le second membre.**
Pour tout réel $y$, on a $\sin y=\cos\left(\frac{\pi}{2}-y\right)$. Avec $y=\frac{\pi}{5}$, on obtient
$$\sin\frac{\pi}{5}=\cos\left(\frac{\pi}{2}-\frac{\pi}{5}\right)=\cos\frac{3\pi}{10}.$$

**Étape 2 — Résoudre l'équation.**
L'équation $\cos x=\cos\frac{3\pi}{10}$ équivaut à
$$x=\frac{3\pi}{10}+2k\pi \quad\text{ou}\quad x=-\frac{3\pi}{10}+2k\pi, \qquad k\in\mathbb{Z}.$$

**Étape 3 — Trouver la plus petite solution positive.**
Pour $k=0$, la première famille donne $x=\frac{3\pi}{10}>0$ et la seconde donne $x=-\frac{3\pi}{10}<0$. Pour $k=1$ dans la seconde famille, on obtient $x=\frac{17\pi}{10}$, qui est plus grand que $\frac{3\pi}{10}$. La plus petite solution positive est donc $\frac{3\pi}{10}$, qui s'écrit $\frac{k\pi}{10}$ avec $k=3$.

> **Conclusion.** La valeur demandée est $\boxed{3}$.`,
    r`**Étape 1 — Calculer le second membre.**
On sait que $\sin\frac{\pi}{4}=\frac{\sqrt{2}}{2}$. L'équation s'écrit donc $\cos x=\frac{\sqrt{2}}{2}$.

**Étape 2 — Tester la valeur proposée.**
En remplaçant $x$ par $\frac{\pi}{4}$, on calcule $\cos\frac{\pi}{4}=\frac{\sqrt{2}}{2}$. Le membre de gauche est donc égal au membre de droite.

**Étape 3 — Conclure.**
On peut aussi utiliser la forme $\cos x=\sin y$ : ici $y=\frac{\pi}{4}$ et $\frac{\pi}{2}-y=\frac{\pi}{4}$, ce qui redonne bien $x=\frac{\pi}{4}$. Le réel proposé est solution.

> **Conclusion.** L'équation admet $x=\frac{\pi}{4}$ pour solution : la réponse est « oui ».`,
    r`**Étape 1 — Justifier A et B.**
Le cas particulier $\cos x=-1$ correspond au seul point $(-1\,;0)$, d'angle $\pi+2k\pi$ : A est vraie. Le cas particulier $\sin x=-1$ correspond au seul point $(0\,;-1)$, d'angle $-\frac{\pi}{2}+2k\pi$ : B est vraie.

**Étape 2 — Justifier C.**
Si $x=\frac{\pi}{2}-y+2k\pi$, alors $x\equiv\frac{\pi}{2}-y\pmod{2\pi}$. Or $\cos\left(\frac{\pi}{2}-y\right)=\sin y$, donc $\cos x=\sin y$ : l'écriture donne bien des solutions de l'équation. C est vraie.

**Étape 3 — Réfuter D et conclure.**
L'équation $\cos x=\frac{3}{2}$ n'a aucune solution, car $\frac{3}{2}>1$ et $\cos x\le 1$ pour tout réel $x$. D est fausse. Les affirmations correctes sont A, B et C.

> **Conclusion.** Les bonnes réponses sont les propositions A : « $\cos x=-1 \iff x=\pi+2k\pi$, $k\in\mathbb{Z}$ », B : « $\sin x=-1 \iff x=-\frac{\pi}{2}+2k\pi$, $k\in\mathbb{Z}$ » et C : « L'écriture $x=\frac{\pi}{2}-y+2k\pi$, $k\in\mathbb{Z}$, donne des solutions de l'équation $\cos x=\sin y$. ».`,
    r`**Étape 1 — Repérer une solution particulière.**
On a $\sin\frac{\pi}{3}=\frac{\sqrt{3}}{2}$, donc $\sin\left(-\frac{\pi}{3}\right)=-\frac{\sqrt{3}}{2}$. On peut donc prendre $\beta=-\frac{\pi}{3}$ dans le théorème du sinus.

**Étape 2 — Écrire les deux familles de solutions.**
Les solutions sont
$$x=-\frac{\pi}{3}+2k\pi \quad\text{ou}\quad x=\pi-\left(-\frac{\pi}{3}\right)+2k\pi=\frac{4\pi}{3}+2k\pi, \qquad k\in\mathbb{Z}.$$

**Étape 3 — Sélectionner celles de $[-2\pi\,;2\pi]$.**
Première famille : $k=0$ donne $-\frac{\pi}{3}$ et $k=1$ donne $\frac{5\pi}{3}$ ; pour $k=-1$, $-\frac{7\pi}{3}<-2\pi$. Seconde famille : $k=0$ donne $\frac{4\pi}{3}$ et $k=-1$ donne $\frac{4\pi}{3}-2\pi=-\frac{2\pi}{3}$ ; pour $k=1$, $\frac{10\pi}{3}>2\pi$. On obtient donc $-\frac{\pi}{3}$, $\frac{5\pi}{3}$, $-\frac{2\pi}{3}$ et $\frac{4\pi}{3}$, soit $4$ solutions.

> **Conclusion.** L'équation possède $\boxed{4}$ solutions dans $[-2\pi\,;2\pi]$.`,
  ],
  "tle-trigonometrie-inequations-s0": [
    r`**Étape 1 — Rappeler la définition du cercle trigonométrique.**
Le plan est muni d'un repère orthonormé direct. Pour tout réel $x$, le point $M(x)$ du cercle trigonométrique est le point obtenu en parcourant sur le cercle une longueur $|x|$ à partir du point $(1\,;\,0)$, dans le sens direct si $x\ge0$. Par définition, son abscisse est $\cos x$ et son ordonnée est $\sin x$.
**Étape 2 — Vérifier sur des valeurs remarquables.**
Pour $x=0$, $M(0)=(1\,;\,0)$ et $\cos0=1$, $\sin0=0$. Pour $x=\dfrac{\pi}{2}$, $M\left(\dfrac{\pi}{2}\right)=(0\,;\,1)$ et $\cos\dfrac{\pi}{2}=0$, $\sin\dfrac{\pi}{2}=1$. Les coordonnées sont donc bien $(\cos x\,;\,\sin x)$.
**Étape 3 — Écarter les distracteurs.**
$(\sin x\,;\,\cos x)$ échange abscisse et ordonnée et contredit $x=0$ ; $(\cos x\,;\,-\sin x)$ est le point $M(-x)$ ; $\tan x$ n'est pas une coordonnée de $M(x)$.

> **Conclusion.** La bonne réponse est la proposition B : « $(\cos x\,;\,\sin x)$ ».`,
    r`**Étape 1 — Placer l'angle sur le cercle.**
Le réel $\dfrac{\pi}{3}$ correspond au point du cercle trigonométrique situé sur la demi-droite issue de l'origine faisant un angle de $60^\circ$ avec l'axe des abscisses. Ce point a pour coordonnées $\left(\dfrac{1}{2}\,;\,\dfrac{\sqrt3}{2}\right)$.
**Étape 2 — Lire le cosinus.**
Le cosinus est l'abscisse de ce point, donc $\cos\left(\dfrac{\pi}{3}\right)=\dfrac{1}{2}=0{,}5$.
**Étape 3 — Contrôler.**
On vérifie $\left(\dfrac12\right)^2+\left(\dfrac{\sqrt3}{2}\right)^2=\dfrac14+\dfrac34=1$. De plus $0<\dfrac{\pi}{3}<\dfrac{\pi}{2}$, donc le point $M\left(\dfrac{\pi}{3}\right)$ est dans le quart de cercle supérieur droit : son abscisse est positive et inférieure à $1$, ce qui est cohérent avec $0{,}5$.

> **Conclusion.** On obtient $\cos\left(\dfrac{\pi}{3}\right)=\boxed{0.5}$.`,
    r`**Étape 1 — Identifier la grandeur demandée.**
Sur le cercle trigonométrique, l'ordonnée du point $M(x)$ est $\sin x$. L'ordonnée de $M\left(\dfrac{\pi}{6}\right)$ vaut donc $\sin\left(\dfrac{\pi}{6}\right)$.
**Étape 2 — Utiliser les valeurs remarquables.**
L'angle $\dfrac{\pi}{6}$ correspond à un angle de $30^\circ$. Dans le triangle équilatéral de côté $1$, la hauteur issue d'un sommet vaut $\dfrac{\sqrt3}{2}$ et coupe le côté opposé en son milieu : le demi-côté mesure $\dfrac12$, donc $\sin\left(\dfrac{\pi}{6}\right)=\dfrac12$.
**Étape 3 — Vérifier.**
L'abscisse du point est $\cos\left(\dfrac{\pi}{6}\right)=\dfrac{\sqrt3}{2}$, et $\left(\dfrac{\sqrt3}{2}\right)^2+\left(\dfrac12\right)^2=\dfrac34+\dfrac14=1$ : le point est bien sur le cercle.

> **Conclusion.** On obtient $\sin\left(\dfrac{\pi}{6}\right)=\boxed{1/2}$, donc la réponse est « 1/2 ».`,
    r`**Étape 1 — Interpréter géométriquement.**
Les points $M(x)$ et $M(-x)$ du cercle trigonométrique sont symétriques par rapport à l'axe des abscisses : ils ont la même abscisse et des ordonnées opposées.
**Étape 2 — Conclure pour le cosinus.**
L'abscisse de $M(-x)$ est donc égale à l'abscisse de $M(x)$, c'est-à-dire $\cos(-x)=\cos x$. La fonction $\cos$ est paire.
**Étape 3 — Vérifier sur des exemples.**
Pour $x=\dfrac{\pi}{3}$ : $\cos\left(-\dfrac{\pi}{3}\right)=\cos\dfrac{\pi}{3}=\dfrac12$. Pour $x=\pi$ : $\cos(-\pi)=\cos\pi=-1$. Pour $x=\dfrac{\pi}{2}$ : $\cos\left(-\dfrac{\pi}{2}\right)=0=\cos\dfrac{\pi}{2}$. La relation est vérifiée dans tous les cas.

> **Conclusion.** On obtient $\cos(-x)=\boxed{\cos x}$, soit $\text{cos(x)}$.`,
    r`**Étape 1 — Traduire l'information par une équation.**
L'abscisse d'un point $M(x)$ du cercle trigonométrique est $\cos x$. Chercher les angles tels que l'abscisse vaille $-\dfrac{\sqrt3}{2}$, c'est donc résoudre $\cos x=-\dfrac{\sqrt3}{2}$.
**Étape 2 — Trouver un angle solution dans $[0\,;\,\pi]$.**
On sait que $\cos\dfrac{\pi}{6}=\dfrac{\sqrt3}{2}$. La symétrie par rapport à l'axe des ordonnées donne $\cos(\pi-x)=-\cos x$, donc $\cos\left(\pi-\dfrac{\pi}{6}\right)=\cos\dfrac{5\pi}{6}=-\dfrac{\sqrt3}{2}$.
**Étape 3 — Obtenir l'autre point par symétrie et écarter les distracteurs.**
Comme $\cos$ est paire, $\cos\left(-\dfrac{5\pi}{6}\right)=\cos\dfrac{5\pi}{6}=-\dfrac{\sqrt3}{2}$. Les points cherchés correspondent donc à $\dfrac{5\pi}{6}$ et $-\dfrac{5\pi}{6}$. Les angles $\pm\dfrac{\pi}{6}$ ont pour abscisse $+\dfrac{\sqrt3}{2}$, et $\pm\dfrac{2\pi}{3}$, $\pm\dfrac{\pi}{3}$ ont pour abscisse $-\dfrac12$ ou $+\dfrac12$.

> **Conclusion.** La bonne réponse est la proposition C : « $\dfrac{5\pi}{6}$ et $-\dfrac{5\pi}{6}$ ».`,
    r`**Étape 1 — Traduire l'énoncé.**
Un point $M(x)$ du cercle situé dans le demi-plan supérieur vérifie $\sin x\ge0$ et $x\in[0\,;\,\pi]$ (à un multiple de $2\pi$ près). On cherche $x\in[0\,;\,\pi]$ tel que $\cos x=-\dfrac12$ et $y=\sin x$.
**Étape 2 — Déterminer $x$.**
Sur $[0\,;\,\pi]$, $\cos x=-\dfrac12\iff x=\dfrac{2\pi}{3}$, car $\cos\left(\pi-\dfrac{\pi}{3}\right)=-\cos\dfrac{\pi}{3}=-\dfrac12$.
**Étape 3 — Calculer $y$ et arrondir.**
$y=\sin\dfrac{2\pi}{3}=\sin\left(\pi-\dfrac{\pi}{3}\right)=\sin\dfrac{\pi}{3}=\dfrac{\sqrt3}{2}\approx0{,}866\,025$. L'arrondi à $10^{-3}$ près est $0{,}866$. On contrôle $\left(-\dfrac12\right)^2+\left(\dfrac{\sqrt3}{2}\right)^2=1$.

> **Conclusion.** On obtient $y=\dfrac{\sqrt3}{2}\approx\boxed{0.866}$.`,
    r`**Étape 1 — Vérifier la proposition A.**
$\cos\left(\dfrac{2\pi}{3}\right)=\cos\left(\pi-\dfrac{\pi}{3}\right)=-\cos\dfrac{\pi}{3}=-\dfrac12$. La proposition A est vraie.
**Étape 2 — Vérifier la proposition B.**
$\sin\left(\dfrac{3\pi}{4}\right)=\sin\left(\pi-\dfrac{\pi}{4}\right)=\sin\dfrac{\pi}{4}=+\dfrac{\sqrt2}{2}$ et non $-\dfrac{\sqrt2}{2}$. La proposition B est fausse.
**Étape 3 — Vérifier les propositions C et D.**
$\cos\left(\dfrac{5\pi}{6}\right)=\cos\left(\pi-\dfrac{\pi}{6}\right)=-\cos\dfrac{\pi}{6}=-\dfrac{\sqrt3}{2}$ : C est vraie. $\sin\left(\dfrac{5\pi}{6}\right)=\sin\left(\pi-\dfrac{\pi}{6}\right)=\sin\dfrac{\pi}{6}=\dfrac12\ne\dfrac{\sqrt3}{2}$ : D est fausse.

> **Conclusion.** La proposition A est vraie et la proposition C est vraie ; la proposition B est fausse et la proposition D est fausse.`,
    r`**Étape 1 — Lire l'équation sur le cercle.**
$\cos x=0$ signifie que le point $M(x)$ a une abscisse nulle : c'est l'un des deux points $(0\,;\,1)$ et $(0\,;\,-1)$ du cercle, associés respectivement à $x=\dfrac{\pi}{2}$ et $x=-\dfrac{\pi}{2}$ modulo $2\pi$. Ainsi $\cos x=0\iff x=\dfrac{\pi}{2}+k\pi$, $k\in\mathbb{Z}$.
**Étape 2 — Restreindre à $]-\pi\,;\,\pi]$.**
Pour $k=0$, $x=\dfrac{\pi}{2}$ ; pour $k=-1$, $x=-\dfrac{\pi}{2}$. Pour $k=1$, $x=\dfrac{3\pi}{2}>\pi$ ; pour $k=-2$, $x=-\dfrac{3\pi}{2}<-\pi$. La borne $-\pi$ est exclue, mais elle n'est de toute façon pas solution car $\cos(-\pi)=-1$.
**Étape 3 — Compter.**
L'équation admet exactement deux solutions dans $]-\pi\,;\,\pi]$ : $-\dfrac{\pi}{2}$ et $\dfrac{\pi}{2}$.

> **Conclusion.** On obtient $\boxed{2}$ solution(s), donc la réponse est « 2 ».`,
    r`**Étape 1 — Repérer les points d'intersection.**
Sur $[-\pi\,;\,\pi]$, la courbe de $y=\cos x$ coupe la droite d'équation $y=\dfrac12$ aux points dont les abscisses vérifient $\cos x=\dfrac12$. On a $\cos\dfrac{\pi}{3}=\dfrac12$ et, par parité, $\cos\left(-\dfrac{\pi}{3}\right)=\dfrac12$. Les intersections sont donc aux abscisses $-\dfrac{\pi}{3}$ et $\dfrac{\pi}{3}$.
**Étape 2 — Lire la partie de courbe située au-dessus de la droite.**
Sur $\left[-\dfrac{\pi}{3}\,;\,\dfrac{\pi}{3}\right]$, le cosinus est supérieur ou égal à $\dfrac12$ (il atteint $1$ en $0$). En dehors, sur $[-\pi\,;\,\pi]$, la courbe repasse en dessous de la droite.
**Étape 3 — Écarter les distracteurs.**
$\left[\dfrac{\pi}{3}\,;\,\dfrac{5\pi}{3}\right]$ sort de $[-\pi\,;\,\pi]$ ; $\left[-\pi\,;\,-\dfrac{\pi}{3}\right]\cup\left[\dfrac{\pi}{3}\,;\,\pi\right]$ correspond à $\cos x\le\dfrac12$ (côté opposé) ; $\left[-\dfrac{\pi}{6}\,;\,\dfrac{\pi}{6}\right]$ correspondrait à $\cos x\ge\dfrac{\sqrt3}{2}$.

> **Conclusion.** La bonne réponse est la proposition A : « $\left[-\dfrac{\pi}{3}\,;\,\dfrac{\pi}{3}\right]$ ».`,
    r`**Étape 1 — Résoudre l'équation associée sur $[-\pi\,;\,\pi]$.**
On cherche les points du cercle d'ordonnée $-\dfrac12$. On sait que $\sin\left(-\dfrac{\pi}{6}\right)=-\dfrac12$. L'autre angle de $[-\pi\,;\,\pi]$ ayant le même sinus est $x=-\dfrac{5\pi}{6}$ : en effet $\sin\left(-\dfrac{5\pi}{6}\right)=-\sin\dfrac{5\pi}{6}=-\sin\dfrac{\pi}{6}=-\dfrac12$.
**Étape 2 — Lire l'inéquation sur le cercle.**
Les points du cercle situés en dessous ou sur la droite d'équation $y=-\dfrac12$ correspondent aux angles de $\left[-\dfrac{5\pi}{6}\,;\,-\dfrac{\pi}{6}\right]$.
**Étape 3 — Calculer la longueur.**
$-\dfrac{\pi}{6}-\left(-\dfrac{5\pi}{6}\right)=\dfrac{4\pi}{6}=\dfrac{2\pi}{3}\approx2{,}094\,395$. L'arrondi à $10^{-3}$ près est $2{,}094$.

> **Conclusion.** La longueur vaut $\dfrac{2\pi}{3}\approx\boxed{2.094}$.`,
    r`**Étape 1 — Vérifier la proposition A.**
$M(x)$ a pour coordonnées $(\cos x\,;\,\sin x)$. L'inéquation $\cos x\le a$ signifie que l'abscisse de $M(x)$ est inférieure ou égale à $a$, donc que $M(x)$ est à gauche ou sur la droite verticale d'équation $X=a$. A est vraie.
**Étape 2 — Vérifier la proposition B.**
Sur la courbe $y=\sin x$, un point d'abscisse $x$ a pour ordonnée $\sin x$. Dire que $\sin x\le a$ équivaut à dire que ce point est en dessous ou sur la droite horizontale d'équation $y=a$. B est vraie.
**Étape 3 — Vérifier les propositions C et D.**
L'abscisse de $M(x)$ est $\cos x$ et non $\sin x$ : C est fausse. Enfin $\cos x\le a$ ne se réduit pas à $x\le\alpha$ : sur $[-\pi\,;\,\pi]$, si $\alpha\in]0\,;\,\pi[$ vérifie $\cos\alpha=a$, les solutions forment deux intervalles symétriques $[-\pi\,;\,-\alpha]\cup[\alpha\,;\,\pi]$. D est fausse.

> **Conclusion.** La proposition A est vraie et la proposition B est vraie ; la proposition C est fausse et la proposition D est fausse.`,
    r`**Étape 1 — Interpréter géométriquement.**
L'abscisse du point $M(\pi-x)$ est $\cos(\pi-x)$. Les points $M(x)$ et $M(\pi-x)$ du cercle trigonométrique sont symétriques par rapport à l'axe des ordonnées : leurs ordonnées sont égales et leurs abscisses sont opposées.
**Étape 2 — Conclure.**
On a donc $\cos(\pi-x)=-\cos x$ pour tout réel $x$.
**Étape 3 — Vérifier sur des exemples.**
Pour $x=0$ : $\cos\pi=-1=-\cos0$. Pour $x=\dfrac{\pi}{2}$ : $\cos\dfrac{\pi}{2}=0=-\cos\dfrac{\pi}{2}$. Pour $x=\dfrac{\pi}{3}$ : $\cos\dfrac{2\pi}{3}=-\dfrac12=-\cos\dfrac{\pi}{3}$. La formule est cohérente dans les trois cas.

> **Conclusion.** On obtient $\cos(\pi-x)=\boxed{-\cos x}$, soit $\text{-cos(x)}$.`,
    r`**Étape 1 — Repérer les points du cercle.**
L'inéquation $\sin x\ge\dfrac12$ signifie que le point $M(x)$ est situé au-dessus ou sur la droite horizontale d'équation $y=\dfrac12$. Les points du cercle situés sur cette droite ont pour ordonnée $\dfrac12$, donc correspondent aux angles $\dfrac{\pi}{6}$ et $\dfrac{5\pi}{6}$, car $\sin\dfrac{\pi}{6}=\dfrac12$ et $\sin\left(\pi-\dfrac{\pi}{6}\right)=\sin\dfrac{\pi}{6}$.
**Étape 2 — Sélectionner l'arc sur $[-\pi\,;\,\pi]$.**
Entre ces deux angles, le point $M(x)$ reste au-dessus de la droite : l'arc solution est $\left[\dfrac{\pi}{6}\,;\,\dfrac{5\pi}{6}\right]$. Sur $[-\pi\,;\,0]$, le sinus est négatif, donc aucune solution.
**Étape 3 — Écarter les distracteurs.**
$\left[\dfrac{\pi}{3}\,;\,\dfrac{2\pi}{3}\right]$ correspond à $\sin x\ge\dfrac{\sqrt3}{2}$ ; $\left[-\dfrac{5\pi}{6}\,;\,-\dfrac{\pi}{6}\right]$ est l'ensemble où $\sin x\le-\dfrac12$ ; $\left[-\pi\,;\,\dfrac{\pi}{6}\right]\cup\left[\dfrac{5\pi}{6}\,;\,\pi\right]$ correspond à $\sin x\le\dfrac12$.

> **Conclusion.** La bonne réponse est la proposition D : « $\left[\dfrac{\pi}{6}\,;\,\dfrac{5\pi}{6}\right]$ ».`,
    r`**Étape 1 — Résoudre $\cos x=-\dfrac{\sqrt2}{2}$ sur $[-\pi\,;\,\pi]$.**
On sait que $\cos\dfrac{\pi}{4}=\dfrac{\sqrt2}{2}$, donc $\cos\left(\pi-\dfrac{\pi}{4}\right)=\cos\dfrac{3\pi}{4}=-\dfrac{\sqrt2}{2}$. Par parité, $\cos\left(-\dfrac{3\pi}{4}\right)=-\dfrac{\sqrt2}{2}$ également.
**Étape 2 — Lire l'inéquation stricte sur le cercle.**
Les points du cercle situés strictement à gauche de la droite d'équation $X=-\dfrac{\sqrt2}{2}$ correspondent aux angles $x\in\left]-\pi\,;\,-\dfrac{3\pi}{4}\right[\cup\left]\dfrac{3\pi}{4}\,;\,\pi\right]$. Les bornes $-\pi$, $-\dfrac{3\pi}{4}$, $\dfrac{3\pi}{4}$ et $\pi$ sont exclues (inégalité stricte, ou $\cos(\pm\pi)=-1$).
**Étape 3 — Calculer la longueur totale.**
Chaque intervalle a pour longueur $\pi-\dfrac{3\pi}{4}=\dfrac{\pi}{4}$. La longueur totale vaut donc $2\times\dfrac{\pi}{4}=\dfrac{\pi}{2}\approx1{,}570\,796$. L'arrondi à $10^{-3}$ près est $1{,}571$.

> **Conclusion.** La longueur totale vaut $\dfrac{\pi}{2}\approx\boxed{1.571}$.`,
    r`**Étape 1 — Vérifier les propositions A et B.**
Sur $[-\pi\,;\,\pi]$, $\cos x\le0$ correspond aux points du cercle situés dans le demi-plan gauche, c'est-à-dire aux angles de $\left[-\pi\,;\,-\dfrac{\pi}{2}\right]\cup\left[\dfrac{\pi}{2}\,;\,\pi\right]$. A est vraie. De même, $\sin x\ge0$ correspond au demi-plan supérieur, soit $x\in[0\,;\,\pi]$. B est vraie.
**Étape 2 — Vérifier la proposition C.**
$\cos x\ge\dfrac{\sqrt2}{2}$ correspond aux points du cercle situés à droite ou sur la droite $X=\dfrac{\sqrt2}{2}$, c'est-à-dire aux angles compris entre $-\dfrac{\pi}{4}$ et $\dfrac{\pi}{4}$. C est vraie.
**Étape 3 — Vérifier la proposition D.**
$\sin x\le0$ correspond au demi-plan inférieur : sur $[-\pi\,;\,\pi]$, cela donne $x\in[-\pi\,;\,0]$ et non seulement $\left[-\dfrac{\pi}{2}\,;\,0\right]$. Par exemple $x=-\dfrac{3\pi}{4}$ vérifie $\sin x=-\dfrac{\sqrt2}{2}\le0$ sans appartenir à $\left[-\dfrac{\pi}{2}\,;\,0\right]$. D est fausse.

> **Conclusion.** La proposition A est vraie, la proposition B est vraie et la proposition C est vraie ; la proposition D est fausse.`,
    r`**Étape 1 — Interpréter géométriquement.**
L'ordonnée du point $M(\pi+x)$ est $\sin(\pi+x)$. Les points $M(x)$ et $M(\pi+x)$ sont diamétralement opposés sur le cercle trigonométrique : ils sont symétriques par rapport à l'origine $O$. Leurs coordonnées sont donc opposées l'une de l'autre.
**Étape 2 — Conclure.**
Ainsi $\sin(\pi+x)=-\sin x$ pour tout réel $x$.
**Étape 3 — Vérifier sur des exemples.**
Pour $x=0$ : $\sin\pi=0=-\sin0$. Pour $x=\dfrac{\pi}{2}$ : $\sin\dfrac{3\pi}{2}=-1=-\sin\dfrac{\pi}{2}$. Pour $x=\dfrac{\pi}{6}$ : $\sin\dfrac{7\pi}{6}=-\dfrac12=-\sin\dfrac{\pi}{6}$. La formule est cohérente.

> **Conclusion.** On obtient $\sin(\pi+x)=\boxed{-\sin x}$, soit $\text{-sin(x)}$.`,
    r`**Étape 1 — Transformer l'inéquation.**
Pour tout réel $x$, $\sin x-\cos x=\sqrt2\left(\dfrac{\sqrt2}{2}\sin x-\dfrac{\sqrt2}{2}\cos x\right)=\sqrt2\sin\left(x-\dfrac{\pi}{4}\right)$. Donc $\sin x\ge\cos x\iff\sin\left(x-\dfrac{\pi}{4}\right)\ge0$.
**Étape 2 — Résoudre sur $[-\pi\,;\,\pi]$.**
$\sin t\ge0\iff t\in[2k\pi\,;\,\pi+2k\pi]$, donc $x\in\left[\dfrac{\pi}{4}+2k\pi\,;\,\dfrac{5\pi}{4}+2k\pi\right]$. Pour $k=0$, l'intersection avec $[-\pi\,;\,\pi]$ est $\left[\dfrac{\pi}{4}\,;\,\pi\right]$. Pour $k=-1$, on obtient $\left[-\dfrac{7\pi}{4}\,;\,-\dfrac{3\pi}{4}\right]$, dont l'intersection avec $[-\pi\,;\,\pi]$ est $\left[-\pi\,;\,-\dfrac{3\pi}{4}\right]$. Les autres valeurs de $k$ ne donnent rien dans $[-\pi\,;\,\pi]$.
**Étape 3 — Contrôler.**
En $x=-\pi$ : $0\ge-1$ est vrai ; en $x=-\dfrac{\pi}{2}$ : $-1\ge0$ est faux ; en $x=\dfrac{\pi}{2}$ : $1\ge0$ est vrai. L'ensemble solution est donc $\left[-\pi\,;\,-\dfrac{3\pi}{4}\right]\cup\left[\dfrac{\pi}{4}\,;\,\pi\right]$.

> **Conclusion.** La bonne réponse est la proposition B : « $\left[-\pi\,;\,-\dfrac{3\pi}{4}\right]\cup\left[\dfrac{\pi}{4}\,;\,\pi\right]$ ».`,
    r`**Étape 1 — Repérer les solutions sur le cercle.**
Les points du cercle d'ordonnée $\dfrac{\sqrt2}{2}$ sont associés aux angles $\dfrac{\pi}{4}$ et $\dfrac{3\pi}{4}$ dans $[0\,;\,\pi]$, car $\sin\dfrac{\pi}{4}=\dfrac{\sqrt2}{2}$ et $\sin\left(\pi-\dfrac{\pi}{4}\right)=\sin\dfrac{\pi}{4}$.
**Étape 2 — Restreindre à $[-\pi\,;\,\pi]$.**
Sur $]-\pi\,;\,0[$, le sinus est strictement négatif, donc aucune solution de $\sin x=\dfrac{\sqrt2}{2}$ n'y figure. Les bornes $-\pi$ et $\pi$ donnent $\sin(\pm\pi)=0\ne\dfrac{\sqrt2}{2}$. Ainsi $S=\left\{\dfrac{\pi}{4}\,;\,\dfrac{3\pi}{4}\right\}$.
**Étape 3 — Calculer la somme et arrondir.**
$\dfrac{\pi}{4}+\dfrac{3\pi}{4}=\pi\approx3{,}141\,593$. L'arrondi à $10^{-3}$ près est $3{,}142$.

> **Conclusion.** La somme vaut $\pi\approx\boxed{3.142}$.`,
    r`**Étape 1 — Résoudre la première condition.**
Sur $[-\pi\,;\,\pi]$, $\cos x\ge\dfrac{\sqrt3}{2}\iff x\in\left[-\dfrac{\pi}{6}\,;\,\dfrac{\pi}{6}\right]$, car $\cos\dfrac{\pi}{6}=\dfrac{\sqrt3}{2}$ et $\cos$ est paire : les points du cercle situés à droite ou sur la droite $X=\dfrac{\sqrt3}{2}$ correspondent à cet intervalle.
**Étape 2 — Résoudre la seconde condition.**
Sur $[-\pi\,;\,\pi]$, $\sin x\ge0\iff x\in[0\,;\,\pi]$ : ce sont les points du demi-plan supérieur.
**Étape 3 — Intersecter.**
L'ensemble cherché est $\left[-\dfrac{\pi}{6}\,;\,\dfrac{\pi}{6}\right]\cap[0\,;\,\pi]=\left[0\,;\,\dfrac{\pi}{6}\right]$. On vérifie avec $x=\dfrac{\pi}{12}$ : $\cos\dfrac{\pi}{12}\approx0{,}966\ge0{,}866$ et $\sin\dfrac{\pi}{12}>0$. Les distracteurs oublient l'une des deux conditions ou prennent la mauvaise moitié de l'intervalle.

> **Conclusion.** La bonne réponse est la proposition C : « $\left[0\,;\,\dfrac{\pi}{6}\right]$ ».`,
    r`**Étape 1 — Résoudre l'équation $\cos x=-\dfrac12$ sur $[-\pi\,;\,\pi]$.**
On sait que $\cos\dfrac{\pi}{3}=\dfrac12$, donc $\cos\left(\pi-\dfrac{\pi}{3}\right)=\cos\dfrac{2\pi}{3}=-\dfrac12$. Par parité, $\cos\left(-\dfrac{2\pi}{3}\right)=-\dfrac12$. Les deux solutions sont donc $-\dfrac{2\pi}{3}$ et $\dfrac{2\pi}{3}$.
**Étape 2 — Lire l'inéquation sur le cercle.**
Les points du cercle situés strictement à droite de la droite d'équation $X=-\dfrac12$ correspondent aux angles de $\left]-\dfrac{2\pi}{3}\,;\,\dfrac{2\pi}{3}\right[$. En effet $0$ appartient à cet intervalle et $\cos0=1>-\dfrac12$.
**Étape 3 — Calculer la longueur et arrondir.**
La longueur vaut $\dfrac{2\pi}{3}-\left(-\dfrac{2\pi}{3}\right)=\dfrac{4\pi}{3}\approx4{,}188\,790$. L'arrondi à $10^{-3}$ près est $4{,}189$.

> **Conclusion.** La longueur vaut $\dfrac{4\pi}{3}\approx\boxed{4.189}$.`,
  ],
  "tle-trigonometrie-inequations-s1": [
    r`**Étape 1 — Résoudre l'équation $\cos x=0$ sur $[-\pi\,;\,\pi]$.**
Sur le cercle trigonométrique, $\cos x=0$ correspond aux points d'abscisse nulle, c'est-à-dire aux angles $x=-\dfrac{\pi}{2}$ et $x=\dfrac{\pi}{2}$ dans $[-\pi\,;\,\pi]$.
**Étape 2 — Lire l'inéquation sur le cercle.**
$\cos x\le0$ signifie que $M(x)$ est à gauche ou sur l'axe des ordonnées. Sur $[-\pi\,;\,\pi]$, cela correspond à $x\in\left[-\pi\,;\,-\dfrac{\pi}{2}\right]\cup\left[\dfrac{\pi}{2}\,;\,\pi\right]$. En effet $\cos(-\pi)=-1\le0$, $\cos0=1>0$ et $\cos\pi=-1\le0$.
**Étape 3 — Écarter les distracteurs.**
$\left[-\dfrac{\pi}{2}\,;\,\dfrac{\pi}{2}\right]$ est l'ensemble où $\cos x\ge0$ ; $\left[-\pi\,;\,0\right]$ et $\left[\dfrac{\pi}{2}\,;\,\pi\right]$ ne couvrent qu'une partie des solutions.

> **Conclusion.** La bonne réponse est la proposition A : « $\left[-\pi\,;\,-\dfrac{\pi}{2}\right]\cup\left[\dfrac{\pi}{2}\,;\,\pi\right]$ ».`,
    r`**Étape 1 — Trouver les solutions de l'équation.**
On sait que $\cos\dfrac{\pi}{4}=\dfrac{\sqrt2}{2}$, donc la symétrie $\cos(\pi-x)=-\cos x$ donne $\cos\dfrac{3\pi}{4}=-\dfrac{\sqrt2}{2}$. La fonction $\cos$ étant paire, $\cos\left(-\dfrac{3\pi}{4}\right)=-\dfrac{\sqrt2}{2}$ également.
**Étape 2 — Sélectionner la plus grande solution.**
Les deux solutions dans $[-\pi\,;\,\pi]$ sont $-\dfrac{3\pi}{4}$ et $\dfrac{3\pi}{4}$. La plus grande est donc $\dfrac{3\pi}{4}$.
**Étape 3 — Arrondir.**
$\dfrac{3\pi}{4}=3\times\dfrac{3{,}141\,592\,65}{4}\approx2{,}356\,194$. L'arrondi à $10^{-3}$ près est $2{,}356$.

> **Conclusion.** La plus grande solution vaut $\dfrac{3\pi}{4}\approx\boxed{2.356}$.`,
    r`**Étape 1 — Lire $\cos x=1$ sur le cercle.**
$\cos x=1$ signifie que $M(x)$ a pour abscisse $1$. Le seul point du cercle d'abscisse $1$ est le point $(1\,;\,0)$, associé aux réels $x=2k\pi$, $k\in\mathbb{Z}$.
**Étape 2 — Restreindre à $[-\pi\,;\,\pi]$.**
Pour $k=0$, $x=0$ appartient à $[-\pi\,;\,\pi]$. Pour $k=1$, $x=2\pi>\pi$ ; pour $k=-1$, $x=-2\pi<-\pi$. Les bornes $-\pi$ et $\pi$ donnent $\cos(\pm\pi)=-1\ne1$.
**Étape 3 — Compter.**
L'équation $\cos x=1$ admet donc une seule solution dans $[-\pi\,;\,\pi]$ : $x=0$.

> **Conclusion.** On obtient $\boxed{1}$ solution, donc la réponse est « 1 ».`,
    r`**Étape 1 — Utiliser la périodicité.**
La fonction $\cos$ est périodique de période $2\pi$ : pour tout réel $x$, $\cos(x-2\pi)=\cos x$. En remplaçant $x$ par $-x$, on obtient $\cos(-x-2\pi)=\cos(-x)$.
**Étape 2 — Utiliser la parité.**
Comme $\cos$ est paire, $\cos(-x)=\cos x$. Donc $\cos(2\pi-x)=\cos(-(x-2\pi))=\cos(x-2\pi)=\cos x$.
**Étape 3 — Vérifier.**
Pour $x=\dfrac{\pi}{3}$ : $\cos\left(2\pi-\dfrac{\pi}{3}\right)=\cos\dfrac{5\pi}{3}=\cos\left(-\dfrac{\pi}{3}\right)=\dfrac12=\cos\dfrac{\pi}{3}$. Pour $x=\pi$ : $\cos\pi=-1=\cos\pi$.

> **Conclusion.** On obtient $\cos(2\pi-x)=\boxed{\cos x}$, soit $\text{cos(x)}$.`,
    r`**Étape 1 — Déterminer l'angle de référence.**
Ici $a=\dfrac{\sqrt3}{2}\in]-1\,;\,1[$. L'unique $\alpha\in]0\,;\,\pi[$ tel que $\cos\alpha=\dfrac{\sqrt3}{2}$ est $\alpha=\dfrac{\pi}{6}$.
**Étape 2 — Appliquer la règle $\cos x\ge a$.**
Sur $[-\pi\,;\,\pi]$, $\cos x\ge a\iff x\in[-\alpha\,;\,\alpha]$, car les points du cercle situés à droite ou sur la droite d'équation $X=\dfrac{\sqrt3}{2}$ correspondent à l'arc contenant $0$, d'extrémités $-\dfrac{\pi}{6}$ et $\dfrac{\pi}{6}$. L'ensemble solution est donc $\left[-\dfrac{\pi}{6}\,;\,\dfrac{\pi}{6}\right]$.
**Étape 3 — Écarter les distracteurs et contrôler.**
$\left[-\dfrac{5\pi}{6}\,;\,\dfrac{5\pi}{6}\right]$ correspond à $\cos x\ge-\dfrac{\sqrt3}{2}$ ; $\left[-\dfrac{\pi}{3}\,;\,\dfrac{\pi}{3}\right]$ à $\cos x\ge\dfrac12$ ; le troisième intervalle est le complémentaire. En $x=0$, $\cos0=1\ge\dfrac{\sqrt3}{2}$, ce qui confirme le choix.

> **Conclusion.** La bonne réponse est la proposition B : « $\left[-\dfrac{\pi}{6}\,;\,\dfrac{\pi}{6}\right]$ ».`,
    r`**Étape 1 — Identifier l'angle de référence.**
On cherche $\alpha\in]0\,;\,\pi[$ tel que $\cos\alpha=-\dfrac{\sqrt3}{2}$. On sait que $\cos\dfrac{\pi}{6}=\dfrac{\sqrt3}{2}$, donc $\cos\left(\pi-\dfrac{\pi}{6}\right)=\cos\dfrac{5\pi}{6}=-\dfrac{\sqrt3}{2}$. Ainsi $\alpha=\dfrac{5\pi}{6}$.
**Étape 2 — Écrire l'ensemble solution.**
Sur $[-\pi\,;\,\pi]$, $\cos x\ge-\dfrac{\sqrt3}{2}\iff x\in\left[-\dfrac{5\pi}{6}\,;\,\dfrac{5\pi}{6}\right]$.
**Étape 3 — Calculer la longueur et arrondir.**
La longueur vaut $\dfrac{5\pi}{6}-\left(-\dfrac{5\pi}{6}\right)=\dfrac{10\pi}{6}=\dfrac{5\pi}{3}\approx5{,}235\,988$. L'arrondi à $10^{-3}$ près est $5{,}236$.

> **Conclusion.** La longueur vaut $\dfrac{5\pi}{3}\approx\boxed{5.236}$.`,
    r`**Étape 1 — Vérifier les deux premières propositions.**
Pour tout réel $x$, $\cos x\le1$. Si $a=2>1$, l'inéquation $\cos x\ge2$ n'a donc aucune solution : A est vraie. Si $a=2$, tout réel vérifie $\cos x\le2$, donc sur $[-\pi\,;\,\pi]$ l'ensemble des solutions est $[-\pi\,;\,\pi]$ : B est vraie.
**Étape 2 — Vérifier la proposition C.**
$\cos x\ge1\iff\cos x=1$ car $\cos x\le1$. Sur $[-\pi\,;\,\pi]$, la seule solution de $\cos x=1$ est $x=0$ : l'ensemble des solutions est $\{0\}$. C est vraie.
**Étape 3 — Vérifier la proposition D.**
$\cos x\le-1\iff\cos x=-1$ car $\cos x\ge-1$. Or $\cos(-\pi)=\cos\pi=-1$ : les réels $-\pi$ et $\pi$ sont solutions. L'ensemble des solutions n'est donc pas vide (il vaut $\{-\pi\,;\,\pi\}$). D est fausse.

> **Conclusion.** La proposition A est vraie, la proposition B est vraie et la proposition C est vraie ; la proposition D est fausse.`,
    r`**Étape 1 — Lire $\cos x=-1$ sur le cercle.**
$\cos x=-1$ signifie que $M(x)$ a pour abscisse $-1$. Le seul point du cercle d'abscisse $-1$ est le point $(-1\,;\,0)$, associé aux réels $x=\pi+2k\pi$, $k\in\mathbb{Z}$.
**Étape 2 — Restreindre à $[-\pi\,;\,\pi]$.**
Pour $k=0$, $x=\pi$ appartient à $[-\pi\,;\,\pi]$. Pour $k=-1$, $x=\pi-2\pi=-\pi$ appartient aussi à $[-\pi\,;\,\pi]$. Pour $k=1$, $x=3\pi>\pi$ ; pour $k=-2$, $x=-3\pi<-\pi$.
**Étape 3 — Compter.**
Les solutions dans $[-\pi\,;\,\pi]$ sont $-\pi$ et $\pi$ : il y en a exactement deux, situées aux deux bornes de l'intervalle.

> **Conclusion.** On obtient $\boxed{2}$ solutions, donc la réponse est « 2 ».`,
    r`**Étape 1 — Déterminer l'angle de référence.**
On cherche $\alpha\in]0\,;\,\pi[$ tel que $\cos\alpha=-\dfrac12$. Comme $\cos\dfrac{\pi}{3}=\dfrac12$, on a $\cos\left(\pi-\dfrac{\pi}{3}\right)=\cos\dfrac{2\pi}{3}=-\dfrac12$. Donc $\alpha=\dfrac{2\pi}{3}$.
**Étape 2 — Appliquer la règle $\cos x\le a$.**
Sur $[-\pi\,;\,\pi]$, $\cos x\le a\iff x\in[-\pi\,;\,-\alpha]\cup[\alpha\,;\,\pi]$. Ici l'ensemble solution est donc $\left[-\pi\,;\,-\dfrac{2\pi}{3}\right]\cup\left[\dfrac{2\pi}{3}\,;\,\pi\right]$.
**Étape 3 — Contrôler et écarter les distracteurs.**
En $x=\pi$, $\cos\pi=-1\le-\dfrac12$ : $\pi$ doit être dans l'ensemble. En $x=0$, $\cos0=1>-\dfrac12$ : $0$ doit être exclu. Les intervalles $\left[-\dfrac{2\pi}{3}\,;\,\dfrac{2\pi}{3}\right]$, $\left[-\dfrac{\pi}{3}\,;\,\dfrac{\pi}{3}\right]$ contiennent $0$, et $\left[-\pi\,;\,-\dfrac{\pi}{3}\right]\cup\left[\dfrac{\pi}{3}\,;\,\pi\right]$ correspond à $\cos x\le\dfrac12$ (trop large).

> **Conclusion.** La bonne réponse est la proposition C : « $\left[-\pi\,;\,-\dfrac{2\pi}{3}\right]\cup\left[\dfrac{2\pi}{3}\,;\,\pi\right]$ ».`,
    r`**Étape 1 — Trouver l'angle de référence.**
On résout $\cos x=\dfrac{\sqrt2}{2}$ sur $[0\,;\,\pi]$ : $\cos\dfrac{\pi}{4}=\dfrac{\sqrt2}{2}$, donc $\alpha=\dfrac{\pi}{4}$. Par parité, les solutions sur $[-\pi\,;\,\pi]$ sont $-\dfrac{\pi}{4}$ et $\dfrac{\pi}{4}$.
**Étape 2 — Écrire l'ensemble solution.**
$\cos x\le\dfrac{\sqrt2}{2}$ sur $[-\pi\,;\,\pi]$ correspond aux points du cercle situés à gauche ou sur la droite $X=\dfrac{\sqrt2}{2}$ : $S=\left[-\pi\,;\,-\dfrac{\pi}{4}\right]\cup\left[\dfrac{\pi}{4}\,;\,\pi\right]$.
**Étape 3 — Calculer la longueur totale et arrondir.**
Chaque intervalle a pour longueur $\pi-\dfrac{\pi}{4}=\dfrac{3\pi}{4}$. La longueur totale vaut donc $2\times\dfrac{3\pi}{4}=\dfrac{3\pi}{2}\approx4{,}712\,389$. L'arrondi à $10^{-3}$ près est $4{,}712$.

> **Conclusion.** La longueur totale vaut $\dfrac{3\pi}{2}\approx\boxed{4.712}$.`,
    r`**Étape 1 — Vérifier les propositions A et C.**
Soit $\alpha\in]0\,;\,\pi[$ tel que $\cos\alpha=a$. Comme $\cos$ est paire, $\cos(-\alpha)=a$ et $\cos$ décroît sur $[0\,;\,\pi]$ : l'équation $\cos x=a$ admet exactement $-\alpha$ et $\alpha$ comme solutions dans $[-\pi\,;\,\pi]$. C est vraie.
Pour $x\in[-\alpha\,;\,\alpha]$, $\cos x\ge\cos\alpha=a$ (le cosinus est maximal en $0$) ; hors de cet intervalle, $\cos x<a$. Donc $\cos x\ge a\iff x\in[-\alpha\,;\,\alpha]$. A est vraie.
**Étape 2 — Vérifier la proposition B.**
Comme les solutions de $\cos x=a$ sont $-\alpha$ et $\alpha$, l'ensemble $\cos x\le a$ est le complémentaire de $]-\alpha\,;\,\alpha[$ dans $[-\pi\,;\,\pi]$ en y rajoutant les bornes $-\alpha$ et $\alpha$, où $\cos x=a$. Ainsi $\cos x\le a\iff x\in[-\pi\,;\,-\alpha]\cup[\alpha\,;\,\pi]$. B est vraie.
**Étape 3 — Vérifier la proposition D.**
Elle échange $\le$ et $\ge$ : sur $[-\alpha\,;\,\alpha]$, on a $\cos x\ge a$ et non $\cos x\le a$ (sauf si $a=\pm1$). Par exemple pour $a=\dfrac12$, $\alpha=\dfrac{\pi}{3}$ et $x=0$ donne $\cos0=1>\dfrac12$. D est fausse.

> **Conclusion.** La proposition A est vraie, la proposition B est vraie et la proposition C est vraie ; la proposition D est fausse.`,
    r`**Étape 1 — Interpréter sur le cercle.**
L'abscisse de $M(\pi-x)$ est $\cos(\pi-x)$. Les points $M(x)$ et $M(\pi-x)$ sont symétriques par rapport à l'axe des ordonnées : ils ont donc des abscisses opposées.
**Étape 2 — Conclure.**
On obtient $\cos(\pi-x)=-\cos x$ pour tout réel $x$.
**Étape 3 — Vérifier sur un exemple.**
Pour $x=\dfrac{\pi}{6}$ : $\pi-x=\dfrac{5\pi}{6}$ et $\cos\dfrac{5\pi}{6}=-\dfrac{\sqrt3}{2}=-\cos\dfrac{\pi}{6}$. Pour $x=\dfrac{\pi}{2}$ : $\cos\dfrac{\pi}{2}=0$ et $-\cos\dfrac{\pi}{2}=0$. La formule est bien vérifiée.

> **Conclusion.** On obtient $\cos(\pi-x)=\boxed{-\cos x}$, soit $\text{-cos(x)}$.`,
    r`**Étape 1 — Résoudre l'équation $\cos x=\dfrac12$.**
Sur $[-\pi\,;\,\pi]$, les solutions de $\cos x=\dfrac12$ sont $-\dfrac{\pi}{3}$ et $\dfrac{\pi}{3}$ (par parité, car $\cos\dfrac{\pi}{3}=\dfrac12$).
**Étape 2 — Tenir compte de l'inégalité stricte.**
$\cos x>\dfrac12$ correspond aux points du cercle situés strictement à droite de la droite d'équation $X=\dfrac12$. Les bornes $-\dfrac{\pi}{3}$ et $\dfrac{\pi}{3}$ sont donc exclues, et l'ensemble solution est $\left]-\dfrac{\pi}{3}\,;\,\dfrac{\pi}{3}\right[$.
**Étape 3 — Écarter les distracteurs.**
$\left[-\dfrac{\pi}{3}\,;\,\dfrac{\pi}{3}\right]$ inclut à tort les bornes ; $\left]-\pi\,;\,-\dfrac{\pi}{3}\right[\cup\left]\dfrac{\pi}{3}\,;\,\pi\right[$ correspond à $\cos x<\dfrac12$ ; $\left]-\dfrac{\pi}{6}\,;\,\dfrac{\pi}{6}\right[$ correspondrait à $\cos x>\dfrac{\sqrt3}{2}$. On contrôle qu'en $x=0$, $\cos0=1>\dfrac12$.

> **Conclusion.** La bonne réponse est la proposition D : « $\left]-\dfrac{\pi}{3}\,;\,\dfrac{\pi}{3}\right[$ ».`,
    r`**Étape 1 — Isoler le cosinus.**
$2\cos x-\sqrt2\ge0\iff2\cos x\ge\sqrt2\iff\cos x\ge\dfrac{\sqrt2}{2}$, car on divise par $2>0$ sans changer le sens de l'inégalité.
**Étape 2 — Résoudre sur $[-\pi\,;\,\pi]$.**
L'angle de référence est $\alpha=\dfrac{\pi}{4}$ car $\cos\dfrac{\pi}{4}=\dfrac{\sqrt2}{2}$. La règle $\cos x\ge a$ donne $S=[-\alpha\,;\,\alpha]=\left[-\dfrac{\pi}{4}\,;\,\dfrac{\pi}{4}\right]$. Ainsi $a=-\dfrac{\pi}{4}$ et $b=\dfrac{\pi}{4}$.
**Étape 3 — Arrondir $b$.**
$b=\dfrac{\pi}{4}\approx\dfrac{3{,}141\,592\,65}{4}=0{,}785\,398$. L'arrondi à $10^{-3}$ près est $0{,}785$.

> **Conclusion.** On obtient $b=\dfrac{\pi}{4}\approx\boxed{0.785}$.`,
    r`**Étape 1 — Vérifier les propositions A et B.**
Pour $a=\dfrac12$, $\alpha=\dfrac{\pi}{3}$ : $\cos x\le\dfrac12\iff x\in\left[-\pi\,;\,-\dfrac{\pi}{3}\right]\cup\left[\dfrac{\pi}{3}\,;\,\pi\right]$. A est vraie. Pour $a=-\dfrac{\sqrt2}{2}$, l'angle de référence est $\alpha=\dfrac{3\pi}{4}$ (car $\cos\dfrac{3\pi}{4}=-\dfrac{\sqrt2}{2}$), donc $\cos x\ge-\dfrac{\sqrt2}{2}\iff x\in\left[-\dfrac{3\pi}{4}\,;\,\dfrac{3\pi}{4}\right]$. B est vraie.
**Étape 2 — Vérifier la proposition C.**
$\cos x=0$ pour $x=-\dfrac{\pi}{2}$ et $x=\dfrac{\pi}{2}$. Sur $[-\pi\,;\,\pi]$, $\cos x<0$ de part et d'autre : en $-\pi$ et $\pi$, $\cos(\pm\pi)=-1<0$, donc les bornes sont incluses ; l'ensemble est $\left[-\pi\,;\,-\dfrac{\pi}{2}\right[\cup\left]\dfrac{\pi}{2}\,;\,\pi\right]$. C est vraie.
**Étape 3 — Vérifier la proposition D.**
$\cos x\ge\dfrac{\sqrt3}{2}\iff x\in\left[-\dfrac{\pi}{6}\,;\,\dfrac{\pi}{6}\right]$ et non $\left[-\dfrac{\pi}{3}\,;\,\dfrac{\pi}{3}\right]$ : en $x=\dfrac{\pi}{4}$, $\cos\dfrac{\pi}{4}=\dfrac{\sqrt2}{2}\approx0{,}707<\dfrac{\sqrt3}{2}\approx0{,}866$. D est fausse.

> **Conclusion.** La proposition A est vraie, la proposition B est vraie et la proposition C est vraie ; la proposition D est fausse.`,
    r`**Étape 1 — Interpréter sur le cercle.**
L'angle $\dfrac{\pi}{2}-x$ est le complémentaire de $x$ : les points $M\left(\dfrac{\pi}{2}-x\right)$ et $M(x)$ sont symétriques par rapport à la droite d'équation $y=x$. Cette symétrie échange abscisse et ordonnée.
**Étape 2 — Conclure.**
L'abscisse de $M\left(\dfrac{\pi}{2}-x\right)$, qui est $\cos\left(\dfrac{\pi}{2}-x\right)$, est donc égale à l'ordonnée de $M(x)$, qui est $\sin x$.
**Étape 3 — Vérifier.**
Pour $x=0$ : $\cos\dfrac{\pi}{2}=0=\sin0$. Pour $x=\dfrac{\pi}{2}$ : $\cos0=1=\sin\dfrac{\pi}{2}$. Pour $x=\dfrac{\pi}{6}$ : $\cos\dfrac{\pi}{3}=\dfrac12=\sin\dfrac{\pi}{6}$. La relation est vérifiée.

> **Conclusion.** On obtient $\cos\left(\dfrac{\pi}{2}-x\right)=\boxed{\sin x}$, soit $\text{sin(x)}$.`,
    r`**Étape 1 — Résoudre la première inéquation.**
$\cos x\ge\dfrac12\iff x\in\left[-\dfrac{\pi}{3}\,;\,\dfrac{\pi}{3}\right]$ sur $[-\pi\,;\,\pi]$, car $\cos\dfrac{\pi}{3}=\dfrac12$ et $\cos$ est paire.
**Étape 2 — Résoudre la seconde inéquation.**
Comme $\cos\dfrac{\pi}{4}=\dfrac{\sqrt2}{2}$, les solutions de $\cos x=\dfrac{\sqrt2}{2}$ sur $[-\pi\,;\,\pi]$ sont $-\dfrac{\pi}{4}$ et $\dfrac{\pi}{4}$. L'inéquation $\cos x\le\dfrac{\sqrt2}{2}$ correspond à l'extérieur de l'intervalle $\left]-\dfrac{\pi}{4}\,;\,\dfrac{\pi}{4}\right[$ : $x\in\left[-\pi\,;\,-\dfrac{\pi}{4}\right]\cup\left[\dfrac{\pi}{4}\,;\,\pi\right]$.
**Étape 3 — Intersecter les deux ensembles.**
Sur $[0\,;\,\pi]$, $\left[0\,;\,\dfrac{\pi}{3}\right]\cap\left[\dfrac{\pi}{4}\,;\,\pi\right]=\left[\dfrac{\pi}{4}\,;\,\dfrac{\pi}{3}\right]$. Par parité, on obtient la partie symétrique $\left[-\dfrac{\pi}{3}\,;\,-\dfrac{\pi}{4}\right]$. L'ensemble solution est donc $\left[-\dfrac{\pi}{3}\,;\,-\dfrac{\pi}{4}\right]\cup\left[\dfrac{\pi}{4}\,;\,\dfrac{\pi}{3}\right]$. On contrôle en $x=\dfrac{\pi}{3}$ : $\cos\dfrac{\pi}{3}=\dfrac12$ convient ; en $x=\dfrac{\pi}{6}$, $\cos\dfrac{\pi}{6}=\dfrac{\sqrt3}{2}>\dfrac{\sqrt2}{2}$ ne convient pas.

> **Conclusion.** La bonne réponse est la proposition B : « $\left[-\dfrac{\pi}{3}\,;\,-\dfrac{\pi}{4}\right]\cup\left[\dfrac{\pi}{4}\,;\,\dfrac{\pi}{3}\right]$ ».`,
    r`**Étape 1 — Trouver les deux solutions.**
Sur $[-\pi\,;\,\pi]$, $\cos x=\dfrac12\iff x=-\dfrac{\pi}{3}$ ou $x=\dfrac{\pi}{3}$, car $\cos\dfrac{\pi}{3}=\dfrac12$ et $\cos$ est paire.
**Étape 2 — Calculer leur produit.**
Le produit vaut $\left(-\dfrac{\pi}{3}\right)\times\dfrac{\pi}{3}=-\dfrac{\pi^2}{9}$.
**Étape 3 — Arrondir.**
On a $\pi^2\approx9{,}869\,604$, donc $-\dfrac{\pi^2}{9}\approx-1{,}096\,623$. L'arrondi à $10^{-3}$ près est $-1{,}097$.

> **Conclusion.** Le produit vaut $-\dfrac{\pi^2}{9}\approx\boxed{-1.097}$.`,
    r`**Étape 1 — Résoudre la condition sur le cosinus.**
$\cos x\le-\dfrac12\iff x\in\left[-\pi\,;\,-\dfrac{2\pi}{3}\right]\cup\left[\dfrac{2\pi}{3}\,;\,\pi\right]$ sur $[-\pi\,;\,\pi]$, car $\cos\dfrac{2\pi}{3}=-\dfrac12$.
**Étape 2 — Résoudre la condition sur le sinus.**
$\sin x\ge0\iff x\in[0\,;\,\pi]$ sur $[-\pi\,;\,\pi]$ : ce sont les points du cercle situés dans le demi-plan supérieur.
**Étape 3 — Intersecter.**
L'ensemble $\left[-\pi\,;\,-\dfrac{2\pi}{3}\right]\cup\left[\dfrac{2\pi}{3}\,;\,\pi\right]$ coupé par $[0\,;\,\pi]$ donne $\left[\dfrac{2\pi}{3}\,;\,\pi\right]$. On contrôle en $x=\dfrac{5\pi}{6}$ : $\cos\dfrac{5\pi}{6}=-\dfrac{\sqrt3}{2}\le-\dfrac12$ et $\sin\dfrac{5\pi}{6}=\dfrac12\ge0$. En $x=-\pi$, $\sin(-\pi)=0$ mais $\cos(-\pi)=-1$ : $-\pi$ est exclu par la seconde condition. Les distracteurs oublient l'une des conditions.

> **Conclusion.** La bonne réponse est la proposition A : « $\left[\dfrac{2\pi}{3}\,;\,\pi\right]$ ».`,
    r`**Étape 1 — Simplifier la condition $f(x)\ge0$.**
$2\cos x-1\ge0\iff\cos x\ge\dfrac12\iff x\in\left[-\dfrac{\pi}{3}\,;\,\dfrac{\pi}{3}\right]$ sur $[-\pi\,;\,\pi]$.
**Étape 2 — Traduire la seconde condition.**
$\sin x\ge0\iff x\in[0\,;\,\pi]$ sur $[-\pi\,;\,\pi]$.
**Étape 3 — Intersecter, calculer la longueur et arrondir.**
$S=\left[-\dfrac{\pi}{3}\,;\,\dfrac{\pi}{3}\right]\cap[0\,;\,\pi]=\left[0\,;\,\dfrac{\pi}{3}\right]$. Sa longueur vaut $\dfrac{\pi}{3}\approx1{,}047\,198$. L'arrondi à $10^{-3}$ près est $1{,}047$. On contrôle que $x=\dfrac{\pi}{6}$ convient : $2\cos\dfrac{\pi}{6}-1=\sqrt3-1>0$ et $\sin\dfrac{\pi}{6}>0$.

> **Conclusion.** La longueur de $S$ vaut $\dfrac{\pi}{3}\approx\boxed{1.047}$.`,
  ],
  "tle-trigonometrie-inequations-s2": [
    r`**Étape 1 — Lire l'inéquation sur le cercle.**
$\sin x\ge0$ signifie que le point $M(x)$ a une ordonnée positive ou nulle, c'est-à-dire qu'il est situé dans le demi-plan supérieur ou sur l'axe des abscisses.
**Étape 2 — Restreindre à $[-\pi\,;\,\pi]$.**
Sur $[-\pi\,;\,0[$, le sinus est strictement négatif ; en $-\pi$ et en $0$, il est nul. Sur $[0\,;\,\pi]$, le point $M(x)$ reste dans le demi-plan supérieur et $\sin x\ge0$. L'ensemble solution est donc $[0\,;\,\pi]$.
**Étape 3 — Écarter les distracteurs.**
$[-\pi\,;\,0]$ correspond à $\sin x\le0$ ; $\left[-\dfrac{\pi}{2}\,;\,\dfrac{\pi}{2}\right]$ correspond à $\cos x\ge0$ ; $\left[\dfrac{\pi}{2}\,;\,\pi\right]$ est incomplet (il manque $\left[0\,;\,\dfrac{\pi}{2}\right[$). On vérifie qu'en $x=\dfrac{\pi}{2}$, $\sin\dfrac{\pi}{2}=1\ge0$.

> **Conclusion.** La bonne réponse est la proposition B : « $[0\,;\,\pi]$ ».`,
    r`**Étape 1 — Trouver les solutions de l'équation.**
Sur $[0\,;\,\pi]$, l'équation $\sin x=\dfrac12$ a pour solution $x=\dfrac{\pi}{6}$ (valeur remarquable) et son supplémentaire $x=\pi-\dfrac{\pi}{6}=\dfrac{5\pi}{6}$, car $\sin(\pi-x)=\sin x$. Sur $[-\pi\,;\,0[$, le sinus est négatif, donc aucune solution. Les deux solutions sont $\dfrac{\pi}{6}$ et $\dfrac{5\pi}{6}$.
**Étape 2 — Sélectionner la plus petite.**
La plus petite est $\dfrac{\pi}{6}$.
**Étape 3 — Arrondir.**
$\dfrac{\pi}{6}\approx\dfrac{3{,}141\,592\,65}{6}\approx0{,}523\,599$. L'arrondi à $10^{-3}$ près est $0{,}524$.

> **Conclusion.** La plus petite solution vaut $\dfrac{\pi}{6}\approx\boxed{0.524}$.`,
    r`**Étape 1 — Lire $\sin x=1$ sur le cercle.**
$\sin x=1$ signifie que $M(x)$ a pour ordonnée $1$. Le seul point du cercle d'ordonnée $1$ est le point $(0\,;\,1)$, associé aux réels $x=\dfrac{\pi}{2}+2k\pi$, $k\in\mathbb{Z}$.
**Étape 2 — Restreindre à $[-\pi\,;\,\pi]$.**
Pour $k=0$, $x=\dfrac{\pi}{2}$ appartient à $[-\pi\,;\,\pi]$. Pour $k=1$, $x=\dfrac{\pi}{2}+2\pi=\dfrac{5\pi}{2}>\pi$ ; pour $k=-1$, $x=\dfrac{\pi}{2}-2\pi=-\dfrac{3\pi}{2}<-\pi$. Les bornes $-\pi$ et $\pi$ donnent $\sin(\pm\pi)=0\ne1$.
**Étape 3 — Compter.**
L'équation admet une unique solution dans $[-\pi\,;\,\pi]$ : $x=\dfrac{\pi}{2}$.

> **Conclusion.** On obtient $\boxed{1}$ solution, donc la réponse est « 1 ».`,
    r`**Étape 1 — Interpréter géométriquement.**
Les points $M(x)$ et $M(\pi-x)$ sont symétriques par rapport à l'axe des ordonnées : ils ont la même ordonnée et des abscisses opposées. L'ordonnée de $M(\pi-x)$ est $\sin(\pi-x)$, celle de $M(x)$ est $\sin x$.
**Étape 2 — Conclure.**
On obtient $\sin(\pi-x)=\sin x$ pour tout réel $x$.
**Étape 3 — Vérifier sur des exemples.**
Pour $x=\dfrac{\pi}{6}$ : $\sin\dfrac{5\pi}{6}=\dfrac12=\sin\dfrac{\pi}{6}$. Pour $x=\dfrac{\pi}{2}$ : $\sin\dfrac{\pi}{2}=1=\sin\dfrac{\pi}{2}$. Pour $x=\dfrac{2\pi}{3}$ : $\sin\dfrac{\pi}{3}=\dfrac{\sqrt3}{2}=\sin\dfrac{2\pi}{3}$. La formule est bien vérifiée.

> **Conclusion.** On obtient $\sin(\pi-x)=\boxed{\sin x}$, soit $\text{sin(x)}$.`,
    r`**Étape 1 — Déterminer l'angle de référence.**
Ici $a=\dfrac{\sqrt3}{2}\in]0\,;\,1[$. L'unique $\beta\in\left]0\,;\,\dfrac{\pi}{2}\right[$ tel que $\sin\beta=\dfrac{\sqrt3}{2}$ est $\beta=\dfrac{\pi}{3}$.
**Étape 2 — Appliquer la règle $\sin x\ge a$ pour $a>0$.**
Les solutions de $\sin x=a$ dans $[-\pi\,;\,\pi]$ sont $\beta$ et $\pi-\beta$, soit $\dfrac{\pi}{3}$ et $\dfrac{2\pi}{3}$. Entre ces deux angles, le point $M(x)$ reste au-dessus de la droite horizontale d'équation $y=\dfrac{\sqrt3}{2}$. L'ensemble solution est donc $\left[\dfrac{\pi}{3}\,;\,\dfrac{2\pi}{3}\right]$.
**Étape 3 — Écarter les distracteurs et contrôler.**
$\left[\dfrac{\pi}{6}\,;\,\dfrac{5\pi}{6}\right]$ correspond à $\sin x\ge\dfrac12$ ; $\left[-\dfrac{2\pi}{3}\,;\,-\dfrac{\pi}{3}\right]$ à $\sin x\le-\dfrac{\sqrt3}{2}$ ; le dernier intervalle est incomplet. En $x=\dfrac{\pi}{2}$, $\sin\dfrac{\pi}{2}=1\ge\dfrac{\sqrt3}{2}$, ce qui confirme l'ensemble trouvé.

> **Conclusion.** La bonne réponse est la proposition A : « $\left[\dfrac{\pi}{3}\,;\,\dfrac{2\pi}{3}\right]$ ».`,
    r`**Étape 1 — Résoudre $\sin x=-\dfrac{\sqrt3}{2}$ sur $[-\pi\,;\,\pi]$.**
On sait que $\sin\dfrac{\pi}{3}=\dfrac{\sqrt3}{2}$. Par imparité, $\sin\left(-\dfrac{\pi}{3}\right)=-\dfrac{\sqrt3}{2}$. L'autre solution est $x=-\pi+\dfrac{\pi}{3}=-\dfrac{2\pi}{3}$ : en effet $\sin\left(-\dfrac{2\pi}{3}\right)=-\sin\dfrac{2\pi}{3}=-\dfrac{\sqrt3}{2}$.
**Étape 2 — Écrire l'ensemble solution.**
Les points du cercle situés au-dessus ou sur la droite d'équation $y=-\dfrac{\sqrt3}{2}$ correspondent aux angles extérieurs à l'arc $\left]-\dfrac{2\pi}{3}\,;\,-\dfrac{\pi}{3}\right[$. Donc $S=\left[-\pi\,;\,-\dfrac{2\pi}{3}\right]\cup\left[-\dfrac{\pi}{3}\,;\,\pi\right]$.
**Étape 3 — Calculer la longueur totale et arrondir.**
Les longueurs sont $\dfrac{\pi}{3}$ et $\dfrac{4\pi}{3}$, de somme $\dfrac{5\pi}{3}\approx5{,}235\,988$. L'arrondi à $10^{-3}$ près est $5{,}236$.

> **Conclusion.** La longueur vaut $\dfrac{5\pi}{3}\approx\boxed{5.236}$.`,
    r`**Étape 1 — Vérifier les deux premières propositions.**
Pour tout réel $x$, $-1\le\sin x\le1$. Donc $\sin x\ge2$ n'a aucune solution : A est vraie. De même $\sin x\le-2$ n'a aucune solution : B est vraie.
**Étape 2 — Vérifier la proposition C.**
$\sin x\ge1\iff\sin x=1$ puisque $\sin x\le1$. Sur $[-\pi\,;\,\pi]$, la seule solution de $\sin x=1$ est $x=\dfrac{\pi}{2}$. L'ensemble des solutions de $\sin x\ge1$ est donc $\left\{\dfrac{\pi}{2}\right\}$ : C est vraie.
**Étape 3 — Vérifier la proposition D.**
L'équation $\sin x=-1$ admet au moins la solution $x=-\dfrac{\pi}{2}$ dans $[-\pi\,;\,\pi]$, car $\sin\left(-\dfrac{\pi}{2}\right)=-1$. La proposition D est donc fausse.

> **Conclusion.** La proposition A est vraie, la proposition B est vraie et la proposition C est vraie ; la proposition D est fausse.`,
    r`**Étape 1 — Lire $\sin x=0$ sur le cercle.**
$\sin x=0$ signifie que $M(x)$ a pour ordonnée $0$. Les points du cercle d'ordonnée nulle sont $(1\,;\,0)$ et $(-1\,;\,0)$, associés aux réels $x=k\pi$, $k\in\mathbb{Z}$.
**Étape 2 — Restreindre à $[-\pi\,;\,\pi]$.**
Pour $k=-1$, $x=-\pi$ ; pour $k=0$, $x=0$ ; pour $k=1$, $x=\pi$. Ces trois valeurs appartiennent à $[-\pi\,;\,\pi]$. Pour $k=2$, $x=2\pi>\pi$ ; pour $k=-2$, $x=-2\pi<-\pi$.
**Étape 3 — Compter.**
L'équation admet exactement trois solutions dans $[-\pi\,;\,\pi]$ : $-\pi$, $0$ et $\pi$, situées aux deux bornes et en $0$.

> **Conclusion.** On obtient $\boxed{3}$ solutions, donc la réponse est « 3 ».`,
    r`**Étape 1 — Résoudre l'équation $\sin x=-\dfrac12$ sur $[-\pi\,;\,\pi]$.**
On sait que $\sin\left(-\dfrac{\pi}{6}\right)=-\dfrac12$. L'autre solution de $[-\pi\,;\,\pi]$ est $x=-\pi+\dfrac{\pi}{6}=-\dfrac{5\pi}{6}$ : en effet $\sin\left(-\dfrac{5\pi}{6}\right)=-\sin\dfrac{5\pi}{6}=-\dfrac12$.
**Étape 2 — Lire l'inéquation sur le cercle.**
Les points du cercle situés en dessous ou sur la droite d'équation $y=-\dfrac12$ correspondent aux angles compris entre $-\dfrac{5\pi}{6}$ et $-\dfrac{\pi}{6}$. L'ensemble solution est donc $\left[-\dfrac{5\pi}{6}\,;\,-\dfrac{\pi}{6}\right]$.
**Étape 3 — Contrôler et écarter les distracteurs.**
En $x=-\dfrac{\pi}{2}$, $\sin\left(-\dfrac{\pi}{2}\right)=-1\le-\dfrac12$ : $-\dfrac{\pi}{2}$ doit appartenir à l'ensemble, ce qui exclut $\left[-\dfrac{\pi}{3}\,;\,-\dfrac{\pi}{6}\right]$ et $\left[-\dfrac{2\pi}{3}\,;\,-\dfrac{\pi}{3}\right]$ (qui correspond à $\sin x\le-\dfrac{\sqrt3}{2}$). $\left[\dfrac{\pi}{6}\,;\,\dfrac{5\pi}{6}\right]$ est l'ensemble où $\sin x\ge\dfrac12$.

> **Conclusion.** La bonne réponse est la proposition C : « $\left[-\dfrac{5\pi}{6}\,;\,-\dfrac{\pi}{6}\right]$ ».`,
    r`**Étape 1 — Résoudre $\sin x=\dfrac{\sqrt2}{2}$ sur $[-\pi\,;\,\pi]$.**
Sur $[0\,;\,\pi]$, les solutions sont $\dfrac{\pi}{4}$ et $\pi-\dfrac{\pi}{4}=\dfrac{3\pi}{4}$. Sur $[-\pi\,;\,0[$, le sinus est négatif, donc il n'y a pas d'autre solution.
**Étape 2 — Écrire l'ensemble solution.**
Les points du cercle situés en dessous ou sur la droite d'équation $y=\dfrac{\sqrt2}{2}$ correspondent aux angles extérieurs à l'arc $\left]\dfrac{\pi}{4}\,;\,\dfrac{3\pi}{4}\right[$. Ainsi $S=\left[-\pi\,;\,\dfrac{\pi}{4}\right]\cup\left[\dfrac{3\pi}{4}\,;\,\pi\right]$.
**Étape 3 — Calculer la longueur totale et arrondir.**
Les longueurs sont $\dfrac{\pi}{4}-(-\pi)=\dfrac{5\pi}{4}$ et $\pi-\dfrac{3\pi}{4}=\dfrac{\pi}{4}$, de somme $\dfrac{6\pi}{4}=\dfrac{3\pi}{2}\approx4{,}712\,389$. L'arrondi à $10^{-3}$ près est $4{,}712$.

> **Conclusion.** La longueur totale vaut $\dfrac{3\pi}{2}\approx\boxed{4.712}$.`,
    r`**Étape 1 — Vérifier les propositions A et C.**
Comme $a\in]0\,;\,1[$ et $\cos\beta>0$, on a $\sin(\pi-\beta)=\sin\beta=a$. L'équation $\sin x=a$ admet donc $x=\beta$ et $x=\pi-\beta$ comme solutions dans $[-\pi\,;\,\pi]$ ; sur $[-\pi\,;\,0[$, le sinus est strictement négatif donc aucune autre solution. C est vraie.
Sur $[\beta\,;\,\pi-\beta]$, le point $M(x)$ reste au-dessus de la droite $y=a$, donc $\sin x\ge a$ ; hors de cet intervalle, $\sin x<a$. A est vraie.
**Étape 2 — Vérifier la proposition B.**
Le complémentaire de $[\beta\,;\,\pi-\beta]$ dans $[-\pi\,;\,\pi]$ est $[-\pi\,;\,\beta[\cup]\pi-\beta\,;\,\pi]$, et les bornes vérifient $\sin x=a$ ; en les ajoutant, $\sin x\le a\iff x\in[-\pi\,;\,\beta]\cup[\pi-\beta\,;\,\pi]$. B est vraie.
**Étape 3 — Vérifier la proposition D.**
Elle échange $\le$ et $\ge$ : sur $[\beta\,;\,\pi-\beta]$, on a $\sin x\ge a$, pas $\sin x\le a$. Par exemple pour $a=\dfrac12$, $\beta=\dfrac{\pi}{6}$ et $x=\dfrac{\pi}{2}$ donne $\sin\dfrac{\pi}{2}=1>\dfrac12$. D est fausse.

> **Conclusion.** La proposition A est vraie, la proposition B est vraie et la proposition C est vraie ; la proposition D est fausse.`,
    r`**Étape 1 — Utiliser la périodicité.**
La fonction $\sin$ est périodique de période $2\pi$ : pour tout réel $x$, $\sin(x+2\pi)=\sin x$.
**Étape 2 — Conclure.**
On obtient donc $\sin(2\pi+x)=\sin x$ pour tout réel $x$.
**Étape 3 — Vérifier sur des exemples.**
Pour $x=0$ : $\sin(2\pi)=0=\sin0$. Pour $x=\dfrac{\pi}{2}$ : $\sin\left(\dfrac{5\pi}{2}\right)=\sin\dfrac{\pi}{2}=1$. Pour $x=\dfrac{\pi}{6}$ : $\sin\dfrac{13\pi}{6}=\sin\left(2\pi+\dfrac{\pi}{6}\right)=\dfrac12$. La relation est cohérente.

> **Conclusion.** On obtient $\sin(2\pi+x)=\boxed{\sin x}$, soit $\text{sin(x)}$.`,
    r`**Étape 1 — Résoudre $\sin x=-\dfrac{\sqrt2}{2}$ sur $[-\pi\,;\,\pi]$.**
On sait que $\sin\dfrac{\pi}{4}=\dfrac{\sqrt2}{2}$, donc par imparité $\sin\left(-\dfrac{\pi}{4}\right)=-\dfrac{\sqrt2}{2}$. L'autre solution est $x=-\pi+\dfrac{\pi}{4}=-\dfrac{3\pi}{4}$, car $\sin\left(-\dfrac{3\pi}{4}\right)=-\sin\dfrac{3\pi}{4}=-\dfrac{\sqrt2}{2}$.
**Étape 2 — Lire l'inéquation sur le cercle.**
$\sin x\ge-\dfrac{\sqrt2}{2}$ correspond aux points du cercle situés au-dessus ou sur la droite d'équation $y=-\dfrac{\sqrt2}{2}$, donc aux angles extérieurs à l'arc $\left]-\dfrac{3\pi}{4}\,;\,-\dfrac{\pi}{4}\right[$. L'ensemble solution est $\left[-\pi\,;\,-\dfrac{3\pi}{4}\right]\cup\left[-\dfrac{\pi}{4}\,;\,\pi\right]$.
**Étape 3 — Contrôler et écarter les distracteurs.**
En $x=0$, $\sin0=0\ge-\dfrac{\sqrt2}{2}$ : $0$ doit appartenir à l'ensemble, ce qui élimine $\left[-\dfrac{3\pi}{4}\,;\,-\dfrac{\pi}{4}\right]$ ; en $x=-\dfrac{\pi}{2}$, $\sin\left(-\dfrac{\pi}{2}\right)=-1<-\dfrac{\sqrt2}{2}$ : $-\dfrac{\pi}{2}$ doit être exclu, ce qui élimine les deux autres options. Les bornes $-\pi$ et $\pi$ donnent $\sin(\pm\pi)=0\ge-\dfrac{\sqrt2}{2}$ et sont bien incluses.

> **Conclusion.** La bonne réponse est la proposition D : « $\left[-\pi\,;\,-\dfrac{3\pi}{4}\right]\cup\left[-\dfrac{\pi}{4}\,;\,\pi\right]$ ».`,
    r`**Étape 1 — Isoler le sinus.**
$2\sin x-1\le0\iff2\sin x\le1\iff\sin x\le\dfrac12$, car on divise par $2>0$ sans changer le sens de l'inégalité.
**Étape 2 — Résoudre sur $[-\pi\,;\,\pi]$.**
Les solutions de $\sin x=\dfrac12$ dans $[-\pi\,;\,\pi]$ sont $\dfrac{\pi}{6}$ et $\dfrac{5\pi}{6}$. D'après la règle $\sin x\le a$ pour $a>0$, l'ensemble solution est $S=\left[-\pi\,;\,\dfrac{\pi}{6}\right]\cup\left[\dfrac{5\pi}{6}\,;\,\pi\right]$.
**Étape 3 — Calculer la longueur totale et arrondir.**
La première longueur vaut $\dfrac{\pi}{6}-(-\pi)=\dfrac{7\pi}{6}$ ; la seconde vaut $\pi-\dfrac{5\pi}{6}=\dfrac{\pi}{6}$. La longueur totale est $\dfrac{8\pi}{6}=\dfrac{4\pi}{3}\approx4{,}188\,790$. L'arrondi à $10^{-3}$ près est $4{,}189$.

> **Conclusion.** La longueur totale vaut $\dfrac{4\pi}{3}\approx\boxed{4.189}$.`,
    r`**Étape 1 — Vérifier les propositions A et B.**
Pour $a=\dfrac12$, $\beta=\dfrac{\pi}{6}$ et $\pi-\beta=\dfrac{5\pi}{6}$ : $\sin x\ge\dfrac12\iff x\in\left[\dfrac{\pi}{6}\,;\,\dfrac{5\pi}{6}\right]$. A est vraie. Pour $a=-\dfrac{\sqrt3}{2}$, les solutions de $\sin x=-\dfrac{\sqrt3}{2}$ sont $-\dfrac{\pi}{3}$ et $-\dfrac{2\pi}{3}$, et $\sin x\le-\dfrac{\sqrt3}{2}\iff x\in\left[-\dfrac{2\pi}{3}\,;\,-\dfrac{\pi}{3}\right]$. B est vraie.
**Étape 2 — Vérifier la proposition C.**
Sur $[-\pi\,;\,\pi]$, $\sin x\ge0$ correspond aux points du demi-plan supérieur, soit $x\in[0\,;\,\pi]$. C est vraie.
**Étape 3 — Vérifier la proposition D.**
$\sin x\le\dfrac12$ ne se limite pas à $\left[\dfrac{5\pi}{6}\,;\,\pi\right]$ : sur $[-\pi\,;\,0]$, le sinus est négatif donc $\le\dfrac12$, et sur $\left[0\,;\,\dfrac{\pi}{6}\right]$, $\sin x\le\dfrac12$ aussi. L'ensemble complet est $\left[-\pi\,;\,\dfrac{\pi}{6}\right]\cup\left[\dfrac{5\pi}{6}\,;\,\pi\right]$. D est fausse.

> **Conclusion.** La proposition A est vraie, la proposition B est vraie et la proposition C est vraie ; la proposition D est fausse.`,
    r`**Étape 1 — Utiliser la parité et la périodicité.**
Pour tout réel $x$, la fonction $\sin$ est impaire et périodique de période $2\pi$. On peut écrire $x-\pi=-( \pi-x)$.
**Étape 2 — Simplifier.**
Ainsi $\sin(x-\pi)=-\sin(\pi-x)$. Or $\sin(\pi-x)=\sin x$ (points symétriques par rapport à l'axe des ordonnées). Donc $\sin(x-\pi)=-\sin x$.
**Étape 3 — Vérifier sur des exemples.**
Pour $x=0$ : $\sin(-\pi)=0=-\sin0$. Pour $x=\dfrac{\pi}{2}$ : $\sin\left(-\dfrac{\pi}{2}\right)=-1=-\sin\dfrac{\pi}{2}$. Pour $x=\dfrac{\pi}{6}$ : $\sin\left(-\dfrac{5\pi}{6}\right)=-\dfrac12=-\sin\dfrac{\pi}{6}$. La formule est cohérente.

> **Conclusion.** On obtient $\sin(x-\pi)=\boxed{-\sin x}$, soit $\text{-sin(x)}$.`,
    r`**Étape 1 — Résoudre l'équation $\sin x=\dfrac{\sqrt2}{2}$ sur $[-\pi\,;\,\pi]$.**
Sur $[0\,;\,\pi]$, les solutions sont $\dfrac{\pi}{4}$ et $\dfrac{3\pi}{4}$ (car $\sin\left(\pi-\dfrac{\pi}{4}\right)=\sin\dfrac{\pi}{4}$). Sur $[-\pi\,;\,0[$, le sinus est strictement négatif, donc $\sin x<\dfrac{\sqrt2}{2}$ y est toujours vrai.
**Étape 2 — Lire l'inéquation stricte sur le cercle.**
$\sin x<\dfrac{\sqrt2}{2}$ correspond aux points du cercle situés strictement en dessous de la droite d'équation $y=\dfrac{\sqrt2}{2}$. Les points d'ordonnée $\dfrac{\sqrt2}{2}$ sont exclus : les bornes $\dfrac{\pi}{4}$ et $\dfrac{3\pi}{4}$ sont donc ouvertes. En revanche $-\pi$ et $\pi$ donnent $\sin(\pm\pi)=0<\dfrac{\sqrt2}{2}$ et sont inclus. Ainsi $S=\left[-\pi\,;\,\dfrac{\pi}{4}\right[\cup\left]\dfrac{3\pi}{4}\,;\,\pi\right]$.
**Étape 3 — Écarter les distracteurs.**
$\left[\dfrac{\pi}{4}\,;\,\dfrac{3\pi}{4}\right]$ correspond à $\sin x\ge\dfrac{\sqrt2}{2}$. La troisième option contient $\dfrac{\pi}{2}$ à tort, or $\sin\dfrac{\pi}{2}=1>\dfrac{\sqrt2}{2}$. La quatrième exclut $\pi$ à tort, car $\sin\pi=0<\dfrac{\sqrt2}{2}$.

> **Conclusion.** La bonne réponse est la proposition A : « $\left[-\pi\,;\,\dfrac{\pi}{4}\right[\cup\left]\dfrac{3\pi}{4}\,;\,\pi\right]$ ».`,
    r`**Étape 1 — Trouver les deux solutions.**
Sur $[-\pi\,;\,\pi]$, les solutions de $\sin x=-\dfrac{\sqrt3}{2}$ sont $x=-\dfrac{\pi}{3}$ et $x=-\dfrac{2\pi}{3}$ : en effet $\sin\left(-\dfrac{\pi}{3}\right)=-\dfrac{\sqrt3}{2}$ et $\sin\left(-\dfrac{2\pi}{3}\right)=-\sin\dfrac{2\pi}{3}=-\dfrac{\sqrt3}{2}$. Sur $[0\,;\,\pi]$, le sinus est positif donc aucune autre solution.
**Étape 2 — Calculer leur produit.**
Le produit vaut $\left(-\dfrac{\pi}{3}\right)\times\left(-\dfrac{2\pi}{3}\right)=\dfrac{2\pi^2}{9}$.
**Étape 3 — Arrondir.**
On a $\pi^2\approx9{,}869\,604$, donc $\dfrac{2\pi^2}{9}\approx\dfrac{19{,}739\,208}{9}\approx2{,}193\,245$. L'arrondi à $10^{-3}$ près est $2{,}193$.

> **Conclusion.** Le produit vaut $\dfrac{2\pi^2}{9}\approx\boxed{2.193}$.`,
    r`**Étape 1 — Résoudre la condition sur le sinus.**
$\sin x\ge\dfrac{\sqrt2}{2}\iff x\in\left[\dfrac{\pi}{4}\,;\,\dfrac{3\pi}{4}\right]$ sur $[-\pi\,;\,\pi]$, car $\sin\dfrac{\pi}{4}=\dfrac{\sqrt2}{2}$ et $\sin\left(\pi-\dfrac{\pi}{4}\right)=\sin\dfrac{\pi}{4}$.
**Étape 2 — Résoudre la condition sur le cosinus.**
$\cos x\le0\iff x\in\left[-\pi\,;\,-\dfrac{\pi}{2}\right]\cup\left[\dfrac{\pi}{2}\,;\,\pi\right]$ sur $[-\pi\,;\,\pi]$.
**Étape 3 — Intersecter.**
$\left[\dfrac{\pi}{4}\,;\,\dfrac{3\pi}{4}\right]\cap\left(\left[-\pi\,;\,-\dfrac{\pi}{2}\right]\cup\left[\dfrac{\pi}{2}\,;\,\pi\right]\right)=\left[\dfrac{\pi}{2}\,;\,\dfrac{3\pi}{4}\right]$. On contrôle en $x=\dfrac{\pi}{2}$ : $\sin\dfrac{\pi}{2}=1\ge\dfrac{\sqrt2}{2}$ et $\cos\dfrac{\pi}{2}=0\le0$ ; en $x=\dfrac{\pi}{4}$ : $\cos\dfrac{\pi}{4}=\dfrac{\sqrt2}{2}>0$ ne convient pas. Les distracteurs oublient l'une des conditions ou prennent le mauvais quart de cercle.

> **Conclusion.** La bonne réponse est la proposition B : « $\left[\dfrac{\pi}{2}\,;\,\dfrac{3\pi}{4}\right]$ ».`,
    r`**Étape 1 — Simplifier la condition $f(x)\ge0$.**
$2\sin x+1\ge0\iff2\sin x\ge-1\iff\sin x\ge-\dfrac12$. Sur $[-\pi\,;\,\pi]$, les solutions de $\sin x=-\dfrac12$ sont $-\dfrac{\pi}{6}$ et $-\dfrac{5\pi}{6}$, donc $\sin x\ge-\dfrac12\iff x\in\left[-\pi\,;\,-\dfrac{5\pi}{6}\right]\cup\left[-\dfrac{\pi}{6}\,;\,\pi\right]$.
**Étape 2 — Traduire la seconde condition.**
$\cos x\ge0\iff x\in\left[-\dfrac{\pi}{2}\,;\,\dfrac{\pi}{2}\right]$ sur $[-\pi\,;\,\pi]$.
**Étape 3 — Intersecter, calculer la longueur et arrondir.**
L'intervalle $\left[-\dfrac{\pi}{2}\,;\,\dfrac{\pi}{2}\right]$ ne coupe pas $\left[-\pi\,;\,-\dfrac{5\pi}{6}\right]$ (car $-\dfrac{5\pi}{6}<-\dfrac{\pi}{2}$) et son intersection avec $\left[-\dfrac{\pi}{6}\,;\,\pi\right]$ est $\left[-\dfrac{\pi}{6}\,;\,\dfrac{\pi}{2}\right]$. La longueur vaut $\dfrac{\pi}{2}-\left(-\dfrac{\pi}{6}\right)=\dfrac{3\pi}{6}+\dfrac{\pi}{6}=\dfrac{2\pi}{3}\approx2{,}094\,395$. L'arrondi à $10^{-3}$ près est $2{,}094$.

> **Conclusion.** La longueur totale de $S$ vaut $\dfrac{2\pi}{3}\approx\boxed{2.094}$.`,
  ],
  "tle-trigonometrie-inequations-s3": [
    r`**Étape 1 — Résoudre l'équation $\sin x=\dfrac12$ sur $[0\,;\,2\pi]$.**
Sur le cercle trigonométrique, les points d'ordonnée $\dfrac12$ correspondent aux angles $\dfrac{\pi}{6}$ et $\pi-\dfrac{\pi}{6}=\dfrac{5\pi}{6}$. Sur $]0\,;\,\pi[$, le sinus est positif et vaut $\dfrac12$ en ces deux points ; sur $]\pi\,;\,2\pi[$, il est strictement négatif, donc l'équation n'y a pas de solution. Les solutions sont donc $\dfrac{\pi}{6}$ et $\dfrac{5\pi}{6}$.
**Étape 2 — Lire l'inéquation sur le cercle.**
$\sin x\ge\dfrac12$ signifie que $M(x)$ est situé au-dessus ou sur la droite horizontale d'équation $y=\dfrac12$. Entre les angles $\dfrac{\pi}{6}$ et $\dfrac{5\pi}{6}$, le point $M(x)$ reste au-dessus de cette droite, donc l'ensemble solution est $\left[\dfrac{\pi}{6}\,;\,\dfrac{5\pi}{6}\right]$.
**Étape 3 — Contrôler et écarter les distracteurs.**
En $x=\dfrac{\pi}{2}$, $\sin\dfrac{\pi}{2}=1\ge\dfrac12$ : $\dfrac{\pi}{2}$ appartient bien à l'intervalle trouvé. L'intervalle $\left[\dfrac{\pi}{3}\,;\,\dfrac{2\pi}{3}\right]$ correspond à $\sin x\ge\dfrac{\sqrt3}{2}$ ; le troisième dépasse $[0\,;\,2\pi]$ ; le quatrième correspond à $\sin x\le\dfrac12$.

> **Conclusion.** La bonne réponse est la proposition A : « $\left[\dfrac{\pi}{6}\,;\,\dfrac{5\pi}{6}\right]$ ».`,
    r`**Étape 1 — Résoudre l'équation $\cos x=\dfrac12$ sur $[0\,;\,2\pi]$.**
On sait que $\cos\dfrac{\pi}{3}=\dfrac12$. Par parité, $\cos\left(-\dfrac{\pi}{3}\right)=\dfrac12$ ; en ajoutant $2\pi$, on obtient l'autre solution dans $[0\,;\,2\pi]$ : $2\pi-\dfrac{\pi}{3}=\dfrac{5\pi}{3}$. Les solutions sont donc $\dfrac{\pi}{3}$ et $\dfrac{5\pi}{3}$.
**Étape 2 — Lire l'inéquation sur le cercle.**
$\cos x\le\dfrac12$ signifie que $M(x)$ est à gauche ou sur la droite verticale d'équation $X=\dfrac12$. Sur $[0\,;\,2\pi]$, cela correspond à l'arc qui contient $\pi$, c'est-à-dire $x\in\left[\dfrac{\pi}{3}\,;\,\dfrac{5\pi}{3}\right]$. Ainsi l'intervalle est $[a\,;\,b]$ avec $a=\dfrac{\pi}{3}$.
**Étape 3 — Arrondir $a$.**
$a=\dfrac{\pi}{3}\approx\dfrac{3{,}141\,592\,65}{3}\approx1{,}047\,197$. L'arrondi à $10^{-3}$ près est $1{,}047$. On contrôle qu'en $x=\pi$, $\cos\pi=-1\le\dfrac12$.

> **Conclusion.** On obtient $a=\dfrac{\pi}{3}\approx\boxed{1.047}$.`,
    r`**Étape 1 — Trouver un angle solution dans $[0\,;\,\pi]$.**
On sait que $\cos\dfrac{\pi}{3}=\dfrac12$. La symétrie par rapport à l'axe des ordonnées donne $\cos\left(\pi-\dfrac{\pi}{3}\right)=-\cos\dfrac{\pi}{3}=-\dfrac12$, donc $x=\dfrac{2\pi}{3}$ est solution.
**Étape 2 — Trouver l'autre solution dans $[0\,;\,2\pi]$.**
Les points $M(x)$ et $M(-x)$ ont le même cosinus : $\cos\left(-\dfrac{2\pi}{3}\right)=-\dfrac12$. En ajoutant $2\pi$, on obtient $2\pi-\dfrac{2\pi}{3}=\dfrac{4\pi}{3}$, autre solution dans $[0\,;\,2\pi]$. On vérifie que $\cos\dfrac{4\pi}{3}=\cos\left(\pi+\dfrac{\pi}{3}\right)=-\cos\dfrac{\pi}{3}=-\dfrac12$.
**Étape 3 — Vérifier qu'il n'y en a pas d'autres.**
L'équation $\cos x=-\dfrac12$ admet exactement deux solutions par période de $2\pi$, donc exactement deux dans $[0\,;\,2\pi]$ : $\dfrac{2\pi}{3}$ et $\dfrac{4\pi}{3}$. Les bornes $0$, $\pi$ et $2\pi$ donnent $\cos0=\cos2\pi=1$ et $\cos\pi=-1\ne-\dfrac12$.

> **Conclusion.** On obtient $\boxed{2}$ solutions, donc la réponse est « 2 ».`,
    r`**Étape 1 — Utiliser la périodicité du cosinus.**
Pour tout réel $x$, la fonction $\cos$ est périodique de période $2\pi$ : ajouter $2\pi$ à l'argument ne change pas la valeur du cosinus. Ainsi $\cos(x+2\pi)=\cos x$.
**Étape 2 — Conclure.**
On obtient donc $\cos(x+2\pi)=\cos x$ pour tout réel $x$.
**Étape 3 — Vérifier sur des exemples.**
Pour $x=0$ : $\cos(2\pi)=1=\cos0$. Pour $x=\dfrac{\pi}{3}$ : $\cos\left(\dfrac{\pi}{3}+2\pi\right)=\cos\dfrac{7\pi}{3}=\cos\dfrac{\pi}{3}=\dfrac12$. Pour $x=\pi$ : $\cos(3\pi)=-1=\cos\pi$. La relation est vérifiée dans chaque cas.

> **Conclusion.** On obtient $\cos(x+2\pi)=\boxed{\cos x}$, soit $\text{cos(x)}$.`,
    r`**Étape 1 — Résoudre $\cos x=\dfrac12$ sur $[0\,;\,2\pi]$.**
On sait que $\cos\dfrac{\pi}{3}=\dfrac12$. Par parité, $\cos\left(-\dfrac{\pi}{3}\right)=\dfrac12$, et en ajoutant $2\pi$ on obtient $\dfrac{5\pi}{3}$ : les solutions dans $[0\,;\,2\pi]$ sont donc $\dfrac{\pi}{3}$ et $\dfrac{5\pi}{3}$.
**Étape 2 — Lire l'inéquation sur le cercle.**
$\cos x\ge\dfrac12$ signifie que $M(x)$ est à droite ou sur la droite verticale d'équation $X=\dfrac12$. Cet arc contient $x=0$ et se répartit de part et d'autre de $0$ : sur $[0\,;\,2\pi]$, il s'écrit $\left[0\,;\,\dfrac{\pi}{3}\right]\cup\left[\dfrac{5\pi}{3}\,;\,2\pi\right]$.
**Étape 3 — Contrôler et écarter les distracteurs.**
En $x=0$, $\cos0=1\ge\dfrac12$ : $0$ appartient à l'ensemble. En $x=\pi$, $\cos\pi=-1<\dfrac12$ : $\pi$ est exclu, ce qui élimine $\left[\dfrac{\pi}{3}\,;\,\dfrac{5\pi}{3}\right]$ (ensemble de $\cos x\le\dfrac12$). $\left[-\dfrac{\pi}{3}\,;\,\dfrac{\pi}{3}\right]$ sort de $[0\,;\,2\pi]$ et la dernière option répète l'intervalle au-delà de $2\pi$.

> **Conclusion.** La bonne réponse est la proposition C : « $\left[0\,;\,\dfrac{\pi}{3}\right]\cup\left[\dfrac{5\pi}{3}\,;\,2\pi\right]$ ».`,
    r`**Étape 1 — Isoler le sinus.**
$2\sin x+\sqrt3\ge0\iff2\sin x\ge-\sqrt3\iff\sin x\ge-\dfrac{\sqrt3}{2}$, car on divise par $2>0$ sans changer le sens de l'inégalité.
**Étape 2 — Résoudre sur $[0\,;\,2\pi]$.**
Les solutions de $\sin x=-\dfrac{\sqrt3}{2}$ dans $[0\,;\,2\pi]$ sont $x=\pi+\dfrac{\pi}{3}=\dfrac{4\pi}{3}$ et $x=2\pi-\dfrac{\pi}{3}=\dfrac{5\pi}{3}$, car $\sin\left(\pi+\dfrac{\pi}{3}\right)=-\sin\dfrac{\pi}{3}$ et $\sin\left(2\pi-\dfrac{\pi}{3}\right)=-\sin\dfrac{\pi}{3}$. L'inéquation $\sin x\ge-\dfrac{\sqrt3}{2}$ correspond aux points du cercle situés au-dessus ou sur la droite $y=-\dfrac{\sqrt3}{2}$ : c'est l'extérieur de l'arc $\left]\dfrac{4\pi}{3}\,;\,\dfrac{5\pi}{3}\right[$, soit $S=\left[0\,;\,\dfrac{4\pi}{3}\right]\cup\left[\dfrac{5\pi}{3}\,;\,2\pi\right]$.
**Étape 3 — Calculer la longueur totale et arrondir.**
La première longueur vaut $\dfrac{4\pi}{3}$ ; la seconde vaut $2\pi-\dfrac{5\pi}{3}=\dfrac{\pi}{3}$. La longueur totale est $\dfrac{4\pi}{3}+\dfrac{\pi}{3}=\dfrac{5\pi}{3}\approx5{,}235\,988$. L'arrondi à $10^{-3}$ près est $5{,}236$. On contrôle qu'en $x=\dfrac{3\pi}{2}$, $\sin\dfrac{3\pi}{2}=-1<-\dfrac{\sqrt3}{2}$ : cet angle est bien exclu.

> **Conclusion.** La longueur totale vaut $\dfrac{5\pi}{3}\approx\boxed{5.236}$.`,
    r`**Étape 1 — Vérifier les propositions A et B.**
Sur $[0\,;\,2\pi]$, $\cos x=-\dfrac12$ a pour solutions $\dfrac{2\pi}{3}$ et $\dfrac{4\pi}{3}$. Entre ces deux angles, le point $M(x)$ reste à gauche de la droite $X=-\dfrac12$ (en $x=\pi$, $\cos\pi=-1$), donc $\cos x\le-\dfrac12\iff x\in\left[\dfrac{2\pi}{3}\,;\,\dfrac{4\pi}{3}\right]$. A est vraie.
De même, $\sin x=\dfrac{\sqrt2}{2}$ a pour solutions $\dfrac{\pi}{4}$ et $\dfrac{3\pi}{4}$ dans $[0\,;\,\pi]$, et le sinus reste au-dessus de $\dfrac{\sqrt2}{2}$ entre ces angles : $\sin x\ge\dfrac{\sqrt2}{2}\iff x\in\left[\dfrac{\pi}{4}\,;\,\dfrac{3\pi}{4}\right]$. B est vraie.
**Étape 2 — Vérifier la proposition C.**
$\sin x=\dfrac12$ a pour solutions $\dfrac{\pi}{6}$ et $\dfrac{5\pi}{6}$ dans $[0\,;\,2\pi]$. Le sinus est inférieur ou égal à $\dfrac12$ en dehors de l'arc $\left]\dfrac{\pi}{6}\,;\,\dfrac{5\pi}{6}\right[$ : $\sin x\le\dfrac12\iff x\in\left[0\,;\,\dfrac{\pi}{6}\right]\cup\left[\dfrac{5\pi}{6}\,;\,2\pi\right]$. C est vraie.
**Étape 3 — Vérifier la proposition D.**
$\cos x\ge\dfrac{\sqrt3}{2}$ équivaut à $x\in\left[0\,;\,\dfrac{\pi}{6}\right]\cup\left[\dfrac{11\pi}{6}\,;\,2\pi\right]$ et non à $\left[\dfrac{\pi}{6}\,;\,\dfrac{11\pi}{6}\right]$, qui contient par exemple $x=\pi$ où $\cos\pi=-1<\dfrac{\sqrt3}{2}$. D est fausse.

> **Conclusion.** La proposition A est vraie, la proposition B est vraie et la proposition C est vraie ; la proposition D est fausse.`,
    r`**Étape 1 — Lire $\sin x=0$ sur le cercle.**
$\sin x=0$ signifie que $M(x)$ a pour ordonnée $0$. Les points du cercle d'ordonnée nulle sont $(1\,;\,0)$ et $(-1\,;\,0)$, associés aux réels $x=k\pi$, $k\in\mathbb{Z}$.
**Étape 2 — Restreindre à $[0\,;\,2\pi]$.**
Pour $k=0$, $x=0$ ; pour $k=1$, $x=\pi$ ; pour $k=2$, $x=2\pi$. Ces trois valeurs appartiennent à $[0\,;\,2\pi]$. Pour $k=-1$, $x=-\pi<0$ ; pour $k=3$, $x=3\pi>2\pi$.
**Étape 3 — Compter.**
L'équation $\sin x=0$ admet exactement trois solutions dans $[0\,;\,2\pi]$ : $0$, $\pi$ et $2\pi$. Les deux bornes de l'intervalle sont incluses et sont bien solutions.

> **Conclusion.** On obtient $\boxed{3}$ solutions, donc la réponse est « 3 ».`,
    r`**Étape 1 — Changer de variable.**
Posons $X=2x$. Comme $x\in[0\,;\,\pi]$, on a $X\in[0\,;\,2\pi]$, et l'inéquation devient $\cos X\le\dfrac12$.
**Étape 2 — Résoudre en $X$.**
Sur $[0\,;\,2\pi]$, $\cos X\le\dfrac12\iff X\in\left[\dfrac{\pi}{3}\,;\,\dfrac{5\pi}{3}\right]$, car $\cos\dfrac{\pi}{3}=\cos\dfrac{5\pi}{3}=\dfrac12$ et le cosinus est inférieur ou égal à $\dfrac12$ entre ces valeurs (en $X=\pi$, $\cos\pi=-1$).
**Étape 3 — Revenir à $x$.**
La fonction $x\mapsto2x$ est strictement croissante, donc $\dfrac{\pi}{3}\le2x\le\dfrac{5\pi}{3}\iff\dfrac{\pi}{6}\le x\le\dfrac{5\pi}{6}$. L'ensemble solution est $\left[\dfrac{\pi}{6}\,;\,\dfrac{5\pi}{6}\right]$. On contrôle en $x=\dfrac{\pi}{2}$ : $\cos\pi=-1\le\dfrac12$ est vrai, alors que $\cos(2x)\le\dfrac12$ est fausse en $x=0$. Les distracteurs viennent d'un oubli de division par $2$ ou de l'inéquation inverse.

> **Conclusion.** La bonne réponse est la proposition B : « $\left[\dfrac{\pi}{6}\,;\,\dfrac{5\pi}{6}\right]$ ».`,
    r`**Étape 1 — Isoler le sinus.**
$1-2\sin x\ge0\iff1\ge2\sin x\iff\sin x\le\dfrac12$, en divisant par $2>0$ puis en réordonnant.
**Étape 2 — Résoudre sur $[-\pi\,;\,\pi]$.**
Les solutions de $\sin x=\dfrac12$ dans $[-\pi\,;\,\pi]$ sont $\dfrac{\pi}{6}$ et $\dfrac{5\pi}{6}$. Sur $[-\pi\,;\,0[$, le sinus est strictement négatif, donc strictement inférieur à $\dfrac12$ : tout cet intervalle convient. Sur $[0\,;\,\pi]$, $\sin x\le\dfrac12$ pour $x\in\left[0\,;\,\dfrac{\pi}{6}\right]\cup\left[\dfrac{5\pi}{6}\,;\,\pi\right]$. Ainsi $S=\left[-\pi\,;\,\dfrac{\pi}{6}\right]\cup\left[\dfrac{5\pi}{6}\,;\,\pi\right]$.
**Étape 3 — Calculer la longueur totale et arrondir.**
La première longueur vaut $\dfrac{\pi}{6}-(-\pi)=\dfrac{7\pi}{6}$ et la seconde $\pi-\dfrac{5\pi}{6}=\dfrac{\pi}{6}$. La longueur totale est $\dfrac{8\pi}{6}=\dfrac{4\pi}{3}\approx4{,}188\,790$. L'arrondi à $10^{-3}$ près est $4{,}189$. On contrôle qu'en $x=\dfrac{\pi}{2}$, $1-2\sin\dfrac{\pi}{2}=1-2=-1<0$ : cet angle est bien exclu.

> **Conclusion.** La longueur totale vaut $\dfrac{4\pi}{3}\approx\boxed{4.189}$.`,
    r`**Étape 1 — Vérifier les propositions A et B.**
$2\cos x-1\le0\iff\cos x\le\dfrac12$. Sur $[-\pi\,;\,\pi]$, les solutions de $\cos x=\dfrac12$ sont $-\dfrac{\pi}{3}$ et $\dfrac{\pi}{3}$, et $\cos x\le\dfrac12\iff x\in\left[-\pi\,;\,-\dfrac{\pi}{3}\right]\cup\left[\dfrac{\pi}{3}\,;\,\pi\right]$. A est vraie.
$1-2\sin x\ge0\iff\sin x\le\dfrac12$. Sur $[-\pi\,;\,\pi]$, les solutions sont $\dfrac{\pi}{6}$ et $\dfrac{5\pi}{6}$, d'où $\sin x\le\dfrac12\iff x\in\left[-\pi\,;\,\dfrac{\pi}{6}\right]\cup\left[\dfrac{5\pi}{6}\,;\,\pi\right]$. B est vraie.
**Étape 2 — Vérifier la proposition C.**
$-2\cos x\le1\iff\cos x\ge-\dfrac12$ : en divisant par $-2<0$, le sens de l'inégalité change. Sur $[-\pi\,;\,\pi]$, $\cos x=-\dfrac12$ pour $x=\pm\dfrac{2\pi}{3}$, et $\cos x\ge-\dfrac12\iff x\in\left[-\dfrac{2\pi}{3}\,;\,\dfrac{2\pi}{3}\right]$. C est vraie.
**Étape 3 — Vérifier la proposition D.**
$\sqrt3+2\sin x\le0\iff\sin x\le-\dfrac{\sqrt3}{2}$. Sur $[-\pi\,;\,\pi]$, les solutions de $\sin x=-\dfrac{\sqrt3}{2}$ sont $-\dfrac{\pi}{3}$ et $-\dfrac{2\pi}{3}$, donc l'ensemble est $\left[-\dfrac{2\pi}{3}\,;\,-\dfrac{\pi}{3}\right]$ et non $\left[-\dfrac{\pi}{3}\,;\,\dfrac{4\pi}{3}\right]$ : en $x=0$, $\sqrt3+2\sin0=\sqrt3>0$ contredit l'inéquation. D est fausse.

> **Conclusion.** La proposition A est vraie, la proposition B est vraie et la proposition C est vraie ; la proposition D est fausse.`,
    r`**Étape 1 — Utiliser la périodicité.**
La fonction $\sin$ est périodique de période $2\pi$ : $\sin(x+3\pi)=\sin(x+\pi+2\pi)=\sin(x+\pi)$.
**Étape 2 — Utiliser la symétrie centrale.**
Les points $M(x)$ et $M(x+\pi)$ sont diamétralement opposés sur le cercle trigonométrique : ils sont symétriques par rapport à l'origine $O$, donc leurs ordonnées sont opposées. Ainsi $\sin(x+\pi)=-\sin x$.
**Étape 3 — Conclure et vérifier.**
On obtient $\sin(x+3\pi)=-\sin x$. Pour $x=0$ : $\sin3\pi=0=-\sin0$. Pour $x=\dfrac{\pi}{2}$ : $\sin\dfrac{7\pi}{2}=\sin\dfrac{3\pi}{2}=-1=-\sin\dfrac{\pi}{2}$. Pour $x=\dfrac{\pi}{6}$ : $\sin\dfrac{19\pi}{6}=\sin\left(\dfrac{\pi}{6}+3\pi\right)=-\dfrac12=-\sin\dfrac{\pi}{6}$. La formule est cohérente.

> **Conclusion.** On obtient $\sin(x+3\pi)=\boxed{-\sin x}$, soit $\text{-sin(x)}$.`,
    r`**Étape 1 — Résoudre sur une période de longueur $2\pi$.**
Sur $[0\,;\,2\pi]$, $\sin x\ge\dfrac12\iff x\in\left[\dfrac{\pi}{6}\,;\,\dfrac{5\pi}{6}\right]$, car $\sin\dfrac{\pi}{6}=\sin\dfrac{5\pi}{6}=\dfrac12$ et le sinus reste au-dessus de $\dfrac12$ entre ces angles.
**Étape 2 — Ajouter les périodes et restreindre à $[-\pi\,;\,3\pi]$.**
Par $2\pi$-périodicité, les solutions sont $\left[\dfrac{\pi}{6}+2k\pi\,;\,\dfrac{5\pi}{6}+2k\pi\right]$, $k\in\mathbb{Z}$.
Pour $k=0$ : $\left[\dfrac{\pi}{6}\,;\,\dfrac{5\pi}{6}\right]$, inclus dans $[-\pi\,;\,3\pi]$. Pour $k=1$ : $\left[\dfrac{13\pi}{6}\,;\,\dfrac{17\pi}{6}\right]$, et $\dfrac{17\pi}{6}<3\pi=\dfrac{18\pi}{6}$, donc cet intervalle est inclus. Pour $k=-1$ : $\left[-\dfrac{11\pi}{6}\,;\,-\dfrac{7\pi}{6}\right]$ est entièrement inférieur à $-\pi$ (car $-\dfrac{7\pi}{6}<-\dfrac{6\pi}{6}=-\pi$). Pour $k=2$ : $\dfrac{25\pi}{6}>3\pi$. Donc $S=\left[\dfrac{\pi}{6}\,;\,\dfrac{5\pi}{6}\right]\cup\left[\dfrac{13\pi}{6}\,;\,\dfrac{17\pi}{6}\right]$.
**Étape 3 — Contrôler et écarter les distracteurs.**
En $x=\dfrac{5\pi}{2}=\dfrac{15\pi}{6}$, $\sin\dfrac{5\pi}{2}=\sin\left(\dfrac{\pi}{2}+2\pi\right)=1\ge\dfrac12$ : $\dfrac{5\pi}{2}$ doit appartenir à $S$. Cela élimine la première et la troisième option, qui s'arrêtent à $\dfrac{5\pi}{6}$ ou $\dfrac{11\pi}{6}$. La deuxième option ajoute en outre $\left[-\dfrac{11\pi}{6}\,;\,-\dfrac{7\pi}{6}\right]$, entièrement hors de $[-\pi\,;\,3\pi]$.

> **Conclusion.** La bonne réponse est la proposition D : « $\left[\dfrac{\pi}{6}\,;\,\dfrac{5\pi}{6}\right]\cup\left[\dfrac{13\pi}{6}\,;\,\dfrac{17\pi}{6}\right]$ ».`,
    r`**Étape 1 — Isoler le cosinus.**
$2\cos x+\sqrt2\ge0\iff2\cos x\ge-\sqrt2\iff\cos x\ge-\dfrac{\sqrt2}{2}$, en divisant par $2>0$.
**Étape 2 — Résoudre sur $[0\,;\,2\pi]$.**
Les solutions de $\cos x=-\dfrac{\sqrt2}{2}$ dans $[0\,;\,2\pi]$ sont $x=\pi-\dfrac{\pi}{4}=\dfrac{3\pi}{4}$ et $x=\pi+\dfrac{\pi}{4}=\dfrac{5\pi}{4}$, car $\cos\left(\pi-\dfrac{\pi}{4}\right)=-\cos\dfrac{\pi}{4}$ et $\cos\left(\pi+\dfrac{\pi}{4}\right)=-\cos\dfrac{\pi}{4}$. L'inéquation $\cos x\ge-\dfrac{\sqrt2}{2}$ correspond aux points du cercle situés à droite ou sur la droite $X=-\dfrac{\sqrt2}{2}$, c'est-à-dire à l'extérieur de l'arc $\left]\dfrac{3\pi}{4}\,;\,\dfrac{5\pi}{4}\right[$ : $S=\left[0\,;\,\dfrac{3\pi}{4}\right]\cup\left[\dfrac{5\pi}{4}\,;\,2\pi\right]$.
**Étape 3 — Calculer la longueur totale et arrondir.**
La première longueur vaut $\dfrac{3\pi}{4}$ ; la seconde vaut $2\pi-\dfrac{5\pi}{4}=\dfrac{3\pi}{4}$. La longueur totale est $\dfrac{6\pi}{4}=\dfrac{3\pi}{2}\approx4{,}712\,389$. L'arrondi à $10^{-3}$ près est $4{,}712$. On contrôle qu'en $x=\pi$, $\cos\pi=-1<-\dfrac{\sqrt2}{2}$ : $\pi$ est bien exclu.

> **Conclusion.** La longueur totale vaut $\dfrac{3\pi}{2}\approx\boxed{4.712}$.`,
    r`**Étape 1 — Vérifier les propositions A et B.**
Sur $[0\,;\,2\pi]$, $\sin x=-\dfrac12$ a pour solutions $\dfrac{7\pi}{6}$ et $\dfrac{11\pi}{6}$. Entre ces deux angles (en $x=\dfrac{3\pi}{2}$, $\sin\dfrac{3\pi}{2}=-1$), le sinus reste inférieur ou égal à $-\dfrac12$, donc $\sin x\le-\dfrac12\iff x\in\left[\dfrac{7\pi}{6}\,;\,\dfrac{11\pi}{6}\right]$. A est vraie.
De même, $\cos x=-\dfrac{\sqrt3}{2}$ a pour solutions $\dfrac{5\pi}{6}$ et $\dfrac{7\pi}{6}$, et $\cos x\ge-\dfrac{\sqrt3}{2}$ en dehors de l'arc $\left]\dfrac{5\pi}{6}\,;\,\dfrac{7\pi}{6}\right[$ : $\cos x\ge-\dfrac{\sqrt3}{2}\iff x\in\left[0\,;\,\dfrac{5\pi}{6}\right]\cup\left[\dfrac{7\pi}{6}\,;\,2\pi\right]$. B est vraie.
**Étape 2 — Vérifier la proposition C.**
$2\sin x-1\ge0\iff\sin x\ge\dfrac12$, et sur $[0\,;\,2\pi]$, $\sin x\ge\dfrac12\iff x\in\left[\dfrac{\pi}{6}\,;\,\dfrac{5\pi}{6}\right]$. C est vraie.
**Étape 3 — Vérifier la proposition D.**
$2\cos x+1\le0\iff\cos x\le-\dfrac12\iff x\in\left[\dfrac{2\pi}{3}\,;\,\dfrac{4\pi}{3}\right]$, et non $x\in\left[0\,;\,\dfrac{\pi}{3}\right]\cup\left[\dfrac{5\pi}{3}\,;\,2\pi\right]$, qui est l'ensemble de $\cos x\ge\dfrac12$. En $x=0$, $2\cos0+1=3>0$ contredit l'inéquation. D est fausse.

> **Conclusion.** La proposition A est vraie, la proposition B est vraie et la proposition C est vraie ; la proposition D est fausse.`,
    r`**Étape 1 — Simplifier l'argument modulo $2\pi$.**
Comme $\cos$ est périodique de période $2\pi$, $\cos\left(x+\dfrac{3\pi}{2}\right)=\cos\left(x+\dfrac{3\pi}{2}-2\pi\right)=\cos\left(x-\dfrac{\pi}{2}\right)$.
**Étape 2 — Utiliser la parité et les angles complémentaires.**
La fonction $\cos$ est paire, donc $\cos\left(x-\dfrac{\pi}{2}\right)=\cos\left(\dfrac{\pi}{2}-x\right)$. Or les angles $\dfrac{\pi}{2}-x$ et $x$ sont complémentaires : leurs points sur le cercle sont symétriques par rapport à la droite $y=x$, ce qui échange abscisse et ordonnée, d'où $\cos\left(\dfrac{\pi}{2}-x\right)=\sin x$.
**Étape 3 — Vérifier sur des exemples.**
Pour $x=0$ : $\cos\dfrac{3\pi}{2}=0=\sin0$. Pour $x=\dfrac{\pi}{2}$ : $\cos2\pi=1=\sin\dfrac{\pi}{2}$. Pour $x=\dfrac{\pi}{6}$ : $\cos\left(\dfrac{\pi}{6}+\dfrac{3\pi}{2}\right)=\cos\dfrac{5\pi}{3}=\dfrac12=\sin\dfrac{\pi}{6}$. La formule est vérifiée.

> **Conclusion.** On obtient $\cos\left(x+\dfrac{3\pi}{2}\right)=\boxed{\sin x}$, soit $\text{sin(x)}$.`,
    r`**Étape 1 — Changer de variable.**
Posons $X=2x$. Pour $x\in[0\,;\,\pi]$, on a $X\in[0\,;\,2\pi]$, et l'inéquation devient $\sin X\ge\dfrac{\sqrt3}{2}$.
**Étape 2 — Résoudre en $X$.**
Sur $[0\,;\,2\pi]$, $\sin X\ge\dfrac{\sqrt3}{2}\iff X\in\left[\dfrac{\pi}{3}\,;\,\dfrac{2\pi}{3}\right]$, car $\sin\dfrac{\pi}{3}=\sin\dfrac{2\pi}{3}=\dfrac{\sqrt3}{2}$ et le sinus reste au-dessus de $\dfrac{\sqrt3}{2}$ entre ces angles (en $X=\dfrac{\pi}{2}$, $\sin X=1$).
**Étape 3 — Revenir à $x$.**
La fonction $x\mapsto2x$ est strictement croissante, donc $\dfrac{\pi}{3}\le2x\le\dfrac{2\pi}{3}\iff\dfrac{\pi}{6}\le x\le\dfrac{\pi}{3}$. L'ensemble solution est $\left[\dfrac{\pi}{6}\,;\,\dfrac{\pi}{3}\right]$. On contrôle en $x=\dfrac{\pi}{4}$ : $\sin\dfrac{\pi}{2}=1\ge\dfrac{\sqrt3}{2}$, alors qu'en $x=0$, $\sin0=0$ ne convient pas. $\left[\dfrac{\pi}{3}\,;\,\dfrac{2\pi}{3}\right]$ est l'intervalle en $X$ avant division par $2$ ; $\left[\dfrac{\pi}{12}\,;\,\dfrac{\pi}{6}\right]$ est deux fois trop petit.

> **Conclusion.** La bonne réponse est la proposition A : « $\left[\dfrac{\pi}{6}\,;\,\dfrac{\pi}{3}\right]$ ».`,
    r`**Étape 1 — Résoudre l'inéquation de référence.**
Sur $\mathbb{R}$, $\cos X\ge\dfrac12\iff X\in\left[-\dfrac{\pi}{3}+2k\pi\,;\,\dfrac{\pi}{3}+2k\pi\right]$, $k\in\mathbb{Z}$, car $\cos X=\dfrac12$ pour $X=\pm\dfrac{\pi}{3}$ modulo $2\pi$ et le cosinus est supérieur ou égal à $\dfrac12$ autour de $0$.
**Étape 2 — Changer de variable.**
En posant $X=2x$, on obtient $2x\in\left[-\dfrac{\pi}{3}+2k\pi\,;\,\dfrac{\pi}{3}+2k\pi\right]$, soit $x\in\left[-\dfrac{\pi}{6}+k\pi\,;\,\dfrac{\pi}{6}+k\pi\right]$.
**Étape 3 — Restreindre à $[0\,;\,2\pi]$ et calculer la longueur.**
Pour $k=0$ : $\left[-\dfrac{\pi}{6}\,;\,\dfrac{\pi}{6}\right]\cap[0\,;\,2\pi]=\left[0\,;\,\dfrac{\pi}{6}\right]$, de longueur $\dfrac{\pi}{6}$. Pour $k=1$ : $\left[\dfrac{5\pi}{6}\,;\,\dfrac{7\pi}{6}\right]$, de longueur $\dfrac{2\pi}{6}=\dfrac{\pi}{3}$. Pour $k=2$ : $\left[\dfrac{11\pi}{6}\,;\,\dfrac{13\pi}{6}\right]\cap[0\,;\,2\pi]=\left[\dfrac{11\pi}{6}\,;\,2\pi\right]$, de longueur $\dfrac{\pi}{6}$. Les autres valeurs de $k$ ne donnent rien. La longueur totale vaut $\dfrac{\pi}{6}+\dfrac{\pi}{3}+\dfrac{\pi}{6}=\dfrac{4\pi}{6}=\dfrac{2\pi}{3}\approx2{,}094\,395$. L'arrondi à $10^{-3}$ près est $2{,}094$.

> **Conclusion.** La longueur totale de $S$ vaut $\dfrac{2\pi}{3}\approx\boxed{2.094}$.`,
    r`**Étape 1 — Résoudre la première inéquation.**
Sur $[-\pi\,;\,\pi]$, $\sin x\ge\dfrac12\iff x\in\left[\dfrac{\pi}{6}\,;\,\dfrac{5\pi}{6}\right]$, car $\sin\dfrac{\pi}{6}=\sin\dfrac{5\pi}{6}=\dfrac12$ et le sinus reste au-dessus de $\dfrac12$ entre ces angles.
**Étape 2 — Résoudre la seconde inéquation.**
$\cos x\ge\dfrac{\sqrt2}{2}\iff x\in\left[-\dfrac{\pi}{4}\,;\,\dfrac{\pi}{4}\right]$ sur $[-\pi\,;\,\pi]$, car $\cos\dfrac{\pi}{4}=\dfrac{\sqrt2}{2}$ et le cosinus est pair, maximal en $0$.
**Étape 3 — Intersecter.**
Comme $-\dfrac{\pi}{4}<\dfrac{\pi}{6}<\dfrac{\pi}{4}<\dfrac{5\pi}{6}$, l'intersection de $\left[\dfrac{\pi}{6}\,;\,\dfrac{5\pi}{6}\right]$ et de $\left[-\dfrac{\pi}{4}\,;\,\dfrac{\pi}{4}\right]$ est $\left[\dfrac{\pi}{6}\,;\,\dfrac{\pi}{4}\right]$. On contrôle en $x=\dfrac{\pi}{6}$ : $\sin\dfrac{\pi}{6}=\dfrac12\ge\dfrac12$ et $\cos\dfrac{\pi}{6}=\dfrac{\sqrt3}{2}\approx0{,}866\ge\dfrac{\sqrt2}{2}\approx0{,}707$ ; en $x=\dfrac{\pi}{3}$, $\cos\dfrac{\pi}{3}=\dfrac12<\dfrac{\sqrt2}{2}$ ne convient pas. Les distracteurs oublient l'une des deux conditions ou prennent le mauvais quart de cercle.

> **Conclusion.** La bonne réponse est la proposition C : « $\left[\dfrac{\pi}{6}\,;\,\dfrac{\pi}{4}\right]$ ».`,
    r`**Étape 1 — Changer de variable.**
Posons $X=2x$. Pour $x\in[0\,;\,\pi]$, on a $X\in[0\,;\,2\pi]$, et l'inéquation devient $\sin X\le\dfrac{\sqrt2}{2}$.
**Étape 2 — Résoudre en $X$.**
Sur $[0\,;\,2\pi]$, $\sin X=\dfrac{\sqrt2}{2}$ pour $X=\dfrac{\pi}{4}$ et $X=\dfrac{3\pi}{4}$. Le sinus est inférieur ou égal à $\dfrac{\sqrt2}{2}$ en dehors de l'arc $\left]\dfrac{\pi}{4}\,;\,\dfrac{3\pi}{4}\right[$ : $X\in\left[0\,;\,\dfrac{\pi}{4}\right]\cup\left[\dfrac{3\pi}{4}\,;\,2\pi\right]$.
**Étape 3 — Revenir à $x$ et calculer la longueur.**
En divisant par $2$ (fonction strictement croissante), $x\in\left[0\,;\,\dfrac{\pi}{8}\right]\cup\left[\dfrac{3\pi}{8}\,;\,\pi\right]$. La longueur totale vaut $\dfrac{\pi}{8}+\left(\pi-\dfrac{3\pi}{8}\right)=\dfrac{\pi}{8}+\dfrac{5\pi}{8}=\dfrac{6\pi}{8}=\dfrac{3\pi}{4}\approx2{,}356\,194$. L'arrondi à $10^{-3}$ près est $2{,}356$. On contrôle qu'en $x=\dfrac{\pi}{4}$, $\sin\dfrac{\pi}{2}=1>\dfrac{\sqrt2}{2}$ : cet angle est bien exclu.

> **Conclusion.** La longueur totale de $S$ vaut $\dfrac{3\pi}{4}\approx\boxed{2.356}$.`,
  ],
  "1re-trigonometrie-p5-s0": [
    r`**Étape 1 — Retrouver la formule d'addition du cosinus.**
La formule du cours pour le cosinus d'une somme est $\cos(a+b)=\cos a\cos b-\sin a\sin b$. Le signe entre les deux produits est un moins.
**Étape 2 — Éliminer les autres propositions.**
B correspond à $\cos(a-b)$, qui comporte un signe plus. C et D mélangent sinus et cosinus : ce sont des expressions qui ressemblent à la formule du sinus et non à celle du cosinus.
**Étape 3 — Conclure.**
Seule la proposition A reproduit exactement le théorème.

> **Conclusion.** La bonne réponse est la proposition A : « $\cos(a+b)=\cos a\cos b-\sin a\sin b$ ».`,
    r`**Étape 1 — Énoncer la règle.**
Pour le sinus d'une somme, on additionne les deux produits croisés : $\sin(a+b)=\sin a\cos b+\cos a\sin b$.
**Étape 2 — Comparer avec les distracteurs.**
A est la formule de $\sin(a-b)$, avec un signe moins. C additionne deux produits $\sin a\sin b$ et $\cos a\cos b$ qui n'apparaissent pas dans la formule du sinus. D est la formule de $\cos(a+b)$.
**Étape 3 — Conclure.**
La proposition B est la seule à donner la bonne formule.

> **Conclusion.** La bonne réponse est la proposition B : « $\sin(a+b)=\sin a\cos b+\cos a\sin b$ ».`,
    r`**Étape 1 — Appliquer la formule $\sin(a-b)=\sin a\cos b-\cos a\sin b$.**
Avec $a=\frac{\pi}{2}$ et $b=\frac{\pi}{3}$ :
$$\sin\left(\frac{\pi}{2}-\frac{\pi}{3}\right)=\sin\frac{\pi}{2}\cos\frac{\pi}{3}-\cos\frac{\pi}{2}\sin\frac{\pi}{3}.$$
**Étape 2 — Remplacer par les valeurs remarquables.**
On a $\sin\frac{\pi}{2}=1$, $\cos\frac{\pi}{3}=\frac{1}{2}$ et $\cos\frac{\pi}{2}=0$, donc $\sin\left(\frac{\pi}{2}-\frac{\pi}{3}\right)=1\times\frac{1}{2}-0\times\frac{\sqrt3}{2}=\frac{1}{2}$.
**Étape 3 — Vérifier.**
$\frac{\pi}{2}-\frac{\pi}{3}=\frac{\pi}{6}$ et $\sin\frac{\pi}{6}=\frac{1}{2}$ : le résultat est cohérent.

> **Conclusion.** La réponse est $\boxed{0.5}$.`,
    r`**Étape 1 — Se remémorer la formule correcte.**
La formule du sinus d'une différence est $\sin(a-b)=\sin a\cos b-\cos a\sin b$ : c'est un signe moins entre les deux produits croisés.
**Étape 2 — Analyser l'égalité proposée.**
L'énoncé comporte un signe plus : le membre de droite est en réalité $\sin(a+b)$. Les deux membres ne sont donc pas égaux en général.
**Étape 3 — Donner un contre-exemple.**
Pour $a=b=\frac{\pi}{4}$ : $\sin(a-b)=\sin 0=0$, tandis que $\sin a\cos b+\cos a\sin b=\sin(a+b)=\sin\frac{\pi}{2}=1$. Les deux membres diffèrent, donc l'affirmation est fausse.

> **Conclusion.** La réponse est « faux ».`,
    r`**Étape 1 — Identifier la structure.**
L'expression $\sin a\cos b-\cos a\sin b$ est un produit croisé sinus-cosinus affecté d'un signe moins. C'est la forme de la formule du sinus d'une différence.
**Étape 2 — Comparer aux formules connues.**
$\sin(a-b)=\sin a\cos b-\cos a\sin b$ : c'est exactement l'expression proposée. $\sin(a+b)$ comporterait un signe plus. $\cos(a-b)$ et $\cos(a+b)$ font intervenir les produits $\cos a\cos b$ et $\sin a\sin b$, absents ici.
**Étape 3 — Conclure.**
L'expression est donc $\sin(a-b)$, ce qui correspond à la proposition C.

> **Conclusion.** La bonne réponse est la proposition C : « $\sin(a-b)$ ».`,
    r`**Étape 1 — Appliquer la formule de $\cos(a+b)$.**
Avec $a=\frac{\pi}{4}$ et $b=\frac{\pi}{6}$ :
$$\cos\left(\frac{\pi}{4}+\frac{\pi}{6}\right)=\cos\frac{\pi}{4}\cos\frac{\pi}{6}-\sin\frac{\pi}{4}\sin\frac{\pi}{6}.$$
**Étape 2 — Remplacer par les valeurs remarquables.**
On a $\cos\frac{\pi}{4}=\frac{\sqrt2}{2}$, $\cos\frac{\pi}{6}=\frac{\sqrt3}{2}$, $\sin\frac{\pi}{4}=\frac{\sqrt2}{2}$ et $\sin\frac{\pi}{6}=\frac{1}{2}$. L'expression vaut donc $\frac{\sqrt2}{2}\times\frac{\sqrt3}{2}-\frac{\sqrt2}{2}\times\frac{1}{2}=\frac{\sqrt6}{4}-\frac{\sqrt2}{4}=\frac{\sqrt6-\sqrt2}{4}$.
**Étape 3 — Éliminer les autres propositions.**
A correspond à $\cos\left(\frac{\pi}{4}-\frac{\pi}{6}\right)$, avec un signe plus. C est l'opposé de B, donc négatif, alors que $\frac{\pi}{4}+\frac{\pi}{6}=\frac{5\pi}{12}$ est un angle aigu de cosinus positif. D ne correspond ni aux valeurs ni aux coefficients obtenus.

> **Conclusion.** La bonne réponse est la proposition B : « $\frac{\sqrt6-\sqrt2}{4}$ ».`,
    r`**Étape 1 — Appliquer la formule d'addition.**
$$\sin\left(\frac{\pi}{4}+\frac{\pi}{4}\right)=\sin\frac{\pi}{4}\cos\frac{\pi}{4}+\cos\frac{\pi}{4}\sin\frac{\pi}{4}.$$
**Étape 2 — Calculer.**
Comme $\sin\frac{\pi}{4}=\cos\frac{\pi}{4}=\frac{\sqrt2}{2}$, chaque produit vaut $\frac{\sqrt2}{2}\times\frac{\sqrt2}{2}=\frac{2}{4}=\frac{1}{2}$. La somme vaut donc $\frac{1}{2}+\frac{1}{2}=1$.
**Étape 3 — Vérifier.**
$\frac{\pi}{4}+\frac{\pi}{4}=\frac{\pi}{2}$ et $\sin\frac{\pi}{2}=1$. Le résultat est cohérent.

> **Conclusion.** La réponse est $\boxed{1}$.`,
    r`**Étape 1 — Énoncer la formule correcte.**
La formule d'addition pour le cosinus d'une différence est $\cos(a-b)=\cos a\cos b+\sin a\sin b$ : le signe entre les deux produits est un plus.
**Étape 2 — Comparer avec l'énoncé.**
L'énoncé donne un signe moins. Or $\cos a\cos b-\sin a\sin b=\cos(a+b)$, et non $\cos(a-b)$. L'égalité proposée est donc fausse.
**Étape 3 — Donner un contre-exemple.**
Avec $a=b=\frac{\pi}{3}$ : $\cos(a-b)=\cos 0=1$, tandis que $\cos a\cos b-\sin a\sin b=\frac{1}{4}-\frac{3}{4}=-\frac{1}{2}$. Les deux membres diffèrent bien.

> **Conclusion.** La réponse est « faux ».`,
    r`**Étape 1 — Comparer aux formules d'addition.**
On sait que $\cos(a-b)=\cos a\cos b+\sin a\sin b$ et que $\cos(a+b)=\cos a\cos b-\sin a\sin b$.
**Étape 2 — Choisir la bonne formule.**
L'expression proposée comporte un signe plus entre les deux produits : elle correspond donc à $\cos(a-b)$.
**Étape 3 — Éliminer les autres propositions.**
B correspondrait au signe moins. C et D feraient intervenir un produit croisé $\sin a\cos b$ et $\cos a\sin b$, absent de l'expression. La proposition A est correcte.

> **Conclusion.** La bonne réponse est la proposition A : « $\cos(a-b)$ ».`,
    r`**Étape 1 — Vérifier A et B.**
A est exactement la formule de $\cos(a+b)$. B est la formule de $\sin(a-b)$, avec le signe moins entre les produits croisés. A et B sont vraies.
**Étape 2 — Réfuter C et D.**
C est fausse : $\cos(a-b)=\cos a\cos b+\sin a\sin b$, avec un signe plus. D est fausse : $\sin(a+b)=\sin a\cos b+\cos a\sin b$ ; l'écriture proposée mélange les produits et ne correspond à aucune formule d'addition.
**Étape 3 — Conclure.**
Seules les égalités A et B sont correctes.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $\cos(a+b)=\cos a\cos b-\sin a\sin b$ » et la proposition B : « $\sin(a-b)=\sin a\cos b-\cos a\sin b$ ».`,
    r`**Étape 1 — Calculer $\sin a$.**
Comme $a\in\left[0\,;\frac{\pi}{2}\right]$, on a $\sin a\ge 0$. Or $\sin^2 a=1-\cos^2 a=1-\frac{1}{9}=\frac{8}{9}$, donc $\sin a=\frac{\sqrt8}{3}=\frac{2\sqrt2}{3}$.
**Étape 2 — Appliquer la formule d'addition.**
$$\cos\left(a+\frac{\pi}{3}\right)=\cos a\cos\frac{\pi}{3}-\sin a\sin\frac{\pi}{3}=\frac{1}{3}\times\frac{1}{2}-\frac{2\sqrt2}{3}\times\frac{\sqrt3}{2}.$$
**Étape 3 — Simplifier et choisir.**
Le second produit vaut $\frac{2\sqrt6}{6}=\frac{\sqrt6}{3}$. Donc $\cos\left(a+\frac{\pi}{3}\right)=\frac{1}{6}-\frac{\sqrt6}{3}=\frac{1-2\sqrt6}{6}$. B a le mauvais signe, C confond $\sqrt6$ et $\sqrt2$, D oublie un facteur $2$. La proposition A est correcte.

> **Conclusion.** La bonne réponse est la proposition A : « $\frac{1-2\sqrt6}{6}$ ».`,
    r`**Étape 1 — Calculer $\cos a$.**
Pour $a\in\left[0\,;\frac{\pi}{2}\right]$, on a $\cos a\ge 0$. Or $\cos^2 a=1-\sin^2 a=1-\frac{9}{25}=\frac{16}{25}$, donc $\cos a=\frac{4}{5}$.
**Étape 2 — Développer $\cos(a+\pi)$.**
$$\cos(a+\pi)=\cos a\cos\pi-\sin a\sin\pi=\cos a\times(-1)-\sin a\times 0=-\cos a.$$
**Étape 3 — Remplacer et vérifier.**
On obtient $\cos(a+\pi)=-\frac{4}{5}=-0{,}8$. C'est cohérent : ajouter $\pi$ à un angle revient à prendre le point symétrique par rapport à l'origine sur le cercle trigonométrique, ce qui change le signe du cosinus.

> **Conclusion.** La réponse est $\boxed{-0.8}$.`,
    r`**Étape 1 — Développer chaque cosinus.**
On écrit $\cos(a+b)=\cos a\cos b-\sin a\sin b$ et $\cos(a-b)=\cos a\cos b+\sin a\sin b$.
**Étape 2 — Additionner les deux égalités.**
En ajoutant membre à membre, les termes $-\sin a\sin b$ et $+\sin a\sin b$ s'annulent. Il reste $2\cos a\cos b$.
**Étape 3 — Conclure.**
L'égalité est vraie pour tous réels $a$ et $b$ : c'est une conséquence directe des formules d'addition.

> **Conclusion.** La réponse est « vrai ».`,
    r`**Étape 1 — Reconnaître $\cos(a+b)$.**
L'expression $\cos a\cos b-\sin a\sin b$ est égale à $\cos(a+b)$. Ici $a+b=\frac{\pi}{3}+\frac{2\pi}{3}=\pi$, donc l'expression vaut $\cos\pi=-1$.
**Étape 2 — Vérifier par le calcul direct.**
On a $\cos\frac{\pi}{3}=\frac{1}{2}$, $\cos\frac{2\pi}{3}=-\frac{1}{2}$, $\sin\frac{\pi}{3}=\frac{\sqrt3}{2}$ et $\sin\frac{2\pi}{3}=\frac{\sqrt3}{2}$. Le premier produit vaut $-\frac{1}{4}$ et le second $\frac{3}{4}$, donc la différence vaut $-\frac{1}{4}-\frac{3}{4}=-1$.
**Étape 3 — Conclure.**
Les deux méthodes donnent le même résultat.

> **Conclusion.** La réponse est $\boxed{-1}$.`,
    r`**Étape 1 — Calculer $\sin a$.**
On sait que $\cos a=\frac{3}{5}$ et que $a\in\left[\frac{3\pi}{2}\,;\,2\pi\right]$, un intervalle où le sinus est négatif. Comme $\sin^2 a=1-\frac{9}{25}=\frac{16}{25}$, on obtient $\sin a=-\frac{4}{5}$.
**Étape 2 — Appliquer la formule d'addition.**
$$\cos\left(a+\frac{\pi}{2}\right)=\cos a\cos\frac{\pi}{2}-\sin a\sin\frac{\pi}{2}=\cos a\times 0-\sin a\times 1=-\sin a.$$
**Étape 3 — Remplacer et choisir.**
Ainsi $\cos\left(a+\frac{\pi}{2}\right)=-\left(-\frac{4}{5}\right)=\frac{4}{5}$. A donne l'opposé, C et D oublient le sinus ou le signe. La proposition B est correcte.

> **Conclusion.** La bonne réponse est la proposition B : « $\frac{4}{5}$ ».`,
    r`**Étape 1 — Calculer $\sin b$.**
Comme $b\in\left[\frac{\pi}{2}\,;\,\pi\right]$, on a $\sin b\ge 0$. Or $\sin^2 b=1-\cos^2 b=1-\frac{16}{25}=\frac{9}{25}$, donc $\sin b=\frac{3}{5}$.
**Étape 2 — Appliquer la formule d'addition.**
$$\sin(a+b)=\sin a\cos b+\cos a\sin b=\frac{4}{5}\times\left(-\frac{4}{5}\right)+\frac{3}{5}\times\frac{3}{5}.$$
**Étape 3 — Calculer et vérifier.**
On obtient $-\frac{16}{25}+\frac{9}{25}=-\frac{7}{25}=-0{,}28$. Le signe est cohérent : $a$ est aigu et $b$ est obtus, leur somme peut être proche de $\pi$, dont le sinus est négatif.

> **Conclusion.** La réponse est $\boxed{-0.28}$.`,
    r`**Étape 1 — Développer chaque sinus.**
On a $\sin(a+b)=\sin a\cos b+\cos a\sin b$ et $\sin(a-b)=\sin a\cos b-\cos a\sin b$.
**Étape 2 — Additionner membre à membre.**
Les termes $+\cos a\sin b$ et $-\cos a\sin b$ s'annulent : il reste deux fois $\sin a\cos b$.
**Étape 3 — Éliminer les autres propositions.**
A correspondrait à $\sin(a+b)-\sin(a-b)$. B et C sont fausses : les produits $\sin a\sin b$ et $\cos a\cos b$ n'apparaissent pas dans les formules d'addition du sinus. La proposition D est correcte.

> **Conclusion.** La bonne réponse est la proposition D : « $2\sin a\cos b$ ».`,
    r`**Étape 1 — Vérifier A et B.**
A : en additionnant $\cos(a+b)=\cos a\cos b-\sin a\sin b$ et $\cos(a-b)=\cos a\cos b+\sin a\sin b$, les termes en $\sin a\sin b$ s'annulent ; il reste $2\cos a\cos b$. B : de même, $\sin(a+b)+\sin(a-b)=2\sin a\cos b$. A et B sont vraies.
**Étape 2 — Vérifier C et réfuter D.**
C : $\cos(a+b)-\cos(a-b)=-2\sin a\sin b$, vraie. D : $\sin(a+b)-\sin(a-b)=2\cos a\sin b$, et non $2\cos a\cos b$ ; D est fausse.
**Étape 3 — Conclure.**
Les égalités vraies sont A, B et C.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $\cos(a+b)+\cos(a-b)=2\cos a\cos b$ », la proposition B : « $\sin(a+b)+\sin(a-b)=2\sin a\cos b$ » et la proposition C : « $\cos(a+b)-\cos(a-b)=-2\sin a\sin b$ ».`,
    r`**Étape 1 — Transformer la somme.**
En développant les deux cosinus, on a $\cos(a+b)+\cos(a-b)=2\cos a\cos b$ : les termes en $\sin a\sin b$ s'annulent.
**Étape 2 — Remplacer par les valeurs données.**
On obtient $2\times\frac{3}{5}\times\frac{4}{5}=\frac{24}{25}$.
**Étape 3 — Écrire en décimal.**
$\frac{24}{25}=\frac{96}{100}=0{,}96$. Le résultat est compris entre $-2$ et $2$, ce qui est cohérent avec une somme de deux cosinus.

> **Conclusion.** La réponse est $\boxed{0.96}$.`,
    r`**Étape 1 — Calculer $a+b$ et $a-b$.**
On a $a+b=\frac{5\pi}{6}+\frac{\pi}{6}=\pi$ et $a-b=\frac{5\pi}{6}-\frac{\pi}{6}=\frac{4\pi}{6}=\frac{2\pi}{3}$.
**Étape 2 — Évaluer A, B et C.**
A : $\cos(a+b)=\cos\pi=-1$, vraie. B : $\sin(a+b)=\sin\pi=0$, vraie. C : $\sin(a-b)=\sin\frac{2\pi}{3}=\frac{\sqrt3}{2}$, qui n'est pas égal à $\frac{1}{2}$ ; C est fausse.
**Étape 3 — Évaluer D et conclure.**
D : $\cos(a-b)=\cos\frac{2\pi}{3}=-\frac{1}{2}$, vraie. On peut aussi retrouver ces valeurs avec les formules d'addition. Les affirmations vraies sont A, B et D.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $\cos(a+b)=-1$ », la proposition B : « $\sin(a+b)=0$ » et la proposition D : « $\cos(a-b)=-\frac{1}{2}$ ».`,
  ],
  "1re-trigonometrie-p5-s1": [
    r`**Étape 1 — Se placer dans le repère.**
Le plan est muni du repère orthonormé direct $(O;I;J)$ et $\mathcal{C}$ est le cercle trigonométrique, de centre $O$ et de rayon $1$.
**Étape 2 — Lire les coordonnées.**
Le point $A$ de $\mathcal{C}$ associé à l'angle $a$ a pour abscisse $\cos a$ et pour ordonnée $\sin a$ : $A(\cos a\,;\sin a)$.
**Étape 3 — Éliminer les autres propositions.**
B inverse abscisse et ordonnée. C change le signe de l'ordonnée, ce qui correspond à un angle opposé. D change le signe de l'abscisse. La proposition A est correcte.

> **Conclusion.** La bonne réponse est la proposition A : « $(\cos a\,;\sin a)$ ».`,
    r`**Étape 1 — Se placer dans le repère.**
Le point $B$ appartient au cercle trigonométrique : ses coordonnées sont l'abscisse et l'ordonnée de ce point dans le repère orthonormé direct $(O;I;J)$.
**Étape 2 — Lire les coordonnées.**
Par définition du cercle trigonométrique, le point d'angle $a+b$ a pour coordonnées $(\cos(a+b)\,;\sin(a+b))$.
**Étape 3 — Éliminer les autres propositions.**
A inverse abscisse et ordonnée. C change le signe de l'ordonnée. D échange abscisse et ordonnée avec un signe. La proposition B est correcte.

> **Conclusion.** La bonne réponse est la proposition B : « $(\cos(a+b)\,;\sin(a+b))$ ».`,
    r`**Étape 1 — Identifier l'angle entre les vecteurs.**
$A$ est d'angle $\frac{\pi}{3}$ et $B$ d'angle $\frac{2\pi}{3}$. L'angle orienté $(\overrightarrow{OA},\overrightarrow{OB})$ a pour mesure $\frac{2\pi}{3}-\frac{\pi}{3}=\frac{\pi}{3}=b$.
**Étape 2 — Utiliser le produit scalaire par l'angle.**
Les vecteurs $\overrightarrow{OA}$ et $\overrightarrow{OB}$ sont unitaires, donc $\overrightarrow{OA}\cdot\overrightarrow{OB}=1\times1\times\cos\frac{\pi}{3}=\frac{1}{2}$.
**Étape 3 — Vérifier par les coordonnées.**
$A\left(\frac{1}{2}\,;\frac{\sqrt3}{2}\right)$ et $B\left(-\frac{1}{2}\,;\frac{\sqrt3}{2}\right)$, donc le produit vaut $\frac{1}{2}\times\left(-\frac{1}{2}\right)+\frac{\sqrt3}{2}\times\frac{\sqrt3}{2}=-\frac{1}{4}+\frac{3}{4}=\frac{1}{2}$.

> **Conclusion.** La réponse est $\boxed{0.5}$.`,
    r`**Étape 1 — Rappeler la configuration.**
$A$ et $B$ sont sur le cercle trigonométrique, donc $\overrightarrow{OA}$ et $\overrightarrow{OB}$ sont deux vecteurs de norme $1$. L'angle orienté entre ces vecteurs a pour mesure $b$.
**Étape 2 — Appliquer la formule du produit scalaire.**
$\overrightarrow{OA}\cdot\overrightarrow{OB}=\overrightarrow{OA}\cdot\overrightarrow{OB}\times\cos b$ n'est pas la bonne écriture : avec les normes, on a $\overrightarrow{OA}\cdot\overrightarrow{OB}=1\times1\times\cos b=\cos b$.
**Étape 3 — Conclure.**
L'affirmation est vraie pour tous réels $a$ et $b$. Le mot attendu est « vrai ».

> **Conclusion.** La réponse est « vrai ».`,
    r`**Étape 1 — Écrire les coordonnées.**
Dans le repère orthonormé direct, $A(\cos a\,;\sin a)$ et $B(\cos(a+b)\,;\sin(a+b))$.
**Étape 2 — Appliquer la formule du produit scalaire par les coordonnées.**
$\overrightarrow{OA}\cdot\overrightarrow{OB}=x_A x_B+y_A y_B=\cos a\cos(a+b)+\sin a\sin(a+b)$.
**Étape 3 — Éliminer les autres propositions.**
A a un signe moins et un ordre inversé. B et D utilisent le produit croisé $\cos a\sin(a+b)$ ou $\sin a\cos(a+b)$, qui n'apparaît pas dans le produit scalaire par les coordonnées. La proposition C est correcte.

> **Conclusion.** La bonne réponse est la proposition C : « $\cos a\cos(a+b)+\sin a\sin(a+b)$ ».`,
    r`**Étape 1 — Calculer par les coordonnées.**
Avec $A(\cos a\,;\sin a)$ et $B(\cos(a+b)\,;\sin(a+b))$, le produit scalaire vaut $\cos a\cos(a+b)+\sin a\sin(a+b)$.
**Étape 2 — Calculer par l'angle.**
Les deux vecteurs sont unitaires et l'angle orienté entre eux mesure $b$, donc $\overrightarrow{OA}\cdot\overrightarrow{OB}=1\times1\times\cos b=\cos b$.
**Étape 3 — Égaler et choisir.**
Les deux expressions sont égales : $\cos a\cos(a+b)+\sin a\sin(a+b)=\cos b$. A comporte un signe moins erroné, B échange les rôles des produits, C donne $\sin b$ au lieu de $\cos b$. La proposition D est correcte.

> **Conclusion.** La bonne réponse est la proposition D : « $\cos a\cos(a+b)+\sin a\sin(a+b)=\cos b$ ».`,
    r`**Étape 1 — Identifier l'angle $b$.**
Ici $a=\frac{\pi}{2}$ et $b=\frac{2\pi}{3}$. Le point $B$ a donc pour angle $\frac{\pi}{2}+\frac{2\pi}{3}=\frac{3\pi}{6}+\frac{4\pi}{6}=\frac{7\pi}{6}$.
**Étape 2 — Calculer par l'angle.**
Les vecteurs sont unitaires et l'angle orienté entre eux mesure $b=\frac{2\pi}{3}$. Ainsi $\overrightarrow{OA}\cdot\overrightarrow{OB}=\cos\frac{2\pi}{3}=-\frac{1}{2}$.
**Étape 3 — Vérifier par les coordonnées.**
$A(0\,;1)$ et $B\left(-\frac{\sqrt3}{2}\,;-\frac{1}{2}\right)$. Le produit vaut $0\times\left(-\frac{\sqrt3}{2}\right)+1\times\left(-\frac{1}{2}\right)=-\frac{1}{2}=-0{,}5$.

> **Conclusion.** La réponse est $\boxed{-0.5}$.`,
    r`**Étape 1 — Principe de la substitution.**
Dans les formules d'addition pour $a+b$, on remplace $b$ par $-b$ pour obtenir celles avec $a-b$.
**Étape 2 — Utiliser parité et imparité.**
Le cosinus est pair : $\cos(-b)=\cos b$. Le sinus est impair : $\sin(-b)=-\sin b$. Par exemple $\sin(a+(-b))=\sin a\cos(-b)+\cos a(-\sin b)$, soit $\sin(a-b)=\sin a\cos b-\cos a\sin b$.
**Étape 3 — Conclure.**
Le procédé décrit donne bien les formules avec $a-b$ : l'affirmation est vraie.

> **Conclusion.** La réponse est « vrai ».`,
    r`**Étape 1 — Remplacer $b$ par $-b$ dans $\cos(a+b)$.**
$$\cos(a-b)=\cos(a+(-b))=\cos a\cos(-b)-\sin a\sin(-b).$$
**Étape 2 — Utiliser les symétries.**
Le cosinus est pair ($\cos(-b)=\cos b$) et le sinus est impair ($\sin(-b)=-\sin b$), donc $\cos(a-b)=\cos a\cos b-\sin a\times(-\sin b)=\cos a\cos b+\sin a\sin b$.
**Étape 3 — Éliminer les autres propositions.**
A correspond à $\cos(a+b)$, avec le signe moins. C et D sont les formules du sinus. La proposition B est correcte.

> **Conclusion.** La bonne réponse est la proposition B : « $\cos a\cos b+\sin a\sin b$ ».`,
    r`**Étape 1 — Vérifier A et B.**
A : le repère orthonormé direct est celui choisi pour la démonstration, vrai. B : $A$ et $B$ sont sur le cercle trigonométrique, donc $\overrightarrow{OA}$ et $\overrightarrow{OB}$ ont pour norme $1$, vrai.
**Étape 2 — Vérifier C et réfuter D.**
C : $A$ est d'angle $a$ et $B$ d'angle $a+b$, donc l'angle orienté entre les vecteurs mesure $(a+b)-a=b$, vrai. D : le produit scalaire vaut $1\times1\times\cos b=\cos b$, et non $\sin b$ ; D est fausse.
**Étape 3 — Conclure.**
Les affirmations vraies sont A, B et C.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Le repère $(O;I;J)$ est orthonormé direct. », la proposition B : « Les vecteurs $\overrightarrow{OA}$ et $\overrightarrow{OB}$ ont pour norme $1$. » et la proposition C : « L'angle orienté entre $\overrightarrow{OA}$ et $\overrightarrow{OB}$ a pour mesure $b$. ».`,
    r`**Étape 1 — Faire le remplacement.**
Dans $\sin(a+b)=\sin a\cos b+\cos a\sin b$, on remplace $b$ par $-b$ : $\sin(a-b)=\sin a\cos(-b)+\cos a\sin(-b)$.
**Étape 2 — Utiliser l'imparité du sinus.**
On sait que $\cos(-b)=\cos b$ et que $\sin(-b)=-\sin b$. Donc $\sin(a-b)=\sin a\cos b-\cos a\sin b$.
**Étape 3 — Éliminer les autres propositions.**
A garde le signe plus de $\sin(a+b)$. B et C sont des expressions obtenues par des erreurs de signe ou qui mélangent sinus et sinus. La proposition D est correcte.

> **Conclusion.** La bonne réponse est la proposition D : « $\sin(a-b)=\sin a\cos b-\cos a\sin b$ ».`,
    r`**Étape 1 — Calculer l'angle $b$.**
On a $a=\frac{\pi}{4}$ et l'angle de $B$ est $\frac{5\pi}{4}$, donc $b=\frac{5\pi}{4}-\frac{\pi}{4}=\pi$.
**Étape 2 — Appliquer la propriété du produit scalaire.**
Les vecteurs sont unitaires et l'angle entre eux mesure $b=\pi$, donc $\overrightarrow{OA}\cdot\overrightarrow{OB}=\cos\pi=-1$.
**Étape 3 — Vérifier par les coordonnées.**
$A\left(\frac{\sqrt2}{2}\,;\frac{\sqrt2}{2}\right)$ et $B\left(-\frac{\sqrt2}{2}\,;-\frac{\sqrt2}{2}\right)$. Le produit vaut $-\frac{1}{2}-\frac{1}{2}=-1$, ce qui confirme le résultat.

> **Conclusion.** La réponse est $\boxed{-1}$.`,
    r`**Étape 1 — Lire les coordonnées après rotation.**
Le point du cercle trigonométrique d'angle $x$ a pour coordonnées $(\cos x\,;\sin x)$. Après une rotation d'un quart de tour dans le sens direct, on obtient le point d'angle $x+\frac{\pi}{2}$, de coordonnées $(-\sin x\,;\cos x)$.
**Étape 2 — Identifier abscisse et ordonnée.**
On en déduit $\cos\left(x+\frac{\pi}{2}\right)=-\sin x$ et $\sin\left(x+\frac{\pi}{2}\right)=\cos x$.
**Étape 3 — Conclure.**
L'énoncé donne $\cos\left(x+\frac{\pi}{2}\right)=\sin x$, ce qui est faux : il manque le signe moins. Le mot attendu est « faux ».

> **Conclusion.** La réponse est « faux ».`,
    r`**Étape 1 — Calculer le produit scalaire par les coordonnées.**
Avec $A\left(\frac{1}{2}\,;\frac{\sqrt3}{2}\right)$ et $B\left(-\frac{\sqrt3}{2}\,;\frac{1}{2}\right)$ :
$$\overrightarrow{OA}\cdot\overrightarrow{OB}=\frac{1}{2}\times\left(-\frac{\sqrt3}{2}\right)+\frac{\sqrt3}{2}\times\frac{1}{2}=-\frac{\sqrt3}{4}+\frac{\sqrt3}{4}=0.$$
**Étape 2 — Interpréter par les angles.**
$A$ correspond à l'angle $\frac{\pi}{3}$ et $B$ à l'angle $\frac{5\pi}{6}$. L'angle entre les vecteurs vaut $\frac{5\pi}{6}-\frac{\pi}{3}=\frac{\pi}{2}$, et $\cos\frac{\pi}{2}=0$.
**Étape 3 — Conclure.**
Les deux méthodes donnent un produit scalaire nul : les vecteurs sont orthogonaux.

> **Conclusion.** La réponse est $\boxed{0}$.`,
    r`**Étape 1 — Effet de la rotation sur les coordonnées.**
Le point d'angle $x$ a pour coordonnées $(\cos x\,;\sin x)$. Une rotation d'un quart de tour dans le sens direct l'envoie sur le point d'angle $x+\frac{\pi}{2}$, de coordonnées $(-\sin x\,;\cos x)$.
**Étape 2 — Écrire les deux égalités.**
On lit l'abscisse et l'ordonnée : $\cos\left(x+\frac{\pi}{2}\right)=-\sin x$ et $\sin\left(x+\frac{\pi}{2}\right)=\cos x$.
**Étape 3 — Choisir la proposition.**
L'égalité qui traduit le passage du cosinus au sinus est $\sin\left(x+\frac{\pi}{2}\right)=\cos x$ : proposition A. B a le mauvais signe, C est fausse (le cosinus décalé vaut $-\sin x$) et D est sans rapport.

> **Conclusion.** La bonne réponse est la proposition A : « $\sin\left(x+\frac{\pi}{2}\right)=\cos x$ ».`,
    r`**Étape 1 — Calculer l'angle entre les vecteurs.**
$A$ est d'angle $\frac{\pi}{6}$ et $B$ d'angle $\frac{5\pi}{12}$. La mesure de l'angle orienté $(\overrightarrow{OA},\overrightarrow{OB})$ est $b=\frac{5\pi}{12}-\frac{\pi}{6}=\frac{5\pi}{12}-\frac{2\pi}{12}=\frac{3\pi}{12}=\frac{\pi}{4}$.
**Étape 2 — Calculer le produit scalaire exact.**
Les vecteurs sont unitaires : $\overrightarrow{OA}\cdot\overrightarrow{OB}=\cos\frac{\pi}{4}=\frac{\sqrt2}{2}$.
**Étape 3 — Arrondir au centième.**
$\frac{\sqrt2}{2}\approx 0{,}7071$. Le chiffre des centièmes est $0$ et le chiffre suivant est $7$, donc on arrondit à $0{,}71$.

> **Conclusion.** La réponse est $\boxed{0.71}$.`,
    r`**Étape 1 — Transformer les termes décalés.**
Pour tout réel $a$, le point d'angle $a+\frac{\pi}{2}$ a pour coordonnées $(-\sin a\,;\cos a)$. Donc $\cos\left(a+\frac{\pi}{2}\right)=-\sin a$ et $\sin\left(a+\frac{\pi}{2}\right)=\cos a$.
**Étape 2 — Remplacer dans l'expression.**
$$\cos\left(a+\frac{\pi}{2}\right)\cos b-\sin\left(a+\frac{\pi}{2}\right)\sin b=-\sin a\cos b-\cos a\sin b.$$
**Étape 3 — Factoriser par $-1$ et choisir.**
L'expression vaut $-(\sin a\cos b+\cos a\sin b)=-\sin(a+b)$. A et B donnent le sinus d'une différence ou de la somme sans signe, D donne un cosinus. La proposition C est correcte.

> **Conclusion.** La bonne réponse est la proposition C : « $-\sin(a+b)$ ».`,
    r`**Étape 1 — Vérifier A et B.**
A : en remplaçant $b$ par $-b$ dans $\cos(a+b)$ et en utilisant la parité du cosinus, on obtient $\cos(a-b)=\cos a\cos b+\sin a\sin b$, vrai. B : de même, $\sin(a-b)=\sin a\cos b-\cos a\sin b$, vrai.
**Étape 2 — Réfuter C.**
C est fausse : la fonction sinus est impaire, ce qui s'écrit $\sin(-b)=-\sin b$ ; le mot « paire » est erroné.
**Étape 3 — Vérifier D et conclure.**
D : le cosinus est pair, donc $\cos(-b)=\cos b$ pour tout réel $b$, vrai. Les affirmations vraies sont A, B et D.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Pour tous réels $a$ et $b$, $\cos(a-b)=\cos a\cos b+\sin a\sin b$. », la proposition B : « Pour tous réels $a$ et $b$, $\sin(a-b)=\sin a\cos b-\cos a\sin b$. » et la proposition D : « Pour tout réel $b$, $\cos(-b)=\cos b$. ».`,
    r`**Étape 1 — Traduire le produit scalaire.**
$A$ est d'angle $\frac{\pi}{6}$ et $B$ d'angle $\frac{\pi}{6}+b$, donc l'angle orienté entre $\overrightarrow{OA}$ et $\overrightarrow{OB}$ mesure $b$. Les vecteurs étant unitaires, $\overrightarrow{OA}\cdot\overrightarrow{OB}=\cos b$.
**Étape 2 — Résoudre $\cos b=\frac{1}{2}$.**
L'énoncé donne $\cos b=\frac{1}{2}$. Sur l'intervalle $\left]0\,;\,\pi\right[$, la seule solution est $b=\frac{\pi}{3}$.
**Étape 3 — Identifier $k$.**
Ainsi $b=\frac{\pi}{k}$ avec $k=3$. L'entier cherché est donc $3$.

> **Conclusion.** La réponse est $\boxed{3}$.`,
    r`**Étape 1 — Vérifier A et B.**
A : $A$ est d'angle $\frac{\pi}{3}$, donc ses coordonnées sont $\left(\cos\frac{\pi}{3}\,;\sin\frac{\pi}{3}\right)=\left(\frac{1}{2}\,;\frac{\sqrt3}{2}\right)$, vrai. Pour B : $B$ est d'angle $\frac{\pi}{3}+\frac{\pi}{2}=\frac{5\pi}{6}$, donc $\overrightarrow{OA}\cdot\overrightarrow{OB}=\cos b=\cos\frac{\pi}{2}=0$, vrai.
**Étape 2 — Réfuter C.**
Les coordonnées de $B$ sont $\left(\cos\frac{5\pi}{6}\,;\sin\frac{5\pi}{6}\right)=\left(-\frac{\sqrt3}{2}\,;\frac{1}{2}\right)$. L'abscisse proposée est positive : C est fausse.
**Étape 3 — Vérifier D et conclure.**
D : le produit scalaire est nul et les vecteurs sont non nuls, donc les droites $(OA)$ et $(OB)$ sont perpendiculaires, vrai. Les affirmations vraies sont A, B et D.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $A$ a pour coordonnées $\left(\frac{1}{2}\,;\,\frac{\sqrt3}{2}\right)$. », la proposition B : « $\overrightarrow{OA}\cdot\overrightarrow{OB}=0$. » et la proposition D : « Les droites $(OA)$ et $(OB)$ sont perpendiculaires. ».`,
  ],
  "1re-trigonometrie-p5-s2": [
    r`**Étape 1 — Poser $b=a$ dans la formule d'addition.**
On sait que $\cos(a+b)=\cos a\cos b-\sin a\sin b$ pour tous réels $a$ et $b$. En choisissant $b=a$, le membre de gauche devient $\cos(a+a)=\cos 2a$.
**Étape 2 — Remplacer dans le membre de droite.**
Le membre de droite devient $\cos a\cos a-\sin a\sin a=\cos^2 a-\sin^2 a$. On obtient donc $\cos 2a=\cos^2 a-\sin^2 a$.
**Étape 3 — Éliminer les autres propositions.**
A utilise un signe plus, ce qui donnerait $\cos^2 a+\sin^2 a=1$. C est l'opposé de la bonne formule. D est la formule de $\sin 2a$. La proposition B est correcte.

> **Conclusion.** La bonne réponse est la proposition B : « $\cos 2a=\cos^2 a-\sin^2 a$ ».`,
    r`**Étape 1 — Poser $b=a$ dans la formule du sinus.**
On sait que $\sin(a+b)=\sin a\cos b+\cos a\sin b$. Avec $b=a$, le membre de gauche vaut $\sin(a+a)=\sin 2a$.
**Étape 2 — Simplifier le membre de droite.**
On obtient $\sin a\cos a+\cos a\sin a=2\sin a\cos a$. Donc $\sin 2a=2\sin a\cos a$.
**Étape 3 — Éliminer les autres propositions.**
A oublie le facteur $\cos a$. B est la formule de $\cos 2a$. D vaut $1$ pour tout $a$, ce qui ne peut pas être $\sin 2a$ puisque par exemple $\sin\pi=0$. La proposition C est correcte.

> **Conclusion.** La bonne réponse est la proposition C : « $\sin 2a=2\sin a\cos a$ ».`,
    r`**Étape 1 — Écrire la formule de duplication.**
Pour tout réel $a$, $\cos 2a=2\cos^2 a-1$. En prenant $a=\frac{\pi}{3}$, on obtient $2a=\frac{2\pi}{3}$.
**Étape 2 — Remplacer $\cos\frac{\pi}{3}$ par sa valeur.**
Comme $\cos\frac{\pi}{3}=\frac{1}{2}$ :
$$\cos\frac{2\pi}{3}=2\times\left(\frac{1}{2}\right)^2-1=2\times\frac{1}{4}-1=\frac{1}{2}-1=-\frac{1}{2}.$$
**Étape 3 — Vérifier.**
$\frac{2\pi}{3}$ est un angle dont le cosinus vaut bien $-0{,}5$. Le résultat est cohérent.

> **Conclusion.** La réponse est $\boxed{-0.5}$.`,
    r`**Étape 1 — Écrire la formule de duplication du cosinus.**
Pour tout réel $a$, $\cos 2a=1-2\sin^2 a$.
**Étape 2 — Isoler $\sin^2 a$.**
On retranche $1$ puis on divise par $-2$ : $1-\cos 2a=2\sin^2 a$, donc $\sin^2 a=\frac{1-\cos 2a}{2}$.
**Étape 3 — Vérifier sur un exemple et conclure.**
Pour $x=\frac{\pi}{4}$ : $\sin^2\frac{\pi}{4}=\frac{1}{2}$ et $\frac{1-\cos\frac{\pi}{2}}{2}=\frac{1-0}{2}=\frac{1}{2}$. En remplaçant $a$ par $x$, on obtient donc exactement la formule énoncée : l'affirmation est vraie.

> **Conclusion.** La réponse est « vrai ».`,
    r`**Étape 1 — Relier l'expression à une formule connue.**
La formule de duplication du cosinus donne $\cos 2a=\cos^2 a-\sin^2 a$. Comme $\sin^2 a=1-\cos^2 a$, on a $\cos 2a=\cos^2 a-(1-\cos^2 a)=2\cos^2 a-1$.
**Étape 2 — Conclure sur l'expression.**
Ainsi $2\cos^2 a-1=\cos 2a$ pour tout réel $a$.
**Étape 3 — Éliminer les autres propositions.**
B correspond à $\sin 2a=2\sin a\cos a$, qui n'est pas égal à $2\cos^2 a-1$. C est l'opposé de $\cos 2a$. D est une expression voisine de $\sin^2 a$ et ne convient pas. La proposition A est correcte.

> **Conclusion.** La bonne réponse est la proposition A : « $\cos 2a$ ».`,
    r`**Étape 1 — Choisir la formule adaptée.**
On connaît $\cos a=\frac{1}{3}$ et on cherche $\cos 2a$. La formule $\cos 2a=2\cos^2 a-1$ utilise uniquement $\cos a$.
**Étape 2 — Calculer.**
$$\cos 2a=2\times\left(\frac{1}{3}\right)^2-1=2\times\frac{1}{9}-1=\frac{2}{9}-\frac{9}{9}=-\frac{7}{9}.$$
**Étape 3 — Éliminer les autres propositions.**
A est l'opposé du résultat (erreur de signe). B et C proviennent d'erreurs de calcul ou de l'oubli du carré. La proposition D est correcte.

> **Conclusion.** La bonne réponse est la proposition D : « $-\frac{7}{9}$ ».`,
    r`**Étape 1 — Choisir la formule.**
On connaît $\sin a=\frac{1}{4}$ et on cherche $\cos 2a$. La formule $\cos 2a=1-2\sin^2 a$ ne fait intervenir que $\sin a$.
**Étape 2 — Calculer.**
$$\cos 2a=1-2\times\left(\frac{1}{4}\right)^2=1-2\times\frac{1}{16}=1-\frac{1}{8}=\frac{7}{8}.$$
**Étape 3 — Écrire le résultat.**
$\frac{7}{8}=0{,}875$. L'appartenance de $a$ à $\left[0\,;\frac{\pi}{2}\right]$ n'intervient pas, car $\cos 2a$ ne dépend que de $\sin^2 a$.

> **Conclusion.** La réponse est $\boxed{0.875}$.`,
    r`**Étape 1 — Énoncer la formule correcte.**
Pour tout réel $a$, la formule de duplication du sinus est $\sin 2a=2\sin a\cos a$.
**Étape 2 — Comparer avec l'énoncé.**
L'énoncé propose $\sin 2a=\sin a\cos a$ : il manque le facteur $2$. L'égalité est donc fausse en général.
**Étape 3 — Donner un contre-exemple.**
Pour $a=\frac{\pi}{4}$ : $\sin 2a=\sin\frac{\pi}{2}=1$, tandis que $\sin a\cos a=\frac{\sqrt2}{2}\times\frac{\sqrt2}{2}=\frac{1}{2}$. Les deux membres diffèrent.

> **Conclusion.** La réponse est « faux ».`,
    r`**Étape 1 — Partir de la formule du cosinus double.**
On sait que $\cos 2x=2\cos^2 x-1$ pour tout réel $x$.
**Étape 2 — Isoler $\cos^2 x$.**
On ajoute $1$ aux deux membres : $2\cos^2 x=1+\cos 2x$. On divise ensuite par $2$ : $\cos^2 x=\frac{1+\cos 2x}{2}$.
**Étape 3 — Éliminer les autres propositions.**
A donne $\sin^2 x$. C et D oublient la division par $2$ ou donnent une quantité différente. La proposition B est correcte.

> **Conclusion.** La bonne réponse est la proposition B : « $\frac{1+\cos 2x}{2}$ ».`,
    r`**Étape 1 — Vérifier A et B.**
A : $\cos 2a=\cos^2 a-\sin^2 a$ et $\sin^2 a=1-\cos^2 a$ donnent $\cos 2a=2\cos^2 a-1$. Vraie. B : de même, $\cos 2a=\cos^2 a-\sin^2 a=(1-\sin^2 a)-\sin^2 a=1-2\sin^2 a$. Vraie.
**Étape 2 — Vérifier C et réfuter D.**
C : $\sin(a+a)=\sin a\cos a+\cos a\sin a=2\sin a\cos a$. Vraie. D est fausse : $\cos^2 a+\sin^2 a=1$, qui n'est pas égal à $\cos 2a$ en général (pour $a=\frac{\pi}{3}$, $\cos 2a=-\frac{1}{2}$).
**Étape 3 — Conclure.**
Les égalités vraies sont A, B et C.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $\cos 2a=2\cos^2 a-1$ », la proposition B : « $\cos 2a=1-2\sin^2 a$ » et la proposition C : « $\sin 2a=2\sin a\cos a$ ».`,
    r`**Étape 1 — Identifier les données utiles.**
On connaît $\cos a=\frac{4}{5}$ et $\sin a=\frac{3}{5}$. La formule de duplication du sinus est $\sin 2a=2\sin a\cos a$.
**Étape 2 — Calculer.**
$$\sin 2a=2\times\frac{3}{5}\times\frac{4}{5}=\frac{2\times 3\times 4}{25}=\frac{24}{25}.$$
**Étape 3 — Éliminer les autres propositions.**
A oublie le facteur $2$. B et C correspondent à des erreurs de calcul ou de signe. La proposition D est correcte.

> **Conclusion.** La bonne réponse est la proposition D : « $\frac{24}{25}$ ».`,
    r`**Étape 1 — Reconnaître la formule de duplication.**
Pour tout réel $a$, $\sin 2a=2\sin a\cos a$. En prenant $a=\frac{\pi}{8}$, on obtient $2\sin\frac{\pi}{8}\cos\frac{\pi}{8}=\sin\left(2\times\frac{\pi}{8}\right)=\sin\frac{\pi}{4}$.
**Étape 2 — Calculer la valeur exacte.**
On sait que $\sin\frac{\pi}{4}=\frac{\sqrt2}{2}$.
**Étape 3 — Arrondir au centième.**
$\frac{\sqrt2}{2}\approx 0{,}7071$. Le chiffre des centièmes est $0$ et le chiffre suivant est $7$, donc l'arrondi au centième est $0{,}71$.

> **Conclusion.** La réponse est $\boxed{0.71}$.`,
    r`**Étape 1 — Relier l'expression à la duplication.**
Pour tous réels $a$ et $b$, $\cos(a+b)=\cos a\cos b-\sin a\sin b$. En prenant $b=a$, on obtient $\cos 2a=\cos^2 a-\sin^2 a$.
**Étape 2 — Appliquer à $x$.**
En remplaçant $a$ par $x$, on a $\cos^2 x-\sin^2 x=\cos 2x$ pour tout réel $x$.
**Étape 3 — Vérifier et conclure.**
Pour $x=0$ : $\cos^2 0-\sin^2 0=1-0=1$ et $\cos 0=1$. On peut aussi retrouver l'égalité avec $\cos^2 x+\sin^2 x=1$. L'égalité énoncée est donc vraie pour tout réel $x$.

> **Conclusion.** La réponse est « vrai ».`,
    r`**Étape 1 — Calculer $\sin x$.**
Comme $x\in\left[0\,;\frac{\pi}{2}\right]$, on a $\sin x\ge 0$. Or $\sin^2 x=1-\cos^2 x=1-\frac{1}{16}=\frac{15}{16}$, donc $\sin x=\frac{\sqrt{15}}{4}$.
**Étape 2 — Appliquer la formule de duplication.**
$$\sin 2x=2\sin x\cos x=2\times\frac{\sqrt{15}}{4}\times\frac{1}{4}=\frac{\sqrt{15}}{8}.$$
**Étape 3 — Arrondir au centième.**
$\sqrt{15}\approx 3{,}873$, donc $\frac{\sqrt{15}}{8}\approx 0{,}4841$. Le chiffre des centièmes est $8$ et le suivant est $4$, donc l'arrondi est $0{,}48$.

> **Conclusion.** La réponse est $\boxed{0.48}$.`,
    r`**Étape 1 — Utiliser la formule de $\cos^2 x$.**
On sait que $\cos^2 x=\frac{1+\cos 2x}{2}$ pour tout réel $x$.
**Étape 2 — Remplacer $\cos 2x$ par sa valeur.**
$$\cos^2 x=\frac{1+\frac{1}{3}}{2}=\frac{\frac{4}{3}}{2}=\frac{2}{3}.$$
**Étape 3 — Éliminer les autres propositions.**
A correspond à $\cos 2x$ lui-même. B et D proviennent d'une division ou d'une addition erronée. La proposition C est correcte.

> **Conclusion.** La bonne réponse est la proposition C : « $\frac{2}{3}$ ».`,
    r`**Étape 1 — Calculer $\cos x$.**
Pour $x\in\left[\frac{\pi}{2}\,;\pi\right]$, on a $\cos x\le 0$. Or $\cos^2 x=1-\sin^2 x=1-\frac{9}{25}=\frac{16}{25}$, donc $\cos x=-\frac{4}{5}$.
**Étape 2 — Appliquer la formule de duplication.**
$$\sin 2x=2\sin x\cos x=2\times\frac{3}{5}\times\left(-\frac{4}{5}\right)=-\frac{24}{25}.$$
**Étape 3 — Écrire en décimal.**
$-\frac{24}{25}=-0{,}96$. Le signe négatif est cohérent : $x$ est obtus, donc $2x$ est un angle dont le sinus peut être négatif.

> **Conclusion.** La réponse est $\boxed{-0.96}$.`,
    r`**Étape 1 — Factoriser l'expression.**
On reconnaît une différence de carrés :
$$\cos^4 x-\sin^4 x=(\cos^2 x)^2-(\sin^2 x)^2=(\cos^2 x-\sin^2 x)(\cos^2 x+\sin^2 x).$$
**Étape 2 — Simplifier chaque facteur.**
Le second facteur vaut $1$. Le premier est $\cos^2 x-\sin^2 x=\cos 2x$ par la formule de duplication.
**Étape 3 — Conclure.**
Ainsi $\cos^4 x-\sin^4 x=\cos 2x$. B correspondrait au sinus, C à une constante et D à un carré. La proposition A est correcte.

> **Conclusion.** La bonne réponse est la proposition A : « $\cos 2x$ ».`,
    r`**Étape 1 — Vérifier A, B et D.**
A : en isolant $\cos^2 x$ dans $\cos 2x=2\cos^2 x-1$, on obtient $\cos^2 x=\frac{1+\cos 2x}{2}$. Vraie. B : en isolant $\sin^2 x$ dans $\cos 2x=1-2\sin^2 x$, on obtient $\sin^2 x=\frac{1-\cos 2x}{2}$. Vraie. D est la formule de duplication du sinus. Vraie.
**Étape 2 — Réfuter C.**
C est fausse : la formule correcte est $\cos 2x=2\cos^2 x-1$, et non $1-2\cos^2 x$, qui est l'opposé.
**Étape 3 — Conclure.**
Les égalités vraies sont A, B et D.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $\cos^2 x=\frac{1+\cos 2x}{2}$ », la proposition B : « $\sin^2 x=\frac{1-\cos 2x}{2}$ » et la proposition D : « $\sin 2x=2\sin x\cos x$ ».`,
    r`**Étape 1 — Élever au carré.**
On sait que $\sin a+\cos a=\frac{1}{2}$. En élevant au carré :
$$(\sin a+\cos a)^2=\sin^2 a+2\sin a\cos a+\cos^2 a.$$
**Étape 2 — Utiliser $\cos^2 a+\sin^2 a=1$ et la duplication.**
On a $\sin^2 a+\cos^2 a=1$ et $2\sin a\cos a=\sin 2a$, donc $(\sin a+\cos a)^2=1+\sin 2a$.
**Étape 3 — Résoudre.**
Ainsi $1+\sin 2a=\left(\frac{1}{2}\right)^2=\frac{1}{4}$, donc $\sin 2a=\frac{1}{4}-1=-\frac{3}{4}=-0{,}75$.

> **Conclusion.** La réponse est $\boxed{-0.75}$.`,
    r`**Étape 1 — Calculer $\cos 2a$ et $\sin 2a$.**
Avec $\cos a=\frac{3}{5}$ et $\sin a=\frac{4}{5}$ : $\cos 2a=\cos^2 a-\sin^2 a=\frac{9}{25}-\frac{16}{25}=-\frac{7}{25}$, donc A est vraie. De plus $\sin 2a=2\sin a\cos a=2\times\frac{4}{5}\times\frac{3}{5}=\frac{24}{25}$, donc B est vraie et D est fausse.
**Étape 2 — Vérifier C.**
$\cos^2 a=\left(\frac{3}{5}\right)^2=\frac{9}{25}$. D'autre part $\frac{1+\cos 2a}{2}=\frac{1-\frac{7}{25}}{2}=\frac{\frac{18}{25}}{2}=\frac{9}{25}$. C est vraie.
**Étape 3 — Conclure.**
Les affirmations vraies sont A, B et C.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $\cos 2a=-\frac{7}{25}$ », la proposition B : « $\sin 2a=\frac{24}{25}$ » et la proposition C : « $\cos^2 a=\frac{1+\cos 2a}{2}$ ».`,
  ],
  "1re-trigonometrie-p5-s3": [
    r`**Étape 1 — Chercher une somme d'angles remarquables.**
On veut écrire $\frac{11\pi}{12}$ comme somme de deux angles dont on connaît le sinus et le cosinus. On repère que $\frac{2\pi}{3}=\frac{8\pi}{12}$ et que $\frac{\pi}{4}=\frac{3\pi}{12}$.
**Étape 2 — Additionner.**
$\frac{8\pi}{12}+\frac{3\pi}{12}=\frac{11\pi}{12}$, donc $\frac{11\pi}{12}=\frac{2\pi}{3}+\frac{\pi}{4}$.
**Étape 3 — Éliminer les autres propositions.**
A donne $\frac{7\pi}{12}$, C donne $\frac{3\pi}{4}=\frac{9\pi}{12}$ et D donne $\frac{13\pi}{12}$. La proposition B est correcte.

> **Conclusion.** La bonne réponse est la proposition B : « $\frac{11\pi}{12}=\frac{2\pi}{3}+\frac{\pi}{4}$ ».`,
    r`**Étape 1 — Décomposer l'angle.**
$\frac{5\pi}{12}=\frac{2\pi}{12}+\frac{3\pi}{12}=\frac{\pi}{6}+\frac{\pi}{4}$.
**Étape 2 — Appliquer la formule d'addition.**
$$\cos\frac{5\pi}{12}=\cos\left(\frac{\pi}{6}+\frac{\pi}{4}\right)=\cos\frac{\pi}{6}\cos\frac{\pi}{4}-\sin\frac{\pi}{6}\sin\frac{\pi}{4}=\frac{\sqrt3}{2}\times\frac{\sqrt2}{2}-\frac{1}{2}\times\frac{\sqrt2}{2}=\frac{\sqrt6-\sqrt2}{4}.$$
**Étape 3 — Éliminer les autres propositions.**
A est $\cos\frac{\pi}{12}$ (ou $\sin\frac{5\pi}{12}$). B est l'opposé du résultat. D ne correspond pas aux valeurs des angles remarquables. La proposition C est correcte.

> **Conclusion.** La bonne réponse est la proposition C : « $\frac{\sqrt6-\sqrt2}{4}$ ».`,
    r`**Étape 1 — Décomposer l'angle.**
$\frac{7\pi}{12}=\frac{4\pi}{12}+\frac{3\pi}{12}=\frac{\pi}{3}+\frac{\pi}{4}$.
**Étape 2 — Calculer la valeur exacte.**
$$\sin\frac{7\pi}{12}=\sin\left(\frac{\pi}{3}+\frac{\pi}{4}\right)=\sin\frac{\pi}{3}\cos\frac{\pi}{4}+\cos\frac{\pi}{3}\sin\frac{\pi}{4}=\frac{\sqrt3}{2}\times\frac{\sqrt2}{2}+\frac{1}{2}\times\frac{\sqrt2}{2}=\frac{\sqrt6+\sqrt2}{4}.$$
**Étape 3 — Arrondir au centième.**
$\sqrt6\approx 2{,}449$ et $\sqrt2\approx 1{,}414$, donc $\frac{\sqrt6+\sqrt2}{4}\approx\frac{3{,}863}{4}\approx 0{,}966$. L'arrondi au centième est $0{,}97$.

> **Conclusion.** La réponse est $\boxed{0.97}$.`,
    r`**Étape 1 — Mettre au même dénominateur.**
$\frac{\pi}{6}=\frac{2\pi}{12}$ et $\frac{\pi}{4}=\frac{3\pi}{12}$.
**Étape 2 — Additionner.**
$\frac{\pi}{6}+\frac{\pi}{4}=\frac{2\pi}{12}+\frac{3\pi}{12}=\frac{5\pi}{12}$.
**Étape 3 — Conclure.**
La décomposition proposée est exacte : elle permet d'appliquer la formule d'addition du sinus avec $a=\frac{\pi}{6}$ et $b=\frac{\pi}{4}$. L'affirmation est vraie.

> **Conclusion.** La réponse est « vrai ».`,
    r`**Étape 1 — Décomposer l'angle.**
$\frac{11\pi}{12}=\frac{8\pi}{12}+\frac{3\pi}{12}=\frac{2\pi}{3}+\frac{\pi}{4}$.
**Étape 2 — Appliquer la formule d'addition.**
$$\sin\frac{11\pi}{12}=\sin\left(\frac{2\pi}{3}+\frac{\pi}{4}\right)=\sin\frac{2\pi}{3}\cos\frac{\pi}{4}+\cos\frac{2\pi}{3}\sin\frac{\pi}{4}=\frac{\sqrt3}{2}\times\frac{\sqrt2}{2}+\left(-\frac{1}{2}\right)\times\frac{\sqrt2}{2}=\frac{\sqrt6-\sqrt2}{4}.$$
**Étape 3 — Éliminer les autres propositions.**
B est l'opposé du résultat. C est négatif alors que $\frac{11\pi}{12}$ est un angle obtus de sinus positif. D ne correspond pas aux valeurs remarquables. La proposition A est correcte.

> **Conclusion.** La bonne réponse est la proposition A : « $\frac{\sqrt6-\sqrt2}{4}$ ».`,
    r`**Étape 1 — Décomposer l'angle.**
$\frac{11\pi}{12}=\frac{2\pi}{3}+\frac{\pi}{4}$.
**Étape 2 — Appliquer la formule d'addition.**
$$\cos\frac{11\pi}{12}=\cos\left(\frac{2\pi}{3}+\frac{\pi}{4}\right)=\cos\frac{2\pi}{3}\cos\frac{\pi}{4}-\sin\frac{2\pi}{3}\sin\frac{\pi}{4}=\left(-\frac{1}{2}\right)\times\frac{\sqrt2}{2}-\frac{\sqrt3}{2}\times\frac{\sqrt2}{2}=-\frac{\sqrt2+\sqrt6}{4}.$$
**Étape 3 — Choisir la proposition.**
Le résultat s'écrit $-\frac{\sqrt6+\sqrt2}{4}$, ce qui correspond à D. A est positif (c'est $\cos\frac{\pi}{12}$), B est $\cos\frac{5\pi}{12}$ et C est $\cos\frac{7\pi}{12}$. La proposition D est correcte.

> **Conclusion.** La bonne réponse est la proposition D : « $-\frac{\sqrt6+\sqrt2}{4}$ ».`,
    r`**Étape 1 — Décomposer l'angle.**
$\frac{13\pi}{12}=\frac{9\pi}{12}+\frac{4\pi}{12}=\frac{3\pi}{4}+\frac{\pi}{3}$.
**Étape 2 — Calculer la valeur exacte.**
$$\cos\frac{13\pi}{12}=\cos\left(\frac{3\pi}{4}+\frac{\pi}{3}\right)=\cos\frac{3\pi}{4}\cos\frac{\pi}{3}-\sin\frac{3\pi}{4}\sin\frac{\pi}{3}=\left(-\frac{\sqrt2}{2}\right)\times\frac{1}{2}-\frac{\sqrt2}{2}\times\frac{\sqrt3}{2}=-\frac{\sqrt2+\sqrt6}{4}.$$
**Étape 3 — Arrondir au centième.**
$\frac{\sqrt2+\sqrt6}{4}\approx\frac{1{,}414+2{,}449}{4}\approx 0{,}966$, donc $\cos\frac{13\pi}{12}\approx -0{,}966$. L'arrondi au centième est $-0{,}97$.

> **Conclusion.** La réponse est $\boxed{-0.97}$.`,
    r`**Étape 1 — Calculer le membre de droite.**
Le membre de droite est $\cos\frac{\pi}{3}\cos\frac{\pi}{4}-\sin\frac{\pi}{3}\sin\frac{\pi}{4}=\cos\left(\frac{\pi}{3}+\frac{\pi}{4}\right)=\cos\frac{7\pi}{12}$.
**Étape 2 — Comparer les angles.**
Or $\frac{\pi}{3}+\frac{\pi}{4}=\frac{4\pi}{12}+\frac{3\pi}{12}=\frac{7\pi}{12}$, qui est différent de $\frac{11\pi}{12}$.
**Étape 3 — Conclure.**
Le membre de droite vaut $\cos\frac{7\pi}{12}\approx -0{,}259$, tandis que $\cos\frac{11\pi}{12}\approx -0{,}966$. L'égalité est fausse.

> **Conclusion.** La réponse est « faux ».`,
    r`**Étape 1 — Décomposer l'angle.**
$\frac{13\pi}{12}=\frac{3\pi}{4}+\frac{\pi}{3}$.
**Étape 2 — Appliquer la formule d'addition.**
$$\sin\frac{13\pi}{12}=\sin\left(\frac{3\pi}{4}+\frac{\pi}{3}\right)=\sin\frac{3\pi}{4}\cos\frac{\pi}{3}+\cos\frac{3\pi}{4}\sin\frac{\pi}{3}=\frac{\sqrt2}{2}\times\frac{1}{2}+\left(-\frac{\sqrt2}{2}\right)\times\frac{\sqrt3}{2}=\frac{\sqrt2-\sqrt6}{4}.$$
**Étape 3 — Éliminer les autres propositions.**
A est positif, B est $\frac{\sqrt6-\sqrt2}{4}$, soit l'opposé du résultat, et D vaut $-\frac{\sqrt6+\sqrt2}{4}$. La proposition C est correcte.

> **Conclusion.** La bonne réponse est la proposition C : « $\frac{\sqrt2-\sqrt6}{4}$ ».`,
    r`**Étape 1 — Vérifier A, B et C.**
A : $\frac{\pi}{6}+\frac{\pi}{4}=\frac{2\pi}{12}+\frac{3\pi}{12}=\frac{5\pi}{12}$, vrai. B : $\frac{2\pi}{3}+\frac{\pi}{4}=\frac{8\pi}{12}+\frac{3\pi}{12}=\frac{11\pi}{12}$, vrai. C : $\frac{3\pi}{4}+\frac{\pi}{3}=\frac{9\pi}{12}+\frac{4\pi}{12}=\frac{13\pi}{12}$, vrai.
**Étape 2 — Réfuter D.**
D : $\frac{\pi}{2}+\frac{\pi}{3}=\frac{3\pi}{6}+\frac{2\pi}{6}=\frac{5\pi}{6}=\frac{10\pi}{12}$, qui n'est pas $\frac{7\pi}{12}$. D est fausse.
**Étape 3 — Conclure.**
Les décompositions correctes sont A, B et C.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $\frac{5\pi}{12}=\frac{\pi}{6}+\frac{\pi}{4}$ », la proposition B : « $\frac{11\pi}{12}=\frac{2\pi}{3}+\frac{\pi}{4}$ » et la proposition C : « $\frac{13\pi}{12}=\frac{3\pi}{4}+\frac{\pi}{3}$ ».`,
    r`**Étape 1 — Utiliser la décomposition donnée.**
$\frac{17\pi}{12}=\frac{7\pi}{6}+\frac{\pi}{4}$.
**Étape 2 — Appliquer la formule d'addition.**
$$\sin\frac{17\pi}{12}=\sin\left(\frac{7\pi}{6}+\frac{\pi}{4}\right)=\sin\frac{7\pi}{6}\cos\frac{\pi}{4}+\cos\frac{7\pi}{6}\sin\frac{\pi}{4}=\left(-\frac{1}{2}\right)\times\frac{\sqrt2}{2}+\left(-\frac{\sqrt3}{2}\right)\times\frac{\sqrt2}{2}=-\frac{\sqrt2+\sqrt6}{4}.$$
**Étape 3 — Éliminer les autres propositions.**
B est l'opposé du résultat. C est positif. D est négatif mais vaut $-\frac{\sqrt6-\sqrt2}{4}$, de valeur différente. La proposition A est correcte.

> **Conclusion.** La bonne réponse est la proposition A : « $-\frac{\sqrt6+\sqrt2}{4}$ ».`,
    r`**Étape 1 — Décomposer l'angle.**
$\frac{17\pi}{12}=\frac{7\pi}{6}+\frac{\pi}{4}$.
**Étape 2 — Calculer la valeur exacte.**
$$\cos\frac{17\pi}{12}=\cos\left(\frac{7\pi}{6}+\frac{\pi}{4}\right)=\cos\frac{7\pi}{6}\cos\frac{\pi}{4}-\sin\frac{7\pi}{6}\sin\frac{\pi}{4}=\left(-\frac{\sqrt3}{2}\right)\times\frac{\sqrt2}{2}-\left(-\frac{1}{2}\right)\times\frac{\sqrt2}{2}=\frac{-\sqrt6+\sqrt2}{4}.$$
**Étape 3 — Arrondir au centième.**
Ainsi $\cos\frac{17\pi}{12}=\frac{\sqrt2-\sqrt6}{4}$. Comme $\sqrt2\approx 1{,}414$ et $\sqrt6\approx 2{,}449$, on obtient $\frac{-1{,}035}{4}\approx -0{,}2588$. Le chiffre des centièmes est $5$ et le suivant est $8$, donc l'arrondi au centième est $-0{,}26$.

> **Conclusion.** La réponse est $\boxed{-0.26}$.`,
    r`**Étape 1 — Vérifier la propriété générale.**
Le point d'angle $\pi+x$ est le symétrique par rapport à l'origine du point d'angle $x$. Son ordonnée est donc l'opposée de celle du point d'angle $x$ : $\sin(\pi+x)=-\sin x$.
**Étape 2 — Appliquer à $x=\frac{\pi}{12}$.**
Avec $x=\frac{\pi}{12}$, on obtient $\sin\frac{13\pi}{12}=\sin\left(\pi+\frac{\pi}{12}\right)=-\sin\frac{\pi}{12}$.
**Étape 3 — Conclure.**
Comme $\sin\frac{\pi}{12}=\frac{\sqrt6-\sqrt2}{4}>0$, on a bien $\sin\frac{13\pi}{12}<0$. L'affirmation est vraie.

> **Conclusion.** La réponse est « vrai ».`,
    r`**Étape 1 — Utiliser la symétrie des angles.**
On remarque que $\frac{17\pi}{12}=2\pi-\frac{7\pi}{12}$. Donc $\sin\frac{17\pi}{12}=\sin\left(2\pi-\frac{7\pi}{12}\right)=-\sin\frac{7\pi}{12}$.
**Étape 2 — Additionner.**
Ainsi $\sin\frac{17\pi}{12}+\sin\frac{7\pi}{12}=-\sin\frac{7\pi}{12}+\sin\frac{7\pi}{12}=0$.
**Étape 3 — Vérifier par les valeurs exactes.**
$\sin\frac{17\pi}{12}=-\frac{\sqrt6+\sqrt2}{4}$ et $\sin\frac{7\pi}{12}=\frac{\sqrt6+\sqrt2}{4}$ ; leur somme est bien nulle.

> **Conclusion.** La réponse est $\boxed{0}$.`,
    r`**Étape 1 — Calculer le cosinus de chaque angle proposé.**
On a $\cos\frac{\pi}{12}=\frac{\sqrt6+\sqrt2}{4}$, $\cos\frac{5\pi}{12}=\frac{\sqrt6-\sqrt2}{4}$, $\cos\frac{7\pi}{12}=\frac{\sqrt2-\sqrt6}{4}$ et $\cos\frac{11\pi}{12}=-\frac{\sqrt6+\sqrt2}{4}$.
**Étape 2 — Sélectionner la bonne valeur.**
La valeur $\frac{\sqrt6-\sqrt2}{4}$ est obtenue pour $x=\frac{5\pi}{12}$.
**Étape 3 — Vérifier l'unicité.**
Sur $\left[0\,;\,\pi\right]$, la fonction cosinus est strictement décroissante, donc l'équation $\cos x=\frac{\sqrt6-\sqrt2}{4}$ admet une unique solution, $x=\frac{5\pi}{12}$. La proposition B est correcte.

> **Conclusion.** La bonne réponse est la proposition B : « $\frac{5\pi}{12}$ ».`,
    r`**Étape 1 — Reconnaître la formule d'addition.**
L'expression est de la forme $\cos a\cos b-\sin a\sin b=\cos(a+b)$ avec $a=\frac{7\pi}{12}$ et $b=\frac{\pi}{12}$.
**Étape 2 — Additionner les angles.**
$a+b=\frac{7\pi}{12}+\frac{\pi}{12}=\frac{8\pi}{12}=\frac{2\pi}{3}$.
**Étape 3 — Calculer et vérifier.**
L'expression vaut donc $\cos\frac{2\pi}{3}=-\frac{1}{2}=-0{,}5$. En développant avec les valeurs exactes : $\frac{\sqrt2-\sqrt6}{4}\times\frac{\sqrt6+\sqrt2}{4}-\frac{\sqrt6+\sqrt2}{4}\times\frac{\sqrt6-\sqrt2}{4}=-\frac{1}{4}-\frac{1}{4}=-\frac{1}{2}$.

> **Conclusion.** La réponse est $\boxed{-0.5}$.`,
    r`**Étape 1 — Tester A.**
$\cos\frac{11\pi}{12}=-\frac{\sqrt6+\sqrt2}{4}$, qui est négatif et différent de $\frac{\sqrt6-\sqrt2}{4}>0$. A est fausse.
**Étape 2 — Tester B et C.**
$\sin\frac{13\pi}{12}=\frac{\sqrt2-\sqrt6}{4}$, qui est négatif, donc différent de $\frac{\sqrt6-\sqrt2}{4}$ : B est fausse. De même, $\cos\frac{7\pi}{12}=\frac{\sqrt2-\sqrt6}{4}$ est négatif : C est fausse.
**Étape 3 — Vérifier D.**
$\sin\frac{11\pi}{12}=\sin\left(\frac{2\pi}{3}+\frac{\pi}{4}\right)=\frac{\sqrt6-\sqrt2}{4}$, ce qui est bien l'égalité annoncée. La proposition D est correcte.

> **Conclusion.** La bonne réponse est la proposition D : « $\sin\frac{11\pi}{12}=\frac{\sqrt6-\sqrt2}{4}$ ».`,
    r`**Étape 1 — Vérifier A et B.**
A : $\cos\frac{13\pi}{12}=\cos\left(\frac{3\pi}{4}+\frac{\pi}{3}\right)=-\frac{\sqrt6+\sqrt2}{4}$, vrai. B : $\sin\frac{17\pi}{12}=\sin\left(\frac{7\pi}{6}+\frac{\pi}{4}\right)=-\frac{\sqrt6+\sqrt2}{4}$, vrai.
**Étape 2 — Réfuter C et vérifier D.**
C : $\cos\frac{17\pi}{12}=\cos\left(\frac{7\pi}{6}+\frac{\pi}{4}\right)=\frac{\sqrt2-\sqrt6}{4}$, qui est négatif et non égal à $\frac{\sqrt6-\sqrt2}{4}$ ; C est fausse. D : $\sin\frac{13\pi}{12}=\sin\left(\frac{3\pi}{4}+\frac{\pi}{3}\right)=\frac{\sqrt2-\sqrt6}{4}$, vrai.
**Étape 3 — Conclure.**
Les égalités vraies sont A, B et D.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $\cos\frac{13\pi}{12}=-\frac{\sqrt6+\sqrt2}{4}$ », la proposition B : « $\sin\frac{17\pi}{12}=-\frac{\sqrt6+\sqrt2}{4}$ » et la proposition D : « $\sin\frac{13\pi}{12}=\frac{\sqrt2-\sqrt6}{4}$ ».`,
    r`**Étape 1 — Reconnaître la formule d'addition.**
L'expression est de la forme $\cos a\cos b-\sin a\sin b=\cos(a+b)$ avec $a=\frac{11\pi}{12}$ et $b=\frac{\pi}{12}$.
**Étape 2 — Additionner les angles.**
$a+b=\frac{11\pi}{12}+\frac{\pi}{12}=\frac{12\pi}{12}=\pi$.
**Étape 3 — Calculer et vérifier.**
L'expression vaut $\cos\pi=-1$. En développant avec les valeurs exactes : $\cos\frac{11\pi}{12}=-\frac{\sqrt6+\sqrt2}{4}$ et $\cos\frac{\pi}{12}=\frac{\sqrt6+\sqrt2}{4}$ donnent un premier produit égal à $-\frac{2+\sqrt3}{4}$ ; les sinus donnent $\frac{\sqrt6-\sqrt2}{4}\times\frac{\sqrt6-\sqrt2}{4}=\frac{2-\sqrt3}{4}$. La différence vaut $-\frac{2+\sqrt3}{4}-\frac{2-\sqrt3}{4}=-1$.

> **Conclusion.** La réponse est $\boxed{-1}$.`,
    r`**Étape 1 — Vérifier A et C.**
On a $x=\frac{13\pi}{12}=\frac{12\pi}{12}+\frac{\pi}{12}=\pi+\frac{\pi}{12}$ : C est vraie. Alors $\cos x=-\cos\frac{\pi}{12}=-\frac{\sqrt6+\sqrt2}{4}$ : A est vraie.
**Étape 2 — Vérifier B.**
$\sin x=\sin\left(\pi+\frac{\pi}{12}\right)=-\sin\frac{\pi}{12}=-\frac{\sqrt6-\sqrt2}{4}=\frac{\sqrt2-\sqrt6}{4}$ : B est vraie.
**Étape 3 — Réfuter D et conclure.**
$\cos x+\sin x=-\frac{\sqrt6+\sqrt2}{4}+\frac{\sqrt2-\sqrt6}{4}=\frac{-2\sqrt6}{4}=-\frac{\sqrt6}{2}$, qui est différent de $\frac{\sqrt6}{2}$ : D est fausse. Les affirmations vraies sont A, B et C.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $\cos x=-\frac{\sqrt6+\sqrt2}{4}$ », la proposition B : « $\sin x=\frac{\sqrt2-\sqrt6}{4}$ » et la proposition C : « $x=\pi+\frac{\pi}{12}$ ».`,
  ],
  "1re-trigonometrie-p5-s4": [
    r`**Étape 1 — Additionner les formules d'addition.**
On sait que $\cos(a+b)=\cos a\cos b-\sin a\sin b$ et que $\cos(a-b)=\cos a\cos b+\sin a\sin b$. En additionnant membre à membre ces deux égalités, les termes en $\sin a\sin b$ s'annulent.
**Étape 2 — Isoler le produit.**
On obtient $\cos(a+b)+\cos(a-b)=2\cos a\cos b$. En divisant les deux membres par $2$, il vient $\cos a\cos b=\frac{\cos(a+b)+\cos(a-b)}{2}$.
**Étape 3 — Éliminer les autres propositions.**
A et D donnent un produit de sinus, avec un signe ou un ordre erroné. B est la formule du produit de deux sinus. La proposition C est correcte.

> **Conclusion.** La bonne réponse est la proposition C : « $\frac{\cos(a+b)+\cos(a-b)}{2}$ ».`,
    r`**Étape 1 — Soustraire les formules d'addition.**
On a $\cos(a-b)=\cos a\cos b+\sin a\sin b$ et $\cos(a+b)=\cos a\cos b-\sin a\sin b$. En soustrayant la seconde de la première, les termes en $\cos a\cos b$ s'éliminent et il reste $\cos(a-b)-\cos(a+b)=2\sin a\sin b$.
**Étape 2 — Isoler le produit.**
En divisant par $2$, on trouve $\sin a\sin b=\frac{\cos(a-b)-\cos(a+b)}{2}$, ce qui correspond exactement à la proposition D.
**Étape 3 — Éliminer les autres propositions.**
A est la formule de $\cos a\cos b$ avec un signe erroné. B est l'opposé de la bonne formule. C est la formule de $\sin a\cos b$. La proposition D est correcte.

> **Conclusion.** La bonne réponse est la proposition D : « $\frac{\cos(a-b)-\cos(a+b)}{2}$ ».`,
    r`**Étape 1 — Reconnaître un produit de cosinus.**
On applique la formule $\cos a\cos b=\frac{\cos(a+b)+\cos(a-b)}{2}$ avec $a=b=\frac{\pi}{4}$.
**Étape 2 — Calculer les angles.**
On a $a+b=\frac{\pi}{2}$ et $a-b=0$. Donc $\cos\frac{\pi}{4}\cos\frac{\pi}{4}=\frac{\cos\frac{\pi}{2}+\cos 0}{2}=\frac{0+1}{2}=\frac{1}{2}$.
**Étape 3 — Vérifier directement.**
Comme $\cos\frac{\pi}{4}=\frac{\sqrt2}{2}$, le carré vaut $\frac{2}{4}=\frac{1}{2}=0{,}5$. Les deux méthodes donnent le même résultat.

> **Conclusion.** La réponse est $\boxed{0.5}$.`,
    r`**Étape 1 — Écrire les formules d'addition.**
Pour tous réels $a$ et $b$, on a $\cos(a+b)=\cos a\cos b-\sin a\sin b$ et $\cos(a-b)=\cos a\cos b+\sin a\sin b$.
**Étape 2 — Additionner les deux égalités.**
En ajoutant membre à membre, les termes en $\sin a\sin b$ s'annulent : $\cos(a+b)+\cos(a-b)=2\cos a\cos b$, donc $\cos a\cos b=\frac{\cos(a+b)+\cos(a-b)}{2}$.
**Étape 3 — Vérifier sur un exemple et conclure.**
Pour $a=b=0$, le membre de gauche vaut $1$ et le membre de droite vaut $\frac{\cos 0+\cos 0}{2}=1$. L'égalité proposée est vraie pour tous réels $a$ et $b$.

> **Conclusion.** La réponse est « vrai ».`,
    r`**Étape 1 — Additionner les formules du sinus.**
On sait que $\sin(a+b)=\sin a\cos b+\cos a\sin b$ et que $\sin(a-b)=\sin a\cos b-\cos a\sin b$. En additionnant ces deux égalités, on obtient $\sin(a+b)+\sin(a-b)=2\sin a\cos b$.
**Étape 2 — Isoler le produit.**
En divisant par $2$, il vient $\sin a\cos b=\frac{\sin(a+b)+\sin(a-b)}{2}$. C'est exactement la proposition A.
**Étape 3 — Éliminer les autres propositions.**
B est la formule de $\cos a\sin b$, avec un signe moins. C et D sont les formules des produits de deux cosinus ou de deux sinus. La proposition A est correcte.

> **Conclusion.** La bonne réponse est la proposition A : « $\frac{\sin(a+b)+\sin(a-b)}{2}$ ».`,
    r`**Étape 1 — Reconnaître la différence de cosinus.**
L'expression $\frac{\cos(a-b)-\cos(a+b)}{2}$ est la forme de la formule du produit de deux sinus.
**Étape 2 — Justifier par les formules d'addition.**
On sait que $\cos(a-b)=\cos a\cos b+\sin a\sin b$ et que $\cos(a+b)=\cos a\cos b-\sin a\sin b$. La différence vaut donc $2\sin a\sin b$, et divisée par $2$ elle vaut $\sin a\sin b$.
**Étape 3 — Éliminer les autres propositions.**
A serait obtenu avec une somme de cosinus. B et C sont des produits mixtes. La proposition D est correcte.

> **Conclusion.** La bonne réponse est la proposition D : « $\sin a\sin b$ ».`,
    r`**Étape 1 — Appliquer la formule du produit mixte.**
On utilise $\sin a\cos b=\frac{\sin(a+b)+\sin(a-b)}{2}$ avec $a=\frac{\pi}{3}$ et $b=\frac{\pi}{6}$.
**Étape 2 — Calculer les angles.**
On a $a+b=\frac{\pi}{3}+\frac{\pi}{6}=\frac{\pi}{2}$ et $a-b=\frac{\pi}{3}-\frac{\pi}{6}=\frac{\pi}{6}$. Donc le produit vaut $\frac{\sin\frac{\pi}{2}+\sin\frac{\pi}{6}}{2}=\frac{1+\frac{1}{2}}{2}=\frac{3}{4}$.
**Étape 3 — Vérifier directement.**
Comme $\sin\frac{\pi}{3}=\frac{\sqrt3}{2}$ et $\cos\frac{\pi}{6}=\frac{\sqrt3}{2}$, le produit vaut $\frac{3}{4}=0{,}75$. Les deux calculs concordent.

> **Conclusion.** La réponse est $\boxed{0.75}$.`,
    r`**Étape 1 — Écrire les formules du sinus.**
Pour tous réels $a$ et $b$, $\sin(a+b)=\sin a\cos b+\cos a\sin b$ et $\sin(a-b)=\sin a\cos b-\cos a\sin b$.
**Étape 2 — Additionner et isoler le produit.**
La somme donne $\sin(a+b)+\sin(a-b)=2\sin a\cos b$, donc en divisant par $2$ : $\sin a\cos b=\frac{\sin(a+b)+\sin(a-b)}{2}$.
**Étape 3 — Vérifier sur un exemple et conclure.**
Pour $a=b=\frac{\pi}{6}$, le membre de gauche vaut $\frac{1}{2}\times\frac{\sqrt3}{2}=\frac{\sqrt3}{4}$ et le membre de droite vaut $\frac{\sin\frac{\pi}{3}+\sin 0}{2}=\frac{\sqrt3}{4}$. L'égalité est vraie pour tous réels $a$ et $b$.

> **Conclusion.** La réponse est « vrai ».`,
    r`**Étape 1 — Soustraire les formules du sinus.**
On a $\sin(a+b)=\sin a\cos b+\cos a\sin b$ et $\sin(a-b)=\sin a\cos b-\cos a\sin b$. En retranchant la seconde de la première, il reste $\sin(a+b)-\sin(a-b)=2\cos a\sin b$.
**Étape 2 — Isoler le produit.**
En divisant par $2$, on obtient $\cos a\sin b=\frac{\sin(a+b)-\sin(a-b)}{2}$. C'est la proposition B.
**Étape 3 — Éliminer les autres propositions.**
A est la formule de $\sin a\cos b$. C est l'opposé de la bonne formule. D est la formule de $\sin a\sin b$. La proposition B est correcte.

> **Conclusion.** La bonne réponse est la proposition B : « $\frac{\sin(a+b)-\sin(a-b)}{2}$ ».`,
    r`**Étape 1 — Vérifier A et B.**
A : en additionnant $\cos(a+b)=\cos a\cos b-\sin a\sin b$ et $\cos(a-b)=\cos a\cos b+\sin a\sin b$, on obtient $2\cos a\cos b$, donc la formule est vraie. B : en soustrayant $\cos(a+b)$ de $\cos(a-b)$, on obtient $2\sin a\sin b$, donc $\sin a\sin b=\frac{\cos(a-b)-\cos(a+b)}{2}$ est vraie.
**Étape 2 — Vérifier C et réfuter D.**
C : la somme $\sin(a+b)+\sin(a-b)$ vaut $2\sin a\cos b$, donc la formule est vraie. D est fausse : la formule correcte est $\cos a\sin b=\frac{\sin(a+b)-\sin(a-b)}{2}$, avec un signe moins et non un signe plus.
**Étape 3 — Conclure.**
Les égalités vraies sont A, B et C.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $\cos a\cos b=\frac{\cos(a+b)+\cos(a-b)}{2}$ », la proposition B : « $\sin a\sin b=\frac{\cos(a-b)-\cos(a+b)}{2}$ » et la proposition C : « $\sin a\cos b=\frac{\sin(a+b)+\sin(a-b)}{2}$ ».`,
    r`**Étape 1 — Appliquer la formule du produit de deux sinus.**
On utilise $\sin a\sin b=\frac{\cos(a-b)-\cos(a+b)}{2}$ avec $a=\frac{5\pi}{12}$ et $b=\frac{\pi}{12}$.
**Étape 2 — Calculer les angles.**
On a $a-b=\frac{4\pi}{12}=\frac{\pi}{3}$ et $a+b=\frac{6\pi}{12}=\frac{\pi}{2}$. Donc le produit vaut $\frac{\cos\frac{\pi}{3}-\cos\frac{\pi}{2}}{2}=\frac{\frac{1}{2}-0}{2}=\frac{1}{4}$.
**Étape 3 — Choisir la proposition.**
Le résultat est positif et vaut $\frac{1}{4}$. A est son opposé, B vaut $\frac{1}{2}$ et D vaut $\frac{\sqrt3}{4}$. La proposition C est correcte.

> **Conclusion.** La bonne réponse est la proposition C : « $\frac{1}{4}$ ».`,
    r`**Étape 1 — Appliquer la formule du produit de deux cosinus.**
On utilise $\cos a\cos b=\frac{\cos(a+b)+\cos(a-b)}{2}$ avec $a=\frac{7\pi}{12}$ et $b=\frac{\pi}{12}$.
**Étape 2 — Calculer les angles.**
On a $a+b=\frac{8\pi}{12}=\frac{2\pi}{3}$ et $a-b=\frac{6\pi}{12}=\frac{\pi}{2}$. Donc $\cos\frac{7\pi}{12}\cos\frac{\pi}{12}=\frac{\cos\frac{2\pi}{3}+\cos\frac{\pi}{2}}{2}=\frac{-\frac{1}{2}+0}{2}=-\frac{1}{4}$.
**Étape 3 — Écrire en décimal.**
On a $-\frac{1}{4}=-0{,}25$. Le résultat est négatif, ce qui est cohérent puisque les deux cosinus sont de signes contraires.

> **Conclusion.** La réponse est $\boxed{-0.25}$.`,
    r`**Étape 1 — Appliquer la formule du produit mixte.**
On utilise $\sin a\cos b=\frac{\sin(a+b)+\sin(a-b)}{2}$ avec $a=\frac{7\pi}{12}$ et $b=\frac{\pi}{12}$.
**Étape 2 — Calculer les angles.**
On a $a+b=\frac{8\pi}{12}=\frac{2\pi}{3}$ et $a-b=\frac{6\pi}{12}=\frac{\pi}{2}$. Donc $\sin\frac{7\pi}{12}\cos\frac{\pi}{12}=\frac{\sin\frac{2\pi}{3}+\sin\frac{\pi}{2}}{2}=\frac{\frac{\sqrt3}{2}+1}{2}=\frac{2+\sqrt3}{4}$.
**Étape 3 — Arrondir au centième.**
Comme $\sqrt3\approx 1{,}732$, on a $\frac{2+\sqrt3}{4}\approx\frac{3{,}732}{4}\approx 0{,}933$. Le chiffre des centièmes est $3$ et le chiffre suivant est $3$, donc l'arrondi reste $0{,}93$.

> **Conclusion.** La réponse est $\boxed{0.93}$.`,
    r`**Étape 1 — Énoncer la formule correcte.**
Pour tous réels $a$ et $b$, la formule du produit de deux sinus est $\sin a\sin b=\frac{\cos(a-b)-\cos(a+b)}{2}$.
**Étape 2 — Comparer avec l'énoncé.**
L'énoncé propose $\frac{\cos(a+b)-\cos(a-b)}{2}$, qui est l'opposé de la formule correcte, donc égal à $-\sin a\sin b$.
**Étape 3 — Vérifier sur un exemple.**
Pour $a=b=\frac{\pi}{2}$, on a $a-b=0$ et $a+b=\pi$. L'expression proposée vaut $\frac{\cos\pi-\cos 0}{2}=\frac{-1-1}{2}=-1$, tandis que $\sin\frac{\pi}{2}\sin\frac{\pi}{2}=1$. L'égalité est donc fausse.

> **Conclusion.** La réponse est « faux ».`,
    r`**Étape 1 — Vérifier A et B.**
A : en retranchant $\sin(a-b)$ de $\sin(a+b)$, on obtient $2\cos a\sin b$, donc $\cos a\sin b=\frac{\sin(a+b)-\sin(a-b)}{2}$ est vraie. B : en soustrayant $\cos(a+b)$ de $\cos(a-b)$, on obtient $2\sin a\sin b$, donc la formule est vraie.
**Étape 2 — Réfuter C.**
C est fausse : la différence $\sin(a+b)-\sin(a-b)$ vaut $2\cos a\sin b$, et non $2\sin a\cos b$.
**Étape 3 — Vérifier D et conclure.**
D : en additionnant $\cos(a+b)$ et $\cos(a-b)$, on obtient $2\cos a\cos b$, donc la formule est vraie. Les égalités vraies sont A, B et D.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $\cos a\sin b=\frac{\sin(a+b)-\sin(a-b)}{2}$ », la proposition B : « $\sin a\sin b=\frac{\cos(a-b)-\cos(a+b)}{2}$ » et la proposition D : « $\cos a\cos b=\frac{\cos(a+b)+\cos(a-b)}{2}$ ».`,
    r`**Étape 1 — Appliquer la formule du produit de cosinus.**
On prend $a=x+\frac{\pi}{3}$ et $b=x-\frac{\pi}{3}$. Alors $\cos\left(x+\frac{\pi}{3}\right)\cos\left(x-\frac{\pi}{3}\right)=\frac{\cos(a+b)+\cos(a-b)}{2}$.
**Étape 2 — Calculer les sommes et différences.**
On a $a+b=2x$ et $a-b=\frac{2\pi}{3}$. Donc l'expression vaut $\frac{\cos 2x+\cos\frac{2\pi}{3}}{2}=\frac{\cos 2x-\frac{1}{2}}{2}=\frac{1}{2}\cos 2x-\frac{1}{4}$.
**Étape 3 — Choisir la proposition.**
A a un signe plus au lieu d'un signe moins pour la constante. C oublie le facteur $\frac{1}{2}$ et D oublie le facteur devant la constante. La proposition B est correcte.

> **Conclusion.** La bonne réponse est la proposition B : « $\frac{1}{2}\cos 2x-\frac{1}{4}$ ».`,
    r`**Étape 1 — Appliquer la formule du produit mixte.**
On utilise $\cos a\sin b=\frac{\sin(a+b)-\sin(a-b)}{2}$ avec $a=\frac{5\pi}{12}$ et $b=\frac{\pi}{12}$.
**Étape 2 — Calculer les angles.**
On a $a+b=\frac{6\pi}{12}=\frac{\pi}{2}$ et $a-b=\frac{4\pi}{12}=\frac{\pi}{3}$. Donc le produit vaut $\frac{\sin\frac{\pi}{2}-\sin\frac{\pi}{3}}{2}=\frac{1-\frac{\sqrt3}{2}}{2}=\frac{2-\sqrt3}{4}$.
**Étape 3 — Arrondir au centième.**
Comme $\sqrt3\approx 1{,}732$, on a $\frac{2-\sqrt3}{4}\approx\frac{0{,}268}{4}=0{,}067$. Le chiffre des centièmes est $6$ et le chiffre suivant est $7$, donc l'arrondi au centième est $0{,}07$.

> **Conclusion.** La réponse est $\boxed{0.07}$.`,
    r`**Étape 1 — Vérifier A et B.**
A : en additionnant $\cos(a+b)$ et $\cos(a-b)$, on obtient $2\cos a\cos b$, donc la formule est vraie. B : en soustrayant $\cos(a+b)$ de $\cos(a-b)$, on obtient $2\sin a\sin b$, donc la formule est vraie.
**Étape 2 — Réfuter C.**
C est fausse : on sait que $\sin(a+b)-\sin(a-b)=2\cos a\sin b$, et non $2\sin a\cos b$.
**Étape 3 — Vérifier D et conclure.**
D : la même identité $\sin(a+b)-\sin(a-b)=2\cos a\sin b$ montre que la formule est vraie. Les égalités vraies sont A, B et D.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $2\cos a\cos b=\cos(a+b)+\cos(a-b)$ », la proposition B : « $2\sin a\sin b=\cos(a-b)-\cos(a+b)$ » et la proposition D : « $2\cos a\sin b=\sin(a+b)-\sin(a-b)$ ».`,
    r`**Étape 1 — Appliquer la formule du produit de cosinus.**
On pose $u=a+b$ et $v=a-b$. La formule $\cos u\cos v=\frac{\cos(u+v)+\cos(u-v)}{2}$ s'applique aux réels $u$ et $v$.
**Étape 2 — Calculer les sommes.**
On a $u+v=(a+b)+(a-b)=2a$ et $u-v=(a+b)-(a-b)=2b$. Donc $\cos(a+b)\cos(a-b)=\frac{\cos 2a+\cos 2b}{2}$.
**Étape 3 — Choisir la proposition.**
A comporte un signe moins. B fait intervenir des sinus. C oublie la division par $2$. La proposition D est correcte.

> **Conclusion.** La bonne réponse est la proposition D : « $\frac{\cos 2a+\cos 2b}{2}$ ».`,
    r`**Étape 1 — Appliquer la formule du produit mixte.**
On utilise $\cos a\sin b=\frac{\sin(a+b)-\sin(a-b)}{2}$ avec $a=b=\frac{\pi}{8}$.
**Étape 2 — Calculer les angles.**
On a $a+b=\frac{\pi}{4}$ et $a-b=0$. Donc $\cos\frac{\pi}{8}\sin\frac{\pi}{8}=\frac{\sin\frac{\pi}{4}-\sin 0}{2}=\frac{\frac{\sqrt2}{2}}{2}=\frac{\sqrt2}{4}$.
**Étape 3 — Arrondir au centième.**
On a $\frac{\sqrt2}{4}\approx\frac{1{,}4142}{4}\approx 0{,}3536$. Le chiffre des centièmes est $5$ et le chiffre suivant est $3$, donc l'arrondi au centième est $0{,}35$.

> **Conclusion.** La réponse est $\boxed{0.35}$.`,
  ],
  "1re-trigonometrie-p6-s0": [
    r`**Étape 1 — Rappeler la condition d'existence.**
Pour $x\not\equiv\frac{\pi}{2}\pmod{\pi}$, on a $\cos x\ne0$. La tangente est alors définie par le quotient $\tan x=\frac{\sin x}{\cos x}$.
**Étape 2 — Comparer les propositions.**
A inverse numérateur et dénominateur et donne $\frac{1}{\tan x}$ lorsque $\tan x\ne0$. C et D ne sont pas la définition : C est l'inverse du cosinus et D ajoute un signe moins.
**Étape 3 — Conclure.**
La seule proposition conforme à la définition est la proposition B.

> **Conclusion.** La bonne réponse est la proposition B : « $\frac{\sin x}{\cos x}$ ».`,
    r`**Étape 1 — Utiliser la définition.**
On a $\tan 0=\frac{\sin 0}{\cos 0}$. Comme $\cos 0=1\ne0$, la tangente est bien définie en $0$.
**Étape 2 — Calculer.**
On sait que $\sin 0=0$ et $\cos 0=1$, donc $\tan 0=\frac{0}{1}=0$.
**Étape 3 — Interpréter géométriquement.**
La droite $(OM(0))$ est l'axe des abscisses, dont la pente est $0$ ; cela confirme le résultat obtenu par le calcul.

> **Conclusion.** La réponse est $\boxed{0}$.`,
    r`**Étape 1 — Utiliser la définition.**
On écrit $\tan\frac{\pi}{3}=\frac{\sin\frac{\pi}{3}}{\cos\frac{\pi}{3}}$.
**Étape 2 — Remplacer par les valeurs remarquables.**
On sait que $\sin\frac{\pi}{3}=\frac{\sqrt3}{2}$ et $\cos\frac{\pi}{3}=\frac{1}{2}$. Donc $\tan\frac{\pi}{3}=\frac{\frac{\sqrt3}{2}}{\frac{1}{2}}=\sqrt3$.
**Étape 3 — Éliminer les autres propositions.**
A vaut $1$, ce qui est $\tan\frac{\pi}{4}$. B vaut $\frac{\sqrt3}{3}$, ce qui est $\tan\frac{\pi}{6}$. D vaut $0$, ce qui est $\tan 0$. La proposition C est correcte.

> **Conclusion.** La bonne réponse est la proposition C : « $\sqrt3$ ».`,
    r`**Étape 1 — Écrire la définition.**
On a $\tan\frac{\pi}{4}=\frac{\sin\frac{\pi}{4}}{\cos\frac{\pi}{4}}$.
**Étape 2 — Calculer le quotient.**
Comme $\sin\frac{\pi}{4}=\cos\frac{\pi}{4}=\frac{\sqrt2}{2}$, le quotient vaut $1$.
**Étape 3 — Vérifier géométriquement et conclure.**
La droite $(OM(\frac{\pi}{4}))$ est la première bissectrice du repère, de pente $1$. L'égalité annoncée est donc vraie pour l'angle proposé.

> **Conclusion.** La réponse est « vrai ».`,
    r`**Étape 1 — Écrire la définition.**
On a $\tan\frac{\pi}{6}=\frac{\sin\frac{\pi}{6}}{\cos\frac{\pi}{6}}$.
**Étape 2 — Calculer la valeur exacte.**
On sait que $\sin\frac{\pi}{6}=\frac{1}{2}$ et $\cos\frac{\pi}{6}=\frac{\sqrt3}{2}$. Donc $\tan\frac{\pi}{6}=\frac{\frac{1}{2}}{\frac{\sqrt3}{2}}=\frac{1}{\sqrt3}=\frac{\sqrt3}{3}$.
**Étape 3 — Arrondir au centième.**
Comme $\sqrt3\approx 1{,}732$, on a $\frac{\sqrt3}{3}\approx\frac{1{,}732}{3}\approx 0{,}5774$. Le chiffre des centièmes est $7$ et le suivant est $7$, donc l'arrondi au centième est $0{,}58$.

> **Conclusion.** La réponse est $\boxed{0.58}$.`,
    r`**Étape 1 — Identifier la condition d'existence.**
La tangente $\tan x=\frac{\sin x}{\cos x}$ est définie si et seulement si $\cos x\ne0$.
**Étape 2 — Résoudre $\cos x=0$.**
Sur le cercle trigonométrique, l'abscisse est nulle pour les points d'angles $x=\frac{\pi}{2}+k\pi$ avec $k\in\mathbb{Z}$.
**Étape 3 — Conclure.**
Le domaine de définition est donc l'ensemble des réels $x$ tels que $x\ne\frac{\pi}{2}+k\pi$ avec $k\in\mathbb{Z}$, ce qui correspond à la proposition B. A oublie le décalage de $\frac{\pi}{2}$, C impose une période $2\pi$ erronée et D utilise $\frac{\pi}{4}$.

> **Conclusion.** La bonne réponse est la proposition B : « $x\ne\frac{\pi}{2}+k\pi$ avec $k\in\mathbb{Z}$ ».`,
    r`**Étape 1 — Utiliser l'imparité de la tangente.**
Pour tout réel $x$ où elle est définie, la tangente est impaire : $\tan(-x)=-\tan x$.
**Étape 2 — Calculer $\tan\frac{\pi}{3}$.**
On a $\tan\frac{\pi}{3}=\frac{\sin\frac{\pi}{3}}{\cos\frac{\pi}{3}}=\frac{\frac{\sqrt3}{2}}{\frac{1}{2}}=\sqrt3$.
**Étape 3 — Conclure et arrondir.**
Ainsi $\tan\left(-\frac{\pi}{3}\right)=-\sqrt3\approx -1{,}732$. Le chiffre des centièmes est $3$ et le suivant est $2$, donc l'arrondi au centième est $-1{,}73$.

> **Conclusion.** La réponse est $\boxed{-1.73}$.`,
    r`**Étape 1 — Revenir à la définition.**
On écrit $\tan(x+\pi)=\frac{\sin(x+\pi)}{\cos(x+\pi)}$.
**Étape 2 — Utiliser les angles associés.**
On sait que $\sin(x+\pi)=-\sin x$ et que $\cos(x+\pi)=-\cos x$. Donc $\tan(x+\pi)=\frac{-\sin x}{-\cos x}=\frac{\sin x}{\cos x}=\tan x$.
**Étape 3 — Interpréter et conclure.**
Géométriquement, ajouter $\pi$ revient à prolonger la droite $(OM(x))$ de l'autre côté de l'origine : la pente est inchangée. La période est donc $\pi$, et l'affirmation est vraie.

> **Conclusion.** La réponse est « vrai ».`,
    r`**Étape 1 — Exprimer $\tan 2a$ avec sinus et cosinus.**
On a $\tan 2a=\frac{\sin 2a}{\cos 2a}=\frac{2\sin a\cos a}{\cos^2 a-\sin^2 a}$.
**Étape 2 — Diviser par $\cos^2 a$.**
En supposant $\cos a\ne0$ et en divisant numérateur et dénominateur par $\cos^2 a$, on obtient $\tan 2a=\frac{2\frac{\sin a}{\cos a}}{1-\frac{\sin^2 a}{\cos^2 a}}=\frac{2\tan a}{1-\tan^2 a}$.
**Étape 3 — Choisir la proposition.**
A correspond à une formule avec un signe plus au dénominateur, B oublie le dénominateur et C est l'inverse de la bonne formule. La proposition D est correcte.

> **Conclusion.** La bonne réponse est la proposition D : « $\frac{2\tan a}{1-\tan^2 a}$ ».`,
    r`**Étape 1 — Vérifier A et B.**
A : $\tan 0=\frac{\sin 0}{\cos 0}=\frac{0}{1}=0$, vrai. B : $\tan\frac{\pi}{6}=\frac{\frac{1}{2}}{\frac{\sqrt3}{2}}=\frac{1}{\sqrt3}=\frac{\sqrt3}{3}$, vrai.
**Étape 2 — Vérifier C et réfuter D.**
C : $\tan\frac{\pi}{4}=\frac{\frac{\sqrt2}{2}}{\frac{\sqrt2}{2}}=1$, vrai. D : $\tan\frac{\pi}{3}=\frac{\frac{\sqrt3}{2}}{\frac{1}{2}}=\sqrt3$, et non $\frac{\sqrt3}{3}$ ; D est fausse.
**Étape 3 — Conclure.**
Les égalités vraies sont A, B et C.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $\tan 0=0$ », la proposition B : « $\tan\frac{\pi}{6}=\frac{\sqrt3}{3}$ » et la proposition C : « $\tan\frac{\pi}{4}=1$ ».`,
    r`**Étape 1 — Écrire $\tan(a+b)$ comme quotient.**
On a $\tan(a+b)=\frac{\sin(a+b)}{\cos(a+b)}=\frac{\sin a\cos b+\cos a\sin b}{\cos a\cos b-\sin a\sin b}$.
**Étape 2 — Diviser par $\cos a\cos b$.**
En divisant numérateur et dénominateur par $\cos a\cos b\ne0$, on obtient $\frac{\frac{\sin a}{\cos a}+\frac{\sin b}{\cos b}}{1-\frac{\sin a}{\cos a}\frac{\sin b}{\cos b}}=\frac{\tan a+\tan b}{1-\tan a\tan b}$.
**Étape 3 — Choisir la proposition.**
A est la formule de $\tan(a-b)$, B comporte un signe plus au dénominateur et D mélange les deux erreurs. La proposition C est correcte.

> **Conclusion.** La bonne réponse est la proposition C : « $\frac{\tan a+\tan b}{1-\tan a\tan b}$ ».`,
    r`**Étape 1 — Additionner les angles.**
On a $\frac{\pi}{6}+\frac{\pi}{4}=\frac{2\pi}{12}+\frac{3\pi}{12}=\frac{5\pi}{12}$.
**Étape 2 — Appliquer la formule d'addition.**
Ainsi $\tan\frac{5\pi}{12}=\frac{\tan\frac{\pi}{6}+\tan\frac{\pi}{4}}{1-\tan\frac{\pi}{6}\tan\frac{\pi}{4}}=\frac{\frac{\sqrt3}{3}+1}{1-\frac{\sqrt3}{3}}$.
**Étape 3 — Simplifier et arrondir.**
En multipliant numérateur et dénominateur par $3$, on obtient $\frac{3+\sqrt3}{3-\sqrt3}=\frac{(3+\sqrt3)^2}{9-3}=\frac{12+6\sqrt3}{6}=2+\sqrt3$. Comme $\sqrt3\approx 1{,}732$, on a $2+\sqrt3\approx 3{,}732$, donc l'arrondi au centième est $3{,}73$.

> **Conclusion.** La réponse est $\boxed{3.73}$.`,
    r`**Étape 1 — Partir de la formule fondamentale.**
Pour tout réel $x$, on a $\cos^2 x+\sin^2 x=1$.
**Étape 2 — Diviser par $\cos^2 x$.**
Si $\cos x\ne0$, en divisant les deux membres par $\cos^2 x$, on obtient $\frac{\cos^2 x}{\cos^2 x}+\frac{\sin^2 x}{\cos^2 x}=\frac{1}{\cos^2 x}$, soit $1+\tan^2 x=\frac{1}{\cos^2 x}$.
**Étape 3 — Vérifier et conclure.**
Pour $x=\frac{\pi}{4}$, on a $1+\tan^2\frac{\pi}{4}=1+1=2$ et $\frac{1}{\cos^2\frac{\pi}{4}}=\frac{1}{\frac{1}{2}}=2$. L'égalité est vraie pour tout réel $x$ où la tangente est définie.

> **Conclusion.** La réponse est « vrai ».`,
    r`**Étape 1 — Vérifier A et B.**
A : $\tan(a-b)=\frac{\sin(a-b)}{\cos(a-b)}=\frac{\sin a\cos b-\cos a\sin b}{\cos a\cos b+\sin a\sin b}$, puis en divisant par $\cos a\cos b$ on obtient $\frac{\tan a-\tan b}{1+\tan a\tan b}$, vrai. B : en prenant $b=a$ dans la formule de $\tan(a+b)$, il vient $\tan 2a=\frac{2\tan a}{1-\tan^2 a}$, vrai.
**Étape 2 — Réfuter C.**
La tangente est impaire : $\tan(-x)=-\tan x$, et non $\tan x$. C est donc fausse.
**Étape 3 — Vérifier D et conclure.**
La tangente est de période $\pi$, donc $\tan(x+\pi)=\tan x$, vrai. Les affirmations vraies sont A, B et D.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $\tan(a-b)=\frac{\tan a-\tan b}{1+\tan a\tan b}$ », la proposition B : « $\tan 2a=\frac{2\tan a}{1-\tan^2 a}$ » et la proposition D : « $\tan(x+\pi)=\tan x$ ».`,
    r`**Étape 1 — Calculer $\sin x$.**
Comme $\cos x=\frac{1}{3}$ et $\sin x>0$, on a $\sin^2 x=1-\cos^2 x=1-\frac{1}{9}=\frac{8}{9}$, donc $\sin x=\frac{2\sqrt2}{3}$.
**Étape 2 — Appliquer la définition.**
On obtient $\tan x=\frac{\sin x}{\cos x}=\frac{\frac{2\sqrt2}{3}}{\frac{1}{3}}=2\sqrt2$.
**Étape 3 — Éliminer les autres propositions.**
A vaut $\sqrt2$, C oublie la division par $\frac{1}{3}$ en donnant $\frac{2\sqrt2}{3}$ et D est très inférieur au résultat. La proposition B est correcte.

> **Conclusion.** La bonne réponse est la proposition B : « $2\sqrt2$ ».`,
    r`**Étape 1 — Identifier la formule de duplication.**
Pour tout réel $x$ où $\tan x$ et $\tan 2x$ sont définies, on a $\tan 2x=\frac{2\tan x}{1-\tan^2 x}$.
**Étape 2 — Remplacer $\tan x$ par $2$.**
On obtient $\tan 2x=\frac{2\times2}{1-2^2}=\frac{4}{1-4}=\frac{4}{-3}=-\frac{4}{3}$.
**Étape 3 — Éliminer les autres propositions.**
B est l'opposé du résultat, C oublie le carré au dénominateur et D inverse numérateur et dénominateur. La proposition A est correcte.

> **Conclusion.** La bonne réponse est la proposition A : « $-\frac{4}{3}$ ».`,
    r`**Étape 1 — Utiliser la formule liant tangente et cosinus.**
On sait que $1+\tan^2 x=\frac{1}{\cos^2 x}$. Avec $\tan x=2$, on obtient $1+4=5=\frac{1}{\cos^2 x}$.
**Étape 2 — Isoler $\cos^2 x$ et déterminer le signe.**
Donc $\cos^2 x=\frac{1}{5}$. Comme $x\in\left]\pi\,;\,\frac{3\pi}{2}\right[$, le cosinus est négatif, donc $\cos x=-\frac{1}{\sqrt5}=-\frac{\sqrt5}{5}$.
**Étape 3 — Arrondir au centième.**
Or $\frac{\sqrt5}{5}\approx\frac{2{,}236}{5}\approx 0{,}4472$, donc $\cos x\approx -0{,}4472$. Le chiffre des centièmes est $4$ et le suivant est $7$, donc l'arrondi au centième est $-0{,}45$.

> **Conclusion.** La réponse est $\boxed{-0.45}$.`,
    r`**Étape 1 — Écrire $\tan(a-b)$ comme quotient.**
On a $\tan(a-b)=\frac{\sin(a-b)}{\cos(a-b)}=\frac{\sin a\cos b-\cos a\sin b}{\cos a\cos b+\sin a\sin b}$.
**Étape 2 — Diviser par $\cos a\cos b$.**
En divisant numérateur et dénominateur par $\cos a\cos b$, on obtient $\frac{\frac{\sin a}{\cos a}-\frac{\sin b}{\cos b}}{1+\frac{\sin a}{\cos a}\frac{\sin b}{\cos b}}=\frac{\tan a-\tan b}{1+\tan a\tan b}$.
**Étape 3 — Choisir la proposition.**
A est la formule de $\tan(a+b)$, B comporte un signe moins au dénominateur et C est la somme avec un signe plus au dénominateur. La proposition D est correcte.

> **Conclusion.** La bonne réponse est la proposition D : « $\frac{\tan a-\tan b}{1+\tan a\tan b}$ ».`,
    r`**Étape 1 — Vérifier A, B et C.**
A est la définition de la tangente, vrai. B s'obtient en divisant $\cos^2 x+\sin^2 x=1$ par $\cos^2 x$, vrai. C traduit l'imparité de la tangente, qui résulte de $\sin(-x)=-\sin x$ et $\cos(-x)=\cos x$, vrai.
**Étape 2 — Réfuter D.**
On a $\tan(\pi-x)=\frac{\sin(\pi-x)}{\cos(\pi-x)}=\frac{\sin x}{-\cos x}=-\tan x$, et non $\tan x$. D est donc fausse.
**Étape 3 — Conclure.**
Les affirmations vraies sont A, B et C.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $\tan x=\frac{\sin x}{\cos x}$ », la proposition B : « $1+\tan^2 x=\frac{1}{\cos^2 x}$ » et la proposition C : « $\tan(-x)=-\tan x$ ».`,
    r`**Étape 1 — Appliquer la formule de différence.**
On a $\frac{\pi}{12}=\frac{\pi}{4}-\frac{\pi}{6}$, donc $\tan\frac{\pi}{12}=\frac{\tan\frac{\pi}{4}-\tan\frac{\pi}{6}}{1+\tan\frac{\pi}{4}\tan\frac{\pi}{6}}=\frac{1-\frac{\sqrt3}{3}}{1+\frac{\sqrt3}{3}}$.
**Étape 2 — Simplifier l'expression.**
En multipliant numérateur et dénominateur par $3$, on obtient $\frac{3-\sqrt3}{3+\sqrt3}=\frac{(3-\sqrt3)^2}{9-3}=\frac{12-6\sqrt3}{6}=2-\sqrt3$.
**Étape 3 — Arrondir au centième.**
Comme $\sqrt3\approx 1{,}732$, on a $2-\sqrt3\approx 0{,}268$. Le chiffre des centièmes est $6$ et le suivant est $8$, donc l'arrondi au centième est $0{,}27$.

> **Conclusion.** La réponse est $\boxed{0.27}$.`,
  ],
  "1re-trigonometrie-p6-s1": [
    r`**Étape 1 — Utiliser la périodicité de la tangente.**
La fonction tangente est de période $\pi$ : pour tout $n\in\mathbb{Z}$, $\tan(\alpha+n\pi)=\tan\alpha$.
**Étape 2 — Réciproque.**
Si $\tan x=\tan\alpha$, alors les droites $(OM(x))$ et $(OM(\alpha))$ ont la même pente, donc $x\equiv\alpha\pmod{\pi}$, soit $x=\alpha+n\pi$ avec $n\in\mathbb{Z}$.
**Étape 3 — Éliminer les autres propositions.**
A double la période en ajoutant $2n\pi$. B remplace $\alpha$ par $-\alpha$, ce qui donne la tangente opposée. D divise la période par $2$. La proposition C est correcte.

> **Conclusion.** La bonne réponse est la proposition C : « $x=\alpha+n\pi$, $n\in\mathbb{Z}$ ».`,
    r`**Étape 1 — Reconnaître une valeur remarquable.**
On sait que $\tan\frac{\pi}{4}=1$. Donc $\tan x=1\iff x=\frac{\pi}{4}+n\pi$, $n\in\mathbb{Z}$.
**Étape 2 — Chercher la plus petite solution strictement positive.**
Pour $n=0$, on obtient $x=\frac{\pi}{4}>0$. Pour $n\le-1$, on a $x\le\frac{\pi}{4}-\pi=-\frac{3\pi}{4}<0$.
**Étape 3 — Identifier $k$.**
La plus petite solution strictement positive est donc $\frac{\pi}{4}=\frac{\pi}{k}$ avec $k=4$.

> **Conclusion.** La réponse est $\boxed{4}$.`,
    r`**Étape 1 — Utiliser la définition de la tangente.**
On a $\tan x=0\iff\frac{\sin x}{\cos x}=0$, ce qui équivaut à $\sin x=0$ avec $\cos x\ne0$.
**Étape 2 — Résoudre $\sin x=0$.**
Les solutions de $\sin x=0$ sont $x=n\pi$ avec $n\in\mathbb{Z}$. Pour ces valeurs, $\cos x=(-1)^n\ne0$, donc la tangente est bien définie.
**Étape 3 — Éliminer les autres propositions.**
A donne les valeurs où $\cos x=0$, pour lesquelles la tangente n'est pas définie. C ne garde que les solutions paires et D correspond à $\tan x=1$. La proposition B est correcte.

> **Conclusion.** La bonne réponse est la proposition B : « $x=n\pi$, $n\in\mathbb{Z}$ ».`,
    r`**Étape 1 — Utiliser la valeur remarquable.**
On a $\tan\frac{\pi}{4}=\frac{\sin\frac{\pi}{4}}{\cos\frac{\pi}{4}}=1$.
**Étape 2 — Appliquer la période $\pi$.**
Pour tout $n\in\mathbb{Z}$, $\tan\left(\frac{\pi}{4}+n\pi\right)=\tan\frac{\pi}{4}=1$. Réciproquement, si $\tan x=1=\tan\frac{\pi}{4}$, alors $x=\frac{\pi}{4}+n\pi$ avec $n\in\mathbb{Z}$.
**Étape 3 — Conclure.**
L'ensemble proposé est exactement l'ensemble des solutions de l'équation : l'affirmation est vraie.

> **Conclusion.** La réponse est « vrai ».`,
    r`**Étape 1 — Utiliser une valeur remarquable.**
On sait que $\tan\frac{\pi}{3}=\frac{\sin\frac{\pi}{3}}{\cos\frac{\pi}{3}}=\frac{\frac{\sqrt3}{2}}{\frac{1}{2}}=\sqrt3$.
**Étape 2 — Écrire les solutions.**
L'équation $\tan x=\tan\frac{\pi}{3}$ équivaut donc à $x=\frac{\pi}{3}+n\pi$, $n\in\mathbb{Z}$.
**Étape 3 — Éliminer les autres propositions.**
A donne $\tan x=\frac{\sqrt3}{3}$. B correspond à $-\frac{\pi}{3}$ modulo $\pi$, donc à une tangente opposée. C impose une période $2\pi$ au lieu de $\pi$. La proposition D est correcte.

> **Conclusion.** La bonne réponse est la proposition D : « $x=\frac{\pi}{3}+n\pi$, $n\in\mathbb{Z}$ ».`,
    r`**Étape 1 — Reconnaître la valeur.**
On a $\tan\left(-\frac{\pi}{4}\right)=-1$. L'équation $\tan x=-1$ a donc pour solutions $x=-\frac{\pi}{4}+n\pi$, $n\in\mathbb{Z}$.
**Étape 2 — Chercher dans l'intervalle donné.**
Pour $n=0$, $x=-\frac{\pi}{4}\in\left]-\frac{\pi}{2}\,;\,\frac{\pi}{2}\right[$. Pour $n\ge1$, $x\ge\frac{3\pi}{4}>\frac{\pi}{2}$. Pour $n\le-1$, $x\le-\frac{5\pi}{4}<-\frac{\pi}{2}$.
**Étape 3 — Conclure.**
La seule solution dans l'intervalle est $-\frac{\pi}{4}$, proposition C. A ne convient pas car $\tan\frac{\pi}{4}=1$, B n'appartient pas à l'intervalle et D correspond à $\tan\left(-\frac{\pi}{3}\right)=-\sqrt3$.

> **Conclusion.** La bonne réponse est la proposition C : « $-\frac{\pi}{4}$ ».`,
    r`**Étape 1 — Écrire les solutions générales.**
Comme $\tan\left(-\frac{\pi}{4}\right)=-1$, on a $\tan x=-1\iff x=-\frac{\pi}{4}+n\pi$, $n\in\mathbb{Z}$.
**Étape 2 — Chercher la plus petite solution strictement positive.**
Pour $n=0$, $x=-\frac{\pi}{4}<0$. Pour $n=1$, $x=-\frac{\pi}{4}+\pi=\frac{3\pi}{4}>0$. Les valeurs de $n$ supérieures donnent des solutions plus grandes.
**Étape 3 — Identifier $k$.**
La plus petite solution strictement positive est $\frac{3\pi}{4}=\frac{k\pi}{4}$ avec $k=3$.

> **Conclusion.** La réponse est $\boxed{3}$.`,
    r`**Étape 1 — Énoncer la règle générale.**
Si $\tan\alpha=\sqrt3$, alors les solutions de $\tan x=\sqrt3$ sont $x=\alpha+n\pi$, $n\in\mathbb{Z}$.
**Étape 2 — Appliquer avec $\alpha=\frac{\pi}{3}$.**
On sait que $\tan\frac{\pi}{3}=\sqrt3$, donc les solutions sont $x=\frac{\pi}{3}+n\pi$, $n\in\mathbb{Z}$.
**Étape 3 — Conclure.**
L'écriture proposée $x=\frac{\pi}{3}+2n\pi$ ne donne qu'une solution sur deux : par exemple $x=\frac{4\pi}{3}$ vérifie $\tan x=\sqrt3$ mais ne s'écrit pas de cette façon. L'affirmation est fausse.

> **Conclusion.** La réponse est « faux ».`,
    r`**Étape 1 — Reconnaître la valeur.**
On a $\tan\left(-\frac{\pi}{6}\right)=\frac{\sin\left(-\frac{\pi}{6}\right)}{\cos\left(-\frac{\pi}{6}\right)}=\frac{-\frac{1}{2}}{\frac{\sqrt3}{2}}=-\frac{1}{\sqrt3}$.
**Étape 2 — Écrire les solutions.**
L'équation $\tan x=-\frac{1}{\sqrt3}$ équivaut donc à $x=-\frac{\pi}{6}+n\pi$, $n\in\mathbb{Z}$.
**Étape 3 — Éliminer les autres propositions.**
B correspond à $\tan x=-\sqrt3$, C à $\tan x=\frac{\sqrt3}{3}$ et D omet une partie des solutions en imposant $2n\pi$. La proposition A est correcte.

> **Conclusion.** La bonne réponse est la proposition A : « $x=-\frac{\pi}{6}+n\pi$, $n\in\mathbb{Z}$ ».`,
    r`**Étape 1 — Tester A.**
On a $\tan\frac{\pi}{4}=1$, donc $x=\frac{\pi}{4}$ est bien solution de $\tan x=1$.
**Étape 2 — Tester B et C.**
B : $\tan\left(2\times\frac{\pi}{4}\right)=\tan\frac{\pi}{2}$, qui n'est pas défini : $x=\frac{\pi}{4}$ n'est pas solution. C : $\frac{\pi}{4}+\pi=\frac{5\pi}{4}$ et $\tan\frac{5\pi}{4}=\tan\frac{\pi}{4}=1$, donc c'est une solution.
**Étape 3 — Tester D et conclure.**
D : $\tan\left(-\frac{\pi}{4}\right)=-1$, donc $x=\frac{\pi}{4}$ est solution. Les équations qui conviennent sont A, C et D.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $\tan x=1$ », la proposition C : « $\tan(x+\pi)=1$ » et la proposition D : « $\tan(-x)=-1$ ».`,
    r`**Étape 1 — Poser $y=x+\frac{\pi}{3}$.**
L'équation devient $\tan y=\sqrt3$. Comme $\tan\frac{\pi}{3}=\sqrt3$, on obtient $y=\frac{\pi}{3}+n\pi$, $n\in\mathbb{Z}$.
**Étape 2 — Revenir à $x$.**
Ainsi $x+\frac{\pi}{3}=\frac{\pi}{3}+n\pi$. En retranchant $\frac{\pi}{3}$ aux deux membres, on obtient $x=n\pi$, $n\in\mathbb{Z}$.
**Étape 3 — Choisir la proposition.**
B correspondrait à $x=\frac{2\pi}{3}$, C à $x=\frac{\pi}{3}$ et D à $x=-\frac{\pi}{3}$, qui ne sont pas solutions pour $n=0$. La proposition A est correcte.

> **Conclusion.** La bonne réponse est la proposition A : « $x=n\pi$, $n\in\mathbb{Z}$ ».`,
    r`**Étape 1 — Écrire l'équation.**
On a $\tan 2x=1\iff 2x=\frac{\pi}{4}+n\pi$, $n\in\mathbb{Z}$.
**Étape 2 — Diviser par $2$.**
On obtient $x=\frac{\pi}{8}+\frac{n\pi}{2}$, $n\in\mathbb{Z}$.
**Étape 3 — Chercher la plus petite solution positive.**
Pour $n=0$, $x=\frac{\pi}{8}>0$. Pour $n\le-1$, $x\le\frac{\pi}{8}-\frac{\pi}{2}=-\frac{3\pi}{8}<0$. La plus petite solution strictement positive est donc $\frac{\pi}{8}=\frac{\pi}{k}$ avec $k=8$.

> **Conclusion.** La réponse est $\boxed{8}$.`,
    r`**Étape 1 — Reconnaître la valeur.**
On a $\tan\frac{\pi}{6}=\frac{\sin\frac{\pi}{6}}{\cos\frac{\pi}{6}}=\frac{\frac{1}{2}}{\frac{\sqrt3}{2}}=\frac{1}{\sqrt3}=\frac{\sqrt3}{3}$.
**Étape 2 — Écrire les solutions.**
L'équation $\tan x=\tan\frac{\pi}{6}$ équivaut à $x=\frac{\pi}{6}+n\pi$, $n\in\mathbb{Z}$.
**Étape 3 — Vérifier et conclure.**
L'ensemble proposé coïncide bien avec les solutions, car la période de la tangente est $\pi$. Pour $n=1$, on obtient $x=\frac{7\pi}{6}$ et $\tan\frac{7\pi}{6}=\tan\frac{\pi}{6}=\frac{\sqrt3}{3}$. L'affirmation est vraie.

> **Conclusion.** La réponse est « vrai ».`,
    r`**Étape 1 — Trouver une solution particulière.**
On a $\tan\left(-\frac{\pi}{3}\right)=-\sqrt3$, donc les solutions de $\tan x=-\sqrt3$ sont $x=-\frac{\pi}{3}+n\pi$, $n\in\mathbb{Z}$. L'écriture A est correcte.
**Étape 2 — Vérifier B et réfuter C.**
En décalant $n$ d'une unité, $-\frac{\pi}{3}+\pi=\frac{2\pi}{3}$, donc $x=\frac{2\pi}{3}+n\pi$ décrit aussi toutes les solutions : B est correcte. C correspond à $\tan x=\sqrt3$ et non à $-\sqrt3$ : C est fausse.
**Étape 3 — Réfuter D et conclure.**
D ne donne qu'une solution sur deux, car sa période est $2\pi$ au lieu de $\pi$ : par exemple $x=\frac{2\pi}{3}$ est solution mais ne s'écrit pas $-\frac{\pi}{3}+2n\pi$. Les écritures correctes sont A et B.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $x=-\frac{\pi}{3}+n\pi$, $n\in\mathbb{Z}$ » et la proposition B : « $x=\frac{2\pi}{3}+n\pi$, $n\in\mathbb{Z}$ ».`,
    r`**Étape 1 — Poser $y=x-\frac{\pi}{4}$.**
L'équation $\tan\left(x-\frac{\pi}{4}\right)=-1$ devient $\tan y=-1$. Comme $\tan\left(-\frac{\pi}{4}\right)=-1$, on a $y=-\frac{\pi}{4}+n\pi$, $n\in\mathbb{Z}$.
**Étape 2 — Revenir à $x$.**
Donc $x-\frac{\pi}{4}=-\frac{\pi}{4}+n\pi$, ce qui donne $x=n\pi$, $n\in\mathbb{Z}$.
**Étape 3 — Choisir la proposition.**
A et B correspondent à des valeurs où la tangente n'est pas définie. C donne $\tan\left(\frac{\pi}{4}-\frac{\pi}{4}\right)=\tan 0=0$, et non $-1$. La proposition D est correcte.

> **Conclusion.** La bonne réponse est la proposition D : « $x=n\pi$, $n\in\mathbb{Z}$ ».`,
    r`**Étape 1 — Poser $y=2x+\frac{\pi}{3}$.**
L'équation devient $\tan y=-1$. Donc $y=-\frac{\pi}{4}+n\pi$, $n\in\mathbb{Z}$.
**Étape 2 — Isoler $2x$.**
On a $2x=-\frac{\pi}{4}-\frac{\pi}{3}+n\pi=-\frac{3\pi}{12}-\frac{4\pi}{12}+n\pi=-\frac{7\pi}{12}+n\pi$.
**Étape 3 — Diviser par $2$ et choisir.**
Ainsi $x=-\frac{7\pi}{24}+\frac{n\pi}{2}$, $n\in\mathbb{Z}$. A et B ne vérifient pas la constante, et D oublie la division par $2$ de la période. La proposition C est correcte.

> **Conclusion.** La bonne réponse est la proposition C : « $x=-\frac{7\pi}{24}+\frac{n\pi}{2}$, $n\in\mathbb{Z}$ ».`,
    r`**Étape 1 — Écrire les solutions générales.**
On a $\tan x=1\iff x=\frac{\pi}{4}+n\pi$, $n\in\mathbb{Z}$.
**Étape 2 — Sélectionner celles de $[0\,;\,3\pi[$.**
Pour $n=0$, $x=\frac{\pi}{4}$. Pour $n=1$, $x=\frac{5\pi}{4}$. Pour $n=2$, $x=\frac{9\pi}{4}=2{,}25\pi$. Pour $n=3$, $x=\frac{13\pi}{4}=3{,}25\pi>3\pi$. Pour $n<0$, $x<0$.
**Étape 3 — Compter.**
Il y a donc exactement $3$ solutions dans $[0\,;\,3\pi[$ : $\frac{\pi}{4}$, $\frac{5\pi}{4}$ et $\frac{9\pi}{4}$.

> **Conclusion.** La réponse est $\boxed{3}$.`,
    r`**Étape 1 — Écrire les solutions générales.**
On a $\tan x=\sqrt3\iff x=\frac{\pi}{3}+n\pi$, $n\in\mathbb{Z}$.
**Étape 2 — Sélectionner celles de $[0\,;\,2\pi[$.**
Pour $n=0$, $x=\frac{\pi}{3}$. Pour $n=1$, $x=\frac{\pi}{3}+\pi=\frac{4\pi}{3}$. Pour $n=2$, $x=\frac{7\pi}{3}>2\pi$. Pour $n=-1$, $x=-\frac{2\pi}{3}<0$.
**Étape 3 — Compter.**
Il y a exactement $2$ solutions dans $[0\,;\,2\pi[$ : $\frac{\pi}{3}$ et $\frac{4\pi}{3}$.

> **Conclusion.** La réponse est $\boxed{2}$.`,
    r`**Étape 1 — Vérifier A.**
La tangente est de période $\pi$ : si $\tan\alpha=k$, alors pour tout $x=\alpha+n\pi$ avec $n\in\mathbb{Z}$, $\tan x=k$, et réciproquement. A est vraie.
**Étape 2 — Vérifier B et C.**
B : les solutions $x=\alpha+n\pi$ existent pour tout $n\in\mathbb{Z}$, donc il y en a une infinité : B est vraie. C : sur $[0\,;\,\pi[$, la tangente prend chaque valeur réelle exactement une fois ; en particulier $\tan x=\sqrt3$ a pour unique solution $x=\frac{\pi}{3}$ : C est vraie.
**Étape 3 — Réfuter D.**
D ne donne que $x=2n\pi$, ce qui omet les solutions $x=(2n+1)\pi$ comme $x=\pi$ ; D est fausse. Les affirmations vraies sont A, B et C.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Si $\tan\alpha=k$, alors $\tan x=k\iff x=\alpha+n\pi$, $n\in\mathbb{Z}$. », la proposition B : « L'équation $\tan x=2$ admet une infinité de solutions. » et la proposition C : « L'équation $\tan x=\sqrt3$ admet exactement une solution dans $[0\,;\,\pi[$. ».`,
    r`**Étape 1 — Résoudre l'équation.**
On a $\tan 2x=\sqrt3\iff 2x=\frac{\pi}{3}+n\pi$, $n\in\mathbb{Z}$, donc $x=\frac{\pi}{6}+\frac{n\pi}{2}$.
**Étape 2 — Sélectionner dans $[0\,;\,\pi[$.**
Pour $n=0$, $x=\frac{\pi}{6}$. Pour $n=1$, $x=\frac{\pi}{6}+\frac{\pi}{2}=\frac{\pi}{6}+\frac{3\pi}{6}=\frac{4\pi}{6}=\frac{2\pi}{3}$. Pour $n=2$, $x=\frac{7\pi}{6}>\pi$ ; pour $n=-1$, $x=-\frac{\pi}{3}<0$.
**Étape 3 — Additionner et identifier $k$.**
La somme vaut $\frac{\pi}{6}+\frac{2\pi}{3}=\frac{\pi}{6}+\frac{4\pi}{6}=\frac{5\pi}{6}=\frac{k\pi}{6}$ avec $k=5$.

> **Conclusion.** La réponse est $\boxed{5}$.`,
  ],
  "1re-trigonometrie-p6-s2": [
    r`**Étape 1 — Factoriser par $R$.**
On écrit $a\cos x+b\sin x=R\left(\frac{a}{R}\cos x+\frac{b}{R}\sin x\right)$ et on veut $\frac{a}{R}=\cos\varphi$, $\frac{b}{R}=\sin\varphi$.
**Étape 2 — Utiliser $\cos^2\varphi+\sin^2\varphi=1$.**
On doit avoir $\left(\frac{a}{R}\right)^2+\left(\frac{b}{R}\right)^2=1$, soit $\frac{a^2+b^2}{R^2}=1$. Comme $R>0$, on obtient $R=\sqrt{a^2+b^2}$.
**Étape 3 — Éliminer les autres propositions.**
A soustrait les carrés, C oublie la racine et D n'est pas homogène. La proposition B est correcte.

> **Conclusion.** La bonne réponse est la proposition B : « $R=\sqrt{a^2+b^2}$ ».`,
    r`**Étape 1 — Développer $R\cos(x-\varphi)$.**
La formule d'addition donne $R\cos(x-\varphi)=R(\cos x\cos\varphi+\sin x\sin\varphi)=R\cos\varphi\cos x+R\sin\varphi\sin x$.
**Étape 2 — Identifier avec $a\cos x+b\sin x$.**
On obtient $R\cos\varphi=a$ et $R\sin\varphi=b$, donc $\cos\varphi=\frac{a}{R}$ et $\sin\varphi=\frac{b}{R}$.
**Étape 3 — Choisir la proposition.**
A échange les rôles du cosinus et du sinus, B introduit un signe moins erroné et D oublie la division par $R$. La proposition C est correcte.

> **Conclusion.** La bonne réponse est la proposition C : « $\cos\varphi=\frac{a}{R}$ et $\sin\varphi=\frac{b}{R}$ ».`,
    r`**Étape 1 — Identifier $a$ et $b$.**
Dans $\cos x+\sin x=R\cos\left(x-\frac{\pi}{4}\right)$, on a $a=1$ et $b=1$.
**Étape 2 — Calculer $R$.**
La formule $R=\sqrt{a^2+b^2}$ donne $R=\sqrt{1^2+1^2}=\sqrt2$.
**Étape 3 — Arrondir au centième et vérifier.**
Comme $\sqrt2\approx 1{,}4142$, le chiffre des centièmes est $1$ et le suivant est $4$, donc l'arrondi au centième est $1{,}41$. On peut vérifier pour $x=0$ : $\cos 0+\sin 0=1$ et $\sqrt2\cos\left(-\frac{\pi}{4}\right)=\sqrt2\times\frac{\sqrt2}{2}=1$.

> **Conclusion.** La réponse est $\boxed{1.41}$.`,
    r`**Étape 1 — Développer le membre de droite.**
On a $\sqrt2\cos\left(x-\frac{\pi}{4}\right)=\sqrt2\left(\cos x\cos\frac{\pi}{4}+\sin x\sin\frac{\pi}{4}\right)$.
**Étape 2 — Remplacer les valeurs remarquables.**
Comme $\cos\frac{\pi}{4}=\sin\frac{\pi}{4}=\frac{\sqrt2}{2}$, on obtient $\sqrt2\left(\cos x\frac{\sqrt2}{2}+\sin x\frac{\sqrt2}{2}\right)=\cos x+\sin x$.
**Étape 3 — Conclure.**
L'égalité proposée est donc vraie pour tout réel $x$.

> **Conclusion.** La réponse est « vrai ».`,
    r`**Étape 1 — Calculer $R$.**
Pour $\sqrt3\cos x+\sin x$, on a $a=\sqrt3$ et $b=1$, donc $R=\sqrt{(\sqrt3)^2+1^2}=\sqrt{3+1}=2$.
**Étape 2 — Déterminer $\varphi$.**
On a $\cos\varphi=\frac{a}{R}=\frac{\sqrt3}{2}$ et $\sin\varphi=\frac{b}{R}=\frac{1}{2}$, donc $\varphi=\frac{\pi}{6}$. Ainsi $\sqrt3\cos x+\sin x=2\cos\left(x-\frac{\pi}{6}\right)$.
**Étape 3 — Éliminer les autres propositions.**
B donne $\cos\left(x+\frac{\pi}{6}\right)$, C correspond à $\varphi=\frac{\pi}{3}$ et D utilise un sinus. La proposition A est correcte.

> **Conclusion.** La bonne réponse est la proposition A : « $2\cos\left(x-\frac{\pi}{6}\right)$ ».`,
    r`**Étape 1 — Calculer $R$.**
Pour $\cos x-\sin x$, on a $a=1$ et $b=-1$, donc $R=\sqrt{1^2+(-1)^2}=\sqrt2$.
**Étape 2 — Déterminer $\varphi$.**
On cherche $R\cos(x-\varphi)$ avec $\cos\varphi=\frac{1}{\sqrt2}=\frac{\sqrt2}{2}$ et $\sin\varphi=\frac{-1}{\sqrt2}=-\frac{\sqrt2}{2}$, donc $\varphi=-\frac{\pi}{4}$. Ainsi $\cos x-\sin x=\sqrt2\cos\left(x+\frac{\pi}{4}\right)$.
**Étape 3 — Éliminer les autres propositions.**
A et C donnent un décalage d'angle erroné. B utilise un sinus : $\sqrt2\sin\left(x+\frac{\pi}{4}\right)$ vaut $\cos x+\sin x$ et non $\cos x-\sin x$. La proposition D est correcte.

> **Conclusion.** La bonne réponse est la proposition D : « $\sqrt2\cos\left(x+\frac{\pi}{4}\right)$ ».`,
    r`**Étape 1 — Développer le membre de droite.**
On a $R\cos\left(x+\frac{\pi}{4}\right)=R\left(\cos x\cos\frac{\pi}{4}-\sin x\sin\frac{\pi}{4}\right)=\frac{R\sqrt2}{2}(\cos x-\sin x)$.
**Étape 2 — Comparer à $\cos x-\sin x$.**
Pour que l'égalité soit vraie pour tout $x$, on doit avoir $\frac{R\sqrt2}{2}=1$, donc $R\sqrt2=2$ et $R=\frac{2}{\sqrt2}=\sqrt2$.
**Étape 3 — Calculer $R^2$.**
On obtient $R^2=(\sqrt2)^2=2$.

> **Conclusion.** La réponse est $\boxed{2}$.`,
    r`**Étape 1 — Développer le membre de droite.**
On a $\sqrt2\cos\left(x+\frac{\pi}{4}\right)=\sqrt2\left(\cos x\cos\frac{\pi}{4}-\sin x\sin\frac{\pi}{4}\right)$.
**Étape 2 — Remplacer les valeurs remarquables.**
Comme $\cos\frac{\pi}{4}=\sin\frac{\pi}{4}=\frac{\sqrt2}{2}$, on obtient $\sqrt2\left(\cos x\frac{\sqrt2}{2}-\sin x\frac{\sqrt2}{2}\right)=\cos x-\sin x$.
**Étape 3 — Conclure.**
L'égalité proposée est donc vraie pour tout réel $x$.

> **Conclusion.** La réponse est « vrai ».`,
    r`**Étape 1 — Calculer $R$.**
Pour $\sqrt3\cos x+\sin x$, on a $a=\sqrt3$ et $b=1$, donc $R=\sqrt{3+1}=2$.
**Étape 2 — Écrire sous la forme $R\sin(x+\psi)$.**
On cherche $\cos\psi=\frac{b}{R}=\frac{1}{2}$ et $\sin\psi=\frac{a}{R}=\frac{\sqrt3}{2}$, donc $\psi=\frac{\pi}{3}$. Ainsi $\sqrt3\cos x+\sin x=2\sin\left(x+\frac{\pi}{3}\right)$.
**Étape 3 — Éliminer les autres propositions.**
A donne $\psi=\frac{\pi}{6}$, B donne un sinus décalé de $-\frac{\pi}{3}$ et D donne $\psi=\frac{2\pi}{3}$. La proposition C est correcte.

> **Conclusion.** La bonne réponse est la proposition C : « $2\sin\left(x+\frac{\pi}{3}\right)$ ».`,
    r`**Étape 1 — Vérifier A et B.**
A : $R=\sqrt{1^2+1^2}=\sqrt2$, $\cos\varphi=\frac{1}{\sqrt2}$ et $\sin\varphi=\frac{1}{\sqrt2}$ donnent $\varphi=\frac{\pi}{4}$, donc l'égalité est vraie. B : $a=1$, $b=-1$, $R=\sqrt2$, $\cos\varphi=\frac{\sqrt2}{2}$ et $\sin\varphi=-\frac{\sqrt2}{2}$ donnent $\varphi=-\frac{\pi}{4}$, d'où $\sqrt2\cos\left(x+\frac{\pi}{4}\right)$ : c'est vraie.
**Étape 2 — Vérifier C et réfuter D.**
C : $R=\sqrt{3+1}=2$, $\cos\varphi=\frac{\sqrt3}{2}$ et $\sin\varphi=\frac{1}{2}$ donnent $\varphi=\frac{\pi}{6}$, donc l'égalité est vraie. D : pour $\cos x+\sqrt3\sin x$, on a $\sin\varphi=\frac{\sqrt3}{2}$, donc $\varphi=\frac{\pi}{3}$ et non $\frac{\pi}{6}$ ; D est fausse.
**Étape 3 — Conclure.**
Les égalités vraies sont A, B et C.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $\cos x+\sin x=\sqrt2\cos\left(x-\frac{\pi}{4}\right)$ », la proposition B : « $\cos x-\sin x=\sqrt2\cos\left(x+\frac{\pi}{4}\right)$ » et la proposition C : « $\sqrt3\cos x+\sin x=2\cos\left(x-\frac{\pi}{6}\right)$ ».`,
    r`**Étape 1 — Calculer $R$.**
Pour $3\cos x+4\sin x$, on a $R=\sqrt{3^2+4^2}=\sqrt{9+16}=\sqrt{25}=5$.
**Étape 2 — Identifier $\cos\varphi$ et $\sin\varphi$.**
Dans $5\cos(x-\varphi)$, on a $\cos\varphi=\frac{a}{R}=\frac{3}{5}$ et $\sin\varphi=\frac{b}{R}=\frac{4}{5}$.
**Étape 3 — Choisir la proposition.**
A échange le cosinus et le sinus, C introduit un signe moins erroné et D donne un rapport supérieur à $1$ pour un cosinus. La proposition B est correcte.

> **Conclusion.** La bonne réponse est la proposition B : « $\cos\varphi=\frac{3}{5}$ et $\sin\varphi=\frac{4}{5}$ ».`,
    r`**Étape 1 — Mettre sous la forme $R\cos(x-\varphi)$.**
On a $3\cos x+4\sin x=5\cos(x-\varphi)$ avec $\cos\varphi=\frac{3}{5}$ et $\sin\varphi=\frac{4}{5}$.
**Étape 2 — Encadrer le cosinus.**
Pour tout réel $x$, on a $-1\le\cos(x-\varphi)\le1$, donc $-5\le5\cos(x-\varphi)\le5$.
**Étape 3 — Atteindre le maximum.**
Le maximum $5$ est atteint lorsque $\cos(x-\varphi)=1$, c'est-à-dire $x=\varphi+2n\pi$ avec $n\in\mathbb{Z}$. La valeur maximale est donc $5$.

> **Conclusion.** La réponse est $\boxed{5}$.`,
    r`**Étape 1 — Calculer $R$.**
Pour $\cos x+\sqrt3\sin x$, on a $a=1$, $b=\sqrt3$, donc $R=\sqrt{1^2+(\sqrt3)^2}=\sqrt{1+3}=2$.
**Étape 2 — Déterminer $\varphi$.**
On a $\cos\varphi=\frac{1}{2}$ et $\sin\varphi=\frac{\sqrt3}{2}$, donc $\varphi=\frac{\pi}{3}$. Ainsi $\cos x+\sqrt3\sin x=2\cos\left(x-\frac{\pi}{3}\right)$.
**Étape 3 — Conclure et vérifier.**
L'égalité proposée est donc vraie. Pour $x=0$, le membre de gauche vaut $1$ et le membre de droite $2\cos\frac{\pi}{3}=2\times\frac{1}{2}=1$.

> **Conclusion.** La réponse est « vrai ».`,
    r`**Étape 1 — Vérifier A et B.**
A : $R=\sqrt{3^2+4^2}=\sqrt{25}=5$, vrai. B : $R=\sqrt{2^2+(-2)^2}=\sqrt{8}=2\sqrt2$, vrai.
**Étape 2 — Vérifier C.**
C : $R=\sqrt{1^2+(-\sqrt3)^2}=\sqrt{1+3}=2$, vrai.
**Étape 3 — Réfuter D et conclure.**
D : $R=\sqrt{5^2+12^2}=\sqrt{25+144}=\sqrt{169}=13$, et non $17$. D est fausse. Les affirmations vraies sont A, B et C.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Pour $3\cos x+4\sin x$, on a $R=5$. », la proposition B : « Pour $2\cos x-2\sin x$, on a $R=2\sqrt2$. » et la proposition C : « Pour $\cos x-\sqrt3\sin x$, on a $R=2$. ».`,
    r`**Étape 1 — Calculer $R$.**
Pour $\sqrt3\cos x-\sin x$, on a $a=\sqrt3$ et $b=-1$, donc $R=\sqrt{3+1}=2$.
**Étape 2 — Déterminer $\varphi$.**
On cherche $2\cos(x-\varphi)$ avec $\cos\varphi=\frac{\sqrt3}{2}$ et $\sin\varphi=-\frac{1}{2}$, donc $\varphi=-\frac{\pi}{6}$. Ainsi $\sqrt3\cos x-\sin x=2\cos\left(x+\frac{\pi}{6}\right)$.
**Étape 3 — Éliminer les autres propositions.**
A correspond à $\varphi=\frac{\pi}{6}$, donc à $\sqrt3\cos x+\sin x$. B correspond à $\varphi=-\frac{\pi}{3}$ et C à une écriture en sinus. La proposition D est correcte.

> **Conclusion.** La bonne réponse est la proposition D : « $2\cos\left(x+\frac{\pi}{6}\right)$ ».`,
    r`**Étape 1 — Calculer $R$.**
Pour $\cos x+\sin x$, on a $R=\sqrt{1^2+1^2}=\sqrt2$.
**Étape 2 — Chercher la forme $R\sin(x+\psi)$.**
On écrit $R\sin(x+\psi)=R(\sin x\cos\psi+\cos x\sin\psi)$. En identifiant avec $\cos x+\sin x$, il faut $\cos\psi=\frac{1}{\sqrt2}$ et $\sin\psi=\frac{1}{\sqrt2}$, donc $\psi=\frac{\pi}{4}$.
**Étape 3 — Conclure et éliminer les autres propositions.**
On obtient $\cos x+\sin x=\sqrt2\sin\left(x+\frac{\pi}{4}\right)$. A a un signe moins erroné, C décale de $\frac{\pi}{2}$ et D utilise un cosinus avec un signe plus. La proposition B est correcte.

> **Conclusion.** La bonne réponse est la proposition B : « $\sqrt2\sin\left(x+\frac{\pi}{4}\right)$ ».`,
    r`**Étape 1 — Calculer $R$.**
Pour $\sqrt3\cos x-\sin x$, on a $a=\sqrt3$ et $b=-1$, donc $R=\sqrt{3+1}=2$.
**Étape 2 — Déterminer l'angle.**
On écrit $2\cos\left(x+\frac{\pi}{k}\right)=2\cos(x-\varphi)$ avec $\varphi=-\frac{\pi}{k}$. Les coordonnées donnent $\cos\varphi=\frac{\sqrt3}{2}$ et $\sin\varphi=-\frac{1}{2}$, donc $\varphi=-\frac{\pi}{6}$, c'est-à-dire $-\frac{\pi}{k}=-\frac{\pi}{6}$.
**Étape 3 — Conclure.**
On obtient $k=6$.

> **Conclusion.** La réponse est $\boxed{6}$.`,
    r`**Étape 1 — Vérifier A et B.**
Pour $5\cos x+12\sin x$, on a $R=\sqrt{5^2+12^2}=\sqrt{169}=13$. L'expression s'écrit $13\cos(x-\varphi)$, qui varie entre $-13$ et $13$. A et B sont donc vraies.
**Étape 2 — Vérifier C.**
Pour $3\cos x+4\sin x$, on a $R=\sqrt{9+16}=5$, $\cos\varphi=\frac{3}{5}$ et $\sin\varphi=\frac{4}{5}$, donc C est vraie.
**Étape 3 — Réfuter D.**
Pour $2\cos x+2\sqrt3\sin x$, on a $R=\sqrt{4+12}=4$. Dans la forme $R\sin(x+\psi)$, on a $\cos\psi=\frac{2\sqrt3}{4}=\frac{\sqrt3}{2}$ et $\sin\psi=\frac{2}{4}=\frac{1}{2}$, donc $\psi=\frac{\pi}{6}$ et non $\frac{\pi}{3}$. D est fausse. Les affirmations vraies sont A, B et C.

> **Conclusion.** Les bonnes réponses sont la proposition A : « L'expression $5\cos x+12\sin x$ admet pour maximum $13$ sur $\mathbb{R}$. », la proposition B : « L'expression $5\cos x+12\sin x$ admet pour minimum $-13$ sur $\mathbb{R}$. » et la proposition C : « Pour tout réel $x$, $3\cos x+4\sin x=5\cos(x-\varphi)$ avec $\cos\varphi=\frac{3}{5}$ et $\sin\varphi=\frac{4}{5}$. ».`,
    r`**Étape 1 — Calculer $R$.**
Pour $2\cos x+2\sqrt3\sin x$, on a $a=2$ et $b=2\sqrt3$, donc $R=\sqrt{2^2+(2\sqrt3)^2}=\sqrt{4+12}=\sqrt{16}=4$.
**Étape 2 — Déterminer $\varphi$.**
On a $\cos\varphi=\frac{a}{R}=\frac{2}{4}=\frac{1}{2}$ et $\sin\varphi=\frac{b}{R}=\frac{2\sqrt3}{4}=\frac{\sqrt3}{2}$, donc $\varphi=\frac{\pi}{3}$.
**Étape 3 — Conclure.**
Ainsi $2\cos x+2\sqrt3\sin x=4\cos\left(x-\frac{\pi}{3}\right)$, donc $k=3$.

> **Conclusion.** La réponse est $\boxed{3}$.`,
    r`**Étape 1 — Identifier les coordonnées.**
Dans $5\cos x+12\sin x=13\cos(x-\varphi)$, on a $\cos\varphi=\frac{5}{13}$ et $\sin\varphi=\frac{12}{13}$. Comme $\cos\varphi\ne0$, on peut écrire $\tan\varphi=\frac{\sin\varphi}{\cos\varphi}$.
**Étape 2 — Calculer.**
On obtient $\tan\varphi=\frac{\frac{12}{13}}{\frac{5}{13}}=\frac{12}{5}=2{,}4$.
**Étape 3 — Vérifier.**
On a bien $R=\sqrt{5^2+12^2}=13$, et $\cos^2\varphi+\sin^2\varphi=\frac{25}{169}+\frac{144}{169}=1$. Le quotient donne bien $\tan\varphi=2{,}4$.

> **Conclusion.** La réponse est $\boxed{2.4}$.`,
  ],
  "1re-trigonometrie-p6-s3": [
    r`**Étape 1 — Se ramener à une équation en cosinus.**
On écrit $a\cos x+b\sin x=R\cos(x-\varphi)$ avec $R=\sqrt{a^2+b^2}$. L'équation devient $R\cos(x-\varphi)=c$, soit $\cos(x-\varphi)=\frac{c}{R}$.
**Étape 2 — Condition d'existence.**
Un réel $t$ vérifie $\cos t=\frac{c}{R}$ si et seulement si $-1\le\frac{c}{R}\le1$, ce qui équivaut à $\lvert c\rvert\le R$.
**Étape 3 — Éliminer les autres propositions.**
A ne suppose que $c\le R$ et oublie les valeurs négatives de $c$. C est l'inégalité inverse et D oublie la racine carrée dans $R$. La proposition B est correcte.

> **Conclusion.** La bonne réponse est la proposition B : « $\lvert c\rvert\le R$ ».`,
    r`**Étape 1 — Factoriser par $R$.**
On écrit $a\cos x+b\sin x=R\left(\frac{a}{R}\cos x+\frac{b}{R}\sin x\right)=R(\cos\varphi\cos x+\sin\varphi\sin x)$.
**Étape 2 — Utiliser la formule d'addition.**
On reconnaît $R\cos(x-\varphi)$. L'équation $a\cos x+b\sin x=c$ devient donc $R\cos(x-\varphi)=c$, soit $\cos(x-\varphi)=\frac{c}{R}$.
**Étape 3 — Éliminer les autres propositions.**
A oublie la division par $R$, B utilise un sinus et D change le signe de $\varphi$ en écrivant $x+\varphi$. La proposition C est correcte.

> **Conclusion.** La bonne réponse est la proposition C : « $\cos(x-\varphi)=\frac{c}{R}$ ».`,
    r`**Étape 1 — Calculer $R$.**
On a $a=2$ et $b=2$, donc $R=\sqrt{2^2+2^2}=\sqrt8=2\sqrt2$.
**Étape 2 — Comparer $c$ et $R$.**
Ici $c=3$. Or $R=2\sqrt2\approx 2{,}828$, donc $\lvert c\rvert=3>R$. L'équation $R\cos(x-\varphi)=3$ n'a pas de solution, car $\lvert\cos(x-\varphi)\rvert\le1$ donne $\lvert R\cos(x-\varphi)\rvert\le2\sqrt2<3$.
**Étape 3 — Conclure.**
Le nombre de solutions de l'équation sur $\mathbb{R}$ est donc $0$.

> **Conclusion.** La réponse est $\boxed{0}$.`,
    r`**Étape 1 — Reconnaître la forme $a\cos x+b\sin x$.**
On a $a=1$, $b=1$, donc $R=\sqrt{1^2+1^2}=\sqrt2$ et $\varphi=\frac{\pi}{4}$. Ainsi $\cos x+\sin x=\sqrt2\cos\left(x-\frac{\pi}{4}\right)$.
**Étape 2 — Encadrer le membre de gauche.**
Pour tout réel $x$, on a $-1\le\cos\left(x-\frac{\pi}{4}\right)\le1$, donc $-\sqrt2\le\cos x+\sin x\le\sqrt2$.
**Étape 3 — Conclure.**
Comme $2>\sqrt2$, l'équation $\cos x+\sin x=2$ ne peut pas être vérifiée. L'affirmation est donc vraie.

> **Conclusion.** La réponse est « vrai ».`,
    r`**Étape 1 — Calculer $R$ et $\varphi$.**
Pour $\sqrt2\cos x+\sqrt2\sin x$, on a $a=b=\sqrt2$, donc $R=\sqrt{2+2}=2$. De plus $\cos\varphi=\frac{\sqrt2}{2}$ et $\sin\varphi=\frac{\sqrt2}{2}$, donc $\varphi=\frac{\pi}{4}$.
**Étape 2 — Transformer l'équation.**
Ainsi $\sqrt2\cos x+\sqrt2\sin x=2\cos\left(x-\frac{\pi}{4}\right)$. L'équation devient $2\cos\left(x-\frac{\pi}{4}\right)=1$, soit $\cos\left(x-\frac{\pi}{4}\right)=\frac{1}{2}$.
**Étape 3 — Éliminer les autres propositions.**
B oublie le facteur $2$ dans le quotient, C donne un quotient supérieur à $1$ et D change le signe de $\frac{\pi}{4}$. La proposition A est correcte.

> **Conclusion.** La bonne réponse est la proposition A : « $\cos\left(x-\frac{\pi}{4}\right)=\frac{1}{2}$ ».`,
    r`**Étape 1 — Mettre sous la forme $R\cos(x-\varphi)$.**
Pour $2\cos x+2\sin x$, on a $R=\sqrt{2^2+2^2}=2\sqrt2$ et $\varphi=\frac{\pi}{4}$, donc $2\cos x+2\sin x=2\sqrt2\cos\left(x-\frac{\pi}{4}\right)$.
**Étape 2 — Résoudre l'équation.**
On obtient $\cos\left(x-\frac{\pi}{4}\right)=\frac{\sqrt6}{2\sqrt2}=\frac{\sqrt3}{2}$. Donc $x-\frac{\pi}{4}=\pm\frac{\pi}{6}+2n\pi$, $n\in\mathbb{Z}$.
**Étape 3 — Sélectionner dans $[0\,;\,2\pi[$.**
On trouve $x=\frac{\pi}{4}+\frac{\pi}{6}=\frac{5\pi}{12}$ et $x=\frac{\pi}{4}-\frac{\pi}{6}=\frac{\pi}{12}$. La proposition D est correcte.

> **Conclusion.** La bonne réponse est la proposition D : « $\left\{\frac{\pi}{12}\,;\,\frac{5\pi}{12}\right\}$ ».`,
    r`**Étape 1 — Condition d'existence.**
Pour $3\cos x+4\sin x=c$, on a $R=\sqrt{3^2+4^2}=\sqrt{25}=5$. L'équation admet des solutions si et seulement si $\lvert c\rvert\le5$.
**Étape 2 — Chercher $c$ entier.**
Les entiers $c$ tels que $\lvert c\rvert\le5$ sont $-5,-4,-3,-2,-1,0,1,2,3,4,5$. Le plus grand d'entre eux est $c=5$.
**Étape 3 — Vérifier.**
Pour $c=5$, on a $3\cos x+4\sin x=5\cos(x-\varphi)$ avec $\cos\varphi=\frac{3}{5}$ et $\sin\varphi=\frac{4}{5}$. En $x=\varphi$, l'expression vaut $5$. Le plus grand entier est donc $5$.

> **Conclusion.** La réponse est $\boxed{5}$.`,
    r`**Étape 1 — Calculer $R$ et mettre sous forme de cosinus.**
Pour $3\cos x+4\sin x$, on a $R=\sqrt{3^2+4^2}=5$. On écrit $3\cos x+4\sin x=5\cos(x-\varphi)$ avec $\cos\varphi=\frac{3}{5}$ et $\sin\varphi=\frac{4}{5}$.
**Étape 2 — Déterminer le maximum.**
Pour tout réel $x$, on a $\cos(x-\varphi)\le1$, donc $3\cos x+4\sin x\le5$. La valeur maximale est $5$.
**Étape 3 — Conclure.**
Puisque $5<6$, l'équation $3\cos x+4\sin x=6$ n'admet aucune solution. L'affirmation est vraie.

> **Conclusion.** La réponse est « vrai ».`,
    r`**Étape 1 — Mettre sous forme de cosinus.**
On a $\cos x+\sin x=\sqrt2\cos\left(x-\frac{\pi}{4}\right)$.
**Étape 2 — Résoudre.**
L'équation devient $\sqrt2\cos\left(x-\frac{\pi}{4}\right)=1$, soit $\cos\left(x-\frac{\pi}{4}\right)=\frac{\sqrt2}{2}$. Donc $x-\frac{\pi}{4}=\pm\frac{\pi}{4}+2n\pi$, $n\in\mathbb{Z}$.
**Étape 3 — Isoler $x$ et conclure.**
On obtient $x=\frac{\pi}{2}+2n\pi$ ou $x=2n\pi$, ce qui correspond à la proposition B. A donne $\frac{\pi}{4}$ et $\frac{3\pi}{4}$, qui ne sont pas solutions, et C, D ne donnent pas toutes les solutions.

> **Conclusion.** La bonne réponse est la proposition B : « $x=2n\pi$ ou $x=\frac{\pi}{2}+2n\pi$, $n\in\mathbb{Z}$ ».`,
    r`**Étape 1 — Utiliser l'encadrement.**
On sait que $\cos x+\sin x=\sqrt2\cos\left(x-\frac{\pi}{4}\right)$, donc $\lvert\cos x+\sin x\rvert\le\sqrt2$.
**Étape 2 — Tester A, B et C.**
A : pour $x=0$, $\cos 0+\sin 0=1$, donc $1$ est atteint, vraie. B : pour $x=\frac{\pi}{4}$, $\cos\frac{\pi}{4}+\sin\frac{\pi}{4}=\sqrt2$, vraie. C : $\frac{3}{2}>\sqrt2$, donc aucune solution, fausse.
**Étape 3 — Tester D.**
Pour D, on a $2\cos x+2\sin x=2\sqrt2\cos\left(x-\frac{\pi}{4}\right)$. L'équation $2\sqrt2\cos\left(x-\frac{\pi}{4}\right)=-2$ a des solutions car $\left\lvert\frac{-2}{2\sqrt2}\right\rvert=\frac{1}{\sqrt2}\le1$ ; par exemple $x=\frac{5\pi}{4}$ convient. D est vraie. Les équations qui conviennent sont A, B et D.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $\cos x+\sin x=1$ », la proposition B : « $\cos x+\sin x=\sqrt2$ » et la proposition D : « $2\cos x+2\sin x=-2$ ».`,
    r`**Étape 1 — Mettre sous forme de cosinus.**
Pour $\sqrt3\cos x+\sin x$, on a $R=\sqrt{3+1}=2$, $\cos\varphi=\frac{\sqrt3}{2}$ et $\sin\varphi=\frac{1}{2}$, donc $\varphi=\frac{\pi}{6}$. Ainsi $\sqrt3\cos x+\sin x=2\cos\left(x-\frac{\pi}{6}\right)$.
**Étape 2 — Résoudre.**
L'équation devient $2\cos\left(x-\frac{\pi}{6}\right)=1$, soit $\cos\left(x-\frac{\pi}{6}\right)=\frac{1}{2}$. Donc $x-\frac{\pi}{6}=\pm\frac{\pi}{3}+2n\pi$, $n\in\mathbb{Z}$.
**Étape 3 — Isoler $x$.**
On obtient $x=\frac{\pi}{6}+\frac{\pi}{3}+2n\pi=\frac{\pi}{2}+2n\pi$ ou $x=\frac{\pi}{6}-\frac{\pi}{3}+2n\pi=-\frac{\pi}{6}+2n\pi$. La proposition B est correcte.

> **Conclusion.** La bonne réponse est la proposition B : « $x=\frac{\pi}{2}+2n\pi$ ou $x=-\frac{\pi}{6}+2n\pi$, $n\in\mathbb{Z}$ ».`,
    r`**Étape 1 — Mettre sous forme de cosinus.**
Pour $\cos x+\sqrt3\sin x$, on a $R=\sqrt{1+3}=2$, $\cos\varphi=\frac{1}{2}$ et $\sin\varphi=\frac{\sqrt3}{2}$, donc $\varphi=\frac{\pi}{3}$. Ainsi $\cos x+\sqrt3\sin x=2\cos\left(x-\frac{\pi}{3}\right)$.
**Étape 2 — Résoudre.**
On obtient $2\cos\left(x-\frac{\pi}{3}\right)=\sqrt3$, soit $\cos\left(x-\frac{\pi}{3}\right)=\frac{\sqrt3}{2}$. Donc $x-\frac{\pi}{3}=\pm\frac{\pi}{6}+2n\pi$, $n\in\mathbb{Z}$.
**Étape 3 — Compter dans $[0\,;\,2\pi[$.**
Les solutions sont $x=\frac{\pi}{3}+\frac{\pi}{6}=\frac{\pi}{2}$ et $x=\frac{\pi}{3}-\frac{\pi}{6}=\frac{\pi}{6}$ pour $n=0$ ; les valeurs suivantes sont hors de l'intervalle. Il y a donc $2$ solutions.

> **Conclusion.** La réponse est $\boxed{2}$.`,
    r`**Étape 1 — Mettre sous forme de cosinus.**
On a $2\cos x+2\sin x=2\sqrt2\cos\left(x-\frac{\pi}{4}\right)$, car $R=\sqrt{2^2+2^2}=2\sqrt2$ et $\varphi=\frac{\pi}{4}$. L'équation $2\cos x+2\sin x=2$ équivaut donc à $\cos\left(x-\frac{\pi}{4}\right)=\frac{1}{\sqrt2}=\frac{\sqrt2}{2}$.
**Étape 2 — Résoudre.**
On a $x-\frac{\pi}{4}=\pm\frac{\pi}{4}+2n\pi$, $n\in\mathbb{Z}$, donc $x=\frac{\pi}{2}+2n\pi$ ou $x=2n\pi$.
**Étape 3 — Compter dans $[0\,;\,2\pi[$.**
Pour $n=0$, on trouve $x=\frac{\pi}{2}$ et $x=0$. Pour $n=1$, $x=\frac{5\pi}{2}$ et $x=2\pi$ sont hors de l'intervalle, la borne $2\pi$ étant exclue. Il y a exactement deux solutions : l'affirmation est vraie.

> **Conclusion.** La réponse est « vrai ».`,
    r`**Étape 1 — Vérifier A et B.**
A : la forme $R\cos(x-\varphi)=c$ donne $\cos(x-\varphi)=\frac{c}{R}$. Il y a une solution si et seulement si $\lvert c\rvert\le R$, ce qui équivaut à $c^2\le R^2=a^2+b^2$. A est vraie. B : c'est la transformation obtenue par la factorisation $a\cos x+b\sin x=R\cos(x-\varphi)$. B est vraie.
**Étape 2 — Vérifier C.**
Si $c=R$, l'équation devient $\cos(x-\varphi)=1$, donc $x-\varphi=2n\pi$, soit $x=\varphi+2n\pi$ avec $n\in\mathbb{Z}$. C est vraie.
**Étape 3 — Réfuter D et conclure.**
Si $c=0$, l'équation devient $\cos(x-\varphi)=0$, qui admet les solutions $x=\varphi+\frac{\pi}{2}+n\pi$, $n\in\mathbb{Z}$. D est fausse. Les affirmations vraies sont A, B et C.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Elle admet au moins une solution si et seulement si $c^2\le a^2+b^2$. », la proposition B : « Elle équivaut à $\cos(x-\varphi)=\frac{c}{R}$ où $\cos\varphi=\frac{a}{R}$ et $\sin\varphi=\frac{b}{R}$. » et la proposition C : « Lorsque $c=R$, ses solutions sont $x=\varphi+2n\pi$, $n\in\mathbb{Z}$. ».`,
    r`**Étape 1 — Mettre sous forme de cosinus.**
Pour $\sqrt3\cos x-\sin x$, on a $R=\sqrt{3+1}=2$, $\cos\varphi=\frac{\sqrt3}{2}$ et $\sin\varphi=-\frac{1}{2}$, donc $\varphi=-\frac{\pi}{6}$. Ainsi $\sqrt3\cos x-\sin x=2\cos\left(x+\frac{\pi}{6}\right)$.
**Étape 2 — Résoudre.**
On obtient $2\cos\left(x+\frac{\pi}{6}\right)=\sqrt3$, soit $\cos\left(x+\frac{\pi}{6}\right)=\frac{\sqrt3}{2}$. Donc $x+\frac{\pi}{6}=\pm\frac{\pi}{6}+2n\pi$, $n\in\mathbb{Z}$.
**Étape 3 — Isoler $x$.**
On trouve $x=-\frac{\pi}{6}+\frac{\pi}{6}+2n\pi=2n\pi$ ou $x=-\frac{\pi}{6}-\frac{\pi}{6}+2n\pi=-\frac{\pi}{3}+2n\pi$. La proposition C est correcte.

> **Conclusion.** La bonne réponse est la proposition C : « $x=2n\pi$ ou $x=-\frac{\pi}{3}+2n\pi$, $n\in\mathbb{Z}$ ».`,
    r`**Étape 1 — Mettre sous forme de cosinus.**
Pour $2\cos x+2\sin x$, on a $R=2\sqrt2$ et $\varphi=\frac{\pi}{4}$, donc $2\cos x+2\sin x=2\sqrt2\cos\left(x-\frac{\pi}{4}\right)$.
**Étape 2 — Résoudre.**
L'équation devient $2\sqrt2\cos\left(x-\frac{\pi}{4}\right)=\sqrt2$, soit $\cos\left(x-\frac{\pi}{4}\right)=\frac{1}{2}$. Donc $x-\frac{\pi}{4}=\pm\frac{\pi}{3}+2n\pi$, $n\in\mathbb{Z}$.
**Étape 3 — Isoler $x$ et choisir.**
On obtient $x=\frac{\pi}{4}+\frac{\pi}{3}+2n\pi=\frac{7\pi}{12}+2n\pi$ ou $x=\frac{\pi}{4}-\frac{\pi}{3}+2n\pi=-\frac{\pi}{12}+2n\pi$. La proposition C est correcte.

> **Conclusion.** La bonne réponse est la proposition C : « $x=\frac{7\pi}{12}+2n\pi$ ou $x=-\frac{\pi}{12}+2n\pi$, $n\in\mathbb{Z}$ ».`,
    r`**Étape 1 — Mettre sous forme de cosinus.**
Pour $\cos x-\sin x$, on a $R=\sqrt2$ et $\varphi=-\frac{\pi}{4}$, donc $\cos x-\sin x=\sqrt2\cos\left(x+\frac{\pi}{4}\right)$.
**Étape 2 — Résoudre.**
L'équation $\sqrt2\cos\left(x+\frac{\pi}{4}\right)=1$ donne $\cos\left(x+\frac{\pi}{4}\right)=\frac{\sqrt2}{2}$, donc $x+\frac{\pi}{4}=\pm\frac{\pi}{4}+2n\pi$, $n\in\mathbb{Z}$.
**Étape 3 — Sélectionner dans $[0\,;\,2\pi[$.**
On obtient $x=2n\pi$ ou $x=-\frac{\pi}{2}+2n\pi$. Dans $[0\,;\,2\pi[$, les solutions sont $x=0$ et $x=\frac{3\pi}{2}$ : il y en a $2$.

> **Conclusion.** La réponse est $\boxed{2}$.`,
    r`**Étape 1 — Mettre sous forme de cosinus.**
On a $2\cos x+2\sin x=2\sqrt2\cos\left(x-\frac{\pi}{4}\right)$. L'équation devient $\cos\left(x-\frac{\pi}{4}\right)=\frac{\sqrt2}{2\sqrt2}=\frac{1}{2}$.
**Étape 2 — Trouver les solutions dans $[0\,;\,2\pi[$.**
On a $x-\frac{\pi}{4}=\pm\frac{\pi}{3}+2n\pi$. Pour $n=0$, on trouve $x=\frac{7\pi}{12}$ et $x=-\frac{\pi}{12}$, qui est hors de l'intervalle. Pour $n=1$, on trouve $x=\frac{7\pi}{12}+2\pi$, hors de l'intervalle, et $x=-\frac{\pi}{12}+2\pi=\frac{23\pi}{12}$.
**Étape 3 — Additionner.**
La somme vaut $\frac{7\pi}{12}+\frac{23\pi}{12}=\frac{30\pi}{12}=\frac{5\pi}{2}=\frac{k\pi}{2}$ avec $k=5$.

> **Conclusion.** La réponse est $\boxed{5}$.`,
    r`**Étape 1 — Étudier A.**
On a $\cos x+\sin x=\sqrt2\cos\left(x-\frac{\pi}{4}\right)$. L'équation $\cos\left(x-\frac{\pi}{4}\right)=0$ donne $x-\frac{\pi}{4}=\frac{\pi}{2}+n\pi$, soit $x=\frac{3\pi}{4}+n\pi$. Dans $[0\,;\,2\pi[$, on obtient $\frac{3\pi}{4}$ et $\frac{7\pi}{4}$ : exactement deux solutions. A est vraie.
**Étape 2 — Étudier B.**
On a $\cos x-\sin x=\sqrt2\cos\left(x+\frac{\pi}{4}\right)$. L'équation $\cos\left(x+\frac{\pi}{4}\right)=\frac{\sqrt2}{2}$ donne $x+\frac{\pi}{4}=\pm\frac{\pi}{4}+2n\pi$, soit $x=2n\pi$ ou $x=-\frac{\pi}{2}+2n\pi$. Dans $[0\,;\,2\pi[$, les solutions sont $0$ et $\frac{3\pi}{2}$ : exactement deux. B est vraie.
**Étape 3 — Étudier C et D.**
C : $\sqrt3\cos x+\sin x=2\cos\left(x-\frac{\pi}{6}\right)$. L'équation $\cos\left(x-\frac{\pi}{6}\right)=1$ donne $x=\frac{\pi}{6}+2n\pi$, soit une seule solution $\frac{\pi}{6}$ dans $[0\,;\,2\pi[$ : C est fausse. D : $2\cos x+2\sin x=3$ n'a aucune solution car $3>2\sqrt2$ : D est fausse. Les équations qui conviennent sont A et B.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $\cos x+\sin x=0$ » et la proposition B : « $\cos x-\sin x=1$ ».`,
    r`**Étape 1 — Condition d'existence.**
Pour $3\cos x+4\sin x=m$, on a $R=\sqrt{3^2+4^2}=5$ et $3\cos x+4\sin x=5\cos(x-\varphi)$. L'équation admet des solutions si et seulement si $\lvert m\rvert\le5$.
**Étape 2 — Lister les entiers.**
Les valeurs entières de $m$ vérifiant $-5\le m\le5$ sont $-5,-4,-3,-2,-1,0,1,2,3,4,5$.
**Étape 3 — Compter.**
Il y a $5$ entiers négatifs, l'entier $0$ et $5$ entiers positifs, soit $5+1+5=11$ valeurs entières. Chacune convient puisque la condition $\lvert m\rvert\le5$ est vérifiée.

> **Conclusion.** La réponse est $\boxed{11}$.`,
  ],
  "1re-trigonometrie-p9-s2": [
    r`**Étape 1 — Utiliser les formules de duplication.**
On écrit $\sin x=2\sin\frac x2\cos\frac x2$ et $1+\cos x=2\cos^2\frac x2$. En divisant, pour $x$ non congru à $\pi$ modulo $2\pi$,
$$\frac{\sin x}{1+\cos x}=\frac{2\sin\frac x2\cos\frac x2}{2\cos^2\frac x2}=\frac{\sin\frac x2}{\cos\frac x2}=\tan\frac x2.$$

**Étape 2 — Écarter les autres propositions.**
La proposition B est inversée, la proposition C utilise $1-\cos x$ au lieu de $1+\cos x$, et la proposition A est une formule inventée. La proposition D est exacte.

> **Conclusion.** La bonne réponse est la proposition D : « $\tan\frac x2=\frac{\sin x}{1+\cos x}$ ».`,
    r`**Étape 1 — Remplacer $x$ par $\frac{\pi}{6}$.**
On a $2x=\frac{\pi}{3}$, donc $\cos(2x)=\cos\frac{\pi}{3}=\frac12$. En remplaçant dans l'expression,
$$\frac{1+\cos(2x)}{2}=\frac{1+\frac12}{2}=\frac{3}{4}.$$

**Étape 2 — Donner la valeur décimale.**
On a $\frac34=0{,}75$. C'est aussi la valeur de $\cos^2\frac{\pi}{6}$, ce qui est cohérent avec la formule de linéarisation.

**Étape 3 — Conclure.**
L'expression vaut $0{,}75$.

> **Conclusion.** On obtient $\boxed{0{,}75}$.`,
    r`**Étape 1 — Partir de la formule de duplication.**
Pour tout réel $x$, on a $\cos(2x)=\cos^2x-\sin^2x=2\cos^2x-1$, car $\sin^2x+\cos^2x=1$.

**Étape 2 — Isoler $\cos^2x$.**
On en déduit $2\cos^2x=1+\cos(2x)$, puis
$$\cos^2x=\frac{1+\cos(2x)}{2}.$$

**Étape 3 — Conclure.**
La formule de linéarisation est vraie pour tout réel $x$. On peut aussi la vérifier en développant $\cos(2x)=\cos^2x-\sin^2x=2\cos^2x-1$, ce qui redonne exactement l'égalité demandée ; en particulier, pour $x=0$, les deux membres valent $1$.

> **Conclusion.** La réponse est « vrai ».`,
    r`**Étape 1 — Appliquer la formule avec $x=\frac{\pi}{2}$.**
On a $\sin\frac{\pi}{2}=1$ et $\cos\frac{\pi}{2}=0$. Donc
$$\tan\frac{\pi}{4}=\frac{\sin\frac{\pi}{2}}{1+\cos\frac{\pi}{2}}=\frac{1}{1+0}=1.$$

**Étape 2 — Vérifier.**
La valeur $\tan\frac{\pi}{4}=1$ est conforme au quart de tour : le sinus et le cosinus de $\frac{\pi}{4}$ sont égaux à $\frac{\sqrt2}{2}$, donc leur quotient vaut $1$.

**Étape 3 — Conclure.**
La valeur cherchée est $1$.

> **Conclusion.** On obtient $\tan\frac{\pi}{4}=\boxed{1}$.`,
    r`**Étape 1 — Reconnaître la formule de duplication.**
Pour tout réel $x$, la formule d'addition donne $\sin(2x)=\sin x\cos x+\cos x\sin x=2\sin x\cos x$.

**Étape 2 — Écarter les autres propositions.**
L'expression n'est pas égale à $\cos(2x)$, ni à $2\sin(2x)$, ni à $\frac12\sin(2x)$. La proposition D se trompe d'un facteur $2$ en expliquant l'inverse de ce qu'il faudrait. La proposition A est exacte.

**Étape 3 — Conclure.**
On a bien $2\sin x\cos x=\sin(2x)$ pour tout réel $x$.

> **Conclusion.** La bonne réponse est la proposition A : « $\sin 2x$ ».`,
    r`**Étape 1 — Utiliser la formule de duplication.**
On a $2\sin a\cos a=\sin(2a)$ pour tout réel $a$. En prenant $a=\frac{\pi}{12}$,
$$2\sin\frac{\pi}{12}\cos\frac{\pi}{12}=\sin\frac{\pi}{6}.$$

**Étape 2 — Calculer le sinus.**
On sait que $\sin\frac{\pi}{6}=\frac12$. Donc l'expression vaut $\frac12=0{,}5$.

**Étape 3 — Conclure.**
La valeur cherchée est $0{,}5$. On peut vérifier que $\frac{\pi}{12}$ et $\frac{\pi}{6}$ sont des angles usuels : le produit $2\sin\frac{\pi}{12}\cos\frac{\pi}{12}$ se simplifie bien en $\sin\frac{\pi}{6}$, dont la valeur exacte est $\frac12$.

> **Conclusion.** On obtient $\boxed{0{,}5}$.`,
    r`**Étape 1 — Utiliser la formule de duplication du cosinus.**
Pour tout réel $x$, on a $\cos(2x)=1-2\sin^2x$. En isolant $\sin^2x$,
$$2\sin^2x=1-\cos(2x),\qquad\text{d'où}\qquad \sin^2x=\frac{1-\cos(2x)}{2}.$$
La proposition B est vraie.

**Étape 2 — Écarter les autres propositions.**
La proposition A confond avec la formule du cosinus carré. La proposition C donne l'opposé du bon résultat. La proposition D oublie la division par $2$ et donne une expression fausse. La proposition B est exacte.

**Étape 3 — Conclure.**
La formule de linéarisation correcte est $\sin^2x=\frac{1-\cos(2x)}{2}$.

> **Conclusion.** La bonne réponse est la proposition B : « $\sin^2x=\frac{1-\cos(2x)}{2}$ ».`,
    r`**Étape 1 — Se rappeler la seconde forme de l'angle moitié.**
Pour $x$ non congru à $0$ modulo $2\pi$, on a
$$\tan\frac x2=\frac{1-\cos x}{\sin x}.$$
Cette formule s'obtient en multipliant numérateur et dénominateur de $\frac{\sin x}{1+\cos x}$ par $1-\cos x$.

**Étape 2 — Comparer avec l'énoncé.**
L'énoncé propose $\frac{\sin x}{1-\cos x}$, qui est l'inverse de la bonne expression. En prenant par exemple $x=\frac{\pi}{3}$, on obtient $\tan\frac{\pi}{6}=\frac1{\sqrt3}$ alors que le quotient proposé vaut $\sqrt3$.

**Étape 3 — Conclure.**
L'égalité proposée est fausse.

> **Conclusion.** La réponse est « faux ».`,
    r`**Étape 1 — Calculer le sinus.**
Comme $x\in]0\,;\,\frac{\pi}{2}[$, on a $\sin x>0$. L'identité $\sin^2x+\cos^2x=1$ donne
$$\sin x=\sqrt{1-\left(\frac35\right)^2}=\sqrt{\frac{16}{25}}=\frac45.$$

**Étape 2 — Calculer le quotient.**
On remplace :
$$\frac{\sin x}{1+\cos x}=\frac{\frac45}{1+\frac35}=\frac{\frac45}{\frac85}=\frac48=\frac12.$$

**Étape 3 — Conclure.**
Ce quotient vaut $\tan\frac x2$, donc $\tan\frac x2=\frac12=0{,}5$.

> **Conclusion.** On obtient $\boxed{0{,}5}$.`,
    r`**Étape 1 — Vérifier les deux premières égalités.**
La formule de duplication $\cos(2x)=2\cos^2x-1$ donne $\cos^2x=\frac{1+\cos(2x)}{2}$. La formule $\cos(2x)=1-2\sin^2x$ donne $\sin^2x=\frac{1-\cos(2x)}{2}$. Les propositions A et B sont vraies.

**Étape 2 — Vérifier la troisième égalité.**
En développant $\tan\frac x2=\frac{\sin\frac x2}{\cos\frac x2}$ et en multipliant par $2\cos\frac x2$, on obtient $\tan\frac x2=\frac{\sin x}{1+\cos x}$. La proposition C est vraie.

**Étape 3 — Écarter la dernière proposition.**
La proposition D vaut $\frac{\sin x}{\cos x-1}=-\frac{\sin x}{1-\cos x}$, qui est l'opposé de $\tan\frac x2$. Par exemple en $x=\frac{\pi}{2}$, elle vaut $-1$ au lieu de $1$. La proposition D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $\cos^2x=\frac{1+\cos(2x)}{2}$ », la proposition B : « $\sin^2x=\frac{1-\cos(2x)}{2}$ » et la proposition C : « $\tan\frac x2=\frac{\sin x}{1+\cos x}$ ».`,
    r`**Étape 1 — Exprimer $\sin x$ en fonction de $t=\tan\frac x2$.**
On a $\sin x=\frac{2t}{1+t^2}$. Avec $t=\frac13$,
$$\sin x=\frac{2\times\frac13}{1+\frac19}=\frac{\frac23}{\frac{10}{9}}=\frac23\times\frac9{10}=\frac35.$$

**Étape 2 — Donner la valeur décimale.**
On a $\frac35=0{,}6$. On peut vérifier que $\cos x=\frac{1-t^2}{1+t^2}=\frac{1-\frac19}{1+\frac19}=\frac45$, et que $\sin^2x+\cos^2x=1$.

**Étape 3 — Conclure.**
La valeur de $\sin x$ est $0{,}6$.

> **Conclusion.** On obtient $\sin x=\boxed{0{,}6}$.`,
    r`**Étape 1 — Utiliser la formule du cosinus.**
Avec $t=\tan\frac x2$, on a
$$\cos x=\frac{1-t^2}{1+t^2}.$$
Pour $t=2$, on obtient
$$\cos x=\frac{1-4}{1+4}=-\frac35.$$
C'est la proposition B.

**Étape 2 — Écarter les autres propositions.**
La proposition A donne $+\frac35$, qui est faux car $t=2$ rend $\cos x$ négatif. La proposition C donne $-\frac45$ : elle confond avec la formule de $\sin x$. La proposition D donne le même résultat numérique $-\frac45$ en utilisant la mauvaise formule $\frac{2t}{1+t^2}$, qui est celle du sinus. La proposition B est exacte.

**Étape 3 — Conclure.**
On a bien $\cos x=-\frac35$.

> **Conclusion.** La bonne réponse est la proposition B : « $-\frac35$ ».`,
    r`**Étape 1 — Poser $t=\tan\frac x2$.**
Pour $x$ non congru à $\pi$ modulo $2\pi$, on a $\cos\frac x2\ne0$ et $t$ est bien défini. Les formules de l'angle moitié donnent
$$\sin x=\frac{2t}{1+t^2},\qquad \cos x=\frac{1-t^2}{1+t^2}.$$

**Étape 2 — Vérifier la première formule.**
La première égalité est vraie car elle se déduit de $\sin x=2\sin\frac x2\cos\frac x2$ en divisant par $\cos^2\frac x2$ puis en utilisant $1+\tan^2\frac x2=\frac{1}{\cos^2(x/2)}$.

**Étape 3 — Conclure.**
L'égalité $\sin x=\frac{2\tan(x/2)}{1+\tan^2(x/2)}$ est vraie sur le domaine indiqué.

> **Conclusion.** La réponse est « vrai ».`,
    r`**Étape 1 — Exprimer $\sin^4x+\cos^4x$.**
On utilise l'identité $a^2+b^2=(a+b)^2-2ab$ avec $a=\sin^2x$ et $b=\cos^2x$ :
$$\sin^4x+\cos^4x=(\sin^2x+\cos^2x)^2-2\sin^2x\cos^2x=1-2\sin^2x\cos^2x.$$

**Étape 2 — Linéariser.**
Or $2\sin x\cos x=\sin(2x)$, donc $4\sin^2x\cos^2x=\sin^2(2x)$ et $2\sin^2x\cos^2x=\frac12\sin^2(2x)$. Ainsi
$$\sin^4x+\cos^4x=1-\frac12\sin^2(2x).$$

**Étape 3 — Évaluer en $x=\frac{\pi}{8}$.**
Alors $2x=\frac{\pi}{4}$ et $\sin^2\frac{\pi}{4}=\frac12$. On obtient $1-\frac12\times\frac12=1-\frac14=\frac34=0{,}75$.

> **Conclusion.** On obtient $\boxed{0{,}75}$.`,
    r`**Étape 1 — Vérifier les propositions A et B.**
La formule $\sin(2x)=2\sin x\cos x$ est la formule de duplication : A est vraie. En posant $t=\tan\frac x2$, on a $\cos x=\cos\left(2\times\frac x2\right)=\frac{1-t^2}{1+t^2}$ : B est vraie.

**Étape 2 — Vérifier la proposition C.**
La formule de l'angle moitié donne $\sin x=\frac{2t}{1+t^2}$ : C est vraie.

**Étape 3 — Écarter la proposition D.**
La proposition D échange numérateur et dénominateur. Pour $x=\frac{\pi}{2}$, son membre de droite vaut $\frac{1+1}{1-1}$, qui n'est pas défini, alors que $\cos\frac{\pi}{2}=0$. D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $\sin(2x)=2\sin x\cos x$ », la proposition B : « $\cos x=\frac{1-\tan^2(x/2)}{1+\tan^2(x/2)}$ » et la proposition C : « $\sin x=\frac{2\tan(x/2)}{1+\tan^2(x/2)}$ ».`,
    r`**Étape 1 — Poser $t=\tan\frac x2$.**
Pour $x\in[0\,;\,2\pi[$, la valeur $x=\pi$ est exclue car $\tan\frac x2$ n'y est pas défini. Pour $x\ne\pi$, posons $t=\tan\frac x2$. Alors $\sin x=\frac{2t}{1+t^2}$ et l'équation devient
$$\frac{2t}{1+t^2}=t.$$

**Étape 2 — Résoudre en $t$.**
En multipliant par $1+t^2>0$, on obtient $2t=t(1+t^2)$, soit $t(1-t^2)=0$. Ainsi $t=0$, $t=1$ ou $t=-1$.

**Étape 3 — Revenir à $x$ et vérifier.**
$t=0$ donne $x=0$ ; $t=1$ donne $\frac x2=\frac{\pi}{4}$, soit $x=\frac{\pi}{2}$ ; $t=-1$ donne $\frac x2=\frac{3\pi}{4}$, soit $x=\frac{3\pi}{2}$. Ces trois valeurs appartiennent à $[0\,;\,2\pi[$ et conviennent. Il y a donc $3$ solutions.

> **Conclusion.** L'équation possède $\boxed{3}$ solutions.`,
    r`**Étape 1 — Utiliser la formule de l'angle moitié.**
On sait que $\cos^2\frac x2=\frac{1+\cos x}{2}$. En prenant $x=\frac{\pi}{4}$,
$$\cos^2\frac{\pi}{8}=\frac{1+\cos\frac{\pi}{4}}{2}=\frac{1+\frac{\sqrt2}{2}}{2}=\frac{2+\sqrt2}{4}.$$

**Étape 2 — Prendre la racine carrée.**
Comme $\frac{\pi}{8}\in[0\,;\,\frac{\pi}{2}]$, son cosinus est positif. Donc
$$\cos\frac{\pi}{8}=\sqrt{\frac{2+\sqrt2}{4}}=\frac{\sqrt{2+\sqrt2}}{2}.$$
C'est la proposition C.

**Étape 3 — Écarter les autres propositions.**
La proposition A donne le sinus de $\frac{\pi}{8}$, la proposition B donne $\cos\frac{\pi}{4}$, et la proposition D divise deux fois par $2$. La proposition C est exacte.

> **Conclusion.** La bonne réponse est la proposition C : « $\frac{\sqrt{2+\sqrt2}}{2}$ ».`,
    r`**Étape 1 — Chercher un contre-exemple.**
Prenons $x=\frac{\pi}{4}$. Alors $2x=\frac{\pi}{2}$, donc $\sin(2x)=1$. Or $2\sin x=2\times\frac{\sqrt2}{2}=\sqrt2\ne1$.

**Étape 2 — Interpréter.**
La formule correcte est $\sin(2x)=2\sin x\cos x$. L'énoncé oublie le facteur $\cos x$, qui vaut $1$ seulement en $x=0$ modulo $2\pi$.

**Étape 3 — Conclure.**
L'égalité n'est pas vraie pour tout réel $x$.

> **Conclusion.** La réponse est « faux ».`,
    r`**Étape 1 — Linéariser le membre de droite.**
On sait que $\sin^2\frac x2=\frac{1-\cos x}{2}$. L'équation $\cos x=\sin^2\frac x2$ devient donc
$$\cos x=\frac{1-\cos x}{2}.$$

**Étape 2 — Résoudre en $\cos x$.**
En multipliant par $2$, on obtient $2\cos x=1-\cos x$, soit $3\cos x=1$, c'est-à-dire $\cos x=\frac13$.

**Étape 3 — Compter les solutions.**
La valeur $\frac13$ appartient à $]-1\,;\,1[$. Sur $[0\,;\,2\pi[$, l'équation $\cos x=\frac13$ possède exactement deux solutions, symétriques par rapport à $0$ : une dans $]0\,;\,\frac{\pi}{2}[$ et une dans $]\frac{3\pi}{2}\,;\,2\pi[$. Il y a donc $2$ solutions.

> **Conclusion.** L'équation possède $\boxed{2}$ solutions.`,
    r`**Étape 1 — Vérifier les propositions A et D.**
La formule de linéarisation donne $\cos^2x=\frac{1+\cos(2x)}{2}$ : A est vraie. La formule de duplication donne $\sin x\cos x=\frac12\sin(2x)$ : D est vraie.

**Étape 2 — Vérifier la proposition B.**
On a $\sin^4x+\cos^4x=(\sin^2x+\cos^2x)^2-2\sin^2x\cos^2x=1-\frac12\sin^2(2x)$. B est vraie.

**Étape 3 — Écarter la proposition C.**
La bonne formule est $\tan\frac x2=\frac{\sin x}{1+\cos x}$, ou de façon équivalente $\frac{1-\cos x}{\sin x}$. La proposition C donne $\frac{\sin x}{1-\cos x}$, qui est l'inverse de la bonne expression. Par exemple en $x=\frac{\pi}{3}$, elle vaut $\sqrt3$ au lieu de $\frac1{\sqrt3}$. C est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $\cos^2x=\frac{1+\cos(2x)}{2}$ », la proposition B : « $\sin^4x+\cos^4x=1-\frac12\sin^2(2x)$ » et la proposition D : « $\sin x\cos x=\frac12\sin(2x)$ ».`,
  ],
  "1re-trigonometrie-p9-s3": [
    r`**Étape 1 — Poser $c=\cos\frac{\pi}{5}$.**
On a $5\times\frac{\pi}{5}=\pi$, donc $\frac{2\pi}{5}=\pi-\frac{3\pi}{5}$ et $\cos\frac{2\pi}{5}=-\cos\frac{3\pi}{5}$. Avec $\cos\frac{2\pi}{5}=2c^2-1$ et $\cos\frac{3\pi}{5}=4c^3-3c$, on obtient
$$2c^2-1=-4c^3+3c.$$

**Étape 2 — Factoriser.**
L'équation devient $4c^3+2c^2-3c-1=0$, soit $(c+1)(4c^2-2c-1)=0$. Comme $c=\cos\frac{\pi}{5}\ne-1$, on a $4c^2-2c-1=0$, dont les racines sont $\frac{1\pm\sqrt5}{4}$.

**Étape 3 — Choisir la bonne racine.**
Comme $\frac{\pi}{5}\in]0\,;\,\frac{\pi}{2}[$, $c>0$. La racine positive est $\frac{1+\sqrt5}{4}$. La proposition A est exacte.

> **Conclusion.** La bonne réponse est la proposition A : « $\frac{1+\sqrt5}{4}$ ».`,
    r`**Étape 1 — Remplacer $\cos\frac{\pi}{5}$.**
On a $4\cos\frac{\pi}{5}=4\times\frac{1+\sqrt5}{4}=1+\sqrt5$. Donc
$$4\cos\frac{\pi}{5}-1=1+\sqrt5-1=\sqrt5.$$

**Étape 2 — Élever au carré.**
On obtient $(\sqrt5)^2=5$. Le résultat est bien un entier, ce qui est cohérent avec l'équation $4c^2-2c-1=0$ vérifiée par $c$ : en multipliant par $4$, on retrouve $(4c-1)^2=5$.

**Étape 3 — Conclure.**
La valeur cherchée est $5$.

> **Conclusion.** On obtient $\boxed{5}$.`,
    r`**Étape 1 — Comparer les angles.**
Les angles $\frac{\pi}{5}$ et $\frac{\pi}{4}$ appartiennent à l'intervalle $[0\,;\,\pi]$ et $\frac{\pi}{5}<\frac{\pi}{4}$. La fonction cosinus est strictement décroissante sur $[0\,;\,\pi]$.

**Étape 2 — Comparer les images.**
Une fonction strictement décroissante renverse les inégalités : puisque $\frac{\pi}{5}<\frac{\pi}{4}$, on a $\cos\frac{\pi}{5}>\cos\frac{\pi}{4}$. On peut vérifier numériquement : $\frac{1+\sqrt5}{4}\approx0{,}809$ et $\frac{\sqrt2}{2}\approx0{,}707$.

**Étape 3 — Conclure.**
L'inégalité annoncée est vraie.

> **Conclusion.** La réponse est « vrai ».`,
    r`**Étape 1 — Exploiter la régularité du pentagone.**
Un pentagone régulier possède cinq côtés égaux et cinq sommets répartis régulièrement sur le cercle circonscrit. Les cinq angles au centre sont donc égaux et leur somme vaut un tour complet, soit $360^\circ$.

**Étape 2 — Calculer.**
Chaque angle au centre mesure
$$\frac{360^\circ}{5}=72^\circ.$$
C'est aussi l'angle $\frac{2\pi}{5}$ en radians.

**Étape 3 — Conclure.**
L'angle au centre mesure $72^\circ$.

> **Conclusion.** La mesure cherchée est $\boxed{72}$ degrés.`,
    r`**Étape 1 — Exprimer $\cos\frac{\pi}{5}$ à l'aide de $\varphi$.**
On a $\varphi=\frac{1+\sqrt5}{2}$. En divisant par $2$,
$$\frac{\varphi}{2}=\frac{1+\sqrt5}{4}=\cos\frac{\pi}{5}.$$

**Étape 2 — Écarter les autres propositions.**
Les égalités $\cos\frac{\pi}{5}=\varphi$ et $\cos\frac{\pi}{5}=2\varphi$ sont impossibles car un cosinus est compris entre $-1$ et $1$, alors que $\varphi\approx1{,}618$. La proposition D est fausse car $\frac{1}{\varphi}\approx0{,}618$ et non $0{,}809$. La proposition A est exacte.

**Étape 3 — Conclure.**
On a bien $\cos\frac{\pi}{5}=\frac{\varphi}{2}$.

> **Conclusion.** La bonne réponse est la proposition A : « $\cos\frac{\pi}{5}=\frac{\varphi}{2}$ ».`,
    r`**Étape 1 — Calculer la somme entre parenthèses.**
On remplace :
$$4\cos\frac{\pi}{5}+4\cos\frac{2\pi}{5}=4\times\frac{1+\sqrt5}{4}+4\times\frac{\sqrt5-1}{4}.$$
Donc la somme vaut $(1+\sqrt5)+(\sqrt5-1)=2\sqrt5$.

**Étape 2 — Élever au carré.**
On obtient
$$(2\sqrt5)^2=4\times5=20.$$
On peut aussi reconnaître $2\sqrt5=4(\cos\frac{\pi}{5}+\cos\frac{2\pi}{5})$.

**Étape 3 — Conclure.**
La valeur cherchée est $20$.

> **Conclusion.** On obtient $\boxed{20}$.`,
    r`**Étape 1 — Utiliser la formule de linéarisation.**
On sait que $\sin^2a=\frac{1-\cos(2a)}{2}$. En prenant $a=\frac{\pi}{5}$,
$$\sin^2\frac{\pi}{5}=\frac{1-\cos\frac{2\pi}{5}}{2}.$$

**Étape 2 — Remplacer $\cos\frac{2\pi}{5}$.**
On a $\cos\frac{2\pi}{5}=\frac{\sqrt5-1}{4}$. Donc
$$\sin^2\frac{\pi}{5}=\frac{1-\frac{\sqrt5-1}{4}}{2}=\frac{\frac{5-\sqrt5}{4}}{2}=\frac{5-\sqrt5}{8}.$$
C'est la proposition B.

**Étape 3 — Écarter les autres propositions.**
La proposition A donne le carré du cosinus de $\frac{\pi}{10}$, la proposition C oublie le $5$, et la proposition D oublie la division par $2$. La proposition B est exacte.

> **Conclusion.** La bonne réponse est la proposition B : « $\frac{5-\sqrt5}{8}$ ».`,
    r`**Étape 1 — Connaître les racines de l'équation.**
L'équation $4x^2+2x-1=0$ a pour discriminant $\Delta=2^2-4\times4\times(-1)=20$. Ses racines sont
$$x=\frac{-2\pm\sqrt{20}}{8}=\frac{-1\pm\sqrt5}{4}.$$

**Étape 2 — Comparer avec $\cos\frac{\pi}{5}$.**
On a $\cos\frac{\pi}{5}=\frac{1+\sqrt5}{4}$. Cette valeur n'est ni $\frac{-1+\sqrt5}{4}$ ni $\frac{-1-\sqrt5}{4}$. En fait, $\cos\frac{\pi}{5}$ est racine de $4x^2-2x-1=0$, et non de l'équation proposée.

**Étape 3 — Conclure.**
L'affirmation est fausse.

> **Conclusion.** La réponse est « faux ».`,
    r`**Étape 1 — Calculer les carrés.**
On a
$$\left(4\cos\frac{\pi}{5}\right)^2=(1+\sqrt5)^2=1+2\sqrt5+5=6+2\sqrt5,$$
et
$$\left(4\cos\frac{2\pi}{5}\right)^2=(\sqrt5-1)^2=5-2\sqrt5+1=6-2\sqrt5.$$

**Étape 2 — Additionner.**
En remarquant que $4\cos^2 a=(2\cos a)^2$ et en divisant les expressions précédentes par $4$ puis en multipliant par $4$, on obtient directement la somme des carrés des quantités $4\cos\frac{\pi}{5}$ et $4\cos\frac{2\pi}{5}$ divisée par $4$. Plus simplement :
$$4\cos^2\frac{\pi}{5}=\frac{6+2\sqrt5}{4},\qquad 4\cos^2\frac{2\pi}{5}=\frac{6-2\sqrt5}{4}.$$
La somme vaut $\frac{12}{4}=3$.

**Étape 3 — Conclure.**
La valeur cherchée est $3$.

> **Conclusion.** On obtient $\boxed{3}$.`,
    r`**Étape 1 — Vérifier les propositions A et B.**
La valeur $\cos\frac{2\pi}{5}=\frac{\sqrt5-1}{4}$ est la racine positive de $4c^2+2c-1=0$ : A est vraie. Comme $\frac{3\pi}{5}=\pi-\frac{2\pi}{5}$ et $\cos(\pi-u)=-\cos u$, on a $\cos\frac{3\pi}{5}=-\cos\frac{2\pi}{5}$ : B est vraie.

**Étape 2 — Vérifier la proposition C.**
On a $\cos\frac{3\pi}{10}=\sin\left(\frac{\pi}{2}-\frac{3\pi}{10}\right)=\sin\frac{\pi}{5}$. La proposition C est vraie.

**Étape 3 — Écarter la proposition D.**
On a $\frac{4\pi}{5}=\pi-\frac{\pi}{5}$, donc $\cos\frac{4\pi}{5}=-\cos\frac{\pi}{5}$. La proposition D, qui affirme l'égalité avec $+\cos\frac{\pi}{5}$, est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $\cos\frac{2\pi}{5}=\frac{\sqrt5-1}{4}$ », la proposition B : « $\cos\frac{3\pi}{5}=-\cos\frac{2\pi}{5}$ » et la proposition C : « $\sin\frac{\pi}{5}=\cos\frac{3\pi}{10}$ ».`,
    r`**Étape 1 — Utiliser la parité et la périodicité.**
Pour tous réels $a$ et $b$, $\cos a=\cos b$ équivaut à $a\equiv b\pmod{2\pi}$ ou $a\equiv-b\pmod{2\pi}$. Avec $a=2x$ et $b=3x$, on obtient deux familles :
$$2x\equiv3x\pmod{2\pi}\quad\text{ou}\quad 2x\equiv-3x\pmod{2\pi}.$$

**Étape 2 — Résoudre chaque famille.**
La première donne $x\equiv0\pmod{2\pi}$, donc $x=0$ dans $[0\,;\,\pi]$. La seconde donne $5x\equiv0\pmod{2\pi}$, soit $x=\frac{2k\pi}{5}$. Dans $[0\,;\,\pi]$, on obtient $k=0,1,2$, c'est-à-dire $x=0$, $x=\frac{2\pi}{5}$ et $x=\frac{4\pi}{5}$.

**Étape 3 — Réunir sans compter deux fois.**
La valeur $x=0$ apparaît dans les deux familles. Les solutions distinctes sont donc $0$, $\frac{2\pi}{5}$ et $\frac{4\pi}{5}$, soit $3$ solutions.

> **Conclusion.** L'équation possède $\boxed{3}$ solutions.`,
    r`**Étape 1 — Exprimer la diagonale et le côté avec le rayon $R$.**
Dans un pentagone régulier inscrit dans un cercle de rayon $R$, le côté sous-tend un angle au centre de $\frac{2\pi}{5}$ et la diagonale un angle de $\frac{4\pi}{5}$. Ainsi
$$s=2R\sin\frac{\pi}{5},\qquad d=2R\sin\frac{2\pi}{5}.$$

**Étape 2 — Calculer le rapport.**
En utilisant $\sin\frac{2\pi}{5}=2\sin\frac{\pi}{5}\cos\frac{\pi}{5}$,
$$\frac ds=\frac{2R\times2\sin\frac{\pi}{5}\cos\frac{\pi}{5}}{2R\sin\frac{\pi}{5}}=2\cos\frac{\pi}{5}.$$

**Étape 3 — Remplacer la valeur du cosinus.**
On obtient $\frac ds=2\times\frac{1+\sqrt5}{4}=\frac{1+\sqrt5}{2}$. C'est la proposition C.

> **Conclusion.** La bonne réponse est la proposition C : « $\frac{1+\sqrt5}{2}$ ».`,
    r`**Étape 1 — Relier le rapport aux angles.**
Comme dans le corrigé précédent, le côté vaut $s=2R\sin\frac{\pi}{5}$ et la diagonale vaut $d=2R\sin\frac{2\pi}{5}$.

**Étape 2 — Utiliser la formule de duplication.**
On a $\sin\frac{2\pi}{5}=2\sin\frac{\pi}{5}\cos\frac{\pi}{5}$. En simplifiant par $2R\sin\frac{\pi}{5}>0$,
$$\frac ds=\frac{4R\sin\frac{\pi}{5}\cos\frac{\pi}{5}}{2R\sin\frac{\pi}{5}}=2\cos\frac{\pi}{5}.$$

**Étape 3 — Conclure.**
Le rapport de la diagonale au côté est bien égal à $2\cos\frac{\pi}{5}$, qui vaut aussi $\frac{1+\sqrt5}{2}$.

> **Conclusion.** La réponse est « vrai ».`,
    r`**Étape 1 — Remplacer les cosinus.**
On a
$$\cos\frac{\pi}{5}+\cos\frac{2\pi}{5}=\frac{1+\sqrt5}{4}+\frac{\sqrt5-1}{4}=\frac{2\sqrt5}{4}=\frac{\sqrt5}{2}.$$

**Étape 2 — Élever au carré.**
On obtient
$$\left(\frac{\sqrt5}{2}\right)^2=\frac54=1{,}25.$$

**Étape 3 — Conclure.**
La valeur cherchée est $1{,}25$. On peut aussi vérifier que $\cos\frac{\pi}{5}+\cos\frac{2\pi}{5}=\frac{\sqrt5}{2}$ est bien positif, ce qui est cohérent avec le signe du carré obtenu.

> **Conclusion.** On obtient $\boxed{1{,}25}$.`,
    r`**Étape 1 — Vérifier les deux premières propositions.**
La somme des angles intérieurs d'un pentagone vaut $(5-2)\times180^\circ=540^\circ$. Chaque angle intérieur mesure donc $\frac{540^\circ}{5}=108^\circ$. A est vraie. Chaque angle au centre mesure $\frac{360^\circ}{5}=72^\circ$. B est vraie.

**Étape 2 — Vérifier la proposition C.**
Le rapport de la diagonale au côté vaut $\frac{\sin\frac{2\pi}{5}}{\sin\frac{\pi}{5}}=2\cos\frac{\pi}{5}=\frac{1+\sqrt5}{2}$. C est vraie.

**Étape 3 — Écarter la proposition D.**
Les diagonales d'un pentagone régulier ne se coupent pas en leur milieu : elles se partagent dans le rapport du nombre d'or. Par exemple, dans le triangle formé par trois sommets consécutifs, la diagonale est plus longue que le côté et ne peut pas être coupée en deux segments égaux par une autre diagonale. D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Chaque angle intérieur mesure $108^\circ$. », la proposition B : « Chaque angle au centre mesure $72^\circ$. » et la proposition C : « Le rapport de la diagonale au côté vaut $\frac{1+\sqrt5}{2}$. ».`,
    r`**Étape 1 — Résoudre la première famille.**
L'équation $\cos(5x)=\cos(2x)$ équivaut à $5x\equiv2x\pmod{2\pi}$ ou $5x\equiv-2x\pmod{2\pi}$. La première donne $3x\equiv0\pmod{2\pi}$, soit $x=\frac{2k\pi}{3}$. Dans $[0\,;\,2\pi[$, on obtient $k=0,1,2$, donc $3$ solutions : $0$, $\frac{2\pi}{3}$ et $\frac{4\pi}{3}$.

**Étape 2 — Résoudre la seconde famille.**
La seconde donne $7x\equiv0\pmod{2\pi}$, soit $x=\frac{2k\pi}{7}$. Dans $[0\,;\,2\pi[$, on obtient $k=0,1,\dots,6$, donc $7$ solutions.

**Étape 3 — Retrancher les solutions communes.**
Une solution commune vérifie $\frac{2k\pi}{3}=\frac{2m\pi}{7}$, donc $7k=3m$. Comme $3$ et $7$ sont premiers entre eux, $k=3t$ et la solution vaut $x=2t\pi$. Dans $[0\,;\,2\pi[$, seule $x=0$ convient. Le nombre total de solutions distinctes est donc $3+7-1=9$.

> **Conclusion.** L'équation possède $\boxed{9}$ solutions.`,
    r`**Étape 1 — Utiliser les valeurs exactes.**
On a $\cos\frac{\pi}{5}=\frac{1+\sqrt5}{4}$ et $\cos\frac{2\pi}{5}=\frac{\sqrt5-1}{4}$. Leur produit vaut
$$\frac{(1+\sqrt5)(\sqrt5-1)}{16}.$$

**Étape 2 — Développer le numérateur.**
On reconnaît $(1+\sqrt5)(\sqrt5-1)=(\sqrt5)^2-1^2=5-1=4$. Donc
$$\cos\frac{\pi}{5}\cos\frac{2\pi}{5}=\frac4{16}=\frac14.$$
C'est la proposition D.

**Étape 3 — Écarter les autres propositions.**
La proposition A donne $\frac{\sqrt5}{4}\approx0{,}559$, la proposition B donne $0{,}5$ et la proposition C donne $0{,}125$, alors que le produit vaut exactement $0{,}25$. La proposition D est exacte.

> **Conclusion.** La bonne réponse est la proposition D : « $\frac14$ ».`,
    r`**Étape 1 — Résoudre l'équation trigonométrique.**
On a $\cos(5\theta)=-1$ si et seulement si $5\theta\equiv\pi\pmod{2\pi}$, c'est-à-dire $5\theta=\pi+2k\pi$, soit $\theta=\frac{(2k+1)\pi}{5}$ avec $k\in\mathbb{Z}$.

**Étape 2 — Restreindre à $[0\,;\,\pi]$.**
On cherche $0\le\frac{(2k+1)\pi}{5}\le\pi$, c'est-à-dire $0\le2k+1\le5$. Les entiers impairs correspondants sont $1$, $3$ et $5$, ce qui donne $k=0$, $k=1$ et $k=2$. Ainsi $\theta=\frac{\pi}{5}$, $\theta=\frac{3\pi}{5}$ et $\theta=\pi$.

**Étape 3 — Conclure.**
Il y a trois solutions et non une seule : l'affirmation est fausse.

> **Conclusion.** La réponse est « faux ».`,
    r`**Étape 1 — Exprimer le côté et la diagonale.**
Pour un pentagone régulier inscrit dans un cercle de rayon $1$, le côté vaut $s=2\sin\frac{\pi}{5}$ et la diagonale vaut $d=2\sin\frac{2\pi}{5}$. Leur produit est
$$sd=4\sin\frac{\pi}{5}\sin\frac{2\pi}{5}.$$

**Étape 2 — Transformer le produit.**
On utilise $2\sin a\sin b=\cos(a-b)-\cos(a+b)$ avec $a=\frac{2\pi}{5}$ et $b=\frac{\pi}{5}$ :
$$2\sin\frac{\pi}{5}\sin\frac{2\pi}{5}=\cos\frac{\pi}{5}-\cos\frac{3\pi}{5}.$$
Comme $\cos\frac{3\pi}{5}=-\cos\frac{2\pi}{5}$, cela vaut $\cos\frac{\pi}{5}+\cos\frac{2\pi}{5}=\frac{\sqrt5}{2}$. Donc $sd=2\times\frac{\sqrt5}{2}=\sqrt5$.

**Étape 3 — Élever au carré.**
On obtient $(sd)^2=(\sqrt5)^2=5$.

> **Conclusion.** Le carré cherché est $\boxed{5}$.`,
    r`**Étape 1 — Vérifier les propositions A et B.**
Les valeurs $\cos\frac{\pi}{5}=\frac{1+\sqrt5}{4}$ et $\cos\frac{2\pi}{5}=\frac{\sqrt5-1}{4}$ sont les solutions respectivement positives de $4c^2-2c-1=0$ et de $4c^2+2c-1=0$. A et B sont vraies.

**Étape 2 — Vérifier la proposition C.**
Comme $c=\cos\frac{\pi}{5}$ vérifie $4c^2-2c-1=0$, la proposition C est vraie.

**Étape 3 — Écarter la proposition D.**
On a $\sin^2\frac{\pi}{5}=\frac{5-\sqrt5}{8}=\frac{10-2\sqrt5}{16}$. Comme $\sin\frac{\pi}{5}>0$, on obtient $\sin\frac{\pi}{5}=\frac{\sqrt{10-2\sqrt5}}{4}$ et non $\frac{\sqrt{10+2\sqrt5}}{4}$, qui est la valeur de $\sin\frac{2\pi}{5}$. D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $\cos\frac{\pi}{5}=\frac{1+\sqrt5}{4}$ », la proposition B : « $\cos\frac{2\pi}{5}=\frac{\sqrt5-1}{4}$ » et la proposition C : « $4\cos^2\frac{\pi}{5}-2\cos\frac{\pi}{5}-1=0$ ».`,
  ],
  "1re-trigonometrie-p9-s4": [
    r`**Étape 1 — Appliquer la duplication du cosinus.**
On a $\cos\frac{\pi}{6}=\cos\left(2\times\frac{\pi}{12}\right)=2\cos^2\frac{\pi}{12}-1$. Comme $\cos\frac{\pi}{6}=\frac{\sqrt3}{2}$,
$$2\cos^2\frac{\pi}{12}-1=\frac{\sqrt3}{2},\qquad\text{donc}\qquad \cos^2\frac{\pi}{12}=\frac{2+\sqrt3}{4}.$$

**Étape 2 — Reconnaître un carré parfait.**
On écrit $\frac{2+\sqrt3}{4}=\frac{8+4\sqrt3}{16}=\frac{(\sqrt6+\sqrt2)^2}{16}$, car $(\sqrt6+\sqrt2)^2=6+2+2\sqrt{12}=8+4\sqrt3$. Comme $\cos\frac{\pi}{12}>0$, on obtient $\cos\frac{\pi}{12}=\frac{\sqrt6+\sqrt2}{4}$. C'est la proposition B.

> **Conclusion.** La bonne réponse est la proposition B : « $\frac{\sqrt6+\sqrt2}{4}$ ».`,
    r`**Étape 1 — Énoncer l'identité de Pythagore trigonométrique.**
Pour tout réel $x$, le point $(\cos x,\sin x)$ appartient au cercle trigonométrique de rayon $1$, donc
$$\cos^2x+\sin^2x=1.$$

**Étape 2 — Appliquer en $x=\frac{\pi}{12}$.**
En remplaçant $x$ par $\frac{\pi}{12}$, on obtient directement $\cos^2\frac{\pi}{12}+\sin^2\frac{\pi}{12}=1$.

**Étape 3 — Conclure.**
La somme des carrés vaut $1$.

> **Conclusion.** On obtient $\boxed{1}$.`,
    r`**Étape 1 — Développer $\cos(2x)$ par la formule d'addition.**
On écrit $\cos(2x)=\cos(x+x)=\cos x\cos x-\sin x\sin x=\cos^2x-\sin^2x$.

**Étape 2 — Vérifier le domaine.**
Cette identité repose uniquement sur la formule d'addition $\cos(a+b)=\cos a\cos b-\sin a\sin b$, valable pour tous réels $a$ et $b$. Elle est donc vraie pour tout réel $x$, sans condition.

**Étape 3 — Conclure.**
L'égalité $\cos^2x-\sin^2x=\cos(2x)$ est vraie.

> **Conclusion.** La réponse est « vrai ».`,
    r`**Étape 1 — Utiliser la formule de duplication.**
Pour tout réel $a$, $\cos(2a)=2\cos^2a-1$. Avec $a=\frac{\pi}{12}$, on obtient
$$2\cos^2\frac{\pi}{12}-1=\cos\frac{\pi}{6}=\frac{\sqrt3}{2}.$$

**Étape 2 — Élever au carré.**
On obtient
$$\left(2\cos^2\frac{\pi}{12}-1\right)^2=\left(\frac{\sqrt3}{2}\right)^2=\frac34=0{,}75.$$

**Étape 3 — Conclure.**
La valeur cherchée est $0{,}75$.

> **Conclusion.** On obtient $\boxed{0{,}75}$.`,
    r`**Étape 1 — Isoler $\cos^2a$.**
On part de $\cos(2a)=2\cos^2a-1$. En ajoutant $1$ de chaque côté, $2\cos^2a=1+\cos(2a)$. En divisant par $2$,
$$\cos^2a=\frac{1+\cos(2a)}{2}.$$
C'est la proposition D.

**Étape 2 — Écarter les autres propositions.**
La proposition A est fausse car on ajoute et non on soustrait. La proposition B donne la formule de $\sin^2a$. La proposition C donne l'opposé de la bonne expression. La proposition D est exacte.

**Étape 3 — Conclure.**
On a bien $\cos^2a=\frac{1+\cos(2a)}{2}$.

> **Conclusion.** La bonne réponse est la proposition D : « $\cos^2a=\frac{1+\cos(2a)}{2}$ ».`,
    r`**Étape 1 — Développer le carré.**
On a
$$\left(\cos\frac{\pi}{12}+\sin\frac{\pi}{12}\right)^2=\cos^2\frac{\pi}{12}+\sin^2\frac{\pi}{12}+2\sin\frac{\pi}{12}\cos\frac{\pi}{12}.$$

**Étape 2 — Simplifier les deux termes.**
Le premier groupe vaut $1$ par l'identité de Pythagore trigonométrique. Le produit double vaut $\sin\left(2\times\frac{\pi}{12}\right)=\sin\frac{\pi}{6}=\frac12$. Donc le carré vaut
$$1+\frac12=\frac32=1{,}5.$$

**Étape 3 — Conclure.**
La valeur cherchée est $1{,}5$.

> **Conclusion.** On obtient $\boxed{1{,}5}$.`,
    r`**Étape 1 — Utiliser la complémentarité.**
On a $\sin\frac{\pi}{12}=\cos\left(\frac{\pi}{2}-\frac{\pi}{12}\right)=\cos\frac{5\pi}{12}$. On peut aussi utiliser $\sin x=\sqrt{1-\cos^2x}$ pour $x\in[0\,;\,\frac{\pi}{2}]$. Avec $\cos^2\frac{\pi}{12}=\frac{2+\sqrt3}{4}$,
$$\sin^2\frac{\pi}{12}=1-\frac{2+\sqrt3}{4}=\frac{2-\sqrt3}{4}.$$

**Étape 2 — Reconnaître le carré parfait.**
On a $\frac{2-\sqrt3}{4}=\frac{8-4\sqrt3}{16}=\frac{(\sqrt6-\sqrt2)^2}{16}$. Comme $\sin\frac{\pi}{12}>0$, on obtient $\sin\frac{\pi}{12}=\frac{\sqrt6-\sqrt2}{4}$. C'est la proposition A.

**Étape 3 — Écarter les autres propositions.**
La proposition B donne $\cos\frac{\pi}{12}$, la proposition C est négative, et la proposition D divise par $8$ au lieu de $4$. La proposition A est exacte.

> **Conclusion.** La bonne réponse est la proposition A : « $\frac{\sqrt6-\sqrt2}{4}$ ».`,
    r`**Étape 1 — Calculer une valeur approchée.**
On a $\sqrt6\approx2{,}449$ et $\sqrt2\approx1{,}414$, donc $\frac{\sqrt6+\sqrt2}{4}\approx\frac{3{,}864}{4}\approx0{,}966$. Or $\cos\frac{\pi}{12}=\cos15^\circ\approx0{,}966$.

**Étape 2 — Comparer avec la valeur proposée.**
La valeur $\frac{\sqrt3+1}{4}\approx\frac{2{,}732}{4}\approx0{,}683$ est très différente. De plus, $\frac{\sqrt3+1}{4}$ ne contient pas de racines carrées de $2$ ou de $6$, contrairement à la valeur exacte issue de la duplication.

**Étape 3 — Conclure.**
L'égalité proposée est fausse.

> **Conclusion.** La réponse est « faux ».`,
    r`**Étape 1 — Calculer l'inverse de la tangente.**
On a $\tan\frac{\pi}{12}=2-\sqrt3$. Son inverse est
$$\frac{1}{2-\sqrt3}=\frac{2+\sqrt3}{(2-\sqrt3)(2+\sqrt3)}=\frac{2+\sqrt3}{4-3}=2+\sqrt3.$$

**Étape 2 — Additionner.**
On obtient
$$\tan\frac{\pi}{12}+\frac{1}{\tan\frac{\pi}{12}}=(2-\sqrt3)+(2+\sqrt3)=4.$$
On vérifie aussi que $\tan\frac{\pi}{12}=\frac{\sin\frac{\pi}{12}}{\cos\frac{\pi}{12}}=\frac{\sqrt6-\sqrt2}{\sqrt6+\sqrt2}=2-\sqrt3$.

**Étape 3 — Conclure.**
La valeur cherchée est $4$.

> **Conclusion.** On obtient $\boxed{4}$.`,
    r`**Étape 1 — Vérifier la proposition A.**
L'identité $\cos^2x+\sin^2x=1$ est l'identité de Pythagore trigonométrique, vraie pour tout réel $x$. A est vraie.

**Étape 2 — Vérifier les propositions B et C.**
La duplication donne $\cos^2\frac{\pi}{12}=\frac{2+\sqrt3}{4}=\frac{(\sqrt6+\sqrt2)^2}{16}$, donc $\cos\frac{\pi}{12}=\frac{\sqrt6+\sqrt2}{4}$ : B est vraie. L'identité de Pythagore donne $\sin^2\frac{\pi}{12}=\frac{2-\sqrt3}{4}=\frac{(\sqrt6-\sqrt2)^2}{16}$, donc $\sin\frac{\pi}{12}=\frac{\sqrt6-\sqrt2}{4}$ : C est vraie.

**Étape 3 — Écarter la proposition D.**
La proposition D attribue à $\cos\frac{\pi}{12}$ la valeur du sinus. Comme $\frac{\pi}{12}<\frac{\pi}{4}$, on a $\cos\frac{\pi}{12}>\sin\frac{\pi}{12}$, donc $\cos\frac{\pi}{12}$ doit être la valeur avec le signe plus. D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Pour tout réel $x$, $\cos^2x+\sin^2x=1$. », la proposition B : « $\cos\frac{\pi}{12}=\frac{\sqrt6+\sqrt2}{4}$ » et la proposition C : « $\sin\frac{\pi}{12}=\frac{\sqrt6-\sqrt2}{4}$ ».`,
    r`**Étape 1 — Utiliser la formule de duplication.**
On sait que $\sin(2a)=2\sin a\cos a$. Avec $a=\frac{\pi}{12}$,
$$\sin\frac{\pi}{12}\cos\frac{\pi}{12}=\frac12\sin\frac{\pi}{6}.$$

**Étape 2 — Calculer.**
Comme $\sin\frac{\pi}{6}=\frac12$, on obtient
$$\sin\frac{\pi}{12}\cos\frac{\pi}{12}=\frac12\times\frac12=\frac14=0{,}25.$$

**Étape 3 — Conclure.**
La valeur cherchée est $0{,}25$.

> **Conclusion.** On obtient $\boxed{0{,}25}$.`,
    r`**Étape 1 — Transformer le second cosinus.**
On a $\frac{5\pi}{12}=\frac{\pi}{2}-\frac{\pi}{12}$, donc $\cos\frac{5\pi}{12}=\sin\frac{\pi}{12}$. Le produit devient
$$\cos\frac{\pi}{12}\cos\frac{5\pi}{12}=\sin\frac{\pi}{12}\cos\frac{\pi}{12}.$$

**Étape 2 — Utiliser la duplication.**
Comme $\sin\frac{\pi}{12}\cos\frac{\pi}{12}=\frac12\sin\frac{\pi}{6}$ et $\sin\frac{\pi}{6}=\frac12$, le produit vaut $\frac14$. C'est la proposition B.

**Étape 3 — Écarter les autres propositions.**
La proposition A donne $\frac12$, la proposition C donne $\frac{\sqrt3}{4}$, et la proposition D suppose à tort que les deux cosinus sont égaux. La proposition B est exacte.

> **Conclusion.** La bonne réponse est la proposition B : « $\frac14$ ».`,
    r`**Étape 1 — Développer le carré.**
Pour tout réel $x$,
$$(\cos x+\sin x)^2=\cos^2x+\sin^2x+2\sin x\cos x.$$

**Étape 2 — Reconnaître les identités.**
Le premier groupe vaut $1$ par l'identité de Pythagore trigonométrique, et $2\sin x\cos x=\sin(2x)$ par la formule de duplication. Donc
$$(\cos x+\sin x)^2=1+\sin(2x).$$

**Étape 3 — Conclure.**
L'égalité est vraie pour tout réel $x$.

> **Conclusion.** La réponse est « vrai ».`,
    r`**Étape 1 — Factoriser la différence de puissances quatrièmes.**
On utilise $a^4-b^4=(a^2-b^2)(a^2+b^2)$ avec $a=\cos\frac{\pi}{12}$ et $b=\sin\frac{\pi}{12}$ :
$$\cos^4\frac{\pi}{12}-\sin^4\frac{\pi}{12}=\left(\cos^2\frac{\pi}{12}-\sin^2\frac{\pi}{12}\right)\left(\cos^2\frac{\pi}{12}+\sin^2\frac{\pi}{12}\right).$$

**Étape 2 — Simplifier les deux facteurs.**
Le second facteur vaut $1$ par l'identité de Pythagore trigonométrique. Le premier vaut $\cos\left(2\times\frac{\pi}{12}\right)=\cos\frac{\pi}{6}=\frac{\sqrt3}{2}$. La différence vaut donc $\frac{\sqrt3}{2}$.

**Étape 3 — Élever au carré.**
On obtient $\left(\frac{\sqrt3}{2}\right)^2=\frac34=0{,}75$.

> **Conclusion.** On obtient $\boxed{0{,}75}$.`,
    r`**Étape 1 — Vérifier les propositions A et C.**
Les valeurs exactes donnent $\sin\frac{\pi}{12}=\frac{\sqrt6-\sqrt2}{4}$ : A est vraie. De plus $\frac{\pi}{6}$ est un angle remarquable et $\cos\frac{\pi}{6}=\frac{\sqrt3}{2}$ : C est vraie.

**Étape 2 — Vérifier la proposition B.**
On a $\cos\frac{5\pi}{12}=\sin\frac{\pi}{12}$, donc le produit vaut $\sin\frac{\pi}{12}\cos\frac{\pi}{12}=\frac12\sin\frac{\pi}{6}=\frac14$. B est vraie.

**Étape 3 — Écarter la proposition D.**
On a $\tan\frac{\pi}{12}=2-\sqrt3$. La valeur $2+\sqrt3$ est celle de $\tan\frac{5\pi}{12}=\frac{1}{\tan\frac{\pi}{12}}$, pas celle de $\tan\frac{\pi}{12}$. D est fausse, car $\tan15^\circ\approx0{,}268$ alors que $2+\sqrt3\approx3{,}732$.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $\sin\frac{\pi}{12}=\frac{\sqrt6-\sqrt2}{4}$ », la proposition B : « $\cos\frac{\pi}{12}\cos\frac{5\pi}{12}=\frac14$ » et la proposition C : « $\cos\frac{\pi}{6}=\frac{\sqrt3}{2}$ ».`,
    r`**Étape 1 — Exprimer $\cos(2x)$ en fonction de $\sin x$.**
On utilise $\cos(2x)=1-2\sin^2x$. L'équation devient
$$1-2\sin^2x=\sin x.$$

**Étape 2 — Résoudre l'équation du second degré.**
En posant $s=\sin x$, on obtient $2s^2+s-1=0$. Le discriminant vaut $\Delta=1+8=9$, donc $s=\frac{-1\pm3}{4}$, soit $s=\frac12$ ou $s=-1$.

**Étape 3 — Compter les solutions dans $[0\,;\,2\pi[$.**
L'équation $\sin x=\frac12$ possède deux solutions dans $[0\,;\,2\pi[$ : $x=\frac{\pi}{6}$ et $x=\frac{5\pi}{6}$. L'équation $\sin x=-1$ possède une solution : $x=\frac{3\pi}{2}$. Au total, il y a $2+1=3$ solutions.

> **Conclusion.** L'équation possède $\boxed{3}$ solutions.`,
    r`**Étape 1 — Élever au carré.**
On cherche un réel positif $u=\sqrt{2+\sqrt3}$ tel que $u^2=2+\sqrt3$. Or
$$\left(\frac{\sqrt6+\sqrt2}{2}\right)^2=\frac{6+2+2\sqrt{12}}{4}=\frac{8+4\sqrt3}{4}=2+\sqrt3.$$

**Étape 2 — Choisir la bonne expression.**
Comme $\frac{\sqrt6+\sqrt2}{2}>0$, on en déduit
$$\sqrt{2+\sqrt3}=\frac{\sqrt6+\sqrt2}{2}.$$
C'est la proposition C.

**Étape 3 — Écarter les autres propositions.**
La proposition A élève au carré en donnant $2-\sqrt3$, la proposition B est trop grande (son carré vaut $8+4\sqrt3$), et la proposition D divise deux fois par $2$. La proposition C est exacte.

> **Conclusion.** La bonne réponse est la proposition C : « $\frac{\sqrt6+\sqrt2}{2}$ ».`,
    r`**Étape 1 — Chercher un contre-exemple.**
Prenons $x=\pi$. Alors $\cos x=-1$, donc $\cos^2x=1$ et $\sqrt{\cos^2x}=1$. Or $\cos x=-1$. L'égalité $1=-1$ est fausse.

**Étape 2 — Interpréter.**
Pour tout réel $x$, $\sqrt{\cos^2x}=|\cos x|$, et non $\cos x$. La racine carrée est toujours positive ou nulle, tandis que $\cos x$ peut être négatif sur les intervalles $]\frac{\pi}{2}+2k\pi\,;\,\frac{3\pi}{2}+2k\pi[$.

**Étape 3 — Conclure.**
L'affirmation est fausse.

> **Conclusion.** La réponse est « faux ».`,
    r`**Étape 1 — Exprimer $\cos(2x)$ en fonction de $\sin x$.**
On a $\cos(2x)=1-2\sin^2x$. L'équation $\cos(2x)=\sin^2x$ devient
$$1-2\sin^2x=\sin^2x,\qquad\text{soit}\qquad 3\sin^2x=1.$$

**Étape 2 — Résoudre en $\sin x$.**
On obtient $\sin^2x=\frac13$, donc $\sin x=\frac{1}{\sqrt3}$ ou $\sin x=-\frac{1}{\sqrt3}$. Les deux valeurs appartiennent à $]-1\,;\,1[$.

**Étape 3 — Compter les solutions.**
Pour chacune de ces deux valeurs, l'équation $\sin x=a$ possède exactement deux solutions dans $[0\,;\,2\pi[$ : une dans $[0\,;\,\frac{\pi}{2}]$ et une dans $[\frac{\pi}{2}\,;\,\pi]$ pour $a>0$, et deux symétriques pour $a<0$. Il y a donc $2+2=4$ solutions.

> **Conclusion.** L'équation possède $\boxed{4}$ solutions.`,
    r`**Étape 1 — Vérifier les propositions A et B.**
L'identité $\cos^2x+\sin^2x=1$ est vraie pour tout réel $x$. La formule de duplication $\cos(2x)=1-2\sin^2x$ l'est aussi. A et B sont vraies.

**Étape 2 — Vérifier la proposition C.**
En développant, $(\cos x-\sin x)^2=\cos^2x+\sin^2x-2\sin x\cos x=1-\sin(2x)$. C est vraie.

**Étape 3 — Écarter la proposition D.**
On a $1-\sin^2x=\cos^2x$, donc $\sqrt{1-\sin^2x}=\sqrt{\cos^2x}=|\cos x|$ et non $\cos x$. Par exemple en $x=\pi$, le membre de gauche vaut $1$ et $\cos x$ vaut $-1$. D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $\cos^2x+\sin^2x=1$ », la proposition B : « $\cos(2x)=1-2\sin^2x$ » et la proposition C : « $(\cos x-\sin x)^2=1-\sin(2x)$ ».`,
  ],
  "1re-trigonometrie-p9-s5": [
    r`**Étape 1 — Appliquer la définition.**
Pour tout réel $\theta$, $e^{i\theta}=\cos\theta+i\sin\theta$. En prenant $\theta=\frac{\pi}{3}$, on obtient
$$e^{i\pi/3}=\cos\frac{\pi}{3}+i\sin\frac{\pi}{3}=\frac12+i\frac{\sqrt3}{2}.$$

**Étape 2 — Écarter les autres propositions.**
La proposition A échange le cosinus et le sinus. La proposition C donne le conjugué. La proposition D place l'angle dans le deuxième quadrant, ce qui est faux car $\frac{\pi}{3}\in]0\,;\,\frac{\pi}{2}[$. La proposition B est exacte.

> **Conclusion.** La bonne réponse est la proposition B : « $\frac12+i\frac{\sqrt3}{2}$ ».`,
    r`**Étape 1 — Écrire le nombre complexe sous forme algébrique.**
On a $e^{i\pi/2}=\cos\frac{\pi}{2}+i\sin\frac{\pi}{2}$. Comme $\cos\frac{\pi}{2}=0$ et $\sin\frac{\pi}{2}=1$, on obtient $e^{i\pi/2}=i$.

**Étape 2 — Lire la partie réelle.**
L'écriture algébrique est $0+1\times i$, donc la partie réelle vaut $0$ et la partie imaginaire vaut $1$.

**Étape 3 — Conclure.**
La partie réelle cherchée est $0$.

> **Conclusion.** On obtient $\boxed{0}$.`,
    r`**Étape 1 — Calculer le module.**
Pour $\theta$ réel, $e^{i\theta}=\cos\theta+i\sin\theta$. Son module au carré vaut
$$\lvert e^{i\theta}\rvert^2=\cos^2\theta+\sin^2\theta=1.$$
Comme un module est positif ou nul, on en déduit $\lvert e^{i\theta}\rvert=1$.

**Étape 2 — Interpréter géométriquement.**
Le point d'affixe $e^{i\theta}$ appartient donc au cercle de centre $O$ et de rayon $1$ : c'est le cercle trigonométrique. Tous les nombres $e^{i\theta}$ sont sur ce cercle.

**Étape 3 — Conclure.**
L'égalité $\lvert e^{i\theta}\rvert=1$ est vraie pour tout réel $\theta$.

> **Conclusion.** La réponse est « vrai ».`,
    r`**Étape 1 — Calculer $e^{i\pi}$.**
On a $e^{i\pi}=\cos\pi+i\sin\pi=-1+0\times i=-1$.

**Étape 2 — Ajouter $1$.**
On obtient $e^{i\pi}+1=-1+1=0$. C'est l'identité d'Euler sous la forme $e^{i\pi}+1=0$, qui relie les nombres $0$, $1$, $\pi$, $e$ et $i$. On peut aussi retenir que $e^{i\pi}$ est de module $1$ et d'argument $\pi$, ce qui correspond au point $(-1\,;\,0)$ du cercle trigonométrique.

**Étape 3 — Conclure.**
La valeur cherchée est $0$.

> **Conclusion.** On obtient $\boxed{0}$.`,
    r`**Étape 1 — Retrouver la formule de Moivre.**
On a $e^{i\theta}=\cos\theta+i\sin\theta$. En élevant à la puissance $n$ et en utilisant $e^{i\theta}\times e^{i\theta}=e^{i2\theta}$, on obtient
$$(\cos\theta+i\sin\theta)^n=(e^{i\theta})^n=e^{in\theta}=\cos(n\theta)+i\sin(n\theta).$$
C'est la proposition C.

**Étape 2 — Écarter les autres propositions.**
La proposition A met un signe moins devant la partie imaginaire, la proposition B élève $\theta$ à la puissance $n$ au lieu de multiplier l'angle par $n$, et la proposition D fait apparaître un facteur $n$ devant le module, ce qui est faux puisque le module de $e^{i\theta}$ vaut $1$.

**Étape 3 — Conclure.**
La formule correcte est la proposition C.

> **Conclusion.** La bonne réponse est la proposition C : « $(\cos\theta+i\sin\theta)^n=\cos(n\theta)+i\sin(n\theta)$ ».`,
    r`**Étape 1 — Écrire la forme algébrique.**
On a $e^{i\pi/6}=\cos\frac{\pi}{6}+i\sin\frac{\pi}{6}$. Donc la partie imaginaire est $\sin\frac{\pi}{6}$.

**Étape 2 — Calculer.**
On sait que $\sin\frac{\pi}{6}=\frac12$. La partie imaginaire vaut donc $\frac12=0{,}5$. La partie réelle vaut $\frac{\sqrt3}{2}$. On peut vérifier que $e^{i\pi/6}=\frac{\sqrt3}{2}+\frac{i}{2}$, ce qui est cohérent avec $\cos^2\frac{\pi}{6}+\sin^2\frac{\pi}{6}=1$.

**Étape 3 — Conclure.**
La partie imaginaire cherchée est $0{,}5$.

> **Conclusion.** On obtient $\boxed{0{,}5}$.`,
    r`**Étape 1 — Additionner les arguments.**
La formule $e^{ia}e^{ib}=e^{i(a+b)}$ donne
$$e^{i\pi/4}\times e^{i\pi/4}=e^{i(\pi/4+\pi/4)}=e^{i\pi/2}.$$

**Étape 2 — Calculer $e^{i\pi/2}$.**
On a $e^{i\pi/2}=\cos\frac{\pi}{2}+i\sin\frac{\pi}{2}=0+i\times1=i$. C'est la proposition A.

**Étape 3 — Écarter les autres propositions.**
La proposition B donne $-i$, la proposition C donne $1$. La proposition D affirme que $\frac{\pi}{2}$ correspondrait à un angle plat, ce qui est faux puisque l'angle plat vaut $\pi$. La proposition A est exacte.

> **Conclusion.** La bonne réponse est la proposition A : « $i$ ».`,
    r`**Étape 1 — Rappeler la formule d'addition des exponentielles.**
Pour tous réels $a$ et $b$, on a $e^{ia}e^{ib}=e^{i(a+b)}$. Le membre de droite de l'énoncé est une somme $e^{ia}+e^{ib}$ et non un produit.

**Étape 2 — Donner un contre-exemple.**
Prenons $a=b=0$. Le membre de gauche vaut $e^{i0}=1$, tandis que le membre de droite vaut $e^{i0}+e^{i0}=1+1=2$. L'égalité $1=2$ est fausse.

**Étape 3 — Conclure.**
L'affirmation est fausse : les exponentielles transforment les sommes d'angles en produits et non en sommes.

> **Conclusion.** La réponse est « faux ».`,
    r`**Étape 1 — Utiliser la puissance d'une exponentielle.**
Pour tout réel $\theta$ et tout entier $n$, $(e^{i\theta})^n=e^{in\theta}$. Ici $\theta=\frac{\pi}{6}$ et $n=6$, donc
$$\left(e^{i\pi/6}\right)^6=e^{i\pi}.$$

**Étape 2 — Calculer.**
On sait que $e^{i\pi}=\cos\pi+i\sin\pi=-1$. On peut aussi écrire $e^{i\pi/6}=\cos\frac{\pi}{6}+i\sin\frac{\pi}{6}$ et appliquer la formule de Moivre avec $n=6$.

**Étape 3 — Conclure.**
La valeur cherchée est $-1$.

> **Conclusion.** On obtient $\boxed{-1}$.`,
    r`**Étape 1 — Vérifier les trois premières propositions.**
On a $e^{i\pi/2}=\cos\frac{\pi}{2}+i\sin\frac{\pi}{2}=i$ : A est vraie. De même $e^{i\pi}=\cos\pi+i\sin\pi=-1$ : B est vraie. Enfin $e^{i2\pi}=\cos(2\pi)+i\sin(2\pi)=1$ : C est vraie.

**Étape 2 — Écarter la proposition D.**
Pour $\theta=\frac{\pi}{3}$, on a $e^{i\pi/3}=\cos\frac{\pi}{3}+i\sin\frac{\pi}{3}=\frac12+i\frac{\sqrt3}{2}$. La valeur $-\frac12+i\frac{\sqrt3}{2}$ correspond à $e^{i2\pi/3}$, pas à $e^{i\pi/3}$. D est fausse.

**Étape 3 — Conclure.**
Seules les propositions A, B et C sont vraies.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $e^{i\pi/2}=i$ », la proposition B : « $e^{i\pi}=-1$ » et la proposition C : « $e^{i2\pi}=1$ ».`,
    r`**Étape 1 — Utiliser la formule de Moivre.**
On a $\cos\frac{\pi}{12}+i\sin\frac{\pi}{12}=e^{i\pi/12}$. En élevant à la puissance $4$,
$$\left(\cos\frac{\pi}{12}+i\sin\frac{\pi}{12}\right)^4=e^{i4\pi/12}=e^{i\pi/3}.$$

**Étape 2 — Calculer la partie réelle.**
On a $e^{i\pi/3}=\cos\frac{\pi}{3}+i\sin\frac{\pi}{3}=\frac12+i\frac{\sqrt3}{2}$. Sa partie réelle vaut donc $\frac12=0{,}5$.

**Étape 3 — Conclure.**
La partie réelle cherchée est $0{,}5$.

> **Conclusion.** On obtient $\boxed{0{,}5}$.`,
    r`**Étape 1 — Développer par la formule de Moivre.**
On a $(\cos\theta+i\sin\theta)^3=\cos(3\theta)+i\sin(3\theta)$. En développant le cube,
$$(\cos\theta+i\sin\theta)^3=\cos^3\theta+3i\cos^2\theta\sin\theta-3\cos\theta\sin^2\theta-i\sin^3\theta.$$

**Étape 2 — Identifier les parties réelles.**
La partie réelle vaut $\cos^3\theta-3\cos\theta\sin^2\theta$. En remplaçant $\sin^2\theta$ par $1-\cos^2\theta$,
$$\cos(3\theta)=\cos^3\theta-3\cos\theta+3\cos^3\theta=4\cos^3\theta-3\cos\theta.$$
C'est la proposition D.

**Étape 3 — Écarter les autres propositions.**
La proposition A donne l'opposé, la proposition B ajoute $3\cos\theta$ au lieu de le retrancher, et la proposition C est une expression incomplète. La proposition D est exacte.

> **Conclusion.** La bonne réponse est la proposition D : « $4\cos^3\theta-3\cos\theta$ ».`,
    r`**Étape 1 — Utiliser la règle des puissances.**
Pour tout réel $\theta$, on a $e^{i\theta}\times e^{i\theta}=e^{i(\theta+\theta)}=e^{i2\theta}$. Le membre de droite est donc $e^{i2\theta}$.

**Étape 2 — Interpréter.**
Cette égalité traduit la compatibilité entre l'exponentielle complexe et les puissances : $e^{in\theta}=(e^{i\theta})^n$ pour tout entier $n$. Elle est à la base de la formule de Moivre.

**Étape 3 — Conclure.**
L'égalité $e^{i2\theta}=(e^{i\theta})^2$ est vraie pour tout réel $\theta$.

> **Conclusion.** La réponse est « vrai ».`,
    r`**Étape 1 — Reconnaître une somme géométrique.**
Posons $\omega=e^{i\pi/3}$. La somme étudiée est
$$S=\sum_{k=0}^{5}\omega^k=1+\omega+\omega^2+\omega^3+\omega^4+\omega^5.$$
Comme $\omega\ne1$, on a $S=\frac{1-\omega^6}{1-\omega}$.

**Étape 2 — Calculer $\omega^6$.**
On a $\omega^6=e^{i6\pi/3}=e^{i2\pi}=1$. Le numérateur $1-\omega^6$ est donc nul, et $S=0$.

**Étape 3 — Conclure.**
La partie réelle de $S$ est la somme des parties réelles, elle vaut donc $0$.

> **Conclusion.** La partie réelle cherchée est $\boxed{0}$.`,
    r`**Étape 1 — Vérifier la proposition A.**
Pour tous réels $a$ et $b$, $e^{ia}/e^{ib}=e^{ia}\times e^{-ib}=e^{i(a-b)}$. A est vraie.

**Étape 2 — Vérifier les propositions B et C.**
En additionnant $e^{i\theta}=\cos\theta+i\sin\theta$ et $e^{-i\theta}=\cos\theta-i\sin\theta$, on obtient $2\cos\theta$, donc $\cos\theta=\frac{e^{i\theta}+e^{-i\theta}}{2}$ : B est vraie. En soustrayant, on obtient $2i\sin\theta$, donc $\sin\theta=\frac{e^{i\theta}-e^{-i\theta}}{2i}$ : C est vraie.

**Étape 3 — Écarter la proposition D.**
On a $e^{i(\theta+\pi)}=e^{i\theta}e^{i\pi}=-e^{i\theta}$, et non $e^{i\theta}$. D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $e^{i(a-b)}=\frac{e^{ia}}{e^{ib}}$ », la proposition B : « $\cos\theta=\frac{e^{i\theta}+e^{-i\theta}}{2}$ » et la proposition C : « $\sin\theta=\frac{e^{i\theta}-e^{-i\theta}}{2i}$ ».`,
    r`**Étape 1 — Considérer le polynôme $U_6$.**
Pour $\theta$ réel avec $\sin\theta\ne0$, posons
$$U_6(t)=\frac{\sin(7\theta)}{\sin\theta},\qquad t=\cos\theta.$$
En développant $\sin(7\theta)$ par la formule de Moivre, on obtient $U_6(t)=64t^6-80t^4+24t^2-1$.

**Étape 2 — Identifier les racines.**
Les zéros de $U_6$ sont les réels $t=\cos\frac{k\pi}{7}$ pour $k=1,\dots,6$, puisque $\sin(7\theta)=0$ avec $\sin\theta\ne0$. En regroupant $k$ et $7-k$, on obtient
$$U_6(t)=64\prod_{k=1}^{3}\left(t^2-\cos^2\frac{k\pi}{7}\right).$$

**Étape 3 — Comparer les termes constants.**
Le terme constant de $U_6$ vaut $-1$. Dans le produit, il vaut $64(-1)^3\left(\cos\frac{\pi}{7}\cos\frac{2\pi}{7}\cos\frac{3\pi}{7}\right)^2$. Ainsi
$$\left(\cos\frac{\pi}{7}\cos\frac{2\pi}{7}\cos\frac{3\pi}{7}\right)^2=\frac1{64}.$$
Les trois cosinus sont positifs, donc leur produit vaut $\frac18=0{,}125$.

> **Conclusion.** On obtient $\boxed{0{,}125}$.`,
    r`**Étape 1 — Utiliser les racines cinquièmes de l'unité.**
Posons $\omega=e^{2i\pi/5}$. La somme des cinq racines cinquièmes de l'unité est nulle :
$$1+\omega+\omega^2+\omega^3+\omega^4=0.$$
Donc $\sum_{k=1}^{4}\omega^k=-1$.

**Étape 2 — Prendre la partie réelle.**
La partie réelle de $\sum_{k=1}^{4}\omega^k$ est $\sum_{k=1}^{4}\cos\frac{2k\pi}{5}$. Celle de $-1$ est $-1$. On a donc
$$\sum_{k=1}^{4}\cos\frac{2k\pi}{5}=-1.$$
C'est la proposition C.

**Étape 3 — Écarter les autres propositions.**
Les valeurs $0$, $1$ et $-\frac12$ ne correspondent pas à la somme calculée. La proposition D oublie que le terme $k=0$ vaut $1$. La proposition C est exacte.

> **Conclusion.** La bonne réponse est la proposition C : « $-1$ ».`,
    r`**Étape 1 — Calculer $e^{i\theta}+e^{-i\theta}$.**
On a $e^{i\theta}=\cos\theta+i\sin\theta$ et $e^{-i\theta}=\cos\theta-i\sin\theta$. En additionnant,
$$e^{i\theta}+e^{-i\theta}=2\cos\theta.$$

**Étape 2 — Comparer avec l'énoncé.**
L'énoncé propose $2i\sin\theta$, qui est au contraire la différence $e^{i\theta}-e^{-i\theta}$. Par exemple pour $\theta=0$, le membre de gauche vaut $2$ et le membre de droite vaut $0$.

**Étape 3 — Conclure.**
L'égalité annoncée est fausse.

> **Conclusion.** La réponse est « faux ».`,
    r`**Étape 1 — Utiliser l'expression conjuguée du module.**
Pour tout complexe $z$, $\lvert z\rvert^2=z\overline z$. Ici $z=e^{i2\pi/3}-1$, donc $\overline z=e^{-i2\pi/3}-1$. Ainsi
$$\lvert z\rvert^2=(e^{i2\pi/3}-1)(e^{-i2\pi/3}-1)=2-e^{i2\pi/3}-e^{-i2\pi/3}.$$

**Étape 2 — Calculer.**
On sait que $e^{i2\pi/3}+e^{-i2\pi/3}=2\cos\frac{2\pi}{3}=2\times\left(-\frac12\right)=-1$. Donc
$$\lvert z\rvert^2=2-(-1)=3.$$

**Étape 3 — Conclure.**
Le carré du module vaut $3$.

> **Conclusion.** On obtient $\boxed{3}$.`,
    r`**Étape 1 — Vérifier les propositions A et B.**
La définition de l'exponentielle imaginaire est $e^{i\theta}=\cos\theta+i\sin\theta$ : A est vraie. En multipliant, $e^{i\pi/2}\times e^{i\pi/2}=e^{i\pi}=-1$ : B est vraie.

**Étape 2 — Vérifier la proposition C.**
On a $\left(e^{i\pi/4}\right)^2=e^{i\pi/2}=i$. Donc $e^{i\pi/4}$ est bien une solution de $z^2=i$. C est vraie. L'autre solution est son opposée $-e^{i\pi/4}$.

**Étape 3 — Écarter la proposition D.**
On a $e^{i\theta}=e^{-i\theta}$ si et seulement si $e^{i\theta}$ est réel, c'est-à-dire $\theta\equiv0$ ou $\pi$ modulo $2\pi$. C'est faux pour tout réel $\theta$ : par exemple en $\theta=\frac{\pi}{2}$, $e^{i\pi/2}=i$ et $e^{-i\pi/2}=-i$. D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Pour tout réel $\theta$, $e^{i\theta}=\cos\theta+i\sin\theta$. », la proposition B : « $e^{i\pi/2}\times e^{i\pi/2}=-1$ » et la proposition C : « $e^{i\pi/4}$ est une solution de l'équation $z^2=i$. ».`,
  ],
  "1re-trigonometrie-p9-s6": [
    r`**Étape 1 — Développer le carré de la somme.**
On sait que $\sin^2x+\cos^2x=1$. En élevant au carré,
$$1=(\sin^2x+\cos^2x)^2=\sin^4x+\cos^4x+2\sin^2x\cos^2x.$$

**Étape 2 — Isoler $\sin^4x+\cos^4x$.**
On obtient
$$\sin^4x+\cos^4x=1-2\sin^2x\cos^2x.$$
C'est la proposition B.

**Étape 3 — Écarter les autres propositions.**
La proposition A oublie le terme croisé, la proposition C double ce terme, et la proposition D remplace $\sin^2x\cos^2x$ par $\sin x\cos x$. La proposition B est exacte.

> **Conclusion.** La bonne réponse est la proposition B : « $1-2\sin^2x\cos^2x$ ».`,
    r`**Étape 1 — Calculer sinus et cosinus.**
Pour $x=\frac{\pi}{4}$, on a $\sin x=\cos x=\frac{\sqrt2}{2}$. Donc
$$\sin^2x=\cos^2x=\frac12,\qquad \sin^4x=\cos^4x=\frac14.$$

**Étape 2 — Additionner.**
On obtient $\sin^4\frac{\pi}{4}+\cos^4\frac{\pi}{4}=\frac14+\frac14=\frac12=0{,}5$. On peut vérifier avec la formule $1-2\sin^2x\cos^2x=1-2\times\frac12\times\frac12=\frac12$.

**Étape 3 — Conclure.**
La valeur cherchée est $0{,}5$.

> **Conclusion.** On obtient $\boxed{0{,}5}$.`,
    r`**Étape 1 — Partir de l'identité de Pythagore.**
Pour tout réel $x$, $\sin^2x+\cos^2x=1$. En élevant au carré,
$$(\sin^2x+\cos^2x)^2=\sin^4x+2\sin^2x\cos^2x+\cos^4x=1.$$

**Étape 2 — Isoler la somme des puissances quatrièmes.**
En retranchant $2\sin^2x\cos^2x$ aux deux membres, on obtient
$$\sin^4x+\cos^4x=1-2\sin^2x\cos^2x.$$

**Étape 3 — Conclure.**
L'identité est vraie pour tout réel $x$.

> **Conclusion.** La réponse est « vrai ».`,
    r`**Étape 1 — Calculer sinus et cosinus.**
Pour $x=\frac{\pi}{4}$, on a $\sin x=\cos x=\frac{\sqrt2}{2}$, donc $\sin^2x=\cos^2x=\frac12$.

**Étape 2 — Multiplier.**
On obtient
$$\sin^2\frac{\pi}{4}\cos^2\frac{\pi}{4}=\frac12\times\frac12=\frac14=0{,}25.$$
On peut aussi écrire $\sin x\cos x=\frac12\sin(2x)=\frac12\sin\frac{\pi}{2}=\frac12$, puis élever au carré.

**Étape 3 — Conclure.**
La valeur cherchée est $0{,}25$.

> **Conclusion.** On obtient $\boxed{0{,}25}$.`,
    r`**Étape 1 — Utiliser l'identité $a^3+b^3$.**
Pour tous réels $u$ et $v$, on a
$$u^3+v^3=(u+v)(u^2-uv+v^2).$$
Or $u^2+v^2=(u+v)^2-2uv=1-2uv$. Donc $u^2-uv+v^2=1-3uv$.

**Étape 2 — Remplacer $u+v=1$.**
On obtient $u^3+v^3=1\times(1-3uv)=1-3uv$. C'est la proposition A.

**Étape 3 — Écarter les autres propositions.**
La proposition B ajoute $3uv$ au lieu de le retrancher, la proposition C oublie le facteur $3$, et la proposition D élève $uv$ au carré au lieu de le laisser au premier degré. La proposition A est exacte.

> **Conclusion.** La bonne réponse est la proposition A : « $1-3uv$ ».`,
    r`**Étape 1 — Poser $u=\sin^2x$ et $v=\cos^2x$.**
Pour tout réel $x$, on a $u+v=1$ et $uv=\sin^2x\cos^2x$. De plus,
$$\sin^6x+\cos^6x=u^3+v^3.$$

**Étape 2 — Appliquer l'identité des cubes.**
Comme $u+v=1$, on a $u^3+v^3=(u+v)^3-3uv(u+v)=1-3uv$. Donc
$$\sin^6x+\cos^6x=1-3\sin^2x\cos^2x.$$

**Étape 3 — Évaluer en $x=\frac{\pi}{4}$.**
Alors $\sin^2x=\cos^2x=\frac12$, donc $\sin^2x\cos^2x=\frac14$. On obtient $1-3\times\frac14=1-\frac34=\frac14=0{,}25$.

> **Conclusion.** On obtient $\boxed{0{,}25}$.`,
    r`**Étape 1 — Poser $u=\sin^2x$ et $v=\cos^2x$.**
On a $u+v=1$ et $uv=\sin^2x\cos^2x$. Les puissances sixièmes s'écrivent $\sin^6x+\cos^6x=u^3+v^3$.

**Étape 2 — Développer le cube de $u+v$.**
La formule $(u+v)^3=u^3+3u^2v+3uv^2+v^3$ donne
$$1=u^3+v^3+3uv(u+v)=u^3+v^3+3uv.$$
Donc $u^3+v^3=1-3uv$, soit $\sin^6x+\cos^6x=1-3\sin^2x\cos^2x$. C'est la proposition C.

**Étape 3 — Écarter les autres propositions.**
La proposition A donne la formule des puissances quatrièmes, la proposition B ajoute le terme croisé, et la proposition D élève $uv$ au cube à tort. La proposition C est exacte.

> **Conclusion.** La bonne réponse est la proposition C : « $1-3\sin^2x\cos^2x$ ».`,
    r`**Étape 1 — Utiliser la formule des puissances quatrièmes.**
On sait que $\sin^4x+\cos^4x=1-2\sin^2x\cos^2x$. En élevant au carré,
$$(\sin^4x+\cos^4x)^2=\sin^8x+\cos^8x+2\sin^4x\cos^4x.$$

**Étape 2 — Développer le membre de gauche.**
On a
$$(1-2\sin^2x\cos^2x)^2=1-4\sin^2x\cos^2x+4\sin^4x\cos^4x.$$
En retranchant $2\sin^4x\cos^4x$, on obtient $\sin^8x+\cos^8x=1-4\sin^2x\cos^2x+2\sin^4x\cos^4x$.

**Étape 3 — Conclure.**
L'expression $1-2\sin^2x\cos^2x$ est celle de $\sin^4x+\cos^4x$, pas celle de $\sin^8x+\cos^8x$. L'affirmation est fausse.

> **Conclusion.** La réponse est « faux ».`,
    r`**Étape 1 — Calculer $\sin^2x$ et $\cos^2x$.**
Pour $x=\frac{\pi}{6}$, on a $\sin x=\frac12$ et $\cos x=\frac{\sqrt3}{2}$. Donc
$$\sin^2x=\frac14,\qquad \cos^2x=\frac34.$$

**Étape 2 — Calculer les cubes.**
On obtient
$$\sin^6x+\cos^6x=\left(\frac14\right)^3+\left(\frac34\right)^3=\frac1{64}+\frac{27}{64}=\frac{28}{64}=\frac{7}{16}.$$

**Étape 3 — Donner la valeur décimale.**
On a $\frac{7}{16}=0{,}4375$. On vérifie aussi que $1-3\times\frac14\times\frac34=1-\frac{9}{16}=\frac{7}{16}$.

> **Conclusion.** On obtient $\boxed{0{,}4375}$.`,
    r`**Étape 1 — Vérifier les trois premières propositions.**
En élevant $\sin^2x+\cos^2x=1$ au carré, on obtient $\sin^4x+\cos^4x=1-2\sin^2x\cos^2x$ : A est vraie. En posant $u=\sin^2x$ et $v=\cos^2x$ avec $u+v=1$, on a $u^3+v^3=(u+v)^3-3uv(u+v)=1-3uv$ : B est vraie. Enfin $(\sin^2x+\cos^2x)^3=1^3=1$ : C est vraie.

**Étape 2 — Écarter la proposition D.**
On a $\sin^4x-\cos^4x=(\sin^2x-\cos^2x)(\sin^2x+\cos^2x)=\sin^2x-\cos^2x$, qui n'est pas constant égal à $1$. Par exemple en $x=0$, cette différence vaut $-1$. D est fausse.

**Étape 3 — Conclure.**
Seules les propositions A, B et C sont vraies.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $\sin^4x+\cos^4x=1-2\sin^2x\cos^2x$ », la proposition B : « $\sin^6x+\cos^6x=1-3\sin^2x\cos^2x$ » et la proposition C : « $(\sin^2x+\cos^2x)^3=1$ ».`,
    r`**Étape 1 — Calculer sinus et cosinus.**
Pour $x=\frac{\pi}{4}$, on a $\sin^2x=\cos^2x=\frac12$. Donc
$$\sin^8x=\left(\frac12\right)^4=\frac1{16},\qquad \cos^8x=\frac1{16}.$$

**Étape 2 — Additionner.**
On obtient $\sin^8\frac{\pi}{4}+\cos^8\frac{\pi}{4}=\frac1{16}+\frac1{16}=\frac18=0{,}125$. On peut vérifier avec la formule $1-4p+2p^2$ pour $p=\frac14$.

**Étape 3 — Conclure.**
La valeur cherchée est $0{,}125$.

> **Conclusion.** On obtient $\boxed{0{,}125}$.`,
    r`**Étape 1 — Exprimer $\sin^8x+\cos^8x$ avec $u$ et $v$.**
Posons $u=\sin^2x$ et $v=\cos^2x$, de sorte que $u+v=1$ et $uv=p$. Alors $\sin^8x+\cos^8x=u^4+v^4$.

**Étape 2 — Calculer $u^4+v^4$.**
On a $u^2+v^2=(u+v)^2-2uv=1-2p$. Donc
$$u^4+v^4=(u^2+v^2)^2-2u^2v^2=(1-2p)^2-2p^2=1-4p+2p^2.$$
C'est la proposition D.

**Étape 3 — Écarter les autres propositions.**
La proposition A est la formule de $u^2+v^2$, la proposition B oublie le terme $2p^2$, et la proposition C est l'expression de $(u+v)^2$ et non de $u^4+v^4$. La proposition D est exacte.

> **Conclusion.** La bonne réponse est la proposition D : « $1-4p+2p^2$ ».`,
    r`**Étape 1 — Poser $u=\sin^2x$ et $v=\cos^2x$.**
On a $u+v=1$ et $uv=\sin^2x\cos^2x$. Les puissances huitièmes sont $u^4+v^4$.

**Étape 2 — Calculer $u^4+v^4$.**
On sait que $u^2+v^2=1-2uv$. En élevant au carré,
$$u^4+v^4=(u^2+v^2)^2-2u^2v^2=(1-2uv)^2-2u^2v^2.$$
En développant, on obtient $1-4uv+4u^2v^2-2u^2v^2=1-4uv+2u^2v^2$.

**Étape 3 — Revenir à $x$ et conclure.**
En remplaçant $uv$ par $\sin^2x\cos^2x$, on obtient
$$\sin^8x+\cos^8x=1-4\sin^2x\cos^2x+2\sin^4x\cos^4x.$$
L'identité est vraie pour tout réel $x$.

> **Conclusion.** La réponse est « vrai ».`,
    r`**Étape 1 — Calculer le carré du produit.**
On donne $\sin x\cos x=\frac12$, donc
$$\sin^2x\cos^2x=\left(\frac12\right)^2=\frac14.$$

**Étape 2 — Utiliser l'identité des puissances quatrièmes.**
On sait que $\sin^4x+\cos^4x=1-2\sin^2x\cos^2x$. En remplaçant,
$$\sin^4x+\cos^4x=1-2\times\frac14=1-\frac12=\frac12=0{,}5.$$

**Étape 3 — Conclure.**
La valeur cherchée est $0{,}5$. On peut vérifier que $\sin x\cos x=\frac12$ correspond à $x=\frac{\pi}{4}$ modulo $\pi$, où $\sin^4x+\cos^4x=\frac12$.

> **Conclusion.** On obtient $\boxed{0{,}5}$.`,
    r`**Étape 1 — Vérifier les propositions A et B.**
L'identité $\sin^6x+\cos^6x=1-3\sin^2x\cos^2x$ a été établie en posant $u=\sin^2x$ et $v=\cos^2x$ : A est vraie. Si $\sin x\cos x=\frac12$, alors $\sin^2x\cos^2x=\frac14$, donc $\sin^6x+\cos^6x=1-3\times\frac14=\frac14$ : B est vraie.

**Étape 2 — Vérifier la proposition C.**
En élevant $\sin^4x+\cos^4x=1-2\sin^2x\cos^2x$ au carré, on obtient
$$\sin^8x+\cos^8x=1-4\sin^2x\cos^2x+2\sin^4x\cos^4x.$$
C est vraie.

**Étape 3 — Écarter la proposition D.**
On a $\sin^4x+\cos^4x=1-\frac12\sin^2(2x)$. Comme $\sin^2(2x)\le1$, cette quantité est supérieure ou égale à $\frac12$, et non inférieure ou égale à $\frac12$. Par exemple en $x=0$, elle vaut $1$. D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $\sin^6x+\cos^6x=1-3\sin^2x\cos^2x$ », la proposition B : « Si $\sin x\cos x=\frac12$, alors $\sin^6x+\cos^6x=\frac14$. » et la proposition C : « $\sin^8x+\cos^8x=1-4\sin^2x\cos^2x+2\sin^4x\cos^4x$ ».`,
    r`**Étape 1 — Calculer $p=\sin^2x\cos^2x$.**
Pour $x=\frac{\pi}{8}$, on a $2x=\frac{\pi}{4}$, donc $\sin(2x)=\frac{\sqrt2}{2}$ et $\sin^2(2x)=\frac12$. Or $\sin^2x\cos^2x=\frac14\sin^2(2x)=\frac14\times\frac12=\frac18$.

**Étape 2 — Appliquer la formule des puissances huitièmes.**
On a $\sin^8x+\cos^8x=1-4p+2p^2$. En remplaçant $p=\frac18$,
$$1-4\times\frac18+2\times\frac1{64}=1-\frac12+\frac1{32}=\frac{17}{32}.$$

**Étape 3 — Donner la valeur décimale.**
On a $\frac{17}{32}=0{,}53125$. La valeur cherchée est donc $0{,}53125$.

> **Conclusion.** On obtient $\boxed{0{,}53125}$.`,
    r`**Étape 1 — Poser $u=\sin^2x$ et $v=\cos^2x$.**
On a $u+v=1$ et $uv=\sin^2x\cos^2x=\left(\frac12\right)^2=\frac14$. De plus, $\sin^{10}x+\cos^{10}x=u^5+v^5$.

**Étape 2 — Calculer les puissances successives.**
On a $u^2+v^2=1-2uv=\frac12$, $u^3+v^3=1-3uv=\frac14$, $u^4+v^4=1-4uv+2u^2v^2=\frac18$. Pour $u^5+v^5$, on utilise $u^5+v^5=(u+v)(u^4+v^4)-uv(u^3+v^3)$ :
$$u^5+v^5=\frac18-\frac14\times\frac14=\frac18-\frac1{16}=\frac1{16}.$$
C'est la proposition C.

**Étape 3 — Vérifier et écarter les autres propositions.**
Pour $x=\frac{\pi}{4}$, on a $u=v=\frac12$, donc $u^5+v^5=2\times\frac1{32}=\frac1{16}$, ce qui confirme le résultat. Les propositions A, B et D donnent des valeurs différentes. La proposition C est exacte.

> **Conclusion.** La bonne réponse est la proposition C : « $\frac1{16}$ ».`,
    r`**Étape 1 — Exprimer $\sin^{12}x+\cos^{12}x$.**
Posons $u=\sin^2x$ et $v=\cos^2x$, avec $u+v=1$. Les puissances douzièmes sont $u^6+v^6$.

**Étape 2 — Calculer $u^6+v^6$ avec $p=uv$.**
On a $u^3+v^3=1-3p$. En élevant au carré,
$$u^6+v^6=(u^3+v^3)^2-2u^3v^3=(1-3p)^2-2p^3.$$
Ainsi $\sin^{12}x+\cos^{12}x=1-6p+9p^2-2p^3$, où $p=\sin^2x\cos^2x$. Ce n'est pas l'expression $1-3p$, qui correspond à $\sin^6x+\cos^6x$.

**Étape 3 — Conclure avec un contre-exemple.**
Pour $x=\frac{\pi}{4}$, $p=\frac14$, donc $u^6+v^6=2\times\left(\frac12\right)^6=\frac1{32}$, tandis que $1-3p=\frac14$. L'égalité annoncée est fausse.

> **Conclusion.** La réponse est « faux ».`,
    r`**Étape 1 — Utiliser l'identité des puissances sixièmes.**
Pour tout réel $x$, on a $\sin^6x+\cos^6x=1-3\sin^2x\cos^2x$. En remplaçant la valeur donnée,
$$\frac14=1-3\sin^2x\cos^2x.$$

**Étape 2 — Isoler le produit.**
On en déduit $3\sin^2x\cos^2x=1-\frac14=\frac34$, donc
$$\sin^2x\cos^2x=\frac14.$$
Ainsi $\lvert\sin x\cos x\rvert=\sqrt{\frac14}=\frac12$.

**Étape 3 — Vérifier la cohérence.**
Le produit $\lvert\sin x\cos x\rvert$ est bien compris entre $0$ et $\frac12$, et la valeur $\frac12$ est atteinte pour $x=\frac{\pi}{4}$ modulo $\pi$. La valeur $\frac12$ est donc valide.

> **Conclusion.** On obtient $\boxed{0{,}5}$.`,
    r`**Étape 1 — Vérifier les propositions A et B.**
En posant $u=\sin^2x$ et $v=\cos^2x$, on a $u+v=1$ et $u^3+v^3=1-3uv=1-3\sin^2x\cos^2x$ : A est vraie. De même $u^2+v^2=1-2uv=1-2\sin^2x\cos^2x$ : B est vraie.

**Étape 2 — Vérifier la proposition C.**
En élevant $u^2+v^2=1-2p$ au carré avec $p=uv$, on obtient $u^4+v^4=1-4p+2p^2$, soit $\sin^8x+\cos^8x=1-4\sin^2x\cos^2x+2\sin^4x\cos^4x$. C est vraie.

**Étape 3 — Écarter la proposition D.**
Pour $x=0$, on a $\sin^6x+\cos^6x=0+1=1$, qui est strictement supérieur à $\frac14$. L'inégalité $\sin^6x+\cos^6x\le\frac14$ n'est donc pas vraie pour tout réel $x$. En réalité, $\sin^6x+\cos^6x\ge\frac14$, avec égalité en $x=\frac{\pi}{4}$. D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $\sin^6x+\cos^6x=1-3\sin^2x\cos^2x$ », la proposition B : « $\sin^4x+\cos^4x=1-2\sin^2x\cos^2x$ » et la proposition C : « $\sin^8x+\cos^8x=1-4\sin^2x\cos^2x+2\sin^4x\cos^4x$ ».`,
  ],
  "1re-trigonometrie-p10-s3": [
    r`**Étape 1 — Résoudre dans $\mathbb{R}$.**
L'équation $\cos x=0$ équivaut à $x=\frac{\pi}{2}+k\pi$, avec $k\in\mathbb{Z}$.

**Étape 2 — Sélectionner les solutions dans $[0\,;\,2\pi[$.**
Pour $k=0$, on obtient $x=\frac{\pi}{2}$. Pour $k=1$, on obtient $x=\frac{3\pi}{2}$. Pour $k=2$, $x=\frac{5\pi}{2}$ est hors de l'intervalle, et pour $k<0$ les valeurs sont négatives.

**Étape 3 — Conclure.**
Il y a donc exactement deux solutions. On peut les lire sur le cercle trigonométrique : les points $(0\,;\,1)$ et $(0\,;\,-1)$ sont les seuls d'abscisse nulle.

> **Conclusion.** Le nombre de solutions est $\boxed{2}$.`,
    r`**Étape 1 — Interpréter sur le cercle trigonométrique.**
Deux angles ont le même cosinus lorsque leurs points associés ont la même abscisse. Ils sont alors symétriques par rapport à l'axe des abscisses.

**Étape 2 — Écrire les deux familles de solutions.**
Si $x$ est solution, alors $x=\alpha+2k\pi$ ou $x=-\alpha+2k\pi$, avec $k\in\mathbb{Z}$. La période $2\pi$ est indispensable pour le cosinus.

**Étape 3 — Éliminer les distracteurs.**
B et D utilisent la période $\pi$, qui est celle de la tangente, pas du cosinus. C est la formule du sinus. A est correcte.

> **Conclusion.** La bonne réponse est la proposition A : « $x=\alpha+2k\pi$ ou $x=-\alpha+2k\pi$, $k\in\mathbb{Z}$ ».`,
    r`**Étape 1 — Remplacer $x$ par $0$.**
On calcule $\sin 0$, qui vaut $0$ d'après les valeurs remarquables.

**Étape 2 — Vérifier l'égalité.**
On a bien $\sin 0=0$, donc $x=0$ satisfait l'équation $\sin x=0$.

**Étape 3 — Conclure.**
La réponse est positive. Plus généralement, les solutions de $\sin x=0$ sont les réels $x=k\pi$ avec $k\in\mathbb{Z}$, ce qui inclut $x=0$ pour $k=0$.

> **Conclusion.** La réponse est « oui » : $x=0$ est solution de $\sin x=0$.`,
    r`**Étape 1 — Résoudre dans $\mathbb{R}$.**
L'équation $\sin x=0$ équivaut à $x=k\pi$, avec $k\in\mathbb{Z}$.

**Étape 2 — Sélectionner dans $[0\,;\,2\pi[$.**
Pour $k=0$, on obtient $x=0$. Pour $k=1$, on obtient $x=\pi$. Pour $k=2$, $x=2\pi$ est exclu car la borne de droite est ouverte. Pour $k<0$, les valeurs sont négatives.

**Étape 3 — Conclure.**
Il y a donc exactement deux solutions, $0$ et $\pi$. Ce sont les points $(1\,;\,0)$ et $(-1\,;\,0)$ du cercle trigonométrique.

> **Conclusion.** Le nombre de solutions est $\boxed{2}$.`,
    r`**Étape 1 — Rappeler la période de la tangente.**
La fonction tangente est périodique de période $\pi$ : $\tan(x+\pi)=\tan x$.

**Étape 2 — Écrire l'équivalence.**
L'équation $\tan x=\tan\alpha$ est donc vérifiée si et seulement si $x=\alpha+k\pi$, avec $k\in\mathbb{Z}$.

**Étape 3 — Éliminer les distracteurs.**
A utilise $2\pi$, ce qui oublie une famille de solutions. B est fausse à cause du signe. D est la formule du cosinus. C est correcte.

> **Conclusion.** La bonne réponse est la proposition C : « $x=\alpha+k\pi$, $k\in\mathbb{Z}$ ».`,
    r`**Étape 1 — Résoudre dans $\mathbb{R}$.**
On a $\cos x=\cos\frac{\pi}{4}$ si et seulement si $x=\frac{\pi}{4}+2k\pi$ ou $x=-\frac{\pi}{4}+2k\pi$, avec $k\in\mathbb{Z}$.

**Étape 2 — Sélectionner dans $[0\,;\,2\pi[$.**
La première famille donne $x=\frac{\pi}{4}$ pour $k=0$. La seconde donne $x=-\frac{\pi}{4}+2\pi=\frac{7\pi}{4}$ pour $k=1$. Les autres valeurs sont hors de l'intervalle.

**Étape 3 — Conclure.**
Il y a donc deux solutions : $\frac{\pi}{4}$ et $\frac{7\pi}{4}$. Le nombre de solutions est $2$.

> **Conclusion.** Le nombre de solutions est $\boxed{2}$.`,
    r`**Étape 1 — Interpréter l'équation.**
Deux angles ont le même sinus lorsque leurs points associés ont la même ordonnée. Ils sont alors symétriques par rapport à l'axe des ordonnées.

**Étape 2 — Écrire les deux familles.**
L'équation $\sin x=\sin\alpha$ équivaut à $x=\alpha+2k\pi$ ou $x=\pi-\alpha+2k\pi$, avec $k\in\mathbb{Z}$.

**Étape 3 — Éliminer les distracteurs.**
A est la formule du cosinus. C utilise la période $\pi$ et D oublie la première famille. B est correcte. On vérifie avec $\alpha=\frac{\pi}{6}$ : les solutions sont $\frac{\pi}{6}$ et $\frac{5\pi}{6}$ modulo $2\pi$.

> **Conclusion.** La bonne réponse est la proposition B : « $x=\alpha+2k\pi$ ou $x=\pi-\alpha+2k\pi$, $k\in\mathbb{Z}$ ».`,
    r`**Étape 1 — Remplacer $x$ par $\frac{\pi}{2}$.**
On sait que $\cos\frac{\pi}{2}=0$, car le point associé à $\frac{\pi}{2}$ est $(0\,;\,1)$.

**Étape 2 — Vérifier l'égalité.**
On a bien $\cos\frac{\pi}{2}=0$, donc $x=\frac{\pi}{2}$ est solution de l'équation $\cos x=0$.

**Étape 3 — Conclure.**
La réponse est positive. Cela correspond à la famille $x=\frac{\pi}{2}+k\pi$ pour $k=0$.

> **Conclusion.** La réponse est « oui » : $x=\frac{\pi}{2}$ est solution de $\cos x=0$.`,
    r`**Étape 1 — Vérifier A, B et C.**
A est la traduction de $\cos x=0$ sur le cercle : $x=\frac{\pi}{2}+k\pi$ : vraie. B est la traduction de $\sin x=0$ : $x=k\pi$ : vraie. C est la formule de la tangente : $x=\frac{\pi}{3}+k\pi$ : vraie.

**Étape 2 — Réfuter D.**
D est fausse : pour le cosinus, il faut $x=\alpha+2k\pi$ ou $x=-\alpha+2k\pi$. La famille $x=\alpha+k\pi$ ne convient pas en général.

**Étape 3 — Conclure.**
Les équivalences A, B et C sont vraies.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $\cos x=0\iff x=\frac{\pi}{2}+k\pi$ », la proposition B : « $\sin x=0\iff x=k\pi$ » et la proposition C : « $\tan x=\tan\frac{\pi}{3}\iff x=\frac{\pi}{3}+k\pi$ ».`,
    r`**Étape 1 — Tester A, B et C.**
A : $\sin\frac{\pi}{3}=\frac{\sqrt3}{2}\ne\frac12$. B : $\sin\frac{\pi}{4}=\frac{\sqrt2}{2}\ne\frac12$. C : $\sin\frac{\pi}{2}=1\ne\frac12$.

**Étape 2 — Tester D.**
D : $\sin\frac{5\pi}{6}=\sin\left(\pi-\frac{\pi}{6}\right)=\sin\frac{\pi}{6}=\frac12$. Donc $\frac{5\pi}{6}$ est solution.

**Étape 3 — Conclure.**
La seule proposition correcte est D. L'autre solution de référence dans $[0\,;\,2\pi[$ est $\frac{\pi}{6}$.

> **Conclusion.** La bonne réponse est la proposition D : « $\frac{5\pi}{6}$ ».`,
    r`**Étape 1 — Résoudre dans $\mathbb{R}$.**
L'équation $\sin x=\frac12=\sin\frac{\pi}{6}$ équivaut à $x=\frac{\pi}{6}+2k\pi$ ou $x=\frac{5\pi}{6}+2k\pi$, avec $k\in\mathbb{Z}$.

**Étape 2 — Sélectionner dans $[0\,;\,3\pi[$.**
Première famille : $k=0$ donne $\frac{\pi}{6}$, $k=1$ donne $\frac{13\pi}{6}$, $k=2$ donne $\frac{25\pi}{6}>3\pi$. Seconde famille : $k=0$ donne $\frac{5\pi}{6}$, $k=1$ donne $\frac{17\pi}{6}$, $k=2$ donne $\frac{29\pi}{6}>3\pi$.

**Étape 3 — Conclure.**
Les solutions sont $\frac{\pi}{6}$, $\frac{5\pi}{6}$, $\frac{13\pi}{6}$ et $\frac{17\pi}{6}$ : il y en a quatre.

> **Conclusion.** Le nombre de solutions est $\boxed{4}$.`,
    r`**Étape 1 — Appliquer la formule du cosinus.**
L'équation $\cos x=\cos\frac{2\pi}{3}$ donne $x=\frac{2\pi}{3}+2k\pi$ ou $x=-\frac{2\pi}{3}+2k\pi$, $k\in\mathbb{Z}$.

**Étape 2 — Sélectionner dans $[0\,;\,2\pi[$.**
La première famille donne $x=\frac{2\pi}{3}$ pour $k=0$. La seconde donne $x=-\frac{2\pi}{3}+2\pi=\frac{4\pi}{3}$ pour $k=1$.

**Étape 3 — Éliminer les distracteurs.**
A oublie une solution, B donnerait $\frac{5\pi}{3}$ à tort, D ne correspond pas à $\cos\frac{2\pi}{3}$. C est correcte.

> **Conclusion.** La bonne réponse est la proposition C : « $\left\{\frac{2\pi}{3}\,;\,\frac{4\pi}{3}\right\}$ ».`,
    r`**Étape 1 — Résoudre dans $\mathbb{R}$.**
On a $\sin x=\frac{\sqrt2}{2}=\sin\frac{\pi}{4}$. Donc $x=\frac{\pi}{4}+2k\pi$ ou $x=\pi-\frac{\pi}{4}+2k\pi=\frac{3\pi}{4}+2k\pi$, avec $k\in\mathbb{Z}$.

**Étape 2 — Sélectionner dans $[0\,;\,2\pi[$.**
Dans la première famille, seule $k=0$ donne $x=\frac{\pi}{4}$ dans l'intervalle. Dans la seconde, seule $k=0$ donne $x=\frac{3\pi}{4}$.

**Étape 3 — Conclure.**
Il y a exactement deux solutions, $\frac{\pi}{4}$ et $\frac{3\pi}{4}$. La réponse est positive. On peut vérifier que $\sin\frac{\pi}{4}=\sin\frac{3\pi}{4}=\frac{\sqrt2}{2}$.

> **Conclusion.** La réponse est « oui » : l'équation possède exactement deux solutions dans $[0\,;\,2\pi[$.`,
    r`**Étape 1 — Vérifier A, B et D.**
A est la famille de solutions de $\cos x=0$ : vraie. B est la famille de solutions de $\sin x=0$ : vraie. D est la formule de $\sin x=\sin\frac{\pi}{6}$ : les solutions sont $\frac{\pi}{6}+2k\pi$ et $\frac{5\pi}{6}+2k\pi$ : vraie.

**Étape 2 — Réfuter C.**
C est fausse : les solutions de $\tan x=1$ sont $x=\frac{\pi}{4}+k\pi$, et non $\frac{\pi}{4}+2k\pi$. La période de la tangente est $\pi$.

**Étape 3 — Conclure.**
Les affirmations A, B et D sont vraies, C est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « l'équation $\cos x=0$ a pour solutions $x=\frac{\pi}{2}+k\pi$ », la proposition B : « l'équation $\sin x=0$ a pour solutions $x=k\pi$ » et la proposition D : « l'équation $\sin x=\sin\frac{\pi}{6}$ a pour solutions $x=\frac{\pi}{6}+2k\pi$ ou $x=\frac{5\pi}{6}+2k\pi$ ».`,
    r`**Étape 1 — Résoudre dans $\mathbb{R}$.**
On a $\tan x=1=\tan\frac{\pi}{4}$, donc $x=\frac{\pi}{4}+k\pi$, avec $k\in\mathbb{Z}$.

**Étape 2 — Sélectionner dans $[0\,;\,2\pi[$.**
Pour $k=0$, $x=\frac{\pi}{4}$. Pour $k=1$, $x=\frac{\pi}{4}+\pi=\frac{5\pi}{4}$. Pour $k=2$, $x=\frac{9\pi}{4}>2\pi$, et pour $k<0$ les valeurs sont négatives.

**Étape 3 — Conclure.**
Il y a exactement deux solutions dans l'intervalle : $\frac{\pi}{4}$ et $\frac{5\pi}{4}$. Le nombre demandé est donc $2$.

> **Conclusion.** Le nombre de solutions est $\boxed{2}$.`,
    r`**Étape 1 — Poser $X=2x$.**
L'équation devient $\cos X=\frac12=\cos\frac{\pi}{3}$. Donc $X=\frac{\pi}{3}+2k\pi$ ou $X=-\frac{\pi}{3}+2k\pi$, $k\in\mathbb{Z}$.

**Étape 2 — Revenir à $x$.**
On obtient $x=\frac{\pi}{6}+k\pi$ ou $x=-\frac{\pi}{6}+k\pi$, toujours avec $k\in\mathbb{Z}$.

**Étape 3 — Sélectionner dans $[0\,;\,2\pi[$.**
Première famille : $\frac{\pi}{6}$ et $\frac{7\pi}{6}$ pour $k=0,1$. Seconde famille : $\frac{5\pi}{6}$ et $\frac{11\pi}{6}$ pour $k=1,2$. Cela fait quatre solutions.

> **Conclusion.** Le nombre de solutions est $\boxed{4}$.`,
    r`**Étape 1 — Résoudre l'équation.**
On a $\sin(2x)=0$ si et seulement si $2x=k\pi$, donc $x=\frac{k\pi}{2}$, avec $k\in\mathbb{Z}$.

**Étape 2 — Sélectionner dans $[0\,;\,\pi]$.**
Pour $k=0$, $x=0$. Pour $k=1$, $x=\frac{\pi}{2}$. Pour $k=2$, $x=\pi$. Pour $k=3$, $x=\frac{3\pi}{2}>\pi$, et pour $k<0$, $x<0$.

**Étape 3 — Éliminer les distracteurs.**
L'ensemble est donc $\left\{0\,;\,\frac{\pi}{2}\,;\,\pi\right\}$. B oublie $\frac{\pi}{2}$, C oublie $0$ et $\pi$, D ajoute des valeurs qui ne sont pas solutions. A est correcte.

> **Conclusion.** La bonne réponse est la proposition A : « $\left\{0\,;\,\frac{\pi}{2}\,;\,\pi\right\}$ ».`,
    r`**Étape 1 — Utiliser l'encadrement du cosinus.**
Pour tout réel $x$, on sait que $-1\le \cos x\le 1$.

**Étape 2 — Comparer $2$ à $1$.**
Or $2>1$, donc l'équation $\cos x=2$ ne peut pas être vérifiée.

**Étape 3 — Conclure.**
Aucun réel $x$ n'est solution. La réponse est négative. On peut aussi observer que la fonction cosinus ne prend que des valeurs dans $[-1\,;\,1]$.

> **Conclusion.** La réponse est « non » : l'équation $\cos x=2$ n'admet aucune solution réelle.`,
    r`**Étape 1 — Vérifier B, C et D.**
B : $\cos x=\frac12$ donne $x=\frac{\pi}{3}$ ou $x=\frac{5\pi}{3}$ dans $[0\,;\,2\pi[$ : exactement deux solutions, vraie. C : $\tan x=0\iff x=k\pi$ : vraie. D : $\sin\frac{3\pi}{2}=-1$ : vraie.

**Étape 2 — Réfuter A.**
A est fausse : $\sin x=\frac12$ possède deux solutions dans $[0\,;\,2\pi[$, à savoir $\frac{\pi}{6}$ et $\frac{5\pi}{6}$. L'équation a donc bien des solutions.

**Étape 3 — Conclure.**
Les affirmations B, C et D sont vraies, A est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition B : « l'équation $\cos x=\frac12$ a exactement deux solutions dans $[0\,;\,2\pi[$ », la proposition C : « l'équation $\tan x=0$ a pour solutions $x=k\pi$, $k\in\mathbb{Z}$ » et la proposition D : « l'équation $\sin x=-1$ a pour solution $x=\frac{3\pi}{2}$ dans $[0\,;\,2\pi[$ ».`,
    r`**Étape 1 — Poser $X=2x$.**
On résout $\sin X=\frac{\sqrt3}{2}=\sin\frac{\pi}{3}$. Donc $X=\frac{\pi}{3}+2k\pi$ ou $X=\pi-\frac{\pi}{3}+2k\pi=\frac{2\pi}{3}+2k\pi$, $k\in\mathbb{Z}$.

**Étape 2 — Revenir à $x$.**
On obtient $x=\frac{\pi}{6}+k\pi$ ou $x=\frac{\pi}{3}+k\pi$, avec $k\in\mathbb{Z}$.

**Étape 3 — Sélectionner dans $[0\,;\,2\pi[$.**
Première famille : $\frac{\pi}{6}$ et $\frac{7\pi}{6}$ pour $k=0,1$. Seconde famille : $\frac{\pi}{3}$ et $\frac{4\pi}{3}$ pour $k=0,1$. Les valeurs suivantes dépassent $2\pi$. Il y a donc quatre solutions.

> **Conclusion.** Le nombre de solutions est $\boxed{4}$.`,
  ],
  "1re-trigonometrie-p10-s4": [
    r`**Étape 1 — Reconnaître la formule d'addition.**
L'expression $\cos\frac{\pi}{3}\cos\frac{\pi}{6}-\sin\frac{\pi}{3}\sin\frac{\pi}{6}$ est de la forme $\cos a\cos b-\sin a\sin b$, qui vaut $\cos(a+b)$.

**Étape 2 — Simplifier l'angle.**
Ici $a=\frac{\pi}{3}$ et $b=\frac{\pi}{6}$, donc $a+b=\frac{\pi}{3}+\frac{\pi}{6}=\frac{\pi}{2}$. L'expression vaut donc $\cos\frac{\pi}{2}=0$.

**Étape 3 — Conclure.**
La valeur cherchée est $0$. On peut vérifier directement : $\frac12\times\frac{\sqrt3}{2}-\frac{\sqrt3}{2}\times\frac12=0$.

> **Conclusion.** La valeur cherchée est $\boxed{0}$.`,
    r`**Étape 1 — Rappeler la formule d'addition du cosinus.**
Pour tous réels $a$ et $b$, on a $\cos(a+b)=\cos a\cos b-\sin a\sin b$.

**Étape 2 — Identifier la proposition.**
Cette expression correspond à la proposition B. A correspond à $\cos(a-b)$, C à $\sin(a+b)$ et D n'est pas une formule d'addition correcte.

**Étape 3 — Vérifier sur un exemple.**
Pour $a=b=0$, $\cos 0=1$ et $\cos 0\cos 0-\sin 0\sin 0=1$. La formule est cohérente.

> **Conclusion.** La bonne réponse est la proposition B : « $\cos a\cos b-\sin a\sin b$ ».`,
    r`**Étape 1 — Énoncer la formule du sinus.**
Pour tous réels $a$ et $b$, on a $\sin(a+b)=\sin a\cos b+\cos a\sin b$.

**Étape 2 — Vérifier la cohérence.**
Cette formule s'obtient en remplaçant $b$ par $-b$ dans $\sin(a-b)$ ou en utilisant le cercle trigonométrique. Les deux termes ont le même signe $+$.

**Étape 3 — Conclure.**
L'égalité proposée est vraie. La réponse est positive. Pour $a=b=\frac{\pi}{6}$, on obtient $\sin\frac{\pi}{3}=\frac{\sqrt3}{2}$ et $\frac12\times\frac{\sqrt3}{2}+\frac{\sqrt3}{2}\times\frac12=\frac{\sqrt3}{2}$.

> **Conclusion.** La réponse est « oui » : $\sin(a+b)=\sin a\cos b+\cos a\sin b$.`,
    r`**Étape 1 — Reconnaître $\sin(a+b)$.**
L'expression est $\sin a\cos b+\cos a\sin b$ avec $a=\frac{\pi}{6}$ et $b=\frac{\pi}{3}$. Elle vaut donc $\sin(a+b)$.

**Étape 2 — Calculer l'angle.**
On a $a+b=\frac{\pi}{6}+\frac{\pi}{3}=\frac{\pi}{2}$, donc l'expression vaut $\sin\frac{\pi}{2}=1$.

**Étape 3 — Conclure.**
La valeur cherchée est $1$. On peut vérifier directement : $\frac12\times\frac12+\frac{\sqrt3}{2}\times\frac{\sqrt3}{2}=\frac14+\frac34=1$.

> **Conclusion.** La valeur cherchée est $\boxed{1}$.`,
    r`**Étape 1 — Rappeler la formule de $\cos(a-b)$.**
Pour tous réels $a$ et $b$, on a $\cos(a-b)=\cos a\cos b+\sin a\sin b$.

**Étape 2 — Identifier la proposition.**
La proposition D correspond exactement à cette formule. A est $\cos(a+b)$, B est $\sin(a-b)$ et C est $\sin(a+b)$.

**Étape 3 — Vérifier sur un exemple.**
Pour $a=b=0$, $\cos 0=1$ et $\cos 0\cos 0+\sin 0\sin 0=1$. La formule est donc cohérente.

> **Conclusion.** La bonne réponse est la proposition D : « $\cos a\cos b+\sin a\sin b$ ».`,
    r`**Étape 1 — Appliquer la formule de la tangente.**
On a $\tan(a+b)=\frac{\tan a+\tan b}{1-\tan a\tan b}$.

**Étape 2 — Remplacer par les valeurs.**
Avec $\tan a=2$ et $\tan b=3$, on obtient $\frac{2+3}{1-2\times 3}=\frac{5}{1-6}=\frac{5}{-5}=-1$.

**Étape 3 — Conclure.**
La valeur cherchée est $-1$. Le dénominateur est non nul, donc la formule s'applique bien. On peut vérifier que $1-\tan a\tan b=1-6=-5\ne 0$.

> **Conclusion.** La valeur cherchée est $\boxed{-1}$.`,
    r`**Étape 1 — Rappeler la formule de $\sin(a-b)$.**
Pour tous réels $a$ et $b$, on a $\sin(a-b)=\sin a\cos b-\cos a\sin b$.

**Étape 2 — Identifier la proposition.**
La proposition C correspond à cette formule. A est $\sin(a+b)$, B est l'opposé de $\sin(a-b)$ et D n'est pas une formule d'addition.

**Étape 3 — Vérifier sur un exemple.**
Pour $a=\frac{\pi}{2}$ et $b=0$, $\sin\frac{\pi}{2}=1$ et $\sin\frac{\pi}{2}\cos 0-\cos\frac{\pi}{2}\sin 0=1\times 1-0=1$.

> **Conclusion.** La bonne réponse est la proposition C : « $\sin a\cos b-\cos a\sin b$ ».`,
    r`**Étape 1 — Énoncer la formule.**
Pour tous réels $a$ et $b$, on a $\cos(a-b)=\cos a\cos b+\sin a\sin b$.

**Étape 2 — Vérifier le signe.**
La différence des angles conduit à une somme de deux produits dans le cosinus, contrairement à $\cos(a+b)$ où l'on soustrait.

**Étape 3 — Conclure.**
L'égalité proposée est vraie. La réponse est positive. Pour $a=\frac{\pi}{6}$ et $b=\frac{\pi}{6}$, on obtient $\cos 0=1$ et $\frac34+\frac14=1$.

> **Conclusion.** La réponse est « oui » : $\cos(a-b)=\cos a\cos b+\sin a\sin b$.`,
    r`**Étape 1 — Vérifier A, B et C.**
A est la formule de $\cos(a+b)$ : vraie. B est la formule de $\sin(a+b)$ : vraie. C est la formule de $\tan(a-b)$ : vraie, avec la condition de définition sous-entendue.

**Étape 2 — Réfuter D.**
D est fausse : pour $\cos(a-b)$, il faut un signe $+$ entre les deux produits : $\cos(a-b)=\cos a\cos b+\sin a\sin b$. Le signe $-$ correspond à $\cos(a+b)$.

**Étape 3 — Conclure.**
Les formules A, B et C sont vraies, D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $\cos(a+b)=\cos a\cos b-\sin a\sin b$ », la proposition B : « $\sin(a+b)=\sin a\cos b+\cos a\sin b$ » et la proposition C : « $\tan(a-b)=\frac{\tan a-\tan b}{1+\tan a\tan b}$ ».`,
    r`**Étape 1 — Simplifier l'angle.**
On a $\frac{\pi}{3}+\frac{\pi}{6}=\frac{2\pi}{6}+\frac{\pi}{6}=\frac{3\pi}{6}=\frac{\pi}{2}$.

**Étape 2 — Calculer le sinus.**
Donc $\sin\left(\frac{\pi}{3}+\frac{\pi}{6}\right)=\sin\frac{\pi}{2}=1$.

**Étape 3 — Éliminer les distracteurs.**
B correspond à $\sin\frac{\pi}{3}$, C à $\sin\frac{\pi}{6}$, D à $\sin 0$. A est correcte. On peut aussi développer l'expression avec la formule d'addition.

> **Conclusion.** La bonne réponse est la proposition A : « $1$ ».`,
    r`**Étape 1 — Appliquer la formule d'addition.**
On a $\sin(a+b)=\sin a\cos b+\cos a\sin b$.

**Étape 2 — Remplacer par les valeurs.**
On obtient $\sin(a+b)=\frac45\times\frac45+\frac35\times\frac35=\frac{16}{25}+\frac{9}{25}=\frac{25}{25}=1$.

**Étape 3 — Conclure.**
La valeur cherchée est $1$. Cela signifie que $a+b=\frac{\pi}{2}$ modulo $2\pi$, ce qui est cohérent avec les valeurs choisies : $a$ et $b$ sont des angles complémentaires.

> **Conclusion.** La valeur cherchée est $\boxed{1}$.`,
    r`**Étape 1 — Appliquer la formule $\cos(a+b)$.**
On a $\cos\left(\frac{\pi}{3}+x\right)=\cos\frac{\pi}{3}\cos x-\sin\frac{\pi}{3}\sin x$.

**Étape 2 — Remplacer les valeurs remarquables.**
Comme $\cos\frac{\pi}{3}=\frac12$ et $\sin\frac{\pi}{3}=\frac{\sqrt3}{2}$, on obtient $\frac12\cos x-\frac{\sqrt3}{2}\sin x$.

**Étape 3 — Éliminer les distracteurs.**
A a un signe $+$ incorrect, C et D échangent les coefficients. B est correcte. Pour $x=0$, on retrouve $\cos\frac{\pi}{3}=\frac12$.

> **Conclusion.** La bonne réponse est la proposition B : « $\frac12\cos x-\frac{\sqrt3}{2}\sin x$ ».`,
    r`**Étape 1 — Rappeler la formule de la tangente.**
Pour tous réels $a$ et $b$ tels que les expressions soient définies, on a $\tan(a+b)=\frac{\tan a+\tan b}{1-\tan a\tan b}$.

**Étape 2 — Vérifier la condition.**
L'énoncé suppose $1-\tan a\tan b\ne 0$, ce qui assure que le quotient est défini.

**Étape 3 — Conclure.**
L'égalité proposée est vraie. La réponse est positive. On peut la retrouver en écrivant $\tan(a+b)=\frac{\sin(a+b)}{\cos(a+b)}$ et en divisant numérateur et dénominateur par $\cos a\cos b$.

> **Conclusion.** La réponse est « oui » : $\tan(a+b)=\frac{\tan a+\tan b}{1-\tan a\tan b}$.`,
    r`**Étape 1 — Vérifier A, C et D.**
A : $\frac{\pi}{4}+\frac{\pi}{4}=\frac{\pi}{2}$ et $\cos\frac{\pi}{2}=0$ : vraie. C : $\frac{\pi}{6}-\frac{\pi}{6}=0$ et $\cos 0=1$ : vraie. D : $\frac{\pi}{6}+\frac{\pi}{3}=\frac{\pi}{2}$ et $\sin\frac{\pi}{2}=1$ : vraie.

**Étape 2 — Réfuter B.**
B : $\frac{\pi}{4}-\frac{\pi}{4}=0$, donc $\sin 0=0$ et non $\frac{\sqrt2}{2}$. B est fausse.

**Étape 3 — Conclure.**
Les égalités A, C et D sont vraies, B est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $\cos\left(\frac{\pi}{4}+\frac{\pi}{4}\right)=0$ », la proposition C : « $\cos\left(\frac{\pi}{6}-\frac{\pi}{6}\right)=1$ » et la proposition D : « $\sin\left(\frac{\pi}{6}+\frac{\pi}{3}\right)=1$ ».`,
    r`**Étape 1 — Appliquer la formule de la tangente.**
On a $\tan(a+b)=\frac{\tan a+\tan b}{1-\tan a\tan b}$.

**Étape 2 — Calculer numérateur et dénominateur.**
Le numérateur vaut $\frac12+\frac13=\frac56$. Le dénominateur vaut $1-\frac12\times\frac13=1-\frac16=\frac56$.

**Étape 3 — Conclure.**
Le quotient vaut donc $\frac{5/6}{5/6}=1$. La valeur cherchée est $1$. On vérifie que le dénominateur $1-\tan a\tan b=\frac56$ est bien non nul, ce qui légitime l'application de la formule.

> **Conclusion.** La valeur cherchée est $\boxed{1}$.`,
    r`**Étape 1 — Appliquer la formule de $\cos(a-b)$.**
On a $\cos(a-b)=\cos a\cos b+\sin a\sin b$.

**Étape 2 — Remplacer par les valeurs.**
On obtient $\cos(a-b)=\frac35\times\frac45+\frac45\times\frac35=\frac{12}{25}+\frac{12}{25}=\frac{24}{25}$.

**Étape 3 — Conclure.**
La valeur exacte est $\frac{24}{25}=0{,}96$. On peut vérifier que $0{,}96$ est compris entre $-1$ et $1$, ce qui est cohérent avec un cosinus.

> **Conclusion.** La valeur cherchée est $\boxed{0{,}96}$.`,
    r`**Étape 1 — Appliquer la formule $\sin(a+b)$.**
On a $\sin\left(x+\frac{\pi}{6}\right)=\sin x\cos\frac{\pi}{6}+\cos x\sin\frac{\pi}{6}$.

**Étape 2 — Remplacer les valeurs remarquables.**
Comme $\cos\frac{\pi}{6}=\frac{\sqrt3}{2}$ et $\sin\frac{\pi}{6}=\frac12$, on obtient $\frac{\sqrt3}{2}\sin x+\frac12\cos x$.

**Étape 3 — Éliminer les distracteurs.**
A, B et C ne correspondent pas à cette expression, notamment par les signes ou les coefficients. D est correcte. Pour $x=0$, on retrouve $\sin\frac{\pi}{6}=\frac12$.

> **Conclusion.** La bonne réponse est la proposition D : « $\frac{\sqrt3}{2}\sin x+\frac12\cos x$ ».`,
    r`**Étape 1 — Choisir des angles adaptés.**
Prenons $a=\frac{\pi}{3}$ et $b=-\frac{\pi}{3}$. Alors $a+b=0$ et $\cos(a+b)=\cos 0=1$.

**Étape 2 — Calculer le membre de droite.**
On a $\cos a+\cos b=\cos\frac{\pi}{3}+\cos\left(-\frac{\pi}{3}\right)=\frac12+\frac12=1$.

**Étape 3 — Conclure.**
Les deux membres sont égaux à $1$ pour ce choix de $a$ et $b$. Il existe donc bien des réels vérifiant l'égalité. La réponse est positive.

> **Conclusion.** La réponse est « oui » : par exemple $a=\frac{\pi}{3}$ et $b=-\frac{\pi}{3}$ conviennent.`,
    r`**Étape 1 — Vérifier A, B et D.**
A est la formule de $\tan(a+b)$ : vraie. B est la formule de $\cos(a-b)$ : vraie. D est la formule de $\sin(a+b)$ : vraie.

**Étape 2 — Réfuter C.**
C est fausse : pour $\sin(a-b)$, on a $\sin(a-b)=\sin a\cos b-\cos a\sin b$, avec un signe $-$ devant le second terme. Le signe $+$ correspond à $\sin(a+b)$.

**Étape 3 — Conclure.**
Les formules A, B et D sont vraies, C est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $\tan(a+b)=\frac{\tan a+\tan b}{1-\tan a\tan b}$ », la proposition B : « $\cos(a-b)=\cos a\cos b+\sin a\sin b$ » et la proposition D : « $\sin(a+b)=\sin a\cos b+\cos a\sin b$ ».`,
    r`**Étape 1 — Calculer $\tan a$.**
Comme $\cos a=\frac35$ et $\sin a=\frac45$, on a $\tan a=\frac{\sin a}{\cos a}=\frac{4/5}{3/5}=\frac43$.

**Étape 2 — Appliquer la formule de la tangente.**
On obtient $\tan(a+b)=\frac{\frac43+\frac{5}{12}}{1-\frac43\times\frac{5}{12}}$. Le numérateur vaut $\frac{16}{12}+\frac{5}{12}=\frac{21}{12}=\frac74$. Le dénominateur vaut $1-\frac{20}{36}=1-\frac59=\frac49$.

**Étape 3 — Conclure.**
Le quotient vaut $\frac74\times\frac94=\frac{63}{16}=3{,}9375$. La valeur cherchée est donc $3{,}9375$.

> **Conclusion.** La valeur cherchée est $\boxed{3{,}9375}$.`,
  ],
  "1re-trigonometrie-p10-s5": [
    r`**Étape 1 — Choisir la bonne formule de duplication.**
On connaît $\cos a$. On utilise donc $\cos 2a=2\cos^2 a-1$, qui ne fait intervenir que le cosinus.

**Étape 2 — Calculer.**
Avec $\cos a=\frac12$, on obtient $\cos 2a=2\times\left(\frac12\right)^2-1=2\times\frac14-1=\frac12-1=-\frac12$.

**Étape 3 — Conclure.**
La valeur cherchée est $-\frac12=-0{,}5$. On peut vérifier que si $a=\frac{\pi}{3}$, alors $2a=\frac{2\pi}{3}$ et $\cos\frac{2\pi}{3}=-\frac12$.

> **Conclusion.** La valeur cherchée est $\boxed{-0{,}5}$.`,
    r`**Étape 1 — Rappeler la formule du sinus double.**
Pour tout réel $a$, on a $\sin 2a=2\sin a\cos a$, obtenue à partir de $\sin(a+a)$.

**Étape 2 — Identifier la proposition.**
Cette expression correspond à la proposition C. A est $-\cos 2a$, B oublie le facteur $\cos a$ et D est $\cos 2a$.

**Étape 3 — Vérifier sur un exemple.**
Pour $a=\frac{\pi}{6}$, $\sin 2a=\sin\frac{\pi}{3}=\frac{\sqrt3}{2}$ et $2\sin\frac{\pi}{6}\cos\frac{\pi}{6}=2\times\frac12\times\frac{\sqrt3}{2}=\frac{\sqrt3}{2}$.

> **Conclusion.** La bonne réponse est la proposition C : « $2\sin a\cos a$ ».`,
    r`**Étape 1 — Énoncer la formule de duplication du cosinus.**
Pour tout réel $a$, on a $\cos 2a=\cos^2 a-\sin^2 a$.

**Étape 2 — Utiliser l'identité fondamentale.**
Comme $\sin^2 a=1-\cos^2 a$, on obtient $\cos 2a=\cos^2 a-(1-\cos^2 a)=2\cos^2 a-1$.

**Étape 3 — Conclure.**
L'égalité proposée est vraie. La réponse est positive. On peut vérifier pour $a=0$ : $\cos 0=1$ et $2\cos^2 0-1=2-1=1$.

> **Conclusion.** La réponse est « oui » : $\cos 2a=2\cos^2 a-1$ pour tout réel $a$.`,
    r`**Étape 1 — Appliquer la formule du sinus double.**
On a $\sin 2a=2\sin a\cos a$.

**Étape 2 — Remplacer par les valeurs.**
Avec $\sin a=\frac{\sqrt2}{2}$ et $\cos a=\frac{\sqrt2}{2}$, on obtient $\sin 2a=2\times\frac{\sqrt2}{2}\times\frac{\sqrt2}{2}=2\times\frac{2}{4}=1$.

**Étape 3 — Conclure.**
La valeur cherchée est $1$. Cela correspond à $a=\frac{\pi}{4}$, pour lequel $2a=\frac{\pi}{2}$ et $\sin\frac{\pi}{2}=1$.

> **Conclusion.** La valeur cherchée est $\boxed{1}$.`,
    r`**Étape 1 — Partir de la formule de duplication.**
On sait que $\cos 2a=2\cos^2 a-1$.

**Étape 2 — Isoler $\cos^2 a$.**
En ajoutant $1$ puis en divisant par $2$, on obtient $2\cos^2 a=1+\cos 2a$, puis $\cos^2 a=\frac{1+\cos 2a}{2}$.

**Étape 3 — Éliminer les distracteurs.**
B est la formule de $\sin^2 a$, C est incorrecte par le facteur $2$ et D utilise $\cos a$ au lieu de $\cos 2a$. A est correcte. Pour $a=0$, on obtient bien $1=\frac{1+1}{2}$.

> **Conclusion.** La bonne réponse est la proposition A : « $\frac{1+\cos 2a}{2}$ ».`,
    r`**Étape 1 — Choisir la formule adaptée.**
On connaît $\sin a$. On utilise donc $\cos 2a=1-2\sin^2 a$.

**Étape 2 — Calculer.**
Avec $\sin a=\frac12$, on obtient $\cos 2a=1-2\times\left(\frac12\right)^2=1-2\times\frac14=1-\frac12=\frac12$.

**Étape 3 — Conclure.**
La valeur cherchée est $\frac12=0{,}5$. On peut vérifier que si $a=\frac{\pi}{6}$, alors $2a=\frac{\pi}{3}$ et $\cos\frac{\pi}{3}=\frac12$.

> **Conclusion.** La valeur cherchée est $\boxed{0{,}5}$.`,
    r`**Étape 1 — Partir de la formule de duplication.**
On sait que $\cos 2a=1-2\sin^2 a$.

**Étape 2 — Isoler $\sin^2 a$.**
On obtient $2\sin^2 a=1-\cos 2a$, donc $\sin^2 a=\frac{1-\cos 2a}{2}$.

**Étape 3 — Éliminer les distracteurs.**
A est la formule de $\cos^2 a$, C est l'opposé de la bonne expression et D utilise $\cos a$ au lieu de $\cos 2a$. B est correcte. Pour $a=0$, on obtient $0=\frac{1-1}{2}$.

> **Conclusion.** La bonne réponse est la proposition B : « $\frac{1-\cos 2a}{2}$ ».`,
    r`**Étape 1 — Exprimer la tangente.**
Pour $\cos x\ne 0$, on a $\tan x=\frac{\sin x}{\cos x}$, donc $\tan^2 x=\frac{\sin^2 x}{\cos^2 x}$.

**Étape 2 — Ajouter $1$.**
On obtient $1+\tan^2 x=1+\frac{\sin^2 x}{\cos^2 x}=\frac{\cos^2 x+\sin^2 x}{\cos^2 x}$.

**Étape 3 — Conclure.**
Comme $\cos^2 x+\sin^2 x=1$, on trouve $1+\tan^2 x=\frac{1}{\cos^2 x}$. L'égalité proposée est vraie. La réponse est positive. Pour $x=0$, les deux membres valent $1$.

> **Conclusion.** La réponse est « oui » : $1+\tan^2 x=\frac{1}{\cos^2 x}$ lorsque $\cos x\ne 0$.`,
    r`**Étape 1 — Vérifier A.**
A est fausse : on sait que $\sin 2a=2\sin a\cos a$, et non $2\sin^2 a$. Pour $a=\frac{\pi}{4}$, $\sin 2a=1$ alors que $2\sin^2 a=1$ seulement dans ce cas particulier ; pour $a=\frac{\pi}{6}$, $2\sin^2 a=\frac12$ et $\sin 2a=\frac{\sqrt3}{2}$.

**Étape 2 — Vérifier B, C et D.**
B et C sont les formules de linéarisation : vraies. D est l'identité $1+\tan^2 x=\frac{1}{\cos^2 x}$ : vraie pour $\cos x\ne 0$.

**Étape 3 — Conclure.**
Les formules B, C et D sont vraies, A est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition B : « $\cos^2 a=\frac{1+\cos 2a}{2}$ », la proposition C : « $\sin^2 a=\frac{1-\cos 2a}{2}$ » et la proposition D : « $1+\tan^2 x=\frac{1}{\cos^2 x}$ ».`,
    r`**Étape 1 — Reconnaître le sinus double.**
L'expression $2\sin\frac{\pi}{12}\cos\frac{\pi}{12}$ est de la forme $2\sin a\cos a$ avec $a=\frac{\pi}{12}$. Elle vaut donc $\sin 2a=\sin\frac{\pi}{6}$.

**Étape 2 — Calculer.**
On sait que $\sin\frac{\pi}{6}=\frac12$.

**Étape 3 — Éliminer les distracteurs.**
A, B et C ne correspondent pas à cette valeur. D est correcte. On peut vérifier que $\frac{\pi}{12}$ est un angle aigu et que le résultat est bien compris entre $0$ et $1$.

> **Conclusion.** La bonne réponse est la proposition D : « $\frac12$ ».`,
    r`**Étape 1 — Reconnaître $\cos 2a$.**
L'expression $2\cos^2\frac{\pi}{6}-1$ est de la forme $2\cos^2 a-1$ avec $a=\frac{\pi}{6}$. Elle vaut donc $\cos 2a=\cos\frac{\pi}{3}$.

**Étape 2 — Calculer.**
On sait que $\cos\frac{\pi}{3}=\frac12$.

**Étape 3 — Conclure.**
La valeur cherchée est $\frac12=0{,}5$. On peut vérifier directement : $2\times\left(\frac{\sqrt3}{2}\right)^2-1=2\times\frac34-1=\frac32-1=\frac12$.

> **Conclusion.** La valeur cherchée est $\boxed{0{,}5}$.`,
    r`**Étape 1 — Se souvenir de la formule produit-somme.**
Pour tous réels $a$ et $b$, on a $\sin a\cos b=\frac{\sin(a+b)+\sin(a-b)}{2}$.

**Étape 2 — Identifier la proposition.**
Cette formule correspond à la proposition C. A a un signe $-$ incorrect, B est la formule de $\cos a\cos b$ et D celle de $\sin a\sin b$.

**Étape 3 — Vérifier sur un exemple.**
Pour $a=b=\frac{\pi}{6}$, le membre de gauche vaut $\frac12\times\frac{\sqrt3}{2}=\frac{\sqrt3}{4}$. Le membre de droite vaut $\frac{\sin(\pi/3)+\sin 0}{2}=\frac{\sqrt3/2}{2}=\frac{\sqrt3}{4}$.

> **Conclusion.** La bonne réponse est la proposition C : « $\frac{\sin(a+b)+\sin(a-b)}{2}$ ».`,
    r`**Étape 1 — Écrire $\tan 2a$ avec sinus et cosinus.**
On a $\tan 2a=\frac{\sin 2a}{\cos 2a}=\frac{2\sin a\cos a}{\cos^2 a-\sin^2 a}$.

**Étape 2 — Diviser par $\cos^2 a$.**
En supposant $\cos a\ne 0$ et $1-\tan^2 a\ne 0$, on obtient $\tan 2a=\frac{2\tan a}{1-\tan^2 a}$.

**Étape 3 — Conclure.**
L'égalité proposée est vraie lorsque les expressions sont définies. La réponse est positive. Pour $a=\frac{\pi}{6}$, $\tan 2a=\tan\frac{\pi}{3}=\sqrt3$ et $\frac{2/\sqrt3}{1-1/3}=\frac{2/\sqrt3}{2/3}=\sqrt3$.

> **Conclusion.** La réponse est « oui » : $\tan 2a=\frac{2\tan a}{1-\tan^2 a}$ lorsque les expressions sont définies.`,
    r`**Étape 1 — Vérifier A, B et D.**
A est la formule de $\cos a\cos b$ : vraie. B est la formule de $\sin a\sin b$ : vraie. D est la formule du sinus double : vraie.

**Étape 2 — Réfuter C.**
C est fausse : la formule correcte est $\sin a\cos b=\frac{\sin(a+b)+\sin(a-b)}{2}$. Le signe $-$ entre les deux sinus correspondrait à l'opposé du produit.

**Étape 3 — Conclure.**
Les formules A, B et D sont vraies, C est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $\cos a\cos b=\frac{\cos(a-b)+\cos(a+b)}{2}$ », la proposition B : « $\sin a\sin b=\frac{\cos(a-b)-\cos(a+b)}{2}$ » et la proposition D : « $\sin 2a=2\sin a\cos a$ ».`,
    r`**Étape 1 — Reconnaître $\cos 2a$.**
L'expression entre parenthèses est $\cos^2\frac{\pi}{12}-\sin^2\frac{\pi}{12}$, qui vaut $\cos\frac{\pi}{6}$.

**Étape 2 — Élever au carré.**
On obtient donc $\left(\cos\frac{\pi}{6}\right)^2=\left(\frac{\sqrt3}{2}\right)^2=\frac34$.

**Étape 3 — Conclure.**
La valeur cherchée est $\frac34=0{,}75$. On peut vérifier que $\cos\frac{\pi}{6}=\frac{\sqrt3}{2}\approx 0{,}866$, dont le carré vaut bien $0{,}75$.

> **Conclusion.** La valeur cherchée est $\boxed{0{,}75}$.`,
    r`**Étape 1 — Choisir la formule de duplication.**
On connaît $\cos a$ et $\sin a$. On peut utiliser $\cos 2a=\cos^2 a-\sin^2 a$ ou $\cos 2a=2\cos^2 a-1$.

**Étape 2 — Calculer.**
Avec $\cos a=\frac35$ et $\sin a=\frac45$, on obtient $\cos 2a=\frac{9}{25}-\frac{16}{25}=-\frac{7}{25}$.

**Étape 3 — Conclure.**
La valeur exacte est $-\frac{7}{25}=-0{,}28$. On peut vérifier avec l'autre formule : $2\times\frac{9}{25}-1=\frac{18}{25}-\frac{25}{25}=-\frac{7}{25}$.

> **Conclusion.** La valeur cherchée est $\boxed{-0{,}28}$.`,
    r`**Étape 1 — Appliquer la formule de la tangente double.**
On a $\tan 2a=\frac{2\tan a}{1-\tan^2 a}$.

**Étape 2 — Remplacer par la valeur.**
Avec $\tan a=\frac12$, on obtient $\tan 2a=\frac{2\times\frac12}{1-\left(\frac12\right)^2}=\frac{1}{1-\frac14}=\frac{1}{3/4}=\frac43$.

**Étape 3 — Éliminer les distracteurs.**
B, C et D ne correspondent pas à ce quotient. A est correcte. Le dénominateur $1-\tan^2 a=\frac34$ est non nul, donc la formule s'applique.

> **Conclusion.** La bonne réponse est la proposition A : « $\frac43$ ».`,
    r`**Étape 1 — Appliquer la formule du sinus double.**
On a $\sin 2a=2\sin a\cos a$.

**Étape 2 — Calculer.**
Avec $\sin a=\frac12$ et $\cos a=\frac{\sqrt3}{2}$, on obtient $\sin 2a=2\times\frac12\times\frac{\sqrt3}{2}=\frac{\sqrt3}{2}$.

**Étape 3 — Conclure.**
L'égalité proposée est vraie. La réponse est positive. Cela correspond à $a=\frac{\pi}{6}$ ou $a=\frac{\pi}{3}$, pour lesquels $2a$ vaut $\frac{\pi}{3}$ ou $\frac{2\pi}{3}$, de même sinus $\frac{\sqrt3}{2}$.

> **Conclusion.** La réponse est « oui » : $\sin 2a=2\sin a\cos a=\frac{\sqrt3}{2}$.`,
    r`**Étape 1 — Vérifier A, C et D.**
A : $\cos 2a=2\cos^2 a-1=2\times\frac14-1=-\frac12$ : vraie. C : $\sin^2 a=1-\cos^2 a=1-\frac14=\frac34$ : vraie. D : $1+\tan^2 a=\frac{1}{\cos^2 a}=\frac{1}{1/4}=4$ : vraie.

**Étape 2 — Réfuter B.**
B est fausse : $\cos^2 a=\left(\frac12\right)^2=\frac14$ et non $\frac34$. La valeur $\frac34$ est celle de $\sin^2 a$.

**Étape 3 — Conclure.**
Les affirmations A, C et D sont vraies, B est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $\cos 2a=-\frac12$ », la proposition C : « $\sin^2 a=\frac34$ » et la proposition D : « $1+\tan^2 a=4$ ».`,
    r`**Étape 1 — Exprimer $\cos 2a$.**
On a $\cos 2a=2\cos^2 a-1$. Avec $\cos a=\frac23$, on obtient $\cos 2a=2\times\frac49-1=\frac89-\frac99=-\frac19$.

**Étape 2 — Exprimer $\sin^2 a$.**
On a $\sin^2 a=1-\cos^2 a=1-\frac49=\frac59$, donc $2\sin^2 a=\frac{10}{9}$.

**Étape 3 — Additionner et conclure.**
Ainsi $\cos 2a+2\sin^2 a=-\frac19+\frac{10}{9}=\frac99=1$. On pouvait aussi remarquer directement que $\cos 2a+2\sin^2 a=2\cos^2 a-1+2(1-\cos^2 a)=1$.

> **Conclusion.** La valeur cherchée est $\boxed{1}$.`,
  ],
  "1re-trigonometrie-p10-s6": [
    r`**Étape 1 — Identifier $a$ et $b$.**
Dans $3\cos x+4\sin x$, on a $a=3$ et $b=4$.

**Étape 2 — Appliquer la formule de l'amplitude.**
On sait que $R=\sqrt{a^2+b^2}$. Donc $R=\sqrt{3^2+4^2}=\sqrt{9+16}=\sqrt{25}=5$.

**Étape 3 — Conclure.**
L'amplitude vaut $R=5$. On peut vérifier que $3^2+4^2=5^2$, ce qui correspond au triplet pythagoricien classique. De plus, $\cos\varphi=\frac35$ et $\sin\varphi=\frac45$, donc $\varphi$ est bien défini.

> **Conclusion.** La valeur cherchée est $\boxed{5}$.`,
    r`**Étape 1 — Rappeler la forme linéaire.**
Toute expression $a\cos x+b\sin x$ peut s'écrire $R\cos(x-\varphi)$ avec $R=\sqrt{a^2+b^2}$.

**Étape 2 — Identifier la proposition.**
Cette formule correspond à la proposition D. A est le carré de $R$, B est une somme de valeurs absolues et C n'a pas de sens si $a^2<b^2$.

**Étape 3 — Vérifier sur un exemple.**
Pour $a=3$ et $b=4$, on obtient $R=\sqrt{9+16}=5$. La formule est donc cohérente.

> **Conclusion.** La bonne réponse est la proposition D : « $\sqrt{a^2+b^2}$ ».`,
    r`**Étape 1 — Calculer l'amplitude.**
Pour $\cos x+\sin x$, on a $a=1$ et $b=1$, donc $R=\sqrt{1^2+1^2}=\sqrt2$.

**Étape 2 — Déterminer $\varphi$.**
On cherche $\varphi$ tel que $\cos\varphi=\frac{a}{R}=\frac{1}{\sqrt2}=\frac{\sqrt2}{2}$ et $\sin\varphi=\frac{b}{R}=\frac{\sqrt2}{2}$. Ainsi $\varphi=\frac{\pi}{4}$ convient.

**Étape 3 — Conclure.**
On a bien $\cos x+\sin x=\sqrt2\cos\left(x-\frac{\pi}{4}\right)$. La réponse est positive. Pour $x=0$, les deux membres valent $1$.

> **Conclusion.** La réponse est « oui » : $\cos x+\sin x=\sqrt2\cos\left(x-\frac{\pi}{4}\right)$.`,
    r`**Étape 1 — Identifier $a$ et $b$.**
Dans $5\cos x+12\sin x$, on a $a=5$ et $b=12$.

**Étape 2 — Calculer $R$.**
On obtient $R=\sqrt{5^2+12^2}=\sqrt{25+144}=\sqrt{169}=13$.

**Étape 3 — Conclure.**
L'amplitude vaut $R=13$. On peut vérifier que $5^2+12^2=25+144=169=13^2$, ce qui confirme le calcul. On a alors $\cos\varphi=\frac{5}{13}$ et $\sin\varphi=\frac{12}{13}$, valeurs compatibles avec un angle du premier quadrant.

> **Conclusion.** La valeur cherchée est $\boxed{13}$.`,
    r`**Étape 1 — Développer $R\cos(x-\varphi)$.**
On a $R\cos(x-\varphi)=R(\cos x\cos\varphi+\sin x\sin\varphi)=R\cos\varphi\cos x+R\sin\varphi\sin x$.

**Étape 2 — Identifier les coefficients.**
En comparant avec $a\cos x+b\sin x$, on obtient $R\cos\varphi=a$ et $R\sin\varphi=b$. Donc $\cos\varphi=\frac{a}{R}$ et $\sin\varphi=\frac{b}{R}$.

**Étape 3 — Éliminer les distracteurs.**
A est $\sin\varphi$, C est l'inverse de $\cos\varphi$, D a un signe incorrect. B est correcte.

> **Conclusion.** La bonne réponse est la proposition B : « $\frac{a}{R}$ ».`,
    r`**Étape 1 — Utiliser la formule de $R$.**
On sait que $R=\sqrt{a^2+b^2}$ pour l'expression $a\cos x+b\sin x$.

**Étape 2 — Calculer $R^2$.**
Avec $a=1$ et $b=2$, on obtient $R^2=1^2+2^2=1+4=5$.

**Étape 3 — Conclure.**
La valeur demandée est $5$. On peut vérifier que $R=\sqrt5$, mais c'est bien $R^2$ qui est demandé ici. Pour $x=0$, l'expression vaut $1$ et $R\cos(-\varphi)=R\cos\varphi=1$.

> **Conclusion.** La valeur cherchée est $\boxed{5}$.`,
    r`**Étape 1 — Réécrire le membre de gauche.**
On écrit $a\cos x+b\sin x=R\cos(x-\varphi)$ avec $R=\sqrt{a^2+b^2}$. L'équation devient $R\cos(x-\varphi)=c$.

**Étape 2 — Étudier les solutions.**
Le cosinus prend toutes les valeurs de $[-1\,;\,1]$. L'équation $\cos(x-\varphi)=\frac{c}{R}$ possède donc des solutions si et seulement si $\left|\frac{c}{R}\right|\le 1$, soit $c^2\le R^2=a^2+b^2$.

**Étape 3 — Éliminer les distracteurs.**
B est la condition opposée, C est insuffisante et D est un cas particulier. A est correcte.

> **Conclusion.** La bonne réponse est la proposition A : « $c^2\le a^2+b^2$ ».`,
    r`**Étape 1 — Calculer l'amplitude.**
Pour $\cos x+\sin x$, on a $R=\sqrt{1^2+1^2}=\sqrt2$.

**Étape 2 — Comparer $c$ à $R$.**
L'équation est de la forme $R\cos(x-\varphi)=2$. Or $2>\sqrt2$, donc $\frac{2}{\sqrt2}=\sqrt2>1$, ce qui est impossible pour un cosinus.

**Étape 3 — Conclure.**
L'équation n'a donc aucune solution. La réponse est négative. On peut aussi vérifier la condition $c^2\le a^2+b^2$ : ici $4>2$.

> **Conclusion.** La réponse est « non » : l'équation $\cos x+\sin x=2$ n'a aucune solution.`,
    r`**Étape 1 — Vérifier A, B et C.**
A : $R=\sqrt{3^2+4^2}=5$ : vraie. B : en développant $R\cos(x-\varphi)$, on obtient $R\cos\varphi\cos x+R\sin\varphi\sin x$, donc $\cos\varphi=\frac{a}{R}$ : vraie. C : de même, $\sin\varphi=\frac{b}{R}$ : vraie.

**Étape 2 — Réfuter D.**
D est fausse : $\cos x+\sin x=1$ possède des solutions, par exemple $x=0$ et $x=\frac{\pi}{2}$. La condition $c^2\le a^2+b^2$ donne ici $1\le 2$, qui est vérifiée.

**Étape 3 — Conclure.**
Les affirmations A, B et C sont vraies, D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « si $a=3$ et $b=4$, alors $R=5$ », la proposition B : « $a\cos x+b\sin x=R\cos(x-\varphi)$ avec $\cos\varphi=\frac{a}{R}$ » et la proposition C : « dans cette écriture, $\sin\varphi=\frac{b}{R}$ ».`,
    r`**Étape 1 — Calculer l'amplitude.**
Pour $3\cos x+4\sin x$, on a $R=\sqrt{3^2+4^2}=5$.

**Étape 2 — Appliquer la condition d'existence.**
L'équation $3\cos x+4\sin x=6$ équivaut à $5\cos(x-\varphi)=6$. Comme $6>5$, le cosinus devrait valoir $\frac65>1$, ce qui est impossible.

**Étape 3 — Éliminer les distracteurs.**
A, B et D supposent l'existence de solutions. C est correcte. On peut aussi vérifier que $c^2=36>25=a^2+b^2$.

> **Conclusion.** La bonne réponse est la proposition C : « n'a aucune solution ».`,
    r`**Étape 1 — Identifier $a$ et $b$.**
Dans $\sqrt3\cos x+\sin x$, on a $a=\sqrt3$ et $b=1$.

**Étape 2 — Calculer $R$.**
On obtient $R=\sqrt{(\sqrt3)^2+1^2}=\sqrt{3+1}=\sqrt4=2$.

**Étape 3 — Conclure.**
L'amplitude vaut $R=2$. On peut vérifier que $\cos\varphi=\frac{\sqrt3}{2}$ et $\sin\varphi=\frac12$, donc $\varphi=\frac{\pi}{6}$ convient. Ainsi $\sqrt3\cos x+\sin x=2\cos\left(x-\frac{\pi}{6}\right)$, ce qui confirme l'amplitude.

> **Conclusion.** La valeur cherchée est $\boxed{2}$.`,
    r`**Étape 1 — Calculer $R$ et $\varphi$.**
On a $R=\sqrt{(\sqrt3)^2+1^2}=2$. De plus $\cos\varphi=\frac{\sqrt3}{2}$ et $\sin\varphi=\frac12$, donc $\varphi=\frac{\pi}{6}$ convient.

**Étape 2 — Écrire la forme linéaire.**
Ainsi $\sqrt3\cos x+\sin x=2\cos\left(x-\frac{\pi}{6}\right)$.

**Étape 3 — Éliminer les distracteurs.**
A a un signe incorrect dans l'angle, B omet le facteur $2$, C utilise une amplitude $\sqrt2$ incorrecte. D est correcte. Pour $x=0$, on obtient $\sqrt3$ et $2\cos\frac{\pi}{6}=2\times\frac{\sqrt3}{2}=\sqrt3$.

> **Conclusion.** La bonne réponse est la proposition D : « $2\cos\left(x-\frac{\pi}{6}\right)$ ».`,
    r`**Étape 1 — Réécrire l'équation.**
On a $\sqrt3\cos x+\sin x=2\cos\left(x-\frac{\pi}{6}\right)$. L'équation devient donc $2\cos\left(x-\frac{\pi}{6}\right)=2$, soit $\cos\left(x-\frac{\pi}{6}\right)=1$.

**Étape 2 — Résoudre.**
On obtient $x-\frac{\pi}{6}=2k\pi$, donc $x=\frac{\pi}{6}+2k\pi$, $k\in\mathbb{Z}$.

**Étape 3 — Conclure.**
Il existe donc des solutions, par exemple $x=\frac{\pi}{6}$. La réponse est positive. On peut vérifier que $\sqrt3\cos\frac{\pi}{6}+\sin\frac{\pi}{6}=\sqrt3\times\frac{\sqrt3}{2}+\frac12=\frac32+\frac12=2$.

> **Conclusion.** La réponse est « oui » : l'équation admet les solutions $x=\frac{\pi}{6}+2k\pi$.`,
    r`**Étape 1 — Vérifier A, B et D.**
A : $R=\sqrt{3^2+4^2}=5$ : vraie. B : $f(x)=5$ équivaut à $5\cos(x-\varphi)=5$, soit $\cos(x-\varphi)=1$, qui a des solutions : vraie. D : on a $\cos\varphi=\frac{a}{R}=\frac35$ et $\sin\varphi=\frac{b}{R}=\frac45$ : vraie.

**Étape 2 — Réfuter C.**
C est fausse : $f(x)=6$ équivaut à $\cos(x-\varphi)=\frac65>1$, ce qui est impossible. La condition $c^2\le a^2+b^2$ donne $36>25$.

**Étape 3 — Conclure.**
Les affirmations A, B et D sont vraies, C est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $R=5$ », la proposition B : « l'équation $f(x)=5$ admet des solutions » et la proposition D : « $f(x)=5\cos(x-\varphi)$ avec $\cos\varphi=\frac35$ et $\sin\varphi=\frac45$ ».`,
    r`**Étape 1 — Réécrire l'équation.**
On a $3\cos x+4\sin x=5\cos(x-\varphi)$ avec $\cos\varphi=\frac35$ et $\sin\varphi=\frac45$. L'équation devient $5\cos(x-\varphi)=5$, soit $\cos(x-\varphi)=1$.

**Étape 2 — Résoudre dans $[0\,;\,2\pi[$.**
On a $x-\varphi=2k\pi$, donc $x=\varphi+2k\pi$. Il y a exactement une solution dans $[0\,;\,2\pi[$ : $x=\varphi$.

**Étape 3 — Conclure.**
Le nombre de solutions est donc $1$. On peut vérifier que le maximum de $3\cos x+4\sin x$ vaut $5$ et n'est atteint qu'une fois par période.

> **Conclusion.** Le nombre de solutions est $\boxed{1}$.`,
    r`**Étape 1 — Réécrire le membre de gauche.**
Pour $\cos x-\sqrt3\sin x$, on a $a=1$ et $b=-\sqrt3$, donc $R=\sqrt{1+3}=2$. On peut écrire $\cos x-\sqrt3\sin x=2\cos\left(x+\frac{\pi}{3}\right)$.

**Étape 2 — Résoudre l'équation.**
L'équation devient $2\cos\left(x+\frac{\pi}{3}\right)=1$, donc $\cos\left(x+\frac{\pi}{3}\right)=\frac12$. Ainsi $x+\frac{\pi}{3}=\frac{\pi}{3}+2k\pi$ ou $x+\frac{\pi}{3}=-\frac{\pi}{3}+2k\pi$.

**Étape 3 — Sélectionner dans $[0\,;\,2\pi[$.**
La première famille donne $x=2k\pi$, soit $x=0$ dans l'intervalle. La seconde donne $x=-\frac{2\pi}{3}+2k\pi$, soit $x=\frac{4\pi}{3}$ pour $k=1$. Il y a donc deux solutions.

> **Conclusion.** Le nombre de solutions est $\boxed{2}$.`,
    r`**Étape 1 — Calculer l'amplitude.**
Pour $2\cos x+2\sin x$, on a $R=\sqrt{2^2+2^2}=\sqrt8=2\sqrt2$. On peut écrire $2\cos x+2\sin x=2\sqrt2\cos\left(x-\frac{\pi}{4}\right)$.

**Étape 2 — Analyser l'équation.**
L'équation devient $2\sqrt2\cos\left(x-\frac{\pi}{4}\right)=1$, soit $\cos\left(x-\frac{\pi}{4}\right)=\frac{1}{2\sqrt2}$.

**Étape 3 — Compter les solutions.**
Comme $0<\frac{1}{2\sqrt2}<1$, l'équation $\cos u=c$ possède exactement deux solutions dans un intervalle de longueur $2\pi$. Il y a donc deux solutions dans $[0\,;\,2\pi[$.

> **Conclusion.** La bonne réponse est la proposition B : « $2$ ».`,
    r`**Étape 1 — Calculer l'amplitude.**
Pour $5\cos x+12\sin x$, on a $R=\sqrt{5^2+12^2}=\sqrt{169}=13$.

**Étape 2 — Appliquer la condition d'existence.**
L'équation $5\cos x+12\sin x=13$ équivaut à $13\cos(x-\varphi)=13$, soit $\cos(x-\varphi)=1$. La condition $c^2\le a^2+b^2$ est vérifiée avec égalité : $13^2=169$.

**Étape 3 — Conclure.**
Il existe donc des solutions, par exemple $x=\varphi$ où $\varphi$ vérifie $\cos\varphi=\frac{5}{13}$ et $\sin\varphi=\frac{12}{13}$. La réponse est positive.

> **Conclusion.** La réponse est « oui » : l'équation $5\cos x+12\sin x=13$ possède des solutions.`,
    r`**Étape 1 — Vérifier A, C et D.**
A : $3\cos x+4\sin x=5$ équivaut à $\cos(x-\varphi)=1$, donc admet des solutions : vraie. C : $c=6$ donne $36>25$, donc aucune solution : vraie. D : $3\cos x+4\sin x=0$ équivaut à $\cos(x-\varphi)=0$, qui a exactement deux solutions dans $[0\,;\,2\pi[$ : vraie.

**Étape 2 — Réfuter B.**
B est fausse : l'équation $3\cos x+4\sin x=5$ équivaut à $\cos(x-\varphi)=1$, qui n'a qu'une seule solution par période, $x=\varphi$. Il n'y en a donc pas deux dans $[0\,;\,2\pi[$.

**Étape 3 — Conclure.**
Les affirmations A, C et D sont vraies, B est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « l'équation $3\cos x+4\sin x=5$ admet une solution », la proposition C : « l'équation $3\cos x+4\sin x=6$ n'admet aucune solution » et la proposition D : « l'équation $3\cos x+4\sin x=0$ admet deux solutions dans $[0\,;\,2\pi[$ ».`,
    r`**Étape 1 — Calculer $R$.**
Pour $2\cos x+2\sin x$, on a $R=\sqrt{2^2+2^2}=2\sqrt2$.

**Étape 2 — Déterminer $\varphi$.**
On doit avoir $\cos\varphi=\frac{a}{R}=\frac{2}{2\sqrt2}=\frac{\sqrt2}{2}$ et $\sin\varphi=\frac{b}{R}=\frac{2}{2\sqrt2}=\frac{\sqrt2}{2}$. Dans $[0\,;\,2\pi[$, l'angle vérifiant ces deux conditions est $\varphi=\frac{\pi}{4}$.

**Étape 3 — Conclure.**
On a donc $\frac{\varphi}{\pi}=\frac14=0{,}25$. On peut vérifier que $2\cos x+2\sin x=2\sqrt2\cos\left(x-\frac{\pi}{4}\right)$.

> **Conclusion.** La valeur cherchée est $\boxed{0{,}25}$.`,
  ],
  "1re-trigonometrie-p10-s7": [
    r`**Étape 1 — Dériver la fonction sinus.**
Pour tout réel $x$, la dérivée de $\sin x$ est $\cos x$.

**Étape 2 — Évaluer en $0$.**
On remplace $x$ par $0$ : la dérivée vaut $\cos 0=1$.

**Étape 3 — Conclure.**
La valeur cherchée est $1$. On peut relier ce résultat à la limite $\lim_{h\to 0}\frac{\sin h}{h}=1$, qui est la définition du nombre dérivé en $0$. Le coefficient directeur de la tangente à la courbe de $\sin$ à l'origine vaut donc $1$.

> **Conclusion.** La valeur cherchée est $\boxed{1}$.`,
    r`**Étape 1 — Rappeler la formule de dérivation.**
Pour tout réel $x$, la dérivée de $\cos x$ est $-\sin x$.

**Étape 2 — Identifier la proposition.**
Cette expression correspond à la proposition A. B est l'opposé, C est la dérivée de $\sin x$ et D n'est pas correcte.

**Étape 3 — Vérifier sur un exemple.**
En $x=0$, la dérivée de $\cos$ vaut $-\sin 0=0$, ce qui correspond à une tangente horizontale au sommet de la courbe.

> **Conclusion.** La bonne réponse est la proposition A : « $-\sin x$ ».`,
    r`**Étape 1 — Énoncer la limite de référence.**
Le formulaire donne $\lim_{h\to 0}\frac{\sin h}{h}=1$.

**Étape 2 — Vérifier la cohérence.**
Ce résultat traduit le fait que la dérivée de $\sin$ en $0$ vaut $\cos 0=1$. Le quotient $\frac{\sin h}{h}$ est proche de $1$ lorsque $h$ est proche de $0$.

**Étape 3 — Conclure.**
L'égalité proposée est vraie. La réponse est positive. On peut vérifier numériquement avec $h=0{,}01$ : $\frac{\sin 0{,}01}{0{,}01}\approx 0{,}99998$.

> **Conclusion.** La réponse est « oui » : $\lim_{h\to 0}\frac{\sin h}{h}=1$.`,
    r`**Étape 1 — Dériver la fonction cosinus.**
Pour tout réel $x$, la dérivée de $\cos x$ est $-\sin x$.

**Étape 2 — Évaluer en $\frac{\pi}{2}$.**
On obtient $-\sin\frac{\pi}{2}=-1$.

**Étape 3 — Conclure.**
La valeur cherchée est $-1$. On peut vérifier que la courbe de $\cos$ descend en $x=\frac{\pi}{2}$, d'où une pente négative. Le coefficient directeur de la tangente en ce point est donc bien $-1$.

> **Conclusion.** La valeur cherchée est $\boxed{-1}$.`,
    r`**Étape 1 — Utiliser la limite de référence.**
Le formulaire donne $\lim_{h\to 0}\frac{\cos h-1}{h}=0$.

**Étape 2 — Identifier la proposition.**
Cette limite correspond à la proposition C. Les propositions A et B sont fausses, et D n'a pas de sens puisque le quotient est proche de $0$.

**Étape 3 — Vérifier la cohérence.**
Ce résultat traduit le fait que la dérivée de $\cos$ en $0$ vaut $-\sin 0=0$. La tangente à la courbe de $\cos$ en $0$ est horizontale.

> **Conclusion.** La bonne réponse est la proposition C : « $0$ ».`,
    r`**Étape 1 — Dériver la fonction.**
On a $f'(x)=2\cos x-3\sin x$, en utilisant les dérivées de $\sin$ et $\cos$.

**Étape 2 — Évaluer en $0$.**
On obtient $f'(0)=2\cos 0-3\sin 0=2\times 1-3\times 0=2$.

**Étape 3 — Conclure.**
La valeur cherchée est $2$. On peut vérifier que le terme $3\cos x$ a une dérivée nulle en $0$, car $-\sin 0=0$. Seul le terme $2\sin x$ contribue donc à la dérivée en $0$, avec $2\cos 0=2$.

> **Conclusion.** La valeur cherchée est $\boxed{2}$.`,
    r`**Étape 1 — Connaître la valeur exacte.**
Le formulaire donne $\cos\frac{\pi}{12}=\frac{\sqrt6+\sqrt2}{4}$.

**Étape 2 — Identifier la proposition.**
Cette valeur correspond à la proposition C. A est $\sin\frac{\pi}{12}$, B omet le dénominateur $4$ et D est négative.

**Étape 3 — Vérifier la cohérence.**
Numériquement, $\frac{\sqrt6+\sqrt2}{4}\approx\frac{2{,}449+1{,}414}{4}\approx 0{,}966$, ce qui est proche de $1$, comme attendu pour un angle de $15^\circ$.

> **Conclusion.** La bonne réponse est la proposition C : « $\frac{\sqrt6+\sqrt2}{4}$ ».`,
    r`**Étape 1 — Énoncer la valeur exacte.**
Le formulaire donne $\cos\frac{\pi}{5}=\frac{1+\sqrt5}{4}$.

**Étape 2 — Vérifier la cohérence.**
L'angle $\frac{\pi}{5}$ correspond à $36^\circ$, et son cosinus est bien compris entre $0$ et $1$. Numériquement, $\frac{1+\sqrt5}{4}\approx 0{,}809$.

**Étape 3 — Conclure.**
L'égalité proposée est vraie. La réponse est positive. On peut vérifier que $0{,}809^2+0{,}588^2\approx 1$, ce qui est cohérent avec l'identité fondamentale.

> **Conclusion.** La réponse est « oui » : $\cos\frac{\pi}{5}=\frac{1+\sqrt5}{4}$.`,
    r`**Étape 1 — Vérifier B, C et D.**
B est la valeur exacte de $\cos\frac{\pi}{12}$ : vraie. C est la valeur exacte de $\sin\frac{\pi}{12}$ : vraie. D est la valeur exacte de $\cos\frac{\pi}{5}$ : vraie.

**Étape 2 — Réfuter A.**
A est fausse : $\sin\frac{\pi}{12}=\frac{\sqrt6-\sqrt2}{4}$, avec un signe $-$ et non un signe $+$. La valeur $\frac{\sqrt6+\sqrt2}{4}$ est celle du cosinus.

**Étape 3 — Conclure.**
Les égalités B, C et D sont exactes, A est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition B : « $\cos\frac{\pi}{12}=\frac{\sqrt6+\sqrt2}{4}$ », la proposition C : « $\sin\frac{\pi}{12}=\frac{\sqrt6-\sqrt2}{4}$ » et la proposition D : « $\cos\frac{\pi}{5}=\frac{1+\sqrt5}{4}$ ».`,
    r`**Étape 1 — Appliquer la règle du produit.**
Si $f(x)=x\sin x$, alors $f$ est le produit de $u(x)=x$ et $v(x)=\sin x$. On a $u'(x)=1$ et $v'(x)=\cos x$.

**Étape 2 — Dériver.**
Donc $f'(x)=u'(x)v(x)+u(x)v'(x)=1\times\sin x+x\times\cos x=\sin x+x\cos x$.

**Étape 3 — Éliminer les distracteurs.**
A oublie le terme $x\cos x$, C oublie $\sin x$, D a un signe incorrect. B est correcte. En $x=0$, on obtient $f'(0)=0$, ce qui est cohérent.

> **Conclusion.** La bonne réponse est la proposition B : « $\sin x+x\cos x$ ».`,
    r`**Étape 1 — Faire apparaître le quotient de référence.**
On écrit $\frac{\sin(3h)}{h}=3\times\frac{\sin(3h)}{3h}$.

**Étape 2 — Passer à la limite.**
Lorsque $h$ tend vers $0$, le réel $u=3h$ tend aussi vers $0$, donc $\frac{\sin(3h)}{3h}=\frac{\sin u}{u}$ tend vers $1$. Ainsi le quotient tend vers $3\times 1=3$.

**Étape 3 — Conclure.**
La limite cherchée est $3$. On peut vérifier que le facteur $3$ vient de la dérivée intérieure de la fonction $h\mapsto\sin(3h)$.

> **Conclusion.** La valeur cherchée est $\boxed{3}$.`,
    r`**Étape 1 — Utiliser l'identité $\cos x-1=-2\sin^2\frac{x}{2}$.**
On a $\frac{\cos x-1}{x^2}=-2\frac{\sin^2(x/2)}{x^2}$.

**Étape 2 — Faire apparaître le quotient de référence.**
Or $\frac{\sin(x/2)}{x}=\frac12\times\frac{\sin(x/2)}{x/2}$, qui tend vers $\frac12$ quand $x$ tend vers $0$. Donc le carré tend vers $\frac14$, et la limite vaut $-2\times\frac14=-\frac12$.

**Étape 3 — Éliminer les distracteurs.**
A, B et C ne correspondent pas à ce calcul. D est correcte. On peut aussi écrire $\cos x-1\sim-\frac{x^2}{2}$ au voisinage de $0$.

> **Conclusion.** La bonne réponse est la proposition D : « $-\frac12$ ».`,
    r`**Étape 1 — Énoncer la formule de dérivation.**
Pour tout réel $x$, la dérivée de $\cos x$ est $-\sin x$.

**Étape 2 — Vérifier la cohérence.**
Cette formule traduit le fait que la fonction cosinus décroît lorsque le sinus est positif, et qu'elle croît lorsque le sinus est négatif.

**Étape 3 — Conclure.**
L'égalité proposée est vraie. La réponse est positive. En $x=0$, on obtient $-\sin 0=0$, ce qui correspond à une tangente horizontale.

> **Conclusion.** La réponse est « oui » : la dérivée de $\cos x$ est $-\sin x$.`,
    r`**Étape 1 — Vérifier A, B et D.**
A est la première limite de référence : vraie. B est la deuxième limite de référence : vraie. D est la formule de dérivation du sinus : vraie.

**Étape 2 — Réfuter C.**
C est fausse : $\lim_{h\to 0}\frac{\sin h}{h}=1$ et non $0$. Pour $h$ petit, $\sin h$ est équivalent à $h$.

**Étape 3 — Conclure.**
Les affirmations A, B et D sont vraies, C est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $\lim_{h\to 0}\frac{\sin h}{h}=1$ », la proposition B : « $\lim_{h\to 0}\frac{\cos h-1}{h}=0$ » et la proposition D : « la dérivée de $\sin x$ est $\cos x$ ».`,
    r`**Étape 1 — Dériver la fonction.**
On a $f'(x)=\cos x-\sin x$, car la dérivée de $\sin x$ est $\cos x$ et celle de $\cos x$ est $-\sin x$.

**Étape 2 — Évaluer en $\frac{\pi}{4}$.**
On obtient $f'\left(\frac{\pi}{4}\right)=\cos\frac{\pi}{4}-\sin\frac{\pi}{4}=\frac{\sqrt2}{2}-\frac{\sqrt2}{2}=0$.

**Étape 3 — Conclure.**
La valeur cherchée est $0$. On peut vérifier que $f(x)=\sqrt2\cos\left(x-\frac{\pi}{4}\right)$, fonction qui atteint son maximum en $\frac{\pi}{4}$, d'où une dérivée nulle.

> **Conclusion.** La valeur cherchée est $\boxed{0}$.`,
    r`**Étape 1 — Traiter le premier quotient.**
On a $\frac{\sin(2h)}{h}=2\times\frac{\sin(2h)}{2h}$, qui tend vers $2\times 1=2$ quand $h$ tend vers $0$.

**Étape 2 — Traiter le second quotient.**
On sait que $\frac{\cos h-1}{h}$ tend vers $0$. La différence tend donc vers $2-0=2$.

**Étape 3 — Conclure.**
La limite cherchée est $2$. On peut vérifier que ce résultat est la somme de la limite $2$ du premier terme et de l'opposé de la limite $0$ du second.

> **Conclusion.** La valeur cherchée est $\boxed{2}$.`,
    r`**Étape 1 — Reconnaître le sinus double.**
On a $\sin\frac{\pi}{12}\cos\frac{\pi}{12}=\frac12\times 2\sin\frac{\pi}{12}\cos\frac{\pi}{12}=\frac12\sin\frac{\pi}{6}$.

**Étape 2 — Calculer.**
Comme $\sin\frac{\pi}{6}=\frac12$, on obtient $\frac12\times\frac12=\frac14$.

**Étape 3 — Éliminer les distracteurs.**
A, B et D ne correspondent pas à cette valeur. C est correcte. On peut aussi utiliser les valeurs exactes : $\frac{\sqrt6+\sqrt2}{4}\times\frac{\sqrt6-\sqrt2}{4}=\frac{6-2}{16}=\frac14$.

> **Conclusion.** La bonne réponse est la proposition C : « $\frac14$ ».`,
    r`**Étape 1 — Dériver chaque terme.**
La dérivée de $\sin x$ est $\cos x$ et la dérivée de $\cos x$ est $-\sin x$.

**Étape 2 — Additionner les dérivées.**
Donc $f'(x)=\cos x+(-\sin x)=\cos x-\sin x$.

**Étape 3 — Conclure.**
L'égalité proposée est vraie. La réponse est positive. En $x=0$, on obtient $f'(0)=1$, ce qui est cohérent avec le fait que $f$ croît au voisinage de $0$.

> **Conclusion.** La réponse est « oui » : $f'(x)=\cos x-\sin x$.`,
    r`**Étape 1 — Vérifier A, B et C.**
A est la première limite de référence : vraie. B est la deuxième limite de référence : vraie. C s'obtient en écrivant $\frac{\sin(2h)}{h}=2\frac{\sin(2h)}{2h}$, de limite $2$ : vraie.

**Étape 2 — Réfuter D.**
D est fausse : $\frac{\sin h}{h^2}=\frac1h\times\frac{\sin h}{h}$ tend vers $+\infty$ quand $h$ tend vers $0$ par valeurs positives, et vers $-\infty$ par valeurs négatives. La limite n'est pas $1$.

**Étape 3 — Conclure.**
Les limites A, B et C sont vraies, D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $\lim_{h\to 0}\frac{\sin h}{h}=1$ », la proposition B : « $\lim_{h\to 0}\frac{\cos h-1}{h}=0$ » et la proposition C : « $\lim_{h\to 0}\frac{\sin(2h)}{h}=2$ ».`,
    r`**Étape 1 — Utiliser l'identité $\cos(2h)-1=-2\sin^2 h$.**
On a $\frac{\cos(2h)-1}{h^2}=-2\frac{\sin^2 h}{h^2}=-2\left(\frac{\sin h}{h}\right)^2$.

**Étape 2 — Passer à la limite.**
Comme $\frac{\sin h}{h}$ tend vers $1$ quand $h$ tend vers $0$, son carré tend vers $1$. La limite cherchée vaut donc $-2\times 1=-2$.

**Étape 3 — Conclure.**
La limite est $-2$. On peut vérifier que ce résultat est cohérent avec le développement $\cos(2h)-1\sim-\frac{(2h)^2}{2}=-2h^2$ au voisinage de $0$.

> **Conclusion.** La valeur cherchée est $\boxed{-2}$.`,
  ],
};
