import type { CahierExerciseInput } from "../types";

/** Cahier d'entraînement — tle-logarithme (Fonction logarithme népérien). Fichier généré : ne pas modifier à la main. */
const r = String.raw;

export const bank: Record<string, CahierExerciseInput[]> = {
  "tle-logarithme-p0-s0": [
    { title: r`Valeur de $e^{\ln 7}$`, prompt: r`Quelle est la valeur de $e^{\ln 7}$ ?`, type: "numeric", answer: { type: "numeric", value: 7 }, difficulty: 1 },
    { title: r`Fonction réciproque de $\ln$`, prompt: r`La fonction $\ln$ est la fonction réciproque de :`, type: "qcm", options: [r`$x\mapsto x^2$`, r`$\exp$`, r`$\ln$`, r`$x\mapsto \frac1x$`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Domaine de $\ln$`, prompt: r`La fonction $\ln$ est-elle définie sur $\mathbb{R}$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["non"] }, difficulty: 1 },
    { title: r`Valeur de $\ln(e^4)$`, prompt: r`Quelle est la valeur de $\ln(e^4)$ ?`, type: "numeric", answer: { type: "numeric", value: 4 }, difficulty: 1 },
    { title: r`Composition de $\ln$ et de $\exp$`, prompt: r`Pour tout réel $x$, on a :`, type: "qcm", options: [r`$\ln(e^x)=e^x$`, r`$e^{\ln x}=x$`, r`$\ln(e^x)=x$`, r`$\ln(e^x)=0$`], answer: { type: "qcm", correct: [2] }, difficulty: 1 },
    { title: r`Calcul de $\ln(e^3)+e^{\ln 5}$`, prompt: r`Quelle est la valeur de $\ln(e^3)+e^{\ln 5}$ ?`, type: "numeric", answer: { type: "numeric", value: 8 }, difficulty: 2 },
    { title: r`Image de la fonction exponentielle`, prompt: r`La fonction exponentielle réalise une bijection de $\mathbb{R}$ sur :`, type: "qcm", options: [r`$\mathbb{R}$`, r`$[0;+\infty[$`, r`$]-\infty;0[$`, r`$]0;+\infty[$`], answer: { type: "qcm", correct: [3] }, difficulty: 2 },
    { title: r`Logarithme d'un nombre négatif`, prompt: r`Pour $x=-2$, l'expression $\ln x$ a-t-elle un sens ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["non"] }, difficulty: 2 },
    { title: r`Propriétés de la fonction $\ln$`, prompt: r`Cocher les affirmations vraies sur la fonction $\ln$.`, type: "multi", options: [r`pour tout $x>0$, $e^{\ln x}=x$`, r`pour tout réel $x$, $\ln(e^x)=x$`, r`la fonction $\ln$ est définie sur $]0;+\infty[$`, r`la fonction $\ln$ est définie sur $\mathbb{R}$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 2 },
    { title: r`Résolution de $\ln x=2$`, prompt: r`L'équation $\ln x=2$ a pour solution :`, type: "qcm", options: [r`$x=e^2$`, r`$x=2e$`, r`$x=2$`, r`$x=e^{-2}$`], answer: { type: "qcm", correct: [0] }, difficulty: 2 },
    { title: r`Valeur de $e^{\ln 4+\ln 5}$`, prompt: r`Quelle est la valeur de $e^{\ln 4+\ln 5}$ ?`, type: "numeric", answer: { type: "numeric", value: 20 }, difficulty: 3 },
    { title: r`Idée historique du logarithme`, prompt: r`Pour $a>0$ et $b>0$, l'égalité $\ln(ab)=\ln a+\ln b$ traduit l'idée historique du logarithme car elle transforme :`, type: "qcm", options: [r`une somme en produit`, r`un quotient en différence`, r`un produit en somme`, r`une puissance en produit`], answer: { type: "qcm", correct: [2] }, difficulty: 3 },
    { title: r`Existence d'une solution de $\ln x=-1$`, prompt: r`L'équation $\ln x=-1$ admet-elle une solution dans $]0;+\infty[$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 3 },
    { title: r`Équation $\ln x=y$`, prompt: r`Cocher les affirmations vraies sur l'équation $\ln x=y$.`, type: "multi", options: [r`pour tout réel $y$, l'équation $\ln x=y$ admet une unique solution dans $]0;+\infty[$`, r`cette unique solution est $x=e^y$`, r`cette unique solution est $x=\ln y$`, r`l'équation $\ln x=0$ a pour solution $x=1$`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 3 },
    { title: r`Calcul de $\ln(e^{10})-e^{\ln 6}$`, prompt: r`Quelle est la valeur de $\ln(e^{10})-e^{\ln 6}$ ?`, type: "numeric", answer: { type: "numeric", value: 4 }, difficulty: 3 },
    { title: r`Expression composée $\ln(e^{e^{\ln 3}})$`, prompt: r`Quelle est la valeur de $\ln\left(e^{e^{\ln 3}}\right)$ ?`, type: "numeric", answer: { type: "numeric", value: 3 }, difficulty: 4 },
    { title: r`Simplification de $\ln(e^x)$`, prompt: r`Pour tout réel $x$, l'expression $\ln(e^x)$ :`, type: "qcm", options: [r`n'est pas définie`, r`est égale à $x$`, r`est égale à $e^x$`, r`est égale à $0$`], answer: { type: "qcm", correct: [1] }, difficulty: 4 },
    { title: r`Domaine de $e^{\ln x}$`, prompt: r`Pour tout réel $x$, l'égalité $e^{\ln x}=x$ est-elle vraie ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["non"] }, difficulty: 4 },
    { title: r`Domaines des composées`, prompt: r`Cocher les affirmations vraies sur les domaines et les composées.`, type: "multi", options: [r`l'expression $\ln(e^x)$ n'est définie que pour $x>0$`, r`pour tout réel $x$, $\ln(e^x)=x$`, r`l'expression $e^{\ln x}$ n'est définie que pour $x>0$`, r`pour tout $x>0$, $e^{\ln x}=x$`], answer: { type: "multi", correct: [1, 2, 3] }, difficulty: 4 },
    { title: r`Calcul de $\ln(e^2\times e^3)$`, prompt: r`Quelle est la valeur de $\ln\left(e^2\times e^3\right)$ ?`, type: "numeric", answer: { type: "numeric", value: 5 }, difficulty: 4 },
  ],
  "tle-logarithme-p1-s0": [
    { title: r`Définition du logarithme népérien`, prompt: r`Pour $x>0$, quelle égalité définit $\ln x$ ?`, type: "qcm", options: [r`$e^x=y$`, r`$e^y=x$`, r`$x^y=e$`, r`On ne peut pas traduire cette définition sans connaître la valeur numérique de $x$.`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Logarithme d'une puissance de $e$`, prompt: r`Quelle est la valeur de $\ln(e^6)$ ?`, type: "numeric", answer: { type: "numeric", value: 6 }, difficulty: 1 },
    { title: r`Domaine de la fonction $\ln$`, prompt: r`La fonction $\ln$ est-elle définie sur $]0,+\infty[$ ? Répondre par « oui » ou « non ».`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 1 },
    { title: r`Propriétés de la fonction réciproque`, prompt: r`Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`Pour tout $x>0$, $\ln x$ est l'unique réel $y$ tel que $e^y=x$.`, r`La fonction $\ln$ est la fonction réciproque de la fonction exponentielle.`, r`Pour tout réel $y$, $\ln(e^y)=y$.`, r`Pour tout réel $x$, $e^{\ln x}=x$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 1 },
    { title: r`Exponentielle d'un logarithme`, prompt: r`Quelle est la valeur de $e^{\ln 9}$ ?`, type: "numeric", answer: { type: "numeric", value: 9 }, difficulty: 1 },
    { title: r`Image de la fonction $\ln$`, prompt: r`Quel est l'ensemble image de la fonction $\ln$ ?`, type: "qcm", options: [r`$]0,+\infty[$`, r`$[0,+\infty[$`, r`$\mathbb{R}$`, r`On ne peut pas déterminer l'image de $\ln$ sans tracer sa courbe représentative.`], answer: { type: "qcm", correct: [2] }, difficulty: 2 },
    { title: r`Logarithme d'une puissance négative de $e$`, prompt: r`Quelle est la valeur de $\ln(e^{-4})$ ?`, type: "numeric", answer: { type: "numeric", value: -4 }, difficulty: 2 },
    { title: r`Existence d'une solution pour $\ln x=\frac{1}{2}$`, prompt: r`L'équation $\ln x=\frac{1}{2}$ admet-elle une solution dans $]0,+\infty[$ ? Répondre par « oui » ou « non ».`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 2 },
    { title: r`Bijection et monotonie`, prompt: r`Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`La fonction exponentielle est continue et strictement croissante sur $\mathbb{R}$.`, r`L'exponentielle réalise une bijection de $\mathbb{R}$ sur $]0,+\infty[$.`, r`La fonction $\ln$ est une bijection de $]0,+\infty[$ sur $\mathbb{R}$.`, r`La fonction $\ln$ est strictement décroissante sur $]0,+\infty[$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 2 },
    { title: r`Différence entre deux compositions`, prompt: r`Quelle est la valeur de $e^{\ln 12}-\ln(e^4)$ ?`, type: "numeric", answer: { type: "numeric", value: 8 }, difficulty: 2 },
    { title: r`Différence entre logarithme et exponentielle`, prompt: r`Quelle est la valeur de $\ln(e^7)-e^{\ln 2}$ ?`, type: "numeric", answer: { type: "numeric", value: 5 }, difficulty: 3 },
    { title: r`Résolution de $\ln x=-2$`, prompt: r`L'équation $\ln x=-2$ a pour unique solution :`, type: "qcm", options: [r`$x=-e^2$`, r`$x=-2e$`, r`$x=\frac{1}{e^2}$`, r`On ne peut pas résoudre cette équation, car le second membre est négatif alors que $\ln x$ est toujours positif.`], answer: { type: "qcm", correct: [2] }, difficulty: 3 },
    { title: r`Solution de $\ln x=e$`, prompt: r`L'équation $\ln x=e$ a-t-elle pour solution $x=1$ ? Répondre par « oui » ou « non ».`, type: "short", answer: { type: "short", accepted: ["non"] }, difficulty: 3 },
    { title: r`Conséquences de la bijection`, prompt: r`Parmi les propositions suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`Pour tout $x>0$, l'équation $\ln t=x$ d'inconnue $t$ a pour solution $t=e^x$.`, r`La fonction $\ln$ prend des valeurs négatives, nulles et positives.`, r`La courbe de $\ln$ coupe l'axe des abscisses au point de coordonnées $(1;0)$.`, r`Pour tout réel $x$, on a $\ln(e^x)=e^x$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 3 },
    { title: r`Somme de deux composées`, prompt: r`Quelle est la valeur de $e^{\ln 7}+\ln(e^{-2})$ ?`, type: "numeric", answer: { type: "numeric", value: 5 }, difficulty: 3 },
    { title: r`Composée du logarithme et de l'exponentielle`, prompt: r`Pour tout réel $x$, l'expression $\ln(e^x)$ :`, type: "qcm", options: [r`est définie et vaut $x$`, r`n'est définie que pour $x>0$`, r`vaut $e^x$`, r`n'est pas définie lorsque $x$ est négatif, car un logarithme ne peut pas avoir un argument négatif.`], answer: { type: "qcm", correct: [0] }, difficulty: 4 },
    { title: r`Domaine de $e^{\ln x}$`, prompt: r`Quel est l'ensemble des réels $x$ pour lesquels l'expression $e^{\ln x}$ est définie ?`, type: "qcm", options: [r`On ne peut pas répondre, car il faudrait d'abord connaître le signe de $x$.`, r`$\mathbb{R}$`, r`$[0,+\infty[$`, r`$]0,+\infty[$`], answer: { type: "qcm", correct: [3] }, difficulty: 4 },
    { title: r`Équation avec un second membre très négatif`, prompt: r`L'équation $\ln x=-100$ admet-elle une solution dans $]0,+\infty[$ ? Répondre par « oui » ou « non ».`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 4 },
    { title: r`Synthèse sur la fonction réciproque`, prompt: r`Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`Pour tout réel $x$, $\ln(e^x)$ est défini et égal à $x$.`, r`Pour tout réel $x>0$, $e^{\ln x}=x$.`, r`Pour tout réel $y$, l'équation $\ln x=y$ a une unique solution $x=e^y$ dans $]0,+\infty[$.`, r`L'équation $e^y=-1$ admet une solution réelle $y=\ln(-1)$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 4 },
    { title: r`Composition imbriquée`, prompt: r`Quelle est la valeur de $\ln\left(e^{e^{\ln 4}}\right)$ ?`, type: "numeric", answer: { type: "numeric", value: 4 }, difficulty: 4 },
  ],
  "tle-logarithme-p1-s1": [
    { title: r`Simplification de $\ln(e^y)$`, prompt: r`Pour tout réel $y$, que vaut $\ln(e^y)$ ?`, type: "qcm", options: [r`$e^y$`, r`$1$`, r`$y$`, r`On ne peut pas simplifier cette expression sans connaître la valeur numérique de $y$.`], answer: { type: "qcm", correct: [2] }, difficulty: 1 },
    { title: r`Exponentielle d'un logarithme`, prompt: r`Quelle est la valeur de $e^{\ln 6}$ ?`, type: "numeric", answer: { type: "numeric", value: 6 }, difficulty: 1 },
    { title: r`Domaine de $e^{\ln x}$`, prompt: r`L'égalité $e^{\ln x}=x$ est-elle vraie pour tout réel $x>0$ ? Répondre par « oui » ou « non ».`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 1 },
    { title: r`Équivalences fondamentales`, prompt: r`Parmi les égalités suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`$\ln(e^y)=y$ pour tout réel $y$.`, r`$e^{\ln x}=x$ pour tout réel $x>0$.`, r`$\ln x=y$ équivaut à $e^y=x$ pour $x>0$ et $y\in\mathbb{R}$.`, r`$e^{\ln x}=x$ pour tout réel $x$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 1 },
    { title: r`Logarithme d'une puissance négative de $e$`, prompt: r`Quelle est la valeur de $\ln(e^{-2})$ ?`, type: "numeric", answer: { type: "numeric", value: -2 }, difficulty: 1 },
    { title: r`Simplification de $e^{\ln(3x)}$`, prompt: r`Pour tout réel $x>0$, l'expression $e^{\ln(3x)}$ est égale à :`, type: "qcm", options: [r`$3x$`, r`$\ln(3x)$`, r`$3e^x$`, r`On ne peut pas simplifier cette expression, car $3x$ n'est pas forcément un réel positif.`], answer: { type: "qcm", correct: [0] }, difficulty: 2 },
    { title: r`Somme de deux exponentielles de logarithmes`, prompt: r`Quelle est la valeur de $e^{\ln 2}+e^{\ln 5}$ ?`, type: "numeric", answer: { type: "numeric", value: 7 }, difficulty: 2 },
    { title: r`Domaine de $\ln(e^{2x-1})$`, prompt: r`L'expression $\ln(e^{2x-1})$ est-elle définie pour tout réel $x$ ? Répondre par « oui » ou « non ».`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 2 },
    { title: r`Simplifications avec des expressions positives`, prompt: r`Parmi les simplifications suivantes, lesquelles sont correctes ?`, type: "multi", options: [r`$\ln(e^{x^2+1})=x^2+1$ pour tout réel $x$.`, r`$e^{\ln(x^2+1)}=x^2+1$ pour tout réel $x$.`, r`$\ln(e^{3x})=3x$ pour tout réel $x$.`, r`$e^{\ln(x^2)}=x^2$ pour tout réel $x$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 2 },
    { title: r`Différence de deux composées`, prompt: r`Quelle est la valeur de $\ln(e^4)-e^{\ln 3}$ ?`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 2 },
    { title: r`Produit d'une composée et d'une exponentielle`, prompt: r`Quelle est la valeur de $\ln\left(e^{1/2}\right)\times e^{\ln 4}$ ?`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 3 },
    { title: r`Résolution de $\ln x=5$`, prompt: r`Pour $x>0$, l'équation $\ln x=5$ équivaut à :`, type: "qcm", options: [r`On ne peut pas transformer cette équation sans connaître la valeur exacte de $e$.`, r`$x=5e$`, r`$x=e^{-5}$`, r`$x=e^5$`], answer: { type: "qcm", correct: [3] }, difficulty: 3 },
    { title: r`Solution de $\ln x=e^2$`, prompt: r`L'équation $\ln x=e^2$ a-t-elle pour unique solution $x=e^2$ ? Répondre par « oui » ou « non ».`, type: "short", answer: { type: "short", accepted: ["non"] }, difficulty: 3 },
    { title: r`Applications des équivalences fondamentales`, prompt: r`Parmi les propositions suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`Pour tout réel $y$, $\ln(e^y)=y$.`, r`Pour tout réel $x>0$, $e^{\ln x}=x$.`, r`L'équation $\ln x=2$ a pour solution $x=e^2$.`, r`L'expression $e^{\ln(x-1)}$ est définie pour tout réel $x$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 3 },
    { title: r`Composition imbriquée`, prompt: r`Quelle est la valeur de $\ln\left(e^{e^{\ln 3}}\right)$ ?`, type: "numeric", answer: { type: "numeric", value: 3 }, difficulty: 3 },
    { title: r`Domaine et simplification de $e^{\ln(x^2+1)}$`, prompt: r`Pour tout réel $x$, l'expression $e^{\ln(x^2+1)}$ :`, type: "qcm", options: [r`n'est pas définie lorsque $x$ est négatif`, r`est définie et vaut $x^2+1$`, r`est définie et vaut $x^2$`, r`On ne peut pas simplifier cette expression, car le logarithme d'un carré n'est défini que pour $x$ strictement positif.`], answer: { type: "qcm", correct: [1] }, difficulty: 4 },
    { title: r`Nombre de solutions d'une équation logarithmique`, prompt: r`Combien de solutions réelles l'équation $e^{\ln(x-2)}=3$ admet-elle ?`, type: "qcm", options: [r`$0$`, r`$2$`, r`$1$`, r`On ne peut pas conclure, car il faudrait connaître le signe de $x-2$ avant de simplifier.`], answer: { type: "qcm", correct: [2] }, difficulty: 4 },
    { title: r`Domaine de $e^{\ln(x^2)}$ en zéro`, prompt: r`L'expression $e^{\ln(x^2)}$ est-elle définie pour $x=0$ ? Répondre par « oui » ou « non ».`, type: "short", answer: { type: "short", accepted: ["non"] }, difficulty: 4 },
    { title: r`Synthèse sur les équivalences fondamentales`, prompt: r`Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`Pour tout réel $x$, $e^{\ln(x^2+1)}=x^2+1$.`, r`Pour tout réel $x$, $\ln(e^{x^2+1})=x^2+1$.`, r`L'expression $e^{\ln(x^2)}$ est définie sur $\mathbb{R}^*$.`, r`Pour tout réel $x$, $e^{\ln(x^2)}=x^2$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 4 },
    { title: r`Composition imbriquée et différence`, prompt: r`Quelle est la valeur de $\ln\left(e^{e^{\ln 5}}\right)-e^{\ln 2}$ ?`, type: "numeric", answer: { type: "numeric", value: 3 }, difficulty: 4 },
  ],
  "tle-logarithme-p1-s2": [
    { title: r`Valeur de $\ln e$`, prompt: r`Quelle est la valeur de $\ln e$ ?`, type: "qcm", options: [r`$1$`, r`$0$`, r`$e$`, r`On ne peut pas connaître cette valeur sans calculatrice, car $e$ n'est pas un nombre entier.`], answer: { type: "qcm", correct: [0] }, difficulty: 1 },
    { title: r`Valeur de $\ln 1$`, prompt: r`Quelle est la valeur de $\ln 1$ ?`, type: "numeric", answer: { type: "numeric", value: 0 }, difficulty: 1 },
    { title: r`Logarithme de $e^3$`, prompt: r`L'égalité $\ln(e^3)=3$ est-elle vraie ? Répondre par « oui » ou « non ».`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 1 },
    { title: r`Valeurs particulières exactes`, prompt: r`Parmi les valeurs suivantes, lesquelles sont exactes ?`, type: "multi", options: [r`$\ln 1=0$`, r`$\ln e=1$`, r`$\ln(e^2)=2$`, r`$\ln 0=1$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 1 },
    { title: r`Logarithme de $e^{-1}$`, prompt: r`Quelle est la valeur de $\ln(e^{-1})$ ?`, type: "numeric", answer: { type: "numeric", value: -1 }, difficulty: 1 },
    { title: r`Logarithme de la racine carrée de $e$`, prompt: r`Quelle est la valeur exacte de $\ln\sqrt{e}$ ?`, type: "qcm", options: [r`$0$`, r`$1$`, r`$\frac{1}{2}$`, r`On ne peut pas simplifier $\ln\sqrt{e}$, car la racine carrée n'est pas définie sur $\mathbb{R}$.`], answer: { type: "qcm", correct: [2] }, difficulty: 2 },
    { title: r`Somme de deux logarithmes de puissances de $e$`, prompt: r`Quelle est la valeur de $\ln(e^4)+\ln(e^{-2})$ ?`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 2 },
    { title: r`Valeur approchée de $\ln 2$`, prompt: r`La valeur approchée de $\ln 2$ arrondie à trois décimales est-elle $0{,}693$ ? Répondre par « oui » ou « non ».`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 2 },
    { title: r`Valeurs exactes avec des exposants négatifs`, prompt: r`Parmi les égalités suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`$\ln(e^{-1})=-1$`, r`$\ln\sqrt{e}=\frac{1}{2}$`, r`$\ln(e^0)=0$`, r`$\ln(e^{-2})=2$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 2 },
    { title: r`Somme de logarithmes de puissances de $e$`, prompt: r`Quelle est la valeur de $\ln(e^2)+\ln(e^3)$ ?`, type: "numeric", answer: { type: "numeric", value: 5 }, difficulty: 2 },
    { title: r`Composition avec un logarithme intermédiaire`, prompt: r`Quelle est la valeur de $e^{\ln(\ln(e^7))}$ ?`, type: "numeric", answer: { type: "numeric", value: 7 }, difficulty: 3 },
    { title: r`Logarithme de $e^2\sqrt{e}$`, prompt: r`Quelle est la valeur exacte de $\ln(e^2\sqrt{e})$ ?`, type: "qcm", options: [r`$2$`, r`$\frac{5}{2}$`, r`$5$`, r`On ne peut pas simplifier cette expression, car le produit $e^2\sqrt{e}$ n'est pas une puissance de $e$.`], answer: { type: "qcm", correct: [1] }, difficulty: 3 },
    { title: r`Logarithme de l'inverse de $e$`, prompt: r`L'égalité $\ln\left(\frac{1}{e}\right)=1$ est-elle vraie ? Répondre par « oui » ou « non ».`, type: "short", answer: { type: "short", accepted: ["non"] }, difficulty: 3 },
    { title: r`Valeurs approchées usuelles`, prompt: r`Parmi les valeurs approchées suivantes, lesquelles sont correctes ?`, type: "multi", options: [r`$\ln 2\approx0{,}693$`, r`$\ln 3\approx1{,}099$`, r`$\ln 10\approx2{,}303$`, r`$\ln 10\approx1{,}099$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 3 },
    { title: r`Mélange de valeurs particulières`, prompt: r`Quelle est la valeur de $\ln(e^3)+e^{\ln 5}-\ln 1$ ?`, type: "numeric", answer: { type: "numeric", value: 8 }, difficulty: 3 },
    { title: r`Composition imbriquée avec $\ln 2$`, prompt: r`Quelle est la valeur exacte de $\ln\left(e^{e^{\ln 2}}\right)$ ?`, type: "qcm", options: [r`$0$`, r`$e^2$`, r`$e$`, r`$2$`], answer: { type: "qcm", correct: [3] }, difficulty: 4 },
    { title: r`Logarithme de $e^n$ pour $n$ entier`, prompt: r`Pour tout entier relatif $n$, que vaut $\ln(e^n)$ ?`, type: "qcm", options: [r`$n$`, r`$e^n$`, r`$ne$`, r`On ne peut pas connaître cette valeur sans préciser si $n$ est positif ou négatif.`], answer: { type: "qcm", correct: [0] }, difficulty: 4 },
    { title: r`Logarithme de $e^{\ln 2}$`, prompt: r`L'égalité $\ln\left(e^{\ln 2}\right)=2$ est-elle vraie ? Répondre par « oui » ou « non ».`, type: "short", answer: { type: "short", accepted: ["non"] }, difficulty: 4 },
    { title: r`Synthèse sur les valeurs particulières`, prompt: r`Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`Pour tout entier relatif $n$, $\ln(e^n)=n$.`, r`$\ln\left(e^{\ln 2}\right)=\ln 2$.`, r`$\ln\sqrt{e}=\frac{1}{2}$.`, r`$\ln(e^{-2})=\frac{1}{2}$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 4 },
    { title: r`Composition imbriquée avec $e^3$`, prompt: r`Quelle est la valeur de $e^{\ln\left(\ln\left(e^{e^3}\right)\right)}$ ?`, type: "numeric", answer: { type: "numeric", value: 3 }, difficulty: 4 },
  ],
  "tle-logarithme-p1-s3": [
    { title: r`Solution de $\ln x=0$`, prompt: r`Quel est l'unique réel $x>0$ tel que $\ln x=0$ ?`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 1 },
    { title: r`Signe positif de $\ln x$`, prompt: r`Pour $x>0$, on a $\ln x>0$ si et seulement si :`, type: "qcm", options: [r`$x>0$`, r`$x>1$`, r`$0<x<1$`, r`$x<1$`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Signe de $\ln 2$`, prompt: r`Le nombre $\ln 2$ est-il positif ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 1 },
    { title: r`Plus petit entier tel que $\ln x>0$`, prompt: r`Quel est le plus petit entier strictement positif $x$ tel que $\ln x>0$ ?`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 1 },
    { title: r`Signe de $\ln x$ sur $]0;1[$`, prompt: r`Pour $0<x<1$, le signe de $\ln x$ est :`, type: "qcm", options: [r`positif`, r`nul`, r`négatif`, r`cela dépend de $x$`], answer: { type: "qcm", correct: [2] }, difficulty: 1 },
    { title: r`Calcul de $\ln 1+\ln(e^{-3})$`, prompt: r`Quelle est la valeur de $\ln 1+\ln(e^{-3})$ ?`, type: "numeric", answer: { type: "numeric", value: -3 }, difficulty: 2 },
    { title: r`Signe de $\ln 0{,}25$`, prompt: r`Pour $x=0{,}25$, le signe de $\ln x$ est :`, type: "qcm", options: [r`positif`, r`nul`, r`on ne peut pas savoir`, r`négatif`], answer: { type: "qcm", correct: [3] }, difficulty: 2 },
    { title: r`Signe de $\ln 0{,}9$`, prompt: r`Le nombre $\ln 0{,}9$ est-il positif ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["non"] }, difficulty: 2 },
    { title: r`Règles de signe de $\ln x$`, prompt: r`Cocher les affirmations vraies sur le signe de $\ln x$.`, type: "multi", options: [r`si $x>1$, alors $\ln x>0$`, r`si $0<x<1$, alors $\ln x<0$`, r`si $x>0$, alors $\ln x>0$`, r`$\ln x=0$ si et seulement si $x=1$`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 2 },
    { title: r`Résolution de $\ln x<0$`, prompt: r`L'ensemble des solutions de l'inéquation $\ln x<0$ est :`, type: "qcm", options: [r`$]0;1[$`, r`$]-\infty;1[$`, r`$]1;+\infty[$`, r`$\emptyset$`], answer: { type: "qcm", correct: [0] }, difficulty: 2 },
    { title: r`Entiers de $[1;5]$ tels que $\ln x<0$`, prompt: r`Pour combien d'entiers $x$ appartenant à $[1;5]$ a-t-on $\ln x<0$ ?`, type: "numeric", answer: { type: "numeric", value: 0 }, difficulty: 3 },
    { title: r`Justification du signe sur $]0;1[$`, prompt: r`Pour $0<x<1$, $\ln x$ est négatif car :`, type: "qcm", options: [r`$x$ est plus petit que $0$`, r`$x$ est plus petit que $1$`, r`$x$ est plus grand que $1$`, r`$\ln x$ est toujours nul`], answer: { type: "qcm", correct: [1] }, difficulty: 3 },
    { title: r`Ensemble de solutions de $\ln x<0$`, prompt: r`L'inéquation $\ln x<0$ a-t-elle pour ensemble de solutions $]-\infty;1[$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["non"] }, difficulty: 3 },
    { title: r`Inéquations avec $\ln$`, prompt: r`Cocher les affirmations vraies sur les inéquations avec $\ln$.`, type: "multi", options: [r`l'ensemble des solutions de $\ln x>0$ est $]0;+\infty[$`, r`l'ensemble des solutions de $\ln x>0$ est $]1;+\infty[$`, r`l'ensemble des solutions de $\ln x\le0$ est $]0;1]$`, r`$\ln 3>0$`], answer: { type: "multi", correct: [1, 2, 3] }, difficulty: 3 },
    { title: r`Calcul de $\ln(e^{-2})+\ln(e^5)$`, prompt: r`Quelle est la valeur de $\ln(e^{-2})+\ln(e^5)$ ?`, type: "numeric", answer: { type: "numeric", value: 3 }, difficulty: 3 },
    { title: r`Entiers de $[1;10]$ tels que $\ln x\ge0$`, prompt: r`Pour combien d'entiers $x$ appartenant à $[1;10]$ a-t-on $\ln x\ge0$ ?`, type: "numeric", answer: { type: "numeric", value: 10 }, difficulty: 4 },
    { title: r`Résolution de $\ln x\ge0$`, prompt: r`L'ensemble des solutions de l'inéquation $\ln x\ge0$ est :`, type: "qcm", options: [r`$[0;+\infty[$`, r`$]1;+\infty[$`, r`$]-\infty;1]$`, r`$[1;+\infty[$`], answer: { type: "qcm", correct: [3] }, difficulty: 4 },
    { title: r`Signe de $\ln 0{,}999$`, prompt: r`Le nombre $\ln 0{,}999$ est-il strictement négatif ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 4 },
    { title: r`Signes de quelques valeurs`, prompt: r`Cocher les affirmations vraies sur le signe de $\ln x$.`, type: "multi", options: [r`$\ln 0{,}5<0$`, r`$\ln 1=0$`, r`$\ln 10>0$`, r`pour tout $x>0$, $\ln x>0$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 4 },
    { title: r`Entiers de $[0;5]$ tels que $\ln x>0$`, prompt: r`Pour combien d'entiers $x$ appartenant à $[0;5]$ a-t-on $\ln x>0$ ?`, type: "numeric", answer: { type: "numeric", value: 4 }, difficulty: 4 },
  ],
  "tle-logarithme-p1-s4": [
    { title: r`Sens de variation de la fonction $\ln$`, prompt: r`La fonction $\ln$ est :`, type: "qcm", options: [r`décroissante sur $]0,+\infty[$`, r`strictement croissante sur $]0,+\infty[$`, r`constante sur $]0,+\infty[$`, r`strictement croissante sur $\mathbb{R}$ tout entier, car la fonction exponentielle l'est.`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Image de $e^5$ par $\ln$`, prompt: r`Quelle est la valeur de $\ln x$ lorsque $x=e^5$ ?`, type: "numeric", answer: { type: "numeric", value: 5 }, difficulty: 1 },
    { title: r`Continuité de $\ln$`, prompt: r`La fonction $\ln$ est-elle continue sur $]0,+\infty[$ ? Répondre par « oui » ou « non ».`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 1 },
    { title: r`Propriétés globales de $\ln$`, prompt: r`Parmi les affirmations suivantes sur la fonction $\ln$, lesquelles sont vraies ?`, type: "multi", options: [r`$\ln$ est strictement croissante sur $]0,+\infty[$.`, r`$\ln$ est continue sur $]0,+\infty[$.`, r`$\ln$ est une bijection de $]0,+\infty[$ sur $\mathbb{R}$.`, r`$\ln$ est définie et continue sur $\mathbb{R}$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 1 },
    { title: r`Logarithme de l'unité`, prompt: r`Quelle est la valeur de $\ln x$ lorsque $x=1$ ?`, type: "numeric", answer: { type: "numeric", value: 0 }, difficulty: 1 },
    { title: r`Conservation des inégalités par $\ln$`, prompt: r`Si $0<a<b$, quelle inégalité est vraie ?`, type: "qcm", options: [r`$\ln a>\ln b$`, r`$\ln a=\ln b$`, r`On ne peut pas comparer $\ln a$ et $\ln b$ sans connaître leurs valeurs numériques.`, r`$\ln a<\ln b$`], answer: { type: "qcm", correct: [3] }, difficulty: 2 },
    { title: r`Différence de deux logarithmes de puissances de $e$`, prompt: r`Quelle est la valeur de $\ln(e^4)-\ln(e^3)$ ?`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 2 },
    { title: r`Équation avec égalité de logarithmes`, prompt: r`L'équation $\ln x=\ln 7$ a-t-elle pour unique solution $x=7$ ? Répondre par « oui » ou « non ».`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 2 },
    { title: r`Injection, stricte croissance et bijection`, prompt: r`Parmi les propriétés suivantes de $\ln$, lesquelles sont vraies ?`, type: "multi", options: [r`Si $0<a<b$, alors $\ln a<\ln b$.`, r`Si $\ln a=\ln b$ avec $a>0$ et $b>0$, alors $a=b$.`, r`Pour tout réel $y$, l'équation $\ln x=y$ a une unique solution dans $]0,+\infty[$.`, r`La fonction $\ln$ est paire, car $\ln(-x)=\ln x$ pour $x>0$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 2 },
    { title: r`Antécédent de $0$ par $\ln$`, prompt: r`Quel est l'unique réel $x>0$ tel que $\ln x=0$ ?`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 2 },
    { title: r`Nombre de solutions de $\ln x=2$`, prompt: r`Combien de solutions l'équation $\ln x=2$ admet-elle dans $]0,+\infty[$ ?`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 3 },
    { title: r`Image de l'intervalle $]1,+\infty[$ par $\ln$`, prompt: r`Quel est l'ensemble image de l'intervalle $]1,+\infty[$ par la fonction $\ln$ ?`, type: "qcm", options: [r`$]0,+\infty[$`, r`$\mathbb{R}$`, r`$]1,+\infty[$`, r`On ne peut pas déterminer cette image sans connaître les limites de $\ln$ en $0$ et en $+\infty$.`], answer: { type: "qcm", correct: [0] }, difficulty: 3 },
    { title: r`Comparaison de deux logarithmes`, prompt: r`Si $0<a<b$, a-t-on toujours $\ln a<\ln b$ ? Répondre par « oui » ou « non ».`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 3 },
    { title: r`Continuité, croissance et bijection`, prompt: r`Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`La fonction $\ln$ est continue sur $]0,+\infty[$ comme réciproque de la fonction exponentielle.`, r`La fonction $\ln$ est strictement croissante sur $]0,+\infty[$.`, r`Pour tout réel $y$, il existe un unique $x>0$ tel que $\ln x=y$.`, r`La courbe de $\ln$ admet l'axe des ordonnées comme axe de symétrie.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 3 },
    { title: r`Solution de $\ln x=\ln 9$`, prompt: r`Quelle est la valeur de $x$ telle que $\ln x=\ln 9$ ?`, type: "numeric", answer: { type: "numeric", value: 9 }, difficulty: 3 },
    { title: r`Signification de la bijection`, prompt: r`La fonction $\ln$ est une bijection de $]0,+\infty[$ sur $\mathbb{R}$. Cela signifie que :`, type: "qcm", options: [r`pour tout réel $y$, l'équation $\ln x=y$ n'a pas toujours de solution dans $]0,+\infty[$`, r`pour tout réel $y$, l'équation $\ln x=y$ a exactement deux solutions dans $]0,+\infty[$`, r`pour tout réel $y$, l'équation $\ln x=y$ a exactement une solution $x=e^y$ dans $]0,+\infty[$`, r`La fonction $\ln$ est bijective de $]0,+\infty[$ sur $\mathbb{R}$, ce qui signifie qu'elle est seulement injective et non surjective.`], answer: { type: "qcm", correct: [2] }, difficulty: 4 },
    { title: r`Affirmation vraie sur $f(x)=\ln x$`, prompt: r`Soit $f$ la fonction définie sur $]0,+\infty[$ par $f(x)=\ln x$. Laquelle de ces affirmations est vraie ?`, type: "qcm", options: [r`$f$ est décroissante car sa dérivée est négative.`, r`$f$ réalise une bijection de $]0,+\infty[$ sur $\mathbb{R}$.`, r`$f$ est bornée sur $]0,+\infty[$.`, r`$f$ n'est pas continue en $0$, car elle n'y est pas définie, donc elle n'est pas continue sur son domaine.`], answer: { type: "qcm", correct: [1] }, difficulty: 4 },
    { title: r`Existence et unicité d'un antécédent`, prompt: r`Pour tout réel $y$, l'équation $\ln x=y$ admet-elle une unique solution dans $]0,+\infty[$ ? Répondre par « oui » ou « non ».`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 4 },
    { title: r`Synthèse sur les propriétés de $\ln$`, prompt: r`Parmi les propositions suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`La fonction $\ln$ est strictement croissante sur $]0,+\infty[$.`, r`Si $0<a<b$, alors $\ln a<\ln b$.`, r`Si $\ln a=\ln b$ avec $a>0$ et $b>0$, alors $a=b$.`, r`Pour tout réel $x$, $\ln(x^2)=2\ln x$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 4 },
    { title: r`Équation avec un carré`, prompt: r`Quelle est l'unique solution strictement positive de l'équation $\ln(x^2)=\ln 16$ ?`, type: "numeric", answer: { type: "numeric", value: 4 }, difficulty: 4 },
  ],
  "tle-logarithme-p1-s5": [
    { title: r`Origine de l'équivalence $\ln a=\ln b \iff a=b$`, prompt: r`Pour $a>0$ et $b>0$, l'équivalence $\ln a=\ln b \iff a=b$ vient de :`, type: "qcm", options: [r`la continuité de $\ln$ sur $]0,+\infty[$, qui empêche deux nombres différents d'avoir la même image`, r`la décroissance de $\ln$ sur $]0,+\infty[$`, r`la parité de $\ln$ sur $]0,+\infty[$`, r`la stricte croissance de $\ln$ sur $]0,+\infty[$`], answer: { type: "qcm", correct: [3] }, difficulty: 1 },
    { title: r`Plus petit entier vérifiant une inégalité de logarithmes`, prompt: r`Quel est le plus petit entier strictement positif $x$ tel que $\ln x>\ln 2$ ?`, type: "numeric", answer: { type: "numeric", value: 3 }, difficulty: 1 },
    { title: r`Équivalence avec l'inégalité stricte`, prompt: r`L'équivalence $\ln a<\ln b \iff a<b$ est-elle vraie pour $a>0$ et $b>0$ ? Répondre par « oui » ou « non ».`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 1 },
    { title: r`Équivalences de comparaison`, prompt: r`Pour $a>0$ et $b>0$, quelles équivalences sont vraies ?`, type: "multi", options: [r`$\ln a=\ln b \iff a=b$`, r`$\ln a<\ln b \iff a<b$`, r`$\ln a\le\ln b \iff a\le b$`, r`$\ln a<\ln b \iff a>b$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 1 },
    { title: r`Équation avec égalité de logarithmes`, prompt: r`Quelle est la solution de l'équation $\ln x=\ln 5$ ?`, type: "numeric", answer: { type: "numeric", value: 5 }, difficulty: 1 },
    { title: r`Résolution de $\ln x=c$`, prompt: r`Pour tout réel $c$ et tout $x>0$, l'équation $\ln x=c$ équivaut à :`, type: "qcm", options: [r`$x=e^c$`, r`$x=c^e$`, r`$x=ce$`, r`On ne peut pas résoudre cette équation sans connaître le signe de $c$, car $\ln x$ doit être positif.`], answer: { type: "qcm", correct: [0] }, difficulty: 2 },
    { title: r`Plus grand entier vérifiant une inégalité de logarithmes`, prompt: r`Quel est le plus grand entier strictement positif $x$ tel que $\ln x\le\ln 7$ ?`, type: "numeric", answer: { type: "numeric", value: 7 }, difficulty: 2 },
    { title: r`Ensemble de solutions de $\ln x\le2$`, prompt: r`L'inéquation $\ln x\le2$ a-t-elle pour ensemble de solutions $]0,e^2]$ ? Répondre par « oui » ou « non ».`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 2 },
    { title: r`Équivalences avec un réel $c$`, prompt: r`Parmi les équivalences suivantes, lesquelles sont vraies pour $x>0$ ?`, type: "multi", options: [r`$\ln x=2 \iff x=e^2$`, r`$\ln x\le2 \iff 0<x\le e^2$`, r`$\ln x<2 \iff 0<x<e^2$`, r`$\ln x\le2 \iff x\le e^2$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 2 },
    { title: r`Solution de $\ln x=\ln 8$`, prompt: r`Quelle est la solution de l'équation $\ln x=\ln 8$ ?`, type: "numeric", answer: { type: "numeric", value: 8 }, difficulty: 2 },
    { title: r`Plus grand entier sous une inégalité stricte`, prompt: r`Quel est le plus grand entier strictement positif $x$ tel que $\ln x<\ln 10$ ?`, type: "numeric", answer: { type: "numeric", value: 9 }, difficulty: 3 },
    { title: r`Résolution de $\ln x\le-1$`, prompt: r`L'ensemble des solutions de l'inéquation $\ln x\le-1$ est :`, type: "qcm", options: [r`$]-\infty,e^{-1}]$`, r`$[e^{-1},+\infty[$`, r`$]0,e^{-1}]$`, r`On ne peut pas résoudre cette inéquation, car $\ln x$ est toujours positif et ne peut donc pas être inférieur à $-1$.`], answer: { type: "qcm", correct: [2] }, difficulty: 3 },
    { title: r`Inéquation $\ln x<0$`, prompt: r`L'inéquation $\ln x<0$ a-t-elle pour ensemble de solutions $]0,1[$ ? Répondre par « oui » ou « non ».`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 3 },
    { title: r`Applications des équivalences de comparaison`, prompt: r`Parmi les propositions suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`L'inéquation $\ln x\le3$ a pour ensemble de solutions $]0,e^3]$.`, r`L'équation $\ln x=-2$ a pour solution $x=e^{-2}$.`, r`L'inéquation $\ln x<0$ a pour ensemble de solutions $]0,1[$.`, r`L'équation $\ln x=1$ a pour solution $x=1$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 3 },
    { title: r`Plus petit entier au-dessus d'une inégalité`, prompt: r`Quel est le plus petit entier strictement positif $x$ tel que $\ln x>\ln 9$ ?`, type: "numeric", answer: { type: "numeric", value: 10 }, difficulty: 3 },
    { title: r`Résolution de $\ln x\ge\ln 2$`, prompt: r`L'ensemble des solutions de l'inéquation $\ln x\ge\ln 2$ est :`, type: "qcm", options: [r`$]-\infty,2]$`, r`$[2,+\infty[$`, r`$]0,2]$`, r`On ne peut pas retirer les logarithmes, car la fonction $\ln$ n'est pas strictement monotone sur son domaine.`], answer: { type: "qcm", correct: [1] }, difficulty: 4 },
    { title: r`Résolution de $\ln x<3$`, prompt: r`Pour $x>0$, l'inéquation $\ln x<3$ équivaut à :`, type: "qcm", options: [r`$x<3$`, r`$x>e^3$`, r`On ne peut pas transformer cette inéquation, car le second membre $3$ n'est pas un logarithme.`, r`$0<x<e^3$`], answer: { type: "qcm", correct: [3] }, difficulty: 4 },
    { title: r`Signe d'une solution logarithmique`, prompt: r`L'équation $\ln x=-3$ admet-elle pour solution $x=-e^3$ ? Répondre par « oui » ou « non ».`, type: "short", answer: { type: "short", accepted: ["non"] }, difficulty: 4 },
    { title: r`Synthèse sur les équivalences de comparaison`, prompt: r`Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`Pour tout réel $c$, l'équation $\ln x=c$ a pour unique solution $x=e^c$.`, r`Pour tout réel $c$, l'inéquation $\ln x\le c$ a pour ensemble de solutions $]0,e^c]$.`, r`L'inéquation $\ln x\ge\ln 5$ a pour ensemble de solutions $[5,+\infty[$.`, r`L'équation $\ln x=\ln(-2)$ a pour solution $x=-2$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 4 },
    { title: r`Équation avec un carré et une condition de signe`, prompt: r`Quelle est la solution de l'équation $\ln(x^2)=\ln 25$ avec $x<0$ ?`, type: "numeric", answer: { type: "numeric", value: -5 }, difficulty: 4 },
  ],
  "tle-logarithme-p2-s0": [
    { title: r`Produit et somme de logarithmes`, prompt: r`Pour tous réels $a>0$ et $b>0$, que vaut $\ln(ab)$ ?`, type: "qcm", options: [r`$\ln a+\ln b$`, r`$\ln a\times\ln b$`, r`$\ln a-\ln b$`, r`$\ln(a+b)$`], answer: { type: "qcm", correct: [0] }, difficulty: 1 },
    { title: r`Somme de logarithmes d'exponentielles`, prompt: r`Calculer $\ln(e^3)+\ln(e^4)$.`, type: "numeric", answer: { type: "numeric", value: 7 }, difficulty: 1 },
    { title: r`Produit transformé en somme`, prompt: r`Pour tous réels $a>0$ et $b>0$, le logarithme népérien transforme le produit $ab$ en une ... de logarithmes. Compléter par un mot.`, type: "short", answer: { type: "short", accepted: ["somme"] }, difficulty: 1 },
    { title: r`Égalités vraies pour le logarithme`, prompt: r`Pour tous réels $a>0$ et $b>0$, quelles égalités sont vraies ?`, type: "multi", options: [r`$\ln(ab)=\ln a+\ln b$`, r`$\ln\frac{a}{b}=\ln a-\ln b$`, r`$\ln(a+b)=\ln a+\ln b$`, r`$\ln(a^2)=2\ln a$`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 1 },
    { title: r`Puissance entière d'un réel positif`, prompt: r`Pour tout réel $a>0$ et tout entier $n\in\mathbb{Z}$, que vaut $\ln(a^n)$ ?`, type: "qcm", options: [r`$(\ln a)^n$`, r`$\ln(na)$`, r`$n\ln a$`, r`$\frac{\ln a}{n}$`], answer: { type: "qcm", correct: [2] }, difficulty: 1 },
    { title: r`Logarithme d'une racine d'exponentielle`, prompt: r`Calculer $\ln\sqrt{e^{-6}}$.`, type: "numeric", answer: { type: "numeric", value: -3 }, difficulty: 2 },
    { title: r`Simplification d'une combinaison de logarithmes`, prompt: r`On pose $A=\ln 8+\ln 4-\ln 2$. À quelle expression $A$ est-il égal ?`, type: "qcm", options: [r`$5\ln 2$`, r`$4\ln 2$`, r`$3\ln 2$`, r`$6\ln 2$`], answer: { type: "qcm", correct: [1] }, difficulty: 2 },
    { title: r`Égalités avec racine carrée et exposant négatif`, prompt: r`Pour tout réel $a>0$, quelles égalités sont vraies ?`, type: "multi", options: [r`$\ln\sqrt a=\frac12\ln a$`, r`$\ln(a^{-2})=-2\ln a$`, r`$\ln\frac{1}{a}=-\ln a$`, r`$\ln(a^2)=(\ln a)^2$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 2 },
    { title: r`Logarithme de l'inverse d'une racine de e`, prompt: r`Calculer $\ln\frac{1}{\sqrt e}$.`, type: "numeric", answer: { type: "numeric", value: -0.5 }, difficulty: 2 },
    { title: r`Logarithme d'une racine carrée de e`, prompt: r`Calculer $\ln(e^{1/2})$.`, type: "short", answer: { type: "short", accepted: ["1/2"] }, difficulty: 2 },
    { title: r`Produit de racines d'exponentielles`, prompt: r`Calculer $\ln\left(\sqrt{e^3}\cdot\sqrt{e^5}\right)$.`, type: "numeric", answer: { type: "numeric", value: 4 }, difficulty: 3 },
    { title: r`Inverse d'un carré dans un logarithme`, prompt: r`On pose $B=\ln\frac{1}{4}-2\ln 2$. À quelle expression $B$ est-il égal ?`, type: "qcm", options: [r`$2\ln 2$`, r`$-2\ln 2$`, r`$0$`, r`$-4\ln 2$`], answer: { type: "qcm", correct: [3] }, difficulty: 3 },
    { title: r`Comprendre la démonstration de la règle du produit`, prompt: r`Dans la démonstration de $\ln(ab)=\ln a+\ln b$, on fixe $a>0$ et on pose $g(x)=\ln(ax)-\ln a$ pour $x>0$. Quelles affirmations sont vraies ?`, type: "multi", options: [r`$g'(x)=\frac1x$ pour tout $x>0$.`, r`$g-\ln$ est une fonction constante sur $]0\,;\,+\infty[$.`, r`$g(1)-\ln 1=0$, donc $g=\ln$ sur $]0\,;\,+\infty[$.`, r`La dérivée de $x\mapsto\ln(ax)$ vaut $\frac{a}{x}$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 3 },
    { title: r`Combinaison linéaire de logarithmes d'exponentielles`, prompt: r`Calculer $2\ln(e^3)-\frac12\ln(e^4)$.`, type: "numeric", answer: { type: "numeric", value: 4 }, difficulty: 3 },
    { title: r`Domaine de validité de la règle du produit`, prompt: r`Pour que l'égalité $\ln(ab)=\ln a+\ln b$ ait un sens, les réels $a$ et $b$ doivent être strictement ... Compléter par un mot.`, type: "short", answer: { type: "short", accepted: ["positifs"] }, difficulty: 3 },
    { title: r`Logarithme d'une racine carrée d'entier`, prompt: r`On pose $a=\ln 2$. Le réel $\ln\sqrt{64}$ s'écrit $ka$, où $k$ est un entier. Que vaut $k$ ?`, type: "numeric", answer: { type: "numeric", value: 3 }, difficulty: 4 },
    { title: r`Décomposition d'un logarithme de produit de puissances`, prompt: r`À quelle expression $\ln(2^3\times 3^2)$ est-il égal ?`, type: "qcm", options: [r`$6\ln 6$`, r`$3\ln 2+2\ln 3$`, r`$5\ln 6$`, r`$2\ln 2+3\ln 3$`], answer: { type: "qcm", correct: [1] }, difficulty: 4 },
    { title: r`Expressions égales au logarithme de douze`, prompt: r`Lesquelles de ces expressions sont égales à $\ln 12$ ?`, type: "multi", options: [r`$\ln 3+\ln 4$`, r`$2\ln 2+\ln 3$`, r`$\ln 24-\ln 2$`, r`$2\ln 6$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 4 },
    { title: r`Quotient d'exponentielles avec racine`, prompt: r`Calculer $\ln\frac{e^5\sqrt e}{e^2}$.`, type: "numeric", answer: { type: "numeric", value: 3.5 }, difficulty: 4 },
    { title: r`Valeur de la constante de la démonstration`, prompt: r`Dans la démonstration de $\ln(ab)=\ln a+\ln b$, la fonction $x\mapsto g(x)-\ln x$ est constante sur $]0\,;\,+\infty[$ et vaut $0$ en $x=1$. Quelle est la valeur de cette constante ?`, type: "short", answer: { type: "short", accepted: ["0"] }, difficulty: 4 },
  ],
  "tle-logarithme-p2-s1": [
    { title: r`Logarithme du carré d'un réel non nul`, prompt: r`Pour tout réel $x\ne0$, que vaut $\ln(x^2)$ ?`, type: "qcm", options: [r`$2\ln x$`, r`$2\ln\lvert x\rvert$`, r`$\ln 2+\ln x$`, r`$2\ln(-x)$`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Logarithme de l'inverse d'une puissance de e`, prompt: r`Calculer $\ln\frac{1}{e^5}$.`, type: "numeric", answer: { type: "numeric", value: -5 }, difficulty: 1 },
    { title: r`Coefficient du logarithme de l'inverse`, prompt: r`Pour $a>0$, le réel $\ln\frac{1}{a}$ s'écrit $k\ln a$ pour un certain réel $k$. Que vaut $k$ ?`, type: "short", answer: { type: "short", accepted: ["-1"] }, difficulty: 1 },
    { title: r`Quotient et son opposé`, prompt: r`Pour tous réels $a>0$ et $b>0$, quelles égalités sont vraies ?`, type: "multi", options: [r`$\ln\frac{a}{b}=\ln a-\ln b$`, r`$\ln\frac{a}{b}=-\ln\frac{b}{a}$`, r`$\ln(a^2)=2\ln a$`, r`$\ln\frac{a}{b}=\ln\frac{b}{a}$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 1 },
    { title: r`Produit de logarithme nul`, prompt: r`Pour $a>0$ et $b>0$, l'égalité $\ln(ab)=0$ équivaut à :`, type: "qcm", options: [r`$a=b$`, r`$a=0$ ou $b=0$`, r`$b=\frac{1}{a}$`, r`$b=-a$`], answer: { type: "qcm", correct: [2] }, difficulty: 1 },
    { title: r`Équation avec un logarithme de deux`, prompt: r`Quel réel $x>0$ vérifie $\ln x+\ln 2=0$ ?`, type: "numeric", answer: { type: "numeric", value: 0.5 }, difficulty: 2 },
    { title: r`Logarithme de l'opposé d'un réel négatif`, prompt: r`Soit $x<0$ tel que $\ln(x^2)=6$. Que vaut $\ln(-x)$ ?`, type: "numeric", answer: { type: "numeric", value: 3 }, difficulty: 2 },
    { title: r`Définition de deux fois le logarithme d'un négatif`, prompt: r`Pour $x<0$, l'expression $2\ln x$ est-elle définie ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["non"] }, difficulty: 2 },
    { title: r`Vrai ou faux sur le logarithme d'un carré`, prompt: r`Pour tout réel $x\ne0$, quelles affirmations sont vraies ?`, type: "multi", options: [r`$\ln(x^2)=2\ln\lvert x\rvert$`, r`Si $x<0$, alors $\ln(x^2)=2\ln(-x)$.`, r`$\ln(x^2)=(\ln\lvert x\rvert)^2$ pour tout $x\ne0$.`, r`Si $x>0$, alors $\ln(x^2)=2\ln x$.`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 2 },
    { title: r`Différence d'un logarithme et de son opposé`, prompt: r`Simplifier $A=\ln\frac{2}{3}-\ln\frac{3}{2}$.`, type: "qcm", options: [r`$0$`, r`$\ln\frac{2}{3}$`, r`$2\ln\frac{3}{2}$`, r`$2\ln\frac{2}{3}$`], answer: { type: "qcm", correct: [3] }, difficulty: 2 },
    { title: r`Équation somme de logarithmes égale à logarithme de neuf`, prompt: r`Résoudre dans $]0\,;\,+\infty[$ l'équation $\ln x+\ln 4=\ln 9$.`, type: "numeric", answer: { type: "numeric", value: 2.25 }, difficulty: 3 },
    { title: r`Simplification de logarithme de trois moins logarithme de un tiers`, prompt: r`Simplifier $C=\ln 3-\ln\frac{1}{3}$.`, type: "qcm", options: [r`$0$`, r`$\ln 9$`, r`$-\ln 9$`, r`$-\ln\sqrt3$`], answer: { type: "qcm", correct: [1] }, difficulty: 3 },
    { title: r`Équivalences avec un produit ou un carré`, prompt: r`Pour tous réels $a>0$ et $b>0$, quelles équivalences sont vraies ?`, type: "multi", options: [r`$\ln(ab)=0\iff ab=1$`, r`$ab=1\iff b=\frac{1}{a}$`, r`$\ln(a^2)=0\iff a=1$`, r`$\ln\frac{a}{b}=0\iff a=-b$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 3 },
    { title: r`Annulation d'une différence de logarithmes pour un négatif`, prompt: r`Pour $x<0$, calculer $\ln(x^2)-2\ln(-x)$.`, type: "numeric", answer: { type: "numeric", value: 0 }, difficulty: 3 },
    { title: r`Vrai ou faux sur deux fois le logarithme d'un négatif`, prompt: r`Soit $x<0$. L'égalité $\ln(x^2)=2\ln x$ est-elle vraie ? Répondre par vrai ou faux.`, type: "short", answer: { type: "short", accepted: ["faux"] }, difficulty: 3 },
    { title: r`Solution négative d'une équation avec un carré`, prompt: r`Résoudre dans $]-\infty\,;\,0[$ l'équation $\ln(x^2)=2\ln 5$.`, type: "numeric", answer: { type: "numeric", value: -5 }, difficulty: 4 },
    { title: r`Parité de la fonction logarithme du carré`, prompt: r`La fonction $f$ définie sur $\mathbb{R}^*$ par $f(x)=\ln(x^2)$ est :`, type: "qcm", options: [r`paire.`, r`impaire.`, r`ni paire ni impaire.`, r`définie seulement sur $]0\,;\,+\infty[$.`], answer: { type: "qcm", correct: [0] }, difficulty: 4 },
    { title: r`Solutions d'une équation logarithme du carré nul`, prompt: r`Quels réels sont solutions de l'équation $\ln(x^2)=0$ ?`, type: "multi", options: [r`$1$`, r`$-1$`, r`$0$`, r`$e$`], answer: { type: "multi", correct: [0, 1] }, difficulty: 4 },
    { title: r`Équation deux fois logarithme de x égale logarithme de neuf`, prompt: r`Résoudre dans $]0\,;\,+\infty[$ l'équation $2\ln x-\ln 9=0$.`, type: "numeric", answer: { type: "numeric", value: 3 }, difficulty: 4 },
    { title: r`Coefficient du logarithme d'une racine inverse`, prompt: r`Pour $a>0$, le réel $\ln\sqrt{\frac{1}{a}}$ s'écrit $k\ln a$ pour un certain réel $k$. Que vaut $k$ ?`, type: "short", answer: { type: "short", accepted: ["-1/2"] }, difficulty: 4 },
  ],
  "tle-logarithme-p2-s2": [
    { title: r`Formule correcte pour un produit de réels positifs`, prompt: r`Pour tous réels $a>0$ et $b>0$, quelle égalité est correcte ?`, type: "qcm", options: [r`$\ln(ab)=\ln a+\ln b$`, r`$\ln(a+b)=\ln a+\ln b$`, r`$\ln(a+b)=\ln a\times\ln b$`, r`$\ln(a+b)=\frac{\ln a}{\ln b}$`], answer: { type: "qcm", correct: [0] }, difficulty: 1 },
    { title: r`Somme de logarithmes de e et de e au carré`, prompt: r`Calculer $\ln e+\ln(e^2)$.`, type: "numeric", answer: { type: "numeric", value: 3 }, difficulty: 1 },
    { title: r`Vrai ou faux sur le logarithme d'une somme`, prompt: r`Pour tous réels $a>0$ et $b>0$, l'égalité $\ln(a+b)=\ln a+\ln b$ est-elle vraie ? Répondre par vrai ou faux.`, type: "short", answer: { type: "short", accepted: ["faux"] }, difficulty: 1 },
    { title: r`Réduction de ln de 4x plus deux ln de x`, prompt: r`Pour $x>0$, on pose $A=\ln(4x)+2\ln x$. Quelles écritures de $A$ sous la forme d'un seul logarithme sont correctes ?`, type: "multi", options: [r`$\ln(4x^3)$`, r`$\ln(4)\times\ln(x^3)$`, r`$\ln(4x\cdot x^2)$`, r`$\ln(4x+x^2)$`], answer: { type: "multi", correct: [0, 2] }, difficulty: 1 },
    { title: r`Coefficient de ln de deux dans une différence`, prompt: r`On pose $B=\ln\frac{1}{4}-2\ln 2$. Le réel $B$ s'écrit $k\ln 2$ pour un certain réel $k$. Que vaut $k$ ?`, type: "numeric", answer: { type: "numeric", value: -4 }, difficulty: 1 },
    { title: r`Somme de logarithmes avec racines de trois`, prompt: r`Simplifier $D=\ln(\sqrt3+1)+\ln(\sqrt3-1)$.`, type: "qcm", options: [r`$0$`, r`$\ln 2$`, r`$\ln 4$`, r`$2\ln 3$`], answer: { type: "qcm", correct: [1] }, difficulty: 2 },
    { title: r`Logarithme d'un produit d'exponentielles`, prompt: r`Calculer $\ln(e^2\cdot e^{-5})$.`, type: "numeric", answer: { type: "numeric", value: -3 }, difficulty: 2 },
    { title: r`Baisse du logarithme d'une concentration diluée`, prompt: r`Une concentration $C_0>0$ est divisée par $2$ à chaque étape : après $n$ étapes, elle vaut $\frac{C_0}{2^n}$. On écrit $\ln\frac{C_0}{2^n}=\ln C_0-kn$. Que vaut le réel $k$ ?`, type: "short", answer: { type: "short", accepted: ["ln 2", "ln2"] }, difficulty: 2 },
    { title: r`Vrai ou faux sur le logarithme d'une somme et d'une différence`, prompt: r`Pour $a>0$ et $b>0$, quelles affirmations sont vraies ?`, type: "multi", options: [r`$\ln(a+b)=\ln a+\ln b$ pour tous $a,b>0$.`, r`Il n'existe aucune formule générale pour $\ln(a+b)$.`, r`$\ln(1+1)=\ln 1+\ln 1$.`, r`$\ln(a-b)$ n'a pas de formule simple.`], answer: { type: "multi", correct: [1, 3] }, difficulty: 2 },
    { title: r`Différence de logarithmes et quotient`, prompt: r`Pour $x>0$, l'expression $\ln(x+1)-\ln x$ est égale à :`, type: "qcm", options: [r`$\ln 1=0$`, r`$1$`, r`$\ln x$`, r`$\ln\frac{x+1}{x}$`], answer: { type: "qcm", correct: [3] }, difficulty: 2 },
    { title: r`Équation avec somme de deux logarithmes`, prompt: r`Résoudre dans $]0\,;\,+\infty[$ l'équation $\ln x+\ln(x+1)=\ln 2$.`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 3 },
    { title: r`Écriture correcte avec un carré de produit`, prompt: r`Pour tous réels $a>0$ et $b>0$, quelle égalité est correcte ?`, type: "qcm", options: [r`$\ln(a^2+b^2)=2\ln a+2\ln b$`, r`$\ln(a^2b^2)=2\ln a\times2\ln b$`, r`$\ln(a^2b^2)=2\ln a+2\ln b$`, r`$\ln(a^2+b^2)=2\ln(a+b)$`], answer: { type: "qcm", correct: [2] }, difficulty: 3 },
    { title: r`Simplifications correctes pour x strictement positif`, prompt: r`Pour tout réel $x>0$, quelles simplifications sont correctes ?`, type: "multi", options: [r`$\ln(x^2)+\ln(x)=\ln(x^3)$`, r`$\ln(x^2+x)=\ln(x^2)+\ln x$`, r`$\ln\frac{x^2}{x}=\ln x$`, r`$\ln(x+1)=\ln x$`], answer: { type: "multi", correct: [0, 2] }, difficulty: 3 },
    { title: r`Identification des exposants dans un logarithme réduit`, prompt: r`Pour $x>0$, on a $\ln(4x)+2\ln x=\ln(kx^p)$ avec $k>0$ et $p$ entier. Que vaut la somme $k+p$ ?`, type: "numeric", answer: { type: "numeric", value: 7 }, difficulty: 3 },
    { title: r`Simplification de logarithme de x carré plus x moins logarithme de x`, prompt: r`Pour $x>0$, on a $\ln(x^2+x)-\ln x=\ln(x+k)$ pour un certain réel $k$. Que vaut $k$ ?`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 3 },
    { title: r`Équation avec logarithme de x et de x moins deux`, prompt: r`Résoudre dans $]2\,;\,+\infty[$ l'équation $\ln x+\ln(x-2)=\ln 3$.`, type: "numeric", answer: { type: "numeric", value: 3 }, difficulty: 4 },
    { title: r`Repérer l'erreur dans ln de x plus un`, prompt: r`Un élève écrit, pour $x>0$ : $\ln(x+1)=\ln x+\ln 1=\ln x$. Quelle est l'erreur commise ?`, type: "qcm", options: [r`Il applique la règle du produit à une somme.`, r`Il oublie la valeur de $\ln 1$, qui vaut $1$ et non $0$.`, r`Il confond la règle du quotient avec celle du produit, pour $x>0$.`, r`Aucune : l'égalité est vraie pour tout $x>0$.`], answer: { type: "qcm", correct: [0] }, difficulty: 4 },
    { title: r`Égalités vraies pour tout x strictement positif`, prompt: r`Pour tout réel $x>0$, quelles égalités sont vraies ?`, type: "multi", options: [r`$\ln(2x)=\ln 2+\ln x$`, r`$\ln(x+2)=\ln x+\ln 2$`, r`$\ln(x^2+2x)=\ln x+\ln(x+2)$`, r`$\ln(2x)=\ln 2\times\ln x$`], answer: { type: "multi", correct: [0, 2] }, difficulty: 4 },
    { title: r`Nombre d'étapes de dilution pour une baisse de dix unités`, prompt: r`Une concentration $C_0>0$ est divisée par $2$ à chaque étape, donc $\ln C_n=\ln C_0-n\ln 2$. Quel est le plus petit entier $n$ tel que $\ln C_n<\ln C_0-10$ ?`, type: "numeric", answer: { type: "numeric", value: 15 }, difficulty: 4 },
    { title: r`Simplification fausse du logarithme d'une somme de carrés`, prompt: r`Peut-on simplifier $\ln(a^2+b^2)$ en $2\ln a+2\ln b$ pour tous réels $a>0$ et $b>0$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["non"] }, difficulty: 4 },
  ],
  "tle-logarithme-p3-s0": [
    { title: r`Dérivée de la fonction logarithme népérien`, prompt: r`Pour tout réel $x>0$, la dérivée de $\ln x$ est :`, type: "qcm", options: [r`$\frac{1}{x}$`, r`$x$`, r`$e^x$`, r`$-\frac{1}{x^2}$`], answer: { type: "qcm", correct: [0] }, difficulty: 1 },
    { title: r`Nombre dérivé de ln en quatre`, prompt: r`Quelle est la valeur de la dérivée de $\ln$ en $x=4$ ?`, type: "numeric", answer: { type: "numeric", value: 0.25 }, difficulty: 1 },
    { title: r`Expression de la dérivée du logarithme`, prompt: r`La fonction $\ln$ est dérivable sur $]0\,;\,+\infty[$ et sa dérivée est la fonction $x\mapsto$ ... Donner l'expression.`, type: "short", answer: { type: "short", accepted: ["1/x"] }, difficulty: 1 },
    { title: r`Dérivées de logarithmes de multiples et de carrés`, prompt: r`Pour tout réel $x>0$, quelles égalités sont vraies ?`, type: "multi", options: [r`$(\ln x)'=\frac{1}{x}$`, r`$(\ln(2x))'=\frac{1}{x}$`, r`$(\ln(x^2))'=\frac{2}{x}$`, r`$(\ln x)'=e^x$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 1 },
    { title: r`Nombre dérivé de ln en un`, prompt: r`Quel est le nombre dérivé de la fonction $\ln$ en $x=1$ ?`, type: "qcm", options: [r`$0$`, r`$e$`, r`$1$`, r`$\frac{1}{e}$`], answer: { type: "qcm", correct: [2] }, difficulty: 1 },
    { title: r`Nombre dérivé de ln en un demi`, prompt: r`Quelle est la valeur de la dérivée de $\ln$ en $x=\frac12$ ?`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 2 },
    { title: r`Dérivée du logarithme d'un carré`, prompt: r`Pour $x>0$, la dérivée de $f(x)=\ln(x^2)$ est :`, type: "qcm", options: [r`$2\ln x$`, r`$\frac{2}{x}$`, r`$\frac{1}{x^2}$`, r`$\frac{2}{x^2}$`], answer: { type: "qcm", correct: [1] }, difficulty: 2 },
    { title: r`Calculs de dérivées avec un logarithme`, prompt: r`Pour tout réel $x>0$, quelles dérivées sont correctes ?`, type: "multi", options: [r`$(x\ln x)'=\ln x+1$`, r`$\left(\frac{\ln x}{x}\right)'=\frac{1+\ln x}{x^2}$`, r`$(e^x\ln x)'=e^x\left(\ln x+\frac1x\right)$`, r`$(\ln x+x)'=\frac1x+1$`], answer: { type: "multi", correct: [0, 2, 3] }, difficulty: 2 },
    { title: r`Nombre dérivé de racine de x plus ln de x en un`, prompt: r`Soit $f(x)=\sqrt{x}+\ln x$ pour $x>0$. On a $f'(x)=\frac{1}{2\sqrt x}+\frac1x$. Que vaut $f'(1)$ ?`, type: "numeric", answer: { type: "numeric", value: 1.5 }, difficulty: 2 },
    { title: r`Dérivabilité du logarithme sur les réels négatifs`, prompt: r`La fonction $\ln$ est-elle dérivable sur $]-\infty\,;\,0[$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["non"] }, difficulty: 2 },
    { title: r`Nombre dérivé de ln de trois x plus un en zéro`, prompt: r`Soit $f(x)=\ln(3x+1)$ définie sur $]-\frac13\,;\,+\infty[$. Que vaut $f'(0)$ ?`, type: "numeric", answer: { type: "numeric", value: 3 }, difficulty: 3 },
    { title: r`Dérivée du logarithme de cinq x`, prompt: r`Pour $x>0$, la dérivée de $f(x)=\ln(5x)$ est :`, type: "qcm", options: [r`$\frac{5}{x}$`, r`$\frac{1}{5x}$`, r`$5\ln x$`, r`$\frac{1}{x}$`], answer: { type: "qcm", correct: [3] }, difficulty: 3 },
    { title: r`Étapes de la démonstration par composition`, prompt: r`Pour démontrer que $(\ln x)'=\frac1x$, on part de l'identité $e^{\ln x}=x$ valable pour $x>0$. Quelles affirmations sont vraies ?`, type: "multi", options: [r`La dérivation comme fonction composée donne $e^{\ln x}(\ln x)'=1$.`, r`Comme $e^{\ln x}=x$, on obtient $x(\ln x)'=1$.`, r`On en déduit $(\ln x)'=\frac1x$.`, r`La formule de la dérivée d'une réciproque donne $(\ln x)'=e^{\ln x}$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 3 },
    { title: r`Nombre dérivé de x ln de x moins x en e`, prompt: r`Soit $f(x)=x\ln x-x$ pour $x>0$. Que vaut $f'(e)$ ?`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 3 },
    { title: r`Dérivée du logarithme d'un cube`, prompt: r`Pour $x>0$, on pose $f(x)=\ln(x^3)=3\ln x$. Quelle est l'expression réduite de $f'(x)$ ?`, type: "short", answer: { type: "short", accepted: ["3/x"] }, difficulty: 3 },
    { title: r`Limite d'un taux d'accroissement avec ln de un plus h`, prompt: r`Calculer $\lim_{h\to0}\frac{\ln(1+h)}{h}$.`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 4 },
    { title: r`Point où la dérivée du quotient ln de x sur x s'annule`, prompt: r`Soit $f(x)=\frac{\ln x}{x}$ pour $x>0$. Pour quel réel $x>0$ a-t-on $f'(x)=0$ ?`, type: "qcm", options: [r`$1$`, r`$\frac{1}{e}$`, r`$e$`, r`$e^2$`], answer: { type: "qcm", correct: [2] }, difficulty: 4 },
    { title: r`Dérivée et valeurs de x ln de x`, prompt: r`Soit $f(x)=x\ln x$ définie sur $]0\,;\,+\infty[$. Quelles affirmations sont vraies ?`, type: "multi", options: [r`$f'(x)=\ln x+1$`, r`$f'(1)=0$`, r`$f$ est dérivable sur $]0\,;\,+\infty[$.`, r`$f'(e)=2$`], answer: { type: "multi", correct: [0, 2, 3] }, difficulty: 4 },
    { title: r`Nombre dérivé du logarithme de racine de x en quatre`, prompt: r`Soit $f(x)=\ln(\sqrt{x})$ pour $x>0$. Que vaut $f'(4)$ ?`, type: "numeric", answer: { type: "numeric", value: 0.125 }, difficulty: 4 },
    { title: r`Influence du coefficient dans la dérivée de ln de a x`, prompt: r`Soit $a>0$ et $f(x)=\ln(ax)$ pour $x>0$. La dérivée $f'(x)$ dépend-elle du choix de $a$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["non"] }, difficulty: 4 },
  ],
  "tle-logarithme-p3-s1": [
    { title: r`Variations de la fonction logarithme népérien`, prompt: r`La fonction $\ln$ est :`, type: "qcm", options: [r`strictement croissante sur $]0\,;\,+\infty[$`, r`strictement croissante sur $\mathbb{R}$`, r`strictement décroissante sur $]0\,;\,+\infty[$`, r`décroissante puis croissante sur $]0\,;\,+\infty[$`], answer: { type: "qcm", correct: [0] }, difficulty: 1 },
    { title: r`Équation logarithme de x égale zéro`, prompt: r`Résoudre dans $]0\,;\,+\infty[$ l'équation $\ln x=0$.`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 1 },
    { title: r`Signe du nombre dérivé du logarithme`, prompt: r`Pour tout réel $x>0$, la dérivée de $\ln$ en $x$ est $\frac1x$. Ce nombre est strictement ... . Compléter par positif ou négatif.`, type: "short", answer: { type: "short", accepted: ["positif"] }, difficulty: 1 },
    { title: r`Équivalences sur le signe de ln de x`, prompt: r`Pour tout réel $x>0$, quelles affirmations sont vraies ?`, type: "multi", options: [r`$\ln$ est strictement croissante sur $]0\,;\,+\infty[$.`, r`$\ln x<0$ équivaut à $0<x<1$.`, r`$\ln x>0$ équivaut à $x>1$.`, r`$\ln x<0$ équivaut à $x<0$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 1 },
    { title: r`Plus petit entier dont le logarithme est strictement positif`, prompt: r`Quel est le plus petit entier $n$ tel que $\ln n>0$ ?`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 1 },
    { title: r`Plus petit entier dont le logarithme dépasse un`, prompt: r`Quel est le plus petit entier $n$ tel que $\ln n>1$ ?`, type: "numeric", answer: { type: "numeric", value: 3 }, difficulty: 2 },
    { title: r`Signe du logarithme sur l'intervalle zéro un`, prompt: r`Pour $x\in]0\,;\,1[$, le réel $\ln x$ est :`, type: "qcm", options: [r`strictement positif.`, r`strictement négatif.`, r`nul.`, r`non défini.`], answer: { type: "qcm", correct: [1] }, difficulty: 2 },
    { title: r`Positivité du logarithme de deux`, prompt: r`Le réel $\ln 2$ est-il strictement positif ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 2 },
    { title: r`Comparaisons sans calculatrice`, prompt: r`Sans calculatrice, quelles inégalités sont vraies ?`, type: "multi", options: [r`$\ln 2<\ln 3$`, r`$\ln\frac12<0$`, r`$\ln 4>1$`, r`$(\ln 2)^2>\ln 3$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 2 },
    { title: r`Équation logarithme de x égale logarithme de sept`, prompt: r`Résoudre dans $]0\,;\,+\infty[$ l'équation $\ln x=\ln 7$.`, type: "numeric", answer: { type: "numeric", value: 7 }, difficulty: 2 },
    { title: r`Inéquation logarithme de x strictement inférieur à un`, prompt: r`Résoudre dans $]0\,;\,+\infty[$ l'inéquation $\ln x<1$.`, type: "qcm", options: [r`$0<x\le e$`, r`$x<e$`, r`$x>e$`, r`$0<x<e$`], answer: { type: "qcm", correct: [3] }, difficulty: 3 },
    { title: r`Plus grand entier dont le logarithme est inférieur ou égal à deux`, prompt: r`Quel est le plus grand entier $n$ tel que $\ln n\le2$ ?`, type: "numeric", answer: { type: "numeric", value: 7 }, difficulty: 3 },
    { title: r`Équivalences avec le signe du logarithme`, prompt: r`Soit $x>0$. Quelles équivalences sont vraies ?`, type: "multi", options: [r`$\ln x=0\iff x=1$`, r`$\ln x>0\iff x>1$`, r`$\ln x<0\iff x<0$`, r`$\ln x\le0\iff 0<x\le1$`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 3 },
    { title: r`Monotonie du logarithme du carré sur les positifs`, prompt: r`La fonction $f$ définie sur $]0\,;\,+\infty[$ par $f(x)=\ln(x^2)$ est-elle strictement croissante sur $]0\,;\,+\infty[$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 3 },
    { title: r`Plus petite solution de logarithme de x carré supérieur ou égal à logarithme de neuf`, prompt: r`Résoudre dans $]0\,;\,+\infty[$ l'inéquation $\ln(x^2)\ge\ln 9$. Quel est le plus petit réel solution ?`, type: "numeric", answer: { type: "numeric", value: 3 }, difficulty: 3 },
    { title: r`Comparaison de logarithme de x plus un et de logarithme de x`, prompt: r`Pour tout réel $x>0$, on a :`, type: "qcm", options: [r`$\ln(x+1)<\ln x$`, r`$\ln(x+1)=\ln x$`, r`$\ln(x+1)>\ln x$`, r`on ne peut pas comparer $\ln(x+1)$ et $\ln x$.`], answer: { type: "qcm", correct: [2] }, difficulty: 4 },
    { title: r`Nombre d'entiers dont le logarithme appartient à zéro un`, prompt: r`Combien d'entiers naturels non nuls $n$ vérifient $0<\ln n\le1$ ?`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 4 },
    { title: r`Étude d'un logarithme de x carré moins un`, prompt: r`Soit $f$ la fonction définie sur $I=]1\,;\,+\infty[$ par $f(x)=\ln(x^2-1)$. Quelles affirmations sont vraies ?`, type: "multi", options: [r`$f'(x)=\frac{2x}{x^2-1}$ pour tout $x\in I$.`, r`$f$ est strictement croissante sur $I$.`, r`$f(2)=0$.`, r`$f(2)>0$.`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 4 },
    { title: r`Borne supérieure des solutions de logarithme de x moins trois négatif`, prompt: r`L'ensemble des solutions de l'inéquation $\ln(x-3)\le0$ est un intervalle de la forme $]3\,;\,a]$. Que vaut le réel $a$ ?`, type: "short", answer: { type: "short", accepted: ["4"] }, difficulty: 4 },
    { title: r`Minimum de logarithme de x plus un sur x`, prompt: r`Soit $f$ la fonction définie sur $]0\,;\,+\infty[$ par $f(x)=\ln x+\frac1x$. On admet que $f'(x)=\frac{x-1}{x^2}$. Le minimum de $f$ sur $]0\,;\,+\infty[$ est :`, type: "qcm", options: [r`$0$`, r`$1$`, r`$e$`, r`$\frac1e$`], answer: { type: "qcm", correct: [1] }, difficulty: 4 },
  ],
  "tle-logarithme-p3-s2": [
    { title: r`Limite du logarithme en plus l'infini`, prompt: r`Que vaut $\lim_{x\to+\infty}\ln x$ ?`, type: "qcm", options: [r`$0$`, r`$1$`, r`$+\infty$`, r`$-\infty$`], answer: { type: "qcm", correct: [2] }, difficulty: 1 },
    { title: r`Quotient du logarithme de deux puissance dix par logarithme de deux`, prompt: r`Pour tout $n\in\mathbb{N}$, on a $\ln(2^n)=n\ln2$. Que vaut $\frac{\ln(2^{10})}{\ln2}$ ?`, type: "numeric", answer: { type: "numeric", value: 10 }, difficulty: 1 },
    { title: r`Asymptote verticale de la courbe du logarithme`, prompt: r`La droite d'équation $x=0$ est-elle une asymptote verticale à la courbe de $\ln$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 1 },
    { title: r`Limites du logarithme aux bornes du domaine`, prompt: r`Quelles limites sont vraies ?`, type: "multi", options: [r`$\lim_{x\to0^+}\ln x=-\infty$`, r`$\lim_{x\to+\infty}\ln x=+\infty$`, r`$\lim_{x\to+\infty}\ln x=0$`, r`$\lim_{x\to0^+}\ln x=+\infty$`], answer: { type: "multi", correct: [0, 1] }, difficulty: 1 },
    { title: r`Coefficient dans le logarithme de deux puissance vingt`, prompt: r`Pour $x=2^{20}$, le nombre $\ln x$ s'écrit $n\ln2$ avec $n$ entier. Que vaut $n$ ?`, type: "numeric", answer: { type: "numeric", value: 20 }, difficulty: 1 },
    { title: r`Plus petit entier tel que n fois logarithme de deux dépasse cinq`, prompt: r`Quel est le plus petit entier $n$ tel que $n\ln 2>5$ ?`, type: "numeric", answer: { type: "numeric", value: 8 }, difficulty: 2 },
    { title: r`Limite du logarithme en zéro par valeurs supérieures`, prompt: r`Que vaut $\lim_{x\to0^+}\ln x$ ?`, type: "qcm", options: [r`$-\infty$`, r`$0$`, r`$+\infty$`, r`elle n'existe pas.`], answer: { type: "qcm", correct: [0] }, difficulty: 2 },
    { title: r`Asymptote horizontale de la courbe du logarithme`, prompt: r`La courbe de la fonction $\ln$ admet-elle une asymptote horizontale ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["non"] }, difficulty: 2 },
    { title: r`Limites de logarithmes composés en plus l'infini`, prompt: r`Quelles limites sont vraies ?`, type: "multi", options: [r`$\lim_{x\to+\infty}\ln(x+1)=+\infty$`, r`$\lim_{x\to+\infty}\ln\frac1x=-\infty$`, r`$\lim_{x\to+\infty}\ln\sqrt x=+\infty$`, r`$\lim_{x\to+\infty}\ln(x^2-x)=0$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 2 },
    { title: r`Limite d'une différence de logarithmes en plus l'infini`, prompt: r`Calculer $\lim_{x\to+\infty}\left(\ln(x+1)-\ln x\right)$.`, type: "numeric", answer: { type: "numeric", value: 0 }, difficulty: 2 },
    { title: r`Limite du logarithme de trois x en zéro`, prompt: r`Soit $f(x)=\ln(3x)$ définie sur $]0\,;\,+\infty[$. Que vaut $\lim_{x\to0^+}f(x)$ ?`, type: "qcm", options: [r`$0$`, r`$-\infty$`, r`$+\infty$`, r`$3$`], answer: { type: "qcm", correct: [1] }, difficulty: 3 },
    { title: r`Plus petit entier tel que deux puissance n dépasse mille`, prompt: r`En utilisant $\ln(2^n)=n\ln2$, quel est le plus petit entier $n$ tel que $\ln(2^n)>\ln 1\,000$ ?`, type: "numeric", answer: { type: "numeric", value: 10 }, difficulty: 3 },
    { title: r`Limites et monotonie du logarithme de l'inverse`, prompt: r`Soit $f(x)=\ln\frac1x$ pour $x>0$. Quelles affirmations sont vraies ?`, type: "multi", options: [r`$f(x)=-\ln x$ pour tout $x>0$.`, r`$\lim_{x\to+\infty}f(x)=-\infty$.`, r`$\lim_{x\to0^+}f(x)=+\infty$.`, r`$f$ est strictement croissante sur $]0\,;\,+\infty[$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 3 },
    { title: r`Limite du logarithme du carré en zéro`, prompt: r`La limite $\lim_{x\to0^+}\ln(x^2)$ est-elle égale à $-\infty$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 3 },
    { title: r`Quotient des logarithmes de x carré et de x`, prompt: r`Calculer $\lim_{x\to+\infty}\frac{\ln(x^2)}{\ln x}$.`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 3 },
    { title: r`Limite du logarithme de un plus un sur x en plus l'infini`, prompt: r`Soit $f(x)=\ln\left(1+\frac1x\right)$ pour $x>0$. Que vaut $\lim_{x\to+\infty}f(x)$ ?`, type: "qcm", options: [r`$1$`, r`$+\infty$`, r`$-\infty$`, r`$0$`], answer: { type: "qcm", correct: [3] }, difficulty: 4 },
    { title: r`Quotient des logarithmes de x et de x au cube`, prompt: r`Calculer $\lim_{x\to+\infty}\frac{\ln x}{\ln(x^3)}$.`, type: "numeric", answer: { type: "numeric", value: 0.3333333333333333 }, difficulty: 4 },
    { title: r`Étapes de la démonstration de la limite en plus l'infini`, prompt: r`Soit $M>0$ un réel quelconque. Quelles affirmations sont vraies ?`, type: "multi", options: [r`Pour tout réel $M$, il existe un entier $n$ tel que $n\ln2>M$.`, r`$\ln(2^n)\to+\infty$ quand $n\to+\infty$.`, r`Pour tout $x\ge2^n$, on a $\ln x\ge n\ln2$.`, r`La fonction $\ln$ est majorée sur $]0\,;\,+\infty[$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 4 },
    { title: r`Limite en zéro du logarithme de un plus un sur x`, prompt: r`Soit $f(x)=\ln\left(1+\frac1x\right)$ définie sur $]0\,;\,+\infty[$. La limite de $f$ en $0^+$ est-elle égale à $0$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["non"] }, difficulty: 4 },
    { title: r`Surjectivité du logarithme sur les réels`, prompt: r`Soit $M$ un réel quelconque. Que peut-on dire de l'inéquation $\ln x>M$ ?`, type: "qcm", options: [r`Elle admet des solutions pour tout réel $M$.`, r`Elle n'admet de solution que si $M<0$.`, r`Elle n'admet jamais de solution.`, r`Elle admet exactement une solution.`], answer: { type: "qcm", correct: [0] }, difficulty: 4 },
  ],
  "tle-logarithme-p3-s3": [
    { title: r`Axe de symétrie entre les courbes du logarithme et de l'exponentielle`, prompt: r`Dans un repère orthonormé, la courbe de $\ln$ est la symétrique de la courbe de $\exp$ par rapport à :`, type: "qcm", options: [r`la droite $y=x$`, r`l'axe des abscisses`, r`l'axe des ordonnées`, r`l'origine du repère`], answer: { type: "qcm", correct: [0] }, difficulty: 1 },
    { title: r`Ordonnée du point de la courbe d'abscisse un`, prompt: r`Quelle est l'ordonnée du point de la courbe de $\ln$ d'abscisse $1$ ?`, type: "numeric", answer: { type: "numeric", value: 0 }, difficulty: 1 },
    { title: r`Appartenance du point e un à la courbe du logarithme`, prompt: r`La courbe de $\ln$ passe-t-elle par le point de coordonnées $(e\,;\,1)$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 1 },
    { title: r`Points appartenant à la courbe du logarithme`, prompt: r`Quels points appartiennent à la courbe de la fonction $\ln$ ?`, type: "multi", options: [r`$(1\,;\,0)$`, r`$(e\,;\,1)$`, r`$(0\,;\,1)$`, r`$(e\,;\,0)$`], answer: { type: "multi", correct: [0, 1] }, difficulty: 1 },
    { title: r`Image de e au carré par le logarithme`, prompt: r`Quelle est l'image de $e^2$ par la fonction $\ln$ ?`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 1 },
    { title: r`Abscisse du symétrique d'un point de la courbe de l'exponentielle`, prompt: r`Le point de coordonnées $(0\,;\,1)$ appartient à la courbe de $\exp$. Quelle est l'abscisse de son symétrique par rapport à la droite $y=x$ ?`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 2 },
    { title: r`Nature de l'asymptote d'équation x égale zéro`, prompt: r`L'axe des ordonnées, d'équation $x=0$, est pour la courbe de $\ln$ :`, type: "qcm", options: [r`une asymptote horizontale.`, r`une asymptote verticale.`, r`une tangente.`, r`un axe de symétrie.`], answer: { type: "qcm", correct: [1] }, difficulty: 2 },
    { title: r`Symétrie de la courbe par rapport à l'axe des abscisses`, prompt: r`La courbe de $\ln$ est-elle symétrique par rapport à l'axe des abscisses ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["non"] }, difficulty: 2 },
    { title: r`Propriétés graphiques de la courbe du logarithme`, prompt: r`Quelles affirmations sur la courbe de $\ln$ sont vraies ?`, type: "multi", options: [r`Elle admet l'axe des ordonnées comme asymptote verticale.`, r`Elle admet l'axe des abscisses comme asymptote horizontale.`, r`Elle passe par l'origine du repère.`, r`Elle est située entièrement dans le demi-plan $x>0$.`], answer: { type: "multi", correct: [0, 3] }, difficulty: 2 },
    { title: r`Ordonnée du point d'abscisse racine de e`, prompt: r`Quelle est l'ordonnée du point de la courbe de $\ln$ d'abscisse $\sqrt e$ ?`, type: "numeric", answer: { type: "numeric", value: 0.5 }, difficulty: 2 },
    { title: r`Intersection de la courbe du logarithme avec l'axe des abscisses`, prompt: r`La courbe de $\ln$ coupe l'axe des abscisses au point de coordonnées :`, type: "qcm", options: [r`$(0\,;\,0)$`, r`$(0\,;\,1)$`, r`$(1\,;\,0)$`, r`$(e\,;\,0)$`], answer: { type: "qcm", correct: [2] }, difficulty: 3 },
    { title: r`Ordonnée du point d'abscisse e au cube`, prompt: r`Le point de la courbe de $\ln$ d'abscisse $e^3$ a pour ordonnée :`, type: "numeric", answer: { type: "numeric", value: 3 }, difficulty: 3 },
    { title: r`Affirmations vraies sur la courbe du logarithme`, prompt: r`Soit $f(x)=\ln x$. Quelles affirmations sont vraies ?`, type: "multi", options: [r`La courbe de $f$ est symétrique de celle de $\exp$ par rapport à la droite $y=x$.`, r`La courbe de $f$ passe par le point $(e\,;\,1)$.`, r`La courbe de $f$ admet la droite $x=0$ comme asymptote verticale.`, r`La courbe de $f$ admet la droite $y=0$ comme asymptote horizontale.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 3 },
    { title: r`Symétrique d'un point de la courbe de l'exponentielle`, prompt: r`Le symétrique du point de coordonnées $(2\,;\,e^2)$ par rapport à la droite $y=x$ appartient-il à la courbe de $\ln$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 3 },
    { title: r`Abscisse du point de la courbe d'ordonnée moins logarithme de quatre`, prompt: r`Quelle est l'abscisse du point de la courbe de $\ln$ dont l'ordonnée vaut $-\ln 4$ ?`, type: "numeric", answer: { type: "numeric", value: 0.25 }, difficulty: 3 },
    { title: r`Position relative des courbes du logarithme et de l'exponentielle`, prompt: r`On considère la courbe de $\ln$ et celle de $\exp$ dans un repère orthonormé. Quelles sont leurs positions relatives ?`, type: "qcm", options: [r`Elles sont symétriques par rapport à l'axe des ordonnées.`, r`Elles sont symétriques par rapport à l'origine du repère.`, r`Elles sont symétriques par rapport à la droite $y=-x$.`, r`Elles sont symétriques par rapport à la droite $y=x$.`], answer: { type: "qcm", correct: [3] }, difficulty: 4 },
    { title: r`Ordonnée du point d'abscisse e puissance moins deux`, prompt: r`Le point $A$ de la courbe de $\ln$ d'abscisse $e^{-2}$ a pour ordonnée $y$. Que vaut $y$ ?`, type: "numeric", answer: { type: "numeric", value: -2 }, difficulty: 4 },
    { title: r`Affirmations sur les courbes symétriques du logarithme et de l'exponentielle`, prompt: r`Soit $C$ la courbe de $\ln$ et $C'$ celle de $\exp$ dans un repère orthonormé. Quelles affirmations sont vraies ?`, type: "multi", options: [r`$C$ et $C'$ sont symétriques par rapport à la droite d'équation $y=x$.`, r`Le point $(e\,;\,1)$ appartient à $C$.`, r`Le point $(1\,;\,e)$ appartient à $C'$.`, r`La droite d'équation $x=0$ est une asymptote à $C'$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 4 },
    { title: r`Appartenance d'un point d'abscisse négative à la courbe du logarithme`, prompt: r`Le point de coordonnées $(-1\,;\,0)$ appartient-il à la courbe de $\ln$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["non"] }, difficulty: 4 },
    { title: r`Position de la courbe du logarithme dans le repère`, prompt: r`Dans un repère orthonormé, la courbe de $\ln$ :`, type: "qcm", options: [r`coupe l'axe des ordonnées au point $(0\,;\,1)$.`, r`est entièrement située à droite de l'axe des ordonnées.`, r`admet une asymptote horizontale en $+\infty$.`, r`est symétrique par rapport à l'axe des abscisses.`], answer: { type: "qcm", correct: [1] }, difficulty: 4 },
  ],
  "tle-logarithme-p3-s4": [
    { title: r`Équation de la tangente à la courbe du logarithme en un`, prompt: r`La tangente à la courbe de $\ln$ au point d'abscisse $1$ a pour équation :`, type: "qcm", options: [r`$y=x$`, r`$y=x-1$`, r`$y=x+1$`, r`$y=1$`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Coefficient directeur de la tangente en un`, prompt: r`Quel est le coefficient directeur de la tangente à la courbe de $\ln$ au point d'abscisse $1$ ?`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 1 },
    { title: r`Tangente en un et origine du repère`, prompt: r`La tangente à la courbe de $\ln$ au point d'abscisse $1$ passe-t-elle par l'origine du repère ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["non"] }, difficulty: 1 },
    { title: r`Propriétés de la tangente en un`, prompt: r`La tangente à la courbe de $\ln$ au point d'abscisse $1$ :`, type: "multi", options: [r`a pour équation $y=x-1$.`, r`a pour coefficient directeur $1$.`, r`passe par le point $(1\,;\,0)$.`, r`est parallèle à l'axe des abscisses.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 1 },
    { title: r`Ordonnée à l'origine de la tangente en e`, prompt: r`La tangente à la courbe de $\ln$ au point d'abscisse $e$ a pour équation $y=\frac{x}{e}$. Quelle est son ordonnée à l'origine ?`, type: "numeric", answer: { type: "numeric", value: 0 }, difficulty: 1 },
    { title: r`Coefficient directeur de la tangente en deux`, prompt: r`Soit $f(x)=\ln x$. La tangente à la courbe de $f$ au point d'abscisse $2$ a pour équation $y=\ln 2+\frac{x-2}{2}$. Quel est son coefficient directeur ?`, type: "numeric", answer: { type: "numeric", value: 0.5 }, difficulty: 2 },
    { title: r`Équation de la tangente à la courbe du logarithme en e`, prompt: r`La tangente à la courbe de $\ln$ au point d'abscisse $e$ a pour équation :`, type: "qcm", options: [r`$y=\frac{x}{e}$`, r`$y=\frac{e}{x}$`, r`$y=x-e$`, r`$y=ex-1$`], answer: { type: "qcm", correct: [0] }, difficulty: 2 },
    { title: r`Tangente en e et origine du repère`, prompt: r`La tangente à la courbe de $\ln$ au point d'abscisse $e$ passe-t-elle par l'origine du repère ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 2 },
    { title: r`Comparaison des tangentes en un et en e`, prompt: r`Soit $T_1$ la tangente à la courbe de $\ln$ en $1$ et $T_e$ la tangente en $e$. Quelles affirmations sont vraies ?`, type: "multi", options: [r`$T_1$ a pour équation $y=x-1$.`, r`$T_e$ a pour équation $y=\frac{x}{e}$.`, r`$T_1$ passe par l'origine du repère.`, r`$T_e$ et $T_1$ sont parallèles.`], answer: { type: "multi", correct: [0, 1] }, difficulty: 2 },
    { title: r`Ordonnée à l'origine de la tangente en un`, prompt: r`La tangente à la courbe de $\ln$ en $1$, d'équation $y=x-1$, coupe l'axe des ordonnées au point $(0\,;\,b)$. Que vaut $b$ ?`, type: "numeric", answer: { type: "numeric", value: -1 }, difficulty: 2 },
    { title: r`Abscisse d'une tangente de pente un quart`, prompt: r`La tangente à la courbe de $\ln$ au point d'abscisse $a>0$ a pour coefficient directeur $\frac1a$. Pour quelle valeur de $a$ est-elle parallèle à la droite d'équation $y=\frac{x}{4}$ ?`, type: "qcm", options: [r`$a=\frac14$`, r`$a=1$`, r`$a=4$`, r`$a=e$`], answer: { type: "qcm", correct: [2] }, difficulty: 3 },
    { title: r`Abscisse d'une tangente de pente trois`, prompt: r`La tangente à la courbe de $\ln$ au point d'abscisse $a>0$ a pour coefficient directeur $\frac1a$. En quel réel $a>0$ la tangente a-t-elle pour coefficient directeur $3$ ?`, type: "numeric", answer: { type: "numeric", value: 0.3333333333333333 }, difficulty: 3 },
    { title: r`Formule générale de la tangente au point d'abscisse a`, prompt: r`Soit $f(x)=\ln x$. La tangente à la courbe de $f$ au point d'abscisse $a>0$ a pour équation $y=\frac1a x+\ln a-1$. Quelles affirmations sont vraies ?`, type: "multi", options: [r`Pour $a=1$, cette équation donne $y=x-1$.`, r`Pour $a=e$, cette équation donne $y=\frac{x}{e}$.`, r`Cette tangente passe toujours par l'origine du repère.`, r`Son coefficient directeur est $\ln a$.`], answer: { type: "multi", correct: [0, 1] }, difficulty: 3 },
    { title: r`Pente de la tangente en e comparée à un`, prompt: r`La tangente à la courbe de $\ln$ au point d'abscisse $e$ a pour équation $y=\frac{x}{e}$. Son coefficient directeur est-il strictement inférieur à $1$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 3 },
    { title: r`Aire du triangle limité par la tangente en un et les axes`, prompt: r`La tangente à la courbe de $\ln$ en $1$ a pour équation $y=x-1$. Elle forme avec les deux axes du repère un triangle. Quelle est l'aire de ce triangle ?`, type: "numeric", answer: { type: "numeric", value: 0.5 }, difficulty: 3 },
    { title: r`Équation générale de la tangente au point d'abscisse a`, prompt: r`Soit $f(x)=\ln x$. La tangente à la courbe de $f$ au point d'abscisse $a>0$ a pour équation :`, type: "qcm", options: [r`$y=a x+\ln a-1$`, r`$y=\frac1a x+\ln a+1$`, r`$y=\ln a+\frac1a x$`, r`$y=\frac1a x+\ln a-1$`], answer: { type: "qcm", correct: [3] }, difficulty: 4 },
    { title: r`Exposant de la pente de la tangente passant par l'origine`, prompt: r`La tangente à la courbe de $\ln$ au point d'abscisse $a>0$ passe par l'origine du repère pour $a=e$. Le coefficient directeur de cette tangente s'écrit alors $e^k$ pour un certain réel $k$. Que vaut $k$ ?`, type: "numeric", answer: { type: "numeric", value: -1 }, difficulty: 4 },
    { title: r`Vraie ou fausse sur les tangentes en un et en e`, prompt: r`Soit $f(x)=\ln x$ et $T_a$ la tangente à la courbe de $f$ au point d'abscisse $a>0$. Quelles affirmations sont vraies ?`, type: "multi", options: [r`$T_1$ passe par l'origine du repère.`, r`$T_e$ passe par l'origine du repère.`, r`$T_1$ a pour équation $y=x-1$.`, r`Le coefficient directeur de $T_a$ est $\frac1a$.`], answer: { type: "multi", correct: [1, 2, 3] }, difficulty: 4 },
    { title: r`Tangente passant par l'origine de pente deux`, prompt: r`Soit $f(x)=\ln x$. Existe-t-il une tangente à la courbe de $f$ qui passe par l'origine du repère et dont le coefficient directeur vaut $2$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["non"] }, difficulty: 4 },
    { title: r`Condition pour qu'une tangente passe par l'origine`, prompt: r`Soit $f(x)=\ln x$. La tangente à la courbe de $f$ au point d'abscisse $a>0$ passe par l'origine du repère si et seulement si :`, type: "qcm", options: [r`$a=1$`, r`$a=e$`, r`$a=\frac1e$`, r`aucune valeur de $a$`], answer: { type: "qcm", correct: [1] }, difficulty: 4 },
  ],
  "tle-logarithme-p3-s5": [
    { title: r`Convexité de la fonction logarithme népérien`, prompt: r`La fonction $\ln$ est, sur $]0\,;\,+\infty[$ :`, type: "qcm", options: [r`convexe.`, r`strictement concave.`, r`ni convexe ni concave.`, r`affine.`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Dérivée seconde du logarithme en un`, prompt: r`Que vaut $(\ln)''(1)$ ?`, type: "numeric", answer: { type: "numeric", value: -1 }, difficulty: 1 },
    { title: r`Signe de la dérivée seconde du logarithme`, prompt: r`La dérivée seconde de $\ln$ est-elle strictement négative sur $]0\,;\,+\infty[$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 1 },
    { title: r`Dérivées et concavité du logarithme`, prompt: r`Quelles affirmations sont vraies pour la fonction $\ln$ sur $]0\,;\,+\infty[$ ?`, type: "multi", options: [r`Sa dérivée est $x\mapsto\frac1x$.`, r`Sa dérivée seconde est $x\mapsto-\frac{1}{x^2}$.`, r`Elle est strictement concave.`, r`Sa courbe est au-dessus de chacune de ses tangentes.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 1 },
    { title: r`Dérivée seconde du logarithme en deux`, prompt: r`Que vaut $(\ln)''(2)$ ?`, type: "numeric", answer: { type: "numeric", value: -0.25 }, difficulty: 1 },
    { title: r`Valeur en un de x moins un moins logarithme de x`, prompt: r`Soit $g(x)=x-1-\ln x$ définie sur $]0\,;\,+\infty[$. Que vaut $g(1)$ ?`, type: "numeric", answer: { type: "numeric", value: 0 }, difficulty: 2 },
    { title: r`Inégalité de la tangente en un`, prompt: r`Pour tout réel $x>0$, on a :`, type: "qcm", options: [r`$\ln x\le x-1$`, r`$\ln x\ge x-1$`, r`$\ln x\le 1-x$`, r`$\ln x\ge 1-x$`], answer: { type: "qcm", correct: [0] }, difficulty: 2 },
    { title: r`Position de la courbe du logarithme par rapport à ses cordes`, prompt: r`La courbe de $\ln$ est-elle située au-dessus de chacune de ses cordes ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 2 },
    { title: r`Conséquences de la concavité du logarithme`, prompt: r`Soit $f(x)=\ln x$. Quelles affirmations sont vraies ?`, type: "multi", options: [r`Pour tout $x>0$, $\ln x\le x-1$.`, r`L'égalité $\ln x=x-1$ a lieu si et seulement si $x=1$.`, r`La courbe de $f$ est en dessous de chacune de ses tangentes.`, r`La fonction $f$ est convexe sur $]0\,;\,+\infty[$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 2 },
    { title: r`Point d'égalité dans l'inégalité de la tangente en un`, prompt: r`Soit $f(x)=\ln x$. L'inégalité $f(x)\le x-1$ est une égalité pour un unique réel $x>0$. Que vaut ce réel ?`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 2 },
    { title: r`Inégalité du logarithme par la tangente en e`, prompt: r`L'inégalité $\ln x\le\frac{x}{e}$ est vraie :`, type: "qcm", options: [r`seulement pour $x\ge e$, avec égalité en $x=e$.`, r`seulement pour $0<x\le1$.`, r`pour tout réel $x>0$, avec égalité en $x=e$.`, r`pour tout réel $x>0$, avec égalité en $x=1$.`], answer: { type: "qcm", correct: [2] }, difficulty: 3 },
    { title: r`Ordonnée cinq sur la tangente en un`, prompt: r`La tangente en $1$ à la courbe de $\ln$ a pour équation $y=x-1$. En quelle abscisse cette tangente a-t-elle pour ordonnée $5$ ?`, type: "numeric", answer: { type: "numeric", value: 6 }, difficulty: 3 },
    { title: r`Conséquences géométriques de la concavité`, prompt: r`Soit $f(x)=\ln x$. Quelles affirmations découlent de la concavité de $f$ sur $]0\,;\,+\infty[$ ?`, type: "multi", options: [r`Pour tout $a>0$, la tangente en $a$ est au-dessus de la courbe.`, r`La courbe est au-dessus de toutes ses cordes.`, r`Pour tout $x>0$, $\ln x\le x-1$.`, r`Pour tout $x>0$, $\ln x\ge\frac{x}{e}$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 3 },
    { title: r`Tangente en e au-dessus de la courbe`, prompt: r`La tangente en $e$, d'équation $y=\frac{x}{e}$, est-elle située au-dessus de la courbe de $\ln$ pour tout $x>0$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 3 },
    { title: r`Maximum de logarithme de x moins x moins un`, prompt: r`Soit $g(x)=\ln x-(x-1)$ sur $]0\,;\,+\infty[$. On admet que $g$ atteint son maximum en $x=1$. Quelle est la valeur de ce maximum ?`, type: "numeric", answer: { type: "numeric", value: 0 }, difficulty: 3 },
    { title: r`Inégalité de la tangente en e pour tout x positif`, prompt: r`Soit $f(x)=\ln x$. La tangente en $e$ est $y=\frac{x}{e}$. L'inégalité $\ln x\le\frac{x}{e}$ est :`, type: "qcm", options: [r`vraie seulement pour $x\ge e$.`, r`vraie seulement pour $0<x\le e$.`, r`fausse pour $x=1$.`, r`vraie pour tout $x>0$, avec égalité en $x=e$.`], answer: { type: "qcm", correct: [3] }, difficulty: 4 },
    { title: r`Membre de droite de l'inégalité de concavité`, prompt: r`Soit $a=1$, $b=e^4$ et $\lambda=\frac12$. L'inégalité de concavité s'écrit $\ln(\lambda a+(1-\lambda)b)\ge\lambda\ln a+(1-\lambda)\ln b$. Que vaut le membre de droite $\lambda\ln a+(1-\lambda)\ln b$ ?`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 4 },
    { title: r`Affirmations issues de la concavité du logarithme`, prompt: r`Soit $f(x)=\ln x$. Quelles affirmations sont vraies ?`, type: "multi", options: [r`Pour tous $a,b>0$ et tout $\lambda\in[0\,;\,1]$, $\ln(\lambda a+(1-\lambda)b)\ge\lambda\ln a+(1-\lambda)\ln b$.`, r`La tangente en $e$ est au-dessus de la courbe.`, r`La corde joignant les points d'abscisses $1$ et $e$ est en dessous de la courbe.`, r`La fonction $f$ est convexe sur $]0\,;\,+\infty[$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 4 },
    { title: r`Unicité du point d'égalité dans logarithme de x inférieur ou égal à x moins un`, prompt: r`Existe-t-il un réel $x\ne1$ tel que $\ln x=x-1$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["non"] }, difficulty: 4 },
    { title: r`Cas d'égalité dans l'inégalité logarithme de x inférieur ou égal à x moins un`, prompt: r`Pour tout réel $x>0$, on a $\ln x\le x-1$. L'égalité a lieu :`, type: "qcm", options: [r`uniquement en $x=1$.`, r`uniquement en $x=e$.`, r`pour tout $x>0$.`, r`en $x=1$ et en $x=e$.`], answer: { type: "qcm", correct: [0] }, difficulty: 4 },
  ],
  "tle-logarithme-p3-s6": [
    { title: r`Ordonnée approchée du point d'abscisse dix`, prompt: r`Le point de la courbe de $\ln$ d'abscisse $10$ a pour ordonnée approximative :`, type: "qcm", options: [r`$0{,}693$`, r`$2{,}303$`, r`$1$`, r`$10$`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Image de e par la fonction logarithme`, prompt: r`Quelle est l'image de $e$ par la fonction $\ln$ ?`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 1 },
    { title: r`Appartenance approchée du point dix deux virgule trois`, prompt: r`Le point de coordonnées $(10\,;\,2{,}3)$ appartient-il approximativement à la courbe de $\ln$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 1 },
    { title: r`Valeurs remarquables du logarithme`, prompt: r`Quelles égalités sont vraies ?`, type: "multi", options: [r`$\ln 1=0$`, r`$\ln e=1$`, r`$\ln 10=1$`, r`$\ln(e^2)=2$`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 1 },
    { title: r`Logarithme de l'inverse de e`, prompt: r`Que vaut $\ln\frac{1}{e}$ ?`, type: "numeric", answer: { type: "numeric", value: -1 }, difficulty: 1 },
    { title: r`Ordonnée du point d'abscisse e puissance quatre`, prompt: r`Le point de la courbe de $\ln$ d'abscisse $e^4$ a pour ordonnée $y$. Que vaut $y$ ?`, type: "numeric", answer: { type: "numeric", value: 4 }, difficulty: 2 },
    { title: r`Ordonnée approchée du point d'abscisse deux`, prompt: r`Le point de la courbe de $\ln$ d'abscisse $2$ a pour ordonnée approximative :`, type: "qcm", options: [r`$0{,}693$`, r`$1$`, r`$2{,}303$`, r`$0{,}301$`], answer: { type: "qcm", correct: [0] }, difficulty: 2 },
    { title: r`Ordonnée du point d'abscisse deux comparée à un demi`, prompt: r`L'ordonnée du point de la courbe de $\ln$ d'abscisse $2$ est-elle supérieure à $0{,}5$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 2 },
    { title: r`Points de la courbe du logarithme`, prompt: r`Soit $f(x)=\ln x$. Quelles affirmations sont vraies ?`, type: "multi", options: [r`La courbe passe par le point $(1\,;\,0)$.`, r`La courbe passe par le point $(e\,;\,1)$.`, r`La courbe passe par le point $(2\,;\,0{,}693)$ environ.`, r`La courbe passe par le point $(10\,;\,1)$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 2 },
    { title: r`Valeur approchée de logarithme de deux`, prompt: r`Donner une valeur approchée de $\ln 2$ à $10^{-3}$ près.`, type: "numeric", answer: { type: "numeric", value: 0.693, tolerance: 0.0005 }, difficulty: 2 },
    { title: r`Accroissement de l'ordonnée entre un et deux`, prompt: r`La courbe de $\ln$ monte de plus en plus lentement. Entre $x=1$ et $x=2$, l'ordonnée augmente d'environ :`, type: "qcm", options: [r`$0{,}301$`, r`$1$`, r`$0{,}693$`, r`$2{,}303$`], answer: { type: "qcm", correct: [2] }, difficulty: 3 },
    { title: r`Coefficient de logarithme de dix dans logarithme de mille`, prompt: r`Le réel $\ln 1\,000$ s'écrit $k\ln 10$ avec $k$ entier. Que vaut $k$ ?`, type: "numeric", answer: { type: "numeric", value: 3 }, difficulty: 3 },
    { title: r`Accroissements du logarithme pour un facteur ou une puissance de dix`, prompt: r`Quelles affirmations sont vraies ?`, type: "multi", options: [r`$\ln 1=0$ et $\ln e=1$.`, r`Entre $x=1$ et $x=2$, $\ln x$ augmente d'environ $0{,}69$.`, r`Entre $x=10$ et $x=20$, $\ln x$ augmente d'environ $0{,}69$.`, r`Entre $x=1$ et $x=10$, $\ln x$ augmente d'environ $0{,}69$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 3 },
    { title: r`Passage de logarithme de deux à logarithme de vingt`, prompt: r`Pour passer de l'ordonnée $\ln 2$ à l'ordonnée $\ln 20$, il suffit d'ajouter $\ln 10$. La courbe montre-t-elle que l'abscisse est alors multipliée par $10$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 3 },
    { title: r`Nombre de doublements pour gagner plus de cinq en ordonnée`, prompt: r`Sachant que $\ln 2\approx0{,}693$, quel est le plus petit nombre de multiplications par $2$ de l'abscisse qui font augmenter l'ordonnée $\ln x$ de plus de $5$ ?`, type: "numeric", answer: { type: "numeric", value: 8 }, difficulty: 3 },
    { title: r`Facteur d'abscisse pour ajouter dix à l'ordonnée`, prompt: r`Pour augmenter l'ordonnée $\ln x$ de $10$, il faut multiplier $x$ par :`, type: "qcm", options: [r`$10$`, r`$e$`, r`$10e$`, r`$e^{10}\approx22\,000$`], answer: { type: "qcm", correct: [3] }, difficulty: 4 },
    { title: r`Facteur d'abscisse pour ajouter logarithme de dix à l'ordonnée`, prompt: r`Pour augmenter l'ordonnée $\ln x$ de $\ln 10$, il faut multiplier $x$ par un facteur $F$. Ce facteur s'écrit $e^{\ln 10}$. Que vaut $F$ ?`, type: "numeric", answer: { type: "numeric", value: 10 }, difficulty: 4 },
    { title: r`Accroissements du logarithme par multiplication`, prompt: r`Soit $x>0$. Quelles affirmations sur les accroissements de $\ln$ sont vraies ?`, type: "multi", options: [r`$\ln(2x)=\ln x+\ln 2$ pour tout $x>0$.`, r`Passer de $x$ à $10x$ augmente l'ordonnée de $\ln 10\approx2{,}303$, quel que soit $x>0$.`, r`Passer de $x=10$ à $x=20$ augmente l'ordonnée de $\ln 2\approx0{,}693$.`, r`Passer de $x=1$ à $x=10$ augmente l'ordonnée de $\ln 2\approx0{,}693$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 4 },
    { title: r`Point d'abscisse e puissance dix sur la courbe du logarithme`, prompt: r`Un réel $x>0$ vérifie $\ln x=10$. Son abscisse est-elle égale à $e^{10}$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 4 },
    { title: r`Effet d'une multiplication de l'abscisse sur l'ordonnée`, prompt: r`Sachant que $\ln 2\approx0{,}693$, $\ln 10\approx2{,}303$ et $e^{10}\approx22\,000$, laquelle de ces affirmations est vraie ?`, type: "qcm", options: [r`Multiplier $x$ par $e^{10}$ ajoute $10$ à $\ln x$.`, r`Multiplier $x$ par $10$ ajoute $10$ à $\ln x$.`, r`Multiplier $x$ par $e^{10}$ multiplie $\ln x$ par $10$.`, r`Ajouter $10$ à $x$ ajoute $10$ à $\ln x$.`], answer: { type: "qcm", correct: [0] }, difficulty: 4 },
  ],
  "tle-logarithme-p4-s0": [
    { title: r`Limite de $\frac{\ln x}{x^2}$ en $+\infty$`, prompt: r`Quelle est la limite $\lim_{x\to+\infty}\frac{\ln x}{x^2}$ ?`, type: "numeric", answer: { type: "numeric", value: 0 }, difficulty: 1 },
    { title: r`Croissance comparée en $+\infty$`, prompt: r`Pour tout réel $\alpha>0$, on a :`, type: "qcm", options: [r`$\lim_{x\to+\infty}\frac{\ln x}{x^\alpha}=+\infty$`, r`$\lim_{x\to+\infty}\frac{\ln x}{x^\alpha}=0$`, r`$\lim_{x\to+\infty}\frac{\ln x}{x^\alpha}=1$`, r`$\lim_{x\to+\infty}\frac{\ln x}{x^\alpha}=-\infty$`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Limite de $\frac{\ln x}{x}$ en $+\infty$`, prompt: r`A-t-on $\lim_{x\to+\infty}\frac{\ln x}{x}=0$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 1 },
    { title: r`Limite de $x\ln x$ en $0^+$`, prompt: r`Quelle est la limite $\lim_{x\to0^+}x\ln x$ ?`, type: "numeric", answer: { type: "numeric", value: 0 }, difficulty: 1 },
    { title: r`Croissance comparée en $0^+$`, prompt: r`Pour tout réel $\alpha>0$, on a :`, type: "qcm", options: [r`$\lim_{x\to0^+}x^\alpha\ln x=+\infty$`, r`$\lim_{x\to0^+}x^\alpha\ln x=-\infty$`, r`$\lim_{x\to0^+}x^\alpha\ln x=0$`, r`$\lim_{x\to0^+}x^\alpha\ln x=1$`], answer: { type: "qcm", correct: [2] }, difficulty: 1 },
    { title: r`Limite de $\frac{(\ln x)^3}{x}$`, prompt: r`Quelle est la limite $\lim_{x\to+\infty}\frac{(\ln x)^3}{x}$ ?`, type: "numeric", answer: { type: "numeric", value: 0 }, difficulty: 2 },
    { title: r`Limite de $\frac{(\ln x)^n}{x}$`, prompt: r`Pour tout entier $n\ge1$, on a :`, type: "qcm", options: [r`$\lim_{x\to+\infty}\frac{(\ln x)^n}{x}=+\infty$`, r`$\lim_{x\to+\infty}\frac{(\ln x)^n}{x}=-\infty$`, r`$\lim_{x\to+\infty}\frac{(\ln x)^n}{x}=1$`, r`$\lim_{x\to+\infty}\frac{(\ln x)^n}{x}=0$`], answer: { type: "qcm", correct: [3] }, difficulty: 2 },
    { title: r`Limite de $x^3\ln x$ en $0^+$`, prompt: r`A-t-on $\lim_{x\to0^+}x^3\ln x=0$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 2 },
    { title: r`Limites nulles`, prompt: r`Cocher les limites qui valent $0$.`, type: "multi", options: [r`$\lim_{x\to+\infty}\frac{\ln x}{x^3}=0$`, r`$\lim_{x\to0^+}x^2\ln x=0$`, r`$\lim_{x\to+\infty}\frac{(\ln x)^4}{x}=0$`, r`$\lim_{x\to+\infty}\frac{x}{\ln x}=0$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 2 },
    { title: r`Limite de $\frac{x}{\ln x}$`, prompt: r`La limite $\lim_{x\to+\infty}\frac{x}{\ln x}$ vaut :`, type: "qcm", options: [r`$+\infty$`, r`$0$`, r`$1$`, r`$-\infty$`], answer: { type: "qcm", correct: [0] }, difficulty: 2 },
    { title: r`Limite de $3+\frac{\ln x}{x}$`, prompt: r`Quelle est la limite $\lim_{x\to+\infty}\left(3+\frac{\ln x}{x}\right)$ ?`, type: "numeric", answer: { type: "numeric", value: 3 }, difficulty: 3 },
    { title: r`Limite de $\frac{\ln x}{x}$ en $0^+$`, prompt: r`La limite $\lim_{x\to0^+}\frac{\ln x}{x}$ vaut :`, type: "qcm", options: [r`$0$`, r`$+\infty$`, r`$-\infty$`, r`$1$`], answer: { type: "qcm", correct: [2] }, difficulty: 3 },
    { title: r`Limite de $\frac{\ln x}{x}$ en $0^+$ : piège`, prompt: r`A-t-on $\lim_{x\to0^+}\frac{\ln x}{x}=0$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["non"] }, difficulty: 3 },
    { title: r`Bilan sur les croissances comparées`, prompt: r`Cocher les affirmations vraies sur les croissances comparées.`, type: "multi", options: [r`$\lim_{x\to+\infty}\frac{\ln x}{\sqrt x}=0$`, r`$\lim_{x\to0^+}x^2\ln x=+\infty$`, r`$\lim_{x\to+\infty}\frac{x}{\ln x}=+\infty$`, r`$\lim_{x\to0^+}\frac{\ln x}{x}=-\infty$`], answer: { type: "multi", correct: [0, 2, 3] }, difficulty: 3 },
    { title: r`Limite de $5-\frac{\ln x}{x}$`, prompt: r`Quelle est la limite $\lim_{x\to+\infty}\left(5-\frac{\ln x}{x}\right)$ ?`, type: "numeric", answer: { type: "numeric", value: 5 }, difficulty: 3 },
    { title: r`Limite de $\frac{x+\ln x}{x}$`, prompt: r`Quelle est la limite $\lim_{x\to+\infty}\frac{x+\ln x}{x}$ ?`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 4 },
    { title: r`Limite de $x-\ln x$`, prompt: r`La limite $\lim_{x\to+\infty}\left(x-\ln x\right)$ vaut :`, type: "qcm", options: [r`$0$`, r`$+\infty$`, r`$-\infty$`, r`$1$`], answer: { type: "qcm", correct: [1] }, difficulty: 4 },
    { title: r`Limite de $\frac{x}{(\ln x)^2}$`, prompt: r`A-t-on $\lim_{x\to+\infty}\frac{x}{(\ln x)^2}=+\infty$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 4 },
    { title: r`Limites en $+\infty$`, prompt: r`Cocher les affirmations vraies sur les limites en $+\infty$.`, type: "multi", options: [r`$\lim_{x\to+\infty}(x-\ln x)=-\infty$`, r`$\lim_{x\to+\infty}\frac{x+\ln x}{x}=1$`, r`$\lim_{x\to+\infty}\left(x+\frac{\ln x}{x}\right)=+\infty$`, r`$\lim_{x\to+\infty}\frac{\ln x}{x^2+1}=0$`], answer: { type: "multi", correct: [1, 2, 3] }, difficulty: 4 },
    { title: r`Limite de $\frac{2x+\ln x}{x}$`, prompt: r`Quelle est la limite $\lim_{x\to+\infty}\frac{2x+\ln x}{x}$ ?`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 4 },
  ],
  "tle-logarithme-p4-s1": [
    { title: r`Égalité dans le lemme`, prompt: r`Pour $t>0$, quel réel $t$ réalise l'égalité $\ln t=t-1$ ?`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 1 },
    { title: r`Énoncé du lemme fondamental`, prompt: r`Pour tout réel $t>0$, on a :`, type: "qcm", options: [r`$\ln t\le t-1$`, r`$\ln t\ge t-1$`, r`$\ln t\le -t$`, r`$\ln t\ge t+1$`], answer: { type: "qcm", correct: [0] }, difficulty: 1 },
    { title: r`Vérification en $t=2$`, prompt: r`A-t-on $\ln 2\le 2-1$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 1 },
    { title: r`Valeur de $\ln t-t+1$ en $t=1$`, prompt: r`Quelle est la valeur de $\ln t-t+1$ lorsque $t=1$ ?`, type: "numeric", answer: { type: "numeric", value: 0 }, difficulty: 1 },
    { title: r`Cas d'égalité`, prompt: r`L'égalité $\ln t=t-1$ a lieu si et seulement si :`, type: "qcm", options: [r`$t=0$`, r`$t=1$`, r`$t=e$`, r`$t=e^{-1}$`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Premier entier où l'inégalité est stricte`, prompt: r`Quel est le plus petit entier $t\ge1$ tel que $\ln t<t-1$ ?`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 2 },
    { title: r`Majoration de $\ln x$ pour $x\ge1$`, prompt: r`Pour $x\ge1$, laquelle de ces inégalités est toujours vraie ?`, type: "qcm", options: [r`$\ln x\ge 2(\sqrt x-1)$`, r`$\ln x\le -2(\sqrt x-1)$`, r`$0\le\ln x\le 2(\sqrt x-1)$`, r`$\ln x\ge 2\sqrt x$`], answer: { type: "qcm", correct: [2] }, difficulty: 2 },
    { title: r`Majoration par $2(\sqrt x-1)$`, prompt: r`Pour tout $x\ge1$, a-t-on $\ln x\le 2(\sqrt x-1)$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 2 },
    { title: r`Lemme et encadrement`, prompt: r`Cocher les affirmations vraies sur le lemme fondamental et son application.`, type: "multi", options: [r`pour tout $t>0$, $\ln t\le t-1$`, r`il y a égalité dans $\ln t\le t-1$ si et seulement si $t=1$`, r`pour tout $x\ge1$, $0\le\frac{\ln x}{x}\le\frac{2}{\sqrt x}$`, r`pour tout $t>0$, $\ln t\ge t-1$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 2 },
    { title: r`Encadrement utilisé dans la démonstration`, prompt: r`Dans la démonstration de $\lim_{x\to+\infty}\frac{\ln x}{x}=0$, on encadre $\frac{\ln x}{x}$ par :`, type: "qcm", options: [r`$\frac{2}{\sqrt x}$ et $1$`, r`$0$ et $\frac{2}{\sqrt x}$`, r`$-\frac{2}{\sqrt x}$ et $0$`, r`$0$ et $\frac{2}{x}$`], answer: { type: "qcm", correct: [1] }, difficulty: 2 },
    { title: r`Limite de $\frac{2}{\sqrt x}$`, prompt: r`Quelle est la limite $\lim_{x\to+\infty}\frac{2}{\sqrt x}$ ?`, type: "numeric", answer: { type: "numeric", value: 0 }, difficulty: 3 },
    { title: r`Origine de l'écriture $\ln x=2\ln\sqrt x$`, prompt: r`Pour $x\ge1$, l'égalité $\ln x=2\ln\sqrt x$ vient de :`, type: "qcm", options: [r`$\ln(a^2)=2\ln a$ pour $a>0$`, r`$\ln(2a)=2\ln a$ pour $a>0$`, r`$\ln(a+2)=2\ln a$ pour $a>0$`, r`$\ln(a^2)=2a$ pour $a>0$`], answer: { type: "qcm", correct: [0] }, difficulty: 3 },
    { title: r`Égalité en $t=e$`, prompt: r`Pour $t=e$, y a-t-il égalité dans $\ln t\le t-1$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["non"] }, difficulty: 3 },
    { title: r`Étapes de la démonstration`, prompt: r`Cocher les affirmations vraies sur la démonstration de $\lim_{x\to+\infty}\frac{\ln x}{x}=0$.`, type: "multi", options: [r`pour $x\ge1$, on a $\ln x=2\ln\sqrt x$`, r`le lemme appliqué à $t=\sqrt x$ donne $\ln\sqrt x\le\sqrt x-1$`, r`on en déduit $0\le\frac{\ln x}{x}\le\frac{2}{\sqrt x}$`, r`la limite de $\frac{2}{\sqrt x}$ en $+\infty$ vaut $2$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 3 },
    { title: r`Limite de $\frac{\ln x}{x}$ en $+\infty$`, prompt: r`Quelle est la limite $\lim_{x\to+\infty}\frac{\ln x}{x}$ ?`, type: "numeric", answer: { type: "numeric", value: 0 }, difficulty: 3 },
    { title: r`Limite de $\frac{\ln x}{\sqrt x}$`, prompt: r`Quelle est la limite $\lim_{x\to+\infty}\frac{\ln x}{\sqrt x}$ ?`, type: "numeric", answer: { type: "numeric", value: 0 }, difficulty: 4 },
    { title: r`Majorant obtenu par le lemme`, prompt: r`Pour $x\ge1$, quel majorant de $\frac{\ln x}{x}$ obtient-on avec le lemme fondamental ?`, type: "qcm", options: [r`$\frac{1}{\sqrt x}$`, r`$\frac{2}{\sqrt x}$`, r`$\frac{2}{x}$`, r`$\sqrt x$`], answer: { type: "qcm", correct: [1] }, difficulty: 4 },
    { title: r`Domaine du lemme`, prompt: r`Le lemme fondamental s'applique-t-il au réel $t=-2$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["non"] }, difficulty: 4 },
    { title: r`Synthèse sur le lemme fondamental`, prompt: r`Cocher les affirmations vraies sur le lemme fondamental.`, type: "multi", options: [r`pour tout $t>0$, $\ln t\le t-1$`, r`pour tout $t>0$, $\ln t\ge t-1$`, r`pour tout $x\ge1$, $\frac{\ln x}{x}\le\frac{2}{\sqrt x}$`, r`on a $\lim_{x\to+\infty}\frac{2}{\sqrt x}=0$`], answer: { type: "multi", correct: [0, 2, 3] }, difficulty: 4 },
    { title: r`Limite de $\frac{\ln(x^2)}{x}$`, prompt: r`Quelle est la limite $\lim_{x\to+\infty}\frac{\ln(x^2)}{x}$ ?`, type: "numeric", answer: { type: "numeric", value: 0 }, difficulty: 4 },
  ],
  "tle-logarithme-p4-s2": [
    { title: r`Limite de $\frac{\ln x}{x^3}$`, prompt: r`Quelle est la limite $\lim_{x\to+\infty}\frac{\ln x}{x^3}$ ?`, type: "numeric", answer: { type: "numeric", value: 0 }, difficulty: 1 },
    { title: r`Cas général $\alpha>0$`, prompt: r`Pour tout réel $\alpha>0$, on a :`, type: "qcm", options: [r`$\lim_{x\to+\infty}\frac{\ln x}{x^\alpha}=+\infty$`, r`$\lim_{x\to+\infty}\frac{\ln x}{x^\alpha}=0$`, r`$\lim_{x\to+\infty}\frac{\ln x}{x^\alpha}=\frac1\alpha$`, r`$\lim_{x\to+\infty}\frac{\ln x}{x^\alpha}=-\infty$`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Limite avec $\sqrt x$`, prompt: r`A-t-on $\lim_{x\to+\infty}\frac{\ln x}{\sqrt x}=0$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 1 },
    { title: r`Limite de $\frac{\ln x}{x^{3/2}}$`, prompt: r`Quelle est la limite $\lim_{x\to+\infty}\frac{\ln x}{x^{3/2}}$ ?`, type: "numeric", answer: { type: "numeric", value: 0 }, difficulty: 1 },
    { title: r`Changement de variable pour le cas général`, prompt: r`Pour démontrer $\lim_{x\to+\infty}\frac{\ln x}{x^\alpha}=0$ avec $\alpha>0$, on pose :`, type: "qcm", options: [r`$t=\ln x$`, r`$t=\alpha x$`, r`$t=x^\alpha$`, r`$t=x-\alpha$`], answer: { type: "qcm", correct: [2] }, difficulty: 1 },
    { title: r`Exposant de $\sqrt x$`, prompt: r`Quel réel $\alpha$ vérifie $x^\alpha=\sqrt x$ pour tout $x>0$ ?`, type: "numeric", answer: { type: "numeric", value: 0.5 }, difficulty: 2 },
    { title: r`Logarithme d'une puissance`, prompt: r`Pour $x>0$ et $\alpha>0$, l'expression $\ln(x^\alpha)$ est égale à :`, type: "qcm", options: [r`$\alpha\ln x$`, r`$(\ln x)^\alpha$`, r`$\ln(\alpha x)$`, r`$\frac{\ln x}{\alpha}$`], answer: { type: "qcm", correct: [0] }, difficulty: 2 },
    { title: r`Limite avec $x^{1/3}$`, prompt: r`A-t-on $\lim_{x\to+\infty}\frac{\ln x}{x^{1/3}}=0$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 2 },
    { title: r`Étapes du cas général`, prompt: r`Cocher les affirmations vraies sur la démonstration du cas $\alpha>0$.`, type: "multi", options: [r`en posant $t=x^\alpha$, on a $t\to+\infty$ quand $x\to+\infty$`, r`pour $x>0$, on a $\ln t=\ln(x^\alpha)=\alpha\ln x$`, r`on obtient $\frac{\ln x}{x^\alpha}=\frac1\alpha\frac{\ln t}{t}$`, r`la limite finale dépend du signe de $\alpha$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 2 },
    { title: r`Limite avec $x^{1/3}$`, prompt: r`La limite $\lim_{x\to+\infty}\frac{\ln x}{x^{1/3}}$ vaut :`, type: "qcm", options: [r`$+\infty$`, r`$\frac13$`, r`$1$`, r`$0$`], answer: { type: "qcm", correct: [3] }, difficulty: 2 },
    { title: r`Limite de $\frac{\ln x}{x^{5/2}}$`, prompt: r`Quelle est la limite $\lim_{x\to+\infty}\frac{\ln x}{x^{5/2}}$ ?`, type: "numeric", answer: { type: "numeric", value: 0 }, difficulty: 3 },
    { title: r`Limite de $t=x^\alpha$`, prompt: r`Si $\alpha>0$ et $t=x^\alpha$, alors lorsque $x\to+\infty$ :`, type: "qcm", options: [r`$t\to0$`, r`$t\to+\infty$`, r`$t\to\alpha$`, r`$t\to1$`], answer: { type: "qcm", correct: [1] }, difficulty: 3 },
    { title: r`Cas $\alpha=0$`, prompt: r`Pour $\alpha=0$, a-t-on encore $\lim_{x\to+\infty}\frac{\ln x}{x^\alpha}=0$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["non"] }, difficulty: 3 },
    { title: r`Calcul dans le cas général`, prompt: r`Cocher les affirmations vraies sur le cas général $\alpha>0$.`, type: "multi", options: [r`pour $x>0$, $\ln(x^\alpha)=\alpha\ln x$`, r`avec $t=x^\alpha$, $\frac{\ln x}{x^\alpha}=\frac1\alpha\frac{\ln t}{t}$`, r`comme $\frac{\ln t}{t}\to0$, on obtient $\frac{\ln x}{x^\alpha}\to0$`, r`la limite vaut $\frac1\alpha$ quand $x\to+\infty$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 3 },
    { title: r`Limite de $\frac{3\ln x}{x^2}$`, prompt: r`Quelle est la limite $\lim_{x\to+\infty}\frac{3\ln x}{x^2}$ ?`, type: "numeric", answer: { type: "numeric", value: 0 }, difficulty: 3 },
    { title: r`Limite de $\frac{(\ln x)^2}{x}$`, prompt: r`Quelle est la limite $\lim_{x\to+\infty}\frac{(\ln x)^2}{x}$ ?`, type: "numeric", answer: { type: "numeric", value: 0 }, difficulty: 4 },
    { title: r`Coefficient dans le changement de variable`, prompt: r`En posant $t=x^2$, l'écriture $\frac{\ln x}{x^2}=c\frac{\ln t}{t}$ donne :`, type: "qcm", options: [r`$c=\frac14$`, r`$c=\frac12$`, r`$c=2$`, r`$c=4$`], answer: { type: "qcm", correct: [1] }, difficulty: 4 },
    { title: r`Cas $\alpha=\sqrt2$`, prompt: r`Peut-on appliquer le cas général avec $\alpha=\sqrt2$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 4 },
    { title: r`Limites et puissances quelconques`, prompt: r`Cocher les affirmations vraies sur les limites avec puissances.`, type: "multi", options: [r`$\lim_{x\to+\infty}\frac{\ln x}{x^{\sqrt2}}=0$`, r`pour $\alpha>0$, $\lim_{x\to+\infty}\frac{x^\alpha}{\ln x}=+\infty$`, r`pour $x>0$, $\ln(x^\alpha)=\alpha\ln x$`, r`pour tout $\alpha>0$, $\lim_{x\to+\infty}\frac{\ln x}{x^\alpha}=\frac1\alpha$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 4 },
    { title: r`Limite de $\frac{(\ln x)^3}{x}$`, prompt: r`Quelle est la limite $\lim_{x\to+\infty}\frac{(\ln x)^3}{x}$ ?`, type: "numeric", answer: { type: "numeric", value: 0 }, difficulty: 4 },
  ],
  "tle-logarithme-p4-s3": [
    { title: r`Limite de $x\ln x$ en $0^+$`, prompt: r`Quelle est la limite $\lim_{x\to0^+}x\ln x$ ?`, type: "numeric", answer: { type: "numeric", value: 0 }, difficulty: 1 },
    { title: r`Limite de $x^\alpha\ln x$ en $0^+$`, prompt: r`Pour tout réel $\alpha>0$, on a :`, type: "qcm", options: [r`$\lim_{x\to0^+}x^\alpha\ln x=+\infty$`, r`$\lim_{x\to0^+}x^\alpha\ln x=-\infty$`, r`$\lim_{x\to0^+}x^\alpha\ln x=0$`, r`$\lim_{x\to0^+}x^\alpha\ln x=1$`], answer: { type: "qcm", correct: [2] }, difficulty: 1 },
    { title: r`Limite de $x^2\ln x$ en $0^+$`, prompt: r`A-t-on $\lim_{x\to0^+}x^2\ln x=0$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 1 },
    { title: r`Limite de $x^5\ln x$ en $0^+$`, prompt: r`Quelle est la limite $\lim_{x\to0^+}x^5\ln x$ ?`, type: "numeric", answer: { type: "numeric", value: 0 }, difficulty: 1 },
    { title: r`Changement de variable du point 2`, prompt: r`Pour démontrer $\lim_{x\to0^+}x^\alpha\ln x=0$, on pose :`, type: "qcm", options: [r`$t=\frac1x$`, r`$t=\ln x$`, r`$t=x^\alpha$`, r`$t=1-x$`], answer: { type: "qcm", correct: [0] }, difficulty: 1 },
    { title: r`Limite de $x^{3/2}\ln x$ en $0^+$`, prompt: r`Quelle est la limite $\lim_{x\to0^+}x^{3/2}\ln x$ ?`, type: "numeric", answer: { type: "numeric", value: 0 }, difficulty: 2 },
    { title: r`Transformation avec $t=\frac1x$`, prompt: r`En posant $t=\frac1x$, l'expression $x^\alpha\ln x$ devient :`, type: "qcm", options: [r`$-\frac{\ln t}{t^\alpha}$`, r`$\frac{\ln t}{t^\alpha}$`, r`$-t^\alpha\ln t$`, r`$-\alpha\frac{\ln t}{t}$`], answer: { type: "qcm", correct: [0] }, difficulty: 2 },
    { title: r`Signe de $x^2\ln x$ sur $]0;1[$`, prompt: r`Pour $0<x<1$, le nombre $x^2\ln x$ est-il strictement négatif ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 2 },
    { title: r`Propriétés du point 2`, prompt: r`Cocher les affirmations vraies sur les limites en $0^+$.`, type: "multi", options: [r`pour tout $\alpha>0$, $\lim_{x\to0^+}x^\alpha\ln x=0$`, r`avec $t=\frac1x$, on a $x^\alpha\ln x=-\frac{\ln t}{t^\alpha}$`, r`$\lim_{x\to0^+}x^4\ln x=0$`, r`$\lim_{x\to0^+}\frac{\ln x}{x}=0$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 2 },
    { title: r`Limite de $x^{1/3}\ln x$ en $0^+$`, prompt: r`La limite $\lim_{x\to0^+}x^{1/3}\ln x$ vaut :`, type: "qcm", options: [r`$-\infty$`, r`$+\infty$`, r`$0$`, r`$\frac13$`], answer: { type: "qcm", correct: [2] }, difficulty: 2 },
    { title: r`Limite de $x\ln x+3$ en $0^+$`, prompt: r`Quelle est la limite $\lim_{x\to0^+}\left(x\ln x+3\right)$ ?`, type: "numeric", answer: { type: "numeric", value: 3 }, difficulty: 3 },
    { title: r`Limite de $\frac{\ln x}{x^2}$ en $0^+$`, prompt: r`La limite $\lim_{x\to0^+}\frac{\ln x}{x^2}$ vaut :`, type: "qcm", options: [r`$0$`, r`$+\infty$`, r`$1$`, r`$-\infty$`], answer: { type: "qcm", correct: [3] }, difficulty: 3 },
    { title: r`Limite de $\frac{\ln x}{x}$ en $0^+$`, prompt: r`A-t-on $\lim_{x\to0^+}\frac{\ln x}{x}=0$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["non"] }, difficulty: 3 },
    { title: r`Limites en $0^+$ et signe`, prompt: r`Cocher les affirmations vraies sur les limites en $0^+$.`, type: "multi", options: [r`$\lim_{x\to0^+}x^3\ln x=0$`, r`pour $0<x<1$, $x^2\ln x<0$`, r`$\lim_{x\to0^+}\frac{\ln x}{x}=-\infty$`, r`$\lim_{x\to0^+}\frac{\ln x}{x^2}=+\infty$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 3 },
    { title: r`Limite de $4+x^2\ln x$ en $0^+$`, prompt: r`Quelle est la limite $\lim_{x\to0^+}\left(4+x^2\ln x\right)$ ?`, type: "numeric", answer: { type: "numeric", value: 4 }, difficulty: 3 },
    { title: r`Limite de $x\ln(x^2)$ en $0^+$`, prompt: r`Quelle est la limite $\lim_{x\to0^+}x\ln(x^2)$ ?`, type: "numeric", answer: { type: "numeric", value: 0 }, difficulty: 4 },
    { title: r`Quelle limite vaut $-\infty$ en $0^+$ ?`, prompt: r`Parmi les limites suivantes en $0^+$, laquelle vaut $-\infty$ ?`, type: "qcm", options: [r`$\lim_{x\to0^+}x\ln x$`, r`$\lim_{x\to0^+}x^2\ln x$`, r`$\lim_{x\to0^+}\frac{\ln x}{x}$`, r`$\lim_{x\to0^+}x^{1/2}\ln x$`], answer: { type: "qcm", correct: [2] }, difficulty: 4 },
    { title: r`Limite de $\sqrt x\ln x$ en $0^+$`, prompt: r`A-t-on $\lim_{x\to0^+}\sqrt x\ln x=0$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 4 },
    { title: r`Synthèse sur les limites en $0^+$`, prompt: r`Cocher les affirmations vraies sur les limites en $0^+$.`, type: "multi", options: [r`$\lim_{x\to0^+}x\ln x=0$`, r`$\lim_{x\to0^+}\frac{\ln x}{x}=-\infty$`, r`$\lim_{x\to0^+}x^2\ln x=0$`, r`$\lim_{x\to0^+}\frac{\ln x}{x}=0$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 4 },
    { title: r`Limite de $x^2\ln(x^2)$ en $0^+$`, prompt: r`Quelle est la limite $\lim_{x\to0^+}x^2\ln(x^2)$ ?`, type: "numeric", answer: { type: "numeric", value: 0 }, difficulty: 4 },
  ],
  "tle-logarithme-p4-s4": [
    { title: r`Limite de $\frac{(\ln x)^2}{x}$`, prompt: r`Quelle est la limite $\lim_{x\to+\infty}\frac{(\ln x)^2}{x}$ ?`, type: "numeric", answer: { type: "numeric", value: 0 }, difficulty: 1 },
    { title: r`Limite de $\frac{(\ln x)^n}{x}$`, prompt: r`Pour tout entier $n\ge1$, on a :`, type: "qcm", options: [r`$\lim_{x\to+\infty}\frac{(\ln x)^n}{x}=0$`, r`$\lim_{x\to+\infty}\frac{(\ln x)^n}{x}=+\infty$`, r`$\lim_{x\to+\infty}\frac{(\ln x)^n}{x}=1$`, r`$\lim_{x\to+\infty}\frac{(\ln x)^n}{x}=-\infty$`], answer: { type: "qcm", correct: [0] }, difficulty: 1 },
    { title: r`Limite de $\frac{(\ln x)^3}{x}$`, prompt: r`A-t-on $\lim_{x\to+\infty}\frac{(\ln x)^3}{x}=0$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 1 },
    { title: r`Limite de $\frac{(\ln x)^4}{x}$`, prompt: r`Quelle est la limite $\lim_{x\to+\infty}\frac{(\ln x)^4}{x}$ ?`, type: "numeric", answer: { type: "numeric", value: 0 }, difficulty: 1 },
    { title: r`Logarithme de $x=u^n$`, prompt: r`Si $x=u^n$ avec $u>1$ et $n\ge1$, alors $\ln x$ est égal à :`, type: "qcm", options: [r`$\frac{\ln u}{n}$`, r`$(\ln u)^n$`, r`$n\ln u$`, r`$n+\ln u$`], answer: { type: "qcm", correct: [2] }, difficulty: 1 },
    { title: r`Limite de $\frac{(\ln x)^5}{x}$`, prompt: r`Quelle est la limite $\lim_{x\to+\infty}\frac{(\ln x)^5}{x}$ ?`, type: "numeric", answer: { type: "numeric", value: 0 }, difficulty: 2 },
    { title: r`Changement de variable du point 3`, prompt: r`Pour $u=x^{1/n}$, l'expression $\frac{(\ln x)^n}{x}$ devient :`, type: "qcm", options: [r`$\frac{n\ln u}{u}$`, r`$n^n\left(\frac{\ln u}{u}\right)^n$`, r`$\left(\frac{\ln u}{u}\right)^n$`, r`$\frac{(\ln u)^n}{u}$`], answer: { type: "qcm", correct: [1] }, difficulty: 2 },
    { title: r`Relation $\ln x=n\ln u$`, prompt: r`Pour $x>1$, $n\ge1$ et $u=x^{1/n}$, a-t-on $\ln x=n\ln u$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 2 },
    { title: r`Propriétés du point 3`, prompt: r`Cocher les affirmations vraies sur le point 3 du théorème.`, type: "multi", options: [r`pour tout entier $n\ge1$, $\lim_{x\to+\infty}\frac{(\ln x)^n}{x}=0$`, r`en posant $u=x^{1/n}$, on a $u\to+\infty$`, r`on a $\ln x=n\ln u$`, r`pour tout entier $n\ge1$, $\lim_{x\to+\infty}\frac{(\ln x)^n}{x}=+\infty$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 2 },
    { title: r`Limite de $\frac{(\ln x)^3}{x}$`, prompt: r`La limite $\lim_{x\to+\infty}\frac{(\ln x)^3}{x}$ vaut :`, type: "qcm", options: [r`$+\infty$`, r`$0$`, r`$3$`, r`$1$`], answer: { type: "qcm", correct: [1] }, difficulty: 2 },
    { title: r`Limite de $\frac{(\ln x)^2}{x}+2$`, prompt: r`Quelle est la limite $\lim_{x\to+\infty}\left(\frac{(\ln x)^2}{x}+2\right)$ ?`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 3 },
    { title: r`Cas $n=2$ avec $u=\sqrt x$`, prompt: r`Pour $u=\sqrt x$, l'expression $\frac{(\ln x)^2}{x}$ s'écrit :`, type: "qcm", options: [r`$4\left(\frac{\ln u}{u}\right)^2$`, r`$2\left(\frac{\ln u}{u}\right)^2$`, r`$\left(\frac{\ln u}{u}\right)^2$`, r`$\frac{4\ln u}{u}$`], answer: { type: "qcm", correct: [0] }, difficulty: 3 },
    { title: r`Point 3 pour $n=10$`, prompt: r`A-t-on $\lim_{x\to+\infty}\frac{(\ln x)^{10}}{x}=0$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 3 },
    { title: r`Démonstration du point 3`, prompt: r`Cocher les affirmations vraies sur la démonstration du point 3.`, type: "multi", options: [r`pour tout entier $n\ge1$, $\frac{(\ln x)^n}{x}\to0$ en $+\infty$`, r`pour $n=2$ et $u=\sqrt x$, on a $\frac{(\ln x)^2}{x}=4\left(\frac{\ln u}{u}\right)^2$`, r`comme $\frac{\ln u}{u}\to0$, on obtient $n^n\left(\frac{\ln u}{u}\right)^n\to0$`, r`la limite du quotient vaut $n^n$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 3 },
    { title: r`Limite de $\frac{(\ln x)^6}{x}$`, prompt: r`Quelle est la limite $\lim_{x\to+\infty}\frac{(\ln x)^6}{x}$ ?`, type: "numeric", answer: { type: "numeric", value: 0 }, difficulty: 3 },
    { title: r`Limite de $\frac{(\ln x)^3}{x}+1$`, prompt: r`Quelle est la limite $\lim_{x\to+\infty}\left(\frac{(\ln x)^3}{x}+1\right)$ ?`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 4 },
    { title: r`Forme transformée du point 3`, prompt: r`Pour $u=x^{1/n}$, quelle écriture permet de conclure $\frac{(\ln x)^n}{x}\to0$ ?`, type: "qcm", options: [r`$\frac{\ln u}{u}$`, r`$n\frac{\ln u}{u}$`, r`$\frac{1}{n}\left(\frac{\ln u}{u}\right)^n$`, r`$n^n\left(\frac{\ln u}{u}\right)^n$`], answer: { type: "qcm", correct: [3] }, difficulty: 4 },
    { title: r`Limite de $\frac{(\ln x)^2}{x}$ : conclusion`, prompt: r`La limite $\lim_{x\to+\infty}\frac{(\ln x)^2}{x}$ est-elle nulle ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 4 },
    { title: r`Synthèse sur le point 3`, prompt: r`Cocher les affirmations vraies sur les limites de puissances du logarithme.`, type: "multi", options: [r`$\lim_{x\to+\infty}\frac{(\ln x)^3}{x}=0$`, r`$\frac{(\ln x)^2}{x}=\left(\frac{\ln x}{\sqrt x}\right)^2$`, r`si $u=x^{1/3}$, alors $u\to+\infty$ quand $x\to+\infty$`, r`pour $n$ assez grand, $\frac{(\ln x)^n}{x}\to+\infty$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 4 },
    { title: r`Limite de $\frac{(\ln x)^2}{x}+5$`, prompt: r`Quelle est la limite $\lim_{x\to+\infty}\left(\frac{(\ln x)^2}{x}+5\right)$ ?`, type: "numeric", answer: { type: "numeric", value: 5 }, difficulty: 4 },
  ],
  "tle-logarithme-p4-s5": [
    { title: r`Limite de $\frac{\ln x}{x}$ en $+\infty$`, prompt: r`Quelle est la limite $\lim_{x\to+\infty}\frac{\ln x}{x}$ ?`, type: "numeric", answer: { type: "numeric", value: 0 }, difficulty: 1 },
    { title: r`Limite de $\frac{x}{\ln x}$ en $+\infty$`, prompt: r`La limite $\lim_{x\to+\infty}\frac{x}{\ln x}$ vaut :`, type: "qcm", options: [r`$0$`, r`$1$`, r`$+\infty$`, r`$-\infty$`], answer: { type: "qcm", correct: [2] }, difficulty: 1 },
    { title: r`Limite de $\frac{\ln x}{x}$ en $0^+$`, prompt: r`A-t-on $\lim_{x\to0^+}\frac{\ln x}{x}=-\infty$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 1 },
    { title: r`Limite de $\frac{\ln x}{x^2}$ en $+\infty$`, prompt: r`Quelle est la limite $\lim_{x\to+\infty}\frac{\ln x}{x^2}$ ?`, type: "numeric", answer: { type: "numeric", value: 0 }, difficulty: 1 },
    { title: r`Limite de $\frac{\ln x}{x}$ en $0^+$`, prompt: r`La limite $\lim_{x\to0^+}\frac{\ln x}{x}$ vaut :`, type: "qcm", options: [r`$0$`, r`$-\infty$`, r`$+\infty$`, r`$1$`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Limite de $\frac{5\ln x}{x}$ en $+\infty$`, prompt: r`Quelle est la limite $\lim_{x\to+\infty}\frac{5\ln x}{x}$ ?`, type: "numeric", answer: { type: "numeric", value: 0 }, difficulty: 2 },
    { title: r`Point 4 en $0^+$`, prompt: r`Laquelle de ces limites vaut $-\infty$ ?`, type: "qcm", options: [r`$\lim_{x\to0^+}\frac{\ln x}{x}=-\infty$`, r`$\lim_{x\to0^+}\frac{\ln x}{x}=+\infty$`, r`$\lim_{x\to0^+}\frac{\ln x}{x}=0$`, r`$\lim_{x\to0^+}\frac{\ln x}{x}=1$`], answer: { type: "qcm", correct: [0] }, difficulty: 2 },
    { title: r`Limite de $\frac{x}{\ln x}$ en $+\infty$`, prompt: r`A-t-on $\lim_{x\to+\infty}\frac{x}{\ln x}=+\infty$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 2 },
    { title: r`Limites du point 4`, prompt: r`Cocher les affirmations vraies sur les limites du point 4.`, type: "multi", options: [r`$\lim_{x\to+\infty}\frac{x}{\ln x}=+\infty$`, r`$\lim_{x\to0^+}\frac{\ln x}{x}=-\infty$`, r`$\lim_{x\to+\infty}\frac{\ln x}{x}=0$`, r`$\lim_{x\to0^+}\frac{\ln x}{x}=0$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 2 },
    { title: r`Limite de $\frac{\ln x}{x}$ en $+\infty$`, prompt: r`La limite $\lim_{x\to+\infty}\frac{\ln x}{x}$ vaut :`, type: "qcm", options: [r`$+\infty$`, r`$-\infty$`, r`$1$`, r`$0$`], answer: { type: "qcm", correct: [3] }, difficulty: 2 },
    { title: r`Limite de $\frac{\ln x}{2x}$ en $+\infty$`, prompt: r`Quelle est la limite $\lim_{x\to+\infty}\frac{\ln x}{2x}$ ?`, type: "numeric", answer: { type: "numeric", value: 0 }, difficulty: 3 },
    { title: r`Origine de la limite de $\frac{x}{\ln x}$`, prompt: r`La limite $\lim_{x\to+\infty}\frac{x}{\ln x}=+\infty$ s'obtient :`, type: "qcm", options: [r`en prenant l'inverse de $\frac{\ln x}{x}$, qui tend vers $0$ par valeurs positives`, r`en prenant l'inverse de $\frac{\ln x}{x}$, qui tend vers $0$ par valeurs négatives`, r`en remplaçant $x$ par $0$`, r`en utilisant $\ln x\to-\infty$ en $+\infty$`], answer: { type: "qcm", correct: [0] }, difficulty: 3 },
    { title: r`Signe de $\frac{\ln x}{x}$ en $0^+$`, prompt: r`A-t-on $\lim_{x\to0^+}\frac{\ln x}{x}=+\infty$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["non"] }, difficulty: 3 },
    { title: r`Justification des limites du point 4`, prompt: r`Cocher les affirmations vraies expliquant le point 4.`, type: "multi", options: [r`$\lim_{x\to+\infty}\frac{x}{\ln x}=+\infty$ et $\lim_{x\to0^+}\frac{\ln x}{x}=-\infty$`, r`pour $x>0$, $\frac{x}{\ln x}$ est l'inverse de $\frac{\ln x}{x}$`, r`quand $x\to0^+$, $\ln x\to-\infty$ et $x\to0^+$, donc $\frac{\ln x}{x}\to-\infty$`, r`comme $\frac{\ln x}{x}\to0$ en $+\infty$, son inverse $\frac{x}{\ln x}$ tend aussi vers $0$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 3 },
    { title: r`Limite de $\frac{\ln x}{4x}+7$ en $+\infty$`, prompt: r`Quelle est la limite $\lim_{x\to+\infty}\left(\frac{\ln x}{4x}+7\right)$ ?`, type: "numeric", answer: { type: "numeric", value: 7 }, difficulty: 3 },
    { title: r`Limite de $\frac{x+\ln x}{x}$ en $+\infty$`, prompt: r`Quelle est la limite $\lim_{x\to+\infty}\frac{x+\ln x}{x}$ ?`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 4 },
    { title: r`Quelle limite vaut $-\infty$ ?`, prompt: r`Parmi les limites suivantes, laquelle vaut $-\infty$ ?`, type: "qcm", options: [r`$\lim_{x\to0^+}x\ln x$`, r`$\lim_{x\to0^+}x^2\ln x$`, r`$\lim_{x\to0^+}\frac{\ln x}{x}$`, r`$\lim_{x\to+\infty}\frac{\ln x}{x}$`], answer: { type: "qcm", correct: [2] }, difficulty: 4 },
    { title: r`Limite de $\frac{\ln x}{x^2}$ en $0^+$`, prompt: r`A-t-on $\lim_{x\to0^+}\frac{\ln x}{x^2}=-\infty$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 4 },
    { title: r`Synthèse sur les deux bornes`, prompt: r`Cocher les affirmations vraies sur les quotients avec $\ln x$.`, type: "multi", options: [r`$\lim_{x\to+\infty}\frac{x}{\ln x}=+\infty$`, r`$\lim_{x\to0^+}\frac{\ln x}{x}=-\infty$`, r`$\lim_{x\to+\infty}\frac{\ln x}{x}=0$`, r`$\lim_{x\to0^+}\frac{\ln x}{x^2}=+\infty$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 4 },
    { title: r`Limite de $\frac{\ln x}{x}+\frac{\ln x}{x^2}$ en $+\infty$`, prompt: r`Quelle est la limite $\lim_{x\to+\infty}\left(\frac{\ln x}{x}+\frac{\ln x}{x^2}\right)$ ?`, type: "numeric", answer: { type: "numeric", value: 0 }, difficulty: 4 },
  ],
  "tle-logarithme-p4-s6": [
    { title: r`Limite de $\frac{x}{e^x}$`, prompt: r`Quelle est la limite $\lim_{x\to+\infty}\frac{x}{e^x}$ ?`, type: "numeric", answer: { type: "numeric", value: 0 }, difficulty: 1 },
    { title: r`Hiérarchie des croissances`, prompt: r`Pour $\alpha>0$ et $n\in\mathbb{N}^*$, la hiérarchie des croissances en $+\infty$ s'écrit :`, type: "qcm", options: [r`$e^x\ll x^\alpha\ll\ln x$`, r`$\ln x\ll x^\alpha\ll e^x$`, r`$x^\alpha\ll\ln x\ll e^x$`, r`$\ln x\ll e^x\ll x^\alpha$`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Limite de $\frac{x^2}{e^x}$`, prompt: r`A-t-on $\lim_{x\to+\infty}\frac{x^2}{e^x}=0$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 1 },
    { title: r`Limite de $\frac{x^3}{e^x}$`, prompt: r`Quelle est la limite $\lim_{x\to+\infty}\frac{x^3}{e^x}$ ?`, type: "numeric", answer: { type: "numeric", value: 0 }, difficulty: 1 },
    { title: r`Comparaison des croissances`, prompt: r`Parmi les fonctions suivantes, laquelle croît le plus vite quand $x\to+\infty$ ?`, type: "qcm", options: [r`$x\mapsto\ln x$`, r`$x\mapsto x^2$`, r`$x\mapsto e^x$`, r`$x\mapsto\sqrt x$`], answer: { type: "qcm", correct: [2] }, difficulty: 1 },
    { title: r`Limite de $\frac{(\ln x)^2}{e^x}$`, prompt: r`Quelle est la limite $\lim_{x\to+\infty}\frac{(\ln x)^2}{e^x}$ ?`, type: "numeric", answer: { type: "numeric", value: 0 }, difficulty: 2 },
    { title: r`Méthode pour $\frac{(\ln x)^2}{x}$`, prompt: r`Pour $x>1$, l'écriture $\frac{(\ln x)^2}{x}$ qui permet de conclure est :`, type: "qcm", options: [r`$\left(\frac{\ln x}{\sqrt x}\right)^2$`, r`$\frac{\ln x}{\sqrt x}$`, r`$\left(\frac{\ln x}{x}\right)^2$`, r`$\frac{(\ln x)^2}{\sqrt x}$`], answer: { type: "qcm", correct: [0] }, difficulty: 2 },
    { title: r`Limite de $\frac{(\ln x)^2}{x}$`, prompt: r`A-t-on $\lim_{x\to+\infty}\frac{(\ln x)^2}{x}=0$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 2 },
    { title: r`Hiérarchie $\ln$, puissances, exponentielle`, prompt: r`Cocher les affirmations vraies sur la hiérarchie des croissances en $+\infty$.`, type: "multi", options: [r`pour tout entier $n\ge1$, $\lim_{x\to+\infty}\frac{x^n}{e^x}=0$`, r`pour tout réel $\alpha>0$, $\lim_{x\to+\infty}\frac{\ln x}{x^\alpha}=0$`, r`$\lim_{x\to+\infty}\frac{e^x}{x}=+\infty$`, r`$\lim_{x\to+\infty}\frac{e^x}{\ln x}=0$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 2 },
    { title: r`Limite de $\frac{(\ln x)^3}{e^x}$`, prompt: r`La limite $\lim_{x\to+\infty}\frac{(\ln x)^3}{e^x}$ vaut :`, type: "qcm", options: [r`$+\infty$`, r`$0$`, r`$-\infty$`, r`$3$`], answer: { type: "qcm", correct: [1] }, difficulty: 2 },
    { title: r`Limite de $\frac{x^2+\ln x}{x^2}$`, prompt: r`Quelle est la limite $\lim_{x\to+\infty}\frac{x^2+\ln x}{x^2}$ ?`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 3 },
    { title: r`Factorisation de $x-\ln x$`, prompt: r`En écrivant $x-\ln x=x\left(1-\frac{\ln x}{x}\right)$, on obtient en $+\infty$ :`, type: "qcm", options: [r`$0$`, r`$-\infty$`, r`$1$`, r`$+\infty$`], answer: { type: "qcm", correct: [3] }, difficulty: 3 },
    { title: r`Limite de $\frac{x^2}{e^x}$`, prompt: r`A-t-on $\lim_{x\to+\infty}\frac{x^2}{e^x}=+\infty$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["non"] }, difficulty: 3 },
    { title: r`Exemples de hiérarchie`, prompt: r`Cocher les limites nulles en $+\infty$.`, type: "multi", options: [r`$\lim_{x\to+\infty}\frac{(\ln x)^2}{x}=0$`, r`$\lim_{x\to+\infty}(x-\ln x)=+\infty$`, r`$\lim_{x\to+\infty}\frac{\ln x}{x^2+1}=0$`, r`$\lim_{x\to+\infty}\frac{(\ln x)^2}{e^x}=+\infty$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 3 },
    { title: r`Limite de $\frac{\ln x}{x^2+1}$`, prompt: r`Quelle est la limite $\lim_{x\to+\infty}\frac{\ln x}{x^2+1}$ ?`, type: "numeric", answer: { type: "numeric", value: 0 }, difficulty: 3 },
    { title: r`Limite de $\frac{(\ln x)^2}{x}+\frac{x}{e^x}$`, prompt: r`Quelle est la limite $\lim_{x\to+\infty}\left(\frac{(\ln x)^2}{x}+\frac{x}{e^x}\right)$ ?`, type: "numeric", answer: { type: "numeric", value: 0 }, difficulty: 4 },
    { title: r`Quelle limite est nulle en $+\infty$ ?`, prompt: r`Parmi les limites suivantes en $+\infty$, laquelle vaut $0$ ?`, type: "qcm", options: [r`$\lim_{x\to+\infty}\frac{e^x}{x}=0$`, r`$\lim_{x\to+\infty}(x-\ln x)=0$`, r`$\lim_{x\to+\infty}\frac{(\ln x)^2}{e^x}=0$`, r`$\lim_{x\to+\infty}\frac{x^2}{e^x}=+\infty$`], answer: { type: "qcm", correct: [2] }, difficulty: 4 },
    { title: r`Limite de $\frac{(\ln x)^3}{e^x}$`, prompt: r`A-t-on $\lim_{x\to+\infty}\frac{(\ln x)^3}{e^x}=0$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 4 },
    { title: r`Synthèse sur la hiérarchie en $+\infty$`, prompt: r`Cocher les affirmations vraies sur les croissances comparées en $+\infty$.`, type: "multi", options: [r`$\lim_{x\to+\infty}\frac{(\ln x)^2}{e^x}=0$`, r`$\lim_{x\to+\infty}\frac{x^4}{e^x}=0$`, r`$\lim_{x\to+\infty}(x-\ln x)=+\infty$`, r`$\lim_{x\to+\infty}\frac{e^x}{\ln x}=0$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 4 },
    { title: r`Limite de $\frac{(\ln x)^3}{e^x}+2$`, prompt: r`Quelle est la limite $\lim_{x\to+\infty}\left(\frac{(\ln x)^3}{e^x}+2\right)$ ?`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 4 },
  ],
  "tle-logarithme-p4-s7": [
    { title: r`Limite de $\frac{\ln x}{x-1}$ en $1$`, prompt: r`Quelle est la limite $\lim_{x\to1}\frac{\ln x}{x-1}$ ?`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 1 },
    { title: r`Limite de $\frac{\ln(1+x)}{x}$ en $0$`, prompt: r`La limite $\lim_{x\to0}\frac{\ln(1+x)}{x}$ vaut :`, type: "qcm", options: [r`$0$`, r`$1$`, r`$e$`, r`$+\infty$`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Limite de $\frac{\ln(1+x)}{x}$ en $0$`, prompt: r`A-t-on $\lim_{x\to0}\frac{\ln(1+x)}{x}=1$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 1 },
    { title: r`Nombre dérivé de $\ln$ en $1$`, prompt: r`Quelle est la valeur de $(\ln)'(1)$ ?`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 1 },
    { title: r`Limite de $\frac{\ln x}{x-1}$ en $1$`, prompt: r`La limite $\lim_{x\to1}\frac{\ln x}{x-1}$ vaut :`, type: "qcm", options: [r`$1$`, r`$0$`, r`$+\infty$`, r`$e$`], answer: { type: "qcm", correct: [0] }, difficulty: 1 },
    { title: r`Limite de $\frac{\ln(1+2x)}{x}$ en $0$`, prompt: r`Quelle est la limite $\lim_{x\to0}\frac{\ln(1+2x)}{x}$ ?`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 2 },
    { title: r`Approximation de $\ln(1+x)$`, prompt: r`Pour $x$ voisin de $0$, on a $\ln(1+x)\approx$ :`, type: "qcm", options: [r`$x$`, r`$x-1$`, r`$e^x$`, r`$1$`], answer: { type: "qcm", correct: [0] }, difficulty: 2 },
    { title: r`Approximation affine en $0$`, prompt: r`Pour $x$ voisin de $0$, a-t-on $\ln(1+x)\approx x$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 2 },
    { title: r`Les deux limites fines`, prompt: r`Cocher les affirmations vraies sur les limites fines.`, type: "multi", options: [r`$\lim_{x\to1}\frac{\ln x}{x-1}=1$`, r`$\lim_{x\to0}\frac{\ln(1+x)}{x}=1$`, r`pour $x$ voisin de $1$, $\ln x\approx x-1$`, r`$\lim_{x\to0}\frac{\ln(1+x)}{x}=0$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 2 },
    { title: r`Taux d'accroissement de $\ln$`, prompt: r`Le taux d'accroissement de la fonction $\ln$ entre $1$ et $x$ est :`, type: "qcm", options: [r`$\ln x-x+1$`, r`$\frac{\ln x}{x}$`, r`$\frac{\ln x}{x-1}$`, r`$\frac{x-1}{\ln x}$`], answer: { type: "qcm", correct: [2] }, difficulty: 2 },
    { title: r`Limite de $\frac{\ln(1+3x)}{x}$ en $0$`, prompt: r`Quelle est la limite $\lim_{x\to0}\frac{\ln(1+3x)}{x}$ ?`, type: "numeric", answer: { type: "numeric", value: 3 }, difficulty: 3 },
    { title: r`Changement de variable $t=1+x$`, prompt: r`En posant $t=1+x$, l'expression $\frac{\ln(1+x)}{x}$ devient :`, type: "qcm", options: [r`$\frac{\ln t}{t-1}$`, r`$\frac{\ln t}{t}$`, r`$\frac{\ln(t-1)}{t}$`, r`$\frac{t-1}{\ln t}$`], answer: { type: "qcm", correct: [0] }, difficulty: 3 },
    { title: r`Limite de $\frac{\ln x}{x-1}$ en $1$`, prompt: r`A-t-on $\lim_{x\to1}\frac{\ln x}{x-1}=0$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["non"] }, difficulty: 3 },
    { title: r`Justification des limites fines`, prompt: r`Cocher les affirmations vraies expliquant les limites fines.`, type: "multi", options: [r`$\lim_{x\to1}\frac{\ln x}{x-1}=1$ car c'est le taux d'accroissement de $\ln$ entre $1$ et $x$, et $(\ln)'(1)=1$`, r`en posant $t=1+x$, on a $\frac{\ln(1+x)}{x}=\frac{\ln t}{t-1}$ et $t\to1$`, r`pour $x$ voisin de $0$, $\ln(1+x)\approx x$`, r`$\lim_{x\to0}\frac{\ln(1+x)}{x}$ est le nombre dérivé de $\ln$ en $0$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 3 },
    { title: r`Limite de $\frac{\ln(1+x)}{2x}$ en $0$`, prompt: r`Quelle est la limite $\lim_{x\to0}\frac{\ln(1+x)}{2x}$ ?`, type: "numeric", answer: { type: "numeric", value: 0.5 }, difficulty: 3 },
    { title: r`Limite de $\frac{\ln(1+4x)}{2x}$ en $0$`, prompt: r`Quelle est la limite $\lim_{x\to0}\frac{\ln(1+4x)}{2x}$ ?`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 4 },
    { title: r`Synthèse sur les limites fines`, prompt: r`Laquelle de ces affirmations est vraie ?`, type: "qcm", options: [r`$\lim_{x\to1}\frac{\ln x}{x-1}=0$`, r`$\lim_{x\to0}\frac{\ln(1+x)}{x}=0$`, r`$\lim_{x\to1}\frac{\ln x}{x-1}=1$ et $\lim_{x\to0}\frac{\ln(1+x)}{x}=1$`, r`$\lim_{x\to1}\frac{\ln x}{x-1}=+\infty$`], answer: { type: "qcm", correct: [2] }, difficulty: 4 },
    { title: r`Nombre dérivé de $\ln$ en $0$`, prompt: r`Peut-on écrire $\lim_{x\to0}\frac{\ln(1+x)}{x}$ comme le nombre dérivé de $\ln$ en $0$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["non"] }, difficulty: 4 },
    { title: r`Limites fines et approximations`, prompt: r`Cocher les affirmations vraies sur les limites fines et les approximations.`, type: "multi", options: [r`$\lim_{x\to0}\frac{\ln(1+x)}{x}=1$`, r`$\lim_{x\to0}\frac{\ln(1+5x)}{x}=5$`, r`pour $x$ voisin de $1$, $\ln x\approx x-1$`, r`$\lim_{x\to0}\frac{\ln(1+x)}{x}$ est le nombre dérivé de $\ln$ en $0$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 4 },
    { title: r`Limite de $\frac{\ln(x^2)}{x-1}$ en $1$`, prompt: r`Quelle est la limite $\lim_{x\to1}\frac{\ln(x^2)}{x-1}$ ?`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 4 },
  ],
  "tle-logarithme-p5-s0": [
    { title: r`Dérivée de $\ln(3x+2)$`, prompt: r`Soit $f(x)=\ln(3x+2)$ sur $I=\left]-\dfrac23,+\infty\right[$. Donner l'expression de $f'(x)$.`, type: "expression", answer: { type: "expression", expected: "3/(3*x+2)", variable: "x" }, difficulty: 1 },
    { title: r`Formule de dérivation de $\ln(u)$`, prompt: r`Soit $u$ une fonction dérivable et strictement positive sur un intervalle $I$. Quelle est la dérivée de la fonction $\ln(u)$ sur $I$ ?`, type: "qcm", options: [r`$\dfrac{u'}{u^2}$`, r`$\dfrac{1}{u}$`, r`$\dfrac{u'}{u}$`, r`$\dfrac{u''}{u}$`], answer: { type: "qcm", correct: [2] }, difficulty: 1 },
    { title: r`Dérivée de $\ln(x^2+1)$ en $2$`, prompt: r`Soit $f(x)=\ln(x^2+1)$ sur $\mathbb{R}$. Que vaut $f'(2)$ ?`, type: "numeric", answer: { type: "numeric", value: 0.8 }, difficulty: 1 },
    { title: r`Dérivée de $\ln(x^2+4)$`, prompt: r`Soit $f(x)=\ln(x^2+4)$ sur $\mathbb{R}$. Donner l'expression de $f'(x)$.`, type: "expression", answer: { type: "expression", expected: "2*x/(x^2+4)", variable: "x" }, difficulty: 1 },
    { title: r`Domaine de dérivabilité de $\ln(x^2-1)$`, prompt: r`La fonction $f(x)=\ln(x^2-1)$ est dérivable sur lequel de ces ensembles ?`, type: "qcm", options: [r`$[-1,1]$`, r`$]-\infty,-1[\cup]1,+\infty[$`, r`$\mathbb{R}$`, r`$\mathbb{R}\setminus\{-1,1\}$`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Dérivée de $\ln(x^2-4x+5)$`, prompt: r`Soit $f(x)=\ln(x^2-4x+5)$. Justifier que $f$ est dérivable sur $\mathbb{R}$ et donner $f'(x)$.`, type: "expression", answer: { type: "expression", expected: "(2*x-4)/(x^2-4*x+5)", variable: "x" }, difficulty: 2 },
    { title: r`Dérivée de $\ln(x+\sqrt{x^2+1})$`, prompt: r`Soit $f(x)=\ln\left(x+\sqrt{x^2+1}\right)$ sur $\mathbb{R}$. Donner l'expression de $f'(x)$.`, type: "expression", answer: { type: "expression", expected: "1/sqrt(x^2+1)", variable: "x" }, difficulty: 2 },
    { title: r`Dérivée de $\ln(\sin x)$ en $\frac{\pi}{4}$`, prompt: r`Soit $f(x)=\ln(\sin x)$ sur $\left]0,\pi\right[$. Que vaut $f'\left(\dfrac{\pi}{4}\right)$ ?`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 2 },
    { title: r`Dérivée de $\ln(2x+1)$`, prompt: r`Soit $f(x)=\ln(2x+1)$ sur $\left]-\dfrac12,+\infty\right[$. Laquelle de ces expressions est $f'(x)$ ?`, type: "qcm", options: [r`$\dfrac{2}{2x+1}$`, r`$\dfrac{1}{2x+1}$`, r`$\dfrac{2x}{2x+1}$`, r`$\dfrac{1}{2(2x+1)}$`], answer: { type: "qcm", correct: [0] }, difficulty: 2 },
    { title: r`Fonctions de la forme $\ln(u)$`, prompt: r`Dans chacun des cas suivants, la fonction est-elle dérivable sur l'ensemble indiqué ?`, type: "multi", options: [r`$x\mapsto \ln(x^2+1)$ sur $\mathbb{R}$`, r`$x\mapsto \ln(x^2-4)$ sur $[-2,2]$`, r`$x\mapsto \ln(\sin x)$ sur $]0,\pi[$`, r`$x\mapsto \ln(-x)$ sur $]0,+\infty[$`], answer: { type: "multi", correct: [0, 2] }, difficulty: 2 },
    { title: r`Dérivée de $\ln(\ln x)$`, prompt: r`Soit $f(x)=\ln(\ln x)$ sur $]1,+\infty[$. Donner l'expression de $f'(x)$.`, type: "expression", answer: { type: "expression", expected: "1/(x*ln(x))", variable: "x" }, difficulty: 3 },
    { title: r`Dérivée de $\ln(x^2+x+1)$ en $1$`, prompt: r`Soit $f(x)=\ln(x^2+x+1)$ sur $\mathbb{R}$. Que vaut $f'(1)$ ?`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 3 },
    { title: r`Dérivée de $\ln\left(\dfrac{x+1}{x-1}\right)$`, prompt: r`Soit $f(x)=\ln\left(\dfrac{x+1}{x-1}\right)$ sur $]1,+\infty[$. Laquelle de ces expressions est $f'(x)$ ?`, type: "qcm", options: [r`$\dfrac{2}{1-x^2}$`, r`$\dfrac{1}{x^2-1}$`, r`$\dfrac{2}{x^2-1}$`, r`$\dfrac{-1}{x^2-1}$`], answer: { type: "qcm", correct: [0] }, difficulty: 3 },
    { title: r`Propriétés de la dérivée de $\ln(u)$`, prompt: r`Lesquelles de ces affirmations sont vraies ?`, type: "multi", options: [r`Si $u$ est dérivable et strictement positive sur $I$, alors $(\ln u)'=\dfrac{u'}{u}$ sur $I$.`, r`Si $u$ est dérivable et ne s'annule pas sur $I$, alors $(\ln u)'=\dfrac{u'}{u}$ sur $I$.`, r`Si $u(x)=x^2+1$, alors $(\ln u)'=\dfrac{2x}{x^2+1}$ sur $\mathbb{R}$.`, r`La dérivée de $\ln u$ est toujours définie sur le même ensemble que $u$ dès que $u$ est dérivable.`], answer: { type: "multi", correct: [0, 2] }, difficulty: 3 },
    { title: r`Dérivée de $\ln(x^3)-3\ln x$ en $2$`, prompt: r`Soit $f(x)=\ln(x^3)-3\ln x$ sur $]0,+\infty[$. Que vaut $f'(2)$ ?`, type: "numeric", answer: { type: "numeric", value: 0 }, difficulty: 3 },
    { title: r`Dérivée de $\ln\left(\dfrac{\sqrt{x^2+1}-x}{\sqrt{x^2+1}+x}\right)$`, prompt: r`Soit $f(x)=\ln\left(\dfrac{\sqrt{x^2+1}-x}{\sqrt{x^2+1}+x}\right)$ sur $\mathbb{R}$. Donner l'expression de $f'(x)$.`, type: "expression", answer: { type: "expression", expected: "-2/sqrt(x^2+1)", variable: "x" }, difficulty: 4 },
    { title: r`Tangente parallèle à $y=x$`, prompt: r`Soit $f(x)=\ln(x^2+1)$ sur $\mathbb{R}$. Pour quel réel $a$ la tangente à la courbe de $f$ au point d'abscisse $a$ est-elle parallèle à la droite d'équation $y=x$ ?`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 4 },
    { title: r`Dérivée de $\ln(x(x+1))$`, prompt: r`Soit $f(x)=\ln(x(x+1))$ sur $]0,+\infty[$. Laquelle de ces expressions est $f'(x)$ ?`, type: "qcm", options: [r`$\dfrac{1}{x(x+1)}$`, r`$\dfrac{2x+1}{x^2(x+1)^2}$`, r`$\dfrac{2x}{x(x+1)}$`, r`$\dfrac{2x+1}{x(x+1)}$`], answer: { type: "qcm", correct: [3] }, difficulty: 4 },
    { title: r`Simplification avant dérivation`, prompt: r`Lesquelles de ces affirmations sont vraies ?`, type: "multi", options: [r`Sur $]0,+\infty[$, la fonction $x\mapsto \ln(x^3)-3\ln x$ est identiquement nulle.`, r`Sur $]0,+\infty[$, sa dérivée est $\dfrac{3}{x}-\dfrac{3}{x}=0$.`, r`On peut simplifier $\ln(x^2)=2\ln x$ pour tout réel $x\neq0$.`, r`Pour dériver $\ln(u)$, il faut vérifier que $u$ est strictement positive sur l'intervalle d'étude.`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 4 },
    { title: r`Dérivée de $\ln u$ et quotient`, prompt: r`Soit $u$ une fonction dérivable et strictement positive sur $\mathbb{R}$. La fonction $(\ln u)'$ peut-elle ne pas être définie en $0$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["non"] }, difficulty: 4 },
  ],
  "tle-logarithme-p5-s1": [
    { title: r`Domaine de $\ln(x-2)$`, prompt: r`Quel est le domaine de définition de la fonction $f(x)=\ln(x-2)$ ?`, type: "qcm", options: [r`$]2,+\infty[$`, r`$[2,+\infty[$`, r`$\mathbb{R}$`, r`$]-\infty,2[\cup]2,+\infty[$`], answer: { type: "qcm", correct: [0] }, difficulty: 1 },
    { title: r`Domaine de $\ln(x^2+1)$`, prompt: r`La fonction $f(x)=\ln(x^2+1)$ est-elle définie sur $\mathbb{R}$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 1 },
    { title: r`Borne du domaine de $\ln(3-x)$`, prompt: r`Soit $f(x)=\ln(3-x)$. Le domaine de définition de $f$ est de la forme $]-\infty,a[$. Que vaut $a$ ?`, type: "numeric", answer: { type: "numeric", value: 3 }, difficulty: 1 },
    { title: r`Domaine de $\ln(x^2-4)$`, prompt: r`Quel est le domaine de définition de la fonction $f(x)=\ln(x^2-4)$ ?`, type: "qcm", options: [r`$[-2,2]$`, r`$]-\infty,-2[\cup]2,+\infty[$`, r`$\mathbb{R}\setminus\{-2,2\}=]-\infty,-2[\cup]-2,2[\cup]2,+\infty[$`, r`$]2,+\infty[$`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Bornes du domaine de $\ln(x^2-5x+6)$`, prompt: r`Soit $f(x)=\ln(x^2-5x+6)$. Le domaine de $f$ est la réunion de deux intervalles. Que vaut la somme des bornes finies de ces intervalles ?`, type: "numeric", answer: { type: "numeric", value: 5 }, difficulty: 1 },
    { title: r`Dérivée de $\ln(x^2-4)$ sur son domaine`, prompt: r`Soit $f(x)=\ln(x^2-4)$ définie sur $]-\infty,-2[\cup]2,+\infty[$. Donner l'expression de $f'(x)$.`, type: "expression", answer: { type: "expression", expected: "2*x/(x^2-4)", variable: "x" }, difficulty: 2 },
    { title: r`Domaine de $f$ et domaine de l'expression $f'$`, prompt: r`Soit $f(x)=\ln(x-1)$. Laquelle de ces affirmations est exacte ?`, type: "qcm", options: [r`$f$ est définie sur $\mathbb{R}^*$ et $f'(x)=\dfrac{1}{x-1}$.`, r`$f$ est définie sur $]1,+\infty[$ et la fonction dérivée $f'$ est définie sur $\mathbb{R}\setminus\{1\}$, comme le quotient $\dfrac{1}{x-1}$.`, r`$f$ est définie sur $]1,+\infty[$ et l'expression $\dfrac{1}{x-1}$ est définie sur $\mathbb{R}\setminus\{1\}$.`, r`$f$ est définie sur $\mathbb{R}\setminus\{1\}$.`], answer: { type: "qcm", correct: [2] }, difficulty: 2 },
    { title: r`Dérivée de $\ln(x^2-2x)$ en $4$`, prompt: r`Soit $f(x)=\ln(x^2-2x)$ définie sur $]-\infty,0[\cup]2,+\infty[$. Que vaut $f'(4)$ ?`, type: "numeric", answer: { type: "numeric", value: 0.75 }, difficulty: 2 },
    { title: r`Dérivée de $\ln\left(\dfrac{x-2}{x+3}\right)$`, prompt: r`Soit $f(x)=\ln\left(\dfrac{x-2}{x+3}\right)$ sur son domaine de définition. Donner l'expression de $f'(x)$.`, type: "expression", answer: { type: "expression", expected: "5/((x-2)*(x+3))", variable: "x" }, difficulty: 2 },
    { title: r`Domaine et dérivée de $\ln(x^2-1)$`, prompt: r`Soit $f(x)=\ln(x^2-1)$. Lesquelles de ces affirmations sont vraies ?`, type: "multi", options: [r`Le domaine de $f$ est $]-\infty,-1[\cup]1,+\infty[$.`, r`L'expression $\dfrac{2x}{x^2-1}$ est définie sur $\mathbb{R}\setminus\{-1,1\}$.`, r`La fonction $f$ est dérivable sur $]-1,1[$ car le quotient $\dfrac{2x}{x^2-1}$ y est défini.`, r`Le domaine de $f$ est $\mathbb{R}$.`], answer: { type: "multi", correct: [0, 1] }, difficulty: 2 },
    { title: r`Domaine de $\ln(\sin x)$`, prompt: r`Sur lequel de ces ensembles la fonction $f(x)=\ln(\sin x)$ est-elle définie et dérivable ?`, type: "qcm", options: [r`$\mathbb{R}$`, r`$\mathbb{R}\setminus\pi\mathbb{Z}$`, r`$\bigcup_{k\in\mathbb{Z}}]2k\pi,(2k+1)\pi[$`, r`$\bigcup_{k\in\mathbb{Z}}](2k-1)\pi,2k\pi[$ qui sont les intervalles où $\sin x<0$`], answer: { type: "qcm", correct: [2] }, difficulty: 3 },
    { title: r`Dérivée de $\ln(x\sqrt{x})$`, prompt: r`Soit $f(x)=\ln\left(x\sqrt{x}\right)$ sur son domaine de définition. Donner l'expression de $f'(x)$.`, type: "expression", answer: { type: "expression", expected: "3/(2*x)", variable: "x" }, difficulty: 3 },
    { title: r`Dérivée de $\ln(x^2-3x+2)$ en $3$`, prompt: r`Soit $f(x)=\ln(x^2-3x+2)$ sur son domaine de définition. Que vaut $f'(3)$ ?`, type: "numeric", answer: { type: "numeric", value: 1.5 }, difficulty: 3 },
    { title: r`Domaines comparés pour $x^2-9$`, prompt: r`Lesquelles de ces affirmations sont vraies ?`, type: "multi", options: [r`Pour $f(x)=\ln(x^2-9)$, le domaine de $f$ est $]-\infty,-3[\cup]3,+\infty[$.`, r`Le quotient $\dfrac{2x}{x^2-9}$ est défini sur $\mathbb{R}\setminus\{-3,3\}$, qui contient strictement le domaine de $f$.`, r`On peut dériver $f$ sur $]-3,3[$ en utilisant $f'(x)=\dfrac{2x}{x^2-9}$.`, r`Pour $f(x)=\ln(x^2+9)$, $f$ et $f'$ sont définies sur $\mathbb{R}$.`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 3 },
    { title: r`Dérivée de $\ln\left(\dfrac{x}{\sqrt{x^2+1}}\right)$`, prompt: r`Soit $f(x)=\ln\left(\dfrac{x}{\sqrt{x^2+1}}\right)$ sur son domaine de définition. Donner l'expression de $f'(x)$.`, type: "expression", answer: { type: "expression", expected: "1/(x*(x^2+1))", variable: "x" }, difficulty: 3 },
    { title: r`Entiers $m$ pour lesquels $\ln(x^2+mx+1)$ existe sur $\mathbb{R}$`, prompt: r`Soit $m$ un entier et $f_m(x)=\ln(x^2+mx+1)$. Combien y a-t-il d'entiers $m$ tels que $f_m$ soit définie sur $\mathbb{R}$ ?`, type: "numeric", answer: { type: "numeric", value: 3 }, difficulty: 4 },
    { title: r`Plus petit entier $a$ pour $\ln(x^2-2x+a)$`, prompt: r`Soit $a$ un entier et $f_a(x)=\ln(x^2-2x+a)$. Quel est le plus petit entier $a$ tel que $f_a$ soit définie sur $\mathbb{R}$ ?`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 4 },
    { title: r`Domaine de $f$ et domaine du quotient`, prompt: r`Soit $f(x)=\ln(x^2-4x+3)$. Laquelle de ces affirmations est exacte ?`, type: "qcm", options: [r`Le domaine de $f$ est $\mathbb{R}\setminus\{1,3\}$, car il faut seulement que le dénominateur $x^2-4x+3$ soit non nul.`, r`Le domaine de $f$ est $]1,3[$.`, r`Le domaine de l'expression $\dfrac{2x-4}{x^2-4x+3}$ est $]-\infty,1[\cup]3,+\infty[$.`, r`Domaine de $f$ : $]-\infty,1[\cup]3,+\infty[$ ; domaine du quotient : $\mathbb{R}\setminus\{1,3\}$.`], answer: { type: "qcm", correct: [3] }, difficulty: 4 },
    { title: r`Domaine de $\ln(u)$ et domaine de $f'$`, prompt: r`Lesquelles de ces affirmations sont vraies ?`, type: "multi", options: [r`Si $f(x)=\ln(u(x))$, son domaine est l'ensemble des $x$ tels que $u(x)>0$.`, r`Si $f(x)=\ln(u(x))$, le domaine de $f'$ est toujours l'ensemble des $x$ tels que $u(x)\neq0$.`, r`Pour $f(x)=\ln(x^2)$, on a $f'(x)=\dfrac{2x}{x^2}=\dfrac2x$ sur $\mathbb{R}^*$, et le domaine de $f'$ coïncide avec celui de $f$.`, r`Pour $f(x)=\ln(\sin x)$, le domaine de $f'$ comme fonction dérivée est l'ensemble des $x$ tels que $\sin x\neq0$.`], answer: { type: "multi", correct: [0, 2] }, difficulty: 4 },
    { title: r`Égalité des domaines de $q$ et de $f'$`, prompt: r`Soit $f(x)=\ln(x^2-1)$ et $q(x)=\dfrac{2x}{x^2-1}$. L'ensemble de définition de $q$ est-il égal au domaine de dérivabilité de $f$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["non"] }, difficulty: 4 },
  ],
  "tle-logarithme-p5-s2": [
    { title: r`Dérivée de $\ln\lvert u\rvert$`, prompt: r`Soit $u$ une fonction dérivable et qui ne s'annule pas sur un intervalle $I$. Quelle est la dérivée de la fonction $\ln\lvert u\rvert$ sur $I$ ?`, type: "qcm", options: [r`$\dfrac{u'}{u}$`, r`$\dfrac{1}{u}$`, r`$-\dfrac{u'}{u}$`, r`$\dfrac{u'}{\lvert u\rvert}$`], answer: { type: "qcm", correct: [0] }, difficulty: 1 },
    { title: r`Dérivée de $\ln\lvert x\rvert$ en $2$`, prompt: r`Pour $x\neq0$, on pose $f(x)=\ln\lvert x\rvert$. Que vaut $f'(2)$ ?`, type: "numeric", answer: { type: "numeric", value: 0.5 }, difficulty: 1 },
    { title: r`Dérivée de $\ln\lvert x\rvert$`, prompt: r`Soit $f(x)=\ln\lvert x\rvert$ sur $\mathbb{R}^*$. Donner l'expression de $f'(x)$.`, type: "expression", answer: { type: "expression", expected: "1/x", variable: "x" }, difficulty: 1 },
    { title: r`Domaine de $\ln\lvert x-1\rvert$`, prompt: r`Quel est le domaine de définition de la fonction $f(x)=\ln\lvert x-1\rvert$ ?`, type: "qcm", options: [r`$\mathbb{R}\setminus\{0,1\}$`, r`$\mathbb{R}\setminus\{1\}$`, r`$]1,+\infty[$`, r`$]-\infty,1[$`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Dérivée de $\ln\lvert 2x+1\rvert$ en $0$`, prompt: r`Soit $f(x)=\ln\lvert 2x+1\rvert$, définie sur $\mathbb{R}\setminus\left\{-\dfrac12\right\}$. Que vaut $f'(0)$ ?`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 1 },
    { title: r`Dérivée de $\ln\lvert x^2-1\rvert$`, prompt: r`Soit $f(x)=\ln\lvert x^2-1\rvert$ sur $\mathbb{R}\setminus\{-1,1\}$. Donner l'expression de $f'(x)$.`, type: "expression", answer: { type: "expression", expected: "2*x/(x^2-1)", variable: "x" }, difficulty: 2 },
    { title: r`Dérivabilité de $\ln\lvert x\rvert$ sur $\mathbb{R}^*$`, prompt: r`Soit $f(x)=\ln\lvert x\rvert$ sur $\mathbb{R}^*$. Laquelle de ces affirmations est exacte ?`, type: "qcm", options: [r`$f'(x)=\dfrac1x$ sur $\mathbb{R}^*$, et $f'$ est définie sur $\mathbb{R}^*$.`, r`$f'(x)=\dfrac1x$ sur $]0,+\infty[$ seulement, car $\ln\lvert x\rvert$ n'est pas définie pour $x<0$.`, r`$f'(x)=-\dfrac1x$ sur $]-\infty,0[$.`, r`$f$ n'est pas dérivable sur $]-\infty,0[$.`], answer: { type: "qcm", correct: [0] }, difficulty: 2 },
    { title: r`Dérivée de $\ln\lvert x^2-4\rvert$ en $3$`, prompt: r`Soit $f(x)=\ln\lvert x^2-4\rvert$, définie sur $\mathbb{R}\setminus\{-2,2\}$. Que vaut $f'(3)$ ?`, type: "numeric", answer: { type: "numeric", value: 1.2 }, difficulty: 2 },
    { title: r`Dérivée de $\ln\lvert\sin x\rvert$`, prompt: r`Soit $f(x)=\ln\lvert\sin x\rvert$ sur chaque intervalle où $\sin x\neq0$. Donner l'expression de $f'(x)$.`, type: "expression", answer: { type: "expression", expected: "cos(x)/sin(x)", variable: "x" }, difficulty: 2 },
    { title: r`Dérivabilité de fonctions avec valeur absolue`, prompt: r`Lesquelles de ces fonctions sont dérivables sur l'ensemble indiqué ?`, type: "multi", options: [r`$x\mapsto \ln\lvert x\rvert$ sur $\mathbb{R}^*$`, r`$x\mapsto \ln\lvert x-2\rvert$ sur $\mathbb{R}\setminus\{2\}$`, r`$x\mapsto \ln\lvert x^2+1\rvert$ sur $\mathbb{R}$`, r`$x\mapsto \ln\lvert x^2-1\rvert$ sur $\mathbb{R}$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 2 },
    { title: r`Domaine de $\ln\lvert x^2-3x+2\rvert$`, prompt: r`Sur lequel de ces ensembles la fonction $f(x)=\ln\lvert x^2-3x+2\rvert$ est-elle définie et dérivable ?`, type: "qcm", options: [r`$\mathbb{R}$`, r`$]-\infty,1[\cup]2,+\infty[$`, r`$\mathbb{R}\setminus\{1,2\}$`, r`$]1,2[$`], answer: { type: "qcm", correct: [2] }, difficulty: 3 },
    { title: r`Dérivée de $\ln\lvert x^2-2x\rvert$`, prompt: r`Soit $f(x)=\ln\lvert x^2-2x\rvert$ sur $\mathbb{R}\setminus\{0,2\}$. Donner l'expression de $f'(x)$.`, type: "expression", answer: { type: "expression", expected: "(2*x-2)/(x^2-2*x)", variable: "x" }, difficulty: 3 },
    { title: r`Dérivée de $\ln\lvert x^2-3x+2\rvert$ en $0$`, prompt: r`Soit $f(x)=\ln\lvert x^2-3x+2\rvert$ sur $\mathbb{R}\setminus\{1,2\}$. Que vaut $f'(0)$ ?`, type: "numeric", answer: { type: "numeric", value: -1.5 }, difficulty: 3 },
    { title: r`Primitives et dérivabilité de $\ln\lvert x\rvert$`, prompt: r`Lesquelles de ces affirmations sont vraies ?`, type: "multi", options: [r`Si $u$ est dérivable et ne s'annule pas sur $I$, alors $(\ln\lvert u\rvert)'=\dfrac{u'}{u}$ sur $I$.`, r`Sur $]0,+\infty[$, $\ln\lvert x\rvert$ est une primitive de $\dfrac1x$.`, r`Sur $]-\infty,0[$, $\ln\lvert x\rvert$ est une primitive de $\dfrac1x$.`, r`La fonction $x\mapsto \ln\lvert x\rvert$ est dérivable en $0$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 3 },
    { title: r`Dérivée de $\ln\left(\dfrac{x^2+1}{\lvert x\rvert}\right)$`, prompt: r`Soit $f(x)=\ln\left(\dfrac{x^2+1}{\lvert x\rvert}\right)$ sur $\mathbb{R}^*$. Donner l'expression de $f'(x)$.`, type: "expression", answer: { type: "expression", expected: "(x^2-1)/(x*(x^2+1))", variable: "x" }, difficulty: 3 },
    { title: r`Paramètre pour $f_a'(2)=3$`, prompt: r`Soit $a$ un réel non nul et $f_a(x)=\ln\lvert x^2-ax\rvert$, définie sur $\mathbb{R}\setminus\{0,a\}$. Pour quelle valeur de $a$ a-t-on $f_a'(2)=3$ ?`, type: "numeric", answer: { type: "numeric", value: 1.6 }, difficulty: 4 },
    { title: r`Zéro de la dérivée de $\ln\lvert x^2-5x+6\rvert$`, prompt: r`Soit $f(x)=\ln\lvert x^2-5x+6\rvert$, définie sur $\mathbb{R}\setminus\{2,3\}$. Que vaut l'unique réel $x$ tel que $f'(x)=0$ ?`, type: "numeric", answer: { type: "numeric", value: 2.5 }, difficulty: 4 },
    { title: r`Dérivée et domaine de $\ln\lvert x^2-1\rvert$`, prompt: r`Soit $f(x)=\ln\lvert x^2-1\rvert$. Laquelle de ces affirmations est exacte ?`, type: "qcm", options: [r`$f$ est définie sur $\mathbb{R}$ car $\lvert x^2-1\rvert\ge0$, et $f'(x)=\dfrac{2x}{x^2-1}$ pour tout $x$.`, r`$f$ est définie sur $]-\infty,-1[\cup]1,+\infty[$ seulement, comme $\ln(x^2-1)$.`, r`$f'(x)=-\dfrac{2x}{x^2-1}$ sur $\mathbb{R}\setminus\{-1,1\}$.`, r`$f$ est définie sur $\mathbb{R}\setminus\{-1,1\}$ et $f'(x)=\dfrac{2x}{x^2-1}$.`], answer: { type: "qcm", correct: [3] }, difficulty: 4 },
    { title: r`Propriétés de $\ln\lvert x\rvert$ et $\ln\lvert u\rvert$`, prompt: r`Lesquelles de ces affirmations sont vraies ?`, type: "multi", options: [r`Pour tout $x\neq0$, $\ln\lvert x\rvert$ est dérivable et $(\ln\lvert x\rvert)'=\dfrac1x$.`, r`La fonction $x\mapsto \ln\lvert x\rvert$ admet une limite finie en $0$.`, r`Pour $u(x)=x^2-1$, $(\ln\lvert u\rvert)'=\dfrac{2x}{x^2-1}$ sur $\mathbb{R}\setminus\{-1,1\}$.`, r`Sur $]0,+\infty[$, $\ln\lvert x\rvert$ et $\ln x$ ont la même dérivée, mais sur $]-\infty,0[$, $\ln\lvert x\rvert$ n'est pas dérivable.`], answer: { type: "multi", correct: [0, 2] }, difficulty: 4 },
    { title: r`Existence de $a$ tel que $f'(a)=1$`, prompt: r`Soit $f(x)=\ln\lvert x^2-2x\rvert$ sur $\mathbb{R}\setminus\{0,2\}$. Existe-t-il un réel $a$ tel que $f'(a)=1$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 4 },
  ],
  "tle-logarithme-p5-s3": [
    { title: r`Limite de $x\ln x$ en $0^+$`, prompt: r`Quelle est la valeur de $\lim_{x\to0^+} x\ln x$ ?`, type: "qcm", options: [r`$0$`, r`$1$`, r`$-\infty$`, r`$+\infty$`], answer: { type: "qcm", correct: [0] }, difficulty: 1 },
    { title: r`Dérivée de $x\ln x$ en $1$`, prompt: r`Soit $f(x)=x\ln x$ sur $]0,+\infty[$. Que vaut $f'(1)$ ?`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 1 },
    { title: r`Minimum de $x\ln x$`, prompt: r`La fonction $f(x)=x\ln x$ admet sur $]0,+\infty[$ un minimum global. En quelle valeur de $x$ est-il atteint ?`, type: "qcm", options: [r`$x=1$`, r`$x=e$`, r`$x=\dfrac1e$`, r`$x=0$`], answer: { type: "qcm", correct: [2] }, difficulty: 1 },
    { title: r`Expression de la dérivée de $x\ln x$`, prompt: r`Soit $f(x)=x\ln x$ sur $]0,+\infty[$. Donner l'expression de $f'(x)$.`, type: "expression", answer: { type: "expression", expected: "ln(x)+1", variable: "x" }, difficulty: 1 },
    { title: r`Valeur de $e f\left(\frac1e\right)$`, prompt: r`Soit $f(x)=x\ln x$ sur $]0,+\infty[$. Que vaut $e\times f\left(\dfrac1e\right)$ ?`, type: "numeric", answer: { type: "numeric", value: -1 }, difficulty: 1 },
    { title: r`Signe de $f'$ sur $\left]0,\frac1e\right[$`, prompt: r`Soit $f(x)=x\ln x$ sur $]0,+\infty[$. Quel est le signe de $f'(x)$ sur $\left]0,\dfrac1e\right[$ ?`, type: "qcm", options: [r`$f'(x)>0$ sur $\left]0,\dfrac1e\right[$`, r`$f'(x)<0$ sur $\left]0,\dfrac1e\right[$`, r`$f'(x)=0$ sur $\left]0,\dfrac1e\right[$`, r`Le signe dépend de $x$`], answer: { type: "qcm", correct: [1] }, difficulty: 2 },
    { title: r`Dérivée de $x\ln x$ en $e$`, prompt: r`Soit $f(x)=x\ln x$ sur $]0,+\infty[$. Que vaut $f'(e)$ ?`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 2 },
    { title: r`Limites et convexité de $x\ln x$`, prompt: r`Soit $f(x)=x\ln x$ sur $]0,+\infty[$. Lesquelles de ces affirmations sont vraies ?`, type: "multi", options: [r`$\lim_{x\to0^+}f(x)=0$`, r`$\lim_{x\to+\infty}f(x)=+\infty$`, r`$f$ est strictement décroissante sur $]0,+\infty[$`, r`$f$ est strictement convexe sur $]0,+\infty[$`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 2 },
    { title: r`Dérivée de $x\ln x$ en $e^{-2}$`, prompt: r`Soit $f(x)=x\ln x$ sur $]0,+\infty[$. Que vaut $f'\left(e^{-2}\right)$ ?`, type: "numeric", answer: { type: "numeric", value: -1 }, difficulty: 2 },
    { title: r`Prolongement par continuité en $0$`, prompt: r`La fonction $f(x)=x\ln x$ est-elle prolongeable par continuité en $0$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 2 },
    { title: r`Dérivabilité du prolongement en $0$`, prompt: r`Le prolongement par continuité de $f(x)=x\ln x$ en $0$ est-il dérivable à droite en $0$ ?`, type: "qcm", options: [r`Oui, de nombre dérivé $0$.`, r`Oui, de nombre dérivé $1$.`, r`Non, car le taux d'accroissement vaut $\ln h$ et tend vers $-\infty$.`, r`Non, car $f$ n'est pas prolongeable par continuité.`], answer: { type: "qcm", correct: [2] }, difficulty: 3 },
    { title: r`Nombre de solutions de $x\ln x=1$`, prompt: r`Combien de solutions l'équation $x\ln x=1$ admet-elle dans $]0,+\infty[$ ?`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 3 },
    { title: r`Dérivée seconde de $x\ln x$`, prompt: r`Soit $f(x)=x\ln x$ sur $]0,+\infty[$. Donner l'expression de $f''(x)$.`, type: "expression", answer: { type: "expression", expected: "1/x", variable: "x" }, difficulty: 3 },
    { title: r`Inégalités issues du minimum de $x\ln x$`, prompt: r`Soit $f(x)=x\ln x$ sur $]0,+\infty[$. Lesquelles de ces affirmations sont vraies ?`, type: "multi", options: [r`Pour tout $x>0$, $x\ln x\ge-\dfrac1e$.`, r`L'égalité $x\ln x=-\dfrac1e$ a lieu si et seulement si $x=\dfrac1e$.`, r`Pour tout réel $t$, $t e^t\ge-\dfrac1e$.`, r`Pour tout réel $s$, $e^s\ge e s$, avec égalité en $s=0$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 3 },
    { title: r`Ordonnée à l'origine de la tangente en $e$`, prompt: r`Soit $f(x)=x\ln x$ sur $]0,+\infty[$. La tangente à la courbe de $f$ au point d'abscisse $e$ a pour équation $y=ax+b$. Que vaut $\dfrac{b}{e}$ ?`, type: "numeric", answer: { type: "numeric", value: -1 }, difficulty: 3 },
    { title: r`Équation $x\ln x=m$ avec deux solutions`, prompt: r`Soit $f(x)=x\ln x$ sur $]0,+\infty[$. L'équation $f(x)=m$ admet exactement deux solutions dans $]0,+\infty[$ si et seulement si $m$ appartient à un intervalle ouvert. Quelle est la borne supérieure de cet intervalle ?`, type: "numeric", answer: { type: "numeric", value: 0 }, difficulty: 4 },
    { title: r`Intersection de la tangente en $e$ avec l'axe des abscisses`, prompt: r`Soit $f(x)=x\ln x$ sur $]0,+\infty[$. La tangente à la courbe de $f$ au point d'abscisse $e$ coupe l'axe des abscisses en un point d'abscisse $x_0$. Que vaut $\dfrac{x_0}{e}$ ?`, type: "numeric", answer: { type: "numeric", value: 0.5 }, difficulty: 4 },
    { title: r`Affirmation vraie sur $x\ln x$`, prompt: r`Soit $f(x)=x\ln x$ sur $]0,+\infty[$. Laquelle de ces affirmations est vraie ?`, type: "qcm", options: [r`$f$ est concave sur $]0,+\infty[$ car $f''(x)<0$ pour tout $x>0$.`, r`$f$ admet un maximum global en $x=\dfrac1e$.`, r`$f'$ est strictement décroissante sur $]0,+\infty[$.`, r`$f$ est strictement convexe sur $]0,+\infty[$.`], answer: { type: "qcm", correct: [3] }, difficulty: 4 },
    { title: r`Équation $x\ln x=0$ et prolongement`, prompt: r`Soit $f(x)=x\ln x$ sur $]0,+\infty[$. Lesquelles de ces affirmations sont vraies ?`, type: "multi", options: [r`L'équation $x\ln x=0$ admet exactement une solution dans $]0,+\infty[$.`, r`L'équation $x\ln x=-\dfrac1e$ admet exactement deux solutions dans $]0,+\infty[$.`, r`La fonction $f$ est prolongeable par continuité en $0$ avec la valeur $0$, mais ce prolongement n'est pas dérivable à droite en $0$.`, r`La courbe de $f$ admet l'axe des ordonnées comme asymptote verticale.`], answer: { type: "multi", correct: [0, 2] }, difficulty: 4 },
    { title: r`Inégalité $e^s\ge es$ pour tout réel $s$`, prompt: r`L'inégalité $e^s\ge e s$ est-elle vraie pour tout réel $s$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 4 },
  ],
  "tle-logarithme-p5-s4": [
    { title: r`Limite de $\dfrac{\ln x}{x}$ en $+\infty$`, prompt: r`Quelle est la limite de la fonction $g(x)=\dfrac{\ln x}{x}$ quand $x$ tend vers $+\infty$ ?`, type: "qcm", options: [r`$0$`, r`$+\infty$`, r`$1$`, r`La limite n'existe pas`], answer: { type: "qcm", correct: [0] }, difficulty: 1 },
    { title: r`Dérivée de $g$ en $1$`, prompt: r`Soit $g(x)=\dfrac{\ln x}{x}$ sur $]0,+\infty[$. Que vaut $g'(1)$ ?`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 1 },
    { title: r`Expression de la dérivée de $\dfrac{\ln x}{x}$`, prompt: r`Soit $g(x)=\dfrac{\ln x}{x}$ sur $]0,+\infty[$. Laquelle de ces expressions est $g'(x)$ ?`, type: "qcm", options: [r`$\dfrac{1+\ln x}{x^2}$, obtenue en gardant le signe $+$ dans la dérivée du quotient`, r`$\dfrac{\ln x-1}{x^2}$`, r`$\dfrac{1-\ln x}{x^2}$`, r`$\dfrac{1}{x^2}$`], answer: { type: "qcm", correct: [2] }, difficulty: 1 },
    { title: r`Dérivée de $g(x)=\dfrac{\ln x}{x}$`, prompt: r`Soit $g(x)=\dfrac{\ln x}{x}$ sur $]0,+\infty[$. Donner l'expression de $g'(x)$.`, type: "expression", answer: { type: "expression", expected: "(1-ln(x))/x^2", variable: "x" }, difficulty: 1 },
    { title: r`Valeur de $e\,g(e)$`, prompt: r`Soit $g(x)=\dfrac{\ln x}{x}$ sur $]0,+\infty[$. Que vaut $e\times g(e)$ ?`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 1 },
    { title: r`Signe de $g'$ sur $]e,+\infty[$`, prompt: r`Soit $g(x)=\dfrac{\ln x}{x}$ sur $]0,+\infty[$. Quelle est l'affirmation exacte sur $g'(x)$ pour $x\in]e,+\infty[$ ?`, type: "qcm", options: [r`$g'(x)>0$ sur $]e,+\infty[$`, r`$g'(x)<0$ sur $]e,+\infty[$`, r`$g'(x)=0$ sur $]e,+\infty[$`, r`Le signe de $g'(x)$ dépend de $x$ sur $]e,+\infty[$`], answer: { type: "qcm", correct: [1] }, difficulty: 2 },
    { title: r`Valeur de $e^2\,g(e^2)$`, prompt: r`Soit $g(x)=\dfrac{\ln x}{x}$ sur $]0,+\infty[$. Que vaut $e^2\times g(e^2)$ ?`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 2 },
    { title: r`Limites et variations de $g$`, prompt: r`Soit $g(x)=\dfrac{\ln x}{x}$ sur $]0,+\infty[$. Lesquelles de ces affirmations sont vraies ?`, type: "multi", options: [r`$\lim_{x\to0^+}g(x)=-\infty$`, r`$\lim_{x\to+\infty}g(x)=0$`, r`$g$ est strictement croissante sur $[e,+\infty[$`, r`$g$ admet un minimum en $x=e$`], answer: { type: "multi", correct: [0, 1] }, difficulty: 2 },
    { title: r`Dérivée de $g$ en $e$`, prompt: r`Soit $g(x)=\dfrac{\ln x}{x}$ sur $]0,+\infty[$. Que vaut $g'(e)$ ?`, type: "numeric", answer: { type: "numeric", value: 0 }, difficulty: 2 },
    { title: r`Maximum de $g$`, prompt: r`Soit $g(x)=\dfrac{\ln x}{x}$ sur $]0,+\infty[$. En quelle valeur de $x$ la fonction $g$ atteint-elle son maximum ?`, type: "qcm", options: [r`$x=1$`, r`$x=e^2$`, r`$x=0$`, r`$x=e$`], answer: { type: "qcm", correct: [3] }, difficulty: 2 },
    { title: r`Dérivée seconde de $g$`, prompt: r`Soit $g(x)=\dfrac{\ln x}{x}$ sur $]0,+\infty[$. Donner l'expression de $g''(x)$.`, type: "expression", answer: { type: "expression", expected: "(2*ln(x)-3)/x^3", variable: "x" }, difficulty: 3 },
    { title: r`Nombre de solutions de $g(x)=0{,}1$`, prompt: r`Combien l'équation $\dfrac{\ln x}{x}=0{,}1$ admet-elle de solutions dans $]0,+\infty[$ ?`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 3 },
    { title: r`Intervalle de convexité de $g$`, prompt: r`Soit $g(x)=\dfrac{\ln x}{x}$ sur $]0,+\infty[$. Sur lequel de ces ensembles la fonction $g$ est-elle convexe ?`, type: "qcm", options: [r`$]0,e^{3/2}[$`, r`$[e,+\infty[$`, r`$[e^{3/2},+\infty[$`, r`$\mathbb{R}$ tout entier, car $g''(x)>0$ partout`], answer: { type: "qcm", correct: [2] }, difficulty: 3 },
    { title: r`Ordonnée à l'origine de la tangente en $1$`, prompt: r`Soit $g(x)=\dfrac{\ln x}{x}$ sur $]0,+\infty[$. La tangente à la courbe de $g$ au point d'abscisse $1$ a pour équation $y=ax+b$. Que vaut $b$ ?`, type: "numeric", answer: { type: "numeric", value: -1 }, difficulty: 3 },
    { title: r`Variations et valeur remarquable de $g$`, prompt: r`Soit $g(x)=\dfrac{\ln x}{x}$ sur $]0,+\infty[$. Lesquelles de ces affirmations sont vraies ?`, type: "multi", options: [r`$g$ est strictement croissante sur $]0,e]$.`, r`$g$ est strictement décroissante sur $[e,+\infty[$.`, r`$g'(x)>0$ pour tout $x>e$.`, r`$g(e)=\dfrac1e$.`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 3 },
    { title: r`Produit $a\,g(a)$ pour $a=e^{3/2}$`, prompt: r`Soit $g(x)=\dfrac{\ln x}{x}$ et $a=e^{3/2}$. Que vaut $a\times g(a)$ ?`, type: "numeric", answer: { type: "numeric", value: 1.5 }, difficulty: 4 },
    { title: r`Comparaison de $\pi^e$ et $e^\pi$`, prompt: r`En utilisant la fonction $g(x)=\dfrac{\ln x}{x}$, laquelle de ces affirmations est vraie ?`, type: "qcm", options: [r`$\pi^e<e^\pi$`, r`$\pi^e>e^\pi$`, r`$\pi^e=e^\pi$`, r`On ne peut pas comparer ces deux nombres sans calculatrice`], answer: { type: "qcm", correct: [0] }, difficulty: 4 },
    { title: r`Nombre de solutions de $g(x)=m$`, prompt: r`Soit $g(x)=\dfrac{\ln x}{x}$ sur $]0,+\infty[$. Lesquelles de ces affirmations sont vraies ?`, type: "multi", options: [r`Si $m>\dfrac1e$, l'équation $g(x)=m$ n'admet aucune solution.`, r`Si $m=\dfrac1e$, l'équation $g(x)=m$ admet une unique solution $x=e$.`, r`Si $0<m<\dfrac1e$, l'équation $g(x)=m$ admet exactement deux solutions.`, r`Si $m=0$, l'équation $g(x)=m$ n'admet aucune solution.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 4 },
    { title: r`Prolongement de $g$ par continuité en $0$`, prompt: r`La fonction $g(x)=\dfrac{\ln x}{x}$ est-elle prolongeable par continuité en $0$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["non"] }, difficulty: 4 },
    { title: r`Nombre de solutions de $\ln x=\dfrac{x}{e}$`, prompt: r`Combien l'équation $\ln x=\dfrac{x}{e}$ admet-elle de solutions dans $]0,+\infty[$ ?`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 4 },
  ],
  "tle-logarithme-p5-s5": [
    { title: r`Domaine de définition de $h(x)=\ln(x^2+1)$`, prompt: r`Quel est le domaine de définition de la fonction $h(x)=\ln(x^2+1)$ ?`, type: "qcm", options: [r`$\mathbb{R}$`, r`$]0,+\infty[$`, r`$\mathbb{R}^*$`, r`$]-\infty,-1[\cup]1,+\infty[$`], answer: { type: "qcm", correct: [0] }, difficulty: 1 },
    { title: r`Valeur de $h(0)$`, prompt: r`Soit $h(x)=\ln(x^2+1)$ sur $\mathbb{R}$. Que vaut $h(0)$ ?`, type: "numeric", answer: { type: "numeric", value: 0 }, difficulty: 1 },
    { title: r`Parité de $h$`, prompt: r`Soit $h(x)=\ln(x^2+1)$ sur $\mathbb{R}$. Pour tout réel $x$, que vaut $h(-x)$ ?`, type: "qcm", options: [r`$h(-x)=-h(x)$`, r`$h(-x)=h(x)$`, r`$h(-x)=1-h(x)$`, r`$h(-x)=h(x)+1$`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Dérivée de $h(x)=\ln(x^2+1)$`, prompt: r`Soit $h(x)=\ln(x^2+1)$ sur $\mathbb{R}$. Donner l'expression de $h'(x)$.`, type: "expression", answer: { type: "expression", expected: "2*x/(x^2+1)", variable: "x" }, difficulty: 1 },
    { title: r`Dérivée de $h$ en $1$`, prompt: r`Soit $h(x)=\ln(x^2+1)$ sur $\mathbb{R}$. Que vaut $h'(1)$ ?`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 1 },
    { title: r`Variation de $h$ sur $]-\infty,0]$`, prompt: r`Soit $h(x)=\ln(x^2+1)$ sur $\mathbb{R}$. Quelle est l'affirmation exacte sur $]-\infty,0]$ ?`, type: "qcm", options: [r`$h$ est strictement croissante sur $]-\infty,0]$.`, r`$h$ est constante sur $]-\infty,0]$.`, r`$h$ est strictement décroissante sur $]-\infty,0]$.`, r`$h$ est décroissante puis croissante sur $]-\infty,0]$.`], answer: { type: "qcm", correct: [2] }, difficulty: 2 },
    { title: r`Dérivée de $h$ en $2$`, prompt: r`Soit $h(x)=\ln(x^2+1)$ sur $\mathbb{R}$. Que vaut $h'(2)$ ?`, type: "numeric", answer: { type: "numeric", value: 0.8 }, difficulty: 2 },
    { title: r`Parité, minimum et limite de $h$`, prompt: r`Soit $h(x)=\ln(x^2+1)$ sur $\mathbb{R}$. Lesquelles de ces affirmations sont vraies ?`, type: "multi", options: [r`$h$ est paire sur $\mathbb{R}$.`, r`$h$ admet un minimum global égal à $0$, atteint en $x=0$.`, r`$\lim_{x\to+\infty}h(x)=+\infty$.`, r`$h$ est strictement croissante sur $\mathbb{R}$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 2 },
    { title: r`Dérivée seconde de $h$ en $0$`, prompt: r`Soit $h(x)=\ln(x^2+1)$ sur $\mathbb{R}$. Que vaut $h''(0)$ ?`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 2 },
    { title: r`Dérivée de $h$ en $-1$`, prompt: r`Soit $h(x)=\ln(x^2+1)$ sur $\mathbb{R}$. Que vaut $h'(-1)$ ?`, type: "qcm", options: [r`$1$`, r`$0$`, r`$-\dfrac12$`, r`$-1$`], answer: { type: "qcm", correct: [3] }, difficulty: 2 },
    { title: r`Dérivée seconde de $h$`, prompt: r`Soit $h(x)=\ln(x^2+1)$ sur $\mathbb{R}$. Donner l'expression de $h''(x)$.`, type: "expression", answer: { type: "expression", expected: "2*(1-x^2)/(x^2+1)^2", variable: "x" }, difficulty: 3 },
    { title: r`Dérivée seconde de $h$ en $2$`, prompt: r`Soit $h(x)=\ln(x^2+1)$ sur $\mathbb{R}$. Que vaut $h''(2)$ ?`, type: "numeric", answer: { type: "numeric", value: -0.24 }, difficulty: 3 },
    { title: r`Intervalle de convexité de $h$`, prompt: r`Soit $h(x)=\ln(x^2+1)$ sur $\mathbb{R}$. Sur lequel de ces ensembles la fonction $h$ est-elle convexe ?`, type: "qcm", options: [r`$[-1,1]$`, r`$]-\infty,-1]\cup[1,+\infty[$`, r`$\mathbb{R}$`, r`$[0,+\infty[$`], answer: { type: "qcm", correct: [0] }, difficulty: 3 },
    { title: r`Nombre de points d'inflexion de $h$`, prompt: r`Combien la courbe de $h(x)=\ln(x^2+1)$ admet-elle de points d'inflexion ?`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 3 },
    { title: r`Signe de $h''$ et convexité`, prompt: r`Soit $h(x)=\ln(x^2+1)$ sur $\mathbb{R}$. Lesquelles de ces affirmations sont vraies ?`, type: "multi", options: [r`$h''(x)$ a le signe de $1-x^2$.`, r`$h$ est concave sur $]-\infty,-1]$.`, r`$h$ est convexe sur $[-1,1]$.`, r`$h$ est concave sur $[-1,1]$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 3 },
    { title: r`Nombre de solutions de $h(x)=x$`, prompt: r`Combien l'équation $\ln(x^2+1)=x$ admet-elle de solutions dans $\mathbb{R}$ ?`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 4 },
    { title: r`Points d'inflexion et asymptotes de $h$`, prompt: r`Soit $h(x)=\ln(x^2+1)$ sur $\mathbb{R}$. Laquelle de ces affirmations est vraie ?`, type: "qcm", options: [r`La courbe admet un seul point d'inflexion, en $(0;0)$, puisque $h''(0)=2\neq0$ et que $h''$ ne change pas de signe.`, r`La courbe admet deux points d'inflexion : $(-1;\ln2)$ et $(1;\ln2)$.`, r`La courbe n'admet aucun point d'inflexion car $h$ est paire.`, r`La courbe admet une asymptote horizontale en $+\infty$.`], answer: { type: "qcm", correct: [1] }, difficulty: 4 },
    { title: r`Convexité, concavité et points d'inflexion`, prompt: r`Soit $h(x)=\ln(x^2+1)$ sur $\mathbb{R}$. Lesquelles de ces affirmations sont vraies ?`, type: "multi", options: [r`$h$ est convexe sur $[-1,1]$.`, r`$h$ est concave sur $]-\infty,-1]$ et sur $[1,+\infty[$.`, r`Les points d'inflexion de la courbe sont $(-1;\ln2)$ et $(1;\ln2)$.`, r`$h''(x)>0$ pour tout réel $x\neq-1$ et $x\neq1$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 4 },
    { title: r`Inégalité $\ln(x^2+1)\le x^2$`, prompt: r`L'inégalité $\ln(x^2+1)\le x^2$ est-elle vraie pour tout réel $x$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 4 },
    { title: r`Tangente et traversée en $x=1$`, prompt: r`Soit $h(x)=\ln(x^2+1)$ sur $\mathbb{R}$. La courbe de $h$ traverse-t-elle sa tangente au point d'abscisse $1$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 4 },
  ],
  "tle-logarithme-p6-s0": [
    { title: r`Solution de ln x égale zéro`, prompt: r`L'équation $\ln x=0$ a pour solution :`, type: "qcm", options: [r`$x=1$`, r`$x=0$`, r`$x=e$`, r`$x=\ln 0$`], answer: { type: "qcm", correct: [0] }, difficulty: 1 },
    { title: r`Résolution de ln x égale ln 5`, prompt: r`Quelle est la solution de l'équation $\ln x=\ln 5$ ?`, type: "numeric", answer: { type: "numeric", value: 5 }, difficulty: 1 },
    { title: r`Équation ln x égale 2`, prompt: r`L'équation $\ln x=2$ équivaut à :`, type: "qcm", options: [r`$x=2$`, r`$x=e^2$`, r`$x=\ln 2$`, r`$x=2e$`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Équivalences logarithmiques`, prompt: r`Quelles équivalences sont vraies pour $A,B>0$ et $c\in\mathbb{R}$ ?`, type: "multi", options: [r`$\ln A=\ln B\iff A=B$`, r`$\ln A=c\iff A=e^c$`, r`$\ln A\le\ln B\iff 0<A\le B$`, r`$\ln A\le c\iff 0<A\le c$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 1 },
    { title: r`Résolution de ln x égale ln 7`, prompt: r`Quelle est la solution de l'équation $\ln x=\ln 7$ ?`, type: "numeric", answer: { type: "numeric", value: 7 }, difficulty: 1 },
    { title: r`Domaine de définition de ln(x-2)`, prompt: r`L'ensemble de définition de la fonction $x\mapsto\ln(x-2)$ est :`, type: "qcm", options: [r`$[2,+\infty[$`, r`$]-\infty,2[$`, r`$]2,+\infty[$`, r`$\mathbb{R}$`], answer: { type: "qcm", correct: [2] }, difficulty: 2 },
    { title: r`Domaines et règles de résolution`, prompt: r`Quelles affirmations sont vraies ?`, type: "multi", options: [r`Le domaine de $\ln(x-1)$ est $]1,+\infty[$`, r`Le domaine de $\ln(x^2)$ est $\mathbb{R}^*$`, r`$\ln A\le c\iff 0<A\le e^c$`, r`$\ln A\ge c\iff A\ge e^c$ sans condition`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 2 },
    { title: r`Résolution de ln(2x-1) égale zéro`, prompt: r`Quelle est la solution de l'équation $\ln(2x-1)=0$ ?`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 2 },
    { title: r`Solution de ln x égale moins un`, prompt: r`L'équation $\ln x=-1$ a-t-elle pour solution $x=-1$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["non"] }, difficulty: 2 },
    { title: r`Résolution de ln(x+3) égale ln 5`, prompt: r`Quelle est la solution de l'équation $\ln(x+3)=\ln 5$ ?`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 2 },
    { title: r`Résolution de ln(3x-1) égale ln(x+2)`, prompt: r`Quelle est la solution de l'équation $\ln(3x-1)=\ln(x+2)$ ?`, type: "numeric", answer: { type: "numeric", value: 1.5 }, difficulty: 3 },
    { title: r`Inéquation ln x inférieur ou égal à 1`, prompt: r`L'ensemble des solutions de l'inéquation $\ln x\le1$ est :`, type: "qcm", options: [r`$]-\infty,e]$`, r`$[0,e]$`, r`$]0,1]$`, r`$]0,e]$`], answer: { type: "qcm", correct: [3] }, difficulty: 3 },
    { title: r`Résolution avec domaine`, prompt: r`Quelles affirmations sont vraies ?`, type: "multi", options: [r`L'équation $\ln(x-1)+\ln(x+3)=\ln 5$ a pour solution $x=2$`, r`La solution $x=-4$ de l'équation algébrique est à rejeter`, r`L'inéquation $\ln x\le1$ a pour solution $]0,e]$`, r`L'inéquation $\ln x\le0$ a pour solution $x\le0$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 3 },
    { title: r`Résolution de ln(2x-1) égale ln(x+3)`, prompt: r`La solution de l'équation $\ln(2x-1)=\ln(x+3)$ est-elle $x=4$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 3 },
    { title: r`Vérification d'une solution hors domaine`, prompt: r`L'équation $\ln(x-1)+\ln(x+3)=\ln 5$ admet-elle $x=-4$ comme solution ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["non"] }, difficulty: 3 },
    { title: r`Inéquation ln(x carré) inférieur ou égal à 2 ln 2`, prompt: r`L'ensemble des solutions de l'inéquation $\ln(x^2)\le2\ln2$ est :`, type: "qcm", options: [r`$[-2,0[\cup]0,2]$`, r`$]0,2]$`, r`$[-2,2]$`, r`$[0,2]$`], answer: { type: "qcm", correct: [0] }, difficulty: 4 },
    { title: r`Nombre de solutions d'une équation en ln x`, prompt: r`Combien de solutions l'équation $(\ln x)^2-3\ln x+2=0$ admet-elle ?`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 4 },
    { title: r`Nombre de solutions de ln(x carré moins 1) moins ln(x moins 1) égale 2`, prompt: r`Combien de solutions l'équation $\ln(x^2-1)-\ln(x-1)=2$ admet-elle ?`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 4 },
    { title: r`Solution dans un intervalle`, prompt: r`L'équation $\ln(x-1)+\ln(x+2)=\ln 4$ admet-elle une solution dans $]1,2]$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 4 },
    { title: r`Synthèse sur les équations et inéquations logarithmiques`, prompt: r`Quelles affirmations sont vraies ?`, type: "multi", options: [r`L'équation $\ln(x^2-1)-\ln(x-1)=2$ a pour solution $x=e^2-1$`, r`L'équation $(\ln x)^2-3\ln x+2=0$ a pour solutions $x=e$ et $x=e^2$`, r`L'inéquation $\ln(x^2)\le2\ln2$ a pour solution $[-2,0[\cup]0,2]$`, r`L'inéquation $\ln(x-1)+\ln(x+2)\le\ln4$ a pour solution $[-3,2]$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 4 },
  ],
  "tle-logarithme-p6-s1": [
    { title: r`Inéquation ln x supérieur ou égal à ln 3`, prompt: r`L'ensemble des solutions de l'inéquation $\ln x\ge\ln 3$ est :`, type: "qcm", options: [r`$[3,+\infty[$`, r`$]3,+\infty[$`, r`$]0,3]$`, r`$[0,3]$`], answer: { type: "qcm", correct: [0] }, difficulty: 1 },
    { title: r`Borne supérieure de ln x inférieur ou égal à ln 4`, prompt: r`Quelle est la borne supérieure de l'ensemble des solutions de $\ln x\le\ln 4$ ?`, type: "numeric", answer: { type: "numeric", value: 4 }, difficulty: 1 },
    { title: r`Inéquation ln(2x-1) supérieur à ln(x+3)`, prompt: r`L'ensemble des solutions de l'inéquation $\ln(2x-1)>\ln(x+3)$ est :`, type: "qcm", options: [r`$]\frac12,4[$`, r`$]4,+\infty[$`, r`$]-\infty,4[$`, r`$[\frac12,+\infty[$`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Règle d'or et domaine`, prompt: r`Quelles affirmations sont vraies ?`, type: "multi", options: [r`Pour $A,B>0$, $\ln A\le\ln B\iff A\le B$`, r`Pour $A,B>0$, $\ln A\ge\ln B\iff A\ge B$`, r`$\ln x\le\ln 5\iff 0<x\le5$`, r`$\ln x\le\ln 5\iff x\le5$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 1 },
    { title: r`Plus petite solution de ln(x+1) supérieur ou égal à ln 3`, prompt: r`Quelle est la plus petite valeur de l'ensemble des solutions de $\ln(x+1)\ge\ln 3$ ?`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 1 },
    { title: r`Borne supérieure de ln(2x) inférieur ou égal à ln 6`, prompt: r`Quelle est la borne supérieure de l'ensemble des solutions de $\ln(2x)\le\ln 6$ ?`, type: "numeric", answer: { type: "numeric", value: 3 }, difficulty: 2 },
    { title: r`Inéquation ln(2x+1) inférieur ou égal à ln(x-1)`, prompt: r`L'ensemble des solutions de l'inéquation $\ln(2x+1)\le\ln(x-1)$ est :`, type: "qcm", options: [r`$]1,+\infty[$`, r`$]-\infty,-2]$`, r`$\varnothing$`, r`$[-2,1[$`], answer: { type: "qcm", correct: [2] }, difficulty: 2 },
    { title: r`Équations logarithmiques avec domaine`, prompt: r`Quelles affirmations sont vraies ?`, type: "multi", options: [r`L'équation $\ln(x-1)+\ln(x+3)=\ln 5$ a pour solution $x=2$`, r`L'équation $\ln x+\ln(x-1)=\ln 2$ a pour solution $x=2$`, r`L'équation $2\ln x-\ln(x+1)=\ln x$ a pour ensemble de solutions $\varnothing$`, r`L'équation $\ln(2x-1)-\ln(x+1)=\ln(x-2)$ a pour solution $x=\frac{3-\sqrt{13}}{2}$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 2 },
    { title: r`Solution rejetée par le domaine`, prompt: r`L'équation $\ln(x-1)+\ln(x+3)=\ln 5$ admet-elle $x=-4$ comme solution ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["non"] }, difficulty: 2 },
    { title: r`Résolution de ln(x+1) plus ln(x-2) égale ln 4`, prompt: r`Quelle est la solution de l'équation $\ln(x+1)+\ln(x-2)=\ln 4$ ?`, type: "numeric", answer: { type: "numeric", value: 3 }, difficulty: 2 },
    { title: r`Résolution de ln(2x-1) égale ln(x+3)`, prompt: r`Quelle est la solution de l'équation $\ln(2x-1)=\ln(x+3)$ ?`, type: "numeric", answer: { type: "numeric", value: 4 }, difficulty: 3 },
    { title: r`Inéquation ln(x-1) plus ln(x+2) inférieur ou égal à ln 4`, prompt: r`L'ensemble des solutions de l'inéquation $\ln(x-1)+\ln(x+2)\le\ln 4$ est :`, type: "qcm", options: [r`$[-3,2]$`, r`$]1,2[$`, r`$[-3,1[$`, r`$]1,2]$`], answer: { type: "qcm", correct: [3] }, difficulty: 3 },
    { title: r`Inéquations logarithmiques classiques`, prompt: r`Quelles affirmations sont vraies ?`, type: "multi", options: [r`$\ln x\le1\iff x\in]0,e]$`, r`$\ln(x^2)\le2\ln2\iff x\in[-2,0[\cup]0,2]$`, r`$(\ln x)^2-3\ln x+2\ge0\iff x\in]0,e]\cup[e^2,+\infty[$`, r`$\ln(2x+1)\le\ln(x-1)\iff x\in]1,+\infty[$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 3 },
    { title: r`Plus petit entier solution de ln(2x-1) supérieur à ln(x+3)`, prompt: r`Quelle est la plus petite valeur entière de $x$ telle que $\ln(2x-1)>\ln(x+3)$ ?`, type: "numeric", answer: { type: "numeric", value: 5 }, difficulty: 3 },
    { title: r`Inéquation sans solution`, prompt: r`L'inéquation $\ln(2x+1)\le\ln(x-1)$ admet-elle des solutions ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["non"] }, difficulty: 3 },
    { title: r`Inéquation du second degré en ln x`, prompt: r`L'ensemble des solutions de l'inéquation $(\ln x)^2-3\ln x+2\le0$ est :`, type: "qcm", options: [r`$[e,e^2]$`, r`$]0,e]\cup[e^2,+\infty[$`, r`$]0,e^2]$`, r`$[e^2,+\infty[$`], answer: { type: "qcm", correct: [0] }, difficulty: 4 },
    { title: r`Nombre de solutions de ln(x carré moins 1) moins ln(x moins 1) égale 2`, prompt: r`Combien de solutions l'équation $\ln(x^2-1)-\ln(x-1)=2$ admet-elle ?`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 4 },
    { title: r`Vérification d'une solution négative`, prompt: r`L'inéquation $\ln(x^2)\le2\ln2$ admet-elle $x=-1$ comme solution ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 4 },
    { title: r`Valeur hors domaine`, prompt: r`L'ensemble des solutions de $\ln(x-1)+\ln(x+2)\le\ln 4$ contient-il $x=0$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["non"] }, difficulty: 4 },
    { title: r`Synthèse sur la règle d'or`, prompt: r`Quelles affirmations sont vraies ?`, type: "multi", options: [r`L'équation $\ln(x-1)+\ln(x+3)=\ln 5$ a pour unique solution $x=2$`, r`$\ln(2x-1)>\ln(x+3)\iff x\in]4,+\infty[$`, r`$\ln(x-1)+\ln(x+2)\le\ln 4\iff x\in]1,2]$`, r`$\ln(2x+1)\le\ln(x-1)\iff x\in]1,+\infty[$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 4 },
  ],
  "tle-logarithme-p7-s0": [
    { title: r`Valeur de log 100`, prompt: r`Quelle est la valeur de $\log 100$ ?`, type: "qcm", options: [r`$2$`, r`$10$`, r`$100$`, r`$1$`], answer: { type: "qcm", correct: [0] }, difficulty: 1 },
    { title: r`Valeur de log 1000`, prompt: r`Quelle est la valeur de $\log 1000$ ?`, type: "numeric", answer: { type: "numeric", value: 3 }, difficulty: 1 },
    { title: r`Valeur de log 1`, prompt: r`Quelle est la valeur de $\log 1$ ?`, type: "qcm", options: [r`$1$`, r`$0$`, r`$10$`, r`$-1$`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Valeurs remarquables du logarithme décimal`, prompt: r`Quelles égalités sont vraies ?`, type: "multi", options: [r`$\log 10=1$`, r`$\log 10^n=n$ pour tout $n\in\mathbb{Z}$`, r`$\log\frac{1}{10}=-1$`, r`$\log 0=1$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 1 },
    { title: r`Valeur de log 10 puissance 5`, prompt: r`Quelle est la valeur de $\log 10^5$ ?`, type: "numeric", answer: { type: "numeric", value: 5 }, difficulty: 1 },
    { title: r`Valeur de log 10 puissance moins 3`, prompt: r`Quelle est la valeur de $\log 10^{-3}$ ?`, type: "numeric", answer: { type: "numeric", value: -3 }, difficulty: 2 },
    { title: r`Logarithme d'un produit`, prompt: r`Pour $a,b>0$, $\log(ab)$ est égal à :`, type: "qcm", options: [r`$\log a\times\log b$`, r`$\frac{\log a}{\log b}$`, r`$\log a+\log b$`, r`$\log a-\log b$`], answer: { type: "qcm", correct: [2] }, difficulty: 2 },
    { title: r`Propriétés algébriques du logarithme décimal`, prompt: r`Quelles formules sont vraies pour $a,b>0$ et $n\in\mathbb{Z}$ ?`, type: "multi", options: [r`$\log(ab)=\log a+\log b$ pour $a,b>0$`, r`$\log\frac{a}{b}=\log a-\log b$ pour $a,b>0$`, r`$\log(a^n)=n\log a$ pour $a>0$ et $n\in\mathbb{Z}$`, r`$\log(a+b)=\log a+\log b$ pour $a,b>0$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 2 },
    { title: r`Logarithme décimal de zéro`, prompt: r`L'égalité $\log 0=1$ est-elle vraie ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["non"] }, difficulty: 2 },
    { title: r`Valeur de log racine de 10`, prompt: r`Quelle est la valeur de $\log\sqrt{10}$ ?`, type: "numeric", answer: { type: "numeric", value: 0.5 }, difficulty: 2 },
    { title: r`Somme log 2 plus log 5`, prompt: r`Quelle est la valeur de $\log 2+\log 5$ ?`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 3 },
    { title: r`Valeur de log un centième`, prompt: r`Quelle est la valeur de $\log\frac{1}{100}$ ?`, type: "qcm", options: [r`$2$`, r`$-\frac{1}{2}$`, r`$100$`, r`$-2$`], answer: { type: "qcm", correct: [3] }, difficulty: 3 },
    { title: r`Puissances de dix et logarithme décimal`, prompt: r`Quelles affirmations sont vraies ?`, type: "multi", options: [r`$\log 1000=3$`, r`$\log 0.001=-3$`, r`$\log 10^7=7$`, r`$\log(-10)=-1$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 3 },
    { title: r`Somme log 8 plus log 125`, prompt: r`Quelle est la valeur de $\log 8+\log 125$ ?`, type: "numeric", answer: { type: "numeric", value: 3 }, difficulty: 3 },
    { title: r`Vérification de log un dixième`, prompt: r`L'égalité $\log\frac{1}{10}=-1$ est-elle vraie ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 3 },
    { title: r`Monotonie du logarithme décimal`, prompt: r`La fonction $\log$ est :`, type: "qcm", options: [r`strictement croissante sur $]0,+\infty[$`, r`strictement décroissante sur $]0,+\infty[$`, r`strictement croissante sur $\mathbb{R}$`, r`décroissante sur $]0,+\infty[$`], answer: { type: "qcm", correct: [0] }, difficulty: 4 },
    { title: r`Somme log 2 plus log 50`, prompt: r`Quelle est la valeur de $\log 2+\log 50$ ?`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 4 },
    { title: r`Valeur de log 0.01`, prompt: r`Le nombre $\log 0.01$ est-il égal à $2$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["non"] }, difficulty: 4 },
    { title: r`Résolution de log x égale 2`, prompt: r`L'équation $\log x=2$ admet-elle $x=100$ comme solution ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 4 },
    { title: r`Synthèse sur le logarithme décimal`, prompt: r`Quelles affirmations sont vraies ?`, type: "multi", options: [r`$\log 2+\log 5=1$`, r`$\log 4=2\log 2$`, r`$\log 25=2\log 5$`, r`$\log 2+\log 3=\log 5$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 4 },
  ],
  "tle-logarithme-p7-s1": [
    { title: r`Dérivée du logarithme décimal`, prompt: r`La dérivée de $\log x$ sur $]0,+\infty[$ est :`, type: "qcm", options: [r`$\frac{1}{x\ln 10}$`, r`$\frac{1}{x}$`, r`$\ln 10$`, r`$\frac{1}{x}\times\ln 10$`], answer: { type: "qcm", correct: [0] }, difficulty: 1 },
    { title: r`Dérivée de log en un point`, prompt: r`Quelle est la valeur de $(\log x)'$ en $x=\frac{1}{\ln 10}$ ?`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 1 },
    { title: r`Monotonie et convexité du logarithme décimal`, prompt: r`La fonction $\log$ est :`, type: "qcm", options: [r`croissante et convexe sur $]0,+\infty[$`, r`croissante et concave sur $]0,+\infty[$`, r`décroissante et concave sur $]0,+\infty[$`, r`décroissante et convexe sur $]0,+\infty[$`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Dérivée et convexité de log`, prompt: r`Quelles affirmations sont vraies ?`, type: "multi", options: [r`$(\log x)'=\frac{1}{x\ln 10}$ pour $x>0$`, r`$\log$ est strictement croissante sur $]0,+\infty[$`, r`$\log$ est concave sur $]0,+\infty[$`, r`$(\log x)'=\frac{1}{x}$ pour $x>0$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 1 },
    { title: r`Dérivée de log en deux sur ln 10`, prompt: r`Quelle est la valeur de $(\log x)'$ en $x=\frac{2}{\ln 10}$ ?`, type: "numeric", answer: { type: "numeric", value: 0.5 }, difficulty: 1 },
    { title: r`Dérivée de log en un sur deux ln 10`, prompt: r`Quelle est la valeur de $(\log x)'$ en $x=\frac{1}{2\ln 10}$ ?`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 2 },
    { title: r`Dérivée de log d'une fonction`, prompt: r`La dérivée de $\log(u(x))$ est :`, type: "qcm", options: [r`$\frac{u'(x)}{u(x)}$`, r`$\frac{1}{u(x)\ln 10}$`, r`$\frac{u'(x)}{u(x)\ln 10}$`, r`$\frac{u'(x)\ln 10}{u(x)}$`], answer: { type: "qcm", correct: [2] }, difficulty: 2 },
    { title: r`Dérivées de log(2x), log(x carré) et dérivée seconde`, prompt: r`Quelles affirmations sont vraies ?`, type: "multi", options: [r`$(\log(2x))'=\frac{1}{x\ln 10}$ pour $x>0$`, r`$(\log(x^2))'=\frac{2}{x\ln 10}$ pour $x>0$`, r`$(\log x)''=-\frac{1}{x^2\ln 10}$ pour $x>0$`, r`$(\log x)'=\frac{\ln 10}{x}$ pour $x>0$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 2 },
    { title: r`Dérivée de log en 1`, prompt: r`La dérivée de $\log x$ en $x=1$ est-elle égale à $1$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["non"] }, difficulty: 2 },
    { title: r`Dérivée de log(x carré) en un sur ln 10`, prompt: r`Quelle est la valeur de $(\log(x^2))'$ en $x=\frac{1}{\ln 10}$ ?`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 2 },
    { title: r`Dérivée de log en dix sur ln 10`, prompt: r`Quelle est la valeur de $(\log x)'$ en $x=\frac{10}{\ln 10}$ ?`, type: "numeric", answer: { type: "numeric", value: 0.1 }, difficulty: 3 },
    { title: r`Dérivée seconde du logarithme décimal`, prompt: r`La dérivée seconde de $\log x$ sur $]0,+\infty[$ est :`, type: "qcm", options: [r`$\frac{1}{x^2}\times\frac{1}{\ln 10}$`, r`$-\frac{1}{x\ln 10}$`, r`$\frac{1}{x^2}$`, r`$-\frac{1}{x^2\ln 10}$`], answer: { type: "qcm", correct: [3] }, difficulty: 3 },
    { title: r`Convexité et dérivées du logarithme décimal`, prompt: r`Quelles affirmations sont vraies ?`, type: "multi", options: [r`$\log$ est croissante et concave sur $]0,+\infty[$`, r`$(\log x)'=\frac{1}{x\ln 10}$`, r`$(\log x)''=-\frac{1}{x^2\ln 10}<0$`, r`$\log$ est convexe sur $]0,+\infty[$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 3 },
    { title: r`Produit x carré ln 10 par la dérivée seconde de log`, prompt: r`Pour $x>0$, quelle est la valeur de $x^2\ln 10\times(\log x)''$ ?`, type: "numeric", answer: { type: "numeric", value: -1 }, difficulty: 3 },
    { title: r`Concavité du logarithme décimal`, prompt: r`La fonction $\log$ est-elle concave sur $]0,+\infty[$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 3 },
    { title: r`Dérivée de log(2x+1)`, prompt: r`Soit $f(x)=\log(2x+1)$. Quelle est l'expression de $f'(x)$ ?`, type: "qcm", options: [r`$\frac{2}{(2x+1)\ln 10}$`, r`$\frac{1}{(2x+1)\ln 10}$`, r`$\frac{2}{2x+1}$`, r`$\frac{2\ln 10}{2x+1}$`], answer: { type: "qcm", correct: [0] }, difficulty: 4 },
    { title: r`Dérivée de log(x cube) en un sur ln 10`, prompt: r`Quelle est la valeur de $(\log(x^3))'$ en $x=\frac{1}{\ln 10}$ ?`, type: "numeric", answer: { type: "numeric", value: 3 }, difficulty: 4 },
    { title: r`Monotonie de la dérivée de log`, prompt: r`La dérivée de $\log x$ est-elle croissante sur $]0,+\infty[$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["non"] }, difficulty: 4 },
    { title: r`Position de la courbe de log par rapport à ses tangentes`, prompt: r`La courbe de $\log$ est-elle située sous ses tangentes sur $]0,+\infty[$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 4 },
    { title: r`Synthèse sur la dérivée du logarithme décimal`, prompt: r`Quelles affirmations sont vraies ?`, type: "multi", options: [r`$(\log x)'=\frac{1}{x\ln 10}$ pour $x>0$`, r`$(\log(3x+1))'=\frac{3}{(3x+1)\ln 10}$ pour $x>-\frac13$`, r`$(\log x)''=-\frac{1}{x^2\ln 10}$ pour $x>0$`, r`$(\log x)'=\frac{1}{x}$ pour $x>0$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 4 },
  ],
  "tle-logarithme-p7-s2": [
    { title: r`Valeur approchée de log 2`, prompt: r`La valeur approchée de $\log 2$ à $10^{-3}$ près est :`, type: "qcm", options: [r`$0.301$`, r`$0.477$`, r`$0.699$`, r`$0.845$`], answer: { type: "qcm", correct: [0] }, difficulty: 1 },
    { title: r`Valeur approchée de log 4`, prompt: r`Sachant que $\log 2\approx0.301$, quelle est la valeur approchée de $\log 4$ ?`, type: "numeric", answer: { type: "numeric", value: 0.602, tolerance: 0.001 }, difficulty: 1 },
    { title: r`Valeur approchée de log 5`, prompt: r`Sachant que $\log 2\approx0.301$, la valeur de $\log 5$ est :`, type: "qcm", options: [r`$0.301$`, r`$0.699$`, r`$0.477$`, r`$1.301$`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Relations entre valeurs utiles`, prompt: r`Quelles égalités sont vraies ?`, type: "multi", options: [r`$\log 4=2\log 2$`, r`$\log 8=3\log 2$`, r`$\log 5=1-\log 2$`, r`$\log 6=\log 2\times\log 3$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 1 },
    { title: r`Valeur approchée de log 9`, prompt: r`Sachant que $\log 3\approx0.477$, quelle est la valeur approchée de $\log 9$ ?`, type: "numeric", answer: { type: "numeric", value: 0.954, tolerance: 0.001 }, difficulty: 1 },
    { title: r`Valeur approchée de log 6`, prompt: r`Sachant que $\log 2\approx0.301$ et $\log 3\approx0.477$, quelle est la valeur approchée de $\log 6$ ?`, type: "numeric", answer: { type: "numeric", value: 0.778, tolerance: 0.001 }, difficulty: 2 },
    { title: r`Valeur approchée de log 8`, prompt: r`Sachant que $\log 2\approx0.301$, la valeur de $\log 8$ est :`, type: "qcm", options: [r`$0.602$`, r`$0.699$`, r`$0.903$`, r`$2.408$`], answer: { type: "qcm", correct: [2] }, difficulty: 2 },
    { title: r`Valeurs approchées de log 4, log 5 et log 8`, prompt: r`Quelles affirmations sont vraies ?`, type: "multi", options: [r`$\log 4\approx0.602$`, r`$\log 5\approx0.699$`, r`$\log 8\approx0.903$`, r`$\log 7\approx0.477$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 2 },
    { title: r`Vérification de log 5`, prompt: r`Sachant que $\log 2\approx0.301$, a-t-on $\log 5\approx0.699$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 2 },
    { title: r`Valeur approchée de log 49`, prompt: r`Sachant que $\log 7\approx0.845$, quelle est la valeur approchée de $\log 49$ ?`, type: "numeric", answer: { type: "numeric", value: 1.69, tolerance: 0.001 }, difficulty: 2 },
    { title: r`Valeur approchée de log 20`, prompt: r`Sachant que $\log 2\approx0.301$, quelle est la valeur approchée de $\log 20$ ?`, type: "numeric", answer: { type: "numeric", value: 1.301, tolerance: 0.001 }, difficulty: 3 },
    { title: r`Valeur approchée de log 0.25`, prompt: r`Sachant que $\log 2\approx0.301$, la valeur de $\log 0.25$ est :`, type: "qcm", options: [r`$0.602$`, r`$-0.301$`, r`$0.25$`, r`$-0.602$`], answer: { type: "qcm", correct: [3] }, difficulty: 3 },
    { title: r`Valeurs approchées de log 20, log 50 et log 0.5`, prompt: r`Quelles affirmations sont vraies ?`, type: "multi", options: [r`$\log 20\approx1.301$`, r`$\log 50\approx1.699$`, r`$\log 0.5\approx-0.301$`, r`$\log 0.2\approx0.699$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 3 },
    { title: r`Valeur approchée de log 25`, prompt: r`Sachant que $\log 5\approx0.699$, quelle est la valeur approchée de $\log 25$ ?`, type: "numeric", answer: { type: "numeric", value: 1.398, tolerance: 0.001 }, difficulty: 3 },
    { title: r`Vérification de log 8`, prompt: r`Sachant que $\log 2\approx0.301$, a-t-on $\log 8\approx0.602$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["non"] }, difficulty: 3 },
    { title: r`Valeur approchée de log 50`, prompt: r`Sachant que $\log 2\approx0.301$, la valeur de $\log 50$ est :`, type: "qcm", options: [r`$1.699$`, r`$0.699$`, r`$1.301$`, r`$2.699$`], answer: { type: "qcm", correct: [0] }, difficulty: 4 },
    { title: r`Valeur approchée de log 18`, prompt: r`Sachant que $\log 2\approx0.301$ et $\log 3\approx0.477$, quelle est la valeur approchée de $\log 18$ ?`, type: "numeric", answer: { type: "numeric", value: 1.255, tolerance: 0.001 }, difficulty: 4 },
    { title: r`Vérification de log 0.5`, prompt: r`Sachant que $\log 2\approx0.301$, a-t-on $\log 0.5\approx-0.301$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 4 },
    { title: r`Vérification de log 14`, prompt: r`Sachant que $\log 7\approx0.845$, a-t-on $\log 14\approx0.845$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["non"] }, difficulty: 4 },
    { title: r`Synthèse sur les valeurs utiles`, prompt: r`Quelles affirmations sont vraies ?`, type: "multi", options: [r`$\log 2\approx0.301$`, r`$\log 5\approx0.699$`, r`$\log 6\approx0.778$`, r`$\log 9\approx0.477$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 4 },
  ],
  "tle-logarithme-p7-s3": [
    { title: r`Résolution de log x égale 3`, prompt: r`Si $\log x=3$, alors $x$ est égal à :`, type: "qcm", options: [r`$1000$`, r`$30$`, r`$3$`, r`$300$`], answer: { type: "qcm", correct: [0] }, difficulty: 1 },
    { title: r`Résolution de log x égale 2`, prompt: r`Si $\log x=2$, quelle est la valeur de $x$ ?`, type: "numeric", answer: { type: "numeric", value: 100 }, difficulty: 1 },
    { title: r`Résolution de log x égale 1`, prompt: r`Si $\log x=1$, alors $x$ est égal à :`, type: "qcm", options: [r`$1$`, r`$10$`, r`$100$`, r`$e$`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Valeurs de log de puissances de dix`, prompt: r`Quelles affirmations sont vraies ?`, type: "multi", options: [r`$\log 100=2$`, r`$\log 1000=3$`, r`$\log 0.01=-2$`, r`$\log 0=1$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 1 },
    { title: r`Nombre de chiffres de 10 puissance 4`, prompt: r`Quel est le nombre de chiffres de $10^4$ ?`, type: "numeric", answer: { type: "numeric", value: 5 }, difficulty: 1 },
    { title: r`Nombre de chiffres de 10 puissance 6`, prompt: r`Combien de chiffres possède le nombre $10^6$ ?`, type: "numeric", answer: { type: "numeric", value: 7 }, difficulty: 2 },
    { title: r`Encadrement de x par log x égale 2.5`, prompt: r`Si $\log x=2.5$, alors $x$ est compris entre :`, type: "qcm", options: [r`$2$ et $3$`, r`$25$ et $30$`, r`$100$ et $1000$`, r`$1000$ et $10000$`], answer: { type: "qcm", correct: [2] }, difficulty: 2 },
    { title: r`Résolutions d'équations en base 10`, prompt: r`Quelles affirmations sont vraies ?`, type: "multi", options: [r`Si $\log x=3$, alors $x=1000$`, r`Si $\log x=1$, alors $x=10$`, r`Si $\log x=-1$, alors $x=0.1$`, r`Si $\log x=0$, alors $x=0$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 2 },
    { title: r`Vérification de la solution de log x égale 2`, prompt: r`Si $\log x=2$, a-t-on $x=20$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["non"] }, difficulty: 2 },
    { title: r`Nombre de chiffres de 2 puissance 10`, prompt: r`Combien de chiffres possède le nombre $2^{10}$ ?`, type: "numeric", answer: { type: "numeric", value: 4 }, difficulty: 2 },
    { title: r`Nombre de chiffres de 2 puissance 100`, prompt: r`Combien de chiffres possède le nombre $2^{100}$ ?`, type: "numeric", answer: { type: "numeric", value: 31 }, difficulty: 3 },
    { title: r`Encadrement de x par log x égale 4.7`, prompt: r`Si $\log x=4.7$, alors $x$ est compris entre :`, type: "qcm", options: [r`$4$ et $5$`, r`$10^3$ et $10^4$`, r`$10^5$ et $10^6$`, r`$10^4$ et $10^5$`], answer: { type: "qcm", correct: [3] }, difficulty: 3 },
    { title: r`Équations et inéquations en base 10`, prompt: r`Quelles affirmations sont vraies ?`, type: "multi", options: [r`$\log x=3\iff x=1000$`, r`$\log x+\log(x-9)=1$ a pour solution $x=10$`, r`$\log(2x-1)\ge2\iff x\ge50.5$`, r`$\log x=2\iff x=20$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 3 },
    { title: r`pH d'une solution de concentration 10 puissance moins 3`, prompt: r`Quel est le pH d'une solution dont la concentration en ions oxonium est $10^{-3}$ mol/L ?`, type: "numeric", answer: { type: "numeric", value: 3 }, difficulty: 3 },
    { title: r`pH d'une solution de concentration 10 puissance moins 5`, prompt: r`Le pH d'une solution de concentration $10^{-5}$ mol/L est-il égal à $5$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 3 },
    { title: r`pH d'une solution de concentration 2 fois 10 puissance moins 4`, prompt: r`Le pH d'une solution dont la concentration en ions oxonium est $2\times10^{-4}$ mol/L est :`, type: "qcm", options: [r`$4-\log 2\approx3.699$`, r`$4+\log 2\approx4.301$`, r`$2\times10^{-4}$`, r`$-4+\log 2\approx-3.699$`], answer: { type: "qcm", correct: [0] }, difficulty: 4 },
    { title: r`Nombre de chiffres de 2 puissance 20`, prompt: r`Combien de chiffres possède le nombre $2^{20}$ ?`, type: "numeric", answer: { type: "numeric", value: 7 }, difficulty: 4 },
    { title: r`Effet d'une multiplication par 10 sur les décibels`, prompt: r`Multiplier l'intensité sonore par $10$ ajoute-t-elle $10$ dB ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 4 },
    { title: r`Effet d'une multiplication par 2 sur les décibels`, prompt: r`Multiplier l'intensité sonore par $2$ ajoute-t-elle exactement $3$ dB ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["non"] }, difficulty: 4 },
    { title: r`Synthèse sur l'échelle logarithmique`, prompt: r`Quelles affirmations sont vraies ?`, type: "multi", options: [r`$\log x=3\iff x=1000$`, r`le pH est défini par $\mathrm{pH}=-\log[\mathrm{H_3O^+}]$`, r`multiplier l'intensité sonore par $100$ ajoute $20$ dB`, r`si $\log x=2.5$, alors $x=250$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 4 },
  ],
  "tle-logarithme-p8-s0": [
    { title: r`Solution de ln x égale zéro`, prompt: r`L'équation $\ln x=0$ a pour solution :`, type: "qcm", options: [r`$x=1$`, r`$x=0$`, r`$x=e$`, r`$x=-1$`], answer: { type: "qcm", correct: [0] }, difficulty: 1 },
    { title: r`Valeur de ln 1`, prompt: r`Quelle est la valeur de $\ln 1$ ?`, type: "numeric", answer: { type: "numeric", value: 0 }, difficulty: 1 },
    { title: r`Logarithme d'un nombre négatif`, prompt: r`L'expression $\ln(-2)$ :`, type: "qcm", options: [r`vaut $-\ln 2$`, r`n'existe pas`, r`vaut $\ln 2$`, r`vaut $0$`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Domaine et valeurs de ln`, prompt: r`Quelles affirmations sont vraies ?`, type: "multi", options: [r`$\ln x$ n'existe que pour $x>0$`, r`$\ln 0$ n'existe pas`, r`$\ln 1=0$`, r`$\ln(-1)=0$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 1 },
    { title: r`Valeur de ln e`, prompt: r`Quelle est la valeur de $\ln e$ ?`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 1 },
    { title: r`Valeur de ln 1 plus ln 1`, prompt: r`Quelle est la valeur de $\ln 1+\ln 1$ ?`, type: "numeric", answer: { type: "numeric", value: 0 }, difficulty: 2 },
    { title: r`Logarithme d'une somme`, prompt: r`L'égalité $\ln(a+b)=\ln a+\ln b$ est :`, type: "qcm", options: [r`vraie pour $a,b>0$`, r`vraie pour $a,b<0$`, r`fausse en général`, r`vraie si $a=b$`], answer: { type: "qcm", correct: [2] }, difficulty: 2 },
    { title: r`Formules vraies pour le logarithme népérien`, prompt: r`Quelles égalités sont vraies pour $a,b>0$ ?`, type: "multi", options: [r`$\ln(ab)=\ln a+\ln b$`, r`$\ln\frac{a}{b}=\ln a-\ln b$`, r`$\ln\frac{1}{a}=-\ln a$`, r`$\ln(a+b)=\ln a+\ln b$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 2 },
    { title: r`Vérification de ln(1+1)`, prompt: r`L'égalité $\ln(1+1)=\ln 1+\ln 1$ est-elle vraie ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["non"] }, difficulty: 2 },
    { title: r`Valeur de ln de un sur e`, prompt: r`Quelle est la valeur de $\ln\frac{1}{e}$ ?`, type: "numeric", answer: { type: "numeric", value: -1 }, difficulty: 2 },
    { title: r`Solution de ln(x-1) plus ln(x+3) égale ln 5`, prompt: r`Quelle est la solution de l'équation $\ln(x-1)+\ln(x+3)=\ln 5$ ?`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 3 },
    { title: r`Inéquation ln x inférieur ou égal à zéro`, prompt: r`L'inéquation $\ln x\le0$ a pour ensemble de solutions :`, type: "qcm", options: [r`$]-\infty,0]$`, r`$]-\infty,1]$`, r`$[0,1]$`, r`$]0,1]$`], answer: { type: "qcm", correct: [3] }, difficulty: 3 },
    { title: r`Pièges avec ln(x carré)`, prompt: r`Quelles affirmations sont vraies ?`, type: "multi", options: [r`$\ln(x^2)=2\ln|x|$ pour tout $x\ne0$`, r`$\ln(x^3)=3\ln x$ pour $x>0$`, r`$\ln(x^2)$ est défini pour tout $x\ne0$`, r`$\ln(x^2)=2\ln x$ pour tout $x\ne0$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 3 },
    { title: r`Valeur de ln 4 moins 2 ln 2`, prompt: r`Quelle est la valeur de $\ln 4-2\ln 2$ ?`, type: "numeric", answer: { type: "numeric", value: 0 }, difficulty: 3 },
    { title: r`Solution rejetée de ln(x-1) plus ln(x+3) égale ln 5`, prompt: r`L'équation $\ln(x-1)+\ln(x+3)=\ln 5$ admet-elle $x=-4$ comme solution ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["non"] }, difficulty: 3 },
    { title: r`Limite de ln x sur x en zéro`, prompt: r`La limite $\lim_{x\to0^+}\frac{\ln x}{x}$ est égale à :`, type: "qcm", options: [r`$-\infty$`, r`$0$`, r`$+\infty$`, r`$1$`], answer: { type: "qcm", correct: [0] }, difficulty: 4 },
    { title: r`Borne supérieure des solutions de ln(x carré) inférieur ou égal à ln 4`, prompt: r`Quelle est la borne supérieure de l'ensemble des solutions de $\ln(x^2)\le\ln 4$ ?`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 4 },
    { title: r`Solution négative de ln(x carré) inférieur ou égal à ln 4`, prompt: r`L'inéquation $\ln(x^2)\le\ln 4$ admet-elle $x=-1$ comme solution ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 4 },
    { title: r`Dérivée de ln(u)`, prompt: r`La dérivée de $\ln(u)$ est-elle égale à $\frac{1}{u}$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["non"] }, difficulty: 4 },
    { title: r`Synthèse sur les erreurs fréquentes`, prompt: r`Quelles affirmations sont vraies ?`, type: "multi", options: [r`$\ln(ab)=\ln a+\ln b$ pour $a,b>0$`, r`$\ln\frac{a}{b}=\ln a-\ln b$ pour $a,b>0$`, r`$\ln\frac{1}{a}=-\ln a$ pour $a>0$`, r`$\ln(a+b)=\ln a+\ln b$ pour $a,b>0$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 4 },
  ],
  "tle-logarithme-p9-s0": [
    { title: r`Valeur de $\ln(e^3)$`, prompt: r`Que vaut $\ln(e^3)$ ?`, type: "numeric", answer: { type: "numeric", value: 3 }, difficulty: 1 },
    { title: r`Signe de $\ln x$`, prompt: r`Vrai ou faux : pour tout $x>0$, $\ln x>0$ équivaut à $x>1$.`, type: "short", answer: { type: "short", accepted: ["vrai", "vraie"] }, difficulty: 1 },
    { title: r`Valeur de $e^{\ln 5}$`, prompt: r`Que vaut $e^{\ln 5}$ ?`, type: "qcm", options: [r`$e^5$`, r`$5$`, r`$\ln 5$`, r`$1$`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Valeur de $\ln(e^{-2})$`, prompt: r`Que vaut $\ln(e^{-2})$ ?`, type: "numeric", answer: { type: "numeric", value: -2 }, difficulty: 1 },
    { title: r`Ensemble des solutions de $\ln x\le 0$`, prompt: r`Quel est l'ensemble des solutions dans $]0\,;\,+\infty[$ de l'inéquation $\ln x\le 0$ ?`, type: "qcm", options: [r`$[1\,;\,+\infty[$`, r`$]-\infty\,;\,1]$`, r`$]0\,;\,1]$`, r`$]0\,;\,1[$`], answer: { type: "qcm", correct: [2] }, difficulty: 1 },
    { title: r`Valeur de $\ln(\sqrt{e})$`, prompt: r`Que vaut $\ln(\sqrt{e})$ ?`, type: "numeric", answer: { type: "numeric", value: 0.5 }, difficulty: 2 },
    { title: r`Injectivité du logarithme`, prompt: r`Vrai ou faux : pour tous $a,b>0$, $\ln a=\ln b$ équivaut à $a=b$.`, type: "short", answer: { type: "short", accepted: ["vrai", "vraie"] }, difficulty: 2 },
    { title: r`Affirmation fausse sur $\ln$`, prompt: r`Laquelle des affirmations suivantes est fausse ?`, type: "qcm", options: [r`$\ln(e^y)=y$ pour tout réel $y$.`, r`$e^{\ln x}=x$ pour tout $x>0$.`, r`$\ln x<0$ équivaut à $0<x<1$.`, r`$\ln x=0$ équivaut à $x=0$.`], answer: { type: "qcm", correct: [3] }, difficulty: 2 },
    { title: r`Valeur de $e^{\ln 7}$`, prompt: r`Que vaut $e^{\ln 7}$ ?`, type: "numeric", answer: { type: "numeric", value: 7 }, difficulty: 2 },
    { title: r`Définition et valeurs : affirmations`, prompt: r`Parmi les affirmations suivantes sur le logarithme népérien, lesquelles sont vraies ?`, type: "multi", options: [r`Pour tout $x>0$, $\ln x=0$ équivaut à $x=1$.`, r`Pour tout $x>0$, $\ln x>0$ équivaut à $x>1$.`, r`La fonction $\ln$ est strictement décroissante sur $]0\,;\,+\infty[$.`, r`Pour tous $a,b>0$, $\ln a\le\ln b$ équivaut à $a\le b$.`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 2 },
    { title: r`Simplification de $\ln\left(\frac{e^4}{e^9}\right)$`, prompt: r`Que vaut $\ln\left(\frac{e^4}{e^9}\right)$ ?`, type: "numeric", answer: { type: "numeric", value: -5 }, difficulty: 3 },
    { title: r`Stricte croissance de $\ln$`, prompt: r`Vrai ou faux : la fonction $\ln$ est strictement croissante sur $]0\,;\,+\infty[$.`, type: "short", answer: { type: "short", accepted: ["vrai", "vraie"] }, difficulty: 3 },
    { title: r`Valeur de $e^{\ln 3}\times e^{\ln 4}$`, prompt: r`Que vaut $e^{\ln 3}\times e^{\ln 4}$ ?`, type: "qcm", options: [r`$12$`, r`$7$`, r`$e^7$`, r`$e^{12}$`], answer: { type: "qcm", correct: [0] }, difficulty: 3 },
    { title: r`Équation $\ln(2x-3)=0$`, prompt: r`Résoudre dans $]0\,;\,+\infty[$ l'équation $\ln(2x-3)=0$.`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 3 },
    { title: r`Définition et valeurs : synthèse`, prompt: r`Parmi les affirmations suivantes sur le logarithme népérien, lesquelles sont vraies ?`, type: "multi", options: [r`L'équation $\ln x=-2$ a pour solution $x=e^{-2}$.`, r`L'inéquation $\ln x\ge 0$ a pour ensemble de solutions $[1\,;\,+\infty[$.`, r`Pour tout $x>0$, $\ln x<0$ équivaut à $x<0$.`, r`Pour tout réel $y$, $\ln(e^y)=y$.`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 3 },
    { title: r`Équation $\ln(x^2-1)=\ln 3$`, prompt: r`Résoudre dans $]1\,;\,+\infty[$ l'équation $\ln(x^2-1)=\ln 3$.`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 4 },
    { title: r`Nombre de solutions de $\ln x=0$`, prompt: r`Vrai ou faux : l'équation $\ln x=0$ admet exactement deux solutions dans $]0\,;\,+\infty[$.`, type: "short", answer: { type: "short", accepted: ["faux", "fausse"] }, difficulty: 4 },
    { title: r`Affirmation vraie sur $\ln$`, prompt: r`Laquelle des affirmations suivantes est vraie ?`, type: "qcm", options: [r`Pour tout $x\in\mathbb{R}$, $\ln x$ est défini.`, r`Pour tout $x>0$, $\ln x=0$ si et seulement si $x=e$.`, r`La fonction $\ln$ est strictement croissante sur $\mathbb{R}$.`, r`Pour tous $a,b>0$, $\ln a=\ln b$ si et seulement si $a=b$.`], answer: { type: "qcm", correct: [3] }, difficulty: 4 },
    { title: r`Définition de $\ln$ : bilan`, prompt: r`Parmi les affirmations suivantes sur la fonction $\ln$, lesquelles sont vraies ?`, type: "multi", options: [r`$\ln(e^y)=y$ pour tout réel $y$ et $e^{\ln x}=x$ pour tout $x>0$.`, r`Pour tous $a,b>0$, $\ln a\le\ln b$ si et seulement si $a\le b$.`, r`$\ln$ est strictement croissante sur $]0\,;\,+\infty[$.`, r`$\ln 0=0$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 4 },
    { title: r`Équation $\ln(x^2-4)=\ln(3x)$`, prompt: r`Résoudre dans $]2\,;\,+\infty[$ l'équation $\ln(x^2-4)=\ln(3x)$.`, type: "numeric", answer: { type: "numeric", value: 4 }, difficulty: 4 },
  ],
  "tle-logarithme-p9-s1": [
    { title: r`Simplification de $\ln(e^4)+\ln(e^{-1})$`, prompt: r`Que vaut $\ln(e^4)+\ln(e^{-1})$ ?`, type: "numeric", answer: { type: "numeric", value: 3 }, difficulty: 1 },
    { title: r`Logarithme d'un produit`, prompt: r`Vrai ou faux : pour tous $a,b>0$, $\ln(ab)=\ln a+\ln b$.`, type: "short", answer: { type: "short", accepted: ["vrai", "vraie"] }, difficulty: 1 },
    { title: r`Valeur de $\ln\frac{1}{5}$`, prompt: r`Que vaut $\ln\left(\frac{1}{5}\right)$ ?`, type: "qcm", options: [r`$\ln 5$`, r`$-\ln 5$`, r`$-\frac{1}{\ln 5}$`, r`$\ln(-5)$`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Valeur de $\ln(\sqrt{e^8})$`, prompt: r`Que vaut $\ln(\sqrt{e^8})$ ?`, type: "numeric", answer: { type: "numeric", value: 4 }, difficulty: 1 },
    { title: r`Simplification de $\ln(a^3b)$`, prompt: r`Pour $a,b>0$, à quoi est égal $\ln(a^3b)$ ?`, type: "qcm", options: [r`$\ln a+\ln b$`, r`$3\ln a\times\ln b$`, r`$3\ln a+\ln b$`, r`$3\ln(ab)$`], answer: { type: "qcm", correct: [2] }, difficulty: 1 },
    { title: r`Simplification de $2\ln(e^3)-\ln(e^4)$`, prompt: r`Que vaut $2\ln(e^3)-\ln(e^4)$ ?`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 2 },
    { title: r`Logarithme d'un carré`, prompt: r`Vrai ou faux : pour tout $x\ne 0$, $\ln(x^2)=2\ln x$.`, type: "short", answer: { type: "short", accepted: ["faux", "fausse"] }, difficulty: 2 },
    { title: r`Simplification de $\ln\left(\frac{a}{b^2}\right)$`, prompt: r`Pour $a,b>0$, à quoi est égal $\ln\left(\frac{a}{b^2}\right)$ ?`, type: "qcm", options: [r`$\ln a-\frac{1}{2}\ln b$`, r`$\ln a+2\ln b$`, r`$2\ln a-\ln b$`, r`$\ln a-2\ln b$`], answer: { type: "qcm", correct: [3] }, difficulty: 2 },
    { title: r`Simplification de $3\ln(e^2)$`, prompt: r`Que vaut $3\ln(e^2)$ ?`, type: "numeric", answer: { type: "numeric", value: 6 }, difficulty: 2 },
    { title: r`Propriétés algébriques : affirmations`, prompt: r`Parmi les affirmations suivantes sur les propriétés algébriques de $\ln$, lesquelles sont vraies ?`, type: "multi", options: [r`Pour tous $a,b>0$, $\ln(ab)=\ln a+\ln b$.`, r`Pour tous $a,b>0$, $\ln(a+b)=\ln a+\ln b$.`, r`Pour tout $a>0$ et $n\in\mathbb{Z}$, $\ln(a^n)=n\ln a$.`, r`Pour tout $a>0$, $\ln(\sqrt{a})=\frac{1}{2}\ln a$.`], answer: { type: "multi", correct: [0, 2, 3] }, difficulty: 2 },
    { title: r`Simplification de $\ln 4+\ln 9-2\ln 6$`, prompt: r`Que vaut $\ln 4+\ln 9-2\ln 6$ ?`, type: "numeric", answer: { type: "numeric", value: 0 }, difficulty: 3 },
    { title: r`Logarithme de $x^2$ pour $x$ non nul`, prompt: r`Vrai ou faux : pour tout $x\ne 0$, $\ln(x^2)=2\ln|x|$.`, type: "short", answer: { type: "short", accepted: ["vrai", "vraie"] }, difficulty: 3 },
    { title: r`Simplification de $\ln\left(\frac{1}{a^3}\right)$`, prompt: r`Pour $a>0$, à quoi est égal $\ln\left(\frac{1}{a^3}\right)$ ?`, type: "qcm", options: [r`$-3\ln a$`, r`$3\ln a$`, r`$-\frac{1}{3}\ln a$`, r`$\frac{1}{3}\ln a$`], answer: { type: "qcm", correct: [0] }, difficulty: 3 },
    { title: r`Simplification de $\ln(e^{-3})+2\ln(e^4)$`, prompt: r`Que vaut $\ln(e^{-3})+2\ln(e^4)$ ?`, type: "numeric", answer: { type: "numeric", value: 5 }, difficulty: 3 },
    { title: r`Propriétés algébriques : cas faux et vraie identité`, prompt: r`Parmi les affirmations suivantes sur le logarithme népérien, lesquelles sont vraies ?`, type: "multi", options: [r`Pour tous $a,b>0$, $\ln(a-b)=\ln a-\ln b$.`, r`Pour tous $a,b>0$, $\ln\left(\frac{a}{b}\right)=\ln a-\ln b$.`, r`Pour tout $x\ne 0$, $\ln(x^2)=2\ln|x|$.`, r`Pour tout $a>0$, $\ln\frac{1}{a}=-\ln a$.`], answer: { type: "multi", correct: [1, 2, 3] }, difficulty: 3 },
    { title: r`Simplification de $\ln\left(\frac{e^5\sqrt{e}}{e^{-2}}\right)$`, prompt: r`Que vaut $\ln\left(\frac{e^5\sqrt{e}}{e^{-2}}\right)$ ?`, type: "numeric", answer: { type: "numeric", value: 7.5 }, difficulty: 4 },
    { title: r`Logarithme de $a^2b^3$`, prompt: r`Vrai ou faux : pour tous $a,b>0$, $\ln(a^2b^3)=\frac{1}{2}\ln a+\frac{1}{3}\ln b$.`, type: "short", answer: { type: "short", accepted: ["faux", "fausse"] }, difficulty: 4 },
    { title: r`Simplification de $\ln\left(\frac{\sqrt{a}}{b^3}\right)$`, prompt: r`Pour $a,b>0$, à quoi est égal $\ln\left(\frac{\sqrt{a}}{b^3}\right)$ ?`, type: "qcm", options: [r`$2\ln a-3\ln b$`, r`$\frac{1}{2}\ln a-3\ln b$`, r`$\frac{1}{2}\ln a+3\ln b$`, r`$3\ln b-\frac{1}{2}\ln a$`], answer: { type: "qcm", correct: [1] }, difficulty: 4 },
    { title: r`Propriétés algébriques : bilan`, prompt: r`Parmi les affirmations suivantes sur le logarithme népérien, lesquelles sont vraies ?`, type: "multi", options: [r`Pour tout $x\ne 0$, $(\ln|x|)'=\frac{1}{x}$.`, r`Pour tous $a,b>0$, $\ln(a^2b)=\frac{1}{2}\ln a+\ln b$.`, r`Pour tout $a>0$ et $r\in\mathbb{Q}$, $\ln(a^r)=r\ln a$.`, r`Il n'existe pas de formule générale pour $\ln(a+b)$ en fonction de $\ln a$ et $\ln b$.`], answer: { type: "multi", correct: [0, 2, 3] }, difficulty: 4 },
    { title: r`Simplification de $\ln\left(\frac{e^3}{e^{-1}}\right)-2\ln(e^2)+\ln(\sqrt{e})$`, prompt: r`Que vaut $\ln\left(\frac{e^3}{e^{-1}}\right)-2\ln(e^2)+\ln(\sqrt{e})$ ?`, type: "numeric", answer: { type: "numeric", value: 0.5 }, difficulty: 4 },
  ],
  "tle-logarithme-p9-s2": [
    { title: r`Nombre dérivé de $\ln$ en $2$`, prompt: r`Soit $f(x)=\ln x$. Que vaut $f'(2)$ ?`, type: "numeric", answer: { type: "numeric", value: 0.5 }, difficulty: 1 },
    { title: r`Dérivée de $\ln x$`, prompt: r`Vrai ou faux : pour tout $x>0$, $(\ln x)'=\frac{1}{x}$.`, type: "short", answer: { type: "short", accepted: ["vrai", "vraie"] }, difficulty: 1 },
    { title: r`Dérivée de $\ln(3x)$`, prompt: r`Pour $x>0$, que vaut la dérivée de $x\mapsto\ln(3x)$ ?`, type: "qcm", options: [r`$\frac{1}{3x}$`, r`$\frac{3}{x}$`, r`$\frac{1}{x}$`, r`$\frac{3}{x^2}$`], answer: { type: "qcm", correct: [2] }, difficulty: 1 },
    { title: r`Nombre dérivé de $\ln(x^2+1)$ en $1$`, prompt: r`Soit $f(x)=\ln(x^2+1)$. Que vaut $f'(1)$ ?`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 1 },
    { title: r`Dérivée seconde de $\ln$`, prompt: r`Pour $x>0$, que vaut $(\ln x)''$ ?`, type: "qcm", options: [r`$-\frac{1}{x^2}$`, r`$\frac{1}{x^2}$`, r`$-\frac{1}{x}$`, r`$\frac{1}{x}$`], answer: { type: "qcm", correct: [0] }, difficulty: 1 },
    { title: r`Nombre dérivé de $\ln(2x+1)$ en $0$`, prompt: r`Soit $f(x)=\ln(2x+1)$. Que vaut $f'(0)$ ?`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 2 },
    { title: r`Dérivée de $\ln|x|$`, prompt: r`Vrai ou faux : pour tout $x\ne 0$, $(\ln|x|)'=\frac{1}{x}$.`, type: "short", answer: { type: "short", accepted: ["vrai", "vraie"] }, difficulty: 2 },
    { title: r`Dérivée de $x\ln x$`, prompt: r`Pour $x>0$, que vaut la dérivée de $x\mapsto x\ln x$ ?`, type: "qcm", options: [r`$\ln x$`, r`$1+\ln x$`, r`$\frac{1}{x}$`, r`$x+\ln x$`], answer: { type: "qcm", correct: [1] }, difficulty: 2 },
    { title: r`Nombre dérivé de $\ln(x^3)$ en $1$`, prompt: r`Soit $f(x)=\ln(x^3)$, définie sur $]0\,;\,+\infty[$. Que vaut $f'(1)$ ?`, type: "numeric", answer: { type: "numeric", value: 3 }, difficulty: 2 },
    { title: r`Dérivée de $\ln u$ : affirmations`, prompt: r`Parmi les affirmations suivantes sur la dérivée de $\ln u$, lesquelles sont vraies ?`, type: "multi", options: [r`Si $u$ est dérivable et strictement positive sur un intervalle $I$, alors $(\ln u)'=\frac{u'}{u}$ sur $I$.`, r`Si $u$ est dérivable et ne s'annule pas sur un intervalle $I$, alors $(\ln|u|)'=\frac{u'}{u}$ sur $I$.`, r`Pour tout $x>0$, $(\ln x)''=\frac{1}{x^2}$.`, r`Pour tout $x\ne 0$, $(\ln x)'=\frac{1}{x}$.`], answer: { type: "multi", correct: [0, 1] }, difficulty: 2 },
    { title: r`Nombre dérivé de $\ln(x^2-3x+3)$ en $0$`, prompt: r`Soit $f(x)=\ln(x^2-3x+3)$. Que vaut $f'(0)$ ?`, type: "numeric", answer: { type: "numeric", value: -1 }, difficulty: 3 },
    { title: r`Dérivée de $\ln(x^2+1)$`, prompt: r`Vrai ou faux : la fonction $x\mapsto\ln(x^2+1)$ est dérivable sur $\mathbb{R}$ et a pour dérivée $\frac{2x}{x^2+1}$.`, type: "short", answer: { type: "short", accepted: ["vrai", "vraie"] }, difficulty: 3 },
    { title: r`Dérivée de $\ln\left(\frac{x+1}{x-1}\right)$`, prompt: r`Pour $x>1$, que vaut la dérivée de $x\mapsto\ln\left(\frac{x+1}{x-1}\right)$ ?`, type: "qcm", options: [r`$\frac{2}{x^2-1}$`, r`$\frac{1}{x^2-1}$`, r`$-\frac{2}{x^2+1}$`, r`$-\frac{2}{x^2-1}$`], answer: { type: "qcm", correct: [3] }, difficulty: 3 },
    { title: r`Nombre dérivé de $\ln(x^2+3x+1)$ en $0$`, prompt: r`Soit $f(x)=\ln(x^2+3x+1)$. Que vaut $f'(0)$ ?`, type: "numeric", answer: { type: "numeric", value: 3 }, difficulty: 3 },
    { title: r`Dérivée de $\ln u$ et dérivée seconde`, prompt: r`Parmi les affirmations suivantes sur les dérivées du logarithme népérien, lesquelles sont vraies ?`, type: "multi", options: [r`Si $u$ est dérivable et strictement positive sur un intervalle $I$, alors $\ln u$ est dérivable sur $I$ et $(\ln u)'=\frac{u'}{u}$.`, r`Si $u$ est dérivable et ne s'annule pas sur un intervalle $I$, alors $(\ln|u|)'=\frac{u'}{u}$ sur $I$.`, r`Pour $u>0$, $(\ln u)'=\frac{u'}{(\ln u)^2}$.`, r`Pour tout $x>0$, la dérivée seconde de $\ln x$ est $-\frac{1}{x^2}$.`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 3 },
    { title: r`Nombre dérivé de $\ln(\cos x)$ en $0$`, prompt: r`Soit $f(x)=\ln(\cos x)$, définie sur $]-\frac{\pi}{2}\,;\,\frac{\pi}{2}[$. Que vaut $f'(0)$ ?`, type: "numeric", answer: { type: "numeric", value: 0 }, difficulty: 4 },
    { title: r`Dérivée seconde de $\ln x$`, prompt: r`Vrai ou faux : pour tout $x>0$, $(\ln x)''=-\frac{1}{x^2}$.`, type: "short", answer: { type: "short", accepted: ["vrai", "vraie"] }, difficulty: 4 },
    { title: r`Dérivée de $x\ln x-x$`, prompt: r`Pour $x>0$, que vaut la dérivée de $x\mapsto x\ln x-x$ ?`, type: "qcm", options: [r`$\ln x$`, r`$\ln x+1$`, r`$\frac{1}{x}$`, r`$1$`], answer: { type: "qcm", correct: [0] }, difficulty: 4 },
    { title: r`Dérivées logarithmiques : bilan`, prompt: r`Parmi les affirmations suivantes sur les dérivées de $x\mapsto\ln x$ et $x\mapsto\log_b x$, lesquelles sont vraies ?`, type: "multi", options: [r`Pour tout $x>0$, $(\ln x)'=\frac{1}{x}$ et $(\ln x)''=-\frac{1}{x^2}$.`, r`Pour tout $x>0$, $(\ln(2x))'=\frac{1}{x}$.`, r`La fonction $x\mapsto\ln(x^2)$ est dérivable sur $\mathbb{R}$.`, r`Pour $b>0$ et $b\ne 1$, $(\log_b x)'=\frac{1}{x\ln b}$ sur $]0\,;\,+\infty[$.`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 4 },
    { title: r`Nombre dérivé de $\ln\left(\frac{x+1}{x+2}\right)$ en $0$`, prompt: r`Soit $f(x)=\ln\left(\frac{x+1}{x+2}\right)$, définie sur $]-1\,;\,+\infty[$. Que vaut $f'(0)$ ?`, type: "numeric", answer: { type: "numeric", value: 0.5 }, difficulty: 4 },
  ],
  "tle-logarithme-p9-s3": [
    { title: r`Limite de $\ln x$ en $1$`, prompt: r`Que vaut $\lim_{x\to 1}\ln x$ ?`, type: "numeric", answer: { type: "numeric", value: 0 }, difficulty: 1 },
    { title: r`Limite de $\ln x$ en $0^+$`, prompt: r`Vrai ou faux : $\lim_{x\to 0^+}\ln x=-\infty$.`, type: "short", answer: { type: "short", accepted: ["vrai", "vraie"] }, difficulty: 1 },
    { title: r`Limite de $\ln x$ en $+\infty$`, prompt: r`Que vaut $\lim_{x\to +\infty}\ln x$ ?`, type: "qcm", options: [r`$+\infty$`, r`$0$`, r`$-\infty$`, r`$1$`], answer: { type: "qcm", correct: [0] }, difficulty: 1 },
    { title: r`Limite de $\frac{\ln x}{x}$ en $+\infty$`, prompt: r`Que vaut $\lim_{x\to +\infty}\frac{\ln x}{x}$ ?`, type: "numeric", answer: { type: "numeric", value: 0 }, difficulty: 1 },
    { title: r`Asymptote verticale de la courbe de $\ln$`, prompt: r`Quelle est l'asymptote verticale de la courbe de la fonction $\ln$ ?`, type: "qcm", options: [r`$y=0$`, r`$x=1$`, r`$y=1$`, r`$x=0$`], answer: { type: "qcm", correct: [3] }, difficulty: 1 },
    { title: r`Limite de $x\ln x$ en $0^+$`, prompt: r`Que vaut $\lim_{x\to 0^+}x\ln x$ ?`, type: "numeric", answer: { type: "numeric", value: 0 }, difficulty: 2 },
    { title: r`Limite de $\frac{\ln x}{x}$ en $+\infty$ : vrai ou faux`, prompt: r`Vrai ou faux : $\lim_{x\to +\infty}\frac{\ln x}{x}=+\infty$.`, type: "short", answer: { type: "short", accepted: ["faux", "fausse"] }, difficulty: 2 },
    { title: r`Limite de $\frac{\ln x}{x}$ en $0^+$`, prompt: r`Que vaut $\lim_{x\to 0^+}\frac{\ln x}{x}$ ?`, type: "qcm", options: [r`$0$`, r`$+\infty$`, r`$-\infty$`, r`$1$`], answer: { type: "qcm", correct: [2] }, difficulty: 2 },
    { title: r`Limite de $\frac{(\ln x)^2}{x}$ en $+\infty$`, prompt: r`Que vaut $\lim_{x\to +\infty}\frac{(\ln x)^2}{x}$ ?`, type: "numeric", answer: { type: "numeric", value: 0 }, difficulty: 2 },
    { title: r`Limites de $\ln$ : affirmations`, prompt: r`Parmi les affirmations suivantes sur les limites de $\ln$, lesquelles sont vraies ?`, type: "multi", options: [r`$\lim_{x\to 0^+}\ln x=-\infty$`, r`$\lim_{x\to +\infty}\ln x=0$`, r`$\lim_{x\to +\infty}\frac{\ln x}{x^2}=0$`, r`$\lim_{x\to 1}\frac{\ln x}{x-1}=0$`], answer: { type: "multi", correct: [0, 2] }, difficulty: 2 },
    { title: r`Limite de $x^3\ln x$ en $0^+$`, prompt: r`Que vaut $\lim_{x\to 0^+}x^3\ln x$ ?`, type: "numeric", answer: { type: "numeric", value: 0 }, difficulty: 3 },
    { title: r`Croissances comparées avec $\alpha>0$`, prompt: r`Vrai ou faux : pour tout $\alpha>0$, $\lim_{x\to +\infty}\frac{\ln x}{x^\alpha}=0$.`, type: "short", answer: { type: "short", accepted: ["vrai", "vraie"] }, difficulty: 3 },
    { title: r`Limite de $\frac{x}{\ln x}$ en $+\infty$`, prompt: r`Que vaut $\lim_{x\to +\infty}\frac{x}{\ln x}$ ?`, type: "qcm", options: [r`$0$`, r`$+\infty$`, r`$1$`, r`$-\infty$`], answer: { type: "qcm", correct: [1] }, difficulty: 3 },
    { title: r`Limite de $\frac{(\ln x)^3}{x}$ en $+\infty$`, prompt: r`Que vaut $\lim_{x\to +\infty}\frac{(\ln x)^3}{x}$ ?`, type: "numeric", answer: { type: "numeric", value: 0 }, difficulty: 3 },
    { title: r`Limites de $\ln$ : synthèse`, prompt: r`Parmi les affirmations suivantes sur les limites de $\ln$, lesquelles sont vraies ?`, type: "multi", options: [r`$\lim_{x\to +\infty}\frac{(\ln x)^5}{x}=0$`, r`$\lim_{x\to 0^+}x^2\ln x=+\infty$`, r`$\lim_{x\to +\infty}\frac{x}{\ln x}=+\infty$`, r`$\lim_{x\to 0}\frac{\ln(1+x)}{x}=1$`], answer: { type: "multi", correct: [0, 2, 3] }, difficulty: 3 },
    { title: r`Limite de $\frac{\ln x}{x^2-1}$ en $1$`, prompt: r`Que vaut $\lim_{x\to 1}\frac{\ln x}{x^2-1}$ ?`, type: "numeric", answer: { type: "numeric", value: 0.5 }, difficulty: 4 },
    { title: r`Limite de $x^2\ln x$ en $0^+$`, prompt: r`Vrai ou faux : $\lim_{x\to 0^+}x^2\ln x=0$.`, type: "short", answer: { type: "short", accepted: ["vrai", "vraie"] }, difficulty: 4 },
    { title: r`Limite de $\frac{\ln x}{1/x}$ en $0^+$`, prompt: r`Que vaut $\lim_{x\to 0^+}\frac{\ln x}{1/x}$ ?`, type: "qcm", options: [r`$-\infty$`, r`$+\infty$`, r`$1$`, r`$0$`], answer: { type: "qcm", correct: [3] }, difficulty: 4 },
    { title: r`Limites du logarithme : bilan`, prompt: r`Parmi les affirmations suivantes sur les limites du logarithme népérien, lesquelles sont vraies ?`, type: "multi", options: [r`$\lim_{x\to +\infty}\frac{\ln x}{\sqrt{x}}=0$`, r`$\lim_{x\to 0^+}\sqrt{x}\ln x=0$`, r`$\lim_{x\to +\infty}\frac{(\ln x)^4}{x}=0$`, r`$\lim_{x\to 0^+}\frac{\ln x}{x}=0$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 4 },
    { title: r`Limite de $\frac{\ln(1+2x)}{x}$ en $0$`, prompt: r`Que vaut $\lim_{x\to 0}\frac{\ln(1+2x)}{x}$ ?`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 4 },
  ],
  "tle-logarithme-p9-s4": [
    { title: r`Résoudre $\ln x=0$`, prompt: r`Résoudre dans $]0\,;\,+\infty[$ l'équation $\ln x=0$.`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 1 },
    { title: r`Injection du logarithme`, prompt: r`Vrai ou faux : pour $A,B>0$, $\ln A=\ln B$ équivaut à $A=B$.`, type: "short", answer: { type: "short", accepted: ["vrai", "vraie"] }, difficulty: 1 },
    { title: r`Résoudre $\ln x=2$`, prompt: r`Résoudre dans $]0\,;\,+\infty[$ l'équation $\ln x=2$.`, type: "qcm", options: [r`$e^2$`, r`$2e$`, r`$\frac{e}{2}$`, r`$2$`], answer: { type: "qcm", correct: [0] }, difficulty: 1 },
    { title: r`Résoudre $\ln x=\ln 5$`, prompt: r`Résoudre dans $]0\,;\,+\infty[$ l'équation $\ln x=\ln 5$.`, type: "numeric", answer: { type: "numeric", value: 5 }, difficulty: 1 },
    { title: r`Résoudre $\ln x\ge 0$`, prompt: r`Quel est l'ensemble des solutions dans $]0\,;\,+\infty[$ de l'inéquation $\ln x\ge 0$ ?`, type: "qcm", options: [r`$[1\,;\,+\infty[$`, r`$]1\,;\,+\infty[$`, r`$]0\,;\,1]$`, r`$]0\,;\,1[$`], answer: { type: "qcm", correct: [0] }, difficulty: 1 },
    { title: r`Résoudre $\ln(2x)=\ln 6$`, prompt: r`Résoudre dans $]0\,;\,+\infty[$ l'équation $\ln(2x)=\ln 6$.`, type: "numeric", answer: { type: "numeric", value: 3 }, difficulty: 2 },
    { title: r`Domaine dans une inéquation`, prompt: r`Vrai ou faux : pour $c\in\mathbb{R}$, l'inéquation $\ln A\le c$ équivaut à $A\le e^c$ sans condition sur $A$.`, type: "short", answer: { type: "short", accepted: ["faux", "fausse"] }, difficulty: 2 },
    { title: r`Résoudre $\ln x\le 1$`, prompt: r`Quel est l'ensemble des solutions dans $]0\,;\,+\infty[$ de l'inéquation $\ln x\le 1$ ?`, type: "qcm", options: [r`$]0\,;\,e[$`, r`$]0\,;\,e]$`, r`$[e\,;\,+\infty[$`, r`$]e\,;\,+\infty[$`], answer: { type: "qcm", correct: [1] }, difficulty: 2 },
    { title: r`Résoudre $\ln(x-1)=0$`, prompt: r`Résoudre dans $]1\,;\,+\infty[$ l'équation $\ln(x-1)=0$.`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 2 },
    { title: r`Équations et inéquations : règles`, prompt: r`Parmi les affirmations suivantes sur les équations et inéquations logarithmiques, lesquelles sont vraies ?`, type: "multi", options: [r`Pour $A>0$, $\ln A\ge c$ équivaut à $A\ge e^c$.`, r`Pour $A,B>0$, $\ln A\le\ln B$ équivaut à $0<A\le B$.`, r`Pour $A>0$, $\ln A=c$ équivaut à $A=e^c$.`, r`L'inéquation $\ln A\le c$ a pour solutions $A\le e^c$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 2 },
    { title: r`Résoudre $\ln(2x-1)=0$`, prompt: r`Résoudre dans $]\frac{1}{2}\,;\,+\infty[$ l'équation $\ln(2x-1)=0$.`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 3 },
    { title: r`Solutions de $\ln(x+1)\le 0$`, prompt: r`Vrai ou faux : l'ensemble des solutions de l'inéquation $\ln(x+1)\le 0$ est $]-1\,;\,0]$.`, type: "short", answer: { type: "short", accepted: ["vrai", "vraie"] }, difficulty: 3 },
    { title: r`Résoudre $\ln(3x-2)\ge 0$`, prompt: r`Quel est l'ensemble des solutions de l'inéquation $\ln(3x-2)\ge 0$ ?`, type: "qcm", options: [r`$]\frac{2}{3}\,;\,+\infty[$`, r`$[\frac{2}{3}\,;\,+\infty[$`, r`$[1\,;\,+\infty[$`, r`$]1\,;\,+\infty[$`], answer: { type: "qcm", correct: [2] }, difficulty: 3 },
    { title: r`Résoudre $\ln(x^2-1)=\ln 3$`, prompt: r`Résoudre dans $]1\,;\,+\infty[$ l'équation $\ln(x^2-1)=\ln 3$.`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 3 },
    { title: r`Équations logarithmiques : vérifications`, prompt: r`Parmi les affirmations suivantes sur les équations et inéquations logarithmiques, lesquelles sont vraies ?`, type: "multi", options: [r`L'équation $\ln(x-2)=0$ a pour solution $x=3$.`, r`L'inéquation $\ln x\le 2$ a pour ensemble de solutions $]0\,;\,e^2]$.`, r`L'équation $\ln(2x)=1$ a pour solution $x=2e$.`, r`Pour résoudre $\ln(x-1)\ge 0$, il faut d'abord imposer $x>1$.`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 3 },
    { title: r`Résoudre $\ln(x+2)+\ln(x-1)=\ln 4$`, prompt: r`Résoudre dans $]1\,;\,+\infty[$ l'équation $\ln(x+2)+\ln(x-1)=\ln 4$.`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 4 },
    { title: r`Solutions de $\ln(x-2)+\ln(x+2)\ge\ln 5$`, prompt: r`Vrai ou faux : l'ensemble des solutions de l'inéquation $\ln(x-2)+\ln(x+2)\ge\ln 5$ est $[3\,;\,+\infty[$.`, type: "short", answer: { type: "short", accepted: ["vrai", "vraie"] }, difficulty: 4 },
    { title: r`Résoudre $\ln x+\ln(x+2)\le\ln 3$`, prompt: r`Quel est l'ensemble des solutions dans $]0\,;\,+\infty[$ de l'inéquation $\ln x+\ln(x+2)\le\ln 3$ ?`, type: "qcm", options: [r`$]0\,;\,1[$`, r`$]-3\,;\,1]$`, r`$[0\,;\,1]$`, r`$]0\,;\,1]$`], answer: { type: "qcm", correct: [3] }, difficulty: 4 },
    { title: r`Équations et inéquations : bilan`, prompt: r`Parmi les affirmations suivantes sur les équations et inéquations logarithmiques, lesquelles sont vraies ?`, type: "multi", options: [r`L'équation $\ln(2x-3)=0$ a pour solution $x=2$.`, r`L'inéquation $\ln(x+1)\ge 0$ a pour ensemble de solutions $[0\,;\,+\infty[$.`, r`L'équation $\ln(x^2)=2\ln x$ a pour ensemble de solutions $x\ne 0$.`, r`L'équation $\ln(x+1)=\ln(2x-3)$ équivaut à $x+1=2x-3$ avec $x>1,5$, soit $x=4$.`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 4 },
    { title: r`Résoudre $\ln(x-1)+\ln(x+3)=\ln 5$`, prompt: r`Résoudre dans $]1\,;\,+\infty[$ l'équation $\ln(x-1)+\ln(x+3)=\ln 5$.`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 4 },
  ],
  "tle-logarithme-p9-s5": [
    { title: r`Dérivée seconde de $\ln$ en $1$`, prompt: r`Que vaut $(\ln x)''$ pour $x=1$ ?`, type: "numeric", answer: { type: "numeric", value: -1 }, difficulty: 1 },
    { title: r`Concavité de $\ln$`, prompt: r`Vrai ou faux : la fonction $\ln$ est concave sur $]0\,;\,+\infty[$.`, type: "short", answer: { type: "short", accepted: ["vrai", "vraie"] }, difficulty: 1 },
    { title: r`Tangente à la courbe de $\ln$ en $1$`, prompt: r`Quelle est l'équation de la tangente à la courbe de $\ln$ au point d'abscisse $1$ ?`, type: "qcm", options: [r`$y=x-1$`, r`$y=x$`, r`$y=x+1$`, r`$y=-x+1$`], answer: { type: "qcm", correct: [0] }, difficulty: 1 },
    { title: r`Majorant de $\ln 2$ par $x-1$`, prompt: r`Quelle valeur le majorant $x-1$ donne-t-il pour $\ln 2$ ?`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 1 },
    { title: r`Égalité dans $\ln x\le x-1$`, prompt: r`Pour quelle valeur de $x>0$ y a-t-il égalité dans l'inégalité $\ln x\le x-1$ ?`, type: "qcm", options: [r`$x=0$`, r`$x=1$`, r`$x=e$`, r`Il n'y a jamais égalité.`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Minorant de $\ln 2$ par $1-\frac{1}{x}$`, prompt: r`Quelle valeur le minorant $1-\frac{1}{x}$ donne-t-il pour $\ln 2$ ?`, type: "numeric", answer: { type: "numeric", value: 0.5 }, difficulty: 2 },
    { title: r`Inégalité $\ln(1+t)\le t$`, prompt: r`Vrai ou faux : pour tout $t>-1$, $\ln(1+t)\le t$.`, type: "short", answer: { type: "short", accepted: ["vrai", "vraie"] }, difficulty: 2 },
    { title: r`Égalité dans $\ln x\le\frac{x}{e}$`, prompt: r`Pour quelle valeur de $x>0$ y a-t-il égalité dans l'inégalité $\ln x\le\frac{x}{e}$ ?`, type: "qcm", options: [r`$x=1$`, r`$x=e$`, r`$x=\frac{1}{e}$`, r`$x=0$`], answer: { type: "qcm", correct: [1] }, difficulty: 2 },
    { title: r`Minorant de $\ln(1+x)$ par $x-\frac{x^2}{2}$`, prompt: r`Quelle valeur le minorant $x-\frac{x^2}{2}$ donne-t-il pour $\ln(1+x)$ lorsque $x=0,2$ ?`, type: "numeric", answer: { type: "numeric", value: 0.18 }, difficulty: 2 },
    { title: r`Convexité et inégalités : affirmations`, prompt: r`Parmi les affirmations suivantes sur la convexité de $\ln$ et les inégalités associées, lesquelles sont vraies ?`, type: "multi", options: [r`Pour tout $x>0$, $\ln x\le x-1$.`, r`Pour tout $x>0$, $\ln x\ge 1-\frac{1}{x}$.`, r`La fonction $\ln$ est convexe sur $]0\,;\,+\infty[$.`, r`Pour tout $t>-1$, $\ln(1+t)\le t$.`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 2 },
    { title: r`Majorant de $\ln(1+x)$ par le polynôme de degré $3$`, prompt: r`Quelle valeur le majorant $x-\frac{x^2}{2}+\frac{x^3}{3}$ donne-t-il pour $\ln(1+x)$ lorsque $x=0,6$ ?`, type: "numeric", answer: { type: "numeric", value: 0.492 }, difficulty: 3 },
    { title: r`Minorant de $\ln(1+x)$ par $x-\frac{x^2}{2}$`, prompt: r`Vrai ou faux : pour tout $x\ge 0$, $\ln(1+x)\ge x-\frac{x^2}{2}$.`, type: "short", answer: { type: "short", accepted: ["vrai", "vraie"] }, difficulty: 3 },
    { title: r`Tangente à la courbe de $\ln$ en $e$`, prompt: r`Quelle est l'équation de la tangente à la courbe de $\ln$ au point d'abscisse $e$ ?`, type: "qcm", options: [r`$y=x-1$`, r`$y=\frac{x}{e}+1$`, r`$y=\frac{x}{e}$`, r`$y=ex-e$`], answer: { type: "qcm", correct: [2] }, difficulty: 3 },
    { title: r`Nombre dérivé de $x\ln x$ en $1$`, prompt: r`Soit $f(x)=x\ln x$ sur $]0\,;\,+\infty[$. Que vaut $f'(1)$ ?`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 3 },
    { title: r`Inégalités du logarithme : toute l'essence`, prompt: r`Parmi les affirmations suivantes sur les inégalités vérifiées par $\ln$, lesquelles sont vraies ?`, type: "multi", options: [r`Pour tout $x>0$, $\ln x\le\frac{x}{e}$, avec égalité si et seulement si $x=e$.`, r`Pour tout $x>0$, $x\ln x\ge-\frac{1}{e}$, avec égalité si et seulement si $x=\frac{1}{e}$.`, r`Pour tout $x>0$, $\ln x\ge x-1$.`, r`La courbe de $\ln$ est située au-dessus de toutes ses tangentes.`], answer: { type: "multi", correct: [0, 1] }, difficulty: 3 },
    { title: r`Nombre dérivé de $x\ln x$ en $\frac{1}{e}$`, prompt: r`Soit $f(x)=x\ln x$ sur $]0\,;\,+\infty[$. Que vaut $f'\left(\frac{1}{e}\right)$ ?`, type: "numeric", answer: { type: "numeric", value: 0 }, difficulty: 4 },
    { title: r`Inégalité $\ln x\ge 1-\frac{1}{x}$`, prompt: r`Vrai ou faux : pour tout $x>0$, $\ln x\ge 1-\frac{1}{x}$.`, type: "short", answer: { type: "short", accepted: ["vrai", "vraie"] }, difficulty: 4 },
    { title: r`Repérer l'inégalité fausse`, prompt: r`Laquelle des inégalités suivantes est fausse sur $]0\,;\,+\infty[$ ?`, type: "qcm", options: [r`$\ln x\le x-1$`, r`$\ln x\ge 1-\frac{1}{x}$`, r`$\ln x\le\frac{x}{e}$`, r`$\ln x\ge x-1$`], answer: { type: "qcm", correct: [3] }, difficulty: 4 },
    { title: r`Convexité et inégalités : bilan`, prompt: r`Parmi les affirmations suivantes sur la concavité de $\ln$ et ses conséquences, lesquelles sont vraies ?`, type: "multi", options: [r`Pour tout $x>0$, $\ln x\le\frac{x}{e}$, avec égalité si et seulement si $x=e$.`, r`Pour tout $x>0$, $x\ln x\ge-\frac{1}{e}$, avec égalité si et seulement si $x=\frac{1}{e}$.`, r`Pour tout $x>0$, $(\ln x)''=-\frac{1}{x^2}<0$, donc $\ln$ est strictement concave.`, r`Pour tout $x>0$, la courbe de $\ln$ est située au-dessus de toutes ses tangentes.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 4 },
    { title: r`Majorant de $\ln(1,3)$ par le polynôme de degré $3$`, prompt: r`Quelle valeur le majorant $x-\frac{x^2}{2}+\frac{x^3}{3}$ donne-t-il pour $\ln(1+x)$ lorsque $x=0,3$ ?`, type: "numeric", answer: { type: "numeric", value: 0.264 }, difficulty: 4 },
  ],
  "tle-logarithme-p9-s6": [
    { title: r`Limite de $x\ln x$ en $0^+$`, prompt: r`Que vaut $\lim_{x\to 0^+}x\ln x$ ?`, type: "numeric", answer: { type: "numeric", value: 0 }, difficulty: 1 },
    { title: r`Convexité de $x\ln x$`, prompt: r`Vrai ou faux : la fonction $f(x)=x\ln x$ est convexe sur $]0\,;\,+\infty[$.`, type: "short", answer: { type: "short", accepted: ["vrai", "vraie"] }, difficulty: 1 },
    { title: r`Maximum de $\frac{\ln x}{x}$`, prompt: r`En quelle valeur de $x>0$ la fonction $g(x)=\frac{\ln x}{x}$ admet-elle son maximum ?`, type: "qcm", options: [r`$x=1$`, r`$x=e$`, r`$x=\frac{1}{e}$`, r`$x=e^2$`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Nombre dérivé de $x\ln x$ en $1$`, prompt: r`Soit $f(x)=x\ln x$. Que vaut $f'(1)$ ?`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 1 },
    { title: r`Limite de $\frac{\ln x}{x}$ en $0^+$`, prompt: r`Que vaut $\lim_{x\to 0^+}\frac{\ln x}{x}$ ?`, type: "qcm", options: [r`$-\infty$`, r`$+\infty$`, r`$0$`, r`$1$`], answer: { type: "qcm", correct: [0] }, difficulty: 1 },
    { title: r`Nombre dérivé de $x\ln x$ en $e$`, prompt: r`Soit $f(x)=x\ln x$. Que vaut $f'(e)$ ?`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 2 },
    { title: r`Limite de $\frac{\ln x}{x}$ en $+\infty$`, prompt: r`Vrai ou faux : $\lim_{x\to +\infty}\frac{\ln x}{x}=0$.`, type: "short", answer: { type: "short", accepted: ["vrai", "vraie"] }, difficulty: 2 },
    { title: r`Minimum de $x\ln x$`, prompt: r`En quelle valeur de $x>0$ la fonction $f(x)=x\ln x$ atteint-elle son minimum ?`, type: "qcm", options: [r`$x=1$`, r`$x=e$`, r`$x=\frac{1}{e}$`, r`$x=0$`], answer: { type: "qcm", correct: [2] }, difficulty: 2 },
    { title: r`Nombre dérivé de $\frac{\ln x}{x}$ en $1$`, prompt: r`Soit $g(x)=\frac{\ln x}{x}$. Que vaut $g'(1)$ ?`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 2 },
    { title: r`Fonction $x\ln x$ : propriétés`, prompt: r`Parmi les affirmations suivantes sur la fonction $f(x)=x\ln x$, lesquelles sont vraies ?`, type: "multi", options: [r`$f$ est définie sur $]0\,;\,+\infty[$.`, r`$f$ atteint son minimum en $x=\frac{1}{e}$.`, r`$f$ est concave sur $]0\,;\,+\infty[$.`, r`$\lim_{x\to +\infty}f(x)=0$.`], answer: { type: "multi", correct: [0, 1] }, difficulty: 2 },
    { title: r`Nombre dérivé de $\frac{\ln x}{x}$ en $e$`, prompt: r`Soit $g(x)=\frac{\ln x}{x}$. Que vaut $g'(e)$ ?`, type: "numeric", answer: { type: "numeric", value: 0 }, difficulty: 3 },
    { title: r`Sens de variation de $\frac{\ln x}{x}$`, prompt: r`Vrai ou faux : la fonction $g(x)=\frac{\ln x}{x}$ est strictement décroissante sur $]e\,;\,+\infty[$.`, type: "short", answer: { type: "short", accepted: ["vrai", "vraie"] }, difficulty: 3 },
    { title: r`Limite de $\frac{\ln x}{x}$ en $+\infty$ : choix`, prompt: r`Que vaut $\lim_{x\to +\infty}\frac{\ln x}{x}$ ?`, type: "qcm", options: [r`$+\infty$`, r`$-\infty$`, r`$0$`, r`$1$`], answer: { type: "qcm", correct: [2] }, difficulty: 3 },
    { title: r`Dérivée seconde de $x\ln x$ en $1$`, prompt: r`Soit $f(x)=x\ln x$. Que vaut $f''(1)$ ?`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 3 },
    { title: r`Fonction $\frac{\ln x}{x}$ : propriétés`, prompt: r`Parmi les affirmations suivantes sur la fonction $g(x)=\frac{\ln x}{x}$, lesquelles sont vraies ?`, type: "multi", options: [r`$g$ est définie sur $]0\,;\,+\infty[$.`, r`$\lim_{x\to 0^+}g(x)=0$.`, r`Pour tout $x>0$, $g'(x)=\frac{1-\ln x}{x^2}$.`, r`$g$ est croissante sur $]0\,;\,e]$.`], answer: { type: "multi", correct: [0, 2, 3] }, difficulty: 3 },
    { title: r`Dérivée seconde de $\frac{\ln x}{x}$ en $1$`, prompt: r`Soit $g(x)=\frac{\ln x}{x}$. Que vaut $g''(1)$ ?`, type: "numeric", answer: { type: "numeric", value: -3 }, difficulty: 4 },
    { title: r`Monotonie de $x\ln x$`, prompt: r`Vrai ou faux : la fonction $f(x)=x\ln x$ est strictement croissante sur $]0\,;\,+\infty[$.`, type: "short", answer: { type: "short", accepted: ["faux", "fausse"] }, difficulty: 4 },
    { title: r`Valeur du maximum de $\frac{\ln x}{x}$`, prompt: r`Que vaut le maximum de la fonction $g(x)=\frac{\ln x}{x}$ sur $]0\,;\,+\infty[$ ?`, type: "qcm", options: [r`$1$`, r`$e$`, r`$0$`, r`$\frac{1}{e}$`], answer: { type: "qcm", correct: [3] }, difficulty: 4 },
    { title: r`Fonctions $x\ln x$ et $\frac{\ln x}{x}$ : bilan`, prompt: r`Parmi les affirmations suivantes sur les fonctions $f(x)=x\ln x$ et $g(x)=\frac{\ln x}{x}$, lesquelles sont vraies ?`, type: "multi", options: [r`$f(x)=x\ln x$ a pour limites $0$ en $0^+$ et $+\infty$ en $+\infty$.`, r`$g(x)=\frac{\ln x}{x}$ a pour limites $-\infty$ en $0^+$ et $0$ en $+\infty$.`, r`$f$ est convexe sur $]0\,;\,+\infty[$ et $g$ admet un maximum égal à $\frac{1}{e}$ en $x=e$.`, r`$f$ admet un maximum en $x=\frac{1}{e}$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 4 },
    { title: r`Minimum de $x\ln x$ multiplié par $e$`, prompt: r`Soit $m$ le minimum de $f(x)=x\ln x$ sur $]0\,;\,+\infty[$. Que vaut $e\times m$ ?`, type: "numeric", answer: { type: "numeric", value: -1 }, difficulty: 4 },
  ],
  "tle-logarithme-p9-s7": [
    { title: r`Valeur de $\log 100$`, prompt: r`Que vaut $\log 100$ ?`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 1 },
    { title: r`Logarithme décimal d'un produit`, prompt: r`Vrai ou faux : pour tous $a,b>0$, $\log(ab)=\log a+\log b$.`, type: "short", answer: { type: "short", accepted: ["vrai", "vraie"] }, difficulty: 1 },
    { title: r`Valeur de $\log 1$`, prompt: r`Que vaut $\log 1$ ?`, type: "qcm", options: [r`$0$`, r`$1$`, r`$10$`, r`$e$`], answer: { type: "qcm", correct: [0] }, difficulty: 1 },
    { title: r`Valeur de $\log 0,001$`, prompt: r`Que vaut $\log 0,001$ ?`, type: "numeric", answer: { type: "numeric", value: -3 }, difficulty: 1 },
    { title: r`Valeur de $\log(10^5)$`, prompt: r`Que vaut $\log(10^5)$ ?`, type: "qcm", options: [r`$0$`, r`$1$`, r`$5$`, r`$10$`], answer: { type: "qcm", correct: [2] }, difficulty: 1 },
    { title: r`Valeur de $\log 2+\log 5$`, prompt: r`Que vaut $\log 2+\log 5$ ?`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 2 },
    { title: r`Logarithme décimal d'un quotient`, prompt: r`Vrai ou faux : pour tous $a,b>0$, $\log\frac{a}{b}=\log a-\log b$.`, type: "short", answer: { type: "short", accepted: ["vrai", "vraie"] }, difficulty: 2 },
    { title: r`Valeur de $\log 0,01$`, prompt: r`Que vaut $\log 0,01$ ?`, type: "qcm", options: [r`$2$`, r`$-2$`, r`$-1$`, r`$0$`], answer: { type: "qcm", correct: [1] }, difficulty: 2 },
    { title: r`Nombre de chiffres de $250$`, prompt: r`Combien de chiffres possède l'écriture décimale de l'entier $250$ ?`, type: "numeric", answer: { type: "numeric", value: 3 }, difficulty: 2 },
    { title: r`Propriétés de $\log$ : affirmations`, prompt: r`Parmi les affirmations suivantes sur le logarithme décimal, lesquelles sont vraies ?`, type: "multi", options: [r`Pour tous $a,b>0$, $\log(ab)=\log a+\log b$.`, r`Pour tous $a>0$ et $n\in\mathbb{Z}$, $\log(a^n)=n\log a$.`, r`$\log 1=1$.`, r`Pour tout $n\in\mathbb{Z}$, $\log(10^n)=n$.`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 2 },
    { title: r`pH d'une solution de concentration $10^{-4}$`, prompt: r`Quel est le pH d'une solution dont la concentration en ions hydronium est $[\mathrm{H_3O^+}]=10^{-4}\ \mathrm{mol/L}$ ?`, type: "numeric", answer: { type: "numeric", value: 4 }, difficulty: 3 },
    { title: r`Nombre de chiffres d'un entier`, prompt: r`Vrai ou faux : pour tout entier $N\in\mathbb{N}^*$, le nombre de chiffres de l'écriture décimale de $N$ est $\lfloor\log N\rfloor+1$.`, type: "short", answer: { type: "short", accepted: ["vrai", "vraie"] }, difficulty: 3 },
    { title: r`Niveau sonore en décibels`, prompt: r`Le niveau sonore est donné par $L=10\log\frac{I}{I_0}$. Que vaut $L$ lorsque $\frac{I}{I_0}=10^3$ ?`, type: "qcm", options: [r`$3\ \mathrm{dB}$`, r`$300\ \mathrm{dB}$`, r`$10\ \mathrm{dB}$`, r`$30\ \mathrm{dB}$`], answer: { type: "qcm", correct: [3] }, difficulty: 3 },
    { title: r`Valeur approchée de $\log 12$`, prompt: r`Sachant que $\log 2\approx 0,3010$ et $\log 3\approx 0,4771$, que vaut $\log 12$ à $10^{-4}$ près ?`, type: "numeric", answer: { type: "numeric", value: 1.0791 }, difficulty: 3 },
    { title: r`Valeurs usuelles de $\log$`, prompt: r`Parmi les affirmations suivantes sur le logarithme décimal, lesquelles sont vraies ?`, type: "multi", options: [r`Pour tout $x>0$, $\log x=\frac{\ln x}{\ln 10}$.`, r`$\log 2\approx 0,3010$.`, r`$\log 5\approx 0,6990$.`, r`$\log 2+\log 5\approx 0,9000$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 3 },
    { title: r`Nombre de chiffres de $2^{20}$`, prompt: r`Sachant que $\log 2\approx 0,3010$, combien de chiffres possède l'écriture décimale de $2^{20}$ ?`, type: "numeric", answer: { type: "numeric", value: 7 }, difficulty: 4 },
    { title: r`Définition de $\log$ : piège`, prompt: r`Vrai ou faux : pour tout $x>0$, $\log x=\ln x\times\ln 10$.`, type: "short", answer: { type: "short", accepted: ["faux", "fausse"] }, difficulty: 4 },
    { title: r`Nombre de chiffres de $2^{30}$`, prompt: r`Sachant que $\log 2\approx 0,3010$, combien de chiffres possède l'écriture décimale de $2^{30}$ ?`, type: "qcm", options: [r`$10$`, r`$9$`, r`$30$`, r`$31$`], answer: { type: "qcm", correct: [0] }, difficulty: 4 },
    { title: r`Logarithme décimal : bilan`, prompt: r`Parmi les affirmations suivantes sur le logarithme décimal, lesquelles sont vraies ?`, type: "multi", options: [r`Pour tout $n\in\mathbb{Z}$, $\log(10^n)=n$.`, r`$\log 2+\log 5=1$.`, r`Pour tous $a,b>0$, $\log(a+b)=\log a+\log b$.`, r`$\mathrm{pH}=-\log[\mathrm{H_3O^+}]$.`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 4 },
    { title: r`Valeur approchée de $\log 5$`, prompt: r`Sachant que $\log 2\approx 0,3010$, que vaut $\log 5$ à $10^{-4}$ près ?`, type: "numeric", answer: { type: "numeric", value: 0.699 }, difficulty: 4 },
  ],
  "tle-logarithme-p10-s0": [
    { title: r`Définition intégrale de $\ln x$`, prompt: r`Pour $x>0$, quelle intégrale définit le logarithme népérien $\ln x$ ?`, type: "qcm", options: [r`$\displaystyle\int_0^x \frac{dt}{t}$`, r`$\displaystyle\int_1^x \frac{dt}{t}$`, r`$\displaystyle\int_1^x \frac{dt}{t^2}$`, r`$\displaystyle\int_0^x \frac{dt}{1+t}$`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Intégrale de $1/t$ sur $[1\,;\,e]$`, prompt: r`Calculer $\displaystyle\int_1^e \frac{dt}{t}$.`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 1 },
    { title: r`Signe de $\ln\frac12$`, prompt: r`Quel est le signe de $\ln\frac12$ ?`, type: "qcm", options: [r`positif`, r`négatif`, r`nul`, r`cela dépend du logarithme choisi`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Intégrale de $1/t$ sur $[1\,;\,e^3]$`, prompt: r`Calculer $\displaystyle\int_1^{e^3} \frac{dt}{t}$.`, type: "numeric", answer: { type: "numeric", value: 3 }, difficulty: 1 },
    { title: r`Interprétation géométrique`, prompt: r`Vrai ou faux : pour $x>1$, $\ln x$ est l'aire, en unités d'aire, du domaine compris entre l'hyperbole $y=\frac1t$, l'axe des abscisses et les droites $t=1$ et $t=x$. Répondre par « vrai » ou par « faux ».`, type: "short", answer: { type: "short", accepted: ["vrai"] }, difficulty: 1 },
    { title: r`Primitive de $1/t$ qui s'annule en $1$`, prompt: r`Parmi les fonctions suivantes, laquelle est la primitive de $t\mapsto\frac1t$ sur $]0\,;\,+\infty[$ qui s'annule en $1$ ?`, type: "qcm", options: [r`$t\mapsto \frac1t$`, r`$t\mapsto e^t$`, r`$t\mapsto -\frac1{t^2}$`, r`$t\mapsto \ln t$`], answer: { type: "qcm", correct: [3] }, difficulty: 2 },
    { title: r`Intégrale sur un intervalle négatif`, prompt: r`Calculer $\displaystyle\int_{-e}^{-1} \frac{dt}{t}$.`, type: "numeric", answer: { type: "numeric", value: -1 }, difficulty: 2 },
    { title: r`Intégrale de $1/t$ sur $[-2\,;\,-1]$`, prompt: r`Que vaut $\displaystyle\int_{-2}^{-1} \frac{dt}{t}$ ?`, type: "qcm", options: [r`$-\ln 2$`, r`$\ln 2$`, r`$-1$`, r`$\frac12$`], answer: { type: "qcm", correct: [0] }, difficulty: 2 },
    { title: r`Intégrale de $2/t$ sur $[1\,;\,e]$`, prompt: r`Calculer $\displaystyle\int_1^e \frac{2}{t}\,dt$.`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 2 },
    { title: r`Propriétés de $F(x)=\int_1^x\frac{dt}{t}$`, prompt: r`Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`$F$ est définie et dérivable sur $]0\,;\,+\infty[$.`, r`Pour tout $x>0$, $F'(x)=\frac1x$.`, r`$F(1)=0$.`, r`$F$ est strictement décroissante sur $]0\,;\,+\infty[$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 2 },
    { title: r`Dérivée de $x\mapsto \int_1^{x^2}\frac{dt}{t}$`, prompt: r`Soit $G$ définie sur $]0\,;\,+\infty[$ par $G(x)=\displaystyle\int_1^{x^2}\frac{dt}{t}$. Que vaut $G'(x)$ ?`, type: "qcm", options: [r`$2x$`, r`$\frac{1}{x^2}$`, r`$\frac{2}{x}$`, r`$\frac{1}{x}$`], answer: { type: "qcm", correct: [2] }, difficulty: 3 },
    { title: r`Exponentielle d'une intégrale`, prompt: r`Calculer $\exp\left(3\displaystyle\int_1^2 \frac{dt}{t}\right)$.`, type: "numeric", answer: { type: "numeric", value: 8 }, difficulty: 3 },
    { title: r`Inégalité issue de l'aire`, prompt: r`Pour tout $x>0$, quelle inégalité est toujours vraie ?`, type: "qcm", options: [r`$\ln x\le x-1$`, r`$\ln x\ge x-1$`, r`$\ln x\le 1-\frac1x$`, r`$\ln x\ge x$`], answer: { type: "qcm", correct: [0] }, difficulty: 3 },
    { title: r`Valeur de $G(e)$`, prompt: r`Soit $G$ définie sur $]0\,;\,+\infty[$ par $G(x)=\displaystyle\int_1^{x^2}\frac{dt}{t}$. Calculer $G(e)$.`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 3 },
    { title: r`Intégrales et valeurs absolues`, prompt: r`Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`Pour tous réels $a,b$ non nuls de même signe, $\displaystyle\int_a^b\frac{dt}{t}=\ln\lvert b\rvert-\ln\lvert a\rvert$.`, r`$\displaystyle\int_{-e}^{-1}\frac{dt}{t}=-1$.`, r`$\displaystyle\int_{-1}^{1}\frac{dt}{t}=0$.`, r`$\displaystyle\int_1^e\frac{dt}{t}=1$.`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 3 },
    { title: r`Encadrement de $\ln x$ pour $x>1$`, prompt: r`Soit $x>1$. Quel encadrement de $\ln x$ obtient-on en intégrant $\frac1x\le\frac1t\le1$ sur $[1\,;\,x]$ ?`, type: "qcm", options: [r`$x-1\le\ln x\le 1-\frac1x$`, r`$0\le\ln x\le\frac{x-1}{x}$`, r`$\frac{x-1}{x}\le\ln x\le x-1$`, r`$\ln x\ge x$`], answer: { type: "qcm", correct: [2] }, difficulty: 4 },
    { title: r`Intégrale de $(\ln t)/t$`, prompt: r`Calculer $\displaystyle\int_1^e \frac{\ln t}{t}\,dt$.`, type: "numeric", answer: { type: "numeric", value: 0.5 }, difficulty: 4 },
    { title: r`Changement de variable et primitives`, prompt: r`Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`Pour tout $x>0$, $\displaystyle\int_1^x\frac{dt}{t}=-\int_x^1\frac{dt}{t}$.`, r`La fonction $x\mapsto\int_1^x\frac{dt}{t}$ est l'unique primitive de $t\mapsto\frac1t$ sur $]0\,;\,+\infty[$.`, r`Pour $a,b>0$, le changement de variable $t=au$ donne $\displaystyle\int_a^{ab}\frac{dt}{t}=\int_1^b\frac{du}{u}$.`, r`Pour tout $x>0$, l'intégrale $\displaystyle\int_1^x\frac{dt}{t}$ représente une aire géométrique positive.`], answer: { type: "multi", correct: [0, 2] }, difficulty: 4 },
    { title: r`Intégrale sur un intervalle négatif large`, prompt: r`Calculer $\displaystyle\int_{-e^2}^{-e} \frac{dt}{t}$.`, type: "numeric", answer: { type: "numeric", value: -1 }, difficulty: 4 },
    { title: r`Inégalités fines du logarithme`, prompt: r`Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`Pour tout $x>0$, $\ln x\le x-1$.`, r`Pour tout $x>0$, $\ln x\ge 1-\frac1x$.`, r`Pour tout $x>0$, $\ln x\le\frac{x^2-1}{2x}$.`, r`Pour tout $x\in]0\,;\,1]$, $\ln x\ge\frac12\left(x-\frac1x\right)$.`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 4 },
  ],
  "tle-logarithme-p10-s1": [
    { title: r`Définition de $\log_b x$`, prompt: r`Soit $b>0$ avec $b\neq1$ et $x>0$. Quelle est la définition de $\log_b x$ ?`, type: "qcm", options: [r`$\dfrac{\ln b}{\ln x}$`, r`$\ln(bx)$`, r`$\dfrac{\ln x}{\ln b}$`, r`$\ln x\times\ln b$`], answer: { type: "qcm", correct: [2] }, difficulty: 1 },
    { title: r`Calcul de $\log_2 8$`, prompt: r`Calculer $\log_2 8$.`, type: "numeric", answer: { type: "numeric", value: 3 }, difficulty: 1 },
    { title: r`Calcul de $\log_{1/2} 8$`, prompt: r`Que vaut $\log_{1/2} 8$ ?`, type: "qcm", options: [r`$3$`, r`$-3$`, r`$\frac13$`, r`$-\frac13$`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Calcul de $\log_3 81$`, prompt: r`Calculer $\log_3 81$.`, type: "numeric", answer: { type: "numeric", value: 4 }, difficulty: 1 },
    { title: r`Valeur de $\log_b b$`, prompt: r`Vrai ou faux : pour tout $b>0$ avec $b\neq1$, on a $\log_b b=1$. Répondre par « vrai » ou par « faux ».`, type: "short", answer: { type: "short", accepted: ["vrai"] }, difficulty: 1 },
    { title: r`Simplification de $2^{\log_2 7}$`, prompt: r`Que vaut $2^{\log_2 7}$ ?`, type: "qcm", options: [r`$7$`, r`$2$`, r`$\log_2 7$`, r`$14$`], answer: { type: "qcm", correct: [0] }, difficulty: 2 },
    { title: r`Calcul de $\log_5 \frac1{25}$`, prompt: r`Calculer $\log_5 \dfrac1{25}$.`, type: "numeric", answer: { type: "numeric", value: -2 }, difficulty: 2 },
    { title: r`Dérivée de $\log_b x$`, prompt: r`Pour $b>0$, $b\neq1$ et $x>0$, quelle est la dérivée de $x\mapsto\log_b x$ ?`, type: "qcm", options: [r`$\frac1x$`, r`$x\ln b$`, r`$\frac{1}{x\ln b}$`, r`$\frac{\ln b}{x}$`], answer: { type: "qcm", correct: [2] }, difficulty: 2 },
    { title: r`Produit de deux logarithmes`, prompt: r`Calculer $\log_2 3\times\log_3 4$.`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 2 },
    { title: r`Propriétés algébriques de $\log_b$`, prompt: r`Parmi les affirmations suivantes, lesquelles sont vraies pour $b>0$, $b\neq1$ et $x,y>0$ ?`, type: "multi", options: [r`$\log_b(xy)=\log_b x+\log_b y$`, r`$\log_b\frac{x}{y}=\log_b x-\log_b y$`, r`$\log_b(x^n)=n\log_b x$ pour tout $n\in\mathbb{Z}$`, r`$\log_b(x+y)=\log_b x+\log_b y$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 2 },
    { title: r`Sens de variation de $\log_{1/3}$`, prompt: r`Quel est le sens de variation de la fonction $x\mapsto\log_{1/3} x$ sur $]0\,;\,+\infty[$ ?`, type: "qcm", options: [r`strictement croissante`, r`strictement décroissante`, r`constante`, r`définie seulement sur $]1\,;\,+\infty[$`], answer: { type: "qcm", correct: [1] }, difficulty: 3 },
    { title: r`Calcul de $\log_4 8$`, prompt: r`Calculer $\log_4 8$.`, type: "numeric", answer: { type: "numeric", value: 1.5 }, difficulty: 3 },
    { title: r`Résolution de $\log_2 x=-3$`, prompt: r`Quelle est la solution de l'équation $\log_2 x=-3$ ?`, type: "qcm", options: [r`$-8$`, r`$8$`, r`$-\frac18$`, r`$\frac18$`], answer: { type: "qcm", correct: [3] }, difficulty: 3 },
    { title: r`Calcul de $\log_{1/2} \frac1{16}$`, prompt: r`Calculer $\log_{1/2}\dfrac1{16}$.`, type: "numeric", answer: { type: "numeric", value: 4 }, difficulty: 3 },
    { title: r`Comparaison et monotonie`, prompt: r`Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`Si $0<b<1$ et $0<x<y$, alors $\log_b x>\log_b y$.`, r`Si $b>1$ et $1<x<y$, alors $\log_b x<\log_b y$.`, r`Pour tout $b>0$ avec $b\neq1$ et tout $x\neq0$, $\log_b(x^2)=2\log_b x$.`, r`Si $b>1$, alors $\log_b x$ tend vers $+\infty$ quand $x$ tend vers $+\infty$.`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 3 },
    { title: r`Comparer $\log_2 3$ et $\log_3 5$`, prompt: r`Lequel des deux nombres $\log_2 3$ et $\log_3 5$ est le plus grand ?`, type: "qcm", options: [r`$\log_2 3$`, r`$\log_3 5$`, r`ils sont égaux`, r`on ne peut pas les comparer`], answer: { type: "qcm", correct: [0] }, difficulty: 4 },
    { title: r`Équation avec deux bases`, prompt: r`Résoudre dans $]0\,;\,+\infty[$ l'équation $\log_2 x+\log_4 x=3$.`, type: "numeric", answer: { type: "numeric", value: 4 }, difficulty: 4 },
    { title: r`Changement de base et limites`, prompt: r`Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`Pour $b,c>0$ différents de $1$ et $x>0$, $\log_b x=\frac{\log_c x}{\log_c b}$.`, r`Si $0<b<1$, alors $\log_b$ est strictement décroissante sur $]0\,;\,+\infty[$.`, r`Pour tout $b>0$ avec $b\neq1$, $x\mapsto\log_b x$ est dérivable sur $[0\,;\,+\infty[$.`, r`Si $b>1$, alors $\lim_{x\to+\infty}\log_b x=+\infty$ et $\lim_{x\to0^+}\log_b x=-\infty$.`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 4 },
    { title: r`Produit télescopique de logarithmes`, prompt: r`Calculer $\log_2 3\times\log_3 5\times\log_5 8$.`, type: "numeric", answer: { type: "numeric", value: 3 }, difficulty: 4 },
    { title: r`Propriétés générales de $\log_b$`, prompt: r`Parmi les affirmations suivantes, lesquelles sont vraies pour $b>0$, $b\neq1$ ?`, type: "multi", options: [r`Pour tout $x>0$, $\log_b x=\frac{\ln x}{\ln b}$.`, r`Pour tous $x,y>0$, $\log_b(x+y)=\log_b x+\log_b y$.`, r`Pour tous $x,y>0$, $\log_b(xy)=\log_b x+\log_b y$.`, r`Pour tout $x>0$, $\log_b\frac1x=-\log_b x$.`], answer: { type: "multi", correct: [0, 2, 3] }, difficulty: 4 },
  ],
  "tle-logarithme-p10-s2": [
    { title: r`Limite fine de $n(x^{1/n}-1)$`, prompt: r`Pour $x>0$, quelle limite vaut $\ln x$ ?`, type: "qcm", options: [r`$\displaystyle\lim_{n\to+\infty} n\left(x^{1/n}-1\right)$`, r`$\displaystyle\lim_{n\to+\infty} \frac{x^{1/n}-1}{n}$`, r`$\displaystyle\lim_{n\to+\infty} n\left(x^n-1\right)$`, r`$\displaystyle\lim_{n\to+\infty} \left(1+\frac{x}{n}\right)^n$`], answer: { type: "qcm", correct: [0] }, difficulty: 1 },
    { title: r`Limite de $n\left((e^5)^{1/n}-1\right)$`, prompt: r`Calculer $\displaystyle\lim_{n\to+\infty} n\left((e^5)^{1/n}-1\right)$.`, type: "numeric", answer: { type: "numeric", value: 5 }, difficulty: 1 },
    { title: r`Limite de $\left(1+\frac2n\right)^n$`, prompt: r`Que vaut $\displaystyle\lim_{n\to+\infty}\left(1+\frac2n\right)^n$ ?`, type: "qcm", options: [r`$e$`, r`$2e$`, r`$e^2$`, r`$1$`], answer: { type: "qcm", correct: [2] }, difficulty: 1 },
    { title: r`Limite de $\left(1+\frac1{2n}\right)^{4n}$`, prompt: r`Donner la limite $\displaystyle\lim_{n\to+\infty}\left(1+\frac{1}{2n}\right)^{4n}$ sous la forme d'une expression en $e$.`, type: "expression", answer: { type: "expression", expected: "exp(2)" }, difficulty: 1 },
    { title: r`Vrai ou faux sur $\left(1-\frac1n\right)^n$`, prompt: r`Vrai ou faux : $\displaystyle\lim_{n\to+\infty}\left(1-\frac1n\right)^n=e^{-1}$. Répondre par « vrai » ou par « faux ».`, type: "short", answer: { type: "short", accepted: ["vrai"] }, difficulty: 1 },
    { title: r`Limite de $n\left((e^{-3})^{1/n}-1\right)$`, prompt: r`Calculer $\displaystyle\lim_{n\to+\infty} n\left((e^{-3})^{1/n}-1\right)$.`, type: "numeric", answer: { type: "numeric", value: -3 }, difficulty: 2 },
    { title: r`Limite de $\left(1+\frac3n\right)^{2n}$`, prompt: r`Que vaut $\displaystyle\lim_{n\to+\infty}\left(1+\frac3n\right)^{2n}$ ?`, type: "qcm", options: [r`$e^3$`, r`$e^6$`, r`$e^2$`, r`$e^9$`], answer: { type: "qcm", correct: [1] }, difficulty: 2 },
    { title: r`Limite de $\left(1-\frac2n\right)^n$`, prompt: r`Donner la limite $\displaystyle\lim_{n\to+\infty}\left(1-\frac2n\right)^n$ sous la forme d'une expression en $e$.`, type: "expression", answer: { type: "expression", expected: "exp(-2)" }, difficulty: 2 },
    { title: r`Propriétés des deux limites fines`, prompt: r`Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`Pour tout $x>0$, $\displaystyle\lim_{n\to+\infty} n\left(x^{1/n}-1\right)=\ln x$.`, r`Pour tout réel $x$, $\displaystyle\lim_{n\to+\infty}\left(1+\frac{x}{n}\right)^n=e^x$.`, r`$\displaystyle\lim_{n\to+\infty} n\left(\left(1+\frac1n\right)^{1/n}-1\right)=1$.`, r`$\displaystyle\lim_{n\to+\infty}\left(1+\frac1n\right)^{n+1}=e$.`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 2 },
    { title: r`Logarithme d'une limite exponentielle`, prompt: r`Soit $L=\displaystyle\lim_{n\to+\infty}\left(1+\frac1n\right)^{3n}$. Calculer $\ln L$.`, type: "numeric", answer: { type: "numeric", value: 3 }, difficulty: 2 },
    { title: r`Équivalent de $x^{1/n}-1$`, prompt: r`Pour $x>0$ fixé, quel est l'équivalent de $x^{1/n}-1$ lorsque $n\to+\infty$ ?`, type: "qcm", options: [r`$\dfrac{\ln x}{n}$`, r`$\dfrac{x}{n}$`, r`$\dfrac{x-1}{n}$`, r`$\ln x$`], answer: { type: "qcm", correct: [0] }, difficulty: 3 },
    { title: r`Limite de $n\left(\left(1+\frac2n\right)^{1/n}-1\right)$`, prompt: r`Calculer $\displaystyle\lim_{n\to+\infty} n\left(\left(1+\frac2n\right)^{1/n}-1\right)$.`, type: "numeric", answer: { type: "numeric", value: 0 }, difficulty: 3 },
    { title: r`Limite de $n^2\left(\left(1+\frac2n\right)^{1/n}-1\right)$`, prompt: r`Que vaut $\displaystyle\lim_{n\to+\infty} n^2\left(\left(1+\frac2n\right)^{1/n}-1\right)$ ?`, type: "qcm", options: [r`$0$`, r`$1$`, r`$2$`, r`$+\infty$`], answer: { type: "qcm", correct: [2] }, difficulty: 3 },
    { title: r`Paramètre dans une limite exponentielle`, prompt: r`Soit $a$ un réel tel que $\displaystyle\lim_{n\to+\infty}\left(1+\frac{a}{n}\right)^n=e^{-4}$. Que vaut $a$ ?`, type: "numeric", answer: { type: "numeric", value: -4 }, difficulty: 3 },
    { title: r`Combinaisons des deux limites`, prompt: r`Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`$\displaystyle\lim_{n\to+\infty}\left(1+\frac2n\right)^{n/2}=e$.`, r`$\displaystyle\lim_{n\to+\infty} n\left((e^2)^{1/n}-1\right)=2$.`, r`$\displaystyle\lim_{n\to+\infty} n\left(\left(\left(1+\frac1n\right)^n\right)^{1/n}-1\right)=1$.`, r`$\displaystyle\lim_{n\to+\infty}\left(1-\frac3n\right)^n=e^3$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 3 },
    { title: r`Développement fine de $\left(1+\frac1n\right)^n$`, prompt: r`Que vaut $\displaystyle\lim_{n\to+\infty} n\left(\left(1+\frac1n\right)^n-e\right)$ ?`, type: "qcm", options: [r`$-\dfrac e2$`, r`$-e$`, r`$0$`, r`$\dfrac e2$`], answer: { type: "qcm", correct: [0] }, difficulty: 4 },
    { title: r`Limite de $n\left(n\ln\left(1+\frac1n\right)-1\right)$`, prompt: r`Calculer $\displaystyle\lim_{n\to+\infty} n\left(n\ln\left(1+\frac1n\right)-1\right)$.`, type: "numeric", answer: { type: "numeric", value: -0.5 }, difficulty: 4 },
    { title: r`Développements asymptotiques fins`, prompt: r`Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`$\displaystyle\lim_{n\to+\infty} n\left(\left(1+\frac1n\right)^n-e\right)=-\dfrac e2$.`, r`$\displaystyle\lim_{n\to+\infty}\left(1+\frac1n\right)^{n^2}e^{-n}=e^{-1/2}$.`, r`$\displaystyle\lim_{n\to+\infty} n\left(\left(1+\frac1n\right)^n-e\right)=0$.`, r`Pour tout $x>0$, $\displaystyle\lim_{n\to+\infty} n^2\left(x^{1/n}-1\right)=+\infty$.`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 4 },
    { title: r`Logarithme d'une limite fine`, prompt: r`Soit $L=\displaystyle\lim_{n\to+\infty}\left(1+\frac1n\right)^{n^2}e^{-n}$. Calculer $\ln L$.`, type: "numeric", answer: { type: "numeric", value: -0.5 }, difficulty: 4 },
    { title: r`Produit de deux limites exponentielles`, prompt: r`Donner la limite $\displaystyle\lim_{n\to+\infty}\left(1+\frac3n\right)^{2n}\left(1-\frac1n\right)^n$ sous la forme d'une expression en $e$.`, type: "expression", answer: { type: "expression", expected: "exp(5)" }, difficulty: 4 },
  ],
  "tle-logarithme-p10-s3": [
    { title: r`Encadrement de $\ln(1+x)$`, prompt: r`Pour tout réel $x\ge0$, quel encadrement de $\ln(1+x)$ est correct ?`, type: "qcm", options: [r`$x-\dfrac{x^2}{2}\le\ln(1+x)\le x-\dfrac{x^2}{2}+\dfrac{x^3}{3}$`, r`$x-\dfrac{x^2}{2}+\dfrac{x^3}{3}\le\ln(1+x)\le x-\dfrac{x^2}{2}$`, r`$x\le\ln(1+x)\le x+\dfrac{x^2}{2}$`, r`$\ln(1+x)\le x-\dfrac{x^2}{2}$`], answer: { type: "qcm", correct: [0] }, difficulty: 1 },
    { title: r`Borne inférieure en $x=2$`, prompt: r`Calculer la borne inférieure $1-\dfrac1x$ de l'encadrement $1-\dfrac1x\le\ln x$ lorsque $x=2$.`, type: "numeric", answer: { type: "numeric", value: 0.5 }, difficulty: 1 },
    { title: r`Majoration fine pour $x\ge1$`, prompt: r`Pour $x\ge1$, quelle majoration fine de $\ln x$ est vraie ?`, type: "qcm", options: [r`$\ln x\le\dfrac{x-1}{2}$`, r`$\ln x\le\dfrac{x^2-1}{2x}$`, r`$\ln x\le1-\dfrac1x$`, r`$\ln x\le\dfrac{x-1}{x}$`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Cas d'égalité de $\ln x\le x-1$`, prompt: r`Vrai ou faux : pour tout $x>0$, on a $\ln x\le x-1$, avec égalité si et seulement si $x=1$. Répondre par « vrai » ou par « faux ».`, type: "short", answer: { type: "short", accepted: ["vrai"] }, difficulty: 1 },
    { title: r`Calcul de $H_2$`, prompt: r`Calculer $H_2=1+\dfrac12$.`, type: "numeric", answer: { type: "numeric", value: 1.5 }, difficulty: 1 },
    { title: r`Borne fine en $x=2$`, prompt: r`Pour $x=2$, calculer $\dfrac12\left(x-\dfrac1x\right)$.`, type: "numeric", answer: { type: "numeric", value: 0.75 }, difficulty: 2 },
    { title: r`Borne fine pour $0<x\le1$`, prompt: r`Pour $0<x\le1$, quelle inégalité est vraie ?`, type: "qcm", options: [r`$\ln x\le\dfrac12\left(x-\dfrac1x\right)$`, r`$\ln x\ge\dfrac12\left(x-\dfrac1x\right)$`, r`$\ln x\ge x-1$`, r`$\ln x\le1-\dfrac1x$`], answer: { type: "qcm", correct: [1] }, difficulty: 2 },
    { title: r`Arrondi de $H_3$`, prompt: r`Calculer $H_3=1+\dfrac12+\dfrac13$ et donner son arrondi au centième.`, type: "numeric", answer: { type: "numeric", value: 1.83, tolerance: 0.005 }, difficulty: 2 },
    { title: r`Inégalités fines et harmonique`, prompt: r`Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`Pour tout $x>0$, $1-\dfrac1x\le\ln x\le x-1$.`, r`Pour tout $x\ge0$, $x-\dfrac{x^2}{2}\le\ln(1+x)$.`, r`Pour tout $x\ge1$, $\ln x\ge\dfrac{x^2-1}{2x}$.`, r`Pour tout entier $n\ge1$, $\ln(n+1)\le H_n$.`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 2 },
    { title: r`Égalité $\ln x=x-1$`, prompt: r`Résoudre dans $]0\,;\,+\infty[$ l'équation $\ln x=x-1$.`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 2 },
    { title: r`Limite de $\dfrac{\ln(1+x)}{x}$`, prompt: r`Que vaut $\displaystyle\lim_{x\to0^+}\frac{\ln(1+x)}{x}$ ?`, type: "qcm", options: [r`$0$`, r`$\dfrac12$`, r`$1$`, r`$+\infty$`], answer: { type: "qcm", correct: [2] }, difficulty: 3 },
    { title: r`Limite de $\dfrac{\ln(1+x)-x}{x^2}$`, prompt: r`Calculer $\displaystyle\lim_{x\to0^+}\frac{\ln(1+x)-x}{x^2}$.`, type: "numeric", answer: { type: "numeric", value: -0.5 }, difficulty: 3 },
    { title: r`Convergence de $H_n-\ln n$`, prompt: r`Que peut-on dire de la suite $u_n=H_n-\ln n$ lorsque $n\to+\infty$ ?`, type: "qcm", options: [r`elle diverge vers $+\infty$`, r`elle converge vers $0$`, r`elle converge vers un réel $\gamma\in[0\,;\,1]$, la constante d'Euler-Mascheroni`, r`elle converge vers $1$`], answer: { type: "qcm", correct: [2] }, difficulty: 3 },
    { title: r`Seuil $H_n>2$`, prompt: r`Quel est le plus petit entier $n\ge1$ tel que $H_n>2$ ?`, type: "numeric", answer: { type: "numeric", value: 4 }, difficulty: 3 },
    { title: r`Propriétés de la suite $u_n$`, prompt: r`Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`$H_n\sim\ln n$ quand $n\to+\infty$.`, r`La suite $u_n=H_n-\ln n$ est décroissante.`, r`Pour tout $n\ge1$, $u_n=H_n-\ln n>0$.`, r`La suite $(H_n)$ converge.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 3 },
    { title: r`Domaine de validité de la borne fine`, prompt: r`Pour quels réels $x>0$ a-t-on $\ln x\le\dfrac{x^2-1}{2x}$ ?`, type: "qcm", options: [r`$x\ge1$`, r`$0<x\le1$`, r`tout $x>0$`, r`aucun $x>0$`], answer: { type: "qcm", correct: [0] }, difficulty: 4 },
    { title: r`Différence $u_n-u_{n+1}$`, prompt: r`On pose $u_n=H_n-\ln n$. Calculer $\displaystyle\lim_{n\to+\infty} n^2(u_n-u_{n+1})$.`, type: "numeric", answer: { type: "numeric", value: 0.5 }, difficulty: 4 },
    { title: r`Étude de la fonction $g$`, prompt: r`Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`Pour tout $x\ge1$, $\ln x\le\dfrac{x^2-1}{2x}$.`, r`Pour tout $x\in]0\,;\,1]$, $\ln x\ge\dfrac{x^2-1}{2x}$.`, r`La fonction $x\mapsto\ln x-\dfrac{x^2-1}{2x}$ est croissante sur $]0\,;\,+\infty[$.`, r`Pour tout $x>0$, l'égalité $\ln x=\dfrac{x^2-1}{2x}$ a lieu si et seulement si $x=1$.`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 4 },
    { title: r`Reste d'ordre $4$ dans l'encadrement`, prompt: r`Calculer $\displaystyle\lim_{x\to0^+}\frac{\ln(1+x)-\left(x-\frac{x^2}{2}+\frac{x^3}{3}\right)}{x^4}$.`, type: "numeric", answer: { type: "numeric", value: -0.25 }, difficulty: 4 },
    { title: r`Limite en $1$ de la borne fine`, prompt: r`Soit $g(x)=\ln x-\dfrac{x^2-1}{2x}$ pour $x>0$. Donner la valeur exacte de $\displaystyle\lim_{x\to1}\frac{g(x)}{(x-1)^3}$ sous forme de fraction.`, type: "expression", answer: { type: "expression", expected: "-1/6" }, difficulty: 4 },
  ],
  "tle-logarithme-p10-s4": [
    { title: r`Dérivée de $x^x$`, prompt: r`Quelle est la dérivée de $f(x)=x^x$ sur $]0\,;\,+\infty[$ ?`, type: "qcm", options: [r`$x^x\ln x$`, r`$x^x(\ln x+1)$`, r`$x^x$`, r`$x^x\left(\ln x+\dfrac1x\right)$`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Dérivée logarithmique en $1$`, prompt: r`Soit $u(x)=x^2+1$. Calculer sa dérivée logarithmique $\dfrac{u'(x)}{u(x)}$ en $x=1$.`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 1 },
    { title: r`Dérivée de $x^{3x}$`, prompt: r`Donner l'expression de la dérivée de $f(x)=x^{3x}$ sur $]0\,;\,+\infty[$.`, type: "expression", answer: { type: "expression", expected: "3*x^(3*x)*(ln(x)+1)" }, difficulty: 1 },
    { title: r`Dérivée logarithmique de $x^3$`, prompt: r`Soit $u(x)=x^3$ sur $]0\,;\,+\infty[$. Calculer sa dérivée logarithmique $\dfrac{u'(x)}{u(x)}$ en $x=1$.`, type: "numeric", answer: { type: "numeric", value: 3 }, difficulty: 1 },
    { title: r`Définition de la dérivée logarithmique`, prompt: r`Vrai ou faux : la dérivée logarithmique d'une fonction $u>0$ dérivable est la fonction $\dfrac{u'}{u}$. Répondre par « vrai » ou par « faux ».`, type: "short", answer: { type: "short", accepted: ["vrai"] }, difficulty: 1 },
    { title: r`Dérivée de $(\ln x)^x$ en $e$`, prompt: r`Soit $f(x)=(\ln x)^x$ sur $]1\,;\,+\infty[$. Calculer $f'(e)$.`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 2 },
    { title: r`Dérivée de $x^{x^2}$`, prompt: r`Quelle est la dérivée de $f(x)=x^{x^2}$ sur $]0\,;\,+\infty[$ ?`, type: "qcm", options: [r`$x^{x^2}\left(2x\ln x+\dfrac1x\right)$`, r`$x^{x^2}\cdot 2x\ln x$`, r`$x^{x^2}\left(2x\ln x+x\right)$`, r`$x^{x^2}\left(x^2\ln x+x\right)$`], answer: { type: "qcm", correct: [2] }, difficulty: 2 },
    { title: r`Dérivée de $(1+x)^x$`, prompt: r`Donner l'expression de la dérivée de $f(x)=(1+x)^x$ sur $]-1\,;\,+\infty[$.`, type: "expression", answer: { type: "expression", expected: "(1+x)^x*(ln(1+x)+x/(1+x))" }, difficulty: 2 },
    { title: r`Dérivée logarithmique de $x^x$ en $e$`, prompt: r`Soit $u(x)=x^x$ sur $]0\,;\,+\infty[$. Calculer sa dérivée logarithmique $\dfrac{u'(x)}{u(x)}$ en $x=e$.`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 2 },
    { title: r`Formules de dérivation des puissances`, prompt: r`Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`La dérivée logarithmique de $u$ est la dérivée de $\ln u$.`, r`Si $u$ et $v$ sont dérivables avec $u>0$, alors $(u^v)'=u^v\left(v'\ln u+v\dfrac{u'}{u}\right)$.`, r`Pour tout $x>0$, $(x^x)'=x^x\ln x$.`, r`Pour tout $x>0$, $(x^{\ln x})'=\dfrac{2x^{\ln x}\ln x}{x}$.`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 2 },
    { title: r`Sens de variation de $x^{\ln x}$`, prompt: r`Sur quel ensemble la fonction $f(x)=x^{\ln x}$ est-elle strictement décroissante ?`, type: "qcm", options: [r`$]0\,;\,1]$`, r`$[1\,;\,+\infty[$`, r`$]0\,;\,+\infty[$`, r`$]e^{-1}\,;\,+\infty[$`], answer: { type: "qcm", correct: [0] }, difficulty: 3 },
    { title: r`Dérivée de $x^x$ en $1$`, prompt: r`Soit $f(x)=x^x$ sur $]0\,;\,+\infty[$. Calculer $f'(1)$.`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 3 },
    { title: r`Dérivée de $x^{2\ln x}$`, prompt: r`Donner l'expression de la dérivée de $f(x)=x^{2\ln x}$ sur $]0\,;\,+\infty[$.`, type: "expression", answer: { type: "expression", expected: "4*x^(2*ln(x))*ln(x)/x" }, difficulty: 3 },
    { title: r`Dérivée seconde de $x^x$ en $1$`, prompt: r`Soit $f(x)=x^x$ sur $]0\,;\,+\infty[$. Calculer $f''(1)$.`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 3 },
    { title: r`Propriétés de $x^x$`, prompt: r`Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`La fonction $x\mapsto x^x$ est strictement décroissante sur $]0\,;\,1/e]$.`, r`La fonction $x\mapsto x^x$ admet un minimum en $x=\dfrac1e$.`, r`Pour tout $x>0$, $x^x\ge e^{-1/e}$.`, r`$\displaystyle\lim_{x\to0^+}x^x=0$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 3 },
    { title: r`Limite fine de $(1+x)^{1/x}$`, prompt: r`Que vaut $\displaystyle\lim_{x\to0^+}\frac{(1+x)^{1/x}-e}{x}$ ?`, type: "qcm", options: [r`$-\dfrac e2$`, r`$-e$`, r`$0$`, r`$\dfrac e2$`], answer: { type: "qcm", correct: [0] }, difficulty: 4 },
    { title: r`Dérivée de $x^{x^x}$ en $1$`, prompt: r`Soit $f(x)=x^{x^x}$ sur $]0\,;\,+\infty[$. Calculer $f'(1)$.`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 4 },
    { title: r`Formules et limites des puissances variables`, prompt: r`Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`Pour tout $x>0$, la dérivée de $x^{\ln x}$ est $\dfrac{2x^{\ln x}\ln x}{x}$.`, r`Pour tout $x>1$, la dérivée de $(\ln x)^x$ est $(\ln x)^x\left(\ln(\ln x)+\dfrac1{\ln x}\right)$.`, r`$\displaystyle\lim_{x\to0^+}x^x=1$.`, r`$\displaystyle\lim_{x\to+\infty}(1+x)^{1/x}=e$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 4 },
    { title: r`Minimum de $x^x$`, prompt: r`On admet que le minimum de $f(x)=x^x$ sur $]0\,;\,+\infty[$ vaut $e^{-1/e}$. Donner une valeur approchée de ce minimum à $10^{-3}$ près.`, type: "numeric", answer: { type: "numeric", value: 0.692, tolerance: 0.0005 }, difficulty: 4 },
    { title: r`Dérivée de $(x^2+1)^{x^2}$`, prompt: r`Donner l'expression de la dérivée de $f(x)=(x^2+1)^{x^2}$ sur $\mathbb{R}$.`, type: "expression", answer: { type: "expression", expected: "(x^2+1)^(x^2)*(2*x*ln(x^2+1)+2*x^3/(x^2+1))" }, difficulty: 4 },
  ],
};

export const solutions: Record<string, string[]> = {
  "tle-logarithme-p0-s0": [
    r`**Étape 1 — Utiliser la définition de $\ln$.**
Le nombre $\ln 7$ est l'unique réel $y$ tel que $e^y=7$.

**Étape 2 — Simplifier l'expression.**
On remplace $\ln 7$ par $y$ : $e^{\ln 7}=e^y=7$. On retrouve l'identité $e^{\ln x}=x$ pour $x>0$.

**Étape 3 — Conclure.**
La valeur cherchée est $7$. On peut vérifier la cohérence du calcul : $\ln 7\approx1{,}946$ et $e^{1{,}946}\approx7$.

> **Conclusion.** La valeur cherchée est $\boxed{7}$.`,
    r`**Étape 1 — Rappeler la définition de $\ln$.**
Pour tout $x>0$, $\ln x$ est l'unique réel $y$ tel que $e^y=x$. La fonction $\ln$ renvoie donc l'exposant à appliquer à $e$ pour obtenir $x$.

**Étape 2 — Identifier la réciproque.**
La fonction qui, à $y$, associe $e^y$ est la fonction exponentielle $\exp$. Ainsi $\ln$ est la fonction réciproque de $\exp$.

**Étape 3 — Identifier la proposition.**
Cela correspond à la proposition B. Les fonctions $x\mapsto x^2$ et $x\mapsto\frac1x$ ne sont pas les réciproques de $\ln$.

> **Conclusion.** La bonne réponse est la proposition B : « $\exp$ ».`,
    r`**Étape 1 — Se souvenir de l'image de l'exponentielle.**
Pour tout réel $x$, $e^x>0$. La fonction exponentielle ne prend donc que des valeurs strictement positives.

**Étape 2 — En déduire le domaine de $\ln$.**
Le logarithme népérien est la réciproque de l'exponentielle : il n'est défini que sur l'ensemble des valeurs prises par $\exp$, c'est-à-dire $]0;+\infty[$.

**Étape 3 — Conclure.**
La fonction $\ln$ n'est pas définie sur $\mathbb{R}$ : par exemple $\ln(-2)$ et $\ln 0$ n'existent pas. La réponse est négative.

> **Conclusion.** La réponse est « non » : la fonction $\ln$ n'est pas définie sur $\mathbb{R}$, mais sur $]0;+\infty[$.`,
    r`**Étape 1 — Reconnaître la composée $\ln\circ\exp$.**
La fonction $\ln$ est la réciproque de la fonction exponentielle. Pour tout réel $x$, on a donc $\ln(e^x)=x$.

**Étape 2 — Appliquer à $x=4$.**
En remplaçant $x$ par $4$, on obtient $\ln(e^4)=4$. Le nombre $e^4$ est bien strictement positif, donc l'expression a un sens.

**Étape 3 — Conclure.**
La valeur cherchée est $4$.

> **Conclusion.** La valeur cherchée est $\boxed{4}$.`,
    r`**Étape 1 — Étudier le domaine de $\ln(e^x)$.**
Pour tout réel $x$, $e^x>0$. L'expression $\ln(e^x)$ est donc définie pour tout réel $x$.

**Étape 2 — Simplifier grâce à la réciproque.**
La fonction $\ln$ est la réciproque de $\exp$, donc $\ln(e^x)=x$ pour tout réel $x$.

**Étape 3 — Identifier la proposition.**
Cela correspond à la proposition C. La proposition B n'est vraie que pour $x>0$, car $\ln x$ n'est défini que sur $]0;+\infty[$.

> **Conclusion.** La bonne réponse est la proposition C : « $\ln(e^x)=x$ ».`,
    r`**Étape 1 — Simplifier le premier terme.**
Pour tout réel $x$, $\ln(e^x)=x$. En particulier, $\ln(e^3)=3$.

**Étape 2 — Simplifier le second terme.**
Pour tout $x>0$, $e^{\ln x}=x$. Comme $5>0$, on obtient $e^{\ln 5}=5$.

**Étape 3 — Additionner.**
Ainsi $\ln(e^3)+e^{\ln 5}=3+5=8$. La valeur cherchée est $8$. Ce résultat est cohérent avec la stricte croissance de l'exponentielle et le fait que $8$ est strictement positif.

> **Conclusion.** La valeur cherchée est $\boxed{8}$.`,
    r`**Étape 1 — Utiliser la continuité de l'exponentielle.**
La fonction exponentielle est continue et strictement croissante sur $\mathbb{R}$.

**Étape 2 — Utiliser ses limites.**
On a $\lim_{x\to-\infty}e^x=0$ et $\lim_{x\to+\infty}e^x=+\infty$. Elle prend donc toutes les valeurs strictement positives, et une seule fois chacune.

**Étape 3 — Identifier la proposition.**
L'exponentielle réalise une bijection de $\mathbb{R}$ sur $]0;+\infty[$, ce qui correspond à la proposition D.

> **Conclusion.** La bonne réponse est la proposition D : « $]0;+\infty[$ ».`,
    r`**Étape 1 — Rappeler le domaine de $\ln$.**
La fonction $\ln$ est définie sur $]0;+\infty[$ : elle n'accepte que des arguments strictement positifs.

**Étape 2 — Examiner $x=-2$.**
Le nombre $-2$ est strictement négatif, donc il n'appartient pas au domaine de $\ln$. L'écriture $\ln(-2)$ n'a aucun sens.

**Étape 3 — Conclure.**
La réponse est négative. On ne peut pas prendre le logarithme d'un nombre négatif.

> **Conclusion.** La réponse est « non » : pour $x=-2$, l'expression $\ln x$ n'a pas de sens.`,
    r`**Étape 1 — Vérifier A et B.**
A est vraie : pour tout $x>0$, $e^{\ln x}=x$. B est vraie : pour tout réel $x$, $e^x>0$, donc $\ln(e^x)=x$.

**Étape 2 — Vérifier C et réfuter D.**
C est vraie : l'exponentielle prend exactement les valeurs de $]0;+\infty[$, donc $\ln$ est définie sur $]0;+\infty[$. D est fausse : $\ln$ n'est pas définie sur $\mathbb{R}$, car $\ln(-2)$ n'existe pas.

**Étape 3 — Conclure.**
Les affirmations A, B et C sont vraies, D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « pour tout $x>0$, $e^{\ln x}=x$ », la proposition B : « pour tout réel $x$, $\ln(e^x)=x$ » et la proposition C : « la fonction $\ln$ est définie sur $]0;+\infty[$ ».`,
    r`**Étape 1 — Utiliser l'équivalence fondamentale.**
Pour tout $x>0$ et tout réel $y$, on a $\ln x=y$ si et seulement si $e^y=x$.

**Étape 2 — Appliquer avec $y=2$.**
L'équation $\ln x=2$ équivaut donc à $x=e^2$. Comme $e^2>0$, cette valeur appartient bien au domaine de $\ln$.

**Étape 3 — Identifier la proposition.**
La solution est $x=e^2$, ce qui correspond à la proposition A. La valeur $2$ ou $2e$ ne convient pas car $\ln 2\neq2$ et $\ln(2e)=1+\ln2\neq2$.

> **Conclusion.** La bonne réponse est la proposition A : « $x=e^2$ ».`,
    r`**Étape 1 — Utiliser la règle des exponentielles.**
Pour tous réels $u$ et $v$, $e^{u+v}=e^u\times e^v$. Ainsi $e^{\ln 4+\ln 5}=e^{\ln 4}\times e^{\ln 5}$.

**Étape 2 — Simplifier chaque facteur.**
Comme $4>0$ et $5>0$, on a $e^{\ln 4}=4$ et $e^{\ln 5}=5$.

**Étape 3 — Calculer.**
On obtient $e^{\ln 4+\ln 5}=4\times5=20$. On retrouve aussi $e^{\ln(4\times5)}=20$.

> **Conclusion.** La valeur cherchée est $\boxed{20}$.`,
    r`**Étape 1 — Lire l'égalité $\ln(ab)=\ln a+\ln b$.**
À gauche, on prend le logarithme d'un produit $ab$. À droite, on obtient la somme des logarithmes $\ln a+\ln b$.

**Étape 2 — Interpréter historiquement.**
L'égalité transforme donc une multiplication en une addition : c'est l'idée de Napier, remplacer les produits par des sommes pour simplifier les calculs.

**Étape 3 — Identifier la proposition.**
Cela correspond à la proposition C. Les autres propositions décrivent d'autres règles, comme $\ln(a/b)=\ln a-\ln b$.

> **Conclusion.** La bonne réponse est la proposition C : « un produit en somme ».`,
    r`**Étape 1 — Utiliser l'équivalence fondamentale.**
L'équation $\ln x=-1$ équivaut à $x=e^{-1}$.

**Étape 2 — Vérifier le domaine.**
On a $e^{-1}>0$, donc $e^{-1}$ appartient bien à $]0;+\infty[$. De plus, $\ln(e^{-1})=-1$ par la réciproque.

**Étape 3 — Conclure.**
L'équation admet bien une solution dans $]0;+\infty[$, qui est $x=e^{-1}=\frac1e$. La réponse est positive.

> **Conclusion.** La réponse est « oui » : l'équation $\ln x=-1$ admet une solution dans $]0;+\infty[$, à savoir $x=e^{-1}$.`,
    r`**Étape 1 — Vérifier A et B.**
A est vraie : $\ln$ est une bijection de $]0;+\infty[$ sur $\mathbb{R}$, donc tout réel $y$ possède un unique antécédent par $\ln$. B est vraie : cet antécédent est $x=e^y$, car $\ln(e^y)=y$.

**Étape 2 — Réfuter C et vérifier D.**
C est fausse : $\ln y$ n'est défini que pour $y>0$ et ne résout pas $\ln x=y$ en général. D est vraie : $\ln x=0$ équivaut à $x=e^0=1$.

**Étape 3 — Conclure.**
Les affirmations A, B et D sont vraies, C est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « pour tout réel $y$, l'équation $\ln x=y$ admet une unique solution dans $]0;+\infty[$ », la proposition B : « cette unique solution est $x=e^y$ » et la proposition D : « l'équation $\ln x=0$ a pour solution $x=1$ ».`,
    r`**Étape 1 — Simplifier chaque terme.**
Pour tout réel $x$, $\ln(e^x)=x$, donc $\ln(e^{10})=10$. Pour tout $x>0$, $e^{\ln x}=x$, donc $e^{\ln 6}=6$.

**Étape 2 — Calculer la différence.**
On obtient $\ln(e^{10})-e^{\ln 6}=10-6=4$.

**Étape 3 — Conclure.**
La valeur cherchée est $4$. Les deux termes valent respectivement $10$ et $6$ : le premier vient de la composée $\ln\circ\exp$, le second de la composée $\exp\circ\ln$. Leur différence est bien $4$.

> **Conclusion.** La valeur cherchée est $\boxed{4}$.`,
    r`**Étape 1 — Simplifier l'exposant.**
Comme $3>0$, on a $e^{\ln 3}=3$. L'expression devient donc $\ln\left(e^3\right)$.

**Étape 2 — Simplifier le logarithme.**
Pour tout réel $x$, $\ln(e^x)=x$. En prenant $x=3$, on obtient $\ln(e^3)=3$.

**Étape 3 — Conclure.**
La valeur cherchée est $3$. On peut vérifier que $e^{\ln 3}=3>0$, donc l'expression initiale a bien un sens à chaque étape, et le résultat final est bien le réel $3$.

> **Conclusion.** La valeur cherchée est $\boxed{3}$.`,
    r`**Étape 1 — Vérifier le domaine.**
Pour tout réel $x$, on a $e^x>0$. L'expression $\ln(e^x)$ est donc définie sur $\mathbb{R}$ tout entier.

**Étape 2 — Simplifier.**
La fonction $\ln$ est la réciproque de la fonction exponentielle, donc $\ln(e^x)=x$ pour tout réel $x$.

**Étape 3 — Identifier la proposition.**
Cela correspond à la proposition B. Les propositions A, C et D contredisent la définition de fonction réciproque.

> **Conclusion.** La bonne réponse est la proposition B : « est égale à $x$ ».`,
    r`**Étape 1 — Tester un réel négatif.**
Prenons $x=-1$. Alors $\ln x=\ln(-1)$ n'est pas défini, car $\ln$ n'existe que sur $]0;+\infty[$.

**Étape 2 — En déduire que l'égalité n'est pas universelle.**
L'expression $e^{\ln x}$ n'a donc pas de sens pour $x=-1$. L'égalité $e^{\ln x}=x$ n'est vraie que pour $x>0$, pas pour tout réel $x$.

**Étape 3 — Conclure.**
La réponse est négative. Il faut toujours vérifier que l'argument du logarithme est strictement positif.

> **Conclusion.** La réponse est « non » : l'égalité $e^{\ln x}=x$ n'est pas vraie pour tout réel $x$, mais seulement pour $x>0$.`,
    r`**Étape 1 — Réfuter A et vérifier B.**
A est fausse : pour tout réel $x$, $e^x>0$, donc $\ln(e^x)$ est définie sur $\mathbb{R}$ et non seulement sur $]0;+\infty[$. B est vraie : $\ln(e^x)=x$ pour tout réel $x$.

**Étape 2 — Vérifier C et D.**
C est vraie : l'expression $e^{\ln x}$ exige que $\ln x$ existe, donc que $x>0$. D est vraie : pour tout $x>0$, $e^{\ln x}=x$.

**Étape 3 — Conclure.**
Les affirmations B, C et D sont vraies, A est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition B : « pour tout réel $x$, $\ln(e^x)=x$ », la proposition C : « l'expression $e^{\ln x}$ n'est définie que pour $x>0$ » et la proposition D : « pour tout $x>0$, $e^{\ln x}=x$ ».`,
    r`**Étape 1 — Regrouper les exponentielles.**
Pour tous réels $u$ et $v$, $e^u\times e^v=e^{u+v}$. Ainsi $e^2\times e^3=e^{2+3}=e^5$.

**Étape 2 — Appliquer le logarithme.**
On obtient $\ln\left(e^2\times e^3\right)=\ln(e^5)$. Or, pour tout réel $x$, $\ln(e^x)=x$.

**Étape 3 — Conclure.**
Ainsi $\ln\left(e^2\times e^3\right)=5$. La valeur cherchée est $5$. On peut aussi écrire directement $e^2\times e^3=e^5$, puis appliquer $\ln(e^5)=5$.

> **Conclusion.** La valeur cherchée est $\boxed{5}$.`,
  ],
  "tle-logarithme-p1-s0": [
    r`**Étape 1 — Rappeler la définition du logarithme népérien.**
Pour tout réel $x>0$, $\ln x$ est l'unique réel $y$ tel que $e^y=x$. Le nombre $\ln x$ est donc l'exposant qu'il faut donner à $e$ pour obtenir $x$.

**Étape 2 — Traduire l'égalité de l'énoncé.**
L'écriture $\ln x=y$ équivaut donc exactement à $e^y=x$. Les deux égalités disent la même chose : $y$ est le logarithme de $x$ si et seulement si $x$ est l'exponentielle de $y$.

**Étape 3 — Choisir la proposition.**
La proposition B est correcte. La proposition A échange le rôle de $x$ et de $y$, la proposition C est une autre écriture sans rapport avec la définition, et la proposition D est fausse car la définition ne demande aucune valeur numérique.

> **Conclusion.** La bonne réponse est la proposition B : « $e^y=x$ ».`,
    r`**Étape 1 — Utiliser la réciproque.**
La fonction $\ln$ est la fonction réciproque de la fonction exponentielle. Pour tout réel $y$, on a donc $\ln(e^y)=y$, car $e^y$ est strictement positif.

**Étape 2 — Appliquer avec $y=6$.**
En prenant $y=6$, on obtient directement $\ln(e^6)=6$. Le nombre $e^6$ est bien strictement positif, donc l'expression a un sens.

**Étape 3 — Vérifier la cohérence.**
La stricte croissance de l'exponentielle et l'égalité $e^6=e^6$ confirment que l'exposant cherché est bien $6$. La valeur demandée est donc $6$.

> **Conclusion.** La valeur cherchée est $\boxed{6}$.`,
    r`**Étape 1 — Déterminer l'image de l'exponentielle.**
La fonction exponentielle est continue et strictement croissante sur $\mathbb{R}$. De plus, $\lim_{x\to-\infty}e^x=0$ et $\lim_{x\to+\infty}e^x=+\infty$.

**Étape 2 — En déduire le domaine de $\ln$.**
D'après le corollaire du théorème des valeurs intermédiaires, l'exponentielle réalise une bijection de $\mathbb{R}$ sur $]0,+\infty[$. Sa fonction réciproque $\ln$ est donc définie sur $]0,+\infty[$ tout entier.

**Étape 3 — Conclure.**
Tout réel strictement positif $x$ possède un unique logarithme $\ln x$. La fonction $\ln$ est bien définie sur $]0,+\infty[$, et pas seulement sur une partie de cet intervalle. La réponse est positive.

> **Conclusion.** La réponse est « oui ».`,
    r`**Étape 1 — Vérifier les propositions A et B.**
La proposition A est la définition même de $\ln x$ pour $x>0$ : c'est l'unique réel $y$ tel que $e^y=x$. La proposition B est vraie : $\ln$ est la fonction réciproque de l'exponentielle.

**Étape 2 — Vérifier la proposition C.**
Pour tout réel $y$, on a $e^y>0$, donc $\ln(e^y)$ est bien défini. Comme $\ln$ est la réciproque de $\exp$, on obtient $\ln(e^y)=y$. La proposition C est vraie.

**Étape 3 — Réfuter la proposition D.**
La proposition D est fausse : l'expression $e^{\ln x}$ n'est définie que pour $x>0$, car $\ln x$ n'existe pas pour $x\le0$. L'égalité $e^{\ln x}=x$ est donc vraie seulement pour $x>0$, pas pour tout réel $x$.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Pour tout $x>0$, $\ln x$ est l'unique réel $y$ tel que $e^y=x$. », la proposition B : « La fonction $\ln$ est la fonction réciproque de la fonction exponentielle. » et la proposition C : « Pour tout réel $y$, $\ln(e^y)=y$. ».`,
    r`**Étape 1 — Vérifier la condition d'application.**
Pour tout réel $x>0$, l'égalité fondamentale $e^{\ln x}=x$ est vraie, car $\ln$ et $\exp$ sont réciproques l'une de l'autre.

**Étape 2 — Appliquer avec $x=9$.**
Le nombre $9$ est strictement positif, donc l'expression $e^{\ln 9}$ a bien un sens. En remplaçant $x$ par $9$ dans l'égalité précédente, on obtient $e^{\ln 9}=9$.

**Étape 3 — Contrôler le résultat.**
On peut aussi dire que $\ln 9$ est l'exposant $y$ tel que $e^y=9$, donc $e^{\ln 9}=e^y=9$. Le calcul est cohérent : la valeur cherchée est $9$.

> **Conclusion.** La valeur cherchée est $\boxed{9}$.`,
    r`**Étape 1 — Utiliser la bijection réciproque.**
La fonction exponentielle réalise une bijection de $\mathbb{R}$ sur $]0,+\infty[$. La fonction $\ln$, sa réciproque, réalise donc une bijection de $]0,+\infty[$ sur $\mathbb{R}$.

**Étape 2 — Identifier l'ensemble image.**
L'ensemble image de $\ln$ est l'ensemble des valeurs $\ln x$ lorsque $x$ parcourt $]0,+\infty[$. C'est exactement l'ensemble de départ de l'exponentielle, c'est-à-dire $\mathbb{R}$ tout entier.

**Étape 3 — Choisir la proposition.**
La proposition C est correcte : $\ln$ prend toutes les valeurs réelles, positives, nulles ou négatives. La proposition A confond domaine et image, la proposition B oublie les valeurs négatives, et la proposition D est fausse car la bijection suffit à déterminer l'image.

> **Conclusion.** La bonne réponse est la proposition C : « $\mathbb{R}$ ».`,
    r`**Étape 1 — Reconnaître la composée $\ln\circ\exp$.**
La fonction $\ln$ est la réciproque de la fonction exponentielle. Pour tout réel $y$, on a donc $\ln(e^y)=y$.

**Étape 2 — Appliquer avec $y=-4$.**
En remplaçant $y$ par $-4$, on obtient $\ln(e^{-4})=-4$. Le nombre $e^{-4}$ est strictement positif, donc l'expression est bien définie.

**Étape 3 — Vérifier le signe.**
Comme $e^{-4}=\frac{1}{e^4}$ est compris entre $0$ et $1$, son logarithme est négatif. Le résultat $-4$ est donc cohérent avec ce signe, et la valeur cherchée est bien $-4$.

> **Conclusion.** La valeur cherchée est $\boxed{-4}$.`,
    r`**Étape 1 — Utiliser l'équivalence fondamentale.**
Pour tout réel $x>0$ et tout réel $y$, on a $\ln x=y$ si et seulement si $e^y=x$.

**Étape 2 — Résoudre l'équation.**
Ici $y=\frac{1}{2}$, donc l'équation $\ln x=\frac{1}{2}$ équivaut à $x=e^{1/2}$. Comme la fonction exponentielle est strictement positive sur $\mathbb{R}$, on a $e^{1/2}>0$.

**Étape 3 — Conclure.**
La valeur $x=e^{1/2}=\sqrt{e}$ appartient bien à $]0,+\infty[$ et vérifie $\ln(e^{1/2})=\frac{1}{2}$. L'équation admet donc une solution dans cet intervalle. La réponse est positive.

> **Conclusion.** La réponse est « oui ».`,
    r`**Étape 1 — Vérifier les propositions A et B.**
La proposition A est vraie : l'exponentielle est continue et strictement croissante sur $\mathbb{R}$. La proposition B est vraie : ses limites en $-\infty$ et en $+\infty$ sont $0$ et $+\infty$, donc elle réalise une bijection de $\mathbb{R}$ sur $]0,+\infty[$.

**Étape 2 — Vérifier la proposition C.**
La fonction $\ln$ est la réciproque de cette bijection. Elle réalise donc une bijection de $]0,+\infty[$ sur $\mathbb{R}$ : la proposition C est vraie.

**Étape 3 — Réfuter la proposition D.**
La fonction réciproque d'une fonction strictement croissante est strictement croissante. Ainsi $\ln$ est strictement croissante sur $]0,+\infty[$, et non strictement décroissante : la proposition D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « La fonction exponentielle est continue et strictement croissante sur $\mathbb{R}$. », la proposition B : « L'exponentielle réalise une bijection de $\mathbb{R}$ sur $]0,+\infty[$. » et la proposition C : « La fonction $\ln$ est une bijection de $]0,+\infty[$ sur $\mathbb{R}$. ».`,
    r`**Étape 1 — Simplifier le premier terme.**
Le nombre $12$ est strictement positif, donc l'égalité $e^{\ln x}=x$ s'applique avec $x=12$. On obtient $e^{\ln 12}=12$.

**Étape 2 — Simplifier le second terme.**
Pour tout réel $x$, on a $\ln(e^x)=x$. En prenant $x=4$, on obtient $\ln(e^4)=4$. Le nombre $e^4$ est bien strictement positif.

**Étape 3 — Calculer la différence.**
Ainsi $e^{\ln 12}-\ln(e^4)=12-4=8$. Les deux simplifications sont licites car les arguments des logarithmes sont strictement positifs. La valeur cherchée est donc $8$.

> **Conclusion.** La valeur cherchée est $\boxed{8}$.`,
    r`**Étape 1 — Simplifier le logarithme.**
Pour tout réel $x$, la composée $\ln\circ\exp$ donne $\ln(e^x)=x$. En particulier, pour $x=7$, on obtient $\ln(e^7)=7$.

**Étape 2 — Simplifier l'exponentielle.**
Le nombre $2$ est strictement positif, donc la composée $\exp\circ\ln$ donne $e^{\ln 2}=2$. L'expression étudiée devient alors $\ln(e^7)-e^{\ln 2}=7-2$.

**Étape 3 — Calculer et conclure.**
La différence vaut $7-2=5$. Les deux expressions sont définies, car $e^7>0$ et $2>0$. La valeur cherchée est donc $5$.

> **Conclusion.** La valeur cherchée est $\boxed{5}$.`,
    r`**Étape 1 — Utiliser l'équivalence fondamentale.**
Pour tout réel $x>0$ et tout réel $y$, on a $\ln x=y$ si et seulement si $x=e^y$. Ici $y=-2$, donc l'équation $\ln x=-2$ équivaut à $x=e^{-2}$.

**Étape 2 — Mettre la solution sous forme de quotient.**
On sait que $e^{-2}=\frac{1}{e^2}$. Cette valeur est strictement positive, donc elle appartient bien au domaine de $\ln$. De plus, $\ln\left(\frac{1}{e^2}\right)=-2$.

**Étape 3 — Choisir la proposition.**
La proposition C est correcte. Les propositions A et B proposent des nombres négatifs, qui ne peuvent pas être des logarithmes, et la proposition D est fausse car $\ln x$ peut être négatif lorsque $0<x<1$.

> **Conclusion.** La bonne réponse est la proposition C : « $x=\frac{1}{e^2}$ ».`,
    r`**Étape 1 — Résoudre l'équation.**
L'équation $\ln x=e$ est définie pour $x>0$. D'après l'équivalence fondamentale, elle équivaut à $x=e^e$, car $e$ est un réel.

**Étape 2 — Comparer avec la valeur proposée.**
La valeur $x=1$ ne vérifie pas l'équation, puisque $\ln 1=0$ et non $e$. De plus, $e^e$ est strictement supérieur à $1$, car $e>1$ et la fonction exponentielle est strictement croissante.

**Étape 3 — Conclure.**
La solution de l'équation est $x=e^e$ et non $x=1$. La réponse est donc négative. On retiendra qu'il ne faut pas confondre $\ln x=e$ avec $\ln x=1$, qui donnerait $x=e$.

> **Conclusion.** La réponse est « non » : la solution de $\ln x=e$ est $x=e^e$ et non $1$.`,
    r`**Étape 1 — Vérifier les propositions A et B.**
La proposition A est vraie : pour $x>0$, $e^x>0$ et $\ln(e^x)=x$, donc $t=e^x$ est l'unique solution de $\ln t=x$. La proposition B est vraie : $\ln$ est une bijection de $]0,+\infty[$ sur $\mathbb{R}$, donc elle prend toutes les valeurs réelles, négatives, nulles ou positives.

**Étape 2 — Vérifier la proposition C.**
La proposition C est vraie : $\ln 1=0$, car $e^0=1$. La courbe de $\ln$ passe donc par le point de coordonnées $(1;0)$, qui est son intersection avec l'axe des abscisses.

**Étape 3 — Réfuter la proposition D.**
La proposition D est fausse : pour tout réel $x$, on a $\ln(e^x)=x$, et non $e^x$. Par exemple, $\ln(e^2)=2$ alors que $e^2$ est bien plus grand.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Pour tout $x>0$, l'équation $\ln t=x$ d'inconnue $t$ a pour solution $t=e^x$. », la proposition B : « La fonction $\ln$ prend des valeurs négatives, nulles et positives. » et la proposition C : « La courbe de $\ln$ coupe l'axe des abscisses au point de coordonnées $(1;0)$. ».`,
    r`**Étape 1 — Simplifier le premier terme.**
Le nombre $7$ est strictement positif, donc l'égalité $e^{\ln x}=x$ s'applique : $e^{\ln 7}=7$. Ce terme est bien défini.

**Étape 2 — Simplifier le second terme.**
Pour tout réel $x$, on a $\ln(e^x)=x$. En particulier, $\ln(e^{-2})=-2$. Le nombre $e^{-2}$ est strictement positif, donc l'expression a du sens.

**Étape 3 — Additionner les deux termes.**
On obtient $e^{\ln 7}+\ln(e^{-2})=7+(-2)=5$. Le résultat est cohérent : le premier terme vaut $7$ et le second est négatif, égal à $-2$. La somme vaut bien $5$.

> **Conclusion.** La valeur cherchée est $\boxed{5}$.`,
    r`**Étape 1 — Vérifier le domaine de l'expression.**
Pour tout réel $x$, on a $e^x>0$. L'argument du logarithme est donc toujours strictement positif, ce qui signifie que l'expression $\ln(e^x)$ est définie sur $\mathbb{R}$ tout entier.

**Étape 2 — Simplifier la composée.**
La fonction $\ln$ est la réciproque de la fonction exponentielle. Pour tout réel $x$, on a donc $\ln(e^x)=x$. La composée $\ln\circ\exp$ est l'identité sur $\mathbb{R}$.

**Étape 3 — Choisir la proposition.**
La proposition A est correcte : l'expression est définie pour tout réel $x$ et vaut $x$. Les propositions B et D sont fausses, car elles restreignent à tort le domaine à $x>0$. La proposition C confond $\ln(e^x)$ avec $e^x$.

> **Conclusion.** La bonne réponse est la proposition A : « est définie et vaut $x$ ».`,
    r`**Étape 1 — Identifier la condition d'existence.**
L'expression $e^{\ln x}$ comporte le logarithme $\ln x$. Or $\ln x$ n'est défini que pour $x>0$. L'expression n'a donc de sens que pour $x$ strictement positif.

**Étape 2 — Vérifier que tout $x>0$ convient.**
Si $x>0$, alors $\ln x$ existe, et l'exponentielle de $\ln x$ existe aussi. De plus, $e^{\ln x}=x$. L'ensemble des réels $x$ pour lesquels l'expression est définie est donc exactement $]0,+\infty[$.

**Étape 3 — Choisir la proposition.**
La proposition D est correcte. La proposition B est fausse car $x=0$ ne convient pas, la proposition C est fausse car $x=0$ ne convient pas non plus, et la proposition A est une justification erronée : le domaine se détermine directement.

> **Conclusion.** La bonne réponse est la proposition D : « $]0,+\infty[$ ».`,
    r`**Étape 1 — Utiliser l'équivalence fondamentale.**
Pour tout réel $x>0$ et tout réel $y$, on a $\ln x=y$ si et seulement si $x=e^y$. Ici $y=-100$, donc l'équation $\ln x=-100$ équivaut à $x=e^{-100}$.

**Étape 2 — Vérifier l'appartenance au domaine.**
La fonction exponentielle est strictement positive sur $\mathbb{R}$, donc $e^{-100}>0$. La valeur $x=e^{-100}$ appartient bien à l'intervalle $]0,+\infty[$.

**Étape 3 — Conclure.**
La valeur $e^{-100}$ vérifie $\ln(e^{-100})=-100$ par la propriété de réciprocité. L'équation admet donc une solution dans $]0,+\infty[$. La réponse est positive, même si cette solution est numériquement très petite.

> **Conclusion.** La réponse est « oui ».`,
    r`**Étape 1 — Vérifier les propositions A et B.**
La proposition A est vraie : pour tout réel $x$, $e^x>0$, donc $\ln(e^x)$ est défini et vaut $x$. La proposition B est vraie : pour tout $x>0$, $\ln x$ existe et $e^{\ln x}=x$.

**Étape 2 — Vérifier la proposition C.**
La fonction $\ln$ est une bijection de $]0,+\infty[$ sur $\mathbb{R}$. Pour tout réel $y$, l'équation $\ln x=y$ admet donc une unique solution dans $]0,+\infty[$, à savoir $x=e^y$. La proposition C est vraie.

**Étape 3 — Réfuter la proposition D.**
La proposition D est fausse : pour tout réel $y$, $e^y>0$, donc l'équation $e^y=-1$ n'a aucune solution réelle. De plus, $\ln(-1)$ n'est pas défini, car $-1\le0$.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Pour tout réel $x$, $\ln(e^x)$ est défini et égal à $x$. », la proposition B : « Pour tout réel $x>0$, $e^{\ln x}=x$. » et la proposition C : « Pour tout réel $y$, l'équation $\ln x=y$ a une unique solution $x=e^y$ dans $]0,+\infty[$. ».`,
    r`**Étape 1 — Simplifier l'exposant.**
Le nombre $4$ est strictement positif, donc l'égalité $e^{\ln x}=x$ donne $e^{\ln 4}=4$. L'expression devient alors $\ln\left(e^4\right)$.

**Étape 2 — Simplifier le logarithme.**
Pour tout réel $x$, on a $\ln(e^x)=x$. En prenant $x=4$, on obtient $\ln(e^4)=4$. Toutes les expressions rencontrées sont bien définies, car $4>0$ et $e^4>0$.

**Étape 3 — Conclure.**
La valeur cherchée est donc $4$. On peut vérifier le calcul étape par étape : $e^{\ln 4}=4$, puis $e^4>0$, puis $\ln(e^4)=4$. Le résultat final est bien cohérent.

> **Conclusion.** La valeur cherchée est $\boxed{4}$.`,
  ],
  "tle-logarithme-p1-s1": [
    r`**Étape 1 — Utiliser la réciprocité.**
La fonction $\ln$ est la fonction réciproque de la fonction exponentielle. Pour tout réel $y$, l'image $e^y$ est strictement positive, donc $\ln(e^y)$ est bien défini et vaut $y$.

**Étape 2 — Appliquer l'équivalence fondamentale.**
L'égalité $\ln(e^y)=y$ est l'une des deux équivalences fondamentales du chapitre. Elle est vraie pour tout réel $y$, sans restriction sur le signe de $y$.

**Étape 3 — Choisir la proposition.**
La proposition C est correcte : la composée $\ln\circ\exp$ est l'identité sur $\mathbb{R}$. La proposition A confond $\ln$ et $\exp$, la proposition B donne une valeur constante fausse, et la proposition D est inutile car la simplification ne dépend pas de la valeur numérique de $y$.

> **Conclusion.** La bonne réponse est la proposition C : « $y$ ».`,
    r`**Étape 1 — Vérifier la condition d'application.**
L'égalité $e^{\ln x}=x$ est vraie pour tout réel $x$ strictement positif. Le nombre $6$ est bien strictement positif, donc l'expression $e^{\ln 6}$ a un sens.

**Étape 2 — Simplifier l'expression.**
En remplaçant $x$ par $6$ dans l'égalité fondamentale, on obtient directement $e^{\ln 6}=6$. On peut aussi dire que $\ln 6$ est l'exposant $y$ tel que $e^y=6$.

**Étape 3 — Vérifier la cohérence.**
La fonction exponentielle est strictement croissante et $\ln 6$ est l'exposant qui reconstitue $6$ à partir de $e$. La valeur obtenue est donc bien $6$.

> **Conclusion.** La valeur cherchée est $\boxed{6}$.`,
    r`**Étape 1 — Se placer dans le bon domaine.**
L'expression $e^{\ln x}$ n'a de sens que si $\ln x$ existe, c'est-à-dire si $x>0$. L'énoncé se place précisément sur cet intervalle.

**Étape 2 — Appliquer l'équivalence.**
Pour tout réel $x>0$, les fonctions $\exp$ et $\ln$ sont réciproques l'une de l'autre. On a donc $e^{\ln x}=x$. La condition $x>0$ est exactement celle qui garantit la définition de $\ln x$.

**Étape 3 — Conclure.**
L'égalité annoncée est vraie pour tout réel $x>0$, et elle est fausse pour $x\le0$ car l'expression n'y est pas définie. La réponse est positive.

> **Conclusion.** La réponse est « oui ».`,
    r`**Étape 1 — Vérifier les propositions A et B.**
La proposition A est vraie : pour tout réel $y$, $e^y>0$ et $\ln(e^y)=y$. La proposition B est vraie : pour tout réel $x>0$, $\ln x$ existe et $e^{\ln x}=x$.

**Étape 2 — Vérifier la proposition C.**
La proposition C est l'équivalence fondamentale qui définit le logarithme : pour $x>0$ et $y\in\mathbb{R}$, on a $\ln x=y$ si et seulement si $e^y=x$. Elle est vraie.

**Étape 3 — Réfuter la proposition D.**
La proposition D est fausse : l'écriture $e^{\ln x}$ impose $x>0$. Pour $x=0$ ou $x=-1$, le logarithme $\ln x$ n'est pas défini, donc l'égalité ne peut pas être vraie pour tout réel $x$.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $\ln(e^y)=y$ pour tout réel $y$. », la proposition B : « $e^{\ln x}=x$ pour tout réel $x>0$. » et la proposition C : « $\ln x=y$ équivaut à $e^y=x$ pour $x>0$ et $y\in\mathbb{R}$. ».`,
    r`**Étape 1 — Utiliser la réciprocité.**
Pour tout réel $y$, la fonction $\ln$ est la réciproque de l'exponentielle, donc $\ln(e^y)=y$. Le nombre $e^{-2}$ est strictement positif, ce qui garantit que le logarithme est bien défini.

**Étape 2 — Appliquer avec $y=-2$.**
En remplaçant $y$ par $-2$, on obtient $\ln(e^{-2})=-2$. Le résultat est négatif, ce qui est cohérent avec le fait que $e^{-2}$ est strictement compris entre $0$ et $1$.

**Étape 3 — Vérifier le calcul.**
On peut aussi écrire $e^{-2}=\frac{1}{e^2}$ et se souvenir que $\ln\left(\frac{1}{e^2}\right)=-2$. La valeur cherchée est donc bien $-2$.

> **Conclusion.** La valeur cherchée est $\boxed{-2}$.`,
    r`**Étape 1 — Vérifier la condition d'application.**
L'énoncé suppose $x>0$. Alors $3x>0$, donc l'expression $\ln(3x)$ est définie. L'égalité fondamentale $e^{\ln t}=t$ s'applique avec $t=3x$.

**Étape 2 — Simplifier l'expression.**
On obtient directement $e^{\ln(3x)}=3x$. L'exponentielle et le logarithme se neutralisent parce que l'argument $3x$ est strictement positif.

**Étape 3 — Choisir la proposition.**
La proposition A est correcte. La proposition B confond l'exponentielle et le logarithme, la proposition C remplace $3x$ par $3e^x$ sans justification, et la proposition D est fausse car $x>0$ entraîne $3x>0$.

> **Conclusion.** La bonne réponse est la proposition A : « $3x$ ».`,
    r`**Étape 1 — Simplifier le premier terme.**
Le nombre $2$ est strictement positif, donc l'égalité $e^{\ln x}=x$ s'applique avec $x=2$. On obtient $e^{\ln 2}=2$.

**Étape 2 — Simplifier le second terme.**
Le nombre $5$ est strictement positif, donc de la même manière $e^{\ln 5}=5$. Les deux exponentielles de logarithmes sont bien définies.

**Étape 3 — Additionner.**
On obtient $e^{\ln 2}+e^{\ln 5}=2+5=7$. La somme est donc égale à $7$. On ne confondra pas avec $e^{\ln 2+\ln 5}$, qui vaudrait $10$ : ici les deux exponentielles sont séparées par une addition.

> **Conclusion.** La valeur cherchée est $\boxed{7}$.`,
    r`**Étape 1 — Étudier le signe de l'argument.**
Pour tout réel $x$, le nombre $2x-1$ est un réel, et l'exponentielle $e^{2x-1}$ est strictement positive. L'argument du logarithme est donc toujours strictement positif.

**Étape 2 — En déduire le domaine.**
Comme $e^{2x-1}>0$ pour tout réel $x$, l'expression $\ln(e^{2x-1})$ est définie sur $\mathbb{R}$ tout entier. Aucune condition supplémentaire n'est nécessaire.

**Étape 3 — Simplifier et conclure.**
Par réciprocité, $\ln(e^{2x-1})=2x-1$ pour tout réel $x$. L'expression est donc bien définie pour tout réel $x$. La réponse est positive.

> **Conclusion.** La réponse est « oui ».`,
    r`**Étape 1 — Vérifier les propositions A et B.**
La proposition A est vraie : pour tout réel $x$, $e^{x^2+1}>0$, donc $\ln(e^{x^2+1})=x^2+1$. La proposition B est vraie : pour tout réel $x$, $x^2+1>0$, donc $e^{\ln(x^2+1)}=x^2+1$.

**Étape 2 — Vérifier la proposition C.**
Pour tout réel $x$, $e^{3x}>0$, donc $\ln(e^{3x})=3x$. La proposition C est vraie.

**Étape 3 — Réfuter la proposition D.**
La proposition D est fausse : lorsque $x=0$, on a $x^2=0$ et l'expression $\ln(x^2)=\ln 0$ n'est pas définie. L'égalité $e^{\ln(x^2)}=x^2$ n'est vraie que pour $x\neq0$, pas pour tout réel $x$.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $\ln(e^{x^2+1})=x^2+1$ pour tout réel $x$. », la proposition B : « $e^{\ln(x^2+1)}=x^2+1$ pour tout réel $x$. » et la proposition C : « $\ln(e^{3x})=3x$ pour tout réel $x$. ».`,
    r`**Étape 1 — Simplifier le premier terme.**
Pour tout réel $x$, on a $\ln(e^x)=x$. En prenant $x=4$, on obtient $\ln(e^4)=4$. Le nombre $e^4$ est strictement positif.

**Étape 2 — Simplifier le second terme.**
Le nombre $3$ est strictement positif, donc $e^{\ln 3}=3$. L'expression étudiée devient $\ln(e^4)-e^{\ln 3}=4-3$.

**Étape 3 — Calculer la différence.**
On obtient $4-3=1$. Les deux simplifications sont licites, car les arguments des logarithmes sont strictement positifs. La valeur cherchée est donc $1$.

> **Conclusion.** La valeur cherchée est $\boxed{1}$.`,
    r`**Étape 1 — Simplifier le premier facteur.**
Pour tout réel $y$, on a $\ln(e^y)=y$. En prenant $y=\frac{1}{2}$, on obtient $\ln\left(e^{1/2}\right)=\frac{1}{2}$. Le nombre $e^{1/2}$ est strictement positif.

**Étape 2 — Simplifier le second facteur.**
Le nombre $4$ est strictement positif, donc l'égalité $e^{\ln x}=x$ donne $e^{\ln 4}=4$.

**Étape 3 — Multiplier les deux résultats.**
On obtient $\ln\left(e^{1/2}\right)\times e^{\ln 4}=\frac{1}{2}\times4=2$. Le produit est bien défini et la valeur cherchée est $2$.

> **Conclusion.** La valeur cherchée est $\boxed{2}$.`,
    r`**Étape 1 — Utiliser l'équivalence fondamentale.**
Pour tout réel $x>0$, on a $\ln x=5$ si et seulement si $x=e^5$. L'équation est définie sur $]0,+\infty[$ et $e^5$ appartient bien à cet intervalle.

**Étape 2 — Vérifier la solution.**
En remplaçant $x$ par $e^5$, on obtient $\ln(e^5)=5$ par réciprocité. La valeur $x=e^5$ est donc bien l'unique solution de l'équation.

**Étape 3 — Choisir la proposition.**
La proposition D est correcte. Les propositions B et C donnent des valeurs qui ne vérifient pas l'équation, et la proposition A est fausse car l'équivalence fondamentale permet de résoudre directement sans valeur approchée.

> **Conclusion.** La bonne réponse est la proposition D : « $x=e^5$ ».`,
    r`**Étape 1 — Utiliser l'équivalence fondamentale.**
L'équation $\ln x=e^2$ est définie pour $x>0$. Elle équivaut à $x=e^{e^2}$, car le second membre $e^2$ est un réel.

**Étape 2 — Comparer les deux valeurs.**
La valeur proposée $x=e^2$ ne vérifie pas l'équation : en effet, $\ln(e^2)=2$ et non $e^2$. De plus, $e^2$ est strictement supérieur à $2$, donc $e^{e^2}$ est bien différent de $e^2$.

**Étape 3 — Conclure.**
L'unique solution de l'équation est $x=e^{e^2}$, et non $x=e^2$. La réponse est donc négative. On retiendra la différence entre $\ln x=2$, qui donne $x=e^2$, et $\ln x=e^2$, qui donne $x=e^{e^2}$.

> **Conclusion.** La réponse est « non » : l'unique solution est $x=e^{e^2}$ et non $x=e^2$.`,
    r`**Étape 1 — Vérifier les propositions A et B.**
La proposition A est vraie : pour tout réel $y$, $e^y>0$ et $\ln(e^y)=y$. La proposition B est vraie : pour tout réel $x>0$, $\ln x$ existe et $e^{\ln x}=x$.

**Étape 2 — Vérifier la proposition C.**
L'équation $\ln x=2$ est définie pour $x>0$. D'après l'équivalence fondamentale, elle donne $x=e^2$. La proposition C est vraie.

**Étape 3 — Réfuter la proposition D.**
L'expression $e^{\ln(x-1)}$ exige que $\ln(x-1)$ soit défini, donc que $x-1>0$, c'est-à-dire $x>1$. Elle n'est pas définie pour tout réel $x$, par exemple pas pour $x=0$. La proposition D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Pour tout réel $y$, $\ln(e^y)=y$. », la proposition B : « Pour tout réel $x>0$, $e^{\ln x}=x$. » et la proposition C : « L'équation $\ln x=2$ a pour solution $x=e^2$. ».`,
    r`**Étape 1 — Simplifier l'exposant.**
Le nombre $3$ est strictement positif, donc $e^{\ln 3}=3$. L'expression devient $\ln\left(e^3\right)$.

**Étape 2 — Appliquer la réciprocité.**
Pour tout réel $x$, on a $\ln(e^x)=x$. En prenant $x=3$, on obtient $\ln(e^3)=3$. L'expression initiale est donc bien définie.

**Étape 3 — Conclure.**
La valeur cherchée est $3$. On peut vérifier le calcul : $e^{\ln 3}=3$, puis $e^3>0$, puis $\ln(e^3)=3$. La réponse est cohérente.

> **Conclusion.** La valeur cherchée est $\boxed{3}$.`,
    r`**Étape 1 — Vérifier le domaine de l'expression.**
Pour tout réel $x$, on a $x^2\ge0$, donc $x^2+1\ge1>0$. L'argument du logarithme est donc toujours strictement positif : l'expression $e^{\ln(x^2+1)}$ est définie sur $\mathbb{R}$ tout entier.

**Étape 2 — Simplifier.**
Comme $x^2+1$ est strictement positif pour tout réel $x$, l'égalité fondamentale $e^{\ln t}=t$ s'applique avec $t=x^2+1$. On obtient $e^{\ln(x^2+1)}=x^2+1$.

**Étape 3 — Choisir la proposition.**
La proposition B est correcte. La proposition A est fausse car rien n'interdit $x<0$, la proposition C oublie le $+1$, et la proposition D est fausse car l'argument $x^2+1$ est toujours positif, même lorsque $x$ est négatif.

> **Conclusion.** La bonne réponse est la proposition B : « est définie et vaut $x^2+1$ ».`,
    r`**Étape 1 — Déterminer le domaine de l'équation.**
L'expression $e^{\ln(x-2)}$ n'est définie que si $x-2>0$, c'est-à-dire si $x>2$. Toute solution éventuelle doit donc appartenir à $]2,+\infty[$.

**Étape 2 — Simplifier puis résoudre.**
Pour $x>2$, on a $e^{\ln(x-2)}=x-2$. L'équation devient donc $x-2=3$, soit $x=5$. La valeur $5$ vérifie bien $5>2$, donc elle est une solution valable.

**Étape 3 — Conclure sur le nombre de solutions.**
L'équation équivaut à $x=5$ sur son domaine : elle admet exactement une solution réelle. La proposition C est correcte.

> **Conclusion.** La bonne réponse est la proposition C : « $1$ ».`,
    r`**Étape 1 — Identifier la condition d'existence.**
L'expression $e^{\ln(x^2)}$ contient le logarithme $\ln(x^2)$. Celui-ci n'est défini que si $x^2>0$, ce qui équivaut à $x\neq0$.

**Étape 2 — Examiner le cas $x=0$.**
Lorsque $x=0$, on a $x^2=0$ et l'écriture $\ln 0$ n'a pas de sens. L'expression $e^{\ln(x^2)}$ n'est donc pas définie en $0$.

**Étape 3 — Conclure.**
L'expression est définie sur $\mathbb{R}^*$, et pas en $0$. La réponse est négative. Pour tout $x\neq0$, elle vaut $x^2$, mais il ne faut pas oublier d'exclure la valeur $0$.

> **Conclusion.** La réponse est « non » : l'expression n'est pas définie en $x=0$, car $\ln 0$ n'existe pas.`,
    r`**Étape 1 — Vérifier les propositions A et B.**
La proposition A est vraie : pour tout réel $x$, $x^2+1>0$, donc $e^{\ln(x^2+1)}=x^2+1$. La proposition B est vraie : pour tout réel $x$, $e^{x^2+1}>0$, donc $\ln(e^{x^2+1})=x^2+1$.

**Étape 2 — Vérifier la proposition C.**
L'expression $e^{\ln(x^2)}$ exige $x^2>0$, c'est-à-dire $x\neq0$. Son domaine est donc exactement $\mathbb{R}^*$. La proposition C est vraie.

**Étape 3 — Réfuter la proposition D.**
La proposition D est fausse : pour $x=0$, l'expression $e^{\ln(x^2)}$ n'est pas définie, donc l'égalité ne peut pas être vraie pour tout réel $x$. Elle n'est vraie que pour $x\neq0$.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Pour tout réel $x$, $e^{\ln(x^2+1)}=x^2+1$. », la proposition B : « Pour tout réel $x$, $\ln(e^{x^2+1})=x^2+1$. » et la proposition C : « L'expression $e^{\ln(x^2)}$ est définie sur $\mathbb{R}^*$. ».`,
    r`**Étape 1 — Simplifier le premier terme.**
Le nombre $5$ est strictement positif, donc $e^{\ln 5}=5$. L'expression $\ln\left(e^{e^{\ln 5}}\right)$ devient alors $\ln\left(e^5\right)$.

**Étape 2 — Simplifier le logarithme.**
Pour tout réel $x$, on a $\ln(e^x)=x$. En prenant $x=5$, on obtient $\ln(e^5)=5$. Le premier terme vaut donc $5$.

**Étape 3 — Soustraire le second terme.**
Le nombre $2$ est strictement positif, donc $e^{\ln 2}=2$. La différence vaut $5-2=3$. Toutes les expressions rencontrées sont définies, et la valeur cherchée est $3$.

> **Conclusion.** La valeur cherchée est $\boxed{3}$.`,
  ],
  "tle-logarithme-p1-s2": [
    r`**Étape 1 — Revenir à la définition.**
Le nombre $\ln e$ est l'unique réel $y$ tel que $e^y=e$. Or $e^1=e$, donc cet exposant est $y=1$.

**Étape 2 — Utiliser la réciprocité.**
La fonction $\ln$ est la fonction réciproque de la fonction exponentielle. Pour tout réel $x$, on a $\ln(e^x)=x$. En prenant $x=1$, on obtient $\ln(e)=1$.

**Étape 3 — Choisir la proposition.**
La proposition A est correcte : $\ln e=1$. La proposition B confond avec $\ln 1=0$, la proposition C confond le logarithme avec son argument, et la proposition D est fausse car $e$ est une constante connue.

> **Conclusion.** La bonne réponse est la proposition A : « $1$ ».`,
    r`**Étape 1 — Utiliser la définition du logarithme.**
Le nombre $\ln 1$ est l'unique réel $y$ tel que $e^y=1$. Or on sait que $e^0=1$. L'exposant cherché est donc $y=0$.

**Étape 2 — Vérifier avec la réciprocité.**
On peut aussi écrire $1=e^0$, donc $\ln 1=\ln(e^0)=0$ par la propriété $\ln(e^x)=x$. Le nombre $1$ est strictement positif, donc l'expression a bien un sens.

**Étape 3 — Conclure.**
La valeur de $\ln 1$ est $0$. Ce n'est pas la valeur $1$ : le logarithme de $1$ est nul, ce qui correspond à l'ordonnée nulle de la courbe au point d'abscisse $1$.

> **Conclusion.** La valeur cherchée est $\boxed{0}$.`,
    r`**Étape 1 — Utiliser la réciprocité.**
Pour tout réel $x$, on a $\ln(e^x)=x$. Le nombre $e^3$ est strictement positif, donc l'expression $\ln(e^3)$ est bien définie.

**Étape 2 — Appliquer avec $x=3$.**
En remplaçant $x$ par $3$, on obtient directement $\ln(e^3)=3$. On peut aussi dire que $3$ est l'exposant qu'il faut donner à $e$ pour obtenir $e^3$.

**Étape 3 — Conclure.**
L'égalité $\ln(e^3)=3$ est donc vraie. La réponse est positive. On ne confondra pas avec $(\ln e)^3$, qui vaudrait $1^3=1$.

> **Conclusion.** La réponse est « oui ».`,
    r`**Étape 1 — Vérifier les propositions A, B et C.**
La proposition A est vraie : $e^0=1$, donc $\ln 1=0$. La proposition B est vraie : $e^1=e$, donc $\ln e=1$. La proposition C est vraie : $\ln(e^2)=2$ par réciprocité.

**Étape 2 — Réfuter la proposition D.**
La proposition D est fausse : le logarithme n'est défini que sur $]0,+\infty[$, donc $\ln 0$ n'existe pas. On ne peut pas écrire $\ln 0=1$.

**Étape 3 — Conclure.**
Les valeurs exactes sont celles des propositions A, B et C. La proposition D est à rejeter.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $\ln 1=0$ », la proposition B : « $\ln e=1$ » et la proposition C : « $\ln(e^2)=2$ ».`,
    r`**Étape 1 — Utiliser la réciprocité.**
Pour tout réel $x$, on a $\ln(e^x)=x$. Le nombre $e^{-1}$ est strictement positif, donc $\ln(e^{-1})$ est bien défini.

**Étape 2 — Appliquer avec $x=-1$.**
En remplaçant $x$ par $-1$, on obtient $\ln(e^{-1})=-1$. Le résultat est négatif, ce qui est cohérent puisque $e^{-1}=\frac{1}{e}$ est strictement compris entre $0$ et $1$.

**Étape 3 — Conclure.**
La valeur cherchée est $-1$. On peut vérifier que $e^{-1}$ est l'inverse de $e$, et que son logarithme est l'opposé de $\ln e=1$.

> **Conclusion.** La valeur cherchée est $\boxed{-1}$.`,
    r`**Étape 1 — Écrire la racine comme une puissance.**
Pour tout réel strictement positif, $\sqrt{e}=e^{1/2}$. Le nombre $e^{1/2}$ est strictement positif, donc son logarithme est bien défini.

**Étape 2 — Appliquer la réciprocité.**
Pour tout réel $x$, $\ln(e^x)=x$. En prenant $x=\frac{1}{2}$, on obtient $\ln\sqrt{e}=\ln\left(e^{1/2}\right)=\frac{1}{2}$.

**Étape 3 — Choisir la proposition.**
La proposition C est correcte. La proposition A donnerait $\ln 1=0$, la proposition B correspondrait à $\ln e=1$, et la proposition D est fausse car la racine carrée de $e$ est un réel strictement positif bien défini.

> **Conclusion.** La bonne réponse est la proposition C : « $\frac{1}{2}$ ».`,
    r`**Étape 1 — Simplifier chaque terme.**
Pour tout entier relatif $n$, on a $\ln(e^n)=n$. Ainsi $\ln(e^4)=4$ et $\ln(e^{-2})=-2$. Les deux arguments $e^4$ et $e^{-2}$ sont strictement positifs.

**Étape 2 — Additionner.**
On obtient $\ln(e^4)+\ln(e^{-2})=4+(-2)=2$. Le résultat est cohérent : la somme d'un logarithme positif et d'un logarithme négatif peut être positive si le premier terme domine.

**Étape 3 — Conclure.**
La valeur cherchée est $2$. On ne confondra pas avec $\ln(e^4\times e^{-2})$, qui donnerait le même résultat par la propriété du produit, mais l'énoncé demande bien la somme des logarithmes.

> **Conclusion.** La valeur cherchée est $\boxed{2}$.`,
    r`**Étape 1 — Rappeler la valeur approchée de $\ln 2$.**
Le cours donne $\ln 2\approx0{,}693$. Cette valeur est obtenue à la calculatrice et est souvent utilisée pour estimer des quantités faisant intervenir le logarithme de $2$.

**Étape 2 — Vérifier la cohérence.**
On a $0{,}693$ proche de $\ln 2$, et l'exponentielle de $0{,}693$ vaut environ $2$. De plus, $2>1$, donc $\ln 2$ est bien positif, ce que confirme la valeur approchée.

**Étape 3 — Conclure.**
La valeur approchée arrondie à trois décimales est bien $0{,}693$. La réponse est positive.

> **Conclusion.** La réponse est « oui ».`,
    r`**Étape 1 — Vérifier les propositions A et B.**
La proposition A est vraie : $\ln(e^{-1})=-1$. La proposition B est vraie : $\sqrt{e}=e^{1/2}$, donc $\ln\sqrt{e}=\frac{1}{2}$. La proposition C est vraie : $e^0=1$, donc $\ln(e^0)=\ln 1=0$.

**Étape 2 — Réfuter la proposition D.**
La proposition D est fausse : $\ln(e^{-2})=-2$ et non $2$. L'exposant de $e$ est négatif, donc le logarithme correspondant est négatif.

**Étape 3 — Conclure.**
Les égalités vraies sont celles des propositions A, B et C.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $\ln(e^{-1})=-1$ », la proposition B : « $\ln\sqrt{e}=\frac{1}{2}$ » et la proposition C : « $\ln(e^0)=0$ ».`,
    r`**Étape 1 — Simplifier chaque terme.**
Pour tout entier relatif $n$, on a $\ln(e^n)=n$. En particulier, $\ln(e^2)=2$ et $\ln(e^3)=3$. Les arguments $e^2$ et $e^3$ sont strictement positifs.

**Étape 2 — Additionner.**
On obtient $\ln(e^2)+\ln(e^3)=2+3=5$. Le résultat est cohérent avec le fait que les deux termes sont des logarithmes de nombres supérieurs à $1$, donc positifs.

**Étape 3 — Conclure.**
La valeur cherchée est $5$. On peut vérifier que $\ln(e^2\times e^3)=\ln(e^5)=5$, ce qui confirme le calcul par la propriété du produit.

> **Conclusion.** La valeur cherchée est $\boxed{5}$.`,
    r`**Étape 1 — Simplifier le logarithme intérieur.**
Pour tout réel $x$, $\ln(e^x)=x$. En particulier, $\ln(e^7)=7$. L'expression devient alors $e^{\ln 7}$.

**Étape 2 — Simplifier l'exponentielle.**
Le nombre $7$ est strictement positif, donc l'égalité $e^{\ln x}=x$ s'applique avec $x=7$. On obtient $e^{\ln 7}=7$.

**Étape 3 — Vérifier les domaines.**
Le nombre $\ln(e^7)=7$ est strictement positif, donc $\ln(\ln(e^7))=\ln 7$ a bien un sens. Toutes les étapes sont licites et la valeur cherchée est $7$.

> **Conclusion.** La valeur cherchée est $\boxed{7}$.`,
    r`**Étape 1 — Écrire le produit comme une puissance de $e$.**
On sait que $\sqrt{e}=e^{1/2}$. Ainsi $e^2\sqrt{e}=e^2\times e^{1/2}=e^{2+1/2}=e^{5/2}$. Le nombre obtenu est strictement positif.

**Étape 2 — Appliquer le logarithme.**
Pour tout réel $x$, $\ln(e^x)=x$. En prenant $x=\frac{5}{2}$, on obtient $\ln(e^2\sqrt{e})=\ln(e^{5/2})=\frac{5}{2}$.

**Étape 3 — Choisir la proposition.**
La proposition B est correcte. La proposition A oublie la contribution de $\sqrt{e}$, la proposition C doublerait le résultat, et la proposition D est fausse car le produit se simplifie bien en une puissance de $e$.

> **Conclusion.** La bonne réponse est la proposition B : « $\frac{5}{2}$ ».`,
    r`**Étape 1 — Écrire l'inverse de $e$ comme une puissance.**
On a $\frac{1}{e}=e^{-1}$. Le nombre $e^{-1}$ est strictement positif, donc son logarithme est bien défini.

**Étape 2 — Simplifier le logarithme.**
Pour tout réel $x$, $\ln(e^x)=x$. En prenant $x=-1$, on obtient $\ln\left(\frac{1}{e}\right)=\ln(e^{-1})=-1$. Ce résultat est négatif, ce qui est cohérent car $\frac{1}{e}$ est compris entre $0$ et $1$.

**Étape 3 — Conclure.**
L'égalité annoncée $\ln\left(\frac{1}{e}\right)=1$ est fausse : la valeur correcte est $-1$. La réponse est donc négative.

> **Conclusion.** La réponse est « non » : on a $\ln\left(\frac{1}{e}\right)=-1$ et non $1$.`,
    r`**Étape 1 — Vérifier les propositions A et B.**
Les valeurs approchées du cours sont $\ln 2\approx0{,}693$ et $\ln 3\approx1{,}099$. Les propositions A et B sont donc vraies.

**Étape 2 — Vérifier la proposition C et réfuter D.**
La valeur approchée de $\ln 10$ est $2{,}303$ : la proposition C est vraie. La proposition D est fausse, car elle attribue à $\ln 10$ la valeur approchée de $\ln 3$, ce qui est incohérent puisque $10\neq3$.

**Étape 3 — Conclure.**
Les valeurs approchées correctes sont celles des propositions A, B et C.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $\ln 2\approx0{,}693$ », la proposition B : « $\ln 3\approx1{,}099$ » et la proposition C : « $\ln 10\approx2{,}303$ ».`,
    r`**Étape 1 — Simplifier chaque terme.**
Pour tout réel $x$, $\ln(e^x)=x$, donc $\ln(e^3)=3$. Le nombre $5$ est strictement positif, donc $e^{\ln 5}=5$. Enfin, $\ln 1=0$.

**Étape 2 — Calculer la somme.**
On obtient $\ln(e^3)+e^{\ln 5}-\ln 1=3+5-0=8$. Les trois expressions sont bien définies : $e^3>0$, $5>0$ et $1>0$.

**Étape 3 — Conclure.**
La valeur cherchée est $8$. Le calcul mélange les deux composées réciproques, mais chacune est appliquée dans son domaine de validité.

> **Conclusion.** La valeur cherchée est $\boxed{8}$.`,
    r`**Étape 1 — Simplifier l'exposant intérieur.**
Le nombre $2$ est strictement positif, donc $e^{\ln 2}=2$. L'expression étudiée devient $\ln\left(e^2\right)$.

**Étape 2 — Appliquer la réciprocité.**
Pour tout réel $x$, on a $\ln(e^x)=x$. En prenant $x=2$, on obtient $\ln(e^2)=2$. Toutes les expressions rencontrées sont définies, car $2>0$ et $e^2>0$.

**Étape 3 — Choisir la proposition.**
La proposition D est correcte : la valeur exacte est $2$. La proposition B correspondrait à $e^2$, la proposition C à $e$, et la proposition A à $0$ : ce sont des confusions entre les différentes composées.

> **Conclusion.** La bonne réponse est la proposition D : « $2$ ».`,
    r`**Étape 1 — Vérifier le domaine.**
Pour tout entier relatif $n$, le nombre $e^n$ est strictement positif. L'expression $\ln(e^n)$ est donc définie pour toute valeur de $n$, positive, nulle ou négative.

**Étape 2 — Appliquer la réciprocité.**
La fonction $\ln$ est la réciproque de la fonction exponentielle, donc $\ln(e^x)=x$ pour tout réel $x$. En prenant $x=n$, on obtient $\ln(e^n)=n$, sans condition supplémentaire sur le signe de $n$.

**Étape 3 — Choisir la proposition.**
La proposition A est correcte. La proposition D est fausse car la formule reste valable pour $n$ négatif : par exemple $\ln(e^{-2})=-2$.

> **Conclusion.** La bonne réponse est la proposition A : « $n$ ».`,
    r`**Étape 1 — Utiliser la réciprocité.**
Le nombre $\ln 2$ est un réel, donc l'expression $\ln\left(e^{\ln 2}\right)$ est bien définie. Pour tout réel $y$, on a $\ln(e^y)=y$.

**Étape 2 — Appliquer avec $y=\ln 2$.**
En remplaçant $y$ par $\ln 2$, on obtient $\ln\left(e^{\ln 2}\right)=\ln 2$. Ce résultat n'est pas égal à $2$ : en effet, $\ln 2\approx0{,}693$.

**Étape 3 — Conclure.**
L'égalité annoncée est donc fausse. On a simplifié $\ln\circ\exp$ et non $\exp\circ\ln$ : le résultat final est $\ln 2$. La réponse est négative.

> **Conclusion.** La réponse est « non » : on a $\ln\left(e^{\ln 2}\right)=\ln 2$ et non $2$.`,
    r`**Étape 1 — Vérifier les propositions A, B et C.**
La proposition A est vraie : pour tout entier relatif $n$, $e^n>0$ et $\ln(e^n)=n$. La proposition B est vraie : $\ln 2$ est un réel, donc $\ln\left(e^{\ln 2}\right)=\ln 2$. La proposition C est vraie : $\sqrt{e}=e^{1/2}$, donc $\ln\sqrt{e}=\frac{1}{2}$.

**Étape 2 — Réfuter la proposition D.**
La proposition D est fausse : $\ln(e^{-2})=-2$ et non $\frac{1}{2}$. La valeur $\frac{1}{2}$ correspond à $\ln\sqrt{e}$, pas à $\ln(e^{-2})$.

**Étape 3 — Conclure.**
Les affirmations vraies sont celles des propositions A, B et C.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Pour tout entier relatif $n$, $\ln(e^n)=n$. », la proposition B : « $\ln\left(e^{\ln 2}\right)=\ln 2$. » et la proposition C : « $\ln\sqrt{e}=\frac{1}{2}$. ».`,
    r`**Étape 1 — Simplifier le logarithme intérieur.**
Pour tout réel $x$, $\ln(e^x)=x$. En prenant $x=e^3$, on obtient $\ln\left(e^{e^3}\right)=e^3$. L'expression devient alors $e^{\ln(e^3)}$.

**Étape 2 — Simplifier le second logarithme.**
De même, $\ln(e^3)=3$. L'expression devient donc $e^{\ln 3}$. Toutes les étapes sont licites car $e^3>0$ et $3>0$.

**Étape 3 — Conclure.**
Le nombre $3$ est strictement positif, donc $e^{\ln 3}=3$. La valeur cherchée est $3$. Les compositions successives de $\ln$ et de $\exp$ se neutralisent à chaque fois que le domaine le permet.

> **Conclusion.** La valeur cherchée est $\boxed{3}$.`,
  ],
  "tle-logarithme-p1-s3": [
    r`**Étape 1 — Utiliser l'équivalence fondamentale.**
Pour $x>0$, $\ln x=0$ équivaut à $x=e^0$. Le domaine de $\ln$ est donc respecté, et l'équivalence fondamentale permet de passer directement à l'exponentielle.

**Étape 2 — Calculer.**
Or $e^0=1$. Donc l'unique solution de $\ln x=0$ est $x=1$. On vérifie bien que $1$ appartient à $]0;+\infty[$.

**Étape 3 — Conclure.**
La solution $x=1$ est valable, et la stricte croissance de $\ln$ garantit qu'il n'y en a pas d'autre. La valeur cherchée est $1$.

> **Conclusion.** La valeur cherchée est $\boxed{1}$.`,
    r`**Étape 1 — Rappeler le sens de variation de $\ln$.**
La fonction $\ln$ est strictement croissante sur $]0;+\infty[$ et $\ln 1=0$.

**Étape 2 — Résoudre l'inéquation.**
Pour $x>0$, $\ln x>0$ équivaut à $\ln x>\ln 1$, donc à $x>1$ par stricte croissance.

**Étape 3 — Identifier la proposition.**
La condition est $x>1$, ce qui correspond à la proposition B. La condition $x>0$ est trop large : par exemple $\ln\frac12<0$.

> **Conclusion.** La bonne réponse est la proposition B : « $x>1$ ».`,
    r`**Étape 1 — Comparer $2$ à $1$.**
On a $2>1$. Or le signe de $\ln x$ dépend de la position de $x$ par rapport à $1$.

**Étape 2 — Utiliser la stricte croissance de $\ln$.**
Comme $\ln$ est strictement croissante et $\ln 1=0$, l'inégalité $2>1$ donne $\ln 2>\ln 1=0$.

**Étape 3 — Conclure.**
Le nombre $\ln 2$ est strictement positif. La réponse est positive.

> **Conclusion.** La réponse est « oui » : le nombre $\ln 2$ est positif.`,
    r`**Étape 1 — Résoudre $\ln x>0$.**
La fonction $\ln$ est strictement croissante et $\ln 1=0$. Pour $x>0$, $\ln x>0$ équivaut donc à $x>1$.

**Étape 2 — Chercher le plus petit entier strictement positif.**
Les entiers strictement positifs sont $1,2,3,\ldots$ Or $1$ n'est pas solution car $\ln 1=0$, tandis que $2>1$ donc $\ln 2>0$.

**Étape 3 — Conclure.**
Le plus petit entier strictement positif solution est $2$.

> **Conclusion.** La valeur cherchée est $\boxed{2}$.`,
    r`**Étape 1 — Utiliser la stricte croissance de $\ln$.**
La fonction $\ln$ est strictement croissante sur $]0;+\infty[$ et $\ln 1=0$. Pour $0<x<1$, on a donc $\ln x<\ln 1$.

**Étape 2 — En déduire le signe.**
Ainsi $\ln x<0$ pour tout $x\in]0;1[$. Le logarithme est négatif lorsque $x$ est strictement compris entre $0$ et $1$.

**Étape 3 — Identifier la proposition.**
Le signe est négatif, ce qui correspond à la proposition C.

> **Conclusion.** La bonne réponse est la proposition C : « négatif ».`,
    r`**Étape 1 — Simplifier chaque terme.**
On sait que $\ln 1=0$. De plus, pour tout entier $n$, $\ln(e^n)=n$, donc $\ln(e^{-3})=-3$. Le nombre $e^{-3}$ est strictement positif, donc ce logarithme est bien défini.

**Étape 2 — Additionner.**
On obtient $\ln 1+\ln(e^{-3})=0+(-3)=-3$. Ce résultat est cohérent avec le signe de $\ln(e^{-3})$, qui est négatif car $e^{-3}<1$.

**Étape 3 — Conclure.**
La valeur cherchée est $-3$. Le calcul utilise uniquement les valeurs particulières $\ln 1=0$ et $\ln(e^n)=n$, sans erreur de signe sur l'exposant négatif.

> **Conclusion.** La valeur cherchée est $\boxed{-3}$.`,
    r`**Étape 1 — Situer $0{,}25$ par rapport à $0$ et à $1$.**
On a $0<0{,}25<1$. Le nombre $x=0{,}25$ appartient donc à l'intervalle $]0;1[$.

**Étape 2 — Appliquer la règle du signe.**
Pour tout $x\in]0;1[$, on a $\ln x<0$. Ainsi $\ln 0{,}25<0$.

**Étape 3 — Identifier la proposition.**
Le signe est négatif, ce qui correspond à la proposition D. La valeur $0{,}25$ n'est pas inférieure à $0$, mais inférieure à $1$.

> **Conclusion.** La bonne réponse est la proposition D : « négatif ».`,
    r`**Étape 1 — Situer $0{,}9$ par rapport à $1$.**
On a $0<0{,}9<1$. Le nombre $0{,}9$ est strictement compris entre $0$ et $1$.

**Étape 2 — Appliquer la règle du signe.**
Comme la fonction $\ln$ est strictement croissante et $\ln 1=0$, on a $\ln 0{,}9<\ln 1=0$.

**Étape 3 — Conclure.**
Le nombre $\ln 0{,}9$ est strictement négatif, et non positif. La réponse est négative.

> **Conclusion.** La réponse est « non » : le nombre $\ln 0{,}9$ est strictement négatif.`,
    r`**Étape 1 — Vérifier A et B.**
A est vraie : si $x>1$, alors $\ln x>\ln 1=0$ par stricte croissance. B est vraie : si $0<x<1$, alors $\ln x<\ln 1=0$.

**Étape 2 — Réfuter C et vérifier D.**
C est fausse : il suffit de prendre $x=\frac12$, qui est positif mais $\ln\frac12<0$. D est vraie : $\ln x=0$ équivaut à $x=e^0=1$.

**Étape 3 — Conclure.**
Les affirmations A, B et D sont vraies, C est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « si $x>1$, alors $\ln x>0$ », la proposition B : « si $0<x<1$, alors $\ln x<0$ » et la proposition D : « $\ln x=0$ si et seulement si $x=1$ ».`,
    r`**Étape 1 — Tenir compte du domaine.**
L'expression $\ln x$ n'est définie que pour $x>0$. Les solutions doivent donc être cherchées dans $]0;+\infty[$, ce qui exclut notamment tous les nombres négatifs et le nombre $0$.

**Étape 2 — Résoudre l'inéquation.**
Sur $]0;+\infty[$, $\ln x<0$ équivaut à $\ln x<\ln 1$, donc à $x<1$ par stricte croissance. En combinant avec $x>0$, on obtient $0<x<1$.

**Étape 3 — Identifier la proposition.**
L'ensemble des solutions est $]0;1[$, ce qui correspond à la proposition A. L'intervalle $]-\infty;1[$ contient des nombres négatifs pour lesquels $\ln x$ n'existe pas.

> **Conclusion.** La bonne réponse est la proposition A : « $]0;1[$ ».`,
    r`**Étape 1 — Étudier le signe sur $[1;5]$.**
Le logarithme est défini pour $x>0$, ce qui est le cas de tous les entiers de $[1;5]$. Pour $x=1$, on a $\ln 1=0$, qui n'est pas strictement négatif. Pour $x\in\{2,3,4,5\}$, on a $x>1$, donc $\ln x>0$.

**Étape 2 — Compter les solutions.**
Aucun entier de $[1;5]$ ne vérifie $\ln x<0$ : il y en a donc $0$. En effet, tous les entiers de cet intervalle sont supérieurs ou égaux à $1$, et leur logarithme est positif ou nul.

**Étape 3 — Conclure.**
Le nombre cherché est $0$. Cela ne signifie pas que l'inéquation $\ln x<0$ n'a aucune solution, mais qu'elle n'en a aucune parmi les entiers de $[1;5]$.

> **Conclusion.** La valeur cherchée est $\boxed{0}$.`,
    r`**Étape 1 — Utiliser la stricte croissance de $\ln$.**
La fonction $\ln$ est strictement croissante sur $]0;+\infty[$ et $\ln 1=0$. Si $0<x<1$, alors $\ln x<\ln 1$.

**Étape 2 — Identifier la raison correcte.**
La raison du signe négatif est donc que $x$ est plus petit que $1$, et non plus petit que $0$ (d'ailleurs $x>0$). Cela correspond à la proposition B. L'hypothèse $0<x<1$ donne bien $x<1$, ce qui permet de comparer $\ln x$ à $\ln 1$.

**Étape 3 — Éliminer les distracteurs.**
A est fausse car $x>0$ par hypothèse. C est fausse car $x<1$ et non $x>1$. D est faux car $\ln x$ n'est pas toujours nul.

> **Conclusion.** La bonne réponse est la proposition B : « $x$ est plus petit que $1$ ».`,
    r`**Étape 1 — Déterminer le domaine.**
L'inéquation $\ln x<0$ n'a de sens que pour $x>0$. L'ensemble des solutions ne peut donc pas contenir de nombres négatifs ou nuls.

**Étape 2 — Résoudre.**
Sur $]0;+\infty[$, $\ln x<0$ équivaut à $x<1$. En tenant compte du domaine, l'ensemble des solutions est $]0;1[$.

**Étape 3 — Conclure.**
L'intervalle proposé $]-\infty;1[$ est donc incorrect : il contient par exemple $-2$, pour lequel $\ln(-2)$ n'existe pas. La réponse est négative.

> **Conclusion.** La réponse est « non » : l'ensemble des solutions de $\ln x<0$ est $]0;1[$ et non $]-\infty;1[$.`,
    r`**Étape 1 — Réfuter A et vérifier B.**
A est fausse : $\ln x>0$ n'est pas vrai pour $x\in]0;1]$, par exemple $\ln\frac12<0$. B est vraie : sur $]0;+\infty[$, $\ln x>0$ équivaut à $x>1$.

**Étape 2 — Vérifier C et D.**
C est vraie : $\ln x\le0$ équivaut à $\ln x\le\ln 1$, donc à $0<x\le1$. D est vraie : $3>1$, donc $\ln 3>\ln 1=0$.

**Étape 3 — Conclure.**
Les affirmations B, C et D sont vraies, A est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition B : « l'ensemble des solutions de $\ln x>0$ est $]1;+\infty[$ », la proposition C : « l'ensemble des solutions de $\ln x\le0$ est $]0;1]$ » et la proposition D : « $\ln 3>0$ ».`,
    r`**Étape 1 — Simplifier chaque terme.**
Pour tout entier $n$, $\ln(e^n)=n$. Ainsi $\ln(e^{-2})=-2$ et $\ln(e^5)=5$. Les nombres $e^{-2}$ et $e^5$ sont strictement positifs, donc les deux logarithmes sont bien définis.

**Étape 2 — Additionner.**
On obtient $\ln(e^{-2})+\ln(e^5)=-2+5=3$. Le résultat est positif, ce qui est cohérent avec le fait que le second terme $5$ est plus grand en valeur absolue que le premier terme $-2$.

**Étape 3 — Conclure.**
La valeur cherchée est $3$. On peut vérifier le calcul terme à terme : la somme de $-2$ et de $5$ vaut bien $3$, sans confusion avec la valeur $e^3$.

> **Conclusion.** La valeur cherchée est $\boxed{3}$.`,
    r`**Étape 1 — Examiner le cas $x=1$.**
Pour $x=1$, on a $\ln 1=0$, donc $\ln x\ge0$ est vérifié.

**Étape 2 — Examiner les entiers de $2$ à $10$.**
Pour tout entier $x\in\{2,3,\ldots,10\}$, on a $x>1$, donc $\ln x>\ln 1=0$. Ces neuf entiers vérifient aussi $\ln x\ge0$.

**Étape 3 — Conclure.**
Les dix entiers de $[1;10]$ vérifient $\ln x\ge0$. Le nombre cherché est $10$.

> **Conclusion.** La valeur cherchée est $\boxed{10}$.`,
    r`**Étape 1 — Tenir compte du domaine.**
La fonction $\ln$ est définie sur $]0;+\infty[$, donc $x$ doit être strictement positif.

**Étape 2 — Résoudre l'inéquation.**
Pour $x>0$, $\ln x\ge0$ équivaut à $\ln x\ge\ln 1$, soit $x\ge1$ par stricte croissance. Cette condition implique bien $x>0$.

**Étape 3 — Identifier la proposition.**
L'ensemble des solutions est $[1;+\infty[$, ce qui correspond à la proposition D. La borne $1$ est incluse car $\ln 1=0$.

> **Conclusion.** La bonne réponse est la proposition D : « $[1;+\infty[$ ».`,
    r`**Étape 1 — Situer $0{,}999$ par rapport à $0$ et à $1$.**
On a $0<0{,}999<1$. Le nombre $0{,}999$ est strictement compris entre $0$ et $1$. En particulier, il est strictement positif, donc $\ln 0{,}999$ est bien défini.

**Étape 2 — Appliquer la règle du signe.**
Comme $\ln$ est strictement croissante et $\ln 1=0$, on a $\ln 0{,}999<\ln 1=0$. On peut aussi remarquer que $0{,}999$ est très proche de $1$, donc $\ln 0{,}999$ est négatif et proche de $0$.

**Étape 3 — Conclure.**
Le nombre $\ln 0{,}999$ est strictement négatif. La réponse est positive. Le signe dépend de la position de $0{,}999$ par rapport à $1$, et non par rapport à $0$.

> **Conclusion.** La réponse est « oui » : le nombre $\ln 0{,}999$ est strictement négatif.`,
    r`**Étape 1 — Vérifier A et B.**
A est vraie : $0<0{,}5<1$, donc $\ln 0{,}5<0$. B est vraie : $\ln 1=0$ car $e^0=1$.

**Étape 2 — Vérifier C et réfuter D.**
C est vraie : $10>1$, donc $\ln 10>\ln 1=0$. D est fausse : $\ln x>0$ n'est vrai que pour $x>1$ ; par exemple $\ln\frac12<0$.

**Étape 3 — Conclure.**
Les affirmations A, B et C sont vraies, D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $\ln 0{,}5<0$ », la proposition B : « $\ln 1=0$ » et la proposition C : « $\ln 10>0$ ».`,
    r`**Étape 1 — Éliminer les entiers qui ne conviennent pas.**
Pour $x=0$, l'expression $\ln x$ n'est pas définie. Pour $x=1$, on a $\ln 1=0$, qui n'est pas strictement positif.

**Étape 2 — Examiner les entiers restants.**
Pour $x\in\{2,3,4,5\}$, on a $x>1$, donc $\ln x>\ln 1=0$. Ces quatre entiers vérifient $\ln x>0$.

**Étape 3 — Conclure.**
Il y a donc $4$ entiers solutions. Le nombre cherché est $4$.

> **Conclusion.** La valeur cherchée est $\boxed{4}$.`,
  ],
  "tle-logarithme-p1-s4": [
    r`**Étape 1 — Utiliser la stricte croissance de l'exponentielle.**
Si $0<a<b$, alors $\ln a<\ln b$ serait équivalent à $e^{\ln a}<e^{\ln b}$ puisque l'exponentielle est strictement croissante sur $\mathbb{R}$. Or $e^{\ln a}=a$ et $e^{\ln b}=b$, donc $0<a<b$ entraîne bien $\ln a<\ln b$.

**Étape 2 — En déduire la stricte croissance de $\ln$.**
La fonction $\ln$ conserve strictement l'ordre sur $]0,+\infty[$ : elle est strictement croissante sur cet intervalle. Sa courbe monte donc de gauche à droite.

**Étape 3 — Choisir la proposition.**
La proposition B est correcte. La proposition A est fausse, la proposition C aussi puisque $\ln$ n'est pas constante, et la proposition D est fausse car $\ln$ n'est pas définie sur $\mathbb{R}$ tout entier.

> **Conclusion.** La bonne réponse est la proposition B : « strictement croissante sur $]0,+\infty[$ ».`,
    r`**Étape 1 — Vérifier le domaine.**
Le nombre $x=e^5$ est strictement positif, donc l'expression $\ln x$ est bien définie. On cherche la valeur de $\ln(e^5)$.

**Étape 2 — Appliquer la réciprocité.**
La fonction $\ln$ est la réciproque de la fonction exponentielle. Pour tout réel $y$, on a $\ln(e^y)=y$. En prenant $y=5$, on obtient $\ln(e^5)=5$.

**Étape 3 — Vérifier la cohérence.**
Comme $e^5$ est strictement supérieur à $1$, son logarithme est bien positif. La valeur $5$ est donc cohérente avec la stricte croissance de $\ln$ et l'égalité $\ln 1=0$.

> **Conclusion.** La valeur cherchée est $\boxed{5}$.`,
    r`**Étape 1 — Rappeler la propriété de continuité.**
La fonction exponentielle est continue et strictement croissante sur $\mathbb{R}$. Elle réalise donc une bijection de $\mathbb{R}$ sur $]0,+\infty[$.

**Étape 2 — Utiliser la continuité de la réciproque.**
La fonction $\ln$ est la fonction réciproque de l'exponentielle. La réciproque d'une fonction continue et strictement monotone sur un intervalle est continue sur son intervalle image. Ici, $\ln$ est donc continue sur $]0,+\infty[$.

**Étape 3 — Conclure.**
La fonction $\ln$ est bien continue sur tout son domaine de définition. La réponse est positive. On peut aussi le voir sur sa courbe, qui ne présente aucune rupture sur $]0,+\infty[$.

> **Conclusion.** La réponse est « oui ».`,
    r`**Étape 1 — Vérifier les propositions A et B.**
La proposition A est vraie : $\ln$ est strictement croissante sur $]0,+\infty[$, car si $0<a<b$, alors $\ln a<\ln b$. La proposition B est vraie : $\ln$ est continue sur $]0,+\infty[$ comme réciproque de la fonction exponentielle.

**Étape 2 — Vérifier la proposition C.**
La proposition C est vraie : $\ln$ réalise une bijection de $]0,+\infty[$ sur $\mathbb{R}$. Tout réel $y$ possède un unique antécédent $x=e^y$ dans $]0,+\infty[$.

**Étape 3 — Réfuter la proposition D.**
La proposition D est fausse : la fonction $\ln$ n'est définie que sur $]0,+\infty[$, et pas sur $\mathbb{R}$ tout entier. Par exemple, $\ln 0$ et $\ln(-1)$ n'existent pas.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $\ln$ est strictement croissante sur $]0,+\infty[$. », la proposition B : « $\ln$ est continue sur $]0,+\infty[$. » et la proposition C : « $\ln$ est une bijection de $]0,+\infty[$ sur $\mathbb{R}$. ».`,
    r`**Étape 1 — Utiliser la définition du logarithme.**
Pour $x=1$, le nombre $\ln 1$ est l'unique réel $y$ tel que $e^y=1$. Or on sait que $e^0=1$.

**Étape 2 — Identifier la valeur.**
L'égalité $e^0=1$ montre que $y=0$ est l'exposant cherché. On a donc $\ln 1=0$. Le nombre $1$ appartient bien au domaine $]0,+\infty[$ de la fonction $\ln$.

**Étape 3 — Conclure.**
La valeur de $\ln x$ lorsque $x=1$ est $0$. Ce résultat correspond au point de la courbe de $\ln$ situé sur l'axe des abscisses, de coordonnées $(1;0)$.

> **Conclusion.** La valeur cherchée est $\boxed{0}$.`,
    r`**Étape 1 — Utiliser la stricte croissance de l'exponentielle.**
Soit $0<a<b$. Alors $e^{\ln a}=a$ et $e^{\ln b}=b$, donc $e^{\ln a}<e^{\ln b}$. Comme la fonction exponentielle est strictement croissante sur $\mathbb{R}$, l'ordre des exponentielles donne celui des exposants : $\ln a<\ln b$.

**Étape 2 — Interpréter.**
La fonction $\ln$ est donc strictement croissante sur $]0,+\infty[$ : elle conserve le sens des inégalités strictes entre nombres strictement positifs.

**Étape 3 — Choisir la proposition.**
La proposition D est correcte. La proposition A inverse l'ordre, la proposition B est fausse car $\ln$ est injective, et la proposition C est fausse car la stricte croissance permet toujours de comparer $\ln a$ et $\ln b$.

> **Conclusion.** La bonne réponse est la proposition D : « $\ln a<\ln b$ ».`,
    r`**Étape 1 — Simplifier chaque terme.**
Pour tout réel $x$, on a $\ln(e^x)=x$. En particulier, $\ln(e^4)=4$ et $\ln(e^3)=3$. Les nombres $e^4$ et $e^3$ sont strictement positifs, donc les expressions sont bien définies.

**Étape 2 — Calculer la différence.**
On obtient $\ln(e^4)-\ln(e^3)=4-3=1$. Le résultat est cohérent avec la stricte croissance de $\ln$ : comme $e^4>e^3$, on a bien $\ln(e^4)>\ln(e^3)$.

**Étape 3 — Conclure.**
La valeur cherchée est $1$. On peut aussi remarquer que la différence des logarithmes correspond au logarithme du quotient $\frac{e^4}{e^3}=e$, et que $\ln e=1$.

> **Conclusion.** La valeur cherchée est $\boxed{1}$.`,
    r`**Étape 1 — Utiliser l'injectivité de $\ln$.**
La fonction $\ln$ est strictement croissante sur $]0,+\infty[$, donc elle est injective : si $\ln a=\ln b$ avec $a>0$ et $b>0$, alors $a=b$.

**Étape 2 — Appliquer à l'équation.**
L'équation $\ln x=\ln 7$ exige $x>0$. En appliquant l'injectivité avec $a=x$ et $b=7$, on obtient $x=7$. La valeur $7$ est bien strictement positive.

**Étape 3 — Conclure.**
L'unique solution de l'équation est $x=7$. La réponse est positive. On peut vérifier directement que $\ln 7=\ln 7$.

> **Conclusion.** La réponse est « oui ».`,
    r`**Étape 1 — Vérifier les propositions A et B.**
La proposition A est vraie : $\ln$ est strictement croissante sur $]0,+\infty[$, donc $0<a<b$ entraîne $\ln a<\ln b$. La proposition B est vraie : cette stricte croissance rend $\ln$ injective, donc $\ln a=\ln b$ entraîne $a=b$.

**Étape 2 — Vérifier la proposition C.**
La proposition C est vraie : $\ln$ est une bijection de $]0,+\infty[$ sur $\mathbb{R}$. Pour tout réel $y$, l'équation $\ln x=y$ a donc une unique solution dans $]0,+\infty[$, à savoir $x=e^y$.

**Étape 3 — Réfuter la proposition D.**
La proposition D est fausse : l'expression $\ln(-x)$ n'est pas définie pour $x>0$, car l'argument $-x$ est négatif. La fonction $\ln$ n'est pas paire et son domaine ne contient aucun nombre négatif.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Si $0<a<b$, alors $\ln a<\ln b$. », la proposition B : « Si $\ln a=\ln b$ avec $a>0$ et $b>0$, alors $a=b$. » et la proposition C : « Pour tout réel $y$, l'équation $\ln x=y$ a une unique solution dans $]0,+\infty[$. ».`,
    r`**Étape 1 — Utiliser l'équivalence fondamentale.**
Pour tout réel $x>0$, l'équation $\ln x=0$ équivaut à $x=e^0$. L'unique solution est donc obtenue en calculant l'exponentielle de $0$.

**Étape 2 — Calculer la solution.**
On sait que $e^0=1$. Ainsi $x=1$. Cette valeur appartient bien à $]0,+\infty[$, et on vérifie que $\ln 1=0$.

**Étape 3 — Conclure.**
L'unique réel strictement positif tel que $\ln x=0$ est $x=1$. Ce résultat est cohérent avec la stricte croissance de $\ln$ et le fait que la courbe coupe l'axe des abscisses en $(1;0)$.

> **Conclusion.** La valeur cherchée est $\boxed{1}$.`,
    r`**Étape 1 — Utiliser la bijection réciproque.**
La fonction $\ln$ est une bijection de $]0,+\infty[$ sur $\mathbb{R}$. Tout réel $y$ possède donc un unique antécédent $x$ dans $]0,+\infty[$ vérifiant $\ln x=y$.

**Étape 2 — Résoudre l'équation.**
Ici $y=2$. L'équation $\ln x=2$ équivaut à $x=e^2$. Le nombre $e^2$ est strictement positif, donc il appartient bien à $]0,+\infty[$ et vérifie $\ln(e^2)=2$.

**Étape 3 — Conclure.**
L'équation admet exactement une solution dans $]0,+\infty[$. Le nombre cherché est donc $1$.

> **Conclusion.** La valeur cherchée est $\boxed{1}$.`,
    r`**Étape 1 — Déterminer les images des bornes.**
La fonction $\ln$ est strictement croissante et continue sur $]0,+\infty[$. Pour $x=1$, on a $\ln 1=0$. Lorsque $x$ parcourt $]1,+\infty[$, les images $\ln x$ sont donc strictement supérieures à $0$.

**Étape 2 — Montrer que toute valeur positive est atteinte.**
Soit $y>0$. Le nombre $x=e^y$ est strictement positif, et comme $y>0=\ln 1$, la stricte croissance de $\ln$ donne $e^y>e^0=1$. Ainsi $x\in]1,+\infty[$ et $\ln x=y$.

**Étape 3 — Choisir la proposition.**
L'image de $]1,+\infty[$ par $\ln$ est donc exactement $]0,+\infty[$, ce qui correspond à la proposition A.

> **Conclusion.** La bonne réponse est la proposition A : « $]0,+\infty[$ ».`,
    r`**Étape 1 — Rappeler la stricte croissance.**
La fonction $\ln$ est strictement croissante sur $]0,+\infty[$. Cela signifie que pour tous réels $a$ et $b$ strictement positifs, l'ordre est conservé : si $a<b$, alors $\ln a<\ln b$.

**Étape 2 — Appliquer aux réels $a$ et $b$.**
L'énoncé suppose $0<a<b$. Les deux nombres appartiennent donc au domaine de $\ln$, et la stricte croissance donne directement $\ln a<\ln b$. L'inégalité est stricte.

**Étape 3 — Conclure.**
La réponse est positive : l'inégalité $\ln a<\ln b$ est toujours vraie lorsque $0<a<b$. On ne peut pas avoir $\ln a=\ln b$, car $\ln$ est injective.

> **Conclusion.** La réponse est « oui ».`,
    r`**Étape 1 — Vérifier les propositions A et B.**
La proposition A est vraie : la fonction $\ln$ est la réciproque de l'exponentielle, qui est continue et strictement croissante sur $\mathbb{R}$ ; la réciproque est donc continue sur $]0,+\infty[$. La proposition B est vraie : $\ln$ est strictement croissante sur $]0,+\infty[$.

**Étape 2 — Vérifier la proposition C.**
La proposition C est vraie : $\ln$ est une bijection de $]0,+\infty[$ sur $\mathbb{R}$. Pour tout réel $y$, il existe donc un unique $x>0$ tel que $\ln x=y$, à savoir $x=e^y$.

**Étape 3 — Réfuter la proposition D.**
La proposition D est fausse : la courbe de $\ln$ n'est pas symétrique par rapport à l'axe des ordonnées. Elle est entièrement située dans le demi-plan $x>0$, et la fonction $\ln$ n'est pas paire.

> **Conclusion.** Les bonnes réponses sont la proposition A : « La fonction $\ln$ est continue sur $]0,+\infty[$ comme réciproque de la fonction exponentielle. », la proposition B : « La fonction $\ln$ est strictement croissante sur $]0,+\infty[$. » et la proposition C : « Pour tout réel $y$, il existe un unique $x>0$ tel que $\ln x=y$. ».`,
    r`**Étape 1 — Utiliser l'injectivité de $\ln$.**
La fonction $\ln$ est strictement croissante sur $]0,+\infty[$, donc injective. Pour tous réels $a>0$ et $b>0$, l'égalité $\ln a=\ln b$ entraîne $a=b$.

**Étape 2 — Appliquer à l'équation.**
L'équation $\ln x=\ln 9$ impose $x>0$. En appliquant l'injectivité avec $a=x$ et $b=9$, on obtient $x=9$. La valeur $9$ est bien strictement positive.

**Étape 3 — Conclure.**
L'unique solution de l'équation est $x=9$. On vérifie directement que $\ln 9=\ln 9$. La valeur cherchée est donc $9$.

> **Conclusion.** La valeur cherchée est $\boxed{9}$.`,
    r`**Étape 1 — Rappeler la définition d'une bijection.**
Dire que $\ln$ est une bijection de $]0,+\infty[$ sur $\mathbb{R}$ signifie que tout réel $y$ de l'ensemble d'arrivée possède exactement un antécédent $x$ dans l'ensemble de départ $]0,+\infty[$.

**Étape 2 — Expliciter l'antécédent.**
L'équivalence fondamentale $\ln x=y$ équivaut à $x=e^y$. Pour tout réel $y$, le nombre $x=e^y$ est strictement positif et vérifie $\ln(e^y)=y$. C'est donc l'unique solution de l'équation dans $]0,+\infty[$.

**Étape 3 — Choisir la proposition.**
La proposition C est correcte : l'équation a exactement une solution $x=e^y$. La proposition A est fausse car la bijection est surjective, la proposition B car l'antécédent est unique, et la proposition D car une bijection est à la fois injective et surjective.

> **Conclusion.** La bonne réponse est la proposition C : « pour tout réel $y$, l'équation $\ln x=y$ a exactement une solution $x=e^y$ dans $]0,+\infty[$ ».`,
    r`**Étape 1 — Identifier la fonction $f$.**
La fonction $f$ définie par $f(x)=\ln x$ sur $]0,+\infty[$ est la fonction logarithme népérien. Elle est strictement croissante et continue sur son domaine, et son ensemble image est $\mathbb{R}$ tout entier.

**Étape 2 — Vérifier la proposition B.**
La fonction $f$ est une bijection de $]0,+\infty[$ sur $\mathbb{R}$ : tout réel $y$ admet un unique antécédent $x=e^y$ dans $]0,+\infty[$, et cet antécédent vérifie $f(x)=y$. La proposition B est donc vraie.

**Étape 3 — Écarter les autres propositions.**
La proposition A est fausse car $f$ est croissante et non décroissante. La proposition C est fausse car $f$ n'est pas bornée : son image est $\mathbb{R}$. La proposition D est fausse car $f$ est continue sur tout son domaine $]0,+\infty[$ ; le fait qu'elle ne soit pas définie en $0$ ne l'empêche pas d'être continue là où elle est définie.

> **Conclusion.** La bonne réponse est la proposition B : « $f$ réalise une bijection de $]0,+\infty[$ sur $\mathbb{R}$. ».`,
    r`**Étape 1 — Utiliser la bijection réciproque.**
La fonction $\ln$ est une bijection de $]0,+\infty[$ sur $\mathbb{R}$. Pour tout réel $y$, l'équation $\ln x=y$ admet donc un unique antécédent $x$ dans $]0,+\infty[$.

**Étape 2 — Expliciter la solution.**
L'équivalence fondamentale donne $\ln x=y$ si et seulement si $x=e^y$. Le nombre $e^y$ est strictement positif, donc il appartient bien à $]0,+\infty[$, et il vérifie $\ln(e^y)=y$.

**Étape 3 — Conclure.**
L'équation admet une et une seule solution dans $]0,+\infty[$ pour tout réel $y$. La réponse est positive. On peut le vérifier sur la courbe de $\ln$ : toute droite horizontale d'ordonnée $y$ la coupe exactement une fois.

> **Conclusion.** La réponse est « oui ».`,
    r`**Étape 1 — Vérifier les propositions A et B.**
La proposition A est vraie : $\ln$ est strictement croissante sur $]0,+\infty[$. La proposition B est vraie : c'est la traduction de cette stricte croissance, pour $0<a<b$ on obtient $\ln a<\ln b$.

**Étape 2 — Vérifier la proposition C.**
La proposition C est vraie : la stricte croissance de $\ln$ entraîne son injectivité. Ainsi, pour $a>0$ et $b>0$, l'égalité $\ln a=\ln b$ impose $a=b$.

**Étape 3 — Réfuter la proposition D.**
La proposition D est fausse : l'égalité $\ln(x^2)=2\ln x$ n'est pas valable pour tout réel $x$. Pour $x=0$, les deux membres ne sont pas définis ; pour $x<0$, $\ln(x^2)$ est défini mais $\ln x$ ne l'est pas.

> **Conclusion.** Les bonnes réponses sont la proposition A : « La fonction $\ln$ est strictement croissante sur $]0,+\infty[$. », la proposition B : « Si $0<a<b$, alors $\ln a<\ln b$. » et la proposition C : « Si $\ln a=\ln b$ avec $a>0$ et $b>0$, alors $a=b$. ».`,
    r`**Étape 1 — Déterminer le domaine de l'équation.**
L'expression $\ln(x^2)$ est définie si et seulement si $x^2>0$, c'est-à-dire $x\neq0$. Comme on cherche une solution strictement positive, on travaille sur $x\in]0,+\infty[$.

**Étape 2 — Utiliser l'injectivité de $\ln$.**
La fonction $\ln$ est strictement croissante, donc injective. L'égalité $\ln(x^2)=\ln 16$ entraîne donc $x^2=16$, car $x^2>0$ et $16>0$.

**Étape 3 — Résoudre et sélectionner.**
L'équation $x^2=16$ possède deux solutions réelles : $x=4$ et $x=-4$. La solution strictement positive demandée est donc $x=4$. On vérifie que $\ln(4^2)=\ln 16$.

> **Conclusion.** La valeur cherchée est $\boxed{4}$.`,
  ],
  "tle-logarithme-p1-s5": [
    r`**Étape 1 — Utiliser la stricte croissance de $\ln$.**
La fonction $\ln$ est strictement croissante sur $]0,+\infty[$. Pour $a>0$ et $b>0$, si $a<b$ alors $\ln a<\ln b$, et si $a>b$ alors $\ln a>\ln b$. Ainsi $\ln a=\ln b$ n'est possible que si $a=b$.

**Étape 2 — Réciproque.**
Si $a=b$, alors évidemment $\ln a=\ln b$. L'équivalence $\ln a=\ln b \iff a=b$ vient donc de la stricte croissance de $\ln$, qui garantit son injectivité.

**Étape 3 — Choisir la proposition.**
La proposition D est correcte. La continuité ne suffit pas à assurer l'injectivité, et les propositions B et C sont fausses car $\ln$ n'est ni décroissante ni paire.

> **Conclusion.** La bonne réponse est la proposition D : « la stricte croissance de $\ln$ sur $]0,+\infty[$ ».`,
    r`**Étape 1 — Utiliser l'équivalence de comparaison.**
Pour $a,b>0$, on a $\ln a<\ln b$ si et seulement si $a<b$. Ici $a=x$ et $b=2$, donc $\ln x>\ln 2$ équivaut à $x>2$.

**Étape 2 — Chercher le plus petit entier strictement positif.**
Les entiers strictement positifs sont $1,2,3,\ldots$ Ceux qui sont strictement supérieurs à $2$ commencent à $3$. Le plus petit d'entre eux est donc $3$.

**Étape 3 — Conclure.**
Le nombre $x=3$ vérifie bien $3>2$, donc $\ln 3>\ln 2$. La valeur cherchée est $3$.

> **Conclusion.** La valeur cherchée est $\boxed{3}$.`,
    r`**Étape 1 — Rappeler la stricte croissance.**
La fonction $\ln$ est strictement croissante sur $]0,+\infty[$ : elle conserve strictement l'ordre des nombres strictement positifs.

**Étape 2 — Traduire l'équivalence.**
Pour $a>0$ et $b>0$, si $a<b$, alors $\ln a<\ln b$. Réciproquement, si $\ln a<\ln b$, on ne peut avoir ni $a=b$ (qui donnerait $\ln a=\ln b$), ni $a>b$ (qui donnerait $\ln a>\ln b$). Donc $a<b$.

**Étape 3 — Conclure.**
L'équivalence $\ln a<\ln b \iff a<b$ est vraie pour tous réels $a>0$ et $b>0$. La réponse est positive.

> **Conclusion.** La réponse est « oui ».`,
    r`**Étape 1 — Vérifier les propositions A et B.**
La proposition A est vraie : $\ln$ est strictement croissante donc injective, d'où $\ln a=\ln b \iff a=b$. La proposition B est vraie : la stricte croissance donne $\ln a<\ln b \iff a<b$.

**Étape 2 — Vérifier la proposition C.**
La proposition C est vraie : la stricte croissance conserve aussi les inégalités larges, donc $\ln a\le\ln b \iff a\le b$ pour $a>0$ et $b>0$.

**Étape 3 — Réfuter la proposition D.**
La proposition D est fausse : elle inverse le sens de l'inégalité. Si $a>b$, alors $\ln a>\ln b$, et non $\ln a<\ln b$.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $\ln a=\ln b \iff a=b$ », la proposition B : « $\ln a<\ln b \iff a<b$ » et la proposition C : « $\ln a\le\ln b \iff a\le b$ ».`,
    r`**Étape 1 — Appliquer l'injectivité de $\ln$.**
La fonction $\ln$ est strictement croissante sur $]0,+\infty[$, donc injective. Pour $a>0$ et $b>0$, l'équivalence $\ln a=\ln b \iff a=b$ s'applique ici avec $a=x$ et $b=5$.

**Étape 2 — Résoudre l'équation.**
L'équation $\ln x=\ln 5$ exige $x>0$ et équivaut à $x=5$. La valeur $x=5$ est bien strictement positive et vérifie $\ln 5=\ln 5$.

**Étape 3 — Conclure.**
L'unique solution de l'équation est $x=5$. La valeur cherchée est donc $5$.

> **Conclusion.** La valeur cherchée est $\boxed{5}$.`,
    r`**Étape 1 — Utiliser l'équivalence fondamentale.**
Pour tout réel $x>0$ et tout réel $c$, on a $\ln x=c$ si et seulement si $x=e^c$. C'est la définition même du logarithme népérien comme réciproque de l'exponentielle.

**Étape 2 — Vérifier le domaine.**
Pour tout réel $c$, le nombre $e^c$ est strictement positif, donc $x=e^c$ appartient bien à $]0,+\infty[$. La solution est valable pour toute valeur de $c$, positive, nulle ou négative.

**Étape 3 — Choisir la proposition.**
La proposition A est correcte. La proposition D est fausse car aucune condition de signe sur $c$ n'est nécessaire : $\ln x$ peut être négatif. Les propositions B et C sont des confusions d'écriture.

> **Conclusion.** La bonne réponse est la proposition A : « $x=e^c$ ».`,
    r`**Étape 1 — Utiliser l'équivalence de comparaison.**
Pour $x>0$, l'inégalité $\ln x\le\ln 7$ équivaut à $x\le 7$, car $\ln$ est strictement croissante. Il faut également tenir compte du domaine : $x$ doit être strictement positif.

**Étape 2 — Chercher le plus grand entier.**
L'ensemble des solutions est donc $]0,7]$. Les entiers strictement positifs de cet intervalle sont $1,2,3,4,5,6,7$. Le plus grand d'entre eux est $7$.

**Étape 3 — Conclure.**
Le nombre $x=7$ vérifie $\ln 7\le\ln 7$. La valeur cherchée est $7$.

> **Conclusion.** La valeur cherchée est $\boxed{7}$.`,
    r`**Étape 1 — Écrire $2$ comme un logarithme.**
On sait que $2=\ln(e^2)$, car $\ln(e^2)=2$ par réciprocité. L'inéquation $\ln x\le2$ devient donc $\ln x\le\ln(e^2)$.

**Étape 2 — Utiliser la stricte croissance.**
Pour $x>0$, l'inéquivalence $\ln x\le\ln(e^2)$ équivaut à $x\le e^2$. En tenant compte du domaine de $\ln$, on obtient $0<x\le e^2$. L'ensemble des solutions est donc $]0,e^2]$.

**Étape 3 — Conclure.**
L'ensemble annoncé correspond bien à celui trouvé. La réponse est positive.

> **Conclusion.** La réponse est « oui ».`,
    r`**Étape 1 — Vérifier les propositions A et B.**
La proposition A est vraie : $\ln x=2$ équivaut à $x=e^2$. La proposition B est vraie : $2=\ln(e^2)$, donc $\ln x\le2$ équivaut à $\ln x\le\ln(e^2)$, c'est-à-dire à $0<x\le e^2$.

**Étape 2 — Vérifier la proposition C.**
La proposition C est vraie : de même, $\ln x<2$ équivaut à $\ln x<\ln(e^2)$, donc à $0<x<e^2$ puisque $\ln$ est strictement croissante.

**Étape 3 — Réfuter la proposition D.**
La proposition D est fausse : l'ensemble $x\le e^2$ contient des nombres négatifs ou nuls, pour lesquels $\ln x$ n'est pas défini. Il faut impérativement la condition $x>0$.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $\ln x=2 \iff x=e^2$ », la proposition B : « $\ln x\le2 \iff 0<x\le e^2$ » et la proposition C : « $\ln x<2 \iff 0<x<e^2$ ».`,
    r`**Étape 1 — Utiliser l'injectivité de $\ln$.**
La fonction $\ln$ est strictement croissante sur $]0,+\infty[$, donc injective. Pour $a>0$ et $b>0$, on a $\ln a=\ln b$ si et seulement si $a=b$.

**Étape 2 — Appliquer à l'équation.**
L'équation $\ln x=\ln 8$ impose $x>0$. En appliquant l'équivalence avec $a=x$ et $b=8$, on obtient $x=8$. La valeur $8$ est strictement positive et vérifie bien $\ln 8=\ln 8$.

**Étape 3 — Conclure.**
L'unique solution de l'équation est $x=8$. La valeur cherchée est donc $8$.

> **Conclusion.** La valeur cherchée est $\boxed{8}$.`,
    r`**Étape 1 — Utiliser la stricte croissance de $\ln$.**
Pour $x>0$, l'inégalité $\ln x<\ln 10$ équivaut à $x<10$, car $\ln$ est strictement croissante. Le domaine impose également $x>0$, donc $0<x<10$.

**Étape 2 — Chercher le plus grand entier.**
Les entiers strictement positifs inférieurs à $10$ sont $1,2,\ldots,9$. Le plus grand d'entre eux est $9$. La valeur $10$ est exclue car l'inégalité est stricte.

**Étape 3 — Conclure.**
Le nombre $x=9$ vérifie bien $\ln 9<\ln 10$, puisque $9<10$. La valeur cherchée est $9$.

> **Conclusion.** La valeur cherchée est $\boxed{9}$.`,
    r`**Étape 1 — Écrire $-1$ comme un logarithme.**
On sait que $-1=\ln(e^{-1})$, car $\ln(e^{-1})=-1$ par réciprocité. L'inéquation $\ln x\le-1$ devient donc $\ln x\le\ln(e^{-1})$.

**Étape 2 — Résoudre avec le domaine.**
Pour $x>0$, $\ln x\le\ln(e^{-1})$ équivaut à $x\le e^{-1}$ par stricte croissance. En tenant compte de la condition $x>0$, on obtient $0<x\le e^{-1}$. L'ensemble des solutions est donc $]0,e^{-1}]$.

**Étape 3 — Choisir la proposition.**
La proposition C est correcte. La proposition A contient des nombres négatifs, la proposition B donne le mauvais sens, et la proposition D est fausse car $\ln x$ peut être négatif lorsque $0<x<1$.

> **Conclusion.** La bonne réponse est la proposition C : « $]0,e^{-1}]$ ».`,
    r`**Étape 1 — Écrire $0$ comme un logarithme.**
On a $0=\ln 1$. L'inéquation $\ln x<0$ équivaut donc à $\ln x<\ln 1$, avec la condition de domaine $x>0$.

**Étape 2 — Utiliser la stricte croissance.**
La fonction $\ln$ est strictement croissante, donc $\ln x<\ln 1$ équivaut à $x<1$. En combinant avec $x>0$, on obtient $0<x<1$. L'ensemble des solutions est donc $]0,1[$.

**Étape 3 — Conclure.**
L'ensemble annoncé est bien le bon. La réponse est positive. On retiendra que le signe de $\ln x$ dépend de la position de $x$ par rapport à $1$, et non par rapport à $0$.

> **Conclusion.** La réponse est « oui ».`,
    r`**Étape 1 — Vérifier les propositions A et B.**
La proposition A est vraie : $3=\ln(e^3)$, donc $\ln x\le3$ équivaut à $\ln x\le\ln(e^3)$, soit $0<x\le e^3$. La proposition B est vraie : $\ln x=-2$ équivaut à $x=e^{-2}$, qui est bien strictement positif.

**Étape 2 — Vérifier la proposition C.**
La proposition C est vraie : $0=\ln 1$, donc $\ln x<0$ équivaut à $\ln x<\ln 1$, soit $0<x<1$. L'ensemble des solutions est bien $]0,1[$.

**Étape 3 — Réfuter la proposition D.**
La proposition D est fausse : l'équation $\ln x=1$ équivaut à $x=e^1=e$, et non à $x=1$. En effet, $\ln 1=0$.

> **Conclusion.** Les bonnes réponses sont la proposition A : « L'inéquation $\ln x\le3$ a pour ensemble de solutions $]0,e^3]$. », la proposition B : « L'équation $\ln x=-2$ a pour solution $x=e^{-2}$. » et la proposition C : « L'inéquation $\ln x<0$ a pour ensemble de solutions $]0,1[$. ».`,
    r`**Étape 1 — Utiliser l'équivalence de comparaison.**
Pour $x>0$, l'inégalité $\ln x>\ln 9$ équivaut à $x>9$, car la fonction $\ln$ est strictement croissante. Le domaine est automatiquement respecté puisque $x>9$ implique $x>0$.

**Étape 2 — Chercher le plus petit entier.**
Les entiers strictement positifs supérieurs à $9$ sont $10,11,12,\ldots$ Le plus petit d'entre eux est donc $10$. La valeur $9$ est exclue car l'inégalité est stricte.

**Étape 3 — Conclure.**
Le nombre $x=10$ vérifie bien $\ln 10>\ln 9$, puisque $10>9$. La valeur cherchée est $10$.

> **Conclusion.** La valeur cherchée est $\boxed{10}$.`,
    r`**Étape 1 — Isoler le logarithme et tenir compte du domaine.**
L'expression $\ln x$ n'est définie que pour $x>0$. L'inéquation $\ln x\ge\ln 2$ impose donc $x>0$, et les deux membres sont alors des logarithmes de nombres strictement positifs.

**Étape 2 — Utiliser la stricte croissance de $\ln$.**
La fonction $\ln$ est strictement croissante sur $]0,+\infty[$. Pour $x>0$, l'inégalité $\ln x\ge\ln 2$ équivaut donc à $x\ge 2$. En combinant avec $x>0$, on obtient $x\ge 2$, c'est-à-dire $x\in[2,+\infty[$.

**Étape 3 — Choisir la proposition.**
La proposition B est correcte : l'ensemble des solutions est $[2,+\infty[$. La proposition A contient des nombres négatifs, la proposition C oublie que $x=2$ convient puisque l'inégalité est large, et la proposition D est fausse car $\ln$ est bien strictement monotone sur son domaine.

> **Conclusion.** La bonne réponse est la proposition B : « $[2,+\infty[$ ».`,
    r`**Étape 1 — Écrire le second membre comme un logarithme.**
On sait que $3=\ln(e^3)$, car la fonction $\ln$ est la réciproque de l'exponentielle. L'inéquation $\ln x<3$ devient donc $\ln x<\ln(e^3)$.

**Étape 2 — Utiliser la stricte croissance et le domaine.**
Pour $x>0$, l'inégalité $\ln x<\ln(e^3)$ équivaut à $x<e^3$, puisque $\ln$ est strictement croissante. En tenant compte de la condition de domaine $x>0$, on obtient $0<x<e^3$.

**Étape 3 — Choisir la proposition.**
La proposition D est correcte : l'inéquation équivaut à $0<x<e^3$. La proposition A compare directement $x$ à $3$, la proposition B donne le mauvais sens, et la proposition C est fausse car tout réel peut s'écrire comme le logarithme de son exponentielle.

> **Conclusion.** La bonne réponse est la proposition D : « $0<x<e^3$ ».`,
    r`**Étape 1 — Utiliser l'équivalence fondamentale.**
Pour tout réel $x>0$ et tout réel $c$, l'équation $\ln x=c$ équivaut à $x=e^c$. Ici $c=-3$, donc la solution serait $x=e^{-3}$.

**Étape 2 — Vérifier le signe de la solution.**
Le nombre $e^{-3}$ est strictement positif, car la fonction exponentielle prend toujours des valeurs strictement positives. La solution $x=-e^3$ proposée est strictement négative et n'appartient donc pas au domaine de $\ln$.

**Étape 3 — Conclure.**
L'équation $\ln x=-3$ a pour unique solution $x=e^{-3}$, et non $x=-e^3$. La réponse est négative.

> **Conclusion.** La réponse est « non » : la solution est $x=e^{-3}$ et non $x=-e^3$.`,
    r`**Étape 1 — Vérifier les propositions A et B.**
La proposition A est vraie : pour tout réel $c$, l'équation $\ln x=c$ équivaut à $x=e^c$, qui est strictement positif. La proposition B est vraie : pour $x>0$, l'inéquation $\ln x\le c$ équivaut à $\ln x\le\ln(e^c)$, donc à $x\le e^c$, et avec le domaine on obtient $0<x\le e^c$.

**Étape 2 — Vérifier la proposition C.**
La proposition C est vraie : l'inéquation $\ln x\ge\ln 5$ équivaut à $x\ge 5$ par stricte croissance, et la condition $x\ge5$ assure automatiquement $x>0$. L'ensemble des solutions est donc $[5,+\infty[$.

**Étape 3 — Réfuter la proposition D.**
La proposition D est fausse : l'expression $\ln(-2)$ n'est pas définie, car $-2$ n'appartient pas à $]0,+\infty[$. On ne peut donc pas écrire l'équation $\ln x=\ln(-2)$.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Pour tout réel $c$, l'équation $\ln x=c$ a pour unique solution $x=e^c$. », la proposition B : « Pour tout réel $c$, l'inéquation $\ln x\le c$ a pour ensemble de solutions $]0,e^c]$. » et la proposition C : « L'inéquation $\ln x\ge\ln 5$ a pour ensemble de solutions $[5,+\infty[$. ».`,
    r`**Étape 1 — Déterminer le domaine de l'équation.**
L'expression $\ln(x^2)$ est définie si et seulement si $x^2>0$, c'est-à-dire $x\neq0$. L'énoncé impose de plus $x<0$, donc on cherche une solution dans $]-\infty,0[$.

**Étape 2 — Utiliser l'injectivité de $\ln$.**
La fonction $\ln$ est strictement croissante, donc injective sur $]0,+\infty[$. Comme $x^2>0$ et $25>0$, l'égalité $\ln(x^2)=\ln 25$ équivaut à $x^2=25$.

**Étape 3 — Résoudre et sélectionner.**
L'équation $x^2=25$ admet deux solutions réelles : $x=5$ et $x=-5$. La condition $x<0$ impose de choisir $x=-5$. On vérifie que $\ln((-5)^2)=\ln 25$.

> **Conclusion.** La valeur cherchée est $\boxed{-5}$.`,
  ],
  "tle-logarithme-p2-s0": [
    r`**Étape 1 — Rappeler la règle du produit.**
Pour tous réels $a>0$ et $b>0$, le logarithme népérien transforme un produit en somme :
$$\ln(ab)=\ln a+\ln b.$$

**Étape 2 — Éliminer les distracteurs.**
B confond avec un produit de logarithmes ; C correspond à la règle du quotient $\ln\frac ab=\ln a-\ln b$ ; D est l'erreur classique qui « distribue » le logarithme sur l'addition, alors qu'aucune formule simple n'existe pour $\ln(a+b)$.

**Étape 3 — Vérifier sur un exemple.**
Avec $a=b=e$ : $\ln(e^2)=2$ et $\ln e+\ln e=1+1=2$. La proposition A est la seule correcte.

> **Conclusion.** La bonne réponse est la proposition A : « $\ln a+\ln b$ ».`,
    r`**Étape 1 — Appliquer la règle du produit.**
Pour $a=e^3>0$ et $b=e^4>0$, la règle $\ln(ab)=\ln a+\ln b$ donne
$$\ln(e^3)+\ln(e^4)=\ln(e^3\times e^4)=\ln(e^{3+4})=\ln(e^7).$$

**Étape 2 — Simplifier.**
Pour tout réel $x$, $\ln(e^x)=x$ : la fonction $\ln$ est la réciproque de la fonction exponentielle. Donc $\ln(e^7)=7$.

**Étape 3 — Vérifier autrement.**
On a aussi $\ln(e^3)=3$ et $\ln(e^4)=4$, d'où $3+4=7$. Les deux méthodes donnent le même résultat, ce qui confirme la cohérence de la règle du produit.

> **Conclusion.** $\ln(e^3)+\ln(e^4)=\boxed{7}$.`,
    r`**Étape 1 — Énoncer la propriété.**
Pour tous réels $a>0$ et $b>0$, $\ln(ab)=\ln a+\ln b$.

**Étape 2 — Interpréter.**
Le produit $ab$ devient la somme $\ln a+\ln b$ : le logarithme transforme donc un produit en une somme de logarithmes.

**Étape 3 — Vérifier sur un exemple.**
Avec $a=2$ et $b=3$ : $\ln 6=\ln 2+\ln 3$. Le mot attendu est « somme ».

> **Conclusion.** Le logarithme transforme un produit en une « somme » de logarithmes.`,
    r`**Étape 1 — Justifier A, B et D.**
A est la règle du produit. B est la règle du quotient, conséquence de $b\times\frac ab=a$ : $\ln b+\ln\frac ab=\ln a$. D est la règle des puissances avec $n=2$.

**Étape 2 — Réfuter C.**
Prenons $a=b=1$ : $\ln(a+b)=\ln 2\approx0{,}693$, alors que $\ln a+\ln b=\ln1+\ln1=0$. Donc $\ln(a+b)\ne\ln a+\ln b$ en général : C est fausse.

**Étape 3 — Conclure.**
Les égalités A, B et D sont vraies pour tous $a,b>0$.

> **Conclusion.** Les bonnes réponses sont les propositions A : « $\ln(ab)=\ln a+\ln b$ », B : « $\ln\frac{a}{b}=\ln a-\ln b$ » et D : « $\ln(a^2)=2\ln a$ ».`,
    r`**Étape 1 — Énoncer la règle des puissances.**
Pour tout $a>0$ et tout $n\in\mathbb{Z}$, $\ln(a^n)=n\ln a$ : l'exposant devient un facteur multiplicatif.

**Étape 2 — Éliminer les distracteurs.**
A élève le logarithme à la puissance $n$ ; B remplace la puissance par un produit $na$ ; D divise par $n$. Avec $a=e$ et $n=2$ : $\ln(e^2)=2$, qui vaut bien $n\ln a=2\times1=2$, et ni $(\ln e)^2=1$, ni $\ln(2e)=1+\ln2$, ni $\frac{\ln e}{2}=\frac12$.

**Étape 3 — Conclure.**
La proposition C est correcte.

> **Conclusion.** La bonne réponse est la proposition C : « $n\ln a$ ».`,
    r`**Étape 1 — Simplifier la racine.**
Pour tout réel $x$, $\sqrt{e^x}=e^{x/2}$, car $(e^{x/2})^2=e^x$ et $e^{x/2}>0$. Ici $x=-6$, donc $\sqrt{e^{-6}}=e^{-6/2}=e^{-3}$.

**Étape 2 — Appliquer le logarithme.**
La fonction $\ln$ est la réciproque de l'exponentielle : pour tout réel $t$, $\ln(e^t)=t$. Avec $t=-3$,
$$\ln\sqrt{e^{-6}}=\ln(e^{-3})=-3.$$

**Étape 3 — Vérifier avec la formule $\ln\sqrt a=\frac12\ln a$.**
Pour $a=e^{-6}>0$ : $\ln\sqrt{e^{-6}}=\frac12\ln(e^{-6})=\frac12\times(-6)=-3$. Les deux méthodes concordent.

> **Conclusion.** $\ln\sqrt{e^{-6}}=\boxed{-3}$.`,
    r`**Étape 1 — Regrouper les logarithmes.**
$$\ln 8+\ln 4-\ln 2=\ln\frac{8\times4}{2}=\ln 16.$$

**Étape 2 — Décomposer en puissances de $2$.**
$16=2^4$, donc $\ln 16=\ln(2^4)=4\ln 2$.

**Étape 3 — Vérifier.**
$\ln8=3\ln2$ et $\ln4=2\ln2$, donc $3\ln2+2\ln2-\ln2=4\ln2$. La proposition B est correcte ; A, C et D donnent $5\ln2$, $3\ln2$ et $6\ln2$, qui ne conviennent pas.

> **Conclusion.** La bonne réponse est la proposition B : « $4\ln 2$ ».`,
    r`**Étape 1 — Justifier A et B.**
Pour $a>0$, $\ln a=\ln(\sqrt a\cdot\sqrt a)=2\ln\sqrt a$, donc $\ln\sqrt a=\frac12\ln a$ : A est vraie. Pour $a^{-2}=\frac{1}{a^2}$, on a $\ln(a^{-2})=-\ln(a^2)=-2\ln a$ : B est vraie.

**Étape 2 — Justifier C.**
$\ln\frac1a=\ln1-\ln a=-\ln a$ : C est vraie.

**Étape 3 — Réfuter D.**
Avec $a=e$ : $\ln(e^2)=2$, tandis que $(\ln e)^2=1^2=1$. Donc $\ln(a^2)\ne(\ln a)^2$ en général : D est fausse.

> **Conclusion.** Les bonnes réponses sont les propositions A : « $\ln\sqrt a=\frac12\ln a$ », B : « $\ln(a^{-2})=-2\ln a$ » et C : « $\ln\frac{1}{a}=-\ln a$ ».`,
    r`**Étape 1 — Utiliser l'inverse.**
On a $\sqrt e=e^{1/2}$, donc $\frac{1}{\sqrt e}=e^{-1/2}$ : c'est un réel strictement positif, le logarithme est bien défini. Ainsi
$$\ln\frac{1}{\sqrt e}=\ln(e^{-1/2})=-\frac12.$$

**Étape 2 — Vérifier par la règle de l'inverse.**
La formule $\ln\frac1b=-\ln b$ donne, avec $b=\sqrt e$ :
$$\ln\frac{1}{\sqrt e}=-\ln\sqrt e=-\frac12\ln e=-\frac12\times1=-\frac12.$$

**Étape 3 — Conclure.**
$-\frac12=-0{,}5$.

> **Conclusion.** $\ln\frac{1}{\sqrt e}=\boxed{-0.5}$.`,
    r`**Étape 1 — Reconnaître l'identité $\ln(e^x)=x$.**
Pour tout réel $x$, $e^x>0$ et $\ln(e^x)=x$ : la fonction $\ln$ est la réciproque de la fonction exponentielle.

**Étape 2 — Appliquer avec $x=\frac12$.**
Ici $x=\frac12$, donc $\ln(e^{1/2})=\frac12$. On retrouve aussi le résultat par la racine carrée : $e^{1/2}=\sqrt e$, d'où $\ln\sqrt e=\frac12\ln e=\frac12$.

**Étape 3 — Conclure en fraction.**
La valeur exacte est $\frac12$, qui s'écrit aussi $0{,}5$. La réponse attendue, en fraction, est « 1/2 ».

> **Conclusion.** La valeur de $\ln(e^{1/2})$ est « 1/2 ».`,
    r`**Étape 1 — Simplifier le produit de racines.**
Pour $a,b\ge0$, $\sqrt a\cdot\sqrt b=\sqrt{ab}$. Donc $\sqrt{e^3}\cdot\sqrt{e^5}=\sqrt{e^3\times e^5}=\sqrt{e^8}=e^4$.

**Étape 2 — Appliquer le logarithme.**
$$\ln\left(\sqrt{e^3}\cdot\sqrt{e^5}\right)=\ln(e^4)=4.$$

**Étape 3 — Vérifier avec les exposants.**
La formule $\ln\sqrt a=\frac12\ln a$ donne $\ln\sqrt{e^3}=\frac32$ et $\ln\sqrt{e^5}=\frac52$, d'où $\frac32+\frac52=\frac82=4$.

> **Conclusion.** $\ln\left(\sqrt{e^3}\cdot\sqrt{e^5}\right)=\boxed{4}$.`,
    r`**Étape 1 — Simplifier $\ln\frac14$.**
$\ln\frac14=\ln(2^{-2})=-2\ln2$.

**Étape 2 — Calculer $B$.**
$B=-2\ln2-2\ln2=-4\ln2$.

**Étape 3 — Éliminer les distracteurs.**
A et B viennent d'une erreur de signe sur $2\ln2$ ; C correspond à une annulation erronée entre $-2\ln2$ et $+2\ln2$ alors que les deux termes sont ici négatifs. Seule D est correcte.

> **Conclusion.** La bonne réponse est la proposition D : « $-4\ln 2$ ».`,
    r`**Étape 1 — Justifier A.**
Pour $a>0$, $x\mapsto ax$ est dérivable et positive sur $]0\,;\,+\infty[$. La dérivée de $x\mapsto\ln(ax)$ est $\frac{a}{ax}=\frac1x$, et la dérivée de la constante $\ln a$ est nulle. Donc $g'(x)=\frac1x$ : A est vraie.

**Étape 2 — Justifier B et C.**
Comme $g'=(\ln)'$ sur l'intervalle $]0\,;\,+\infty[$, la fonction $g-\ln$ a une dérivée nulle : elle est constante, ce qui justifie B. En $x=1$, $g(1)-\ln1=(\ln a-\ln a)-0=0$. Une constante nulle en $1$ est nulle partout : $\ln(ax)-\ln a=\ln x$, ce qui justifie C.

**Étape 3 — Réfuter D.**
La dérivée de $x\mapsto\ln(ax)$ est $\frac{a}{ax}=\frac1x$, et non $\frac ax$. D est fausse.

> **Conclusion.** Les bonnes réponses sont les propositions A : « $g'(x)=\frac1x$ pour tout $x>0$. », B : « $g-\ln$ est une fonction constante sur $]0\,;\,+\infty[$. » et C : « $g(1)-\ln 1=0$, donc $g=\ln$ sur $]0\,;\,+\infty[$. ».`,
    r`**Étape 1 — Calculer chaque terme.**
$\ln(e^3)=3$, donc $2\ln(e^3)=2\times3=6$. De même $\ln(e^4)=4$, donc $\frac12\ln(e^4)=\frac12\times4=2$.

**Étape 2 — Soustraire.**
$$2\ln(e^3)-\frac12\ln(e^4)=6-2=4.$$

**Étape 3 — Vérifier en regroupant.**
La règle $n\ln a=\ln(a^n)$ donne $2\ln(e^3)=\ln(e^6)$ et $\frac12\ln(e^4)=\ln(e^2)$. La différence vaut donc $\ln\frac{e^6}{e^2}=\ln(e^4)=4$, ce qui confirme le résultat.

> **Conclusion.** $2\ln(e^3)-\frac12\ln(e^4)=\boxed{4}$.`,
    r`**Étape 1 — Rappeler le domaine de définition.**
La fonction $\ln$ n'est définie que sur $]0\,;\,+\infty[$ : chacun des nombres $a$, $b$ et $ab$ doit être strictement positif.

**Étape 2 — En déduire la condition.**
Pour que $\ln(ab)=\ln a+\ln b$ ait un sens, il faut donc $a>0$ et $b>0$ : les réels $a$ et $b$ doivent être strictement positifs.

**Étape 3 — Illustrer par un contre-exemple.**
Si $a=b=-1$, $\ln(ab)=\ln1=0$ est défini, mais $\ln a$ et $\ln b$ ne le sont pas : l'égalité n'a aucun sens.

> **Conclusion.** Les réels $a$ et $b$ doivent être strictement « positifs ».`,
    r`**Étape 1 — Simplifier la racine.**
$\sqrt{64}=8$ car $8^2=64$ et $8>0$, donc $\ln\sqrt{64}=\ln8$.

**Étape 2 — Écrire avec $\ln 2$.**
Comme $8=2^3$, la règle des puissances donne $\ln8=\ln(2^3)=3\ln2=3a$.

**Étape 3 — Conclure et vérifier.**
On obtient $k=3$. On pouvait aussi écrire $\ln\sqrt{64}=\frac12\ln64$ ; or $64=2^6$, donc $\frac12\times6\ln2=3\ln2$. Les deux calculs donnent bien $k=3$.

> **Conclusion.** $k=\boxed{3}$.`,
    r`**Étape 1 — Utiliser les règles du produit et des puissances.**
$$\ln(2^3\times3^2)=\ln(2^3)+\ln(3^2)=3\ln2+2\ln3.$$

**Étape 2 — Éliminer les distracteurs.**
A et C font apparaître $\ln6$ : or $2^3\times3^2=72\ne6^5$ et $72\ne6^6$, donc ces expressions ne conviennent pas. D échange les exposants : $2\ln2+3\ln3=\ln(2^2\times3^3)=\ln108\ne\ln72$.

**Étape 3 — Vérifier.**
$3\ln2+2\ln3=\ln(2^3)+\ln(3^2)=\ln72$.

> **Conclusion.** La bonne réponse est la proposition B : « $3\ln 2+2\ln 3$ ».`,
    r`**Étape 1 — Justifier A et B.**
A : $\ln3+\ln4=\ln(3\times4)=\ln12$. B : $2\ln2+\ln3=\ln(2^2)+\ln3=\ln4+\ln3=\ln12$.

**Étape 2 — Justifier C.**
$\ln24-\ln2=\ln\frac{24}{2}=\ln12$.

**Étape 3 — Réfuter D.**
$2\ln6=\ln(6^2)=\ln36$, et $36\ne12$, donc $2\ln6\ne\ln12$ : D est fausse. Les trois autres expressions sont bien égales à $\ln12$.

> **Conclusion.** Les bonnes réponses sont les propositions A : « $\ln 3+\ln 4$ », B : « $2\ln 2+\ln 3$ » et C : « $\ln 24-\ln 2$ ».`,
    r`**Étape 1 — Regrouper les termes.**
On écrit $\sqrt e=e^{1/2}$. Alors
$$\frac{e^5\sqrt e}{e^2}=\frac{e^5\cdot e^{1/2}}{e^2}=e^{5+\frac12-2}=e^{\frac72}.$$

**Étape 2 — Appliquer le logarithme.**
La fonction $\ln$ est la réciproque de l'exponentielle, donc $\ln e^{\frac72}=\frac72=3{,}5$.

**Étape 3 — Vérifier.**
$\ln(e^5)=5$, $\ln\sqrt e=\frac12$ et $\ln(e^2)=2$, donc $5+\frac12-2=3{,}5$ : on retrouve le même résultat par la règle du quotient.

> **Conclusion.** $\ln\frac{e^5\sqrt e}{e^2}=\boxed{3.5}$.`,
    r`**Étape 1 — Exploiter la constance.**
La fonction $h(x)=g(x)-\ln x$ a pour dérivée $\frac1x-\frac1x=0$ sur $]0\,;\,+\infty[$ : elle est donc constante sur cet intervalle.

**Étape 2 — Évaluer en $x=1$.**
$h(1)=g(1)-\ln1=(\ln a-\ln a)-0=0$.

**Étape 3 — Conclure.**
La constante vaut « 0 », donc $h(x)=0$ pour tout $x>0$. Ainsi $g(x)=\ln x$, c'est-à-dire $\ln(ax)-\ln a=\ln x$, soit $\ln(ax)=\ln a+\ln x$.

> **Conclusion.** La constante $x\mapsto g(x)-\ln x$ vaut « 0 ».`,
  ],
  "tle-logarithme-p2-s1": [
    r`**Étape 1 — Se rappeler que $x^2=\lvert x\rvert^2$.**
Pour tout réel $x\ne0$, on a $x^2=\lvert x\rvert^2$ avec $\lvert x\rvert>0$. La règle des puissances appliquée au réel strictement positif $\lvert x\rvert$ donne
$$\ln(x^2)=\ln(\lvert x\rvert^2)=2\ln\lvert x\rvert.$$

**Étape 2 — Éliminer les distracteurs.**
A n'est vrai que pour $x>0$ : si $x<0$, $\ln x$ n'existe pas. C est faux, car $\ln(x^2)$ n'est pas de la forme $\ln2+\ln x$. D n'est vrai que pour $x<0$ : si $x>0$, $\ln(-x)$ n'existe pas.

**Étape 3 — Vérifier sur un exemple.**
Pour $x=-3$ : $\ln((-3)^2)=\ln9=2\ln3$, et $2\ln\lvert-3\rvert=2\ln3$.

> **Conclusion.** La bonne réponse est la proposition B : « $2\ln\lvert x\rvert$ ».`,
    r`**Étape 1 — Écrire l'inverse comme une puissance.**
$\frac{1}{e^5}=e^{-5}$, qui est bien un réel strictement positif.

**Étape 2 — Appliquer le logarithme.**
Comme $\ln(e^t)=t$ pour tout réel $t$, on obtient $\ln\frac{1}{e^5}=\ln(e^{-5})=-5$. On peut aussi utiliser $\ln\frac1b=-\ln b$ : $\ln\frac{1}{e^5}=-\ln(e^5)=-5$.

**Étape 3 — Vérifier.**
$\ln(e^5)=5$, et l'opposé de $5$ est bien $-5$.

> **Conclusion.** $\ln\frac{1}{e^5}=\boxed{-5}$.`,
    r`**Étape 1 — Appliquer la règle de l'inverse.**
Pour tout réel $b>0$, $\ln\frac1b=\ln1-\ln b=0-\ln b=-\ln b$. Le logarithme de l'inverse est donc l'opposé du logarithme.

**Étape 2 — Identifier le coefficient.**
Avec $b=a$, on obtient $\ln\frac1a=-1\times\ln a$. En comparant avec l'écriture $k\ln a$, on lit $k=-1$.

**Étape 3 — Vérifier.**
Avec $a=e$ : $\ln\frac1e=\ln(e^{-1})=-1$ et $k\ln a=-1\times1=-1$. Avec $a=e^3$ : $\ln(e^{-3})=-3$ et $-1\times\ln(e^3)=-3$. Le coefficient fonctionne pour toute valeur de $a>0$.

> **Conclusion.** Le coefficient est $k=$ « -1 ».`,
    r`**Étape 1 — Justifier A.**
La règle du quotient donne $\ln\frac ab=\ln a-\ln b$ : A est vraie.

**Étape 2 — Justifier B et C.**
B : $\ln\frac ba=\ln b-\ln a=-(\ln a-\ln b)=-\ln\frac ab$ : l'égalité est vraie. C : comme $a>0$, $\ln(a^2)=2\ln a$ : vraie.

**Étape 3 — Réfuter D.**
Avec $a=2$ et $b=1$ : $\ln\frac ab=\ln2\ne0=\ln\frac12$. Donc $\ln\frac ab\ne\ln\frac ba$ en général : D est fausse.

> **Conclusion.** Les bonnes réponses sont les propositions A : « $\ln\frac{a}{b}=\ln a-\ln b$ », B : « $\ln\frac{a}{b}=-\ln\frac{b}{a}$ » et C : « $\ln(a^2)=2\ln a$ ».`,
    r`**Étape 1 — Utiliser la règle du produit.**
Pour $a,b>0$, $\ln(ab)=\ln a+\ln b$. L'équation $\ln(ab)=0$ équivaut donc à $\ln a+\ln b=0$, soit $\ln a=-\ln b=\ln\frac1b$.

**Étape 2 — Exploiter la stricte croissance de $\ln$.**
La fonction $\ln$ est strictement croissante sur $]0\,;\,+\infty[$, donc $\ln a=\ln\frac1b$ équivaut à $a=\frac1b$, c'est-à-dire $b=\frac1a$. On peut aussi écrire $\ln(ab)=0\iff ab=e^0=1\iff b=\frac1a$.

**Étape 3 — Éliminer les distracteurs.**
A, B et D ne traduisent pas $ab=1$ : avec $a=3$, la solution est $b=\frac13$, ni $3$, ni $-3$.

> **Conclusion.** La bonne réponse est la proposition C : « $b=\frac{1}{a}$ ».`,
    r`**Étape 1 — Regrouper les logarithmes.**
Pour $x>0$, la règle du produit donne $\ln x+\ln2=\ln(2x)$. L'équation devient donc $\ln(2x)=0$.

**Étape 2 — Résoudre.**
$\ln(2x)=0$ équivaut à $2x=e^0=1$, car $\ln1=0$ et la fonction $\ln$ est strictement croissante. Ainsi $x=\frac12$. Cette valeur est bien strictement positive, donc elle est dans le domaine de l'équation.

**Étape 3 — Vérifier.**
$\ln\frac12+\ln2=\ln\left(\frac12\times2\right)=\ln1=0$. La solution convient.

> **Conclusion.** La solution est $x=\boxed{0.5}$.`,
    r`**Étape 1 — Exprimer $\ln(x^2)$.**
Pour tout $x\ne0$, $\ln(x^2)=2\ln\lvert x\rvert$. L'hypothèse $\ln(x^2)=6$ donne donc $2\ln\lvert x\rvert=6$, soit $\ln\lvert x\rvert=3$.

**Étape 2 — Tenir compte du signe de $x$.**
Comme $x<0$, on a $\lvert x\rvert=-x$, donc $\ln(-x)=\ln\lvert x\rvert=3$.

**Étape 3 — Vérifier.**
Si $\ln(-x)=3$, alors $-x=e^3$, donc $x=-e^3<0$, et $\ln(x^2)=\ln(e^6)=6$. La valeur trouvée est cohérente.

> **Conclusion.** $\ln(-x)=\boxed{3}$.`,
    r`**Étape 1 — Rappeler le domaine de $\ln$.**
La fonction $\ln$ est définie sur $]0\,;\,+\infty[$ seulement : $\ln x$ n'existe que si $x>0$.

**Étape 2 — Appliquer à $x<0$.**
Si $x<0$, le nombre $x$ n'appartient pas au domaine de $\ln$, donc $\ln x$ n'existe pas. Par suite, l'expression $2\ln x$ n'a pas de sens : la réponse est « non ».

**Étape 3 — Nuancer.**
En revanche, $\ln(x^2)$ existe pour $x<0$, car $x^2>0$ : il vaut $2\ln(-x)$. Il ne faut pas confondre les deux expressions.

> **Conclusion.** Pour $x<0$, l'expression $2\ln x$ n'est pas définie : la réponse est « non ».`,
    r`**Étape 1 — Justifier A et B.**
Pour tout $x\ne0$, $x^2=\lvert x\rvert^2$, donc $\ln(x^2)=2\ln\lvert x\rvert$ : A est vraie. Si $x<0$, alors $\lvert x\rvert=-x>0$, donc $\ln(x^2)=2\ln(-x)$ : B est vraie.

**Étape 2 — Justifier D.**
Si $x>0$, alors $\lvert x\rvert=x$, donc $\ln(x^2)=2\ln x$ : D est vraie.

**Étape 3 — Réfuter C.**
Avec $x=e$ : $\ln(x^2)=\ln(e^2)=2$, alors que $(\ln\lvert x\rvert)^2=(\ln e)^2=1$. Donc C est fausse : le logarithme d'un carré n'est pas le carré du logarithme.

> **Conclusion.** Les bonnes réponses sont les propositions A : « $\ln(x^2)=2\ln\lvert x\rvert$ », B : « Si $x<0$, alors $\ln(x^2)=2\ln(-x)$. » et D : « Si $x>0$, alors $\ln(x^2)=2\ln x$. ».`,
    r`**Étape 1 — Utiliser l'opposé du second terme.**
On a $\ln\frac32=-\ln\frac23$.

**Étape 2 — Calculer $A$.**
$$A=\ln\frac23-\ln\frac32=\ln\frac23+\ln\frac23=2\ln\frac23.$$
On peut aussi écrire $2(\ln2-\ln3)$.

**Étape 3 — Éliminer les distracteurs.**
La proposition A vaut $0$ à tort ; B oublie un facteur $2$ ; C a le mauvais signe, car $\ln\frac23<0$ et $\ln\frac32>0$. Seule D est correcte.

> **Conclusion.** La bonne réponse est la proposition D : « $2\ln\frac23$ ».`,
    r`**Étape 1 — Regrouper les logarithmes.**
Pour $x>0$, $\ln x+\ln4=\ln(4x)$. L'équation devient $\ln(4x)=\ln9$.

**Étape 2 — Résoudre.**
La fonction $\ln$ est strictement croissante, donc $\ln(4x)=\ln9$ équivaut à $4x=9$, soit $x=\frac94=2{,}25$.

**Étape 3 — Vérifier.**
$\ln\frac94+\ln4=\ln\left(\frac94\times4\right)=\ln9$. La solution $\frac94$ convient et appartient bien à $]0\,;\,+\infty[$.

> **Conclusion.** La solution est $x=\boxed{2.25}$.`,
    r`**Étape 1 — Simplifier $\ln\frac13$.**
$\ln\frac13=-\ln3$.

**Étape 2 — Calculer $C$.**
$$C=\ln3-\ln\frac13=\ln3-(-\ln3)=2\ln3.$$
Or $2\ln3=\ln(3^2)=\ln9$.

**Étape 3 — Éliminer les distracteurs.**
A est faux car $C>0$ ; C est du mauvais signe ; D utilise une racine alors que le facteur est $2$, pas $\frac12$. La proposition B est la seule correcte.

> **Conclusion.** La bonne réponse est la proposition B : « $\ln 9$ ».`,
    r`**Étape 1 — Justifier A et B.**
$\ln(ab)=0\iff \ln(ab)=\ln1\iff ab=1$ par stricte croissance de $\ln$ : A est vraie. Pour $a,b>0$, $ab=1$ équivaut à $b=\frac1a$ en divisant par $a>0$ : B est vraie.

**Étape 2 — Justifier C.**
Pour $a>0$, $\ln(a^2)=0\iff a^2=1\iff a=1$ (puisque $a>0$, la solution $-1$ est exclue) : C est vraie.

**Étape 3 — Réfuter D.**
Si $a,b>0$, l'égalité $a=-b$ est impossible. De plus $\ln\frac ab=0\iff a=b$. D est fausse.

> **Conclusion.** Les bonnes réponses sont les propositions A : « $\ln(ab)=0\iff ab=1$ », B : « $ab=1\iff b=\frac{1}{a}$ » et C : « $\ln(a^2)=0\iff a=1$ ».`,
    r`**Étape 1 — Exprimer $\ln(x^2)$ avec $x<0$.**
Pour $x<0$, on a $\lvert x\rvert=-x>0$ et $x^2=(-x)^2$. La règle des puissances s'applique au réel positif $-x$ :
$$\ln(x^2)=\ln((-x)^2)=2\ln(-x).$$

**Étape 2 — Calculer la différence.**
En remplaçant $\ln(x^2)$ par $2\ln(-x)$ :
$$\ln(x^2)-2\ln(-x)=2\ln(-x)-2\ln(-x)=0.$$

**Étape 3 — Vérifier sur un exemple.**
Avec $x=-2$ : $\ln((-2)^2)-2\ln2=\ln4-2\ln2=2\ln2-2\ln2=0$. L'expression s'annule donc bien pour tout $x<0$.

> **Conclusion.** Pour $x<0$, $\ln(x^2)-2\ln(-x)=\boxed{0}$.`,
    r`**Étape 1 — Étudier le membre de droite.**
Si $x<0$, le nombre $x$ n'est pas dans le domaine de $\ln$, donc $\ln x$ n'existe pas et $2\ln x$ non plus.

**Étape 2 — Comparer avec le membre de gauche.**
En revanche, $x^2>0$, donc $\ln(x^2)$ existe et vaut $2\ln(-x)$, qui est bien défini puisque $-x>0$.

**Étape 3 — Conclure.**
L'égalité $\ln(x^2)=2\ln x$ n'a aucun sens pour $x<0$ : elle est fausse.

> **Conclusion.** Pour $x<0$, l'égalité $\ln(x^2)=2\ln x$ est fausse : la réponse est « faux ».`,
    r`**Étape 1 — Simplifier l'équation.**
Pour $x\ne0$, $\ln(x^2)=2\ln\lvert x\rvert$. L'équation devient $2\ln\lvert x\rvert=2\ln5$, soit $\ln\lvert x\rvert=\ln5$, donc $\lvert x\rvert=5$ par stricte croissance de $\ln$.

**Étape 2 — Utiliser la condition $x<0$.**
L'équation $\lvert x\rvert=5$ a deux solutions dans $\mathbb{R}$ : $5$ et $-5$. Comme on cherche $x<0$, la seule solution est $x=-5$.

**Étape 3 — Vérifier.**
$\ln((-5)^2)=\ln25=\ln(5^2)=2\ln5$. La solution $x=-5$ convient.

> **Conclusion.** La solution est $x=\boxed{-5}$.`,
    r`**Étape 1 — Déterminer le domaine de définition.**
Pour $x\ne0$, $x^2>0$, donc $f(x)=\ln(x^2)$ existe pour tout $x\in\mathbb{R}^*$. La proposition D est fausse.

**Étape 2 — Étudier la parité.**
Pour tout $x\ne0$, $-x\ne0$ et $f(-x)=\ln((-x)^2)=\ln(x^2)=f(x)$. La fonction $f$ est donc paire, ce qui élimine B et C. On retiendra aussi que $f(x)=2\ln\lvert x\rvert$.

**Étape 3 — Conclure.**
La proposition A est la seule correcte : la courbe de $f$ est symétrique par rapport à l'axe des ordonnées.

> **Conclusion.** La bonne réponse est la proposition A : « paire. ».`,
    r`**Étape 1 — Résoudre l'équation.**
Pour $x\ne0$, $\ln(x^2)=0$ équivaut à $x^2=e^0=1$, donc $x=1$ ou $x=-1$.

**Étape 2 — Vérifier chaque proposition.**
$1^2=1$ et $\ln1=0$ : A est solution. $(-1)^2=1$ et $\ln1=0$ : B est solution. Pour $x=0$, $\ln(x^2)$ n'est pas défini : C n'est pas solution. Pour $x=e$, $\ln(e^2)=2\ne0$ : D n'est pas solution.

**Étape 3 — Conclure.**
Les solutions sont $1$ et $-1$.

> **Conclusion.** Les bonnes réponses sont les propositions A : « $1$ » et B : « $-1$ ».`,
    r`**Étape 1 — Réécrire l'équation.**
Pour $x>0$, $2\ln x=\ln(x^2)$. L'équation $2\ln x-\ln9=0$ devient donc $\ln(x^2)=\ln9$.

**Étape 2 — Résoudre.**
Par stricte croissance de $\ln$, $\ln(x^2)=\ln9$ équivaut à $x^2=9$, soit $x=3$ ou $x=-3$. Comme $x\in]0\,;\,+\infty[$, on retient seulement $x=3$.

**Étape 3 — Vérifier.**
$2\ln3-\ln9=\ln(3^2)-\ln9=\ln9-\ln9=0$. La solution $3$ convient.

> **Conclusion.** La solution est $x=\boxed{3}$.`,
    r`**Étape 1 — Simplifier la racine.**
Pour $a>0$, $\sqrt{\frac1a}=\left(\frac1a\right)^{1/2}$, donc
$$\ln\sqrt{\frac1a}=\frac12\ln\frac1a.$$

**Étape 2 — Utiliser la règle de l'inverse.**
$\ln\frac1a=-\ln a$, d'où
$$\ln\sqrt{\frac1a}=\frac12\times(-\ln a)=-\frac12\ln a.$$

**Étape 3 — Conclure.**
Le coefficient est $k=-\frac12$, soit « -1/2 ». On vérifie avec $a=e^2$ : $\ln\sqrt{e^{-2}}=\ln(e^{-1})=-1$ et $-\frac12\ln(e^2)=-1$.

> **Conclusion.** Le coefficient est $k=$ « -1/2 ».`,
  ],
  "tle-logarithme-p2-s2": [
    r`**Étape 1 — Rappeler les règles valables.**
Pour tous réels $a>0$ et $b>0$, le logarithme transforme un produit en somme, $\ln(ab)=\ln a+\ln b$, et un quotient en différence, $\ln\frac ab=\ln a-\ln b$. En revanche, il n'existe aucune règle pour $\ln(a+b)$.

**Étape 2 — Éliminer les distracteurs.**
B est l'erreur classique qui « distribue » le logarithme sur l'addition : avec $a=b=1$, $\ln(1+1)=\ln2\approx0{,}693$ alors que $\ln1+\ln1=0$. C et D proposent des formules inventées, avec un produit ou un quotient de logarithmes, qui ne donnent pas non plus $\ln2$ pour $a=b=1$.

**Étape 3 — Vérifier la bonne formule.**
Avec $a=2$ et $b=3$ : $\ln(ab)=\ln6$ et $\ln a+\ln b=\ln2+\ln3=\ln6$. La proposition A est correcte.

> **Conclusion.** La bonne réponse est la proposition A : « $\ln(ab)=\ln a+\ln b$ ».`,
    r`**Étape 1 — Calculer chaque terme.**
Pour tout réel $x$, $\ln(e^x)=x$. Ainsi $\ln e=\ln(e^1)=1$ et $\ln(e^2)=2$.

**Étape 2 — Additionner.**
$$\ln e+\ln(e^2)=1+2=3.$$

**Étape 3 — Vérifier en regroupant.**
La règle du produit, valable pour des arguments strictement positifs, donne $\ln e+\ln(e^2)=\ln(e\cdot e^2)=\ln(e^3)=3$. Ce calcul illustre la raison d'être du logarithme : transformer le produit $e\cdot e^2$ en la somme $1+2$.

> **Conclusion.** $\ln e+\ln(e^2)=\boxed{3}$.`,
    r`**Étape 1 — Tester l'égalité sur un exemple.**
Prenons $a=1$ et $b=1$, qui sont bien strictement positifs. Le membre de gauche vaut $\ln(1+1)=\ln2\approx0{,}693$. Le membre de droite vaut $\ln1+\ln1=0+0=0$.

**Étape 2 — Conclure pour la question posée.**
Comme $\ln2\ne0$, l'égalité $\ln(a+b)=\ln a+\ln b$ est fausse en général. Le logarithme ne se « distribue » pas sur l'addition.

**Étape 3 — Retenir la bonne règle.**
La règle correcte concerne le produit : $\ln(ab)=\ln a+\ln b$. Pour une somme, on ne peut rien faire de tel : $\ln(x+1)$ ne se simplifie pas en $\ln x$.

> **Conclusion.** L'égalité $\ln(a+b)=\ln a+\ln b$ n'est pas vraie en général : la réponse est « faux ».`,
    r`**Étape 1 — Développer $A=\ln(4x)+2\ln x$.**
Pour $x>0$, $2\ln x=\ln(x^2)$. Donc $A=\ln(4x)+\ln(x^2)$.

**Étape 2 — Regrouper avec la règle du produit.**
$$A=\ln(4x\times x^2)=\ln(4x^3).$$
La proposition A est vraie. La proposition C donne la même expression avant réduction : $\ln(4x\cdot x^2)=\ln(4x^3)$. C est vraie aussi.

**Étape 3 — Réfuter B et D.**
B remplace le produit par un produit de logarithmes ; D remplace le produit $4x\cdot x^2$ par la somme $4x+x^2$ à l'intérieur du logarithme. Ces deux écritures sont fausses : le logarithme d'un produit n'est pas un produit de logarithmes, et $4x\cdot x^2\ne4x+x^2$.

> **Conclusion.** Les bonnes réponses sont les propositions A : « $\ln(4x^3)$ » et C : « $\ln(4x\cdot x^2)$ ».`,
    r`**Étape 1 — Simplifier $\ln\frac14$.**
On a $\frac14=2^{-2}$, donc la règle des puissances donne $\ln\frac14=\ln(2^{-2})=-2\ln2$.

**Étape 2 — Calculer $B$.**
$$B=\ln\frac14-2\ln2=-2\ln2-2\ln2=-4\ln2.$$
Les deux termes sont négatifs : ils s'additionnent et ne s'annulent pas.

**Étape 3 — Conclure et vérifier.**
En comparant avec $B=k\ln2$, on lit $k=-4$. On vérifie en regroupant : $B=\ln\frac14-\ln4=\ln\frac{1}{16}=\ln(2^{-4})=-4\ln2$.

> **Conclusion.** $k=\boxed{-4}$.`,
    r`**Étape 1 — Vérifier la positivité des arguments.**
On a $\sqrt3\approx1{,}732$, donc $\sqrt3+1>0$ et $\sqrt3-1>0$ : le logarithme de chacun est bien défini.

**Étape 2 — Utiliser la règle du produit.**
$$\ln(\sqrt3+1)+\ln(\sqrt3-1)=\ln\left((\sqrt3+1)(\sqrt3-1)\right).$$
Or, avec l'identité $(a+b)(a-b)=a^2-b^2$ et $a=\sqrt3$, $b=1$ :
$$(\sqrt3+1)(\sqrt3-1)=(\sqrt3)^2-1^2=3-1=2.$$

**Étape 3 — Conclure.**
On obtient $\ln2$. Les autres propositions sont fausses : $0$ pour A, $\ln4$ pour C et $2\ln3=\ln9$ pour D.

> **Conclusion.** La bonne réponse est la proposition B : « $\ln 2$ ».`,
    r`**Étape 1 — Regrouper le produit d'exponentielles.**
$e^2\cdot e^{-5}=e^{2-5}=e^{-3}$, qui est bien un réel strictement positif.

**Étape 2 — Appliquer le logarithme.**
Comme $\ln(e^t)=t$ pour tout réel $t$,
$$\ln(e^2\cdot e^{-5})=\ln(e^{-3})=-3.$$

**Étape 3 — Vérifier.**
$\ln(e^2)=2$ et $\ln(e^{-5})=-5$, donc $2+(-5)=-3$ : on retrouve le résultat par la règle du produit.

> **Conclusion.** $\ln(e^2\cdot e^{-5})=\boxed{-3}$.`,
    r`**Étape 1 — Appliquer la règle du quotient.**
Pour $C_0>0$ et $n\ge0$,
$$\ln\frac{C_0}{2^n}=\ln C_0-\ln(2^n)=\ln C_0-n\ln2.$$

**Étape 2 — Identifier le coefficient.**
En comparant avec $\ln C_0-kn$, on obtient $k=\ln2$. Le logarithme de la concentration diminue donc de $\ln2\approx0{,}693$ à chaque étape de dilution.

**Étape 3 — Vérifier.**
Après $n$ étapes, la concentration est $C_0\times2^{-n}$ ; son logarithme vaut $\ln C_0-n\ln2$, ce qui correspond bien à une baisse de $\ln2$ par étape.

> **Conclusion.** Le réel cherché est $k=$ « ln 2 ».`,
    r`**Étape 1 — Justifier B et D.**
Il n'existe aucune formule qui exprime $\ln(a+b)$ à l'aide de $\ln a$ et $\ln b$ : B est vraie. De même, $\ln(a-b)$ n'admet pas de formule simple (son domaine exige $a>b>0$) : D est vraie.

**Étape 2 — Réfuter A et C.**
A est l'erreur classique : avec $a=b=1$, $\ln2\ne0$. Pour C, $a=b=1$ donne $\ln(1+1)=\ln2\approx0{,}693$ alors que $\ln1+\ln1=0$ : C est fausse.

**Étape 3 — Conclure.**
Seules les propositions B et D sont vraies.

> **Conclusion.** Les bonnes réponses sont les propositions B : « Il n'existe aucune formule générale pour $\ln(a+b)$. » et D : « $\ln(a-b)$ n'a pas de formule simple. ».`,
    r`**Étape 1 — Vérifier le domaine.**
Pour $x>0$, on a aussi $x+1>0$, donc $\ln(x+1)$ et $\ln x$ sont définis et la règle du quotient s'applique :
$$\ln(x+1)-\ln x=\ln\frac{x+1}{x}.$$

**Étape 2 — Éliminer les distracteurs.**
A est faux car la différence de deux logarithmes n'est pas $\ln\frac{1}{1}=\ln1$ ; B est faux car le quotient de logarithmes n'est pas le logarithme du quotient ; C est faux car $\ln(x+1)\ne\ln x$ en général, comme le montre $x=1$ : $\ln2\ne0$.

**Étape 3 — Conclure.**
La proposition D est correcte.

> **Conclusion.** La bonne réponse est la proposition D : « $\ln\frac{x+1}{x}$ ».`,
    r`**Étape 1 — Conditionner par le domaine.**
$\ln x$ exige $x>0$ et $\ln(x+1)$ exige $x+1>0$. L'équation est donc définie pour $x>0$.

**Étape 2 — Regrouper et résoudre.**
Pour $x>0$, $\ln x+\ln(x+1)=\ln(x(x+1))$. L'équation devient $\ln(x(x+1))=\ln2$, soit, par stricte croissance de $\ln$, $x^2+x=2$, c'est-à-dire $x^2+x-2=0$.

**Étape 3 — Factoriser et sélectionner.**
$(x-1)(x+2)=0$ donne $x=1$ ou $x=-2$. Comme $x>0$, on retient $x=1$. Vérification : $\ln1+\ln2=0+\ln2=\ln2$.

> **Conclusion.** La solution est $x=\boxed{1}$.`,
    r`**Étape 1 — Justifier C.**
Pour $a,b>0$, on a $a^2b^2=(ab)^2$, donc $\ln(a^2b^2)=2\ln(ab)=2(\ln a+\ln b)=2\ln a+2\ln b$ : C est vraie.

**Étape 2 — Réfuter A et D.**
A est l'erreur interdite $\ln(a^2+b^2)=2\ln a+2\ln b$. Avec $a=b=1$ : $\ln2\approx0{,}693$ à gauche, $0$ à droite : A est fausse. D utilise $\ln(a^2+b^2)=2\ln(a+b)$, encore une formule inventée pour une somme : avec $a=b=1$, $\ln2\ne2\ln2$.

**Étape 3 — Réfuter B.**
B remplace la somme de logarithmes par un produit de logarithmes. Avec $a=e$ et $b=1$ : $\ln(a^2b^2)=\ln(e^2)=2$, tandis que $2\ln a\times2\ln b=2\times1\times2\times0=0$. Donc $2\ln a\times2\ln b\ne2\ln a+2\ln b$ en général : B est fausse.

> **Conclusion.** La bonne réponse est la proposition C : « $\ln(a^2b^2)=2\ln a+2\ln b$ ».`,
    r`**Étape 1 — Justifier A et C.**
A : pour $x>0$, $\ln(x^2)+\ln x=\ln(x^2\cdot x)=\ln(x^3)$ : vraie. C : pour $x>0$, $\frac{x^2}{x}=x$, donc $\ln\frac{x^2}{x}=\ln x$ : vraie.

**Étape 2 — Réfuter B.**
$\ln(x^2+x)$ ne se simplifie pas. Avec $x=1$ : $\ln(1+1)=\ln2\approx0{,}693$, alors que $\ln(x^2)+\ln x=\ln1+\ln1=0$. B est fausse.

**Étape 3 — Réfuter D.**
Pour $x=e$, $\ln(e+1)\ne\ln e=1$, donc $\ln(x+1)\ne\ln x$ en général. D est fausse.

> **Conclusion.** Les bonnes réponses sont les propositions A : « $\ln(x^2)+\ln(x)=\ln(x^3)$ » et C : « $\ln\frac{x^2}{x}=\ln x$ ».`,
    r`**Étape 1 — Regrouper le second terme.**
Pour $x>0$, $2\ln x=\ln(x^2)$. Donc $\ln(4x)+2\ln x=\ln(4x)+\ln(x^2)$.

**Étape 2 — Utiliser la règle du produit.**
$$\ln(4x)+\ln(x^2)=\ln(4x\cdot x^2)=\ln(4x^3).$$
En comparant avec $\ln(kx^p)$, on lit $k=4$ et $p=3$.

**Étape 3 — Conclure et vérifier.**
$k+p=4+3=7$. Avec $x=1$ : $\ln4+2\ln1=\ln4$, ce qui correspond à $\ln(4\times1^3)=\ln4$ et confirme l'identification.

> **Conclusion.** $k+p=\boxed{7}$.`,
    r`**Étape 1 — Regrouper par la règle du quotient.**
Pour $x>0$, $x^2+x=x(x+1)$ avec $x+1>0$. Donc
$$\ln(x^2+x)-\ln x=\ln\frac{x(x+1)}{x}=\ln(x+1).$$

**Étape 2 — Identifier $k$ et vérifier le domaine.**
En comparant avec $\ln(x+k)$, on lit $k=1$. Le quotient $\frac{x(x+1)}{x}$ est bien défini et strictement positif pour $x>0$, ce qui légitime la règle du quotient.

**Étape 3 — Vérifier sur un exemple.**
Avec $x=2$ : $\ln6-\ln2=\ln3$ et $\ln(2+1)=\ln3$. La valeur $k=1$ convient.

> **Conclusion.** $k=\boxed{1}$.`,
    r`**Étape 1 — Conditionner par le domaine.**
$\ln x$ exige $x>0$ et $\ln(x-2)$ exige $x-2>0$, donc l'équation est définie pour $x>2$.

**Étape 2 — Regrouper et résoudre.**
Pour $x>2$, $\ln x+\ln(x-2)=\ln(x(x-2))$. L'équation devient $\ln(x(x-2))=\ln3$, soit, par stricte croissance de $\ln$, $x^2-2x=3$, c'est-à-dire $x^2-2x-3=0$.

**Étape 3 — Factoriser et sélectionner.**
$(x-3)(x+1)=0$ donne $x=3$ ou $x=-1$. Seule la solution $x=3$ vérifie $x>2$. Vérification : $\ln3+\ln1=\ln3+0=\ln3$.

> **Conclusion.** La solution est $x=\boxed{3}$.`,
    r`**Étape 1 — Identifier l'erreur.**
L'élève écrit $\ln(x+1)=\ln x+\ln1$. Or la règle $\ln(ab)=\ln a+\ln b$ ne s'applique qu'à un produit : elle ne permet pas de transformer la somme $x+1$ en somme de logarithmes. L'erreur est donc d'appliquer la règle du produit à une addition.

**Étape 2 — Éliminer les autres propositions.**
B est faux car $\ln1=0$ et non $1$ : même avec cette valeur, $\ln x+\ln1=\ln x\ne\ln(x+1)$. C est faux car le quotient n'intervient pas ici. D est faux : avec $x=1$, $\ln2\ne\ln1$.

**Étape 3 — Conclure.**
La proposition A décrit correctement l'erreur commise.

> **Conclusion.** La bonne réponse est la proposition A : « Il applique la règle du produit à une somme. ».`,
    r`**Étape 1 — Justifier A et C.**
A : pour $x>0$, $\ln2+\ln x=\ln(2x)$ : vraie. C : pour $x>0$, $x^2+2x=x(x+2)$ avec $x>0$ et $x+2>0$, donc $\ln(x^2+2x)=\ln x+\ln(x+2)$ : vraie.

**Étape 2 — Réfuter B et D.**
B applique la règle du produit à la somme $x+2$ : avec $x=1$, $\ln(1+2)=\ln3$ alors que $\ln1+\ln2=\ln2$, donc B est fausse. D remplace une somme de logarithmes par un produit de logarithmes : avec $x=1$, $\ln(2\times1)=\ln2\ne0=\ln2\times\ln1$.

**Étape 3 — Conclure.**
Les propositions A et C sont vraies.

> **Conclusion.** Les bonnes réponses sont les propositions A : « $\ln(2x)=\ln2+\ln x$ » et C : « $\ln(x^2+2x)=\ln x+\ln(x+2)$ ».`,
    r`**Étape 1 — Traduire la condition.**
La concentration après $n$ étapes est $C_n=\frac{C_0}{2^n}$, donc $\ln C_n=\ln C_0-n\ln2$. La condition $\ln C_n<\ln C_0-10$ équivaut à $-n\ln2<-10$, soit $n\ln2>10$.

**Étape 2 — Encadrer $n$.**
On sait que $\ln2\approx0{,}693$. Alors $14\ln2\approx9{,}704<10$ et $15\ln2\approx10{,}397>10$. Le plus petit entier convenable est donc $n=15$.

**Étape 3 — Conclure.**
Au bout de $15$ étapes, le logarithme de la concentration a diminué de plus de $10$ unités, tandis qu'après $14$ étapes la baisse n'atteint pas $10$.

> **Conclusion.** Le plus petit nombre d'étapes est $n=\boxed{15}$.`,
    r`**Étape 1 — Tester pour $a=b=1$.**
$\ln(a^2+b^2)=\ln2\approx0{,}693$, tandis que $2\ln a+2\ln b=2\ln1+2\ln1=0$. Les deux expressions sont différentes.

**Étape 2 — Rappeler la règle correcte.**
Le logarithme d'un produit se développe : $\ln(a^2b^2)=2\ln a+2\ln b$. En revanche, il n'existe aucune formule pour le logarithme d'une somme $a^2+b^2$.

**Étape 3 — Conclure.**
La simplification proposée est donc fausse : la réponse est « non ».

> **Conclusion.** On ne peut pas simplifier $\ln(a^2+b^2)$ ainsi : la réponse est « non ».`,
  ],
  "tle-logarithme-p3-s0": [
    r`**Étape 1 — Énoncer le théorème.**
La fonction $\ln$ est dérivable sur $]0\,;\,+\infty[$ et, pour tout $x>0$,
$$(\ln x)'=\frac{1}{x}.$$

**Étape 2 — Éliminer les distracteurs.**
B est la fonction identité $x\mapsto x$ ; C est la dérivée de $e^x$ ; D est la dérivée de $\frac1x$, qui vaut $-\frac{1}{x^2}$. Aucune de ces trois expressions n'est la dérivée de $\ln$.

**Étape 3 — Vérifier en $1$.**
En $x=1$, $(\ln x)'=\frac11=1$, ce qui correspond au coefficient directeur de la tangente en $1$, la droite d'équation $y=x-1$.

> **Conclusion.** La bonne réponse est la proposition A : « $\frac{1}{x}$ ».`,
    r`**Étape 1 — Utiliser la dérivée de $\ln$.**
Pour tout réel $x>0$, la dérivée de $\ln x$ est $\frac1x$.

**Étape 2 — Évaluer en $x=4$.**
$$(\ln x)'_{x=4}=\frac14=0{,}25.$$

**Étape 3 — Interpréter.**
Le coefficient directeur de la tangente à la courbe de $\ln$ au point d'abscisse $4$ est $\frac14$. Cette tangente a pour équation $y=\ln4+\frac14(x-4)$. On vérifie la cohérence avec l'évolution de la pente : en $x=1$ elle vaut $1$, en $x=4$ elle vaut $\frac14$, et elle tend vers $0$ quand $x$ augmente.

> **Conclusion.** En $x=4$, $(\ln x)'=\boxed{0.25}$.`,
    r`**Étape 1 — Énoncer le théorème du cours.**
La fonction $\ln$ est dérivable sur $]0\,;\,+\infty[$ et sa dérivée est la fonction $x\mapsto\frac1x$.

**Étape 2 — Justifier par la composition.**
Pour $x>0$, on a l'identité $e^{\ln x}=x$. En dérivant les deux membres comme une fonction composée, on obtient $e^{\ln x}\times(\ln x)'=1$, soit $x(\ln x)'=1$, d'où $(\ln x)'=\frac1x$.

**Étape 3 — Conclure.**
L'expression demandée est « 1/x ».

> **Conclusion.** La dérivée de $\ln$ est $x\mapsto$ « 1/x ».`,
    r`**Étape 1 — Justifier A.**
A est le théorème du cours : pour tout $x>0$, $(\ln x)'=\frac1x$.

**Étape 2 — Justifier B et C.**
B : en dérivant une composée, $(\ln(2x))'=\frac{(2x)'}{2x}=\frac{2}{2x}=\frac1x$ : l'égalité est vraie. C : $(\ln(x^2))'=\frac{(x^2)'}{x^2}=\frac{2x}{x^2}=\frac2x$ : l'égalité est vraie.

**Étape 3 — Réfuter D.**
La dérivée de $\ln x$ est $\frac1x$, et non $e^x$ : la fonction $e^x$ est sa propre dérivée. D est fausse.

> **Conclusion.** Les bonnes réponses sont les propositions A : « $(\ln x)'=\frac{1}{x}$ », B : « $(\ln(2x))'=\frac{1}{x}$ » et C : « $(\ln(x^2))'=\frac{2}{x}$ ».`,
    r`**Étape 1 — Utiliser la dérivée en un point.**
Le nombre dérivé de $\ln$ en $1$ est la valeur de $\frac1x$ pour $x=1$, soit $\frac11=1$.

**Étape 2 — Éliminer les distracteurs.**
A vaut $0$ : c'est l'ordonnée $\ln1$ du point de la courbe, pas la pente de la tangente. B vaut $e$ : c'est la valeur de la fonction exponentielle en $1$. D vaut $\frac1e$ : on a confondu la dérivée en $1$ avec la dérivée en $e$.

**Étape 3 — Interpréter.**
La tangente à la courbe de $\ln$ en $1$ a pour pente $1$ et pour équation $y=x-1$.

> **Conclusion.** La bonne réponse est la proposition C : « $1$ ».`,
    r`**Étape 1 — Écrire la dérivée.**
Pour tout réel $x>0$, la dérivée de $\ln x$ est $\frac1x$.

**Étape 2 — Évaluer en $x=\frac12$.**
Comme $\frac12>0$, le nombre dérivé existe et
$$(\ln x)'_{x=\frac12}=\frac{1}{\frac12}=2.$$

**Étape 3 — Interpréter.**
La tangente à la courbe de $\ln$ au point d'abscisse $\frac12$ a pour coefficient directeur $2$ : la courbe y est assez « redressée », car on s'approche de l'asymptote verticale $x=0$.

> **Conclusion.** En $x=\frac12$, $(\ln x)'=\boxed{2}$.`,
    r`**Étape 1 — Utiliser la dérivée d'une composée.**
Pour $x>0$, on a $x^2>0$, donc $f(x)=\ln(x^2)$ est dérivable et
$$f'(x)=\frac{(x^2)'}{x^2}=\frac{2x}{x^2}=\frac2x.$$

**Étape 2 — Vérifier autrement.**
Sur $]0\,;\,+\infty[$, la règle des puissances donne $\ln(x^2)=2\ln x$, donc $f'(x)=2\times\frac1x=\frac2x$. Les deux calculs concordent.

**Étape 3 — Éliminer les distracteurs.**
A est la fonction elle-même, pas sa dérivée ; C et D proviennent d'une dérivation incorrecte de $x^2$ ou d'un oubli de simplification. La proposition B est correcte.

> **Conclusion.** La bonne réponse est la proposition B : « $\frac{2}{x}$ ».`,
    r`**Étape 1 — Justifier A.**
Par la règle du produit, pour $x>0$ :
$$(x\ln x)'=1\times\ln x+x\times\frac1x=\ln x+1.$$
A est vraie.

**Étape 2 — Justifier C et D.**
C : $(e^x\ln x)'=e^x\ln x+e^x\times\frac1x=e^x\left(\ln x+\frac1x\right)$ : vraie. D : la dérivée de $\ln x+x$ est $\frac1x+1$ : vraie.

**Étape 3 — Réfuter B.**
Par la règle du quotient,
$$\left(\frac{\ln x}{x}\right)'=\frac{\frac1x\times x-\ln x\times1}{x^2}=\frac{1-\ln x}{x^2},$$
et non $\frac{1+\ln x}{x^2}$. B est fausse.

> **Conclusion.** Les bonnes réponses sont les propositions A : « $(x\ln x)'=\ln x+1$ », C : « $(e^x\ln x)'=e^x\left(\ln x+\frac1x\right)$ » et D : « $(\ln x+x)'=\frac1x+1$ ».`,
    r`**Étape 1 — Dériver terme à terme.**
Pour $x>0$, $(\sqrt x)'=\frac{1}{2\sqrt x}$ et $(\ln x)'=\frac1x$, donc
$$f'(x)=\frac{1}{2\sqrt x}+\frac1x.$$

**Étape 2 — Évaluer en $x=1$.**
$$f'(1)=\frac{1}{2\sqrt1}+\frac11=\frac12+1=\frac32=1{,}5.$$

**Étape 3 — Conclure.**
Le nombre dérivé en $1$ vaut $\frac32=1{,}5$. On peut vérifier la cohérence : la tangente à la courbe de $f$ en $1$ a pour pente $1{,}5$, et la courbe est croissante car $\sqrt x$ et $\ln x$ sont toutes deux croissantes sur $]0\,;\,+\infty[$.

> **Conclusion.** $f'(1)=\boxed{1.5}$.`,
    r`**Étape 1 — Rappeler le domaine de $\ln$.**
La fonction $\ln$ est définie sur $]0\,;\,+\infty[$ uniquement : pour $x<0$, le nombre $\ln x$ n'existe pas.

**Étape 2 — Conclure pour la dérivabilité.**
Une fonction ne peut être dérivable que sur un intervalle contenu dans son domaine de définition. Donc $\ln$ n'est pas dérivable sur $]-\infty\,;\,0[$ : la réponse est « non ».

**Étape 3 — Remarque.**
Cela ne contredit pas le théorème : celui-ci affirme la dérivabilité sur $]0\,;\,+\infty[$ seulement.

> **Conclusion.** La fonction $\ln$ n'est pas dérivable sur $]-\infty\,;\,0[$ : la réponse est « non ».`,
    r`**Étape 1 — Reconnaître une composée.**
$f(x)=\ln(u(x))$ avec $u(x)=3x+1>0$ sur $]-\frac13\,;\,+\infty[$. La dérivée d'une composée $\ln u$ est $\frac{u'}{u}$.

**Étape 2 — Calculer la dérivée.**
$u'(x)=3$, donc pour tout $x>-\frac13$,
$$f'(x)=\frac{3}{3x+1}.$$

**Étape 3 — Évaluer en $0$.**
$f'(0)=\frac{3}{3\times0+1}=3$. La tangente en $0$ a pour pente $3$. On vérifie que $f(0)=\ln1=0$, donc cette tangente a pour équation $y=3x$. Le domaine $]-\frac13\,;\,+\infty[$ contient bien $0$ et $u(x)=3x+1$ y reste strictement positif.

> **Conclusion.** $f'(0)=\boxed{3}$.`,
    r`**Étape 1 — Utiliser la composée.**
$f(x)=\ln(5x)$ avec $5x>0$ pour $x>0$. Donc
$$f'(x)=\frac{(5x)'}{5x}=\frac{5}{5x}=\frac1x.$$

**Étape 2 — Vérifier autrement.**
$\ln(5x)=\ln5+\ln x$, donc $f'(x)=0+\frac1x=\frac1x$ : la constante additive $\ln5$ disparaît à la dérivation.

**Étape 3 — Éliminer les distracteurs.**
A et B oublient de simplifier $\frac{5}{5x}$ ou inversent numérateur et dénominateur ; C confond la fonction avec sa dérivée. D est correcte.

> **Conclusion.** La bonne réponse est la proposition D : « $\frac{1}{x}$ ».`,
    r`**Étape 1 — Dériver l'identité par composition.**
Pour $x>0$, $e^{\ln x}=x$. La dérivée de $e^u$ est $e^u\times u'$ ; avec $u=\ln x$, on obtient $e^{\ln x}\times(\ln x)'=1$ : A est vraie.

**Étape 2 — Simplifier puis isoler.**
Comme $e^{\ln x}=x$, on obtient $x(\ln x)'=1$ : B est vraie. En divisant par $x>0$, il vient $(\ln x)'=\frac1x$ : C est vraie.

**Étape 3 — Réfuter D.**
La dérivée de la réciproque est $(\ln x)'=\frac{1}{\exp'(\ln x)}=\frac{1}{e^{\ln x}}=\frac1x$, et non $e^{\ln x}$. D est fausse.

> **Conclusion.** Les bonnes réponses sont les propositions A : « La dérivation comme fonction composée donne $e^{\ln x}(\ln x)'=1$. », B : « Comme $e^{\ln x}=x$, on obtient $x(\ln x)'=1$. » et C : « On en déduit $(\ln x)'=\frac1x$. ».`,
    r`**Étape 1 — Dériver $f$.**
Pour $x>0$, par la règle du produit et la dérivée de $\ln$ :
$$f'(x)=1\times\ln x+x\times\frac1x-1=\ln x+1-1=\ln x.$$

**Étape 2 — Évaluer en $x=e$.**
$f'(e)=\ln e=1$.

**Étape 3 — Vérifier.**
En $x=1$, $f'(1)=\ln1=0$ : la fonction $x\ln x-x$ atteint un minimum en $1$, de valeur $f(1)=1\times\ln1-1=-1$. En $x=e$, la pente de la tangente vaut bien $1$, et l'on a $f(e)=e\ln e-e=e-e=0$.

> **Conclusion.** $f'(e)=\boxed{1}$.`,
    r`**Étape 1 — Simplifier avant de dériver.**
Pour $x>0$, la règle des puissances donne $\ln(x^3)=3\ln x$.

**Étape 2 — Dériver.**
$f'(x)=3\times\frac1x=\frac3x$.

**Étape 3 — Vérifier par la composée.**
$(\ln(x^3))'=\frac{(x^3)'}{x^3}=\frac{3x^2}{x^3}=\frac3x$ : on retrouve le même résultat. On vérifie avec $x=1$ : la dérivée vaut $3$ dans les deux méthodes. L'expression réduite est « 3/x ».

> **Conclusion.** $f'(x)=$ « 3/x ».`,
    r`**Étape 1 — Reconnaître un taux d'accroissement.**
Pour $h$ non nul et proche de $0$,
$$\frac{\ln(1+h)}{h}=\frac{\ln(1+h)-\ln1}{(1+h)-1}$$
est le taux d'accroissement de $\ln$ entre $1$ et $1+h$.

**Étape 2 — Passer à la limite.**
Quand $h\to0$, ce taux tend par définition vers le nombre dérivé de $\ln$ en $1$, c'est-à-dire $\frac11=1$.

**Étape 3 — Conclure.**
On obtient donc $\lim_{h\to0}\frac{\ln(1+h)}{h}=1$, ce qui donne l'approximation $\ln(1+h)\approx h$ pour $h$ proche de $0$.

> **Conclusion.** $\lim_{h\to0}\frac{\ln(1+h)}{h}=\boxed{1}$.`,
    r`**Étape 1 — Dériver $f$.**
Pour $x>0$, la règle du quotient donne
$$f'(x)=\frac{\frac1x\times x-\ln x\times1}{x^2}=\frac{1-\ln x}{x^2}.$$

**Étape 2 — Résoudre $f'(x)=0$.**
Comme $x^2>0$, $f'(x)=0$ équivaut à $1-\ln x=0$, soit $\ln x=1$, donc $x=e$.

**Étape 3 — Éliminer les distracteurs.**
$x=1$ annule $\ln x$ mais pas $1-\ln x$ ; $x=\frac1e$ donne $\ln x=-1$ ; $x=e^2$ donne $\ln x=2$. Seule la proposition C convient.

> **Conclusion.** La bonne réponse est la proposition C : « $e$ ».`,
    r`**Étape 1 — Justifier A et C.**
Par la règle du produit, $f'(x)=1\times\ln x+x\times\frac1x=\ln x+1$ : A est vraie. Sur $]0\,;\,+\infty[$, $x$ et $\ln x$ sont dérivables, donc $f=x\ln x$ l'est aussi : C est vraie.

**Étape 2 — Réfuter B.**
$f'(1)=\ln1+1=0+1=1\ne0$. B est fausse.

**Étape 3 — Justifier D.**
$f'(e)=\ln e+1=1+1=2$. D est vraie.

> **Conclusion.** Les bonnes réponses sont les propositions A : « $f'(x)=\ln x+1$ », C : « $f$ est dérivable sur $]0\,;\,+\infty[$. » et D : « $f'(e)=2$ ».`,
    r`**Étape 1 — Simplifier $f$.**
Pour $x>0$, $f(x)=\ln(\sqrt x)=\ln(x^{1/2})=\frac12\ln x$.

**Étape 2 — Dériver.**
$f'(x)=\frac12\times\frac1x=\frac{1}{2x}$.

**Étape 3 — Évaluer en $4$.**
$f'(4)=\frac{1}{2\times4}=\frac18=0{,}125$. La tangente en $4$ a donc pour pente $\frac18$. On peut vérifier autrement par la composée : $f'(x)=\frac{(\sqrt x)'}{\sqrt x}=\frac{\frac{1}{2\sqrt x}}{\sqrt x}=\frac{1}{2x}$, ce qui redonne bien le même résultat.

> **Conclusion.** $f'(4)=\boxed{0.125}$.`,
    r`**Étape 1 — Dériver $f(x)=\ln(ax)$.**
Pour $a>0$ et $x>0$, on a $ax>0$ et $f$ est dérivable comme composée :
$$f'(x)=\frac{(ax)'}{ax}=\frac{a}{ax}=\frac1x.$$

**Étape 2 — Interpréter.**
La constante $a$ se simplifie : $f'(x)=\frac1x$ pour tout $a>0$. On peut aussi écrire $\ln(ax)=\ln a+\ln x$ et dériver : la constante $\ln a$ disparaît.

**Étape 3 — Conclure.**
La dérivée ne dépend pas de $a$ : la réponse est « non ».

> **Conclusion.** La dérivée $f'(x)=\frac1x$ ne dépend pas de $a$ : la réponse est « non ».`,
  ],
  "tle-logarithme-p3-s1": [
    r`**Étape 1 — Utiliser le signe de la dérivée.**
Pour tout réel $x>0$, on a $(\ln x)'=\frac1x$. Comme $x>0$, le quotient $\frac1x$ est strictement positif. La dérivée de $\ln$ est donc strictement positive sur $]0\,;\,+\infty[$, ce qui signifie que la fonction $\ln$ est strictement croissante sur cet intervalle.

**Étape 2 — Éliminer les distracteurs.**
La proposition B est fausse : $\ln$ n'est définie que sur $]0\,;\,+\infty[$, et non sur $\mathbb{R}$ tout entier (par exemple $\ln(-1)$ n'existe pas). La proposition C est fausse car la dérivée est positive et non négative. La proposition D est fausse : une dérivée strictement positive sur tout l'intervalle impose une croissance globale, sans changement de sens.

**Étape 3 — Vérifier sur des valeurs.**
Comme $1<e<e^2$, la stricte croissance donne $\ln1<\ln e<\ln(e^2)$, c'est-à-dire $0<1<2$. La courbe monte bien lorsque $x$ augmente.

> **Conclusion.** La bonne réponse est la proposition A : « strictement croissante sur $]0\,;\,+\infty[$ ».`,
    r`**Étape 1 — Se ramener à une comparaison de logarithmes.**
On sait que $\ln1=0$. L'équation $\ln x=0$ s'écrit donc $\ln x=\ln1$.

**Étape 2 — Utiliser la stricte croissance.**
La fonction $\ln$ est strictement croissante sur $]0\,;\,+\infty[$, donc elle est injective : $\ln x=\ln1$ équivaut à $x=1$. La valeur $1$ appartient bien au domaine de l'équation, donc c'est l'unique solution.

**Étape 3 — Vérifier et interpréter.**
On a bien $\ln1=0$. De plus, la stricte croissance donne le signe : $\ln x<0$ pour $0<x<1$ et $\ln x>0$ pour $x>1$. La courbe de $\ln$ traverse donc l'axe des abscisses au seul point de coordonnées $(1\,;\,0)$.

> **Conclusion.** La solution est $x=\boxed{1}$.`,
    r`**Étape 1 — Déterminer le signe de la dérivée.**
Pour tout réel $x>0$, la dérivée de $\ln$ vaut $\frac1x$. Le numérateur $1$ et le dénominateur $x$ sont strictement positifs, donc leur quotient $\frac1x$ est strictement positif.

**Étape 2 — Compléter la phrase.**
Le nombre dérivé est strictement « positif ». C'est le signe de la dérivée sur tout l'intervalle $]0\,;\,+\infty[$ qui donne le sens de variation de la fonction.

**Étape 3 — Interpréter.**
Une dérivée strictement positive sur un intervalle signifie que la fonction est strictement croissante sur cet intervalle. On retrouve ainsi le résultat du cours : $\ln$ croît strictement, par exemple $\ln1<\ln e$, soit $0<1$.

> **Conclusion.** Le nombre dérivé $\frac1x$ est strictement « positif ».`,
    r`**Étape 1 — Justifier la proposition A.**
Pour tout $x>0$, $(\ln x)'=\frac1x>0$. La dérivée étant strictement positive sur $]0\,;\,+\infty[$, la fonction $\ln$ est strictement croissante sur cet intervalle : A est vraie.

**Étape 2 — Justifier les propositions B et C.**
Comme $\ln1=0$ et que $\ln$ est strictement croissante :
$$\ln x<0\iff \ln x<\ln1\iff x<1.$$
Avec la condition $x>0$, on obtient $0<x<1$ : B est vraie. De même, $\ln x>0\iff \ln x>\ln1\iff x>1$ : C est vraie.

**Étape 3 — Réfuter la proposition D.**
Pour $x<0$, le réel $\ln x$ n'est pas défini : l'équivalence ne peut pas porter sur les réels négatifs. Par exemple $x=-2$ vérifie $x<0$ mais $\ln(-2)$ n'existe pas. D est fausse.

> **Conclusion.** Les bonnes réponses sont les propositions A : « $\ln$ est strictement croissante sur $]0\,;\,+\infty[$. », B : « $\ln x<0$ équivaut à $0<x<1$. » et C : « $\ln x>0$ équivaut à $x>1$. ».`,
    r`**Étape 1 — Résoudre l'inéquation dans $\mathbb{R}$.**
Pour $n>0$, on a $\ln n>0\iff \ln n>\ln1$, car $\ln1=0$. La fonction $\ln$ étant strictement croissante, cette inéquation équivaut à $n>1$.

**Étape 2 — Chercher le plus petit entier.**
Les entiers naturels strictement supérieurs à $1$ sont $2,3,4,\dots$. Le plus petit d'entre eux est donc $n=2$.

**Étape 3 — Vérifier.**
Pour $n=1$ : $\ln1=0$, qui n'est pas strictement positif. Pour $n=2$ : $\ln2\approx0{,}693>0$. Le rang choisi convient donc.

> **Conclusion.** Le plus petit entier cherché est $n=\boxed{2}$.`,
    r`**Étape 1 — Résoudre l'inéquation dans $\mathbb{R}$.**
On a $1=\ln e$. Donc, pour $n>0$,
$$\ln n>1\iff \ln n>\ln e\iff n>e,$$
par stricte croissance de la fonction $\ln$ sur $]0\,;\,+\infty[$.

**Étape 2 — Encadrer le plus petit entier.**
On sait que $e\approx2{,}718$. Les entiers strictement supérieurs à $e$ sont $3,4,5,\dots$. Le plus petit est donc $3$.

**Étape 3 — Vérifier.**
Pour $n=2$ : $\ln2\approx0{,}693<1$, donc $2$ ne convient pas. Pour $n=3$ : $\ln3\approx1{,}099>1$. La valeur $3$ est bien la plus petite solution entière.

> **Conclusion.** Le plus petit entier cherché est $n=\boxed{3}$.`,
    r`**Étape 1 — Comparer $x$ à $1$.**
Si $x\in]0\,;\,1[$, alors $0<x<1$. Comme la fonction $\ln$ est strictement croissante, on a $\ln x<\ln1$.

**Étape 2 — Conclure sur le signe.**
Or $\ln1=0$, donc $\ln x<0$ : le réel $\ln x$ est strictement négatif. Il n'est pas nul, car la seule solution de $\ln x=0$ est $x=1$. Il est bien défini, car $x>0$.

**Étape 3 — Éliminer les distracteurs et vérifier.**
A, C et D sont donc fausses. On vérifie avec $x=\frac12$ : $\ln\frac12=-\ln2\approx-0{,}693<0$.

> **Conclusion.** La bonne réponse est la proposition B : « strictement négatif. ».`,
    r`**Étape 1 — Comparer $2$ à $1$.**
On a $2>1$. La fonction $\ln$ est strictement croissante sur $]0\,;\,+\infty[$ et ces deux nombres sont strictement positifs.

**Étape 2 — Appliquer la croissance.**
La stricte croissance de $\ln$ donne donc $\ln2>\ln1$. Comme $\ln1=0$, on obtient $\ln2>0$ : le réel $\ln2$ est bien strictement positif.

**Étape 3 — Vérifier.**
La proposition est vraie, la réponse est « oui ». On peut le contrôler avec l'encadrement $e>2$ : on sait que $\ln2\approx0{,}693>0$. De plus, $2<e$ donne $\ln2<1$, donc $0<\ln2<1$.

> **Conclusion.** Le réel $\ln2$ est strictement positif : la réponse est « oui ».`,
    r`**Étape 1 — Justifier A.**
Les réels $2$ et $3$ sont strictement positifs et $2<3$. La stricte croissance de $\ln$ donne donc $\ln2<\ln3$ : A est vraie.

**Étape 2 — Justifier B et C.**
B : $0<\frac12<1$, donc $\ln\frac12<\ln1=0$ : B est vraie. C : $4>e$, donc $\ln4>\ln e=1$ : C est vraie.

**Étape 3 — Réfuter D.**
On a $0<\ln2<1$, donc $(\ln2)^2<\ln2$. Or $\ln2<\ln3$. Ainsi $(\ln2)^2<\ln3$ : D est fausse. Numériquement, $(\ln2)^2\approx0{,}48$ alors que $\ln3\approx1{,}10$.

> **Conclusion.** Les bonnes réponses sont les propositions A : « $\ln 2<\ln 3$ », B : « $\ln\frac12<0$ » et C : « $\ln 4>1$ ».`,
    r`**Étape 1 — Reconnaître une égalité entre logarithmes.**
L'équation est $\ln x=\ln7$. Le réel $7$ est strictement positif et $x$ doit l'être aussi pour que $\ln x$ existe.

**Étape 2 — Utiliser l'injectivité de $\ln$.**
La fonction $\ln$ est strictement croissante sur $]0\,;\,+\infty[$, donc strictement croissante donc injective : si $\ln x=\ln7$, alors $x=7$. Réciproquement, $x=7$ vérifie l'équation.

**Étape 3 — Vérifier.**
Pour $x=7$ : $\ln x=\ln7$, l'égalité est satisfaite. La valeur $7$ appartient bien à $]0\,;\,+\infty[$.

> **Conclusion.** La solution est $x=\boxed{7}$.`,
    r`**Étape 1 — Écrire la constante comme un logarithme.**
On a $1=\ln e$. L'inéquation $\ln x<1$ devient donc $\ln x<\ln e$.

**Étape 2 — Appliquer la stricte croissance.**
La fonction $\ln$ étant strictement croissante sur $]0\,;\,+\infty[$, $\ln x<\ln e$ équivaut à $x<e$. Il faut aussi que $x$ appartienne au domaine de définition : $x>0$. L'ensemble des solutions est donc $]0\,;\,e[$.

**Étape 3 — Éliminer les distracteurs.**
A est fausse car pour $x=e$, $\ln e=1$ n'est pas strictement inférieur à $1$ : la borne $e$ est exclue. B oublie la condition $x>0$. C correspond à l'inéquation inverse $\ln x>1$. Seule D convient.

> **Conclusion.** La bonne réponse est la proposition D : « $0<x<e$ ».`,
    r`**Étape 1 — Résoudre l'inéquation.**
On a $2=\ln(e^2)$. Pour $n>0$,
$$\ln n\le2\iff \ln n\le\ln(e^2)\iff n\le e^2,$$
par stricte croissance de la fonction $\ln$ sur $]0\,;\,+\infty[$.

**Étape 2 — Encadrer le plus grand entier.**
On sait que $e\approx2{,}718$, donc $e^2\approx7{,}389$. Les entiers inférieurs ou égaux à $e^2$ sont $1,2,\dots,7$. Le plus grand est donc $7$.

**Étape 3 — Vérifier.**
Pour $n=7$ : $\ln7\approx1{,}946\le2$. Pour $n=8$ : $\ln8\approx2{,}079>2$. La valeur $7$ est donc bien la plus grande solution entière.

> **Conclusion.** Le plus grand entier cherché est $n=\boxed{7}$.`,
    r`**Étape 1 — Justifier A et B.**
A : $\ln x=0\iff \ln x=\ln1\iff x=1$ par stricte croissance de $\ln$. B : $\ln x>0\iff \ln x>\ln1\iff x>1$. A et B sont vraies.

**Étape 2 — Justifier D.**
$\ln x\le0\iff \ln x\le\ln1\iff x\le1$. En tenant compte du domaine $x>0$, on obtient $0<x\le1$ : D est vraie.

**Étape 3 — Réfuter C.**
Pour $x>0$, l'équivalent correct est $\ln x<0\iff 0<x<1$, et non $x<0$. Un réel négatif n'a pas de logarithme : par exemple $x=-1$ n'est pas solution, $\ln(-1)$ n'existant pas. C est fausse.

> **Conclusion.** Les bonnes réponses sont les propositions A : « $\ln x=0\iff x=1$ », B : « $\ln x>0\iff x>1$ » et D : « $\ln x\le0\iff 0<x\le1$ ».`,
    r`**Étape 1 — Simplifier l'expression de $f$.**
Pour $x>0$, on a $x^2>0$ et la règle des puissances donne $f(x)=\ln(x^2)=2\ln x$.

**Étape 2 — Dériver et étudier le signe.**
Pour $x>0$, $f'(x)=2\times\frac1x=\frac2x$. Comme $x>0$, on a $f'(x)>0$ pour tout $x\in]0\,;\,+\infty[$.

**Étape 3 — Conclure.**
La dérivée de $f$ étant strictement positive sur $]0\,;\,+\infty[$, la fonction $f$ est strictement croissante sur cet intervalle : la réponse est « oui ». On peut vérifier avec $f(1)=0$ et $f(e)=2$ : on a bien $0<2$.

> **Conclusion.** La fonction $f(x)=\ln(x^2)=2\ln x$ est strictement croissante sur $]0\,;\,+\infty[$ : la réponse est « oui ».`,
    r`**Étape 1 — Étudier la fonction de gauche.**
Pour $x>0$, posons $g(x)=\ln(x^2)$. Alors $g(x)=2\ln x$ et $g'(x)=\frac2x>0$ : la fonction $g$ est strictement croissante sur $]0\,;\,+\infty[$.

**Étape 2 — Résoudre l'inéquation.**
L'inéquation $g(x)\ge\ln9$ s'écrit $g(x)\ge g(3)$, car $g(3)=\ln9$. Par stricte croissance de $g$, elle équivaut à $x\ge3$, avec $x>0$.

**Étape 3 — Vérifier.**
Pour $x=3$ : $\ln9\ge\ln9$, l'égalité est vraie. Pour $x=1$ : $\ln1=0<\ln9$, donc $1$ n'est pas solution. Le plus petit réel solution est bien $3$.

> **Conclusion.** L'ensemble des solutions est $[3\,;\,+\infty[$, le plus petit réel solution est donc $\boxed{3}$.`,
    r`**Étape 1 — Comparer les arguments.**
Pour tout réel $x>0$, on a $x+1>x>0$. Les deux nombres $x$ et $x+1$ appartiennent donc au domaine de $\ln$ et le premier est strictement inférieur au second.

**Étape 2 — Appliquer la stricte croissance.**
La fonction $\ln$ étant strictement croissante sur $]0\,;\,+\infty[$, l'inégalité $x<x+1$ entraîne $\ln x<\ln(x+1)$, c'est-à-dire $\ln(x+1)>\ln x$.

**Étape 3 — Éliminer les distracteurs et vérifier.**
A est l'inégalité inverse ; B équivaut à $x+1=x$, ce qui est impossible ; D est faux puisque la comparaison est toujours possible. Avec $x=1$ : $\ln2\approx0{,}693>0=\ln1$, ce qui confirme C.

> **Conclusion.** La bonne réponse est la proposition C : « $\ln(x+1)>\ln x$ ».`,
    r`**Étape 1 — Encadrer $\ln n$.**
Pour $n\ge1$, la condition $0<\ln n\le1$ équivaut à $\ln1<\ln n\le\ln e$, c'est-à-dire, par stricte croissance de $\ln$, à $1<n\le e$.

**Étape 2 — Lister les entiers.**
Comme $e\approx2{,}718$, les entiers naturels non nuls vérifiant $1<n\le e$ se réduisent à $n=2$. Il y en a donc un seul.

**Étape 3 — Vérifier.**
Pour $n=1$ : $\ln1=0$, qui n'est pas strictement positif. Pour $n=2$ : $\ln2\approx0{,}693$, qui appartient bien à $]0\,;\,1]$. Pour $n=3$ : $\ln3\approx1{,}099>1$. Seul $n=2$ convient.

> **Conclusion.** Il y a $\boxed{1}$ entier naturel non nul solution, à savoir $n=2$.`,
    r`**Étape 1 — Justifier A.**
Sur $I=]1\,;\,+\infty[$, on a $x^2-1>0$, donc $f$ est dérivable comme composée de $\ln$ par $u(x)=x^2-1$. Comme $u'(x)=2x$,
$$f'(x)=\frac{u'(x)}{u(x)}=\frac{2x}{x^2-1}.$$
A est vraie.

**Étape 2 — Justifier B.**
Pour $x>1$, on a $2x>0$ et $x^2-1>0$, donc $f'(x)>0$. La fonction $f$ est strictement croissante sur $I$ : B est vraie.

**Étape 3 — Étudier C et D.**
$f(2)=\ln(2^2-1)=\ln3$. Or $3>1$, donc $\ln3>\ln1=0$ : C est fausse et D est vraie (numériquement $\ln3\approx1{,}099$).

> **Conclusion.** Les bonnes réponses sont les propositions A : « $f'(x)=\frac{2x}{x^2-1}$ pour tout $x\in I$. », B : « $f$ est strictement croissante sur $I$. » et D : « $f(2)>0$. ».`,
    r`**Étape 1 — Déterminer le domaine.**
L'expression $\ln(x-3)$ existe si et seulement si $x-3>0$, c'est-à-dire $x>3$. L'étude se fait donc sur $]3\,;\,+\infty[$.

**Étape 2 — Résoudre l'inéquation.**
Sur ce domaine, $\ln(x-3)\le0$ équivaut à $\ln(x-3)\le\ln1$, donc, par stricte croissance de $\ln$, à $x-3\le1$. En ajoutant $3$ : $x\le4$. Avec la condition $x>3$, l'ensemble des solutions est $]3\,;\,4]$.

**Étape 3 — Identifier $a$ et vérifier.**
En comparant $]3\,;\,4]$ avec $]3\,;\,a]$, on lit $a=4$. Vérification : pour $x=4$, $\ln1=0\le0$ ; pour $x=3{,}5$, $\ln0{,}5<0$ ; pour $x=4{,}1$, $\ln1{,}1>0$.

> **Conclusion.** Le réel cherché est $a=$ « 4 ».`,
    r`**Étape 1 — Étudier le signe de $f'(x)$.**
Pour $x>0$, on a $f'(x)=\frac{x-1}{x^2}$. Le dénominateur $x^2$ est strictement positif, donc $f'(x)$ a le signe de $x-1$ : négatif sur $]0\,;\,1[$, nul en $1$, positif sur $]1\,;\,+\infty[$.

**Étape 2 — En déduire les variations.**
La fonction $f$ est donc strictement décroissante sur $]0\,;\,1]$ et strictement croissante sur $[1\,;\,+\infty[$. Elle atteint son minimum en $x=1$.

**Étape 3 — Calculer ce minimum.**
$f(1)=\ln1+\frac11=0+1=1$. Les distracteurs correspondent à des confusions : $0$ est $\ln1$, $e$ est une abscisse remarquable et $\frac1e$ est la valeur de $f'(1)$.

> **Conclusion.** La bonne réponse est la proposition B : « $1$ ».`,
  ],
  "tle-logarithme-p3-s2": [
    r`**Étape 1 — Placer $x$ sur l'axe des abscisses.**
Quand $x$ tend vers $+\infty$, les valeurs de $x$ deviennent arbitrairement grandes et restent strictement positives. La fonction $\ln$ est définie sur tout intervalle $[A\,;\,+\infty[$ avec $A>0$.

**Étape 2 — Conclure sur la limite.**
La fonction $\ln$ est strictement croissante sur $]0\,;\,+\infty[$ et non majorée : elle « monte » indéfiniment, sans plafond. On a donc $\lim_{x\to+\infty}\ln x=+\infty$.

**Étape 3 — Éliminer les distracteurs.**
$0$ est la valeur de $\ln1$, pas une limite en $+\infty$. $1$ est la valeur de $\ln e$. $-\infty$ est la limite en $0^+$, pas en $+\infty$. Seule la proposition C convient.

> **Conclusion.** La bonne réponse est la proposition C : « $+\infty$ ».`,
    r`**Étape 1 — Appliquer la règle des puissances.**
Pour $n=10$, l'argument $2^{10}$ est strictement positif. La règle $\ln(a^n)=n\ln a$ donne donc
$$\ln(2^{10})=10\ln2.$$

**Étape 2 — Former le quotient.**
Comme $\ln2\approx0{,}693>0$, on peut diviser par $\ln2$ :
$$\frac{\ln(2^{10})}{\ln2}=\frac{10\ln2}{\ln2}=10.$$

**Étape 3 — Vérifier.**
Le quotient $\frac{\ln(2^{10})}{\ln2}$ est le coefficient qui exprime $\ln(2^{10})$ en fonction de $\ln2$. Pour $n=1$, on obtiendrait $\frac{\ln2}{\ln2}=1$ : la formule donne bien le bon exposant.

> **Conclusion.** Le quotient vaut $\boxed{10}$.`,
    r`**Étape 1 — Utiliser la limite en $0^+$.**
On sait que $\lim_{x\to0^+}\ln x=-\infty$. Cela signifie que lorsque $x$ s'approche de $0$ par valeurs strictement positives, les ordonnées de la courbe deviennent arbitrairement négatives.

**Étape 2 — Interpréter graphiquement.**
La distance entre un point de la courbe et l'axe des ordonnées, d'équation $x=0$, tend vers $0$, tandis que l'ordonnée tend vers $-\infty$. La droite d'équation $x=0$ est donc bien une asymptote verticale à la courbe de $\ln$.

**Étape 3 — Conclure.**
La réponse est « oui ». En revanche, la courbe n'a pas d'asymptote horizontale, puisque $\ln x\to+\infty$ quand $x\to+\infty$.

> **Conclusion.** La droite d'équation $x=0$ est une asymptote verticale à la courbe de $\ln$ : la réponse est « oui ».`,
    r`**Étape 1 — Justifier A et B.**
A est la limite du cours en $0^+$ : la fonction $\ln$ tend vers $-\infty$ quand $x$ tend vers $0$ par valeurs positives (asymptote verticale $x=0$). B est la limite du cours en $+\infty$ : la courbe monte indéfiniment sans asymptote horizontale.

**Étape 2 — Réfuter C.**
C affirme $\lim_{x\to+\infty}\ln x=0$. C'est faux : par exemple $\ln(e^2)=2$, $\ln(e^{10})=10$, les valeurs dépassent tout nombre fixé.

**Étape 3 — Réfuter D.**
D affirme $\lim_{x\to0^+}\ln x=+\infty$. C'est le contraire : pour $x=\frac1e$, $\ln x=-1$, pour $x=e^{-10}$, $\ln x=-10$. Les valeurs tendent vers $-\infty$.

> **Conclusion.** Les bonnes réponses sont les propositions A : « $\lim_{x\to0^+}\ln x=-\infty$ » et B : « $\lim_{x\to+\infty}\ln x=+\infty$ ».`,
    r`**Étape 1 — Écrire l'argument comme une puissance de deux.**
On a $x=2^{20}$, qui est un réel strictement positif. La règle des puissances du logarithme donne
$$\ln x=\ln(2^{20})=20\ln2.$$

**Étape 2 — Identifier le coefficient.**
En comparant avec l'écriture $n\ln2$, on lit $n=20$. Le logarithme transforme donc l'exposant $20$ en un coefficient multiplicatif.

**Étape 3 — Vérifier.**
La formule se contrôle de proche en proche : $\ln(2^2)=2\ln2$, $\ln(2^3)=3\ln2$, et plus généralement $\ln(2^{n+1})=\ln(2^n)+\ln2=(n+1)\ln2$. Pour $n=20$, on obtient bien $20\ln2$.

> **Conclusion.** Le coefficient cherché est $n=\boxed{20}$.`,
    r`**Étape 1 — Résoudre dans $\mathbb{R}$.**
On a $\ln2\approx0{,}693>0$. L'inéquation $n\ln2>5$ équivaut donc à $n>\frac{5}{\ln2}$, soit environ $n>7{,}21$.

**Étape 2 — Chercher le plus petit entier.**
Les entiers strictement supérieurs à $7{,}21$ sont $8,9,10,\dots$. Le plus petit est donc $n=8$.

**Étape 3 — Vérifier.**
Pour $n=7$ : $7\ln2\approx4{,}85<5$, donc $7$ ne convient pas. Pour $n=8$ : $8\ln2\approx5{,}55>5$, donc $8$ convient. C'est bien le plus petit entier tel que $\ln(2^n)>5$.

> **Conclusion.** Le plus petit entier cherché est $n=\boxed{8}$.`,
    r`**Étape 1 — Reconnaître la limite du cours.**
Quand $x$ tend vers $0$ par valeurs strictement positives, le logarithme népérien prend des valeurs négatives de plus en plus grandes en valeur absolue : $\lim_{x\to0^+}\ln x=-\infty$.

**Étape 2 — Éliminer les distracteurs.**
La proposition B est fausse car la limite n'est pas $0$ (seule $\ln1$ vaut $0$). La proposition C est fausse car la limite est négative et non positive. La proposition D est fausse : la limite existe bien dans $\mathbb{R}\cup\{-\infty\}$, et vaut $-\infty$.

**Étape 3 — Vérifier sur des valeurs.**
Pour $x=10^{-1}$, $\ln x\approx-2{,}303$. Pour $x=10^{-6}$, $\ln x\approx-13{,}816$. Les valeurs décroissent sans borne quand $x$ s'approche de $0$.

> **Conclusion.** La bonne réponse est la proposition A : « $-\infty$ ».`,
    r`**Étape 1 — Étudier le comportement en $+\infty$.**
On sait que $\lim_{x\to+\infty}\ln x=+\infty$. La fonction $\ln$ n'est donc pas bornée en $+\infty$ : ses valeurs dépassent tout réel fixé.

**Étape 2 — Interpréter pour les asymptotes.**
Une asymptote horizontale serait une droite d'équation $y=L$ telle que $\ln x$ tende vers le réel fini $L$ quand $x\to+\infty$. Ce n'est pas le cas ici, puisque la limite est $+\infty$.

**Étape 3 — Conclure.**
La réponse est « non ». La courbe de $\ln$ admet en revanche une asymptote verticale, la droite d'équation $x=0$.

> **Conclusion.** La courbe de $\ln$ n'admet pas d'asymptote horizontale : la réponse est « non ».`,
    r`**Étape 1 — Justifier A.**
Quand $x\to+\infty$, on a $x+1\to+\infty$. Comme $\lim_{t\to+\infty}\ln t=+\infty$, par composition on obtient $\lim_{x\to+\infty}\ln(x+1)=+\infty$ : A est vraie.

**Étape 2 — Justifier B et C.**
B : quand $x\to+\infty$, $\frac1x\to0^+$, donc $\ln\frac1x\to-\infty$ : B est vraie. C : $\ln\sqrt x=\ln(x^{1/2})=\frac12\ln x$, et $\frac12\ln x\to+\infty$ : C est vraie.

**Étape 3 — Réfuter D.**
Quand $x\to+\infty$, $x^2-x=x(x-1)\to+\infty$ (c'est un produit de deux facteurs tendant vers $+\infty$). Donc $\ln(x^2-x)\to+\infty$ et non $0$ : D est fausse.

> **Conclusion.** Les bonnes réponses sont les propositions A : « $\lim_{x\to+\infty}\ln(x+1)=+\infty$ », B : « $\lim_{x\to+\infty}\ln\frac1x=-\infty$ » et C : « $\lim_{x\to+\infty}\ln\sqrt x=+\infty$ ».`,
    r`**Étape 1 — Regrouper les logarithmes.**
Pour $x>0$, on a $x+1>0$, donc la règle du quotient s'applique :
$$\ln(x+1)-\ln x=\ln\frac{x+1}{x}.$$

**Étape 2 — Simplifier et passer à la limite.**
On écrit $\frac{x+1}{x}=1+\frac1x$. Quand $x\to+\infty$, $\frac1x\to0$, donc $1+\frac1x\to1$. Par composition avec $\ln$, qui est continue en $1$ :
$$\lim_{x\to+\infty}\ln\left(1+\frac1x\right)=\ln1=0.$$

**Étape 3 — Conclure.**
La différence $\ln(x+1)-\ln x$ tend donc vers $0$ : pour $x$ grand, les deux logarithmes $\ln(x+1)$ et $\ln x$ sont très proches.

> **Conclusion.** $\lim_{x\to+\infty}\left(\ln(x+1)-\ln x\right)=\boxed{0}$.`,
    r`**Étape 1 — Décomposer par composition.**
Pour $x>0$, on a $3x>0$. Quand $x\to0^+$, le réel $3x\to0^+$ également. Posons $t=3x$ : alors $f(x)=\ln t$ avec $t\to0^+$.

**Étape 2 — Conclure sur la limite.**
Comme $\lim_{t\to0^+}\ln t=-\infty$, on obtient par composition $\lim_{x\to0^+}\ln(3x)=-\infty$.

**Étape 3 — Éliminer les distracteurs.**
$0$ est la valeur de $\ln(3x)$ quand $3x=1$, soit $x=\frac13$, pas une limite en $0^+$. $+\infty$ est la limite en $+\infty$. $3$ est l'argument, pas la limite. Seule la proposition B convient.

> **Conclusion.** La bonne réponse est la proposition B : « $-\infty$ ».`,
    r`**Étape 1 — Simplifier l'inéquation.**
On a $\ln(2^n)=n\ln2$ et $\ln1\,000>0$. L'inéquation devient donc $n\ln2>\ln1\,000$. Comme $\ln2>0$, elle équivaut à $n>\frac{\ln1\,000}{\ln2}$.

**Étape 2 — Encadrer le quotient.**
On peut écrire $\ln1\,000=\ln(10^3)=3\ln10$. Numériquement, $\ln1\,000\approx6{,}908$ et $\ln2\approx0{,}693$, donc $\frac{\ln1\,000}{\ln2}\approx9{,}97$. Ainsi le plus petit entier $n$ tel que $n>9{,}97$ est $n=10$.

**Étape 3 — Vérifier sans calculatrice.**
On sait que $2^{10}=1\,024>1\,000$ et $2^9=512<1\,000$. Par stricte croissance de $\ln$, $\ln(2^9)<\ln1\,000<\ln(2^{10})$, ce qui confirme que $n=10$ est le plus petit entier convenable.

> **Conclusion.** Le plus petit entier cherché est $n=\boxed{10}$.`,
    r`**Étape 1 — Justifier A.**
Pour $x>0$, la règle du logarithme d'un quotient donne $f(x)=\ln\frac1x=\ln1-\ln x=-\ln x$ : A est vraie.

**Étape 2 — Justifier B et C.**
B : quand $x\to+\infty$, $\ln x\to+\infty$, donc $-\ln x\to-\infty$ : B est vraie. C : quand $x\to0^+$, $\ln x\to-\infty$, donc $-\ln x\to+\infty$ : C est vraie.

**Étape 3 — Réfuter D.**
La fonction $x\mapsto\ln x$ est croissante, donc $x\mapsto-\ln x$ est décroissante. Par exemple $f(1)=0$ et $f(e)=-1<0$ : $f$ n'est pas croissante. D est fausse.

> **Conclusion.** Les bonnes réponses sont les propositions A : « $f(x)=-\ln x$ pour tout $x>0$. », B : « $\lim_{x\to+\infty}f(x)=-\infty$. » et C : « $\lim_{x\to0^+}f(x)=+\infty$. ».`,
    r`**Étape 1 — Simplifier l'expression.**
Pour $x\ne0$, on a $x^2>0$ et $\ln(x^2)=2\ln\lvert x\rvert$. Pour $x>0$, cela s'écrit simplement $\ln(x^2)=2\ln x$.

**Étape 2 — Passer à la limite.**
Quand $x\to0^+$, on sait que $\ln x\to-\infty$. En multipliant par $2>0$, on obtient $2\ln x\to-\infty$. Par composition, $\lim_{x\to0^+}\ln(x^2)=-\infty$.

**Étape 3 — Conclure et vérifier.**
La limite est bien égale à $-\infty$ : la réponse est « oui ». On peut aussi poser $t=x^2$ : quand $x\to0^+$, $t\to0^+$, donc $\ln(x^2)=\ln t\to-\infty$.

> **Conclusion.** La limite $\lim_{x\to0^+}\ln(x^2)$ est bien égale à $-\infty$ : la réponse est « oui ».`,
    r`**Étape 1 — Simplifier le numérateur.**
Pour $x>0$, la règle des puissances donne $\ln(x^2)=2\ln x$. Le quotient devient donc
$$\frac{\ln(x^2)}{\ln x}=\frac{2\ln x}{\ln x}=2,$$
car $\ln x\ne0$ pour $x>1$ (et $x\to+\infty$).

**Étape 2 — Conclure sur la limite.**
Pour tout $x>1$, le quotient est constamment égal à $2$. Sa limite quand $x\to+\infty$ est donc $2$.

**Étape 3 — Vérifier.**
Avec $x=e$ : $\frac{\ln(e^2)}{\ln e}=\frac21=2$. Avec $x=e^2$ : $\frac{\ln(e^4)}{\ln(e^2)}=\frac42=2$. Le résultat est bien indépendant de $x$.

> **Conclusion.** $\lim_{x\to+\infty}\frac{\ln(x^2)}{\ln x}=\boxed{2}$.`,
    r`**Étape 1 — Regrouper en un seul logarithme.**
Pour $x>0$, on a $1+\frac1x>0$, donc $f(x)=\ln\left(1+\frac1x\right)$. Quand $x\to+\infty$, $\frac1x\to0$, donc $1+\frac1x\to1$.

**Étape 2 — Utiliser la continuité de $\ln$ en $1$.**
La fonction $\ln$ est continue en $1$ (elle y est même dérivable), donc
$$\lim_{x\to+\infty}\ln\left(1+\frac1x\right)=\ln1=0.$$

**Étape 3 — Éliminer les distracteurs.**
$1$ serait la limite de l'argument $1+\frac1x$, pas celle de son logarithme ; $+\infty$ et $-\infty$ ne conviennent pas car l'argument tend vers $1$, dont le logarithme est $0$. Seule la proposition D convient.

> **Conclusion.** La bonne réponse est la proposition D : « $0$ ».`,
    r`**Étape 1 — Simplifier le dénominateur.**
Pour $x>1$, on a $x^3>0$ et $\ln(x^3)=3\ln x$. Comme $x>1$, $\ln x>0$, donc le quotient est bien défini et
$$\frac{\ln x}{\ln(x^3)}=\frac{\ln x}{3\ln x}=\frac13.$$

**Étape 2 — Conclure sur la limite.**
Le quotient est constamment égal à $\frac13$ pour $x>1$. Sa limite quand $x\to+\infty$ est donc $\frac13$.

**Étape 3 — Vérifier.**
Avec $x=e$ : $\frac{\ln e}{\ln(e^3)}=\frac13$. Avec $x=e^5$ : $\frac{5}{15}=\frac13$. Le résultat ne dépend pas de $x$.

> **Conclusion.** $\lim_{x\to+\infty}\frac{\ln x}{\ln(x^3)}=\boxed{\frac{1}{3}}$.`,
    r`**Étape 1 — Justifier A et B.**
A : comme $\ln2>0$, la suite $n\ln2$ prend des valeurs arbitrairement grandes ; pour tout réel $M$, il existe donc un entier $n$ tel que $n\ln2>M$. B : $\ln(2^n)=n\ln2\to+\infty$ quand $n\to+\infty$.

**Étape 2 — Justifier C.**
Pour tout $x\ge2^n$, la stricte croissance de $\ln$ donne $\ln x\ge\ln(2^n)=n\ln2$. C est vraie : c'est l'étape clé pour passer des entiers $n$ aux réels $x$.

**Étape 3 — Réfuter D.**
D est fausse : en choisissant $n$ tel que $n\ln2>M$, on obtient $\ln(2^n)>M$. La fonction $\ln$ n'est donc majorée par aucun réel sur $]0\,;\,+\infty[$.

> **Conclusion.** Les bonnes réponses sont les propositions A : « Pour tout réel $M$, il existe un entier $n$ tel que $n\ln2>M$. », B : « $\ln(2^n)\to+\infty$ quand $n\to+\infty$. » et C : « Pour tout $x\ge2^n$, on a $\ln x\ge n\ln2$. ».`,
    r`**Étape 1 — Étudier l'argument en $0^+$.**
Quand $x\to0^+$, le quotient $\frac1x\to+\infty$, donc l'argument $1+\frac1x\to+\infty$.

**Étape 2 — Composer avec $\ln$.**
Comme $\lim_{t\to+\infty}\ln t=+\infty$, on obtient par composition :
$$\lim_{x\to0^+}\ln\left(1+\frac1x\right)=+\infty.$$

**Étape 3 — Comparer avec la limite en $+\infty$.**
La limite en $0^+$ vaut $+\infty$, et non $0$ : la réponse est « non ». C'est en $+\infty$ que $f$ tend vers $0$, car l'argument tend alors vers $1$.

> **Conclusion.** La limite de $f$ en $0^+$ vaut $+\infty$, et non $0$ : la réponse est « non ».`,
    r`**Étape 1 — Résoudre l'inéquation pour $M$ donné.**
Pour $x>0$, $\ln x>M$ équivaut à $\ln x>\ln(e^M)$, car $e^M>0$ et $\ln(e^M)=M$. Par stricte croissance de $\ln$, cela équivaut à $x>e^M$.

**Étape 2 — Conclure pour tout réel $M$.**
Quel que soit le réel $M$ (positif, nul ou négatif), le nombre $e^M$ est un réel strictement positif, et l'intervalle $]e^M\,;\,+\infty[$ est non vide. L'inéquation admet donc des solutions pour tout réel $M$.

**Étape 3 — Éliminer les distracteurs.**
B et C sont fausses : pour $M=10$, $x=e^{10}$ convient. D est fausse : si $x$ convient, tout $x'>x$ convient aussi, il y a une infinité de solutions.

> **Conclusion.** La bonne réponse est la proposition A : « Elle admet des solutions pour tout réel $M$. ».`,
  ],
  "tle-logarithme-p3-s3": [
    r`**Étape 1 — Utiliser la définition de la réciproque.**
Les fonctions $\ln$ et $\exp$ sont réciproques l'une de l'autre : pour $x>0$ et $y$ réel, $y=\ln x$ équivaut à $x=e^y$. Un point $(x\,;\,y)$ de la courbe de $\ln$ correspond donc au point $(y\,;\,x)$ de la courbe de $\exp$ : les coordonnées sont échangées.

**Étape 2 — Interpréter l'échange des coordonnées.**
Échanger abscisse et ordonnée correspond exactement à la symétrie par rapport à la droite d'équation $y=x$. Les deux courbes sont donc symétriques par rapport à cette droite.

**Étape 3 — Éliminer les distracteurs.**
La symétrie par rapport à l'axe des abscisses enverrait $(x\,;\,y)$ sur $(x\,;\,-y)$, celle par rapport à l'axe des ordonnées sur $(-x\,;\,y)$, et celle par rapport à l'origine sur $(-x\,;\,-y)$ : aucune ne correspond à l'échange des coordonnées.

> **Conclusion.** La bonne réponse est la proposition A : « la droite $y=x$ ».`,
    r`**Étape 1 — Calculer l'ordonnée.**
Un point de la courbe de $\ln$ d'abscisse $x$ a pour ordonnée $y=\ln x$. Ici $x=1$ est strictement positif, donc le point existe et son ordonnée vaut $y=\ln1$.

**Étape 2 — Utiliser la valeur remarquable.**
On sait que $\ln1=0$. L'ordonnée cherchée est donc $0$, et le point correspondant est $(1\,;\,0)$.

**Étape 3 — Interpréter graphiquement.**
Le point $(1\,;\,0)$ est l'unique point d'intersection de la courbe de $\ln$ avec l'axe des abscisses. C'est aussi le symétrique, par rapport à la droite $y=x$, du point $(0\,;\,1)$ de la courbe de $\exp$, puisque $e^0=1$.

> **Conclusion.** L'ordonnée du point de la courbe d'abscisse $1$ vaut $\boxed{0}$.`,
    r`**Étape 1 — Calculer l'image de $e$.**
Le point de coordonnées $(e\,;\,1)$ appartient à la courbe de $\ln$ si et seulement si son ordonnée est égale à l'image de son abscisse : il faut donc vérifier que $\ln e=1$.

**Étape 2 — Utiliser la valeur remarquable.**
Par définition, $\ln e=1$ puisque $e^1=e$. L'égalité est vérifiée : le point $(e\,;\,1)$ appartient bien à la courbe de $\ln$.

**Étape 3 — Vérifier par la symétrie.**
Le point $(e\,;\,1)$ est le symétrique du point $(1\,;\,e)$ par rapport à la droite $y=x$. Or $e^1=e$, donc $(1\,;\,e)$ appartient à la courbe de $\exp$ : on retrouve le résultat par la symétrie des deux courbes.

> **Conclusion.** Le point $(e\,;\,1)$ appartient à la courbe de $\ln$ : la réponse est « oui ».`,
    r`**Étape 1 — Justifier A et B.**
Un point $(x\,;\,y)$ est sur la courbe de $\ln$ si et seulement si $y=\ln x$ avec $x>0$. Pour A : $\ln1=0$, donc $(1\,;\,0)$ est sur la courbe : A est vraie. Pour B : $\ln e=1$, donc $(e\,;\,1)$ est sur la courbe : B est vraie.

**Étape 2 — Réfuter C.**
Pour le point $(0\,;\,1)$, il faudrait $\ln0=1$. Or $0$ n'appartient pas au domaine de $\ln$ : le réel $\ln0$ n'existe pas. C est fausse.

**Étape 3 — Réfuter D.**
Pour le point $(e\,;\,0)$, il faudrait $\ln e=0$. Or $\ln e=1\ne0$, donc le point n'est pas sur la courbe. D est fausse.

> **Conclusion.** Les bonnes réponses sont les propositions A : « $(1\,;\,0)$ » et B : « $(e\,;\,1)$ ».`,
    r`**Étape 1 — Calculer l'image de $e^2$.**
L'image de $e^2$ par la fonction $\ln$ est le nombre $\ln(e^2)$. Le réel $e^2$ est strictement positif, donc ce logarithme est bien défini.

**Étape 2 — Utiliser la règle des puissances.**
Pour tout réel $t$ et tout entier $n$, $\ln(e^{nt})=n\ln(e^t)$. Ici $\ln(e^2)=2\ln e$, et comme $\ln e=1$, on obtient $\ln(e^2)=2\times1=2$.

**Étape 3 — Vérifier.**
Le point de la courbe d'abscisse $e^2$ est donc $(e^2\,;\,2)$. On contrôle avec $e\approx2{,}718$ : $e^2\approx7{,}389$ et $\ln(7{,}389)\approx2$.

> **Conclusion.** L'image de $e^2$ par $\ln$ est $\boxed{2}$.`,
    r`**Étape 1 — Appliquer la symétrie.**
La symétrie par rapport à la droite d'équation $y=x$ transforme un point $(a\,;\,b)$ en le point $(b\,;\,a)$ : elle échange abscisse et ordonnée. Le symétrique de $(0\,;\,1)$ est donc le point $(1\,;\,0)$.

**Étape 2 — Identifier l'abscisse.**
Le point symétrique est $(1\,;\,0)$, son abscisse vaut donc $1$. Ce point appartient bien à la courbe de $\ln$, car $\ln1=0$ : c'est cohérent avec la symétrie des courbes de $\exp$ et $\ln$.

**Étape 3 — Vérifier.**
Le point $(0\,;\,1)$ vérifie $e^0=1$, il est sur la courbe de $\exp$. Après échange des coordonnées, $(1\,;\,0)$ vérifie $\ln1=0$ et se trouve sur la courbe de $\ln$.

> **Conclusion.** L'abscisse du symétrique est $\boxed{1}$.`,
    r`**Étape 1 — Rappeler la limite en $0^+$.**
On a $\lim_{x\to0^+}\ln x=-\infty$. Quand $x$ s'approche de $0$ par valeurs positives, les points de la courbe s'éloignent indéfiniment vers le bas, en se rapprochant de l'axe des ordonnées.

**Étape 2 — Interpréter.**
La droite d'équation $x=0$, c'est-à-dire l'axe des ordonnées, est donc asymptote verticale à la courbe de $\ln$. La proposition B est correcte.

**Étape 3 — Éliminer les distracteurs.**
A est faux : il n'y a pas d'asymptote horizontale, car $\ln x\to+\infty$ quand $x\to+\infty$. C est faux : la courbe n'est même pas définie en $x=0$, donc la droite $x=0$ ne peut pas être tangente. D est faux : la courbe n'est pas symétrique par rapport à cet axe, elle est symétrique de celle de $\exp$ par rapport à la droite $y=x$.

> **Conclusion.** La bonne réponse est la proposition B : « une asymptote verticale. ».`,
    r`**Étape 1 — Tester la définition d'une symétrie.**
La symétrie par rapport à l'axe des abscisses transformerait un point $(x\,;\,\ln x)$ de la courbe en $(x\,;\,-\ln x)$. Pour que la courbe soit symétrique par rapport à cet axe, il faudrait que $(x\,;\,-\ln x)$ soit encore sur la courbe, c'est-à-dire que $-\ln x=\ln x$.

**Étape 2 — Chercher un contre-exemple.**
Prenons $x=e$ : le point $(e\,;\,1)$ est sur la courbe car $\ln e=1$. Son symétrique par rapport à l'axe des abscisses est $(e\,;\,-1)$. Or $\ln e=1\ne-1$, donc ce point n'est pas sur la courbe.

**Étape 3 — Conclure.**
La courbe n'est pas symétrique par rapport à l'axe des abscisses : la réponse est « non ». Elle est en réalité symétrique de la courbe de $\exp$ par rapport à la droite d'équation $y=x$.

> **Conclusion.** La courbe de $\ln$ n'est pas symétrique par rapport à l'axe des abscisses : la réponse est « non ».`,
    r`**Étape 1 — Justifier A.**
Comme $\lim_{x\to0^+}\ln x=-\infty$, la droite d'équation $x=0$ est asymptote verticale à la courbe : A est vraie.

**Étape 2 — Réfuter B et C.**
B est faux : $\lim_{x\to+\infty}\ln x=+\infty$, donc la droite $y=0$ n'est pas asymptote horizontale. C est faux : le point de coordonnées $(0\,;\,0)$ exigerait $\ln0=0$, or $\ln0$ n'existe pas, car $0$ n'est pas dans le domaine de $\ln$.

**Étape 3 — Justifier D.**
La fonction $\ln$ n'est définie que pour $x>0$. Tous les points de sa courbe ont donc une abscisse strictement positive : la courbe est entièrement contenue dans le demi-plan $x>0$. D est vraie.

> **Conclusion.** Les bonnes réponses sont les propositions A : « Elle admet l'axe des ordonnées comme asymptote verticale. » et D : « Elle est située entièrement dans le demi-plan $x>0$. ».`,
    r`**Étape 1 — Écrire l'abscisse comme une puissance de $e$.**
On a $\sqrt e=e^{1/2}$, qui est un réel strictement positif. Le point de la courbe d'abscisse $\sqrt e$ existe donc et son ordonnée vaut $\ln(\sqrt e)=\ln(e^{1/2})$.

**Étape 2 — Appliquer la règle des puissances.**
Pour tout réel $t$, $\ln(e^t)=t$. Avec $t=\frac12$, on obtient $\ln(\sqrt e)=\frac12=0{,}5$.

**Étape 3 — Vérifier.**
Le point correspondant est $(\sqrt e\,;\,0{,}5)$. Comme $\sqrt e\approx1{,}649>1$, son ordonnée doit être positive : c'est bien le cas, $0{,}5>0$.

> **Conclusion.** L'ordonnée cherchée vaut $\boxed{0.5}$.`,
    r`**Étape 1 — Traduire l'appartenance à l'axe des abscisses.**
Un point de l'axe des abscisses a une ordonnée nulle. Le point d'abscisse $x$ de la courbe de $\ln$ appartient donc à cet axe si et seulement si $\ln x=0$.

**Étape 2 — Résoudre l'équation.**
$\ln x=0$ équivaut à $\ln x=\ln1$, donc à $x=1$ par stricte croissance de $\ln$. Le point d'intersection est donc $(1\,;\,0)$.

**Étape 3 — Éliminer les distracteurs.**
$(0\,;\,0)$ et $(0\,;\,1)$ sont impossibles car $\ln0$ n'existe pas. Pour $(e\,;\,0)$, on aurait $\ln e=0$, or $\ln e=1$. Seule la proposition C convient.

> **Conclusion.** La bonne réponse est la proposition C : « $(1\,;\,0)$ ».`,
    r`**Étape 1 — Identifier l'ordonnée.**
Le point de la courbe d'abscisse $x=e^3$ a pour ordonnée $y=\ln(e^3)$. Le nombre $e^3$ est strictement positif, donc ce logarithme est bien défini.

**Étape 2 — Calculer.**
On sait que $\ln(e^t)=t$ pour tout réel $t$. Avec $t=3$, on obtient directement $\ln(e^3)=3$.

**Étape 3 — Vérifier avec la règle des puissances.**
On peut aussi écrire $\ln(e^3)=3\ln e=3\times1=3$. Le point obtenu est $(e^3\,;\,3)$. Son ordonnée est bien positive, ce qui est cohérent puisque $e^3>1$.

> **Conclusion.** L'ordonnée cherchée vaut $\boxed{3}$.`,
    r`**Étape 1 — Justifier A.**
Les fonctions $\ln$ et $\exp$ sont réciproques : leurs courbes dans un repère orthonormé sont symétriques par rapport à la droite d'équation $y=x$. A est vraie.

**Étape 2 — Justifier B et C.**
B : $\ln e=1$, donc le point $(e\,;\,1)$ appartient à la courbe de $f$ : B est vraie. C : $\lim_{x\to0^+}\ln x=-\infty$, donc la droite d'équation $x=0$ est asymptote verticale à la courbe : C est vraie.

**Étape 3 — Réfuter D.**
On a $\lim_{x\to+\infty}\ln x=+\infty$ et non une limite finie. La droite $y=0$ n'est donc pas asymptote horizontale à la courbe : D est fausse. (C'est la courbe de $\exp$ qui admet $y=0$ comme asymptote horizontale en $-\infty$.)

> **Conclusion.** Les bonnes réponses sont les propositions A : « La courbe de $f$ est symétrique de celle de $\exp$ par rapport à la droite $y=x$. », B : « La courbe de $f$ passe par le point $(e\,;\,1)$. » et C : « La courbe de $f$ admet la droite $x=0$ comme asymptote verticale. ».`,
    r`**Étape 1 — Déterminer le symétrique.**
La symétrie par rapport à la droite d'équation $y=x$ échange l'abscisse et l'ordonnée. Le symétrique du point $(2\,;\,e^2)$ est donc le point $(e^2\,;\,2)$.

**Étape 2 — Tester l'appartenance à la courbe de $\ln$.**
Le point $(e^2\,;\,2)$ appartient à la courbe de $\ln$ si et seulement si $\ln(e^2)=2$. Or, par la règle des puissances, $\ln(e^2)=2\ln e=2\times1=2$. L'égalité est vérifiée.

**Étape 3 — Conclure.**
Le symétrique appartient bien à la courbe de $\ln$ : la réponse est « oui ». On pouvait aussi remarquer directement que $(2\,;\,e^2)$ appartient à la courbe de $\exp$, puisque $e^2=e^2$, et invoquer la symétrie des deux courbes.

> **Conclusion.** Le symétrique de $(2\,;\,e^2)$ appartient à la courbe de $\ln$ : la réponse est « oui ».`,
    r`**Étape 1 — Écrire l'équation de l'abscisse.**
Le point de la courbe de $\ln$ dont l'ordonnée vaut $-\ln4$ a une abscisse $x>0$ telle que $\ln x=-\ln4$.

**Étape 2 — Résoudre.**
Or $-\ln4=\ln\frac14$. L'équation devient $\ln x=\ln\frac14$. Par stricte croissance de $\ln$, elle équivaut à $x=\frac14=0{,}25$.

**Étape 3 — Vérifier.**
Pour $x=\frac14$ : $\ln\frac14=\ln(4^{-1})=-\ln4$. Le point $(\frac14\,;\,-\ln4)$ est bien sur la courbe de $\ln$. Comme $\frac14$ est petit, son logarithme est négatif, ce qui est cohérent.

> **Conclusion.** L'abscisse cherchée vaut $\boxed{0.25}$.`,
    r`**Étape 1 — Rappeler la propriété de symétrie.**
Les fonctions $\ln$ et $\exp$ sont réciproques. Dans un repère orthonormé, la courbe de $\ln$ est la symétrique de la courbe de $\exp$ par rapport à la droite d'équation $y=x$.

**Étape 2 — Identifier la bonne proposition.**
C'est la proposition D qui énonce cette symétrie par rapport à la droite $y=x$. Un point $(x\,;\,y)$ de la courbe de $\exp$ donne le point $(y\,;\,x)$ sur celle de $\ln$.

**Étape 3 — Éliminer les distracteurs.**
La symétrie par rapport à l'axe des ordonnées, à l'origine ou à la droite $y=-x$ ne correspond pas à l'échange des coordonnées. Par exemple $(0\,;\,1)$, point de la courbe de $\exp$, devient $(1\,;\,0)$ sur la courbe de $\ln$, ce qui est bien la symétrie par rapport à $y=x$ uniquement.

> **Conclusion.** La bonne réponse est la proposition D : « Elles sont symétriques par rapport à la droite $y=x$. ».`,
    r`**Étape 1 — Calculer l'ordonnée.**
Le point $A$ de la courbe de $\ln$ d'abscisse $e^{-2}$ a pour ordonnée $y=\ln(e^{-2})$. Le nombre $e^{-2}$ est strictement positif, donc ce logarithme est défini.

**Étape 2 — Calculer.**
Pour tout réel $t$, $\ln(e^t)=t$. Avec $t=-2$, on obtient $y=-2$. On peut aussi écrire $\ln(e^{-2})=-2\ln e=-2$.

**Étape 3 — Vérifier.**
Le point est $(e^{-2}\,;\,-2)$. Comme $0<e^{-2}<1$, son abscisse est inférieure à $1$, donc son ordonnée doit être négative : c'est bien le cas. On a $e^{-2}\approx0{,}135$.

> **Conclusion.** L'ordonnée cherchée vaut $y=\boxed{-2}$.`,
    r`**Étape 1 — Justifier A et B.**
A : les fonctions $\ln$ et $\exp$ sont réciproques, donc leurs courbes sont symétriques par rapport à la droite d'équation $y=x$ : A est vraie. B : $\ln e=1$, donc $(e\,;\,1)$ appartient à la courbe de $\ln$ : B est vraie.

**Étape 2 — Justifier C.**
Le point $(1\,;\,e)$ appartient à la courbe de $\exp$ si et seulement si $e^1=e$, ce qui est vrai : C est vraie.

**Étape 3 — Réfuter D.**
La droite d'équation $x=0$ est une asymptote verticale à la courbe de $\ln$, pas à celle de $\exp$. La courbe de $\exp$ admet pour asymptote horizontale la droite d'équation $y=0$ en $-\infty$, car $\lim_{x\to-\infty}e^x=0$. D est fausse.

> **Conclusion.** Les bonnes réponses sont les propositions A : « $C$ et $C'$ sont symétriques par rapport à la droite d'équation $y=x$. », B : « Le point $(e\,;\,1)$ appartient à $C$. » et C : « Le point $(1\,;\,e)$ appartient à $C'$. ».`,
    r`**Étape 1 — Vérifier le domaine.**
La fonction $\ln$ est définie sur $]0\,;\,+\infty[$ uniquement : le réel $\ln x$ n'existe que lorsque $x>0$. Ici l'abscisse du point proposé est $x=-1$, qui est strictement négatif.

**Étape 2 — Conclure sur l'appartenance.**
Le nombre $\ln(-1)$ n'existe pas, donc le point de coordonnées $(-1\,;\,0)$ ne peut pas appartenir à la courbe de $\ln$. La réponse est « non ».

**Étape 3 — Remarque.**
La courbe de $\ln$ est entièrement située dans le demi-plan $x>0$. Le point $(-1\,;\,0)$ appartient en revanche à l'axe des abscisses, mais pas à la courbe du logarithme.

> **Conclusion.** Le point $(-1\,;\,0)$ n'appartient pas à la courbe de $\ln$ : la réponse est « non ».`,
    r`**Étape 1 — Justifier B.**
La fonction $\ln$ n'est définie que sur $]0\,;\,+\infty[$. Tout point $(x\,;\,\ln x)$ de sa courbe a donc une abscisse $x>0$ : la courbe est entièrement située à droite de l'axe des ordonnées. B est vraie.

**Étape 2 — Réfuter A.**
Le point $(0\,;\,1)$ serait sur la courbe si $\ln0=1$. Or $\ln0$ n'existe pas, puisque $0$ n'est pas dans le domaine de $\ln$. A est fausse.

**Étape 3 — Réfuter C et D.**
C : comme $\lim_{x\to+\infty}\ln x=+\infty$, la courbe n'a pas d'asymptote horizontale en $+\infty$. D : la courbe n'est pas symétrique par rapport à l'axe des abscisses ; avec $x=e$, $(e\,;\,1)$ est sur la courbe mais $(e\,;\,-1)$ n'y est pas. Seule B convient.

> **Conclusion.** La bonne réponse est la proposition B : « est entièrement située à droite de l'axe des ordonnées. ».`,
  ],
  "tle-logarithme-p3-s4": [
    r`**Étape 1 — Calculer l'ordonnée et le nombre dérivé en $1$.**
La courbe de $\ln$ passe par le point $(1\,;\,\ln1)$, c'est-à-dire $(1\,;\,0)$. La dérivée de $\ln$ est la fonction $x\mapsto\frac1x$, donc le nombre dérivé en $1$ vaut $\frac11=1$.

**Étape 2 — Écrire l'équation de la tangente.**
La tangente en $1$ a pour coefficient directeur $1$ et passe par $(1\,;\,0)$, donc son équation est $y=\ln1+\frac11(x-1)$, c'est-à-dire $y=x-1$.

**Étape 3 — Éliminer les distracteurs.**
$y=x$ passe par l'origine, mais la tangente en $1$ passe par $(1\,;\,0)$ : elle est décalée de $-1$. $y=x+1$ passe par $(1\,;\,2)$ et non par $(1\,;\,0)$. $y=1$ est horizontale, de pente $0$. Seule B convient.

> **Conclusion.** La bonne réponse est la proposition B : « $y=x-1$ ».`,
    r`**Étape 1 — Rappeler la dérivée de $\ln$.**
Pour tout réel $x>0$, la dérivée de $\ln$ est la fonction $x\mapsto\frac1x$. Le coefficient directeur de la tangente au point d'abscisse $1$ est donc le nombre dérivé en $1$.

**Étape 2 — Calculer ce nombre dérivé.**
On remplace $x$ par $1$ : $\frac11=1$. Le coefficient directeur cherché vaut donc $1$.

**Étape 3 — Interpréter.**
La tangente en $1$ a pour équation $y=\ln1+1\times(x-1)=x-1$. On retrouve le coefficient directeur $1$ devant $x$, ce qui confirme le résultat.

> **Conclusion.** Le coefficient directeur cherché vaut $\boxed{1}$.`,
    r`**Étape 1 — Déterminer l'équation de la tangente.**
La tangente à la courbe de $\ln$ au point d'abscisse $1$ a pour équation $y=x-1$. Pour le voir, on utilise $\ln1=0$ et $(\ln)'(1)=\frac11=1$.

**Étape 2 — Tester l'appartenance de l'origine.**
L'origine du repère est le point de coordonnées $(0\,;\,0)$. L'équation $y=x-1$ donne, pour $x=0$, $y=0-1=-1$. Le point $(0\,;\,-1)$ appartient à la tangente, mais pas le point $(0\,;\,0)$.

**Étape 3 — Conclure.**
La tangente en $1$ coupe l'axe des ordonnées en $-1$, et non en $0$ : elle ne passe pas par l'origine. La réponse est « non ». En revanche, la tangente en $e$, d'équation $y=\frac{x}{e}$, passe par l'origine.

> **Conclusion.** La tangente en $1$ ne passe pas par l'origine du repère : la réponse est « non ».`,
    r`**Étape 1 — Justifier A, B et C.**
A : la tangente en $1$ a pour équation $y=\ln1+\frac11(x-1)=x-1$ : A est vraie. B : son coefficient directeur est le nombre dérivé $(\ln)'(1)=\frac11=1$ : B est vraie. C : pour $x=1$, $y=1-1=0$, donc la tangente passe par $(1\,;\,0)$ : C est vraie (c'est le point de tangence).

**Étape 2 — Réfuter D.**
Une droite parallèle à l'axe des abscisses est horizontale, de coefficient directeur $0$. Ici le coefficient directeur vaut $1\ne0$ : la tangente n'est pas horizontale. D est fausse.

**Étape 3 — Vérifier.**
La tangente $y=x-1$ monte bien avec une pente de $45$ degrés dans un repère orthonormé, ce qui correspond à un coefficient directeur égal à $1$.

> **Conclusion.** Les bonnes réponses sont les propositions A : « a pour équation $y=x-1$. », B : « a pour coefficient directeur $1$. » et C : « passe par le point $(1\,;\,0)$. ».`,
    r`**Étape 1 — Identifier l'ordonnée à l'origine.**
L'ordonnée à l'origine d'une droite d'équation $y=mx+p$ est la valeur de $y$ pour $x=0$, c'est-à-dire le nombre $p$. Ici l'équation est $y=\frac{x}{e}$, soit $y=\frac1e x+0$.

**Étape 2 — Lire le résultat.**
En $x=0$, on obtient $y=\frac{0}{e}=0$. L'ordonnée à l'origine vaut donc $0$ : la tangente en $e$ passe par le point $(0\,;\,0)$, l'origine du repère.

**Étape 3 — Vérifier avec la formule générale.**
La tangente en $e$ a pour équation $y=\ln e+\frac1e(x-e)=1+\frac{x}{e}-1=\frac{x}{e}$. La constante $\ln e-1$ vaut $1-1=0$, ce qui confirme que la droite passe par l'origine.

> **Conclusion.** L'ordonnée à l'origine de la tangente en $e$ vaut $\boxed{0}$.`,
    r`**Étape 1 — Reconnaître la forme de l'équation.**
L'équation $y=\ln2+\frac{x-2}{2}$ s'écrit aussi $y=\ln2+\frac12(x-2)$. C'est la forme $y=f(a)+f'(a)(x-a)$ de la tangente en $a=2$ à la courbe de $f(x)=\ln x$.

**Étape 2 — Lire le coefficient directeur.**
Dans cette écriture, le coefficient directeur est le facteur $\frac12$ qui multiplie $(x-2)$. Il vaut donc $\frac12=0{,}5$.

**Étape 3 — Contrôler par la dérivée.**
Le coefficient directeur est aussi le nombre dérivé $f'(2)=\frac12=0{,}5$. Les deux lectures concordent : le coefficient directeur cherché est $0{,}5$.

> **Conclusion.** Le coefficient directeur cherché vaut $\boxed{0.5}$.`,
    r`**Étape 1 — Calculer les deux éléments nécessaires.**
Pour la tangente en $e$, il faut l'ordonnée du point de tangence et le nombre dérivé. On a $\ln e=1$ et $(\ln)'(e)=\frac1e$.

**Étape 2 — Écrire l'équation.**
La tangente a pour équation
$$y=1+\frac1e(x-e)=1+\frac{x}{e}-\frac{e}{e}=\frac{x}{e}.$$

**Étape 3 — Éliminer les distracteurs.**
B n'est pas une droite (c'est une hyperbole). C passe par $(e\,;\,0)$ et non par $(e\,;\,1)$. D a pour coefficient directeur $e$ au lieu de $\frac1e$. Seule A convient.

> **Conclusion.** La bonne réponse est la proposition A : « $y=\frac{x}{e}$ ».`,
    r`**Étape 1 — Déterminer l'équation de la tangente en $e$.**
On a $\ln e=1$ et $(\ln)'(e)=\frac1e$. La tangente en $e$ a donc pour équation $y=1+\frac1e(x-e)=\frac{x}{e}$.

**Étape 2 — Tester l'origine du repère.**
L'origine a pour coordonnées $(0\,;\,0)$. En remplaçant $x$ par $0$ dans $y=\frac{x}{e}$, on obtient $y=0$. Le point $(0\,;\,0)$ vérifie donc l'équation de la tangente.

**Étape 3 — Conclure.**
La tangente en $e$ passe par l'origine du repère : la réponse est « oui ». C'est une différence avec la tangente en $1$, d'équation $y=x-1$, qui coupe l'axe des ordonnées en $-1$.

> **Conclusion.** La tangente en $e$ passe par l'origine du repère : la réponse est « oui ».`,
    r`**Étape 1 — Justifier A et C.**
A : la tangente en $1$ a pour équation $y=x-1$, puisque $\ln1=0$ et $(\ln)'(1)=1$ : A est vraie. C : en $x=0$, cette équation donne $y=-1\ne0$, donc $T_1$ ne passe pas par l'origine : C est fausse.

**Étape 2 — Justifier B.**
La tangente en $e$ a pour équation $y=1+\frac1e(x-e)=\frac{x}{e}$, car $\ln e=1$ et $(\ln)'(e)=\frac1e$ : B est vraie.

**Étape 3 — Réfuter D.**
Le coefficient directeur de $T_1$ est $1$, celui de $T_e$ est $\frac1e\approx0{,}368$. Comme $1\ne\frac1e$, les deux droites ne sont pas parallèles : D est fausse.

> **Conclusion.** Les bonnes réponses sont les propositions A : « $T_1$ a pour équation $y=x-1$. » et B : « $T_e$ a pour équation $y=\frac{x}{e}$. ».`,
    r`**Étape 1 — Identifier $b$ comme l'ordonnée à l'origine.**
La tangente a pour équation $y=x-1$. Le point de cette droite d'abscisse $0$ a pour ordonnée $y=0-1=-1$.

**Étape 2 — Conclure.**
L'intersection avec l'axe des ordonnées est donc le point $(0\,;\,-1)$, et par suite $b=-1$.

**Étape 3 — Vérifier graphiquement.**
La tangente en $1$ passe par $(1\,;\,0)$ et a pour pente $1$. En reculant d'une unité vers la gauche (de $x=1$ à $x=0$), on descend d'une unité en ordonnée : on passe de $y=0$ à $y=-1$. C'est cohérent avec $b=-1$.

> **Conclusion.** L'ordonnée cherchée est $b=\boxed{-1}$.`,
    r`**Étape 1 — Traduire le parallélisme.**
Deux droites sont parallèles si et seulement si elles ont le même coefficient directeur. La droite d'équation $y=\frac{x}{4}$ a pour coefficient directeur $\frac14$. La tangente en $a$ doit donc vérifier $\frac1a=\frac14$.

**Étape 2 — Résoudre.**
Comme $a>0$, l'égalité $\frac1a=\frac14$ équivaut à $a=4$. La tangente au point d'abscisse $4$ est bien parallèle à la droite donnée.

**Étape 3 — Éliminer les distracteurs.**
$a=\frac14$ donnerait une pente $4$ ; $a=1$ une pente $1$ ; $a=e$ une pente $\frac1e$. Seule la valeur $a=4$ donne la pente $\frac14$.

> **Conclusion.** La bonne réponse est la proposition C : « $a=4$ ».`,
    r`**Étape 1 — Écrire la condition sur $a$.**
Le coefficient directeur de la tangente au point d'abscisse $a>0$ est $\frac1a$. On veut qu'il soit égal à $3$ : on résout donc $\frac1a=3$.

**Étape 2 — Résoudre l'équation.**
Comme $a>0$ et $3>0$, l'équation $\frac1a=3$ équivaut à $a=\frac13$. Cette valeur est bien strictement positive et appartient au domaine de $\ln$.

**Étape 3 — Vérifier.**
Pour $a=\frac13$, le nombre dérivé vaut $\frac{1}{1/3}=3$. La tangente en $\frac13$ a donc bien pour coefficient directeur $3$.

> **Conclusion.** L'abscisse cherchée est $a=\boxed{\frac{1}{3}}$.`,
    r`**Étape 1 — Justifier A.**
Pour $a=1$, la formule $y=\frac1a x+\ln a-1$ donne $y=x+\ln1-1=x-1$ : A est vraie.

**Étape 2 — Justifier B et réfuter C.**
Pour $a=e$, elle donne $y=\frac{x}{e}+\ln e-1=\frac{x}{e}+1-1=\frac{x}{e}$ : B est vraie. Cette tangente en $e$ passe par l'origine, mais ce n'est pas vrai pour toute valeur de $a$ : avec $a=1$, l'équation $y=x-1$ donne $y=-1$ en $x=0$. C est fausse.

**Étape 3 — Réfuter D.**
Le coefficient directeur est le facteur qui multiplie $x$, c'est-à-dire $\frac1a$, et non $\ln a$. D est fausse.

> **Conclusion.** Les bonnes réponses sont les propositions A : « Pour $a=1$, cette équation donne $y=x-1$. » et B : « Pour $a=e$, cette équation donne $y=\frac{x}{e}$. ».`,
    r`**Étape 1 — Lire le coefficient directeur.**
La tangente en $e$ a pour équation $y=\frac{x}{e}=\frac1e x$. Son coefficient directeur est donc $\frac1e$.

**Étape 2 — Comparer $\frac1e$ à $1$.**
On sait que $e\approx2{,}718>1$. En prenant les inverses, qui sont strictement positifs, on obtient $\frac1e<1$.

**Étape 3 — Conclure.**
Le coefficient directeur $\frac1e$ est bien strictement inférieur à $1$ : la réponse est « oui ». C'est cohérent avec la décroissance de la pente de la tangente : elle vaut $1$ en $x=1$ et $\frac1e$ en $x=e$.

> **Conclusion.** Le coefficient directeur de la tangente en $e$ est strictement inférieur à $1$ : la réponse est « oui ».`,
    r`**Étape 1 — Identifier les sommets du triangle.**
La tangente en $1$, d'équation $y=x-1$, coupe l'axe des abscisses en $x=1$ (point $(1\,;\,0)$) et l'axe des ordonnées en $y=-1$ (point $(0\,;\,-1)$). Avec l'origine $O(0\,;\,0)$, ces points forment un triangle rectangle en $O$.

**Étape 2 — Calculer l'aire.**
Les côtés de l'angle droit le long des axes mesurent $1$ (de $0$ à $1$ sur l'axe des abscisses) et $1$ (de $0$ à $-1$ sur l'axe des ordonnées). L'aire vaut donc $\frac12\times1\times1=\frac12=0{,}5$.

**Étape 3 — Vérifier.**
Le triangle a pour base $1$ et pour hauteur $1$, son aire est bien $\frac12$. Une aire étant positive, la valeur $0{,}5$ est cohérente.

> **Conclusion.** L'aire du triangle vaut $\boxed{0.5}$.`,
    r`**Étape 1 — Rappeler la formule de la tangente.**
Pour $a>0$, la tangente en $a$ à la courbe de $\ln$ a pour équation $y=\ln a+\frac1a(x-a)$, car $\ln'=\frac1x$ et le nombre dérivé en $a$ vaut $\frac1a$.

**Étape 2 — Développer et ordonner.**
$$y=\ln a+\frac1a x-\frac{a}{a}=\frac1a x+\ln a-1.$$

**Étape 3 — Éliminer les distracteurs.**
A utilise $a$ au lieu de $\frac1a$ comme pente ; B a un signe $+1$ au lieu de $-1$ ; C oublie la constante $-1$. Seule D correspond au développement correct.

> **Conclusion.** La bonne réponse est la proposition D : « $y=\frac1a x+\ln a-1$ ».`,
    r`**Étape 1 — Déterminer la tangente qui passe par l'origine.**
La tangente en $a>0$ a pour équation $y=\frac1a x+\ln a-1$. Elle passe par l'origine si $\ln a-1=0$, soit $\ln a=1$, donc $a=e$.

**Étape 2 — Calculer son coefficient directeur.**
Pour $a=e$, le coefficient directeur vaut $\frac1e$. Or $e^k=e^{-1}$ pour $k=-1$. On peut aussi écrire $\frac1e=e^{-1}$.

**Étape 3 — Vérifier.**
La tangente en $e$ est $y=\frac{x}{e}$, de pente $\frac1e=e^{-1}$. On lit bien $k=-1$ dans l'écriture $e^k$.

> **Conclusion.** L'exposant cherché est $k=\boxed{-1}$.`,
    r`**Étape 1 — Justifier B, C et D.**
B : la tangente en $e$ a pour équation $y=\frac{x}{e}$, qui passe par $(0\,;\,0)$ : B est vraie. C : la tangente en $1$ a pour équation $y=x-1$ : C est vraie. D : le coefficient directeur de $T_a$ est le nombre dérivé en $a$, soit $\frac1a$ : D est vraie.

**Étape 2 — Réfuter A.**
La tangente en $1$ a pour équation $y=x-1$. Pour $x=0$, on obtient $y=-1\ne0$ : elle ne passe pas par l'origine. A est fausse.

**Étape 3 — Conclure.**
Seules les affirmations B, C et D sont vraies.

> **Conclusion.** Les bonnes réponses sont les propositions B : « $T_e$ passe par l'origine du repère. », C : « $T_1$ a pour équation $y=x-1$. » et D : « Le coefficient directeur de $T_a$ est $\frac1a$. ».`,
    r`**Étape 1 — Caractériser les tangentes passant par l'origine.**
La tangente en $a>0$ a pour équation $y=\frac1a x+\ln a-1$. Elle passe par l'origine si et seulement si $\ln a-1=0$, c'est-à-dire $a=e$. Il n'y a donc qu'une seule tangente passant par l'origine, celle en $e$.

**Étape 2 — Regarder son coefficient directeur.**
Pour $a=e$, le coefficient directeur vaut $\frac1e$, qui est différent de $2$ (car $\frac1e\approx0{,}368$).

**Étape 3 — Conclure.**
Aucune tangente à la courbe de $\ln$ passant par l'origine n'a pour coefficient directeur $2$ : la réponse est « non ». La tangente de pente $2$ existe (elle est en $a=\frac12$), mais elle ne passe pas par l'origine.

> **Conclusion.** Il n'existe pas de tangente passant par l'origine et de coefficient directeur $2$ : la réponse est « non ».`,
    r`**Étape 1 — Écrire l'équation générale.**
La tangente en $a>0$ à la courbe de $\ln$ a pour équation $y=\frac1a x+\ln a-1$.

**Étape 2 — Imposer le passage par l'origine.**
Le point $(0\,;\,0)$ appartient à cette droite si et seulement si $0=\frac1a\times0+\ln a-1$, c'est-à-dire $\ln a-1=0$, soit $\ln a=1$.

**Étape 3 — Résoudre et éliminer.**
Par stricte croissance de $\ln$, $\ln a=1=\ln e$ équivaut à $a=e$. Les valeurs $a=1$ et $a=\frac1e$ ne conviennent pas : pour $a=1$, la tangente $y=x-1$ ne passe pas par l'origine. La proposition B est correcte.

> **Conclusion.** La bonne réponse est la proposition B : « $a=e$ ».`,
  ],
  "tle-logarithme-p3-s5": [
    r`**Étape 1 — Calculer la dérivée seconde.**
Pour $x>0$, $(\ln x)'=\frac1x$, puis $(\ln x)''=\left(\frac1x\right)'=-\frac{1}{x^2}$.

**Étape 2 — Étudier son signe.**
Pour tout $x>0$, $x^2>0$, donc $-\frac{1}{x^2}<0$. La dérivée seconde de $\ln$ est strictement négative sur $]0\,;\,+\infty[$ : la fonction $\ln$ est strictement concave sur cet intervalle.

**Étape 3 — Éliminer les distracteurs.**
Une fonction affine a une dérivée seconde nulle, ce qui n'est pas le cas ici. La concavité est stricte, donc $\ln$ n'est ni convexe ni affine. Seule la proposition B convient.

> **Conclusion.** La bonne réponse est la proposition B : « strictement concave. ».`,
    r`**Étape 1 — Dériver deux fois.**
Pour $x>0$, on a $(\ln x)'=\frac1x$. En dérivant une seconde fois : $(\ln x)''=\left(x^{-1}\right)'=-x^{-2}=-\frac{1}{x^2}$.

**Étape 2 — Évaluer en $x=1$.**
On remplace $x$ par $1$ : $(\ln)''(1)=-\frac{1}{1^2}=-1$.

**Étape 3 — Interpréter.**
La dérivée seconde est négative en $1$, ce qui est cohérent avec la stricte concavité de $\ln$ sur $]0\,;\,+\infty[$. La valeur $-1$ est bien l'opposé de $1^2$ au dénominateur.

> **Conclusion.** $(\ln)''(1)=\boxed{-1}$.`,
    r`**Étape 1 — Calculer la dérivée seconde.**
Pour $x>0$, on a $(\ln x)'=\frac1x$, puis $(\ln x)''=\left(\frac1x\right)'=-\frac{1}{x^2}$.

**Étape 2 — Étudier le signe.**
Comme $x>0$, on a $x^2>0$, donc $-\frac{1}{x^2}<0$ pour tout $x\in]0\,;\,+\infty[$. La dérivée seconde est strictement négative sur tout l'intervalle.

**Étape 3 — Conclure.**
La réponse est « oui ». Cette stricte négativité de la dérivée seconde équivaut à la stricte concavité de la fonction $\ln$ sur $]0\,;\,+\infty[$.

> **Conclusion.** La dérivée seconde de $\ln$ est strictement négative sur $]0\,;\,+\infty[$ : la réponse est « oui ».`,
    r`**Étape 1 — Justifier A et B.**
La dérivée de $\ln$ est $x\mapsto\frac1x$ sur $]0\,;\,+\infty[$. En dérivant ce résultat : $(\ln)''(x)=\left(\frac1x\right)'=-\frac{1}{x^2}$. A et B sont vraies.

**Étape 2 — Justifier C.**
Pour tout $x>0$, $(\ln)''(x)=-\frac{1}{x^2}<0$. La dérivée seconde étant strictement négative, $\ln$ est strictement concave sur $]0\,;\,+\infty[$ : C est vraie.

**Étape 3 — Réfuter D.**
Une fonction concave a sa courbe en dessous de chacune de ses tangentes, et non au-dessus. Par exemple la tangente en $1$ est $y=x-1$, et $\ln2\approx0{,}693<1=2-1$ : la courbe est bien en dessous. D est fausse.

> **Conclusion.** Les bonnes réponses sont les propositions A : « Sa dérivée est $x\mapsto\frac1x$. », B : « Sa dérivée seconde est $x\mapsto-\frac{1}{x^2}$. » et C : « Elle est strictement concave. ».`,
    r`**Étape 1 — Exprimer la dérivée seconde.**
Pour tout réel $x>0$, $(\ln x)'=\frac1x$, donc $(\ln x)''=-\frac{1}{x^2}$.

**Étape 2 — Évaluer en $x=2$.**
En remplaçant $x$ par $2$ : $(\ln)''(2)=-\frac{1}{2^2}=-\frac14=-0{,}25$.

**Étape 3 — Vérifier.**
La dérivée seconde est négative, comme pour tout $x>0$ : la fonction $\ln$ est strictement concave. La valeur $-0{,}25$ est cohérente avec ce signe.

> **Conclusion.** $(\ln)''(2)=\boxed{-0.25}$.`,
    r`**Étape 1 — Remplacer $x$ par $1$.**
On a $g(x)=x-1-\ln x$. En $x=1$ : $g(1)=1-1-\ln1$.

**Étape 2 — Calculer.**
Comme $\ln1=0$, on obtient $g(1)=0-0=0$.

**Étape 3 — Interpréter.**
La valeur $g(1)=0$ signifie que $\ln1=1-1$ : en $x=1$, l'inégalité $\ln x\le x-1$ est une égalité. En effet, la tangente en $1$ à la courbe de $\ln$ est la droite $y=x-1$, qui touche la courbe au point $(1\,;\,0)$.

> **Conclusion.** $g(1)=\boxed{0}$.`,
    r`**Étape 1 — Utiliser la concavité de $\ln$.**
La fonction $\ln$ est strictement concave sur $]0\,;\,+\infty[$, car sa dérivée seconde $-\frac{1}{x^2}$ est strictement négative. Sa courbe est donc située en dessous de chacune de ses tangentes.

**Étape 2 — Appliquer à la tangente en $1$.**
La tangente en $1$ a pour équation $y=\ln1+\frac11(x-1)=x-1$. La courbe étant en dessous de cette tangente, on a pour tout $x>0$ : $\ln x\le x-1$.

**Étape 3 — Éliminer les distracteurs.**
B est l'inégalité inverse, fausse dès que $x\ne1$ (par exemple $\ln2\approx0{,}693<1$). C et D sont fausses : en $x=2$, $\ln2\approx0{,}693$ alors que $1-2=-1$ et $1-2$ n'est pas un majorant de $\ln2$ ; de plus $\ln x\ge1-x$ échoue pour $x=\frac12$. Seule A convient.

> **Conclusion.** La bonne réponse est la proposition A : « $\ln x\le x-1$ ».`,
    r`**Étape 1 — Rappeler la concavité.**
La fonction $\ln$ est strictement concave sur $]0\,;\,+\infty[$, puisque sa dérivée seconde $-\frac{1}{x^2}$ est strictement négative.

**Étape 2 — Interpréter géométriquement.**
Pour une fonction concave, la courbe est située au-dessus de chacune de ses cordes : pour tous points $A$ et $B$ de la courbe, l'arc de courbe entre $A$ et $B$ est au-dessus du segment $[AB]$.

**Étape 3 — Conclure et vérifier.**
La réponse est « oui ». Par exemple, la corde entre $(1\,;\,0)$ et $(e\,;\,1)$ a pour équation $y=\frac{x-1}{e-1}$ ; pour $x=2$, elle vaut $\frac{1}{e-1}\approx0{,}582$, inférieure à $\ln2\approx0{,}693$.

> **Conclusion.** La courbe de $\ln$ est située au-dessus de chacune de ses cordes : la réponse est « oui ».`,
    r`**Étape 1 — Justifier A et B.**
A : la stricte concavité de $\ln$ donne $\ln x\le x-1$ pour tout $x>0$ (tangente en $1$). B : l'égalité $\ln x=x-1$ n'a lieu qu'au point de tangence, soit $x=1$ : B est vraie.

**Étape 2 — Justifier C.**
La fonction $\ln$ étant strictement concave, sa courbe est en dessous de chacune de ses tangentes : C est vraie.

**Étape 3 — Réfuter D.**
Une fonction convexe a sa courbe au-dessus de ses tangentes. Or ici la courbe est en dessous, donc $\ln$ est concave et non convexe. D est fausse.

> **Conclusion.** Les bonnes réponses sont les propositions A : « Pour tout $x>0$, $\ln x\le x-1$. », B : « L'égalité $\ln x=x-1$ a lieu si et seulement si $x=1$. » et C : « La courbe de $f$ est en dessous de chacune de ses tangentes. ».`,
    r`**Étape 1 — Relier l'égalité au point de tangence.**
La tangente en $1$ à la courbe de $\ln$ a pour équation $y=x-1$. La stricte concavité de $\ln$ garantit que la courbe est strictement en dessous de cette tangente pour tout $x\ne1$.

**Étape 2 — Identifier le point d'égalité.**
L'égalité $\ln x=x-1$ correspond au point de contact de la courbe et de sa tangente, c'est-à-dire au point de tangence d'abscisse $1$.

**Étape 3 — Vérifier.**
Pour $x=1$, $\ln1=0$ et $1-1=0$ : l'égalité est vérifiée. Pour tout autre $x>0$, elle est stricte : par exemple $\ln2\approx0{,}693<1$. Le réel cherché est donc $1$.

> **Conclusion.** Le réel d'égalité est $x=\boxed{1}$.`,
    r`**Étape 1 — Utiliser la tangente en $e$.**
La fonction $\ln$ est strictement concave : sa courbe est en dessous de chacune de ses tangentes. La tangente en $e$ a pour équation $y=\ln e+\frac1e(x-e)=1+\frac{x}{e}-1=\frac{x}{e}$.

**Étape 2 — En déduire l'inégalité.**
On a donc $\ln x\le\frac{x}{e}$ pour tout $x>0$, avec égalité au point de tangence $x=e$. L'inégalité est vraie sur tout $]0\,;\,+\infty[$, pas seulement sur une partie.

**Étape 3 — Éliminer les distracteurs.**
A et B restreignent à tort le domaine de validité ; C est fausse car en $x=1$, $\ln1=0\le\frac1e$. Seule la proposition C convient.

> **Conclusion.** La bonne réponse est la proposition C : « pour tout réel $x>0$, avec égalité en $x=e$. ».`,
    r`**Étape 1 — Traduire la condition.**
On cherche l'abscisse $x$ d'un point de la tangente d'ordonnée $5$. L'équation de la tangente est $y=x-1$, on résout donc $x-1=5$.

**Étape 2 — Résoudre.**
$x-1=5$ donne $x=6$. Le point de la tangente de coordonnées $(6\,;\,5)$ convient.

**Étape 3 — Interpréter.**
La tangente en $1$ monte avec une pente $1$ : partir de $(1\,;\,0)$ et ajouter $5$ en ordonnée impose d'ajouter $5$ en abscisse, d'où $x=1+5=6$. La courbe de $\ln$ est elle-même en dessous : $\ln6<5$.

> **Conclusion.** L'abscisse cherchée est $x=\boxed{6}$.`,
    r`**Étape 1 — Justifier A et B.**
A : la courbe d'une fonction concave est en dessous de chacune de ses tangentes, donc la tangente en $a$ est au-dessus de la courbe : A est vraie. B : la concavité signifie aussi que l'arc de courbe est au-dessus de chaque corde : B est vraie.

**Étape 2 — Justifier C.**
La tangente en $1$ est $y=x-1$ ; la courbe étant en dessous, $\ln x\le x-1$ pour tout $x>0$ : C est vraie.

**Étape 3 — Réfuter D.**
La tangente en $e$ est $y=\frac{x}{e}$, et la courbe est en dessous : on a $\ln x\le\frac{x}{e}$, et non l'inverse. Par exemple, en $x=2$, $\ln2\approx0{,}693$ alors que $\frac2e\approx0{,}736$, donc $\ln2<\frac2e$ : l'inégalité $\ln x\ge\frac{x}{e}$ est fausse. D est fausse.

> **Conclusion.** Les bonnes réponses sont les propositions A : « Pour tout $a>0$, la tangente en $a$ est au-dessus de la courbe. », B : « La courbe est au-dessus de toutes ses cordes. » et C : « Pour tout $x>0$, $\ln x\le x-1$. ».`,
    r`**Étape 1 — Rappeler la concavité.**
La fonction $\ln$ est strictement concave sur $]0\,;\,+\infty[$, car $(\ln)''(x)=-\frac{1}{x^2}<0$.

**Étape 2 — Interpréter pour la tangente en $e$.**
La courbe d'une fonction concave est située en dessous de chacune de ses tangentes. La droite d'équation $y=\frac{x}{e}$ est la tangente en $e$, donc la courbe est en dessous de cette droite sur tout $]0\,;\,+\infty[$.

**Étape 3 — Conclure.**
La tangente en $e$ est bien située au-dessus de la courbe pour tout $x>0$ : la réponse est « oui ». On l'écrit $\ln x\le\frac{x}{e}$, avec égalité en $x=e$.

> **Conclusion.** La tangente en $e$ est située au-dessus de la courbe de $\ln$ pour tout $x>0$ : la réponse est « oui ».`,
    r`**Étape 1 — Calculer $g(1)$.**
On a $g(x)=\ln x-(x-1)$. En $x=1$ : $g(1)=\ln1-(1-1)=0-0=0$.

**Étape 2 — Justifier que c'est le maximum.**
La stricte concavité de $\ln$ donne $\ln x\le x-1$ pour tout $x>0$, soit $g(x)\le0=g(1)$. La valeur $0$ est donc bien le maximum de $g$, atteint en $x=1$.

**Étape 3 — Vérifier.**
Pour $x=2$, $g(2)=\ln2-1\approx-0{,}307<0$ ; pour $x=\frac12$, $g(\frac12)=-\ln2+\frac12\approx-0{,}193<0$. Le maximum vaut bien $0$.

> **Conclusion.** Le maximum de $g$ vaut $\boxed{0}$.`,
    r`**Étape 1 — Utiliser la tangente en $e$.**
La fonction $\ln$ est strictement concave. Sa courbe est donc située en dessous de la tangente en $e$, qui a pour équation $y=1+\frac1e(x-e)=\frac{x}{e}$. On obtient $\ln x\le\frac{x}{e}$ pour tout $x>0$.

**Étape 2 — Préciser le cas d'égalité.**
L'égalité a lieu au point de tangence, c'est-à-dire pour $x=e$ : on a bien $\ln e=1=\frac{e}{e}$. Pour tout $x\ne e$, l'inégalité est stricte.

**Étape 3 — Éliminer les distracteurs.**
A et B restreignent à tort le domaine : l'inégalité vaut pour tout $x>0$. C est fausse : en $x=1$, $\ln1=0\le\frac1e$. Seule D est correcte.

> **Conclusion.** La bonne réponse est la proposition D : « vraie pour tout $x>0$, avec égalité en $x=e$. ».`,
    r`**Étape 1 — Calculer chaque terme du membre de droite.**
On a $\lambda=\frac12$, donc $1-\lambda=\frac12$. De plus $\ln a=\ln1=0$ et $\ln b=\ln(e^4)=4$.

**Étape 2 — Effectuer le calcul.**
$$\lambda\ln a+(1-\lambda)\ln b=\frac12\times0+\frac12\times4=2.$$

**Étape 3 — Vérifier.**
Le membre de gauche vaut $\ln\left(\frac{1+e^4}{2}\right)$, qui est bien supérieur ou égal à $2$ par concavité de $\ln$. Le membre de droite vaut donc $2$.

> **Conclusion.** Le membre de droite vaut $\boxed{2}$.`,
    r`**Étape 1 — Justifier A.**
La fonction $\ln$ est concave, ce qui se traduit par l'inégalité de concavité : pour tous $a,b>0$ et tout $\lambda\in[0\,;\,1]$, $\ln(\lambda a+(1-\lambda)b)\ge\lambda\ln a+(1-\lambda)\ln b$. A est vraie.

**Étape 2 — Justifier B et C.**
B : la courbe de $\ln$ est en dessous de chacune de ses tangentes, donc la tangente en $e$ est au-dessus de la courbe : B est vraie. C : la courbe est au-dessus de chacune de ses cordes, donc la corde joignant les points d'abscisses $1$ et $e$ est en dessous de la courbe : C est vraie.

**Étape 3 — Réfuter D.**
La stricte concavité de $\ln$ (dérivée seconde négative) exclut la convexité. D est fausse.

> **Conclusion.** Les bonnes réponses sont les propositions A : « Pour tous $a,b>0$ et tout $\lambda\in[0\,;\,1]$, $\ln(\lambda a+(1-\lambda)b)\ge\lambda\ln a+(1-\lambda)\ln b$. », B : « La tangente en $e$ est au-dessus de la courbe. » et C : « La corde joignant les points d'abscisses $1$ et $e$ est en dessous de la courbe. ».`,
    r`**Étape 1 — Utiliser l'inégalité de la tangente en $1$.**
La fonction $\ln$ est strictement concave : pour tout $x>0$, $\ln x\le x-1$, c'est-à-dire $\ln x-(x-1)\le0$.

**Étape 2 — Étudier le cas d'égalité.**
L'égalité correspond au point de contact de la courbe avec sa tangente en $1$, donc à $x=1$. Pour tout $x\ne1$, l'inégalité est stricte, comme le montre la position de la courbe strictement en dessous de la tangente.

**Étape 3 — Conclure.**
Il n'existe donc aucun réel $x\ne1$ tel que $\ln x=x-1$ : la réponse est « non ». Par exemple, en $x=e$, $\ln e=1$ alors que $e-1\approx1{,}718$.

> **Conclusion.** Il n'existe aucun réel $x\ne1$ tel que $\ln x=x-1$ : la réponse est « non ».`,
    r`**Étape 1 — Utiliser la tangente en $1$.**
La tangente à la courbe de $\ln$ au point d'abscisse $1$ a pour équation $y=\ln1+\frac11(x-1)=x-1$. La stricte concavité de $\ln$ signifie que la courbe est en dessous de cette tangente, donc $\ln x\le x-1$ pour tout $x>0$.

**Étape 2 — Identifier le cas d'égalité.**
L'égalité a lieu exactement au point de tangence, c'est-à-dire pour $x=1$ : on a $\ln1=0=1-1$. Pour tout autre $x>0$, la courbe est strictement en dessous de la tangente, donc l'inégalité est stricte.

**Étape 3 — Éliminer les distracteurs.**
En $x=e$, $\ln e=1\ne e-1$, donc B et D sont fausses. L'égalité n'a pas lieu pour tout $x>0$ (par exemple $\ln2<1$), donc C est fausse. Seule A convient.

> **Conclusion.** La bonne réponse est la proposition A : « uniquement en $x=1$. ».`,
  ],
  "tle-logarithme-p3-s6": [
    r`**Étape 1 — Utiliser la valeur approchée de $\ln10$.**
Le point de la courbe de $\ln$ d'abscisse $10$ a pour ordonnée $\ln10$. Or on sait que $\ln10\approx2{,}303$ (car $10=e^{\ln10}$ et $e^{2{,}303}\approx10$).

**Étape 2 — Identifier la bonne proposition.**
L'ordonnée approchée est donc $2{,}303$. La proposition B est correcte ; la valeur $0{,}693$ correspond à $\ln2$, $1$ à $\ln e$ et $10$ est l'abscisse, pas l'ordonnée.

**Étape 3 — Vérifier la cohérence.**
Comme $10>e\approx2{,}718$, on doit avoir $\ln10>\ln e=1$. La valeur $2{,}303$ est bien supérieure à $1$ et reste assez petite : la courbe monte lentement.

> **Conclusion.** La bonne réponse est la proposition B : « $2{,}303$ ».`,
    r`**Étape 1 — Utiliser la définition du logarithme.**
L'image de $e$ par la fonction $\ln$ est le nombre $\ln e$. Or, par définition, $\ln e$ est l'exposant $t$ tel que $e^t=e$.

**Étape 2 — Calculer.**
Comme $e^1=e$, on obtient $\ln e=1$. Le point correspondant de la courbe est donc $(e\,;\,1)$.

**Étape 3 — Vérifier.**
Ce point est l'un des points remarquables de la courbe de $\ln$ : il est le symétrique du point $(1\,;\,e)$ de la courbe de $\exp$ par rapport à la droite $y=x$, puisque $e^1=e$.

> **Conclusion.** L'image de $e$ par $\ln$ vaut $\boxed{1}$.`,
    r`**Étape 1 — Calculer l'ordonnée exacte.**
Le point de la courbe de $\ln$ d'abscisse $10$ a pour ordonnée $\ln10$. Or on sait que $\ln10\approx2{,}303$.

**Étape 2 — Comparer avec l'ordonnée proposée.**
L'ordonnée proposée est $2{,}3$. On a $\ln10\approx2{,}303$, qui est très proche de $2{,}3$ : l'écart est d'environ $0{,}003$, ce qui est négligeable à l'échelle du graphique.

**Étape 3 — Conclure.**
Le point $(10\,;\,2{,}3)$ appartient donc approximativement à la courbe de $\ln$ : la réponse est « oui ». On peut le contrôler : $e^{2{,}3}\approx9{,}974\approx10$.

> **Conclusion.** Le point $(10\,;\,2{,}3)$ appartient approximativement à la courbe de $\ln$ : la réponse est « oui ».`,
    r`**Étape 1 — Justifier A et B.**
A : $\ln1=0$ car $e^0=1$ : A est vraie. B : $\ln e=1$ car $e^1=e$ : B est vraie.

**Étape 2 — Justifier D.**
Pour tout réel $t$, $\ln(e^t)=t$. Avec $t=2$, on obtient $\ln(e^2)=2$ : D est vraie.

**Étape 3 — Réfuter C.**
$\ln10\approx2{,}303$, et non $1$. En fait, $1=\ln e$ et $e\approx2{,}718\ne10$. La proposition C est donc fausse.

> **Conclusion.** Les bonnes réponses sont les propositions A : « $\ln 1=0$ », B : « $\ln e=1$ » et D : « $\ln(e^2)=2$ ».`,
    r`**Étape 1 — Utiliser la règle de l'inverse.**
Pour tout réel $b>0$, $\ln\frac1b=-\ln b$. En prenant $b=e$, on obtient $\ln\frac1e=-\ln e$.

**Étape 2 — Calculer.**
Comme $\ln e=1$, il vient $\ln\frac1e=-1$.

**Étape 3 — Vérifier autrement.**
On peut aussi écrire $\frac1e=e^{-1}$, donc $\ln\frac1e=\ln(e^{-1})=-1$. Les deux méthodes donnent bien le même résultat. Le point correspondant est $(\frac1e\,;\,-1)$, avec $\frac1e\approx0{,}368$.

> **Conclusion.** $\ln\frac1e=\boxed{-1}$.`,
    r`**Étape 1 — Identifier l'ordonnée.**
Le point de la courbe d'abscisse $e^4$ a pour ordonnée $y=\ln(e^4)$. Le nombre $e^4$ est strictement positif, donc ce logarithme est bien défini.

**Étape 2 — Calculer.**
Pour tout réel $t$, $\ln(e^t)=t$. Avec $t=4$, on obtient $y=4$. On peut aussi écrire $\ln(e^4)=4\ln e=4\times1=4$.

**Étape 3 — Vérifier.**
Le point obtenu est $(e^4\,;\,4)$. Comme $e^4>1$, son ordonnée doit être positive : c'est bien le cas. Numériquement, $e^4\approx54{,}6$ et $\ln(54{,}6)\approx4$.

> **Conclusion.** L'ordonnée cherchée vaut $y=\boxed{4}$.`,
    r`**Étape 1 — Utiliser la valeur approchée de $\ln2$.**
Le point de la courbe de $\ln$ d'abscisse $2$ a pour ordonnée $\ln2$. Or on sait que $\ln2\approx0{,}693$.

**Étape 2 — Identifier la proposition correcte.**
L'ordonnée approchée est $0{,}693$, ce qui correspond à la proposition A. La valeur $2{,}303$ est $\ln10$, la valeur $1$ est $\ln e$, et $0{,}301$ est une valeur proche de $\log_{10}2$, qui n'est pas le logarithme népérien.

**Étape 3 — Vérifier.**
Comme $1<2<e$, la stricte croissance de $\ln$ donne $0<\ln2<1$ : la valeur $0{,}693$ est bien cohérente.

> **Conclusion.** La bonne réponse est la proposition A : « $0{,}693$ ».`,
    r`**Étape 1 — Rappeler la valeur approchée de $\ln2$.**
L'ordonnée du point de la courbe de $\ln$ d'abscisse $2$ est $\ln2$, dont la valeur approchée est $0{,}693$.

**Étape 2 — Comparer à $0{,}5$.**
On a $0{,}693>0{,}5$. L'ordonnée est donc bien supérieure à $0{,}5$.

**Étape 3 — Conclure et vérifier.**
La réponse est « oui ». On peut le contrôler par la stricte croissance de $\ln$ : $\ln2>\ln\sqrt e=\frac12$ car $2>\sqrt e\approx1{,}649$. Le point $(2\,;\,0{,}693)$ est bien au-dessus de la droite d'ordonnée $0{,}5$.

> **Conclusion.** L'ordonnée du point d'abscisse $2$ est supérieure à $0{,}5$ : la réponse est « oui ».`,
    r`**Étape 1 — Justifier A et B.**
A : $\ln1=0$, donc le point $(1\,;\,0)$ est sur la courbe : A est vraie. B : $\ln e=1$, donc le point $(e\,;\,1)$ est sur la courbe : B est vraie.

**Étape 2 — Justifier C.**
On sait que $\ln2\approx0{,}693$. Le point $(2\,;\,0{,}693)$ appartient donc approximativement à la courbe : C est vraie.

**Étape 3 — Réfuter D.**
Le point de la courbe d'abscisse $10$ a pour ordonnée $\ln10\approx2{,}303$, et non $1$. D est fausse. (Le point $(10\,;\,1)$ n'est pas sur la courbe, puisque $\ln10>1$.)

> **Conclusion.** Les bonnes réponses sont les propositions A : « La courbe passe par le point $(1\,;\,0)$. », B : « La courbe passe par le point $(e\,;\,1)$. » et C : « La courbe passe par le point $(2\,;\,0{,}693)$ environ. ».`,
    r`**Étape 1 — Se ramener à un encadrement.**
Il s'agit de donner une valeur approchée de $\ln2$. On sait que $2<e$, donc $\ln2<1$, et que $\ln2>0$. On admet la valeur de référence $\ln2\approx0{,}693\,147$.

**Étape 2 — Arrondir à $10^{-3}$.**
À $10^{-3}$ près, on regarde la quatrième décimale : $\ln2\approx0{,}693147$, donc $\ln2\approx0{,}693$.

**Étape 3 — Vérifier.**
On contrôle que $e^{0{,}693}\approx1{,}9998\approx2$, ce qui est cohérent avec $\ln2\approx0{,}693$. La valeur $0{,}693$ est donc bien l'arrondi demandé.

> **Conclusion.** Une valeur approchée de $\ln2$ à $10^{-3}$ près est $\boxed{0.693}$.`,
    r`**Étape 1 — Calculer l'accroissement exact.**
L'ordonnée passe de $\ln1$ à $\ln2$. L'augmentation est donc $\ln2-\ln1=\ln2-0=\ln2$.

**Étape 2 — Utiliser la valeur approchée.**
On sait que $\ln2\approx0{,}693$. L'ordonnée augmente donc d'environ $0{,}693$ entre $x=1$ et $x=2$.

**Étape 3 — Éliminer les distracteurs.**
$0{,}301$ ne correspond pas au logarithme népérien de $2$ ; $1$ est $\ln e$ ; $2{,}303$ est $\ln10$. Seule la proposition C convient.

> **Conclusion.** La bonne réponse est la proposition C : « $0{,}693$ ».`,
    r`**Étape 1 — Écrire $1\,000$ comme une puissance de dix.**
On a $1\,000=10^3$, qui est un réel strictement positif. La règle des puissances du logarithme donne donc $\ln1\,000=\ln(10^3)=3\ln10$.

**Étape 2 — Identifier $k$.**
En comparant avec l'écriture $k\ln10$, on lit $k=3$.

**Étape 3 — Vérifier.**
Numériquement, $\ln1\,000\approx6{,}908$ et $3\ln10\approx3\times2{,}303=6{,}909$ : les deux valeurs coïncident à la précision des arrondis. Le coefficient est bien $k=3$.

> **Conclusion.** Le coefficient cherché est $k=\boxed{3}$.`,
    r`**Étape 1 — Justifier A.**
On sait que $\ln1=0$ et $\ln e=1$ : A est vraie.

**Étape 2 — Justifier B et C.**
B : entre $x=1$ et $x=2$, l'accroissement est $\ln2-\ln1=\ln2\approx0{,}69$ : B est vraie. C : entre $x=10$ et $x=20$, l'accroissement est $\ln20-\ln10=\ln\frac{20}{10}=\ln2\approx0{,}69$ : C est vraie.

**Étape 3 — Réfuter D.**
Entre $x=1$ et $x=10$, l'accroissement est $\ln10-\ln1=\ln10\approx2{,}303$, et non $0{,}69$. D est fausse.

> **Conclusion.** Les bonnes réponses sont les propositions A : « $\ln 1=0$ et $\ln e=1$. », B : « Entre $x=1$ et $x=2$, $\ln x$ augmente d'environ $0{,}69$. » et C : « Entre $x=10$ et $x=20$, $\ln x$ augmente d'environ $0{,}69$. ».`,
    r`**Étape 1 — Traduire l'énoncé en égalité.**
On passe de l'ordonnée $\ln2$ à l'ordonnée $\ln20=\ln2+\ln10$. Ajouter $\ln10$ à l'ordonnée correspond bien à une multiplication de l'abscisse par $10$.

**Étape 2 — Vérifier le calcul.**
En effet, $\ln20=\ln(2\times10)=\ln2+\ln10$. L'abscisse passe de $2$ à $20$, c'est-à-dire qu'elle est multipliée par $10$.

**Étape 3 — Conclure.**
La réponse est « oui ». Plus généralement, pour tout $x>0$, $\ln(10x)=\ln x+\ln10$ : multiplier l'abscisse par $10$ ajoute toujours la même quantité $\ln10\approx2{,}303$ à l'ordonnée.

> **Conclusion.** Multiplier l'abscisse par $10$ fait passer de $\ln2$ à $\ln20$ : la réponse est « oui ».`,
    r`**Étape 1 — Traduire chaque multiplication par $2$.**
Multiplier l'abscisse $x$ par $2$ remplace $\ln x$ par $\ln(2x)=\ln x+\ln2$. Chaque multiplication par $2$ augmente donc l'ordonnée de $\ln2\approx0{,}693$.

**Étape 2 — Encadrer l'objectif.**
Après $n$ multiplications par $2$, l'ordonnée a augmenté de $n\ln2$. On cherche le plus petit entier $n$ tel que $n\ln2>5$, soit $n>\frac{5}{0{,}693}\approx7{,}21$.

**Étape 3 — Vérifier.**
Pour $n=7$ : $7\ln2\approx4{,}85<5$. Pour $n=8$ : $8\ln2\approx5{,}54>5$. Le plus petit nombre de multiplications est donc $8$.

> **Conclusion.** Le plus petit nombre de multiplications est $\boxed{8}$.`,
    r`**Étape 1 — Traduire l'augmentation de l'ordonnée.**
Augmenter $\ln x$ de $10$ signifie remplacer $\ln x$ par $\ln x+10$. Il faut trouver le facteur $F$ tel que $\ln(Fx)=\ln x+10$.

**Étape 2 — Utiliser la règle du produit.**
On a $\ln(Fx)=\ln F+\ln x$. Il faut donc $\ln F=10$, ce qui équivaut à $F=e^{10}$. Numériquement, $e^{10}\approx22\,026$, soit environ $22\,000$.

**Étape 3 — Éliminer les distracteurs.**
$10$, $e$ ou $10e$ ne vérifient pas $\ln F=10$ : par exemple $\ln10\approx2{,}303\ne10$. Seule la proposition D convient.

> **Conclusion.** La bonne réponse est la proposition D : « $e^{10}\approx22\,000$ ».`,
    r`**Étape 1 — Traduire l'augmentation de l'ordonnée.**
Augmenter $\ln x$ de $\ln10$ revient à remplacer $\ln x$ par $\ln x+\ln10$. Or, par la règle du produit, $\ln x+\ln10=\ln(10x)$.

**Étape 2 — Identifier le facteur.**
La quantité ajoutée est $\ln F$ avec $F=10$. On a donc $e^{\ln10}=10$ : le facteur multiplicatif cherché est $F=10$.

**Étape 3 — Vérifier.**
Pour tout $x>0$, $\ln(10x)=\ln x+\ln10$. Multiplier l'abscisse par $10$ augmente bien l'ordonnée de $\ln10\approx2{,}303$. Le facteur est donc $10$.

> **Conclusion.** Le facteur multiplicatif cherché est $F=\boxed{10}$.`,
    r`**Étape 1 — Justifier A et B.**
A : par la règle du produit, $\ln(2x)=\ln2+\ln x=\ln x+\ln2$ : A est vraie. B : $\ln(10x)=\ln x+\ln10$, donc passer de $x$ à $10x$ ajoute toujours $\ln10\approx2{,}303$ à l'ordonnée : B est vraie.

**Étape 2 — Justifier C.**
De $x=10$ à $x=20$, l'accroissement est $\ln20-\ln10=\ln\frac{20}{10}=\ln2\approx0{,}693$ : C est vraie.

**Étape 3 — Réfuter D.**
De $x=1$ à $x=10$, l'accroissement est $\ln10-\ln1=\ln10\approx2{,}303$, et non $\ln2\approx0{,}693$. D est fausse.

> **Conclusion.** Les bonnes réponses sont les propositions A : « $\ln(2x)=\ln x+\ln 2$ pour tout $x>0$. », B : « Passer de $x$ à $10x$ augmente l'ordonnée de $\ln 10\approx2{,}303$, quel que soit $x>0$. » et C : « Passer de $x=10$ à $x=20$ augmente l'ordonnée de $\ln 2\approx0{,}693$. ».`,
    r`**Étape 1 — Résoudre l'équation.**
L'équation $\ln x=10$ est définie pour $x>0$. Par définition du logarithme, elle équivaut à $x=e^{10}$.

**Étape 2 — Vérifier.**
En remplaçant $x$ par $e^{10}$ : $\ln(e^{10})=10$. L'abscisse vérifiant $\ln x=10$ est donc bien $e^{10}\approx22\,026$.

**Étape 3 — Conclure.**
La réponse est « oui ». Cela illustre la lenteur de la croissance du logarithme : pour que l'ordonnée atteigne $10$, il faut une abscisse d'environ $22\,000$.

> **Conclusion.** L'abscisse vérifiant $\ln x=10$ est bien $e^{10}$ : la réponse est « oui ».`,
    r`**Étape 1 — Justifier A.**
Pour tout $x>0$, $\ln(e^{10}x)=\ln(e^{10})+\ln x=10+\ln x$. Multiplier $x$ par $e^{10}$ ajoute donc $10$ à $\ln x$ : A est vraie.

**Étape 2 — Réfuter B et C.**
B : multiplier $x$ par $10$ ajoute $\ln10\approx2{,}303$, et non $10$. C : multiplier $x$ par $e^{10}$ ajoute $10$ à $\ln x$, cela ne multiplie pas $\ln x$ par $10$ (vérification : pour $x=1$, $\ln(e^{10})=10$ alors que $10\ln1=0$).

**Étape 3 — Réfuter D.**
Ajouter $10$ à $x$ ne revient pas à ajouter $10$ à $\ln x$ : $\ln(x+10)\ne\ln x+\ln10$. Par exemple pour $x=1$, $\ln11\approx2{,}398$ alors que $\ln1+10=10$.

> **Conclusion.** La bonne réponse est la proposition A : « Multiplier $x$ par $e^{10}$ ajoute $10$ à $\ln x$. ».`,
  ],
  "tle-logarithme-p4-s0": [
    r`**Étape 1 — Identifier le théorème.**
Le théorème des croissances comparées donne, pour tout réel $\alpha>0$ : $\lim_{x\to+\infty}\frac{\ln x}{x^\alpha}=0$.

**Étape 2 — Appliquer avec $\alpha=2$.**
Ici $x^2=x^\alpha$ avec $\alpha=2>0$. On obtient donc $\lim_{x\to+\infty}\frac{\ln x}{x^2}=0$.

**Étape 3 — Conclure.**
La limite cherchée est $0$. On peut vérifier la cohérence : en $+\infty$, $x^2$ croît beaucoup plus vite que $\ln x$, donc le quotient s'écrase vers $0$.

> **Conclusion.** La valeur cherchée est $\boxed{0}$.`,
    r`**Étape 1 — Énoncer le point 1 du théorème.**
Pour tout réel $\alpha>0$, la puissance $x^\alpha$ croît plus vite que $\ln x$ en $+\infty$. Le quotient $\frac{\ln x}{x^\alpha}$ tend donc vers $0$.

**Étape 2 — Identifier la proposition.**
La limite est $0$, ce qui correspond à la proposition B. Les propositions A, C et D donnent une limite infinie ou égale à $1$, ce qui est faux.

**Étape 3 — Conclure.**
La bonne réponse est la proposition B.

> **Conclusion.** La bonne réponse est la proposition B : « $\lim_{x\to+\infty}\frac{\ln x}{x^\alpha}=0$ ».`,
    r`**Étape 1 — Reconnaître un cas particulier.**
Le point 1 du théorème s'applique pour tout réel $\alpha>0$. En prenant $\alpha=1$, on obtient $\lim_{x\to+\infty}\frac{\ln x}{x^\alpha}=\lim_{x\to+\infty}\frac{\ln x}{x}=0$.

**Étape 2 — Vérifier la cohérence.**
En $+\infty$, $\ln x$ croît vers $+\infty$, mais beaucoup moins vite que $x$. Le quotient tend bien vers $0$, et non vers $+\infty$.

**Étape 3 — Conclure.**
L'égalité proposée est vraie. La réponse est positive.

> **Conclusion.** La réponse est « oui » : on a bien $\lim_{x\to+\infty}\frac{\ln x}{x}=0$.`,
    r`**Étape 1 — Identifier le point 2 du théorème.**
Pour tout réel $\alpha>0$, on a $\lim_{x\to0^+}x^\alpha\ln x=0$. C'est une forme indéterminée $0\times(-\infty)$ que le théorème permet de lever.

**Étape 2 — Appliquer avec $\alpha=1$.**
En prenant $\alpha=1$, on obtient $x^\alpha\ln x=x\ln x$. Ainsi $\lim_{x\to0^+}x\ln x=0$.

**Étape 3 — Conclure.**
La limite cherchée est $0$.

> **Conclusion.** La valeur cherchée est $\boxed{0}$.`,
    r`**Étape 1 — Énoncer le point 2 du théorème.**
Pour tout réel $\alpha>0$, on a $\lim_{x\to0^+}x^\alpha\ln x=0$. La puissance $x^\alpha$ tend vers $0$ assez vite pour l'emporter sur $\ln x$, qui tend vers $-\infty$.

**Étape 2 — Identifier la proposition.**
La limite est $0$, ce qui correspond à la proposition C. Les limites $+\infty$ et $-\infty$ sont fausses, de même que $1$.

**Étape 3 — Conclure.**
La bonne réponse est la proposition C.

> **Conclusion.** La bonne réponse est la proposition C : « $\lim_{x\to0^+}x^\alpha\ln x=0$ ».`,
    r`**Étape 1 — Identifier le point 3 du théorème.**
Pour tout entier $n\ge1$, on a $\lim_{x\to+\infty}\frac{(\ln x)^n}{x}=0$. Ici le logarithme est élevé à une puissance, mais $x$ croît encore plus vite.

**Étape 2 — Appliquer avec $n=3$.**
En prenant $n=3$, on obtient directement $\lim_{x\to+\infty}\frac{(\ln x)^3}{x}=0$.

**Étape 3 — Conclure.**
La limite cherchée est $0$.

> **Conclusion.** La valeur cherchée est $\boxed{0}$.`,
    r`**Étape 1 — Énoncer le point 3.**
Pour tout entier $n\ge1$, $\lim_{x\to+\infty}\frac{(\ln x)^n}{x}=0$. Une puissance du logarithme reste négligeable devant $x$ en $+\infty$.

**Étape 2 — Identifier la proposition.**
La limite est $0$, ce qui correspond à la proposition D. Les valeurs $+\infty$, $-\infty$ et $1$ ne conviennent pas.

**Étape 3 — Conclure.**
La bonne réponse est la proposition D.

> **Conclusion.** La bonne réponse est la proposition D : « $\lim_{x\to+\infty}\frac{(\ln x)^n}{x}=0$ ».`,
    r`**Étape 1 — Utiliser le point 2.**
Pour tout réel $\alpha>0$, $\lim_{x\to0^+}x^\alpha\ln x=0$. On choisit ici $\alpha=3$, car $x^3\ln x$ est exactement de la forme $x^\alpha\ln x$.

**Étape 2 — Vérifier l'hypothèse.**
On a bien $3>0$, donc le théorème s'applique : $\lim_{x\to0^+}x^3\ln x=0$.

**Étape 3 — Conclure.**
L'égalité proposée est vraie. La réponse est positive.

> **Conclusion.** La réponse est « oui » : on a bien $\lim_{x\to0^+}x^3\ln x=0$.`,
    r`**Étape 1 — Vérifier A et B.**
A est vraie : c'est le point 1 avec $\alpha=3$. B est vraie : c'est le point 2 avec $\alpha=2$.

**Étape 2 — Vérifier C et réfuter D.**
C est vraie : c'est le point 3 avec $n=4$. D est fausse : par le point 4, $\frac{x}{\ln x}$ tend vers $+\infty$ et non vers $0$.

**Étape 3 — Conclure.**
Les limites A, B et C valent $0$, la limite D vaut $+\infty$.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $\lim_{x\to+\infty}\frac{\ln x}{x^3}=0$ », la proposition B : « $\lim_{x\to0^+}x^2\ln x=0$ » et la proposition C : « $\lim_{x\to+\infty}\frac{(\ln x)^4}{x}=0$ ».`,
    r`**Étape 1 — Utiliser le point 4 du théorème.**
Le théorème affirme que $\lim_{x\to+\infty}\frac{x}{\ln x}=+\infty$. En $+\infty$, le numérateur $x$ croît beaucoup plus vite que le dénominateur $\ln x$.

**Étape 2 — Identifier la proposition.**
La limite est $+\infty$, ce qui correspond à la proposition A. Les valeurs $0$, $1$ et $-\infty$ sont incorrectes.

**Étape 3 — Conclure.**
La bonne réponse est la proposition A.

> **Conclusion.** La bonne réponse est la proposition A : « $+\infty$ ».`,
    r`**Étape 1 — Utiliser la limite de référence.**
On sait que $\lim_{x\to+\infty}\frac{\ln x}{x}=0$. La quantité $\frac{\ln x}{x}$ devient donc arbitrairement petite quand $x$ tend vers $+\infty$.

**Étape 2 — Additionner la constante.**
Par somme des limites, $\lim_{x\to+\infty}\left(3+\frac{\ln x}{x}\right)=3+0=3$. Il n'y a ici aucune forme indéterminée.

**Étape 3 — Conclure.**
La limite cherchée est $3$.

> **Conclusion.** La valeur cherchée est $\boxed{3}$.`,
    r`**Étape 1 — Étudier les limites de chaque terme.**
Quand $x\to0^+$, on a $\ln x\to-\infty$ et $x\to0^+$. Le quotient $\frac{\ln x}{x}$ est donc le quotient d'un nombre négatif très grand en valeur absolue par un nombre positif très petit.

**Étape 2 — Conclure sur le signe.**
Le quotient tend vers $-\infty$, ce qui correspond à la proposition C. Il ne faut pas le confondre avec la limite en $+\infty$, qui vaut $0$.

**Étape 3 — Conclure.**
La bonne réponse est la proposition C.

> **Conclusion.** La bonne réponse est la proposition C : « $-\infty$ ».`,
    r`**Étape 1 — Distinguer les deux bornes.**
La limite $\frac{\ln x}{x}\to0$ concerne $x\to+\infty$. Ici, on étudie $x\to0^+$.

**Étape 2 — Calculer la limite en $0^+$.**
Quand $x\to0^+$, $\ln x\to-\infty$ et $x\to0^+$, donc le quotient $\frac{\ln x}{x}$ tend vers $-\infty$, et non vers $0$.

**Étape 3 — Conclure.**
L'égalité proposée est fausse. La réponse est négative.

> **Conclusion.** La réponse est « non » : on a $\lim_{x\to0^+}\frac{\ln x}{x}=-\infty$ et non $0$.`,
    r`**Étape 1 — Vérifier A.**
A est vraie : c'est le point 1 avec $\alpha=\frac12$, car $\sqrt x=x^{\frac12}$.

**Étape 2 — Réfuter B et vérifier C, D.**
B est fausse : par le point 2, $x^2\ln x\to0$ et non $+\infty$. C est vraie : c'est le point 4. D est vraie : en $0^+$, $\ln x\to-\infty$ et $x\to0^+$, donc le quotient tend vers $-\infty$.

**Étape 3 — Conclure.**
Les affirmations A, C et D sont vraies, B est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $\lim_{x\to+\infty}\frac{\ln x}{\sqrt x}=0$ », la proposition C : « $\lim_{x\to+\infty}\frac{x}{\ln x}=+\infty$ » et la proposition D : « $\lim_{x\to0^+}\frac{\ln x}{x}=-\infty$ ».`,
    r`**Étape 1 — Utiliser la limite de référence.**
On sait que $\lim_{x\to+\infty}\frac{\ln x}{x}=0$. Par conséquent, $\frac{\ln x}{x}$ peut être rendu aussi proche de $0$ que l'on veut.

**Étape 2 — Calculer la limite de l'expression.**
Par différence des limites, $\lim_{x\to+\infty}\left(5-\frac{\ln x}{x}\right)=5-0=5$.

**Étape 3 — Conclure.**
La limite cherchée est $5$.

> **Conclusion.** La valeur cherchée est $\boxed{5}$.`,
    r`**Étape 1 — Décomposer le quotient.**
Pour $x>0$, on peut séparer les termes : $\frac{x+\ln x}{x}=\frac{x}{x}+\frac{\ln x}{x}=1+\frac{\ln x}{x}$.

**Étape 2 — Passer à la limite.**
Quand $x\to+\infty$, $\frac{\ln x}{x}\to0$ par le point 1 avec $\alpha=1$. Donc $1+\frac{\ln x}{x}\to1$.

**Étape 3 — Conclure.**
La limite cherchée est $1$. On peut vérifier que pour $x>1$, le quotient $\frac{x+\ln x}{x}$ est supérieur à $1$ et s'en rapproche lorsque $x$ devient grand.

> **Conclusion.** La valeur cherchée est $\boxed{1}$.`,
    r`**Étape 1 — Factoriser par $x$.**
Pour $x>0$, on écrit $x-\ln x=x\left(1-\frac{\ln x}{x}\right)$.

**Étape 2 — Étudier chaque facteur.**
Quand $x\to+\infty$, $x\to+\infty$ et $\frac{\ln x}{x}\to0$, donc $1-\frac{\ln x}{x}\to1$. Le produit d'une quantité qui tend vers $+\infty$ par une quantité qui tend vers $1$ tend vers $+\infty$.

**Étape 3 — Identifier la proposition.**
La limite est $+\infty$, ce qui correspond à la proposition B. C'est cohérent : $x$ l'emporte sur $\ln x$.

> **Conclusion.** La bonne réponse est la proposition B : « $+\infty$ ».`,
    r`**Étape 1 — Utiliser le point 3.**
Pour $x>1$, on a $\frac{(\ln x)^2}{x}\to0$ quand $x\to+\infty$ par le point 3 avec $n=2$. De plus, ce quotient est strictement positif.

**Étape 2 — Prendre l'inverse.**
L'inverse d'une quantité strictement positive qui tend vers $0$ tend vers $+\infty$. Ainsi $\frac{x}{(\ln x)^2}\to+\infty$.

**Étape 3 — Conclure.**
La limite proposée est bien $+\infty$. La réponse est positive.

> **Conclusion.** La réponse est « oui » : on a $\lim_{x\to+\infty}\frac{x}{(\ln x)^2}=+\infty$.`,
    r`**Étape 1 — Réfuter A.**
A est fausse : $x-\ln x=x\left(1-\frac{\ln x}{x}\right)$ avec $x\to+\infty$ et $1-\frac{\ln x}{x}\to1$, donc la limite est $+\infty$ et non $-\infty$.

**Étape 2 — Vérifier B, C et D.**
B est vraie : $\frac{x+\ln x}{x}=1+\frac{\ln x}{x}\to1$. C est vraie : $x\to+\infty$ et $\frac{\ln x}{x}\to0$, donc la somme tend vers $+\infty$. D est vraie : pour $x>0$, $0\le\frac{\ln x}{x^2+1}\le\frac{\ln x}{x^2}\to0$, donc par gendarmes la limite est $0$.

**Étape 3 — Conclure.**
Les affirmations B, C et D sont vraies, A est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition B : « $\lim_{x\to+\infty}\frac{x+\ln x}{x}=1$ », la proposition C : « $\lim_{x\to+\infty}\left(x+\frac{\ln x}{x}\right)=+\infty$ » et la proposition D : « $\lim_{x\to+\infty}\frac{\ln x}{x^2+1}=0$ ».`,
    r`**Étape 1 — Décomposer le quotient.**
Pour $x>0$, on écrit $\frac{2x+\ln x}{x}=\frac{2x}{x}+\frac{\ln x}{x}=2+\frac{\ln x}{x}$.

**Étape 2 — Passer à la limite.**
Quand $x\to+\infty$, $\frac{\ln x}{x}\to0$ d'après le point 1 avec $\alpha=1$. Donc $2+\frac{\ln x}{x}\to2$.

**Étape 3 — Conclure.**
La limite cherchée est $2$. On peut vérifier que le terme $\frac{\ln x}{x}$ devient négligeable devant la constante $2$ lorsque $x$ tend vers $+\infty$.

> **Conclusion.** La valeur cherchée est $\boxed{2}$.`,
  ],
  "tle-logarithme-p4-s1": [
    r`**Étape 1 — Rappeler le lemme fondamental.**
Pour tout réel $t>0$, on a $\ln t\le t-1$, avec égalité si et seulement si $t=1$.

**Étape 2 — Identifier le cas d'égalité.**
L'égalité $\ln t=t-1$ est donc obtenue exactement pour $t=1$. On peut vérifier directement que $\ln 1=0$ et $1-1=0$.

**Étape 3 — Conclure.**
Le réel cherché est $1$. On peut vérifier que pour $t=e$, $\ln e=1$ tandis que $e-1\approx1{,}718$, donc l'inégalité est stricte ailleurs qu'en $t=1$.

> **Conclusion.** La valeur cherchée est $\boxed{1}$.`,
    r`**Étape 1 — Énoncer le lemme fondamental.**
La fonction $\ln$ est concave : sa courbe est située en dessous de chacune de ses tangentes. La tangente au point d'abscisse $1$ a pour équation $y=x-1$.

**Étape 2 — En déduire l'inégalité.**
On obtient donc $\ln t\le t-1$ pour tout réel $t>0$, avec égalité au point de contact $t=1$.

**Étape 3 — Identifier la proposition.**
Cette inégalité correspond à la proposition A. Les propositions B, C et D sont fausses, par exemple pour $t=e$ ou $t=2$.

> **Conclusion.** La bonne réponse est la proposition A : « $\ln t\le t-1$ ».`,
    r`**Étape 1 — Appliquer le lemme en $t=2$.**
Le réel $t=2$ est strictement positif, donc le lemme fondamental s'applique : $\ln 2\le 2-1$.

**Étape 2 — Vérifier numériquement.**
On a $2-1=1$ et $\ln 2\approx0{,}693$. On a bien $0{,}693\le1$, ce qui confirme l'inégalité. Comme $2\ne1$, l'inégalité est même stricte.

**Étape 3 — Conclure.**
L'inégalité proposée est vraie. La réponse est positive.

> **Conclusion.** La réponse est « oui » : on a bien $\ln 2\le 2-1$.`,
    r`**Étape 1 — Remplacer $t$ par $1$.**
L'expression $\ln t-t+1$ devient, pour $t=1$, $\ln 1-1+1$.

**Étape 2 — Calculer.**
On sait que $\ln 1=0$. Ainsi $\ln 1-1+1=0-1+1=0$. Ce résultat correspond au cas d'égalité du lemme fondamental.

**Étape 3 — Conclure.**
La valeur cherchée est $0$. On peut vérifier directement que $\ln 1=0$ et que $1-1+1=1$, donc la différence vaut bien $0$.

> **Conclusion.** La valeur cherchée est $\boxed{0}$.`,
    r`**Étape 1 — Utiliser le lemme fondamental.**
Pour tout $t>0$, le lemme affirme que $\ln t\le t-1$, avec égalité si et seulement si $t=1$.

**Étape 2 — Identifier la proposition.**
Le cas d'égalité est donc $t=1$, ce qui correspond à la proposition B. Les valeurs $0$, $e$ et $e^{-1}$ ne conviennent pas : $0$ sort du domaine et, pour $t=e$, $\ln e=1<e-1$.

**Étape 3 — Conclure.**
La bonne réponse est la proposition B.

> **Conclusion.** La bonne réponse est la proposition B : « $t=1$ ».`,
    r`**Étape 1 — Examiner $t=1$.**
Pour $t=1$, le lemme donne l'égalité $\ln 1=1-1=0$. L'inégalité stricte n'est donc pas vérifiée pour $t=1$.

**Étape 2 — Examiner $t=2$.**
Pour $t=2$, on a $\ln 2\approx0{,}693$ et $t-1=1$. Comme $0{,}693<1$, on a bien $\ln 2<2-1$. Le premier entier $t\ge1$ qui convient est donc $2$.

**Étape 3 — Conclure.**
Le plus petit entier cherché est $2$.

> **Conclusion.** La valeur cherchée est $\boxed{2}$.`,
    r`**Étape 1 — Appliquer le lemme à $\sqrt x$.**
Pour $x\ge1$, on a $\sqrt x\ge1>0$. Le lemme donne $\ln\sqrt x\le\sqrt x-1$. En multipliant par $2$, on obtient $2\ln\sqrt x\le2(\sqrt x-1)$.

**Étape 2 — Reconnaître $\ln x$.**
Comme $\ln x=2\ln\sqrt x$ et que $\ln x\ge0$ pour $x\ge1$, on a $0\le\ln x\le2(\sqrt x-1)$.

**Étape 3 — Identifier la proposition.**
Cette double inégalité correspond à la proposition C. Les autres propositions sont contredites par $x=4$ ou $x$ grand.

> **Conclusion.** La bonne réponse est la proposition C : « $0\le\ln x\le 2(\sqrt x-1)$ ».`,
    r`**Étape 1 — Se placer dans les hypothèses.**
Soit $x\ge1$. Alors $\sqrt x\ge1>0$, donc le lemme fondamental s'applique à $t=\sqrt x$ : $\ln\sqrt x\le\sqrt x-1$.

**Étape 2 — En déduire la majoration.**
On a $\ln x=2\ln\sqrt x\le2(\sqrt x-1)$. L'inégalité demandée est donc vraie pour tout $x\ge1$. L'égalité a lieu seulement en $x=1$.

**Étape 3 — Conclure.**
La réponse est positive.

> **Conclusion.** La réponse est « oui » : pour tout $x\ge1$, on a $\ln x\le 2(\sqrt x-1)$.`,
    r`**Étape 1 — Vérifier A et B.**
A est vraie : c'est l'énoncé du lemme fondamental pour $t>0$. B est vraie : le lemme précise que l'égalité a lieu si et seulement si $t=1$.

**Étape 2 — Vérifier C et réfuter D.**
C est vraie : pour $x\ge1$, $0\le\ln x\le2(\sqrt x-1)$, et en divisant par $x>0$ on obtient l'encadrement annoncé. D est fausse : le lemme donne l'inégalité contraire, et pour $t=2$, $\ln 2\approx0{,}693<1=t-1$.

**Étape 3 — Conclure.**
Les affirmations A, B et C sont vraies, D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « pour tout $t>0$, $\ln t\le t-1$ », la proposition B : « il y a égalité dans $\ln t\le t-1$ si et seulement si $t=1$ » et la proposition C : « pour tout $x\ge1$, $0\le\frac{\ln x}{x}\le\frac{2}{\sqrt x}$ ».`,
    r`**Étape 1 — Établir l'encadrement.**
Pour $x\ge1$, on a $\ln x=2\ln\sqrt x\le2(\sqrt x-1)\le2\sqrt x$. En divisant par $x>0$ et en sachant que $\ln x\ge0$, on obtient $0\le\frac{\ln x}{x}\le\frac{2}{\sqrt x}$.

**Étape 2 — Identifier la proposition.**
L'encadrement utilisé est donc entre $0$ et $\frac{2}{\sqrt x}$, ce qui correspond à la proposition B.

**Étape 3 — Conclure.**
La bonne réponse est la proposition B.

> **Conclusion.** La bonne réponse est la proposition B : « $0$ et $\frac{2}{\sqrt x}$ ».`,
    r`**Étape 1 — Reconnaître une limite usuelle.**
Quand $x$ tend vers $+\infty$, $\sqrt x$ tend vers $+\infty$. Son inverse $\frac{1}{\sqrt x}$ tend donc vers $0$.

**Étape 2 — Multiplier par $2$.**
Par produit avec la constante $2$, on obtient $\lim_{x\to+\infty}\frac{2}{\sqrt x}=2\times0=0$. C'est cette limite qui permet d'appliquer le théorème des gendarmes dans la démonstration.

**Étape 3 — Conclure.**
La limite cherchée est $0$.

> **Conclusion.** La valeur cherchée est $\boxed{0}$.`,
    r`**Étape 1 — Se ramener à une puissance.**
Pour $x\ge1$, on a $\sqrt x=x^{\frac12}$, donc $x=(\sqrt x)^2$. En appliquant la propriété $\ln(a^2)=2\ln a$ avec $a=\sqrt x>0$, on obtient $\ln x=2\ln\sqrt x$.

**Étape 2 — Identifier la proposition.**
La propriété utilisée est donc $\ln(a^2)=2\ln a$ pour $a>0$, ce qui correspond à la proposition A. Les autres propositions confondent carré et double ou ajoutent $2$.

**Étape 3 — Conclure.**
La bonne réponse est la proposition A.

> **Conclusion.** La bonne réponse est la proposition A : « $\ln(a^2)=2\ln a$ pour $a>0$ ».`,
    r`**Étape 1 — Calculer les deux membres.**
Pour $t=e$, on a $\ln t=\ln e=1$. Par ailleurs, $t-1=e-1\approx1{,}718$.

**Étape 2 — Comparer.**
On a $1<e-1$, donc l'inégalité $\ln t\le t-1$ est stricte en $t=e$. Le lemme précise que l'égalité n'a lieu que pour $t=1$, et $e\ne1$.

**Étape 3 — Conclure.**
Il n'y a pas égalité en $t=e$. La réponse est négative.

> **Conclusion.** La réponse est « non » : pour $t=e$, on a $\ln e=1<e-1$, donc l'inégalité est stricte.`,
    r`**Étape 1 — Vérifier A et B.**
A est vraie : pour $x\ge1$, $\ln x=\ln((\sqrt x)^2)=2\ln\sqrt x$. B est vraie : $\sqrt x\ge1>0$, donc le lemme appliqué à $t=\sqrt x$ donne $\ln\sqrt x\le\sqrt x-1$.

**Étape 2 — Vérifier C et réfuter D.**
C est vraie : en multipliant B par $2$, $\ln x\le2(\sqrt x-1)\le2\sqrt x$, puis en divisant par $x$ on obtient l'encadrement. D est fausse : $\frac{2}{\sqrt x}\to0$ en $+\infty$ et non $2$.

**Étape 3 — Conclure.**
Les affirmations A, B et C sont vraies, D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « pour $x\ge1$, on a $\ln x=2\ln\sqrt x$ », la proposition B : « le lemme appliqué à $t=\sqrt x$ donne $\ln\sqrt x\le\sqrt x-1$ » et la proposition C : « on en déduit $0\le\frac{\ln x}{x}\le\frac{2}{\sqrt x}$ ».`,
    r`**Étape 1 — Appliquer le théorème des gendarmes.**
Pour $x\ge1$, on a l'encadrement $0\le\frac{\ln x}{x}\le\frac{2}{\sqrt x}$. Or $\lim_{x\to+\infty}0=0$ et $\lim_{x\to+\infty}\frac{2}{\sqrt x}=0$.

**Étape 2 — Conclure sur la limite.**
Par le théorème des gendarmes, on obtient $\lim_{x\to+\infty}\frac{\ln x}{x}=0$. La courbe de $\ln$ croît donc beaucoup moins vite que la droite d'équation $y=x$.

**Étape 3 — Conclure.**
La limite cherchée est $0$.

> **Conclusion.** La valeur cherchée est $\boxed{0}$.`,
    r`**Étape 1 — Utiliser la croissance comparée.**
Le théorème des croissances comparées donne, pour tout réel $\alpha>0$, $\lim_{x\to+\infty}\frac{\ln x}{x^\alpha}=0$. Ici $\sqrt x=x^{\frac12}$, donc $\alpha=\frac12>0$.

**Étape 2 — Appliquer le résultat.**
On obtient directement $\lim_{x\to+\infty}\frac{\ln x}{\sqrt x}=0$. On peut aussi écrire $\frac{\ln x}{\sqrt x}=\frac{\ln x}{x^{1/2}}$ pour faire apparaître la puissance.

**Étape 3 — Conclure.**
La limite cherchée est $0$.

> **Conclusion.** La valeur cherchée est $\boxed{0}$.`,
    r`**Étape 1 — Reprendre l'encadrement de la démonstration.**
Pour $x\ge1$, on a montré que $0\le\frac{\ln x}{x}\le\frac{2}{\sqrt x}$. Le membre de droite est donc un majorant de $\frac{\ln x}{x}$.

**Étape 2 — Identifier la proposition.**
Le majorant obtenu est $\frac{2}{\sqrt x}$, ce qui correspond à la proposition B. Le majorant $\frac{2}{x}$ serait plus petit que $\frac{\ln x}{x}$ pour $x$ grand, et $\sqrt x$ n'est pas un majorant pertinent.

**Étape 3 — Conclure.**
La bonne réponse est la proposition B.

> **Conclusion.** La bonne réponse est la proposition B : « $\frac{2}{\sqrt x}$ ».`,
    r`**Étape 1 — Rappeler le domaine du lemme.**
Le lemme fondamental s'applique aux réels $t>0$, car la fonction $\ln$ est définie sur $]0;+\infty[$.

**Étape 2 — Examiner $t=-2$.**
Le réel $-2$ est strictement négatif, donc $\ln(-2)$ n'existe pas. On ne peut pas écrire l'inégalité $\ln t\le t-1$ pour $t=-2$. La réponse est négative.

**Étape 3 — Conclure.**
Le lemme ne s'applique pas à $t=-2$.

> **Conclusion.** La réponse est « non » : le lemme fondamental ne s'applique qu'aux réels $t>0$, et $\ln(-2)$ n'existe pas.`,
    r`**Étape 1 — Vérifier A.**
A est vraie : c'est l'énoncé du lemme fondamental pour $t>0$.

**Étape 2 — Réfuter B et vérifier C, D.**
B est fausse : pour $t=2$, $\ln 2\approx0{,}693$ alors que $t-1=1$, donc $\ln 2<2-1$. C est vraie : pour $x\ge1$, $0\le\ln x\le2(\sqrt x-1)\le2\sqrt x$, et en divisant par $x$ on obtient $\frac{\ln x}{x}\le\frac{2}{\sqrt x}$. D est vraie : $\sqrt x\to+\infty$, donc $\frac{2}{\sqrt x}\to0$.

**Étape 3 — Conclure.**
Les affirmations A, C et D sont vraies, B est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « pour tout $t>0$, $\ln t\le t-1$ », la proposition C : « pour tout $x\ge1$, $\frac{\ln x}{x}\le\frac{2}{\sqrt x}$ » et la proposition D : « on a $\lim_{x\to+\infty}\frac{2}{\sqrt x}=0$ ».`,
    r`**Étape 1 — Simplifier le logarithme.**
Pour $x>0$, on a $\ln(x^2)=2\ln x$. Ainsi, pour $x>0$, $\frac{\ln(x^2)}{x}=2\frac{\ln x}{x}$.

**Étape 2 — Passer à la limite.**
D'après la démonstration du lemme fondamental, $\lim_{x\to+\infty}\frac{\ln x}{x}=0$. Par produit par $2$, on obtient $\lim_{x\to+\infty}\frac{\ln(x^2)}{x}=2\times0=0$.

**Étape 3 — Conclure.**
La limite cherchée est $0$.

> **Conclusion.** La valeur cherchée est $\boxed{0}$.`,
  ],
  "tle-logarithme-p4-s2": [
    r`**Étape 1 — Identifier le cas général.**
Pour tout réel $\alpha>0$, on a $\lim_{x\to+\infty}\frac{\ln x}{x^\alpha}=0$.

**Étape 2 — Appliquer avec $\alpha=3$.**
Ici $x^3=x^\alpha$ avec $\alpha=3>0$. Le théorème s'applique donc directement et donne $\lim_{x\to+\infty}\frac{\ln x}{x^3}=0$.

**Étape 3 — Conclure.**
La limite cherchée est $0$. On peut vérifier que $x^3$ croît vers $+\infty$ beaucoup plus vite que $\ln x$, donc le quotient s'écrase vers $0$.

> **Conclusion.** La valeur cherchée est $\boxed{0}$.`,
    r`**Étape 1 — Énoncer le théorème.**
Pour tout réel $\alpha>0$, la puissance $x^\alpha$ l'emporte sur $\ln x$ en $+\infty$. On a donc $\lim_{x\to+\infty}\frac{\ln x}{x^\alpha}=0$.

**Étape 2 — Identifier la proposition.**
La limite est $0$, ce qui correspond à la proposition B. Les valeurs $+\infty$, $\frac1\alpha$ et $-\infty$ sont incorrectes.

**Étape 3 — Conclure.**
La bonne réponse est la proposition B.

> **Conclusion.** La bonne réponse est la proposition B : « $\lim_{x\to+\infty}\frac{\ln x}{x^\alpha}=0$ ».`,
    r`**Étape 1 — Reconnaître une puissance.**
Pour $x>0$, on a $\sqrt x=x^{\frac12}$. On applique donc le cas général avec $\alpha=\frac12>0$.

**Étape 2 — Conclure sur la limite.**
Le théorème donne $\lim_{x\to+\infty}\frac{\ln x}{x^{1/2}}=0$, c'est-à-dire $\lim_{x\to+\infty}\frac{\ln x}{\sqrt x}=0$.

**Étape 3 — Conclure.**
L'égalité proposée est vraie. La réponse est positive.

> **Conclusion.** La réponse est « oui » : on a bien $\lim_{x\to+\infty}\frac{\ln x}{\sqrt x}=0$.`,
    r`**Étape 1 — Écrire la puissance.**
On a $x^{3/2}=x^{1{,}5}$. C'est bien une puissance $x^\alpha$ avec $\alpha=\frac32>0$.

**Étape 2 — Appliquer le cas général.**
Le théorème des croissances comparées donne $\lim_{x\to+\infty}\frac{\ln x}{x^\alpha}=0$ pour tout $\alpha>0$. Avec $\alpha=\frac32$, on obtient $\lim_{x\to+\infty}\frac{\ln x}{x^{3/2}}=0$.

**Étape 3 — Conclure.**
La limite cherchée est $0$.

> **Conclusion.** La valeur cherchée est $\boxed{0}$.`,
    r`**Étape 1 — Expliquer le changement de variable.**
Pour $\alpha>0$, la fonction $x\mapsto x^\alpha$ tend vers $+\infty$ quand $x$ tend vers $+\infty$. On pose donc $t=x^\alpha$, de sorte que $t\to+\infty$.

**Étape 2 — Identifier la proposition.**
C'est ce changement de variable qui permet de se ramener à la limite connue $\frac{\ln t}{t}\to0$. Il correspond à la proposition C, $t=x^\alpha$. Les autres choix ne simplifient pas le quotient.

**Étape 3 — Conclure.**
La bonne réponse est la proposition C.

> **Conclusion.** La bonne réponse est la proposition C : « $t=x^\alpha$ ».`,
    r`**Étape 1 — Utiliser la définition d'une puissance fractionnaire.**
Pour $x>0$, on a $\sqrt x=x^{\frac12}$. L'exposant cherché est donc $\alpha=\frac12$.

**Étape 2 — Vérifier.**
En élevant au carré, $\left(x^{\frac12}\right)^2=x^1=x$ pour $x>0$, donc $x^{\frac12}=\sqrt x$. La valeur exacte est $\frac12=0{,}5$.

**Étape 3 — Conclure.**
La valeur cherchée est $0{,}5$.

> **Conclusion.** La valeur cherchée est $\boxed{0{,}5}$.`,
    r`**Étape 1 — Utiliser la propriété des logarithmes.**
Pour tout $x>0$ et tout réel $\alpha$, on a $\ln(x^\alpha)=\alpha\ln x$.

**Étape 2 — Identifier la proposition.**
L'expression vaut donc $\alpha\ln x$, ce qui correspond à la proposition A. Les autres propositions confondent produit par $\alpha$ et puissance $\alpha$, ou échangent $\alpha$ et $x$.

**Étape 3 — Conclure.**
La bonne réponse est la proposition A.

> **Conclusion.** La bonne réponse est la proposition A : « $\alpha\ln x$ ».`,
    r`**Étape 1 — Se ramener au cas général.**
On a $x^{1/3}=x^\alpha$ avec $\alpha=\frac13>0$. Le théorème s'applique donc : $\lim_{x\to+\infty}\frac{\ln x}{x^\alpha}=0$.

**Étape 2 — Conclure.**
En remplaçant $\alpha$ par $\frac13$, on obtient $\lim_{x\to+\infty}\frac{\ln x}{x^{1/3}}=0$. La réponse est positive.

**Étape 3 — Conclure.**
L'égalité proposée est vraie.

> **Conclusion.** La réponse est « oui » : on a bien $\lim_{x\to+\infty}\frac{\ln x}{x^{1/3}}=0$.`,
    r`**Étape 1 — Vérifier A et B.**
A est vraie : comme $\alpha>0$, $x^\alpha\to+\infty$ quand $x\to+\infty$. B est vraie : pour $x>0$, $\ln(x^\alpha)=\alpha\ln x$.

**Étape 2 — Vérifier C et réfuter D.**
C est vraie : en posant $t=x^\alpha$, on a $x^\alpha=t$ et $\ln x=\frac1\alpha\ln t$, donc $\frac{\ln x}{x^\alpha}=\frac1\alpha\frac{\ln t}{t}$. D est fausse : le facteur $\frac1\alpha$ est une constante, et $\frac{\ln t}{t}\to0$, donc la limite est $0$ quel que soit le signe de $\alpha$ (à condition que $\alpha>0$).

**Étape 3 — Conclure.**
Les affirmations A, B et C sont vraies, D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « en posant $t=x^\alpha$, on a $t\to+\infty$ quand $x\to+\infty$ », la proposition B : « pour $x>0$, on a $\ln t=\ln(x^\alpha)=\alpha\ln x$ » et la proposition C : « on obtient $\frac{\ln x}{x^\alpha}=\frac1\alpha\frac{\ln t}{t}$ ».`,
    r`**Étape 1 — Identifier l'exposant.**
On a $x^{1/3}=x^\alpha$ avec $\alpha=\frac13>0$. Le cas général s'applique donc.

**Étape 2 — Calculer la limite.**
Le théorème donne $\lim_{x\to+\infty}\frac{\ln x}{x^{1/3}}=0$. Les valeurs $+\infty$, $\frac13$ et $1$ sont donc exclues. La proposition correcte est la proposition D.

**Étape 3 — Conclure.**
La bonne réponse est la proposition D.

> **Conclusion.** La bonne réponse est la proposition D : « $0$ ».`,
    r`**Étape 1 — Vérifier l'hypothèse.**
L'exposant est $\alpha=\frac52$. Comme $\frac52>0$, le théorème des croissances comparées s'applique.

**Étape 2 — Appliquer le cas général.**
On obtient directement $\lim_{x\to+\infty}\frac{\ln x}{x^{5/2}}=0$. On peut aussi écrire $x^{5/2}=x^2\sqrt x$, ce qui montre que le dénominateur croît très vite.

**Étape 3 — Conclure.**
La limite cherchée est $0$.

> **Conclusion.** La valeur cherchée est $\boxed{0}$.`,
    r`**Étape 1 — Étudier $t=x^\alpha$.**
Pour $\alpha>0$, on a $\lim_{x\to+\infty}x^\alpha=+\infty$. En posant $t=x^\alpha$, on obtient donc $t\to+\infty$ lorsque $x\to+\infty$.

**Étape 2 — Identifier la proposition.**
La limite de $t$ est $+\infty$, ce qui correspond à la proposition B. Les limites $0$, $\alpha$ et $1$ ne conviennent pas.

**Étape 3 — Conclure.**
La bonne réponse est la proposition B.

> **Conclusion.** La bonne réponse est la proposition B : « $t\to+\infty$ ».`,
    r`**Étape 1 — Calculer pour $\alpha=0$.**
Pour $\alpha=0$, on a $x^\alpha=x^0=1$ pour $x>0$. Le quotient $\frac{\ln x}{x^\alpha}$ devient donc $\ln x$.

**Étape 2 — Étudier la limite.**
Quand $x\to+\infty$, $\ln x\to+\infty$. La limite n'est donc pas $0$ : le théorème exige $\alpha>0$ et ne s'applique pas ici.

**Étape 3 — Conclure.**
L'égalité proposée est fausse. La réponse est négative.

> **Conclusion.** La réponse est « non » : pour $\alpha=0$, $\frac{\ln x}{x^\alpha}=\ln x\to+\infty$ et non $0$.`,
    r`**Étape 1 — Vérifier A et B.**
A est vraie : c'est la propriété $\ln(x^\alpha)=\alpha\ln x$ pour $x>0$. B est vraie : en posant $t=x^\alpha$, on a $\ln t=\alpha\ln x$, donc $\ln x=\frac1\alpha\ln t$, puis $\frac{\ln x}{x^\alpha}=\frac1\alpha\frac{\ln t}{t}$.

**Étape 2 — Vérifier C et réfuter D.**
C est vraie : $\frac1\alpha$ est constant et $\frac{\ln t}{t}\to0$ quand $t\to+\infty$, donc le produit tend vers $0$. D est fausse : la limite vaut $0$ et non $\frac1\alpha$.

**Étape 3 — Conclure.**
Les affirmations A, B et C sont vraies, D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « pour $x>0$, $\ln(x^\alpha)=\alpha\ln x$ », la proposition B : « avec $t=x^\alpha$, $\frac{\ln x}{x^\alpha}=\frac1\alpha\frac{\ln t}{t}$ » et la proposition C : « comme $\frac{\ln t}{t}\to0$, on obtient $\frac{\ln x}{x^\alpha}\to0$ ».`,
    r`**Étape 1 — Isoler le facteur constant.**
Pour $x>0$, on écrit $\frac{3\ln x}{x^2}=3\frac{\ln x}{x^2}$.

**Étape 2 — Passer à la limite.**
Le cas général avec $\alpha=2>0$ donne $\frac{\ln x}{x^2}\to0$ quand $x\to+\infty$. Par produit par la constante $3$, on obtient $3\times0=0$.

**Étape 3 — Conclure.**
La limite cherchée est $0$. On peut vérifier que le facteur $3$ ne change pas la nature de la limite : il multiplie simplement par $3$ une quantité qui tend vers $0$.

> **Conclusion.** La valeur cherchée est $\boxed{0}$.`,
    r`**Étape 1 — Faire apparaître un carré.**
Pour $x>0$, on a $\frac{(\ln x)^2}{x}=\left(\frac{\ln x}{\sqrt x}\right)^2$, car $\left(\sqrt x\right)^2=x$.

**Étape 2 — Passer à la limite.**
Avec $\alpha=\frac12>0$, le cas général donne $\frac{\ln x}{\sqrt x}\to0$ quand $x\to+\infty$. En élevant au carré, on obtient $0^2=0$.

**Étape 3 — Conclure.**
La limite cherchée est $0$.

> **Conclusion.** La valeur cherchée est $\boxed{0}$.`,
    r`**Étape 1 — Exprimer $\ln t$ en fonction de $\ln x$.**
On pose $t=x^2$, donc $t=x^\alpha$ avec $\alpha=2$. Alors $\ln t=2\ln x$, d'où $\ln x=\frac12\ln t$.

**Étape 2 — Remplacer dans le quotient.**
On obtient $\frac{\ln x}{x^2}=\frac{\frac12\ln t}{t}=\frac12\frac{\ln t}{t}$. Le coefficient est donc $c=\frac12$.

**Étape 3 — Identifier la proposition.**
La valeur $c=\frac12$ correspond à la proposition B.

> **Conclusion.** La bonne réponse est la proposition B : « $c=\frac12$ ».`,
    r`**Étape 1 — Vérifier la condition.**
Le cas général demande un exposant $\alpha$ strictement positif. Ici $\alpha=\sqrt2\approx1{,}414>0$.

**Étape 2 — Conclure.**
La condition est satisfaite, donc le théorème s'applique : $\lim_{x\to+\infty}\frac{\ln x}{x^{\sqrt2}}=0$. La réponse est positive.

**Étape 3 — Conclure.**
L'application est bien possible.

> **Conclusion.** La réponse est « oui » : on peut appliquer le cas général avec $\alpha=\sqrt2>0$.`,
    r`**Étape 1 — Vérifier A et B.**
A est vraie : $\sqrt2>0$, donc le cas général donne $\frac{\ln x}{x^{\sqrt2}}\to0$. B est vraie : pour $\alpha>0$, $\frac{\ln x}{x^\alpha}\to0$, donc son inverse $\frac{x^\alpha}{\ln x}\to+\infty$ pour $x$ assez grand.

**Étape 2 — Vérifier C et réfuter D.**
C est vraie : c'est la propriété des logarithmes de puissances pour $x>0$. D est fausse : la limite vaut $0$ et non $\frac1\alpha$.

**Étape 3 — Conclure.**
Les affirmations A, B et C sont vraies, D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $\lim_{x\to+\infty}\frac{\ln x}{x^{\sqrt2}}=0$ », la proposition B : « pour $\alpha>0$, $\lim_{x\to+\infty}\frac{x^\alpha}{\ln x}=+\infty$ » et la proposition C : « pour $x>0$, $\ln(x^\alpha)=\alpha\ln x$ ».`,
    r`**Étape 1 — Faire apparaître une puissance de $\frac{\ln x}{x^{1/3}}$.**
Pour $x>0$, on a $\frac{(\ln x)^3}{x}=\left(\frac{\ln x}{x^{1/3}}\right)^3$, car $\left(x^{1/3}\right)^3=x$.

**Étape 2 — Passer à la limite.**
Avec $\alpha=\frac13>0$, le cas général donne $\frac{\ln x}{x^{1/3}}\to0$ quand $x\to+\infty$. En élevant au cube, on obtient $0^3=0$.

**Étape 3 — Conclure.**
La limite cherchée est $0$.

> **Conclusion.** La valeur cherchée est $\boxed{0}$.`,
  ],
  "tle-logarithme-p4-s3": [
    r`**Étape 1 — Reconnaître le point 2.**
Le théorème des croissances comparées affirme que, pour tout réel $\alpha>0$, $\lim_{x\to0^+}x^\alpha\ln x=0$.

**Étape 2 — Appliquer avec $\alpha=1$.**
En prenant $\alpha=1$, on obtient $x^\alpha\ln x=x\ln x$. Ainsi $\lim_{x\to0^+}x\ln x=0$, ce qui lève la forme indéterminée $0\times(-\infty)$.

**Étape 3 — Conclure.**
La limite cherchée est $0$. On peut vérifier que $x$ tend vers $0$ assez vite pour compenser la divergence de $\ln x$ vers $-\infty$.

> **Conclusion.** La valeur cherchée est $\boxed{0}$.`,
    r`**Étape 1 — Énoncer le point 2.**
Pour tout réel $\alpha>0$, on a $\lim_{x\to0^+}x^\alpha\ln x=0$. La puissance $x^\alpha$ tend vers $0$ et l'emporte sur $\ln x$, qui tend vers $-\infty$.

**Étape 2 — Identifier la proposition.**
La limite est $0$, ce qui correspond à la proposition C. Les valeurs $+\infty$, $-\infty$ et $1$ sont incorrectes.

**Étape 3 — Conclure.**
La bonne réponse est la proposition C.

> **Conclusion.** La bonne réponse est la proposition C : « $\lim_{x\to0^+}x^\alpha\ln x=0$ ».`,
    r`**Étape 1 — Vérifier l'hypothèse.**
On a $x^2\ln x=x^\alpha\ln x$ avec $\alpha=2>0$. Le point 2 du théorème s'applique donc.

**Étape 2 — Conclure sur la limite.**
On obtient $\lim_{x\to0^+}x^2\ln x=0$. La réponse est positive : la puissance $x^2$ écrase la divergence du logarithme.

**Étape 3 — Conclure.**
L'égalité proposée est vraie.

> **Conclusion.** La réponse est « oui » : on a bien $\lim_{x\to0^+}x^2\ln x=0$.`,
    r`**Étape 1 — Identifier l'exposant.**
On écrit $x^5\ln x=x^\alpha\ln x$ avec $\alpha=5$. Comme $5>0$, le point 2 s'applique.

**Étape 2 — Calculer la limite.**
Le théorème donne directement $\lim_{x\to0^+}x^5\ln x=0$. On peut vérifier que $x^5$ tend vers $0$ très rapidement, ce qui compense la divergence de $\ln x$.

**Étape 3 — Conclure.**
La limite cherchée est $0$.

> **Conclusion.** La valeur cherchée est $\boxed{0}$.`,
    r`**Étape 1 — Présenter le changement de variable.**
Pour étudier la limite en $0^+$, on pose $t=\frac1x$. Quand $x\to0^+$, on a $\frac1x\to+\infty$, donc $t\to+\infty$.

**Étape 2 — Identifier la proposition.**
Ce changement de variable transforme $x^\alpha\ln x$ en $-\frac{\ln t}{t^\alpha}$ et permet d'utiliser le point 1. Il correspond à la proposition A, $t=\frac1x$.

**Étape 3 — Conclure.**
La bonne réponse est la proposition A.

> **Conclusion.** La bonne réponse est la proposition A : « $t=\frac1x$ ».`,
    r`**Étape 1 — Vérifier l'hypothèse.**
On a $x^{3/2}\ln x=x^\alpha\ln x$ avec $\alpha=\frac32>0$. Le point 2 du théorème s'applique.

**Étape 2 — Conclure.**
On obtient $\lim_{x\to0^+}x^{3/2}\ln x=0$. Le résultat est cohérent avec le fait que $x^{3/2}$ tend vers $0$ plus vite que $x$.

**Étape 3 — Conclure.**
La limite cherchée est $0$. On peut vérifier que l'exposant $\frac32$ est bien strictement positif, donc les hypothèses du point 2 sont réunies sans réserve.

> **Conclusion.** La valeur cherchée est $\boxed{0}$.`,
    r`**Étape 1 — Remplacer $x$ par $\frac1t$.**
Avec $t=\frac1x$ et $x>0$, on a $x=\frac1t$ et $x^\alpha=\frac{1}{t^\alpha}$. De plus, $\ln x=\ln\left(\frac1t\right)=-\ln t$ pour $t>0$.

**Étape 2 — Multiplier.**
On obtient $x^\alpha\ln x=\frac{1}{t^\alpha}\times(-\ln t)=-\frac{\ln t}{t^\alpha}$. Cette expression correspond à la proposition A.

**Étape 3 — Conclure.**
La bonne réponse est la proposition A.

> **Conclusion.** La bonne réponse est la proposition A : « $-\frac{\ln t}{t^\alpha}$ ».`,
    r`**Étape 1 — Étudier le signe de chaque facteur.**
Pour $0<x<1$, on a $x^2>0$ et $\ln x<0$, car $x<1$ et $\ln$ est strictement croissante avec $\ln 1=0$.

**Étape 2 — Conclure sur le produit.**
Le produit d'un nombre strictement positif par un nombre strictement négatif est strictement négatif. Ainsi $x^2\ln x<0$ pour tout $x\in]0;1[$.

**Étape 3 — Conclure.**
La proposition est vraie. La réponse est positive.

> **Conclusion.** La réponse est « oui » : pour $0<x<1$, le nombre $x^2\ln x$ est strictement négatif.`,
    r`**Étape 1 — Vérifier A et B.**
A est vraie : c'est le point 2 pour $\alpha>0$. B est vraie : avec $t=\frac1x$, on a $x^\alpha=\frac{1}{t^\alpha}$ et $\ln x=-\ln t$, donc $x^\alpha\ln x=-\frac{\ln t}{t^\alpha}$.

**Étape 2 — Vérifier C et réfuter D.**
C est vraie : c'est le point 2 avec $\alpha=4$. D est fausse : en $0^+$, $\ln x\to-\infty$ et $x\to0^+$, donc le quotient $\frac{\ln x}{x}$ tend vers $-\infty$ et non vers $0$.

**Étape 3 — Conclure.**
Les affirmations A, B et C sont vraies, D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « pour tout $\alpha>0$, $\lim_{x\to0^+}x^\alpha\ln x=0$ », la proposition B : « avec $t=\frac1x$, on a $x^\alpha\ln x=-\frac{\ln t}{t^\alpha}$ » et la proposition C : « $\lim_{x\to0^+}x^4\ln x=0$ ».`,
    r`**Étape 1 — Identifier l'exposant.**
On a $x^{1/3}\ln x=x^\alpha\ln x$ avec $\alpha=\frac13>0$. Le point 2 s'applique donc.

**Étape 2 — Calculer la limite.**
On obtient $\lim_{x\to0^+}x^{1/3}\ln x=0$. La valeur $0$ correspond à la proposition C, les autres valeurs étant exclues.

**Étape 3 — Conclure.**
La bonne réponse est la proposition C. On peut vérifier que $\frac13$ est strictement positif, donc le théorème s'applique bien et la limite ne peut pas être infinie.

> **Conclusion.** La bonne réponse est la proposition C : « $0$ ».`,
    r`**Étape 1 — Calculer la limite du premier terme.**
Par le point 2 avec $\alpha=1$, on a $\lim_{x\to0^+}x\ln x=0$.

**Étape 2 — Additionner la constante.**
Par somme des limites, $\lim_{x\to0^+}(x\ln x+3)=0+3=3$. Il n'y a aucune forme indéterminée pour cette somme une fois la limite de $x\ln x$ connue.

**Étape 3 — Conclure.**
La limite cherchée est $3$. On peut vérifier que la constante $3$ ne dépend pas de $x$ et que le terme $x\ln x$ devient arbitrairement petit quand $x$ tend vers $0^+$.

> **Conclusion.** La valeur cherchée est $\boxed{3}$.`,
    r`**Étape 1 — Étudier les limites des termes.**
Quand $x\to0^+$, on a $\ln x\to-\infty$ et $x^2\to0^+$. Le quotient $\frac{\ln x}{x^2}$ est donc le quotient d'une quantité négative de grande valeur absolue par une quantité positive très petite.

**Étape 2 — Conclure sur la limite.**
Le quotient tend vers $-\infty$, ce qui correspond à la proposition D. Il ne faut pas le confondre avec la limite en $+\infty$ du même quotient, qui vaut $0$ par le point 1.

**Étape 3 — Conclure.**
La bonne réponse est la proposition D.

> **Conclusion.** La bonne réponse est la proposition D : « $-\infty$ ».`,
    r`**Étape 1 — Distinguer les deux bornes.**
La limite $\frac{\ln x}{x}\to0$ concerne $x\to+\infty$ et non $x\to0^+$. Ici, on étudie le comportement au voisinage de $0$ par valeurs supérieures.

**Étape 2 — Calculer la limite en $0^+$.**
Quand $x\to0^+$, $\ln x\to-\infty$ et $x\to0^+$, donc le quotient $\frac{\ln x}{x}$ tend vers $-\infty$. Il n'est donc pas égal à $0$.

**Étape 3 — Conclure.**
L'égalité proposée est fausse. La réponse est négative.

> **Conclusion.** La réponse est « non » : on a $\lim_{x\to0^+}\frac{\ln x}{x}=-\infty$ et non $0$.`,
    r`**Étape 1 — Vérifier A et B.**
A est vraie : c'est le point 2 avec $\alpha=3$. B est vraie : pour $0<x<1$, $x^2>0$ et $\ln x<0$, donc leur produit est strictement négatif.

**Étape 2 — Vérifier C et réfuter D.**
C est vraie : en $0^+$, $\ln x\to-\infty$ et $x\to0^+$, donc le quotient tend vers $-\infty$. D est fausse : le même quotient de limites donne $-\infty$ et non $+\infty$, car le numérateur est négatif.

**Étape 3 — Conclure.**
Les affirmations A, B et C sont vraies, D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $\lim_{x\to0^+}x^3\ln x=0$ », la proposition B : « pour $0<x<1$, $x^2\ln x<0$ » et la proposition C : « $\lim_{x\to0^+}\frac{\ln x}{x}=-\infty$ ».`,
    r`**Étape 1 — Calculer la limite du terme variable.**
Par le point 2 avec $\alpha=2$, on a $\lim_{x\to0^+}x^2\ln x=0$.

**Étape 2 — Additionner la constante.**
Par somme des limites, $\lim_{x\to0^+}(4+x^2\ln x)=4+0=4$.

**Étape 3 — Conclure.**
La limite cherchée est $4$. On peut vérifier que la constante $4$ reste inchangée et que le terme $x^2\ln x$ tend vers $0$ par le point 2 appliqué avec $\alpha=2$.

> **Conclusion.** La valeur cherchée est $\boxed{4}$.`,
    r`**Étape 1 — Simplifier le logarithme.**
Pour $x>0$, on a $\ln(x^2)=2\ln x$. Ainsi $x\ln(x^2)=2x\ln x$.

**Étape 2 — Passer à la limite.**
Par le point 2 avec $\alpha=1$, on sait que $x\ln x\to0$ quand $x\to0^+$. Par produit par $2$, on obtient $2x\ln x\to0$.

**Étape 3 — Conclure.**
La limite cherchée est $0$. Le facteur $2$ ne modifie pas la nature de la limite : il multiplie simplement par $2$ une quantité qui tend vers $0$.

> **Conclusion.** La valeur cherchée est $\boxed{0}$.`,
    r`**Étape 1 — Éliminer les limites nulles.**
Par le point 2, $x\ln x\to0$, $x^2\ln x\to0$ et $x^{1/2}\ln x\to0$ quand $x\to0^+$. Ces trois limites ne valent donc pas $-\infty$.

**Étape 2 — Calculer la limite restante.**
Pour $\frac{\ln x}{x}$, quand $x\to0^+$, le numérateur tend vers $-\infty$ et le dénominateur vers $0^+$. Le quotient tend donc vers $-\infty$, ce qui correspond à la proposition C.

**Étape 3 — Conclure.**
La bonne réponse est la proposition C.

> **Conclusion.** La bonne réponse est la proposition C : « $\lim_{x\to0^+}\frac{\ln x}{x}=-\infty$ ».`,
    r`**Étape 1 — Reconnaître une puissance.**
Pour $x>0$, on a $\sqrt x=x^{\frac12}$. Donc $\sqrt x\ln x=x^\alpha\ln x$ avec $\alpha=\frac12>0$.

**Étape 2 — Appliquer le point 2.**
Le théorème donne $\lim_{x\to0^+}x^{1/2}\ln x=0$, c'est-à-dire $\lim_{x\to0^+}\sqrt x\ln x=0$. La réponse est positive.

**Étape 3 — Conclure.**
L'égalité proposée est vraie.

> **Conclusion.** La réponse est « oui » : on a bien $\lim_{x\to0^+}\sqrt x\ln x=0$.`,
    r`**Étape 1 — Vérifier A et B.**
A est vraie : c'est le point 2 avec $\alpha=1$. B est vraie : en $0^+$, $\ln x\to-\infty$ et $x\to0^+$, donc le quotient tend vers $-\infty$.

**Étape 2 — Vérifier C et réfuter D.**
C est vraie : c'est le point 2 avec $\alpha=2$. D est fausse : elle contredit B, puisque $\frac{\ln x}{x}$ tend vers $-\infty$ et non vers $0$.

**Étape 3 — Conclure.**
Les affirmations A, B et C sont vraies, D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $\lim_{x\to0^+}x\ln x=0$ », la proposition B : « $\lim_{x\to0^+}\frac{\ln x}{x}=-\infty$ » et la proposition C : « $\lim_{x\to0^+}x^2\ln x=0$ ».`,
    r`**Étape 1 — Simplifier le logarithme.**
Pour $x>0$, on a $\ln(x^2)=2\ln x$. Ainsi $x^2\ln(x^2)=2x^2\ln x$.

**Étape 2 — Passer à la limite.**
Par le point 2 avec $\alpha=2$, on a $x^2\ln x\to0$ quand $x\to0^+$. Par produit par $2$, on obtient $2x^2\ln x\to0$.

**Étape 3 — Conclure.**
La limite cherchée est $0$. On peut vérifier que $x^2\ln(x^2)=2x^2\ln x$ pour $x>0$, et que le facteur $2$ n'empêche pas la limite d'être nulle.

> **Conclusion.** La valeur cherchée est $\boxed{0}$.`,
  ],
  "tle-logarithme-p4-s4": [
    r`**Étape 1 — Reconnaître le point 3.**
Pour tout entier $n\ge1$, on a $\lim_{x\to+\infty}\frac{(\ln x)^n}{x}=0$.

**Étape 2 — Appliquer avec $n=2$.**
En prenant $n=2$, on obtient directement $\lim_{x\to+\infty}\frac{(\ln x)^2}{x}=0$. Le numérateur est une puissance du logarithme, mais le dénominateur $x$ croît plus vite.

**Étape 3 — Conclure.**
La limite cherchée est $0$.

> **Conclusion.** La valeur cherchée est $\boxed{0}$.`,
    r`**Étape 1 — Énoncer le point 3.**
Pour tout entier $n\ge1$, on a $\lim_{x\to+\infty}\frac{(\ln x)^n}{x}=0$. Toute puissance entière positive du logarithme reste négligeable devant $x$ en $+\infty$.

**Étape 2 — Identifier la proposition.**
La limite est $0$, ce qui correspond à la proposition A. Les valeurs $+\infty$, $1$ et $-\infty$ sont incorrectes.

**Étape 3 — Conclure.**
La bonne réponse est la proposition A.

> **Conclusion.** La bonne réponse est la proposition A : « $\lim_{x\to+\infty}\frac{(\ln x)^n}{x}=0$ ».`,
    r`**Étape 1 — Vérifier l'hypothèse.**
On a $n=3$, qui est bien un entier supérieur ou égal à $1$. Le point 3 du théorème s'applique donc.

**Étape 2 — Conclure sur la limite.**
On obtient $\lim_{x\to+\infty}\frac{(\ln x)^3}{x}=0$. La réponse est positive : même le cube du logarithme ne résiste pas à la croissance de $x$.

**Étape 3 — Conclure.**
L'égalité proposée est vraie.

> **Conclusion.** La réponse est « oui » : on a bien $\lim_{x\to+\infty}\frac{(\ln x)^3}{x}=0$.`,
    r`**Étape 1 — Identifier $n$.**
On reconnaît $\frac{(\ln x)^4}{x}$ avec $n=4$. Comme $4\ge1$, le point 3 donne directement la limite.

**Étape 2 — Calculer.**
Ainsi $\lim_{x\to+\infty}\frac{(\ln x)^4}{x}=0$. On peut vérifier que $(\ln x)^4$ croît vers $+\infty$, mais beaucoup moins vite que $x$.

**Étape 3 — Conclure.**
La limite cherchée est $0$. On peut vérifier que l'exposant $4$ est bien un entier supérieur ou égal à $1$, donc toutes les hypothèses du point 3 sont vérifiées.

> **Conclusion.** La valeur cherchée est $\boxed{0}$.`,
    r`**Étape 1 — Utiliser la propriété des logarithmes.**
Pour $u>0$ et $n\ge1$, on a $\ln(u^n)=n\ln u$. Ici $x=u^n$, donc $\ln x=\ln(u^n)=n\ln u$.

**Étape 2 — Identifier la proposition.**
L'expression est $n\ln u$, ce qui correspond à la proposition C. Les autres propositions divisent par $n$ ou confondent produit et puissance.

**Étape 3 — Conclure.**
La bonne réponse est la proposition C.

> **Conclusion.** La bonne réponse est la proposition C : « $n\ln u$ ».`,
    r`**Étape 1 — Reconnaître le point 3.**
Le quotient $\frac{(\ln x)^5}{x}$ est de la forme $\frac{(\ln x)^n}{x}$ avec $n=5\ge1$. Le point 3 s'applique.

**Étape 2 — Conclure.**
On obtient $\lim_{x\to+\infty}\frac{(\ln x)^5}{x}=0$. Le résultat reste vrai même si l'exposant augmente : $x$ l'emporte toujours sur une puissance fixée du logarithme.

**Étape 3 — Conclure.**
La limite cherchée est $0$.

> **Conclusion.** La valeur cherchée est $\boxed{0}$.`,
    r`**Étape 1 — Poser $u=x^{1/n}$.**
On a $u=x^{1/n}$, donc $u^n=x>1$. Par la propriété des logarithmes, $\ln x=\ln(u^n)=n\ln u$.

**Étape 2 — Élever à la puissance $n$ et diviser.**
On obtient $(\ln x)^n=(n\ln u)^n=n^n(\ln u)^n$, puis $\frac{(\ln x)^n}{x}=\frac{n^n(\ln u)^n}{u^n}=n^n\left(\frac{\ln u}{u}\right)^n$.

**Étape 3 — Identifier la proposition.**
Cette expression correspond à la proposition B. Les autres propositions oublient le facteur $n^n$ ou la puissance $n$ du quotient.

> **Conclusion.** La bonne réponse est la proposition B : « $n^n\left(\frac{\ln u}{u}\right)^n$ ».`,
    r`**Étape 1 — Relier $x$ et $u$.**
On a $u=x^{1/n}$, donc $x=u^n$. Comme $x>1$ et $n\ge1$, on a $u>1>0$.

**Étape 2 — Appliquer le logarithme.**
La propriété $\ln(a^n)=n\ln a$ pour $a>0$ donne $\ln x=\ln(u^n)=n\ln u$. L'égalité proposée est donc vraie.

**Étape 3 — Conclure.**
La réponse est positive. On peut vérifier sur un exemple : si $n=2$ et $x=9$, alors $u=3$ et $\ln 9=2\ln 3$, ce qui illustre l'égalité.

> **Conclusion.** La réponse est « oui » : pour $x>1$, $n\ge1$ et $u=x^{1/n}$, on a bien $\ln x=n\ln u$.`,
    r`**Étape 1 — Vérifier A, B et C.**
A est vraie : c'est l'énoncé du point 3. B est vraie : pour $n\ge1$ et $\alpha=\frac1n>0$, $x^{1/n}\to+\infty$ quand $x\to+\infty$. C est vraie : $x=(x^{1/n})^n=u^n$, donc $\ln x=n\ln u$.

**Étape 2 — Réfuter D.**
D est fausse : le point 3 affirme que la limite est $0$, et non $+\infty$, pour tout entier $n\ge1$ fixé. Une puissance du logarithme ne l'emporte jamais sur $x$.

**Étape 3 — Conclure.**
Les affirmations A, B et C sont vraies, D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « pour tout entier $n\ge1$, $\lim_{x\to+\infty}\frac{(\ln x)^n}{x}=0$ », la proposition B : « en posant $u=x^{1/n}$, on a $u\to+\infty$ » et la proposition C : « on a $\ln x=n\ln u$ ».`,
    r`**Étape 1 — Identifier l'exposant.**
On a $\frac{(\ln x)^3}{x}$ avec $n=3\ge1$. Le point 3 du théorème s'applique donc.

**Étape 2 — Calculer la limite.**
On obtient $\lim_{x\to+\infty}\frac{(\ln x)^3}{x}=0$. Cette valeur correspond à la proposition B. Les valeurs $+\infty$, $3$ et $1$ sont exclues.

**Étape 3 — Conclure.**
La bonne réponse est la proposition B.

> **Conclusion.** La bonne réponse est la proposition B : « $0$ ».`,
    r`**Étape 1 — Calculer la limite du terme variable.**
Par le point 3 avec $n=2$, on a $\lim_{x\to+\infty}\frac{(\ln x)^2}{x}=0$.

**Étape 2 — Additionner la constante.**
Par somme des limites, $\lim_{x\to+\infty}\left(\frac{(\ln x)^2}{x}+2\right)=0+2=2$.

**Étape 3 — Conclure.**
La limite cherchée est $2$. On peut vérifier que l'ajout de la constante $2$ décale simplement la limite vers le haut, sans modifier la limite nulle du quotient.

> **Conclusion.** La valeur cherchée est $\boxed{2}$.`,
    r`**Étape 1 — Écrire avec $u=\sqrt x$.**
On a $u=\sqrt x=x^{1/2}$, donc $x=u^2$ et $\ln x=\ln(u^2)=2\ln u$. En élevant au carré, $(\ln x)^2=(2\ln u)^2=4(\ln u)^2$.

**Étape 2 — Diviser par $x=u^2$.**
On obtient $\frac{(\ln x)^2}{x}=\frac{4(\ln u)^2}{u^2}=4\left(\frac{\ln u}{u}\right)^2$. Cette écriture correspond à la proposition A.

**Étape 3 — Conclure.**
La bonne réponse est la proposition A.

> **Conclusion.** La bonne réponse est la proposition A : « $4\left(\frac{\ln u}{u}\right)^2$ ».`,
    r`**Étape 1 — Vérifier l'hypothèse.**
On a $n=10$, qui est un entier supérieur ou égal à $1$. Le point 3 s'applique donc.

**Étape 2 — Conclure sur la limite.**
On obtient $\lim_{x\to+\infty}\frac{(\ln x)^{10}}{x}=0$. La réponse est positive : même une puissance élevée du logarithme reste négligeable devant $x$.

**Étape 3 — Conclure.**
L'égalité proposée est vraie.

> **Conclusion.** La réponse est « oui » : on a bien $\lim_{x\to+\infty}\frac{(\ln x)^{10}}{x}=0$.`,
    r`**Étape 1 — Vérifier A et B.**
A est vraie : c'est le point 3 pour tout entier $n\ge1$. B est vraie : avec $n=2$ et $u=\sqrt x$, on a $\ln x=2\ln u$ et $x=u^2$, donc $\frac{(\ln x)^2}{x}=\frac{4(\ln u)^2}{u^2}=4\left(\frac{\ln u}{u}\right)^2$.

**Étape 2 — Vérifier C et réfuter D.**
C est vraie : $n^n$ est constant et $\frac{\ln u}{u}\to0$ par le point 1 avec $\alpha=1$, donc $n^n\left(\frac{\ln u}{u}\right)^n\to n^n\times0^n=0$. D est fausse : la limite vaut $0$ et non $n^n$.

**Étape 3 — Conclure.**
Les affirmations A, B et C sont vraies, D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « pour tout entier $n\ge1$, $\frac{(\ln x)^n}{x}\to0$ en $+\infty$ », la proposition B : « pour $n=2$ et $u=\sqrt x$, on a $\frac{(\ln x)^2}{x}=4\left(\frac{\ln u}{u}\right)^2$ » et la proposition C : « comme $\frac{\ln u}{u}\to0$, on obtient $n^n\left(\frac{\ln u}{u}\right)^n\to0$ ».`,
    r`**Étape 1 — Identifier l'exposant.**
On reconnaît $\frac{(\ln x)^6}{x}$ avec $n=6\ge1$. Le point 3 s'applique donc directement.

**Étape 2 — Calculer la limite.**
On obtient $\lim_{x\to+\infty}\frac{(\ln x)^6}{x}=0$. On peut vérifier que le résultat ne dépend pas de la taille de l'exposant $n$, tant que celui-ci reste fixé.

**Étape 3 — Conclure.**
La limite cherchée est $0$.

> **Conclusion.** La valeur cherchée est $\boxed{0}$.`,
    r`**Étape 1 — Calculer la limite du terme variable.**
Par le point 3 avec $n=3$, on a $\lim_{x\to+\infty}\frac{(\ln x)^3}{x}=0$.

**Étape 2 — Additionner la constante.**
Par somme des limites, $\lim_{x\to+\infty}\left(\frac{(\ln x)^3}{x}+1\right)=0+1=1$.

**Étape 3 — Conclure.**
La limite cherchée est $1$. On peut vérifier que l'ajout de la constante $1$ décale la limite nulle du quotient vers $1$, sans autre modification.

> **Conclusion.** La valeur cherchée est $\boxed{1}$.`,
    r`**Étape 1 — Poser $u=x^{1/n}$.**
On a $u\to+\infty$ quand $x\to+\infty$, $\ln x=n\ln u$ et $x=u^n$. En élevant à la puissance $n$, on obtient $\frac{(\ln x)^n}{x}=n^n\left(\frac{\ln u}{u}\right)^n$.

**Étape 2 — Identifier la proposition.**
C'est cette forme qui permet de conclure, car $\frac{\ln u}{u}\to0$ et $n^n$ est constant. Elle correspond à la proposition D.

**Étape 3 — Conclure.**
La bonne réponse est la proposition D.

> **Conclusion.** La bonne réponse est la proposition D : « $n^n\left(\frac{\ln u}{u}\right)^n$ ».`,
    r`**Étape 1 — Vérifier l'hypothèse.**
On a $\frac{(\ln x)^2}{x}$ avec $n=2\ge1$. Le point 3 s'applique donc.

**Étape 2 — Conclure.**
On obtient $\lim_{x\to+\infty}\frac{(\ln x)^2}{x}=0$. La limite est bien nulle, et non $+\infty$ : $x$ croît plus vite que le carré du logarithme.

**Étape 3 — Conclure.**
La réponse est positive.

> **Conclusion.** La réponse est « oui » : la limite $\lim_{x\to+\infty}\frac{(\ln x)^2}{x}$ est nulle.`,
    r`**Étape 1 — Vérifier A et B.**
A est vraie : c'est le point 3 avec $n=3$. B est vraie : pour $x>0$, $\sqrt x>0$ et $x=(\sqrt x)^2$, donc $\frac{(\ln x)^2}{x}=\left(\frac{\ln x}{\sqrt x}\right)^2$.

**Étape 2 — Vérifier C et réfuter D.**
C est vraie : $u=x^{1/3}=x^\alpha$ avec $\alpha=\frac13>0$, donc $u\to+\infty$ quand $x\to+\infty$. D est fausse : le point 3 affirme que la limite est $0$ pour tout entier $n\ge1$ fixé, et non $+\infty$.

**Étape 3 — Conclure.**
Les affirmations A, B et C sont vraies, D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $\lim_{x\to+\infty}\frac{(\ln x)^3}{x}=0$ », la proposition B : « $\frac{(\ln x)^2}{x}=\left(\frac{\ln x}{\sqrt x}\right)^2$ » et la proposition C : « si $u=x^{1/3}$, alors $u\to+\infty$ quand $x\to+\infty$ ».`,
    r`**Étape 1 — Calculer la limite du terme variable.**
Par le point 3 avec $n=2$, on a $\lim_{x\to+\infty}\frac{(\ln x)^2}{x}=0$.

**Étape 2 — Additionner la constante.**
Par somme des limites, $\lim_{x\to+\infty}\left(\frac{(\ln x)^2}{x}+5\right)=0+5=5$. La constante $5$ n'est pas affectée par la limite du quotient.

**Étape 3 — Conclure.**
La limite cherchée est $5$.

> **Conclusion.** La valeur cherchée est $\boxed{5}$.`,
  ],
  "tle-logarithme-p4-s5": [
    r`**Étape 1 — Reconnaître une limite de référence.**
Quand $x\to+\infty$, le quotient $\frac{\ln x}{x}$ est le quotient de deux quantités qui tendent vers $+\infty$. Le théorème des croissances comparées donne $\lim_{x\to+\infty}\frac{\ln x}{x}=0$.

**Étape 2 — Justifier le résultat.**
La puissance $x$ croît beaucoup plus vite que $\ln x$, donc le quotient s'écrase vers $0$. On peut aussi utiliser le point 3 avec $n=1$.

**Étape 3 — Conclure.**
La limite cherchée est $0$.

> **Conclusion.** La valeur cherchée est $\boxed{0}$.`,
    r`**Étape 1 — Utiliser le point 4.**
Le théorème affirme que $\lim_{x\to+\infty}\frac{x}{\ln x}=+\infty$. Le numérateur $x$ l'emporte sur le dénominateur $\ln x$ quand $x$ tend vers $+\infty$.

**Étape 2 — Identifier la proposition.**
La limite est $+\infty$, ce qui correspond à la proposition C. Les valeurs $0$, $1$ et $-\infty$ sont incorrectes.

**Étape 3 — Conclure.**
La bonne réponse est la proposition C.

> **Conclusion.** La bonne réponse est la proposition C : « $+\infty$ ».`,
    r`**Étape 1 — Étudier les limites des termes.**
Quand $x\to0^+$, on a $\ln x\to-\infty$ et $x\to0^+$. Le numérateur est donc négatif et tend vers $-\infty$, tandis que le dénominateur est positif et tend vers $0$.

**Étape 2 — Conclure sur le quotient.**
Le quotient d'une quantité négative de grande valeur absolue par une quantité positive très petite tend vers $-\infty$. Ainsi $\lim_{x\to0^+}\frac{\ln x}{x}=-\infty$.

**Étape 3 — Conclure.**
L'égalité proposée est vraie. La réponse est positive.

> **Conclusion.** La réponse est « oui » : on a bien $\lim_{x\to0^+}\frac{\ln x}{x}=-\infty$.`,
    r`**Étape 1 — Identifier le théorème.**
Le point 1 des croissances comparées donne, pour tout réel $\alpha>0$, $\lim_{x\to+\infty}\frac{\ln x}{x^\alpha}=0$. Ici $x^2=x^\alpha$ avec $\alpha=2>0$.

**Étape 2 — Appliquer le résultat.**
On obtient donc $\lim_{x\to+\infty}\frac{\ln x}{x^2}=0$. Le dénominateur $x^2$ croît encore plus vite que $x$, donc le quotient tend vers $0$.

**Étape 3 — Conclure.**
La limite cherchée est $0$.

> **Conclusion.** La valeur cherchée est $\boxed{0}$.`,
    r`**Étape 1 — Distinguer la borne.**
Ici $x$ tend vers $0$ par valeurs supérieures, et non vers $+\infty$. La limite de $\frac{\ln x}{x}$ en $0^+$ est donnée par le point 4 du théorème.

**Étape 2 — Identifier la proposition.**
Quand $x\to0^+$, $\ln x\to-\infty$ et $x\to0^+$, donc le quotient tend vers $-\infty$. Cela correspond à la proposition B. La valeur $0$ correspond à la limite en $+\infty$ et ne doit pas être confondue.

**Étape 3 — Conclure.**
La bonne réponse est la proposition B.

> **Conclusion.** La bonne réponse est la proposition B : « $-\infty$ ».`,
    r`**Étape 1 — Isoler le facteur constant.**
Pour $x>0$, on écrit $\frac{5\ln x}{x}=5\frac{\ln x}{x}$.

**Étape 2 — Passer à la limite.**
Quand $x\to+\infty$, $\frac{\ln x}{x}\to0$. Par produit par la constante $5$, on obtient $5\times0=0$.

**Étape 3 — Conclure.**
La limite cherchée est $0$. On peut vérifier que multiplier par la constante $5$ ne change pas la nature de la limite : une quantité qui tend vers $0$ reste d'actualité après multiplication par $5$.

> **Conclusion.** La valeur cherchée est $\boxed{0}$.`,
    r`**Étape 1 — Rappeler le point 4.**
Le théorème affirme que $\lim_{x\to0^+}\frac{\ln x}{x}=-\infty$. C'est le comportement du quotient au voisinage de $0$ par valeurs supérieures.

**Étape 2 — Identifier la proposition.**
La proposition A énonce exactement cette limite. Les propositions B, C et D donnent $+\infty$, $0$ ou $1$, qui sont incorrects.

**Étape 3 — Conclure.**
La bonne réponse est la proposition A.

> **Conclusion.** La bonne réponse est la proposition A : « $\lim_{x\to0^+}\frac{\ln x}{x}=-\infty$ ».`,
    r`**Étape 1 — Utiliser le point 4.**
Le point 4 du théorème affirme que $\lim_{x\to+\infty}\frac{x}{\ln x}=+\infty$. En $+\infty$, le numérateur $x$ croît beaucoup plus vite que $\ln x$.

**Étape 2 — Conclure.**
L'égalité $\lim_{x\to+\infty}\frac{x}{\ln x}=+\infty$ est donc vraie. La réponse est positive.

**Étape 3 — Conclure.**
La limite proposée est bien $+\infty$.

> **Conclusion.** La réponse est « oui » : on a bien $\lim_{x\to+\infty}\frac{x}{\ln x}=+\infty$.`,
    r`**Étape 1 — Vérifier A et B.**
A est vraie : c'est la première limite du point 4. B est vraie : c'est la seconde limite du point 4, obtenue en $0^+$.

**Étape 2 — Vérifier C et réfuter D.**
C est vraie : c'est le point 1 avec $\alpha=1$. D est fausse : en $0^+$, $\ln x\to-\infty$ et $x\to0^+$, donc le quotient tend vers $-\infty$ et non vers $0$.

**Étape 3 — Conclure.**
Les affirmations A, B et C sont vraies, D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $\lim_{x\to+\infty}\frac{x}{\ln x}=+\infty$ », la proposition B : « $\lim_{x\to0^+}\frac{\ln x}{x}=-\infty$ » et la proposition C : « $\lim_{x\to+\infty}\frac{\ln x}{x}=0$ ».`,
    r`**Étape 1 — Reconnaître la limite en $+\infty$.**
On étudie $\frac{\ln x}{x}$ quand $x\to+\infty$. Le point 1 avec $\alpha=1$ donne $\lim_{x\to+\infty}\frac{\ln x}{x}=0$.

**Étape 2 — Identifier la proposition.**
La limite est $0$, ce qui correspond à la proposition D. Les valeurs infinies et $1$ sont exclues.

**Étape 3 — Conclure.**
La bonne réponse est la proposition D.

> **Conclusion.** La bonne réponse est la proposition D : « $0$ ».`,
    r`**Étape 1 — Isoler le facteur constant.**
Pour $x>0$, on a $\frac{\ln x}{2x}=\frac12\frac{\ln x}{x}$.

**Étape 2 — Passer à la limite.**
Quand $x\to+\infty$, $\frac{\ln x}{x}\to0$. Par produit par $\frac12$, on obtient $\frac12\times0=0$.

**Étape 3 — Conclure.**
La limite cherchée est $0$. On peut vérifier que le facteur $\frac12$ est une constante multiplicative : il divise par $2$ une quantité qui tend déjà vers $0$.

> **Conclusion.** La valeur cherchée est $\boxed{0}$.`,
    r`**Étape 1 — Étudier le quotient initial.**
Pour $x>0$ et $x\ne1$, on sait que $\lim_{x\to+\infty}\frac{\ln x}{x}=0$. De plus, pour $x>1$, on a $\ln x>0$ et $x>0$, donc le quotient est strictement positif.

**Étape 2 — Prendre l'inverse.**
L'inverse d'une quantité strictement positive qui tend vers $0$ tend vers $+\infty$. Ainsi $\frac{x}{\ln x}=\frac{1}{\frac{\ln x}{x}}\to+\infty$.

**Étape 3 — Identifier la proposition.**
Cette justification correspond à la proposition A, où le quotient tend vers $0$ par valeurs positives.

> **Conclusion.** La bonne réponse est la proposition A : « en prenant l'inverse de $\frac{\ln x}{x}$, qui tend vers $0$ par valeurs positives ».`,
    r`**Étape 1 — Étudier le signe du quotient.**
Quand $x\to0^+$, on a $\ln x\to-\infty$ et $x\to0^+$. Le numérateur est donc négatif et le dénominateur positif.

**Étape 2 — Conclure sur la limite.**
Le quotient $\frac{\ln x}{x}$ tend vers $-\infty$, et non vers $+\infty$. La réponse à la question posée est donc négative.

**Étape 3 — Conclure.**
L'égalité $\lim_{x\to0^+}\frac{\ln x}{x}=+\infty$ est fausse.

> **Conclusion.** La réponse est « non » : on a $\lim_{x\to0^+}\frac{\ln x}{x}=-\infty$ et non $+\infty$.`,
    r`**Étape 1 — Vérifier A.**
A est vraie : ce sont les deux limites du point 4, l'une en $+\infty$ et l'autre en $0^+$.

**Étape 2 — Vérifier B et C, réfuter D.**
B est vraie : pour $x>0$ et $x\ne1$, $\frac{x}{\ln x}$ est bien l'inverse de $\frac{\ln x}{x}$. C est vraie : en $0^+$, $\ln x\to-\infty$ et $x\to0^+$, donc le quotient tend vers $-\infty$. D est fausse : si une quantité tend vers $0$, son inverse tend vers l'infini et non vers $0$.

**Étape 3 — Conclure.**
Les affirmations A, B et C sont vraies, D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $\lim_{x\to+\infty}\frac{x}{\ln x}=+\infty$ et $\lim_{x\to0^+}\frac{\ln x}{x}=-\infty$ », la proposition B : « pour $x>0$, $\frac{x}{\ln x}$ est l'inverse de $\frac{\ln x}{x}$ » et la proposition C : « quand $x\to0^+$, $\ln x\to-\infty$ et $x\to0^+$, donc $\frac{\ln x}{x}\to-\infty$ ».`,
    r`**Étape 1 — Calculer la limite du quotient.**
On écrit $\frac{\ln x}{4x}=\frac14\frac{\ln x}{x}$. Quand $x\to+\infty$, $\frac{\ln x}{x}\to0$, donc $\frac{\ln x}{4x}\to0$.

**Étape 2 — Additionner la constante.**
Par somme des limites, $\lim_{x\to+\infty}\left(\frac{\ln x}{4x}+7\right)=0+7=7$.

**Étape 3 — Conclure.**
La limite cherchée est $7$. On peut vérifier que le quotient $\frac{\ln x}{4x}$ tend vers $0$, donc seule la constante $7$ subsiste dans la limite de la somme.

> **Conclusion.** La valeur cherchée est $\boxed{7}$.`,
    r`**Étape 1 — Décomposer le quotient.**
Pour $x>0$, on écrit $\frac{x+\ln x}{x}=\frac{x}{x}+\frac{\ln x}{x}=1+\frac{\ln x}{x}$.

**Étape 2 — Passer à la limite.**
Quand $x\to+\infty$, $\frac{\ln x}{x}\to0$. Donc $1+\frac{\ln x}{x}\to1$.

**Étape 3 — Conclure.**
La limite cherchée est $1$. On peut vérifier que le terme $\frac{\ln x}{x}$ devient négligeable devant la constante $1$ lorsque $x$ tend vers $+\infty$.

> **Conclusion.** La valeur cherchée est $\boxed{1}$.`,
    r`**Étape 1 — Éliminer les limites nulles.**
Par le point 2, $x\ln x\to0$ et $x^2\ln x\to0$ quand $x\to0^+$. Par le point 1, $\frac{\ln x}{x}\to0$ quand $x\to+\infty$. Ces trois limites ne valent pas $-\infty$.

**Étape 2 — Calculer la limite restante.**
Pour $\frac{\ln x}{x}$ en $0^+$, le numérateur tend vers $-\infty$ et le dénominateur vers $0^+$. Le quotient tend donc vers $-\infty$, ce qui correspond à la proposition C.

**Étape 3 — Conclure.**
La bonne réponse est la proposition C.

> **Conclusion.** La bonne réponse est la proposition C : « $\lim_{x\to0^+}\frac{\ln x}{x}$ ».`,
    r`**Étape 1 — Étudier les limites des termes.**
Quand $x\to0^+$, on a $\ln x\to-\infty$ et $x^2\to0^+$. Le quotient $\frac{\ln x}{x^2}$ est donc le quotient d'une quantité négative de grande valeur absolue par une quantité positive très petite.

**Étape 2 — Conclure.**
Le quotient tend vers $-\infty$. L'égalité proposée est donc vraie, et la réponse est positive.

**Étape 3 — Conclure.**
La limite est bien $-\infty$.

> **Conclusion.** La réponse est « oui » : on a bien $\lim_{x\to0^+}\frac{\ln x}{x^2}=-\infty$.`,
    r`**Étape 1 — Vérifier A et B.**
A est vraie : c'est la première limite du point 4. B est vraie : c'est la seconde limite du point 4, en $0^+$.

**Étape 2 — Vérifier C et réfuter D.**
C est vraie : c'est le point 1 avec $\alpha=1$. D est fausse : en $0^+$, $\ln x\to-\infty$ et $x^2\to0^+$, donc le quotient tend vers $-\infty$ et non vers $+\infty$.

**Étape 3 — Conclure.**
Les affirmations A, B et C sont vraies, D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $\lim_{x\to+\infty}\frac{x}{\ln x}=+\infty$ », la proposition B : « $\lim_{x\to0^+}\frac{\ln x}{x}=-\infty$ » et la proposition C : « $\lim_{x\to+\infty}\frac{\ln x}{x}=0$ ».`,
    r`**Étape 1 — Calculer chaque limite séparément.**
Quand $x\to+\infty$, le point 1 donne $\frac{\ln x}{x}\to0$ et, avec $\alpha=2$, $\frac{\ln x}{x^2}\to0$.

**Étape 2 — Additionner.**
Par somme des limites, $\frac{\ln x}{x}+\frac{\ln x}{x^2}\to0+0=0$.

**Étape 3 — Conclure.**
La limite cherchée est $0$. On peut vérifier que chacun des deux quotients tend vers $0$ ; leur somme tend donc aussi vers $0$ par somme des limites.

> **Conclusion.** La valeur cherchée est $\boxed{0}$.`,
  ],
  "tle-logarithme-p4-s6": [
    r`**Étape 1 — Utiliser la hiérarchie des croissances.**
En $+\infty$, l'exponentielle l'emporte sur les puissances : pour tout entier $n\ge1$, $\lim_{x\to+\infty}\frac{x^n}{e^x}=0$. Ici $n=1$.

**Étape 2 — Appliquer le résultat.**
On obtient donc $\lim_{x\to+\infty}\frac{x}{e^x}=0$. Le numérateur tend vers $+\infty$, mais beaucoup moins vite que le dénominateur $e^x$.

**Étape 3 — Conclure.**
La limite cherchée est $0$.

> **Conclusion.** La valeur cherchée est $\boxed{0}$.`,
    r`**Étape 1 — Énoncer la hiérarchie.**
En $+\infty$, les puissances l'emportent sur le logarithme et l'exponentielle l'emporte sur les puissances. On écrit $\ln x\ll x^\alpha\ll e^x$ pour $\alpha>0$.

**Étape 2 — Identifier la proposition.**
Cette hiérarchie correspond à la proposition B. Les propositions A, C et D inversent au moins deux de ces croissances.

**Étape 3 — Conclure.**
La bonne réponse est la proposition B.

> **Conclusion.** La bonne réponse est la proposition B : « $\ln x\ll x^\alpha\ll e^x$ ».`,
    r`**Étape 1 — Reconnaître une puissance divisée par l'exponentielle.**
On a $\frac{x^2}{e^x}=\frac{x^n}{e^x}$ avec $n=2\ge1$. La hiérarchie affirme que $\frac{x^n}{e^x}\to0$ quand $x\to+\infty$.

**Étape 2 — Conclure.**
Donc $\lim_{x\to+\infty}\frac{x^2}{e^x}=0$. La réponse est positive : l'exponentielle croît plus vite que le carré.

**Étape 3 — Conclure.**
L'égalité proposée est vraie.

> **Conclusion.** La réponse est « oui » : on a bien $\lim_{x\to+\infty}\frac{x^2}{e^x}=0$.`,
    r`**Étape 1 — Identifier l'entier $n$.**
Le quotient $\frac{x^3}{e^x}$ est de la forme $\frac{x^n}{e^x}$ avec $n=3\ge1$. La hiérarchie des croissances en $+\infty$ s'applique.

**Étape 2 — Conclure.**
On obtient $\lim_{x\to+\infty}\frac{x^3}{e^x}=0$. Le cube $x^3$ croît vers $+\infty$, mais l'exponentielle croît encore plus vite.

**Étape 3 — Conclure.**
La limite cherchée est $0$.

> **Conclusion.** La valeur cherchée est $\boxed{0}$.`,
    r`**Étape 1 — Comparer les fonctions.**
En $+\infty$, on a la hiérarchie $\ln x\ll x^\alpha\ll e^x$ pour tout $\alpha>0$. Les fonctions $\ln x$ et $\sqrt x$ sont donc les plus lentes.

**Étape 2 — Comparer $x^2$ et $e^x$.**
La puissance $x^2$ croît plus vite que $\ln x$ et $\sqrt x$, mais moins vite que $e^x$. La fonction qui croît le plus vite est donc $x\mapsto e^x$, ce qui correspond à la proposition C.

**Étape 3 — Conclure.**
La bonne réponse est la proposition C.

> **Conclusion.** La bonne réponse est la proposition C : « $x\mapsto e^x$ ».`,
    r`**Étape 1 — Situer le numérateur dans la hiérarchie.**
En $+\infty$, $\ln x$ croît moins vite que toute puissance, donc en particulier moins vite que $x$, et $x$ croît moins vite que $e^x$. Ainsi $(\ln x)^2$ croît moins vite que $e^x$.

**Étape 2 — Conclure sur le quotient.**
On peut écrire $\frac{(\ln x)^2}{e^x}=\left(\frac{\ln x}{x}\right)^2\frac{x^2}{e^x}$. Or $\frac{\ln x}{x}\to0$ et $\frac{x^2}{e^x}\to0$, donc le produit tend vers $0$.

**Étape 3 — Conclure.**
La limite cherchée est $0$.

> **Conclusion.** La valeur cherchée est $\boxed{0}$.`,
    r`**Étape 1 — Faire apparaître un carré.**
Pour $x>1$, on a $x=(\sqrt x)^2$, donc $\frac{(\ln x)^2}{x}=\frac{(\ln x)^2}{(\sqrt x)^2}=\left(\frac{\ln x}{\sqrt x}\right)^2$.

**Étape 2 — Identifier la proposition.**
L'écriture utile est $\left(\frac{\ln x}{\sqrt x}\right)^2$, ce qui correspond à la proposition A. Les autres écritures ne font pas apparaître le quotient dont la limite est connue.

**Étape 3 — Conclure.**
La bonne réponse est la proposition A.

> **Conclusion.** La bonne réponse est la proposition A : « $\left(\frac{\ln x}{\sqrt x}\right)^2$ ».`,
    r`**Étape 1 — Écrire comme un carré.**
Pour $x>1$, on a $\frac{(\ln x)^2}{x}=\left(\frac{\ln x}{\sqrt x}\right)^2$.

**Étape 2 — Utiliser le cas général.**
Avec $\alpha=\frac12>0$, on sait que $\frac{\ln x}{\sqrt x}\to0$ quand $x\to+\infty$. En élevant au carré, on obtient $\left(\frac{\ln x}{\sqrt x}\right)^2\to0$.

**Étape 3 — Conclure.**
La limite est bien $0$. La réponse est positive.

> **Conclusion.** La réponse est « oui » : on a bien $\lim_{x\to+\infty}\frac{(\ln x)^2}{x}=0$.`,
    r`**Étape 1 — Vérifier A et B.**
A est vraie : pour tout entier $n\ge1$, la puissance $x^n$ croît moins vite que $e^x$, donc $\frac{x^n}{e^x}\to0$. B est vraie : c'est le point 1 des croissances comparées pour $\alpha>0$.

**Étape 2 — Vérifier C et réfuter D.**
C est vraie : c'est A avec $n=1$, et prendre l'inverse donne $\frac{e^x}{x}\to+\infty$. D est fausse : d'après la hiérarchie, $e^x$ l'emporte sur $\ln x$, donc $\frac{e^x}{\ln x}\to+\infty$ et non $0$.

**Étape 3 — Conclure.**
Les affirmations A, B et C sont vraies, D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « pour tout entier $n\ge1$, $\lim_{x\to+\infty}\frac{x^n}{e^x}=0$ », la proposition B : « pour tout réel $\alpha>0$, $\lim_{x\to+\infty}\frac{\ln x}{x^\alpha}=0$ » et la proposition C : « $\lim_{x\to+\infty}\frac{e^x}{x}=+\infty$ ».`,
    r`**Étape 1 — Comparer les croissances.**
En $+\infty$, $\ln x$ croît moins vite que $x^\alpha$ pour tout $\alpha>0$, et $x^\alpha$ croît moins vite que $e^x$. Une puissance du logarithme croît donc encore moins vite que $e^x$.

**Étape 2 — Écrire un produit de limites.**
On peut écrire $\frac{(\ln x)^3}{e^x}=\left(\frac{\ln x}{x}\right)^3\frac{x^3}{e^x}$. Or $\frac{\ln x}{x}\to0$ et $\frac{x^3}{e^x}\to0$ quand $x\to+\infty$.

**Étape 3 — Conclure.**
Le produit tend vers $0$, ce qui correspond à la proposition B.

> **Conclusion.** La bonne réponse est la proposition B : « $0$ ».`,
    r`**Étape 1 — Décomposer le quotient.**
Pour $x>0$, on écrit $\frac{x^2+\ln x}{x^2}=\frac{x^2}{x^2}+\frac{\ln x}{x^2}=1+\frac{\ln x}{x^2}$.

**Étape 2 — Passer à la limite.**
Quand $x\to+\infty$, le point 1 avec $\alpha=2$ donne $\frac{\ln x}{x^2}\to0$. Donc $1+\frac{\ln x}{x^2}\to1$.

**Étape 3 — Conclure.**
La limite cherchée est $1$. On peut vérifier que le quotient se décompose bien en $1+\frac{\ln x}{x^2}$, et que seul le second terme tend vers $0$.

> **Conclusion.** La valeur cherchée est $\boxed{1}$.`,
    r`**Étape 1 — Étudier la parenthèse.**
On a $x-\ln x=x\left(1-\frac{\ln x}{x}\right)$. Quand $x\to+\infty$, $\frac{\ln x}{x}\to0$, donc $1-\frac{\ln x}{x}\to1$.

**Étape 2 — Multiplier par $x$.**
Le produit d'une quantité qui tend vers $+\infty$ par une quantité qui tend vers $1$ tend vers $+\infty$. Ainsi $x-\ln x\to+\infty$, ce qui correspond à la proposition D.

**Étape 3 — Conclure.**
La bonne réponse est la proposition D.

> **Conclusion.** La bonne réponse est la proposition D : « $+\infty$ ».`,
    r`**Étape 1 — Identifier la forme du quotient.**
Le quotient $\frac{x^2}{e^x}$ est de la forme $\frac{x^n}{e^x}$ avec $n=2\ge1$. La hiérarchie des croissances affirme que $\frac{x^n}{e^x}\to0$ quand $x\to+\infty$.

**Étape 2 — Conclure.**
On a donc $\lim_{x\to+\infty}\frac{x^2}{e^x}=0$, et non $+\infty$. La réponse à la question posée est négative.

**Étape 3 — Conclure.**
L'égalité proposée est fausse.

> **Conclusion.** La réponse est « non » : on a $\lim_{x\to+\infty}\frac{x^2}{e^x}=0$ et non $+\infty$.`,
    r`**Étape 1 — Vérifier A et B.**
A est vraie : $\frac{(\ln x)^2}{x}=\left(\frac{\ln x}{\sqrt x}\right)^2$ et $\frac{\ln x}{\sqrt x}\to0$, donc le carré tend vers $0$. B est vraie : $x-\ln x=x\left(1-\frac{\ln x}{x}\right)$ avec $x\to+\infty$ et $1-\frac{\ln x}{x}\to1$, donc la limite est $+\infty$.

**Étape 2 — Vérifier C et réfuter D.**
C est vraie : pour $x>0$, $0\le\frac{\ln x}{x^2+1}\le\frac{\ln x}{x^2}\to0$, donc par gendarmes la limite est $0$. D est fausse : $\ln x$ croît moins vite que $x$, donc $(\ln x)^2$ croît moins vite que $e^x$, et le quotient tend vers $0$ et non vers $+\infty$.

**Étape 3 — Conclure.**
Les affirmations A, B et C sont vraies, D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $\lim_{x\to+\infty}\frac{(\ln x)^2}{x}=0$ », la proposition B : « $\lim_{x\to+\infty}(x-\ln x)=+\infty$ » et la proposition C : « $\lim_{x\to+\infty}\frac{\ln x}{x^2+1}=0$ ».`,
    r`**Étape 1 — Encadrer le quotient.**
Pour $x>0$, on a $x^2+1\ge x^2>0$, donc $0\le\frac{\ln x}{x^2+1}\le\frac{\ln x}{x^2}$.

**Étape 2 — Passer à la limite.**
Quand $x\to+\infty$, le point 1 avec $\alpha=2$ donne $\frac{\ln x}{x^2}\to0$. Par le théorème des gendarmes, on obtient $\frac{\ln x}{x^2+1}\to0$.

**Étape 3 — Conclure.**
La limite cherchée est $0$. On peut vérifier que l'encadrement $0\le\frac{\ln x}{x^2+1}\le\frac{\ln x}{x^2}$ est valable pour tout $x>0$, et que les deux bornes tendent vers $0$.

> **Conclusion.** La valeur cherchée est $\boxed{0}$.`,
    r`**Étape 1 — Calculer chaque limite séparément.**
Quand $x\to+\infty$, on a $\frac{(\ln x)^2}{x}\to0$ par le point 3 avec $n=2$. De plus, $\frac{x}{e^x}\to0$ par la hiérarchie des croissances avec $n=1$.

**Étape 2 — Additionner.**
Par somme des limites, $\frac{(\ln x)^2}{x}+\frac{x}{e^x}\to0+0=0$.

**Étape 3 — Conclure.**
La limite cherchée est $0$. On peut vérifier que chacun des deux termes tend vers $0$, donc leur somme tend vers $0$ par somme des limites, sans forme indéterminée.

> **Conclusion.** La valeur cherchée est $\boxed{0}$.`,
    r`**Étape 1 — Éliminer les mauvaises propositions.**
A est fausse : $\frac{e^x}{x}\to+\infty$ et non $0$. B est fausse : $x-\ln x=x\left(1-\frac{\ln x}{x}\right)\to+\infty$. D est fausse : $\frac{x^2}{e^x}\to0$ et non $+\infty$.

**Étape 2 — Vérifier la proposition restante.**
C est vraie : $\ln x$ croît moins vite que $x$, donc $(\ln x)^2$ croît moins vite que $x^2$, qui croît moins vite que $e^x$. Ainsi $\frac{(\ln x)^2}{e^x}\to0$.

**Étape 3 — Conclure.**
La bonne réponse est la proposition C.

> **Conclusion.** La bonne réponse est la proposition C : « $\lim_{x\to+\infty}\frac{(\ln x)^2}{e^x}=0$ ».`,
    r`**Étape 1 — Comparer le numérateur à l'exponentielle.**
En $+\infty$, $\ln x$ croît moins vite que $x$, donc $(\ln x)^3$ croît moins vite que $x^3$. Or la hiérarchie donne $\frac{x^3}{e^x}\to0$.

**Étape 2 — Conclure sur le quotient.**
On peut écrire $\frac{(\ln x)^3}{e^x}=\left(\frac{\ln x}{x}\right)^3\frac{x^3}{e^x}$. Les deux facteurs tendent vers $0$, donc le produit tend vers $0$.

**Étape 3 — Conclure.**
La limite est bien $0$. La réponse est positive.

> **Conclusion.** La réponse est « oui » : on a bien $\lim_{x\to+\infty}\frac{(\ln x)^3}{e^x}=0$.`,
    r`**Étape 1 — Vérifier A et B.**
A est vraie : $\ln x$ croît moins vite que $x$, donc $(\ln x)^2$ croît moins vite que $x^2$, qui croît moins vite que $e^x$ ; ainsi le quotient tend vers $0$. B est vraie : c'est la hiérarchie avec $n=4$.

**Étape 2 — Vérifier C et réfuter D.**
C est vraie : $x-\ln x=x\left(1-\frac{\ln x}{x}\right)$ et $1-\frac{\ln x}{x}\to1$, donc le produit tend vers $+\infty$. D est fausse : $e^x$ l'emporte sur $\ln x$, donc $\frac{e^x}{\ln x}\to+\infty$ et non $0$.

**Étape 3 — Conclure.**
Les affirmations A, B et C sont vraies, D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $\lim_{x\to+\infty}\frac{(\ln x)^2}{e^x}=0$ », la proposition B : « $\lim_{x\to+\infty}\frac{x^4}{e^x}=0$ » et la proposition C : « $\lim_{x\to+\infty}(x-\ln x)=+\infty$ ».`,
    r`**Étape 1 — Calculer la limite du terme variable.**
Quand $x\to+\infty$, on a $\frac{(\ln x)^3}{e^x}\to0$ par la hiérarchie des croissances : le logarithme croît moins vite que l'exponentielle.

**Étape 2 — Additionner la constante.**
Par somme des limites, $\lim_{x\to+\infty}\left(\frac{(\ln x)^3}{e^x}+2\right)=0+2=2$.

**Étape 3 — Conclure.**
La limite cherchée est $2$.

> **Conclusion.** La valeur cherchée est $\boxed{2}$.`,
  ],
  "tle-logarithme-p4-s7": [
    r`**Étape 1 — Reconnaître un taux d'accroissement.**
Pour $x\ne1$, le quotient $\frac{\ln x-\ln 1}{x-1}=\frac{\ln x}{x-1}$ est le taux d'accroissement de la fonction $\ln$ entre $1$ et $x$.

**Étape 2 — Passer à la limite.**
Quand $x\to1$, ce taux d'accroissement tend vers le nombre dérivé $(\ln)'(1)$. Or $(\ln)'(x)=\frac1x$, donc $(\ln)'(1)=1$.

**Étape 3 — Conclure.**
La limite cherchée est $1$.

> **Conclusion.** La valeur cherchée est $\boxed{1}$.`,
    r`**Étape 1 — Reconnaître la limite fine.**
La limite $\lim_{x\to0}\frac{\ln(1+x)}{x}=1$ est l'une des deux limites fines du cours. Elle s'obtient en posant $t=1+x$ et en utilisant le taux d'accroissement de $\ln$ en $1$.

**Étape 2 — Identifier la proposition.**
La limite vaut $1$, ce qui correspond à la proposition B. Les valeurs $0$, $e$ et $+\infty$ sont incorrectes.

**Étape 3 — Conclure.**
La bonne réponse est la proposition B.

> **Conclusion.** La bonne réponse est la proposition B : « $1$ ».`,
    r`**Étape 1 — Appliquer la limite fine.**
Le cours donne $\lim_{x\to0}\frac{\ln(1+x)}{x}=1$. Cette limite traduit l'approximation $\ln(1+x)\approx x$ pour $x$ voisin de $0$.

**Étape 2 — Vérifier le domaine.**
Pour $x$ voisin de $0$, on a $1+x>0$, donc $\ln(1+x)$ est bien défini. L'égalité proposée est donc vraie.

**Étape 3 — Conclure.**
La réponse est positive.

> **Conclusion.** La réponse est « oui » : on a bien $\lim_{x\to0}\frac{\ln(1+x)}{x}=1$.`,
    r`**Étape 1 — Dériver la fonction $\ln$.**
Pour $x>0$, la dérivée de $\ln$ est $\frac1x$.

**Étape 2 — Évaluer en $1$.**
En remplaçant $x$ par $1$, on obtient $(\ln)'(1)=\frac11=1$. C'est ce nombre qui intervient dans la limite $\lim_{x\to1}\frac{\ln x}{x-1}=1$.

**Étape 3 — Conclure.**
La valeur cherchée est $1$. On peut vérifier que la dérivée de $\ln$ est $x\mapsto\frac1x$ sur $]0;+\infty[$, donc son évaluation en $1$ donne bien $1$.

> **Conclusion.** La valeur cherchée est $\boxed{1}$.`,
    r`**Étape 1 — Utiliser le taux d'accroissement.**
Pour $x\ne1$, le quotient $\frac{\ln x}{x-1}$ est le taux d'accroissement de $\ln$ entre $1$ et $x$. Quand $x\to1$, il tend vers $(\ln)'(1)$.

**Étape 2 — Calculer le nombre dérivé.**
Comme $(\ln)'(x)=\frac1x$, on a $(\ln)'(1)=1$. La limite vaut donc $1$, ce qui correspond à la proposition A.

**Étape 3 — Conclure.**
La bonne réponse est la proposition A.

> **Conclusion.** La bonne réponse est la proposition A : « $1$ ».`,
    r`**Étape 1 — Se ramener à la limite fine.**
On pose $u=2x$. Quand $x\to0$, on a $u\to0$. De plus, $\frac{\ln(1+2x)}{x}=2\frac{\ln(1+u)}{u}$.

**Étape 2 — Passer à la limite.**
Comme $\frac{\ln(1+u)}{u}\to1$ quand $u\to0$, on obtient $2\times1=2$.

**Étape 3 — Conclure.**
La limite cherchée est $2$. On peut vérifier que le facteur $2$ vient du coefficient $2x$ dans $\ln(1+2x)$ : le quotient est le double de $\frac{\ln(1+u)}{u}$.

> **Conclusion.** La valeur cherchée est $\boxed{2}$.`,
    r`**Étape 1 — Utiliser la limite fine.**
La limite $\lim_{x\to0}\frac{\ln(1+x)}{x}=1$ signifie que, pour $x$ voisin de $0$, le quotient $\frac{\ln(1+x)}{x}$ est proche de $1$.

**Étape 2 — En déduire l'approximation.**
On a donc $\ln(1+x)\approx x$ lorsque $x$ est voisin de $0$. Cette approximation correspond à la proposition A.

**Étape 3 — Conclure.**
La bonne réponse est la proposition A.

> **Conclusion.** La bonne réponse est la proposition A : « $x$ ».`,
    r`**Étape 1 — Rappeler la limite fine.**
Le cours donne $\lim_{x\to0}\frac{\ln(1+x)}{x}=1$. Cela signifie que $\ln(1+x)$ et $x$ ont le même comportement au premier ordre au voisinage de $0$.

**Étape 2 — Conclure.**
L'approximation $\ln(1+x)\approx x$ est donc vraie pour $x$ voisin de $0$. La réponse est positive.

**Étape 3 — Conclure.**
L'approximation proposée est valide.

> **Conclusion.** La réponse est « oui » : pour $x$ voisin de $0$, on a bien $\ln(1+x)\approx x$.`,
    r`**Étape 1 — Vérifier A et B.**
A est vraie : $\frac{\ln x}{x-1}$ est le taux d'accroissement de $\ln$ entre $1$ et $x$, qui tend vers $(\ln)'(1)=1$. B est vraie : en posant $t=1+x$, $\frac{\ln(1+x)}{x}=\frac{\ln t}{t-1}\to1$ quand $t\to1$.

**Étape 2 — Vérifier C et réfuter D.**
C est vraie : la limite en $1$ donne $\ln x\approx x-1$ pour $x$ voisin de $1$. D est fausse : la limite vaut $1$ et non $0$.

**Étape 3 — Conclure.**
Les affirmations A, B et C sont vraies, D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $\lim_{x\to1}\frac{\ln x}{x-1}=1$ », la proposition B : « $\lim_{x\to0}\frac{\ln(1+x)}{x}=1$ » et la proposition C : « pour $x$ voisin de $1$, $\ln x\approx x-1$ ».`,
    r`**Étape 1 — Appliquer la définition du taux d'accroissement.**
Le taux d'accroissement d'une fonction $f$ entre $a$ et $x$ est $\frac{f(x)-f(a)}{x-a}$. Ici $f(x)=\ln x$ et $a=1$.

**Étape 2 — Calculer.**
On obtient $\frac{\ln x-\ln 1}{x-1}=\frac{\ln x-0}{x-1}=\frac{\ln x}{x-1}$. Cette expression correspond à la proposition C.

**Étape 3 — Conclure.**
La bonne réponse est la proposition C.

> **Conclusion.** La bonne réponse est la proposition C : « $\frac{\ln x}{x-1}$ ».`,
    r`**Étape 1 — Se ramener à la limite fine.**
On pose $u=3x$. Quand $x\to0$, $u\to0$ et $\frac{\ln(1+3x)}{x}=3\frac{\ln(1+u)}{u}$.

**Étape 2 — Passer à la limite.**
Comme $\frac{\ln(1+u)}{u}\to1$, on obtient $3\times1=3$.

**Étape 3 — Conclure.**
La limite cherchée est $3$. On peut vérifier que le facteur $3$ vient du coefficient $3x$ dans $\ln(1+3x)$ : le quotient vaut $3$ fois $\frac{\ln(1+u)}{u}$.

> **Conclusion.** La valeur cherchée est $\boxed{3}$.`,
    r`**Étape 1 — Effectuer le changement de variable.**
On pose $t=1+x$, donc $x=t-1$. Quand $x\to0$, on a $t\to1$. En remplaçant, $\frac{\ln(1+x)}{x}=\frac{\ln t}{t-1}$.

**Étape 2 — Identifier la proposition.**
L'expression obtenue est $\frac{\ln t}{t-1}$, ce qui correspond à la proposition A. On reconnaît le taux d'accroissement de $\ln$ entre $1$ et $t$.

**Étape 3 — Conclure.**
La bonne réponse est la proposition A.

> **Conclusion.** La bonne réponse est la proposition A : « $\frac{\ln t}{t-1}$ ».`,
    r`**Étape 1 — Reconnaître le taux d'accroissement.**
Pour $x\ne1$, $\frac{\ln x}{x-1}$ est le taux d'accroissement de $\ln$ entre $1$ et $x$. Quand $x\to1$, ce taux tend vers $(\ln)'(1)$.

**Étape 2 — Calculer.**
Comme $(\ln)'(1)=1$, la limite vaut $1$, et non $0$. La réponse à la question posée est donc négative.

**Étape 3 — Conclure.**
L'égalité proposée est fausse.

> **Conclusion.** La réponse est « non » : on a $\lim_{x\to1}\frac{\ln x}{x-1}=1$ et non $0$.`,
    r`**Étape 1 — Vérifier A.**
A est vraie : $\frac{\ln x}{x-1}$ est le taux d'accroissement de $\ln$ entre $1$ et $x$, et $(\ln)'(1)=\frac11=1$.

**Étape 2 — Vérifier B et C, réfuter D.**
B est vraie : avec $t=1+x$, on a $t\to1$ et $\frac{\ln(1+x)}{x}=\frac{\ln t}{t-1}\to1$. C est vraie : la limite en $1$ donne l'approximation $\ln x\approx x-1$ pour $x$ voisin de $1$. D est fausse : $\ln$ n'est pas définie en $0$, donc $(\ln)'(0)$ n'existe pas.

**Étape 3 — Conclure.**
Les affirmations A, B et C sont vraies, D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $\lim_{x\to1}\frac{\ln x}{x-1}=1$ car c'est le taux d'accroissement de $\ln$ entre $1$ et $x$, et $(\ln)'(1)=1$ », la proposition B : « en posant $t=1+x$, on a $\frac{\ln(1+x)}{x}=\frac{\ln t}{t-1}$ et $t\to1$ » et la proposition C : « pour $x$ voisin de $0$, $\ln(1+x)\approx x$ ».`,
    r`**Étape 1 — Isoler le facteur constant.**
Pour $x\ne0$, on écrit $\frac{\ln(1+x)}{2x}=\frac12\frac{\ln(1+x)}{x}$.

**Étape 2 — Passer à la limite.**
Quand $x\to0$, $\frac{\ln(1+x)}{x}\to1$. Par produit par $\frac12$, on obtient $\frac12\times1=\frac12=0{,}5$.

**Étape 3 — Conclure.**
La limite cherchée est $0{,}5$. On peut vérifier que le facteur $\frac12$ divise par $2$ la limite initiale $1$, ce qui donne bien $\frac12$.

> **Conclusion.** La valeur cherchée est $\boxed{0{,}5}$.`,
    r`**Étape 1 — Se ramener à la limite fine.**
On pose $u=4x$. Quand $x\to0$, $u\to0$. De plus, $\frac{\ln(1+4x)}{2x}=\frac{4}{2}\frac{\ln(1+u)}{u}=2\frac{\ln(1+u)}{u}$.

**Étape 2 — Passer à la limite.**
Comme $\frac{\ln(1+u)}{u}\to1$, on obtient $2\times1=2$.

**Étape 3 — Conclure.**
La limite cherchée est $2$. On peut vérifier que le rapport $\frac42=2$ est le facteur qui multiplie la limite fine $\frac{\ln(1+u)}{u}\to1$.

> **Conclusion.** La valeur cherchée est $\boxed{2}$.`,
    r`**Étape 1 — Éliminer les mauvaises propositions.**
A est fausse : la limite vaut $1$. B est fausse : la limite vaut $1$. D est fausse : la limite vaut $1$ et non $+\infty$.

**Étape 2 — Vérifier la proposition restante.**
C est vraie : ce sont les deux limites fines du cours, $\lim_{x\to1}\frac{\ln x}{x-1}=1$ et $\lim_{x\to0}\frac{\ln(1+x)}{x}=1$.

**Étape 3 — Conclure.**
La bonne réponse est la proposition C.

> **Conclusion.** La bonne réponse est la proposition C : « $\lim_{x\to1}\frac{\ln x}{x-1}=1$ et $\lim_{x\to0}\frac{\ln(1+x)}{x}=1$ ».`,
    r`**Étape 1 — Examiner l'expression.**
Le quotient $\frac{\ln(1+x)}{x}$ s'écrit aussi $\frac{\ln(1+x)-\ln 1}{(1+x)-1}$. Ce n'est pas de la forme $\frac{\ln x-\ln 0}{x-0}$.

**Étape 2 — Vérifier le domaine.**
La fonction $\ln$ n'est pas définie en $0$ : son domaine est $]0;+\infty[$. Le nombre dérivé $(\ln)'(0)$ n'existe donc pas, et l'expression ne peut pas être ce nombre dérivé.

**Étape 3 — Conclure.**
La réponse est négative. La limite vaut $1$ par le changement de variable $t=1+x$ et le taux d'accroissement en $1$.

> **Conclusion.** La réponse est « non » : $\ln$ n'est pas définie en $0$, donc $(\ln)'(0)$ n'existe pas.`,
    r`**Étape 1 — Vérifier A et B.**
A est vraie : c'est la limite fine de référence. B est vraie : avec $u=5x$, $\frac{\ln(1+5x)}{x}=5\frac{\ln(1+u)}{u}\to5$.

**Étape 2 — Vérifier C et réfuter D.**
C est vraie : la limite en $1$ donne $\ln x\approx x-1$ pour $x$ voisin de $1$. D est fausse : $\ln$ n'est pas définie en $0$, donc $(\ln)'(0)$ n'existe pas et le quotient n'est pas ce nombre dérivé.

**Étape 3 — Conclure.**
Les affirmations A, B et C sont vraies, D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $\lim_{x\to0}\frac{\ln(1+x)}{x}=1$ », la proposition B : « $\lim_{x\to0}\frac{\ln(1+5x)}{x}=5$ » et la proposition C : « pour $x$ voisin de $1$, $\ln x\approx x-1$ ».`,
    r`**Étape 1 — Simplifier le logarithme.**
Pour $x>0$, on a $\ln(x^2)=2\ln x$. Ainsi, pour $x\ne1$, $\frac{\ln(x^2)}{x-1}=2\frac{\ln x}{x-1}$.

**Étape 2 — Passer à la limite.**
Quand $x\to1$, $\frac{\ln x}{x-1}\to1$. Par produit par $2$, on obtient $2\times1=2$.

**Étape 3 — Conclure.**
La limite cherchée est $2$. On peut vérifier que $\ln(x^2)=2\ln x$ pour $x>0$, donc le quotient est exactement le double du taux d'accroissement de $\ln$ entre $1$ et $x$.

> **Conclusion.** La valeur cherchée est $\boxed{2}$.`,
  ],
  "tle-logarithme-p5-s0": [
    r`**Étape 1 — Identifier $u$ et vérifier la positivité.**
On pose $u(x)=3x+2$. Pour $x\in\left]-\dfrac23,+\infty\right[$, on a $3x+2>0$. La fonction $u$ est dérivable sur cet intervalle et $u'(x)=3$.

**Étape 2 — Appliquer la formule $(\ln u)'=\dfrac{u'}{u}$.**
On obtient donc
$$f'(x)=\frac{u'(x)}{u(x)}=\frac{3}{3x+2}.$$

**Étape 3 — Conclure.**
La dérivée est définie sur $I$ et vaut $\dfrac{3}{3x+2}$.

> **Conclusion.** On a $f'(x)=\boxed{\dfrac{3}{3x+2}}$, soit $\text{3/(3*x+2)}$.`,
    r`**Étape 1 — Rappeler le théorème de dérivation.**
Si $u$ est dérivable sur un intervalle $I$ et strictement positive sur $I$, alors $\ln(u)$ est dérivable sur $I$ et sa dérivée est le quotient de $u'$ par $u$.

**Étape 2 — Éliminer les distracteurs.**
A correspond à un oubli du dénominateur $u$ au profit de $u^2$. B est la dérivée de $\ln x$ évaluée en $u$, mais elle omet de multiplier par $u'$ : c'est la dérivée de $\ln(u)$ seulement si $u'=1$. D fait intervenir la dérivée seconde $u''$, qui n'a aucune raison d'apparaître. Seule C est correcte.

**Étape 3 — Conclure.**
La dérivée de $\ln(u)$ est $\dfrac{u'}{u}$.

> **Conclusion.** La bonne réponse est la proposition C : « $\dfrac{u'}{u}$ ».`,
    r`**Étape 1 — Calculer la dérivée.**
On a $f(x)=\ln(x^2+1)$ avec $u(x)=x^2+1>0$ pour tout réel $x$. Donc $u'(x)=2x$ et
$$f'(x)=\frac{2x}{x^2+1}.$$

**Étape 2 — Évaluer en $x=2$.**
On remplace $x$ par $2$ :
$$f'(2)=\frac{2\times2}{2^2+1}=\frac45=0{,}8.$$

**Étape 3 — Vérifier et conclure.**
Le dénominateur $2^2+1=5$ est non nul, le calcul est donc valide. La valeur demandée est $0{,}8$.

> **Conclusion.** On a $f'(2)=\boxed{0.8}$.`,
    r`**Étape 1 — Justifier la dérivabilité.**
Pour tout réel $x$, $x^2\ge0$, donc $x^2+4\ge4>0$. La fonction $u(x)=x^2+4$ est dérivable et strictement positive sur $\mathbb{R}$ ; ainsi $f=\ln u$ est dérivable sur $\mathbb{R}$.

**Étape 2 — Calculer $u'$ puis le quotient.**
On a $u'(x)=2x$, donc
$$f'(x)=\frac{u'(x)}{u(x)}=\frac{2x}{x^2+4}.$$

**Étape 3 — Conclure.**
La dérivée demandée est $\dfrac{2x}{x^2+4}$.

> **Conclusion.** On a $f'(x)=\boxed{\dfrac{2x}{x^2+4}}$, soit $\text{2*x/(x2+4)}$.`,
    r`**Étape 1 — Déterminer le domaine de définition.**
La fonction $f(x)=\ln(x^2-1)$ est définie lorsque $x^2-1>0$, c'est-à-dire $x<-1$ ou $x>1$. Son domaine est donc $]-\infty,-1[\cup]1,+\infty[$.

**Étape 2 — Justifier la dérivabilité.**
Sur chacun des intervalles $]-\infty,-1[$ et $]1,+\infty[$, la fonction $u(x)=x^2-1$ est dérivable et strictement positive. Le théorème de dérivation de $\ln u$ s'applique sur chacun de ces intervalles. La fonction $f$ est donc dérivable sur leur réunion.

**Étape 3 — Éliminer les distracteurs.**
A et B sont faux car sur $[-1,1]$, $x^2-1\le0$, donc $\ln(x^2-1)$ n'est pas défini. C est faux pour la même raison. Seule la proposition B de l'énoncé convient.

> **Conclusion.** La bonne réponse est la proposition B : « $]-\infty,-1[\cup]1,+\infty[$ ».`,
    r`**Étape 1 — Vérifier que $u$ est strictement positive.**
Posons $u(x)=x^2-4x+5$. La forme canonique donne
$$u(x)=(x-2)^2+1.$$
Comme $(x-2)^2\ge0$, on a $u(x)\ge1>0$ pour tout réel $x$. La fonction $u$ est dérivable sur $\mathbb{R}$.

**Étape 2 — Appliquer la formule de dérivation.**
On a $u'(x)=2x-4$, donc
$$f'(x)=\frac{2x-4}{x^2-4x+5}.$$

**Étape 3 — Conclure.**
La fonction $f$ est dérivable sur $\mathbb{R}$ et sa dérivée est la fraction obtenue.

> **Conclusion.** On a $f'(x)=\boxed{\dfrac{2x-4}{x^2-4x+5}}$, soit $\text{(2*x-4)/(x2-4*x+5)}$.`,
    r`**Étape 1 — Vérifier la positivité de $u$.**
Posons $u(x)=x+\sqrt{x^2+1}$. Pour tout réel $x$, $\sqrt{x^2+1}>|x|\ge-x$, donc $x+\sqrt{x^2+1}>0$. La fonction $u$ est dérivable sur $\mathbb{R}$.

**Étape 2 — Calculer $u'$ puis le quotient.**
On a
$$u'(x)=1+\frac{x}{\sqrt{x^2+1}}=\frac{\sqrt{x^2+1}+x}{\sqrt{x^2+1}}=\frac{u(x)}{\sqrt{x^2+1}}.$$
Ainsi
$$f'(x)=\frac{u'(x)}{u(x)}=\frac{1}{\sqrt{x^2+1}}.$$

**Étape 3 — Conclure.**
La dérivée obtenue est définie sur tout $\mathbb{R}$.

> **Conclusion.** On a $f'(x)=\boxed{\dfrac{1}{\sqrt{x^2+1}}}$, soit $\text{1/sqrt(x2+1)}$.`,
    r`**Étape 1 — Vérifier les hypothèses sur $]0,\pi[$.**
Sur $]0,\pi[$, on a $\sin x>0$. La fonction $u(x)=\sin x$ est dérivable et strictement positive sur cet intervalle, donc $f(x)=\ln(\sin x)$ est dérivable.

**Étape 2 — Calculer la dérivée.**
Avec $u'(x)=\cos x$,
$$f'(x)=\frac{\cos x}{\sin x}.$$

**Étape 3 — Évaluer en $\dfrac{\pi}{4}$.**
On sait que $\cos\dfrac{\pi}{4}=\sin\dfrac{\pi}{4}=\dfrac{\sqrt2}{2}$. Par conséquent,
$$f'\left(\frac{\pi}{4}\right)=\frac{\sqrt2/2}{\sqrt2/2}=1.$$

**Étape 4 — Conclure.**
La valeur demandée est $1$.

> **Conclusion.** On a $f'\left(\dfrac{\pi}{4}\right)=\boxed{1}$.`,
    r`**Étape 1 — Identifier $u$ et sa dérivée.**
On a $f(x)=\ln(2x+1)$ avec $u(x)=2x+1$. Sur $\left]-\dfrac12,+\infty\right[$, $u(x)>0$ et $u'(x)=2$.

**Étape 2 — Appliquer la formule.**
$$f'(x)=\frac{u'(x)}{u(x)}=\frac{2}{2x+1}.$$

**Étape 3 — Éliminer les distracteurs.**
B omet le facteur $u'=2$ : c'est la dérivée de $\ln(2x+1)$ si l'on oubliait la dérivée de la composée interne. C utilise $2x$ au numérateur, ce qui n'a pas de lien avec la formule. D divise en plus par $2$, ce qui est faux. Seule A convient.

> **Conclusion.** La bonne réponse est la proposition A : « $\dfrac{2}{2x+1}$ ».`,
    r`**Étape 1 — Vérifier A et B.**
A : $u(x)=x^2+1$ est dérivable et $u(x)\ge1>0$, donc $\ln(x^2+1)$ est dérivable sur $\mathbb{R}$. A est vraie. B : sur $[-2,2]$, on a $x^2-4\le0$, avec égalité en $\pm2$ ; la fonction $\ln(x^2-4)$ n'est pas définie sur $[-2,2]$, donc n'y est pas dérivable. B est fausse.

**Étape 2 — Vérifier C et D.**
C : sur $]0,\pi[$, $\sin x>0$ et $\sin$ est dérivable, donc $\ln(\sin x)$ est dérivable sur $]0,\pi[$. C est vraie. D : pour $x>0$, on a $-x<0$, donc $\ln(-x)$ n'est pas défini sur $]0,+\infty[$ et n'y est pas dérivable. D est fausse.

**Étape 3 — Conclure.**
Les seules fonctions dérivables sur l'ensemble indiqué sont celles des propositions A et C.

> **Conclusion.** La bonne réponse est la proposition A : « $x\mapsto \ln(x^2+1)$ sur $\mathbb{R}$ » et la proposition C : « $x\mapsto \ln(\sin x)$ sur $]0,\pi[$ ».`,
    r`**Étape 1 — Vérifier la positivité de $u=\ln x$.**
Pour $x\in]1,+\infty[$, on a $\ln x>0$. La fonction $u(x)=\ln x$ est dérivable sur $]1,+\infty[$ et $u'(x)=\dfrac1x$.

**Étape 2 — Appliquer la formule.**
$$f'(x)=\frac{(\ln x)'}{\ln x}=\frac{1/x}{\ln x}=\frac{1}{x\ln x}.$$

**Étape 3 — Conclure.**
La dérivée est bien définie sur $]1,+\infty[$, où $x\ln x>0$.

> **Conclusion.** On a $f'(x)=\boxed{\dfrac{1}{x\ln x}}$, soit $\text{1/(x*ln(x))}$.`,
    r`**Étape 1 — Justifier la dérivabilité.**
Le trinôme $x^2+x+1$ a pour discriminant $1-4=-3<0$ et pour coefficient directeur $1>0$ ; il est donc strictement positif pour tout réel $x$. La fonction $u(x)=x^2+x+1$ est dérivable et strictement positive sur $\mathbb{R}$.

**Étape 2 — Calculer la dérivée.**
On a $u'(x)=2x+1$, donc
$$f'(x)=\frac{2x+1}{x^2+x+1}.$$

**Étape 3 — Évaluer en $1$.**
$$f'(1)=\frac{2\times1+1}{1^2+1+1}=\frac33=1.$$

**Étape 4 — Conclure.**
La valeur demandée est $1$.

> **Conclusion.** On a $f'(1)=\boxed{1}$.`,
    r`**Étape 1 — Transformer l'expression.**
Pour $x>1$, on a $x+1>0$ et $x-1>0$, donc
$$f(x)=\ln\left(\frac{x+1}{x-1}\right)=\ln(x+1)-\ln(x-1).$$

**Étape 2 — Dériver.**
On obtient
$$f'(x)=\frac{1}{x+1}-\frac{1}{x-1}=\frac{(x-1)-(x+1)}{(x+1)(x-1)}=\frac{-2}{x^2-1}=\frac{2}{1-x^2}.$$

**Étape 3 — Éliminer les distracteurs.**
B et C sont fausses car le numérateur doit être $-2$ ou, après changement de signe, $2/(1-x^2)$. D omet le facteur $2$ provenant de la différence des deux quotients. Seule A convient.

> **Conclusion.** La bonne réponse est la proposition A : « $\dfrac{2}{1-x^2}$ ».`,
    r`**Étape 1 — Vérifier A.**
A est exactement le théorème de dérivation de $\ln u$ : $u$ dérivable et strictement positive sur $I$ donne $(\ln u)'=\dfrac{u'}{u}$. A est vraie.

**Étape 2 — Réfuter B et D, vérifier C.**
B est fausse : si $u$ ne s'annule pas mais qu'elle prend des valeurs négatives, $\ln u$ n'est pas défini sur les portions où $u<0$. D est fausse pour la même raison : le domaine de $\ln u$ est contenu dans l'ensemble où $u>0$, pas seulement dans le domaine de $u$. C est vraie : $u(x)=x^2+1>0$ et $u'(x)=2x$, d'où $(\ln u)'=\dfrac{2x}{x^2+1}$.

**Étape 3 — Conclure.**
Les affirmations vraies sont A et C.

> **Conclusion.** La bonne réponse est la proposition A : « Si $u$ est dérivable et strictement positive sur $I$, alors $(\ln u)'=\dfrac{u'}{u}$ sur $I$. » et la proposition C : « Si $u(x)=x^2+1$, alors $(\ln u)'=\dfrac{2x}{x^2+1}$ sur $\mathbb{R}$. ».`,
    r`**Étape 1 — Simplifier $f$ avant de dériver.**
Pour $x>0$, la propriété algébrique du logarithme donne
$$f(x)=\ln(x^3)-3\ln x=3\ln x-3\ln x=0.$$
La fonction $f$ est donc identiquement nulle sur $]0,+\infty[$.

**Étape 2 — En déduire la dérivée.**
La dérivée de la fonction nulle est nulle, donc $f'(x)=0$ pour tout $x>0$. En particulier $f'(2)=0$.

**Étape 3 — Vérifier par le calcul direct.**
On a $\left(\ln(x^3)\right)'=\dfrac{3x^2}{x^3}=\dfrac3x$ et $(3\ln x)'=\dfrac3x$, d'où $f'(x)=\dfrac3x-\dfrac3x=0$. On retrouve le même résultat.

**Étape 4 — Conclure.**
La valeur demandée est $0$.

> **Conclusion.** On a $f'(2)=\boxed{0}$.`,
    r`**Étape 1 — Simplifier le logarithme.**
Pour tout réel $x$, les quantités $\sqrt{x^2+1}-x$ et $\sqrt{x^2+1}+x$ sont strictement positives, car $\sqrt{x^2+1}>|x|$. On peut donc écrire
$$f(x)=\ln\left(\sqrt{x^2+1}-x\right)-\ln\left(\sqrt{x^2+1}+x\right).$$

**Étape 2 — Dériver chaque terme.**
Posons $A(x)=\sqrt{x^2+1}$. Alors $A'(x)=\dfrac{x}{\sqrt{x^2+1}}$. Le premier terme donne
$$\frac{A'(x)-1}{A(x)-x}=\frac{\frac{x}{A(x)}-1}{A(x)-x}=\frac{x-A(x)}{A(x)(A(x)-x)}=-\frac{1}{A(x)}.$$
De même, le second terme donne
$$\frac{A'(x)+1}{A(x)+x}=\frac{\frac{x}{A(x)}+1}{A(x)+x}=\frac{x+A(x)}{A(x)(A(x)+x)}=\frac{1}{A(x)}.$$

**Étape 3 — Additionner.**
Ainsi
$$f'(x)=-\frac{1}{A(x)}-\frac{1}{A(x)}=-\frac{2}{\sqrt{x^2+1}}.$$

**Étape 4 — Conclure.**
La dérivée obtenue est définie sur $\mathbb{R}$.

> **Conclusion.** On a $f'(x)=\boxed{-\dfrac{2}{\sqrt{x^2+1}}}$, soit $\text{-2/sqrt(x2+1)}$.`,
    r`**Étape 1 — Calculer la dérivée de $f$.**
On a $f(x)=\ln(x^2+1)$, donc $u(x)=x^2+1>0$ et $u'(x)=2x$. Ainsi
$$f'(x)=\frac{2x}{x^2+1}.$$

**Étape 2 — Traduire la condition de parallélisme.**
Deux droites sont parallèles si et seulement si elles ont le même coefficient directeur. La droite $y=x$ a pour coefficient directeur $1$, donc la tangente au point d'abscisse $a$ est parallèle à cette droite si et seulement si
$$f'(a)=1.$$

**Étape 3 — Résoudre l'équation.**
L'équation devient
$$\frac{2a}{a^2+1}=1\iff 2a=a^2+1\iff a^2-2a+1=0\iff(a-1)^2=0.$$
La seule solution est $a=1$.

**Étape 4 — Vérifier et conclure.**
Au point d'abscisse $1$, $f'(1)=\dfrac{2}{2}=1$, donc la tangente est bien parallèle à $y=x$. La valeur demandée est $1$.

> **Conclusion.** On a $a=\boxed{1}$.`,
    r`**Étape 1 — Développer le logarithme.**
Pour $x>0$, on a $x>0$ et $x+1>0$, donc
$$f(x)=\ln(x(x+1))=\ln x+\ln(x+1).$$

**Étape 2 — Dériver.**
On obtient
$$f'(x)=\frac1x+\frac{1}{x+1}=\frac{x+1+x}{x(x+1)}=\frac{2x+1}{x(x+1)}.$$

**Étape 3 — Éliminer les distracteurs.**
A omet le $2x$ du numérateur. B place le dénominateur au carré, ce qui correspondrait à une dérivée de quotient mal appliquée. C omet le $+1$ dans le numérateur. Seule D est correcte.

> **Conclusion.** La bonne réponse est la proposition D : « $\dfrac{2x+1}{x(x+1)}$ ».`,
    r`**Étape 1 — Vérifier A et B.**
Pour $x>0$, on a $x^3>0$, donc $\ln(x^3)=3\ln x$. Ainsi $f(x)=\ln(x^3)-3\ln x=3\ln x-3\ln x=0$ : A est vraie. En dérivant, $\left(\ln(x^3)\right)'=\dfrac{3x^2}{x^3}=\dfrac3x$, donc la dérivée de $f$ est $\dfrac3x-\dfrac3x=0$ : B est vraie.

**Étape 2 — Réfuter C et vérifier D.**
C est fausse : $\ln(x^2)=2\ln|x|$ pour $x\neq0$, et non $2\ln x$ lorsque $x<0$, car $\ln x$ n'est alors pas défini. D est vraie : le théorème de dérivation de $\ln u$ exige que $u$ soit strictement positive sur l'intervalle d'étude.

**Étape 3 — Conclure.**
Les affirmations vraies sont A, B et D.

> **Conclusion.** La bonne réponse est la proposition A : « Sur $]0,+\infty[$, la fonction $x\mapsto \ln(x^3)-3\ln x$ est identiquement nulle. », la proposition B : « Sur $]0,+\infty[$, sa dérivée est $\dfrac{3}{x}-\dfrac{3}{x}=0$. » et la proposition D : « Pour dériver $\ln(u)$, il faut vérifier que $u$ est strictement positive sur l'intervalle d'étude. ».`,
    r`**Étape 1 — Analyser l'expression $(\ln u)'$.**
La fonction $u$ est dérivable sur $\mathbb{R}$ et strictement positive partout. En particulier, $u(0)>0$ et $u'(0)$ existe. La dérivée de $\ln u$ est le quotient
$$(\ln u)'(x)=\frac{u'(x)}{u(x)}.$$

**Étape 2 — Étudier la définition en $0$.**
Le numérateur $u'(0)$ est un nombre réel bien défini, et le dénominateur $u(0)$ est strictement positif, donc non nul. Le quotient $\dfrac{u'(0)}{u(0)}$ est donc défini. La fonction $(\ln u)'$ est définie en $0$.

**Étape 3 — Conclure.**
Elle ne peut pas ne pas être définie en $0$ sous les hypothèses données. La réponse est non.

> **Conclusion.** La réponse est « non » : $(\ln u)'$ est définie en $0$ car $u(0)>0$.`,
  ],
  "tle-logarithme-p5-s1": [
    r`**Étape 1 — Poser la condition de définition.**
La fonction $f(x)=\ln(x-2)$ est définie si et seulement si son argument est strictement positif :
$$x-2>0\iff x>2.$$

**Étape 2 — Écrire le domaine.**
L'ensemble des réels $x$ tels que $x>2$ est l'intervalle $]2,+\infty[$.

**Étape 3 — Éliminer les distracteurs.**
B est faux car la borne $2$ est exclue : $\ln 0$ n'est pas défini. C est faux car $\ln(x-2)$ n'est pas défini pour $x\le2$. D est faux car pour $x<2$, on a $x-2<0$. Seule la proposition A convient.

> **Conclusion.** La bonne réponse est la proposition A : « $]2,+\infty[$ ».`,
    r`**Étape 1 — Étudier le signe de l'argument.**
Pour tout réel $x$, on a $x^2\ge0$, donc $x^2+1\ge1>0$. L'argument du logarithme est strictement positif pour toute valeur de $x$.

**Étape 2 — Conclure sur le domaine.**
La condition de définition de $\ln(x^2+1)$ est donc vérifiée sur $\mathbb{R}$ tout entier. De plus, $u(x)=x^2+1$ est dérivable et positive, donc $f$ y est même dérivable.

**Étape 3 — Répondre.**
La fonction $f$ est bien définie sur $\mathbb{R}$ : la réponse est oui.

> **Conclusion.** La réponse est « oui » : $x^2+1\ge1>0$ pour tout réel $x$.`,
    r`**Étape 1 — Poser l'inéquation de définition.**
$f(x)=\ln(3-x)$ est définie si et seulement si
$$3-x>0\iff -x>-3\iff x<3.$$

**Étape 2 — Identifier la borne.**
L'ensemble des solutions est $]-\infty,3[$, qui est bien de la forme $]-\infty,a[$ avec $a=3$.

**Étape 3 — Vérifier la borne.**
En $x=3$, l'argument vaut $0$ et $\ln0$ n'est pas défini : la borne $3$ est donc exclue, ce qui correspond à un crochet ouvert. La valeur demandée est $3$.

> **Conclusion.** On a $a=\boxed{3}$.`,
    r`**Étape 1 — Factoriser l'argument.**
On a $x^2-4=(x-2)(x+2)$. La fonction $f(x)=\ln(x^2-4)$ est définie si et seulement si
$$x^2-4>0\iff (x-2)(x+2)>0.$$

**Étape 2 — Résoudre l'inéquation.**
Le produit de deux facteurs est strictement positif lorsque les deux facteurs sont de même signe strict : soit $x<-2$, soit $x>2$. Le domaine est donc $]-\infty,-2[\cup]2,+\infty[$.

**Étape 3 — Éliminer les distracteurs.**
A est faux car sur $[-2,2]$, $x^2-4\le0$. C est faux car aux points $x=\pm2$, l'argument est nul et le logarithme n'est pas défini. D est faux car il oublie l'intervalle $]-\infty,-2[$. Seule B convient.

> **Conclusion.** La bonne réponse est la proposition B : « $]-\infty,-2[\cup]2,+\infty[$ ».`,
    r`**Étape 1 — Factoriser le trinôme.**
On a $x^2-5x+6=(x-2)(x-3)$. La fonction $f(x)=\ln(x^2-5x+6)$ est définie si et seulement si
$$(x-2)(x-3)>0.$$

**Étape 2 — Déterminer les intervalles.**
Le trinôme est du signe de $x^2$, donc positif à l'extérieur des racines $2$ et $3$. Le domaine est
$$]-\infty,2[\cup]3,+\infty[.$$

**Étape 3 — Additionner les bornes finies.**
Les bornes finies de ces deux intervalles sont $2$ et $3$, et
$$2+3=5.$$

**Étape 4 — Conclure.**
La somme demandée vaut $5$.

> **Conclusion.** La somme des bornes vaut $\boxed{5}$.`,
    r`**Étape 1 — Vérifier le domaine.**
Sur $]-\infty,-2[\cup]2,+\infty[$, on a $x^2-4>0$. La fonction $u(x)=x^2-4$ est dérivable et strictement positive sur chacun de ces intervalles, donc $f=\ln u$ y est dérivable.

**Étape 2 — Appliquer la formule.**
On a $u'(x)=2x$, donc
$$f'(x)=\frac{u'(x)}{u(x)}=\frac{2x}{x^2-4}.$$

**Étape 3 — Préciser le domaine de la fonction dérivée.**
La fonction $f'$ est définie sur le domaine de dérivabilité de $f$, c'est-à-dire $]-\infty,-2[\cup]2,+\infty[$. L'expression quotient, elle, est aussi définie sur $]-2,2[$, mais $f$ n'y est pas définie : ce n'est pas le domaine de $f'$.

> **Conclusion.** On a $f'(x)=\boxed{\dfrac{2x}{x^2-4}}$, soit $\text{2*x/(x2-4)}$.`,
    r`**Étape 1 — Déterminer le domaine de $f$.**
$f(x)=\ln(x-1)$ est définie si et seulement si $x-1>0$, soit $x>1$. Son domaine est donc $]1,+\infty[$.

**Étape 2 — Calculer la dérivée et repérer le piège.**
Sur $]1,+\infty[$, on a $f'(x)=\dfrac{1}{x-1}$. L'expression $\dfrac{1}{x-1}$ est définie sur $\mathbb{R}\setminus\{1\}$, qui contient $]1,+\infty[$, mais aussi $]-\infty,1[$ où $f$ n'existe pas.

**Étape 3 — Éliminer les distracteurs.**
A est faux : $f$ n'est pas définie pour $x<1$. B est faux : la fonction $f'$ est définie sur $]1,+\infty[$, pas sur $\mathbb{R}\setminus\{1\}$. D est faux : pour $x<1$, $x-1<0$ et $\ln(x-1)$ n'est pas défini. Seule C distingue correctement le domaine de $f$ et celui de l'expression quotient.

> **Conclusion.** La bonne réponse est la proposition C : « $f$ est définie sur $]1,+\infty[$ et l'expression $\dfrac{1}{x-1}$ est définie sur $\mathbb{R}\setminus\{1\}$. ».`,
    r`**Étape 1 — Vérifier le domaine et dériver.**
Sur $]-\infty,0[\cup]2,+\infty[$, on a $x^2-2x=x(x-2)>0$. La fonction $u(x)=x^2-2x$ est dérivable et positive sur ces intervalles. Avec $u'(x)=2x-2$,
$$f'(x)=\frac{2x-2}{x^2-2x}.$$

**Étape 2 — Évaluer en $4$.**
Le réel $4$ appartient bien au domaine de $f$. On remplace $x$ par $4$ :
$$f'(4)=\frac{2\times4-2}{4^2-2\times4}=\frac{8-2}{16-8}=\frac68=\frac34=0{,}75.$$

**Étape 3 — Conclure.**
La valeur demandée est $0{,}75$.

> **Conclusion.** On a $f'(4)=\boxed{0.75}$.`,
    r`**Étape 1 — Déterminer le domaine de $f$.**
$f(x)=\ln\left(\dfrac{x-2}{x+3}\right)$ est définie si et seulement si $\dfrac{x-2}{x+3}>0$. Le quotient est strictement positif lorsque $x-2$ et $x+3$ ont le même signe strict, c'est-à-dire $x<-3$ ou $x>2$.

**Étape 2 — Simplifier puis dériver.**
Sur ce domaine, on a
$$f(x)=\ln(x-2)-\ln(x+3)$$
car les deux arguments $x-2$ et $x+3$ sont alors strictement positifs. Donc
$$f'(x)=\frac{1}{x-2}-\frac{1}{x+3}=\frac{(x+3)-(x-2)}{(x-2)(x+3)}=\frac{5}{(x-2)(x+3)}.$$

**Étape 3 — Conclure.**
La dérivée est définie sur le domaine de $f$, c'est-à-dire $]-\infty,-3[\cup]2,+\infty[$.

> **Conclusion.** On a $f'(x)=\boxed{\dfrac{5}{(x-2)(x+3)}}$, soit $\text{5/((x-2)*(x+3))}$.`,
    r`**Étape 1 — Vérifier A.**
$f(x)=\ln(x^2-1)$ est définie si et seulement si $x^2-1>0$, c'est-à-dire $x<-1$ ou $x>1$. Son domaine est donc $]-\infty,-1[\cup]1,+\infty[$. A est vraie.

**Étape 2 — Vérifier B.**
L'expression $\dfrac{2x}{x^2-1}$ est définie lorsque $x^2-1\neq0$, c'est-à-dire $x\neq-1$ et $x\neq1$. Son ensemble de définition est $\mathbb{R}\setminus\{-1,1\}$. B est vraie.

**Étape 3 — Réfuter C et D.**
C est fausse : bien que le quotient $\dfrac{2x}{x^2-1}$ soit défini sur $]-1,1[$, la fonction $f$ n'y est pas définie car $x^2-1<0$. On ne peut pas dériver une fonction qui n'existe pas. D est fausse car $x^2-1$ n'est pas strictement positif sur $\mathbb{R}$.

**Étape 4 — Conclure.**
Les affirmations vraies sont A et B.

> **Conclusion.** La bonne réponse est la proposition A : « Le domaine de $f$ est $]-\infty,-1[\cup]1,+\infty[$. » et la proposition B : « L'expression $\dfrac{2x}{x^2-1}$ est définie sur $\mathbb{R}\setminus\{-1,1\}$. ».`,
    r`**Étape 1 — Résoudre l'inéquation $\sin x>0$.**
La fonction $f(x)=\ln(\sin x)$ est définie si et seulement si $\sin x>0$. Sur un cercle trigonométrique, $\sin x>0$ lorsque $x$ appartient à un intervalle de la forme $]2k\pi,(2k+1)\pi[$, avec $k\in\mathbb{Z}$.

**Étape 2 — Exprimer le domaine.**
Le domaine est donc la réunion
$$\bigcup_{k\in\mathbb{Z}}]2k\pi,(2k+1)\pi[.$$
Sur chacun de ces intervalles, $\sin x>0$ et $\sin$ est dérivable, donc $f$ y est dérivable.

**Étape 3 — Éliminer les distracteurs.**
A est faux car $\sin x$ s'annule et devient négatif. B est faux car il inclut les intervalles où $\sin x<0$, où $\ln(\sin x)$ n'est pas défini. D correspond aux intervalles où $\sin x<0$, où $f$ n'est pas définie. Seule C convient.

> **Conclusion.** La bonne réponse est la proposition C : « $\bigcup_{k\in\mathbb{Z}}]2k\pi,(2k+1)\pi[$ ».`,
    r`**Étape 1 — Déterminer le domaine de $f$.**
Pour que $x\sqrt{x}$ soit défini et strictement positif, il faut $x>0$ (la racine carrée exige $x\ge0$ et le produit s'annule en $0$). Ainsi $D=]0,+\infty[$.

**Étape 2 — Simplifier l'expression.**
Pour $x>0$,
$$x\sqrt{x}=x\times x^{1/2}=x^{3/2}.$$
Donc
$$f(x)=\ln\left(x^{3/2}\right)=\frac32\ln x.$$

**Étape 3 — Dériver.**
Sur $]0,+\infty[$,
$$f'(x)=\frac32\times\frac1x=\frac{3}{2x}.$$
On peut aussi retrouver ce résultat en écrivant $f(x)=\ln x+\ln\sqrt{x}=\ln x+\frac12\ln x$.

**Étape 4 — Conclure.**
La dérivée est définie sur $]0,+\infty[$.

> **Conclusion.** On a $f'(x)=\boxed{\dfrac{3}{2x}}$, soit $\text{3/(2*x)}$.`,
    r`**Étape 1 — Déterminer le domaine de $f$.**
On factorise $x^2-3x+2=(x-1)(x-2)$. La fonction $f(x)=\ln(x^2-3x+2)$ est définie si et seulement si $(x-1)(x-2)>0$, c'est-à-dire $x<1$ ou $x>2$.

**Étape 2 — Calculer la dérivée.**
Sur ce domaine, $u(x)=x^2-3x+2$ est positive et $u'(x)=2x-3$, donc
$$f'(x)=\frac{2x-3}{x^2-3x+2}.$$

**Étape 3 — Évaluer en $3$.**
Le réel $3$ appartient au domaine car $3>2$. On a
$$f'(3)=\frac{2\times3-3}{3^2-3\times3+2}=\frac{6-3}{9-9+2}=\frac32=1{,}5.$$

**Étape 4 — Conclure.**
La valeur demandée est $1{,}5$.

> **Conclusion.** On a $f'(3)=\boxed{1.5}$.`,
    r`**Étape 1 — Vérifier A et B.**
A : $x^2-9=(x-3)(x+3)>0$ si et seulement si $x<-3$ ou $x>3$. Le domaine de $f(x)=\ln(x^2-9)$ est donc $]-\infty,-3[\cup]3,+\infty[$. A est vraie. B : le quotient $\dfrac{2x}{x^2-9}$ est défini lorsque $x\neq\pm3$, soit sur $\mathbb{R}\setminus\{-3,3\}$. Cet ensemble contient strictement $]-\infty,-3[\cup]3,+\infty[$, car il contient aussi $]-3,3[$. B est vraie.

**Étape 2 — Réfuter C et vérifier D.**
C est fausse : sur $]-3,3[$, on a $x^2-9<0$ et $f(x)=\ln(x^2-9)$ n'est pas défini ; on ne peut donc pas y dériver $f$. D : $x^2+9\ge9>0$, donc $f$ est définie et dérivable sur $\mathbb{R}$, et $f'(x)=\dfrac{2x}{x^2+9}$ est définie sur $\mathbb{R}$. D est vraie.

**Étape 3 — Conclure.**
Les affirmations vraies sont A, B et D.

> **Conclusion.** La bonne réponse est la proposition A : « Pour $f(x)=\ln(x^2-9)$, le domaine de $f$ est $]-\infty,-3[\cup]3,+\infty[$. », la proposition B : « Le quotient $\dfrac{2x}{x^2-9}$ est défini sur $\mathbb{R}\setminus\{-3,3\}$, qui contient strictement le domaine de $f$. » et la proposition D : « Pour $f(x)=\ln(x^2+9)$, $f$ et $f'$ sont définies sur $\mathbb{R}$. ».`,
    r`**Étape 1 — Déterminer le domaine de définition.**
L'argument est $\dfrac{x}{\sqrt{x^2+1}}$. Le dénominateur $\sqrt{x^2+1}$ est toujours strictement positif. Le quotient est donc strictement positif si et seulement si $x>0$. Ainsi $f$ est définie sur $]0,+\infty[$.

**Étape 2 — Simplifier $f$ sur son domaine.**
Pour $x>0$, on a
$$f(x)=\ln x-\ln\sqrt{x^2+1}=\ln x-\frac12\ln(x^2+1).$$

**Étape 3 — Dériver.**
Sur $]0,+\infty[$,
$$f'(x)=\frac1x-\frac12\times\frac{2x}{x^2+1}=\frac1x-\frac{x}{x^2+1}.$$
En réduisant au même dénominateur,
$$f'(x)=\frac{x^2+1-x^2}{x(x^2+1)}=\frac{1}{x(x^2+1)}.$$

**Étape 4 — Conclure.**
La dérivée est définie sur $]0,+\infty[$.

> **Conclusion.** On a $f'(x)=\boxed{\dfrac{1}{x(x^2+1)}}$, soit $\text{1/(x*(x2+1))}$.`,
    r`**Étape 1 — Traduire la condition « définie sur $\mathbb{R}$ ».**
$f_m(x)=\ln(x^2+mx+1)$ est définie sur $\mathbb{R}$ si et seulement si
$$x^2+mx+1>0\quad\text{pour tout réel }x.$$
Comme le coefficient de $x^2$ est $1>0$, ce trinôme est strictement positif sur $\mathbb{R}$ si et seulement si son discriminant est strictement négatif :
$$\Delta=m^2-4<0.$$

**Étape 2 — Résoudre l'inéquation en $m$.**
On a
$$m^2-4<0\iff -2<m<2.$$

**Étape 3 — Compter les entiers.**
Les entiers $m$ tels que $-2<m<2$ sont $-1$, $0$ et $1$. Il y en a donc $3$.

**Étape 4 — Conclure.**
Le nombre d'entiers demandé est $3$.

> **Conclusion.** Il y a $\boxed{3}$ entiers $m$ qui conviennent.`,
    r`**Étape 1 — Utiliser la forme canonique.**
Pour tout réel $x$,
$$x^2-2x+a=(x-1)^2+a-1.$$
La fonction $f_a(x)=\ln(x^2-2x+a)$ est définie sur $\mathbb{R}$ si et seulement si $x^2-2x+a>0$ pour tout $x$, c'est-à-dire
$$(x-1)^2+a-1>0\quad\text{pour tout }x.$$

**Étape 2 — Identifier la condition sur $a$.**
Le minimum de $(x-1)^2+a-1$ est atteint en $x=1$ et vaut $a-1$. Pour que ce minimum soit strictement positif, il faut et il suffit que
$$a-1>0\iff a>1.$$

**Étape 3 — Trouver le plus petit entier.**
Le plus petit entier strictement supérieur à $1$ est $2$. Pour $a=2$, l'argument vaut $(x-1)^2+1\ge1>0$.

**Étape 4 — Conclure.**
Le plus petit entier convenable est $2$.

> **Conclusion.** On a $a=\boxed{2}$.`,
    r`**Étape 1 — Déterminer le domaine de $f$ et le domaine du quotient.**
On factorise $x^2-4x+3=(x-1)(x-3)$. La fonction $f(x)=\ln(x^2-4x+3)$ est définie si et seulement si $(x-1)(x-3)>0$, soit $x<1$ ou $x>3$. Son domaine est donc $]-\infty,1[\cup]3,+\infty[$. En revanche, le quotient $\dfrac{2x-4}{x^2-4x+3}$ est défini dès que son dénominateur est non nul, c'est-à-dire pour $x\notin\{1,3\}$.

**Étape 2 — Comparer les deux ensembles.**
L'ensemble de définition du quotient est $\mathbb{R}\setminus\{1,3\}=]-\infty,1[\cup]1,3[\cup]3,+\infty[$. Il contient strictement le domaine de $f$, car il contient en plus l'intervalle $]1,3[$.

**Étape 3 — Éliminer les distracteurs.**
A et B donnent un mauvais domaine pour $f$. C est faux : sur $]-\infty,1[\cup]3,+\infty[$, le quotient est défini, mais son ensemble de définition est plus large. D décrit correctement la situation.

> **Conclusion.** La bonne réponse est la proposition D : « Domaine de $f$ : $]-\infty,1[\cup]3,+\infty[$ ; domaine du quotient : $\mathbb{R}\setminus\{1,3\}$. ».`,
    r`**Étape 1 — Vérifier A.**
$f(x)=\ln(u(x))$ est définie si et seulement si l'argument du logarithme est strictement positif, c'est-à-dire $u(x)>0$. A est vraie.

**Étape 2 — Réfuter B et D, vérifier C.**
B est fausse : si $u(x)<0$, le quotient $\dfrac{u'(x)}{u(x)}$ peut être défini, mais $f(x)=\ln(u(x))$ ne l'est pas, donc $f$ n'y est pas dérivable. Le domaine de $f'$ est une partie de celui de $f$, où $u>0$. D est fausse pour la même raison : pour $f(x)=\ln(\sin x)$, la fonction $f$ n'est définie et dérivable que là où $\sin x>0$, et non partout où $\sin x\neq0$. C est vraie : $f(x)=\ln(x^2)$ est définie sur $\mathbb{R}^*$ et $f'(x)=\dfrac{2x}{x^2}=\dfrac2x$, qui est définie sur $\mathbb{R}^*$.

**Étape 3 — Conclure.**
Les affirmations vraies sont A et C.

> **Conclusion.** La bonne réponse est la proposition A : « Si $f(x)=\ln(u(x))$, son domaine est l'ensemble des $x$ tels que $u(x)>0$. » et la proposition C : « Pour $f(x)=\ln(x^2)$, on a $f'(x)=\dfrac{2x}{x^2}=\dfrac2x$ sur $\mathbb{R}^*$, et le domaine de $f'$ coïncide avec celui de $f$. ».`,
    r`**Étape 1 — Déterminer les deux domaines.**
Pour $f(x)=\ln(x^2-1)$, la condition est $x^2-1>0$, donc le domaine de dérivabilité de $f$ est
$$]-\infty,-1[\cup]1,+\infty[.$$
Pour $q(x)=\dfrac{2x}{x^2-1}$, la seule condition est $x^2-1\neq0$, donc l'ensemble de définition de $q$ est
$$\mathbb{R}\setminus\{-1,1\}=]-\infty,-1[\cup]-1,1[\cup]1,+\infty[.$$

**Étape 2 — Comparer.**
L'ensemble de définition de $q$ contient strictement le domaine de dérivabilité de $f$ : il contient en plus l'intervalle $]-1,1[$, où $f$ n'est pas définie. Les deux ensembles ne sont donc pas égaux.

**Étape 3 — Conclure.**
La réponse est non.

> **Conclusion.** La réponse est « non » : $q$ est définie sur $\mathbb{R}\setminus\{-1,1\}$, tandis que $f'$ est définie sur $]-\infty,-1[\cup]1,+\infty[$.`,
  ],
  "tle-logarithme-p5-s2": [
    r`**Étape 1 — Distinguer selon le signe de $u$.**
La fonction $u$ est dérivable et ne s'annule pas sur l'intervalle $I$. Comme $u$ est continue et ne s'annule pas, elle garde un signe constant sur $I$. Si $u>0$ sur $I$, alors $\ln\lvert u\rvert=\ln u$ et la dérivée vaut $\dfrac{u'}{u}$. Si $u<0$ sur $I$, alors $\ln\lvert u\rvert=\ln(-u)$ et la dérivée vaut $\dfrac{-u'}{-u}=\dfrac{u'}{u}$.

**Étape 2 — Éliminer les distracteurs.**
B omet de multiplier par $u'$ : c'est la dérivée de $\ln\lvert u\rvert$ seulement si $u'=1$. C est faux car la dérivée de $\ln(-u)$ redonne un signe positif après simplification. D est faux car le dénominateur est $u$ et non $\lvert u\rvert$. Seule A convient.

**Étape 3 — Conclure.**
La dérivée de $\ln\lvert u\rvert$ est $\dfrac{u'}{u}$.

> **Conclusion.** La bonne réponse est la proposition A : « $\dfrac{u'}{u}$ ».`,
    r`**Étape 1 — Calculer la dérivée sur $\mathbb{R}^*$.**
Pour $x>0$, $\ln\lvert x\rvert=\ln x$, de dérivée $\dfrac1x$. Pour $x<0$, $\ln\lvert x\rvert=\ln(-x)$, de dérivée $\dfrac{-1}{-x}=\dfrac1x$. Ainsi
$$f'(x)=\frac1x\quad\text{pour tout }x\neq0.$$

**Étape 2 — Évaluer en $2$.**
Le réel $2$ appartient à $\mathbb{R}^*$, donc
$$f'(2)=\frac12=0{,}5.$$

**Étape 3 — Conclure.**
La valeur demandée est $0{,}5$.

> **Conclusion.** On a $f'(2)=\boxed{0.5}$.`,
    r`**Étape 1 — Appliquer la formule d'extension.**
La fonction $u(x)=x$ est dérivable sur $\mathbb{R}^*$ et ne s'y annule pas. Le théorème de dérivation de $\ln\lvert u\rvert$ donne
$$\left(\ln\lvert x\rvert\right)'=\frac{u'(x)}{u(x)}=\frac{1}{x}.$$

**Étape 2 — Vérifier sur chaque intervalle.**
Sur $]0,+\infty[$, $\ln\lvert x\rvert=\ln x$, de dérivée $\dfrac1x$. Sur $]-\infty,0[$, $\ln\lvert x\rvert=\ln(-x)$, de dérivée $\dfrac{-1}{-x}=\dfrac1x$. Les deux cas donnent le même résultat.

**Étape 3 — Conclure.**
La dérivée est définie sur $\mathbb{R}^*$.

> **Conclusion.** On a $f'(x)=\boxed{\dfrac1x}$, soit $\text{1/x}$.`,
    r`**Étape 1 — Poser la condition de définition.**
La fonction $f(x)=\ln\lvert x-1\rvert$ est définie si et seulement si son argument est strictement positif :
$$\lvert x-1\rvert>0\iff x-1\neq0\iff x\neq1.$$

**Étape 2 — Écrire le domaine.**
L'ensemble des réels différents de $1$ est $\mathbb{R}\setminus\{1\}$. En particulier, $x=0$ est autorisé car $\lvert0-1\rvert=1>0$.

**Étape 3 — Éliminer les distracteurs.**
A exclut inutilement $0$. C et D ne considèrent qu'un seul côté de $1$, alors que la valeur absolue rend l'argument positif des deux côtés. Seule B convient.

> **Conclusion.** La bonne réponse est la proposition B : « $\mathbb{R}\setminus\{1\}$ ».`,
    r`**Étape 1 — Calculer la dérivée.**
La fonction $u(x)=2x+1$ est dérivable et ne s'annule pas sur $\mathbb{R}\setminus\left\{-\dfrac12\right\}$. Donc
$$f'(x)=\frac{u'(x)}{u(x)}=\frac{2}{2x+1}.$$

**Étape 2 — Évaluer en $0$.**
Le réel $0$ n'est pas la valeur interdite $-\dfrac12$. On obtient
$$f'(0)=\frac{2}{2\times0+1}=\frac21=2.$$

**Étape 3 — Conclure.**
La valeur demandée est $2$.

> **Conclusion.** On a $f'(0)=\boxed{2}$.`,
    r`**Étape 1 — Vérifier les hypothèses.**
La fonction $u(x)=x^2-1$ est dérivable sur $\mathbb{R}$. Elle s'annule en $x=-1$ et $x=1$, et ne s'annule pas sur $\mathbb{R}\setminus\{-1,1\}$. Sur chacun des intervalles $]-\infty,-1[$, $]-1,1[$ et $]1,+\infty[$, on peut donc appliquer la formule de dérivation de $\ln\lvert u\rvert$.

**Étape 2 — Calculer la dérivée.**
Avec $u'(x)=2x$,
$$f'(x)=\frac{u'(x)}{u(x)}=\frac{2x}{x^2-1}.$$

**Étape 3 — Conclure.**
Cette expression est définie sur $\mathbb{R}\setminus\{-1,1\}$.

> **Conclusion.** On a $f'(x)=\boxed{\dfrac{2x}{x^2-1}}$, soit $\text{2*x/(x2-1)}$.`,
    r`**Étape 1 — Vérifier la dérivabilité sur $\mathbb{R}^*$.**
Sur $]0,+\infty[$, $f(x)=\ln\lvert x\rvert=\ln x$, donc $f'(x)=\dfrac1x$. Sur $]-\infty,0[$, $f(x)=\ln(-x)$, donc $f'(x)=\dfrac{-1}{-x}=\dfrac1x$. Ainsi $f'(x)=\dfrac1x$ pour tout $x\neq0$.

**Étape 2 — Éliminer les distracteurs.**
B est faux : sur $]-\infty,0[$, $x<0$ mais $-x>0$, donc $\ln\lvert x\rvert=\ln(-x)$ est bien définie et dérivable. C est faux car la dérivée de $\ln(-x)$ est $\dfrac{-1}{-x}=\dfrac1x$, sans signe moins. D est faux par le calcul précédent. A est exacte : la fonction dérivée $f'$ est définie sur $\mathbb{R}^*$.

**Étape 3 — Conclure.**
La proposition correcte est A.

> **Conclusion.** La bonne réponse est la proposition A : « $f'(x)=\dfrac1x$ sur $\mathbb{R}^*$, et $f'$ est définie sur $\mathbb{R}^*$. ».`,
    r`**Étape 1 — Justifier la dérivabilité en $3$.**
La fonction $u(x)=x^2-4$ est dérivable et $u(3)=9-4=5\neq0$. La fonction $f(x)=\ln\lvert u(x)\rvert$ est donc dérivable au voisinage de $3$, et
$$f'(x)=\frac{u'(x)}{u(x)}=\frac{2x}{x^2-4}.$$

**Étape 2 — Évaluer en $3$.**
$$f'(3)=\frac{2\times3}{3^2-4}=\frac{6}{9-4}=\frac65=1{,}2.$$

**Étape 3 — Conclure.**
La valeur demandée est $1{,}2$.

> **Conclusion.** On a $f'(3)=\boxed{1.2}$.`,
    r`**Étape 1 — Se placer là où $\sin x\neq0$.**
Sur chaque intervalle où $\sin x\neq0$, la fonction $u(x)=\sin x$ est dérivable et ne s'annule pas. La fonction $f(x)=\ln\lvert\sin x\rvert$ y est donc dérivable et
$$f'(x)=\frac{u'(x)}{u(x)}=\frac{\cos x}{\sin x}.$$

**Étape 2 — Vérifier sur un exemple.**
Pour $x\in\left]0,\dfrac{\pi}{2}\right[$, $\sin x>0$ et $f(x)=\ln(\sin x)$, dont la dérivée est $\dfrac{\cos x}{\sin x}$. Pour $x\in\left]\pi,\dfrac{3\pi}{2}\right[$, $\sin x<0$ et $\ln\lvert\sin x\rvert=\ln(-\sin x)$, de dérivée $\dfrac{-\cos x}{-\sin x}=\dfrac{\cos x}{\sin x}$.

**Étape 3 — Conclure.**
L'expression obtenue est $\dfrac{\cos x}{\sin x}$.

> **Conclusion.** On a $f'(x)=\boxed{\dfrac{\cos x}{\sin x}}$, soit $\text{cos(x)/sin(x)}$.`,
    r`**Étape 1 — Vérifier A et B.**
A : $u(x)=x$ est dérivable et ne s'annule pas sur $\mathbb{R}^*$, donc $\ln\lvert x\rvert$ y est dérivable. A est vraie. B : $u(x)=x-2$ est dérivable et ne s'annule pas sur $\mathbb{R}\setminus\{2\}$, donc $\ln\lvert x-2\rvert$ y est dérivable. B est vraie.

**Étape 2 — Vérifier C et D.**
C : $u(x)=x^2+1\ge1>0$ est dérivable sur $\mathbb{R}$, donc $\ln\lvert x^2+1\rvert=\ln(x^2+1)$ est dérivable sur $\mathbb{R}$. C est vraie. D : en $x=1$, on a $x^2-1=0$, donc $\ln\lvert x^2-1\rvert=\ln0$ n'est pas défini ; la fonction n'est pas dérivable sur $\mathbb{R}$ tout entier. D est fausse.

**Étape 3 — Conclure.**
Les fonctions dérivables sur l'ensemble indiqué sont celles des propositions A, B et C.

> **Conclusion.** La bonne réponse est la proposition A : « $x\mapsto \ln\lvert x\rvert$ sur $\mathbb{R}^*$ », la proposition B : « $x\mapsto \ln\lvert x-2\rvert$ sur $\mathbb{R}\setminus\{2\}$ » et la proposition C : « $x\mapsto \ln\lvert x^2+1\rvert$ sur $\mathbb{R}$ ».`,
    r`**Étape 1 — Factoriser et étudier le signe.**
On a $x^2-3x+2=(x-1)(x-2)$. La fonction $f(x)=\ln\lvert x^2-3x+2\rvert$ est définie si et seulement si
$$\lvert(x-1)(x-2)\rvert>0\iff (x-1)(x-2)\neq0\iff x\neq1\text{ et }x\neq2.$$

**Étape 2 — Justifier la dérivabilité.**
La fonction $u(x)=x^2-3x+2$ est un polynôme, donc dérivable sur $\mathbb{R}$. Elle ne s'annule qu'en $1$ et $2$. Sur chacun des intervalles $]-\infty,1[$, $]1,2[$ et $]2,+\infty[$, $u$ ne s'annule pas et $\ln\lvert u\rvert$ est dérivable.

**Étape 3 — Éliminer les distracteurs.**
A est faux car $f$ n'est pas définie en $1$ et $2$. B oublie l'intervalle $]1,2[$ où $\lvert u\rvert>0$. D oublie les deux intervalles extérieurs. Seule C convient.

> **Conclusion.** La bonne réponse est la proposition C : « $\mathbb{R}\setminus\{1,2\}$ ».`,
    r`**Étape 1 — Vérifier que $u$ ne s'annule pas.**
Posons $u(x)=x^2-2x=x(x-2)$. La fonction $f(x)=\ln\lvert u(x)\rvert$ est définie lorsque $u(x)\neq0$, c'est-à-dire sur $\mathbb{R}\setminus\{0,2\}$. Sur ce domaine, $u$ est dérivable et ne s'annule pas.

**Étape 2 — Appliquer la formule.**
On a $u'(x)=2x-2$, donc
$$f'(x)=\frac{u'(x)}{u(x)}=\frac{2x-2}{x^2-2x}.$$

**Étape 3 — Conclure.**
La dérivée est définie sur $\mathbb{R}\setminus\{0,2\}$.

> **Conclusion.** On a $f'(x)=\boxed{\dfrac{2x-2}{x^2-2x}}$, soit $\text{(2*x-2)/(x2-2*x)}$.`,
    r`**Étape 1 — Justifier la dérivabilité en $0$.**
La fonction $u(x)=x^2-3x+2$ est dérivable et $u(0)=2\neq0$. Donc $f(x)=\ln\lvert u(x)\rvert$ est dérivable au voisinage de $0$ et
$$f'(x)=\frac{u'(x)}{u(x)}=\frac{2x-3}{x^2-3x+2}.$$

**Étape 2 — Évaluer en $0$.**
$$f'(0)=\frac{2\times0-3}{0^2-3\times0+2}=\frac{-3}{2}=-1{,}5.$$

**Étape 3 — Vérifier le signe.**
Au voisinage de $0$, $u(x)>0$, donc $f(x)=\ln(x^2-3x+2)$. La dérivée de $\ln u$ est bien $\dfrac{u'}{u}$, et le résultat négatif est cohérent avec $u'(0)=-3<0$. La valeur demandée est $-1{,}5$.

> **Conclusion.** On a $f'(0)=\boxed{-1.5}$.`,
    r`**Étape 1 — Vérifier A.**
A est le théorème d'extension : si $u$ est dérivable et ne s'annule pas sur $I$, alors $u$ garde un signe constant sur $I$ et, sur chaque portion, $\ln\lvert u\rvert$ a pour dérivée $\dfrac{u'}{u}$. A est vraie.

**Étape 2 — Vérifier B et C, réfuter D.**
Sur $]0,+\infty[$, $\ln\lvert x\rvert=\ln x$ est une primitive de $\dfrac1x$ car sa dérivée est $\dfrac1x$. B est vraie. Sur $]-\infty,0[$, $\ln\lvert x\rvert=\ln(-x)$ a pour dérivée $\dfrac{-1}{-x}=\dfrac1x$. C est vraie. D est fausse : $\ln\lvert x\rvert$ tend vers $-\infty$ quand $x$ tend vers $0$ et n'est même pas définie en $0$.

**Étape 3 — Conclure.**
Les affirmations vraies sont A, B et C.

> **Conclusion.** La bonne réponse est la proposition A : « Si $u$ est dérivable et ne s'annule pas sur $I$, alors $(\ln\lvert u\rvert)'=\dfrac{u'}{u}$ sur $I$. », la proposition B : « Sur $]0,+\infty[$, $\ln\lvert x\rvert$ est une primitive de $\dfrac1x$. » et la proposition C : « Sur $]-\infty,0[$, $\ln\lvert x\rvert$ est une primitive de $\dfrac1x$. ».`,
    r`**Étape 1 — Simplifier $f$ sur $\mathbb{R}^*$.**
Pour $x\neq0$, on a $x^2+1>0$ et $\lvert x\rvert>0$, donc
$$f(x)=\ln(x^2+1)-\ln\lvert x\rvert.$$

**Étape 2 — Dériver chaque terme.**
La dérivée de $\ln(x^2+1)$ est $\dfrac{2x}{x^2+1}$, et celle de $\ln\lvert x\rvert$ est $\dfrac1x$. Ainsi
$$f'(x)=\frac{2x}{x^2+1}-\frac1x.$$

**Étape 3 — Réduire au même dénominateur.**
Le dénominateur commun est $x(x^2+1)$ :
$$f'(x)=\frac{2x^2-(x^2+1)}{x(x^2+1)}=\frac{x^2-1}{x(x^2+1)}.$$

**Étape 4 — Conclure.**
La dérivée est définie sur $\mathbb{R}^*$.

> **Conclusion.** On a $f'(x)=\boxed{\dfrac{x^2-1}{x(x^2+1)}}$, soit $\text{(x2-1)/(x*(x2+1))}$.`,
    r`**Étape 1 — Calculer la dérivée de $f_a$.**
La fonction $u(x)=x^2-ax=x(x-a)$ est dérivable et ne s'annule pas sur $\mathbb{R}\setminus\{0,a\}$. Donc
$$f_a'(x)=\frac{2x-a}{x^2-ax}.$$

**Étape 2 — Écrire l'équation $f_a'(2)=3$.**
Le réel $2$ doit appartenir au domaine, ce qui exclut $a=2$ et $a=0$. L'équation devient
$$\frac{2\times2-a}{2^2-2a}=3\iff \frac{4-a}{4-2a}=3.$$
Le dénominateur est non nul car $a\neq2$. En multipliant par $4-2a$,
$$4-a=3(4-2a)=12-6a.$$

**Étape 3 — Résoudre.**
On obtient
$$4-a=12-6a\iff 5a=8\iff a=\frac85=1{,}6.$$
Cette valeur est différente de $0$ et de $2$, donc $2$ est bien dans le domaine de $f_a$.

**Étape 4 — Vérifier et conclure.**
Pour $a=1{,}6$, $f_a'(2)=\dfrac{4-1{,}6}{4-3{,}2}=\dfrac{2{,}4}{0{,}8}=3$. La valeur demandée est $1{,}6$.

> **Conclusion.** On a $a=\boxed{1.6}$.`,
    r`**Étape 1 — Calculer la dérivée.**
La fonction $u(x)=x^2-5x+6=(x-2)(x-3)$ est dérivable et ne s'annule pas sur $\mathbb{R}\setminus\{2,3\}$. Ainsi
$$f'(x)=\frac{2x-5}{x^2-5x+6}.$$

**Étape 2 — Résoudre $f'(x)=0$.**
Le dénominateur est non nul sur le domaine de $f'$. Donc
$$f'(x)=0\iff 2x-5=0\iff x=\frac52=2{,}5.$$
Ce réel n'est ni $2$ ni $3$, donc il appartient bien au domaine.

**Étape 3 — Vérifier l'unicité.**
L'équation du numérateur est du premier degré, elle admet donc une seule solution. La valeur demandée est $2{,}5$.

> **Conclusion.** On a $x=\boxed{2.5}$.`,
    r`**Étape 1 — Déterminer le domaine de $f$.**
On a $f(x)=\ln\lvert x^2-1\rvert$. La condition de définition est $\lvert x^2-1\rvert>0$, c'est-à-dire $x^2-1\neq0$, donc $x\neq-1$ et $x\neq1$. Le domaine est $\mathbb{R}\setminus\{-1,1\}$, plus large que $]-\infty,-1[\cup]1,+\infty[$ car $\lvert x^2-1\rvert$ est positive aussi sur $]-1,1[$.

**Étape 2 — Calculer la dérivée.**
Sur chacun des intervalles où $u(x)=x^2-1$ ne s'annule pas, la formule d'extension donne
$$f'(x)=\frac{u'(x)}{u(x)}=\frac{2x}{x^2-1}.$$

**Étape 3 — Éliminer les distracteurs.**
A est faux car $\ln0$ n'est pas défini en $\pm1$ et le dénominateur s'annule. B est faux car $f$ est aussi définie sur $]-1,1[$. C est faux : la dérivée de $\ln\lvert u\rvert$ est $\dfrac{u'}{u}$, sans signe moins. D est exacte.

> **Conclusion.** La bonne réponse est la proposition D : « $f$ est définie sur $\mathbb{R}\setminus\{-1,1\}$ et $f'(x)=\dfrac{2x}{x^2-1}$. ».`,
    r`**Étape 1 — Vérifier A et C.**
A est vraie : pour $x\neq0$, $\ln\lvert x\rvert$ est dérivable et sa dérivée est $\dfrac1x$. C est vraie : $u(x)=x^2-1$ est dérivable et ne s'annule pas sur $\mathbb{R}\setminus\{-1,1\}$, donc $(\ln\lvert u\rvert)'=\dfrac{2x}{x^2-1}$ sur ce domaine.

**Étape 2 — Réfuter B et D.**
B est fausse : quand $x$ tend vers $0$, $\lvert x\rvert$ tend vers $0^+$, donc $\ln\lvert x\rvert$ tend vers $-\infty$ ; la fonction n'a pas de limite finie en $0$. D est fausse : sur $]-\infty,0[$, $\ln\lvert x\rvert=\ln(-x)$, qui est dérivable de dérivée $\dfrac1x$.

**Étape 3 — Conclure.**
Les affirmations vraies sont A et C.

> **Conclusion.** La bonne réponse est la proposition A : « Pour tout $x\neq0$, $\ln\lvert x\rvert$ est dérivable et $(\ln\lvert x\rvert)'=\dfrac1x$. » et la proposition C : « Pour $u(x)=x^2-1$, $(\ln\lvert u\rvert)'=\dfrac{2x}{x^2-1}$ sur $\mathbb{R}\setminus\{-1,1\}$. ».`,
    r`**Étape 1 — Calculer la dérivée de $f$.**
Sur $\mathbb{R}\setminus\{0,2\}$, on a $u(x)=x^2-2x\neq0$ et
$$f'(x)=\frac{2x-2}{x^2-2x}.$$

**Étape 2 — Écrire l'équation $f'(a)=1$.**
On cherche $a\notin\{0,2\}$ tel que
$$\frac{2a-2}{a^2-2a}=1.$$
En multipliant par $a^2-2a$ non nul,
$$2a-2=a^2-2a\iff a^2-4a+2=0.$$

**Étape 3 — Résoudre l'équation.**
Le discriminant est
$$\Delta=(-4)^2-4\times1\times2=16-8=8>0.$$
Il y a donc deux solutions réelles :
$$a_1=\frac{4-\sqrt8}{2}=2-\sqrt2,\qquad a_2=\frac{4+\sqrt8}{2}=2+\sqrt2.$$
Aucune n'est égale à $0$ ou $2$, donc toutes deux appartiennent au domaine de $f'$.

**Étape 4 — Conclure.**
Il existe bien un réel $a$ tel que $f'(a)=1$ ; la réponse est oui.

> **Conclusion.** La réponse est « oui » : l'équation $f'(a)=1$ admet les solutions $a=2-\sqrt2$ et $a=2+\sqrt2$.`,
  ],
  "tle-logarithme-p5-s3": [
    r`**Étape 1 — Reconnaître une croissance comparée.**
Quand $x$ tend vers $0$ par valeurs positives, $\ln x$ tend vers $-\infty$ et $x$ tend vers $0$. Le produit $x\ln x$ est une forme indéterminée $0\times(-\infty)$, mais le théorème des croissances comparées donne
$$\lim_{x\to0^+}x\ln x=0.$$

**Étape 2 — Éliminer les distracteurs.**
B $1$ est faux : la limite n'est pas $1$. C $-\infty$ est faux : la décroissance de $x$ l'emporte sur la divergence de $\ln x$. D $+\infty$ est faux car pour $0<x<1$, $\ln x<0$ donc $x\ln x<0$. Seule A convient.

**Étape 3 — Conclure.**
La limite vaut $0$.

> **Conclusion.** La bonne réponse est la proposition A : « $0$ ».`,
    r`**Étape 1 — Calculer la dérivée.**
La fonction $f(x)=x\ln x$ est définie et dérivable sur $]0,+\infty[$ comme produit de $x$ et de $\ln x$. La dérivée d'un produit donne
$$f'(x)=1\times\ln x+x\times\frac1x=\ln x+1.$$

**Étape 2 — Évaluer en $1$.**
On remplace $x$ par $1$ :
$$f'(1)=\ln1+1=0+1=1.$$

**Étape 3 — Vérifier par la définition du produit.**
En posant $u(x)=x$ et $v(x)=\ln x$, on a bien $u'(x)=1$ et $v'(x)=\dfrac1x$, d'où $f'=u'v+uv'=\ln x+1$ sur $]0,+\infty[$. Le réel $1$ appartient à cet intervalle.

**Étape 4 — Conclure.**
La valeur demandée est $f'(1)=1$.

> **Conclusion.** On a $f'(1)=\boxed{1}$.`,
    r`**Étape 1 — Étudier le signe de la dérivée.**
On a $f'(x)=\ln x+1$. Alors
$$f'(x)=0\iff\ln x=-1\iff x=e^{-1}=\frac1e.$$
De plus, $f'(x)<0$ pour $x<\dfrac1e$ et $f'(x)>0$ pour $x>\dfrac1e$.

**Étape 2 — En déduire le minimum.**
La fonction $f$ est strictement décroissante sur $\left]0,\dfrac1e\right]$ et strictement croissante sur $\left[\dfrac1e,+\infty\right[$. Elle atteint donc son minimum global en $x=\dfrac1e$.

**Étape 3 — Éliminer les distracteurs.**
A $x=1$ donne $f(1)=0$, ce n'est pas le minimum car $f\left(\dfrac1e\right)=-\dfrac1e<0$. B $x=e$ donne un point où $f'(e)=2>0$. D $x=0$ n'appartient pas au domaine. Seule C convient.

> **Conclusion.** La bonne réponse est la proposition C : « $x=\dfrac1e$ ».`,
    r`**Étape 1 — Appliquer la formule du produit.**
La fonction $f(x)=x\ln x$ est dérivable sur $]0,+\infty[$. En posant $u(x)=x$ et $v(x)=\ln x$, on a $u'(x)=1$ et $v'(x)=\dfrac1x$.

**Étape 2 — Calculer $u'v+uv'$.**
$$f'(x)=u'(x)v(x)+u(x)v'(x)=1\times\ln x+x\times\frac1x=\ln x+1.$$

**Étape 3 — Conclure.**
La dérivée obtenue est définie sur $]0,+\infty[$.

> **Conclusion.** On a $f'(x)=\boxed{\ln x+1}$, soit $\text{ln(x)+1}$.`,
    r`**Étape 1 — Calculer $f\left(\dfrac1e\right)$.**
On a $\ln\left(\dfrac1e\right)=-1$, donc
$$f\left(\frac1e\right)=\frac1e\times(-1)=-\frac1e.$$

**Étape 2 — Multiplier par $e$.**
$$e\times f\left(\frac1e\right)=e\times\left(-\frac1e\right)=-1.$$

**Étape 3 — Vérifier et conclure.**
La valeur $-1$ est cohérente avec le minimum de $f$ sur $]0,+\infty[$, qui vaut $-\dfrac1e$ en $x=\dfrac1e$. La valeur demandée est donc $-1$.

> **Conclusion.** On a $e f\left(\dfrac1e\right)=\boxed{-1}$.`,
    r`**Étape 1 — Calculer $f'(x)$.**
Pour $f(x)=x\ln x$, la dérivée est
$$f'(x)=\ln x+1.$$

**Étape 2 — Résoudre l'inéquation sur $\left]0,\dfrac1e\right[$.**
Pour $0<x<\dfrac1e$, la fonction $\ln$ est strictement croissante, donc
$$\ln x<\ln\frac1e=-1.$$
En ajoutant $1$, on obtient $f'(x)=\ln x+1<0$.

**Étape 3 — Éliminer les distracteurs et conclure.**
A est faux : $f'(x)$ est négatif, pas positif, sur cet intervalle. C est faux : $f'(x)=0$ seulement en $x=\dfrac1e$, qui n'appartient pas à l'intervalle ouvert. D est faux : le signe est constant sur tout l'intervalle. Seule B convient.

> **Conclusion.** La bonne réponse est la proposition B : « $f'(x)<0$ sur $\left]0,\dfrac1e\right[$ ».`,
    r`**Étape 1 — Calculer la dérivée.**
On a $f(x)=x\ln x$, donc
$$f'(x)=\ln x+1\quad\text{pour tout }x>0.$$

**Étape 2 — Évaluer en $e$.**
Comme $\ln e=1$,
$$f'(e)=\ln e+1=1+1=2.$$

**Étape 3 — Vérifier le calcul.**
La dérivée a été obtenue par la formule du produit : la dérivée de $x$ vaut $1$ et celle de $\ln x$ vaut $\dfrac1x$. On a donc $f'(x)=\ln x+x\times\dfrac1x=\ln x+1$, résultat valable sur tout $]0,+\infty[$.

**Étape 4 — Vérifier et conclure.**
Le réel $e$ appartient bien au domaine $]0,+\infty[$, et $\ln e=1$. La valeur de la dérivée en $e$ est donc $2$.

> **Conclusion.** On a $f'(e)=\boxed{2}$.`,
    r`**Étape 1 — Vérifier A et B.**
A : par croissances comparées, $\lim_{x\to0^+}x\ln x=0$. A est vraie. B : quand $x\to+\infty$, $x\to+\infty$ et $\ln x\to+\infty$, donc par produit $x\ln x\to+\infty$. B est vraie.

**Étape 2 — Vérifier C et D.**
C : la dérivée $f'(x)=\ln x+1$ change de signe en $\dfrac1e$ ; elle est négative avant et positive après. $f$ n'est donc pas décroissante sur tout $]0,+\infty[$. C est fausse. D : $f''(x)=\dfrac1x>0$ pour tout $x>0$, donc $f$ est strictement convexe. D est vraie.

**Étape 3 — Conclure.**
Les affirmations vraies sont A, B et D.

> **Conclusion.** La bonne réponse est la proposition A : « $\lim_{x\to0^+}f(x)=0$ », la proposition B : « $\lim_{x\to+\infty}f(x)=+\infty$ » et la proposition D : « $f$ est strictement convexe sur $]0,+\infty[$ ».`,
    r`**Étape 1 — Calculer $f'(x)$.**
La dérivée de $f(x)=x\ln x$ est
$$f'(x)=\ln x+1.$$

**Étape 2 — Évaluer en $e^{-2}$.**
On a $\ln\left(e^{-2}\right)=-2$, donc
$$f'\left(e^{-2}\right)=\ln\left(e^{-2}\right)+1=-2+1=-1.$$

**Étape 3 — Vérifier le signe.**
Le réel $e^{-2}\approx0{,}135$ est inférieur à $\dfrac1e\approx0{,}368$, donc $f'$ doit être négatif en ce point, ce qui est cohérent avec la valeur $-1$. La valeur demandée est $-1$.

> **Conclusion.** On a $f'\left(e^{-2}\right)=\boxed{-1}$.`,
    r`**Étape 1 — Utiliser la limite en $0^+$.**
On sait que
$$\lim_{x\to0^+}x\ln x=0.$$
La fonction $f(x)=x\ln x$ a donc une limite finie en $0$ par valeurs positives.

**Étape 2 — Définir le prolongement.**
On peut prolonger $f$ par continuité en $0$ en posant $f(0)=0$. La fonction prolongée est continue sur $[0,+\infty[$.

**Étape 3 — Conclure.**
La fonction est bien prolongeable par continuité en $0$ : la réponse est oui. Attention, cela ne garantit pas la dérivabilité en $0$.

> **Conclusion.** La réponse est « oui » : en posant $f(0)=0$, on obtient un prolongement continu en $0$.`,
    r`**Étape 1 — Écrire le taux d'accroissement à droite en $0$.**
Le prolongement continu de $f$ vérifie $f(0)=0$. Pour $h>0$, le taux d'accroissement en $0$ est
$$\frac{f(h)-f(0)}{h-0}=\frac{h\ln h}{h}=\ln h.$$

**Étape 2 — Étudier la limite quand $h\to0^+$.**
On sait que
$$\lim_{h\to0^+}\ln h=-\infty.$$
Le taux d'accroissement n'admet donc pas de limite finie quand $h$ tend vers $0$ par valeurs positives.

**Étape 3 — Éliminer les distracteurs.**
A et B sont faux car la limite du taux n'est pas un nombre fini. D est faux car $f$ est bien prolongeable par continuité en $0$ (sa limite vaut $0$). Seule C convient.

**Étape 4 — Conclure.**
Le prolongement n'est pas dérivable à droite en $0$.

> **Conclusion.** La bonne réponse est la proposition C : « Non, car le taux d'accroissement vaut $\ln h$ et tend vers $-\infty$. ».`,
    r`**Étape 1 — Étudier le signe de $f(x)$ sur $]0,1]$.**
Pour $0<x\le1$, on a $\ln x\le0$, donc $x\ln x\le0$. L'équation $x\ln x=1$ n'a donc aucune solution dans $]0,1]$.

**Étape 2 — Étudier $f$ sur $]1,+\infty[$.**
Sur $]1,+\infty[$, $f'(x)=\ln x+1>0$, donc $f$ est strictement croissante. De plus,
$$f(1)=0<1,\qquad \lim_{x\to+\infty}f(x)=+\infty.$$
La fonction $f$ est continue et strictement croissante sur $[1,+\infty[$ : elle prend donc chaque valeur de $[0,+\infty[$ exactement une fois. En particulier, l'équation $f(x)=1$ admet une unique solution dans $]1,+\infty[$.

**Étape 3 — Conclure.**
En réunissant les deux parties, l'équation admet exactement $1$ solution dans $]0,+\infty[$.

> **Conclusion.** L'équation admet $\boxed{1}$ solution dans $]0,+\infty[$.`,
    r`**Étape 1 — Dériver $f'(x)$.**
On a $f'(x)=\ln x+1$ sur $]0,+\infty[$.

**Étape 2 — Calculer la dérivée de $f'$.**
La dérivée de $\ln x$ est $\dfrac1x$ et la dérivée de la constante $1$ est $0$. Donc
$$f''(x)=\frac1x\quad\text{pour tout }x>0.$$

**Étape 3 — Justifier la définition sur $]0,+\infty[$.**
La forme $f''(x)=\dfrac1x$ est un quotient défini pour tout $x\neq0$ ; comme on étudie $f$ sur $]0,+\infty[$, le dénominateur $x$ y est strictement positif et ne s'annule pas. La dérivée seconde est donc définie sur tout $]0,+\infty[$.

**Étape 4 — Conclure.**
La dérivée seconde obtenue est $f''(x)=\dfrac1x$.

> **Conclusion.** On a $f''(x)=\boxed{\dfrac1x}$, soit $\text{1/x}$.`,
    r`**Étape 1 — Vérifier A et B.**
A : le minimum global de $f(x)=x\ln x$ sur $]0,+\infty[$ est atteint en $x=\dfrac1e$ et vaut $f\left(\dfrac1e\right)=-\dfrac1e$. Donc $x\ln x\ge-\dfrac1e$ pour tout $x>0$. A est vraie. B : l'égalité correspond au minimum, atteint uniquement en $x=\dfrac1e$ car $f$ est strictement décroissante puis strictement croissante. B est vraie.

**Étape 2 — Vérifier C et réfuter D.**
C : pour tout réel $t$, $x=e^t$ est strictement positif, donc $f(x)=e^t\ln(e^t)=t e^t\ge-\dfrac1e$. C est vraie. D : l'inégalité $e^s\ge e s$ est vraie pour tout réel $s$, mais l'égalité a lieu pour $s=1$ et non $s=0$ (en $0$, $e^0=1>0$). D est fausse.

**Étape 3 — Conclure.**
Les affirmations vraies sont A, B et C.

> **Conclusion.** La bonne réponse est la proposition A : « Pour tout $x>0$, $x\ln x\ge-\dfrac1e$. », la proposition B : « L'égalité $x\ln x=-\dfrac1e$ a lieu si et seulement si $x=\dfrac1e$. » et la proposition C : « Pour tout réel $t$, $t e^t\ge-\dfrac1e$. ».`,
    r`**Étape 1 — Calculer $f(e)$ et $f'(e)$.**
On a $f(e)=e\ln e=e$. D'autre part, $f'(x)=\ln x+1$, donc
$$f'(e)=\ln e+1=2.$$

**Étape 2 — Écrire l'équation de la tangente.**
La tangente au point d'abscisse $e$ a pour équation
$$y=f'(e)(x-e)+f(e)=2(x-e)+e=2x-e.$$
Ainsi $a=2$ et $b=-e$.

**Étape 3 — Calculer $b/e$.**
$$\frac{b}{e}=\frac{-e}{e}=-1.$$

**Étape 4 — Conclure.**
La valeur demandée est $-1$.

> **Conclusion.** On a $\dfrac{b}{e}=\boxed{-1}$.`,
    r`**Étape 1 — Dresser le tableau de variations de $f$.**
La fonction $f(x)=x\ln x$ est continue sur $]0,+\infty[$. Sa dérivée $f'(x)=\ln x+1$ s'annule en $x=\dfrac1e$, est négative sur $\left]0,\dfrac1e\right[$ et positive sur $\left]\dfrac1e,+\infty\right[$. De plus,
$$\lim_{x\to0^+}f(x)=0,\qquad f\left(\frac1e\right)=-\frac1e,\qquad \lim_{x\to+\infty}f(x)=+\infty.$$
Ainsi $f$ décroît de $0$ (non atteint) à $-\dfrac1e$, puis croît de $-\dfrac1e$ à $+\infty$.

**Étape 2 — Discuter le nombre de solutions de $f(x)=m$.**
Si $m<-\dfrac1e$, aucune solution. Si $m=-\dfrac1e$, une seule solution $x=\dfrac1e$. Si $-\dfrac1e<m<0$, la droite horizontale $y=m$ coupe la courbe une fois sur $\left]0,\dfrac1e\right[$ et une fois sur $\left]\dfrac1e,1\right[$ : il y a exactement deux solutions. Si $m=0$, une seule solution $x=1$ dans le domaine. Si $m>0$, une seule solution dans $]1,+\infty[$.

**Étape 3 — Identifier l'intervalle.**
L'équation admet exactement deux solutions si et seulement si
$$m\in\left]-\frac1e,0\right[.$$
La borne supérieure de cet intervalle est $0$.

> **Conclusion.** La borne supérieure est $\boxed{0}$.`,
    r`**Étape 1 — Déterminer la tangente en $e$.**
On a $f(e)=e$ et $f'(e)=2$. L'équation de la tangente est donc
$$y=2(x-e)+e=2x-e.$$

**Étape 2 — Trouver l'intersection avec l'axe des abscisses.**
L'axe des abscisses a pour équation $y=0$. On résout
$$2x-e=0\iff 2x=e\iff x=\frac e2.$$
Ainsi $x_0=\dfrac e2$.

**Étape 3 — Calculer $x_0/e$.**
$$\frac{x_0}{e}=\frac{e/2}{e}=\frac12=0{,}5.$$

**Étape 4 — Conclure.**
La valeur demandée est $0{,}5$.

> **Conclusion.** On a $\dfrac{x_0}{e}=\boxed{0.5}$.`,
    r`**Étape 1 — Calculer les dérivées successives.**
On a $f'(x)=\ln x+1$, puis
$$f''(x)=\frac1x.$$
Pour tout $x>0$, on a $\dfrac1x>0$.

**Étape 2 — Éliminer les distracteurs.**
A est fausse : $f''(x)>0$ signifie que $f$ est convexe, pas concave. B est fausse : $f'$ s'annule en $\dfrac1e$ en passant du négatif au positif, donc $f$ admet un minimum global en $\dfrac1e$, pas un maximum. C est fausse : la dérivée de $f'$ est $f''(x)=\dfrac1x>0$, donc $f'$ est strictement croissante. D est vraie : $f''>0$ sur $]0,+\infty[$ caractérise la stricte convexité.

**Étape 3 — Conclure.**
La seule affirmation vraie est D.

> **Conclusion.** La bonne réponse est la proposition D : « $f$ est strictement convexe sur $]0,+\infty[$ ».`,
    r`**Étape 1 — Vérifier A.**
Dans $]0,+\infty[$, l'équation $x\ln x=0$ équivaut à $\ln x=0$ car $x\neq0$, donc à $x=1$. Il y a exactement une solution. A est vraie.

**Étape 2 — Réfuter B et D, vérifier C.**
B est fausse : $x\ln x=-\dfrac1e$ correspond au minimum global de $f$, atteint uniquement en $x=\dfrac1e$, donc l'équation admet une seule solution et non deux. D est fausse : quand $x\to0^+$, $x\ln x\to0$, la limite est finie, donc la droite $x=0$ n'est pas une asymptote verticale. C est vraie : la limite finie $0$ en $0^+$ permet le prolongement continu par $f(0)=0$, et le taux d'accroissement à droite vaut $\ln h\to-\infty$, donc ce prolongement n'est pas dérivable à droite en $0$.

**Étape 3 — Conclure.**
Les affirmations vraies sont A et C.

> **Conclusion.** La bonne réponse est la proposition A : « L'équation $x\ln x=0$ admet exactement une solution dans $]0,+\infty[$. » et la proposition C : « La fonction $f$ est prolongeable par continuité en $0$ avec la valeur $0$, mais ce prolongement n'est pas dérivable à droite en $0$. ».`,
    r`**Étape 1 — Partir du minimum de $x\ln x$.**
On sait que pour tout $x>0$,
$$x\ln x\ge-\frac1e,$$
avec égalité en $x=\dfrac1e$.

**Étape 2 — Effectuer le changement de variable.**
Pour tout réel $t$, posons $x=e^t>0$. Alors $\ln x=t$ et
$$t e^t=x\ln x\ge-\frac1e.$$
Posons maintenant $t=-s$ avec $s$ réel quelconque. On obtient
$$-s e^{-s}\ge-\frac1e.$$
En multipliant par $-1$, l'inégalité change de sens :
$$s e^{-s}\le\frac1e.$$

**Étape 3 — Simplifier.**
Comme $e^s>0$, on multiplie par $e^s$ sans changer le sens :
$$s\le\frac{e^s}{e}\iff e s\le e^s.$$
Ainsi $e^s\ge e s$ pour tout réel $s$. L'égalité correspond à $x=e^t=\dfrac1e$ et $t=-1$, donc $s=1$.

**Étape 4 — Conclure.**
L'inégalité est vraie pour tout réel $s$ : la réponse est oui.

> **Conclusion.** La réponse est « oui » : pour tout réel $s$, $e^s\ge e s$, avec égalité en $s=1$.`,
  ],
  "tle-logarithme-p5-s4": [
    r`**Étape 1 — Reconnaître une croissance comparée.**
Quand $x$ tend vers $+\infty$, le numérateur $\ln x$ et le dénominateur $x$ tendent tous deux vers $+\infty$. Le théorème des croissances comparées donne
$$\lim_{x\to+\infty}\frac{\ln x}{x}=0.$$

**Étape 2 — Éliminer les distracteurs.**
B $+\infty$ est faux : la croissance de $x$ l'emporte sur celle de $\ln x$. C $1$ est faux : la limite n'est pas $1$ mais $0$. D est faux car la limite existe et est finie. Seule A convient.

**Étape 3 — Conclure.**
La limite demandée est $0$.

> **Conclusion.** La bonne réponse est la proposition A : « $0$ ».`,
    r`**Étape 1 — Calculer la dérivée de $g$.**
La fonction $g(x)=\dfrac{\ln x}{x}$ est un quotient défini et dérivable sur $]0,+\infty[$. Avec $u(x)=\ln x$ et $v(x)=x$, on a $u'(x)=\dfrac1x$ et $v'(x)=1$. Donc
$$g'(x)=\frac{\frac1x\times x-\ln x\times1}{x^2}=\frac{1-\ln x}{x^2}.$$

**Étape 2 — Évaluer en $1$.**
On remplace $x$ par $1$ :
$$g'(1)=\frac{1-\ln1}{1^2}=\frac{1-0}{1}=1.$$

**Étape 3 — Vérifier et conclure.**
Le réel $1$ appartient au domaine $]0,+\infty[$, et le dénominateur $1^2$ ne s'annule pas. La valeur demandée est $1$.

> **Conclusion.** On a $g'(1)=\boxed{1}$.`,
    r`**Étape 1 — Appliquer la formule du quotient.**
Pour $g(x)=\dfrac{u(x)}{v(x)}$ avec $u(x)=\ln x$ et $v(x)=x$, on a $u'(x)=\dfrac1x$, $v'(x)=1$ et
$$g'(x)=\frac{u'(x)v(x)-u(x)v'(x)}{v(x)^2}.$$

**Étape 2 — Calculer et simplifier.**
$$g'(x)=\frac{\frac1x\times x-\ln x\times1}{x^2}=\frac{1-\ln x}{x^2}.$$

**Étape 3 — Éliminer les distracteurs.**
B a le numérateur opposé $ \ln x-1$, ce qui change le signe. D omet le terme $-\ln x$ du numérateur. A garde un signe $+$ au lieu du signe $-$ dans la différence $u'v-uv'$. Seule C convient.

> **Conclusion.** La bonne réponse est la proposition C : « $\dfrac{1-\ln x}{x^2}$ ».`,
    r`**Étape 1 — Identifier numérateur et dénominateur.**
On écrit $g(x)=\dfrac{u(x)}{v(x)}$ avec $u(x)=\ln x$ et $v(x)=x$. Sur $]0,+\infty[$, ces deux fonctions sont dérivables et $u'(x)=\dfrac1x$, $v'(x)=1$.

**Étape 2 — Appliquer la formule du quotient.**
$$g'(x)=\frac{u'(x)v(x)-u(x)v'(x)}{v(x)^2}=\frac{\frac1x\times x-\ln x\times1}{x^2}.$$
Comme $\dfrac1x\times x=1$, on obtient
$$g'(x)=\frac{1-\ln x}{x^2}.$$

**Étape 3 — Préciser le domaine.**
Le dénominateur $x^2$ est non nul pour tout $x>0$, donc $g'$ est définie sur $]0,+\infty[$.

> **Conclusion.** On a $g'(x)=\boxed{\dfrac{1-\ln x}{x^2}}$, soit $\text{(1-ln(x))/x2}$.`,
    r`**Étape 1 — Calculer $g(e)$ en utilisant $\ln e=1$.**
La fonction $g$ est définie sur $]0,+\infty[$ et le réel $e\approx2{,}718$ appartient bien à cet intervalle. On a
$$g(e)=\frac{\ln e}{e}=\frac1e.$$

**Étape 2 — Multiplier par $e$ en justifiant la simplification.**
Comme $e\neq0$, on peut multiplier par $e$ :
$$e\times g(e)=e\times\frac1e=1.$$
La simplification par $e$ est licite et ne modifie pas le résultat.

**Étape 3 — Vérifier et conclure.**
Le produit $e\times g(e)$ vaut $1$, ce qui est cohérent avec la valeur du maximum de $g$ sur $]0,+\infty[$, atteint en $x=e$. La valeur demandée est $1$.

> **Conclusion.** On a $e\,g(e)=\boxed{1}$.`,
    r`**Étape 1 — Calculer $g'(x)$.**
On a $g(x)=\dfrac{\ln x}{x}$ et, par la formule du quotient,
$$g'(x)=\frac{1-\ln x}{x^2}.$$
Pour tout $x>0$, le dénominateur $x^2$ est strictement positif.

**Étape 2 — Étudier le signe sur $]e,+\infty[$.**
Pour $x>e$, la fonction $\ln$ est strictement croissante et $\ln e=1$, donc $\ln x>1$. Ainsi
$$1-\ln x<0,$$
et par conséquent $g'(x)<0$ pour tout $x\in]e,+\infty[$.

**Étape 3 — Éliminer les distracteurs.**
A est faux : le numérateur est négatif. C est faux : $g'(x)$ ne s'annule qu'en $x=e$, pas sur tout l'intervalle ouvert. D est faux : le signe est constant, négatif, sur $]e,+\infty[$. Seule B convient.

> **Conclusion.** La bonne réponse est la proposition B : « $g'(x)<0$ sur $]e,+\infty[$ ».`,
    r`**Étape 1 — Calculer $g(e^2)$ en utilisant $\ln(e^2)=2\ln e=2$.**
La fonction $g$ est définie sur $]0,+\infty[$ et $e^2>0$. Comme $\ln e=1$, on a $\ln(e^2)=2\ln e=2$, donc
$$g(e^2)=\frac{\ln(e^2)}{e^2}=\frac{2}{e^2}.$$

**Étape 2 — Multiplier par $e^2$ en justifiant la simplification.**
Le réel $e^2$ est non nul, donc on peut multiplier par $e^2$ :
$$e^2\times g(e^2)=e^2\times\frac{2}{e^2}=2.$$
La simplification par $e^2$ est licite.

**Étape 3 — Vérifier et conclure.**
Le réel $e^2$ appartient à $]0,+\infty[$ et la valeur obtenue est $2$. La valeur demandée est donc $2$.

> **Conclusion.** On a $e^2g(e^2)=\boxed{2}$.`,
    r`**Étape 1 — Vérifier la limite en $0^+$.**
Quand $x$ tend vers $0$ par valeurs positives, $\ln x$ tend vers $-\infty$ et $\dfrac1x$ tend vers $+\infty$. Le quotient $g(x)=\ln x\times\dfrac1x$ tend donc vers $-\infty$. A est vraie.

**Étape 2 — Vérifier la limite en $+\infty$.**
Par le théorème des croissances comparées,
$$\lim_{x\to+\infty}\frac{\ln x}{x}=0.$$
B est vraie.

**Étape 3 — Réfuter C et D.**
On a $g'(x)=\dfrac{1-\ln x}{x^2}$. Pour $x>e$, $\ln x>1$, donc $g'(x)<0$ : $g$ est strictement décroissante sur $[e,+\infty[$. C est fausse. La dérivée s'annule en $x=e$ en passant du positif au négatif : $g$ admet un maximum en $e$, et non un minimum. D est fausse.

**Étape 4 — Conclure.**
Les affirmations vraies sont A et B.

> **Conclusion.** La bonne réponse est la proposition A : « $\lim_{x\to0^+}g(x)=-\infty$ » et la proposition B : « $\lim_{x\to+\infty}g(x)=0$ ».`,
    r`**Étape 1 — Utiliser l'expression de $g'(x)$.**
Pour $g(x)=\dfrac{\ln x}{x}$, définie et dérivable sur $]0,+\infty[$, la dérivée est
$$g'(x)=\frac{1-\ln x}{x^2}.$$

**Étape 2 — Évaluer en $e$.**
Le réel $e$ appartient au domaine $]0,+\infty[$. On sait que $\ln e=1$, donc le numérateur vaut
$$1-\ln e=1-1=0.$$
Le dénominateur vaut $e^2\neq0$, donc
$$g'(e)=\frac{0}{e^2}=0.$$

**Étape 3 — Interpréter et conclure.**
La tangente à la courbe de $g$ au point d'abscisse $e$ est horizontale : c'est cohérent avec le fait que $g$ admet un maximum en $e$. La valeur demandée est $0$.

> **Conclusion.** On a $g'(e)=\boxed{0}$.`,
    r`**Étape 1 — Étudier le signe de $g'$.**
On a $g'(x)=\dfrac{1-\ln x}{x^2}$. Le dénominateur est strictement positif. Le numérateur est positif, nul, puis négatif selon que $\ln x<1$, $\ln x=1$ ou $\ln x>1$, c'est-à-dire selon que $x<e$, $x=e$ ou $x>e$.

**Étape 2 — En déduire le maximum.**
La fonction $g$ est strictement croissante sur $]0,e]$ et strictement décroissante sur $[e,+\infty[$. Elle atteint donc son maximum en $x=e$, avec $g(e)=\dfrac1e$.

**Étape 3 — Éliminer les distracteurs.**
A $x=1$ donne $g(1)=0$, ce n'est pas le maximum. B $x=e^2$ donne $g(e^2)=\dfrac{2}{e^2}<\dfrac1e$. C $x=0$ n'appartient pas au domaine. Seule D convient.

> **Conclusion.** La bonne réponse est la proposition D : « $x=e$ ».`,
    r`**Étape 1 — Dériver $g'(x)=\dfrac{1-\ln x}{x^2}$.**
Posons $u(x)=\dfrac{1-\ln x}{x^2}$. On peut écrire $u=\dfrac{N}{D}$ avec $N(x)=1-\ln x$ et $D(x)=x^2$. Alors $N'(x)=-\dfrac1x$ et $D'(x)=2x$.

**Étape 2 — Appliquer la formule du quotient et simplifier.**
$$g''(x)=\frac{N'(x)D(x)-N(x)D'(x)}{D(x)^2}
=\frac{-\frac1x\times x^2-(1-\ln x)\times2x}{x^4}.$$
Le numérateur se simplifie :
$$-x-2x(1-\ln x)=-x-2x+2x\ln x=x(2\ln x-3).$$
En divisant par $x^4$, on obtient
$$g''(x)=\frac{x(2\ln x-3)}{x^4}=\frac{2\ln x-3}{x^3}.$$

**Étape 3 — Conclure.**
Cette expression est définie sur $]0,+\infty[$.

> **Conclusion.** On a $g''(x)=\boxed{\dfrac{2\ln x-3}{x^3}}$, soit $\text{(2*ln(x)-3)/x3}$.`,
    r`**Étape 1 — Dresser le tableau de variations de $g$.**
On a $g'(x)=\dfrac{1-\ln x}{x^2}$, positive sur $]0,e[$, nulle en $e$ et négative sur $]e,+\infty[$. De plus,
$$\lim_{x\to0^+}g(x)=-\infty,\qquad g(e)=\frac1e,\qquad \lim_{x\to+\infty}g(x)=0.$$
Ainsi $g$ croît strictement de $-\infty$ à $\dfrac1e$ sur $]0,e]$, puis décroît strictement de $\dfrac1e$ à $0$ sur $[e,+\infty[$.

**Étape 2 — Discuter sur $]0,e]$.**
La fonction $g$ y est continue et strictement croissante, avec $g(1)=0<0{,}1$ et $g(e)=\dfrac1e\approx0{,}368>0{,}1$. Par le théorème des valeurs intermédiaires, l'équation $g(x)=0{,}1$ admet une unique solution dans $]1,e[$.

**Étape 3 — Discuter sur $[e,+\infty[$.**
La fonction $g$ y est continue et strictement décroissante, avec $g(e)=\dfrac1e>0{,}1$ et $\lim_{x\to+\infty}g(x)=0<0{,}1$. L'équation $g(x)=0{,}1$ admet donc une unique solution dans $]e,+\infty[$.

**Étape 4 — Conclure.**
En réunissant les deux intervalles, l'équation admet exactement $2$ solutions dans $]0,+\infty[$.

> **Conclusion.** L'équation admet $\boxed{2}$ solutions dans $]0,+\infty[$.`,
    r`**Étape 1 — Calculer $g''(x)$.**
On a déjà $g'(x)=\dfrac{1-\ln x}{x^2}$. En dérivant ce quotient, on obtient
$$g''(x)=\frac{2\ln x-3}{x^3}.$$

**Étape 2 — Étudier le signe de $g''$.**
Pour $x>0$, $x^3>0$, donc $g''(x)$ a le signe de $2\ln x-3$. Or
$$2\ln x-3\ge0\iff\ln x\ge\frac32\iff x\ge e^{3/2}.$$
Ainsi $g''(x)\ge0$ sur $[e^{3/2},+\infty[$ et $g''(x)\le0$ sur $]0,e^{3/2}]$.

**Étape 3 — Conclure à la convexité.**
La fonction $g$ est donc convexe sur $[e^{3/2},+\infty[$ et concave sur $]0,e^{3/2}]$.

**Étape 4 — Éliminer les distracteurs.**
A est l'intervalle de concavité, pas de convexité. B est incomplet : la convexité commence dès $e^{3/2}<e$. D est faux car $g''$ change de signe. Seule C convient.

> **Conclusion.** La bonne réponse est la proposition C : « $[e^{3/2},+\infty[$ ».`,
    r`**Étape 1 — Calculer les éléments de la tangente en $1$.**
On a
$$g(1)=\frac{\ln1}{1}=0,\qquad g'(1)=\frac{1-\ln1}{1^2}=1.$$

**Étape 2 — Écrire l'équation de la tangente.**
La tangente au point d'abscisse $1$ a pour équation
$$y=g'(1)(x-1)+g(1)=1\times(x-1)+0=x-1.$$
Cette équation est de la forme $y=ax+b$ avec $a=1$ et $b=-1$.

**Étape 3 — Conclure.**
L'ordonnée à l'origine de cette tangente vaut $-1$.

> **Conclusion.** On a $b=\boxed{-1}$.`,
    r`**Étape 1 — Vérifier A et B.**
On a $g'(x)=\dfrac{1-\ln x}{x^2}$. Pour $0<x<e$, on a $\ln x<1$, donc $1-\ln x>0$ et $g'(x)>0$. Ainsi $g$ est strictement croissante sur $]0,e]$. A est vraie. Pour $x>e$, $\ln x>1$, donc $g'(x)<0$ et $g$ est strictement décroissante sur $[e,+\infty[$. B est vraie.

**Étape 2 — Réfuter C et vérifier D.**
Pour $x>e$, $g'(x)<0$ et non positif : C est fausse. En $x=e$,
$$g(e)=\frac{\ln e}{e}=\frac1e,$$
donc D est vraie.

**Étape 3 — Conclure.**
Les affirmations vraies sont A, B et D.

> **Conclusion.** La bonne réponse est la proposition A : « $g$ est strictement croissante sur $]0,e]$. », la proposition B : « $g$ est strictement décroissante sur $[e,+\infty[$. » et la proposition D : « $g(e)=\dfrac1e$. ».`,
    r`**Étape 1 — Calculer $\ln a$.**
On a $a=e^{3/2}>0$. Comme la fonction $\ln$ est la réciproque de l'exponentielle,
$$\ln a=\ln\left(e^{3/2}\right)=\frac32.$$

**Étape 2 — Calculer $g(a)$ puis $a\,g(a)$.**
Par définition de $g$,
$$g(a)=\frac{\ln a}{a}=\frac{3/2}{a}.$$
En multipliant par $a\neq0$,
$$a\times g(a)=a\times\frac{3/2}{a}=\frac32=1{,}5.$$

**Étape 3 — Vérifier et conclure.**
Le réel $a$ appartient bien à $]0,+\infty[$, la simplification par $a$ est licite. La valeur demandée est $1{,}5$.

> **Conclusion.** On a $a\,g(a)=\boxed{1.5}$.`,
    r`**Étape 1 — Utiliser le maximum de $g(x)=\dfrac{\ln x}{x}$.**
La fonction $g$ est strictement croissante sur $]0,e]$ et strictement décroissante sur $[e,+\infty[$. Son maximum global est donc atteint uniquement en $x=e$ et vaut
$$g(e)=\frac1e.$$

**Étape 2 — Comparer $g(\pi)$ et $g(e)$.**
Le réel $\pi$ appartient à $]e,+\infty[$ et $\pi\neq e$. La stricte décroissance de $g$ sur $[e,+\infty[$ donne
$$g(\pi)<g(e)\iff\frac{\ln\pi}{\pi}<\frac1e.$$

**Étape 3 — Passer aux puissances.**
Comme $e\pi>0$, on multiplie par $e\pi$ sans changer le sens :
$$e\ln\pi<\pi\iff\ln(\pi^e)<\ln(e^\pi).$$
La fonction exponentielle étant strictement croissante sur $\mathbb{R}$, on en déduit
$$\pi^e<e^\pi.$$

**Étape 4 — Éliminer les distracteurs et conclure.**
B et C sont faux d'après l'inégalité stricte obtenue. D est faux : la comparaison se fait sans calculatrice, par l'étude de $g$. Seule A convient.

> **Conclusion.** La bonne réponse est la proposition A : « $\pi^e<e^\pi$ ».`,
    r`**Étape 1 — Rappeler les variations de $g$.**
La fonction $g(x)=\dfrac{\ln x}{x}$ est continue et strictement croissante sur $]0,e]$, où elle varie de $-\infty$ à $\dfrac1e$, puis continue et strictement décroissante sur $[e,+\infty[$, où elle varie de $\dfrac1e$ à $0$.

**Étape 2 — Vérifier A et B.**
Si $m>\dfrac1e$, la droite $y=m$ est au-dessus du maximum de $g$ : aucune solution. A est vraie. Si $m=\dfrac1e$, l'égalité n'a lieu qu'en $x=e$, car $g$ atteint son maximum uniquement en ce point. B est vraie.

**Étape 3 — Vérifier C et réfuter D.**
Si $0<m<\dfrac1e$, sur $]0,e]$ la fonction $g$ varie continûment de $-\infty$ à $\dfrac1e>m$ : il y a une solution dans $]1,e[$. Sur $[e,+\infty[$, elle décroît continûment de $\dfrac1e>m$ à $0<m$ : il y a une seconde solution dans $]e,+\infty[$. Il y a donc exactement deux solutions. C est vraie. Si $m=0$, l'équation $g(x)=0$ équivaut à $\ln x=0$, soit $x=1$ : il y a une solution, pas aucune. D est fausse.

**Étape 4 — Conclure.**
Les affirmations vraies sont A, B et C.

> **Conclusion.** La bonne réponse est la proposition A : « Si $m>\dfrac1e$, l'équation $g(x)=m$ n'admet aucune solution. », la proposition B : « Si $m=\dfrac1e$, l'équation $g(x)=m$ admet une unique solution $x=e$. » et la proposition C : « Si $0<m<\dfrac1e$, l'équation $g(x)=m$ admet exactement deux solutions. ».`,
    r`**Étape 1 — Calculer la limite de $g$ en $0^+$.**
Quand $x$ tend vers $0$ par valeurs positives, $\ln x$ tend vers $-\infty$ tandis que $\dfrac1x$ tend vers $+\infty$. Le produit $g(x)=\ln x\times\dfrac1x$ tend donc vers
$$\lim_{x\to0^+}g(x)=-\infty.$$

**Étape 2 — En déduire l'absence de prolongement continu.**
Pour qu'une fonction définie sur $]0,+\infty[$ soit prolongeable par continuité en $0$, il faut que sa limite en $0^+$ soit un nombre réel fini. Ici la limite est infinie : aucune valeur réelle attribuée en $0$ ne peut rendre la fonction prolongée continue en $0$.

**Étape 3 — Conclure.**
La fonction $g$ n'est pas prolongeable par continuité en $0$ ; la réponse est non.

> **Conclusion.** La réponse est « non » : $\lim_{x\to0^+}g(x)=-\infty$.`,
    r`**Étape 1 — Se ramener à la fonction $g$.**
Pour $x>0$, on a $x\neq0$ et l'équation $\ln x=\dfrac{x}{e}$ équivaut, en divisant par $x$, à
$$\frac{\ln x}{x}=\frac1e,$$
c'est-à-dire $g(x)=\dfrac1e$.

**Étape 2 — Utiliser le maximum de $g$.**
La fonction $g$ admet un maximum global sur $]0,+\infty[$, atteint uniquement en $x=e$, et ce maximum vaut
$$g(e)=\frac{\ln e}{e}=\frac1e.$$
Ainsi, pour tout $x>0$, on a $g(x)\le\dfrac1e$, avec égalité si et seulement si $x=e$.

**Étape 3 — Conclure.**
L'équation $g(x)=\dfrac1e$ admet donc une unique solution, $x=e$, et l'équation initiale aussi.

> **Conclusion.** L'équation admet $\boxed{1}$ solution dans $]0,+\infty[$.`,
  ],
  "tle-logarithme-p5-s5": [
    r`**Étape 1 — Poser la condition de définition.**
La fonction $h(x)=\ln(x^2+1)$ est définie si et seulement si son argument est strictement positif :
$$x^2+1>0.$$

**Étape 2 — Résoudre l'inéquation.**
Pour tout réel $x$, on a $x^2\ge0$, donc $x^2+1\ge1>0$. L'inéquation est donc vérifiée pour tout réel $x$.

**Étape 3 — Éliminer les distracteurs.**
B est faux car $h$ est aussi définie pour $x\le0$. C est faux car $h(0)=\ln1=0$ existe. D est le domaine de $\ln(x^2-1)$, pas celui de $h$. Seule A convient.

> **Conclusion.** La bonne réponse est la proposition A : « $\mathbb{R}$ ».`,
    r`**Étape 1 — Vérifier que $0$ appartient au domaine, puis remplacer $x$ par $0$.**
Le domaine de $h$ est $\mathbb{R}$ car $x^2+1\ge1>0$ pour tout réel $x$. Le réel $0$ est donc autorisé, et
$$h(0)=\ln(0^2+1)=\ln1.$$

**Étape 2 — Utiliser la valeur remarquable $\ln1=0$.**
On sait que $\ln1=0$, donc
$$h(0)=0.$$

**Étape 3 — Vérifier et conclure.**
La valeur $0$ est cohérente avec le fait que $h$ est positive sur $\mathbb{R}$ et atteint son minimum global en $0$, puisque $h$ est paire et strictement croissante sur $[0,+\infty[$. La valeur demandée est bien $0$.

> **Conclusion.** On a $h(0)=\boxed{0}$.`,
    r`**Étape 1 — Calculer $h(-x)$.**
Pour tout réel $x$, on remplace $x$ par $-x$ :
$$h(-x)=\ln\left((-x)^2+1\right).$$

**Étape 2 — Simplifier grâce à la parité de la fonction carré.**
On a $(-x)^2=x^2$, donc
$$h(-x)=\ln(x^2+1)=h(x).$$
La fonction $h$ est donc paire.

**Étape 3 — Éliminer les distracteurs.**
A correspondrait à une fonction impaire. C et D ne sont pas compatibles avec $h(0)=0$ : en $0$, elles donneraient respectivement $h(0)=1$ et $h(0)=1$. Seule B convient.

> **Conclusion.** La bonne réponse est la proposition B : « $h(-x)=h(x)$ ».`,
    r`**Étape 1 — Vérifier les hypothèses de dérivation.**
On pose $u(x)=x^2+1$. Pour tout réel $x$, on a $u(x)\ge1>0$ et $u$ est un polynôme, donc dérivable sur $\mathbb{R}$. Ainsi $h=\ln u$ est dérivable sur $\mathbb{R}$.

**Étape 2 — Appliquer la formule $(\ln u)'=\dfrac{u'}{u}$.**
On a $u'(x)=2x$, donc
$$h'(x)=\frac{u'(x)}{u(x)}=\frac{2x}{x^2+1}.$$

**Étape 3 — Préciser le domaine.**
Le dénominateur $x^2+1$ ne s'annule jamais, donc $h'$ est définie sur $\mathbb{R}$.

> **Conclusion.** On a $h'(x)=\boxed{\dfrac{2x}{x^2+1}}$, soit $\text{2*x/(x2+1)}$.`,
    r`**Étape 1 — Calculer la dérivée de $h$.**
On a $h(x)=\ln(x^2+1)$ avec $u(x)=x^2+1>0$ et $u'(x)=2x$. Donc
$$h'(x)=\frac{2x}{x^2+1}\quad\text{pour tout }x\in\mathbb{R}.$$

**Étape 2 — Évaluer en $1$.**
On remplace $x$ par $1$ :
$$h'(1)=\frac{2\times1}{1^2+1}=\frac22=1.$$

**Étape 3 — Vérifier et conclure.**
Le réel $1$ appartient au domaine $\mathbb{R}$ et le dénominateur $2$ est non nul. La valeur demandée est $1$.

> **Conclusion.** On a $h'(1)=\boxed{1}$.`,
    r`**Étape 1 — Calculer $h'(x)$.**
Pour $h(x)=\ln(x^2+1)$, on a
$$h'(x)=\frac{2x}{x^2+1}.$$
Le dénominateur $x^2+1$ est strictement positif pour tout réel $x$.

**Étape 2 — Étudier le signe sur $]-\infty,0[$.**
Le signe de $h'(x)$ est celui de son numérateur $2x$. Pour $x<0$, on a $2x<0$, donc
$$h'(x)<0\quad\text{pour tout }x<0.$$

**Étape 3 — Conclure à la variation.**
La dérivée est strictement négative sur $]-\infty,0[$, donc $h$ est strictement décroissante sur $]-\infty,0]$. A et B sont fausses ; D est fausse car la dérivée ne change pas de signe sur cet intervalle. Seule C convient.

> **Conclusion.** La bonne réponse est la proposition C : « $h$ est strictement décroissante sur $]-\infty,0]$. ».`,
    r`**Étape 1 — Calculer la dérivée de $h$.**
On a $h(x)=\ln(x^2+1)$ avec $u(x)=x^2+1>0$ et $u'(x)=2x$. Donc
$$h'(x)=\frac{2x}{x^2+1}\quad\text{pour tout }x\in\mathbb{R}.$$

**Étape 2 — Évaluer en $2$.**
On remplace $x$ par $2$ :
$$h'(2)=\frac{2\times2}{2^2+1}=\frac45=0{,}8.$$

**Étape 3 — Vérifier et conclure.**
Le réel $2$ appartient à $\mathbb{R}$ et $2^2+1=5\neq0$. La valeur demandée est $0{,}8$.

> **Conclusion.** On a $h'(2)=\boxed{0.8}$.`,
    r`**Étape 1 — Vérifier A et B.**
A : $h(-x)=\ln((-x)^2+1)=\ln(x^2+1)=h(x)$, donc $h$ est paire. A est vraie. B : $h'(x)=\dfrac{2x}{x^2+1}$ est négative sur $]-\infty,0[$ et positive sur $]0,+\infty[$. La fonction $h$ décroît donc puis croît, et son minimum est atteint en $0$ avec $h(0)=\ln1=0$. B est vraie.

**Étape 2 — Vérifier C et réfuter D.**
C : quand $x\to+\infty$, $x^2+1\to+\infty$, donc $\ln(x^2+1)\to+\infty$. C est vraie. D : $h$ est décroissante sur $]-\infty,0]$ et croissante sur $[0,+\infty[$ ; elle n'est pas croissante sur $\mathbb{R}$ tout entier. D est fausse.

**Étape 3 — Conclure.**
Les affirmations vraies sont A, B et C.

> **Conclusion.** La bonne réponse est la proposition A : « $h$ est paire sur $\mathbb{R}$. », la proposition B : « $h$ admet un minimum global égal à $0$, atteint en $x=0$. » et la proposition C : « $\lim_{x\to+\infty}h(x)=+\infty$. ».`,
    r`**Étape 1 — Calculer $h'(x)$.**
On a $h'(x)=\dfrac{2x}{x^2+1}$ sur $\mathbb{R}$.

**Étape 2 — Dériver le quotient pour obtenir $h''(x)$.**
Posons $u(x)=2x$ et $v(x)=x^2+1$, avec $u'(x)=2$ et $v'(x)=2x$. Alors
$$h''(x)=\frac{u'(x)v(x)-u(x)v'(x)}{v(x)^2}
=\frac{2(x^2+1)-2x\times2x}{(x^2+1)^2}.$$
Le numérateur vaut $2x^2+2-4x^2=2-2x^2=2(1-x^2)$, donc
$$h''(x)=\frac{2(1-x^2)}{(x^2+1)^2}.$$

**Étape 3 — Évaluer en $0$.**
$$h''(0)=\frac{2(1-0^2)}{(0^2+1)^2}=\frac21=2.$$

**Étape 4 — Conclure.**
La valeur demandée est $2$.

> **Conclusion.** On a $h''(0)=\boxed{2}$.`,
    r`**Étape 1 — Calculer $h'(x)$.**
Pour $h(x)=\ln(x^2+1)$, on a
$$h'(x)=\frac{2x}{x^2+1}.$$

**Étape 2 — Évaluer en $-1$.**
On remplace $x$ par $-1$ :
$$h'(-1)=\frac{2\times(-1)}{(-1)^2+1}=\frac{-2}{2}=-1.$$

**Étape 3 — Éliminer les distracteurs et conclure.**
A $1$ est la valeur de $h'(1)$, pas de $h'(-1)$. B $0$ est la valeur de $h'(0)$. C $-\dfrac12$ ne correspond pas au calcul. Seule D convient. La valeur demandée est $-1$.

> **Conclusion.** La bonne réponse est la proposition D : « $-1$ ».`,
    r`**Étape 1 — Calculer $h'(x)$.**
On a
$$h'(x)=\frac{2x}{x^2+1}.$$

**Étape 2 — Appliquer la formule du quotient.**
Posons $u(x)=2x$ et $v(x)=x^2+1$. Alors $u'(x)=2$, $v'(x)=2x$ et
$$h''(x)=\frac{2(x^2+1)-2x\times2x}{(x^2+1)^2}.$$

**Étape 3 — Simplifier le numérateur.**
$$2(x^2+1)-4x^2=2x^2+2-4x^2=2-2x^2=2(1-x^2).$$
Ainsi
$$h''(x)=\frac{2(1-x^2)}{(x^2+1)^2}.$$

**Étape 4 — Conclure.**
Cette expression est définie sur $\mathbb{R}$ car $x^2+1>0$.

> **Conclusion.** On a $h''(x)=\boxed{\dfrac{2(1-x^2)}{(x^2+1)^2}}$, soit $\text{2*(1-x2)/(x2+1)2}$.`,
    r`**Étape 1 — Utiliser l'expression de $h''(x)$.**
On a
$$h''(x)=\frac{2(1-x^2)}{(x^2+1)^2}.$$

**Étape 2 — Évaluer en $2$.**
On remplace $x$ par $2$ :
$$h''(2)=\frac{2(1-2^2)}{(2^2+1)^2}=\frac{2(1-4)}{5^2}=\frac{-6}{25}=-0{,}24.$$

**Étape 3 — Vérifier le signe.**
Le réel $2$ est en dehors de l'intervalle $[-1,1]$, où $1-x^2<0$ : $h''(2)$ doit être négatif, ce qui est bien le cas. La valeur demandée est $-0{,}24$.

> **Conclusion.** On a $h''(2)=\boxed{-0.24}$.`,
    r`**Étape 1 — Calculer et factoriser $h''(x)$.**
On a
$$h''(x)=\frac{2(1-x^2)}{(x^2+1)^2}.$$
Le dénominateur $(x^2+1)^2$ est strictement positif, donc $h''(x)$ a le signe de $1-x^2$.

**Étape 2 — Étudier le signe de $1-x^2$.**
On a
$$1-x^2=(1-x)(1+x)\ge0\iff x\in[-1,1].$$
Ainsi $h''(x)\ge0$ sur $[-1,1]$ et $h''(x)\le0$ sur $]-\infty,-1]$ et sur $[1,+\infty[$.

**Étape 3 — Conclure à la convexité et éliminer les distracteurs.**
La fonction $h$ est donc convexe sur $[-1,1]$ et concave en dehors. B est l'intervalle de concavité, C est faux car $h''$ change de signe, D est incomplet. Seule A convient.

> **Conclusion.** La bonne réponse est la proposition A : « $[-1,1]$ ».`,
    r`**Étape 1 — Chercher les zéros de $h''$.**
On a
$$h''(x)=\frac{2(1-x^2)}{(x^2+1)^2}.$$
Le dénominateur ne s'annule jamais, donc
$$h''(x)=0\iff1-x^2=0\iff x=-1\text{ ou }x=1.$$

**Étape 2 — Vérifier le changement de signe.**
Le signe de $h''$ est celui de $1-x^2$ : positif sur $]-1,1[$, négatif sur $]-\infty,-1[$ et sur $]1,+\infty[$. La dérivée seconde change donc de signe en $-1$ et en $1$.

**Étape 3 — Identifier les points d'inflexion.**
La courbe admet deux points d'inflexion :
$$\left(-1;\ln2\right)\quad\text{et}\quad\left(1;\ln2\right).$$
Il y en a donc exactement $2$.

> **Conclusion.** La courbe admet $\boxed{2}$ points d'inflexion.`,
    r`**Étape 1 — Établir le signe de $h''$.**
On a
$$h''(x)=\frac{2(1-x^2)}{(x^2+1)^2}.$$
Le dénominateur est strictement positif et le numérateur $2(1-x^2)$ a le signe de $1-x^2$. A est vraie.

**Étape 2 — Vérifier B et C.**
Sur $]-\infty,-1[$, on a $x^2>1$, donc $1-x^2<0$ et $h''(x)<0$ : $h$ est concave sur $]-\infty,-1]$. B est vraie. Sur $]-1,1[$, on a $1-x^2>0$, donc $h''(x)>0$ : $h$ est convexe sur $[-1,1]$. C est vraie.

**Étape 3 — Réfuter D et conclure.**
Sur $]-1,1[$, $h''(x)>0$ : $h$ est convexe et non concave sur $[-1,1]$. D est fausse. Les affirmations vraies sont A, B et C.

> **Conclusion.** La bonne réponse est la proposition A : « $h''(x)$ a le signe de $1-x^2$. », la proposition B : « $h$ est concave sur $]-\infty,-1]$. » et la proposition C : « $h$ est convexe sur $[-1,1]$. ».`,
    r`**Étape 1 — Reconnaître une solution évidente.**
On a $h(0)=\ln(0^2+1)=\ln1=0$. Le réel $x=0$ est donc solution de l'équation $h(x)=x$.

**Étape 2 — Étudier la fonction $\varphi(x)=h(x)-x$.**
Pour tout réel $x$,
$$\varphi'(x)=h'(x)-1=\frac{2x}{x^2+1}-1=\frac{2x-(x^2+1)}{x^2+1}.$$
Le numérateur vaut
$$2x-x^2-1=-(x^2-2x+1)=-(x-1)^2.$$
Ainsi
$$\varphi'(x)=-\frac{(x-1)^2}{x^2+1}\le0,$$
avec $\varphi'(x)<0$ pour tout $x\neq1$. La fonction $\varphi$ est donc strictement décroissante sur $\mathbb{R}$.

**Étape 3 — Conclure à l'unicité.**
Une fonction strictement monotone sur $\mathbb{R}$ prend la valeur $0$ au plus une fois. Comme $\varphi(0)=0$, l'unique solution est $x=0$. L'équation admet donc exactement $1$ solution.

> **Conclusion.** L'équation admet $\boxed{1}$ solution dans $\mathbb{R}$.`,
    r`**Étape 1 — Déterminer les zéros de $h''$ et leur signe.**
On a
$$h''(x)=\frac{2(1-x^2)}{(x^2+1)^2}.$$
Comme $x^2+1>0$, $h''(x)$ a le signe de $1-x^2$ : positif sur $]-1,1[$, nul en $-1$ et $1$, négatif à l'extérieur de $[-1,1]$.

**Étape 2 — Identifier les points d'inflexion.**
La dérivée seconde change de signe en $-1$ et en $1$. De plus,
$$h(-1)=h(1)=\ln(1^2+1)=\ln2.$$
Les points d'inflexion sont donc $(-1;\ln2)$ et $(1;\ln2)$. B est vraie.

**Étape 3 — Éliminer les distracteurs.**
A est faux : en $0$, $h''(0)=2>0$ ne s'annule pas et la courbure ne change pas de sens ; $0$ donne un minimum, pas un point d'inflexion. C est faux car deux points d'inflexion existent. D est faux car $\lim_{x\to+\infty}h(x)=+\infty$ : il n'y a pas d'asymptote horizontale. Seule B convient.

> **Conclusion.** La bonne réponse est la proposition B : « La courbe admet deux points d'inflexion : $(-1;\ln2)$ et $(1;\ln2)$. ».`,
    r`**Étape 1 — Étudier le signe de $h''$.**
On a
$$h''(x)=\frac{2(1-x^2)}{(x^2+1)^2}.$$
Le signe de $h''$ est celui de $1-x^2$ : positif pour $x\in]-1,1[$, nul en $\pm1$, négatif pour $x<-1$ ou $x>1$.

**Étape 2 — Vérifier A et B.**
Sur $[-1,1]$, on a $h''(x)\ge0$, donc $h$ est convexe sur $[-1,1]$. A est vraie. Sur $]-\infty,-1]$ et sur $[1,+\infty[$, on a $h''(x)\le0$, donc $h$ est concave sur chacun de ces intervalles. B est vraie.

**Étape 3 — Vérifier C et réfuter D.**
$h''$ change de signe en $-1$ et en $1$, et $h(\pm1)=\ln2$. Les points d'inflexion sont donc $(-1;\ln2)$ et $(1;\ln2)$. C est vraie. Pour $x>1$ ou $x<-1$, on a $h''(x)<0$, donc D est fausse.

**Étape 4 — Conclure.**
Les affirmations vraies sont A, B et C.

> **Conclusion.** La bonne réponse est la proposition A : « $h$ est convexe sur $[-1,1]$. », la proposition B : « $h$ est concave sur $]-\infty,-1]$ et sur $[1,+\infty[$. » et la proposition C : « Les points d'inflexion de la courbe sont $(-1;\ln2)$ et $(1;\ln2)$. ».`,
    r`**Étape 1 — Effectuer un changement de variable.**
Pour tout réel $x$, posons $t=x^2$. On a $t\ge0$, et l'inégalité $\ln(x^2+1)\le x^2$ devient
$$\ln(1+t)\le t\quad\text{pour tout }t\ge0.$$

**Étape 2 — Étudier $\psi(t)=t-\ln(1+t)$.**
La fonction $\psi$ est définie et dérivable sur $[0,+\infty[$, avec
$$\psi'(t)=1-\frac{1}{1+t}=\frac{1+t-1}{1+t}=\frac{t}{1+t}.$$
Pour $t>0$, on a $\psi'(t)>0$, donc $\psi$ est strictement croissante sur $[0,+\infty[$.

**Étape 3 — Conclure à l'inégalité.**
On a $\psi(0)=0-\ln1=0$. Pour tout $t\ge0$, la stricte croissance donne $\psi(t)\ge\psi(0)=0$, c'est-à-dire
$$t-\ln(1+t)\ge0\iff\ln(1+t)\le t.$$
En remplaçant $t$ par $x^2$, on obtient $\ln(x^2+1)\le x^2$ pour tout réel $x$. L'inégalité est vraie ; la réponse est oui.

> **Conclusion.** La réponse est « oui » : pour tout réel $x$, $\ln(x^2+1)\le x^2$, avec égalité en $x=0$.`,
    r`**Étape 1 — Calculer $h(1)$ et $h'(1)$.**
On a
$$h(1)=\ln(1^2+1)=\ln2,\qquad h'(1)=\frac{2\times1}{1^2+1}=1.$$

**Étape 2 — Écrire l'équation de la tangente.**
La tangente à la courbe au point d'abscisse $1$ a pour équation
$$y=h'(1)(x-1)+h(1)=x-1+\ln2.$$

**Étape 3 — Étudier la position relative.**
Posons $\varphi(x)=h(x)-(x-1+\ln2)$. On a $\varphi(1)=0$ et
$$\varphi'(x)=h'(x)-1=\frac{2x}{x^2+1}-1=-\frac{(x-1)^2}{x^2+1}\le0.$$
La fonction $\varphi$ est strictement décroissante sur $\mathbb{R}$. Donc $\varphi(x)>0$ pour $x<1$ et $\varphi(x)<0$ pour $x>1$ : la courbe est au-dessus de la tangente avant $1$ et en dessous après $1$.

**Étape 4 — Conclure.**
La courbe traverse bien sa tangente au point d'abscisse $1$, qui est un point d'inflexion. La réponse est oui.

> **Conclusion.** La réponse est « oui » : la tangente en $x=1$ est $y=x-1+\ln2$ et la courbe change de côté en ce point.`,
  ],
  "tle-logarithme-p6-s0": [
    r`**Étape 1 — Rappeler le domaine.**
$\ln x$ est défini pour $x>0$.

**Étape 2 — Résoudre l'équation.**
$\ln x=0\iff x=e^0=1$.

**Étape 3 — Identifier la proposition correcte.**
C'est la proposition A : « $x=1$ ». La proposition B est fausse car $\ln 0$ n'existe pas. La proposition C est fausse car $\ln e=1$. La proposition D est fausse car $\ln 0$ n'existe pas. Seule A convient.

> **Conclusion.** La bonne réponse est la proposition A : « $x=1$ ».`,
    r`**Étape 1 — Rappeler le domaine.**
$\ln x$ est défini pour $x>0$.

**Étape 2 — Utiliser la stricte croissance de $\ln$.**
$\ln x=\ln 5\iff x=5$.

**Étape 3 — Vérifier.**
La valeur $5$ est bien strictement positive, donc elle appartient au domaine. La solution est $5$. On peut aussi écrire $\ln 5=\ln 5$ : l'égalité est bien vérifiée. Comme $\ln$ est strictement croissante, $x=5$ est l'unique solution.

> **Conclusion.** La valeur est $\boxed{5}$.`,
    r`**Étape 1 — Rappeler l'équivalence.**
Pour $c\in\mathbb{R}$, $\ln x=c\iff x=e^c$.

**Étape 2 — Appliquer avec $c=2$.**
$\ln x=2\iff x=e^2$.

**Étape 3 — Identifier la proposition correcte.**
C'est la proposition B : « $x=e^2$ ». La proposition A est fausse : $x=2$ donne $\ln 2\ne2$. La proposition C est fausse : $\ln 2$ n'est pas la solution. La proposition D est fausse : $2e$ ne vérifie pas l'équation. Seule B convient.

> **Conclusion.** La bonne réponse est la proposition B : « $x=e^2$ ».`,
    r`**Étape 1 — Vérifier A et B.**
$\ln A=\ln B\iff A=B$ pour $A,B>0$ : A est vraie. $\ln A=c\iff A=e^c$ : B est vraie.

**Étape 2 — Vérifier C.**
$\ln A\le\ln B\iff 0<A\le B$ car $\ln$ est strictement croissante : C est vraie.

**Étape 3 — Éliminer D.**
La proposition D est fausse : $\ln A\le c\iff 0<A\le e^c$, et non $0<A\le c$.

> **Conclusion.** Les bonnes réponses sont les propositions A : « $\ln A=\ln B\iff A=B$ », B : « $\ln A=c\iff A=e^c$ » et C : « $\ln A\le\ln B\iff 0<A\le B$ ».`,
    r`**Étape 1 — Rappeler le domaine.**
$\ln x$ est défini pour $x>0$.

**Étape 2 — Utiliser la stricte croissance de $\ln$.**
$\ln x=\ln 7\iff x=7$.

**Étape 3 — Vérifier.**
La valeur $7$ est strictement positive, donc elle appartient au domaine. La solution est $7$. On peut aussi écrire $\ln 7=\ln 7$ : l'égalité est bien vérifiée. Comme $\ln$ est strictement croissante, $x=7$ est l'unique solution.

> **Conclusion.** La valeur est $\boxed{7}$.`,
    r`**Étape 1 — Écrire la condition de définition.**
$\ln(x-2)$ est défini si et seulement si $x-2>0$, c'est-à-dire $x>2$.

**Étape 2 — Identifier la proposition correcte.**
L'ensemble de définition est donc $]2,+\infty[$. C'est la proposition C : « $]2,+\infty[$ ».

**Étape 3 — Éliminer les autres propositions.**
La proposition A est fausse car elle contient $2$, où $\ln 0$ n'existe pas. La proposition B est fausse car elle correspond à $x<2$. La proposition D est fausse car $\ln(x-2)$ n'est pas définie sur tout $\mathbb{R}$. Seule C convient.

> **Conclusion.** La bonne réponse est la proposition C : « $]2,+\infty[$ ».`,
    r`**Étape 1 — Vérifier A et B.**
$\ln(x-1)$ est défini si $x-1>0$, soit $x>1$ : A est vraie. $\ln(x^2)$ est défini si $x^2>0$, soit $x\ne0$ : B est vraie.

**Étape 2 — Vérifier C.**
$\ln A\le c\iff 0<A\le e^c$ : C est vraie.

**Étape 3 — Éliminer D.**
La proposition D est fausse : $\ln A\ge c\iff A\ge e^c$ avec la condition $A>0$ ; sans condition, elle est incomplète.

> **Conclusion.** Les bonnes réponses sont les propositions A : « Le domaine de $\ln(x-1)$ est $]1,+\infty[$ », B : « Le domaine de $\ln(x^2)$ est $\mathbb{R}^*$ » et C : « $\ln A\le c\iff 0<A\le e^c$ ».`,
    r`**Étape 1 — Rappeler le domaine.**
$\ln(2x-1)$ est défini pour $2x-1>0$, soit $x>\frac12$.

**Étape 2 — Résoudre.**
$\ln(2x-1)=0\iff 2x-1=e^0=1\iff 2x=2\iff x=1$.

**Étape 3 — Vérifier.**
La valeur $x=1$ vérifie $x>\frac12$, donc elle appartient au domaine. La solution est $1$. On vérifie que $2\times1-1=1>0$ et $\ln 1=0$. La solution est unique car $\ln$ est strictement croissante.

> **Conclusion.** La valeur est $\boxed{1}$.`,
    r`**Étape 1 — Rappeler le domaine.**
$\ln x$ est défini pour $x>0$.

**Étape 2 — Résoudre.**
$\ln x=-1\iff x=e^{-1}=\frac1e>0$.

**Étape 3 — Conclure.**
La solution est $x=\frac1e$, et non $x=-1$ : $\ln(-1)$ n'existe pas. La réponse est « non ». En effet, $\ln x=-1\iff x=e^{-1}=\frac1e\approx0.37>0$. La valeur $-1$ est hors du domaine de définition de $\ln$. On retient que $\ln x=c$ équivaut à $x=e^c$, qui est toujours strictement positif. Ainsi $S=\{\frac1e\}$.

> **Conclusion.** La réponse est « non ».`,
    r`**Étape 1 — Rappeler le domaine.**
$\ln(x+3)$ est défini pour $x+3>0$, soit $x>-3$.

**Étape 2 — Résoudre.**
$\ln(x+3)=\ln 5\iff x+3=5\iff x=2$.

**Étape 3 — Vérifier.**
La valeur $x=2$ vérifie $x>-3$, donc elle appartient au domaine. La solution est $2$. On vérifie que $2+3=5>0$ et $\ln 5=\ln 5$. La solution est unique car $\ln$ est strictement croissante. Ainsi $S=\{2\}$.

> **Conclusion.** La valeur est $\boxed{2}$.`,
    r`**Étape 1 — Déterminer le domaine.**
Il faut $3x-1>0$ et $x+2>0$, soit $x>\frac13$ et $x>-2$, donc $x>\frac13$.

**Étape 2 — Résoudre.**
$\ln(3x-1)=\ln(x+2)\iff 3x-1=x+2\iff 2x=3\iff x=\frac32=1.5$.

**Étape 3 — Vérifier.**
$x=1.5>\frac13$, donc la solution appartient au domaine. On vérifie que $3\times1.5-1=3.5>0$ et $1.5+2=3.5>0$. La solution est $1.5$. Les deux arguments sont égaux à $3.5$, donc leurs logarithmes sont égaux. La solution est unique.

> **Conclusion.** La valeur est $\boxed{1.5}$.`,
    r`**Étape 1 — Rappeler le domaine.**
$\ln x$ est défini pour $x>0$.

**Étape 2 — Résoudre l'inéquation.**
$\ln x\le1\iff 0<x\le e^1=e$.

**Étape 3 — Identifier la proposition correcte.**
L'ensemble des solutions est $]0,e]$. C'est la proposition D : « $]0,e]$ ». La proposition A est fausse car elle contient des réels négatifs. La proposition B est fausse car elle contient $0$. La proposition C est fausse car la borne supérieure est $e$ et non $1$. Seule D convient.

> **Conclusion.** La bonne réponse est la proposition D : « $]0,e]$ ».`,
    r`**Étape 1 — Vérifier A et B.**
Pour $\ln(x-1)+\ln(x+3)=\ln5$, le domaine est $x>1$. Alors $(x-1)(x+3)=5$, soit $x^2+2x-8=0$, donc $x=2$ ou $x=-4$. Seule $x=2$ est dans le domaine : A est vraie. La valeur $x=-4$ est hors domaine : B est vraie.

**Étape 2 — Vérifier C.**
$\ln x\le1\iff 0<x\le e$ : C est vraie.

**Étape 3 — Éliminer D.**
La proposition D est fausse : $\ln x\le0\iff 0<x\le1$, et non $x\le0$.

> **Conclusion.** Les bonnes réponses sont les propositions A : « L'équation $\ln(x-1)+\ln(x+3)=\ln 5$ a pour solution $x=2$ », B : « La solution $x=-4$ de l'équation algébrique est à rejeter » et C : « L'inéquation $\ln x\le1$ a pour solution $]0,e]$ ».`,
    r`**Étape 1 — Déterminer le domaine.**
Il faut $2x-1>0$ et $x+3>0$, soit $x>\frac12$ et $x>-3$, donc $x>\frac12$.

**Étape 2 — Résoudre.**
$\ln(2x-1)=\ln(x+3)\iff 2x-1=x+3\iff x=4$.

**Étape 3 — Vérifier.**
$x=4>\frac12$, donc la solution appartient au domaine. La réponse est « oui ». On vérifie que $2\times4-1=7>0$ et $4+3=7>0$, donc $\ln 7=\ln 7$. La solution est bien $x=4$.

> **Conclusion.** La réponse est « oui ».`,
    r`**Étape 1 — Déterminer le domaine.**
Il faut $x-1>0$ et $x+3>0$, soit $x>1$ et $x>-3$, donc $x>1$.

**Étape 2 — Tester $x=-4$.**
Pour $x=-4$, $x-1=-5<0$ et $x+3=-1<0$ : les logarithmes ne sont pas définis.

**Étape 3 — Conclure.**
$x=-4$ n'appartient pas au domaine, ce n'est donc pas une solution. La réponse est « non ». En effet, l'équation algébrique $(x-1)(x+3)=5$ donne $x=2$ ou $x=-4$, mais seule $x=2$ vérifie $x>1$. La valeur $x=-4$ doit être rejetée.

> **Conclusion.** La réponse est « non ».`,
    r`**Étape 1 — Déterminer le domaine.**
$\ln(x^2)$ est défini pour $x^2>0$, soit $x\ne0$.

**Étape 2 — Résoudre.**
$2\ln2=\ln(2^2)=\ln4$. Donc $\ln(x^2)\le\ln4\iff 0<x^2\le4$. Or $x^2\le4\iff -2\le x\le2$, et $x\ne0$.

**Étape 3 — Identifier la proposition correcte.**
L'ensemble des solutions est $[-2,0[\cup]0,2]$. C'est la proposition A. La proposition B oublie les solutions négatives. Les propositions C et D contiennent $0$, qui est exclu du domaine. Seule A convient.

> **Conclusion.** La bonne réponse est la proposition A : « $[-2,0[\cup]0,2]$ ».`,
    r`**Étape 1 — Poser le changement de variable.**
Le domaine est $x>0$. Posons $X=\ln x$, avec $X\in\mathbb{R}$. L'équation devient $X^2-3X+2=0$.

**Étape 2 — Résoudre en $X$.**
$(X-1)(X-2)=0$, donc $X=1$ ou $X=2$.

**Étape 3 — Revenir à $x$.**
$\ln x=1\iff x=e$ et $\ln x=2\iff x=e^2$. Les deux valeurs sont strictement positives. Il y a donc deux solutions. On vérifie que $e>0$ et $e^2>0$. Les solutions sont $x=e$ et $x=e^2$.

> **Conclusion.** La valeur est $\boxed{2}$.`,
    r`**Étape 1 — Déterminer le domaine.**
Il faut $x^2-1>0$ et $x-1>0$. Pour $x>1$, $x^2-1=(x-1)(x+1)>0$, donc le domaine est $x>1$.

**Étape 2 — Simplifier et résoudre.**
Sur ce domaine, $\ln(x^2-1)-\ln(x-1)=\ln\frac{x^2-1}{x-1}=\ln(x+1)$. L'équation devient $\ln(x+1)=2$, donc $x+1=e^2$, soit $x=e^2-1$.

**Étape 3 — Vérifier.**
Comme $e^2>2$, $x=e^2-1>1$ : la solution appartient au domaine. Il y a une seule solution.

> **Conclusion.** La valeur est $\boxed{1}$.`,
    r`**Étape 1 — Déterminer le domaine.**
Il faut $x-1>0$ et $x+2>0$, soit $x>1$ et $x>-2$, donc $x>1$.

**Étape 2 — Résoudre.**
Sur ce domaine, $\ln(x-1)+\ln(x+2)=\ln((x-1)(x+2))$. L'équation équivaut à $(x-1)(x+2)=4$, soit $x^2+x-6=0$, donc $(x-2)(x+3)=0$ : $x=2$ ou $x=-3$.

**Étape 3 — Vérifier.**
Seule $x=2$ appartient au domaine $x>1$. De plus $2\in]1,2]$. La réponse est « oui ».

> **Conclusion.** La réponse est « oui ».`,
    r`**Étape 1 — Vérifier A et B.**
Pour $\ln(x^2-1)-\ln(x-1)=2$, le domaine est $x>1$ et la solution est $x=e^2-1$ : A est vraie. Pour $(\ln x)^2-3\ln x+2=0$, le domaine est $x>0$ et les solutions sont $x=e$ et $x=e^2$ : B est vraie.

**Étape 2 — Vérifier C.**
$\ln(x^2)\le2\ln2\iff 0<x^2\le4$, donc $x\in[-2,0[\cup]0,2]$ : C est vraie.

**Étape 3 — Éliminer D.**
La proposition D est fausse : le domaine de $\ln(x-1)+\ln(x+2)\le\ln4$ est $x>1$, et la solution est $]1,2]$, pas $[-3,2]$.

> **Conclusion.** Les bonnes réponses sont les propositions A : « L'équation $\ln(x^2-1)-\ln(x-1)=2$ a pour solution $x=e^2-1$ », B : « L'équation $(\ln x)^2-3\ln x+2=0$ a pour solutions $x=e$ et $x=e^2$ » et C : « L'inéquation $\ln(x^2)\le2\ln2$ a pour solution $[-2,0[\cup]0,2]$ ».`,
  ],
  "tle-logarithme-p6-s1": [
    r`**Étape 1 — Rappeler la règle.**
Pour $A,B>0$, $\ln A\ge\ln B\iff A\ge B$, car $\ln$ est strictement croissante sur $]0,+\infty[$.

**Étape 2 — Résoudre.**
$\ln x\ge\ln 3\iff x\ge3$ (la condition $x>0$ est alors automatique). L'ensemble des solutions est $[3,+\infty[$.

**Étape 3 — Identifier la proposition correcte.**
C'est la proposition A : « $[3,+\infty[$ ». La proposition B exclut $3$, or $\ln 3=\ln 3$. La proposition C correspond à $\ln x\le\ln 3$. La proposition D contient $0$, qui est hors du domaine. Seule A convient.

> **Conclusion.** La bonne réponse est la proposition A : « $[3,+\infty[$ ».`,
    r`**Étape 1 — Résoudre l'inéquation.**
$\ln x\le\ln 4\iff 0<x\le4$. L'ensemble des solutions est $]0,4]$.

**Étape 2 — Lire la borne supérieure.**
La borne supérieure de $]0,4]$ est $4$.

**Étape 3 — Vérifier.**
En $x=4$, $\ln 4=\ln 4$ : l'égalité est vérifiée. Pour $x>4$, $\ln x>\ln 4$. La borne supérieure est bien $4$. L'ensemble des solutions est l'intervalle $]0,4]$, qui admet bien $4$ pour borne supérieure.

> **Conclusion.** La valeur est $\boxed{4}$.`,
    r`**Étape 1 — Déterminer le domaine.**
Il faut $2x-1>0$ et $x+3>0$, soit $x>\frac12$ et $x>-3$, donc $x>\frac12$.

**Étape 2 — Résoudre sur le domaine.**
$\ln(2x-1)>\ln(x+3)\iff 2x-1>x+3\iff x>4$. Comme $]4,+\infty[\subset]\frac12,+\infty[$, l'ensemble des solutions est $]4,+\infty[$.

**Étape 3 — Identifier la proposition correcte.**
C'est la proposition B : « $]4,+\infty[$ ». La proposition A est fausse car elle donne $x<4$. La proposition C contient des valeurs négatives. La proposition D contient $\frac12$, où $\ln(2x-1)$ n'existe pas. Seule B convient.

> **Conclusion.** La bonne réponse est la proposition B : « $]4,+\infty[$ ».`,
    r`**Étape 1 — Vérifier A et B.**
$\ln$ est strictement croissante sur $]0,+\infty[$ : pour $A,B>0$, $\ln A\le\ln B\iff A\le B$ et $\ln A\ge\ln B\iff A\ge B$. A et B sont vraies.

**Étape 2 — Vérifier C.**
$\ln x\le\ln 5\iff 0<x\le5$ : C est vraie.

**Étape 3 — Éliminer D.**
La proposition D est fausse : $\ln x\le\ln 5\iff 0<x\le5$, et non $x\le5$ sans condition, car $\ln x$ n'est pas défini pour $x\le0$.

> **Conclusion.** Les bonnes réponses sont les propositions A : « Pour $A,B>0$, $\ln A\le\ln B\iff A\le B$ », B : « Pour $A,B>0$, $\ln A\ge\ln B\iff A\ge B$ » et C : « $\ln x\le\ln 5\iff 0<x\le5$ ».`,
    r`**Étape 1 — Déterminer le domaine.**
$\ln(x+1)$ est défini pour $x+1>0$, soit $x>-1$.

**Étape 2 — Résoudre.**
$\ln(x+1)\ge\ln 3\iff x+1\ge3\iff x\ge2$. L'ensemble des solutions est $[2,+\infty[$.

**Étape 3 — Lire la plus petite solution.**
La plus petite valeur de $[2,+\infty[$ est $2$. On vérifie que $\ln(2+1)=\ln 3$. L'ensemble des solutions est l'intervalle $[2,+\infty[$, de borne inférieure $2$.

> **Conclusion.** La valeur est $\boxed{2}$.`,
    r`**Étape 1 — Déterminer le domaine.**
$\ln(2x)$ est défini pour $2x>0$, soit $x>0$.

**Étape 2 — Résoudre.**
$\ln(2x)\le\ln 6\iff 0<2x\le6\iff 0<x\le3$. L'ensemble des solutions est $]0,3]$.

**Étape 3 — Lire la borne supérieure.**
La borne supérieure de $]0,3]$ est $3$. On vérifie que $\ln(2\times3)=\ln 6$. L'ensemble des solutions est l'intervalle $]0,3]$, qui admet bien $3$ pour borne supérieure.

> **Conclusion.** La valeur est $\boxed{3}$.`,
    r`**Étape 1 — Déterminer le domaine.**
Il faut $2x+1>0$ et $x-1>0$, soit $x>-\frac12$ et $x>1$, donc $x>1$.

**Étape 2 — Résoudre sur le domaine.**
$\ln(2x+1)\le\ln(x-1)\iff 2x+1\le x-1\iff x\le-2$. Or $x>1$ : il n'y a aucune solution. L'ensemble des solutions est $\varnothing$.

**Étape 3 — Identifier la proposition correcte.**
C'est la proposition C : « $\varnothing$ ». La proposition A correspond à $x>1$ sans résoudre. La proposition B est la solution algébrique $x\le-2$ sans le domaine. La proposition D mélange les deux bornes. En effet, $2x+1\le x-1\iff x\le-2$, ce qui contredit $x>1$. Seule C convient.

> **Conclusion.** La bonne réponse est la proposition C : « $\varnothing$ ».`,
    r`**Étape 1 — Vérifier A et B.**
Pour A : domaine $x>1$ ; $(x-1)(x+3)=5$ donne $x^2+2x-8=0$, soit $x=2$ ou $x=-4$ ; seule $x=2$ convient. A est vraie. Pour B : domaine $x>1$ ; $x(x-1)=2$ donne $x^2-x-2=0$, soit $x=2$ ou $x=-1$ ; seule $x=2$ convient. B est vraie.

**Étape 2 — Vérifier C.**
Pour C : domaine $x>0$ ; $2\ln x-\ln(x+1)=\ln x\iff\ln\frac{x^2}{x+1}=\ln x\iff\frac{x^2}{x+1}=x\iff x^2=x^2+x\iff x=0$, rejeté car $x>0$. L'ensemble des solutions est $\varnothing$ : C est vraie.

**Étape 3 — Éliminer D.**
La proposition D est fausse : la racine $\frac{3-\sqrt{13}}{2}$ est négative, donc hors du domaine $x>2$ ; la solution est $\frac{3+\sqrt{13}}{2}$.

> **Conclusion.** Les bonnes réponses sont les propositions A : « L'équation $\ln(x-1)+\ln(x+3)=\ln 5$ a pour solution $x=2$ », B : « L'équation $\ln x+\ln(x-1)=\ln 2$ a pour solution $x=2$ » et C : « L'équation $2\ln x-\ln(x+1)=\ln x$ a pour ensemble de solutions $\varnothing$ ».`,
    r`**Étape 1 — Déterminer le domaine.**
Il faut $x-1>0$ et $x+3>0$, soit $x>1$ et $x>-3$, donc $x>1$.

**Étape 2 — Tester $x=-4$.**
Pour $x=-4$, $x-1=-5<0$ et $x+3=-1<0$ : les deux logarithmes ne sont pas définis.

**Étape 3 — Conclure.**
$x=-4$ n'appartient pas au domaine : ce n'est pas une solution de l'équation. En effet, l'équation algébrique $(x-1)(x+3)=5$ donne $x=2$ ou $x=-4$, mais seule $x=2$ est dans le domaine. La réponse est « non ».

> **Conclusion.** La réponse est « non ».`,
    r`**Étape 1 — Déterminer le domaine.**
Il faut $x+1>0$ et $x-2>0$, soit $x>-1$ et $x>2$, donc $x>2$.

**Étape 2 — Résoudre.**
Sur ce domaine, $\ln(x+1)+\ln(x-2)=\ln((x+1)(x-2))$. L'équation équivaut à $(x+1)(x-2)=4$, soit $x^2-x-6=0$, donc $(x-3)(x+2)=0$ : $x=3$ ou $x=-2$.

**Étape 3 — Vérifier.**
Seule $x=3$ vérifie $x>2$. On contrôle que $(3+1)(3-2)=4$. La solution est $3$.

> **Conclusion.** La valeur est $\boxed{3}$.`,
    r`**Étape 1 — Déterminer le domaine.**
Il faut $2x-1>0$ et $x+3>0$, soit $x>\frac12$ et $x>-3$, donc $x>\frac12$.

**Étape 2 — Résoudre.**
$\ln(2x-1)=\ln(x+3)\iff 2x-1=x+3\iff x=4$.

**Étape 3 — Vérifier.**
$x=4>\frac12$, donc la solution appartient au domaine. On vérifie que $2\times4-1=7$ et $4+3=7$, donc $\ln 7=\ln 7$. La solution est $4$. Comme $\ln$ est strictement croissante, cette solution est unique.

> **Conclusion.** La valeur est $\boxed{4}$.`,
    r`**Étape 1 — Déterminer le domaine.**
Il faut $x-1>0$ et $x+2>0$, soit $x>1$ et $x>-2$, donc $x>1$.

**Étape 2 — Résoudre sur le domaine.**
$\ln(x-1)+\ln(x+2)\le\ln 4\iff\ln((x-1)(x+2))\le\ln 4\iff(x-1)(x+2)\le4$. Or $(x-1)(x+2)=x^2+x-2$, donc $x^2+x-6\le0$, soit $(x+3)(x-2)\le0$, d'où $-3\le x\le2$. Avec $x>1$, on obtient $]1,2]$.

**Étape 3 — Identifier la proposition correcte.**
C'est la proposition D : « $]1,2]$ ». La proposition A oublie le domaine. La proposition B exclut $2$, or $\ln 1+\ln 4=\ln 4$. La proposition C oublie le domaine et la borne $2$. Seule D convient.

> **Conclusion.** La bonne réponse est la proposition D : « $]1,2]$ ».`,
    r`**Étape 1 — Vérifier A et B.**
$\ln x\le1\iff\ln x\le\ln e\iff0<x\le e$ : A est vraie. $\ln(x^2)\le2\ln2\iff\ln(x^2)\le\ln4\iff0<x^2\le4\iff x\in[-2,0[\cup]0,2]$ : B est vraie.

**Étape 2 — Vérifier C.**
Avec $X=\ln x$, $X^2-3X+2\ge0\iff(X-1)(X-2)\ge0\iff X\le1$ ou $X\ge2$, soit $0<x\le e$ ou $x\ge e^2$ : C est vraie.

**Étape 3 — Éliminer D.**
La proposition D est fausse : le domaine est $x>1$ et $\ln(2x+1)\le\ln(x-1)\iff2x+1\le x-1\iff x\le-2$, incompatible avec $x>1$ ; l'ensemble des solutions est $\varnothing$.

> **Conclusion.** Les bonnes réponses sont les propositions A : « $\ln x\le1\iff x\in]0,e]$ », B : « $\ln(x^2)\le2\ln2\iff x\in[-2,0[\cup]0,2]$ » et C : « $(\ln x)^2-3\ln x+2\ge0\iff x\in]0,e]\cup[e^2,+\infty[$ ».`,
    r`**Étape 1 — Déterminer le domaine.**
Il faut $2x-1>0$ et $x+3>0$, soit $x>\frac12$ et $x>-3$, donc $x>\frac12$.

**Étape 2 — Résoudre.**
$\ln(2x-1)>\ln(x+3)\iff2x-1>x+3\iff x>4$. L'ensemble des solutions est $]4,+\infty[$.

**Étape 3 — Chercher le plus petit entier.**
Le plus petit entier strictement supérieur à $4$ est $5$. On vérifie que $2\times5-1=9>8=5+3$. L'entier $4$ est exclu car l'inégalité est stricte : en $x=4$, $\ln 7=\ln 7$.

> **Conclusion.** La valeur est $\boxed{5}$.`,
    r`**Étape 1 — Déterminer le domaine.**
Il faut $2x+1>0$ et $x-1>0$, soit $x>-\frac12$ et $x>1$, donc $x>1$.

**Étape 2 — Résoudre sur le domaine.**
$\ln(2x+1)\le\ln(x-1)\iff2x+1\le x-1\iff x\le-2$. Aucun réel $x>1$ ne vérifie $x\le-2$ : les conditions $x>1$ et $x\le-2$ sont incompatibles.

**Étape 3 — Conclure.**
L'ensemble des solutions est $\varnothing$ : l'inéquation n'admet aucune solution. En effet, $2x+1\le x-1\iff x\le-2$, ce qui est incompatible avec $x>1$. La réponse est « non ».

> **Conclusion.** La réponse est « non ».`,
    r`**Étape 1 — Poser le changement de variable.**
Le domaine est $x>0$. Posons $X=\ln x$. L'inéquation devient $X^2-3X+2\le0$.

**Étape 2 — Résoudre en $X$ puis revenir à $x$.**
$(X-1)(X-2)\le0\iff1\le X\le2$, donc $1\le\ln x\le2$, soit $\ln e\le\ln x\le\ln(e^2)$, d'où $e\le x\le e^2$. L'ensemble des solutions est $[e,e^2]$.

**Étape 3 — Identifier la proposition correcte.**
C'est la proposition A : « $[e,e^2]$ ». La proposition B correspond à l'inéquation inverse $\ge0$. La proposition C oublie la borne inférieure $e$. La proposition D oublie la borne supérieure $e^2$. Seule A convient.

> **Conclusion.** La bonne réponse est la proposition A : « $[e,e^2]$ ».`,
    r`**Étape 1 — Déterminer le domaine.**
Il faut $x^2-1>0$ et $x-1>0$. Pour $x>1$, $x^2-1=(x-1)(x+1)>0$, donc le domaine est $x>1$.

**Étape 2 — Simplifier et résoudre.**
Sur ce domaine, $\ln(x^2-1)-\ln(x-1)=\ln\frac{x^2-1}{x-1}=\ln(x+1)$. L'équation devient $\ln(x+1)=2$, donc $x+1=e^2$, soit $x=e^2-1$.

**Étape 3 — Vérifier et compter.**
Comme $e^2>2$, $x=e^2-1>1$ : la solution appartient au domaine. Il y a une seule solution.

> **Conclusion.** La valeur est $\boxed{1}$.`,
    r`**Étape 1 — Déterminer le domaine.**
$\ln(x^2)$ est défini pour $x^2>0$, soit $x\ne0$. La valeur $x=-1$ appartient bien au domaine.

**Étape 2 — Tester $x=-1$.**
$\ln((-1)^2)=\ln1=0$ et $2\ln2=\ln4>0$. Donc $\ln(x^2)\le2\ln2$ est vérifiée en $x=-1$, car $0\le\ln4$.

**Étape 3 — Conclure.**
$x=-1$ est bien solution de l'inéquation. L'ensemble des solutions est $[-2,0[\cup]0,2]$, qui contient $-1$. La réponse est « oui ».

> **Conclusion.** La réponse est « oui ».`,
    r`**Étape 1 — Déterminer le domaine.**
Il faut $x-1>0$ et $x+2>0$, soit $x>1$ et $x>-2$, donc $x>1$.

**Étape 2 — Tester $x=0$.**
Pour $x=0$, $x-1=-1<0$ : le logarithme $\ln(x-1)$ n'est pas défini. Donc $x=0$ n'appartient pas au domaine.

**Étape 3 — Conclure.**
$x=0$ n'est pas solution de l'inéquation. L'ensemble des solutions est $]1,2]$, qui ne contient pas $0$. La réponse est « non ».

> **Conclusion.** La réponse est « non ».`,
    r`**Étape 1 — Vérifier A et B.**
Pour A : domaine $x>1$ ; $(x-1)(x+3)=5$ donne $x^2+2x-8=0$, soit $x=2$ ou $x=-4$ ; seule $x=2$ convient : A est vraie. Pour B : domaine $x>\frac12$ ; $2x-1>x+3\iff x>4$ : B est vraie.

**Étape 2 — Vérifier C.**
Domaine $x>1$ ; $(x-1)(x+2)\le4\iff x^2+x-6\le0\iff-3\le x\le2$. Avec $x>1$, on obtient $]1,2]$ : C est vraie.

**Étape 3 — Éliminer D.**
La proposition D est fausse : le domaine est $x>1$ et $2x+1\le x-1\iff x\le-2$, incompatible avec $x>1$ ; l'ensemble des solutions est $\varnothing$.

> **Conclusion.** Les bonnes réponses sont les propositions A : « L'équation $\ln(x-1)+\ln(x+3)=\ln 5$ a pour unique solution $x=2$ », B : « $\ln(2x-1)>\ln(x+3)\iff x\in]4,+\infty[$ » et C : « $\ln(x-1)+\ln(x+2)\le\ln 4\iff x\in]1,2]$ ».`,
  ],
  "tle-logarithme-p7-s0": [
    r`**Étape 1 — Utiliser la définition.**
$\log 100=\frac{\ln 100}{\ln 10}=\frac{\ln(10^2)}{\ln 10}=\frac{2\ln 10}{\ln 10}=2$. On peut aussi écrire $100=10^2$, donc $\log 100=2$.

**Étape 2 — Identifier la proposition correcte.**
C'est la proposition A : « $2$ ». La proposition B est fausse : $\log 10=1$. La proposition C est fausse : $\log 100=2$ et non $100$. La proposition D est fausse : $\log 1=0$. Seule A convient.

> **Conclusion.** La bonne réponse est la proposition A : « $2$ ».`,
    r`**Étape 1 — Écrire le nombre en puissance de 10.**
$1000=10^3$.

**Étape 2 — Appliquer la propriété.**
Pour tout $n\in\mathbb{Z}$, $\log 10^n=n$. Donc $\log 1000=\log 10^3=3$.

**Étape 3 — Vérifier.**
On peut aussi écrire $\log 1000=\frac{\ln 1000}{\ln 10}=\frac{3\ln 10}{\ln 10}=3$. La valeur est $3$. On retient que le logarithme décimal d'une puissance de dix est l'exposant : $\log 10^3=3$.

> **Conclusion.** La valeur est $\boxed{3}$.`,
    r`**Étape 1 — Utiliser la définition.**
$\log 1=\frac{\ln 1}{\ln 10}=\frac{0}{\ln 10}=0$.

**Étape 2 — Identifier la proposition correcte.**
C'est la proposition B : « $0$ ». La proposition A est fausse : $\log 10=1$. La proposition C est fausse : $\log 10=1$ et non $10$. La proposition D est fausse : $\log\frac{1}{10}=-1$. Seule B convient.

**Étape 3 — Vérifier.**
Comme $1=10^0$, on a $\log 1=\log 10^0=0$. La courbe de $\log$ passe par le point $(1,0)$.

> **Conclusion.** La bonne réponse est la proposition B : « $0$ ».`,
    r`**Étape 1 — Vérifier A et B.**
$\log 10=1$ : A est vraie. Pour tout $n\in\mathbb{Z}$, $\log 10^n=n$ : B est vraie.

**Étape 2 — Vérifier C.**
$\log\frac{1}{10}=\log 10^{-1}=-1$ : C est vraie.

**Étape 3 — Éliminer D.**
La proposition D est fausse : $\log 0$ n'existe pas, car $\log$ est définie sur $]0,+\infty[$.

> **Conclusion.** Les bonnes réponses sont les propositions A : « $\log 10=1$ », B : « $\log 10^n=n$ pour tout $n\in\mathbb{Z}$ » et C : « $\log\frac{1}{10}=-1$ ».`,
    r`**Étape 1 — Appliquer la propriété.**
Pour tout $n\in\mathbb{Z}$, $\log 10^n=n$. Ici $n=5$, donc $\log 10^5=5$.

**Étape 2 — Vérifier par la définition.**
$\log 10^5=\frac{\ln 10^5}{\ln 10}=\frac{5\ln 10}{\ln 10}=5$.

**Étape 3 — Conclure.**
De façon générale, $\log 10^n=n$ pour tout entier relatif $n$. La valeur de $\log 10^5$ est $5$. On vérifie que $10^5=100000$ et que $\log 100000=5$.

> **Conclusion.** La valeur est $\boxed{5}$.`,
    r`**Étape 1 — Écrire l'inverse en puissance de 10.**
$10^{-3}=\frac{1}{10^3}=0.001$.

**Étape 2 — Appliquer la propriété.**
$\log 10^{-3}=-3$.

**Étape 3 — Vérifier.**
$\log 10^{-3}=\frac{\ln 10^{-3}}{\ln 10}=\frac{-3\ln 10}{\ln 10}=-3$. On peut aussi écrire $\log 0.001=\log\frac{1}{1000}=-\log 1000=-3$. La valeur est $-3$. Le signe négatif est cohérent avec $0.001<1$ : $\log x<0$ pour $0<x<1$.

> **Conclusion.** La valeur est $\boxed{-3}$.`,
    r`**Étape 1 — Rappeler la propriété.**
Pour $a,b>0$, $\log(ab)=\log a+\log b$.

**Étape 2 — Identifier la proposition correcte.**
C'est la proposition C : « $\log a+\log b$ ». La proposition A est fausse : le logarithme d'un produit n'est pas le produit des logarithmes. La proposition B est fausse : $\frac{\log a}{\log b}$ n'est pas $\log(ab)$. La proposition D est fausse : $\log a-\log b=\log\frac{a}{b}$. Seule C convient.

**Étape 3 — Vérifier sur un exemple.**
$\log(2\times5)=\log 10=1$ et $\log 2+\log 5=1$. La formule est cohérente.

> **Conclusion.** La bonne réponse est la proposition C : « $\log a+\log b$ ».`,
    r`**Étape 1 — Vérifier A et B.**
Pour $a,b>0$, $\log(ab)=\log a+\log b$ : A est vraie. Pour $a,b>0$, $\log\frac{a}{b}=\log a-\log b$ : B est vraie.

**Étape 2 — Vérifier C.**
Pour $a>0$ et $n\in\mathbb{Z}$, $\log(a^n)=n\log a$ : C est vraie.

**Étape 3 — Éliminer D.**
La proposition D est fausse : il n'existe aucune formule pour $\log(a+b)$. Par exemple $\log(1+1)=\log 2\approx0.301$ alors que $\log 1+\log 1=0$.

> **Conclusion.** Les bonnes réponses sont les propositions A : « $\log(ab)=\log a+\log b$ pour $a,b>0$ », B : « $\log\frac{a}{b}=\log a-\log b$ pour $a,b>0$ » et C : « $\log(a^n)=n\log a$ pour $a>0$ et $n\in\mathbb{Z}$ ».`,
    r`**Étape 1 — Rappeler le domaine.**
La fonction $\log$ est définie sur $]0,+\infty[$ : $\log 0$ n'existe pas.

**Étape 2 — Calculer $\log 1$.**
$\log 1=\frac{\ln 1}{\ln 10}=0$.

**Étape 3 — Conclure.**
L'égalité $\log 0=1$ est fausse : $0$ n'appartient pas au domaine de $\log$. On retient que $\log 1=0$ et que $\log 0$ n'a aucun sens. De plus, $\lim_{x\to0^+}\log x=-\infty$, ce qui confirme que $\log 0$ n'est pas un nombre. La réponse est « non ».

> **Conclusion.** La réponse est « non ».`,
    r`**Étape 1 — Écrire la racine comme une puissance.**
$\sqrt{10}=10^{1/2}$.

**Étape 2 — Appliquer la propriété.**
$\log\sqrt{10}=\log 10^{1/2}=\frac12=0.5$.

**Étape 3 — Vérifier.**
La propriété $\log\sqrt{a}=\frac12\log a$ pour $a>0$ donne $\log\sqrt{10}=\frac12\log 10=\frac12\times1=0.5$. On vérifie que $10^{0.5}=\sqrt{10}$. On peut aussi écrire $\log\sqrt{10}=\frac{\ln\sqrt{10}}{\ln 10}=\frac{\frac12\ln 10}{\ln 10}=\frac12$. La valeur est $0.5$.

> **Conclusion.** La valeur est $\boxed{0.5}$.`,
    r`**Étape 1 — Regrouper les logarithmes.**
Pour $a,b>0$, $\log a+\log b=\log(ab)$. Donc $\log 2+\log 5=\log(2\times5)=\log 10$.

**Étape 2 — Calculer.**
$\log 10=1$.

**Étape 3 — Vérifier.**
On a bien $\log 2+\log 5=\log 10=1$. C'est une identité utile : $\log 2+\log 5=1$ car $2\times5=10$. On peut aussi utiliser $\log 5=1-\log 2$. De même, $\log 20+\log 5=\log 100=2$. La valeur est $1$.

> **Conclusion.** La valeur est $\boxed{1}$.`,
    r`**Étape 1 — Écrire l'inverse en puissance de 10.**
$\frac{1}{100}=10^{-2}$.

**Étape 2 — Calculer.**
$\log\frac{1}{100}=\log 10^{-2}=-2$.

**Étape 3 — Identifier la proposition correcte.**
C'est la proposition D : « $-2$ ». La proposition A est fausse : $\log 100=2$. La proposition B est fausse : $\log\frac{1}{100}$ n'est pas $-\frac12$. La proposition C est fausse : $\log 100=2$ et non $100$. Seule D convient.

> **Conclusion.** La bonne réponse est la proposition D : « $-2$ ».`,
    r`**Étape 1 — Vérifier A et B.**
$\log 1000=\log 10^3=3$ : A est vraie. $\log 0.001=\log 10^{-3}=-3$ : B est vraie.

**Étape 2 — Vérifier C.**
$\log 10^7=7$ : C est vraie.

**Étape 3 — Éliminer D.**
La proposition D est fausse : $\log(-10)$ n'existe pas, car $-10\le0$ n'appartient pas au domaine $]0,+\infty[$.

> **Conclusion.** Les bonnes réponses sont les propositions A : « $\log 1000=3$ », B : « $\log 0.001=-3$ » et C : « $\log 10^7=7$ ».`,
    r`**Étape 1 — Regrouper les logarithmes.**
$\log 8+\log 125=\log(8\times125)=\log 1000$.

**Étape 2 — Calculer.**
$1000=10^3$, donc $\log 1000=3$.

**Étape 3 — Vérifier.**
On peut aussi écrire $\log 8=3\log 2$ et $\log 125=3\log 5$, donc la somme vaut $3(\log 2+\log 5)=3\log 10=3$. On vérifie que $8\times125=1000=10^3$. On peut aussi écrire $\log 8+\log 125=\log(10^3)=3\log 10=3$. La valeur est $3$.

> **Conclusion.** La valeur est $\boxed{3}$.`,
    r`**Étape 1 — Calculer $\log\frac{1}{10}$.**
$\frac{1}{10}=10^{-1}$, donc $\log\frac{1}{10}=-1$.

**Étape 2 — Comparer.**
L'égalité $\log\frac{1}{10}=-1$ est donc vraie. La propriété $\log\frac{a}{b}=\log a-\log b$ redonne bien ce résultat.

**Étape 3 — Conclure.**
On peut aussi écrire $\log\frac{1}{10}=\log 1-\log 10=0-1=-1$. De façon générale, $\log\frac{1}{a}=-\log a$ pour $a>0$. La réponse est « oui ».

> **Conclusion.** La réponse est « oui ».`,
    r`**Étape 1 — Rappeler la définition.**
$\log x=\frac{\ln x}{\ln 10}$ avec $\ln 10\approx2.303>0$.

**Étape 2 — Étudier la monotonie.**
$\ln$ est strictement croissante sur $]0,+\infty[$ et on multiplie par la constante positive $\frac{1}{\ln 10}$ : $\log$ est donc strictement croissante sur $]0,+\infty[$.

**Étape 3 — Identifier la proposition correcte.**
C'est la proposition A : « strictement croissante sur $]0,+\infty[$ ». La proposition B est fausse : $\log$ croît. La proposition C est fausse : $\log$ n'est pas définie sur $\mathbb{R}$. La proposition D est fausse : $\log$ n'est pas décroissante. Seule A convient.

> **Conclusion.** La bonne réponse est la proposition A : « strictement croissante sur $]0,+\infty[$ ».`,
    r`**Étape 1 — Regrouper les logarithmes.**
$\log 2+\log 50=\log(2\times50)=\log 100$.

**Étape 2 — Calculer.**
$100=10^2$, donc $\log 100=2$.

**Étape 3 — Vérifier.**
On a bien $2\times50=100$ et $\log 100=2$. On peut aussi écrire $\log 50=\log\frac{100}{2}=2-\log 2$, donc $\log 2+\log 50=2$. On vérifie que $2\times50=100$ et que $\log 100=2$. On peut aussi écrire $\log 2+\log 50=\log(2\times50)=\log 100=2\log 10=2$. La valeur est $2$.

> **Conclusion.** La valeur est $\boxed{2}$.`,
    r`**Étape 1 — Calculer $\log 0.01$.**
$0.01=\frac{1}{100}=10^{-2}$, donc $\log 0.01=-2$.

**Étape 2 — Comparer.**
$-2\ne2$, donc $\log 0.01$ n'est pas égal à $2$. On peut aussi écrire $\log 0.01=\log 1-\log 100=0-2=-2$.

**Étape 3 — Conclure.**
Le nombre $\log 0.01$ vaut $-2$ et non $2$. De façon générale, $\log x<0$ pour $0<x<1$ et $\log x>0$ pour $x>1$. La réponse est « non ».

> **Conclusion.** La réponse est « non ».`,
    r`**Étape 1 — Résoudre l'équation.**
$\log x=2\iff x=10^2=100$.

**Étape 2 — Vérifier.**
En $x=100$, $\log 100=2$. Donc $x=100$ est bien solution. Comme $\log$ est strictement croissante, $x=100$ est même l'unique solution.

**Étape 3 — Conclure.**
L'équation $\log x=2$ admet $x=100$ comme solution. On vérifie que $10^2=100$ et que $\log 100=2$. En effet, $\log x=2\iff x=10^2$ car $\log$ est strictement croissante sur $]0,+\infty[$. La réponse est « oui ».

> **Conclusion.** La réponse est « oui ».`,
    r`**Étape 1 — Vérifier A et B.**
$\log 2+\log 5=\log(2\times5)=\log 10=1$ : A est vraie. $\log 4=\log(2^2)=2\log 2$ : B est vraie.

**Étape 2 — Vérifier C.**
$\log 25=\log(5^2)=2\log 5$ : C est vraie.

**Étape 3 — Éliminer D.**
La proposition D est fausse : $\log 2+\log 3=\log(2\times3)=\log 6$, et non $\log 5$.

> **Conclusion.** Les bonnes réponses sont les propositions A : « $\log 2+\log 5=1$ », B : « $\log 4=2\log 2$ » et C : « $\log 25=2\log 5$ ».`,
  ],
  "tle-logarithme-p7-s1": [
    r`**Étape 1 — Dériver $\log x$.**
$\log x=\frac{\ln x}{\ln 10}=\frac{1}{\ln 10}\times\ln x$. Comme $\frac{1}{\ln 10}$ est une constante, $(\log x)'=\frac{1}{\ln 10}\times\frac{1}{x}=\frac{1}{x\ln 10}$.

**Étape 2 — Identifier la proposition correcte.**
C'est la proposition A : « $\frac{1}{x\ln 10}$ ». La proposition B est la dérivée de $\ln x$. La proposition C est fausse : on divise par $\ln 10$, on ne multiplie pas. La proposition D est fausse : elle multiplie par $\ln 10$ au lieu de diviser. Seule A convient.

> **Conclusion.** La bonne réponse est la proposition A : « $\frac{1}{x\ln 10}$ ».`,
    r`**Étape 1 — Calculer la dérivée.**
Pour $x>0$, $(\log x)'=\frac{1}{x\ln 10}$.

**Étape 2 — Évaluer en $x=\frac{1}{\ln 10}$.**
$(\log x)'\left(\frac{1}{\ln 10}\right)=\frac{1}{\frac{1}{\ln 10}\times\ln 10}=\frac{1}{1}=1$.

**Étape 3 — Vérifier.**
On a bien $x>0$ car $\ln 10>0$, et le dénominateur vaut $x\ln 10=\frac{1}{\ln 10}\times\ln 10=1$. On peut aussi retenir que $(\log x)'=1$ lorsque $x=\frac{1}{\ln 10}$. La valeur est $1$.

> **Conclusion.** La valeur est $\boxed{1}$.`,
    r`**Étape 1 — Étudier la dérivée.**
$(\log x)'=\frac{1}{x\ln 10}>0$ pour $x>0$ car $\ln 10>0$. Donc $\log$ est strictement croissante sur $]0,+\infty[$.

**Étape 2 — Étudier la dérivée seconde.**
$(\log x)''=-\frac{1}{x^2\ln 10}<0$ pour $x>0$. Donc $\log$ est concave sur $]0,+\infty[$.

**Étape 3 — Identifier la proposition correcte.**
C'est la proposition B : « croissante et concave sur $]0,+\infty[$ ». La proposition A est fausse : $\log$ est concave et non convexe. La proposition C est fausse : $\log$ est croissante. La proposition D est fausse : $\log$ n'est pas décroissante. Seule B convient.

> **Conclusion.** La bonne réponse est la proposition B : « croissante et concave sur $]0,+\infty[$ ».`,
    r`**Étape 1 — Vérifier A et B.**
$(\log x)'=\frac{1}{x\ln 10}$ pour $x>0$ : A est vraie. $\log$ est strictement croissante sur $]0,+\infty[$ : B est vraie.

**Étape 2 — Vérifier C.**
$(\log x)''=-\frac{1}{x^2\ln 10}<0$ pour $x>0$, donc $\log$ est concave sur $]0,+\infty[$ : C est vraie.

**Étape 3 — Éliminer D.**
La proposition D est fausse : $(\log x)'=\frac{1}{x\ln 10}$ et non $\frac{1}{x}$ ; cette dernière expression est la dérivée de $\ln x$.

> **Conclusion.** Les bonnes réponses sont les propositions A : « $(\log x)'=\frac{1}{x\ln 10}$ pour $x>0$ », B : « $\log$ est strictement croissante sur $]0,+\infty[$ » et C : « $\log$ est concave sur $]0,+\infty[$ ».`,
    r`**Étape 1 — Calculer la dérivée.**
Pour $x>0$, $(\log x)'=\frac{1}{x\ln 10}$.

**Étape 2 — Évaluer en $x=\frac{2}{\ln 10}$.**
$(\log x)'\left(\frac{2}{\ln 10}\right)=\frac{1}{\frac{2}{\ln 10}\times\ln 10}=\frac{1}{2}=0.5$.

**Étape 3 — Vérifier.**
On a bien $x>0$ et le dénominateur vaut $x\ln 10=2$. Ainsi $(\log x)'\left(\frac{2}{\ln 10}\right)=\frac{1}{2}$. La valeur est $0.5$.

> **Conclusion.** La valeur est $\boxed{0.5}$.`,
    r`**Étape 1 — Calculer la dérivée.**
Pour $x>0$, $(\log x)'=\frac{1}{x\ln 10}$.

**Étape 2 — Évaluer en $x=\frac{1}{2\ln 10}$.**
$(\log x)'\left(\frac{1}{2\ln 10}\right)=\frac{1}{\frac{1}{2\ln 10}\times\ln 10}=\frac{1}{\frac12}=2$.

**Étape 3 — Vérifier.**
On a bien $x>0$ car $\ln 10>0$, et le dénominateur vaut $x\ln 10=\frac12$. Plus $x$ est petit, plus la dérivée est grande : c'est cohérent avec la concavité de $\log$. La valeur est $2$.

> **Conclusion.** La valeur est $\boxed{2}$.`,
    r`**Étape 1 — Appliquer la formule de dérivation composée.**
Pour $u>0$, $(\log u)'=\frac{u'}{u\ln 10}$. Ici $u(x)$ est positif sur l'intervalle d'étude.

**Étape 2 — Identifier la proposition correcte.**
C'est la proposition C : « $\frac{u'(x)}{u(x)\ln 10}$ ». La proposition A oublie le facteur $\ln 10$. La proposition B oublie $u'(x)$. La proposition D multiplie par $\ln 10$ au lieu de diviser. Seule C convient.

**Étape 3 — Vérifier sur un exemple.**
Pour $u(x)=2x$ sur $]0,+\infty[$, $(\log(2x))'=\frac{2}{2x\ln 10}=\frac{1}{x\ln 10}$.

> **Conclusion.** La bonne réponse est la proposition C : « $\frac{u'(x)}{u(x)\ln 10}$ ».`,
    r`**Étape 1 — Vérifier A et B.**
Pour $x>0$, $(\log(2x))'=\frac{2}{2x\ln 10}=\frac{1}{x\ln 10}$ : A est vraie. Pour $x>0$, $(\log(x^2))'=\frac{2x}{x^2\ln 10}=\frac{2}{x\ln 10}$ : B est vraie.

**Étape 2 — Vérifier C.**
$(\log x)'=\frac{1}{x\ln 10}$, donc $(\log x)''=-\frac{1}{x^2\ln 10}$ pour $x>0$ : C est vraie.

**Étape 3 — Éliminer D.**
La proposition D est fausse : $(\log x)'=\frac{1}{x\ln 10}$ et non $\frac{\ln 10}{x}$ ; le facteur $\ln 10$ est au dénominateur.

> **Conclusion.** Les bonnes réponses sont les propositions A : « $(\log(2x))'=\frac{1}{x\ln 10}$ pour $x>0$ », B : « $(\log(x^2))'=\frac{2}{x\ln 10}$ pour $x>0$ » et C : « $(\log x)''=-\frac{1}{x^2\ln 10}$ pour $x>0$ ».`,
    r`**Étape 1 — Calculer la dérivée.**
Pour $x>0$, $(\log x)'=\frac{1}{x\ln 10}$.

**Étape 2 — Évaluer en $x=1$.**
$(\log x)'(1)=\frac{1}{1\times\ln 10}=\frac{1}{\ln 10}\approx0.434$.

**Étape 3 — Conclure.**
La dérivée en $1$ vaut $\frac{1}{\ln 10}$ et non $1$. On a bien $\ln 10\approx2.303\ne1$. La valeur exacte est $\frac{1}{\ln 10}\approx0.434$. En $x=1$, la tangente à la courbe de $\log$ a pour pente $\frac{1}{\ln 10}$. La réponse est « non ».

> **Conclusion.** La réponse est « non ».`,
    r`**Étape 1 — Dériver $\log(x^2)$.**
Pour $x>0$, $(\log(x^2))'=\frac{2x}{x^2\ln 10}=\frac{2}{x\ln 10}$.

**Étape 2 — Évaluer en $x=\frac{1}{\ln 10}$.**
$\frac{2}{\frac{1}{\ln 10}\times\ln 10}=\frac{2}{1}=2$.

**Étape 3 — Vérifier.**
On peut aussi écrire $\log(x^2)=2\log x$ pour $x>0$, donc la dérivée vaut $\frac{2}{x\ln 10}$. On vérifie que $x=\frac{1}{\ln 10}>0$. La valeur est $2$.

> **Conclusion.** La valeur est $\boxed{2}$.`,
    r`**Étape 1 — Calculer la dérivée.**
Pour $x>0$, $(\log x)'=\frac{1}{x\ln 10}$.

**Étape 2 — Évaluer en $x=\frac{10}{\ln 10}$.**
$(\log x)'\left(\frac{10}{\ln 10}\right)=\frac{1}{\frac{10}{\ln 10}\times\ln 10}=\frac{1}{10}=0.1$.

**Étape 3 — Vérifier.**
On a bien $x>0$ et le dénominateur vaut $x\ln 10=10$. Ainsi $(\log x)'\left(\frac{10}{\ln 10}\right)=\frac{1}{10}$. La valeur est $0.1$.

> **Conclusion.** La valeur est $\boxed{0.1}$.`,
    r`**Étape 1 — Dériver $(\log x)'$.**
$(\log x)'=\frac{1}{x\ln 10}=\frac{1}{\ln 10}\times\frac{1}{x}$.

**Étape 2 — Dériver une seconde fois.**
$(\log x)''=\frac{1}{\ln 10}\times\left(-\frac{1}{x^2}\right)=-\frac{1}{x^2\ln 10}$.

**Étape 3 — Identifier la proposition correcte.**
C'est la proposition D : « $-\frac{1}{x^2\ln 10}$ ». La proposition A est fausse : elle a le bon dénominateur mais le signe est positif. La proposition B est fausse : le carré manque. La proposition C est fausse : le facteur $\ln 10$ manque. Seule D convient.

> **Conclusion.** La bonne réponse est la proposition D : « $-\frac{1}{x^2\ln 10}$ ».`,
    r`**Étape 1 — Vérifier A et B.**
$(\log x)'=\frac{1}{x\ln 10}>0$ et $(\log x)''=-\frac{1}{x^2\ln 10}<0$ : $\log$ est croissante et concave sur $]0,+\infty[$ : A est vraie. $(\log x)'=\frac{1}{x\ln 10}$ : B est vraie.

**Étape 2 — Vérifier C.**
$(\log x)''=-\frac{1}{x^2\ln 10}<0$ pour $x>0$ : C est vraie.

**Étape 3 — Éliminer D.**
La proposition D est fausse : $(\log x)''<0$ signifie que $\log$ est concave, et non convexe, sur $]0,+\infty[$.

> **Conclusion.** Les bonnes réponses sont les propositions A : « $\log$ est croissante et concave sur $]0,+\infty[$ », B : « $(\log x)'=\frac{1}{x\ln 10}$ » et C : « $(\log x)''=-\frac{1}{x^2\ln 10}<0$ ».`,
    r`**Étape 1 — Calculer la dérivée seconde.**
$(\log x)'=\frac{1}{x\ln 10}$, donc $(\log x)''=-\frac{1}{x^2\ln 10}$.

**Étape 2 — Multiplier par $x^2\ln 10$.**
$x^2\ln 10\times(\log x)''=x^2\ln 10\times\left(-\frac{1}{x^2\ln 10}\right)=-1$.

**Étape 3 — Vérifier.**
On a bien $x^2\ln 10>0$ pour $x>0$. On peut aussi écrire $(\log x)''=-\frac{1}{\ln 10}\times\frac{1}{x^2}$. Le résultat est indépendant de $x$. La valeur est $-1$.

> **Conclusion.** La valeur est $\boxed{-1}$.`,
    r`**Étape 1 — Calculer la dérivée seconde.**
$(\log x)'=\frac{1}{x\ln 10}$ et $(\log x)''=-\frac{1}{x^2\ln 10}$.

**Étape 2 — Étudier le signe.**
Pour $x>0$, $x^2\ln 10>0$, donc $(\log x)''<0$ sur $]0,+\infty[$.

**Étape 3 — Conclure.**
Une fonction dont la dérivée seconde est négative est concave : $\log$ est concave sur $]0,+\infty[$. Sa courbe est située sous ses tangentes. La réponse est « oui ».

> **Conclusion.** La réponse est « oui ».`,
    r`**Étape 1 — Reconnaître une fonction composée.**
$f(x)=\log(u(x))$ avec $u(x)=2x+1$. Le domaine est $2x+1>0$, soit $x>-\frac12$.

**Étape 2 — Appliquer la formule.**
$f'(x)=\frac{u'(x)}{u(x)\ln 10}=\frac{2}{(2x+1)\ln 10}$.

**Étape 3 — Identifier la proposition correcte.**
C'est la proposition A : « $\frac{2}{(2x+1)\ln 10}$ ». La proposition B oublie le facteur $u'(x)=2$. La proposition C oublie $\ln 10$. La proposition D multiplie par $\ln 10$ au lieu de diviser. Seule A convient.

> **Conclusion.** La bonne réponse est la proposition A : « $\frac{2}{(2x+1)\ln 10}$ ».`,
    r`**Étape 1 — Dériver $\log(x^3)$.**
Pour $x>0$, $(\log(x^3))'=\frac{3x^2}{x^3\ln 10}=\frac{3}{x\ln 10}$.

**Étape 2 — Évaluer en $x=\frac{1}{\ln 10}$.**
$\frac{3}{\frac{1}{\ln 10}\times\ln 10}=\frac{3}{1}=3$.

**Étape 3 — Vérifier.**
On peut aussi écrire $\log(x^3)=3\log x$ pour $x>0$, donc la dérivée vaut $\frac{3}{x\ln 10}$. On vérifie que $x=\frac{1}{\ln 10}>0$ et que $x^3>0$. La valeur est $3$.

> **Conclusion.** La valeur est $\boxed{3}$.`,
    r`**Étape 1 — Calculer la dérivée de la dérivée.**
$(\log x)'=\frac{1}{x\ln 10}$ et $(\log x)''=-\frac{1}{x^2\ln 10}$.

**Étape 2 — Étudier le signe.**
Pour $x>0$, $(\log x)''<0$, donc la fonction $(\log x)'$ est décroissante sur $]0,+\infty[$.

**Étape 3 — Conclure.**
La dérivée de $\log$ n'est pas croissante, elle est décroissante. En effet, $x\mapsto\frac{1}{x\ln 10}$ est décroissante car $x\mapsto\frac1x$ l'est. On peut aussi dire que $(\log x)''<0$ sur $]0,+\infty[$. En effet, la fonction dérivée $x\mapsto\frac{1}{x\ln 10}$ est strictement décroissante sur $]0,+\infty[$, comme l'inverse de $x$. La réponse est « non ».

> **Conclusion.** La réponse est « non ».`,
    r`**Étape 1 — Rappeler la convexité de $\log$.**
$(\log x)''=-\frac{1}{x^2\ln 10}<0$ pour $x>0$, donc $\log$ est concave sur $]0,+\infty[$.

**Étape 2 — Interpréter graphiquement.**
Pour une fonction concave, la courbe est située en dessous de chacune de ses tangentes.

**Étape 3 — Conclure.**
La courbe de $\log$ est bien sous ses tangentes sur $]0,+\infty[$. C'est le cas en particulier de la tangente en $x=1$, d'équation $y=\frac{x-1}{\ln 10}$. La réponse est « oui ».

> **Conclusion.** La réponse est « oui ».`,
    r`**Étape 1 — Vérifier A et B.**
$(\log x)'=\frac{1}{x\ln 10}$ pour $x>0$ : A est vraie. Pour $x>-\frac13$, $(\log(3x+1))'=\frac{3}{(3x+1)\ln 10}$ : B est vraie.

**Étape 2 — Vérifier C.**
$(\log x)''=-\frac{1}{x^2\ln 10}$ pour $x>0$ : C est vraie.

**Étape 3 — Éliminer D.**
La proposition D est fausse : $(\log x)'=\frac{1}{x\ln 10}$ et non $\frac{1}{x}$ ; cette dernière est la dérivée de $\ln x$.

> **Conclusion.** Les bonnes réponses sont les propositions A : « $(\log x)'=\frac{1}{x\ln 10}$ pour $x>0$ », B : « $(\log(3x+1))'=\frac{3}{(3x+1)\ln 10}$ pour $x>-\frac13$ » et C : « $(\log x)''=-\frac{1}{x^2\ln 10}$ pour $x>0$ ».`,
  ],
  "tle-logarithme-p7-s2": [
    r`**Étape 1 — Rappeler la valeur utile.**
$\log 2\approx0.3010$, donc à $10^{-3}$ près $\log 2\approx0.301$.

**Étape 2 — Identifier la proposition correcte.**
C'est la proposition A : « $0.301$ ». La proposition B est la valeur de $\log 3$. La proposition C est la valeur de $\log 5$. La proposition D est la valeur de $\log 7$. Seule A convient.

**Étape 3 — Vérifier.**
On a bien $10^{0.301}\approx2$. La valeur approchée de $\log 2$ est $0.301$.

> **Conclusion.** La bonne réponse est la proposition A : « $0.301$ ».`,
    r`**Étape 1 — Utiliser la propriété du logarithme.**
$\log 4=\log(2^2)=2\log 2$.

**Étape 2 — Calculer.**
$\log 4\approx2\times0.301=0.602$.

**Étape 3 — Vérifier.**
On peut aussi écrire $\log 4=\log 2+\log 2\approx0.301+0.301=0.602$. On a bien $10^{0.602}\approx4$. On retient $\log 4\approx0.6021$. On peut vérifier avec la calculatrice : $\log 4=\frac{\ln 4}{\ln 10}\approx0.60206$. La valeur approchée de $\log 4$ est $0.602$.

> **Conclusion.** La valeur est $\boxed{0.602}$.`,
    r`**Étape 1 — Utiliser $\log 5=\log\frac{10}{2}$.**
$\log 5=\log 10-\log 2=1-\log 2$.

**Étape 2 — Calculer.**
$\log 5\approx1-0.301=0.699$.

**Étape 3 — Identifier la proposition correcte.**
C'est la proposition B : « $0.699$ ». La proposition A est la valeur de $\log 2$. La proposition C est la valeur de $\log 3$. La proposition D est fausse : $\log 5<1$. Seule B convient.

> **Conclusion.** La bonne réponse est la proposition B : « $0.699$ ».`,
    r`**Étape 1 — Vérifier A et B.**
$\log 4=\log(2^2)=2\log 2$ : A est vraie. $\log 8=\log(2^3)=3\log 2$ : B est vraie.

**Étape 2 — Vérifier C.**
$\log 5=\log\frac{10}{2}=\log 10-\log 2=1-\log 2$ : C est vraie.

**Étape 3 — Éliminer D.**
La proposition D est fausse : $\log 6=\log(2\times3)=\log 2+\log 3$, et non $\log 2\times\log 3$.

> **Conclusion.** Les bonnes réponses sont les propositions A : « $\log 4=2\log 2$ », B : « $\log 8=3\log 2$ » et C : « $\log 5=1-\log 2$ ».`,
    r`**Étape 1 — Utiliser la propriété du logarithme.**
$\log 9=\log(3^2)=2\log 3$.

**Étape 2 — Calculer.**
$\log 9\approx2\times0.477=0.954$.

**Étape 3 — Vérifier.**
On peut aussi écrire $\log 9=\log 3+\log 3\approx0.477+0.477=0.954$. On a bien $10^{0.954}\approx9$. On retient $\log 9\approx0.9542$. On peut vérifier avec la calculatrice : $\log 9=\frac{\ln 9}{\ln 10}\approx0.95424$. La valeur approchée de $\log 9$ est $0.954$.

> **Conclusion.** La valeur est $\boxed{0.954}$.`,
    r`**Étape 1 — Décomposer 6.**
$\log 6=\log(2\times3)=\log 2+\log 3$.

**Étape 2 — Calculer.**
$\log 6\approx0.301+0.477=0.778$.

**Étape 3 — Vérifier.**
On a bien $10^{0.778}\approx6$. C'est la valeur utile à retenir : $\log 6\approx0.7781$. On peut aussi écrire $\log 6=\log 3+\log 2$. On peut vérifier avec la calculatrice : $\log 6=\frac{\ln 6}{\ln 10}\approx0.77815$. La valeur approchée de $\log 6$ est $0.778$.

> **Conclusion.** La valeur est $\boxed{0.778}$.`,
    r`**Étape 1 — Utiliser la propriété du logarithme.**
$\log 8=\log(2^3)=3\log 2$.

**Étape 2 — Calculer.**
$\log 8\approx3\times0.301=0.903$.

**Étape 3 — Identifier la proposition correcte.**
C'est la proposition C : « $0.903$ ». La proposition A est la valeur de $\log 4$. La proposition B est la valeur de $\log 5$. La proposition D est fausse : $\log 8<1$. Seule C convient.

> **Conclusion.** La bonne réponse est la proposition C : « $0.903$ ».`,
    r`**Étape 1 — Vérifier A et B.**
$\log 4=2\log 2\approx2\times0.301=0.602$ : A est vraie. $\log 5=1-\log 2\approx1-0.301=0.699$ : B est vraie.

**Étape 2 — Vérifier C.**
$\log 8=3\log 2\approx3\times0.301=0.903$ : C est vraie.

**Étape 3 — Éliminer D.**
La proposition D est fausse : $\log 7\approx0.845$ et non $0.477$ ; $0.477$ est la valeur de $\log 3$.

> **Conclusion.** Les bonnes réponses sont les propositions A : « $\log 4\approx0.602$ », B : « $\log 5\approx0.699$ » et C : « $\log 8\approx0.903$ ».`,
    r`**Étape 1 — Utiliser la relation $\log 5=1-\log 2$.**
$\log 5=\log\frac{10}{2}=\log 10-\log 2=1-\log 2$.

**Étape 2 — Calculer.**
$\log 5\approx1-0.301=0.699$.

**Étape 3 — Conclure.**
L'égalité $\log 5\approx0.699$ est donc vraie. On vérifie que $10^{0.699}\approx5$. On peut aussi écrire $\log 5=\log 10-\log 2$. On peut vérifier avec la calculatrice : $\log 5=\frac{\ln 5}{\ln 10}\approx0.69897$. La réponse est « oui ».

> **Conclusion.** La réponse est « oui ».`,
    r`**Étape 1 — Utiliser la propriété du logarithme.**
$\log 49=\log(7^2)=2\log 7$.

**Étape 2 — Calculer.**
$\log 49\approx2\times0.845=1.690$.

**Étape 3 — Vérifier.**
On peut aussi écrire $\log 49=\log 7+\log 7\approx0.845+0.845=1.690$. On a bien $10^{1.690}\approx49$. On retient $\log 49\approx1.6902$. On peut vérifier avec la calculatrice : $\log 49=\frac{\ln 49}{\ln 10}\approx1.69020$. La valeur approchée de $\log 49$ est $1.690$.

> **Conclusion.** La valeur est $\boxed{1.690}$.`,
    r`**Étape 1 — Décomposer 20.**
$\log 20=\log(2\times10)=\log 2+\log 10=\log 2+1$.

**Étape 2 — Calculer.**
$\log 20\approx0.301+1=1.301$.

**Étape 3 — Vérifier.**
On a bien $10^{1.301}\approx20$. On peut aussi écrire $\log 20=\log 2+\log 10$. On retient $\log 20\approx1.3010$. On peut vérifier avec la calculatrice : $\log 20=\frac{\ln 20}{\ln 10}\approx1.30103$. La valeur approchée de $\log 20$ est $1.301$.

> **Conclusion.** La valeur est $\boxed{1.301}$.`,
    r`**Étape 1 — Écrire $0.25$ comme une puissance de $2$.**
$0.25=\frac{1}{4}=2^{-2}$.

**Étape 2 — Calculer.**
$\log 0.25=\log(2^{-2})=-2\log 2\approx-2\times0.301=-0.602$.

**Étape 3 — Identifier la proposition correcte.**
C'est la proposition D : « $-0.602$ ». La proposition A est fausse : le signe est négatif car $0.25<1$. La proposition B est fausse : $-0.301$ est $\log 0.5$. La proposition C est fausse : $0.25$ n'est pas un logarithme. Seule D convient.

> **Conclusion.** La bonne réponse est la proposition D : « $-0.602$ ».`,
    r`**Étape 1 — Vérifier A et B.**
$\log 20=\log 2+\log 10\approx0.301+1=1.301$ : A est vraie. $\log 50=\log\frac{100}{2}=2-\log 2\approx2-0.301=1.699$ : B est vraie.

**Étape 2 — Vérifier C.**
$\log 0.5=\log\frac12=-\log 2\approx-0.301$ : C est vraie.

**Étape 3 — Éliminer D.**
La proposition D est fausse : $\log 0.2=\log\frac15=-\log 5\approx-0.699$, et non $0.699$.

> **Conclusion.** Les bonnes réponses sont les propositions A : « $\log 20\approx1.301$ », B : « $\log 50\approx1.699$ » et C : « $\log 0.5\approx-0.301$ ».`,
    r`**Étape 1 — Utiliser la propriété du logarithme.**
$\log 25=\log(5^2)=2\log 5$.

**Étape 2 — Calculer.**
Comme $\log 5\approx0.699$, $\log 25\approx2\times0.699=1.398$.

**Étape 3 — Vérifier.**
On peut aussi écrire $\log 25=\log\frac{100}{4}=2-\log 4\approx2-0.602=1.398$. On a bien $10^{1.398}\approx25$. On retient $\log 25\approx1.3979$. La valeur approchée de $\log 25$ est $1.398$.

> **Conclusion.** La valeur est $\boxed{1.398}$.`,
    r`**Étape 1 — Utiliser la propriété du logarithme.**
$\log 8=\log(2^3)=3\log 2$.

**Étape 2 — Calculer.**
$\log 8\approx3\times0.301=0.903$.

**Étape 3 — Conclure.**
$\log 8\approx0.903$ et non $0.602$ ; $0.602$ est la valeur de $\log 4$. On vérifie que $10^{0.903}\approx8$. On peut aussi écrire $\log 8=\log 2+\log 4\approx0.301+0.602=0.903$. On peut vérifier avec la calculatrice : $\log 8=\frac{\ln 8}{\ln 10}\approx0.90309$. La réponse est « non ».

> **Conclusion.** La réponse est « non ».`,
    r`**Étape 1 — Décomposer 50.**
$\log 50=\log\frac{100}{2}=\log 100-\log 2=2-\log 2$.

**Étape 2 — Calculer.**
$\log 50\approx2-0.301=1.699$.

**Étape 3 — Identifier la proposition correcte.**
C'est la proposition A : « $1.699$ ». La proposition B est la valeur de $\log 5$. La proposition C est la valeur de $\log 20$. La proposition D est fausse : $\log 50<2$. Seule A convient.

> **Conclusion.** La bonne réponse est la proposition A : « $1.699$ ».`,
    r`**Étape 1 — Décomposer 18.**
$\log 18=\log(2\times9)=\log 2+2\log 3$.

**Étape 2 — Calculer.**
$\log 18\approx0.301+2\times0.477=0.301+0.954=1.255$.

**Étape 3 — Vérifier.**
On peut aussi écrire $\log 18=\log 2+\log 9$. On a bien $10^{1.255}\approx18$. On retient $\log 18\approx1.2553$. On peut vérifier avec la calculatrice : $\log 18=\frac{\ln 18}{\ln 10}\approx1.25527$. La valeur approchée de $\log 18$ est $1.255$.

> **Conclusion.** La valeur est $\boxed{1.255}$.`,
    r`**Étape 1 — Utiliser l'inverse.**
$\log 0.5=\log\frac12=-\log 2$.

**Étape 2 — Calculer.**
$\log 0.5\approx-0.301$.

**Étape 3 — Conclure.**
L'égalité $\log 0.5\approx-0.301$ est donc vraie. On vérifie que $10^{-0.301}\approx0.5$. On peut aussi écrire $\log 0.5=\log 1-\log 2=0-0.301=-0.301$. On peut vérifier avec la calculatrice : $\log 0.5=\frac{\ln 0.5}{\ln 10}\approx-0.30103$. La réponse est « oui ».

> **Conclusion.** La réponse est « oui ».`,
    r`**Étape 1 — Décomposer 14.**
$\log 14=\log(2\times7)=\log 2+\log 7$.

**Étape 2 — Calculer.**
$\log 14\approx0.301+0.845=1.146$.

**Étape 3 — Conclure.**
$\log 14\approx1.146$ et non $0.845$ ; $0.845$ est la valeur de $\log 7$. On vérifie que $10^{1.146}\approx14$. On peut aussi écrire $\log 14=\log 2+\log 7\approx0.301+0.845=1.146$. La valeur $0.845$ est celle de $\log 7$. On peut vérifier avec la calculatrice : $\log 14=\frac{\ln 14}{\ln 10}\approx1.14613$. La réponse est « non ».

> **Conclusion.** La réponse est « non ».`,
    r`**Étape 1 — Vérifier A et B.**
$\log 2\approx0.301$ : A est vraie. $\log 5=1-\log 2\approx0.699$ : B est vraie.

**Étape 2 — Vérifier C.**
$\log 6=\log 2+\log 3\approx0.301+0.477=0.778$ : C est vraie.

**Étape 3 — Éliminer D.**
La proposition D est fausse : $\log 9=2\log 3\approx0.954$ et non $0.477$ ; $0.477$ est la valeur de $\log 3$.

> **Conclusion.** Les bonnes réponses sont les propositions A : « $\log 2\approx0.301$ », B : « $\log 5\approx0.699$ » et C : « $\log 6\approx0.778$ ».`,
  ],
  "tle-logarithme-p7-s3": [
    r`**Étape 1 — Utiliser la définition.**
$\log x=3\iff x=10^3=1000$.

**Étape 2 — Identifier la proposition correcte.**
C'est la proposition A : « $1000$ ». La proposition B est fausse : $\log 30\approx1.477$. La proposition C est fausse : $\log 3\approx0.477$. La proposition D est fausse : $\log 300\approx2.477$. Seule A convient.

**Étape 3 — Vérifier.**
On a bien $\log 1000=\log 10^3=3$.

> **Conclusion.** La bonne réponse est la proposition A : « $1000$ ».`,
    r`**Étape 1 — Utiliser la définition.**
$\log x=2\iff x=10^2$.

**Étape 2 — Calculer.**
$x=10^2=100$.

**Étape 3 — Vérifier.**
On a bien $\log 100=2$ et $100>0$. Comme $\log$ est strictement croissante, cette solution est unique. On peut aussi écrire $x=10^2=10\times10=100$. On retient que $\log x=c$ équivaut à $x=10^c$. La fonction $\log$ est définie sur $]0,+\infty[$, et $100$ appartient bien à ce domaine. La valeur est $100$.

> **Conclusion.** La valeur est $\boxed{100}$.`,
    r`**Étape 1 — Utiliser la définition.**
$\log x=1\iff x=10^1=10$.

**Étape 2 — Identifier la proposition correcte.**
C'est la proposition B : « $10$ ». La proposition A est fausse : $\log 1=0$. La proposition C est fausse : $\log 100=2$. La proposition D est fausse : $\log e=\frac{1}{\ln 10}\approx0.434$. Seule B convient.

**Étape 3 — Vérifier.**
On a bien $\log 10=1$.

> **Conclusion.** La bonne réponse est la proposition B : « $10$ ».`,
    r`**Étape 1 — Vérifier A et B.**
$\log 100=\log 10^2=2$ : A est vraie. $\log 1000=\log 10^3=3$ : B est vraie.

**Étape 2 — Vérifier C.**
$\log 0.01=\log 10^{-2}=-2$ : C est vraie.

**Étape 3 — Éliminer D.**
La proposition D est fausse : $\log 0$ n'existe pas, car $0$ n'appartient pas au domaine $]0,+\infty[$.

> **Conclusion.** Les bonnes réponses sont les propositions A : « $\log 100=2$ », B : « $\log 1000=3$ » et C : « $\log 0.01=-2$ ».`,
    r`**Étape 1 — Appliquer la formule du nombre de chiffres.**
Un entier $N$ ayant $d$ chiffres vérifie $d=\lfloor\log N\rfloor+1$.

**Étape 2 — Calculer pour $N=10^4$.**
$\log 10^4=4$, donc $d=\lfloor4\rfloor+1=5$.

**Étape 3 — Vérifier.**
On a bien $10^4\le10^4<10^5$ et $10^4=10000$ possède $5$ chiffres. De façon générale, $10^n$ possède $n+1$ chiffres. Le nombre $10^4$ s'écrit avec un $1$ suivi de $4$ zéros. La valeur est $5$.

> **Conclusion.** La valeur est $\boxed{5}$.`,
    r`**Étape 1 — Appliquer la formule du nombre de chiffres.**
Un entier $N$ ayant $d$ chiffres vérifie $d=\lfloor\log N\rfloor+1$.

**Étape 2 — Calculer pour $N=10^6$.**
$\log 10^6=6$, donc $d=\lfloor6\rfloor+1=7$.

**Étape 3 — Vérifier.**
On a bien $10^6\le10^6<10^7$ et $10^6=1000000$ possède $7$ chiffres. De façon générale, $10^n$ possède $n+1$ chiffres. Le nombre $10^6$ s'écrit avec un $1$ suivi de $6$ zéros. La valeur est $7$.

> **Conclusion.** La valeur est $\boxed{7}$.`,
    r`**Étape 1 — Encadrer $\log x$.**
$\log x=2.5$ et $2<2.5<3$, donc $\log 100<\log x<\log 1000$.

**Étape 2 — Utiliser la stricte croissance de $\log$.**
On en déduit $100<x<1000$.

**Étape 3 — Identifier la proposition correcte.**
C'est la proposition C : « $100$ et $1000$ ». La proposition A est fausse : $x$ est bien plus grand que $3$. La proposition B est fausse : $x>100$. La proposition D est fausse : $x<1000$. Seule C convient.

> **Conclusion.** La bonne réponse est la proposition C : « $100$ et $1000$ ».`,
    r`**Étape 1 — Vérifier A et B.**
$\log x=3\iff x=10^3=1000$ : A est vraie. $\log x=1\iff x=10^1=10$ : B est vraie.

**Étape 2 — Vérifier C.**
$\log x=-1\iff x=10^{-1}=0.1$ : C est vraie.

**Étape 3 — Éliminer D.**
La proposition D est fausse : $\log x=0\iff x=10^0=1$, et non $x=0$.

> **Conclusion.** Les bonnes réponses sont les propositions A : « Si $\log x=3$, alors $x=1000$ », B : « Si $\log x=1$, alors $x=10$ » et C : « Si $\log x=-1$, alors $x=0.1$ ».`,
    r`**Étape 1 — Résoudre l'équation.**
$\log x=2\iff x=10^2=100$.

**Étape 2 — Comparer.**
La solution est $x=100$ et non $x=20$. En effet, $\log 20\approx1.301\ne2$.

**Étape 3 — Conclure.**
L'égalité $x=20$ est fausse. On vérifie que $\log 100=2$. En effet, $\log 20=\log 2+\log 10\approx0.301+1=1.301$, qui est différent de $2$. La stricte croissance de $\log$ donne l'unicité de la solution $x=100$. La réponse est « non ».

> **Conclusion.** La réponse est « non ».`,
    r`**Étape 1 — Calculer $\log(2^{10})$.**
$\log(2^{10})=10\log 2\approx10\times0.30103=3.0103$.

**Étape 2 — Appliquer la formule du nombre de chiffres.**
$3\le\log(2^{10})<4$, donc $d=\lfloor3.0103\rfloor+1=3+1=4$.

**Étape 3 — Vérifier.**
$2^{10}=1024$ possède bien $4$ chiffres. On peut aussi écrire $10^3\le1024<10^4$. On retient que $\log(2^{10})\approx3.010$, donc $2^{10}$ est juste au-dessus de $10^3$. La valeur est $4$.

> **Conclusion.** La valeur est $\boxed{4}$.`,
    r`**Étape 1 — Calculer $\log(2^{100})$.**
$\log(2^{100})=100\log 2\approx100\times0.30103=30.103$.

**Étape 2 — Appliquer la formule du nombre de chiffres.**
$30\le\log(2^{100})<31$, donc $d=\lfloor30.103\rfloor+1=30+1=31$.

**Étape 3 — Vérifier.**
$2^{100}\approx1.268\times10^{30}$ possède bien $31$ chiffres. On retient que $2^{100}$ est de l'ordre de $10^{30}$. La valeur est $31$.

> **Conclusion.** La valeur est $\boxed{31}$.`,
    r`**Étape 1 — Encadrer $\log x$.**
$\log x=4.7$ et $4<4.7<5$, donc $\log 10^4<\log x<\log 10^5$.

**Étape 2 — Utiliser la stricte croissance de $\log$.**
On en déduit $10^4<x<10^5$, c'est-à-dire $10000<x<100000$.

**Étape 3 — Identifier la proposition correcte.**
C'est la proposition D : « $10^4$ et $10^5$ ». La proposition A est fausse : $x$ est bien plus grand que $5$. La proposition B est fausse : $x>10^4$. La proposition C est fausse : $x<10^5$. Seule D convient.

> **Conclusion.** La bonne réponse est la proposition D : « $10^4$ et $10^5$ ».`,
    r`**Étape 1 — Vérifier A et B.**
$\log x=3\iff x=10^3=1000$ : A est vraie. Pour $\log x+\log(x-9)=1$, le domaine est $x>9$ ; alors $x(x-9)=10$, soit $x^2-9x-10=0$, $(x-10)(x+1)=0$ ; seule $x=10$ convient : B est vraie.

**Étape 2 — Vérifier C.**
$\log(2x-1)\ge2$ : domaine $x>\frac12$ ; alors $2x-1\ge100$, soit $x\ge50.5$ : C est vraie.

**Étape 3 — Éliminer D.**
La proposition D est fausse : $\log x=2\iff x=10^2=100$, et non $x=20$.

> **Conclusion.** Les bonnes réponses sont les propositions A : « $\log x=3\iff x=1000$ », B : « $\log x+\log(x-9)=1$ a pour solution $x=10$ » et C : « $\log(2x-1)\ge2\iff x\ge50.5$ ».`,
    r`**Étape 1 — Appliquer la définition du pH.**
$\mathrm{pH}=-\log[\mathrm{H_3O^+}]$.

**Étape 2 — Calculer.**
Pour $[\mathrm{H_3O^+}]=10^{-3}$, $\mathrm{pH}=-\log 10^{-3}=-(-3)=3$.

**Étape 3 — Vérifier.**
On a bien $\log 10^{-3}=-3$. Une concentration de $10^{-3}$ mol/L correspond bien à un pH de $3$. On peut aussi écrire $\mathrm{pH}=-\log 10^{-3}=3\log 10=3$. La valeur est $3$.

> **Conclusion.** La valeur est $\boxed{3}$.`,
    r`**Étape 1 — Appliquer la définition du pH.**
$\mathrm{pH}=-\log[\mathrm{H_3O^+}]$.

**Étape 2 — Calculer.**
Pour $[\mathrm{H_3O^+}]=10^{-5}$, $\mathrm{pH}=-\log 10^{-5}=5$.

**Étape 3 — Conclure.**
On a bien $\log 10^{-5}=-5$. Le pH est bien égal à $5$. On peut aussi écrire $\mathrm{pH}=-\log 10^{-5}=5\log 10=5$. Le pH diminue quand la concentration en ions oxonium augmente. La réponse est « oui ».

> **Conclusion.** La réponse est « oui ».`,
    r`**Étape 1 — Appliquer la définition du pH.**
$\mathrm{pH}=-\log(2\times10^{-4})$.

**Étape 2 — Développer.**
$\mathrm{pH}=-(\log 2+\log 10^{-4})=-(\log 2-4)=4-\log 2\approx4-0.301=3.699$.

**Étape 3 — Identifier la proposition correcte.**
C'est la proposition A : « $4-\log 2\approx3.699$ ». La proposition B est fausse : le signe de $\log 2$ est inversé. La proposition C est fausse : c'est la concentration, pas le pH. La proposition D est fausse : le pH est positif. Seule A convient.

> **Conclusion.** La bonne réponse est la proposition A : « $4-\log 2\approx3.699$ ».`,
    r`**Étape 1 — Calculer $\log(2^{20})$.**
$\log(2^{20})=20\log 2\approx20\times0.30103=6.0206$.

**Étape 2 — Appliquer la formule du nombre de chiffres.**
$6\le\log(2^{20})<7$, donc $d=\lfloor6.0206\rfloor+1=6+1=7$.

**Étape 3 — Vérifier.**
$2^{20}=1048576$ possède bien $7$ chiffres. On peut aussi écrire $2^{20}=(2^{10})^2=1024^2=1048576$. On retient que $2^{20}$ est de l'ordre de $10^6$. La valeur est $7$.

> **Conclusion.** La valeur est $\boxed{7}$.`,
    r`**Étape 1 — Rappeler la formule des décibels.**
$L=10\log\frac{I}{I_0}$.

**Étape 2 — Multiplier l'intensité par $10$.**
Si $I$ devient $10I$, alors $L'=10\log\frac{10I}{I_0}=10\left(\log 10+\log\frac{I}{I_0}\right)=10+L$.

**Étape 3 — Conclure.**
On a bien $\log 10=1$. Multiplier l'intensité par $10$ ajoute bien $10$ dB. De même, multiplier l'intensité par $100$ ajoute $10\log 100=20$ dB. On peut aussi écrire $L'=10\log\frac{10I}{I_0}=10\log 10+10\log\frac{I}{I_0}=10+L$. La réponse est « oui ».

> **Conclusion.** La réponse est « oui ».`,
    r`**Étape 1 — Rappeler la formule des décibels.**
$L=10\log\frac{I}{I_0}$.

**Étape 2 — Multiplier l'intensité par $2$.**
Si $I$ devient $2I$, alors $L'=L+10\log 2\approx L+3.01$ dB.

**Étape 3 — Conclure.**
L'ajout est d'environ $3$ dB, et non exactement $3$ dB, car $10\log 2\approx3.01$. On retient l'ordre de grandeur : doubler l'intensité ajoute environ $3$ dB. La valeur exacte de l'ajout est $10\log 2\approx3.0103$ dB. La réponse est « non ».

> **Conclusion.** La réponse est « non ».`,
    r`**Étape 1 — Vérifier A et B.**
$\log x=3\iff x=10^3=1000$ : A est vraie. Le pH est défini par $\mathrm{pH}=-\log[\mathrm{H_3O^+}]$ : B est vraie.

**Étape 2 — Vérifier C.**
Multiplier $I$ par $100$ ajoute $10\log 100=10\times2=20$ dB : C est vraie.

**Étape 3 — Éliminer D.**
La proposition D est fausse : $\log x=2.5\iff x=10^{2.5}\approx316.2$, et non $250$.

> **Conclusion.** Les bonnes réponses sont les propositions A : « $\log x=3\iff x=1000$ », B : « le pH est défini par $\mathrm{pH}=-\log[\mathrm{H_3O^+}]$ » et C : « multiplier l'intensité sonore par $100$ ajoute $20$ dB ».`,
  ],
  "tle-logarithme-p8-s0": [
    r`**Étape 1 — Rappeler le domaine.**
$\ln x$ est défini pour $x>0$.

**Étape 2 — Résoudre.**
$\ln x=0\iff x=e^0=1$.

**Étape 3 — Identifier la proposition correcte.**
C'est la proposition A : « $x=1$ ». La proposition B est fausse : $\ln 0$ n'existe pas. La proposition C est fausse : $\ln e=1$. La proposition D est fausse : $\ln(-1)$ n'existe pas. Seule A convient.

> **Conclusion.** La bonne réponse est la proposition A : « $x=1$ ».`,
    r`**Étape 1 — Utiliser la définition.**
Pour tout $a>0$, $\ln 1=0$ car $e^0=1$.

**Étape 2 — Calculer.**
$\ln 1=0$.

**Étape 3 — Vérifier.**
On a bien $e^0=1$, donc $\ln 1=0$. La courbe de $\ln$ passe par le point $(1,0)$. Attention au piège : $\ln 1=0$ et non $1$ ; c'est $\ln e$ qui vaut $1$. On peut aussi écrire $\ln 1=\ln(e^0)=0\times\ln e=0$, ce qui confirme le résultat sans calculatrice. La valeur est $0$.

> **Conclusion.** La valeur est $\boxed{0}$.`,
    r`**Étape 1 — Rappeler le domaine.**
La fonction $\ln$ est définie sur $]0,+\infty[$ : son argument doit être strictement positif.

**Étape 2 — Conclure pour $\ln(-2)$.**
Comme $-2<0$, l'expression $\ln(-2)$ n'a pas de sens : elle n'existe pas.

**Étape 3 — Identifier la proposition correcte.**
C'est la proposition B : « n'existe pas ». La proposition A est fausse : on ne peut pas sortir le signe moins. La proposition C est fausse : $\ln 2$ existe mais pas $\ln(-2)$. La proposition D est fausse : $\ln(-2)\ne0$. Seule B convient.

> **Conclusion.** La bonne réponse est la proposition B : « n'existe pas ».`,
    r`**Étape 1 — Vérifier A et B.**
$\ln x$ n'existe que pour $x>0$ : A est vraie. $\ln 0$ n'existe pas : B est vraie.

**Étape 2 — Vérifier C.**
$\ln 1=0$ : C est vraie.

**Étape 3 — Éliminer D.**
La proposition D est fausse : $\ln(-1)$ n'existe pas, car $-1<0$. De même, $\ln 0$ n'existe pas : la limite $\lim_{x\to0^+}\ln x=-\infty$ n'est pas un nombre, ce qui ne donne pas de valeur à $\ln 0$.

> **Conclusion.** Les bonnes réponses sont les propositions A : « $\ln x$ n'existe que pour $x>0$ », B : « $\ln 0$ n'existe pas » et C : « $\ln 1=0$ ».`,
    r`**Étape 1 — Utiliser la définition.**
$\ln e=1$ car $e^1=e$.

**Étape 2 — Calculer.**
$\ln e=1$.

**Étape 3 — Vérifier.**
On a bien $e^1=e$, donc $\ln e=1$. De façon générale, $\ln(e^n)=n$ pour tout entier $n$. On retient que $e\approx2.718$ et que $\ln e=1$, tandis que $\ln 1=0$ : ne pas confondre les deux valeurs. On peut aussi écrire $\ln e=\ln(e^1)=1\times\ln e=1$, ce qui confirme la définition. La valeur est $1$.

> **Conclusion.** La valeur est $\boxed{1}$.`,
    r`**Étape 1 — Calculer chaque terme.**
$\ln 1=0$, donc $\ln 1+\ln 1=0+0=0$.

**Étape 2 — Comparer avec $\ln(1+1)$.**
$\ln(1+1)=\ln 2\approx0.693\ne0$.

**Étape 3 — Conclure.**
La valeur de $\ln 1+\ln 1$ est $0$. L'égalité $\ln(1+1)=\ln 1+\ln 1$ est fausse. Il n'existe aucune formule pour $\ln(a+b)$ : on ne peut développer que $\ln(ab)$, $\ln\frac{a}{b}$ et $\ln(a^n)$. On retient que $\ln 1=0$ et $\ln 2\approx0.693$.

> **Conclusion.** La valeur est $\boxed{0}$.`,
    r`**Étape 1 — Tester sur un exemple.**
Pour $a=b=1$, $\ln(a+b)=\ln 2\approx0.693$ alors que $\ln a+\ln b=\ln 1+\ln 1=0$.

**Étape 2 — Conclure.**
Les deux membres sont différents : l'égalité $\ln(a+b)=\ln a+\ln b$ est fausse en général.

**Étape 3 — Identifier la proposition correcte.**
C'est la proposition C : « fausse en général ». La proposition A est fausse : le contre-exemple $a=b=1$ le montre. La proposition B est fausse : pour $a,b<0$, les logarithmes n'existent pas. La proposition D est fausse : même avec $a=b$, l'égalité ne tient pas. Seule C convient.

> **Conclusion.** La bonne réponse est la proposition C : « fausse en général ».`,
    r`**Étape 1 — Vérifier A et B.**
Pour $a,b>0$, $\ln(ab)=\ln a+\ln b$ : A est vraie. Pour $a,b>0$, $\ln\frac{a}{b}=\ln a-\ln b$ : B est vraie.

**Étape 2 — Vérifier C.**
Pour $a>0$, $\ln\frac{1}{a}=\ln 1-\ln a=-\ln a$ : C est vraie.

**Étape 3 — Éliminer D.**
La proposition D est fausse : il n'existe aucune formule pour $\ln(a+b)$.

> **Conclusion.** Les bonnes réponses sont les propositions A : « $\ln(ab)=\ln a+\ln b$ », B : « $\ln\frac{a}{b}=\ln a-\ln b$ » et C : « $\ln\frac{1}{a}=-\ln a$ ».`,
    r`**Étape 1 — Calculer le membre de gauche.**
$\ln(1+1)=\ln 2\approx0.693$.

**Étape 2 — Calculer le membre de droite.**
$\ln 1+\ln 1=0+0=0$.

**Étape 3 — Conclure.**
Comme $\ln 2\ne0$, l'égalité est fausse. Le logarithme d'une somme n'est pas la somme des logarithmes. En effet, $\ln 2\approx0.693>0$ alors que $\ln 1+\ln 1=0$. On retient que $\ln(a+b)$ ne se développe pas. La réponse est « non ».

> **Conclusion.** La réponse est « non ».`,
    r`**Étape 1 — Utiliser l'inverse.**
$\ln\frac{1}{e}=\ln(e^{-1})=-1$.

**Étape 2 — Vérifier par la propriété.**
$\ln\frac{1}{e}=\ln 1-\ln e=0-1=-1$.

**Étape 3 — Conclure.**
On a bien $\ln\frac{1}{a}=-\ln a$ pour $a>0$. La valeur de $\ln\frac{1}{e}$ est $-1$. On peut vérifier que $e^{-1}\approx0.368$ et que $\ln(0.368)\approx-1$. Le signe moins vient de l'inverse. On peut aussi écrire $\ln(e^{-1})=-1\times\ln e=-1$.

> **Conclusion.** La valeur est $\boxed{-1}$.`,
    r`**Étape 1 — Déterminer le domaine.**
Il faut $x-1>0$ et $x+3>0$, soit $x>1$ et $x>-3$, donc $x>1$.

**Étape 2 — Résoudre.**
Sur ce domaine, $\ln(x-1)+\ln(x+3)=\ln((x-1)(x+3))$. L'équation équivaut à $(x-1)(x+3)=5$, soit $x^2+2x-8=0$, donc $(x-2)(x+4)=0$ : $x=2$ ou $x=-4$.

**Étape 3 — Vérifier.**
Seule $x=2$ appartient au domaine $x>1$ ; $x=-4$ est à rejeter. La solution est $2$.

> **Conclusion.** La valeur est $\boxed{2}$.`,
    r`**Étape 1 — Rappeler le domaine.**
$\ln x$ est défini pour $x>0$.

**Étape 2 — Résoudre.**
$\ln x\le0\iff\ln x\le\ln 1\iff0<x\le1$.

**Étape 3 — Identifier la proposition correcte.**
C'est la proposition D : « $]0,1]$ ». La proposition A est fausse : elle oublie le domaine et donne $x\le0$. La proposition B est fausse : elle contient $0$ et des valeurs négatives. La proposition C est fausse : elle contient $0$. Seule D convient.

> **Conclusion.** La bonne réponse est la proposition D : « $]0,1]$ ».`,
    r`**Étape 1 — Vérifier A et B.**
Pour tout $x\ne0$, $\ln(x^2)=2\ln|x|$ : A est vraie. Pour $x>0$, $\ln(x^3)=3\ln x$ : B est vraie.

**Étape 2 — Vérifier C.**
$\ln(x^2)$ est défini pour $x^2>0$, soit $x\ne0$ : C est vraie.

**Étape 3 — Éliminer D.**
La proposition D est fausse : pour $x<0$, $\ln x$ n'existe pas, donc $\ln(x^2)=2\ln x$ n'a pas de sens.

> **Conclusion.** Les bonnes réponses sont les propositions A : « $\ln(x^2)=2\ln|x|$ pour tout $x\ne0$ », B : « $\ln(x^3)=3\ln x$ pour $x>0$ » et C : « $\ln(x^2)$ est défini pour tout $x\ne0$ ».`,
    r`**Étape 1 — Utiliser la propriété du logarithme.**
$\ln 4=\ln(2^2)=2\ln 2$.

**Étape 2 — Calculer.**
$\ln 4-2\ln 2=2\ln 2-2\ln 2=0$.

**Étape 3 — Vérifier.**
On a bien $\ln 4=2\ln 2$, donc la différence est nulle. On peut aussi écrire $\ln 4-2\ln 2=\ln 4-\ln 4=0$. Numériquement, $\ln 4\approx1.386$ et $2\ln 2\approx2\times0.693=1.386$. On peut aussi factoriser : $\ln 4-2\ln 2=2\ln 2-2\ln 2=2(\ln 2-\ln 2)=0$. La valeur est $0$.

> **Conclusion.** La valeur est $\boxed{0}$.`,
    r`**Étape 1 — Déterminer le domaine.**
Il faut $x-1>0$ et $x+3>0$, soit $x>1$ et $x>-3$, donc $x>1$.

**Étape 2 — Tester $x=-4$.**
Pour $x=-4$, $x-1=-5<0$ et $x+3=-1<0$ : les logarithmes ne sont pas définis.

**Étape 3 — Conclure.**
$x=-4$ est hors du domaine : ce n'est pas une solution. L'équation algébrique donne $x=2$ ou $x=-4$, mais seule $x=2$ convient. La réponse est « non ».

> **Conclusion.** La réponse est « non ».`,
    r`**Étape 1 — Identifier la forme.**
Quand $x\to0^+$, $\ln x\to-\infty$ et $x\to0^+$, donc le quotient est de la forme $\frac{-\infty}{0^+}$.

**Étape 2 — Conclure.**
$\lim_{x\to0^+}\frac{\ln x}{x}=-\infty$.

**Étape 3 — Identifier la proposition correcte.**
C'est la proposition A : « $-\infty$ ». La proposition B est fausse : $0$ est la limite en $+\infty$, pas en $0^+$. La proposition C est fausse : le numérateur est négatif. La proposition D est fausse : la limite n'est pas $1$. Seule A convient.

> **Conclusion.** La bonne réponse est la proposition A : « $-\infty$ ».`,
    r`**Étape 1 — Déterminer le domaine.**
$\ln(x^2)$ est défini pour $x^2>0$, soit $x\ne0$.

**Étape 2 — Résoudre.**
$\ln(x^2)\le\ln 4\iff0<x^2\le4\iff-2\le x\le2$ et $x\ne0$. L'ensemble des solutions est $[-2,0[\cup]0,2]$.

**Étape 3 — Lire la borne supérieure.**
La borne supérieure de cet ensemble est $2$. Le piège serait de ne garder que $x>0$ et de répondre $]0,2]$ ; or $x^2>0$ pour tout $x\ne0$, donc les solutions négatives conviennent aussi. On vérifie que $\ln(2^2)=\ln 4$ et que $\ln((-2)^2)=\ln 4$.

> **Conclusion.** La valeur est $\boxed{2}$.`,
    r`**Étape 1 — Déterminer le domaine.**
$\ln(x^2)$ est défini pour $x^2>0$, soit $x\ne0$. La valeur $x=-1$ appartient au domaine.

**Étape 2 — Tester $x=-1$.**
$\ln((-1)^2)=\ln 1=0$ et $\ln 4>0$, donc $\ln(x^2)\le\ln 4$ est vérifiée.

**Étape 3 — Conclure.**
$x=-1$ est bien solution. L'ensemble des solutions est $[-2,0[\cup]0,2]$, qui contient $-1$. Le piège serait d'écrire $\ln(x^2)=2\ln x$, qui n'a pas de sens pour $x<0$ ; la bonne formule est $\ln(x^2)=2\ln|x|$, qui donne ici $2\ln 1=0$. On peut aussi écrire $\ln(x^2)\le\ln 4\iff|x|\le2$ avec $x\ne0$, ce qui redonne $[-2,0[\cup]0,2]$. La réponse est « oui ».

> **Conclusion.** La réponse est « oui ».`,
    r`**Étape 1 — Rappeler la formule.**
Pour $u>0$, $(\ln u)'=\frac{u'}{u}$.

**Étape 2 — Comparer.**
La dérivée de $\ln u$ est $\frac{u'}{u}$ et non $\frac{1}{u}$ : il ne faut pas oublier le facteur $u'$.

**Étape 3 — Conclure.**
Par exemple, pour $u(x)=2x$ avec $x>0$, $(\ln(2x))'=\frac{2}{2x}=\frac{1}{x}\ne\frac{1}{2x}$. On vérifie que $u(x)=2x>0$ pour $x>0$. Le cas $u(x)=x$ donne $u'=1$ et $(\ln x)'=\frac{1}{x}$, ce qui explique la confusion fréquente. La réponse est « non ».

> **Conclusion.** La réponse est « non ».`,
    r`**Étape 1 — Vérifier A et B.**
Pour $a,b>0$, $\ln(ab)=\ln a+\ln b$ : A est vraie. Pour $a,b>0$, $\ln\frac{a}{b}=\ln a-\ln b$ : B est vraie.

**Étape 2 — Vérifier C.**
Pour $a>0$, $\ln\frac{1}{a}=\ln 1-\ln a=-\ln a$ : C est vraie.

**Étape 3 — Éliminer D.**
La proposition D est fausse : il n'existe aucune formule pour $\ln(a+b)$ ; par exemple $\ln(1+1)=\ln 2\approx0.693$ alors que $\ln 1+\ln 1=0$.

> **Conclusion.** Les bonnes réponses sont les propositions A : « $\ln(ab)=\ln a+\ln b$ pour $a,b>0$ », B : « $\ln\frac{a}{b}=\ln a-\ln b$ pour $a,b>0$ » et C : « $\ln\frac{1}{a}=-\ln a$ pour $a>0$ ».`,
  ],
  "tle-logarithme-p9-s0": [
    r`**Étape 1 — Reconnaître la forme $\ln(e^y)$.**
Pour tout réel $y$, la définition du logarithme népérien comme réciproque de l'exponentielle donne $\ln(e^y)=y$. De plus $e^3>0$, donc l'expression $\ln(e^3)$ a bien un sens.

**Étape 2 — Appliquer avec $y=3$.**
Ici $y=3$, donc $\ln(e^3)=3$. On peut aussi écrire $e^3=e\times e\times e$ et utiliser $\ln e=1$, ce qui redonne $1+1+1=3$.

**Étape 3 — Conclure.**
La valeur cherchée est donc $3$.

> **Conclusion.** On a $\ln(e^3)=\boxed{3}$.`,
    r`**Étape 1 — Utiliser la stricte croissance de $\ln$.**
Pour $x>0$, on sait que $\ln 1=0$. La fonction $\ln$ est strictement croissante sur $]0\,;\,+\infty[$ : elle conserve l'ordre.

**Étape 2 — Écrire l'équivalence.**
Ainsi, pour $x>0$, $\ln x>0$ équivaut à $\ln x>\ln 1$, c'est-à-dire à $x>1$. En effet, l'inégalité est stricte des deux côtés puisque la fonction est strictement croissante.

**Étape 3 — Conclure.**
L'équivalence annoncée est exacte. L'affirmation est vraie.

> **Conclusion.** La réponse est « vrai ».`,
    r`**Étape 1 — Reconnaître la réciproque.**
Pour tout $x>0$, on a $e^{\ln x}=x$. C'est la seconde identité de réciprocité entre l'exponentielle et le logarithme népérien.

**Étape 2 — Appliquer avec $x=5$.**
Comme $5>0$, on obtient directement $e^{\ln 5}=5$. La condition $x>0$ est indispensable pour que $\ln x$ existe.

**Étape 3 — Choisir la proposition.**
La valeur $e^5$ est fausse, $\ln 5$ est le logarithme et non l'exponentielle, et $1$ vaudrait pour $\ln 1$. Seule la proposition B correspond.

> **Conclusion.** La bonne réponse est la proposition B : « $5$ ».`,
    r`**Étape 1 — Identifier la forme.**
Pour tout réel $y$, $\ln(e^y)=y$. Ici l'exposant est négatif : $y=-2$. De plus $e^{-2}>0$, donc l'expression $\ln(e^{-2})$ est bien définie.

**Étape 2 — Appliquer la formule.**
On écrit $e^{-2}=\frac{1}{e^2}$, donc
$$\ln(e^{-2})=\ln\left(\frac{1}{e^2}\right)=-\ln(e^2)=-2.$$
Ce résultat négatif est cohérent avec $e^{-2}<1$, dont le logarithme est négatif.

**Étape 3 — Conclure.**
La valeur cherchée est $-2$.

> **Conclusion.** On a $\ln(e^{-2})=\boxed{-2}$.`,
    r`**Étape 1 — Utiliser $\ln 1=0$.**
Pour $x>0$, l'inéquation $\ln x\le 0$ s'écrit $\ln x\le\ln 1$.

**Étape 2 — Appliquer la stricte croissance.**
La fonction $\ln$ est strictement croissante sur $]0\,;\,+\infty[$ : elle transforme $\ln x\le\ln 1$ en $x\le 1$. Le domaine de définition impose de plus $x>0$.

**Étape 3 — Choisir la proposition.**
L'ensemble des solutions est donc l'intervalle $]0\,;\,1]$, qui contient $x=1$ mais exclut $0$. Seule la proposition C correspond.

> **Conclusion.** La bonne réponse est la proposition C : « $]0\,;\,1]$ ».`,
    r`**Étape 1 — Écrire la racine carrée.**
Pour tout $a>0$, $\sqrt{a}=a^{\frac{1}{2}}$. Comme $e>0$, on a donc $\sqrt{e}=e^{\frac{1}{2}}$, qui est strictement positif.

**Étape 2 — Utiliser $\ln(e^y)=y$.**
Pour tout réel $y$, $\ln(e^y)=y$. En prenant $y=\frac{1}{2}$, on obtient
$$\ln(\sqrt{e})=\ln\left(e^{\frac{1}{2}}\right)=\frac{1}{2}=0,5.$$
On peut aussi écrire $\ln(\sqrt{e})=\frac{1}{2}\ln e=\frac{1}{2}$.

**Étape 3 — Conclure.**
La valeur cherchée est donc $0,5$, c'est-à-dire la moitié de $\ln e=1$.

> **Conclusion.** On a $\ln(\sqrt{e})=\boxed{0.5}$.`,
    r`**Étape 1 — Rappeler la stricte monotonie.**
La fonction $\ln$ est strictement croissante sur $]0\,;\,+\infty[$. Comme elle est définie pour $a,b>0$, l'équivalence $\ln a=\ln b$ équivaut à $a=b$.

**Étape 2 — Justifier les deux implications.**
Si $a=b$, alors évidemment $\ln a=\ln b$. Réciproquement, si $\ln a=\ln b$ et $a\ne b$, supposons par exemple $a<b$ : la stricte croissance donnerait $\ln a<\ln b$, ce qui exclut l'égalité.

**Étape 3 — Conclure.**
L'équivalence est donc toujours vraie sur $]0\,;\,+\infty[$. L'affirmation est vraie.

> **Conclusion.** La réponse est « vrai ».`,
    r`**Étape 1 — Vérifier la proposition A.**
A : pour tout réel $y$, $e^y>0$ et $\ln(e^y)=y$ par définition de la réciproque. L'affirmation est vraie.

**Étape 2 — Vérifier les propositions B et C.**
B : pour tout $x>0$, $\ln x$ existe et $e^{\ln x}=x$. Vraie. C : pour $x>0$, $\ln x<0$ équivaut à $\ln x<\ln 1$, donc à $0<x<1$ par stricte croissance. Vraie.

**Étape 3 — Vérifier la proposition D.**
D : $\ln x$ n'est défini que pour $x>0$, et $\ln x=0$ équivaut à $x=1$ puisque $\ln 1=0$. L'affirmation qui énonce $x=0$ est donc fausse.

> **Conclusion.** La bonne réponse est la proposition D : « $\ln x=0$ équivaut à $x=0$. ».`,
    r`**Étape 1 — Vérifier le domaine.**
L'expression $\ln 7$ a un sens car $7>0$. La fonction exponentielle est définie sur $\mathbb{R}$, donc $e^{\ln 7}$ est bien défini.

**Étape 2 — Utiliser la réciproque.**
Pour tout $x>0$, $e^{\ln x}=x$. En prenant $x=7$, on obtient $e^{\ln 7}=7$. C'est la traduction directe du fait que $\exp$ et $\ln$ sont des fonctions réciproques l'une de l'autre.

**Étape 3 — Conclure.**
La valeur cherchée est donc $7$.

> **Conclusion.** On a $e^{\ln 7}=\boxed{7}$.`,
    r`**Étape 1 — Vérifier la proposition A.**
A : $\ln x=0$ équivaut à $\ln x=\ln 1$, donc à $x=1$ par stricte croissance de $\ln$ sur $]0\,;\,+\infty[$. Vraie.

**Étape 2 — Vérifier les propositions B et D.**
B : pour $x>0$, $\ln x>0$ équivaut à $\ln x>\ln 1$, donc à $x>1$. Vraie. D : comme $\ln$ est strictement croissante, $\ln a\le\ln b$ équivaut à $a\le b$ pour $a,b>0$. Vraie.

**Étape 3 — Vérifier la proposition C.**
C : la fonction $\ln$ est au contraire strictement croissante sur $]0\,;\,+\infty[$, et non décroissante. Fausse. Les affirmations vraies sont A, B et D.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Pour tout $x>0$, $\ln x=0$ équivaut à $x=1$. », la proposition B : « Pour tout $x>0$, $\ln x>0$ équivaut à $x>1$. » et la proposition D : « Pour tous $a,b>0$, $\ln a\le\ln b$ équivaut à $a\le b$. ».`,
    r`**Étape 1 — Simplifier le quotient.**
On a $\frac{e^4}{e^9}=e^{4-9}=e^{-5}$, qui est strictement positif. L'expression à calculer est donc $\ln(e^{-5})$.

**Étape 2 — Appliquer $\ln(e^y)=y$.**
Ainsi,
$$\ln\left(\frac{e^4}{e^9}\right)=\ln(e^{-5})=-5.$$
On peut aussi utiliser $\ln(e^4)-\ln(e^9)=4-9=-5$.

**Étape 3 — Conclure.**
La valeur cherchée est $-5$.

> **Conclusion.** On a $\ln\left(\frac{e^4}{e^9}\right)=\boxed{-5}$.`,
    r`**Étape 1 — Justifier la croissance.**
La fonction $\ln$ est définie et dérivable sur $]0\,;\,+\infty[$, de dérivée $\frac{1}{x}$. Pour tout $x>0$, on a $\frac{1}{x}>0$ : la dérivée est strictement positive.

**Étape 2 — Interpréter le signe de la dérivée.**
Une dérivée strictement positive sur un intervalle signifie que la fonction est strictement croissante sur cet intervalle. Ainsi $\ln$ est strictement croissante sur $]0\,;\,+\infty[$.

**Étape 3 — Conclure.**
La propriété est donc vraie : pour tous $a,b>0$, $a<b$ entraîne $\ln a<\ln b$.

> **Conclusion.** La réponse est « vrai ».`,
    r`**Étape 1 — Calculer chaque facteur.**
Pour tout $x>0$, $e^{\ln x}=x$. En particulier $e^{\ln 3}=3$ et $e^{\ln 4}=4$, car $3>0$ et $4>0$.

**Étape 2 — Multiplier.**
On obtient alors
$$e^{\ln 3}\times e^{\ln 4}=3\times 4=12.$$
On pouvait aussi écrire $e^{\ln 3+\ln 4}=e^{\ln 12}=12$.

**Étape 3 — Choisir la proposition.**
La valeur est $12$. Les propositions $7$, $e^7$ et $e^{12}$ ne correspondent pas. Seule la proposition A convient.

> **Conclusion.** La bonne réponse est la proposition A : « $12$ ».`,
    r`**Étape 1 — Écrire l'équation avec $\ln 1$.**
Pour $x>0$, $\ln(2x-3)=0$ équivaut à $\ln(2x-3)=\ln 1$. L'expression $\ln(2x-3)$ exige de plus $2x-3>0$, soit $x>1,5$.

**Étape 2 — Utiliser l'injectivité de $\ln$.**
Comme $\ln$ est strictement croissante, $\ln(2x-3)=\ln 1$ équivaut à $2x-3=1$. On résout : $2x=4$, donc $x=2$.

**Étape 3 — Vérifier et conclure.**
La valeur $x=2$ vérifie $x>1,5$ et $2x-3=1>0$. C'est donc l'unique solution.

> **Conclusion.** On a $x=\boxed{2}$.`,
    r`**Étape 1 — Vérifier la proposition A.**
A : $\ln x=-2$ équivaut à $\ln x=\ln(e^{-2})$, donc à $x=e^{-2}$ car $e^{-2}>0$. La solution est bien $e^{-2}$. Vraie.

**Étape 2 — Vérifier les propositions B et D.**
B : pour $x>0$, $\ln x\ge 0$ équivaut à $\ln x\ge\ln 1$, donc à $x\ge 1$ : l'ensemble des solutions est $[1\,;\,+\infty[$. Vraie. D : pour tout réel $y$, $e^y>0$ et $\ln(e^y)=y$ par définition de la réciproque. Vraie.

**Étape 3 — Vérifier la proposition C.**
C : $\ln x$ n'est défini que pour $x>0$, et $\ln x<0$ équivaut à $0<x<1$, pas à $x<0$. Fausse. Les affirmations vraies sont A, B et D.

> **Conclusion.** Les bonnes réponses sont la proposition A : « L'équation $\ln x=-2$ a pour solution $x=e^{-2}$. », la proposition B : « L'inéquation $\ln x\ge 0$ a pour ensemble de solutions $[1\,;\,+\infty[$. » et la proposition D : « Pour tout réel $y$, $\ln(e^y)=y$. ».`,
    r`**Étape 1 — Vérifier le domaine.**
Pour $x\in\,]1\,;\,+\infty[$, on a $x^2>1$, donc $x^2-1>0$ : les deux membres de l'équation sont bien définis.

**Étape 2 — Utiliser l'injectivité de $\ln$.**
La fonction $\ln$ étant strictement croissante, $\ln(x^2-1)=\ln 3$ équivaut à $x^2-1=3$, soit $x^2=4$. Les solutions réelles de cette équation sont $x=2$ et $x=-2$.

**Étape 3 — Vérifier le domaine.**
Seul $x=2$ appartient à $]1\,;\,+\infty[$ : la valeur $-2$ est à écarter. On vérifie que $2^2-1=3>0$.

> **Conclusion.** On a $x=\boxed{2}$.`,
    r`**Étape 1 — Utiliser l'injectivité de $\ln$.**
La fonction $\ln$ est strictement croissante sur $]0\,;\,+\infty[$, donc injective : pour $x>0$, l'équation $\ln x=0$ équivaut à $\ln x=\ln 1$, c'est-à-dire à $x=1$.

**Étape 2 — Compter les solutions.**
La valeur $x=1$ appartient bien à $]0\,;\,+\infty[$, et c'est la seule : il n'existe pas d'autre réel positif ayant pour logarithme $0$.

**Étape 3 — Conclure.**
L'équation admet une unique solution, et non deux. L'affirmation est fausse.

> **Conclusion.** La réponse est « faux ».`,
    r`**Étape 1 — Écarter la proposition A.**
A : la fonction $\ln$ est définie sur $]0\,;\,+\infty[$, et non sur $\mathbb{R}$. Par exemple $\ln(-1)$ n'existe pas. Fausse.

**Étape 2 — Écarter les propositions B et C.**
B : $\ln x=0$ équivaut à $x=1$ et non à $x=e$ ; on a $\ln e=1$. Fausse. C : $\ln$ est strictement croissante sur $]0\,;\,+\infty[$, mais n'est pas définie sur $\mathbb{R}$. Fausse.

**Étape 3 — Vérifier la proposition D.**
D : pour $a,b>0$, la stricte croissance de $\ln$ donne $\ln a=\ln b$ si et seulement si $a=b$. Vraie. Seule la proposition D est vraie.

> **Conclusion.** La bonne réponse est la proposition D : « Pour tous $a,b>0$, $\ln a=\ln b$ si et seulement si $a=b$. ».`,
    r`**Étape 1 — Vérifier la proposition A.**
A : pour tout réel $y$, $e^y>0$ et $\ln(e^y)=y$ ; pour tout $x>0$, $\ln x$ existe et $e^{\ln x}=x$. Vraie.

**Étape 2 — Vérifier les propositions B et C.**
B : pour $a,b>0$, $\ln a\le\ln b$ équivaut à $a\le b$ car $\ln$ est strictement croissante. Vraie. C : la dérivée de $\ln$ est $\frac{1}{x}>0$ sur $]0\,;\,+\infty[$, donc $\ln$ est strictement croissante. Vraie.

**Étape 3 — Vérifier la proposition D.**
D : $\ln 0$ n'existe pas, puisque le domaine de définition de $\ln$ est $]0\,;\,+\infty[$ ; c'est $\ln 1$ qui vaut $0$. Fausse. Les affirmations vraies sont A, B et C.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $\ln(e^y)=y$ pour tout réel $y$ et $e^{\ln x}=x$ pour tout $x>0$. », la proposition B : « Pour tous $a,b>0$, $\ln a\le\ln b$ si et seulement si $a\le b$. » et la proposition C : « $\ln$ est strictement croissante sur $]0\,;\,+\infty[$. ».`,
    r`**Étape 1 — Vérifier le domaine.**
Pour $x\in\,]2\,;\,+\infty[$, on a $x^2>4$, donc $x^2-4>0$, et $3x>6>0$. Les deux membres de l'équation sont donc définis.

**Étape 2 — Résoudre l'équation.**
La fonction $\ln$ étant strictement croissante, $\ln(x^2-4)=\ln(3x)$ équivaut à $x^2-4=3x$, soit $x^2-3x-4=0$. On factorise : $(x-4)(x+1)=0$, d'où $x=4$ ou $x=-1$.

**Étape 3 — Vérifier le domaine.**
Seul $x=4$ appartient à $]2\,;\,+\infty[$ : $x=-1$ est à rejeter. On vérifie que $4^2-4=12>0$ et $3\times 4=12>0$.

> **Conclusion.** On a $x=\boxed{4}$.`,
  ],
  "tle-logarithme-p9-s1": [
    r`**Étape 1 — Calculer chaque logarithme.**
Pour tout réel $y$, $\ln(e^y)=y$. On a donc $\ln(e^4)=4$ et $\ln(e^{-1})=-1$.

**Étape 2 — Additionner.**
Ainsi,
$$\ln(e^4)+\ln(e^{-1})=4+(-1)=3.$$
On peut aussi utiliser $\ln a+\ln b=\ln(ab)$ : la somme vaut $\ln(e^4\times e^{-1})=\ln(e^3)=3$.

**Étape 3 — Conclure.**
La valeur cherchée est $3$. Les deux méthodes, calcul direct et regroupement en un seul logarithme, donnent bien le même résultat.

> **Conclusion.** On a $\ln(e^4)+\ln(e^{-1})=\boxed{3}$.`,
    r`**Étape 1 — Énoncer la propriété.**
Pour tous réels $a>0$ et $b>0$, le logarithme népérien transforme un produit en somme : $\ln(ab)=\ln a+\ln b$.

**Étape 2 — Justifier.**
Cette formule vient de $e^{u+v}=e^u e^v$ : si $u=\ln a$ et $v=\ln b$, alors $e^u=a$, $e^v=b$ et $e^{u+v}=ab$, donc $\ln(ab)=u+v=\ln a+\ln b$. De plus $a>0$ et $b>0$ garantissent $ab>0$, donc $\ln(ab)$ existe bien.

**Étape 3 — Conclure.**
La propriété est valable pour tous $a,b>0$. L'affirmation est vraie.

> **Conclusion.** La réponse est « vrai ».`,
    r`**Étape 1 — Utiliser le quotient.**
Pour $b>0$, on a $\ln\left(\frac{1}{b}\right)=\ln 1-\ln b$. Or $\ln 1=0$.

**Étape 2 — Appliquer avec $b=5$.**
Ainsi,
$$\ln\left(\frac{1}{5}\right)=0-\ln 5=-\ln 5.$$
L'argument $\frac{1}{5}$ est bien strictement positif, donc l'expression a un sens.

**Étape 3 — Choisir la proposition.**
La valeur est $-\ln 5$. Seule la proposition B correspond.

> **Conclusion.** La bonne réponse est la proposition B : « $-\ln 5$ ».`,
    r`**Étape 1 — Simplifier la racine.**
Pour tout $a>0$, $\sqrt{a}=a^{\frac{1}{2}}$ et $\ln(\sqrt{a})=\frac{1}{2}\ln a$. Ici $a=e^8>0$.

**Étape 2 — Calculer.**
On obtient
$$\ln(\sqrt{e^8})=\frac{1}{2}\ln(e^8)=\frac{1}{2}\times 8=4.$$
On pouvait aussi écrire $\sqrt{e^8}=e^4$, puis $\ln(e^4)=4$. Le résultat est cohérent avec $\sqrt{e^8}=e^4>1$, dont le logarithme est positif.

**Étape 3 — Conclure.**
La valeur cherchée est $4$.

> **Conclusion.** On a $\ln(\sqrt{e^8})=\boxed{4}$.`,
    r`**Étape 1 — Décomposer le produit.**
Pour $a,b>0$, on a $a^3b>0$. La propriété du produit donne $\ln(a^3b)=\ln(a^3)+\ln b$.

**Étape 2 — Descendre l'exposant.**
Pour tout $n\in\mathbb{Z}$ et $a>0$, $\ln(a^n)=n\ln a$. Ici $n=3$, donc $\ln(a^3)=3\ln a$.

**Étape 3 — Choisir la proposition.**
Ainsi $\ln(a^3b)=3\ln a+\ln b$. Seule la proposition C correspond.

> **Conclusion.** La bonne réponse est la proposition C : « $3\ln a+\ln b$ ».`,
    r`**Étape 1 — Calculer chaque terme.**
On a $\ln(e^3)=3$ et $\ln(e^4)=4$. Donc $2\ln(e^3)=2\times 3=6$.

**Étape 2 — Soustraire.**
Ainsi,
$$2\ln(e^3)-\ln(e^4)=6-4=2.$$
On pouvait aussi regrouper : $2\ln(e^3)-\ln(e^4)=\ln\left(\frac{(e^3)^2}{e^4}\right)=\ln(e^2)=2$. L'argument $\frac{e^6}{e^4}=e^2$ est strictement positif, donc ce regroupement est légitime.

**Étape 3 — Conclure.**
La valeur cherchée est $2$.

> **Conclusion.** On a $2\ln(e^3)-\ln(e^4)=\boxed{2}$.`,
    r`**Étape 1 — Rappeler la bonne formule.**
Pour tout réel $x\ne 0$, on a $x^2=|x|^2$ et donc $\ln(x^2)=2\ln|x|$. La formule $\ln(x^2)=2\ln x$ n'est valable que pour $x>0$.

**Étape 2 — Donner un contre-exemple.**
Prenons $x=-1$. Alors $x^2=1$ et $\ln(x^2)=\ln 1=0$. En revanche, $\ln x=\ln(-1)$ n'existe pas, donc $2\ln x$ n'a aucun sens.

**Étape 3 — Conclure.**
L'égalité annoncée est fausse pour $x<0$. L'affirmation est fausse.

> **Conclusion.** La réponse est « faux ».`,
    r`**Étape 1 — Utiliser le quotient.**
Pour $a,b>0$, on a
$$\ln\left(\frac{a}{b^2}\right)=\ln a-\ln(b^2).$$

**Étape 2 — Descendre l'exposant.**
Comme $b>0$, $\ln(b^2)=2\ln b$. En remplaçant,
$$\ln\left(\frac{a}{b^2}\right)=\ln a-2\ln b.$$
Attention au signe : le terme $-\ln(b^2)$ devient bien $-2\ln b$.

**Étape 3 — Choisir la proposition.**
Seule la proposition D donne $\ln a-2\ln b$.

> **Conclusion.** La bonne réponse est la proposition D : « $\ln a-2\ln b$ ».`,
    r`**Étape 1 — Calculer $\ln(e^2)$.**
Pour tout réel $y$, $\ln(e^y)=y$. En particulier $\ln(e^2)=2$.

**Étape 2 — Multiplier par $3$.**
On obtient
$$3\ln(e^2)=3\times 2=6.$$
On pouvait aussi écrire $3\ln(e^2)=\ln\left((e^2)^3\right)=\ln(e^6)=6$. La règle $\ln(a^n)=n\ln a$ s'applique avec $a=e^2>0$ et $n=3$ ; elle est valable pour tout entier relatif. De plus $e^2>1$, donc $\ln(e^2)>0$.

**Étape 3 — Conclure.**
La valeur cherchée est $6$.

> **Conclusion.** On a $3\ln(e^2)=\boxed{6}$.`,
    r`**Étape 1 — Vérifier la proposition A.**
A : pour tous $a,b>0$, $\ln(ab)=\ln a+\ln b$ est la propriété fondamentale du logarithme. Vraie.

**Étape 2 — Vérifier la proposition B.**
B : il n'existe aucune formule générale pour $\ln(a+b)$. Par exemple, pour $a=b=1$, $\ln(1+1)=\ln 2\ne 0=\ln 1+\ln 1$. Fausse.

**Étape 3 — Vérifier les propositions C et D.**
C : pour $a>0$ et $n\in\mathbb{Z}$, $\ln(a^n)=n\ln a$. Vraie. D : pour $a>0$, $\sqrt{a}=a^{\frac{1}{2}}$ et $\ln(\sqrt{a})=\frac{1}{2}\ln a$. Vraie. Les affirmations vraies sont A, C et D.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Pour tous $a,b>0$, $\ln(ab)=\ln a+\ln b$. », la proposition C : « Pour tout $a>0$ et $n\in\mathbb{Z}$, $\ln(a^n)=n\ln a$. » et la proposition D : « Pour tout $a>0$, $\ln(\sqrt{a})=\frac{1}{2}\ln a$. ».`,
    r`**Étape 1 — Regrouper les sommes.**
Pour $a,b>0$, $\ln a+\ln b=\ln(ab)$. Ici $\ln 4+\ln 9=\ln(4\times 9)=\ln 36$.

**Étape 2 — Regrouper le reste.**
De plus $2\ln 6=\ln(6^2)=\ln 36$. Donc
$$\ln 4+\ln 9-2\ln 6=\ln 36-\ln 36=0.$$
La différence de deux logarithmes d'un même nombre positif est nulle : $\ln 36-\ln 36=0$.

**Étape 3 — Conclure.**
La valeur cherchée est $0$. C'est cohérent avec l'égalité $\ln 4+\ln 9=\ln 36=2\ln 6$.

> **Conclusion.** On a $\ln 4+\ln 9-2\ln 6=\boxed{0}$.`,
    r`**Étape 1 — Traiter le signe de $x$.**
Pour $x\ne 0$, on a $x^2=|x|^2$. De plus $|x|>0$, donc $\ln(x^2)$ existe toujours et $\ln(x^2)=\ln(|x|^2)$.

**Étape 2 — Appliquer la règle des puissances.**
Comme $|x|>0$, $\ln(|x|^2)=2\ln|x|$. Ainsi $\ln(x^2)=2\ln|x|$ pour tout $x\ne 0$, que $x$ soit positif ou négatif.

**Étape 3 — Conclure.**
La formule avec la valeur absolue est correcte. L'affirmation est vraie.

> **Conclusion.** La réponse est « vrai ».`,
    r`**Étape 1 — Utiliser l'inverse.**
Pour $a>0$, on a $\ln\left(\frac{1}{a^3}\right)=-\ln(a^3)$, car $\ln\frac{1}{b}=-\ln b$ avec $b=a^3>0$.

**Étape 2 — Descendre l'exposant.**
Comme $a>0$, $\ln(a^3)=3\ln a$. Ainsi
$$\ln\left(\frac{1}{a^3}\right)=-3\ln a.$$
Le signe moins vient de la propriété de l'inverse, tandis que le facteur $3$ vient de l'exposant : il ne faut pas confondre $-\ln(a^3)$ avec $\ln(a^{-3})$, qui lui est égal.

**Étape 3 — Choisir la proposition.**
Seule la proposition A correspond à $-3\ln a$.

> **Conclusion.** La bonne réponse est la proposition A : « $-3\ln a$ ».`,
    r`**Étape 1 — Calculer chaque logarithme.**
On a $\ln(e^{-3})=-3$ et $\ln(e^4)=4$, donc $2\ln(e^4)=2\times 4=8$.

**Étape 2 — Additionner.**
Ainsi,
$$\ln(e^{-3})+2\ln(e^4)=-3+8=5.$$
On pouvait aussi écrire $\ln(e^{-3})+2\ln(e^4)=\ln(e^{-3}\times e^8)=\ln(e^5)=5$. Le regroupement est légitime car $e^{-3}>0$ et $e^8>0$, et il redonne bien le même résultat.

**Étape 3 — Conclure.**
La valeur cherchée est $5$.

> **Conclusion.** On a $\ln(e^{-3})+2\ln(e^4)=\boxed{5}$.`,
    r`**Étape 1 — Vérifier la proposition B.**
B : pour tous $a,b>0$, $\ln\left(\frac{a}{b}\right)=\ln a-\ln b$. C'est la propriété du quotient. Vraie.

**Étape 2 — Vérifier les propositions C et D.**
C : pour $x\ne 0$, $x^2=|x|^2$ et $|x|>0$, donc $\ln(x^2)=2\ln|x|$. Vraie. D : pour $a>0$, $\ln\frac{1}{a}=\ln 1-\ln a=-\ln a$. Vraie.

**Étape 3 — Vérifier la proposition A.**
A : il n'existe pas de formule pour $\ln(a-b)$. Avec $a=2$ et $b=1$, $\ln(2-1)=0$ alors que $\ln 2-\ln 1=\ln 2\ne 0$. Fausse. Les affirmations vraies sont B, C et D.

> **Conclusion.** Les bonnes réponses sont la proposition B : « Pour tous $a,b>0$, $\ln\left(\frac{a}{b}\right)=\ln a-\ln b$. », la proposition C : « Pour tout $x\ne 0$, $\ln(x^2)=2\ln|x|$. » et la proposition D : « Pour tout $a>0$, $\ln\frac{1}{a}=-\ln a$. ».`,
    r`**Étape 1 — Décomposer avec les propriétés.**
Pour $a,b>0$, $\ln(ab)=\ln a+\ln b$ et $\ln\left(\frac{a}{b}\right)=\ln a-\ln b$. Ici,
$$\ln\left(\frac{e^5\sqrt{e}}{e^{-2}}\right)=\ln(e^5)+\ln(\sqrt{e})-\ln(e^{-2}).$$

**Étape 2 — Calculer chaque terme.**
$\ln(e^5)=5$, $\ln(\sqrt{e})=\frac{1}{2}\ln e=\frac{1}{2}$ et $\ln(e^{-2})=-2$. Donc
$$5+\frac{1}{2}-(-2)=7+\frac{1}{2}=7,5.$$

**Étape 3 — Conclure.**
La valeur cherchée est $7,5$.

> **Conclusion.** On a $\ln\left(\frac{e^5\sqrt{e}}{e^{-2}}\right)=\boxed{7.5}$.`,
    r`**Étape 1 — Appliquer les bonnes formules.**
Pour $a,b>0$, $\ln(a^2b^3)=\ln(a^2)+\ln(b^3)$, puis $\ln(a^2)=2\ln a$ et $\ln(b^3)=3\ln b$.

**Étape 2 — Comparer à l'énoncé.**
On obtient $\ln(a^2b^3)=2\ln a+3\ln b$. L'énoncé propose les coefficients inverses $\frac{1}{2}$ et $\frac{1}{3}$, ce qui est faux. Par exemple, avec $a=e$ et $b=1$, on a $\ln(e^2)=2$ alors que $\frac{1}{2}\ln e+\frac{1}{3}\ln 1=\frac{1}{2}$.

**Étape 3 — Conclure.**
L'égalité annoncée est fausse pour $a,b>0$.

> **Conclusion.** La réponse est « faux ».`,
    r`**Étape 1 — Utiliser le quotient et la racine.**
Pour $a,b>0$, on a
$$\ln\left(\frac{\sqrt{a}}{b^3}\right)=\ln(\sqrt{a})-\ln(b^3).$$

**Étape 2 — Appliquer les exposants.**
Comme $\sqrt{a}=a^{\frac{1}{2}}$ et $b^3>0$, on obtient $\ln(\sqrt{a})=\frac{1}{2}\ln a$ et $\ln(b^3)=3\ln b$. Ainsi
$$\ln\left(\frac{\sqrt{a}}{b^3}\right)=\frac{1}{2}\ln a-3\ln b.$$

**Étape 3 — Choisir la proposition.**
Seule la proposition B correspond.

> **Conclusion.** La bonne réponse est la proposition B : « $\frac{1}{2}\ln a-3\ln b$ ».`,
    r`**Étape 1 — Vérifier la proposition A.**
A : pour $x\ne 0$, $\ln|x|$ est dérivable comme composée et sa dérivée est $\frac{1}{x}$ (si $x>0$, $\ln x$ a pour dérivée $\frac{1}{x}$ ; si $x<0$, $(\ln(-x))'=\frac{-1}{-x}=\frac{1}{x}$). Vraie.

**Étape 2 — Vérifier les propositions B et C.**
B : $\ln(a^2b)=2\ln a+\ln b$ et non $\frac{1}{2}\ln a+\ln b$. Fausse. C : pour $a>0$ et $r\in\mathbb{Q}$, $\ln(a^r)=r\ln a$. Vraie.

**Étape 3 — Vérifier la proposition D.**
D : il n'existe pas de formule générale pour $\ln(a+b)$ : par exemple $\ln(1+1)=\ln 2\ne 0=\ln 1+\ln 1$. Vraie. Les affirmations vraies sont A, C et D.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Pour tout $x\ne 0$, $(\ln|x|)'=\frac{1}{x}$. », la proposition C : « Pour tout $a>0$ et $r\in\mathbb{Q}$, $\ln(a^r)=r\ln a$. » et la proposition D : « Il n'existe pas de formule générale pour $\ln(a+b)$ en fonction de $\ln a$ et $\ln b$. ».`,
    r`**Étape 1 — Calculer le premier terme.**
On a $\frac{e^3}{e^{-1}}=e^{3-(-1)}=e^4$, donc $\ln\left(\frac{e^3}{e^{-1}}\right)=\ln(e^4)=4$. De plus $2\ln(e^2)=2\times 2=4$.

**Étape 2 — Calculer le dernier terme.**
Enfin $\ln(\sqrt{e})=\frac{1}{2}\ln e=\frac{1}{2}$. En remplaçant,
$$4-4+\frac{1}{2}=0,5.$$

**Étape 3 — Conclure.**
Chaque terme a été calculé séparément, puis combiné en respectant les signes : $4-4+\frac{1}{2}=0,5$. La valeur cherchée est donc $0,5$.

> **Conclusion.** L'expression vaut $\boxed{0.5}$.`,
  ],
  "tle-logarithme-p9-s2": [
    r`**Étape 1 — Dériver la fonction.**
La fonction $f(x)=\ln x$ est définie et dérivable sur $]0\,;\,+\infty[$, de dérivée $f'(x)=\frac{1}{x}$.

**Étape 2 — Évaluer en $x=2$.**
Comme $2>0$, on peut remplacer $x$ par $2$ :
$$f'(2)=\frac{1}{2}=0,5.$$
Le nombre dérivé est positif, ce qui est cohérent avec la croissance de $\ln$.

**Étape 3 — Conclure.**
On a $f'(2)=0,5$. Ce nombre dérivé est aussi le coefficient directeur de la tangente à la courbe de $\ln$ au point d'abscisse $2$.

> **Conclusion.** On a $f'(2)=\boxed{0.5}$.`,
    r`**Étape 1 — Rappeler le domaine.**
La fonction $\ln$ est définie et dérivable sur $]0\,;\,+\infty[$. Sa dérivée est $(\ln x)'=\frac{1}{x}$ pour tout $x>0$.

**Étape 2 — Justifier.**
Cette formule s'obtient en dérivant la relation $e^{\ln x}=x$, ou en appliquant $(\ln u)'=\frac{u'}{u}$ avec $u(x)=x$, ce qui donne $\frac{1}{x}$.

**Étape 3 — Conclure.**
L'égalité est valable pour tout $x>0$. L'affirmation est vraie.

> **Conclusion.** La réponse est « vrai ».`,
    r`**Étape 1 — Poser $u(x)=3x$.**
Pour $x>0$, on a $u(x)=3x>0$. La fonction $u$ est dérivable et $u'(x)=3$. On peut appliquer $(\ln u)'=\frac{u'}{u}$.

**Étape 2 — Calculer la dérivée.**
Ainsi,
$$\left(\ln(3x)\right)'=\frac{3}{3x}=\frac{1}{x}.$$
On peut aussi écrire $\ln(3x)=\ln 3+\ln x$, dont la dérivée est $0+\frac{1}{x}$.

**Étape 3 — Choisir la proposition.**
La dérivée vaut $\frac{1}{x}$. Seule la proposition C correspond.

> **Conclusion.** La bonne réponse est la proposition C : « $\frac{1}{x}$ ».`,
    r`**Étape 1 — Poser $u(x)=x^2+1$.**
Pour tout réel $x$, $u(x)=x^2+1\ge 1>0$. La fonction $u$ est dérivable et $u'(x)=2x$. On peut donc appliquer $(\ln u)'=\frac{u'}{u}$ sur $\mathbb{R}$.

**Étape 2 — Calculer et évaluer en $1$.**
On obtient $f'(x)=\frac{2x}{x^2+1}$, puis
$$f'(1)=\frac{2\times 1}{1^2+1}=\frac{2}{2}=1.$$

**Étape 3 — Conclure.**
On a $f'(1)=1$. On vérifie que $f'(1)$ est bien la valeur de $\frac{2x}{x^2+1}$ en $x=1$, et non une valeur approchée.

> **Conclusion.** On a $f'(1)=\boxed{1}$.`,
    r`**Étape 1 — Calculer la dérivée première.**
Pour $x>0$, $(\ln x)'=\frac{1}{x}=x^{-1}$.

**Étape 2 — Dériver une seconde fois.**
En dérivant $x\mapsto x^{-1}$, on obtient $-1\times x^{-2}=-\frac{1}{x^2}$. Ainsi
$$(\ln x)''=-\frac{1}{x^2}.$$

**Étape 3 — Choisir la proposition.**
La dérivée seconde est négative, ce qui traduit la concavité de la fonction $\ln$. Seule la proposition A correspond.

> **Conclusion.** La bonne réponse est la proposition A : « $-\frac{1}{x^2}$ ».`,
    r`**Étape 1 — Poser $u(x)=2x+1$.**
En $x=0$, $u(0)=1>0$. La fonction $u$ est dérivable et $u'(x)=2$. Sur un intervalle contenant $0$ où $u>0$, on peut appliquer $(\ln u)'=\frac{u'}{u}$.

**Étape 2 — Calculer et évaluer en $0$.**
On obtient $f'(x)=\frac{2}{2x+1}$, puis
$$f'(0)=\frac{2}{2\times 0+1}=2.$$

**Étape 3 — Conclure.**
On a $f'(0)=2$. La condition $2x+1>0$ est bien vérifiée en $x=0$ : l'application de la formule de composition est donc légitime.

> **Conclusion.** On a $f'(0)=\boxed{2}$.`,
    r`**Étape 1 — Traiter le cas $x>0$.**
Si $x>0$, alors $|x|=x$ et $\ln|x|=\ln x$. La dérivée vaut donc $\frac{1}{x}$.

**Étape 2 — Traiter le cas $x<0$.**
Si $x<0$, alors $|x|=-x>0$ et $\ln|x|=\ln(-x)$. La dérivée de $x\mapsto\ln(-x)$ est $\frac{-1}{-x}=\frac{1}{x}$.

**Étape 3 — Conclure.**
Dans les deux cas, pour tout $x\ne 0$, $(\ln|x|)'=\frac{1}{x}$. L'affirmation est vraie.

> **Conclusion.** La réponse est « vrai ».`,
    r`**Étape 1 — Reconnaître un produit.**
La fonction $x\mapsto x\ln x$ est le produit de $u(x)=x$ et de $v(x)=\ln x$, dérivables sur $]0\,;\,+\infty[$. On a $u'(x)=1$ et $v'(x)=\frac{1}{x}$.

**Étape 2 — Appliquer la formule du produit.**
Ainsi,
$$(x\ln x)'=u'(x)v(x)+u(x)v'(x)=1\times\ln x+x\times\frac{1}{x}=\ln x+1.$$

**Étape 3 — Choisir la proposition.**
La dérivée vaut $1+\ln x$. Seule la proposition B correspond.

> **Conclusion.** La bonne réponse est la proposition B : « $1+\ln x$ ».`,
    r`**Étape 1 — Simplifier l'expression.**
Pour $x>0$, on a $\ln(x^3)=3\ln x$. La fonction $f$ est donc dérivable sur $]0\,;\,+\infty[$.

**Étape 2 — Dériver et évaluer en $1$.**
Ainsi $f'(x)=\frac{3}{x}$, puis
$$f'(1)=3.$$
On retrouve le même résultat avec $(\ln u)'=\frac{u'}{u}$ et $u(x)=x^3$ : $f'(x)=\frac{3x^2}{x^3}=\frac{3}{x}$.

**Étape 3 — Conclure.**
On a $f'(1)=3$. Les deux méthodes donnent bien la même dérivée $\frac{3}{x}$, et l'évaluation en $x=1$ donne le même nombre dérivé.

> **Conclusion.** On a $f'(1)=\boxed{3}$.`,
    r`**Étape 1 — Vérifier la proposition A.**
A : si $u$ est dérivable et strictement positive sur $I$, alors $\ln u$ est dérivable sur $I$ comme composée et $(\ln u)'=\frac{u'}{u}$. Vraie.

**Étape 2 — Vérifier la proposition B.**
B : si $u$ ne s'annule pas sur $I$, alors $|u|>0$ sur $I$ et $\ln|u|$ est dérivable, de dérivée $\frac{u'}{u}$ (que $u$ soit positive ou négative). Vraie.

**Étape 3 — Vérifier les propositions C et D.**
C : la dérivée seconde est $-\frac{1}{x^2}$, et non $+\frac{1}{x^2}$. Fausse. D : $\ln x$ n'est défini que pour $x>0$, donc $(\ln x)'=\frac{1}{x}$ n'a de sens que sur $]0\,;\,+\infty[$. Fausse. Les affirmations vraies sont A et B.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Si $u$ est dérivable et strictement positive sur un intervalle $I$, alors $(\ln u)'=\frac{u'}{u}$ sur $I$. » et la proposition B : « Si $u$ est dérivable et ne s'annule pas sur un intervalle $I$, alors $(\ln|u|)'=\frac{u'}{u}$ sur $I$. ».`,
    r`**Étape 1 — Poser $u(x)=x^2-3x+3$.**
On a $u(0)=3>0$. La fonction $u$ est dérivable et $u'(x)=2x-3$. Comme $u(0)>0$, $u$ reste strictement positive au voisinage de $0$, donc $f=\ln u$ y est dérivable.

**Étape 2 — Calculer et évaluer en $0$.**
On a $f'(x)=\frac{2x-3}{x^2-3x+3}$, donc
$$f'(0)=\frac{2\times 0-3}{0^2-3\times 0+3}=\frac{-3}{3}=-1.$$

**Étape 3 — Conclure.**
On a $f'(0)=-1$.

> **Conclusion.** On a $f'(0)=\boxed{-1}$.`,
    r`**Étape 1 — Vérifier la positivité de $u$.**
Posons $u(x)=x^2+1$. Pour tout réel $x$, on a $x^2\ge 0$, donc $u(x)\ge 1>0$. La fonction $u$ est un polynôme, dérivable sur $\mathbb{R}$, de dérivée $u'(x)=2x$.

**Étape 2 — Appliquer la formule de composition.**
La fonction $x\mapsto\ln(x^2+1)$ est donc dérivable sur $\mathbb{R}$ et
$$\left(\ln(x^2+1)\right)'=\frac{u'(x)}{u(x)}=\frac{2x}{x^2+1}.$$

**Étape 3 — Conclure.**
La dérivée annoncée est exacte. L'affirmation est vraie.

> **Conclusion.** La réponse est « vrai ».`,
    r`**Étape 1 — Écrire une différence de logarithmes.**
Pour $x>1$, on a $x+1>0$, $x-1>0$ et $\frac{x+1}{x-1}>0$. Ainsi
$$\ln\left(\frac{x+1}{x-1}\right)=\ln(x+1)-\ln(x-1).$$

**Étape 2 — Dériver.**
On obtient
$$\frac{1}{x+1}-\frac{1}{x-1}=\frac{(x-1)-(x+1)}{(x+1)(x-1)}=\frac{-2}{x^2-1}.$$

**Étape 3 — Choisir la proposition.**
La dérivée vaut $-\frac{2}{x^2-1}$. Seule la proposition D correspond.

> **Conclusion.** La bonne réponse est la proposition D : « $-\frac{2}{x^2-1}$ ».`,
    r`**Étape 1 — Poser $u(x)=x^2+3x+1$.**
On a $u(0)=1>0$ et $u'(x)=2x+3$. Par continuité, $u$ reste strictement positive au voisinage de $0$, donc $f=\ln u$ est dérivable en $0$.

**Étape 2 — Calculer la dérivée en $0$.**
La formule $(\ln u)'=\frac{u'}{u}$ donne
$$f'(0)=\frac{u'(0)}{u(0)}=\frac{2\times 0+3}{1}=3.$$

**Étape 3 — Conclure.**
On a $f'(0)=3$. Le résultat est cohérent avec $\left(\ln u\right)'=\frac{u'}{u}$ : le numérateur $u'(0)$ vaut $3$ et le dénominateur $u(0)$ vaut $1$.

> **Conclusion.** On a $f'(0)=\boxed{3}$.`,
    r`**Étape 1 — Vérifier la proposition A.**
A : si $u$ est dérivable et strictement positive sur $I$, la composée $\ln u$ est dérivable sur $I$ et $(\ln u)'=\frac{u'}{u}$. Vraie.

**Étape 2 — Vérifier la proposition B.**
B : si $u$ ne s'annule pas sur $I$, alors $|u|>0$ sur $I$ et $\ln|u|$ est dérivable, de dérivée $\frac{u'}{u}$. Vraie.

**Étape 3 — Vérifier les propositions C et D.**
C : la formule est $(\ln u)'=\frac{u'}{u}$ et non $\frac{u'}{(\ln u)^2}$. Fausse. D : $(\ln x)'=\frac{1}{x}=x^{-1}$, donc $(\ln x)''=-x^{-2}=-\frac{1}{x^2}$. Vraie. Les affirmations vraies sont A, B et D.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Si $u$ est dérivable et strictement positive sur un intervalle $I$, alors $\ln u$ est dérivable sur $I$ et $(\ln u)'=\frac{u'}{u}$. », la proposition B : « Si $u$ est dérivable et ne s'annule pas sur un intervalle $I$, alors $(\ln|u|)'=\frac{u'}{u}$ sur $I$. » et la proposition D : « Pour tout $x>0$, la dérivée seconde de $\ln x$ est $-\frac{1}{x^2}$. ».`,
    r`**Étape 1 — Poser $u(x)=\cos x$.**
Sur $]-\frac{\pi}{2}\,;\,\frac{\pi}{2}[$, on a $\cos x>0$. De plus $u$ est dérivable et $u'(x)=-\sin x$. La fonction $f=\ln u$ est donc dérivable sur cet intervalle.

**Étape 2 — Dériver et évaluer en $0$.**
On a
$$f'(x)=\frac{-\sin x}{\cos x}=-\tan x.$$
En $x=0$, $\sin 0=0$ et $\cos 0=1$, donc $f'(0)=\frac{0}{1}=0$.

**Étape 3 — Conclure.**
On a $f'(0)=0$.

> **Conclusion.** On a $f'(0)=\boxed{0}$.`,
    r`**Étape 1 — Dériver une première fois.**
Sur $]0\,;\,+\infty[$, on a $(\ln x)'=\frac{1}{x}=x^{-1}$.

**Étape 2 — Dériver la dérivée.**
La fonction $x\mapsto x^{-1}$ est dérivable sur $]0\,;\,+\infty[$ et sa dérivée est $-x^{-2}=-\frac{1}{x^2}$. On a donc
$$(\ln x)''=-\frac{1}{x^2}.$$

**Étape 3 — Conclure.**
La dérivée seconde est négative sur $]0\,;\,+\infty[$ pour tout $x>0$, ce qui traduit la concavité de $\ln$. L'affirmation est vraie.

> **Conclusion.** La réponse est « vrai ».`,
    r`**Étape 1 — Dériver $x\ln x$.**
Pour $x>0$, la dérivée du produit $x\ln x$ vaut $1\times\ln x+x\times\frac{1}{x}=\ln x+1$.

**Étape 2 — Dériver $-x$ et soustraire.**
La dérivée de $-x$ est $-1$. Ainsi
$$(x\ln x-x)'=\ln x+1-1=\ln x.$$

**Étape 3 — Choisir la proposition.**
La dérivée vaut $\ln x$. On peut vérifier en $x=1$ : la dérivée de $x\ln x-x$ en $1$ vaut $\ln 1=0$, ce qui correspond à la tangente horizontale de la courbe en $x=1$. Seule la proposition A correspond.

> **Conclusion.** La bonne réponse est la proposition A : « $\ln x$ ».`,
    r`**Étape 1 — Vérifier la proposition A.**
A : $(\ln x)'=\frac{1}{x}=x^{-1}$, donc $(\ln x)''=-x^{-2}=-\frac{1}{x^2}$ pour tout $x>0$. Vraie.

**Étape 2 — Vérifier la proposition B.**
B : pour $x>0$, $\ln(2x)=\ln 2+\ln x$, donc $(\ln(2x))'=0+\frac{1}{x}=\frac{1}{x}$. Vraie.

**Étape 3 — Vérifier les propositions C et D.**
C : $\ln(x^2)$ n'est défini que pour $x\ne 0$ ; la fonction $x\mapsto\ln(x^2)$ n'est pas définie en $0$, donc pas dérivable sur $\mathbb{R}$. Fausse. D : pour $b>0$, $b\ne 1$, $\log_b x=\frac{\ln x}{\ln b}$, donc sa dérivée est $\frac{1}{x\ln b}$. Vraie. Les affirmations vraies sont A, B et D.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Pour tout $x>0$, $(\ln x)'=\frac{1}{x}$ et $(\ln x)''=-\frac{1}{x^2}$. », la proposition B : « Pour tout $x>0$, $(\ln(2x))'=\frac{1}{x}$. » et la proposition D : « Pour $b>0$ et $b\ne 1$, $(\log_b x)'=\frac{1}{x\ln b}$ sur $]0\,;\,+\infty[$. ».`,
    r`**Étape 1 — Écrire une différence.**
Pour $x>-1$, on a $x+1>0$, $x+2>1>0$ et $\frac{x+1}{x+2}>0$. Ainsi
$$f(x)=\ln(x+1)-\ln(x+2).$$

**Étape 2 — Dériver et évaluer en $0$.**
On obtient
$$f'(x)=\frac{1}{x+1}-\frac{1}{x+2},$$
d'où $f'(0)=1-\frac{1}{2}=\frac{1}{2}=0,5$. On pouvait aussi poser $u=\frac{x+1}{x+2}$ et calculer $\frac{u'}{u}$.

**Étape 3 — Conclure.**
On a $f'(0)=0,5$.

> **Conclusion.** On a $f'(0)=\boxed{0.5}$.`,
  ],
  "tle-logarithme-p9-s3": [
    r`**Étape 1 — Utiliser la continuité de $\ln$ en $1$.**
La fonction $\ln$ est définie et continue sur $]0\,;\,+\infty[$. Comme $1$ appartient à cet intervalle, on peut évaluer la limite en remplaçant $x$ par $1$.

**Étape 2 — Calculer.**
On obtient
$$\lim_{x\to 1}\ln x=\ln 1=0.$$
Ce résultat est cohérent avec le fait que la courbe de $\ln$ passe par le point de coordonnées $(1\,;\,0)$.

**Étape 3 — Conclure.**
La limite cherchée vaut $0$.

> **Conclusion.** On a $\lim_{x\to 1}\ln x=\boxed{0}$.`,
    r`**Étape 1 — Analyser le comportement en $0^+$.**
Lorsque $x$ s'approche de $0$ par valeurs strictement positives, $x$ reste dans $]0\,;\,1[$, donc $\ln x<0$. De plus, la valeur absolue $|\ln x|$ devient arbitrairement grande.

**Étape 2 — Traduire la limite.**
Ainsi, quand $x\to 0^+$, $\ln x$ tend vers $-\infty$. On écrit
$$\lim_{x\to 0^+}\ln x=-\infty.$$
La droite d'équation $x=0$ est donc asymptote verticale à la courbe de $\ln$.

**Étape 3 — Conclure.**
La limite annoncée est exacte. L'affirmation est vraie.

> **Conclusion.** La réponse est « vrai ».`,
    r`**Étape 1 — Reconnaître la limite de référence.**
La fonction $\ln$ est strictement croissante sur $]0\,;\,+\infty[$ et n'est pas majorée : pour $x$ assez grand, $\ln x$ dépasse tout nombre fixé à l'avance.

**Étape 2 — Écarter les autres valeurs.**
On a donc
$$\lim_{x\to +\infty}\ln x=+\infty.$$
Les valeurs $0$, $-\infty$ et $1$ ne correspondent pas à ce comportement : $\ln x$ devient grand et positif, sans se stabiliser.

**Étape 3 — Choisir la proposition.**
Seule la proposition A donne $+\infty$.

> **Conclusion.** La bonne réponse est la proposition A : « $+\infty$ ».`,
    r`**Étape 1 — Appliquer les croissances comparées.**
Pour tout $\alpha>0$, on sait que $\lim_{x\to +\infty}\frac{\ln x}{x^\alpha}=0$. C'est le cas particulier $\alpha=1$.

**Étape 2 — Interpréter.**
Ainsi,
$$\lim_{x\to +\infty}\frac{\ln x}{x}=0.$$
Le logarithme croît plus lentement que $x$ : le quotient devient positif et tend vers $0$ sans jamais s'annuler.

**Étape 3 — Conclure.**
La limite cherchée vaut $0$.

> **Conclusion.** On a $\lim_{x\to +\infty}\frac{\ln x}{x}=\boxed{0}$.`,
    r`**Étape 1 — Utiliser la limite en $0^+$.**
On sait que $\lim_{x\to 0^+}\ln x=-\infty$. Cela signifie que la courbe de $\ln$ s'approche de l'axe des ordonnées lorsque $x$ tend vers $0$ par la droite.

**Étape 2 — Identifier l'asymptote.**
L'axe des ordonnées a pour équation $x=0$ : c'est une asymptote verticale à la courbe de $\ln$. Les droites $y=0$, $x=1$ et $y=1$ ne sont pas des asymptotes verticales.

**Étape 3 — Choisir la proposition.**
Seule la proposition D correspond à l'équation $x=0$.

> **Conclusion.** La bonne réponse est la proposition D : « $x=0$ ».`,
    r`**Étape 1 — Reconnaître une forme indéterminée.**
Quand $x\to 0^+$, $x\to 0$ et $\ln x\to-\infty$. Le produit $x\ln x$ est donc une forme indéterminée de type $0\times\infty$.

**Étape 2 — Appliquer les croissances comparées.**
Pour tout $\alpha>0$, $\lim_{x\to 0^+}x^\alpha\ln x=0$. En prenant $\alpha=1$, on obtient
$$\lim_{x\to 0^+}x\ln x=0.$$
La puissance $x$ l'emporte sur le logarithme.

**Étape 3 — Conclure.**
La limite cherchée vaut $0$.

> **Conclusion.** On a $\lim_{x\to 0^+}x\ln x=\boxed{0}$.`,
    r`**Étape 1 — Rappeler la limite de référence.**
Les croissances comparées donnent
$$\lim_{x\to +\infty}\frac{\ln x}{x}=0.$$
Le quotient tend donc vers $0$, et non vers $+\infty$.

**Étape 2 — Justifier.**
En $+\infty$, $x$ croît beaucoup plus vite que $\ln x$ : le numérateur devient négligeable devant le dénominateur. La limite est finie et nulle.

**Étape 3 — Conclure.**
L'affirmation annoncée est fausse.

> **Conclusion.** La réponse est « faux ».`,
    r`**Étape 1 — Étudier le signe du quotient.**
Quand $x\to 0^+$, $\ln x\to-\infty$ tandis que $x\to 0^+$ par valeurs positives. Le quotient $\frac{\ln x}{x}$ est donc le rapport d'un nombre négatif très grand en valeur absolue par un nombre positif très petit.

**Étape 2 — Conclure sur la limite.**
Ainsi,
$$\lim_{x\to 0^+}\frac{\ln x}{x}=-\infty.$$
Les valeurs $0$, $+\infty$ et $1$ ne conviennent pas : le signe du quotient est négatif.

**Étape 3 — Choisir la proposition.**
Seule la proposition C donne $-\infty$.

> **Conclusion.** La bonne réponse est la proposition C : « $-\infty$ ».`,
    r`**Étape 1 — Reconnaître la forme.**
Quand $x\to +\infty$, $(\ln x)^2\to+\infty$ et $x\to+\infty$ : on est face à une forme indéterminée $\frac{+\infty}{+\infty}$.

**Étape 2 — Appliquer la règle des puissances.**
Pour tout entier $n\ge 1$, $\lim_{x\to +\infty}\frac{(\ln x)^n}{x}=0$. Ici $n=2$, donc
$$\lim_{x\to +\infty}\frac{(\ln x)^2}{x}=0.$$
Le croît de $(\ln x)^2$ reste négligeable devant celui de $x$.

**Étape 3 — Conclure.**
La limite cherchée vaut $0$.

> **Conclusion.** On a $\lim_{x\to +\infty}\frac{(\ln x)^2}{x}=\boxed{0}$.`,
    r`**Étape 1 — Vérifier la proposition A.**
A : $\lim_{x\to 0^+}\ln x=-\infty$ est la limite de référence à gauche de $0$. Vraie.

**Étape 2 — Vérifier la proposition B.**
B : en $+\infty$, $\ln x\to+\infty$, et non $0$. Fausse.

**Étape 3 — Vérifier les propositions C et D.**
C : $\frac{\ln x}{x^2}$ avec $\alpha=2>0$ a pour limite $0$ en $+\infty$. Vraie. D : en posant $t=x-1$, $\frac{\ln x}{x-1}=\frac{\ln(1+t)}{t}\to 1$ quand $t\to 0$, et non $0$. Fausse. Les affirmations vraies sont A et C.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $\lim_{x\to 0^+}\ln x=-\infty$ » et la proposition C : « $\lim_{x\to +\infty}\frac{\ln x}{x^2}=0$ ».`,
    r`**Étape 1 — Identifier la forme.**
Quand $x\to 0^+$, $x^3\to 0$ et $\ln x\to-\infty$ : le produit est indéterminé.

**Étape 2 — Appliquer la règle.**
Pour $\alpha>0$, $\lim_{x\to 0^+}x^\alpha\ln x=0$. Avec $\alpha=3$, on obtient
$$\lim_{x\to 0^+}x^3\ln x=0.$$
La décroissance de $x^3$ vers $0$ l'emporte sur la divergence de $\ln x$.

**Étape 3 — Conclure.**
La limite cherchée vaut $0$.

> **Conclusion.** On a $\lim_{x\to 0^+}x^3\ln x=\boxed{0}$.`,
    r`**Étape 1 — Énoncer la règle.**
Pour tout réel $\alpha>0$, la fonction $x\mapsto\ln x$ croît plus lentement que $x^\alpha$ en $+\infty$, ce qui se traduit par
$$\lim_{x\to +\infty}\frac{\ln x}{x^\alpha}=0.$$

**Étape 2 — Vérifier les hypothèses.**
L'énoncé suppose seulement $\alpha>0$, sans exiger que $\alpha$ soit entier. La règle s'applique donc à toute puissance positive, entière ou non, et pour tout $\alpha>0$.

**Étape 3 — Conclure.**
La propriété annoncée est vraie.

> **Conclusion.** La réponse est « vrai ».`,
    r`**Étape 1 — Passer à l'inverse.**
Quand $x\to +\infty$, on sait que $\frac{\ln x}{x}\to 0$ et que $\frac{\ln x}{x}>0$ pour $x>1$. Son inverse $\frac{x}{\ln x}$ tend donc vers $+\infty$.

**Étape 2 — Calculer.**
Ainsi,
$$\lim_{x\to +\infty}\frac{x}{\ln x}=+\infty.$$
Les valeurs $0$, $1$ et $-\infty$ ne conviennent pas : le quotient est positif et non borné.

**Étape 3 — Choisir la proposition.**
Seule la proposition B donne $+\infty$.

> **Conclusion.** La bonne réponse est la proposition B : « $+\infty$ ».`,
    r`**Étape 1 — Reconnaître la forme.**
Quand $x\to +\infty$, $(\ln x)^3\to+\infty$ et $x\to+\infty$, d'où une forme indéterminée.

**Étape 2 — Appliquer la règle des puissances.**
Pour tout entier $n\ge 1$, $\lim_{x\to +\infty}\frac{(\ln x)^n}{x}=0$. En prenant $n=3$,
$$\lim_{x\to +\infty}\frac{(\ln x)^3}{x}=0.$$
On peut aussi écrire $\frac{(\ln x)^3}{x}=\left(\frac{\ln x}{x^{1/3}}\right)^3$ avec $\alpha=\frac{1}{3}>0$.

**Étape 3 — Conclure.**
La limite cherchée vaut $0$.

> **Conclusion.** On a $\lim_{x\to +\infty}\frac{(\ln x)^3}{x}=\boxed{0}$.`,
    r`**Étape 1 — Vérifier la proposition A.**
A : pour tout $n\ge 1$, $\frac{(\ln x)^n}{x}\to 0$ en $+\infty$. Avec $n=5$, la limite vaut $0$. Vraie.

**Étape 2 — Vérifier les propositions B et C.**
B : $x^2\ln x$ tend vers $0$ en $0^+$ par les croissances comparées ($\alpha=2$), et non vers $+\infty$. Fausse. C : $\frac{x}{\ln x}$ est l'inverse de $\frac{\ln x}{x}$, qui tend vers $0^+$, donc sa limite est $+\infty$. Vraie.

**Étape 3 — Vérifier la proposition D.**
D : $\lim_{x\to 0}\frac{\ln(1+x)}{x}=1$ est la limite de référence, qui traduit le nombre dérivé de $\ln$ en $1$. Vraie. Les affirmations vraies sont A, C et D.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $\lim_{x\to +\infty}\frac{(\ln x)^5}{x}=0$ », la proposition C : « $\lim_{x\to +\infty}\frac{x}{\ln x}=+\infty$ » et la proposition D : « $\lim_{x\to 0}\frac{\ln(1+x)}{x}=1$ ».`,
    r`**Étape 1 — Factoriser le dénominateur.**
Pour $x\ne 1$, on a $x^2-1=(x-1)(x+1)$. Ainsi
$$\frac{\ln x}{x^2-1}=\frac{\ln x}{x-1}\times\frac{1}{x+1}.$$

**Étape 2 — Calculer chaque limite.**
Quand $x\to 1$, $\frac{\ln x}{x-1}\to 1$ (nombre dérivé de $\ln$ en $1$) et $\frac{1}{x+1}\to\frac{1}{2}$. Par produit des limites,
$$\lim_{x\to 1}\frac{\ln x}{x^2-1}=1\times\frac{1}{2}=\frac{1}{2}=0,5.$$

**Étape 3 — Conclure.**
La limite cherchée vaut $0,5$.

> **Conclusion.** On a $\lim_{x\to 1}\frac{\ln x}{x^2-1}=\boxed{0.5}$.`,
    r`**Étape 1 — Identifier la forme.**
Quand $x\to 0^+$, $x^2\to 0$ et $\ln x\to-\infty$ : le produit est une forme indéterminée $0\times\infty$.

**Étape 2 — Appliquer les croissances comparées.**
Pour tout $\alpha>0$, $\lim_{x\to 0^+}x^\alpha\ln x=0$. Avec $\alpha=2$,
$$\lim_{x\to 0^+}x^2\ln x=0.$$
La puissance $x^2$ l'emporte sur la divergence du logarithme.

**Étape 3 — Conclure.**
L'affirmation annoncée est exacte. Elle est vraie.

> **Conclusion.** La réponse est « vrai ».`,
    r`**Étape 1 — Simplifier le quotient.**
Pour $x>0$, diviser par $\frac{1}{x}$ revient à multiplier par $x$. Donc
$$\frac{\ln x}{1/x}=x\ln x.$$

**Étape 2 — Calculer la limite.**
On sait que $\lim_{x\to 0^+}x\ln x=0$ par les croissances comparées. Par conséquent,
$$\lim_{x\to 0^+}\frac{\ln x}{1/x}=0.$$
Les valeurs $-\infty$, $+\infty$ et $1$ ne conviennent pas.

**Étape 3 — Choisir la proposition.**
Seule la proposition D donne $0$.

> **Conclusion.** La bonne réponse est la proposition D : « $0$ ».`,
    r`**Étape 1 — Vérifier la proposition A.**
A : $\sqrt{x}=x^{1/2}$ avec $\alpha=\frac{1}{2}>0$. Donc $\frac{\ln x}{\sqrt{x}}\to 0$ en $+\infty$. Vraie.

**Étape 2 — Vérifier les propositions B et C.**
B : $\sqrt{x}\ln x=x^{1/2}\ln x\to 0$ en $0^+$ par les croissances comparées. Vraie. C : pour $n=4$, $\frac{(\ln x)^4}{x}\to 0$ en $+\infty$. Vraie.

**Étape 3 — Vérifier la proposition D.**
D : en $0^+$, $\ln x\to-\infty$ et $x\to 0^+$, donc $\frac{\ln x}{x}\to-\infty$, et non $0$. Fausse. Les affirmations vraies sont A, B et C.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $\lim_{x\to +\infty}\frac{\ln x}{\sqrt{x}}=0$ », la proposition B : « $\lim_{x\to 0^+}\sqrt{x}\ln x=0$ » et la proposition C : « $\lim_{x\to +\infty}\frac{(\ln x)^4}{x}=0$ ».`,
    r`**Étape 1 — Faire apparaître la limite de référence.**
Quand $x\to 0$, $2x\to 0$. Pour $u=2x$, on a
$$\frac{\ln(1+2x)}{x}=2\times\frac{\ln(1+u)}{u}.$$

**Étape 2 — Calculer la limite.**
On sait que $\lim_{u\to 0}\frac{\ln(1+u)}{u}=1$. Par composition et produit,
$$\lim_{x\to 0}\frac{\ln(1+2x)}{x}=2\times 1=2.$$
On peut aussi voir dans ce quotient le taux d'accroissement de $x\mapsto\ln(1+2x)$ en $0$.

**Étape 3 — Conclure.**
La limite cherchée vaut $2$.

> **Conclusion.** On a $\lim_{x\to 0}\frac{\ln(1+2x)}{x}=\boxed{2}$.`,
  ],
  "tle-logarithme-p9-s4": [
    r`**Étape 1 — Vérifier le domaine.**
L'équation $\ln x=0$ n'a de sens que pour $x>0$. On travaille donc sur $]0\,;\,+\infty[$.

**Étape 2 — Utiliser l'injectivité de $\ln$.**
Comme $\ln 1=0$, l'équation s'écrit $\ln x=\ln 1$. La fonction $\ln$ étant strictement croissante sur $]0\,;\,+\infty[$, on obtient $x=1$.

**Étape 3 — Vérifier et conclure.**
La valeur $x=1$ appartient bien à $]0\,;\,+\infty[$ et vérifie $\ln 1=0$. C'est l'unique solution.

> **Conclusion.** On a $x=\boxed{1}$.`,
    r`**Étape 1 — Rappeler la stricte croissance.**
La fonction $\ln$ est strictement croissante sur $]0\,;\,+\infty[$ : pour tous $A,B>0$, $A<B$ entraîne $\ln A<\ln B$, et $A>B$ entraîne $\ln A>\ln B$.

**Étape 2 — Justifier l'équivalence.**
Si $A=B$, alors $\ln A=\ln B$. Réciproquement, si $\ln A=\ln B$ et $A\ne B$, la stricte croissance donnerait une inégalité stricte entre $\ln A$ et $\ln B$, ce qui est contradictoire.

**Étape 3 — Conclure.**
L'équivalence est vraie pour tous $A,B>0$.

> **Conclusion.** La réponse est « vrai ».`,
    r`**Étape 1 — Se placer dans le domaine.**
L'équation $\ln x=2$ exige $x>0$. Pour $x>0$, on peut écrire $2=\ln(e^2)$ puisque $\ln(e^y)=y$ pour tout réel $y$.

**Étape 2 — Résoudre.**
Ainsi $\ln x=\ln(e^2)$, ce qui équivaut à $x=e^2$ par injectivité de $\ln$. La valeur $e^2$ est bien strictement positive.

**Étape 3 — Choisir la proposition.**
La solution est $e^2$. Les propositions $2e$, $\frac{e}{2}$ et $2$ ne conviennent pas. Seule la proposition A correspond.

> **Conclusion.** La bonne réponse est la proposition A : « $e^2$ ».`,
    r`**Étape 1 — Vérifier le domaine.**
L'équation $\ln x=\ln 5$ n'a de sens que pour $x>0$. Le membre de droite est bien défini car $5>0$.

**Étape 2 — Appliquer l'injectivité.**
La fonction $\ln$ est strictement croissante sur $]0\,;\,+\infty[$, donc $\ln x=\ln 5$ équivaut à $x=5$.

**Étape 3 — Vérifier et conclure.**
La valeur $x=5$ appartient à $]0\,;\,+\infty[$ et vérifie $\ln 5=\ln 5$. C'est l'unique solution.

> **Conclusion.** On a $x=\boxed{5}$.`,
    r`**Étape 1 — Écrire $0$ comme un logarithme.**
Pour $x>0$, l'inéquation $\ln x\ge 0$ s'écrit $\ln x\ge\ln 1$, car $\ln 1=0$.

**Étape 2 — Utiliser la stricte croissance.**
La fonction $\ln$ est strictement croissante sur $]0\,;\,+\infty[$ : elle conserve l'ordre. Donc $\ln x\ge\ln 1$ équivaut à $x\ge 1$. L'égalité est incluse pour $x=1$.

**Étape 3 — Choisir la proposition.**
L'ensemble des solutions est $[1\,;\,+\infty[$. Seule la proposition A correspond.

> **Conclusion.** La bonne réponse est la proposition A : « $[1\,;\,+\infty[$ ».`,
    r`**Étape 1 — Imposer le domaine.**
L'équation $\ln(2x)=\ln 6$ exige $2x>0$, donc $x>0$. Comme $6>0$, le second membre est défini.

**Étape 2 — Résoudre.**
Par injectivité de $\ln$, $\ln(2x)=\ln 6$ équivaut à $2x=6$, soit $x=3$.

**Étape 3 — Vérifier et conclure.**
Comme $3>0$, la valeur $x=3$ est bien dans le domaine et $2\times 3=6>0$. L'injectivité de $\ln$ garantit de plus qu'il n'existe aucune autre solution. C'est donc l'unique solution.

> **Conclusion.** On a $x=\boxed{3}$.`,
    r`**Étape 1 — Justifier l'existence du logarithme.**
Dans $\ln A\le c$, l'écriture $\ln A$ n'a de sens que si $A>0$. La condition $A>0$ est donc indispensable avant toute résolution.

**Étape 2 — Écrire la bonne équivalence.**
Pour $A>0$, $\ln A\le c$ équivaut à $\ln A\le\ln(e^c)$, donc à $0<A\le e^c$ par stricte croissance de $\ln$. La borne $0$ est exclue.

**Étape 3 — Conclure par un contre-exemple.**
Sans condition sur $A$, l'énoncé est faux : pour $A=-1$, $\ln A$ n'existe pas alors que $-1\le e^c$ est vrai. L'affirmation est fausse.

> **Conclusion.** La réponse est « faux ».`,
    r`**Étape 1 — Se placer dans le domaine.**
L'inéquation $\ln x\le 1$ exige $x>0$. On peut écrire $1=\ln e$, puisque $\ln e=1$.

**Étape 2 — Résoudre.**
Ainsi $\ln x\le\ln e$ équivaut à $0<x\le e$ par stricte croissance de $\ln$. L'ensemble des solutions est donc $]0\,;\,e]$, bornes comprises en $e$ et exclue en $0$.

**Étape 3 — Choisir la proposition.**
Seule la proposition B donne $]0\,;\,e]$.

> **Conclusion.** La bonne réponse est la proposition B : « $]0\,;\,e]$ ».`,
    r`**Étape 1 — Vérifier le domaine.**
L'équation $\ln(x-1)=0$ exige $x-1>0$, soit $x>1$. On travaille donc sur $]1\,;\,+\infty[$.

**Étape 2 — Résoudre.**
Comme $\ln 1=0$, l'équation devient $\ln(x-1)=\ln 1$, donc $x-1=1$ par injectivité de $\ln$. On obtient $x=2$.

**Étape 3 — Vérifier et conclure.**
La valeur $x=2$ appartient bien à $]1\,;\,+\infty[$ et donne $x-1=1>0$. C'est l'unique solution.

> **Conclusion.** On a $x=\boxed{2}$.`,
    r`**Étape 1 — Vérifier la proposition A.**
A : pour $A>0$, $\ln A\ge c$ équivaut à $\ln A\ge\ln(e^c)$, donc à $A\ge e^c$ par stricte croissance. Vraie.

**Étape 2 — Vérifier les propositions B et C.**
B : pour $A,B>0$, $\ln A\le\ln B$ équivaut à $0<A\le B$. Vraie. C : $\ln A=c$ équivaut à $A=e^c$ pour $A>0$. Vraie.

**Étape 3 — Vérifier la proposition D.**
D : l'ensemble des solutions de $\ln A\le c$ est $]0\,;\,e^c]$ et non $]-\infty\,;\,e^c]$ : la condition $A>0$ a été oubliée. Fausse. Les affirmations vraies sont A, B et C.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Pour $A>0$, $\ln A\ge c$ équivaut à $A\ge e^c$. », la proposition B : « Pour $A,B>0$, $\ln A\le\ln B$ équivaut à $0<A\le B$. » et la proposition C : « Pour $A>0$, $\ln A=c$ équivaut à $A=e^c$. ».`,
    r`**Étape 1 — Vérifier le domaine.**
L'équation $\ln(2x-1)=0$ exige $2x-1>0$, soit $x>\frac{1}{2}$. On travaille donc sur $]\frac{1}{2}\,;\,+\infty[$.

**Étape 2 — Résoudre.**
Comme $\ln 1=0$, on a $\ln(2x-1)=\ln 1$, donc $2x-1=1$ par injectivité. Ainsi $2x=2$, d'où $x=1$.

**Étape 3 — Vérifier et conclure.**
La valeur $x=1$ vérifie $x>\frac{1}{2}$ et $2x-1=1>0$. C'est l'unique solution.

> **Conclusion.** On a $x=\boxed{1}$.`,
    r`**Étape 1 — Imposer le domaine.**
L'inéquation $\ln(x+1)\le 0$ exige $x+1>0$, soit $x>-1$. L'ensemble d'étude est donc $]-1\,;\,+\infty[$.

**Étape 2 — Résoudre l'inéquation.**
Pour $x>-1$, $\ln(x+1)\le 0$ équivaut à $\ln(x+1)\le\ln 1$, donc à $x+1\le 1$, soit $x\le 0$, par stricte croissance de $\ln$.

**Étape 3 — Intersecter avec le domaine.**
On garde les réels tels que $x>-1$ et $x\le 0$ : l'ensemble des solutions est $]-1\,;\,0]$. L'affirmation est vraie.

> **Conclusion.** La réponse est « vrai ».`,
    r`**Étape 1 — Imposer le domaine.**
L'inéquation $\ln(3x-2)\ge 0$ exige $3x-2>0$, soit $x>\frac{2}{3}$. On travaille sur $]\frac{2}{3}\,;\,+\infty[$.

**Étape 2 — Résoudre.**
Pour $x>\frac{2}{3}$, $\ln(3x-2)\ge 0$ équivaut à $\ln(3x-2)\ge\ln 1$, donc à $3x-2\ge 1$, c'est-à-dire $3x\ge 3$, soit $x\ge 1$.

**Étape 3 — Choisir la proposition.**
L'intersection de $x>\frac{2}{3}$ et de $x\ge 1$ est $[1\,;\,+\infty[$. Seule la proposition C correspond.

> **Conclusion.** La bonne réponse est la proposition C : « $[1\,;\,+\infty[$ ».`,
    r`**Étape 1 — Vérifier le domaine.**
On résout dans $]1\,;\,+\infty[$. Pour $x>1$, on a $x^2>1$, donc $x^2-1>0$ : les deux membres de l'équation sont bien définis.

**Étape 2 — Résoudre.**
Par injectivité de $\ln$, $\ln(x^2-1)=\ln 3$ équivaut à $x^2-1=3$, soit $x^2=4$. Les solutions réelles sont $x=2$ et $x=-2$.

**Étape 3 — Vérifier le domaine.**
Seul $x=2$ appartient à $]1\,;\,+\infty[$ : la valeur $-2$ est à écarter. On vérifie que $2^2-1=3>0$.

> **Conclusion.** On a $x=\boxed{2}$.`,
    r`**Étape 1 — Vérifier la proposition A.**
A : $\ln(x-2)=0$ exige $x>2$, puis $x-2=1$, donc $x=3$. La valeur $3$ est bien dans le domaine. Vraie.

**Étape 2 — Vérifier la proposition B.**
B : pour $x>0$, $\ln x\le 2$ équivaut à $\ln x\le\ln(e^2)$, donc à $0<x\le e^2$. L'ensemble des solutions est $]0\,;\,e^2]$. Vraie.

**Étape 3 — Vérifier les propositions C et D.**
C : $\ln(2x)=1$ exige $x>0$, puis $2x=e$, donc $x=\frac{e}{2}$ et non $2e$. Fausse. D : $\ln(x-1)$ n'existe que si $x-1>0$, donc il faut imposer $x>1$ avant de résoudre. Vraie. Les affirmations vraies sont A, B et D.

> **Conclusion.** Les bonnes réponses sont la proposition A : « L'équation $\ln(x-2)=0$ a pour solution $x=3$. », la proposition B : « L'inéquation $\ln x\le 2$ a pour ensemble de solutions $]0\,;\,e^2]$. » et la proposition D : « Pour résoudre $\ln(x-1)\ge 0$, il faut d'abord imposer $x>1$. ».`,
    r`**Étape 1 — Vérifier le domaine.**
On résout dans $]1\,;\,+\infty[$. Pour $x>1$, on a $x+2>3>0$ et $x-1>0$, donc les deux logarithmes sont définis.

**Étape 2 — Regrouper et résoudre.**
Pour $x>1$, $\ln(x+2)+\ln(x-1)=\ln\left((x+2)(x-1)\right)$. L'équation équivaut donc à $(x+2)(x-1)=4$, soit $x^2+x-2=4$, c'est-à-dire $x^2+x-6=0$. On factorise : $(x-2)(x+3)=0$, d'où $x=2$ ou $x=-3$.

**Étape 3 — Vérifier le domaine.**
Seul $x=2$ appartient à $]1\,;\,+\infty[$ : $x=-3$ est à rejeter. On vérifie que $(2+2)(2-1)=4>0$.

> **Conclusion.** On a $x=\boxed{2}$.`,
    r`**Étape 1 — Imposer le domaine.**
L'inéquation $\ln(x-2)+\ln(x+2)\ge\ln 5$ exige $x-2>0$ et $x+2>0$, donc $x>2$. L'ensemble d'étude est $]2\,;\,+\infty[$.

**Étape 2 — Résoudre.**
Pour $x>2$, la somme des logarithmes vaut $\ln\left((x-2)(x+2)\right)=\ln(x^2-4)$. L'inéquation devient $\ln(x^2-4)\ge\ln 5$, donc $x^2-4\ge 5$, soit $x^2\ge 9$.

**Étape 3 — Intersecter avec le domaine.**
Les solutions de $x^2\ge 9$ sont $x\le -3$ ou $x\ge 3$. En tenant compte de $x>2$, il reste $x\ge 3$. L'ensemble des solutions est $[3\,;\,+\infty[$. L'affirmation est vraie.

> **Conclusion.** La réponse est « vrai ».`,
    r`**Étape 1 — Imposer le domaine.**
L'inéquation $\ln x+\ln(x+2)\le\ln 3$ exige $x>0$ et $x+2>0$, donc $x>0$. On travaille sur $]0\,;\,+\infty[$.

**Étape 2 — Résoudre.**
Pour $x>0$, $\ln x+\ln(x+2)=\ln\left(x(x+2)\right)$. L'inéquation équivaut à $x(x+2)\le 3$, soit $x^2+2x-3\le 0$, c'est-à-dire $(x+3)(x-1)\le 0$. Le trinôme est négatif ou nul entre ses racines : $-3\le x\le 1$.

**Étape 3 — Intersecter et choisir.**
Encore faut-il $x>0$ : l'ensemble des solutions est $]0\,;\,1]$. Seule la proposition D correspond.

> **Conclusion.** La bonne réponse est la proposition D : « $]0\,;\,1]$ ».`,
    r`**Étape 1 — Vérifier la proposition A.**
A : $\ln(2x-3)=0$ exige $2x-3>0$, soit $x>1,5$, puis $2x-3=1$, donc $x=2$, qui vérifie $x>1,5$. Vraie.

**Étape 2 — Vérifier la proposition B.**
B : $\ln(x+1)\ge 0$ exige $x>-1$, puis $x+1\ge 1$, soit $x\ge 0$. L'intersection avec $x>-1$ est $[0\,;\,+\infty[$. Vraie.

**Étape 3 — Vérifier les propositions C et D.**
C : $\ln(x^2)$ est défini pour $x\ne 0$, mais $2\ln x$ exige $x>0$. Pour $x>0$, l'égalité est toujours vraie : l'ensemble des solutions est $]0\,;\,+\infty[$ et non $x\ne 0$. Fausse. D : les deux logarithmes exigent $x+1>0$ et $2x-3>0$, soit $x>1,5$ ; l'équation équivaut alors à $x+1=2x-3$, d'où $x=4$. Vraie. Les affirmations vraies sont A, B et D.

> **Conclusion.** Les bonnes réponses sont la proposition A : « L'équation $\ln(2x-3)=0$ a pour solution $x=2$. », la proposition B : « L'inéquation $\ln(x+1)\ge 0$ a pour ensemble de solutions $[0\,;\,+\infty[$. » et la proposition D : « L'équation $\ln(x+1)=\ln(2x-3)$ équivaut à $x+1=2x-3$ avec $x>1,5$, soit $x=4$. ».`,
    r`**Étape 1 — Vérifier le domaine.**
On résout dans $]1\,;\,+\infty[$. Pour $x>1$, on a $x-1>0$ et $x+3>4>0$, donc les deux logarithmes sont définis.

**Étape 2 — Regrouper et résoudre.**
Pour $x>1$, l'équation devient $\ln\left((x-1)(x+3)\right)=\ln 5$, donc $(x-1)(x+3)=5$. On développe : $x^2+2x-3=5$, soit $x^2+2x-8=0$. On factorise : $(x-2)(x+4)=0$, d'où $x=2$ ou $x=-4$.

**Étape 3 — Vérifier le domaine.**
Seul $x=2$ appartient à $]1\,;\,+\infty[$ : $x=-4$ est à rejeter. On vérifie que $(2-1)(2+3)=5>0$.

> **Conclusion.** On a $x=\boxed{2}$.`,
  ],
  "tle-logarithme-p9-s5": [
    r`**Étape 1 — Dériver une première fois.**
Sur $]0\,;\,+\infty[$, on a $(\ln x)'=\frac{1}{x}=x^{-1}$.

**Étape 2 — Dériver une seconde fois.**
En dérivant $x\mapsto x^{-1}$, on obtient $-x^{-2}=-\frac{1}{x^2}$. Donc $(\ln x)''=-\frac{1}{x^2}$ pour tout $x>0$. En $x=1$, cela donne $-1$.

**Étape 3 — Conclure.**
La valeur cherchée est $-1$. Ce signe négatif en $x=1$ est cohérent avec la concavité de $\ln$ sur $]0\,;\,+\infty[$.

> **Conclusion.** On a $(\ln x)''$ en $1$ égal à $\boxed{-1}$.`,
    r`**Étape 1 — Calculer la dérivée seconde.**
Pour tout $x>0$, on a $(\ln x)'=\frac{1}{x}$ puis $(\ln x)''=-\frac{1}{x^2}$.

**Étape 2 — Étudier le signe.**
Comme $x^2>0$ pour $x\ne 0$, on a $-\frac{1}{x^2}<0$ pour tout $x>0$. La dérivée seconde de $\ln$ est donc strictement négative sur $]0\,;\,+\infty[$.

**Étape 3 — Interpréter.**
Une dérivée seconde strictement négative caractérise une fonction strictement concave. L'affirmation est vraie.

> **Conclusion.** La réponse est « vrai ».`,
    r`**Étape 1 — Calculer la valeur et le nombre dérivé en $1$.**
Pour $f(x)=\ln x$, on a $f(1)=\ln 1=0$ et $f'(1)=\frac{1}{1}=1$.

**Étape 2 — Écrire l'équation de la tangente.**
La tangente en $1$ a pour équation $y=f(1)+f'(1)(x-1)$, soit $y=0+1\times(x-1)=x-1$.

**Étape 3 — Choisir la proposition.**
L'équation est $y=x-1$. Seule la proposition A correspond.

> **Conclusion.** La bonne réponse est la proposition A : « $y=x-1$ ».`,
    r`**Étape 1 — Rappeler l'inégalité.**
Pour tout $x>0$, la concavité de $\ln$ donne $\ln x\le x-1$, avec égalité seulement en $x=1$.

**Étape 2 — Appliquer en $x=2$.**
En prenant $x=2$, on obtient $\ln 2\le 2-1=1$. Le majorant $x-1$ vaut donc $1$ en $x=2$.

**Étape 3 — Conclure.**
La valeur du majorant pour $\ln 2$ est $1$. L'inégalité est stricte en $x=2$ puisque l'égalité dans $\ln x\le x-1$ n'a lieu qu'en $x=1$, mais la valeur du majorant reste bien $1$.

> **Conclusion.** Le majorant vaut $\boxed{1}$.`,
    r`**Étape 1 — Étudier la fonction écart.**
Posons $g(x)=\ln x-(x-1)$ sur $]0\,;\,+\infty[$. Sa dérivée est $g'(x)=\frac{1}{x}-1=\frac{1-x}{x}$.

**Étape 2 — Déterminer le maximum.**
$g'$ est positif sur $]0\,;\,1[$ et négatif sur $]1\,;\,+\infty[$ : $g$ atteint son maximum en $x=1$. Or $g(1)=\ln 1-0=0$. Ainsi $g(x)\le 0$ pour tout $x>0$, avec égalité seulement en $x=1$.

**Étape 3 — Choisir la proposition.**
L'égalité a lieu pour $x=1$. Seule la proposition B correspond.

> **Conclusion.** La bonne réponse est la proposition B : « $x=1$ ».`,
    r`**Étape 1 — Choisir le bon encadrement.**
La concavité de $\ln$ fournit, pour tout $x>0$, l'inégalité $\ln x\ge 1-\frac{1}{x}$.

**Étape 2 — Appliquer en $x=2$.**
En remplaçant $x$ par $2$, on obtient
$$\ln 2\ge 1-\frac{1}{2}=\frac{1}{2}=0,5.$$
Le minorant vaut donc $0,5$ quand $x=2$.

**Étape 3 — Conclure.**
La valeur demandée est $0,5$. On vérifie que l'inégalité est stricte en $x=2$, car l'égalité dans $\ln x\ge 1-\frac{1}{x}$ n'a lieu qu'en $x=1$.

> **Conclusion.** Le minorant vaut $\boxed{0.5}$.`,
    r`**Étape 1 — Vérifier le domaine.**
Pour $t>-1$, on a $1+t>0$, donc $\ln(1+t)$ existe. On peut poser $x=1+t>0$.

**Étape 2 — Appliquer l'inégalité $\ln x\le x-1$.**
Avec $x=1+t$, l'inégalité $\ln x\le x-1$ devient $\ln(1+t)\le(1+t)-1=t$. L'égalité a lieu si et seulement si $x=1$, c'est-à-dire $t=0$.

**Étape 3 — Conclure.**
L'inégalité est vraie pour tout $t>-1$. Le changement de variable $x=1+t$ est légitime car $x>0$ : il ramène exactement l'énoncé à l'inégalité fondamentale $\ln x\le x-1$.

> **Conclusion.** La réponse est « vrai ».`,
    r`**Étape 1 — Étudier l'écart.**
Posons $h(x)=\frac{x}{e}-\ln x$ sur $]0\,;\,+\infty[$. Alors $h'(x)=\frac{1}{e}-\frac{1}{x}$.

**Étape 2 — Chercher le minimum.**
$h'$ s'annule pour $x=e$ ; $h'$ est négatif sur $]0\,;\,e[$ et positif sur $]e\,;\,+\infty[$. Ainsi $h$ atteint son minimum en $x=e$, et $h(e)=\frac{e}{e}-\ln e=1-1=0$. Donc $\ln x\le\frac{x}{e}$, avec égalité seulement en $x=e$.

**Étape 3 — Choisir la proposition.**
L'égalité a lieu pour $x=e$. Seule la proposition B correspond.

> **Conclusion.** La bonne réponse est la proposition B : « $x=e$ ».`,
    r`**Étape 1 — Rappeler le minorant.**
Pour tout $x\ge 0$, on a $\ln(1+x)\ge x-\frac{x^2}{2}$.

**Étape 2 — Appliquer en $x=0,2$.**
On calcule
$$0,2-\frac{0,2^2}{2}=0,2-\frac{0,04}{2}=0,2-0,02=0,18.$$
Ainsi $\ln(1,2)\ge 0,18$.

**Étape 3 — Conclure.**
La valeur du minorant pour $\ln(1,2)$ est $0,18$. Comme $x=0,2$ est strictement positif, l'inégalité est stricte : $\ln(1,2)>0,18$.

> **Conclusion.** Le minorant vaut $\boxed{0.18}$.`,
    r`**Étape 1 — Vérifier la proposition A.**
A : $\ln x\le x-1$ pour tout $x>0$ est l'inégalité fondamentale obtenue par concavité, avec égalité en $x=1$. Vraie.

**Étape 2 — Vérifier les propositions B et C.**
B : $\ln x\ge 1-\frac{1}{x}$ pour tout $x>0$, avec égalité en $x=1$. Vraie. C : $(\ln x)''=-\frac{1}{x^2}<0$, donc $\ln$ est concave et non convexe. Fausse.

**Étape 3 — Vérifier la proposition D.**
D : pour $t>-1$, $\ln(1+t)\le t$ en appliquant $\ln x\le x-1$ à $x=1+t$. Vraie. Les affirmations vraies sont A, B et D.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Pour tout $x>0$, $\ln x\le x-1$. », la proposition B : « Pour tout $x>0$, $\ln x\ge 1-\frac{1}{x}$. » et la proposition D : « Pour tout $t>-1$, $\ln(1+t)\le t$. ».`,
    r`**Étape 1 — Rappeler le majorant.**
Pour tout $x\ge 0$, on a $\ln(1+x)\le x-\frac{x^2}{2}+\frac{x^3}{3}$.

**Étape 2 — Calculer en $x=0,6$.**
On a $0,6^2=0,36$ et $0,6^3=0,216$, donc
$$0,6-\frac{0,36}{2}+\frac{0,216}{3}=0,6-0,18+0,072=0,492.$$
Ainsi $\ln(1,6)\le 0,492$.

**Étape 3 — Conclure.**
La valeur du majorant est $0,492$. On vérifie que $0,6\ge 0$, donc le majorant s'applique bien ; l'inégalité est stricte car l'égalité n'a lieu qu'en $x=0$.

> **Conclusion.** Le majorant vaut $\boxed{0.492}$.`,
    r`**Étape 1 — Poser une fonction auxiliaire.**
Pour $x\ge 0$, posons $d(x)=\ln(1+x)-x+\frac{x^2}{2}$. On a $d(0)=\ln 1-0+0=0$.

**Étape 2 — Étudier la dérivée.**
On calcule
$$d'(x)=\frac{1}{1+x}-1+x=\frac{1-(1-x)(1+x)}{1+x}=\frac{x^2}{1+x}.$$
Pour $x\ge 0$, $d'(x)\ge 0$, donc $d$ est croissante sur $[0\,;\,+\infty[$. Ainsi $d(x)\ge d(0)=0$.

**Étape 3 — Conclure.**
On obtient $\ln(1+x)\ge x-\frac{x^2}{2}$ pour tout $x\ge 0$, avec égalité seulement en $x=0$. L'affirmation est vraie.

> **Conclusion.** La réponse est « vrai ».`,
    r`**Étape 1 — Calculer en $e$.**
Pour $f(x)=\ln x$, on a $f(e)=\ln e=1$ et $f'(e)=\frac{1}{e}$.

**Étape 2 — Écrire la tangente.**
La tangente en $e$ a pour équation
$$y=f(e)+f'(e)(x-e)=1+\frac{1}{e}(x-e)=1+\frac{x}{e}-1=\frac{x}{e}.$$
La simplification est exacte car $\frac{e}{e}=1$.

**Étape 3 — Choisir la proposition.**
L'équation est $y=\frac{x}{e}$. Seule la proposition C correspond.

> **Conclusion.** La bonne réponse est la proposition C : « $y=\frac{x}{e}$ ».`,
    r`**Étape 1 — Dériver $f(x)=x\ln x$.**
La fonction $f$ est un produit dérivable sur $]0\,;\,+\infty[$. On a
$$f'(x)=1\times\ln x+x\times\frac{1}{x}=\ln x+1.$$

**Étape 2 — Évaluer en $x=1$.**
On remplace $x$ par $1$ : $f'(1)=\ln 1+1=0+1=1$.

**Étape 3 — Conclure.**
Le nombre dérivé cherché vaut $1$. Ce résultat est cohérent avec $f'(x)=\ln x+1$, qui vaut $1$ en $x=1$ et s'annule en $x=\frac{1}{e}$.

> **Conclusion.** On a $f'(1)=\boxed{1}$.`,
    r`**Étape 1 — Vérifier la proposition A.**
A : l'étude de $h(x)=\frac{x}{e}-\ln x$ montre que $h$ est minimal en $e$ avec $h(e)=0$. Donc $\ln x\le\frac{x}{e}$, avec égalité si et seulement si $x=e$. Vraie.

**Étape 2 — Vérifier la proposition B.**
B : pour $x>0$, $x\ln x$ est minimale en $x=\frac{1}{e}$ (sa dérivée $\ln x+1$ s'y annule en changeant de signe), et la valeur minimale est $\frac{1}{e}\ln\frac{1}{e}=-\frac{1}{e}$. Vraie.

**Étape 3 — Vérifier les propositions C et D.**
C : l'inégalité correcte est $\ln x\le x-1$, et non $\ln x\ge x-1$. Fausse. D : $\ln$ est concave, donc sa courbe est en dessous de ses tangentes, et non au-dessus. Fausse. Les affirmations vraies sont A et B.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Pour tout $x>0$, $\ln x\le\frac{x}{e}$, avec égalité si et seulement si $x=e$. » et la proposition B : « Pour tout $x>0$, $x\ln x\ge-\frac{1}{e}$, avec égalité si et seulement si $x=\frac{1}{e}$. ».`,
    r`**Étape 1 — Dériver $f(x)=x\ln x$.**
Pour $x>0$, la formule du produit donne
$$f'(x)=1\times\ln x+x\times\frac{1}{x}=\ln x+1.$$

**Étape 2 — Évaluer en $x=\frac{1}{e}$.**
On a $\ln\left(\frac{1}{e}\right)=-1$, donc
$$f'\left(\frac{1}{e}\right)=\ln\left(\frac{1}{e}\right)+1=-1+1=0.$$

**Étape 3 — Interpréter et conclure.**
Ce nombre dérivé nul correspond au minimum de $f$ en $x=\frac{1}{e}$, où la tangente est horizontale. La valeur cherchée est $0$.

> **Conclusion.** On a $f'\left(\frac{1}{e}\right)=\boxed{0}$.`,
    r`**Étape 1 — Poser une fonction auxiliaire.**
Pour $x>0$, posons $\varphi(x)=\ln x-1+\frac{1}{x}$. On a $\varphi(1)=\ln 1-1+1=0$.

**Étape 2 — Étudier le signe de la dérivée.**
On calcule
$$\varphi'(x)=\frac{1}{x}-\frac{1}{x^2}=\frac{x-1}{x^2}.$$
$\varphi'$ est négatif sur $]0\,;\,1[$ et positif sur $]1\,;\,+\infty[$ : $\varphi$ atteint son minimum en $x=1$.

**Étape 3 — Conclure.**
Ainsi $\varphi(x)\ge\varphi(1)=0$ pour tout $x>0$, ce qui donne $\ln x\ge 1-\frac{1}{x}$. L'affirmation est vraie.

> **Conclusion.** La réponse est « vrai ».`,
    r`**Étape 1 — Identifier les inégalités correctes.**
A : $\ln x\le x-1$ est vraie sur $]0\,;\,+\infty[$. B : $\ln x\ge 1-\frac{1}{x}$ est vraie sur $]0\,;\,+\infty[$. C : $\ln x\le\frac{x}{e}$ est vraie sur $]0\,;\,+\infty[$.

**Étape 2 — Tester la proposition D.**
D : l'inégalité $\ln x\ge x-1$ est fausse sur $]0\,;\,+\infty[$. Par exemple, pour $x=2$, $\ln 2\approx 0,693$ tandis que $x-1=1$, donc $\ln 2<1$. La concavité donne l'inégalité inverse.

**Étape 3 — Choisir la proposition.**
L'inégalité fausse est celle de la proposition D.

> **Conclusion.** La bonne réponse est la proposition D : « $\ln x\ge x-1$ ».`,
    r`**Étape 1 — Vérifier la proposition A.**
A : l'étude de $\frac{x}{e}-\ln x$ montre qu'elle est minimale en $x=e$ avec la valeur $0$, donc $\ln x\le\frac{x}{e}$, avec égalité si et seulement si $x=e$. Vraie.

**Étape 2 — Vérifier la proposition B.**
B : la dérivée de $x\ln x$ est $\ln x+1$, qui s'annule en $x=\frac{1}{e}$ en changeant de signe. Le minimum vaut $\frac{1}{e}\ln\frac{1}{e}=-\frac{1}{e}$, donc $x\ln x\ge-\frac{1}{e}$. Vraie.

**Étape 3 — Vérifier les propositions C et D.**
C : $(\ln x)''=-\frac{1}{x^2}<0$ sur $]0\,;\,+\infty[$, ce qui prouve que $\ln$ est strictement concave. Vraie. D : une fonction concave a sa courbe en dessous de ses tangentes, et non au-dessus. Fausse. Les affirmations vraies sont A, B et C.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Pour tout $x>0$, $\ln x\le\frac{x}{e}$, avec égalité si et seulement si $x=e$. », la proposition B : « Pour tout $x>0$, $x\ln x\ge-\frac{1}{e}$, avec égalité si et seulement si $x=\frac{1}{e}$. » et la proposition C : « Pour tout $x>0$, $(\ln x)''=-\frac{1}{x^2}<0$, donc $\ln$ est strictement concave. ».`,
    r`**Étape 1 — Rappeler le majorant.**
Pour tout $x\ge 0$, on a $\ln(1+x)\le x-\frac{x^2}{2}+\frac{x^3}{3}$.

**Étape 2 — Calculer en $x=0,3$.**
On a $0,3^2=0,09$ et $0,3^3=0,027$, donc
$$0,3-\frac{0,09}{2}+\frac{0,027}{3}=0,3-0,045+0,009=0,264.$$
Ainsi $\ln(1,3)\le 0,264$.

**Étape 3 — Conclure.**
La valeur du majorant est $0,264$. Comme $x=0,3\ge 0$, le majorant s'applique ; l'égalité n'aurait lieu qu'en $x=0$.

> **Conclusion.** Le majorant vaut $\boxed{0.264}$.`,
  ],
  "tle-logarithme-p9-s6": [
    r`**Étape 1 — Reconnaître une forme indéterminée.**
Quand $x\to 0^+$, $x\to 0$ et $\ln x\to-\infty$. Le produit $x\ln x$ est une forme indéterminée de type $0\times\infty$.

**Étape 2 — Appliquer les croissances comparées.**
Pour tout $\alpha>0$, $\lim_{x\to 0^+}x^\alpha\ln x=0$. Avec $\alpha=1$, on obtient
$$\lim_{x\to 0^+}x\ln x=0.$$
La puissance $x$ l'emporte sur la divergence du logarithme.

**Étape 3 — Conclure.**
La limite cherchée vaut $0$.

> **Conclusion.** On a $\lim_{x\to 0^+}x\ln x=\boxed{0}$.`,
    r`**Étape 1 — Dériver $f(x)=x\ln x$.**
Sur $]0\,;\,+\infty[$, la formule du produit donne
$$f'(x)=1\times\ln x+x\times\frac{1}{x}=\ln x+1.$$

**Étape 2 — Calculer la dérivée seconde.**
En dérivant $f'(x)=\ln x+1$, on obtient $f''(x)=\frac{1}{x}$.

**Étape 3 — Interpréter le signe.**
Pour tout $x>0$, $f''(x)=\frac{1}{x}>0$. La dérivée seconde étant strictement positive, $f$ est strictement convexe sur $]0\,;\,+\infty[$. L'affirmation est vraie.

> **Conclusion.** La réponse est « vrai ».`,
    r`**Étape 1 — Calculer la dérivée de $g$.**
Pour $x>0$, $g(x)=\frac{\ln x}{x}$. La formule du quotient donne
$$g'(x)=\frac{\frac{1}{x}\times x-\ln x\times 1}{x^2}=\frac{1-\ln x}{x^2}.$$

**Étape 2 — Étudier le signe.**
Le dénominateur $x^2$ est positif. Le numérateur $1-\ln x$ s'annule pour $\ln x=1$, soit $x=e$. Il est positif pour $x<e$ et négatif pour $x>e$. Donc $g$ croît puis décroît : son maximum est atteint en $x=e$.

**Étape 3 — Choisir la proposition.**
Le maximum est atteint en $x=e$. Seule la proposition B correspond.

> **Conclusion.** La bonne réponse est la proposition B : « $x=e$ ».`,
    r`**Étape 1 — Dériver $f(x)=x\ln x$.**
Pour $x>0$, $f$ est le produit de $u(x)=x$ et de $v(x)=\ln x$, avec $u'(x)=1$ et $v'(x)=\frac{1}{x}$. La dérivée du produit donne
$$f'(x)=u'(x)v(x)+u(x)v'(x)=1\times\ln x+x\times\frac{1}{x}=\ln x+1.$$

**Étape 2 — Évaluer en $x=1$.**
Comme $1>0$, on peut remplacer $x$ par $1$ : $f'(1)=\ln 1+1=0+1=1$.

**Étape 3 — Conclure.**
Le nombre dérivé cherché vaut $1$. C'est aussi le coefficient directeur de la tangente à la courbe de $f$ au point d'abscisse $1$.

> **Conclusion.** On a $f'(1)=\boxed{1}$.`,
    r`**Étape 1 — Étudier le numérateur et le dénominateur.**
Quand $x\to 0^+$, $\ln x\to-\infty$ et $x\to 0^+$. Le numérateur devient négatif et très grand en valeur absolue, tandis que le dénominateur devient positif et très petit.

**Étape 2 — Conclure sur la limite.**
Le quotient $\frac{\ln x}{x}$ tend donc vers $-\infty$ :
$$\lim_{x\to 0^+}\frac{\ln x}{x}=-\infty.$$
Les valeurs $+\infty$, $0$ et $1$ ne conviennent pas : le quotient est négatif.

**Étape 3 — Choisir la proposition.**
Seule la proposition A donne $-\infty$.

> **Conclusion.** La bonne réponse est la proposition A : « $-\infty$ ».`,
    r`**Étape 1 — Dériver $f(x)=x\ln x$.**
Pour $x>0$, on écrit $f=uv$ avec $u(x)=x$ et $v(x)=\ln x$. On a $u'(x)=1$ et $v'(x)=\frac{1}{x}$, donc $f'(x)=u'v+uv'=\ln x+x\times\frac{1}{x}=\ln x+1$.

**Étape 2 — Évaluer en $x=e$.**
L'expression $f'(e)$ a un sens car $e>0$. Comme $\ln e=1$, on obtient
$$f'(e)=\ln e+1=1+1=2.$$

**Étape 3 — Conclure.**
Le nombre dérivé cherché vaut $2$. Il est positif, ce qui est cohérent avec le fait que $f$ est croissante au voisinage de $e$.

> **Conclusion.** On a $f'(e)=\boxed{2}$.`,
    r`**Étape 1 — Reconnaître la limite de référence.**
Les croissances comparées donnent, pour tout $\alpha>0$, $\lim_{x\to +\infty}\frac{\ln x}{x^\alpha}=0$. C'est le cas particulier $\alpha=1$.

**Étape 2 — Appliquer à $g$.**
Pour $x>0$, $g(x)=\frac{\ln x}{x}$ est bien définie. Ainsi,
$$\lim_{x\to +\infty}\frac{\ln x}{x}=0.$$
Le quotient devient positif pour $x>1$ et tend vers $0$ sans jamais s'annuler : la droite $y=0$ est asymptote horizontale à la courbe de $g$ en $+\infty$.

**Étape 3 — Conclure.**
L'affirmation annoncée est exacte. Elle est vraie.

> **Conclusion.** La réponse est « vrai ».`,
    r`**Étape 1 — Calculer la dérivée.**
Pour $x>0$, $f'(x)=\ln x+1$.

**Étape 2 — Chercher le signe de $f'$.**
On a $f'(x)=0$ si et seulement si $\ln x=-1$, c'est-à-dire $x=\frac{1}{e}$. De plus $f'(x)<0$ pour $0<x<\frac{1}{e}$ et $f'(x)>0$ pour $x>\frac{1}{e}$. La fonction $f$ décroît puis croît : elle atteint son minimum en $x=\frac{1}{e}$, avec $f\left(\frac{1}{e}\right)=-\frac{1}{e}$.

**Étape 3 — Choisir la proposition.**
Le minimum est atteint en $x=\frac{1}{e}$. Seule la proposition C correspond.

> **Conclusion.** La bonne réponse est la proposition C : « $x=\frac{1}{e}$ ».`,
    r`**Étape 1 — Calculer la dérivée de $g$.**
Pour $x>0$, $g$ est le quotient de $u(x)=\ln x$ et de $v(x)=x$, avec $u'(x)=\frac{1}{x}$ et $v'(x)=1$. La formule du quotient donne
$$g'(x)=\frac{u'(x)v(x)-u(x)v'(x)}{v(x)^2}=\frac{\frac{1}{x}\times x-\ln x}{x^2}=\frac{1-\ln x}{x^2}.$$

**Étape 2 — Évaluer en $x=1$.**
Comme $\ln 1=0$, on obtient
$$g'(1)=\frac{1-0}{1^2}=1.$$

**Étape 3 — Conclure.**
Le nombre dérivé cherché vaut $1$. La tangente à la courbe de $g$ en $x=1$ a donc pour coefficient directeur $1$.

> **Conclusion.** On a $g'(1)=\boxed{1}$.`,
    r`**Étape 1 — Vérifier la proposition A.**
A : l'expression $x\ln x$ exige $x>0$, donc $f$ est définie sur $]0\,;\,+\infty[$. Vraie.

**Étape 2 — Vérifier la proposition B.**
B : $f'(x)=\ln x+1$ s'annule en $x=\frac{1}{e}$ en changeant de signe de négatif à positif : $f$ atteint son minimum en $x=\frac{1}{e}$. Vraie.

**Étape 3 — Vérifier les propositions C et D.**
C : $f''(x)=\frac{1}{x}>0$, donc $f$ est convexe et non concave. Fausse. D : quand $x\to +\infty$, $x\ln x\to +\infty$ et non $0$. Fausse. Les affirmations vraies sont A et B.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $f$ est définie sur $]0\,;\,+\infty[$. » et la proposition B : « $f$ atteint son minimum en $x=\frac{1}{e}$. ».`,
    r`**Étape 1 — Calculer la dérivée de $g$.**
Pour $x>0$, on a $g'(x)=\frac{1-\ln x}{x^2}$.

**Étape 2 — Évaluer en $x=e$.**
L'expression $g'(e)$ a un sens car $e>0$. Comme $\ln e=1$,
$$g'(e)=\frac{1-\ln e}{e^2}=\frac{1-1}{e^2}=0.$$

**Étape 3 — Interpréter et conclure.**
Ce nombre dérivé nul correspond au maximum de $g$ en $x=e$ : $g'$ est positif avant $e$ et négatif après $e$, et $g(e)=\frac{1}{e}$. La valeur cherchée est $0$.

> **Conclusion.** On a $g'(e)=\boxed{0}$.`,
    r`**Étape 1 — Rappeler la dérivée de $g$.**
Pour tout $x>0$, $g'(x)=\frac{1-\ln x}{x^2}$.

**Étape 2 — Étudier le signe sur $]e\,;\,+\infty[$.**
Si $x>e$, alors $\ln x>\ln e=1$, donc $1-\ln x<0$. Le dénominateur $x^2$ étant strictement positif, $g'(x)<0$ pour tout $x>e$.

**Étape 3 — Conclure.**
La dérivée est strictement négative sur $]e\,;\,+\infty[$, donc $g$ est strictement décroissante sur cet intervalle. L'affirmation est vraie.

> **Conclusion.** La réponse est « vrai ».`,
    r`**Étape 1 — Utiliser les croissances comparées.**
Pour tout $\alpha>0$, $\lim_{x\to +\infty}\frac{\ln x}{x^\alpha}=0$. Ici $\alpha=1$, donc
$$\lim_{x\to +\infty}\frac{\ln x}{x}=0.$$

**Étape 2 — Écarter les autres valeurs.**
Le quotient est positif pour $x>1$, mais il tend vers $0$ : il ne tend ni vers $+\infty$, ni vers $1$, et il n'est pas négatif. Les valeurs $+\infty$, $-\infty$ et $1$ sont donc exclues.

**Étape 3 — Choisir la proposition.**
Seule la proposition C donne $0$.

> **Conclusion.** La bonne réponse est la proposition C : « $0$ ».`,
    r`**Étape 1 — Dériver deux fois $f(x)=x\ln x$.**
Pour $x>0$, la formule du produit donne $f'(x)=1\times\ln x+x\times\frac{1}{x}=\ln x+1$. En dérivant à nouveau, la dérivée de $\ln x$ est $\frac{1}{x}$ et celle de la constante $1$ est $0$, donc
$$f''(x)=\frac{1}{x}.$$

**Étape 2 — Évaluer en $x=1$.**
On remplace $x$ par $1$ :
$$f''(1)=\frac{1}{1}=1.$$

**Étape 3 — Conclure.**
La valeur cherchée est $1$. Comme $f''(1)>0$, la fonction $f$ est convexe au voisinage de $x=1$.

> **Conclusion.** On a $f''(1)=\boxed{1}$.`,
    r`**Étape 1 — Vérifier la proposition A.**
A : $g(x)=\frac{\ln x}{x}$ exige $x>0$, donc $g$ est définie sur $]0\,;\,+\infty[$. Vraie.

**Étape 2 — Vérifier les propositions B et C.**
B : en $0^+$, $\ln x\to-\infty$ et $x\to 0^+$, donc $g(x)\to-\infty$, et non $0$. Fausse. C : la formule du quotient donne $g'(x)=\frac{1-\ln x}{x^2}$ pour tout $x>0$. Vraie.

**Étape 3 — Vérifier la proposition D.**
D : $g'(x)=\frac{1-\ln x}{x^2}$ est positif pour $0<x<e$ (car $\ln x<1$) et nul en $x=e$. Donc $g$ est croissante sur $]0\,;\,e]$. Vraie. Les affirmations vraies sont A, C et D.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $g$ est définie sur $]0\,;\,+\infty[$. », la proposition C : « Pour tout $x>0$, $g'(x)=\frac{1-\ln x}{x^2}$. » et la proposition D : « $g$ est croissante sur $]0\,;\,e]$. ».`,
    r`**Étape 1 — Dériver une première fois.**
Pour $x>0$, on a
$$g'(x)=\frac{1-\ln x}{x^2}.$$

**Étape 2 — Dériver une seconde fois.**
En écrivant $g'(x)=(1-\ln x)x^{-2}$ et en dérivant comme un produit,
$$g''(x)=-\frac{1}{x}x^{-2}+(1-\ln x)(-2)x^{-3}=\frac{2\ln x-3}{x^3}.$$
On vérifie ce calcul en $x=1$ : $g''(1)=\frac{0-3}{1}=-3$.

**Étape 3 — Conclure.**
La valeur cherchée est $-3$.

> **Conclusion.** On a $g''(1)=\boxed{-3}$.`,
    r`**Étape 1 — Étudier le signe de $f'$.**
Pour $x>0$, $f'(x)=\ln x+1$. On a $f'(x)<0$ si et seulement si $\ln x<-1$, c'est-à-dire $0<x<\frac{1}{e}$.

**Étape 2 — En déduire les variations.**
$f$ est donc strictement décroissante sur $]0\,;\,\frac{1}{e}]$ et strictement croissante sur $[\frac{1}{e}\,;\,+\infty[$. Elle n'est pas strictement croissante sur tout $]0\,;\,+\infty[$.

**Étape 3 — Conclure.**
L'affirmation annoncée est fausse.

> **Conclusion.** La réponse est « faux ».`,
    r`**Étape 1 — Localiser le maximum.**
On a vu que $g'(x)=\frac{1-\ln x}{x^2}$ s'annule en $x=e$, avec $g'>0$ avant et $g'<0$ après : le maximum de $g$ est atteint en $x=e$.

**Étape 2 — Calculer la valeur maximale.**
On remplace $x$ par $e$ :
$$g(e)=\frac{\ln e}{e}=\frac{1}{e}.$$
Le maximum vaut donc $\frac{1}{e}$. Les valeurs $1$, $e$ et $0$ ne conviennent pas.

**Étape 3 — Choisir la proposition.**
Seule la proposition D donne $\frac{1}{e}$.

> **Conclusion.** La bonne réponse est la proposition D : « $\frac{1}{e}$ ».`,
    r`**Étape 1 — Vérifier la proposition A.**
A : en $0^+$, $x\ln x\to 0$ par les croissances comparées ; en $+\infty$, $x\ln x\to+\infty$. Vraie.

**Étape 2 — Vérifier la proposition B.**
B : en $0^+$, $\ln x\to-\infty$ et $x\to 0^+$, donc $\frac{\ln x}{x}\to-\infty$ ; en $+\infty$, $\frac{\ln x}{x}\to 0$. Vraie.

**Étape 3 — Vérifier les propositions C et D.**
C : $f''(x)=\frac{1}{x}>0$, donc $f$ est convexe ; $g$ atteint son maximum en $x=e$ et $g(e)=\frac{1}{e}$. Vraie. D : $f$ admet un minimum en $x=\frac{1}{e}$ et non un maximum. Fausse. Les affirmations vraies sont A, B et C.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $f(x)=x\ln x$ a pour limites $0$ en $0^+$ et $+\infty$ en $+\infty$. », la proposition B : « $g(x)=\frac{\ln x}{x}$ a pour limites $-\infty$ en $0^+$ et $0$ en $+\infty$. » et la proposition C : « $f$ est convexe sur $]0\,;\,+\infty[$ et $g$ admet un maximum égal à $\frac{1}{e}$ en $x=e$. ».`,
    r`**Étape 1 — Déterminer le minimum de $f$.**
Pour $x>0$, $f'(x)=\ln x+1$ s'annule en $x=\frac{1}{e}$ en changeant de signe de négatif à positif. Le minimum est donc
$$m=f\left(\frac{1}{e}\right)=\frac{1}{e}\ln\left(\frac{1}{e}\right)=\frac{1}{e}\times(-1)=-\frac{1}{e}.$$

**Étape 2 — Multiplier par $e$.**
On obtient
$$e\times m=e\times\left(-\frac{1}{e}\right)=-1.$$

**Étape 3 — Conclure.**
La valeur cherchée est $-1$.

> **Conclusion.** On a $e\times m=\boxed{-1}$.`,
  ],
  "tle-logarithme-p9-s7": [
    r`**Étape 1 — Écrire $100$ comme une puissance de $10$.**
On a $100=10^2$. Par définition du logarithme décimal, $\log(10^n)=n$ pour tout entier relatif $n$.

**Étape 2 — Calculer.**
En prenant $n=2$, on obtient
$$\log 100=\log(10^2)=2.$$
On pouvait aussi écrire $\log 100=\frac{\ln 100}{\ln 10}=\frac{2\ln 10}{\ln 10}=2$.

**Étape 3 — Conclure.**
La valeur cherchée est $2$. Le résultat est positif car $100>1$, ce qui est cohérent avec la stricte croissance du logarithme décimal et avec $\log 1=0$.

> **Conclusion.** On a $\log 100=\boxed{2}$.`,
    r`**Étape 1 — Revenir au logarithme népérien.**
Par définition, pour tout $x>0$, $\log x=\frac{\ln x}{\ln 10}$. Pour $a,b>0$, on a donc
$$\log(ab)=\frac{\ln(ab)}{\ln 10}.$$

**Étape 2 — Utiliser la propriété du produit.**
Comme $\ln(ab)=\ln a+\ln b$, on obtient
$$\log(ab)=\frac{\ln a+\ln b}{\ln 10}=\frac{\ln a}{\ln 10}+\frac{\ln b}{\ln 10}=\log a+\log b.$$

**Étape 3 — Conclure.**
La propriété est vraie pour tous $a,b>0$.

> **Conclusion.** La réponse est « vrai ».`,
    r`**Étape 1 — Utiliser la définition.**
Le logarithme décimal est la fonction réciproque de $x\mapsto 10^x$ : pour tout réel $y$, $\log(10^y)=y$.

**Étape 2 — Calculer $\log 1$.**
Comme $1=10^0$, on a
$$\log 1=\log(10^0)=0.$$
On peut vérifier avec $\log 1=\frac{\ln 1}{\ln 10}=\frac{0}{\ln 10}=0$.

**Étape 3 — Choisir la proposition.**
La valeur est $0$. Seule la proposition A correspond.

> **Conclusion.** La bonne réponse est la proposition A : « $0$ ».`,
    r`**Étape 1 — Écrire $0,001$ en puissance de $10$.**
On a $0,001=\frac{1}{1000}=10^{-3}$.

**Étape 2 — Appliquer la définition.**
Pour tout entier relatif $n$, $\log(10^n)=n$. En prenant $n=-3$,
$$\log 0,001=\log(10^{-3})=-3.$$
Le résultat est négatif car $0,001<1$.

**Étape 3 — Conclure.**
La valeur cherchée est $-3$. Le résultat est négatif car $0<0,001<1$, ce qui est cohérent avec $\log 1=0$ et la stricte croissance du logarithme décimal sur $]0\,;\,+\infty[$.

> **Conclusion.** On a $\log 0,001=\boxed{-3}$.`,
    r`**Étape 1 — Identifier une puissance de $10$.**
Le nombre $10^5$ est déjà écrit sous la forme $10^n$ avec $n=5$.

**Étape 2 — Appliquer la définition.**
Par définition du logarithme décimal, $\log(10^n)=n$ pour tout $n\in\mathbb{Z}$. Donc
$$\log(10^5)=5.$$
On peut aussi écrire $10^5=100000$ et compter que $\log 100000=5$.

**Étape 3 — Choisir la proposition.**
La valeur est $5$. Seule la proposition C correspond.

> **Conclusion.** La bonne réponse est la proposition C : « $5$ ».`,
    r`**Étape 1 — Utiliser la propriété du produit.**
Pour $a,b>0$, on a $\log a+\log b=\log(ab)$. Ici $a=2$ et $b=5$, tous deux strictement positifs.

**Étape 2 — Calculer.**
Ainsi,
$$\log 2+\log 5=\log(2\times 5)=\log 10=1.$$
Le résultat est cohérent avec les valeurs approchées données dans le formulaire : $0,3010+0,6990=1$.

**Étape 3 — Conclure.**
La valeur cherchée est $1$.

> **Conclusion.** On a $\log 2+\log 5=\boxed{1}$.`,
    r`**Étape 1 — Revenir au logarithme népérien.**
Pour $a,b>0$, on a $\log a=\frac{\ln a}{\ln 10}$ et $\log b=\frac{\ln b}{\ln 10}$. Donc
$$\log a-\log b=\frac{\ln a-\ln b}{\ln 10}.$$

**Étape 2 — Utiliser la propriété du quotient.**
Comme $\ln a-\ln b=\ln\left(\frac{a}{b}\right)$, on obtient
$$\log a-\log b=\frac{\ln\left(\frac{a}{b}\right)}{\ln 10}=\log\left(\frac{a}{b}\right).$$

**Étape 3 — Conclure.**
La propriété annoncée est vraie pour tous $a,b>0$.

> **Conclusion.** La réponse est « vrai ».`,
    r`**Étape 1 — Écrire $0,01$ en puissance de $10$.**
On a $0,01=\frac{1}{100}=10^{-2}$.

**Étape 2 — Appliquer la définition.**
Comme $\log(10^n)=n$ pour tout entier relatif $n$,
$$\log 0,01=\log(10^{-2})=-2.$$
Les valeurs $2$, $-1$ et $0$ ne conviennent pas : $0,01$ est strictement compris entre $0,1$ et $1$.

**Étape 3 — Choisir la proposition.**
Seule la proposition B donne $-2$.

> **Conclusion.** La bonne réponse est la proposition B : « $-2$ ».`,
    r`**Étape 1 — Utiliser la formule du nombre de chiffres.**
Pour tout entier $N\ge 1$, le nombre de chiffres de $N$ est $\lfloor\log N\rfloor+1$.

**Étape 2 — Calculer $\log 250$.**
On a $250=1000\times 0,25$, ou plus simplement $100\le 250<1000$. Ainsi $\log 100\le\log 250<\log 1000$, c'est-à-dire $2\le\log 250<3$ : donc $\lfloor\log 250\rfloor=2$.

**Étape 3 — Conclure.**
Le nombre de chiffres est $2+1=3$. On vérifie que $250$ s'écrit bien avec trois chiffres.

> **Conclusion.** L'entier $250$ possède $\boxed{3}$ chiffres.`,
    r`**Étape 1 — Vérifier la proposition A.**
A : pour tous $a,b>0$, $\log(ab)=\log a+\log b$ est la propriété fondamentale du logarithme décimal. Vraie.

**Étape 2 — Vérifier les propositions B et D.**
B : pour $a>0$ et $n\in\mathbb{Z}$, $\log(a^n)=n\log a$. Vraie. D : pour tout $n\in\mathbb{Z}$, $10^n>0$ et $\log(10^n)=n$ par définition. Vraie.

**Étape 3 — Vérifier la proposition C.**
C : $\log 1=0$ et non $1$, puisque $10^0=1$. Fausse. Les affirmations vraies sont A, B et D.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Pour tous $a,b>0$, $\log(ab)=\log a+\log b$. », la proposition B : « Pour tous $a>0$ et $n\in\mathbb{Z}$, $\log(a^n)=n\log a$. » et la proposition D : « Pour tout $n\in\mathbb{Z}$, $\log(10^n)=n$. ».`,
    r`**Étape 1 — Rappeler la définition du pH.**
Le pH d'une solution est donné par $\mathrm{pH}=-\log[\mathrm{H_3O^+}]$, où la concentration est exprimée en $\mathrm{mol/L}$.

**Étape 2 — Appliquer la formule.**
Ici $[\mathrm{H_3O^+}]=10^{-4}$, donc
$$\mathrm{pH}=-\log(10^{-4})=-(-4)=4.$$
Le signe moins de la définition compense le logarithme négatif d'une concentration inférieure à $1$.

**Étape 3 — Conclure.**
Le pH de la solution vaut $4$.

> **Conclusion.** On a $\mathrm{pH}=\boxed{4}$.`,
    r`**Étape 1 — Caractériser le nombre de chiffres.**
Un entier $N\ge 1$ possède $k+1$ chiffres si et seulement si $10^k\le N<10^{k+1}$, avec $k\in\mathbb{N}$.

**Étape 2 — Passer au logarithme.**
Le logarithme décimal étant strictement croissant sur $]0\,;\,+\infty[$, l'encadrement précédent équivaut à $k\le\log N<k+1$, c'est-à-dire à $k=\lfloor\log N\rfloor$.

**Étape 3 — Conclure.**
Le nombre de chiffres de $N$ est donc bien $\lfloor\log N\rfloor+1$. L'affirmation est vraie.

> **Conclusion.** La réponse est « vrai ».`,
    r`**Étape 1 — Remplacer dans la formule.**
On a $L=10\log\frac{I}{I_0}$ avec $\frac{I}{I_0}=10^3$. Donc
$$L=10\log(10^3).$$

**Étape 2 — Calculer.**
Comme $\log(10^3)=3$,
$$L=10\times 3=30.$$
Le niveau sonore vaut donc $30$ décibels. Les valeurs $3$, $300$ et $10$ ne correspondent pas.

**Étape 3 — Choisir la proposition.**
Seule la proposition D donne $30\ \mathrm{dB}$.

> **Conclusion.** La bonne réponse est la proposition D : « $30\ \mathrm{dB}$ ».`,
    r`**Étape 1 — Décomposer $12$.**
On a $12=4\times 3=2^2\times 3$. Les nombres $2$ et $3$ sont strictement positifs.

**Étape 2 — Appliquer les propriétés de $\log$.**
Ainsi,
$$\log 12=\log(2^2\times 3)=2\log 2+\log 3.$$
En utilisant les valeurs approchées données,
$$\log 12\approx 2\times 0,3010+0,4771=0,6020+0,4771=1,0791.$$

**Étape 3 — Conclure.**
À $10^{-4}$ près, la valeur cherchée est $1,0791$.

> **Conclusion.** On a $\log 12\approx\boxed{1.0791}$.`,
    r`**Étape 1 — Vérifier la proposition A.**
A : le logarithme décimal est défini par $\log x=\frac{\ln x}{\ln 10}$ pour tout $x>0$. Vraie.

**Étape 2 — Vérifier les propositions B et C.**
B : $\log 2\approx 0,3010$, ce qui signifie que $10^{0,3010}\approx 2$. Vraie. C : $\log 5\approx 0,6990$, ce qui est cohérent avec $\log 2+\log 5=1$. Vraie.

**Étape 3 — Vérifier la proposition D.**
D : $\log 2+\log 5=\log(2\times 5)=\log 10=1$, et non $0,9000$. Fausse. Les affirmations vraies sont A, B et C.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Pour tout $x>0$, $\log x=\frac{\ln x}{\ln 10}$. », la proposition B : « $\log 2\approx 0,3010$. » et la proposition C : « $\log 5\approx 0,6990$. ».`,
    r`**Étape 1 — Calculer $\log(2^{20})$.**
Pour tout $a>0$ et $n\in\mathbb{Z}$, $\log(a^n)=n\log a$. Ainsi
$$\log(2^{20})=20\log 2\approx 20\times 0,3010=6,0200.$$

**Étape 2 — Appliquer la formule du nombre de chiffres.**
On a donc $\lfloor\log(2^{20})\rfloor=6$. Le nombre de chiffres est $\lfloor\log(2^{20})\rfloor+1=6+1=7$.

**Étape 3 — Conclure.**
L'entier $2^{20}$ possède $7$ chiffres. On vérifie que $2^{20}=1048576$ en compte bien $7$.

> **Conclusion.** L'entier $2^{20}$ possède $\boxed{7}$ chiffres.`,
    r`**Étape 1 — Rappeler la définition.**
Pour tout $x>0$, le logarithme décimal est défini par
$$\log x=\frac{\ln x}{\ln 10}.$$
C'est un quotient, et non un produit, par $\ln 10$.

**Étape 2 — Donner un contre-exemple.**
Prenons $x=10$. Alors $\log 10=1$. Or $\ln 10\approx 2,3026$, donc $\ln 10\times\ln 10\approx(2,3026)^2\approx 5,30$, qui est très différent de $1$.

**Étape 3 — Conclure.**
La formule annoncée est fausse : il faut diviser par $\ln 10$ et non multiplier.

> **Conclusion.** La réponse est « faux ».`,
    r`**Étape 1 — Calculer $\log(2^{30})$.**
Par la propriété des puissances,
$$\log(2^{30})=30\log 2\approx 30\times 0,3010=9,0300.$$
On a donc $9\le\log(2^{30})<10$.

**Étape 2 — Appliquer la formule du nombre de chiffres.**
Le nombre de chiffres de $2^{30}$ est $\lfloor\log(2^{30})\rfloor+1=9+1=10$.

**Étape 3 — Choisir la proposition.**
L'entier $2^{30}$ possède $10$ chiffres. Seule la proposition A correspond.

> **Conclusion.** La bonne réponse est la proposition A : « $10$ ».`,
    r`**Étape 1 — Vérifier la proposition A.**
A : pour tout $n\in\mathbb{Z}$, $\log(10^n)=n$ par définition du logarithme décimal. Vraie.

**Étape 2 — Vérifier la proposition B.**
B : $\log 2+\log 5=\log(2\times 5)=\log 10=1$. Vraie.

**Étape 3 — Vérifier les propositions C et D.**
C : il n'existe pas de formule pour $\log(a+b)$. Avec $a=b=5$, $\log(5+5)=\log 10=1$ alors que $\log 5+\log 5\approx 1,398$. Fausse. D : $\mathrm{pH}=-\log[\mathrm{H_3O^+}]$ est la définition du pH. Vraie. Les affirmations vraies sont A, B et D.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Pour tout $n\in\mathbb{Z}$, $\log(10^n)=n$. », la proposition B : « $\log 2+\log 5=1$. » et la proposition D : « $\mathrm{pH}=-\log[\mathrm{H_3O^+}]$. ».`,
    r`**Étape 1 — Relier $\log 5$ à $\log 2$.**
Comme $5=\frac{10}{2}$, la propriété du quotient donne
$$\log 5=\log 10-\log 2=1-\log 2.$$

**Étape 2 — Remplacer par la valeur approchée.**
Avec $\log 2\approx 0,3010$,
$$\log 5\approx 1-0,3010=0,6990.$$
On retrouve la valeur usuelle $\log 5\approx 0,6990$ du formulaire.

**Étape 3 — Conclure.**
À $10^{-4}$ près, la valeur cherchée est $0,699$.

> **Conclusion.** On a $\log 5\approx\boxed{0.699}$.`,
  ],
  "tle-logarithme-p10-s0": [
    r`**Étape 1 — Rappeler la définition intégrale.** 
Pour tout réel $x>0$, on pose :
$$\ln x=\int_1^x\frac{dt}{t}.$$
L'intégrale est bien définie car $t\mapsto\frac1t$ est continue et strictement positive sur $]0\,;\,+\infty[$. Si $0<x<1$, la convention $\int_1^x=-\int_x^1$ donne un résultat négatif.

**Étape 2 — Éliminer les autres propositions.** 
- A fait intervenir $\int_0^x\frac{dt}{t}$, qui n'est pas défini comme intégrale ordinaire : la fonction $\frac1t$ n'est pas définie en $0$ et son intégrale diverge en $0$.
- C utilise $\frac1{t^2}$, dont une primitive est $-\frac1t$, et non le logarithme.
- D utilise $\frac1{1+t}$, dont une primitive est $\ln(1+t)$, ce qui donnerait $\ln(1+x)$, et non $\ln x$.

**Étape 3 — Conclure.** 
La seule définition correcte est celle de la proposition B.

> **Conclusion.** La bonne réponse est la proposition B : « $\displaystyle\int_1^x \frac{dt}{t}$ ».`,
    r`**Étape 1 — Utiliser la définition intégrale.** 
Par définition, pour $x>0$ :
$$\ln x=\int_1^x\frac{dt}{t}.$$
On sait de plus que $\ln$ est une primitive de $t\mapsto\frac1t$ sur $]0\,;\,+\infty[$.

**Étape 2 — Calculer l'intégrale.** 
$$\int_1^e\frac{dt}{t}=\bigl[\ln t\bigr]_1^e=\ln e-\ln1=1-0=1.$$

**Étape 3 — Interpréter.** 
Pour $x=e>1$, l'intégrale représente l'aire, en unités d'aire, du domaine compris entre l'hyperbole $y=\frac1t$, l'axe des abscisses et les droites $t=1$ et $t=e$. Cette aire vaut exactement $1$ unité d'aire : c'est une façon géométrique de retenir que $\ln e=1$.

> **Conclusion.** On a $\displaystyle\int_1^e\frac{dt}{t}=\boxed{1}$.`,
    r`**Étape 1 — Se ramener à un logarithme connu.** 
Par la propriété algébrique $\ln\frac ab=\ln a-\ln b$ :
$$\ln\frac12=\ln1-\ln2=-\ln2.$$

**Étape 2 — Déterminer le signe.** 
Comme $2>1$, on a $\ln2>0$ (l'intégrale $\int_1^2\frac{dt}{t}$ est l'aire sous une courbe positive). Donc $-\ln2<0$.

**Étape 3 — Retrouver le signe par l'intégrale.** 
Avec la convention d'orientation :
$$\ln\frac12=\int_1^{1/2}\frac{dt}{t}=-\int_{1/2}^1\frac{dt}{t}<0,$$
car $\frac1t>0$ sur $[\frac12\,;\,1]$. Le logarithme d'un réel de $]0\,;\,1[$ est donc négatif. La proposition B est correcte.

> **Conclusion.** La bonne réponse est la proposition B : « négatif ».`,
    r`**Étape 1 — Écrire l'intégrale.** 
On cherche :
$$\int_1^{e^3}\frac{dt}{t}.$$

**Étape 2 — Utiliser une primitive.** 
La fonction $\ln$ est une primitive de $t\mapsto\frac1t$ sur $]0\,;\,+\infty[$, donc :
$$\int_1^{e^3}\frac{dt}{t}=\bigl[\ln t\bigr]_1^{e^3}=\ln(e^3)-\ln1.$$

**Étape 3 — Calculer.** 
On a $\ln(e^3)=3$ et $\ln1=0$, d'où :
$$\int_1^{e^3}\frac{dt}{t}=3-0=3.$$
Géométriquement, pour $x=e^3>1$, l'aire sous l'hyperbole entre $1$ et $e^3$ vaut $3$ unités d'aire.

> **Conclusion.** On a $\displaystyle\int_1^{e^3}\frac{dt}{t}=\boxed{3}$.`,
    r`**Étape 1 — Se placer dans le cas $x>1$.** 
Soit $x>1$. La fonction $t\mapsto\frac1t$ est continue et strictement positive sur $[1\,;\,x]$. L'intégrale :
$$\int_1^x\frac{dt}{t}$$
est donc l'aire, en unités d'aire, du domaine délimité par la courbe $y=\frac1t$, l'axe des abscisses, la droite $t=1$ et la droite $t=x$.

**Étape 2 — Faire le lien avec le logarithme.** 
Par définition, cette intégrale est égale à $\ln x$. Ainsi, pour $x>1$, $\ln x$ positif représente bien cette aire.

**Étape 3 — Conclure.** 
L'affirmation correspond exactement à l'interprétation géométrique de la définition intégrale du logarithme. Elle est donc vraie.

> **Conclusion.** La réponse est « vrai ».`,
    r`**Étape 1 — Chercher une primitive de $t\mapsto\frac1t$.** 
Sur $]0\,;\,+\infty[$, la fonction $t\mapsto\ln t$ a pour dérivée $\frac1t$ : c'est donc une primitive de $t\mapsto\frac1t$.

**Étape 2 — Imposer la condition en $1$.** 
On vérifie $\ln1=0$. La fonction $t\mapsto\ln t$ est donc la primitive de $t\mapsto\frac1t$ qui s'annule en $1$. C'est l'unique : deux primitives d'une même fonction sur un intervalle diffèrent d'une constante, et la condition $F(1)=0$ fixe cette constante.

**Étape 3 — Éliminer les autres propositions.** 
- A : la dérivée de $\frac1t$ est $-\frac1{t^2}\neq\frac1t$.
- B : la dérivée de $e^t$ est $e^t\neq\frac1t$.
- C : la dérivée de $-\frac1{t^2}$ est $\frac{2}{t^3}\neq\frac1t$.

Seule la proposition D convient.

> **Conclusion.** La bonne réponse est la proposition D : « $t\mapsto \ln t$ ».`,
    r`**Étape 1 — Identifier une primitive sur $]-\infty\,;\,0[$.** 
Pour $t<0$, la fonction $t\mapsto\ln\lvert t\rvert$ est dérivable et a pour dérivée $\frac1t$. En effet, en posant $u=-t>0$, $\ln\lvert t\rvert=\ln u$, dont la dérivée en $t$ est $\frac{-1}{u}=\frac1t$. Ainsi :
$$\int\frac{dt}{t}=\ln\lvert t\rvert+\text{constante}.$$

**Étape 2 — Appliquer la formule entre $-e$ et $-1$.** 
Les deux bornes sont négatives et la fonction $\frac1t$ est continue sur $[-e\,;\,-1]$ :
$$\int_{-e}^{-1}\frac{dt}{t}=\bigl[\ln\lvert t\rvert\bigr]_{-e}^{-1}=\ln\lvert-1\rvert-\ln\lvert-e\rvert=\ln1-\ln e=0-1=-1.$$

**Étape 3 — Vérifier le signe.** 
Sur $[-e\,;\,-1]$, on a $\frac1t\le0$, donc l'intégrale est négative, ce qui est cohérent avec le résultat $-1$.

> **Conclusion.** On a $\displaystyle\int_{-e}^{-1}\frac{dt}{t}=\boxed{-1}$.`,
    r`**Étape 1 — Se placer sur un intervalle où $\frac1t$ est continue.** 
La fonction $t\mapsto\frac1t$ est continue sur $]-\infty\,;\,0[$, en particulier sur $[-2\,;\,-1]$. Une primitive sur cet intervalle est $t\mapsto\ln\lvert t\rvert$.

**Étape 2 — Calculer.** 
$$\int_{-2}^{-1}\frac{dt}{t}=\bigl[\ln\lvert t\rvert\bigr]_{-2}^{-1}=\ln\lvert-1\rvert-\ln\lvert-2\rvert=0-\ln2=-\ln2.$$

**Étape 3 — Éliminer les autres propositions.** 
Le résultat est négatif, ce qui est cohérent avec $\frac1t<0$ sur $[-2\,;\,-1]$. Numériquement, $-1\approx-1{,}442$. Ainsi $\ln\frac12=-\ln2$ est la valeur exacte : la proposition A est correcte. La proposition B est fausse car elle donne un résultat positif, C confond avec l'intégrale de $\frac1t$ sur un autre intervalle, et D est manifestement trop petit en valeur absolue.

> **Conclusion.** La bonne réponse est la proposition A : « $-\ln 2$ ».`,
    r`**Étape 1 — Factoriser par la constante $2$.** 
Par linéarité de l'intégrale :
$$\int_1^e\frac{2}{t}\,dt=2\int_1^e\frac{dt}{t}.$$

**Étape 2 — Calculer l'intégrale de base.** 
On sait que $\int_1^e\frac{dt}{t}=\ln e-\ln1=1$. Donc :
$$\int_1^e\frac{2}{t}\,dt=2\times1=2.$$

**Étape 3 — Vérifier avec une primitive.** 
Une primitive de $t\mapsto\frac2t$ est $2\ln t$. Ainsi :
$$\int_1^e\frac2t\,dt=\bigl[2\ln t\bigr]_1^e=2\ln e-2\ln1=2-0=2.$$
Les deux méthodes donnent le même résultat.

> **Conclusion.** On a $\displaystyle\int_1^e\frac{2}{t}\,dt=\boxed{2}$.`,
    r`**Étape 1 — Vérifier A.** 
La fonction $F(x)=\int_1^x\frac{dt}{t}$ est définie pour $x>0$, car l'intégrande $\frac1t$ est continue sur $]0\,;\,+\infty[$. Comme $\frac1t$ est continue, $F$ est dérivable sur $]0\,;\,+\infty[$ et $F'(x)=\frac1x$. A est vraie.

**Étape 2 — Vérifier B et C.** 
- B : on vient d'obtenir $F'(x)=\frac1x$ pour tout $x>0$. B est vraie.
- C : en remplaçant $x$ par $1$, l'intégrale porte sur un intervalle réduit à un point : $F(1)=\int_1^1\frac{dt}{t}=0$. C est vraie.

**Étape 3 — Éliminer D.** 
Pour tout $x>0$, $F'(x)=\frac1x>0$. Une fonction dont la dérivée est strictement positive sur un intervalle est strictement croissante sur cet intervalle. Donc $F$ est strictement croissante, et non décroissante. D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $F$ est définie et dérivable sur $]0\,;\,+\infty[$. », la proposition B : « Pour tout $x>0$, $F'(x)=\frac1x$. » et la proposition C : « $F(1)=0$. ».`,
    r`**Étape 1 — Reconnaître une composée.** 
Pour $x>0$, on a $G(x)=F(x^2)$ avec :
$$F(u)=\int_1^u\frac{dt}{t}=\ln u.$$
La fonction $x\mapsto x^2$ est dérivable sur $]0\,;\,+\infty[$ et à valeurs dans $]0\,;\,+\infty[$, tout comme $F$.

**Étape 2 — Dériver par la formule de composition.** 
$$G'(x)=F'(x^2)\times(2x)=\frac{1}{x^2}\times2x=\frac{2}{x}.$$

**Étape 3 — Vérifier par une autre méthode.** 
Comme $x>0$, on a directement :
$$G(x)=\int_1^{x^2}\frac{dt}{t}=\ln(x^2)=2\ln x,$$
dont la dérivée est $\frac{2}{x}$. Les deux méthodes concordent : la proposition C est correcte. Les propositions A, B et D ne correspondent pas au résultat.

> **Conclusion.** La bonne réponse est la proposition C : « $\frac{2}{x}$ ».`,
    r`**Étape 1 — Calculer l'intégrale entre parenthèses.** 
Par définition intégrale :
$$\int_1^2\frac{dt}{t}=\ln2-\ln1=\ln2.$$

**Étape 2 — Simplifier l'exponentielle.** 
On obtient :
$$\exp\left(3\int_1^2\frac{dt}{t}\right)=\exp(3\ln2)=\exp(\ln 2^3)=\exp(\ln8).$$

**Étape 3 — Conclure.** 
Comme $\exp(\ln u)=u$ pour tout $u>0$, on obtient $8$. On peut aussi écrire $e^{3\ln2}=(e^{\ln2})^3=2^3=8$.

> **Conclusion.** La valeur cherchée est $\boxed{8}$.`,
    r`**Étape 1 — Étudier la fonction auxiliaire.** 
Posons $g(x)=\ln x-x+1$ pour $x>0$. La fonction $g$ est dérivable et :
$$g'(x)=\frac1x-1=\frac{1-x}{x}.$$
Ainsi $g'(x)>0$ sur $]0\,;\,1[$ et $g'(x)<0$ sur $]1\,;\,+\infty[$ : $g$ atteint son maximum en $x=1$.

**Étape 2 — Calculer ce maximum.** 
$$g(1)=\ln1-1+1=0.$$
Donc $g(x)\le0$ pour tout $x>0$, soit $\ln x\le x-1$, avec égalité seulement en $x=1$.

**Étape 3 — Éliminer les autres propositions.** 
- B est fausse pour $x\neq1$ (par exemple $\ln2<1$).
- C est fausse : pour $x>1$, on a $\ln x\ge1-\frac1x$, inégalité renversée.
- D est fausse car $\ln x$ est positif et bien plus petit que $x$ pour $x$ assez grand.
La proposition A est donc la seule correcte.

> **Conclusion.** La bonne réponse est la proposition A : « $\ln x\le x-1$ ».`,
    r`**Étape 1 — Exprimer $G(e)$.** 
On a :
$$G(e)=\int_1^{e^2}\frac{dt}{t}.$$

**Étape 2 — Calculer l'intégrale.** 
Une primitive de $\frac1t$ est $\ln t$, donc :
$$G(e)=\bigl[\ln t\bigr]_1^{e^2}=\ln(e^2)-\ln1=2-0=2.$$

**Étape 3 — Vérifier avec l'expression de $G$.** 
Pour tout $x>0$, $G(x)=\ln(x^2)=2\ln x$. En $x=e$, on obtient $G(e)=2\ln e=2\times1=2$. Les deux calculs donnent le même résultat.

> **Conclusion.** On a $G(e)=\boxed{2}$.`,
    r`**Étape 1 — Vérifier A.** 
Soient $a,b$ non nuls de même signe. Sur l'intervalle fermé compris entre $a$ et $b$, la fonction $t\mapsto\frac1t$ est continue et admet pour primitive $t\mapsto\ln\lvert t\rvert$. Donc :
$$\int_a^b\frac{dt}{t}=\ln\lvert b\rvert-\ln\lvert a\rvert.$$
A est vraie.

**Étape 2 — Vérifier B et D.** 
- B : $\int_{-e}^{-1}\frac{dt}{t}=\ln1-\ln e=0-1=-1$. B est vraie.
- D : $\int_1^e\frac{dt}{t}=\ln e-\ln1=1$. D est vraie.

**Étape 3 — Éliminer C.** 
L'intégrale $\int_{-1}^1\frac{dt}{t}$ ne peut pas être calculée par la formule $\ln\lvert1\rvert-\ln\lvert-1\rvert$ : la fonction $\frac1t$ n'est pas définie en $0$, qui est à l'intérieur de l'intervalle. L'intégrale est en fait impropre et divergente (les aires positives et négatives ne se compensent pas dans le cadre de l'intégrale de Riemann). C est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Pour tous réels $a,b$ non nuls de même signe, $\displaystyle\int_a^b\frac{dt}{t}=\ln\lvert b\rvert-\ln\lvert a\rvert$. », la proposition B : « $\displaystyle\int_{-e}^{-1}\frac{dt}{t}=-1$. » et la proposition D : « $\displaystyle\int_1^e\frac{dt}{t}=1$. ».`,
    r`**Étape 1 — Encadrer l'intégrande sur $[1\,;\,x]$.** 
Soit $x>1$. Pour tout $t\in[1\,;\,x]$, on a $1\le t\le x$, donc en passant aux inverses (strictement positifs) :
$$\frac1x\le\frac1t\le1.$$

**Étape 2 — Intégrer l'encadrement.** 
En intégrant sur $[1\,;\,x]$, l'ordre des inégalités est conservé :
$$\int_1^x\frac1x\,dt\le\int_1^x\frac1t\,dt\le\int_1^x1\,dt.$$
Or $\int_1^x\frac1x\,dt=\frac{x-1}{x}=1-\frac1x$, $\int_1^x\frac1t\,dt=\ln x$, et $\int_1^x1\,dt=x-1$. D'où :
$$\frac{x-1}{x}\le\ln x\le x-1.$$

**Étape 3 — Conclure.** 
C'est exactement l'encadrement de la proposition C. Les autres propositions inversent les bornes ou sont fausses pour $x>1$.

> **Conclusion.** La bonne réponse est la proposition C : « $\frac{x-1}{x}\le\ln x\le x-1$ ».`,
    r`**Étape 1 — Choisir le changement de variable.** 
On cherche :
$$I=\int_1^e\frac{\ln t}{t}\,dt.$$
Posons $u=\ln t$. La fonction $u$ est dérivable sur $[1\,;\,e]$, avec $du=\frac{dt}{t}$. Les bornes deviennent : si $t=1$, $u=\ln1=0$ ; si $t=e$, $u=\ln e=1$.

**Étape 2 — Transformer l'intégrale.** 
Ainsi :
$$I=\int_0^1 u\,du.$$

**Étape 3 — Calculer.** 
$$I=\left[\frac{u^2}{2}\right]_0^1=\frac12-0=\frac12=0{,}5.$$
On peut vérifier en dérivant $\frac12(\ln t)^2$ : on retrouve $\frac{\ln t}{t}$, donc cette fonction est une primitive de l'intégrande sur $[1\,;\,e]$.

> **Conclusion.** On a $\displaystyle\int_1^e\frac{\ln t}{t}\,dt=\boxed{0.5}$.`,
    r`**Étape 1 — Vérifier A.** 
Pour tout $x>0$, l'échange des bornes change le signe de l'intégrale orientée :
$$\int_x^1\frac{dt}{t}=-\int_1^x\frac{dt}{t}.$$
Si $0<x<1$, c'est la convention même de la définition ; si $x>1$, la relation de Chasles appliquée à $1$, $x$ et $1$ donne le même résultat. A est donc vraie.

**Étape 2 — Éliminer B et vérifier C.** 
- B est fausse : les primitives de $\frac1t$ sur $]0\,;\,+\infty[$ sont les fonctions $t\mapsto\ln t+C$, où $C$ est une constante réelle. Une seule s'annule en $1$ (celle avec $C=0$), mais toutes sont des primitives.
- C est vraie : avec $t=au$, on a $dt=a\,du$ et $\frac{dt}{t}=\frac{a\,du}{au}=\frac{du}{u}$. Pour $t$ allant de $a$ à $ab$, $u$ va de $1$ à $b$. Donc $\int_a^{ab}\frac{dt}{t}=\int_1^b\frac{du}{u}$.

**Étape 3 — Éliminer D.** 
Pour $0<x<1$, l'intégrale vaut $\ln x<0$. Elle représente une aire algébrique orientée, négative, et non une aire géométrique positive. D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Pour tout $x>0$, $\displaystyle\int_1^x\frac{dt}{t}=-\int_x^1\frac{dt}{t}$. » et la proposition C : « Pour $a,b>0$, le changement de variable $t=au$ donne $\displaystyle\int_a^{ab}\frac{dt}{t}=\int_1^b\frac{du}{u}$. ».`,
    r`**Étape 1 — Reconnaître une primitive.** 
La fonction $t\mapsto\ln\lvert t\rvert$ est une primitive de $t\mapsto\frac1t$ sur $]-\infty\,;\,0[$. Les bornes $-e^2$ et $-e$ sont toutes deux négatives, donc :
$$\int_{-e^2}^{-e}\frac{dt}{t}=\bigl[\ln\lvert t\rvert\bigr]_{-e^2}^{-e}.$$

**Étape 2 — Calculer.** 
$$\int_{-e^2}^{-e}\frac{dt}{t}=\ln\lvert-e\rvert-\ln\lvert-e^2\rvert=\ln e-\ln(e^2)=1-2=-1.$$

**Étape 3 — Contrôler le signe.** 
Sur $[-e^2\,;\,-e]$, $t<0$ donc $\frac1t<0$ : l'intégrale doit être négative, ce qui est bien le cas. On peut aussi vérifier le résultat en posant $u=-t$ : alors $du=-dt$ et $\frac{dt}{t}=\frac{-du}{-u}=\frac{du}{u}$, tandis que les bornes $t=-e^2$ et $t=-e$ donnent $u=e^2$ et $u=e$ ; on obtient donc $\int_{e^2}^{e}\frac{du}{u}=\ln e-\ln(e^2)=-1$, ce qui est cohérent.

> **Conclusion.** On a $\displaystyle\int_{-e^2}^{-e}\frac{dt}{t}=\boxed{-1}$.`,
    r`**Étape 1 — Vérifier A.** 
Pour tout $x>0$, la fonction $g(x)=\ln x-x+1$ a pour dérivée $\frac1x-1$, positive sur $]0\,;\,1[$ et négative sur $]1\,;\,+\infty[$. Son maximum est $g(1)=0$, donc $g(x)\le0$, soit $\ln x\le x-1$. A est vraie.

**Étape 2 — Vérifier B.** 
En appliquant A à $\frac1x>0$ : $\ln\frac1x\le\frac1x-1$, soit $-\ln x\le\frac1x-1$, d'où en multipliant par $-1$ : $\ln x\ge1-\frac1x$. B est vraie.

**Étape 3 — Éliminer C et vérifier D.** 
- C est fausse pour $0<x<1$. Par exemple en $x=\frac12$, $\ln\frac12\approx-0{,}693$ et $\frac{x^2-1}{2x}=-0{,}75$ : on a $\ln x>\frac{x^2-1}{2x}$, contrairement à l'inégalité annoncée. Plus généralement, l'inégalité $\ln x\le\frac12(x-\frac1x)$ est vraie pour $x\ge1$ et renversée pour $0<x\le1$.
- D : posons $h(x)=\ln x-\frac12(x-\frac1x)$. Sa dérivée vaut $-\frac{(x-1)^2}{2x^2}\le0$, donc $h$ est décroissante, avec $h(1)=0$. Pour $0<x\le1$, on a $x\le1$, donc $h(x)\ge h(1)=0$, soit $\ln x\ge\frac12(x-\frac1x)$. D est vraie.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Pour tout $x>0$, $\ln x\le x-1$. », la proposition B : « Pour tout $x>0$, $\ln x\ge 1-\frac1x$. » et la proposition D : « Pour tout $x\in]0\,;\,1]$, $\ln x\ge\frac12\left(x-\frac1x\right)$. ».`,
  ],
  "tle-logarithme-p10-s1": [
    r`**Étape 1 — Rappeler la définition.** 
Pour $b>0$, $b\neq1$ et $x>0$, le logarithme de base $b$ est défini par :
$$\log_b x=\frac{\ln x}{\ln b}.$$
Cette formule permet de tout ramener au logarithme népérien.

**Étape 2 — Éliminer les autres propositions.** 
- A inverse numérateur et dénominateur : $\frac{\ln b}{\ln x}$ n'est pas la bonne expression.
- B propose $\ln(bx)=\ln b+\ln x$, qui dépend de $b$ de façon additive et non multiplicative.
- D propose le produit $\ln x\times\ln b$, qui n'a pas les propriétés attendues.

**Étape 3 — Conclure.** 
La seule définition correcte est la proposition C.

> **Conclusion.** La bonne réponse est la proposition C : « $\dfrac{\ln x}{\ln b}$ ».`,
    r`**Étape 1 — Utiliser la définition.** 
Par définition :
$$\log_2 8=\frac{\ln8}{\ln2}.$$

**Étape 2 — Simplifier.** 
Comme $8=2^3$, on a $\ln8=\ln(2^3)=3\ln2$. Donc :
$$\log_2 8=\frac{3\ln2}{\ln2}=3.$$

**Étape 3 — Vérifier.** 
On a bien $2^3=8$, ce qui confirme que $\log_2 8=3$. Le logarithme de base $2$ compte l'exposant qu'il faut donner à $2$ pour obtenir $8$. Ainsi, $\log_2 8$ est l'unique réel $t$ vérifiant $2^t=8$ ; cette unicité vient de la stricte croissance de la fonction $t\mapsto2^t$ sur $\mathbb{R}$.

> **Conclusion.** On a $\log_2 8=\boxed{3}$.`,
    r`**Étape 1 — Se ramener au logarithme népérien.** 
On écrit :
$$\log_{1/2}8=\frac{\ln8}{\ln\frac12}.$$

**Étape 2 — Calculer numérateur et dénominateur.** 
D'une part $\ln8=3\ln2$. D'autre part $\ln\frac12=-\ln2$. Ainsi :
$$\log_{1/2}8=\frac{3\ln2}{-\ln2}=-3.$$

**Étape 3 — Contrôler.** 
On vérifie que $\left(\frac12\right)^{-3}=2^3=8$. Le résultat est donc cohérent. La proposition B est la seule correcte.

> **Conclusion.** La bonne réponse est la proposition B : « $-3$ ».`,
    r`**Étape 1 — Écrire le quotient.** 
On utilise :
$$\log_3 81=\frac{\ln81}{\ln3}.$$

**Étape 2 — Simplifier.** 
Or $81=3^4$, donc $\ln81=4\ln3$, et :
$$\log_3 81=\frac{4\ln3}{\ln3}=4.$$

**Étape 3 — Vérifier.** 
En effet $3^4=81$. De façon générale, pour $b>0$, $b\neq1$ et $n\in\mathbb{N}$, $\log_b(b^n)=n$. Ce calcul illustre le fait que le logarithme de base $b$ transforme les puissances de $b$ en exposants : c'est la réciproque de la fonction $t\mapsto b^t$.

> **Conclusion.** On a $\log_3 81=\boxed{4}$.`,
    r`**Étape 1 — Appliquer la définition.** 
Pour $b>0$ avec $b\neq1$ :
$$\log_b b=\frac{\ln b}{\ln b}=1.$$

**Étape 2 — Justifier la validité du quotient.** 
Le dénominateur $\ln b$ est non nul puisque $b\neq1$. Le quotient est donc bien défini et égal à $1$.

**Étape 3 — Interpréter.** 
Cela signifie que $b^1=b$ : le logarithme de base $b$ de $b$ vaut $1$. De la même façon, $\log_b 1=\frac{\ln1}{\ln b}=0$, ce qui correspond à $b^0=1$. L'affirmation est vraie. On retiendra que $\log_b$ échange $1$ et $b$ en $0$ et $1$ respectivement, comme toute fonction réciproque de $t\mapsto b^t$.

> **Conclusion.** La réponse est « vrai ».`,
    r`**Étape 1 — Utiliser la fonction réciproque.** 
Pour $b>0$, $b\neq1$, la fonction $x\mapsto\log_b x$ est la réciproque de $y\mapsto b^y$. Donc pour tout réel $y$ :
$$b^{\log_b y}=y.$$

**Étape 2 — Appliquer à $y=7$ et $b=2$.** 
On obtient directement :
$$2^{\log_2 7}=7,$$
car $\log_2 7$ est l'unique réel $t$ tel que $2^t=7$.

**Étape 3 — Éliminer les autres propositions.** 
Les valeurs $2$, $\log_2 7$ et $14$ ne conviennent pas : la composée de la fonction exponentielle de base $2$ et de sa réciproque redonne l'entrée. La proposition A est correcte.

> **Conclusion.** La bonne réponse est la proposition A : « $7$ ».`,
    r`**Étape 1 — Écrire avec le logarithme népérien.** 
On a :
$$\log_5\frac1{25}=\frac{\ln\frac1{25}}{\ln5}.$$

**Étape 2 — Simplifier.** 
Or $\frac1{25}=5^{-2}$, donc :
$$\ln\frac1{25}=\ln(5^{-2})=-2\ln5.$$
Ainsi :
$$\log_5\frac1{25}=\frac{-2\ln5}{\ln5}=-2.$$

**Étape 3 — Contrôler.** 
On vérifie que $5^{-2}=\frac1{25}$. Le résultat $-2$ est cohérent. On peut aussi le lire directement par la réciproque : $\log_5\frac1{25}$ est l'unique réel $t$ tel que $5^t=\frac1{25}=5^{-2}$, donc $t=-2$, par stricte croissance de la fonction $t\mapsto5^t$.

> **Conclusion.** On a $\log_5\dfrac1{25}=\boxed{-2}$.`,
    r`**Étape 1 — Écrire $\log_b x$ comme un quotient.** 
Pour $x>0$ :
$$\log_b x=\frac{\ln x}{\ln b}.$$
La constante $\frac1{\ln b}$ ne dépend pas de $x$.

**Étape 2 — Dériver.** 
La dérivée de $\ln x$ est $\frac1x$, donc :
$$\frac{d}{dx}\left(\frac{\ln x}{\ln b}\right)=\frac1{\ln b}\times\frac1x=\frac1{x\ln b}.$$

**Étape 3 — Éliminer les autres propositions.** 
La proposition A correspond à la dérivée de $\ln x$ ; B et D sont des expressions sans rapport avec la dérivée d'un quotient logarithmique. La seule dérivée correcte est donc C.

> **Conclusion.** La bonne réponse est la proposition C : « $\frac{1}{x\ln b}$ ».`,
    r`**Étape 1 — Changer de base.** 
On écrit chaque logarithme avec le logarithme népérien :
$$\log_2 3=\frac{\ln3}{\ln2}, \qquad \log_3 4=\frac{\ln4}{\ln3}.$$

**Étape 2 — Multiplier et simplifier.** 
Le produit vaut :
$$\log_2 3\times\log_3 4=\frac{\ln3}{\ln2}\times\frac{\ln4}{\ln3}=\frac{\ln4}{\ln2}.$$
Or $\ln4=\ln(2^2)=2\ln2$, donc :
$$\frac{\ln4}{\ln2}=2.$$

**Étape 3 — Interpréter.** 
C'est la formule de changement de base en chaîne : $\log_2 3\times\log_3 4=\log_2 4=2$. Le résultat est bien $2$.

> **Conclusion.** On a $\log_2 3\times\log_3 4=\boxed{2}$.`,
    r`**Étape 1 — Vérifier A.** 
En utilisant $\log_b x=\frac{\ln x}{\ln b}$ :
$$\log_b(xy)=\frac{\ln(xy)}{\ln b}=\frac{\ln x+\ln y}{\ln b}=\frac{\ln x}{\ln b}+\frac{\ln y}{\ln b}=\log_b x+\log_b y.$$
A est vraie.

**Étape 2 — Vérifier B et C.** 
- B : de même, $\log_b\frac xy=\frac{\ln x-\ln y}{\ln b}=\log_b x-\log_b y$. B est vraie.
- C : pour tout $n\in\mathbb{Z}$, $\ln(x^n)=n\ln x$, donc $\log_b(x^n)=\frac{n\ln x}{\ln b}=n\log_b x$. C est vraie.

**Étape 3 — Éliminer D.** 
Pour $x=y=1$ et $b=2$ par exemple, $\log_2(x+y)=\log_2 2=1$, tandis que $\log_2 1+\log_2 1=0+0=0$. L'égalité annoncée est fausse : le logarithme transforme les produits en sommes, pas les sommes en sommes. D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $\log_b(xy)=\log_b x+\log_b y$ », la proposition B : « $\log_b\frac{x}{y}=\log_b x-\log_b y$ » et la proposition C : « $\log_b(x^n)=n\log_b x$ pour tout $n\in\mathbb{Z}$ ».`,
    r`**Étape 1 — Utiliser le logarithme népérien.** 
Pour $x>0$ :
$$\log_{1/3}x=\frac{\ln x}{\ln\frac13}=-\frac{\ln x}{\ln3}.$$

**Étape 2 — Déterminer le sens de variation.** 
La fonction $x\mapsto\ln x$ est strictement croissante sur $]0\,;\,+\infty[$. En la multipliant par la constante strictement négative $-\frac1{\ln3}$, on obtient une fonction strictement décroissante.

**Étape 3 — Conclure.** 
La fonction $x\mapsto\log_{1/3}x$ est donc strictement décroissante sur $]0\,;\,+\infty[$. La proposition B est correcte.

> **Conclusion.** La bonne réponse est la proposition B : « strictement décroissante ».`,
    r`**Étape 1 — Écrire le quotient.** 
On a :
$$\log_4 8=\frac{\ln8}{\ln4}.$$

**Étape 2 — Simplifier les puissances.** 
Comme $8=2^3$ et $4=2^2$ :
$$\ln8=3\ln2, \qquad \ln4=2\ln2.$$
Donc :
$$\log_4 8=\frac{3\ln2}{2\ln2}=\frac32=1{,}5.$$

**Étape 3 — Vérifier.** 
On a $4^{3/2}=(2^2)^{3/2}=2^3=8$, ce qui confirme le résultat. Ce calcul montre aussi que $\log_4 8$ n'est pas un entier : c'est le nombre $1{,}5$, compris entre $1$ et $2$, ce qui est cohérent avec $4^1=4<8<16=4^2$ et la stricte croissance de $x\mapsto4^x$.

> **Conclusion.** On a $\log_4 8=\boxed{1.5}$.`,
    r`**Étape 1 — Passer à la forme exponentielle.** 
L'équation $\log_2 x=-3$ signifie que $x>0$ et :
$$2^{-3}=x.$$

**Étape 2 — Calculer.** 
Or $2^{-3}=\frac1{2^3}=\frac18$.

**Étape 3 — Vérifier et éliminer.** 
On a bien $\frac18>0$ et $\log_2\frac18=\log_2(2^{-3})=-3$. Les valeurs $-8$ et $-\frac18$ sont négatives et exclues du domaine ; $8$ donnerait $\log_2 8=3$. La proposition D est correcte.

> **Conclusion.** La bonne réponse est la proposition D : « $\frac18$ ».`,
    r`**Étape 1 — Écrire avec le logarithme népérien.** 
On a :
$$\log_{1/2}\frac1{16}=\frac{\ln\frac1{16}}{\ln\frac12}.$$

**Étape 2 — Simplifier.** 
Or $\frac1{16}=2^{-4}$ et $\frac12=2^{-1}$. Donc :
$$\ln\frac1{16}=-4\ln2, \qquad \ln\frac12=-\ln2.$$
Ainsi :
$$\log_{1/2}\frac1{16}=\frac{-4\ln2}{-\ln2}=4.$$

**Étape 3 — Vérifier.** 
On a $\left(\frac12\right)^4=\frac1{16}$, ce qui confirme le résultat.

> **Conclusion.** On a $\log_{1/2}\dfrac1{16}=\boxed{4}$.`,
    r`**Étape 1 — Vérifier A.** 
Si $0<b<1$, alors $\ln b<0$. Pour $0<x<y$, on a $\ln x<\ln y$. En divisant par le nombre négatif $\ln b$, l'inégalité change de sens :
$$\frac{\ln x}{\ln b}>\frac{\ln y}{\ln b}, \quad\text{c'est-à-dire}\quad \log_b x>\log_b y.$$
A est vraie.

**Étape 2 — Vérifier B et éliminer C.** 
- B : si $b>1$, alors $\ln b>0$. Pour $1<x<y$, on a $\ln x<\ln y$, donc en divisant par $\ln b>0$ : $\log_b x<\log_b y$. B est vraie.
- C est fausse car $\log_b x$ n'est défini que pour $x>0$ : l'écriture $\log_b x$ pour $x\neq0$ n'a pas de sens, et $\log_b(x^2)=2\log_b\lvert x\rvert$ seulement.

**Étape 3 — Vérifier D.** 
Si $b>1$, le quotient $\frac{\ln x}{\ln b}$ tend vers $+\infty$ quand $x$ tend vers $+\infty$, car $\ln x\to+\infty$ et $\ln b>0$. D est vraie.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Si $0<b<1$ et $0<x<y$, alors $\log_b x>\log_b y$. », la proposition B : « Si $b>1$ et $1<x<y$, alors $\log_b x<\log_b y$. » et la proposition D : « Si $b>1$, alors $\log_b x$ tend vers $+\infty$ quand $x$ tend vers $+\infty$. ».`,
    r`**Étape 1 — Encadrer $\log_2 3$.** 
On compare $3$ à $2^{3/2}$. Comme $2^{3/2}=\sqrt{2^3}=\sqrt8=2\sqrt2\approx2{,}828<3$ et que la fonction $t\mapsto2^t$ est strictement croissante, on a :
$$\log_2 3>\frac32.$$

**Étape 2 — Encadrer $\log_3 5$.** 
De même, $3^{3/2}=\sqrt{27}=3\sqrt3\approx5{,}196>5$. La fonction $t\mapsto3^t$ étant strictement croissante :
$$\log_3 5<\frac32.$$

**Étape 3 — Conclure.** 
On obtient $\log_3 5<\frac32<\log_2 3$, donc $\log_2 3>\log_3 5$. Le plus grand des deux nombres est $\log_2 3$, ce qui correspond à la proposition A.

> **Conclusion.** La bonne réponse est la proposition A : « $\log_2 3$ ».`,
    r`**Étape 1 — Exprimer tout dans la base $2$.** 
Pour $x>0$, on a :
$$\log_4 x=\frac{\ln x}{\ln4}=\frac{\ln x}{2\ln2}=\frac12\log_2 x.$$
L'équation devient :
$$\log_2 x+\frac12\log_2 x=3.$$

**Étape 2 — Résoudre.** 
$$\frac32\log_2 x=3 \iff \log_2 x=2 \iff x=2^2=4.$$

**Étape 3 — Vérifier.** 
Pour $x=4$ : $\log_2 4=2$ et $\log_4 4=1$, donc la somme vaut $2+1=3$. La solution $x=4$ est bien dans $]0\,;\,+\infty[$ et est unique.

> **Conclusion.** La solution de l'équation est $\boxed{4}$.`,
    r`**Étape 1 — Vérifier A.** 
Pour $x>0$ et $b,c>0$ différents de $1$ :
$$\log_b x=\frac{\ln x}{\ln b}, \qquad \frac{\log_c x}{\log_c b}=\frac{\frac{\ln x}{\ln c}}{\frac{\ln b}{\ln c}}=\frac{\ln x}{\ln b}.$$
Les deux expressions sont égales. A est vraie.

**Étape 2 — Vérifier B.** 
Si $0<b<1$, alors $\ln b<0$. La fonction $x\mapsto\frac{\ln x}{\ln b}$ est le quotient d'une fonction strictement croissante par une constante négative : elle est donc strictement décroissante sur $]0\,;\,+\infty[$. B est vraie.

**Étape 3 — Éliminer C et vérifier D.** 
- C est fausse car $\log_b$ n'est pas défini en $0$ : son domaine de dérivabilité est $]0\,;\,+\infty[$, pas $[0\,;\,+\infty[$.
- D : si $b>1$, $\ln b>0$ ; quand $x\to+\infty$, $\ln x\to+\infty$, donc $\log_b x\to+\infty$ ; quand $x\to0^+$, $\ln x\to-\infty$, donc $\log_b x\to-\infty$. D est vraie.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Pour $b,c>0$ différents de $1$ et $x>0$, $\log_b x=\frac{\log_c x}{\log_c b}$. », la proposition B : « Si $0<b<1$, alors $\log_b$ est strictement décroissante sur $]0\,;\,+\infty[$. » et la proposition D : « Si $b>1$, alors $\lim_{x\to+\infty}\log_b x=+\infty$ et $\lim_{x\to0^+}\log_b x=-\infty$. ».`,
    r`**Étape 1 — Décomposer le produit.** 
On écrit chaque facteur avec le logarithme népérien :
$$\log_2 3=\frac{\ln3}{\ln2}, \qquad \log_3 5=\frac{\ln5}{\ln3}, \qquad \log_5 8=\frac{\ln8}{\ln5}.$$

**Étape 2 — Simplifier les produits.** 
En multipliant :
$$\log_2 3\times\log_3 5\times\log_5 8=\frac{\ln3}{\ln2}\times\frac{\ln5}{\ln3}\times\frac{\ln8}{\ln5}=\frac{\ln8}{\ln2}.$$
Les facteurs $\ln3$ et $\ln5$ se simplifient.

**Étape 3 — Calculer.** 
Or $\ln8=\ln(2^3)=3\ln2$, donc :
$$\frac{\ln8}{\ln2}=3.$$
On peut aussi voir ce produit comme $\log_2 3\times\log_3 5\times\log_5 8=\log_2 8=3$.

> **Conclusion.** Le produit vaut $\boxed{3}$.`,
    r`**Étape 1 — Vérifier A et C.** 
- A : c'est la formule de changement de base :
$$\log_b x=\frac{\ln x}{\ln b}=\frac{\log_c x}{\log_c b},$$
car $\log_c x=\frac{\ln x}{\ln c}$ et $\log_c b=\frac{\ln b}{\ln c}$. A est vraie.
- C : pour $x,y>0$, $\log_b(xy)=\frac{\ln x+\ln y}{\ln b}=\log_b x+\log_b y$. C est vraie.

**Étape 2 — Éliminer B.** 
Pour $x=y=1$ et $b=2$ : $\log_2(x+y)=\log_2 2=1$, tandis que $\log_2 1+\log_2 1=0$. L'égalité $\log_b(x+y)=\log_b x+\log_b y$ est donc fausse en général. B est fausse.

**Étape 3 — Vérifier D.** 
Pour $x>0$ :
$$\log_b\frac1x=\frac{\ln\frac1x}{\ln b}=\frac{-\ln x}{\ln b}=-\log_b x.$$
D est vraie.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Pour tout $x>0$, $\log_b x=\frac{\ln x}{\ln b}$. », la proposition C : « Pour tous $x,y>0$, $\log_b(xy)=\log_b x+\log_b y$. » et la proposition D : « Pour tout $x>0$, $\log_b\frac1x=-\log_b x$. ».`,
  ],
  "tle-logarithme-p10-s2": [
    r`**Étape 1 — Poser $u_n=x^{1/n}-1$.** 
Soit $x>0$. Comme $x^{1/n}=e^{(\ln x)/n}$ et que $\frac{\ln x}{n}\to0$, on a $x^{1/n}\to e^0=1$, donc $u_n\to0$.

**Étape 2 — Relier $u_n$ au logarithme.** 
On a $1+u_n=x^{1/n}$, donc en prenant le logarithme :
$$n\ln(1+u_n)=\ln x.$$
Ainsi :
$$n u_n=\ln x\times\frac{u_n}{\ln(1+u_n)}=\ln x\times\frac{1}{\dfrac{\ln(1+u_n)}{u_n}}.$$

**Étape 3 — Passer à la limite.** 
Comme $u_n\to0$, on sait que $\dfrac{\ln(1+u_n)}{u_n}\to1$. Donc $n u_n\to\ln x\times1=\ln x$. C'est exactement la proposition A.

> **Conclusion.** La bonne réponse est la proposition A : « $\displaystyle\lim_{n\to+\infty} n\left(x^{1/n}-1\right)$ ».`,
    r`**Étape 1 — Identifier $x$.** 
On applique la limite fine $\displaystyle\lim_{n\to+\infty} n\left(x^{1/n}-1\right)=\ln x$ avec $x=e^5$.

**Étape 2 — Calculer le logarithme.** 
On obtient :
$$\lim_{n\to+\infty} n\left((e^5)^{1/n}-1\right)=\ln(e^5)=5.$$

**Étape 3 — Vérifier directement.** 
En effet $(e^5)^{1/n}=e^{5/n}$. Pour $n$ grand, $e^{5/n}-1\sim\frac5n$, donc $n(e^{5/n}-1)\to5$. Le résultat est cohérent.

> **Conclusion.** On a $\displaystyle\lim_{n\to+\infty} n\left((e^5)^{1/n}-1\right)=\boxed{5}$.`,
    r`**Étape 1 — Appliquer la seconde limite fine.** 
Pour tout réel $x$ :
$$\lim_{n\to+\infty}\left(1+\frac{x}{n}\right)^n=e^x.$$
Ici $x=2$, donc la limite cherchée est $e^2$.

**Étape 2 — Justifier par le logarithme.** 
Pour $n$ assez grand :
$$\ln\left(1+\frac2n\right)^n=n\ln\left(1+\frac2n\right)=2\times\frac{\ln\left(1+\frac2n\right)}{\frac2n}.$$
Comme $\frac2n\to0$ et $\frac{\ln(1+u)}u\to1$, ce logarithme tend vers $2$. La continuité de l'exponentielle donne la limite $e^2$.

**Étape 3 — Éliminer les autres propositions.** 
$e$ correspondrait à $x=1$, $2e$ n'est pas une puissance de $e$ de la bonne forme, et $1$ serait la limite pour $x=0$. La proposition C est correcte.

> **Conclusion.** La bonne réponse est la proposition C : « $e^2$ ».`,
    r`**Étape 1 — Se ramener à la limite fine.** 
On écrit :
$$\left(1+\frac{1}{2n}\right)^{4n}=\left[\left(1+\frac{1}{2n}\right)^n\right]^4.$$
Posons $x=\frac12$ : en effet $\frac{1}{2n}=\frac{x}{n}$.

**Étape 2 — Passer à la limite.** 
D'après la seconde limite fine :
$$\lim_{n\to+\infty}\left(1+\frac{1/2}{n}\right)^n=e^{1/2}.$$
La fonction $t\mapsto t^4$ étant continue, on obtient :
$$\lim_{n\to+\infty}\left(1+\frac{1}{2n}\right)^{4n}=\left(e^{1/2}\right)^4=e^2.$$

**Étape 3 — Conclure.** 
La limite demandée est donc $e^2$, qui s'écrit aussi sous la forme exp(2).

> **Conclusion.** La limite est $e^2$, soit exp(2).`,
    r`**Étape 1 — Appliquer la formule avec $x=-1$.** 
Pour tout réel $x$ :
$$\lim_{n\to+\infty}\left(1+\frac{x}{n}\right)^n=e^x.$$
En choisissant $x=-1$, on obtient :
$$\lim_{n\to+\infty}\left(1-\frac1n\right)^n=e^{-1}.$$

**Étape 2 — Vérifier par le logarithme.** 
Le logarithme du terme général vaut :
$$n\ln\left(1-\frac1n\right)=(-1)\times\frac{\ln\left(1-\frac1n\right)}{-\frac1n}\longrightarrow(-1)\times1=-1.$$
Après exponentiation, la limite est bien $e^{-1}$.

**Étape 3 — Conclure.** 
L'égalité annoncée est exacte. L'affirmation est vraie.

> **Conclusion.** La réponse est « vrai ».`,
    r`**Étape 1 — Utiliser la formule générale.** 
Pour $x>0$ :
$$\lim_{n\to+\infty} n\left(x^{1/n}-1\right)=\ln x.$$
Ici $x=e^{-3}$.

**Étape 2 — Calculer.** 
On obtient :
$$\lim_{n\to+\infty} n\left((e^{-3})^{1/n}-1\right)=\ln(e^{-3})=-3.$$

**Étape 3 — Contrôler.** 
Comme $(e^{-3})^{1/n}=e^{-3/n}$, on a $e^{-3/n}-1\sim-\frac3n$, donc $n(e^{-3/n}-1)\to-3$. Le signe négatif est cohérent.

> **Conclusion.** La limite vaut $\boxed{-3}$.`,
    r`**Étape 1 — Se ramener à la limite fine.** 
On écrit :
$$\left(1+\frac3n\right)^{2n}=\left[\left(1+\frac3n\right)^n\right]^2.$$

**Étape 2 — Calculer la limite interne.** 
Avec $x=3$, la seconde limite fine donne :
$$\lim_{n\to+\infty}\left(1+\frac3n\right)^n=e^3.$$
Par continuité de $t\mapsto t^2$ :
$$\lim_{n\to+\infty}\left(1+\frac3n\right)^{2n}=\left(e^3\right)^2=e^6.$$

**Étape 3 — Conclure.** 
La limite est $e^6$, ce qui correspond à la proposition B. Les autres valeurs $e^3$, $e^2$ et $e^9$ ne conviennent pas.

> **Conclusion.** La bonne réponse est la proposition B : « $e^6$ ».`,
    r`**Étape 1 — Appliquer la formule.** 
Pour $x=-2$ :
$$\lim_{n\to+\infty}\left(1-\frac2n\right)^n=e^{-2}.$$

**Étape 2 — Justifier par le logarithme.** 
$$\ln\left(1-\frac2n\right)^n=n\ln\left(1-\frac2n\right)=(-2)\times\frac{\ln\left(1-\frac2n\right)}{-\frac2n}\longrightarrow-2.$$
L'exponentielle étant continue, le terme initial tend vers $e^{-2}$.

**Étape 3 — Conclure.** 
La limite demandée est $e^{-2}$, soit exp(-2).

> **Conclusion.** La limite est $e^{-2}$, soit exp(-2).`,
    r`**Étape 1 — Vérifier A et B.** 
- A : c'est la première limite fine démontrée dans le cours, valable pour tout $x>0$ : $n(x^{1/n}-1)\to\ln x$. A est vraie.
- B : c'est la seconde limite fine, valable pour tout réel $x$ : $(1+x/n)^n\to e^x$. B est vraie.

**Étape 2 — Éliminer C.** 
Considérons $x_n=1+\frac1n$. Alors $\left(1+\frac1n\right)^{1/n}=x_n^{1/n}$, et d'après l'équivalent $x_n^{1/n}-1\sim\frac{\ln x_n}{n}$. Donc :
$$n\left(\left(1+\frac1n\right)^{1/n}-1\right)\sim\ln\left(1+\frac1n\right)\longrightarrow0.$$
La limite est $0$, et non $1$. C est fausse.

**Étape 3 — Vérifier D.** 
$$\left(1+\frac1n\right)^{n+1}=\left(1+\frac1n\right)^n\times\left(1+\frac1n\right)\longrightarrow e\times1=e.$$
D est vraie.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Pour tout $x>0$, $\displaystyle\lim_{n\to+\infty} n\left(x^{1/n}-1\right)=\ln x$. », la proposition B : « Pour tout réel $x$, $\displaystyle\lim_{n\to+\infty}\left(1+\frac{x}{n}\right)^n=e^x$. » et la proposition D : « $\displaystyle\lim_{n\to+\infty}\left(1+\frac1n\right)^{n+1}=e$. ».`,
    r`**Étape 1 — Calculer $L$.** 
On a :
$$\left(1+\frac1n\right)^{3n}=\left[\left(1+\frac1n\right)^n\right]^3.$$
Comme $\left(1+\frac1n\right)^n\to e$, on obtient $L=e^3$.

**Étape 2 — Prendre le logarithme.** 
$$\ln L=\ln(e^3)=3.$$

**Étape 3 — Vérifier.** 
Directement, $\ln\left(1+\frac1n\right)^{3n}=3n\ln\left(1+\frac1n\right)\to3$, donc $\ln L=3$. Les deux méthodes concordent.

> **Conclusion.** On a $\ln L=\boxed{3}$.`,
    r`**Étape 1 — Écrire $x^{1/n}$ avec l'exponentielle.** 
Pour $x>0$ :
$$x^{1/n}=e^{\frac{\ln x}{n}}.$$
Posons $u=\frac{\ln x}{n}$. Lorsque $n\to+\infty$, $u\to0$.

**Étape 2 — Utiliser l'équivalent de $e^u-1$.** 
On sait que $e^u-1\sim u$ quand $u\to0$. Donc :
$$x^{1/n}-1=e^u-1\sim u=\frac{\ln x}{n}.$$
Ainsi $x^{1/n}-1$ est équivalent à $\dfrac{\ln x}{n}$.

**Étape 3 — Conclure.** 
C'est la proposition A. Les propositions B, C et D ne correspondent pas au comportement asymptotique correct.

> **Conclusion.** La bonne réponse est la proposition A : « $\dfrac{\ln x}{n}$ ».`,
    r`**Étape 1 — Mettre sous forme exponentielle.** 
Pour $n$ assez grand, $1+\frac2n>0$, donc :
$$\left(1+\frac2n\right)^{1/n}=\exp\left(\frac{1}{n}\ln\left(1+\frac2n\right)\right).$$

**Étape 2 — Donner un équivalent de l'exposant.** 
Comme $\ln(1+u)\sim u$ en $0$ et $\frac2n\to0$ :
$$\ln\left(1+\frac2n\right)\sim\frac2n,$$
d'où :
$$\frac1n\ln\left(1+\frac2n\right)\sim\frac{2}{n^2}\longrightarrow0.$$
Ainsi $\left(1+\frac2n\right)^{1/n}-1\sim\dfrac{2}{n^2}$.

**Étape 3 — Multiplier par $n$.** 
$$n\left(\left(1+\frac2n\right)^{1/n}-1\right)\sim n\times\frac{2}{n^2}=\frac2n\longrightarrow0.$$
La limite est donc $0$.

> **Conclusion.** La limite vaut $\boxed{0}$.`,
    r`**Étape 1 — Développer l'exposant.** 
Écrivons :
$$\left(1+\frac2n\right)^{1/n}=\exp\left(\frac1n\ln\left(1+\frac2n\right)\right).$$
Pour $n$ grand, $\ln\left(1+\frac2n\right)=\frac2n+O\left(\frac1{n^2}\right)$. Donc :
$$\frac1n\ln\left(1+\frac2n\right)=\frac{2}{n^2}+O\left(\frac1{n^3}\right).$$

**Étape 2 — Utiliser $e^u-1\sim u$.** 
Posons $u_n=\frac1n\ln\left(1+\frac2n\right)$. Alors $u_n\sim\frac{2}{n^2}$ et :
$$\left(1+\frac2n\right)^{1/n}-1=e^{u_n}-1\sim u_n\sim\frac{2}{n^2}.$$

**Étape 3 — Multiplier par $n^2$.** 
$$n^2\left(\left(1+\frac2n\right)^{1/n}-1\right)\longrightarrow2.$$
La proposition C est donc correcte.

> **Conclusion.** La bonne réponse est la proposition C : « $2$ ».`,
    r`**Étape 1 — Appliquer la seconde limite fine.** 
Pour tout réel $a$ :
$$\lim_{n\to+\infty}\left(1+\frac{a}{n}\right)^n=e^a.$$
L'hypothèse donne donc $e^a=e^{-4}$.

**Étape 2 — Identifier $a$.** 
La fonction exponentielle est strictement croissante sur $\mathbb{R}$, donc injective :
$$e^a=e^{-4}\iff a=-4.$$

**Étape 3 — Vérifier.** 
Pour $a=-4$, on obtient bien $\left(1-\frac4n\right)^n\to e^{-4}$. La valeur $a=-4$ est l'unique solution.

> **Conclusion.** On a $a=\boxed{-4}$.`,
    r`**Étape 1 — Vérifier A.** 
On écrit :
$$\left(1+\frac2n\right)^{n/2}=\left[\left(1+\frac2n\right)^n\right]^{1/2}.$$
Comme $\left(1+\frac2n\right)^n\to e^2$, on obtient $\left(e^2\right)^{1/2}=e$. A est vraie.

**Étape 2 — Vérifier B et C.** 
- B : avec $x=e^2>0$, la limite $n(x^{1/n}-1)\to\ln x$ donne $\ln(e^2)=2$. B est vraie.
- C : posons $x_n=\left(1+\frac1n\right)^n>0$. Alors $n(x_n^{1/n}-1)\sim\ln x_n=n\ln\left(1+\frac1n\right)\to1$. C est vraie.

**Étape 3 — Éliminer D.** 
En appliquant la formule avec $x=-3$ :
$$\lim_{n\to+\infty}\left(1-\frac3n\right)^n=e^{-3}\neq e^3.$$
D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $\displaystyle\lim_{n\to+\infty}\left(1+\frac2n\right)^{n/2}=e$. », la proposition B : « $\displaystyle\lim_{n\to+\infty} n\left((e^2)^{1/n}-1\right)=2$. » et la proposition C : « $\displaystyle\lim_{n\to+\infty} n\left(\left(\left(1+\frac1n\right)^n\right)^{1/n}-1\right)=1$. ».`,
    r`**Étape 1 — Développer le logarithme.** 
Pour $t=\frac1n$, le développement de $\ln(1+t)$ donne :
$$\ln\left(1+\frac1n\right)=\frac1n-\frac1{2n^2}+\frac1{3n^3}+O\left(\frac1{n^4}\right).$$
En multipliant par $n$ :
$$n\ln\left(1+\frac1n\right)=1-\frac1{2n}+\frac1{3n^2}+O\left(\frac1{n^3}\right).$$

**Étape 2 — Développer l'exponentielle.** 
Ainsi :
$$\left(1+\frac1n\right)^n=\exp\left(1-\frac1{2n}+O\left(\frac1{n^2}\right)\right)=e\left(1-\frac1{2n}+O\left(\frac1{n^2}\right)\right).$$
Donc :
$$\left(1+\frac1n\right)^n-e=e\left(-\frac1{2n}+O\left(\frac1{n^2}\right)\right).$$

**Étape 3 — Multiplier par $n$ et conclure.** 
$$n\left(\left(1+\frac1n\right)^n-e\right)=e\left(-\frac12+O\left(\frac1n\right)\right)\longrightarrow-\frac e2.$$
La proposition A est correcte.

> **Conclusion.** La bonne réponse est la proposition A : « $-\dfrac e2$ ».`,
    r`**Étape 1 — Développer $n\ln\left(1+\frac1n\right)$.** 
Comme ci-dessus :
$$n\ln\left(1+\frac1n\right)=1-\frac1{2n}+\frac1{3n^2}+O\left(\frac1{n^3}\right).$$
Donc :
$$n\ln\left(1+\frac1n\right)-1=-\frac1{2n}+\frac1{3n^2}+O\left(\frac1{n^3}\right).$$

**Étape 2 — Multiplier par $n$.** 
$$n\left(n\ln\left(1+\frac1n\right)-1\right)=-\frac12+\frac1{3n}+O\left(\frac1{n^2}\right).$$

**Étape 3 — Passer à la limite.** 
Les termes en $\frac1n$ et $\frac1{n^2}$ tendent vers $0$, donc la limite vaut $-\frac12=-0{,}5$.

> **Conclusion.** La limite vaut $\boxed{-0.5}$.`,
    r`**Étape 1 — Vérifier A.** 
Le développement établi précédemment donne :
$$\left(1+\frac1n\right)^n=e\left(1-\frac1{2n}+O\left(\frac1{n^2}\right)\right).$$
Ainsi $n\left(\left(1+\frac1n\right)^n-e\right)\to-\frac e2$. A est vraie.

**Étape 2 — Vérifier B.** 
On a :
$$\ln\left(\left(1+\frac1n\right)^{n^2}e^{-n}\right)=n^2\ln\left(1+\frac1n\right)-n.$$
Or $n^2\ln\left(1+\frac1n\right)=n-\frac12+\frac1{3n}+O\left(\frac1{n^2}\right)$. Donc le logarithme tend vers $-\frac12$, et l'expression tend vers $e^{-1/2}$. B est vraie.

**Étape 3 — Éliminer C et vérifier D.** 
- C est fausse : la limite de $n\left(\left(1+\frac1n\right)^n-e\right)$ vaut $-\frac e2$, et non $0$.
- D : pour $x>0$, $x^{1/n}-1\sim\frac{\ln x}{n}$, donc $n^2(x^{1/n}-1)\sim n\ln x\to+\infty$. D est vraie.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $\displaystyle\lim_{n\to+\infty} n\left(\left(1+\frac1n\right)^n-e\right)=-\dfrac e2$. », la proposition B : « $\displaystyle\lim_{n\to+\infty}\left(1+\frac1n\right)^{n^2}e^{-n}=e^{-1/2}$. » et la proposition D : « Pour tout $x>0$, $\displaystyle\lim_{n\to+\infty} n^2\left(x^{1/n}-1\right)=+\infty$. ».`,
    r`**Étape 1 — Prendre le logarithme de $L$.** 
On a :
$$\ln\left(\left(1+\frac1n\right)^{n^2}e^{-n}\right)=n^2\ln\left(1+\frac1n\right)-n.$$

**Étape 2 — Développer.** 
Or :
$$n^2\ln\left(1+\frac1n\right)=n^2\left(\frac1n-\frac1{2n^2}+\frac1{3n^3}+O\left(\frac1{n^4}\right)\right)=n-\frac12+\frac1{3n}+O\left(\frac1{n^2}\right).$$
Donc :
$$n^2\ln\left(1+\frac1n\right)-n=-\frac12+\frac1{3n}+O\left(\frac1{n^2}\right)\longrightarrow-\frac12.$$

**Étape 3 — Conclure.** 
Ainsi $\ln L=-\frac12$, et $L=e^{-1/2}$. On a bien $\ln L=-0{,}5$.

> **Conclusion.** On a $\ln L=\boxed{-0.5}$.`,
    r`**Étape 1 — Calculer chaque facteur.** 
D'une part :
$$\left(1+\frac3n\right)^{2n}=\left[\left(1+\frac3n\right)^n\right]^2\longrightarrow\left(e^3\right)^2=e^6.$$
D'autre part :
$$\left(1-\frac1n\right)^n\longrightarrow e^{-1}.$$

**Étape 2 — Multiplier les limites.** 
Les deux suites convergent, donc leur produit converge vers le produit des limites :
$$\left(1+\frac3n\right)^{2n}\left(1-\frac1n\right)^n\longrightarrow e^6\times e^{-1}=e^5.$$

**Étape 3 — Conclure.** 
La limite cherchée est $e^5$, c'est-à-dire exp(5).

> **Conclusion.** La limite est $e^5$, soit exp(5).`,
  ],
  "tle-logarithme-p10-s3": [
    r`**Étape 1 — Rappeler l'encadrement du cours.** 
Pour tout réel $x\ge0$, l'encadrement fin de $\ln(1+x)$ est :
$$x-\frac{x^2}{2}\le\ln(1+x)\le x-\frac{x^2}{2}+\frac{x^3}{3}.$$
Il s'obtient en intégrant deux fois l'inégalité $1-t\le\frac1{1+t}\le1-t+t^2$ sur $[0\,;\,x]$.

**Étape 2 — Éliminer les autres propositions.** 
- B inverse les deux bornes, ce qui est faux dès que $x>0$ puisque $\frac{x^3}{3}>0$.
- C donne $\ln(1+x)\ge x$ : c'est faux pour $x>0$, car $\ln(1+x)<x$.
- D affirme $\ln(1+x)\le x-\frac{x^2}{2}$ : pour $x>0$, le vrai encadrement donne au contraire $\ln(1+x)\ge x-\frac{x^2}{2}$.

**Étape 3 — Conclure.** 
La seule proposition correcte est la proposition A.

> **Conclusion.** La bonne réponse est la proposition A : « $x-\dfrac{x^2}{2}\le\ln(1+x)\le x-\dfrac{x^2}{2}+\dfrac{x^3}{3}$ ».`,
    r`**Étape 1 — Remplacer $x$ par $2$.** 
L'encadrement $1-\frac1x\le\ln x$ donne, pour $x=2$ :
$$1-\frac12\le\ln2.$$

**Étape 2 — Calculer la borne.** 
$$1-\frac12=\frac12=0{,}5.$$

**Étape 3 — Interpréter.** 
La borne inférieure vaut donc $0{,}5$, et l'encadrement s'écrit $0{,}5\le\ln2\le2-1=1$. On sait en effet que $\ln2\approx0{,}693$, bien compris entre $0{,}5$ et $1$.

> **Conclusion.** La borne inférieure vaut $\boxed{0.5}$.`,
    r`**Étape 1 — Rappeler la borne fine.** 
Pour $x\ge1$, le cours donne :
$$\ln x\le\frac12\left(x-\frac1x\right)=\frac{x^2-1}{2x}.$$
Cette inégalité est plus fine que $\ln x\le x-1$ loin de $1$.

**Étape 2 — Justifier cette borne.** 
Posons $g(x)=\ln x-\frac12\left(x-\frac1x\right)$. Alors :
$$g'(x)=\frac1x-\frac12\left(1+\frac1{x^2}\right)=-\frac{(x-1)^2}{2x^2}\le0.$$
La fonction $g$ est donc décroissante, avec $g(1)=0$. Pour $x\ge1$, on a $g(x)\le g(1)=0$, d'où l'inégalité.

**Étape 3 — Éliminer les autres propositions.** 
- A est fausse en $x=2$ : $\ln2\approx0{,}693>0{,}5$.
- C et D donnent des majorants négatifs ou trop petits sur $]1\,;\,+\infty[$.
La proposition B est correcte.

> **Conclusion.** La bonne réponse est la proposition B : « $\ln x\le\dfrac{x^2-1}{2x}$ ».`,
    r`**Étape 1 — Utiliser l'étude de $x\mapsto\ln x-x+1$.** 
Posons $h(x)=\ln x-x+1$ pour $x>0$. Sa dérivée vaut :
$$h'(x)=\frac1x-1=\frac{1-x}{x}.$$
Elle est positive sur $]0\,;\,1[$ et négative sur $]1\,;\,+\infty[$ : $h$ atteint donc son maximum en $x=1$.

**Étape 2 — Calculer le maximum.** 
$$h(1)=\ln1-1+1=0.$$
Ainsi $h(x)\le0$ pour tout $x>0$, c'est-à-dire $\ln x\le x-1$.

**Étape 3 — Étudier le cas d'égalité.** 
Comme $h$ est strictement croissante sur $]0\,;\,1[$ et strictement décroissante sur $]1\,;\,+\infty[$, on a $h(x)<0$ pour tout $x\neq1$. L'égalité $\ln x=x-1$ n'a donc lieu qu'en $x=1$. L'affirmation est vraie.

> **Conclusion.** La réponse est « vrai ».`,
    r`**Étape 1 — Appliquer la définition de $H_n$.** 
Pour $n=2$ :
$$H_2=1+\frac12.$$

**Étape 2 — Calculer.** 
$$H_2=\frac22+\frac12=\frac32=1{,}5.$$

**Étape 3 — Vérifier.** 
On a donc $H_2=1{,}5$. L'encadrement $\ln(2+1)\le H_2$ s'écrit $\ln3\le1{,}5$, ce qui est vrai puisque $\ln3\approx1{,}099$. De même $H_2\le1+\ln2\approx1{,}693$. Plus généralement, $H_n$ est la somme des inverses des entiers de $1$ à $n$, et la suite $(H_n)$ est strictement croissante ; ici le calcul direct donne la valeur exacte $H_2=\frac32$.

> **Conclusion.** On a $H_2=\boxed{1.5}$.`,
    r`**Étape 1 — Remplacer $x$ par $2$.** 
On cherche :
$$\frac12\left(2-\frac12\right).$$

**Étape 2 — Calculer.** 
$$2-\frac12=\frac32, \qquad \frac12\times\frac32=\frac34=0{,}75.$$

**Étape 3 — Interpréter.** 
Pour $x=2$, la borne fine vaut $0{,}75$. On a donc $\ln2\le0{,}75$, ce qui est cohérent avec $\ln2\approx0{,}693$. Cette borne $0{,}75$ est plus petite que la borne grossière $x-1=1$.

> **Conclusion.** La valeur demandée est $\boxed{0.75}$.`,
    r`**Étape 1 — Rappeler l'étude de la fonction $g$.** 
Posons $g(x)=\ln x-\frac12\left(x-\frac1x\right)$ pour $x>0$. On a :
$$g'(x)=\frac1x-\frac12\left(1+\frac1{x^2}\right)=-\frac{(x-1)^2}{2x^2}\le0.$$
La fonction $g$ est donc décroissante sur $]0\,;\,+\infty[$, et $g(1)=0$.

**Étape 2 — En déduire le signe pour $0<x\le1$.** 
Si $0<x\le1$, la décroissance de $g$ donne $g(x)\ge g(1)=0$. Ainsi :
$$\ln x-\frac12\left(x-\frac1x\right)\ge0,$$
c'est-à-dire $\ln x\ge\frac12\left(x-\frac1x\right)$.

**Étape 3 — Éliminer les autres propositions.** 
A est l'inégalité renversée, fausse pour $x<1$. C affirme $\ln x\ge x-1$, faux car $\ln x\le x-1$ avec inégalité stricte pour $x\neq1$. D est également fausse, la borne $1-\frac1x$ étant inférieure à $x-1$ sur $]0\,;\,1[$. La proposition B est correcte.

> **Conclusion.** La bonne réponse est la proposition B : « $\ln x\ge\dfrac12\left(x-\dfrac1x\right)$ ».`,
    r`**Étape 1 — Calculer $H_3$ exactement.** 
$$H_3=1+\frac12+\frac13.$$
En réduisant au dénominateur $6$ :
$$H_3=\frac66+\frac36+\frac26=\frac{11}{6}.$$

**Étape 2 — Donner la valeur décimale.** 
$$\frac{11}{6}=1{,}8333\ldots$$

**Étape 3 — Arrondir au centième.** 
La troisième décimale est un $3$, donc l'arrondi au centième est $1{,}83$. On vérifie que $H_3$ est bien compris entre $\ln4\approx1{,}386$ et $1+\ln3\approx2{,}099$.

> **Conclusion.** L'arrondi au centième de $H_3$ est $\boxed{1.83}$.`,
    r`**Étape 1 — Vérifier A.** 
L'encadrement classique $1-\frac1x\le\ln x\le x-1$ est valable pour tout $x>0$, avec égalité en $x=1$ seulement. A est vraie.

**Étape 2 — Vérifier B et éliminer C.** 
- B : l'encadrement fin du cours pour $x\ge0$ donne $x-\frac{x^2}{2}\le\ln(1+x)$ (la borne inférieure). B est vraie.
- C est fausse : pour $x\ge1$, l'inégalité fine est renversée, $\ln x\le\frac{x^2-1}{2x}$. Par exemple en $x=2$, $\ln2\approx0{,}693<\frac34=0{,}75$.

**Étape 3 — Vérifier D.** 
En appliquant $1-\frac1u\le\ln u\le u-1$ à $u=\frac{k+1}{k}$, on obtient $\frac1{k+1}\le\ln\frac{k+1}{k}$. En sommant de $k=1$ à $n$ :
$$\sum_{k=1}^n\frac1{k+1}\le\sum_{k=1}^n\ln\frac{k+1}{k}=\ln(n+1).$$
Le membre de gauche vaut $H_n-1+\frac1{n+1}$, et l'inégalité donne bien $\ln(n+1)\le H_n$. D est vraie.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Pour tout $x>0$, $1-\dfrac1x\le\ln x\le x-1$. », la proposition B : « Pour tout $x\ge0$, $x-\dfrac{x^2}{2}\le\ln(1+x)$. » et la proposition D : « Pour tout entier $n\ge1$, $\ln(n+1)\le H_n$. ».`,
    r`**Étape 1 — Poser une fonction auxiliaire.** 
L'équation $\ln x=x-1$ équivaut à $h(x)=0$ où :
$$h(x)=\ln x-x+1.$$
On a vu que $h'(x)=\frac{1-x}{x}$, positive sur $]0\,;\,1[$ et négative sur $]1\,;\,+\infty[$.

**Étape 2 — Déterminer le maximum.** 
La fonction $h$ atteint donc son maximum en $x=1$, avec :
$$h(1)=\ln1-1+1=0.$$
Comme ce maximum vaut $0$ et qu'il est atteint uniquement en $x=1$, on a $h(x)<0$ pour tout $x\neq1$.

**Étape 3 — Conclure.** 
La seule solution de $h(x)=0$ dans $]0\,;\,+\infty[$ est $x=1$.

> **Conclusion.** L'unique solution est $x=\boxed{1}$.`,
    r`**Étape 1 — Encadrer $\ln(1+x)$ pour $x\ge0$.** 
Le cours donne :
$$x-\frac{x^2}{2}\le\ln(1+x)\le x-\frac{x^2}{2}+\frac{x^3}{3}.$$
En divisant par $x>0$ :
$$1-\frac x2\le\frac{\ln(1+x)}{x}\le1-\frac x2+\frac{x^2}{3}.$$

**Étape 2 — Passer à la limite.** 
Quand $x\to0^+$, les deux bornes tendent vers $1$. D'après le théorème des gendarmes :
$$\lim_{x\to0^+}\frac{\ln(1+x)}{x}=1.$$

**Étape 3 — Conclure.** 
La limite vaut $1$, ce qui correspond à la proposition C. C'est aussi le taux d'accroissement de $t\mapsto\ln(1+t)$ en $0$, égal à sa dérivée en $0$.

> **Conclusion.** La bonne réponse est la proposition C : « $1$ ».`,
    r`**Étape 1 — Utiliser la borne inférieure.** 
Pour $x\ge0$ :
$$\ln(1+x)\ge x-\frac{x^2}{2}.$$
En retranchant $x$ :
$$\ln(1+x)-x\ge-\frac{x^2}{2}.$$
Comme $x>0$, en divisant par $x^2$ :
$$\frac{\ln(1+x)-x}{x^2}\ge-\frac12.$$

**Étape 2 — Utiliser la borne supérieure.** 
De même :
$$\ln(1+x)\le x-\frac{x^2}{2}+\frac{x^3}{3},$$
d'où, en divisant par $x^2$ :
$$\frac{\ln(1+x)-x}{x^2}\le-\frac12+\frac x3.$$

**Étape 3 — Appliquer le théorème des gendarmes.** 
Quand $x\to0^+$, $-\frac12+\frac x3\to-\frac12$. Le quotient est donc encadré par deux quantités qui tendent vers $-\frac12$, d'où :
$$\lim_{x\to0^+}\frac{\ln(1+x)-x}{x^2}=-\frac12=-0{,}5.$$

> **Conclusion.** La limite vaut $\boxed{-0.5}$.`,
    r`**Étape 1 — Montrer que $(u_n)$ est décroissante.** 
On a :
$$u_{n+1}-u_n=H_{n+1}-\ln(n+1)-H_n+\ln n=\frac1{n+1}-\ln\frac{n+1}{n}.$$
Or l'inégalité $\ln(1+t)\ge\frac{t}{1+t}$ appliquée à $t=\frac1n$ donne $\ln\frac{n+1}{n}\ge\frac1{n+1}$. Donc $u_{n+1}-u_n\le0$ : la suite est décroissante.

**Étape 2 — Montrer qu'elle est minorée.** 
D'après l'encadrement de $H_n$ :
$$H_n\ge\ln(n+1),$$
donc $u_n=H_n-\ln n\ge\ln(n+1)-\ln n=\ln\left(1+\frac1n\right)>0$. La suite est minorée par $0$.

**Étape 3 — Conclure.** 
Décroissante et minorée, $(u_n)$ converge vers un réel $\gamma\ge0$. De plus $u_n\le u_1=1$, donc $\gamma\in[0\,;\,1]$. C'est la constante d'Euler-Mascheroni. La proposition C est correcte.

> **Conclusion.** La bonne réponse est la proposition C : « elle converge vers un réel $\gamma\in[0\,;\,1]$, la constante d'Euler-Mascheroni ».`,
    r`**Étape 1 — Calculer les premiers termes.** 
On a $H_1=1<2$, $H_2=1+\frac12=1{,}5<2$, puis :
$$H_3=1+\frac12+\frac13=\frac{11}{6}\approx1{,}833<2.$$
En revanche :
$$H_4=H_3+\frac14=\frac{11}{6}+\frac14=\frac{22}{12}+\frac3{12}=\frac{25}{12}\approx2{,}083>2.$$

**Étape 2 — Utiliser la croissance de $H_n$.** 
La suite $(H_n)$ est strictement croissante, car $H_{n+1}-H_n=\frac1{n+1}>0$. Donc pour tout $n\ge4$, $H_n\ge H_4>2$, tandis que $H_1,H_2,H_3<2$.

**Étape 3 — Conclure.** 
Le plus petit entier $n$ tel que $H_n>2$ est donc $n=4$.

> **Conclusion.** Le plus petit entier convenable est $\boxed{4}$.`,
    r`**Étape 1 — Vérifier A.** 
L'encadrement $\ln(n+1)\le H_n\le1+\ln n$ donne, en divisant par $\ln n$ (strictement positif pour $n\ge2$) :
$$\frac{\ln(n+1)}{\ln n}\le\frac{H_n}{\ln n}\le1+\frac1{\ln n}.$$
Or $\frac{\ln(n+1)}{\ln n}=1+\frac{\ln(1+1/n)}{\ln n}\to1$. Donc $H_n/\ln n\to1$, c'est-à-dire $H_n\sim\ln n$. A est vraie.

**Étape 2 — Vérifier B et C.** 
- B : on a déjà établi $u_{n+1}-u_n=\frac1{n+1}-\ln\left(1+\frac1n\right)\le0$. B est vraie.
- C : $u_n=H_n-\ln n\ge\ln(n+1)-\ln n=\ln(1+1/n)>0$. C est vraie.

**Étape 3 — Éliminer D.** 
Comme $H_n\ge\ln(n+1)$ et que $\ln(n+1)\to+\infty$, la suite $(H_n)$ diverge vers $+\infty$ ; elle ne converge pas. D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $H_n\sim\ln n$ quand $n\to+\infty$. », la proposition B : « La suite $u_n=H_n-\ln n$ est décroissante. » et la proposition C : « Pour tout $n\ge1$, $u_n=H_n-\ln n>0$. ».`,
    r`**Étape 1 — Étudier la fonction $g$.** 
Posons $g(x)=\ln x-\frac{x^2-1}{2x}=\ln x-\frac12\left(x-\frac1x\right)$ pour $x>0$. On calcule :
$$g'(x)=\frac1x-\frac12\left(1+\frac1{x^2}\right)=\frac{2x-x^2-1}{2x^2}=-\frac{(x-1)^2}{2x^2}\le0.$$
La fonction $g$ est donc décroissante sur $]0\,;\,+\infty[$ et $g(1)=0$.

**Étape 2 — Discuter suivant la position de $x$ par rapport à $1$.** 
- Si $x\ge1$, la décroissance donne $g(x)\le g(1)=0$, c'est-à-dire $\ln x\le\frac{x^2-1}{2x}$.
- Si $0<x\le1$, on a $g(x)\ge g(1)=0$, donc l'inégalité est renversée : $\ln x\ge\frac{x^2-1}{2x}$.

**Étape 3 — Conclure.** 
L'inégalité demandée est donc vraie exactement pour $x\ge1$. La proposition A est correcte.

> **Conclusion.** La bonne réponse est la proposition A : « $x\ge1$ ».`,
    r`**Étape 1 — Exprimer la différence.** 
On a :
$$u_n-u_{n+1}=(H_n-\ln n)-(H_{n+1}-\ln(n+1))=\ln\frac{n+1}{n}-\frac1{n+1}.$$
Donc :
$$u_n-u_{n+1}=\ln\left(1+\frac1n\right)-\frac1{n+1}.$$

**Étape 2 — Développer asymptotiquement.** 
Quand $n\to+\infty$ :
$$\ln\left(1+\frac1n\right)=\frac1n-\frac1{2n^2}+\frac1{3n^3}+O\left(\frac1{n^4}\right),$$
et :
$$\frac1{n+1}=\frac1n\times\frac1{1+\frac1n}=\frac1n-\frac1{n^2}+\frac1{n^3}+O\left(\frac1{n^4}\right).$$
Par différence :
$$u_n-u_{n+1}=\frac1{2n^2}-\frac2{3n^3}+O\left(\frac1{n^4}\right).$$

**Étape 3 — Multiplier par $n^2$.** 
$$n^2(u_n-u_{n+1})=\frac12-\frac2{3n}+O\left(\frac1{n^2}\right)\longrightarrow\frac12=0{,}5.$$

> **Conclusion.** La limite vaut $\boxed{0.5}$.`,
    r`**Étape 1 — Vérifier A.** 
Pour $x\ge1$, l'étude de $g(x)=\ln x-\frac{x^2-1}{2x}$ montre que $g'(x)=-\frac{(x-1)^2}{2x^2}\le0$. Donc $g(x)\le g(1)=0$, soit $\ln x\le\frac{x^2-1}{2x}$. A est vraie.

**Étape 2 — Vérifier B.** 
Pour $0<x\le1$, la décroissance de $g$ sur $]0\,;\,1]$ donne cette fois $g(x)\ge g(1)=0$. Ainsi $\ln x\ge\frac{x^2-1}{2x}$. B est vraie.

**Étape 3 — Éliminer C et vérifier D.** 
- C est fausse : $g'(x)=-\frac{(x-1)^2}{2x^2}\le0$, donc $g$ est décroissante, et non croissante, sur son domaine.
- D : l'égalité $g(x)=0$ signifie $\ln x=\frac{x^2-1}{2x}$. Comme $g' \le0$ avec $g'$ nul seulement en $1$, la fonction $g$ est strictement décroissante et ne s'annule qu'en $x=1$. D est vraie.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Pour tout $x\ge1$, $\ln x\le\dfrac{x^2-1}{2x}$. », la proposition B : « Pour tout $x\in]0\,;\,1]$, $\ln x\ge\dfrac{x^2-1}{2x}$. » et la proposition D : « Pour tout $x>0$, l'égalité $\ln x=\dfrac{x^2-1}{2x}$ a lieu si et seulement si $x=1$. ».`,
    r`**Étape 1 — Utiliser le développement de $\ln(1+x)$.** 
Pour $x>0$ assez petit, le développement de Taylor-Young de $\ln(1+x)$ en $0$ donne :
$$\ln(1+x)=x-\frac{x^2}{2}+\frac{x^3}{3}-\frac{x^4}{4}+o(x^4).$$

**Étape 2 — Retrancher le polynôme.** 
On en déduit :
$$\ln(1+x)-\left(x-\frac{x^2}{2}+\frac{x^3}{3}\right)=-\frac{x^4}{4}+o(x^4).$$

**Étape 3 — Diviser par $x^4$.** 
Pour $x>0$ :
$$\frac{\ln(1+x)-\left(x-\frac{x^2}{2}+\frac{x^3}{3}\right)}{x^4}=-\frac14+o(1)\longrightarrow-\frac14=-0{,}25.$$

> **Conclusion.** La limite vaut $\boxed{-0.25}$.`,
    r`**Étape 1 — Développer les deux termes en $h=x-1$.** 
Posons $h=x-1$, de sorte que $x=1+h$ et $h\to0$. D'une part :
$$\ln(1+h)=h-\frac{h^2}{2}+\frac{h^3}{3}+O(h^4).$$
D'autre part :
$$\frac{x^2-1}{2x}=\frac12\left((1+h)-\frac1{1+h}\right).$$
Or $\frac1{1+h}=1-h+h^2-h^3+O(h^4)$, donc :
$$\frac12\left((1+h)-\frac1{1+h}\right)=\frac12\left(2h-h^2+h^3+O(h^4)\right)=h-\frac{h^2}{2}+\frac{h^3}{2}+O(h^4).$$

**Étape 2 — Former $g(1+h)$.** 
En soustrayant :
$$g(1+h)=\left(h-\frac{h^2}{2}+\frac{h^3}{3}\right)-\left(h-\frac{h^2}{2}+\frac{h^3}{2}\right)+O(h^4)=-\frac{h^3}{6}+O(h^4).$$

**Étape 3 — Diviser par $h^3$ et conclure.** 
Pour $h\neq0$ :
$$\frac{g(1+h)}{h^3}=-\frac16+O(h)\longrightarrow-\frac16.$$
La limite vaut donc $-\frac16$, soit -1/6.

> **Conclusion.** La limite vaut $-\dfrac16$, c'est-à-dire -1/6.`,
  ],
  "tle-logarithme-p10-s4": [
    r`**Étape 1 — Écrire $x^x$ avec l'exponentielle.** 
Pour $x>0$ :
$$x^x=e^{x\ln x}.$$
La fonction $x\mapsto\ln x$ est dérivable sur $]0\,;\,+\infty[$, donc $x^x$ l'est aussi.

**Étape 2 — Dériver la composée.** 
En posant $u(x)=x\ln x$, on a $u'(x)=\ln x+x\times\frac1x=\ln x+1$. Donc :
$$(x^x)'=e^{x\ln x}\times u'(x)=x^x(\ln x+1).$$

**Étape 3 — Éliminer les autres propositions.** 
- A oublie la dérivée de l'exposant $x$, qui apporte le terme $+1$.
- C est le résultat d'une application erronée de la formule $(x^n)'=nx^{n-1}$ avec un exposant variable.
- D ajoute un terme $\frac1x$ qui n'apparaît pas dans la dérivée de $x\ln x$.
La proposition B est correcte.

> **Conclusion.** La bonne réponse est la proposition B : « $x^x(\ln x+1)$ ».`,
    r`**Étape 1 — Calculer $u'$.** 
On a $u(x)=x^2+1$, donc :
$$u'(x)=2x.$$
Pour tout $x$, $u(x)\ge1>0$, donc $\ln u$ est bien défini et dérivable.

**Étape 2 — Former la dérivée logarithmique.** 
$$\frac{u'(x)}{u(x)}=\frac{2x}{x^2+1}.$$

**Étape 3 — Évaluer en $x=1$.** 
$$\frac{u'(1)}{u(1)}=\frac{2\times1}{1^2+1}=\frac22=1.$$
On vérifie que $u(1)=2>0$, donc le quotient est bien défini. La dérivée logarithmique mesure ici la variation relative de $u$ au voisinage de $1$.

> **Conclusion.** La dérivée logarithmique en $1$ vaut $\boxed{1}$.`,
    r`**Étape 1 — Passer à l'exponentielle.** 
Pour $x>0$ :
$$f(x)=x^{3x}=e^{3x\ln x}.$$

**Étape 2 — Dériver.** 
La dérivée de l'exposant $3x\ln x$ est :
$$3\ln x+3x\times\frac1x=3(\ln x+1).$$
Ainsi :
$$f'(x)=e^{3x\ln x}\times3(\ln x+1)=3x^{3x}(\ln x+1).$$

**Étape 3 — Conclure.** 
La dérivée de $f$ sur $]0\,;\,+\infty[$ est donc :
$$f'(x)=3x^{3x}(\ln x+1).$$
On vérifie la cohérence avec la formule générale $(u^v)'=u^v(v'\ln u+v\frac{u'}u)$ pour $u(x)=v(x)=x$, qui donne $x^x(\ln x+1)$ lorsque les deux exposants coïncident, et ici le facteur $3$ provient de l'exposant $3x$.

> **Conclusion.** La dérivée est $\boxed{3x^{3x}(\ln x+1)}$, soit $3*x^(3*x)*(ln(x)+1)$.`,
    r`**Étape 1 — Calculer la dérivée logarithmique.** 
Pour $u(x)=x^3>0$ sur $]0\,;\,+\infty[$ :
$$\frac{u'(x)}{u(x)}=\frac{3x^2}{x^3}=\frac3x.$$
On peut aussi écrire $\frac{u'}u=(\ln u)'=(\ln x^3)'=(3\ln x)'=\frac3x$.

**Étape 2 — Évaluer en $x=1$.** 
$$\frac{u'(1)}{u(1)}=\frac31=3.$$

**Étape 3 — Vérifier.** 
On a $u(1)=1$ et $u'(1)=3\times1^2=3$, donc le quotient vaut bien $3$. Le résultat est cohérent avec la formule $u'/u$ pour $u(x)=x^3$.

> **Conclusion.** La dérivée logarithmique en $1$ vaut $\boxed{3}$.`,
    r`**Étape 1 — Dériver $\ln u$.** 
Soit $u>0$ dérivable sur un intervalle $I$. La fonction $\ln u$ est définie et dérivable sur $I$, et pour tout $x\in I$ :
$$(\ln u)'(x)=\frac{u'(x)}{u(x)}.$$
En effet, la dérivée de $\ln$ est l'inverse et on applique la formule de composition.

**Étape 2 — Interpréter.** 
La dérivée logarithmique de $u$ est donc exactement $\frac{u'}{u}$. Elle mesure la variation relative de $u$ et intervient dans la formule de dérivation de $u^v$.

**Étape 3 — Conclure.** 
L'égalité annoncée est la définition même de la dérivée logarithmique. L'affirmation est vraie.

> **Conclusion.** La réponse est « vrai ».`,
    r`**Étape 1 — Écrire $f$ avec l'exponentielle.** 
Pour $x>1$, $\ln x>0$ et :
$$f(x)=(\ln x)^x=e^{x\ln(\ln x)}.$$

**Étape 2 — Calculer la dérivée.** 
La dérivée de l'exposant $x\ln(\ln x)$ vaut :
$$\ln(\ln x)+x\times\frac{1}{\ln x}\times\frac1x=\ln(\ln x)+\frac1{\ln x}.$$
Donc :
$$f'(x)=(\ln x)^x\left(\ln(\ln x)+\frac1{\ln x}\right).$$

**Étape 3 — Évaluer en $x=e$.** 
On a $\ln e=1$, $\ln(\ln e)=\ln1=0$ et $\frac1{\ln e}=1$. Ainsi $f(e)=1^e=1$ et :
$$f'(e)=1\times(0+1)=1.$$

> **Conclusion.** On a $f'(e)=\boxed{1}$.`,
    r`**Étape 1 — Écrire $f(x)=e^{x^2\ln x}$.** 
Pour $x>0$ :
$$f(x)=x^{x^2}=e^{x^2\ln x}.$$

**Étape 2 — Dériver l'exposant.** 
Posons $h(x)=x^2\ln x$. Alors :
$$h'(x)=2x\ln x+x^2\times\frac1x=2x\ln x+x.$$
Donc :
$$f'(x)=e^{x^2\ln x}\times h'(x)=x^{x^2}\left(2x\ln x+x\right).$$

**Étape 3 — Éliminer les autres propositions.** 
- A utilise $\frac1x$ à la place de $x$, ce qui correspondrait à un exposant $x$.
- B oublie la dérivée de $x^2$, c'est-à-dire le terme $x$.
- D utilise $x^2\ln x$ au lieu de $2x\ln x$, confusion entre $v$ et $v'$.
La proposition C est correcte.

> **Conclusion.** La bonne réponse est la proposition C : « $x^{x^2}\left(2x\ln x+x\right)$ ».`,
    r`**Étape 1 — Mettre sous forme exponentielle.** 
Pour $x>-1$ :
$$f(x)=(1+x)^x=e^{x\ln(1+x)}.$$

**Étape 2 — Dériver.** 
La dérivée de l'exposant $x\ln(1+x)$ est :
$$\ln(1+x)+x\times\frac1{1+x}=\ln(1+x)+\frac{x}{1+x}.$$
En multipliant par $e^{x\ln(1+x)}=(1+x)^x$, on obtient :
$$f'(x)=(1+x)^x\left(\ln(1+x)+\frac{x}{1+x}\right).$$

**Étape 3 — Conclure.** 
Cette formule est valable sur $]-1\,;\,+\infty[$ et coïncide avec la formule générale $(u^v)'=u^v\left(v'\ln u+v\frac{u'}u\right)$ pour $u(x)=1+x$ et $v(x)=x$.

> **Conclusion.** La dérivée est $\boxed{(1+x)^x\left(\ln(1+x)+\frac{x}{1+x}\right)}$, soit $(1+x)^x*(ln(1+x)+x/(1+x))$.`,
    r`**Étape 1 — Calculer la dérivée logarithmique.** 
Pour $u(x)=x^x=e^{x\ln x}$ :
$$\frac{u'(x)}{u(x)}=(\ln u)'(x)=(x\ln x)'=\ln x+x\times\frac1x=\ln x+1.$$
On retrouve bien $u'(x)=x^x(\ln x+1)$.

**Étape 2 — Évaluer en $x=e$.** 
$$\frac{u'(e)}{u(e)}=\ln e+1=1+1=2.$$

**Étape 3 — Vérifier.** 
On a $u(e)=e^e$, donc $u'(e)=e^e\times2$, et le quotient par $u(e)$ redonne bien $2$. Le résultat est cohérent.

> **Conclusion.** La dérivée logarithmique en $e$ vaut $\boxed{2}$.`,
    r`**Étape 1 — Vérifier A.** 
Si $u>0$ est dérivable, alors $\ln u$ est dérivable et $(\ln u)'=\frac{u'}{u}$ par composition. C'est la définition de la dérivée logarithmique de $u$. A est vraie.

**Étape 2 — Vérifier B et éliminer C.** 
- B : en écrivant $u^v=e^{v\ln u}$ :
$$(u^v)'=e^{v\ln u}\left(v'\ln u+v\frac{u'}{u}\right)=u^v\left(v'\ln u+v\frac{u'}{u}\right).$$
B est vraie.
- C est fausse : la dérivée de $x^x$ est $x^x(\ln x+1)$, et non $x^x\ln x$.

**Étape 3 — Vérifier D.** 
Pour $f(x)=x^{\ln x}=e^{(\ln x)^2}$ :
$$f'(x)=e^{(\ln x)^2}\times2\ln x\times\frac1x=2x^{\ln x}\frac{\ln x}{x}=\frac{2x^{\ln x}\ln x}{x}.$$
D est vraie.

> **Conclusion.** Les bonnes réponses sont la proposition A : « La dérivée logarithmique de $u$ est la dérivée de $\ln u$. », la proposition B : « Si $u$ et $v$ sont dérivables avec $u>0$, alors $(u^v)'=u^v\left(v'\ln u+v\dfrac{u'}{u}\right)$. » et la proposition D : « Pour tout $x>0$, $(x^{\ln x})'=\dfrac{2x^{\ln x}\ln x}{x}$. ».`,
    r`**Étape 1 — Calculer la dérivée.** 
Pour $x>0$ :
$$f(x)=x^{\ln x}=e^{(\ln x)^2}.$$
En dérivant :
$$f'(x)=e^{(\ln x)^2}\times2\ln x\times\frac1x=\frac{2x^{\ln x}\ln x}{x}.$$

**Étape 2 — Étudier le signe.** 
Le facteur $2x^{\ln x}/x$ est strictement positif, donc $f'(x)$ a le signe de $\ln x$. Ainsi :
- $f'(x)<0$ pour $0<x<1$ ;
- $f'(x)>0$ pour $x>1$ ;
- $f'(1)=0$.

**Étape 3 — Conclure.** 
La fonction $f$ est donc strictement décroissante sur $]0\,;\,1]$, puis strictement croissante sur $[1\,;\,+\infty[$. La proposition A est correcte.

> **Conclusion.** La bonne réponse est la proposition A : « $]0\,;\,1]$ ».`,
    r`**Étape 1 — Utiliser la dérivée de $x^x$.** 
On a :
$$f'(x)=x^x(\ln x+1).$$

**Étape 2 — Évaluer en $x=1$.** 
$$f'(1)=1^1(\ln1+1)=1\times(0+1)=1.$$

**Étape 3 — Vérifier par la dérivée logarithmique.** 
Pour $f(x)=x^x$, $\frac{f'(x)}{f(x)}=\ln x+1$, donc $f'(1)=f(1)(\ln1+1)=1\times1=1$. Les deux méthodes concordent et donnent la même valeur. On peut aussi vérifier que $f$ est dérivable en $1$ et que le coefficient directeur de la tangente en ce point vaut $1$.

> **Conclusion.** On a $f'(1)=\boxed{1}$.`,
    r`**Étape 1 — Écrire $f$ comme une exponentielle.** 
Pour $x>0$ :
$$f(x)=x^{2\ln x}=e^{2(\ln x)^2}.$$

**Étape 2 — Dériver la composée.** 
La dérivée de $2(\ln x)^2$ est :
$$2\times2\ln x\times\frac1x=\frac{4\ln x}{x}.$$
Donc :
$$f'(x)=e^{2(\ln x)^2}\times\frac{4\ln x}{x}=x^{2\ln x}\times\frac{4\ln x}{x}.$$

**Étape 3 — Conclure.** 
Ainsi :
$$f'(x)=\frac{4x^{2\ln x}\ln x}{x}.$$

> **Conclusion.** La dérivée est $\boxed{\frac{4x^{2\ln x}\ln x}{x}}$, soit $4*x^(2*ln(x))*ln(x)/x$.`,
    r`**Étape 1 — Dériver deux fois $x^x$.** 
On a $f(x)=x^x$ et :
$$f'(x)=x^x(\ln x+1).$$
En dérivant ce produit :
$$f''(x)=x^x(\ln x+1)^2+x^x\times\frac1x=x^x\left((\ln x+1)^2+\frac1x\right).$$

**Étape 2 — Évaluer en $x=1$.** 
$$f''(1)=1^1\left((\ln1+1)^2+\frac11\right)=1\times(1+1)=2.$$
En effet $f(1)=1$ et $f'(1)=1$.

**Étape 3 — Vérifier.** 
La formule donne bien $f''(1)=2$, résultat cohérent avec le développement de $x^x$ au voisinage de $1$.

> **Conclusion.** On a $f''(1)=\boxed{2}$.`,
    r`**Étape 1 — Étudier les variations de $x^x$.** 
Pour $x>0$, $x^x=e^{x\ln x}$, donc :
$$(x^x)'=x^x(\ln x+1).$$
Le signe est celui de $\ln x+1$ : négatif si $0<x<e^{-1}$, positif si $x>e^{-1}$. La fonction décroît donc sur $]0\,;\,1/e]$ et croît sur $[1/e\,;\,+\infty[$. A et B sont vraies.

**Étape 2 — En déduire le minimum.** 
Le minimum est atteint en $x=e^{-1}$ et vaut :
$$\left(e^{-1}\right)^{e^{-1}}=e^{-1/e}.$$
Ainsi $x^x\ge e^{-1/e}$ pour tout $x>0$. C est vraie.

**Étape 3 — Éliminer D.** 
On a $x^x=e^{x\ln x}$. Or $\lim_{x\to0^+}x\ln x=0$ (croissances comparées), donc :
$$\lim_{x\to0^+}x^x=e^0=1\neq0.$$
D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « La fonction $x\mapsto x^x$ est strictement décroissante sur $]0\,;\,1/e]$. », la proposition B : « La fonction $x\mapsto x^x$ admet un minimum en $x=\dfrac1e$. » et la proposition C : « Pour tout $x>0$, $x^x\ge e^{-1/e}$. ».`,
    r`**Étape 1 — Développer le logarithme.** 
Pour $x>0$ petit :
$$\ln(1+x)=x-\frac{x^2}{2}+\frac{x^3}{3}+O(x^4).$$
Donc :
$$\frac{\ln(1+x)}{x}=1-\frac x2+\frac{x^2}{3}+O(x^3).$$

**Étape 2 — Développer l'exponentielle.** 
Comme $(1+x)^{1/x}=e^{\frac{\ln(1+x)}{x}}$ :
$$(1+x)^{1/x}=e\times\exp\left(-\frac x2+O(x^2)\right)=e\left(1-\frac x2+O(x^2)\right).$$
Ainsi :
$$(1+x)^{1/x}-e=-\frac e2x+O(x^2).$$

**Étape 3 — Diviser par $x$ et conclure.** 
$$\frac{(1+x)^{1/x}-e}{x}=-\frac e2+O(x)\longrightarrow-\frac e2.$$
La proposition A est correcte.

> **Conclusion.** La bonne réponse est la proposition A : « $-\dfrac e2$ ».`,
    r`**Étape 1 — Poser $g(x)=x^x$.** 
On a $g(x)=e^{x\ln x}$ et :
$$g'(x)=x^x(\ln x+1).$$
Donc $g(1)=1$ et $g'(1)=1$.

**Étape 2 — Dériver $f(x)=x^{g(x)}$.** 
Pour $x>0$ :
$$f(x)=x^{x^x}=e^{g(x)\ln x}.$$
Ainsi :
$$f'(x)=e^{g(x)\ln x}\left(g'(x)\ln x+g(x)\times\frac1x\right)=f(x)\left(g'(x)\ln x+\frac{g(x)}{x}\right).$$

**Étape 3 — Évaluer en $x=1$.** 
$$f(1)=1^{1^1}=1, \qquad f'(1)=1\times\left(g'(1)\ln1+\frac{g(1)}1\right)=1\times(0+1)=1.$$

> **Conclusion.** On a $f'(1)=\boxed{1}$.`,
    r`**Étape 1 — Vérifier A et B.** 
- A : $x^{\ln x}=e^{(\ln x)^2}$, donc sa dérivée est $e^{(\ln x)^2}\times\frac{2\ln x}{x}=\frac{2x^{\ln x}\ln x}{x}$. A est vraie.
- B : $(\ln x)^x=e^{x\ln(\ln x)}$. La dérivée de $x\ln(\ln x)$ est $\ln(\ln x)+x\times\frac1{\ln x}\times\frac1x=\ln(\ln x)+\frac1{\ln x}$. Donc la dérivée est $(\ln x)^x\left(\ln(\ln x)+\frac1{\ln x}\right)$. B est vraie.

**Étape 2 — Vérifier C.** 
Pour $x>0$, $x^x=e^{x\ln x}$. Or $\lim_{x\to0^+}x\ln x=0$ par croissances comparées. Par continuité de l'exponentielle :
$$\lim_{x\to0^+}x^x=e^0=1.$$
C est vraie.

**Étape 3 — Éliminer D.** 
Quand $x\to+\infty$, $\frac{\ln(1+x)}{x}\to0$, donc :
$$\lim_{x\to+\infty}(1+x)^{1/x}=\lim_{x\to+\infty}e^{\frac{\ln(1+x)}{x}}=e^0=1.$$
La limite vaut $1$, et non $e$. D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Pour tout $x>0$, la dérivée de $x^{\ln x}$ est $\dfrac{2x^{\ln x}\ln x}{x}$. », la proposition B : « Pour tout $x>1$, la dérivée de $(\ln x)^x$ est $(\ln x)^x\left(\ln(\ln x)+\dfrac1{\ln x}\right)$. » et la proposition C : « $\displaystyle\lim_{x\to0^+}x^x=1$. ».`,
    r`**Étape 1 — Localiser le minimum.** 
On a $(x^x)'=x^x(\ln x+1)$ pour $x>0$. La dérivée s'annule lorsque $\ln x+1=0$, soit $x=e^{-1}$. Elle est négative avant et positive après : le minimum est donc atteint en $x=e^{-1}$.

**Étape 2 — Calculer ce minimum.** 
Sa valeur est :
$$\left(e^{-1}\right)^{e^{-1}}=e^{-1/e}.$$

**Étape 3 — Donner l'arrondi demandé.** 
Or $\frac1e\approx0{,}367879$, donc :
$$e^{-1/e}\approx e^{-0{,}367879}\approx0{,}6922.$$
À $10^{-3}$ près, le minimum vaut donc $0{,}692$.

> **Conclusion.** Le minimum approché à $10^{-3}$ près est $\boxed{0.692}$.`,
    r`**Étape 1 — Écrire $f$ sous forme exponentielle.** 
Pour tout $x\in\mathbb{R}$ :
$$f(x)=(x^2+1)^{x^2}=e^{x^2\ln(x^2+1)}.$$

**Étape 2 — Dériver l'exposant.** 
Posons $h(x)=x^2\ln(x^2+1)$. Alors :
$$h'(x)=2x\ln(x^2+1)+x^2\times\frac{2x}{x^2+1}=2x\ln(x^2+1)+\frac{2x^3}{x^2+1}.$$

**Étape 3 — Conclure.** 
En multipliant par $f(x)=e^{h(x)}$ :
$$f'(x)=(x^2+1)^{x^2}\left(2x\ln(x^2+1)+\frac{2x^3}{x^2+1}\right).$$

> **Conclusion.** La dérivée est $\boxed{(x^2+1)^{x^2}\left(2x\ln(x^2+1)+\frac{2x^3}{x^2+1}\right)}$, soit $(x^2+1)^(x^2)*(2*x*ln(x^2+1)+2*x^3/(x^2+1))$.`,
  ],
};
