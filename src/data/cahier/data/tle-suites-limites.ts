import type { CahierExerciseInput } from "../types";

/** Cahier d'entraînement — tle-suites-limites (Suites : limites et convergence). Fichier généré : ne pas modifier à la main. */
const r = String.raw;

export const bank: Record<string, CahierExerciseInput[]> = {
  "tle-suites-limites-p0-s0": [
    { title: r`Signification de la convergence`, prompt: r`Que signifie l'affirmation « la suite $(u_n)$ converge vers le réel $L$ » ?`, type: "qcm", options: [r`La suite prend la valeur $L$ à partir d'un certain rang.`, r`Les termes $u_n$ deviennent arbitrairement proches de $L$ lorsque $n$ devient assez grand.`, r`La suite est croissante et majorée par $L$.`, r`Tous les termes de la suite sont égaux à $L$.`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Seuil pour la suite inverse`, prompt: r`Soit $(u_n)$ la suite définie par $u_n=\dfrac1n$ pour $n\geq1$. Quelle est la plus petite valeur de $n$ telle que $u_n<0{,}01$ ?`, type: "numeric", answer: { type: "numeric", value: 101 }, difficulty: 1 },
    { title: r`Observer ne suffit pas à prouver`, prompt: r`Le fait d'observer $u_n\approx L$ pour de grandes valeurs de $n$ suffit-il à prouver que $(u_n)$ converge vers $L$ ? Répondre oui ou non.`, type: "short", answer: { type: "short", accepted: ["non"] }, difficulty: 1 },
    { title: r`Démarche attendue en Terminale`, prompt: r`Lesquelles des démarches suivantes correspondent à l'exigence de rigueur du chapitre sur les limites ?`, type: "multi", options: [r`Calculer quelques termes pour conjecturer le comportement de la suite.`, r`Prouver une propriété pour tout entier $n$ à l'aide d'un raisonnement par récurrence.`, r`Justifier une limite par un théorème ou par la définition.`, r`Affirmer qu'une suite diverge parce qu'un calcul donne une forme indéterminée.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 1 },
    { title: r`Terme suivant d'une suite explicite`, prompt: r`On considère la suite définie par $u_n=2n+1$ pour $n\in\mathbb{N}$. Exprimer $u_{n+1}$ en fonction de $n$.`, type: "expression", answer: { type: "expression", expected: "2*n+3", variable: "n" }, difficulty: 2 },
    { title: r`Comportement d'une suite alternée`, prompt: r`Soit $(u_n)$ la suite définie par $u_n=\dfrac{(-1)^n}{n}$ pour $n\geq1$. Que peut-on dire de son comportement lorsque $n$ grandit ?`, type: "qcm", options: [r`Elle converge vers $1$.`, r`Elle diverge vers $+\infty$.`, r`Elle converge vers $0$.`, r`Elle est constante à partir d'un certain rang.`], answer: { type: "qcm", correct: [2] }, difficulty: 2 },
    { title: r`Seuil de proximité`, prompt: r`Soit $(u_n)$ la suite définie par $u_n=3+\dfrac{2}{n}$ pour $n\geq1$. Quelle est la plus petite valeur de $n$ telle que $|u_n-3|<0{,}05$ ?`, type: "numeric", answer: { type: "numeric", value: 41 }, difficulty: 2 },
    { title: r`Forme indéterminée et limite`, prompt: r`Une forme indéterminée du type $\infty-\infty$ signifie-t-elle que la suite n'a pas de limite ? Répondre oui ou non.`, type: "short", answer: { type: "short", accepted: ["non"] }, difficulty: 2 },
    { title: r`Limite éventuelle d'une suite récurrente`, prompt: r`Soit $(u_n)$ une suite récurrente définie par $u_{n+1}=f(u_n)$ et admettant une limite éventuelle $L$. Lesquelles des affirmations suivantes sont vraies ?`, type: "multi", options: [r`Si $(u_n)$ converge vers $L$ et si $f$ est continue en $L$, alors $L=f(L)$.`, r`On peut écrire $L=f(L)$ sans avoir démontré que la suite converge.`, r`L'équation $L=f(L)$ permet de trouver les limites éventuelles, mais pas de prouver l'existence de la limite.`, r`Toute solution de $L=f(L)$ est nécessairement la limite de la suite.`], answer: { type: "multi", correct: [0, 2] }, difficulty: 3 },
    { title: r`Écart à 1 d'une suite explicite`, prompt: r`Soit $(u_n)$ la suite définie par $u_n=\dfrac{n}{n+1}$ pour $n\in\mathbb{N}$. Exprimer $1-u_n$ en fonction de $n$.`, type: "expression", answer: { type: "expression", expected: "1/(n+1)", variable: "n" }, difficulty: 3 },
    { title: r`Négation d'une majoration`, prompt: r`Soient un réel $M$, un entier $n_0$ et une suite $(u_n)$. Quelle est la négation de l'affirmation « $\forall n\geq n_0,\ u_n\leq M$ » ?`, type: "qcm", options: [r`$\forall n\geq n_0,\ u_n>M$`, r`$\exists n\geq n_0,\ u_n\leq M$`, r`$\forall n\geq n_0,\ u_n<M$`, r`$\exists n\geq n_0,\ u_n>M$`], answer: { type: "qcm", correct: [3] }, difficulty: 3 },
    { title: r`Nombre de termes au-dessus d'un seuil`, prompt: r`Soit $(u_n)$ la suite définie par $u_n=\dfrac{1}{2^n}$ pour $n\in\mathbb{N}$. Combien de termes de cette suite sont strictement supérieurs à $0{,}01$ ?`, type: "numeric", answer: { type: "numeric", value: 7 }, difficulty: 3 },
    { title: r`Influence des premiers termes`, prompt: r`Pour une suite $(u_n)$, modifier un nombre fini de termes initiaux change-t-il la limite éventuelle de la suite ? Répondre oui ou non.`, type: "short", answer: { type: "short", accepted: ["non"] }, difficulty: 4 },
    { title: r`Justifications correctes`, prompt: r`Lesquelles des situations suivantes justifient correctement une affirmation portant sur une suite $(u_n)$ ?`, type: "multi", options: [r`Pour montrer qu'une suite est croissante, on calcule les cinq premiers termes et on observe qu'ils augmentent.`, r`Pour montrer qu'une suite est majorée, on exhibe un réel $M$ tel que $u_n\leq M$ pour tout $n\geq n_0$.`, r`Pour montrer qu'une suite converge, on l'encadre entre deux suites qui convergent vers la même limite.`, r`Pour montrer qu'une suite diverge, il suffit d'obtenir une forme indéterminée.`], answer: { type: "multi", correct: [1, 2] }, difficulty: 4 },
    { title: r`Écart à 3 d'une suite explicite`, prompt: r`Soit $(u_n)$ la suite définie par $u_n=\dfrac{3n+2}{n+1}$ pour $n\in\mathbb{N}$. Exprimer $u_n-3$ en fonction de $n$.`, type: "expression", answer: { type: "expression", expected: "-1/(n+1)", variable: "n" }, difficulty: 4 },
    { title: r`Suite alternée sans limite`, prompt: r`On considère la suite définie par $u_n=(-1)^n+\dfrac1n$ pour $n\geq1$. Laquelle des affirmations suivantes est vraie ?`, type: "qcm", options: [r`La suite n'a pas de limite.`, r`La suite converge vers $1$.`, r`La suite converge vers $0$.`, r`La suite est constante à partir du rang $2$.`], answer: { type: "qcm", correct: [0] }, difficulty: 4 },
    { title: r`Nombre de termes sous un seuil`, prompt: r`Soit $(u_n)$ la suite définie par $u_n=\dfrac{n-1}{n+2}$ pour $n\in\mathbb{N}$. Combien de termes de cette suite sont strictement inférieurs à $0{,}9$ ?`, type: "numeric", answer: { type: "numeric", value: 28 }, difficulty: 5 },
    { title: r`Convergence monotone`, prompt: r`Si une suite $(u_n)$ est croissante et majorée, peut-on affirmer qu'elle converge sans connaître sa limite ? Répondre oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 5 },
    { title: r`Convergence, bornitude et divergence`, prompt: r`Soit $(u_n)$ une suite réelle. Lesquelles des affirmations suivantes sont vraies ?`, type: "multi", options: [r`Toute suite convergente est bornée.`, r`Toute suite bornée est convergente.`, r`Si une suite est croissante et non majorée, alors elle diverge vers $+\infty$.`, r`Si une suite n'est pas bornée, alors elle diverge.`], answer: { type: "multi", correct: [0, 2, 3] }, difficulty: 6 },
    { title: r`Écart à 2 d'une suite explicite`, prompt: r`Soit $(u_n)$ la suite définie par $u_n=\dfrac{2n+5}{n+1}$ pour $n\in\mathbb{N}$. Exprimer $u_n-2$ en fonction de $n$.`, type: "expression", answer: { type: "expression", expected: "3/(n+1)", variable: "n" }, difficulty: 6 },
  ],
  "tle-suites-limites-p1-s0": [
    { title: r`Calcul d'un terme explicite`, prompt: r`Soit $(u_n)$ la suite définie par $u_n=3n-2$ pour $n\in\mathbb{N}$. Que vaut $u_4$ ?`, type: "qcm", options: [r`$8$`, r`$10$`, r`$12$`, r`$9$`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Troisième terme d'une suite récurrente`, prompt: r`Soit $(u_n)$ la suite définie par $u_0=2$ et $u_{n+1}=3u_n-1$ pour $n\in\mathbb{N}$. Que vaut $u_3$ ?`, type: "numeric", answer: { type: "numeric", value: 41 }, difficulty: 1 },
    { title: r`Suite et ensemble des valeurs`, prompt: r`Peut-on identifier une suite $(u_n)$ à l'ensemble $\{u_n\mid n\geq n_0\}$ de ses valeurs ? Répondre oui ou non.`, type: "short", answer: { type: "short", accepted: ["non"] }, difficulty: 1 },
    { title: r`Premiers termes d'une suite explicite`, prompt: r`Soit $(u_n)$ la suite définie par $u_n=n^2+1$ pour $n\in\mathbb{N}$. Lesquelles des affirmations suivantes sont vraies ?`, type: "multi", options: [r`$u_0=1$`, r`$u_1=2$`, r`$u_2=5$`, r`$u_3=8$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 1 },
    { title: r`Terme suivant d'une suite affine`, prompt: r`Soit $(u_n)$ la suite définie par $u_n=4n-1$ pour $n\in\mathbb{N}$. Exprimer $u_{n+1}$ en fonction de $n$.`, type: "expression", answer: { type: "expression", expected: "4*n+3", variable: "n" }, difficulty: 2 },
    { title: r`Calcul de termes par récurrence`, prompt: r`Soit $(u_n)$ la suite définie par $u_0=1$ et $u_{n+1}=u_n+2n+3$ pour $n\in\mathbb{N}$. Que vaut $u_2$ ?`, type: "qcm", options: [r`$7$`, r`$8$`, r`$9$`, r`$11$`], answer: { type: "qcm", correct: [2] }, difficulty: 2 },
    { title: r`Calcul d'une somme de puissances`, prompt: r`On pose $S_n=\sum_{k=0}^{n}\left(\dfrac12\right)^k$ pour $n\in\mathbb{N}$. Que vaut $S_3$ ?`, type: "numeric", answer: { type: "numeric", value: 1.875 }, difficulty: 2 },
    { title: r`Deux suites et un même ensemble de valeurs`, prompt: r`Deux suites $(u_n)$ et $(v_n)$ peuvent-elles avoir le même ensemble de valeurs $\{u_n\mid n\geq n_0\}=\{v_n\mid n\geq n_0\}$ sans être égales ? Répondre oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 2 },
    { title: r`Termes d'une suite récurrente`, prompt: r`Soit $(u_n)$ la suite définie par $u_0=3$ et $u_{n+1}=2u_n+1$ pour $n\in\mathbb{N}$. Lesquelles des égalités suivantes sont vraies ?`, type: "multi", options: [r`$u_1=7$`, r`$u_2=15$`, r`$u_3=31$`, r`$u_4=61$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 3 },
    { title: r`Terme suivant d'une suite rationnelle`, prompt: r`Soit $(u_n)$ la suite définie par $u_n=\dfrac{2n+1}{n+3}$ pour $n\in\mathbb{N}$. Exprimer $u_{n+1}$ en fonction de $n$.`, type: "expression", answer: { type: "expression", expected: "(2*n+3)/(n+4)", variable: "n" }, difficulty: 3 },
    { title: r`Somme des premiers entiers pairs`, prompt: r`On pose $S_n=\sum_{k=1}^{n}2k$ pour $n\geq1$. Que vaut $S_4$ ?`, type: "qcm", options: [r`$10$`, r`$16$`, r`$18$`, r`$20$`], answer: { type: "qcm", correct: [3] }, difficulty: 3 },
    { title: r`Sixième terme d'une suite de Fibonacci`, prompt: r`Soit $(u_n)$ la suite définie par $u_0=0$, $u_1=1$ et $u_{n+2}=u_{n+1}+u_n$ pour $n\in\mathbb{N}$. Que vaut $u_6$ ?`, type: "numeric", answer: { type: "numeric", value: 8 }, difficulty: 3 },
    { title: r`Même ensemble de valeurs pour deux suites alternées`, prompt: r`Les suites définies par $u_n=(-1)^n$ et $v_n=(-1)^{n+1}$ pour $n\in\mathbb{N}$ ont-elles le même ensemble de valeurs ? Répondre oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 4 },
    { title: r`Somme des puissances de 3`, prompt: r`On pose $S_n=\sum_{k=0}^{n}3^k$ pour $n\in\mathbb{N}$. Lesquelles des affirmations suivantes sont vraies ?`, type: "multi", options: [r`$S_0=1$`, r`$S_1=4$`, r`$S_2=13$`, r`$S_3=39$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 4 },
    { title: r`Somme des nombres impairs`, prompt: r`On pose $S_n=\sum_{k=0}^{n}(2k+1)$ pour $n\in\mathbb{N}$. Exprimer $S_n$ en fonction de $n$.`, type: "expression", answer: { type: "expression", expected: "(n+1)^2", variable: "n" }, difficulty: 4 },
    { title: r`Forme explicite d'une suite récurrente`, prompt: r`Soit $(u_n)$ la suite définie par $u_0=1$, $u_1=2$ et $u_{n+2}=2u_{n+1}-u_n$ pour $n\in\mathbb{N}$. Quelle est l'expression explicite de $u_n$ ?`, type: "qcm", options: [r`$u_n=n+1$`, r`$u_n=2n$`, r`$u_n=n^2+1$`, r`$u_n=2^n$`], answer: { type: "qcm", correct: [0] }, difficulty: 4 },
    { title: r`Seuil atteint par une somme géométrique`, prompt: r`On pose $S_n=\sum_{k=0}^{n}\left(\dfrac13\right)^k$ pour $n\in\mathbb{N}$. Quelle est la plus petite valeur de $n$ telle que $S_n>1{,}49$ ?`, type: "numeric", answer: { type: "numeric", value: 4 }, difficulty: 5 },
    { title: r`Détermination d'une suite récurrente`, prompt: r`Une suite $(u_n)$ définie par $u_{n+1}=f(u_n)$ est-elle entièrement déterminée par la donnée de son premier terme $u_0$ et de la fonction $f$ ? Répondre oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 5 },
    { title: r`Valeurs d'un trinôme selon l'indice`, prompt: r`Soit $(u_n)$ la suite définie par $u_n=n^2-3n+2$ pour $n\in\mathbb{N}$. Lesquelles des affirmations suivantes sont vraies ?`, type: "multi", options: [r`$u_0=2$`, r`$u_1=u_2=0$`, r`La suite prend la valeur $2$ pour exactement deux indices : $n=0$ et $n=3$.`, r`$u_4=4$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 6 },
    { title: r`Forme explicite avec une suite géométrique`, prompt: r`Soit $(u_n)$ la suite définie par $u_0=2$ et $u_{n+1}=3u_n-1$ pour $n\in\mathbb{N}$. Exprimer $u_n$ en fonction de $n$.`, type: "expression", answer: { type: "expression", expected: "(3^(n+1)+1)/2", variable: "n" }, difficulty: 6 },
  ],
  "tle-suites-limites-p1-s1": [
    { title: r`Variation d'une suite carrée`, prompt: r`Soit $(u_n)$ la suite définie par $u_n=n^2$ pour $n\in\mathbb{N}$. Quel est son sens de variation ?`, type: "qcm", options: [r`Elle est décroissante.`, r`Elle est strictement croissante.`, r`Elle est constante.`, r`Elle n'est pas monotone.`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Différence de deux termes consécutifs`, prompt: r`Soit $(u_n)$ la suite définie par $u_n=3-2n$ pour $n\in\mathbb{N}$. Que vaut $u_{n+1}-u_n$ ?`, type: "numeric", answer: { type: "numeric", value: -2 }, difficulty: 1 },
    { title: r`Croissance de la suite identité`, prompt: r`La suite définie par $u_n=n$ pour $n\in\mathbb{N}$ est-elle strictement croissante ? Répondre oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 1 },
    { title: r`Variation d'une suite affine`, prompt: r`Soit $(u_n)$ la suite définie par $u_n=2n+1$ pour $n\in\mathbb{N}$. Lesquelles des affirmations suivantes sont vraies ?`, type: "multi", options: [r`$u_{n+1}-u_n=2$`, r`La suite est strictement croissante.`, r`La suite est constante.`, r`La suite est décroissante.`], answer: { type: "multi", correct: [0, 1] }, difficulty: 1 },
    { title: r`Écart entre deux termes d'une suite carrée`, prompt: r`Soit $(u_n)$ la suite définie par $u_n=n^2$ pour $n\in\mathbb{N}$. Exprimer $u_{n+1}-u_n$ en fonction de $n$.`, type: "expression", answer: { type: "expression", expected: "2*n+1", variable: "n" }, difficulty: 2 },
    { title: r`Variation d'une suite géométrique`, prompt: r`Soit $(u_n)$ la suite définie par $u_n=\left(\dfrac12\right)^n$ pour $n\in\mathbb{N}$. Laquelle des affirmations suivantes est vraie ?`, type: "qcm", options: [r`La suite est strictement croissante.`, r`La suite est constante.`, r`La suite est strictement décroissante.`, r`La suite n'est pas monotone.`], answer: { type: "qcm", correct: [2] }, difficulty: 2 },
    { title: r`Différence pour un trinôme`, prompt: r`Soit $(u_n)$ la suite définie par $u_n=2n^2-n$ pour $n\in\mathbb{N}$. Que vaut $u_{n+1}-u_n$ pour $n=2$ ?`, type: "numeric", answer: { type: "numeric", value: 9 }, difficulty: 2 },
    { title: r`Décroissance d'une suite géométrique`, prompt: r`La suite définie par $u_n=\left(\dfrac12\right)^n$ pour $n\in\mathbb{N}$ est-elle décroissante ? Répondre oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 2 },
    { title: r`Différence et signe pour une suite carrée`, prompt: r`Soit $(u_n)$ la suite définie par $u_n=n^2$ pour $n\in\mathbb{N}$. Lesquelles des affirmations suivantes sont vraies ?`, type: "multi", options: [r`$u_{n+1}-u_n=2n+1$`, r`Pour tout $n\in\mathbb{N}$, $u_{n+1}-u_n>0$.`, r`La suite est strictement croissante.`, r`La suite est constante.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 3 },
    { title: r`Différence pour une suite rationnelle`, prompt: r`Soit $(u_n)$ la suite définie par $u_n=\dfrac{n+1}{n+2}$ pour $n\in\mathbb{N}$. Exprimer $u_{n+1}-u_n$ en fonction de $n$.`, type: "expression", answer: { type: "expression", expected: "1/((n+2)*(n+3))", variable: "n" }, difficulty: 3 },
    { title: r`Méthode pour étudier la monotonie`, prompt: r`Pour étudier la monotonie d'une suite $(u_n)$, laquelle des démarches suivantes est toujours correcte ?`, type: "qcm", options: [r`Calculer les cinq premiers termes et vérifier qu'ils sont rangés dans le bon ordre.`, r`Affirmer que la suite est croissante dès que $u_1>u_0$.`, r`Comparer le quotient $u_{n+1}/u_n$ à $1$ sans vérifier le signe des termes.`, r`Étudier le signe de $u_{n+1}-u_n$ pour tout entier $n$ concerné.`], answer: { type: "qcm", correct: [3] }, difficulty: 3 },
    { title: r`Seuil de croissance pour un trinôme`, prompt: r`Soit $(u_n)$ la suite définie par $u_n=n^2-3n$ pour $n\in\mathbb{N}$. Quelle est la plus petite valeur de $n$ telle que $u_{n+1}-u_n>20$ ?`, type: "numeric", answer: { type: "numeric", value: 12 }, difficulty: 3 },
    { title: r`Suite avec terme alterné`, prompt: r`Soit $(u_n)$ la suite définie par $u_n=n+(-1)^n$ pour $n\in\mathbb{N}$. Cette suite est-elle croissante ? Répondre oui ou non.`, type: "short", answer: { type: "short", accepted: ["non"] }, difficulty: 4 },
    { title: r`Étude d'une suite à l'aide du quotient`, prompt: r`Soit $(u_n)$ la suite définie par $u_n=\dfrac{n+1}{2^n}$ pour $n\in\mathbb{N}^*$. Lesquelles des affirmations suivantes sont vraies ?`, type: "multi", options: [r`Pour tout $n\geq1$, $u_n>0$.`, r`$\dfrac{u_{n+1}}{u_n}=\dfrac{n+2}{2(n+1)}$`, r`La suite est strictement décroissante.`, r`La suite est croissante.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 4 },
    { title: r`Différence pour une suite homographique`, prompt: r`Soit $(u_n)$ la suite définie par $u_n=\dfrac{2n+1}{n+3}$ pour $n\in\mathbb{N}$. Exprimer $u_{n+1}-u_n$ en fonction de $n$.`, type: "expression", answer: { type: "expression", expected: "5/((n+3)*(n+4))", variable: "n" }, difficulty: 4 },
    { title: r`Critère de stricte croissance`, prompt: r`Soit $(u_n)$ une suite réelle. Quelle condition suffit pour affirmer que $(u_n)$ est strictement croissante ?`, type: "qcm", options: [r`$u_{n+1}-u_n>0$ pour tout entier $n$ à partir du rang initial.`, r`$u_{n+1}-u_n\geq0$ pour tout entier $n$.`, r`$u_1>u_0$.`, r`La suite est majorée.`], answer: { type: "qcm", correct: [0] }, difficulty: 4 },
    { title: r`Seuil de croissance pour un cube`, prompt: r`Soit $(u_n)$ la suite définie par $u_n=n^3-3n$ pour $n\in\mathbb{N}$. Quelle est la plus petite valeur de $n$ telle que $u_{n+1}-u_n>30$ ?`, type: "numeric", answer: { type: "numeric", value: 3 }, difficulty: 5 },
    { title: r`Critère du quotient avec termes positifs`, prompt: r`Soit $(u_n)$ une suite dont tous les termes sont strictement positifs. Si $\dfrac{u_{n+1}}{u_n}<1$ pour tout $n$, la suite est-elle strictement décroissante ? Répondre oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 5 },
    { title: r`Variation de n plus 9 sur n`, prompt: r`Soit $(u_n)$ la suite définie par $u_n=n+\dfrac{9}{n}$ pour $n\in\mathbb{N}^*$. Lesquelles des affirmations suivantes sont vraies ?`, type: "multi", options: [r`$u_1=10$`, r`$u_2=6{,}5$`, r`La suite est croissante à partir du rang $3$.`, r`La suite est décroissante sur $\mathbb{N}^*$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 6 },
    { title: r`Différence d'une suite récurrente affine`, prompt: r`Soit $(u_n)$ la suite définie par $u_0=3$ et $u_{n+1}=2u_n-5$ pour $n\in\mathbb{N}$. Exprimer $u_{n+1}-u_n$ en fonction de $n$.`, type: "expression", answer: { type: "expression", expected: "-2^(n+1)", variable: "n" }, difficulty: 6 },
  ],
  "tle-suites-limites-p1-s2": [
    { title: r`Majoration d'une suite explicite`, prompt: r`Soit $(u_n)$ la suite définie par $u_n=2-\dfrac1n$ pour $n\in\mathbb{N}^*$. Laquelle des affirmations suivantes est vraie ?`, type: "qcm", options: [r`$u_n\geq2$ pour tout $n\geq1$`, r`La suite est majorée par $2$.`, r`La suite est minorée par $0$ mais pas par $1$.`, r`La suite n'est pas bornée.`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Atteindre un seuil`, prompt: r`Soit $(u_n)$ la suite définie par $u_n=5-\dfrac{4}{n}$ pour $n\in\mathbb{N}^*$. Quelle est la plus petite valeur de $n$ telle que $u_n\geq4{,}5$ ?`, type: "numeric", answer: { type: "numeric", value: 8 }, difficulty: 1 },
    { title: r`Suite alternée bornée`, prompt: r`La suite définie par $u_n=(-1)^n$ pour $n\in\mathbb{N}$ est-elle bornée ? Répondre oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 1 },
    { title: r`Encadrement de la suite inverse`, prompt: r`Soit $(u_n)$ la suite définie par $u_n=\dfrac{1}{n}$ pour $n\in\mathbb{N}^*$. Lesquelles des affirmations suivantes sont vraies ?`, type: "multi", options: [r`$0<u_n\leq1$ pour tout $n\geq1$.`, r`La suite est majorée par $1$.`, r`La suite est minorée par $0$.`, r`La suite n'est pas bornée.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 1 },
    { title: r`Plus petit majorant avec un paramètre`, prompt: r`Soit $a$ un réel. On considère la suite définie par $u_n=a+\dfrac{1}{n}$ pour $n\in\mathbb{N}^*$. Exprimer le plus petit majorant de $u_n$ pour $n\geq1$ en fonction de $a$.`, type: "expression", answer: { type: "expression", expected: "a+1", variable: "a" }, difficulty: 2 },
    { title: r`Suite bornée sans être monotone`, prompt: r`Laquelle des suites suivantes est bornée sans être monotone ?`, type: "qcm", options: [r`$u_n=n$ pour $n\in\mathbb{N}$, qui est croissante et non majorée.`, r`$u_n=\dfrac{1}{n}$ pour $n\geq1$, qui est décroissante et minorée par $0$.`, r`$u_n=(-1)^n$ pour $n\in\mathbb{N}$.`, r`$u_n=n^2$ pour $n\in\mathbb{N}$, qui est croissante et non majorée.`], answer: { type: "qcm", correct: [2] }, difficulty: 2 },
    { title: r`Franchir la moitié`, prompt: r`Soit $(u_n)$ la suite définie par $u_n=\dfrac{n-1}{n+2}$ pour $n\in\mathbb{N}$. Quelle est la plus petite valeur de $n$ telle que $u_n\geq0{,}5$ ?`, type: "numeric", answer: { type: "numeric", value: 4 }, difficulty: 2 },
    { title: r`Croissance et majoration`, prompt: r`Soit $(u_n)$ une suite croissante. Est-elle nécessairement majorée, c'est-à-dire existe-t-il $M$ tel que $u_n\leq M$ pour tout $n$ ? Répondre oui ou non.`, type: "short", answer: { type: "short", accepted: ["non"] }, difficulty: 2 },
    { title: r`Reconnaître des suites bornées`, prompt: r`Lesquelles des suites suivantes sont bornées ?`, type: "multi", options: [r`$u_n=(-1)^n$ pour $n\in\mathbb{N}$`, r`$u_n=\dfrac{1}{n}$ pour $n\geq1$`, r`$u_n=n^2$ pour $n\in\mathbb{N}$`, r`$u_n=3+\dfrac{(-1)^n}{n}$ pour $n\geq1$`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 3 },
    { title: r`Plus grand minorant avec un paramètre`, prompt: r`Soit $a$ un réel. On considère la suite définie par $u_n=a-\dfrac{2}{n}$ pour $n\in\mathbb{N}^*$. Exprimer le plus grand minorant de $u_n$ pour $n\geq1$ en fonction de $a$.`, type: "expression", answer: { type: "expression", expected: "a-2", variable: "a" }, difficulty: 3 },
    { title: r`Étude complète d'une suite homographique`, prompt: r`Soit $(u_n)$ la suite définie par $u_n=\dfrac{2n+1}{n+2}$ pour $n\in\mathbb{N}$. Laquelle des affirmations suivantes est vraie ?`, type: "qcm", options: [r`La suite est décroissante et majorée par $2$ pour tout $n\in\mathbb{N}$.`, r`La suite est croissante et minorée par $2$ pour tout $n\in\mathbb{N}$.`, r`La suite n'est pas bornée sur $\mathbb{N}$.`, r`La suite est croissante et majorée par $2$.`], answer: { type: "qcm", correct: [3] }, difficulty: 3 },
    { title: r`Approcher la borne supérieure`, prompt: r`Soit $(u_n)$ la suite définie par $u_n=\dfrac{3n-1}{n+1}$ pour $n\in\mathbb{N}$. Quelle est la plus petite valeur de $n$ telle que $u_n\geq2{,}9$ ?`, type: "numeric", answer: { type: "numeric", value: 39 }, difficulty: 3 },
    { title: r`Caractérisation par une valeur absolue`, prompt: r`Soit $(u_n)$ une suite bornée. Existe-t-il nécessairement un réel $M\geq0$ tel que $|u_n|\leq M$ pour tout $n$ ? Répondre oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 4 },
    { title: r`Borne d'une suite alternée`, prompt: r`Soit $(u_n)$ la suite définie par $u_n=(-1)^n+\dfrac{1}{n}$ pour $n\in\mathbb{N}^*$. Lesquelles des affirmations suivantes sont vraies ?`, type: "multi", options: [r`$|u_n|\leq2$ pour tout $n\geq1$.`, r`La suite est bornée.`, r`La suite est monotone.`, r`La suite est majorée par $2$ et minorée par $-2$.`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 4 },
    { title: r`Majorant avec un paramètre positif`, prompt: r`Soit $a$ un réel strictement positif. On considère la suite définie par $u_n=\dfrac{a}{n}+3$ pour $n\in\mathbb{N}^*$. Exprimer le plus petit majorant de $u_n$ pour $n\geq1$ en fonction de $a$.`, type: "expression", answer: { type: "expression", expected: "a+3", variable: "a" }, difficulty: 4 },
    { title: r`Implications entre convergence et bornitude`, prompt: r`Soit $(u_n)$ une suite réelle. Laquelle des affirmations suivantes est vraie ?`, type: "qcm", options: [r`Toute suite convergente est bornée.`, r`Toute suite bornée est convergente.`, r`Toute suite monotone est bornée.`, r`Toute suite non bornée est monotone.`], answer: { type: "qcm", correct: [0] }, difficulty: 4 },
    { title: r`Seuil pour une suite rationnelle`, prompt: r`Soit $(u_n)$ la suite définie par $u_n=\dfrac{n^2+3}{n^2+1}$ pour $n\in\mathbb{N}$. Quelle est la plus petite valeur de $n$ telle que $u_n\leq1{,}01$ ?`, type: "numeric", answer: { type: "numeric", value: 15 }, difficulty: 5 },
    { title: r`Somme de deux suites bornées`, prompt: r`Soient $(u_n)$ et $(v_n)$ deux suites telles que $|u_n|\leq A$ et $|v_n|\leq B$ pour tout $n$. La suite $(u_n+v_n)$ est-elle bornée ? Répondre oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 5 },
    { title: r`Propriétés des suites bornées`, prompt: r`Lesquelles des affirmations suivantes sont vraies ?`, type: "multi", options: [r`Si $(u_n)$ est majorée et minorée, alors elle est bornée.`, r`Si $(u_n)$ est bornée, alors elle est majorée ou minorée, mais pas nécessairement les deux.`, r`La somme de deux suites bornées est bornée.`, r`Le produit d'une suite bornée par une suite non bornée peut être borné.`], answer: { type: "multi", correct: [0, 2, 3] }, difficulty: 6 },
    { title: r`Majoration par inégalité triangulaire`, prompt: r`Soit $a$ un réel strictement positif. On considère la suite définie par $u_n=\dfrac{a}{n}+2(-1)^n$ pour $n\in\mathbb{N}^*$. En utilisant l'inégalité triangulaire, exprimer un majorant de $|u_n|$ pour tout $n\geq1$ en fonction de $a$.`, type: "expression", answer: { type: "expression", expected: "a+2", variable: "a" }, difficulty: 6 },
  ],
  "tle-suites-limites-p3-s0": [
    { title: r`Définition de la convergence vers un réel`, prompt: r`Soit $(u_n)$ une suite et $L$ un réel. Parmi les propositions suivantes, laquelle traduit exactement l'affirmation « $(u_n)$ converge vers $L$ » ?`, type: "qcm", options: [r`Il existe $\varepsilon>0$ tel que, pour tout $N\in\mathbb{N}$, il existe $n\ge N$ avec $\lvert u_n-L\rvert<\varepsilon$.`, r`Pour tout $\varepsilon>0$, il existe $N\in\mathbb{N}$ tel que, pour tout $n\ge N$, $\lvert u_n-L\rvert<\varepsilon$.`, r`Pour tout $N\in\mathbb{N}$, il existe $\varepsilon>0$ tel que, pour tout $n\ge N$, $\lvert u_n-L\rvert<\varepsilon$.`, r`Il existe $N\in\mathbb{N}$ tel que, pour tout $\varepsilon>0$ et tout $n\ge N$, $\lvert u_n-L\rvert<\varepsilon$.`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Rang pour la suite inverse`, prompt: r`On pose $u_n=\dfrac{1}{n}$ pour $n\ge1$ et $\varepsilon=0{,}01$. Déterminer le plus petit entier $N$ tel que, pour tout $n\ge N$, $\lvert u_n-0\rvert<\varepsilon$.`, type: "numeric", answer: { type: "numeric", value: 101 }, difficulty: 1 },
    { title: r`Reconnaître la définition de la convergence`, prompt: r`Vrai ou faux : si, pour tout $\varepsilon>0$, il existe $N\in\mathbb{N}$ tel que, pour tout $n\ge N$, $\lvert u_n-L\rvert<\varepsilon$, alors la suite $(u_n)$ converge vers $L$. Répondre par « vrai » ou par « faux ».`, type: "short", answer: { type: "short", accepted: ["vrai"] }, difficulty: 1 },
    { title: r`Rang pour une suite décalée`, prompt: r`On pose $u_n=3+\dfrac{1}{n+1}$ pour $n\ge0$ et $\varepsilon=0{,}1$. Déterminer le plus petit entier $N$ tel que, pour tout $n\ge N$, $\lvert u_n-3\rvert<\varepsilon$.`, type: "numeric", answer: { type: "numeric", value: 10 }, difficulty: 1 },
    { title: r`Conséquences de la convergence vers 2`, prompt: r`On suppose qu'une suite $(u_n)$ converge vers $2$. Parmi les affirmations suivantes, lesquelles sont nécessairement vraies ?`, type: "multi", options: [r`Tout intervalle ouvert centré en $2$ contient tous les termes $u_n$ à partir d'un certain rang.`, r`Il existe un rang $N$ tel que, pour tout $n\ge N$, $u_n\in\,]1{,}9\,;\,2{,}1[$.`, r`Il existe un rang $N$ tel que, pour tout $n\ge N$, $u_n=2$.`, r`Pour tout $\varepsilon>0$, il existe un rang $N$ tel que, pour tout $n\ge N$, $u_n\in\,]2-\varepsilon\,;\,2+\varepsilon[$.`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 2 },
    { title: r`Rang pour une fraction rationnelle`, prompt: r`On pose $u_n=\dfrac{3n+2}{n+1}$ pour $n\ge0$ et $\varepsilon=0{,}01$. Déterminer le plus petit entier $N$ tel que, pour tout $n\ge N$, $\lvert u_n-3\rvert<\varepsilon$.`, type: "numeric", answer: { type: "numeric", value: 100 }, difficulty: 2 },
    { title: r`Dépendance du rang au seuil`, prompt: r`Vrai ou faux : dans la définition de la convergence d'une suite vers $L$, le rang $N$ dépend du réel $\varepsilon>0$ choisi. Répondre par « vrai » ou par « faux ».`, type: "short", answer: { type: "short", accepted: ["vrai"] }, difficulty: 2 },
    { title: r`Traductions équivalentes avec un seuil fixé`, prompt: r`Soit $(u_n)$ une suite qui converge vers $1$ et posons $\varepsilon=0{,}1$. Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`Il existe $N\in\mathbb{N}$ tel que, pour tout $n\ge N$, $\lvert u_n-1\rvert<0{,}1$.`, r`Il existe $N\in\mathbb{N}$ tel que, pour tout $n\ge N$, $u_n\in\,]0{,}9\,;\,1{,}1[$.`, r`Pour tout $n\in\mathbb{N}$, $\lvert u_n-1\rvert<0{,}1$.`, r`Il existe $N\in\mathbb{N}$ tel que, pour tout $n\ge N$, $\lvert u_n-1\rvert\le0{,}1$.`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 2 },
    { title: r`Rang pour une suite en carré inverse`, prompt: r`On pose $u_n=\dfrac{1}{n^2}$ pour $n\ge1$ et $\varepsilon=0{,}001$. Déterminer le plus petit entier $N$ tel que, pour tout $n\ge N$, $\lvert u_n-0\rvert<\varepsilon$.`, type: "numeric", answer: { type: "numeric", value: 32 }, difficulty: 3 },
    { title: r`Identifier une suite divergente`, prompt: r`Parmi les suites suivantes définies pour $n\ge1$, laquelle est divergente ?`, type: "qcm", options: [r`$u_n=\dfrac{1}{n}$`, r`$u_n=2+\dfrac{1}{n}$`, r`$u_n=(-1)^n$`, r`$u_n=\dfrac{1}{\sqrt n}$`], answer: { type: "qcm", correct: [2] }, difficulty: 3 },
    { title: r`Rang minimal pour une fraction linéaire`, prompt: r`On pose $u_n=\dfrac{4n-1}{2n+3}$ pour $n\ge0$ et $\varepsilon=0{,}05$. Déterminer le plus petit entier $N$ tel que, pour tout $n\ge N$, $\lvert u_n-2\rvert<\varepsilon$.`, type: "numeric", answer: { type: "numeric", value: 69 }, difficulty: 3 },
    { title: r`Négation de la convergence`, prompt: r`Soit $(u_n)$ une suite et $L\in\mathbb{R}$. Quelle est la négation exacte de l'affirmation « $(u_n)$ converge vers $L$ » ?`, type: "qcm", options: [r`Pour tout $\varepsilon>0$, il existe $N\in\mathbb{N}$ tel que, pour tout $n\ge N$, $\lvert u_n-L\rvert\ge\varepsilon$.`, r`Il existe $\varepsilon>0$ tel que, pour tout $N\in\mathbb{N}$ et tout $n\ge N$, $\lvert u_n-L\rvert\ge\varepsilon$.`, r`Il existe $\varepsilon>0$ tel que, pour tout $N\in\mathbb{N}$, il existe $n\ge N$ avec $\lvert u_n-L\rvert<\varepsilon$.`, r`Il existe $\varepsilon>0$ tel que, pour tout $N\in\mathbb{N}$, il existe $n\ge N$ avec $\lvert u_n-L\rvert\ge\varepsilon$.`], answer: { type: "qcm", correct: [3] }, difficulty: 3 },
    { title: r`Vérifier des rangs pour une suite rationnelle`, prompt: r`On considère la suite définie par $u_n=\dfrac{2n+1}{n+1}$ pour $n\ge0$. Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`La suite $(u_n)$ converge vers $2$.`, r`Pour $\varepsilon=0{,}1$, le rang $N=10$ convient, c'est-à-dire que $\lvert u_n-2\rvert<0{,}1$ pour tout $n\ge10$.`, r`Pour tout $n\ge0$, $\lvert u_n-2\rvert<0{,}1$.`, r`Pour $\varepsilon=0{,}01$, le rang $N=100$ convient.`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 4 },
    { title: r`Rang pour une racine carrée`, prompt: r`On pose $u_n=\dfrac{1}{\sqrt n}$ pour $n\ge1$ et $\varepsilon=0{,}02$. Déterminer le plus petit entier $N$ tel que, pour tout $n\ge N$, $\lvert u_n-0\rvert<\varepsilon$.`, type: "numeric", answer: { type: "numeric", value: 2501 }, difficulty: 4 },
    { title: r`Termes jamais égaux à la limite`, prompt: r`Vrai ou faux : une suite convergente vers $L$ peut avoir tous ses termes différents de $L$. Répondre par « vrai » ou par « faux ».`, type: "short", answer: { type: "short", accepted: ["vrai"] }, difficulty: 4 },
    { title: r`Rang minimal pour une fraction quadratique`, prompt: r`On pose $u_n=\dfrac{3n^2+2n+1}{n^2+n}$ pour $n\ge1$. Pour $\varepsilon=0{,}1$, quel est le plus petit entier $N$ tel que, pour tout $n\ge N$, $\lvert u_n-3\rvert<\varepsilon$ ?`, type: "qcm", options: [r`$N=7$`, r`$N=8$`, r`$N=9$`, r`$N=10$`], answer: { type: "qcm", correct: [1] }, difficulty: 4 },
    { title: r`Rang minimal pour une fraction à poids 5`, prompt: r`On pose $u_n=\dfrac{5n+2}{n+2}$ pour $n\ge0$ et $\varepsilon=0{,}05$. Déterminer le plus petit entier $N$ tel que, pour tout $n\ge N$, $\lvert u_n-5\rvert<\varepsilon$.`, type: "numeric", answer: { type: "numeric", value: 159 }, difficulty: 5 },
    { title: r`Critère de non-convergence vers une limite`, prompt: r`Vrai ou faux : pour montrer que $(u_n)$ ne converge pas vers $L$, il suffit de trouver un réel $\varepsilon>0$ tel que, pour tout $N\in\mathbb{N}$, il existe $n\ge N$ vérifiant $\lvert u_n-L\rvert\ge\varepsilon$. Répondre par « vrai » ou par « faux ».`, type: "short", answer: { type: "short", accepted: ["vrai"] }, difficulty: 5 },
    { title: r`Convergence d'une suite alternée`, prompt: r`On pose $u_n=\dfrac{(-1)^n}{n}$ pour $n\ge1$. Que peut-on affirmer ?`, type: "qcm", options: [r`La suite $(u_n)$ diverge car ses termes changent de signe.`, r`La suite $(u_n)$ converge vers $1$.`, r`La suite $(u_n)$ converge vers $0$.`, r`La suite $(u_n)$ est constante à partir d'un certain rang.`], answer: { type: "qcm", correct: [2] }, difficulty: 6 },
    { title: r`Limite d'une suite avec sinus`, prompt: r`On pose $u_n=\dfrac{n+\sin n}{n+1}$ pour $n\ge0$. Que peut-on affirmer ?`, type: "qcm", options: [r`La suite $(u_n)$ converge vers $1$.`, r`La suite $(u_n)$ converge vers $0$.`, r`La suite $(u_n)$ diverge.`, r`La suite $(u_n)$ converge vers $+\infty$.`], answer: { type: "qcm", correct: [0] }, difficulty: 6 },
  ],
  "tle-suites-limites-p3-s1": [
    { title: r`Définition de la limite $+\infty$`, prompt: r`Soit $(u_n)$ une suite. Parmi les propositions suivantes, laquelle traduit exactement l'affirmation « $(u_n)$ tend vers $+\infty$ » ?`, type: "qcm", options: [r`Pour tout $A\in\mathbb{R}$, il existe $N\in\mathbb{N}$ tel que, pour tout $n\ge N$, $u_n<A$.`, r`Pour tout $A\in\mathbb{R}$, il existe $N\in\mathbb{N}$ tel que, pour tout $n\ge N$, $u_n>A$.`, r`Il existe $A\in\mathbb{R}$ tel que, pour tout $N\in\mathbb{N}$, il existe $n\ge N$ avec $u_n>A$.`, r`Pour tout $N\in\mathbb{N}$, il existe $A\in\mathbb{R}$ tel que, pour tout $n\ge N$, $u_n>A$.`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Rang pour dépasser 100 avec un carré`, prompt: r`On pose $u_n=n^2$ pour $n\ge0$. Déterminer le plus petit entier $N$ tel que, pour tout $n\ge N$, $u_n>100$.`, type: "numeric", answer: { type: "numeric", value: 11 }, difficulty: 1 },
    { title: r`Suite de limite infinie et convergence`, prompt: r`Vrai ou faux : si une suite $(u_n)$ tend vers $+\infty$, alors elle ne peut pas converger vers un réel. Répondre par « vrai » ou par « faux ».`, type: "short", answer: { type: "short", accepted: ["vrai"] }, difficulty: 1 },
    { title: r`Rang pour dépasser 20 avec une suite affine`, prompt: r`On pose $u_n=2n-5$ pour $n\ge0$. Déterminer le plus petit entier $N$ tel que, pour tout $n\ge N$, $u_n>20$.`, type: "numeric", answer: { type: "numeric", value: 13 }, difficulty: 1 },
    { title: r`Conséquences d'une limite $+\infty$`, prompt: r`On suppose qu'une suite $(u_n)$ tend vers $+\infty$. Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`Pour tout réel $A$, il existe un rang $N$ tel que $u_n>A$ pour tout $n\ge N$.`, r`Il existe un rang $N$ tel que $u_n>1000$ pour tout $n\ge N$.`, r`Pour tout $n\in\mathbb{N}$, $u_n>0$.`, r`La suite $(u_n)$ n'est pas convergente.`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 2 },
    { title: r`Identifier une suite tendant vers $-\infty$`, prompt: r`Parmi les suites suivantes définies pour $n\ge1$, laquelle tend vers $-\infty$ ?`, type: "qcm", options: [r`$u_n=n^2$`, r`$u_n=\dfrac{1}{n}$`, r`$u_n=-n+3$`, r`$u_n=(-1)^n n$`], answer: { type: "qcm", correct: [2] }, difficulty: 2 },
    { title: r`Rang pour dépasser 50 avec une suite affine`, prompt: r`On pose $u_n=3n-4$ pour $n\ge0$. Déterminer le plus petit entier $N$ tel que, pour tout $n\ge N$, $u_n>50$.`, type: "numeric", answer: { type: "numeric", value: 19 }, difficulty: 2 },
    { title: r`Limite $+\infty$ et limite finie`, prompt: r`Vrai ou faux : une suite qui tend vers $+\infty$ ne peut pas converger vers un réel. Répondre par « vrai » ou par « faux ».`, type: "short", answer: { type: "short", accepted: ["vrai"] }, difficulty: 2 },
    { title: r`Rang pour passer sous $-100$`, prompt: r`On pose $u_n=1-2n$ pour $n\ge0$. Déterminer le plus petit entier $N$ tel que, pour tout $n\ge N$, $u_n<-100$.`, type: "numeric", answer: { type: "numeric", value: 51 }, difficulty: 3 },
    { title: r`Reconnaître des suites divergentes`, prompt: r`Parmi les suites suivantes définies pour $n\ge1$, lesquelles sont divergentes ?`, type: "multi", options: [r`$u_n=(-1)^n$`, r`$u_n=\dfrac{1}{n}$`, r`$u_n=(-2)^n$`, r`$u_n=n^2$`], answer: { type: "multi", correct: [0, 2, 3] }, difficulty: 3 },
    { title: r`Rang pour dépasser 20 avec une racine`, prompt: r`On pose $u_n=2\sqrt n$ pour $n\ge1$. Déterminer le plus petit entier $N$ tel que, pour tout $n\ge N$, $u_n>20$.`, type: "numeric", answer: { type: "numeric", value: 101 }, difficulty: 3 },
    { title: r`Négation de la limite $+\infty$`, prompt: r`Soit $(u_n)$ une suite. Quelle est la négation exacte de l'affirmation « $(u_n)$ tend vers $+\infty$ » ?`, type: "qcm", options: [r`Il existe $A\in\mathbb{R}$ tel que, pour tout $N\in\mathbb{N}$ et tout $n\ge N$, $u_n\le A$.`, r`Pour tout $A\in\mathbb{R}$, il existe $N\in\mathbb{N}$ tel que, pour tout $n\ge N$, $u_n\le A$.`, r`Il existe $A\in\mathbb{R}$ tel que, pour tout $N\in\mathbb{N}$, il existe $n\ge N$ avec $u_n>A$.`, r`Il existe $A\in\mathbb{R}$ tel que, pour tout $N\in\mathbb{N}$, il existe $n\ge N$ avec $u_n\le A$.`], answer: { type: "qcm", correct: [3] }, difficulty: 3 },
    { title: r`Vrai ou faux sur les suites divergentes`, prompt: r`Parmi les affirmations suivantes sur une suite $(u_n)$, lesquelles sont vraies ?`, type: "multi", options: [r`Si $(u_n)$ tend vers $+\infty$, alors elle est croissante à partir d'un certain rang.`, r`Si $(u_n)$ tend vers $-\infty$, alors $(u_n)$ est divergente.`, r`La suite définie par $u_n=(-1)^n$ est divergente.`, r`Toute suite divergente tend vers $+\infty$ ou vers $-\infty$.`], answer: { type: "multi", correct: [1, 2] }, difficulty: 4 },
    { title: r`Rang pour passer au-dessus de $9{,}9$`, prompt: r`On pose $u_n=n-\dfrac{1}{n}$ pour $n\ge1$. Déterminer le plus petit entier $N$ tel que, pour tout $n\ge N$, $u_n>9{,}9$.`, type: "numeric", answer: { type: "numeric", value: 11 }, difficulty: 4 },
    { title: r`Suite bornée divergente`, prompt: r`Vrai ou faux : une suite $(u_n)$ bornée peut être divergente. Répondre par « vrai » ou par « faux ».`, type: "short", answer: { type: "short", accepted: ["vrai"] }, difficulty: 4 },
    { title: r`Limite d'une suite oscillante non bornée`, prompt: r`On pose $u_n=n+2(-1)^n$ pour $n\ge0$. Que peut-on affirmer ?`, type: "qcm", options: [r`La suite $(u_n)$ tend vers $+\infty$.`, r`La suite $(u_n)$ tend vers $-\infty$.`, r`La suite $(u_n)$ converge vers $0$.`, r`La suite $(u_n)$ diverge sans tendre vers $+\infty$ ni vers $-\infty$.`], answer: { type: "qcm", correct: [0] }, difficulty: 4 },
    { title: r`Rang pour une fraction quadratique`, prompt: r`On pose $u_n=\dfrac{n^2}{n+1}$ pour $n\ge1$. Déterminer le plus petit entier $N$ tel que, pour tout $n\ge N$, $u_n>50$.`, type: "numeric", answer: { type: "numeric", value: 51 }, difficulty: 5 },
    { title: r`Suite non bornée sans limite infinie`, prompt: r`Vrai ou faux : si une suite $(u_n)$ n'est pas bornée, alors elle tend vers $+\infty$ ou vers $-\infty$. Répondre par « vrai » ou par « faux ».`, type: "short", answer: { type: "short", accepted: ["faux"] }, difficulty: 5 },
    { title: r`Limite d'une suite perturbée par un terme alterné`, prompt: r`On pose $u_n=n+\dfrac{(-1)^n}{n}$ pour $n\ge1$. Que peut-on affirmer ?`, type: "qcm", options: [r`La suite $(u_n)$ converge vers $0$.`, r`La suite $(u_n)$ tend vers $+\infty$.`, r`La suite $(u_n)$ tend vers $-\infty$.`, r`La suite $(u_n)$ diverge sans limite infinie.`], answer: { type: "qcm", correct: [1] }, difficulty: 6 },
    { title: r`Divergence sans limite infinie`, prompt: r`On pose $u_n=(-1)^n n+\dfrac{1}{n}$ pour $n\ge1$. Que peut-on affirmer ?`, type: "qcm", options: [r`La suite $(u_n)$ tend vers $+\infty$.`, r`La suite $(u_n)$ tend vers $-\infty$.`, r`La suite $(u_n)$ converge vers $0$.`, r`La suite $(u_n)$ diverge sans tendre vers $+\infty$ ni vers $-\infty$.`], answer: { type: "qcm", correct: [3] }, difficulty: 6 },
  ],
  "tle-suites-limites-p3-s2": [
    { title: r`Que dit le théorème d'unicité ?`, prompt: r`Soit $(u_n)$ une suite convergente. Que peut-on affirmer sur sa limite ?`, type: "qcm", options: [r`Elle est nécessairement égale à $0$.`, r`Elle est unique.`, r`Elle peut prendre deux valeurs distinctes.`, r`Elle n'existe pas.`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Calculer le seuil $\varepsilon$ de la preuve`, prompt: r`Soient $L=2$ et $L'=5$ deux réels distincts. Dans la démonstration de l'unicité de la limite, on pose $\varepsilon=\dfrac{\lvert L-L'\rvert}{3}$. Que vaut $\varepsilon$ ?`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 1 },
    { title: r`Énoncé du théorème d'unicité`, prompt: r`Vrai ou faux : une suite convergente $(u_n)$ possède une unique limite. Répondre par « vrai » ou par « faux ».`, type: "short", answer: { type: "short", accepted: ["vrai"] }, difficulty: 1 },
    { title: r`Prendre le maximum de deux rangs`, prompt: r`Dans la démonstration de l'unicité de la limite, on dispose de deux rangs $N_1=4$ et $N_2=9$ tels que les inégalités voulues soient vraies pour $n\ge N_1$ et pour $n\ge N_2$. Quel rang $N=\max(N_1,N_2)$ choisit-on pour avoir les deux inégalités simultanément ?`, type: "numeric", answer: { type: "numeric", value: 9 }, difficulty: 1 },
    { title: r`Conséquences de l'unicité`, prompt: r`Soit $(u_n)$ une suite convergente de limite $L$. Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`Il existe un seul réel qui soit limite de $(u_n)$.`, r`Si $(u_n)$ converge aussi vers $L'$, alors $L'=L$.`, r`Il est possible que $(u_n)$ converge vers deux réels distincts.`, r`Si deux raisonnements démontrent que $(u_n)$ converge, ils aboutissent nécessairement au même réel.`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 2 },
    { title: r`Pourquoi choisir le tiers de l'écart ?`, prompt: r`Dans la démonstration de l'unicité de la limite, pourquoi choisit-on $\varepsilon=\dfrac{\lvert L-L'\rvert}{3}$ ?`, type: "qcm", options: [r`Pour obtenir $2\varepsilon<\lvert L-L'\rvert$, ce qui rend l'inégalité $\lvert L-L'\rvert<2\varepsilon$ contradictoire.`, r`Pour avoir $\varepsilon=1$ dans tous les cas.`, r`Pour que $\lvert u_n-L\rvert<1$ à partir d'un certain rang.`, r`Parce que $\varepsilon$ doit être un entier naturel.`], answer: { type: "qcm", correct: [0] }, difficulty: 2 },
    { title: r`Calculer $\varepsilon$ pour deux limites éloignées`, prompt: r`On suppose qu'une suite converge vers $L=1$ et vers $L'=10$. Dans la démonstration de l'unicité, que vaut $\varepsilon=\dfrac{\lvert L-L'\rvert}{3}$ ?`, type: "numeric", answer: { type: "numeric", value: 3 }, difficulty: 2 },
    { title: r`Inégalité triangulaire dans la preuve`, prompt: r`Vrai ou faux : la démonstration de l'unicité de la limite d'une suite $(u_n)$ utilise l'inégalité triangulaire. Répondre par « vrai » ou par « faux ».`, type: "short", answer: { type: "short", accepted: ["vrai"] }, difficulty: 2 },
    { title: r`Majorer l'écart entre deux limites`, prompt: r`Soient $L$ et $L'$ deux réels et $u_n$ un terme tel que $\lvert L-u_n\rvert<0{,}4$ et $\lvert u_n-L'\rvert<0{,}3$. En appliquant l'inégalité triangulaire, on obtient $\lvert L-L'\rvert<M$. Que vaut $M$ ?`, type: "numeric", answer: { type: "numeric", value: 0.7 }, difficulty: 3 },
    { title: r`Étapes vraies de la démonstration`, prompt: r`Dans la démonstration de l'unicité de la limite, parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`On suppose que $(u_n)$ converge vers deux réels distincts $L$ et $L'$.`, r`On choisit $\varepsilon=\dfrac{\lvert L-L'\rvert}{3}>0$.`, r`Il existe $N_1$ et $N_2$ tels que, pour $n\ge\max(N_1,N_2)$, on ait $\lvert u_n-L\rvert<\varepsilon$ et $\lvert u_n-L'\rvert<\varepsilon$.`, r`On en déduit $\lvert L-L'\rvert<\dfrac23\lvert L-L'\rvert$, ce qui est possible si $\lvert L-L'\rvert$ est assez petit.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 3 },
    { title: r`Inégalité contradictoire finale`, prompt: r`Quelle inégalité stricte obtient-on à la fin de la démonstration de l'unicité de la limite, en supposant $L\ne L'$ ?`, type: "qcm", options: [r`$\lvert L-L'\rvert>\dfrac23\lvert L-L'\rvert$`, r`$\lvert L-L'\rvert=\dfrac23\lvert L-L'\rvert$`, r`$\lvert L-L'\rvert<\dfrac23\lvert L-L'\rvert$`, r`$\lvert L-L'\rvert<0$`], answer: { type: "qcm", correct: [2] }, difficulty: 3 },
    { title: r`Deux boules d'incompatibilité`, prompt: r`Quelle est la plus grande valeur de $\varepsilon>0$ telle qu'il soit impossible de trouver un réel $x$ vérifiant simultanément $\lvert x-1\rvert<\varepsilon$ et $\lvert x-1{,}5\rvert<\varepsilon$ ?`, type: "numeric", answer: { type: "numeric", value: 0.25 }, difficulty: 3 },
    { title: r`Unicité et affirmations logiques`, prompt: r`Parmi les affirmations suivantes portant sur une suite $(u_n)$ et des réels $L,L'$, lesquelles sont vraies ?`, type: "multi", options: [r`Si $(u_n)$ converge vers $2$, elle ne peut pas converger vers $3$.`, r`Si $(u_n)$ converge vers $2$, il est possible qu'elle converge aussi vers $3$.`, r`Si $(u_n)$ converge vers $2$, alors l'affirmation « $(u_n)$ converge vers $3$ » est fausse.`, r`L'unicité de la limite signifie que toute suite $(u_n)$ possède une limite.`], answer: { type: "multi", correct: [0, 2] }, difficulty: 4 },
    { title: r`Retrouver une limite par encadrement`, prompt: r`On suppose qu'une suite $(u_n)$ converge vers un réel $L$ et que, pour tout $n\ge1$, $\lvert u_n-5\rvert<\dfrac1n$. Quelle est la valeur de $L$ ?`, type: "numeric", answer: { type: "numeric", value: 5 }, difficulty: 4 },
    { title: r`Unicité et existence de la limite`, prompt: r`Vrai ou faux : le théorème d'unicité de la limite affirme que toute suite $(u_n)$ possède une limite. Répondre par « vrai » ou par « faux ».`, type: "short", answer: { type: "short", accepted: ["faux"] }, difficulty: 4 },
    { title: r`Écart majoré par $1/n$ pour tout $n$`, prompt: r`Soient $L$ et $L'$ deux réels tels que, pour tout entier $n\ge1$, $\lvert L-L'\rvert<\dfrac1n$. Que peut-on affirmer ?`, type: "qcm", options: [r`$L=L'$.`, r`$L-L'=1$.`, r`$L$ et $L'$ peuvent être distincts si leur écart est très petit.`, r`On ne peut rien conclure sur $L$ et $L'$.`], answer: { type: "qcm", correct: [0] }, difficulty: 4 },
    { title: r`Écart majoré par tout $\varepsilon>0$`, prompt: r`Soient $L$ et $L'$ deux réels tels que, pour tout $\varepsilon>0$, $\lvert L-L'\rvert<\varepsilon$. Quelle est la valeur de $\lvert L-L'\rvert$ ?`, type: "numeric", answer: { type: "numeric", value: 0 }, difficulty: 5 },
    { title: r`Deux limites très proches`, prompt: r`Vrai ou faux : si une suite $(u_n)$ converge vers $L$, il est possible qu'elle converge aussi vers un réel $L'$ différent de $L$ à condition que $\lvert L-L'\rvert$ soit très petit. Répondre par « vrai » ou par « faux ».`, type: "short", answer: { type: "short", accepted: ["faux"] }, difficulty: 5 },
    { title: r`Analyser une démonstration d'unicité`, prompt: r`Un élève écrit : « Supposons que $(u_n)$ converge vers $L$ et vers $L'$. Pour tout $\varepsilon>0$, il existe un rang $N$ tel que $\lvert u_n-L\rvert<\varepsilon$ et $\lvert u_n-L'\rvert<\varepsilon$ pour tout $n\ge N$. Donc $\lvert L-L'\rvert<2\varepsilon$ pour tout $\varepsilon>0$, d'où $L=L'$. » Que peut-on dire de ce raisonnement ?`, type: "qcm", options: [r`Il est faux car il faut nécessairement des rangs différents pour $L$ et $L'$.`, r`Il est faux car l'inégalité triangulaire donne $\lvert L-L'\rvert>2\varepsilon$.`, r`Il est faux car on ne peut pas faire tendre $\varepsilon$ vers $0$.`, r`Il est correct : on peut choisir le même rang $N$ en prenant le maximum des rangs associés à chaque limite.`], answer: { type: "qcm", correct: [3] }, difficulty: 6 },
    { title: r`Suite alternée et théorème d'unicité`, prompt: r`On considère la suite définie par $u_n=(-1)^n$ pour $n\ge0$. Que peut-on affirmer concernant l'unicité de la limite ?`, type: "qcm", options: [r`Elle converge vers $1$ et vers $-1$, ce qui contredit l'unicité de la limite.`, r`Elle ne converge vers aucun réel, donc le théorème d'unicité ne s'applique pas.`, r`Elle converge vers $1$ uniquement.`, r`Elle converge vers $0$.`], answer: { type: "qcm", correct: [1] }, difficulty: 6 },
  ],
  "tle-suites-limites-p3-s3": [
    { title: r`Conséquence de la convergence`, prompt: r`Soit $(u_n)$ une suite convergente. Que peut-on affirmer ?`, type: "qcm", options: [r`Elle est croissante.`, r`Elle est bornée.`, r`Elle est nécessairement positive.`, r`Elle est toujours constante.`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Majoration avec $\varepsilon=1$`, prompt: r`Dans la démonstration du théorème « une suite convergente est bornée », on choisit $\varepsilon=1$. Si la limite vaut $L=3$, quelle valeur $M_1=\lvert L\rvert+1$ majore strictement $\lvert u_n\rvert$ pour $n$ assez grand ?`, type: "numeric", answer: { type: "numeric", value: 4 }, difficulty: 1 },
    { title: r`Énoncé du théorème de bornitude`, prompt: r`Vrai ou faux : toute suite convergente $(u_n)$ est bornée. Répondre par « vrai » ou par « faux ».`, type: "short", answer: { type: "short", accepted: ["vrai"] }, difficulty: 1 },
    { title: r`Prendre le maximum de deux bornes`, prompt: r`Dans la preuve du théorème, on a $M_0=5$ et $\lvert L\rvert+1=4$. Que vaut $M=\max(M_0,\lvert L\rvert+1)$ ?`, type: "numeric", answer: { type: "numeric", value: 5 }, difficulty: 1 },
    { title: r`Convergence, bornitude et contraposée`, prompt: r`Parmi les affirmations suivantes portant sur une suite $(u_n)$, lesquelles sont vraies ?`, type: "multi", options: [r`Toute suite convergente est bornée.`, r`Toute suite bornée est convergente.`, r`Toute suite non bornée est divergente.`, r`Toute suite divergente est non bornée.`], answer: { type: "multi", correct: [0, 2] }, difficulty: 2 },
    { title: r`Choix du seuil dans la démonstration`, prompt: r`Dans la démonstration du théorème « une suite convergente est bornée », quelle valeur de $\varepsilon$ choisit-on pour obtenir une majoration des termes à partir d'un rang $N$ ?`, type: "qcm", options: [r`$\varepsilon=\lvert L\rvert$`, r`$\varepsilon=1$`, r`$\varepsilon=0$`, r`$\varepsilon=M_0$`], answer: { type: "qcm", correct: [1] }, difficulty: 2 },
    { title: r`Majoration pour une limite négative`, prompt: r`On suppose que $(u_n)$ converge vers $L=-2$. Pour $n\ge N$ assez grand, on a $\lvert u_n-L\rvert<1$. Quelle valeur $M_1=\lvert L\rvert+1$ majore strictement $\lvert u_n\rvert$ pour $n\ge N$ ?`, type: "numeric", answer: { type: "numeric", value: 3 }, difficulty: 2 },
    { title: r`La réciproque du théorème`, prompt: r`Vrai ou faux : la réciproque du théorème « toute suite convergente $(u_n)$ est bornée » est vraie, c'est-à-dire que toute suite bornée converge. Répondre par « vrai » ou par « faux ».`, type: "short", answer: { type: "short", accepted: ["faux"] }, difficulty: 2 },
    { title: r`Comparer les deux bornes`, prompt: r`Dans la démonstration du théorème, on a $M_0=6$ et $L=-8$. Que vaut $M=\max(M_0,\lvert L\rvert+1)$ ?`, type: "numeric", answer: { type: "numeric", value: 9 }, difficulty: 3 },
    { title: r`Étapes de la démonstration de bornitude`, prompt: r`Dans la démonstration du théorème « une suite convergente est bornée », parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`On choisit $\varepsilon=1$ et on obtient un rang $N$ tel que $\lvert u_n-L\rvert<1$ pour tout $n\ge N$.`, r`Pour $n\ge N$, on a $\lvert u_n\rvert\le\lvert u_n-L\rvert+\lvert L\rvert<\lvert L\rvert+1$.`, r`Les termes $u_0,u_1,\ldots,u_{N-1}$ sont en nombre fini, donc majorés en valeur absolue par un réel $M_0$.`, r`Il suffit de choisir $M=\lvert L\rvert+1$ sans tenir compte des premiers termes.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 3 },
    { title: r`Suite bornée non nécessairement convergente`, prompt: r`Soit $(u_n)$ une suite bornée. Que peut-on affirmer ?`, type: "qcm", options: [r`Elle converge nécessairement.`, r`Elle est nécessairement croissante.`, r`Elle peut être divergente.`, r`Elle est nécessairement constante.`], answer: { type: "qcm", correct: [2] }, difficulty: 3 },
    { title: r`Rang pour entrer dans la boule de rayon 1`, prompt: r`On pose $u_n=3+\dfrac1n$ pour $n\ge1$. Déterminer le plus petit entier $N$ tel que, pour tout $n\ge N$, $\lvert u_n-3\rvert<1$.`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 3 },
    { title: r`Reconnaître des suites bornées`, prompt: r`Parmi les suites suivantes définies pour $n\ge0$, lesquelles sont bornées ?`, type: "multi", options: [r`$u_n=(-1)^n$`, r`$u_n=n^2$`, r`$u_n=\dfrac{2n+1}{n+1}$`, r`$u_n=n+(-1)^n$`], answer: { type: "multi", correct: [0, 2] }, difficulty: 4 },
    { title: r`Rang pour une fraction rationnelle avec $\varepsilon=1$`, prompt: r`On pose $u_n=\dfrac{3n+2}{n+1}$ pour $n\ge0$. Cette suite converge vers $3$. Déterminer le plus petit entier $N$ tel que, pour tout $n\ge N$, $\lvert u_n-3\rvert<1$.`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 4 },
    { title: r`Bornée donc convergente ?`, prompt: r`Vrai ou faux : la suite définie par $u_n=(-1)^n$ est convergente car elle est bornée. Répondre par « vrai » ou par « faux ».`, type: "short", answer: { type: "short", accepted: ["faux"] }, difficulty: 4 },
    { title: r`Repérer une erreur dans une preuve`, prompt: r`Un élève affirme : « Toute suite convergente est bornée. En effet, avec $\varepsilon=1$, il existe $N$ tel que $\lvert u_n-L\rvert<1$ pour $n\ge N$, donc $\lvert u_n\rvert<\lvert L\rvert+1$ pour tout $n\in\mathbb{N}$. » Quelle est l'erreur de ce raisonnement ?`, type: "qcm", options: [r`Aucune : le raisonnement est correct.`, r`Il oublie de vérifier que $\varepsilon=1>0$.`, r`Il applique la majoration à tous les rangs $n\in\mathbb{N}$, alors qu'elle n'est valable que pour $n\ge N$ : les premiers termes doivent être traités à part.`, r`Il faudrait choisir $\varepsilon=\lvert L\rvert$.`], answer: { type: "qcm", correct: [2] }, difficulty: 4 },
    { title: r`Grand premier terme et queue convergente`, prompt: r`On pose $u_0=10$ et $u_n=\dfrac1n$ pour $n\ge1$. En appliquant la méthode de la démonstration avec $\varepsilon=1$ et $L=0$, on détermine le plus petit rang $N$ tel que $\lvert u_n\rvert<1$ pour tout $n\ge N$, puis $M_0=\max(\lvert u_0\rvert,\ldots,\lvert u_{N-1}\rvert)$ et $M=\max(M_0,\lvert L\rvert+1)$. Que vaut $M$ ?`, type: "numeric", answer: { type: "numeric", value: 10 }, difficulty: 5 },
    { title: r`Contraposée et suites non bornées`, prompt: r`Vrai ou faux : la contraposée du théorème « une suite convergente est bornée » permet d'affirmer que toute suite non bornée $(u_n)$ est divergente. Répondre par « vrai » ou par « faux ».`, type: "short", answer: { type: "short", accepted: ["vrai"] }, difficulty: 5 },
    { title: r`Suite non bornée et nature de la divergence`, prompt: r`Soit $(u_n)$ une suite non bornée. Que peut-on affirmer ?`, type: "qcm", options: [r`Elle converge vers $+\infty$ ou vers $-\infty$.`, r`Elle converge vers un réel.`, r`Elle peut être convergente si ses termes sont grands.`, r`Elle est divergente, mais elle ne tend pas nécessairement vers $+\infty$ ou vers $-\infty$.`], answer: { type: "qcm", correct: [3] }, difficulty: 6 },
    { title: r`Propriétés de la borne $M$ construite`, prompt: r`Dans la démonstration du théorème, on construit $M=\max(M_0,\lvert L\rvert+1)$ où $M_0$ majore les premiers termes. Laquelle des propriétés suivantes est vraie ?`, type: "qcm", options: [r`$M=\max(M_0,\lvert L\rvert+1)$ et $\lvert u_n\rvert\le M$ pour tout $n\in\mathbb{N}$.`, r`$M$ est toujours égal à $\lvert L\rvert+1$.`, r`$M$ est toujours un terme de la suite.`, r`$M$ ne dépend pas de $L$.`], answer: { type: "qcm", correct: [0] }, difficulty: 6 },
  ],
  "tle-suites-limites-p3-s4": [
    { title: r`Une suite non bornée peut-elle converger ?`, prompt: r`Soit $(u_n)$ une suite non bornée. Que peut-on affirmer ?`, type: "qcm", options: [r`Oui, elle peut converger si elle est croissante.`, r`Oui, elle peut converger si elle est alternée.`, r`Non : par contraposée, une suite convergente est bornée.`, r`Cela dépend de la valeur de sa limite.`], answer: { type: "qcm", correct: [2] }, difficulty: 1 },
    { title: r`Rang pour rendre $1/n$ inférieur à $0{,}1$`, prompt: r`On pose $u_n=\dfrac1n$ pour $n\ge1$ et $\varepsilon=0{,}1$. Déterminer le plus petit entier $N$ tel que, pour tout $n\ge N$, $\lvert u_n\rvert<0{,}1$.`, type: "numeric", answer: { type: "numeric", value: 11 }, difficulty: 1 },
    { title: r`Contraposée et suites non bornées`, prompt: r`Vrai ou faux : toute suite non bornée $(u_n)$ est divergente. Répondre par « vrai » ou par « faux ».`, type: "short", answer: { type: "short", accepted: ["vrai"] }, difficulty: 1 },
    { title: r`Rang pour dépasser $50$ avec $n^2$`, prompt: r`On pose $u_n=n^2$ pour $n\ge0$ et $A=50$. En suivant la méthode du cours, quelle valeur obtient-on pour $N=\lfloor\sqrt A\rfloor+1$ ?`, type: "numeric", answer: { type: "numeric", value: 8 }, difficulty: 1 },
    { title: r`Repérer les suites non bornées`, prompt: r`Parmi les suites suivantes, lesquelles sont non bornées et donc ne peuvent pas converger ?`, type: "multi", options: [r`$u_n=n^2$`, r`$u_n=(-1)^n$`, r`$u_n=(-1)^n 2^n$`, r`$u_n=\dfrac1n$`], answer: { type: "multi", correct: [0, 2] }, difficulty: 2 },
    { title: r`Que conclure d'une suite bornée alternée ?`, prompt: r`On pose $u_n=(-1)^n$ pour $n\ge0$. Que peut-on affirmer ?`, type: "qcm", options: [r`Elle converge vers $0$.`, r`Elle converge vers $1$.`, r`Elle tend vers $+\infty$.`, r`Elle est divergente : le caractère borné ne suffit pas à assurer la convergence.`], answer: { type: "qcm", correct: [3] }, difficulty: 2 },
    { title: r`Rang pour $1/\sqrt n$ avec $\varepsilon=0{,}1$`, prompt: r`On pose $u_n=\dfrac1{\sqrt n}$ pour $n\ge1$. Déterminer le plus petit entier $N$ tel que, pour tout $n\ge N$, $\lvert u_n\rvert<0{,}1$.`, type: "numeric", answer: { type: "numeric", value: 101 }, difficulty: 2 },
    { title: r`Modifier un nombre fini de termes d'une suite convergente`, prompt: r`Vrai ou faux : modifier un nombre fini de termes d'une suite convergente $(u_n)$ peut changer sa limite. Répondre par « vrai » ou par « faux ».`, type: "short", answer: { type: "short", accepted: ["faux"] }, difficulty: 2 },
    { title: r`Rang pour dépasser $200$ avec $n^2$`, prompt: r`On pose $u_n=n^2$ pour $n\ge0$ et $A=200$. Déterminer le plus petit entier $N$ tel que, pour tout $n\ge N$, $u_n>A$.`, type: "numeric", answer: { type: "numeric", value: 15 }, difficulty: 3 },
    { title: r`Contraposée et modifications finies`, prompt: r`Parmi les affirmations suivantes portant sur une suite $(u_n)$, lesquelles sont vraies ?`, type: "multi", options: [r`Si $(u_n)$ n'est pas bornée, alors elle ne converge pas.`, r`Si $(u_n)$ est bornée, alors elle converge.`, r`Modifier un nombre fini de termes d'une suite ne change pas sa nature, convergente ou divergente.`, r`Modifier un nombre fini de termes d'une suite convergente peut changer sa limite.`], answer: { type: "multi", correct: [0, 2] }, difficulty: 3 },
    { title: r`Nature de la suite $(-1)^n 2^n$`, prompt: r`On pose $u_n=(-1)^n 2^n$ pour $n\ge0$. Que peut-on affirmer ?`, type: "qcm", options: [r`Elle est bornée car ses termes changent de signe.`, r`Elle n'est pas bornée, donc elle ne peut pas converger.`, r`Elle est bornée et converge vers $0$.`, r`Elle est non bornée mais elle converge vers un réel.`], answer: { type: "qcm", correct: [1] }, difficulty: 3 },
    { title: r`Rang pour $1/\sqrt n$ avec $\varepsilon=0{,}05$`, prompt: r`On pose $u_n=\dfrac1{\sqrt n}$ pour $n\ge1$. Déterminer le plus petit entier $N$ tel que, pour tout $n\ge N$, $\lvert u_n\rvert<0{,}05$.`, type: "numeric", answer: { type: "numeric", value: 401 }, difficulty: 3 },
    { title: r`Modifications finies qui préservent la nature`, prompt: r`Parmi les opérations suivantes sur une suite $(u_n)$, lesquelles ne changent ni sa nature ni sa limite éventuelle ?`, type: "multi", options: [r`Remplacer $u_{100}$ par $1000$ sans modifier les autres termes.`, r`Modifier tous les termes à partir du rang $1000$.`, r`Modifier les trois premiers termes $u_0,u_1,u_2$.`, r`Changer uniquement la valeur de $u_{2026}$.`], answer: { type: "multi", correct: [0, 2, 3] }, difficulty: 4 },
    { title: r`Limite après modification du premier terme`, prompt: r`Soit $(u_n)$ la suite définie par $u_n=\dfrac1n$ pour $n\ge2$ et $u_1=1000$. Quelle est la limite de $(u_n)$ ?`, type: "numeric", answer: { type: "numeric", value: 0 }, difficulty: 4 },
    { title: r`Bien bornée mais divergente`, prompt: r`Vrai ou faux : la suite définie par $u_n=(-1)^n$ est bornée mais divergente. Répondre par « vrai » ou par « faux ».`, type: "short", answer: { type: "short", accepted: ["vrai"] }, difficulty: 4 },
    { title: r`Que sait-on d'une suite divergente ?`, prompt: r`Soit $(u_n)$ une suite divergente. Que peut-on affirmer ?`, type: "qcm", options: [r`Elle est nécessairement non bornée.`, r`Elle est nécessairement bornée.`, r`Elle peut être bornée, comme la suite $u_n=(-1)^n$.`, r`Elle tend nécessairement vers $+\infty$ ou vers $-\infty$.`], answer: { type: "qcm", correct: [2] }, difficulty: 4 },
    { title: r`Rang pour $1/\sqrt n$ avec $\varepsilon=0{,}001$`, prompt: r`On pose $u_n=\dfrac1{\sqrt n}$ pour $n\ge1$. Déterminer le plus petit entier $N$ tel que, pour tout $n\ge N$, $\lvert u_n\rvert<0{,}001$.`, type: "numeric", answer: { type: "numeric", value: 1000001 }, difficulty: 5 },
    { title: r`Modification finie d'une suite divergente`, prompt: r`Vrai ou faux : modifier un nombre fini de termes d'une suite divergente $(u_n)$ peut la rendre convergente. Répondre par « vrai » ou par « faux ».`, type: "short", answer: { type: "short", accepted: ["faux"] }, difficulty: 5 },
    { title: r`Effet d'une modification finie sur une suite convergente`, prompt: r`On modifie un nombre fini de termes d'une suite $(u_n)$ convergente de limite $L$ pour obtenir une suite $(v_n)$. Que peut-on affirmer ?`, type: "qcm", options: [r`La suite $(v_n)$ converge encore vers $L$.`, r`La suite $(v_n)$ peut devenir divergente.`, r`La suite $(v_n)$ converge vers une autre limite que $L$.`, r`La suite $(v_n)$ n'est plus bornée.`], answer: { type: "qcm", correct: [0] }, difficulty: 6 },
    { title: r`Modification finie de la suite $1/n$`, prompt: r`On considère la suite $(u_n)$ définie par $u_n=\dfrac1n$ pour $n\ge1$. On modifie un nombre fini de termes pour obtenir une suite $(v_n)$. Que peut-on affirmer ?`, type: "qcm", options: [r`La suite $(v_n)$ peut être divergente si l'on modifie assez de termes.`, r`La suite $(v_n)$ converge nécessairement vers $0$.`, r`La suite $(v_n)$ peut converger vers une autre limite que $0$.`, r`La suite $(v_n)$ n'est plus bornée si l'un des termes modifiés est très grand.`], answer: { type: "qcm", correct: [1] }, difficulty: 6 },
  ],
  "tle-suites-limites-p4-s0": [
    { title: r`Limite d'une somme de suites`, prompt: r`On considère deux suites $(u_n)$ et $(v_n)$ telles que $u_n \to 3$ et $v_n \to 5$. Quelle est la limite de la suite $(u_n+v_n)$ ?`, type: "qcm", options: [r`$8$`, r`$15$`, r`$2$`, r`On ne peut pas conclure car l'addition de deux limites finies conduit toujours à une forme indéterminée.`], answer: { type: "qcm", correct: [0] }, difficulty: 1 },
    { title: r`Somme de deux suites convergentes`, prompt: r`Soit $(u_n)$ et $(v_n)$ deux suites qui convergent respectivement vers $4$ et $-2$. Quelle est la limite de la suite $(u_n+v_n)$ ?`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 1 },
    { title: r`Vérifier une limite de somme`, prompt: r`Soit $(u_n)$ une suite de limite $5$ et $(v_n)$ une suite de limite $-2$. La suite $(u_n+v_n)$ converge-t-elle vers $3$ ? Répondre par « oui » ou « non ».`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 1 },
    { title: r`Opérations sur les limites finies`, prompt: r`Parmi les propositions suivantes portant sur des suites $(u_n)$ et $(v_n)$ de limites finies $L$ et $L'$, lesquelles sont vraies ?`, type: "multi", options: [r`Si $u_n\to L$ et $v_n\to L'$, alors $u_n+v_n\to L+L'$.`, r`Si $u_n\to L$ et $v_n\to L'$, alors $u_n v_n\to LL'$.`, r`Si $u_n\to 2$ et $v_n\to 5$, alors $\frac{u_n}{v_n}\to\frac25$.`, r`Si $u_n\to 1$ et $v_n\to 0$ avec $v_n\ne0$, alors le théorème garantit que $\frac{u_n}{v_n}$ converge.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 1 },
    { title: r`Combinaison linéaire de limites`, prompt: r`On donne $u_n\to -2$ et $v_n\to 7$. Quelle est la limite de la suite $(3u_n+v_n)$ ?`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 2 },
    { title: r`Bilan de deux opérations`, prompt: r`On sait que $(u_n)$ converge vers $4$ et $(v_n)$ converge vers $-3$. Que peut-on conclure ?`, type: "qcm", options: [r`$u_n+v_n\to -7$ et $u_n v_n\to -12$`, r`$u_n+v_n\to 7$ et $u_n v_n\to 12$`, r`$u_n+v_n\to 1$ et $u_n v_n\to -12$`, r`On ne peut rien conclure : lorsque les deux limites sont de signes contraires, la somme et le produit sont des formes indéterminées.`], answer: { type: "qcm", correct: [2] }, difficulty: 2 },
    { title: r`Produit et quotient de limites`, prompt: r`Soit $(u_n)$ et $(v_n)$ deux suites telles que $u_n\to 5$ et $v_n\to -2$. Quelle est la limite de la suite $\left(u_n v_n + \frac{u_n}{v_n}\right)$ ?`, type: "numeric", answer: { type: "numeric", value: -12.5 }, difficulty: 2 },
    { title: r`Multiplication par un réel`, prompt: r`Soit $(u_n)$ une suite qui converge vers $7$. La suite $(-2u_n)$ converge-t-elle vers $-14$ ? Répondre par « oui » ou « non ».`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 2 },
    { title: r`Propriétés du théorème`, prompt: r`Parmi les propositions suivantes, lesquelles sont vraies pour des suites $(u_n)$ et $(v_n)$ de limites finies $L$ et $L'$ ?`, type: "multi", options: [r`$(u_n+v_n)$ converge vers $L+L'$.`, r`Pour tout réel $\lambda$, $(\lambda u_n)$ converge vers $\lambda L$.`, r`$(u_n v_n)$ converge vers $LL'$.`, r`Si $L'=0$, alors $\frac{u_n}{v_n}$ converge vers $\frac{L}{L'}$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 3 },
    { title: r`Quotient de combinaisons`, prompt: r`On donne $u_n\to 3$ et $v_n\to 2$. Quelle est la limite de la suite $\left(\frac{u_n^2-3v_n}{u_n+v_n}\right)$ ?`, type: "numeric", answer: { type: "numeric", value: 0.6 }, difficulty: 3 },
    { title: r`Quotient d'une somme par un produit`, prompt: r`Soit $(u_n)$ et $(v_n)$ deux suites telles que $u_n\to\frac12$ et $v_n\to\frac23$. Quelle est la limite de la suite $\left(\frac{u_n+v_n}{u_n v_n}\right)$ ?`, type: "numeric", answer: { type: "numeric", value: 3.5 }, difficulty: 3 },
    { title: r`Quotient de combinaisons affines`, prompt: r`On sait que $u_n\to 2$ et $v_n\to 3$. On pose $w_n=\frac{u_nv_n+u_n}{v_n-u_n}$. Que vaut la limite de $(w_n)$ ?`, type: "qcm", options: [r`$2$`, r`$8$`, r`$4$`, r`On ne peut pas conclure, car le numérateur est un produit et une somme de limites, ce qui forme une expression indéterminée.`], answer: { type: "qcm", correct: [1] }, difficulty: 3 },
    { title: r`Quotient par une suite de limite nulle`, prompt: r`Soit $(u_n)$ une suite de limite $2$ et $(v_n)$ une suite qui converge vers $0$, avec $v_n\ne0$ pour tout entier $n$. Le théorème sur les opérations sur les limites finies permet-il d'affirmer que $\frac{u_n}{v_n}$ converge ? Répondre par « oui » ou « non ».`, type: "short", answer: { type: "short", accepted: ["non"] }, difficulty: 4 },
    { title: r`Vrai ou faux sur les limites finies`, prompt: r`Parmi les propositions suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`Si $u_n\to -1$, alors $5u_n\to -5$.`, r`Si $u_n\to 4$ et $v_n\to -2$, alors $\frac{u_n}{v_n}\to -2$.`, r`Si $u_n\to 3$ et $v_n\to 1$, alors $u_nv_n-u_n\to 0$.`, r`Si $u_n\to 2$ et $v_n\to 0$, alors $\frac{u_n}{v_n}\to 0$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 4 },
    { title: r`Expression de trois suites`, prompt: r`Trois suites vérifient $u_n\to 2$, $v_n\to -1$ et $w_n\to 3$. Quelle est la limite de la suite $\left(\frac{u_nv_n+w_n^2}{u_n+v_nw_n}\right)$ ?`, type: "numeric", answer: { type: "numeric", value: -7 }, difficulty: 4 },
    { title: r`Limite d'une expression rationnelle`, prompt: r`On sait que $u_n\to 3$ et $v_n\to 2$. La suite $\left(\frac{u_n^2-v_n}{u_n-v_n}\right)$ a pour limite :`, type: "qcm", options: [r`On ne peut pas conclure, car le quotient fait intervenir le carré d'une suite et conduit à la forme indéterminée $\frac{\infty}{\infty}$.`, r`$\frac75$`, r`$\frac17$`, r`$7$`], answer: { type: "qcm", correct: [3] }, difficulty: 4 },
    { title: r`Limite d'un quotient avec carré`, prompt: r`Soit $(u_n)$ et $(v_n)$ deux suites telles que $u_n\to 2$ et $v_n\to 1$. On pose $w_n=\frac{u_n+v_n}{v_n^2+1}$. Quelle est la limite de $(w_n)$ ?`, type: "qcm", options: [r`$\frac32$`, r`$3$`, r`$2$`, r`On ne peut pas conclure, car $v_n^2+1$ fait intervenir le carré d'une suite de limite $1$, ce qui crée une forme indéterminée au dénominateur.`], answer: { type: "qcm", correct: [0] }, difficulty: 5 },
    { title: r`Inverse d'une suite convergente`, prompt: r`Soit $(u_n)$ une suite qui converge vers $2$ et qui ne s'annule pour aucun entier $n$. La suite $\left(\frac{1}{u_n}\right)$ converge-t-elle ? Répondre par « oui » ou « non ».`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 5 },
    { title: r`Synthèse sur les opérations`, prompt: r`Parmi les propositions suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`Si $u_n\to 1$ et $v_n\to -1$, alors $u_n+v_n\to 0$.`, r`Si $u_n\to 1$ et $v_n\to -1$, alors $u_nv_n\to -1$.`, r`Si $u_n\to 2$ et $v_n\to 4$, alors $\frac{u_n}{v_n}\to\frac12$.`, r`Si $u_n\to 2$ et $v_n\to 4$, alors $u_n-v_n\to 2$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 6 },
    { title: r`Combinaison de trois suites`, prompt: r`On considère trois suites telles que $u_n\to -1$, $v_n\to 3$ et $w_n\to 2$. Quelle est la limite de la suite $\left(\frac{(u_n+w_n)v_n}{u_nv_n+w_n}\right)$ ?`, type: "numeric", answer: { type: "numeric", value: -3 }, difficulty: 6 },
  ],
  "tle-suites-limites-p4-s1": [
    { title: r`Seuils dans la preuve de la somme`, prompt: r`Dans la preuve que $(u_n+v_n)$ converge vers $L+L'$, on se donne $\varepsilon>0$. Quelles majorations choisit-on pour les deux suites ?`, type: "qcm", options: [r`$\lvert u_n-L\rvert<\frac{\varepsilon}{2}$ pour $n\ge N_1$ et $\lvert v_n-L'\rvert<\frac{\varepsilon}{2}$ pour $n\ge N_2$`, r`$\lvert u_n-L\rvert<\varepsilon$ pour $n\ge N_1$ et $\lvert v_n-L'\rvert<\varepsilon$ pour $n\ge N_2$`, r`$\lvert u_n-L\rvert<\frac{\varepsilon}{2}$ pour $n\ge N_1$ et $\lvert v_n-L'\rvert<\frac{\varepsilon}{2}$ pour $n\le N_2$`, r`$\lvert u_n-L\rvert<\frac{\varepsilon}{2}$ pour $n\ge N_1$ et $\lvert v_n-L'\rvert<\frac{\varepsilon}{2}$ pour $n\ge\min(N_1,N_2)$, car il faut prendre le plus petit des deux rangs pour que les deux majorations soient vraies en même temps.`], answer: { type: "qcm", correct: [0] }, difficulty: 1 },
    { title: r`Calculer une majoration avec $\varepsilon$`, prompt: r`Dans la preuve de la somme, on se donne $\varepsilon=0{,}2$. Quelle valeur faut-il imposer comme majoration à chacun des deux écarts $\lvert u_n-L\rvert$ et $\lvert v_n-L'\rvert$ pour que la somme des deux majorations soit inférieure à $\varepsilon$ ?`, type: "numeric", answer: { type: "numeric", value: 0.1 }, difficulty: 1 },
    { title: r`Comparaison avec le maximum des rangs`, prompt: r`Dans la preuve de la convergence de $(u_n+v_n)$ vers $L+L'$, pour $n\ge\max(N_1,N_2)$, a-t-on à la fois $n\ge N_1$ et $n\ge N_2$ ? Répondre par « oui » ou « non ».`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 1 },
    { title: r`Étapes de la preuve de la somme`, prompt: r`Parmi les affirmations suivantes sur l'idée de la preuve de la convergence de $(u_n+v_n)$ vers $L+L'$, lesquelles sont vraies ?`, type: "multi", options: [r`Pour tout $\varepsilon>0$, il existe $N_1$ tel que $\lvert u_n-L\rvert<\frac{\varepsilon}{2}$ pour tout $n\ge N_1$.`, r`On choisit $N=\max(N_1,N_2)$.`, r`On utilise l'inégalité triangulaire pour majorer $\lvert (u_n-L)+(v_n-L')\rvert$ par $\lvert u_n-L\rvert+\lvert v_n-L'\rvert$.`, r`Il suffit de majorer chaque écart par $\varepsilon$ pour que la somme des deux majorations soit inférieure à $\varepsilon$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 1 },
    { title: r`Rang commun aux deux majorations`, prompt: r`Dans la preuve de la somme, on a $N_1=12$ et $N_2=30$. À partir de quel rang $n$ peut-on affirmer simultanément $\lvert u_n-L\rvert<\frac{\varepsilon}{2}$ et $\lvert v_n-L'\rvert<\frac{\varepsilon}{2}$ ?`, type: "numeric", answer: { type: "numeric", value: 30 }, difficulty: 2 },
    { title: r`Majoration dans la preuve du produit`, prompt: r`Dans la preuve de la convergence de $(u_nv_n)$ vers $LL'$, comment majore-t-on $\lvert u_nv_n-LL'\rvert$ ?`, type: "qcm", options: [r`$\lvert u_nv_n-LL'\rvert\le\lvert u_n-L\rvert\,\lvert v_n-L'\rvert$`, r`$\lvert u_nv_n-LL'\rvert\le\lvert u_n\rvert\,\lvert v_n-L'\rvert-\lvert L'\rvert\,\lvert u_n-L\rvert$`, r`$\lvert u_nv_n-LL'\rvert\le\lvert u_n\rvert\,\lvert v_n-L'\rvert+\lvert L'\rvert\,\lvert u_n-L\rvert$`, r`$\lvert u_nv_n-LL'\rvert\le\lvert u_n-L\rvert\,\lvert v_n-L'\rvert+\lvert u_n\rvert\,\lvert v_n-L'\rvert+\lvert L'\rvert\,\lvert u_n-L\rvert$, car il faut appliquer l'inégalité triangulaire deux fois en ajoutant un terme supplémentaire pour être certain du signe.`], answer: { type: "qcm", correct: [2] }, difficulty: 2 },
    { title: r`Seuil avec le majorant $M$`, prompt: r`Dans la preuve du produit, on sait que $\lvert u_n\rvert\le M$ pour tout $n$. On choisit $\delta=\frac{\varepsilon}{2M}$. Pour $\varepsilon=0{,}5$ et $M=5$, quelle est la valeur de $\delta$ ?`, type: "numeric", answer: { type: "numeric", value: 0.05 }, difficulty: 2 },
    { title: r`Suite convergente et suite bornée`, prompt: r`Pour démontrer que le produit de deux suites convergentes $(u_n)$ et $(v_n)$ converge vers $LL'$, on utilise le fait que toute suite convergente est bornée. Ce résultat est-il vrai ? Répondre par « oui » ou « non ».`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 2 },
    { title: r`Justifier les étapes de la preuve`, prompt: r`Parmi les propositions suivantes sur la preuve de la convergence de $(u_n+v_n)$ vers $L+L'$, lesquelles sont vraies ?`, type: "multi", options: [r`Pour $n\ge N_1$, on a $\lvert u_n-L\rvert<\frac{\varepsilon}{2}$ et pour $n\ge N_2$, on a $\lvert v_n-L'\rvert<\frac{\varepsilon}{2}$.`, r`Pour $n\ge\max(N_1,N_2)$, on a $\lvert (u_n+v_n)-(L+L')\rvert\le\lvert u_n-L\rvert+\lvert v_n-L'\rvert$.`, r`On a $(u_n+v_n)-(L+L')=(u_n-L)+(v_n-L')$.`, r`Si $n\ge\min(N_1,N_2)$, les deux majorations sont simultanément vérifiées.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 3 },
    { title: r`Majoration d'une somme de deux écarts`, prompt: r`À un certain rang $n$, on sait que $\lvert u_n-L\rvert<0{,}03$ et $\lvert v_n-L'\rvert<0{,}04$. En utilisant l'inégalité triangulaire, par quel nombre majore-t-on strictement $\lvert (u_n+v_n)-(L+L')\rvert$ ?`, type: "numeric", answer: { type: "numeric", value: 0.07 }, difficulty: 3 },
    { title: r`Majoration avec le tiers de $\varepsilon$`, prompt: r`On donne $\varepsilon=0{,}6$. On impose $\lvert u_n-L\rvert<\frac{\varepsilon}{3}$ et $\lvert v_n-L'\rvert<\frac{\varepsilon}{3}$ pour $n$ assez grand. Quelle majoration stricte obtient-on pour $\lvert (u_n+v_n)-(L+L')\rvert$ ?`, type: "numeric", answer: { type: "numeric", value: 0.4 }, difficulty: 3 },
    { title: r`Rôle du maximum des rangs`, prompt: r`Dans la preuve de la somme, pourquoi choisit-on $N=\max(N_1,N_2)$ ?`, type: "qcm", options: [r`Parce que $\max(N_1,N_2)$ est le plus petit rang à partir duquel les deux suites sont définies.`, r`Parce que si $n\ge\max(N_1,N_2)$, alors $n\ge N_1$ et $n\ge N_2$, donc les deux majorations sont vraies en même temps.`, r`Parce que $\max(N_1,N_2)$ permet de diviser $\varepsilon$ par deux.`, r`Parce que $\max(N_1,N_2)$ est le rang à partir duquel $\lvert u_n-L\rvert<\varepsilon$ et $\lvert v_n-L'\rvert<\varepsilon$ sans avoir besoin de diviser $\varepsilon$ par deux, ce qui simplifie la rédaction.`], answer: { type: "qcm", correct: [1] }, difficulty: 3 },
    { title: r`Vérifier un rang donné`, prompt: r`Dans la preuve de la somme, on a $N_1=4$ et $N_2=9$. Pour $n=7$, les deux majorations sont-elles garanties ? Répondre par « oui » ou « non ».`, type: "short", answer: { type: "short", accepted: ["non"] }, difficulty: 4 },
    { title: r`Preuve du produit par majoration`, prompt: r`Parmi les affirmations suivantes sur la preuve de la convergence du produit $(u_nv_n)$ vers $LL'$, lesquelles sont vraies ?`, type: "multi", options: [r`On écrit $u_nv_n-LL'=u_n(v_n-L')+L'(u_n-L)$.`, r`On utilise le fait que $(u_n)$ est bornée : il existe $M>0$ tel que $\lvert u_n\rvert\le M$ pour tout $n$.`, r`On peut rendre $\lvert u_n\rvert\,\lvert v_n-L'\rvert$ et $\lvert L'\rvert\,\lvert u_n-L\rvert$ arbitrairement petits en choisissant $n$ assez grand.`, r`La suite $(u_n)$ est bornée parce qu'elle est croissante.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 4 },
    { title: r`Seuil dans la majoration du produit`, prompt: r`On sait que $\lvert u_n\rvert\le 4$ pour tout entier $n$. Pour que $\lvert u_n\rvert\,\lvert v_n-L'\rvert<\frac{\varepsilon}{2}$ avec $\varepsilon=1{,}2$, il suffit d'imposer $\lvert v_n-L'\rvert<\delta$. Quelle valeur de $\delta$ convient ?`, type: "numeric", answer: { type: "numeric", value: 0.15 }, difficulty: 4 },
    { title: r`Choisir des majorations pour $\varepsilon=0{,}03$`, prompt: r`Dans la preuve de la somme, on suppose $u_n\to L$ et $v_n\to L'$. On se donne $\varepsilon=0{,}03$. Quelles majorations suffisent pour obtenir $\lvert (u_n+v_n)-(L+L')\rvert<0{,}03$ ?`, type: "qcm", options: [r`$\lvert u_n-L\rvert<0{,}03$ et $\lvert v_n-L'\rvert<0{,}03$, car il suffit que chaque écart soit inférieur à $\varepsilon$ pour que la somme des deux écarts soit inférieure à $\varepsilon$.`, r`$\lvert u_n-L\rvert<0{,}03$ et $\lvert v_n-L'\rvert<0{,}015$`, r`$\lvert u_n-L\rvert<0{,}02$ et $\lvert v_n-L'\rvert<0{,}02$`, r`$\lvert u_n-L\rvert<0{,}015$ et $\lvert v_n-L'\rvert<0{,}015$`], answer: { type: "qcm", correct: [3] }, difficulty: 4 },
    { title: r`Origine du majorant $M$`, prompt: r`Dans la preuve du produit, on écrit $u_nv_n-LL'=u_n(v_n-L')+L'(u_n-L)$. Pourquoi la suite $(u_n)$ peut-elle être majorée en valeur absolue par une constante $M$ ?`, type: "qcm", options: [r`Parce que toute suite convergente est bornée.`, r`Parce que toute suite bornée est convergente.`, r`Parce que $(u_n)$ est croissante et majorée.`, r`Parce que l'on peut choisir $M=\lvert L\rvert+1$ sans utiliser la convergence de $(u_n)$, ce qui rend la majoration valable pour tout entier $n$.`], answer: { type: "qcm", correct: [0] }, difficulty: 5 },
    { title: r`Somme des deux majorations`, prompt: r`Dans la preuve de la somme, on a $\lvert u_n-L\rvert<\frac{\varepsilon}{2}$ pour $n\ge N_1$ et $\lvert v_n-L'\rvert<\frac{\varepsilon}{2}$ pour $n\ge N_2$. Pour $n\ge\max(N_1,N_2)$, la somme $\lvert u_n-L\rvert+\lvert v_n-L'\rvert$ est-elle strictement inférieure à $\varepsilon$ ? Répondre par « oui » ou « non ».`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 5 },
    { title: r`Synthèse sur la démonstration`, prompt: r`Parmi les affirmations suivantes sur la démonstration de la convergence de $(u_n+v_n)$ vers $L+L'$, lesquelles sont vraies ?`, type: "multi", options: [r`L'inégalité triangulaire donne $\lvert (u_n-L)+(v_n-L')\rvert\le\lvert u_n-L\rvert+\lvert v_n-L'\rvert$.`, r`Si $n\ge\max(N_1,N_2)$, alors $n\ge N_1$ et $n\ge N_2$.`, r`On peut remplacer $\frac{\varepsilon}{2}$ par $\frac{\varepsilon}{3}$ dans les deux majorations et conclure encore.`, r`Il faut nécessairement $N_1=N_2$ pour que la preuve fonctionne.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 6 },
    { title: r`Majoration avec le quart de $\varepsilon$`, prompt: r`On se donne $\varepsilon>0$. Dans la preuve de la somme, on choisit $N_1$ tel que $\lvert u_n-L\rvert<\frac{\varepsilon}{4}$ pour $n\ge N_1$ et $N_2$ tel que $\lvert v_n-L'\rvert<\frac{\varepsilon}{4}$ pour $n\ge N_2$. Pour $\varepsilon=0{,}72$, quelle majoration stricte obtient-on pour $\lvert (u_n+v_n)-(L+L')\rvert$ lorsque $n\ge\max(N_1,N_2)$ ?`, type: "numeric", answer: { type: "numeric", value: 0.36 }, difficulty: 6 },
  ],
  "tle-suites-limites-p4-s2": [
    { title: r`Limite d'une somme avec l'infini`, prompt: r`Soit $(u_n)$ et $(v_n)$ deux suites telles que $u_n\to+\infty$ et $v_n\to 5$. Quelle est la limite de $(u_n+v_n)$ ?`, type: "qcm", options: [r`$+\infty$`, r`$5$`, r`$0$`, r`On ne peut pas conclure, car la somme d'une limite infinie et d'une limite finie est toujours une forme indéterminée.`], answer: { type: "qcm", correct: [0] }, difficulty: 1 },
    { title: r`Inverse d'une suite tendant vers l'infini`, prompt: r`Soit $(u_n)$ une suite telle que $u_n\to+\infty$. Quelle est la limite de la suite $\left(\frac{1}{u_n}\right)$ ?`, type: "numeric", answer: { type: "numeric", value: 0 }, difficulty: 1 },
    { title: r`Inverse d'une suite tendant vers moins l'infini`, prompt: r`Soit $(u_n)$ une suite telle que $u_n\to-\infty$. La suite $\left(\frac{1}{u_n}\right)$ converge-t-elle vers $0$ ? Répondre par « oui » ou « non ».`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 1 },
    { title: r`Règles de somme avec l'infini`, prompt: r`Parmi les propositions suivantes sur les sommes de limites, lesquelles sont vraies ?`, type: "multi", options: [r`Si $u_n\to+\infty$ et $v_n\to+\infty$, alors $u_n+v_n\to+\infty$.`, r`Si $u_n\to-\infty$ et $v_n\to-\infty$, alors $u_n+v_n\to-\infty$.`, r`Si $u_n\to+\infty$ et $v_n\to 5$, alors $u_n+v_n\to+\infty$.`, r`Si $u_n\to-\infty$ et $v_n\to 3$, alors $u_n+v_n\to+\infty$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 1 },
    { title: r`Inverse d'une somme infinie`, prompt: r`On donne $u_n\to+\infty$ et $v_n\to 3$. Quelle est la limite de la suite $\left(\frac{1}{u_n+v_n}\right)$ ?`, type: "numeric", answer: { type: "numeric", value: 0 }, difficulty: 2 },
    { title: r`Produit par un nombre négatif`, prompt: r`Soit $(u_n)$ et $(v_n)$ deux suites telles que $u_n\to+\infty$ et $v_n\to -4$. Quelle est la limite de $(u_nv_n)$ ?`, type: "qcm", options: [r`$+\infty$`, r`$0$`, r`$-\infty$`, r`On ne peut pas conclure, car le produit d'une suite qui tend vers $+\infty$ par une suite qui tend vers un nombre négatif est une forme indéterminée.`], answer: { type: "qcm", correct: [2] }, difficulty: 2 },
    { title: r`Ajouter une constante à un inverse`, prompt: r`Soit $(u_n)$ une suite telle que $u_n\to+\infty$. Quelle est la limite de la suite $\left(4+\frac{1}{u_n}\right)$ ?`, type: "numeric", answer: { type: "numeric", value: 4 }, difficulty: 2 },
    { title: r`Inverse d'une suite négative de limite nulle`, prompt: r`Soit $(u_n)$ une suite telle que $u_n\to 0$ et $u_n<0$ à partir d'un certain rang. La suite $\left(\frac{1}{u_n}\right)$ tend-elle vers $-\infty$ ? Répondre par « oui » ou « non ».`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 2 },
    { title: r`Règles de produit avec l'infini`, prompt: r`Parmi les propositions suivantes sur les produits de limites, lesquelles sont vraies ?`, type: "multi", options: [r`Si $u_n\to+\infty$ et $v_n\to 4$, alors $u_nv_n\to+\infty$.`, r`Si $u_n\to+\infty$ et $v_n\to -4$, alors $u_nv_n\to-\infty$.`, r`Si $u_n\to+\infty$ et $v_n\to+\infty$, alors $u_nv_n\to+\infty$.`, r`Si $u_n\to+\infty$ et $v_n\to 0$, alors $u_nv_n\to 0$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 3 },
    { title: r`Différence d'une limite finie et d'un inverse`, prompt: r`On donne $u_n\to+\infty$ et $v_n\to 3$. Quelle est la limite de la suite $\left(v_n-\frac{1}{u_n}\right)$ ?`, type: "numeric", answer: { type: "numeric", value: 3 }, difficulty: 3 },
    { title: r`Quotient d'une suite par elle-même décalée`, prompt: r`Soit $(u_n)$ une suite telle que $u_n\to+\infty$. Quelle est la limite de la suite $\left(\frac{u_n}{u_n+2}\right)$ ?`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 3 },
    { title: r`Inverse d'une suite positive de limite nulle`, prompt: r`Soit $(u_n)$ une suite telle que $u_n\to 0$ et $u_n>0$ à partir d'un certain rang. Que vaut $\lim \frac{1}{u_n}$ ?`, type: "qcm", options: [r`$0$`, r`$+\infty$`, r`$-\infty$`, r`La limite n'existe pas, car on ne peut pas diviser par une quantité qui tend vers $0$ : la suite $\frac{1}{u_n}$ n'a pas de comportement prévisible.`], answer: { type: "qcm", correct: [1] }, difficulty: 3 },
    { title: r`Limite finie de l'inverse`, prompt: r`Soit $(u_n)$ une suite telle que $u_n\to 0$ et $u_n>0$ pour tout entier $n$. La suite $\left(\frac{1}{u_n}\right)$ converge-t-elle vers une limite finie ? Répondre par « oui » ou « non ».`, type: "short", answer: { type: "short", accepted: ["non"] }, difficulty: 4 },
    { title: r`Inverse et quotient avec l'infini`, prompt: r`Parmi les propositions suivantes sur l'inverse et le quotient, lesquelles sont vraies ?`, type: "multi", options: [r`Si $u_n\to-\infty$, alors $\frac{1}{u_n}\to 0$.`, r`Si $u_n\to 0$ et $u_n<0$ à partir d'un certain rang, alors $\frac{1}{u_n}\to-\infty$.`, r`Si $u_n\to 4$ et $v_n\to+\infty$, alors $\frac{u_n}{v_n}\to 0$.`, r`Si $u_n\to+\infty$ et $v_n\to-\infty$, alors $\frac{u_n}{v_n}\to -1$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 4 },
    { title: r`Quotient de deux expressions en inverse`, prompt: r`On donne $u_n\to+\infty$ et $v_n\to+\infty$. Quelle est la limite de la suite $\left(\frac{2+\frac{1}{u_n}}{1+\frac{3}{v_n}}\right)$ ?`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 4 },
    { title: r`Suite bornée divisée par une suite infinie`, prompt: r`Soit $(u_n)$ la suite définie par $u_n=(-1)^n$ et $(v_n)$ la suite définie par $v_n=n^2$. Quelle est la limite de la suite $\left(\frac{u_n}{v_n}\right)$ ?`, type: "qcm", options: [r`On ne peut pas conclure, car le numérateur change de signe à chaque rang et le quotient alterne.`, r`$+\infty$`, r`$-1$`, r`$0$`], answer: { type: "qcm", correct: [3] }, difficulty: 4 },
    { title: r`Quotient d'expressions en $u_n$`, prompt: r`On donne $u_n\to+\infty$ et $v_n\to 2$. On pose $w_n=\frac{u_n+v_n}{u_n-1}$. Quelle est la limite de $(w_n)$ ?`, type: "qcm", options: [r`$1$`, r`$2$`, r`$+\infty$`, r`On ne peut pas conclure, car le quotient de deux quantités qui tendent vers $+\infty$ est une forme indéterminée.`], answer: { type: "qcm", correct: [0] }, difficulty: 5 },
    { title: r`Somme de deux infinis de signes contraires`, prompt: r`Soit $(u_n)$ une suite telle que $u_n\to+\infty$ et $(v_n)$ une suite telle que $v_n\to-\infty$. Peut-on conclure en appliquant directement les règles d'opérations que $(u_n+v_n)$ tend vers $0$ ? Répondre par « oui » ou « non ».`, type: "short", answer: { type: "short", accepted: ["non"] }, difficulty: 5 },
    { title: r`Signe d'un quotient avec l'infini`, prompt: r`Parmi les propositions suivantes sur le signe d'un quotient, lesquelles sont vraies ?`, type: "multi", options: [r`Si $u_n\to 3$ et $v_n\to 0$ avec $v_n>0$ à partir d'un certain rang, alors $\frac{u_n}{v_n}\to+\infty$.`, r`Si $u_n\to 3$ et $v_n\to 0$ avec $v_n<0$ à partir d'un certain rang, alors $\frac{u_n}{v_n}\to-\infty$.`, r`Si $u_n\to -2$ et $v_n\to 0$ avec $v_n<0$ à partir d'un certain rang, alors $\frac{u_n}{v_n}\to+\infty$.`, r`Si $u_n\to -2$ et $v_n\to 0$ avec $v_n>0$ à partir d'un certain rang, alors $\frac{u_n}{v_n}\to+\infty$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 6 },
    { title: r`Quotient avec un paramètre négatif`, prompt: r`On donne $u_n\to+\infty$ et $v_n\to -4$. On pose $w_n=\frac{v_nu_n+1}{u_n-v_n}$. Quelle est la limite de $(w_n)$ ?`, type: "numeric", answer: { type: "numeric", value: -4 }, difficulty: 6 },
  ],
  "tle-suites-limites-p4-s3": [
    { title: r`Reconnaître une forme déterminée`, prompt: r`Parmi les écritures suivantes, laquelle n'est pas une forme indéterminée pour les suites ?`, type: "qcm", options: [r`$+\infty-\infty$, car on ne sait pas laquelle des deux suites l'emporte.`, r`$0\times\infty$, car un produit par une suite de limite nulle peut donner n'importe quoi.`, r`$\frac{\infty}{\infty}$, car le quotient de deux quantités infinies dépend de leur comparaison.`, r`$(+\infty)\times(+\infty)$`], answer: { type: "qcm", correct: [3] }, difficulty: 1 },
    { title: r`Limite d'un quotient de type infini sur infini`, prompt: r`La suite $(u_n)$ définie par $u_n=\frac{n+1}{n}$ pour $n\ge1$ conduit au quotient $\frac{\infty}{\infty}$. Quelle est sa limite ?`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 1 },
    { title: r`Signification d'une forme indéterminée`, prompt: r`Lorsque les règles donnent la forme $+\infty-\infty$, peut-on en déduire que la suite n'a pas de limite ? Répondre par « oui » ou « non ».`, type: "short", answer: { type: "short", accepted: ["non"] }, difficulty: 1 },
    { title: r`Identifier les formes indéterminées`, prompt: r`Parmi les expressions suivantes, lesquelles sont des formes indéterminées pour les suites ?`, type: "multi", options: [r`$(+\infty)+(-\infty)$`, r`$0\times(+\infty)$`, r`$\frac{+\infty}{+\infty}$`, r`$(+\infty)+(+\infty)$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 1 },
    { title: r`Exemple de forme zéro fois l'infini`, prompt: r`On pose $u_n=\frac{1}{n}$ et $v_n=n$ pour $n\ge1$. Le produit $u_nv_n$ conduit à la forme indéterminée $0\times\infty$. Quelle est sa limite ?`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 2 },
    { title: r`Limite d'un quotient en $2+\frac1n$`, prompt: r`La suite $(u_n)$ définie par $u_n=\frac{2n+1}{n}$ conduit au quotient $\frac{\infty}{\infty}$. Quelle est sa limite ?`, type: "qcm", options: [r`$+\infty$`, r`$0$`, r`$2$`, r`On ne peut pas conclure, car le quotient de deux quantités qui tendent vers $+\infty$ est une forme indéterminée : cette suite n'a pas de limite.`], answer: { type: "qcm", correct: [2] }, difficulty: 2 },
    { title: r`Compter les formes indéterminées`, prompt: r`Parmi les quatre expressions suivantes, combien donnent une forme indéterminée ? (1) $(+\infty)+(-\infty)$ ; (2) $(+\infty)\times(-2)$ ; (3) $\frac{0}{0}$ ; (4) $\frac{+\infty}{-\infty}$.`, type: "numeric", answer: { type: "numeric", value: 3 }, difficulty: 2 },
    { title: r`Quotient de deux suites tendant vers plus l'infini`, prompt: r`Les suites $(u_n)$ et $(v_n)$ vérifient $u_n\to+\infty$ et $v_n\to+\infty$. La forme du quotient $\frac{u_n}{v_n}$ est-elle indéterminée ? Répondre par « oui » ou « non ».`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 2 },
    { title: r`Propriétés des formes indéterminées`, prompt: r`Parmi les propositions suivantes sur les formes indéterminées, lesquelles sont vraies ?`, type: "multi", options: [r`Une forme indéterminée ne signifie pas que la suite n'a pas de limite.`, r`Deux quotients de type $\frac{\infty}{\infty}$ peuvent avoir des limites différentes.`, r`Les formes indéterminées pour les suites sont $+\infty-\infty$, $0\times\infty$, $\frac{\infty}{\infty}$ et $\frac{0}{0}$.`, r`Si une suite conduit à la forme $0\times\infty$, alors sa limite est toujours $0$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 3 },
    { title: r`Quotient de polynômes en $n^2$`, prompt: r`La suite $(u_n)$ définie par $u_n=\frac{3n^2+5}{n^2}$ conduit à la forme $\frac{\infty}{\infty}$. Quelle est sa limite ?`, type: "numeric", answer: { type: "numeric", value: 3 }, difficulty: 3 },
    { title: r`Quotient de deux binômes en $n$`, prompt: r`La suite $(u_n)$ définie par $u_n=\frac{2n+3}{n+1}$ conduit à la forme $\frac{\infty}{\infty}$. Quelle est sa limite ?`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 3 },
    { title: r`Somme d'infinis de signes contraires`, prompt: r`On donne $u_n\to+\infty$ et $v_n\to-\infty$. La suite $(u_n+v_n)$ est-elle toujours divergente ?`, type: "qcm", options: [r`Oui, car la somme d'une quantité positive infinie et d'une quantité négative infinie est infinie en valeur absolue.`, r`Non : sa limite dépend des suites, elle peut être finie, infinie ou inexistante.`, r`Oui, elle tend toujours vers $0$.`, r`Non, elle converge toujours vers une limite finie, car les deux infinis s'annulent.`], answer: { type: "qcm", correct: [1] }, difficulty: 3 },
    { title: r`Produit zéro fois l'infini`, prompt: r`Soit $(u_n)$ une suite telle que $u_n\to 0$ et $(v_n)$ une suite telle que $v_n\to+\infty$. Peut-on affirmer que $u_nv_n$ tend vers $0$ ? Répondre par « oui » ou « non ».`, type: "short", answer: { type: "short", accepted: ["non"] }, difficulty: 4 },
    { title: r`Reconnaître une forme indéterminée dans un calcul`, prompt: r`Parmi les calculs de limites suivants, lesquels mettent en jeu une forme indéterminée ?`, type: "multi", options: [r`$u_n\to+\infty$ et $v_n\to-\infty$, limite de $u_n+v_n$.`, r`$u_n\to 0$ et $v_n\to+\infty$, limite de $u_nv_n$.`, r`$u_n\to+\infty$ et $v_n\to+\infty$, limite de $\frac{u_n}{v_n}$.`, r`$u_n\to 5$ et $v_n\to-\infty$, limite de $u_n+v_n$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 4 },
    { title: r`Quotient de deux binômes affines`, prompt: r`Soit $(u_n)$ la suite définie par $u_n=\frac{5n+2}{2n+4}$. Quelle est la limite de $(u_n)$ ?`, type: "numeric", answer: { type: "numeric", value: 2.5 }, difficulty: 4 },
    { title: r`Deux quotients de même forme`, prompt: r`On considère les suites $u_n=\frac{n^2+1}{n}$ et $v_n=\frac{n+1}{n}$. Quelles sont leurs limites ?`, type: "qcm", options: [r`$u_n\to 1$ et $v_n\to+\infty$, car la division par $n$ écrase toujours le numérateur.`, r`$u_n\to+\infty$ et $v_n\to+\infty$`, r`$u_n\to 1$ et $v_n\to 1$`, r`$u_n\to+\infty$ et $v_n\to 1$`], answer: { type: "qcm", correct: [3] }, difficulty: 4 },
    { title: r`Exemple de $0\times\infty$ tendant vers l'infini`, prompt: r`Parmi les couples de suites suivants, lequel illustre la forme $0\times\infty$ avec $u_nv_n\to+\infty$ ?`, type: "qcm", options: [r`$u_n=\frac{1}{n}$ et $v_n=n^2$`, r`$u_n=\frac{1}{n}$ et $v_n=n$`, r`$u_n=\frac{1}{n^2}$ et $v_n=n$`, r`$u_n=\frac{2}{n}$ et $v_n=n$, car la limite d'un produit est le produit des limites et $\frac{2n}{n}$ tend vers $2$.`], answer: { type: "qcm", correct: [0] }, difficulty: 5 },
    { title: r`Produit positif par une suite infinie`, prompt: r`Soit $(u_n)$ et $(v_n)$ deux suites telles que $u_n\to 0$, $v_n\to+\infty$ et $u_n>0$ pour tout $n$. La limite de $u_nv_n$ est-elle forcément $+\infty$ ? Répondre par « oui » ou « non ».`, type: "short", answer: { type: "short", accepted: ["non"] }, difficulty: 5 },
    { title: r`Synthèse sur les formes indéterminées`, prompt: r`Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`La forme $\frac{0}{0}$ est indéterminée.`, r`La forme $\frac{+\infty}{+\infty}$ peut conduire à une limite finie.`, r`La forme $0\times\infty$ peut conduire à une limite nulle.`, r`La forme $+\infty-\infty$ conduit toujours à la limite $0$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 6 },
    { title: r`Quotient de polynômes de degré deux`, prompt: r`Soit $(u_n)$ la suite définie par $u_n=\frac{7n^2+1}{2n^2-3}$ pour $n\ge2$. Quelle est la limite de $(u_n)$ ?`, type: "numeric", answer: { type: "numeric", value: 3.5 }, difficulty: 6 },
  ],
  "tle-suites-limites-p4-s4": [
    { title: r`Limite d'une fraction en $n^2$`, prompt: r`Quelle est la limite de la suite $(u_n)$ définie par $u_n=\frac{2n^2+1}{n^2+3}$ ?`, type: "qcm", options: [r`$0$`, r`$2$`, r`$+\infty$`, r`On ne peut pas conclure, car le quotient de deux suites qui tendent vers $+\infty$ est une forme indéterminée.`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Fraction rationnelle de degré un`, prompt: r`Quelle est la limite de la suite $(u_n)$ définie par $u_n=\frac{3n+1}{n+2}$ ?`, type: "numeric", answer: { type: "numeric", value: 3 }, difficulty: 1 },
    { title: r`Expression conjuguée et racines carrées`, prompt: r`Pour lever l'indétermination de $\sqrt{n+1}-\sqrt{n}$, peut-on multiplier et diviser par l'expression conjuguée $\sqrt{n+1}+\sqrt{n}$ ? Répondre par « oui » ou « non ».`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 1 },
    { title: r`Stratégies pour lever une indétermination`, prompt: r`Parmi les propositions suivantes sur les stratégies de calcul de limites, lesquelles sont vraies ?`, type: "multi", options: [r`Pour une fraction rationnelle en $n$, on factorise le numérateur et le dénominateur par leur terme de plus haut degré.`, r`Pour une différence de racines carrées, on peut utiliser l'expression conjuguée.`, r`Pour un quotient de puissances, on factorise par la puissance de plus grande base.`, r`Pour lever une forme indéterminée, il suffit de remplacer $n$ par $+\infty$ dans l'expression.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 1 },
    { title: r`Somme des premiers entiers divisée par $n^2$`, prompt: r`On pose $S_n=1+2+\cdots+n=\frac{n(n+1)}{2}$. Quelle est la limite de la suite $(u_n)$ définie par $u_n=\frac{S_n}{n^2}$ ?`, type: "numeric", answer: { type: "numeric", value: 0.5 }, difficulty: 2 },
    { title: r`Limite d'une fraction en $n^2$ avec dominante`, prompt: r`Quelle est la limite de la suite $(u_n)$ définie par $u_n=\frac{3n^2-n+2}{n^2+5}$ ?`, type: "qcm", options: [r`$0$`, r`$+\infty$`, r`$3$`, r`La limite n'existe pas, car le numérateur et le dénominateur tendent tous deux vers $+\infty$.`], answer: { type: "qcm", correct: [2] }, difficulty: 2 },
    { title: r`Différence de racines carrées`, prompt: r`Quelle est la limite de la suite $(u_n)$ définie par $u_n=\sqrt{n+1}-\sqrt{n}$ ?`, type: "numeric", answer: { type: "numeric", value: 0 }, difficulty: 2 },
    { title: r`Factorisation par la plus grande base`, prompt: r`Pour lever l'indétermination de $\frac{2^n-3^n}{2^n+3^n}$, peut-on factoriser le numérateur et le dénominateur par $3^n$ ? Répondre par « oui » ou « non ».`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 2 },
    { title: r`Limites d'expressions usuelles`, prompt: r`Parmi les limites suivantes, lesquelles sont exactes ?`, type: "multi", options: [r`$\lim \frac{2n^2+1}{n^2+3}=2$`, r`$\lim (\sqrt{n+1}-\sqrt{n})=0$`, r`$\lim \frac{2^n-3^n}{2^n+3^n}=-1$`, r`$\lim (n-\sqrt{n^2+n})=0$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 3 },
    { title: r`Quotient de puissances de bases deux et trois`, prompt: r`Quelle est la limite de la suite $(u_n)$ définie par $u_n=\frac{3^n+2^n}{3^n-2^n}$ ?`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 3 },
    { title: r`Quantité conjuguée avec $n$ et une racine`, prompt: r`Quelle est la limite de la suite $(u_n)$ définie par $u_n=n-\sqrt{n^2+n}$ ?`, type: "numeric", answer: { type: "numeric", value: -0.5 }, difficulty: 3 },
    { title: r`Puissances avec deux bases`, prompt: r`Quelle est la limite de la suite $(u_n)$ définie par $u_n=\frac{3\cdot 2^n+5^n}{5^n+1}$ ?`, type: "qcm", options: [r`$0$`, r`$1$`, r`$3$`, r`On ne peut pas conclure, car les puissances $2^n$ et $5^n$ tendent toutes deux vers $+\infty$ et leur quotient est une forme indéterminée.`], answer: { type: "qcm", correct: [1] }, difficulty: 3 },
    { title: r`Limite d'une différence avec racine`, prompt: r`La quantité conjuguée de $n-\sqrt{n^2+n}$ est $n+\sqrt{n^2+n}$. En multipliant et en divisant par cette expression, obtient-on la limite $-\frac{1}{2}$ ? Répondre par « oui » ou « non ».`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 4 },
    { title: r`Stratégies adaptées à chaque forme`, prompt: r`Parmi les propositions suivantes, lesquelles décrivent une stratégie correcte de lever d'indétermination ?`, type: "multi", options: [r`Pour lever l'indétermination de $\frac{2n^2-3n+1}{n^2+4}$, on factorise le numérateur et le dénominateur par $n^2$.`, r`Pour lever l'indétermination de $\sqrt{n+1}-\sqrt{n}$, on multiplie et on divise par l'expression conjuguée $\sqrt{n+1}+\sqrt{n}$.`, r`Pour lever l'indétermination de $\frac{2^n-3^n}{2^n+3^n}$, on factorise le numérateur et le dénominateur par $3^n$.`, r`On peut toujours écrire $\lim (u_n+v_n)=\lim u_n+\lim v_n$, même si l'une des limites n'existe pas.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 4 },
    { title: r`Somme des premiers entiers jusqu'à $2n$`, prompt: r`Quelle est la limite de la suite $(u_n)$ définie par $u_n=\frac{1+2+\cdots+2n}{n^2}$ ?`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 4 },
    { title: r`Différence de deux puissances`, prompt: r`Quelle est la limite de la suite $(u_n)$ définie par $u_n=2^n-3^n$ ?`, type: "qcm", options: [r`$-\infty$`, r`$+\infty$`, r`$0$`, r`On ne peut pas conclure, car la différence de deux suites qui tendent vers $+\infty$ est une forme indéterminée et sa limite dépend des suites.`], answer: { type: "qcm", correct: [0] }, difficulty: 4 },
    { title: r`Différence d'une fraction et de $n$`, prompt: r`Quelle est la limite de la suite $(u_n)$ définie par $u_n=\frac{n^2+1}{n+3}-n$ ?`, type: "qcm", options: [r`On ne peut pas conclure, car la différence de deux quantités qui tendent vers $+\infty$ est une forme indéterminée et la limite dépend des suites.`, r`$0$`, r`$+\infty$`, r`$-3$`], answer: { type: "qcm", correct: [3] }, difficulty: 5 },
    { title: r`Condition d'utilisation de la somme des limites`, prompt: r`Peut-on écrire $\lim (u_n+v_n)=\lim u_n+\lim v_n$ lorsque la limite de $(u_n)$ n'existe pas ? Répondre par « oui » ou « non ».`, type: "short", answer: { type: "short", accepted: ["non"] }, difficulty: 5 },
    { title: r`Validité de plusieurs calculs de limites`, prompt: r`Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`Pour lever l'indétermination de $n-\sqrt{n^2+n}$, on peut multiplier et diviser par $n+\sqrt{n^2+n}$, ce qui conduit à la limite $-\frac{1}{2}$.`, r`Pour lever l'indétermination de $\frac{2^n-3^n}{2^n+3^n}$, on factorise par $3^n$ et on obtient la limite $-1$.`, r`Pour lever l'indétermination de $0\times\infty$, il suffit de remplacer $u_nv_n$ par le produit des limites, qui est toujours $0$.`, r`Pour lever l'indétermination de $\frac{2n^2+1}{n^2+3}$, on factorise par $n^2$ au numérateur et au dénominateur, ce qui donne la limite $2$.`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 6 },
    { title: r`Quotient de puissances avec décalage d'indice`, prompt: r`Quelle est la limite de la suite $(u_n)$ définie par $u_n=\frac{2^{n+1}+3^{n+1}}{3^n-2^n}$ ?`, type: "numeric", answer: { type: "numeric", value: 3 }, difficulty: 6 },
  ],
  "tle-suites-limites-p5-s0": [
    { title: r`Calcul d'un terme`, prompt: r`Soit $(u_n)$ la suite géométrique de premier terme $u_0=3$ et de raison $q=2$. Quelle est la valeur de $u_4$ ?`, type: "numeric", answer: { type: "numeric", value: 48 }, difficulty: 1 },
    { title: r`Définition d'une suite géométrique`, prompt: r`Une suite $(u_n)$ est géométrique de raison $q$ si, pour tout $n\in\mathbb{N}$ :`, type: "qcm", options: [r`$u_{n+1}=u_n+q$`, r`$u_{n+1}=q$`, r`$u_{n+1}=qu_n$`, r`$u_n=q^n$`], answer: { type: "qcm", correct: [2] }, difficulty: 1 },
    { title: r`Formule explicite`, prompt: r`Si $(u_n)$ est une suite géométrique de raison $q$, a-t-on $u_n=u_0q^n$ pour tout $n\in\mathbb{N}$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 1 },
    { title: r`Raison égale à un demi`, prompt: r`Soit $(u_n)$ la suite géométrique de premier terme $u_0=2$ et de raison $q=\frac12$. Quelle est la valeur de $u_3$ ?`, type: "numeric", answer: { type: "numeric", value: 0.25 }, difficulty: 1 },
    { title: r`Terme général`, prompt: r`Pour une suite géométrique de raison $q$ et de premier terme $u_0$, on a pour tout $n\in\mathbb{N}$ :`, type: "qcm", options: [r`$u_n=u_0q^n$`, r`$u_n=u_0+nq$`, r`$u_n=u_0q^{n+1}$`, r`$u_n=qu_0^n$`], answer: { type: "qcm", correct: [0] }, difficulty: 2 },
    { title: r`Retrouver le premier terme`, prompt: r`Soit $(u_n)$ une suite géométrique de raison $2$ telle que $u_3=24$. Quelle est la valeur de $u_0$ ?`, type: "numeric", answer: { type: "numeric", value: 3 }, difficulty: 2 },
    { title: r`Raison d'une suite explicite`, prompt: r`La suite définie par $u_n=5\times 3^n$ est géométrique de raison :`, type: "qcm", options: [r`$5$`, r`$3^n$`, r`$15$`, r`$3$`], answer: { type: "qcm", correct: [3] }, difficulty: 2 },
    { title: r`Suite de puissances`, prompt: r`La suite définie par $u_n=2^n$ pour tout $n\in\mathbb{N}$ est-elle géométrique ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 2 },
    { title: r`Propriétés d'une suite géométrique`, prompt: r`Soit $(u_n)$ une suite géométrique de raison $q$ et de premier terme $u_0$. Cocher les affirmations vraies.`, type: "multi", options: [r`$u_{n+1}=qu_n$ pour tout $n$`, r`$u_n=u_0q^n$ pour tout $n$`, r`$u_n=u_0+nq$ pour tout $n$`, r`si $u_0=0$, la suite est nulle`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 3 },
    { title: r`Raison d'une suite avec coefficient`, prompt: r`La suite définie par $u_n=4\left(\frac12\right)^n$ a pour raison :`, type: "qcm", options: [r`$4$`, r`$\frac12$`, r`$2$`, r`$-\frac12$`], answer: { type: "qcm", correct: [1] }, difficulty: 3 },
    { title: r`Suites géométriques successives`, prompt: r`Soit $(u_n)$ la suite définie par $u_0=1$ et $u_{n+1}=3u_n$ pour tout $n\in\mathbb{N}$. Quelle est la valeur de $u_4$ ?`, type: "numeric", answer: { type: "numeric", value: 81 }, difficulty: 3 },
    { title: r`Reconnaître une suite géométrique`, prompt: r`Parmi les suites suivantes, laquelle est géométrique de raison $3$ ?`, type: "qcm", options: [r`$u_n=3n+1$`, r`$u_n=3^n+n$`, r`$u_n=2\times 3^n$`, r`$u_n=n^3$`], answer: { type: "qcm", correct: [2] }, difficulty: 3 },
    { title: r`Terme de rang deux`, prompt: r`On donne $u_0=-2$ et $q=-3$ pour une suite géométrique $(u_n)$. A-t-on $u_2=-18$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 4 },
    { title: r`Relations entre termes`, prompt: r`Soit $(u_n)$ une suite géométrique de raison $q$. Cocher les affirmations vraies.`, type: "multi", options: [r`pour tous $n,m$, $u_n=u_mq^{n-m}$`, r`on a toujours $u_{n+1}-u_n=q$`, r`$u_2=u_0q^2$`, r`$u_3=u_1q^2$`], answer: { type: "multi", correct: [0, 2, 3] }, difficulty: 4 },
    { title: r`Suite géométrique de raison 5`, prompt: r`Soit $(u_n)$ la suite définie par $u_0=2$ et $u_{n+1}=5u_n$ pour tout $n\in\mathbb{N}$. Quelle est la valeur de $u_3$ ?`, type: "numeric", answer: { type: "numeric", value: 250 }, difficulty: 4 },
    { title: r`Raison négative`, prompt: r`Soit $(u_n)$ une suite géométrique de raison $-2$ telle que $u_2=-12$. Quelle est la valeur de $u_0$ ?`, type: "numeric", answer: { type: "numeric", value: -3 }, difficulty: 4 },
    { title: r`Suite auxiliaire géométrique`, prompt: r`Soit $(u_n)$ définie par $u_0=1$ et $u_{n+1}=2u_n+1$. La suite $(v_n)$ définie par $v_n=u_n+1$ est :`, type: "qcm", options: [r`géométrique de raison $2$`, r`arithmétique de raison $2$`, r`géométrique de raison $1$`, r`constante`], answer: { type: "qcm", correct: [0] }, difficulty: 5 },
    { title: r`Suite géométrique à raison négative`, prompt: r`La suite de terme général $u_n=(-3)\times 2^n$ est-elle géométrique ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 5 },
    { title: r`Quotient de deux termes`, prompt: r`Soit $(u_n)$ une suite géométrique de raison $q$ et de premier terme $u_0\ne 0$. Cocher les affirmations vraies.`, type: "multi", options: [r`$u_{n+1}=qu_n$ pour tout $n$`, r`$u_n=u_0q^n$ pour tout $n$`, r`le quotient $u_{n+1}/u_n$ vaut $q$ pour tout $n$`, r`$u_n$ est toujours croissante`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 6 },
    { title: r`Suite auxiliaire et rang 4`, prompt: r`Soit $(u_n)$ définie par $u_0=3$ et $u_{n+1}=2u_n+1$. On pose $v_n=u_n+1$. Quelle est la valeur de $v_4$ ?`, type: "numeric", answer: { type: "numeric", value: 64 }, difficulty: 6 },
  ],
  "tle-suites-limites-p5-s1": [
    { title: r`Limite d'une puissance décroissante`, prompt: r`Quelle est la limite de la suite $\left(\frac34\right)^n$ lorsque $n$ tend vers $+\infty$ ?`, type: "numeric", answer: { type: "numeric", value: 0 }, difficulty: 1 },
    { title: r`Cas $q>1$`, prompt: r`Si $q>1$, alors $\lim_{n\to+\infty}q^n$ vaut :`, type: "qcm", options: [r`$0$`, r`$1$`, r`$q$`, r`$+\infty$`], answer: { type: "qcm", correct: [3] }, difficulty: 1 },
    { title: r`Cas $|q|<1$`, prompt: r`Si $|q|<1$, a-t-on $\lim_{n\to+\infty}q^n=0$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 1 },
    { title: r`Raison négative de module inférieur à 1`, prompt: r`Quelle est la limite de la suite $\left(-\frac12\right)^n$ lorsque $n$ tend vers $+\infty$ ?`, type: "numeric", answer: { type: "numeric", value: 0 }, difficulty: 1 },
    { title: r`Cas $q=1$`, prompt: r`Si $q=1$, alors $\lim_{n\to+\infty}q^n$ est égale à :`, type: "qcm", options: [r`$0$`, r`$1$`, r`$+\infty$`, r`$n$`], answer: { type: "qcm", correct: [1] }, difficulty: 2 },
    { title: r`Puissance de $7/8$`, prompt: r`Quelle est la limite de la suite $\left(\frac78\right)^n$ lorsque $n$ tend vers $+\infty$ ?`, type: "numeric", answer: { type: "numeric", value: 0 }, difficulty: 2 },
    { title: r`Raison égale à $-2$`, prompt: r`La suite $\left((-2)^n\right)$ :`, type: "qcm", options: [r`diverge`, r`converge vers $0$`, r`converge vers $-2$`, r`converge vers $1$`], answer: { type: "qcm", correct: [0] }, difficulty: 2 },
    { title: r`Suite alternée`, prompt: r`La suite $\left((-1)^n\right)$ converge-t-elle ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["non"] }, difficulty: 2 },
    { title: r`Raisons qui donnent une limite nulle`, prompt: r`Cocher les valeurs de $q$ pour lesquelles $\lim_{n\to+\infty}q^n=0$.`, type: "multi", options: [r`$q=\frac12$`, r`$q=-\frac13$`, r`$q=0$`, r`$q=-2$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 3 },
    { title: r`Puissance de $5/4$`, prompt: r`La suite définie par $u_n=\left(\frac54\right)^n$ :`, type: "qcm", options: [r`converge vers $0$`, r`converge vers $\frac54$`, r`tend vers $+\infty$`, r`converge vers $1$`], answer: { type: "qcm", correct: [2] }, difficulty: 3 },
    { title: r`Limite d'une somme`, prompt: r`Quelle est la limite de la suite $u_n=2\left(\frac12\right)^n+3$ lorsque $n$ tend vers $+\infty$ ?`, type: "numeric", answer: { type: "numeric", value: 3 }, difficulty: 3 },
    { title: r`Limite avec coefficient`, prompt: r`Quelle est la limite de la suite $u_n=3\left(\frac23\right)^n$ lorsque $n$ tend vers $+\infty$ ?`, type: "qcm", options: [r`$3$`, r`$2$`, r`$+\infty$`, r`$0$`], answer: { type: "qcm", correct: [3] }, difficulty: 3 },
    { title: r`Raison $-3/2$`, prompt: r`La suite $\left(\left(-\frac32\right)^n\right)$ converge-t-elle ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["non"] }, difficulty: 4 },
    { title: r`Bilan sur le théorème`, prompt: r`Soit $q\in\mathbb{R}$. Cocher les affirmations vraies sur la suite $(q^n)$.`, type: "multi", options: [r`si $q>1$, alors $\lim_{n\to+\infty}q^n=+\infty$`, r`si $|q|<1$, alors $\lim_{n\to+\infty}q^n=0$`, r`si $q=-1$, alors $(q^n)$ converge vers $1$`, r`si $q\le -1$, alors $(q^n)$ diverge`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 4 },
    { title: r`Limite avec coefficient décimal`, prompt: r`Quelle est la limite de la suite $u_n=5\times(0{,}8)^n$ lorsque $n$ tend vers $+\infty$ ?`, type: "numeric", answer: { type: "numeric", value: 0 }, difficulty: 4 },
    { title: r`Quotient de puissances`, prompt: r`Quelle est la limite de la suite $u_n=\frac{3^n+1}{3^n}$ lorsque $n$ tend vers $+\infty$ ?`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 4 },
    { title: r`Rôle de l'inégalité de Bernoulli`, prompt: r`Pour $q>1$, on écrit $q=1+a$ avec $a>0$. L'inégalité de Bernoulli donne $q^n\ge 1+na$. On en déduit que :`, type: "qcm", options: [r`$(q^n)$ converge vers $1$`, r`$(q^n)$ tend vers $+\infty$`, r`$(q^n)$ est majorée`, r`$(q^n)$ tend vers $0$`], answer: { type: "qcm", correct: [1] }, difficulty: 5 },
    { title: r`Cas $q=-1$`, prompt: r`Si $q=-1$, la suite $(q^n)$ converge-t-elle ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["non"] }, difficulty: 5 },
    { title: r`Suites divergentes`, prompt: r`Cocher les suites qui divergent.`, type: "multi", options: [r`$u_n=(-1)^n$`, r`$u_n=(0{,}9)^n$`, r`$u_n=(-2)^n$`, r`$u_n=\left(\frac32\right)^n$`], answer: { type: "multi", correct: [0, 2, 3] }, difficulty: 6 },
    { title: r`Quotient $2^n/(3^n+1)$`, prompt: r`Quelle est la limite de la suite $u_n=\frac{2^n}{3^n+1}$ lorsque $n$ tend vers $+\infty$ ?`, type: "numeric", answer: { type: "numeric", value: 0 }, difficulty: 6 },
  ],
  "tle-suites-limites-p5-s2": [
    { title: r`Limite d'une suite géométrique`, prompt: r`Soit $(u_n)$ la suite définie par $u_n=5\left(\frac12\right)^n$. Quelle est la limite de $(u_n)$ lorsque $n$ tend vers $+\infty$ ?`, type: "numeric", answer: { type: "numeric", value: 0 }, difficulty: 1 },
    { title: r`Premier terme négatif et raison supérieure à 1`, prompt: r`Si $u_0=-3$ et $q=2$, alors la limite de la suite $(u_n)$ est :`, type: "qcm", options: [r`$-\infty$`, r`$+\infty$`, r`$0$`, r`$-3$`], answer: { type: "qcm", correct: [0] }, difficulty: 1 },
    { title: r`Suite nulle`, prompt: r`Si $u_0=0$, la suite définie par $u_n=u_0q^n$ converge-t-elle vers $0$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 1 },
    { title: r`Raison égale à 1`, prompt: r`Soit $(u_n)$ la suite définie par $u_n=4\times 1^n$. Quelle est la limite de $(u_n)$ lorsque $n$ tend vers $+\infty$ ?`, type: "numeric", answer: { type: "numeric", value: 4 }, difficulty: 1 },
    { title: r`Raison un demi et premier terme positif`, prompt: r`Si $u_0=7$ et $q=\frac12$, la limite de la suite $(u_n)$ est :`, type: "qcm", options: [r`$7$`, r`$\frac12$`, r`$0$`, r`$+\infty$`], answer: { type: "qcm", correct: [2] }, difficulty: 2 },
    { title: r`Raison négative de module inférieur à 1`, prompt: r`Soit $(u_n)$ la suite définie par $u_n=-6\left(-\frac12\right)^n$. Quelle est la limite de $(u_n)$ lorsque $n$ tend vers $+\infty$ ?`, type: "numeric", answer: { type: "numeric", value: 0 }, difficulty: 2 },
    { title: r`Premier terme positif et raison 3`, prompt: r`Si $u_0=2$ et $q=3$, alors la suite $(u_n)$ :`, type: "qcm", options: [r`converge vers $2$`, r`tend vers $+\infty$`, r`tend vers $-\infty$`, r`converge vers $0$`], answer: { type: "qcm", correct: [1] }, difficulty: 2 },
    { title: r`Divergence vers moins l'infini`, prompt: r`Si $u_0=-5$ et $q=4$, la suite $(u_n)$ tend-elle vers $-\infty$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 2 },
    { title: r`Suites qui convergent vers 0`, prompt: r`Cocher les cas où la suite $(u_n)$ de terme $u_n=u_0q^n$ converge vers $0$.`, type: "multi", options: [r`$u_0=3$ et $q=\frac12$`, r`$u_0=3$ et $q=2$`, r`$u_0=-4$ et $q=-\frac13$`, r`$u_0=0$ et $q=5$`], answer: { type: "multi", correct: [0, 2, 3] }, difficulty: 3 },
    { title: r`Raison égale à $-1$`, prompt: r`Si $u_0=-2$ et $q=-1$, la suite $(u_n)$ :`, type: "qcm", options: [r`converge vers $-2$`, r`converge vers $2$`, r`converge vers $0$`, r`diverge`], answer: { type: "qcm", correct: [3] }, difficulty: 3 },
    { title: r`Suite constante`, prompt: r`Soit $(u_n)$ la suite définie par $u_n=12\times 1^n$. Quelle est la limite de $(u_n)$ lorsque $n$ tend vers $+\infty$ ?`, type: "numeric", answer: { type: "numeric", value: 12 }, difficulty: 3 },
    { title: r`Raison inférieure à $-1$`, prompt: r`La suite définie par $u_n=-5\times(-2)^n$ :`, type: "qcm", options: [r`diverge`, r`converge vers $0$`, r`tend vers $-\infty$`, r`converge vers $-5$`], answer: { type: "qcm", correct: [0] }, difficulty: 3 },
    { title: r`Suite alternée`, prompt: r`La suite définie par $u_n=3\times(-1)^n$ converge-t-elle ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["non"] }, difficulty: 4 },
    { title: r`Bilan sur la limite de $u_0q^n$`, prompt: r`Soit $u_0\ne 0$ et $q\in\mathbb{R}$. Cocher les affirmations vraies sur la suite $u_n=u_0q^n$.`, type: "multi", options: [r`si $|q|<1$, alors $u_n\to 0$`, r`si $q>1$ et $u_0<0$, alors $u_n\to -\infty$`, r`si $q=1$, alors $u_n\to u_0$`, r`si $q\le -1$, alors $u_n\to 0$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 4 },
    { title: r`Premier terme négatif et raison 1`, prompt: r`Soit $(u_n)$ la suite définie par $u_n=-9\times 1^n$. Quelle est la limite de $(u_n)$ lorsque $n$ tend vers $+\infty$ ?`, type: "numeric", answer: { type: "numeric", value: -9 }, difficulty: 4 },
    { title: r`Suite récurrente géométrique`, prompt: r`Soit $(u_n)$ la suite définie par $u_0=3$ et $u_{n+1}=\frac12u_n$ pour tout $n\in\mathbb{N}$. Quelle est la limite de $(u_n)$ lorsque $n$ tend vers $+\infty$ ?`, type: "numeric", answer: { type: "numeric", value: 0 }, difficulty: 4 },
    { title: r`Raison égale à $-3$`, prompt: r`On donne $u_0=-4$ et $q=-3$. La suite $(u_n)$ :`, type: "qcm", options: [r`tend vers $-\infty$`, r`tend vers $+\infty$`, r`diverge sans limite infinie`, r`converge vers $0$`], answer: { type: "qcm", correct: [2] }, difficulty: 5 },
    { title: r`Premier terme positif et raison $-1$`, prompt: r`Si $u_0=2$ et $q=-1$, la suite $(u_n)$ converge-t-elle ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["non"] }, difficulty: 5 },
    { title: r`Suites qui tendent vers $+\infty$`, prompt: r`Cocher les suites qui tendent vers $+\infty$.`, type: "multi", options: [r`$u_n=-3\times 2^n$`, r`$u_n=2\times 3^n$`, r`$u_n=0{,}1\times 10^n$`, r`$u_n=5\times(1{,}2)^n$`], answer: { type: "multi", correct: [1, 2, 3] }, difficulty: 6 },
    { title: r`Limite avec raison un quart`, prompt: r`Soit $(u_n)$ la suite définie par $u_n=8\times(0{,}25)^n$. Quelle est la limite de $(u_n)$ lorsque $n$ tend vers $+\infty$ ?`, type: "numeric", answer: { type: "numeric", value: 0 }, difficulty: 6 },
  ],
  "tle-suites-limites-p5-s3": [
    { title: r`Somme de trois termes`, prompt: r`Soit $(u_n)$ la suite géométrique de premier terme $u_0=2$ et de raison $q=3$. Quelle est la valeur de $S_2=u_0+u_1+u_2$ ?`, type: "numeric", answer: { type: "numeric", value: 26 }, difficulty: 1 },
    { title: r`Formule de la somme`, prompt: r`Pour $q\ne 1$, la somme $S_n=\sum_{k=0}^{n}u_0q^k$ vaut :`, type: "qcm", options: [r`$u_0\frac{1-q^n}{1-q}$`, r`$u_0\frac{1-q^{n+1}}{1-q}$`, r`$u_0\frac{1-q^{n+1}}{q-1}$`, r`$(n+1)u_0$`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Cas de la raison 1`, prompt: r`Pour $q=1$, a-t-on $S_n=(n+1)u_0$ pour tout $n\in\mathbb{N}$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 1 },
    { title: r`Somme des puissances de 2`, prompt: r`Quelle est la valeur de la somme $S_3=1+2+4+8$ ?`, type: "numeric", answer: { type: "numeric", value: 15 }, difficulty: 1 },
    { title: r`Somme dans le cas $q=1$`, prompt: r`Pour $q=1$, la somme $S_n=\sum_{k=0}^{n}u_0q^k$ vaut :`, type: "qcm", options: [r`$u_0$`, r`$u_0^n$`, r`$\frac{u_0}{n+1}$`, r`$(n+1)u_0$`], answer: { type: "qcm", correct: [3] }, difficulty: 2 },
    { title: r`Somme de trois termes de raison 2`, prompt: r`Soit $(u_n)$ la suite géométrique de premier terme $u_0=3$ et de raison $q=2$. Quelle est la valeur de $S_2=u_0+u_1+u_2$ ?`, type: "numeric", answer: { type: "numeric", value: 21 }, difficulty: 2 },
    { title: r`Somme $1+2+4$`, prompt: r`La somme $S_2=1+2+4$ vaut :`, type: "qcm", options: [r`$6$`, r`$8$`, r`$7$`, r`$9$`], answer: { type: "qcm", correct: [2] }, difficulty: 2 },
    { title: r`Nombre de termes`, prompt: r`La somme $S_n=\sum_{k=0}^{n}u_0q^k$ comporte-t-elle $n+1$ termes ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 2 },
    { title: r`Formules de somme`, prompt: r`Cocher les formules vraies pour $S_n=\sum_{k=0}^{n}u_0q^k$.`, type: "multi", options: [r`si $q\ne 1$, $S_n=u_0\frac{1-q^{n+1}}{1-q}$`, r`si $q=1$, $S_n=(n+1)u_0$`, r`pour tout $q$, $S_n=u_0\frac{1-q^n}{1-q}$`, r`si $q\ne 1$, $S_n=u_0\frac{q^{n+1}-1}{q-1}$`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 3 },
    { title: r`Somme $2+6+18+54$`, prompt: r`La somme $S_3=2+6+18+54$ vaut :`, type: "qcm", options: [r`$80$`, r`$78$`, r`$81$`, r`$72$`], answer: { type: "qcm", correct: [0] }, difficulty: 3 },
    { title: r`Somme avec raison un demi`, prompt: r`Soit $(u_n)$ la suite géométrique de premier terme $u_0=8$ et de raison $q=\frac12$. Quelle est la valeur de $S_3=u_0+u_1+u_2+u_3$ ?`, type: "numeric", answer: { type: "numeric", value: 15 }, difficulty: 3 },
    { title: r`Somme $3+6+12$`, prompt: r`La somme $S_2=3+6+12$ vaut :`, type: "qcm", options: [r`$18$`, r`$21$`, r`$24$`, r`$20$`], answer: { type: "qcm", correct: [1] }, difficulty: 3 },
    { title: r`Somme avec raison 1`, prompt: r`Pour $u_0=2$, $q=1$ et $n=4$, a-t-on $S_4=10$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 4 },
    { title: r`Propriétés de $S_n$`, prompt: r`Soit $(u_n)$ une suite géométrique de raison $q$ et $S_n=u_0+u_1+\cdots+u_n$. Cocher les affirmations vraies.`, type: "multi", options: [r`si $q=1$, $S_n=(n+1)u_0$`, r`si $q\ne 1$, $S_n=u_0\frac{1-q^{n+1}}{1-q}$ comporte $n$ termes`, r`si $q\ne 1$, $S_n=u_0\frac{1-q^{n+1}}{1-q}$`, r`le dernier terme de $S_n$ est $u_0q^n$`], answer: { type: "multi", correct: [0, 2, 3] }, difficulty: 4 },
    { title: r`Somme de raison 3`, prompt: r`Soit $(u_n)$ la suite géométrique de premier terme $u_0=2$ et de raison $q=3$. Quelle est la valeur de $S_3=u_0+u_1+u_2+u_3$ ?`, type: "numeric", answer: { type: "numeric", value: 80 }, difficulty: 4 },
    { title: r`Somme de raison 2`, prompt: r`Soit $(u_n)$ la suite géométrique de premier terme $u_0=3$ et de raison $q=2$. Quelle est la valeur de $S_3=u_0+u_1+u_2+u_3$ ?`, type: "numeric", answer: { type: "numeric", value: 45 }, difficulty: 4 },
    { title: r`Exposant dans la formule`, prompt: r`Dans la formule $S_n=u_0\frac{1-q^{n+1}}{1-q}$ valable pour $q\ne 1$, pour $n=4$, l'exposant de $q$ est :`, type: "qcm", options: [r`$3$`, r`$4$`, r`$6$`, r`$5$`], answer: { type: "qcm", correct: [3] }, difficulty: 5 },
    { title: r`Somme avec raison 1 au rang 2`, prompt: r`Pour $u_0=3$, $q=1$ et $n=2$, a-t-on $S_2=9$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 5 },
    { title: r`Égalités de sommes`, prompt: r`Cocher les égalités vraies.`, type: "multi", options: [r`pour $u_0=1$, $q=2$, $n=3$ : $S_3=15$`, r`pour $u_0=2$, $q=1$, $n=3$ : $S_3=8$`, r`pour $u_0=1$, $q=3$, $n=2$ : $S_2=13$`, r`pour $u_0=1$, $q=2$, $n=3$ : $S_3=16$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 6 },
    { title: r`Somme des premiers termes`, prompt: r`Soit $(u_n)$ la suite géométrique de premier terme $u_0=4$ et de raison $q=\frac12$. Quelle est la valeur de $S_2=u_0+u_1+u_2$ ?`, type: "numeric", answer: { type: "numeric", value: 7 }, difficulty: 6 },
  ],
  "tle-suites-limites-p5-s4": [
    { title: r`Limite d'une somme géométrique`, prompt: r`Soit $(u_n)$ la suite géométrique de premier terme $u_0=3$ et de raison $q=\frac12$. Quelle est la limite de $S_n=\sum_{k=0}^{n}u_k$ lorsque $n$ tend vers $+\infty$ ?`, type: "numeric", answer: { type: "numeric", value: 6 }, difficulty: 1 },
    { title: r`Formule de la limite`, prompt: r`Si $|q|<1$, la limite de $S_n=u_0\frac{1-q^{n+1}}{1-q}$ lorsque $n$ tend vers $+\infty$ est :`, type: "qcm", options: [r`$0$`, r`$u_0$`, r`$\frac{u_0}{1-q}$`, r`$+\infty$`], answer: { type: "qcm", correct: [2] }, difficulty: 1 },
    { title: r`Vérification numérique`, prompt: r`Si $u_0=4$ et $q=\frac12$, la limite de $S_n=\sum_{k=0}^{n}u_0q^k$ vaut-elle $8$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 1 },
    { title: r`Somme de raison un tiers`, prompt: r`Soit $(u_n)$ la suite géométrique de premier terme $u_0=2$ et de raison $q=\frac13$. Quelle est la limite de $S_n=\sum_{k=0}^{n}u_k$ lorsque $n$ tend vers $+\infty$ ?`, type: "numeric", answer: { type: "numeric", value: 3 }, difficulty: 1 },
    { title: r`Somme des puissances de un demi`, prompt: r`La somme $S_n=1+\frac12+\cdots+\left(\frac12\right)^n$ tend vers :`, type: "qcm", options: [r`$2$`, r`$1$`, r`$\frac12$`, r`$+\infty$`], answer: { type: "qcm", correct: [0] }, difficulty: 2 },
    { title: r`Limite avec raison un cinquième`, prompt: r`Soit $(u_n)$ la suite géométrique de premier terme $u_0=5$ et de raison $q=\frac15$. Quelle est la limite de $S_n=\sum_{k=0}^{n}u_k$ lorsque $n$ tend vers $+\infty$ ?`, type: "numeric", answer: { type: "numeric", value: 6.25 }, difficulty: 2 },
    { title: r`Raison supérieure à 1 et premier terme positif`, prompt: r`Si $u_0=2$ et $q=3$, alors la somme $S_n=\sum_{k=0}^{n}u_0q^k$ :`, type: "qcm", options: [r`converge vers $2$`, r`converge vers $-1$`, r`converge vers $0$`, r`tend vers $+\infty$`], answer: { type: "qcm", correct: [3] }, difficulty: 2 },
    { title: r`Convergence de la somme`, prompt: r`Si $|q|<1$, la suite $(S_n)$ définie par $S_n=\sum_{k=0}^{n}u_0q^k$ est-elle convergente ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 2 },
    { title: r`Bilan sur la limite de $S_n$`, prompt: r`Cocher les affirmations vraies sur $S_n=\sum_{k=0}^{n}u_0q^k$.`, type: "multi", options: [r`si $|q|<1$, alors $S_n\to \frac{u_0}{1-q}$`, r`si $q=1$ et $u_0\ne 0$, alors $(S_n)$ diverge`, r`si $q>1$ et $u_0>0$, alors $S_n\to -\infty$`, r`si $q>1$ et $u_0<0$, alors $S_n\to -\infty$`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 3 },
    { title: r`Somme des puissances de un tiers`, prompt: r`La somme $S_n=\sum_{k=0}^{n}\left(\frac13\right)^k$ tend vers :`, type: "qcm", options: [r`$\frac13$`, r`$\frac32$`, r`$1$`, r`$3$`], answer: { type: "qcm", correct: [1] }, difficulty: 3 },
    { title: r`Limite avec raison un quart`, prompt: r`Soit $(u_n)$ la suite géométrique de premier terme $u_0=6$ et de raison $q=\frac14$. Quelle est la limite de $S_n=\sum_{k=0}^{n}u_k$ lorsque $n$ tend vers $+\infty$ ?`, type: "numeric", answer: { type: "numeric", value: 8 }, difficulty: 3 },
    { title: r`Raison égale à 1 et premier terme positif`, prompt: r`Si $u_0=3$ et $q=1$, la suite $(S_n)$ définie par $S_n=\sum_{k=0}^{n}u_0q^k$ :`, type: "qcm", options: [r`converge vers $3$`, r`converge vers $0$`, r`tend vers $+\infty$`, r`tend vers $-\infty$`], answer: { type: "qcm", correct: [2] }, difficulty: 3 },
    { title: r`Raison égale à 1 et premier terme négatif`, prompt: r`Si $u_0=-2$ et $q=1$, la suite $(S_n)$ définie par $S_n=\sum_{k=0}^{n}u_0q^k$ tend-elle vers $-\infty$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 4 },
    { title: r`Cas de convergence de $S_n$`, prompt: r`Cocher les cas où la suite $(S_n)$ définie par $S_n=\sum_{k=0}^{n}u_0q^k$ converge.`, type: "multi", options: [r`$u_0=4$ et $q=\frac12$`, r`$u_0=1$ et $q=2$`, r`$u_0=-3$ et $q=-\frac12$`, r`$u_0=0$ et $q=5$`], answer: { type: "multi", correct: [0, 2, 3] }, difficulty: 4 },
    { title: r`Limite avec raison un cinquième et premier terme 10`, prompt: r`Soit $(u_n)$ la suite géométrique de premier terme $u_0=10$ et de raison $q=\frac15$. Quelle est la limite de $S_n=\sum_{k=0}^{n}u_k$ lorsque $n$ tend vers $+\infty$ ?`, type: "numeric", answer: { type: "numeric", value: 12.5 }, difficulty: 4 },
    { title: r`Limite avec raison deux tiers`, prompt: r`Soit $(u_n)$ la suite géométrique de premier terme $u_0=9$ et de raison $q=\frac23$. Quelle est la limite de $S_n=\sum_{k=0}^{n}u_k$ lorsque $n$ tend vers $+\infty$ ?`, type: "numeric", answer: { type: "numeric", value: 27 }, difficulty: 4 },
    { title: r`Raison supérieure à 1 et premier terme négatif`, prompt: r`Si $u_0=-4$ et $q=2$, alors la somme $S_n=\sum_{k=0}^{n}u_0q^k$ :`, type: "qcm", options: [r`tend vers $-\infty$`, r`tend vers $+\infty$`, r`converge vers $4$`, r`converge vers $0$`], answer: { type: "qcm", correct: [0] }, difficulty: 5 },
    { title: r`Raison égale à 1 et premier terme 5`, prompt: r`Si $u_0=5$ et $q=1$, la suite $(S_n)$ définie par $S_n=\sum_{k=0}^{n}u_0q^k$ converge-t-elle ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["non"] }, difficulty: 5 },
    { title: r`Limites correctes`, prompt: r`Cocher les limites correctes lorsque $n$ tend vers $+\infty$.`, type: "multi", options: [r`pour $u_0=2$, $q=\frac12$ : $S_n\to 4$`, r`pour $u_0=1$, $q=3$ : $S_n\to +\infty$`, r`pour $u_0=-2$, $q=1$ : $S_n\to -\infty$`, r`pour $u_0=3$, $q=-\frac12$ : $S_n\to \frac32$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 6 },
    { title: r`Limite avec raison négative`, prompt: r`Soit $(u_n)$ la suite géométrique de premier terme $u_0=6$ et de raison $q=-\frac12$. Quelle est la limite de $S_n=\sum_{k=0}^{n}u_k$ lorsque $n$ tend vers $+\infty$ ?`, type: "numeric", answer: { type: "numeric", value: 4 }, difficulty: 6 },
  ],
  "tle-suites-limites-p6-s0": [
    { title: r`Comparaison et divergence vers $+\infty$`, prompt: r`Soit $(u_n)$ et $(v_n)$ deux suites telles que $u_n\le v_n$ pour tout $n\ge 2$. On suppose que $\lim u_n=+\infty$. Que peut-on conclure pour $(v_n)$ ?`, type: "qcm", options: [r`elle converge vers un réel fini`, r`on ne peut rien conclure`, r`elle tend vers $-\infty$`, r`elle tend vers $+\infty$`], answer: { type: "qcm", correct: [3] }, difficulty: 1 },
    { title: r`Seuil d'une minoration affine`, prompt: r`Soit $(u_n)$ une suite vérifiant $u_n\ge n-5$ pour tout $n\ge 0$. Pour $A=100$, quel est le plus petit entier $n$ tel que la minoration $n-5$ soit strictement supérieure à $A$ ?`, type: "numeric", answer: { type: "numeric", value: 106 }, difficulty: 1 },
    { title: r`Comparaison et divergence vers $-\infty$`, prompt: r`Soit $(u_n)$ et $(v_n)$ deux suites telles que $u_n\le v_n$ à partir d'un certain rang. Si $(v_n)$ tend vers $-\infty$, alors $(u_n)$ tend-elle vers $-\infty$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 1 },
    { title: r`Minoration divergente`, prompt: r`Soit $(v_n)$ et $(u_n)$ deux suites telles que $v_n\le u_n$ pour tout $n\ge 5$. On suppose que $(v_n)$ tend vers $+\infty$. Que peut-on conclure pour $(u_n)$ ?`, type: "qcm", options: [r`elle tend vers $+\infty$`, r`elle converge vers un réel fini`, r`elle tend vers $-\infty$`, r`on ne peut rien conclure`], answer: { type: "qcm", correct: [0] }, difficulty: 1 },
    { title: r`Seuil d'une majoration affine`, prompt: r`Soit $(u_n)$ une suite telle que $u_n\le 2-n$ pour tout $n\ge 0$. Pour $A=-50$, quel est le plus petit entier $n$ tel que $2-n<A$ ?`, type: "numeric", answer: { type: "numeric", value: 53 }, difficulty: 2 },
    { title: r`Implications du théorème de comparaison`, prompt: r`Soit $(u_n)$ et $(v_n)$ deux suites telles que $u_n\le v_n$ pour tout $n\ge n_0$. Lesquelles de ces implications sont vraies ?`, type: "multi", options: [r`Si $u_n\to+\infty$, alors $v_n\to+\infty$.`, r`Si $v_n\to-\infty$, alors $u_n\to-\infty$.`, r`Si $v_n\to+\infty$, alors $u_n\to+\infty$.`, r`Si $u_n\to-\infty$, alors $v_n\to-\infty$.`], answer: { type: "multi", correct: [0, 1] }, difficulty: 2 },
    { title: r`Minoration linéaire et seuil`, prompt: r`Soit $(v_n)$ une suite telle que $v_n\ge 3n-1$ pour tout $n\ge 1$. Pour $A=1000$, quel est le plus petit entier $n$ tel que $3n-1>A$ ?`, type: "numeric", answer: { type: "numeric", value: 334 }, difficulty: 2 },
    { title: r`Majoration par une suite convergente`, prompt: r`Soit $(u_n)$ et $(v_n)$ deux suites telles que $u_n\le v_n$ à partir d'un certain rang. Si $(v_n)$ converge vers $2$, peut-on affirmer que $(u_n)$ converge ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["non"] }, difficulty: 2 },
    { title: r`Rang de la démonstration`, prompt: r`Soit $A\in\mathbb{R}$. On suppose que $u_n\to+\infty$ et que $u_n\le v_n$ pour tout $n\ge n_0$. On sait que $u_n>A$ pour tout $n\ge N_1$. À partir de quel rang $N$ est-on certain que $v_n>A$ ?`, type: "qcm", options: [r`$N=n_0$`, r`$N=\max(n_0,N_1)$`, r`$N=\min(n_0,N_1)$`, r`$N=N_1-n_0$`], answer: { type: "qcm", correct: [1] }, difficulty: 3 },
    { title: r`Calcul du rang maximal`, prompt: r`Dans la démonstration du premier point du théorème de comparaison, on suppose $n_0=15$ et $N_1=8$. Quel est le plus petit entier $N$ tel que, pour tout $n\ge N$, on ait à la fois $n\ge n_0$ et $u_n>A$ ?`, type: "numeric", answer: { type: "numeric", value: 15 }, difficulty: 3 },
    { title: r`Minoration avec terme alterné`, prompt: r`Soit $(u_n)$ la suite définie par $u_n=3n-2+(-1)^n$ pour tout $n\ge 0$. On admet que $u_n\ge 3n-3$ pour tout $n\ge 0$. Quel est le plus petit entier $n$ tel que $3n-3>100$ ?`, type: "numeric", answer: { type: "numeric", value: 35 }, difficulty: 3 },
    { title: r`Comparaison polynomiale`, prompt: r`Soit $(u_n)$ la suite définie par $u_n=n^2-3n$ pour tout $n\ge 1$. Quel est le plus petit entier $n\ge 1$ tel que $u_n\ge n$ ?`, type: "numeric", answer: { type: "numeric", value: 4 }, difficulty: 3 },
    { title: r`Divergence d'une minoration`, prompt: r`Soit $(u_n)$ et $(v_n)$ telles que $u_n\le v_n$ à partir d'un certain rang. Si $(u_n)$ tend vers $-\infty$, peut-on conclure que $(v_n)$ tend vers $-\infty$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["non"] }, difficulty: 4 },
    { title: r`Étude de $n+(-1)^n$`, prompt: r`On pose $u_n=n+(-1)^n$ pour tout $n\ge 0$. Lesquelles de ces affirmations sont vraies ?`, type: "multi", options: [r`Pour tout $n\ge 0$, $u_n\ge n-1$.`, r`Pour tout $n\ge 0$, $u_n\le n+1$.`, r`$(u_n)$ tend vers $+\infty$.`, r`$(u_n)$ est majorée.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 4 },
    { title: r`Production mensuelle d'une usine`, prompt: r`Une usine produit $p_n=2n+5+(-1)^n$ milliers d'objets le $n$-ième mois, pour $n\ge 1$. Que peut-on dire de la suite $(p_n)$ ?`, type: "qcm", options: [r`elle converge vers $5$`, r`elle est majorée`, r`elle tend vers $+\infty$`, r`on ne peut rien conclure`], answer: { type: "qcm", correct: [2] }, difficulty: 4 },
    { title: r`Comparaison avec un paramètre`, prompt: r`Soit $m$ un réel et $(u_n)$ la suite définie par $u_n=n^2-mn+1$ pour tout $n\ge 1$. Pour $m=6$, quel est le plus petit entier $n\ge 1$ tel que $u_n\ge n$ ?`, type: "numeric", answer: { type: "numeric", value: 7 }, difficulty: 4 },
    { title: r`Inégalité sur une infinité de rangs`, prompt: r`Peut-on appliquer le théorème de comparaison si l'inégalité $u_n\le v_n$ n'est vraie que pour une infinité de rangs, sans être vraie pour tout $n$ à partir d'un rang ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["non"] }, difficulty: 5 },
    { title: r`Démonstration du second point`, prompt: r`Soit $(u_n)$ et $(v_n)$ telles que $u_n\le v_n$ pour tout $n\ge n_0$. On suppose que $(v_n)$ tend vers $-\infty$. Pour un réel $B$, il existe $N_2$ tel que $v_n<B$ pour tout $n\ge N_2$. Pour tout $n\ge\max(n_0,N_2)$, quelle inégalité obtient-on ?`, type: "qcm", options: [r`$u_n\ge B$`, r`$u_n\le B$`, r`$u_n>B$`, r`$v_n\ge B$`], answer: { type: "qcm", correct: [1] }, difficulty: 5 },
    { title: r`Majoration et minoration par comparaison`, prompt: r`Soit $(u_n)$ et $(v_n)$ deux suites telles que $u_n\le v_n$ pour tout $n\ge n_0$. Lesquelles de ces affirmations sont vraies ?`, type: "multi", options: [r`Si $(v_n)$ est majorée, alors $(u_n)$ est majorée.`, r`Si $(u_n)$ est minorée, alors $(v_n)$ est minorée.`, r`Si $(u_n)$ tend vers $-\infty$, alors $(v_n)$ tend vers $+\infty$.`, r`Si $(v_n)$ tend vers $+\infty$, alors $(u_n)$ tend vers $+\infty$.`], answer: { type: "multi", correct: [0, 1] }, difficulty: 6 },
    { title: r`Seuil d'une minoration quadratique`, prompt: r`Soit $(u_n)$ une suite vérifiant $u_n\ge n^2-4n+3$ pour tout $n\ge 0$. Pour $A=500$, quel est le plus petit entier $n$ tel que $n^2-4n+3>500$ ?`, type: "numeric", answer: { type: "numeric", value: 25 }, difficulty: 6 },
  ],
  "tle-suites-limites-p6-s1": [
    { title: r`Encadrement autour de $1$`, prompt: r`Soit $(u_n)$ une suite telle que $1-\dfrac1n\le u_n\le 1+\dfrac1n$ pour tout $n\ge1$. Que vaut $\lim u_n$ ?`, type: "qcm", options: [r`$1$`, r`$0$`, r`$+\infty$`, r`on ne peut pas conclure`], answer: { type: "qcm", correct: [0] }, difficulty: 1 },
    { title: r`Encadrement par deux fractions`, prompt: r`Soit $(u_n)$ une suite telle que $\dfrac{2n-1}{n+1}\le u_n\le \dfrac{2n+5}{n+1}$ pour tout $n\ge0$. Que vaut $\lim u_n$ ?`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 1 },
    { title: r`Limite commune des bornes`, prompt: r`Trois suites vérifient $a_n\le u_n\le b_n$ à partir d'un certain rang. Si $(a_n)$ et $(b_n)$ convergent vers le même réel $L$, que vaut $\lim u_n$ ? Répondre par $L$.`, type: "short", answer: { type: "short", accepted: ["L"] }, difficulty: 1 },
    { title: r`Bornes de limites différentes`, prompt: r`Soit $(u_n)$ une suite telle que $a_n\le u_n\le b_n$ à partir d'un certain rang, avec $a_n\to0$ et $b_n\to1$. Que peut-on dire de $(u_n)$ ?`, type: "qcm", options: [r`$(u_n)$ converge vers $0$`, r`$(u_n)$ converge vers $1$`, r`on ne peut pas conclure que $(u_n)$ converge`, r`$(u_n)$ tend vers $+\infty$`], answer: { type: "qcm", correct: [2] }, difficulty: 1 },
    { title: r`Encadrement autour de $3$`, prompt: r`Soit $(u_n)$ une suite telle que $3-\dfrac1n\le u_n\le 3+\dfrac2n$ pour tout $n\ge1$. Que vaut $\lim u_n$ ?`, type: "numeric", answer: { type: "numeric", value: 3 }, difficulty: 2 },
    { title: r`Hypothèses du théorème des gendarmes`, prompt: r`Dans le théorème des gendarmes, lesquelles de ces affirmations sont vraies ?`, type: "multi", options: [r`Il faut $a_n\le u_n\le b_n$ pour tout $n\ge n_0$.`, r`$(a_n)$ et $(b_n)$ doivent avoir la même limite finie.`, r`$(u_n)$ doit être monotone.`, r`On peut conclure si $a_n\to0$ et $b_n\to1$.`], answer: { type: "multi", correct: [0, 1] }, difficulty: 2 },
    { title: r`Encadrement par $1/n$ et $3/n$`, prompt: r`Soit $(u_n)$ la suite définie par $u_n=\dfrac{2+(-1)^n}{n}$ pour tout $n\ge1$. On admet que $\dfrac1n\le u_n\le\dfrac3n$. Que vaut $\lim u_n$ ?`, type: "numeric", answer: { type: "numeric", value: 0 }, difficulty: 2 },
    { title: r`Limites différentes $0$ et $1$`, prompt: r`Soit $(a_n)$, $(u_n)$ et $(b_n)$ telles que $a_n\le u_n\le b_n$ à partir d'un certain rang, avec $a_n\to0$ et $b_n\to1$. Peut-on conclure que $(u_n)$ converge ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["non"] }, difficulty: 2 },
    { title: r`Étape de la démonstration`, prompt: r`Dans la démonstration du théorème des gendarmes, soit $\varepsilon>0$. On sait que $|a_n-L|<\varepsilon$ pour $n\ge N_1$ et $|b_n-L|<\varepsilon$ pour $n\ge N_2$. Pour $n\ge\max(n_0,N_1,N_2)$, quelle double inégalité obtient-on ?`, type: "qcm", options: [r`$L-\varepsilon<a_n\le u_n\le b_n<L+\varepsilon$`, r`$L+\varepsilon<a_n\le u_n\le b_n<L-\varepsilon$`, r`$a_n<L-\varepsilon$ et $b_n>L+\varepsilon$`, r`$u_n>L+\varepsilon$`], answer: { type: "qcm", correct: [0] }, difficulty: 3 },
    { title: r`Rang maximal de la démonstration`, prompt: r`Dans la démonstration du théorème des gendarmes, on a $n_0=3$, $N_1=8$ et $N_2=5$. Quel est le plus petit entier $N$ tel que, pour tout $n\ge N$, les trois conditions soient réunies ?`, type: "numeric", answer: { type: "numeric", value: 8 }, difficulty: 3 },
    { title: r`Encadrement de $\frac{2n+(-1)^n}{n+1}$`, prompt: r`Soit $u_n=\dfrac{2n+(-1)^n}{n+1}$ pour tout $n\ge0$. Laquelle de ces inégalités est vraie pour tout $n\ge0$ ?`, type: "qcm", options: [r`$u_n\ge2$`, r`$u_n\ge2-\dfrac{1}{n+1}$`, r`$2-\dfrac{3}{n+1}\le u_n\le2-\dfrac{1}{n+1}$`, r`$u_n\le2-\dfrac{3}{n+1}$`], answer: { type: "qcm", correct: [2] }, difficulty: 3 },
    { title: r`Limite de $\frac{2n^2+(-1)^n}{n^2+1}$`, prompt: r`Soit $u_n=\dfrac{2n^2+(-1)^n}{n^2+1}$ pour tout $n\ge0$. En encadrant $u_n$, déterminer $\lim u_n$.`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 3 },
    { title: r`Suite encadrée et bornée`, prompt: r`Soit $(a_n)$, $(u_n)$ et $(b_n)$ telles que $a_n\le u_n\le b_n$ à partir d'un certain rang, avec $a_n\to2$ et $b_n\to2$. La suite $(u_n)$ est-elle nécessairement bornée ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 4 },
    { title: r`Reconnaître un encadrement utilisable`, prompt: r`Dans lesquelles de ces situations peut-on appliquer le théorème des gendarmes pour conclure que $(u_n)$ converge ?`, type: "multi", options: [r`$1-\dfrac{1}{n}\le u_n\le 1+\dfrac{1}{n}$ pour tout $n\ge1$.`, r`$-\dfrac{1}{n}\le u_n\le \dfrac{1}{n}$ pour tout $n\ge1$.`, r`$0\le u_n\le 1$ pour tout $n\ge1$.`, r`$-n\le u_n\le n$ pour tout $n\ge1$.`], answer: { type: "multi", correct: [0, 1] }, difficulty: 4 },
    { title: r`Suite $\frac{3n+(-1)^n}{n}$`, prompt: r`Soit $u_n=\dfrac{3n+(-1)^n}{n}$ pour tout $n\ge1$. Que peut-on dire de $(u_n)$ ?`, type: "qcm", options: [r`$(u_n)$ converge vers $0$`, r`$(u_n)$ converge vers $3$`, r`$(u_n)$ tend vers $+\infty$`, r`$(u_n)$ n'a pas de limite`], answer: { type: "qcm", correct: [1] }, difficulty: 4 },
    { title: r`Encadrement par $n^2\pm n$`, prompt: r`Soit $u_n=\dfrac{n^2+(-1)^n n}{n^2+1}$ pour tout $n\ge1$. En encadrant $u_n$ entre deux suites convergentes, déterminer $\lim u_n$.`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 4 },
    { title: r`Encadrement valable seulement une infinité de fois`, prompt: r`Peut-on appliquer le théorème des gendarmes si l'encadrement $a_n\le u_n\le b_n$ n'est vrai que pour une infinité de rangs, sans être vrai pour tout $n$ à partir d'un rang ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["non"] }, difficulty: 5 },
    { title: r`Limite de $\frac{n^2+(-1)^n}{n^2+n}$`, prompt: r`Soit $u_n=\dfrac{n^2+(-1)^n}{n^2+n}$ pour tout $n\ge1$. Déterminer $\lim u_n$ par encadrement.`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 5 },
    { title: r`Étude de $\frac{n+(-1)^n}{n+1}$`, prompt: r`Soit $u_n=\dfrac{n+(-1)^n}{n+1}$ pour tout $n\ge0$. Lesquelles de ces affirmations sont vraies ?`, type: "multi", options: [r`Pour tout $n\ge0$, $1-\dfrac{2}{n+1}\le u_n\le1$.`, r`$\lim u_n=1$.`, r`Pour tout $n\ge0$, $u_n\ge1$.`, r`$\lim u_n=0$.`], answer: { type: "multi", correct: [0, 1] }, difficulty: 6 },
    { title: r`Intervalle entièrement contenu dans $]1{,}9\,;\,2{,}1[$`, prompt: r`Pour tout $n\ge1$, on a $2-\dfrac1n\le u_n\le2+\dfrac1n$. Quel est le plus petit entier $n$ tel que l'intervalle $\left[2-\dfrac1n\,;\,2+\dfrac1n\right]$ soit entièrement contenu dans $]1{,}9\,;\,2{,}1[$ ?`, type: "numeric", answer: { type: "numeric", value: 11 }, difficulty: 6 },
  ],
  "tle-suites-limites-p6-s2": [
    { title: r`Encadrement de $u_n-3$`, prompt: r`Soit $(u_n)$ une suite telle que $\lvert u_n-3\rvert\le\dfrac1n$ pour tout $n\ge1$. Que vaut $\lim u_n$ ?`, type: "qcm", options: [r`$0$`, r`$3$`, r`$1$`, r`on ne peut pas conclure`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Encadrement de $u_n-5$`, prompt: r`Soit $(u_n)$ une suite telle que $\lvert u_n-5\rvert\le\dfrac2n$ pour tout $n\ge1$. Que vaut $\lim u_n$ ?`, type: "numeric", answer: { type: "numeric", value: 5 }, difficulty: 1 },
    { title: r`Énoncé du corollaire`, prompt: r`Si $\lvert u_n-L\rvert\le v_n$ à partir d'un certain rang, avec $v_n\ge0$ et $v_n\to0$, alors $(u_n)$ converge-t-elle vers $L$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 1 },
    { title: r`Suite $(-1)^n/n$`, prompt: r`Soit $(u_n)$ la suite définie par $u_n=\dfrac{(-1)^n}{n}$ pour tout $n\ge1$. Que vaut $\lim u_n$ ?`, type: "qcm", options: [r`$0$`, r`$1$`, r`$-1$`, r`cette limite n'existe pas`], answer: { type: "qcm", correct: [0] }, difficulty: 1 },
    { title: r`Suite $2+\frac{(-1)^n}{n}$`, prompt: r`Soit $(u_n)$ la suite définie par $u_n=2+\dfrac{(-1)^n}{n}$ pour tout $n\ge1$. Que vaut $\lim u_n$ ?`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 2 },
    { title: r`Hypothèses du corollaire`, prompt: r`Pour appliquer le corollaire avec $\lvert u_n-L\rvert\le v_n$, lesquelles de ces conditions sont nécessaires ?`, type: "multi", options: [r`$v_n\ge0$ à partir d'un certain rang.`, r`$v_n\to0$.`, r`$(u_n)$ est croissante.`, r`$L=0$.`], answer: { type: "multi", correct: [0, 1] }, difficulty: 2 },
    { title: r`Seuil pour $\frac1{n^2}$`, prompt: r`On a $\lvert u_n-4\rvert\le\dfrac{1}{n^2}$ pour tout $n\ge1$. Pour $\varepsilon=0{,}01$, quel est le plus petit entier $n$ tel que $\dfrac{1}{n^2}\le\varepsilon$ ?`, type: "numeric", answer: { type: "numeric", value: 10 }, difficulty: 2 },
    { title: r`Majoration tendant vers $3$`, prompt: r`Soit $(u_n)$ une suite telle que $\lvert u_n-2\rvert\le v_n$ pour tout $n\ge1$, avec $v_n\to3$. Peut-on affirmer que $(u_n)$ converge vers $2$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["non"] }, difficulty: 2 },
    { title: r`Limite de $\frac{2n+(-1)^n}{n+1}$`, prompt: r`Soit $(u_n)$ la suite définie par $u_n=\dfrac{2n+(-1)^n}{n+1}$ pour tout $n\ge0$. Que vaut $\lim u_n$ ?`, type: "qcm", options: [r`$0$`, r`$1$`, r`$2$`, r`$+\infty$`], answer: { type: "qcm", correct: [2] }, difficulty: 3 },
    { title: r`Limite de $\frac{3n+(-1)^n}{n+1}$`, prompt: r`Soit $(u_n)$ la suite définie par $u_n=\dfrac{3n+(-1)^n}{n+1}$ pour tout $n\ge0$. Que vaut $\lim u_n$ ?`, type: "numeric", answer: { type: "numeric", value: 3 }, difficulty: 3 },
    { title: r`Seuil pour $\frac1{n^2}$ et $10^{-3}$`, prompt: r`On a $\lvert u_n-2\rvert\le\dfrac{1}{n^2}$ pour tout $n\ge1$. Quel est le plus petit entier $n$ tel que $\dfrac{1}{n^2}\le0{,}001$ ?`, type: "numeric", answer: { type: "numeric", value: 32 }, difficulty: 3 },
    { title: r`Limite de $\frac{4n^2+(-1)^n}{n^2+1}$`, prompt: r`Soit $(u_n)$ la suite définie par $u_n=\dfrac{4n^2+(-1)^n}{n^2+1}$ pour tout $n\ge0$. Que vaut $\lim u_n$ ?`, type: "numeric", answer: { type: "numeric", value: 4 }, difficulty: 3 },
    { title: r`Majoration par $\frac1{n^2}$`, prompt: r`Soit $(u_n)$ une suite telle que $\lvert u_n-3\rvert\le\dfrac{1}{n^2}$ pour tout $n\ge1$. La suite $(u_n)$ converge-t-elle vers $3$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 4 },
    { title: r`Reconnaître les applications du corollaire`, prompt: r`Lesquelles de ces affirmations sont vraies pour toute suite $(u_n)$ ?`, type: "multi", options: [r`Si $\lvert u_n\rvert\le\dfrac1n$ pour tout $n\ge1$, alors $u_n\to0$.`, r`Si $\lvert u_n-1\rvert\le\dfrac1n$ pour tout $n\ge1$, alors $u_n\to1$.`, r`Si $\lvert u_n-2\rvert\le\dfrac1n$ pour tout $n\ge1$, alors $u_n\to0$.`, r`Si $\lvert u_n\rvert\le\dfrac1n$ pour tout $n\ge1$, alors $(u_n)$ est croissante.`], answer: { type: "multi", correct: [0, 1] }, difficulty: 4 },
    { title: r`Suite $-1+\frac{(-1)^n}{n^2}$`, prompt: r`Soit $(u_n)$ la suite définie par $u_n=-1+\dfrac{(-1)^n}{n^2}$ pour tout $n\ge1$. Que vaut $\lim u_n$ ?`, type: "qcm", options: [r`$0$`, r`$1$`, r`cette limite n'existe pas`, r`$-1$`], answer: { type: "qcm", correct: [3] }, difficulty: 4 },
    { title: r`Limite de $\frac{5n^2+2(-1)^n}{n^2+3}$`, prompt: r`Soit $(u_n)$ la suite définie par $u_n=\dfrac{5n^2+2(-1)^n}{n^2+3}$ pour tout $n\ge0$. Que vaut $\lim u_n$ ?`, type: "numeric", answer: { type: "numeric", value: 5 }, difficulty: 4 },
    { title: r`Inégalité à partir d'un rang`, prompt: r`Le corollaire permet-il de conclure si l'inégalité $\lvert u_n-L\rvert\le v_n$ n'est vérifiée qu'à partir d'un rang $n_0>0$, avec $v_n\ge0$ et $v_n\to0$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 5 },
    { title: r`Choisir la bonne majoration`, prompt: r`Soit $(u_n)$ la suite définie par $u_n=\dfrac{3n+(-1)^n}{n+1}$ pour tout $n\ge0$. Laquelle de ces inégalités permet de prouver que $(u_n)$ converge vers $3$ par le corollaire ?`, type: "qcm", options: [r`$\lvert u_n-2\rvert\le\dfrac{4}{n+1}$`, r`$\lvert u_n-1\rvert\le\dfrac{4}{n+1}$`, r`$\lvert u_n-3\rvert\le\dfrac{4}{n+1}$`, r`$\lvert u_n-3\rvert\le\dfrac{1}{n+1}$`], answer: { type: "qcm", correct: [2] }, difficulty: 5 },
    { title: r`Vrai ou faux sur le corollaire`, prompt: r`Soit $(u_n)$ une suite. Lesquelles de ces affirmations sont vraies ?`, type: "multi", options: [r`Si $\lvert u_n-4\rvert\le\dfrac1n$ pour tout $n\ge1$, alors $u_n\to4$.`, r`Si $\lvert u_n-4\rvert\le\dfrac1{n^2}$ pour tout $n\ge1$, alors $u_n\to4$.`, r`Si $u_n\to4$, alors $\lvert u_n-4\rvert\le\dfrac1n$ à partir d'un certain rang.`, r`Si $\lvert u_n-4\rvert\le\dfrac1n$ pour tout $n\ge1$, alors $(u_n)$ est croissante.`], answer: { type: "multi", correct: [0, 1] }, difficulty: 6 },
    { title: r`Seuil pour une erreur de $10^{-3}$`, prompt: r`Soit $(u_n)$ une suite telle que $\lvert u_n-1\rvert\le\dfrac2n$ pour tout $n\ge1$. Quel est le plus petit entier $n$ tel que l'on soit certain que $\lvert u_n-1\rvert\le0{,}001$ ?`, type: "numeric", answer: { type: "numeric", value: 2000 }, difficulty: 6 },
  ],
  "tle-suites-limites-p7-s0": [
    { title: r`Suite $1-\frac1n$`, prompt: r`Soit $(u_n)$ la suite définie par $u_n=1-\dfrac1n$ pour tout $n\ge1$. Elle est croissante et majorée par $1$. Que peut-on affirmer ?`, type: "qcm", options: [r`elle converge`, r`elle diverge vers $+\infty$`, r`elle n'est pas bornée`, r`on ne peut rien dire`], answer: { type: "qcm", correct: [0] }, difficulty: 1 },
    { title: r`Limite de $2-\frac1n$`, prompt: r`Soit $(u_n)$ la suite définie par $u_n=2-\dfrac1n$ pour tout $n\ge1$. Elle est croissante et majorée par $2$. Que vaut $\lim u_n$ ?`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 1 },
    { title: r`Hypothèses du théorème`, prompt: r`Toute suite $(u_n)$ croissante et majorée est-elle convergente ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 1 },
    { title: r`Suite $u_n=n$`, prompt: r`Soit $(u_n)$ la suite définie par $u_n=n$ pour tout $n\ge0$. Que peut-on affirmer ?`, type: "qcm", options: [r`elle converge`, r`elle est majorée`, r`on ne peut rien dire`, r`elle n'est pas majorée et tend vers $+\infty$`], answer: { type: "qcm", correct: [3] }, difficulty: 1 },
    { title: r`Limite de $\frac1n$`, prompt: r`Soit $(u_n)$ la suite définie par $u_n=\dfrac1n$ pour tout $n\ge1$. Elle est décroissante et minorée par $0$. Que vaut $\lim u_n$ ?`, type: "numeric", answer: { type: "numeric", value: 0 }, difficulty: 2 },
    { title: r`Reconnaître les théorèmes`, prompt: r`Lesquelles de ces affirmations sont vraies ?`, type: "multi", options: [r`Toute suite croissante est convergente.`, r`Toute suite croissante et majorée est convergente.`, r`Toute suite décroissante et minorée est convergente.`, r`Une suite croissante et non majorée tend vers $+\infty$.`], answer: { type: "multi", correct: [1, 2, 3] }, difficulty: 2 },
    { title: r`Limite de $1+\frac1n$`, prompt: r`Soit $(u_n)$ la suite définie par $u_n=1+\dfrac1n$ pour tout $n\ge1$. Elle est décroissante et minorée par $1$. Que vaut $\lim u_n$ ?`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 2 },
    { title: r`Croissante non majorée`, prompt: r`Une suite $(u_n)$ croissante et non majorée peut-elle converger vers un réel fini ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["non"] }, difficulty: 2 },
    { title: r`Suite arithmétique de raison $\frac12$`, prompt: r`Soit $(u_n)$ la suite définie par $u_0=1$ et $u_{n+1}=u_n+\dfrac12$ pour tout $n\ge0$. Que peut-on affirmer ?`, type: "qcm", options: [r`elle est croissante et non majorée, donc elle tend vers $+\infty$`, r`elle est croissante et majorée, donc elle converge`, r`elle est décroissante et minorée, donc elle converge`, r`aucune des trois affirmations précédentes n'est correcte`], answer: { type: "qcm", correct: [0] }, difficulty: 3 },
    { title: r`Plus grand entier possible pour la limite`, prompt: r`Soit $(u_n)$ une suite croissante et majorée par $4$, telle que $u_0=1$. Quel est le plus grand entier pouvant être la limite de $(u_n)$ ?`, type: "numeric", answer: { type: "numeric", value: 4 }, difficulty: 3 },
    { title: r`Suite récurrente $u_{n+1}=\frac{u_n+2}{3}$`, prompt: r`Soit $(u_n)$ la suite définie par $u_0=0$ et $u_{n+1}=\dfrac{u_n+2}{3}$ pour tout $n\ge0$. Cette suite est croissante et majorée par $1$; elle converge donc vers une limite $L$. Que vaut $L$ ?`, type: "qcm", options: [r`$0$`, r`$\dfrac23$`, r`$1$`, r`$+\infty$`], answer: { type: "qcm", correct: [2] }, difficulty: 3 },
    { title: r`Suite récurrente $u_{n+1}=\frac{u_n+3}{2}$`, prompt: r`Soit $(u_n)$ la suite définie par $u_0=1$ et $u_{n+1}=\dfrac{u_n+3}{2}$ pour tout $n\ge0$. Elle est croissante et majorée par $3$. Que vaut $\lim u_n$ ?`, type: "numeric", answer: { type: "numeric", value: 3 }, difficulty: 3 },
    { title: r`Majorée par $2$`, prompt: r`Soit $(u_n)$ une suite croissante et majorée par $2$, avec $u_0=1$. La suite $(u_n)$ est-elle nécessairement convergente ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 4 },
    { title: r`Conséquences pour une suite croissante`, prompt: r`Soit $(u_n)$ une suite croissante. Lesquelles de ces affirmations sont vraies ?`, type: "multi", options: [r`Si elle est majorée, alors elle converge.`, r`Si elle n'est pas majorée, alors elle tend vers $+\infty$.`, r`Si elle est minorée, alors elle converge.`, r`Si elle est bornée, alors elle tend vers $+\infty$.`], answer: { type: "multi", correct: [0, 1] }, difficulty: 4 },
    { title: r`Suite récurrente $u_{n+1}=\frac{u_n+1}{2}$`, prompt: r`Soit $(u_n)$ la suite définie par $u_0=2$ et $u_{n+1}=\dfrac{u_n+1}{2}$ pour tout $n\ge0$. Cette suite est décroissante et minorée par $1$; elle converge donc vers une limite $L$. Que vaut $L$ ?`, type: "qcm", options: [r`$2$`, r`$0$`, r`$+\infty$`, r`$1$`], answer: { type: "qcm", correct: [3] }, difficulty: 4 },
    { title: r`Suite avec racine carrée`, prompt: r`Soit $(u_n)$ la suite définie par $u_0=1$ et $u_{n+1}=\sqrt{u_n+2}$ pour tout $n\ge0$. On admet qu'elle est croissante et majorée par $2$; elle converge donc vers une limite $L\ge0$. Que vaut $L$ ?`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 4 },
    { title: r`Croissante non majorée et limite`, prompt: r`Une suite croissante et non majorée tend-elle vers $+\infty$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 5 },
    { title: r`Suite récurrente $u_{n+1}=\frac{u_n+12}{4}$`, prompt: r`Soit $(u_n)$ la suite définie par $u_0=0$ et $u_{n+1}=\dfrac{u_n+12}{4}$ pour tout $n\ge0$. Elle est croissante et majorée par $4$. Que vaut $\lim u_n$ ?`, type: "numeric", answer: { type: "numeric", value: 4 }, difficulty: 5 },
    { title: r`Étude complète de $u_{n+1}=\frac{u_n+4}{3}$`, prompt: r`Soit $(u_n)$ la suite définie par $u_0=0$ et $u_{n+1}=\dfrac{u_n+4}{3}$ pour tout $n\ge0$. Lesquelles de ces affirmations sont vraies ?`, type: "multi", options: [r`$(u_n)$ est croissante.`, r`$(u_n)$ est majorée par $2$.`, r`$\lim u_n=2$.`, r`$\lim u_n=4$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 6 },
    { title: r`Méthode de Héron et $\sqrt3$`, prompt: r`Soit $(u_n)$ la suite définie par $u_0=2$ et $u_{n+1}=\dfrac12\left(u_n+\dfrac3{u_n}\right)$ pour tout $n\ge0$. On admet que cette suite converge vers un réel $L>0$. Que vaut $L^2$ ?`, type: "numeric", answer: { type: "numeric", value: 3 }, difficulty: 6 },
  ],
  "tle-suites-limites-p7-s1": [
    { title: r`Ordre des limites`, prompt: r`Si $u_n\le v_n$ à partir d'un certain rang, avec $u_n\to L$ et $v_n\to L'$, que peut-on affirmer ?`, type: "qcm", options: [r`$L<L'$`, r`$L>L'$`, r`$L\le L'$`, r`on ne peut rien dire`], answer: { type: "qcm", correct: [2] }, difficulty: 1 },
    { title: r`Plus petite limite possible pour $v_n$`, prompt: r`Soit $(u_n)$ et $(v_n)$ deux suites telles que $u_n\le v_n$ à partir d'un certain rang. On suppose que $u_n\to4$ et $v_n\to L'$. Quel est le plus petit réel possible pour $L'$ ?`, type: "numeric", answer: { type: "numeric", value: 4 }, difficulty: 1 },
    { title: r`Limite supérieure ou égale à $5$`, prompt: r`Soit $(u_n)$ et $(v_n)$ telles que $u_n\le v_n$ à partir d'un certain rang, avec $u_n\to5$ et $v_n\to L'$. Peut-on affirmer que $L'\ge5$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 1 },
    { title: r`Inégalité stricte et limite`, prompt: r`Soit $(u_n)$ et $(v_n)$ telles que $u_n<v_n$ pour tout $n\ge1$, avec $u_n\to2$ et $v_n\to2$. Qu'en déduit-on ?`, type: "qcm", options: [r`c'est impossible, car il faudrait $2<2$`, r`c'est possible : l'inégalité stricte ne se conserve pas à la limite, on obtient seulement $2\le2$`, r`c'est possible, mais seulement si $L'>2$`, r`c'est impossible car $(u_n)$ ne peut pas converger`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Minoration par $-3$`, prompt: r`Soit $(u_n)$ une suite telle que $u_n\ge-3$ pour tout $n\ge0$ et $u_n\to L$. Quelle est la plus petite valeur possible pour $L$ ?`, type: "numeric", answer: { type: "numeric", value: -3 }, difficulty: 2 },
    { title: r`Affirmations vraies sur le passage à la limite`, prompt: r`Lesquelles de ces affirmations sont vraies ?`, type: "multi", options: [r`Si $u_n\le v_n$ à partir d'un rang, $u_n\to L$ et $v_n\to L'$, alors $L\le L'$.`, r`Si $u_n\le M$ pour tout $n$ et $u_n\to L$, alors $L\le M$.`, r`Si $u_n\ge m$ pour tout $n$ et $u_n\to L$, alors $L\ge m$.`, r`Si $u_n<v_n$ pour tout $n$, alors $L<L'$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 2 },
    { title: r`Majoration par $3$`, prompt: r`Soit $(u_n)$ une suite telle que $u_n\le3$ pour tout $n\ge0$ et $u_n\to L$. Quel est le plus grand réel possible pour $L$ ?`, type: "numeric", answer: { type: "numeric", value: 3 }, difficulty: 2 },
    { title: r`Inégalité stricte dans la conclusion`, prompt: r`Peut-on affirmer que si $u_n<v_n$ pour tout $n$, avec $u_n\to L$ et $v_n\to L'$, alors $L<L'$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["non"] }, difficulty: 2 },
    { title: r`Valeur impossible pour $L'$`, prompt: r`On sait que $u_n\le v_n$ pour tout $n\ge1$, que $u_n\to1$ et que $v_n\to L'$. Laquelle de ces valeurs est impossible pour $L'$ ?`, type: "qcm", options: [r`$2$`, r`$1$`, r`$0$`, r`$3$`], answer: { type: "qcm", correct: [2] }, difficulty: 3 },
    { title: r`Minoration par $2-\frac1n$`, prompt: r`Soit $(u_n)$ une suite telle que $u_n\ge2-\dfrac1n$ pour tout $n\ge1$ et $u_n\to L$. Quelle est la plus petite valeur possible pour $L$ ?`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 3 },
    { title: r`Valeur de $L-\varepsilon$`, prompt: r`Dans la démonstration par l'absurde du théorème, on suppose $L>L'$ et on pose $\varepsilon=\dfrac{L-L'}{2}$. Que vaut $L-\varepsilon$ ?`, type: "qcm", options: [r`$\dfrac{L+L'}{2}$`, r`$L'$`, r`$L$`, r`$\dfrac{L-L'}{2}$`], answer: { type: "qcm", correct: [0] }, difficulty: 3 },
    { title: r`Calcul de $\varepsilon$`, prompt: r`Dans la démonstration par l'absurde du théorème, on suppose $L=5$ et $L'=1$, et on pose $\varepsilon=\dfrac{L-L'}{2}$. Que vaut $\varepsilon$ ?`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 3 },
    { title: r`Contradiction dans la démonstration`, prompt: r`Dans la démonstration du théorème de passage à la limite, suppose $L>L'$ et $\varepsilon=\dfrac{L-L'}{2}$. Pour $n$ assez grand, obtient-on $u_n>v_n$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 4 },
    { title: r`Étapes de la démonstration`, prompt: r`Dans la démonstration du théorème de passage à la limite dans les inégalités, lesquelles de ces affirmations sont vraies ?`, type: "multi", options: [r`On raisonne par l'absurde en supposant $L>L'$.`, r`On pose $\varepsilon=\dfrac{L-L'}{2}>0$.`, r`Pour $n$ assez grand, $u_n>\dfrac{L+L'}{2}$ et $v_n<\dfrac{L+L'}{2}$.`, r`On en déduit que $L\le L'$ sans contradiction.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 4 },
    { title: r`Minoration asymptotique`, prompt: r`On a $u_n\ge3-\dfrac1n$ pour tout $n\ge1$ et $u_n\to L$. Que peut-on affirmer ?`, type: "qcm", options: [r`$L<3$`, r`$L\le3$`, r`$L\ge3$`, r`$L=3$`], answer: { type: "qcm", correct: [2] }, difficulty: 4 },
    { title: r`Paramètre dans une majoration`, prompt: r`Soit $a$ un réel et $(u_n)$ la suite définie par $u_n=\dfrac{an+1}{n+1}$ pour tout $n\ge0$. On suppose que $u_n\le4$ pour tout $n\ge1$. Le théorème de passage à la limite donne $a\le4$. Quelle est la plus grande valeur possible de $a$ ?`, type: "numeric", answer: { type: "numeric", value: 4 }, difficulty: 4 },
    { title: r`Inégalité stricte substituée à l'inégalité large`, prompt: r`Le théorème de passage à la limite permet-il de remplacer l'inégalité large $u_n\le v_n$ par l'inégalité stricte $L<L'$ dans la conclusion ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["non"] }, difficulty: 5 },
    { title: r`Majoration par $2+\frac1n$`, prompt: r`Soit $(u_n)$ une suite telle que $u_n\le2+\dfrac1n$ pour tout $n\ge1$ et $u_n\to L$. Quel est le plus grand réel possible pour $L$ ?`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 5 },
    { title: r`Situations possibles ou impossibles`, prompt: r`Lesquelles de ces situations sont possibles ?`, type: "multi", options: [r`$u_n<v_n$ pour tout $n$, $u_n\to2$ et $v_n\to2$.`, r`$u_n\le v_n$ pour tout $n$, $u_n\to5$ et $v_n\to3$.`, r`$u_n\ge0$ pour tout $n$ et $u_n\to0$.`, r`$u_n\ge1$ pour tout $n$ et $u_n\to0$.`], answer: { type: "multi", correct: [0, 2] }, difficulty: 6 },
    { title: r`Écart entre deux suites strictement ordonnées`, prompt: r`Soit $u_n=2-\dfrac1n$ et $v_n=2+\dfrac1n$ pour tout $n\ge1$. On a $u_n<v_n$ pour tout $n$. Que vaut $\lim(v_n-u_n)$ ?`, type: "numeric", answer: { type: "numeric", value: 0 }, difficulty: 6 },
  ],
  "tle-suites-limites-p7-s2": [
    { title: r`Limite d'une suite croissante`, prompt: r`Soit $(u_n)$ une suite croissante qui converge vers un réel $L$. Que peut-on affirmer pour tout entier $n$ ?`, type: "qcm", options: [r`$u_n\ge L$`, r`$u_n\le L$`, r`$u_n=L$`, r`la suite n'est pas majorée`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Plus petit majorant d'une suite croissante`, prompt: r`Soit $(u_n)$ une suite croissante qui converge vers $L=5$. Quel est le plus petit réel $M$ tel que $u_n\le M$ pour tout $n$ ?`, type: "numeric", answer: { type: "numeric", value: 5 }, difficulty: 1 },
    { title: r`Suite décroissante et limite`, prompt: r`Soit $(u_n)$ une suite décroissante qui converge vers un réel $L$. Peut-on affirmer que $u_n\ge L$ pour tout entier $n$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 1 },
    { title: r`Décroissante de limite $-1$`, prompt: r`Soit $(u_n)$ une suite décroissante qui converge vers $L=-1$. Que peut-on affirmer pour tout entier $n$ ?`, type: "qcm", options: [r`$u_n\le -1$`, r`$u_n=-1$`, r`$u_n<-1$`, r`$u_n\ge -1$`], answer: { type: "qcm", correct: [3] }, difficulty: 1 },
    { title: r`Limite de $\frac{2n}{n+1}$`, prompt: r`Soit $(u_n)$ la suite définie par $u_n=\dfrac{2n}{n+1}$ pour tout $n\ge0$. Elle est croissante. Que vaut sa limite $L$ ?`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 2 },
    { title: r`Propriétés de la limite d'une suite monotone`, prompt: r`Lesquelles de ces affirmations sont vraies ?`, type: "multi", options: [r`Si $(u_n)$ est croissante et converge vers $L$, alors $u_n\le L$ pour tout $n$.`, r`Si $(u_n)$ est décroissante et converge vers $L$, alors $u_n\ge L$ pour tout $n$.`, r`Si $(u_n)$ est croissante et converge vers $L$, alors $u_n<L$ pour tout $n$.`, r`Si $(u_n)$ est croissante et converge vers $L$, alors $L$ est le plus petit majorant de la suite.`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 2 },
    { title: r`Suite récurrente $u_{n+1}=\frac{u_n+6}{3}$`, prompt: r`Soit $(u_n)$ la suite définie par $u_0=0$ et $u_{n+1}=\dfrac{u_n+6}{3}$ pour tout $n\ge0$. On admet qu'elle est croissante et convergente. Que vaut sa limite $L$ ?`, type: "numeric", answer: { type: "numeric", value: 3 }, difficulty: 2 },
    { title: r`Méthode de Héron et minoration`, prompt: r`Soit $(u_n)$ la suite définie par $u_0=2$ et $u_{n+1}=\dfrac12\left(u_n+\dfrac{2}{u_n}\right)$. Elle est décroissante et converge vers $L=\sqrt2$. Peut-on affirmer que $u_n\ge\sqrt2$ pour tout $n$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 2 },
    { title: r`Justification de l'inégalité $u_p\le L$`, prompt: r`Soit $(u_n)$ une suite croissante qui converge vers $L$. Pour un entier $p$ fixé, quelle justification permet d'obtenir $u_p\le L$ ?`, type: "qcm", options: [r`Pour tout $n\ge p$, on a $u_p\le u_n$, puis on fait tendre $n$ vers $+\infty$.`, r`Pour tout $n\ge p$, on a $u_p\ge u_n$, puis on fait tendre $n$ vers $+\infty$.`, r`La suite est majorée par $u_p$, donc $L\le u_p$.`, r`On ne peut pas justifier une telle inégalité.`], answer: { type: "qcm", correct: [0] }, difficulty: 3 },
    { title: r`Plus grand minorant d'une suite décroissante`, prompt: r`Soit $(u_n)$ une suite décroissante qui converge vers $L=4$. Quel est le plus grand réel $m$ tel que $u_n\ge m$ pour tout $n$ ?`, type: "numeric", answer: { type: "numeric", value: 4 }, difficulty: 3 },
    { title: r`Héron pour $\sqrt3$`, prompt: r`Soit $(u_n)$ la suite définie par $u_0=2$ et $u_{n+1}=\dfrac12\left(u_n+\dfrac{3}{u_n}\right)$ pour tout $n\ge0$. On admet qu'elle est décroissante et converge vers $L>0$. Que vaut $L^2$ ?`, type: "numeric", answer: { type: "numeric", value: 3 }, difficulty: 3 },
    { title: r`Reconnaître la suite adaptée`, prompt: r`Parmi les suites suivantes, laquelle est croissante, convergente, et vérifie $u_n\le L$ pour tout $n$, où $L$ est sa limite ?`, type: "qcm", options: [r`$u_n=2+\dfrac1n$ pour $n\ge1$`, r`$u_n=(-1)^n$ pour $n\ge0$`, r`$u_n=2-\dfrac1n$ pour $n\ge1$`, r`$u_n=n$ pour $n\ge0$`], answer: { type: "qcm", correct: [2] }, difficulty: 3 },
    { title: r`Limite atteinte par une suite constante`, prompt: r`Soit $(u_n)$ une suite croissante et convergente vers $L$. Peut-on avoir $u_n=L$ pour tout entier $n$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 4 },
    { title: r`Démonstration du bordement`, prompt: r`Pour démontrer que si $(u_n)$ est croissante et converge vers $L$, alors $u_p\le L$ pour tout entier $p$, lesquelles de ces étapes sont correctes ?`, type: "multi", options: [r`On fixe un entier $p$ et on considère les entiers $n\ge p$.`, r`La croissance donne $u_p\le u_n$ pour tout $n\ge p$.`, r`On fait tendre $n$ vers $+\infty$ dans cette inégalité.`, r`On en déduit $u_p\ge L$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 4 },
    { title: r`Limite d'une suite récurrente affine`, prompt: r`Soit $(u_n)$ la suite définie par $u_0=1$ et $u_{n+1}=\dfrac{2u_n+3}{4}$ pour tout $n\ge0$. On admet qu'elle est croissante et convergente. Que vaut sa limite $L$ ?`, type: "numeric", answer: { type: "numeric", value: 1.5 }, difficulty: 4 },
    { title: r`Bordement dans la méthode de Héron`, prompt: r`Soit $(u_n)$ la suite définie par $u_0=2$ et $u_{n+1}=\dfrac12\left(u_n+\dfrac{2}{u_n}\right)$. On sait qu'elle est décroissante et converge vers $L=\sqrt2$. Que peut-on affirmer ?`, type: "qcm", options: [r`$u_n\le\sqrt2$ pour tout $n$`, r`$u_n\ge\sqrt2$ pour tout $n$, et $\sqrt2$ est le plus grand minorant de la suite`, r`$u_n=\sqrt2$ pour tout $n$`, r`la suite n'est pas minorée`], answer: { type: "qcm", correct: [1] }, difficulty: 4 },
    { title: r`Paramètre d'une suite récurrente affine`, prompt: r`Soit $a$ un réel et $(u_n)$ la suite définie par $u_0=0$ et $u_{n+1}=\dfrac{u_n+a}{4}$ pour tout $n\ge0$. On suppose que $(u_n)$ est croissante et converge vers $L=2$. Que vaut $a$ ?`, type: "numeric", answer: { type: "numeric", value: 6 }, difficulty: 5 },
    { title: r`Plus petite limite possible`, prompt: r`Soit $(u_n)$ une suite croissante et convergente vers $L$, telle que $u_{10}=4$. Quelle est la plus petite valeur possible pour $L$ ?`, type: "numeric", answer: { type: "numeric", value: 4 }, difficulty: 5 },
    { title: r`La limite appartient-elle à la suite ?`, prompt: r`Soit $(u_n)$ une suite croissante et convergente vers $L$. Peut-on affirmer que $L$ est une valeur prise par la suite, c'est-à-dire qu'il existe $n$ tel que $u_n=L$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["non"] }, difficulty: 6 },
    { title: r`Majorant, minorant, plus grand élément`, prompt: r`Lesquelles de ces affirmations sont vraies ?`, type: "multi", options: [r`Si $(u_n)$ est croissante et converge vers $L$, alors $L$ est un majorant de la suite.`, r`Si $(u_n)$ est décroissante et converge vers $L$, alors $L$ est un minorant de la suite.`, r`Si $(u_n)$ est croissante et converge vers $L$, alors $L$ est le plus grand élément de l'ensemble des valeurs de la suite.`, r`Si $(u_n)$ est croissante et converge vers $L$, alors $L$ est le plus petit majorant de la suite.`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 6 },
  ],
  "tle-suites-limites-p8-s0": [
    { title: r`Limite d'une suite récurrente convergente`, prompt: r`Soit $f$ une fonction continue en un réel $L$. On suppose que la suite définie par $u_{n+1}=f(u_n)$ converge vers $L$. Quelle égalité vérifie $L$ ?`, type: "qcm", options: [r`$L=f(L)$`, r`$L=0$`, r`$f(L)=0$`, r`$L=f(0)$`], answer: { type: "qcm", correct: [0] }, difficulty: 1 },
    { title: r`Point fixe de $f(x)=2x+3$`, prompt: r`Soit $f$ définie sur $\mathbb{R}$ par $f(x)=2x+3$. Que vaut l'unique réel $L$ tel que $f(L)=L$ ?`, type: "numeric", answer: { type: "numeric", value: -3 }, difficulty: 1 },
    { title: r`Propriété du point fixe`, prompt: r`Vrai ou faux : si une suite définie par $u_{n+1}=f(u_n)$ converge vers $L$ et si $f$ est continue en $L$, alors $L=f(L)$. Répondre par « vrai » ou « faux ».`, type: "short", answer: { type: "short", accepted: ["vrai"] }, difficulty: 1 },
    { title: r`Point fixe de $f(x)=\frac{x+1}{2}$`, prompt: r`Soit $f$ définie sur $\mathbb{R}$ par $f(x)=\frac{x+1}{2}$. Que vaut l'unique réel $L$ tel que $f(L)=L$ ?`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 1 },
    { title: r`Point fixe de $f(x)=3x-2$`, prompt: r`Soit $f$ définie sur $\mathbb{R}$ par $f(x)=3x-2$. Le point fixe de $f$ est :`, type: "qcm", options: [r`$-1$`, r`$1$`, r`$2$`, r`$3$`], answer: { type: "qcm", correct: [1] }, difficulty: 2 },
    { title: r`Point fixe de $f(x)=x^2-3x+4$`, prompt: r`Soit $f$ définie sur $\mathbb{R}$ par $f(x)=x^2-3x+4$. Que vaut l'unique réel $L$ tel que $f(L)=L$ ?`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 2 },
    { title: r`Point fixe de $f(x)=1-2x$`, prompt: r`Soit $f$ définie sur $\mathbb{R}$ par $f(x)=1-2x$. Le point fixe de $f$ est :`, type: "qcm", options: [r`$-1$`, r`$1$`, r`$2$`, r`$\frac13$`], answer: { type: "qcm", correct: [3] }, difficulty: 2 },
    { title: r`Un point fixe suffit-il pour converger ?`, prompt: r`Vrai ou faux : si une fonction $f$ possède un point fixe $L$, alors toute suite définie par $u_{n+1}=f(u_n)$ converge vers $L$. Répondre par « vrai » ou « faux ».`, type: "short", answer: { type: "short", accepted: ["faux"] }, difficulty: 2 },
    { title: r`Point fixe de $f(x)=\frac{x}{x+1}$`, prompt: r`Soit $f$ définie sur $]-1\,;\,+\infty[$ par $f(x)=\frac{x}{x+1}$. Que vaut l'unique réel $L$ de cet intervalle tel que $f(L)=L$ ?`, type: "numeric", answer: { type: "numeric", value: 0 }, difficulty: 3 },
    { title: r`Point fixe et convergence`, prompt: r`Parmi les affirmations suivantes, lesquelles sont vraies ? Cocher toutes les bonnes réponses.`, type: "multi", options: [r`Si $(u_n)$ converge vers $L$ et si $f$ est continue en $L$, alors $L=f(L)$.`, r`Si $L=f(L)$, alors la suite définie par $u_{n+1}=f(u_n)$ converge vers $L$.`, r`Si $f$ est continue sur $\mathbb{R}$ et si l'équation $f(x)=x$ n'a aucune solution, alors la suite $u_{n+1}=f(u_n)$ ne peut pas converger.`, r`Toute suite définie par $u_{n+1}=f(u_n)$ possède une limite finie.`], answer: { type: "multi", correct: [0, 2] }, difficulty: 3 },
    { title: r`Plus grand point fixe de $f(x)=\frac{x^2+2}{3}$`, prompt: r`Soit $f$ définie sur $\mathbb{R}$ par $f(x)=\frac{x^2+2}{3}$. L'équation $f(x)=x$ admet deux solutions. Que vaut la plus grande ?`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 3 },
    { title: r`Limite d'une suite à valeurs dans $[1\,;\,2]$`, prompt: r`Soit $f(x)=x^2-3x+3$ et $(u_n)$ une suite définie par $u_{n+1}=f(u_n)$, à valeurs dans $[1\,;\,2]$, qui converge vers $L$. Que vaut $L$ ?`, type: "qcm", options: [r`$3$`, r`$0$`, r`$2$`, r`$1$`], answer: { type: "qcm", correct: [3] }, difficulty: 3 },
    { title: r`Point fixe attractif ou répulsif`, prompt: r`Vrai ou faux : si $f(x)=3x$ et $u_0=1$, alors la suite définie par $u_{n+1}=f(u_n)$ converge vers $0$ puisque $0$ est un point fixe de $f$. Répondre par « vrai » ou « faux ».`, type: "short", answer: { type: "short", accepted: ["faux"] }, difficulty: 4 },
    { title: r`Limite d'une suite homographique`, prompt: r`Soit $(u_n)$ définie par $u_0=1$ et $u_{n+1}=\frac{3u_n+2}{u_n+2}$. On admet que $(u_n)$ converge vers un réel $L$ strictement positif. Que vaut $L$ ?`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 4 },
    { title: r`Points fixes de $f(x)=x^2-2x+2$`, prompt: r`Soit $f$ définie sur $\mathbb{R}$ par $f(x)=x^2-2x+2$. Parmi les affirmations suivantes, lesquelles sont vraies ? Cocher toutes les bonnes réponses.`, type: "multi", options: [r`Les points fixes de $f$ sont $1$ et $2$.`, r`Si $u_0=0$ et $u_{n+1}=f(u_n)$, alors $(u_n)$ converge vers $1$.`, r`Si une suite $u_{n+1}=f(u_n)$ prend ses valeurs dans $[1\,;\,2]$ et converge, sa limite vaut $1$ ou $2$.`, r`Si une suite $u_{n+1}=f(u_n)$ converge, sa limite est un point fixe de $f$.`], answer: { type: "multi", correct: [0, 2, 3] }, difficulty: 4 },
    { title: r`Choix de la racine compatible avec l'intervalle`, prompt: r`Soit $(u_n)$ définie par $u_0=0$ et $u_{n+1}=\frac{u_n^2+2}{3}$. On admet que $(u_n)$ converge vers $L$. Que vaut $L$ ?`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 4 },
    { title: r`Suite qui ne peut pas converger`, prompt: r`Parmi les suites suivantes, laquelle ne peut pas converger, quelle que soit la valeur de $u_0$ ?`, type: "qcm", options: [r`$u_{n+1}=0{,}5u_n+1$`, r`$u_{n+1}=u_n+2$`, r`$u_{n+1}=0{,}9u_n$`, r`$u_{n+1}=\frac{u_n+2}{2}$`], answer: { type: "qcm", correct: [1] }, difficulty: 5 },
    { title: r`Unicite du point fixe et convergence`, prompt: r`Vrai ou faux : si $f$ est continue sur $\mathbb{R}$ et si l'équation $f(x)=x$ possède exactement une solution $L$, alors toute suite définie par $u_{n+1}=f(u_n)$ converge vers $L$. Répondre par « vrai » ou « faux ».`, type: "short", answer: { type: "short", accepted: ["faux"] }, difficulty: 5 },
    { title: r`Carré de la limite d'une suite homographique`, prompt: r`Soit $(u_n)$ définie par $u_0=2$ et $u_{n+1}=\frac{2u_n+3}{u_n+2}$. On admet que $(u_n)$ converge vers un réel $L$ strictement positif. Que vaut $L^2$ ?`, type: "numeric", answer: { type: "numeric", value: 3 }, difficulty: 6 },
    { title: r`Suite alternée et point fixe`, prompt: r`Soit $f(x)=2-x$ et $(u_n)$ définie par $u_0=0$ et $u_{n+1}=f(u_n)$. Parmi les affirmations suivantes, lesquelles sont vraies ? Cocher toutes les bonnes réponses.`, type: "multi", options: [r`$1$ est l'unique point fixe de $f$.`, r`Pour tout $n$, $u_{2n}=0$ et $u_{2n+1}=2$.`, r`La suite $(u_n)$ diverge.`, r`La suite $(u_n)$ converge vers $1$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 6 },
  ],
  "tle-suites-limites-p8-s1": [
    { title: r`Outil pour montrer que $u_n\in I$`, prompt: r`Soit $I$ un intervalle tel que $u_0\in I$ et $f(I)\subset I$. Pour montrer que $u_n\in I$ pour tout $n$, on utilise :`, type: "qcm", options: [r`Le calcul de la dérivée`, r`Le théorème des gendarmes`, r`La contraposée`, r`La récurrence`], answer: { type: "qcm", correct: [3] }, difficulty: 1 },
    { title: r`Calcul de $u_2$ pour $f(x)=x^2+1$`, prompt: r`Soit $(u_n)$ définie par $u_0=0$ et $u_{n+1}=u_n^2+1$. Que vaut $u_2$ ?`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 1 },
    { title: r`Stabilité d'un intervalle`, prompt: r`Vrai ou faux : si $u_0\in I$ et si $f(I)\subset I$, alors la suite définie par $u_{n+1}=f(u_n)$ vérifie $u_n\in I$ pour tout $n$. Répondre par « vrai » ou « faux ».`, type: "short", answer: { type: "short", accepted: ["vrai"] }, difficulty: 1 },
    { title: r`Calcul de $u_2$ pour $f(x)=\frac{x+1}{2}$`, prompt: r`Soit $(u_n)$ définie par $u_0=0$ et $u_{n+1}=\frac{u_n+1}{2}$. Que vaut $u_2$ ?`, type: "numeric", answer: { type: "numeric", value: 0.75 }, difficulty: 1 },
    { title: r`Sens de variation pour $u_{n+1}=\frac{u_n+3}{2}$`, prompt: r`Soit $(u_n)$ définie par $u_0=1$ et $u_{n+1}=\frac{u_n+3}{2}$. La suite $(u_n)$ est :`, type: "qcm", options: [r`croissante`, r`décroissante`, r`constante`, r`alternée`], answer: { type: "qcm", correct: [0] }, difficulty: 2 },
    { title: r`Limite de $u_{n+1}=\sqrt{u_n+2}$`, prompt: r`Soit $(u_n)$ définie par $u_0=0$ et $u_{n+1}=\sqrt{u_n+2}$. On admet que $(u_n)$ converge. Que vaut sa limite ?`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 2 },
    { title: r`Signe de $f(x)-x$ et monotonie`, prompt: r`Soit $f$ définie sur un intervalle $I$ et $(u_n)$ définie par $u_{n+1}=f(u_n)$ avec $u_n\in I$ pour tout $n$. Si $f(x)-x>0$ pour tout $x\in I$, alors $(u_n)$ est :`, type: "qcm", options: [r`décroissante`, r`constante`, r`croissante`, r`bornée mais non monotone`], answer: { type: "qcm", correct: [2] }, difficulty: 2 },
    { title: r`Convergence monotone`, prompt: r`Vrai ou faux : si une suite $(u_n)$ est croissante et majorée, alors elle converge. Répondre par « vrai » ou « faux ».`, type: "short", answer: { type: "short", accepted: ["vrai"] }, difficulty: 2 },
    { title: r`Limite de $u_{n+1}=\frac{u_n+3}{2}$`, prompt: r`Soit $(u_n)$ définie par $u_0=1$ et $u_{n+1}=\frac{u_n+3}{2}$. On admet que $(u_n)$ converge. Que vaut sa limite ?`, type: "numeric", answer: { type: "numeric", value: 3 }, difficulty: 3 },
    { title: r`Étapes de la méthode d'étude`, prompt: r`Parmi les affirmations suivantes, lesquelles sont vraies ? Cocher toutes les bonnes réponses.`, type: "multi", options: [r`Pour montrer que $u_n\in I$ pour tout $n$, on peut utiliser un raisonnement par récurrence.`, r`Si $u_0\in I$ et si $f(I)\subset I$, alors tous les termes de la suite sont définis et appartiennent à $I$.`, r`Si $u_{n+1}-u_n>0$ pour tout $n$, alors la suite $(u_n)$ est croissante.`, r`Si $(u_n)$ est croissante, alors elle diverge vers $+\infty$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 3 },
    { title: r`Limite de $u_{n+1}=\frac{u_n^2+3}{4}$`, prompt: r`Soit $(u_n)$ définie par $u_0=2$ et $u_{n+1}=\frac{u_n^2+3}{4}$. On admet que $(u_n)$ converge. Que vaut sa limite ?`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 3 },
    { title: r`Justifier la convergence`, prompt: r`Soit $(u_n)$ définie par $u_0=0$ et $u_{n+1}=\frac{u_n+2}{3}$. Quelle affirmation permet de justifier la convergence de $(u_n)$ ?`, type: "qcm", options: [r`décroissante et minorée par $0$`, r`décroissante et majorée par $1$`, r`croissante et majorée par $1$`, r`croissante et minorée par $0$`], answer: { type: "qcm", correct: [2] }, difficulty: 3 },
    { title: r`Convergence monotone pour une suite décroissante`, prompt: r`Vrai ou faux : si une suite $(u_n)$ est décroissante et minorée, alors elle converge. Répondre par « vrai » ou « faux ».`, type: "short", answer: { type: "short", accepted: ["vrai"] }, difficulty: 4 },
    { title: r`Limite de $u_{n+1}=\frac{u_n^2+u_n}{2}$`, prompt: r`Soit $(u_n)$ définie par $u_0=\frac12$ et $u_{n+1}=\frac{u_n^2+u_n}{2}$. On admet que $(u_n)$ converge. Que vaut sa limite ?`, type: "numeric", answer: { type: "numeric", value: 0 }, difficulty: 4 },
    { title: r`Étude de $u_{n+1}=\frac{u_n^2+3}{4}$`, prompt: r`Soit $f(x)=\frac{x^2+3}{4}$ et $(u_n)$ définie par $u_0=2$ et $u_{n+1}=f(u_n)$. Parmi les affirmations suivantes, lesquelles sont vraies ? Cocher toutes les bonnes réponses.`, type: "multi", options: [r`$f([1\,;\,2])\subset[1\,;\,2]$`, r`Pour tout $x\in[1\,;\,2]$, $f(x)-x\le0$.`, r`La suite $(u_n)$ est décroissante.`, r`La suite $(u_n)$ converge vers $3$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 4 },
    { title: r`Limite de $u_{n+1}=\frac{u_n^2}{4}+1$`, prompt: r`Soit $(u_n)$ définie par $u_0=0$ et $u_{n+1}=\frac{u_n^2}{4}+1$. On admet que $(u_n)$ converge. Que vaut sa limite ?`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 4 },
    { title: r`Convergence de $u_{n+1}=\frac{u_n^2}{4}+1$`, prompt: r`Soit $(u_n)$ définie par $u_0=0$ et $u_{n+1}=\frac{u_n^2}{4}+1$. Quelle affirmation permet de justifier que $(u_n)$ converge ?`, type: "qcm", options: [r`La suite est croissante et minorée par $0$`, r`La suite est croissante et majorée par $2$`, r`La suite est décroissante et minorée par $0$`, r`La suite est croissante et majorée par $1$`], answer: { type: "qcm", correct: [1] }, difficulty: 5 },
    { title: r`Signe de $f(x)-x$ sur $I$`, prompt: r`Vrai ou faux : si $f(x)-x>0$ pour tout $x\in I$ et si tous les termes de la suite définie par $u_{n+1}=f(u_n)$ appartiennent à $I$, alors $(u_n)$ est croissante. Répondre par « vrai » ou « faux ».`, type: "short", answer: { type: "short", accepted: ["vrai"] }, difficulty: 5 },
    { title: r`Limite de $u_{n+1}=\sqrt{u_n+6}$`, prompt: r`Soit $(u_n)$ définie par $u_0=0$ et $u_{n+1}=\sqrt{u_n+6}$. On admet que $(u_n)$ est croissante et majorée par $3$. Que vaut sa limite ?`, type: "numeric", answer: { type: "numeric", value: 3 }, difficulty: 6 },
    { title: r`Étude de $u_{n+1}=\frac{4u_n+1}{u_n+4}$`, prompt: r`Soit $f(x)=\frac{4x+1}{x+4}$ et $(u_n)$ définie par $u_0=0$ et $u_{n+1}=f(u_n)$. Parmi les affirmations suivantes, lesquelles sont vraies ? Cocher toutes les bonnes réponses.`, type: "multi", options: [r`Les points fixes de $f$ sont $1$ et $-1$.`, r`Pour tout $n$, $u_n\in[0\,;\,1]$.`, r`La suite $(u_n)$ est croissante.`, r`La suite $(u_n)$ converge vers $-1$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 6 },
  ],
  "tle-suites-limites-p8-s2": [
    { title: r`Point fixe d'une suite arithmético-géométrique`, prompt: r`Soit $(u_n)$ définie par $u_{n+1}=a u_n+b$ avec $a\ne1$. Le point fixe $\alpha$ de la relation est :`, type: "qcm", options: [r`$\frac{b}{a-1}$`, r`$\frac{b}{1+a}$`, r`$\frac{b}{1-a}$`, r`$b$`], answer: { type: "qcm", correct: [2] }, difficulty: 1 },
    { title: r`Point fixe de $u_{n+1}=0{,}5u_n+2$`, prompt: r`Soit $(u_n)$ définie par $u_0=0$ et $u_{n+1}=0{,}5u_n+2$. Que vaut le point fixe $\alpha$ de la relation ?`, type: "numeric", answer: { type: "numeric", value: 4 }, difficulty: 1 },
    { title: r`Suite auxiliaire géométrique`, prompt: r`Vrai ou faux : si $u_{n+1}=a u_n+b$ avec $a\ne1$ et $\alpha=\frac{b}{1-a}$, alors la suite définie par $v_n=u_n-\alpha$ est géométrique de raison $a$. Répondre par « vrai » ou « faux ».`, type: "short", answer: { type: "short", accepted: ["vrai"] }, difficulty: 1 },
    { title: r`Calcul de $u_2$ pour $u_{n+1}=3u_n+2$`, prompt: r`Soit $(u_n)$ définie par $u_0=0$ et $u_{n+1}=3u_n+2$. Que vaut $u_2$ ?`, type: "numeric", answer: { type: "numeric", value: 8 }, difficulty: 1 },
    { title: r`Formule explicite de $u_{n+1}=2u_n-3$`, prompt: r`Soit $(u_n)$ définie par $u_0=0$ et $u_{n+1}=2u_n-3$. Pour tout $n$, $u_n$ est égal à :`, type: "qcm", options: [r`$3-3\times2^n$`, r`$3+3\times2^n$`, r`$3-2^n$`, r`$-3+3\times2^n$`], answer: { type: "qcm", correct: [0] }, difficulty: 2 },
    { title: r`Limite de $u_{n+1}=0{,}5u_n+3$`, prompt: r`Soit $(u_n)$ définie par $u_0=1$ et $u_{n+1}=0{,}5u_n+3$. Que vaut la limite de $(u_n)$ ?`, type: "numeric", answer: { type: "numeric", value: 6 }, difficulty: 2 },
    { title: r`Nature de la suite auxiliaire`, prompt: r`Soit $a\ne1$, $\alpha=\frac{b}{1-a}$ et $v_n=u_n-\alpha$ pour une suite $u_{n+1}=a u_n+b$. La suite $(v_n)$ est :`, type: "qcm", options: [r`arithmétique de raison $a$`, r`géométrique de raison $a$`, r`géométrique de raison $\alpha$`, r`constante`], answer: { type: "qcm", correct: [1] }, difficulty: 2 },
    { title: r`Convergence quand $|a|<1$`, prompt: r`Vrai ou faux : si $|a|<1$, alors toute suite définie par $u_{n+1}=a u_n+b$ converge vers $\frac{b}{1-a}$. Répondre par « vrai » ou « faux ».`, type: "short", answer: { type: "short", accepted: ["vrai"] }, difficulty: 2 },
    { title: r`Limite de $u_{n+1}=0{,}5u_n-1$`, prompt: r`Soit $(u_n)$ définie par $u_0=2$ et $u_{n+1}=0{,}5u_n-1$. Que vaut la limite de $(u_n)$ ?`, type: "numeric", answer: { type: "numeric", value: -2 }, difficulty: 3 },
    { title: r`Étude de $u_{n+1}=3u_n-2$`, prompt: r`Soit $(u_n)$ définie par $u_0=0$ et $u_{n+1}=3u_n-2$. Parmi les affirmations suivantes, lesquelles sont vraies ? Cocher toutes les bonnes réponses.`, type: "multi", options: [r`Le point fixe est $\alpha=1$.`, r`Pour tout $n$, $u_n=1-3^n$.`, r`La suite $(u_n)$ est décroissante.`, r`La suite $(u_n)$ converge vers $1$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 3 },
    { title: r`Calcul de $u_3$ pour $u_{n+1}=2u_n-3$`, prompt: r`Soit $(u_n)$ définie par $u_0=2$ et $u_{n+1}=2u_n-3$. Que vaut $u_3$ ?`, type: "numeric", answer: { type: "numeric", value: -5 }, difficulty: 3 },
    { title: r`Condition de convergence`, prompt: r`Soit $u_{n+1}=a u_n+b$ avec $a\ne1$ et $u_0\ne\alpha=\frac{b}{1-a}$. La suite $(u_n)$ converge si et seulement si :`, type: "qcm", options: [r`$a>1$`, r`$a\in\,]0\,;\,1[$`, r`$|a|<1$`, r`$a=-1$`], answer: { type: "qcm", correct: [2] }, difficulty: 3 },
    { title: r`Cas où $u_0=\alpha$`, prompt: r`Vrai ou faux : si $u_{n+1}=a u_n+b$ avec $a\ne1$ et si $u_0=\alpha=\frac{b}{1-a}$, alors la suite $(u_n)$ est constante. Répondre par « vrai » ou « faux ».`, type: "short", answer: { type: "short", accepted: ["vrai"] }, difficulty: 4 },
    { title: r`Limite de $u_{n+1}=0{,}75u_n+2$`, prompt: r`Soit $(u_n)$ définie par $u_0=0$ et $u_{n+1}=0{,}75u_n+2$. Que vaut la limite de $(u_n)$ ?`, type: "numeric", answer: { type: "numeric", value: 8 }, difficulty: 4 },
    { title: r`Étude de $u_{n+1}=0{,}5u_n+1$`, prompt: r`Soit $(u_n)$ définie par $u_0=0$ et $u_{n+1}=0{,}5u_n+1$. Parmi les affirmations suivantes, lesquelles sont vraies ? Cocher toutes les bonnes réponses.`, type: "multi", options: [r`$\alpha=2$`, r`La suite $(v_n)$ définie par $v_n=u_n-2$ est géométrique de raison $\frac12$.`, r`$u_n=2-2\left(\frac12\right)^n$`, r`La suite $(u_n)$ est décroissante.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 4 },
    { title: r`Limite de $u_{n+1}=-0{,}5u_n+3$`, prompt: r`Soit $(u_n)$ définie par $u_0=1$ et $u_{n+1}=-0{,}5u_n+3$. Que vaut la limite de $(u_n)$ ?`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 4 },
    { title: r`Suite alternée $u_{n+1}=-u_n+2$`, prompt: r`Soit $(u_n)$ définie par $u_0=0$ et $u_{n+1}=-u_n+2$. Quelle est la nature de la suite $(u_n)$ ?`, type: "qcm", options: [r`converge vers $1$`, r`converge vers $0$`, r`diverge en alternant entre $0$ et $2$`, r`est croissante et converge vers $2$`], answer: { type: "qcm", correct: [2] }, difficulty: 5 },
    { title: r`Comportement quand $|a|>1$`, prompt: r`Vrai ou faux : si $u_{n+1}=a u_n+b$, si $u_0\ne\alpha=\frac{b}{1-a}$ et si $|a|>1$, alors la suite $(u_n)$ n'est pas bornée. Répondre par « vrai » ou « faux ».`, type: "short", answer: { type: "short", accepted: ["vrai"] }, difficulty: 5 },
    { title: r`Calcul de $u_4$ pour $u_{n+1}=2u_n+1$`, prompt: r`Soit $(u_n)$ définie par $u_0=1$ et $u_{n+1}=2u_n+1$. Que vaut $u_4$ ?`, type: "numeric", answer: { type: "numeric", value: 31 }, difficulty: 6 },
    { title: r`Étude de $u_{n+1}=-3u_n+8$`, prompt: r`Soit $(u_n)$ définie par $u_0=0$ et $u_{n+1}=-3u_n+8$. Parmi les affirmations suivantes, lesquelles sont vraies ? Cocher toutes les bonnes réponses.`, type: "multi", options: [r`$\alpha=2$`, r`$u_n=2-2(-3)^n$`, r`La suite $(u_n)$ n'est ni monotone ni bornée.`, r`La suite $(u_n)$ converge vers $2$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 6 },
  ],
  "tle-suites-limites-p9-s0": [
    { title: r`Nature de la suite $(-1)^n$`, prompt: r`La suite $(u_n)$ définie pour tout $n\in\mathbb{N}$ par $u_n=(-1)^n$ :`, type: "qcm", options: [r`converge vers $1$ car elle est bornée`, r`converge vers $-1$`, r`est non bornée`, r`est bornée mais divergente`], answer: { type: "qcm", correct: [3] }, difficulty: 1 },
    { title: r`Limite de $\left(\frac12\right)^n$`, prompt: r`Soit $(u_n)$ définie pour tout $n\in\mathbb{N}$ par $u_n=\left(\frac12\right)^n$. Que vaut la limite de $(u_n)$ ?`, type: "numeric", answer: { type: "numeric", value: 0 }, difficulty: 1 },
    { title: r`Suite bornée`, prompt: r`Vrai ou faux : la suite $(u_n)$ définie par $u_n=(-1)^n$ est bornée. Répondre par « vrai » ou « faux ».`, type: "short", answer: { type: "short", accepted: ["vrai"] }, difficulty: 1 },
    { title: r`Limite de $2-\frac1n$`, prompt: r`Soit $(u_n)$ définie pour tout entier $n\ge1$ par $u_n=2-\frac1n$. Que vaut la limite de $(u_n)$ ?`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 1 },
    { title: r`Condition pour que $q^n$ tende vers $0$`, prompt: r`Pour que la suite $(q^n)$ tende vers $0$, il faut et il suffit que :`, type: "qcm", options: [r`$|q|<1$`, r`$q<1$`, r`$|q|>1$`, r`$q=1$`], answer: { type: "qcm", correct: [0] }, difficulty: 2 },
    { title: r`Limite de $\left(-\frac12\right)^n$`, prompt: r`Soit $(u_n)$ définie pour tout $n\in\mathbb{N}$ par $u_n=\left(-\frac12\right)^n$. Que vaut la limite de $(u_n)$ ?`, type: "numeric", answer: { type: "numeric", value: 0 }, difficulty: 2 },
    { title: r`Suite géométrique de raison $-2$`, prompt: r`La suite $(u_n)$ définie pour tout $n\in\mathbb{N}$ par $u_n=(-2)^n$ :`, type: "qcm", options: [r`n'a pas de limite finie`, r`converge vers $0$`, r`est bornée et donc convergente`, r`converge vers $-2$`], answer: { type: "qcm", correct: [0] }, difficulty: 2 },
    { title: r`Suite divergente et limites infinies`, prompt: r`Vrai ou faux : toute suite divergente tend vers $+\infty$ ou vers $-\infty$. Répondre par « vrai » ou « faux ».`, type: "short", answer: { type: "short", accepted: ["faux"] }, difficulty: 2 },
    { title: r`Limite de $\left(\frac12\right)^n+3$`, prompt: r`Soit $(u_n)$ définie pour tout $n\in\mathbb{N}$ par $u_n=\left(\frac12\right)^n+3$. Que vaut la limite de $(u_n)$ ?`, type: "numeric", answer: { type: "numeric", value: 3 }, difficulty: 3 },
    { title: r`Convergence, bornes et divergence`, prompt: r`Parmi les affirmations suivantes, lesquelles sont vraies ? Cocher toutes les bonnes réponses.`, type: "multi", options: [r`Toute suite convergente est bornée.`, r`Toute suite bornée est convergente.`, r`La suite de terme général $(-1)^n$ est bornée et divergente.`, r`Toute suite divergente tend vers $+\infty$ ou vers $-\infty$.`], answer: { type: "multi", correct: [0, 2] }, difficulty: 3 },
    { title: r`Rang à partir duquel $u_n<0{,}01$`, prompt: r`Soit $(u_n)$ définie pour tout entier $n\ge1$ par $u_n=\frac1n$. Quel est le plus petit entier $N$ tel que, pour tout $n\ge N$, on ait $|u_n|<0{,}01$ ?`, type: "numeric", answer: { type: "numeric", value: 101 }, difficulty: 3 },
    { title: r`Forme indéterminée`, prompt: r`Laquelle des expressions suivantes est une forme indéterminée ?`, type: "qcm", options: [r`$+\infty+\infty$`, r`$0\times(+\infty)$`, r`$\frac{1}{+\infty}$`, r`$+\infty\times2$`], answer: { type: "qcm", correct: [1] }, difficulty: 3 },
    { title: r`Passage à la limite dans une inégalité stricte`, prompt: r`Vrai ou faux : si $u_n<2$ pour tout $n$ et si $(u_n)$ converge vers $L$, alors $L<2$. Répondre par « vrai » ou « faux ».`, type: "short", answer: { type: "short", accepted: ["faux"] }, difficulty: 4 },
    { title: r`Somme de puissances de $\frac12$`, prompt: r`Que vaut la somme $S=1+\frac12+\left(\frac12\right)^2+\left(\frac12\right)^3+\left(\frac12\right)^4$ ?`, type: "numeric", answer: { type: "numeric", value: 1.9375 }, difficulty: 4 },
    { title: r`Limites géométriques et somme géométrique`, prompt: r`Parmi les affirmations suivantes, lesquelles sont vraies ? Cocher toutes les bonnes réponses.`, type: "multi", options: [r`Si $|q|<1$, alors $q^n$ tend vers $0$.`, r`Si $q<1$, alors $q^n$ tend vers $0$.`, r`Pour tout $q\ne1$, $1+q+\cdots+q^n=\frac{1-q^{n+1}}{1-q}$.`, r`On peut écrire $\frac{+\infty}{+\infty}=1$.`], answer: { type: "multi", correct: [0, 2] }, difficulty: 4 },
    { title: r`Nombre de termes d'une somme géométrique`, prompt: r`Soit $S_5=1+2+2^2+2^3+2^4+2^5$. Que vaut $S_5$ ?`, type: "numeric", answer: { type: "numeric", value: 63 }, difficulty: 4 },
    { title: r`Limite d'une suite croissante majorée`, prompt: r`Si une suite $(u_n)$ est croissante et majorée par $5$, alors :`, type: "qcm", options: [r`elle converge vers $5$`, r`elle diverge vers $+\infty$`, r`elle converge vers une limite $\le5$`, r`elle converge vers une limite strictement inférieure à $5$`], answer: { type: "qcm", correct: [2] }, difficulty: 5 },
    { title: r`Inégalité large à la limite`, prompt: r`Vrai ou faux : si $(u_n)$ converge vers $L$ et si $u_n<2$ pour tout $n$, alors $L\le2$. Répondre par « vrai » ou « faux ».`, type: "short", answer: { type: "short", accepted: ["vrai"] }, difficulty: 5 },
    { title: r`Théorème des gendarmes`, prompt: r`Pour tout entier $n\ge1$, on a $2-\frac1n\le u_n\le2+\frac1n$. Que vaut la limite de $(u_n)$ ?`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 6 },
    { title: r`Règles de limite et hypothèses`, prompt: r`Parmi les affirmations suivantes, lesquelles sont vraies ? Cocher toutes les bonnes réponses.`, type: "multi", options: [r`Si $u_n$ tend vers $L$ et si $u_n\le3$ pour tout $n$, alors $L\le3$.`, r`L'équation $L=f(L)$ suffit à prouver que la suite définie par $u_{n+1}=f(u_n)$ converge.`, r`Une suite croissante et non majorée diverge vers $+\infty$.`, r`Si $a_n\le u_n\le b_n$ avec $a_n\to0$ et $b_n\to1$, alors $(u_n)$ converge.`], answer: { type: "multi", correct: [0, 2] }, difficulty: 6 },
  ],
  "tle-suites-limites-p10-s0": [
    { title: r`Négation de la convergence vers L`, prompt: r`Soient $(u_n)$ une suite réelle et $L$ un réel. La négation de « $\lim u_n=L$ » est :`, type: "qcm", options: [r`$\exists\varepsilon>0,\ \forall N\in\mathbb{N},\ \exists n\ge N,\ \lvert u_n-L\rvert\ge\varepsilon$`, r`$\forall\varepsilon>0,\ \exists N\in\mathbb{N},\ \forall n\ge N,\ \lvert u_n-L\rvert\ge\varepsilon$`, r`$\exists\varepsilon>0,\ \exists N\in\mathbb{N},\ \forall n\ge N,\ \lvert u_n-L\rvert\ge\varepsilon$`, r`$\forall\varepsilon>0,\ \forall N\in\mathbb{N},\ \exists n\ge N,\ \lvert u_n-L\rvert<\varepsilon$`], answer: { type: "qcm", correct: [0] }, difficulty: 1 },
    { title: r`Rang à partir duquel la suite est proche de 0`, prompt: r`Soit $(u_n)$ la suite définie pour tout entier $n\ge 1$ par $u_n=\frac1n$. Quel est le plus petit entier $N$ tel que, pour tout $n\ge N$, $\lvert u_n\rvert<0{,}01$ ?`, type: "numeric", answer: { type: "numeric", value: 101 }, difficulty: 1 },
    { title: r`Quantificateur de la négation`, prompt: r`Soit $L$ un réel. La négation de « $\lim u_n=L$ » s'écrit « $\exists\varepsilon>0$, ... $N\in\mathbb{N}$, $\exists n\ge N$, $\lvert u_n-L\rvert\ge\varepsilon$ ». Compléter par le quantificateur manquant, écrit en toutes lettres.`, type: "short", answer: { type: "short", accepted: ["pour tout"] }, difficulty: 1 },
    { title: r`Formulations équivalentes de la non-convergence`, prompt: r`Parmi les énoncés suivants, lesquels sont équivalents à « la suite $(u_n)$ ne converge pas vers $L$ » ?`, type: "multi", options: [r`Il existe $\varepsilon>0$ tel que, pour tout $N\in\mathbb{N}$, il existe $n\ge N$ avec $\lvert u_n-L\rvert\ge\varepsilon$.`, r`Pour tout $\varepsilon>0$, il existe $N\in\mathbb{N}$ tel que, pour tout $n\ge N$, $\lvert u_n-L\rvert\ge\varepsilon$.`, r`Il existe $\varepsilon>0$ tel que la suite $(u_n)$ ne soit pas contenue dans $]L-\varepsilon\,;\,L+\varepsilon[$ à partir d'un certain rang.`, r`Il existe $\varepsilon>0$ et il existe $N\in\mathbb{N}$ tels que, pour tout $n\ge N$, $\lvert u_n-L\rvert\ge\varepsilon$.`], answer: { type: "multi", correct: [0, 2] }, difficulty: 1 },
    { title: r`Négation de la divergence vers plus l'infini`, prompt: r`La négation de « $\lim u_n=+\infty$ » est :`, type: "qcm", options: [r`$\forall A\in\mathbb{R},\ \forall N\in\mathbb{N},\ \exists n\ge N \text{ tel que } u_n\le A$`, r`$\forall A\in\mathbb{R},\ \exists N\in\mathbb{N},\ \forall n\ge N,\ u_n\le A$`, r`$\exists A\in\mathbb{R},\ \exists N\in\mathbb{N},\ \forall n\ge N,\ u_n\le A$`, r`$\exists A\in\mathbb{R},\ \forall N\in\mathbb{N},\ \exists n\ge N,\ u_n\le A$`], answer: { type: "qcm", correct: [3] }, difficulty: 2 },
    { title: r`Rang pour une suite géométrique`, prompt: r`Soit $(u_n)$ la suite définie pour tout entier $n\ge 0$ par $u_n=\left(\frac12\right)^n$. Quel est le plus petit entier $N$ tel que, pour tout $n\ge N$, $\lvert u_n\rvert<10^{-3}$ ?`, type: "numeric", answer: { type: "numeric", value: 10 }, difficulty: 2 },
    { title: r`Seuil strict avec 1/n`, prompt: r`Soit $(u_n)$ la suite définie pour tout entier $n\ge 1$ par $u_n=3+\frac1n$. Quel est le plus petit entier $N$ tel que, pour tout $n\ge N$, $\lvert u_n-3\rvert<0{,}05$ ?`, type: "numeric", answer: { type: "numeric", value: 21 }, difficulty: 2 },
    { title: r`Reconnaître une négation vraie`, prompt: r`Soit $(u_n)$ la suite définie pour tout entier $n\ge 0$ par $u_n=(-1)^n$. La propriété « il existe $\varepsilon>0$ tel que, pour tout $N\in\mathbb{N}$, il existe $n\ge N$ avec $\lvert u_n\rvert\ge\varepsilon$ » est-elle vraie ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 2 },
    { title: r`Nier des énoncés quantifiés`, prompt: r`Parmi les négations suivantes, lesquelles sont correctes ?`, type: "multi", options: [r`La négation de « $\forall n\in\mathbb{N},\ u_n>0$ » est « $\exists n\in\mathbb{N},\ u_n\le 0$ ».`, r`La négation de « $\exists n\in\mathbb{N},\ u_n=0$ » est « $\forall n\in\mathbb{N},\ u_n\neq 0$ ».`, r`La négation de « $\forall \varepsilon>0,\ \exists N\in\mathbb{N},\ \forall n\ge N,\ \lvert u_n-L\rvert<\varepsilon$ » est « $\exists \varepsilon>0,\ \exists N\in\mathbb{N},\ \forall n\ge N,\ \lvert u_n-L\rvert\ge\varepsilon$ ».`, r`La négation de « $\lim u_n=+\infty$ » est « $\exists A\in\mathbb{R},\ \exists N\in\mathbb{N},\ \forall n\ge N,\ u_n\le A$ ».`], answer: { type: "multi", correct: [0, 1] }, difficulty: 3 },
    { title: r`Négation d'une proposition du type il existe N`, prompt: r`Soient $A$ un réel et $(u_n)$ une suite. La négation de « $\exists N\in\mathbb{N},\ \forall n\ge N,\ u_n>A$ » est :`, type: "qcm", options: [r`$\forall N\in\mathbb{N},\ \exists n\ge N,\ u_n\le A$`, r`$\exists N\in\mathbb{N},\ \forall n\ge N,\ u_n\le A$`, r`$\forall N\in\mathbb{N},\ \forall n\ge N,\ u_n\le A$`, r`$\exists N\in\mathbb{N},\ \exists n\ge N,\ u_n>A$`], answer: { type: "qcm", correct: [0] }, difficulty: 3 },
    { title: r`Témoin de la négation pour une suite alternée`, prompt: r`Soit $(u_n)$ la suite définie pour tout entier $n\ge 0$ par $u_n=2+(-1)^n\frac{n}{n+1}$. On veut prouver que $(u_n)$ ne converge pas vers $2$. Pour $\varepsilon=0{,}9$, quel est le plus petit entier $n$ tel que $\lvert u_n-2\rvert\ge0{,}9$ ?`, type: "numeric", answer: { type: "numeric", value: 9 }, difficulty: 3 },
    { title: r`Rang pour la divergence vers plus l'infini`, prompt: r`Soit $(u_n)$ la suite définie pour tout entier $n\ge 0$ par $u_n=2n-10$. Quel est le plus petit entier $N$ tel que, pour tout $n\ge N$, $u_n>100$ ?`, type: "numeric", answer: { type: "numeric", value: 56 }, difficulty: 3 },
    { title: r`Repérer une erreur de quantificateur`, prompt: r`Un élève affirme : « Pour prouver que $(u_n)$ ne converge pas vers $L$, il suffit de trouver $\varepsilon>0$ et un entier $N$ tels que, pour tout $n\ge N$, $\lvert u_n-L\rvert\ge\varepsilon$. » Quelle proposition rectifie correctement cette erreur ?`, type: "qcm", options: [r`C'est exact : il suffit d'exhiber un rang $N$ à partir duquel tous les termes s'écartent de $L$.`, r`C'est faux : il existe $\varepsilon>0$ tel que, pour tout $N\in\mathbb{N}$, tous les termes $u_n$ avec $n\ge N$ vérifient $\lvert u_n-L\rvert\ge\varepsilon$.`, r`C'est faux : il existe $\varepsilon>0$ tel que, pour tout $N\in\mathbb{N}$, il existe $n\ge N$ avec $\lvert u_n-L\rvert\ge\varepsilon$.`, r`C'est faux : la négation s'écrit « pour tout $\varepsilon>0$, il existe $N\in\mathbb{N}$ tel que, pour tout $n\ge N$, $\lvert u_n-L\rvert\ge\varepsilon$ ».`], answer: { type: "qcm", correct: [2] }, difficulty: 4 },
    { title: r`Ordre des quantificateurs epsilon puis N`, prompt: r`Dans la négation « $\exists\varepsilon>0,\ \forall N\in\mathbb{N},\ \exists n\ge N,\ \lvert u_n-L\rvert\ge\varepsilon$ », le réel $\varepsilon$ est-il choisi avant ou après le rang $N$ ? Répondre par avant ou après.`, type: "short", answer: { type: "short", accepted: ["avant"] }, difficulty: 4 },
    { title: r`Équivalences de la non-convergence et de la non-divergence`, prompt: r`Parmi les affirmations suivantes, lesquelles sont vraies pour toute suite réelle $(u_n)$ ?`, type: "multi", options: [r`« $(u_n)$ ne converge pas vers $L$ » équivaut à : il existe $\varepsilon>0$ tel que, pour tout $N\in\mathbb{N}$, il existe $n\ge N$ avec $\lvert u_n-L\rvert\ge\varepsilon$.`, r`« $(u_n)$ ne converge pas vers $L$ » équivaut à : il existe $\varepsilon>0$ tel que, pour tout $n\in\mathbb{N}$, $\lvert u_n-L\rvert\ge\varepsilon$.`, r`« $(u_n)$ ne tend pas vers $+\infty$ » équivaut à : il existe $A\in\mathbb{R}$ tel que, pour tout $N\in\mathbb{N}$, il existe $n\ge N$ avec $u_n\le A$.`, r`« $(u_n)$ ne tend pas vers $+\infty$ » équivaut à : il existe $A\in\mathbb{R}$ tel que, pour tout $n\in\mathbb{N}$, $u_n\le A$.`], answer: { type: "multi", correct: [0, 2] }, difficulty: 4 },
    { title: r`Suite alternée qui ne converge pas`, prompt: r`Soit $(u_n)$ la suite définie pour tout entier $n\ge 1$ par $u_n=(-1)^n+\frac1n$. Quelle affirmation est vraie ?`, type: "qcm", options: [r`$\lim u_n=1$`, r`$\lim u_n=0$`, r`La négation de « $\lim u_n=0$ » est vraie : avec $\varepsilon=\frac12$, pour tout $N\in\mathbb{N}$, un entier impair $n\ge\max(N,2)$ vérifie $\lvert u_n\rvert\ge\frac12$.`, r`La suite converge vers $-1$.`], answer: { type: "qcm", correct: [2] }, difficulty: 4 },
    { title: r`Suite convergeant vers 1`, prompt: r`Soit $(u_n)$ la suite définie pour tout entier $n\ge 0$ par $u_n=1+\frac{(-1)^n}{n+1}$. Quelles affirmations sont vraies ?`, type: "multi", options: [r`$\lim u_n=1$`, r`La négation de « $\lim u_n=1$ » est fausse.`, r`La négation de « $\lim u_n=0$ » est vraie avec $\varepsilon=\frac12$ : pour tout $N\in\mathbb{N}$, il existe $n\ge N$ tel que $\lvert u_n\rvert\ge\frac12$.`, r`La suite $(u_n)$ ne converge pas.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 5 },
    { title: r`Borne supérieure des tolérances`, prompt: r`Soit $(u_n)$ la suite définie pour tout entier $n\ge 1$ par $u_n=2+(-1)^n\left(\frac32+\frac1n\right)$. On note $E$ l'ensemble des réels $\varepsilon>0$ tels que, pour tout $N\in\mathbb{N}$, il existe $n\ge N$ avec $\lvert u_n-2\rvert\ge\varepsilon$. Que vaut la borne supérieure de $E$ ?`, type: "numeric", answer: { type: "numeric", value: 1.5 }, difficulty: 5 },
    { title: r`Quantificateur manquant dans la négation`, prompt: r`Compléter la négation de « $\lim u_n=+\infty$ » : « $\exists A\in\mathbb{R},\ \forall N\in\mathbb{N}$, ... $n\ge N$ tel que $u_n\le A$ ». Écrire le quantificateur manquant en toutes lettres.`, type: "short", answer: { type: "short", accepted: ["il existe"] }, difficulty: 6 },
    { title: r`Rang pour une fraction rationnelle`, prompt: r`Soit $(u_n)$ la suite définie pour tout entier $n\ge 0$ par $u_n=\frac{2n+1}{n+2}$ et $L=\lim u_n$. Quel est le plus petit entier $N$ tel que, pour tout $n\ge N$, $\lvert u_n-L\rvert<0{,}01$ ?`, type: "numeric", answer: { type: "numeric", value: 299 }, difficulty: 6 },
  ],
  "tle-suites-limites-p10-s1": [
    { title: r`Énoncé du théorème de la borne supérieure`, prompt: r`Le théorème de la borne supérieure affirme que :`, type: "qcm", options: [r`Toute partie de $\mathbb{R}$ possède un plus grand élément.`, r`Toute partie non vide et majorée de $\mathbb{R}$ possède une borne supérieure.`, r`Toute partie non vide de $\mathbb{R}$ possède une borne supérieure.`, r`Toute partie majorée de $\mathbb{R}$ possède un maximum.`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Borne supérieure d'une suite de termes 1 moins 1 sur n`, prompt: r`On considère l'ensemble $E=\left\{1-\frac1n,\ n\in\mathbb{N}^*\right\}$. Que vaut $\sup E$ ?`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 1 },
    { title: r`Définition de la borne supérieure`, prompt: r`Toute partie non vide et majorée de $\mathbb{R}$ possède une borne supérieure, c'est-à-dire un plus petit ... . Compléter par un mot.`, type: "short", answer: { type: "short", accepted: ["majorant"] }, difficulty: 1 },
    { title: r`Propriétés de la borne supérieure`, prompt: r`Soit $E$ une partie non vide et majorée de $\mathbb{R}$ et $M=\sup E$. Quelles affirmations sont vraies ?`, type: "multi", options: [r`$M$ est un majorant de $E$.`, r`$M$ appartient toujours à $E$.`, r`Pour tout $\varepsilon>0$, il existe $x\in E$ tel que $x>M-\varepsilon$.`, r`$M$ est le plus grand élément de $E$.`], answer: { type: "multi", correct: [0, 2] }, difficulty: 1 },
    { title: r`Suite croissante et majorée`, prompt: r`Soit $(u_n)$ une suite croissante et majorée. Alors :`, type: "qcm", options: [r`$(u_n)$ est convergente.`, r`$(u_n)$ est divergente.`, r`$(u_n)$ tend vers $+\infty$.`, r`$(u_n)$ n'est pas majorée.`], answer: { type: "qcm", correct: [0] }, difficulty: 2 },
    { title: r`Limite d'une suite croissante majorée par 3`, prompt: r`Soit $(u_n)$ la suite définie pour $n\ge 1$ par $u_n=3-\frac1n$. Elle est croissante et majorée par $3$. Que vaut $\lim_{n\to+\infty}u_n$ ?`, type: "numeric", answer: { type: "numeric", value: 3 }, difficulty: 2 },
    { title: r`Suite décroissante et minorée`, prompt: r`Toute suite décroissante et minorée par un réel $m$ est ... . Compléter par un mot.`, type: "short", answer: { type: "short", accepted: ["convergente"] }, difficulty: 2 },
    { title: r`Suite croissante majorée et borne supérieure`, prompt: r`Soit $(u_n)$ une suite croissante et majorée par $M$, de limite $L$, et $E=\{u_n,\ n\in\mathbb{N}\}$. Quelles affirmations sont vraies ?`, type: "multi", options: [r`$L\le M$.`, r`$L$ est le plus petit majorant de $E$.`, r`$L<M$ strictement.`, r`Il existe $n\in\mathbb{N}$ tel que $u_n=L$.`], answer: { type: "multi", correct: [0, 1] }, difficulty: 2 },
    { title: r`Borne supérieure d'une suite tendant vers 2`, prompt: r`On considère l'ensemble $E=\left\{1+\frac1n,\ n\in\mathbb{N}^*\right\}$. Que vaut $\sup E$ ?`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 3 },
    { title: r`Étape de la preuve du théorème de convergence monotone`, prompt: r`Soit $(u_n)$ une suite croissante majorée par $M$ et $E=\{u_n,\ n\in\mathbb{N}\}$, de borne supérieure $L$. Pour $\varepsilon>0$, $L-\varepsilon$ n'est pas un majorant de $E$. Cela signifie que :`, type: "qcm", options: [r`$L-\varepsilon$ est un majorant de $E$.`, r`$L-\varepsilon$ appartient à $E$.`, r`Il existe $N\in\mathbb{N}$ tel que $u_N>L-\varepsilon$.`, r`Pour tout $N\in\mathbb{N}$, $u_N\le L-\varepsilon$.`], answer: { type: "qcm", correct: [2] }, difficulty: 3 },
    { title: r`Borne supérieure de quotients (3n plus 2) sur (n plus 1)`, prompt: r`On considère l'ensemble $E=\left\{\frac{3n+2}{n+1},\ n\in\mathbb{N}\right\}$. Que vaut $\sup E$ ?`, type: "numeric", answer: { type: "numeric", value: 3 }, difficulty: 3 },
    { title: r`Propriété de ℝ absente de ℚ`, prompt: r`La suite des approximations décimales par défaut de $\sqrt2$ est croissante et majorée par $2$, mais elle n'a pas de limite dans $\mathbb{Q}$. On dit que $\mathbb{Q}$ n'est pas ... . Compléter par un mot.`, type: "short", answer: { type: "short", accepted: ["complet"] }, difficulty: 3 },
    { title: r`Complétude de ℝ et insuffisance de ℚ`, prompt: r`On pose $u_n=\frac{\lfloor 10^n\sqrt2\rfloor}{10^n}$ pour $n\in\mathbb{N}$. Quelles affirmations sont vraies ?`, type: "multi", options: [r`$\sqrt2\notin\mathbb{Q}$.`, r`$(u_n)$ est croissante et majorée par $2$.`, r`$(u_n)$ converge vers une limite qui appartient à $\mathbb{Q}$.`, r`Toute partie non vide et majorée de $\mathbb{Q}$ possède une borne supérieure dans $\mathbb{Q}$.`], answer: { type: "multi", correct: [0, 1] }, difficulty: 4 },
    { title: r`Somme géométrique de raison un tiers`, prompt: r`Pour $n\in\mathbb{N}$, on pose $u_n=\sum_{k=0}^{n}\left(\frac13\right)^k$. La suite $(u_n)$ est croissante et majorée : elle converge. Que vaut $\lim_{n\to+\infty}u_n$ ?`, type: "numeric", answer: { type: "numeric", value: 1.5 }, difficulty: 4 },
    { title: r`Argument d'existence de la borne supérieure`, prompt: r`Dans la démonstration du théorème de convergence monotone, quelle propriété permet d'affirmer l'existence de $L=\sup E$ pour $E=\{u_n,\ n\in\mathbb{N}\}$ ?`, type: "qcm", options: [r`Le fait que $E$ soit un ensemble fini.`, r`Le fait que $\mathbb{R}$ soit archimédien.`, r`Le fait que toute suite croissante soit convergente.`, r`Le théorème de la borne supérieure, car $E$ est non vide et majoré.`], answer: { type: "qcm", correct: [3] }, difficulty: 4 },
    { title: r`Suite récurrente avec racine carrée`, prompt: r`On pose $u_0=0$ et $u_{n+1}=\sqrt{2+u_n}$ pour tout $n\in\mathbb{N}$. La suite $(u_n)$ est croissante et majorée par $2$. Quelle est sa limite ?`, type: "qcm", options: [r`$1$`, r`$\sqrt2$`, r`$2$`, r`$+\infty$`], answer: { type: "qcm", correct: [2] }, difficulty: 4 },
    { title: r`Point fixe d'une fraction rationnelle`, prompt: r`On pose $u_0=1$ et $u_{n+1}=1+\frac{1}{1+u_n}$ pour tout $n\in\mathbb{N}$. On admet que $(u_n)$ converge vers un réel $L>0$. Que vaut $L^2$ ?`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 5 },
    { title: r`Caractérisation de la borne supérieure`, prompt: r`Soit $E$ une partie non vide et majorée de $\mathbb{R}$, et $M=\sup E$. Quelles affirmations sont vraies ?`, type: "multi", options: [r`Pour tout $x\in E$, $x\le M$.`, r`Pour tout $\varepsilon>0$, il existe $x\in E$ tel que $M-\varepsilon<x\le M$.`, r`$M$ appartient toujours à $E$.`, r`Si $M\in E$, alors $M$ est le maximum de $E$.`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 5 },
    { title: r`Limite atteinte par une suite croissante non stationnaire`, prompt: r`Soit $(u_n)$ une suite croissante et majorée, de limite $L=\sup\{u_n,\ n\in\mathbb{N}\}$. Si $(u_n)$ n'est pas stationnaire, la valeur $L$ est-elle nécessairement atteinte par un terme de la suite ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["non"] }, difficulty: 6 },
    { title: r`Rang d'une suite récurrente homographique`, prompt: r`On pose $u_0=1$ et $u_{n+1}=\frac{u_n}{1+u_n}$ pour tout $n\in\mathbb{N}$. On admet que $u_n=\frac{1}{n+1}$ pour tout $n$. Quel est le plus petit entier $N$ tel que, pour tout $n\ge N$, on ait $u_n\le0{,}01$ ?`, type: "numeric", answer: { type: "numeric", value: 99 }, difficulty: 6 },
  ],
  "tle-suites-limites-p10-s2": [
    { title: r`Définition de suites adjacentes`, prompt: r`Deux suites réelles $(u_n)$ et $(v_n)$ sont dites adjacentes lorsque :`, type: "qcm", options: [r`$(u_n)$ et $(v_n)$ sont croissantes et $v_n-u_n\to0$.`, r`$(u_n)$ est croissante, $(v_n)$ est décroissante et $v_n-u_n\to0$.`, r`$(u_n)$ est croissante, $(v_n)$ est décroissante et $v_n-u_n\to+\infty$.`, r`$(u_n)$ est décroissante, $(v_n)$ est croissante et $v_n-u_n\to0$.`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Limite commune de deux suites adjacentes simples`, prompt: r`Pour $n\ge1$, on pose $u_n=1-\frac1n$ et $v_n=1+\frac1n$. Les suites $(u_n)$ et $(v_n)$ sont adjacentes. Que vaut leur limite commune ?`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 1 },
    { title: r`Unicité du réel encadré par deux suites adjacentes`, prompt: r`Deux suites adjacentes convergent vers une même limite $L$, et $L$ est le seul réel tel que $u_n\le L\le v_n$ pour tout $n$. Autrement dit, $L$ est ... réel vérifiant cet encadrement. Compléter par un mot.`, type: "short", answer: { type: "short", accepted: ["unique"] }, difficulty: 1 },
    { title: r`Propriétés de la limite commune de suites adjacentes`, prompt: r`Soit $(u_n)$ et $(v_n)$ deux suites adjacentes, avec $(u_n)$ croissante et $(v_n)$ décroissante, de limite commune $L$. Quelles affirmations sont vraies ?`, type: "multi", options: [r`Pour tout $n$, $u_n\le L\le v_n$.`, r`$(u_n)$ est majorée par $L$ et $(v_n)$ est minorée par $L$.`, r`$v_n-u_n\to L$.`, r`$L$ est l'unique réel tel que $u_n\le L\le v_n$ pour tout $n$.`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 1 },
    { title: r`Reconnaître deux suites adjacentes`, prompt: r`Pour $n\ge1$, on pose $u_n=2-\frac1n$ et $v_n=2+\frac3n$. Que peut-on affirmer ?`, type: "qcm", options: [r`Les suites $(u_n)$ et $(v_n)$ sont adjacentes et convergent vers $2$.`, r`Les suites $(u_n)$ et $(v_n)$ sont adjacentes et convergent vers $3$.`, r`Les suites ne sont pas adjacentes car $(u_n)$ est décroissante.`, r`Les suites ne sont pas adjacentes car $v_n-u_n$ ne tend pas vers $0$.`], answer: { type: "qcm", correct: [0] }, difficulty: 2 },
    { title: r`Largeur d'encadrement pour la limite de la série des inverses des carrés`, prompt: r`Pour $n\ge1$, on pose $u_n=\sum_{k=1}^{n}\frac{1}{k^2}$ et $v_n=u_n+\frac1n$. Les suites $(u_n)$ et $(v_n)$ sont adjacentes. Quel est le plus petit entier $n$ tel que $v_n-u_n\le0{,}01$ ?`, type: "numeric", answer: { type: "numeric", value: 100 }, difficulty: 2 },
    { title: r`Vocabulaire des suites adjacentes`, prompt: r`Soit $(u_n)$ une suite croissante et $(v_n)$ une suite décroissante telles que $v_n-u_n\to0$. On dit que les suites $(u_n)$ et $(v_n)$ sont ... . Compléter par un mot.`, type: "short", answer: { type: "short", accepted: ["adjacentes"] }, difficulty: 2 },
    { title: r`Conséquences de la définition des suites adjacentes`, prompt: r`Soit $(u_n)$ croissante et $(v_n)$ décroissante telles que $v_n-u_n\to0$. Quelles affirmations sont vraies ?`, type: "multi", options: [r`Les suites $(u_n)$ et $(v_n)$ sont adjacentes.`, r`Les suites $(u_n)$ et $(v_n)$ ont la même limite.`, r`Pour tout $n$, $u_n\le v_n$.`, r`Si $u_0=0$ et $v_0=1$, la limite commune vaut nécessairement $\frac12$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 2 },
    { title: r`Suites adjacentes géométriques de raison un demi`, prompt: r`Pour $n\ge1$, on pose $u_n=\sum_{k=0}^{n}\frac{1}{2^k}$ et $v_n=u_n+\frac{2}{2^n}$. Les suites $(u_n)$ et $(v_n)$ sont adjacentes. Que vaut leur limite commune ?`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 3 },
    { title: r`Pourquoi la suite croissante est-elle majorée`, prompt: r`Dans la démonstration du théorème des suites adjacentes, $(u_n)$ est croissante et $(v_n)$ décroissante, avec $v_n-u_n\to0$. Pourquoi $(u_n)$ est-elle majorée ?`, type: "qcm", options: [r`Parce que $v_n-u_n\to0$.`, r`Parce que $(u_n)$ est décroissante.`, r`Parce que $u_n\le v_{n_0}$ pour tout $n\ge n_0$.`, r`Parce que $v_n\to+\infty$.`], answer: { type: "qcm", correct: [2] }, difficulty: 3 },
    { title: r`Suites adjacentes géométriques de raison un quart`, prompt: r`Pour $n\ge0$, on pose $u_n=\sum_{k=0}^{n}\frac{1}{4^k}$ et $v_n=u_n+\frac{2}{4^n}$. Les suites $(u_n)$ et $(v_n)$ sont adjacentes. Que vaut leur limite commune ?`, type: "numeric", answer: { type: "numeric", value: 1.3333333333333333 }, difficulty: 3 },
    { title: r`Limite commune de deux suites adjacentes classiques`, prompt: r`Pour $n\ge1$, on pose $u_n=\sum_{k=0}^{n}\frac{1}{k!}$ et $v_n=u_n+\frac{1}{n\cdot n!}$. Ces suites sont adjacentes ; leur limite commune porte un nom usuel. Lequel ?`, type: "short", answer: { type: "short", accepted: ["e"] }, difficulty: 3 },
    { title: r`Étude des suites adjacentes de la série des inverses des carrés`, prompt: r`Pour $n\ge1$, on pose $u_n=\sum_{k=1}^{n}\frac{1}{k^2}$ et $v_n=u_n+\frac1n$. Quelles affirmations sont vraies ?`, type: "multi", options: [r`$(u_n)$ est croissante.`, r`$v_{n+1}-v_n=-\frac{1}{n(n+1)^2}$ pour tout $n\ge1$.`, r`Les suites $(u_n)$ et $(v_n)$ sont adjacentes.`, r`$(v_n)$ est croissante.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 4 },
    { title: r`Largeur de l'encadrement pour n égal 4`, prompt: r`Pour $n\ge1$, on pose $u_n=\sum_{k=1}^{n}\frac{1}{k^2}$ et $v_n=u_n+\frac1n$. Les suites $(u_n)$ et $(v_n)$ sont adjacentes de limite commune $\frac{\pi^2}{6}$. Que vaut la largeur $v_4-u_4$ de l'encadrement ?`, type: "numeric", answer: { type: "numeric", value: 0.25 }, difficulty: 4 },
    { title: r`Suites adjacentes associées à la série des inverses des carrés`, prompt: r`Pour $n\ge1$, on pose $u_n=\sum_{k=1}^{n}\frac{1}{k^2}$ et $v_n=u_n+\frac1n$. Laquelle des affirmations suivantes est vraie ?`, type: "qcm", options: [r`$(u_n)$ est décroissante et $(v_n)$ est croissante.`, r`$(u_n)$ est croissante, $(v_n)$ est décroissante et $v_n-u_n\to0$ : les suites sont adjacentes.`, r`$(u_n)$ et $(v_n)$ ont des limites différentes car $v_n-u_n=\frac1n$.`, r`$(u_n)$ n'est pas majorée.`], answer: { type: "qcm", correct: [1] }, difficulty: 4 },
    { title: r`Suites adjacentes définies par des moyennes pondérées`, prompt: r`On pose $u_0=0$, $v_0=1$, puis $u_{n+1}=\frac{2u_n+v_n}{3}$ et $v_{n+1}=\frac{u_n+2v_n}{3}$ pour tout $n\ge0$. Les suites $(u_n)$ et $(v_n)$ sont adjacentes. Que vaut leur limite commune ?`, type: "numeric", answer: { type: "numeric", value: 0.5 }, difficulty: 4 },
    { title: r`Argument de l'inégalité entre suites adjacentes`, prompt: r`Dans la démonstration du théorème des suites adjacentes, on raisonne par l'absurde : si $u_N>v_N$ pour un certain $N\ge n_0$, alors, pour tout $p\ge N$ :`, type: "qcm", options: [r`$v_p-u_p\ge v_N-u_N>0$, donc $v_p-u_p$ tend vers $+\infty$.`, r`On ne peut rien dire de $v_p-u_p$ pour $p>N$.`, r`$u_p\le v_p$ pour tout $p\ge N$, ce qui contredit l'hypothèse.`, r`$v_p-u_p\le v_N-u_N<0$, ce qui empêche $v_p-u_p$ de tendre vers $0$.`], answer: { type: "qcm", correct: [3] }, difficulty: 5 },
    { title: r`Propriétés des suites adjacentes de la série des carrés`, prompt: r`Pour $n\ge1$, on pose $u_n=\sum_{k=1}^{n}\frac{1}{k^2}$ et $v_n=u_n+\frac1n$, de limite commune $L=\frac{\pi^2}{6}$. Quelles affirmations sont vraies ?`, type: "multi", options: [r`Pour tout $n\ge1$, $u_n\le v_n$.`, r`$u_1=1$ et $v_1=2$.`, r`$1{,}5<L<2$.`, r`$(v_n)$ est croissante.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 5 },
    { title: r`Partie entière de la limite commune de deux suites adjacentes`, prompt: r`Pour $n\ge1$, on pose $u_n=\sum_{k=0}^{n}\frac{1}{k!}$ et $v_n=u_n+\frac{1}{n\cdot n!}$. Ces suites sont adjacentes et leur limite commune est notée $e$. Quelle est la partie entière de $e$ ?`, type: "short", answer: { type: "short", accepted: ["2"] }, difficulty: 6 },
    { title: r`Rang pour une précision de dix puissance moins quatre`, prompt: r`Pour $n\ge1$, on pose $u_n=\sum_{k=0}^{n}\frac{1}{k!}$ et $v_n=u_n+\frac{1}{n\cdot n!}$. Les suites $(u_n)$ et $(v_n)$ sont adjacentes. Quel est le plus petit entier $n$ tel que $v_n-u_n\le10^{-4}$ ?`, type: "numeric", answer: { type: "numeric", value: 7 }, difficulty: 6 },
  ],
  "tle-suites-limites-p10-s3": [
    { title: r`Énoncé du critère de Cauchy`, prompt: r`Le critère de Cauchy affirme qu'une suite réelle $(u_n)$ converge si et seulement si :`, type: "qcm", options: [r`Pour tout $\varepsilon>0$, il existe un réel $L$ tel que $\lvert u_n-L\rvert<\varepsilon$.`, r`Pour tout $\varepsilon>0$, il existe $N\in\mathbb{N}$ tel que, pour tous $p,q\ge N$, $\lvert u_p-u_q\rvert<\varepsilon$.`, r`Il existe $\varepsilon>0$ et $N\in\mathbb{N}$ tels que, pour tous $p,q\ge N$, $\lvert u_p-u_q\rvert<\varepsilon$.`, r`Pour tout $\varepsilon>0$ et pour tous $p,q\in\mathbb{N}$, $\lvert u_p-u_q\rvert<\varepsilon$.`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Une suite de Cauchy est convergente`, prompt: r`Toute suite réelle $(u_n)$ qui vérifie le critère de Cauchy est ... dans $\mathbb{R}$. Compléter par un mot.`, type: "short", answer: { type: "short", accepted: ["convergente"] }, difficulty: 1 },
    { title: r`Écart entre deux termes de la suite inverse`, prompt: r`Soit $(u_n)$ la suite définie par $u_n=\frac1n$ pour $n\ge1$. Que vaut $\lvert u_5-u_2\rvert$ ?`, type: "numeric", answer: { type: "numeric", value: 0.3 }, difficulty: 1 },
    { title: r`Suites de Cauchy parmi quatre exemples`, prompt: r`Parmi les suites suivantes, lesquelles vérifient le critère de Cauchy ?`, type: "multi", options: [r`$u_n=\frac1n$ pour $n\ge1$.`, r`$u_n=(-1)^n$ pour $n\ge0$.`, r`$u_n=\frac{n+1}{n}$ pour $n\ge1$.`, r`$u_n=n$ pour $n\ge0$.`], answer: { type: "multi", correct: [0, 2] }, difficulty: 1 },
    { title: r`Conséquence du critère de Cauchy`, prompt: r`Toute suite réelle de Cauchy est :`, type: "qcm", options: [r`divergente.`, r`croissante.`, r`bornée.`, r`stationnaire.`], answer: { type: "qcm", correct: [2] }, difficulty: 2 },
    { title: r`Rang pour un écart inférieur à un centième`, prompt: r`Soit $(u_n)$ la suite définie par $u_n=\frac1n$ pour $n\ge1$. Quel est le plus petit entier $N$ tel que, pour tous $p,q\ge N$, on ait $\lvert u_p-u_q\rvert<0{,}01$ ?`, type: "numeric", answer: { type: "numeric", value: 100 }, difficulty: 2 },
    { title: r`Écart entre termes de parités différentes`, prompt: r`Soit $(u_n)$ la suite définie par $u_n=(-1)^n$. Si $p$ est pair et $q$ est impair, que vaut $\lvert u_p-u_q\rvert$ ?`, type: "short", answer: { type: "short", accepted: ["2"] }, difficulty: 2 },
    { title: r`Implications autour du critère de Cauchy`, prompt: r`Soit $(u_n)$ une suite réelle. Quelles affirmations sont vraies ?`, type: "multi", options: [r`Si $(u_n)$ converge, alors $(u_n)$ est de Cauchy.`, r`Si $(u_n)$ est de Cauchy, alors $(u_n)$ converge.`, r`Si $(u_n)$ est bornée, alors $(u_n)$ est de Cauchy.`, r`Si $(u_n)$ est de Cauchy, alors $(u_n)$ est bornée.`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 2 },
    { title: r`Écart de deux sommes géométriques consécutives`, prompt: r`Pour $n\ge0$, on pose $u_n=\sum_{k=0}^{n}\frac{1}{2^k}$. Que vaut $\lvert u_4-u_3\rvert$ ?`, type: "numeric", answer: { type: "numeric", value: 0.0625 }, difficulty: 3 },
    { title: r`Négation du critère de Cauchy`, prompt: r`La négation du critère de Cauchy s'écrit :`, type: "qcm", options: [r`$\forall\varepsilon>0,\ \exists N\in\mathbb{N},\ \forall p,q\ge N,\ \lvert u_p-u_q\rvert\ge\varepsilon$.`, r`$\exists\varepsilon>0,\ \exists N\in\mathbb{N},\ \forall p,q\ge N,\ \lvert u_p-u_q\rvert\ge\varepsilon$.`, r`$\exists\varepsilon>0,\ \forall N\in\mathbb{N},\ \exists p,q\ge N,\ \lvert u_p-u_q\rvert\ge\varepsilon$.`, r`$\exists\varepsilon>0,\ \forall N\in\mathbb{N},\ \forall p,q\ge N,\ \lvert u_p-u_q\rvert\ge\varepsilon$.`], answer: { type: "qcm", correct: [2] }, difficulty: 3 },
    { title: r`Limite d'une suite récurrente homographique`, prompt: r`On pose $u_0=0$ et $u_{n+1}=\frac{1}{2-u_n}$ pour tout $n\in\mathbb{N}$. On admet que $(u_n)$ converge vers un réel $L$. Que vaut $L$ ?`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 3 },
    { title: r`Nom de la propriété de complétude`, prompt: r`Le fait que toute suite réelle vérifiant le critère de Cauchy soit convergente est une autre formulation de la ... de $\mathbb{R}$. Compléter par un mot.`, type: "short", answer: { type: "short", accepted: ["complétude"] }, difficulty: 3 },
    { title: r`Étude de la suite harmonique`, prompt: r`Pour $n\ge1$, on pose $H_n=\sum_{k=1}^{n}\frac{1}{k}$. Quelles affirmations sont vraies ?`, type: "multi", options: [r`Pour tout $n\ge1$, $H_{2n}-H_n\ge\frac12$.`, r`$(H_n)$ est croissante.`, r`$(H_n)$ n'est pas de Cauchy.`, r`$(H_n)$ converge.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 4 },
    { title: r`Majoration de la queue d'une série géométrique`, prompt: r`Pour $p>q\ge0$, on pose $u_n=\sum_{k=0}^{n}\frac{1}{3^k}$ et l'on a $\lvert u_p-u_q\rvert\le\frac{1}{2\cdot3^q}$. Quel est le plus petit entier $N$ tel que $\frac{1}{2\cdot3^N}<10^{-4}$ ?`, type: "numeric", answer: { type: "numeric", value: 8 }, difficulty: 4 },
    { title: r`Critère de Cauchy pour la série des inverses des carrés`, prompt: r`Soit $(u_n)$ la suite définie par $u_n=\sum_{k=1}^{n}\frac{1}{k^2}$. Quelle affirmation permet de prouver directement que $(u_n)$ est de Cauchy ?`, type: "qcm", options: [r`Pour $p>q\ge1$, $\lvert u_p-u_q\rvert\le\frac1q$ et $\frac1q\to0$.`, r`Pour $p>q\ge1$, $\lvert u_p-u_q\rvert\ge\frac1q$.`, r`La suite $(u_n)$ est divergente.`, r`Pour tous $p,q\ge1$, $\lvert u_p-u_q\rvert=1$.`], answer: { type: "qcm", correct: [0] }, difficulty: 4 },
    { title: r`Point fixe d'une suite récurrente homographique`, prompt: r`On pose $u_0=1$ et $u_{n+1}=\frac{1}{1+u_n}$ pour tout $n\in\mathbb{N}$. On admet que $(u_n)$ converge vers un réel $L>0$. Que vaut $L^2+L$ ?`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 4 },
    { title: r`Écarts tendant vers zéro sans critère de Cauchy`, prompt: r`Soit $(u_n)$ une suite réelle telle que $\lvert u_{n+1}-u_n\rvert\to0$. Que peut-on affirmer en général ?`, type: "qcm", options: [r`La suite $(u_n)$ est de Cauchy.`, r`La suite $(u_n)$ converge.`, r`La suite $(u_n)$ est bornée.`, r`Aucune des affirmations précédentes n'est vraie en général.`], answer: { type: "qcm", correct: [3] }, difficulty: 5 },
    { title: r`Critère de Cauchy avec écarts majorés par une suite géométrique`, prompt: r`Soit $(u_n)$ une suite réelle telle que, pour tout $n\ge0$, $\lvert u_{n+1}-u_n\rvert\le\frac{1}{2^n}$. Quelles affirmations sont vraies ?`, type: "multi", options: [r`Pour $p>q\ge1$, $\lvert u_p-u_q\rvert\le\frac{1}{2^{q-1}}$.`, r`$(u_n)$ vérifie le critère de Cauchy.`, r`$(u_n)$ converge.`, r`$(u_n)$ est croissante.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 5 },
    { title: r`Écarts tendant vers zéro et critère de Cauchy`, prompt: r`Soit $(u_n)$ une suite réelle telle que $\lvert u_{n+1}-u_n\rvert\to0$. Une telle suite est-elle nécessairement de Cauchy ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["non"] }, difficulty: 6 },
    { title: r`Rang pour une précision de dix puissance moins six`, prompt: r`Pour $p>q\ge0$, on pose $u_n=\sum_{k=0}^{n}\frac{1}{k!}$ et l'on admet que $\lvert u_p-u_q\rvert\le\frac{2}{(q+1)!}$. Quel est le plus petit entier $N$ tel que $\frac{2}{(N+1)!}<10^{-6}$ ?`, type: "numeric", answer: { type: "numeric", value: 9 }, difficulty: 6 },
  ],
  "tle-suites-limites-p10-s4": [
    { title: r`Définition d'une fonction contractante`, prompt: r`Une fonction $f:I\to I$ est dite contractante sur l'intervalle $I$ lorsque :`, type: "qcm", options: [r`Pour tout $x,y\in I$, $\lvert f(x)-f(y)\rvert\le\lvert x-y\rvert$.`, r`Il existe $k\in[0\,;\,1[$ tel que, pour tous $x,y\in I$, $\lvert f(x)-f(y)\rvert\le k\lvert x-y\rvert$.`, r`Il existe $k\in[0\,;\,1[$ tel que, pour tous $x,y\in I$, $\lvert f(x)-f(y)\rvert\ge k\lvert x-y\rvert$.`, r`Pour tous $x,y\in I$, $f(x)=f(y)$.`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Point fixe d'une fonction affine contractante`, prompt: r`Soit $f(x)=\frac{x+3}{4}$ sur $I=[0\,;\,1]$. Cette fonction est contractante et vérifie $f(I)\subset I$. Quel est son point fixe dans $I$ ?`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 1 },
    { title: r`Existence et unicité du point fixe`, prompt: r`Soit $f$ une fonction contractante d'un intervalle fermé $I$ dans lui-même. Le théorème du point fixe contractant affirme que $f$ possède dans $I$ un ... unique. Compléter par deux mots.`, type: "short", answer: { type: "short", accepted: ["point fixe"] }, difficulty: 1 },
    { title: r`Propriétés d'une suite récurrente contractante`, prompt: r`Soit $f:I\to I$ une fonction contractante de constante $k\in[0\,;\,1[$, et $(u_n)$ la suite définie par $u_0\in I$ et $u_{n+1}=f(u_n)$. Soit $L$ le point fixe de $f$ dans $I$. Quelles affirmations sont vraies ?`, type: "multi", options: [r`Pour tous $x,y\in I$, $\lvert f(x)-f(y)\rvert\le k\lvert x-y\rvert$.`, r`Pour tout $n\in\mathbb{N}$, $u_n\in I$.`, r`$L$ est l'unique point fixe de $f$ dans $I$.`, r`La suite $(u_n)$ peut ne pas converger.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 1 },
    { title: r`Plus petite constante de contractante d'une fonction affine`, prompt: r`Soit $f(x)=\frac{x+3}{4}$ sur $I=[0\,;\,1]$. Quelle est la plus petite constante $k$ telle que $\lvert f(x)-f(y)\rvert\le k\lvert x-y\rvert$ pour tous $x,y\in I$ ?`, type: "qcm", options: [r`$\frac14$`, r`$\frac34$`, r`$4$`, r`$1$, car toute fonction affine est contractante.`], answer: { type: "qcm", correct: [0] }, difficulty: 2 },
    { title: r`Point fixe d'une fonction affine sur un segment`, prompt: r`Soit $f(x)=\frac{x}{2}+1$ sur $I=[0\,;\,3]$. On vérifie que $f(I)\subset I$ et que $f$ est contractante de constante $\frac12$. Quel est le point fixe de $f$ dans $I$ ?`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 2 },
    { title: r`Limite de la puissance n de la constante de contraction`, prompt: r`Dans l'estimation d'erreur du théorème du point fixe contractant, le facteur $k^n$ apparaît avec $0\le k<1$. Que vaut $\lim_{n\to+\infty}k^n$ ?`, type: "short", answer: { type: "short", accepted: ["0"] }, difficulty: 2 },
    { title: r`Vérifications pour une fonction affine contractante`, prompt: r`Soit $f(x)=\frac{x}{2}+1$ sur $I=[0\,;\,3]$, et $(u_n)$ la suite définie par $u_0=0$ et $u_{n+1}=f(u_n)$. Quelles affirmations sont vraies ?`, type: "multi", options: [r`$f$ est contractante de constante $\frac12$ sur $[0\,;\,3]$.`, r`$f([0\,;\,3])\subset[0\,;\,3]$.`, r`Le point fixe de $f$ dans $I$ est $L=2$.`, r`La suite $(u_n)$ converge vers $0$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 2 },
    { title: r`Calcul des premiers termes d'une suite contractante`, prompt: r`On pose $u_0=0$ et $u_{n+1}=\frac{u_n+3}{4}$ pour tout $n\in\mathbb{N}$. Que vaut $u_2$ ?`, type: "numeric", answer: { type: "numeric", value: 0.9375 }, difficulty: 3 },
    { title: r`Majoration des écarts successifs dans la démonstration`, prompt: r`Dans la démonstration du théorème du point fixe contractant, on pose $u_{n+1}=f(u_n)$ avec $u_0\in I$. Quelle inégalité obtient-on pour tout $n\ge1$ ?`, type: "qcm", options: [r`$\lvert u_{n+1}-u_n\rvert\le k\lvert u_1-u_0\rvert$ pour tout $n\ge1$.`, r`$\lvert u_{n+1}-u_n\rvert\ge k^n\lvert u_1-u_0\rvert$.`, r`$\lvert u_{n+1}-u_n\rvert\le k^n\lvert u_1-u_0\rvert$.`, r`$\lvert u_{n+1}-u_n\rvert\le nk\lvert u_1-u_0\rvert$.`], answer: { type: "qcm", correct: [2] }, difficulty: 3 },
    { title: r`Rang pour une précision de dix puissance moins trois`, prompt: r`On pose $u_0=0$ et $u_{n+1}=\frac{u_n+3}{4}$. Le théorème du point fixe contractant donne $\lvert u_n-1\rvert\le4^{-n}$ pour tout $n\ge0$. Quel est le plus petit entier $n$ tel que $4^{-n}\le10^{-3}$ ?`, type: "numeric", answer: { type: "numeric", value: 5 }, difficulty: 3 },
    { title: r`Signe de l'erreur pour une suite contractante`, prompt: r`On pose $u_0=0$ et $u_{n+1}=\frac{u_n+3}{4}$. On vérifie que $u_n-1=-4^{-n}$ pour tout $n\ge0$. Le réel $u_n-1$ est-il positif ou négatif ? Répondre par positif ou négatif.`, type: "short", answer: { type: "short", accepted: ["négatif"] }, difficulty: 3 },
    { title: r`Vérifications complètes pour la fonction affine (x plus 3) sur 4`, prompt: r`On pose $u_0=0$ et $u_{n+1}=\frac{u_n+3}{4}$, avec $f(x)=\frac{x+3}{4}$ sur $I=[0\,;\,1]$. Quelles affirmations sont vraies ?`, type: "multi", options: [r`$f$ est contractante de constante $k=\frac14$ sur $[0\,;\,1]$.`, r`$f([0\,;\,1])\subset[0\,;\,1]$.`, r`$\lvert u_n-1\rvert\le4^{-n}$ pour tout $n\ge0$.`, r`$u_n-1$ est positif pour tout $n\in\mathbb{N}$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 4 },
    { title: r`Rang pour une précision de dix puissance moins trois avec un cinquième`, prompt: r`On pose $u_0=0$ et $u_{n+1}=\frac{2u_n+3}{5}$. On admet que $\lvert u_n-1\rvert\le\left(\frac25\right)^n$ pour tout $n\ge0$. Quel est le plus petit entier $n$ tel que $\left(\frac25\right)^n\le10^{-3}$ ?`, type: "numeric", answer: { type: "numeric", value: 8 }, difficulty: 4 },
    { title: r`Estimation d'erreur du théorème du point fixe contractant`, prompt: r`Soit $f:I\to I$ contractante de constante $k\in[0\,;\,1[$, $(u_n)$ la suite définie par $u_0\in I$ et $u_{n+1}=f(u_n)$, et $L$ l'unique point fixe de $f$ dans $I$. Quelle estimation d'erreur donne le théorème ?`, type: "qcm", options: [r`$\lvert u_n-L\rvert\le k^n\lvert u_1-u_0\rvert$.`, r`$\lvert u_n-L\rvert\le\frac{k^n}{1-k}\lvert u_1-u_0\rvert$.`, r`$\lvert u_n-L\rvert\le\frac{1-k}{k^n}\lvert u_1-u_0\rvert$.`, r`$\lvert u_n-L\rvert\le\frac{k}{1-k}\lvert u_1-u_0\rvert$.`], answer: { type: "qcm", correct: [1] }, difficulty: 4 },
    { title: r`Rang pour une précision de dix puissance moins quatre avec deux tiers`, prompt: r`On pose $u_0=0$ et $u_{n+1}=\frac{2u_n+1}{3}$. On admet que $\lvert u_n-1\rvert\le\left(\frac23\right)^n$ pour tout $n\ge0$. Quel est le plus petit entier $n$ tel que $\left(\frac23\right)^n\le10^{-4}$ ?`, type: "numeric", answer: { type: "numeric", value: 23 }, difficulty: 4 },
    { title: r`Énoncé global du théorème du point fixe contractant`, prompt: r`Laquelle des affirmations suivantes est vraie pour toute fonction $f:I\to I$ contractante de constante $k\in[0\,;\,1[$ sur un intervalle fermé $I$ ?`, type: "qcm", options: [r`$f$ n'admet aucun point fixe dans $I$.`, r`$f$ admet exactement deux points fixes dans $I$.`, r`La suite $(u_n)$ définie par $u_{n+1}=f(u_n)$ diverge toujours.`, r`$f$ admet un unique point fixe dans $I$, et toute suite $(u_n)$ avec $u_0\in I$ et $u_{n+1}=f(u_n)$ converge vers ce point fixe.`], answer: { type: "qcm", correct: [3] }, difficulty: 5 },
    { title: r`Étapes de la démonstration par le critère de Cauchy`, prompt: r`Soit $f:I\to I$ contractante de constante $k\in[0\,;\,1[$, $(u_n)$ la suite définie par $u_0\in I$ et $u_{n+1}=f(u_n)$, et $L$ son point fixe. Quelles affirmations sont vraies ?`, type: "multi", options: [r`Pour tous $p>n\ge0$, $\lvert u_p-u_n\rvert\le\frac{k^n}{1-k}\lvert u_1-u_0\rvert$.`, r`En faisant tendre $p$ vers $+\infty$ dans l'inégalité précédente, on obtient $\lvert L-u_n\rvert\le\frac{k^n}{1-k}\lvert u_1-u_0\rvert$.`, r`Pour tout $n\ge1$, $\lvert u_{n+1}-u_n\rvert\le k^n\lvert u_1-u_0\rvert$.`, r`La suite $(u_n)$ est croissante.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 5 },
    { title: r`La fonction carré est-elle contractante sur zéro un`, prompt: r`La fonction $f(x)=x^2$ est-elle contractante sur l'intervalle $[0\,;\,1]$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["non"] }, difficulty: 6 },
    { title: r`Constante de contractante obtenue par la dérivée`, prompt: r`Soit $f(x)=\frac{x^2+2}{3}$ sur $I=[0\,;\,1]$. On majore $\lvert f'(x)\rvert$ sur $[0\,;\,1]$ pour montrer que $f$ est contractante. Quelle constante $k$ obtient-on ?`, type: "numeric", answer: { type: "numeric", value: 0.6666666666666666 }, difficulty: 6 },
  ],
  "tle-suites-limites-p10-s5": [
    { title: r`Définition de la convergence géométrique`, prompt: r`On dit qu'une suite $(u_n)$ converge géométriquement vers $L$ lorsque :`, type: "qcm", options: [r`Il existe $C>0$ et $k>1$ tels que $\lvert u_n-L\rvert\le Ck^n$ pour tout $n$.`, r`Il existe $C>0$ et $k\in]0\,;\,1[$ tels que $\lvert u_n-L\rvert\le Ck^n$ pour tout $n$.`, r`Il existe $C>0$ et $k\in]0\,;\,1[$ tels que $\lvert u_n-L\rvert\ge Ck^n$ pour tout $n$.`, r`Pour tout $n$, $\lvert u_n-L\rvert\le\frac{C}{n}$ avec $C>0$.`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Rang pour une erreur inférieure à un centième avec deux`, prompt: r`Soit $(u_n)$ la suite définie par $u_n=2^{-n}$ pour $n\ge0$. Quel est le plus petit entier $n$ tel que $u_n\le10^{-2}$ ?`, type: "numeric", answer: { type: "numeric", value: 7 }, difficulty: 1 },
    { title: r`Type de convergence pour une erreur majorée par C k puissance n`, prompt: r`Une suite $(u_n)$ de limite $L$ vérifie $\lvert u_n-L\rvert\le Ck^n$ pour tout $n$, avec $C>0$ et $0<k<1$. Sa convergence est dite ... (géométrique ou lente) ? Compléter par un mot.`, type: "short", answer: { type: "short", accepted: ["géométrique"] }, difficulty: 1 },
    { title: r`Reconnaître une convergence géométrique vers zéro`, prompt: r`Parmi les suites suivantes, lesquelles convergent vers $0$ avec une convergence géométrique ?`, type: "multi", options: [r`$u_n=\frac{1}{2^n}$ pour $n\ge0$.`, r`$u_n=\frac1n$ pour $n\ge1$.`, r`$u_n=3^{-n}$ pour $n\ge0$.`, r`$u_n=\frac{1}{\sqrt n}$ pour $n\ge1$.`], answer: { type: "multi", correct: [0, 2] }, difficulty: 1 },
    { title: r`Vitesse de convergence de la suite 1 moins 1 sur n`, prompt: r`La suite définie par $u_n=1-\frac1n$ pour $n\ge1$ converge vers $1$. Quelle est la vitesse de cette convergence ?`, type: "qcm", options: [r`Géométrique (ou linéaire).`, r`Lente, comme celle de la suite $u_n=\frac1n$.`, r`Quadratique, comme celle de la suite de Héron.`, r`La suite $(u_n)$ diverge vers $+\infty$.`], answer: { type: "qcm", correct: [1] }, difficulty: 2 },
    { title: r`Rang pour une erreur inférieure à dix puissance moins quatre`, prompt: r`Soit $(u_n)$ la suite définie par $u_n=\frac1n$ pour $n\ge1$. Quel est le plus petit entier $n$ tel que $u_n\le10^{-4}$ ?`, type: "numeric", answer: { type: "numeric", value: 10000 }, difficulty: 2 },
    { title: r`Décimales gagnées par la suite inverse`, prompt: r`Pour la suite $u_n=1-\frac1n$ ($n\ge1$), l'erreur est $\lvert u_n-1\rvert=\frac1n$. Combien de décimales exactes gagne-t-on en passant de $n=10^3$ à $n=10^6$ ?`, type: "short", answer: { type: "short", accepted: ["3"] }, difficulty: 2 },
    { title: r`Propriétés de la suite de Héron`, prompt: r`On pose $u_0=2$ et $u_{n+1}=\frac12\left(u_n+\frac{2}{u_n}\right)$ pour tout $n\in\mathbb{N}$, et $e_n=u_n-\sqrt2$. Quelles affirmations sont vraies ?`, type: "multi", options: [r`Pour tout $n$, $u_n\ge\sqrt2$.`, r`Pour tout $n$, $e_{n+1}=\frac{e_n^2}{2u_n}$.`, r`Pour tout $n$, $e_{n+1}\le\frac{e_n^2}{2\sqrt2}$.`, r`La convergence est géométrique de raison $\frac12$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 2 },
    { title: r`Premier terme de la suite de Héron`, prompt: r`On pose $u_0=2$ et $u_{n+1}=\frac12\left(u_n+\frac{2}{u_n}\right)$. Que vaut $u_1$ ?`, type: "numeric", answer: { type: "numeric", value: 1.5 }, difficulty: 3 },
    { title: r`Facteur sur le nombre d'itérations pour la suite inverse`, prompt: r`Pour la suite $u_n=\frac1n$, on veut passer d'une erreur inférieure ou égale à $10^{-3}$ à une erreur inférieure ou égale à $10^{-6}$. Par quel facteur le nombre d'itérations faut-il à peu près être multiplié ?`, type: "qcm", options: [r`Ajouter $3$ itérations.`, r`Multiplier le nombre d'itérations par environ $10$.`, r`Multiplier le nombre d'itérations par environ $1000$.`, r`Multiplier le nombre d'itérations par environ $2$.`], answer: { type: "qcm", correct: [2] }, difficulty: 3 },
    { title: r`Rang pour une erreur de dix puissance moins six avec un quart`, prompt: r`Soit $(u_n)$ la suite définie par $u_n=1-4^{-n}$ pour $n\ge0$. Quel est le plus petit entier $n$ tel que $\lvert u_n-1\rvert\le10^{-6}$ ?`, type: "numeric", answer: { type: "numeric", value: 10 }, difficulty: 3 },
    { title: r`Progression du nombre de décimales exactes`, prompt: r`Pour la suite de Héron, si $e_n\le10^{-2}$, alors $e_{n+1}<4\cdot10^{-5}$. Compléter : le nombre de décimales exactes ... approximativement à chaque itération.`, type: "short", answer: { type: "short", accepted: ["double"] }, difficulty: 3 },
    { title: r`Comparaison de la vitesse de trois suites`, prompt: r`On considère les suites $a_n=\frac1n$, $b_n=2^{-n}$ et $c_n=4^{-n}$. Quelles affirmations sont vraies ?`, type: "multi", options: [r`$b_n$ converge plus vite que $a_n$ au sens où $\frac{b_n}{a_n}\to0$.`, r`$c_n$ converge plus vite que $b_n$ car $\frac{c_n}{b_n}\to0$.`, r`$(a_n)$ a une convergence lente.`, r`Les trois suites ont la même vitesse de convergence.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 4 },
    { title: r`Rang pour une erreur de dix puissance moins quatre avec un tiers`, prompt: r`Soit $(u_n)$ la suite définie par $u_n=1-\left(\frac13\right)^n$ pour $n\ge0$. Quel est le plus petit entier $n$ tel que $\lvert u_n-1\rvert\le10^{-4}$ ?`, type: "numeric", answer: { type: "numeric", value: 9 }, difficulty: 4 },
    { title: r`Comparaison des erreurs géométrique et lente`, prompt: r`On pose $u_n=1-4^{-n}$ et $v_n=1-\frac1n$ pour $n\ge1$. Pour obtenir une erreur inférieure ou égale à $10^{-6}$, quel nombre d'itérations faut-il environ ?`, type: "qcm", options: [r`$n=10$ pour $(u_n)$ et $n=10^6$ pour $(v_n)$.`, r`$n=10^6$ pour $(u_n)$ et $n=10$ pour $(v_n)$.`, r`$n=6$ pour les deux suites.`, r`$n=10$ pour les deux suites.`], answer: { type: "qcm", correct: [0] }, difficulty: 4 },
    { title: r`Deuxième itération quadratique de l'erreur`, prompt: r`Pour la suite de Héron, on sait que $e_{n+1}\le\frac{e_n^2}{2\sqrt2}$. Si $e_n\le10^{-2}$, alors $e_{n+1}<4\cdot10^{-5}$. Quel est le plus petit entier $k$ tel que l'on puisse affirmer $e_{n+2}<k\cdot10^{-10}$ ?`, type: "numeric", answer: { type: "numeric", value: 6 }, difficulty: 4 },
    { title: r`Interprétation de la convergence quadratique`, prompt: r`Lorsqu'une suite converge quadratiquement, comment évolue le nombre de décimales exactes à chaque itération ?`, type: "qcm", options: [r`Il augmente linéairement avec $n$.`, r`L'erreur est divisée par $2$ à chaque itération.`, r`L'erreur est multipliée par $2$ à chaque itération.`, r`Le nombre de décimales exactes double approximativement à chaque itération.`], answer: { type: "qcm", correct: [3] }, difficulty: 5 },
    { title: r`Convergence quadratique avec erreur initiale un demi`, prompt: r`Soit $(u_n)$ une suite convergente de limite $L$ telle que $e_n=\lvert u_n-L\rvert$ vérifie $e_{n+1}\le e_n^2$ pour tout $n$, avec $e_0=\frac12$. Quelles affirmations sont vraies ?`, type: "multi", options: [r`$e_1\le\frac14$.`, r`Pour tout $n$, $e_n\le\left(\frac12\right)^{2^n}$.`, r`Pour tout $n\ge5$, $e_n\le10^{-6}$.`, r`La convergence est lente.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 5 },
    { title: r`Type de convergence de la suite de Héron`, prompt: r`Pour la suite de Héron, l'erreur vérifie $e_{n+1}\le\frac{e_n^2}{2\sqrt2}$. Sa convergence est dite ... (géométrique ou quadratique) ? Répondre par géométrique ou quadratique.`, type: "short", answer: { type: "short", accepted: ["quadratique"] }, difficulty: 6 },
    { title: r`Rapport des nombres d'itérations entre convergence lente et géométrique`, prompt: r`On pose $u_n=\frac1n$ et $v_n=2^{-n}$ pour $n\ge1$. Pour obtenir une erreur inférieure ou égale à $10^{-6}$, combien de fois moins d'itérations faut-il pour $(v_n)$ que pour $(u_n)$ ?`, type: "numeric", answer: { type: "numeric", value: 50000 }, difficulty: 6 },
  ],
  "tle-suites-limites-p10-s6": [
    { title: r`Énoncé du théorème de Cesàro`, prompt: r`Si une suite $(u_n)$ converge vers un réel $L$, alors la suite $v_n=\frac{u_1+u_2+\cdots+u_n}{n}$ :`, type: "qcm", options: [r`diverge forcément.`, r`converge vers $L$.`, r`converge vers $0$.`, r`converge vers une limite qui dépend de $u_1$.`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Applique Cesàro à $u_n=2+\frac1n$`, prompt: r`Soit $u_n=2+\frac1n$ pour $n\ge1$ et $v_n=\frac{u_1+\cdots+u_n}{n}$. Combien vaut $\lim_{n\to+\infty}v_n$ ?`, type: "qcm", options: [r`$0$`, r`$1$`, r`$2$`, r`$+\infty$`], answer: { type: "qcm", correct: [2] }, difficulty: 1 },
    { title: r`Suite constante`, prompt: r`Si $u_n=3$ pour tout $n\ge1$, combien vaut la limite de $v_n=\frac{u_1+u_2+\cdots+u_n}{n}$ ?`, type: "numeric", answer: { type: "numeric", value: 3 }, difficulty: 1 },
    { title: r`Théorème de Cesàro`, prompt: r`Vrai ou faux : si $u_n\to L$, alors $\frac{u_1+u_2+\cdots+u_n}{n}\to L$. Répondre vrai ou faux.`, type: "short", answer: { type: "short", accepted: ["vrai"] }, difficulty: 1 },
    { title: r`Limite des moyennes pour $u_n\to-4$`, prompt: r`Si $u_n\to-4$, alors $v_n=\frac{u_1+u_2+\cdots+u_n}{n}$ tend vers :`, type: "qcm", options: [r`$-4$`, r`$0$`, r`$4$`, r`$-\infty$`], answer: { type: "qcm", correct: [0] }, difficulty: 2 },
    { title: r`Moyennes de Cesàro de $u_n=\frac1n$`, prompt: r`Pour $u_n=\frac1n$ ($n\ge1$) et $v_n=\frac{u_1+\cdots+u_n}{n}$, la suite $(v_n)$ converge vers :`, type: "qcm", options: [r`$1$`, r`$+\infty$`, r`$-1$`, r`$0$`], answer: { type: "qcm", correct: [3] }, difficulty: 2 },
    { title: r`Moyennes de $u_n=2+\frac{(-1)^n}{n}$`, prompt: r`Soit $u_n=2+\frac{(-1)^n}{n}$ pour $n\ge1$ et $v_n=\frac{u_1+\cdots+u_n}{n}$. Combien vaut $\lim_{n\to+\infty}v_n$ ?`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 2 },
    { title: r`Moyennes de $u_n=\left(\frac13\right)^n$`, prompt: r`Soit $u_n=\left(\frac13\right)^n$ pour $n\ge1$ et $v_n=\frac{u_1+\cdots+u_n}{n}$. Combien vaut $\lim_{n\to+\infty}v_n$ ?`, type: "numeric", answer: { type: "numeric", value: 0 }, difficulty: 2 },
    { title: r`Limite infinie et moyennes`, prompt: r`Si $u_n\to+\infty$, alors $v_n=\frac{u_1+u_2+\cdots+u_n}{n}$ :`, type: "qcm", options: [r`tend vers $0$.`, r`tend vers $-\infty$.`, r`tend vers $+\infty$.`, r`n'a pas de limite.`], answer: { type: "qcm", correct: [2] }, difficulty: 3 },
    { title: r`Propriétés des moyennes de Cesàro`, prompt: r`Parmi les affirmations suivantes, lesquelles sont vraies ? (Plusieurs réponses possibles.)`, type: "multi", options: [r`Si $u_n\to L$, alors $v_n\to L$.`, r`Si $u_n\to+\infty$, alors $v_n\to+\infty$.`, r`Pour $u_n=4$ constant, $v_n\to4$.`, r`Si $v_n\to L$, alors nécessairement $u_n\to L$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 3 },
    { title: r`Moyennes de $u_n=(-1)^n$`, prompt: r`Pour $u_n=(-1)^n$ ($n\ge1$) et $v_n=\frac{u_1+\cdots+u_n}{n}$, laquelle des expressions suivantes donne $v_n$ ?`, type: "qcm", options: [r`$v_n=\frac{(-1)^n}{n}$ pour tout $n$.`, r`$v_n=0$ si $n$ est pair et $v_n=-\frac1n$ si $n$ est impair.`, r`$v_n=-1$ pour tout $n$.`, r`$v_n=1$ si $n$ est pair et $v_n=0$ si $n$ est impair.`], answer: { type: "qcm", correct: [1] }, difficulty: 3 },
    { title: r`Moyennes de $u_n=3+(-1)^n$`, prompt: r`Soit $u_n=3+(-1)^n$ pour $n\ge1$ et $v_n=\frac{u_1+\cdots+u_n}{n}$. Combien vaut $\lim_{n\to+\infty}v_n$ ?`, type: "numeric", answer: { type: "numeric", value: 3 }, difficulty: 3 },
    { title: r`La réciproque de Cesàro`, prompt: r`Vrai ou faux : si la suite $(v_n)$ des moyennes de Cesàro de $(u_n)$ converge vers $L$, alors $(u_n)$ converge vers $L$. Répondre vrai ou faux.`, type: "short", answer: { type: "short", accepted: ["faux"] }, difficulty: 4 },
    { title: r`Suite $(-1)^n$ et moyennes`, prompt: r`Pour $u_n=(-1)^n$ ($n\ge1$), laquelle des affirmations suivantes est vraie ?`, type: "qcm", options: [r`$(u_n)$ converge et $(v_n)$ converge vers $0$.`, r`$(u_n)$ diverge et $(v_n)$ diverge.`, r`$(u_n)$ diverge et $(v_n)$ converge vers $0$.`, r`$(u_n)$ converge et $(v_n)$ diverge.`], answer: { type: "qcm", correct: [2] }, difficulty: 4 },
    { title: r`Suites dont les moyennes convergent`, prompt: r`Parmi les suites suivantes, lesquelles ont une suite de moyennes de Cesàro qui converge vers une limite finie ? (Plusieurs réponses possibles.)`, type: "multi", options: [r`$u_n=(-1)^n$`, r`$u_n=1+(-1)^n$`, r`$u_n=\frac{(-1)^n}{n}$`, r`$u_n=2^n$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 4 },
    { title: r`Suite périodique de période $3$`, prompt: r`Soit $(u_n)$ la suite périodique définie pour $k\ge0$ par $u_{3k+1}=1$, $u_{3k+2}=2$ et $u_{3k+3}=3$. Combien vaut $\lim_{n\to+\infty}\frac{u_1+\cdots+u_n}{n}$ ?`, type: "qcm", options: [r`$1$`, r`$2$`, r`$3$`, r`La limite n'existe pas.`], answer: { type: "qcm", correct: [1] }, difficulty: 4 },
    { title: r`Moyennes de $u_n=2+3\cos\left(\frac{n\pi}{2}\right)$`, prompt: r`Soit $u_n=2+3\cos\left(\frac{n\pi}{2}\right)$ pour $n\ge1$ et $v_n=\frac{u_1+\cdots+u_n}{n}$. Combien vaut $\lim_{n\to+\infty}v_n$ ?`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 5 },
    { title: r`Suite bornée et moyennes convergentes`, prompt: r`Vrai ou faux : si une suite $(u_n)$ est bornée et si ses moyennes de Cesàro $(v_n)$ convergent, alors $(u_n)$ converge. Répondre vrai ou faux.`, type: "short", answer: { type: "short", accepted: ["faux"] }, difficulty: 5 },
    { title: r`Propriétés fines de Cesàro`, prompt: r`Parmi les affirmations suivantes, lesquelles sont vraies ? (Plusieurs réponses possibles.)`, type: "multi", options: [r`Si $u_n\to L$, alors $v_n\to L$.`, r`Si $u_n\to+\infty$, alors $v_n\to+\infty$.`, r`Si $(u_n)$ est périodique de période $2$ avec $u_{2k+1}=a$ et $u_{2k+2}=b$, alors $v_n\to\frac{a+b}{2}$.`, r`Si $v_n\to L$, alors $u_n\to L$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 6 },
    { title: r`Moyennes de $u_n=(-1)^n\sqrt n$`, prompt: r`Soit $u_n=(-1)^n\sqrt n$ pour $n\ge1$ et $v_n=\frac{u_1+\cdots+u_n}{n}$. Combien vaut $\lim_{n\to+\infty}v_n$ ?`, type: "numeric", answer: { type: "numeric", value: 0 }, difficulty: 6 },
  ],
  "tle-suites-limites-p10-s7": [
    { title: r`Convergence des moyennes de Cesàro`, prompt: r`Si une suite $(u_n)$ converge vers un réel $L$, alors la suite $v_n=\frac{u_1+u_2+\cdots+u_n}{n}$ :`, type: "qcm", options: [r`diverge vers $+\infty$.`, r`converge vers $L$.`, r`converge vers $0$.`, r`converge vers $\frac{L}{2}$.`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Nature de la suite $(-1)^n$`, prompt: r`La suite $(u_n)$ définie par $u_n=(-1)^n$ pour $n\ge1$ :`, type: "qcm", options: [r`converge vers $0$.`, r`converge vers $1$.`, r`diverge.`, r`converge vers $-1$.`], answer: { type: "qcm", correct: [2] }, difficulty: 1 },
    { title: r`Limite des moyennes de $(-1)^n$`, prompt: r`Soit $u_n=(-1)^n$ pour $n\ge1$ et $v_n=\frac{u_1+u_2+\cdots+u_n}{n}$. Combien vaut $\lim_{n\to+\infty}v_n$ ?`, type: "numeric", answer: { type: "numeric", value: 0 }, difficulty: 1 },
    { title: r`Théorème de Cesàro`, prompt: r`Vrai ou faux : si $(u_n)$ converge vers $L$, alors la suite de ses moyennes $v_n=\frac{u_1+\cdots+u_n}{n}$ converge vers $L$. Répondre vrai ou faux.`, type: "short", answer: { type: "short", accepted: ["vrai"] }, difficulty: 1 },
    { title: r`Moyennes de $2+(-1)^n$`, prompt: r`Soit $u_n=2+(-1)^n$ pour $n\ge1$ et $v_n=\frac{u_1+\cdots+u_n}{n}$. Combien vaut $\lim_{n\to+\infty}v_n$ ?`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 2 },
    { title: r`Moyennes aux rangs impairs de $(-1)^n$`, prompt: r`Soit $u_n=(-1)^n$ pour $n\ge1$ et $v_n=\frac{u_1+\cdots+u_n}{n}$. Si $n$ est impair, alors $v_n$ vaut :`, type: "qcm", options: [r`$\frac1n$`, r`$-\frac1n$`, r`$0$`, r`$-1$`], answer: { type: "qcm", correct: [1] }, difficulty: 2 },
    { title: r`Limite infinie et moyennes`, prompt: r`Si une suite $(u_n)$ tend vers $+\infty$, alors la suite de ses moyennes $v_n=\frac{u_1+\cdots+u_n}{n}$ :`, type: "qcm", options: [r`tend vers $0$.`, r`converge vers une limite finie.`, r`n'a pas de limite.`, r`tend vers $+\infty$.`], answer: { type: "qcm", correct: [3] }, difficulty: 2 },
    { title: r`Moyennes de $(-1)^n$ au rang $5$`, prompt: r`Soit $u_n=(-1)^n$ pour $n\ge1$ et $v_n=\frac{u_1+\cdots+u_n}{n}$. Combien vaut $v_5$ ?`, type: "numeric", answer: { type: "numeric", value: -0.2 }, difficulty: 2 },
    { title: r`Divergence de $(-1)^n$`, prompt: r`Vrai ou faux : la suite $(u_n)$ définie par $u_n=(-1)^n$ pour $n\ge1$ est divergente. Répondre vrai ou faux.`, type: "short", answer: { type: "short", accepted: ["vrai"] }, difficulty: 3 },
    { title: r`Moyennes de $1+(-1)^n$`, prompt: r`Soit $u_n=1+(-1)^n$ pour $n\ge1$ et $v_n=\frac{u_1+\cdots+u_n}{n}$. Combien vaut $\lim_{n\to+\infty}v_n$ ?`, type: "qcm", options: [r`$0$`, r`$2$`, r`La limite n'existe pas.`, r`$1$`], answer: { type: "qcm", correct: [3] }, difficulty: 3 },
    { title: r`Vraies affirmations sur les moyennes`, prompt: r`Parmi les affirmations suivantes, lesquelles sont vraies ? (Plusieurs réponses possibles.)`, type: "multi", options: [r`Si $u_n\to L$, alors ses moyennes de Cesàro convergent vers $L$.`, r`Si les moyennes de Cesàro de $(u_n)$ convergent vers $L$, alors $u_n\to L$.`, r`La suite $u_n=(-1)^n$ a des moyennes de Cesàro qui convergent vers $0$.`, r`Si $u_n\to+\infty$, alors ses moyennes de Cesàro tendent vers $+\infty$.`], answer: { type: "multi", correct: [0, 2, 3] }, difficulty: 3 },
    { title: r`Moyennes de $2+(-1)^n$ : choix multiples`, prompt: r`Soit $u_n=2+(-1)^n$ pour $n\ge1$ et $v_n=\frac{u_1+\cdots+u_n}{n}$. Combien vaut $\lim_{n\to+\infty}v_n$ ?`, type: "qcm", options: [r`$0$`, r`$1$`, r`$2$`, r`$3$`], answer: { type: "qcm", correct: [2] }, difficulty: 3 },
    { title: r`Limite des moyennes de $3+(-1)^n$`, prompt: r`Soit $u_n=3+(-1)^n$ pour $n\ge1$ et $v_n=\frac{u_1+\cdots+u_n}{n}$. Combien vaut $\lim_{n\to+\infty}v_n$ ?`, type: "numeric", answer: { type: "numeric", value: 3 }, difficulty: 4 },
    { title: r`Réciproque de Cesàro`, prompt: r`Vrai ou faux : si la suite des moyennes $v_n=\frac{u_1+\cdots+u_n}{n}$ converge, alors la suite $(u_n)$ converge vers la même limite. Répondre vrai ou faux.`, type: "short", answer: { type: "short", accepted: ["faux"] }, difficulty: 4 },
    { title: r`Suite $(-1)^n$ et ses moyennes`, prompt: r`Soit $u_n=(-1)^n$ et $v_n=\frac{u_1+\cdots+u_n}{n}$ pour $n\ge1$. Laquelle des affirmations suivantes est vraie ?`, type: "qcm", options: [r`$(u_n)$ diverge et $(v_n)$ converge vers $0$.`, r`$(u_n)$ converge et $(v_n)$ converge.`, r`$(u_n)$ diverge et $(v_n)$ diverge.`, r`$(u_n)$ converge et $(v_n)$ diverge.`], answer: { type: "qcm", correct: [0] }, difficulty: 4 },
    { title: r`Moyennes d'une suite périodique`, prompt: r`Soit $u_n=2+3\cos\left(\frac{n\pi}{2}\right)$ pour $n\ge1$ et $v_n=\frac{u_1+\cdots+u_n}{n}$. Combien vaut $\lim_{n\to+\infty}v_n$ ?`, type: "qcm", options: [r`$1$`, r`$2$`, r`$3$`, r`$0$`], answer: { type: "qcm", correct: [1] }, difficulty: 4 },
    { title: r`Moyennes d'une suite périodique de période $4$`, prompt: r`Soit $(u_n)$ la suite périodique définie par $u_1=1$, $u_2=4$, $u_3=2$, $u_4=5$ et $u_{n+4}=u_n$ pour tout $n\ge1$. Combien vaut $\lim_{n\to+\infty}\frac{u_1+\cdots+u_n}{n}$ ?`, type: "numeric", answer: { type: "numeric", value: 3 }, difficulty: 5 },
    { title: r`Affirmations sur les moyennes de Cesàro`, prompt: r`Parmi les affirmations suivantes, lesquelles sont vraies ? (Plusieurs réponses possibles.)`, type: "multi", options: [r`Si $(u_n)$ est divergente, ses moyennes de Cesàro peuvent converger vers une limite finie.`, r`Si $(u_n)$ converge vers $L$, ses moyennes de Cesàro convergent vers $L$.`, r`Si $(u_n)$ est bornée, ses moyennes de Cesàro convergent toujours.`, r`La suite $u_n=(-1)^n$ est un contre-exemple à la réciproque du théorème de Cesàro.`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 5 },
    { title: r`Suites divergentes aux moyennes convergentes`, prompt: r`Parmi les suites suivantes, lesquelles sont divergentes alors que leurs moyennes de Cesàro convergent vers une limite finie ? (Plusieurs réponses possibles.)`, type: "multi", options: [r`$u_n=(-1)^n$`, r`$u_n=1+(-1)^n$`, r`$u_n=\frac{(-1)^n}{n}$`, r`$u_n=2+3\cos\left(\frac{n\pi}{2}\right)$`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 6 },
    { title: r`Moyennes de $5+(-1)^n\frac{n}{n+1}$`, prompt: r`Soit $u_n=5+(-1)^n\frac{n}{n+1}$ pour $n\ge1$ et $v_n=\frac{u_1+\cdots+u_n}{n}$. Combien vaut $\lim_{n\to+\infty}v_n$ ?`, type: "numeric", answer: { type: "numeric", value: 5 }, difficulty: 6 },
  ],
  "tle-suites-limites-p10-s8": [
    { title: r`Limite de $\frac{1}{n^2}$`, prompt: r`Combien vaut $\lim_{n\to+\infty}\frac{1}{n^2}$ ?`, type: "qcm", options: [r`$1$`, r`$+\infty$`, r`$0$`, r`$2$`], answer: { type: "qcm", correct: [2] }, difficulty: 1 },
    { title: r`Limite de $n^3$`, prompt: r`Combien vaut $\lim_{n\to+\infty}n^3$ ?`, type: "qcm", options: [r`$0$`, r`$+\infty$`, r`$1$`, r`$3$`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Limite de $5+\frac{2}{n}$`, prompt: r`Combien vaut $\lim_{n\to+\infty}\left(5+\frac{2}{n}\right)$ ?`, type: "numeric", answer: { type: "numeric", value: 5 }, difficulty: 1 },
    { title: r`Limite de $\frac{1}{n^k}$`, prompt: r`Vrai ou faux : pour tout entier $k\ge1$, on a $\lim_{n\to+\infty}\frac{1}{n^k}=0$. Répondre vrai ou faux.`, type: "short", answer: { type: "short", accepted: ["vrai"] }, difficulty: 1 },
    { title: r`Limite de $\sqrt n$`, prompt: r`Combien vaut $\lim_{n\to+\infty}\sqrt n$ ?`, type: "qcm", options: [r`$0$`, r`$1$`, r`La limite n'existe pas.`, r`$+\infty$`], answer: { type: "qcm", correct: [3] }, difficulty: 2 },
    { title: r`Limite de $\frac{2n+1}{n}$`, prompt: r`Combien vaut $\lim_{n\to+\infty}\frac{2n+1}{n}$ ?`, type: "qcm", options: [r`$2$`, r`$0$`, r`$1$`, r`$+\infty$`], answer: { type: "qcm", correct: [0] }, difficulty: 2 },
    { title: r`Limite de $4-\frac{3}{n}+\frac{1}{n^2}$`, prompt: r`Combien vaut $\lim_{n\to+\infty}\left(4-\frac{3}{n}+\frac{1}{n^2}\right)$ ?`, type: "numeric", answer: { type: "numeric", value: 4 }, difficulty: 2 },
    { title: r`Limite de $\frac{\sqrt n+1}{\sqrt n}$`, prompt: r`Combien vaut $\lim_{n\to+\infty}\frac{\sqrt n+1}{\sqrt n}$ ?`, type: "qcm", options: [r`$0$`, r`$1$`, r`$2$`, r`$+\infty$`], answer: { type: "qcm", correct: [1] }, difficulty: 2 },
    { title: r`Limite de $\frac{1}{\sqrt n}$`, prompt: r`Vrai ou faux : $\lim_{n\to+\infty}\frac{1}{\sqrt n}=0$. Répondre vrai ou faux.`, type: "short", answer: { type: "short", accepted: ["vrai"] }, difficulty: 3 },
    { title: r`Limite de $\frac{2n^2+n}{n^2+1}$`, prompt: r`Combien vaut $\lim_{n\to+\infty}\frac{2n^2+n}{n^2+1}$ ?`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 3 },
    { title: r`Limite d'une fraction rationnelle de degré $3$`, prompt: r`Combien vaut $\lim_{n\to+\infty}\frac{n^3-2n^2+5}{2n^3+n}$ ?`, type: "qcm", options: [r`$0$`, r`$\frac{1}{2}$`, r`$+\infty$`, r`$1$`], answer: { type: "qcm", correct: [1] }, difficulty: 3 },
    { title: r`Limite de $\frac{n^2+3n-1}{2n^2-n+4}$`, prompt: r`Combien vaut $\lim_{n\to+\infty}\frac{n^2+3n-1}{2n^2-n+4}$ ?`, type: "numeric", answer: { type: "numeric", value: 0.5 }, difficulty: 3 },
    { title: r`Affirmations sur des limites de référence`, prompt: r`Parmi les affirmations suivantes, lesquelles sont vraies ? (Plusieurs réponses possibles.)`, type: "multi", options: [r`$\lim_{n\to+\infty}\frac{n+1}{n}=1$`, r`$\lim_{n\to+\infty}\frac{\sqrt n}{n}=0$`, r`$\lim_{n\to+\infty}\frac{n+1}{\sqrt n}=+\infty$`, r`$\lim_{n\to+\infty}\left(\frac{1}{n}-\frac{1}{n^2}\right)=1$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 4 },
    { title: r`Limite de $\frac{n^2+1}{n+1}-n$`, prompt: r`Vrai ou faux : $\lim_{n\to+\infty}\left(\frac{n^2+1}{n+1}-n\right)=0$. Répondre vrai ou faux.`, type: "short", answer: { type: "short", accepted: ["faux"] }, difficulty: 4 },
    { title: r`Limite de $\frac{(n+2)^2-n^2}{n}$`, prompt: r`Combien vaut $\lim_{n\to+\infty}\frac{(n+2)^2-n^2}{n}$ ?`, type: "qcm", options: [r`$0$`, r`$1$`, r`$4$`, r`$+\infty$`], answer: { type: "qcm", correct: [2] }, difficulty: 4 },
    { title: r`Limite de $\sqrt{n^2+n}-n$`, prompt: r`Combien vaut $\lim_{n\to+\infty}\left(\sqrt{n^2+n}-n\right)$ ?`, type: "qcm", options: [r`$0$`, r`$\frac{1}{2}$`, r`$1$`, r`$+\infty$`], answer: { type: "qcm", correct: [1] }, difficulty: 4 },
    { title: r`Limite de $\sqrt{n^2+3n}-n$`, prompt: r`Combien vaut $\lim_{n\to+\infty}\left(\sqrt{n^2+3n}-n\right)$ ?`, type: "numeric", answer: { type: "numeric", value: 1.5 }, difficulty: 5 },
    { title: r`Vraies limites avec racines carrées`, prompt: r`Parmi les affirmations suivantes, lesquelles sont vraies ? (Plusieurs réponses possibles.)`, type: "multi", options: [r`$\lim_{n\to+\infty}\left(\sqrt{n+1}-\sqrt n\right)=0$`, r`$\lim_{n\to+\infty}\frac{n^3+1}{n^3+n}=1$`, r`$\lim_{n\to+\infty}\left(\sqrt{n^2+1}-n\right)=0$`, r`$\lim_{n\to+\infty}\left(\sqrt{n^2+2n}-n\right)=0$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 5 },
    { title: r`Limite de $\sqrt{n^2+4n+1}-n$`, prompt: r`Combien vaut $\lim_{n\to+\infty}\left(\sqrt{n^2+4n+1}-n\right)$ ?`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 6 },
    { title: r`Limites fines avec racines carrées`, prompt: r`Parmi les affirmations suivantes, lesquelles sont vraies ? (Plusieurs réponses possibles.)`, type: "multi", options: [r`$\lim_{n\to+\infty}\left(n-\sqrt{n^2-n}\right)=\frac{1}{2}$`, r`$\lim_{n\to+\infty}\left(\sqrt{n^2+n}-\sqrt{n^2-n}\right)=1$`, r`$\lim_{n\to+\infty}\frac{1}{\sqrt{n+1}-\sqrt n}=+\infty$`, r`$\lim_{n\to+\infty}\left(\sqrt{n^2+1}-\sqrt{n^2-1}\right)=1$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 6 },
  ],
  "tle-suites-limites-p10-s9": [
    { title: r`Limite de $\frac{2^n}{n}$`, prompt: r`Combien vaut $\lim_{n\to+\infty}\frac{2^n}{n}$ ?`, type: "qcm", options: [r`$0$`, r`$1$`, r`$+\infty$`, r`$2$`], answer: { type: "qcm", correct: [2] }, difficulty: 1 },
    { title: r`Limite de $\frac{n}{2^n}$`, prompt: r`Combien vaut $\lim_{n\to+\infty}\frac{n}{2^n}$ ?`, type: "qcm", options: [r`$0$`, r`$1$`, r`$+\infty$`, r`$\frac{1}{2}$`], answer: { type: "qcm", correct: [0] }, difficulty: 1 },
    { title: r`Limite de $n\left(\frac{1}{2}\right)^n$`, prompt: r`Combien vaut $\lim_{n\to+\infty}n\left(\frac{1}{2}\right)^n$ ?`, type: "numeric", answer: { type: "numeric", value: 0 }, difficulty: 1 },
    { title: r`Croissance comparée de $q^n$ et $n$`, prompt: r`Vrai ou faux : pour tout réel $q>1$, on a $\lim_{n\to+\infty}\frac{q^n}{n}=+\infty$. Répondre vrai ou faux.`, type: "short", answer: { type: "short", accepted: ["vrai"] }, difficulty: 1 },
    { title: r`Limite de $n^2\left(\frac{3}{4}\right)^n$`, prompt: r`Combien vaut $\lim_{n\to+\infty}n^2\left(\frac{3}{4}\right)^n$ ?`, type: "qcm", options: [r`$+\infty$`, r`$0$`, r`$1$`, r`$2$`], answer: { type: "qcm", correct: [1] }, difficulty: 2 },
    { title: r`Limite de $\frac{2^n}{n^2}$`, prompt: r`Combien vaut $\lim_{n\to+\infty}\frac{2^n}{n^2}$ ?`, type: "qcm", options: [r`$0$`, r`$+\infty$`, r`$2$`, r`$1$`], answer: { type: "qcm", correct: [1] }, difficulty: 2 },
    { title: r`Limite de $\frac{n^2}{3^n}$`, prompt: r`Combien vaut $\lim_{n\to+\infty}\frac{n^2}{3^n}$ ?`, type: "numeric", answer: { type: "numeric", value: 0 }, difficulty: 2 },
    { title: r`Limite de $n^3\left(\frac{9}{10}\right)^n$`, prompt: r`Combien vaut $\lim_{n\to+\infty}n^3\left(\frac{9}{10}\right)^n$ ?`, type: "qcm", options: [r`$0$`, r`$+\infty$`, r`$\frac{9}{10}$`, r`$1$`], answer: { type: "qcm", correct: [0] }, difficulty: 2 },
    { title: r`Croissance comparée avec $\lvert q\rvert<1$`, prompt: r`Vrai ou faux : si $\lvert q\rvert<1$, alors $\lim_{n\to+\infty}nq^n=0$. Répondre vrai ou faux.`, type: "short", answer: { type: "short", accepted: ["vrai"] }, difficulty: 3 },
    { title: r`Limite de $\frac{2^n}{2^n+n^2}$`, prompt: r`Combien vaut $\lim_{n\to+\infty}\frac{2^n}{2^n+n^2}$ ?`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 3 },
    { title: r`Limite de $\frac{2^n}{n^3}$`, prompt: r`Combien vaut $\lim_{n\to+\infty}\frac{2^n}{n^3}$ ?`, type: "qcm", options: [r`$0$`, r`$8$`, r`$+\infty$`, r`$1$`], answer: { type: "qcm", correct: [2] }, difficulty: 3 },
    { title: r`Limite de $\frac{2\times3^n+n^2}{3^n+2^n}$`, prompt: r`Combien vaut $\lim_{n\to+\infty}\frac{2\times3^n+n^2}{3^n+2^n}$ ?`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 3 },
    { title: r`Affirmations de croissances comparées`, prompt: r`Parmi les affirmations suivantes, lesquelles sont vraies ? (Plusieurs réponses possibles.)`, type: "multi", options: [r`$\lim_{n\to+\infty}\frac{5^n}{n^2}=+\infty$`, r`$\lim_{n\to+\infty}\frac{n^2}{5^n}=0$`, r`$\lim_{n\to+\infty}n^3\left(\frac{2}{3}\right)^n=0$`, r`$\lim_{n\to+\infty}\frac{n^3}{\left(\frac{2}{3}\right)^n}=0$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 4 },
    { title: r`Limite de $\frac{n^2}{2^n}$`, prompt: r`Vrai ou faux : $\lim_{n\to+\infty}\frac{n^2}{2^n}=+\infty$. Répondre vrai ou faux.`, type: "short", answer: { type: "short", accepted: ["faux"] }, difficulty: 4 },
    { title: r`Limite de $\frac{n^4}{\left(\frac{7}{6}\right)^n}$`, prompt: r`Combien vaut $\lim_{n\to+\infty}\frac{n^4}{\left(\frac{7}{6}\right)^n}$ ?`, type: "qcm", options: [r`$4$`, r`$\frac{7}{6}$`, r`$+\infty$`, r`$0$`], answer: { type: "qcm", correct: [3] }, difficulty: 4 },
    { title: r`Limite de $\frac{n\left(\frac{3}{2}\right)^n}{2^n}$`, prompt: r`Combien vaut $\lim_{n\to+\infty}\frac{n\left(\frac{3}{2}\right)^n}{2^n}$ ?`, type: "qcm", options: [r`$0$`, r`$+\infty$`, r`$1$`, r`$2$`], answer: { type: "qcm", correct: [0] }, difficulty: 4 },
    { title: r`Limite de $\frac{2\times3^n+n^2}{3^n+2^n}$ : valeur exacte`, prompt: r`Combien vaut $\lim_{n\to+\infty}\frac{2\times3^n+n^2}{3^n+2^n}$ ?`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 5 },
    { title: r`Croissances comparées : affirmations`, prompt: r`Parmi les affirmations suivantes, lesquelles sont vraies ? (Plusieurs réponses possibles.)`, type: "multi", options: [r`$\lim_{n\to+\infty}n^3\left(\frac{1}{2}\right)^n=0$`, r`$\lim_{n\to+\infty}\frac{n^2}{4^n}=0$`, r`$\lim_{n\to+\infty}\frac{4^n}{n^2}=+\infty$`, r`$\lim_{n\to+\infty}n^3\left(\frac{5}{4}\right)^n=0$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 5 },
    { title: r`Limite de $\frac{2^n+n^3}{2^{n+1}-n^2}$`, prompt: r`Combien vaut $\lim_{n\to+\infty}\frac{2^n+n^3}{2^{n+1}-n^2}$ ?`, type: "numeric", answer: { type: "numeric", value: 0.5 }, difficulty: 6 },
    { title: r`Vraies affirmations avec $3^n$ et $2^n$`, prompt: r`Parmi les affirmations suivantes, lesquelles sont vraies ? (Plusieurs réponses possibles.)`, type: "multi", options: [r`$\lim_{n\to+\infty}\frac{n^2}{3^n}=0$`, r`$\lim_{n\to+\infty}\frac{3^n}{n^2}=+\infty$`, r`$\lim_{n\to+\infty}\frac{3^n-n^2}{3^n+2^n}=1$`, r`$\lim_{n\to+\infty}\frac{n^3}{\left(\frac{5}{4}\right)^n}=+\infty$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 6 },
  ],
  "tle-suites-limites-p11-s0": [
    { title: r`Suite croissante`, prompt: r`Une suite $(u_n)$ est croissante si et seulement si :`, type: "qcm", options: [r`pour tout $n$, $u_{n+1}\ge u_n$`, r`pour tout $n$, $u_{n+1}\le u_n$`, r`il existe $M$ tel que $u_n\le M$ pour tout $n$`, r`pour tout $n$, $u_n\ge 0$`], answer: { type: "qcm", correct: [0] }, difficulty: 1 },
    { title: r`Comparer deux termes`, prompt: r`On considère la suite $(u_n)$ définie pour tout $n\in\mathbb{N}$ par $u_n=2n+1$. Quelle est la valeur de $u_{n+1}-u_n$ ?`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 1 },
    { title: r`Suite majorée`, prompt: r`Une suite $(u_n)$ est majorée si et seulement si :`, type: "qcm", options: [r`il existe un réel $m$ tel que $u_n\ge m$ pour tout entier naturel $n$`, r`il existe $M$ tel que $u_n\le M$ pour tout $n$`, r`pour tout $n$, $u_n\le 0$`, r`la suite $(u_n)$ est croissante et positive`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Vocabulaire des suites`, prompt: r`Quelles affirmations sont vraies ?`, type: "multi", options: [r`Une suite $(u_n)$ est croissante si $u_{n+1}\ge u_n$ pour tout $n$.`, r`Une suite $(u_n)$ est décroissante si $u_{n+1}\le u_n$ pour tout $n$.`, r`Une suite $(u_n)$ est majorée s'il existe $M$ tel que $u_n\le M$ pour tout $n$.`, r`Toute suite croissante est majorée.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 1 },
    { title: r`Reconnaître une suite bornée`, prompt: r`La suite $(u_n)$ définie par $u_n=\frac{1}{n+1}$ pour $n\in\mathbb{N}$ est-elle bornée ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 2 },
    { title: r`Variation d'une suite explicite`, prompt: r`On considère la suite $(u_n)$ définie pour tout $n\in\mathbb{N}$ par $u_n=n^2-3n$. Quelle est la valeur de $u_3-u_2$ ?`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 2 },
    { title: r`Suite bornée`, prompt: r`La suite $(u_n)$ définie par $u_n=3+\frac{(-1)^n}{n+1}$ pour $n\in\mathbb{N}$ est :`, type: "qcm", options: [r`seulement majorée`, r`seulement minorée`, r`bornée`, r`ni majorée ni minorée`], answer: { type: "qcm", correct: [2] }, difficulty: 2 },
    { title: r`Majoration et minoration`, prompt: r`Quelles affirmations sont vraies ?`, type: "multi", options: [r`Si une suite $(u_n)$ est majorée, alors il existe $M$ tel que $u_n\le M$ pour tout $n$.`, r`Si une suite $(u_n)$ est minorée, alors il existe $m$ tel que $u_n\ge m$ pour tout $n$.`, r`Une suite $(u_n)$ est bornée si et seulement si elle est à la fois majorée et minorée.`, r`Toute suite minorée est bornée.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 2 },
    { title: r`Plus petit majorant entier`, prompt: r`La suite $(u_n)$ définie par $u_n=5-\frac{1}{n+1}$ pour $n\in\mathbb{N}$ est majorée. Quelle est la plus petite valeur entière $M$ telle que $u_n\le M$ pour tout $n$ ?`, type: "numeric", answer: { type: "numeric", value: 5 }, difficulty: 3 },
    { title: r`Sens de variation`, prompt: r`On considère la suite $(u_n)$ définie par $u_n=4-2n$ pour $n\in\mathbb{N}$. La suite $(u_n)$ est-elle croissante ou décroissante ? Répondre par « croissante » ou « décroissante ».`, type: "short", answer: { type: "short", accepted: ["décroissante"] }, difficulty: 3 },
    { title: r`Différence de deux termes`, prompt: r`On considère la suite $(u_n)$ définie pour tout $n\in\mathbb{N}$ par $u_n=\frac{2n+1}{n+2}$. Quelle est la valeur de $u_1-u_0$ ?`, type: "numeric", answer: { type: "numeric", value: 0.5 }, difficulty: 3 },
    { title: r`Suite bornée et limite`, prompt: r`La suite $(u_n)$ définie par $u_n=\frac{(-1)^n}{n+1}$ pour $n\in\mathbb{N}$ est :`, type: "qcm", options: [r`croissante car $u_{n+1}-u_n>0$ pour tout $n$`, r`décroissante car $u_{n+1}-u_n<0$ pour tout $n$`, r`non bornée car elle change de signe à chaque rang`, r`bornée et de limite $0$`], answer: { type: "qcm", correct: [3] }, difficulty: 3 },
    { title: r`Propriétés des suites bornées`, prompt: r`Quelles affirmations sont vraies ?`, type: "multi", options: [r`Une suite constante est à la fois croissante et décroissante.`, r`Une suite croissante et majorée est bornée.`, r`Une suite décroissante et minorée est bornée.`, r`Une suite bornée est nécessairement croissante ou décroissante.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 4 },
    { title: r`Plus petit majorant entier`, prompt: r`La suite $(u_n)$ définie par $u_n=3-\frac{2}{n+1}$ pour $n\in\mathbb{N}$ est majorée. Quelle est la plus petite valeur entière $M$ telle que $u_n\le M$ pour tout $n$ ?`, type: "numeric", answer: { type: "numeric", value: 3 }, difficulty: 4 },
    { title: r`Suite majorée`, prompt: r`La suite $(u_n)$ définie par $u_n=\frac{n}{n+1}$ pour $n\in\mathbb{N}$ est-elle majorée ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 4 },
    { title: r`Suite croissante et majorée`, prompt: r`On considère la suite $(u_n)$ définie pour tout $n\in\mathbb{N}$ par $u_n=\frac{n}{n+1}$. Quelle affirmation est vraie ?`, type: "qcm", options: [r`$(u_n)$ est croissante et majorée par $1$`, r`$(u_n)$ est décroissante et minorée par $0$ car $u_{n+1}-u_n<0$`, r`$(u_n)$ est croissante et non majorée`, r`$(u_n)$ est constante`], answer: { type: "qcm", correct: [0] }, difficulty: 4 },
    { title: r`Reconnaître les définitions`, prompt: r`Quelles affirmations sont vraies ?`, type: "multi", options: [r`$(u_n)$ est croissante si et seulement si $u_{n+1}\ge u_n$ pour tout $n$.`, r`$(u_n)$ est décroissante si et seulement si $u_{n+1}\le u_n$ pour tout $n$.`, r`$(u_n)$ est bornée si et seulement s'il existe $M\ge0$ tel que $|u_n|\le M$ pour tout $n$.`, r`$(u_n)$ est majorée si et seulement s'il existe $m$ tel que $u_n\ge m$ pour tout $n$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 5 },
    { title: r`Majorant d'une suite trigonométrique`, prompt: r`La suite $(u_n)$ définie par $u_n=2+\cos(n)$ pour $n\in\mathbb{N}$ est majorée. Quelle est la plus petite valeur entière $M$ telle que $u_n\le M$ pour tout $n$ ?`, type: "numeric", answer: { type: "numeric", value: 3 }, difficulty: 5 },
    { title: r`Minorant d'une suite`, prompt: r`La suite $(u_n)$ définie par $u_n=n^2-4n+5$ pour $n\in\mathbb{N}$ est minorée. Quelle est la valeur de son minimum ?`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 6 },
    { title: r`Suite bornée ou non`, prompt: r`La suite $(u_n)$ définie par $u_n=(-2)^n$ pour $n\in\mathbb{N}$ est-elle bornée ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["non"] }, difficulty: 6 },
  ],
  "tle-suites-limites-p11-s1": [
    { title: r`Définition de la limite finie`, prompt: r`$\lim u_n=L$ si et seulement si :`, type: "qcm", options: [r`pour tout $\varepsilon>0$, il existe $N\in\mathbb{N}$ tel que, pour tout $n\ge N$, $|u_n-L|<\varepsilon$`, r`il existe $\varepsilon>0$ tel que, pour tout $N\in\mathbb{N}$ et pour tout $n\ge N$, on ait $|u_n-L|<\varepsilon$`, r`pour tout $N\in\mathbb{N}$, il existe $\varepsilon>0$ tel que $|u_n-L|<\varepsilon$`, r`pour tout $\varepsilon>0$, pour tout $n$, $|u_n-L|<\varepsilon$`], answer: { type: "qcm", correct: [0] }, difficulty: 1 },
    { title: r`Rang pour une limite finie`, prompt: r`On considère la suite $(u_n)$ définie par $u_n=\frac{1}{n}$ pour $n\ge1$. Pour $\varepsilon=0.01$, quel est le plus petit entier $N$ tel que, pour tout $n\ge N$, $|u_n-0|<0.01$ ?`, type: "numeric", answer: { type: "numeric", value: 101 }, difficulty: 1 },
    { title: r`Définition de la limite infinie`, prompt: r`$\lim u_n=+\infty$ si et seulement si :`, type: "qcm", options: [r`pour tout réel $A$, il existe un entier $N$ tel que, pour tout $n\ge N$, on ait $u_n<A$`, r`pour tout $A\in\mathbb{R}$, il existe $N\in\mathbb{N}$ tel que, pour tout $n\ge N$, $u_n>A$`, r`il existe $A\in\mathbb{R}$ tel que, pour tout $n$, $u_n>A$`, r`pour tout $\varepsilon>0$, il existe $N$ tel que $|u_n|<A$`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Suites convergentes`, prompt: r`Quelles affirmations sont vraies ?`, type: "multi", options: [r`Si une suite $(u_n)$ converge, alors sa limite est unique.`, r`Toute suite convergente est bornée.`, r`La suite $((-1)^n)$ est bornée mais ne converge pas.`, r`Toute suite bornée est convergente.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 1 },
    { title: r`Convergence d'une suite constante`, prompt: r`La suite $(u_n)$ définie par $u_n=3$ pour tout $n\in\mathbb{N}$ converge-t-elle ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 2 },
    { title: r`Rang pour une limite infinie`, prompt: r`On considère la suite $(u_n)$ définie par $u_n=n^2$ pour $n\in\mathbb{N}$. Pour $A=100$, quel est le plus petit entier $N$ tel que, pour tout $n\ge N$, $u_n>100$ ?`, type: "numeric", answer: { type: "numeric", value: 11 }, difficulty: 2 },
    { title: r`Suite convergente et bornée`, prompt: r`La suite $(u_n)$ définie par $u_n=\frac{(-1)^n}{n}$ pour $n\ge1$ est :`, type: "qcm", options: [r`non bornée`, r`divergente`, r`convergente et bornée`, r`convergente mais non bornée`], answer: { type: "qcm", correct: [2] }, difficulty: 2 },
    { title: r`Définitions de limite`, prompt: r`Quelles affirmations sont vraies ?`, type: "multi", options: [r`$\lim u_n=L$ signifie que pour tout $\varepsilon>0$, les termes $u_n$ finissent par rester dans l'intervalle $]L-\varepsilon\,;\,L+\varepsilon[$.`, r`$\lim u_n=+\infty$ signifie que pour tout réel $A$, les termes $u_n$ finissent par être strictement supérieurs à $A$.`, r`Si une suite converge, alors sa limite est unique.`, r`La réciproque de « toute suite convergente est bornée » est vraie.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 2 },
    { title: r`Rang pour une suite affine`, prompt: r`On considère la suite $(u_n)$ définie par $u_n=2n+1$ pour $n\in\mathbb{N}$. Pour $A=50$, quel est le plus petit entier $N$ tel que, pour tout $n\ge N$, $u_n>50$ ?`, type: "numeric", answer: { type: "numeric", value: 25 }, difficulty: 3 },
    { title: r`Convergence d'une suite géométrique`, prompt: r`La suite $(u_n)$ définie par $u_n=\left(\frac12\right)^n$ pour $n\in\mathbb{N}$ converge-t-elle ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 3 },
    { title: r`Rang pour epsilon`, prompt: r`On considère la suite $(u_n)$ définie par $u_n=\frac{2}{n}$ pour $n\ge1$. Pour $\varepsilon=0.05$, quel est le plus petit entier $N$ tel que, pour tout $n\ge N$, $|u_n-0|<0.05$ ?`, type: "numeric", answer: { type: "numeric", value: 41 }, difficulty: 3 },
    { title: r`Limite et encadrement`, prompt: r`On considère la suite $(u_n)$ définie par $u_n=1+\frac{(-1)^n}{n}$ pour $n\ge1$. Alors :`, type: "qcm", options: [r`$(u_n)$ n'est pas bornée`, r`$(u_n)$ converge vers $0$`, r`$(u_n)$ diverge car elle change de signe`, r`$(u_n)$ converge vers $1$`], answer: { type: "qcm", correct: [3] }, difficulty: 3 },
    { title: r`Limite infinie et définition`, prompt: r`Quelles affirmations sont vraies ?`, type: "multi", options: [r`$\lim u_n=-\infty$ signifie que pour tout réel $A$, il existe $N$ tel que, pour tout $n\ge N$, $u_n<A$.`, r`Si $\lim u_n=+\infty$, alors la suite $(u_n)$ n'est pas bornée.`, r`Une suite qui n'est pas bornée ne peut pas converger.`, r`La suite $((-1)^n)$ converge vers $1$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 4 },
    { title: r`Rang pour une racine carrée`, prompt: r`On considère la suite $(u_n)$ définie par $u_n=\sqrt{n}$ pour $n\in\mathbb{N}$. Pour $A=5$, quel est le plus petit entier $N$ tel que, pour tout $n\ge N$, $u_n>5$ ?`, type: "numeric", answer: { type: "numeric", value: 26 }, difficulty: 4 },
    { title: r`Suite bornée non convergente`, prompt: r`La suite $(u_n)$ définie par $u_n=(-1)^n$ pour $n\in\mathbb{N}$ est-elle convergente ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["non"] }, difficulty: 4 },
    { title: r`Unicité de la limite`, prompt: r`On suppose qu'une suite $(u_n)$ converge vers deux réels $L$ et $L'$. Que peut-on dire ?`, type: "qcm", options: [r`$L=L'$ car la limite d'une suite convergente est unique`, r`$L$ et $L'$ peuvent être différents si la suite est bornée et change de signe`, r`$L$ et $L'$ sont nécessairement nuls`, r`La suite ne peut pas être bornée`], answer: { type: "qcm", correct: [0] }, difficulty: 4 },
    { title: r`Vrai ou faux sur les limites`, prompt: r`Quelles affirmations sont vraies ?`, type: "multi", options: [r`Si une suite converge, alors elle est bornée.`, r`La suite $((-1)^n)$ est bornée mais ne converge pas.`, r`Si une suite est bornée, alors elle converge.`, r`Si une suite converge vers $L$, alors pour tout $\varepsilon>0$, il existe $N$ tel que, pour tout $n\ge N$, $|u_n-L|<\varepsilon$.`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 5 },
    { title: r`Rang pour une suite rationnelle`, prompt: r`On considère la suite $(u_n)$ définie par $u_n=\frac{n}{n+1}$ pour $n\in\mathbb{N}$. Pour $\varepsilon=0.1$, quel est le plus petit entier $N$ tel que, pour tout $n\ge N$, $|u_n-1|<0.1$ ?`, type: "numeric", answer: { type: "numeric", value: 10 }, difficulty: 5 },
    { title: r`Rang pour une suite affine`, prompt: r`On considère la suite $(u_n)$ définie par $u_n=3n-2$ pour $n\in\mathbb{N}$. Pour $A=100$, quel est le plus petit entier $N$ tel que, pour tout $n\ge N$, $u_n>100$ ?`, type: "numeric", answer: { type: "numeric", value: 35 }, difficulty: 6 },
    { title: r`Convergence d'une suite alternée`, prompt: r`La suite $(u_n)$ définie par $u_n=\frac{(-1)^n}{n+1}$ pour $n\in\mathbb{N}$ converge-t-elle ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 6 },
  ],
  "tle-suites-limites-p11-s2": [
    { title: r`Limite d'une somme`, prompt: r`Si $u_n\to L$ et $v_n\to L'$ avec $L$ et $L'$ réels, alors :`, type: "qcm", options: [r`$u_n+v_n\to L+L'$`, r`$u_n+v_n\to L\times L'$`, r`$u_n+v_n\to 0$`, r`on ne peut pas conclure sans connaître les termes`], answer: { type: "qcm", correct: [0] }, difficulty: 1 },
    { title: r`Limite d'une somme`, prompt: r`On considère les suites $(u_n)$ et $(v_n)$ définies par $u_n=2+\frac1n$ et $v_n=3-\frac1n$ pour $n\ge1$. Quelle est la limite de $u_n+v_n$ ?`, type: "numeric", answer: { type: "numeric", value: 5 }, difficulty: 1 },
    { title: r`Limite d'un produit`, prompt: r`Si $u_n\to 2$ et $v_n\to -3$, alors $u_n v_n$ tend vers :`, type: "qcm", options: [r`$-1$`, r`$-6$`, r`$6$`, r`$0$`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Opérations sur les limites`, prompt: r`Quelles affirmations sont vraies ?`, type: "multi", options: [r`Si $u_n\to L$ et $v_n\to L'$ avec $L,L'\in\mathbb{R}$, alors $u_n+v_n\to L+L'$.`, r`Si $u_n\to L$ et $\lambda\in\mathbb{R}$, alors $\lambda u_n\to\lambda L$.`, r`Si $u_n\to L$ et $v_n\to L'$ avec $L'\ne0$, alors $\frac{u_n}{v_n}\to\frac{L}{L'}$.`, r`Si $u_n\to+\infty$ et $v_n\to+\infty$, alors $u_n-v_n\to0$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 1 },
    { title: r`Limite de l'inverse`, prompt: r`On considère la suite $(u_n)$ définie par $u_n=n+1$ pour $n\in\mathbb{N}$. Quelle est la limite de $\frac{1}{u_n}$ ?`, type: "short", answer: { type: "short", accepted: ["0"] }, difficulty: 2 },
    { title: r`Limite d'un quotient`, prompt: r`On considère les suites $(u_n)$ et $(v_n)$ définies par $u_n=3+\frac1n$ et $v_n=2-\frac1n$ pour $n\ge1$. Quelle est la limite de $\frac{u_n}{v_n}$ ?`, type: "numeric", answer: { type: "numeric", value: 1.5 }, difficulty: 2 },
    { title: r`Forme indéterminée`, prompt: r`Parmi les situations suivantes, laquelle est une forme indéterminée ?`, type: "qcm", options: [r`$u_n\to 2$ et $v_n\to+\infty$, pour la somme $u_n+v_n$ qui tend vers $+\infty$`, r`$u_n\to 0$ et $v_n\to 3$, pour $u_n v_n$`, r`$u_n\to+\infty$ et $v_n\to+\infty$, pour $u_n-v_n$`, r`$u_n\to 5$ et $v_n\to+\infty$, pour $\frac{u_n}{v_n}$`], answer: { type: "qcm", correct: [2] }, difficulty: 2 },
    { title: r`Formes indéterminées`, prompt: r`Quelles affirmations sont vraies ?`, type: "multi", options: [r`$+\infty-\infty$ est une forme indéterminée.`, r`$0\times\infty$ est une forme indéterminée.`, r`$\frac{\infty}{\infty}$ et $\frac{0}{0}$ sont des formes indéterminées.`, r`$+\infty+\infty$ est une forme indéterminée.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 2 },
    { title: r`Limite d'une suite rationnelle`, prompt: r`On considère la suite $(u_n)$ définie par $u_n=\frac{3n+1}{n+2}$ pour $n\in\mathbb{N}$. Quelle est la limite de $(u_n)$ ?`, type: "numeric", answer: { type: "numeric", value: 3 }, difficulty: 3 },
    { title: r`Limite d'un quotient`, prompt: r`On considère la suite $(u_n)$ définie par $u_n=\frac{2n+1}{n}$ pour $n\ge1$. Quelle est la limite de $(u_n)$ ?`, type: "short", answer: { type: "short", accepted: ["2"] }, difficulty: 3 },
    { title: r`Limite d'une somme`, prompt: r`On considère la suite $(u_n)$ définie par $u_n=\frac{1}{n}+\frac{3n+2}{n}$ pour $n\ge1$. Quelle est la limite de $(u_n)$ ?`, type: "numeric", answer: { type: "numeric", value: 3 }, difficulty: 3 },
    { title: r`Limite avec suite bornée`, prompt: r`On considère la suite $(u_n)$ définie par $u_n=\frac{(-1)^n}{n}$ pour $n\ge1$. Alors :`, type: "qcm", options: [r`$u_n\to+\infty$`, r`$u_n\to1$`, r`$u_n$ n'a pas de limite`, r`$u_n\to0$`], answer: { type: "qcm", correct: [3] }, difficulty: 3 },
    { title: r`Calculs de limites`, prompt: r`Quelles affirmations sont vraies ?`, type: "multi", options: [r`Si $u_n\to+\infty$, alors $\frac{1}{u_n}\to0$.`, r`Si $u_n\to0$ et $u_n>0$ à partir d'un rang, alors $\frac{1}{u_n}\to+\infty$.`, r`Si $(u_n)$ est bornée et $|v_n|\to+\infty$, alors $\frac{u_n}{v_n}\to0$.`, r`Si $u_n\to+\infty$ et $v_n\to+\infty$, alors $\frac{u_n}{v_n}\to1$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 4 },
    { title: r`Limite d'une suite avec racine`, prompt: r`On considère la suite $(u_n)$ définie par $u_n=\frac{\sqrt{n}+1}{\sqrt{n}}$ pour $n\ge1$. Quelle est la limite de $(u_n)$ ?`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 4 },
    { title: r`Limite d'une suite`, prompt: r`On considère la suite $(u_n)$ définie par $u_n=\frac{5n-2}{n}$ pour $n\ge1$. Quelle est la limite de $(u_n)$ ?`, type: "short", answer: { type: "short", accepted: ["5"] }, difficulty: 4 },
    { title: r`Limite d'un quotient`, prompt: r`On considère la suite $(u_n)$ définie par $u_n=\frac{2n^2+1}{n^2+3}$ pour $n\in\mathbb{N}$. Alors :`, type: "qcm", options: [r`$u_n\to2$`, r`$u_n\to+\infty$`, r`$u_n\to0$`, r`$u_n\to\frac13$`], answer: { type: "qcm", correct: [0] }, difficulty: 4 },
    { title: r`Reconnaître une forme indéterminée`, prompt: r`Quelles affirmations sont vraies ?`, type: "multi", options: [r`Pour lever une forme indéterminée $\frac{\infty}{\infty}$, on peut factoriser par le terme dominant.`, r`Pour lever une forme indéterminée $+\infty-\infty$, on peut factoriser par le terme dominant.`, r`Une forme indéterminée signifie qu'on ne peut pas conclure directement avec les règles usuelles.`, r`Toute forme indéterminée a pour limite $0$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 5 },
    { title: r`Limite d'une suite rationnelle`, prompt: r`On considère la suite $(u_n)$ définie par $u_n=\frac{4n^2+3n}{2n^2-n+1}$ pour $n\ge1$. Quelle est la limite de $(u_n)$ ?`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 5 },
    { title: r`Limite d'une suite avec racine`, prompt: r`On considère la suite $(u_n)$ définie par $u_n=\frac{3\sqrt n+2}{\sqrt n+1}$ pour $n\ge1$. Quelle est la limite de $(u_n)$ ?`, type: "numeric", answer: { type: "numeric", value: 3 }, difficulty: 6 },
    { title: r`Limite d'une suite`, prompt: r`On considère la suite $(u_n)$ définie par $u_n=\frac{2n+5}{n+1}$ pour $n\in\mathbb{N}$. Quelle est la limite de $(u_n)$ ?`, type: "short", answer: { type: "short", accepted: ["2"] }, difficulty: 6 },
  ],
  "tle-suites-limites-p11-s3": [
    { title: r`Forme explicite d'une suite géométrique`, prompt: r`Une suite $(u_n)$ est géométrique de raison $q$ si et seulement si :`, type: "qcm", options: [r`$u_{n+1}=q u_n$ pour tout $n$, et alors $u_n=u_0 q^n$`, r`$u_{n+1}=u_n+q$ pour tout $n$, ce qui donne $u_n=u_0+nq$`, r`$u_n=u_0+nq$ pour tout $n$`, r`$u_{n+1}=q+u_n$ pour tout $n$`], answer: { type: "qcm", correct: [0] }, difficulty: 1 },
    { title: r`Terme d'une suite géométrique`, prompt: r`On considère la suite géométrique $(u_n)$ de premier terme $u_0=2$ et de raison $q=3$. Quelle est la valeur de $u_3$ ?`, type: "numeric", answer: { type: "numeric", value: 54 }, difficulty: 1 },
    { title: r`Limite de q^n`, prompt: r`Si $q>1$, alors la suite $(q^n)$ :`, type: "qcm", options: [r`tend vers $0$`, r`tend vers $+\infty$`, r`est constante égale à $1$`, r`n'a pas de limite`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Limites de q^n`, prompt: r`Quelles affirmations sont vraies ?`, type: "multi", options: [r`Si $q>1$, alors $q^n\to+\infty$.`, r`Si $q=1$, alors $q^n=1$ pour tout $n$.`, r`Si $|q|<1$, alors $q^n\to0$.`, r`Si $q\le-1$, alors $(q^n)$ converge.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 1 },
    { title: r`Raison d'une suite géométrique`, prompt: r`On considère la suite géométrique $(u_n)$ définie par $u_n=5\times2^n$ pour $n\in\mathbb{N}$. Quelle est sa raison $q$ ?`, type: "short", answer: { type: "short", accepted: ["2"] }, difficulty: 2 },
    { title: r`Somme de termes d'une suite géométrique`, prompt: r`On considère la suite géométrique $(u_n)$ de premier terme $u_0=1$ et de raison $q=2$. Quelle est la valeur de $S_3=\sum_{k=0}^{3}u_k$ ?`, type: "numeric", answer: { type: "numeric", value: 15 }, difficulty: 2 },
    { title: r`Limite d'une suite géométrique`, prompt: r`On considère la suite $(u_n)$ définie par $u_n=3\times\left(\frac12\right)^n$ pour $n\in\mathbb{N}$. Alors :`, type: "qcm", options: [r`$u_n\to+\infty$`, r`$u_n\to3$`, r`$u_n\to0$`, r`$(u_n)$ diverge`], answer: { type: "qcm", correct: [2] }, difficulty: 2 },
    { title: r`Limites d'une suite géométrique`, prompt: r`Quelles affirmations sont vraies ?`, type: "multi", options: [r`Si $|q|<1$, alors $u_0 q^n\to0$.`, r`Si $q>1$ et $u_0>0$, alors $u_0 q^n\to+\infty$.`, r`Si $q>1$ et $u_0<0$, alors $u_0 q^n\to-\infty$.`, r`Si $q\le-1$ et $u_0\ne0$, alors $u_0 q^n\to0$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 2 },
    { title: r`Somme géométrique`, prompt: r`On considère la suite géométrique $(u_n)$ de premier terme $u_0=2$ et de raison $q=\frac12$. Quelle est la valeur de $S_2=\sum_{k=0}^{2}u_k$ ?`, type: "numeric", answer: { type: "numeric", value: 3.5 }, difficulty: 3 },
    { title: r`Limite d'une suite géométrique`, prompt: r`On considère la suite $(u_n)$ définie par $u_n=4\times\left(\frac13\right)^n$ pour $n\in\mathbb{N}$. Quelle est la limite de $(u_n)$ ?`, type: "short", answer: { type: "short", accepted: ["0"] }, difficulty: 3 },
    { title: r`Somme de termes`, prompt: r`On considère la suite géométrique $(u_n)$ de premier terme $u_0=3$ et de raison $q=2$. Quelle est la valeur de $S_4=\sum_{k=0}^{4}u_k$ ?`, type: "numeric", answer: { type: "numeric", value: 93 }, difficulty: 3 },
    { title: r`Limite d'une suite géométrique`, prompt: r`On considère la suite $(u_n)$ définie par $u_n=-2\times\left(\frac34\right)^n$ pour $n\in\mathbb{N}$. Alors :`, type: "qcm", options: [r`$u_n\to+\infty$`, r`$u_n\to-2$`, r`$u_n$ n'a pas de limite`, r`$u_n\to0$`], answer: { type: "qcm", correct: [3] }, difficulty: 3 },
    { title: r`Somme géométrique`, prompt: r`Quelles affirmations sont vraies ?`, type: "multi", options: [r`Pour $q\ne1$, $S_n=\sum_{k=0}^{n}u_0 q^k=u_0\frac{1-q^{n+1}}{1-q}$.`, r`Pour $q=1$, $S_n=(n+1)u_0$.`, r`Si $|q|<1$, alors $\lim S_n=\frac{u_0}{1-q}$.`, r`Si $q=2$, alors $\lim S_n=\frac{u_0}{1-2}$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 4 },
    { title: r`Limite de la somme`, prompt: r`On considère la suite géométrique $(u_n)$ de premier terme $u_0=4$ et de raison $q=\frac12$. Quelle est la limite de $S_n=\sum_{k=0}^{n}u_k$ ?`, type: "numeric", answer: { type: "numeric", value: 8 }, difficulty: 4 },
    { title: r`Somme géométrique`, prompt: r`On considère la suite géométrique $(u_n)$ de premier terme $u_0=5$ et de raison $q=1$. Quelle est la valeur de $S_3=\sum_{k=0}^{3}u_k$ ?`, type: "short", answer: { type: "short", accepted: ["20"] }, difficulty: 4 },
    { title: r`Limite d'une suite géométrique`, prompt: r`On considère la suite $(u_n)$ définie par $u_n=5\times\left(\frac32\right)^n$ pour $n\in\mathbb{N}$. Alors :`, type: "qcm", options: [r`$u_n\to+\infty$`, r`$u_n\to0$`, r`$u_n\to5$`, r`$(u_n)$ converge vers $\frac{5}{1-\frac32}$`], answer: { type: "qcm", correct: [0] }, difficulty: 4 },
    { title: r`Reconnaître une suite géométrique`, prompt: r`Quelles affirmations sont vraies ?`, type: "multi", options: [r`Si $u_{n+1}=q u_n$ pour tout $n$, alors $u_n=u_0 q^n$.`, r`Si $q\le-1$ et $u_0\ne0$, alors la suite $(u_0 q^n)$ diverge.`, r`Si $|q|<1$, alors $u_0 q^n\to0$ et $S_n\to\frac{u_0}{1-q}$.`, r`Si $q=-1$, alors $q^n\to0$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 5 },
    { title: r`Limite de la somme`, prompt: r`On considère la suite géométrique $(u_n)$ de premier terme $u_0=6$ et de raison $q=\frac13$. Quelle est la limite de $S_n=\sum_{k=0}^{n}u_k$ ?`, type: "numeric", answer: { type: "numeric", value: 9 }, difficulty: 5 },
    { title: r`Somme géométrique`, prompt: r`On considère la suite géométrique $(u_n)$ de premier terme $u_0=1$ et de raison $q=3$. Quelle est la valeur de $S_3=\sum_{k=0}^{3}u_k$ ?`, type: "numeric", answer: { type: "numeric", value: 40 }, difficulty: 6 },
    { title: r`Limite d'une suite géométrique`, prompt: r`On considère la suite $(u_n)$ définie par $u_n=7\times\left(\frac45\right)^n$ pour $n\in\mathbb{N}$. Quelle est la limite de $(u_n)$ ?`, type: "short", answer: { type: "short", accepted: ["0"] }, difficulty: 6 },
  ],
  "tle-suites-limites-p11-s4": [
    { title: r`Théorème de comparaison`, prompt: r`Si $u_n\le v_n$ à partir d'un rang et si $u_n\to+\infty$, alors :`, type: "qcm", options: [r`$v_n\to+\infty$`, r`$v_n\to-\infty$`, r`$v_n\to0$`, r`on ne peut rien conclure sur la limite de $v_n$`], answer: { type: "qcm", correct: [0] }, difficulty: 1 },
    { title: r`Limite par comparaison`, prompt: r`On considère les suites $(u_n)$ et $(v_n)$ définies pour $n\ge1$ par $u_n=n$ et $v_n=n^2$. On sait que $u_n\le v_n$ pour tout $n\ge1$ et que $u_n\to+\infty$. Quelle est la limite de $\frac{1}{v_n}$ ?`, type: "numeric", answer: { type: "numeric", value: 0 }, difficulty: 1 },
    { title: r`Théorème des gendarmes`, prompt: r`Si $a_n\le u_n\le b_n$ à partir d'un rang et si $a_n\to L$ et $b_n\to L$, alors :`, type: "qcm", options: [r`$u_n\to+\infty$`, r`$u_n\to L$`, r`$u_n$ n'a pas de limite`, r`$u_n\to0$`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Comparaison et gendarmes`, prompt: r`Quelles affirmations sont vraies ?`, type: "multi", options: [r`Si $u_n\le v_n$ à partir d'un rang et $u_n\to+\infty$, alors $v_n\to+\infty$.`, r`Si $u_n\le v_n$ à partir d'un rang et $v_n\to-\infty$, alors $u_n\to-\infty$.`, r`Si $a_n\le u_n\le b_n$ à partir d'un rang et $a_n\to L$, $b_n\to L$, alors $u_n\to L$.`, r`Si $a_n\le u_n\le b_n$ et $a_n\to0$, $b_n\to1$, alors $u_n\to0$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 1 },
    { title: r`Limite par encadrement`, prompt: r`On considère la suite $(u_n)$ définie par $u_n=\frac{\sin(n)}{n}$ pour $n\ge1$. Quelle est la limite de $(u_n)$ ?`, type: "short", answer: { type: "short", accepted: ["0"] }, difficulty: 2 },
    { title: r`Limite par gendarmes`, prompt: r`On considère la suite $(u_n)$ définie par $u_n=\frac{(-1)^n}{n}+2$ pour $n\ge1$. Quelle est la limite de $(u_n)$ ?`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 2 },
    { title: r`Limite d'une suite encadrée`, prompt: r`On considère la suite $(u_n)$ définie par $u_n=\frac{2+\cos(n)}{n}$ pour $n\ge1$. Alors :`, type: "qcm", options: [r`$u_n\to+\infty$`, r`$u_n\to2$`, r`$u_n\to0$`, r`$(u_n)$ n'a pas de limite`], answer: { type: "qcm", correct: [2] }, difficulty: 2 },
    { title: r`Utiliser le théorème des gendarmes`, prompt: r`Quelles affirmations sont vraies ?`, type: "multi", options: [r`Si $|u_n-L|\le v_n$ à partir d'un rang et $v_n\to0$, alors $u_n\to L$.`, r`Pour $u_n=\frac{\sin(n)}{n}$, on a $|u_n|\le\frac1n$ et donc $u_n\to0$.`, r`Si $a_n\le u_n\le b_n$ avec $a_n\to L$ et $b_n\to L$, alors $u_n\to L$.`, r`Si $a_n\le u_n\le b_n$ avec $a_n\to0$ et $b_n\to2$, alors $u_n\to0$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 2 },
    { title: r`Limite par encadrement`, prompt: r`On considère la suite $(u_n)$ définie par $u_n=3+\frac{(-1)^n}{n+1}$ pour $n\in\mathbb{N}$. Quelle est la limite de $(u_n)$ ?`, type: "numeric", answer: { type: "numeric", value: 3 }, difficulty: 3 },
    { title: r`Limite par comparaison`, prompt: r`La suite $(v_n)$ définie par $v_n=n^2+n$ pour $n\ge1$ converge-t-elle ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["non"] }, difficulty: 3 },
    { title: r`Limite par gendarmes`, prompt: r`On considère la suite $(u_n)$ définie par $u_n=\frac{(-1)^n+3n}{n}$ pour $n\ge1$. Quelle est la limite de $(u_n)$ ?`, type: "numeric", answer: { type: "numeric", value: 3 }, difficulty: 3 },
    { title: r`Limite d'une suite encadrée`, prompt: r`On considère la suite $(u_n)$ définie par $u_n=\frac{n+\sin(n)}{n+1}$ pour $n\ge1$. Alors :`, type: "qcm", options: [r`$u_n\to+\infty$`, r`$u_n\to0$`, r`$u_n$ n'a pas de limite`, r`$u_n\to1$`], answer: { type: "qcm", correct: [3] }, difficulty: 3 },
    { title: r`Comparaison`, prompt: r`Quelles affirmations sont vraies ?`, type: "multi", options: [r`Si $u_n\le v_n$ à partir d'un rang et $u_n\to+\infty$, alors $v_n\to+\infty$.`, r`Si $u_n\le v_n$ à partir d'un rang et $v_n\to-\infty$, alors $u_n\to-\infty$.`, r`Si $|u_n-L|\le v_n$ à partir d'un rang et $v_n\to0$, alors $u_n\to L$.`, r`Si $u_n\le v_n$ et $u_n\to0$, alors $v_n\to0$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 4 },
    { title: r`Limite par encadrement`, prompt: r`On considère la suite $(u_n)$ définie par $u_n=\frac{5n+\cos(n)}{n}$ pour $n\ge1$. Quelle est la limite de $(u_n)$ ?`, type: "numeric", answer: { type: "numeric", value: 5 }, difficulty: 4 },
    { title: r`Limite par gendarmes`, prompt: r`On considère la suite $(u_n)$ définie par $u_n=\frac{2n+\sin(n)}{n}$ pour $n\ge1$. Quelle est la limite de $(u_n)$ ?`, type: "short", answer: { type: "short", accepted: ["2"] }, difficulty: 4 },
    { title: r`Limite d'une suite encadrée`, prompt: r`On considère la suite $(u_n)$ définie par $u_n=\frac{2n+(-1)^n}{n+1}$ pour $n\ge1$. Alors :`, type: "qcm", options: [r`$u_n\to2$`, r`$u_n\to+\infty$`, r`$u_n\to0$`, r`$u_n$ n'a pas de limite`], answer: { type: "qcm", correct: [0] }, difficulty: 4 },
    { title: r`Théorèmes de comparaison`, prompt: r`Quelles affirmations sont vraies ?`, type: "multi", options: [r`Le théorème des gendarmes permet de conclure que $u_n\to L$ si $a_n\le u_n\le b_n$ à partir d'un rang et $a_n\to L$, $b_n\to L$.`, r`Si $|u_n-L|\le v_n$ à partir d'un rang et $v_n\to0$, alors $u_n\to L$.`, r`Si $u_n\ge v_n$ à partir d'un rang et $v_n\to+\infty$, alors $u_n\to+\infty$.`, r`Si $a_n\le u_n\le b_n$ avec $a_n\to0$ et $b_n\to1$, alors $u_n\to0$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 5 },
    { title: r`Limite par encadrement`, prompt: r`On considère la suite $(u_n)$ définie par $u_n=\frac{4n+\sin(n)}{2n}$ pour $n\ge1$. Quelle est la limite de $(u_n)$ ?`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 5 },
    { title: r`Limite par gendarmes`, prompt: r`On considère la suite $(u_n)$ définie par $u_n=\frac{3n+2\cos(n)}{n+1}$ pour $n\ge1$. Quelle est la limite de $(u_n)$ ?`, type: "numeric", answer: { type: "numeric", value: 3 }, difficulty: 6 },
    { title: r`Limite par encadrement`, prompt: r`On considère la suite $(u_n)$ définie par $u_n=\frac{\sin(n)+2}{n}$ pour $n\ge1$. Quelle est la limite de $(u_n)$ ?`, type: "short", answer: { type: "short", accepted: ["0"] }, difficulty: 6 },
  ],
  "tle-suites-limites-p11-s5": [
    { title: r`Limite d'une suite croissante majorée`, prompt: r`Soit $(u_n)$ la suite définie par $u_n=3-\frac{1}{n}$ pour $n\ge 1$. Elle est croissante et majorée par $3$. Quelle est sa limite ?`, type: "numeric", answer: { type: "numeric", value: 3 }, difficulty: 1 },
    { title: r`Théorème de convergence monotone`, prompt: r`Si $(u_n)$ est une suite croissante et majorée, alors :`, type: "qcm", options: [r`elle diverge vers $+\infty$`, r`elle est décroissante`, r`elle converge`, r`elle converge vers $0$`], answer: { type: "qcm", correct: [2] }, difficulty: 1 },
    { title: r`Croissante et majorée`, prompt: r`Soit $(u_n)$ une suite croissante et majorée. Est-elle convergente ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 1 },
    { title: r`Limite d'une suite décroissante minorée`, prompt: r`Soit $(u_n)$ la suite définie par $u_n=2+\frac{1}{n}$ pour $n\ge 1$. Elle est décroissante et minorée par $2$. Quelle est sa limite ?`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 1 },
    { title: r`Décroissante et minorée`, prompt: r`Si $(u_n)$ est une suite décroissante et minorée, alors elle :`, type: "qcm", options: [r`converge`, r`tend vers $-\infty$`, r`est croissante`, r`diverge`], answer: { type: "qcm", correct: [0] }, difficulty: 2 },
    { title: r`Suite croissante majorée par 5`, prompt: r`Soit $(u_n)$ la suite définie par $u_n=5-\frac{2}{n}$ pour $n\ge 1$. Elle est croissante et majorée par $5$. Quelle est sa limite ?`, type: "numeric", answer: { type: "numeric", value: 5 }, difficulty: 2 },
    { title: r`Croissante non majorée`, prompt: r`Une suite croissante non majorée :`, type: "qcm", options: [r`converge`, r`est majorée`, r`tend vers $-\infty$`, r`tend vers $+\infty$`], answer: { type: "qcm", correct: [3] }, difficulty: 2 },
    { title: r`Décroissante non minorée`, prompt: r`Une suite décroissante non minorée tend-elle vers $-\infty$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 2 },
    { title: r`Théorèmes de convergence monotone`, prompt: r`Cocher les affirmations vraies.`, type: "multi", options: [r`toute suite croissante et majorée converge`, r`toute suite décroissante et minorée converge`, r`toute suite croissante converge`, r`toute suite croissante non majorée tend vers $+\infty$`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 3 },
    { title: r`Monotonie de $2-1/n$`, prompt: r`La suite définie par $u_n=2-\frac{1}{n}$ pour $n\ge 1$ est :`, type: "qcm", options: [r`décroissante et majorée`, r`croissante et majorée`, r`croissante non majorée`, r`décroissante non minorée`], answer: { type: "qcm", correct: [1] }, difficulty: 3 },
    { title: r`Majorant et limite`, prompt: r`Soit $(u_n)$ une suite croissante, majorée par $4$ et convergente vers $L$. Quelle est la valeur maximale possible de $L$ ?`, type: "numeric", answer: { type: "numeric", value: 4 }, difficulty: 3 },
    { title: r`Passage à la limite dans les inégalités`, prompt: r`Si $(u_n)$ et $(v_n)$ sont convergentes et si $u_n\le v_n$ à partir d'un rang, alors :`, type: "qcm", options: [r`$\lim u_n>\lim v_n$`, r`$\lim u_n=\lim v_n$ toujours`, r`$\lim u_n\le\lim v_n$`, r`on ne peut rien dire`], answer: { type: "qcm", correct: [2] }, difficulty: 3 },
    { title: r`Majoration par la limite`, prompt: r`Si $(u_n)$ est croissante et converge vers $L$, a-t-on $u_n\le L$ pour tout $n$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 4 },
    { title: r`Comparaison et limites`, prompt: r`Cocher les affirmations vraies.`, type: "multi", options: [r`si $(u_n)$ est croissante et converge vers $L$, alors $u_n\le L$ pour tout $n$`, r`si $u_n\le v_n$ à partir d'un rang et $u_n\to 5$, alors $v_n\to 5$`, r`si $u_n\le v_n$ à partir d'un rang et les deux convergent, alors $\lim u_n\le\lim v_n$`, r`une suite croissante non majorée tend vers $+\infty$`], answer: { type: "multi", correct: [0, 2, 3] }, difficulty: 4 },
    { title: r`Suite $1-1/2^n$`, prompt: r`Soit $(u_n)$ la suite définie par $u_n=1-\frac{1}{2^n}$ pour $n\ge 0$. Quelle est sa limite ?`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 4 },
    { title: r`Point fixe d'une suite récurrente`, prompt: r`Soit $(u_n)$ définie par $u_0=0$ et $u_{n+1}=\frac{u_n+3}{2}$. On admet qu'elle est croissante et majorée par $3$. Quelle est sa limite ?`, type: "numeric", answer: { type: "numeric", value: 3 }, difficulty: 4 },
    { title: r`Limite et majorant`, prompt: r`Soit $(u_n)$ une suite croissante et majorée par $5$. Si elle converge vers $L$, alors :`, type: "qcm", options: [r`$L\le 5$`, r`$L\ge 5$`, r`$L=5$`, r`$L=0$`], answer: { type: "qcm", correct: [0] }, difficulty: 5 },
    { title: r`Suite alternée et monotonie`, prompt: r`La suite définie par $u_n=(-1)^n$ est-elle croissante et majorée ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["non"] }, difficulty: 5 },
    { title: r`Suites convergentes`, prompt: r`Cocher les suites convergentes.`, type: "multi", options: [r`$u_n=3-\frac{1}{n}$ pour $n\ge 1$`, r`$u_n=\frac{n}{n+1}$`, r`$u_n=2+\left(-\frac12\right)^n$`, r`$u_n=2^n$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 6 },
    { title: r`Autre point fixe`, prompt: r`Soit $(u_n)$ définie par $u_0=1$ et $u_{n+1}=\frac{u_n+2}{2}$. On admet qu'elle est croissante et majorée par $2$. Quelle est sa limite ?`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 6 },
  ],
  "tle-suites-limites-p11-s7": [
    { title: r`Point fixe d'une suite affine`, prompt: r`Soit $(u_n)$ la suite définie par $u_0=1$ et $u_{n+1}=3u_n+2$. Quel est le point fixe $\alpha$ de la fonction $f(x)=3x+2$ ?`, type: "numeric", answer: { type: "numeric", value: -1 }, difficulty: 1 },
    { title: r`Limite et point fixe`, prompt: r`Si $(u_n)$ converge vers $L$, si $u_{n+1}=f(u_n)$ et si $f$ est continue en $L$, alors :`, type: "qcm", options: [r`$L=f(L)$`, r`$L=f(u_0)$`, r`$L=0$`, r`$f(L)=u_0$`], answer: { type: "qcm", correct: [0] }, difficulty: 1 },
    { title: r`Point fixe et continuité`, prompt: r`Si $f$ est continue en $L$ et si $(u_n)$ définie par $u_{n+1}=f(u_n)$ converge vers $L$, a-t-on $L=f(L)$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 1 },
    { title: r`Point fixe de $2x+3$`, prompt: r`Soit $(u_n)$ la suite définie par $u_{n+1}=2u_n+3$. Quel est le point fixe $\alpha$ de la fonction $f(x)=2x+3$ ?`, type: "numeric", answer: { type: "numeric", value: -3 }, difficulty: 1 },
    { title: r`Formule du point fixe`, prompt: r`Pour la suite définie par $u_{n+1}=au_n+b$ avec $a\ne 1$, le point fixe $\alpha$ vaut :`, type: "qcm", options: [r`$\frac{b}{a-1}$`, r`$\frac{a}{1-b}$`, r`$\frac{b}{1-a}$`, r`$\frac{1-a}{b}$`], answer: { type: "qcm", correct: [2] }, difficulty: 2 },
    { title: r`Limite d'une suite arithmético-géométrique`, prompt: r`Soit $(u_n)$ définie par $u_0=0$ et $u_{n+1}=0{,}5u_n+2$. Quelle est la limite de $(u_n)$ ?`, type: "numeric", answer: { type: "numeric", value: 4 }, difficulty: 2 },
    { title: r`Limite avec raison un demi`, prompt: r`La suite définie par $u_0=1$ et $u_{n+1}=0{,}5u_n+3$ converge vers :`, type: "qcm", options: [r`$3$`, r`$6$`, r`$1$`, r`$+\infty$`], answer: { type: "qcm", correct: [1] }, difficulty: 2 },
    { title: r`Point fixe et convergence`, prompt: r`Si $L=f(L)$, la suite définie par $u_{n+1}=f(u_n)$ converge-t-elle forcément vers $L$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["non"] }, difficulty: 2 },
    { title: r`Propriétés des suites récurrentes`, prompt: r`Cocher les affirmations vraies.`, type: "multi", options: [r`si $u_n\to L$ et $f$ est continue en $L$, alors $L=f(L)$`, r`si $L=f(L)$, alors $(u_n)$ converge vers $L$`, r`pour $u_{n+1}=au_n+b$ avec $a\ne 1$, le point fixe est $\frac{b}{1-a}$`, r`pour $u_{n+1}=au_n+b$ avec $a\ne 1$, on a $u_n=\alpha+(u_0-\alpha)a^n$`], answer: { type: "multi", correct: [0, 2, 3] }, difficulty: 3 },
    { title: r`Calcul d'un terme`, prompt: r`Soit $(u_n)$ la suite définie par $u_0=2$ et $u_{n+1}=0{,}5u_n+1$. Quelle est la valeur de $u_1$ ?`, type: "qcm", options: [r`$1$`, r`$2{,}5$`, r`$1{,}5$`, r`$2$`], answer: { type: "qcm", correct: [3] }, difficulty: 3 },
    { title: r`Suite constante`, prompt: r`Soit $(u_n)$ définie par $u_0=5$ et $u_{n+1}=0{,}2u_n+4$. Quelle est la limite de $(u_n)$ ?`, type: "numeric", answer: { type: "numeric", value: 5 }, difficulty: 3 },
    { title: r`Limite de la forme explicite`, prompt: r`Pour la suite $u_n=\alpha+(u_0-\alpha)a^n$ avec $|a|<1$, la limite est :`, type: "qcm", options: [r`$\alpha$`, r`$u_0$`, r`$0$`, r`$+\infty$`], answer: { type: "qcm", correct: [0] }, difficulty: 3 },
    { title: r`Signe de $f(x)-x$`, prompt: r`Si $f(x)-x\ge 0$ sur un intervalle stable $I$ et si $u_0\in I$, la suite définie par $u_{n+1}=f(u_n)$ est-elle croissante ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 4 },
    { title: r`Forme explicite arithmético-géométrique`, prompt: r`Soit $(u_n)$ définie par $u_{n+1}=au_n+b$ avec $a\ne 1$ et $\alpha=\frac{b}{1-a}$. Cocher les affirmations vraies.`, type: "multi", options: [r`$u_n=\alpha+(u_0-\alpha)a^n$`, r`si $|a|<1$, alors $u_n\to\alpha$`, r`si $u_0=\alpha$, la suite est constante`, r`si $|a|>1$ et $u_0\ne\alpha$, alors $u_n\to\alpha$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 4 },
    { title: r`Limite d'une suite affine`, prompt: r`Soit $(u_n)$ définie par $u_0=0$ et $u_{n+1}=0{,}5u_n+6$. Quelle est la limite de $(u_n)$ ?`, type: "numeric", answer: { type: "numeric", value: 12 }, difficulty: 4 },
    { title: r`Calcul de $u_2$`, prompt: r`Soit $(u_n)$ la suite définie par $u_0=2$ et $u_{n+1}=0{,}5u_n+3$. Quelle est la valeur de $u_2$ ?`, type: "numeric", answer: { type: "numeric", value: 5 }, difficulty: 4 },
    { title: r`Divergence d'une suite récurrente`, prompt: r`Soit $(u_n)$ la suite définie par $u_0=0$ et $u_{n+1}=2u_n-1$. La suite $(u_n)$ :`, type: "qcm", options: [r`converge vers $1$`, r`converge vers $-1$`, r`diverge vers $-\infty$`, r`converge vers $0$`], answer: { type: "qcm", correct: [2] }, difficulty: 5 },
    { title: r`Convergence d'une suite affine`, prompt: r`La suite définie par $u_0=1$ et $u_{n+1}=0{,}5u_n+2$ converge-t-elle ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 5 },
    { title: r`Suites convergentes`, prompt: r`Cocher les suites convergentes.`, type: "multi", options: [r`$u_{n+1}=2u_n+1$, $u_0=0$`, r`$u_{n+1}=0{,}5u_n+1$, $u_0=0$`, r`$u_{n+1}=0{,}8u_n+2$, $u_0=1$`, r`$u_{n+1}=-0{,}5u_n+3$, $u_0=0$`], answer: { type: "multi", correct: [1, 2, 3] }, difficulty: 6 },
    { title: r`Limite avec raison un quart`, prompt: r`Soit $(u_n)$ définie par $u_0=2$ et $u_{n+1}=0{,}25u_n+3$. Quelle est la limite de $(u_n)$ ?`, type: "numeric", answer: { type: "numeric", value: 4 }, difficulty: 6 },
  ],
  "tle-suites-limites-p11-s8": [
    { title: r`Limite de $1/n^2$`, prompt: r`Quelle est la limite de $\frac{1}{n^2}$ lorsque $n$ tend vers $+\infty$ ?`, type: "numeric", answer: { type: "numeric", value: 0 }, difficulty: 1 },
    { title: r`Limite de $n^k$`, prompt: r`Pour $k\in\mathbb{N}^*$, la limite de $n^k$ lorsque $n$ tend vers $+\infty$ est :`, type: "qcm", options: [r`$0$`, r`$+\infty$`, r`$1$`, r`$k$`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Limite de $1/\sqrt n$`, prompt: r`La suite de terme général $\frac{1}{\sqrt n}$ converge-t-elle vers $0$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 1 },
    { title: r`Limite de $(\sqrt n+1)/\sqrt n$`, prompt: r`Quelle est la limite de $\frac{\sqrt n+1}{\sqrt n}$ lorsque $n$ tend vers $+\infty$ ?`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 1 },
    { title: r`Limite de $n^kq^n$ avec $|q|<1$`, prompt: r`Pour $|q|<1$ et $k\ge 1$, la limite de $n^kq^n$ lorsque $n$ tend vers $+\infty$ est :`, type: "qcm", options: [r`$+\infty$`, r`$1$`, r`$q^k$`, r`$0$`], answer: { type: "qcm", correct: [3] }, difficulty: 2 },
    { title: r`Limite de $(2n+1)/n$`, prompt: r`Quelle est la limite de $\frac{2n+1}{n}$ lorsque $n$ tend vers $+\infty$ ?`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 2 },
    { title: r`Limite de $q^n/n^k$`, prompt: r`Pour $q>1$ et $k\ge 1$, la limite de $\frac{q^n}{n^k}$ lorsque $n$ tend vers $+\infty$ est :`, type: "qcm", options: [r`$0$`, r`$1$`, r`$+\infty$`, r`$q^k$`], answer: { type: "qcm", correct: [2] }, difficulty: 2 },
    { title: r`Limite de $n^2/2^n$`, prompt: r`La suite de terme général $\frac{n^2}{2^n}$ converge-t-elle vers $0$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 2 },
    { title: r`Limites de référence`, prompt: r`Cocher les limites correctes lorsque $n$ tend vers $+\infty$.`, type: "multi", options: [r`$\frac{1}{n^3}\to 0$`, r`$\sqrt n\to +\infty$`, r`$\frac{n}{2^n}\to 0$`, r`$\frac{2^n}{n}\to 0$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 3 },
    { title: r`Limite de $n^2(1/3)^n$`, prompt: r`Quelle est la limite de $n^2\left(\frac13\right)^n$ lorsque $n$ tend vers $+\infty$ ?`, type: "qcm", options: [r`$0$`, r`$+\infty$`, r`$\frac19$`, r`$\frac13$`], answer: { type: "qcm", correct: [0] }, difficulty: 3 },
    { title: r`Limite de $(n^2+3^n)/3^n$`, prompt: r`Quelle est la limite de $\frac{n^2+3^n}{3^n}$ lorsque $n$ tend vers $+\infty$ ?`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 3 },
    { title: r`Limite de $n^k/q^n$`, prompt: r`Pour $q>1$ et $k\ge 1$, la limite de $\frac{n^k}{q^n}$ lorsque $n$ tend vers $+\infty$ est :`, type: "qcm", options: [r`$+\infty$`, r`$0$`, r`$1$`, r`$q^k$`], answer: { type: "qcm", correct: [1] }, difficulty: 3 },
    { title: r`Convergence de $n^kq^n$`, prompt: r`Pour $|q|<1$ et $k\ge 1$, la suite de terme général $n^kq^n$ converge-t-elle vers $0$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 4 },
    { title: r`Croissances comparées`, prompt: r`Cocher les affirmations vraies.`, type: "multi", options: [r`pour $q>1$ et $k\ge 1$, $\frac{n^k}{q^n}\to 0$`, r`pour $|q|<1$ et $k\ge 1$, $n^kq^n\to 0$`, r`pour $q>1$ et $k\ge 1$, $\frac{q^n}{n^k}\to 0$`, r`pour $k\in\mathbb{N}^*$, $\frac{1}{n^k}\to 0$`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 4 },
    { title: r`Limite de $(2^n+3^n)/3^n$`, prompt: r`Quelle est la limite de $\frac{2^n+3^n}{3^n}$ lorsque $n$ tend vers $+\infty$ ?`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 4 },
    { title: r`Limite de $n^2(1/2)^n+3$`, prompt: r`Quelle est la limite de $n^2\left(\frac12\right)^n+3$ lorsque $n$ tend vers $+\infty$ ?`, type: "numeric", answer: { type: "numeric", value: 3 }, difficulty: 4 },
    { title: r`Limite de $(n+2^n)/2^n$`, prompt: r`Quelle est la limite de $\frac{n+2^n}{2^n}$ lorsque $n$ tend vers $+\infty$ ?`, type: "qcm", options: [r`$+\infty$`, r`$0$`, r`$2$`, r`$1$`], answer: { type: "qcm", correct: [3] }, difficulty: 5 },
    { title: r`Limite de $n^3/2^n$`, prompt: r`La suite de terme général $\frac{n^3}{2^n}$ tend-elle vers $+\infty$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["non"] }, difficulty: 5 },
    { title: r`Limites à reconnaître`, prompt: r`Cocher les limites correctes lorsque $n$ tend vers $+\infty$.`, type: "multi", options: [r`pour $|q|<1$, $n^3q^n\to 0$`, r`pour $q>1$, $\frac{q^n}{n^3}\to 0$`, r`pour $q>1$, $\frac{n^3}{q^n}\to 0$`, r`$\frac{1}{\sqrt n}\to 0$`], answer: { type: "multi", correct: [0, 2, 3] }, difficulty: 6 },
    { title: r`Limite de $(4^n-n^3)/4^n$`, prompt: r`Quelle est la limite de $\frac{4^n-n^3}{4^n}$ lorsque $n$ tend vers $+\infty$ ?`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 6 },
  ],
  "tle-suites-limites-p11-s9": [
    { title: r`Limite commune de deux suites adjacentes`, prompt: r`Soit $u_n=1-\frac{1}{n}$ et $v_n=1+\frac{1}{n}$ pour $n\ge 1$. Ces deux suites sont adjacentes. Quelle est leur limite commune ?`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 1 },
    { title: r`Théorème des suites adjacentes`, prompt: r`Si $(u_n)$ est croissante, $(v_n)$ est décroissante et $v_n-u_n\to 0$, alors :`, type: "qcm", options: [r`elles divergent`, r`$u_n-v_n\to+\infty$`, r`elles convergent vers la même limite`, r`elles n'ont pas de limite`], answer: { type: "qcm", correct: [2] }, difficulty: 1 },
    { title: r`Théorème de Cesàro`, prompt: r`Si la suite $(u_n)$ converge vers $2$, vers quelle valeur tend $\frac{u_1+\cdots+u_n}{n}$ lorsque $n$ tend vers $+\infty$ ?`, type: "short", answer: { type: "short", accepted: ["2"] }, difficulty: 1 },
    { title: r`Rapport de contraction de $x/2$`, prompt: r`Soit $f(x)=\frac{x}{2}$ sur $\mathbb{R}$. Quel est le rapport de contraction $k$ tel que $|f(x)-f(y)|\le k|x-y|$ ?`, type: "numeric", answer: { type: "numeric", value: 0.5 }, difficulty: 1 },
    { title: r`Convergence d'une suite contractante`, prompt: r`Si $f$ est contractante de rapport $k$ avec $0\le k<1$ et si $u_{n+1}=f(u_n)$, alors la suite $(u_n)$ :`, type: "qcm", options: [r`converge vers l'unique point fixe de $f$`, r`diverge vers $+\infty$`, r`converge vers $u_0$`, r`n'a pas de point fixe`], answer: { type: "qcm", correct: [0] }, difficulty: 2 },
    { title: r`Limite commune de deux suites adjacentes`, prompt: r`Soit $u_n=2-\frac{1}{n}$ et $v_n=2+\frac{1}{n}$ pour $n\ge 1$. Ces deux suites sont adjacentes. Quelle est leur limite commune ?`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 2 },
    { title: r`Réciproque du théorème de Cesàro`, prompt: r`Si $\frac{u_1+\cdots+u_n}{n}$ converge, la suite $(u_n)$ converge-t-elle forcément ? Quelle affirmation est vraie ?`, type: "qcm", options: [r`oui, toujours`, r`oui, si $u_n>0$`, r`non, mais $u_n$ diverge vers $+\infty$`, r`non, la réciproque est fausse`], answer: { type: "qcm", correct: [3] }, difficulty: 2 },
    { title: r`Convergence vers un point fixe`, prompt: r`Soit $(u_n)$ définie par $u_{n+1}=f(u_n)$ avec $f$ contractante de rapport $k=\frac12$. La suite $(u_n)$ converge-t-elle ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 2 },
    { title: r`Propriétés des suites adjacentes`, prompt: r`Soit $(u_n)$ croissante et $(v_n)$ décroissante avec $v_n-u_n\to 0$. Cocher les affirmations vraies.`, type: "multi", options: [r`elles convergent vers la même limite $L$`, r`pour tout $n$, $u_n\le L\le v_n$`, r`elles peuvent avoir deux limites différentes`, r`la suite $(u_n)$ est majorée par $v_0$`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 3 },
    { title: r`Moyenne de $(-1)^n$`, prompt: r`Soit $u_n=(-1)^n$ pour $n\ge 1$. Vers quelle valeur tend $\frac{u_1+\cdots+u_n}{n}$ lorsque $n$ tend vers $+\infty$ ?`, type: "qcm", options: [r`$1$`, r`$0$`, r`$-1$`, r`elle n'a pas de limite`], answer: { type: "qcm", correct: [1] }, difficulty: 3 },
    { title: r`Limite commune de deux suites adjacentes`, prompt: r`Soit $u_n=3-\frac{2}{n}$ et $v_n=3+\frac{1}{n}$ pour $n\ge 1$. Ces deux suites sont adjacentes. Quelle est leur limite commune ?`, type: "numeric", answer: { type: "numeric", value: 3 }, difficulty: 3 },
    { title: r`Majoration de l'erreur`, prompt: r`Soit $(u_n)$ définie par $u_{n+1}=f(u_n)$ avec $f$ contractante de rapport $k$ ($0\le k<1$) et $u_n\to L$. Quelle majoration de $|u_n-L|$ est vraie ?`, type: "qcm", options: [r`$k^n|u_1-u_0|$`, r`$\frac{k}{1-k}|u_1-u_0|$`, r`$\frac{k^n}{1+k}|u_1-u_0|$`, r`$\frac{k^n}{1-k}|u_1-u_0|$`], answer: { type: "qcm", correct: [3] }, difficulty: 3 },
    { title: r`Majoration pour $k=1/2$`, prompt: r`Pour une suite contractante de rapport $k=\frac12$, a-t-on $|u_n-L|\le \frac{(1/2)^n}{1-1/2}|u_1-u_0|$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 4 },
    { title: r`Affirmations sur Cesàro et les suites adjacentes`, prompt: r`Cocher les affirmations vraies.`, type: "multi", options: [r`si $u_n\to L$, alors $\frac{u_1+\cdots+u_n}{n}\to L$`, r`si $\frac{u_1+\cdots+u_n}{n}\to L$, alors $u_n\to L$`, r`si $(u_n)$ et $(v_n)$ sont adjacentes, alors $u_n\le\lim u_n\le v_n$ pour tout $n$`, r`si $f$ est contractante de rapport $k$ avec $0\le k<1$, alors $f$ admet un unique point fixe`], answer: { type: "multi", correct: [0, 2, 3] }, difficulty: 4 },
    { title: r`Valeur de la majoration`, prompt: r`Soit $(u_n)$ une suite contractante de rapport $k=\frac12$ convergeant vers $L$, avec $|u_1-u_0|=1$. Quelle est la valeur de la majoration $\frac{k^n}{1-k}|u_1-u_0|$ pour $n=2$ ?`, type: "numeric", answer: { type: "numeric", value: 0.5 }, difficulty: 4 },
    { title: r`Suites adjacentes de limite 5`, prompt: r`Soit $u_n=5-\frac{1}{n+1}$ et $v_n=5+\frac{1}{n}$ pour $n\ge 1$. Ces deux suites sont adjacentes. Quelle est leur limite commune ?`, type: "numeric", answer: { type: "numeric", value: 5 }, difficulty: 4 },
    { title: r`Suite $(-1)^n$ et moyenne de Cesàro`, prompt: r`Soit $u_n=(-1)^n$ pour $n\ge 1$. La moyenne $\frac{u_1+\cdots+u_n}{n}$ tend vers $0$. Que peut-on en déduire pour $(u_n)$ ?`, type: "qcm", options: [r`elle ne converge pas`, r`elle converge vers $0$`, r`elle converge vers $1$`, r`elle tend vers $+\infty$`], answer: { type: "qcm", correct: [0] }, difficulty: 5 },
    { title: r`Réciproque de Cesàro`, prompt: r`Si $\frac{u_1+\cdots+u_n}{n}$ converge, la suite $(u_n)$ converge-t-elle forcément ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["non"] }, difficulty: 5 },
    { title: r`Bilan sur Cesàro et les suites contractantes`, prompt: r`Cocher les affirmations vraies.`, type: "multi", options: [r`la réciproque du théorème de Cesàro est vraie`, r`si $u_n\to L$, alors $\frac{u_1+\cdots+u_n}{n}\to L$`, r`une fonction contractante de rapport $k\in[0,1[$ admet un unique point fixe`, r`si $0\le k<1$, alors $|u_n-L|\le \frac{k^n}{1-k}|u_1-u_0|$`], answer: { type: "multi", correct: [1, 2, 3] }, difficulty: 6 },
    { title: r`Majoration pour $k=2/3$`, prompt: r`Soit $(u_n)$ une suite contractante de rapport $k=\frac23$ convergeant vers $L$, avec $|u_1-u_0|=1$. Quelle est la valeur de la majoration $\frac{k^n}{1-k}|u_1-u_0|$ pour $n=1$ ?`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 6 },
  ],
};

export const solutions: Record<string, string[]> = {
  "tle-suites-limites-p0-s0": [
    r`**Étape 1 — Distinguer stabilisation et convergence.**
Une suite peut converger vers $L$ sans jamais prendre exactement la valeur $L$. Par exemple, $u_n=\dfrac1n$ converge vers $0$ alors que tous ses termes sont strictement positifs. La proposition A est donc fausse, ainsi que D.

**Étape 2 — Donner le sens de la convergence.**
Dire que $(u_n)$ converge vers $L$ signifie que, pour tout seuil de tolérance, les termes $u_n$ finissent par rester aussi proches que l'on veut de $L$ : on peut rendre $|u_n-L|$ arbitrairement petit en choisissant $n$ assez grand.

**Étape 3 — Éliminer la dernière proposition.**
Être croissante et majorée par $L$ ne signifie pas converger vers $L$ : la suite $u_n=-n$ est croissante et majorée par $0$, mais elle diverge vers $-\infty$. La bonne réponse est la proposition B.

> **Conclusion.** La bonne réponse est la proposition B : « Les termes $u_n$ deviennent arbitrairement proches de $L$ lorsque $n$ devient assez grand. ».`,
    r`**Étape 1 — Traduire la condition.**
On cherche le plus petit entier $n\geq1$ tel que $\dfrac1n<0{,}01$. Comme $n$ est strictement positif, cette inégalité équivaut à $n>\dfrac{1}{0{,}01}=100$.

**Étape 2 — Trouver le plus petit entier.**
Les entiers strictement supérieurs à $100$ commencent à $101$. Le plus petit d'entre eux est donc $n=101$.

**Étape 3 — Vérifier.**
Pour $n=100$, on a $u_{100}=0{,}01$, qui n'est pas strictement inférieur à $0{,}01$. Pour $n=101$, on a $u_{101}=\dfrac1{101}\approx0{,}0099<0{,}01$. La valeur $101$ convient bien.

> **Conclusion.** La plus petite valeur de $n$ est $\boxed{101}$.`,
    r`**Étape 1 — Distinguer conjecture et preuve.**
Les premières valeurs d'une suite, même nombreuses, ne permettent que de formuler une conjecture. Elles ne prouvent rien pour tous les entiers $n$ suivants.

**Étape 2 — Donner un contre-exemple d'observation trompeuse.**
Rien n'empêche une suite de rester proche de $L$ pendant un grand nombre de termes puis de s'en éloigner. De façon plus simple, une suite peut avoir tous ses premiers termes égaux à $L$ sans être constante : la seule observation d'un tableur ne permet pas de l'exclure.

**Étape 3 — Conclure.**
Pour prouver qu'une suite converge vers $L$, il faut utiliser la définition ou un théorème (comparaison, gendarmes, convergence monotone, opérations sur les limites). L'observation ne suffit donc pas.

> **Conclusion.** La réponse est « non » : observer $u_n\approx L$ pour de grandes valeurs de $n$ permet seulement de conjecturer la limite.`,
    r`**Étape 1 — Vérifier la conjecture.**
Calculer quelques termes est une étape légitime pour se faire une idée du comportement d'une suite. Cela permet de conjecturer une limite ou une propriété, sans constituer une preuve : A correspond bien à une démarche du chapitre.

**Étape 2 — Vérifier la preuve et la justification.**
Le raisonnement par récurrence permet de démontrer une propriété pour tout entier $n$ : B est une démarche rigoureuse. Une affirmation sur une limite doit être justifiée par un théorème ou par la définition : C est correct.

**Étape 3 — Réfuter la forme indéterminée.**
Une forme indéterminée comme $\infty-\infty$ ne signifie pas que la suite n'a pas de limite : elle signifie seulement que les règles usuelles d'opérations ne permettent pas de conclure directement. Il faut transformer l'expression. D est fausse. Les bonnes réponses sont A, B et C.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Calculer quelques termes pour conjecturer le comportement de la suite. », la proposition B : « Prouver une propriété pour tout entier $n$ à l'aide d'un raisonnement par récurrence. » et la proposition C : « Justifier une limite par un théorème ou par la définition. ».`,
    r`**Étape 1 — Remplacer n par n plus 1.**
On sait que $u_n=2n+1$ pour tout entier $n$. Pour obtenir le terme de rang $n+1$, on remplace $n$ par $n+1$ dans l'expression.

**Étape 2 — Calculer et réduire.**
On obtient $u_{n+1}=2(n+1)+1=2n+2+1=2n+3$.

**Étape 3 — Vérifier.**
Pour $n=0$, on a $u_1=2\times0+3=3$, ce qui correspond à $u_0=1$ puis $u_1=2\times1+1=3$. Pour $n=3$, on obtient $u_4=9$, ce qui correspond à $2\times4+1=9$.

> **Conclusion.** L'expression du terme suivant est $\boxed{2n+3}$.`,
    r`**Étape 1 — Étudier la valeur absolue.**
Pour $n\geq1$, on a $|u_n|=\left|\dfrac{(-1)^n}{n}\right|=\dfrac1n$. Comme $\dfrac1n$ devient aussi petit que l'on veut lorsque $n$ grandit, $|u_n|$ tend vers $0$.

**Étape 2 — En déduire la limite.**
Dire que $|u_n|$ devient arbitrairement petit signifie que $u_n$ devient arbitrairement proche de $0$. La suite converge donc vers $0$, même si ses termes changent alternativement de signe.

**Étape 3 — Éliminer les autres propositions.**
La suite ne converge pas vers $1$ car les termes de rang impair sont négatifs et proches de $0$ par valeurs négatives. Elle ne diverge pas vers $+\infty$ car ses termes restent entre $-1$ et $1$. Elle n'est pas constante. La bonne réponse est la proposition C.

> **Conclusion.** La bonne réponse est la proposition C : « Elle converge vers $0$. ».`,
    r`**Étape 1 — Écrire l'inégalité demandée.**
On cherche le plus petit entier $n\geq1$ tel que $\left|3+\dfrac2n-3\right|<0{,}05$, c'est-à-dire $\dfrac2n<0{,}05$.

**Étape 2 — Résoudre l'inégalité.**
Comme $n>0$ et $0{,}05>0$, on peut multiplier par $n$ puis diviser : $2<0{,}05n$, soit $n>\dfrac{2}{0{,}05}=40$.

**Étape 3 — Conclure et vérifier.**
Le plus petit entier strictement supérieur à $40$ est $41$. Pour $n=40$, on a $\dfrac2{40}=0{,}05$, ce qui ne convient pas strictement. Pour $n=41$, on a $\dfrac2{41}\approx0{,}0488<0{,}05$.

> **Conclusion.** La plus petite valeur de $n$ est $\boxed{41}$.`,
    r`**Étape 1 — Comprendre le rôle d'une forme indéterminée.**
Une forme indéterminée apparaît lorsque les théorèmes généraux sur les opérations ne permettent pas de décider la limite. Par exemple, si $u_n=n$ et $v_n=n$, on ne peut pas conclure directement pour $u_n-v_n$ à partir des limites de $u_n$ et $v_n$.

**Étape 2 — Montrer que la limite peut exister.**
Dans cet exemple, $u_n-v_n=0$ pour tout $n$, donc la suite différence converge vers $0$. Si l'on prend $u_n=n+1$ et $v_n=n$, alors $u_n-v_n=1$ et la suite converge vers $1$. Si l'on prend $u_n=n^2$ et $v_n=n$, alors $u_n-v_n=n(n-1)$ diverge vers $+\infty$.

**Étape 3 — Conclure.**
Une forme indéterminée est donc un signal qui oblige à transformer l'expression, pas une preuve d'absence de limite.

> **Conclusion.** La réponse est « non » : une forme indéterminée comme $\infty-\infty$ ne permet pas de conclure directement, mais la suite peut très bien avoir une limite.`,
    r`**Étape 1 — Vérifier la première proposition.**
Si $(u_n)$ converge vers $L$ et si $f$ est continue en $L$, alors $f(u_n)$ converge vers $f(L)$. Or $u_{n+1}=f(u_n)$ et $(u_{n+1})$ converge aussi vers $L$. On obtient donc $L=f(L)$. La proposition A est vraie.

**Étape 2 — Vérifier la troisième proposition.**
L'équation $L=f(L)$ se résout sur la limite éventuelle. Elle donne des candidats pour la limite, mais elle ne dit pas si la suite converge réellement. La proposition C est vraie.

**Étape 3 — Réfuter B et D.**
Écrire $L=f(L)$ suppose que $L$ est la limite de la suite : il faut donc avoir démontré la convergence auparavant. B est fausse. De plus, une suite récurrente peut ne pas converger vers toutes les solutions de $L=f(L)$ : par exemple $u_{n+1}=\sqrt{u_n}$ avec $u_0=4$ converge vers $1$, bien que $0$ vérifie aussi $L=\sqrt L$. D est fausse. Les bonnes réponses sont A et C.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Si $(u_n)$ converge vers $L$ et si $f$ est continue en $L$, alors $L=f(L)$. » et la proposition C : « L'équation $L=f(L)$ permet de trouver les limites éventuelles, mais pas de prouver l'existence de la limite. ».`,
    r`**Étape 1 — Mettre les deux quantités au même dénominateur.**
On a $1=\dfrac{n+1}{n+1}$. Donc
$$1-u_n=\dfrac{n+1}{n+1}-\dfrac{n}{n+1}.$$

**Étape 2 — Soustraire les numérateurs.**
On obtient $1-u_n=\dfrac{n+1-n}{n+1}=\dfrac{1}{n+1}$.

**Étape 3 — Vérifier.**
Pour $n=0$, on a $u_0=0$ et $1-u_0=1$, ce que donne aussi $\dfrac{1}{0+1}=1$. Pour $n=3$, on a $u_3=\dfrac34$ et $1-u_3=\dfrac14=\dfrac{1}{3+1}$. L'écart à $1$ tend vers $0$, ce qui suggère que la suite converge vers $1$.

> **Conclusion.** L'expression de l'écart est $\boxed{1/(n+1)}$.`,
    r`**Étape 1 — Nier le quantificateur universel.**
La négation de « pour tout $n\geq n_0$, $P(n)$ » est « il existe $n\geq n_0$ tel que non $P(n)$ ». Le « pour tout » devient donc « il existe ».

**Étape 2 — Nier l'inégalité.**
La négation de $u_n\leq M$ est $u_n>M$. Il faut faire attention : la négation d'une inégalité large est une inégalité stricte dans l'autre sens.

**Étape 3 — Assembler et éliminer les autres propositions.**
La négation est donc « $\exists n\geq n_0,\ u_n>M$ ». Les propositions A et C conservent le quantificateur universel, et B conserve l'inégalité initiale. La bonne réponse est la proposition D.

> **Conclusion.** La bonne réponse est la proposition D : « $\exists n\geq n_0,\ u_n>M$ ».`,
    r`**Étape 1 — Écrire l'inégalité.**
On cherche les entiers $n\geq0$ tels que $\dfrac{1}{2^n}>0{,}01$. Comme $2^n>0$, cette inégalité équivaut à $2^n<100$.

**Étape 2 — Encadrer 100 par des puissances de 2.**
On a $2^6=64<100$ et $2^7=128>100$. Ainsi les entiers $n$ qui conviennent vérifient $n\leq6$.

**Étape 3 — Compter les termes.**
Les indices possibles sont $0$, $1$, $2$, $3$, $4$, $5$ et $6$, soit $7$ termes. Le terme $u_7=\dfrac1{128}\approx0{,}0078$ est déjà inférieur à $0{,}01$.

> **Conclusion.** Le nombre de termes strictement supérieurs à $0{,}01$ est $\boxed{7}$.`,
    r`**Étape 1 — Analyser l'effet d'une modification finie.**
La limite d'une suite ne dépend que du comportement de ses termes pour des indices arbitrairement grands. Modifier un nombre fini de termes ne change donc pas ce comportement à partir d'un certain rang.

**Étape 2 — Justifier avec la définition.**
Si $(u_n)$ converge vers $L$ et si l'on modifie les termes jusqu'au rang $N$, alors pour tout $n>N$ les termes restent inchangés. Comme la convergence ne dépend que des termes de rang assez grand, la suite modifiée converge encore vers $L$.

**Étape 3 — Conclure.**
Les premiers termes peuvent changer la valeur de certains termes ou la monotonie globale, mais pas la limite éventuelle. La réponse est donc négative.

> **Conclusion.** La réponse est « non » : modifier un nombre fini de termes initiaux ne change pas la limite éventuelle de la suite.`,
    r`**Étape 1 — Réfuter A.**
Le calcul des cinq premiers termes ne prouve rien pour les termes suivants. Par exemple, une suite peut augmenter sur ses cinq premiers termes puis diminuer ensuite. A ne justifie pas la croissance.

**Étape 2 — Vérifier B et C.**
Exhiber un réel $M$ tel que $u_n\leq M$ pour tout $n\geq n_0$ est exactement la définition d'une suite majorée : B est correcte. Encadrer une suite entre deux suites qui convergent vers la même limite permet d'appliquer le théorème des gendarmes et de conclure que la suite converge : C est correcte.

**Étape 3 — Réfuter D.**
Une forme indéterminée ne prouve pas la divergence : elle indique seulement que les théorèmes usuels ne s'appliquent pas directement. D est fausse. Les bonnes réponses sont B et C.

> **Conclusion.** Les bonnes réponses sont la proposition B : « Pour montrer qu'une suite est majorée, on exhibe un réel $M$ tel que $u_n\leq M$ pour tout $n\geq n_0$. » et la proposition C : « Pour montrer qu'une suite converge, on l'encadre entre deux suites qui convergent vers la même limite. ».`,
    r`**Étape 1 — Mettre u_n et 3 au même dénominateur.**
On a $3=\dfrac{3(n+1)}{n+1}=\dfrac{3n+3}{n+1}$. Donc
$$u_n-3=\dfrac{3n+2}{n+1}-\dfrac{3n+3}{n+1}.$$

**Étape 2 — Soustraire les numérateurs.**
On obtient $u_n-3=\dfrac{3n+2-3n-3}{n+1}=\dfrac{-1}{n+1}$.

**Étape 3 — Vérifier.**
Pour $n=0$, on a $u_0=2$ et $u_0-3=-1$, ce qui correspond à $\dfrac{-1}{1}=-1$. Pour $n=1$, on a $u_1=\dfrac52=2{,}5$ et $u_1-3=-0{,}5=\dfrac{-1}{2}$. L'écart à $3$ tend vers $0$.

> **Conclusion.** L'expression de l'écart est $\boxed{-1/(n+1)}$.`,
    r`**Étape 1 — Étudier les termes de rang pair.**
Si $n$ est pair, alors $(-1)^n=1$ et $u_n=1+\dfrac1n$. Lorsque $n$ est pair et grandit, ces termes se rapprochent de $1$.

**Étape 2 — Étudier les termes de rang impair.**
Si $n$ est impair, alors $(-1)^n=-1$ et $u_n=-1+\dfrac1n$. Lorsque $n$ est impair et grandit, ces termes se rapprochent de $-1$.

**Étape 3 — Conclure à l'absence de limite.**
La suite possède donc une sous-suite qui tend vers $1$ et une autre qui tend vers $-1$. Elle ne peut pas converger vers un même réel $L$ : aucune des valeurs $1$, $0$ ou être constante ne convient. La bonne réponse est la proposition A.

> **Conclusion.** La bonne réponse est la proposition A : « La suite n'a pas de limite. ».`,
    r`**Étape 1 — Former u_n moins 0,9.**
On a
$$u_n-0{,}9=\dfrac{n-1}{n+2}-\dfrac{9}{10}=\dfrac{10(n-1)-9(n+2)}{10(n+2)}=\dfrac{n-28}{10(n+2)}.$$

**Étape 2 — Étudier le signe.**
Comme $n\geq0$, le dénominateur $10(n+2)$ est strictement positif. Le signe de $u_n-0{,}9$ est donc celui de $n-28$. Ainsi $u_n<0{,}9$ équivaut à $n-28<0$, c'est-à-dire $n<28$.

**Étape 3 — Compter les termes.**
Les entiers $n\geq0$ strictement inférieurs à $28$ sont $0,1,\ldots,27$, soit $28$ termes. Pour $n=28$, on a $u_{28}=\dfrac{27}{30}=0{,}9$, qui n'est pas strictement inférieur à $0{,}9$.

> **Conclusion.** Le nombre de termes strictement inférieurs à $0{,}9$ est $\boxed{28}$.`,
    r`**Étape 1 — Rappeler le théorème de convergence monotone.**
Toute suite réelle croissante et majorée converge vers un réel. Toute suite décroissante et minorée converge également. C'est l'un des théorèmes centraux du chapitre.

**Étape 2 — Appliquer à l'hypothèse.**
L'énoncé suppose que $(u_n)$ est croissante et majorée. Les hypothèses du théorème sont donc réunies : la suite converge vers un réel $L$.

**Étape 3 — Conclure.**
On peut affirmer la convergence sans connaître la valeur de $L$. Le théorème garantit l'existence de la limite, pas sa valeur exacte.

> **Conclusion.** La réponse est « oui » : une suite croissante et majorée converge d'après le théorème de convergence monotone.`,
    r`**Étape 1 — Vérifier A et D.**
Toute suite convergente est bornée : ses termes sont proches de sa limite à partir d'un certain rang, et les premiers termes, en nombre fini, sont bornés eux aussi. A est vraie. Par contraposée, si une suite n'est pas bornée, elle ne peut pas converger : elle diverge. D est vraie.

**Étape 2 — Vérifier C.**
Si une suite croissante n'est pas majorée, alors pour tout réel $M$, il existe un rang à partir duquel $u_n>M$. Comme elle est croissante, elle reste ensuite au-dessus de $M$, donc elle diverge vers $+\infty$. C est vraie.

**Étape 3 — Réfuter B.**
La suite $u_n=(-1)^n$ est bornée par $1$, mais elle alterne entre $-1$ et $1$ et n'a pas de limite. B est fausse. Les bonnes réponses sont A, C et D.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Toute suite convergente est bornée. », la proposition C : « Si une suite est croissante et non majorée, alors elle diverge vers $+\infty$. » et la proposition D : « Si une suite n'est pas bornée, alors elle diverge. ».`,
    r`**Étape 1 — Mettre 2 au même dénominateur.**
On a $2=\dfrac{2(n+1)}{n+1}=\dfrac{2n+2}{n+1}$. Donc
$$u_n-2=\dfrac{2n+5}{n+1}-\dfrac{2n+2}{n+1}.$$

**Étape 2 — Soustraire les numérateurs.**
On obtient $u_n-2=\dfrac{2n+5-2n-2}{n+1}=\dfrac{3}{n+1}$.

**Étape 3 — Vérifier.**
Pour $n=0$, on a $u_0=5$ et $u_0-2=3=\dfrac{3}{0+1}$. Pour $n=2$, on a $u_2=\dfrac93=3$ et $u_2-2=1=\dfrac{3}{3}$. L'écart à $2$ tend vers $0$, ce qui suggère que la suite converge vers $2$.

> **Conclusion.** L'expression de l'écart est $\boxed{3/(n+1)}$.`,
  ],
  "tle-suites-limites-p1-s0": [
    r`**Étape 1 — Identifier le mode de définition.**
La suite est donnée par une formule explicite : $u_n=3n-2$ pour tout entier $n\geq0$. Pour calculer un terme, on remplace $n$ par son indice.

**Étape 2 — Remplacer n par 4.**
On obtient $u_4=3\times4-2=12-2=10$.

**Étape 3 — Éliminer les autres propositions.**
La valeur $8$ correspondrait à $3\times3-1$ ou à une erreur de calcul, $12$ à $3\times4$ sans retrancher $2$, et $9$ à $3\times4-3$. Seule la valeur $10$ est exacte. La bonne réponse est la proposition B.

> **Conclusion.** La bonne réponse est la proposition B : « $10$ ».`,
    r`**Étape 1 — Calculer u_1.**
La suite est définie par $u_0=2$ et $u_{n+1}=3u_n-1$. Pour $n=0$, on obtient $u_1=3u_0-1=3\times2-1=5$.

**Étape 2 — Calculer u_2 puis u_3.**
Pour $n=1$, on a $u_2=3u_1-1=3\times5-1=14$. Pour $n=2$, on a $u_3=3u_2-1=3\times14-1=41$.

**Étape 3 — Vérifier.**
Chaque terme est bien obtenu à partir du précédent par la même relation. On peut aussi écrire la liste $2$, $5$, $14$, $41$ : le terme d'indice $3$ est bien $41$.

> **Conclusion.** La valeur de $u_3$ est $\boxed{41}$.`,
    r`**Étape 1 — Définir une suite.**
Une suite réelle $(u_n)$ est une fonction définie sur une partie de $\mathbb{N}$ de la forme $\{n\in\mathbb{N}\mid n\geq n_0\}$. Chaque entier $n$ est un indice et $u_n$ est le terme de rang $n$.

**Étape 2 — Montrer que l'ensemble des valeurs ne suffit pas.**
L'ensemble $\{u_n\mid n\geq n_0\}$ oublie les indices et les répétitions. Par exemple, les suites $u_n=(-1)^n$ et $v_n=(-1)^{n+1}$ ont le même ensemble de valeurs $\{-1;1\}$, mais $u_0=1$ et $v_0=-1$ : elles ne sont pas égales.

**Étape 3 — Conclure.**
Une suite est déterminée par l'ordre de ses termes, pas seulement par l'ensemble des valeurs prises. On ne peut donc pas identifier les deux notions.

> **Conclusion.** La réponse est « non » : une suite $(u_n)$ n'est pas l'ensemble $\{u_n\mid n\geq n_0\}$ de ses valeurs.`,
    r`**Étape 1 — Calculer u_0 et u_1.**
La formule est $u_n=n^2+1$. Pour $n=0$, $u_0=0^2+1=1$ : A est vraie. Pour $n=1$, $u_1=1^2+1=2$ : B est vraie.

**Étape 2 — Calculer u_2 et u_3.**
Pour $n=2$, $u_2=2^2+1=5$ : C est vraie. Pour $n=3$, $u_3=3^2+1=10$, et non $8$ : D est fausse.

**Étape 3 — Conclure.**
Les bonnes réponses sont A, B et C.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $u_0=1$ », la proposition B : « $u_1=2$ » et la proposition C : « $u_2=5$ ».`,
    r`**Étape 1 — Remplacer n par n plus 1.**
Pour tout $n\in\mathbb{N}$, on a $u_n=4n-1$. Le terme suivant est obtenu en remplaçant $n$ par $n+1$ : $u_{n+1}=4(n+1)-1$.

**Étape 2 — Développer et réduire.**
On obtient $u_{n+1}=4n+4-1=4n+3$.

**Étape 3 — Vérifier.**
Pour $n=0$, la formule donne $u_1=3$, ce qui correspond à $u_0=-1$ puis $u_1=4\times1-1=3$. Pour $n=2$, elle donne $u_3=11$, ce qui correspond à $4\times3-1=11$.

> **Conclusion.** L'expression du terme suivant est $\boxed{4n+3}$.`,
    r`**Étape 1 — Calculer u_1.**
La relation est $u_{n+1}=u_n+2n+3$ avec $u_0=1$. Pour $n=0$, on obtient $u_1=u_0+2\times0+3=1+3=4$.

**Étape 2 — Calculer u_2.**
Pour $n=1$, on obtient $u_2=u_1+2\times1+3=4+2+3=9$.

**Étape 3 — Éliminer les autres propositions.**
La valeur $7$ oublierait le terme $2n$ pour $n=1$, $8$ correspondrait à $u_1+4$ et $11$ à une erreur d'indice. Seule la valeur $9$ est exacte. La bonne réponse est la proposition C.

> **Conclusion.** La bonne réponse est la proposition C : « $9$ ».`,
    r`**Étape 1 — Développer la somme.**
La somme $S_3=\sum_{k=0}^{3}\left(\dfrac12\right)^k$ comporte les termes pour $k=0$, $1$, $2$ et $3$. Donc
$$S_3=1+\dfrac12+\dfrac14+\dfrac18.$$

**Étape 2 — Mettre au même dénominateur.**
Le dénominateur commun est $8$ : $S_3=\dfrac88+\dfrac48+\dfrac28+\dfrac18=\dfrac{8+4+2+1}{8}=\dfrac{15}{8}$.

**Étape 3 — Écrire en décimal.**
On a $\dfrac{15}{8}=1{,}875$. On peut vérifier que $S_2=1+\dfrac12+\dfrac14=1{,}75$ et que l'on ajoute bien $\dfrac18=0{,}125$.

> **Conclusion.** La valeur de $S_3$ est $\boxed{1.875}$.`,
    r`**Étape 1 — Distinguer suite et ensemble de valeurs.**
Deux suites sont égales si elles ont le même ensemble d'indices et si $u_n=v_n$ pour tout $n$. Avoir le même ensemble de valeurs est une condition beaucoup plus faible.

**Étape 2 — Construire un exemple.**
Pour $n\in\mathbb{N}$, posons $u_n=(-1)^n$ et $v_n=(-1)^{n+1}$. La suite $(u_n)$ prend alternativement les valeurs $1$ et $-1$, et il en va de même pour $(v_n)$. Leur ensemble de valeurs est donc dans les deux cas $\{-1;1\}$.

**Étape 3 — Montrer qu'elles sont différentes.**
En revanche, $u_0=1$ et $v_0=-1$, donc les deux suites ne sont pas égales terme à terme. Elles ont pourtant le même ensemble de valeurs.

> **Conclusion.** La réponse est « oui » : $u_n=(-1)^n$ et $v_n=(-1)^{n+1}$ ont le même ensemble de valeurs $\{-1;1\}$ sans être égales.`,
    r`**Étape 1 — Calculer u_1, u_2 et u_3.**
$u_1=2u_0+1=2\times3+1=7$ : A est vraie. $u_2=2u_1+1=2\times7+1=15$ : B est vraie. $u_3=2u_2+1=2\times15+1=31$ : C est vraie.

**Étape 2 — Calculer u_4.**
$u_4=2u_3+1=2\times31+1=63$, et non $61$. D est fausse.

**Étape 3 — Conclure.**
Les bonnes réponses sont A, B et C.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $u_1=7$ », la proposition B : « $u_2=15$ » et la proposition C : « $u_3=31$ ».`,
    r`**Étape 1 — Remplacer n par n plus 1.**
On a $u_n=\dfrac{2n+1}{n+3}$. Donc
$$u_{n+1}=\dfrac{2(n+1)+1}{(n+1)+3}.$$

**Étape 2 — Simplifier le numérateur et le dénominateur.**
Le numérateur vaut $2n+2+1=2n+3$ et le dénominateur vaut $n+1+3=n+4$. Ainsi $u_{n+1}=\dfrac{2n+3}{n+4}$.

**Étape 3 — Vérifier.**
Pour $n=0$, on obtient $u_1=\dfrac{2\times0+3}{0+4}=\dfrac34$. Or $u_0=\dfrac13$, et la formule directe pour $n=1$ donne $u_1=\dfrac{2+1}{1+3}=\dfrac34$. Le calcul est cohérent.

> **Conclusion.** L'expression du terme suivant est $\boxed{(2n+3)/(n+4)}$.`,
    r`**Étape 1 — Développer la somme.**
La somme $S_4=\sum_{k=1}^{4}2k$ comporte les termes pour $k=1$, $2$, $3$ et $4$ :
$$S_4=2\times1+2\times2+2\times3+2\times4.$$

**Étape 2 — Calculer chaque terme puis additionner.**
On obtient $S_4=2+4+6+8=20$.

**Étape 3 — Éliminer les autres propositions.**
La valeur $10$ correspondrait à la moitié de la somme, $16$ à l'oubli du dernier terme $8$, et $18$ à une erreur d'addition. Seule la valeur $20$ est exacte. La bonne réponse est la proposition D.

> **Conclusion.** La bonne réponse est la proposition D : « $20$ ».`,
    r`**Étape 1 — Utiliser la relation de récurrence.**
La suite vérifie $u_{n+2}=u_{n+1}+u_n$ avec $u_0=0$ et $u_1=1$. Chaque nouveau terme est la somme des deux précédents.

**Étape 2 — Calculer les termes jusqu'à u_6.**
$u_2=u_1+u_0=1+0=1$ ; $u_3=u_2+u_1=1+1=2$ ; $u_4=u_3+u_2=2+1=3$ ; $u_5=u_4+u_3=3+2=5$ ; $u_6=u_5+u_4=5+3=8$.

**Étape 3 — Vérifier.**
La liste des premiers termes est $0$, $1$, $1$, $2$, $3$, $5$, $8$. Le terme d'indice $6$ est bien le septième terme de cette liste, et il vaut $8$.

> **Conclusion.** La valeur de $u_6$ est $\boxed{8}$.`,
    r`**Étape 1 — Calculer les premiers termes de chaque suite.**
Pour $(u_n)$, on a $u_0=(-1)^0=1$, $u_1=(-1)^1=-1$, $u_2=1$, etc. L'ensemble des valeurs prises est $\{-1;1\}$. Pour $(v_n)$, on a $v_0=(-1)^1=-1$, $v_1=(-1)^2=1$, $v_2=-1$, etc. L'ensemble des valeurs prises est aussi $\{-1;1\}$.

**Étape 2 — Comparer les ensembles.**
Les deux suites prennent exactement les mêmes valeurs, $1$ et $-1$, éventuellement dans un ordre différent. Leurs ensembles de valeurs sont donc égaux.

**Étape 3 — Conclure.**
La réponse est affirmative, même si les deux suites ne sont pas égales terme à terme : $u_0=1$ alors que $v_0=-1$.

> **Conclusion.** La réponse est « oui » : les deux suites ont le même ensemble de valeurs $\{-1;1\}$.`,
    r`**Étape 1 — Calculer S_0, S_1 et S_2.**
$S_0=3^0=1$ : A est vraie. $S_1=3^0+3^1=1+3=4$ : B est vraie. $S_2=1+3+9=13$ : C est vraie.

**Étape 2 — Calculer S_3.**
$S_3=S_2+3^3=13+27=40$, et non $39$. D est fausse.

**Étape 3 — Conclure.**
On peut aussi calculer directement $S_3=1+3+9+27=40$, ce qui confirme que la proposition D est fausse. Les bonnes réponses sont A, B et C.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $S_0=1$ », la proposition B : « $S_1=4$ » et la proposition C : « $S_2=13$ ».`,
    r`**Étape 1 — Développer les premiers cas.**
Pour $n=0$, $S_0=1=(0+1)^2$. Pour $n=1$, $S_1=1+3=4=(1+1)^2$. Pour $n=2$, $S_2=1+3+5=9=(2+1)^2$. La somme des $n+1$ premiers nombres impairs semble donc égale à $(n+1)^2$.

**Étape 2 — Démontrer la formule.**
On peut procéder par récurrence. La propriété est vraie au rang $0$. Si $S_n=(n+1)^2$, alors
$$S_{n+1}=S_n+2(n+1)+1=(n+1)^2+2(n+1)+1=(n+2)^2.$$
La propriété est donc vraie pour tout $n\in\mathbb{N}$.

**Étape 3 — Vérifier.**
Pour $n=4$, la formule donne $S_4=25$, ce qui correspond à $1+3+5+7+9=25$.

> **Conclusion.** L'expression de la somme est $\boxed{(n+1)^2}$.`,
    r`**Étape 1 — Calculer les premiers termes.**
On a $u_0=1$ et $u_1=2$. Ensuite $u_2=2u_1-u_0=2\times2-1=3$, $u_3=2u_2-u_1=2\times3-2=4$ et $u_4=2u_3-u_2=2\times4-3=5$. La suite semble être $u_n=n+1$.

**Étape 2 — Démontrer la formule.**
Vérifions par récurrence la propriété $u_n=n+1$. Elle est vraie pour $n=0$ et $n=1$. Si elle est vraie aux rangs $n$ et $n+1$, alors
$$u_{n+2}=2u_{n+1}-u_n=2(n+2)-(n+1)=n+3=(n+2)+1.$$
La propriété se transmet donc à tous les rangs.

**Étape 3 — Éliminer les autres propositions.**
$u_n=2n$ donnerait $u_0=0\neq1$, $u_n=n^2+1$ donnerait $u_1=2$ mais $u_2=5\neq3$, et $u_n=2^n$ donnerait $u_2=4\neq3$. Seule la proposition A convient.

> **Conclusion.** La bonne réponse est la proposition A : « $u_n=n+1$ ».`,
    r`**Étape 1 — Utiliser la formule de la somme géométrique.**
Pour $n\in\mathbb{N}$,
$$S_n=\sum_{k=0}^{n}\left(\dfrac13\right)^k=\dfrac{1-\left(\dfrac13\right)^{n+1}}{1-\dfrac13}=\dfrac32\left(1-\left(\dfrac13\right)^{n+1}\right).$$

**Étape 2 — Traduire l'inégalité.**
On cherche $S_n>1{,}49$, soit $\dfrac32\left(1-\left(\dfrac13\right)^{n+1}\right)>1{,}49$. En divisant par $\dfrac32$, cela donne $1-\left(\dfrac13\right)^{n+1}>\dfrac{2{,}98}{3}$, soit $\left(\dfrac13\right)^{n+1}<1-\dfrac{2{,}98}{3}=\dfrac{0{,}02}{3}=\dfrac{1}{150}$.

**Étape 3 — Trouver le plus petit entier.**
Cette inégalité équivaut à $3^{n+1}>150$. Or $3^4=81$ et $3^5=243$, donc $n+1\geq5$, soit $n\geq4$. On vérifie que $S_3=\dfrac{40}{27}\approx1{,}481<1{,}49$ et $S_4=S_3+\dfrac1{81}=\dfrac{121}{81}\approx1{,}494>1{,}49$.

> **Conclusion.** La plus petite valeur de $n$ est $\boxed{4}$.`,
    r`**Étape 1 — Comprendre le rôle des données.**
Pour définir une suite par récurrence, on donne un premier terme $u_0$ et une relation qui permet de calculer chaque terme à partir du précédent : $u_{n+1}=f(u_n)$.

**Étape 2 — Montrer que les termes sont déterminés de proche en proche.**
Le premier terme $u_0$ est connu. La relation donne ensuite $u_1=f(u_0)$, puis $u_2=f(u_1)$, puis $u_3=f(u_2)$, et ainsi de suite. Aucun choix n'intervient à aucune étape.

**Étape 3 — Conclure.**
La suite est donc entièrement déterminée par la donnée de $u_0$ et de $f$. La réponse est affirmative.

> **Conclusion.** La réponse est « oui » : la donnée de $u_0$ et de la relation $u_{n+1}=f(u_n)$ détermine tous les termes de la suite.`,
    r`**Étape 1 — Vérifier A et B.**
$u_0=0^2-3\times0+2=2$ : A est vraie. $u_1=1-3+2=0$ et $u_2=4-6+2=0$ : B est vraie.

**Étape 2 — Vérifier C.**
On résout $u_n=2$, soit $n^2-3n+2=2$, c'est-à-dire $n^2-3n=0$, ou encore $n(n-3)=0$. Les seules solutions sont $n=0$ et $n=3$. La proposition C est vraie.

**Étape 3 — Réfuter D.**
$u_4=4^2-3\times4+2=16-12+2=6$, et non $4$. D est fausse. Les bonnes réponses sont A, B et C.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $u_0=2$ », la proposition B : « $u_1=u_2=0$ » et la proposition C : « La suite prend la valeur $2$ pour exactement deux indices : $n=0$ et $n=3$. ».`,
    r`**Étape 1 — Chercher un point fixe.**
On cherche un réel $c$ tel que $c=3c-1$. Cette équation donne $2c=1$, soit $c=\dfrac12$. Posons alors $w_n=u_n-\dfrac12$.

**Étape 2 — Montrer que w_n est géométrique.**
On a
$$w_{n+1}=u_{n+1}-\dfrac12=3u_n-1-\dfrac12=3u_n-\dfrac32=3\left(u_n-\dfrac12\right)=3w_n.$$
La suite $(w_n)$ est donc géométrique de raison $3$ et de premier terme $w_0=u_0-\dfrac12=2-\dfrac12=\dfrac32$.

**Étape 3 — Exprimer w_n puis u_n.**
Ainsi $w_n=w_0\times3^n=\dfrac32\times3^n=\dfrac{3^{n+1}}{2}$, et donc $u_n=w_n+\dfrac12=\dfrac{3^{n+1}+1}{2}$. On vérifie $u_0=\dfrac{3+1}{2}=2$, $u_1=\dfrac{9+1}{2}=5$ et $u_2=\dfrac{27+1}{2}=14$.

> **Conclusion.** L'expression explicite de la suite est $\boxed{(3^{(n+1)}+1)/2}$.`,
  ],
  "tle-suites-limites-p1-s1": [
    r`**Étape 1 — Calculer la différence.**
Pour tout $n\in\mathbb{N}$,
$$u_{n+1}-u_n=(n+1)^2-n^2=(n^2+2n+1)-n^2=2n+1.$$

**Étape 2 — Étudier le signe.**
Comme $n\geq0$, on a $2n+1\geq1>0$. Ainsi $u_{n+1}-u_n>0$ pour tout $n$, donc $u_{n+1}>u_n$ : la suite est strictement croissante.

**Étape 3 — Éliminer les autres propositions.**
La suite n'est ni décroissante, ni constante, et elle est bien monotone puisqu'elle est croissante. La bonne réponse est la proposition B.

> **Conclusion.** La bonne réponse est la proposition B : « Elle est strictement croissante. ».`,
    r`**Étape 1 — Exprimer u_{n+1}.**
On a $u_n=3-2n$ pour tout $n\in\mathbb{N}$. En remplaçant $n$ par $n+1$, on obtient $u_{n+1}=3-2(n+1)=3-2n-2=1-2n$.

**Étape 2 — Calculer la différence.**
On soustrait :
$$u_{n+1}-u_n=(1-2n)-(3-2n)=1-2n-3+2n=-2.$$

**Étape 3 — Vérifier.**
La différence est constante et égale à $-2$, donc strictement négative : la suite est strictement décroissante. Pour $n=0$, $u_0=3$ et $u_1=1$, et $1-3=-2$, ce qui confirme le calcul.

> **Conclusion.** La différence vaut $\boxed{-2}$.`,
    r`**Étape 1 — Calculer la différence de deux termes consécutifs.**
La suite est définie par $u_n=n$. Pour tout $n\in\mathbb{N}$,
$$u_{n+1}-u_n=(n+1)-n=1.$$

**Étape 2 — Étudier le signe.**
La différence est égale à $1$, qui est strictement positif. On a donc $u_{n+1}>u_n$ pour tout entier $n\geq0$.

**Étape 3 — Conclure.**
Par définition, la suite $(u_n)$ est strictement croissante. On peut le vérifier sur les premiers termes : $u_0=0$, $u_1=1$, $u_2=2$, qui augmentent bien à chaque rang.

> **Conclusion.** La réponse est « oui » : $u_{n+1}-u_n=1>0$ pour tout $n\in\mathbb{N}$, donc la suite est strictement croissante.`,
    r`**Étape 1 — Calculer la différence.**
On a $u_n=2n+1$, donc $u_{n+1}=2(n+1)+1=2n+3$. Ainsi
$$u_{n+1}-u_n=(2n+3)-(2n+1)=2.$$
La proposition A est vraie.

**Étape 2 — En déduire le sens de variation.**
Comme $u_{n+1}-u_n=2>0$ pour tout $n\in\mathbb{N}$, on a $u_{n+1}>u_n$ : la suite est strictement croissante. La proposition B est vraie.

**Étape 3 — Éliminer C et D.**
La différence n'est jamais nulle, donc la suite n'est pas constante : C est fausse. Elle est croissante et non décroissante : D est fausse. Les bonnes réponses sont A et B.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $u_{n+1}-u_n=2$ » et la proposition B : « La suite est strictement croissante. ».`,
    r`**Étape 1 — Remplacer n par n plus 1.**
On sait que $u_n=n^2$. Le terme suivant est
$$u_{n+1}=(n+1)^2=n^2+2n+1.$$

**Étape 2 — Soustraire u_n.**
On obtient
$$u_{n+1}-u_n=(n^2+2n+1)-n^2=2n+1.$$

**Étape 3 — Vérifier.**
Pour $n=0$, la formule donne $u_1-u_0=1$, ce qui correspond à $1^2-0^2=1$. Pour $n=1$, elle donne $u_2-u_1=3$, ce qui correspond à $4-1=3$. Comme $2n+1>0$ pour tout $n\geq0$, la suite est de plus strictement croissante.

> **Conclusion.** L'expression de la différence est $\boxed{2n+1}$.`,
    r`**Étape 1 — Vérifier la positivité des termes.**
Pour tout $n\in\mathbb{N}$, $u_n=\left(\dfrac12\right)^n>0$. On peut donc comparer le quotient $u_{n+1}/u_n$ à $1$.

**Étape 2 — Calculer le quotient.**
On a
$$\dfrac{u_{n+1}}{u_n}=\dfrac{\left(\dfrac12\right)^{n+1}}{\left(\dfrac12\right)^n}=\dfrac12<1.$$
Comme $u_n>0$, l'inégalité $u_{n+1}/u_n<1$ équivaut à $u_{n+1}<u_n$. La suite est donc strictement décroissante.

**Étape 3 — Éliminer les autres propositions.**
Les premiers termes valent $u_0=1$, $u_1=\dfrac12$, $u_2=\dfrac14$ : ils diminuent, donc la suite n'est ni croissante, ni constante, ni non monotone. La bonne réponse est la proposition C.

> **Conclusion.** La bonne réponse est la proposition C : « La suite est strictement décroissante. ».`,
    r`**Étape 1 — Calculer les termes utiles.**
La suite est définie par $u_n=2n^2-n$. Pour $n=2$, on obtient $u_2=2\times4-2=6$. Pour $n=3$, on obtient $u_3=2\times9-3=15$.

**Étape 2 — Calculer la différence demandée.**
Pour $n=2$, la différence vaut donc
$$u_{3}-u_{2}=15-6=9.$$

**Étape 3 — Vérifier par la formule générale.**
On peut aussi développer : $u_{n+1}-u_n=2(n+1)^2-(n+1)-(2n^2-n)=4n+1$. Pour $n=2$, cela donne $4\times2+1=9$, ce qui confirme le résultat.

> **Conclusion.** La différence vaut $\boxed{9}$.`,
    r`**Étape 1 — Comparer deux termes consécutifs.**
Pour tout $n\in\mathbb{N}$,
$$u_{n+1}-u_n=\left(\dfrac12\right)^{n+1}-\left(\dfrac12\right)^n=\left(\dfrac12\right)^n\left(\dfrac12-1\right)=-\left(\dfrac12\right)^{n+1}.$$

**Étape 2 — Étudier le signe.**
Comme $\left(\dfrac12\right)^{n+1}>0$, la différence $u_{n+1}-u_n$ est strictement négative pour tout $n$. Ainsi $u_{n+1}<u_n$ : la suite est strictement décroissante.

**Étape 3 — Vérifier.**
Les premiers termes sont $u_0=1$, $u_1=\dfrac12$, $u_2=\dfrac14$ : ils diminuent bien à chaque rang. La décroissance est donc confirmée.

> **Conclusion.** La réponse est « oui » : $u_{n+1}-u_n=-\left(\dfrac12\right)^{n+1}<0$, donc la suite est décroissante.`,
    r`**Étape 1 — Démontrer la formule de la différence.**
Pour $u_n=n^2$, on a
$$u_{n+1}-u_n=(n+1)^2-n^2=2n+1.$$
La proposition A est vraie.

**Étape 2 — Étudier le signe.**
Comme $n\geq0$, on a $2n+1\geq1>0$. Donc $u_{n+1}-u_n>0$ pour tout $n\in\mathbb{N}$ : la proposition B est vraie.

**Étape 3 — Conclure et éliminer D.**
La positivité de la différence signifie que $u_{n+1}>u_n$ pour tout $n$, donc la suite est strictement croissante : la proposition C est vraie. Elle n'est pas constante, car sa différence vaut $2n+1\neq0$ : D est fausse. Les bonnes réponses sont A, B et C.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $u_{n+1}-u_n=2n+1$ », la proposition B : « Pour tout $n\in\mathbb{N}$, $u_{n+1}-u_n>0$. » et la proposition C : « La suite est strictement croissante. ».`,
    r`**Étape 1 — Exprimer u_{n+1}.**
On a $u_n=\dfrac{n+1}{n+2}$. En remplaçant $n$ par $n+1$, on obtient
$$u_{n+1}=\dfrac{(n+1)+1}{(n+1)+2}=\dfrac{n+2}{n+3}.$$

**Étape 2 — Calculer la différence.**
On met au même dénominateur :
$$u_{n+1}-u_n=\dfrac{n+2}{n+3}-\dfrac{n+1}{n+2}=\dfrac{(n+2)^2-(n+1)(n+3)}{(n+3)(n+2)}.$$
Or $(n+2)^2=n^2+4n+4$ et $(n+1)(n+3)=n^2+4n+3$, donc le numérateur vaut $1$.

**Étape 3 — Conclure.**
Ainsi $u_{n+1}-u_n=\dfrac{1}{(n+2)(n+3)}$. Pour $n\geq0$, le dénominateur est strictement positif, donc la différence est strictement positive et la suite est strictement croissante.

> **Conclusion.** L'expression de la différence est $\boxed{1/((n+2)*(n+3))}$.`,
    r`**Étape 1 — Écarter le calcul des premiers termes.**
Calculer cinq termes et constater qu'ils augmentent ne prouve rien pour les termes suivants : une suite peut augmenter sur ses premiers rangs puis diminuer. La proposition A ne donne qu'une conjecture.

**Étape 2 — Écarter les critères incomplets.**
Avoir $u_1>u_0$ ne renseigne que sur les deux premiers termes : la proposition B est insuffisante pour conclure sur toute la suite. De plus, comparer le quotient $u_{n+1}/u_n$ à $1$ n'est valable que si tous les termes sont strictement positifs : la proposition C oublie cette condition.

**Étape 3 — Valider la méthode générale.**
Par définition, $(u_n)$ est croissante lorsque $u_{n+1}\geq u_n$ pour tout $n$, et strictement croissante lorsque $u_{n+1}>u_n$ pour tout $n$. Étudier le signe de la différence $u_{n+1}-u_n$ est donc toujours une méthode correcte. La bonne réponse est la proposition D.

> **Conclusion.** La bonne réponse est la proposition D : « Étudier le signe de $u_{n+1}-u_n$ pour tout entier $n$ concerné. ».`,
    r`**Étape 1 — Calculer la différence.**
Pour $u_n=n^2-3n$, on a
$$u_{n+1}-u_n=(n+1)^2-3(n+1)-(n^2-3n)=2n-2.$$

**Étape 2 — Résoudre l'inégalité.**
On cherche $n\in\mathbb{N}$ tel que $2n-2>20$. Cela équivaut à $2n>22$, soit $n>11$.

**Étape 3 — Trouver le plus petit entier.**
Le plus petit entier strictement supérieur à $11$ est $12$. Pour $n=11$, la différence vaut $2\times11-2=20$, qui n'est pas strictement supérieur à $20$. Pour $n=12$, elle vaut $22>20$, ce qui convient.

> **Conclusion.** La plus petite valeur de $n$ est $\boxed{12}$.`,
    r`**Étape 1 — Calculer les premiers termes.**
Pour $n=0$, $u_0=0+(-1)^0=1$. Pour $n=1$, $u_1=1+(-1)^1=0$. Pour $n=2$, $u_2=2+(-1)^2=3$.

**Étape 2 — Réfuter la croissance.**
On a $u_0=1$ et $u_1=0$, donc $u_1<u_0$. La suite n'est donc pas croissante.

**Étape 3 — Préciser le comportement.**
Plus généralement, $u_{n+1}-u_n=1+(-1)^{n+1}-(-1)^n=1-2(-1)^n$. Cette différence vaut $-1$ lorsque $n$ est pair et $3$ lorsque $n$ est impair : elle change de signe. La suite n'est donc pas monotone.

> **Conclusion.** La réponse est « non » : $u_1=0<u_0=1$, donc la suite n'est pas croissante.`,
    r`**Étape 1 — Vérifier la positivité.**
Pour $n\geq1$, le numérateur $n+1$ est strictement positif et le dénominateur $2^n$ aussi. Donc $u_n=\dfrac{n+1}{2^n}>0$ : la proposition A est vraie.

**Étape 2 — Calculer le quotient.**
On a
$$\dfrac{u_{n+1}}{u_n}=\dfrac{\dfrac{n+2}{2^{n+1}}}{\dfrac{n+1}{2^n}}=\dfrac{n+2}{2^{n+1}}\times\dfrac{2^n}{n+1}=\dfrac{n+2}{2(n+1)}.$$
La proposition B est vraie.

**Étape 3 — Comparer le quotient à 1.**
Pour $n\geq1$, on a $n+2<2n+2=2(n+1)$, donc $\dfrac{u_{n+1}}{u_n}<1$. Comme $u_n>0$, cela équivaut à $u_{n+1}<u_n$ : la suite est strictement décroissante. La proposition C est vraie et D est fausse. Les bonnes réponses sont A, B et C.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Pour tout $n\geq1$, $u_n>0$. », la proposition B : « $\dfrac{u_{n+1}}{u_n}=\dfrac{n+2}{2(n+1)}$ » et la proposition C : « La suite est strictement décroissante. ».`,
    r`**Étape 1 — Exprimer u_{n+1}.**
On a $u_n=\dfrac{2n+1}{n+3}$. Donc
$$u_{n+1}=\dfrac{2(n+1)+1}{(n+1)+3}=\dfrac{2n+3}{n+4}.$$

**Étape 2 — Calculer la différence.**
On met au même dénominateur :
$$u_{n+1}-u_n=\dfrac{2n+3}{n+4}-\dfrac{2n+1}{n+3}=\dfrac{(2n+3)(n+3)-(2n+1)(n+4)}{(n+4)(n+3)}.$$
Or $(2n+3)(n+3)=2n^2+9n+9$ et $(2n+1)(n+4)=2n^2+9n+4$, donc le numérateur vaut $5$.

**Étape 3 — Conclure.**
Ainsi $u_{n+1}-u_n=\dfrac{5}{(n+3)(n+4)}$. Pour $n\geq0$, le dénominateur est strictement positif, donc la différence est strictement positive et la suite est strictement croissante.

> **Conclusion.** L'expression de la différence est $\boxed{5/((n+3)*(n+4))}$.`,
    r`**Étape 1 — Reconnaître la condition suffisante.**
Par définition, une suite est strictement croissante si $u_{n+1}>u_n$ pour tout entier $n$ à partir du rang initial. La condition $u_{n+1}-u_n>0$ pour tout $n$ concerné est donc exactement le critère qui permet de l'affirmer. La proposition A est correcte.

**Étape 2 — Écarter les conditions trop faibles.**
La condition $u_{n+1}-u_n\geq0$ autorise l'égalité : elle caractérise la croissance au sens large, pas la stricte croissance. La proposition B ne suffit donc pas. De même, $u_1>u_0$ ne compare que deux termes et ne dit rien des suivants : la proposition C est insuffisante.

**Étape 3 — Écarter la majoration.**
Le fait qu'une suite soit majorée n'implique aucun sens de variation : la suite $u_n=(-1)^n$ est majorée par $1$ mais n'est pas croissante. La proposition D est fausse. La bonne réponse est la proposition A.

> **Conclusion.** La bonne réponse est la proposition A : « $u_{n+1}-u_n>0$ pour tout entier $n$ à partir du rang initial. ».`,
    r`**Étape 1 — Calculer la différence.**
Pour $u_n=n^3-3n$, on développe :
$$u_{n+1}-u_n=(n+1)^3-3(n+1)-(n^3-3n)=3n^2+3n-2.$$

**Étape 2 — Résoudre l'inégalité.**
On cherche $n\in\mathbb{N}$ tel que $3n^2+3n-2>30$, soit $3n^2+3n-32>0$. Pour $n=2$, cela donne $12+6-2=16$, qui ne convient pas. Pour $n=3$, cela donne $27+9-2=34>30$, ce qui convient.

**Étape 3 — Justifier la minimalité.**
La quantité $3n^2+3n-2$ est strictement croissante sur $\mathbb{N}$ : la différence entre les valeurs aux rangs $n+1$ et $n$ vaut $6n+6>0$. Elle reste donc supérieure à $30$ pour tout $n\geq3$. Le plus petit entier convenable est $3$.

> **Conclusion.** La plus petite valeur de $n$ est $\boxed{3}$.`,
    r`**Étape 1 — Exploiter le signe des termes.**
Tous les termes de la suite sont strictement positifs. On peut donc multiplier une inégalité par $u_n$ sans changer son sens.

**Étape 2 — Transformer l'hypothèse.**
L'énoncé donne $\dfrac{u_{n+1}}{u_n}<1$ pour tout $n$. En multipliant par $u_n>0$, on obtient $u_{n+1}<u_n$ pour tout $n$.

**Étape 3 — Conclure.**
La suite vérifie $u_{n+1}<u_n$ à chaque rang : elle est strictement décroissante. Le quotient est donc un critère valable, à condition de vérifier la positivité des termes.

> **Conclusion.** La réponse est « oui » : comme $u_n>0$, l'inégalité $\dfrac{u_{n+1}}{u_n}<1$ équivaut à $u_{n+1}<u_n$, donc la suite est strictement décroissante.`,
    r`**Étape 1 — Calculer u_1 et u_2.**
Pour $n=1$, $u_1=1+\dfrac91=10$ : la proposition A est vraie. Pour $n=2$, $u_2=2+\dfrac92=2+4{,}5=6{,}5$ : la proposition B est vraie.

**Étape 2 — Étudier la différence.**
On a
$$u_{n+1}-u_n=(n+1)+\dfrac{9}{n+1}-n-\dfrac9n=1-9\left(\dfrac1n-\dfrac1{n+1}\right)=1-\dfrac{9}{n(n+1)}.$$
Pour $n\geq3$, on a $n(n+1)\geq12$, donc $\dfrac{9}{n(n+1)}\leq\dfrac34$ et $u_{n+1}-u_n\geq\dfrac14>0$. La suite est donc strictement croissante à partir du rang $3$ : la proposition C est vraie.

**Étape 3 — Réfuter D.**
Comme $u_2=6{,}5<10=u_1$, la suite n'est pas décroissante sur $\mathbb{N}^*$. La proposition D est fausse. Les bonnes réponses sont A, B et C.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $u_1=10$ », la proposition B : « $u_2=6{,}5$ » et la proposition C : « La suite est croissante à partir du rang $3$. ».`,
    r`**Étape 1 — Chercher un point fixe.**
On résout $c=2c-5$, ce qui donne $c=5$. Posons $v_n=u_n-5$. Alors
$$v_{n+1}=u_{n+1}-5=(2u_n-5)-5=2(u_n-5)=2v_n.$$
La suite $(v_n)$ est donc géométrique de raison $2$ et de premier terme $v_0=3-5=-2$.

**Étape 2 — Exprimer u_n puis la différence.**
Ainsi $v_n=-2\times2^n=-2^{n+1}$, donc $u_n=5-2^{n+1}$. On en déduit
$$u_{n+1}-u_n=(5-2^{n+2})-(5-2^{n+1})=-2^{n+2}+2^{n+1}=-2^{n+1}.$$

**Étape 3 — Vérifier.**
Pour $n=0$, $u_1-u_0=1-3=-2$ et $-2^{0+1}=-2$. Pour $n=1$, $u_2-u_1=-3-1=-4$ et $-2^{1+1}=-4$. La formule est donc cohérente.

> **Conclusion.** L'expression de la différence est $\boxed{-2^{(n+1)}}$.`,
  ],
  "tle-suites-limites-p1-s2": [
    r`**Étape 1 — Comparer u_n à 2.**
Pour $n\geq1$, on a $\dfrac1n>0$, donc $u_n=2-\dfrac1n<2$. La suite est donc majorée par $2$ : la proposition B est vraie.

**Étape 2 — Étudier les autres bornes.**
Comme $n\geq1$, on a $\dfrac1n\leq1$, donc $u_n=2-\dfrac1n\geq2-1=1$. Ainsi $1\leq u_n<2$ pour tout $n\geq1$ : la suite est aussi minorée par $1$ et elle est bornée.

**Étape 3 — Éliminer les autres propositions.**
La proposition A est fausse puisque $u_n<2$. La proposition C est fausse car la suite est minorée par $1$. La proposition D est fausse car la suite est bornée. La bonne réponse est la proposition B.

> **Conclusion.** La bonne réponse est la proposition B : « La suite est majorée par $2$. ».`,
    r`**Étape 1 — Écrire l'inégalité.**
On cherche le plus petit entier $n\geq1$ tel que $5-\dfrac4n\geq4{,}5$.

**Étape 2 — Résoudre l'inéquation.**
En retranchant $5$, on obtient $-\dfrac4n\geq-0{,}5$, soit $\dfrac4n\leq0{,}5$. Comme $n>0$, cela équivaut à $4\leq0{,}5n$, c'est-à-dire $n\geq8$.

**Étape 3 — Vérifier le seuil.**
Pour $n=7$, on a $u_7=5-\dfrac47\approx4{,}43<4{,}5$. Pour $n=8$, on a $u_8=5-\dfrac48=5-0{,}5=4{,}5$, qui convient. Le plus petit entier est donc $8$.

> **Conclusion.** La plus petite valeur de $n$ est $\boxed{8}$.`,
    r`**Étape 1 — Calculer la valeur absolue.**
Pour tout $n\in\mathbb{N}$, on a $u_n=(-1)^n$, donc $|u_n|=1$.

**Étape 2 — Exhiber une borne.**
Ainsi $|u_n|\leq1$ pour tout $n\in\mathbb{N}$. La suite est donc bornée par $M=1$. On peut aussi remarquer qu'elle est majorée par $1$ et minorée par $-1$.

**Étape 3 — Conclure.**
La suite prend alternativement les valeurs $1$ et $-1$, qui restent dans l'intervalle $[-1\,;\,1]$. Elle est bien bornée, même si elle n'est pas monotone.

> **Conclusion.** La réponse est « oui » : pour tout $n\in\mathbb{N}$, $|u_n|=1\leq1$, donc la suite est bornée.`,
    r`**Étape 1 — Établir l'encadrement.**
Pour $n\geq1$, on a $n>0$, donc $\dfrac1n>0$. De plus, $n\geq1$ entraîne $\dfrac1n\leq1$. Ainsi $0<u_n\leq1$ pour tout $n\geq1$ : la proposition A est vraie.

**Étape 2 — En déduire majoration et minoration.**
L'inégalité $u_n\leq1$ montre que la suite est majorée par $1$ : la proposition B est vraie. L'inégalité $u_n>0$ montre que $u_n\geq0$, donc la suite est minorée par $0$ : la proposition C est vraie.

**Étape 3 — Réfuter D.**
Comme $0<u_n\leq1$, la suite est bornée par $1$. La proposition D est donc fausse. Les bonnes réponses sont A, B et C.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $0<u_n\leq1$ pour tout $n\geq1$. », la proposition B : « La suite est majorée par $1$. » et la proposition C : « La suite est minorée par $0$. ».`,
    r`**Étape 1 — Majorer le terme variable.**
Pour $n\geq1$, on a $\dfrac1n\leq1$. En ajoutant $a$, on obtient
$$u_n=a+\dfrac1n\leq a+1.$$
Le réel $a+1$ est donc un majorant de la suite.

**Étape 2 — Montrer que ce majorant est le plus petit possible.**
Pour $n=1$, on a $u_1=a+\dfrac11=a+1$. La valeur $a+1$ est donc atteinte. Tout réel $M<a+1$ ne peut pas majorer la suite, puisque $u_1=a+1>M$.

**Étape 3 — Conclure.**
Le plus petit majorant de la suite est donc $a+1$ ; c'est aussi le maximum de la suite, atteint au rang $1$.

> **Conclusion.** Le plus petit majorant est $\boxed{a+1}$.`,
    r`**Étape 1 — Écarter la suite u_n=n.**
La suite $u_n=n$ est croissante et non majorée : elle n'est donc pas bornée. La proposition A est fausse.

**Étape 2 — Écarter la suite inverse.**
La suite $u_n=\dfrac1n$ pour $n\geq1$ est strictement décroissante : elle est monotone. La proposition B est fausse, même si cette suite est bien bornée.

**Étape 3 — Vérifier la suite alternée et éliminer D.**
Pour $u_n=(-1)^n$, on a $|u_n|=1$ pour tout $n$, donc la suite est bornée par $1$. En revanche, $u_0=1$, $u_1=-1$ et $u_2=1$ : elle n'est ni croissante ni décroissante, donc pas monotone. La proposition C est vraie. La suite $u_n=n^2$ n'est pas bornée : D est fausse.

> **Conclusion.** La bonne réponse est la proposition C : « $u_n=(-1)^n$ pour $n\in\mathbb{N}$. ».`,
    r`**Étape 1 — Écrire l'inégalité.**
On cherche le plus petit entier $n\in\mathbb{N}$ tel que $\dfrac{n-1}{n+2}\geq0{,}5$. Pour $n\geq0$, le dénominateur $n+2$ est strictement positif.

**Étape 2 — Résoudre l'inéquation.**
En multipliant par $n+2>0$, on obtient $n-1\geq0{,}5(n+2)$, soit $n-1\geq0{,}5n+1$. Ainsi $0{,}5n\geq2$, donc $n\geq4$.

**Étape 3 — Vérifier.**
Pour $n=3$, on a $u_3=\dfrac{2}{5}=0{,}4<0{,}5$. Pour $n=4$, on a $u_4=\dfrac{3}{6}=0{,}5$, ce qui convient. Le plus petit entier est donc $4$.

> **Conclusion.** La plus petite valeur de $n$ est $\boxed{4}$.`,
    r`**Étape 1 — Rappeler le lien entre croissance et borne.**
Une suite croissante vérifie $u_{n+1}\geq u_n$ pour tout $n$, mais rien ne l'empêche de dépasser n'importe quelle borne fixée $M$ lorsque $n$ grandit.

**Étape 2 — Donner un contre-exemple.**
La suite définie par $u_n=n$ est croissante : $u_{n+1}=n+1>n=u_n$. En revanche, pour tout réel $M$, il existe un entier $n>M$, et alors $u_n>M$. Cette suite n'est donc pas majorée.

**Étape 3 — Conclure.**
Le contre-exemple montre que la croissance n'entraîne pas la majoration. Une suite croissante peut être majorée, comme $u_n=1-\dfrac1n$, mais ce n'est pas une obligation.

> **Conclusion.** La réponse est « non » : la suite croissante $u_n=n$ n'est majorée par aucun réel $M$.`,
    r`**Étape 1 — Vérifier les deux premières suites.**
Pour $u_n=(-1)^n$, on a $|u_n|=1$ pour tout $n$ : la suite est bornée. La proposition A est vraie. Pour $u_n=\dfrac1n$ avec $n\geq1$, on a $0<u_n\leq1$ : la suite est bornée. La proposition B est vraie.

**Étape 2 — Réfuter C.**
Pour $u_n=n^2$, les termes $n^2$ deviennent arbitrairement grands : pour tout $M$, il existe $n$ tel que $n^2>M$. Cette suite n'est pas majorée, donc pas bornée. La proposition C est fausse.

**Étape 3 — Vérifier D.**
Pour $u_n=3+\dfrac{(-1)^n}{n}$ avec $n\geq1$, on a $-\dfrac1n\geq-1$ et $\dfrac1n\leq1$. Donc $2\leq u_n\leq4$ : la suite est bornée. La proposition D est vraie. Les bonnes réponses sont A, B et D.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $u_n=(-1)^n$ pour $n\in\mathbb{N}$ », la proposition B : « $u_n=\dfrac{1}{n}$ pour $n\geq1$ » et la proposition D : « $u_n=3+\dfrac{(-1)^n}{n}$ pour $n\geq1$ ».`,
    r`**Étape 1 — Minorer le terme variable.**
Pour $n\geq1$, on a $\dfrac{2}{n}\leq2$. En multipliant par $-1$, le sens de l'inégalité change : $-\dfrac{2}{n}\geq-2$. En ajoutant $a$, on obtient $u_n=a-\dfrac{2}{n}\geq a-2$.

**Étape 2 — Montrer que ce minorant est le plus grand possible.**
Pour $n=1$, on a $u_1=a-\dfrac21=a-2$. La valeur $a-2$ est donc atteinte. Tout réel $m>a-2$ ne peut pas minorer la suite, puisque $u_1=a-2<m$.

**Étape 3 — Conclure.**
Le plus grand minorant de la suite est donc $a-2$ ; c'est aussi le minimum de la suite, atteint au rang $1$.

> **Conclusion.** Le plus grand minorant est $\boxed{a-2}$.`,
    r`**Étape 1 — Réécrire le terme général.**
On remarque que $2n+1=2(n+2)-3$. Ainsi, pour tout $n\in\mathbb{N}$,
$$u_n=\dfrac{2n+1}{n+2}=\dfrac{2(n+2)-3}{n+2}=2-\dfrac{3}{n+2}.$$

**Étape 2 — Étudier le sens de variation.**
La différence vaut
$$u_{n+1}-u_n=\dfrac{2n+3}{n+3}-\dfrac{2n+1}{n+2}=\dfrac{3}{(n+3)(n+2)}>0.$$
La suite est donc strictement croissante. La proposition A est fausse.

**Étape 3 — Établir la majoration et la minoration.**
Comme $n\geq0$, on a $n+2\geq2$, donc $0<\dfrac{3}{n+2}\leq\dfrac32$. Ainsi $\dfrac12\leq u_n<2$ : la suite est majorée par $2$ et minorée par $\dfrac12$, donc bornée. La proposition B est fausse car les termes sont strictement inférieurs à $2$, la proposition C est fausse car la suite est bornée, et la proposition D est vraie.

> **Conclusion.** La bonne réponse est la proposition D : « La suite est croissante et majorée par $2$. ».`,
    r`**Étape 1 — Écrire l'inégalité.**
On cherche le plus petit entier $n\in\mathbb{N}$ tel que $\dfrac{3n-1}{n+1}\geq2{,}9$. Pour $n\geq0$, le dénominateur $n+1$ est strictement positif.

**Étape 2 — Résoudre l'inéquation.**
En multipliant par $n+1>0$, on obtient $3n-1\geq2{,}9(n+1)=2{,}9n+2{,}9$. Donc $0{,}1n\geq3{,}9$, soit $n\geq39$.

**Étape 3 — Vérifier le seuil.**
Pour $n=38$, on a $u_{38}=\dfrac{113}{39}\approx2{,}897<2{,}9$. Pour $n=39$, on a $u_{39}=\dfrac{117-1}{40}=\dfrac{116}{40}=2{,}9$, ce qui convient. Le plus petit entier est donc $39$.

> **Conclusion.** La plus petite valeur de $n$ est $\boxed{39}$.`,
    r`**Étape 1 — Utiliser la définition d'une suite bornée.**
Par définition, une suite $(u_n)$ est bornée s'il existe un réel $M\geq0$ tel que $|u_n|\leq M$ pour tout $n$. L'existence d'un tel $M$ est donc acquise directement dès que la suite est supposée bornée.

**Étape 2 — Relier aux deux bornes.**
Si la suite est majorée par $M_1$ et minorée par $m_1$, alors $m_1\leq u_n\leq M_1$ pour tout $n$. En posant $M=\max(|m_1|\,;\,|M_1|)$, on obtient $-M\leq u_n\leq M$, donc $|u_n|\leq M$.

**Étape 3 — Conclure.**
La réponse est affirmative : la bornitude équivaut à l'existence d'une borne de la valeur absolue.

> **Conclusion.** La réponse est « oui » : si $(u_n)$ est bornée, il existe par définition un réel $M\geq0$ tel que $|u_n|\leq M$ pour tout $n$.`,
    r`**Étape 1 — Majorer la valeur absolue.**
Pour $n\geq1$, on a
$$|u_n|=\left|(-1)^n+\dfrac1n\right|\leq|(-1)^n|+\left|\dfrac1n\right|=1+\dfrac1n.$$
Comme $n\geq1$, on a $\dfrac1n\leq1$, donc $|u_n|\leq2$. La proposition A est vraie.

**Étape 2 — En déduire les autres bornes.**
L'inégalité $|u_n|\leq2$ signifie que $-2\leq u_n\leq2$ pour tout $n\geq1$. La suite est donc majorée par $2$ et minorée par $-2$ : la proposition D est vraie. Elle est aussi bornée par $2$ : la proposition B est vraie.

**Étape 3 — Réfuter la monotonie.**
On a $u_1=-1+1=0$, $u_2=1+\dfrac12=1{,}5$ et $u_3=-1+\dfrac13=-\dfrac23$. Comme $u_1<u_2$ puis $u_2>u_3$, la suite n'est pas monotone. La proposition C est fausse. Les bonnes réponses sont A, B et D.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $|u_n|\leq2$ pour tout $n\geq1$. », la proposition B : « La suite est bornée. » et la proposition D : « La suite est majorée par $2$ et minorée par $-2$. ».`,
    r`**Étape 1 — Majorer le terme variable.**
Pour $n\geq1$, on a $\dfrac{a}{n}\leq a$ car $a>0$ et $\dfrac1n\leq1$. En ajoutant $3$, on obtient
$$u_n=\dfrac{a}{n}+3\leq a+3.$$
Le réel $a+3$ est donc un majorant de la suite.

**Étape 2 — Montrer que ce majorant est le plus petit possible.**
Pour $n=1$, on a $u_1=\dfrac{a}{1}+3=a+3$. La valeur $a+3$ est donc atteinte. Tout réel $M<a+3$ ne peut pas majorer la suite, puisque $u_1=a+3>M$.

**Étape 3 — Conclure.**
Le plus petit majorant de la suite est donc $a+3$, valeur atteinte au rang $1$.

> **Conclusion.** Le plus petit majorant est $\boxed{a+3}$.`,
    r`**Étape 1 — Démontrer la première implication.**
Soit $(u_n)$ une suite convergente de limite $L$. À partir d'un certain rang $N$, tous les termes vérifient $|u_n-L|\leq1$, donc $|u_n|\leq|L|+1$. Les termes $u_0,\ldots,u_{N-1}$ sont en nombre fini ; en prenant le maximum de leurs valeurs absolues et de $|L|+1$, on obtient une borne pour toute la suite. La proposition A est vraie.

**Étape 2 — Réfuter B et C.**
La suite $u_n=(-1)^n$ est bornée par $1$ mais n'a pas de limite : B est fausse. La suite $u_n=n$ est croissante et donc monotone, mais elle n'est pas bornée : C est fausse.

**Étape 3 — Réfuter D.**
La suite définie par $u_n=(-1)^n n$ n'est pas bornée, car $|u_n|=n$ devient arbitrairement grand. Elle n'est pas monotone pour autant, puisque ses termes changent de signe. La proposition D est fausse. La bonne réponse est la proposition A.

> **Conclusion.** La bonne réponse est la proposition A : « Toute suite convergente est bornée. ».`,
    r`**Étape 1 — Réécrire le terme général.**
On a $n^2+3=(n^2+1)+2$. Donc, pour tout $n\in\mathbb{N}$,
$$u_n=\dfrac{n^2+3}{n^2+1}=1+\dfrac{2}{n^2+1}.$$

**Étape 2 — Résoudre l'inégalité.**
On cherche $u_n\leq1{,}01$, soit $1+\dfrac{2}{n^2+1}\leq1{,}01$, donc $\dfrac{2}{n^2+1}\leq0{,}01$. Cela équivaut à $n^2+1\geq200$, soit $n^2\geq199$.

**Étape 3 — Trouver le plus petit entier.**
Comme $14^2=196<199$ et $15^2=225\geq199$, le plus petit entier convenable est $15$. On vérifie : $u_{14}=\dfrac{199}{197}\approx1{,}0102>1{,}01$ et $u_{15}=\dfrac{228}{226}\approx1{,}0088\leq1{,}01$.

> **Conclusion.** La plus petite valeur de $n$ est $\boxed{15}$.`,
    r`**Étape 1 — Appliquer l'inégalité triangulaire.**
Pour tout $n$, on a
$$|u_n+v_n|\leq|u_n|+|v_n|.$$
Par hypothèse, $|u_n|\leq A$ et $|v_n|\leq B$, donc $|u_n|+|v_n|\leq A+B$.

**Étape 2 — Conclure à la majoration.**
On obtient $|u_n+v_n|\leq A+B$ pour tout $n$. Comme $A$ et $B$ sont des bornes de valeurs absolues, ils sont positifs ou nuls, donc $A+B\geq0$.

**Étape 3 — Interpréter.**
La suite $(u_n+v_n)$ est donc bornée par $M=A+B$. La somme de deux suites bornées est ainsi toujours bornée.

> **Conclusion.** La réponse est « oui » : $|u_n+v_n|\leq|u_n|+|v_n|\leq A+B$, donc la suite $(u_n+v_n)$ est bornée.`,
    r`**Étape 1 — Démontrer A.**
Si $(u_n)$ est minorée par $m$ et majorée par $M$, alors $m\leq u_n\leq M$ pour tout $n$. Posons $B=\max(|m|\,;\,|M|)$. On a alors $-B\leq m\leq u_n\leq M\leq B$, donc $|u_n|\leq B$ : la suite est bornée. La proposition A est vraie.

**Étape 2 — Réfuter B et démontrer C.**
Dire qu'une suite est bornée signifie qu'elle est à la fois majorée et minorée, et non « ou » l'un des deux seulement : B est fausse. Si $|u_n|\leq A$ et $|v_n|\leq B$, alors $|u_n+v_n|\leq A+B$, donc la somme est bornée : C est vraie.

**Étape 3 — Démontrer D.**
Prenons la suite bornée $u_n=0$ et la suite non bornée $v_n=n$. Leur produit vérifie $u_nv_n=0$ pour tout $n$ : il est borné. La proposition D est vraie. Les bonnes réponses sont A, C et D.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Si $(u_n)$ est majorée et minorée, alors elle est bornée. », la proposition C : « La somme de deux suites bornées est bornée. » et la proposition D : « Le produit d'une suite bornée par une suite non bornée peut être borné. ».`,
    r`**Étape 1 — Majorer chaque terme.**
Comme $a>0$ et $n\geq1$, on a $\left|\dfrac{a}{n}\right|=\dfrac{a}{n}\leq a$. De plus, $\left|2(-1)^n\right|=2$ pour tout $n$.

**Étape 2 — Appliquer l'inégalité triangulaire.**
On obtient
$$|u_n|=\left|\dfrac{a}{n}+2(-1)^n\right|\leq\left|\dfrac{a}{n}\right|+\left|2(-1)^n\right|=\dfrac{a}{n}+2.$$
Comme $\dfrac{a}{n}\leq a$, il vient $|u_n|\leq a+2$ pour tout $n\geq1$.

**Étape 3 — Conclure.**
Le réel $a+2$ est donc un majorant de $|u_n|$ pour tout $n\geq1$. La suite est ainsi bornée par $a+2$.

> **Conclusion.** Le majorant obtenu est $\boxed{a+2}$.`,
  ],
  "tle-suites-limites-p3-s0": [
    r`**Étape 1 — Écrire la définition de la convergence.**
La suite $(u_n)$ converge vers $L$ lorsque, pour tout réel $\varepsilon>0$, il existe un entier $N\in\mathbb{N}$ tel que, pour tout entier $n\ge N$, on ait $\lvert u_n-L\rvert<\varepsilon$. L'ordre des quantificateurs est essentiel : $\varepsilon$ est choisi en premier, puis $N$ peut dépendre de $\varepsilon$.

**Étape 2 — Comparer avec les propositions.**
La proposition B reproduit exactement cette définition. La proposition A commence par « il existe $\varepsilon>0$ » et affirme l'existence de termes proches de $L$ pour tout rang $N$ : ce n'est pas la convergence. La proposition C échange l'ordre de « pour tout $N$ » et de « il existe $\varepsilon$ », ce qui affaiblit considérablement l'énoncé. La proposition D place « il existe $N$ » avant « pour tout $\varepsilon>0$ », ce qui imposerait un seul rang valable pour tous les seuils, propriété beaucoup trop forte.

**Étape 3 — Éliminer les distracteurs et conclure.**
Seule la proposition B traduit la convergence vers $L$. Les autres propositions sont fausses en général : par exemple, la suite constante égale à $L$ ne satisfait pas la proposition A avec des termes non nuls, et la suite $u_n=L+\frac1n$ ne satisfait pas la proposition D car aucun rang ne convient pour tous les $\varepsilon$.

> **Conclusion.** La bonne réponse est la proposition B : « Pour tout $\varepsilon>0$, il existe $N\in\mathbb{N}$ tel que, pour tout $n\ge N$, $\lvert u_n-L\rvert<\varepsilon$. ».`,
    r`**Étape 1 — Simplifier la valeur absolue.**
Pour $n\ge1$, on a $u_n=\dfrac1n>0$, donc $\left\lvert u_n-0\right\rvert=\dfrac1n$. La condition $\lvert u_n-0\rvert<0{,}01$ s'écrit donc
$$\frac1n<\frac1{100}.$$
Comme $n>0$, elle équivaut à $n>100$.

**Étape 2 — Trouver le plus petit rang.**
Le plus petit entier vérifiant $n>100$ est $N=101$. Pour $n=100$, on a $\dfrac1{100}=0{,}01$ : l'inégalité est une égalité, donc strictement fausse. Pour tout $n\ge101$, on a en revanche $n>100$, donc $\dfrac1n<\dfrac1{100}=0{,}01$.

**Étape 3 — Vérifier et conclure.**
Ainsi, le rang $N=101$ convient et aucun rang plus petit ne convient, puisque le rang $100$ échoue. Le plus petit entier cherché est donc $101$.

> **Conclusion.** Le plus petit entier $N$ est $\boxed{101}$.`,
    r`**Étape 1 — Rappeler la définition.**
Une suite $(u_n)$ converge vers un réel $L$ si, pour tout $\varepsilon>0$, il existe un entier $N\in\mathbb{N}$ tel que, pour tout $n\ge N$, $\lvert u_n-L\rvert<\varepsilon$.

**Étape 2 — Comparer l'énoncé à la définition.**
L'énoncé proposé commence par « pour tout $\varepsilon>0$ », puis affirme l'existence d'un $N\in\mathbb{N}$ tel que la distance $\lvert u_n-L\rvert$ soit inférieure à $\varepsilon$ pour tous les rangs $n\ge N$. Tous les quantificateurs et l'inégalité stricte sont exactement ceux de la définition : il n'y a ni erreur d'ordre, ni changement de la conclusion.

**Étape 3 — Conclure.**
L'affirmation est donc vraie : elle est précisément la définition de « $(u_n)$ converge vers $L$ ». On vérifie qu'il n'y a aucune condition supplémentaire, comme une éventuelle égalité $u_n=L$ à partir d'un certain rang, qui serait elle beaucoup trop forte.

> **Conclusion.** L'affirmation est vraie : la réponse est « vrai ».`,
    r`**Étape 1 — Calculer la distance à la limite.**
On a $u_n=3+\dfrac1{n+1}$, donc
$$u_n-3=\frac1{n+1}.$$
Pour $n\ge0$, le dénominateur est positif, donc $\left\lvert u_n-3\right\rvert=\dfrac1{n+1}$. On cherche donc les entiers $n$ tels que
$$\frac1{n+1}<0{,}1=\frac1{10}.$$

**Étape 2 — Résoudre l'inégalité.**
Comme $n+1>0$, l'inégalité équivaut à $n+1>10$, c'est-à-dire à $n>9$. Le plus petit entier naturel satisfaisant cette condition est donc $N=10$.

**Étape 3 — Vérifier le rang limite.**
Pour $n=9$, on a $\dfrac1{10}=0{,}1$ : l'inégalité stricte n'est pas vérifiée. Pour tout $n\ge10$, on a $n+1\ge11>10$, donc $\dfrac1{n+1}<\dfrac1{10}=0{,}1$. Le rang $N=10$ est donc bien le plus petit qui convient.

> **Conclusion.** Le plus petit entier $N$ est $\boxed{10}$.`,
    r`**Étape 1 — Traduire la convergence avec un seuil.**
Dire que $(u_n)$ converge vers $2$ signifie que, pour tout $\varepsilon>0$, il existe un rang $N$ tel que, pour tout $n\ge N$, on ait $\lvert u_n-2\rvert<\varepsilon$. Cette inégalité équivaut à $u_n\in\,]2-\varepsilon\,;\,2+\varepsilon[$.

**Étape 2 — Vérifier les propositions A, B et D.**
La proposition D est exactement la définition traduite en termes d'intervalle : elle est vraie. La proposition A est vraie aussi, car un intervalle ouvert centré en $2$ est de la forme $]2-\varepsilon\,;\,2+\varepsilon[$ avec $\varepsilon>0$. Pour la proposition B, on choisit $\varepsilon=0{,}1$ : il existe bien un rang $N$ tel que $u_n\in\,]2-0{,}1\,;\,2+0{,}1[=\ ]1{,}9\,;\,2{,}1[$ pour tout $n\ge N$.

**Étape 3 — Réfuter la proposition C.**
Rien n'oblige les termes à être égaux à la limite. Par exemple, la suite $u_n=2+\dfrac1{n+1}$ converge vers $2$, mais $u_n>2$ pour tout $n\ge0$, donc $u_n=2$ n'est jamais vrai. La proposition C est donc fausse. Les affirmations nécessairement vraies sont A, B et D.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Tout intervalle ouvert centré en $2$ contient tous les termes $u_n$ à partir d'un certain rang. », la proposition B : « Il existe un rang $N$ tel que, pour tout $n\ge N$, $u_n\in\,]1{,}9\,;\,2{,}1[$. » et la proposition D : « Pour tout $\varepsilon>0$, il existe un rang $N$ tel que, pour tout $n\ge N$, $u_n\in\,]2-\varepsilon\,;\,2+\varepsilon[$. ».`,
    r`**Étape 1 — Calculer la distance à la limite $3$.**
On a
$$u_n-3=\frac{3n+2}{n+1}-3=\frac{3n+2-3(n+1)}{n+1}=\frac{-1}{n+1}.$$
Pour $n\ge0$, on a donc $\left\lvert u_n-3\right\rvert=\dfrac1{n+1}$.

**Étape 2 — Résoudre l'inégalité avec $\varepsilon=0{,}01$.**
La condition $\left\lvert u_n-3\right\rvert<0{,}01$ devient
$$\frac1{n+1}<\frac1{100}.$$
Comme $n+1>0$, elle équivaut à $n+1>100$, soit $n>99$. Le plus petit entier vérifiant cette inégalité est donc $N=100$.

**Étape 3 — Vérifier le rang minimal.**
Pour $n=99$, on obtient $\dfrac1{100}=0{,}01$, ce qui ne vérifie pas l'inégalité stricte. Pour tout $n\ge100$, on a $n+1\ge101>100$, donc $\left\lvert u_n-3\right\rvert=\dfrac1{n+1}<\dfrac1{100}=0{,}01$. Le rang $N=100$ convient et il est minimal.

> **Conclusion.** Le plus petit entier $N$ est $\boxed{100}$.`,
    r`**Étape 1 — Analyser la définition.**
La convergence de $(u_n)$ vers $L$ s'écrit : pour tout $\varepsilon>0$, il existe $N\in\mathbb{N}$ tel que, pour tout $n\ge N$, $\lvert u_n-L\rvert<\varepsilon$. Le rang $N$ est choisi après $\varepsilon$ : il peut donc dépendre de ce seuil.

**Étape 2 — Illustrer par un exemple.**
Pour $u_n=\dfrac1n$ et $L=0$, prenons $\varepsilon=0{,}1=\dfrac1{10}$. Il faut $\dfrac1n<\dfrac1{10}$, soit $n>10$, donc $N=11$ convient. Pour $\varepsilon=0{,}01=\dfrac1{100}$, il faut $n>100$, donc $N=101$ convient : le rang a bien augmenté quand le seuil a diminué.

**Étape 3 — Conclure.**
Il n'existe pas de rang unique valable pour tous les $\varepsilon$ en général ; le rang dépend du seuil. L'affirmation proposée est donc vraie.

> **Conclusion.** L'affirmation est vraie : la réponse est « vrai ».`,
    r`**Étape 1 — Vérifier les propositions A et B.**
Comme $(u_n)$ converge vers $1$, la définition appliquée avec $\varepsilon=0{,}1$ donne un rang $N$ tel que, pour tout $n\ge N$, $\lvert u_n-1\rvert<0{,}1$. La proposition A est donc vraie. Or $\lvert u_n-1\rvert<0{,}1$ équivaut à $0{,}9<u_n<1{,}1$, c'est-à-dire à $u_n\in\,]0{,}9\,;\,1{,}1[$. La proposition B est donc vraie aussi.

**Étape 2 — Examiner D puis réfuter C.**
La proposition D est vraie : si $\lvert u_n-1\rvert<0{,}1$, alors a fortiori $\lvert u_n-1\rvert\le0{,}1$ pour les mêmes rangs. En revanche, la proposition C affirme l'inégalité pour tout $n\in\mathbb{N}$, y compris pour les premiers termes. Elle est fausse en général : par exemple, $u_n=1+\dfrac1{n+1}$ converge vers $1$, mais pour $n=0$, $\lvert u_0-1\rvert=1>0{,}1$.

**Étape 3 — Conclure.**
Les seules affirmations vraies sont A, B et D. La proposition C confond « à partir d'un certain rang » avec « pour tout rang ».

> **Conclusion.** Les bonnes réponses sont la proposition A : « Il existe $N\in\mathbb{N}$ tel que, pour tout $n\ge N$, $\lvert u_n-1\rvert<0{,}1$. », la proposition B : « Il existe $N\in\mathbb{N}$ tel que, pour tout $n\ge N$, $u_n\in\,]0{,}9\,;\,1{,}1[$. » et la proposition D : « Il existe $N\in\mathbb{N}$ tel que, pour tout $n\ge N$, $\lvert u_n-1\rvert\le0{,}1$. ».`,
    r`**Étape 1 — Écrire la condition.**
Pour $n\ge1$, on a $\left\lvert u_n-0\right\rvert=\dfrac1{n^2}$. On cherche donc les entiers $n$ tels que
$$\frac1{n^2}<0{,}001=\frac1{1000}.$$
Comme $n^2>0$, cette inégalité équivaut à $n^2>1000$.

**Étape 2 — Encadrer $1000$ par deux carrés.**
On a $31^2=961\le1000$ et $32^2=1024>1000$. Ainsi, $n=31$ ne convient pas, tandis que $n=32$ convient.

**Étape 3 — Conclure sur le plus petit rang.**
Pour tout $n\ge32$, on a $n^2\ge32^2=1024>1000$, donc $\dfrac1{n^2}<\dfrac1{1000}=0{,}001$. Le plus petit entier $N$ tel que la propriété vaille pour tout $n\ge N$ est donc $32$.

> **Conclusion.** Le plus petit entier $N$ est $\boxed{32}$.`,
    r`**Étape 1 — Étudier les trois suites convergentes.**
Pour $u_n=\dfrac1n$ et $v_n=\dfrac1{\sqrt n}$, les termes tendent vers $0$ : ce sont des suites convergentes. Pour $w_n=2+\dfrac1n$, on a $w_n-2=\dfrac1n$, qui tend vers $0$, donc $(w_n)$ converge vers $2$.

**Étape 2 — Étudier la suite $u_n=(-1)^n$.**
Cette suite prend successivement les valeurs $1$ et $-1$. Elle ne peut pas converger vers $1$, car les termes d'indice impair valent $-1$ et restent à distance $2$ de $1$. Elle ne peut pas non plus converger vers $-1$, car les termes d'indice pair valent $1$. Plus généralement, aucun réel $L$ ne peut être sa limite, car les termes ne restent pas dans un intervalle de rayon $1$ autour de $L$ à partir d'un certain rang.

**Étape 3 — Conclure.**
La suite $u_n=(-1)^n$ est donc divergente. C'est la proposition C.

> **Conclusion.** La bonne réponse est la proposition C : « $u_n=(-1)^n$ ».`,
    r`**Étape 1 — Calculer la distance à $2$.**
On a
$$u_n-2=\frac{4n-1}{2n+3}-2=\frac{4n-1-2(2n+3)}{2n+3}=\frac{-7}{2n+3}.$$
Pour $n\ge0$, le dénominateur $2n+3$ est positif, donc
$$\left\lvert u_n-2\right\rvert=\frac7{2n+3}.$$

**Étape 2 — Résoudre l'inégalité.**
On veut $\dfrac7{2n+3}<0{,}05=\dfrac1{20}$. Les quantités étant positives, cela équivaut à
$$7\times20<2n+3,\qquad\text{soit}\qquad 140<2n+3.$$
Ainsi $2n>137$, c'est-à-dire $n>68{,}5$.

**Étape 3 — Déterminer le plus petit entier.**
Le plus petit entier strictement supérieur à $68{,}5$ est $N=69$. Vérifions : pour $n=68$, $\dfrac7{139}\approx0{,}0504>0{,}05$, donc le rang $68$ ne convient pas ; pour $n\ge69$, on a $2n+3\ge141>140$, donc $\dfrac7{2n+3}<\dfrac1{20}=0{,}05$. Le rang minimal est bien $69$.

> **Conclusion.** Le plus petit entier $N$ est $\boxed{69}$.`,
    r`**Étape 1 — Écrire la convergence avec des quantificateurs.**
L'affirmation « $(u_n)$ converge vers $L$ » s'écrit
$$\forall\varepsilon>0,\ \exists N\in\mathbb{N},\ \forall n\ge N,\ \lvert u_n-L\rvert<\varepsilon.$$
La négation échange les quantificateurs $\forall$ et $\exists$, puis nie l'inégalité finale.

**Étape 2 — Effectuer la négation.**
On obtient
$$\exists\varepsilon>0,\ \forall N\in\mathbb{N},\ \exists n\ge N,\ \lvert u_n-L\rvert\ge\varepsilon.$$
En effet, la négation de « $\lvert u_n-L\rvert<\varepsilon$ » est « $\lvert u_n-L\rvert\ge\varepsilon$ », et la négation de « pour tout $n\ge N$ » est « il existe $n\ge N$ ».

**Étape 3 — Comparer avec les propositions.**
La proposition D reproduit exactement cette négation. La proposition A garde « pour tout $\varepsilon$ » au début : elle ne nie pas le bon quantificateur. La proposition B remplace « il existe $n\ge N$ » par « pour tout $n\ge N$ », ce qui est beaucoup trop fort. La proposition C conserve l'inégalité stricte $\lvert u_n-L\rvert<\varepsilon$ au lieu de la nier. Seule D est correcte.

> **Conclusion.** La bonne réponse est la proposition D : « Il existe $\varepsilon>0$ tel que, pour tout $N\in\mathbb{N}$, il existe $n\ge N$ avec $\lvert u_n-L\rvert\ge\varepsilon$. ».`,
    r`**Étape 1 — Calculer la distance à $2$.**
On a
$$u_n-2=\frac{2n+1}{n+1}-2=\frac{2n+1-2n-2}{n+1}=\frac{-1}{n+1}.$$
Pour $n\ge0$, on a donc $\lvert u_n-2\rvert=\dfrac1{n+1}$. Comme cette quantité tend vers $0$ quand $n$ tend vers $+\infty$, la suite converge vers $2$ : la proposition A est vraie.

**Étape 2 — Vérifier les rangs annoncés.**
Pour $\varepsilon=0{,}1$, si $n\ge10$, alors $n+1\ge11$ et
$$\lvert u_n-2\rvert=\frac1{n+1}\le\frac1{11}<0{,}1.$$
Le rang $N=10$ convient donc : la proposition B est vraie. Pour $\varepsilon=0{,}01$, si $n\ge100$, alors $n+1\ge101$ et
$$\lvert u_n-2\rvert\le\frac1{101}<0{,}01.$$
Le rang $N=100$ convient : la proposition D est vraie.

**Étape 3 — Réfuter la proposition C.**
Pour $n=0$, on a $u_0=1$, donc $\lvert u_0-2\rvert=1$, qui n'est pas inférieur à $0{,}1$. La proposition C, qui affirme l'inégalité pour tout $n\ge0$, est donc fausse. Les affirmations vraies sont A, B et D.

> **Conclusion.** Les bonnes réponses sont la proposition A : « La suite $(u_n)$ converge vers $2$. », la proposition B : « Pour $\varepsilon=0{,}1$, le rang $N=10$ convient, c'est-à-dire que $\lvert u_n-2\rvert<0{,}1$ pour tout $n\ge10$. » et la proposition D : « Pour $\varepsilon=0{,}01$, le rang $N=100$ convient. ».`,
    r`**Étape 1 — Écrire la condition.**
Pour $n\ge1$, on a $\left\lvert u_n-0\right\rvert=\dfrac1{\sqrt n}$. On cherche les entiers $n$ tels que
$$\frac1{\sqrt n}<0{,}02=\frac1{50}.$$
Les deux membres sont positifs, donc cette inégalité équivaut à $\sqrt n>50$.

**Étape 2 — Élever au carré.**
Comme $n\ge1$ et $50>0$, l'inégalité $\sqrt n>50$ équivaut à $n>50^2=2500$. Le plus petit entier strictement supérieur à $2500$ est $N=2501$.

**Étape 3 — Vérifier le rang minimal.**
Pour $n=2500$, on a $\dfrac1{\sqrt{2500}}=\dfrac1{50}=0{,}02$, ce qui ne vérifie pas l'inégalité stricte. Pour tout $n\ge2501$, on a $n>2500$, donc $\sqrt n>50$ et $\dfrac1{\sqrt n}<\dfrac1{50}=0{,}02$. Le rang $2501$ est donc le plus petit qui convient.

> **Conclusion.** Le plus petit entier $N$ est $\boxed{2501}$.`,
    r`**Étape 1 — Distinguer limite et valeurs atteintes.**
La convergence vers $L$ porte sur la distance $\lvert u_n-L\rvert$, qui doit devenir arbitrairement petite à partir d'un certain rang. Elle n'impose pas que cette distance soit nulle, donc elle n'oblige pas les termes à prendre la valeur $L$.

**Étape 2 — Donner un exemple.**
Pour $L=0$, la suite $u_n=\dfrac1{n+1}$ converge vers $0$, car $\left\lvert u_n-0\right\rvert=\dfrac1{n+1}$ tend vers $0$. Pourtant, pour tout $n\ge0$, on a $u_n>0$, donc $u_n\ne0$ : aucun terme n'est égal à la limite. Pour un réel $L$ quelconque, la suite $v_n=L+\dfrac1{n+1}$ converge vers $L$ et tous ses termes sont strictement supérieurs à $L$.

**Étape 3 — Conclure.**
Il est donc possible qu'une suite convergente vers $L$ ait tous ses termes différents de $L$. L'affirmation proposée est vraie.

> **Conclusion.** L'affirmation est vraie : la réponse est « vrai ».`,
    r`**Étape 1 — Calculer la distance à $3$.**
On a
$$u_n-3=\frac{3n^2+2n+1}{n^2+n}-3
=\frac{3n^2+2n+1-3(n^2+n)}{n^2+n}
=\frac{1-n}{n^2+n}.$$
Pour $n\ge1$, le dénominateur $n(n+1)$ est positif et $1-n\le0$, donc
$$\left\lvert u_n-3\right\rvert=\frac{n-1}{n(n+1)}.$$

**Étape 2 — Comparer au seuil $0{,}1$.**
Pour $n=7$, on obtient $\dfrac{7-1}{7\times8}=\dfrac6{56}=\dfrac3{28}\approx0{,}1071>0{,}1$ : le rang $7$ ne convient pas. Pour $n=8$, on obtient $\dfrac{8-1}{8\times9}=\dfrac7{72}\approx0{,}0972<0{,}1$. De plus, la quantité $\dfrac{n-1}{n(n+1)}$ est décroissante pour $n\ge3$ : en effet,
$$\frac{n}{(n+1)(n+2)}<\frac{n-1}{n(n+1)}
\iff n^2<(n-1)(n+2)\iff n>2.$$
Elle reste donc inférieure à $\dfrac7{72}$ pour tout $n\ge8$.

**Étape 3 — Conclure sur le plus petit rang.**
Le rang $N=7$ échoue et tous les rangs $n\ge8$ conviennent : le plus petit entier $N$ est $N=8$. C'est la proposition B.

> **Conclusion.** La bonne réponse est la proposition B : « $N=8$ ».`,
    r`**Étape 1 — Calculer la distance à $5$.**
On a
$$u_n-5=\frac{5n+2}{n+2}-5=\frac{5n+2-5(n+2)}{n+2}=\frac{5n+2-5n-10}{n+2}=\frac{-8}{n+2}.$$
Pour $n\ge0$, on a donc $\left\lvert u_n-5\right\rvert=\dfrac8{n+2}$.

**Étape 2 — Résoudre l'inégalité.**
On veut $\dfrac8{n+2}<0{,}05=\dfrac1{20}$. Comme $n+2>0$, cela équivaut à
$$8\times20<n+2,\qquad\text{soit}\qquad 160<n+2.$$
Ainsi $n>158$.

**Étape 3 — Déterminer et vérifier le plus petit rang.**
Le plus petit entier strictement supérieur à $158$ est $N=159$. Pour $n=158$, on a $\dfrac8{160}=0{,}05$ : l'inégalité stricte échoue. Pour tout $n\ge159$, on a $n+2\ge161>160$, donc $\left\lvert u_n-5\right\rvert=\dfrac8{n+2}<\dfrac1{20}=0{,}05$. Le rang minimal est donc $159$.

> **Conclusion.** Le plus petit entier $N$ est $\boxed{159}$.`,
    r`**Étape 1 — Relier l'énoncé à la négation.**
La convergence de $(u_n)$ vers $L$ s'écrit « pour tout $\varepsilon>0$, il existe $N\in\mathbb{N}$ tel que, pour tout $n\ge N$, $\lvert u_n-L\rvert<\varepsilon$ ». Sa négation est « il existe $\varepsilon>0$ tel que, pour tout $N\in\mathbb{N}$, il existe $n\ge N$ avec $\lvert u_n-L\rvert\ge\varepsilon$ ».

**Étape 2 — Reconnaître le critère proposé.**
L'énoncé demande exactement s'il suffit de trouver un $\varepsilon>0$ tel que, pour tout rang $N$, on puisse trouver un terme d'indice $n\ge N$ restant à distance au moins $\varepsilon$ de $L$. C'est mot pour mot la négation de la convergence vers $L$. Si un tel $\varepsilon$ existe, aucun rang $N$ ne rend tous les termes suivants à distance strictement inférieure à $\varepsilon$, donc $L$ n'est pas la limite de la suite.

**Étape 3 — Conclure.**
Le critère proposé est donc un critère valable pour prouver que $(u_n)$ ne converge pas vers $L$. L'affirmation est vraie.

> **Conclusion.** L'affirmation est vraie : la réponse est « vrai ».`,
    r`**Étape 1 — Majorer la valeur absolue.**
Pour $n\ge1$, on a
$$\left\lvert u_n-0\right\rvert=\left\lvert\frac{(-1)^n}{n}\right\rvert=\frac1n.$$
Cette quantité tend vers $0$. Plus précisément, soit $\varepsilon>0$. Il existe un entier $N$ tel que $N>\dfrac1\varepsilon$ ; alors, pour tout $n\ge N$, $\dfrac1n\le\dfrac1N<\varepsilon$. La suite converge donc vers $0$.

**Étape 2 — Éliminer les autres propositions.**
La proposition A est fausse : l'alternance des signes n'empêche pas la convergence, car c'est la valeur absolue $\dfrac1n$ qui tend vers $0$. La proposition B est fausse : les termes de rang pair valent $\dfrac1{2k}$ et sont proches de $0$, pas de $1$. La proposition D est fausse : les termes changent de signe et ne sont jamais constants à partir d'un rang.

**Étape 3 — Conclure.**
La suite converge vers $0$ : la proposition C est correcte.

> **Conclusion.** La bonne réponse est la proposition C : « La suite $(u_n)$ converge vers $0$. ».`,
    r`**Étape 1 — Calculer la distance à $1$.**
On a
$$u_n-1=\frac{n+\sin n}{n+1}-1=\frac{n+\sin n-n-1}{n+1}=\frac{\sin n-1}{n+1}.$$
Comme $-1\le\sin n\le1$, on a $-2\le\sin n-1\le0$, donc $\lvert\sin n-1\rvert\le2$. Ainsi
$$\left\lvert u_n-1\right\rvert\le\frac2{n+1}.$$

**Étape 2 — Montrer que la suite converge vers $1$.**
Soit $\varepsilon>0$. Par la propriété d'Archimède, il existe un entier $N$ tel que $\dfrac2{N+1}<\varepsilon$. Pour tout $n\ge N$, on a alors
$$\left\lvert u_n-1\right\rvert\le\frac2{n+1}\le\frac2{N+1}<\varepsilon.$$
Cela prouve que $(u_n)$ converge vers $1$.

**Étape 3 — Éliminer les autres propositions.**
La suite ne converge pas vers $0$, car ses termes sont proches de $1$ : par exemple, pour $n\ge1$, $u_n=\dfrac{n+\sin n}{n+1}>\dfrac{n-1}{n+1}$, qui s'approche de $1$. Elle ne diverge pas et ne tend pas vers $+\infty$, puisqu'elle reste dans un intervalle autour de $1$. Seule la proposition A est correcte.

> **Conclusion.** La bonne réponse est la proposition A : « La suite $(u_n)$ converge vers $1$. ».`,
  ],
  "tle-suites-limites-p3-s1": [
    r`**Étape 1 — Écrire la définition de la limite $+\infty$.**
La suite $(u_n)$ tend vers $+\infty$ lorsque, pour tout réel $A$, il existe un entier $N\in\mathbb{N}$ tel que, pour tout entier $n\ge N$, on ait $u_n>A$. Le réel $A$ est un seuil arbitraire : on doit pouvoir dépasser n'importe quel seuil à partir d'un certain rang.

**Étape 2 — Comparer avec les quatre propositions.**
La proposition B reproduit exactement cette définition. La proposition A décrit la limite $-\infty$, car elle impose $u_n<A$. La proposition C inverse les quantificateurs : elle affirme qu'il existe un seuil $A$ que la suite dépasse infiniment souvent, ce qui est beaucoup plus faible. La proposition D place « pour tout $N$ » avant « il existe $A$ » et ne traduit pas la convergence vers $+\infty$.

**Étape 3 — Éliminer les distracteurs et conclure.**
Par exemple, la suite constante $u_n=0$ ne satisfait pas la proposition C avec $A=1$, tandis qu'elle satisfait la proposition D en choisissant $A=-1$. Seule la proposition B est la bonne traduction de la limite $+\infty$.

> **Conclusion.** La bonne réponse est la proposition B : « Pour tout $A\in\mathbb{R}$, il existe $N\in\mathbb{N}$ tel que, pour tout $n\ge N$, $u_n>A$. ».`,
    r`**Étape 1 — Résoudre l'inégalité.**
On cherche les entiers $n\ge0$ tels que $u_n=n^2>100$. Comme $n\ge0$, la fonction carré est croissante et l'inégalité équivaut à $n>10$.

**Étape 2 — Identifier le plus petit rang.**
Le plus petit entier strictement supérieur à $10$ est $N=11$. Pour $n=10$, on a $u_{10}=100$, qui n'est pas strictement supérieur à $100$.

**Étape 3 — Vérifier pour tous les rangs suivants.**
Pour tout $n\ge11$, on a $n^2\ge121>100$. Le rang $N=11$ convient donc et il est minimal, puisque le rang $10$ échoue.

> **Conclusion.** Le plus petit entier $N$ est $\boxed{11}$.`,
    r`**Étape 1 — Utiliser la définition de la limite $+\infty$.**
Supposons que $(u_n)$ tende vers $+\infty$. Soit $L$ un réel quelconque. En choisissant le seuil $A=L+1$, il existe un rang $N$ tel que, pour tout $n\ge N$, $u_n>L+1$.

**Étape 2 — Contredire la convergence vers $L$.**
Pour $n\ge N$, on a alors $u_n-L>1$, donc $\lvert u_n-L\rvert>1$. Il est donc impossible de trouver un rang à partir duquel $\lvert u_n-L\rvert<1$, ce qui exclut la convergence de $(u_n)$ vers $L$. Comme $L$ était arbitraire, la suite ne converge vers aucun réel.

**Étape 3 — Conclure.**
Une suite de limite $+\infty$ est donc divergente : elle ne peut pas converger vers un réel. L'affirmation proposée est vraie.

> **Conclusion.** L'affirmation est vraie : la réponse est « vrai ».`,
    r`**Étape 1 — Écrire l'inégalité.**
On cherche les entiers $n\ge0$ tels que $u_n=2n-5>20$. En ajoutant $5$ aux deux membres, on obtient $2n>25$, puis $n>12{,}5$.

**Étape 2 — Déterminer le plus petit entier.**
Le plus petit entier naturel strictement supérieur à $12{,}5$ est $N=13$. Pour $n=12$, on a $u_{12}=24-5=19$, qui n'est pas supérieur à $20$.

**Étape 3 — Vérifier la propriété à partir du rang trouvé.**
Pour tout $n\ge13$, on a $u_n=2n-5\ge26-5=21>20$. Le rang $N=13$ convient donc et il est le plus petit possible.

> **Conclusion.** Le plus petit entier $N$ est $\boxed{13}$.`,
    r`**Étape 1 — Vérifier les propositions A et B.**
La proposition A est exactement la définition de la limite $+\infty$ : elle est vraie. La proposition B s'obtient en prenant le seuil $A=1000$ dans cette définition : il existe donc un rang $N$ tel que $u_n>1000$ pour tout $n\ge N$. Elle est vraie aussi.

**Étape 2 — Examiner la proposition C.**
La définition impose $u_n>A$ seulement à partir d'un certain rang, pas pour tous les rangs. La proposition C est donc fausse en général. Par exemple, la suite $u_n=n-10$ tend vers $+\infty$, mais $u_0=-10$ n'est pas positif.

**Étape 3 — Vérifier la proposition D et conclure.**
Une suite qui tend vers $+\infty$ ne peut pas converger vers un réel : si elle convergeait vers $L$, ses termes resteraient finalement dans $]L-1\,;\,L+1[$, ce qui contredit $u_n>L+1$ à partir d'un certain rang. Elle est donc divergente : la proposition D est vraie. Les affirmations vraies sont A, B et D.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Pour tout réel $A$, il existe un rang $N$ tel que $u_n>A$ pour tout $n\ge N$. », la proposition B : « Il existe un rang $N$ tel que $u_n>1000$ pour tout $n\ge N$. » et la proposition D : « La suite $(u_n)$ n'est pas convergente. ».`,
    r`**Étape 1 — Étudier les deux premières suites.**
Pour $u_n=n^2$, les termes deviennent arbitrairement grands et positifs : la suite tend vers $+\infty$. Pour $u_n=\dfrac1n$, les termes tendent vers $0$ : la suite converge, donc elle ne tend pas vers $-\infty$.

**Étape 2 — Vérifier que $u_n=-n+3$ tend vers $-\infty$.**
Soit $A$ un réel. On veut $-n+3<A$, ce qui équivaut à $n>3-A$. En choisissant un entier $N>3-A$, on a, pour tout $n\ge N$, $u_n=-n+3<A$. La suite tend donc bien vers $-\infty$.

**Étape 3 — Écarter la dernière suite et conclure.**
La suite $u_n=(-1)^n n$ prend des valeurs positives de plus en plus grandes pour $n$ pair et des valeurs négatives de plus en plus petites en valeur absolue pour $n$ impair. Elle ne tend ni vers $+\infty$ ni vers $-\infty$. La seule suite qui tend vers $-\infty$ est donc la proposition C.

> **Conclusion.** La bonne réponse est la proposition C : « $u_n=-n+3$ ».`,
    r`**Étape 1 — Résoudre l'inégalité.**
On cherche les entiers $n\ge0$ tels que $u_n=3n-4>50$. On obtient successivement $3n>54$, puis $n>18$.

**Étape 2 — Trouver le plus petit rang.**
Le plus petit entier strictement supérieur à $18$ est $N=19$. Pour $n=18$, on a $u_{18}=54-4=50$, qui ne vérifie pas l'inégalité stricte.

**Étape 3 — Vérifier.**
Pour tout $n\ge19$, on a $3n-4\ge57-4=53>50$. Le rang $N=19$ convient donc, et aucun rang inférieur ne convient puisque le rang $18$ échoue.

> **Conclusion.** Le plus petit entier $N$ est $\boxed{19}$.`,
    r`**Étape 1 — Supposer une convergence vers un réel $L$.**
Si $(u_n)$ convergeait vers un réel $L$, il existerait un rang $N$ tel que, pour tout $n\ge N$, $\lvert u_n-L\rvert<1$, donc $u_n<L+1$.

**Étape 2 — Utiliser la limite $+\infty$.**
Or, comme $(u_n)$ tend vers $+\infty$, en prenant le seuil $A=L+1$, il existe un rang $N'$ tel que, pour tout $n\ge N'$, $u_n>L+1$. Pour $n\ge\max(N,N')$, on aurait simultanément $u_n<L+1$ et $u_n>L+1$, ce qui est impossible.

**Étape 3 — Conclure.**
Aucun réel $L$ ne peut être la limite de $(u_n)$ : une suite qui tend vers $+\infty$ ne converge donc pas vers un réel. L'affirmation est vraie.

> **Conclusion.** L'affirmation est vraie : la réponse est « vrai ».`,
    r`**Étape 1 — Écrire l'inégalité.**
On cherche les entiers $n\ge0$ tels que $u_n=1-2n<-100$. En retranchant $1$, on obtient $-2n<-101$. En divisant par $-2$, qui est négatif, le sens de l'inégalité change : $n>50{,}5$.

**Étape 2 — Déterminer le plus petit rang.**
Le plus petit entier strictement supérieur à $50{,}5$ est $N=51$. Pour $n=50$, on a $u_{50}=1-100=-99$, qui n'est pas strictement inférieur à $-100$.

**Étape 3 — Vérifier pour tout $n\ge51$.**
Pour $n\ge51$, on a $2n\ge102$, donc $u_n=1-2n\le1-102=-101<-100$. Le rang $N=51$ convient et il est minimal.

> **Conclusion.** Le plus petit entier $N$ est $\boxed{51}$.`,
    r`**Étape 1 — Étudier la suite convergente.**
La suite $u_n=\dfrac1n$ tend vers $0$ : elle est convergente, donc elle n'est pas divergente. La proposition B est à écarter.

**Étape 2 — Vérifier les trois suites divergentes.**
La suite $u_n=(-1)^n$ alterne entre $1$ et $-1$ : elle ne converge vers aucun réel, donc elle diverge. La suite $u_n=(-2)^n$ alterne de signe et sa valeur absolue $2^n$ tend vers $+\infty$ : elle diverge. Enfin, $u_n=n^2$ tend vers $+\infty$ : elle est divergente.

**Étape 3 — Conclure.**
Les suites divergentes sont donc $u_n=(-1)^n$, $u_n=(-2)^n$ et $u_n=n^2$, soit les propositions A, C et D.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $u_n=(-1)^n$ », la proposition C : « $u_n=(-2)^n$ » et la proposition D : « $u_n=n^2$ ».`,
    r`**Étape 1 — Écrire l'inégalité.**
On cherche les entiers $n\ge1$ tels que $u_n=2\sqrt n>20$. En divisant par $2$, on obtient $\sqrt n>10$. Comme les deux membres sont positifs, cela équivaut à $n>10^2=100$.

**Étape 2 — Trouver le plus petit rang.**
Le plus petit entier strictement supérieur à $100$ est $N=101$. Pour $n=100$, on a $u_{100}=2\sqrt{100}=20$, qui ne vérifie pas l'inégalité stricte.

**Étape 3 — Vérifier la propriété.**
Pour tout $n\ge101$, on a $\sqrt n>\sqrt{100}=10$, donc $u_n=2\sqrt n>20$. Le rang $N=101$ est donc bien le plus petit qui convient.

> **Conclusion.** Le plus petit entier $N$ est $\boxed{101}$.`,
    r`**Étape 1 — Écrire la définition avec des quantificateurs.**
L'affirmation « $(u_n)$ tend vers $+\infty$ » s'écrit
$$\forall A\in\mathbb{R},\ \exists N\in\mathbb{N},\ \forall n\ge N,\ u_n>A.$$
La négation échange les quantificateurs $\forall$ et $\exists$, puis nie l'inégalité finale.

**Étape 2 — Effectuer la négation.**
On obtient
$$\exists A\in\mathbb{R},\ \forall N\in\mathbb{N},\ \exists n\ge N,\ u_n\le A.$$
En effet, la négation de « $u_n>A$ » est « $u_n\le A$ », et la négation de « pour tout $n\ge N$ » est « il existe $n\ge N$ ».

**Étape 3 — Comparer avec les propositions.**
La proposition D reproduit exactement cette négation. La proposition A remplace « il existe $n\ge N$ » par « pour tout $n\ge N$ » : elle est trop forte. La proposition B garde « pour tout $A$ » au lieu de « il existe $A$ ». La proposition C conserve l'inégalité $u_n>A$ au lieu de la nier. Seule la proposition D est correcte.

> **Conclusion.** La bonne réponse est la proposition D : « Il existe $A\in\mathbb{R}$ tel que, pour tout $N\in\mathbb{N}$, il existe $n\ge N$ avec $u_n\le A$. ».`,
    r`**Étape 1 — Analyser la proposition A.**
Une suite peut tendre vers $+\infty$ sans être croissante. Par exemple, $u_n=n+2(-1)^n$ tend vers $+\infty$, car $u_n\ge n-2$ pour tout $n$. Pourtant $u_1=-1$, $u_2=4$ et $u_3=1$ : la suite n'est pas monotone. La proposition A est fausse.

**Étape 2 — Vérifier B et C.**
Si $(u_n)$ tend vers $-\infty$, elle ne peut converger vers aucun réel : elle est donc divergente. La proposition B est vraie. La suite $u_n=(-1)^n$ alterne entre $1$ et $-1$ et ne possède aucune limite : elle est divergente. La proposition C est vraie.

**Étape 3 — Réfuter D.**
La suite $u_n=(-1)^n$ est divergente, mais elle ne tend ni vers $+\infty$ ni vers $-\infty$, car ses termes restent bornés. La proposition D est donc fausse. Les seules affirmations vraies sont B et C.

> **Conclusion.** Les bonnes réponses sont la proposition B : « Si $(u_n)$ tend vers $-\infty$, alors $(u_n)$ est divergente. » et la proposition C : « La suite définie par $u_n=(-1)^n$ est divergente. ».`,
    r`**Étape 1 — Tester le rang $10$.**
Pour $n=10$, on a
$$u_{10}=10-\frac1{10}=9{,}9.$$
L'inégalité demandée est stricte : $u_{10}>9{,}9$ est donc fausse. Le rang $10$ ne convient pas.

**Étape 2 — Tester le rang $11$.**
Pour $n=11$, on a
$$u_{11}=11-\frac1{11}=\frac{120}{11}\approx10{,}909>9{,}9.$$
Le rang $11$ vérifie donc l'inégalité.

**Étape 3 — Vérifier pour tous les rangs suivants.**
Pour $n\ge11$, on a $u_n=n-\dfrac1n>n-1\ge10>9{,}9$. Ainsi, l'inégalité est vraie pour tout $n\ge11$. Comme elle échoue au rang $10$, le plus petit entier qui convient est $N=11$.

> **Conclusion.** Le plus petit entier $N$ est $\boxed{11}$.`,
    r`**Étape 1 — Se souvenir qu'une suite bornée n'est pas forcément convergente.**
La convergence d'une suite est une propriété plus forte que le caractère borné : une suite convergente est bornée, mais la réciproque est fausse.

**Étape 2 — Donner un contre-exemple.**
La suite définie par $u_n=(-1)^n$ est bornée : pour tout $n\ge0$, $\lvert u_n\rvert=1$. Pourtant, ses termes valent alternativement $1$ et $-1$ et ne se rapprochent d'aucun réel : elle est divergente.

**Étape 3 — Conclure.**
Il existe donc bien une suite bornée et divergente. L'affirmation proposée est vraie.

> **Conclusion.** L'affirmation est vraie : la réponse est « vrai ».`,
    r`**Étape 1 — Encadrer la suite.**
Pour $n\ge0$, on a $(-1)^n\in\{-1,1\}$, donc $-2\le2(-1)^n\le2$. En ajoutant $n$, on obtient
$$n-2\le u_n\le n+2.$$

**Étape 2 — Montrer que la suite tend vers $+\infty$.**
Soit $A$ un réel. Choisissons un entier $N$ tel que $N>A+2$. Pour tout $n\ge N$, on a alors
$$u_n\ge n-2\ge N-2>A.$$
La suite $(u_n)$ tend donc vers $+\infty$.

**Étape 3 — Éliminer les autres propositions.**
La suite ne tend pas vers $-\infty$, puisqu'elle dépasse n'importe quel réel $A$ à partir d'un certain rang ; elle ne diverge pas sans limite infinie pour la même raison ; enfin, elle ne converge pas vers $0$, car ses termes tendent vers $+\infty$. La proposition A est correcte. On note au passage que la suite n'est pas monotone : $u_1=-1$, $u_2=4$ et $u_3=1$.

> **Conclusion.** La bonne réponse est la proposition A : « La suite $(u_n)$ tend vers $+\infty$. ».`,
    r`**Étape 1 — Tester le rang $50$.**
Pour $n=50$, on a
$$u_{50}=\frac{50^2}{51}=\frac{2500}{51}\approx49{,}02<50.$$
Le rang $50$ ne convient donc pas. Comme la propriété doit être vraie pour tous les rangs à partir de $N$, aucun rang $N\le50$ ne peut convenir : en effet, $50$ ferait alors partie des rangs à vérifier.

**Étape 2 — Tester le rang $51$.**
Pour $n=51$, on a
$$u_{51}=\frac{51^2}{52}=\frac{2601}{52}\approx50{,}02>50.$$
Le rang $51$ vérifie l'inégalité.

**Étape 3 — Vérifier pour tout $n\ge51$.**
Pour $n\ge51$, on a $n-50\ge1$, donc
$$n^2-50(n+1)=n(n-50)-50\ge51\times1-50=1>0.$$
Ainsi $n^2>50(n+1)$, et comme $n+1>0$, on obtient $u_n=\dfrac{n^2}{n+1}>50$. Le plus petit entier convenant est donc $N=51$.

> **Conclusion.** Le plus petit entier $N$ est $\boxed{51}$.`,
    r`**Étape 1 — Analyser l'énoncé.**
L'affirmation prétend que toute suite non bornée tend nécessairement vers $+\infty$ ou vers $-\infty$. Pour la réfuter, il suffit de trouver une suite non bornée qui ne tend ni vers $+\infty$ ni vers $-\infty$.

**Étape 2 — Donner un contre-exemple.**
Considérons $u_n=(-1)^n n$ pour $n\ge1$. Cette suite n'est pas bornée : pour $n=2k$, $u_{2k}=2k$ devient arbitrairement grand, donc aucune constante ne peut majorer $\lvert u_n\rvert$ pour tout $n$.

Cependant, pour $n=2k+1$, $u_{2k+1}=-(2k+1)$ est négatif et devient arbitrairement petit. Il y a donc des termes négatifs arbitrairement grands en valeur absolue, ce qui empêche la limite $+\infty$, et des termes positifs arbitrairement grands, ce qui empêche la limite $-\infty$.

**Étape 3 — Conclure.**
La suite $u_n=(-1)^n n$ est non bornée mais ne tend ni vers $+\infty$ ni vers $-\infty$. L'affirmation proposée est donc fausse.

> **Conclusion.** L'affirmation est fausse : la réponse est « faux ».`,
    r`**Étape 1 — Minorer la suite.**
Pour $n\ge1$, on a $\left\lvert\dfrac{(-1)^n}{n}\right\rvert=\dfrac1n\le1$. Donc
$$u_n=n+\frac{(-1)^n}{n}\ge n-1.$$

**Étape 2 — Montrer la limite $+\infty$.**
Soit $A$ un réel. Choisissons un entier $N$ tel que $N>A+1$ et $N\ge1$. Pour tout $n\ge N$, on a alors
$$u_n\ge n-1\ge N-1>A.$$
Cela prouve que $(u_n)$ tend vers $+\infty$.

**Étape 3 — Éliminer les autres propositions.**
La suite ne converge pas vers $0$, car elle dépasse tout seuil $A$ à partir d'un certain rang. Elle ne tend pas vers $-\infty$ et ne diverge pas sans limite infinie, puisqu'elle tend précisément vers $+\infty$. Seule la proposition B est correcte.

> **Conclusion.** La bonne réponse est la proposition B : « La suite $(u_n)$ tend vers $+\infty$. ».`,
    r`**Étape 1 — Étudier les termes de rang pair.**
Pour $n=2k$, on a $(-1)^n=1$, donc
$$u_{2k}=2k+\frac1{2k}.$$
Cette quantité tend vers $+\infty$ quand $k$ tend vers $+\infty$. La suite prend donc des valeurs positives arbitrairement grandes.

**Étape 2 — Étudier les termes de rang impair.**
Pour $n=2k+1$, on a $(-1)^n=-1$, donc
$$u_{2k+1}=-(2k+1)+\frac1{2k+1}.$$
Cette quantité tend vers $-\infty$ quand $k$ tend vers $+\infty$. La suite prend donc aussi des valeurs négatives arbitrairement grandes en valeur absolue.

**Étape 3 — Conclure sur la nature de la suite.**
Les termes de rang pair empêchent la suite de tendre vers $-\infty$ ou de rester bornée près de $0$ ; les termes de rang impair empêchent la suite de tendre vers $+\infty$. La suite ne converge vers aucun réel et ne tend ni vers $+\infty$ ni vers $-\infty$ : elle diverge sans limite infinie. La proposition D est correcte.

> **Conclusion.** La bonne réponse est la proposition D : « La suite $(u_n)$ diverge sans tendre vers $+\infty$ ni vers $-\infty$. ».`,
  ],
  "tle-suites-limites-p3-s2": [
    r`**Étape 1 — Énoncer le théorème d'unicité.**
Si une suite $(u_n)$ converge, alors sa limite est unique : il n'existe qu'un seul réel $L$ tel que $(u_n)$ converge vers $L$.

**Étape 2 — Écarter les propositions fausses.**
La proposition A est fausse : une suite peut converger vers un réel non nul, par exemple $u_n=2+\dfrac1n$ converge vers $2$. La proposition C contredit directement le théorème. La proposition D est fausse aussi, puisque l'hypothèse de départ est justement que la suite est convergente, donc qu'elle possède une limite.

**Étape 3 — Conclure.**
La seule affirmation correcte est que la limite est unique : c'est la proposition B.

> **Conclusion.** La bonne réponse est la proposition B : « Elle est unique. ».`,
    r`**Étape 1 — Calculer la différence entre les deux limites.**
On a $L=2$ et $L'=5$, donc
$$\lvert L-L'\rvert=\lvert 2-5\rvert=\lvert -3\rvert=3.$$

**Étape 2 — Diviser par $3$.**
La démonstration pose $\varepsilon=\dfrac{\lvert L-L'\rvert}{3}$, ce qui donne
$$\varepsilon=\frac{3}{3}=1.$$

**Étape 3 — Vérifier la propriété utile.**
On a bien $\varepsilon>0$ et $2\varepsilon=2<\lvert L-L'\rvert=3$. C'est précisément ce qui rendra l'inégalité $\lvert L-L'\rvert<2\varepsilon$ contradictoire.

> **Conclusion.** On a $\varepsilon=\boxed{1}$.`,
    r`**Étape 1 — Rappeler le théorème.**
Le théorème d'unicité de la limite affirme que, si une suite $(u_n)$ converge, alors elle possède une seule limite : si elle converge vers $L$ et vers $L'$, alors nécessairement $L=L'$.

**Étape 2 — Appliquer l'hypothèse de l'énoncé.**
L'énoncé suppose précisément que la suite $(u_n)$ est convergente. Le théorème s'applique donc et permet d'affirmer que sa limite est unique.

**Étape 3 — Conclure.**
L'affirmation proposée est exactement le contenu du théorème : elle est vraie. On notera que le théorème ne dit pas qu'une suite quelconque possède une limite, mais seulement que, si elle en possède une, celle-ci est unique.

> **Conclusion.** L'affirmation est vraie : la réponse est « vrai ».`,
    r`**Étape 1 — Comprendre le rôle des deux rangs.**
L'hypothèse donne une propriété vraie pour tout $n\ge N_1$ et une autre propriété vraie pour tout $n\ge N_2$. Pour que les deux soient vraies en même temps, il faut que $n$ soit supérieur ou égal à chacun des deux rangs.

**Étape 2 — Prendre le maximum.**
On pose
$$N=\max(N_1,N_2)=\max(4,9)=9.$$
Si $n\ge9$, alors $n\ge4$ et $n\ge9$ : les deux inégalités sont donc simultanément satisfaites.

**Étape 3 — Vérifier que le choix est le plus petit possible.**
Le rang $4$ ne suffit pas, car $n=4$ n'est pas supérieur à $N_2=9$. Le plus petit entier majorant $N_1$ et $N_2$ est bien $9$.

> **Conclusion.** Le rang choisi est $N=\boxed{9}$.`,
    r`**Étape 1 — Vérifier la proposition A et la proposition B.**
Le théorème d'unicité affirme que si $(u_n)$ converge, il n'existe qu'un seul réel qui soit sa limite : la proposition A est vraie. Si $(u_n)$ converge à la fois vers $L$ et vers $L'$, alors par unicité on a $L'=L$ : la proposition B est vraie.

**Étape 2 — Réfuter la proposition C.**
La proposition C affirme qu'une suite convergente peut avoir deux limites distinctes, ce qui est exactement la négation du théorème d'unicité. Elle est donc fausse.

**Étape 3 — Vérifier la proposition D.**
Si deux raisonnements démontrent que $(u_n)$ converge, le théorème garantit qu'ils ne peuvent pas aboutir à deux valeurs différentes : la limite trouvée est nécessairement la même. La proposition D est vraie. Les affirmations vraies sont A, B et D.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Il existe un seul réel qui soit limite de $(u_n)$. », la proposition B : « Si $(u_n)$ converge aussi vers $L'$, alors $L'=L$. » et la proposition D : « Si deux raisonnements démontrent que $(u_n)$ converge, ils aboutissent nécessairement au même réel. ».`,
    r`**Étape 1 — Rappeler le début du raisonnement par l'absurde.**
On suppose que $(u_n)$ converge vers deux réels distincts $L$ et $L'$. On a donc $d=\lvert L-L'\rvert>0$. Pour obtenir une contradiction, on cherche un réel $\varepsilon>0$ tel que les deux inégalités de convergence soient incompatibles.

**Étape 2 — Justifier le choix $\varepsilon=\dfrac d3$.**
Avec ce choix, on a
$$2\varepsilon=2\times\frac d3=\frac{2d}{3}<d.$$
Ainsi, si l'on parvient à montrer $\lvert L-L'\rvert<2\varepsilon$, on obtient $d<2\varepsilon<d$, ce qui est impossible.

**Étape 3 — Éliminer les autres propositions.**
Les propositions B, C et D sont fausses : $\varepsilon$ n'a aucune raison de valoir $1$, le rang obtenu dépend de $\varepsilon$ et $\varepsilon$ est un réel strictement positif, pas nécessairement un entier. La proposition A est correcte.

> **Conclusion.** La bonne réponse est la proposition A : « Pour obtenir $2\varepsilon<\lvert L-L'\rvert$, ce qui rend l'inégalité $\lvert L-L'\rvert<2\varepsilon$ contradictoire. ».`,
    r`**Étape 1 — Calculer la distance entre $1$ et $10$.**
On a
$$\lvert L-L'\rvert=\lvert 1-10\rvert=\lvert -9\rvert=9.$$

**Étape 2 — Appliquer la formule du seuil.**
Dans la démonstration, on choisit
$$\varepsilon=\frac{\lvert L-L'\rvert}{3}=\frac93=3.$$

**Étape 3 — Vérifier la cohérence.**
On obtient $\varepsilon=3>0$ et $2\varepsilon=6<9=\lvert L-L'\rvert$. Le seuil permet donc bien d'obtenir la contradiction attendue.

> **Conclusion.** On a $\varepsilon=\boxed{3}$.`,
    r`**Étape 1 — Se placer dans la démonstration.**
On suppose que $(u_n)$ converge vers $L$ et vers $L'$ et l'on choisit $\varepsilon=\dfrac{\lvert L-L'\rvert}{3}>0$. Il existe alors des rangs $N_1$ et $N_2$ tels que, pour $n\ge\max(N_1,N_2)$,
$$\lvert u_n-L\rvert<\varepsilon\qquad\text{et}\qquad\lvert u_n-L'\rvert<\varepsilon.$$

**Étape 2 — Écrire l'inégalité triangulaire.**
On écrit $L-L'=(L-u_n)+(u_n-L')$, puis
$$\lvert L-L'\rvert\le\lvert L-u_n\rvert+\lvert u_n-L'\rvert<\varepsilon+\varepsilon=2\varepsilon.$$
C'est bien l'inégalité triangulaire qui permet de relier l'écart entre les deux limites aux écarts avec un même terme de la suite.

**Étape 3 — Conclure.**
La démonstration utilise donc effectivement l'inégalité triangulaire. L'affirmation proposée est vraie.

> **Conclusion.** L'affirmation est vraie : la réponse est « vrai ».`,
    r`**Étape 1 — Appliquer l'inégalité triangulaire.**
On a
$$\lvert L-L'\rvert=\lvert (L-u_n)+(u_n-L')\rvert\le\lvert L-u_n\rvert+\lvert u_n-L'\rvert.$$

**Étape 2 — Utiliser les deux majorations.**
Par hypothèse, $\lvert L-u_n\rvert<0{,}4$ et $\lvert u_n-L'\rvert<0{,}3$. Donc
$$\lvert L-L'\rvert<0{,}4+0{,}3=0{,}7.$$
La borne stricte obtenue est donc $M=0{,}7$.

**Étape 3 — Vérifier que l'inégalité est stricte.**
Les deux inégalités de départ sont strictes ; en les additionnant, on conserve le caractère strict. On n'a pas $\lvert L-L'\rvert\le0{,}7$ seulement, mais bien $\lvert L-L'\rvert<0{,}7$.

> **Conclusion.** La borne cherchée est $M=\boxed{0{,}7}$.`,
    r`**Étape 1 — Vérifier les propositions A, B et C.**
On raisonne par l'absurde en supposant que $(u_n)$ converge vers deux réels distincts $L$ et $L'$ : A est vraie. On pose alors $\varepsilon=\dfrac{\lvert L-L'\rvert}{3}>0$ : B est vraie. Par définition de la limite, il existe $N_1$ tel que $\lvert u_n-L\rvert<\varepsilon$ pour $n\ge N_1$ et $N_2$ tel que $\lvert u_n-L'\rvert<\varepsilon$ pour $n\ge N_2$. En posant $N=\max(N_1,N_2)$, les deux inégalités sont vraies pour tout $n\ge N$ : C est vraie.

**Étape 2 — Réfuter la proposition D.**
On sait que $\lvert L-L'\rvert>0$. L'inégalité $\lvert L-L'\rvert<\dfrac23\lvert L-L'\rvert$ équivaut, en divisant par le réel positif $\lvert L-L'\rvert$, à $1<\dfrac23$, ce qui est faux. Elle n'est donc jamais vraie, quelle que soit la petitesse de $\lvert L-L'\rvert$.

**Étape 3 — Conclure.**
Les trois premières affirmations sont vraies, la quatrième est fausse. Les affirmations vraies sont A, B et C.

> **Conclusion.** Les bonnes réponses sont la proposition A : « On suppose que $(u_n)$ converge vers deux réels distincts $L$ et $L'$. », la proposition B : « On choisit $\varepsilon=\dfrac{\lvert L-L'\rvert}{3}>0$. » et la proposition C : « Il existe $N_1$ et $N_2$ tels que, pour $n\ge\max(N_1,N_2)$, on ait $\lvert u_n-L\rvert<\varepsilon$ et $\lvert u_n-L'\rvert<\varepsilon$. ».`,
    r`**Étape 1 — Reprendre les inégalités de la démonstration.**
Sous l'hypothèse $L\ne L'$, on pose $\varepsilon=\dfrac{\lvert L-L'\rvert}{3}>0$. Pour $n$ assez grand, on a simultanément
$$\lvert u_n-L\rvert<\varepsilon\qquad\text{et}\qquad\lvert u_n-L'\rvert<\varepsilon.$$

**Étape 2 — Appliquer l'inégalité triangulaire.**
On obtient
$$\lvert L-L'\rvert\le\lvert L-u_n\rvert+\lvert u_n-L'\rvert<2\varepsilon=\frac23\lvert L-L'\rvert.$$
L'inégalité stricte finale est donc $\lvert L-L'\rvert<\dfrac23\lvert L-L'\rvert$.

**Étape 3 — Choisir la proposition et écarter les autres.**
C'est la proposition C. Les propositions A et B ne correspondent pas à l'inégalité obtenue, et la proposition D, $\lvert L-L'\rvert<0$, est impossible puisqu'une valeur absolue est toujours positive ou nulle. Notons que l'inégalité obtenue est bien contradictoire avec $L\ne L'$, car elle donnerait $1<\dfrac23$ après division par $\lvert L-L'\rvert>0$.

> **Conclusion.** La bonne réponse est la proposition C : « $\lvert L-L'\rvert<\dfrac23\lvert L-L'\rvert$ ».`,
    r`**Étape 1 — Traduire la condition d'incompatibilité.**
Supposons qu'il existe un réel $x$ tel que $\lvert x-1\rvert<\varepsilon$ et $\lvert x-1{,}5\rvert<\varepsilon$. Par l'inégalité triangulaire,
$$\lvert 1-1{,}5\rvert\le\lvert 1-x\rvert+\lvert x-1{,}5\rvert<\varepsilon+\varepsilon=2\varepsilon.$$
Or $\lvert 1-1{,}5\rvert=0{,}5$, donc une telle situation exige $0{,}5<2\varepsilon$, c'est-à-dire $\varepsilon>0{,}25$.

**Étape 2 — En déduire les valeurs qui rendent la situation impossible.**
Si $\varepsilon\le0{,}25$, alors $2\varepsilon\le0{,}5$, et l'inégalité $0{,}5<2\varepsilon$ est impossible. Il n'existe donc aucun réel $x$ vérifiant simultanément les deux inégalités. En particulier, $\varepsilon=0{,}25$ convient.

**Étape 3 — Vérifier que toute valeur plus grande est possible.**
Si $\varepsilon>0{,}25$, le réel $x=1{,}25$ vérifie
$$\lvert x-1\rvert=0{,}25<\varepsilon\qquad\text{et}\qquad\lvert x-1{,}5\rvert=0{,}25<\varepsilon.$$
La situation est donc possible. La plus grande valeur rendant la situation impossible est ainsi $0{,}25$.

> **Conclusion.** La plus grande valeur cherchée est $\boxed{0{,}25}$.`,
    r`**Étape 1 — Vérifier la proposition A.**
Si $(u_n)$ converge vers $2$, le théorème d'unicité affirme que toute autre limite éventuelle doit être égale à $2$. Elle ne peut donc pas converger vers $3$. La proposition A est vraie.

**Étape 2 — Réfuter la proposition B et vérifier C.**
La proposition B contredit directement l'unicité de la limite : elle est fausse. La proposition C est la reformulation de cette impossibilité : si la limite est $2$ et que $2\ne3$, la suite ne peut pas converger vers $3$. Elle est donc vraie.

**Étape 3 — Réfuter la proposition D.**
Le théorème d'unicité dit seulement que, si une suite converge, sa limite est unique. Il n'affirme pas l'existence d'une limite pour toute suite. Par exemple, la suite $u_n=(-1)^n$ n'a pas de limite. La proposition D est fausse. Les affirmations vraies sont A et C.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Si $(u_n)$ converge vers $2$, elle ne peut pas converger vers $3$. » et la proposition C : « Si $(u_n)$ converge vers $2$, alors l'affirmation « $(u_n)$ converge vers $3$ » est fausse. ».`,
    r`**Étape 1 — Montrer que $5$ est une limite de la suite.**
Soit $\varepsilon>0$. Par la propriété d'Archimède, il existe un entier $N\ge1$ tel que $\dfrac1N<\varepsilon$. Pour tout $n\ge N$, on a $\dfrac1n\le\dfrac1N<\varepsilon$, donc par hypothèse
$$\lvert u_n-5\rvert<\frac1n\le\frac1N<\varepsilon.$$
Ainsi, $(u_n)$ converge vers $5$.

**Étape 2 — Utiliser l'unicité de la limite.**
L'énoncé suppose par ailleurs que $(u_n)$ converge vers un réel $L$. La suite possède donc deux limites : $L$ et $5$. Par le théorème d'unicité de la limite, ces deux réels sont nécessairement égaux.

**Étape 3 — Conclure.**
On obtient $L=5$. La valeur de la limite ne dépend pas du choix de $n$ dans l'encadrement : c'est bien $5$.

> **Conclusion.** On a $L=\boxed{5}$.`,
    r`**Étape 1 — Distinguer existence et unicité.**
Le théorème d'unicité de la limite énonce : « si une suite converge, alors sa limite est unique ». Il suppose donc l'existence d'une limite et conclut son unicité. Il ne dit rien sur l'existence de la limite pour une suite quelconque.

**Étape 2 — Donner un contre-exemple à l'affirmation de l'énoncé.**
La suite définie par $u_n=(-1)^n$ prend alternativement les valeurs $1$ et $-1$. Ses termes ne se rapprochent d'aucun réel : elle n'a pas de limite. Le théorème d'unicité ne s'applique donc pas à cette suite et ne peut pas garantir qu'elle possède une limite.

**Étape 3 — Conclure.**
L'affirmation proposée confond existence et unicité : elle est fausse.

> **Conclusion.** L'affirmation est fausse : la réponse est « faux ».`,
    r`**Étape 1 — Raisonner par l'absurde.**
Supposons que $L\ne L'$ et posons $d=\lvert L-L'\rvert>0$. L'hypothèse dit que, pour tout entier $n\ge1$, $d<\dfrac1n$.

**Étape 2 — Utiliser la propriété d'Archimède.**
Comme $d>0$, il existe un entier $n\ge1$ tel que $\dfrac1n<d$ (il suffit de choisir $n>\dfrac1d$). Mais l'hypothèse donne aussi $d<\dfrac1n$. On obtient donc $d<\dfrac1n<d$, ce qui est impossible.

**Étape 3 — Conclure et écarter les autres propositions.**
L'hypothèse $d>0$ est donc absurde : on a $d=0$, c'est-à-dire $L=L'$. La proposition A est vraie. La proposition B est fausse, car si $L-L'=1$, alors $\lvert L-L'\rvert=1$ n'est pas inférieur à $1$ pour $n=1$. Les propositions C et D contredisent le résultat $L=L'$.

> **Conclusion.** La bonne réponse est la proposition A : « $L=L'$. ».`,
    r`**Étape 1 — Supposer l'écart strictement positif.**
Notons $d=\lvert L-L'\rvert$. On sait que $d\ge0$. Supposons $d>0$ et choisissons $\varepsilon=\dfrac d2$. Ce réel est strictement positif.

**Étape 2 — Appliquer l'hypothèse et obtenir une contradiction.**
L'hypothèse affirmant que $d<\varepsilon$ pour tout $\varepsilon>0$, elle s'applique en particulier à $\varepsilon=\dfrac d2$. On obtient
$$d<\frac d2.$$
Comme $d>0$, on peut diviser par $d$ et obtenir $1<\dfrac12$, ce qui est faux.

**Étape 3 — Conclure.**
L'hypothèse $d>0$ est donc impossible ; comme $d\ge0$, on a nécessairement $d=0$. La valeur de $\lvert L-L'\rvert$ est donc nulle, ce qui signifie aussi que $L=L'$.

> **Conclusion.** On a $\lvert L-L'\rvert=\boxed{0}$.`,
    r`**Étape 1 — Rappeler l'unicité.**
Si une suite $(u_n)$ converge vers $L$, alors $L$ est sa seule limite. Il n'existe aucun autre réel $L'$ vers lequel la suite pourrait converger.

**Étape 2 — Analyser la condition proposée.**
L'énoncé suggère qu'une seconde limite $L'\ne L$ serait possible dès que l'écart $\lvert L-L'\rvert$ est très petit. Or, aussi petit que soit cet écart, il reste strictement positif puisque $L'\ne L$. Le théorème d'unicité s'applique sans condition de taille sur l'écart : il interdit toute seconde limite distincte.

**Étape 3 — Conclure.**
L'affirmation proposée est donc fausse : une suite convergente ne peut pas converger vers un autre réel que sa limite, même très proche.

> **Conclusion.** L'affirmation est fausse : la réponse est « faux ».`,
    r`**Étape 1 — Justifier la réunion des deux conditions.**
Pour un $\varepsilon>0$ fixé, la convergence de $(u_n)$ vers $L$ donne un rang $N_1$ tel que $\lvert u_n-L\rvert<\varepsilon$ pour tout $n\ge N_1$. La convergence vers $L'$ donne un rang $N_2$ tel que $\lvert u_n-L'\rvert<\varepsilon$ pour tout $n\ge N_2$. En posant $N=\max(N_1,N_2)$, les deux inégalités sont vraies pour tout $n\ge N$.

**Étape 2 — Valider l'inégalité et la conclusion.**
Pour $n\ge N$, l'inégalité triangulaire donne
$$\lvert L-L'\rvert\le\lvert L-u_n\rvert+\lvert u_n-L'\rvert<\varepsilon+\varepsilon=2\varepsilon.$$
Comme cela vaut pour tout $\varepsilon>0$, on a nécessairement $\lvert L-L'\rvert=0$ : en effet, si $d=\lvert L-L'\rvert>0$, le choix $\varepsilon=\dfrac d2$ donnerait $d<2\times\dfrac d2=d$, contradiction. Donc $L=L'$.

**Étape 3 — Comparer avec les autres propositions.**
Le raisonnement de l'élève est donc correct : il n'y a pas besoin de rangs différents, l'inégalité triangulaire est bien dans le bon sens et le passage à la limite sur $\varepsilon$ est valide. La proposition D est correcte. Les propositions A, B et C sont fausses.

> **Conclusion.** La bonne réponse est la proposition D : « Il est correct : on peut choisir le même rang $N$ en prenant le maximum des rangs associés à chaque limite. ».`,
    r`**Étape 1 — Étudier la suite $u_n=(-1)^n$.**
Pour $n$ pair, $u_n=1$ ; pour $n$ impair, $u_n=-1$. Les termes ne restent pas dans un intervalle de rayon $\dfrac12$ autour d'un réel $L$ : si $L\ne1$, les termes pairs restent à distance au moins $1$ de $L$ pour une infinité de rangs, et si $L=1$, les termes impairs restent à distance $2$ de $1$. La suite ne converge donc vers aucun réel.

**Étape 2 — Vérifier le champ d'application du théorème.**
Le théorème d'unicité s'applique aux suites qui convergent. Ici, la suite $(-1)^n$ ne converge pas : le théorème ne permet donc pas de lui attribuer une limite unique. Il n'y a pas de contradiction avec le théorème, puisque son hypothèse n'est pas satisfaite.

**Étape 3 — Éliminer les autres propositions.**
La proposition A est fausse : la suite ne converge ni vers $1$ ni vers $-1$, et l'unicité n'est pas contredite. La proposition C est fausse pour la même raison, et la proposition D est fausse car la suite alterne entre $1$ et $-1$ sans se rapprocher de $0$. La proposition B est correcte.

> **Conclusion.** La bonne réponse est la proposition B : « Elle ne converge vers aucun réel, donc le théorème d'unicité ne s'applique pas. ».`,
  ],
  "tle-suites-limites-p3-s3": [
    r`**Étape 1 — Énoncer le théorème.**
Le théorème affirme que si une suite $(u_n)$ converge, alors elle est bornée : il existe un réel $M\ge0$ tel que $\lvert u_n\rvert\le M$ pour tout $n\in\mathbb{N}$.

**Étape 2 — Écarter les propositions fausses.**
La convergence n'impose ni la croissance, ni la positivité, ni la constance. Par exemple, la suite $u_n=\dfrac1{n+1}$ converge vers $0$, mais elle est strictement décroissante, positive et non constante. La suite $u_n=-\dfrac1{n+1}$ converge vers $0$ tout en étant strictement négative. Les propositions A, C et D sont donc fausses.

**Étape 3 — Conclure.**
La seule affirmation toujours vraie est que la suite est bornée : c'est la proposition B.

> **Conclusion.** La bonne réponse est la proposition B : « Elle est bornée. ».`,
    r`**Étape 1 — Écrire l'inégalité obtenue pour $\varepsilon=1$.**
Par définition de la convergence vers $L=3$, avec $\varepsilon=1>0$, il existe un rang $N$ tel que, pour tout $n\ge N$,
$$\lvert u_n-3\rvert<1.$$

**Étape 2 — Appliquer l'inégalité triangulaire.**
On écrit $u_n=(u_n-3)+3$, donc
$$\lvert u_n\rvert\le\lvert u_n-3\rvert+\lvert 3\rvert<1+3=4.$$
Ainsi, la valeur $M_1=\lvert L\rvert+1$ vaut $4$ et majore strictement $\lvert u_n\rvert$ pour tout $n\ge N$.

**Étape 3 — Conclure.**
On a bien $M_1=\lvert 3\rvert+1=4$. Cette majoration ne concerne que les rangs $n\ge N$ ; les premiers termes seront traités séparément dans la preuve complète.

> **Conclusion.** La valeur cherchée est $M_1=\boxed{4}$.`,
    r`**Étape 1 — Rappeler le théorème.**
Toute suite convergente est bornée : si $(u_n)$ converge vers $L$, il existe un réel $M$ tel que $\lvert u_n\rvert\le M$ pour tout $n\in\mathbb{N}$.

**Étape 2 — Idée de la démonstration.**
Avec $\varepsilon=1$, il existe $N$ tel que $\lvert u_n-L\rvert<1$ pour $n\ge N$. L'inégalité triangulaire donne alors $\lvert u_n\rvert<\lvert L\rvert+1$ pour ces rangs. Les termes $u_0,\ldots,u_{N-1}$ sont en nombre fini, donc bornés par un réel $M_0$. En prenant $M=\max(M_0,\lvert L\rvert+1)$, on obtient $\lvert u_n\rvert\le M$ pour tout $n$.

**Étape 3 — Conclure.**
L'affirmation proposée est exactement le théorème : elle est vraie.

> **Conclusion.** L'affirmation est vraie : la réponse est « vrai ».`,
    r`**Étape 1 — Calculer les deux quantités à comparer.**
On a $M_0=5$ et $\lvert L\rvert+1=4$. Le réel $M$ est défini comme le maximum de ces deux nombres :
$$M=\max(M_0,\lvert L\rvert+1)=\max(5,4).$$

**Étape 2 — Déterminer le maximum.**
Comme $5>4$, le maximum vaut $5$. Ainsi $M=5$.

**Étape 3 — Vérifier le rôle de $M$.**
Pour les rangs $n\ge N$, on a $\lvert u_n\rvert<4\le5$ ; pour les premiers rangs, $\lvert u_n\rvert\le M_0=5$. Dans les deux cas, $\lvert u_n\rvert\le5$. Le choix du maximum assure bien la majoration globale.

> **Conclusion.** On a $M=\boxed{5}$.`,
    r`**Étape 1 — Vérifier la proposition A.**
C'est le théorème du cours : si $(u_n)$ converge, alors elle est bornée. La proposition A est vraie.

**Étape 2 — Réfuter la proposition B.**
La réciproque est fausse. La suite $u_n=(-1)^n$ est bornée, car $\lvert u_n\rvert=1$ pour tout $n$, mais elle alterne entre $1$ et $-1$ et ne converge vers aucun réel. La proposition B est fausse.

**Étape 3 — Analyser les propositions C et D.**
La proposition C est la contraposée de la proposition A : « si $(u_n)$ n'est pas bornée, alors $(u_n)$ ne converge pas », c'est-à-dire qu'elle diverge. Elle est donc vraie. La proposition D est fausse, car la suite $u_n=(-1)^n$ est divergente tout en étant bornée. Les affirmations vraies sont A et C.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Toute suite convergente est bornée. » et la proposition C : « Toute suite non bornée est divergente. ».`,
    r`**Étape 1 — Comprendre le rôle de $\varepsilon$.**
Dans la définition de la convergence, on peut choisir n'importe quel réel $\varepsilon>0$. Pour obtenir une majoration des termes à partir d'un certain rang, il suffit d'en choisir un fixe et positif.

**Étape 2 — Justifier le choix $\varepsilon=1$.**
Le choix $\varepsilon=1$ est le plus simple : il donne $\lvert u_n-L\rvert<1$ pour $n\ge N$, puis $\lvert u_n\rvert<\lvert L\rvert+1$. Ce n'est pas la seule valeur possible, mais elle est commode et positive.

**Étape 3 — Éliminer les autres propositions.**
Avec $\varepsilon=\lvert L\rvert$, on aurait $\varepsilon=0$ lorsque $L=0$, ce qui est interdit car $\varepsilon$ doit être strictement positif. Le choix $\varepsilon=0$ est également impossible. Enfin, $M_0$ est une borne des premiers termes, pas un seuil de convergence. La proposition B est correcte.

> **Conclusion.** La bonne réponse est la proposition B : « $\varepsilon=1$ ».`,
    r`**Étape 1 — Écrire l'inégalité de convergence.**
La suite converge vers $L=-2$. Avec $\varepsilon=1$, il existe un rang $N$ tel que, pour tout $n\ge N$,
$$\lvert u_n-(-2)\rvert=\lvert u_n+2\rvert<1.$$

**Étape 2 — Majorer la valeur absolue de $u_n$.**
On écrit $u_n=(u_n-L)+L$, donc par l'inégalité triangulaire
$$\lvert u_n\rvert\le\lvert u_n-L\rvert+\lvert L\rvert<1+\lvert -2\rvert=1+2=3.$$

**Étape 3 — Conclure.**
La valeur $M_1=\lvert L\rvert+1=3$ majore strictement $\lvert u_n\rvert$ pour tout $n\ge N$. On notera que le signe de $L$ n'intervient pas : seule sa valeur absolue compte.

> **Conclusion.** La valeur cherchée est $M_1=\boxed{3}$.`,
    r`**Étape 1 — Énoncer la réciproque à tester.**
Le théorème dit : « si $(u_n)$ converge, alors $(u_n)$ est bornée ». Sa réciproque serait : « si $(u_n)$ est bornée, alors $(u_n)$ converge ». Il s'agit de déterminer si cette implication est toujours vraie.

**Étape 2 — Chercher un contre-exemple.**
La suite définie par $u_n=(-1)^n$ vérifie $\lvert u_n\rvert=1$ pour tout $n\ge0$ : elle est donc bornée par $1$. Pourtant, ses termes valent alternativement $1$ et $-1$ et ne se rapprochent d'aucun réel. Elle ne converge pas.

**Étape 3 — Conclure.**
Une suite bornée peut donc être divergente : la réciproque est fausse. L'affirmation proposée est fausse.

> **Conclusion.** L'affirmation est fausse : la réponse est « faux ».`,
    r`**Étape 1 — Calculer $\lvert L\rvert+1$.**
On a $L=-8$, donc $\lvert L\rvert=8$ et
$$\lvert L\rvert+1=8+1=9.$$

**Étape 2 — Comparer avec $M_0$.**
On sait que $M_0=6$. Il faut prendre le maximum des deux valeurs :
$$M=\max(M_0,\lvert L\rvert+1)=\max(6,9).$$

**Étape 3 — Conclure.**
Comme $9>6$, le maximum vaut $9$. La borne $M=9$ majore les premiers termes (par $M_0=6$) et les termes d'indice assez grand (par $\lvert L\rvert+1=9$).

> **Conclusion.** On a $M=\boxed{9}$.`,
    r`**Étape 1 — Vérifier les propositions A, B et C.**
Avec $\varepsilon=1$, la convergence de $(u_n)$ vers $L$ donne un rang $N$ tel que $\lvert u_n-L\rvert<1$ pour tout $n\ge N$ : la proposition A est vraie. L'inégalité triangulaire donne alors
$$\lvert u_n\rvert\le\lvert u_n-L\rvert+\lvert L\rvert<\lvert L\rvert+1$$
pour $n\ge N$ : la proposition B est vraie. Les termes $u_0,\ldots,u_{N-1}$ sont en nombre fini, donc leur maximum en valeur absolue existe et fournit un réel $M_0$ qui les majore : la proposition C est vraie.

**Étape 2 — Réfuter la proposition D.**
La majoration $\lvert u_n\rvert<\lvert L\rvert+1$ n'est valable que pour $n\ge N$. Les premiers termes peuvent être beaucoup plus grands. Par exemple, si $u_0=100$ et si $u_n=\dfrac1n$ pour $n\ge1$, la suite converge vers $0$, mais $\lvert u_0\rvert=100$ dépasse largement $\lvert L\rvert+1=1$. Il faut donc prendre le maximum avec $M_0$.

**Étape 3 — Conclure.**
Les affirmations vraies sont A, B et C ; la proposition D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « On choisit $\varepsilon=1$ et on obtient un rang $N$ tel que $\lvert u_n-L\rvert<1$ pour tout $n\ge N$. », la proposition B : « Pour $n\ge N$, on a $\lvert u_n\rvert\le\lvert u_n-L\rvert+\lvert L\rvert<\lvert L\rvert+1$. » et la proposition C : « Les termes $u_0,u_1,\ldots,u_{N-1}$ sont en nombre fini, donc majorés en valeur absolue par un réel $M_0$. ».`,
    r`**Étape 1 — Analyser les propositions A, B et D.**
Une suite bornée n'est pas nécessairement convergente : c'est la réciproque fausse du théorème. Elle n'est pas non plus nécessairement croissante ni constante. Les propositions A, B et D sont donc fausses en général.

**Étape 2 — Vérifier la proposition C.**
La suite $u_n=(-1)^n$ est bornée, car $\lvert u_n\rvert=1$ pour tout $n$, et elle est pourtant divergente : ses termes alternent entre $1$ et $-1$ sans limite. Une suite bornée peut donc être divergente.

**Étape 3 — Conclure.**
La proposition C est la seule correcte.

> **Conclusion.** La bonne réponse est la proposition C : « Elle peut être divergente. ».`,
    r`**Étape 1 — Calculer la distance à la limite.**
On a $u_n-3=\dfrac1n$, donc
$$\lvert u_n-3\rvert=\frac1n.$$
On cherche les entiers $n\ge1$ tels que $\dfrac1n<1$.

**Étape 2 — Résoudre l'inégalité.**
Comme $n>0$, l'inégalité $\dfrac1n<1$ équivaut à $n>1$. Le plus petit entier $n\ge1$ strictement supérieur à $1$ est $N=2$.

**Étape 3 — Vérifier le rang $1$.**
Pour $n=1$, on a $\lvert u_1-3\rvert=1$, ce qui ne vérifie pas l'inégalité stricte. Pour tout $n\ge2$, on a $\dfrac1n\le\dfrac12<1$. Le plus petit rang qui convient est donc bien $N=2$.

> **Conclusion.** Le plus petit entier $N$ est $\boxed{2}$.`,
    r`**Étape 1 — Vérifier les deux premières suites.**
La suite $u_n=(-1)^n$ vérifie $\lvert u_n\rvert=1$ pour tout $n\ge0$ : elle est donc bornée. La suite $u_n=n^2$ prend des valeurs arbitrairement grandes : pour tout $M>0$, il existe $n$ tel que $n^2>M$, donc elle n'est pas bornée.

**Étape 2 — Étudier la troisième suite.**
On a
$$u_n=\frac{2n+1}{n+1}=\frac{2(n+1)-1}{n+1}=2-\frac1{n+1}.$$
Pour $n\ge0$, on a $0<\dfrac1{n+1}\le1$, donc $1\le u_n<2$. Ainsi $\lvert u_n\rvert\le2$ pour tout $n\ge0$ : la suite est bornée.

**Étape 3 — Étudier la quatrième suite.**
On a $u_n=n+(-1)^n\ge n-1$. Cette quantité tend vers $+\infty$ : la suite n'est pas bornée. Les suites bornées sont donc les propositions A et C.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $u_n=(-1)^n$ » et la proposition C : « $u_n=\dfrac{2n+1}{n+1}$ ».`,
    r`**Étape 1 — Calculer la distance à $3$.**
On a
$$u_n-3=\frac{3n+2}{n+1}-3=\frac{3n+2-3n-3}{n+1}=\frac{-1}{n+1}.$$
Comme $n\ge0$, on a $\lvert u_n-3\rvert=\dfrac1{n+1}$.

**Étape 2 — Résoudre l'inégalité.**
On veut $\dfrac1{n+1}<1$, ce qui équivaut à $n+1>1$, soit $n>0$. Parmi les entiers $n\ge0$, le plus petit qui convient est donc $N=1$.

**Étape 3 — Vérifier le rang $0$.**
Pour $n=0$, on a $\lvert u_0-3\rvert=1$, ce qui ne vérifie pas l'inégalité stricte. Pour tout $n\ge1$, on a $\lvert u_n-3\rvert=\dfrac1{n+1}\le\dfrac12<1$. Le rang minimal est bien $N=1$.

> **Conclusion.** Le plus petit entier $N$ est $\boxed{1}$.`,
    r`**Étape 1 — Rappeler ce que le théorème permet de conclure.**
Le théorème affirme que la convergence entraîne la bornitude. Il ne dit pas que la bornitude entraîne la convergence : c'est une implication dans un seul sens.

**Étape 2 — Examiner la suite proposée.**
La suite $u_n=(-1)^n$ est bien bornée, puisque $\lvert u_n\rvert=1$ pour tout $n\ge0$. Cependant, elle prend alternativement les valeurs $1$ et $-1$ et ne converge vers aucun réel : elle est divergente.

**Étape 3 — Conclure.**
Le fait d'être bornée ne suffit donc pas à garantir la convergence. L'affirmation proposée est fausse.

> **Conclusion.** L'affirmation est fausse : la réponse est « faux ».`,
    r`**Étape 1 — Identifier la portée de la majoration.**
Avec $\varepsilon=1$, la convergence donne un rang $N$ tel que $\lvert u_n-L\rvert<1$ pour $n\ge N$. L'inégalité triangulaire fournit alors $\lvert u_n\rvert<\lvert L\rvert+1$, mais seulement pour ces rangs $n\ge N$.

**Étape 2 — Repérer l'erreur.**
L'élève écrit que cette majoration vaut « pour tout $n\in\mathbb{N}$ ». C'est faux : les termes $u_0,\ldots,u_{N-1}$ ne sont pas concernés par l'inégalité $\lvert u_n-L\rvert<1$ et peuvent avoir une valeur absolue bien supérieure à $\lvert L\rvert+1$.

**Étape 3 — Énoncer la correction et conclure.**
Il faut majorer les premiers termes par un réel $M_0$, puis poser $M=\max(M_0,\lvert L\rvert+1)$. L'erreur est donc décrite par la proposition C. Les propositions A, B et D sont fausses : le raisonnement n'est pas correct, $\varepsilon=1>0$ est bien vérifié et $\varepsilon=\lvert L\rvert$ pourrait être nul.

> **Conclusion.** La bonne réponse est la proposition C : « Il applique la majoration à tous les rangs $n\in\mathbb{N}$, alors qu'elle n'est valable que pour $n\ge N$ : les premiers termes doivent être traités à part. ».`,
    r`**Étape 1 — Déterminer le rang $N$.**
Pour $n\ge1$, on a $\lvert u_n-0\rvert=\dfrac1n$. On cherche le plus petit $N\ge1$ tel que $\dfrac1n<1$ pour tout $n\ge N$. Or $\dfrac1n<1$ équivaut à $n>1$, donc $N=2$. Pour $n=1$, on a en effet $\lvert u_1\rvert=1$, qui n'est pas strictement inférieur à $1$.

**Étape 2 — Calculer $M_0$.**
Les premiers termes concernés sont $u_0$ et $u_1$. On a $\lvert u_0\rvert=10$ et $\lvert u_1\rvert=1$, donc
$$M_0=\max(\lvert u_0\rvert,\lvert u_1\rvert)=\max(10,1)=10.$$

**Étape 3 — Calculer $M$ et vérifier.**
La limite est $L=0$, donc $\lvert L\rvert+1=1$. Ainsi
$$M=\max(M_0,\lvert L\rvert+1)=\max(10,1)=10.$$
On vérifie que $\lvert u_n\rvert\le10$ pour tout $n\ge0$ : c'est vrai pour $u_0=10$ et pour $u_n=\dfrac1n\le1$ lorsque $n\ge1$. Le grand premier terme impose donc la borne $10$.

> **Conclusion.** On a $M=\boxed{10}$.`,
    r`**Étape 1 — Énoncer le théorème et sa contraposée.**
Le théorème dit : « si $(u_n)$ converge, alors $(u_n)$ est bornée ». La contraposée est : « si $(u_n)$ n'est pas bornée, alors $(u_n)$ ne converge pas ». Dire qu'une suite ne converge pas signifie qu'elle est divergente.

**Étape 2 — Appliquer la contraposée.**
Ainsi, toute suite non bornée est nécessairement divergente. La contraposée est logiquement équivalente au théorème, donc on peut l'utiliser sans restriction.

**Étape 3 — Conclure.**
L'affirmation proposée est exactement la contraposée du théorème : elle est vraie.

> **Conclusion.** L'affirmation est vraie : la réponse est « vrai ».`,
    r`**Étape 1 — Utiliser la contraposée du théorème.**
Si une suite $(u_n)$ est non bornée, elle ne peut pas être convergente : sinon, le théorème « une suite convergente est bornée » serait contredit. Une suite non bornée est donc nécessairement divergente. Cela élimine les propositions B et C.

**Étape 2 — Examiner la proposition A.**
Une suite non bornée ne tend pas forcément vers $+\infty$ ou vers $-\infty$. Par exemple, la suite $u_n=(-1)^n n$ n'est pas bornée, car $\lvert u_n\rvert=n$ prend des valeurs arbitrairement grandes. Pourtant, ses termes de rang pair tendent vers $+\infty$ et ses termes de rang impair vers $-\infty$ : elle ne tend ni vers $+\infty$ ni vers $-\infty$. La proposition A est fausse.

**Étape 3 — Conclure.**
Une suite non bornée est divergente, mais sa divergence n'est pas nécessairement une limite infinie. La proposition D est correcte.

> **Conclusion.** La bonne réponse est la proposition D : « Elle est divergente, mais elle ne tend pas nécessairement vers $+\infty$ ou vers $-\infty$. ».`,
    r`**Étape 1 — Vérifier la majoration pour les rangs $n\ge N$.**
Par construction, avec $\varepsilon=1$, il existe $N$ tel que $\lvert u_n-L\rvert<1$ pour $n\ge N$. L'inégalité triangulaire donne alors
$$\lvert u_n\rvert\le\lvert u_n-L\rvert+\lvert L\rvert<\lvert L\rvert+1\le M,$$
puisque $M=\max(M_0,\lvert L\rvert+1)\ge\lvert L\rvert+1$.

**Étape 2 — Vérifier la majoration pour les premiers rangs.**
Pour $n<N$, on a $\lvert u_n\rvert\le M_0$ par définition de $M_0$, et $M_0\le M$ puisque $M$ est le maximum de $M_0$ et de $\lvert L\rvert+1$. Ainsi $\lvert u_n\rvert\le M$ pour tout $n\in\mathbb{N}$. La proposition A est vraie.

**Étape 3 — Éliminer les autres propositions.**
La proposition B est fausse en général : si $M_0>\lvert L\rvert+1$, alors $M=M_0\ne\lvert L\rvert+1$. La proposition C est fausse : $M$ est une borne, pas nécessairement un terme de la suite. La proposition D est fausse, car $\lvert L\rvert+1$ dépend de $L$ et $M$ aussi. Seule la proposition A est correcte.

> **Conclusion.** La bonne réponse est la proposition A : « $M=\max(M_0,\lvert L\rvert+1)$ et $\lvert u_n\rvert\le M$ pour tout $n\in\mathbb{N}$. ».`,
  ],
  "tle-suites-limites-p3-s4": [
    r`**Étape 1 — Énoncer le théorème et sa contraposée.**
Le théorème affirme que toute suite convergente est bornée. Sa contraposée est : si une suite n'est pas bornée, alors elle ne converge pas, c'est-à-dire qu'elle est divergente.

**Étape 2 — Appliquer à la suite donnée.**
La suite $(u_n)$ est supposée non bornée. Par la contraposée, elle ne peut donc pas converger. Les propositions A et B, qui envisagent une convergence possible, sont fausses.

**Étape 3 — Écarter la dernière proposition et conclure.**
La proposition D est absente de sens ici : la limite n'existe pas, on ne peut pas faire dépendre la conclusion de sa valeur. La proposition C traduit exactement la contraposée du théorème : elle est correcte.

> **Conclusion.** La bonne réponse est la proposition C : « Non : par contraposée, une suite convergente est bornée. ».`,
    r`**Étape 1 — Simplifier la valeur absolue.**
Pour $n\ge1$, on a $u_n=\dfrac1n>0$, donc $\lvert u_n\rvert=\dfrac1n$. La condition $\lvert u_n\rvert<0{,}1$ s'écrit
$$\frac1n<\frac1{10}.$$
Comme $n>0$, elle équivaut à $n>10$.

**Étape 2 — Déterminer le plus petit rang.**
Le plus petit entier strictement supérieur à $10$ est $N=11$. Pour $n=10$, on a $\dfrac1{10}=0{,}1$, ce qui ne vérifie pas l'inégalité stricte.

**Étape 3 — Vérifier.**
Pour tout $n\ge11$, on a $n>10$, donc $\lvert u_n\rvert=\dfrac1n<\dfrac1{10}=0{,}1$. Le rang $N=11$ est donc bien le plus petit qui convient.

> **Conclusion.** Le plus petit entier $N$ est $\boxed{11}$.`,
    r`**Étape 1 — Rappeler la contraposée.**
Le théorème « une suite convergente est bornée » a pour contraposée : « une suite non bornée n'est pas convergente », c'est-à-dire qu'elle est divergente.

**Étape 2 — Appliquer l'hypothèse.**
L'énoncé suppose que la suite $(u_n)$ n'est pas bornée. La contraposée s'applique directement : $(u_n)$ ne peut pas converger.

**Étape 3 — Conclure.**
Une suite non bornée est donc toujours divergente. L'affirmation proposée est vraie. On notera que la réciproque est fausse : une suite divergente peut être bornée, comme $(-1)^n$.

> **Conclusion.** L'affirmation est vraie : la réponse est « vrai ».`,
    r`**Étape 1 — Encadrer $\sqrt{50}$.**
On a $7^2=49\le50<64=8^2$. Comme la fonction racine carrée est croissante sur $[0,+\infty[$, on en déduit
$$7\le\sqrt{50}<8.$$
La partie entière de $\sqrt{50}$ est donc $\lfloor\sqrt{50}\rfloor=7$.

**Étape 2 — Appliquer la formule du cours.**
La méthode du cours pose $N=\lfloor\sqrt A\rfloor+1$. Pour $A=50$, on obtient
$$N=7+1=8.$$

**Étape 3 — Vérifier la propriété.**
Pour tout $n\ge8$, on a $n^2\ge64>50=A$. Le rang $8$ convient. De plus, pour $n=7$, on a $7^2=49\le50$, donc $7$ ne convient pas : $N=8$ est bien le plus petit rang possible.

> **Conclusion.** La valeur obtenue est $N=\boxed{8}$.`,
    r`**Étape 1 — Étudier les deux premières suites.**
Pour $u_n=n^2$, les termes deviennent arbitrairement grands : pour tout réel $M>0$, il existe un entier $n$ tel que $n^2>M$. La suite n'est donc pas bornée. Pour $u_n=(-1)^n$, on a $\lvert u_n\rvert=1$ pour tout $n\ge0$ : la suite est bornée par $1$.

**Étape 2 — Étudier les deux dernières suites.**
Pour $u_n=(-1)^n2^n$, on a $\lvert u_n\rvert=2^n$, qui tend vers $+\infty$ : la suite n'est pas bornée. Pour $u_n=\dfrac1n$, on a $0<\dfrac1n\le1$ pour tout $n\ge1$ : la suite est bornée par $1$.

**Étape 3 — Conclure.**
Les suites non bornées, qui ne peuvent pas converger par contraposée du théorème, sont $u_n=n^2$ et $u_n=(-1)^n2^n$, c'est-à-dire les propositions A et C.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $u_n=n^2$ » et la proposition C : « $u_n=(-1)^n 2^n$ ».`,
    r`**Étape 1 — Vérifier que la suite est bornée.**
Pour tout $n\ge0$, on a $\lvert u_n\rvert=\lvert(-1)^n\rvert=1$. La suite est donc bornée par $1$. Cela exclut la proposition C, qui affirme qu'elle tend vers $+\infty$.

**Étape 2 — Étudier la convergence.**
Les termes de rang pair valent $1$ et ceux de rang impair valent $-1$. La suite alterne entre deux valeurs distinctes et ne se rapproche d'aucun réel : elle ne converge ni vers $0$, ni vers $1$, ni vers aucun autre réel. Les propositions A et B sont donc fausses.

**Étape 3 — Conclure.**
La suite est divergente bien qu'elle soit bornée : le caractère borné est une condition nécessaire à la convergence, mais pas une condition suffisante. La proposition D est correcte.

> **Conclusion.** La bonne réponse est la proposition D : « Elle est divergente : le caractère borné ne suffit pas à assurer la convergence. ».`,
    r`**Étape 1 — Écrire l'inégalité.**
Pour $n\ge1$, on a $u_n=\dfrac1{\sqrt n}>0$, donc $\lvert u_n\rvert=\dfrac1{\sqrt n}$. On veut
$$\frac1{\sqrt n}<0{,}1=\frac1{10}.$$
Les deux membres sont positifs, donc cette inégalité équivaut à $\sqrt n>10$.

**Étape 2 — Élever au carré.**
Comme $n\ge1$ et $10>0$, l'inégalité $\sqrt n>10$ équivaut à $n>100$. Le plus petit entier strictement supérieur à $100$ est $N=101$.

**Étape 3 — Vérifier le rang minimal.**
Pour $n=100$, on a $\lvert u_{100}\rvert=\dfrac1{10}=0{,}1$, ce qui ne vérifie pas l'inégalité stricte. Pour tout $n\ge101$, on a $n>100$, donc $\sqrt n>10$ et $\lvert u_n\rvert<\dfrac1{10}=0{,}1$. Le plus petit rang est donc $N=101$.

> **Conclusion.** Le plus petit entier $N$ est $\boxed{101}$.`,
    r`**Étape 1 — Se limiter à la queue de la suite.**
Modifier un nombre fini de termes ne concerne qu'un ensemble fini de rangs. Il existe donc un entier $N_0$ plus grand que tous les rangs modifiés. Pour tout $n\ge N_0$, la suite modifiée coïncide avec la suite initiale.

**Étape 2 — Comparer les limites.**
La convergence et la valeur de la limite dépendent uniquement du comportement des termes pour $n$ assez grand. Comme les termes de rang $n\ge N_0$ sont inchangés, la suite modifiée a exactement le même comportement asymptotique que la suite initiale : elle converge vers la même limite.

**Étape 3 — Conclure.**
Modifier un nombre fini de termes ne peut donc pas changer la limite d'une suite convergente. L'affirmation proposée est fausse.

> **Conclusion.** L'affirmation est fausse : la réponse est « faux ».`,
    r`**Étape 1 — Encadrer $\sqrt{200}$.**
On a $14^2=196\le200<225=15^2$. La fonction racine carrée étant croissante sur $[0,+\infty[$, on obtient
$$14\le\sqrt{200}<15.$$
Ainsi, le plus petit entier $N$ tel que $N>\sqrt{200}$ est $N=15$.

**Étape 2 — Vérifier le rang $15$.**
Pour tout $n\ge15$, on a $n\ge15>\sqrt{200}$, donc $n^2>200=A$. Le rang $15$ convient donc pour toute la suite à partir de $15$.

**Étape 3 — Vérifier que $14$ ne convient pas.**
Pour $n=14$, on a $u_{14}=14^2=196\le200=A$. Le rang $14$ ne convient pas. Le plus petit entier cherché est donc bien $N=15$, ce qui correspond à $\lfloor\sqrt{200}\rfloor+1=14+1$.

> **Conclusion.** Le plus petit entier $N$ est $\boxed{15}$.`,
    r`**Étape 1 — Vérifier la proposition A.**
La proposition A est la contraposée du théorème « une suite convergente est bornée » : si $(u_n)$ n'est pas bornée, alors elle ne converge pas. Elle est donc vraie.

**Étape 2 — Réfuter la proposition B.**
La proposition B est la réciproque du théorème et elle est fausse. Par exemple, la suite $u_n=(-1)^n$ est bornée par $1$, mais elle alterne entre $1$ et $-1$ et ne converge pas.

**Étape 3 — Analyser les propositions C et D.**
La proposition C est vraie : modifier un nombre fini de termes ne modifie que les premiers rangs, et le comportement à partir d'un rang assez grand reste identique ; la nature de la suite est donc inchangée. La proposition D est fausse : pour la même raison, la limite éventuelle reste la même. Les affirmations vraies sont A et C.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Si $(u_n)$ n'est pas bornée, alors elle ne converge pas. » et la proposition C : « Modifier un nombre fini de termes d'une suite ne change pas sa nature, convergente ou divergente. ».`,
    r`**Étape 1 — Montrer que la suite n'est pas bornée.**
On a $\lvert u_n\rvert=\lvert(-1)^n2^n\rvert=2^n$. Pour tout réel $M>0$, il existe un entier $n$ tel que $2^n>M$ : la suite des puissances de $2$ n'est pas majorée. La suite $(u_n)$ n'est donc pas bornée. La proposition A est fausse, et la proposition C l'est aussi puisqu'elle affirme que la suite est bornée.

**Étape 2 — Utiliser la contraposée du théorème.**
Toute suite convergente est bornée. Comme $(u_n)$ n'est pas bornée, elle ne peut pas converger vers un réel. La proposition D est donc fausse et la proposition B est vraie.

**Étape 3 — Conclure.**
Le changement de signe n'apporte aucune bornitude : les termes pairs et impairs ont une valeur absolue $2^n$ qui tend vers $+\infty$. La suite est non bornée et ne peut pas converger.

> **Conclusion.** La bonne réponse est la proposition B : « Elle n'est pas bornée, donc elle ne peut pas converger. ».`,
    r`**Étape 1 — Écrire l'inégalité.**
Pour $n\ge1$, on a $\lvert u_n\rvert=\dfrac1{\sqrt n}$. On cherche donc les entiers $n\ge1$ tels que
$$\frac1{\sqrt n}<0{,}05=\frac1{20}.$$
Les quantités étant positives, cela équivaut à $\sqrt n>20$.

**Étape 2 — Résoudre et trouver le rang.**
En élevant au carré, on obtient $n>20^2=400$. Le plus petit entier strictement supérieur à $400$ est $N=401$.

**Étape 3 — Vérifier.**
Pour $n=400$, on a $\lvert u_{400}\rvert=\dfrac1{\sqrt{400}}=\dfrac1{20}=0{,}05$, ce qui ne vérifie pas l'inégalité stricte. Pour tout $n\ge401$, on a $n>400$, donc $\sqrt n>20$ et $\lvert u_n\rvert<\dfrac1{20}=0{,}05$. Le rang minimal est donc $401$.

> **Conclusion.** Le plus petit entier $N$ est $\boxed{401}$.`,
    r`**Étape 1 — Rappeler la règle sur les modifications finies.**
Modifier un nombre fini de termes d'une suite ne change ni sa nature (convergente ou divergente) ni sa limite éventuelle, car cela ne modifie pas le comportement de la suite à partir d'un rang assez grand.

**Étape 2 — Examiner chaque opération.**
Remplacer $u_{100}$ par $1000$ ne modifie qu'un seul terme : c'est une modification finie, donc sans effet sur la nature ni la limite (proposition A vraie). Modifier les trois premiers termes $u_0,u_1,u_2$ ne modifie que trois termes : c'est encore une modification finie (proposition C vraie). Changer uniquement $u_{2026}$ modifie un seul terme : c'est une modification finie (proposition D vraie).

**Étape 3 — Réfuter la proposition B.**
Modifier tous les termes à partir du rang $1000$ modifie une infinité de termes : cela peut changer la nature et la limite de la suite. Par exemple, une suite constante égale à $0$ devient la suite constante égale à $1$ à partir du rang $1000$, donc sa limite change. La proposition B est fausse. Les opérations qui préservent nature et limite sont A, C et D.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Remplacer $u_{100}$ par $1000$ sans modifier les autres termes. », la proposition C : « Modifier les trois premiers termes $u_0,u_1,u_2$. » et la proposition D : « Changer uniquement la valeur de $u_{2026}$. ».`,
    r`**Étape 1 — Identifier la modification.**
La suite est définie par $u_n=\dfrac1n$ pour $n\ge2$, et seul le terme $u_1$ a été remplacé par $1000$. Il s'agit donc d'une modification d'un nombre fini de termes (ici un seul terme) de la suite $v_n=\dfrac1n$ définie pour $n\ge1$.

**Étape 2 — Déterminer la limite de la suite de référence.**
La suite $v_n=\dfrac1n$ converge vers $0$. En effet, pour tout $\varepsilon>0$, il existe un entier $N$ tel que $N>\dfrac1\varepsilon$, et pour $n\ge N$, $\lvert v_n-0\rvert=\dfrac1n\le\dfrac1N<\varepsilon$.

**Étape 3 — Conclure pour la suite modifiée.**
Modifier un nombre fini de termes ne change pas la limite. La suite $(u_n)$ converge donc aussi vers $0$, malgré la valeur très grande de $u_1$. On peut le vérifier directement : pour $n\ge2$, $\lvert u_n\rvert=\dfrac1n$, qui tend vers $0$.

> **Conclusion.** La limite de la suite est $\boxed{0}$.`,
    r`**Étape 1 — Vérifier la bornitude.**
Pour tout $n\ge0$, on a $\lvert u_n\rvert=\lvert(-1)^n\rvert=1$. La suite est donc bornée par $1$.

**Étape 2 — Vérifier la divergence.**
Les termes de rang pair valent $1$, ceux de rang impair valent $-1$. Si la suite convergeait vers un réel $L$, ses termes seraient à distance inférieure à $\dfrac12$ de $L$ à partir d'un certain rang. Or $1$ et $-1$ ne peuvent pas être simultanément à distance inférieure à $\dfrac12$ d'un même réel, car leur distance est $2$. La suite ne converge vers aucun réel : elle est divergente.

**Étape 3 — Conclure.**
La suite est donc bornée et divergente : l'affirmation proposée est vraie. Elle illustre le fait que la réciproque du théorème « convergente implique bornée » est fausse.

> **Conclusion.** L'affirmation est vraie : la réponse est « vrai ».`,
    r`**Étape 1 — Analyser les propositions A et B.**
Une suite divergente n'est pas nécessairement non bornée : la proposition A est donc fausse. Elle n'est pas non plus nécessairement bornée : la suite $u_n=n^2$ diverge et n'est pas bornée, donc la proposition B est fausse.

**Étape 2 — Vérifier la proposition C.**
La suite $u_n=(-1)^n$ est divergente, car elle alterne entre $1$ et $-1$ sans limite. Elle est pourtant bornée par $1$. Une suite divergente peut donc être bornée : la proposition C est vraie.

**Étape 3 — Réfuter la proposition D.**
La suite $(-1)^n$ diverge sans tendre vers $+\infty$ ni vers $-\infty$. La proposition D, qui affirme que toute suite divergente tend vers l'une de ces deux limites infinies, est donc fausse. Seule la proposition C est correcte.

> **Conclusion.** La bonne réponse est la proposition C : « Elle peut être bornée, comme la suite $u_n=(-1)^n$. ».`,
    r`**Étape 1 — Écrire l'inégalité.**
Pour $n\ge1$, on a $\lvert u_n\rvert=\dfrac1{\sqrt n}$. On cherche les entiers $n\ge1$ tels que
$$\frac1{\sqrt n}<0{,}001=\frac1{1000}.$$
Les quantités étant positives, cette inégalité équivaut à $\sqrt n>1000$.

**Étape 2 — Élever au carré.**
Comme $n\ge1$ et $1000>0$, on obtient $n>1000^2=1\,000\,000$. Le plus petit entier strictement supérieur à $1\,000\,000$ est $N=1\,000\,001$.

**Étape 3 — Vérifier.**
Pour $n=1\,000\,000$, on a $\lvert u_n\rvert=\dfrac1{1000}=0{,}001$, ce qui ne vérifie pas l'inégalité stricte. Pour tout $n\ge1\,000\,001$, on a $n>1\,000\,000$, donc $\sqrt n>1000$ et $\lvert u_n\rvert<\dfrac1{1000}=0{,}001$. Le rang minimal est donc $1\,000\,001$.

> **Conclusion.** Le plus petit entier $N$ est $\boxed{1000001}$.`,
    r`**Étape 1 — Se limiter aux rangs non modifiés.**
Modifier un nombre fini de termes d'une suite $(u_n)$ ne concerne qu'un ensemble fini de rangs. Il existe donc un entier $N_0$ tel que, pour tout $n\ge N_0$, la suite modifiée coïncide exactement avec la suite initiale.

**Étape 2 — Comparer les comportements asymptotiques.**
La nature d'une suite (convergente ou divergente) dépend uniquement de son comportement à partir d'un certain rang. Comme les deux suites coïncident pour tout $n\ge N_0$, elles ont le même comportement asymptotique : si l'une converge, l'autre converge vers la même limite ; si l'une diverge, l'autre diverge.

**Étape 3 — Conclure.**
Une suite divergente ne peut donc pas devenir convergente après modification d'un nombre fini de termes. L'affirmation proposée est fausse.

> **Conclusion.** L'affirmation est fausse : la réponse est « faux ».`,
    r`**Étape 1 — Choisir un rang au-delà des modifications.**
Les modifications ne portent que sur un nombre fini de termes. Il existe donc un entier $N_0$ tel que, pour tout $n\ge N_0$, on ait $v_n=u_n$.

**Étape 2 — Montrer que $(v_n)$ converge vers $L$.**
Soit $\varepsilon>0$. Comme $(u_n)$ converge vers $L$, il existe un rang $N$ tel que, pour tout $n\ge N$, $\lvert u_n-L\rvert<\varepsilon$. En posant $N'=\max(N,N_0)$, pour tout $n\ge N'$, on a $n\ge N_0$ donc $v_n=u_n$, et $n\ge N$ donc $\lvert v_n-L\rvert=\lvert u_n-L\rvert<\varepsilon$. Ainsi $(v_n)$ converge vers $L$ : la proposition A est vraie.

**Étape 3 — Écarter les autres propositions.**
La proposition B est fausse, puisque $(v_n)$ converge. La proposition C est fausse : la limite reste $L$, comme on vient de le montrer. La proposition D est fausse : les termes modifiés sont en nombre fini, donc leur valeur absolue est majorée par un réel $M_1$, et la queue de la suite est bornée comme $(u_n)$ ; $(v_n)$ reste donc bornée. Seule la proposition A est correcte.

> **Conclusion.** La bonne réponse est la proposition A : « La suite $(v_n)$ converge encore vers $L$. ».`,
    r`**Étape 1 — Utiliser la stabilité par modification finie.**
La suite initiale $u_n=\dfrac1n$ converge vers $0$. Modifier un nombre fini de termes ne change ni la nature de la suite ni sa limite éventuelle. La suite $(v_n)$ obtenue converge donc nécessairement vers $0$.

**Étape 2 — Vérifier directement le résultat.**
Il existe un entier $N_0$ tel que $v_n=u_n=\dfrac1n$ pour tout $n\ge N_0$. Soit $\varepsilon>0$. Comme $\dfrac1n$ tend vers $0$, il existe $N\ge N_0$ tel que $\dfrac1N<\varepsilon$. Pour tout $n\ge N$, on a alors $v_n=\dfrac1n\le\dfrac1N<\varepsilon$ : la suite $(v_n)$ converge vers $0$.

**Étape 3 — Éliminer les autres propositions.**
La proposition A est fausse : une modification finie ne peut pas rendre divergente une suite convergente. La proposition C est fausse : la limite reste $0$. La proposition D est fausse : même si un terme modifié est très grand, il n'y a qu'un nombre fini de termes modifiés, donc leur valeur absolue est majorée, et la queue de la suite est bornée ; la suite $(v_n)$ reste bornée. La proposition B est correcte.

> **Conclusion.** La bonne réponse est la proposition B : « La suite $(v_n)$ converge nécessairement vers $0$. ».`,
  ],
  "tle-suites-limites-p4-s0": [
    r`**Étape 1 — Identifier les limites des deux suites.**
L'énoncé donne $u_n\to 3$ et $v_n\to 5$. Les deux limites sont finies, donc le théorème sur la somme des limites s'applique.

**Étape 2 — Appliquer la règle de la somme.**
Si $(u_n)$ converge vers $L$ et $(v_n)$ converge vers $L'$, alors $(u_n+v_n)$ converge vers $L+L'$. Ici,
$$L+L'=3+5=8.$$

**Étape 3 — Éliminer les autres propositions.**
La valeur $15$ est le produit des limites $3\times5$, pas leur somme. La valeur $2$ correspond à la différence $5-3$. La proposition D est fausse : la somme de deux limites finies n'est jamais une forme indéterminée.

> **Conclusion.** La bonne réponse est la proposition A : « $8$ ».`,
    r`**Étape 1 — Repérer les limites.**
On sait que $u_n\to 4$ et $v_n\to -2$. Ce sont deux limites finies.

**Étape 2 — Appliquer le théorème de la somme.**
La limite de la somme est la somme des limites :
$$L+L'=4+(-2)=2.$$
La suite $(u_n+v_n)$ converge donc vers $2$.

**Étape 3 — Vérifier la cohérence.**
Pour $n$ assez grand, $u_n$ est proche de $4$ et $v_n$ est proche de $-2$, donc leur somme est proche de $2$. Le résultat est bien un nombre fini.

> **Conclusion.** La limite de la suite $(u_n+v_n)$ vaut $\boxed{2}$.`,
    r`**Étape 1 — Connaître les limites.**
On a $u_n\to 5$ et $v_n\to -2$. Les deux limites sont finies, donc la règle de la somme s'applique.

**Étape 2 — Calculer la limite de la somme.**
$$5+(-2)=3.$$
Ainsi, la suite $(u_n+v_n)$ converge vers $3$.

**Étape 3 — Conclure.**
La somme des deux limites vaut bien $3$, donc l'affirmation de l'énoncé est correcte. On peut aussi vérifier que $u_n+v_n-3=(u_n-5)+(v_n+2)$, somme de deux quantités qui tendent vers $0$. La réponse est oui.

> **Conclusion.** La réponse est « oui ».`,
    r`**Étape 1 — Justifier les propositions A et B.**
La proposition A est exactement la règle de la somme : si $u_n\to L$ et $v_n\to L'$, alors $(u_n+v_n)\to L+L'$. La proposition B est la règle du produit : si $u_n\to L$ et $v_n\to L'$, alors $(u_nv_n)\to LL'$.

**Étape 2 — Justifier la proposition C.**
Ici $L=2$ et $L'=5\ne0$. Le théorème du quotient donne donc
$$\frac{u_n}{v_n}\to\frac{L}{L'}=\frac25.$$
La proposition C est vraie.

**Étape 3 — Réfuter la proposition D.**
Le théorème du quotient exige que la limite du dénominateur soit non nulle. Ici $v_n\to 0$, donc on ne peut pas conclure : ce cas peut donner une limite infinie, aucune limite, ou une limite finie selon les suites. La proposition D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Si $u_n\to L$ et $v_n\to L'$, alors $u_n+v_n\to L+L'$. », la proposition B : « Si $u_n\to L$ et $v_n\to L'$, alors $u_n v_n\to LL'$. » et la proposition C : « Si $u_n\to 2$ et $v_n\to 5$, alors $\frac{u_n}{v_n}\to\frac25$. ».`,
    r`**Étape 1 — Appliquer la règle du produit par un réel.**
Comme $u_n\to -2$, la suite $(3u_n)$ converge vers $3\times(-2)=-6$.

**Étape 2 — Appliquer la règle de la somme.**
La suite $(v_n)$ converge vers $7$. Donc
$$3u_n+v_n\to -6+7=1.$$

**Étape 3 — Vérifier l'ordre des opérations.**
On peut aussi écrire $3u_n+v_n=3u_n+1\times v_n$ : la combinaison linéaire des limites donne $3\times(-2)+1\times7=1$. Le résultat est cohérent avec les deux règles utilisées.

> **Conclusion.** La limite de la suite $(3u_n+v_n)$ vaut $\boxed{1}$.`,
    r`**Étape 1 — Calculer la limite de la somme.**
On a $u_n\to 4$ et $v_n\to -3$. La règle de la somme donne
$$4+(-3)=1.$$

**Étape 2 — Calculer la limite du produit.**
La règle du produit donne
$$4\times(-3)=-12.$$

**Étape 3 — Éliminer les autres propositions.**
La proposition A inverse le signe de la somme et omet le signe du produit. La proposition B utilise $4+3=7$ et $4\times3=12$ en oubliant le signe de $-3$. La proposition D est fausse : les règles de la somme et du produit s'appliquent à toutes les limites finies, sans condition de signe. Seule la proposition C donne les deux résultats corrects.

> **Conclusion.** La bonne réponse est la proposition C : « $u_n+v_n\to 1$ et $u_n v_n\to -12$ ».`,
    r`**Étape 1 — Calculer la limite du produit.**
Comme $u_n\to 5$ et $v_n\to -2$, la règle du produit donne
$$u_nv_n\to 5\times(-2)=-10.$$

**Étape 2 — Calculer la limite du quotient.**
La limite $L'=-2$ est non nulle, donc le théorème du quotient s'applique :
$$\frac{u_n}{v_n}\to\frac{5}{-2}=-2{,}5.$$

**Étape 3 — Additionner les deux résultats.**
La suite étudiée est la somme de $u_nv_n$ et de $\frac{u_n}{v_n}$, qui convergent toutes deux. Donc
$$u_nv_n+\frac{u_n}{v_n}\to -10+(-2{,}5)=-12{,}5.$$

> **Conclusion.** La limite de la suite vaut $\boxed{-12{,}5}$.`,
    r`**Étape 1 — Identifier la limite de départ.**
La suite $(u_n)$ converge vers $L=7$, qui est une limite finie.

**Étape 2 — Appliquer la règle de multiplication par un réel.**
Pour tout réel $\lambda$, si $u_n\to L$, alors $(\lambda u_n)$ converge vers $\lambda L$. Ici $\lambda=-2$, donc
$$-2u_n\to -2\times7=-14.$$

**Étape 3 — Conclure.**
La suite $(-2u_n)$ converge bien, vers $-14$. La limite obtenue est finie, comme l'exige le théorème. La réponse est oui.

> **Conclusion.** La réponse est « oui ».`,
    r`**Étape 1 — Justifier A, B et C.**
La proposition A est la règle de la somme : $(u_n+v_n)$ converge vers $L+L'$. La proposition B est la règle de multiplication par un réel $\lambda$ : $(\lambda u_n)$ converge vers $\lambda L$. La proposition C est la règle du produit : $(u_nv_n)$ converge vers $LL'$.

**Étape 2 — Examiner la proposition D.**
Le théorème du quotient précise que si $L'\ne0$, alors $v_n\ne0$ à partir d'un certain rang et $\frac{u_n}{v_n}$ converge vers $\frac{L}{L'}$. Lorsque $L'=0$, aucune conclusion n'est possible par ce théorème : l'écriture $\frac{L}{L'}$ n'a d'ailleurs pas de sens.

**Étape 3 — Conclure.**
La proposition D est fausse, les trois autres sont vraies.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $(u_n+v_n)$ converge vers $L+L'$. », la proposition B : « Pour tout réel $\lambda$, $(\lambda u_n)$ converge vers $\lambda L$. » et la proposition C : « $(u_n v_n)$ converge vers $LL'$. ».`,
    r`**Étape 1 — Calculer la limite du numérateur.**
Le produit $u_n^2=u_n\times u_n$ converge vers $3\times3=9$, donc $3v_n\to 3\times2=6$. Par différence,
$$u_n^2-3v_n\to 9-6=3.$$

**Étape 2 — Calculer la limite du dénominateur.**
La règle de la somme donne
$$u_n+v_n\to 3+2=5.$$

**Étape 3 — Appliquer la règle du quotient.**
Le dénominateur converge vers $5\ne0$, donc le quotient converge vers
$$\frac{3}{5}=0{,}6.$$

> **Conclusion.** La limite de la suite vaut $\boxed{0{,}6}$.`,
    r`**Étape 1 — Calculer la limite du numérateur.**
On a $u_n\to\frac12$ et $v_n\to\frac23$, donc
$$u_n+v_n\to\frac12+\frac23=\frac36+\frac46=\frac76.$$

**Étape 2 — Calculer la limite du dénominateur.**
La règle du produit donne
$$u_nv_n\to\frac12\times\frac23=\frac13.$$

**Étape 3 — Appliquer la règle du quotient.**
La limite du dénominateur est $\frac13\ne0$, donc le quotient converge vers
$$\frac{\frac76}{\frac13}=\frac76\times3=\frac72=3{,}5.$$

> **Conclusion.** La limite de la suite vaut $\boxed{3{,}5}$.`,
    r`**Étape 1 — Calculer la limite du numérateur.**
On a $u_n\to 2$ et $v_n\to 3$. Le produit converge vers $2\times3=6$, donc
$$u_nv_n+u_n\to 6+2=8.$$

**Étape 2 — Calculer la limite du dénominateur.**
Par différence,
$$v_n-u_n\to 3-2=1.$$

**Étape 3 — Appliquer le quotient et éliminer les distracteurs.**
Comme la limite du dénominateur est $1\ne0$, le théorème du quotient s'applique :
$$w_n\to\frac81=8.$$
La proposition A oublie de diviser par la limite du dénominateur et donne la limite du numérateur seul. La proposition C additionne les résultats au lieu de les diviser. La proposition D est fausse : le dénominateur tend vers $1$ et non vers $0$, et le quotient de deux limites finies n'est pas une forme indéterminée lorsque le dénominateur ne tend pas vers $0$.

> **Conclusion.** La bonne réponse est la proposition B : « $8$ ».`,
    r`**Étape 1 — Rappeler la condition du théorème du quotient.**
Le théorème sur les opérations sur les limites finies énonce : si $u_n\to L$ et $v_n\to L'$ avec $L'\ne0$, alors $v_n\ne0$ à partir d'un certain rang et $\frac{u_n}{v_n}$ converge vers $\frac{L}{L'}$.

**Étape 2 — Vérifier la condition.**
Ici $u_n\to 2$, donc $L=2$, mais $v_n\to 0$, donc $L'=0$. La condition $L'\ne0$ n'est pas satisfaite : on ne peut pas écrire le quotient $\frac{L}{L'}$.

**Étape 3 — Conclure.**
Le théorème ne permet pas d'affirmer que $\frac{u_n}{v_n}$ converge : tout dépend de la façon dont $v_n$ tend vers $0$ et de son signe. La réponse est non.

> **Conclusion.** La réponse est « non ».`,
    r`**Étape 1 — Justifier A et B.**
La proposition A applique la règle de multiplication par le réel $\lambda=5$ : $5u_n\to 5\times(-1)=-5$. La proposition B applique la règle du quotient : la limite du dénominateur est $-2\ne0$, donc
$$\frac{u_n}{v_n}\to\frac{4}{-2}=-2.$$

**Étape 2 — Justifier C.**
On a $u_nv_n\to 3\times1=3$ puis $u_nv_n-u_n\to 3-3=0$. La proposition C est vraie.

**Étape 3 — Réfuter D.**
Le dénominateur tend vers $0$, donc le théorème du quotient ne s'applique pas : on ne peut pas conclure que $\frac{u_n}{v_n}\to 0$. La proposition D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Si $u_n\to -1$, alors $5u_n\to -5$. », la proposition B : « Si $u_n\to 4$ et $v_n\to -2$, alors $\frac{u_n}{v_n}\to -2$. » et la proposition C : « Si $u_n\to 3$ et $v_n\to 1$, alors $u_nv_n-u_n\to 0$. ».`,
    r`**Étape 1 — Calculer la limite du numérateur.**
On a $u_nv_n\to 2\times(-1)=-2$ et $w_n^2\to 3\times3=9$, donc
$$u_nv_n+w_n^2\to -2+9=7.$$

**Étape 2 — Calculer la limite du dénominateur.**
On a $v_nw_n\to (-1)\times3=-3$, donc
$$u_n+v_nw_n\to 2+(-3)=-1.$$

**Étape 3 — Appliquer la règle du quotient.**
La limite du dénominateur est $-1\ne0$, donc le quotient converge vers
$$\frac{7}{-1}=-7.$$

> **Conclusion.** La limite de la suite vaut $\boxed{-7}$.`,
    r`**Étape 1 — Calculer la limite du numérateur.**
On a $u_n^2\to 3\times3=9$ et $v_n\to 2$, donc
$$u_n^2-v_n\to 9-2=7.$$

**Étape 2 — Calculer la limite du dénominateur.**
Par différence,
$$u_n-v_n\to 3-2=1.$$

**Étape 3 — Conclure et éliminer les distracteurs.**
La limite du dénominateur est $1\ne0$, donc le quotient converge vers $\frac71=7$. La proposition A est fausse : les limites sont finies, il n'y a aucune forme indéterminée. La proposition B divise par $u_n+v_n$ au lieu de $u_n-v_n$, et la proposition C inverse numérateur et dénominateur. La proposition D est correcte.

> **Conclusion.** La bonne réponse est la proposition D : « $7$ ».`,
    r`**Étape 1 — Calculer la limite du numérateur.**
On a $u_n\to 2$ et $v_n\to 1$, donc
$$u_n+v_n\to 2+1=3.$$

**Étape 2 — Calculer la limite du dénominateur.**
La suite $(v_n^2)$ converge vers $1\times1=1$, donc
$$v_n^2+1\to 1+1=2.$$

**Étape 3 — Appliquer le quotient et éliminer les distracteurs.**
Comme $2\ne0$, le quotient converge vers $\frac32$. La proposition B oublie de diviser par le dénominateur, la proposition C additionne $1$ et $1$ au lieu de former le dénominateur. La proposition D est fausse : la limite du dénominateur est $2$, non nulle, donc il n'y a pas de forme indéterminée.

> **Conclusion.** La bonne réponse est la proposition A : « $\frac32$ ».`,
    r`**Étape 1 — Identifier les limites.**
La suite $(u_n)$ converge vers $L=2$. Par hypothèse, $u_n\ne0$ pour tout entier $n$, et la limite $L=2$ est non nulle.

**Étape 2 — Appliquer la règle du quotient.**
On peut écrire $\frac{1}{u_n}$ comme le quotient de la suite constante égale à $1$ par la suite $(u_n)$. La suite constante converge vers $1$ et $u_n\to 2\ne0$, donc
$$\frac{1}{u_n}\to\frac12.$$

**Étape 3 — Conclure.**
La suite $\left(\frac{1}{u_n}\right)$ converge bien, vers $\frac12$. La réponse est oui. On peut aussi remarquer que $u_n\ne0$ à partir d'un certain rang, ce qui est cohérent avec le théorème.

> **Conclusion.** La réponse est « oui ».`,
    r`**Étape 1 — Justifier A et B.**
Avec $u_n\to 1$ et $v_n\to -1$, la règle de la somme donne $u_n+v_n\to 1+(-1)=0$, donc A est vraie. La règle du produit donne $u_nv_n\to 1\times(-1)=-1$, donc B est vraie.

**Étape 2 — Justifier C.**
Avec $u_n\to 2$, $v_n\to 4$ et $4\ne0$, la règle du quotient donne
$$\frac{u_n}{v_n}\to\frac24=\frac12.$$
La proposition C est vraie.

**Étape 3 — Réfuter D.**
La limite d'une différence est la différence des limites : $u_n-v_n\to 2-4=-2$, et non $2$. La proposition D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Si $u_n\to 1$ et $v_n\to -1$, alors $u_n+v_n\to 0$. », la proposition B : « Si $u_n\to 1$ et $v_n\to -1$, alors $u_nv_n\to -1$. » et la proposition C : « Si $u_n\to 2$ et $v_n\to 4$, alors $\frac{u_n}{v_n}\to\frac12$. ».`,
    r`**Étape 1 — Calculer la limite du numérateur.**
On a $u_n+w_n\to -1+2=1$, puis
$$(u_n+w_n)v_n\to 1\times3=3.$$

**Étape 2 — Calculer la limite du dénominateur.**
On a $u_nv_n\to (-1)\times3=-3$, donc
$$u_nv_n+w_n\to -3+2=-1.$$

**Étape 3 — Appliquer la règle du quotient.**
La limite du dénominateur est $-1\ne0$, donc le quotient converge vers
$$\frac{3}{-1}=-3.$$

> **Conclusion.** La limite de la suite vaut $\boxed{-3}$.`,
  ],
  "tle-suites-limites-p4-s1": [
    r`**Étape 1 — Traduire la convergence de chaque suite.**
Comme $u_n\to L$, pour tout $\varepsilon>0$ il existe $N_1$ tel que $\lvert u_n-L\rvert<\frac{\varepsilon}{2}$ pour $n\ge N_1$. De même, $v_n\to L'$ donne $N_2$ tel que $\lvert v_n-L'\rvert<\frac{\varepsilon}{2}$ pour $n\ge N_2$.

**Étape 2 — Justifier le choix de $\frac{\varepsilon}{2}$.**
En répartissant $\varepsilon$ en deux parts égales, la somme des deux majorations vaut $\frac{\varepsilon}{2}+\frac{\varepsilon}{2}=\varepsilon$. La proposition B est fausse : avec $\varepsilon$ on obtient seulement $2\varepsilon$. La proposition C est fausse aussi : l'inégalité $n\le N_2$ ne donne rien pour les grands rangs.

**Étape 3 — Éliminer la proposition D.**
Pour $n\ge\max(N_1,N_2)$, on a $n\ge N_1$ et $n\ge N_2$. C'est le plus grand des deux rangs, et non le plus petit, qui garantit les deux majorations simultanément. La proposition D est fausse.

> **Conclusion.** La bonne réponse est la proposition A : « $\lvert u_n-L\rvert<\frac{\varepsilon}{2}$ pour $n\ge N_1$ et $\lvert v_n-L'\rvert<\frac{\varepsilon}{2}$ pour $n\ge N_2$ ».`,
    r`**Étape 1 — Rappeler l'objectif de la preuve.**
Pour montrer que $u_n+v_n\to L+L'$, on se donne $\varepsilon>0$ et l'on veut rendre $\lvert (u_n+v_n)-(L+L')\rvert$ inférieur à $\varepsilon$ pour $n$ assez grand.

**Étape 2 — Répartir $\varepsilon$ en deux.**
On impose à chaque écart d'être inférieur à $\frac{\varepsilon}{2}$, car la somme de deux nombres inférieurs à $\frac{\varepsilon}{2}$ est inférieure à $\varepsilon$.

**Étape 3 — Calculer pour $\varepsilon=0{,}2$.**
On obtient
$$\frac{\varepsilon}{2}=\frac{0{,}2}{2}=0{,}1.$$
Chacun des deux écarts doit donc être majoré par $0{,}1$.

> **Conclusion.** La majoration de chaque écart vaut $\boxed{0{,}1}$.`,
    r`**Étape 1 — Comparer $n$ au maximum.**
Par définition, $\max(N_1,N_2)$ est le plus grand des deux nombres $N_1$ et $N_2$. Si $n\ge\max(N_1,N_2)$, alors $n$ est supérieur ou égal à chacun d'eux : $n\ge N_1$ et $n\ge N_2$.

**Étape 2 — En déduire les deux majorations.**
La première majoration $\lvert u_n-L\rvert<\frac{\varepsilon}{2}$ est vraie dès que $n\ge N_1$, et la seconde $\lvert v_n-L'\rvert<\frac{\varepsilon}{2}$ dès que $n\ge N_2$. Les deux sont donc vérifiées en même temps.

**Étape 3 — Conclure.**
On peut alors majorer la différence des sommes par $\frac{\varepsilon}{2}+\frac{\varepsilon}{2}=\varepsilon$. La réponse est oui.

> **Conclusion.** La réponse est « oui ».`,
    r`**Étape 1 — Justifier A et B.**
La proposition A est la traduction de $u_n\to L$ avec le seuil $\frac{\varepsilon}{2}$. Pour $n\ge\max(N_1,N_2)$, on a $n\ge N_1$ et $n\ge N_2$ : les deux majorations s'appliquent en même temps, donc le rang $N=\max(N_1,N_2)$ convient. La proposition B est vraie.

**Étape 2 — Justifier C.**
On écrit $(u_n+v_n)-(L+L')=(u_n-L)+(v_n-L')$. L'inégalité triangulaire donne alors
$$\lvert (u_n-L)+(v_n-L')\rvert\le\lvert u_n-L\rvert+\lvert v_n-L'\rvert.$$
La proposition C est vraie.

**Étape 3 — Réfuter D.**
Si chaque écart est majoré par $\varepsilon$, la somme des deux majorations vaut $2\varepsilon$, qui n'est pas inférieur à $\varepsilon$. Il faut répartir $\varepsilon$, par exemple en $\frac{\varepsilon}{2}$. La proposition D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Pour tout $\varepsilon>0$, il existe $N_1$ tel que $\lvert u_n-L\rvert<\frac{\varepsilon}{2}$ pour tout $n\ge N_1$. », la proposition B : « On choisit $N=\max(N_1,N_2)$. » et la proposition C : « On utilise l'inégalité triangulaire pour majorer $\lvert (u_n-L)+(v_n-L')\rvert$ par $\lvert u_n-L\rvert+\lvert v_n-L'\rvert$. ».`,
    r`**Étape 1 — Comprendre la condition.**
La majoration de $\lvert u_n-L\rvert$ est acquise pour $n\ge N_1=12$ et celle de $\lvert v_n-L'\rvert$ pour $n\ge N_2=30$.

**Étape 2 — Chercher un rang commun.**
Pour que les deux inégalités soient vraies simultanément, il faut que $n$ soit supérieur ou égal aux deux seuils. Le rang commun est donc
$$N=\max(N_1,N_2)=\max(12,30)=30.$$

**Étape 3 — Vérifier.**
Si $n\ge 30$, alors $n\ge 12$ et $n\ge 30$ : les deux majorations sont simultanément garanties. Pour $n=20$, la première est vraie mais pas la seconde.

> **Conclusion.** Le rang cherché est $\boxed{30}$.`,
    r`**Étape 1 — Faire apparaître les écarts.**
On ajoute et on retranche $u_nL'$ :
$$u_nv_n-LL'=u_nv_n-u_nL'+u_nL'-LL'=u_n(v_n-L')+L'(u_n-L).$$

**Étape 2 — Appliquer l'inégalité triangulaire.**
La valeur absolue d'une somme est majorée par la somme des valeurs absolues :
$$\lvert u_nv_n-LL'\rvert\le\lvert u_n\rvert\,\lvert v_n-L'\rvert+\lvert L'\rvert\,\lvert u_n-L\rvert.$$
C'est exactement la proposition C.

**Étape 3 — Éliminer les autres propositions.**
La proposition A oublie le second terme du développement. La proposition B utilise une différence au lieu d'une somme, ce qui ne découle pas de l'inégalité triangulaire. La proposition D ajoute un troisième terme qui ne provient d'aucun développement.

> **Conclusion.** La bonne réponse est la proposition C : « $\lvert u_nv_n-LL'\rvert\le\lvert u_n\rvert\,\lvert v_n-L'\rvert+\lvert L'\rvert\,\lvert u_n-L\rvert$ ».`,
    r`**Étape 1 — Écrire la majoration visée.**
Dans la preuve du produit, on cherche à rendre $\lvert u_n\rvert\,\lvert v_n-L'\rvert$ inférieur à $\frac{\varepsilon}{2}$. Comme $\lvert u_n\rvert\le M$, il suffit que $\lvert v_n-L'\rvert$ soit inférieur à $\delta=\frac{\varepsilon}{2M}$.

**Étape 2 — Remplacer par les valeurs.**
Avec $\varepsilon=0{,}5$ et $M=5$,
$$\delta=\frac{0{,}5}{2\times5}=\frac{0{,}5}{10}=0{,}05.$$

**Étape 3 — Interpréter.**
En imposant $\lvert v_n-L'\rvert<0{,}05$ pour $n$ assez grand, on obtient $\lvert u_n\rvert\,\lvert v_n-L'\rvert<5\times0{,}05=0{,}25=\frac{\varepsilon}{2}$.

> **Conclusion.** La valeur du seuil est $\boxed{0{,}05}$.`,
    r`**Étape 1 — Pourquoi une suite convergente est-elle bornée ?**
Soit $(u_n)$ une suite qui converge vers $L$. En prenant $\varepsilon=1$, il existe un rang $N$ tel que $\lvert u_n-L\rvert<1$ pour tout $n\ge N$.

**Étape 2 — Majorer les termes.**
Pour $n\ge N$, l'inégalité triangulaire donne $\lvert u_n\rvert\le\lvert L\rvert+1$. Les termes de rang inférieur à $N$ sont en nombre fini : On peut choisir un nombre $M$ qui majore $\lvert u_n\rvert$ pour tout $n$.

**Étape 3 — Conclure.**
La suite $(u_n)$ est donc bornée. C'est ce résultat que l'on utilise dans la preuve du produit pour majorer $\lvert u_n\rvert\,\lvert v_n-L'\rvert$. La réponse est oui.

> **Conclusion.** La réponse est « oui ».`,
    r`**Étape 1 — Justifier les propositions A et B.**
La proposition A est la traduction de la convergence de $(u_n)$ vers $L$ et de $(v_n)$ vers $L'$ avec le seuil $\frac{\varepsilon}{2}$. Pour $n\ge\max(N_1,N_2)$, on a $n\ge N_1$ et $n\ge N_2$, donc les deux majorations s'appliquent : l'inégalité triangulaire donne alors la proposition B.

**Étape 2 — Justifier la proposition C.**
En regroupant les termes,
$$(u_n+v_n)-(L+L')=u_n-L+v_n-L'=(u_n-L)+(v_n-L').$$
La proposition C est vraie.

**Étape 3 — Réfuter D.**
Si $n\ge\min(N_1,N_2)$, on n'est pas sûr que $n\ge N_1$ et $n\ge N_2$ : par exemple, si $N_1<N_2$ et $N_1\le n<N_2$, seule la première majoration est garantie. Il faut prendre le maximum. La proposition D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Pour $n\ge N_1$, on a $\lvert u_n-L\rvert<\frac{\varepsilon}{2}$ et pour $n\ge N_2$, on a $\lvert v_n-L'\rvert<\frac{\varepsilon}{2}$. », la proposition B : « Pour $n\ge\max(N_1,N_2)$, on a $\lvert (u_n+v_n)-(L+L')\rvert\le\lvert u_n-L\rvert+\lvert v_n-L'\rvert$. » et la proposition C : « On a $(u_n+v_n)-(L+L')=(u_n-L)+(v_n-L')$. ».`,
    r`**Étape 1 — Écrire la majoration.**
La différence des sommes se réécrit ainsi :
$$(u_n+v_n)-(L+L')=(u_n-L)+(v_n-L').$$
L'inégalité triangulaire donne donc
$$\lvert (u_n+v_n)-(L+L')\rvert\le\lvert u_n-L\rvert+\lvert v_n-L'\rvert.$$

**Étape 2 — Remplacer par les valeurs.**
On sait que $\lvert u_n-L\rvert<0{,}03$ et $\lvert v_n-L'\rvert<0{,}04$, donc
$$\lvert (u_n+v_n)-(L+L')\rvert<0{,}03+0{,}04=0{,}07.$$

**Étape 3 — Conclure.**
La somme des deux majorations est $0{,}07$. La majoration stricte obtenue est donc $0{,}07$.

> **Conclusion.** La majoration stricte vaut $\boxed{0{,}07}$.`,
    r`**Étape 1 — Écrire la majoration.**
Comme pour la preuve avec $\frac{\varepsilon}{2}$, on utilise
$$\lvert (u_n+v_n)-(L+L')\rvert\le\lvert u_n-L\rvert+\lvert v_n-L'\rvert.$$

**Étape 2 — Remplacer par les valeurs.**
Ici $\varepsilon=0{,}6$, donc $\frac{\varepsilon}{3}=0{,}2$. Les deux écarts sont majorés par $0{,}2$, d'où
$$\lvert (u_n+v_n)-(L+L')\rvert<0{,}2+0{,}2=0{,}4.$$

**Étape 3 — Vérifier la conclusion.**
On obtient bien une majoration stricte par $0{,}4$, et $0{,}4<0{,}6=\varepsilon$. Des majorations plus fines que $\frac{\varepsilon}{2}$ fonctionnent donc aussi : il suffit que la somme des deux seuils soit inférieure ou égale à $\varepsilon$.

> **Conclusion.** La majoration stricte obtenue vaut $\boxed{0{,}4}$.`,
    r`**Étape 1 — Interpréter $\max(N_1,N_2)$.**
Le nombre $\max(N_1,N_2)$ est le plus grand des deux entiers $N_1$ et $N_2$. Si $n\ge\max(N_1,N_2)$, alors $n\ge N_1$ et $n\ge N_2$ simultanément.

**Étape 2 — En déduire les deux majorations.**
La première majoration est vraie pour $n\ge N_1$ et la seconde pour $n\ge N_2$. Le choix $N=\max(N_1,N_2)$ garantit donc que les deux sont vraies en même temps. C'est exactement la proposition B.

**Étape 3 — Éliminer les autres propositions.**
La proposition A confond rang de définition et rang de majoration. La proposition C est absurde : le maximum des rangs ne divise pas $\varepsilon$. La proposition D est fausse : avec le seuil $\varepsilon$, la somme des majorations vaut $2\varepsilon$, pas $\varepsilon$.

> **Conclusion.** La bonne réponse est la proposition B : « Parce que si $n\ge\max(N_1,N_2)$, alors $n\ge N_1$ et $n\ge N_2$, donc les deux majorations sont vraies en même temps. ».`,
    r`**Étape 1 — Comparer $n$ à chacun des seuils.**
Ici $N_1=4$ et $N_2=9$. Pour $n=7$, on a bien $n\ge N_1$ puisque $7\ge4$, mais $n\ge N_2$ est faux puisque $7<9$.

**Étape 2 — En déduire la majoration disponible.**
La majoration $\lvert u_n-L\rvert<\frac{\varepsilon}{2}$ est donc garantie, mais rien ne permet d'affirmer $\lvert v_n-L'\rvert<\frac{\varepsilon}{2}$ pour $n=7$.

**Étape 3 — Conclure.**
Il faudrait prendre $n\ge\max(4,9)=9$ pour que les deux majorations soient garanties. La réponse est non.

> **Conclusion.** La réponse est « non ».`,
    r`**Étape 1 — Justifier A et B.**
On part de $u_nv_n-LL'$ et on ajoute puis retranche $u_nL'$ :
$$u_nv_n-LL'=u_nv_n-u_nL'+u_nL'-LL'=u_n(v_n-L')+L'(u_n-L).$$
La proposition A est vraie. Comme $(u_n)$ converge, elle est bornée : il existe $M>0$ tel que $\lvert u_n\rvert\le M$ pour tout $n$. La proposition B est vraie.

**Étape 2 — Justifier C.**
Le terme $\lvert u_n\rvert\,\lvert v_n-L'\rvert$ est majoré par $M\lvert v_n-L'\rvert$, qui tend vers $0$ car $v_n\to L'$. De même, $\lvert L'\rvert\,\lvert u_n-L\rvert$ tend vers $0$ car $u_n\to L$. On peut donc rendre les deux termes arbitrairement petits pour $n$ assez grand. La proposition C est vraie.

**Étape 3 — Réfuter D.**
Une suite croissante n'est pas nécessairement bornée : la suite de terme général $n$ est croissante mais non majorée. De plus, la convergence de $(u_n)$ ne permet pas d'affirmer qu'elle est croissante. La proposition D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « On écrit $u_nv_n-LL'=u_n(v_n-L')+L'(u_n-L)$. », la proposition B : « On utilise le fait que $(u_n)$ est bornée : il existe $M>0$ tel que $\lvert u_n\rvert\le M$ pour tout $n$. » et la proposition C : « On peut rendre $\lvert u_n\rvert\,\lvert v_n-L'\rvert$ et $\lvert L'\rvert\,\lvert u_n-L\rvert$ arbitrairement petits en choisissant $n$ assez grand. ».`,
    r`**Étape 1 — Isoler le seuil demandé.**
On veut $\lvert u_n\rvert\,\lvert v_n-L'\rvert<\frac{\varepsilon}{2}$. Or $\lvert u_n\rvert\le4$, donc il suffit que
$$4\,\lvert v_n-L'\rvert<\frac{\varepsilon}{2}.$$

**Étape 2 — Calculer $\frac{\varepsilon}{8}$.**
Avec $\varepsilon=1{,}2$, on obtient
$$\delta=\frac{\varepsilon}{8}=\frac{1{,}2}{8}=0{,}15.$$

**Étape 3 — Vérifier.**
Si $\lvert v_n-L'\rvert<0{,}15$, alors $\lvert u_n\rvert\,\lvert v_n-L'\rvert<4\times0{,}15=0{,}6=\frac{\varepsilon}{2}$. Le seuil $0{,}15$ convient donc.

> **Conclusion.** La valeur du seuil est $\boxed{0{,}15}$.`,
    r`**Étape 1 — Calculer $\frac{\varepsilon}{2}$.**
Ici $\varepsilon=0{,}03$, donc
$$\frac{\varepsilon}{2}=0{,}015.$$
En imposant $\lvert u_n-L\rvert<0{,}015$ et $\lvert v_n-L'\rvert<0{,}015$, l'inégalité triangulaire donne une majoration stricte par $0{,}015+0{,}015=0{,}03$.

**Étape 2 — Éliminer les distracteurs.**
La proposition A est fausse : avec $0{,}03$ pour chaque écart, on obtient seulement une majoration par $0{,}06$, et non par $0{,}03$. La proposition B est fausse : $0{,}03+0{,}015=0{,}045$, qui dépasse $0{,}03$. La proposition C est fausse aussi : $0{,}02+0{,}02=0{,}04$, qui majore par un nombre supérieur à $0{,}03$. Seule la proposition D partage $\varepsilon$ en deux parts égales.

**Étape 3 — Conclure.**
La proposition D est la réponse attendue : elle partage $\varepsilon$ en deux parts égales.

> **Conclusion.** La bonne réponse est la proposition D : « $\lvert u_n-L\rvert<0{,}015$ et $\lvert v_n-L'\rvert<0{,}015$ ».`,
    r`**Étape 1 — Examiner le rôle de la borne $M$.**
Dans le majorant $\lvert u_n\rvert\,\lvert v_n-L'\rvert+\lvert L'\rvert\,\lvert u_n-L\rvert$, le facteur $\lvert u_n\rvert$ n'est pas supposé tendre vers $0$. Il faut donc le remplacer par une constante $M$ qui le majore pour tout $n$.

**Étape 2 — Utiliser la convergence de $(u_n)$.**
La suite $(u_n)$ converge vers $L$. Or toute suite convergente est bornée : il existe $M>0$ tel que $\lvert u_n\rvert\le M$ pour tout $n$. C'est exactement la proposition A.

**Étape 3 — Éliminer les distracteurs.**
La proposition B confond suite bornée et suite convergente : la suite de terme général $(-1)^n$ est bornée sans converger. La proposition C ajoute une hypothèse de monotonie absente de l'énoncé. La proposition D ne justifie rien : $M=\lvert L\rvert+1$ ne majore pas les termes initiaux en général.

> **Conclusion.** La bonne réponse est la proposition A : « Parce que toute suite convergente est bornée. ».`,
    r`**Étape 1 — Comparer les deux majorations.**
On sait que $\lvert u_n-L\rvert<\frac{\varepsilon}{2}$ et $\lvert v_n-L'\rvert<\frac{\varepsilon}{2}$. En additionnant ces deux inégalités strictes, on obtient
$$\lvert u_n-L\rvert+\lvert v_n-L'\rvert<\frac{\varepsilon}{2}+\frac{\varepsilon}{2}=\varepsilon.$$

**Étape 2 — Relier à la différence des sommes.**
L'inégalité triangulaire donne
$$\lvert (u_n+v_n)-(L+L')\rvert=\lvert (u_n-L)+(v_n-L')\rvert\le\lvert u_n-L\rvert+\lvert v_n-L'\rvert.$$

**Étape 3 — Conclure.**
Par transitivité, la somme est bien strictement inférieure à $\varepsilon$. La réponse est oui.

> **Conclusion.** La réponse est « oui ».`,
    r`**Étape 1 — Justifier A et B.**
La somme $(u_n-L)+(v_n-L')$ égale $(u_n+v_n)-(L+L')$. L'inégalité triangulaire donne donc immédiatement la proposition A. De plus, si $n\ge\max(N_1,N_2)$, alors $n$ est supérieur ou égal à chacun des deux nombres $N_1$ et $N_2$, donc la proposition B est vraie.

**Étape 2 — Justifier C.**
Avec des majorations par $\frac{\varepsilon}{3}$, l'inégalité triangulaire donne une majoration stricte par
$$\frac{\varepsilon}{3}+\frac{\varepsilon}{3}=\frac{2\varepsilon}{3}<\varepsilon.$$
La conclusion tient donc encore : la proposition C est vraie.

**Étape 3 — Réfuter D.**
Les rangs $N_1$ et $N_2$ sont fournis séparément par la convergence de chaque suite : ils n'ont aucune raison d'être égaux. La preuve utilise justement $\max(N_1,N_2)$, qui n'exige pas l'égalité. La proposition D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « L'inégalité triangulaire donne $\lvert (u_n-L)+(v_n-L')\rvert\le\lvert u_n-L\rvert+\lvert v_n-L'\rvert$. », la proposition B : « Si $n\ge\max(N_1,N_2)$, alors $n\ge N_1$ et $n\ge N_2$. » et la proposition C : « On peut remplacer $\frac{\varepsilon}{2}$ par $\frac{\varepsilon}{3}$ dans les deux majorations et conclure encore. ».`,
    r`**Étape 1 — Écrire la majoration.**
Comme dans la preuve de la somme,
$$\lvert (u_n+v_n)-(L+L')\rvert\le\lvert u_n-L\rvert+\lvert v_n-L'\rvert.$$

**Étape 2 — Remplacer par les valeurs.**
Avec $\varepsilon=0{,}72$, on a $\frac{\varepsilon}{4}=0{,}18$. Donc
$$\lvert (u_n+v_n)-(L+L')\rvert<0{,}18+0{,}18=0{,}36.$$

**Étape 3 — Vérifier.**
On obtient une majoration stricte par $0{,}36$, qui est bien inférieure à $\varepsilon=0{,}72$. Le choix de $\frac{\varepsilon}{4}$ pour chaque suite est donc suffisant.

> **Conclusion.** La majoration stricte obtenue vaut $\boxed{0{,}36}$.`,
  ],
  "tle-suites-limites-p4-s2": [
    r`**Étape 1 — Identifier le type de limites.**
On a $u_n\to+\infty$ et $v_n\to 5$. La règle de la somme prévoit le cas d'une limite finie ajoutée à $+\infty$ : le résultat est $+\infty$.

**Étape 2 — Appliquer la règle.**
Pour $n$ assez grand, $v_n$ reste proche de $5$, donc $u_n+v_n$ est aussi grand que $u_n$ augmenté d'un nombre voisin de $5$. On a bien
$$u_n+v_n\to+\infty.$$
La proposition A est correcte.

**Étape 3 — Éliminer les autres propositions.**
La valeur $5$ ne correspond qu'à la limite de $v_n$, et $0$ n'a aucun rapport avec la somme. La proposition D est fausse : seule la somme $(+\infty)+(-\infty)$ est indéterminée ; ici $(-\infty)$ n'apparaît pas.

> **Conclusion.** La bonne réponse est la proposition A : « $+\infty$ ».`,
    r`**Étape 1 — Reconnaître la règle de l'inverse.**
L'énoncé donne $u_n\to+\infty$. La règle de l'inverse énonce que si une suite tend vers $+\infty$ ou vers $-\infty$, alors son inverse tend vers $0$.

**Étape 2 — Appliquer la règle.**
Ici $u_n\to+\infty$, donc
$$\frac{1}{u_n}\to 0.$$

**Étape 3 — Vérifier.**
Pour $n$ grand, $u_n$ est très grand positif, donc $\frac{1}{u_n}$ est positif et très petit : la limite $0$ est cohérente.

> **Conclusion.** La limite de la suite vaut $\boxed{0}$.`,
    r`**Étape 1 — Identifier la limite de $(u_n)$.**
On a $u_n\to-\infty$. La suite $(u_n)$ tend donc vers l'infini, avec un signe négatif.

**Étape 2 — Appliquer la règle de l'inverse.**
Si une suite tend vers $-\infty$ ou vers $+\infty$, alors son inverse tend vers $0$. Le signe de l'infini n'intervient pas dans cette règle :
$$\frac{1}{u_n}\to 0.$$

**Étape 3 — Conclure.**
La suite $\left(\frac{1}{u_n}\right)$ converge bien vers $0$. La réponse est oui.

> **Conclusion.** La réponse est « oui ».`,
    r`**Étape 1 — Justifier A et B.**
La somme de deux limites toutes deux égales à $+\infty$ donne $+\infty$ : la proposition A est vraie. De même, la somme de deux limites égales à $-\infty$ donne $-\infty$ : la proposition B est vraie.

**Étape 2 — Justifier C.**
Une limite finie ajoutée à $+\infty$ donne $+\infty$. Avec $v_n\to 5$, on obtient $u_n+v_n\to+\infty$. La proposition C est vraie.

**Étape 3 — Réfuter D.**
Une limite finie ajoutée à $-\infty$ donne $-\infty$ et non $+\infty$. Avec $v_n\to 3$, on a $u_n+v_n\to-\infty$. La proposition D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Si $u_n\to+\infty$ et $v_n\to+\infty$, alors $u_n+v_n\to+\infty$. », la proposition B : « Si $u_n\to-\infty$ et $v_n\to-\infty$, alors $u_n+v_n\to-\infty$. » et la proposition C : « Si $u_n\to+\infty$ et $v_n\to 5$, alors $u_n+v_n\to+\infty$. ».`,
    r`**Étape 1 — Calculer la limite de $u_n+v_n$.**
On a $u_n\to+\infty$ et $v_n\to 3$. La règle de la somme donne
$$u_n+v_n\to+\infty.$$

**Étape 2 — Appliquer la règle de l'inverse.**
La suite $(u_n+v_n)$ tend vers $+\infty$, donc son inverse tend vers $0$ :
$$\frac{1}{u_n+v_n}\to 0.$$

**Étape 3 — Vérifier.**
Pour $n$ assez grand, $u_n+v_n$ est très grand, donc son inverse est très petit. La limite $0$ est cohérente.

> **Conclusion.** La limite de la suite vaut $\boxed{0}$.`,
    r`**Étape 1 — Identifier le signe du produit.**
On a $u_n\to+\infty$ et $v_n\to-4$. La limite de $v_n$ est strictement négative.

**Étape 2 — Appliquer la règle du produit.**
Si $u_n\to+\infty$ et $v_n\to L$ avec $L<0$, alors $u_nv_n\to-\infty$. Ici $L=-4<0$, donc
$$u_nv_n\to-\infty.$$
La proposition C est correcte.

**Étape 3 — Éliminer les autres propositions.**
La proposition A oublie le signe négatif de la limite de $v_n$. La proposition B confond produit et quotient. La proposition D est fausse : le produit d'une suite tendant vers $+\infty$ par une suite tendant vers un nombre strictement négatif n'est pas indéterminé, c'est le signe de $L$ qui fixe la limite.

> **Conclusion.** La bonne réponse est la proposition C : « $-\infty$ ».`,
    r`**Étape 1 — Appliquer la règle de l'inverse.**
Comme $u_n\to+\infty$, on a
$$\frac{1}{u_n}\to 0.$$

**Étape 2 — Ajouter la constante $4$.**
La suite constante égale à $4$ converge vers $4$. La règle de la somme donne donc
$$4+\frac{1}{u_n}\to 4+0=4.$$

**Étape 3 — Vérifier.**
Pour $n$ grand, $\frac{1}{u_n}$ est très petit, donc $4+\frac{1}{u_n}$ est proche de $4$. Le résultat est bien fini.

> **Conclusion.** La limite de la suite vaut $\boxed{4}$.`,
    r`**Étape 1 — Identifier le signe de $u_n$.**
On sait que $u_n\to 0$ et que $u_n<0$ à partir d'un certain rang, c'est-à-dire pour tout $n\ge N$.

**Étape 2 — Appliquer la règle de l'inverse.**
Si une suite tend vers $0$ et reste strictement négative à partir d'un certain rang, alors son inverse tend vers $-\infty$. Ici la condition est vérifiée, donc
$$\frac{1}{u_n}\to-\infty.$$

**Étape 3 — Conclure.**
La suite $\left(\frac{1}{u_n}\right)$ tend bien vers $-\infty$. La réponse est oui.

> **Conclusion.** La réponse est « oui ».`,
    r`**Étape 1 — Justifier A et B.**
La proposition A applique la règle du produit avec $L=4>0$ : $u_nv_n\to+\infty$. La proposition B applique la même règle avec $L=-4<0$ : $u_nv_n\to-\infty$. Ces deux propositions sont vraies.

**Étape 2 — Justifier C.**
Le produit de deux limites égales à $+\infty$ vaut $+\infty$ : la proposition C est vraie.

**Étape 3 — Réfuter D.**
Si $u_n\to+\infty$ et $v_n\to 0$, on est dans le cas $+\infty$ fois $0$ : c'est une forme indéterminée, et la limite de $u_nv_n$ dépend des suites. Elle n'est pas forcément égale à $0$. La proposition D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Si $u_n\to+\infty$ et $v_n\to 4$, alors $u_nv_n\to+\infty$. », la proposition B : « Si $u_n\to+\infty$ et $v_n\to -4$, alors $u_nv_n\to-\infty$. » et la proposition C : « Si $u_n\to+\infty$ et $v_n\to+\infty$, alors $u_nv_n\to+\infty$. ».`,
    r`**Étape 1 — Calculer la limite de $\frac{1}{u_n}$.**
Comme $u_n\to+\infty$, la règle de l'inverse donne
$$\frac{1}{u_n}\to 0.$$

**Étape 2 — Calculer la limite de la différence.**
La suite $(v_n)$ converge vers $3$. Par différence des limites,
$$v_n-\frac{1}{u_n}\to 3-0=3.$$

**Étape 3 — Vérifier.**
Pour $n$ grand, $\frac{1}{u_n}$ est proche de $0$ et $v_n$ est proche de $3$, donc la différence est proche de $3$.

> **Conclusion.** La limite de la suite vaut $\boxed{3}$.`,
    r`**Étape 1 — Factoriser par $u_n$.**
Pour $u_n\ne0$, on écrit
$$\frac{u_n}{u_n+2}=\frac{1}{1+\frac{2}{u_n}}.$$

**Étape 2 — Calculer la limite.**
Comme $u_n\to+\infty$, on a $\frac{1}{u_n}\to 0$, donc $\frac{2}{u_n}\to 0$ puis
$$1+\frac{2}{u_n}\to 1.$$
Par quotient,
$$\frac{u_n}{u_n+2}\to\frac{1}{1}=1.$$

**Étape 3 — Vérifier.**
Pour $n$ grand, $u_n$ est immense et le nombre $2$ devient négligeable devant $u_n$ : le quotient est proche de $1$.

> **Conclusion.** La limite de la suite vaut $\boxed{1}$.`,
    r`**Étape 1 — Identifier le signe de $u_n$.**
On sait que $u_n\to 0$ et que $u_n>0$ à partir d'un certain rang. La suite s'approche donc de $0$ par valeurs positives.

**Étape 2 — Appliquer la règle de l'inverse.**
Si $u_n\to 0$ et $u_n>0$ à partir d'un certain rang, alors
$$\frac{1}{u_n}\to+\infty.$$
La proposition B est correcte.

**Étape 3 — Éliminer les autres propositions.**
La proposition A confond l'inverse de $u_n$ avec la limite de $u_n$ elle-même. La proposition C oublie que $u_n$ est positive. La proposition D est fausse : la règle de l'inverse s'applique précisément ici, car le signe de $u_n$ est fixé à partir d'un certain rang.

> **Conclusion.** La bonne réponse est la proposition B : « $+\infty$ ».`,
    r`**Étape 1 — Identifier le signe de $u_n$.**
On a $u_n\to 0$ et $u_n>0$ pour tout entier $n$. La suite s'approche de $0$ par valeurs strictement positives.

**Étape 2 — Appliquer la règle de l'inverse.**
D'après les règles avec l'infini, si $u_n\to 0$ et $u_n>0$ à partir d'un certain rang, alors
$$\frac{1}{u_n}\to+\infty.$$

**Étape 3 — Conclure.**
La suite $\left(\frac{1}{u_n}\right)$ tend vers $+\infty$ : elle ne converge pas vers une limite finie. La réponse est non.

> **Conclusion.** La réponse est « non ».`,
    r`**Étape 1 — Justifier A et B.**
Si $u_n\to-\infty$, alors son inverse tend vers $0$ : la proposition A est vraie. Si $u_n\to 0$ en restant négative à partir d'un certain rang, alors $\frac{1}{u_n}\to-\infty$ : la proposition B est vraie.

**Étape 2 — Justifier C.**
La suite $(u_n)$ converge vers $4$, donc elle est bornée. Comme $v_n\to+\infty$, on a $\lvert v_n\rvert\to+\infty$ et la règle du quotient donne $\frac{u_n}{v_n}\to 0$. La proposition C est vraie.

**Étape 3 — Réfuter D.**
Ici $u_n\to+\infty$ et $v_n\to-\infty$ : on est dans le cas $\frac{\infty}{\infty}$, qui est une forme indéterminée. La limite de $\frac{u_n}{v_n}$ n'est pas nécessairement égale à $-1$ ; elle dépend des suites. La proposition D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Si $u_n\to-\infty$, alors $\frac{1}{u_n}\to 0$. », la proposition B : « Si $u_n\to 0$ et $u_n<0$ à partir d'un certain rang, alors $\frac{1}{u_n}\to-\infty$. » et la proposition C : « Si $u_n\to 4$ et $v_n\to+\infty$, alors $\frac{u_n}{v_n}\to 0$. ».`,
    r`**Étape 1 — Étudier le numérateur.**
On a $u_n\to+\infty$, donc $\frac{1}{u_n}\to 0$ et
$$2+\frac{1}{u_n}\to 2.$$

**Étape 2 — Étudier le dénominateur.**
On a $v_n\to+\infty$, donc $\frac{1}{v_n}\to 0$ et
$$1+\frac{3}{v_n}\to 1+0=1.$$

**Étape 3 — Appliquer la règle du quotient.**
La limite du dénominateur est $1\ne0$, donc
$$\frac{2+\frac{1}{u_n}}{1+\frac{3}{v_n}}\to\frac{2}{1}=2.$$

> **Conclusion.** La limite de la suite vaut $\boxed{2}$.`,
    r`**Étape 1 — Encadrer la suite $(u_n)$.**
Pour tout entier $n$, $u_n=(-1)^n$ vaut $1$ ou $-1$, donc $\lvert u_n\rvert=1$. La suite $(u_n)$ est bornée.

**Étape 2 — Identifier la limite du dénominateur.**
On a $v_n=n^2$, donc $v_n\to+\infty$ et en particulier $\lvert v_n\rvert\to+\infty$.

**Étape 3 — Appliquer la règle du quotient.**
Si $(u_n)$ est bornée et $\lvert v_n\rvert\to+\infty$, alors $\frac{u_n}{v_n}\to 0$. Ici, pour $n\ge1$, $\frac{\lvert u_n\rvert}{\lvert v_n\rvert}=\frac{1}{n^2}\to 0$. La proposition D est correcte. La proposition A est fausse : l'alternance du signe ne change pas la limite $0$. Les propositions B et C sont fausses : la suite est majorée en valeur absolue par $\frac{1}{n^2}$, elle ne tend ni vers $+\infty$ ni vers $-1$.

> **Conclusion.** La bonne réponse est la proposition D : « $0$ ».`,
    r`**Étape 1 — Lever la forme indéterminée.**
On a $u_n\to+\infty$ et $v_n\to 2$. En factorisant par $u_n$ au numérateur et au dénominateur,
$$w_n=\frac{u_n+v_n}{u_n-1}=\frac{1+\frac{v_n}{u_n}}{1-\frac{1}{u_n}}.$$

**Étape 2 — Calculer la limite.**
Comme $u_n\to+\infty$, on a $\frac{1}{u_n}\to 0$. De plus, $v_n\to 2$ et $\frac{1}{u_n}\to 0$, donc $\frac{v_n}{u_n}\to 0$. Ainsi le numérateur tend vers $1$ et le dénominateur vers $1$. Par quotient,
$$w_n\to\frac{1}{1}=1.$$

**Étape 3 — Éliminer les autres propositions.**
La proposition B utilise la limite de $v_n$ seule. La proposition C oublie que le numérateur et le dénominateur sont du même ordre. La proposition D est fausse : la factorisation par $u_n$ lève l'indétermination et donne une limite finie. La proposition A est correcte.

> **Conclusion.** La bonne réponse est la proposition A : « $1$ ».`,
    r`**Étape 1 — Reconnaître la forme.**
On a $u_n\to+\infty$ et $v_n\to-\infty$. La somme $u_n+v_n$ met en jeu les limites $+\infty$ et $-\infty$.

**Étape 2 — Appliquer les règles avec l'infini.**
Les règles de somme donnent $(+\infty)+(+\infty)=+\infty$ et $(-\infty)+(-\infty)=-\infty$. En revanche, aucune règle ne permet de conclure pour $(+\infty)+(-\infty)$ : c'est une forme indéterminée.

**Étape 3 — Conclure.**
On ne peut pas affirmer que $u_n+v_n$ tend vers $0$ : tout dépend des suites. La réponse est non.

> **Conclusion.** La réponse est « non ».`,
    r`**Étape 1 — Justifier A et B.**
Avec $u_n\to 3>0$ et $v_n\to 0$ en restant positive à partir d'un certain rang, le quotient $\frac{u_n}{v_n}$ tend vers $+\infty$ : A est vraie. Avec $v_n<0$ à partir d'un certain rang, le quotient tend vers $-\infty$ : B est vraie.

**Étape 2 — Justifier C.**
Ici $u_n\to -2$ et $v_n\to 0$ avec $v_n<0$. Le quotient de deux quantités négatives est positif : $\frac{u_n}{v_n}\to+\infty$. La proposition C est vraie.

**Étape 3 — Réfuter D.**
Avec $u_n\to -2$ et $v_n\to 0$ avec $v_n>0$, le numérateur est négatif et le dénominateur positif : le quotient tend vers $-\infty$, pas vers $+\infty$. La proposition D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Si $u_n\to 3$ et $v_n\to 0$ avec $v_n>0$ à partir d'un certain rang, alors $\frac{u_n}{v_n}\to+\infty$. », la proposition B : « Si $u_n\to 3$ et $v_n\to 0$ avec $v_n<0$ à partir d'un certain rang, alors $\frac{u_n}{v_n}\to-\infty$. » et la proposition C : « Si $u_n\to -2$ et $v_n\to 0$ avec $v_n<0$ à partir d'un certain rang, alors $\frac{u_n}{v_n}\to+\infty$. ».`,
    r`**Étape 1 — Diviser par $u_n$.**
Pour $u_n\ne0$, on écrit
$$w_n=\frac{v_nu_n+1}{u_n-v_n}=\frac{v_n+\frac{1}{u_n}}{1-\frac{v_n}{u_n}}.$$

**Étape 2 — Calculer la limite du numérateur.**
On a $u_n\to+\infty$, donc $\frac{1}{u_n}\to 0$. Ainsi le numérateur $v_n+\frac{1}{u_n}$ tend vers
$$-4+0=-4.$$

**Étape 3 — Calculer la limite du dénominateur et conclure.**
On a $\frac{1}{u_n}\to 0$ et $v_n\to -4$, donc $\frac{v_n}{u_n}=v_n\times\frac{1}{u_n}\to 0$. Le dénominateur tend vers $1-0=1$. Par quotient,
$$w_n\to\frac{-4}{1}=-4.$$

> **Conclusion.** La limite de la suite vaut $\boxed{-4}$.`,
  ],
  "tle-suites-limites-p4-s3": [
    r`**Étape 1 — Rappeler la liste des formes indéterminées.**
Pour les suites, les quatre formes indéterminées sont $+\infty-\infty$, $0\times\infty$, $\frac{\infty}{\infty}$ et $\frac{0}{0}$.

**Étape 2 — Identifier la proposition correcte.**
La proposition D présente le produit $(+\infty)\times(+\infty)$. La règle du produit donne $(+\infty)\times(+\infty)=+\infty$ : ce n'est pas une forme indéterminée. La bonne réponse est donc D.

**Étape 3 — Écarter les autres propositions.**
La proposition A est la forme $+\infty-\infty$, indéterminée. La proposition B est la forme $0\times\infty$, indéterminée. La proposition C est la forme $\frac{\infty}{\infty}$, indéterminée. Les trois sont bien indéterminées.

> **Conclusion.** La bonne réponse est la proposition D : « $(+\infty)\times(+\infty)$ ».`,
    r`**Étape 1 — Reconnaître la forme indéterminée.**
Pour $u_n=\frac{n+1}{n}$, le numérateur tend vers $+\infty$ et le dénominateur aussi. On est donc dans le cas $\frac{\infty}{\infty}$, qui ne permet pas de conclure directement.

**Étape 2 — Lever l'indétermination.**
On divise numérateur et dénominateur par $n$ (pour $n\ge1$) :
$$u_n=\frac{n+1}{n}=\frac{1+\frac{1}{n}}{1}=1+\frac{1}{n}.$$

**Étape 3 — Calculer la limite.**
Comme $\frac{1}{n}\to 0$, on obtient
$$u_n\to 1.$$

> **Conclusion.** La limite de la suite vaut $\boxed{1}$.`,
    r`**Étape 1 — Rappeler le sens de « forme indéterminée ».**
Une forme indéterminée apparaît lorsque les règles d'opérations ne permettent pas de conclure directement. Cela ne signifie pas que la suite n'a pas de limite.

**Étape 2 — Donner un contre-exemple.**
La suite $u_n=\frac{n+1}{n}$ conduit à la forme $\frac{\infty}{\infty}$ et pourtant elle converge vers $1$. De même, $u_n+(-u_n)=0$ conduit à $+\infty-\infty$ et tend vers $0$.

**Étape 3 — Conclure.**
Dans le cas $+\infty-\infty$, la suite peut avoir une limite finie, infinie, ou pas de limite : cela dépend des suites en présence. La réponse est non.

> **Conclusion.** La réponse est « non ».`,
    r`**Étape 1 — Identifier les formes indéterminées.**
La proposition A est la forme $+\infty-\infty$ : indéterminée. La proposition B est la forme $0\times\infty$ : indéterminée. La proposition C est la forme $\frac{\infty}{\infty}$ : indéterminée.

**Étape 2 — Examiner la proposition D.**
La somme $(+\infty)+(+\infty)$ donne $+\infty$ d'après la règle de la somme : ce n'est pas une forme indéterminée.

**Étape 3 — Conclure.**
Les propositions A, B et C sont les formes indéterminées, la proposition D n'en est pas une.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $(+\infty)+(-\infty)$ », la proposition B : « $0\times(+\infty)$ » et la proposition C : « $\frac{+\infty}{+\infty}$ ».`,
    r`**Étape 1 — Reconnaître la forme indéterminée.**
On a $u_n=\frac{1}{n}\to 0$ et $v_n=n\to+\infty$. Le produit $u_nv_n$ se présente donc sous la forme $0\times\infty$, qui est indéterminée.

**Étape 2 — Simplifier le produit.**
Pour tout entier $n\ge1$,
$$u_nv_n=\frac{1}{n}\times n=1.$$
Les deux quantités se compensent exactement : le produit est constant.

**Étape 3 — Calculer la limite.**
La suite $(u_nv_n)$ est constante égale à $1$, donc elle converge vers $1$. La forme indéterminée était levée par la simplification.

> **Conclusion.** La limite de la suite vaut $\boxed{1}$.`,
    r`**Étape 1 — Simplifier l'expression de $u_n$.**
Pour $n\ge1$, on divise numérateur et dénominateur par $n$ :
$$u_n=\frac{2n+1}{n}=\frac{2+\frac{1}{n}}{1}=2+\frac{1}{n}.$$

**Étape 2 — Calculer la limite.**
Comme $\frac{1}{n}\to 0$, la règle de la somme donne
$$u_n\to 2+0=2.$$

**Étape 3 — Choisir la bonne proposition.**
La limite est $2$, donc la proposition C est correcte. Les propositions A et B donnent des valeurs fausses. La proposition D est fausse : la forme $\frac{\infty}{\infty}$ est indéterminée, mais cela ne signifie pas que la suite n'a pas de limite ; la simplification permet précisément de la trouver.

> **Conclusion.** La bonne réponse est la proposition C : « $2$ ».`,
    r`**Étape 1 — Examiner les expressions une à une.**
L'expression (1) est $+\infty-\infty$ : indéterminée. L'expression (2) est un produit $+\infty$ fois $-2$ : la règle du produit donne $-\infty$, ce n'est pas indéterminé. L'expression (3) est $\frac{0}{0}$ : indéterminée. L'expression (4) est $\frac{+\infty}{-\infty}$ : indéterminée.

**Étape 2 — Compter les formes indéterminées.**
Les expressions (1), (3) et (4) sont indéterminées, soit trois expressions. L'expression (2) a une limite déterminée, égale à $-\infty$.

**Étape 3 — Conclure.**
Il y a exactement trois formes indéterminées parmi les quatre expressions proposées.

> **Conclusion.** Le nombre de formes indéterminées vaut $\boxed{3}$.`,
    r`**Étape 1 — Identifier les limites du quotient.**
On a $u_n\to+\infty$ et $v_n\to+\infty$. Le quotient $\frac{u_n}{v_n}$ se présente donc sous la forme $\frac{+\infty}{+\infty}$.

**Étape 2 — Reconnaître une forme indéterminée.**
La règle du quotient ne s'applique pas lorsque le numérateur et le dénominateur tendent tous deux vers l'infini. On dit que la forme est indéterminée : elle ne permet pas de conclure directement.

**Étape 3 — Conclure.**
La forme du quotient est bien indéterminée. La réponse est oui, même si la limite peut être finie, infinie ou ne pas exister selon les suites.

> **Conclusion.** La réponse est « oui ».`,
    r`**Étape 1 — Justifier la proposition A.**
Une forme indéterminée signifie seulement que les règles usuelles ne permettent pas de conclure directement. Elle ne signifie pas que la suite n'a pas de limite : la proposition A est vraie.

**Étape 2 — Justifier les propositions B et C.**
Deux quotients de type $\frac{\infty}{\infty}$ peuvent avoir des limites différentes : par exemple $\frac{n}{n}\to 1$ et $\frac{n^2}{n}\to+\infty$. La proposition B est vraie. La liste des quatre formes indéterminées est bien $+\infty-\infty$, $0\times\infty$, $\frac{\infty}{\infty}$ et $\frac{0}{0}$ : la proposition C est vraie.

**Étape 3 — Réfuter la proposition D.**
Si $u_n=\frac{1}{n}\to 0$ et $v_n=n\to+\infty$, alors $u_nv_n=1\to 1$ et non $0$. La proposition D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Une forme indéterminée ne signifie pas que la suite n'a pas de limite. », la proposition B : « Deux quotients de type $\frac{\infty}{\infty}$ peuvent avoir des limites différentes. » et la proposition C : « Les formes indéterminées pour les suites sont $+\infty-\infty$, $0\times\infty$, $\frac{\infty}{\infty}$ et $\frac{0}{0}$. ».`,
    r`**Étape 1 — Reconnaître la forme.**
Pour $u_n=\frac{3n^2+5}{n^2}$, le numérateur tend vers $+\infty$ et le dénominateur aussi. Le quotient se présente sous la forme $\frac{\infty}{\infty}$, qui est indéterminée.

**Étape 2 — Simplifier l'expression.**
Pour $n\ge1$, on sépare les deux termes du numérateur :
$$u_n=\frac{3n^2}{n^2}+\frac{5}{n^2}=3+\frac{5}{n^2}.$$

**Étape 3 — Calculer la limite.**
Comme $\frac{1}{n^2}\to 0$, on a $\frac{5}{n^2}\to 0$, donc
$$u_n\to 3+0=3.$$

> **Conclusion.** La limite de la suite vaut $\boxed{3}$.`,
    r`**Étape 1 — Diviser par le terme dominant.**
Pour $n\ge1$, on divise le numérateur et le dénominateur par $n$ :
$$u_n=\frac{2n+3}{n+1}=\frac{2+\frac{3}{n}}{1+\frac{1}{n}}.$$

**Étape 2 — Calculer la limite du quotient.**
Comme $\frac{1}{n}\to 0$, on a $\frac{3}{n}\to 0$ et $\frac{1}{n}\to 0$. Le numérateur tend vers $2$ et le dénominateur vers $1$.

**Étape 3 — Conclure.**
Par quotient des limites, puisque le dénominateur tend vers $1\ne0$,
$$u_n\to\frac{2}{1}=2.$$

> **Conclusion.** La limite de la suite vaut $\boxed{2}$.`,
    r`**Étape 1 — Reconnaître la forme indéterminée.**
On a $u_n\to+\infty$ et $v_n\to-\infty$. La somme se présente sous la forme $+\infty-\infty$, qui est indéterminée : on ne peut pas conclure directement.

**Étape 2 — Montrer que plusieurs limites sont possibles.**
Avec $u_n=n$ et $v_n=-n$, on obtient $u_n+v_n=0\to 0$. Avec $u_n=n^2$ et $v_n=-n$, on obtient $u_n+v_n=n^2-n\to+\infty$. Avec $u_n=n$ et $v_n=-n+(-1)^n$, la somme vaut $(-1)^n$ et n'a pas de limite.

**Étape 3 — Choisir la bonne proposition.**
La limite de $u_n+v_n$ peut donc être finie, infinie ou ne pas exister : elle dépend des suites. La proposition B est correcte. La proposition A est fausse, car rien n'oblige la somme à être infinie en valeur absolue. Les propositions C et D sont fausses, car la limite n'est ni toujours $0$ ni toujours finie.

> **Conclusion.** La bonne réponse est la proposition B : « Non : sa limite dépend des suites, elle peut être finie, infinie ou inexistante. ».`,
    r`**Étape 1 — Reconnaître la forme indéterminée.**
On a $u_n\to 0$ et $v_n\to+\infty$. Le produit $u_nv_n$ se présente sous la forme $0\times\infty$, qui est une forme indéterminée : la règle du produit ne permet pas de conclure directement.

**Étape 2 — Donner des exemples de comportements différents.**
Avec $u_n=\frac{1}{n}$ et $v_n=n$, on a $u_nv_n=1\to 1$. Avec $u_n=\frac{1}{n^2}$ et $v_n=n$, on a $u_nv_n=\frac{1}{n}\to 0$. Avec $u_n=\frac{1}{n}$ et $v_n=n^2$, on a $u_nv_n=n\to+\infty$.

**Étape 3 — Conclure.**
Le produit $u_nv_n$ ne tend donc pas nécessairement vers $0$ : sa limite dépend des suites $(u_n)$ et $(v_n)$. La réponse est non.

> **Conclusion.** La réponse est « non ».`,
    r`**Étape 1 — Justifier la proposition A.**
La proposition A décrit le cas $u_n\to+\infty$ et $v_n\to-\infty$. La somme se présente alors sous la forme $+\infty-\infty$, qui est indéterminée : la proposition A est vraie.

**Étape 2 — Justifier les propositions B et C.**
La proposition B décrit le cas $u_n\to 0$ et $v_n\to+\infty$ : le produit $u_nv_n$ est de la forme $0\times\infty$, indéterminée, donc B est vraie. La proposition C décrit le quotient de deux suites tendant vers $+\infty$ : la forme $\frac{+\infty}{+\infty}$ est indéterminée, donc C est vraie.

**Étape 3 — Réfuter la proposition D.**
Si $u_n\to 5$ et $v_n\to-\infty$, la somme se présente sous la forme $5+(-\infty)$. La règle de la somme donne $-\infty$, une limite déterminée : la proposition D ne met pas en jeu de forme indéterminée et elle est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $u_n\to+\infty$ et $v_n\to-\infty$, limite de $u_n+v_n$. », la proposition B : « $u_n\to 0$ et $v_n\to+\infty$, limite de $u_nv_n$. » et la proposition C : « $u_n\to+\infty$ et $v_n\to+\infty$, limite de $\frac{u_n}{v_n}$. ».`,
    r`**Étape 1 — Diviser par le terme dominant.**
Pour $n\ge1$, on divise le numérateur et le dénominateur par $n$ :
$$u_n=\frac{5n+2}{2n+4}=\frac{5+\frac{2}{n}}{2+\frac{4}{n}}.$$

**Étape 2 — Calculer la limite du quotient.**
Comme $\frac{1}{n}\to 0$, on a $\frac{2}{n}\to 0$ et $\frac{4}{n}\to 0$. Le numérateur tend vers $5$ et le dénominateur vers $2$.

**Étape 3 — Conclure.**
Le dénominateur tend vers $2\ne0$, donc par quotient des limites,
$$u_n\to\frac{5}{2}=2{,}5.$$

> **Conclusion.** La limite de la suite vaut $\boxed{2{,}5}$.`,
    r`**Étape 1 — Simplifier $u_n$.**
Pour $n\ge1$,
$$u_n=\frac{n^2+1}{n}=\frac{n^2}{n}+\frac{1}{n}=n+\frac{1}{n}.$$
Comme $n\to+\infty$ et $\frac{1}{n}\to 0$, on obtient $u_n\to+\infty$.

**Étape 2 — Simplifier $v_n$.**
De même,
$$v_n=\frac{n+1}{n}=1+\frac{1}{n}.$$
Comme $\frac{1}{n}\to 0$, on obtient $v_n\to 1$.

**Étape 3 — Choisir la bonne proposition.**
Les deux suites donnent bien des limites différentes : $u_n\to+\infty$ et $v_n\to 1$, ce qui correspond à la proposition D. Les propositions A, B et C sont fausses. La forme initiale $\frac{\infty}{\infty}$ était indéterminée, mais la simplification par $n$ a permis de trouver les limites.

> **Conclusion.** La bonne réponse est la proposition D : « $u_n\to+\infty$ et $v_n\to 1$ ».`,
    r`**Étape 1 — Étudier le produit du couple A.**
Pour $u_n=\frac{1}{n}$ et $v_n=n^2$, on a $u_n\to 0$ et $v_n\to+\infty$. Le produit vaut
$$u_nv_n=\frac{1}{n}\times n^2=n.$$
Comme $n\to+\infty$, on obtient $u_nv_n\to+\infty$. Le couple A illustre bien la forme $0\times\infty$ avec une limite infinie.

**Étape 2 — Écarter les autres couples.**
Pour B, $u_nv_n=1\to 1$. Pour C, $u_nv_n=\frac{1}{n}\to 0$. Pour D, $u_nv_n=\frac{2}{n}\times n=2\to 2$, donc la limite n'est pas $+\infty$ ; de plus, appliquer la règle du produit des limites à une forme $0\times\infty$ est incorrect.

**Étape 3 — Conclure.**
Seul le couple A donne un produit qui tend vers $+\infty$.

> **Conclusion.** La bonne réponse est la proposition A : « $u_n=\frac{1}{n}$ et $v_n=n^2$ ».`,
    r`**Étape 1 — Reconnaître la forme indéterminée.**
On a $u_n\to 0$ et $v_n\to+\infty$. Le produit $u_nv_n$ se présente sous la forme $0\times\infty$, qui est indéterminée : le fait que $u_n$ soit positif ne suffit pas à fixer la limite.

**Étape 2 — Donner un contre-exemple.**
Prenons $u_n=\frac{1}{n^2}$ et $v_n=n$. Alors $u_n\to 0$ avec $u_n>0$ pour tout $n$, et $v_n\to+\infty$. Pourtant
$$u_nv_n=\frac{1}{n^2}\times n=\frac{1}{n}\to 0.$$
La limite n'est donc pas $+\infty$.

**Étape 3 — Conclure.**
Le produit $u_nv_n$ ne tend pas forcément vers $+\infty$ : sa limite dépend de la vitesse à laquelle $u_n$ tend vers $0$ et de celle à laquelle $v_n$ tend vers $+\infty$. La réponse est non.

> **Conclusion.** La réponse est « non ».`,
    r`**Étape 1 — Justifier les propositions A et B.**
La forme $\frac{0}{0}$ ne permet pas d'appliquer la règle du quotient : c'est une forme indéterminée, donc la proposition A est vraie. La forme $\frac{+\infty}{+\infty}$ peut conduire à une limite finie : par exemple $u_n=\frac{n+1}{n}=1+\frac{1}{n}\to 1$. La proposition B est vraie.

**Étape 2 — Justifier la proposition C.**
La forme $0\times\infty$ peut conduire à une limite nulle : avec $u_n=\frac{1}{n^2}\to 0$ et $v_n=n\to+\infty$, on a $u_nv_n=\frac{1}{n}\to 0$. La proposition C est vraie.

**Étape 3 — Réfuter la proposition D.**
La forme $+\infty-\infty$ ne conduit pas toujours à $0$ : avec $u_n=n^2\to+\infty$ et $v_n=n\to+\infty$, on a $u_n-v_n=n^2-n=n(n-1)\to+\infty$ et non $0$. La proposition D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « La forme $\frac{0}{0}$ est indéterminée. », la proposition B : « La forme $\frac{+\infty}{+\infty}$ peut conduire à une limite finie. » et la proposition C : « La forme $0\times\infty$ peut conduire à une limite nulle. ».`,
    r`**Étape 1 — Diviser par le terme dominant.**
Pour $n\ge2$, le dénominateur $2n^2-3$ est non nul. On divise le numérateur et le dénominateur par $n^2$ :
$$u_n=\frac{7n^2+1}{2n^2-3}=\frac{7+\frac{1}{n^2}}{2-\frac{3}{n^2}}.$$

**Étape 2 — Calculer la limite du quotient.**
Comme $\frac{1}{n^2}\to 0$ et $\frac{3}{n^2}\to 0$, le numérateur tend vers $7$ et le dénominateur vers $2$.

**Étape 3 — Conclure.**
Le dénominateur tend vers $2\ne0$, donc par quotient des limites,
$$u_n\to\frac{7}{2}=3{,}5.$$

> **Conclusion.** La limite de la suite vaut $\boxed{3{,}5}$.`,
  ],
  "tle-suites-limites-p4-s4": [
    r`**Étape 1 — Mettre en évidence le terme dominant.**
Pour $n\ge1$, on factorise le numérateur et le dénominateur par $n^2$ :
$$u_n=\frac{2n^2+1}{n^2+3}=\frac{2+\frac{1}{n^2}}{1+\frac{3}{n^2}}.$$

**Étape 2 — Calculer la limite.**
Comme $\frac{1}{n^2}\to 0$ et $\frac{3}{n^2}\to 0$, le numérateur tend vers $2$ et le dénominateur vers $1$. Par quotient des limites,
$$u_n\to\frac{2}{1}=2.$$

**Étape 3 — Choisir la proposition.**
La limite est $2$, donc la proposition B est correcte. Les propositions A et C sont fausses. La proposition D est fausse : la forme $\frac{\infty}{\infty}$ est indéterminée, mais la factorisation par $n^2$ permet de la lever et de trouver une limite finie.

> **Conclusion.** La bonne réponse est la proposition B : « $2$ ».`,
    r`**Étape 1 — Factoriser par $n$.**
Pour $n\ge1$, on divise le numérateur et le dénominateur par $n$ :
$$u_n=\frac{3n+1}{n+2}=\frac{3+\frac{1}{n}}{1+\frac{2}{n}}.$$

**Étape 2 — Calculer la limite du quotient.**
Comme $\frac{1}{n}\to 0$ et $\frac{2}{n}\to 0$, le numérateur tend vers $3$ et le dénominateur vers $1$.

**Étape 3 — Conclure.**
Le dénominateur tend vers $1\ne0$, donc par quotient des limites,
$$u_n\to\frac{3}{1}=3.$$

> **Conclusion.** La limite de la suite vaut $\boxed{3}$.`,
    r`**Étape 1 — Reconnaître la forme indéterminée.**
On a $\sqrt{n+1}\to+\infty$ et $\sqrt{n}\to+\infty$. La différence $\sqrt{n+1}-\sqrt{n}$ se présente sous la forme $+\infty-\infty$, qui est indéterminée.

**Étape 2 — Multiplier par l'expression conjuguée.**
Pour $n\ge1$, on multiplie et on divise par $\sqrt{n+1}+\sqrt{n}$, qui est non nul :
$$\sqrt{n+1}-\sqrt{n}=\frac{(\sqrt{n+1}-\sqrt{n})(\sqrt{n+1}+\sqrt{n})}{\sqrt{n+1}+\sqrt{n}}=\frac{1}{\sqrt{n+1}+\sqrt{n}}.$$

**Étape 3 — Calculer la limite.**
Le dénominateur $\sqrt{n+1}+\sqrt{n}$ tend vers $+\infty$, donc son inverse tend vers $0$. Ainsi $\sqrt{n+1}-\sqrt{n}\to 0$. La réponse est oui.

> **Conclusion.** La réponse est « oui ».`,
    r`**Étape 1 — Justifier les propositions A et B.**
Pour une fraction rationnelle en $n$, on factorise numérateur et dénominateur par le terme de plus haut degré, ce qui permet de comparer les termes dominants : la proposition A est vraie. Pour une différence de racines carrées, l'expression conjuguée transforme la différence en un quotient dont le dénominateur tend vers $+\infty$ : la proposition B est vraie.

**Étape 2 — Justifier la proposition C.**
Pour un quotient de puissances, on factorise par la puissance de plus grande base. Par exemple, dans $\frac{2^n-3^n}{2^n+3^n}$, on factorise par $3^n$ et on obtient $\frac{\left(\frac{2}{3}\right)^n-1}{\left(\frac{2}{3}\right)^n+1}\to -1$. La proposition C est vraie.

**Étape 3 — Réfuter la proposition D.**
Remplacer $n$ par $+\infty$ dans une expression comme $\frac{2n^2+1}{n^2+3}$ conduit à la forme indéterminée $\frac{\infty}{\infty}$ et ne permet pas de conclure. Il faut d'abord transformer l'expression. La proposition D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Pour une fraction rationnelle en $n$, on factorise le numérateur et le dénominateur par leur terme de plus haut degré. », la proposition B : « Pour une différence de racines carrées, on peut utiliser l'expression conjuguée. » et la proposition C : « Pour un quotient de puissances, on factorise par la puissance de plus grande base. ».`,
    r`**Étape 1 — Remplacer $S_n$ par son expression.**
On sait que $S_n=1+2+\cdots+n=\frac{n(n+1)}{2}$. Pour $n\ge1$,
$$u_n=\frac{S_n}{n^2}=\frac{\frac{n(n+1)}{2}}{n^2}=\frac{n(n+1)}{2n^2}.$$

**Étape 2 — Simplifier la fraction.**
En simplifiant par $n$, on obtient
$$u_n=\frac{n+1}{2n}=\frac{1}{2}+\frac{1}{2n}.$$

**Étape 3 — Calculer la limite.**
Comme $\frac{1}{2n}\to 0$, on a
$$u_n\to\frac{1}{2}=0{,}5.$$

> **Conclusion.** La limite de la suite vaut $\boxed{0{,}5}$.`,
    r`**Étape 1 — Factoriser par $n^2$.**
Pour $n\ge1$, on factorise le numérateur et le dénominateur par $n^2$ :
$$u_n=\frac{3n^2-n+2}{n^2+5}=\frac{3-\frac{1}{n}+\frac{2}{n^2}}{1+\frac{5}{n^2}}.$$

**Étape 2 — Calculer la limite.**
Comme $\frac{1}{n}\to 0$, $\frac{2}{n^2}\to 0$ et $\frac{5}{n^2}\to 0$, le numérateur tend vers $3$ et le dénominateur vers $1$.

**Étape 3 — Choisir la proposition.**
Par quotient des limites, $u_n\to\frac{3}{1}=3$. La proposition C est correcte. Les propositions A et B sont fausses. La proposition D est fausse, car la forme $\frac{\infty}{\infty}$ est indéterminée mais peut être levée par la factorisation.

> **Conclusion.** La bonne réponse est la proposition C : « $3$ ».`,
    r`**Étape 1 — Reconnaître la forme indéterminée.**
On a $\sqrt{n+1}\to+\infty$ et $\sqrt{n}\to+\infty$. La différence se présente sous la forme $+\infty-\infty$, qui est indéterminée.

**Étape 2 — Multiplier par l'expression conjuguée.**
Pour $n\ge1$,
$$\sqrt{n+1}-\sqrt{n}=\frac{(\sqrt{n+1}-\sqrt{n})(\sqrt{n+1}+\sqrt{n})}{\sqrt{n+1}+\sqrt{n}}=\frac{n+1-n}{\sqrt{n+1}+\sqrt{n}}=\frac{1}{\sqrt{n+1}+\sqrt{n}}.$$

**Étape 3 — Calculer la limite.**
Le dénominateur $\sqrt{n+1}+\sqrt{n}$ tend vers $+\infty$, donc son inverse tend vers $0$ :
$$\sqrt{n+1}-\sqrt{n}\to 0.$$

> **Conclusion.** La limite de la suite vaut $\boxed{0}$.`,
    r`**Étape 1 — Justifier la factorisation.**
Pour $n\ge1$, on a $3^n\ne0$. On peut donc factoriser le numérateur et le dénominateur par $3^n$ sans changer la valeur du quotient. La réponse à la question posée est oui.

**Étape 2 — Effectuer la transformation.**
On obtient
$$\frac{2^n-3^n}{2^n+3^n}=\frac{3^n\left(\left(\frac{2}{3}\right)^n-1\right)}{3^n\left(\left(\frac{2}{3}\right)^n+1\right)}=\frac{\left(\frac{2}{3}\right)^n-1}{\left(\frac{2}{3}\right)^n+1}.$$

**Étape 3 — Vérifier que l'indétermination est levée.**
Comme $0<\frac{2}{3}<1$, on a $\left(\frac{2}{3}\right)^n\to 0$. Le quotient tend donc vers $\frac{0-1}{0+1}=-1$, ce qui confirme l'intérêt de la factorisation par $3^n$.

> **Conclusion.** La réponse est « oui ».`,
    r`**Étape 1 — Vérifier les deux premières limites.**
Pour la première, on factorise par $n^2$ :
$$\frac{2n^2+1}{n^2+3}=\frac{2+\frac{1}{n^2}}{1+\frac{3}{n^2}}\to\frac{2}{1}=2.$$
La proposition A est vraie. Pour la deuxième, on utilise l'expression conjuguée :
$$\sqrt{n+1}-\sqrt{n}=\frac{1}{\sqrt{n+1}+\sqrt{n}}\to 0.$$
La proposition B est vraie.

**Étape 2 — Vérifier la troisième limite.**
On factorise par $3^n$ :
$$\frac{2^n-3^n}{2^n+3^n}=\frac{\left(\frac{2}{3}\right)^n-1}{\left(\frac{2}{3}\right)^n+1}\to\frac{0-1}{0+1}=-1.$$
La proposition C est vraie.

**Étape 3 — Réfuter la quatrième proposition.**
En multipliant par l'expression conjuguée,
$$n-\sqrt{n^2+n}=\frac{n^2-(n^2+n)}{n+\sqrt{n^2+n}}=\frac{-n}{n+\sqrt{n^2+n}}=\frac{-1}{1+\sqrt{1+\frac{1}{n}}}\to-\frac{1}{2}.$$
La limite vaut $-\frac{1}{2}$ et non $0$ : la proposition D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $\lim \frac{2n^2+1}{n^2+3}=2$ », la proposition B : « $\lim (\sqrt{n+1}-\sqrt{n})=0$ » et la proposition C : « $\lim \frac{2^n-3^n}{2^n+3^n}=-1$ ».`,
    r`**Étape 1 — Factoriser par $3^n$.**
Pour $n\ge1$, on factorise le numérateur et le dénominateur par $3^n$ :
$$u_n=\frac{3^n+2^n}{3^n-2^n}=\frac{3^n\left(1+\left(\frac{2}{3}\right)^n\right)}{3^n\left(1-\left(\frac{2}{3}\right)^n\right)}=\frac{1+\left(\frac{2}{3}\right)^n}{1-\left(\frac{2}{3}\right)^n}.$$

**Étape 2 — Calculer la limite.**
Comme $0<\frac{2}{3}<1$, on a $\left(\frac{2}{3}\right)^n\to 0$. Le numérateur tend vers $1$ et le dénominateur vers $1$.

**Étape 3 — Conclure.**
Par quotient des limites,
$$u_n\to\frac{1+0}{1-0}=1.$$

> **Conclusion.** La limite de la suite vaut $\boxed{1}$.`,
    r`**Étape 1 — Reconnaître la forme indéterminée.**
On a $n\to+\infty$ et $\sqrt{n^2+n}\to+\infty$. La différence $n-\sqrt{n^2+n}$ se présente sous la forme $+\infty-\infty$.

**Étape 2 — Multiplier par l'expression conjuguée.**
Pour $n\ge1$, on multiplie et on divise par $n+\sqrt{n^2+n}$ :
$$n-\sqrt{n^2+n}=\frac{n^2-(n^2+n)}{n+\sqrt{n^2+n}}=\frac{-n}{n+\sqrt{n^2+n}}.$$

**Étape 3 — Calculer la limite.**
En divisant le numérateur et le dénominateur par $n$,
$$u_n=\frac{-1}{1+\sqrt{1+\frac{1}{n}}}.$$
Comme $\frac{1}{n}\to 0$, le dénominateur tend vers $1+\sqrt{1}=2$, donc
$$u_n\to-\frac{1}{2}=-0{,}5.$$

> **Conclusion.** La limite de la suite vaut $\boxed{-0{,}5}$.`,
    r`**Étape 1 — Factoriser par $5^n$.**
Pour $n\ge1$, on factorise le numérateur et le dénominateur par $5^n$ :
$$u_n=\frac{3\cdot 2^n+5^n}{5^n+1}=\frac{5^n\left(3\left(\frac{2}{5}\right)^n+1\right)}{5^n\left(1+\frac{1}{5^n}\right)}=\frac{3\left(\frac{2}{5}\right)^n+1}{1+\frac{1}{5^n}}.$$

**Étape 2 — Calculer la limite.**
Comme $0<\frac{2}{5}<1$ et $0<\frac{1}{5}<1$, on a $\left(\frac{2}{5}\right)^n\to 0$ et $\frac{1}{5^n}\to 0$. Le numérateur tend vers $1$ et le dénominateur vers $1$.

**Étape 3 — Choisir la proposition.**
Par quotient des limites, $u_n\to\frac{1}{1}=1$. La proposition B est correcte. Les propositions A et C sont fausses. La proposition D est fausse : la forme $\frac{\infty}{\infty}$ est indéterminée, mais la factorisation par $5^n$ permet de conclure.

> **Conclusion.** La bonne réponse est la proposition B : « $1$ ».`,
    r`**Étape 1 — Reconnaître la forme indéterminée.**
On a $n\to+\infty$ et $\sqrt{n^2+n}\to+\infty$. La différence $n-\sqrt{n^2+n}$ est donc de la forme $+\infty-\infty$, indéterminée.

**Étape 2 — Multiplier par l'expression conjuguée.**
Pour $n\ge1$,
$$n-\sqrt{n^2+n}=\frac{(n-\sqrt{n^2+n})(n+\sqrt{n^2+n})}{n+\sqrt{n^2+n}}=\frac{n^2-(n^2+n)}{n+\sqrt{n^2+n}}=\frac{-n}{n+\sqrt{n^2+n}}.$$

**Étape 3 — Calculer la limite.**
En divisant par $n$,
$$n-\sqrt{n^2+n}=\frac{-1}{1+\sqrt{1+\frac{1}{n}}}\to\frac{-1}{1+\sqrt{1}}=-\frac{1}{2}.$$
La limite est bien $-\frac{1}{2}$. La réponse est oui.

> **Conclusion.** La réponse est « oui ».`,
    r`**Étape 1 — Justifier la proposition A.**
Dans $\frac{2n^2-3n+1}{n^2+4}$, on factorise le numérateur et le dénominateur par $n^2$ :
$$\frac{2n^2-3n+1}{n^2+4}=\frac{2-\frac{3}{n}+\frac{1}{n^2}}{1+\frac{4}{n^2}}\to 2.$$
La proposition A est vraie.

**Étape 2 — Justifier les propositions B et C.**
Pour $\sqrt{n+1}-\sqrt{n}$, l'expression conjuguée donne $\frac{1}{\sqrt{n+1}+\sqrt{n}}$, dont la limite est $0$ : la proposition B est vraie. Pour $\frac{2^n-3^n}{2^n+3^n}$, la factorisation par $3^n$ donne $\frac{\left(\frac{2}{3}\right)^n-1}{\left(\frac{2}{3}\right)^n+1}\to -1$ : la proposition C est vraie.

**Étape 3 — Réfuter la proposition D.**
La proposition D est fausse. On ne peut écrire $\lim (u_n+v_n)=\lim u_n+\lim v_n$ que si les deux limites existent (ou dans certains cas avec des infinis de même signe). Si l'une des limites n'existe pas, l'écriture elle-même n'a pas de sens et il faut étudier la somme autrement.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Pour lever l'indétermination de $\frac{2n^2-3n+1}{n^2+4}$, on factorise le numérateur et le dénominateur par $n^2$. », la proposition B : « Pour lever l'indétermination de $\sqrt{n+1}-\sqrt{n}$, on multiplie et on divise par l'expression conjuguée $\sqrt{n+1}+\sqrt{n}$. » et la proposition C : « Pour lever l'indétermination de $\frac{2^n-3^n}{2^n+3^n}$, on factorise le numérateur et le dénominateur par $3^n$. ».`,
    r`**Étape 1 — Exprimer la somme des premiers entiers.**
On sait que $1+2+\cdots+(2n)=\frac{(2n)(2n+1)}{2}$. Donc, pour $n\ge1$,
$$u_n=\frac{1+2+\cdots+2n}{n^2}=\frac{n(2n+1)}{n^2}.$$

**Étape 2 — Simplifier l'expression.**
En simplifiant par $n$,
$$u_n=\frac{2n+1}{n}=2+\frac{1}{n}.$$

**Étape 3 — Calculer la limite.**
Comme $\frac{1}{n}\to 0$, on obtient
$$u_n\to 2+0=2.$$

> **Conclusion.** La limite de la suite vaut $\boxed{2}$.`,
    r`**Étape 1 — Factoriser par $3^n$.**
Pour $n\ge1$, on factorise l'expression par $3^n$ :
$$2^n-3^n=3^n\times\frac{2^n}{3^n}-3^n=3^n\left(\left(\frac{2}{3}\right)^n-1\right).$$

**Étape 2 — Calculer la limite du facteur.**
Comme $0<\frac{2}{3}<1$, on a $\left(\frac{2}{3}\right)^n\to 0$. Donc
$$\left(\frac{2}{3}\right)^n-1\to -1.$$

**Étape 3 — Conclure.**
On a $3^n\to+\infty$ et $\left(\frac{2}{3}\right)^n-1\to -1<0$. Par la règle du produit, le produit tend vers $-\infty$ :
$$2^n-3^n\to-\infty.$$
La proposition A est correcte. La proposition D est fausse : la forme $+\infty-\infty$ est indéterminée, mais la factorisation par $3^n$ permet ici de lever l'indétermination.

> **Conclusion.** La bonne réponse est la proposition A : « $-\infty$ ».`,
    r`**Étape 1 — Mettre au même dénominateur.**
Pour $n\ge1$, on écrit
$$u_n=\frac{n^2+1}{n+3}-n=\frac{n^2+1-n(n+3)}{n+3}=\frac{n^2+1-n^2-3n}{n+3}=\frac{1-3n}{n+3}.$$

**Étape 2 — Lever l'indétermination.**
En factorisant par $n$ au numérateur et au dénominateur,
$$u_n=\frac{n\left(\frac{1}{n}-3\right)}{n\left(1+\frac{3}{n}\right)}=\frac{\frac{1}{n}-3}{1+\frac{3}{n}}.$$

**Étape 3 — Calculer la limite et conclure.**
Comme $\frac{1}{n}\to 0$ et $\frac{3}{n}\to 0$, le numérateur tend vers $-3$ et le dénominateur vers $1$. Ainsi $u_n\to -3$. La proposition D est correcte. La proposition A est fausse : la forme $+\infty-\infty$ est indéterminée, mais la mise au même dénominateur permet de la lever. Les propositions B et C sont fausses.

> **Conclusion.** La bonne réponse est la proposition D : « $-3$ ».`,
    r`**Étape 1 — Rappeler la condition d'utilisation.**
La règle $\lim (u_n+v_n)=\lim u_n+\lim v_n$ s'applique lorsque les limites de $(u_n)$ et de $(v_n)$ existent (limites finies ou cas autorisés avec l'infini). Si la limite de $(u_n)$ n'existe pas, l'expression $\lim u_n$ n'a pas de sens.

**Étape 2 — Donner un contre-exemple.**
Prenons $u_n=(-1)^n$ et $v_n=0$. La suite $(u_n)$ n'a pas de limite. Pourtant $u_n+v_n=(-1)^n$ n'a pas de limite non plus. On ne peut donc pas écrire l'égalité proposée.

**Étape 3 — Conclure.**
Lorsque la limite de $(u_n)$ n'existe pas, il faut étudier directement la suite $(u_n+v_n)$, par exemple en l'encadrant ou en la simplifiant. La réponse est non.

> **Conclusion.** La réponse est « non ».`,
    r`**Étape 1 — Vérifier les propositions A et B.**
Pour $n-\sqrt{n^2+n}$, l'expression conjuguée donne
$$n-\sqrt{n^2+n}=\frac{-n}{n+\sqrt{n^2+n}}=\frac{-1}{1+\sqrt{1+\frac{1}{n}}}\to-\frac{1}{2}.$$
La proposition A est vraie. Pour $\frac{2^n-3^n}{2^n+3^n}$, la factorisation par $3^n$ donne
$$\frac{\left(\frac{2}{3}\right)^n-1}{\left(\frac{2}{3}\right)^n+1}\to\frac{0-1}{0+1}=-1.$$
La proposition B est vraie.

**Étape 2 — Réfuter la proposition C.**
La forme $0\times\infty$ est indéterminée : on ne peut pas remplacer $u_nv_n$ par le produit des limites, car le produit $0\times\infty$ n'est pas défini et la limite dépend des suites. Par exemple, avec $u_n=\frac{1}{n}$ et $v_n=n$, le produit vaut $1$ et non $0$. La proposition C est fausse.

**Étape 3 — Vérifier la proposition D.**
Pour $\frac{2n^2+1}{n^2+3}$, on factorise par $n^2$ :
$$\frac{2+\frac{1}{n^2}}{1+\frac{3}{n^2}}\to\frac{2}{1}=2.$$
La proposition D est vraie.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Pour lever l'indétermination de $n-\sqrt{n^2+n}$, on peut multiplier et diviser par $n+\sqrt{n^2+n}$, ce qui conduit à la limite $-\frac{1}{2}$. », la proposition B : « Pour lever l'indétermination de $\frac{2^n-3^n}{2^n+3^n}$, on factorise par $3^n$ et on obtient la limite $-1$. » et la proposition D : « Pour lever l'indétermination de $\frac{2n^2+1}{n^2+3}$, on factorise par $n^2$ au numérateur et au dénominateur, ce qui donne la limite $2$. ».`,
    r`**Étape 1 — Factoriser par $3^n$.**
Pour $n\ge1$, on factorise le numérateur et le dénominateur par $3^n$. Comme $2^{n+1}=2\cdot 2^n$ et $3^{n+1}=3\cdot 3^n$,
$$u_n=\frac{2\cdot 2^n+3\cdot 3^n}{3^n-2^n}=\frac{3^n\left(2\left(\frac{2}{3}\right)^n+3\right)}{3^n\left(1-\left(\frac{2}{3}\right)^n\right)}=\frac{2\left(\frac{2}{3}\right)^n+3}{1-\left(\frac{2}{3}\right)^n}.$$

**Étape 2 — Calculer la limite.**
Comme $0<\frac{2}{3}<1$, on a $\left(\frac{2}{3}\right)^n\to 0$. Le numérateur tend vers $2\times 0+3=3$ et le dénominateur vers $1-0=1$.

**Étape 3 — Conclure.**
Par quotient des limites, le dénominateur tendant vers $1\ne0$,
$$u_n\to\frac{3}{1}=3.$$

> **Conclusion.** La limite de la suite vaut $\boxed{3}$.`,
  ],
  "tle-suites-limites-p5-s0": [
    r`**Étape 1 — Écrire la formule explicite.**
Pour une suite géométrique, $u_n=u_0q^n$. Ici $u_0=3$ et $q=2$, donc $u_n=3\times 2^n$.

**Étape 2 — Remplacer $n$ par $4$.**
On obtient $u_4=3\times 2^4=3\times 16$.

**Étape 3 — Calculer.**
Ainsi $u_4=48$. La valeur cherchée est $48$. On peut vérifier en calculant successivement $u_1=6$, $u_2=12$, $u_3=24$ et $u_4=48$.

> **Conclusion.** La valeur cherchée est $\boxed{48}$.`,
    r`**Étape 1 — Rappeler la définition.**
Une suite $(u_n)$ est géométrique de raison $q$ lorsque chaque terme s'obtient en multipliant le précédent par $q$ : $u_{n+1}=qu_n$ pour tout $n$.

**Étape 2 — Identifier la proposition.**
La proposition C reproduit cette relation. A correspond à une suite arithmétique de raison $q$, B donne une suite constante et D impose un premier terme égal à $1$.

**Étape 3 — Vérifier sur un exemple.**
Pour $u_n=3\times 2^n$, on a $u_{n+1}=3\times 2^{n+1}=2\times 3\times 2^n=2u_n$. C'est bien la relation $u_{n+1}=qu_n$ avec $q=2$, donc C est correcte.

> **Conclusion.** La bonne réponse est la proposition C : « $u_{n+1}=qu_n$ ».`,
    r`**Étape 1 — Vérifier l'initialisation.**
Pour $n=0$, la formule $u_0q^0$ vaut $u_0\times 1=u_0$, ce qui est vrai.

**Étape 2 — Vérifier l'hérédité.**
Si $u_n=u_0q^n$, alors $u_{n+1}=qu_n=q\times u_0q^n=u_0q^{n+1}$. L'hérédité est vraie.

**Étape 3 — Conclure.**
Par le principe de récurrence, $u_n=u_0q^n$ pour tout $n\in\mathbb{N}$. La réponse est positive. Cette formule permet de calculer directement n'importe quel terme sans passer par les précédents.

> **Conclusion.** La réponse est « oui » : $u_n=u_0q^n$ pour tout $n\in\mathbb{N}$.`,
    r`**Étape 1 — Écrire la formule explicite.**
On a $u_n=u_0q^n=2\left(\frac12\right)^n$.

**Étape 2 — Remplacer $n$ par $3$.**
On obtient $u_3=2\times\left(\frac12\right)^3=2\times\frac18$.

**Étape 3 — Calculer.**
Ainsi $u_3=\frac14=0{,}25$. La valeur cherchée est $0{,}25$. On vérifie que $u_1=1$, $u_2=0{,}5$ et $u_3=0{,}25$. La raison inférieure à $1$ fait décroître les termes.

> **Conclusion.** La valeur cherchée est $\boxed{0{,}25}$.`,
    r`**Étape 1 — Rappeler la formule du cours.**
Pour une suite géométrique de raison $q$ et de premier terme $u_0$, le terme de rang $n$ est $u_n=u_0q^n$.

**Étape 2 — Identifier la proposition.**
La proposition A correspond à cette formule. B est la formule d'une suite arithmétique, C décale l'exposant et D inverse les rôles de $q$ et de $u_0$.

**Étape 3 — Vérifier sur un exemple.**
Pour $u_0=3$ et $q=2$, la formule donne $u_4=3\times 2^4=48$. Le calcul terme à terme donne $u_1=6$, $u_2=12$, $u_3=24$, $u_4=48$, ce qui confirme A.

> **Conclusion.** La bonne réponse est la proposition A : « $u_n=u_0q^n$ ».`,
    r`**Étape 1 — Utiliser la formule explicite.**
On a $u_3=u_0q^3$. Ici $q=2$ et $u_3=24$, donc $u_0\times 2^3=24$.

**Étape 2 — Isoler $u_0$.**
On obtient $u_0=\frac{24}{2^3}=\frac{24}{8}$.

**Étape 3 — Calculer et vérifier.**
Ainsi $u_0=3$. La valeur cherchée est $3$. On vérifie que $u_1=6$, $u_2=12$ et $u_3=24$. On peut aussi calculer directement $u_0=u_3/q^3$. Ici $q=2$ et $q^3=8$, donc $u_0=24/8=3$.

> **Conclusion.** La valeur cherchée est $\boxed{3}$.`,
    r`**Étape 1 — Calculer $u_{n+1}$.**
On a $u_{n+1}=5\times 3^{n+1}=5\times 3^n\times 3$.

**Étape 2 — Exprimer le rapport.**
Ainsi $u_{n+1}=3\times(5\times 3^n)=3u_n$. Le rapport $u_{n+1}/u_n$ vaut donc $3$ pour tout $n$, indépendamment de $n$.

**Étape 3 — Éliminer les distracteurs.**
La raison est $3$, ce qui correspond à D. A est le premier terme, B n'est pas une constante et C est le produit du premier terme par la raison. Seule D convient.

> **Conclusion.** La bonne réponse est la proposition D : « $3$ ».`,
    r`**Étape 1 — Calculer le rapport de deux termes consécutifs.**
On a $u_{n+1}=2^{n+1}=2\times 2^n$ et $u_n=2^n$, donc $\frac{u_{n+1}}{u_n}=2$ pour tout $n$.

**Étape 2 — Identifier la raison.**
Le rapport est constant et égal à $2$ : la suite est donc géométrique de raison $2$ et de premier terme $u_0=1$.

**Étape 3 — Conclure.**
La réponse est positive : la suite $(2^n)$ est géométrique. On vérifie que $u_n=u_0q^n=1\times 2^n$, ce qui correspond bien à la formule explicite.

> **Conclusion.** La réponse est « oui » : la suite définie par $u_n=2^n$ est géométrique.`,
    r`**Étape 1 — Vérifier A et B.**
A est la définition d'une suite géométrique : $u_{n+1}=qu_n$ pour tout $n$ : vraie. B est la formule explicite obtenue par récurrence : $u_n=u_0q^n$ : vraie.

**Étape 2 — Réfuter C et vérifier D.**
C est fausse : $u_0+nq$ est la formule d'une suite arithmétique. D est vraie : si $u_0=0$, alors $u_n=0\times q^n=0$ pour tout $n$.

**Étape 3 — Conclure.**
Les affirmations A, B et D sont vraies, C est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $u_{n+1}=qu_n$ pour tout $n$ », la proposition B : « $u_n=u_0q^n$ pour tout $n$ » et la proposition D : « si $u_0=0$, la suite est nulle ».`,
    r`**Étape 1 — Écrire le terme suivant.**
On a $u_{n+1}=4\left(\frac12\right)^{n+1}=4\times\frac12\times\left(\frac12\right)^n$.

**Étape 2 — Exprimer le rapport.**
Ainsi $u_{n+1}=\frac12\times 4\left(\frac12\right)^n=\frac12 u_n$. Le rapport constant est $\frac12$.

**Étape 3 — Éliminer les distracteurs.**
La raison est $\frac12$, ce qui correspond à B. A est le premier terme $u_0=4$, C est l'inverse de la raison et D est une valeur négative sans rapport avec le calcul.

> **Conclusion.** La bonne réponse est la proposition B : « $\frac12$ ».`,
    r`**Étape 1 — Identifier la suite.**
La relation $u_{n+1}=3u_n$ avec $u_0=1$ définit une suite géométrique de raison $3$. Ainsi $u_n=1\times 3^n=3^n$.

**Étape 2 — Remplacer $n$ par $4$.**
On obtient $u_4=3^4=81$.

**Étape 3 — Vérifier par les premiers termes.**
On a $u_1=3$, $u_2=9$, $u_3=27$ et $u_4=81$. La valeur cherchée est $81$. On peut aussi écrire $u_n=3^n$ avec $u_0=1$.

> **Conclusion.** La valeur cherchée est $\boxed{81}$.`,
    r`**Étape 1 — Étudier A et B.**
Pour A, $u_n=3n+1$ : la différence $u_{n+1}-u_n=3$ est constante, la suite est arithmétique. Pour B, $u_n=3^n+n$ : le quotient de deux termes consécutifs n'est pas constant.

**Étape 2 — Étudier C et D.**
Pour C, $u_{n+1}=2\times 3^{n+1}=3\times(2\times 3^n)=3u_n$ : la suite est géométrique de raison $3$. Pour D, $u_{n+1}/u_n=((n+1)/n)^3$ n'est pas constant.

**Étape 3 — Conclure.**
Seule la suite C est géométrique de raison $3$.

> **Conclusion.** La bonne réponse est la proposition C : « $u_n=2\times 3^n$ ».`,
    r`**Étape 1 — Appliquer la formule explicite.**
On a $u_2=u_0q^2$. Ici $u_0=-2$ et $q=-3$, donc $u_2=-2\times(-3)^2$.

**Étape 2 — Calculer.**
On obtient $u_2=-2\times 9=-18$.

**Étape 3 — Conclure.**
L'égalité $u_2=-18$ est donc vraie. La réponse est positive. On vérifie que $u_1=(-2)\times(-3)=6$ et que $u_2=6\times(-3)=-18$. Le carré de la raison est positif, donc $u_2$ a le même signe que $u_0$.

> **Conclusion.** La réponse est « oui » : avec $u_0=-2$ et $q=-3$, on a $u_2=-18$.`,
    r`**Étape 1 — Vérifier A, C et D.**
A : $u_n=u_0q^n=u_0q^mq^{n-m}=u_mq^{n-m}$ : vraie. C : $u_2=u_0q^2$ : vraie. D : $u_3=u_1q^2$ : vraie.

**Étape 2 — Réfuter B.**
B est fausse : $u_{n+1}-u_n=u_0q^n(q-1)$ n'est pas constant en général. C'est le quotient $u_{n+1}/u_n$ qui vaut constamment $q$, pas la différence.

**Étape 3 — Conclure.**
Les affirmations A, C et D sont vraies, B est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « pour tous $n,m$, $u_n=u_mq^{n-m}$ », la proposition C : « $u_2=u_0q^2$ » et la proposition D : « $u_3=u_1q^2$ ».`,
    r`**Étape 1 — Identifier la suite.**
La relation $u_{n+1}=5u_n$ avec $u_0=2$ définit une suite géométrique de raison $5$. Ainsi $u_n=2\times 5^n$.

**Étape 2 — Remplacer $n$ par $3$.**
On obtient $u_3=2\times 5^3=2\times 125$.

**Étape 3 — Vérifier.**
On a $u_1=10$, $u_2=50$ et $u_3=250$. La valeur cherchée est $250$. On peut aussi écrire $u_n=2\times 5^n$. On vérifie que $u_3=2\times 125=250$.

> **Conclusion.** La valeur cherchée est $\boxed{250}$.`,
    r`**Étape 1 — Écrire la formule explicite.**
On a $u_2=u_0q^2$. Ici $q=-2$, donc $q^2=4$ et $u_2=4u_0$.

**Étape 2 — Isoler $u_0$.**
La condition $u_2=-12$ donne $4u_0=-12$, donc $u_0=\frac{-12}{4}$.

**Étape 3 — Calculer et vérifier.**
Ainsi $u_0=-3$. La valeur cherchée est $-3$. On vérifie que $u_1=6$ et $u_2=6\times(-2)=-12$. La raison négative alterne les signes des termes.

> **Conclusion.** La valeur cherchée est $\boxed{-3}$.`,
    r`**Étape 1 — Exprimer $v_{n+1}$ en fonction de $v_n$.**
On a $v_{n+1}=u_{n+1}+1=2u_n+1+1=2u_n+2=2(u_n+1)$.

**Étape 2 — Reconnaître la suite.**
Ainsi $v_{n+1}=2v_n$ pour tout $n$. La suite $(v_n)$ est donc géométrique de raison $2$ et de premier terme $v_0=u_0+1=2$.

**Étape 3 — Éliminer les distracteurs.**
A est correcte. B est fausse car la différence $v_{n+1}-v_n=v_n$ n'est pas constante, C et D sont fausses car le rapport vaut $2\ne 1$. On vérifie que $v_n=2^{n+1}$.

> **Conclusion.** La bonne réponse est la proposition A : « géométrique de raison $2$ ».`,
    r`**Étape 1 — Calculer le rapport.**
On a $u_{n+1}=(-3)\times 2^{n+1}=2\times(-3)\times 2^n=2u_n$.

**Étape 2 — Conclure sur la nature.**
Le quotient $\frac{u_{n+1}}{u_n}=2$ est constant pour tout $n$. La suite est donc géométrique de raison $2$, de premier terme $u_0=-3$.

**Étape 3 — Vérifier.**
La formule explicite $u_n=u_0q^n=-3\times 2^n$ redonne bien l'expression donnée. La réponse est positive. Le signe négatif du premier terme ne change pas la nature géométrique.

> **Conclusion.** La réponse est « oui » : la suite définie par $u_n=(-3)\times 2^n$ est géométrique.`,
    r`**Étape 1 — Vérifier A et B.**
A est la définition : $u_{n+1}=qu_n$ : vraie. B est la formule explicite : $u_n=u_0q^n$ : vraie.

**Étape 2 — Vérifier C et réfuter D.**
C est vraie : comme $u_0\ne 0$ et $q$ peut être choisi non nul, $u_n\ne 0$ et $\frac{u_{n+1}}{u_n}=q$ pour tout $n$. D est fausse : si $q=-1$, la suite alterne entre $u_0$ et $-u_0$, elle n'est pas croissante.

**Étape 3 — Conclure.**
Les affirmations A, B et C sont vraies, D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $u_{n+1}=qu_n$ pour tout $n$ », la proposition B : « $u_n=u_0q^n$ pour tout $n$ » et la proposition C : « le quotient $u_{n+1}/u_n$ vaut $q$ pour tout $n$ ».`,
    r`**Étape 1 — Calculer $v_0$ et la raison.**
On a $v_0=u_0+1=4$. Puis $v_{n+1}=u_{n+1}+1=2u_n+1+1=2(u_n+1)=2v_n$. La suite $(v_n)$ est géométrique de raison $2$.

**Étape 2 — Écrire $v_n$.**
Ainsi $v_n=4\times 2^n$.

**Étape 3 — Calculer $v_4$.**
On obtient $v_4=4\times 2^4=4\times 16=64$. On vérifie que $u_4=63$ et $v_4=u_4+1=64$. La valeur cherchée est $64$. On peut aussi écrire $u_n=4\times 2^n-1$, ce qui donne $u_4=64-1=63$.

> **Conclusion.** La valeur cherchée est $\boxed{64}$.`,
  ],
  "tle-suites-limites-p5-s1": [
    r`**Étape 1 — Identifier la raison.**
La suite est géométrique de raison $q=\frac34$. On a $|q|=\frac34<1$.

**Étape 2 — Appliquer le théorème.**
D'après le cours, si $|q|<1$, alors $\lim_{n\to+\infty}q^n=0$.

**Étape 3 — Conclure.**
Ainsi $\lim_{n\to+\infty}\left(\frac34\right)^n=0$. La valeur cherchée est $0$. Les termes deviennent arbitrairement petits lorsque $n$ augmente.

> **Conclusion.** La valeur cherchée est $\boxed{0}$.`,
    r`**Étape 1 — Rappeler le théorème.**
Pour $q>1$, la suite géométrique $(q^n)$ tend vers $+\infty$. En effet, en écrivant $q=1+a$ avec $a>0$, l'inégalité de Bernoulli donne $q^n\ge 1+na$.

**Étape 2 — Identifier la proposition.**
La proposition D correspond au cas $q>1$. A et B sont les limites dans les cas $|q|<1$ et $q=1$, C est une valeur fixe qui ne dépend pas de $n$.

**Étape 3 — Vérifier sur un exemple.**
Pour $q=2$, la suite $(2^n)$ prend les valeurs $2,4,8,16,\ldots$ et tend vers $+\infty$. Elle ne converge ni vers $0$, ni vers $1$, ni vers $2$. Seule D convient.

> **Conclusion.** La bonne réponse est la proposition D : « $+\infty$ ».`,
    r`**Étape 1 — Rappeler le théorème.**
Le cours affirme que pour tout réel $q$ tel que $|q|<1$, la suite $(q^n)$ converge vers $0$.

**Étape 2 — Appliquer au cas proposé.**
L'hypothèse $|q|<1$ est exactement celle du théorème. On a donc $\lim_{n\to+\infty}q^n=0$.

**Étape 3 — Conclure.**
La réponse est positive. Par exemple, pour $q=\frac12$, les termes $\frac12,\frac14,\frac18,\ldots$ tendent vers $0$. Le résultat reste vrai si $q$ est négatif, comme $q=-\frac13$.

> **Conclusion.** La réponse est « oui » : si $|q|<1$, alors $\lim_{n\to+\infty}q^n=0$.`,
    r`**Étape 1 — Identifier la raison.**
La suite est géométrique de raison $q=-\frac12$. On a $|q|=\frac12<1$.

**Étape 2 — Appliquer le théorème.**
Comme $|q|<1$, le théorème donne $\lim_{n\to+\infty}q^n=0$, même si les termes changent alternativement de signe.

**Étape 3 — Conclure.**
Ainsi $\lim_{n\to+\infty}\left(-\frac12\right)^n=0$. La valeur cherchée est $0$. Les termes alternent autour de $0$ en valeur absolue décroissante.

> **Conclusion.** La valeur cherchée est $\boxed{0}$.`,
    r`**Étape 1 — Rappeler le cas $q=1$.**
Si $q=1$, alors $q^n=1^n=1$ pour tout entier $n$. La suite est constante égale à $1$.

**Étape 2 — Identifier la proposition.**
La limite d'une suite constante égale à $1$ est $1$, ce qui correspond à la proposition B. A est le cas $|q|<1$, C le cas $q>1$ et D ne correspond à aucune limite finie.

**Étape 3 — Vérifier.**
Pour $q=1$, la suite vaut $1,1,1,\ldots$ pour tout $n$. Elle converge donc vers $1$, et non vers $0$ ou $+\infty$. Seule B convient.

> **Conclusion.** La bonne réponse est la proposition B : « $1$ ».`,
    r`**Étape 1 — Identifier la raison.**
La suite est géométrique de raison $q=\frac78$. On a $|q|=\frac78<1$.

**Étape 2 — Appliquer le théorème.**
Comme $|q|<1$, on a $\lim_{n\to+\infty}q^n=0$.

**Étape 3 — Conclure.**
Ainsi $\lim_{n\to+\infty}\left(\frac78\right)^n=0$. La valeur cherchée est $0$. Les termes restent positifs mais tendent vers $0$. En effet, $\left(\frac78\right)^n=\frac{7^n}{8^n}$ et le dénominateur croît plus vite que le numérateur.

> **Conclusion.** La valeur cherchée est $\boxed{0}$.`,
    r`**Étape 1 — Identifier la raison.**
La suite est géométrique de raison $q=-2$. On a $|q|=2>1$, donc $q\le -1$.

**Étape 2 — Appliquer le théorème.**
Lorsque $q\le -1$, la suite $(q^n)$ diverge. Ici, les termes valent $1,-2,4,-8,16,\ldots$ : leur valeur absolue tend vers $+\infty$ et leur signe alterne.

**Étape 3 — Éliminer les distracteurs.**
La suite n'est pas bornée, donc elle ne peut converger vers $0$, $-2$ ou $1$. La proposition A est correcte.

> **Conclusion.** La bonne réponse est la proposition A : « diverge ».`,
    r`**Étape 1 — Étudier la suite.**
On a $(-1)^n=1$ si $n$ est pair et $(-1)^n=-1$ si $n$ est impair. La suite alterne donc entre $1$ et $-1$.

**Étape 2 — Montrer la divergence.**
Si la suite convergeait vers un réel $L$, ses termes seraient à distance inférieure à $\frac12$ de $L$ à partir d'un certain rang. Or deux termes consécutifs valent $1$ et $-1$, distants de $2$, ce qui est impossible.

**Étape 3 — Conclure.**
La suite $((-1)^n)$ ne converge pas. La réponse est négative. C'est le cas particulier $q=-1$ du théorème.

> **Conclusion.** La réponse est « non » : la suite $((-1)^n)$ ne converge pas.`,
    r`**Étape 1 — Vérifier A et B.**
A : $q=\frac12$ vérifie $|q|<1$, donc $q^n\to 0$ : vraie. B : $q=-\frac13$ vérifie $|q|<1$, donc $q^n\to 0$ : vraie.

**Étape 2 — Vérifier C et réfuter D.**
C : $q=0$ donne $q^n=0$ pour $n\ge 1$, donc $q^n\to 0$ : vraie. D : $q=-2$ vérifie $q\le -1$, la suite diverge et ne tend pas vers $0$ : fausse.

**Étape 3 — Conclure.**
Les valeurs A, B et C donnent une limite nulle, D non.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $q=\frac12$ », la proposition B : « $q=-\frac13$ » et la proposition C : « $q=0$ ».`,
    r`**Étape 1 — Identifier la raison.**
La suite est géométrique de raison $q=\frac54$. On a $q>1$.

**Étape 2 — Appliquer le théorème.**
Lorsque $q>1$, la suite $(q^n)$ tend vers $+\infty$. Donc $\left(\frac54\right)^n\to+\infty$.

**Étape 3 — Éliminer les distracteurs.**
A est le cas $|q|<1$, B est la raison et D est le cas $q=1$. La suite n'est pas bornée, elle ne converge pas. La proposition C est correcte.

> **Conclusion.** La bonne réponse est la proposition C : « tend vers $+\infty$ ».`,
    r`**Étape 1 — Étudier chaque terme.**
On a $2\left(\frac12\right)^n\to 0$ car $\left|\frac12\right|<1$. La suite constante égale à $3$ tend vers $3$.

**Étape 2 — Utiliser les opérations sur les limites.**
La somme d'une suite qui tend vers $0$ et d'une suite qui tend vers $3$ tend vers $0+3=3$.

**Étape 3 — Conclure.**
Ainsi $\lim_{n\to+\infty}u_n=3$. La valeur cherchée est $3$. On peut vérifier que $u_0=5$, $u_1=4$, $u_2=3{,}5$ et que les termes se rapprochent de $3$.

> **Conclusion.** La valeur cherchée est $\boxed{3}$.`,
    r`**Étape 1 — Étudier la suite $(q^n)$.**
La raison est $q=\frac23$, donc $|q|=\frac23<1$ et $\left(\frac23\right)^n\to 0$.

**Étape 2 — Multiplier par $3$.**
On a $u_n=3\left(\frac23\right)^n$, donc $u_n\to 3\times 0=0$.

**Étape 3 — Éliminer les distracteurs.**
A est le premier terme $u_0=3$, B est une valeur qui ne correspond pas à la limite et C est faux car la suite reste bornée par $3$. La proposition D est correcte.

> **Conclusion.** La bonne réponse est la proposition D : « $0$ ».`,
    r`**Étape 1 — Identifier la raison.**
La suite est géométrique de raison $q=-\frac32$. On a $|q|=\frac32>1$, donc $q<-1$.

**Étape 2 — Appliquer le théorème.**
Lorsque $q\le -1$, la suite $(q^n)$ diverge. Ici, la valeur absolue $|q|^n=\left(\frac32\right)^n$ tend vers $+\infty$ et les termes changent de signe.

**Étape 3 — Conclure.**
La suite ne converge pas. La réponse est négative. Elle n'est pas bornée, donc aucune limite finie n'est possible.

> **Conclusion.** La réponse est « non » : la suite $\left(\left(-\frac32\right)^n\right)$ ne converge pas.`,
    r`**Étape 1 — Vérifier A et B.**
A est le théorème pour $q>1$ : vraie. B est le théorème pour $|q|<1$ : vraie.

**Étape 2 — Réfuter C et vérifier D.**
C est fausse : pour $q=-1$, la suite vaut alternativement $1$ et $-1$, elle diverge et ne converge pas vers $1$. D est vraie : si $q\le -1$, alors $(q^n)$ diverge.

**Étape 3 — Conclure.**
Les affirmations A, B et D sont vraies, C est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « si $q>1$, alors $\lim_{n\to+\infty}q^n=+\infty$ », la proposition B : « si $|q|<1$, alors $\lim_{n\to+\infty}q^n=0$ » et la proposition D : « si $q\le -1$, alors $(q^n)$ diverge ».`,
    r`**Étape 1 — Identifier la raison.**
La suite est géométrique de raison $q=0{,}8$. On a $|q|=0{,}8<1$, donc $q^n\to 0$.

**Étape 2 — Multiplier par $5$.**
On a $u_n=5\times(0{,}8)^n$, donc $u_n\to 5\times 0=0$.

**Étape 3 — Conclure.**
Ainsi $\lim_{n\to+\infty}u_n=0$. La valeur cherchée est $0$. Le coefficient $5$ ne modifie pas la limite nulle. On vérifie que $u_0=5$, $u_1=4$ et $u_2=3{,}2$.

> **Conclusion.** La valeur cherchée est $\boxed{0}$.`,
    r`**Étape 1 — Simplifier l'expression.**
On a $u_n=\frac{3^n+1}{3^n}=1+\frac{1}{3^n}=1+\left(\frac13\right)^n$.

**Étape 2 — Calculer la limite.**
Comme $\left|\frac13\right|<1$, on a $\left(\frac13\right)^n\to 0$. Donc $u_n\to 1+0=1$.

**Étape 3 — Conclure.**
Ainsi $\lim_{n\to+\infty}u_n=1$. La valeur cherchée est $1$. On peut vérifier que $u_0=2$, $u_1=\frac43$ et $u_2=\frac{10}{9}$, qui se rapprochent de $1$.

> **Conclusion.** La valeur cherchée est $\boxed{1}$.`,
    r`**Étape 1 — Utiliser l'inégalité de Bernoulli.**
On a $q^n\ge 1+na$ avec $a=q-1>0$. Comme $a>0$, le membre de droite $1+na$ tend vers $+\infty$ lorsque $n$ tend vers $+\infty$.

**Étape 2 — Comparer.**
La suite $(q^n)$ est minorée par une suite qui tend vers $+\infty$. Elle est donc elle-même non majorée et tend vers $+\infty$.

**Étape 3 — Éliminer les distracteurs.**
A et D sont faux car la suite n'est pas bornée. C est faux pour la même raison. La proposition B est correcte.

> **Conclusion.** La bonne réponse est la proposition B : « $(q^n)$ tend vers $+\infty$ ».`,
    r`**Étape 1 — Étudier la suite.**
Pour $q=-1$, on a $q^n=1$ si $n$ est pair et $q^n=-1$ si $n$ est impair. La suite alterne entre $1$ et $-1$.

**Étape 2 — Montrer la divergence.**
Deux termes consécutifs sont distants de $2$. Une suite convergente serait, à partir d'un certain rang, contenue dans un intervalle de longueur arbitrairement petite, ce qui est impossible ici.

**Étape 3 — Conclure.**
La suite ne converge pas. La réponse est négative. C'est le cas $q\le -1$ du théorème de limite de $q^n$.

> **Conclusion.** La réponse est « non » : pour $q=-1$, la suite $(q^n)$ ne converge pas.`,
    r`**Étape 1 — Étudier A.**
Pour $u_n=(-1)^n$, la suite alterne entre $1$ et $-1$ et ne possède pas de limite : elle diverge.

**Étape 2 — Étudier B, C et D.**
B : $|0{,}9|<1$, donc $(0{,}9)^n\to 0$ : la suite converge. C : $q=-2\le -1$, donc $((-2)^n)$ diverge. D : $q=\frac32>1$, donc $\left(\frac32\right)^n\to+\infty$ : la suite diverge.

**Étape 3 — Conclure.**
Les suites A, C et D divergent, B converge vers $0$.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $u_n=(-1)^n$ », la proposition C : « $u_n=(-2)^n$ » et la proposition D : « $u_n=\left(\frac32\right)^n$ ».`,
    r`**Étape 1 — Mettre la raison en évidence.**
On a $u_n=\frac{2^n}{3^n+1}=\frac{(2/3)^n}{1+(1/3)^n}$ en divisant numérateur et dénominateur par $3^n$.

**Étape 2 — Calculer la limite.**
Comme $\left|\frac23\right|<1$ et $\left|\frac13\right|<1$, on a $\left(\frac23\right)^n\to 0$ et $\left(\frac13\right)^n\to 0$. Le quotient tend donc vers $\frac{0}{1}=0$.

**Étape 3 — Conclure.**
Ainsi $\lim_{n\to+\infty}u_n=0$. La valeur cherchée est $0$. Le dénominateur tend vers $1$, tandis que le numérateur tend vers $0$.

> **Conclusion.** La valeur cherchée est $\boxed{0}$.`,
  ],
  "tle-suites-limites-p5-s2": [
    r`**Étape 1 — Identifier les paramètres.**
On a $u_0=5$ et $q=\frac12$. La suite est géométrique et $|q|=\frac12<1$.

**Étape 2 — Appliquer le théorème.**
Comme $u_0\ne 0$ et $|q|<1$, la suite $(u_n)$ converge vers $0$.

**Étape 3 — Conclure.**
Ainsi $\lim_{n\to+\infty}u_n=0$. La valeur cherchée est $0$. Le facteur $5$ ne change pas la limite. Les termes $u_0=5$, $u_1=2{,}5$, $u_2=1{,}25$ diminuent vers $0$.

> **Conclusion.** La valeur cherchée est $\boxed{0}$.`,
    r`**Étape 1 — Identifier les paramètres.**
On a $u_0=-3<0$ et $q=2>1$. La suite s'écrit $u_n=-3\times 2^n$.

**Étape 2 — Appliquer le théorème.**
Lorsque $q>1$ et $u_0<0$, la suite $(u_n)$ tend vers $-\infty$. En effet, $2^n\to+\infty$ et la multiplication par $-3$ change le signe de la limite.

**Étape 3 — Éliminer les distracteurs.**
La suite n'est pas bornée et prend des valeurs négatives de plus en plus grandes en valeur absolue. La proposition A est correcte.

> **Conclusion.** La bonne réponse est la proposition A : « $-\infty$ ».`,
    r`**Étape 1 — Calculer les termes.**
Si $u_0=0$, alors $u_n=0\times q^n=0$ pour tout entier $n$. La suite est constamment nulle.

**Étape 2 — Calculer la limite.**
Une suite constante égale à $0$ converge vers $0$.

**Étape 3 — Conclure.**
La réponse est positive : si $u_0=0$, la suite $(u_n)$ converge vers $0$, et ce pour toute valeur de $q$. C'est le premier cas du théorème.

> **Conclusion.** La réponse est « oui » : si $u_0=0$, la suite $u_n=u_0q^n$ converge vers $0$.`,
    r`**Étape 1 — Simplifier l'expression.**
On a $1^n=1$ pour tout $n$, donc $u_n=4\times 1^n=4$. La suite est constante.

**Étape 2 — Calculer la limite.**
La limite d'une suite constante égale à $4$ est $4$.

**Étape 3 — Conclure.**
Ainsi $\lim_{n\to+\infty}u_n=4$. La valeur cherchée est $4$. On retrouve le cas $q=1$ du théorème, pour lequel $u_n=u_0$ pour tout $n$.

> **Conclusion.** La valeur cherchée est $\boxed{4}$.`,
    r`**Étape 1 — Identifier les paramètres.**
On a $u_0=7$ et $q=\frac12$. La raison vérifie $|q|=\frac12<1$.

**Étape 2 — Appliquer le théorème.**
Comme $u_0\ne 0$ et $|q|<1$, la suite $u_n=u_0q^n$ converge vers $0$.

**Étape 3 — Éliminer les distracteurs.**
A est le premier terme, B est la raison et D correspond au cas $q>1$ avec $u_0>0$. La proposition C est correcte.

> **Conclusion.** La bonne réponse est la proposition C : « $0$ ».`,
    r`**Étape 1 — Identifier les paramètres.**
On a $u_0=-6$ et $q=-\frac12$. La raison vérifie $|q|=\frac12<1$.

**Étape 2 — Appliquer le théorème.**
Comme $u_0\ne 0$ et $|q|<1$, la suite converge vers $0$, malgré l'alternance des signes.

**Étape 3 — Conclure.**
Ainsi $\lim_{n\to+\infty}u_n=0$. La valeur cherchée est $0$. Les termes changent de signe mais leur valeur absolue tend vers $0$.

> **Conclusion.** La valeur cherchée est $\boxed{0}$.`,
    r`**Étape 1 — Identifier les paramètres.**
On a $u_0=2>0$ et $q=3>1$. La suite s'écrit $u_n=2\times 3^n$.

**Étape 2 — Appliquer le théorème.**
Lorsque $q>1$ et $u_0>0$, la suite $(u_n)$ tend vers $+\infty$. En effet, $3^n\to+\infty$ et la multiplication par $2>0$ conserve le signe.

**Étape 3 — Éliminer les distracteurs.**
La suite prend les valeurs $2,6,18,54,\ldots$ : elle n'est pas bornée et ne converge vers aucun réel. La proposition B est correcte.

> **Conclusion.** La bonne réponse est la proposition B : « tend vers $+\infty$ ».`,
    r`**Étape 1 — Identifier les paramètres.**
On a $u_0=-5<0$ et $q=4>1$. La suite s'écrit $u_n=-5\times 4^n$.

**Étape 2 — Appliquer le théorème.**
Lorsque $q>1$ et $u_0<0$, la suite $(u_n)$ tend vers $-\infty$. En effet, $4^n\to+\infty$ et la multiplication par $-5$ donne des termes négatifs de valeur absolue croissante.

**Étape 3 — Conclure.**
La réponse est positive : la suite tend bien vers $-\infty$. On peut vérifier que $u_0=-5$, $u_1=-20$ et $u_2=-80$.

> **Conclusion.** La réponse est « oui » : si $u_0=-5$ et $q=4$, la suite $(u_n)$ tend vers $-\infty$.`,
    r`**Étape 1 — Vérifier A et C.**
A : $u_0=3$ et $|q|=\frac12<1$, donc $u_n\to 0$ : vrai. C : $u_0=-4$ et $|q|=\frac13<1$, donc $u_n\to 0$ : vrai.

**Étape 2 — Réfuter B et vérifier D.**
B : $u_0=3$ et $q=2>1$, donc $u_n\to+\infty$ et non $0$ : faux. D : $u_0=0$ donne $u_n=0$ pour tout $n$, donc $u_n\to 0$ : vrai.

**Étape 3 — Conclure.**
Les cas A, C et D donnent une limite nulle, B non.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $u_0=3$ et $q=\frac12$ », la proposition C : « $u_0=-4$ et $q=-\frac13$ » et la proposition D : « $u_0=0$ et $q=5$ ».`,
    r`**Étape 1 — Calculer les premiers termes.**
Avec $u_0=-2$ et $q=-1$, on a $u_1=2$, $u_2=-2$, $u_3=2$. La suite alterne entre $-2$ et $2$.

**Étape 2 — Montrer la divergence.**
Deux termes consécutifs sont distants de $4$. La suite ne peut donc pas se rapprocher d'une limite unique.

**Étape 3 — Éliminer les distracteurs.**
A, B et C supposent une convergence, ce qui est faux. La suite diverge, ce qui correspond à D. C'est le cas $q\le -1$ du théorème.

> **Conclusion.** La bonne réponse est la proposition D : « diverge ».`,
    r`**Étape 1 — Simplifier l'expression.**
On a $1^n=1$ pour tout $n$, donc $u_n=12\times 1^n=12$. La suite est constante.

**Étape 2 — Calculer la limite.**
La limite d'une suite constante égale à $12$ est $12$.

**Étape 3 — Conclure.**
Ainsi $\lim_{n\to+\infty}u_n=12$. La valeur cherchée est $12$. C'est le cas $q=1$ du théorème : $u_n=u_0$ pour tout $n$. On peut aussi dire que la suite est constante de valeur $u_0=12$, donc sa limite est $u_0$.

> **Conclusion.** La valeur cherchée est $\boxed{12}$.`,
    r`**Étape 1 — Identifier les paramètres.**
On a $u_0=-5$ et $q=-2$. Donc $|q|=2>1$ et $q\le -1$.

**Étape 2 — Étudier le comportement.**
Les termes valent $-5,10,-20,40,\ldots$ : leur valeur absolue tend vers $+\infty$ et leur signe alterne. La suite n'a donc pas de limite, ni finie ni infinie.

**Étape 3 — Éliminer les distracteurs.**
B est faux car les termes ne tendent pas vers $0$, C est faux car les termes ne restent pas négatifs et D est faux car la suite n'est pas constante. La proposition A est correcte.

> **Conclusion.** La bonne réponse est la proposition A : « diverge ».`,
    r`**Étape 1 — Étudier la suite.**
On a $(-1)^n=1$ si $n$ est pair et $(-1)^n=-1$ si $n$ est impair. La suite prend donc alternativement les valeurs $3$ et $-3$.

**Étape 2 — Montrer la divergence.**
Deux termes consécutifs sont distants de $6$. Une suite convergente serait, à partir d'un certain rang, contenue dans un intervalle de longueur arbitrairement petite, ce qui est impossible ici.

**Étape 3 — Conclure.**
La suite ne converge pas. La réponse est négative. C'est le cas $q=-1$ du théorème.

> **Conclusion.** La réponse est « non » : la suite définie par $u_n=3\times(-1)^n$ ne converge pas.`,
    r`**Étape 1 — Vérifier A, B et C.**
A : $|q|<1$ et $u_0\ne 0$ donnent $u_n\to 0$ : vrai. B : $q>1$ et $u_0<0$ donnent $u_n\to-\infty$ : vrai. C : $q=1$ donne $u_n=u_0$ pour tout $n$, donc $u_n\to u_0$ : vrai.

**Étape 2 — Réfuter D.**
D est fausse : si $q\le -1$, la suite diverge et ne tend pas vers $0$. Par exemple, avec $q=-1$, les termes alternent entre $u_0$ et $-u_0$.

**Étape 3 — Conclure.**
Les affirmations A, B et C sont vraies, D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « si $|q|<1$, alors $u_n\to 0$ », la proposition B : « si $q>1$ et $u_0<0$, alors $u_n\to -\infty$ » et la proposition C : « si $q=1$, alors $u_n\to u_0$ ».`,
    r`**Étape 1 — Simplifier l'expression.**
On a $1^n=1$ pour tout $n$, donc $u_n=-9\times 1^n=-9$. La suite est constante égale à $-9$.

**Étape 2 — Calculer la limite.**
La limite d'une suite constante égale à $-9$ est $-9$.

**Étape 3 — Conclure.**
Ainsi $\lim_{n\to+\infty}u_n=-9$. La valeur cherchée est $-9$. On vérifie que tous les termes valent $-9$, donc la limite ne peut être que $-9$.

> **Conclusion.** La valeur cherchée est $\boxed{-9}$.`,
    r`**Étape 1 — Identifier la suite.**
La relation $u_{n+1}=\frac12u_n$ montre que $(u_n)$ est géométrique de raison $q=\frac12$ et de premier terme $u_0=3$. Ainsi $u_n=3\left(\frac12\right)^n$.

**Étape 2 — Appliquer le théorème.**
Comme $|q|=\frac12<1$ et $u_0=3\ne 0$, la suite converge vers $0$.

**Étape 3 — Conclure.**
Ainsi $\lim_{n\to+\infty}u_n=0$. La valeur cherchée est $0$. Les termes $3,\frac32,\frac34,\ldots$ deviennent arbitrairement petits.

> **Conclusion.** La valeur cherchée est $\boxed{0}$.`,
    r`**Étape 1 — Identifier les paramètres.**
On a $u_0=-4$ et $q=-3$. Donc $|q|=3>1$ et $q\le -1$.

**Étape 2 — Étudier le comportement.**
La suite vaut $-4,12,-36,108,\ldots$ : sa valeur absolue tend vers $+\infty$ et ses termes changent de signe. Elle ne tend donc ni vers $+\infty$, ni vers $-\infty$.

**Étape 3 — Éliminer les distracteurs.**
A et B sont faux car le signe alterne et aucune limite infinie n'existe. D est faux car la suite n'est pas bornée. La proposition C est correcte.

> **Conclusion.** La bonne réponse est la proposition C : « diverge sans limite infinie ».`,
    r`**Étape 1 — Étudier la suite.**
Avec $u_0=2$ et $q=-1$, on a $u_n=2\times(-1)^n$. La suite alterne entre $2$ et $-2$.

**Étape 2 — Montrer la divergence.**
Deux termes consécutifs sont distants de $4$. La suite ne peut donc pas converger vers un réel unique.

**Étape 3 — Conclure.**
La suite ne converge pas. La réponse est négative. C'est le cas $q=-1$ du théorème, pour lequel la suite diverge.

> **Conclusion.** La réponse est « non » : si $u_0=2$ et $q=-1$, la suite $(u_n)$ ne converge pas.`,
    r`**Étape 1 — Étudier A.**
A : $u_n=-3\times 2^n$. Ici $u_0=-3<0$ et $q=2>1$, donc $u_n\to-\infty$. A ne convient pas.

**Étape 2 — Étudier B, C et D.**
B : $u_0=2>0$ et $q=3>1$, donc $u_n\to+\infty$. C : $u_0=0{,}1>0$ et $q=10>1$, donc $u_n\to+\infty$. D : $u_0=5>0$ et $q=1{,}2>1$, donc $u_n\to+\infty$.

**Étape 3 — Conclure.**
Les suites B, C et D tendent vers $+\infty$, A tend vers $-\infty$.

> **Conclusion.** Les bonnes réponses sont la proposition B : « $u_n=2\times 3^n$ », la proposition C : « $u_n=0{,}1\times 10^n$ » et la proposition D : « $u_n=5\times(1{,}2)^n$ ».`,
    r`**Étape 1 — Identifier les paramètres.**
On a $u_0=8$ et $q=0{,}25$. La raison vérifie $|q|=0{,}25<1$.

**Étape 2 — Appliquer le théorème.**
Comme $u_0\ne 0$ et $|q|<1$, la suite $u_n=u_0q^n$ converge vers $0$.

**Étape 3 — Conclure.**
Ainsi $\lim_{n\to+\infty}u_n=0$. La valeur cherchée est $0$. On vérifie que $u_1=2$, $u_2=0{,}5$ et $u_3=0{,}125$, valeurs qui se rapprochent de $0$.

> **Conclusion.** La valeur cherchée est $\boxed{0}$.`,
  ],
  "tle-suites-limites-p5-s3": [
    r`**Étape 1 — Calculer les termes.**
On a $u_0=2$, $u_1=2\times 3=6$ et $u_2=6\times 3=18$.

**Étape 2 — Additionner.**
On obtient $S_2=2+6+18$.

**Étape 3 — Calculer et vérifier par la formule.**
Ainsi $S_2=26$. La formule donne $S_2=2\frac{1-3^3}{1-3}=2\frac{1-27}{-2}=26$. La valeur cherchée est $26$. On peut aussi écrire $S_2=2(1+3+9)=2\times 13=26$. La somme comporte trois termes, de $u_0$ à $u_2$.

> **Conclusion.** La valeur cherchée est $\boxed{26}$.`,
    r`**Étape 1 — Rappeler la formule.**
Pour $q\ne 1$, la somme des $n+1$ premiers termes d'une suite géométrique est $S_n=u_0\frac{1-q^{n+1}}{1-q}$.

**Étape 2 — Identifier la proposition.**
La proposition B reproduit cette formule. A omet le dernier terme (exposant $n$ au lieu de $n+1$), C change le signe du dénominateur et D est la formule du cas $q=1$.

**Étape 3 — Vérifier sur un exemple.**
Pour $u_0=1$, $q=2$ et $n=2$, la formule B donne $\frac{1-2^3}{1-2}=\frac{-7}{-1}=7$, ce qui correspond à $1+2+4=7$. La proposition B est correcte.

> **Conclusion.** La bonne réponse est la proposition B : « $u_0\frac{1-q^{n+1}}{1-q}$ ».`,
    r`**Étape 1 — Calculer les termes.**
Si $q=1$, alors $u_k=u_0\times 1^k=u_0$ pour tout $k$. Tous les termes de la somme sont égaux à $u_0$.

**Étape 2 — Compter les termes.**
La somme $S_n=u_0+u_1+\cdots+u_n$ comporte $n+1$ termes, de $k=0$ à $k=n$.

**Étape 3 — Conclure.**
On a donc $S_n=(n+1)u_0$. La réponse est positive. Par exemple, pour $u_0=3$ et $n=4$, $S_4=5\times 3=15$.

> **Conclusion.** La réponse est « oui » : pour $q=1$, on a $S_n=(n+1)u_0$ pour tout $n\in\mathbb{N}$.`,
    r`**Étape 1 — Identifier la somme.**
La somme $S_3=1+2+4+8$ est la somme des termes $u_k=2^k$ pour $k=0,1,2,3$. On a $u_0=1$, $q=2$ et $n=3$.

**Étape 2 — Additionner directement.**
On obtient $1+2+4+8=15$.

**Étape 3 — Vérifier par la formule.**
La formule donne $S_3=1\times\frac{1-2^4}{1-2}=\frac{1-16}{-1}=15$. La valeur cherchée est $15$. On peut aussi écrire directement $S_3=\frac{1-16}{-1}=15$.

> **Conclusion.** La valeur cherchée est $\boxed{15}$.`,
    r`**Étape 1 — Calculer les termes.**
Pour $q=1$, chaque terme vaut $u_k=u_0\times 1^k=u_0$.

**Étape 2 — Sommer.**
La somme $S_n$ comporte $n+1$ termes, tous égaux à $u_0$. Donc $S_n=(n+1)u_0$.

**Étape 3 — Éliminer les distracteurs.**
La proposition D est correcte. A ne compte qu'un seul terme, B est une puissance et C divise par le nombre de termes au lieu de multiplier. On vérifie que pour $u_0=2$ et $n=3$, $S_3=4\times 2=8$.

> **Conclusion.** La bonne réponse est la proposition D : « $(n+1)u_0$ ».`,
    r`**Étape 1 — Calculer les termes.**
On a $u_0=3$, $u_1=3\times 2=6$ et $u_2=6\times 2=12$.

**Étape 2 — Additionner.**
On obtient $S_2=3+6+12$.

**Étape 3 — Calculer et vérifier.**
Ainsi $S_2=21$. La formule donne $S_2=3\frac{1-2^3}{1-2}=3\frac{1-8}{-1}=21$. La valeur cherchée est $21$. On vérifie que $3+6+12=21$. La somme comporte trois termes, de $u_0$ à $u_2$, et la raison vaut $2$.

> **Conclusion.** La valeur cherchée est $\boxed{21}$.`,
    r`**Étape 1 — Additionner les termes.**
On a $S_2=1+2+4=7$.

**Étape 2 — Vérifier par la formule.**
Ici $u_0=1$, $q=2$ et $n=2$. La formule donne $S_2=\frac{1-2^3}{1-2}=\frac{1-8}{-1}=7$.

**Étape 3 — Éliminer les distracteurs.**
A vaut $1+2+3$, B est le terme suivant $2^3=8$, D est $7+2$. La proposition C est correcte. On vérifie que $1+2+4=7$. La somme comporte trois termes et la raison vaut $2$.

> **Conclusion.** La bonne réponse est la proposition C : « $7$ ».`,
    r`**Étape 1 — Examiner l'indice de départ.**
La somme $S_n=\sum_{k=0}^{n}u_0q^k$ commence à $k=0$ et s'arrête à $k=n$.

**Étape 2 — Compter les termes.**
Les indices $0,1,2,\ldots,n$ sont au nombre de $n+1$. Par exemple, pour $n=2$, la somme $u_0+u_1+u_2$ comporte $3$ termes.

**Étape 3 — Conclure.**
La somme comporte bien $n+1$ termes. La réponse est positive. C'est pour cette raison que l'exposant de $q$ dans la formule est $n+1$ et non $n$.

> **Conclusion.** La réponse est « oui » : la somme $S_n=u_0+u_1+\cdots+u_n$ comporte $n+1$ termes.`,
    r`**Étape 1 — Vérifier A, B et D.**
A est la formule du cours pour $q\ne 1$ : vraie. B est la formule du cas $q=1$ : vraie. D est équivalente à A en multipliant numérateur et dénominateur par $-1$ : vraie.

**Étape 2 — Réfuter C.**
C est fausse : elle comporte l'exposant $n$ au lieu de $n+1$ et oublie donc le dernier terme. De plus, elle n'est pas définie pour $q=1$.

**Étape 3 — Conclure.**
Les formules A, B et D sont vraies, C est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « si $q\ne 1$, $S_n=u_0\frac{1-q^{n+1}}{1-q}$ », la proposition B : « si $q=1$, $S_n=(n+1)u_0$ » et la proposition D : « si $q\ne 1$, $S_n=u_0\frac{q^{n+1}-1}{q-1}$ ».`,
    r`**Étape 1 — Additionner les termes.**
On a $S_3=2+6+18+54$.

**Étape 2 — Calculer pas à pas.**
On obtient $2+6=8$, $8+18=26$ et $26+54=80$.

**Étape 3 — Vérifier par la formule.**
La formule donne $S_3=2\frac{1-3^4}{1-3}=2\frac{1-81}{-2}=2\times 40=80$. La proposition A est correcte. On vérifie que $2+6+18+54=80$. La somme comporte quatre termes, de $u_0$ à $u_3$, et la raison vaut $3$.

> **Conclusion.** La bonne réponse est la proposition A : « $80$ ».`,
    r`**Étape 1 — Calculer les termes.**
On a $u_0=8$, $u_1=4$, $u_2=2$ et $u_3=1$.

**Étape 2 — Additionner.**
On obtient $S_3=8+4+2+1=15$.

**Étape 3 — Vérifier par la formule.**
La formule donne $S_3=8\frac{1-(1/2)^4}{1-1/2}=8\frac{1-1/16}{1/2}=16\times\frac{15}{16}=15$. La valeur cherchée est $15$. On peut aussi écrire $S_3=8+4+2+1=15$. La somme comporte quatre termes et la raison vaut $\frac12$.

> **Conclusion.** La valeur cherchée est $\boxed{15}$.`,
    r`**Étape 1 — Additionner les termes.**
On a $S_2=3+6+12$.

**Étape 2 — Calculer.**
On obtient $3+6=9$ puis $9+12=21$.

**Étape 3 — Vérifier et éliminer.**
La formule donne $S_2=3\frac{1-2^3}{1-2}=3\frac{-7}{-1}=21$. A est $3\times 6$, C est $2\times 12$, D est $21-1$. La proposition B est correcte. On vérifie que $3+6+12=21$. La somme comporte trois termes, de $u_0$ à $u_2$, et la raison vaut $2$.

> **Conclusion.** La bonne réponse est la proposition B : « $21$ ».`,
    r`**Étape 1 — Utiliser le cas $q=1$.**
Pour $q=1$, la somme vaut $S_n=(n+1)u_0$. Ici $u_0=2$ et $n=4$.

**Étape 2 — Calculer.**
On obtient $S_4=(4+1)\times 2=5\times 2=10$.

**Étape 3 — Conclure.**
L'égalité $S_4=10$ est vraie. La réponse est positive. On peut aussi vérifier que $2+2+2+2+2=10$, soit cinq termes égaux à $2$. On peut appliquer $S_n=(n+1)u_0$ avec $n+1=5$.

> **Conclusion.** La réponse est « oui » : pour $u_0=2$, $q=1$ et $n=4$, on a $S_4=10$.`,
    r`**Étape 1 — Vérifier A et C.**
A est le cas $q=1$ : $S_n=(n+1)u_0$ : vraie. C est la formule du cours pour $q\ne 1$ : vraie.

**Étape 2 — Réfuter B et vérifier D.**
B est fausse : la somme comporte $n+1$ termes et non $n$. D est vraie : le rang du dernier terme de $S_n$ est $n$, donc ce dernier terme vaut $u_n=u_0q^n$.

**Étape 3 — Conclure.**
Les affirmations A, C et D sont vraies, B est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « si $q=1$, $S_n=(n+1)u_0$ », la proposition C : « si $q\ne 1$, $S_n=u_0\frac{1-q^{n+1}}{1-q}$ » et la proposition D : « le dernier terme de $S_n$ est $u_0q^n$ ».`,
    r`**Étape 1 — Identifier les paramètres.**
On a $u_0=2$, $q=3$ et $n=3$. Comme $q\ne 1$, on utilise $S_n=u_0\frac{1-q^{n+1}}{1-q}$.

**Étape 2 — Remplacer.**
On obtient $S_3=2\frac{1-3^4}{1-3}=2\frac{1-81}{-2}$.

**Étape 3 — Calculer.**
Ainsi $S_3=2\times\frac{-80}{-2}=2\times 40=80$. La valeur cherchée est $80$. On peut vérifier que $2+6+18+54=80$. La somme comporte $4$ termes, de $u_0$ à $u_3$.

> **Conclusion.** La valeur cherchée est $\boxed{80}$.`,
    r`**Étape 1 — Identifier les paramètres.**
On a $u_0=3$, $q=2$ et $n=3$. Comme $q\ne 1$, on applique $S_n=u_0\frac{1-q^{n+1}}{1-q}$.

**Étape 2 — Remplacer.**
On obtient $S_3=3\frac{1-2^4}{1-2}=3\frac{1-16}{-1}$.

**Étape 3 — Calculer et vérifier.**
Ainsi $S_3=3\times 15=45$. La valeur cherchée est $45$. On vérifie que $3+6+12+24=45$. La somme comporte $4$ termes et la raison est $2$.

> **Conclusion.** La valeur cherchée est $\boxed{45}$.`,
    r`**Étape 1 — Rappeler la formule.**
Pour $q\ne 1$, on a $S_n=u_0\frac{1-q^{n+1}}{1-q}$, où l'exposant de $q$ est $n+1$.

**Étape 2 — Remplacer $n$ par $4$.**
L'exposant est donc $4+1=5$.

**Étape 3 — Éliminer les distracteurs.**
La proposition D est correcte. A et B oublient le décalage de $1$, C ajoute $2$ au lieu de $1$. On vérifie que pour $n=4$, la somme comporte $5$ termes, de $u_0$ à $u_4=u_0q^4$, et que le facteur est $1-q^5$.

> **Conclusion.** La bonne réponse est la proposition D : « $5$ ».`,
    r`**Étape 1 — Utiliser le cas $q=1$.**
Pour $q=1$, la somme vaut $S_n=(n+1)u_0$. Ici $u_0=3$ et $n=2$.

**Étape 2 — Calculer.**
On obtient $S_2=(2+1)\times 3=3\times 3=9$.

**Étape 3 — Conclure.**
L'égalité $S_2=9$ est vraie. La réponse est positive. On vérifie que $u_0=u_1=u_2=3$ et que $3+3+3=9$. La somme comporte $3$ termes égaux à $3$.

> **Conclusion.** La réponse est « oui » : pour $u_0=3$, $q=1$ et $n=2$, on a $S_2=9$.`,
    r`**Étape 1 — Vérifier A.**
Pour $u_0=1$, $q=2$ et $n=3$, on a $S_3=1\frac{1-2^4}{1-2}=\frac{-15}{-1}=15$ : A est vraie.

**Étape 2 — Vérifier B et C.**
Pour $u_0=2$, $q=1$ et $n=3$, on a $S_3=(3+1)\times 2=8$ : B est vraie. Pour $u_0=1$, $q=3$ et $n=2$, on a $S_2=1+3+9=13$ : C est vraie.

**Étape 3 — Réfuter D et conclure.**
Pour $u_0=1$, $q=2$ et $n=3$, on a $S_3=15$ et non $16$ : D est fausse. Les égalités A, B et C sont vraies.

> **Conclusion.** Les bonnes réponses sont la proposition A : « pour $u_0=1$, $q=2$, $n=3$ : $S_3=15$ », la proposition B : « pour $u_0=2$, $q=1$, $n=3$ : $S_3=8$ » et la proposition C : « pour $u_0=1$, $q=3$, $n=2$ : $S_2=13$ ».`,
    r`**Étape 1 — Calculer les termes.**
On a $u_0=4$, $u_1=4\times\frac12=2$ et $u_2=2\times\frac12=1$.

**Étape 2 — Additionner.**
On obtient $S_2=4+2+1=7$.

**Étape 3 — Vérifier par la formule.**
La formule donne $S_2=4\frac{1-(1/2)^3}{1-1/2}=4\frac{1-1/8}{1/2}=8\times\frac78=7$. La valeur cherchée est $7$. On peut aussi écrire $S_2=4+2+1=7$. La somme comporte trois termes et la raison vaut $\frac12$.

> **Conclusion.** La valeur cherchée est $\boxed{7}$.`,
  ],
  "tle-suites-limites-p5-s4": [
    r`**Étape 1 — Vérifier la convergence.**
On a $|q|=\frac12<1$, donc $q^{n+1}\to 0$. La suite des sommes $S_n$ converge vers $\frac{u_0}{1-q}$.

**Étape 2 — Remplacer par les données.**
On obtient $\lim_{n\to+\infty}S_n=\frac{3}{1-\frac12}=\frac{3}{\frac12}$.

**Étape 3 — Calculer.**
Ainsi la limite vaut $6$. La valeur cherchée est $6$. On peut vérifier que $S_0=3$, $S_1=4{,}5$, $S_2=5{,}25$ se rapprochent de $6$.

> **Conclusion.** La valeur cherchée est $\boxed{6}$.`,
    r`**Étape 1 — Étudier la limite de $q^{n+1}$.**
Comme $|q|<1$, on a $q^{n+1}\to 0$. Le numérateur $1-q^{n+1}$ tend donc vers $1$.

**Étape 2 — Passer à la limite.**
Dans $S_n=u_0\frac{1-q^{n+1}}{1-q}$, le dénominateur $1-q$ est une constante non nulle. La limite est donc $\frac{u_0}{1-q}$.

**Étape 3 — Identifier la proposition.**
La proposition C correspond à cette limite. A est la limite de $q^n$, B est le premier terme et D est la limite dans le cas divergent $q>1$ avec $u_0>0$. On vérifie avec $u_0=3$ et $q=\frac12$ : la limite vaut $6$, ce qui correspond à C.

> **Conclusion.** La bonne réponse est la proposition C : « $\frac{u_0}{1-q}$ ».`,
    r`**Étape 1 — Vérifier la convergence.**
On a $|q|=\frac12<1$, donc la suite des sommes $S_n$ converge vers $\frac{u_0}{1-q}$.

**Étape 2 — Calculer la limite.**
On obtient $\lim_{n\to+\infty}S_n=\frac{4}{1-\frac12}=\frac{4}{\frac12}=8$.

**Étape 3 — Conclure.**
La limite vaut bien $8$. La réponse est positive. On peut vérifier que $S_0=4$, $S_1=6$, $S_2=7$ et $S_3=7{,}5$ se rapprochent de $8$.

> **Conclusion.** La réponse est « oui » : si $u_0=4$ et $q=\frac12$, la limite de $S_n$ vaut $8$.`,
    r`**Étape 1 — Vérifier la convergence.**
La raison est $q=\frac13$, donc $|q|<1$. La suite $S_n$ converge vers $\frac{u_0}{1-q}$.

**Étape 2 — Remplacer par les données.**
On obtient $\lim_{n\to+\infty}S_n=\frac{2}{1-\frac13}=\frac{2}{\frac23}$.

**Étape 3 — Calculer.**
Ainsi la limite vaut $2\times\frac32=3$. La valeur cherchée est $3$. On peut vérifier que $S_0=2$, $S_1=2{,}666\ldots$, $S_2=2{,}888\ldots$ se rapprochent de $3$.

> **Conclusion.** La valeur cherchée est $\boxed{3}$.`,
    r`**Étape 1 — Identifier la suite géométrique.**
La somme $S_n=1+\frac12+\cdots+\left(\frac12\right)^n$ est la somme des termes d'une suite géométrique de premier terme $u_0=1$ et de raison $q=\frac12$.

**Étape 2 — Appliquer la formule.**
Comme $|q|<1$, on a $\lim_{n\to+\infty}S_n=\frac{u_0}{1-q}=\frac{1}{1-\frac12}$.

**Étape 3 — Calculer et éliminer.**
On obtient $\frac{1}{1/2}=2$. La proposition A est correcte. B est le premier terme, C est la raison et D est faux car la somme est croissante et majorée par $2$.

> **Conclusion.** La bonne réponse est la proposition A : « $2$ ».`,
    r`**Étape 1 — Vérifier la convergence.**
La raison est $q=\frac15$, donc $|q|<1$. La suite $S_n$ converge vers $\frac{u_0}{1-q}$.

**Étape 2 — Remplacer par les données.**
On obtient $\lim_{n\to+\infty}S_n=\frac{5}{1-\frac15}=\frac{5}{\frac45}$.

**Étape 3 — Calculer.**
Ainsi la limite vaut $5\times\frac54=\frac{25}{4}=6{,}25$. La valeur cherchée est $6{,}25$. On peut vérifier que $S_0=5$, $S_1=6$, $S_2=6{,}2$ se rapprochent de $6{,}25$.

> **Conclusion.** La valeur cherchée est $\boxed{6{,}25}$.`,
    r`**Étape 1 — Identifier le cas.**
On a $u_0=2>0$ et $q=3>1$. La somme vaut $S_n=u_0\frac{q^{n+1}-1}{q-1}=2\frac{3^{n+1}-1}{2}=3^{n+1}-1$.

**Étape 2 — Étudier la limite.**
Comme $3>1$, on a $3^{n+1}\to+\infty$, donc $S_n\to+\infty$. La suite des sommes diverge.

**Étape 3 — Éliminer les distracteurs.**
A et B sont les valeurs de la formule $\frac{u_0}{1-q}$, qui ne s'applique pas ici car $|q|>1$. C est faux car les termes sont positifs et la somme croît. La proposition D est correcte.

> **Conclusion.** La bonne réponse est la proposition D : « tend vers $+\infty$ ».`,
    r`**Étape 1 — Utiliser la convergence.**
Si $|q|<1$, alors $q^{n+1}\to 0$, donc la suite des sommes $S_n=u_0\frac{1-q^{n+1}}{1-q}$ converge vers $\frac{u_0}{1-q}$.

**Étape 2 — Justifier la nature de la suite.**
La limite est un réel fini pour tout $u_0$ et tout $q$ tel que $|q|<1$. La suite $(S_n)$ est donc convergente.

**Étape 3 — Conclure.**
La réponse est positive. Par exemple, pour $u_0=1$ et $q=\frac12$, $S_n\to 2$. La suite des sommes partielles est croissante et majorée par sa limite.

> **Conclusion.** La réponse est « oui » : si $|q|<1$, la suite $(S_n)$ est convergente.`,
    r`**Étape 1 — Vérifier A et B.**
A est la formule de la limite pour $|q|<1$ : $S_n\to\frac{u_0}{1-q}$ : vraie. B est vraie : si $q=1$ et $u_0\ne 0$, alors $S_n=(n+1)u_0$ diverge.

**Étape 2 — Réfuter C et vérifier D.**
C est fausse : si $q>1$ et $u_0>0$, alors $S_n=u_0\frac{q^{n+1}-1}{q-1}\to+\infty$ et non $-\infty$. D est vraie : si $q>1$ et $u_0<0$, le facteur $u_0$ est négatif et $S_n\to-\infty$.

**Étape 3 — Conclure.**
Les affirmations A, B et D sont vraies, C est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « si $|q|<1$, alors $S_n\to \frac{u_0}{1-q}$ », la proposition B : « si $q=1$ et $u_0\ne 0$, alors $(S_n)$ diverge » et la proposition D : « si $q>1$ et $u_0<0$, alors $S_n\to -\infty$ ».`,
    r`**Étape 1 — Identifier les paramètres.**
La somme $S_n=\sum_{k=0}^{n}\left(\frac13\right)^k$ correspond à $u_0=1$ et $q=\frac13$.

**Étape 2 — Appliquer la formule.**
Comme $|q|<1$, on a $\lim_{n\to+\infty}S_n=\frac{u_0}{1-q}=\frac{1}{1-\frac13}$.

**Étape 3 — Calculer et éliminer.**
On obtient $\frac{1}{2/3}=\frac32$. La proposition B est correcte. A est la raison, C est $u_0/(1-q)$ avec une erreur et D est l'inverse de la raison. On vérifie que $S_0=1$, $S_1=\frac43$, $S_2=\frac{13}{9}$ se rapprochent de $1{,}5$.

> **Conclusion.** La bonne réponse est la proposition B : « $\frac32$ ».`,
    r`**Étape 1 — Vérifier la convergence.**
La raison est $q=\frac14$, donc $|q|<1$. La suite $S_n$ converge vers $\frac{u_0}{1-q}$.

**Étape 2 — Remplacer par les données.**
On obtient $\lim_{n\to+\infty}S_n=\frac{6}{1-\frac14}=\frac{6}{\frac34}$.

**Étape 3 — Calculer.**
Ainsi la limite vaut $6\times\frac43=8$. La valeur cherchée est $8$. On peut vérifier que $S_0=6$, $S_1=7{,}5$, $S_2=7{,}875$ se rapprochent de $8$.

> **Conclusion.** La valeur cherchée est $\boxed{8}$.`,
    r`**Étape 1 — Utiliser le cas $q=1$.**
Si $q=1$, alors $S_n=(n+1)u_0$. Ici $u_0=3$, donc $S_n=3(n+1)$.

**Étape 2 — Étudier la limite.**
Comme $3>0$, on a $3(n+1)\to+\infty$ lorsque $n\to+\infty$.

**Étape 3 — Éliminer les distracteurs.**
La suite n'est pas bornée : elle ne converge ni vers $3$ ni vers $0$. Elle croît vers $+\infty$, ce qui correspond à C. On vérifie que $S_0=3$, $S_1=6$, $S_2=9$.

> **Conclusion.** La bonne réponse est la proposition C : « tend vers $+\infty$ ».`,
    r`**Étape 1 — Utiliser le cas $q=1$.**
Si $q=1$, alors $S_n=(n+1)u_0$. Ici $u_0=-2$, donc $S_n=-2(n+1)$.

**Étape 2 — Étudier la limite.**
Comme $-2<0$, on a $-2(n+1)\to-\infty$ lorsque $n\to+\infty$.

**Étape 3 — Conclure.**
La suite tend bien vers $-\infty$. La réponse est positive. On peut vérifier que $S_0=-2$, $S_1=-4$, $S_2=-6$ diminuent sans borne.

> **Conclusion.** La réponse est « oui » : si $u_0=-2$ et $q=1$, la suite $(S_n)$ tend vers $-\infty$.`,
    r`**Étape 1 — Vérifier A et C.**
A : $u_0=4$ et $|q|=\frac12<1$, donc $S_n\to\frac{4}{1/2}=8$ : convergence, vrai. C : $u_0=-3$ et $|q|=\frac12<1$, donc $S_n\to\frac{-3}{3/2}=-2$ : convergence, vrai.

**Étape 2 — Réfuter B et vérifier D.**
B : $u_0=1$ et $q=2>1$, donc $S_n=2^{n+1}-1\to+\infty$ : divergence, faux. D : $u_0=0$ donne $S_n=0$ pour tout $n$, donc convergence vers $0$ : vrai.

**Étape 3 — Conclure.**
Les cas A, C et D donnent une suite convergente, B non.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $u_0=4$ et $q=\frac12$ », la proposition C : « $u_0=-3$ et $q=-\frac12$ » et la proposition D : « $u_0=0$ et $q=5$ ».`,
    r`**Étape 1 — Vérifier la convergence.**
La raison est $q=\frac15$, donc $|q|<1$. La suite $S_n$ converge vers $\frac{u_0}{1-q}$.

**Étape 2 — Remplacer par les données.**
On obtient $\lim_{n\to+\infty}S_n=\frac{10}{1-\frac15}=\frac{10}{\frac45}$.

**Étape 3 — Calculer.**
Ainsi la limite vaut $10\times\frac54=\frac{50}{4}=12{,}5$. La valeur cherchée est $12{,}5$. On peut vérifier que $S_0=10$, $S_1=12$, $S_2=12{,}4$ se rapprochent de $12{,}5$.

> **Conclusion.** La valeur cherchée est $\boxed{12{,}5}$.`,
    r`**Étape 1 — Vérifier la convergence.**
La raison est $q=\frac23$, donc $|q|<1$. La suite $S_n$ converge vers $\frac{u_0}{1-q}$.

**Étape 2 — Remplacer par les données.**
On obtient $\lim_{n\to+\infty}S_n=\frac{9}{1-\frac23}=\frac{9}{\frac13}$.

**Étape 3 — Calculer.**
Ainsi la limite vaut $9\times 3=27$. La valeur cherchée est $27$. On peut vérifier que $S_0=9$, $S_1=15$, $S_2=21$ se rapprochent de $27$.

> **Conclusion.** La valeur cherchée est $\boxed{27}$.`,
    r`**Étape 1 — Identifier le cas.**
On a $u_0=-4<0$ et $q=2>1$. La somme s'écrit $S_n=u_0\frac{q^{n+1}-1}{q-1}=-4(2^{n+1}-1)$.

**Étape 2 — Étudier la limite.**
Comme $2>1$, on a $2^{n+1}\to+\infty$, donc $2^{n+1}-1\to+\infty$. La multiplication par $-4<0$ donne $S_n\to-\infty$.

**Étape 3 — Éliminer les distracteurs.**
B est faux car les termes sont négatifs et la somme décroît. C et D sont faux car la suite n'est pas bornée. La proposition A est correcte.

> **Conclusion.** La bonne réponse est la proposition A : « tend vers $-\infty$ ».`,
    r`**Étape 1 — Utiliser le cas $q=1$.**
Si $q=1$, alors $S_n=(n+1)u_0$. Ici $u_0=5$, donc $S_n=5(n+1)$.

**Étape 2 — Étudier la limite.**
Comme $5>0$, on a $5(n+1)\to+\infty$ lorsque $n\to+\infty$. La suite $(S_n)$ diverge.

**Étape 3 — Conclure.**
La suite ne converge pas. La réponse est négative. On peut vérifier que $S_0=5$, $S_1=10$, $S_2=15$ croissent sans borne.

> **Conclusion.** La réponse est « non » : si $u_0=5$ et $q=1$, la suite $(S_n)$ ne converge pas.`,
    r`**Étape 1 — Vérifier A et B.**
A : $u_0=2$, $q=\frac12$, $|q|<1$, donc $S_n\to\frac{2}{1/2}=4$ : vrai. B : $u_0=1$, $q=3>1$, donc $S_n=\frac{3^{n+1}-1}{2}\to+\infty$ : vrai.

**Étape 2 — Vérifier C et réfuter D.**
C : $u_0=-2$, $q=1$, donc $S_n=-2(n+1)\to-\infty$ : vrai. D : $u_0=3$, $q=-\frac12$, $|q|<1$, donc $S_n\to\frac{3}{1+\frac12}=\frac{3}{3/2}=2$ et non $\frac32$ : faux.

**Étape 3 — Conclure.**
Les affirmations A, B et C sont vraies, D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « pour $u_0=2$, $q=\frac12$ : $S_n\to 4$ », la proposition B : « pour $u_0=1$, $q=3$ : $S_n\to +\infty$ » et la proposition C : « pour $u_0=-2$, $q=1$ : $S_n\to -\infty$ ».`,
    r`**Étape 1 — Vérifier la convergence.**
La raison est $q=-\frac12$, donc $|q|=\frac12<1$. La suite $S_n$ converge vers $\frac{u_0}{1-q}$.

**Étape 2 — Remplacer par les données.**
On obtient $\lim_{n\to+\infty}S_n=\frac{6}{1-\left(-\frac12\right)}=\frac{6}{1+\frac12}$.

**Étape 3 — Calculer.**
Ainsi la limite vaut $\frac{6}{\frac32}=6\times\frac23=4$. La valeur cherchée est $4$. On peut vérifier que $S_0=6$, $S_1=3$, $S_2=4{,}5$ oscillent autour de $4$ en s'en rapprochant.

> **Conclusion.** La valeur cherchée est $\boxed{4}$.`,
  ],
  "tle-suites-limites-p6-s0": [
    r`**Étape 1 — Identifier le théorème à utiliser.**
Le théorème de comparaison s'applique : à partir du rang $n_0=2$, on a $u_n\le v_n$, et la suite $(u_n)$ tend vers $+\infty$.

**Étape 2 — Appliquer le premier point du théorème.**
Si une suite $(u_n)$ tend vers $+\infty$ et si $u_n\le v_n$ à partir d'un certain rang, alors la suite $(v_n)$ tend vers $+\infty$. Ici toutes les hypothèses sont réunies.

**Étape 3 — Éliminer les distracteurs.**
A est faux : une suite tendant vers $+\infty$ ne peut pas converger vers un réel fini. B est faux : le théorème permet bien de conclure. C est faux : comme $v_n\ge u_n$ et que $u_n$ devient arbitrairement grand, $v_n$ ne peut pas tendre vers $-\infty$.

> **Conclusion.** La bonne réponse est la proposition D : « elle tend vers $+\infty$ ».`,
    r`**Étape 1 — Traduire la condition sur la minoration.**
On cherche le plus petit entier $n$ tel que
$$n-5>100.$$
Comme $u_n\ge n-5$, tout entier $n$ vérifiant cette inégalité garantit $u_n>100$.

**Étape 2 — Résoudre l'inéquation.**
On ajoute $5$ aux deux membres :
$$n>105.$$
Le plus petit entier strictement supérieur à $105$ est $106$.

**Étape 3 — Vérifier le seuil.**
Pour $n=106$, on a $106-5=101>100$. Pour $n=105$, on a $105-5=100$, qui n'est pas strictement supérieur à $A$. Le rang $106$ est donc bien le plus petit qui convient.

> **Conclusion.** On a $n=\boxed{106}$.`,
    r`**Étape 1 — Reconnaître le second point du théorème.**
Le théorème de comparaison affirme que si $u_n\le v_n$ à partir d'un certain rang et si $(v_n)$ tend vers $-\infty$, alors $(u_n)$ tend vers $-\infty$.

**Étape 2 — Vérifier les hypothèses.**
L'énoncé donne l'inégalité $u_n\le v_n$ à partir d'un certain rang et la convergence de $(v_n)$ vers $-\infty$. Les hypothèses du second point sont donc satisfaites.

**Étape 3 — Conclure.**
Par le théorème de comparaison, $(u_n)$ tend bien vers $-\infty$. La réponse est oui.

> **Conclusion.** La réponse est « oui » : si $u_n\le v_n$ à partir d'un certain rang et si $v_n\to-\infty$, alors $u_n\to-\infty$.`,
    r`**Étape 1 — Mettre les suites dans le bon ordre.**
L'hypothèse $v_n\le u_n$ signifie que $(v_n)$ est une minoration de $(u_n)$ à partir du rang $5$. On peut donc appliquer le premier point du théorème de comparaison avec $u$ remplacée par $v$ et $v$ remplacée par $u$.

**Étape 2 — Appliquer le théorème.**
Comme $v_n\le u_n$ pour tout $n\ge 5$ et comme $(v_n)$ tend vers $+\infty$, la suite $(u_n)$ tend vers $+\infty$.

**Étape 3 — Éliminer les distracteurs.**
B et C sont faux : une suite tendant vers $+\infty$ ne converge pas vers un réel fini et ne tend pas vers $-\infty$. D est faux : le théorème s'applique précisément ici et permet de conclure.

> **Conclusion.** La bonne réponse est la proposition A : « elle tend vers $+\infty$ ».`,
    r`**Étape 1 — Écrire l'inégalité à résoudre.**
On cherche le plus petit entier $n$ tel que
$$2-n<-50.$$
Comme $u_n\le 2-n$, un tel rang donne $u_n<-50$.

**Étape 2 — Résoudre l'inéquation.**
On soustrait $2$ aux deux membres :
$$-n<-52.$$
En multipliant par $-1$, le sens de l'inégalité change :
$$n>52.$$

**Étape 3 — Déterminer le plus petit entier.**
Le plus petit entier strictement supérieur à $52$ est $53$. Pour $n=53$, on a $2-53=-51<-50$ ; pour $n=52$, on a $2-52=-50$, qui n'est pas strictement inférieur à $-50$.

> **Conclusion.** On a $n=\boxed{53}$.`,
    r`**Étape 1 — Vérifier les implications A et B.**
A : si $u_n\le v_n$ à partir d'un rang et si $u_n\to+\infty$, le premier point du théorème de comparaison donne $v_n\to+\infty$. A est vraie. B : si $u_n\le v_n$ et si $v_n\to-\infty$, le second point donne $u_n\to-\infty$. B est vraie.

**Étape 2 — Réfuter C et D.**
C : prenons $u_n=-n$ et $v_n=n$. On a bien $u_n\le v_n$ et $v_n\to+\infty$, mais $u_n\to-\infty$ et non vers $+\infty$. C est fausse. D : prenons $u_n=-n$ et $v_n=0$. On a $u_n\le v_n$ et $u_n\to-\infty$, mais $v_n$ reste égale à $0$ et ne tend pas vers $-\infty$. D est fausse.

**Étape 3 — Conclure.**
Les seules implications vraies sont A et B.

> **Conclusion.** La bonne réponse est la proposition A : « Si $u_n\to+\infty$, alors $v_n\to+\infty$. » et la proposition B : « Si $v_n\to-\infty$, alors $u_n\to-\infty$. ».`,
    r`**Étape 1 — Écrire l'inégalité demandée.**
On cherche le plus petit entier $n\ge 1$ tel que
$$3n-1>1000.$$
Comme $v_n\ge 3n-1$, un tel rang assure $v_n>1000$.

**Étape 2 — Résoudre l'inéquation.**
On ajoute $1$ puis on divise par $3$ :
$$3n>1001,\qquad n>\frac{1001}{3}=333{,}66\ldots$$
Le plus petit entier vérifiant cette condition est $334$.

**Étape 3 — Vérifier le seuil.**
Pour $n=333$, on a $3\times333-1=998\le1000$. Pour $n=334$, on a $3\times334-1=1001>1000$. Le rang $334$ est donc bien le plus petit rang convenable, et le théorème de comparaison donne alors $v_n\to+\infty$.

> **Conclusion.** On a $n=\boxed{334}$.`,
    r`**Étape 1 — Vérifier les hypothèses du théorème.**
On sait seulement que $u_n\le v_n$ à partir d'un certain rang et que $(v_n)$ converge vers $2$. Le théorème de comparaison ne s'applique que si la suite minorante tend vers $+\infty$ ou si la suite majorante tend vers $-\infty$.

**Étape 2 — Construire un contre-exemple.**
Posons $u_n=-n$ et $v_n=2$ pour tout $n$. On a bien $u_n\le v_n$ et $v_n\to2$. Pourtant $u_n\to-\infty$, donc $(u_n)$ ne converge pas.

**Étape 3 — Conclure.**
Une majoration par une suite convergente ne suffit pas à garantir la convergence de la suite minorée. La réponse est non.

> **Conclusion.** La réponse est « non » : avec $u_n=-n$ et $v_n=2$, on a $u_n\le v_n$ et $v_n\to2$, mais $(u_n)$ diverge vers $-\infty$.`,
    r`**Étape 1 — Examiner les deux conditions à réunir.**
Pour conclure $v_n>A$, il faut à la fois être à un rang où $u_n\le v_n$, donc $n\ge n_0$, et à un rang où $u_n>A$, donc $n\ge N_1$.

**Étape 2 — Prendre le plus grand des deux seuils.**
Les deux conditions sont réunies exactement lorsque $n$ est supérieur ou égal au plus grand des nombres $n_0$ et $N_1$, c'est-à-dire
$$N=\max(n_0,N_1).$$

**Étape 3 — Éliminer les distracteurs.**
A est insuffisant : pour $n\ge n_0$ seulement, on ne sait pas encore que $u_n>A$. C est faux : si $N=\min(n_0,N_1)$, l'une des deux conditions peut manquer. D n'a pas de sens général, car $N_1-n_0$ peut être négatif. Seule la proposition B convient.

> **Conclusion.** La bonne réponse est la proposition B : « $N=\max(n_0,N_1)$ ».`,
    r`**Étape 1 — Traduire les hypothèses en conditions sur $n$.**
La condition $n\ge n_0=15$ équivaut à $n\ge 15$. La condition « $u_n>A$ » est garantie pour $n\ge N_1=8$.

**Étape 2 — Garder le seuil le plus contraignant.**
Il faut que $n$ vérifie les deux conditions à la fois, donc $n\ge\max(15,8)$. Or
$$\max(15,8)=15.$$
Le plus petit entier $N$ convenable est donc $15$.

**Étape 3 — Vérifier.**
Pour $n=14$, la condition $n\ge n_0$ n'est pas vérifiée, même si $u_n>A$ est vrai. Pour $n=15$, on a bien $n\ge15$ et $n\ge8$. Le rang $15$ convient et c'est le plus petit possible.

> **Conclusion.** On a $N=\boxed{15}$.`,
    r`**Étape 1 — Écrire l'inégalité portant sur la minoration.**
On cherche le plus petit entier $n$ tel que
$$3n-3>100.$$

**Étape 2 — Résoudre l'inéquation.**
On ajoute $3$, puis on divise par $3$ :
$$3n>103,\qquad n>\frac{103}{3}=34{,}33\ldots$$
Le plus petit entier strictement supérieur à $34{,}33\ldots$ est $35$.

**Étape 3 — Vérifier et interpréter.**
Pour $n=34$, on a $3\times34-3=99\le100$. Pour $n=35$, on a $3\times35-3=102>100$. Comme $u_n\ge 3n-3$ pour tout $n\ge0$, on a $u_n>100$ pour tout $n\ge35$, et plus généralement $(u_n)$ tend vers $+\infty$ par comparaison avec $3n-3$.

> **Conclusion.** On a $n=\boxed{35}$.`,
    r`**Étape 1 — Écrire l'inégalité à résoudre.**
On cherche le plus petit entier $n\ge 1$ tel que
$$n^2-3n\ge n.$$

**Étape 2 — Factoriser.**
En retranchant $n$ aux deux membres :
$$n^2-4n\ge 0,\qquad n(n-4)\ge 0.$$
Comme $n\ge1>0$, cette inégalité équivaut à $n-4\ge0$, soit $n\ge4$.

**Étape 3 — Vérifier le seuil.**
Pour $n=3$, on a $u_3=9-9=0<3$. Pour $n=4$, on a $u_4=16-12=4\ge4$. Le plus petit entier convenable est donc $4$. Pour tout $n\ge4$, $u_n\ge n$, donc $(u_n)$ tend vers $+\infty$ par le théorème de comparaison.

> **Conclusion.** On a $n=\boxed{4}$.`,
    r`**Étape 1 — Rappeler le domaine d'application du théorème.**
Le théorème de comparaison donne une conclusion sur la suite majorante lorsque la suite minorante tend vers $+\infty$, ou sur la suite minorante lorsque la suite majorante tend vers $-\infty$. Une limite égale à $-\infty$ pour la suite minorante ne permet rien.

**Étape 2 — Construire un contre-exemple.**
Posons $u_n=-n$ et $v_n=1$ pour tout $n$. On a $u_n\le v_n$ à partir du rang $1$ et $u_n\to-\infty$. Or $(v_n)$ est constante égale à $1$ et ne tend pas vers $-\infty$.

**Étape 3 — Conclure.**
La condition $u_n\to-\infty$ ne permet pas de conclure sur $(v_n)$. La réponse est non.

> **Conclusion.** La réponse est « non » : avec $u_n=-n$ et $v_n=1$, on a $u_n\le v_n$ et $u_n\to-\infty$, mais $v_n\to1$ et non vers $-\infty$.`,
    r`**Étape 1 — Vérifier A et B.**
A : pour tout $n\ge0$, $(-1)^n\ge-1$, donc $u_n=n+(-1)^n\ge n-1$. A est vraie. B : pour tout $n\ge0$, $(-1)^n\le1$, donc $u_n\le n+1$. B est vraie.

**Étape 2 — Vérifier C et réfuter D.**
C : on sait que $u_n\ge n-1$ et que $n-1\to+\infty$. Par le théorème de comparaison, $u_n\to+\infty$. C est vraie. D : comme $u_n\ge n-1$ et que $n-1$ devient arbitrairement grand, la suite $(u_n)$ n'est pas majorée. D est fausse.

**Étape 3 — Conclure.**
Les propositions vraies sont A, B et C.

> **Conclusion.** La bonne réponse est la proposition A : « Pour tout $n\ge 0$, $u_n\ge n-1$. », la proposition B : « Pour tout $n\ge 0$, $u_n\le n+1$. » et la proposition C : « $(u_n)$ tend vers $+\infty$. ».`,
    r`**Étape 1 — Minorer la production.**
Pour tout $n\ge1$, on a $(-1)^n\ge-1$, donc
$$p_n=2n+5+(-1)^n\ge 2n+5-1=2n+4.$$

**Étape 2 — Appliquer le théorème de comparaison.**
La suite $(2n+4)$ tend vers $+\infty$ car $2n+4$ devient arbitrairement grand lorsque $n$ tend vers $+\infty$. Comme $p_n\ge 2n+4$ pour tout $n\ge1$, le premier point du théorème de comparaison donne $p_n\to+\infty$.

**Étape 3 — Éliminer les distracteurs.**
A est faux : la suite n'est pas bornée et ne peut pas converger vers $5$. B est faux : $p_n\ge2n+4$ montre qu'elle n'est pas majorée. D est faux : la minoration permet précisément de conclure. Seule la proposition C convient.

> **Conclusion.** La bonne réponse est la proposition C : « elle tend vers $+\infty$ ».`,
    r`**Étape 1 — Écrire l'inégalité à résoudre.**
Pour $m=6$, on cherche le plus petit entier $n\ge1$ tel que
$$n^2-6n+1\ge n.$$

**Étape 2 — Résoudre dans $\mathbb{R}$.**
En retranchant $n$ :
$$n^2-7n+1\ge0.$$
Le discriminant est $\Delta=49-4=45$, de racines
$$n_1=\frac{7-\sqrt{45}}{2}\approx0{,}146,\qquad n_2=\frac{7+\sqrt{45}}{2}\approx6{,}854.$$
Le trinôme est positif à l'extérieur des racines, donc pour $n\le0{,}146$ ou $n\ge6{,}854$.

**Étape 3 — Déterminer le plus petit entier.**
Parmi les entiers $n\ge1$, le plus petit vérifiant $n\ge6{,}854$ est $n=7$. On vérifie : $u_7=49-42+1=8\ge7$, tandis que $u_6=36-36+1=1<6$. Pour tout $n\ge7$, $u_n\ge n$, donc $u_n\to+\infty$ par comparaison.

> **Conclusion.** On a $n=\boxed{7}$.`,
    r`**Étape 1 — Rappeler l'hypothèse exacte du théorème.**
Le théorème de comparaison exige qu'il existe un entier $n_0$ tel que l'inégalité $u_n\le v_n$ soit vraie pour tout $n\ge n_0$, c'est-à-dire à partir d'un certain rang.

**Étape 2 — Montrer que « une infinité de rangs » ne suffit pas.**
Posons $u_n=2n$ pour $n$ pair et $u_n=0$ pour $n$ impair, puis $v_n=n$. L'inégalité $u_n\le v_n$ est vraie pour tous les rangs impairs, donc pour une infinité de rangs. Elle est fausse pour $n$ pair non nul. Or $(u_n)$ ne converge pas : ses termes pairs tendent vers $+\infty$ et ses termes impairs valent $0$.

**Étape 3 — Conclure.**
On ne peut pas appliquer le théorème sans qu'il existe un rang à partir duquel l'inégalité vaut pour tout $n$. La réponse est non.

> **Conclusion.** La réponse est « non » : le théorème exige que $u_n\le v_n$ pour tout $n\ge n_0$, et non seulement pour une infinité de rangs.`,
    r`**Étape 1 — Utiliser les deux hypothèses.**
Pour tout $n\ge N_2$, on a $v_n<B$. Pour tout $n\ge n_0$, on a $u_n\le v_n$. Donc, pour $n\ge\max(n_0,N_2)$, les deux inégalités sont vraies simultanément.

**Étape 2 — Combiner les inégalités.**
Pour $n\ge\max(n_0,N_2)$ :
$$u_n\le v_n<B,$$
donc $u_n<B$, et en particulier $u_n\le B$.

**Étape 3 — Éliminer les distracteurs.**
A et C vont dans le sens contraire de l'inégalité obtenue. D contredit l'hypothèse $v_n<B$ pour $n\ge N_2$. Seule la proposition B traduit correctement la double inégalité. On en déduit que $u_n\to-\infty$.

> **Conclusion.** La bonne réponse est la proposition B : « $u_n\le B$ ».`,
    r`**Étape 1 — Vérifier A et B.**
A : si $(v_n)$ est majorée, il existe $M$ tel que $v_n\le M$ pour tout $n$. Comme $u_n\le v_n$ à partir de $n_0$, on a $u_n\le M$ pour tout $n\ge n_0$, donc $(u_n)$ est majorée. A est vraie. B : si $(u_n)$ est minorée par $m$, alors $v_n\ge u_n\ge m$ à partir de $n_0$, donc $(v_n)$ est minorée. B est vraie.

**Étape 2 — Réfuter C et D.**
C : avec $u_n=-n$ et $v_n=0$, on a $u_n\le v_n$ et $u_n\to-\infty$, mais $v_n\to0$ et non vers $+\infty$. C est fausse. D : avec $v_n=n$ et $u_n=0$, on a $u_n\le v_n$ et $v_n\to+\infty$, mais $u_n\to0$ et non vers $+\infty$. D est fausse.

**Étape 3 — Conclure.**
Les propositions vraies sont A et B.

> **Conclusion.** La bonne réponse est la proposition A : « Si $(v_n)$ est majorée, alors $(u_n)$ est majorée. » et la proposition B : « Si $(u_n)$ est minorée, alors $(v_n)$ est minorée. ».`,
    r`**Étape 1 — Écrire l'inégalité à résoudre.**
On cherche le plus petit entier $n\ge0$ tel que
$$n^2-4n+3>500.$$

**Étape 2 — Mettre sous forme canonique.**
On remarque que $n^2-4n+3=(n-2)^2-1$. L'inégalité devient
$$(n-2)^2-1>500,\qquad (n-2)^2>501.$$
Or $22^2=484<501<529=23^2$. Comme $n\ge0$, le nombre $n-2$ peut être négatif seulement pour $n=0,1,2$, cas pour lesquels $(n-2)^2\le4$. Pour $n\ge3$, la condition équivaut donc à $n-2\ge23$, soit $n\ge25$.

**Étape 3 — Vérifier le seuil.**
Pour $n=24$ : $24^2-4\times24+3=576-96+3=483\le500$. Pour $n=25$ : $625-100+3=528>500$. Le plus petit entier convenable est donc $25$. Comme $u_n\ge n^2-4n+3>500$ pour tout $n\ge25$, le théorème de comparaison donne $u_n\to+\infty$.

> **Conclusion.** On a $n=\boxed{25}$.`,
  ],
  "tle-suites-limites-p6-s1": [
    r`**Étape 1 — Identifier les deux bornes.**
Posons $a_n=1-\dfrac1n$ et $b_n=1+\dfrac1n$. L'énoncé donne $a_n\le u_n\le b_n$ pour tout $n\ge1$.

**Étape 2 — Calculer les limites des bornes.**
Comme $\dfrac1n\to0$, on a
$$\lim a_n=1-0=1\qquad\text{et}\qquad\lim b_n=1+0=1.$$
Les deux bornes convergent vers le même réel $L=1$.

**Étape 3 — Appliquer le théorème des gendarmes.**
Le théorème des gendarmes permet de conclure que $\lim u_n=1$. A $0$ n'est la limite d'aucune des bornes. C est impossible car $(u_n)$ reste entre deux suites convergentes. D est faux car les hypothèses du théorème sont bien réunies.

> **Conclusion.** La bonne réponse est la proposition A : « $1$ ».`,
    r`**Étape 1 — Simplifier la borne inférieure.**
On écrit
$$\frac{2n-1}{n+1}=\frac{2(n+1)-3}{n+1}=2-\frac{3}{n+1}.$$
Comme $\dfrac{3}{n+1}\to0$, cette borne tend vers $2$.

**Étape 2 — Simplifier la borne supérieure.**
De même,
$$\frac{2n+5}{n+1}=\frac{2(n+1)+3}{n+1}=2+\frac{3}{n+1},$$
qui tend aussi vers $2$.

**Étape 3 — Conclure par les gendarmes.**
Les deux bornes convergent vers $2$ et encadrent $u_n$ pour tout $n\ge0$. D'après le théorème des gendarmes, $(u_n)$ converge vers $2$.

> **Conclusion.** On a $\lim u_n=\boxed{2}$.`,
    r`**Étape 1 — Énoncer le théorème des gendarmes.**
Si $a_n\le u_n\le b_n$ à partir d'un certain rang et si $(a_n)$ et $(b_n)$ convergent vers le même réel $L$, alors $(u_n)$ converge vers $L$.

**Étape 2 — Appliquer aux données.**
Ici l'encadrement est supposé valable à partir d'un certain rang et les deux bornes ont la même limite $L$. Toutes les hypothèses sont réunies.

**Étape 3 — Conclure.**
Le théorème donne donc $\lim u_n=L$. La réponse est $L$.

> **Conclusion.** La réponse est « L » : si $a_n\le u_n\le b_n$ et si $(a_n)$ et $(b_n)$ convergent vers le même réel $L$, alors $\lim u_n=L$.`,
    r`**Étape 1 — Comparer les limites des bornes.**
Ici $a_n\to0$ et $b_n\to1$. Les deux bornes ne convergent pas vers le même réel : le théorème des gendarmes ne s'applique pas directement.

**Étape 2 — Chercher un contre-exemple.**
Prenons $a_n=-\dfrac1n$ et $b_n=1+\dfrac1n$. Alors $a_n\to0$ et $b_n\to1$. Posons $u_n=\dfrac{1+(-1)^n}{2}$ : pour $n$ pair, $u_n=1$ ; pour $n$ impair, $u_n=0$. On a bien $a_n\le0\le u_n\le1\le b_n$ pour tout $n\ge1$, mais la suite $(u_n)$ alterne entre $0$ et $1$ et n'a pas de limite.

**Étape 3 — Éliminer les distracteurs.**
A et B sont faux puisque le contre-exemple ne converge ni vers $0$ ni vers $1$. D est faux car $u_n\le b_n\le2$ pour $n\ge1$, donc $(u_n)$ est majorée et ne tend pas vers $+\infty$. Seule la proposition C convient.

> **Conclusion.** La bonne réponse est la proposition C : « on ne peut pas conclure que $(u_n)$ converge ».`,
    r`**Étape 1 — Calculer la limite des deux bornes.**
On a $a_n=3-\dfrac1n$ et $b_n=3+\dfrac2n$. Comme $\dfrac1n\to0$ et $\dfrac2n\to0$ :
$$\lim a_n=3\qquad\text{et}\qquad\lim b_n=3.$$

**Étape 2 — Vérifier l'encadrement.**
L'énoncé donne $a_n\le u_n\le b_n$ pour tout $n\ge1$. Les hypothèses du théorème des gendarmes sont donc satisfaites, avec la même limite $3$ pour les deux bornes.

**Étape 3 — Conclure.**
Le théorème des gendarmes donne $\lim u_n=3$.

> **Conclusion.** On a $\lim u_n=\boxed{3}$.`,
    r`**Étape 1 — Vérifier A et B.**
A : le théorème des gendarmes exige que l'encadrement $a_n\le u_n\le b_n$ soit vrai pour tout $n$ à partir d'un certain rang $n_0$. A est vraie. B : les deux suites $(a_n)$ et $(b_n)$ doivent converger vers le même réel fini $L$. B est vraie.

**Étape 2 — Réfuter C et D.**
C : la suite $(u_n)$ n'a pas besoin d'être monotone ; par exemple, $u_n=\dfrac{1+(-1)^n}{2}$ est encadrée par $-\dfrac1n$ et $1+\dfrac1n$ et n'est pas monotone. C est fausse. D : si $a_n\to0$ et $b_n\to1$, les bornes n'ont pas la même limite et le théorème ne s'applique pas. D est fausse.

**Étape 3 — Conclure.**
Les seules affirmations vraies sont A et B.

> **Conclusion.** La bonne réponse est la proposition A : « Il faut $a_n\le u_n\le b_n$ pour tout $n\ge n_0$. » et la proposition B : « $(a_n)$ et $(b_n)$ doivent avoir la même limite finie. ».`,
    r`**Étape 1 — Identifier les bornes.**
Pour tout $n\ge1$, on a $\dfrac1n\le u_n\le\dfrac3n$. Posons $a_n=\dfrac1n$ et $b_n=\dfrac3n$.

**Étape 2 — Calculer leurs limites.**
Comme $\dfrac1n\to0$, on a
$$\lim a_n=0\qquad\text{et}\qquad\lim b_n=3\lim\frac1n=0.$$
Les deux bornes convergent vers $0$.

**Étape 3 — Appliquer le théorème des gendarmes.**
Les hypothèses sont réunies avec $L=0$, donc $\lim u_n=0$.

> **Conclusion.** On a $\lim u_n=\boxed{0}$.`,
    r`**Étape 1 — Analyser les hypothèses.**
On donne $a_n\le u_n\le b_n$ à partir d'un certain rang, $a_n\to0$ et $b_n\to1$. Les bornes ont des limites différentes.

**Étape 2 — Construire un contre-exemple.**
Prenons $a_n=-\dfrac1n$, $b_n=1+\dfrac1n$ et $u_n=\dfrac{1+(-1)^n}{2}$. Pour $n$ pair, $u_n=1$ ; pour $n$ impair, $u_n=0$. On a bien $a_n\le u_n\le b_n$ pour tout $n\ge1$, mais $(u_n)$ oscille entre $0$ et $1$ et ne converge pas.

**Étape 3 — Conclure.**
L'existence d'un contre-exemple montre qu'on ne peut pas conclure à la convergence. La réponse est non.

> **Conclusion.** La réponse est « non » : avec $a_n=-\dfrac1n$, $u_n=\dfrac{1+(-1)^n}{2}$ et $b_n=1+\dfrac1n$, l'encadrement est vérifié mais $(u_n)$ diverge.`,
    r`**Étape 1 — Traduire les deux hypothèses de proximité.**
Pour $n\ge N_1$, $|a_n-L|<\varepsilon$ équivaut à $L-\varepsilon<a_n<L+\varepsilon$. Pour $n\ge N_2$, $|b_n-L|<\varepsilon$ équivaut à $L-\varepsilon<b_n<L+\varepsilon$.

**Étape 2 — Combiner avec l'encadrement.**
Pour $n\ge\max(n_0,N_1,N_2)$, on a à la fois $a_n\le u_n\le b_n$ et les deux encadrements précédents. En particulier $L-\varepsilon<a_n$ et $b_n<L+\varepsilon$, donc
$$L-\varepsilon<a_n\le u_n\le b_n<L+\varepsilon.$$

**Étape 3 — Éliminer les distracteurs.**
B inverse les bornes de l'intervalle autour de $L$. C contredit $|a_n-L|<\varepsilon$ et $|b_n-L|<\varepsilon$. D est faux car $u_n<b_n<L+\varepsilon$. Seule la proposition A convient et elle donne bien $|u_n-L|<\varepsilon$.

> **Conclusion.** La bonne réponse est la proposition A : « $L-\varepsilon<a_n\le u_n\le b_n<L+\varepsilon$ ».`,
    r`**Étape 1 — Lister les trois conditions.**
Pour appliquer la démonstration, il faut être simultanément à un rang où $a_n\le u_n\le b_n$ (soit $n\ge n_0=3$), où $|a_n-L|<\varepsilon$ (soit $n\ge N_1=8$) et où $|b_n-L|<\varepsilon$ (soit $n\ge N_2=5$).

**Étape 2 — Prendre le plus grand des trois seuils.**
Les trois conditions sont réunies lorsque $n\ge\max(3,8,5)$. On calcule
$$\max(3,8,5)=8.$$

**Étape 3 — Vérifier.**
Pour $n=8$, on a bien $n\ge3$, $n\ge8$ et $n\ge5$. Pour $n=7$, la condition $n\ge8$ n'est pas satisfaite. Le plus petit entier convenable est donc $8$.

> **Conclusion.** On a $N=\boxed{8}$.`,
    r`**Étape 1 — Réécrire $u_n$ en isolant $2$.**
On a
$$u_n=\frac{2n+(-1)^n}{n+1}=\frac{2(n+1)+((-1)^n-2)}{n+1}=2+\frac{(-1)^n-2}{n+1}.$$

**Étape 2 — Encadrer le terme $(-1)^n-2$.**
Pour tout $n\ge0$, on a $-1\le(-1)^n\le1$, donc en retranchant $2$ :
$$-3\le(-1)^n-2\le-1.$$
Comme $n+1>0$, on divise par $n+1$ sans changer le sens :
$$-\frac{3}{n+1}\le\frac{(-1)^n-2}{n+1}\le-\frac{1}{n+1}.$$
En ajoutant $2$ :
$$2-\frac{3}{n+1}\le u_n\le2-\frac{1}{n+1}.$$

**Étape 3 — Éliminer les distracteurs.**
A est faux car $u_n<2$ pour $n\ge1$. B est faux car pour $n=1$, $u_1=\dfrac{2-1}{2}=\dfrac12$ tandis que $2-\dfrac{1}{2}=\dfrac32$. D est faux car pour $n=0$, $u_0=1$ et $2-\dfrac{3}{1}=-1$. Seule la proposition C convient.

> **Conclusion.** La bonne réponse est la proposition C : « $2-\dfrac{3}{n+1}\le u_n\le2-\dfrac{1}{n+1}$ ».`,
    r`**Étape 1 — Encadrer le terme $(-1)^n$.**
Pour tout $n\ge0$, $-1\le(-1)^n\le1$. En ajoutant $2n^2$ puis en divisant par $n^2+1>0$ :
$$\frac{2n^2-1}{n^2+1}\le u_n\le\frac{2n^2+1}{n^2+1}.$$

**Étape 2 — Calculer la limite des bornes.**
Pour la borne de gauche,
$$\frac{2n^2-1}{n^2+1}=\frac{2-\dfrac{1}{n^2}}{1+\dfrac{1}{n^2}}\longrightarrow2.$$
De même, $\dfrac{2n^2+1}{n^2+1}=\dfrac{2+\dfrac{1}{n^2}}{1+\dfrac{1}{n^2}}\to2$.

**Étape 3 — Conclure.**
Les deux bornes convergent vers $2$. D'après le théorème des gendarmes, $\lim u_n=2$.

> **Conclusion.** On a $\lim u_n=\boxed{2}$.`,
    r`**Étape 1 — Utiliser le théorème des gendarmes.**
Comme $a_n\le u_n\le b_n$ à partir d'un certain rang et que $a_n\to2$, $b_n\to2$, le théorème des gendarmes donne $\lim u_n=2$. La suite $(u_n)$ est donc convergente.

**Étape 2 — Utiliser le lien convergence et borne.**
Toute suite convergente est bornée : si $u_n\to2$, il existe un rang $N$ tel que $u_n\in[1\,;\,3]$ pour tout $n\ge N$, et les valeurs des rangs $0$ à $N-1$ sont en nombre fini. Donc $(u_n)$ est bornée.

**Étape 3 — Conclure.**
La suite $(u_n)$ est nécessairement bornée. La réponse est oui.

> **Conclusion.** La réponse est « oui » : les gendarmes donnent $u_n\to2$, et toute suite convergente est bornée.`,
    r`**Étape 1 — Vérifier A et B.**
A : $1-\dfrac1n\to1$ et $1+\dfrac1n\to1$ ; les deux bornes ont la même limite $1$, donc les gendarmes s'appliquent. A convient. B : $-\dfrac1n\to0$ et $\dfrac1n\to0$ ; les deux bornes ont la même limite $0$, donc les gendarmes s'appliquent. B convient.

**Étape 2 — Réfuter C et D.**
C : les bornes $0$ et $1$ sont constantes mais ont des limites différentes ($0$ et $1$). Le théorème ne s'applique pas. C ne convient pas. D : les bornes $-n$ et $n$ tendent respectivement vers $-\infty$ et $+\infty$ ; il n'y a pas de limite finie commune. D ne convient pas.

**Étape 3 — Conclure.**
Les situations utilisables sont A et B.

> **Conclusion.** La bonne réponse est la proposition A : « $1-\dfrac{1}{n}\le u_n\le 1+\dfrac{1}{n}$ pour tout $n\ge1$. » et la proposition B : « $-\dfrac{1}{n}\le u_n\le \dfrac{1}{n}$ pour tout $n\ge1$. ».`,
    r`**Étape 1 — Simplifier l'expression de $u_n$.**
On a
$$u_n=\frac{3n+(-1)^n}{n}=3+\frac{(-1)^n}{n}.$$
Comme $-1\le(-1)^n\le1$ et $n>0$, on obtient
$$3-\frac1n\le u_n\le3+\frac1n.$$

**Étape 2 — Appliquer le théorème des gendarmes.**
Les deux bornes $3-\dfrac1n$ et $3+\dfrac1n$ convergent vers $3$ lorsque $n\to+\infty$. Encadrée par deux suites de même limite $3$, la suite $(u_n)$ converge vers $3$.

**Étape 3 — Éliminer les distracteurs.**
A est faux car $u_n\ge3-\dfrac1n\ge2$ pour $n\ge1$. C est faux car $(u_n)$ est encadrée, donc ne tend pas vers $+\infty$. D est faux puisque la limite $3$ existe. Seule la proposition B convient.

> **Conclusion.** La bonne réponse est la proposition B : « $(u_n)$ converge vers $3$ ».`,
    r`**Étape 1 — Encadrer le terme $(-1)^n n$.**
Pour tout $n\ge1$, on a $-n\le(-1)^n n\le n$. En ajoutant $n^2$ et en divisant par $n^2+1>0$ :
$$\frac{n^2-n}{n^2+1}\le u_n\le\frac{n^2+n}{n^2+1}.$$

**Étape 2 — Calculer la limite des bornes.**
En divisant numérateur et dénominateur par $n^2$ :
$$\frac{n^2-n}{n^2+1}=\frac{1-\dfrac1n}{1+\dfrac{1}{n^2}}\longrightarrow1,\qquad \frac{n^2+n}{n^2+1}=\frac{1+\dfrac1n}{1+\dfrac{1}{n^2}}\longrightarrow1.$$

**Étape 3 — Conclure par les gendarmes.**
Les deux bornes convergent vers $1$, donc $\lim u_n=1$ par le théorème des gendarmes.

> **Conclusion.** On a $\lim u_n=\boxed{1}$.`,
    r`**Étape 1 — Rappeler l'hypothèse du théorème.**
Le théorème des gendarmes exige qu'il existe un entier $n_0$ tel que l'encadrement $a_n\le u_n\le b_n$ soit vrai pour tout $n\ge n_0$, c'est-à-dire à partir d'un certain rang.

**Étape 2 — Montrer que cela ne suffit pas sur une infinité de rangs.**
Considérons $u_n=(-1)^n n$, $a_n=-n$ et $b_n=n$. L'encadrement $-n\le(-1)^n n\le n$ est vrai pour tout $n$, mais on peut aussi imaginer qu'il ne soit vrai que sur les rangs pairs. Plus simplement, une inégalité valable seulement pour une infinité de rangs ne permet pas de contrôler $u_n$ sur tous les rangs assez grands : les rangs où l'encadrement manque peuvent porter des valeurs arbitrairement grandes.

**Étape 3 — Conclure.**
Sans encadrement valable pour tout $n$ à partir d'un rang, le théorème des gendarmes ne s'applique pas. La réponse est non.

> **Conclusion.** La réponse est « non » : le théorème des gendarmes exige un encadrement valable pour tout $n\ge n_0$, et non seulement sur une infinité de rangs.`,
    r`**Étape 1 — Encadrer le terme $(-1)^n$.**
Pour tout $n\ge1$, $-1\le(-1)^n\le1$. En ajoutant $n^2$ puis en divisant par $n^2+n>0$ :
$$\frac{n^2-1}{n^2+n}\le u_n\le\frac{n^2+1}{n^2+n}.$$

**Étape 2 — Calculer la limite des bornes.**
On divise numérateur et dénominateur par $n^2$ :
$$\frac{n^2-1}{n^2+n}=\frac{1-\dfrac{1}{n^2}}{1+\dfrac1n}\longrightarrow1,\qquad \frac{n^2+1}{n^2+n}=\frac{1+\dfrac{1}{n^2}}{1+\dfrac1n}\longrightarrow1.$$

**Étape 3 — Conclure.**
Les deux bornes convergent vers $1$. Par le théorème des gendarmes, $\lim u_n=1$.

> **Conclusion.** On a $\lim u_n=\boxed{1}$.`,
    r`**Étape 1 — Vérifier A et B.**
Pour tout $n\ge0$, on a $u_n=\dfrac{n+(-1)^n}{n+1}=\dfrac{(n+1)+((-1)^n-1)}{n+1}=1+\dfrac{(-1)^n-1}{n+1}$. Comme $-1\le(-1)^n\le1$, on a $-2\le(-1)^n-1\le0$, donc $1-\dfrac{2}{n+1}\le u_n\le1$. A est vraie. Les deux bornes $1-\dfrac{2}{n+1}$ et $1$ tendent vers $1$, donc $\lim u_n=1$ par les gendarmes. B est vraie.

**Étape 2 — Réfuter C et D.**
C : pour $n=3$, $u_3=\dfrac{3-1}{4}=\dfrac12<1$. C est fausse. D : la limite vaut $1$ et non $0$. D est fausse.

**Étape 3 — Conclure.**
Les propositions vraies sont A et B.

> **Conclusion.** La bonne réponse est la proposition A : « Pour tout $n\ge0$, $1-\dfrac{2}{n+1}\le u_n\le1$. » et la proposition B : « $\lim u_n=1$. ».`,
    r`**Étape 1 — Traduire l'appartenance à l'intervalle.**
L'intervalle $\left[2-\dfrac1n\,;\,2+\dfrac1n\right]$ est entièrement contenu dans $]1{,}9\,;\,2{,}1[$ si et seulement si ses deux extrémités vérifient
$$2-\frac1n>1{,}9\qquad\text{et}\qquad2+\frac1n<2{,}1.$$

**Étape 2 — Résoudre les deux inéquations.**
La première donne $-\dfrac1n>-0{,}1$, soit $\dfrac1n<0{,}1$, donc $n>10$. La seconde donne $\dfrac1n<0{,}1$, soit également $n>10$. Les deux conditions équivalent donc à $n>10$.

**Étape 3 — Vérifier le seuil.**
Le plus petit entier strictement supérieur à $10$ est $n=11$. Pour $n=10$, les extrémités valent $1{,}9$ et $2{,}1$, qui n'appartiennent pas à l'intervalle ouvert. Pour $n=11$, les extrémités sont $2-\dfrac1{11}\approx1{,}909$ et $2+\dfrac1{11}\approx2{,}091$, toutes deux dans $]1{,}9\,;\,2{,}1[$.

> **Conclusion.** On a $n=\boxed{11}$.`,
  ],
  "tle-suites-limites-p6-s2": [
    r`**Étape 1 — Identifier $L$ et $v_n$.**
On a $\lvert u_n-3\rvert\le\dfrac1n$ pour tout $n\ge1$. Posons $L=3$ et $v_n=\dfrac1n$.

**Étape 2 — Vérifier les hypothèses du corollaire.**
La suite $(v_n)$ est positive pour tout $n\ge1$ et $\lim v_n=0$. L'inégalité $\lvert u_n-L\rvert\le v_n$ est vraie à partir du rang $1$.

**Étape 3 — Conclure et éliminer les distracteurs.**
Le corollaire donne $\lim u_n=L=3$. A $0$ et C $1$ ne sont pas la valeur $L$ de l'encadrement. D est faux car le corollaire s'applique précisément ici. Seule la proposition B convient.

> **Conclusion.** La bonne réponse est la proposition B : « $3$ ».`,
    r`**Étape 1 — Reconnaître la forme du corollaire.**
L'inégalité $\lvert u_n-5\rvert\le\dfrac2n$ est du type $\lvert u_n-L\rvert\le v_n$ avec $L=5$ et $v_n=\dfrac2n$.

**Étape 2 — Vérifier que $v_n$ est positive et tend vers $0$.**
Pour tout $n\ge1$, $\dfrac2n>0$, donc $v_n\ge0$. De plus, $\dfrac2n\to0$ lorsque $n\to+\infty$.

**Étape 3 — Appliquer le corollaire.**
Le corollaire (encadrement par la valeur absolue) donne directement $\lim u_n=5$.

> **Conclusion.** On a $\lim u_n=\boxed{5}$.`,
    r`**Étape 1 — Traduire l'inégalité en encadrement.**
L'inégalité $\lvert u_n-L\rvert\le v_n$ signifie que la distance entre $u_n$ et $L$ est au plus $v_n$. Elle équivaut à
$$L-v_n\le u_n\le L+v_n.$$

**Étape 2 — Étudier les deux bornes.**
Comme $v_n\to0$, on a $L-v_n\to L$ et $L+v_n\to L$. Les deux bornes convergent donc vers le même réel $L$.

**Étape 3 — Appliquer le théorème des gendarmes.**
La suite $(u_n)$ est encadrée par deux suites qui convergent vers $L$. Par le théorème des gendarmes, $(u_n)$ converge vers $L$. La réponse est oui.

> **Conclusion.** La réponse est « oui » : si $\lvert u_n-L\rvert\le v_n$ avec $v_n\ge0$ et $v_n\to0$, alors $L-v_n\le u_n\le L+v_n$ et les gendarmes donnent $u_n\to L$.`,
    r`**Étape 1 — Calculer $\lvert u_n\rvert$.**
Pour tout $n\ge1$,
$$\left\lvert\frac{(-1)^n}{n}\right\rvert=\frac{1}{n}.$$
On a donc $\lvert u_n-0\rvert\le\dfrac1n$ avec $L=0$ et $v_n=\dfrac1n$.

**Étape 2 — Vérifier les hypothèses.**
La suite $v_n=\dfrac1n$ est positive et tend vers $0$. Le corollaire s'applique avec $L=0$.

**Étape 3 — Éliminer les distracteurs.**
B $1$ et C $-1$ ne correspondent pas à la limite : la suite alterne des valeurs positives et négatives de plus en plus proches de $0$. D est faux car la suite converge bien. Seule la proposition A convient.

> **Conclusion.** La bonne réponse est la proposition A : « $0$ ».`,
    r`**Étape 1 — Faire apparaître $u_n-2$.**
On a
$$u_n-2=\frac{(-1)^n}{n}.$$

**Étape 2 — Majorer la valeur absolue.**
Pour tout $n\ge1$,
$$\lvert u_n-2\rvert=\frac{1}{n}.$$
On reconnaît la forme $\lvert u_n-L\rvert\le v_n$ avec $L=2$ et $v_n=\dfrac1n\ge0$.

**Étape 3 — Appliquer le corollaire.**
Comme $v_n=\dfrac1n$ est positif et tend vers $0$, le corollaire donne $\lim u_n=2$. On peut aussi vérifier que $u_n$ reste dans l'intervalle $\left[2-\dfrac1n\,;\,2+\dfrac1n\right]$, dont les deux bornes tendent vers $2$.

> **Conclusion.** On a $\lim u_n=\boxed{2}$.`,
    r`**Étape 1 — Vérifier A et B.**
A : le corollaire s'applique avec une suite $(v_n)$ positive qui tend vers $0$ ; c'est l'hypothèse sur la suite majorante. A est nécessaire. B : la limite de $(v_n)$ doit être nulle pour que les deux bornes $L-v_n$ et $L+v_n$ tendent vers $L$. B est nécessaire.

**Étape 2 — Réfuter C et D.**
C : le corollaire ne demande aucune monotonie pour $(u_n)$. Par exemple $u_n=\dfrac{(-1)^n}{n}$ vérifie $\lvert u_n\rvert\le\dfrac1n$ et n'est pas croissante. C n'est pas nécessaire. D : le réel $L$ peut être quelconque ; le corollaire fonctionne pour toute limite $L$. D n'est pas nécessaire.

**Étape 3 — Conclure.**
Les conditions nécessaires sont A et B.

> **Conclusion.** La bonne réponse est la proposition A : « $v_n\ge0$ à partir d'un certain rang. » et la proposition B : « $v_n\to0$. ».`,
    r`**Étape 1 — Écrire l'inéquation à résoudre.**
On cherche le plus petit entier $n\ge1$ tel que
$$\frac{1}{n^2}\le0{,}01.$$

**Étape 2 — Résoudre.**
Comme $n>0$ et $0{,}01=\dfrac{1}{100}$, l'inéquation équivaut à
$$n^2\ge100,\qquad\text{soit}\qquad n\ge10.$$

**Étape 3 — Vérifier le seuil.**
Pour $n=9$, $\dfrac{1}{81}\approx0{,}0123>0{,}01$. Pour $n=10$, $\dfrac{1}{100}=0{,}01\le0{,}01$. Le plus petit entier convenable est donc $10$.

> **Conclusion.** On a $n=\boxed{10}$.`,
    r`**Étape 1 — Rappeler le rôle de la limite de $(v_n)$.**
Le corollaire exige que $(v_n)$ tende vers $0$, afin que les bornes $L-v_n$ et $L+v_n$ tendent toutes deux vers $L$ et que l'on puisse appliquer les gendarmes.

**Étape 2 — Construire un contre-exemple.**
Ici $v_n\to3$ et non vers $0$. Prenons $v_n=3$ pour tout $n$ et $u_n=4$ pour tout $n$. Alors $\lvert u_n-2\rvert=\lvert4-2\rvert=2\le3=v_n$ pour tout $n\ge1$, mais $(u_n)$ converge vers $4$ et non vers $2$.

**Étape 3 — Conclure.**
L'hypothèse $v_n\to0$ est indispensable : avec $v_n\to3$, on ne peut pas conclure. La réponse est non.

> **Conclusion.** La réponse est « non » : avec $v_n=3$ et $u_n=4$, on a $\lvert u_n-2\rvert\le v_n$ mais $u_n\to4\ne2$.`,
    r`**Étape 1 — Calculer $u_n-2$.**
Pour tout $n\ge0$,
$$u_n-2=\frac{2n+(-1)^n-2(n+1)}{n+1}=\frac{(-1)^n-2}{n+1}.$$

**Étape 2 — Majorer la valeur absolue.**
Comme $(-1)^n\in\{-1\,;\,1\}$, on a $(-1)^n-2\in\{-3\,;\,-1\}$, donc $\lvert(-1)^n-2\rvert\le3$. Ainsi
$$\lvert u_n-2\rvert\le\frac{3}{n+1}.$$

**Étape 3 — Appliquer le corollaire et éliminer les distracteurs.**
On a $v_n=\dfrac{3}{n+1}\ge0$ et $v_n\to0$, donc $u_n\to2$. A $0$, B $1$ et D $+\infty$ ne correspondent pas à cette limite. Seule la proposition C convient.

> **Conclusion.** La bonne réponse est la proposition C : « $2$ ».`,
    r`**Étape 1 — Calculer $u_n-3$.**
Pour tout $n\ge0$,
$$u_n-3=\frac{3n+(-1)^n-3(n+1)}{n+1}=\frac{(-1)^n-3}{n+1}.$$

**Étape 2 — Majorer.**
Pour tout $n\ge0$, $\lvert(-1)^n-3\rvert\le4$ (le pire cas est $(-1)^n=1$, qui donne $\lvert1-3\rvert=2$, et $(-1)^n=-1$ donne $\lvert-1-3\rvert=4$). Donc
$$\lvert u_n-3\rvert\le\frac{4}{n+1}.$$

**Étape 3 — Conclure.**
La suite $v_n=\dfrac{4}{n+1}$ est positive et tend vers $0$. Le corollaire donne $\lim u_n=3$.

> **Conclusion.** On a $\lim u_n=\boxed{3}$.`,
    r`**Étape 1 — Résoudre l'inéquation $\frac{1}{n^2}\le0{,}001$.**
Comme $0{,}001=\dfrac{1}{1000}$ et $n>0$, l'inéquation équivaut à
$$n^2\ge1000.$$

**Étape 2 — Encadrer $\sqrt{1000}$.**
On a $31^2=961<1000$ et $32^2=1024\ge1000$. Donc $\sqrt{1000}\approx31{,}62$ et le plus petit entier satisfaisant $n^2\ge1000$ est $n=32$.

**Étape 3 — Vérifier.**
Pour $n=31$, $\dfrac{1}{961}\approx0{,}00104>0{,}001$. Pour $n=32$, $\dfrac{1}{1024}\approx0{,}000977\le0{,}001$. Le corollaire assure alors $u_n\to2$.

> **Conclusion.** On a $n=\boxed{32}$.`,
    r`**Étape 1 — Calculer $u_n-4$.**
Pour tout $n\ge0$,
$$u_n-4=\frac{4n^2+(-1)^n-4(n^2+1)}{n^2+1}=\frac{(-1)^n-4}{n^2+1}.$$

**Étape 2 — Majorer la valeur absolue.**
Comme $-1\le(-1)^n\le1$, on a $-5\le(-1)^n-4\le-3$, donc $\lvert(-1)^n-4\rvert\le5$. Ainsi
$$\lvert u_n-4\rvert\le\frac{5}{n^2+1}.$$

**Étape 3 — Conclure.**
La suite $v_n=\dfrac{5}{n^2+1}$ est positive et tend vers $0$. Par le corollaire, $\lim u_n=4$.

> **Conclusion.** On a $\lim u_n=\boxed{4}$.`,
    r`**Étape 1 — Identifier $L$ et $v_n$.**
L'inégalité $\lvert u_n-3\rvert\le\dfrac{1}{n^2}$ est de la forme $\lvert u_n-L\rvert\le v_n$ avec $L=3$ et $v_n=\dfrac{1}{n^2}$.

**Étape 2 — Vérifier les hypothèses.**
Pour tout $n\ge1$, $v_n=\dfrac{1}{n^2}>0$. De plus, $\dfrac{1}{n^2}\to0$ lorsque $n\to+\infty$.

**Étape 3 — Appliquer le corollaire.**
Les hypothèses sont réunies, donc $(u_n)$ converge vers $L=3$. La réponse est oui.

> **Conclusion.** La réponse est « oui » : $\lvert u_n-3\rvert\le\dfrac{1}{n^2}$ avec $\dfrac{1}{n^2}\ge0$ et $\dfrac{1}{n^2}\to0$ donne $u_n\to3$.`,
    r`**Étape 1 — Vérifier A et B.**
A : avec $L=0$ et $v_n=\dfrac1n\ge0\to0$, le corollaire donne $u_n\to0$. A est vraie. B : avec $L=1$ et $v_n=\dfrac1n\ge0\to0$, le corollaire donne $u_n\to1$. B est vraie.

**Étape 2 — Réfuter C et D.**
C : l'inégalité $\lvert u_n-2\rvert\le\dfrac1n$ donne $u_n\to2$, et non $u_n\to0$ ; par exemple $u_n=2$ pour tout $n$ vérifie l'inégalité mais ne tend pas vers $0$. C est fausse. D : le corollaire ne donne aucune information de monotonie ; la suite $u_n=\dfrac{(-1)^n}{n}$ vérifie $\lvert u_n\rvert\le\dfrac1n$ et n'est pas croissante. D est fausse.

**Étape 3 — Conclure.**
Les propositions vraies sont A et B.

> **Conclusion.** La bonne réponse est la proposition A : « Si $\lvert u_n\rvert\le\dfrac1n$ pour tout $n\ge1$, alors $u_n\to0$. » et la proposition B : « Si $\lvert u_n-1\rvert\le\dfrac1n$ pour tout $n\ge1$, alors $u_n\to1$. ».`,
    r`**Étape 1 — Faire apparaître $u_n-(-1)$.**
On a
$$u_n-(-1)=u_n+1=\frac{(-1)^n}{n^2}.$$

**Étape 2 — Majorer la valeur absolue.**
Pour tout $n\ge1$,
$$\lvert u_n+1\rvert=\frac{1}{n^2}.$$
On a donc $\lvert u_n-(-1)\rvert\le v_n$ avec $v_n=\dfrac{1}{n^2}\ge0$ et $v_n\to0$.

**Étape 3 — Éliminer les distracteurs.**
Le corollaire donne $u_n\to-1$. A $0$ et B $1$ ne correspondent pas à cette limite. C est faux car la suite converge bien, encadrée par $-1-\dfrac{1}{n^2}$ et $-1+\dfrac{1}{n^2}$. Seule la proposition D convient.

> **Conclusion.** La bonne réponse est la proposition D : « $-1$ ».`,
    r`**Étape 1 — Calculer $u_n-5$.**
Pour tout $n\ge0$,
$$u_n-5=\frac{5n^2+2(-1)^n-5(n^2+3)}{n^2+3}=\frac{2(-1)^n-15}{n^2+3}.$$

**Étape 2 — Majorer la valeur absolue.**
Comme $-1\le(-1)^n\le1$, on a $-17\le2(-1)^n-15\le-13$, donc $\lvert2(-1)^n-15\rvert\le17$. Ainsi
$$\lvert u_n-5\rvert\le\frac{17}{n^2+3}.$$

**Étape 3 — Appliquer le corollaire.**
La suite $v_n=\dfrac{17}{n^2+3}$ est positive et tend vers $0$. Donc $\lim u_n=5$.

> **Conclusion.** On a $\lim u_n=\boxed{5}$.`,
    r`**Étape 1 — Rappeler l'énoncé exact du corollaire.**
Le corollaire s'applique si, à partir d'un rang $n_0$, on a $\lvert u_n-L\rvert\le v_n$ où $(v_n)$ est positive et tend vers $0$. Le rang $n_0$ n'a pas à être nul.

**Étape 2 — Adapter la démonstration.**
Pour tout $n\ge n_0$, on a $L-v_n\le u_n\le L+v_n$, et les deux bornes tendent vers $L$. Le théorème des gendarmes s'applique sur les suites tronquées à partir du rang $n_0$ et donne $u_n\to L$.

**Étape 3 — Conclure.**
Le fait que l'inégalité ne commence qu'au rang $n_0>0$ ne gêne pas. La réponse est oui.

> **Conclusion.** La réponse est « oui » : le corollaire exige seulement que $\lvert u_n-L\rvert\le v_n$ soit vraie à partir d'un certain rang $n_0$, avec $v_n\ge0$ et $v_n\to0$.`,
    r`**Étape 1 — Calculer $u_n-3$.**
Pour tout $n\ge0$,
$$u_n-3=\frac{3n+(-1)^n-3(n+1)}{n+1}=\frac{(-1)^n-3}{n+1}.$$

**Étape 2 — Majorer la valeur absolue.**
Pour tout $n\ge0$, $-4\le(-1)^n-3\le-2$, donc $\lvert(-1)^n-3\rvert\le4$ et
$$\lvert u_n-3\rvert\le\frac{4}{n+1}.$$
Comme $\dfrac{4}{n+1}\ge0$ et tend vers $0$, le corollaire donne $u_n\to3$.

**Étape 3 — Éliminer les distracteurs.**
A et B : les centres $2$ et $1$ ne sont pas les limites de $(u_n)$, donc ces inégalités ne peuvent pas être vraies pour tout $n$ assez grand. D : pour $n=0$, $u_0=1$, donc $\lvert u_0-3\rvert=2$ alors que $\dfrac{1}{0+1}=1$ ; l'inégalité est fausse. Seule la proposition C convient.

> **Conclusion.** La bonne réponse est la proposition C : « $\lvert u_n-3\rvert\le\dfrac{4}{n+1}$ ».`,
    r`**Étape 1 — Vérifier A et B.**
A : c'est le corollaire avec $L=4$ et $v_n=\dfrac1n\ge0\to0$. A est vraie. B : avec $v_n=\dfrac{1}{n^2}\ge0\to0$, le corollaire donne encore $u_n\to4$. B est vraie.

**Étape 2 — Réfuter C et D.**
C : la convergence vers $4$ ne donne pas de vitesse de convergence. Par exemple $u_n=4+\dfrac{1}{\sqrt n}$ tend vers $4$, mais pour $n\ge2$, $\dfrac{1}{\sqrt n}>\dfrac1n$, donc l'inégalité demandée est fausse. C est fausse. D : le corollaire ne donne pas la monotonie ; $u_n=4+\dfrac{(-1)^n}{n}$ vérifie $\lvert u_n-4\rvert\le\dfrac1n$ et n'est pas croissante. D est fausse.

**Étape 3 — Conclure.**
Les propositions vraies sont A et B.

> **Conclusion.** La bonne réponse est la proposition A : « Si $\lvert u_n-4\rvert\le\dfrac1n$ pour tout $n\ge1$, alors $u_n\to4$. » et la proposition B : « Si $\lvert u_n-4\rvert\le\dfrac1{n^2}$ pour tout $n\ge1$, alors $u_n\to4$. ».`,
    r`**Étape 1 — Écrire la condition à assurer.**
On veut garantir $\lvert u_n-1\rvert\le0{,}001$. Comme $\lvert u_n-1\rvert\le\dfrac2n$, il suffit que
$$\frac{2}{n}\le0{,}001.$$

**Étape 2 — Résoudre l'inéquation.**
Comme $n>0$, on multiplie par $n$ puis on divise par $0{,}001$ :
$$2\le0{,}001\,n,\qquad n\ge\frac{2}{0{,}001}=2000.$$

**Étape 3 — Vérifier le seuil.**
Pour $n=1999$, $\dfrac{2}{1999}\approx0{,}0010005>0{,}001$. Pour $n=2000$, $\dfrac{2}{2000}=0{,}001\le0{,}001$. Le plus petit entier convenable est donc $2000$, et le corollaire assure par ailleurs que $u_n\to1$.

> **Conclusion.** On a $n=\boxed{2000}$.`,
  ],
  "tle-suites-limites-p7-s0": [
    r`**Étape 1 — Énoncer le théorème de convergence monotone.**
Toute suite croissante et majorée est convergente : elle admet une limite réelle finie.

**Étape 2 — Vérifier les hypothèses.**
La suite $u_n=1-\dfrac1n$ est croissante et majorée par $1$ : ces deux hypothèses sont rappelées dans l'énoncé. Le théorème s'applique donc.

**Étape 3 — Éliminer les distracteurs.**
B est faux : une suite majorée ne peut pas diverger vers $+\infty$. C est faux : elle est minorée par $u_1=0$ et majorée par $1$, donc bornée. D est faux puisque le théorème permet justement de conclure. Seule la proposition A convient.

> **Conclusion.** La bonne réponse est la proposition A : « elle converge ».`,
    r`**Étape 1 — Justifier la convergence.**
La suite $(u_n)$ est croissante et majorée par $2$. D'après le théorème de convergence monotone, elle est donc convergente : sa limite $L$ est un réel fini.

**Étape 2 — Calculer la limite.**
On a $u_n=2-\dfrac1n$ et $\dfrac1n\to0$ lorsque $n\to+\infty$, donc
$$L=\lim u_n=2-0=2.$$

**Étape 3 — Vérifier les hypothèses.**
Pour tout $n\ge1$, $u_{n+1}-u_n=\dfrac1n-\dfrac1{n+1}=\dfrac{1}{n(n+1)}>0$, donc la suite est bien croissante, et $u_n=2-\dfrac1n<2$ la majore bien par $2$. Le résultat est cohérent.

> **Conclusion.** On a $\lim u_n=\boxed{2}$.`,
    r`**Étape 1 — Rappeler le théorème.**
Le théorème de convergence monotone (admis) affirme que toute suite croissante et majorée est convergente.

**Étape 2 — Confronter aux hypothèses de l'énoncé.**
L'énoncé demande si toute suite $(u_n)$ vérifiant « $u_{n+1}\ge u_n$ à partir d'un rang » et « $u_n\le M$ pour tout $n$, pour un certain réel $M$ » est convergente. C'est exactement l'énoncé du théorème, sans hypothèse supplémentaire.

**Étape 3 — Conclure.**
La réponse est oui : la convergence est garantie par le théorème.

> **Conclusion.** La réponse est « oui » : toute suite croissante et majorée est convergente.`,
    r`**Étape 1 — Étudier la monotonie.**
Pour tout $n\ge0$, $u_{n+1}-u_n=(n+1)-n=1>0$. La suite $(u_n)$ est donc strictement croissante.

**Étape 2 — Montrer qu'elle n'est pas majorée.**
Soit $M$ un réel quelconque. En choisissant un entier $n>M$, on a $u_n=n>M$. Aucun réel $M$ ne majore donc la suite : elle n'est pas majorée.

**Étape 3 — Appliquer la variante du théorème.**
Une suite croissante et non majorée tend vers $+\infty$. A est faux car la suite diverge. B est faux car elle n'est pas majorée. C est faux car on sait conclure. Seule la proposition D convient.

> **Conclusion.** La bonne réponse est la proposition D : « elle n'est pas majorée et tend vers $+\infty$ ».`,
    r`**Étape 1 — Vérifier la convergence.**
La suite $u_n=\dfrac1n$ est décroissante et minorée par $0$ pour $n\ge1$. D'après le théorème de convergence monotone, elle converge donc vers un réel fini $L$.

**Étape 2 — Calculer la limite.**
On sait que $\lim\dfrac1n=0$ lorsque $n\to+\infty$, donc
$$L=\lim u_n=0.$$

**Étape 3 — Vérifier les hypothèses.**
Pour tout $n\ge1$, $u_{n+1}-u_n=\dfrac{1}{n+1}-\dfrac1n=-\dfrac{1}{n(n+1)}<0$, donc la suite est décroissante, et $u_n>0$ la minore bien par $0$. La limite obtenue est cohérente.

> **Conclusion.** On a $\lim u_n=\boxed{0}$.`,
    r`**Étape 1 — Vérifier B, C et D.**
B est le premier point du théorème de convergence monotone : croissante et majorée implique convergente. C en est le second point : décroissante et minorée implique convergente. D est la variante admise : une suite croissante non majorée tend vers $+\infty$. B, C et D sont vraies.

**Étape 2 — Réfuter A.**
La suite $u_n=n$ est croissante mais n'est pas majorée : elle tend vers $+\infty$ et ne converge pas. A est donc fausse : la majoration est une hypothèse indispensable.

**Étape 3 — Conclure.**
Les affirmations vraies sont B, C et D.

> **Conclusion.** La bonne réponse est la proposition B : « Toute suite croissante et majorée est convergente. », la proposition C : « Toute suite décroissante et minorée est convergente. » et la proposition D : « Une suite croissante et non majorée tend vers $+\infty$. ».`,
    r`**Étape 1 — Justifier la convergence.**
La suite $u_n=1+\dfrac1n$ est décroissante et minorée par $1$ pour tout $n\ge1$. Le théorème de convergence monotone assure donc qu'elle converge vers un réel fini $L$.

**Étape 2 — Calculer la limite.**
Comme $\dfrac1n\to0$, on obtient
$$L=\lim\left(1+\frac1n\right)=1+0=1.$$

**Étape 3 — Vérifier.**
Pour tout $n\ge1$, $u_n=1+\dfrac1n>1$, donc la suite est bien minorée par $1$, et $u_{n+1}-u_n=\dfrac{1}{n+1}-\dfrac1n<0$ la montre décroissante. La limite $1$ est cohérente avec la minoration.

> **Conclusion.** On a $\lim u_n=\boxed{1}$.`,
    r`**Étape 1 — Rappeler la variante du théorème.**
Si une suite est croissante et n'est pas majorée, alors elle tend vers $+\infty$. Elle ne peut donc pas converger vers un réel fini.

**Étape 2 — Justifier par l'absurde.**
Supposons qu'une suite croissante et non majorée converge vers un réel $L$. Toute suite convergente est bornée, donc majorée : c'est contradictoire avec l'hypothèse « non majorée ».

**Étape 3 — Conclure.**
Une suite croissante non majorée ne peut pas converger vers un réel fini. La réponse est non.

> **Conclusion.** La réponse est « non » : une suite croissante et non majorée tend vers $+\infty$ et ne converge pas vers un réel fini.`,
    r`**Étape 1 — Étudier la monotonie.**
Pour tout $n\ge0$,
$$u_{n+1}-u_n=\left(u_n+\frac12\right)-u_n=\frac12>0.$$
La suite $(u_n)$ est donc strictement croissante.

**Étape 2 — Exprimer $u_n$ et montrer qu'elle n'est pas majorée.**
La suite est arithmétique de raison $\dfrac12$ et de premier terme $u_0=1$, donc
$$u_n=1+\frac{n}{2}.$$
Lorsque $n\to+\infty$, $\dfrac n2\to+\infty$, donc $u_n\to+\infty$ et la suite n'est pas majorée.

**Étape 3 — Éliminer les distracteurs.**
La variante du théorème de convergence monotone confirme qu'une suite croissante non majorée tend vers $+\infty$. B est faux car la suite n'est pas majorée. C est faux car elle n'est pas décroissante. D est faux car A est correcte. Seule la proposition A convient.

> **Conclusion.** La bonne réponse est la proposition A : « elle est croissante et non majorée, donc elle tend vers $+\infty$ ».`,
    r`**Étape 1 — Justifier l'existence de la limite.**
La suite $(u_n)$ est croissante et majorée par $4$. Par le théorème de convergence monotone, elle converge vers un réel fini $L$.

**Étape 2 — Encadrer la limite.**
Comme la suite est croissante, $u_n\ge u_0=1$ pour tout $n\ge0$. Comme elle est majorée par $4$, $u_n\le4$ pour tout $n$. Le passage à la limite dans ces inégalités donne
$$1\le L\le4.$$

**Étape 3 — Montrer que $4$ est atteignable.**
La suite définie par $u_n=4-\dfrac{3}{n+1}$ vérifie $u_0=4-3=1$, elle est croissante et majorée par $4$, et sa limite vaut $4$. Le plus grand entier pouvant être la limite est donc $4$.

> **Conclusion.** On a $L=\boxed{4}$.`,
    r`**Étape 1 — Justifier la convergence.**
La suite est croissante et majorée par $1$, donc le théorème de convergence monotone assure qu'elle converge vers un réel fini $L$.

**Étape 2 — Passer à la limite dans la relation.**
La relation $u_{n+1}=\dfrac{u_n+2}{3}$ est vraie pour tout $n\ge0$. Comme $u_n\to L$ et $u_{n+1}\to L$, on obtient en passant à la limite :
$$L=\frac{L+2}{3}.$$

**Étape 3 — Résoudre et éliminer les distracteurs.**
On multiplie par $3$ : $3L=L+2$, donc $2L=2$ et $L=1$. A $0$ et B $\dfrac23$ ne sont pas solutions de cette équation. D $+\infty$ est impossible car la suite est majorée par $1$. Seule la proposition C convient.

> **Conclusion.** La bonne réponse est la proposition C : « $1$ ».`,
    r`**Étape 1 — Justifier la convergence.**
On a $u_0=1<3$. Si $u_n<3$, alors $u_{n+1}=\dfrac{u_n+3}{2}<\dfrac{3+3}{2}=3$, donc par récurrence $u_n<3$ pour tout $n$. De plus, $u_{n+1}-u_n=\dfrac{3-u_n}{2}>0$, donc la suite est croissante et majorée par $3$. Par le théorème de convergence monotone, elle converge vers un réel $L$.

**Étape 2 — Passer à la limite.**
En faisant tendre $n$ vers $+\infty$ dans $u_{n+1}=\dfrac{u_n+3}{2}$, on obtient
$$L=\frac{L+3}{2}.$$

**Étape 3 — Résoudre.**
En multipliant par $2$ : $2L=L+3$, donc $L=3$. Cette valeur est bien compatible avec la majoration $u_n<3$.

> **Conclusion.** On a $\lim u_n=\boxed{3}$.`,
    r`**Étape 1 — Identifier le théorème.**
Une suite croissante et majorée est convergente d'après le théorème de convergence monotone.

**Étape 2 — Vérifier les hypothèses.**
L'énoncé donne que $(u_n)$ est croissante, qu'elle est majorée par $2$ et que $u_0=1$. La valeur du premier terme ne change pas l'application du théorème : les deux hypothèses essentielles sont la croissance et la majoration.

**Étape 3 — Conclure.**
La suite $(u_n)$ est nécessairement convergente. La réponse est oui.

> **Conclusion.** La réponse est « oui » : croissante et majorée par $2$, la suite $(u_n)$ converge d'après le théorème de convergence monotone.`,
    r`**Étape 1 — Vérifier A et B.**
A : c'est le théorème de convergence monotone pour une suite croissante et majorée. A est vraie. B : c'est la variante admise pour une suite croissante non majorée. B est vraie.

**Étape 2 — Réfuter C et D.**
C : la suite $u_n=n$ est croissante et minorée (par $0$) mais tend vers $+\infty$ ; elle ne converge pas. C est fausse. D : la suite $u_n=1-\dfrac1n$ est croissante et bornée (donc deux fois bornée), mais elle converge vers $1$ et ne tend pas vers $+\infty$. D est fausse.

**Étape 3 — Conclure.**
Les affirmations vraies sont A et B.

> **Conclusion.** La bonne réponse est la proposition A : « Si elle est majorée, alors elle converge. » et la proposition B : « Si elle n'est pas majorée, alors elle tend vers $+\infty$. ».`,
    r`**Étape 1 — Justifier la convergence.**
La suite est décroissante et minorée par $1$, donc elle converge vers un réel fini $L$ d'après le théorème de convergence monotone.

**Étape 2 — Passer à la limite.**
La relation $u_{n+1}=\dfrac{u_n+1}{2}$ donne, lorsque $n\to+\infty$ :
$$L=\frac{L+1}{2}.$$

**Étape 3 — Résoudre et éliminer les distracteurs.**
En multipliant par $2$ : $2L=L+1$, donc $L=1$. A $2$ est le premier terme et non la limite. B $0$ n'est pas solution de l'équation. C $+\infty$ est impossible car la suite est minorée par $1$ et décroissante, donc majorée par $u_0=2$. Seule la proposition D convient.

> **Conclusion.** La bonne réponse est la proposition D : « $1$ ».`,
    r`**Étape 1 — Justifier la convergence.**
La suite $(u_n)$ est donnée croissante et majorée par $2$. Le théorème de convergence monotone assure donc qu'elle converge vers un réel $L$, avec $L\ge0$ puisque $u_0=1\ge0$ et que la suite est croissante.

**Étape 2 — Passer à la limite dans la relation.**
Pour tout $n\ge0$, $u_{n+1}=\sqrt{u_n+2}$. En faisant tendre $n$ vers $+\infty$ et en utilisant la continuité de la racine carrée sur $[0\,;\,+\infty[$ :
$$L=\sqrt{L+2}.$$

**Étape 3 — Résoudre.**
Comme $L\ge0$, on peut élever au carré :
$$L^2=L+2\iff L^2-L-2=0\iff (L-2)(L+1)=0.$$
Les solutions sont $L=2$ et $L=-1$. Seule $L=2$ est positive, donc $L=2$.

> **Conclusion.** On a $L=\boxed{2}$.`,
    r`**Étape 1 — Rappeler la variante du théorème.**
Le théorème de convergence monotone admet la variante suivante : toute suite croissante et non majorée tend vers $+\infty$.

**Étape 2 — Expliquer.**
Une suite croissante ne peut pas rester bornée supérieurement si elle n'est pas majorée : ses termes finissent par dépasser tout réel $M$ fixé, et comme la suite est croissante, ils restent ensuite au-dessus de $M$. C'est la définition de la divergence vers $+\infty$.

**Étape 3 — Conclure.**
La réponse est oui : la divergence vers $+\infty$ est garantie.

> **Conclusion.** La réponse est « oui » : une suite croissante et non majorée tend vers $+\infty$.`,
    r`**Étape 1 — Justifier la convergence.**
Montrons par récurrence que $u_n\le4$ pour tout $n\ge0$. On a $u_0=0\le4$. Si $u_n\le4$, alors $u_{n+1}=\dfrac{u_n+12}{4}\le\dfrac{4+12}{4}=4$. La suite est donc majorée par $4$. On vérifie de même que $u_{n+1}-u_n=\dfrac{12-3u_n}{4}=\dfrac{3(4-u_n)}{4}\ge0$, donc la suite est croissante. Par le théorème de convergence monotone, elle converge vers un réel $L$.

**Étape 2 — Passer à la limite.**
En faisant tendre $n$ vers $+\infty$ dans $u_{n+1}=\dfrac{u_n+12}{4}$ :
$$L=\frac{L+12}{4}.$$

**Étape 3 — Résoudre.**
En multipliant par $4$ : $4L=L+12$, donc $3L=12$ et $L=4$. Cette valeur est cohérente avec la majoration $u_n\le4$.

> **Conclusion.** On a $\lim u_n=\boxed{4}$.`,
    r`**Étape 1 — Vérifier A et B.**
Montrons par récurrence que $0\le u_n\le2$. On a $u_0=0$. Si $0\le u_n\le2$, alors $4\le u_n+4\le6$, donc $\dfrac43\le u_{n+1}\le2$ : la propriété est héréditaire. De plus,
$$u_{n+1}-u_n=\frac{u_n+4}{3}-u_n=\frac{4-2u_n}{3}\ge0$$
car $u_n\le2$. La suite est donc croissante et majorée par $2$. A et B sont vraies.

**Étape 2 — Vérifier C et D.**
Croissante et majorée, la suite converge vers un réel $L$. En passant à la limite dans $u_{n+1}=\dfrac{u_n+4}{3}$ :
$$L=\frac{L+4}{3}\Rightarrow 3L=L+4\Rightarrow 2L=4\Rightarrow L=2.$$
C est vraie et D est fausse.

**Étape 3 — Conclure.**
Les propositions vraies sont A, B et C.

> **Conclusion.** La bonne réponse est la proposition A : « $(u_n)$ est croissante. », la proposition B : « $(u_n)$ est majorée par $2$. » et la proposition C : « $\lim u_n=2$. ».`,
    r`**Étape 1 — Passer à la limite dans la relation.**
On admet que $(u_n)$ converge vers un réel $L>0$. Comme $u_{n+1}\to L$ et $u_n\to L$, la relation
$$u_{n+1}=\frac12\left(u_n+\frac3{u_n}\right)$$
donne, en faisant tendre $n$ vers $+\infty$ :
$$L=\frac12\left(L+\frac3L\right).$$

**Étape 2 — Isoler $L^2$.**
On multiplie par $2$ :
$$2L=L+\frac3L.$$
On retranche $L$ : $L=\dfrac3L$. Comme $L>0$, on multiplie par $L$ :
$$L^2=3.$$

**Étape 3 — Vérifier.**
On a bien $L=\sqrt3>0$, et $L^2=3$. La valeur $L=-\sqrt3$ est exclue par l'hypothèse $L>0$.

> **Conclusion.** On a $L^2=\boxed{3}$.`,
  ],
  "tle-suites-limites-p7-s1": [
    r`**Étape 1 — Énoncer le théorème.**
Si $u_n\le v_n$ à partir d'un certain rang, et si $(u_n)$ converge vers $L$ et $(v_n)$ converge vers $L'$, alors $L\le L'$.

**Étape 2 — Appliquer aux hypothèses.**
L'énoncé donne l'inégalité à partir d'un certain rang et la convergence des deux suites vers $L$ et $L'$. Le théorème donne donc directement $L\le L'$.

**Étape 3 — Éliminer les distracteurs.**
A est faux : l'inégalité stricte $L<L'$ n'est pas garantie, car $u_n<v_n$ peut donner $L=L'=2$. B est faux car il contredit le théorème. D est faux car le théorème permet bien de comparer les limites. Seule la proposition C convient.

> **Conclusion.** La bonne réponse est la proposition C : « $L\le L'$ ».`,
    r`**Étape 1 — Appliquer le théorème de passage à la limite.**
On a $u_n\le v_n$ à partir d'un certain rang, $u_n\to4$ et $v_n\to L'$. Le théorème donne
$$4\le L'.$$

**Étape 2 — En déduire le minimum possible.**
La condition $L'\ge4$ montre que $L'$ ne peut pas être strictement inférieur à $4$. Le plus petit réel possible est donc $4$.

**Étape 3 — Vérifier que $4$ est atteignable.**
Prenons $u_n=4-\dfrac1n$ et $v_n=4$ pour tout $n\ge1$. On a bien $u_n\le v_n$, $u_n\to4$ et $v_n\to4$. La valeur $L'=4$ est donc possible.

> **Conclusion.** On a $L'=\boxed{4}$.`,
    r`**Étape 1 — Identifier les rôles des deux suites.**
On a $u_n\le v_n$ à partir d'un certain rang, $u_n\to5$ et $v_n\to L'$. La suite $(u_n)$ est la suite minorante et $(v_n)$ la suite majorante.

**Étape 2 — Appliquer le théorème.**
Le théorème de passage à la limite dans les inégalités donne
$$5\le L'.$$

**Étape 3 — Conclure.**
La limite de $(v_n)$ est donc au moins égale à $5$. La réponse est oui.

> **Conclusion.** La réponse est « oui » : si $u_n\le v_n$ à partir d'un certain rang, $u_n\to5$ et $v_n\to L'$, alors $L'\ge5$.`,
    r`**Étape 1 — Comparer les limites.**
On a $u_n<v_n$ pour tout $n\ge1$, donc en particulier $u_n\le v_n$ à partir du rang $1$. Les deux suites convergent vers $2$. Le théorème de passage à la limite donne
$$2\le2,$$
ce qui n'est pas contradictoire.

**Étape 2 — Construire un exemple.**
Posons $u_n=2-\dfrac1n$ et $v_n=2+\dfrac1n$. Pour tout $n\ge1$, $u_n<v_n$, et pourtant $u_n\to2$ et $v_n\to2$. L'inégalité stricte ne se conserve donc pas à la limite.

**Étape 3 — Éliminer les distracteurs.**
A est faux car $2\le2$ est vrai et l'exemple précédent fonctionne. C est faux car la limite de $v_n$ est $2$ et non un réel strictement supérieur à $2$. D est faux car $(u_n)$ converge bien. Seule la proposition B convient.

> **Conclusion.** La bonne réponse est la proposition B : « c'est possible : l'inégalité stricte ne se conserve pas à la limite, on obtient seulement $2\le2$ ».`,
    r`**Étape 1 — Appliquer le théorème.**
On a $u_n\ge-3$ pour tout $n\ge0$ et $u_n\to L$. En comparant $(u_n)$ à la suite constante $(-3)$ qui tend vers $-3$, le théorème de passage à la limite donne
$$L\ge-3.$$

**Étape 2 — En déduire le minimum.**
La limite $L$ ne peut donc pas être inférieure à $-3$. Le plus petit réel possible est $-3$.

**Étape 3 — Vérifier que $-3$ est atteignable.**
La suite constante $u_n=-3$ vérifie $u_n\ge-3$ et $u_n\to-3$. La valeur $-3$ est donc bien possible.

> **Conclusion.** On a $L=\boxed{-3}$.`,
    r`**Étape 1 — Vérifier A.**
A est exactement le théorème de passage à la limite dans les inégalités : si $u_n\le v_n$ à partir d'un certain rang, alors la limite de $(u_n)$ est inférieure ou égale à celle de $(v_n)$. A est vraie.

**Étape 2 — Vérifier B et C.**
B : en comparant $(u_n)$ à la suite constante égale à $M$, qui tend vers $M$, on obtient $L\le M$. B est vraie. C : de même, en comparant la suite constante égale à $m$ à $(u_n)$, on obtient $m\le L$. C est vraie.

**Étape 3 — Réfuter D.**
Prenons $u_n=2-\dfrac1n$ et $v_n=2+\dfrac1n$. On a $u_n<v_n$ pour tout $n\ge1$, mais $u_n\to2$ et $v_n\to2$, donc $L=L'=2$ et non $L<L'$. D est fausse.

> **Conclusion.** La bonne réponse est la proposition A : « Si $u_n\le v_n$ à partir d'un rang, $u_n\to L$ et $v_n\to L'$, alors $L\le L'$. », la proposition B : « Si $u_n\le M$ pour tout $n$ et $u_n\to L$, alors $L\le M$. » et la proposition C : « Si $u_n\ge m$ pour tout $n$ et $u_n\to L$, alors $L\ge m$. ».`,
    r`**Étape 1 — Appliquer le théorème.**
On a $u_n\le3$ pour tout $n\ge0$, c'est-à-dire $u_n\le v_n$ avec la suite constante $v_n=3$, qui tend vers $3$. Si $u_n\to L$, le théorème donne
$$L\le3.$$

**Étape 2 — En déduire le maximum.**
La limite $L$ ne peut donc pas dépasser $3$. Le plus grand réel possible est $3$.

**Étape 3 — Vérifier que $3$ est atteignable.**
La suite constante $u_n=3$ vérifie $u_n\le3$ et $u_n\to3$. La valeur $3$ est donc possible.

> **Conclusion.** On a $L=\boxed{3}$.`,
    r`**Étape 1 — Ce que dit le théorème.**
Le théorème de passage à la limite part de l'inégalité large $u_n\le v_n$ et conclut à l'inégalité large $L\le L'$. Il ne permet pas de conclure à l'inégalité stricte.

**Étape 2 — Construire un contre-exemple.**
Posons $u_n=2-\dfrac1n$ et $v_n=2+\dfrac1n$. Pour tout $n\ge1$, $u_n<v_n$. Or $u_n\to2$ et $v_n\to2$, donc $L=2$ et $L'=2$ : on n'a pas $L<L'$.

**Étape 3 — Conclure.**
L'inégalité stricte ne passe pas à la limite en général. La réponse est non.

> **Conclusion.** La réponse est « non » : avec $u_n=2-\dfrac1n$ et $v_n=2+\dfrac1n$, on a $u_n<v_n$ pour tout $n$ mais $\lim u_n=\lim v_n=2$.`,
    r`**Étape 1 — Appliquer le théorème.**
On a $u_n\le v_n$ pour tout $n\ge1$, $u_n\to1$ et $v_n\to L'$. Le théorème de passage à la limite donne
$$1\le L'.$$

**Étape 2 — Tester les valeurs proposées.**
A $2$ vérifie $1\le2$ : c'est possible, par exemple avec $v_n=2$. B $1$ vérifie $1\le1$ : c'est possible, par exemple avec $v_n=1$. D $3$ vérifie $1\le3$ : c'est possible, avec $v_n=3$. En revanche, C $0$ ne vérifie pas $1\le0$.

**Étape 3 — Conclure.**
La valeur $0$ contredirait le théorème : elle est impossible. Seule la proposition C convient.

> **Conclusion.** La bonne réponse est la proposition C : « $0$ ».`,
    r`**Étape 1 — Appliquer le théorème.**
On a $u_n\ge2-\dfrac1n$ pour tout $n\ge1$. Or la suite $\left(2-\dfrac1n\right)$ converge vers $2$, et $u_n\to L$. Le théorème de passage à la limite appliqué à $2-\dfrac1n\le u_n$ donne
$$2\le L.$$

**Étape 2 — En déduire le minimum.**
La limite $L$ est donc supérieure ou égale à $2$. Le plus petit réel possible est $2$.

**Étape 3 — Vérifier que $2$ est atteignable.**
La suite constante $u_n=2$ vérifie $u_n=2\ge2-\dfrac1n$ pour tout $n\ge1$ et $u_n\to2$. La valeur $2$ est donc possible.

> **Conclusion.** On a $L=\boxed{2}$.`,
    r`**Étape 1 — Remplacer $\varepsilon$ par sa valeur.**
On pose $\varepsilon=\dfrac{L-L'}{2}$. Alors
$$L-\varepsilon=L-\frac{L-L'}{2}.$$

**Étape 2 — Mettre au même dénominateur.**
$$L-\frac{L-L'}{2}=\frac{2L-L+L'}{2}=\frac{L+L'}{2}.$$

**Étape 3 — Éliminer les distracteurs.**
B $L'$ serait obtenu avec $\varepsilon=L-L'$ et non $\dfrac{L-L'}{2}$. C $L$ correspond à $\varepsilon=0$. D $\dfrac{L-L'}{2}$ est la valeur de $\varepsilon$ elle-même. Seule la proposition A convient.

> **Conclusion.** La bonne réponse est la proposition A : « $\dfrac{L+L'}{2}$ ».`,
    r`**Étape 1 — Écrire la formule de $\varepsilon$.**
Dans la démonstration, on suppose $L>L'$ et on pose
$$\varepsilon=\frac{L-L'}{2}.$$

**Étape 2 — Remplacer par les valeurs.**
Avec $L=5$ et $L'=1$ :
$$\varepsilon=\frac{5-1}{2}=\frac42=2.$$

**Étape 3 — Vérifier.**
On a bien $\varepsilon=2>0$, ce qui est conforme à la construction puisque $L>L'$. De plus, $\varepsilon$ est la moitié de l'écart $5-1=4$ entre les deux limites.

> **Conclusion.** On a $\varepsilon=\boxed{2}$.`,
    r`**Étape 1 — Utiliser les définitions des limites.**
On suppose $L>L'$ et on pose $\varepsilon=\dfrac{L-L'}{2}>0$. Comme $u_n\to L$, il existe $N_1$ tel que, pour $n\ge N_1$, $|u_n-L|<\varepsilon$, donc $u_n>L-\varepsilon=\dfrac{L+L'}{2}$.

**Étape 2 — Faire de même pour $v_n$.**
Comme $v_n\to L'$, il existe $N_2$ tel que, pour $n\ge N_2$, $|v_n-L'|<\varepsilon$, donc $v_n<L'+\varepsilon=\dfrac{L+L'}{2}$.

**Étape 3 — Conclure à la contradiction.**
Pour $n\ge\max(n_0,N_1,N_2)$, on a à la fois $u_n>\dfrac{L+L'}{2}$ et $v_n<\dfrac{L+L'}{2}$, donc $u_n>v_n$, ce qui contredit $u_n\le v_n$. La réponse est oui.

> **Conclusion.** La réponse est « oui » : pour $n$ assez grand, on obtient $u_n>\dfrac{L+L'}{2}>v_n$, donc $u_n>v_n$, en contradiction avec $u_n\le v_n$.`,
    r`**Étape 1 — Vérifier A et B.**
A : la démonstration procède par l'absurde en supposant $L>L'$ pour aboutir à une contradiction. A est vraie. B : on pose $\varepsilon=\dfrac{L-L'}{2}$ ; comme $L>L'$, on a $\varepsilon>0$. B est vraie.

**Étape 2 — Vérifier C et réfuter D.**
C : $|u_n-L|<\varepsilon$ donne $u_n>L-\varepsilon=\dfrac{L+L'}{2}$, et $|v_n-L'|<\varepsilon$ donne $v_n<L'+\varepsilon=\dfrac{L+L'}{2}$. C est vraie. D : c'est précisément la contradiction $u_n>v_n$ qui permet de rejeter l'hypothèse $L>L'$ et de conclure $L\le L'$ ; la démonstration est par l'absurde, pas directe. D est fausse.

**Étape 3 — Conclure.**
Les propositions vraies sont A, B et C.

> **Conclusion.** La bonne réponse est la proposition A : « On raisonne par l'absurde en supposant $L>L'$. », la proposition B : « On pose $\varepsilon=\dfrac{L-L'}{2}>0$. » et la proposition C : « Pour $n$ assez grand, $u_n>\dfrac{L+L'}{2}$ et $v_n<\dfrac{L+L'}{2}$. ».`,
    r`**Étape 1 — Étudier la suite minorante.**
On a $u_n\ge3-\dfrac1n$ pour tout $n\ge1$. Or
$$\lim\left(3-\frac1n\right)=3.$$

**Étape 2 — Appliquer le théorème.**
En passant à la limite dans l'inégalité $3-\dfrac1n\le u_n$, avec $u_n\to L$, on obtient
$$3\le L.$$

**Étape 3 — Éliminer les distracteurs.**
A $L<3$ et B $L\le3$ contredisent $L\ge3$. D $L=3$ est trop fort : la suite constante $u_n=4$ vérifie $4\ge3-\dfrac1n$ pour tout $n\ge1$ et $u_n\to4$, donc on peut avoir $L>3$. Seule la proposition C convient.

> **Conclusion.** La bonne réponse est la proposition C : « $L\ge3$ ».`,
    r`**Étape 1 — Calculer la limite de $(u_n)$.**
On écrit
$$u_n=\frac{an+1}{n+1}=\frac{a(n+1)+(1-a)}{n+1}=a+\frac{1-a}{n+1}.$$
Comme $\dfrac{1-a}{n+1}\to0$, on a $u_n\to a$.

**Étape 2 — Passer à la limite dans l'inégalité.**
On suppose $u_n\le4$ pour tout $n\ge1$. En passant à la limite, le théorème donne $a\le4$. La plus grande valeur possible de $a$ est donc au plus $4$.

**Étape 3 — Vérifier que $a=4$ convient.**
Pour $a=4$ :
$$u_n=\frac{4n+1}{n+1}=4-\frac{3}{n+1}\le4$$
pour tout $n\ge1$. La valeur $a=4$ est donc atteignable, c'est la plus grande possible.

> **Conclusion.** On a $a=\boxed{4}$.`,
    r`**Étape 1 — Rappeler la conclusion du théorème.**
Le théorème de passage à la limite dans les inégalités conclut à l'inégalité large $L\le L'$ à partir de $u_n\le v_n$. Il ne permet pas d'obtenir l'inégalité stricte $L<L'$.

**Étape 2 — Donner un contre-exemple.**
Posons $u_n=2-\dfrac1n$ et $v_n=2+\dfrac1n$. Alors $u_n<v_n$ pour tout $n\ge1$, mais $u_n\to2$ et $v_n\to2$, donc $L=L'=2$ : l'inégalité $L<L'$ est fausse.

**Étape 3 — Conclure.**
On ne peut pas remplacer l'inégalité large par l'inégalité stricte dans la conclusion. La réponse est non.

> **Conclusion.** La réponse est « non » : le théorème conclut seulement à $L\le L'$, et non à $L<L'$.`,
    r`**Étape 1 — Passer à la limite dans la majoration.**
On a $u_n\le2+\dfrac1n$ pour tout $n\ge1$ et $u_n\to L$. Comme $2+\dfrac1n\to2$, le théorème de passage à la limite donne
$$L\le2.$$

**Étape 2 — En déduire le maximum.**
La limite $L$ ne peut donc pas dépasser $2$. Le plus grand réel possible est donc au plus $2$.

**Étape 3 — Vérifier que $2$ est atteignable.**
La suite constante $u_n=2$ vérifie $u_n=2\le2+\dfrac1n$ pour tout $n\ge1$ et $u_n\to2$. La valeur $2$ est donc possible, c'est le maximum.

> **Conclusion.** On a $L=\boxed{2}$.`,
    r`**Étape 1 — Vérifier A et C.**
A : prenons $u_n=2-\dfrac1n$ et $v_n=2+\dfrac1n$. Alors $u_n<v_n$ pour tout $n\ge1$ et $u_n\to2$, $v_n\to2$. La situation est possible. A est vraie. C : la suite constante $u_n=0$ vérifie $u_n\ge0$ et $u_n\to0$. La situation est possible. C est vraie.

**Étape 2 — Réfuter B et D.**
B : si $u_n\le v_n$ pour tout $n$, le théorème impose $L\le L'$, soit ici $5\le3$, ce qui est faux. La situation est impossible. B est fausse. D : si $u_n\ge1$ pour tout $n$, le théorème impose $L\ge1$, or $L=0$. La situation est impossible. D est fausse.

**Étape 3 — Conclure.**
Les situations possibles sont A et C.

> **Conclusion.** La bonne réponse est la proposition A : « $u_n<v_n$ pour tout $n$, $u_n\to2$ et $v_n\to2$. » et la proposition C : « $u_n\ge0$ pour tout $n$ et $u_n\to0$. ».`,
    r`**Étape 1 — Calculer la différence.**
Pour tout $n\ge1$,
$$v_n-u_n=\left(2+\frac1n\right)-\left(2-\frac1n\right)=\frac2n.$$

**Étape 2 — Calculer la limite.**
Comme $\dfrac2n\to0$ lorsque $n\to+\infty$,
$$\lim(v_n-u_n)=0.$$

**Étape 3 — Interpréter.**
On a pourtant $u_n<v_n$ pour tout $n\ge1$, et $u_n\to2$, $v_n\to2$. L'écart entre les deux suites tend vers $0$ sans jamais s'annuler : c'est une illustration du fait que l'inégalité stricte ne se conserve pas à la limite. On a bien $2\le2$, ce qui est cohérent avec le théorème.

> **Conclusion.** On a $\lim(v_n-u_n)=\boxed{0}$.`,
  ],
  "tle-suites-limites-p7-s2": [
    r`**Étape 1 — Rappeler la propriété du cours.**
Si $(u_n)$ est croissante et converge vers $L$, alors la limite borde la suite : $u_n\le L$ pour tout entier $n$.

**Étape 2 — Vérifier les autres propositions.**
A est faux : $u_n\ge L$ caractérise une suite décroissante de limite $L$. C est faux : une suite croissante n'atteint sa limite que dans des cas particuliers, pas en général. D est faux : une suite croissante et convergente est majorée par sa limite $L$.

**Étape 3 — Conclure.**
Seule la proposition B traduit $u_n\le L$ pour tout $n$.

> **Conclusion.** La bonne réponse est la proposition B : « $u_n\le L$ ».`,
    r`**Étape 1 — Utiliser la borne fournie par la limite.**
La suite est croissante et converge vers $5$. La propriété du cours donne $u_n\le5$ pour tout $n$. Donc $M=5$ est un majorant de la suite.

**Étape 2 — Montrer qu'aucun majorant plus petit ne convient.**
Soit $M<5$. Comme $u_n\to5$, pour $\varepsilon=5-M>0$, il existe un rang $N$ tel que, pour $n\ge N$, $u_n>5-\varepsilon=M$. Ainsi $M$ ne majore pas la suite.

**Étape 3 — Conclure.**
Le plus petit majorant est donc $5$.

> **Conclusion.** Le plus petit majorant est $M=\boxed{5}$.`,
    r`**Étape 1 — Énoncer la propriété.**
Si $(u_n)$ est décroissante et converge vers $L$, alors la limite minore la suite : $u_n\ge L$ pour tout entier $n$.

**Étape 2 — Justifier rapidement.**
Pour un entier $p$ fixé et tout $n\ge p$, la décroissance donne $u_n\le u_p$. En faisant tendre $n$ vers $+\infty$, on obtient $L\le u_p$. Comme $p$ est quelconque, $u_p\ge L$ pour tout $p$.

**Étape 3 — Conclure.**
L'affirmation est vraie.

> **Conclusion.** La réponse est « oui » : si $(u_n)$ est décroissante de limite $L$, alors $u_n\ge L$ pour tout $n$.`,
    r`**Étape 1 — Appliquer la propriété.**
La suite $(u_n)$ est décroissante et sa limite est $L=-1$. La limite d'une suite décroissante minore la suite, donc $u_n\ge-1$ pour tout $n$.

**Étape 2 — Éliminer les distracteurs.**
A et C sont faux : ils affirment $u_n\le-1$ ou $u_n<-1$, alors que les termes sont au-dessus de $-1$. B est faux : la suite n'est pas nécessairement constante, par exemple $u_n=-1+\dfrac1n$ est décroissante, tend vers $-1$ et n'est jamais égale à $-1$.

**Étape 3 — Conclure.**
La seule proposition correcte est D.

> **Conclusion.** La bonne réponse est la proposition D : « $u_n\ge -1$ ».`,
    r`**Étape 1 — Réécrire le terme général.**
Pour $n\ge0$,
$$u_n=\frac{2n}{n+1}=\frac{2(n+1)-2}{n+1}=2-\frac{2}{n+1}.$$

**Étape 2 — Calculer la limite.**
Comme $\dfrac{2}{n+1}\to0$ quand $n\to+\infty$, on obtient $u_n\to2$.

**Étape 3 — Vérifier la borne.**
Pour tout $n\ge0$, $\dfrac{2}{n+1}>0$, donc $u_n=2-\dfrac{2}{n+1}<2$ : la suite est bien majorée par sa limite $2$, comme le prévoit la propriété.

> **Conclusion.** On a $L=\boxed{2}$.`,
    r`**Étape 1 — Vérifier A et B.**
A est la propriété du cours : une suite croissante de limite $L$ vérifie $u_n\le L$ pour tout $n$. A est vraie. B est la version pour les suites décroissantes : la limite $L$ minore la suite. B est vraie.

**Étape 2 — Réfuter C.**
C est fausse : une suite croissante peut stationner à sa limite. Par exemple, la suite constante $u_n=1$ est croissante, tend vers $1$ et vérifie $u_n=1$ pour tout $n$. L'inégalité stricte n'est donc pas garantie.

**Étape 3 — Vérifier D.**
D est vraie : $L$ majore la suite d'après A, et aucun réel $M<L$ ne la majore, car $u_n\to L$ finit par dépasser $M$. Donc $L$ est le plus petit majorant.

> **Conclusion.** La bonne réponse est la proposition A : « Si $(u_n)$ est croissante et converge vers $L$, alors $u_n\le L$ pour tout $n$. », la proposition B : « Si $(u_n)$ est décroissante et converge vers $L$, alors $u_n\ge L$ pour tout $n$. » et la proposition D : « Si $(u_n)$ est croissante et converge vers $L$, alors $L$ est le plus petit majorant de la suite. ».`,
    r`**Étape 1 — Passer à la limite dans la relation de récurrence.**
Comme $u_n\to L$, on a aussi $u_{n+1}\to L$. En faisant tendre $n$ vers $+\infty$ dans $u_{n+1}=\dfrac{u_n+6}{3}$, on obtient
$$L=\frac{L+6}{3}.$$

**Étape 2 — Résoudre l'équation.**
$$3L=L+6 \iff 2L=6 \iff L=3.$$

**Étape 3 — Vérifier la cohérence avec la borne.**
La suite est croissante, donc $u_n\le L=3$ pour tout $n$. On vérifie par récurrence que $0\le u_n\le3$ : $u_0=0$, et si $0\le u_n\le3$, alors $6\le u_n+6\le9$, donc $2\le u_{n+1}\le3$. C'est cohérent.

> **Conclusion.** On a $L=\boxed{3}$.`,
    r`**Étape 1 — Appliquer la propriété pour une suite décroissante.**
La suite $(u_n)$ est décroissante et converge vers $L=\sqrt2$. La limite d'une suite décroissante minore la suite, donc $u_n\ge\sqrt2$ pour tout $n$.

**Étape 2 — Retrouver le résultat par le calcul.**
Pour $n=0$, $u_0=2\ge\sqrt2$. Si $u_n\ge\sqrt2>0$, alors
$$u_{n+1}-\sqrt2=\frac{u_n^2+2-2\sqrt2\,u_n}{2u_n}=\frac{(u_n-\sqrt2)^2}{2u_n}\ge0.$$
Par récurrence, $u_n\ge\sqrt2$ pour tout $n$.

**Étape 3 — Conclure.**
Les deux arguments concordent : la réponse est oui.

> **Conclusion.** La réponse est « oui » : la suite est décroissante de limite $\sqrt2$, donc $u_n\ge\sqrt2$ pour tout $n$.`,
    r`**Étape 1 — Exploiter la croissance.**
Pour un entier $p$ fixé et pour tout entier $n\ge p$, la suite étant croissante, on a $u_p\le u_n$.

**Étape 2 — Passer à la limite.**
Quand $n\to+\infty$, le membre de gauche $u_p$ est constant et le membre de droite $u_n$ tend vers $L$. Le théorème de passage à la limite dans les inégalités donne $u_p\le L$.

**Étape 3 — Éliminer les distracteurs.**
B inverse le sens de l'inégalité issue de la croissance. C affirme que $u_p$ majore la suite, ce qui est faux pour une suite croissante : $u_p$ minore les termes suivants. D est faux, la justification existe. Seule A convient.

> **Conclusion.** La bonne réponse est la proposition A : « Pour tout $n\ge p$, on a $u_p\le u_n$, puis on fait tendre $n$ vers $+\infty$. ».`,
    r`**Étape 1 — Utiliser la borne inférieure.**
La suite est décroissante et converge vers $4$. La limite minore la suite, donc $u_n\ge4$ pour tout $n$ : $m=4$ est un minorant.

**Étape 2 — Montrer que $4$ est le plus grand.**
Soit $m>4$. Comme $u_n\to4$, en choisissant $\varepsilon=m-4>0$, il existe un rang $N$ tel que $u_n<4+\varepsilon=m$ pour $n\ge N$. Donc $m$ ne minore pas la suite.

**Étape 3 — Conclure.**
Le plus grand minorant est donc $4$.

> **Conclusion.** Le plus grand minorant est $m=\boxed{4}$.`,
    r`**Étape 1 — Passer à la limite dans la relation.**
La suite converge vers $L>0$. Comme $u_n\to L$, on a $u_{n+1}\to L$ et, par quotient, $\dfrac{3}{u_n}\to\dfrac3L$. La relation $u_{n+1}=\dfrac12\left(u_n+\dfrac{3}{u_n}\right)$ donne donc
$$L=\frac12\left(L+\frac3L\right).$$

**Étape 2 — Résoudre l'équation.**
$$2L=L+\frac3L \iff L=\frac3L \iff L^2=3.$$
Comme $L>0$, on a $L=\sqrt3$.

**Étape 3 — Vérifier la cohérence avec la borne.**
La suite est décroissante de limite $\sqrt3$, donc $u_n\ge\sqrt3$ pour tout $n$ : c'est bien le cas puisque $u_0=2\ge\sqrt3$ et $u_1=1{,}75\ge\sqrt3$. La valeur demandée est $L^2=3$.

> **Conclusion.** On a $L^2=\boxed{3}$.`,
    r`**Étape 1 — Éliminer B et D.**
B : la suite $((-1)^n)$ vaut alternativement $1$ et $-1$ ; elle n'est pas croissante et ne converge pas. D : la suite $(n)$ est croissante mais non majorée, donc elle diverge vers $+\infty$.

**Étape 2 — Étudier A et C.**
A : $u_{n+1}-u_n=\dfrac{1}{n+1}-\dfrac1n=\dfrac{-1}{n(n+1)}<0$, donc la suite est décroissante ; elle ne convient pas. C : $u_{n+1}-u_n=\dfrac1n-\dfrac{1}{n+1}=\dfrac{1}{n(n+1)}>0$, donc la suite est croissante ; sa limite est $2$, et $u_n=2-\dfrac1n\le2$ pour tout $n\ge1$.

**Étape 3 — Conclure.**
Seule la suite C vérifie les trois conditions.

> **Conclusion.** La bonne réponse est la proposition C : « $u_n=2-\dfrac1n$ pour $n\ge1$ ».`,
    r`**Étape 1 — Analyser la propriété.**
La propriété affirme que si $(u_n)$ est croissante et converge vers $L$, alors $u_n\le L$ pour tout $n$. Elle n'exclut pas le cas d'égalité.

**Étape 2 — Donner un exemple.**
Prenons la suite constante $u_n=3$ pour tout $n\ge0$. Pour tout $n$, $u_{n+1}-u_n=0\ge0$, donc la suite est croissante. Elle est constante donc convergente, de limite $L=3$. On a bien $u_n=L=3$ pour tout $n$.

**Étape 3 — Conclure.**
L'égalité $u_n=L$ pour tout $n$ est possible : la réponse est oui.

> **Conclusion.** La réponse est « oui » : la suite constante $u_n=3$ est croissante, de limite $3$, et vérifie $u_n=L$ pour tout $n$.`,
    r`**Étape 1 — Vérifier A et B.**
On se donne un entier $p$ quelconque. Pour tout $n\ge p$, les indices sont ordonnés et la suite est croissante, donc $u_p\le u_n$. A et B sont correctes.

**Étape 2 — Vérifier C et réfuter D.**
Dans l'inégalité $u_p\le u_n$, on fait tendre $n$ vers $+\infty$ : $u_p$ est constant et $u_n\to L$. Le théorème de passage à la limite dans les inégalités donne $u_p\le L$. C est correcte. D inverse cette conclusion : c'est $u_p\le L$, pas $u_p\ge L$. D est fausse.

**Étape 3 — Conclure.**
Les étapes correctes sont A, B et C.

> **Conclusion.** La bonne réponse est la proposition A : « On fixe un entier $p$ et on considère les entiers $n\ge p$. », la proposition B : « La croissance donne $u_p\le u_n$ pour tout $n\ge p$. » et la proposition C : « On fait tendre $n$ vers $+\infty$ dans cette inégalité. ».`,
    r`**Étape 1 — Passer à la limite dans la relation.**
La suite converge vers $L$, donc $u_{n+1}\to L$ et $u_n\to L$. En passant à la limite dans $u_{n+1}=\dfrac{2u_n+3}{4}$ :
$$L=\frac{2L+3}{4}.$$

**Étape 2 — Résoudre l'équation.**
$$4L=2L+3 \iff 2L=3 \iff L=\frac32=1{,}5.$$

**Étape 3 — Vérifier la borne.**
La suite est croissante de limite $1{,}5$, donc $u_n\le1{,}5$ pour tout $n$. C'est cohérent : $u_0=1\le1{,}5$ et $u_1=\dfrac{2\times1+3}{4}=1{,}25\le1{,}5$. La limite est bien $1{,}5$.

> **Conclusion.** On a $L=\boxed{1.5}$.`,
    r`**Étape 1 — Appliquer la propriété.**
La suite $(u_n)$ est décroissante et converge vers $L=\sqrt2$. La limite d'une suite décroissante minore la suite : $u_n\ge\sqrt2$ pour tout $n$. Ainsi $\sqrt2$ est un minorant.

**Étape 2 — Montrer que c'est le plus grand minorant.**
Si $m>\sqrt2$, comme $u_n\to\sqrt2$, il existe un rang $N$ tel que $u_n<m$ pour $n\ge N$. Donc $m$ ne minore pas la suite. Le plus grand minorant est $\sqrt2$.

**Étape 3 — Éliminer les distracteurs.**
A est faux : les termes sont au-dessus de $\sqrt2$, pas en dessous. C est faux : $u_0=2\neq\sqrt2$ et la suite prend des valeurs strictement supérieures à $\sqrt2$. D est faux : la suite est minorée par $\sqrt2$. Seule B convient.

> **Conclusion.** La bonne réponse est la proposition B : « $u_n\ge\sqrt2$ pour tout $n$, et $\sqrt2$ est le plus grand minorant de la suite ».`,
    r`**Étape 1 — Passer à la limite dans la relation.**
La suite converge vers $L=2$, donc $u_{n+1}\to2$ et $u_n\to2$. En passant à la limite dans $u_{n+1}=\dfrac{u_n+a}{4}$ :
$$2=\frac{2+a}{4}.$$

**Étape 2 — Résoudre l'équation.**
$$8=2+a \iff a=6.$$

**Étape 3 — Vérifier que $a=6$ convient.**
Pour $a=6$, $u_{n+1}=\dfrac{u_n+6}{4}$. On a $u_1=1{,}5$, $u_2=1{,}875$ : la suite est bien croissante. De plus, si $u_n\le2$, alors $u_{n+1}\le\dfrac{2+6}{4}=2$, et $u_{n+1}-u_n=\dfrac{6-3u_n}{4}\ge0$ car $u_n\le2$. Par récurrence, $u_n$ est croissante et majorée par $2$, donc elle converge vers $L$ vérifiant $L=\dfrac{L+6}{4}$, soit $L=2$.

> **Conclusion.** On a $a=\boxed{6}$.`,
    r`**Étape 1 — Encadrer la limite.**
La suite est croissante et converge vers $L$, donc $L$ majore la suite : $u_n\le L$ pour tout $n$. En particulier, pour $n=10$, on obtient $4=u_{10}\le L$.

**Étape 2 — Montrer que $4$ est atteignable.**
Construisons une suite croissante vérifiant $u_{10}=4$ et de limite $4$. Posons par exemple $u_n=4-\dfrac{4}{n+1}$ pour $0\le n\le9$, puis $u_n=4$ pour $n\ge10$. On vérifie que $u_{10}=4$, que la suite est croissante, et qu'elle est constante égale à $4$ à partir du rang $10$, donc elle converge vers $L=4$.

**Étape 3 — Conclure.**
On a nécessairement $L\ge4$, et la valeur $4$ est possible : c'est la plus petite limite possible.

> **Conclusion.** La plus petite limite possible est $L=\boxed{4}$.`,
    r`**Étape 1 — Analyser la propriété.**
Pour une suite croissante de limite $L$, on sait seulement que $u_n\le L$ pour tout $n$. Rien n'oblige la suite à atteindre cette borne.

**Étape 2 — Construire un contre-exemple.**
Prenons $u_n=3-\dfrac1n$ pour tout $n\ge1$. Alors $u_{n+1}-u_n=\dfrac1n-\dfrac{1}{n+1}=\dfrac{1}{n(n+1)}>0$, donc la suite est croissante. Comme $\dfrac1n\to0$, elle converge vers $L=3$. Or pour tout $n\ge1$, $u_n\neq3$ : la valeur $L=3$ n'est jamais atteinte.

**Étape 3 — Conclure.**
La réponse est non : la limite est un majorant, pas nécessairement un maximum atteint.

> **Conclusion.** La réponse est « non » : par exemple $u_n=3-\dfrac1n$ est croissante, tend vers $3$, et $u_n\neq3$ pour tout $n\ge1$.`,
    r`**Étape 1 — Vérifier A, B et D.**
A : pour une suite croissante de limite $L$, la propriété donne $u_n\le L$ pour tout $n$, donc $L$ majore la suite. A est vraie. B : pour une suite décroissante de limite $L$, on a $u_n\ge L$ pour tout $n$, donc $L$ minore la suite. B est vraie. D : $L$ majore la suite, et aucun $M<L$ ne la majore car $u_n\to L$ finit par dépasser $M$. D est vraie.

**Étape 2 — Réfuter C.**
C confond « plus petit majorant » et « plus grand élément atteint ». Prenons $u_n=3-\dfrac1n$ pour $n\ge1$ : la suite est croissante, tend vers $L=3$, mais $u_n<3$ pour tout $n$. La valeur $3$ n'appartient pas à l'ensemble des valeurs de la suite. C est fausse.

**Étape 3 — Conclure.**
Les affirmations vraies sont A, B et D.

> **Conclusion.** La bonne réponse est la proposition A : « Si $(u_n)$ est croissante et converge vers $L$, alors $L$ est un majorant de la suite. », la proposition B : « Si $(u_n)$ est décroissante et converge vers $L$, alors $L$ est un minorant de la suite. » et la proposition D : « Si $(u_n)$ est croissante et converge vers $L$, alors $L$ est le plus petit majorant de la suite. ».`,
  ],
  "tle-suites-limites-p8-s0": [
    r`**Étape 1 — Rappeler la propriété du point fixe.**
Si une suite définie par $u_{n+1}=f(u_n)$ converge vers $L$ et si $f$ est continue en $L$, alors $L=f(L)$.

**Étape 2 — Expliquer pourquoi.**
On a $u_{n+1}\to L$ et, par continuité de $f$ en $L$, $f(u_n)\to f(L)$. Comme $u_{n+1}=f(u_n)$ pour tout $n$, l'unicité de la limite donne $L=f(L)$. C'est la proposition A.

**Étape 3 — Écarter les autres propositions.**
La proposition B impose $L=0$ sans raison, la proposition C confond $L=f(L)$ avec $f(L)=0$, et la proposition D évalue $f$ en $0$ au lieu de $L$. La proposition A est exacte.

> **Conclusion.** La bonne réponse est la proposition A : « $L=f(L)$ ».`,
    r`**Étape 1 — Écrire l'équation du point fixe.**
Un point fixe de $f$ est un réel $L$ tel que $f(L)=L$. Ici $f(x)=2x+3$, donc
$$2L+3=L.$$

**Étape 2 — Résoudre.**
On soustrait $L$ puis $3$ aux deux membres : $2L-L=-3$, soit
$$L=-3.$$

**Étape 3 — Vérifier.**
On a $f(-3)=2\times(-3)+3=-6+3=-3$, ce qui confirme que $-3$ est bien le point fixe de $f$. C'est l'unique solution de l'équation du premier degré.

> **Conclusion.** On obtient $\boxed{-3}$.`,
    r`**Étape 1 — Utiliser la convergence de la suite.**
On sait que $u_n\to L$ quand $n\to+\infty$. La suite décalée $(u_{n+1})$ a la même limite $L$.

**Étape 2 — Utiliser la continuité de $f$.**
Comme $f$ est continue en $L$, on a $f(u_n)\to f(L)$. Or $u_{n+1}=f(u_n)$ pour tout entier $n$, donc les suites $(u_{n+1})$ et $(f(u_n))$ sont égales et ont la même limite.

**Étape 3 — Conclure par unicité de la limite.**
La limite de $(u_{n+1})$ est $L$ et celle de $(f(u_n))$ est $f(L)$. Par unicité, $L=f(L)$. L'affirmation est vraie.

> **Conclusion.** La réponse est « vrai ».`,
    r`**Étape 1 — Écrire l'équation du point fixe.**
On cherche $L$ tel que $f(L)=L$, avec $f(x)=\frac{x+1}{2}$. Donc
$$\frac{L+1}{2}=L.$$

**Étape 2 — Résoudre.**
On multiplie par $2$ : $L+1=2L$, puis on retire $L$ aux deux membres :
$$L=1.$$

**Étape 3 — Vérifier.**
On a $f(1)=\frac{1+1}{2}=1$, donc $1$ est bien un point fixe. L'équation étant du premier degré, cette solution est unique. La réponse est $1$.

> **Conclusion.** On obtient $\boxed{1}$.`,
    r`**Étape 1 — Écrire l'équation.**
Le point fixe $L$ vérifie $f(L)=L$, soit
$$3L-2=L.$$

**Étape 2 — Résoudre.**
On obtient $3L-L=2$, c'est-à-dire $2L=2$, donc
$$L=1.$$
C'est la proposition B.

**Étape 3 — Écarter les autres propositions.**
Pour $L=-1$, $f(-1)=-5\ne-1$ ; pour $L=2$, $f(2)=4\ne2$ ; pour $L=3$, $f(3)=7\ne3$. Seule la valeur $L=1$ vérifie $3L-2=L$, puisque $3\times1-2=1$. La proposition B est exacte.

> **Conclusion.** La bonne réponse est la proposition B : « $1$ ».`,
    r`**Étape 1 — Écrire l'équation du point fixe.**
On résout $f(L)=L$ avec $f(x)=x^2-3x+4$ :
$$L^2-3L+4=L.$$

**Étape 2 — Former une équation du second degré.**
En ramenant tout dans le membre de gauche, on obtient
$$L^2-4L+4=0.$$
On reconnaît une identité remarquable : $(L-2)^2=0$.

**Étape 3 — Conclure.**
La racine double est $L=2$. On vérifie que $f(2)=4-6+4=2$. Le point fixe unique de $f$ est donc $2$.

> **Conclusion.** On obtient $\boxed{2}$.`,
    r`**Étape 1 — Écrire l'équation.**
On cherche $L$ tel que $f(L)=L$ avec $f(x)=1-2x$. Donc
$$1-2L=L.$$

**Étape 2 — Résoudre.**
On ajoute $2L$ aux deux membres : $1=3L$, d'où
$$L=\frac13.$$
C'est la proposition D.

**Étape 3 — Écarter les autres propositions.**
Pour $L=-1$, $f(-1)=3\ne-1$ ; pour $L=1$, $f(1)=-1\ne1$ ; pour $L=2$, $f(2)=-3\ne2$. Seule la valeur $\frac13$ vérifie $f(L)=L$. La proposition D est exacte.

> **Conclusion.** La bonne réponse est la proposition D : « $\frac13$ ».`,
    r`**Étape 1 — Rappeler la contraposée.**
La propriété du point fixe dit : si la suite converge vers $L$ et si $f$ est continue en $L$, alors $L=f(L)$. Sa contraposée est donc : si la suite converge vers $L$ et si $L\ne f(L)$, c'est impossible ; autrement dit, la convergence impose l'existence d'un point fixe.

**Étape 2 — Donner un contre-exemple.**
Prenons $f(x)=2x$ et $u_0=1$. Le réel $0$ est bien un point fixe de $f$, puisque $f(0)=0$. Or $u_n=2^n$ et, comme $2>1$, on a $u_n\to+\infty$. La suite ne converge pas vers $0$.

**Étape 3 — Conclure.**
L'existence d'un point fixe ne garantit pas la convergence : la réciproque de la propriété est fausse. L'affirmation est fausse.

> **Conclusion.** La réponse est « faux ».`,
    r`**Étape 1 — Écrire l'équation du point fixe.**
Pour $x>-1$, $f(x)=\frac{x}{x+1}$. On cherche $L>-1$ tel que
$$\frac{L}{L+1}=L.$$

**Étape 2 — Résoudre.**
Comme $L+1\ne0$, on multiplie par $L+1$ : $L=L(L+1)$, soit $L=L^2+L$, d'où
$$L^2=0,\qquad L=0.$$

**Étape 3 — Vérifier.**
On a $f(0)=\frac{0}{1}=0$, donc $0$ est bien un point fixe. C'est l'unique solution dans $]-1\,;\,+\infty[$.

> **Conclusion.** On obtient $\boxed{0}$.`,
    r`**Étape 1 — Vérifier la proposition A.**
C'est exactement la propriété du point fixe : si $(u_n)$ converge vers $L$ et si $f$ est continue en $L$, alors $L=f(L)$. La proposition A est vraie.

**Étape 2 — Écarter la proposition B.**
La réciproque est fausse. Par exemple $f(x)=2x$ possède le point fixe $0$, mais la suite définie par $u_0=1$ et $u_{n+1}=2u_n$ vaut $u_n=2^n$ et diverge vers $+\infty$. La proposition B est fausse.

**Étape 3 — Vérifier C et écarter D.**
Si $f$ est continue sur $\mathbb{R}$ et si $u_{n+1}=f(u_n)$ convergeait vers $L$, alors $L=f(L)$ d'après la propriété, ce qui contredit l'absence de solution de $f(x)=x$. Donc C est vraie. Enfin la suite $u_{n+1}=u_n+1$ diverge vers $+\infty$, donc D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Si $(u_n)$ converge vers $L$ et si $f$ est continue en $L$, alors $L=f(L)$. » et la proposition C : « Si $f$ est continue sur $\mathbb{R}$ et si l'équation $f(x)=x$ n'a aucune solution, alors la suite $u_{n+1}=f(u_n)$ ne peut pas converger. ».`,
    r`**Étape 1 — Écrire l'équation du point fixe.**
On résout $f(L)=L$ avec $f(x)=\frac{x^2+2}{3}$ :
$$\frac{L^2+2}{3}=L.$$

**Étape 2 — Former une équation du second degré.**
En multipliant par $3$ puis en ramenant tout à gauche :
$$L^2-3L+2=0.$$
Le discriminant vaut $\Delta=9-8=1$, donc les solutions sont $L=\frac{3-1}{2}=1$ et $L=\frac{3+1}{2}=2$.

**Étape 3 — Conclure.**
Les deux points fixes sont $1$ et $2$ ; le plus grand est $2$.

> **Conclusion.** On obtient $\boxed{2}$.`,
    r`**Étape 1 — Écrire l'équation du point fixe.**
La suite converge vers $L$ et $f$ est continue en $L$ (c'est une fonction polynôme), donc $L=f(L)$, c'est-à-dire
$$L=L^2-3L+3.$$

**Étape 2 — Résoudre.**
On obtient $L^2-4L+3=0$. Le discriminant vaut $16-12=4$, donc les solutions sont $L=\frac{4-2}{2}=1$ et $L=\frac{4+2}{2}=3$.

**Étape 3 — Choisir la racine compatible.**
La suite prend ses valeurs dans l'intervalle fermé $[1\,;\,2]$. Comme elle converge vers $L$, sa limite appartient aussi à cet intervalle : $L\in[1\,;\,2]$. La valeur $3$ est exclue, donc $L=1$. C'est la proposition D.

> **Conclusion.** La bonne réponse est la proposition D : « $1$ ».`,
    r`**Étape 1 — Identifier le point fixe.**
Pour $f(x)=3x$, l'équation $f(L)=L$ donne $3L=L$, soit $2L=0$, donc $L=0$. Le réel $0$ est bien un point fixe de $f$.

**Étape 2 — Calculer les termes de la suite.**
On a $u_0=1$, puis $u_1=3$, $u_2=9$, $u_3=27$. Par récurrence, on montre que
$$u_n=3^n.$$

**Étape 3 — Étudier la limite.**
Comme $3>1$, la suite géométrique de raison $3$ diverge vers $+\infty$ : $\lim_{n\to+\infty}3^n=+\infty$. Elle ne converge pas vers $0$, malgré l'existence du point fixe $0$. L'affirmation est fausse.

> **Conclusion.** La réponse est « faux ».`,
    r`**Étape 1 — Écrire l'équation du point fixe.**
La suite converge vers $L>0$ et $f(x)=\frac{3x+2}{x+2}$ est continue en $L$ (car $L+2\ne0$). Donc $L=f(L)$ :
$$L=\frac{3L+2}{L+2}.$$

**Étape 2 — Résoudre.**
On multiplie par $L+2\ne0$ :
$$L^2+2L=3L+2,$$
soit $L^2-L-2=0$. Le discriminant vaut $1+8=9$, d'où $L=\frac{1-3}{2}=-1$ ou $L=\frac{1+3}{2}=2$.

**Étape 3 — Sélectionner la racine positive.**
L'énoncé précise que $L>0$, donc la racine $-1$ est écartée et
$$L=2.$$
On peut vérifier que $f(2)=\frac{6+2}{2+2}=2$.

> **Conclusion.** On obtient $\boxed{2}$.`,
    r`**Étape 1 — Vérifier la proposition A.**
On résout $f(L)=L$ avec $f(x)=x^2-2x+2$ :
$$L^2-2L+2=L,\qquad\text{soit}\qquad L^2-3L+2=0.$$
Cette équation se factorise en $(L-1)(L-2)=0$, donc les points fixes sont $1$ et $2$. La proposition A est vraie.

**Étape 2 — Écarter la proposition B.**
Avec $u_0=0$, on a $u_1=f(0)=2$, puis $u_2=f(2)=4-4+2=2$. La suite est constante égale à $2$ à partir du rang $1$, donc elle converge vers $2$ et non vers $1$. La proposition B est fausse.

**Étape 3 — Vérifier C et D.**
Si la suite prend ses valeurs dans $[1\,;\,2]$ et converge vers $L$, alors $L\in[1\,;\,2]$ et $L$ est un point fixe de $f$ : les seules possibilités sont donc $1$ et $2$. C est vraie. Enfin $f$ est continue sur $\mathbb{R}$, donc la propriété du point fixe s'applique à toute suite convergente : D est vraie.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Les points fixes de $f$ sont $1$ et $2$. », la proposition C : « Si une suite $u_{n+1}=f(u_n)$ prend ses valeurs dans $[1\,;\,2]$ et converge, sa limite vaut $1$ ou $2$. » et la proposition D : « Si une suite $u_{n+1}=f(u_n)$ converge, sa limite est un point fixe de $f$. ».`,
    r`**Étape 1 — Écrire l'équation du point fixe.**
La suite converge vers $L$ et $f(x)=\frac{x^2+2}{3}$ est continue sur $\mathbb{R}$, donc $L=f(L)$ :
$$\frac{L^2+2}{3}=L,\qquad\text{soit}\qquad L^2-3L+2=0.$$

**Étape 2 — Trouver les points fixes.**
Cette équation se factorise en $(L-1)(L-2)=0$, donc les points fixes sont $L=1$ et $L=2$.

**Étape 3 — Choisir la racine compatible.**
Montrons que $0\le u_n\le1$ pour tout $n$. C'est vrai pour $n=0$ car $u_0=0$. Si $0\le u_n\le1$, alors $0\le u_n^2\le1$, donc $2\le u_n^2+2\le3$ et $\frac23\le u_{n+1}\le1$. Ainsi $u_n\in[0\,;\,1]$ pour tout $n$, et la limite $L$ appartient à $[0\,;\,1]$. Seule la racine $1$ convient.

> **Conclusion.** On obtient $\boxed{1}$.`,
    r`**Étape 1 — Étudier la suite A.**
Pour $u_{n+1}=0{,}5u_n+1$, le point fixe vérifie $L=0{,}5L+1$, donc $L=2$. On peut écrire $u_n=2+(u_0-2)(0{,}5)^n$, donc la suite converge vers $2$ car $|0{,}5|<1$.

**Étape 2 — Étudier les suites C et D.**
Pour $u_{n+1}=0{,}9u_n$, on a $u_n=u_0(0{,}9)^n$, qui converge vers $0$ car $|0{,}9|<1$. Pour $u_{n+1}=\frac{u_n+2}{2}$, le point fixe vaut $2$ et $u_n=2+(u_0-2)\left(\frac12\right)^n$, donc la suite converge vers $2$.

**Étape 3 — Montrer que B diverge.**
Pour $u_{n+1}=u_n+2$, on a $u_n=u_0+2n$. C'est une suite arithmétique de raison $2>0$, donc elle tend vers $+\infty$ quel que soit $u_0$. Elle ne peut pas converger. C'est la proposition B.

> **Conclusion.** La bonne réponse est la proposition B : « $u_{n+1}=u_n+2$ ».`,
    r`**Étape 1 — Comprendre l'énoncé.**
L'énoncé affirme qu'avoir un unique point fixe suffit à garantir la convergence de toute suite $u_{n+1}=f(u_n)$ vers ce point. Pour prouver que c'est faux, il suffit de trouver une fonction continue ayant un unique point fixe et une suite qui ne converge pas vers lui.

**Étape 2 — Construire un contre-exemple.**
Prenons $f(x)=2x$. L'équation $f(L)=L$ s'écrit $2L=L$, donc $L=0$ : c'est l'unique point fixe de $f$. Or, avec $u_0=1$, on a $u_n=2^n$, qui tend vers $+\infty$ et ne converge pas vers $0$.

**Étape 3 — Conclure.**
L'existence d'un unique point fixe ne garantit pas la convergence ; il faut aussi que la suite converge, ce qui s'étudie séparément (monotonie, majoration, stabilité de l'intervalle). L'affirmation est fausse.

> **Conclusion.** La réponse est « faux ».`,
    r`**Étape 1 — Écrire l'équation du point fixe.**
La suite converge vers $L>0$ et $f(x)=\frac{2x+3}{x+2}$ est continue en $L$ (car $L+2\ne0$). Donc $L=f(L)$ :
$$L=\frac{2L+3}{L+2}.$$

**Étape 2 — Résoudre.**
On multiplie par $L+2\ne0$ :
$$L^2+2L=2L+3,$$
soit $L^2=3$. Les solutions sont $L=\sqrt3$ et $L=-\sqrt3$.

**Étape 3 — Sélectionner et conclure.**
Comme $L>0$, on a $L=\sqrt3$, et donc $L^2=3$. On peut vérifier que la suite dépend du choix de la racine, mais ici la positivité imposée par l'énoncé fixe $L=\sqrt3$.

> **Conclusion.** On obtient $\boxed{3}$.`,
    r`**Étape 1 — Étudier les points fixes.**
On résout $f(L)=L$ avec $f(x)=2-x$ :
$$2-L=L,\qquad 2L=2,\qquad L=1.$$
Le réel $1$ est l'unique point fixe de $f$. La proposition A est vraie.

**Étape 2 — Calculer les termes de la suite.**
On a $u_0=0$, puis $u_1=f(0)=2$, puis $u_2=f(2)=0$, puis $u_3=f(0)=2$. Par récurrence, on obtient $u_{2n}=0$ et $u_{2n+1}=2$ pour tout entier $n$. La proposition B est vraie.

**Étape 3 — Conclure sur la convergence.**
La suite prend alternativement les valeurs $0$ et $2$ : elle ne se rapproche d'aucune valeur unique, donc elle diverge. La proposition C est vraie et la proposition D est fausse. La présence du point fixe $1$ ne suffit pas à assurer la convergence.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $1$ est l'unique point fixe de $f$. », la proposition B : « Pour tout $n$, $u_{2n}=0$ et $u_{2n+1}=2$. » et la proposition C : « La suite $(u_n)$ diverge. ».`,
  ],
  "tle-suites-limites-p8-s1": [
    r`**Étape 1 — Formuler la propriété à démontrer.**
On veut montrer que la propriété « $u_n\in I$ » est vraie pour tout entier naturel $n$. C'est une propriété portant sur tous les entiers, ce qui invite à un raisonnement par récurrence.

**Étape 2 — Vérifier les deux étapes.**
L'initialisation est l'hypothèse $u_0\in I$. Pour l'hérédité, si $u_n\in I$, alors $u_{n+1}=f(u_n)\in f(I)\subset I$ car $f(I)\subset I$. La propriété se transmet donc de $n$ à $n+1$.

**Étape 3 — Écarter les autres propositions.**
Le calcul de la dérivée sert à étudier les variations de $f$, le théorème des gendarmes à encadrer une suite, et la contraposée à raisonner par l'absurde. C'est la proposition D.

> **Conclusion.** La bonne réponse est la proposition D : « La récurrence ».`,
    r`**Étape 1 — Calculer $u_1$.**
On a $u_0=0$ et $u_{n+1}=u_n^2+1$. Donc
$$u_1=u_0^2+1=0^2+1=1.$$

**Étape 2 — Calculer $u_2$.**
En remplaçant $n$ par $1$ dans la relation :
$$u_2=u_1^2+1=1^2+1=2.$$

**Étape 3 — Conclure.**
La valeur de $u_2$ est $2$. On peut vérifier la suite des premiers termes : $u_0=0$, $u_1=1$, $u_2=2$, $u_3=2^2+1=5$. On observe déjà que la suite croît rapidement, ce qui est cohérent avec l'étude de la fonction $f(x)=x^2+1$ sur $[0\,;\,+\infty[$.

> **Conclusion.** On obtient $\boxed{2}$.`,
    r`**Étape 1 — Initialisation.**
Par hypothèse, $u_0\in I$. La propriété « $u_n\in I$ » est donc vraie au rang $0$.

**Étape 2 — Hérédité.**
Soit $n\ge0$ tel que $u_n\in I$. Alors $u_n$ est dans l'intervalle $I$, donc $f(u_n)$ appartient à $f(I)$. Or $f(I)\subset I$, donc
$$u_{n+1}=f(u_n)\in I.$$
La propriété est héréditaire.

**Étape 3 — Conclure.**
Par le principe de récurrence, $u_n\in I$ pour tout entier naturel $n$. L'affirmation est vraie.

> **Conclusion.** La réponse est « vrai ».`,
    r`**Étape 1 — Calculer $u_1$.**
On a $u_0=0$ et $u_{n+1}=\frac{u_n+1}{2}$. Donc
$$u_1=\frac{0+1}{2}=\frac12=0{,}5.$$

**Étape 2 — Calculer $u_2$.**
On remplace $u_1$ par sa valeur :
$$u_2=\frac{u_1+1}{2}=\frac{0{,}5+1}{2}=\frac{1{,}5}{2}=0{,}75.$$

**Étape 3 — Conclure.**
La valeur de $u_2$ est $0{,}75$. On peut vérifier que $u_3=\frac{0{,}75+1}{2}=0{,}875$, ce qui confirme que la suite se rapproche de $1$.

> **Conclusion.** On obtient $\boxed{0{,}75}$.`,
    r`**Étape 1 — Exprimer $u_{n+1}-u_n$.**
Pour $u_{n+1}=\frac{u_n+3}{2}$, on a
$$u_{n+1}-u_n=\frac{u_n+3}{2}-u_n=\frac{3-u_n}{2}.$$

**Étape 2 — Étudier le signe.**
On a $u_0=1$, puis $u_1=2$, $u_2=2{,}5$. Par récurrence, on montre que $u_n\le3$ pour tout $n$ : si $u_n\le3$, alors $\frac{u_n+3}{2}\le3$. Donc $3-u_n\ge0$ et
$$u_{n+1}-u_n\ge0.$$

**Étape 3 — Conclure.**
La suite est croissante (strictement tant que $u_n<3$). C'est la proposition A.

> **Conclusion.** La bonne réponse est la proposition A : « croissante ».`,
    r`**Étape 1 — Établir la stabilité de l'intervalle.**
Pour $f(x)=\sqrt{x+2}$ et $I=[0\,;\,2]$, on a $f(0)=\sqrt2\in[0\,;\,2]$ et $f(2)=2$. La fonction $f$ est croissante sur $I$, donc $f([0\,;\,2])=[\sqrt2\,;\,2]\subset[0\,;\,2]$. Comme $u_0=0\in I$, la suite est bien définie et reste dans $I$.

**Étape 2 — Utiliser la convergence admise et le point fixe.**
On admet que $(u_n)$ converge vers $L$. La fonction $f$ est continue en $L$, donc $L=f(L)$, c'est-à-dire
$$L=\sqrt{L+2}.$$

**Étape 3 — Résoudre et sélectionner.**
En élevant au carré pour $L\ge0$, on obtient $L^2=L+2$, soit $L^2-L-2=0$, de racines $2$ et $-1$. Comme $L\in[0\,;\,2]$, on a $L=2$.

> **Conclusion.** On obtient $\boxed{2}$.`,
    r`**Étape 1 — Exprimer la différence.**
Pour tout $n$, comme $u_n\in I$,
$$u_{n+1}-u_n=f(u_n)-u_n.$$

**Étape 2 — Appliquer l'hypothèse.**
La fonction $f(x)-x$ est strictement positive pour tout $x\in I$. En particulier, pour $x=u_n\in I$,
$$u_{n+1}-u_n=f(u_n)-u_n>0.$$

**Étape 3 — Conclure.**
Comme $u_{n+1}>u_n$ pour tout $n$, la suite $(u_n)$ est strictement croissante. C'est la proposition C. Les trois autres propositions contredisent ce signe strictement positif.

> **Conclusion.** La bonne réponse est la proposition C : « croissante ».`,
    r`**Étape 1 — Rappeler le théorème de convergence monotone.**
Toute suite réelle croissante et majorée est convergente : sa limite est le plus petit des majorants. De même, toute suite décroissante et minorée est convergente.

**Étape 2 — Vérifier les hypothèses de l'énoncé.**
L'énoncé suppose que la suite $(u_n)$ est croissante et qu'elle est majorée. Les deux hypothèses du théorème de convergence monotone sont donc réunies, ce qui garantit l'existence d'une limite finie $L$.

**Étape 3 — Conclure.**
La suite converge bien. Attention, il faut bien les deux hypothèses : la suite $u_n=n$ est croissante mais non majorée, et elle diverge. L'affirmation est vraie.

> **Conclusion.** La réponse est « vrai ».`,
    r`**Étape 1 — Vérifier la stabilité.**
Pour $f(x)=\frac{x+3}{2}$, on a $u_1=\frac{1+3}{2}=2$, $u_2=2{,}5$. La suite est croissante et majorée par $3$ : si $u_n\le3$, alors $u_{n+1}\le3$. Elle converge donc.

**Étape 2 — Écrire l'équation du point fixe.**
La suite converge vers $L$ et $f$ est continue, donc $L=f(L)$ :
$$L=\frac{L+3}{2}.$$

**Étape 3 — Résoudre.**
En multipliant par $2$ : $2L=L+3$, soit $L=3$. On vérifie que $f(3)=\frac{3+3}{2}=3$.

> **Conclusion.** On obtient $\boxed{3}$.`,
    r`**Étape 1 — Vérifier la proposition A.**
La propriété « $u_n\in I$ » se transmet de $n$ à $n+1$ grâce à $f(I)\subset I$ ; c'est un raisonnement par récurrence dont l'initialisation est $u_0\in I$. La proposition A est vraie.

**Étape 2 — Vérifier la proposition B.**
Si $u_0\in I$ et $f(I)\subset I$, la récurrence précédente montre que $u_n\in I$ pour tout $n$. Comme $f$ est définie sur $I$, chaque terme $u_{n+1}=f(u_n)$ est défini. La proposition B est vraie.

**Étape 3 — Vérifier C et écarter D.**
Si $u_{n+1}-u_n>0$ pour tout $n$, la suite est strictement croissante : C est vraie. En revanche une suite croissante n'est pas nécessairement divergente : $u_n=1-\frac1n$ est croissante et converge vers $1$. La proposition D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Pour montrer que $u_n\in I$ pour tout $n$, on peut utiliser un raisonnement par récurrence. », la proposition B : « Si $u_0\in I$ et si $f(I)\subset I$, alors tous les termes de la suite sont définis et appartiennent à $I$. » et la proposition C : « Si $u_{n+1}-u_n>0$ pour tout $n$, alors la suite $(u_n)$ est croissante. ».`,
    r`**Étape 1 — Établir que la suite reste dans $[1\,;\,2]$.**
Pour $f(x)=\frac{x^2+3}{4}$, on a $f(1)=1$, $f(2)=\frac74\in[1\,;\,2]$ et $f$ est croissante sur $[0\,;\,+\infty[$. Donc $f([1\,;\,2])=[1\,;\,\frac74]\subset[1\,;\,2]$. Comme $u_0=2\in[1\,;\,2]$, on a $u_n\in[1\,;\,2]$ pour tout $n$.

**Étape 2 — Utiliser la convergence admise.**
La suite converge vers $L$ et $f$ est continue, donc $L=f(L)$ :
$$L=\frac{L^2+3}{4},\qquad\text{soit}\qquad L^2-4L+3=0.$$

**Étape 3 — Sélectionner la racine.**
Les solutions sont $L=1$ et $L=3$. Comme $u_n\in[1\,;\,2]$ pour tout $n$, la limite $L$ appartient à $[1\,;\,2]$, donc $L=1$.

> **Conclusion.** On obtient $\boxed{1}$.`,
    r`**Étape 1 — Étudier les variations de la suite.**
Pour $f(x)=\frac{x+2}{3}$, on a $f(x)-x=\frac{2-2x}{3}$. Sur $[0\,;\,1]$, cette quantité est positive, donc la suite est croissante. On vérifie aussi que $f([0\,;\,1])=[\frac23\,;\,1]\subset[0\,;\,1]$, donc $u_n\in[0\,;\,1]$ pour tout $n$.

**Étape 2 — Identifier la majoration.**
On a $u_0=0$ et la suite est croissante, majorée par $1$ puisque $u_n\in[0\,;\,1]$. Les deux hypothèses du théorème de convergence monotone sont donc réunies : croissante et majorée par $1$.

**Étape 3 — Écarter les autres propositions.**
La suite est croissante et non décroissante, donc A et B sont fausses. Être croissante et minorée par $0$ ne suffit pas à garantir la convergence (penser à $u_n=n$). C'est la proposition C.

> **Conclusion.** La bonne réponse est la proposition C : « croissante et majorée par $1$ ».`,
    r`**Étape 1 — Rappeler le théorème.**
Le théorème de convergence monotone affirme que toute suite réelle croissante et majorée converge, et que toute suite réelle décroissante et minorée converge.

**Étape 2 — Appliquer avec les hypothèses.**
L'énoncé suppose que $(u_n)$ est décroissante et qu'elle est minorée. Ces deux conditions sont exactement les hypothèses du second cas du théorème. Il existe donc un réel $m$ tel que $u_n\ge m$ pour tout $n$, et la suite converge vers sa borne inférieure.

**Étape 3 — Conclure.**
La convergence est garantie. Là encore, les deux hypothèses sont indispensables : la suite $u_n=-n$ est décroissante mais non minorée, et elle diverge vers $-\infty$. L'affirmation est vraie.

> **Conclusion.** La réponse est « vrai ».`,
    r`**Étape 1 — Établir la stabilité de $[0\,;\,\frac12]$.**
Pour $f(x)=\frac{x^2+x}{2}$, on a $f(0)=0$ et $f\left(\frac12\right)=\frac{\frac14+\frac12}{2}=\frac38\le\frac12$. La fonction $f$ est croissante sur $[0\,;\,+\infty[$, donc $f([0\,;\,\frac12])\subset[0\,;\,\frac12]$. Comme $u_0=\frac12$, tous les termes restent dans $[0\,;\,\frac12]$.

**Étape 2 — Utiliser la convergence admise.**
La suite converge vers $L$ et $f$ est continue, donc $L=f(L)$ :
$$L=\frac{L^2+L}{2},\qquad\text{soit}\qquad L^2-L=0,\qquad L(L-1)=0.$$

**Étape 3 — Sélectionner la racine.**
Les solutions sont $L=0$ et $L=1$. Or $u_n\in[0\,;\,\frac12]$ pour tout $n$, donc $L\in[0\,;\,\frac12]$. La valeur $1$ est exclue et $L=0$. On peut aussi vérifier que $f(x)-x=\frac{x(x-1)}{2}\le0$ sur $[0\,;\,\frac12]$, donc la suite est décroissante.

> **Conclusion.** On obtient $\boxed{0}$.`,
    r`**Étape 1 — Vérifier la proposition A.**
Pour $f(x)=\frac{x^2+3}{4}$, on a $f(1)=1$, $f(2)=\frac74$ et $f$ est croissante sur $[1\,;\,2]$. Donc $f([1\,;\,2])=[1\,;\,\frac74]\subset[1\,;\,2]$. La proposition A est vraie.

**Étape 2 — Vérifier les propositions B et C.**
On calcule $f(x)-x=\frac{x^2+3-4x}{4}=\frac{(x-1)(x-3)}{4}$. Sur $[1\,;\,2]$, on a $x-1\ge0$ et $x-3<0$, donc $f(x)-x\le0$ : B est vraie. Comme $u_0=2\in[1\,;\,2]$ et que la suite reste dans cet intervalle, $u_{n+1}-u_n=f(u_n)-u_n\le0$ : la suite est décroissante, C est vraie.

**Étape 3 — Écarter la proposition D.**
Les points fixes de $f$ sont $1$ et $3$. La suite converge vers un point fixe situé dans $[1\,;\,2]$, donc vers $1$ et non vers $3$. La proposition D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $f([1\,;\,2])\subset[1\,;\,2]$ », la proposition B : « Pour tout $x\in[1\,;\,2]$, $f(x)-x\le0$. » et la proposition C : « La suite $(u_n)$ est décroissante. ».`,
    r`**Étape 1 — Établir la stabilité de $[0\,;\,2]$.**
Pour $f(x)=\frac{x^2}{4}+1$, on a $f(0)=1$ et $f(2)=2$. La fonction $f$ est croissante sur $[0\,;\,+\infty[$, donc $f([0\,;\,2])=[1\,;\,2]\subset[0\,;\,2]$. Comme $u_0=0\in[0\,;\,2]$, la suite est définie et reste dans $[0\,;\,2]$.

**Étape 2 — Écrire l'équation du point fixe.**
La suite converge vers $L$ et $f$ est continue, donc $L=f(L)$ :
$$L=\frac{L^2}{4}+1.$$

**Étape 3 — Résoudre et conclure.**
On multiplie par $4$ : $4L=L^2+4$, soit $L^2-4L+4=0$, c'est-à-dire $(L-2)^2=0$. La seule solution est $L=2$. On vérifie que $f(x)-x=\frac{(x-2)^2}{4}\ge0$, ce qui confirme que la suite est croissante vers $2$.

> **Conclusion.** On obtient $\boxed{2}$.`,
    r`**Étape 1 — Montrer que la suite reste dans $[0\,;\,2]$.**
Pour $f(x)=\frac{x^2}{4}+1$, on a $f([0\,;\,2])=[1\,;\,2]\subset[0\,;\,2]$ et $u_0=0\in[0\,;\,2]$. Par récurrence, $u_n\in[0\,;\,2]$ pour tout $n$.

**Étape 2 — Montrer que la suite est croissante.**
On a
$$u_{n+1}-u_n=f(u_n)-u_n=\frac{u_n^2}{4}+1-u_n=\frac{(u_n-2)^2}{4}\ge0.$$
La suite est donc croissante.

**Étape 3 — Conclure avec le théorème de convergence monotone.**
La suite est croissante et majorée par $2$ : elle converge d'après le théorème de convergence monotone. La proposition A est insuffisante car une suite croissante et minorée ne converge pas forcément. La proposition C est fausse (la suite est croissante) et la proposition D est fausse car $u_1=1$, $u_2=1{,}25>1$. C'est la proposition B.

> **Conclusion.** La bonne réponse est la proposition B : « La suite est croissante et majorée par $2$ ».`,
    r`**Étape 1 — Traduire l'hypothèse sur $f(x)-x$.**
On suppose que $f(x)-x>0$ pour tout $x\in I$. En particulier, pour tout entier $n$, comme $u_n\in I$, on peut remplacer $x$ par $u_n$ :
$$f(u_n)-u_n>0.$$

**Étape 2 — Reconnaître $u_{n+1}-u_n$.**
Or $u_{n+1}=f(u_n)$, donc l'inégalité précédente s'écrit
$$u_{n+1}-u_n>0.$$

**Étape 3 — Conclure.**
Comme $u_{n+1}>u_n$ pour tout entier $n$, la suite $(u_n)$ est strictement croissante. L'affirmation est vraie. C'est exactement le critère de monotonie obtenu en étudiant le signe de $f(x)-x$ sur $I$.

> **Conclusion.** La réponse est « vrai ».`,
    r`**Étape 1 — Vérifier la stabilité et la monotonie.**
Pour $f(x)=\sqrt{x+6}$ et $I=[0\,;\,3]$, on a $f(0)=\sqrt6\in[0\,;\,3]$, $f(3)=3$ et $f$ est croissante, donc $f([0\,;\,3])\subset[0\,;\,3]$. De plus $f(x)-x=\sqrt{x+6}-x>0$ pour $x\in[0\,;\,3[$ car $x+6>x^2$ équivaut à $(x-3)(x+2)<0$. La suite est donc croissante et majorée par $3$ : elle converge.

**Étape 2 — Écrire l'équation du point fixe.**
La suite converge vers $L\in[0\,;\,3]$ et $f$ est continue, donc $L=f(L)$ :
$$L=\sqrt{L+6}.$$

**Étape 3 — Résoudre et sélectionner.**
En élevant au carré pour $L\ge0$ : $L^2=L+6$, soit $L^2-L-6=0$, de racines $3$ et $-2$. La racine négative est exclue, donc $L=3$.

> **Conclusion.** On obtient $\boxed{3}$.`,
    r`**Étape 1 — Vérifier la proposition A.**
On résout $f(L)=L$ avec $f(x)=\frac{4x+1}{x+4}$ :
$$L=\frac{4L+1}{L+4},\qquad L^2+4L=4L+1,\qquad L^2=1.$$
Les points fixes sont donc $1$ et $-1$. La proposition A est vraie.

**Étape 2 — Vérifier les propositions B et C.**
Sur $[0\,;\,1]$, on a $f(0)=\frac14$ et $f(1)=1$, et $f$ est croissante (sa dérivée vaut $\frac{15}{(x+4)^2}>0$), donc $f([0\,;\,1])\subset[\frac14\,;\,1]\subset[0\,;\,1]$. Par récurrence, $u_n\in[0\,;\,1]$ : B est vraie. Puis
$$f(x)-x=\frac{4x+1-x^2-4x}{x+4}=\frac{1-x^2}{x+4}\ge0$$
sur $[0\,;\,1]$, donc $u_{n+1}-u_n\ge0$ : la suite est croissante, C est vraie.

**Étape 3 — Écarter la proposition D.**
La suite est croissante et majorée par $1$, donc elle converge vers un point fixe situé dans $[0\,;\,1]$, c'est-à-dire vers $1$, et non vers $-1$. La proposition D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Les points fixes de $f$ sont $1$ et $-1$. », la proposition B : « Pour tout $n$, $u_n\in[0\,;\,1]$. » et la proposition C : « La suite $(u_n)$ est croissante. ».`,
  ],
  "tle-suites-limites-p8-s2": [
    r`**Étape 1 — Écrire l'équation du point fixe.**
Le point fixe $\alpha$ vérifie $\alpha=a\alpha+b$, c'est-à-dire
$$\alpha-a\alpha=b,\qquad\text{soit}\qquad (1-a)\alpha=b.$$

**Étape 2 — Diviser par $1-a$.**
Comme $a\ne1$, on peut diviser par $1-a$ et obtenir
$$\alpha=\frac{b}{1-a}.$$
C'est la proposition C.

**Étape 3 — Écarter les autres propositions.**
La proposition A est l'opposé de la bonne expression, la proposition B additionne $1+a$ au dénominateur, et la proposition D oublie le dénominateur $1-a$. Seule la proposition C est correcte.

> **Conclusion.** La bonne réponse est la proposition C : « $\frac{b}{1-a}$ ».`,
    r`**Étape 1 — Écrire l'équation du point fixe.**
Le point fixe $\alpha$ de la relation $u_{n+1}=0{,}5u_n+2$ vérifie
$$\alpha=0{,}5\alpha+2.$$

**Étape 2 — Résoudre.**
On retire $0{,}5\alpha$ aux deux membres : $0{,}5\alpha=2$, donc
$$\alpha=\frac{2}{0{,}5}=4.$$

**Étape 3 — Vérifier.**
On a bien $0{,}5\times4+2=2+2=4$. Le point fixe de la relation est donc $4$. On peut aussi vérifier que $u_n=4-4\times0{,}5^n$ et que cette suite converge vers $4$.

> **Conclusion.** On obtient $\boxed{4}$.`,
    r`**Étape 1 — Calculer $v_{n+1}$.**
On pose $v_n=u_n-\alpha$ avec $\alpha=\frac{b}{1-a}$. Alors
$$v_{n+1}=u_{n+1}-\alpha=a u_n+b-\alpha.$$

**Étape 2 — Utiliser la relation $b=\alpha(1-a)$.**
Comme $\alpha=a\alpha+b$, on a $b=\alpha(1-a)=\alpha-a\alpha$. Donc
$$v_{n+1}=a u_n+\alpha-a\alpha-\alpha=a u_n-a\alpha=a(u_n-\alpha)=a v_n.$$

**Étape 3 — Conclure.**
La suite $(v_n)$ vérifie $v_{n+1}=a v_n$ pour tout $n$ : elle est géométrique de raison $a$. L'affirmation est vraie.

> **Conclusion.** La réponse est « vrai ».`,
    r`**Étape 1 — Calculer $u_1$.**
On a $u_0=0$ et $u_{n+1}=3u_n+2$, donc
$$u_1=3u_0+2=3\times0+2=2.$$

**Étape 2 — Calculer $u_2$.**
On remplace $u_1$ par sa valeur :
$$u_2=3u_1+2=3\times2+2=8.$$

**Étape 3 — Vérifier par la formule explicite.**
Le point fixe vaut $\alpha=\frac{2}{1-3}=-1$, donc $u_n=-1+(0+1)3^n=3^n-1$. Pour $n=2$, on obtient $9-1=8$, ce qui confirme le calcul direct.

> **Conclusion.** On obtient $\boxed{8}$.`,
    r`**Étape 1 — Trouver le point fixe.**
On résout $\alpha=2\alpha-3$ : on obtient $\alpha=3$. Donc
$$u_n=3+(u_0-3)2^n=3-3\times2^n.$$
C'est la proposition A.

**Étape 2 — Vérifier les premiers termes.**
On a $u_0=3-3=0$, $u_1=3-6=-3$ et $u_2=3-12=-9$. Or la relation donne $u_1=2\times0-3=-3$ et $u_2=2\times(-3)-3=-9$, ce qui est cohérent.

**Étape 3 — Écarter les autres propositions.**
La proposition B donne $u_1=9$ au lieu de $-3$, la proposition C donne $u_1=1$, et la proposition D donne $u_1=3$. Seule la proposition A convient.

> **Conclusion.** La bonne réponse est la proposition A : « $3-3\times2^n$ ».`,
    r`**Étape 1 — Déterminer le point fixe.**
Pour $u_{n+1}=0{,}5u_n+3$, le point fixe vérifie $\alpha=0{,}5\alpha+3$, donc $0{,}5\alpha=3$ et
$$\alpha=6.$$

**Étape 2 — Écrire la formule explicite.**
On a $u_n=\alpha+(u_0-\alpha)(0{,}5)^n$, c'est-à-dire
$$u_n=6+(1-6)\times0{,}5^n=6-5\times0{,}5^n.$$

**Étape 3 — Conclure.**
Comme $|0{,}5|<1$, on a $0{,}5^n\to0$ et donc $u_n\to6$. La limite de la suite est $6$.

> **Conclusion.** On obtient $\boxed{6}$.`,
    r`**Étape 1 — Calculer $v_{n+1}$.**
On a $v_{n+1}=u_{n+1}-\alpha=a u_n+b-\alpha$. Or $\alpha=a\alpha+b$, donc $b-\alpha=-a\alpha$. Ainsi
$$v_{n+1}=a u_n-a\alpha=a(u_n-\alpha)=a v_n.$$

**Étape 2 — Conclure sur la nature.**
La suite $(v_n)$ vérifie $v_{n+1}=a v_n$ : c'est une suite géométrique de raison $a$. C'est la proposition B.

**Étape 3 — Écarter les autres propositions.**
La proposition A confond suite arithmétique et suite géométrique. La proposition C donne une raison $\alpha$ au lieu de $a$, et la proposition D est fausse en général : $(v_n)$ n'est constante que si $v_0=0$.

> **Conclusion.** La bonne réponse est la proposition B : « géométrique de raison $a$ ».`,
    r`**Étape 1 — Déterminer le point fixe.**
Pour $u_{n+1}=a u_n+b$, le point fixe est $\alpha=\frac{b}{1-a}$. Ici $|a|<1$, donc la suite peut s'écrire
$$u_n=\alpha+(u_0-\alpha)a^n.$$

**Étape 2 — Étudier la limite.**
Comme $|a|<1$, on a $\lim_{n\to+\infty}a^n=0$. Donc
$$\lim_{n\to+\infty}u_n=\alpha+(u_0-\alpha)\times0=\alpha=\frac{b}{1-a}.$$

**Étape 3 — Conclure.**
La suite converge bien vers $\frac{b}{1-a}$, quelle que soit la valeur de $u_0$. L'affirmation est vraie.

> **Conclusion.** La réponse est « vrai ».`,
    r`**Étape 1 — Déterminer le point fixe.**
Pour $u_{n+1}=0{,}5u_n-1$, on résout $\alpha=0{,}5\alpha-1$, soit $0{,}5\alpha=-1$, donc
$$\alpha=-2.$$

**Étape 2 — Écrire la formule explicite.**
On a $u_n=\alpha+(u_0-\alpha)(0{,}5)^n$, c'est-à-dire
$$u_n=-2+(2+2)\times0{,}5^n=-2+4\times0{,}5^n.$$

**Étape 3 — Conclure.**
Comme $|0{,}5|<1$, on a $0{,}5^n\to0$, donc $u_n\to-2$. La limite de la suite est $-2$.

> **Conclusion.** On obtient $\boxed{-2}$.`,
    r`**Étape 1 — Vérifier la proposition A.**
Le point fixe vérifie $\alpha=3\alpha-2$, soit $2\alpha=2$, donc $\alpha=1$. La proposition A est vraie.

**Étape 2 — Vérifier la proposition B.**
On a $u_n=\alpha+(u_0-\alpha)3^n=1+(0-1)3^n=1-3^n$. La proposition B est vraie.

**Étape 3 — Vérifier C et écarter D.**
Comme $3^n$ est strictement croissante, $u_n=1-3^n$ est strictement décroissante : C est vraie. Enfin $3^n\to+\infty$, donc $u_n\to-\infty$ : la suite ne converge pas vers $1$, la proposition D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Le point fixe est $\alpha=1$. », la proposition B : « Pour tout $n$, $u_n=1-3^n$. » et la proposition C : « La suite $(u_n)$ est décroissante. ».`,
    r`**Étape 1 — Déterminer le point fixe.**
Pour $u_{n+1}=2u_n-3$, on résout $\alpha=2\alpha-3$, d'où $\alpha=3$.

**Étape 2 — Écrire la formule explicite.**
On a $u_0=2$, donc
$$u_n=3+(u_0-3)2^n=3+(2-3)2^n=3-2^n.$$

**Étape 3 — Calculer $u_3$.**
Pour $n=3$, on obtient
$$u_3=3-2^3=3-8=-5.$$
On peut vérifier terme à terme : $u_1=2\times2-3=1$, $u_2=2\times1-3=-1$ et $u_3=2\times(-1)-3=-5$, ce qui confirme le résultat obtenu par la formule explicite. La suite est décroissante et tend vers $-\infty$ car $2>1$.

> **Conclusion.** On obtient $\boxed{-5}$.`,
    r`**Étape 1 — Écrire la formule explicite.**
Pour $u_{n+1}=a u_n+b$ avec $a\ne1$, on a $\alpha=\frac{b}{1-a}$ et
$$u_n=\alpha+(u_0-\alpha)a^n.$$

**Étape 2 — Étudier la limite.**
Comme $u_0\ne\alpha$, le facteur $u_0-\alpha$ est non nul. Si $|a|<1$, alors $a^n\to0$ et $u_n\to\alpha$ : la suite converge. Si $|a|>1$, $|a|^n\to+\infty$ et la suite n'est pas bornée, donc diverge. Si $a=-1$, la suite alterne entre deux valeurs distinctes et diverge. Le cas $a=1$ est exclu.

**Étape 3 — Conclure.**
La suite converge si et seulement si $|a|<1$. C'est la proposition C. Les propositions A et D ne donnent que des cas particuliers de divergence, et la proposition B est trop restrictive.

> **Conclusion.** La bonne réponse est la proposition C : « $|a|<1$ ».`,
    r`**Étape 1 — Calculer $v_0$.**
Si $u_0=\alpha$, alors $v_0=u_0-\alpha=0$. Or la suite $(v_n)$ définie par $v_n=u_n-\alpha$ est géométrique de raison $a$.

**Étape 2 — En déduire $v_n$ puis $u_n$.**
Une suite géométrique de premier terme $v_0=0$ est nulle : $v_n=0\times a^n=0$ pour tout $n$. Donc
$$u_n=\alpha+v_n=\alpha.$$

**Étape 3 — Conclure.**
La suite est constante égale à $\alpha$. On peut aussi le voir directement : $u_1=a\alpha+b=\alpha$ par définition de $\alpha$, puis de proche en proche $u_n=\alpha$. L'affirmation est vraie.

> **Conclusion.** La réponse est « vrai ».`,
    r`**Étape 1 — Déterminer le point fixe.**
Pour $u_{n+1}=0{,}75u_n+2$, on résout $\alpha=0{,}75\alpha+2$, soit $0{,}25\alpha=2$, donc
$$\alpha=8.$$

**Étape 2 — Écrire la formule explicite.**
On a alors
$$u_n=8+(u_0-8)\times0{,}75^n=8-8\times0{,}75^n.$$

**Étape 3 — Conclure.**
Comme $|0{,}75|<1$, on a $0{,}75^n\to0$ et donc $u_n\to8$. La suite est croissante et majorée par $8$, ce qui est cohérent avec la limite trouvée. La limite de la suite est $8$.

> **Conclusion.** On obtient $\boxed{8}$.`,
    r`**Étape 1 — Vérifier la proposition A.**
Le point fixe vérifie $\alpha=0{,}5\alpha+1$, donc $0{,}5\alpha=1$ et $\alpha=2$. La proposition A est vraie.

**Étape 2 — Vérifier les propositions B et C.**
On pose $v_n=u_n-2$. La suite $(v_n)$ est géométrique de raison $a=0{,}5$. Comme $v_0=u_0-2=-2$, on a $v_n=-2\left(\frac12\right)^n$ : la proposition B est vraie. Puis $u_n=2+v_n=2-2\left(\frac12\right)^n$ : la proposition C est vraie.

**Étape 3 — Écarter la proposition D.**
On a $u_0=0$, $u_1=1$, $u_2=1{,}5$ : la suite est croissante, car $u_{n+1}-u_n=1-0{,}5u_n>0$ pour $u_n<2$, ce qui est le cas ici. La proposition D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $\alpha=2$ », la proposition B : « La suite $(v_n)$ définie par $v_n=u_n-2$ est géométrique de raison $\frac12$. » et la proposition C : « $u_n=2-2\left(\frac12\right)^n$ ».`,
    r`**Étape 1 — Déterminer le point fixe.**
Pour $u_{n+1}=-0{,}5u_n+3$, on résout
$$\alpha=-0{,}5\alpha+3,\qquad 1{,}5\alpha=3,\qquad \alpha=2.$$

**Étape 2 — Écrire la formule explicite.**
Avec $u_0=1$, on a
$$u_n=2+(1-2)(-0{,}5)^n=2-(-0{,}5)^n.$$

**Étape 3 — Conclure.**
Comme $|-0{,}5|=0{,}5<1$, on a $(-0{,}5)^n\to0$ et donc $u_n\to2$. La limite de la suite est $2$. On vérifie que $u_0=1$, $u_1=2{,}5$, $u_2=1{,}75$ : la suite oscille autour de $2$ en s'en rapprochant.

> **Conclusion.** On obtient $\boxed{2}$.`,
    r`**Étape 1 — Déterminer le point fixe.**
Pour $u_{n+1}=-u_n+2$, on a $a=-1$ et $b=2$. Le point fixe vaut
$$\alpha=\frac{b}{1-a}=\frac{2}{1-(-1)}=1.$$

**Étape 2 — Écrire la formule explicite.**
Avec $u_0=0$, on obtient
$$u_n=1+(0-1)(-1)^n=1-(-1)^n.$$

**Étape 3 — Calculer les termes et conclure.**
Si $n$ est pair, $(-1)^n=1$ et $u_n=0$. Si $n$ est impair, $(-1)^n=-1$ et $u_n=2$. La suite alterne donc entre $0$ et $2$ : elle ne converge pas et ne tend pas vers $+\infty$. C'est la proposition C.

> **Conclusion.** La bonne réponse est la proposition C : « diverge en alternant entre $0$ et $2$ ».`,
    r`**Étape 1 — Écrire la formule explicite.**
Pour $u_{n+1}=a u_n+b$ avec $a\ne1$, on a $\alpha=\frac{b}{1-a}$ et
$$u_n=\alpha+(u_0-\alpha)a^n.$$

**Étape 2 — Étudier la croissance de $|a|^n$.**
Comme $|a|>1$, on peut écrire $|a|=1+r$ avec $r>0$. La suite $|a|^n$ tend vers $+\infty$. Or $u_0\ne\alpha$, donc $u_0-\alpha\ne0$ et
$$|u_n|=|a|^n\left|a^{-n}\alpha+(u_0-\alpha)\right|.$$
Le terme entre parenthèses tend vers $u_0-\alpha\ne0$, tandis que $|a|^n\to+\infty$.

**Étape 3 — Conclure.**
La suite $(u_n)$ n'est pas bornée : c'est vrai. Si $a>1$, elle diverge vers $+\infty$ ou $-\infty$ selon le signe de $u_0-\alpha$ ; si $a<-1$, elle diverge en oscillant avec une amplitude qui grandit.

> **Conclusion.** La réponse est « vrai ».`,
    r`**Étape 1 — Déterminer le point fixe.**
Pour $u_{n+1}=2u_n+1$, on résout $\alpha=2\alpha+1$, soit $\alpha=-1$.

**Étape 2 — Écrire la formule explicite.**
Avec $u_0=1$, on a
$$u_n=-1+(1-(-1))2^n=-1+2\times2^n=2^{n+1}-1.$$

**Étape 3 — Calculer $u_4$.**
Pour $n=4$, on obtient
$$u_4=2^{5}-1=32-1=31.$$
On peut vérifier les premiers termes : $u_1=3$, $u_2=7$, $u_3=15$, $u_4=31$.

> **Conclusion.** On obtient $\boxed{31}$.`,
    r`**Étape 1 — Vérifier la proposition A.**
Le point fixe vérifie $\alpha=-3\alpha+8$, soit $4\alpha=8$, donc $\alpha=2$. La proposition A est vraie.

**Étape 2 — Vérifier la proposition B.**
Avec $u_0=0$, on a
$$u_n=\alpha+(u_0-\alpha)(-3)^n=2+(0-2)(-3)^n=2-2(-3)^n.$$
La proposition B est vraie.

**Étape 3 — Vérifier C et écarter D.**
Les premiers termes sont $u_0=0$, $u_1=8$, $u_2=-16$, $u_3=56$ : ils changent de signe et leur valeur absolue augmente, donc la suite n'est ni monotone ni bornée. C est vraie. Comme $|{-3}|=3>1$, la suite ne converge pas vers $2$ : D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $\alpha=2$ », la proposition B : « $u_n=2-2(-3)^n$ » et la proposition C : « La suite $(u_n)$ n'est ni monotone ni bornée. ».`,
  ],
  "tle-suites-limites-p9-s0": [
    r`**Étape 1 — Calculer les premiers termes.**
On a $u_0=(-1)^0=1$, $u_1=-1$, $u_2=1$, $u_3=-1$. La suite prend alternativement les valeurs $1$ et $-1$.

**Étape 2 — Étudier la bornitude et la convergence.**
Pour tout $n$, $|u_n|=1$, donc la suite est bornée. En revanche, les termes pairs tendent vers $1$ et les termes impairs vers $-1$ : la suite n'a pas de limite unique, donc elle diverge.

**Étape 3 — Écarter les autres propositions.**
La proposition A confond « bornée » et « convergente ». La proposition B est fausse car la suite ne se rapproche pas de $-1$ (elle alterne). La proposition C est fausse car $|u_n|=1$. La proposition D est exacte.

> **Conclusion.** La bonne réponse est la proposition D : « est bornée mais divergente ».`,
    r`**Étape 1 — Reconnaître une suite géométrique.**
La suite $(u_n)$ définie par $u_n=\left(\frac12\right)^n$ est géométrique de raison $q=\frac12$ et de premier terme $u_0=1$.

**Étape 2 — Appliquer le théorème de limite.**
Pour une suite géométrique de raison $q$, on a $q^n\to0$ si et seulement si $|q|<1$. Ici $|q|=\frac12<1$, donc
$$\lim_{n\to+\infty}\left(\frac12\right)^n=0.$$

**Étape 3 — Conclure.**
La suite se rapproche de $0$ sans jamais l'atteindre : ses termes sont $1$, $0{,}5$, $0{,}25$, $0{,}125$. La limite cherchée est $0$.

> **Conclusion.** On obtient $\boxed{0}$.`,
    r`**Étape 1 — Utiliser la définition d'une suite bornée.**
Une suite $(u_n)$ est bornée s'il existe un réel $M$ tel que $|u_n|\le M$ pour tout $n$.

**Étape 2 — Vérifier la condition.**
Pour $u_n=(-1)^n$, on a $|u_n|=|(-1)^n|=1$ pour tout entier $n$. On peut donc choisir $M=1$ :
$$|u_n|\le1\qquad\text{pour tout }n\in\mathbb{N}.$$

**Étape 3 — Conclure.**
La suite est bornée. Attention, cela ne signifie pas qu'elle converge : elle alterne en effet entre $1$ et $-1$ et elle est divergente. L'affirmation est vraie.

> **Conclusion.** La réponse est « vrai ».`,
    r`**Étape 1 — Étudier le terme $\frac1n$.**
Pour $n\ge1$, on sait que la suite $\left(\frac1n\right)$ tend vers $0$ quand $n$ tend vers $+\infty$, car $\frac1n$ devient aussi petit que l'on veut.

**Étape 2 — Utiliser les opérations sur les limites.**
La suite $(u_n)$ est définie par $u_n=2-\frac1n$. La constante $2$ a pour limite $2$ et $\frac1n\to0$, donc
$$\lim_{n\to+\infty}u_n=2-0=2.$$

**Étape 3 — Conclure.**
La limite cherchée est $2$. On peut vérifier que $u_n=2-\frac1n<2$ pour tout $n$, tout en convergeant vers $2$ : c'est un exemple classique de passage à la limite dans une inégalité stricte.

> **Conclusion.** On obtient $\boxed{2}$.`,
    r`**Étape 1 — Rappeler le théorème de référence.**
Pour un réel $q$, la suite géométrique $(q^n)$ converge vers $0$ si et seulement si $|q|<1$. La condition porte donc sur la valeur absolue de $q$, et pas seulement sur le signe de $q$.

**Étape 2 — Vérifier la proposition A.**
Si $|q|<1$, alors $q^n\to0$ : c'est exactement le théorème. La proposition A est vraie.

**Étape 3 — Écarter les autres propositions.**
La proposition B est fausse : avec $q=-2$, on a $q<1$ mais $(-2)^n$ diverge. La proposition C correspond à $|q|>1$, où $|q^n|$ tend vers $+\infty$. La proposition D donne $q=1$, pour lequel $q^n=1$ ne tend pas vers $0$. Seule la proposition A convient.

> **Conclusion.** La bonne réponse est la proposition A : « $|q|<1$ ».`,
    r`**Étape 1 — Identifier la raison.**
La suite $u_n=\left(-\frac12\right)^n$ est géométrique de raison $q=-\frac12$, avec $u_0=1$.

**Étape 2 — Calculer la valeur absolue de la raison.**
On a
$$|q|=\left|-\frac12\right|=\frac12<1.$$

**Étape 3 — Appliquer le théorème et conclure.**
Comme $|q|<1$, la suite géométrique $(q^n)$ converge vers $0$. Le signe alterné des termes ne change pas la limite : $u_0=1$, $u_1=-0{,}5$, $u_2=0{,}25$, $u_3=-0{,}125$, et ces valeurs se rapprochent de $0$ en alternant.

> **Conclusion.** On obtient $\boxed{0}$.`,
    r`**Étape 1 — Étudier la valeur absolue.**
Pour $u_n=(-2)^n$, on a
$$|u_n|=|(-2)^n|=2^n.$$

**Étape 2 — Étudier la limite de la valeur absolue.**
Comme $2>1$, la suite géométrique $(2^n)$ tend vers $+\infty$. Donc $|u_n|\to+\infty$ : la suite $(u_n)$ n'est pas bornée et ses termes changent de signe.

**Étape 3 — Écarter les autres propositions.**
La proposition A est exacte : il n'y a pas de limite finie. La proposition B est fausse car les valeurs absolues des termes grandissent. La proposition C est fausse car la suite n'est pas bornée. La proposition D est fausse car la suite ne se rapproche pas de $-2$.

> **Conclusion.** La bonne réponse est la proposition A : « n'a pas de limite finie ».`,
    r`**Étape 1 — Rappeler la définition d'une suite divergente.**
Une suite divergente est une suite qui n'admet pas de limite finie. Cela ne signifie pas forcément que ses termes tendent vers $+\infty$ ou vers $-\infty$.

**Étape 2 — Donner un contre-exemple.**
La suite $u_n=(-1)^n$ est divergente : ses termes valent alternativement $1$ et $-1$, donc elle n'a pas de limite. Pourtant elle ne tend ni vers $+\infty$ ni vers $-\infty$, car elle reste bornée.

**Étape 3 — Conclure.**
Une suite divergente peut être bornée et osciller. L'affirmation est donc fausse.

> **Conclusion.** La réponse est « faux ».`,
    r`**Étape 1 — Reconnaître la limite de $\left(\frac12\right)^n$.**
Comme $\left|\frac12\right|<1$, la suite géométrique de raison $\frac12$ tend vers $0$ :
$$\lim_{n\to+\infty}\left(\frac12\right)^n=0.$$

**Étape 2 — Utiliser la somme d'une limite finie.**
Pour tout $n$, $u_n=\left(\frac12\right)^n+3$. La limite d'une somme est la somme des limites lorsque les deux limites existent et sont finies. Donc
$$\lim_{n\to+\infty}u_n=0+3=3.$$

**Étape 3 — Conclure.**
La limite cherchée est $3$. On observe que la suite est décroissante et minorée par $3$, ce qui est cohérent avec cette limite.

> **Conclusion.** On obtient $\boxed{3}$.`,
    r`**Étape 1 — Vérifier la proposition A.**
Toute suite convergente est bornée : si $u_n\to L$, alors à partir d'un certain rang $|u_n-L|\le1$, donc $|u_n|\le|L|+1$, et les premiers termes sont en nombre fini. La proposition A est vraie.

**Étape 2 — Écarter B et D.**
La réciproque est fausse : la suite $(-1)^n$ est bornée et divergente, donc B est fausse. De même, une suite divergente ne tend pas nécessairement vers $\pm\infty$ : $(-1)^n$ est encore un contre-exemple, donc D est fausse.

**Étape 3 — Vérifier la proposition C.**
La suite $u_n=(-1)^n$ vérifie $|u_n|=1$ pour tout $n$ : elle est bornée. Elle alterne entre $1$ et $-1$ et n'a donc pas de limite : elle est divergente. La proposition C est vraie.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Toute suite convergente est bornée. » et la proposition C : « La suite de terme général $(-1)^n$ est bornée et divergente. ».`,
    r`**Étape 1 — Traduire la condition avec la valeur absolue.**
Ici $u_n=\frac1n>0$, donc $|u_n|=\frac1n$. On cherche les entiers $n\ge1$ tels que
$$\left|u_n\right|<0{,}01,\qquad\text{c'est-à-dire}\qquad \frac1n<\frac1{100}.$$

**Étape 2 — Résoudre l'inégalité.**
Comme $n>0$, l'inégalité $\frac1n<\frac1{100}$ équivaut à $n>100$. Les entiers qui conviennent sont donc $101,102,103,\ldots$

**Étape 3 — Conclure.**
Le plus petit entier $N$ tel que la propriété soit vraie pour tout $n\ge N$ est $N=101$. Bien noter que $n=100$ ne convient pas, car $\frac1{100}=0{,}01$ n'est pas strictement inférieur à $0{,}01$.

> **Conclusion.** On obtient $\boxed{101}$.`,
    r`**Étape 1 — Étudier chaque expression.**
La somme $+\infty+\infty$ vaut $+\infty$ : ce n'est pas une forme indéterminée. Le quotient $\frac{1}{+\infty}$ tend vers $0$ : ce n'est pas non plus une forme indéterminée. Le produit $+\infty\times2$ vaut $+\infty$.

**Étape 2 — Reconnaître le produit $0\times(+\infty)$.**
Dans le produit $0\times(+\infty)$, un facteur tend vers $0$ et l'autre vers $+\infty$. Le résultat dépend de la vitesse respective des deux facteurs : on ne peut pas décider a priori. C'est une forme indéterminée.

**Étape 3 — Conclure.**
Parmi les quatre expressions, seule $0\times(+\infty)$ est une forme indéterminée. C'est la proposition B.

> **Conclusion.** La bonne réponse est la proposition B : « $0\times(+\infty)$ ».`,
    r`**Étape 1 — Rappeler la règle de passage à la limite.**
Si deux suites satisfont $u_n\le v_n$ pour tout $n$ assez grand et si elles convergent respectivement vers $L$ et $M$, alors $L\le M$. Les inégalités strictes deviennent larges à la limite.

**Étape 2 — Construire un contre-exemple.**
Prenons $u_n=2-\frac1n$ pour $n\ge1$. Pour tout $n$, on a $u_n<2$. Or
$$\lim_{n\to+\infty}u_n=2.$$
La limite vaut donc $2$, et non un réel strictement inférieur à $2$.

**Étape 3 — Conclure.**
On peut seulement affirmer $L\le2$. L'affirmation proposée, avec une inégalité stricte, est fausse.

> **Conclusion.** La réponse est « faux ».`,
    r`**Étape 1 — Reconnaître une somme géométrique.**
La somme $S$ comporte $5$ termes : les puissances de $\frac12$ vont de l'exposant $0$ à l'exposant $4$. C'est la somme des $5$ premiers termes d'une suite géométrique de raison $q=\frac12$ et de premier terme $1$.

**Étape 2 — Appliquer la formule.**
Pour $q\ne1$ et $n+1$ termes,
$$S=u_0\frac{1-q^{n+1}}{1-q}=1\times\frac{1-\left(\frac12\right)^5}{1-\frac12}.$$

**Étape 3 — Calculer.**
On a $\left(\frac12\right)^5=\frac1{32}$ et $1-\frac12=\frac12$, donc
$$S=\frac{\frac{31}{32}}{\frac12}=\frac{31}{32}\times2=\frac{31}{16}=1{,}9375.$$

> **Conclusion.** On obtient $\boxed{1{,}9375}$.`,
    r`**Étape 1 — Vérifier la proposition A.**
Si $|q|<1$, la suite géométrique $(q^n)$ tend vers $0$ : c'est le théorème du cours. La proposition A est vraie.

**Étape 2 — Écarter la proposition B.**
La condition $q<1$ ne suffit pas : avec $q=-2$, on a bien $q<1$, mais $(-2)^n$ n'a pas de limite finie, puisque $|(-2)^n|=2^n\to+\infty$. Il faut la valeur absolue. La proposition B est fausse.

**Étape 3 — Vérifier C et écarter D.**
Pour $q\ne1$, la somme de $n+1$ termes $1+q+\cdots+q^n$ vaut $\frac{1-q^{n+1}}{1-q}$ : la proposition C est vraie. Le quotient $\frac{+\infty}{+\infty}$ est une forme indéterminée, on ne peut pas le remplacer par $1$ : la proposition D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Si $|q|<1$, alors $q^n$ tend vers $0$. » et la proposition C : « Pour tout $q\ne1$, $1+q+\cdots+q^n=\frac{1-q^{n+1}}{1-q}$. ».`,
    r`**Étape 1 — Compter les termes.**
La somme $S_5=1+2+2^2+2^3+2^4+2^5$ comporte $6$ termes, car les exposants vont de $0$ à $5$. C'est le piège classique : l'exposant final $5$ ne signifie pas qu'il y a $5$ termes.

**Étape 2 — Appliquer la formule de la somme géométrique.**
C'est la somme des $6$ premiers termes d'une suite géométrique de raison $2$ et de premier terme $1$ :
$$S_5=\frac{1-2^{6}}{1-2}=\frac{1-64}{-1}=63.$$

**Étape 3 — Vérifier par le calcul direct.**
On additionne : $1+2+4+8+16+32=63$. Le résultat est cohérent.

> **Conclusion.** On obtient $\boxed{63}$.`,
    r`**Étape 1 — Appliquer le théorème de convergence monotone.**
Toute suite croissante et majorée converge. Ici $(u_n)$ est croissante et majorée par $5$, donc elle converge vers un réel $L$.

**Étape 2 — Encadrer la limite.**
La suite est majorée par $5$ : $u_n\le5$ pour tout $n$. En passant à la limite dans cette inégalité large, on obtient
$$L\le5.$$
La limite n'est donc pas strictement inférieure à $5$ en général.

**Étape 3 — Écarter les autres propositions.**
La limite n'est pas nécessairement égale à $5$ : par exemple $u_n=5-\frac1n$ est croissante, majorée par $5$, et converge vers $5$, mais $u_n=4-\frac1n$ converge vers $4<5$. Ainsi A et B sont fausses, et D est fausse car $L=5$ est possible. C'est la proposition C.

> **Conclusion.** La bonne réponse est la proposition C : « elle converge vers une limite $\le5$ ».`,
    r`**Étape 1 — Identifier le sens de l'inégalité à la limite.**
Si $u_n<2$ pour tout $n$ et si $u_n\to L$, on peut écrire $u_n\le2$ pour tout $n$. Le théorème de passage à la limite pour les inégalités larges donne alors
$$L\le2.$$

**Étape 2 — Vérifier que l'inégalité peut être large.**
La suite $u_n=2-\frac1n$ vérifie $u_n<2$ pour tout $n\ge1$ et converge vers $L=2$. La limite peut donc être égale à la borne $2$ : l'inégalité stricte ne se conserve pas.

**Étape 3 — Conclure.**
L'affirmation $L\le2$ est vraie, même si l'on ne peut pas affirmer $L<2$. La réponse est donc « vrai ».

> **Conclusion.** La réponse est « vrai ».`,
    r`**Étape 1 — Encadrer $u_n$.**
Pour tout entier $n\ge1$, l'énoncé donne
$$2-\frac1n\le u_n\le2+\frac1n.$$

**Étape 2 — Calculer les limites des bornes.**
Les deux suites encadrantes ont la même limite finie :
$$\lim_{n\to+\infty}\left(2-\frac1n\right)=2,\qquad \lim_{n\to+\infty}\left(2+\frac1n\right)=2.$$

**Étape 3 — Appliquer le théorème des gendarmes.**
Les inégalités valent pour tout $n\ge1$ et les deux bornes tendent vers $2$. D'après le théorème des gendarmes, la suite $(u_n)$ converge aussi vers $2$.

> **Conclusion.** On obtient $\boxed{2}$.`,
    r`**Étape 1 — Vérifier la proposition A.**
Si $u_n\to L$ et si $u_n\le3$ pour tout $n$, le théorème de passage à la limite dans une inégalité large donne $L\le3$. La proposition A est vraie.

**Étape 2 — Écarter la proposition B.**
L'équation $L=f(L)$ ne donne un candidat limite que si l'on a déjà prouvé que la suite converge. Par exemple $f(x)=2x$ possède le point fixe $0$, mais la suite définie par $u_0=1$ et $u_{n+1}=2u_n$ diverge vers $+\infty$. La proposition B est fausse.

**Étape 3 — Vérifier C et écarter D.**
Si une suite est croissante et non majorée, elle ne peut pas converger vers une limite finie (sinon elle serait majorée par cette limite), donc elle tend vers $+\infty$ : C est vraie. Enfin, pour le théorème des gendarmes, les deux bornes doivent avoir la même limite : avec $a_n\to0$ et $b_n\to1$, on ne peut rien conclure. Par exemple $u_n=\frac{1+(-1)^n}{2}$ vérifie $0\le u_n\le1$ et oscille entre $0$ et $1$. La proposition D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Si $u_n$ tend vers $L$ et si $u_n\le3$ pour tout $n$, alors $L\le3$. » et la proposition C : « Une suite croissante et non majorée diverge vers $+\infty$. ».`,
  ],
  "tle-suites-limites-p10-s0": [
    r`**Étape 1 — Réciter la définition de la convergence.**
Dire que $\lim u_n=L$ signifie :
$$\forall\varepsilon>0,\ \exists N\in\mathbb{N},\ \forall n\ge N,\ \lvert u_n-L\rvert<\varepsilon.$$

**Étape 2 — Nier quantificateur par quantificateur.**
La négation de « $\forall\varepsilon>0$ » est « $\exists\varepsilon>0$ » ; celle de « $\exists N\in\mathbb{N}$ » est « $\forall N\in\mathbb{N}$ » ; celle de « $\forall n\ge N$ » est « $\exists n\ge N$ ». Enfin, la négation de $\lvert u_n-L\rvert<\varepsilon$ est $\lvert u_n-L\rvert\ge\varepsilon$. On obtient :
$$\exists\varepsilon>0,\ \forall N\in\mathbb{N},\ \exists n\ge N,\ \lvert u_n-L\rvert\ge\varepsilon.$$

**Étape 3 — Éliminer les autres propositions.**
B conserve « $\forall\varepsilon>0$ » et « $\exists N$ » : faux. C remplace « $\forall N$ » par « $\exists N$ » : faux. D conserve « $\forall\varepsilon>0$ » et l'inégalité stricte : faux. La bonne réponse est A.

> **Conclusion.** La bonne réponse est la proposition A : « $\exists\varepsilon>0,\ \forall N\in\mathbb{N},\ \exists n\ge N,\ \lvert u_n-L\rvert\ge\varepsilon$ ».`,
    r`**Étape 1 — Traduire la condition.**
On cherche le plus petit entier $N$ tel que, pour tout $n\ge N$, $\left\lvert\frac1n\right\rvert<0{,}01$. Comme $n\ge 1$, cela équivaut à $\frac1n<\frac{1}{100}$, puis, en multipliant par $100n>0$, à $n>100$.

**Étape 2 — Trouver le plus petit entier.**
Les entiers $n$ qui vérifient $n>100$ sont $101,102,\ldots$ : le plus petit est $N=101$.

**Étape 3 — Vérifier le rang précédent.**
Pour $n=100$, on a $\lvert u_{100}\rvert=\frac{1}{100}=0{,}01$, qui n'est pas strictement inférieur à $0{,}01$. Pour $n=101$, $\frac{1}{101}<0{,}01$. Le rang $N=101$ est donc bien le plus petit qui convient.

> **Conclusion.** Le plus petit entier cherché est $\boxed{101}$.`,
    r`**Étape 1 — Rappeler la négation de la convergence.**
La négation de « $\lim u_n=L$ » s'écrit
$$\exists\varepsilon>0,\ \forall N\in\mathbb{N},\ \exists n\ge N,\ \lvert u_n-L\rvert\ge\varepsilon.$$

**Étape 2 — Identifier le quantificateur manquant.**
Dans « $\exists\varepsilon>0$, ... $N\in\mathbb{N}$, $\exists n\ge N$ », le quantificateur qui précède $N$ est la négation de « $\exists N\in\mathbb{N}$ » présent dans la définition : c'est « pour tout $N\in\mathbb{N}$ ».

**Étape 3 — Conclure.**
On obtient bien la formule complète : $\exists\varepsilon>0,\ \forall N\in\mathbb{N},\ \exists n\ge N,\ \lvert u_n-L\rvert\ge\varepsilon$. Le quantificateur à écrire en toutes lettres est donc « pour tout ».

> **Conclusion.** Le quantificateur manquant est « pour tout ».`,
    r`**Étape 1 — Justifier la proposition A.**
La négation de « $\lim u_n=L$ » est « $\exists\varepsilon>0,\ \forall N\in\mathbb{N},\ \exists n\ge N,\ \lvert u_n-L\rvert\ge\varepsilon$ ». La proposition A dit exactement cela avec des mots : il existe une tolérance $\varepsilon$ telle que, quel que soit le rang $N$, on trouve encore un terme $u_n$ d'indice $n\ge N$ à l'extérieur de $]L-\varepsilon\,;\,L+\varepsilon[$. A est vraie.

**Étape 2 — Justifier la proposition C.**
Dire que la suite n'est pas contenue dans $]L-\varepsilon\,;\,L+\varepsilon[$ à partir d'un certain rang signifie qu'il existe $\varepsilon>0$ tel que, pour tout $N$, il existe $n\ge N$ avec $u_n\notin\,]L-\varepsilon\,;\,L+\varepsilon[$, c'est-à-dire $\lvert u_n-L\rvert\ge\varepsilon$. C est vraie.

**Étape 3 — Réfuter B et D.**
Prenons $u_n=0$ si $n$ est pair et $u_n=1$ si $n$ est impair, avec $L=0$ : la négation est vraie avec $\varepsilon=\frac12$. Pourtant B est fausse (avec $\varepsilon=2$, aucun terme ne vérifie $\lvert u_n\rvert\ge2$), et D est fausse (pour tout $N$, le terme pair $n=N$ ou $N+1$ donne $\lvert u_n\rvert=0$). B et D ne sont pas équivalentes à la négation. Les propositions correctes sont A et C.

> **Conclusion.** Les bonnes réponses sont les propositions A : « Il existe $\varepsilon>0$ tel que, pour tout $N\in\mathbb{N}$, il existe $n\ge N$ avec $\lvert u_n-L\rvert\ge\varepsilon$. » et C : « Il existe $\varepsilon>0$ tel que la suite $(u_n)$ ne soit pas contenue dans $]L-\varepsilon\,;\,L+\varepsilon[$ à partir d'un certain rang. ».`,
    r`**Étape 1 — Réciter la définition de la divergence vers $+\infty$.**
Dire que $\lim u_n=+\infty$ signifie :
$$\forall A\in\mathbb{R},\ \exists N\in\mathbb{N},\ \forall n\ge N,\ u_n>A.$$

**Étape 2 — Nier la formule.**
On échange les quantificateurs et on nie la dernière inégalité : « $\forall A\in\mathbb{R}$ » devient « $\exists A\in\mathbb{R}$ », « $\exists N\in\mathbb{N}$ » devient « $\forall N\in\mathbb{N}$ », « $\forall n\ge N$ » devient « $\exists n\ge N$ », et $u_n>A$ devient $u_n\le A$. La négation est donc :
$$\exists A\in\mathbb{R},\ \forall N\in\mathbb{N},\ \exists n\ge N,\ u_n\le A.$$

**Étape 3 — Éliminer les autres propositions.**
A garde « $\forall A$ » et « $\forall N$ » : faux. B garde « $\forall A$ » et « $\exists N$ » : faux. C remplace « $\forall N$ » par « $\exists N$ » : faux. La bonne réponse est D.

> **Conclusion.** La bonne réponse est la proposition D : « $\exists A\in\mathbb{R},\ \forall N\in\mathbb{N},\ \exists n\ge N,\ u_n\le A$ ».`,
    r`**Étape 1 — Se ramener à une puissance de 2.**
Pour $n\ge 0$, $\lvert u_n\rvert=\left(\frac12\right)^n=\frac{1}{2^n}$. La condition $\lvert u_n\rvert<10^{-3}$ équivaut à $\frac{1}{2^n}<\frac{1}{1000}$, soit, en inversant deux nombres strictement positifs, $2^n>1000$.

**Étape 2 — Encadrer $1000$ par des puissances de 2.**
On a $2^9=512$ et $2^{10}=1024$. Comme $512<1000<1024$, la plus petite puissance de $2$ strictement supérieure à $1000$ est $2^{10}$. Les entiers $n$ qui conviennent sont donc $n\ge 10$.

**Étape 3 — Vérifier le rang précédent.**
Pour $n=9$, $u_9=\frac{1}{512}\approx 0{,}001\,95>10^{-3}$ : le rang $9$ ne convient pas. Le plus petit entier $N$ est donc $10$.

> **Conclusion.** Le plus petit entier cherché est $\boxed{10}$.`,
    r`**Étape 1 — Simplifier la valeur absolue.**
Pour $n\ge 1$, $u_n-3=\frac1n>0$, donc $\lvert u_n-3\rvert=\frac1n$. La condition $\lvert u_n-3\rvert<0{,}05$ équivaut à $\frac1n<\frac{1}{20}$.

**Étape 2 — Résoudre l'inéquation.**
En multipliant par $20n>0$, on obtient $20<n$, c'est-à-dire $n\ge 21$ puisque $n$ est entier. Les rangs qui conviennent sont $21,22,\ldots$

**Étape 3 — Vérifier le rang précédent.**
Pour $n=20$, on a $\frac{1}{20}=0{,}05$, qui n'est pas strictement inférieur à $0{,}05$. Le plus petit entier $N$ tel que la propriété soit vraie pour tout $n\ge N$ est donc $21$.

> **Conclusion.** Le plus petit entier cherché est $\boxed{21}$.`,
    r`**Étape 1 — Calculer les termes de la suite.**
Pour tout entier $n\ge 0$, $u_n=(-1)^n$ vaut $1$ si $n$ est pair et $-1$ si $n$ est impair. Dans tous les cas, $\lvert u_n\rvert=1$.

**Étape 2 — Choisir $\varepsilon$ et vérifier la propriété.**
Prenons $\varepsilon=\frac12>0$. Pour tout $N\in\mathbb{N}$, choisissons par exemple $n=N$ : on a bien $n\ge N$ et $\lvert u_n\rvert=1\ge\frac12$. La propriété est donc vraie.

**Étape 3 — Interpréter.**
Cette propriété est exactement la négation de « $\lim u_n=0$ ». Comme la suite alternée $(-1)^n$ ne converge pas vers $0$, il est cohérent que cette négation soit vraie. La réponse est affirmative.

> **Conclusion.** La propriété est vraie : la réponse est « oui ».`,
    r`**Étape 1 — Justifier les propositions A et B.**
La négation de « pour tout $n$, $u_n>0$ » est « il existe $n$ tel que $u_n\le 0$ » : A est vraie. La négation de « il existe $n$ tel que $u_n=0$ » est « pour tout $n$, $u_n\neq 0$ » : B est vraie.

**Étape 2 — Réfuter C.**
La négation de « $\forall\varepsilon>0,\ \exists N,\ \forall n\ge N,\ \lvert u_n-L\rvert<\varepsilon$ » est « $\exists\varepsilon>0,\ \forall N,\ \exists n\ge N,\ \lvert u_n-L\rvert\ge\varepsilon$ ». La proposition C conserve « $\exists N$ » et « $\forall n\ge N$ » : elle échange mal les quantificateurs et elle est fausse.

**Étape 3 — Réfuter D et conclure.**
La négation de « $\lim u_n=+\infty$ » est « $\exists A\in\mathbb{R},\ \forall N\in\mathbb{N},\ \exists n\ge N,\ u_n\le A$ ». La proposition D écrit « $\exists N$ » et « $\forall n\ge N$ » : elle est fausse. Les négations correctes sont A et B.

> **Conclusion.** Les bonnes réponses sont les propositions A : « La négation de « $\forall n\in\mathbb{N},\ u_n>0$ » est « $\exists n\in\mathbb{N},\ u_n\le 0$ ». » et B : « La négation de « $\exists n\in\mathbb{N},\ u_n=0$ » est « $\forall n\in\mathbb{N},\ u_n\neq 0$ ». ».`,
    r`**Étape 1 — Identifier la structure de l'énoncé.**
L'énoncé « $\exists N\in\mathbb{N},\ \forall n\ge N,\ u_n>A$ » commence par « il existe $N$ » suivi de « pour tout $n\ge N$ ».

**Étape 2 — Nier chaque quantificateur.**
La négation de « $\exists N$ » est « $\forall N$ » ; celle de « $\forall n\ge N$ » est « $\exists n\ge N$ » ; enfin la négation de $u_n>A$ est $u_n\le A$. La négation est donc :
$$\forall N\in\mathbb{N},\ \exists n\ge N,\ u_n\le A.$$

**Étape 3 — Éliminer les autres propositions.**
B conserve « $\exists N$ » et « $\forall n\ge N$ » : faux. C remplace « $\exists n\ge N$ » par « $\forall n\ge N$ » : faux. D conserve l'inégalité $u_n>A$ et commence par « $\exists N$ » : faux. La bonne réponse est A.

> **Conclusion.** La bonne réponse est la proposition A : « $\forall N\in\mathbb{N},\ \exists n\ge N,\ u_n\le A$ ».`,
    r`**Étape 1 — Simplifier $\lvert u_n-2\rvert$.**
Pour tout $n\ge 0$, $u_n-2=(-1)^n\frac{n}{n+1}$, donc $\lvert u_n-2\rvert=\frac{n}{n+1}$ (le facteur $(-1)^n$ vaut $\pm1$ et $\frac{n}{n+1}\ge 0$).

**Étape 2 — Résoudre l'inéquation.**
On veut $\frac{n}{n+1}\ge0{,}9=\frac{9}{10}$. Comme $n+1>0$, on multiplie par $10(n+1)$ : $10n\ge9(n+1)$, soit $10n\ge9n+9$, d'où $n\ge 9$.

**Étape 3 — Vérifier le rang précédent.**
Pour $n=8$, $\frac{8}{9}\approx0{,}889<0{,}9$ : le rang $8$ ne convient pas. Le plus petit entier $n$ tel que $\lvert u_n-2\rvert\ge0{,}9$ est donc $n=9$. On obtient $\lvert u_{10}-2\rvert=\frac{10}{11}\ge0{,}9$, et en fait tous les termes d'indice impair sont proches de $1$ : la suite ne converge pas vers $2$.

> **Conclusion.** Le plus petit entier cherché est $\boxed{9}$.`,
    r`**Étape 1 — Traduire la condition.**
On cherche le plus petit entier $N$ tel que, pour tout $n\ge N$, $2n-10>100$. Cette inéquation équivaut à $2n>110$, soit $n>55$.

**Étape 2 — Trouver le plus petit entier.**
Les entiers $n$ strictement supérieurs à $55$ sont $56,57,\ldots$ : le plus petit est $N=56$.

**Étape 3 — Vérifier le rang précédent.**
Pour $n=55$, $u_{55}=2\times55-10=100$, qui n'est pas strictement supérieur à $100$. Pour $n=56$, $u_{56}=102>100$. Le rang $N=56$ est donc bien le plus petit qui convienne.

> **Conclusion.** Le plus petit entier cherché est $\boxed{56}$.`,
    r`**Étape 1 — Rappeler la négation correcte.**
La négation de « $\lim u_n=L$ » est :
$$\exists\varepsilon>0,\ \forall N\in\mathbb{N},\ \exists n\ge N,\ \lvert u_n-L\rvert\ge\varepsilon.$$
Elle exige qu'après chaque rang $N$, il existe encore au moins un terme qui s'écarte de $L$ d'au moins $\varepsilon$.

**Étape 2 — Montrer que le critère de l'élève est faux.**
Le critère de l'élève impose que tous les termes à partir d'un rang $N$ s'écartent de $L$ : c'est une condition plus forte. Prenons $u_n=1$ si $n$ est pair et $u_n=0$ si $n$ est impair, avec $L=0$. La suite ne converge pas vers $0$ : la négation est vraie avec $\varepsilon=\frac12$. Pourtant, tout rang $N$ contient un terme pair ou impair selon les cas : il y a toujours des termes nuls, donc le critère de l'élève échoue. Il ne caractérise pas la non-convergence.

**Étape 3 — Éliminer les autres propositions.**
A prétend le critère exact : faux. B remplace « il existe $n\ge N$ » par « tous les termes $u_n$ avec $n\ge N$ » : faux. D revient à la définition de la convergence avec une inégalité large : faux. La proposition C est correcte.

> **Conclusion.** La bonne réponse est la proposition C : « C'est faux : il existe $\varepsilon>0$ tel que, pour tout $N\in\mathbb{N}$, il existe $n\ge N$ avec $\lvert u_n-L\rvert\ge\varepsilon$. ».`,
    r`**Étape 1 — Lire l'ordre des quantificateurs.**
Dans « $\exists\varepsilon>0,\ \forall N\in\mathbb{N},\ \exists n\ge N,\ \lvert u_n-L\rvert\ge\varepsilon$ », on lit de gauche à droite : d'abord « il existe $\varepsilon>0$ », ensuite « pour tout $N\in\mathbb{N}$ », enfin « il existe $n\ge N$ ».

**Étape 2 — Interpréter les dépendances.**
Le réel $\varepsilon$ est choisi en premier, une fois pour toutes : il ne dépend d'aucun autre objet. Le rang $N$ est ensuite quelconque (il peut dépendre de $\varepsilon$). Enfin, l'entier $n$ peut dépendre à la fois de $N$ et de $\varepsilon$.

**Étape 3 — Conclure.**
Le réel $\varepsilon$ est donc choisi avant le rang $N$. C'est ce qui distingue la négation correcte de l'erreur fréquente qui choisit $\varepsilon$ après $N$.

> **Conclusion.** Le réel $\varepsilon$ est choisi « avant » le rang $N$.`,
    r`**Étape 1 — Justifier la proposition A.**
« $(u_n)$ ne converge pas vers $L$ » est la négation de « $\lim u_n=L$ ». En niant $\forall\varepsilon>0,\ \exists N,\ \forall n\ge N,\ \lvert u_n-L\rvert<\varepsilon$, on obtient $\exists\varepsilon>0,\ \forall N,\ \exists n\ge N,\ \lvert u_n-L\rvert\ge\varepsilon$, ce qui est exactement l'énoncé A. A est vraie.

**Étape 2 — Justifier la proposition C.**
La négation de « $\lim u_n=+\infty$ », c'est-à-dire de $\forall A\in\mathbb{R},\ \exists N,\ \forall n\ge N,\ u_n>A$, est $\exists A\in\mathbb{R},\ \forall N,\ \exists n\ge N,\ u_n\le A$, ce qui est l'énoncé C. C est vraie.

**Étape 3 — Réfuter B et D.**
Pour B : avec $u_n=0$ pour $n$ pair et $u_n=1$ pour $n$ impair, $L=0$, la suite ne converge pas vers $0$ (négation vraie avec $\varepsilon=\frac12$), mais $\lvert u_n-L\rvert=0$ pour tout $n$ pair, donc B est fausse. Pour D : avec $u_n=n$ pour $n$ pair et $u_n=0$ pour $n$ impair, la suite ne tend pas vers $+\infty$ (les termes d'indice impair valent $0$), mais elle n'est pas majorée, donc D est fausse. Les propositions correctes sont A et C.

> **Conclusion.** Les bonnes réponses sont les propositions A : « « $(u_n)$ ne converge pas vers $L$ » équivaut à : il existe $\varepsilon>0$ tel que, pour tout $N\in\mathbb{N}$, il existe $n\ge N$ avec $\lvert u_n-L\rvert\ge\varepsilon$. » et C : « « $(u_n)$ ne tend pas vers $+\infty$ » équivaut à : il existe $A\in\mathbb{R}$ tel que, pour tout $N\in\mathbb{N}$, il existe $n\ge N$ avec $u_n\le A$. ».`,
    r`**Étape 1 — Étudier les termes de la suite.**
Pour $n\ge 1$, $u_n=(-1)^n+\frac1n$. Si $n$ est pair, $u_n=1+\frac1n$ et ces termes tendent vers $1$. Si $n$ est impair, $u_n=-1+\frac1n$ et ces termes tendent vers $-1$. Les termes pairs et impairs ne tendent pas vers la même valeur : la suite n'a pas de limite. Les propositions A, B et D sont donc fausses.

**Étape 2 — Vérifier la négation de « $\lim u_n=0$ ».**
Soit $N\in\mathbb{N}$. Choisissons un entier impair $n\ge\max(N,2)$ : un tel entier existe car les entiers impairs sont arbitrairement grands. Alors $n\ge 3$ et $u_n=-1+\frac1n$, donc
$$\lvert u_n\rvert=1-\frac1n\ge 1-\frac12=\frac12.$$
Ainsi, avec $\varepsilon=\frac12$, pour tout $N$ il existe $n\ge N$ tel que $\lvert u_n\rvert\ge\frac12$ : la négation de « $\lim u_n=0$ » est vraie.

**Étape 3 — Conclure.**
La proposition C est donc correcte, ce qui est cohérent avec la non-convergence de la suite.

> **Conclusion.** La bonne réponse est la proposition C : « La négation de « $\lim u_n=0$ » est vraie : avec $\varepsilon=\frac12$, pour tout $N\in\mathbb{N}$, un entier impair $n\ge\max(N,2)$ vérifie $\lvert u_n\rvert\ge\frac12$. ».`,
    r`**Étape 1 — Justifier la proposition A.**
Pour tout $n\ge 0$, $\lvert u_n-1\rvert=\left\lvert\frac{(-1)^n}{n+1}\right\rvert=\frac{1}{n+1}$. Comme $\frac{1}{n+1}\to 0$, on obtient $\lim u_n=1$ : A est vraie.

**Étape 2 — Justifier la proposition B.**
Une suite ne peut pas converger vers $1$ et ne pas converger vers $1$ en même temps : puisque $\lim u_n=1$, la négation de « $\lim u_n=1$ » est fausse. B est vraie.

**Étape 3 — Justifier C et réfuter D.**
Pour tout $n\ge 0$, $\frac{1}{n+1}\le 1$, donc $u_n=1+\frac{(-1)^n}{n+1}\ge 1-\frac{1}{n+1}\ge 0$. En fait $u_n\ge\frac12$ pour tout $n$ : avec $\varepsilon=\frac12$, pour tout $N$, n'importe quel $n\ge N$ vérifie $\lvert u_n\rvert=u_n\ge\frac12$. La négation de « $\lim u_n=0$ » est donc vraie : C est vraie. Enfin D est fausse puisque la suite converge vers $1$. Les propositions correctes sont A, B et C.

> **Conclusion.** Les bonnes réponses sont les propositions A : « $\lim u_n=1$ », B : « La négation de « $\lim u_n=1$ » est fausse. » et C : « La négation de « $\lim u_n=0$ » est vraie avec $\varepsilon=\frac12$ : pour tout $N\in\mathbb{N}$, il existe $n\ge N$ tel que $\lvert u_n\rvert\ge\frac12$. ».`,
    r`**Étape 1 — Calculer $\lvert u_n-2\rvert$.**
Pour tout $n\ge 1$, $u_n-2=(-1)^n\left(\frac32+\frac1n\right)$, donc
$$\lvert u_n-2\rvert=\frac32+\frac1n.$$

**Étape 2 — Montrer que $E=\,]0\,;\frac32]$.**
Si $0<\varepsilon\le\frac32$, alors pour tout $N\in\mathbb{N}$, en prenant $n=\max(N,1)$, on a $\lvert u_n-2\rvert=\frac32+\frac1n>\frac32\ge\varepsilon$ : la propriété est vraie, donc $\varepsilon\in E$.
Si $\varepsilon>\frac32$, la condition $\frac32+\frac1n\ge\varepsilon$ équivaut à $n\le\frac{1}{\varepsilon-3/2}$ : seuls finiment d'entiers $n$ la vérifient. En choisissant $N$ plus grand que $\frac{1}{\varepsilon-3/2}$, aucun $n\ge N$ ne convient : $\varepsilon\notin E$.

**Étape 3 — Conclure.**
Ainsi $E=\,]0\,;\frac32]$ et sa borne supérieure vaut $\frac32=1{,}5$.

> **Conclusion.** La borne supérieure de $E$ est $\boxed{1.5}$.`,
    r`**Étape 1 — Rappeler la négation de la divergence vers $+\infty$.**
La définition s'écrit $\lim u_n=+\infty \iff \forall A\in\mathbb{R},\ \exists N\in\mathbb{N},\ \forall n\ge N,\ u_n>A$. En niant, on obtient :
$$\exists A\in\mathbb{R},\ \forall N\in\mathbb{N},\ \exists n\ge N,\ u_n\le A.$$

**Étape 2 — Identifier le quantificateur manquant.**
Dans la phrase « $\exists A\in\mathbb{R},\ \forall N\in\mathbb{N}$, ... $n\ge N$ tel que $u_n\le A$ », la définition initiale contient « pour tout $n\ge N$ ». En niant, « pour tout » devient « il existe », et l'inégalité $u_n>A$ devient $u_n\le A$.

**Étape 3 — Conclure.**
Le quantificateur manquant est donc « il existe » : pour tout $N$, il existe au moins un entier $n\ge N$ tel que $u_n\le A$.

> **Conclusion.** Le quantificateur manquant est « il existe ».`,
    r`**Étape 1 — Déterminer la limite $L$.**
Pour $n\ge 0$, $u_n=\frac{2n+1}{n+2}=\frac{2(n+2)-3}{n+2}=2-\frac{3}{n+2}$. Comme $\frac{3}{n+2}\to 0$, on a $L=2$.

**Étape 2 — Écrire l'écart et résoudre l'inéquation.**
$\lvert u_n-L\rvert=\frac{3}{n+2}$. La condition $\frac{3}{n+2}<0{,}01$ équivaut à $3<0{,}01(n+2)$, soit $n+2>300$, c'est-à-dire $n>298$. Les entiers $n$ qui conviennent sont donc $299,300,\ldots$

**Étape 3 — Vérifier le rang précédent.**
Pour $n=298$, $\frac{3}{300}=0{,}01$, qui n'est pas strictement inférieur à $0{,}01$. Pour $n=299$, $\frac{3}{301}<0{,}01$. Le plus petit entier $N$ tel que la propriété soit vraie pour tout $n\ge N$ est donc $299$.

> **Conclusion.** Le plus petit entier cherché est $\boxed{299}$.`,
  ],
  "tle-suites-limites-p10-s1": [
    r`**Étape 1 — Énoncer le théorème de la borne supérieure.**
Le théorème affirme que toute partie non vide et majorée de $\mathbb{R}$ possède une borne supérieure, c'est-à-dire un plus petit majorant.

**Étape 2 — Éliminer les distracteurs.**
A est faux : $\mathbb{R}$ lui-même n'a pas de plus grand élément, et $]0\,;\,1[$ n'a pas de maximum. C oublie l'hypothèse « majorée » : $\mathbb{N}$ n'est pas majoré et n'a pas de borne supérieure dans $\mathbb{R}$. D est faux : $]0\,;\,1[$ est majoré mais n'a pas de maximum.

**Étape 3 — Conclure.**
La seule formulation exacte est la proposition B.

> **Conclusion.** La bonne réponse est la proposition B : « Toute partie non vide et majorée de $\mathbb{R}$ possède une borne supérieure. ».`,
    r`**Étape 1 — Identifier la suite de l'ensemble.**
Pour $n\ge1$, $x_n=1-\frac1n$. La suite $(x_n)$ est strictement croissante et $x_n<1$ pour tout $n\ge1$.

**Étape 2 — Montrer que $1$ est un majorant.**
Pour tout $n\ge1$, $\frac1n>0$, donc $x_n=1-\frac1n<1$. Le réel $1$ est bien un majorant de $E$.

**Étape 3 — Montrer que c'est le plus petit majorant.**
Soit $\varepsilon>0$. On veut $x_n>1-\varepsilon$, soit $\frac1n<\varepsilon$. Choisissons un entier $n>\frac1\varepsilon$ (un tel entier existe car $\mathbb{R}$ est archimédien) : alors $1-\varepsilon<x_n\in E$, donc $1-\varepsilon$ n'est pas un majorant de $E$. Ainsi $1$ est le plus petit majorant de $E$.

> **Conclusion.** $\sup E=\boxed{1}$.`,
    r`**Étape 1 — Rappeler le vocabulaire.**
Un réel $M$ est un majorant de $E$ si $x\le M$ pour tout $x\in E$. Une borne supérieure est un majorant de $E$ plus petit que tous les autres majorants : c'est donc le plus petit majorant.

**Étape 2 — Vérifier sur l'exemple.**
Pour $E=\left\{1-\frac1n,\ n\in\mathbb{N}^*\right\}$, $1$ est un majorant et aucun réel $1-\varepsilon$ n'est un majorant. La borne supérieure est $1$, qui n'appartient pas forcément à $E$ ici : être un majorant ne signifie pas appartenir à l'ensemble.

**Étape 3 — Conclure.**
Le mot manquant est donc « majorant ».

> **Conclusion.** Le mot qui complète l'énoncé est « majorant ».`,
    r`**Étape 1 — Justifier les propositions A et C.**
Par définition, $M=\sup E$ est un majorant de $E$ : $x\le M$ pour tout $x\in E$, donc A est vraie. Comme $M$ est le plus petit des majorants, pour tout $\varepsilon>0$, le réel $M-\varepsilon<M$ n'est pas un majorant de $E$ : il existe donc $x\in E$ tel que $x>M-\varepsilon$. C est vraie.

**Étape 2 — Réfuter B et D.**
Avec $E=]0\,;\,1[$, on a $\sup E=1$ mais $1\notin E$ : B est fausse. De même, $E$ n'a pas de plus grand élément alors que sa borne supérieure existe : D est fausse.

**Étape 3 — Conclure.**
Seules les propositions A et C sont vraies.

> **Conclusion.** Les bonnes réponses sont les propositions A : « $M$ est un majorant de $E$. » et C : « Pour tout $\varepsilon>0$, il existe $x\in E$ tel que $x>M-\varepsilon$. ».`,
    r`**Étape 1 — Appliquer le théorème de convergence monotone.**
Une suite croissante et majorée par un réel $M$ converge vers sa borne supérieure $L=\sup\{u_n,\ n\in\mathbb{N}\}$, d'après le théorème de convergence monotone. La proposition A est vraie.

**Étape 2 — Analyser les autres propositions.**
B est le contraire de A : une suite croissante et majorée ne peut pas être divergente. C est faux : une suite majorée ne peut pas tendre vers $+\infty$. En effet, si $u_n\to+\infty$, alors pour $A=M+1$ il existe $N$ tel que $u_N>M+1>M$, ce qui contredit le majorant $M$. D est faux : c'est l'hypothèse qui dit que $(u_n)$ est majorée.

**Étape 3 — Conclure.**
La proposition correcte est A.

> **Conclusion.** La bonne réponse est la proposition A : « $(u_n)$ est convergente. ».`,
    r`**Étape 1 — Justifier la convergence.**
$(u_n)$ est croissante et majorée par $3$ : d'après le théorème de convergence monotone, elle converge vers un réel $L\le3$.

**Étape 2 — Calculer la limite.**
On a $u_n=3-\frac1n$ et $\lim_{n\to+\infty}\frac1n=0$, donc $\lim u_n=3-0=3$. On peut aussi le vérifier avec la borne supérieure de $E=\{3-\frac1n,\ n\ge1\}$ : $3$ est un majorant et tout $3-\varepsilon$ est dépassé par $u_n$ pour $n$ assez grand, donc $\sup E=3$.

**Étape 3 — Vérifier la cohérence.**
La limite $3$ vérifie bien $L\le3$, et $u_n<3$ pour tout $n\ge1$ sans que $3$ soit atteint.

> **Conclusion.** $\lim_{n\to+\infty}u_n=\boxed{3}$.`,
    r`**Étape 1 — Énoncer le théorème.**
Toute suite décroissante et minorée par un réel $m$ est convergente : c'est le théorème de convergence monotone, obtenu en appliquant le résultat pour les suites croissantes à la suite $(-u_n)$, qui est croissante et majorée par $-m$.

**Étape 2 — Argumenter.**
L'ensemble $E=\{u_n,\ n\in\mathbb{N}\}$ est non vide et minoré. Il possède une borne inférieure $L$ dans $\mathbb{R}$. Pour tout $\varepsilon>0$, $L+\varepsilon$ n'est pas un minorant de $E$ : il existe $N$ tel que $u_N<L+\varepsilon$. La décroissance donne alors, pour $n\ge N$, $L\le u_n\le u_N<L+\varepsilon$, donc $\lvert u_n-L\rvert<\varepsilon$ : la suite converge vers $L$.

**Étape 3 — Conclure.**
La suite est donc « convergente ».

> **Conclusion.** Toute suite décroissante et minorée est « convergente ».`,
    r`**Étape 1 — Justifier A et B.**
$(u_n)$ est majorée par $M$, donc tout terme vérifie $u_n\le M$. En passant à la limite dans cette inégalité, $L\le M$ : A est vraie. D'après la démonstration du théorème de convergence monotone, $L=\sup\{u_n,\ n\in\mathbb{N}\}$ : $L$ est le plus petit majorant de $E$, donc B est vraie.

**Étape 2 — Réfuter C et D.**
Si $(u_n)$ est constante égale à $2$ et $M=5$, alors $L=2<5=M$ : C est fausse. De même, avec $u_n=1-\frac1n$ majorée par $1$, on a $L=1$ mais $u_n<1$ pour tout $n$ : $L$ n'est pas nécessairement un terme de la suite, donc D est fausse.

**Étape 3 — Conclure.**
Seules les propositions A et B sont vraies.

> **Conclusion.** Les bonnes réponses sont les propositions A : « $L\le M$. » et B : « $L$ est le plus petit majorant de $E$. ».`,
    r`**Étape 1 — Reconnaître la suite.**
Pour $n\ge1$, $x_n=1+\frac1n$ est strictement décroissante et $x_n>1$. Son premier terme est $x_1=2$.

**Étape 2 — Montrer que $2$ est la borne supérieure.**
Pour tout $n\ge1$, $x_n=1+\frac1n\le2$ : $2$ est un majorant de $E$. De plus, $2=x_1\in E$. Un majorant qui appartient à l'ensemble est le plus grand élément, donc le plus petit majorant : $\sup E=\max E=2$.

**Étape 3 — Vérifier avec la définition.**
Pour $\varepsilon>0$, $x_1=2>2-\varepsilon$ : $2-\varepsilon$ n'est pas un majorant, ce qui confirme que $2$ est le plus petit majorant.

> **Conclusion.** $\sup E=\boxed{2}$.`,
    r`**Étape 1 — Traduire « ne pas être un majorant ».**
Un réel $a$ est un majorant de $E$ si, pour tout $x\in E$, $x\le a$. Donc $L-\varepsilon$ n'est pas un majorant de $E$ signifie qu'il existe $x\in E$, c'est-à-dire $x=u_N$ pour un certain $N\in\mathbb{N}$, tel que $u_N>L-\varepsilon$. La proposition C est vraie.

**Étape 2 — Éliminer les autres propositions.**
A est le contraire de ce que l'on vient d'établir. B est faux : $L-\varepsilon$ peut ne pas être un terme de la suite, et l'énoncé parle de majorant. D est faux : il affirme au contraire que $L-\varepsilon$ majore tous les termes.

**Étape 3 — Conclure.**
La proposition correcte est C.

> **Conclusion.** La bonne réponse est la proposition C : « Il existe $N\in\mathbb{N}$ tel que $u_N>L-\varepsilon$. ».`,
    r`**Étape 1 — Montrer que $3$ est un majorant.**
Pour $n\ge0$, $\frac{3n+2}{n+1}=\frac{3(n+1)-1}{n+1}=3-\frac{1}{n+1}$. Comme $\frac{1}{n+1}>0$, on a $\frac{3n+2}{n+1}<3$ pour tout $n$ : $3$ est un majorant de $E$, donc $E$ est majoré.

**Étape 2 — Montrer que $3$ est le plus petit majorant.**
Soit $\varepsilon>0$. On veut $3-\frac{1}{n+1}>3-\varepsilon$, soit $\frac{1}{n+1}<\varepsilon$, c'est-à-dire $n+1>\frac1\varepsilon$. Un tel entier $n\ge0$ existe (propriété d'Archimède). Alors $3-\varepsilon$ n'est pas un majorant de $E$.

**Étape 3 — Conclure.**
Ainsi $3$ est le plus petit majorant de $E$.

> **Conclusion.** $\sup E=\boxed{3}$.`,
    r`**Étape 1 — Rappeler la situation dans $\mathbb{Q}$.**
La suite $u_n=\frac{\lfloor10^n\sqrt2\rfloor}{10^n}$ est à termes rationnels, croissante et majorée par $2$. En effet $10^n\sqrt2-1<\lfloor10^n\sqrt2\rfloor\le10^n\sqrt2$, donc $u_n\le\sqrt2<2$ et $u_n>\sqrt2-10^{-n}$. Si elle convergeait dans $\mathbb{Q}$ vers $L$, alors $L\in\mathbb{Q}$, $L\ge0$ et en passant à la limite dans $u_n^2\le2$ et $u_n>\sqrt2-10^{-n}$ on obtiendrait $L^2=2$, donc $L=\sqrt2\notin\mathbb{Q}$ : contradiction.

**Étape 2 — Identifier la propriété de $\mathbb{R}$.**
Dans $\mathbb{R}$, toute suite croissante et majorée converge : c'est le théorème de convergence monotone, conséquence du théorème de la borne supérieure. Cette propriété s'appelle la complétude de $\mathbb{R}$.

**Étape 3 — Conclure.**
$\mathbb{Q}$ ne possède pas cette propriété : il n'est pas « complet ».

> **Conclusion.** On dit que $\mathbb{Q}$ n'est pas « complet ».`,
    r`**Étape 1 — Justifier A et B.**
$\sqrt2$ est irrationnel : c'est un résultat classique, donc $\sqrt2\notin\mathbb{Q}$ et A est vraie. D'autre part, $\lfloor10^n\sqrt2\rfloor\le10^n\sqrt2$, donc $u_n\le\sqrt2<2$ : la suite est majorée par $2$. Enfin, $u_{n+1}-u_n=\frac{\lfloor10^{n+1}\sqrt2\rfloor-10\lfloor10^n\sqrt2\rfloor}{10^{n+1}}$ et le numérateur est le reste de la division euclidienne de $\lfloor10^{n+1}\sqrt2\rfloor$ par $10$, compris entre $0$ et $9$ : il est positif, donc $(u_n)$ est croissante. B est vraie.

**Étape 2 — Réfuter C et D.**
Si $(u_n)$ convergeait vers $L\in\mathbb{Q}$, alors, comme $u_n\le\sqrt2<u_n+10^{-n}$, le théorème des gendarmes donnerait $L=\sqrt2\notin\mathbb{Q}$ : contradiction. C est fausse. Enfin $E=\{x\in\mathbb{Q},\ x^2<2\}$ est une partie non vide et majorée de $\mathbb{Q}$ qui n'a pas de borne supérieure dans $\mathbb{Q}$ : D est fausse.

**Étape 3 — Conclure.**
Seules A et B sont vraies.

> **Conclusion.** Les bonnes réponses sont les propositions A : « $\sqrt2\notin\mathbb{Q}$. » et B : « $(u_n)$ est croissante et majorée par $2$. ».`,
    r`**Étape 1 — Justifier la convergence.**
Pour $n\ge0$, $u_{n+1}-u_n=\left(\frac13\right)^{n+1}>0$ : $(u_n)$ est croissante. De plus $u_n$ est la somme des $n+1$ premiers termes d'une suite géométrique de raison $\frac13$ et de premier terme $1$, donc
$$u_n=\frac{1-\left(\frac13\right)^{n+1}}{1-\frac13}=\frac32\left(1-\left(\frac13\right)^{n+1}\right).$$
Comme $\left(\frac13\right)^{n+1}\to0$, on a $u_n\to\frac32$.

**Étape 2 — Vérifier avec le théorème de convergence monotone.**
Pour tout $n$, $u_n<3$ et même $u_n\le\frac32$ : $(u_n)$ est majorée. Le théorème de convergence monotone garantit donc la convergence, et la limite est $\sup\{u_n\}$.

**Étape 3 — Conclure.**
La limite vaut $\frac32$.

> **Conclusion.** $\lim_{n\to+\infty}u_n=\boxed{1.5}$.`,
    r`**Étape 1 — Identifier l'hypothèse du théorème.**
$E=\{u_n,\ n\in\mathbb{N}\}$ est non vide (il contient $u_0$) et majoré (par $M$). Le théorème de la borne supérieure affirme que toute partie non vide et majorée de $\mathbb{R}$ possède une borne supérieure. C'est cet argument qui fournit l'existence de $L=\sup E$. La proposition D est vraie.

**Étape 2 — Éliminer les autres propositions.**
A est faux : $E$ a en général une infinité d'éléments. B est faux : la propriété d'Archimède concerne les entiers et ne parle pas de borne supérieure. C est faux : c'est précisément le théorème que l'on cherche à démontrer, on ne peut pas l'utiliser comme argument.

**Étape 3 — Conclure.**
La proposition correcte est D.

> **Conclusion.** La bonne réponse est la proposition D : « Le théorème de la borne supérieure, car $E$ est non vide et majoré. ».`,
    r`**Étape 1 — Étudier la monotonie et le majorant.**
On montre par récurrence que $0\le u_n\le2$. C'est vrai pour $u_0=0$. Si $0\le u_n\le2$, alors $2\le2+u_n\le4$, donc $\sqrt2\le u_{n+1}\le2$. De plus $u_{n+1}^2-u_n^2=2+u_n-u_n^2=(2-u_n)(1+u_n)\ge0$, donc $u_{n+1}\ge u_n$ : la suite est croissante et majorée par $2$.

**Étape 2 — Déterminer la limite.**
D'après le théorème de convergence monotone, $(u_n)$ converge vers un réel $L\in[0\,;\,2]$. La fonction $x\mapsto\sqrt{2+x}$ est continue sur $[0\,;\,2]$, donc en passant à la limite dans $u_{n+1}=\sqrt{2+u_n}$ on obtient $L=\sqrt{2+L}$, soit $L^2=2+L$, c'est-à-dire $L^2-L-2=0$. Les solutions sont $L=2$ et $L=-1$. Comme $L\ge0$, on a $L=2$.

**Étape 3 — Conclure.**
La limite est $2$.

> **Conclusion.** La bonne réponse est la proposition C : « $2$ ».`,
    r`**Étape 1 — Écrire l'équation du point fixe.**
Si $(u_n)$ converge vers $L>0$, alors, comme $L\ne-1$, la fonction $f(x)=1+\frac{1}{1+x}$ est continue en $L$ et la relation $u_{n+1}=f(u_n)$ donne à la limite
$$L=1+\frac{1}{1+L}.$$

**Étape 2 — Résoudre.**
En multipliant par $1+L>0$ : $L(1+L)=1+L+1$, soit $L+L^2=2+L$, d'où $L^2=2$. Comme $L>0$, on obtient $L=\sqrt2$, et alors $L^2=2$.

**Étape 3 — Vérifier.**
Pour $L=\sqrt2$, $1+\frac{1}{1+\sqrt2}=1+\frac{\sqrt2-1}{(\sqrt2+1)(\sqrt2-1)}=1+\sqrt2-1=\sqrt2=L$ : la valeur trouvée vérifie bien l'équation.

> **Conclusion.** $L^2=\boxed{2}$.`,
    r`**Étape 1 — Justifier A et B.**
Par définition, $M=\sup E$ est un majorant de $E$ : pour tout $x\in E$, $x\le M$, donc A est vraie. Comme $M$ est le plus petit majorant, pour tout $\varepsilon>0$, $M-\varepsilon$ n'est pas un majorant de $E$ : il existe $x\in E$ tel que $x>M-\varepsilon$. Comme $x\le M$, on a $M-\varepsilon<x\le M$. B est vraie.

**Étape 2 — Réfuter C et justifier D.**
Pour $E=]0\,;\,1[$, on a $M=1\notin E$ : C est fausse. Si $M\in E$, alors $x\le M$ pour tout $x\in E$ et $M\in E$ : $M$ est le plus grand élément de $E$, c'est-à-dire son maximum. D est vraie.

**Étape 3 — Conclure.**
Les propositions A, B et D sont vraies.

> **Conclusion.** Les bonnes réponses sont les propositions A : « Pour tout $x\in E$, $x\le M$. », B : « Pour tout $\varepsilon>0$, il existe $x\in E$ tel que $M-\varepsilon<x\le M$. » et D : « Si $M\in E$, alors $M$ est le maximum de $E$. ».`,
    r`**Étape 1 — Chercher un contre-exemple.**
Prenons $u_n=1-\frac1n$ pour $n\ge1$. Cette suite est strictement croissante, majorée par $1$, et converge vers $L=1=\sup\{u_n\}$. Elle n'est pas stationnaire.

**Étape 2 — Vérifier que $L$ n'est jamais atteint.**
Pour tout $n\ge1$, $\frac1n>0$, donc $u_n=1-\frac1n<1=L$. Aucun terme de la suite n'est égal à $L$. Pourtant $L$ est bien la limite et la borne supérieure de l'ensemble des termes.

**Étape 3 — Conclure.**
La limite d'une suite croissante majorée n'est donc pas nécessairement atteinte : elle l'est si et seulement si la suite est stationnaire à partir d'un certain rang.

> **Conclusion.** La réponse est « non » : $L$ n'est pas nécessairement atteint par un terme de la suite.`,
    r`**Étape 1 — Résoudre l'inéquation.**
On admet que $u_n=\frac{1}{n+1}$ pour tout $n\in\mathbb{N}$. La condition $u_n\le0{,}01=\frac{1}{100}$ équivaut, puisque $n+1>0$, à $n+1\ge100$, c'est-à-dire $n\ge99$. On peut aussi le montrer par récurrence : $u_{n+1}=\frac{u_n}{1+u_n}=\frac{1/(n+1)}{(n+2)/(n+1)}=\frac{1}{n+2}$.

**Étape 2 — Identifier le plus petit rang.**
Les entiers $n$ tels que $u_n\le0{,}01$ sont donc $99,100,101,\ldots$ : pour tout $n\ge99$, l'inégalité est vraie, tandis que pour $n=98$, $u_{98}=\frac{1}{99}>0{,}01$. Le plus petit entier $N$ qui convient est donc $N=99$.

**Étape 3 — Vérifier.**
Pour $n=99$, $u_{99}=\frac{1}{100}=0{,}01\le0{,}01$ ; pour $n=98$, $u_{98}=\frac{1}{99}\approx0{,}0101>0{,}01$. La valeur $N=99$ est correcte.

> **Conclusion.** Le plus petit entier cherché est $\boxed{99}$.`,
  ],
  "tle-suites-limites-p10-s2": [
    r`**Étape 1 — Rappeler la définition.**
Deux suites $(u_n)$ et $(v_n)$ sont adjacentes si $(u_n)$ est croissante, $(v_n)$ est décroissante et $v_n-u_n\to0$. Les deux suites se rapprochent donc l'une de l'autre indéfiniment, l'une montant et l'autre descendant.

**Étape 2 — Éliminer les distracteurs.**
A est faux : les deux suites ne peuvent pas être croissantes si leur différence tend vers $0$ sans être constante. C est faux : la différence doit tendre vers $0$, pas vers $+\infty$. D est faux : les rôles sont inversés, la suite croissante doit être $(u_n)$.

**Étape 3 — Conclure.**
La proposition B est la seule correcte.

> **Conclusion.** La bonne réponse est la proposition B : « $(u_n)$ est croissante, $(v_n)$ est décroissante et $v_n-u_n\to0$. ».`,
    r`**Étape 1 — Vérifier que les suites sont bien adjacentes.**
Pour $n\ge1$ : $u_{n+1}-u_n=\left(1-\frac{1}{n+1}\right)-\left(1-\frac1n\right)=\frac1n-\frac{1}{n+1}=\frac{1}{n(n+1)}>0$, donc $(u_n)$ est croissante. De même $v_{n+1}-v_n=-\frac{1}{n(n+1)}<0$, donc $(v_n)$ est décroissante. Enfin $v_n-u_n=\frac2n\to0$.

**Étape 2 — Calculer la limite commune.**
D'après le théorème des suites adjacentes, elles convergent vers une même limite $L$. Or $u_n=1-\frac1n\to1$, donc $L=1$. L'encadrement $1-\frac1n\le L\le1+\frac1n$ le confirme par le théorème des gendarmes.

**Étape 3 — Conclure.**
La limite commune vaut $1$.

> **Conclusion.** La limite commune des deux suites est $\boxed{1}$.`,
    r`**Étape 1 — Existence de l'encadrement.**
Le théorème des suites adjacentes assure que $(u_n)$ et $(v_n)$ convergent vers une même limite $L$ vérifiant $u_n\le L\le v_n$ pour tout $n$.

**Étape 2 — Montrer l'unicité.**
Supposons qu'un réel $L'$ vérifie aussi $u_n\le L'\le v_n$ pour tout $n$. Alors, pour tout $n$, $L$ et $L'$ appartiennent tous deux à l'intervalle $[u_n\,;\,v_n]$, donc $\lvert L'-L\rvert\le v_n-u_n$. Comme $v_n-u_n\to0$, on obtient $\lvert L'-L\rvert\le0$, d'où $L'=L$.

**Étape 3 — Conclure.**
La limite commune est donc le seul réel vérifiant l'encadrement : elle est unique.

> **Conclusion.** La limite commune est l'« unique » réel tel que $u_n\le L\le v_n$ pour tout $n$.`,
    r`**Étape 1 — Justifier A, B et D.**
Le théorème des suites adjacentes donne l'existence d'une limite commune $L$ telle que $u_n\le L\le v_n$ pour tout $n$ : A est vraie. Comme $u_n\le L$, la suite $(u_n)$ est majorée par $L$, et comme $L\le v_n$, la suite $(v_n)$ est minorée par $L$ : B est vraie. Enfin, si $L'$ vérifie $u_n\le L'\le v_n$ pour tout $n$, alors $\lvert L'-L\rvert\le v_n-u_n\to0$, donc $L'=L$ : D est vraie.

**Étape 2 — Réfuter C.**
Par définition des suites adjacentes, $v_n-u_n\to0$, et non vers $L$ : C est fausse dès que $L\ne0$. Par exemple avec $u_n=1-\frac1n$ et $v_n=1+\frac1n$, on a $v_n-u_n=\frac2n\to0$ alors que $L=1$.

**Étape 3 — Conclure.**
Seules A, B et D sont vraies.

> **Conclusion.** Les bonnes réponses sont les propositions A : « Pour tout $n$, $u_n\le L\le v_n$. », B : « $(u_n)$ est majorée par $L$ et $(v_n)$ est minorée par $L$. » et D : « $L$ est l'unique réel tel que $u_n\le L\le v_n$ pour tout $n$. ».`,
    r`**Étape 1 — Vérifier l'adjacence.**
Pour $n\ge1$ : $u_{n+1}-u_n=\left(2-\frac{1}{n+1}\right)-\left(2-\frac1n\right)=\frac{1}{n(n+1)}>0$, donc $(u_n)$ est croissante. Pour $(v_n)$ : $v_{n+1}-v_n=\frac{3}{n+1}-\frac3n=-\frac{3}{n(n+1)}<0$, donc $(v_n)$ est décroissante. Enfin $v_n-u_n=\frac4n\to0$ : les suites sont adjacentes.

**Étape 2 — Calculer la limite.**
On a $u_n=2-\frac1n\to2$ et $v_n=2+\frac3n\to2$. Les suites adjacentes convergent vers la même limite, ici $2$. La proposition A est donc vraie et B est fausse.

**Étape 3 — Écarter C et D.**
C est faux : $(u_n)$ est croissante. D est faux : $v_n-u_n=\frac4n\to0$.

> **Conclusion.** La bonne réponse est la proposition A : « Les suites $(u_n)$ et $(v_n)$ sont adjacentes et convergent vers $2$. ».`,
    r`**Étape 1 — Exprimer la largeur de l'encadrement.**
Par définition, $v_n-u_n=\frac1n$.

**Étape 2 — Résoudre l'inéquation.**
On veut $\frac1n\le0{,}01=\frac{1}{100}$. Comme $n>0$, cela équivaut à $n\ge100$.

**Étape 3 — Vérifier le rang précédent.**
Pour $n=99$, $v_{99}-u_{99}=\frac{1}{99}\approx0{,}0101>0{,}01$. Pour $n=100$, $v_{100}-u_{100}=\frac{1}{100}=0{,}01\le0{,}01$. Le plus petit entier qui convient est donc $100$.

> **Conclusion.** Le plus petit entier cherché est $\boxed{100}$.`,
    r`**Étape 1 — Rappeler la définition.**
Lorsque $(u_n)$ est croissante, $(v_n)$ est décroissante et $v_n-u_n\to0$, on dit que les suites $(u_n)$ et $(v_n)$ sont adjacentes.

**Étape 2 — Retenir les conséquences.**
Le théorème des suites adjacentes affirme alors que les deux suites convergent vers une même limite $L$ et que $u_n\le L\le v_n$ pour tout $n$. L'encadrement permet d'obtenir des valeurs approchées de $L$ par défaut avec $(u_n)$ et par excès avec $(v_n)$.

**Étape 3 — Conclure.**
Le mot qui complète l'énoncé est « adjacentes ».

> **Conclusion.** Les suites $(u_n)$ et $(v_n)$ sont dites « adjacentes ».`,
    r`**Étape 1 — Justifier les propositions A, B et C.**
Par définition, A est vraie. Le théorème des suites adjacentes assure que deux suites adjacentes convergent vers une même limite : B est vraie. Montrons C : si l'on avait $u_N>v_N$ pour un certain $N$, alors pour tout $p\ge N$, la croissance de $(u_n)$ et la décroissance de $(v_n)$ donneraient $v_p-u_p\le v_N-u_N<0$, ce qui empêcherait $v_p-u_p$ de tendre vers $0$. Donc $u_n\le v_n$ pour tout $n$ : C est vraie.

**Étape 2 — Réfuter D.**
Prenons $u_n=\frac13\left(1-\frac{1}{2^n}\right)$ et $v_n=u_n+\frac{1}{2^n}$. Alors $u_0=0$, $v_0=1$, $(u_n)$ est croissante, $(v_n)=\frac13+\frac{2}{3\cdot2^n}$ est décroissante et $v_n-u_n=\frac{1}{2^n}\to0$. La limite commune est $\frac13$, et non $\frac12$ : D est fausse.

**Étape 3 — Conclure.**
Les propositions A, B et C sont vraies.

> **Conclusion.** Les bonnes réponses sont les propositions A : « Les suites $(u_n)$ et $(v_n)$ sont adjacentes. », B : « Les suites $(u_n)$ et $(v_n)$ ont la même limite. » et C : « Pour tout $n$, $u_n\le v_n$. ».`,
    r`**Étape 1 — Calculer $u_n$.**
On reconnaît la somme des $n+1$ premiers termes d'une suite géométrique de raison $\frac12$ et de premier terme $1$ :
$$u_n=\frac{1-\left(\frac12\right)^{n+1}}{1-\frac12}=2\left(1-\frac{1}{2^{n+1}}\right)=2-\frac{1}{2^n}.$$

**Étape 2 — En déduire la limite commune.**
Comme $\frac{1}{2^n}\to0$, on a $u_n\to2$. Les suites étant adjacentes, elles convergent vers la même limite : leur limite commune est donc $2$. On vérifie que $v_n=u_n+\frac{2}{2^n}=2+\frac{1}{2^n}\to2$.

**Étape 3 — Conclure.**
La limite commune vaut $2$.

> **Conclusion.** La limite commune est $\boxed{2}$.`,
    r`**Étape 1 — Montrer que $u_n\le v_n$ puis majorer.**
Comme dans la démonstration du théorème, on montre d'abord que $u_n\le v_n$ pour tout $n\ge n_0$ : sinon, pour un certain $N$, on aurait $u_N>v_N$, donc pour tout $p\ge N$, $v_p-u_p\le v_N-u_N<0$, ce qui contredit $v_n-u_n\to0$.

**Étape 2 — En déduire un majorant de $(u_n)$.**
Pour $n\ge n_0$, la décroissance de $(v_n)$ donne $u_n\le v_n\le v_{n_0}$ : le réel $v_{n_0}$ majore tous les termes de $(u_n)$ à partir du rang $n_0$. La proposition C est vraie.

**Étape 3 — Écarter les autres propositions.**
A est faux : $v_n-u_n\to0$ ne majore pas $u_n$. B est faux : $(u_n)$ est croissante. D est faux : $(v_n)$ est décroissante et bornée inférieurement par $u_{n_0}$, elle ne tend pas vers $+\infty$.

> **Conclusion.** La bonne réponse est la proposition C : « Parce que $u_n\le v_{n_0}$ pour tout $n\ge n_0$. ».`,
    r`**Étape 1 — Calculer $u_n$.**
On reconnaît la somme des $n+1$ premiers termes d'une suite géométrique de raison $\frac14$ et de premier terme $1$ :
$$u_n=\frac{1-\left(\frac14\right)^{n+1}}{1-\frac14}=\frac43\left(1-\left(\frac14\right)^{n+1}\right).$$

**Étape 2 — En déduire la limite commune.**
Comme $\left(\frac14\right)^{n+1}\to0$, on a $u_n\to\frac43$. Les suites étant adjacentes, elles convergent vers la même limite : leur limite commune est $\frac43$. On vérifie que $v_n=u_n+\frac{2}{4^n}\to\frac43$ également.

**Étape 3 — Conclure.**
La limite commune vaut $\frac43$.

> **Conclusion.** La limite commune est $\boxed{\frac{4}{3}}$.`,
    r`**Étape 1 — Vérifier l'adjacence.**
$(u_n)$ est croissante car $u_{n+1}-u_n=\frac{1}{(n+1)!}>0$. Pour $(v_n)$,
$$v_{n+1}-v_n=\frac{1}{(n+1)!}+\frac{1}{(n+1)(n+1)!}-\frac{1}{n\cdot n!}=\frac{1}{n!}\left(\frac{1}{n+1}+\frac{1}{(n+1)^2}-\frac1n\right).$$
Or $\frac{1}{n+1}+\frac{1}{(n+1)^2}-\frac1n=\frac{n(n+1)+n-(n+1)^2}{n(n+1)^2}=\frac{-1}{n(n+1)^2}<0$, donc $(v_n)$ est décroissante. Enfin $v_n-u_n=\frac{1}{n\cdot n!}\to0$ : les suites sont adjacentes.

**Étape 2 — Identifier la limite commune.**
La limite commune de $(u_n)$ et $(v_n)$ est la somme de la série $\sum_{k\ge0}\frac{1}{k!}$, qui est par définition le nombre $e$.

**Étape 3 — Conclure.**
Le nom usuel de cette limite est « e ».

> **Conclusion.** La limite commune de ces deux suites est le nombre « e ».`,
    r`**Étape 1 — Justifier A et B.**
Pour $n\ge1$, $u_{n+1}-u_n=\frac{1}{(n+1)^2}>0$ : $(u_n)$ est croissante, donc A est vraie. Pour $(v_n)$,
$$v_{n+1}-v_n=\frac{1}{(n+1)^2}+\frac{1}{n+1}-\frac1n=\frac{1}{(n+1)^2}-\frac{1}{n(n+1)}=\frac{n-(n+1)}{n(n+1)^2}=-\frac{1}{n(n+1)^2}<0.$$
B est vraie.

**Étape 2 — Justifier C et réfuter D.**
$(u_n)$ est croissante, $(v_n)$ est décroissante et $v_n-u_n=\frac1n\to0$ : les suites sont adjacentes, donc C est vraie. La question B montre que $(v_n)$ est décroissante, donc D est fausse.

**Étape 3 — Conclure.**
Les propositions A, B et C sont vraies.

> **Conclusion.** Les bonnes réponses sont les propositions A : « $(u_n)$ est croissante. », B : « $v_{n+1}-v_n=-\frac{1}{n(n+1)^2}$ pour tout $n\ge1$. » et C : « Les suites $(u_n)$ et $(v_n)$ sont adjacentes. ».`,
    r`**Étape 1 — Exprimer la largeur.**
Par définition de $(v_n)$, on a $v_n-u_n=\frac1n$, donc $v_4-u_4=\frac14=0{,}25$.

**Étape 2 — Vérifier par le calcul direct.**
On a $u_4=1+\frac14+\frac19+\frac1{16}=\frac{144+36+16+9}{144}=\frac{205}{144}\approx1{,}4236$, et $v_4=u_4+\frac14=\frac{205}{144}+\frac{36}{144}=\frac{241}{144}\approx1{,}6736$. La différence vaut bien $\frac{241-205}{144}=\frac{36}{144}=\frac14$.

**Étape 3 — Conclure.**
La largeur de l'encadrement pour $n=4$ est $0{,}25$, ce qui donne $\frac{205}{144}\le\frac{\pi^2}{6}\le\frac{241}{144}$.

> **Conclusion.** La largeur de l'encadrement est $v_4-u_4=\boxed{0.25}$.`,
    r`**Étape 1 — Étudier la monotonie des deux suites.**
Pour $n\ge1$, $u_{n+1}-u_n=\frac{1}{(n+1)^2}>0$, donc $(u_n)$ est croissante. Pour $(v_n)$,
$$v_{n+1}-v_n=\frac{1}{(n+1)^2}+\frac{1}{n+1}-\frac1n=\frac{1}{(n+1)^2}-\frac{1}{n(n+1)}=-\frac{1}{n(n+1)^2}<0,$$
donc $(v_n)$ est décroissante. Enfin $v_n-u_n=\frac1n\to0$ : les suites sont adjacentes. La proposition B est vraie.

**Étape 2 — Éliminer les autres propositions.**
A est faux : les rôles de $(u_n)$ et $(v_n)$ sont inversés. C est faux : $v_n-u_n\to0$ entraîne au contraire que les deux suites ont la même limite. D est faux : $(u_n)$ est croissante et majorée par $v_1=2$, donc majorée.

**Étape 3 — Conclure.**
La proposition correcte est B.

> **Conclusion.** La bonne réponse est la proposition B : « $(u_n)$ est croissante, $(v_n)$ est décroissante et $v_n-u_n\to0$ : les suites sont adjacentes. ».`,
    r`**Étape 1 — Étudier la différence $v_n-u_n$.**
Posons $d_n=v_n-u_n$. Alors, pour tout $n\ge0$,
$$d_{n+1}=v_{n+1}-u_{n+1}=\frac{u_n+2v_n}{3}-\frac{2u_n+v_n}{3}=\frac{v_n-u_n}{3}=\frac{d_n}{3}.$$
Comme $d_0=v_0-u_0=1$, on obtient par récurrence $d_n=\left(\frac13\right)^n\to0$.

**Étape 2 — Vérifier la monotonie et calculer la limite.**
On a $u_{n+1}-u_n=\frac{v_n-u_n}{3}=\frac{1}{3^{n+1}}>0$ : $(u_n)$ est croissante. De même $v_{n+1}-v_n=-\frac{1}{3^{n+1}}<0$ : $(v_n)$ est décroissante. Les suites sont donc adjacentes et convergent vers une même limite $L$. Or $u_n+v_n=1$ pour tout $n$ (relation conservée par la récurrence, car $u_{n+1}+v_{n+1}=u_n+v_n$). En passant à la limite : $2L=1$, donc $L=\frac12$.

**Étape 3 — Conclure.**
La limite commune vaut $\frac12=0{,}5$.

> **Conclusion.** La limite commune des deux suites est $\boxed{0.5}$.`,
    r`**Étape 1 — Comparer les termes pour $p\ge N$.**
Supposons $u_N>v_N$ pour un certain $N\ge n_0$. Pour tout $p\ge N$, la croissance de $(u_n)$ donne $u_p\ge u_N$, et la décroissance de $(v_n)$ donne $v_p\le v_N$. En soustrayant :
$$v_p-u_p\le v_N-u_N<0.$$

**Étape 2 — Exploiter la contradiction.**
Le réel $v_N-u_N$ est strictement négatif et fixe. Ainsi, pour tout $p\ge N$, $v_p-u_p\le v_N-u_N<0$, ce qui empêche la suite $(v_p-u_p)$ de tendre vers $0$. Cela contredit l'hypothèse $v_n-u_n\to0$. On ne peut donc pas avoir $u_N>v_N$, d'où $u_n\le v_n$ pour tout $n$.

**Étape 3 — Conclure.**
La proposition D traduit exactement ce raisonnement.

> **Conclusion.** La bonne réponse est la proposition D : « $v_p-u_p\le v_N-u_N<0$, ce qui empêche $v_p-u_p$ de tendre vers $0$. ».`,
    r`**Étape 1 — Justifier A et B.**
Pour tout $n\ge1$, $u_n\le v_n$ d'après le théorème des suites adjacentes : A est vraie. Pour $n=1$, $u_1=\frac{1}{1^2}=1$ et $v_1=u_1+\frac11=2$ : B est vraie.

**Étape 2 — Justifier C et réfuter D.**
La limite commune vaut $L=\frac{\pi^2}{6}$. Comme $\pi>3$, on a $\pi^2>9$, donc $L>\frac96=1{,}5$ ; comme $\pi<3{,}5$, on a $\pi^2<12{,}25$, donc $L<\frac{12{,}25}{6}<2$. Ainsi $1{,}5<L<2$ : C est vraie. Enfin, d'après l'étude de l'exemple du cours, $v_{n+1}-v_n=-\frac{1}{n(n+1)^2}<0$, donc $(v_n)$ est décroissante : D est fausse.

**Étape 3 — Conclure.**
Les propositions A, B et C sont vraies.

> **Conclusion.** Les bonnes réponses sont les propositions A : « Pour tout $n\ge1$, $u_n\le v_n$. », B : « $u_1=1$ et $v_1=2$. » et C : « $1{,}5<L<2$. ».`,
    r`**Étape 1 — Encadrer $e$ à l'aide des deux suites.**
Pour $n=2$, on a $u_2=1+1+\frac12=\frac52=2{,}5$ et $v_2=u_2+\frac{1}{2\cdot2!}=\frac52+\frac14=\frac{11}{4}=2{,}75$. Comme $(u_n)$ est croissante et converge vers $e$, on a $e\ge u_2=2{,}5>2$. Comme $(v_n)$ est décroissante et converge vers $e$, on a $e\le v_2=2{,}75<3$.

**Étape 2 — En déduire la partie entière.**
Ainsi $2<e<3$, donc la partie entière de $e$ est $2$.

**Étape 3 — Conclure.**
La partie entière de $e$ est « 2 ».

> **Conclusion.** La partie entière de $e$ est « 2 ».`,
    r`**Étape 1 — Exprimer la différence.**
Par définition, $v_n-u_n=\frac{1}{n\cdot n!}$. La condition $v_n-u_n\le10^{-4}$ équivaut donc, puisque $n\cdot n!>0$, à $n\cdot n!\ge10^4=10\,000$.

**Étape 2 — Chercher le plus petit entier $n$.**
Pour $n=5$ : $5\cdot5!=5\cdot120=600<10\,000$. Pour $n=6$ : $6\cdot6!=6\cdot720=4320<10\,000$. Pour $n=7$ : $7\cdot7!=7\cdot5040=35\,280\ge10\,000$. Le plus petit entier qui convient est donc $n=7$.

**Étape 3 — Vérifier.**
Pour $n=6$, $v_6-u_6=\frac{1}{4320}\approx2{,}31\cdot10^{-4}>10^{-4}$. Pour $n=7$, $v_7-u_7=\frac{1}{35\,280}\approx2{,}83\cdot10^{-5}\le10^{-4}$.

> **Conclusion.** Le plus petit entier cherché est $\boxed{7}$.`,
  ],
  "tle-suites-limites-p10-s3": [
    r`**Étape 1 — Énoncer le critère de Cauchy.**
Une suite réelle $(u_n)$ vérifie le critère de Cauchy si, pour tout $\varepsilon>0$, il existe $N\in\mathbb{N}$ tel que, pour tous $p,q\ge N$, $\lvert u_p-u_q\rvert<\varepsilon$. Les termes de la suite sont alors tous proches entre eux à partir du rang $N$.

**Étape 2 — Éliminer les distracteurs.**
A est la définition de « $(u_n)$ prend des valeurs proches d'un réel $L$ », sans quantificateur sur $n$ ni sur $p,q$. C est trop faible : l'existence d'un seul $\varepsilon$ ne suffit pas. D exige que tous les termes soient égaux, ce qui est beaucoup trop fort.

**Étape 3 — Conclure.**
La proposition B est la seule correcte.

> **Conclusion.** La bonne réponse est la proposition B : « Pour tout $\varepsilon>0$, il existe $N\in\mathbb{N}$ tel que, pour tous $p,q\ge N$, $\lvert u_p-u_q\rvert<\varepsilon$. ».`,
    r`**Étape 1 — Rappeler le critère de Cauchy.**
Une suite $(u_n)$ est de Cauchy si, pour tout $\varepsilon>0$, il existe $N$ tel que, pour tous $p,q\ge N$, $\lvert u_p-u_q\rvert<\varepsilon$.

**Étape 2 — Utiliser la complétude de $\mathbb{R}$.**
Dans $\mathbb{R}$, le critère de Cauchy est une condition suffisante de convergence : toute suite réelle de Cauchy est convergente. C'est une autre formulation de la complétude de $\mathbb{R}$, admise dans le cours.

**Étape 3 — Conclure.**
Toute suite de Cauchy est donc « convergente ».

> **Conclusion.** Toute suite réelle qui vérifie le critère de Cauchy est « convergente ».`,
    r`**Étape 1 — Calculer les deux termes.**
On a $u_5=\frac15=0{,}2$ et $u_2=\frac12=0{,}5$.

**Étape 2 — Calculer l'écart.**
On réduit au même dénominateur :
$$\lvert u_5-u_2\rvert=\left\lvert\frac15-\frac12\right\rvert=\left\lvert\frac{2-5}{10}\right\rvert=\frac{3}{10}=0{,}3.$$
Le résultat est positif car $u_5<u_2$ : la suite $(1/n)$ est décroissante, mais cela n'intervient pas dans le critère de Cauchy, qui ne compare que des valeurs absolues.

**Étape 3 — Interpréter.**
L'écart entre les termes d'indices $2$ et $5$ vaut $0{,}3$. Pour que la suite soit reconnue de Cauchy, il faut que ce type d'écart devienne arbitrairement petit dès que les deux indices $p$ et $q$ sont assez grands, et ce pour tous les couples $(p,q)$ simultanément : c'est ce que l'on vérifie avec la majoration $\lvert u_p-u_q\rvert<\frac1N$.

> **Conclusion.** $\lvert u_5-u_2\rvert=\boxed{0.3}$.`,
    r`**Étape 1 — Justifier A et C.**
La suite $u_n=\frac1n$ converge vers $0$, donc elle est de Cauchy : en effet, pour tout $\varepsilon>0$, il existe $N$ tel que $p,q\ge N$ donne $\lvert\frac1p-\frac1q\rvert<\varepsilon$. A est vraie. Pour $u_n=\frac{n+1}{n}=1+\frac1n$, on a $u_n\to1$, donc $(u_n)$ est de Cauchy : C est vraie.

**Étape 2 — Réfuter B et D.**
Pour $u_n=(-1)^n$, avec $p=2N$ pair et $q=2N+1$ impair, on a $\lvert u_p-u_q\rvert=\lvert1-(-1)\rvert=2$ pour tout $N$ : la négation du critère de Cauchy est satisfaite avec $\varepsilon=1$, donc B est fausse. Pour $u_n=n$, la suite n'est pas bornée ; or toute suite de Cauchy est bornée, donc D est fausse.

**Étape 3 — Conclure.**
Les suites A et C sont de Cauchy.

> **Conclusion.** Les bonnes réponses sont les propositions A : « $u_n=\frac1n$ pour $n\ge1$. » et C : « $u_n=\frac{n+1}{n}$ pour $n\ge1$. ».`,
    r`**Étape 1 — Montrer qu'une suite de Cauchy est bornée.**
Soit $(u_n)$ une suite de Cauchy. Appliquons le critère avec $\varepsilon=1$ : il existe $N$ tel que, pour tous $p,q\ge N$, $\lvert u_p-u_q\rvert<1$. En particulier, pour tout $n\ge N$, $\lvert u_n-u_N\rvert<1$, donc $\lvert u_n\rvert\le\lvert u_N\rvert+1$. Les termes $u_0,\ldots,u_{N-1}$ sont en nombre fini : en notant $K$ le plus grand de leurs modules et de $\lvert u_N\rvert+1$, on a $\lvert u_n\rvert\le K$ pour tout $n$. La suite est bornée.

**Étape 2 — Éliminer les autres propositions.**
A est faux : dans $\mathbb{R}$, une suite de Cauchy converge. B est faux : la suite $\frac1n$ est de Cauchy mais décroissante. D est faux : la suite $\frac1n$ est de Cauchy sans être stationnaire.

**Étape 3 — Conclure.**
La proposition correcte est C.

> **Conclusion.** La bonne réponse est la proposition C : « bornée. ».`,
    r`**Étape 1 — Majorer l'écart pour $p,q\ge N$.**
Pour $p,q\ge N$, on a $0<\frac1p\le\frac1N$ et $0<\frac1q\le\frac1N$. Donc $\frac1p$ et $\frac1q$ appartiennent à $]0\,;\frac1N]$, d'où
$$\left\lvert\frac1p-\frac1q\right\rvert<\frac1N.$$

**Étape 2 — Choisir $N$.**
Pour $N=100$, on obtient $\lvert u_p-u_q\rvert<\frac{1}{100}=0{,}01$ pour tous $p,q\ge100$.

**Étape 3 — Montrer que $N=99$ ne convient pas.**
Avec $p=99$ et $q=9900$, tous deux supérieurs ou égaux à $99$, on a $\lvert u_{99}-u_{9900}\rvert=\frac1{99}-\frac1{9900}=\frac{100-1}{9900}=\frac{99}{9900}=0{,}01$, ce qui n'est pas strictement inférieur à $0{,}01$. Le plus petit entier est donc $100$.

> **Conclusion.** Le plus petit entier cherché est $\boxed{100}$.`,
    r`**Étape 1 — Calculer les termes.**
Si $p$ est pair, $u_p=(-1)^p=1$. Si $q$ est impair, $u_q=(-1)^q=-1$.

**Étape 2 — Calculer l'écart.**
$$\lvert u_p-u_q\rvert=\lvert1-(-1)\rvert=2.$$

**Étape 3 — Interpréter.**
Cet écart constant égal à $2$ montre que la suite $((-1)^n)$ n'est pas de Cauchy : en prenant $\varepsilon=1$, pour tout $N$ on peut choisir $p=2N$ pair et $q=2N+1$ impair, et $\lvert u_p-u_q\rvert=2\ge1$.

> **Conclusion.** $\lvert u_p-u_q\rvert=\boxed{2}$.`,
    r`**Étape 1 — Justifier A, B et D.**
Si $(u_n)$ converge vers $L$, alors pour $\varepsilon>0$ il existe $N$ tel que $\lvert u_n-L\rvert<\frac\varepsilon2$ pour $n\ge N$. Pour $p,q\ge N$, l'inégalité triangulaire donne $\lvert u_p-u_q\rvert\le\lvert u_p-L\rvert+\lvert u_q-L\rvert<\varepsilon$ : A est vraie. Dans $\mathbb{R}$, la réciproque est le critère de Cauchy, conséquence de la complétude : B est vraie. Enfin, si $(u_n)$ est de Cauchy, le critère appliqué à $\varepsilon=1$ donne $\lvert u_n\rvert\le\lvert u_N\rvert+1$ pour $n\ge N$, et les premiers termes sont en nombre fini : la suite est bornée. D est vraie.

**Étape 2 — Réfuter C.**
La suite $u_n=(-1)^n$ est bornée : $\lvert u_n\rvert=1$ pour tout $n$. Pourtant, pour $p=2N$ et $q=2N+1$, $\lvert u_p-u_q\rvert=2$, donc elle n'est pas de Cauchy. C est fausse.

**Étape 3 — Conclure.**
Les propositions A, B et D sont vraies.

> **Conclusion.** Les bonnes réponses sont les propositions A : « Si $(u_n)$ converge, alors $(u_n)$ est de Cauchy. », B : « Si $(u_n)$ est de Cauchy, alors $(u_n)$ converge. » et D : « Si $(u_n)$ est de Cauchy, alors $(u_n)$ est bornée. ».`,
    r`**Étape 1 — Calculer la différence.**
Par définition, $u_4-u_3=\frac{1}{2^4}=\frac{1}{16}$.

**Étape 2 — Convertir en décimal.**
$$\frac{1}{16}=\frac{625}{10\,000}=0{,}0625.$$
On vérifie que $u_4=\frac{1+2+4+8+16}{16}=\frac{31}{16}$ et $u_3=\frac{1+2+4+8}{8}=\frac{15}{8}=\frac{30}{16}$, donc $u_4-u_3=\frac{1}{16}$.

**Étape 3 — Conclure.**
L'écart vaut $0{,}0625$.

> **Conclusion.** $\lvert u_4-u_3\rvert=\boxed{0.0625}$.`,
    r`**Étape 1 — Nier le critère de Cauchy.**
Le critère s'écrit $\forall\varepsilon>0,\ \exists N\in\mathbb{N},\ \forall p,q\ge N,\ \lvert u_p-u_q\rvert<\varepsilon$. En niant, « pour tout $\varepsilon>0$ » devient « il existe $\varepsilon>0$ », « il existe $N$ » devient « pour tout $N$ », « pour tous $p,q\ge N$ » devient « il existe $p,q\ge N$ » et l'inégalité stricte devient $\ge\varepsilon$.

**Étape 2 — Identifier la bonne formule.**
On obtient donc $\exists\varepsilon>0,\ \forall N\in\mathbb{N},\ \exists p,q\ge N,\ \lvert u_p-u_q\rvert\ge\varepsilon$, ce qui est la proposition C.

**Étape 3 — Écarter les distracteurs.**
A garde « pour tout $\varepsilon$ » ; B garde « il existe $N$ » ; D garde « pour tous $p,q\ge N$ ». Seule C échange correctement tous les quantificateurs.

> **Conclusion.** La bonne réponse est la proposition C : « $\exists\varepsilon>0,\ \forall N\in\mathbb{N},\ \exists p,q\ge N,\ \lvert u_p-u_q\rvert\ge\varepsilon$. ».`,
    r`**Étape 1 — Écrire l'équation du point fixe.**
La suite $(u_n)$ converge vers $L$ et $L\ne2$ (car $u_n\in[0\,;\,1]$ pour tout $n$, comme on le vérifie facilement par récurrence : si $0\le u_n\le1$, alors $1\le2-u_n\le2$, donc $\frac12\le u_{n+1}\le1$). En passant à la limite dans $u_{n+1}=\frac{1}{2-u_n}$, on obtient
$$L=\frac{1}{2-L}.$$

**Étape 2 — Résoudre.**
En multipliant par $2-L$ : $L(2-L)=1$, soit $2L-L^2=1$, c'est-à-dire $L^2-2L+1=0$, donc $(L-1)^2=0$ et $L=1$.

**Étape 3 — Vérifier.**
Les premiers termes sont $u_0=0$, $u_1=\frac12$, $u_2=\frac23$, $u_3=\frac34$ : on reconnaît $u_n=\frac{n}{n+1}$, qui tend bien vers $1$.

> **Conclusion.** $L=\boxed{1}$.`,
    r`**Étape 1 — Rappeler le critère de Cauchy.**
Une suite réelle $(u_n)$ est de Cauchy si, pour tout $\varepsilon>0$, il existe $N$ tel que, pour tous $p,q\ge N$, $\lvert u_p-u_q\rvert<\varepsilon$.

**Étape 2 — Énoncer la complétude de $\mathbb{R}$.**
Le théorème admis dans le cours affirme que toute suite réelle qui vérifie le critère de Cauchy est convergente. Cette propriété, qui garantit qu'il n'y a pas de « trous » dans $\mathbb{R}$, s'appelle la complétude de $\mathbb{R}$.

**Étape 3 — Conclure.**
Le mot manquant est « complétude ».

> **Conclusion.** Cette propriété est une autre formulation de la « complétude » de $\mathbb{R}$.`,
    r`**Étape 1 — Justifier A et B.**
Pour tout $n\ge1$, $H_{2n}-H_n=\sum_{k=n+1}^{2n}\frac1k$. Cette somme comporte $n$ termes, chacun supérieur ou égal au plus petit d'entre eux, $\frac{1}{2n}$ : donc $H_{2n}-H_n\ge n\cdot\frac{1}{2n}=\frac12$. A est vraie. De plus $H_{n+1}-H_n=\frac{1}{n+1}>0$, donc $(H_n)$ est croissante : B est vraie.

**Étape 2 — Justifier C et réfuter D.**
Nions le critère de Cauchy avec $\varepsilon=\frac12$ : pour tout $N\in\mathbb{N}$, choisissons $n\ge N$ ; avec $p=2n$ et $q=n$ (tous deux $\ge N$), on a $\lvert H_p-H_q\rvert=H_{2n}-H_n\ge\frac12=\varepsilon$. La suite n'est donc pas de Cauchy : C est vraie. Enfin, si $(H_n)$ convergeait, elle serait de Cauchy d'après le critère de Cauchy, ce qui contredit C : D est fausse.

**Étape 3 — Conclure.**
Les propositions A, B et C sont vraies.

> **Conclusion.** Les bonnes réponses sont les propositions A : « Pour tout $n\ge1$, $H_{2n}-H_n\ge\frac12$. », B : « $(H_n)$ est croissante. » et C : « $(H_n)$ n'est pas de Cauchy. ».`,
    r`**Étape 1 — Simplifier l'inégalité.**
On cherche le plus petit entier $N$ tel que $\frac{1}{2\cdot3^N}<10^{-4}$, ce qui équivaut, en inversant (les deux membres sont positifs), à $2\cdot3^N>10^4$, soit $3^N>5000$.

**Étape 2 — Comparer les puissances de $3$.**
On a $3^7=2187<5000$ et $3^8=6561>5000$. Ainsi $N=7$ ne convient pas, tandis que $N=8$ convient.

**Étape 3 — Vérifier.**
Pour $N=7$ : $\frac{1}{2\cdot3^7}=\frac{1}{4374}\approx2{,}29\cdot10^{-4}>10^{-4}$. Pour $N=8$ : $\frac{1}{2\cdot3^8}=\frac{1}{13\,122}\approx7{,}62\cdot10^{-5}<10^{-4}$.

> **Conclusion.** Le plus petit entier cherché est $\boxed{8}$.`,
    r`**Étape 1 — Majorer l'écart entre deux termes.**
Pour $p>q\ge1$,
$$\lvert u_p-u_q\rvert=\sum_{k=q+1}^{p}\frac{1}{k^2}\le\sum_{k=q+1}^{p}\frac{1}{k(k-1)}=\sum_{k=q+1}^{p}\left(\frac{1}{k-1}-\frac1k\right)=\frac1q-\frac1p<\frac1q.$$
La proposition A est donc vraie.

**Étape 2 — En déduire le critère de Cauchy.**
Soit $\varepsilon>0$. Choisissons $N$ tel que $\frac1N<\varepsilon$ (par exemple $N=1+\lfloor1/\varepsilon\rfloor$). Pour tous $p,q\ge N$, en supposant par exemple $p>q$, on a $\lvert u_p-u_q\rvert<\frac1q\le\frac1N<\varepsilon$. La suite vérifie donc le critère de Cauchy et, par complétude de $\mathbb{R}$, elle converge.

**Étape 3 — Écarter les autres propositions.**
B donne une minoration au lieu d'une majoration, C est faux (la suite converge), D est faux (les écarts sont petits, pas égaux à $1$).

> **Conclusion.** La bonne réponse est la proposition A : « Pour $p>q\ge1$, $\lvert u_p-u_q\rvert\le\frac1q$ et $\frac1q\to0$. ».`,
    r`**Étape 1 — Écrire la relation de récurrence à la limite.**
La suite converge vers $L>0$. Comme $1+L>0$, la fonction $x\mapsto\frac{1}{1+x}$ est continue en $L$ ; en passant à la limite dans $u_{n+1}=\frac{1}{1+u_n}$ on obtient
$$L=\frac{1}{1+L}.$$

**Étape 2 — Transformer l'équation.**
En multipliant par $1+L>0$ : $L(1+L)=1$, soit $L+L^2=1$. On obtient donc directement $L^2+L=1$.

**Étape 3 — Vérifier.**
L'équation $L^2+L-1=0$ a pour unique solution positive $L=\frac{-1+\sqrt5}{2}\approx0{,}618$, valeur vers laquelle tend la suite : $u_0=1$, $u_1=0{,}5$, $u_2\approx0{,}667$, $u_3=0{,}6$.

> **Conclusion.** $L^2+L=\boxed{1}$.`,
    r`**Étape 1 — Chercher un contre-exemple aux trois premières propositions.**
Prenons la suite harmonique $H_n=\sum_{k=1}^{n}\frac1k$. On a $\lvert H_{n+1}-H_n\rvert=\frac{1}{n+1}\to0$. Pourtant, pour tout $n\ge1$, $H_{2n}-H_n=\sum_{k=n+1}^{2n}\frac1k\ge n\cdot\frac{1}{2n}=\frac12$, donc $(H_n)$ n'est pas de Cauchy : A est faux. Elle ne converge pas non plus (une suite convergente serait de Cauchy) : B est faux. Enfin elle n'est pas bornée, car sinon une suite croissante et majorée convergerait : C est faux.

**Étape 2 — Conclure sur D.**
Les trois premières affirmations sont donc fausses en général : la condition $\lvert u_{n+1}-u_n\rvert\to0$ ne suffit pas à garantir le critère de Cauchy, qui porte sur tous les couples $p,q$, pas seulement sur des termes consécutifs.

**Étape 3 — Conclure.**
La proposition D est la seule correcte.

> **Conclusion.** La bonne réponse est la proposition D : « Aucune des affirmations précédentes n'est vraie en général. ».`,
    r`**Étape 1 — Justifier A.**
Pour $p>q\ge1$, l'inégalité triangulaire donne
$$\lvert u_p-u_q\rvert\le\sum_{j=q}^{p-1}\lvert u_{j+1}-u_j\rvert\le\sum_{j=q}^{p-1}\frac{1}{2^j}<\sum_{j=q}^{+\infty}\frac{1}{2^j}=\frac{1}{2^q}\cdot\frac{1}{1-\frac12}=\frac{1}{2^{q-1}}.$$
A est vraie.

**Étape 2 — Justifier B et C.**
Soit $\varepsilon>0$. Choisissons $N$ tel que $\frac{1}{2^{N-1}}<\varepsilon$. Pour tous $p,q\ge N$, en supposant $p>q$, on a $\lvert u_p-u_q\rvert\le\frac{1}{2^{q-1}}\le\frac{1}{2^{N-1}}<\varepsilon$ : la suite vérifie le critère de Cauchy. B est vraie. Par complétude de $\mathbb{R}$, toute suite de Cauchy converge : C est vraie.

**Étape 3 — Réfuter D.**
Les encadrements portent sur des valeurs absolues : les écarts $u_{n+1}-u_n$ peuvent être négatifs. Par exemple $u_n=-\sum_{k=0}^{n-1}\frac{1}{2^k}$ vérifie $\lvert u_{n+1}-u_n\rvert=\frac{1}{2^n}$ et est décroissante. D est fausse.

> **Conclusion.** Les bonnes réponses sont les propositions A : « Pour $p>q\ge1$, $\lvert u_p-u_q\rvert\le\frac{1}{2^{q-1}}$. », B : « $(u_n)$ vérifie le critère de Cauchy. » et C : « $(u_n)$ converge. ».`,
    r`**Étape 1 — Chercher un contre-exemple.**
La suite harmonique $H_n=\sum_{k=1}^{n}\frac1k$ vérifie $\lvert H_{n+1}-H_n\rvert=\frac{1}{n+1}\to0$. Cependant, pour tout $n\ge1$,
$$H_{2n}-H_n=\sum_{k=n+1}^{2n}\frac1k\ge n\cdot\frac{1}{2n}=\frac12.$$

**Étape 2 — Exploiter la négation du critère de Cauchy.**
Avec $\varepsilon=\frac12$, pour tout $N$, choisissons $n=N$ et $p=2N$, $q=N$ : on a $p,q\ge N$ et $\lvert H_p-H_q\rvert=H_{2N}-H_N\ge\frac12=\varepsilon$. La suite $(H_n)$ n'est donc pas de Cauchy.

**Étape 3 — Répondre à la question.**
Le fait que les écarts entre termes consécutifs tendent vers $0$ ne suffit pas : la réponse est « non ».

> **Conclusion.** Une telle suite n'est pas nécessairement de Cauchy : la réponse est « non ».`,
    r`**Étape 1 — Simplifier l'inégalité.**
On cherche le plus petit entier $N$ tel que $\frac{2}{(N+1)!}<10^{-6}$, ce qui équivaut, les deux membres étant positifs, à $(N+1)!>2\cdot10^6=2\,000\,000$.

**Étape 2 — Comparer les factorielles.**
On a $9!=362\,880<2\,000\,000$ et $10!=3\,628\,800>2\,000\,000$. Ainsi $N+1=10$, c'est-à-dire $N=9$.

**Étape 3 — Vérifier.**
Pour $N=8$ : $\frac{2}{9!}\approx5{,}51\cdot10^{-6}>10^{-6}$. Pour $N=9$ : $\frac{2}{10!}\approx5{,}51\cdot10^{-7}<10^{-6}$. Le plus petit entier qui convient est bien $9$.

> **Conclusion.** Le plus petit entier cherché est $\boxed{9}$.`,
  ],
  "tle-suites-limites-p10-s4": [
    r`**Étape 1 — Énoncer la définition.**
Une fonction $f:I\to I$ est contractante s'il existe une constante $k\in[0\,;\,1[$ telle que, pour tous $x,y\in I$, $\lvert f(x)-f(y)\rvert\le k\lvert x-y\rvert$. L'image de deux points est plus proche que les points eux-mêmes, avec un facteur strictement inférieur à $1$.

**Étape 2 — Éliminer les distracteurs.**
A correspond au cas $k=1$, qui n'est pas suffisant : la fonction $f(x)=x$ vérifie A mais n'est pas contractante au sens du théorème. C est faux : c'est une minoration, alors que la définition donne une majoration. D caractérise les fonctions constantes, cas particulier de fonction contractante ($k=0$), mais pas la définition générale.

**Étape 3 — Conclure.**
La proposition B est la seule correcte.

> **Conclusion.** La bonne réponse est la proposition B : « Il existe $k\in[0\,;\,1[$ tel que, pour tous $x,y\in I$, $\lvert f(x)-f(y)\rvert\le k\lvert x-y\rvert$. ».`,
    r`**Étape 1 — Vérifier les hypothèses du théorème.**
Pour $x\in[0\,;\,1]$, $f(x)=\frac{x+3}{4}\in\left[\frac34\,;\,1\right]\subset[0\,;\,1]$, donc $f(I)\subset I$. De plus $\lvert f(x)-f(y)\rvert=\frac14\lvert x-y\rvert$ : $f$ est contractante de constante $k=\frac14\in[0\,;\,1[$.

**Étape 2 — Résoudre l'équation du point fixe.**
Le point fixe $L$ vérifie $f(L)=L$, soit $\frac{L+3}{4}=L$. En multipliant par $4$ : $L+3=4L$, donc $3L=3$ et $L=1$. On vérifie que $1\in I$.

**Étape 3 — Conclure.**
Le point fixe de $f$ dans $I$ est $L=1$, et c'est la limite de toute suite $u_{n+1}=f(u_n)$ avec $u_0\in[0\,;\,1]$.

> **Conclusion.** Le point fixe de $f$ dans $I$ est $\boxed{1}$.`,
    r`**Étape 1 — Énoncer le théorème.**
Soit $I$ un intervalle fermé et $f:I\to I$ une fonction contractante de constante $k\in[0\,;\,1[$. Le théorème du point fixe contractant affirme que $f$ possède dans $I$ un unique point fixe $L$, c'est-à-dire un unique réel $L\in I$ tel que $f(L)=L$.

**Étape 2 — Rappeler la conclusion sur les suites.**
De plus, pour tout $u_0\in I$, la suite définie par $u_{n+1}=f(u_n)$ converge vers $L$, avec l'estimation $\lvert u_n-L\rvert\le\frac{k^n}{1-k}\lvert u_1-u_0\rvert$. L'unicité résulte de ce que deux points fixes $a,b$ vérifieraient $\lvert a-b\rvert\le k\lvert a-b\rvert$, donc $a=b$ puisque $k<1$.

**Étape 3 — Conclure.**
Le mot manquant est « point fixe ».

> **Conclusion.** $f$ possède dans $I$ un unique « point fixe ».`,
    r`**Étape 1 — Justifier A, B et C.**
A est la définition même de la fonction contractante. B se démontre par récurrence : $u_0\in I$ et, si $u_n\in I$, alors $u_{n+1}=f(u_n)\in f(I)\subset I$. C est l'énoncé du théorème du point fixe contractant : $f$ admet un unique point fixe $L$ dans $I$.

**Étape 2 — Réfuter D.**
Le théorème affirme précisément que la suite $(u_n)$ converge vers $L$ pour tout choix de $u_0\in I$. La proposition D est donc fausse : elle contredit le théorème.

**Étape 3 — Conclure.**
Les propositions A, B et C sont vraies.

> **Conclusion.** Les bonnes réponses sont les propositions A : « Pour tous $x,y\in I$, $\lvert f(x)-f(y)\rvert\le k\lvert x-y\rvert$. », B : « Pour tout $n\in\mathbb{N}$, $u_n\in I$. » et C : « $L$ est l'unique point fixe de $f$ dans $I$. ».`,
    r`**Étape 1 — Calculer l'écart.**
Pour tous $x,y\in[0\,;\,1]$,
$$\lvert f(x)-f(y)\rvert=\left\lvert\frac{x+3}{4}-\frac{y+3}{4}\right\rvert=\frac14\lvert x-y\rvert.$$
Donc $k=\frac14$ convient. Comme le rapport $\frac{\lvert f(x)-f(y)\rvert}{\lvert x-y\rvert}=\frac14$ pour $x\ne y$, aucune constante plus petite ne peut convenir : $k=\frac14$ est la plus petite possible.

**Étape 2 — Éliminer les autres propositions.**
B et C majorent $\lvert f(x)-f(y)\rvert$ par $\frac34\lvert x-y\rvert$ ou $4\lvert x-y\rvert$, elles ne donnent pas la plus petite constante. D est faux : une fonction affine $f(x)=ax+b$ n'est contractante que si $\lvert a\rvert<1$ ; par exemple $f(x)=2x$ sur $\mathbb{R}$ ne l'est pas.

**Étape 3 — Conclure.**
La proposition A est correcte.

> **Conclusion.** La bonne réponse est la proposition A : « $\frac14$ ».`,
    r`**Étape 1 — Vérifier les hypothèses.**
Pour $x\in[0\,;\,3]$, $f(x)=\frac{x}{2}+1$ varie de $f(0)=1$ à $f(3)=\frac52$, donc $f([0\,;\,3])=\left[1\,;\frac52\right]\subset[0\,;\,3]$. De plus $\lvert f(x)-f(y)\rvert=\frac12\lvert x-y\rvert$ : $f$ est contractante de constante $k=\frac12$.

**Étape 2 — Résoudre l'équation du point fixe.**
Le point fixe $L$ vérifie $L=\frac{L}{2}+1$, soit $\frac{L}{2}=1$, d'où $L=2$. On vérifie que $2\in[0\,;\,3]$.

**Étape 3 — Conclure.**
Le théorème du point fixe contractant assure que $2$ est l'unique point fixe dans $I$ et la limite de toute suite $u_{n+1}=f(u_n)$ avec $u_0\in I$.

> **Conclusion.** Le point fixe de $f$ dans $I$ est $\boxed{2}$.`,
    r`**Étape 1 — Utiliser la nature géométrique de $k^n$.**
Pour $k\in[0\,;\,1[$, la suite $(k^n)$ est une suite géométrique de raison $k$ strictement comprise entre $0$ et $1$. On a donc $k^n\to0$ quand $n\to+\infty$.

**Étape 2 — Cas particulier $k=0$.**
Si $k=0$, alors $k^0=1$ et $k^n=0$ pour tout $n\ge1$ : la limite est encore $0$.

**Étape 3 — Interpréter dans le théorème.**
C'est ce résultat qui permet d'affirmer que le majorant $\frac{k^n}{1-k}\lvert u_1-u_0\rvert$ de l'erreur $\lvert u_n-L\rvert$ tend vers $0$ : l'erreur tend donc vers $0$ et $u_n\to L$.

> **Conclusion.** $\lim_{n\to+\infty}k^n=\boxed{0}$, ce qui fait tendre l'erreur vers $0$.`,
    r`**Étape 1 — Justifier A, B et C.**
Pour tous $x,y\in[0\,;\,3]$, $\lvert f(x)-f(y)\rvert=\frac12\lvert x-y\rvert$ : A est vraie. La fonction affine $f$ est croissante, donc $f([0\,;\,3])=\left[f(0)\,;\,f(3)\right]=\left[1\,;\frac52\right]\subset[0\,;\,3]$ : B est vraie. Le point fixe vérifie $L=\frac{L}{2}+1$, soit $L=2$ : C est vraie.

**Étape 2 — Réfuter D.**
Le théorème du point fixe contractant affirme que la suite $(u_n)$, qui part de $u_0=0\in I$ et vérifie $u_{n+1}=f(u_n)$, converge vers l'unique point fixe $L=2$. Elle ne converge donc pas vers $0$ : D est fausse.

**Étape 3 — Conclure.**
Les propositions A, B et C sont vraies.

> **Conclusion.** Les bonnes réponses sont les propositions A : « $f$ est contractante de constante $\frac12$ sur $[0\,;\,3]$. », B : « $f([0\,;\,3])\subset[0\,;\,3]$. » et C : « Le point fixe de $f$ dans $I$ est $L=2$. ».`,
    r`**Étape 1 — Calculer $u_1$.**
$u_1=\frac{u_0+3}{4}=\frac{0+3}{4}=\frac34$.

**Étape 2 — Calculer $u_2$.**
$$u_2=\frac{u_1+3}{4}=\frac{\frac34+3}{4}=\frac{\frac{15}{4}}{4}=\frac{15}{16}.$$

**Étape 3 — Écrire le résultat en décimal.**
$\frac{15}{16}=\frac{9375}{10\,000}=0{,}9375$. On remarque que $u_2=1-\frac{1}{16}=0{,}9375$, ce qui est cohérent avec la formule exacte $u_n-1=-4^{-n}$.

> **Conclusion.** $u_2=\boxed{0.9375}$.`,
    r`**Étape 1 — Initialiser la récurrence.**
Pour $n=1$ : $\lvert u_2-u_1\rvert=\lvert f(u_1)-f(u_0)\rvert\le k\lvert u_1-u_0\rvert=k^1\lvert u_1-u_0\rvert$. L'inégalité est vraie au rang $n=1$.

**Étape 2 — Hérédité.**
Supposons $\lvert u_{n+1}-u_n\rvert\le k^n\lvert u_1-u_0\rvert$. Alors, puisque $f$ est contractante de constante $k$,
$$\lvert u_{n+2}-u_{n+1}\rvert=\lvert f(u_{n+1})-f(u_n)\rvert\le k\lvert u_{n+1}-u_n\rvert\le k^{n+1}\lvert u_1-u_0\rvert.$$
Par récurrence, l'inégalité $\lvert u_{n+1}-u_n\rvert\le k^n\lvert u_1-u_0\rvert$ est vraie pour tout $n\ge1$.

**Étape 3 — Conclure.**
La proposition C est la seule qui corresponde à cette inégalité : A n'est vraie qu'à $n=1$, B inverse le sens, D est fausse car $k^n\le nk$ pour $k\in[0\,;\,1[$.

> **Conclusion.** La bonne réponse est la proposition C : « $\lvert u_{n+1}-u_n\rvert\le k^n\lvert u_1-u_0\rvert$. ».`,
    r`**Étape 1 — Résoudre l'inéquation.**
On cherche le plus petit entier $n\ge0$ tel que $4^{-n}\le10^{-3}$, ce qui équivaut à $4^n\ge10^3=1000$.

**Étape 2 — Comparer les puissances de $4$.**
On a $4^4=256<1000$ et $4^5=1024\ge1000$. Donc $n=4$ ne convient pas et $n=5$ convient.

**Étape 3 — Vérifier.**
Pour $n=4$ : $4^{-4}=\frac{1}{256}\approx3{,}91\cdot10^{-3}>10^{-3}$. Pour $n=5$ : $4^{-5}=\frac{1}{1024}\approx9{,}77\cdot10^{-4}\le10^{-3}$. Le plus petit entier est donc $5$.

> **Conclusion.** Le plus petit entier cherché est $\boxed{5}$.`,
    r`**Étape 1 — Établir la formule exacte.**
Montrons par récurrence que $u_n-1=-4^{-n}$. Pour $n=0$ : $u_0-1=-1=-4^0$. Si $u_n-1=-4^{-n}$, alors
$$u_{n+1}-1=\frac{u_n+3}{4}-1=\frac{u_n-1}{4}=-\frac{4^{-n}}{4}=-4^{-(n+1)}.$$

**Étape 2 — Déterminer le signe.**
Pour tout $n\ge0$, $4^{-n}>0$, donc $u_n-1=-4^{-n}<0$. Le réel $u_n-1$ est donc négatif.

**Étape 3 — Interpréter.**
Cela signifie que tous les termes de la suite sont inférieurs à la limite $1$ : la suite est croissante et converge vers $1$ par valeurs inférieures.

> **Conclusion.** Le réel $u_n-1$ est « négatif » pour tout $n\ge0$.`,
    r`**Étape 1 — Justifier A et B.**
Pour tous $x,y\in[0\,;\,1]$, $\lvert f(x)-f(y)\rvert=\frac14\lvert x-y\rvert$ : $f$ est contractante de constante $k=\frac14$, donc A est vraie. La fonction affine $f$ est croissante, donc $f([0\,;\,1])=\left[f(0)\,;\,f(1)\right]=\left[\frac34\,;\,1\right]\subset[0\,;\,1]$ : B est vraie.

**Étape 2 — Justifier C et réfuter D.**
On a $u_0=0\in[0\,;\,1]$ et $u_{n+1}=f(u_n)$ : le théorème du point fixe contractant s'applique avec $L=1$, $k=\frac14$ et $\lvert u_1-u_0\rvert=\frac34$. L'estimation donne $\lvert u_n-1\rvert\le\frac{(1/4)^n}{1-1/4}\cdot\frac34=4^{-n}$ : C est vraie. En fait $u_n-1=-4^{-n}<0$ pour tout $n$, donc $u_n-1$ n'est jamais positif : D est fausse.

**Étape 3 — Conclure.**
Les propositions A, B et C sont vraies.

> **Conclusion.** Les bonnes réponses sont les propositions A : « $f$ est contractante de constante $k=\frac14$ sur $[0\,;\,1]$. », B : « $f([0\,;\,1])\subset[0\,;\,1]$. » et C : « $\lvert u_n-1\rvert\le4^{-n}$ pour tout $n\ge0$. ».`,
    r`**Étape 1 — Simplifier l'inéquation.**
On cherche le plus petit entier $n$ tel que $\left(\frac25\right)^n\le10^{-3}$. En élevant à la puissance $n$ les numérateurs et dénominateurs : $\frac{2^n}{5^n}\le\frac{1}{1000}$, soit $1000\cdot2^n\le5^n$.

**Étape 2 — Comparer directement les valeurs.**
Pour $n=7$ : $\left(\frac25\right)^7=\frac{128}{78\,125}\approx1{,}638\cdot10^{-3}>10^{-3}$. Pour $n=8$ : $\left(\frac25\right)^8=\frac{256}{390\,625}\approx6{,}554\cdot10^{-4}\le10^{-3}$.

**Étape 3 — Vérifier.**
Le passage de $n=7$ à $n=8$ multiplie par $\frac25$ : $1{,}638\cdot10^{-3}\times0{,}4\approx6{,}55\cdot10^{-4}$. Le plus petit entier qui convient est donc $8$.

> **Conclusion.** Le plus petit entier cherché est $\boxed{8}$.`,
    r`**Étape 1 — Majorer l'écart entre deux termes.**
Pour $p>n$, l'inégalité triangulaire et la majoration des écarts successifs donnent
$$\lvert u_p-u_n\rvert\le\sum_{j=n}^{p-1}\lvert u_{j+1}-u_j\rvert\le\lvert u_1-u_0\rvert\sum_{j=n}^{p-1}k^j\le\lvert u_1-u_0\rvert\frac{k^n}{1-k}.$$

**Étape 2 — Faire tendre $p$ vers $+\infty$.**
La suite $(u_n)$ converge vers $L$ d'après le théorème, donc en faisant tendre $p$ vers $+\infty$ dans l'inégalité précédente, on obtient
$$\lvert L-u_n\rvert\le\frac{k^n}{1-k}\lvert u_1-u_0\rvert.$$
C'est l'estimation d'erreur du théorème.

**Étape 3 — Écarter les autres propositions.**
A oublie le facteur $\frac{1}{1-k}$, C inverse numérateur et dénominateur, D remplace $k^n$ par $k$ : ces trois estimations sont fausses en général. La proposition B est correcte.

> **Conclusion.** La bonne réponse est la proposition B : « $\lvert u_n-L\rvert\le\frac{k^n}{1-k}\lvert u_1-u_0\rvert$. ».`,
    r`**Étape 1 — Résoudre l'inéquation.**
On cherche le plus petit entier $n$ tel que $\left(\frac23\right)^n\le10^{-4}$, ce qui équivaut, en prenant les logarithmes (décroissants car $\ln\frac23<0$), à
$$n\ge\frac{\ln(10^{-4})}{\ln(2/3)}=\frac{-4\ln10}{\ln2-\ln3}\approx\frac{-9{,}2103}{-0{,}4055}\approx22{,}72.$$

**Étape 2 — Identifier l'entier.**
Le plus petit entier supérieur ou égal à $22{,}72$ est $n=23$.

**Étape 3 — Vérifier.**
Pour $n=22$ : $\left(\frac23\right)^{22}\approx1{,}335\cdot10^{-4}>10^{-4}$. Pour $n=23$ : $\left(\frac23\right)^{23}\approx8{,}90\cdot10^{-5}\le10^{-4}$.

> **Conclusion.** Le plus petit entier cherché est $\boxed{23}$.`,
    r`**Étape 1 — Rappeler le théorème du point fixe contractant.**
Si $I$ est un intervalle fermé, $f:I\to I$ vérifie $\lvert f(x)-f(y)\rvert\le k\lvert x-y\rvert$ pour tous $x,y\in I$ avec $k\in[0\,;\,1[$, alors $f$ admet un unique point fixe $L$ dans $I$. De plus, pour tout $u_0\in I$, la suite $u_{n+1}=f(u_n)$ converge vers $L$.

**Étape 2 — Éliminer les autres propositions.**
A, B et C contredisent directement le théorème : l'existence et l'unicité du point fixe sont garanties, et la convergence de $(u_n)$ vers ce point fixe est automatique, quel que soit $u_0\in I$.

**Étape 3 — Conclure.**
La proposition D est la seule correcte.

> **Conclusion.** La bonne réponse est la proposition D : « $f$ admet un unique point fixe dans $I$, et toute suite $(u_n)$ avec $u_0\in I$ et $u_{n+1}=f(u_n)$ converge vers ce point fixe. ».`,
    r`**Étape 1 — Justifier A, B et C.**
Pour $p>n$, la démonstration du théorème donne $\lvert u_p-u_n\rvert\le\lvert u_1-u_0\rvert\sum_{j=n}^{p-1}k^j\le\frac{k^n}{1-k}\lvert u_1-u_0\rvert$ : A est vraie. En faisant tendre $p$ vers $+\infty$, $u_p\to L$ et $u_n$ est fixe, donc $\lvert L-u_n\rvert\le\frac{k^n}{1-k}\lvert u_1-u_0\rvert$ : B est vraie. Enfin, pour tout $n\ge1$, la contractante itérée donne $\lvert u_{n+1}-u_n\rvert\le k^n\lvert u_1-u_0\rvert$ : C est vraie.

**Étape 2 — Réfuter D.**
La suite $(u_n)$ n'est pas nécessairement croissante : prenons $I=[0\,;\,1]$, $f(x)=\frac{1-x}{2}$. Alors $\lvert f(x)-f(y)\rvert=\frac12\lvert x-y\rvert$ et $f(I)=\left[0\,;\frac12\right]\subset I$. Avec $u_0=0$, on obtient $u_1=\frac12$, $u_2=\frac14$, $u_3=\frac38$ : la suite n'est pas croissante. D est fausse.

**Étape 3 — Conclure.**
Les propositions A, B et C sont vraies.

> **Conclusion.** Les bonnes réponses sont les propositions A : « Pour tous $p>n\ge0$, $\lvert u_p-u_n\rvert\le\frac{k^n}{1-k}\lvert u_1-u_0\rvert$. », B : « En faisant tendre $p$ vers $+\infty$ dans l'inégalité précédente, on obtient $\lvert L-u_n\rvert\le\frac{k^n}{1-k}\lvert u_1-u_0\rvert$. » et C : « Pour tout $n\ge1$, $\lvert u_{n+1}-u_n\rvert\le k^n\lvert u_1-u_0\rvert$. ».`,
    r`**Étape 1 — Supposer $f$ contractante.**
Supposons qu'il existe $k\in[0\,;\,1[$ tel que, pour tous $x,y\in[0\,;\,1]$, $\lvert x^2-y^2\rvert\le k\lvert x-y\rvert$.

**Étape 2 — Prendre des points proches de $1$.**
Pour $x\in[0\,;\,1[$ et $y=1$, on a $\lvert x^2-1\rvert=(1-x)(1+x)$ et $\lvert x-1\rvert=1-x>0$. L'inégalité devient donc $1+x\le k$. En faisant tendre $x$ vers $1$ par valeurs inférieures, on obtient $2\le k$, ce qui contredit $k<1$.

**Étape 3 — Conclure.**
La fonction $f(x)=x^2$ n'est donc pas contractante sur $[0\,;\,1]$, même si elle y est continue et admet un unique point fixe ($0$ et $1$ sont d'ailleurs deux points fixes !). La réponse est « non ».

> **Conclusion.** La fonction $f(x)=x^2$ n'est pas contractante sur $[0\,;\,1]$ : la réponse est « non ».`,
    r`**Étape 1 — Calculer la dérivée.**
$f(x)=\frac{x^2+2}{3}$ est dérivable sur $[0\,;\,1]$ et $f'(x)=\frac{2x}{3}$.

**Étape 2 — Majorer $\lvert f'(x)\rvert$ sur $[0\,;\,1]$.**
Pour $x\in[0\,;\,1]$, on a $0\le f'(x)\le\frac{2}{3}$. Donc, pour tous $x,y\in[0\,;\,1]$, l'inégalité des accroissements finis donne
$$\lvert f(x)-f(y)\rvert\le\frac23\lvert x-y\rvert.$$
La constante $k=\frac23$ convient ; elle est optimale car $f'(1)=\frac23$, et le taux d'accroissement en $1$ vaut $\frac23$ à la limite.

**Étape 3 — Vérifier l'hypothèse $f(I)\subset I$.**
$f$ est croissante sur $[0\,;\,1]$, avec $f(0)=\frac23$ et $f(1)=1$, donc $f([0\,;\,1])=\left[\frac23\,;\,1\right]\subset[0\,;\,1]$.

> **Conclusion.** La constante obtenue est $k=\boxed{\frac{2}{3}}$.`,
  ],
  "tle-suites-limites-p10-s5": [
    r`**Étape 1 — Énoncer la définition.**
La convergence de $(u_n)$ vers $L$ est dite géométrique (ou linéaire) s'il existe une constante $C>0$ et un réel $k\in]0\,;\,1[$ tels que, pour tout $n$, $\lvert u_n-L\rvert\le Ck^n$. L'erreur est majorée par une suite géométrique de raison strictement inférieure à $1$.

**Étape 2 — Éliminer les distracteurs.**
A est faux : si $k>1$, le majorant $Ck^n$ tend vers $+\infty$ et n'encadre pas une erreur tendant vers $0$. C donne une minoration, ce qui n'apporte aucune information sur la petitesse de l'erreur. D correspond à la convergence lente de type $\frac1n$, pas à la convergence géométrique.

**Étape 3 — Conclure.**
La proposition B est la seule correcte.

> **Conclusion.** La bonne réponse est la proposition B : « Il existe $C>0$ et $k\in]0\,;\,1[$ tels que $\lvert u_n-L\rvert\le Ck^n$ pour tout $n$. ».`,
    r`**Étape 1 — Traduire la condition.**
On cherche le plus petit entier $n$ tel que $2^{-n}\le10^{-2}$, ce qui équivaut à $2^n\ge100$.

**Étape 2 — Comparer les puissances de $2$.**
On a $2^6=64<100$ et $2^7=128\ge100$. Ainsi $n=6$ ne convient pas et $n=7$ convient.

**Étape 3 — Vérifier.**
Pour $n=6$ : $2^{-6}=\frac{1}{64}=0{,}015625>0{,}01$. Pour $n=7$ : $2^{-7}=\frac{1}{128}=0{,}0078125\le0{,}01$. Le plus petit entier est donc $7$.

> **Conclusion.** Le plus petit entier cherché est $\boxed{7}$.`,
    r`**Étape 1 — Reconnaître la majoration.**
L'inégalité $\lvert u_n-L\rvert\le Ck^n$ pour tout $n$, avec $C>0$ et $0<k<1$, est exactement la définition de la convergence géométrique (ou linéaire) vers $L$.

**Étape 2 — Interpréter.**
Comme $k^n\to0$, l'erreur tend vers $0$ à vitesse exponentielle : le nombre de décimales exactes augmente proportionnellement à $n$. C'est très différent de la convergence lente de $\frac1n$, où chaque décimale supplémentaire coûte un facteur $10$ sur le nombre d'itérations.

**Étape 3 — Conclure.**
La convergence est dite « géométrique ».

> **Conclusion.** La convergence est dite « géométrique ».`,
    r`**Étape 1 — Justifier A et C.**
Pour $u_n=\frac{1}{2^n}$, on a $\lvert u_n-0\rvert=\left(\frac12\right)^n$ : c'est une majoration $Ck^n$ avec $C=1$ et $k=\frac12\in]0\,;\,1[$, donc la convergence est géométrique. A est vraie. De même, pour $u_n=3^{-n}$, $\lvert u_n\rvert=\left(\frac13\right)^n$ : la convergence est géométrique de raison $\frac13$. C est vraie.

**Étape 2 — Réfuter B et D.**
Pour $u_n=\frac1n$, on a $\frac{1/n}{k^n}=\frac{1}{nk^n}\to+\infty$ pour tout $k\in]0\,;\,1[$ : aucune majoration $Ck^n$ n'est possible, la convergence est lente. B est fausse. Pour $u_n=\frac{1}{\sqrt n}$, on a besoin de $n\ge10^{12}$ pour obtenir $u_n\le10^{-6}$ : la convergence est également lente. D est fausse.

**Étape 3 — Conclure.**
Les suites A et C convergent géométriquement.

> **Conclusion.** Les bonnes réponses sont les propositions A : « $u_n=\frac{1}{2^n}$ pour $n\ge0$. » et C : « $u_n=3^{-n}$ pour $n\ge0$. ».`,
    r`**Étape 1 — Calculer l'erreur.**
Pour $n\ge1$, $u_n-1=-\frac1n$, donc $\lvert u_n-1\rvert=\frac1n$.

**Étape 2 — Montrer qu'elle n'est pas géométrique.**
Si l'on avait $\frac1n\le Ck^n$ pour tout $n$, avec $C>0$ et $k\in]0\,;\,1[$, alors en divisant par $k^n$ on aurait $\frac{1}{nk^n}\le C$. Or $\frac{1}{nk^n}\to+\infty$ car $nk^n\to0$ (suite $n\,k^n$ de limite $0$ pour $0<k<1$). C'est impossible. La convergence n'est donc pas géométrique.

**Étape 3 — Identifier la vitesse.**
L'erreur se comporte comme $\frac1n$ : pour passer de $10^{-3}$ à $10^{-6}$, il faut multiplier le rang par $1000$. C'est une convergence lente, comme celle de la suite $\frac1n$. La proposition B est correcte.

> **Conclusion.** La bonne réponse est la proposition B : « Lente, comme celle de la suite $u_n=\frac1n$. ».`,
    r`**Étape 1 — Résoudre l'inéquation.**
On cherche le plus petit entier $n\ge1$ tel que $\frac1n\le10^{-4}$, ce qui équivaut à $n\ge10^4=10\,000$.

**Étape 2 — Identifier le rang.**
Le plus petit entier $n\ge1$ vérifiant $n\ge10\,000$ est $n=10\,000$.

**Étape 3 — Vérifier.**
Pour $n=9999$, $\frac{1}{9999}\approx1{,}0001\cdot10^{-4}>10^{-4}$. Pour $n=10\,000$, $\frac{1}{10\,000}=10^{-4}\le10^{-4}$. Le rang cherché est donc $10\,000$.

> **Conclusion.** Le plus petit entier cherché est $\boxed{10000}$.`,
    r`**Étape 1 — Calculer les erreurs aux deux rangs.**
Pour $n=10^3$, l'erreur vaut $\frac{1}{10^3}=10^{-3}$. Pour $n=10^6$, elle vaut $\frac{1}{10^6}=10^{-6}$.

**Étape 2 — Compter les décimales exactes.**
Une erreur inférieure ou égale à $10^{-3}$ garantit $3$ décimales exactes, tandis qu'une erreur inférieure ou égale à $10^{-6}$ en garantit $6$. On gagne donc $6-3=3$ décimales exactes.

**Étape 3 — Commenter.**
Le rang a été multiplié par $1000$ pour gagner $3$ décimales : chaque décimale supplémentaire coûte un facteur $10$ sur le nombre d'itérations. C'est la marque d'une convergence lente.

> **Conclusion.** On gagne exactement $\boxed{3}$ décimales exactes en passant de $n=10^3$ à $n=10^6$.`,
    r`**Étape 1 — Justifier A.**
Pour $n=0$, $u_0=2\ge\sqrt2$. Si $u_n>0$, l'inégalité arithmético-géométrique donne $u_n+\frac{2}{u_n}\ge2\sqrt{u_n\cdot\frac{2}{u_n}}=2\sqrt2$, donc $u_{n+1}\ge\sqrt2$. Par récurrence, $u_n\ge\sqrt2>0$ pour tout $n$. A est vraie.

**Étape 2 — Justifier B et C.**
On développe :
$$e_{n+1}=u_{n+1}-\sqrt2=\frac12\left(u_n+\frac{2}{u_n}\right)-\sqrt2=\frac{u_n^2-2\sqrt2\,u_n+2}{2u_n}=\frac{(u_n-\sqrt2)^2}{2u_n}=\frac{e_n^2}{2u_n}.$$
B est vraie. Comme $u_n\ge\sqrt2$, on a $2u_n\ge2\sqrt2$, d'où $e_{n+1}\le\frac{e_n^2}{2\sqrt2}$. C est vraie.

**Étape 3 — Réfuter D.**
L'erreur est élevée au carré à chaque étape, et non multipliée par $\frac12$ : la convergence est quadratique, pas géométrique de raison $\frac12$. D est fausse.

> **Conclusion.** Les bonnes réponses sont les propositions A : « Pour tout $n$, $u_n\ge\sqrt2$. », B : « Pour tout $n$, $e_{n+1}=\frac{e_n^2}{2u_n}$. » et C : « Pour tout $n$, $e_{n+1}\le\frac{e_n^2}{2\sqrt2}$. ».`,
    r`**Étape 1 — Appliquer la formule de récurrence.**
Pour $n=0$, $u_0=2$, donc
$$u_1=\frac12\left(u_0+\frac{2}{u_0}\right)=\frac12\left(2+\frac22\right)=\frac12(2+1)=\frac32.$$

**Étape 2 — Écrire le résultat.**
$\frac32=1{,}5$. On vérifie que $u_1\ge\sqrt2\approx1{,}414$, comme attendu.

**Étape 3 — Interpréter.**
L'erreur initiale $e_0=2-\sqrt2\approx0{,}586$ est déjà réduite à $e_1=\frac32-\sqrt2\approx0{,}086$ : la convergence est très rapide.

> **Conclusion.** $u_1=\boxed{1.5}$.`,
    r`**Étape 1 — Calculer les rangs nécessaires.**
Pour $u_n=\frac1n$, avoir $u_n\le10^{-3}$ demande $n\ge10^3$, et avoir $u_n\le10^{-6}$ demande $n\ge10^6$.

**Étape 2 — Calculer le facteur.**
Le nombre d'itérations passe de $10^3$ à $10^6$ : il est multiplié par $\frac{10^6}{10^3}=10^3=1000$ (et non augmenté de $3$ unités). La proposition C est donc correcte.

**Étape 3 — Interpréter.**
Chaque décimale supplémentaire coûte un facteur $10$ sur le nombre d'itérations : ici $3$ décimales supplémentaires coûtent un facteur $10^3$. C'est la définition de la convergence lente.

> **Conclusion.** La bonne réponse est la proposition C : « Multiplier le nombre d'itérations par environ $1000$. ».`,
    r`**Étape 1 — Résoudre l'inéquation.**
On cherche le plus petit entier $n\ge0$ tel que $4^{-n}\le10^{-6}$, ce qui équivaut à $4^n\ge10^6=1\,000\,000$.

**Étape 2 — Comparer les puissances de $4$.**
On a $4^9=262\,144<1\,000\,000$ et $4^{10}=1\,048\,576\ge1\,000\,000$. Donc $n=9$ ne convient pas et $n=10$ convient.

**Étape 3 — Vérifier.**
Pour $n=9$ : $4^{-9}=\frac{1}{262\,144}\approx3{,}81\cdot10^{-6}>10^{-6}$. Pour $n=10$ : $4^{-10}=\frac{1}{1\,048\,576}\approx9{,}54\cdot10^{-7}\le10^{-6}$. Le plus petit entier est donc $10$.

> **Conclusion.** Le plus petit entier cherché est $\boxed{10}$.`,
    r`**Étape 1 — Utiliser l'inégalité donnée.**
Si $e_n\le10^{-2}$, alors $e_{n+1}\le\frac{e_n^2}{2\sqrt2}\le\frac{10^{-4}}{2\sqrt2}<4\cdot10^{-5}$, car $\frac{1}{2\sqrt2}\approx0{,}354<4$.

**Étape 2 — Interpréter les ordres de grandeur.**
L'erreur passe d'environ $10^{-2}$ (deux décimales exactes) à moins de $4\cdot10^{-5}$ (au moins quatre décimales exactes, et bientôt davantage). Le nombre de décimales exactes augmente donc approximativement du double à chaque itération : c'est la convergence quadratique.

**Étape 3 — Conclure.**
Le mot qui complète l'énoncé est « double ».

> **Conclusion.** Le nombre de décimales exactes « double » approximativement à chaque itération.`,
    r`**Étape 1 — Justifier A et B.**
On a $\frac{b_n}{a_n}=\frac{2^{-n}}{1/n}=\frac{n}{2^n}$. Or, pour $n\ge4$, $2^n\ge n^2$ (démonstration par récurrence), donc $0\le\frac{n}{2^n}\le\frac1n\to0$. Ainsi $b_n$ converge plus vite que $a_n$ : A est vraie. De même $\frac{c_n}{b_n}=\frac{4^{-n}}{2^{-n}}=2^{-n}\to0$ : $c_n$ converge plus vite que $b_n$. B est vraie.

**Étape 2 — Justifier C et réfuter D.**
La suite $(a_n)=\left(\frac1n\right)$ a une convergence lente : pour $a_n\le10^{-6}$ il faut $n\ge10^6$. C est vraie. Puisque $\frac{b_n}{a_n}\to0$ et $\frac{c_n}{b_n}\to0$, les trois suites n'ont pas la même vitesse : $c_n$ est la plus rapide, $a_n$ la plus lente. D est fausse.

**Étape 3 — Conclure.**
Les propositions A, B et C sont vraies.

> **Conclusion.** Les bonnes réponses sont les propositions A : « $b_n$ converge plus vite que $a_n$ au sens où $\frac{b_n}{a_n}\to0$. », B : « $c_n$ converge plus vite que $b_n$ car $\frac{c_n}{b_n}\to0$. » et C : « $(a_n)$ a une convergence lente. ».`,
    r`**Étape 1 — Résoudre l'inéquation.**
On cherche le plus petit entier $n\ge0$ tel que $3^{-n}\le10^{-4}$, ce qui équivaut à $3^n\ge10^4=10\,000$.

**Étape 2 — Comparer les puissances de $3$.**
On a $3^8=6561<10\,000$ et $3^9=19\,683\ge10\,000$. Donc $n=8$ ne convient pas et $n=9$ convient.

**Étape 3 — Vérifier.**
Pour $n=8$ : $3^{-8}=\frac{1}{6561}\approx1{,}52\cdot10^{-4}>10^{-4}$. Pour $n=9$ : $3^{-9}=\frac{1}{19\,683}\approx5{,}08\cdot10^{-5}\le10^{-4}$. Le plus petit entier est donc $9$.

> **Conclusion.** Le plus petit entier cherché est $\boxed{9}$.`,
    r`**Étape 1 — Étudier la suite $(u_n)$.**
On a $u_n-1=-4^{-n}$, donc $\lvert u_n-1\rvert=4^{-n}$. La condition $4^{-n}\le10^{-6}$ équivaut à $4^n\ge10^6$. Or $4^9=262\,144<10^6$ et $4^{10}=1\,048\,576\ge10^6$ : il faut donc $n\ge10$. La proposition A donne bien $n=10$ pour $(u_n)$.

**Étape 2 — Étudier la suite $(v_n)$.**
On a $v_n-1=-\frac1n$, donc $\lvert v_n-1\rvert=\frac1n$. La condition $\frac1n\le10^{-6}$ équivaut à $n\ge10^6$. Il faut donc $n=10^6$ pour $(v_n)$, ce qui correspond encore à la proposition A.

**Étape 3 — Conclure.**
La proposition A est la seule correcte : la convergence géométrique de $(u_n)$ demande $10$ itérations, contre $10^6$ pour la convergence lente de $(v_n)$.

> **Conclusion.** La bonne réponse est la proposition A : « $n=10$ pour $(u_n)$ et $n=10^6$ pour $(v_n)$. ».`,
    r`**Étape 1 — Utiliser la majoration pour $e_{n+2}$.**
On sait que $e_{n+1}<4\cdot10^{-5}$ et que $e_{n+2}\le\frac{e_{n+1}^2}{2\sqrt2}$. Donc
$$e_{n+2}<\frac{(4\cdot10^{-5})^2}{2\sqrt2}=\frac{16\cdot10^{-10}}{2\sqrt2}=\frac{8}{\sqrt2}\cdot10^{-10}=4\sqrt2\cdot10^{-10}.$$

**Étape 2 — Encadrer la constante.**
On a $4\sqrt2=\sqrt{32}$. Or $5^2=25<32<36=6^2$, donc $5<4\sqrt2<6$. Ainsi $e_{n+2}<6\cdot10^{-10}$. On ne peut pas garantir $e_{n+2}<5\cdot10^{-10}$ à partir de cette majoration, car $4\sqrt2\approx5{,}657>5$.

**Étape 3 — Conclure.**
Le plus petit entier $k$ tel que l'on puisse affirmer $e_{n+2}<k\cdot10^{-10}$ est donc $k=6$.

> **Conclusion.** Le plus petit entier cherché est $\boxed{6}$.`,
    r`**Étape 1 — Interpréter la convergence quadratique.**
Pour une convergence quadratique, l'erreur vérifie une inégalité du type $e_{n+1}\le C e_n^2$ : l'erreur est élevée au carré à chaque itération. Si $e_n\approx10^{-d}$, alors $e_{n+1}\approx C\cdot10^{-2d}$.

**Étape 2 — En déduire l'évolution des décimales.**
Le nombre de décimales exactes passe donc approximativement de $d$ à $2d$ à chaque itération : il double approximativement à chaque pas. L'erreur n'est ni divisée par $2$ (ce serait une convergence géométrique de raison $\frac12$), ni multipliée par $2$. Elle ne croît pas non plus linéairement avec $n$ (c'est la convergence géométrique qui donne des décimales proportionnelles à $n$).

**Étape 3 — Conclure.**
La proposition D décrit correctement la convergence quadratique.

> **Conclusion.** La bonne réponse est la proposition D : « Le nombre de décimales exactes double approximativement à chaque itération. ».`,
    r`**Étape 1 — Justifier A et B.**
$e_1\le e_0^2=\left(\frac12\right)^2=\frac14$ : A est vraie. Montrons par récurrence que $e_n\le\left(\frac12\right)^{2^n}$. Pour $n=0$, $e_0=\frac12=\left(\frac12\right)^{2^0}$. Si $e_n\le\left(\frac12\right)^{2^n}$, alors
$$e_{n+1}\le e_n^2\le\left(\frac12\right)^{2\cdot2^n}=\left(\frac12\right)^{2^{n+1}}.$$
B est vraie.

**Étape 2 — Justifier C et réfuter D.**
Pour $n\ge5$, on a $2^n\ge2^5=32$, donc $e_n\le\left(\frac12\right)^{32}=\frac{1}{2^{32}}$. Or $2^{32}=4\,294\,967\,296>10^6$, donc $\frac{1}{2^{32}}<10^{-6}$ : C est vraie. L'erreur est élevée au carré à chaque itération : la convergence est quadratique, donc très rapide, et non lente. D est fausse.

**Étape 3 — Conclure.**
Les propositions A, B et C sont vraies.

> **Conclusion.** Les bonnes réponses sont les propositions A : « $e_1\le\frac14$. », B : « Pour tout $n$, $e_n\le\left(\frac12\right)^{2^n}$. » et C : « Pour tout $n\ge5$, $e_n\le10^{-6}$. ».`,
    r`**Étape 1 — Rappeler l'inégalité de Héron.**
Pour la suite de Héron, on a $e_{n+1}=\frac{e_n^2}{2u_n}$ avec $u_n\ge\sqrt2$, donc $e_{n+1}\le\frac{e_n^2}{2\sqrt2}$.

**Étape 2 — Identifier le type de convergence.**
L'erreur est majorée par son carré divisé par $2\sqrt2$ : elle est « élevée au carré » à chaque itération. On parle de convergence quadratique, plus rapide que la convergence géométrique $Ck^n$.

**Étape 3 — Conclure.**
La convergence est dite « quadratique ».

> **Conclusion.** La convergence de la suite de Héron est dite « quadratique ».`,
    r`**Étape 1 — Déterminer le rang nécessaire pour $(u_n)$.**
On a $u_n=\frac1n$, donc $u_n\le10^{-6}$ équivaut à $n\ge10^6$. Il faut $n_u=10^6$ itérations.

**Étape 2 — Déterminer le rang nécessaire pour $(v_n)$.**
On a $v_n=2^{-n}$, donc $v_n\le10^{-6}$ équivaut à $2^n\ge10^6$. Or $2^{19}=524\,288<1\,000\,000$ et $2^{20}=1\,048\,576\ge1\,000\,000$. Il faut donc $n_v=20$ itérations.

**Étape 3 — Calculer le rapport.**
$$\frac{n_u}{n_v}=\frac{10^6}{20}=50\,000.$$
La convergence géométrique de $(v_n)$ demande donc $50\,000$ fois moins d'itérations que la convergence lente de $(u_n)$ pour la même précision.

> **Conclusion.** Il faut $\boxed{50000}$ fois moins d'itérations pour $(v_n)$ que pour $(u_n)$.`,
  ],
  "tle-suites-limites-p10-s6": [
    r`**Étape 1 — Énoncer le théorème de Cesàro.**
Si une suite $(u_n)$ converge vers un réel $L$, alors la suite de ses moyennes $v_n=\frac{u_1+\cdots+u_n}{n}$ converge aussi vers $L$.
**Étape 2 — Interpréter.**
Les moyennes de Cesàro lissent les fluctuations des premiers termes : l'effet des termes fixés au début devient négligeable lorsque $n$ grandit.
**Étape 3 — Choisir la proposition.**
La proposition B est correcte ; A est contraire au théorème, C n'est vrai que si $L=0$ et D est fausse car la limite ne dépend pas de $u_1$.

> **Conclusion.** La bonne réponse est la proposition B : « converge vers $L$. ».`,
    r`**Étape 1 — Déterminer la limite de $(u_n)$.**
On a $u_n=2+\frac1n$ et $\frac1n\to0$, donc $u_n\to2$.
**Étape 2 — Appliquer le théorème de Cesàro.**
La suite convergeant vers $L=2$, ses moyennes $v_n=\frac{u_1+\cdots+u_n}{n}$ convergent aussi vers $L$.
**Étape 3 — Choisir la proposition.**
On obtient $\lim v_n=2$. La proposition C est correcte ; A correspondrait à une suite tendant vers $0$, B à $L=1$ et D à une divergence.

> **Conclusion.** La bonne réponse est la proposition C : « $2$ ».`,
    r`**Étape 1 — Calculer les moyennes.**
Si $u_n=3$ pour tout $n\ge1$, alors $u_1+\cdots+u_n=3n$.
**Étape 2 — Simplifier $v_n$.**
On a donc $v_n=\frac{3n}{n}=3$ pour tout $n\ge1$.
**Étape 3 — Conclure.**
La suite $(v_n)$ est constante égale à $3$, donc sa limite vaut $3$. On retrouve aussi le théorème de Cesàro avec $L=3$ : la suite $(u_n)$ étant constante, elle converge vers $3$ et ses moyennes convergent vers la même limite. Cette situation est le cas le plus simple de moyennes de Cesàro.

> **Conclusion.** La réponse est $\boxed{3}$.`,
    r`**Étape 1 — Rappeler le théorème.**
Le théorème de Cesàro affirme que si $u_n\to L$, alors la suite des moyennes $v_n=\frac{u_1+\cdots+u_n}{n}$ converge vers la même limite $L$.
**Étape 2 — Vérifier les hypothèses.**
L'énoncé suppose bien que la suite $(u_n)$ converge vers un réel $L$, et définit ses moyennes à partir du rang $1$.
**Étape 3 — Conclure.**
Toutes les hypothèses sont réunies, donc $v_n\to L$. L'affirmation est vraie.

> **Conclusion.** La réponse est « vrai ».`,
    r`**Étape 1 — Identifier la limite de $(u_n)$.**
On suppose que $u_n\to-4$, donc la limite réelle est $L=-4$.
**Étape 2 — Appliquer Cesàro.**
Par le théorème de Cesàro, les moyennes $v_n=\frac{u_1+\cdots+u_n}{n}$ convergent vers la même limite $L=-4$.
**Étape 3 — Choisir la proposition.**
La proposition A est correcte ; B donnerait $0$, C est l'opposé de la limite et D correspondrait à une divergence vers $-\infty$.

> **Conclusion.** La bonne réponse est la proposition A : « $-4$ ».`,
    r`**Étape 1 — Déterminer la limite de $(u_n)$.**
On a $u_n=\frac1n$ et $\lim_{n\to+\infty}\frac1n=0$.
**Étape 2 — Appliquer Cesàro.**
La suite $(u_n)$ converge vers $L=0$, donc ses moyennes $v_n=\frac{u_1+\cdots+u_n}{n}$ convergent vers $0$.
**Étape 3 — Choisir la proposition.**
La proposition D est correcte. On peut aussi se convaincre que la moyenne de termes tous positifs et proches de $0$ pour les grands rangs reste proche de $0$.

> **Conclusion.** La bonne réponse est la proposition D : « $0$ ».`,
    r`**Étape 1 — Identifier la limite de $(u_n)$.**
On a $u_n=2+\frac{(-1)^n}{n}$. Comme $\left|\frac{(-1)^n}{n}\right|=\frac1n\to0$, on obtient $u_n\to2$.
**Étape 2 — Appliquer le théorème de Cesàro.**
La suite $(u_n)$ converge vers $L=2$, donc la suite de ses moyennes $v_n=\frac{u_1+\cdots+u_n}{n}$ converge aussi vers $2$.
**Étape 3 — Conclure.**
On obtient $\lim_{n\to+\infty}v_n=2$, ce qui est cohérent avec les oscillations d'amplitude décroissante de $u_n$.

> **Conclusion.** La réponse est $\boxed{2}$.`,
    r`**Étape 1 — Déterminer la limite de $(u_n)$.**
On a $u_n=\left(\frac13\right)^n$, suite géométrique de raison $0<\frac13<1$, donc $u_n\to0$.
**Étape 2 — Appliquer Cesàro.**
La suite $(u_n)$ converge vers $0$, donc ses moyennes $v_n=\frac{u_1+\cdots+u_n}{n}$ convergent vers $0$.
**Étape 3 — Vérifier.**
On peut aussi majorer $0\le v_n\le\frac{u_1}{n}=\frac{1}{3n}$, ce qui tend vers $0$ et confirme le résultat.

> **Conclusion.** La réponse est $\boxed{0}$.`,
    r`**Étape 1 — Analyser l'effet des premiers termes.**
Si $u_n\to+\infty$, les premiers termes sont fixes tandis que les termes d'indice assez grand deviennent tous supérieurs à un réel $A$ arbitrairement grand.
**Étape 2 — Utiliser la démonstration du théorème.**
Pour $A>0$, il existe $N$ tel que $u_k\ge2A$ pour $k\ge N$. La somme des $N-1$ premiers termes est un réel fixe $S$, et pour $n>N$ on a $v_n\ge\frac{S+(n-N+1)2A}{n}$.
**Étape 3 — Conclure.**
Le membre de droite tend vers $2A>A$, donc $v_n\ge A$ pour $n$ assez grand. Ainsi $v_n\to+\infty$. La proposition C est correcte.

> **Conclusion.** La bonne réponse est la proposition C : « tend vers $+\infty$. ».`,
    r`**Étape 1 — Vérifier A, B et C.**
A : c'est le théorème de Cesàro, vrai. B : si $u_n\to+\infty$, les termes finissent par dominer toute constante et la moyenne tend aussi vers $+\infty$, vrai. C : pour $u_n=4$, on a $v_n=\frac{4n}{n}=4$, donc $v_n\to4$, vrai.
**Étape 2 — Réfuter D.**
D : la réciproque est fausse. Par exemple $u_n=(-1)^n$ diverge, mais ses moyennes $v_n$ tendent vers $0$ (elles valent $0$ pour $n$ pair et $-\frac1n$ pour $n$ impair). D est fausse.
**Étape 3 — Conclure.**
Les affirmations vraies sont A, B et C.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Si $u_n\to L$, alors $v_n\to L$. », la proposition B : « Si $u_n\to+\infty$, alors $v_n\to+\infty$. » et la proposition C : « Pour $u_n=4$ constant, $v_n\to4$. ».`,
    r`**Étape 1 — Calculer la somme des premiers termes.**
Pour $u_n=(-1)^n$, on a $u_1=-1$, $u_2=1$, $u_3=-1$, $u_4=1$, etc. Les termes s'annulent deux à deux.
**Étape 2 — Séparer selon la parité de $n$.**
Si $n=2m$, alors $u_1+\cdots+u_n=0$, donc $v_n=\frac{0}{2m}=0$. Si $n=2m+1$, la somme vaut $-1$, donc $v_n=-\frac{1}{2m+1}=-\frac1n$.
**Étape 3 — Choisir la proposition.**
On a donc $v_n=0$ pour $n$ pair et $v_n=-\frac1n$ pour $n$ impair. La proposition B est correcte ; les autres expressions ne donnent pas ces valeurs.

> **Conclusion.** La bonne réponse est la proposition B : « $v_n=0$ si $n$ est pair et $v_n=-\frac1n$ si $n$ est impair. ».`,
    r`**Étape 1 — Déterminer la limite de $(u_n)$.**
On a $u_n=3+(-1)^n$. Cette suite ne converge pas, car elle prend alternativement les valeurs $2$ et $4$.
**Étape 2 — Calculer les moyennes.**
Pour $n=2m$, il y a $m$ termes égaux à $4$ et $m$ termes égaux à $2$, donc la somme vaut $6m$ et $v_{2m}=\frac{6m}{2m}=3$. Pour $n=2m+1$, la somme vaut $6m+2$ et $v_{2m+1}=\frac{6m+2}{2m+1}\to3$.
**Étape 3 — Conclure.**
Les deux sous-suites des rangs pairs et impairs tendent vers $3$, donc $v_n\to3$. On pouvait aussi appliquer Cesàro à la partie constante $3$ et remarque que la moyenne de $(-1)^n$ tend vers $0$.

> **Conclusion.** La réponse est $\boxed{3}$.`,
    r`**Étape 1 — Énoncer le sens du théorème.**
Le théorème de Cesàro dit que la convergence de $(u_n)$ vers $L$ entraîne celle des moyennes $(v_n)$ vers $L$.
**Étape 2 — Chercher un contre-exemple à la réciproque.**
Prenons $u_n=(-1)^n$. Cette suite diverge, mais ses moyennes vérifient $v_n=0$ pour $n$ pair et $v_n=-\frac1n$ pour $n$ impair, donc $v_n\to0$.
**Étape 3 — Conclure.**
Ici $(v_n)$ converge vers $0$ alors que $(u_n)$ ne converge pas. La réciproque est donc fausse.

> **Conclusion.** La réponse est « faux ».`,
    r`**Étape 1 — Étudier $(u_n)$.**
La suite $u_n=(-1)^n$ prend alternativement les valeurs $-1$ et $1$ ; elle ne converge pas.
**Étape 2 — Étudier $(v_n)$.**
Comme les termes s'annulent deux à deux, $v_n=0$ si $n$ est pair et $v_n=-\frac1n$ si $n$ est impair. Dans les deux cas, $v_n\to0$.
**Étape 3 — Choisir la proposition.**
On a donc $(u_n)$ divergente et $(v_n)$ convergente de limite $0$. La proposition C est correcte ; A, B et D contredisent l'un de ces deux constats.

> **Conclusion.** La bonne réponse est la proposition C : « $(u_n)$ diverge et $(v_n)$ converge vers $0$. ».`,
    r`**Étape 1 — Étudier A et B.**
A : pour $u_n=(-1)^n$, les termes s'annulent deux à deux et $v_n$ vaut $0$ ou $-\frac1n$, donc $v_n\to0$ : convergence, vrai. B : pour $u_n=1+(-1)^n$, les termes valent $0$ ou $2$. La moyenne d'un nombre pair de termes vaut $1$, et pour $n$ impair elle tend vers $1$ : $v_n\to1$, vrai.
**Étape 2 — Étudier C.**
C : $u_n=\frac{(-1)^n}{n}\to0$, donc par Cesàro $v_n\to0$ : convergence, vrai.
**Étape 3 — Étudier D et conclure.**
D : $u_n=2^n\to+\infty$, donc ses moyennes tendent aussi vers $+\infty$ et ne convergent pas vers une limite finie. D ne convient pas. Les suites qui conviennent sont A, B et C.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $u_n=(-1)^n$ », la proposition B : « $u_n=1+(-1)^n$ » et la proposition C : « $u_n=\frac{(-1)^n}{n}$ ».`,
    r`**Étape 1 — Regrouper les termes par blocs de trois.**
La suite est périodique de période $3$ : chaque bloc de trois termes consécutifs à partir du rang $1$ vaut $1,2,3$, de somme $6$.
**Étape 2 — Encadrer la somme partielle.**
Pour $n=3q+r$ avec $0\le r<3$, la somme $u_1+\cdots+u_n$ vaut $6q$ augmentée de $r$ termes au plus, chacun compris entre $1$ et $3$. Donc $6q\le u_1+\cdots+u_n\le6q+6$.
**Étape 3 — Passer à la moyenne.**
En divisant par $n=3q+r$, on obtient $\frac{6q}{3q+r}\le v_n\le\frac{6q+6}{3q+r}$. Comme $q\to+\infty$ et $r$ reste borné, les deux bornes tendent vers $\frac63=2$. Par encadrement, $v_n\to2$. La proposition B est correcte.

> **Conclusion.** La bonne réponse est la proposition B : « $2$ ».`,
    r`**Étape 1 — Identifier la périodicité de $(u_n)$.**
On a $u_n=2+3\cos\left(\frac{n\pi}{2}\right)$. Les valeurs de $\cos\left(\frac{n\pi}{2}\right)$ sont $0,-1,0,1$ selon $n\bmod4$. Donc $u_n$ prend périodiquement les valeurs $2,-1,2,5$.
**Étape 2 — Calculer la moyenne d'une période.**
La somme de quatre termes consécutifs d'une période vaut $2+(-1)+2+5=8$, donc la moyenne sur une période est $\frac84=2$.
**Étape 3 — Conclure.**
En regroupant les termes par blocs de quatre, la moyenne des $4q$ premiers termes vaut exactement $2$, et l'ajout d'au plus trois termes d'indice $4q+1$ à $4q+3$ ne change pas la limite. Ainsi $v_n\to2$.

> **Conclusion.** La réponse est $\boxed{2}$.`,
    r`**Étape 1 — Rappeler le théorème de Cesàro.**
Si $(u_n)$ converge vers $L$, alors ses moyennes $(v_n)$ convergent vers $L$.
**Étape 2 — Chercher un contre-exemple borné.**
La suite $u_n=(-1)^n$ est bornée ($|u_n|=1$ pour tout $n$). Ses moyennes valent $v_n=0$ si $n$ est pair et $v_n=-\frac1n$ si $n$ est impair, donc $v_n\to0$.
**Étape 3 — Conclure.**
Ainsi $(v_n)$ converge, mais $(u_n)$ ne converge pas. L'affirmation est donc fausse, même en supposant $(u_n)$ bornée.

> **Conclusion.** La réponse est « faux ».`,
    r`**Étape 1 — Vérifier A et B.**
A : c'est le théorème de Cesàro, vrai. B : si $u_n\to+\infty$, les termes d'indice assez grand dépassent toute constante et la moyenne tend aussi vers $+\infty$, vrai.
**Étape 2 — Vérifier C.**
C : si $u_{2k+1}=a$ et $u_{2k+2}=b$, chaque bloc de deux termes a pour somme $a+b$. Pour $n=2m$, la moyenne vaut $\frac{m(a+b)}{2m}=\frac{a+b}{2}$ ; pour $n=2m+1$, elle vaut $\frac{m(a+b)+a}{2m+1}\to\frac{a+b}{2}$. C est vraie.
**Étape 3 — Réfuter D.**
D : la réciproque est fausse, comme le montre $u_n=(-1)^n$ dont les moyennes tendent vers $0$ alors que $(u_n)$ diverge. D est fausse. Les affirmations vraies sont A, B et C.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Si $u_n\to L$, alors $v_n\to L$. », la proposition B : « Si $u_n\to+\infty$, alors $v_n\to+\infty$. » et la proposition C : « Si $(u_n)$ est périodique de période $2$ avec $u_{2k+1}=a$ et $u_{2k+2}=b$, alors $v_n\to\frac{a+b}{2}$. ».`,
    r`**Étape 1 — Étudier les sommes partielles de $(-1)^n\sqrt n$.**
Posons $S_n=\sum_{k=1}^{n}(-1)^k\sqrt k$ et $n=2m$. Alors $S_{2m}=\sum_{j=1}^{m}(\sqrt{2j}-\sqrt{2j-1})$. Chaque terme est positif et $\sqrt{2j}-\sqrt{2j-1}=\frac{1}{\sqrt{2j}+\sqrt{2j-1}}\le\frac{1}{2\sqrt j}$.
**Étape 2 — Encadrer $S_{2m}$.**
On a donc $0\le S_{2m}\le\frac12\sum_{j=1}^{m}\frac1{\sqrt j}$. Or $\sum_{j=1}^{m}\frac1{\sqrt j}\le1+\int_1^m x^{-1/2}\,dx=2\sqrt m-1\le2\sqrt m$. Ainsi $0\le S_{2m}\le\sqrt m$, puis $0\le v_{2m}\le\frac{\sqrt m}{2m}=\frac{1}{2\sqrt m}\to0$.
**Étape 3 — Étudier les rangs impairs et conclure.**
Pour $n=2m+1$, on a $S_{2m+1}=S_{2m}-\sqrt{2m+1}$, donc $|v_{2m+1}|\le\frac{\sqrt m+\sqrt{2m+1}}{2m+1}\to0$. Les sous-suites des rangs pairs et impairs convergent vers $0$, donc $v_n\to0$.

> **Conclusion.** La réponse est $\boxed{0}$.`,
  ],
  "tle-suites-limites-p10-s7": [
    r`**Étape 1 — Énoncer le théorème de Cesàro.**
Si une suite $(u_n)$ converge vers un réel $L$, alors la suite de ses moyennes $v_n=\frac{u_1+u_2+\cdots+u_n}{n}$ converge aussi vers $L$.
**Étape 2 — Interpréter le résultat.**
Les premiers termes, en nombre fixé, ont un poids qui devient négligeable lorsque $n$ grandit : divisés par $n$, leur somme tend vers $0$, tandis que les termes lointains sont tous proches de $L$.
**Étape 3 — Choisir la proposition.**
La proposition B est correcte ; A est contraire au théorème, C ne vaut que si $L=0$ et D diviserait à tort la limite par $2$.

> **Conclusion.** La bonne réponse est la proposition B : « converge vers $L$. ».`,
    r`**Étape 1 — Calculer les premiers termes.**
Pour $u_n=(-1)^n$ avec $n\ge1$, on obtient $u_1=-1$, $u_2=1$, $u_3=-1$, $u_4=1$, et ainsi de suite.
**Étape 2 — Étudier la convergence.**
La suite prend alternativement les valeurs $-1$ et $1$. Ses sous-suites des rangs pairs et impairs sont constantes, avec des limites différentes ($1$ et $-1$), donc $(u_n)$ ne converge pas.
**Étape 3 — Choisir la proposition.**
Une suite qui ne converge pas est divergente. La proposition C est correcte ; A, B et D attribuent à tort une limite finie à cette suite alternée.

> **Conclusion.** La bonne réponse est la proposition C : « diverge. ».`,
    r`**Étape 1 — Calculer la somme des premiers termes.**
Pour $u_n=(-1)^n$, les termes s'annulent deux à deux : $u_1+u_2=0$, $u_3+u_4=0$, etc.
**Étape 2 — Séparer selon la parité de $n$.**
Si $n=2m$, la somme $u_1+\cdots+u_n$ vaut $0$, donc $v_n=0$. Si $n=2m+1$, la somme vaut $-1$, donc $v_n=\frac{-1}{2m+1}=-\frac1n$.
**Étape 3 — Conclure.**
Dans les deux cas, $v_n$ tend vers $0$ : la sous-suite des rangs pairs est nulle et celle des rangs impairs tend vers $0$. Ainsi $\lim_{n\to+\infty}v_n=0$.

> **Conclusion.** La réponse est $\boxed{0}$.`,
    r`**Étape 1 — Rappeler le théorème de Cesàro.**
Le théorème affirme que si $(u_n)$ converge vers $L$, alors la suite $v_n=\frac{u_1+\cdots+u_n}{n}$ converge vers $L$.
**Étape 2 — Vérifier les hypothèses.**
L'énoncé suppose précisément que $(u_n)$ converge vers un réel $L$ et définit $v_n$ comme la moyenne des $n$ premiers termes.
**Étape 3 — Conclure.**
Toutes les hypothèses du théorème sont réunies, donc $v_n\to L$. L'affirmation est vraie. On peut aussi le voir en séparant les premiers termes, fixés, des termes suivants, tous proches de $L$.

> **Conclusion.** La réponse est « vrai ».`,
    r`**Étape 1 — Identifier les valeurs de $(u_n)$.**
On a $u_n=2+(-1)^n$. Si $n$ est impair, $u_n=2-1=1$ ; si $n$ est pair, $u_n=2+1=3$.
**Étape 2 — Calculer la moyenne par blocs.**
Chaque paire de termes consécutifs a pour somme $1+3=4$. Pour $n=2m$, la somme des $2m$ premiers termes vaut donc $4m$ et $v_{2m}=\frac{4m}{2m}=2$.
**Étape 3 — Traiter les rangs impairs.**
Pour $n=2m+1$, la somme vaut $4m+1$ et $v_{2m+1}=\frac{4m+1}{2m+1}\to2$. Les deux sous-suites convergent vers $2$, donc $v_n\to2$.

> **Conclusion.** La réponse est $\boxed{2}$.`,
    r`**Étape 1 — Calculer la somme pour $n$ impair.**
Pour $u_n=(-1)^n$, les termes s'annulent deux à deux à partir du rang $1$ : $u_1+u_2=0$, $u_3+u_4=0$, etc.
**Étape 2 — Utiliser la parité.**
Si $n=2m+1$ est impair, il reste le terme d'indice $n$, égal à $u_n=(-1)^n=-1$. Donc $u_1+\cdots+u_n=-1$.
**Étape 3 — Diviser par $n$ et choisir.**
On obtient $v_n=\frac{-1}{n}=-\frac1n$. La proposition B est correcte ; A donnerait le signe opposé, C correspond aux rangs pairs et D est la valeur du terme $u_n$.

> **Conclusion.** La bonne réponse est la proposition B : « $-\frac1n$ ».`,
    r`**Étape 1 — Utiliser la définition d'une limite infinie.**
Soit $A>0$. Comme $u_n\to+\infty$, il existe un entier $N$ tel que $u_k\ge2A$ pour tout $k\ge N$.
**Étape 2 — Encadrer la moyenne.**
Posons $S=\sum_{k=1}^{N-1}u_k$, quantité fixe. Pour $n>N$, on a $v_n=\frac{1}{n}\left(S+\sum_{k=N}^{n}u_k\right)\ge\frac{S+(n-N+1)2A}{n}$.
**Étape 3 — Conclure.**
Le membre de droite s'écrit $2A+\frac{S-2A(N-1)}{n}\to2A$. Comme $2A>A$, on a $v_n\ge A$ pour $n$ assez grand. Donc $v_n\to+\infty$. La proposition D est correcte.

> **Conclusion.** La bonne réponse est la proposition D : « tend vers $+\infty$. ».`,
    r`**Étape 1 — Écrire la définition de $v_5$.**
On a $v_5=\frac{u_1+u_2+u_3+u_4+u_5}{5}$ avec $u_n=(-1)^n$.
**Étape 2 — Calculer la somme.**
Les termes valent $u_1=-1$, $u_2=1$, $u_3=-1$, $u_4=1$ et $u_5=-1$. Les quatre premiers s'annulent deux à deux, il reste $u_1+\cdots+u_5=-1$.
**Étape 3 — Diviser par $5$.**
On obtient $v_5=-\frac15=-0{,}2$. Ce résultat est cohérent avec la limite générale $0$ des moyennes de $(-1)^n$.

> **Conclusion.** La réponse est $\boxed{-0.2}$.`,
    r`**Étape 1 — Calculer les premiers termes.**
Pour $u_n=(-1)^n$ et $n\ge1$, on a $u_1=-1$, $u_2=1$, $u_3=-1$, $u_4=1$, etc. La suite alterne deux valeurs distinctes.
**Étape 2 — Utiliser les sous-suites.**
La sous-suite des rangs pairs est constante égale à $1$ et converge vers $1$ ; celle des rangs impairs est constante égale à $-1$ et converge vers $-1$.
**Étape 3 — Conclure.**
Une suite convergente a toutes ses sous-suites qui tendent vers la même limite. Ici les deux limites sont différentes, donc $(u_n)$ ne converge pas : elle est divergente. L'affirmation est vraie.

> **Conclusion.** La réponse est « vrai ».`,
    r`**Étape 1 — Identifier les valeurs de $(u_n)$.**
Pour $u_n=1+(-1)^n$ avec $n\ge1$, on obtient $u_n=0$ si $n$ est impair et $u_n=2$ si $n$ est pair.
**Étape 2 — Calculer les moyennes.**
Pour $n=2m$, il y a $m$ termes nuls et $m$ termes égaux à $2$, donc la somme vaut $2m$ et $v_{2m}=\frac{2m}{2m}=1$.
**Étape 3 — Traiter les rangs impairs.**
Pour $n=2m+1$, la somme vaut $2m$ et $v_{2m+1}=\frac{2m}{2m+1}\to1$. Les deux sous-suites tendent vers $1$, donc $v_n\to1$. La proposition D est correcte ; A, B et C donnent de mauvaises valeurs.

> **Conclusion.** La bonne réponse est la proposition D : « $1$ ».`,
    r`**Étape 1 — Vérifier l'affirmation A.**
A : c'est exactement le théorème de Cesàro : si $u_n\to L$, alors $v_n=\frac{u_1+\cdots+u_n}{n}\to L$. A est vraie.
**Étape 2 — Vérifier C et D.**
C : pour $u_n=(-1)^n$, les termes s'annulent deux à deux, donc $v_n=0$ aux rangs pairs et $v_n=-\frac1n$ aux rangs impairs ; dans les deux cas $v_n\to0$. C est vraie. D : si $u_n\to+\infty$, la moyenne des termes finit par dépasser toute constante, donc $v_n\to+\infty$. D est vraie.
**Étape 3 — Réfuter B.**
B : la réciproque est fausse. Avec $u_n=(-1)^n$, les moyennes convergent vers $0$ alors que $(u_n)$ diverge. B est fausse. Les affirmations vraies sont A, C et D.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Si $u_n\to L$, alors ses moyennes de Cesàro convergent vers $L$. », la proposition C : « La suite $u_n=(-1)^n$ a des moyennes de Cesàro qui convergent vers $0$. » et la proposition D : « Si $u_n\to+\infty$, alors ses moyennes de Cesàro tendent vers $+\infty$. ».`,
    r`**Étape 1 — Reconnaître une suite alternée.**
On a $u_n=2+(-1)^n$. Cette suite prend alternativement les valeurs $1$ (n impair) et $3$ (n pair).
**Étape 2 — Regrouper par paires.**
Chaque paire $(u_{2k-1},u_{2k})$ a pour somme $1+3=4$. Pour $n=2m$, la somme des $2m$ premiers termes vaut $4m$, donc $v_{2m}=\frac{4m}{2m}=2$.
**Étape 3 — Conclure pour tous les rangs.**
Pour $n=2m+1$, la somme vaut $4m+1$ et $v_{2m+1}=\frac{4m+1}{2m+1}\to2$. Ainsi $v_n\to2$ et la proposition C est correcte ; A, B et D ne correspondent pas à la moyenne des valeurs $1$ et $3$.

> **Conclusion.** La bonne réponse est la proposition C : « $2$ ».`,
    r`**Étape 1 — Identifier les valeurs de $(u_n)$.**
On a $u_n=3+(-1)^n$. Pour $n$ impair, $u_n=3-1=2$ ; pour $n$ pair, $u_n=3+1=4$.
**Étape 2 — Calculer la moyenne par paires.**
Chaque paire de termes consécutifs a pour somme $2+4=6$. Pour $n=2m$, la somme des $2m$ premiers termes vaut $6m$ et $v_{2m}=\frac{6m}{2m}=3$.
**Étape 3 — Passer à la limite.**
Pour $n=2m+1$, la somme vaut $6m+2$ et $v_{2m+1}=\frac{6m+2}{2m+1}\to3$. Les deux sous-suites convergent vers $3$, donc $\lim v_n=3$.

> **Conclusion.** La réponse est $\boxed{3}$.`,
    r`**Étape 1 — Rappeler le sens du théorème de Cesàro.**
Le théorème dit que la convergence de $(u_n)$ vers $L$ entraîne celle des moyennes $v_n$ vers $L$. Il ne dit rien de la réciproque.
**Étape 2 — Chercher un contre-exemple.**
Prenons $u_n=(-1)^n$. Cette suite diverge, mais ses moyennes vérifient $v_n=0$ aux rangs pairs et $v_n=-\frac1n$ aux rangs impairs, donc $v_n\to0$.
**Étape 3 — Conclure.**
La suite des moyennes $(v_n)$ converge vers $0$ alors que $(u_n)$ ne converge pas. La réciproque énoncée est donc fausse.

> **Conclusion.** La réponse est « faux ».`,
    r`**Étape 1 — Étudier la suite $(u_n)$.**
La suite $u_n=(-1)^n$ prend alternativement les valeurs $-1$ et $1$ ; elle ne converge pas, elle est divergente.
**Étape 2 — Étudier la suite $(v_n)$.**
Les termes de $(u_n)$ s'annulent deux à deux. Si $n$ est pair, la somme $u_1+\cdots+u_n$ vaut $0$, donc $v_n=0$. Si $n$ est impair, la somme vaut $-1$, donc $v_n=-\frac1n$. Dans les deux cas, $v_n\to0$.
**Étape 3 — Choisir la proposition.**
On a donc $(u_n)$ divergente et $(v_n)$ convergente vers $0$. La proposition A est correcte ; B, C et D contredisent l'un au moins de ces deux constats.

> **Conclusion.** La bonne réponse est la proposition A : « $(u_n)$ diverge et $(v_n)$ converge vers $0$. ».`,
    r`**Étape 1 — Calculer les valeurs de $(u_n)$.**
On a $u_n=2+3\cos\left(\frac{n\pi}{2}\right)$. Or $\cos\left(\frac{n\pi}{2}\right)$ vaut successivement $0,-1,0,1$ lorsque $n$ augmente de $1$ en $1$.
**Étape 2 — Déterminer une période.**
Pour $n=1$, $u_1=2$ ; pour $n=2$, $u_2=-1$ ; pour $n=3$, $u_3=2$ ; pour $n=4$, $u_4=5$. La suite est donc périodique de période $4$, et la somme d'une période vaut $2+(-1)+2+5=8$, soit une moyenne de $\frac84=2$.
**Étape 3 — Conclure sur les moyennes.**
Pour $n=4q$, la somme des $n$ premiers termes vaut $8q$ et $v_{4q}=\frac{8q}{4q}=2$. Pour $n=4q+r$ avec $1\le r\le3$, on ajoute au plus trois termes bornés : $v_n$ reste entre $\frac{8q}{4q+3}$ et $\frac{8q+6}{4q+1}$, soit $v_n\to2$. La proposition B est correcte.

> **Conclusion.** La bonne réponse est la proposition B : « $2$ ».`,
    r`**Étape 1 — Regrouper les termes par blocs de quatre.**
La suite est périodique de période $4$ : chaque bloc de quatre termes consécutifs vaut $1,4,2,5$, de somme $1+4+2+5=12$.
**Étape 2 — Encadrer la somme partielle.**
Pour $n=4q+r$ avec $0\le r<4$, la somme $u_1+\cdots+u_n$ vaut $12q$ augmentée de $r$ termes au plus, chacun compris entre $1$ et $5$. Donc $12q\le u_1+\cdots+u_n\le12q+15$.
**Étape 3 — Diviser par $n$ et passer à la limite.**
On obtient $\frac{12q}{4q+r}\le v_n\le\frac{12q+15}{4q+r}$. Comme $q\to+\infty$ et que $r$ reste borné, les deux bornes tendent vers $\frac{12}{4}=3$. Par encadrement, $v_n\to3$.

> **Conclusion.** La réponse est $\boxed{3}$.`,
    r`**Étape 1 — Vérifier A et B.**
A : c'est la situation de $u_n=(-1)^n$, qui diverge mais dont les moyennes $v_n$ convergent vers $0$. A est vraie. B : c'est le théorème de Cesàro, $u_n\to L$ entraîne $v_n\to L$. B est vraie.
**Étape 2 — Réfuter C.**
C : une suite bornée n'a pas forcément des moyennes convergentes. Par exemple, posons $u_n=1$ sur les blocs $4^k\le n<2\cdot4^k$ et $u_n=0$ ailleurs. La suite est bornée, mais la moyenne oscille entre environ $\frac13$ et $\frac23$ et ne converge pas. C est fausse.
**Étape 3 — Vérifier D et conclure.**
D : $u_n=(-1)^n$ diverge tandis que ses moyennes tendent vers $0$ ; c'est bien un contre-exemple à la réciproque. D est vraie. Les affirmations vraies sont A, B et D.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Si $(u_n)$ est divergente, ses moyennes de Cesàro peuvent converger vers une limite finie. », la proposition B : « Si $(u_n)$ converge vers $L$, ses moyennes de Cesàro convergent vers $L$. » et la proposition D : « La suite $u_n=(-1)^n$ est un contre-exemple à la réciproque du théorème de Cesàro. ».`,
    r`**Étape 1 — Étudier A et B.**
A : $u_n=(-1)^n$ diverge (elle alterne $-1$ et $1$), mais ses moyennes valent $0$ aux rangs pairs et $-\frac1n$ aux rangs impairs, donc $v_n\to0$. A convient.
B : $u_n=1+(-1)^n$ prend les valeurs $0$ et $2$ ; elle diverge, mais la moyenne d'un nombre pair de termes vaut $1$ et $v_n\to1$. B convient.
**Étape 2 — Étudier C.**
C : $u_n=\frac{(-1)^n}{n}$ tend vers $0$, donc elle converge. De plus, par Cesàro, ses moyennes tendent aussi vers $0$. C ne convient pas, car la suite n'est pas divergente.
**Étape 3 — Étudier D et conclure.**
D : $u_n=2+3\cos\left(\frac{n\pi}{2}\right)$ prend périodiquement les valeurs $2,-1,2,5$ ; elle diverge, mais la moyenne d'une période vaut $2$, donc ses moyennes tendent vers $2$. D convient. Les suites qui conviennent sont A, B et D.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $u_n=(-1)^n$ », la proposition B : « $u_n=1+(-1)^n$ » et la proposition D : « $u_n=2+3\cos\left(\frac{n\pi}{2}\right)$ ».`,
    r`**Étape 1 — Séparer la partie constante.**
On a $u_n=5+w_n$ avec $w_n=(-1)^n\frac{n}{n+1}=(-1)^n\left(1-\frac{1}{n+1}\right)$. Alors $v_n=5+\frac{w_1+\cdots+w_n}{n}$.
**Étape 2 — Regrouper les termes de $w_n$ par paires.**
Pour $j\ge1$, on a $w_{2j-1}+w_{2j}=-\left(1-\frac{1}{2j}\right)+\left(1-\frac{1}{2j+1}\right)=\frac{1}{2j}-\frac{1}{2j+1}=\frac{1}{2j(2j+1)}$.
**Étape 3 — Montrer que la moyenne de $w_n$ tend vers $0$.**
La somme des $m$ premières paires est majorée par $\sum_{j=1}^{m}\frac{1}{4j^2}$, qui est bornée (par exemple par $\frac{\pi^2}{24}$ ou simplement par une constante fixe). Ainsi $w_1+\cdots+w_n$ est bornée, donc $\frac{w_1+\cdots+w_n}{n}\to0$ et $v_n\to5$.

> **Conclusion.** La réponse est $\boxed{5}$.`,
  ],
  "tle-suites-limites-p10-s8": [
    r`**Étape 1 — Utiliser la limite de référence.**
On sait que $\lim_{n\to+\infty}\frac{1}{n}=0$. Or $\frac{1}{n^2}=\left(\frac{1}{n}\right)^2$.
**Étape 2 — Appliquer les opérations sur les limites.**
Le produit de deux suites qui tendent vers $0$ tend vers $0$, donc $\left(\frac{1}{n}\right)^2\to0$.
**Étape 3 — Choisir la proposition.**
On obtient $\lim_{n\to+\infty}\frac{1}{n^2}=0$. La proposition C est correcte ; A, B et D ne correspondent pas à cette limite.

> **Conclusion.** La bonne réponse est la proposition C : « $0$ ».`,
    r`**Étape 1 — Écrire $n^3$ comme un produit.**
Pour $n\ge1$, on a $n^3=n\times n\times n$.
**Étape 2 — Utiliser les opérations sur les limites.**
On sait que $\lim_{n\to+\infty}n=+\infty$. Le produit de suites tendant vers $+\infty$ tend vers $+\infty$, donc $n^3\to+\infty$.
**Étape 3 — Choisir la proposition.**
La limite est $+\infty$. La proposition B est correcte ; A serait la limite de $\frac{1}{n^3}$, C vaut pour $n^0$ et D est seulement la valeur de l'exposant.

> **Conclusion.** La bonne réponse est la proposition B : « $+\infty$ ».`,
    r`**Étape 1 — Identifier les termes de la somme.**
On a $5+\frac{2}{n}=5+2\times\frac{1}{n}$ pour tout $n\ge1$.
**Étape 2 — Calculer la limite de chaque terme.**
Comme $\frac{1}{n}\to0$, on obtient $\frac{2}{n}\to0$. La suite constante égale à $5$ tend vers $5$.
**Étape 3 — Utiliser la limite d'une somme.**
La somme de deux suites convergentes converge vers la somme de leurs limites, donc $5+\frac{2}{n}\to5+0=5$.

> **Conclusion.** La réponse est $\boxed{5}$.`,
    r`**Étape 1 — Écrire la puissance sous forme de produit.**
Pour $n\ge1$ et $k\ge1$, on a $\frac{1}{n^k}=\left(\frac{1}{n}\right)^k$, c'est-à-dire le produit de $k$ facteurs tous égaux à $\frac{1}{n}$.
**Étape 2 — Appliquer les opérations sur les limites.**
Chaque facteur $\frac{1}{n}$ tend vers $0$. Le produit d'un nombre fixé $k$ de suites qui tendent vers $0$ tend vers $0$.
**Étape 3 — Conclure.**
On obtient donc $\lim_{n\to+\infty}\frac{1}{n^k}=0$ pour tout entier $k\ge1$. L'affirmation est vraie.

> **Conclusion.** La réponse est « vrai ».`,
    r`**Étape 1 — Rappeler la croissance de la racine carrée.**
Pour $n\ge1$, $\sqrt n$ existe et est positif. La fonction racine carrée est croissante sur $[0\,;\,+\infty[$.
**Étape 2 — Montrer que $\sqrt n$ dépasse tout réel.**
Soit $A>0$. Pour tout entier $n\ge A^2$, on a $\sqrt n\ge\sqrt{A^2}=A$. Ainsi $\sqrt n$ devient arbitrairement grand.
**Étape 3 — Choisir la proposition.**
Cela signifie que $\lim_{n\to+\infty}\sqrt n=+\infty$. La proposition D est correcte ; A et B sont fausses et C contredit cette divergence.

> **Conclusion.** La bonne réponse est la proposition D : « $+\infty$ ».`,
    r`**Étape 1 — Simplifier la fraction.**
Pour $n\ge1$, on peut séparer les deux termes du numérateur : $\frac{2n+1}{n}=\frac{2n}{n}+\frac{1}{n}=2+\frac{1}{n}$.
**Étape 2 — Calculer la limite.**
On sait que $\frac{1}{n}\to0$, et la suite constante égale à $2$ tend vers $2$.
**Étape 3 — Conclure et choisir.**
Par limite d'une somme, $\frac{2n+1}{n}\to2+0=2$. La proposition A est correcte ; B correspondrait à une simplification abusive, C à $\frac{n+1}{n}$ et D à une divergence.

> **Conclusion.** La bonne réponse est la proposition A : « $2$ ».`,
    r`**Étape 1 — Analyser chaque terme.**
On a $4-\frac{3}{n}+\frac{1}{n^2}$. Les limites de référence donnent $\frac{3}{n}\to0$ et $\frac{1}{n^2}\to0$.
**Étape 2 — Appliquer les opérations sur les limites.**
La suite constante égale à $4$ tend vers $4$. Par somme et différence de limites, l'expression tend vers $4-0+0$.
**Étape 3 — Conclure.**
On obtient $\lim_{n\to+\infty}\left(4-\frac{3}{n}+\frac{1}{n^2}\right)=4$. Les termes en $\frac{1}{n}$ et $\frac{1}{n^2}$ disparaissent à la limite.

> **Conclusion.** La réponse est $\boxed{4}$.`,
    r`**Étape 1 — Séparer les deux termes du quotient.**
Pour $n\ge1$, $\frac{\sqrt n+1}{\sqrt n}=\frac{\sqrt n}{\sqrt n}+\frac{1}{\sqrt n}=1+\frac{1}{\sqrt n}$.
**Étape 2 — Utiliser la limite de référence.**
On sait que $\frac{1}{\sqrt n}\to0$. La suite constante égale à $1$ tend vers $1$.
**Étape 3 — Conclure et choisir.**
Par somme, $\frac{\sqrt n+1}{\sqrt n}\to1+0=1$. La proposition B est correcte ; A oublierait le terme constant, C est le double et D correspondrait à une divergence.

> **Conclusion.** La bonne réponse est la proposition B : « $1$ ».`,
    r`**Étape 1 — Revenir à la définition de la limite.**
Soit $\varepsilon>0$. On cherche un rang $N$ tel que, pour tout $n\ge N$, on ait $\left\lvert\frac{1}{\sqrt n}-0\right\rvert<\varepsilon$.
**Étape 2 — Résoudre l'inégalité.**
Comme $\sqrt n>0$, l'inégalité équivaut à $\frac{1}{\sqrt n}<\varepsilon$, soit $n>\frac{1}{\varepsilon^2}$.
**Étape 3 — Conclure.**
En choisissant un entier $N>\frac{1}{\varepsilon^2}$, l'inégalité est vraie pour tout $n\ge N$. Donc $\frac{1}{\sqrt n}\to0$, ce qui confirme la limite de référence énoncée. L'affirmation est vraie.

> **Conclusion.** La réponse est « vrai ».`,
    r`**Étape 1 — Mettre $n^2$ en facteur.**
Pour $n\ge1$, on écrit $\frac{2n^2+n}{n^2+1}=\frac{n^2\left(2+\frac{1}{n}\right)}{n^2\left(1+\frac{1}{n^2}\right)}=\frac{2+\frac{1}{n}}{1+\frac{1}{n^2}}$.
**Étape 2 — Calculer les limites du numérateur et du dénominateur.**
On a $\frac{1}{n}\to0$ et $\frac{1}{n^2}\to0$, donc le numérateur tend vers $2$ et le dénominateur tend vers $1$.
**Étape 3 — Conclure.**
Le quotient tend vers $\frac{2}{1}=2$. On vérifie que $\lim_{n\to+\infty}\frac{2n^2+n}{n^2+1}=2$.

> **Conclusion.** La réponse est $\boxed{2}$.`,
    r`**Étape 1 — Identifier le degré dominant.**
Au numérateur comme au dénominateur, le terme de plus haut degré est de degré $3$. On met $n^3$ en facteur dans les deux expressions.
**Étape 2 — Simplifier.**
On obtient $\frac{n^3-2n^2+5}{2n^3+n}=\frac{n^3\left(1-\frac{2}{n}+\frac{5}{n^3}\right)}{n^3\left(2+\frac{1}{n^2}\right)}=\frac{1-\frac{2}{n}+\frac{5}{n^3}}{2+\frac{1}{n^2}}$.
**Étape 3 — Passer à la limite et choisir.**
Les termes en $\frac{1}{n}$, $\frac{1}{n^2}$ et $\frac{1}{n^3}$ tendent vers $0$. Le quotient tend vers $\frac{1}{2}$. La proposition B est correcte ; A, C et D sont fausses.

> **Conclusion.** La bonne réponse est la proposition B : « $\frac{1}{2}$ ».`,
    r`**Étape 1 — Mettre $n^2$ en facteur.**
On écrit $\frac{n^2+3n-1}{2n^2-n+4}=\frac{n^2\left(1+\frac{3}{n}-\frac{1}{n^2}\right)}{n^2\left(2-\frac{1}{n}+\frac{4}{n^2}\right)}=\frac{1+\frac{3}{n}-\frac{1}{n^2}}{2-\frac{1}{n}+\frac{4}{n^2}}$.
**Étape 2 — Calculer les limites.**
Comme $\frac{1}{n}\to0$ et $\frac{1}{n^2}\to0$, le numérateur tend vers $1$ et le dénominateur tend vers $2$.
**Étape 3 — Conclure.**
Le quotient tend vers $\frac{1}{2}$, c'est-à-dire $0{,}5$. On vérifie que ce résultat est le rapport des coefficients dominants.

> **Conclusion.** La réponse est $\boxed{0.5}$.`,
    r`**Étape 1 — Vérifier A et B.**
A : $\frac{n+1}{n}=1+\frac{1}{n}\to1$, vrai. B : $\frac{\sqrt n}{n}=\frac{1}{\sqrt n}\to0$, vrai.
**Étape 2 — Vérifier C.**
C : $\frac{n+1}{\sqrt n}=\frac{n}{\sqrt n}+\frac{1}{\sqrt n}=\sqrt n+\frac{1}{\sqrt n}$. Or $\sqrt n\to+\infty$ et $\frac{1}{\sqrt n}\to0$, donc la somme tend vers $+\infty$. C est vraie.
**Étape 3 — Réfuter D.**
D : $\frac{1}{n}-\frac{1}{n^2}=\frac{1}{n}\left(1-\frac{1}{n}\right)$. Comme $\frac{1}{n}\to0$ et que $1-\frac{1}{n}\to1$, le produit tend vers $0$ et non vers $1$. D est fausse. Les affirmations vraies sont A, B et C.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $\lim_{n\to+\infty}\frac{n+1}{n}=1$ », la proposition B : « $\lim_{n\to+\infty}\frac{\sqrt n}{n}=0$ » et la proposition C : « $\lim_{n\to+\infty}\frac{n+1}{\sqrt n}=+\infty$ ».`,
    r`**Étape 1 — Simplifier l'expression.**
Mettons au même dénominateur : $\frac{n^2+1}{n+1}-n=\frac{n^2+1-n(n+1)}{n+1}=\frac{n^2+1-n^2-n}{n+1}=\frac{1-n}{n+1}$.
**Étape 2 — Mettre $n$ en facteur.**
On obtient $\frac{1-n}{n+1}=\frac{n\left(\frac{1}{n}-1\right)}{n\left(1+\frac{1}{n}\right)}=\frac{\frac{1}{n}-1}{1+\frac{1}{n}}$.
**Étape 3 — Calculer la limite et conclure.**
Comme $\frac{1}{n}\to0$, le quotient tend vers $\frac{-1}{1}=-1$. La limite vaut donc $-1$ et non $0$ : l'affirmation est fausse.

> **Conclusion.** La réponse est « faux ».`,
    r`**Étape 1 — Développer le numérateur.**
On a $(n+2)^2=n^2+4n+4$, donc $(n+2)^2-n^2=4n+4$.
**Étape 2 — Diviser par $n$.**
Pour $n\ge1$, on obtient $\frac{(n+2)^2-n^2}{n}=\frac{4n+4}{n}=4+\frac{4}{n}$.
**Étape 3 — Passer à la limite et choisir.**
Comme $\frac{4}{n}\to0$, l'expression tend vers $4$. La proposition C est correcte ; A, B et D ne correspondent pas à cette limite.

> **Conclusion.** La bonne réponse est la proposition C : « $4$ ».`,
    r`**Étape 1 — Multiplier par l'expression conjuguée.**
On écrit $\sqrt{n^2+n}-n=\frac{\left(\sqrt{n^2+n}-n\right)\left(\sqrt{n^2+n}+n\right)}{\sqrt{n^2+n}+n}$.
**Étape 2 — Simplifier le numérateur.**
Le produit au numérateur vaut $\left(n^2+n\right)-n^2=n$. Donc l'expression vaut $\frac{n}{\sqrt{n^2+n}+n}$.
**Étape 3 — Diviser par $n$ et conclure.**
Comme $\sqrt{n^2+n}=n\sqrt{1+\frac{1}{n}}$ pour $n>0$, on obtient $\frac{1}{\sqrt{1+\frac{1}{n}}+1}$. Or $\frac{1}{n}\to0$, donc la limite est $\frac{1}{\sqrt1+1}=\frac{1}{2}$. La proposition B est correcte.

> **Conclusion.** La bonne réponse est la proposition B : « $\frac{1}{2}$ ».`,
    r`**Étape 1 — Utiliser l'expression conjuguée.**
Pour $n\ge1$, on a $\sqrt{n^2+3n}-n=\frac{\left(\sqrt{n^2+3n}-n\right)\left(\sqrt{n^2+3n}+n\right)}{\sqrt{n^2+3n}+n}$.
**Étape 2 — Simplifier.**
Le numérateur devient $\left(n^2+3n\right)-n^2=3n$, donc l'expression vaut $\frac{3n}{\sqrt{n^2+3n}+n}$.
**Étape 3 — Diviser par $n$ et conclure.**
On écrit $\sqrt{n^2+3n}=n\sqrt{1+\frac{3}{n}}$, d'où l'expression égale à $\frac{3}{\sqrt{1+\frac{3}{n}}+1}$. Comme $\frac{3}{n}\to0$, la limite vaut $\frac{3}{1+1}=\frac{3}{2}=1{,}5$.

> **Conclusion.** La réponse est $\boxed{1.5}$.`,
    r`**Étape 1 — Vérifier A.**
A : $\sqrt{n+1}-\sqrt n=\frac{1}{\sqrt{n+1}+\sqrt n}$. Le dénominateur tend vers $+\infty$, donc le quotient tend vers $0$. A est vraie.
**Étape 2 — Vérifier B et C.**
B : en divisant numérateur et dénominateur par $n^3$, on obtient $\frac{1+\frac{1}{n^3}}{1+\frac{1}{n^2}}\to1$. B est vraie. C : $\sqrt{n^2+1}-n=\frac{1}{\sqrt{n^2+1}+n}\to0$. C est vraie.
**Étape 3 — Réfuter D et conclure.**
D : $\sqrt{n^2+2n}-n=\frac{2n}{\sqrt{n^2+2n}+n}=\frac{2}{\sqrt{1+\frac{2}{n}}+1}\to\frac{2}{2}=1$ et non $0$. D est fausse. Les affirmations vraies sont A, B et C.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $\lim_{n\to+\infty}\left(\sqrt{n+1}-\sqrt n\right)=0$ », la proposition B : « $\lim_{n\to+\infty}\frac{n^3+1}{n^3+n}=1$ » et la proposition C : « $\lim_{n\to+\infty}\left(\sqrt{n^2+1}-n\right)=0$ ».`,
    r`**Étape 1 — Multiplier par l'expression conjuguée.**
On a $\sqrt{n^2+4n+1}-n=\frac{\left(\sqrt{n^2+4n+1}-n\right)\left(\sqrt{n^2+4n+1}+n\right)}{\sqrt{n^2+4n+1}+n}$.
**Étape 2 — Simplifier le numérateur.**
Le numérateur vaut $\left(n^2+4n+1\right)-n^2=4n+1$, donc l'expression est $\frac{4n+1}{\sqrt{n^2+4n+1}+n}$.
**Étape 3 — Diviser par $n$ et passer à la limite.**
On écrit $\sqrt{n^2+4n+1}=n\sqrt{1+\frac{4}{n}+\frac{1}{n^2}}$. L'expression vaut alors $\frac{4+\frac{1}{n}}{\sqrt{1+\frac{4}{n}+\frac{1}{n^2}}+1}$, qui tend vers $\frac{4}{1+1}=2$.

> **Conclusion.** La réponse est $\boxed{2}$.`,
    r`**Étape 1 — Vérifier A.**
A : $n-\sqrt{n^2-n}=\frac{n^2-\left(n^2-n\right)}{n+\sqrt{n^2-n}}=\frac{n}{n+\sqrt{n^2-n}}$. En divisant par $n$, cela vaut $\frac{1}{1+\sqrt{1-\frac{1}{n}}}\to\frac{1}{2}$. A est vraie.
**Étape 2 — Vérifier B et C.**
B : $\sqrt{n^2+n}-\sqrt{n^2-n}=\frac{(n^2+n)-(n^2-n)}{\sqrt{n^2+n}+\sqrt{n^2-n}}=\frac{2n}{n\left(\sqrt{1+\frac{1}{n}}+\sqrt{1-\frac{1}{n}}\right)}\to\frac{2}{2}=1$. B est vraie. C : $\sqrt{n+1}-\sqrt n=\frac{1}{\sqrt{n+1}+\sqrt n}>0$ tend vers $0$, donc son inverse $\sqrt{n+1}+\sqrt n$ tend vers $+\infty$. C est vraie.
**Étape 3 — Réfuter D et conclure.**
D : $\sqrt{n^2+1}-\sqrt{n^2-1}=\frac{2}{\sqrt{n^2+1}+\sqrt{n^2-1}}$. Le dénominateur est équivalent à $2n$, donc le quotient tend vers $0$ et non vers $1$. D est fausse. Les affirmations vraies sont A, B et C.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $\lim_{n\to+\infty}\left(n-\sqrt{n^2-n}\right)=\frac{1}{2}$ », la proposition B : « $\lim_{n\to+\infty}\left(\sqrt{n^2+n}-\sqrt{n^2-n}\right)=1$ » et la proposition C : « $\lim_{n\to+\infty}\frac{1}{\sqrt{n+1}-\sqrt n}=+\infty$ ».`,
  ],
  "tle-suites-limites-p10-s9": [
    r`**Étape 1 — Identifier les paramètres du théorème.**
On reconnaît le quotient $\frac{q^n}{n^k}$ avec $q=2>1$ et $k=1$.
**Étape 2 — Appliquer la croissante comparée.**
Le théorème de croissances comparées affirme que pour $q>1$ et $k\ge1$, $\lim_{n\to+\infty}\frac{q^n}{n^k}=+\infty$.
**Étape 3 — Choisir la proposition.**
On obtient $\lim_{n\to+\infty}\frac{2^n}{n}=+\infty$. La proposition C est correcte ; A correspondrait à l'inverse, B et D sont des valeurs finies exclues par le théorème.

> **Conclusion.** La bonne réponse est la proposition C : « $+\infty$ ».`,
    r`**Étape 1 — Identifier les paramètres.**
L'expression $\frac{n}{2^n}$ est l'inverse de $\frac{2^n}{n}$, avec $q=2>1$ et $k=1$.
**Étape 2 — Appliquer le théorème.**
Comme $\frac{2^n}{n}\to+\infty$, son inverse tend vers $0$ : en effet, diviser $1$ par un nombre arbitrairement grand donne un nombre arbitrairement proche de $0$.
**Étape 3 — Choisir la proposition.**
On obtient $\lim_{n\to+\infty}\frac{n}{2^n}=0$. La proposition A est correcte ; B, C et D sont des limites finies non nulles ou infinies, impossibles ici.

> **Conclusion.** La bonne réponse est la proposition A : « $0$ ».`,
    r`**Étape 1 — Reconnaître la forme $n^kq^n$.**
On a $n\left(\frac{1}{2}\right)^n$ avec $q=\frac{1}{2}$ et $k=1$. On vérifie que $\lvert q\rvert=\frac{1}{2}<1$.
**Étape 2 — Appliquer le théorème.**
Pour $\lvert q\rvert<1$ et tout entier $k\ge1$, on sait que $\lim_{n\to+\infty}n^kq^n=0$.
**Étape 3 — Conclure.**
Ici $k=1$, donc $n\left(\frac{1}{2}\right)^n\to0$. La suite tend vers $0$ bien que le facteur $n$ croisse, car la puissance de $\frac{1}{2}$ décroît plus vite.

> **Conclusion.** La réponse est $\boxed{0}$.`,
    r`**Étape 1 — Relire l'énoncé du théorème.**
Le théorème de croissances comparées énonce que si $q>1$ et $k\in\mathbb{N}^*$, alors $\frac{q^n}{n^k}\to+\infty$.
**Étape 2 — Vérifier les hypothèses.**
L'énoncé suppose $q>1$ et considère le quotient $\frac{q^n}{n}$, qui correspond à $k=1$, entier strictement positif.
**Étape 3 — Conclure.**
Les hypothèses sont réunies : la suite géométrique $(q^n)$ l'emporte sur la puissance $n$. L'affirmation est donc vraie.

> **Conclusion.** La réponse est « vrai ».`,
    r`**Étape 1 — Identifier la forme.**
On a $n^2\left(\frac{3}{4}\right)^n=n^kq^n$ avec $k=2$ et $q=\frac{3}{4}$.
**Étape 2 — Vérifier la condition sur $q$.**
On a $\lvert q\rvert=\frac{3}{4}<1$. Le second point du théorème de croissances comparées s'applique.
**Étape 3 — Choisir la proposition.**
Pour $\lvert q\rvert<1$, $n^kq^n\to0$ ; donc $n^2\left(\frac{3}{4}\right)^n\to0$. La proposition B est correcte ; A est l'opposé, C et D sont des valeurs finies non nulles.

> **Conclusion.** La bonne réponse est la proposition B : « $0$ ».`,
    r`**Étape 1 — Identifier les paramètres.**
Le quotient $\frac{2^n}{n^2}$ est de la forme $\frac{q^n}{n^k}$ avec $q=2>1$ et $k=2$.
**Étape 2 — Appliquer le théorème de croissances comparées.**
Pour $q>1$ et $k\in\mathbb{N}^*$, $\frac{q^n}{n^k}\to+\infty$. Ici les conditions sont satisfaites.
**Étape 3 — Choisir la proposition.**
On obtient $\lim_{n\to+\infty}\frac{2^n}{n^2}=+\infty$. La proposition B est correcte ; A correspond à l'inverse, C et D sont des limites finies.

> **Conclusion.** La bonne réponse est la proposition B : « $+\infty$ ».`,
    r`**Étape 1 — Reconnaître la forme.**
On a $\frac{n^2}{3^n}=\frac{1}{\frac{3^n}{n^2}}$ : c'est l'inverse du quotient $\frac{q^n}{n^k}$ avec $q=3>1$ et $k=2$.
**Étape 2 — Appliquer le théorème.**
Comme $\frac{3^n}{n^2}\to+\infty$, son inverse tend vers $0$.
**Étape 3 — Conclure.**
On obtient $\lim_{n\to+\infty}\frac{n^2}{3^n}=0$. La suite géométrique $(3^n)$ croît tellement vite que le quotient par $n^2$ devient arbitrairement petit.

> **Conclusion.** La réponse est $\boxed{0}$.`,
    r`**Étape 1 — Identifier la forme.**
On a $n^3\left(\frac{9}{10}\right)^n$ avec $k=3$ et $q=\frac{9}{10}$.
**Étape 2 — Vérifier l'hypothèse.**
On a $\lvert q\rvert=\frac{9}{10}<1$, donc le théorème pour $\lvert q\rvert<1$ s'applique.
**Étape 3 — Choisir la proposition.**
On obtient $n^3\left(\frac{9}{10}\right)^n\to0$. La proposition A est correcte ; B serait une divergence, C est la raison et D est une valeur non nulle.

> **Conclusion.** La bonne réponse est la proposition A : « $0$ ».`,
    r`**Étape 1 — Énoncer le cas correspondant du théorème.**
Pour tout réel $q$ tel que $\lvert q\rvert<1$ et tout entier $k\ge1$, on a $\lim_{n\to+\infty}n^kq^n=0$.
**Étape 2 — Vérifier l'hypothèse.**
L'énoncé suppose $\lvert q\rvert<1$ et considère $nq^n$, qui correspond à $k=1$.
**Étape 3 — Conclure.**
La conclusion du théorème s'applique directement : $nq^n\to0$. L'affirmation est donc vraie. On peut aussi l'obtenir en écrivant $nq^n=\frac{n}{r^n}$ avec $r=\frac{1}{\lvert q\rvert}>1$ et $q^n$ de signe éventuel.

> **Conclusion.** La réponse est « vrai ».`,
    r`**Étape 1 — Mettre $2^n$ en facteur.**
On a $\frac{2^n}{2^n+n^2}=\frac{2^n}{2^n\left(1+\frac{n^2}{2^n}\right)}=\frac{1}{1+\frac{n^2}{2^n}}$ pour $n\ge1$.
**Étape 2 — Calculer la limite du quotient.**
D'après les croissances comparées avec $q=2>1$ et $k=2$, on a $\frac{n^2}{2^n}\to0$.
**Étape 3 — Conclure.**
Le dénominateur tend vers $1+0=1$, donc le quotient tend vers $\frac{1}{1}=1$. On vérifie que $0\le\frac{2^n}{2^n+n^2}\le1$.

> **Conclusion.** La réponse est $\boxed{1}$.`,
    r`**Étape 1 — Identifier les paramètres.**
On a $\frac{2^n}{n^3}=\frac{q^n}{n^k}$ avec $q=2>1$ et $k=3$.
**Étape 2 — Appliquer le théorème.**
Pour $q>1$ et tout entier $k\ge1$, le quotient $\frac{q^n}{n^k}$ tend vers $+\infty$.
**Étape 3 — Choisir la proposition.**
On obtient $\lim_{n\to+\infty}\frac{2^n}{n^3}=+\infty$. La proposition C est correcte ; A est la limite de l'inverse, B est $q^3$ et D est une valeur finie non nulle.

> **Conclusion.** La bonne réponse est la proposition C : « $+\infty$ ».`,
    r`**Étape 1 — Mettre $3^n$ en facteur.**
On écrit $\frac{2\times3^n+n^2}{3^n+2^n}=\frac{3^n\left(2+\frac{n^2}{3^n}\right)}{3^n\left(1+\left(\frac{2}{3}\right)^n\right)}=\frac{2+\frac{n^2}{3^n}}{1+\left(\frac{2}{3}\right)^n}$.
**Étape 2 — Calculer les deux limites.**
Avec $q=3>1$ et $k=2$, on a $\frac{n^2}{3^n}\to0$. Avec $\lvert\frac{2}{3}\rvert<1$, on a $\left(\frac{2}{3}\right)^n\to0$.
**Étape 3 — Conclure.**
Le numérateur tend vers $2$ et le dénominateur vers $1$, donc le quotient tend vers $2$.

> **Conclusion.** La réponse est $\boxed{2}$.`,
    r`**Étape 1 — Vérifier A et B.**
A : pour $q=5>1$ et $k=2$, $\frac{5^n}{n^2}\to+\infty$, vrai. B : c'est l'inverse du quotient précédent, donc $\frac{n^2}{5^n}\to0$, vrai.
**Étape 2 — Vérifier C.**
C : $n^3\left(\frac{2}{3}\right)^n$ est de la forme $n^kq^n$ avec $\lvert q\rvert=\frac{2}{3}<1$ et $k=3$, donc la limite est $0$. C est vraie.
**Étape 3 — Réfuter D.**
D : $\frac{n^3}{\left(\frac{2}{3}\right)^n}=n^3\left(\frac{3}{2}\right)^n$. Comme $\frac{3}{2}>1$, ce produit tend vers $+\infty$ et non vers $0$. D est fausse. Les affirmations vraies sont A, B et C.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $\lim_{n\to+\infty}\frac{5^n}{n^2}=+\infty$ », la proposition B : « $\lim_{n\to+\infty}\frac{n^2}{5^n}=0$ » et la proposition C : « $\lim_{n\to+\infty}n^3\left(\frac{2}{3}\right)^n=0$ ».`,
    r`**Étape 1 — Identifier la forme du quotient.**
On a $\frac{n^2}{2^n}=\frac{n^2}{q^n}$ avec $q=2>1$ et $k=2$.
**Étape 2 — Appliquer le théorème.**
Pour $q>1$ et $k\ge1$, $\frac{n^k}{q^n}\to0$. Ici $k=2$, donc $\frac{n^2}{2^n}\to0$.
**Étape 3 — Conclure.**
La limite est $0$ et non $+\infty$ : l'affirmation est donc fausse. Le terme $2^n$ croît beaucoup plus vite que $n^2$ ; on peut aussi écrire $\frac{n^2}{2^n}=\left(\frac{n}{2^{n/2}}\right)^2$, ce qui montre directement que le quotient tend vers $0$.

> **Conclusion.** La réponse est « faux ».`,
    r`**Étape 1 — Identifier les paramètres.**
Le quotient $\frac{n^4}{\left(\frac{7}{6}\right)^n}$ est de la forme $\frac{n^k}{q^n}$ avec $k=4$ et $q=\frac{7}{6}$.
**Étape 2 — Vérifier l'hypothèse.**
On a $q=\frac{7}{6}>1$, donc le théorème de croissances comparées s'applique malgré la proximité de $q$ et de $1$.
**Étape 3 — Choisir la proposition.**
On obtient $\frac{n^4}{\left(\frac{7}{6}\right)^n}\to0$. La proposition D est correcte ; A est l'exposant, B la raison, C une divergence exclue.

> **Conclusion.** La bonne réponse est la proposition D : « $0$ ».`,
    r`**Étape 1 — Regrouper les puissances.**
On a $\frac{n\left(\frac{3}{2}\right)^n}{2^n}=n\left(\frac{\frac{3}{2}}{2}\right)^n=n\left(\frac{3}{4}\right)^n$.
**Étape 2 — Appliquer le théorème.**
On reconnaît $n^1q^n$ avec $q=\frac{3}{4}$, donc $\lvert q\rvert<1$ et $k=1$. Le théorème donne $nq^n\to0$.
**Étape 3 — Choisir la proposition.**
Ainsi $\lim_{n\to+\infty}\frac{n\left(\frac{3}{2}\right)^n}{2^n}=0$. La proposition A est correcte ; B serait une divergence, C et D sont des valeurs finies non nulles.

> **Conclusion.** La bonne réponse est la proposition A : « $0$ ».`,
    r`**Étape 1 — Mettre $3^n$ en facteur.**
On écrit $\frac{2\times3^n+n^2}{3^n+2^n}=\frac{3^n\left(2+\frac{n^2}{3^n}\right)}{3^n\left(1+\left(\frac{2}{3}\right)^n\right)}=\frac{2+\frac{n^2}{3^n}}{1+\left(\frac{2}{3}\right)^n}$.
**Étape 2 — Calculer les limites restantes.**
Comme $3>1$ et $k=2$, $\frac{n^2}{3^n}\to0$. Comme $\lvert\frac{2}{3}\rvert<1$, $\left(\frac{2}{3}\right)^n\to0$.
**Étape 3 — Conclure.**
Le quotient tend vers $\frac{2+0}{1+0}=2$. La limite est exactement $2$, et non $3$ ou $+\infty$.

> **Conclusion.** La réponse est $\boxed{2}$.`,
    r`**Étape 1 — Vérifier A et B.**
A : $n^3\left(\frac{1}{2}\right)^n$ est de la forme $n^kq^n$ avec $\lvert q\rvert=\frac{1}{2}<1$ et $k=3$, donc la limite est $0$. A est vraie. B : $\frac{n^2}{4^n}\to0$ par croissances comparées avec $q=4>1$ et $k=2$. B est vraie.
**Étape 2 — Vérifier C.**
C : $\frac{4^n}{n^2}$ est l'inverse de $\frac{n^2}{4^n}$, qui tend vers $0$ en restant positif ; donc $\frac{4^n}{n^2}\to+\infty$. C est vraie.
**Étape 3 — Réfuter D.**
D : $n^3\left(\frac{5}{4}\right)^n$ avec $\frac{5}{4}>1$ tend vers $+\infty$ et non vers $0$. D est fausse. Les affirmations vraies sont A, B et C.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $\lim_{n\to+\infty}n^3\left(\frac{1}{2}\right)^n=0$ », la proposition B : « $\lim_{n\to+\infty}\frac{n^2}{4^n}=0$ » et la proposition C : « $\lim_{n\to+\infty}\frac{4^n}{n^2}=+\infty$ ».`,
    r`**Étape 1 — Mettre $2^n$ en facteur.**
On a $\frac{2^n+n^3}{2^{n+1}-n^2}=\frac{2^n\left(1+\frac{n^3}{2^n}\right)}{2^n\left(2-\frac{n^2}{2^n}\right)}=\frac{1+\frac{n^3}{2^n}}{2-\frac{n^2}{2^n}}$.
**Étape 2 — Calculer les limites.**
Par croissances comparées avec $q=2>1$, on a $\frac{n^3}{2^n}\to0$ et $\frac{n^2}{2^n}\to0$.
**Étape 3 — Conclure.**
Le numérateur tend vers $1$ et le dénominateur vers $2$, donc le quotient tend vers $\frac{1}{2}=0{,}5$.

> **Conclusion.** La réponse est $\boxed{0.5}$.`,
    r`**Étape 1 — Vérifier A et B.**
A : $\frac{n^2}{3^n}\to0$ par croissances comparées avec $q=3>1$ et $k=2$. A est vraie. B : $\frac{3^n}{n^2}$ est l'inverse de $\frac{n^2}{3^n}$, donc tend vers $+\infty$. B est vraie.
**Étape 2 — Vérifier C.**
C : divisons par $3^n$ : $\frac{3^n-n^2}{3^n+2^n}=\frac{1-\frac{n^2}{3^n}}{1+\left(\frac{2}{3}\right)^n}$. Le numérateur tend vers $1$ et le dénominateur vers $1$, donc le quotient tend vers $1$. C est vraie.
**Étape 3 — Réfuter D.**
D : $\frac{n^3}{\left(\frac{5}{4}\right)^n}$ est de la forme $\frac{n^k}{q^n}$ avec $q=\frac{5}{4}>1$, donc tend vers $0$ et non vers $+\infty$. D est fausse. Les affirmations vraies sont A, B et C.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $\lim_{n\to+\infty}\frac{n^2}{3^n}=0$ », la proposition B : « $\lim_{n\to+\infty}\frac{3^n}{n^2}=+\infty$ » et la proposition C : « $\lim_{n\to+\infty}\frac{3^n-n^2}{3^n+2^n}=1$ ».`,
  ],
  "tle-suites-limites-p11-s0": [
    r`**Étape 1 — Rappeler la définition d'une suite croissante.**
Une suite $(u_n)$ est croissante si et seulement si pour tout entier naturel $n$, $u_{n+1}\ge u_n$.

**Étape 2 — Identifier la proposition correcte.**
C'est exactement la proposition A : « pour tout $n$, $u_{n+1}\ge u_n$ ».

**Étape 3 — Éliminer les autres propositions.**
La proposition B définit une suite décroissante. La proposition C définit une suite majorée, pas une suite croissante. La proposition D impose seulement que les termes soient positifs, ce qui ne dit rien sur la variation. Seule A convient.

> **Conclusion.** La bonne réponse est la proposition A : « pour tout $n$, $u_{n+1}\ge u_n$ ».`,
    r`**Étape 1 — Calculer u_{n+1}.**
On a $u_{n+1}=2(n+1)+1=2n+3$.

**Étape 2 — Calculer la différence.**
$u_{n+1}-u_n=(2n+3)-(2n+1)=2$.

**Étape 3 — Interpréter.**
La différence vaut $2>0$ pour tout $n$, donc $u_{n+1}>u_n$ : la suite est croissante. On peut aussi calculer les premiers termes : $u_0=1$, $u_1=3$, $u_2=5$, et l'on retrouve bien un écart constant de $2$ entre deux termes consécutifs. La valeur demandée est donc $2$.

> **Conclusion.** La valeur est $\boxed{2}$.`,
    r`**Étape 1 — Rappeler la définition.**
Une suite $(u_n)$ est majorée s'il existe un réel $M$ tel que $u_n\le M$ pour tout $n$.

**Étape 2 — Identifier la proposition correcte.**
C'est la proposition B : « il existe $M$ tel que $u_n\le M$ pour tout $n$ ».

**Étape 3 — Éliminer les autres propositions.**
La proposition A définit une suite minorée. La proposition C impose un majorant particulier, $0$, ce qui n'est pas la définition générale. La proposition D décrit une suite croissante et positive, pas une suite majorée. Seule B convient.

> **Conclusion.** La bonne réponse est la proposition B : « il existe $M$ tel que $u_n\le M$ pour tout $n$ ».`,
    r`**Étape 1 — Vérifier A et B.**
Une suite est croissante si $u_{n+1}\ge u_n$ pour tout $n$ : A est vraie. Elle est décroissante si $u_{n+1}\le u_n$ pour tout $n$ : B est vraie.

**Étape 2 — Vérifier C.**
Une suite est majorée s'il existe $M$ tel que $u_n\le M$ pour tout $n$ : C est vraie.

**Étape 3 — Éliminer D.**
La proposition D est fausse : une suite croissante n'est pas nécessairement majorée. Par exemple $u_n=n$ est croissante mais $u_n$ dépasse tout majorant $M$ dès que $n>M$.

> **Conclusion.** Les bonnes réponses sont les propositions A : « Une suite $(u_n)$ est croissante si $u_{n+1}\ge u_n$ pour tout $n$. », B : « Une suite $(u_n)$ est décroissante si $u_{n+1}\le u_n$ pour tout $n$. » et C : « Une suite $(u_n)$ est majorée s'il existe $M$ tel que $u_n\le M$ pour tout $n$. ».`,
    r`**Étape 1 — Encadrer les termes.**
Pour tout $n\in\mathbb{N}$, on a $n+1\ge1$, donc $0<\frac{1}{n+1}\le1$. Ainsi $0<u_n\le1$.

**Étape 2 — En déduire un encadrement en valeur absolue.**
Comme $u_n>0$, on a $|u_n|=u_n\le1$ pour tout $n$.

**Étape 3 — Conclure.**
La suite est donc bornée : elle est majorée par $1$ et minorée par $0$. Elle est même strictement décroissante car $u_{n+1}-u_n=-\frac{1}{(n+1)(n+2)}<0$, mais cela n'est pas nécessaire pour conclure qu'elle est bornée. La réponse est « oui ».

> **Conclusion.** La réponse est « oui ».`,
    r`**Étape 1 — Calculer u_2.**
$u_2=2^2-3\times2=4-6=-2$.

**Étape 2 — Calculer u_3.**
$u_3=3^2-3\times3=9-9=0$.

**Étape 3 — Calculer la différence.**
$u_3-u_2=0-(-2)=2$. On peut aussi vérifier que $u_{n+1}-u_n=2n-2$, qui vaut bien $2$ pour $n=2$. La suite n'est pas monotone sur tout $\mathbb{N}$ : $u_0=0$, $u_1=-2$, $u_2=-2$, $u_3=0$, $u_4=4$, et la différence $2n-2$ change de signe.

> **Conclusion.** La valeur est $\boxed{2}$.`,
    r`**Étape 1 — Encadrer le terme variable.**
Pour tout $n$, on a $-1\le(-1)^n\le1$ et $n+1\ge1$, donc $-1\le\frac{(-1)^n}{n+1}\le1$.

**Étape 2 — En déduire un encadrement de u_n.**
En ajoutant $3$, on obtient $2\le u_n\le4$ pour tout $n$. La suite est donc bornée. C'est la proposition C.

**Étape 3 — Éliminer les autres propositions.**
La suite n'est pas seulement majorée ni seulement minorée : elle est encadrée par $2$ et $4$. Elle n'est pas « ni majorée ni minorée ». Seule C convient.

> **Conclusion.** La bonne réponse est la proposition C : « bornée ».`,
    r`**Étape 1 — Vérifier A et B.**
La définition d'une suite majorée est l'existence de $M$ tel que $u_n\le M$ pour tout $n$ : A est vraie. La définition d'une suite minorée est l'existence de $m$ tel que $u_n\ge m$ pour tout $n$ : B est vraie.

**Étape 2 — Vérifier C.**
Une suite est bornée si elle est à la fois majorée et minorée : il existe $m$ et $M$ tels que $m\le u_n\le M$, donc $|u_n|\le\max(|m|,|M|)$. C est vraie.

**Étape 3 — Éliminer D.**
La proposition D est fausse : une suite minorée n'est pas forcément majorée. Par exemple $u_n=n$ est minorée par $0$ mais n'est pas majorée.

> **Conclusion.** Les bonnes réponses sont les propositions A : « Si une suite $(u_n)$ est majorée, alors il existe $M$ tel que $u_n\le M$ pour tout $n$. », B : « Si une suite $(u_n)$ est minorée, alors il existe $m$ tel que $u_n\ge m$ pour tout $n$. » et C : « Une suite $(u_n)$ est bornée si et seulement si elle est à la fois majorée et minorée. ».`,
    r`**Étape 1 — Majorer u_n.**
Pour tout $n$, $\frac{1}{n+1}>0$, donc $u_n=5-\frac{1}{n+1}<5$. Ainsi $M=5$ est un majorant.

**Étape 2 — Vérifier que 5 est le plus petit entier possible.**
Pour $M=4$, on a $u_1=5-\frac12=4.5>4$, donc $4$ n'est pas un majorant.

**Étape 3 — Conclure.**
Le plus petit entier $M$ tel que $u_n\le M$ pour tout $n$ est donc $5$. De plus, $u_n$ est minorée par $u_0=4$, donc la suite est bornée, mais la question ne demande que le majorant.

> **Conclusion.** La valeur est $\boxed{5}$.`,
    r`**Étape 1 — Calculer la différence.**
$u_{n+1}-u_n=(4-2(n+1))-(4-2n)=4-2n-2-4+2n=-2$.

**Étape 2 — Interpréter le signe.**
Pour tout $n$, $u_{n+1}-u_n=-2<0$, donc $u_{n+1}<u_n$.

**Étape 3 — Conclure.**
La suite $(u_n)$ est donc décroissante. On peut vérifier sur les premiers termes : $u_0=4$, $u_1=2$, $u_2=0$, $u_3=-2$ ; chaque terme diminue de $2$ quand $n$ augmente de $1$. La réponse est « décroissante ».

> **Conclusion.** La réponse est « décroissante ».`,
    r`**Étape 1 — Calculer u_0.**
$u_0=\frac{2\times0+1}{0+2}=\frac12=0.5$.

**Étape 2 — Calculer u_1.**
$u_1=\frac{2\times1+1}{1+2}=\frac33=1$.

**Étape 3 — Calculer la différence.**
$u_1-u_0=1-0.5=0.5$. On peut vérifier que $u_{n+1}-u_n=\frac{3}{(n+2)(n+3)}>0$, donc la suite est croissante. On peut aussi calculer $u_2=\frac54=1.25$ et vérifier que $u_2-u_1=0.25$, ce qui confirme la croissance.

> **Conclusion.** La valeur est $\boxed{0.5}$.`,
    r`**Étape 1 — Montrer que la suite est bornée.**
Pour tout $n$, $\left|\frac{(-1)^n}{n+1}\right|=\frac{1}{n+1}\le1$, donc $|u_n|\le1$ : la suite est bornée.

**Étape 2 — Déterminer sa limite.**
Comme $\frac{1}{n+1}\to0$ et que $|u_n|\le\frac{1}{n+1}$, on a $u_n\to0$. C'est la proposition D.

**Étape 3 — Éliminer les autres propositions.**
La suite n'est pas croissante ni décroissante : ses termes changent de signe, $u_0=1$, $u_1=-\frac12$, $u_2=\frac13$. Elle est bornée, donc pas « non bornée ». Seule D convient.

> **Conclusion.** La bonne réponse est la proposition D : « bornée et de limite $0$ ».`,
    r`**Étape 1 — Vérifier A.**
Si $u_n=c$ pour tout $n$, alors $u_{n+1}=u_n=c$, donc $u_{n+1}\ge u_n$ et $u_{n+1}\le u_n$ : la suite est à la fois croissante et décroissante. A est vraie.

**Étape 2 — Vérifier B et C.**
Si $(u_n)$ est croissante, alors $u_n\ge u_0$ pour tout $n$ : elle est minorée par $u_0$. Si de plus elle est majorée, elle est bornée. B est vraie. De même, une suite décroissante est majorée par $u_0$ ; si elle est minorée, elle est bornée. C est vraie.

**Étape 3 — Éliminer D.**
La proposition D est fausse : la suite $u_n=(-1)^n$ est bornée mais n'est ni croissante ni décroissante.

> **Conclusion.** Les bonnes réponses sont les propositions A : « Une suite constante est à la fois croissante et décroissante. », B : « Une suite croissante et majorée est bornée. » et C : « Une suite décroissante et minorée est bornée. ».`,
    r`**Étape 1 — Majorer u_n.**
Pour tout $n$, $\frac{2}{n+1}>0$, donc $u_n=3-\frac{2}{n+1}<3$. Ainsi $M=3$ est un majorant.

**Étape 2 — Vérifier que 3 est le plus petit entier possible.**
Pour $M=2$, on a $u_2=3-\frac23=\frac73\approx2.33>2$, donc $2$ n'est pas un majorant.

**Étape 3 — Conclure.**
Le plus petit entier $M$ tel que $u_n\le M$ pour tout $n$ est donc $3$. La suite est croissante et converge vers $3$ sans l'atteindre, donc aucun entier inférieur à $3$ ne peut majorer tous ses termes.

> **Conclusion.** La valeur est $\boxed{3}$.`,
    r`**Étape 1 — Montrer que la suite est majorée.**
Pour tout $n$, $n<n+1$, donc $\frac{n}{n+1}<1$. Ainsi $u_n<1$ pour tout $n$ : la suite est majorée par $1$.

**Étape 2 — Étudier sa variation.**
$u_{n+1}-u_n=\frac{n+1}{n+2}-\frac{n}{n+1}=\frac{(n+1)^2-n(n+2)}{(n+1)(n+2)}=\frac{1}{(n+1)(n+2)}>0$. La suite est croissante.

**Étape 3 — Conclure.**
La suite est bien majorée, donc la réponse est « oui ».

> **Conclusion.** La réponse est « oui ».`,
    r`**Étape 1 — Étudier la variation.**
$u_{n+1}-u_n=\frac{n+1}{n+2}-\frac{n}{n+1}=\frac{(n+1)^2-n(n+2)}{(n+1)(n+2)}=\frac{1}{(n+1)(n+2)}>0$. La suite est croissante.

**Étape 2 — Montrer qu'elle est majorée.**
Pour tout $n$, $n<n+1$, donc $u_n=\frac{n}{n+1}<1$. La suite est majorée par $1$. C'est la proposition A.

**Étape 3 — Éliminer les autres propositions.**
La proposition B est fausse car la suite est croissante et non décroissante. La proposition C est fausse car la suite est majorée par $1$. La proposition D est fausse car $u_0=0$ et $u_1=\frac12$. Seule A convient.

> **Conclusion.** La bonne réponse est la proposition A : « $(u_n)$ est croissante et majorée par $1$ ».`,
    r`**Étape 1 — Vérifier A et B.**
La définition d'une suite croissante est $u_{n+1}\ge u_n$ pour tout $n$ : A est vraie. La définition d'une suite décroissante est $u_{n+1}\le u_n$ pour tout $n$ : B est vraie.

**Étape 2 — Vérifier C.**
Une suite est bornée s'il existe $M\ge0$ tel que $|u_n|\le M$ pour tout $n$ : C est vraie.

**Étape 3 — Éliminer D.**
La proposition D est fausse : elle donne la définition d'une suite minorée, et non d'une suite majorée. Pour une suite majorée, il existe $M$ tel que $u_n\le M$ pour tout $n$.

> **Conclusion.** Les bonnes réponses sont les propositions A : « $(u_n)$ est croissante si et seulement si $u_{n+1}\ge u_n$ pour tout $n$. », B : « $(u_n)$ est décroissante si et seulement si $u_{n+1}\le u_n$ pour tout $n$. » et C : « $(u_n)$ est bornée si et seulement s'il existe $M\ge0$ tel que $|u_n|\le M$ pour tout $n$. ».`,
    r`**Étape 1 — Encadrer cos(n).**
Pour tout $n$, $-1\le\cos(n)\le1$. En ajoutant $2$, on obtient $1\le u_n\le3$.

**Étape 2 — Vérifier que le majorant 3 est atteint.**
Pour $n=0$, $\cos(0)=1$, donc $u_0=2+1=3$. Ainsi $3$ est le maximum de la suite.

**Étape 3 — Conclure.**
Le plus petit entier $M$ tel que $u_n\le M$ pour tout $n$ est donc $3$. La suite est bornée : elle est minorée par $1$ et majorée par $3$.

> **Conclusion.** La valeur est $\boxed{3}$.`,
    r`**Étape 1 — Mettre sous forme canonique.**
$u_n=n^2-4n+5=(n-2)^2+1$.

**Étape 2 — Déterminer le minimum.**
Pour tout $n$, $(n-2)^2\ge0$, donc $u_n\ge1$. Pour $n=2$, $u_2=(2-2)^2+1=1$.

**Étape 3 — Conclure.**
Le minimum de la suite est donc $1$, atteint pour $n=2$. On peut vérifier les premiers termes : $u_0=5$, $u_1=2$, $u_2=1$, $u_3=2$, $u_4=5$ ; le minimum est bien atteint en $n=2$.

> **Conclusion.** La valeur est $\boxed{1}$.`,
    r`**Étape 1 — Calculer les premiers termes.**
$u_0=(-2)^0=1$, $u_1=-2$, $u_2=4$, $u_3=-8$. Les termes changent de signe et leur valeur absolue augmente.

**Étape 2 — Montrer que la suite n'est pas majorée.**
Pour $n=2k$ pair, $u_{2k}=(-2)^{2k}=4^k$. Pour tout réel $M$, il existe $k$ tel que $4^k>M$, donc la suite n'est pas majorée.

**Étape 3 — Conclure.**
La suite n'est pas bornée. La réponse est « non ».

> **Conclusion.** La réponse est « non ».`,
  ],
  "tle-suites-limites-p11-s1": [
    r`**Étape 1 — Rappeler la définition de la limite finie.**
$\lim u_n=L$ signifie : pour tout $\varepsilon>0$, il existe un entier $N$ tel que, pour tout $n\ge N$, $|u_n-L|<\varepsilon$.

**Étape 2 — Identifier la proposition correcte.**
C'est la proposition A : « pour tout $\varepsilon>0$, il existe $N\in\mathbb{N}$ tel que, pour tout $n\ge N$, $|u_n-L|<\varepsilon$ ».

**Étape 3 — Éliminer les autres propositions.**
La proposition B inverse l'ordre des quantificateurs : $\varepsilon$ doit pouvoir être choisi arbitrairement petit après avoir fixé $N$. La proposition C échange aussi les quantificateurs et ne traduit pas la convergence. La proposition D exige l'inégalité pour tout $n$, sans seuil $N$, ce qui est beaucoup trop fort. Seule A convient.

> **Conclusion.** La bonne réponse est la proposition A : « pour tout $\varepsilon>0$, il existe $N\in\mathbb{N}$ tel que, pour tout $n\ge N$, $|u_n-L|<\varepsilon$ ».`,
    r`**Étape 1 — Écrire l'inégalité à vérifier.**
On veut $|u_n-0|=\frac1n<0.01$.

**Étape 2 — Résoudre l'inégalité.**
Comme $n>0$, $\frac1n<0.01$ équivaut à $n>100$.

**Étape 3 — Déterminer le plus petit entier N.**
Le plus petit entier strictement supérieur à $100$ est $N=101$. Pour tout $n\ge101$, on a bien $\frac1n\le\frac1{101}<0.01$. Pour $n=100$, $\frac1{100}=0.01$ n'est pas strictement inférieur à $0.01$, donc $N=100$ ne convient pas.

> **Conclusion.** La valeur est $\boxed{101}$.`,
    r`**Étape 1 — Rappeler la définition de la limite infinie.**
$\lim u_n=+\infty$ signifie : pour tout réel $A$, il existe un entier $N$ tel que, pour tout $n\ge N$, $u_n>A$.

**Étape 2 — Identifier la proposition correcte.**
C'est la proposition B : « pour tout $A\in\mathbb{R}$, il existe $N\in\mathbb{N}$ tel que, pour tout $n\ge N$, $u_n>A$ ».

**Étape 3 — Éliminer les autres propositions.**
La proposition A utilise $u_n<A$ : elle décrit une limite $-\infty$, pas $+\infty$. La proposition C ne demande $u_n>A$ que pour un seul réel $A$ et pour tout $n$, sans seuil : cela ne suffit pas à traduire une divergence vers $+\infty$. La proposition D mélange $\varepsilon$ et $A$ et n'a pas de sens ici. Seule B convient.

> **Conclusion.** La bonne réponse est la proposition B : « pour tout $A\in\mathbb{R}$, il existe $N\in\mathbb{N}$ tel que, pour tout $n\ge N$, $u_n>A$ ».`,
    r`**Étape 1 — Vérifier A et B.**
Si une suite converge, sa limite est unique : A est vraie. Toute suite convergente est bornée : B est vraie.

**Étape 2 — Vérifier C.**
La suite $((-1)^n)$ prend les valeurs $1$ et $-1$ : elle est bornée par $1$, mais elle ne converge pas car elle alterne entre deux valeurs distinctes. C est vraie.

**Étape 3 — Éliminer D.**
La proposition D est fausse : la suite $((-1)^n)$ est bornée mais ne converge pas. La réciproque de « toute suite convergente est bornée » est donc fausse.

> **Conclusion.** Les bonnes réponses sont les propositions A : « Si une suite $(u_n)$ converge, alors sa limite est unique. », B : « Toute suite convergente est bornée. » et C : « La suite $((-1)^n)$ est bornée mais ne converge pas. ».`,
    r`**Étape 1 — Calculer l'écart à la limite.**
Pour tout $n$, $|u_n-3|=|3-3|=0$.

**Étape 2 — Vérifier la définition.**
Pour tout $\varepsilon>0$, on a $0<\varepsilon$, donc $|u_n-3|<\varepsilon$ pour tout $n$. On peut choisir $N=0$.

**Étape 3 — Conclure.**
La suite constante $(u_n)$ converge vers $3$. De façon générale, toute suite constante $u_n=c$ converge vers $c$ : pour tout $\varepsilon>0$, $|u_n-c|=0<\varepsilon$ pour tout $n$. La réponse est « oui ».

> **Conclusion.** La réponse est « oui ».`,
    r`**Étape 1 — Écrire l'inégalité à vérifier.**
On veut $u_n=n^2>100$.

**Étape 2 — Résoudre l'inégalité.**
Comme $n\ge0$, $n^2>100$ équivaut à $n>10$.

**Étape 3 — Déterminer le plus petit entier N.**
Le plus petit entier strictement supérieur à $10$ est $N=11$. Pour tout $n\ge11$, $n^2\ge121>100$. Pour $n=10$, $u_{10}=100$ n'est pas strictement supérieur à $100$, donc $N=10$ ne convient pas.

> **Conclusion.** La valeur est $\boxed{11}$.`,
    r`**Étape 1 — Montrer que la suite est bornée.**
Pour tout $n\ge1$, $\left|\frac{(-1)^n}{n}\right|=\frac1n\le1$, donc $|u_n|\le1$ : la suite est bornée.

**Étape 2 — Déterminer sa limite.**
On a $|u_n-0|=\frac1n$. Pour tout $\varepsilon>0$, il existe $N$ tel que $\frac1N<\varepsilon$, donc pour $n\ge N$, $|u_n|<\varepsilon$. Ainsi $u_n\to0$. La suite est convergente et bornée. C'est la proposition C.

**Étape 3 — Éliminer les autres propositions.**
La suite est bornée, donc A est fausse. Elle converge, donc B est fausse. Une suite convergente est toujours bornée, donc D est fausse. Seule C convient.

> **Conclusion.** La bonne réponse est la proposition C : « convergente et bornée ».`,
    r`**Étape 1 — Vérifier A et B.**
$|u_n-L|<\varepsilon$ équivaut à $L-\varepsilon<u_n<L+\varepsilon$ : les termes finissent par rester dans $]L-\varepsilon\,;\,L+\varepsilon[$. A est vraie. La définition de $\lim u_n=+\infty$ est bien : pour tout réel $A$, il existe $N$ tel que, pour tout $n\ge N$, $u_n>A$. B est vraie.

**Étape 2 — Vérifier C.**
Si une suite converge, sa limite est unique : C est vraie.

**Étape 3 — Éliminer D.**
La proposition D est fausse : la réciproque est fausse. La suite $((-1)^n)$ est bornée mais ne converge pas.

> **Conclusion.** Les bonnes réponses sont les propositions A : « $\lim u_n=L$ signifie que pour tout $\varepsilon>0$, les termes $u_n$ finissent par rester dans l'intervalle $]L-\varepsilon\,;\,L+\varepsilon[$. », B : « $\lim u_n=+\infty$ signifie que pour tout réel $A$, les termes $u_n$ finissent par être strictement supérieurs à $A$. » et C : « Si une suite converge, alors sa limite est unique. ».`,
    r`**Étape 1 — Écrire l'inégalité à vérifier.**
On veut $u_n=2n+1>50$.

**Étape 2 — Résoudre l'inégalité.**
$2n+1>50$ équivaut à $2n>49$, soit $n>24.5$.

**Étape 3 — Déterminer le plus petit entier N.**
Le plus petit entier strictement supérieur à $24.5$ est $N=25$. Pour $n=25$, $u_{25}=51>50$. Pour $n=24$, $u_{24}=49\le50$, donc $N=24$ ne convient pas. Ainsi $N=25$ est bien le plus petit rang à partir duquel la suite dépasse $50$.

> **Conclusion.** La valeur est $\boxed{25}$.`,
    r`**Étape 1 — Calculer l'écart à la limite.**
On a $|u_n-0|=\left(\frac12\right)^n$.

**Étape 2 — Vérifier la définition.**
Pour tout $\varepsilon>0$, on peut choisir $N$ assez grand pour que $\left(\frac12\right)^N<\varepsilon$ ; alors pour tout $n\ge N$, $\left(\frac12\right)^n\le\left(\frac12\right)^N<\varepsilon$.

**Étape 3 — Conclure.**
La suite converge vers $0$. La réponse est « oui ».

> **Conclusion.** La réponse est « oui ».`,
    r`**Étape 1 — Écrire l'inégalité à vérifier.**
On veut $|u_n-0|=\frac2n<0.05$.

**Étape 2 — Résoudre l'inégalité.**
Comme $n>0$, $\frac2n<0.05$ équivaut à $n>\frac{2}{0.05}=40$.

**Étape 3 — Déterminer le plus petit entier N.**
Le plus petit entier strictement supérieur à $40$ est $N=41$. Pour tout $n\ge41$, $\frac2n\le\frac2{41}<0.05$. Pour $n=40$, $\frac2{40}=0.05$ n'est pas strictement inférieur à $0.05$, donc $N=40$ ne convient pas.

> **Conclusion.** La valeur est $\boxed{41}$.`,
    r`**Étape 1 — Calculer l'écart à 1.**
$|u_n-1|=\left|\frac{(-1)^n}{n}\right|=\frac1n$.

**Étape 2 — Déterminer la limite.**
Comme $\frac1n\to0$, pour tout $\varepsilon>0$, il existe $N$ tel que, pour tout $n\ge N$, $|u_n-1|<\varepsilon$. Donc $u_n\to1$. C'est la proposition D.

**Étape 3 — Éliminer les autres propositions.**
La suite est bornée car $|u_n|\le1+\frac1n\le2$, donc A est fausse. Elle converge vers $1$ et non vers $0$, donc B est fausse. Elle change de signe autour de $1$ mais cela n'empêche pas la convergence, donc C est fausse. Seule D convient.

> **Conclusion.** La bonne réponse est la proposition D : « $(u_n)$ converge vers $1$ ».`,
    r`**Étape 1 — Vérifier A et B.**
$\lim u_n=-\infty$ signifie : pour tout réel $A$, il existe $N$ tel que, pour tout $n\ge N$, $u_n<A$ : A est vraie. Si $\lim u_n=+\infty$, la suite n'est pas bornée : en effet, pour tout $M$, il existe $N$ tel que $u_n>M$ pour $n\ge N$. B est vraie.

**Étape 2 — Vérifier C.**
Toute suite convergente est bornée ; par contraposée, une suite non bornée ne peut pas converger. C est vraie.

**Étape 3 — Éliminer D.**
La proposition D est fausse : la suite $((-1)^n)$ alterne entre $1$ et $-1$ et ne converge pas.

> **Conclusion.** Les bonnes réponses sont les propositions A : « $\lim u_n=-\infty$ signifie que pour tout réel $A$, il existe $N$ tel que, pour tout $n\ge N$, $u_n<A$. », B : « Si $\lim u_n=+\infty$, alors la suite $(u_n)$ n'est pas bornée. » et C : « Une suite qui n'est pas bornée ne peut pas converger. ».`,
    r`**Étape 1 — Écrire l'inégalité à vérifier.**
On veut $u_n=\sqrt n>5$.

**Étape 2 — Résoudre l'inégalité.**
Comme $n\ge0$, $\sqrt n>5$ équivaut à $n>25$.

**Étape 3 — Déterminer le plus petit entier N.**
Le plus petit entier strictement supérieur à $25$ est $N=26$. Pour tout $n\ge26$, $\sqrt n\ge\sqrt{26}>5$. Pour $n=25$, $\sqrt{25}=5$ n'est pas strictement supérieur à $5$, donc $N=25$ ne convient pas.

> **Conclusion.** La valeur est $\boxed{26}$.`,
    r`**Étape 1 — Calculer les premiers termes.**
$u_0=1$, $u_1=-1$, $u_2=1$, $u_3=-1$. La suite alterne entre $1$ et $-1$.

**Étape 2 — Raisonner par l'absurde.**
Si $(u_n)$ convergeait vers $L$, alors les suites extraites des termes pairs et impairs convergeraient vers $L$. Or $u_{2k}=1$ et $u_{2k+1}=-1$, donc on aurait $L=1$ et $L=-1$, ce qui est impossible.

**Étape 3 — Conclure.**
La suite est bornée mais ne converge pas. La réponse est « non ».

> **Conclusion.** La réponse est « non ».`,
    r`**Étape 1 — Rappeler le théorème d'unicité.**
Si une suite converge, sa limite est unique : si $u_n\to L$ et $u_n\to L'$, alors $L=L'$.

**Étape 2 — Identifier la proposition correcte.**
C'est la proposition A : « $L=L'$ car la limite d'une suite convergente est unique ».

**Étape 3 — Éliminer les autres propositions.**
La proposition B est fausse : une suite bornée ne peut pas avoir deux limites différentes. La proposition C est fausse : la limite n'est pas nécessairement nulle. La proposition D est fausse : une suite convergente est toujours bornée. Seule A convient.

> **Conclusion.** La bonne réponse est la proposition A : « $L=L'$ car la limite d'une suite convergente est unique ».`,
    r`**Étape 1 — Vérifier A et B.**
Toute suite convergente est bornée : A est vraie. La suite $((-1)^n)$ est bornée par $1$ mais alterne entre $1$ et $-1$, donc elle ne converge pas : B est vraie.

**Étape 2 — Vérifier D.**
La définition de $\lim u_n=L$ est : pour tout $\varepsilon>0$, il existe $N$ tel que, pour tout $n\ge N$, $|u_n-L|<\varepsilon$. D est vraie.

**Étape 3 — Éliminer C.**
La proposition C est fausse : la suite $((-1)^n)$ est bornée mais ne converge pas. La réciproque de « convergente implique bornée » est fausse.

> **Conclusion.** Les bonnes réponses sont les propositions A : « Si une suite converge, alors elle est bornée. », B : « La suite $((-1)^n)$ est bornée mais ne converge pas. » et D : « Si une suite converge vers $L$, alors pour tout $\varepsilon>0$, il existe $N$ tel que, pour tout $n\ge N$, $|u_n-L|<\varepsilon$. ».`,
    r`**Étape 1 — Calculer l'écart à 1.**
$|u_n-1|=\left|\frac{n}{n+1}-1\right|=\left|\frac{n-(n+1)}{n+1}\right|=\frac1{n+1}$.

**Étape 2 — Résoudre l'inégalité.**
On veut $\frac1{n+1}<0.1$, soit $n+1>10$, donc $n>9$.

**Étape 3 — Déterminer le plus petit entier N.**
Le plus petit entier strictement supérieur à $9$ est $N=10$. Pour $n=10$, $|u_{10}-1|=\frac1{11}\approx0.091<0.1$.

> **Conclusion.** La valeur est $\boxed{10}$.`,
    r`**Étape 1 — Écrire l'inégalité à vérifier.**
On veut $u_n=3n-2>100$.

**Étape 2 — Résoudre l'inégalité.**
$3n-2>100$ équivaut à $3n>102$, soit $n>34$.

**Étape 3 — Déterminer le plus petit entier N.**
Le plus petit entier strictement supérieur à $34$ est $N=35$. Pour $n=35$, $u_{35}=3\times35-2=103>100$. Pour $n=34$, $u_{34}=100$ n'est pas strictement supérieur à $100$, donc $N=34$ ne convient pas.

> **Conclusion.** La valeur est $\boxed{35}$.`,
    r`**Étape 1 — Majorer la valeur absolue.**
Pour tout $n$, $|u_n|=\left|\frac{(-1)^n}{n+1}\right|=\frac1{n+1}$.

**Étape 2 — Vérifier la définition.**
Pour tout $\varepsilon>0$, on peut choisir $N$ tel que $\frac1{N+1}<\varepsilon$. Alors pour tout $n\ge N$, $|u_n|=\frac1{n+1}\le\frac1{N+1}<\varepsilon$.

**Étape 3 — Conclure.**
La suite converge vers $0$. La réponse est « oui ».

> **Conclusion.** La réponse est « oui ».`,
  ],
  "tle-suites-limites-p11-s2": [
    r`**Étape 1 — Rappeler la règle de la somme.**
Si $u_n\to L$ et $v_n\to L'$ avec $L$ et $L'$ réels, alors $u_n+v_n\to L+L'$.

**Étape 2 — Identifier la proposition correcte.**
C'est la proposition A : « $u_n+v_n\to L+L'$ ».

**Étape 3 — Éliminer les autres propositions.**
La proposition B confond la limite d'une somme avec la limite d'un produit. La proposition C est fausse en général : si $L=2$ et $L'=3$, la somme tend vers $5$ et non vers $0$. La proposition D est fausse : lorsque les deux limites sont finies, la limite de la somme existe et se calcule par addition. Seule A convient.

> **Conclusion.** La bonne réponse est la proposition A : « $u_n+v_n\to L+L'$ ».`,
    r`**Étape 1 — Calculer la somme.**
$u_n+v_n=\left(2+\frac1n\right)+\left(3-\frac1n\right)=5$.

**Étape 2 — Déterminer la limite.**
La suite $(u_n+v_n)$ est constante égale à $5$, donc $u_n+v_n\to5$.

**Étape 3 — Vérifier avec les règles.**
On a $u_n\to2$ et $v_n\to3$, donc $u_n+v_n\to2+3=5$. Les deux méthodes donnent le même résultat. On peut aussi remarquer que les termes en $\frac1n$ s'annulent exactement dans la somme, ce qui explique que la suite somme soit constante.

> **Conclusion.** La valeur est $\boxed{5}$.`,
    r`**Étape 1 — Rappeler la règle du produit.**
Si $u_n\to L$ et $v_n\to L'$, alors $u_n v_n\to LL'$.

**Étape 2 — Appliquer.**
Ici $L=2$ et $L'=-3$, donc $u_n v_n\to2\times(-3)=-6$. C'est la proposition B.

**Étape 3 — Éliminer les autres propositions.**
La proposition A, $-1$, correspondrait à une somme $2+(-3)$. La proposition C, $6$, oublie le signe négatif. La proposition D, $0$, ne correspond à aucune règle. Seule B convient.

> **Conclusion.** La bonne réponse est la proposition B : « $-6$ ».`,
    r`**Étape 1 — Vérifier A et B.**
La limite d'une somme de deux suites convergentes est la somme des limites : A est vraie. Pour tout réel $\lambda$, $\lambda u_n\to\lambda L$ : B est vraie.

**Étape 2 — Vérifier C.**
Si $v_n\to L'$ avec $L'\ne0$, alors le quotient $\frac{u_n}{v_n}$ tend vers $\frac{L}{L'}$ : C est vraie.

**Étape 3 — Éliminer D.**
La proposition D est fausse : $u_n-v_n$ est une forme indéterminée $+\infty-\infty$. Par exemple, avec $u_n=n+1$ et $v_n=n$, on a $u_n-v_n=1\to1$, et non $0$.

> **Conclusion.** Les bonnes réponses sont les propositions A : « Si $u_n\to L$ et $v_n\to L'$ avec $L,L'\in\mathbb{R}$, alors $u_n+v_n\to L+L'$. », B : « Si $u_n\to L$ et $\lambda\in\mathbb{R}$, alors $\lambda u_n\to\lambda L$. » et C : « Si $u_n\to L$ et $v_n\to L'$ avec $L'\ne0$, alors $\frac{u_n}{v_n}\to\frac{L}{L'}$. ».`,
    r`**Étape 1 — Déterminer la limite de u_n.**
On a $u_n=n+1$, donc $u_n\to+\infty$.

**Étape 2 — Appliquer la règle de l'inverse.**
Si $u_n\to+\infty$, alors $\frac{1}{u_n}\to0$.

**Étape 3 — Conclure.**
La suite $\left(\frac{1}{u_n}\right)$ converge vers $0$. De façon générale, l'inverse d'une suite qui tend vers $+\infty$ ou vers $-\infty$ tend vers $0$. Ainsi, plus $n$ est grand, plus $\frac{1}{n+1}$ est proche de $0$. La réponse est « 0 ».

> **Conclusion.** La réponse est « 0 ».`,
    r`**Étape 1 — Déterminer les limites.**
$u_n=3+\frac1n\to3$ et $v_n=2-\frac1n\to2$.

**Étape 2 — Appliquer la règle du quotient.**
Comme $v_n\to2\ne0$, on a $\frac{u_n}{v_n}\to\frac32=1.5$.

**Étape 3 — Vérifier.**
Le quotient est bien défini pour tout $n\ge1$ car $v_n=2-\frac1n\ge1>0$. La limite est donc $1.5$. On peut aussi écrire $\frac{u_n}{v_n}=\frac{3n+1}{2n-1}$ et vérifier que le rapport des coefficients dominants donne bien $\frac32$.

> **Conclusion.** La valeur est $\boxed{1.5}$.`,
    r`**Étape 1 — Rappeler ce qu'est une forme indéterminée.**
Il y a forme indéterminée lorsque les règles usuelles ne permettent pas de conclure directement sur la limite.

**Étape 2 — Identifier la proposition correcte.**
Si $u_n\to+\infty$ et $v_n\to+\infty$, alors $u_n-v_n$ est de la forme $+\infty-\infty$ : c'est une forme indéterminée. C'est la proposition C.

**Étape 3 — Éliminer les autres propositions.**
La proposition A donne $2+(+\infty)=+\infty$, ce n'est pas indéterminé. La proposition B donne $0\times3=0$, ce n'est pas indéterminé. La proposition D donne $\frac{5}{+\infty}=0$, ce n'est pas indéterminé. Seule C convient.

> **Conclusion.** La bonne réponse est la proposition C : « $u_n\to+\infty$ et $v_n\to+\infty$, pour $u_n-v_n$ ».`,
    r`**Étape 1 — Vérifier A et B.**
$+\infty-\infty$ est une forme indéterminée : A est vraie. $0\times\infty$ est une forme indéterminée : B est vraie.

**Étape 2 — Vérifier C.**
$\frac{\infty}{\infty}$ et $\frac{0}{0}$ sont des formes indéterminées : C est vraie.

**Étape 3 — Éliminer D.**
La proposition D est fausse : $+\infty+\infty$ n'est pas indéterminée, la somme tend vers $+\infty$. De même, $+\infty\times(+\infty)=+\infty$.

> **Conclusion.** Les bonnes réponses sont les propositions A : « $+\infty-\infty$ est une forme indéterminée. », B : « $0\times\infty$ est une forme indéterminée. » et C : « $\frac{\infty}{\infty}$ et $\frac{0}{0}$ sont des formes indéterminées. ».`,
    r`**Étape 1 — Factoriser par le terme dominant.**
Pour $n>0$, $u_n=\frac{3n+1}{n+2}=\frac{n(3+\frac1n)}{n(1+\frac2n)}=\frac{3+\frac1n}{1+\frac2n}$.

**Étape 2 — Calculer la limite.**
Comme $\frac1n\to0$ et $\frac2n\to0$, le numérateur tend vers $3$ et le dénominateur vers $1$.

**Étape 3 — Conclure.**
Donc $u_n\to\frac31=3$. Le quotient est bien défini car $n+2>0$ pour tout $n$.

> **Conclusion.** La valeur est $\boxed{3}$.`,
    r`**Étape 1 — Simplifier l'expression.**
Pour $n\ge1$, $u_n=\frac{2n+1}{n}=\frac{2n}{n}+\frac1n=2+\frac1n$.

**Étape 2 — Calculer la limite.**
Comme $\frac1n\to0$, on a $u_n\to2$.

**Étape 3 — Conclure.**
La suite converge vers $2$. On peut aussi factoriser par $n$ : $u_n=\frac{n(2+\frac1n)}{n}=2+\frac1n$, ce qui redonne la même limite. Le quotient est bien défini pour tout $n\ge1$, et $u_1=3$, $u_2=2.5$, $u_3\approx2.33$ : les termes se rapprochent bien de $2$. La réponse est « 2 ».

> **Conclusion.** La réponse est « 2 ».`,
    r`**Étape 1 — Simplifier chaque terme.**
$u_n=\frac1n+\frac{3n+2}{n}=\frac1n+3+\frac2n$.

**Étape 2 — Calculer les limites.**
On a $\frac1n\to0$ et $\frac2n\to0$, donc $u_n\to0+3+0=3$.

**Étape 3 — Conclure.**
La suite converge vers $3$. On peut aussi regrouper les fractions : $u_n=\frac{1+3n+2}{n}=\frac{3n+3}{n}=3+\frac3n$, ce qui redonne la limite $3$. Le résultat est cohérent avec la règle de la somme des limites.

> **Conclusion.** La valeur est $\boxed{3}$.`,
    r`**Étape 1 — Majorer la valeur absolue.**
$|u_n|=\left|\frac{(-1)^n}{n}\right|=\frac1n$.

**Étape 2 — Déterminer la limite.**
Comme $\frac1n\to0$, on a $|u_n|\to0$, donc $u_n\to0$. C'est la proposition D.

**Étape 3 — Éliminer les autres propositions.**
La suite est bornée et tend vers $0$, donc elle ne tend ni vers $+\infty$ ni vers $1$. Elle admet bien une limite, donc C est fausse. Seule D convient.

> **Conclusion.** La bonne réponse est la proposition D : « $u_n\to0$ ».`,
    r`**Étape 1 — Vérifier A et B.**
Si $u_n\to+\infty$, alors $\frac{1}{u_n}\to0$ : A est vraie. Si $u_n\to0$ avec $u_n>0$ à partir d'un rang, alors $\frac{1}{u_n}\to+\infty$ : B est vraie.

**Étape 2 — Vérifier C.**
Si $(u_n)$ est bornée et $|v_n|\to+\infty$, alors $\frac{u_n}{v_n}\to0$ : C est vraie.

**Étape 3 — Éliminer D.**
La proposition D est fausse : $\frac{u_n}{v_n}$ est une forme indéterminée $\frac{\infty}{\infty}$. Par exemple, avec $u_n=n^2$ et $v_n=n$, le quotient vaut $n$ et tend vers $+\infty$, pas vers $1$.

> **Conclusion.** Les bonnes réponses sont les propositions A : « Si $u_n\to+\infty$, alors $\frac{1}{u_n}\to0$. », B : « Si $u_n\to0$ et $u_n>0$ à partir d'un rang, alors $\frac{1}{u_n}\to+\infty$. » et C : « Si $(u_n)$ est bornée et $|v_n|\to+\infty$, alors $\frac{u_n}{v_n}\to0$. ».`,
    r`**Étape 1 — Simplifier l'expression.**
Pour $n\ge1$, $u_n=\frac{\sqrt n+1}{\sqrt n}=1+\frac{1}{\sqrt n}$.

**Étape 2 — Calculer la limite.**
Comme $\sqrt n\to+\infty$, on a $\frac{1}{\sqrt n}\to0$.

**Étape 3 — Conclure.**
Donc $u_n\to1+0=1$. On peut aussi factoriser par $\sqrt n$ : $u_n=\frac{\sqrt n(1+\frac{1}{\sqrt n})}{\sqrt n}=1+\frac{1}{\sqrt n}$, ce qui confirme la limite. La suite converge vers $1$.

> **Conclusion.** La valeur est $\boxed{1}$.`,
    r`**Étape 1 — Simplifier l'expression.**
Pour $n\ge1$, $u_n=\frac{5n-2}{n}=5-\frac2n$.

**Étape 2 — Calculer la limite.**
Comme $\frac2n\to0$, on a $u_n\to5$.

**Étape 3 — Conclure.**
La suite converge vers $5$. On peut aussi factoriser par $n$ : $u_n=\frac{n(5-\frac2n)}{n}=5-\frac2n$, ce qui redonne la même limite. Le quotient est bien défini pour tout $n\ge1$, et $u_{10}=4.8$, $u_{100}=4.98$ : les termes se rapprochent bien de $5$. La réponse est « 5 ».

> **Conclusion.** La réponse est « 5 ».`,
    r`**Étape 1 — Factoriser par le terme dominant.**
Pour $n>0$, $u_n=\frac{2n^2+1}{n^2+3}=\frac{n^2(2+\frac{1}{n^2})}{n^2(1+\frac{3}{n^2})}=\frac{2+\frac{1}{n^2}}{1+\frac{3}{n^2}}$.

**Étape 2 — Calculer la limite.**
Comme $\frac{1}{n^2}\to0$ et $\frac{3}{n^2}\to0$, on obtient $u_n\to\frac21=2$. C'est la proposition A.

**Étape 3 — Éliminer les autres propositions.**
La proposition B est fausse : le quotient de deux suites qui tendent vers $+\infty$ n'est pas nécessairement divergent. La proposition C est fausse car le numérateur et le dénominateur ont le même degré. La proposition D, $\frac13$, ne correspond pas au rapport des coefficients dominants. Seule A convient.

> **Conclusion.** La bonne réponse est la proposition A : « $u_n\to2$ ».`,
    r`**Étape 1 — Vérifier A et B.**
Pour lever une forme indéterminée $\frac{\infty}{\infty}$, on peut factoriser par le terme dominant au numérateur et au dénominateur : A est vraie. Pour une forme $+\infty-\infty$, on peut aussi factoriser par le terme dominant : B est vraie.

**Étape 2 — Vérifier C.**
Une forme indéterminée signifie précisément que les règles usuelles ne permettent pas de conclure directement : C est vraie.

**Étape 3 — Éliminer D.**
La proposition D est fausse : une forme indéterminée n'a pas nécessairement pour limite $0$. Par exemple, $u_n=n^2$ et $v_n=n$ donnent $u_n-v_n=n^2-n\to+\infty$.

> **Conclusion.** Les bonnes réponses sont les propositions A : « Pour lever une forme indéterminée $\frac{\infty}{\infty}$, on peut factoriser par le terme dominant. », B : « Pour lever une forme indéterminée $+\infty-\infty$, on peut factoriser par le terme dominant. » et C : « Une forme indéterminée signifie qu'on ne peut pas conclure directement avec les règles usuelles. ».`,
    r`**Étape 1 — Factoriser par le terme dominant.**
Pour $n\ge1$, $u_n=\frac{4n^2+3n}{2n^2-n+1}=\frac{n^2(4+\frac3n)}{n^2(2-\frac1n+\frac{1}{n^2})}=\frac{4+\frac3n}{2-\frac1n+\frac{1}{n^2}}$.

**Étape 2 — Calculer la limite.**
Le numérateur tend vers $4$ et le dénominateur vers $2$.

**Étape 3 — Conclure.**
Donc $u_n\to\frac42=2$. Le quotient est bien défini pour tout $n\ge1$ car $2n^2-n+1>0$. La suite converge vers $2$.

> **Conclusion.** La valeur est $\boxed{2}$.`,
    r`**Étape 1 — Factoriser par le terme dominant.**
Pour $n\ge1$, $u_n=\frac{3\sqrt n+2}{\sqrt n+1}=\frac{\sqrt n(3+\frac{2}{\sqrt n})}{\sqrt n(1+\frac{1}{\sqrt n})}=\frac{3+\frac{2}{\sqrt n}}{1+\frac{1}{\sqrt n}}$.

**Étape 2 — Calculer la limite.**
Comme $\sqrt n\to+\infty$, on a $\frac{2}{\sqrt n}\to0$ et $\frac{1}{\sqrt n}\to0$.

**Étape 3 — Conclure.**
Donc $u_n\to\frac31=3$. La suite converge vers $3$.

> **Conclusion.** La valeur est $\boxed{3}$.`,
    r`**Étape 1 — Factoriser par le terme dominant.**
Pour $n\ge0$, $u_n=\frac{2n+5}{n+1}=\frac{n(2+\frac5n)}{n(1+\frac1n)}=\frac{2+\frac5n}{1+\frac1n}$.

**Étape 2 — Calculer la limite.**
Comme $\frac5n\to0$ et $\frac1n\to0$, on obtient $u_n\to\frac21=2$.

**Étape 3 — Conclure.**
La suite converge vers $2$. On peut aussi calculer $u_n-2=\frac{2n+5-2(n+1)}{n+1}=\frac{3}{n+1}$, qui tend vers $0$, ce qui confirme la limite. La réponse est « 2 ».

> **Conclusion.** La réponse est « 2 ».`,
  ],
  "tle-suites-limites-p11-s3": [
    r`**Étape 1 — Rappeler la définition.**
Une suite $(u_n)$ est géométrique de raison $q$ si $u_{n+1}=q u_n$ pour tout $n$. On en déduit par récurrence $u_n=u_0 q^n$.

**Étape 2 — Identifier la proposition correcte.**
C'est la proposition A : « $u_{n+1}=q u_n$ pour tout $n$, et alors $u_n=u_0 q^n$ ».

**Étape 3 — Éliminer les autres propositions.**
La proposition B décrit une suite arithmétique de raison $q$, avec $u_n=u_0+nq$. La proposition C donne aussi une suite arithmétique. La proposition D est une autre écriture de la proposition B. Seule A convient.

> **Conclusion.** La bonne réponse est la proposition A : « $u_{n+1}=q u_n$ pour tout $n$, et alors $u_n=u_0 q^n$ ».`,
    r`**Étape 1 — Rappeler la formule.**
Pour une suite géométrique, $u_n=u_0 q^n$.

**Étape 2 — Appliquer.**
Ici $u_0=2$ et $q=3$, donc $u_3=2\times3^3=2\times27$.

**Étape 3 — Calculer.**
On obtient $u_3=54$. On peut vérifier les termes : $u_0=2$, $u_1=6$, $u_2=18$, $u_3=54$. La raison $q=3$ signifie que chaque terme est le triple du précédent. Ainsi, $u_3$ s'obtient en multipliant $u_0$ par $3$ trois fois de suite.

> **Conclusion.** La valeur est $\boxed{54}$.`,
    r`**Étape 1 — Rappeler la limite de q^n.**
Si $q>1$, alors $q^n\to+\infty$.

**Étape 2 — Identifier la proposition correcte.**
C'est la proposition B : « tend vers $+\infty$ ».

**Étape 3 — Éliminer les autres propositions.**
La proposition A correspond au cas $|q|<1$. La proposition C correspond au cas $q=1$. La proposition D est fausse : pour $q>1$, la suite $(q^n)$ diverge vers $+\infty$, elle a donc une limite infinie. Seule B convient.

> **Conclusion.** La bonne réponse est la proposition B : « tend vers $+\infty$ ».`,
    r`**Étape 1 — Vérifier A et B.**
Si $q>1$, $q^n\to+\infty$ : A est vraie. Si $q=1$, $q^n=1$ pour tout $n$ : B est vraie.

**Étape 2 — Vérifier C.**
Si $|q|<1$, $q^n\to0$ : C est vraie.

**Étape 3 — Éliminer D.**
La proposition D est fausse : si $q\le-1$, la suite $(q^n)$ diverge. Par exemple, pour $q=-1$, elle alterne entre $1$ et $-1$ et n'a pas de limite.

> **Conclusion.** Les bonnes réponses sont les propositions A : « Si $q>1$, alors $q^n\to+\infty$. », B : « Si $q=1$, alors $q^n=1$ pour tout $n$. » et C : « Si $|q|<1$, alors $q^n\to0$. ».`,
    r`**Étape 1 — Identifier la forme.**
On a $u_n=5\times2^n$, ce qui est de la forme $u_0 q^n$ avec $u_0=5$ et $q=2$.

**Étape 2 — Vérifier le quotient.**
Pour tout $n$, $\frac{u_{n+1}}{u_n}=\frac{5\times2^{n+1}}{5\times2^n}=2$.

**Étape 3 — Conclure.**
La raison de la suite est donc $q=2$. On peut vérifier que $u_0=5$, $u_1=10$, $u_2=20$ : chaque terme est bien le double du précédent. La réponse est « 2 ».

> **Conclusion.** La réponse est « 2 ».`,
    r`**Étape 1 — Écrire la somme.**
$S_3=u_0+u_1+u_2+u_3=1+2+4+8$.

**Étape 2 — Calculer.**
On obtient $S_3=15$. Les termes sont $u_0=1$, $u_1=2$, $u_2=4$, $u_3=8$, et leur somme vaut bien $15$. La somme compte bien $4$ termes, de $k=0$ à $k=3$.

**Étape 3 — Vérifier avec la formule.**
Pour $q=2\ne1$, $S_3=u_0\frac{1-q^4}{1-q}=1\times\frac{1-16}{1-2}=\frac{-15}{-1}=15$. Les deux méthodes concordent.

> **Conclusion.** La valeur est $\boxed{15}$.`,
    r`**Étape 1 — Identifier la raison.**
On a $u_n=3\times\left(\frac12\right)^n$, donc $u_0=3$ et $q=\frac12$.

**Étape 2 — Appliquer la règle.**
Comme $|q|=\frac12<1$, on a $q^n\to0$, donc $u_n=3q^n\to0$. C'est la proposition C.

**Étape 3 — Éliminer les autres propositions.**
La suite ne tend pas vers $+\infty$ car $|q|<1$. Elle ne tend pas vers $3$ : ses termes sont $3$, $1.5$, $0.75$, etc. Elle converge vers $0$, donc elle ne diverge pas. Seule C convient.

> **Conclusion.** La bonne réponse est la proposition C : « $u_n\to0$ ».`,
    r`**Étape 1 — Vérifier A.**
Si $|q|<1$, $q^n\to0$, donc $u_0 q^n\to0$ : A est vraie.

**Étape 2 — Vérifier B et C.**
Si $q>1$ et $u_0>0$, $u_0 q^n\to+\infty$ : B est vraie. Si $q>1$ et $u_0<0$, $u_0 q^n\to-\infty$ : C est vraie.

**Étape 3 — Éliminer D.**
La proposition D est fausse : si $q\le-1$ et $u_0\ne0$, la suite $(u_0 q^n)$ diverge. Par exemple, pour $q=-1$, elle alterne entre $u_0$ et $-u_0$.

> **Conclusion.** Les bonnes réponses sont les propositions A : « Si $|q|<1$, alors $u_0 q^n\to0$. », B : « Si $q>1$ et $u_0>0$, alors $u_0 q^n\to+\infty$. » et C : « Si $q>1$ et $u_0<0$, alors $u_0 q^n\to-\infty$. ».`,
    r`**Étape 1 — Écrire la somme.**
$S_2=u_0+u_1+u_2=2+1+0.5$.

**Étape 2 — Calculer.**
On obtient $S_2=3.5$. Les termes sont $u_0=2$, $u_1=1$, $u_2=0.5$, et leur somme vaut bien $3.5$.

**Étape 3 — Vérifier avec la formule.**
Pour $q=\frac12\ne1$, $S_2=2\times\frac{1-(\frac12)^3}{1-\frac12}=2\times\frac{1-\frac18}{\frac12}=2\times\frac{7/8}{1/2}=2\times\frac74=3.5$. Les deux méthodes concordent.

> **Conclusion.** La valeur est $\boxed{3.5}$.`,
    r`**Étape 1 — Identifier la raison.**
On a $u_n=4\times\left(\frac13\right)^n$, donc $u_0=4$ et $q=\frac13$.

**Étape 2 — Appliquer la règle.**
Comme $|q|=\frac13<1$, on a $q^n\to0$, donc $u_n=4q^n\to0$.

**Étape 3 — Conclure.**
La suite converge vers $0$. Ses premiers termes sont $4$, $\frac43$, $\frac49$, etc., et se rapprochent bien de $0$. On reconnaît le cas $|q|<1$ avec $u_0=4$. La réponse est « 0 ».

> **Conclusion.** La réponse est « 0 ».`,
    r`**Étape 1 — Écrire la somme.**
$S_4=u_0+u_1+u_2+u_3+u_4=3+6+12+24+48$.

**Étape 2 — Calculer.**
On obtient $S_4=93$. Les termes sont $3$, $6$, $12$, $24$, $48$, et leur somme vaut bien $93$. La somme compte $5$ termes, de $k=0$ à $k=4$.

**Étape 3 — Vérifier avec la formule.**
Pour $q=2\ne1$, $S_4=3\times\frac{1-2^5}{1-2}=3\times\frac{1-32}{-1}=3\times31=93$. Les deux méthodes concordent.

> **Conclusion.** La valeur est $\boxed{93}$.`,
    r`**Étape 1 — Identifier la raison.**
On a $u_n=-2\times\left(\frac34\right)^n$, donc $u_0=-2$ et $q=\frac34$.

**Étape 2 — Appliquer la règle.**
Comme $|q|=\frac34<1$, on a $q^n\to0$, donc $u_n=-2q^n\to0$. C'est la proposition D.

**Étape 3 — Éliminer les autres propositions.**
La suite ne tend pas vers $+\infty$ car $|q|<1$. Elle ne tend pas vers $-2$ : ses termes sont $-2$, $-1.5$, $-1.125$, etc. Elle converge vers $0$, donc elle a une limite et ne diverge pas. Seule D convient.

> **Conclusion.** La bonne réponse est la proposition D : « $u_n\to0$ ».`,
    r`**Étape 1 — Vérifier A et B.**
Pour $q\ne1$, la somme des termes d'une suite géométrique est $S_n=u_0\frac{1-q^{n+1}}{1-q}$ : A est vraie. Pour $q=1$, $u_k=u_0$ pour tout $k$, donc $S_n=(n+1)u_0$ : B est vraie.

**Étape 2 — Vérifier C.**
Si $|q|<1$, alors $q^{n+1}\to0$, donc $S_n\to u_0\frac{1-0}{1-q}=\frac{u_0}{1-q}$ : C est vraie.

**Étape 3 — Éliminer D.**
La proposition D est fausse : la formule $\frac{u_0}{1-q}$ ne s'applique que si $|q|<1$. Pour $q=2$, la somme $S_n$ tend vers $+\infty$ (si $u_0>0$) et n'a pas de limite finie.

> **Conclusion.** Les bonnes réponses sont les propositions A : « Pour $q\ne1$, $S_n=\sum_{k=0}^{n}u_0 q^k=u_0\frac{1-q^{n+1}}{1-q}$. », B : « Pour $q=1$, $S_n=(n+1)u_0$. » et C : « Si $|q|<1$, alors $\lim S_n=\frac{u_0}{1-q}$. ».`,
    r`**Étape 1 — Vérifier la condition.**
On a $u_0=4$ et $q=\frac12$, donc $|q|=\frac12<1$. La formule de la limite de la somme s'applique.

**Étape 2 — Appliquer la formule.**
$\lim S_n=\frac{u_0}{1-q}=\frac{4}{1-\frac12}$.

**Étape 3 — Calculer.**
On obtient $\frac{4}{\frac12}=8$. La somme converge vers $8$. On peut vérifier que les sommes partielles $S_0=4$, $S_1=6$, $S_2=7$, $S_3=7.5$ se rapprochent bien de $8$.

> **Conclusion.** La valeur est $\boxed{8}$.`,
    r`**Étape 1 — Identifier le cas.**
On a $u_0=5$ et $q=1$. La suite est constante : $u_n=5$ pour tout $n$.

**Étape 2 — Appliquer la formule.**
Pour $q=1$, $S_n=(n+1)u_0$. Pour $n=3$, $S_3=(3+1)\times5$.

**Étape 3 — Calculer.**
On obtient $S_3=4\times5=20$. Les termes sont $u_0=u_1=u_2=u_3=5$, et leur somme vaut bien $4\times5=20$. La somme compte $4$ termes égaux à $5$. La réponse est « 20 ».

> **Conclusion.** La réponse est « 20 ».`,
    r`**Étape 1 — Identifier la raison.**
On a $u_n=5\times\left(\frac32\right)^n$, donc $u_0=5$ et $q=\frac32$.

**Étape 2 — Appliquer la règle.**
Comme $q=\frac32>1$ et $u_0=5>0$, on a $u_n\to+\infty$. C'est la proposition A.

**Étape 3 — Éliminer les autres propositions.**
La proposition B est fausse car $q>1$. La proposition C est fausse : la suite n'est pas constante et ses termes croissent. La proposition D est fausse : la formule $\frac{u_0}{1-q}$ ne s'applique que si $|q|<1$, ce qui n'est pas le cas ici. Seule A convient.

> **Conclusion.** La bonne réponse est la proposition A : « $u_n\to+\infty$ ».`,
    r`**Étape 1 — Vérifier A.**
Si $u_{n+1}=q u_n$ pour tout $n$, alors $u_n=u_0 q^n$ : A est vraie.

**Étape 2 — Vérifier B et C.**
Si $q\le-1$ et $u_0\ne0$, la suite $(u_0 q^n)$ diverge : B est vraie. Si $|q|<1$, alors $q^n\to0$, donc $u_0 q^n\to0$, et la somme $S_n\to\frac{u_0}{1-q}$ : C est vraie.

**Étape 3 — Éliminer D.**
La proposition D est fausse : pour $q=-1$, la suite $((-1)^n)$ alterne entre $1$ et $-1$ et ne tend pas vers $0$.

> **Conclusion.** Les bonnes réponses sont les propositions A : « Si $u_{n+1}=q u_n$ pour tout $n$, alors $u_n=u_0 q^n$. », B : « Si $q\le-1$ et $u_0\ne0$, alors la suite $(u_0 q^n)$ diverge. » et C : « Si $|q|<1$, alors $u_0 q^n\to0$ et $S_n\to\frac{u_0}{1-q}$. ».`,
    r`**Étape 1 — Vérifier la condition.**
On a $u_0=6$ et $q=\frac13$, donc $|q|=\frac13<1$. La formule de la limite de la somme s'applique.

**Étape 2 — Appliquer la formule.**
$\lim S_n=\frac{u_0}{1-q}=\frac{6}{1-\frac13}$.

**Étape 3 — Calculer.**
On obtient $\frac{6}{\frac23}=6\times\frac32=9$. La somme converge vers $9$. On peut vérifier que $S_0=6$, $S_1=8$, $S_2\approx8.67$ se rapprochent bien de $9$.

> **Conclusion.** La valeur est $\boxed{9}$.`,
    r`**Étape 1 — Écrire la somme.**
$S_3=u_0+u_1+u_2+u_3=1+3+9+27$.

**Étape 2 — Calculer.**
On obtient $S_3=40$. Les termes sont $u_0=1$, $u_1=3$, $u_2=9$, $u_3=27$, et leur somme vaut bien $40$. La somme compte $4$ termes, de $k=0$ à $k=3$.

**Étape 3 — Vérifier avec la formule.**
Pour $q=3\ne1$, $S_3=1\times\frac{1-3^4}{1-3}=\frac{1-81}{-2}=\frac{-80}{-2}=40$. Les deux méthodes concordent.

> **Conclusion.** La valeur est $\boxed{40}$.`,
    r`**Étape 1 — Identifier la raison.**
On a $u_n=7\times\left(\frac45\right)^n$, donc $u_0=7$ et $q=\frac45$.

**Étape 2 — Appliquer la règle.**
Comme $|q|=\frac45<1$, on a $q^n\to0$, donc $u_n=7q^n\to0$.

**Étape 3 — Conclure.**
La suite converge vers $0$. Ses premiers termes sont $7$, $5.6$, $4.48$, etc., et se rapprochent bien de $0$. On reconnaît le cas $|q|<1$ avec $u_0=7$. La réponse est « 0 ».

> **Conclusion.** La réponse est « 0 ».`,
  ],
  "tle-suites-limites-p11-s4": [
    r`**Étape 1 — Rappeler le théorème de comparaison.**
Si $u_n\le v_n$ à partir d'un rang et si $u_n\to+\infty$, alors $v_n\to+\infty$.

**Étape 2 — Identifier la proposition correcte.**
C'est la proposition A : « $v_n\to+\infty$ ».

**Étape 3 — Éliminer les autres propositions.**
La proposition B est fausse : si $v_n\ge u_n$ et que $u_n$ devient arbitrairement grand, $v_n$ ne peut pas tendre vers $-\infty$. La proposition C est fausse : $v_n$ est au moins aussi grand que $u_n$, donc ne tend pas vers $0$. La proposition D est fausse : le théorème de comparaison permet justement de conclure. Seule A convient.

> **Conclusion.** La bonne réponse est la proposition A : « $v_n\to+\infty$ ».`,
    r`**Étape 1 — Appliquer le théorème de comparaison.**
On a $u_n=n\le n^2=v_n$ pour tout $n\ge1$ et $u_n\to+\infty$. Donc $v_n\to+\infty$.

**Étape 2 — En déduire la limite de l'inverse.**
Si $v_n\to+\infty$, alors $\frac{1}{v_n}\to0$.

**Étape 3 — Conclure.**
La limite de $\frac{1}{v_n}$ est donc $0$. On peut vérifier directement que $\frac{1}{v_n}=\frac{1}{n^2}\to0$. Plus généralement, si $v_n\to+\infty$, alors son inverse $\frac{1}{v_n}$ tend vers $0$.

> **Conclusion.** La valeur est $\boxed{0}$.`,
    r`**Étape 1 — Rappeler le théorème des gendarmes.**
Si $a_n\le u_n\le b_n$ à partir d'un rang et si $a_n\to L$ et $b_n\to L$, alors $u_n\to L$.

**Étape 2 — Identifier la proposition correcte.**
C'est la proposition B : « $u_n\to L$ ».

**Étape 3 — Éliminer les autres propositions.**
La proposition A est fausse : une suite encadrée par deux suites qui tendent vers $L$ ne peut pas tendre vers $+\infty$. La proposition C est fausse : le théorème garantit l'existence de la limite. La proposition D est fausse sauf si $L=0$, ce qui n'est pas supposé. Seule B convient.

> **Conclusion.** La bonne réponse est la proposition B : « $u_n\to L$ ».`,
    r`**Étape 1 — Vérifier A et B.**
Si $u_n\le v_n$ à partir d'un rang et $u_n\to+\infty$, alors $v_n\to+\infty$ : A est vraie. Si $u_n\le v_n$ et $v_n\to-\infty$, alors $u_n\to-\infty$ : B est vraie.

**Étape 2 — Vérifier C.**
C'est le théorème des gendarmes : C est vraie.

**Étape 3 — Éliminer D.**
La proposition D est fausse : si $a_n\to0$ et $b_n\to1$, les deux bornes ne tendent pas vers la même limite, donc on ne peut pas conclure que $u_n\to0$. Par exemple, $u_n=\frac12$ est encadrée par $0$ et $1$ mais ne tend pas vers $0$.

> **Conclusion.** Les bonnes réponses sont les propositions A : « Si $u_n\le v_n$ à partir d'un rang et $u_n\to+\infty$, alors $v_n\to+\infty$. », B : « Si $u_n\le v_n$ à partir d'un rang et $v_n\to-\infty$, alors $u_n\to-\infty$. » et C : « Si $a_n\le u_n\le b_n$ à partir d'un rang et $a_n\to L$, $b_n\to L$, alors $u_n\to L$. ».`,
    r`**Étape 1 — Majorer la valeur absolue.**
Pour tout $n\ge1$, $|\sin(n)|\le1$, donc $|u_n|=\left|\frac{\sin(n)}{n}\right|\le\frac1n$.

**Étape 2 — Appliquer le théorème des gendarmes.**
Comme $\frac1n\to0$, on a $|u_n-0|\le\frac1n$ avec $\frac1n\to0$, donc $u_n\to0$.

**Étape 3 — Conclure.**
La suite converge vers $0$. On peut aussi l'encadrer directement : $-\frac1n\le u_n\le\frac1n$, et les deux bornes tendent vers $0$. La réponse est « 0 ».

> **Conclusion.** La réponse est « 0 ».`,
    r`**Étape 1 — Calculer l'écart à 2.**
$u_n-2=\frac{(-1)^n}{n}$, donc $|u_n-2|=\frac1n$.

**Étape 2 — Appliquer le théorème des gendarmes.**
Comme $\frac1n\to0$, on a $|u_n-2|\le\frac1n$ avec $\frac1n\to0$, donc $u_n\to2$.

**Étape 3 — Conclure.**
La suite converge vers $2$. Le résultat est cohérent avec l'encadrement $2-\frac1n\le u_n\le2+\frac1n$ : les deux bornes tendent bien vers $2$ quand $n$ tend vers $+\infty$.

> **Conclusion.** La valeur est $\boxed{2}$.`,
    r`**Étape 1 — Encadrer le numérateur.**
Pour tout $n$, $-1\le\cos(n)\le1$, donc $1\le2+\cos(n)\le3$.

**Étape 2 — Encadrer u_n.**
Comme $n>0$, on obtient $\frac1n\le u_n\le\frac3n$.

**Étape 3 — Conclure.**
Les deux bornes $\frac1n$ et $\frac3n$ tendent vers $0$. Par le théorème des gendarmes, $u_n\to0$. C'est la proposition C. Les autres propositions sont donc fausses.

> **Conclusion.** La bonne réponse est la proposition C : « $u_n\to0$ ».`,
    r`**Étape 1 — Vérifier A.**
Si $|u_n-L|\le v_n$ à partir d'un rang et $v_n\to0$, alors $u_n\to L$ : A est vraie.

**Étape 2 — Vérifier B et C.**
Pour $u_n=\frac{\sin(n)}{n}$, on a $|u_n|\le\frac1n$ et $\frac1n\to0$, donc $u_n\to0$ : B est vraie. Le théorème des gendarmes s'applique si $a_n\le u_n\le b_n$ avec $a_n\to L$ et $b_n\to L$ : C est vraie.

**Étape 3 — Éliminer D.**
La proposition D est fausse : si $a_n\to0$ et $b_n\to2$, les bornes ne tendent pas vers la même limite. Par exemple, $u_n=1$ est encadrée par $0$ et $2$ mais ne tend pas vers $0$.

> **Conclusion.** Les bonnes réponses sont les propositions A : « Si $|u_n-L|\le v_n$ à partir d'un rang et $v_n\to0$, alors $u_n\to L$. », B : « Pour $u_n=\frac{\sin(n)}{n}$, on a $|u_n|\le\frac1n$ et donc $u_n\to0$. » et C : « Si $a_n\le u_n\le b_n$ avec $a_n\to L$ et $b_n\to L$, alors $u_n\to L$. ».`,
    r`**Étape 1 — Calculer l'écart à 3.**
$u_n-3=\frac{(-1)^n}{n+1}$, donc $|u_n-3|=\frac1{n+1}$.

**Étape 2 — Appliquer le théorème des gendarmes.**
Comme $\frac1{n+1}\to0$, on a $|u_n-3|\le\frac1{n+1}$ avec $\frac1{n+1}\to0$, donc $u_n\to3$.

**Étape 3 — Conclure.**
La suite converge vers $3$. On peut aussi l'encadrer par $3-\frac1{n+1}$ et $3+\frac1{n+1}$ : ces deux bornes tendent vers $3$, ce qui confirme le résultat.

> **Conclusion.** La valeur est $\boxed{3}$.`,
    r`**Étape 1 — Comparer les deux suites.**
Pour tout $n\ge1$, $v_n=n^2+n\ge n^2=u_n$.

**Étape 2 — Appliquer le théorème de comparaison.**
Comme $u_n=n^2\to+\infty$, on a $v_n\to+\infty$.

**Étape 3 — Conclure.**
La suite $(v_n)$ diverge vers $+\infty$, donc elle ne converge pas. On peut aussi écrire $v_n=n(n+1)$ et remarquer que les deux facteurs tendent vers $+\infty$. La réponse est « non ».

> **Conclusion.** La réponse est « non ».`,
    r`**Étape 1 — Simplifier l'expression.**
Pour $n\ge1$, $u_n=\frac{(-1)^n+3n}{n}=3+\frac{(-1)^n}{n}$.

**Étape 2 — Calculer l'écart à 3.**
Comme $|(-1)^n|=1$, on a $|u_n-3|=\frac1n$. On en déduit l'encadrement $3-\frac1n\le u_n\le3+\frac1n$.

**Étape 3 — Conclure.**
Comme $\frac1n\to0$, on a $u_n\to3$. La suite converge vers $3$. On peut vérifier que $u_1=2$, $u_2=3.5$, $u_3\approx2.67$ : les termes restent proches de $3$ et l'écart diminue.

> **Conclusion.** La valeur est $\boxed{3}$.`,
    r`**Étape 1 — Encadrer le numérateur.**
Pour tout $n$, $-1\le\sin(n)\le1$, donc $n-1\le n+\sin(n)\le n+1$.

**Étape 2 — Encadrer u_n.**
Comme $n+1>0$, on obtient $\frac{n-1}{n+1}\le u_n\le1$.

**Étape 3 — Conclure.**
Or $\frac{n-1}{n+1}\to1$ et $1\to1$. Par le théorème des gendarmes, $u_n\to1$. C'est la proposition D. Les autres propositions sont donc fausses.

> **Conclusion.** La bonne réponse est la proposition D : « $u_n\to1$ ».`,
    r`**Étape 1 — Vérifier A et B.**
Si $u_n\le v_n$ à partir d'un rang et $u_n\to+\infty$, alors $v_n\to+\infty$ : A est vraie. Si $u_n\le v_n$ et $v_n\to-\infty$, alors $u_n\to-\infty$ : B est vraie.

**Étape 2 — Vérifier C.**
Si $|u_n-L|\le v_n$ et $v_n\to0$, alors $u_n\to L$ : C est vraie.

**Étape 3 — Éliminer D.**
La proposition D est fausse : si $u_n\le v_n$ et $u_n\to0$, on ne peut pas conclure que $v_n\to0$. Par exemple, $u_n=0$ et $v_n=1$ vérifient $u_n\le v_n$ et $u_n\to0$, mais $v_n$ ne tend pas vers $0$.

> **Conclusion.** Les bonnes réponses sont les propositions A : « Si $u_n\le v_n$ à partir d'un rang et $u_n\to+\infty$, alors $v_n\to+\infty$. », B : « Si $u_n\le v_n$ à partir d'un rang et $v_n\to-\infty$, alors $u_n\to-\infty$. » et C : « Si $|u_n-L|\le v_n$ à partir d'un rang et $v_n\to0$, alors $u_n\to L$. ».`,
    r`**Étape 1 — Calculer l'écart à 5.**
$u_n-5=\frac{\cos(n)}{n}$, donc $|u_n-5|=\frac{|\cos(n)|}{n}\le\frac1n$.

**Étape 2 — Appliquer le théorème des gendarmes.**
Comme $\frac1n\to0$, on a $|u_n-5|\le\frac1n$ avec $\frac1n\to0$, donc $u_n\to5$.

**Étape 3 — Conclure.**
La suite converge vers $5$. On peut aussi l'encadrer par $5-\frac1n$ et $5+\frac1n$ : ces deux bornes tendent vers $5$, ce qui confirme le résultat.

> **Conclusion.** La valeur est $\boxed{5}$.`,
    r`**Étape 1 — Simplifier l'expression.**
Pour $n\ge1$, $u_n=\frac{2n+\sin(n)}{n}=2+\frac{\sin(n)}{n}$.

**Étape 2 — Majorer l'écart à 2.**
Pour tout $n$, $|\sin(n)|\le1$, donc $|u_n-2|=\frac{|\sin(n)|}{n}\le\frac1n$.

**Étape 3 — Conclure.**
Comme $\frac1n\to0$, on a $u_n\to2$. On peut aussi encadrer $u_n$ par $2-\frac1n$ et $2+\frac1n$, qui tendent toutes deux vers $2$. La réponse est « 2 ».

> **Conclusion.** La réponse est « 2 ».`,
    r`**Étape 1 — Encadrer le numérateur.**
Pour tout $n$, $-1\le(-1)^n\le1$, donc $2n-1\le2n+(-1)^n\le2n+1$.

**Étape 2 — Encadrer u_n.**
Comme $n+1>0$, on obtient $\frac{2n-1}{n+1}\le u_n\le\frac{2n+1}{n+1}$.

**Étape 3 — Conclure.**
Or $\frac{2n-1}{n+1}\to2$ et $\frac{2n+1}{n+1}\to2$. Par le théorème des gendarmes, $u_n\to2$. C'est la proposition A. Les autres propositions sont donc fausses.

> **Conclusion.** La bonne réponse est la proposition A : « $u_n\to2$ ».`,
    r`**Étape 1 — Vérifier A.**
Le théorème des gendarmes permet de conclure que $u_n\to L$ si $a_n\le u_n\le b_n$ à partir d'un rang et $a_n\to L$, $b_n\to L$ : A est vraie.

**Étape 2 — Vérifier B et C.**
Si $|u_n-L|\le v_n$ à partir d'un rang et $v_n\to0$, alors $u_n\to L$ : B est vraie. Si $u_n\ge v_n$ à partir d'un rang et $v_n\to+\infty$, alors $u_n\to+\infty$ : C est vraie.

**Étape 3 — Éliminer D.**
La proposition D est fausse : si $a_n\to0$ et $b_n\to1$, les bornes ne tendent pas vers la même limite. Par exemple, $u_n=\frac12$ est encadrée par $0$ et $1$ mais ne tend pas vers $0$.

> **Conclusion.** Les bonnes réponses sont les propositions A : « Le théorème des gendarmes permet de conclure que $u_n\to L$ si $a_n\le u_n\le b_n$ à partir d'un rang et $a_n\to L$, $b_n\to L$. », B : « Si $|u_n-L|\le v_n$ à partir d'un rang et $v_n\to0$, alors $u_n\to L$. » et C : « Si $u_n\ge v_n$ à partir d'un rang et $v_n\to+\infty$, alors $u_n\to+\infty$. ».`,
    r`**Étape 1 — Simplifier l'expression.**
Pour $n\ge1$, $u_n=\frac{4n+\sin(n)}{2n}=2+\frac{\sin(n)}{2n}$.

**Étape 2 — Majorer l'écart à 2.**
$|u_n-2|=\frac{|\sin(n)|}{2n}\le\frac{1}{2n}$.

**Étape 3 — Conclure.**
Comme $\frac{1}{2n}\to0$, on a $u_n\to2$. La suite converge vers $2$. On peut vérifier que $u_1=2+\frac{\sin(1)}{2}\approx2.42$ et que l'écart à $2$ diminue comme $\frac{1}{2n}$.

> **Conclusion.** La valeur est $\boxed{2}$.`,
    r`**Étape 1 — Encadrer le numérateur.**
Pour tout $n$, $-1\le\cos(n)\le1$, donc $3n-2\le3n+2\cos(n)\le3n+2$.

**Étape 2 — Encadrer u_n.**
Comme $n+1>0$, on obtient $\frac{3n-2}{n+1}\le u_n\le\frac{3n+2}{n+1}$.

**Étape 3 — Conclure.**
Or $\frac{3n-2}{n+1}\to3$ et $\frac{3n+2}{n+1}\to3$ : en effet, $\frac{3n-2}{n+1}=3-\frac{5}{n+1}$ et $\frac{3n+2}{n+1}=3-\frac{1}{n+1}$. Par le théorème des gendarmes, $u_n\to3$. La suite converge vers $3$.

> **Conclusion.** La valeur est $\boxed{3}$.`,
    r`**Étape 1 — Majorer la valeur absolue.**
Pour tout $n\ge1$, $|\sin(n)+2|\le|\sin(n)|+2\le3$, donc $|u_n|\le\frac3n$.

**Étape 2 — Appliquer le théorème des gendarmes.**
Comme $\frac3n\to0$, on a $|u_n|\le\frac3n$ avec $\frac3n\to0$, donc $u_n\to0$.

**Étape 3 — Conclure.**
La suite converge vers $0$. On peut aussi l'encadrer par $-\frac3n$ et $\frac3n$, qui tendent toutes deux vers $0$. La réponse est « 0 ».

> **Conclusion.** La réponse est « 0 ».`,
  ],
  "tle-suites-limites-p11-s5": [
    r`**Étape 1 — Identifier la limite de $1/n$.**
On sait que $\lim_{n\to+\infty}\frac{1}{n}=0$. La suite $(u_n)$ est donc convergente.

**Étape 2 — Utiliser les opérations sur les limites.**
On a $u_n=3-\frac{1}{n}$, donc $\lim_{n\to+\infty}u_n=3-0$.

**Étape 3 — Conclure.**
Ainsi $\lim_{n\to+\infty}u_n=3$. La valeur cherchée est $3$. La suite est effectivement croissante et majorée par $3$, ce qui est cohérent avec le théorème de convergence monotone.

> **Conclusion.** La valeur cherchée est $\boxed{3}$.`,
    r`**Étape 1 — Énoncer le théorème de convergence monotone.**
Le cours affirme que toute suite croissante et majorée est convergente. De même, toute suite décroissante et minorée est convergente.

**Étape 2 — Identifier la proposition.**
La proposition C correspond exactement à ce théorème. A est le cas d'une suite croissante non majorée, B est contraire à l'hypothèse et D est faux : la limite n'est pas forcément $0$.

**Étape 3 — Vérifier sur un exemple.**
La suite $u_n=3-\frac{1}{n}$ est croissante et majorée par $3$ ; elle converge vers $3$, et non vers $0$ ou $+\infty$. La proposition C est correcte.

> **Conclusion.** La bonne réponse est la proposition C : « elle converge ».`,
    r`**Étape 1 — Rappeler le théorème.**
Toute suite croissante et majorée est convergente. Il s'agit du théorème de convergence monotone.

**Étape 2 — Appliquer l'hypothèse.**
La suite $(u_n)$ est donnée croissante et majorée : les deux conditions du théorème sont réunies. Elle admet donc une limite finie.

**Étape 3 — Conclure.**
La réponse est positive. Par exemple, la suite $u_n=3-\frac{1}{n}$ est croissante, majorée par $3$ et converge vers $3$. La convergence est assurée sans connaître explicitement la limite.

> **Conclusion.** La réponse est « oui » : une suite croissante et majorée est convergente.`,
    r`**Étape 1 — Identifier la limite de $1/n$.**
On a $\lim_{n\to+\infty}\frac{1}{n}=0$. La suite $u_n=2+\frac{1}{n}$ est donc convergente.

**Étape 2 — Utiliser les opérations sur les limites.**
On obtient $\lim_{n\to+\infty}u_n=2+0$.

**Étape 3 — Conclure.**
Ainsi $\lim_{n\to+\infty}u_n=2$. La valeur cherchée est $2$. La suite est décroissante et minorée par $2$, ce qui confirme sa convergence.

> **Conclusion.** La valeur cherchée est $\boxed{2}$.`,
    r`**Étape 1 — Énoncer le théorème.**
Toute suite décroissante et minorée est convergente. C'est l'énoncé analogue du théorème de convergence monotone pour les suites décroissantes.

**Étape 2 — Identifier la proposition.**
La proposition A correspond à ce théorème. B est le cas d'une suite décroissante non minorée, C est contraire à l'hypothèse et D est faux car la suite est convergente.

**Étape 3 — Vérifier sur un exemple.**
La suite $u_n=2+\frac{1}{n}$ est décroissante et minorée par $2$ ; elle converge vers $2$. La proposition A est correcte.

> **Conclusion.** La bonne réponse est la proposition A : « converge ».`,
    r`**Étape 1 — Identifier la limite de $2/n$.**
On a $\lim_{n\to+\infty}\frac{2}{n}=0$. La suite $u_n=5-\frac{2}{n}$ est donc convergente.

**Étape 2 — Utiliser les opérations sur les limites.**
On obtient $\lim_{n\to+\infty}u_n=5-0$.

**Étape 3 — Conclure.**
Ainsi $\lim_{n\to+\infty}u_n=5$. La valeur cherchée est $5$. La suite est croissante et majorée par $5$, ce qui est cohérent avec le théorème de convergence monotone.

> **Conclusion.** La valeur cherchée est $\boxed{5}$.`,
    r`**Étape 1 — Énoncer le théorème.**
Si une suite est croissante et non majorée, alors elle tend vers $+\infty$. En effet, pour tout réel $A$, il existe un rang à partir duquel $u_n>A$.

**Étape 2 — Identifier la proposition.**
La proposition D correspond à ce théorème. A et B sont contraires aux hypothèses, C est faux car une suite croissante non majorée ne peut pas tendre vers $-\infty$.

**Étape 3 — Vérifier sur un exemple.**
La suite $u_n=n$ est croissante et non majorée : elle tend vers $+\infty$. La proposition D est correcte.

> **Conclusion.** La bonne réponse est la proposition D : « tend vers $+\infty$ ».`,
    r`**Étape 1 — Énoncer le théorème.**
Si une suite est décroissante et non minorée, alors elle tend vers $-\infty$. En effet, pour tout réel $A$, il existe un rang à partir duquel $u_n<A$.

**Étape 2 — Appliquer l'hypothèse.**
La suite $(u_n)$ est décroissante et non minorée : les conditions du théorème sont réunies. Elle n'admet donc pas de limite finie et tend vers $-\infty$.

**Étape 3 — Conclure.**
La réponse est positive. Par exemple, la suite $u_n=-n$ est décroissante et non minorée : elle tend vers $-\infty$.

> **Conclusion.** La réponse est « oui » : une suite décroissante non minorée tend vers $-\infty$.`,
    r`**Étape 1 — Vérifier A et B.**
A est le théorème de convergence monotone pour les suites croissantes : vraie. B est l'énoncé analogue pour les suites décroissantes : vraie.

**Étape 2 — Réfuter C et vérifier D.**
C est fausse : la suite $u_n=n$ est croissante mais non majorée, elle diverge vers $+\infty$. D est vraie : une suite croissante non majorée tend vers $+\infty$.

**Étape 3 — Conclure.**
Les affirmations A, B et D sont vraies, C est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « toute suite croissante et majorée converge », la proposition B : « toute suite décroissante et minorée converge » et la proposition D : « toute suite croissante non majorée tend vers $+\infty$ ».`,
    r`**Étape 1 — Étudier la monotonie.**
On a $u_{n+1}-u_n=\left(2-\frac{1}{n+1}\right)-\left(2-\frac{1}{n}\right)=\frac{1}{n}-\frac{1}{n+1}=\frac{1}{n(n+1)}>0$. La suite est donc croissante.

**Étape 2 — Étudier la majoration.**
Pour tout $n\ge 1$, $\frac{1}{n}>0$, donc $u_n=2-\frac{1}{n}<2$. La suite est majorée par $2$.

**Étape 3 — Éliminer les distracteurs.**
La suite est croissante et majorée, ce qui correspond à B. A est faux car elle n'est pas décroissante, C est faux car elle est majorée et D est faux car elle est minorée par $u_1=1$.

> **Conclusion.** La bonne réponse est la proposition B : « croissante et majorée ».`,
    r`**Étape 1 — Utiliser la majoration.**
On sait que $u_n\le 4$ pour tout $n$. La suite $(u_n)$ est croissante et majorée par $4$, donc elle converge vers une limite $L$.

**Étape 2 — Passer à la limite dans l'inégalité.**
Comme $u_n\le 4$ pour tout $n$ et que $(u_n)$ converge vers $L$, le passage à la limite dans les inégalités donne $L\le 4$.

**Étape 3 — Montrer que le maximum est atteint.**
La valeur $L=4$ est possible : la suite constante égale à $4$ est croissante, majorée par $4$ et converge vers $4$. La valeur maximale possible de $L$ est donc $4$.

> **Conclusion.** La valeur cherchée est $\boxed{4}$.`,
    r`**Étape 1 — Rappeler le théorème de passage à la limite.**
Si deux suites convergent et vérifient $u_n\le v_n$ à partir d'un certain rang, alors leurs limites respectent la même inégalité : $\lim u_n\le\lim v_n$.

**Étape 2 — Identifier la proposition.**
La proposition C correspond à ce théorème. A est contraire au résultat, B est faux car l'inégalité peut être stricte, et D est faux car on peut bien comparer les limites.

**Étape 3 — Vérifier sur un exemple.**
Pour $u_n=1-\frac{1}{n}$ et $v_n=1+\frac{1}{n}$, on a $u_n\le v_n$ et $\lim u_n=\lim v_n=1$. Pour $u_n=0$ et $v_n=1$, on a $0\le 1$ et $0<1$. Dans les deux cas, on a bien $\lim u_n\le\lim v_n$.

> **Conclusion.** La bonne réponse est la proposition C : « $\lim u_n\le\lim v_n$ ».`,
    r`**Étape 1 — Utiliser la convergence.**
Soit $(u_n)$ croissante et convergente vers $L$. Pour tout entier $n$, la suite est croissante, donc $u_k\ge u_n$ pour tout $k\ge n$.

**Étape 2 — Passer à la limite.**
En faisant tendre $k$ vers $+\infty$ dans l'inégalité $u_k\ge u_n$, on obtient $L\ge u_n$. Ainsi $u_n\le L$ pour tout $n$.

**Étape 3 — Conclure.**
La réponse est positive. La limite d'une suite croissante est un majorant de tous les termes. Pour $u_n=3-\frac{1}{n}$, on a bien $u_n<3=L$ pour tout $n\ge 1$.

> **Conclusion.** La réponse est « oui » : si $(u_n)$ est croissante et converge vers $L$, alors $u_n\le L$ pour tout $n$.`,
    r`**Étape 1 — Vérifier A et C.**
A est la propriété du cours : la limite d'une suite croissante majore tous les termes : vraie. C est le théorème de passage à la limite dans les inégalités pour deux suites convergentes : vraie.

**Étape 2 — Réfuter B et vérifier D.**
B est fausse : $u_n\le v_n$ et $u_n\to 5$ donnent seulement $\lim v_n\ge 5$ si $(v_n)$ converge ; rien n'oblige $v_n$ à tendre vers $5$. Par exemple $u_n=5$ et $v_n=6$ vérifient $u_n\le v_n$ mais $v_n\to 6\ne 5$. D est vraie : c'est le théorème de divergence pour une suite croissante non majorée.

**Étape 3 — Conclure.**
Les affirmations A, C et D sont vraies, B est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « si $(u_n)$ est croissante et converge vers $L$, alors $u_n\le L$ pour tout $n$ », la proposition C : « si $u_n\le v_n$ à partir d'un rang et les deux convergent, alors $\lim u_n\le\lim v_n$ » et la proposition D : « une suite croissante non majorée tend vers $+\infty$ ».`,
    r`**Étape 1 — Identifier la limite de $1/2^n$.**
On a $u_n=1-\frac{1}{2^n}=1-\left(\frac12\right)^n$. Comme $\left|\frac12\right|<1$, on a $\left(\frac12\right)^n\to 0$.

**Étape 2 — Utiliser les opérations sur les limites.**
On obtient $\lim_{n\to+\infty}u_n=1-0$.

**Étape 3 — Conclure.**
Ainsi $\lim_{n\to+\infty}u_n=1$. La valeur cherchée est $1$. La suite est croissante et majorée par $1$, ce qui est cohérent avec le théorème de convergence monotone.

> **Conclusion.** La valeur cherchée est $\boxed{1}$.`,
    r`**Étape 1 — Identifier la convergence.**
La suite $(u_n)$ est croissante et majorée par $3$. D'après le théorème de convergence monotone, elle converge vers une limite finie $L$.

**Étape 2 — Passer à la limite dans la relation.**
Pour tout $n$, $u_{n+1}=\frac{u_n+3}{2}$. En passant à la limite lorsque $n\to+\infty$, on obtient $L=\frac{L+3}{2}$.

**Étape 3 — Résoudre l'équation.**
On a $2L=L+3$, donc $L=3$. La valeur cherchée est $3$. On vérifie que $u_0=0$, $u_1=1{,}5$, $u_2=2{,}25$ se rapprochent bien de $3$.

> **Conclusion.** La valeur cherchée est $\boxed{3}$.`,
    r`**Étape 1 — Utiliser la majoration.**
On sait que $u_n\le 5$ pour tout $n$. La suite étant croissante et majorée par $5$, elle converge vers une limite $L$.

**Étape 2 — Passer à la limite.**
Le passage à la limite dans l'inégalité $u_n\le 5$ donne $L\le 5$. Ainsi B et C sont faux en général.

**Étape 3 — Éliminer les distracteurs.**
A est correcte. D n'a pas de raison d'être vrai : par exemple, la suite $u_n=3-\frac{1}{n}$ est croissante, majorée par $5$ et converge vers $3\ne 0$. Seule A convient.

> **Conclusion.** La bonne réponse est la proposition A : « $L\le 5$ ».`,
    r`**Étape 1 — Étudier la suite $(u_n)$.**
On a $u_0=1$, $u_1=-1$, $u_2=1$. La suite alterne entre $1$ et $-1$ : elle n'est pas croissante puisque $u_1<u_0$.

**Étape 2 — Examiner la majoration.**
La suite est majorée par $1$, mais cela ne suffit pas : il faut être à la fois croissante et majorée pour appliquer le théorème de convergence monotone.

**Étape 3 — Conclure.**
La suite n'est pas croissante et majorée, et elle ne converge d'ailleurs pas. La réponse est négative. La condition de monotonie est indispensable dans le théorème.

> **Conclusion.** La réponse est « non » : la suite définie par $u_n=(-1)^n$ n'est pas croissante et majorée.`,
    r`**Étape 1 — Étudier A et B.**
A : $u_n=3-\frac{1}{n}$ pour $n\ge 1$ est croissante et majorée par $3$, donc convergente vers $3$ : vrai. B : $u_n=\frac{n}{n+1}=1-\frac{1}{n+1}$ est croissante et majorée par $1$, donc convergente vers $1$ : vrai.

**Étape 2 — Étudier C et D.**
C : $u_n=2+\left(-\frac12\right)^n$ est la somme de la suite constante $2$ et d'une suite géométrique de raison $-\frac12$, de module inférieur à $1$ ; elle converge vers $2$ : vrai. D : $u_n=2^n$ est géométrique de raison $2>1$, elle tend vers $+\infty$ : faux.

**Étape 3 — Conclure.**
Les suites A, B et C convergent, D diverge.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $u_n=3-\frac{1}{n}$ pour $n\ge 1$ », la proposition B : « $u_n=\frac{n}{n+1}$ » et la proposition C : « $u_n=2+\left(-\frac12\right)^n$ ».`,
    r`**Étape 1 — Identifier la convergence.**
La suite $(u_n)$ est croissante et majorée par $2$. D'après le théorème de convergence monotone, elle converge vers une limite finie $L$.

**Étape 2 — Passer à la limite.**
La relation $u_{n+1}=\frac{u_n+2}{2}$ donne, en passant à la limite, $L=\frac{L+2}{2}$.

**Étape 3 — Résoudre.**
On a $2L=L+2$, donc $L=2$. La valeur cherchée est $2$. On vérifie que $u_0=1$, $u_1=1{,}5$, $u_2=1{,}75$ se rapprochent de $2$.

> **Conclusion.** La valeur cherchée est $\boxed{2}$.`,
  ],
  "tle-suites-limites-p11-s7": [
    r`**Étape 1 — Écrire l'équation du point fixe.**
Un point fixe de $f(x)=3x+2$ vérifie $f(\alpha)=\alpha$, soit $3\alpha+2=\alpha$.

**Étape 2 — Résoudre.**
On obtient $2\alpha=-2$.

**Étape 3 — Conclure.**
Ainsi $\alpha=-1$. La valeur cherchée est $-1$. On peut vérifier que $f(-1)=3\times(-1)+2=-1$. La suite $u_n=-1+(u_0+1)3^n=-1+2\times 3^n$ a pour point fixe $-1$.

> **Conclusion.** La valeur cherchée est $\boxed{-1}$.`,
    r`**Étape 1 — Utiliser la continuité.**
On a $u_{n+1}=f(u_n)$ pour tout $n$. Comme $u_n\to L$ et que $f$ est continue en $L$, on a $f(u_n)\to f(L)$.

**Étape 2 — Passer à la limite.**
Or $u_{n+1}\to L$ également. Par unicité de la limite, on obtient $L=f(L)$.

**Étape 3 — Identifier la proposition.**
La proposition A correspond à cette conclusion. B est fausse car $L$ n'est pas nécessairement $f(u_0)$, C est faux en général et D inverse les rôles. On vérifie avec $f(x)=3x+2$ et $L=-1$ : $f(-1)=-1$.

> **Conclusion.** La bonne réponse est la proposition A : « $L=f(L)$ ».`,
    r`**Étape 1 — Rappeler le théorème du point fixe.**
Si $(u_n)$ définie par $u_{n+1}=f(u_n)$ converge vers $L$ et si $f$ est continue en $L$, alors en passant à la limite dans $u_{n+1}=f(u_n)$ on obtient $L=f(L)$.

**Étape 2 — Appliquer l'hypothèse.**
La suite converge vers $L$ et $f$ est supposée continue en $L$. Les conditions du théorème sont donc réunies.

**Étape 3 — Conclure.**
La réponse est positive : on a bien $L=f(L)$. La limite éventuelle doit donc être cherchée parmi les points fixes de $f$.

> **Conclusion.** La réponse est « oui » : si $f$ est continue en $L$ et si $(u_n)$ définie par $u_{n+1}=f(u_n)$ converge vers $L$, alors $L=f(L)$.`,
    r`**Étape 1 — Écrire l'équation du point fixe.**
Un point fixe de $f(x)=2x+3$ vérifie $f(\alpha)=\alpha$, soit $2\alpha+3=\alpha$.

**Étape 2 — Résoudre.**
On obtient $\alpha=-3$.

**Étape 3 — Conclure.**
Ainsi $\alpha=-3$. La valeur cherchée est $-3$. On vérifie que $f(-3)=2\times(-3)+3=-3$. La suite $u_n=-3+(u_0+3)2^n$ a bien pour point fixe $-3$. On peut aussi écrire l'équation $2\alpha+3=\alpha$, soit $\alpha=-3$, et contrôler que $f(-3)=-6+3=-3$.

> **Conclusion.** La valeur cherchée est $\boxed{-3}$.`,
    r`**Étape 1 — Écrire l'équation du point fixe.**
Le point fixe $\alpha$ vérifie $\alpha=a\alpha+b$.

**Étape 2 — Isoler $\alpha$.**
On obtient $\alpha-a\alpha=b$, soit $(1-a)\alpha=b$. Comme $a\ne 1$, on peut diviser par $1-a$.

**Étape 3 — Conclure et éliminer.**
Ainsi $\alpha=\frac{b}{1-a}$. La proposition C est correcte. A change le signe du dénominateur, B et D sont des expressions sans rapport. On vérifie avec $a=3$ et $b=2$ : $\alpha=\frac{2}{1-3}=-1$.

> **Conclusion.** La bonne réponse est la proposition C : « $\frac{b}{1-a}$ ».`,
    r`**Étape 1 — Chercher le point fixe.**
On a $u_{n+1}=0{,}5u_n+2$, donc $a=0{,}5$ et $b=2$. Le point fixe vaut $\alpha=\frac{b}{1-a}=\frac{2}{1-0{,}5}=4$.

**Étape 2 — Utiliser la forme explicite.**
On a $u_n=\alpha+(u_0-\alpha)a^n=4+(0-4)(0{,}5)^n=4-4(0{,}5)^n$.

**Étape 3 — Calculer la limite.**
Comme $|0{,}5|<1$, on a $(0{,}5)^n\to 0$, donc $u_n\to 4$. La valeur cherchée est $4$. On vérifie que $u_0=0$, $u_1=2$, $u_2=3$ se rapprochent de $4$.

> **Conclusion.** La valeur cherchée est $\boxed{4}$.`,
    r`**Étape 1 — Chercher le point fixe.**
Ici $a=0{,}5$ et $b=3$, donc $\alpha=\frac{3}{1-0{,}5}=6$.

**Étape 2 — Écrire la forme explicite.**
On a $u_n=\alpha+(u_0-\alpha)a^n=6+(1-6)(0{,}5)^n=6-5(0{,}5)^n$.

**Étape 3 — Calculer la limite et éliminer.**
Comme $|0{,}5|<1$, on a $(0{,}5)^n\to 0$, donc $u_n\to 6$. La proposition B est correcte. A est le rapport $b/(1-a)$ mal calculé, C est le premier terme et D est faux car la suite est bornée.

> **Conclusion.** La bonne réponse est la proposition B : « $6$ ».`,
    r`**Étape 1 — Distinguer condition nécessaire et suffisante.**
Lorsque $f$ est continue, la convergence vers $L$ entraîne $L=f(L)$. Mais la réciproque est fausse : l'existence d'un point fixe ne garantit pas la convergence de la suite vers ce point.

**Étape 2 — Chercher un contre-exemple.**
Prenons $f(x)=2x-1$ et $u_0=0$. Le point fixe est $\alpha=1$ car $2\times 1-1=1$. Or $u_1=-1$, $u_2=-3$, $u_3=-7$ : la suite diverge vers $-\infty$ et ne converge pas vers $1$.

**Étape 3 — Conclure.**
La réponse est négative : $L=f(L)$ ne suffit pas à assurer la convergence. Il faut ajouter une condition, par exemple $|a|<1$ dans le cas affine.

> **Conclusion.** La réponse est « non » : si $L=f(L)$, la suite définie par $u_{n+1}=f(u_n)$ ne converge pas forcément vers $L$.`,
    r`**Étape 1 — Vérifier A et B.**
A est le théorème du point fixe pour une fonction continue : vraie. B est fausse : $L=f(L)$ ne garantit pas la convergence, comme le montre $f(x)=2x-1$ avec $u_0=0$, qui diverge vers $-\infty$ alors que $1$ est point fixe.

**Étape 2 — Vérifier C et D.**
C est la résolution de $\alpha=a\alpha+b$ : $\alpha=\frac{b}{1-a}$ : vraie. D est la forme explicite de la solution : $u_n=\alpha+(u_0-\alpha)a^n$ : vraie.

**Étape 3 — Conclure.**
Les affirmations A, C et D sont vraies, B est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « si $u_n\to L$ et $f$ est continue en $L$, alors $L=f(L)$ », la proposition C : « pour $u_{n+1}=au_n+b$ avec $a\ne 1$, le point fixe est $\frac{b}{1-a}$ » et la proposition D : « pour $u_{n+1}=au_n+b$ avec $a\ne 1$, on a $u_n=\alpha+(u_0-\alpha)a^n$ ».`,
    r`**Étape 1 — Appliquer la relation de récurrence.**
On a $u_{n+1}=0{,}5u_n+1$. Pour $n=0$, on obtient $u_1=0{,}5u_0+1$.

**Étape 2 — Remplacer $u_0$ par $2$.**
On obtient $u_1=0{,}5\times 2+1=1+1$.

**Étape 3 — Calculer et éliminer.**
Ainsi $u_1=2$. La proposition D est correcte. A est $u_0/2$, B est $u_0+0{,}5$ et C est $u_0-0{,}5$. Seule D convient.

> **Conclusion.** La bonne réponse est la proposition D : « $2$ ».`,
    r`**Étape 1 — Chercher le point fixe.**
Ici $a=0{,}2$ et $b=4$, donc $\alpha=\frac{4}{1-0{,}2}=\frac{4}{0{,}8}=5$.

**Étape 2 — Utiliser la forme explicite.**
On a $u_n=5+(u_0-5)(0{,}2)^n=5+(5-5)(0{,}2)^n=5$.

**Étape 3 — Conclure.**
Comme $u_0=\alpha=5$, la suite est constante égale à $5$, donc sa limite vaut $5$. La valeur cherchée est $5$. On vérifie que $u_1=0{,}2\times 5+4=5$.

> **Conclusion.** La valeur cherchée est $\boxed{5}$.`,
    r`**Étape 1 — Étudier le terme en $a^n$.**
Dans $u_n=\alpha+(u_0-\alpha)a^n$, le seul terme qui dépend de $n$ est $(u_0-\alpha)a^n$.

**Étape 2 — Utiliser $|a|<1$.**
Comme $|a|<1$, on a $a^n\to 0$. Donc $(u_0-\alpha)a^n\to 0$, quel que soit $u_0$.

**Étape 3 — Conclure et éliminer.**
Ainsi $u_n\to\alpha$. La proposition A est correcte. B est la valeur initiale, C est faux en général et D est faux car la suite est convergente. On vérifie avec $u_0=0$, $a=0{,}5$, $b=2$ : $\alpha=4$ et $u_n\to 4$.

> **Conclusion.** La bonne réponse est la proposition A : « $\alpha$ ».`,
    r`**Étape 1 — Calculer la différence de deux termes.**
On a $u_{n+1}-u_n=f(u_n)-u_n$.

**Étape 2 — Utiliser le signe de $f(x)-x$.**
Comme l'intervalle $I$ est stable, $u_n\in I$ pour tout $n$ par récurrence. Sur $I$, $f(x)-x\ge 0$, donc $f(u_n)-u_n\ge 0$ pour tout $n$.

**Étape 3 — Conclure.**
Ainsi $u_{n+1}\ge u_n$ pour tout $n$ : la suite est croissante. La réponse est positive. Le signe de $f(x)-x$ permet donc de déterminer la monotonie de la suite.

> **Conclusion.** La réponse est « oui » : si $f(x)-x\ge 0$ sur un intervalle stable $I$ et si $u_0\in I$, la suite définie par $u_{n+1}=f(u_n)$ est croissante.`,
    r`**Étape 1 — Vérifier A et B.**
A est la forme explicite de la solution de $u_{n+1}=au_n+b$ : $u_n=\alpha+(u_0-\alpha)a^n$ : vraie. B est vraie : si $|a|<1$, alors $a^n\to 0$ et $u_n\to\alpha$.

**Étape 2 — Vérifier C et réfuter D.**
C est vraie : si $u_0=\alpha$, alors $u_0-\alpha=0$ et $u_n=\alpha$ pour tout $n$. D est fausse : si $|a|>1$ et $u_0\ne\alpha$, alors $|a|^n\to+\infty$ et $|u_n-\alpha|=|u_0-\alpha||a|^n\to+\infty$, donc $(u_n)$ diverge.

**Étape 3 — Conclure.**
Les affirmations A, B et C sont vraies, D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $u_n=\alpha+(u_0-\alpha)a^n$ », la proposition B : « si $|a|<1$, alors $u_n\to\alpha$ » et la proposition C : « si $u_0=\alpha$, la suite est constante ».`,
    r`**Étape 1 — Chercher le point fixe.**
Ici $a=0{,}5$ et $b=6$, donc $\alpha=\frac{6}{1-0{,}5}=\frac{6}{0{,}5}=12$.

**Étape 2 — Utiliser la forme explicite.**
On a $u_n=12+(0-12)(0{,}5)^n=12-12(0{,}5)^n$.

**Étape 3 — Calculer la limite.**
Comme $|0{,}5|<1$, on a $(0{,}5)^n\to 0$, donc $u_n\to 12$. La valeur cherchée est $12$. On vérifie que $u_0=0$, $u_1=6$, $u_2=9$ se rapprochent de $12$.

> **Conclusion.** La valeur cherchée est $\boxed{12}$.`,
    r`**Étape 1 — Calculer $u_1$.**
On a $u_1=0{,}5u_0+3=0{,}5\times 2+3=1+3=4$.

**Étape 2 — Calculer $u_2$.**
On obtient $u_2=0{,}5u_1+3=0{,}5\times 4+3=2+3=5$.

**Étape 3 — Conclure.**
Ainsi $u_2=5$. La valeur cherchée est $5$. On peut vérifier avec la forme explicite : le point fixe est $6$ et $u_n=6+(2-6)(0{,}5)^n=6-4(0{,}5)^n$, ce qui donne $u_2=6-1=5$. Le calcul direct $u_0=2$, $u_1=4$, $u_2=5$ confirme ce résultat.

> **Conclusion.** La valeur cherchée est $\boxed{5}$.`,
    r`**Étape 1 — Chercher le point fixe.**
On a $a=2$ et $b=-1$, donc $\alpha=\frac{-1}{1-2}=1$.

**Étape 2 — Écrire la forme explicite.**
On a $u_n=\alpha+(u_0-\alpha)a^n=1+(0-1)2^n=1-2^n$.

**Étape 3 — Étudier la limite et éliminer.**
Comme $2>1$, on a $2^n\to+\infty$, donc $u_n=1-2^n\to-\infty$. La suite diverge vers $-\infty$, ce qui correspond à C. A et B supposent une convergence vers un point fixe, ce qui est faux ici car $|a|>1$ et $u_0\ne\alpha$.

> **Conclusion.** La bonne réponse est la proposition C : « diverge vers $-\infty$ ».`,
    r`**Étape 1 — Chercher le point fixe.**
Ici $a=0{,}5$ et $b=2$, donc $\alpha=\frac{2}{1-0{,}5}=4$.

**Étape 2 — Utiliser la forme explicite.**
On a $u_n=\alpha+(u_0-\alpha)a^n=4+(1-4)(0{,}5)^n=4-3(0{,}5)^n$.

**Étape 3 — Conclure.**
Comme $|0{,}5|<1$, on a $(0{,}5)^n\to 0$, donc $u_n\to 4$. La suite converge vers $4$. La réponse est positive. On vérifie que $u_0=1$, $u_1=2{,}5$, $u_2=3{,}25$ se rapprochent de $4$.

> **Conclusion.** La réponse est « oui » : la suite définie par $u_0=1$ et $u_{n+1}=0{,}5u_n+2$ converge.`,
    r`**Étape 1 — Étudier A.**
Pour $u_{n+1}=2u_n+1$ avec $u_0=0$, le point fixe est $\alpha=\frac{1}{1-2}=-1$ et $u_n=-1+(0+1)2^n=-1+2^n$. Comme $2^n\to+\infty$, la suite diverge : A ne convient pas.

**Étape 2 — Étudier B, C et D.**
B : $a=0{,}5$, $|a|<1$, donc la suite converge vers $\alpha=\frac{1}{1-0{,}5}=2$ : vrai. C : $a=0{,}8$, $|a|<1$, donc la suite converge vers $\alpha=\frac{2}{1-0{,}8}=10$ : vrai. D : $a=-0{,}5$, $|a|<1$, donc la suite converge vers $\alpha=\frac{3}{1+0{,}5}=2$ : vrai.

**Étape 3 — Conclure.**
Les suites B, C et D convergent, A diverge.

> **Conclusion.** Les bonnes réponses sont la proposition B : « $u_{n+1}=0{,}5u_n+1$, $u_0=0$ », la proposition C : « $u_{n+1}=0{,}8u_n+2$, $u_0=1$ » et la proposition D : « $u_{n+1}=-0{,}5u_n+3$, $u_0=0$ ».`,
    r`**Étape 1 — Chercher le point fixe.**
Ici $a=0{,}25$ et $b=3$, donc $\alpha=\frac{3}{1-0{,}25}=\frac{3}{0{,}75}=4$.

**Étape 2 — Utiliser la forme explicite.**
On a $u_n=\alpha+(u_0-\alpha)a^n=4+(2-4)(0{,}25)^n=4-2(0{,}25)^n$.

**Étape 3 — Calculer la limite.**
Comme $|0{,}25|<1$, on a $(0{,}25)^n\to 0$, donc $u_n\to 4$. La valeur cherchée est $4$. On vérifie que $u_0=2$, $u_1=3{,}5$, $u_2=3{,}875$ se rapprochent de $4$.

> **Conclusion.** La valeur cherchée est $\boxed{4}$.`,
  ],
  "tle-suites-limites-p11-s8": [
    r`**Étape 1 — Reconnaître une limite de référence.**
Pour $k\in\mathbb{N}^*$, on sait que $\frac{1}{n^k}\to 0$ lorsque $n\to+\infty$.

**Étape 2 — Appliquer avec $k=2$.**
Ici $k=2$, donc $\frac{1}{n^2}\to 0$. On peut vérifier que $\frac{1}{n^2}$ est positif et devient aussi petit que l'on veut.

**Étape 3 — Conclure.**
La limite est $0$. La valeur cherchée est $0$. Par exemple, pour $n=10$, $\frac{1}{n^2}=0{,}01$, et pour $n=100$, $\frac{1}{n^2}=0{,}0001$.

> **Conclusion.** La valeur cherchée est $\boxed{0}$.`,
    r`**Étape 1 — Rappeler la limite de référence.**
Pour tout entier $k\ge 1$, la suite de terme général $n^k$ tend vers $+\infty$ lorsque $n$ tend vers $+\infty$.

**Étape 2 — Identifier la proposition.**
La proposition B correspond à cette limite. A est la limite de $\frac{1}{n^k}$, C est faux car $n^k$ n'est pas borné et D confond la limite avec l'exposant.

**Étape 3 — Vérifier sur un exemple.**
Pour $k=2$, $n^2$ prend les valeurs $1$, $4$, $9$, $16$, qui deviennent arbitrairement grandes. La proposition B est correcte.

> **Conclusion.** La bonne réponse est la proposition B : « $+\infty$ ».`,
    r`**Étape 1 — Reconnaître la forme.**
On a $\frac{1}{\sqrt n}=\frac{1}{n^{1/2}}$. On sait que $\sqrt n\to+\infty$ et que $\frac{1}{\sqrt n}\to 0$.

**Étape 2 — Justifier la convergence.**
Comme $\sqrt n$ devient arbitrairement grand, son inverse $\frac{1}{\sqrt n}$ devient arbitrairement proche de $0$.

**Étape 3 — Conclure.**
La suite converge bien vers $0$. La réponse est positive. Pour $n=100$, $\frac{1}{\sqrt n}=0{,}1$, et pour $n=10000$, $\frac{1}{\sqrt n}=0{,}01$.

> **Conclusion.** La réponse est « oui » : la suite de terme général $\frac{1}{\sqrt n}$ converge vers $0$.`,
    r`**Étape 1 — Décomposer la fraction.**
On a $\frac{\sqrt n+1}{\sqrt n}=\frac{\sqrt n}{\sqrt n}+\frac{1}{\sqrt n}=1+\frac{1}{\sqrt n}$.

**Étape 2 — Utiliser la limite de référence.**
Comme $\frac{1}{\sqrt n}\to 0$ lorsque $n\to+\infty$, on obtient $1+\frac{1}{\sqrt n}\to 1+0$.

**Étape 3 — Conclure.**
La limite vaut $1$. La valeur cherchée est $1$. Pour $n=100$, l'expression vaut $1+0{,}1=1{,}1$, puis elle se rapproche de $1$.

> **Conclusion.** La valeur cherchée est $\boxed{1}$.`,
    r`**Étape 1 — Rappeler la règle de comparaison.**
Pour $|q|<1$ et $k\ge 1$, la suite de terme général $n^kq^n$ tend vers $0$ : la puissance $q^n$ l'emporte sur le polynôme $n^k$.

**Étape 2 — Identifier la proposition.**
La proposition D correspond à cette règle. A est faux car la suite tend vers $0$ et non vers $+\infty$, B et C ne correspondent à aucune limite en général.

**Étape 3 — Vérifier sur un exemple.**
Pour $q=\frac12$ et $k=1$, $n\left(\frac12\right)^n$ tend vers $0$. La proposition D est correcte.

> **Conclusion.** La bonne réponse est la proposition D : « $0$ ».`,
    r`**Étape 1 — Séparer les deux termes.**
On a $\frac{2n+1}{n}=\frac{2n}{n}+\frac{1}{n}=2+\frac{1}{n}$.

**Étape 2 — Utiliser la limite de référence.**
Comme $\frac{1}{n}\to 0$ lorsque $n\to+\infty$, on obtient $2+\frac{1}{n}\to 2+0$.

**Étape 3 — Conclure.**
La limite vaut $2$. La valeur cherchée est $2$. Pour $n=10$, l'expression vaut $2{,}1$, puis elle se rapproche de $2$.

> **Conclusion.** La valeur cherchée est $\boxed{2}$.`,
    r`**Étape 1 — Rappeler la croissance comparée.**
Pour $q>1$ et $k\ge 1$, la suite de terme général $\frac{q^n}{n^k}$ tend vers $+\infty$ : la puissance $q^n$ l'emporte sur le polynôme $n^k$.

**Étape 2 — Identifier la proposition.**
La proposition C correspond à cette règle. A est la limite de $\frac{n^k}{q^n}$, B est faux car le quotient n'est pas borné et D confond la limite avec $q^k$.

**Étape 3 — Vérifier sur un exemple.**
Pour $q=2$ et $k=1$, $\frac{2^n}{n}$ tend vers $+\infty$. La proposition C est correcte.

> **Conclusion.** La bonne réponse est la proposition C : « $+\infty$ ».`,
    r`**Étape 1 — Reconnaître la forme.**
On a $\frac{n^2}{2^n}$, qui est de la forme $\frac{n^k}{q^n}$ avec $k=2$ et $q=2>1$.

**Étape 2 — Appliquer la croissance comparée.**
Pour $q>1$ et $k\ge 1$, on sait que $\frac{n^k}{q^n}\to 0$ lorsque $n\to+\infty$.

**Étape 3 — Conclure.**
La suite converge bien vers $0$. La réponse est positive. Pour $n=10$, $\frac{n^2}{2^n}=\frac{100}{1024}\approx 0{,}098$, ce qui est déjà proche de $0$.

> **Conclusion.** La réponse est « oui » : la suite de terme général $\frac{n^2}{2^n}$ converge vers $0$.`,
    r`**Étape 1 — Vérifier A et B.**
A : pour $k=3$, $\frac{1}{n^3}\to 0$ : vrai. B : $\sqrt n=n^{1/2}\to+\infty$ : vrai.

**Étape 2 — Vérifier C et réfuter D.**
C : $\frac{n}{2^n}$ est de la forme $\frac{n^k}{q^n}$ avec $k=1$ et $q=2>1$, donc tend vers $0$ : vrai. D : $\frac{2^n}{n}$ est de la forme $\frac{q^n}{n^k}$ avec $q=2>1$, donc tend vers $+\infty$ et non vers $0$ : faux.

**Étape 3 — Conclure.**
Les limites A, B et C sont correctes, D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $\frac{1}{n^3}\to 0$ », la proposition B : « $\sqrt n\to +\infty$ » et la proposition C : « $\frac{n}{2^n}\to 0$ ».`,
    r`**Étape 1 — Reconnaître la forme.**
On a $n^2\left(\frac13\right)^n$, de la forme $n^kq^n$ avec $k=2$ et $q=\frac13$.

**Étape 2 — Appliquer la règle.**
Comme $|q|=\frac13<1$ et $k=2\ge 1$, on sait que $n^kq^n\to 0$ lorsque $n\to+\infty$.

**Étape 3 — Éliminer les distracteurs.**
La limite est $0$, ce qui correspond à A. B est faux car la suite est positive et tend vers $0$, C et D sont les valeurs de $q^2$ et $q$. Pour $n=10$, $n^2\left(\frac13\right)^n\approx 0{,}017$, proche de $0$.

> **Conclusion.** La bonne réponse est la proposition A : « $0$ ».`,
    r`**Étape 1 — Décomposer la fraction.**
On a $\frac{n^2+3^n}{3^n}=\frac{n^2}{3^n}+\frac{3^n}{3^n}=\frac{n^2}{3^n}+1$.

**Étape 2 — Appliquer la croissance comparée.**
Comme $3>1$ et $k=2\ge 1$, on a $\frac{n^2}{3^n}\to 0$ lorsque $n\to+\infty$.

**Étape 3 — Conclure.**
Ainsi $\frac{n^2+3^n}{3^n}\to 0+1=1$. La valeur cherchée est $1$. Pour $n=10$, $\frac{100}{3^{10}}+1\approx 1{,}0017$, proche de $1$.

> **Conclusion.** La valeur cherchée est $\boxed{1}$.`,
    r`**Étape 1 — Rappeler la règle.**
Pour $q>1$ et $k\ge 1$, la suite de terme général $\frac{n^k}{q^n}$ tend vers $0$ lorsque $n\to+\infty$ : la puissance l'emporte sur le polynôme.

**Étape 2 — Identifier la proposition.**
La proposition B correspond à cette règle. A est la limite de $\frac{q^n}{n^k}$, C est faux car le quotient tend vers $0$ et non vers $1$, D confond avec $q^k$.

**Étape 3 — Vérifier sur un exemple.**
Pour $q=3$ et $k=2$, $\frac{n^2}{3^n}\to 0$. La proposition B est correcte.

> **Conclusion.** La bonne réponse est la proposition B : « $0$ ».`,
    r`**Étape 1 — Reconnaître les hypothèses.**
On considère $n^kq^n$ avec $|q|<1$ et $k\ge 1$. La règle de croissance comparée affirme que $n^kq^n\to 0$.

**Étape 2 — Justifier.**
La suite géométrique $q^n$ tend vers $0$ plus vite que $n^k$ ne tend vers $+\infty$. Le produit tend donc vers $0$.

**Étape 3 — Conclure.**
La suite converge bien vers $0$. La réponse est positive. Pour $q=\frac12$ et $k=2$, $n^2\left(\frac12\right)^n\to 0$.

> **Conclusion.** La réponse est « oui » : pour $|q|<1$ et $k\ge 1$, la suite de terme général $n^kq^n$ converge vers $0$.`,
    r`**Étape 1 — Vérifier A et B.**
A : pour $q>1$ et $k\ge 1$, $\frac{n^k}{q^n}\to 0$ : vrai, c'est la croissance comparée. B : pour $|q|<1$ et $k\ge 1$, $n^kq^n\to 0$ : vrai.

**Étape 2 — Réfuter C et vérifier D.**
C est fausse : pour $q>1$ et $k\ge 1$, $\frac{q^n}{n^k}\to+\infty$ et non vers $0$. D est vraie : pour $k\in\mathbb{N}^*$, $\frac{1}{n^k}\to 0$.

**Étape 3 — Conclure.**
Les affirmations A, B et D sont vraies, C est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « pour $q>1$ et $k\ge 1$, $\frac{n^k}{q^n}\to 0$ », la proposition B : « pour $|q|<1$ et $k\ge 1$, $n^kq^n\to 0$ » et la proposition D : « pour $k\in\mathbb{N}^*$, $\frac{1}{n^k}\to 0$ ».`,
    r`**Étape 1 — Décomposer la fraction.**
On a $\frac{2^n+3^n}{3^n}=\frac{2^n}{3^n}+\frac{3^n}{3^n}=\left(\frac23\right)^n+1$.

**Étape 2 — Étudier le terme géométrique.**
Comme $0<\frac23<1$, on a $\left(\frac23\right)^n\to 0$ lorsque $n\to+\infty$.

**Étape 3 — Conclure.**
Ainsi $\frac{2^n+3^n}{3^n}\to 0+1=1$. La valeur cherchée est $1$. Pour $n=10$, $\left(\frac23\right)^{10}+1\approx 1{,}017$, proche de $1$.

> **Conclusion.** La valeur cherchée est $\boxed{1}$.`,
    r`**Étape 1 — Identifier le terme variable.**
La suite s'écrit $n^2\left(\frac12\right)^n+3$. Le terme $n^2\left(\frac12\right)^n$ est de la forme $n^kq^n$ avec $k=2$ et $q=\frac12$.

**Étape 2 — Appliquer la règle.**
Comme $|q|=\frac12<1$ et $k=2\ge 1$, on sait que $n^2\left(\frac12\right)^n\to 0$.

**Étape 3 — Conclure.**
Ainsi $n^2\left(\frac12\right)^n+3\to 0+3=3$. La valeur cherchée est $3$. Pour $n=10$, $n^2\left(\frac12\right)^n+3\approx 3{,}098$, proche de $3$.

> **Conclusion.** La valeur cherchée est $\boxed{3}$.`,
    r`**Étape 1 — Décomposer la fraction.**
On a $\frac{n+2^n}{2^n}=\frac{n}{2^n}+\frac{2^n}{2^n}=\frac{n}{2^n}+1$.

**Étape 2 — Appliquer la croissance comparée.**
Comme $2>1$ et $k=1\ge 1$, on a $\frac{n}{2^n}\to 0$ lorsque $n\to+\infty$.

**Étape 3 — Éliminer les distracteurs.**
Ainsi la limite vaut $0+1=1$, ce qui correspond à D. A est faux car la suite est bornée, B est la limite de $\frac{n}{2^n}$ seul et C est $2^1$. Pour $n=10$, $\frac{10}{1024}+1\approx 1{,}01$.

> **Conclusion.** La bonne réponse est la proposition D : « $1$ ».`,
    r`**Étape 1 — Reconnaître la forme.**
On a $\frac{n^3}{2^n}$, de la forme $\frac{n^k}{q^n}$ avec $k=3$ et $q=2>1$.

**Étape 2 — Appliquer la règle.**
Pour $q>1$ et $k\ge 1$, on sait que $\frac{n^k}{q^n}\to 0$ lorsque $n\to+\infty$. La suite ne tend donc pas vers $+\infty$.

**Étape 3 — Conclure.**
La suite tend vers $0$. La réponse est négative. Pour $n=10$, $\frac{n^3}{2^n}=\frac{1000}{1024}\approx 0{,}977$, et pour $n=20$, le quotient est bien plus petit que $1$.

> **Conclusion.** La réponse est « non » : la suite de terme général $\frac{n^3}{2^n}$ ne tend pas vers $+\infty$, elle tend vers $0$.`,
    r`**Étape 1 — Vérifier A et B.**
A : pour $|q|<1$ et $k=3$, $n^3q^n\to 0$ : vrai. B : pour $q>1$, $\frac{q^n}{n^3}\to+\infty$ et non vers $0$ : faux.

**Étape 2 — Vérifier C et D.**
C : pour $q>1$ et $k=3$, $\frac{n^3}{q^n}\to 0$ : vrai. D : $\frac{1}{\sqrt n}\to 0$ : vrai, car $\sqrt n\to+\infty$.

**Étape 3 — Conclure.**
Les limites A, C et D sont correctes, B est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « pour $|q|<1$, $n^3q^n\to 0$ », la proposition C : « pour $q>1$, $\frac{n^3}{q^n}\to 0$ » et la proposition D : « $\frac{1}{\sqrt n}\to 0$ ».`,
    r`**Étape 1 — Décomposer la fraction.**
On a $\frac{4^n-n^3}{4^n}=\frac{4^n}{4^n}-\frac{n^3}{4^n}=1-\frac{n^3}{4^n}$.

**Étape 2 — Appliquer la croissance comparée.**
Comme $4>1$ et $k=3\ge 1$, on a $\frac{n^3}{4^n}\to 0$ lorsque $n\to+\infty$.

**Étape 3 — Conclure.**
Ainsi $\frac{4^n-n^3}{4^n}\to 1-0=1$. La valeur cherchée est $1$. Pour $n=10$, $1-\frac{1000}{4^{10}}\approx 0{,}999$, proche de $1$.

> **Conclusion.** La valeur cherchée est $\boxed{1}$.`,
  ],
  "tle-suites-limites-p11-s9": [
    r`**Étape 1 — Vérifier la convergence de chaque suite.**
On a $u_n=1-\frac{1}{n}$ et $\frac{1}{n}\to 0$, donc $u_n\to 1$. De même, $v_n=1+\frac{1}{n}\to 1$.

**Étape 2 — Vérifier l'écart.**
On obtient $v_n-u_n=\left(1+\frac{1}{n}\right)-\left(1-\frac{1}{n}\right)=\frac{2}{n}$, qui tend vers $0$.

**Étape 3 — Conclure.**
Les deux suites convergent vers la même limite $1$. La valeur cherchée est $1$. On vérifie que $u_n<1<v_n$ pour tout $n\ge 1$.

> **Conclusion.** La valeur cherchée est $\boxed{1}$.`,
    r`**Étape 1 — Énoncer le théorème des suites adjacentes.**
Si $(u_n)$ est croissante, $(v_n)$ est décroissante et $v_n-u_n\to 0$, alors les deux suites convergent vers une même limite $L$ et $u_n\le L\le v_n$ pour tout $n$.

**Étape 2 — Identifier la proposition.**
La proposition C correspond à ce théorème. A est faux car les suites convergent, B est faux car $v_n-u_n\to 0$ et non $u_n-v_n\to+\infty$, D est faux car la convergence est assurée.

**Étape 3 — Vérifier sur un exemple.**
Avec $u_n=1-\frac{1}{n}$ et $v_n=1+\frac{1}{n}$, on a bien $u_n$ croissante, $v_n$ décroissante, $v_n-u_n\to 0$ et les deux suites tendent vers $1$. La proposition C est correcte.

> **Conclusion.** La bonne réponse est la proposition C : « elles convergent vers la même limite ».`,
    r`**Étape 1 — Rappeler le théorème de Cesàro.**
Si $u_n\to L$, alors la moyenne $\frac{u_1+\cdots+u_n}{n}$ tend vers $L$ lorsque $n$ tend vers $+\infty$.

**Étape 2 — Appliquer avec $L=2$.**
Ici $u_n\to 2$, donc la moyenne des $n$ premiers termes tend vers $2$. On peut vérifier que pour la suite constante $u_n=2$, la moyenne vaut $\frac{2n}{n}=2$.

**Étape 3 — Conclure.**
La moyenne tend vers $2$. La valeur cherchée est $2$. Le théorème de Cesàro est donc vrai pour toute suite convergente, sans hypothèse de monotonie.

> **Conclusion.** La valeur cherchée est $\boxed{2}$.`,
    r`**Étape 1 — Calculer la différence.**
Pour $f(x)=\frac{x}{2}$, on a $f(x)-f(y)=\frac{x}{2}-\frac{y}{2}=\frac{x-y}{2}$.

**Étape 2 — Passer à la valeur absolue.**
On obtient $|f(x)-f(y)|=\frac{|x-y|}{2}=\frac12|x-y|$. L'inégalité est donc vérifiée avec $k=\frac12$.

**Étape 3 — Conclure.**
Le rapport de contraction est $k=\frac12=0{,}5$. La valeur cherchée est $0{,}5$. C'est le plus petit coefficient possible, car pour $x=2$ et $y=0$, on a $|f(2)-f(0)|=1=\frac12|2-0|$.

> **Conclusion.** La valeur cherchée est $\boxed{0{,}5}$.`,
    r`**Étape 1 — Rappeler le théorème du point fixe contractant.**
Si $f$ est contractante de rapport $k$ avec $0\le k<1$, alors $f$ admet un unique point fixe $L$ et toute suite définie par $u_{n+1}=f(u_n)$ converge vers $L$.

**Étape 2 — Identifier la proposition.**
La proposition A correspond à ce théorème. B est faux car la suite converge, C est faux car la limite est le point fixe et non $u_0$ en général, D est faux car l'existence du point fixe est garantie.

**Étape 3 — Vérifier sur un exemple.**
Pour $f(x)=\frac{x}{2}$ et $u_0=1$, on a $u_n=\frac{1}{2^n}\to 0$, et $0$ est l'unique point fixe de $f$. La proposition A est correcte.

> **Conclusion.** La bonne réponse est la proposition A : « converge vers l'unique point fixe de $f$ ».`,
    r`**Étape 1 — Identifier les limites.**
On a $u_n=2-\frac{1}{n}$ et $\frac{1}{n}\to 0$, donc $u_n\to 2$. De même, $v_n=2+\frac{1}{n}\to 2$.

**Étape 2 — Vérifier l'écart.**
On obtient $v_n-u_n=\left(2+\frac{1}{n}\right)-\left(2-\frac{1}{n}\right)=\frac{2}{n}\to 0$. Les suites sont bien adjacentes.

**Étape 3 — Conclure.**
La limite commune est $2$. La valeur cherchée est $2$. On vérifie que $u_n<2<v_n$ pour tout $n\ge 1$.

> **Conclusion.** La valeur cherchée est $\boxed{2}$.`,
    r`**Étape 1 — Énoncer le théorème de Cesàro.**
Si $u_n\to L$, alors $\frac{u_1+\cdots+u_n}{n}\to L$. La question demande si la réciproque est vraie.

**Étape 2 — Chercher un contre-exemple.**
Prenons $u_n=(-1)^n$. La moyenne $\frac{u_1+\cdots+u_n}{n}$ tend vers $0$ (les termes se compensent), mais la suite $u_n$ alterne entre $-1$ et $1$ et ne converge pas.

**Étape 3 — Identifier la proposition.**
La réciproque est donc fausse. La proposition D correspond à cette conclusion. A et B sont fausses d'après le contre-exemple, C est fausse car $u_n=(-1)^n$ ne diverge pas vers $+\infty$.

> **Conclusion.** La bonne réponse est la proposition D : « non, la réciproque est fausse ».`,
    r`**Étape 1 — Reconnaître les hypothèses.**
On a $u_{n+1}=f(u_n)$ avec $f$ contractante de rapport $k=\frac12$. Comme $0\le k<1$, le théorème du point fixe contractant s'applique.

**Étape 2 — Utiliser le théorème.**
La fonction $f$ admet un unique point fixe $L$, et pour toute valeur initiale $u_0$, la suite $(u_n)$ converge vers $L$.

**Étape 3 — Conclure.**
La suite converge donc vers le point fixe $L$. La réponse est positive. Par exemple, avec $f(x)=\frac{x}{2}$ et $u_0=64$, on a $u_n=\frac{64}{2^n}\to 0$.

> **Conclusion.** La réponse est « oui » : avec $f$ contractante de rapport $k=\frac12$, la suite $(u_n)$ converge.`,
    r`**Étape 1 — Vérifier A et B.**
A est le théorème des suites adjacentes : les deux suites convergent vers une même limite $L$ : vrai. B est la propriété d'encadrement : $u_n\le L\le v_n$ pour tout $n$ : vrai.

**Étape 2 — Réfuter C et vérifier D.**
C est fausse : deux suites adjacentes ont la même limite. D est vraie : comme $(v_n)$ est décroissante, $v_n\le v_0$ pour tout $n$, et comme $u_n\le v_n$, on a $u_n\le v_0$. La suite $(u_n)$ est donc majorée par $v_0$.

**Étape 3 — Conclure.**
Les affirmations A, B et D sont vraies, C est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « elles convergent vers la même limite $L$ », la proposition B : « pour tout $n$, $u_n\le L\le v_n$ » et la proposition D : « la suite $(u_n)$ est majorée par $v_0$ ».`,
    r`**Étape 1 — Calculer la somme des termes.**
On a $u_1=-1$, $u_2=1$, $u_3=-1$, $u_4=1$, et ainsi de suite. Les termes se compensent deux à deux.

**Étape 2 — Distinguer les rangs pairs et impairs.**
Si $n=2m$, la somme $u_1+\cdots+u_n$ vaut $0$. Si $n=2m+1$, elle vaut $-1$. En divisant par $n$, on obtient $0$ pour $n$ pair et $-\frac{1}{n}$ pour $n$ impair.

**Étape 3 — Conclure.**
Dans les deux cas, la moyenne tend vers $0$. La proposition B est correcte. A et C sont faux car la limite est $0$, D est faux car la moyenne est bien définie et convergente.

> **Conclusion.** La bonne réponse est la proposition B : « $0$ ».`,
    r`**Étape 1 — Identifier les limites.**
On a $u_n=3-\frac{2}{n}$ et $\frac{2}{n}\to 0$, donc $u_n\to 3$. De même, $v_n=3+\frac{1}{n}\to 3$.

**Étape 2 — Vérifier l'écart.**
On obtient $v_n-u_n=\left(3+\frac{1}{n}\right)-\left(3-\frac{2}{n}\right)=\frac{3}{n}\to 0$. Les suites sont adjacentes.

**Étape 3 — Conclure.**
La limite commune est $3$. La valeur cherchée est $3$. On vérifie que $u_n<3<v_n$ pour tout $n\ge 1$.

> **Conclusion.** La valeur cherchée est $\boxed{3}$.`,
    r`**Étape 1 — Rappeler la majoration.**
Pour une suite contractante de rapport $k$ avec $0\le k<1$ et de limite $L$, on a $|u_n-L|\le \frac{k^n}{1-k}|u_1-u_0|$ pour tout $n\ge 1$.

**Étape 2 — Identifier la proposition.**
La proposition D reproduit exactement cette inégalité. A omet le facteur $\frac{1}{1-k}$, B oublie la puissance $k^n$, C remplace $1-k$ par $1+k$ au dénominateur.

**Étape 3 — Vérifier sur un exemple.**
Pour $k=\frac12$, $n=2$ et $|u_1-u_0|=1$, la majoration D vaut $\frac{1/4}{1/2}=\frac12$. La proposition D est correcte.

> **Conclusion.** La bonne réponse est la proposition D : « $\frac{k^n}{1-k}|u_1-u_0|$ ».`,
    r`**Étape 1 — Remplacer $k$ par $\frac12$.**
La majoration générale est $|u_n-L|\le \frac{k^n}{1-k}|u_1-u_0|$. Avec $k=\frac12$, le coefficient vaut $\frac{(1/2)^n}{1-1/2}$.

**Étape 2 — Simplifier.**
On obtient $\frac{(1/2)^n}{1/2}=2\left(\frac12\right)^n=\left(\frac12\right)^{n-1}$. L'inégalité demandée est donc bien celle du cours.

**Étape 3 — Conclure.**
L'inégalité est vraie. La réponse est positive. Par exemple, pour $n=2$, elle donne $|u_2-L|\le \frac12|u_1-u_0|$.

> **Conclusion.** La réponse est « oui » : pour $k=\frac12$, on a $|u_n-L|\le \frac{(1/2)^n}{1-1/2}|u_1-u_0|$.`,
    r`**Étape 1 — Vérifier A.**
A est le théorème de Cesàro : si $u_n\to L$, alors la moyenne $\frac{u_1+\cdots+u_n}{n}\to L$ : vrai.

**Étape 2 — Réfuter B et vérifier C, D.**
B est fausse : la réciproque est fausse, comme le montre $u_n=(-1)^n$ dont la moyenne tend vers $0$ sans que $(u_n)$ converge. C est vraie : c'est l'encadrement des suites adjacentes. D est vraie : c'est le théorème du point fixe contractant.

**Étape 3 — Conclure.**
Les affirmations A, C et D sont vraies, B est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « si $u_n\to L$, alors $\frac{u_1+\cdots+u_n}{n}\to L$ », la proposition C : « si $(u_n)$ et $(v_n)$ sont adjacentes, alors $u_n\le\lim u_n\le v_n$ pour tout $n$ » et la proposition D : « si $f$ est contractante de rapport $k$ avec $0\le k<1$, alors $f$ admet un unique point fixe ».`,
    r`**Étape 1 — Remplacer les valeurs.**
On a $k=\frac12$, $n=2$ et $|u_1-u_0|=1$. La majoration devient $\frac{(1/2)^2}{1-1/2}\times 1$.

**Étape 2 — Calculer.**
On obtient $\frac{1/4}{1/2}=\frac14\times 2=\frac12=0{,}5$.

**Étape 3 — Conclure.**
La majoration vaut $0{,}5$. La valeur cherchée est $0{,}5$. Cela signifie que $|u_2-L|\le 0{,}5$, ce qui est cohérent avec la convergence de la suite.

> **Conclusion.** La valeur cherchée est $\boxed{0{,}5}$.`,
    r`**Étape 1 — Vérifier la monotonie et l'écart.**
La suite $u_n=5-\frac{1}{n+1}$ est croissante et tend vers $5$. La suite $v_n=5+\frac{1}{n}$ est décroissante et tend vers $5$. Leur écart vaut $v_n-u_n=\frac{1}{n}+\frac{1}{n+1}\to 0$.

**Étape 2 — Utiliser le théorème des suites adjacentes.**
Les suites sont adjacentes : elles convergent donc vers la même limite. Comme $u_n\to 5$ et $v_n\to 5$, cette limite commune est $5$.

**Étape 3 — Conclure.**
La limite commune est $5$. La valeur cherchée est $5$. On vérifie que $u_n<5<v_n$ pour tout $n\ge 1$.

> **Conclusion.** La valeur cherchée est $\boxed{5}$.`,
    r`**Étape 1 — Calculer la moyenne de Cesàro.**
On a déjà vu que pour $u_n=(-1)^n$, la moyenne $\frac{u_1+\cdots+u_n}{n}$ vaut $0$ si $n$ est pair et $-\frac{1}{n}$ si $n$ est impair. Elle tend donc vers $0$.

**Étape 2 — Étudier la suite $(u_n)$.**
La suite $u_n=(-1)^n$ prend alternativement les valeurs $-1$ et $1$. Elle ne se rapproche d'aucune limite : elle ne converge pas.

**Étape 3 — Identifier la proposition.**
La moyenne tend vers $0$ alors que $(u_n)$ ne converge pas. La proposition A est correcte. B et C sont fausses car $(u_n)$ ne converge ni vers $0$ ni vers $1$, D est fausse car $(u_n)$ est bornée.

> **Conclusion.** La bonne réponse est la proposition A : « elle ne converge pas ».`,
    r`**Étape 1 — Rappeler le théorème de Cesàro.**
Le théorème affirme que si $u_n\to L$, alors $\frac{u_1+\cdots+u_n}{n}\to L$. Il ne dit rien de la réciproque.

**Étape 2 — Donner un contre-exemple.**
Pour $u_n=(-1)^n$, la moyenne $\frac{u_1+\cdots+u_n}{n}$ tend vers $0$, mais la suite $(u_n)$ ne converge pas : elle alterne entre $-1$ et $1$.

**Étape 3 — Conclure.**
La réciproque est donc fausse : la convergence de la moyenne n'entraîne pas celle de la suite. La réponse est négative.

> **Conclusion.** La réponse est « non » : si $\frac{u_1+\cdots+u_n}{n}$ converge, la suite $(u_n)$ ne converge pas forcément.`,
    r`**Étape 1 — Vérifier B.**
B est le théorème de Cesàro : si $u_n\to L$, alors $\frac{u_1+\cdots+u_n}{n}\to L$ : vrai.

**Étape 2 — Réfuter A et vérifier C, D.**
A est fausse : la réciproque de Cesàro est fausse, avec $u_n=(-1)^n$ comme contre-exemple. C est vraie : une fonction contractante de rapport $k\in[0,1[$ admet un unique point fixe. D est vraie : c'est la majoration de l'erreur pour une suite contractante.

**Étape 3 — Conclure.**
Les affirmations B, C et D sont vraies, A est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition B : « si $u_n\to L$, alors $\frac{u_1+\cdots+u_n}{n}\to L$ », la proposition C : « une fonction contractante de rapport $k\in[0,1[$ admet un unique point fixe » et la proposition D : « si $0\le k<1$, alors $|u_n-L|\le \frac{k^n}{1-k}|u_1-u_0|$ ».`,
    r`**Étape 1 — Remplacer les valeurs.**
On a $k=\frac23$, $n=1$ et $|u_1-u_0|=1$. La majoration devient $\frac{2/3}{1-2/3}\times 1$.

**Étape 2 — Calculer.**
On obtient $\frac{2/3}{1/3}=\frac23\times 3=2$.

**Étape 3 — Conclure.**
La majoration vaut $2$. La valeur cherchée est $2$. Cela signifie que $|u_1-L|\le 2$, ce qui est cohérent avec la convergence de la suite vers $L$.

> **Conclusion.** La valeur cherchée est $\boxed{2}$.`,
  ],
};
