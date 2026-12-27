import type { CahierExerciseInput } from "../types";

/** Cahier d'entraînement — 1re-exponentielle (Fonction exponentielle). Fichier généré : ne pas modifier à la main. */
const r = String.raw;

export const bank: Record<string, CahierExerciseInput[]> = {
  "tle-exponentielle-p0-s0": [
    { title: r`Propriété caractéristique de la fonction exponentielle`, prompt: r`Quelle propriété caractérise la fonction exponentielle $\exp$ sur $\mathbb{R}$ ?`, type: "qcm", options: [r`$f'(x)=1$ et $f(0)=0$ pour tout réel $x$`, r`$f'(x)=f(x)$ et $f(0)=1$ pour tout réel $x$`, r`$f'(x)=f(x)$ et $f(0)=0$ pour tout réel $x$`, r`$f''(x)=f(x)$ et $f(0)=1$ pour tout réel $x$`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Valeur de $f'(0)$ pour $f'=f$ et $f(0)=1$`, prompt: r`Soit $f$ une fonction dérivable sur $\mathbb{R}$ telle que $f'=f$ et $f(0)=1$. Déterminer $f'(0)$.`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 1 },
    { title: r`Unicité de la fonction exponentielle`, prompt: r`Vrai ou faux : il existe une unique fonction dérivable sur $\mathbb{R}$ telle que $f'=f$ et $f(0)=1$. Répondre par « vrai » ou par « faux ».`, type: "short", answer: { type: "short", accepted: ["vrai"] }, difficulty: 1 },
    { title: r`Tangente en $0$ évaluée en $0{,}2$`, prompt: r`La tangente à la courbe de $\exp$ au point d'abscisse $0$ a pour équation $y=1+x$. Calculer la valeur de cette tangente en $x=0{,}2$.`, type: "numeric", answer: { type: "numeric", value: 1.2 }, difficulty: 1 },
    { title: r`Phénomènes modélisés par $y'=ky$`, prompt: r`Parmi les phénomènes suivants, lesquels sont modélisés par une équation du type $y'=ky$ où $k$ est une constante ?`, type: "multi", options: [r`La croissance d'une population dont le taux de croissance est proportionnel à l'effectif.`, r`La désintégration radioactive d'un échantillon.`, r`L'évolution d'un capital placé à intérêts composés.`, r`Un mouvement rectiligne uniforme.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 2 },
    { title: r`Valeur de $e=\exp(1)$`, prompt: r`Par définition, on pose $e=\exp(1)$. Parmi les valeurs suivantes, laquelle est une valeur approchée de $e$ ?`, type: "qcm", options: [r`$0$`, r`$1$`, r`$2{,}718$`, r`$3{,}142$`], answer: { type: "qcm", correct: [2] }, difficulty: 2 },
    { title: r`Approximation de $f(0{,}1)$ par la tangente`, prompt: r`On sait que $f(0)=1$ et $f'(0)=1$. En utilisant l'approximation $f(h)\approx f(0)+h f'(0)$ pour $h=0{,}1$, donner la valeur approchée de $f(0{,}1)$.`, type: "numeric", answer: { type: "numeric", value: 1.1 }, difficulty: 2 },
    { title: r`La fonction exponentielle est-elle une puissance ?`, prompt: r`Vrai ou faux : la fonction exponentielle est définie par la formule $x\mapsto x^n$ avec un entier $n$ fixé. Répondre par « vrai » ou par « faux ».`, type: "short", answer: { type: "short", accepted: ["faux"] }, difficulty: 2 },
    { title: r`Valeur de $\exp''(0)$`, prompt: r`On note $f=\exp$. En utilisant $f'=f$ et $f(0)=1$, déterminer $f''(0)$.`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 3 },
    { title: r`Conséquences de $f'=f$ et $f(0)=1$`, prompt: r`Parmi les affirmations suivantes, lesquelles sont vraies pour la fonction $f=\exp$ ?`, type: "multi", options: [r`$f'(0)=1$`, r`$f''=f$ sur $\mathbb{R}$`, r`Pour $h$ assez petit, $f(x+h)\approx f(x)(1+h)$.`, r`$f$ est une fonction affine.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 3 },
    { title: r`Calcul de $\varphi'$ dans la preuve d'unicité`, prompt: r`Dans la démonstration de l'unicité, on pose $\varphi(x)=f(x)g(-x)$ où $f'=f$ et $g'=g$. Que vaut $\varphi'(x)$ ?`, type: "qcm", options: [r`$2f(x)g(-x)$`, r`$f(x)g(-x)$`, r`$-f(x)g(-x)$`, r`$0$`], answer: { type: "qcm", correct: [3] }, difficulty: 3 },
    { title: r`Valeur de $\varphi(3)$ dans la preuve d'unicité`, prompt: r`On pose $\varphi(x)=f(x)g(-x)$ avec $f'=f$, $g'=g$ et $f(0)=g(0)=1$. On admet que $\varphi$ est constante. Déterminer $\varphi(3)$.`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 3 },
    { title: r`La fonction exponentielle vérifie-t-elle $f''=f$ ?`, prompt: r`Vrai ou faux : la fonction exponentielle est solution de $f'=f$ mais pas de $f''=f$. Répondre par « vrai » ou par « faux ».`, type: "short", answer: { type: "short", accepted: ["faux"] }, difficulty: 4 },
    { title: r`Produit $f(2)f(-2)$`, prompt: r`La fonction $f=\exp$ vérifie $f'=f$ et $f(0)=1$. En utilisant la propriété $f(x)f(-x)=1$, déterminer $f(2)f(-2)$.`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 4 },
    { title: r`Propriétés de la fonction exponentielle`, prompt: r`Parmi les affirmations suivantes, lesquelles sont vraies pour la fonction $\exp$ ?`, type: "multi", options: [r`Pour tout réel $x$, $\exp(x)\exp(-x)=1$.`, r`Pour tous réels $x$ et $y$, $\exp(x+y)=\exp(x)+\exp(y)$.`, r`La fonction $\exp$ est dérivable sur $\mathbb{R}$.`, r`$\exp(0)=0$.`], answer: { type: "multi", correct: [0, 2] }, difficulty: 4 },
    { title: r`Méthode d'Euler à deux pas`, prompt: r`On approche $f$ par la relation $f(x+h)\approx f(x)(1+h)$ avec $f(0)=1$ et $h=0{,}1$. Après deux pas successifs, quelle valeur approchée obtient-on pour $f(0{,}2)$ ?`, type: "qcm", options: [r`$1{,}21$`, r`$1{,}20$`, r`$1{,}22$`, r`$1{,}10$`], answer: { type: "qcm", correct: [0] }, difficulty: 4 },
    { title: r`Méthode d'Euler à trois pas`, prompt: r`On approche $f$ par la relation $f(x+h)\approx f(x)(1+h)$ avec $f(0)=1$ et $h=0{,}1$. Après trois pas successifs, quelle valeur approchée obtient-on pour $f(0{,}3)$ ?`, type: "qcm", options: [r`$1{,}30$`, r`$1{,}331$`, r`$1{,}32$`, r`$1{,}25$`], answer: { type: "qcm", correct: [1] }, difficulty: 5 },
    { title: r`Solution avec condition initiale $f(0)=2$`, prompt: r`Vrai ou faux : la fonction définie par $f(x)=2e^x$ est l'unique fonction dérivable sur $\mathbb{R}$ telle que $f'=f$ et $f(0)=2$. Répondre par « vrai » ou par « faux ».`, type: "short", answer: { type: "short", accepted: ["vrai"] }, difficulty: 5 },
    { title: r`Méthode d'Euler à cinq pas`, prompt: r`On itère $f(x+h)\approx f(x)(1+h)$ avec $f(0)=1$ et $h=0{,}1$. Donner la valeur approchée de $f(0{,}5)$ obtenue après cinq pas, arrondie à $0{,}001$.`, type: "numeric", answer: { type: "numeric", value: 1.611 }, difficulty: 6 },
    { title: r`Bilan sur la fonction exponentielle`, prompt: r`Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`L'équation $f'=f$ avec $f(0)=1$ admet une unique solution sur $\mathbb{R}$.`, r`La fonction $\exp$ vérifie $\exp''=\exp$.`, r`Pour tout réel $x$, $\exp(x)\exp(-x)=1$.`, r`La tangente à la courbe de $\exp$ en $0$ a pour équation $y=x$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 6 },
  ],
  "tle-exponentielle-p1-s0": [
    { title: r`Énoncé du théorème d'existence et d'unicité`, prompt: r`Quel couple de conditions caractérise la fonction exponentielle $\exp$ sur $\mathbb{R}$ ?`, type: "qcm", options: [r`$f'(x)=1$ et $f(0)=1$ pour tout réel $x$`, r`$f'(x)=f(x)$ et $f(0)=0$ pour tout réel $x$`, r`$f'(x)=f(x)$ et $f(0)=1$ pour tout réel $x$`, r`$f''(x)=f(x)$ et $f(0)=1$ pour tout réel $x$`], answer: { type: "qcm", correct: [2] }, difficulty: 1 },
    { title: r`Valeur de $\exp(0)$`, prompt: r`D'après la définition de la fonction exponentielle, déterminer $\exp(0)$.`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 1 },
    { title: r`Statut de l'existence dans le cours`, prompt: r`Vrai ou faux : dans ce chapitre, l'existence de la fonction $f=\exp$ est admise et seule l'unicité est démontrée. Répondre par « vrai » ou par « faux ».`, type: "short", answer: { type: "short", accepted: ["vrai"] }, difficulty: 1 },
    { title: r`Somme $f(0)+f'(0)$ pour $\exp$`, prompt: r`On pose $f=\exp$. Déterminer $f(0)+f'(0)$.`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 1 },
    { title: r`Valeurs de la notation $e^x$`, prompt: r`Parmi les égalités suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`$e^0=1$`, r`$e^1=e$`, r`$e^{-1}=\dfrac1e$`, r`$e^{1/2}=-\sqrt{e}$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 2 },
    { title: r`Valeur de $\exp(-1)$`, prompt: r`Que vaut $\exp(-1)$ ?`, type: "qcm", options: [r`$\dfrac1e$`, r`$-\dfrac1e$`, r`$-e$`, r`$1-e$`], answer: { type: "qcm", correct: [0] }, difficulty: 2 },
    { title: r`Somme $f(0)+f'(0)+f''(0)$`, prompt: r`On pose $f=\exp$. Déterminer $f(0)+f'(0)+f''(0)$.`, type: "numeric", answer: { type: "numeric", value: 3 }, difficulty: 2 },
    { title: r`Domaine de définition de $\exp$`, prompt: r`Vrai ou faux : la fonction exponentielle est définie seulement sur $]0,+\infty[$. Répondre par « vrai » ou par « faux ».`, type: "short", answer: { type: "short", accepted: ["faux"] }, difficulty: 2 },
    { title: r`Produit $\exp(1)\exp(-1)$`, prompt: r`La fonction $\exp$ vérifie $\exp(x)\exp(-x)=1$ pour tout réel $x$. Déterminer $\exp(1)\exp(-1)$.`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 3 },
    { title: r`Étapes de la preuve d'unicité`, prompt: r`Dans la démonstration de l'unicité, on pose $\varphi(x)=f(x)g(-x)$. Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`$\varphi$ est dérivable sur $\mathbb{R}$.`, r`$\varphi'(x)=0$ pour tout réel $x$.`, r`$\varphi$ est constante sur $\mathbb{R}$.`, r`$\varphi(0)=0$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 3 },
    { title: r`Conclusion de la preuve d'unicité`, prompt: r`On suppose $\varphi(x)=f(x)g(-x)=1$ et $g(x)g(-x)=1$ pour tout réel $x$. Quelle égalité en déduit-on ?`, type: "qcm", options: [r`$f(x)=-g(x)$`, r`$f(x)=g(x)$`, r`$f(x)=g(-x)$`, r`$f(x)g(x)=1$`], answer: { type: "qcm", correct: [1] }, difficulty: 3 },
    { title: r`Valeur de $e^{1/2}$`, prompt: r`On sait que $e^{1/2}>0$ et que $\left(e^{1/2}\right)^2=e$. Avec $e\approx2{,}718$, donner $e^{1/2}$ arrondi à $0{,}01$.`, type: "numeric", answer: { type: "numeric", value: 1.65 }, difficulty: 3 },
    { title: r`Signe de $\exp(-1)$`, prompt: r`Vrai ou faux : on a $\exp(-1)=-e$. Répondre par « vrai » ou par « faux ».`, type: "short", answer: { type: "short", accepted: ["faux"] }, difficulty: 4 },
    { title: r`Valeur de $\varphi(-2)$`, prompt: r`Dans la preuve d'unicité, $\varphi(x)=f(x)g(-x)$ est constante et $\varphi(0)=1$. Que vaut $\varphi(-2)$ ?`, type: "qcm", options: [r`$0$`, r`$1$`, r`$2$`, r`$e$`], answer: { type: "qcm", correct: [1] }, difficulty: 4 },
    { title: r`Propriétés de la notation $e^x$`, prompt: r`Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`Pour tout réel $x$, $\exp(x)\exp(-x)=1$.`, r`$\exp(0)=0$.`, r`$e^{1/2}=\sqrt{e}$.`, r`La fonction $\exp$ est définie sur $\mathbb{R}$.`], answer: { type: "multi", correct: [0, 2, 3] }, difficulty: 4 },
    { title: r`Bilan de la démonstration d'unicité`, prompt: r`Parmi les affirmations suivantes, laquelle est vraie ?`, type: "qcm", options: [r`L'existence de $\exp$ se démontre par le calcul intégral dans ce chapitre.`, r`On a $\exp(-1)=-\exp(1)$.`, r`La notation $e^x$ signifie que $x$ est un entier.`, r`L'unicité de $\exp$ se démontre en montrant que $f(x)g(-x)$ est constante égale à $1$.`], answer: { type: "qcm", correct: [3] }, difficulty: 4 },
    { title: r`Valeur approchée de $e^{-1}$`, prompt: r`On donne $e\approx2{,}718$ et on sait que $e^{-1}=\dfrac1e$. Donner la valeur de $e^{-1}$ arrondie à $0{,}001$.`, type: "numeric", answer: { type: "numeric", value: 0.368 }, difficulty: 5 },
    { title: r`Condition initiale $f(0)=1$`, prompt: r`Vrai ou faux : la fonction définie par $f(x)=2e^x$ vérifie $f'=f$ et $f(0)=1$. Répondre par « vrai » ou par « faux ».`, type: "short", answer: { type: "short", accepted: ["faux"] }, difficulty: 5 },
    { title: r`Somme des dérivées successives en $0$`, prompt: r`On pose $f=\exp$. Déterminer $f(0)+f'(0)+f''(0)+f'''(0)$.`, type: "numeric", answer: { type: "numeric", value: 4 }, difficulty: 6 },
    { title: r`Synthèse sur la fonction exponentielle`, prompt: r`Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`L'existence de $\exp$ est admise et son unicité est démontrée.`, r`Pour tout réel $x$, $\exp(x)\exp(-x)=1$.`, r`On a $\exp(-1)=\dfrac1e$.`, r`On a $\exp\left(\dfrac12\right)=-\sqrt{e}$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 6 },
  ],
  "tle-exponentielle-p1-s1": [
    { title: r`Équation de la tangente en $0$`, prompt: r`Quelle est l'équation de la tangente à la courbe de la fonction exponentielle au point d'abscisse $0$ ?`, type: "qcm", options: [r`$y=x$`, r`$y=1+x$`, r`$y=1$`, r`$y=e x$`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Tangente en $0$ évaluée en $0{,}3$`, prompt: r`La tangente à la courbe de la fonction exponentielle en $0$ a pour équation $y=1+x$. Calculer sa valeur en $x=0{,}3$.`, type: "numeric", answer: { type: "numeric", value: 1.3 }, difficulty: 1 },
    { title: r`Sens de variation de la fonction exponentielle`, prompt: r`Vrai ou faux : la fonction exponentielle est strictement croissante sur $\mathbb{R}$. Répondre par « vrai » ou par « faux ».`, type: "short", answer: { type: "short", accepted: ["vrai"] }, difficulty: 1 },
    { title: r`Approximation de $e^{0{,}01}$ par la tangente`, prompt: r`En utilisant l'approximation $f(h)\approx f(0)+h f'(0)$ avec $f=\exp$ et $h=0{,}01$, donner la valeur approchée de $e^{0{,}01}$.`, type: "numeric", answer: { type: "numeric", value: 1.01 }, difficulty: 1 },
    { title: r`Traduire la croissance proportionnelle`, prompt: r`Parmi les affirmations suivantes, lesquelles traduisent l'interprétation de la relation $f(x+h)\approx f(x)(1+h)$ pour $h$ petit ?`, type: "multi", options: [r`L'accroissement $f(x+h)-f(x)$ est environ égal à $h f(x)$.`, r`L'accroissement relatif $\dfrac{f(x+h)-f(x)}{f(x)}$ est environ égal à $h$.`, r`On a $f(x+h)\approx f(x)+h$ pour tout réel $x$.`, r`La valeur de la fonction croît proportionnellement à elle-même.`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 2 },
    { title: r`Interpréter $f(x+h)\approx f(x)(1+h)$`, prompt: r`Pour $h$ petit, quelle relation traduit le mieux le fait que la valeur de la fonction exponentielle croît proportionnellement à elle-même ?`, type: "qcm", options: [r`$f(x+h)\approx f(x)+h$`, r`$f(x+h)\approx f(x)+f(h)$`, r`$f(x+h)\approx f(x)(1+h)$`, r`$f(x+h)\approx h f(x)$`], answer: { type: "qcm", correct: [2] }, difficulty: 2 },
    { title: r`Approximation de $e^{0{,}05}$ par la tangente`, prompt: r`La tangente à la courbe de la fonction exponentielle en $0$ a pour équation $y=1+x$. Utiliser cette tangente pour donner une valeur approchée de $e^{0{,}05}$.`, type: "numeric", answer: { type: "numeric", value: 1.05 }, difficulty: 2 },
    { title: r`La tangente en $0$ est-elle $y=x$ ?`, prompt: r`Vrai ou faux : la tangente à la courbe de la fonction exponentielle au point d'abscisse $0$ est la droite d'équation $y=x$. Répondre par « vrai » ou par « faux ».`, type: "short", answer: { type: "short", accepted: ["faux"] }, difficulty: 2 },
    { title: r`Deux pas d'approximation avec $h=0{,}05$`, prompt: r`On approxime $e^{0{,}1}$ par deux applications successives de la relation $f(x+h)\approx f(x)(1+h)$ avec $h=0{,}05$ et $f(0)=1$. Quelle valeur obtient-on ?`, type: "qcm", options: [r`$1{,}10$`, r`$1{,}1025$`, r`$1{,}21$`, r`$1{,}05$`], answer: { type: "qcm", correct: [1] }, difficulty: 3 },
    { title: r`Conséquences graphiques de $f'=f$`, prompt: r`Parmi les affirmations suivantes sur la fonction exponentielle, lesquelles sont vraies ?`, type: "multi", options: [r`La fonction exponentielle est strictement croissante sur $\mathbb{R}$.`, r`La fonction exponentielle est convexe sur $\mathbb{R}$.`, r`La tangente à sa courbe en $0$ a pour équation $y=1+x$.`, r`Pour tout réel $x$, on a $e^x\le1+x$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 3 },
    { title: r`Taux d'accroissement relatif`, prompt: r`Pour $h>0$ petit, à quoi est approximativement égal le taux d'accroissement relatif $\dfrac{e^{x+h}-e^x}{e^x}$ ?`, type: "qcm", options: [r`$1$`, r`$h^2$`, r`$x$`, r`$h$`], answer: { type: "qcm", correct: [3] }, difficulty: 3 },
    { title: r`Approximation de $e^{1{,}1}$ par la tangente en $1$`, prompt: r`On donne $e\approx2{,}718$. La tangente à la courbe de la fonction exponentielle au point d'abscisse $1$ a pour équation $y=e+e(x-1)$. Donner la valeur approchée de $e^{1{,}1}$ obtenue avec cette tangente, arrondie à $0{,}01$.`, type: "numeric", answer: { type: "numeric", value: 2.99 }, difficulty: 3 },
    { title: r`Position de la courbe par rapport à la tangente en $0$`, prompt: r`Vrai ou faux : pour tout réel $x$, la courbe de la fonction exponentielle est située au-dessus de sa tangente au point d'abscisse $0$. Répondre par « vrai » ou par « faux ».`, type: "short", answer: { type: "short", accepted: ["vrai"] }, difficulty: 4 },
    { title: r`Quatre pas d'approximation avec $h=0{,}05$`, prompt: r`On applique quatre fois de suite la relation $f(x+h)\approx f(x)(1+h)$ avec $f(0)=1$ et $h=0{,}05$. Donner la valeur approchée de $e^{0{,}2}$ obtenue, arrondie à $0{,}001$.`, type: "numeric", answer: { type: "numeric", value: 1.216 }, difficulty: 4 },
    { title: r`Interprétation des deux premières dérivées`, prompt: r`Parmi les affirmations suivantes, lesquelles sont vraies pour la fonction exponentielle ?`, type: "multi", options: [r`L'égalité $f'=f$ signifie que le taux de variation instantané est égal à la valeur de la fonction.`, r`Pour $h$ petit, on a $f(x+h)\approx f(x)(1+h)$.`, r`La tangente à la courbe en $0$ a pour équation $y=1+x$.`, r`La courbe est située en dessous de cette tangente pour tout réel $x$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 4 },
    { title: r`Limite du taux d'accroissement en $0$`, prompt: r`Pour $h$ petit et non nul, le quotient $\dfrac{e^h-1}{h}$ est proche de quelle valeur ?`, type: "qcm", options: [r`$1$`, r`$0{,}01$`, r`$1{,}01$`, r`$e$`], answer: { type: "qcm", correct: [0] }, difficulty: 4 },
    { title: r`Approximation de $e^{1{,}2}$ par la tangente en $1$`, prompt: r`On donne $e\approx2{,}718$. En utilisant la tangente à la courbe de la fonction exponentielle au point d'abscisse $1$, donner une valeur approchée de $e^{1{,}2}$ arrondie à $0{,}01$.`, type: "numeric", answer: { type: "numeric", value: 3.26 }, difficulty: 5 },
    { title: r`Inégalité $e^x\ge1+x$`, prompt: r`Vrai ou faux : pour tout réel $x$, on a $e^x\ge1+x$. Répondre par « vrai » ou par « faux ».`, type: "short", answer: { type: "short", accepted: ["vrai"] }, difficulty: 5 },
    { title: r`Erreur de l'approximation après trois pas`, prompt: r`Après trois pas de la relation $f(x+h)\approx f(x)(1+h)$ avec $h=0{,}1$ et $f(0)=1$, on obtient $1{,}331$ comme approximation de $e^{0{,}3}$. Sachant que $e^{0{,}3}\approx1{,}3499$, donner l'erreur absolue commise, arrondie à $0{,}001$.`, type: "numeric", answer: { type: "numeric", value: 0.019 }, difficulty: 6 },
    { title: r`Synthèse sur l'interprétation de l'exponentielle`, prompt: r`Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`La tangente à la courbe de la fonction exponentielle en $0$ a pour équation $y=1+x$.`, r`La fonction exponentielle est convexe et sa courbe est au-dessus de cette tangente.`, r`Pour $h$ petit, on a $f(x+h)\approx f(x)(1+h)$.`, r`La fonction exponentielle est décroissante sur $]-\infty,0[$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 6 },
  ],
  "tle-exponentielle-p2-s0": [
    { title: r`Simplifier $e^{2x}e^{-x}$`, prompt: r`Quelle est la forme simplifiée de $e^{2x}e^{-x}$ pour tout réel $x$ ?`, type: "qcm", options: [r`$e^{x}$`, r`$e^{2x}$`, r`$e^{-2x}$`, r`$e^{3x}$`], answer: { type: "qcm", correct: [0] }, difficulty: 1 },
    { title: r`Produit $e^{3}e^{-1}$`, prompt: r`On sait que $e^{3}e^{-1}=e^{a}$ pour un réel $a$. Déterminer $a$.`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 1 },
    { title: r`$e^{a+b}=e^{a}+e^{b}$ est-elle vraie ?`, prompt: r`Vrai ou faux : pour tous réels $a$ et $b$, on a $e^{a+b}=e^{a}+e^{b}$. Répondre par « vrai » ou par « faux ».`, type: "short", answer: { type: "short", accepted: ["faux"] }, difficulty: 1 },
    { title: r`Simplifier $\dfrac{e^{2x+1}}{e^{x}}$`, prompt: r`Pour tout réel $x$, on a $\dfrac{e^{2x+1}}{e^{x}}=e^{x+c}$. Déterminer le réel $c$.`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 1 },
    { title: r`Égalités vraies pour tout réel`, prompt: r`Parmi les égalités suivantes, lesquelles sont vraies pour tous réels $x$ et $y$ ?`, type: "multi", options: [r`$e^{x+y}=e^{x}e^{y}$`, r`$e^{2x}=(e^{x})^2$`, r`$e^{-x}=\dfrac{1}{e^{x}}$`, r`$e^{x+y}=e^{x}+e^{y}$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 2 },
    { title: r`Simplifier $(e^{x})^3$`, prompt: r`Pour tout réel $x$, à quoi est égale l'expression $(e^{x})^3$ ?`, type: "qcm", options: [r`$e^{x^3}$`, r`$3e^{x}$`, r`$e^{3x}$`, r`$e^{3}$`], answer: { type: "qcm", correct: [2] }, difficulty: 2 },
    { title: r`Produit $e^{2}e^{-5}$`, prompt: r`On sait que $e^{2}e^{-5}=e^{a}$ pour un réel $a$. Déterminer $a$.`, type: "numeric", answer: { type: "numeric", value: -3 }, difficulty: 2 },
    { title: r`$e^{2x}=2e^{x}$ est-elle vraie ?`, prompt: r`Vrai ou faux : pour tout réel $x$, on a $e^{2x}=2e^{x}$. Répondre par « vrai » ou par « faux ».`, type: "short", answer: { type: "short", accepted: ["faux"] }, difficulty: 2 },
    { title: r`Produit $e^{x+3}e^{1-x}$`, prompt: r`Pour tout réel $x$, on a $e^{x+3}e^{1-x}=e^{c}$ où $c$ est un réel constant. Déterminer $c$.`, type: "numeric", answer: { type: "numeric", value: 4 }, difficulty: 3 },
    { title: r`Propriétés de calcul de l'exponentielle`, prompt: r`Parmi les égalités suivantes, lesquelles sont vraies pour tous réels $a$ et $b$ ?`, type: "multi", options: [r`$e^{a-b}=\dfrac{e^{a}}{e^{b}}$`, r`$e^{-a}=\dfrac{1}{e^{a}}$`, r`$e^{a+b}=e^{ab}$`, r`$e^{a}e^{-a}=1$`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 3 },
    { title: r`Simplifier $\dfrac{e^{3x+1}}{e^{x}}$`, prompt: r`Pour tout réel $x$, quelle est la forme simplifiée de $\dfrac{e^{3x+1}}{e^{x}}$ ?`, type: "qcm", options: [r`$e^{2x}$`, r`$e^{2x+1}$`, r`$e^{3}$`, r`$e^{3x+1}$`], answer: { type: "qcm", correct: [1] }, difficulty: 3 },
    { title: r`Déterminer $e^{2a}$ à partir de deux produits`, prompt: r`Deux réels $a$ et $b$ vérifient $e^{a}e^{b}=e^{5}$ et $e^{a-b}=e$. Déterminer l'exposant $n$ tel que $e^{2a}=e^{n}$.`, type: "numeric", answer: { type: "numeric", value: 6 }, difficulty: 3 },
    { title: r`$e^{x}e^{-x}=0$ est-elle vraie ?`, prompt: r`Vrai ou faux : pour tout réel $x$, on a $e^{x}e^{-x}=0$. Répondre par « vrai » ou par « faux ».`, type: "short", answer: { type: "short", accepted: ["faux"] }, difficulty: 4 },
    { title: r`Simplifier $\dfrac{e^{3}}{e^{5}}$`, prompt: r`Quelle est la forme simplifiée du quotient $\dfrac{e^{3}}{e^{5}}$ ?`, type: "qcm", options: [r`$e^{-2}$`, r`$e^{2}$`, r`$e^{8}$`, r`$-e^{2}$`], answer: { type: "qcm", correct: [0] }, difficulty: 4 },
    { title: r`Expressions égales à $e^{2x}$`, prompt: r`Parmi les expressions suivantes, lesquelles sont égales à $e^{2x}$ pour tout réel $x$ ?`, type: "multi", options: [r`$(e^{x})^2$`, r`$e^{x}e^{x}$`, r`$e^{2}e^{x}$`, r`$\dfrac{e^{3x}}{e^{x}}$`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 4 },
    { title: r`Égalité vraie pour tout réel $x$`, prompt: r`Parmi les égalités suivantes, laquelle est vraie pour tout réel $x$ ?`, type: "qcm", options: [r`$e^{2x}=2e^{x}$`, r`$e^{x+1}=e^{x}+e$`, r`$e^{-x}=-e^{x}$`, r`$e^{2x}=(e^{x})^2$`], answer: { type: "qcm", correct: [3] }, difficulty: 4 },
    { title: r`Simplifier $\dfrac{e^{2x+3}}{e^{x-1}}$`, prompt: r`Pour tout réel $x$, on a $\dfrac{e^{2x+3}}{e^{x-1}}=e^{x+c}$. Déterminer le réel $c$.`, type: "numeric", answer: { type: "numeric", value: 4 }, difficulty: 5 },
    { title: r`$e^{a}e^{b}=e^{ab}$ est-elle vraie ?`, prompt: r`Vrai ou faux : pour tous réels $a$ et $b$, on a $e^{a}e^{b}=e^{ab}$. Répondre par « vrai » ou par « faux ».`, type: "short", answer: { type: "short", accepted: ["faux"] }, difficulty: 5 },
    { title: r`Déterminer $e^{2a}$ à partir de deux relations`, prompt: r`Deux réels $a$ et $b$ vérifient $e^{a}e^{b}=e^{7}$ et $e^{a-b}=e^{3}$. Déterminer l'exposant $n$ tel que $e^{2a}=e^{n}$.`, type: "numeric", answer: { type: "numeric", value: 10 }, difficulty: 6 },
    { title: r`Synthèse sur les propriétés algébriques`, prompt: r`Parmi les égalités suivantes, lesquelles sont vraies pour tous réels $a$, $b$ et $x$ ?`, type: "multi", options: [r`$e^{a+b}=e^{a}e^{b}$`, r`$e^{a-b}=\dfrac{e^{a}}{e^{b}}$`, r`$e^{-a}=\dfrac{1}{e^{a}}$`, r`$e^{2x}=2e^{x}$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 6 },
  ],
  "1re-exponentielle-nombre-e-s3": [
    { title: r`Résoudre une équation exponentielle simple`, prompt: r`Résoudre dans $\mathbb{R}$ l'équation $\mathrm{e}^{3x} = \mathrm{e}^{x+8}$.`, type: "numeric", answer: { type: "numeric", value: 4 }, difficulty: 1 },
    { title: r`Inéquation exponentielle à une étape`, prompt: r`Résoudre dans $\mathbb{R}$ l'inéquation $\mathrm{e}^{x} \ge \mathrm{e}^{4}$. Quelle est la borne inférieure de l'ensemble des solutions ?`, type: "numeric", answer: { type: "numeric", value: 4 }, difficulty: 1 },
    { title: r`Comparer des exponentielles de même base`, prompt: r`Parmi les nombres suivants, lequel est le plus petit ?`, type: "qcm", options: [r`$\mathrm{e}^{0}$`, r`$\mathrm{e}^{-1}$`, r`$\mathrm{e}^{0.5}$`, r`$\mathrm{e}^{1}$`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Équation avec exposant nul`, prompt: r`Résoudre dans $\mathbb{R}$ l'équation $\mathrm{e}^{2x-5} = 1$.`, type: "numeric", answer: { type: "numeric", value: 2.5 }, difficulty: 1 },
    { title: r`Équivalence exponentielle et inégalité`, prompt: r`Pour quels réels $x$ a-t-on $\mathrm{e}^{x} > 1$ ?`, type: "qcm", options: [r`$x > 1$`, r`$x \ge 0$`, r`$x > 0$`, r`$x < 0$`], answer: { type: "qcm", correct: [2] }, difficulty: 2 },
    { title: r`Inéquation avec exposant négatif`, prompt: r`Résoudre dans $\mathbb{R}$ l'inéquation $\mathrm{e}^{-2x+3} \le 1$. On donnera la borne inférieure de l'ensemble des solutions.`, type: "numeric", answer: { type: "numeric", value: 1.5 }, difficulty: 2 },
    { title: r`Équation du second degré en exposant`, prompt: r`Résoudre dans $\mathbb{R}$ l'équation $\mathrm{e}^{x^2-2x} = \mathrm{e}^{3x-6}$. Quelle est la plus petite solution ?`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 2 },
    { title: r`Inéquation produit dans l'exposant`, prompt: r`Résoudre dans $\mathbb{R}$ l'inéquation $\mathrm{e}^{(x-2)(x+3)} \ge 1$. L'ensemble des solutions est :`, type: "qcm", options: [r`$[-3\,;\,2]$`, r`$[-2\,;\,3]$`, r`$]-\infty\,;\,-2] \cup [3\,;\,+\infty[$`, r`$]-\infty\,;\,-3] \cup [2\,;\,+\infty[$`], answer: { type: "qcm", correct: [3] }, difficulty: 2 },
    { title: r`Encadrement d'une exponentielle`, prompt: r`Déterminer l'ensemble des réels $x$ tels que $1 < \mathrm{e}^{x} \le \mathrm{e}^{3}$.`, type: "qcm", options: [r`$]0\,;\,3]$`, r`$[0\,;\,3[$`, r`$]1\,;\,3]$`, r`$]0\,;\,3[$`], answer: { type: "qcm", correct: [0] }, difficulty: 3 },
    { title: r`Vrai ou faux sur la stricte croissance`, prompt: r`Un élève affirme : « La stricte croissance de la fonction exponentielle permet d'affirmer directement que $2\mathrm{e}^{3} > \mathrm{e}^{3}$. » Cette affirmation est-elle vraie ou fausse ? Répondre par « vrai » ou par « faux ».`, type: "short", answer: { type: "short", accepted: ["faux"] }, difficulty: 3 },
    { title: r`Équation avec binôme dans l'exposant`, prompt: r`Résoudre dans $\mathbb{R}$ l'équation $\mathrm{e}^{x^2} = \mathrm{e}^{5x-6}$. Quel est le plus grand des nombres $x$ solutions ?`, type: "numeric", answer: { type: "numeric", value: 3 }, difficulty: 3 },
    { title: r`Inéquation avec deux exponentielles`, prompt: r`Résoudre dans $\mathbb{R}$ l'inéquation $\mathrm{e}^{2x+1} < \mathrm{e}^{4x-7}$. Quel est le plus petit entier relatif solution ?`, type: "numeric", answer: { type: "numeric", value: 5 }, difficulty: 3 },
    { title: r`Ensemble des solutions d'une inéquation`, prompt: r`Résoudre dans $\mathbb{R}$ l'inéquation $\mathrm{e}^{1-3x} \ge \mathrm{e}^{x+9}$. L'ensemble des solutions est :`, type: "qcm", options: [r`$[-2\,;\,+\infty[$`, r`$]-\infty\,;\,-2]$`, r`$]-\infty\,;\,2]$`, r`$[2\,;\,+\infty[$`], answer: { type: "qcm", correct: [1] }, difficulty: 4 },
    { title: r`Produit d'exponentielles à comparer`, prompt: r`Résoudre dans $\mathbb{R}$ l'inéquation $\mathrm{e}^{x}\times \mathrm{e}^{2-x^2} \ge 1$. L'ensemble des solutions est :`, type: "qcm", options: [r`$]-\infty\,;\,-1] \cup [2\,;\,+\infty[$`, r`$[-2\,;\,1]$`, r`$[-1\,;\,2]$`, r`$[1\,;\,2]$`], answer: { type: "qcm", correct: [2] }, difficulty: 4 },
    { title: r`Inéquation avec exposant constant`, prompt: r`Résoudre dans $\mathbb{R}$ l'inéquation $\mathrm{e}^{x} \ge \mathrm{e}^{2}$. L'ensemble des solutions est :`, type: "qcm", options: [r`$]-\infty\,;\,2]$`, r`$[0\,;\,+\infty[$`, r`$[1\,;\,+\infty[$`, r`$[2\,;\,+\infty[$`], answer: { type: "qcm", correct: [3] }, difficulty: 4 },
    { title: r`Injection de l'exponentielle`, prompt: r`Pour quels réels $x$ a-t-on $\mathrm{e}^{x^2+1} = \mathrm{e}^{2x}$ ? L'ensemble des solutions est :`, type: "qcm", options: [r`$\{-1\,;\,1\}$`, r`$\{1\}$`, r`$\{0\,;\,1\}$`, r`$\varnothing$`], answer: { type: "qcm", correct: [1] }, difficulty: 4 },
    { title: r`Égalité d'exponentielles et identité remarquable`, prompt: r`Résoudre dans $\mathbb{R}$ l'équation $\mathrm{e}^{x^2-4x} = \mathrm{e}^{-4}$. L'ensemble des solutions est :`, type: "qcm", options: [r`$\{-2\,;\,2\}$`, r`$\{0\,;\,4\}$`, r`$\{2\}$`, r`$\varnothing$`], answer: { type: "qcm", correct: [2] }, difficulty: 5 },
    { title: r`Équation exponentielle sans solution`, prompt: r`Soit $a$ un réel tel que $\mathrm{e}^{a} = \mathrm{e}^{a+1}$. Que peut-on dire de $a$ ? Répondre par une courte expression, par exemple « aucune solution », « $a = 0$ » ou « $a = 1$ ».`, type: "short", answer: { type: "short", accepted: ["aucune solution", "impossible", "il n'existe pas"] }, difficulty: 5 },
    { title: r`Problème de seuil avec inéquation exponentielle`, prompt: r`Une grandeur modélisée par $f(t) = \mathrm{e}^{2t-3}$ doit rester supérieure ou égale à $1$. Pour quelles valeurs de $t$ est-ce le cas ?`, type: "qcm", options: [r`$[\tfrac{3}{2}\,;\,+\infty[$`, r`$]-\infty\,;\,\tfrac{3}{2}]$`, r`$[3\,;\,+\infty[$`, r`$[\tfrac{2}{3}\,;\,+\infty[$`], answer: { type: "qcm", correct: [0] }, difficulty: 6 },
    { title: r`Bilan de la stricte croissance`, prompt: r`Parmi les affirmations suivantes, lesquelles sont vraies pour tous réels $a$ et $b$ ?`, type: "multi", options: [r`$\mathrm{e}^{a} = \mathrm{e}^{b} \iff a = b$`, r`$\mathrm{e}^{a} < \mathrm{e}^{b} \iff a < b$`, r`$\mathrm{e}^{a} \ge 1 \iff a \ge 0$`, r`$\mathrm{e}^{a} > 0 \iff a > 0$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 6 },
  ],
  "tle-exponentielle-p3-s0": [
    { title: r`Dérivée de la fonction exponentielle`, prompt: r`Soit $f$ la fonction exponentielle, définie sur $\mathbb{R}$ par $f(x)=e^x$. Sa dérivée $f'$ vérifie :`, type: "qcm", options: [r`$f'(x)=e^{x-1}$ pour tout $x\in\mathbb{R}$ et $f'(0)=0$`, r`$f'(x)=x e^{x-1}$`, r`$f'(x)=e^x$`, r`$f'(x)=e^x-1$`], answer: { type: "qcm", correct: [2] }, difficulty: 1 },
    { title: r`Dérivée de $e^{2x}$ en $0$`, prompt: r`Soit $f(x)=e^{2x}$. Que vaut $f'(0)$ ?`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 1 },
    { title: r`Sens de variation de l'exponentielle`, prompt: r`Vrai ou faux : la fonction exponentielle est strictement croissante sur $\mathbb{R}$. Répondre par « vrai » ou « faux ».`, type: "short", answer: { type: "short", accepted: ["vrai"] }, difficulty: 1 },
    { title: r`Résoudre $e^x=e^3$`, prompt: r`Résoudre dans $\mathbb{R}$ l'équation $e^{x}=e^{3}$. Donner la solution.`, type: "numeric", answer: { type: "numeric", value: 3 }, difficulty: 1 },
    { title: r`Équivalence $e^a<e^b$`, prompt: r`Soit $a$ et $b$ deux réels. L'inégalité $e^a<e^b$ est équivalente à :`, type: "qcm", options: [r`$a>b$ car la fonction exponentielle est strictement croissante sur $\mathbb{R}$`, r`$a<b$`, r`$a\le b$`, r`$a^2<b^2$`], answer: { type: "qcm", correct: [1] }, difficulty: 2 },
    { title: r`Calculer $e^{2x}$`, prompt: r`Pour tout réel $x$, le nombre $e^{2x}$ est égal à :`, type: "qcm", options: [r`$(e^x)^2$`, r`$e^{x^2}$, car on multiplie les exposants`, r`$2e^x$`, r`$e^2 e^x$`], answer: { type: "qcm", correct: [0] }, difficulty: 2 },
    { title: r`Dérivée en $0$ de $\frac{e^{2x}+1}{2}$`, prompt: r`Soit $f(x)=\frac{e^{2x}+1}{2}$. Que vaut $f'(0)$ ?`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 2 },
    { title: r`Injectivité de l'exponentielle`, prompt: r`Vrai ou faux : pour tous réels $a$ et $b$, l'égalité $e^a=e^b$ implique $a=-b$. Répondre par « vrai » ou « faux ».`, type: "short", answer: { type: "short", accepted: ["faux"] }, difficulty: 2 },
    { title: r`Dérivée en $0$ de $(x+1)e^x$`, prompt: r`Soit $f(x)=(x+1)e^x$. Que vaut $f'(0)$ ?`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 3 },
    { title: r`Propriétés algébriques et monotonie`, prompt: r`Parmi les affirmations suivantes, lesquelles sont vraies ? Cocher toutes les bonnes réponses.`, type: "multi", options: [r`Pour tous réels $a,b$, $e^{a+b}=e^a\times e^b$.`, r`Pour tout réel $x$, $e^{2x}=(e^x)^2$.`, r`Pour tout réel $x$, $e^{x^2}=(e^x)^2$.`, r`La fonction $x\mapsto e^x$ est strictement croissante sur $\mathbb{R}$.`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 3 },
    { title: r`Dérivée de $e^{2x}-3x$`, prompt: r`Soit $f(x)=e^{2x}-3x$. Quelle est l'expression de $f'(x)$ ?`, type: "qcm", options: [r`$e^{2x}-3$, car la dérivée de $e^{2x}$ est $e^{2x}$`, r`$2e^{2x}-3$`, r`$2e^{2x}-3x$`, r`$2xe^{2x}-3$`], answer: { type: "qcm", correct: [1] }, difficulty: 3 },
    { title: r`Dérivée en $0$ de $e^x(x^2-2x)$`, prompt: r`Soit $f(x)=e^x(x^2-2x)$. Que vaut $f'(0)$ ?`, type: "numeric", answer: { type: "numeric", value: -2 }, difficulty: 3 },
    { title: r`Décroissance de $x\mapsto e^{-x}$`, prompt: r`Vrai ou faux : la fonction $f$ définie sur $\mathbb{R}$ par $f(x)=e^{-x}$ est décroissante sur $\mathbb{R}$. Répondre par « vrai » ou « faux ».`, type: "short", answer: { type: "short", accepted: ["vrai"] }, difficulty: 4 },
    { title: r`Dérivée en $0$ de $e^x(x^2-x)$`, prompt: r`Soit $f(x)=e^x(x^2-x)$. Que vaut $f'(0)$ ?`, type: "numeric", answer: { type: "numeric", value: -1 }, difficulty: 4 },
    { title: r`Dérivées de composées exponentielles`, prompt: r`Parmi les affirmations suivantes, lesquelles sont vraies ? Cocher toutes les bonnes réponses.`, type: "multi", options: [r`Si $f(x)=e^{3x}$, alors $f'(x)=3e^{3x}$.`, r`Si $f(x)=e^{x^2}$, alors $f'(x)=2x e^{x^2}$.`, r`Si $f(x)=e^{2x+1}$, alors $f'(x)=2e^{2x+1}$.`, r`Si $f(x)=x e^x$, alors $f'(x)=e^x$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 4 },
    { title: r`Dérivée seconde de $e^{2x}-e^x$`, prompt: r`Soit $f(x)=e^{2x}-e^x$. Quelle est l'expression de sa dérivée seconde $f''(x)$ ?`, type: "qcm", options: [r`$e^{2x}-e^{x}$, car $e^{2x}$ reste inchangé quand on le dérive deux fois`, r`$2e^{2x}-e^x$`, r`$4e^{2x}-e^x$`, r`$4e^{2x}+e^x$`], answer: { type: "qcm", correct: [2] }, difficulty: 4 },
    { title: r`Dérivée seconde de $e^{2x}-e^{-x}$ en $0$`, prompt: r`Soit $f(x)=e^{2x}-e^{-x}$. Que vaut $f''(0)$ ?`, type: "numeric", answer: { type: "numeric", value: 3 }, difficulty: 5 },
    { title: r`Équation $e^{2x}=e^{x+3}$`, prompt: r`Vrai ou faux : l'équation $e^{2x}=e^{x+3}$ équivaut à $2x=x+3$. Répondre par « vrai » ou « faux ».`, type: "short", answer: { type: "short", accepted: ["vrai"] }, difficulty: 5 },
    { title: r`Dérivée seconde de $e^{2x}-3e^{-x}$ en $0$`, prompt: r`Soit $f(x)=e^{2x}-3e^{-x}$. Que vaut $f''(0)$ ?`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 6 },
    { title: r`Propriétés globales de l'exponentielle`, prompt: r`Parmi les affirmations suivantes, lesquelles sont vraies ? Cocher toutes les bonnes réponses.`, type: "multi", options: [r`La fonction $x\mapsto e^{x}$ est strictement croissante et convexe sur $\mathbb{R}$.`, r`Pour tous réels $a$ et $b$, $e^{a-b}=\frac{e^a}{e^b}$.`, r`Pour tout réel $x$, $e^{2x}=2e^x$.`, r`L'équation $e^{x}=-1$ admet une solution réelle.`], answer: { type: "multi", correct: [0, 1] }, difficulty: 6 },
  ],
  "tle-exponentielle-p3-s3": [
    { title: r`Tableau de variations de l'exponentielle`, prompt: r`Le tableau de variations de la fonction exponentielle sur $\mathbb{R}$ indique que :`, type: "qcm", options: [r`la fonction est décroissante sur $\mathbb{R}$`, r`la fonction est croissante sur $\mathbb{R}$, avec $e^x\to0$ en $-\infty$ et $e^x\to+\infty$ en $+\infty$`, r`la fonction est croissante sur $\mathbb{R}$, avec $e^x\to-\infty$ en $-\infty$ et $e^x\to+\infty$ en $+\infty$`, r`la fonction est croissante sur $[0\,;\,+\infty[$ seulement`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Valeur de $e^x$ en $0$`, prompt: r`Soit $f(x)=e^x$. Que vaut $f(0)$ ?`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 1 },
    { title: r`Comparaison de $e^{0{,}1}$ et de $1{,}1$`, prompt: r`Vrai ou faux : $e^{0{,}1}>1{,}1$. Répondre par « vrai » ou « faux ».`, type: "short", answer: { type: "short", accepted: ["vrai"] }, difficulty: 1 },
    { title: r`Résolution de $e^x<1$`, prompt: r`L'ensemble des solutions de l'inéquation $e^x<1$ est un intervalle de la forme $]-\infty\,;\,a[$. Que vaut $a$ ?`, type: "numeric", answer: { type: "numeric", value: 0 }, difficulty: 1 },
    { title: r`Position de $e^x$ par rapport à $1+x$`, prompt: r`Pour tout réel $x$ non nul, on a :`, type: "qcm", options: [r`$e^x<1+x$`, r`$e^x=1+x$`, r`$e^x>1+x$`, r`$e^x\le x$, car $e^x$ est positif`], answer: { type: "qcm", correct: [2] }, difficulty: 2 },
    { title: r`Résolution de $e^x=1$`, prompt: r`L'équation $e^x=1$ admet pour solution :`, type: "qcm", options: [r`$x=0$`, r`$x=1$`, r`$x=e$`, r`aucune solution réelle`], answer: { type: "qcm", correct: [0] }, difficulty: 2 },
    { title: r`Résolution de $e^{x+1}=1$`, prompt: r`Résoudre dans $\mathbb{R}$ l'équation $e^{x+1}=1$. Donner la solution.`, type: "numeric", answer: { type: "numeric", value: -1 }, difficulty: 2 },
    { title: r`Asymptote $y=x$ en $+\infty$`, prompt: r`Vrai ou faux : la droite d'équation $y=x$ est une asymptote à la courbe de l'exponentielle en $+\infty$. Répondre par « vrai » ou « faux ».`, type: "short", answer: { type: "short", accepted: ["faux"] }, difficulty: 2 },
    { title: r`Résolution de $e^{2x-1}=e^3$`, prompt: r`Résoudre dans $\mathbb{R}$ l'équation $e^{2x-1}=e^3$. Donner la solution.`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 3 },
    { title: r`Lecture du tableau de variations`, prompt: r`Parmi les affirmations suivantes, lesquelles sont vraies ? Cocher toutes les bonnes réponses.`, type: "multi", options: [r`La fonction exponentielle est strictement croissante sur $\mathbb{R}$.`, r`Pour tout réel $x$, $e^x>0$.`, r`$\lim_{x\to-\infty} e^x=-\infty$`, r`$\lim_{x\to+\infty} e^x=+\infty$`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 3 },
    { title: r`Résolution de $e^{2x}\ge e^{x+1}$`, prompt: r`L'ensemble des solutions de l'inéquation $e^{2x}\ge e^{x+1}$ est :`, type: "qcm", options: [r`$x\le1$, car l'exponentielle inverse l'ordre`, r`$x\ge\frac{1}{2}$`, r`$x\ge-1$`, r`$x\ge1$`], answer: { type: "qcm", correct: [3] }, difficulty: 3 },
    { title: r`Annulation de la dérivée de $x e^x$`, prompt: r`Soit $f(x)=x e^x$. En quelle valeur la dérivée $f'(x)$ s'annule-t-elle ?`, type: "numeric", answer: { type: "numeric", value: -1 }, difficulty: 3 },
    { title: r`Croissance de $x\mapsto e^{2x}-e^x$`, prompt: r`Vrai ou faux : la fonction $f$ définie sur $\mathbb{R}$ par $f(x)=e^{2x}-e^x$ est croissante sur $\mathbb{R}$. Répondre par « vrai » ou « faux ».`, type: "short", answer: { type: "short", accepted: ["faux"] }, difficulty: 4 },
    { title: r`Maximum de $x\mapsto(2-x)e^x$`, prompt: r`Soit $f(x)=(2-x)e^x$. En quelle valeur de $x$ la fonction $f$ atteint-elle son maximum ?`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 4 },
    { title: r`Variations de fonctions exponentielles`, prompt: r`Parmi les affirmations suivantes, lesquelles sont vraies ? Cocher toutes les bonnes réponses.`, type: "multi", options: [r`La fonction $x\mapsto e^{-x}$ est strictement décroissante sur $\mathbb{R}$.`, r`La fonction $x\mapsto e^{2x}$ est strictement croissante sur $\mathbb{R}$.`, r`La dérivée de $x\mapsto x e^x$ est $x\mapsto(x+1)e^x$.`, r`La fonction $x\mapsto e^x$ est décroissante sur $]-\infty\,;\,0[$ puis croissante sur $]0\,;\,+\infty[$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 4 },
    { title: r`Signe de $\frac{e^x-1}{e^x+1}$`, prompt: r`L'ensemble des solutions de l'inéquation $\frac{e^x-1}{e^x+1}\ge0$ est :`, type: "qcm", options: [r`$]-\infty\,;\,0]$`, r`$[0\,;\,+\infty[$`, r`$[1\,;\,+\infty[$`, r`$\mathbb{R}$ tout entier`], answer: { type: "qcm", correct: [1] }, difficulty: 4 },
    { title: r`Minimum de $\frac{e^x}{x}$`, prompt: r`Soit $f(x)=\frac{e^x}{x}$ définie sur $]0\,;\,+\infty[$. En quelle valeur de $x$ la fonction $f$ atteint-elle son minimum ?`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 5 },
    { title: r`Minimum de $x\mapsto e^x-2x$`, prompt: r`Vrai ou faux : la fonction $f$ définie sur $\mathbb{R}$ par $f(x)=e^x-2x$ admet un minimum sur $\mathbb{R}$. Répondre par « vrai » ou « faux ».`, type: "short", answer: { type: "short", accepted: ["vrai"] }, difficulty: 5 },
    { title: r`Minimum de $e^{2x}-2e^x$`, prompt: r`Soit $f(x)=e^{2x}-2e^x$. Que vaut le minimum de $f$ sur $\mathbb{R}$ ?`, type: "numeric", answer: { type: "numeric", value: -1 }, difficulty: 6 },
    { title: r`Synthèse sur les variations`, prompt: r`Parmi les affirmations suivantes, lesquelles sont vraies ? Cocher toutes les bonnes réponses.`, type: "multi", options: [r`La fonction $x\mapsto x e^{-x}$ est strictement croissante sur $\mathbb{R}$.`, r`La fonction $x\mapsto(x-1)e^x$ est croissante sur $[0\,;\,+\infty[$.`, r`Pour tout réel $x$, $e^{2x}=e^x\times e^x$.`, r`L'équation $e^{2x}-e^x-2=0$ admet une unique solution réelle.`], answer: { type: "multi", correct: [1, 2, 3] }, difficulty: 6 },
  ],
  "1re-exponentielle-derivee-ax-s0": [
    { title: r`Dérivée de $f(x)=\mathrm{e}^{5x}$`, prompt: r`Soit $f$ la fonction définie sur $\mathbb{R}$ par $f(x)=\mathrm{e}^{5x}$. Calculer $f'(x)$.`, type: "expression", answer: { type: "expression", expected: "5*exp(5*x)", variable: "x" }, difficulty: 1 },
    { title: r`Dérivée de $x \mapsto \mathrm{e}^{-4x}$`, prompt: r`Soit $f$ la fonction définie sur $\mathbb{R}$ par $f(x)=\mathrm{e}^{-4x}$. Quelle est l'expression de $f'(x)$ ?`, type: "qcm", options: [r`$4\,\mathrm{e}^{-4x}$`, r`$-4\,\mathrm{e}^{-4x}$`, r`$-\mathrm{e}^{-4x}$`, r`$\mathrm{e}^{-4x}$`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Nombre dérivé en $0$ de $g(t)=4\,\mathrm{e}^{3t}$`, prompt: r`Soit $g$ la fonction définie sur $\mathbb{R}$ par $g(t)=4\,\mathrm{e}^{3t}$. Calculer $g'(0)$.`, type: "numeric", answer: { type: "numeric", value: 12 }, difficulty: 1 },
    { title: r`Variation de $x \mapsto \mathrm{e}^{-7x}$`, prompt: r`Soit $f$ la fonction définie sur $\mathbb{R}$ par $f(x)=\mathrm{e}^{-7x}$. La fonction $f$ est-elle croissante ou décroissante sur $\mathbb{R}$ ? Répondre par « croissante » ou par « décroissante ».`, type: "short", answer: { type: "short", accepted: ["décroissante"] }, difficulty: 1 },
    { title: r`Dérivée de $g(t)=-2\,\mathrm{e}^{-5t}$`, prompt: r`Soit $g$ la fonction définie sur $\mathbb{R}$ par $g(t)=-2\,\mathrm{e}^{-5t}$. Calculer $g'(t)$.`, type: "expression", answer: { type: "expression", expected: "10*exp(-5*t)", variable: "t" }, difficulty: 2 },
    { title: r`Dérivée de $x \mapsto \mathrm{e}^{3x/4}$`, prompt: r`Soit $f$ la fonction définie sur $\mathbb{R}$ par $f(x)=\mathrm{e}^{3x/4}$. Quelle est l'expression de $f'(x)$ ?`, type: "qcm", options: [r`$\dfrac{4}{3}\,\mathrm{e}^{3x/4}$`, r`$3\,\mathrm{e}^{3x/4}$`, r`$\dfrac{3}{4}\,\mathrm{e}^{3x/4}$`, r`$-\dfrac{3}{4}\,\mathrm{e}^{3x/4}$`], answer: { type: "qcm", correct: [2] }, difficulty: 2 },
    { title: r`Nombre dérivé en $0$ de $f(x)=2\,\mathrm{e}^{-3x}$`, prompt: r`Soit $f$ la fonction définie sur $\mathbb{R}$ par $f(x)=2\,\mathrm{e}^{-3x}$. Calculer $f'(0)$.`, type: "numeric", answer: { type: "numeric", value: -6 }, difficulty: 2 },
    { title: r`Vrai ou faux sur la dérivée de $\mathrm{e}^{2x+1}$`, prompt: r`Vrai ou faux : la dérivée de la fonction $x\mapsto \mathrm{e}^{2x+1}$ est la fonction $x\mapsto 2\,\mathrm{e}^{2x}$. Répondre par « vrai » ou par « faux ».`, type: "short", answer: { type: "short", accepted: ["faux"] }, difficulty: 2 },
    { title: r`Justification de la formule pour $a$ entier naturel`, prompt: r`Soit $n$ un entier naturel non nul et $f$ la fonction définie sur $\mathbb{R}$ par $f(x)=\mathrm{e}^{nx}$. On écrit $f(x)=\big(\mathrm{e}^{x}\big)^{n}$. Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`$f'(x)=\mathrm{e}^{nx}$ car la dérivée de $\mathrm{e}^{u}$ est $\mathrm{e}^{u}$.`, r`En dérivant $n$ facteurs égaux à $\mathrm{e}^{x}$, on obtient $f'(x)=n\,\mathrm{e}^{x}\big(\mathrm{e}^{x}\big)^{n-1}$.`, r`$n\,\mathrm{e}^{x}\big(\mathrm{e}^{x}\big)^{n-1}=n\,\mathrm{e}^{nx}$ pour tout réel $x$.`, r`Pour tout réel $x$, $f'(x)=n\,\mathrm{e}^{nx}$.`], answer: { type: "multi", correct: [1, 2, 3] }, difficulty: 3 },
    { title: r`Nombre dérivé en $0$ d'une différence d'exponentielles`, prompt: r`Soit $f$ la fonction définie sur $\mathbb{R}$ par $f(x)=\mathrm{e}^{2x}-3\,\mathrm{e}^{-x}$. Calculer $f'(0)$.`, type: "numeric", answer: { type: "numeric", value: 5 }, difficulty: 3 },
    { title: r`Dérivée de $3\,\mathrm{e}^{2x+1}-\mathrm{e}^{-4x}$`, prompt: r`Soit $f$ la fonction définie sur $\mathbb{R}$ par $f(x)=3\,\mathrm{e}^{2x+1}-\mathrm{e}^{-4x}$. Calculer $f'(x)$.`, type: "expression", answer: { type: "expression", expected: "6*exp(2*x+1)+4*exp(-4*x)", variable: "x" }, difficulty: 3 },
    { title: r`Reconnaître une dérivée correcte parmi quatre`, prompt: r`Pour chacune des fonctions suivantes, une dérivée est proposée. Pour quelle fonction la dérivée proposée est-elle correcte ?`, type: "qcm", options: [r`$f(x)=\mathrm{e}^{5x-1}$ et $f'(x)=5\,\mathrm{e}^{5x-1}$`, r`$f(x)=4\,\mathrm{e}^{2x}$ et $f'(x)=4\,\mathrm{e}^{2x}$`, r`$f(x)=\mathrm{e}^{-3x}$ et $f'(x)=3\,\mathrm{e}^{-3x}$`, r`$f(x)=\mathrm{e}^{7x}$ et $f'(x)=7x\,\mathrm{e}^{7x}$`], answer: { type: "qcm", correct: [0] }, difficulty: 3 },
    { title: r`Simplifier une expression avant de dériver`, prompt: r`Soit $f$ la fonction définie sur $\mathbb{R}$ par $f(x)=\dfrac{\mathrm{e}^{5x}\,\mathrm{e}^{-2x}}{\mathrm{e}^{4x}}$. Montrer que $f$ s'écrit sous la forme $x\mapsto \mathrm{e}^{ax}$ pour un réel $a$ à préciser, puis calculer $f'(x)$.`, type: "expression", answer: { type: "expression", expected: "-exp(-x)", variable: "x" }, difficulty: 4 },
    { title: r`Retrouver $a$ et $b$ à partir de deux valeurs`, prompt: r`Soit $a$ et $b$ deux nombres réels et $f$ la fonction définie sur $\mathbb{R}$ par $f(x)=\mathrm{e}^{ax+b}$. On sait que $f(0)=\mathrm{e}^{2}$ et que $f'(0)=-2\,\mathrm{e}^{2}$. Calculer $f'(1)$.`, type: "numeric", answer: { type: "numeric", value: -2 }, difficulty: 4 },
    { title: r`Tangente en $0$ coupant l'axe des abscisses en $1/3$`, prompt: r`Soit $a$ un réel non nul et $f$ la fonction définie sur $\mathbb{R}$ par $f(x)=\mathrm{e}^{ax}$. La tangente à la courbe de $f$ au point d'abscisse $0$ coupe l'axe des abscisses au point d'abscisse $\dfrac{1}{3}$. Que vaut $f'(0)$ ?`, type: "qcm", options: [r`$-\dfrac{1}{3}$`, r`$-3$`, r`$\dfrac{1}{3}$`, r`$-1$`], answer: { type: "qcm", correct: [1] }, difficulty: 4 },
    { title: r`Signe de la dérivée et variations de $x \mapsto \mathrm{e}^{ax}$`, prompt: r`Soit $a$ un réel non nul et $f$ la fonction définie sur $\mathbb{R}$ par $f(x)=\mathrm{e}^{ax}$. Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`Si $a>0$, alors $f$ est strictement croissante sur $\mathbb{R}$.`, r`Si $a<0$, alors $f$ est strictement décroissante sur $\mathbb{R}$.`, r`Pour tout réel $x$, $f'(x)$ a le même signe que $x$.`, r`Si $a<0$, alors $f'(x)<0$ pour tout réel $x$.`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 4 },
    { title: r`Aire du triangle formé par une tangente et les axes`, prompt: r`Soit $f$ la fonction définie sur $\mathbb{R}$ par $f(x)=\mathrm{e}^{-4x}$ et $T$ la tangente à la courbe de $f$ au point d'abscisse $0$. La droite $T$ coupe l'axe des ordonnées en $B$ et l'axe des abscisses en $A$. Le point $O$ est l'origine du repère. Calculer l'aire du triangle $OAB$.`, type: "numeric", answer: { type: "numeric", value: 0.125 }, difficulty: 5 },
    { title: r`Développer avant de dériver une somme d'exponentielles`, prompt: r`Soit $f$ la fonction définie sur $\mathbb{R}$ par $f(x)=\left(\mathrm{e}^{2x}+\mathrm{e}^{-2x}\right)^{2}$. Développer $f(x)$ à l'aide des règles de calcul sur les exponentielles, puis calculer $f'(x)$.`, type: "expression", answer: { type: "expression", expected: "4*exp(4*x)-4*exp(-4*x)", variable: "x" }, difficulty: 5 },
    { title: r`Tangente et étude d'une combinaison d'exponentielles`, prompt: r`Soit $f$ la fonction définie sur $\mathbb{R}$ par $f(x)=\mathrm{e}^{2x}-2\,\mathrm{e}^{-x}$. On note $T$ la tangente à la courbe de $f$ au point d'abscisse $0$. 1. Calculer $f'(x)$ puis $f'(0)$. 2. Déterminer $f(0)$ et une équation de $T$. 3. La droite $T$ coupe l'axe des abscisses au point d'abscisse $x_0$. Calculer $x_0$.`, type: "numeric", answer: { type: "numeric", value: 0.25 }, difficulty: 6 },
    { title: r`Dérivée d'une fonction de la forme $1/\mathrm{e}^{3x}$`, prompt: r`Soit $f$ la fonction définie sur $\mathbb{R}$ par $f(x)=\dfrac{1}{\mathrm{e}^{3x}}$. En écrivant $f(x)$ sous la forme $\mathrm{e}^{ax}$, quelle est l'expression de $f'(x)$ ?`, type: "qcm", options: [r`$\dfrac{3}{\mathrm{e}^{3x}}$`, r`$-\dfrac{1}{\mathrm{e}^{3x}}$`, r`$\dfrac{1}{3\,\mathrm{e}^{3x}}$`, r`$-\dfrac{3}{\mathrm{e}^{3x}}$`], answer: { type: "qcm", correct: [3] }, difficulty: 6 },
  ],
  "1re-exponentielle-derivee-ax-s1": [
    { title: r`Sens de variation d'une exponentielle de coefficient négatif`, prompt: r`Soit $f$ la fonction définie sur $\mathbb{R}$ par $f(x)=\mathrm{e}^{-4x}$. La fonction $f$ est :`, type: "qcm", options: [r`strictement croissante sur $\mathbb{R}$`, r`strictement décroissante sur $\mathbb{R}$`, r`constante égale à $1$ sur $\mathbb{R}$`, r`décroissante sur $[0\,;\,+\infty[$ seulement`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Pente de la tangente à l'origine`, prompt: r`Soit $f$ la fonction définie sur $\mathbb{R}$ par $f(x)=\mathrm{e}^{-3x}$. Quel est le coefficient directeur de la tangente à la courbe de $f$ au point d'abscisse $0$ ?`, type: "numeric", answer: { type: "numeric", value: -3 }, difficulty: 1 },
    { title: r`Équation de la tangente à l'origine pour un coefficient négatif`, prompt: r`Soit $f$ la fonction définie sur $\mathbb{R}$ par $f(x)=\mathrm{e}^{-2x}$. La tangente à la courbe de $f$ au point d'abscisse $0$ a pour équation :`, type: "qcm", options: [r`$y=1-2x$`, r`$y=-2x$`, r`$y=1+2x$`, r`$y=-2x+2$`], answer: { type: "qcm", correct: [0] }, difficulty: 1 },
    { title: r`Cas du coefficient nul`, prompt: r`Vrai ou faux : la fonction $f$ définie sur $\mathbb{R}$ par $f(x)=\mathrm{e}^{0x}$ est strictement croissante sur $\mathbb{R}$. Répondre par « vrai » ou par « faux ».`, type: "short", answer: { type: "short", accepted: ["faux"] }, difficulty: 1 },
    { title: r`Analyse des variations pour un coefficient strictement négatif`, prompt: r`Soit $a=-\frac{1}{2}$ et $f$ la fonction définie sur $\mathbb{R}$ par $f(x)=\mathrm{e}^{ax}$. Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`$f'(x)=-\frac{1}{2}\mathrm{e}^{-x/2}$ pour tout réel $x$.`, r`$f$ est strictement décroissante sur $\mathbb{R}$.`, r`$f'(x)<0$ pour tout réel $x$.`, r`La courbe de $f$ traverse l'axe des abscisses au point d'abscisse $0$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 2 },
    { title: r`Tangente à l'origine pour une somme avec une fonction affine`, prompt: r`Soit $f$ la fonction définie sur $\mathbb{R}$ par $f(x)=\mathrm{e}^{2x}+3x$. Quel est le coefficient directeur de la tangente à la courbe de $f$ au point d'abscisse $0$ ?`, type: "numeric", answer: { type: "numeric", value: 5 }, difficulty: 2 },
    { title: r`Dérivée d'un produit par une exponentielle`, prompt: r`Soit $f$ la fonction définie sur $\mathbb{R}$ par $f(x)=x\,\mathrm{e}^{3x}$. Donner l'expression de $f'(x)$.`, type: "expression", answer: { type: "expression", expected: "(3*x+1)*exp(3*x)", variable: "x" }, difficulty: 2 },
    { title: r`Intervalle de croissance d'un produit affine-exponentiel`, prompt: r`Soit $f$ la fonction définie sur $\mathbb{R}$ par $f(x)=(x+2)\mathrm{e}^{-x}$. Sur quel intervalle $f$ est-elle strictement croissante ?`, type: "qcm", options: [r`$]-\infty\,;\,-2]$`, r`$[0\,;\,+\infty[$`, r`$\mathbb{R}$`, r`$]-\infty\,;\,-1]$`], answer: { type: "qcm", correct: [3] }, difficulty: 2 },
    { title: r`Tangente passant par l'origine`, prompt: r`Soit $f$ la fonction définie sur $\mathbb{R}$ par $f(x)=\mathrm{e}^{2x}$. Pour quel réel $x_0$ la tangente à la courbe de $f$ au point d'abscisse $x_0$ passe-t-elle par l'origine du repère ?`, type: "numeric", answer: { type: "numeric", value: 0.5 }, difficulty: 3 },
    { title: r`Comportement asymptotique d'une exponentielle décroissante`, prompt: r`Soit $f$ la fonction définie sur $\mathbb{R}$ par $f(x)=\mathrm{e}^{-5x}$. Après avoir justifié son sens de variation sur $\mathbb{R}$, déterminer $\lim_{x\to+\infty} f(x)$.`, type: "short", answer: { type: "short", accepted: ["0"] }, difficulty: 3 },
    { title: r`Dérivée d'un quotient de deux exponentielles`, prompt: r`Soit $f$ la fonction définie sur $\mathbb{R}$ par $f(x)=\dfrac{\mathrm{e}^{2x}-1}{\mathrm{e}^{2x}+1}$. Justifier que $f$ est dérivable sur $\mathbb{R}$, puis donner l'expression de $f'(x)$.`, type: "expression", answer: { type: "expression", expected: "4*exp(2*x)/(exp(2*x)+1)^2", variable: "x" }, difficulty: 3 },
    { title: r`Comparaison de la vitesse de décroissance vers zéro`, prompt: r`On considère les quatre fonctions définies sur $\mathbb{R}$ par $f_1(x)=\mathrm{e}^{-0{,}25x}$, $f_2(x)=\mathrm{e}^{-0{,}5x}$, $f_3(x)=\mathrm{e}^{-4x}$ et $f_4(x)=\mathrm{e}^{-x}$. Quand $x$ tend vers $+\infty$, laquelle de leurs courbes se rapproche le plus rapidement de l'axe des abscisses ?`, type: "qcm", options: [r`La courbe de $f_1$`, r`La courbe de $f_2$`, r`La courbe de $f_3$`, r`La courbe de $f_4$`], answer: { type: "qcm", correct: [2] }, difficulty: 3 },
    { title: r`Tableau de variations d'un produit quadratique-exponentiel`, prompt: r`Soit $f$ la fonction définie sur $\mathbb{R}$ par $f(x)=(x^2+3x+1)\mathrm{e}^{-x}$. Parmi les propositions suivantes, laquelle décrit correctement les variations de $f$ sur $\mathbb{R}$ ?`, type: "qcm", options: [r`$f$ est strictement croissante sur $\mathbb{R}$.`, r`$f$ est strictement décroissante sur $\mathbb{R}$.`, r`$f$ est strictement décroissante sur $[-2\,;\,1]$ et strictement croissante sur $]-\infty\,;\,-2]$ et sur $[1\,;\,+\infty[$.`, r`$f$ est strictement croissante sur $[-2\,;\,1]$ et strictement décroissante sur $]-\infty\,;\,-2]$ et sur $[1\,;\,+\infty[$.`], answer: { type: "qcm", correct: [3] }, difficulty: 4 },
    { title: r`Somme des abscisses des tangentes horizontales`, prompt: r`Soit $f$ la fonction définie sur $\mathbb{R}$ par $f(x)=(2x^2-3x)\mathrm{e}^{-x}$. La courbe de $f$ admet deux tangentes horizontales. Quelle est la somme des abscisses de leurs points de contact ?`, type: "numeric", answer: { type: "numeric", value: 3.5 }, difficulty: 4 },
    { title: r`Existence d'une tangente de pente donnée`, prompt: r`Soit $f$ la fonction définie sur $\mathbb{R}$ par $f(x)=(x+2)\mathrm{e}^{-x}$. Existe-t-il un réel $x$ tel que la tangente à la courbe de $f$ au point d'abscisse $x$ soit parallèle à la droite d'équation $y=-2x$ ? Répondre par « oui » ou par « non ».`, type: "short", answer: { type: "short", accepted: ["non"] }, difficulty: 4 },
    { title: r`Deux tangentes perpendiculaires en zéro`, prompt: r`Dans un repère orthonormé, on considère les courbes $\mathcal{C}_a$ et $\mathcal{C}_b$ d'équations respectives $y=\mathrm{e}^{ax}$ et $y=\mathrm{e}^{bx}$, où $a$ et $b$ sont deux réels non nuls. La tangente à $\mathcal{C}_b$ au point d'abscisse $0$ passe par le point de coordonnées $(2\,;\,0)$, et les tangentes à $\mathcal{C}_a$ et $\mathcal{C}_b$ au point d'abscisse $0$ sont perpendiculaires. Que vaut $a+b$ ?`, type: "numeric", answer: { type: "numeric", value: 1.5 }, difficulty: 4 },
    { title: r`Condition sur un paramètre pour la stricte croissance`, prompt: r`Pour tout réel $m$, on pose $f_m(x)=\mathrm{e}^{2x}-m\mathrm{e}^{x}$ pour $x\in\mathbb{R}$. À quelle condition sur $m$ la fonction $f_m$ est-elle strictement croissante sur $\mathbb{R}$ ?`, type: "qcm", options: [r`$m<0$`, r`$m\le 0$`, r`$m\ge 0$`, r`$0\le m\le 2$`], answer: { type: "qcm", correct: [1] }, difficulty: 5 },
    { title: r`Étude complète d'un produit affine-exponentiel`, prompt: r`Soit $f$ la fonction définie sur $\mathbb{R}$ par $f(x)=(x+1)\mathrm{e}^{-2x}$. On note $\mathcal{C}$ sa courbe dans un repère orthonormé. 1. Justifier que $f$ est dérivable sur $\mathbb{R}$ et calculer $f'(x)$. 2. Dresser le tableau de variations de $f$ sur $\mathbb{R}$. 3. Déterminer une équation de la tangente à $\mathcal{C}$ au point d'abscisse $0$. 4. Déterminer la valeur exacte du maximum de $f$ sur $\mathbb{R}$.`, type: "expression", answer: { type: "expression", expected: "e/2", variable: "x" }, difficulty: 5 },
    { title: r`Synthèse sur une fonction affine multipliée par une exponentielle`, prompt: r`Soit $f$ la fonction définie sur $\mathbb{R}$ par $f(x)=(x-2)\mathrm{e}^{-x}$. Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`Pour tout réel $x$, $f'(x)=(3-x)\mathrm{e}^{-x}$.`, r`$f$ est strictement croissante sur $]-\infty\,;\,3]$ et strictement décroissante sur $[3\,;\,+\infty[$.`, r`La tangente à la courbe de $f$ au point d'abscisse $0$ a pour équation $y=3x+2$.`, r`Le maximum de $f$ sur $\mathbb{R}$ vaut $\mathrm{e}^{-3}$.`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 6 },
    { title: r`Étude synthétique d'un produit quadratique-exponentiel`, prompt: r`Soit $h$ la fonction définie sur $\mathbb{R}$ par $h(x)=(x^2-3x+3)\mathrm{e}^{-x}$. Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`Pour tout réel $x$, $h'(x)=-(x-2)(x-3)\mathrm{e}^{-x}$.`, r`$h$ est strictement croissante sur $[2\,;\,+\infty[$.`, r`$h$ admet un minimum local au point d'abscisse $3$.`, r`La tangente à la courbe de $h$ au point d'abscisse $0$ a pour équation $y=3-6x$.`], answer: { type: "multi", correct: [0, 3] }, difficulty: 6 },
  ],
  "1re-exponentielle-derivee-ax-s3": [
    { title: r`Dérivée de $\mathrm{e}^{-3x}$ en $0$`, prompt: r`Soit $f$ la fonction définie sur $\mathbb{R}$ par $f(x)=\mathrm{e}^{-3x}$. Calculer $f'(0)$.`, type: "numeric", answer: { type: "numeric", value: -3 }, difficulty: 1 },
    { title: r`Dérivée d'une somme de deux exponentielles`, prompt: r`Quelle est la fonction dérivée de $g(x)=\mathrm{e}^{5x}-\mathrm{e}^{-2x}$ définie sur $\mathbb{R}$ ?`, type: "qcm", options: [r`$5\,\mathrm{e}^{5x}-2\,\mathrm{e}^{-2x}$`, r`$\mathrm{e}^{5x}+\mathrm{e}^{-2x}$`, r`$5\,\mathrm{e}^{5x}+2\,\mathrm{e}^{-2x}$`, r`$5\,\mathrm{e}^{5x}-2\,\mathrm{e}^{2x}$`], answer: { type: "qcm", correct: [2] }, difficulty: 1 },
    { title: r`Dérivée de $x\,\mathrm{e}^{x}$`, prompt: r`Donner l'expression de la dérivée de la fonction $f$ définie sur $\mathbb{R}$ par $f(x)=x\,\mathrm{e}^{x}$.`, type: "expression", answer: { type: "expression", expected: "(x+1)*e^x", variable: "x" }, difficulty: 1 },
    { title: r`Vrai ou faux sur la dérivée de $\mathrm{e}^{2x}$`, prompt: r`Vrai ou faux : la dérivée de la fonction $x\mapsto \mathrm{e}^{2x}$ est $x\mapsto 2x\,\mathrm{e}^{2x}$. Répondre par « vrai » ou par « faux ».`, type: "short", answer: { type: "short", accepted: ["faux"] }, difficulty: 1 },
    { title: r`Minimum de $\mathrm{e}^{2x}-4\,\mathrm{e}^{x}$`, prompt: r`Soit $f$ la fonction définie sur $\mathbb{R}$ par $f(x)=\mathrm{e}^{2x}-4\,\mathrm{e}^{x}$. Quelle est la valeur de son minimum sur $\mathbb{R}$ ?`, type: "numeric", answer: { type: "numeric", value: -4 }, difficulty: 2 },
    { title: r`Dérivée d'un quotient d'exponentielles`, prompt: r`Soit $g$ la fonction définie sur $\mathbb{R}$ par $g(x)=\dfrac{\mathrm{e}^{x}}{\mathrm{e}^{x}+1}$. Quelle est l'expression de $g'(x)$ ?`, type: "qcm", options: [r`$\dfrac{\mathrm{e}^{x}}{\left(\mathrm{e}^{x}+1\right)^{2}}$`, r`$\dfrac{1}{\left(\mathrm{e}^{x}+1\right)^{2}}$`, r`$\dfrac{\mathrm{e}^{2x}}{\left(\mathrm{e}^{x}+1\right)^{2}}$`, r`$\dfrac{\mathrm{e}^{x}}{\mathrm{e}^{x}+1}$`], answer: { type: "qcm", correct: [0] }, difficulty: 2 },
    { title: r`Dérivée de $(2-x)\mathrm{e}^{x}$`, prompt: r`Donner l'expression de la dérivée de la fonction $f$ définie sur $\mathbb{R}$ par $f(x)=(2-x)\,\mathrm{e}^{x}$.`, type: "expression", answer: { type: "expression", expected: "(1-x)*e^x", variable: "x" }, difficulty: 2 },
    { title: r`Signe de la dérivée de $\mathrm{e}^{-3x}$`, prompt: r`Soit $f$ la fonction définie sur $\mathbb{R}$ par $f(x)=\mathrm{e}^{-3x}$. Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`$f'(x)=-3\,\mathrm{e}^{-3x}$ pour tout réel $x$.`, r`$f'(x)=3\,\mathrm{e}^{-3x}$ pour tout réel $x$.`, r`Pour tout réel $x$, $f'(x)<0$.`, r`$f$ est strictement croissante sur $\mathbb{R}$.`], answer: { type: "multi", correct: [0, 2] }, difficulty: 2 },
    { title: r`Abscisse du maximum de $(x+2)\mathrm{e}^{-x}$`, prompt: r`Soit $f$ la fonction définie sur $\mathbb{R}$ par $f(x)=(x+2)\,\mathrm{e}^{-x}$. En quelle valeur de $x$ la fonction $f$ atteint-elle son maximum ?`, type: "numeric", answer: { type: "numeric", value: -1 }, difficulty: 3 },
    { title: r`Variations de $\mathrm{e}^{2x}-\mathrm{e}^{-2x}$`, prompt: r`Soit $f$ la fonction définie sur $\mathbb{R}$ par $f(x)=\mathrm{e}^{2x}-\mathrm{e}^{-2x}$. Quelle est l'affirmation correcte sur les variations de $f$ ?`, type: "qcm", options: [r`$f$ est strictement décroissante sur $\mathbb{R}$.`, r`$f$ est strictement croissante sur $\mathbb{R}$.`, r`$f$ est décroissante sur $]-\infty\,;\,0]$ et croissante sur $[0\,;\,+\infty[$.`, r`$f$ est croissante sur $]-\infty\,;\,0]$ et décroissante sur $[0\,;\,+\infty[$.`], answer: { type: "qcm", correct: [1] }, difficulty: 3 },
    { title: r`Maximum de $\mathrm{e}^{2x}-2\,\mathrm{e}^{4x}$`, prompt: r`Soit $f$ la fonction définie sur $\mathbb{R}$ par $f(x)=\mathrm{e}^{2x}-2\,\mathrm{e}^{4x}$. Quelle est la valeur de son maximum sur $\mathbb{R}$ ?`, type: "numeric", answer: { type: "numeric", value: 0.125 }, difficulty: 3 },
    { title: r`Dérivées strictement positives sur $\mathbb{R}$`, prompt: r`Parmi les fonctions suivantes, lesquelles ont une dérivée strictement positive sur $\mathbb{R}$ ?`, type: "multi", options: [r`$x\mapsto x+\mathrm{e}^{2x}$`, r`$x\mapsto \mathrm{e}^{3x}$`, r`$x\mapsto x-\mathrm{e}^{-x}$`, r`$x\mapsto \mathrm{e}^{2x}-x$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 3 },
    { title: r`Variations de $(x^2-3)\mathrm{e}^{x}$`, prompt: r`Soit $f$ la fonction définie sur $\mathbb{R}$ par $f(x)=(x^2-3)\,\mathrm{e}^{x}$. Quelle est l'affirmation correcte sur les variations de $f$ ?`, type: "qcm", options: [r`$f$ est croissante sur $]-\infty\,;\,-3]$, décroissante sur $[-3\,;\,1]$ et croissante sur $[1\,;\,+\infty[$.`, r`$f$ est décroissante sur $]-\infty\,;\,-3]$, croissante sur $[-3\,;\,1]$ et décroissante sur $[1\,;\,+\infty[$.`, r`$f$ est croissante sur $]-\infty\,;\,1]$ et décroissante sur $[1\,;\,+\infty[$.`, r`$f$ est strictement croissante sur $\mathbb{R}$.`], answer: { type: "qcm", correct: [0] }, difficulty: 4 },
    { title: r`Maximum du quotient $\mathrm{e}^{x}/(\mathrm{e}^{2x}+1)$`, prompt: r`Soit $f$ la fonction définie sur $\mathbb{R}$ par $f(x)=\dfrac{\mathrm{e}^{x}}{\mathrm{e}^{2x}+1}$. Quelle est la valeur de son maximum sur $\mathbb{R}$ ?`, type: "numeric", answer: { type: "numeric", value: 0.5 }, difficulty: 4 },
    { title: r`Paramètre $a$ pour un minimum égal à $-9$`, prompt: r`Soit $a$ un réel strictement positif. La fonction $f_a$ définie sur $\mathbb{R}$ par $f_a(x)=\mathrm{e}^{2x}-a\,\mathrm{e}^{x}$ admet un minimum sur $\mathbb{R}$. Quelle est la valeur de $a$ pour laquelle ce minimum vaut $-9$ ?`, type: "numeric", answer: { type: "numeric", value: 6 }, difficulty: 4 },
    { title: r`Dérivée du quotient $\mathrm{e}^{x}/(\mathrm{e}^{x}-1)$`, prompt: r`Soit $f$ la fonction définie sur $\mathbb{R}\setminus\{0\}$ par $f(x)=\dfrac{\mathrm{e}^{x}}{\mathrm{e}^{x}-1}$. Donner l'expression de $f'(x)$.`, type: "expression", answer: { type: "expression", expected: "-e^x/(e^x-1)^2", variable: "x" }, difficulty: 4 },
    { title: r`Sens de variation de $\mathrm{e}^{2x}-2x\,\mathrm{e}^{x}$`, prompt: r`Soit $f$ la fonction définie sur $\mathbb{R}$ par $f(x)=\mathrm{e}^{2x}-2x\,\mathrm{e}^{x}$. Quelle est l'affirmation correcte sur les variations de $f$ ?`, type: "qcm", options: [r`$f$ est strictement croissante sur $\mathbb{R}$.`, r`$f$ est strictement décroissante sur $\mathbb{R}$.`, r`$f$ est décroissante sur $]-\infty\,;\,0]$ et croissante sur $[0\,;\,+\infty[$.`, r`$f$ est croissante sur $]-\infty\,;\,0]$ et décroissante sur $[0\,;\,+\infty[$.`], answer: { type: "qcm", correct: [0] }, difficulty: 5 },
    { title: r`Minimum de $\mathrm{e}^{2x}-\mathrm{e}^{x}+\mathrm{e}^{-x}$`, prompt: r`Soit $f$ la fonction définie sur $\mathbb{R}$ par $f(x)=\mathrm{e}^{2x}-\mathrm{e}^{x}+\mathrm{e}^{-x}$. Quelle est la valeur de son minimum sur $\mathbb{R}$ ?`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 5 },
    { title: r`Étude complète de $(x+1)^2\mathrm{e}^{x}$`, prompt: r`Soit $f$ la fonction définie sur $\mathbb{R}$ par $f(x)=(x+1)^{2}\mathrm{e}^{x}$. Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`$f'(x)=(x+1)(x+3)\mathrm{e}^{x}$ pour tout réel $x$.`, r`$f$ est strictement croissante sur $[-3\,;\,-1]$.`, r`$f$ admet un maximum local en $x=-3$.`, r`$f'(x)=(x+1)^{2}\mathrm{e}^{x}$ pour tout réel $x$.`], answer: { type: "multi", correct: [0, 2] }, difficulty: 6 },
    { title: r`Résolution de $f(x)=2$ pour $(x^2-2x+2)\mathrm{e}^{-x}$`, prompt: r`Soit $f$ la fonction définie sur $\mathbb{R}$ par $f(x)=(x^{2}-2x+2)\mathrm{e}^{-x}$. Après avoir justifié que $f$ est strictement décroissante sur $\mathbb{R}$, résoudre l'équation $f(x)=2$. Quelle est la solution de cette équation ?`, type: "numeric", answer: { type: "numeric", value: 0 }, difficulty: 6 },
  ],
  "tle-exponentielle-p6-s0": [
    { title: r`Équivalence $e^A=e^B$`, prompt: r`Pour tous réels $A$ et $B$, $e^A=e^B$ équivaut à :`, type: "qcm", options: [r`$A=B$`, r`$A+B=0$`, r`$A=e^B$`, r`$A=-B$`], answer: { type: "qcm", correct: [0] }, difficulty: 1 },
    { title: r`Équivalence $e^A<e^B$`, prompt: r`Pour tous réels $A$ et $B$, $e^A<e^B$ équivaut à :`, type: "qcm", options: [r`$A>B$`, r`$A<B$`, r`$A\le B$`, r`$A=B$`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Résoudre $e^x=e^3$`, prompt: r`Combien vaut la solution de l'équation $e^x=e^3$ ?`, type: "numeric", answer: { type: "numeric", value: 3 }, difficulty: 1 },
    { title: r`Équation $e^x=-2$`, prompt: r`Vrai ou faux : l'équation $e^x=-2$ n'admet aucune solution dans $\mathbb{R}$. Répondre vrai ou faux.`, type: "short", answer: { type: "short", accepted: ["vrai"] }, difficulty: 1 },
    { title: r`Résoudre $e^x=1$`, prompt: r`Quelle est la solution de l'équation $e^x=1$ ?`, type: "qcm", options: [r`$x=1$`, r`$x=e$`, r`$x=0$`, r`aucune solution`], answer: { type: "qcm", correct: [2] }, difficulty: 2 },
    { title: r`Résoudre $e^{2x-1}=e^3$`, prompt: r`Quelle est la solution de l'équation $e^{2x-1}=e^3$ ?`, type: "qcm", options: [r`$x=1$`, r`$x=2$`, r`$x=3$`, r`$x=4$`], answer: { type: "qcm", correct: [1] }, difficulty: 2 },
    { title: r`Résoudre $e^x=e^{-4}$`, prompt: r`Combien vaut la solution de l'équation $e^x=e^{-4}$ ?`, type: "numeric", answer: { type: "numeric", value: -4 }, difficulty: 2 },
    { title: r`Équivalence $e^A\le B$`, prompt: r`Pour $B>0$, l'inéquation $e^A\le B$ équivaut à :`, type: "qcm", options: [r`$A\ge\ln B$`, r`$A\le B$`, r`$A\le e^B$`, r`$A\le\ln B$`], answer: { type: "qcm", correct: [3] }, difficulty: 2 },
    { title: r`Solution de $e^x=0$`, prompt: r`Vrai ou faux : l'équation $e^x=0$ admet une unique solution $x=0$. Répondre vrai ou faux.`, type: "short", answer: { type: "short", accepted: ["faux"] }, difficulty: 3 },
    { title: r`Résoudre $e^{3x}=e^{x+4}$`, prompt: r`Quelle est la solution de l'équation $e^{3x}=e^{x+4}$ ?`, type: "qcm", options: [r`$x=1$`, r`$x=-2$`, r`$x=2$`, r`$x=4$`], answer: { type: "qcm", correct: [2] }, difficulty: 3 },
    { title: r`Résoudre $e^{2x+1}=e^5$`, prompt: r`Combien vaut la solution de l'équation $e^{2x+1}=e^5$ ?`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 3 },
    { title: r`Résoudre $e^{x^2}=e^{2x}$`, prompt: r`L'ensemble des solutions de l'équation $e^{x^2}=e^{2x}$ est :`, type: "qcm", options: [r`$\{0\,;\,2\}$`, r`$\{0\}$`, r`$\{2\}$`, r`$\{0\,;\,-2\}$`], answer: { type: "qcm", correct: [0] }, difficulty: 3 },
    { title: r`Résoudre $e^{2x}=e^x$`, prompt: r`Combien vaut la solution de l'équation $e^{2x}=e^x$ ?`, type: "numeric", answer: { type: "numeric", value: 0 }, difficulty: 4 },
    { title: r`Résoudre $e^x\le1$`, prompt: r`L'inéquation $e^x\le1$ a pour ensemble de solutions $x\le$ ... (répondre par un nombre).`, type: "short", answer: { type: "short", accepted: ["0"] }, difficulty: 4 },
    { title: r`Propriétés de l'exponentielle`, prompt: r`Parmi les affirmations suivantes, lesquelles sont vraies ? (Plusieurs réponses possibles.)`, type: "multi", options: [r`Pour tous réels $A$ et $B$, $e^A=e^B$ équivaut à $A=B$.`, r`Pour tous réels $A$ et $B$, $e^A<e^B$ équivaut à $A<B$.`, r`L'équation $e^x=-2$ n'a aucune solution dans $\mathbb{R}$.`, r`Pour tout réel $x$, $e^x\le0$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 4 },
    { title: r`Résoudre $e^{2x}\le e^{x+3}$`, prompt: r`L'ensemble des solutions de l'inéquation $e^{2x}\le e^{x+3}$ est :`, type: "qcm", options: [r`$x\le3$`, r`$x\ge3$`, r`$x\le-3$`, r`$x\ge-3$`], answer: { type: "qcm", correct: [0] }, difficulty: 4 },
    { title: r`Résoudre $e^{x+1}=e^{2x-3}$`, prompt: r`Combien vaut la solution de l'équation $e^{x+1}=e^{2x-3}$ ?`, type: "numeric", answer: { type: "numeric", value: 4 }, difficulty: 5 },
    { title: r`Inéquations exponentielles usuelles`, prompt: r`Parmi les affirmations suivantes, lesquelles sont vraies ? (Plusieurs réponses possibles.)`, type: "multi", options: [r`L'inéquation $e^x>1$ a pour solutions $x>0$.`, r`L'inéquation $e^x\le e^2$ a pour solutions $x\le2$.`, r`L'inéquation $e^{2x}<e^4$ a pour solutions $x<2$.`, r`L'équation $e^x=0$ a pour solution $x=0$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 5 },
    { title: r`Résoudre $e^x=e^{-2}$`, prompt: r`Combien vaut la solution de l'équation $e^x=e^{-2}$ ?`, type: "numeric", answer: { type: "numeric", value: -2 }, difficulty: 6 },
    { title: r`Synthèse sur le principe exponentiel`, prompt: r`Parmi les affirmations suivantes, lesquelles sont vraies ? (Plusieurs réponses possibles.)`, type: "multi", options: [r`La fonction $\exp$ est strictement croissante sur $\mathbb{R}$.`, r`Pour tous réels $A$ et $B$, $e^A\ge e^B$ équivaut à $A\ge B$.`, r`Pour $B>0$, $e^A\le B$ équivaut à $A\le\ln B$.`, r`L'équation $e^x=-2$ admet la solution $x=\ln(-2)$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 6 },
  ],
  "tle-exponentielle-p6-s1": [
    { title: r`Changement de variable dans $e^{2x}-3e^x+2=0$`, prompt: r`Dans l'équation $e^{2x}-3e^x+2=0$, en posant $X=e^x$, on obtient :`, type: "qcm", options: [r`$X^2-3X+2=0$`, r`$2X-3X+2=0$`, r`$X^2-3X+2e^x=0$`, r`$X^2-3X+2\le0$`], answer: { type: "qcm", correct: [0] }, difficulty: 1 },
    { title: r`Condition sur $X=e^x$`, prompt: r`Lorsqu'on pose $X=e^x$ pour résoudre une équation exponentielle, quelle condition doit vérifier $X$ ?`, type: "qcm", options: [r`$X\in\mathbb{R}$`, r`$X\ge1$`, r`$X>0$`, r`$X<0$`], answer: { type: "qcm", correct: [2] }, difficulty: 1 },
    { title: r`Valeur de $X=e^x$ en $x=0$`, prompt: r`Dans le changement de variable $X=e^x$, combien vaut $X$ lorsque $x=0$ ?`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 1 },
    { title: r`Condition $X>0$`, prompt: r`Vrai ou faux : dans le changement de variable $X=e^x$, on doit garder seulement les solutions $X>0$. Répondre vrai ou faux.`, type: "short", answer: { type: "short", accepted: ["vrai"] }, difficulty: 1 },
    { title: r`Résoudre $e^{2x}-3e^x+2=0$`, prompt: r`L'ensemble des solutions de l'équation $e^{2x}-3e^x+2=0$ est :`, type: "qcm", options: [r`$\{0\,;\,\ln2\}$`, r`$\{\ln1\,;\,\ln3\}$`, r`$\{1\,;\,2\}$`, r`$\{0\,;\,2\}$`], answer: { type: "qcm", correct: [0] }, difficulty: 2 },
    { title: r`Résoudre $e^{2x}-e^x=0$`, prompt: r`L'ensemble des solutions de l'équation $e^{2x}-e^x=0$ est :`, type: "qcm", options: [r`$\{1\}$`, r`$\{0\}$`, r`$\{0\,;\,1\}$`, r`$\mathbb{R}$`], answer: { type: "qcm", correct: [1] }, difficulty: 2 },
    { title: r`Racines positives de $X^2-5X+6=0$`, prompt: r`Combien y a-t-il de solutions réelles $X>0$ à l'équation $X^2-5X+6=0$ ?`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 2 },
    { title: r`Résoudre $e^{2x}-e^x-2=0$`, prompt: r`Quelle est la solution de l'équation $e^{2x}-e^x-2=0$ ?`, type: "qcm", options: [r`$2$`, r`$\ln(-1)$`, r`$\ln2$`, r`aucune solution`], answer: { type: "qcm", correct: [2] }, difficulty: 2 },
    { title: r`Solution de $e^{2x}-e^x-2=0$`, prompt: r`L'équation $e^{2x}-e^x-2=0$ a pour unique solution $x=$ ... (répondre par ln 2).`, type: "short", answer: { type: "short", accepted: ["ln 2"] }, difficulty: 3 },
    { title: r`Résoudre $e^{2x}+e^x-2=0$`, prompt: r`Quelle est la solution de l'équation $e^{2x}+e^x-2=0$ ?`, type: "qcm", options: [r`$x=0$`, r`$x=1$`, r`$x=\ln2$`, r`aucune solution`], answer: { type: "qcm", correct: [0] }, difficulty: 3 },
    { title: r`Valeur de $X=e^x$ pour $x=\ln5$`, prompt: r`Dans le changement de variable $X=e^x$, combien vaut $X$ lorsque $x=\ln5$ ?`, type: "numeric", answer: { type: "numeric", value: 5 }, difficulty: 3 },
    { title: r`Résoudre $e^{2x}-e^x-2<0$`, prompt: r`L'ensemble des solutions de l'inéquation $e^{2x}-e^x-2<0$ est :`, type: "qcm", options: [r`$x<\ln2$`, r`$x>\ln2$`, r`$-1<x<2$`, r`$x<2$`], answer: { type: "qcm", correct: [0] }, difficulty: 3 },
    { title: r`Nombre de solutions de $e^{2x}-3e^x+2=0$`, prompt: r`Combien y a-t-il de solutions réelles à l'équation $e^{2x}-3e^x+2=0$ ?`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 4 },
    { title: r`Équation $e^{2x}+e^x+1=0$`, prompt: r`Vrai ou faux : l'équation $e^{2x}+e^x+1=0$ n'admet aucune solution réelle. Répondre vrai ou faux.`, type: "short", answer: { type: "short", accepted: ["vrai"] }, difficulty: 4 },
    { title: r`Changement de variable et racines positives`, prompt: r`Parmi les affirmations suivantes, lesquelles sont vraies ? (Plusieurs réponses possibles.)`, type: "multi", options: [r`Pour résoudre $e^{2x}-3e^x+2=0$, on peut poser $X=e^x$ avec $X>0$.`, r`L'équation $e^{2x}-3e^x+2=0$ a pour solutions $x=0$ et $x=\ln2$.`, r`L'équation $e^{2x}-e^x-2=0$ a pour solution $x=\ln2$.`, r`L'équation $e^{2x}+e^x+1=0$ admet deux solutions réelles.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 4 },
    { title: r`Résoudre $e^{2x}-4e^x+3\le0$`, prompt: r`L'ensemble des solutions de l'inéquation $e^{2x}-4e^x+3\le0$ est :`, type: "qcm", options: [r`$1\le x\le3$`, r`$x\le\ln3$`, r`$x\ge\ln3$`, r`$0\le x\le\ln3$`], answer: { type: "qcm", correct: [3] }, difficulty: 4 },
    { title: r`Somme des racines de $X^2-4X+3=0$`, prompt: r`Combien vaut la somme des racines de l'équation $X^2-4X+3=0$ ?`, type: "numeric", answer: { type: "numeric", value: 4 }, difficulty: 5 },
    { title: r`Inéquations et inégalités exponentielles`, prompt: r`Parmi les affirmations suivantes, lesquelles sont vraies ? (Plusieurs réponses possibles.)`, type: "multi", options: [r`L'inéquation $e^{2x}-e^x-2<0$ a pour ensemble de solutions $]-\infty\,;\,\ln2[$.`, r`Pour tout réel $x$, $e^{2x}-e^x+1>0$.`, r`Pour tout réel $x$, $e^x+e^{-x}\ge2$, avec égalité en $x=0$.`, r`L'inéquation $e^{2x}-4e^x+3\le0$ a pour solutions $x\le0$ ou $x\ge\ln3$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 5 },
    { title: r`Égalité dans $e^x+e^{-x}\ge2$`, prompt: r`Pour tout réel $x$, on a $e^x+e^{-x}\ge2$. Combien vaut $x$ lorsque cette inégalité est une égalité ?`, type: "numeric", answer: { type: "numeric", value: 0 }, difficulty: 6 },
    { title: r`Synthèse sur le changement de variable`, prompt: r`Parmi les affirmations suivantes, lesquelles sont vraies ? (Plusieurs réponses possibles.)`, type: "multi", options: [r`Pour une équation contenant $e^{2x}$ et $e^x$, on peut poser $X=e^x$ avec $X>0$.`, r`Après résolution en $X$, on résout $e^x=X$ par $x=\ln X$ pour les racines $X>0$.`, r`L'équation $e^{2x}-3e^x+2=0$ a pour solutions $0$ et $\ln2$.`, r`Toute racine du trinôme en $X$ donne une solution $x=\ln X$ de l'équation initiale.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 6 },
  ],
  "tle-exponentielle-p7-s0": [
    { title: r`Calculer un terme d'une suite géométrique`, prompt: r`Soit $(u_n)$ la suite géométrique de premier terme $u_0=3$ et de raison $q=2$. Que vaut $u_3$ ?`, type: "numeric", answer: { type: "numeric", value: 24 }, difficulty: 1 },
    { title: r`Terme général d'une suite géométrique`, prompt: r`Pour $q>0$ et $u_0\in\mathbb{R}$, quelle est l'expression de $u_n$ en fonction de $n$ ?`, type: "qcm", options: [r`$u_n=u_0\,q^n$`, r`$u_n=u_0+nq$`, r`$u_n=u_0^n\,q$`, r`$u_n=nq$`], answer: { type: "qcm", correct: [0] }, difficulty: 1 },
    { title: r`Écriture exponentielle d'une suite géométrique`, prompt: r`Vrai ou faux : pour $q>0$, on peut écrire $u_n=u_0\,\mathrm{e}^{n\ln q}$. Répondre par « vrai » ou « faux ».`, type: "short", answer: { type: "short", accepted: ["vrai", "oui"] }, difficulty: 1 },
    { title: r`Reconnaître des suites géométriques`, prompt: r`Lesquelles des suites suivantes sont géométriques ?`, type: "multi", options: [r`$u_n=2\times 3^n$`, r`$u_n=5^n$`, r`$u_n=n^2$`, r`$u_n=6^n$`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 1 },
    { title: r`Calculer $u_2$`, prompt: r`Soit $(u_n)$ la suite géométrique définie par $u_n=2\times\left(\frac{1}{2}\right)^n$. Que vaut $u_2$ ?`, type: "numeric", answer: { type: "numeric", value: 0.5 }, difficulty: 2 },
    { title: r`Limite quand $0<q<1$`, prompt: r`Si $0<q<1$ et $u_0>0$, quelle est la limite de $u_n=u_0\,q^n$ quand $n$ tend vers $+\infty$ ?`, type: "qcm", options: [r`$+\infty$`, r`$0$`, r`$1$`, r`$\ln q$`], answer: { type: "qcm", correct: [1] }, difficulty: 2 },
    { title: r`Calculer $u_3$ avec une raison inférieure à $1$`, prompt: r`Soit $(u_n)$ la suite géométrique définie par $u_n=3\times\left(\frac{1}{2}\right)^n$. Que vaut $u_3$ ?`, type: "numeric", answer: { type: "numeric", value: 0.375 }, difficulty: 2 },
    { title: r`Limite avec un premier terme négatif`, prompt: r`Vrai ou faux : si $q>1$ et $u_0<0$, alors $u_n=u_0\,q^n$ tend vers $+\infty$ quand $n$ tend vers $+\infty$. Répondre par « vrai » ou « faux ».`, type: "short", answer: { type: "short", accepted: ["faux", "non"] }, difficulty: 2 },
    { title: r`Propriétés des suites géométriques`, prompt: r`Soit $q>0$ et $u_0>0$. Lesquelles des affirmations suivantes sont vraies ?`, type: "multi", options: [r`Si $q>1$, alors $\ln q>0$.`, r`Si $q>1$, alors $u_n\to+\infty$.`, r`Si $0<q<1$, alors $\ln q<0$ et $u_n\to 0$.`, r`Si $q>1$, alors $u_n\to 0$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 3 },
    { title: r`Limite d'une suite géométrique décroissante`, prompt: r`Quelle est la limite quand $n$ tend vers $+\infty$ de la suite $u_n=5\times\left(\frac{1}{2}\right)^n$ ?`, type: "numeric", answer: { type: "numeric", value: 0 }, difficulty: 3 },
    { title: r`Limite quand $q>1$`, prompt: r`Pour $q>1$ et $u_0>0$, quelle est la limite de $u_n=u_0\,q^n$ quand $n$ tend vers $+\infty$ ?`, type: "qcm", options: [r`$0$`, r`$1$`, r`$+\infty$`, r`$\ln q$`], answer: { type: "qcm", correct: [2] }, difficulty: 3 },
    { title: r`Sens de variation d'une suite géométrique`, prompt: r`Vrai ou faux : la suite $u_n=\left(\frac{3}{2}\right)^n$ est décroissante. Répondre par « vrai » ou « faux ».`, type: "short", answer: { type: "short", accepted: ["faux", "non"] }, difficulty: 3 },
    { title: r`Étude de la suite $0{,}8^n$`, prompt: r`Pour la suite $u_n=0{,}8^n$, lesquelles des affirmations suivantes sont vraies ?`, type: "multi", options: [r`La raison est $q=0{,}8$.`, r`La suite tend vers $0$ quand $n$ tend vers $+\infty$.`, r`La suite tend vers $+\infty$ quand $n$ tend vers $+\infty$.`, r`La suite est décroissante.`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 4 },
    { title: r`Chercher un rang`, prompt: r`Quel est le plus petit entier $n$ tel que $2^n>100$ ?`, type: "numeric", answer: { type: "numeric", value: 7 }, difficulty: 4 },
    { title: r`Calculer $u_2$ avec $u_n=\mathrm{e}^{n\ln 3}$`, prompt: r`Soit la suite définie par $u_n=\mathrm{e}^{n\ln 3}$. Que vaut $u_2$ ?`, type: "numeric", answer: { type: "numeric", value: 9 }, difficulty: 4 },
    { title: r`Nature de la suite $\mathrm{e}^{n\ln q}$`, prompt: r`Pour $q>1$, la suite $u_n=\mathrm{e}^{n\ln q}$ est :`, type: "qcm", options: [r`décroissante et tend vers $0$`, r`constante égale à $u_0$`, r`alternée`, r`croissante et tend vers $+\infty$`], answer: { type: "qcm", correct: [3] }, difficulty: 4 },
    { title: r`Justifier l'écriture exponentielle`, prompt: r`Vrai ou faux : pour tout $q>0$ et tout $u_0\in\mathbb{R}$, on a $u_n=u_0\,q^n=u_0\,\mathrm{e}^{n\ln q}$. Répondre par « vrai » ou « faux ».`, type: "short", answer: { type: "short", accepted: ["vrai", "oui"] }, difficulty: 5 },
    { title: r`Synthèse sur les suites géométriques`, prompt: r`Lesquelles des affirmations suivantes sont vraies ?`, type: "multi", options: [r`Pour tout $q>0$, $u_n=u_0\,q^n=u_0\,\mathrm{e}^{n\ln q}$.`, r`Si $q>1$ et $u_0>0$, alors $u_n\to+\infty$.`, r`Si $0<q<1$, alors $u_n\to 0$.`, r`Si $q>1$ et $u_0<0$, alors $u_n\to+\infty$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 5 },
    { title: r`Calculer $u_2$ avec une raison égale à $\frac{1}{2}$`, prompt: r`Soit la suite définie par $u_n=2\,\mathrm{e}^{n\ln(1/2)}$. Que vaut $u_2$ ?`, type: "numeric", answer: { type: "numeric", value: 0.5 }, difficulty: 6 },
    { title: r`Limite avec $u_0<0$ et $0<q<1$`, prompt: r`Pour $u_0=-4$ et $q=0{,}5$, quelle est la limite de $u_n=u_0\,q^n$ quand $n$ tend vers $+\infty$ ?`, type: "qcm", options: [r`$+\infty$`, r`$-\infty$`, r`$0$`, r`$4$`], answer: { type: "qcm", correct: [2] }, difficulty: 6 },
  ],
  "tle-exponentielle-p7-s2": [
    { title: r`Valeur initiale d'une population`, prompt: r`Une population est modélisée par $P(t)=200\,\mathrm{e}^{0{,}05t}$, où $t$ est exprimé en années et $P(t)$ en milliers d'individus. Que vaut $P(0)$ ?`, type: "numeric", answer: { type: "numeric", value: 200 }, difficulty: 1 },
    { title: r`Demi-vie d'une décroissance exponentielle`, prompt: r`Soit $m(t)=m_0\mathrm{e}^{-\lambda t}$ avec $\lambda>0$. Quelle est l'expression de la demi-vie $T$ ?`, type: "qcm", options: [r`$T=\frac{\ln 2}{\lambda}$`, r`$T=\frac{\lambda}{\ln 2}$`, r`$T=\lambda\ln 2$`, r`$T=\frac{2}{\lambda}$`], answer: { type: "qcm", correct: [0] }, difficulty: 1 },
    { title: r`Temps de doublement`, prompt: r`Vrai ou faux : pour une grandeur modélisée par $y(t)=y_0\mathrm{e}^{at}$ avec $a>0$, le temps de doublement vaut $T=\frac{\ln 2}{a}$. Répondre par « vrai » ou « faux ».`, type: "short", answer: { type: "short", accepted: ["vrai", "oui"] }, difficulty: 1 },
    { title: r`Propriétés du modèle exponentiel`, prompt: r`Lesquelles des affirmations suivantes sont vraies ?`, type: "multi", options: [r`Si $a>0$ et $y_0>0$, la fonction $y(t)=y_0\mathrm{e}^{at}$ est croissante.`, r`La demi-vie d'une grandeur qui décroît selon $m(t)=m_0\mathrm{e}^{-\lambda t}$ est $T=\lambda\ln 2$.`, r`Le temps de doublement $T$ vérifie $\mathrm{e}^{aT}=2$.`, r`Si $a=-\lambda<0$, la demi-vie est $T=\frac{\ln 2}{\lambda}=-\frac{\ln 2}{a}$.`], answer: { type: "multi", correct: [0, 2, 3] }, difficulty: 1 },
    { title: r`Demi-vie avec $\lambda=\ln 2$`, prompt: r`Une grandeur suit $m(t)=m_0\mathrm{e}^{-\lambda t}$ avec $\lambda=\ln 2$ (en années). Quelle est sa demi-vie en années ?`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 2 },
    { title: r`Retrouver le taux de croissance`, prompt: r`Une population modélisée par $P(t)=P_0\mathrm{e}^{at}$ double en $10$ ans. Que vaut $a$ ?`, type: "qcm", options: [r`$a=10\ln 2$`, r`$a=\frac{\ln 2}{10}$`, r`$a=\frac{10}{\ln 2}$`, r`$a=\frac{2}{10}$`], answer: { type: "qcm", correct: [1] }, difficulty: 2 },
    { title: r`Temps de doublement écrit avec $\ln 2$`, prompt: r`Une population est modélisée par $P(t)=500\,\mathrm{e}^{0{,}02t}$. Son temps de doublement s'écrit $T=k\ln 2$. Que vaut $k$ ?`, type: "numeric", answer: { type: "numeric", value: 50 }, difficulty: 2 },
    { title: r`Signification de la demi-vie`, prompt: r`Vrai ou faux : pour une grandeur qui décroît de façon exponentielle, la demi-vie est la durée au bout de laquelle la grandeur est divisée par $4$. Répondre par « vrai » ou « faux ».`, type: "short", answer: { type: "short", accepted: ["faux", "non"] }, difficulty: 2 },
    { title: r`Décroissance radioactive`, prompt: r`Soit $m(t)=m_0\mathrm{e}^{-\lambda t}$ avec $\lambda>0$ et $m_0>0$. Lesquelles des affirmations suivantes sont vraies ?`, type: "multi", options: [r`La fonction $m$ est décroissante sur $[0\,;\,+\infty[$.`, r`La demi-vie vérifie $T=\frac{\lambda}{\ln 2}$.`, r`À l'instant $t=2T$, il reste $\frac{m_0}{4}$.`, r`Pour tout $t\ge 0$, $m(t)>0$.`], answer: { type: "multi", correct: [0, 2, 3] }, difficulty: 3 },
    { title: r`Arrondir le temps de doublement`, prompt: r`Pour $P(t)=200\,\mathrm{e}^{0{,}05t}$, le temps de doublement vaut $T=20\ln 2\approx 13{,}86$ années. Quelle est sa valeur arrondie à l'entier le plus proche ?`, type: "numeric", answer: { type: "numeric", value: 14 }, difficulty: 3 },
    { title: r`Masse restante à $t=2T$`, prompt: r`Pour la désintégration radioactive $m(t)=m_0\mathrm{e}^{-\lambda t}$, quelle quantité de masse reste-t-il à l'instant $t=2T$, où $T$ est la demi-vie ?`, type: "qcm", options: [r`$\frac{m_0}{2}$`, r`$\frac{m_0}{3}$`, r`$\frac{m_0}{4}$`, r`$\frac{m_0}{8}$`], answer: { type: "qcm", correct: [2] }, difficulty: 3 },
    { title: r`Facteur multiplicatif sur une durée fixée`, prompt: r`Vrai ou faux : pour $y(t)=y_0\mathrm{e}^{at}$ avec $a>0$, la quantité est multipliée par un même facteur $\mathrm{e}^{a\Delta t}$ sur tout intervalle de durée $\Delta t$ fixée. Répondre par « vrai » ou « faux ».`, type: "short", answer: { type: "short", accepted: ["vrai", "oui"] }, difficulty: 3 },
    { title: r`Synthèse sur la modélisation`, prompt: r`Lesquelles des affirmations suivantes sont vraies ?`, type: "multi", options: [r`Si $a>0$ et $y_0>0$, $y(t)=y_0\mathrm{e}^{at}$ est croissante.`, r`Si $a<0$ et $y_0>0$, $y(t)=y_0\mathrm{e}^{at}$ tend vers $0$ quand $t$ tend vers $+\infty$.`, r`Pour $a>0$, le temps de doublement est $T=\frac{a}{\ln 2}$.`, r`Si $a=-\lambda<0$, la demi-vie est $T=\frac{\ln 2}{\lambda}$.`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 4 },
    { title: r`Temps pour diviser par $4$`, prompt: r`Une masse radioactive a une demi-vie de $5$ ans. Au bout de combien d'années ne reste-t-il plus que le quart de la masse initiale ?`, type: "numeric", answer: { type: "numeric", value: 10 }, difficulty: 4 },
    { title: r`Temps pour diviser par $8$`, prompt: r`La demi-vie d'un isotope est de $5$ ans. Au bout de combien d'années ne reste-t-il plus qu'un huitième de la masse initiale ?`, type: "numeric", answer: { type: "numeric", value: 15 }, difficulty: 4 },
    { title: r`Croissance et durée de doublement`, prompt: r`Une population modélisée par $P(t)=P_0\mathrm{e}^{at}$ double toutes les $20$ ans. Que vaut $a$ ?`, type: "qcm", options: [r`$a=20\ln 2$`, r`$a=\frac{1}{20}$`, r`$a=\frac{20}{\ln 2}$`, r`$a=\frac{\ln 2}{20}$`], answer: { type: "qcm", correct: [3] }, difficulty: 4 },
    { title: r`La masse s'annule-t-elle ?`, prompt: r`Vrai ou faux : dans le modèle $m(t)=m_0\mathrm{e}^{-\lambda t}$ avec $\lambda>0$ et $m_0>0$, la masse devient nulle au bout d'un temps fini. Répondre par « vrai » ou « faux ».`, type: "short", answer: { type: "short", accepted: ["faux", "non"] }, difficulty: 5 },
    { title: r`Synthèse sur les modèles exponentiels`, prompt: r`Lesquelles des affirmations suivantes sont vraies ?`, type: "multi", options: [r`Pour $m(t)=m_0\mathrm{e}^{-\lambda t}$ avec $\lambda>0$, à l'instant $t=2T$ où $T$ est la demi-vie, il reste $\frac{m_0}{4}$.`, r`Une grandeur à croissance exponentielle est multipliée par un même facteur sur tout intervalle de temps de même durée.`, r`Si $a>0$ et $y_0>0$, $y(t)=y_0\mathrm{e}^{at}$ tend vers $0$ quand $t$ tend vers $+\infty$.`, r`La demi-vie de $m(t)=m_0\mathrm{e}^{-\lambda t}$ est $T=\frac{\ln 2}{\lambda}$.`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 5 },
    { title: r`Masse restante après deux demi-vies`, prompt: r`Une masse radioactive est modélisée par $m(t)=80\,\mathrm{e}^{-\lambda t}$, avec $\lambda=\frac{\ln 2}{4}$ et $t$ en jours. Quelle masse reste-t-il au bout de $8$ jours ?`, type: "numeric", answer: { type: "numeric", value: 20 }, difficulty: 6 },
    { title: r`Temps de doublement d'une population`, prompt: r`La population $P(t)=200\,\mathrm{e}^{0{,}05t}$ (en milliers d'individus, $t$ en années) double au bout d'environ :`, type: "qcm", options: [r`$5$ ans`, r`$14$ ans`, r`$20$ ans`, r`$40$ ans`], answer: { type: "qcm", correct: [1] }, difficulty: 6 },
  ],
  "tle-exponentielle-p8-s0": [
    { title: r`Résoudre une équation exponentielle simple`, prompt: r`Quel réel $x$ est solution de l'équation $\mathrm{e}^x-\mathrm{e}^5=0$ ?`, type: "numeric", answer: { type: "numeric", value: 5 }, difficulty: 1 },
    { title: r`Signe de $\mathrm{e}^x-a$ pour $a>0$`, prompt: r`Pour $a>0$, l'inégalité $\mathrm{e}^x-a>0$ équivaut à :`, type: "qcm", options: [r`$x>\ln a$`, r`$x<\ln a$`, r`$x>a$`, r`$x>\mathrm{e}^a$`], answer: { type: "qcm", correct: [0] }, difficulty: 1 },
    { title: r`Signe de $\mathrm{e}^x-a$ pour $a\le 0$`, prompt: r`Vrai ou faux : pour tout réel $a\le 0$, on a $\mathrm{e}^x-a>0$ pour tout réel $x$. Répondre par « vrai » ou « faux ».`, type: "short", answer: { type: "short", accepted: ["vrai", "oui"] }, difficulty: 1 },
    { title: r`Inéquations équivalentes à $\mathrm{e}^x>5$`, prompt: r`Lesquelles des inégalités suivantes sont équivalentes à $\mathrm{e}^x>5$ pour tout réel $x$ ?`, type: "multi", options: [r`$x>\ln 5$`, r`$x<5$`, r`$x>5$`, r`$\mathrm{e}^x>\mathrm{e}^{\ln 5}$`], answer: { type: "multi", correct: [0, 3] }, difficulty: 1 },
    { title: r`Plus grande solution d'une inéquation`, prompt: r`Quelle est la plus grande valeur réelle $x$ solution de l'inéquation $\mathrm{e}^x-\mathrm{e}^3\le 0$ ?`, type: "numeric", answer: { type: "numeric", value: 3 }, difficulty: 2 },
    { title: r`Signe de $\mathrm{e}^x-a$ pour $a\le 0$`, prompt: r`Pour $a\le 0$, que peut-on dire du signe de $\mathrm{e}^x-a$ sur $\mathbb{R}$ ?`, type: "qcm", options: [r`Il change de signe en $x=\ln a$.`, r`$\mathrm{e}^x-a>0$ pour tout réel $x$.`, r`$\mathrm{e}^x-a<0$ pour tout réel $x$.`, r`Il s'annule en $x=0$.`], answer: { type: "qcm", correct: [1] }, difficulty: 2 },
    { title: r`Nombre de solutions de $\mathrm{e}^x=-2$`, prompt: r`Combien de solutions réelles l'équation $\mathrm{e}^x=-2$ possède-t-elle ?`, type: "numeric", answer: { type: "numeric", value: 0 }, difficulty: 2 },
    { title: r`Équation $\mathrm{e}^x=-1$`, prompt: r`Vrai ou faux : l'équation $\mathrm{e}^x=-1$ admet pour solution $x=\ln(-1)$. Répondre par « vrai » ou « faux ».`, type: "short", answer: { type: "short", accepted: ["faux", "non"] }, difficulty: 2 },
    { title: r`Équivalences avec $\mathrm{e}^x$`, prompt: r`Lesquelles des affirmations suivantes sont vraies ?`, type: "multi", options: [r`Pour tout réel $x$, $\mathrm{e}^x-4>0$ équivaut à $x>\ln 4$.`, r`Pour tout réel $x$, $\mathrm{e}^x+1<0$ équivaut à $x<0$.`, r`Pour tout réel $x$, $1-\mathrm{e}^x\ge 0$ équivaut à $x\le 0$.`, r`Pour tout réel $x$, $\mathrm{e}^x>3$ équivaut à $x>\ln 3$.`], answer: { type: "multi", correct: [0, 2, 3] }, difficulty: 3 },
    { title: r`Plus grande solution de $1-\mathrm{e}^x\ge 0$`, prompt: r`Quelle est la plus grande valeur réelle $x$ solution de l'inéquation $1-\mathrm{e}^x\ge 0$ ?`, type: "numeric", answer: { type: "numeric", value: 0 }, difficulty: 3 },
    { title: r`Solutions de $\mathrm{e}^x<2$`, prompt: r`Quel est l'ensemble des solutions de l'inéquation $\mathrm{e}^x<2$ ?`, type: "qcm", options: [r`$]\ln 2\,;\,+\infty[$`, r`$[\ln 2\,;\,+\infty[$`, r`$]-\infty\,;\,\ln 2[$`, r`$]-\infty\,;\,2[$`], answer: { type: "qcm", correct: [2] }, difficulty: 3 },
    { title: r`Équivalence avec $\ln 3$`, prompt: r`Vrai ou faux : pour tout réel $x$, $\mathrm{e}^x-3>0$ équivaut à $x>\ln 3$. Répondre par « vrai » ou « faux ».`, type: "short", answer: { type: "short", accepted: ["vrai", "oui"] }, difficulty: 3 },
    { title: r`Même ensemble de solutions`, prompt: r`Lesquelles des inéquations suivantes ont pour ensemble de solutions $]\ln 5\,;\,+\infty[$ ?`, type: "multi", options: [r`$\mathrm{e}^x>5$`, r`$\mathrm{e}^x\ge 5$`, r`$\mathrm{e}^x-5>0$`, r`$\mathrm{e}^x>\mathrm{e}^{\ln 5}$`], answer: { type: "multi", correct: [0, 2, 3] }, difficulty: 4 },
    { title: r`Plus grand entier solution`, prompt: r`Quel est le plus grand entier $x$ solution de l'inéquation $\mathrm{e}^x-\mathrm{e}^2<0$ ?`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 4 },
    { title: r`Inéquation avec $\mathrm{e}^{-x}$`, prompt: r`Quel est le plus grand entier $x$ solution de l'inéquation $\mathrm{e}^{-x}>1$ ?`, type: "numeric", answer: { type: "numeric", value: -1 }, difficulty: 4 },
    { title: r`Solutions de $\mathrm{e}^x\ge a$`, prompt: r`Pour $a>0$, quel est l'ensemble des solutions de l'inéquation $\mathrm{e}^x\ge a$ ?`, type: "qcm", options: [r`$]\ln a\,;\,+\infty[$`, r`$]-\infty\,;\,\ln a]$`, r`$[a\,;\,+\infty[$`, r`$[\ln a\,;\,+\infty[$`], answer: { type: "qcm", correct: [3] }, difficulty: 4 },
    { title: r`Inéquation $1-\mathrm{e}^x>0$`, prompt: r`Vrai ou faux : l'inéquation $1-\mathrm{e}^x>0$ équivaut à $x>0$. Répondre par « vrai » ou « faux ».`, type: "short", answer: { type: "short", accepted: ["faux", "non"] }, difficulty: 5 },
    { title: r`Synthèse sur le signe de $\mathrm{e}^x-a$`, prompt: r`Lesquelles des affirmations suivantes sont vraies ?`, type: "multi", options: [r`Pour $a\le 0$ et tout réel $x$, $\mathrm{e}^x-a>0$.`, r`Pour $a>0$, $\mathrm{e}^x<a$ équivaut à $x<\ln a$.`, r`L'équation $\mathrm{e}^x=0$ admet la solution $x=0$.`, r`$1-\mathrm{e}^x\le 0$ équivaut à $x\ge 0$.`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 5 },
    { title: r`Plus grand entier solution de $\mathrm{e}^{2x}<\mathrm{e}^6$`, prompt: r`Quel est le plus grand entier $x$ solution de l'inéquation $\mathrm{e}^{2x}-\mathrm{e}^6<0$ ?`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 6 },
    { title: r`Équation $\mathrm{e}^x+2=0$`, prompt: r`Que peut-on dire de l'équation $\mathrm{e}^x+2=0$ ?`, type: "qcm", options: [r`Elle admet pour solution $x=-\ln 2$.`, r`Elle n'admet aucune solution réelle.`, r`Elle admet pour solution $x=\ln 2$.`, r`Elle admet exactement deux solutions.`], answer: { type: "qcm", correct: [1] }, difficulty: 6 },
  ],
  "tle-exponentielle-p9-s0": [
    { title: r`Simplifier $\mathrm{e}^2\,\mathrm{e}^5$`, prompt: r`Pour tout réel $x$, on a $\mathrm{e}^2\times\mathrm{e}^5=\mathrm{e}^n$. Que vaut $n$ ?`, type: "numeric", answer: { type: "numeric", value: 7 }, difficulty: 1 },
    { title: r`Produit de deux exponentielles`, prompt: r`Pour tous réels $a$ et $b$, l'expression $\mathrm{e}^a\,\mathrm{e}^b$ est égale à :`, type: "qcm", options: [r`$\mathrm{e}^{a+b}$`, r`$\mathrm{e}^{ab}$`, r`$\mathrm{e}^a+\mathrm{e}^b$`, r`$\mathrm{e}^{a-b}$`], answer: { type: "qcm", correct: [0] }, difficulty: 1 },
    { title: r`Positivité de l'exponentielle`, prompt: r`Vrai ou faux : pour tout réel $x$, on a $\mathrm{e}^x>0$. Répondre par « vrai » ou « faux ».`, type: "short", answer: { type: "short", accepted: ["vrai", "oui"] }, difficulty: 1 },
    { title: r`Égalités avec $(\mathrm{e}^x)^2$`, prompt: r`Lesquelles des expressions suivantes sont égales à $(\mathrm{e}^x)^2$ pour tout réel $x$ ?`, type: "multi", options: [r`$\mathrm{e}^{2x}$`, r`$\mathrm{e}^{x^2}$`, r`$\mathrm{e}^{x}\times\mathrm{e}^{x}$`, r`$\mathrm{e}^{x}\times\mathrm{e}^{2x}$`], answer: { type: "multi", correct: [0, 2] }, difficulty: 1 },
    { title: r`Dérivée de $\mathrm{e}^{3x}$ en $0$`, prompt: r`Soit $f(x)=\mathrm{e}^{3x}$. Que vaut $f'(0)$ ?`, type: "numeric", answer: { type: "numeric", value: 3 }, difficulty: 2 },
    { title: r`Dérivée de $\mathrm{e}^{x^2}$`, prompt: r`Quelle est la dérivée de la fonction $f(x)=\mathrm{e}^{x^2}$ sur $\mathbb{R}$ ?`, type: "qcm", options: [r`$\mathrm{e}^{x^2}$`, r`$2x\,\mathrm{e}^{x^2}$`, r`$x^2\,\mathrm{e}^{x^2}$`, r`$2x\,\mathrm{e}^{2x}$`], answer: { type: "qcm", correct: [1] }, difficulty: 2 },
    { title: r`Nombre de solutions de $\mathrm{e}^{2x}-\mathrm{e}^x-2=0$`, prompt: r`Combien de solutions réelles l'équation $\mathrm{e}^{2x}-\mathrm{e}^x-2=0$ possède-t-elle ?`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 2 },
    { title: r`Piège de la dérivée de $\mathrm{e}^{x^2}$`, prompt: r`Vrai ou faux : la dérivée de $x\mapsto\mathrm{e}^{x^2}$ est $x\mapsto\mathrm{e}^{x^2}$. Répondre par « vrai » ou « faux ».`, type: "short", answer: { type: "short", accepted: ["faux", "non"] }, difficulty: 2 },
    { title: r`Changement de variable $X=\mathrm{e}^x$`, prompt: r`Pour résoudre l'équation $\mathrm{e}^{2x}-\mathrm{e}^x-2=0$ par le changement de variable $X=\mathrm{e}^x$, lesquelles des affirmations suivantes sont vraies ?`, type: "multi", options: [r`L'équation devient $X^2-X-2=0$.`, r`On doit imposer $X>0$.`, r`Les racines du trinôme sont $-1$ et $2$.`, r`On retient les deux racines $-1$ et $2$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 3 },
    { title: r`Limite de $\mathrm{e}^x$ en $-\infty$`, prompt: r`Quelle est la limite de $\mathrm{e}^x$ quand $x$ tend vers $-\infty$ ?`, type: "qcm", options: [r`$+\infty$`, r`$-\infty$`, r`$0$`, r`$1$`], answer: { type: "qcm", correct: [2] }, difficulty: 3 },
    { title: r`Nombre de solutions de $\mathrm{e}^{2x}-3\mathrm{e}^x+2=0$`, prompt: r`Combien de solutions réelles l'équation $\mathrm{e}^{2x}-3\mathrm{e}^x+2=0$ possède-t-elle ?`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 3 },
    { title: r`Équation $\mathrm{e}^x=-1$`, prompt: r`Vrai ou faux : l'équation $\mathrm{e}^x=-1$ n'admet aucune solution réelle. Répondre par « vrai » ou « faux ».`, type: "short", answer: { type: "short", accepted: ["vrai", "oui"] }, difficulty: 3 },
    { title: r`Primitives et constante d'intégration`, prompt: r`Lesquelles des affirmations suivantes sur les primitives sont vraies ?`, type: "multi", options: [r`Les primitives de $u'\mathrm{e}^u$ sont $\mathrm{e}^u+C$, où $C$ est une constante réelle.`, r`La fonction $x\mapsto\mathrm{e}^{x^2}+C$ est une primitive de $x\mapsto 2x\,\mathrm{e}^{x^2}$ sur $\mathbb{R}$, pour tout réel $C$.`, r`La primitive de $x\mapsto\mathrm{e}^x$ est $x\mapsto\mathrm{e}^x$ : il ne faut jamais ajouter de constante.`, r`Dans le calcul d'une intégrale définie, la constante d'intégration disparaît.`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 4 },
    { title: r`Limite de $x\,\mathrm{e}^x$ en $-\infty$`, prompt: r`Quelle est la limite de $x\,\mathrm{e}^x$ quand $x$ tend vers $-\infty$ ?`, type: "numeric", answer: { type: "numeric", value: 0 }, difficulty: 4 },
    { title: r`Primitives de $2x\,\mathrm{e}^{x^2}$`, prompt: r`Quelles sont les primitives sur $\mathbb{R}$ de la fonction $x\mapsto 2x\,\mathrm{e}^{x^2}$ ?`, type: "qcm", options: [r`$x\mapsto\mathrm{e}^{x^2}$`, r`$x\mapsto 2\mathrm{e}^{x^2}+C$, $C\in\mathbb{R}$`, r`$x\mapsto x^2\mathrm{e}^{x^2}+C$, $C\in\mathbb{R}$`, r`$x\mapsto\mathrm{e}^{x^2}+C$, $C\in\mathbb{R}$`], answer: { type: "qcm", correct: [3] }, difficulty: 4 },
    { title: r`La limite $0$ est-elle atteinte ?`, prompt: r`Vrai ou faux : comme $\mathrm{e}^x$ tend vers $0$ quand $x$ tend vers $-\infty$, il existe un réel $x$ tel que $\mathrm{e}^x=0$. Répondre par « vrai » ou « faux ».`, type: "short", answer: { type: "short", accepted: ["faux", "non"] }, difficulty: 4 },
    { title: r`Croissance, convexité et changement de variable`, prompt: r`Lesquelles des affirmations suivantes sont vraies ?`, type: "multi", options: [r`La fonction exponentielle est croissante sur $\mathbb{R}$ car sa dérivée $\mathrm{e}^x$ est strictement positive.`, r`La fonction exponentielle est convexe sur $\mathbb{R}$ car sa dérivée $\mathrm{e}^x$ est croissante.`, r`La fonction exponentielle est convexe parce qu'elle est croissante.`, r`L'équation $\mathrm{e}^{2x}+\mathrm{e}^x-2=0$ a pour unique solution $x=0$.`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 5 },
    { title: r`Dérivée de $x\,\mathrm{e}^x$ en $0$`, prompt: r`Soit $f(x)=x\,\mathrm{e}^x$. Que vaut $f'(0)$ ?`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 5 },
    { title: r`Solution de $\mathrm{e}^{2x}+\mathrm{e}^x-2=0$`, prompt: r`Quelle est l'unique solution réelle de l'équation $\mathrm{e}^{2x}+\mathrm{e}^x-2=0$ ?`, type: "numeric", answer: { type: "numeric", value: 0 }, difficulty: 6 },
    { title: r`Convexité de la fonction exponentielle`, prompt: r`Pourquoi la fonction exponentielle est-elle convexe sur $\mathbb{R}$ ?`, type: "qcm", options: [r`Parce qu'elle est croissante sur $\mathbb{R}$.`, r`Parce que sa dérivée, la fonction exponentielle, est croissante sur $\mathbb{R}$.`, r`Parce qu'elle est strictement positive sur $\mathbb{R}$.`, r`Parce que $\mathrm{e}^0=1$.`], answer: { type: "qcm", correct: [1] }, difficulty: 6 },
  ],
  "tle-exponentielle-p10-s0": [
    { title: r`Limite de $n\ln\left(1+\frac1n\right)$`, prompt: r`Quelle est la limite $\lim_{n\to+\infty}n\ln\left(1+\frac1n\right)$ ?`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 1 },
    { title: r`Limite qui définit $\mathrm{e}$`, prompt: r`La limite $\lim_{n\to+\infty}\left(1+\frac1n\right)^n$ vaut :`, type: "qcm", options: [r`$\mathrm{e}$`, r`$1$`, r`$+\infty$`, r`$0$`], answer: { type: "qcm", correct: [0] }, difficulty: 1 },
    { title: r`Limite de $\left(1+\frac1n\right)^n$`, prompt: r`A-t-on $\lim_{n\to+\infty}\left(1+\frac1n\right)^n=\mathrm{e}$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 1 },
    { title: r`Limite de la borne inférieure`, prompt: r`Quelle est la limite $\lim_{n\to+\infty}\left(1-\frac{1}{2n}\right)$ ?`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 1 },
    { title: r`Inégalité logarithmique`, prompt: r`Pour tout réel $t\ge0$, on a :`, type: "qcm", options: [r`$\ln(1+t)\le t$`, r`$\ln(1+t)\ge t$`, r`$\ln(1+t)\le\frac{t^2}{2}$`, r`$\ln(1+t)=t$`], answer: { type: "qcm", correct: [0] }, difficulty: 2 },
    { title: r`Valeur de $1-\frac{1}{2n}$ pour $n=2$`, prompt: r`Pour $n=2$, quelle est la valeur de $1-\frac{1}{2n}$ ?`, type: "numeric", answer: { type: "numeric", value: 0.75 }, difficulty: 2 },
    { title: r`Minoration de $\ln(1+t)$`, prompt: r`Pour tout réel $t\ge0$, on a :`, type: "qcm", options: [r`$\ln(1+t)\ge t$`, r`$\ln(1+t)\le t-\frac{t^2}{2}$`, r`$\ln(1+t)\ge t-\frac{t^2}{2}$`, r`$\ln(1+t)\le t^2$`], answer: { type: "qcm", correct: [2] }, difficulty: 2 },
    { title: r`Majoration $\ln(1+t)\le t$`, prompt: r`A-t-on $\ln(1+t)\le t$ pour tout réel $t\ge0$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 2 },
    { title: r`Encadrement de $n\ln\left(1+\frac1n\right)$`, prompt: r`Cocher les affirmations vraies sur l'encadrement qui définit $\mathrm{e}$.`, type: "multi", options: [r`pour tout $t\ge0$, $\ln(1+t)\le t$`, r`pour tout $t\ge0$, $\ln(1+t)\ge t-\frac{t^2}{2}$`, r`pour tout $n\ge1$, $1-\frac{1}{2n}\le n\ln\left(1+\frac1n\right)\le1$`, r`l'encadrement permet de conclure que $\left(1+\frac1n\right)^n\to0$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 3 },
    { title: r`Dérivée de $h(t)=t-\ln(1+t)$`, prompt: r`La fonction $h$ définie sur $[0;+\infty[$ par $h(t)=t-\ln(1+t)$ a pour dérivée :`, type: "qcm", options: [r`$\frac{1}{1+t}$`, r`$\frac{t}{1+t}$`, r`$\frac{t^2}{1+t}$`, r`$1-t$`], answer: { type: "qcm", correct: [1] }, difficulty: 3 },
    { title: r`Limite de $\frac1n\ln\left(\left(1+\frac1n\right)^n\right)$`, prompt: r`Quelle est la limite $\lim_{n\to+\infty}\frac1n\ln\left(\left(1+\frac1n\right)^n\right)$ ?`, type: "numeric", answer: { type: "numeric", value: 0 }, difficulty: 3 },
    { title: r`Dérivée de $k(t)=\ln(1+t)-t+\frac{t^2}{2}$`, prompt: r`La fonction $k$ définie sur $[0;+\infty[$ par $k(t)=\ln(1+t)-t+\frac{t^2}{2}$ a pour dérivée :`, type: "qcm", options: [r`$\frac{t}{1+t}$`, r`$\frac{t^2}{1+t}$`, r`$\frac{1}{1+t}-1$`, r`$0$`], answer: { type: "qcm", correct: [1] }, difficulty: 3 },
    { title: r`Validité des deux inégalités`, prompt: r`Les inégalités $\ln(1+t)\le t$ et $\ln(1+t)\ge t-\frac{t^2}{2}$ sont-elles vraies pour tout $t\ge0$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 4 },
    { title: r`Démonstration de l'encadrement`, prompt: r`Cocher les étapes vraies de la démonstration de $\left(1+\frac1n\right)^n\to\mathrm{e}$.`, type: "multi", options: [r`$h'(t)=\frac{t}{1+t}\ge0$ et $h(0)=0$ donnent $\ln(1+t)\le t$`, r`$k'(t)=\frac{t^2}{1+t}\ge0$ et $k(0)=0$ donnent $\ln(1+t)\ge t-\frac{t^2}{2}$`, r`en prenant $t=\frac1n$ et en multipliant par $n$, on obtient $1-\frac{1}{2n}\le n\ln\left(1+\frac1n\right)\le1$`, r`la borne inférieure $1-\frac{1}{2n}$ tend vers $0$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 4 },
    { title: r`Quotient par $\mathrm{e}$`, prompt: r`Quelle est la limite $\lim_{n\to+\infty}\frac{\left(1+\frac1n\right)^n}{\mathrm{e}}$ ?`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 4 },
    { title: r`Limite de $\frac1n\left(1+\frac1n\right)^n$`, prompt: r`Quelle est la limite $\lim_{n\to+\infty}\frac1n\left(1+\frac1n\right)^n$ ?`, type: "numeric", answer: { type: "numeric", value: 0 }, difficulty: 4 },
    { title: r`Encadrement final`, prompt: r`Quel encadrement obtient-on pour $\left(1+\frac1n\right)^n$ ?`, type: "qcm", options: [r`$1-\frac{1}{2n}\le\left(1+\frac1n\right)^n\le1$`, r`$\mathrm{e}\le\left(1+\frac1n\right)^n\le\mathrm{e}^{1+\frac{1}{2n}}$`, r`$\mathrm{e}^{1+\frac{1}{2n}}\le\left(1+\frac1n\right)^n\le\mathrm{e}$`, r`$\mathrm{e}^{1-\frac{1}{2n}}\le\left(1+\frac1n\right)^n\le\mathrm{e}$`], answer: { type: "qcm", correct: [3] }, difficulty: 5 },
    { title: r`Théorème d'encadrement`, prompt: r`Le théorème d'encadrement permet-il de conclure que $\left(1+\frac1n\right)^n\to\mathrm{e}$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 5 },
    { title: r`Synthèse sur la limite de $\mathrm{e}$`, prompt: r`Cocher les affirmations vraies sur la suite $\left(1+\frac1n\right)^n$.`, type: "multi", options: [r`la borne inférieure $\mathrm{e}^{1-\frac{1}{2n}}$ tend vers $\mathrm{e}$`, r`la borne supérieure est constante égale à $\mathrm{e}$`, r`par encadrement, $\left(1+\frac1n\right)^n\to\mathrm{e}$`, r`la suite $\left(1+\frac1n\right)^n$ tend vers $+\infty$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 6 },
    { title: r`Limite de $\frac{\mathrm{e}}{\left(1+\frac1n\right)^n}$`, prompt: r`Quelle est la limite $\lim_{n\to+\infty}\frac{\mathrm{e}}{\left(1+\frac1n\right)^n}$ ?`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 6 },
  ],
  "tle-exponentielle-p10-s3": [
    { title: r`Limite de $2^x$ en $-\infty$`, prompt: r`Quelle est la limite $\lim_{x\to-\infty}2^x$ ?`, type: "numeric", answer: { type: "numeric", value: 0 }, difficulty: 1 },
    { title: r`Définition de $a^x$`, prompt: r`Pour $a>0$ et $a\ne1$, pour tout réel $x$, on a :`, type: "qcm", options: [r`$a^x=\mathrm{e}^{a\ln x}$`, r`$a^x=\mathrm{e}^{x\ln a}$`, r`$a^x=x\ln a$`, r`$a^x=\mathrm{e}^{x+a}$`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Écriture de $2^x$ avec la base $\mathrm{e}$`, prompt: r`A-t-on $2^x=\mathrm{e}^{x\ln2}$ pour tout réel $x$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 1 },
    { title: r`Résolution de $2^x=1$`, prompt: r`Quelle est la solution de l'équation $2^x=1$ ?`, type: "numeric", answer: { type: "numeric", value: 0 }, difficulty: 1 },
    { title: r`Valeur de $a^0$`, prompt: r`Pour tout réel $a>0$, la valeur de $a^0$ est :`, type: "qcm", options: [r`$0$`, r`$a$`, r`$1$`, r`$\ln a$`], answer: { type: "qcm", correct: [2] }, difficulty: 2 },
    { title: r`Limite de $\left(\frac12\right)^x$ en $+\infty$`, prompt: r`Quelle est la limite $\lim_{x\to+\infty}\left(\frac12\right)^x$ ?`, type: "numeric", answer: { type: "numeric", value: 0 }, difficulty: 2 },
    { title: r`Dérivée de $a^x$`, prompt: r`La dérivée de $x\mapsto a^x$ (pour $a>0$ et $a\ne1$) est :`, type: "qcm", options: [r`$(\ln a)\,a^x$`, r`$a^x$`, r`$a^x\ln x$`, r`$x\,a^{x-1}$`], answer: { type: "qcm", correct: [0] }, difficulty: 2 },
    { title: r`Limite de $\left(\frac12\right)^x$ en $+\infty$`, prompt: r`A-t-on $\lim_{x\to+\infty}\left(\frac12\right)^x=0$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 2 },
    { title: r`Règles de calcul avec $a^x$`, prompt: r`Cocher les égalités vraies pour $a,b>0$ et tous réels $x,y$.`, type: "multi", options: [r`$a^{x+y}=a^x a^y$`, r`$(a^x)^y=a^{xy}$`, r`$(ab)^x=a^x b^x$`, r`$a^{x+y}=a^x+a^y$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 3 },
    { title: r`Variation de $a^x$ pour $0<a<1$`, prompt: r`Pour $0<a<1$, la fonction $x\mapsto a^x$ est :`, type: "qcm", options: [r`strictement croissante sur $\mathbb{R}$`, r`strictement décroissante sur $\mathbb{R}$`, r`constante sur $\mathbb{R}$`, r`affine non constante sur $\mathbb{R}$`], answer: { type: "qcm", correct: [1] }, difficulty: 3 },
    { title: r`Valeur de $4^{1/2}$`, prompt: r`Quelle est la valeur de $4^{1/2}$ ?`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 3 },
    { title: r`Dérivée de $2^x$`, prompt: r`La dérivée de la fonction $x\mapsto2^x$ est :`, type: "qcm", options: [r`$2^x$`, r`$x\,2^{x-1}$`, r`$(\ln2)\,2^x$`, r`$2^x\ln x$`], answer: { type: "qcm", correct: [2] }, difficulty: 3 },
    { title: r`Croissance comparée de $2^x$ et $x$`, prompt: r`A-t-on $\lim_{x\to+\infty}\frac{2^x}{x}=+\infty$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 4 },
    { title: r`Propriétés de la fonction $a^x$`, prompt: r`Cocher les affirmations vraies sur la fonction $x\mapsto a^x$.`, type: "multi", options: [r`pour tout $a>1$, $x\mapsto a^x$ est strictement croissante sur $\mathbb{R}$`, r`pour tout $0<a<1$, $x\mapsto a^x$ est strictement décroissante sur $\mathbb{R}$`, r`la dérivée de $x\mapsto a^x$ est $x\mapsto(\ln a)a^x$`, r`pour tout $a>1$, $\lim_{x\to+\infty}\frac{a^x}{x}=0$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 4 },
    { title: r`Limite de $\frac{x}{2^x}$ en $+\infty$`, prompt: r`Quelle est la limite $\lim_{x\to+\infty}\frac{x}{2^x}$ ?`, type: "numeric", answer: { type: "numeric", value: 0 }, difficulty: 4 },
    { title: r`Limite de $\frac{x^2}{2^x}$ en $+\infty$`, prompt: r`Quelle est la limite $\lim_{x\to+\infty}\frac{x^2}{2^x}$ ?`, type: "numeric", answer: { type: "numeric", value: 0 }, difficulty: 4 },
    { title: r`Limite de $\frac{2^x}{x^n}$ en $+\infty$`, prompt: r`Pour tout entier $n\ge1$, la limite $\lim_{x\to+\infty}\frac{2^x}{x^n}$ vaut :`, type: "qcm", options: [r`$0$`, r`$1$`, r`$\ln2$`, r`$+\infty$`], answer: { type: "qcm", correct: [3] }, difficulty: 5 },
    { title: r`Croissance comparée de $\left(\frac32\right)^x$ et $x^2$`, prompt: r`A-t-on $\lim_{x\to+\infty}\frac{(3/2)^x}{x^2}=+\infty$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 5 },
    { title: r`Synthèse sur les exponentielles de base $a$`, prompt: r`Cocher les affirmations vraies sur les fonctions exponentielles de base $a$.`, type: "multi", options: [r`$2^x=\mathrm{e}^{x\ln2}$ pour tout réel $x$`, r`pour tout entier $n\ge1$, $\lim_{x\to+\infty}\frac{2^x}{x^n}=+\infty$`, r`pour tout $0<a<1$, $\lim_{x\to+\infty}a^x=0$`, r`pour tout $0<a<1$, $\lim_{x\to+\infty}a^x=+\infty$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 6 },
    { title: r`Limite de $\frac{2^x-x^3}{2^x}$ en $+\infty$`, prompt: r`Quelle est la limite $\lim_{x\to+\infty}\frac{2^x-x^3}{2^x}$ ?`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 6 },
  ],
  "tle-exponentielle-p10-s5": [
    { title: r`Limite de $\left(\frac12\right)^n$`, prompt: r`Quelle est la limite de la suite $\left(\frac12\right)^n$ quand $n\to+\infty$ ?`, type: "numeric", answer: { type: "numeric", value: 0 }, difficulty: 1 },
    { title: r`Limite de $u_0q^n$ pour $q>1$`, prompt: r`Pour $q>1$ et $u_0>0$, la limite de la suite $u_n=u_0q^n$ est :`, type: "qcm", options: [r`$0$`, r`$+\infty$`, r`$1$`, r`$-\infty$`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Limite de $(0{,}9)^n$`, prompt: r`A-t-on $\lim_{n\to+\infty}(0{,}9)^n=0$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 1 },
    { title: r`Premier terme de $u_n=2\times3^n$`, prompt: r`Quelle est la valeur du premier terme $u_0$ de la suite $u_n=2\times3^n$ ?`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 1 },
    { title: r`Limite de $q^n$ pour $0<q<1$`, prompt: r`Pour $0<q<1$, la limite de la suite $q^n$ est :`, type: "qcm", options: [r`$+\infty$`, r`$1$`, r`$0$`, r`$q$`], answer: { type: "qcm", correct: [2] }, difficulty: 2 },
    { title: r`Troisième terme de $u_n=5\times\left(\frac12\right)^n$`, prompt: r`Quelle est la valeur de $u_2$ pour la suite $u_n=5\times\left(\frac12\right)^n$ ?`, type: "numeric", answer: { type: "numeric", value: 1.25 }, difficulty: 2 },
    { title: r`Limite de $u_0q^n$ pour $q>1$ et $u_0<0$`, prompt: r`Pour $q>1$ et $u_0<0$, la limite de la suite $u_n=u_0q^n$ est :`, type: "qcm", options: [r`$+\infty$`, r`$0$`, r`$-\infty$`, r`$1$`], answer: { type: "qcm", correct: [2] }, difficulty: 2 },
    { title: r`Divergence de $u_0q^n$`, prompt: r`A-t-on $\lim_{n\to+\infty}u_0q^n=+\infty$ lorsque $q>1$ et $u_0>0$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 2 },
    { title: r`Limites des suites géométriques`, prompt: r`Cocher les affirmations vraies sur les suites géométriques $u_n=u_0q^n$.`, type: "multi", options: [r`si $q>1$ et $u_0>0$, alors $\lim_{n\to+\infty}u_n=+\infty$`, r`si $0<q<1$, alors $\lim_{n\to+\infty}u_n=0$`, r`$u_n=u_0\mathrm{e}^{n\ln q}$ pour tout $n$`, r`si $q>1$ et $u_0<0$, alors $\lim_{n\to+\infty}u_n=+\infty$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 3 },
    { title: r`Suite tendant vers $0$`, prompt: r`Laquelle de ces suites tend vers $0$ quand $n\to+\infty$ ?`, type: "qcm", options: [r`$u_n=2^n$`, r`$u_n=\left(\frac54\right)^n$`, r`$u_n=\left(\frac34\right)^n$`, r`$u_n=1^n$`], answer: { type: "qcm", correct: [2] }, difficulty: 3 },
    { title: r`Limite de $n\left(\frac23\right)^n$`, prompt: r`Quelle est la limite $\lim_{n\to+\infty}n\left(\frac23\right)^n$ ?`, type: "numeric", answer: { type: "numeric", value: 0 }, difficulty: 3 },
    { title: r`Limite de $\frac{q^n}{n^k}$ pour $q>1$`, prompt: r`Pour $q>1$ et $k$ entier avec $k\ge1$, la limite $\lim_{n\to+\infty}\frac{q^n}{n^k}$ vaut :`, type: "qcm", options: [r`$0$`, r`$1$`, r`$k$`, r`$+\infty$`], answer: { type: "qcm", correct: [3] }, difficulty: 3 },
    { title: r`Limite de $\frac{2^n}{n}$`, prompt: r`A-t-on $\lim_{n\to+\infty}\frac{2^n}{n}=+\infty$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 4 },
    { title: r`Croissance comparée des suites géométriques`, prompt: r`Cocher les affirmations vraies sur la comparaison des suites géométriques et des puissances de $n$.`, type: "multi", options: [r`pour tout $q>1$ et tout entier $k\ge1$, $\lim_{n\to+\infty}\frac{q^n}{n^k}=+\infty$`, r`pour tout $0<q<1$ et tout entier $k\ge1$, $\lim_{n\to+\infty}n^kq^n=0$`, r`si $q>1$ et $u_0>0$, la suite $u_n=u_0q^n$ croît plus vite que toute suite $n^k$`, r`si $0<q<1$, $\lim_{n\to+\infty}q^n=+\infty$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 4 },
    { title: r`Limite de $\frac{2^n+3^n}{3^n}$`, prompt: r`Quelle est la limite $\lim_{n\to+\infty}\frac{2^n+3^n}{3^n}$ ?`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 4 },
    { title: r`Raison d'un doublement`, prompt: r`Une suite géométrique $u_n=u_0q^n$, avec $q>1$ et $u_0>0$, vérifie $u_{n+N}=2u_n$ pour tout $n$. Quelle est la valeur de $q^N$ ?`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 4 },
    { title: r`Équation du temps de doublement`, prompt: r`Un capital est placé au taux $t$ par période de sorte que $C_n=C_0(1+t)^n$. Le temps de doublement $n$ vérifie :`, type: "qcm", options: [r`$(1+t)^n=2$`, r`$(1+t)^n=1$`, r`$n(1+t)=2$`, r`$(1+t)^2=n$`], answer: { type: "qcm", correct: [0] }, difficulty: 5 },
    { title: r`Croissance plus rapide que $n^2$`, prompt: r`Pour $q>1$ et $u_0>0$, la suite $u_n=u_0q^n$ croît-elle plus vite que la suite $n^2$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 5 },
    { title: r`Synthèse sur les suites géométriques`, prompt: r`Cocher les affirmations vraies sur les suites géométriques et leur comparaison avec les puissances de $n$.`, type: "multi", options: [r`pour tout $q>1$ et $u_0>0$, $\lim_{n\to+\infty}\frac{u_n}{n^2}=+\infty$`, r`pour tout $0<q<1$, $\lim_{n\to+\infty}n^2q^n=0$`, r`le temps de doublement d'un capital placé au taux $t$ par période est $n=\frac{\ln2}{\ln(1+t)}$`, r`pour tout $q>1$, $\lim_{n\to+\infty}\frac{q^n}{n}=0$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 6 },
    { title: r`Limite de $\frac{3^{n+1}+2^n}{3^n}$`, prompt: r`Quelle est la limite $\lim_{n\to+\infty}\frac{3^{n+1}+2^n}{3^n}$ ?`, type: "numeric", answer: { type: "numeric", value: 3 }, difficulty: 6 },
  ],
  "tle-exponentielle-p10-s6": [
    { title: r`Valeur de $\cosh0$`, prompt: r`Quelle est la valeur de $\cosh0$ ?`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 1 },
    { title: r`Expression de $\mathrm{e}^{-x}$`, prompt: r`Pour tout réel $x$, $\mathrm{e}^{-x}$ est égal à :`, type: "qcm", options: [r`$-\mathrm{e}^x$`, r`$\frac{1}{\mathrm{e}^x}$`, r`$\mathrm{e}^x$`, r`$\mathrm{e}^x-1$`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Parité de $\cosh$`, prompt: r`A-t-on $\cosh(-x)=\cosh(x)$ pour tout réel $x$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 1 },
    { title: r`Valeur de $\sinh0$`, prompt: r`Quelle est la valeur de $\sinh0$ ?`, type: "numeric", answer: { type: "numeric", value: 0 }, difficulty: 1 },
    { title: r`Parité de la fonction $\cosh$`, prompt: r`La fonction $\cosh$ définie par $\cosh x=\frac{\mathrm{e}^x+\mathrm{e}^{-x}}{2}$ est :`, type: "qcm", options: [r`impaire`, r`ni paire ni impaire`, r`paire`, r`constante`], answer: { type: "qcm", correct: [2] }, difficulty: 2 },
    { title: r`Valeur de $\cosh(\ln2)$`, prompt: r`Quelle est la valeur de $\cosh(\ln2)$ ?`, type: "numeric", answer: { type: "numeric", value: 1.25 }, difficulty: 2 },
    { title: r`Parité de la fonction $\sinh$`, prompt: r`La fonction $\sinh$ définie par $\sinh x=\frac{\mathrm{e}^x-\mathrm{e}^{-x}}{2}$ est :`, type: "qcm", options: [r`impaire`, r`paire`, r`ni paire ni impaire`, r`constante`], answer: { type: "qcm", correct: [0] }, difficulty: 2 },
    { title: r`Imparité de $\sinh$`, prompt: r`A-t-on $\sinh(-x)=-\sinh(x)$ pour tout réel $x$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 2 },
    { title: r`Définitions de $\cosh$ et $\sinh$`, prompt: r`Cocher les affirmations vraies sur les fonctions $\cosh$ et $\sinh$.`, type: "multi", options: [r`pour tout réel $x$, $\mathrm{e}^{-x}=\frac{1}{\mathrm{e}^x}$`, r`la fonction $\cosh$ définie par $\cosh x=\frac{\mathrm{e}^x+\mathrm{e}^{-x}}{2}$ est paire`, r`la fonction $\sinh$ définie par $\sinh x=\frac{\mathrm{e}^x-\mathrm{e}^{-x}}{2}$ est impaire`, r`pour tout réel $x$, $\cosh x\le1$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 3 },
    { title: r`Identité $\cosh^2x-\sinh^2x$`, prompt: r`Pour tout réel $x$, la valeur de $\cosh^2x-\sinh^2x$ est :`, type: "qcm", options: [r`$0$`, r`$-1$`, r`$\mathrm{e}^x$`, r`$1$`], answer: { type: "qcm", correct: [3] }, difficulty: 3 },
    { title: r`Valeur de $\sinh(\ln2)$`, prompt: r`Quelle est la valeur de $\sinh(\ln2)$ ?`, type: "numeric", answer: { type: "numeric", value: 0.75 }, difficulty: 3 },
    { title: r`Symétrie des courbes de $\exp$ et $\exp(-x)$`, prompt: r`Les courbes de $x\mapsto\mathrm{e}^x$ et de $x\mapsto\mathrm{e}^{-x}$ sont symétriques par rapport :`, type: "qcm", options: [r`à l'axe des abscisses`, r`à l'origine du repère`, r`à l'axe des ordonnées`, r`à la droite d'équation $y=x$`], answer: { type: "qcm", correct: [2] }, difficulty: 3 },
    { title: r`Minimum de $\cosh$`, prompt: r`A-t-on $\cosh x\ge1$ pour tout réel $x$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 4 },
    { title: r`Propriétés de $\cosh$ et $\sinh$`, prompt: r`Cocher les affirmations vraies sur les fonctions $\cosh$ et $\sinh$.`, type: "multi", options: [r`$\cosh^2x-\sinh^2x=1$ pour tout réel $x$`, r`$\cosh x\ge1$ pour tout réel $x$`, r`$\sinh x$ a le même signe que $x$`, r`$\cosh x+\sinh x=\mathrm{e}^{-x}$ pour tout réel $x$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 4 },
    { title: r`Limite de $\mathrm{e}^{-x}$ en $+\infty$`, prompt: r`Quelle est la limite $\lim_{x\to+\infty}\mathrm{e}^{-x}$ ?`, type: "numeric", answer: { type: "numeric", value: 0 }, difficulty: 4 },
    { title: r`Valeur de $\cosh(\ln3)+\sinh(\ln3)$`, prompt: r`Quelle est la valeur de $\cosh(\ln3)+\sinh(\ln3)$ ?`, type: "numeric", answer: { type: "numeric", value: 3 }, difficulty: 4 },
    { title: r`Expression de $\cosh x-\sinh x$`, prompt: r`Pour tout réel $x$, $\cosh x-\sinh x$ est égal à :`, type: "qcm", options: [r`$\mathrm{e}^x$`, r`$\mathrm{e}^{-x}$`, r`$1$`, r`$-\mathrm{e}^{-x}$`], answer: { type: "qcm", correct: [1] }, difficulty: 5 },
    { title: r`Expression de $\cosh x+\sinh x$`, prompt: r`A-t-on $\cosh x+\sinh x=\mathrm{e}^x$ pour tout réel $x$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 5 },
    { title: r`Synthèse sur la parité et la symétrie`, prompt: r`Cocher les affirmations vraies sur les fonctions $\cosh$, $\sinh$ et la symétrie de $\exp$.`, type: "multi", options: [r`pour tout réel $x$, $\cosh x-\sinh x=\mathrm{e}^{-x}$`, r`pour tout réel $x$, $\cosh x+\sinh x=\mathrm{e}^{x}$`, r`la courbe de $x\mapsto\mathrm{e}^{-x}$ est la symétrique de celle de $x\mapsto\mathrm{e}^{x}$ par rapport à l'axe des ordonnées`, r`la fonction $\sinh$ est paire`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 6 },
    { title: r`Produit $(\cosh x-\sinh x)(\cosh x+\sinh x)$`, prompt: r`Pour tout réel $x$, on a $(\cosh x-\sinh x)(\cosh x+\sinh x)=1$. Si $\cosh x+\sinh x=4$, quelle est la valeur de $\cosh x-\sinh x$ ?`, type: "numeric", answer: { type: "numeric", value: 0.25 }, difficulty: 6 },
  ],
  "tle-exponentielle-p11-s0": [
    { title: r`Définition de la fonction exponentielle`, prompt: r`Quelle propriété caractérise la fonction exponentielle $\exp$ ?`, type: "qcm", options: [r`$f'(x)=1$ et $f(0)=1$`, r`$f'(x)=f(x)$ et $f(0)=0$`, r`$f'(x)=f(x)$ et $f(0)=1$`, r`$f''(x)=f(x)$ et $f(0)=1$`], answer: { type: "qcm", correct: [2] }, difficulty: 1 },
    { title: r`Valeur de $e^{0}$`, prompt: r`Déterminer la valeur de $e^{0}$.`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 1 },
    { title: r`Domaine de définition de l'exponentielle`, prompt: r`Vrai ou faux : la fonction exponentielle est définie seulement sur $]0,+\infty[$. Répondre par « vrai » ou par « faux ».`, type: "short", answer: { type: "short", accepted: ["faux"] }, difficulty: 1 },
    { title: r`Nombre dérivé de $e^{x}$ en $0$`, prompt: r`On pose $f(x)=e^{x}$. Déterminer $f'(0)$.`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 1 },
    { title: r`Formules de base de l'exponentielle`, prompt: r`Parmi les formules suivantes, lesquelles sont correctes ?`, type: "multi", options: [r`$(e^{x})'=e^{x}$`, r`$e^{a+b}=e^{a}e^{b}$`, r`$e^{a+b}=e^{a}+e^{b}$`, r`$e^{-x}=\dfrac{1}{e^{x}}$`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 2 },
    { title: r`Égalité vraie pour tout réel $x$`, prompt: r`Quelle égalité est vraie pour tout réel $x$ ?`, type: "qcm", options: [r`$e^{2x}=2e^{x}$`, r`$e^{2x}=(e^{x})^2$`, r`$e^{x+1}=e^{x}+1$`, r`$e^{-x}=-e^{x}$`], answer: { type: "qcm", correct: [1] }, difficulty: 2 },
    { title: r`Dérivée de $e^{3x}$ en $0$`, prompt: r`On pose $f(x)=e^{3x}$. Déterminer $f'(0)$.`, type: "numeric", answer: { type: "numeric", value: 3 }, difficulty: 2 },
    { title: r`Signe de la fonction exponentielle`, prompt: r`Vrai ou faux : pour tout réel $x$, on a $e^{x}>0$. Répondre par « vrai » ou par « faux ».`, type: "short", answer: { type: "short", accepted: ["vrai"] }, difficulty: 2 },
    { title: r`Valeur approchée de $e^{1/2}$`, prompt: r`On donne $e\approx2{,}718$. Donner la valeur de $e^{1/2}$ arrondie à $0{,}01$.`, type: "numeric", answer: { type: "numeric", value: 1.65 }, difficulty: 3 },
    { title: r`Reconnaître les formules de dérivation`, prompt: r`Parmi les formules suivantes, lesquelles sont correctes ?`, type: "multi", options: [r`$(e^{u})'=u'e^{u}$`, r`$e^{a-b}=\dfrac{e^{a}}{e^{b}}$`, r`$(e^{a})^{n}=e^{na}$`, r`$e^{a+b}=e^{ab}$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 3 },
    { title: r`Limite en $-\infty$`, prompt: r`Que vaut $\lim_{x\to-\infty}e^{x}$ ?`, type: "qcm", options: [r`$0$`, r`$+\infty$`, r`$-\infty$`, r`$1$`], answer: { type: "qcm", correct: [0] }, difficulty: 3 },
    { title: r`Limite du taux d'accroissement en $0$`, prompt: r`Déterminer $\lim_{x\to0}\dfrac{e^{x}-1}{x}$.`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 3 },
    { title: r`Inégalité de convexité`, prompt: r`Vrai ou faux : pour tout réel $x$, on a $e^{x}\ge1+x$. Répondre par « vrai » ou par « faux ».`, type: "short", answer: { type: "short", accepted: ["vrai"] }, difficulty: 4 },
    { title: r`Primitive de $2e^{2x}$`, prompt: r`La fonction définie par $F(x)=e^{2x}$ est une primitive de quelle fonction ?`, type: "qcm", options: [r`$e^{2x}$`, r`$4e^{2x}$`, r`$2e^{2x}$`, r`$x e^{2x}$`], answer: { type: "qcm", correct: [2] }, difficulty: 4 },
    { title: r`Reconnaître des limites correctes`, prompt: r`Parmi les limites suivantes, lesquelles sont correctes ?`, type: "multi", options: [r`$\lim_{x\to-\infty}e^{x}=0$`, r`$\lim_{x\to+\infty}\dfrac{e^{x}}{x^2}=+\infty$`, r`$\lim_{x\to+\infty}\dfrac{x^3}{e^{x}}=0$`, r`$\lim_{x\to0}\dfrac{e^{x}-1}{x}=0$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 4 },
    { title: r`Résoudre $e^{2x+1}=e^{3x-1}$`, prompt: r`Résoudre l'équation $e^{2x+1}=e^{3x-1}$.`, type: "qcm", options: [r`$x=0$`, r`$x=-2$`, r`$x=1$`, r`$x=2$`], answer: { type: "qcm", correct: [3] }, difficulty: 4 },
    { title: r`Plus grand entier tel que $e^{x}\le e^{2}$`, prompt: r`Déterminer le plus grand entier $x$ tel que $e^{x}\le e^{2}$.`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 5 },
    { title: r`Équivalence avec le logarithme`, prompt: r`Vrai ou faux : pour $B>0$, on a $e^{A}\le B$ si et seulement si $A\le\ln B$. Répondre par « vrai » ou par « faux ».`, type: "short", answer: { type: "short", accepted: ["vrai"] }, difficulty: 5 },
    { title: r`Nombre de solutions de $e^{2x}-3e^{x}+2=0$`, prompt: r`Déterminer le nombre de solutions réelles de l'équation $e^{2x}-3e^{x}+2=0$.`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 6 },
    { title: r`Synthèse du formulaire`, prompt: r`Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`$\exp'=\exp$ et $\exp(0)=1$`, r`$e^{a+b}=e^{a}e^{b}$`, r`$\lim_{x\to-\infty}e^{x}=0$`, r`$e^{2x}=2e^{x}$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 6 },
  ],
  "tle-exponentielle-p11-s1": [
    { title: r`Valeur de $e^{0}$`, prompt: r`Que vaut $e^{0}$ ?`, type: "qcm", options: [r`$0$`, r`$1$`, r`$e$`, r`$\dfrac{1}{e}$`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Valeur approchée de $e$ au centième`, prompt: r`On donne $e\approx2{,}718$. Donner la valeur de $e$ arrondie au centième.`, type: "numeric", answer: { type: "numeric", value: 2.72 }, difficulty: 1 },
    { title: r`Signe de $e^{x}$`, prompt: r`Vrai ou faux : pour tout réel $x$, on a $e^{x}>0$. Répondre par « vrai » ou par « faux ».`, type: "short", answer: { type: "short", accepted: ["vrai"] }, difficulty: 1 },
    { title: r`Résoudre $e^{x}=1$`, prompt: r`Résoudre l'équation $e^{x}=1$.`, type: "numeric", answer: { type: "numeric", value: 0 }, difficulty: 1 },
    { title: r`Premières propriétés de valeurs et de signe`, prompt: r`Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`$e^{x}>0$ pour tout réel $x$`, r`$e^{0}=1$`, r`$e^{-x}=\dfrac{1}{e^{x}}$`, r`$e^{x}<0$ pour tout réel $x<0$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 2 },
    { title: r`Expression de $e^{-x}$`, prompt: r`Pour tout réel $x$, à quoi est égal $e^{-x}$ ?`, type: "qcm", options: [r`$-e^{x}$`, r`$\dfrac{1}{e^{x}}$`, r`$e^{x}$`, r`$-\dfrac{1}{e^{x}}$`], answer: { type: "qcm", correct: [1] }, difficulty: 2 },
    { title: r`Valeur approchée de $e^{-1}$`, prompt: r`On donne $e\approx2{,}718$. Donner la valeur de $e^{-1}$ arrondie à $0{,}001$.`, type: "numeric", answer: { type: "numeric", value: 0.368 }, difficulty: 2 },
    { title: r`$e^{-x}=-e^{x}$ est-elle vraie ?`, prompt: r`Vrai ou faux : pour tout réel $x$, on a $e^{-x}=-e^{x}$. Répondre par « vrai » ou par « faux ».`, type: "short", answer: { type: "short", accepted: ["faux"] }, difficulty: 2 },
    { title: r`Valeur approchée de $e^{1/2}$`, prompt: r`On donne $e\approx2{,}718$. Donner la valeur de $e^{1/2}$ arrondie à $0{,}01$.`, type: "numeric", answer: { type: "numeric", value: 1.65 }, difficulty: 3 },
    { title: r`Comparer $e^{-1}$ à $0$ et à $1$`, prompt: r`Parmi les affirmations suivantes sur $e^{-1}$ et $e^{1}$, lesquelles sont vraies ?`, type: "multi", options: [r`$e^{-1}>0$`, r`$e^{-1}<1$`, r`$e^{1}>1$`, r`$e^{-1}<0$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 3 },
    { title: r`Égalité dans $e^{x}\ge1+x$`, prompt: r`L'égalité $e^{x}=1+x$ a lieu pour quelle valeur de $x$ ?`, type: "qcm", options: [r`$x=0$`, r`$x=1$`, r`$x=-1$`, r`Pour tout réel $x$`], answer: { type: "qcm", correct: [0] }, difficulty: 3 },
    { title: r`Position de $e^{-10}$`, prompt: r`Sans calculatrice, le réel $e^{-10}$ est-il plus proche de $0$ ou de $1$ ? Répondre par $0$ ou par $1$.`, type: "numeric", answer: { type: "numeric", value: 0 }, difficulty: 3 },
    { title: r`Inégalité $e^{x}\ge1+x$ et cas d'égalité`, prompt: r`Vrai ou faux : pour tout réel $x$, on a $e^{x}\ge1+x$, avec égalité si et seulement si $x=0$. Répondre par « vrai » ou par « faux ».`, type: "short", answer: { type: "short", accepted: ["vrai"] }, difficulty: 4 },
    { title: r`Résoudre $e^{2x}=1$`, prompt: r`Résoudre l'équation $e^{2x}=1$.`, type: "qcm", options: [r`$x=0$`, r`$x=1$`, r`$x=\dfrac{1}{2}$`, r`$x=-1$`], answer: { type: "qcm", correct: [0] }, difficulty: 4 },
    { title: r`Propriétés de signe et de comparaison`, prompt: r`Parmi les affirmations suivantes, lesquelles sont vraies pour tout réel $x$ ?`, type: "multi", options: [r`$e^{x}>0$`, r`$e^{x}\ge1+x$`, r`$e^{x}=1+x$ si et seulement si $x=0$`, r`$e^{x}\le0$ pour tout $x\le0$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 4 },
    { title: r`Propriété vraie pour tout réel $x$`, prompt: r`Parmi les propriétés suivantes, laquelle est vraie pour tout réel $x$ ?`, type: "qcm", options: [r`$e^{x}\le1+x$`, r`$e^{x}=1+x$`, r`$e^{x}<0$ pour $x<0$`, r`$e^{x}\ge1+x$`], answer: { type: "qcm", correct: [3] }, difficulty: 4 },
    { title: r`Minorant de $e^{2}$ par l'inégalité de convexité`, prompt: r`En utilisant l'inégalité $e^{x}\ge1+x$, déterminer le minorant $1+x$ de $e^{2}$ obtenu pour $x=2$.`, type: "numeric", answer: { type: "numeric", value: 3 }, difficulty: 5 },
    { title: r`Inégalité stricte pour $x<0$`, prompt: r`Vrai ou faux : pour tout réel $x<0$, on a $e^{x}>1+x$. Répondre par « vrai » ou par « faux ».`, type: "short", answer: { type: "short", accepted: ["vrai"] }, difficulty: 5 },
    { title: r`Valeur de $g(0)$ pour $g(x)=e^{x}-1-x$`, prompt: r`On pose $g(x)=e^{x}-1-x$. Sachant que $g(x)\ge0$ pour tout réel $x$, déterminer $g(0)$.`, type: "numeric", answer: { type: "numeric", value: 0 }, difficulty: 6 },
    { title: r`Synthèse sur les valeurs et le signe`, prompt: r`Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`$e^{x}>0$ pour tout réel $x$`, r`$e^{0}=1$ et $e^{1}=e$`, r`$e^{x}\ge1+x$ pour tout réel $x$`, r`$e^{-x}<0$ pour tout réel $x$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 6 },
  ],
  "tle-exponentielle-p11-s2": [
    { title: r`Produit $e^{3}e^{-3}$`, prompt: r`Que vaut le produit $e^{3}e^{-3}$ ?`, type: "qcm", options: [r`$0$`, r`$1$`, r`$e$`, r`$e^{6}$`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Produit $e^{2}e^{5}$`, prompt: r`On sait que $e^{2}e^{5}=e^{a}$ pour un réel $a$. Déterminer $a$.`, type: "numeric", answer: { type: "numeric", value: 7 }, difficulty: 1 },
    { title: r`$e^{a}e^{b}=e^{ab}$ est-elle vraie ?`, prompt: r`Vrai ou faux : pour tous réels $a$ et $b$, on a $e^{a}e^{b}=e^{ab}$. Répondre par « vrai » ou par « faux ».`, type: "short", answer: { type: "short", accepted: ["faux"] }, difficulty: 1 },
    { title: r`Simplifier $\dfrac{e^{x+2}}{e^{x}}$`, prompt: r`Pour tout réel $x$, on a $\dfrac{e^{x+2}}{e^{x}}=e^{a}$ où $a$ est un réel constant. Déterminer $a$.`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 1 },
    { title: r`Propriétés algébriques de base`, prompt: r`Parmi les égalités suivantes, lesquelles sont vraies pour tous réels $a$ et $b$ ?`, type: "multi", options: [r`$e^{a+b}=e^{a}e^{b}$`, r`$e^{a-b}=\dfrac{e^{a}}{e^{b}}$`, r`$e^{-a}=\dfrac{1}{e^{a}}$`, r`$e^{a+b}=e^{ab}$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 2 },
    { title: r`Simplifier $(e^{x})^4$`, prompt: r`Pour tout réel $x$, à quoi est égale l'expression $(e^{x})^4$ ?`, type: "qcm", options: [r`$e^{x^4}$`, r`$4e^{x}$`, r`$e^{4x}$`, r`$e^{4}$`], answer: { type: "qcm", correct: [2] }, difficulty: 2 },
    { title: r`Quotient $\dfrac{e^{5}}{e^{8}}$`, prompt: r`On sait que $\dfrac{e^{5}}{e^{8}}=e^{a}$ pour un réel $a$. Déterminer $a$.`, type: "numeric", answer: { type: "numeric", value: -3 }, difficulty: 2 },
    { title: r`$e^{2x}=2e^{x}$ est-elle vraie ?`, prompt: r`Vrai ou faux : pour tout réel $x$, on a $e^{2x}=2e^{x}$. Répondre par « vrai » ou par « faux ».`, type: "short", answer: { type: "short", accepted: ["faux"] }, difficulty: 2 },
    { title: r`Produit $e^{3}e^{3}$`, prompt: r`On sait que $e^{3}e^{3}=e^{a}$ pour un réel $a$. Déterminer $a$.`, type: "numeric", answer: { type: "numeric", value: 6 }, difficulty: 3 },
    { title: r`Expressions égales à $e^{3x}$`, prompt: r`Parmi les expressions suivantes, lesquelles sont égales à $e^{3x}$ pour tout réel $x$ ?`, type: "multi", options: [r`$e^{x}e^{2x}$`, r`$(e^{x})^3$`, r`$e^{3}e^{x}$`, r`$\dfrac{e^{4x}}{e^{x}}$`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 3 },
    { title: r`Simplifier $\dfrac{e^{4x+2}}{e^{x}}$`, prompt: r`Pour tout réel $x$, quelle est la forme simplifiée de $\dfrac{e^{4x+2}}{e^{x}}$ ?`, type: "qcm", options: [r`$e^{3x+2}$`, r`$e^{3x}$`, r`$e^{4x+2}$`, r`$e^{5x+2}$`], answer: { type: "qcm", correct: [0] }, difficulty: 3 },
    { title: r`Simplifier $\dfrac{e^{2x+5}}{e^{x+1}}$`, prompt: r`Pour tout réel $x$, on a $\dfrac{e^{2x+5}}{e^{x+1}}=e^{x+c}$. Déterminer le réel $c$.`, type: "numeric", answer: { type: "numeric", value: 4 }, difficulty: 3 },
    { title: r`Puissance d'une exponentielle`, prompt: r`Vrai ou faux : pour tout réel $a$ et tout entier $n$, on a $(e^{a})^n=e^{na}$. Répondre par « vrai » ou par « faux ».`, type: "short", answer: { type: "short", accepted: ["vrai"] }, difficulty: 4 },
    { title: r`Expression de $e^{a-b}$`, prompt: r`Pour tous réels $a$ et $b$, à quoi est égal $e^{a-b}$ ?`, type: "qcm", options: [r`$e^{a}e^{b}$`, r`$\dfrac{e^{b}}{e^{a}}$`, r`$-e^{a-b}$`, r`$\dfrac{e^{a}}{e^{b}}$`], answer: { type: "qcm", correct: [3] }, difficulty: 4 },
    { title: r`Expressions égales à $e^{2x+1}$`, prompt: r`Parmi les expressions suivantes, lesquelles sont égales à $e^{2x+1}$ pour tout réel $x$ ?`, type: "multi", options: [r`$e^{2x}e$`, r`$e^{x+1}e^{x}$`, r`$e^{2x}+e$`, r`$e^{2x+1}e^{0}$`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 4 },
    { title: r`Égalité vraie pour tout réel $x$`, prompt: r`Quelle égalité est vraie pour tout réel $x$ ?`, type: "qcm", options: [r`$e^{2x}=2e^{x}$`, r`$e^{x+2}=e^{x}e^{2}$`, r`$e^{x+2}=e^{x}+2$`, r`$e^{-x}=-e^{x}$`], answer: { type: "qcm", correct: [1] }, difficulty: 4 },
    { title: r`Simplifier $\dfrac{e^{3}e^{x}}{e^{2}}$`, prompt: r`Pour tout réel $x$, on a $\dfrac{e^{3}e^{x}}{e^{2}}=e^{x+c}$. Déterminer le réel $c$.`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 5 },
    { title: r`Produit $e^{x}e^{-x}$`, prompt: r`Vrai ou faux : pour tout réel $x$, on a $e^{x}e^{-x}=1$. Répondre par « vrai » ou par « faux ».`, type: "short", answer: { type: "short", accepted: ["vrai"] }, difficulty: 5 },
    { title: r`Déterminer $e^{2a}$ à partir de deux relations`, prompt: r`Deux réels $a$ et $b$ vérifient $e^{a}e^{b}=e^{9}$ et $e^{a-b}=e^{3}$. Déterminer l'exposant $n$ tel que $e^{2a}=e^{n}$.`, type: "numeric", answer: { type: "numeric", value: 12 }, difficulty: 6 },
    { title: r`Synthèse sur les propriétés algébriques`, prompt: r`Parmi les égalités suivantes, lesquelles sont vraies pour tous réels $a$, $b$ et $x$ ?`, type: "multi", options: [r`$e^{a+b}=e^{a}e^{b}$`, r`$e^{a-b}=\dfrac{e^{a}}{e^{b}}$`, r`$(e^{a})^n=e^{na}$`, r`$e^{2x}=2e^{x}$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 6 },
  ],
  "tle-exponentielle-p11-s3": [
    { title: r`Dérivée de $e^{x}$`, prompt: r`Quelle est la dérivée de la fonction définie par $f(x)=e^{x}$ ?`, type: "qcm", options: [r`$0$`, r`$1$`, r`$x e^{x-1}$`, r`$e^{x}$`], answer: { type: "qcm", correct: [3] }, difficulty: 1 },
    { title: r`Dérivée de $e^{2x}$ en $0$`, prompt: r`On pose $f(x)=e^{2x}$. Déterminer $f'(0)$.`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 1 },
    { title: r`Sens de variation de l'exponentielle`, prompt: r`Vrai ou faux : la fonction exponentielle est strictement croissante sur $\mathbb{R}$. Répondre par « vrai » ou par « faux ».`, type: "short", answer: { type: "short", accepted: ["vrai"] }, difficulty: 1 },
    { title: r`Dérivée de $e^{3x}$ en $0$`, prompt: r`On pose $f(x)=e^{3x}$. Déterminer $f'(0)$.`, type: "numeric", answer: { type: "numeric", value: 3 }, difficulty: 1 },
    { title: r`Formules de dérivée et convexité`, prompt: r`Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`$(e^{x})'=e^{x}$`, r`$(e^{u})'=u'e^{u}$`, r`La fonction exponentielle est convexe sur $\mathbb{R}$.`, r`La fonction exponentielle est décroissante sur $\mathbb{R}$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 2 },
    { title: r`Dérivée de $e^{-x}$`, prompt: r`Quelle est la dérivée de la fonction définie par $f(x)=e^{-x}$ ?`, type: "qcm", options: [r`$e^{-x}$`, r`$-e^{-x}$`, r`$e^{x}$`, r`$-e^{x}$`], answer: { type: "qcm", correct: [1] }, difficulty: 2 },
    { title: r`Dérivée de $x e^{x}$ en $0$`, prompt: r`On pose $f(x)=x e^{x}$. Déterminer $f'(0)$.`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 2 },
    { title: r`$(e^{2x})'=e^{2x}$ est-elle vraie ?`, prompt: r`Vrai ou faux : pour tout réel $x$, on a $(e^{2x})'=e^{2x}$. Répondre par « vrai » ou par « faux ».`, type: "short", answer: { type: "short", accepted: ["faux"] }, difficulty: 2 },
    { title: r`Dérivée de $e^{x}+e^{-x}$ en $0$`, prompt: r`On pose $f(x)=e^{x}+e^{-x}$. Déterminer $f'(0)$.`, type: "numeric", answer: { type: "numeric", value: 0 }, difficulty: 3 },
    { title: r`Dérivées et monotonie de l'exponentielle`, prompt: r`Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`$(e^{3x})'=3e^{3x}$`, r`$(e^{-x})'=-e^{-x}$`, r`La fonction exponentielle est convexe sur $\mathbb{R}$.`, r`La fonction exponentielle n'est pas monotone sur $\mathbb{R}$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 3 },
    { title: r`Primitive de $e^{2x}$`, prompt: r`Parmi les fonctions suivantes, laquelle est une primitive de $e^{2x}$ sur $\mathbb{R}$ ?`, type: "qcm", options: [r`$2e^{2x}+C$`, r`$e^{2x}+C$`, r`$\dfrac{1}{2}e^{2x}+C$`, r`$e^{2x+1}+C$`], answer: { type: "qcm", correct: [2] }, difficulty: 3 },
    { title: r`Dérivée de $e^{x^2}$ en $1$`, prompt: r`On pose $f(x)=e^{x^2}$ et on donne $e\approx2{,}718$. Déterminer $f'(1)$ arrondi à $0{,}01$.`, type: "numeric", answer: { type: "numeric", value: 5.44 }, difficulty: 3 },
    { title: r`Primitive de $u'e^{u}$`, prompt: r`Vrai ou faux : si $u$ est une fonction dérivable, alors $e^{u}+C$ est une primitive de $u'e^{u}$. Répondre par « vrai » ou par « faux ».`, type: "short", answer: { type: "short", accepted: ["vrai"] }, difficulty: 4 },
    { title: r`Dérivée de $e^{-2x}$ en $0$`, prompt: r`On pose $f(x)=e^{-2x}$. Déterminer $f'(0)$.`, type: "qcm", options: [r`$-2$`, r`$2$`, r`$-1$`, r`$0$`], answer: { type: "qcm", correct: [0] }, difficulty: 4 },
    { title: r`Primitives et dérivées avec l'exponentielle`, prompt: r`Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`$(e^{2x})'=2e^{2x}$`, r`$e^{2x}$ est une primitive de $2e^{2x}$.`, r`$(e^{-x})'=-e^{-x}$`, r`$-e^{x}$ est une primitive de $e^{x}$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 4 },
    { title: r`Minimum de $e^{2x}-2x$`, prompt: r`La fonction définie par $f(x)=e^{2x}-2x$ admet un minimum global en quel réel $x$ ?`, type: "qcm", options: [r`$x=0$`, r`$x=1$`, r`$x=\dfrac{1}{2}$`, r`$x=-1$`], answer: { type: "qcm", correct: [0] }, difficulty: 4 },
    { title: r`Dérivée de $e^{x^2-2x}$ en $1$`, prompt: r`On pose $f(x)=e^{x^2-2x}$. Déterminer $f'(1)$.`, type: "numeric", answer: { type: "numeric", value: 0 }, difficulty: 5 },
    { title: r`Dérivée de $e^{x^2}$ : vrai ou faux`, prompt: r`Vrai ou faux : la dérivée de la fonction définie par $f(x)=e^{x^2}$ est $f'(x)=2e^{x^2}$. Répondre par « vrai » ou par « faux ».`, type: "short", answer: { type: "short", accepted: ["faux"] }, difficulty: 5 },
    { title: r`Primitive avec condition initiale`, prompt: r`On note $F$ la primitive de la fonction $x\mapsto(2x+1)e^{x^2+x}$ telle que $F(0)=0$. On donne $e^2\approx7{,}389$. Déterminer $F(1)$ arrondi à $0{,}01$.`, type: "numeric", answer: { type: "numeric", value: 6.39 }, difficulty: 6 },
    { title: r`Synthèse sur dérivée et variation`, prompt: r`Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`$(e^{u})'=u'e^{u}$`, r`$(e^{x})'=e^{x}>0$`, r`La fonction exponentielle est convexe sur $\mathbb{R}$.`, r`La fonction $x\mapsto e^{-x}+C$ est une primitive de $e^{x}$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 6 },
  ],
  "tle-exponentielle-p11-s5": [
    { title: r`Résoudre $e^{2x}=e^{4}$`, prompt: r`Résoudre l'équation $e^{2x}=e^{4}$.`, type: "qcm", options: [r`$x=2$`, r`$x=4$`, r`$x=0$`, r`$x=\dfrac{1}{2}$`], answer: { type: "qcm", correct: [0] }, difficulty: 1 },
    { title: r`Résoudre $e^{x}=e^{3}$`, prompt: r`Résoudre l'équation $e^{x}=e^{3}$.`, type: "numeric", answer: { type: "numeric", value: 3 }, difficulty: 1 },
    { title: r`Équivalence $e^{A}=e^{B}$`, prompt: r`Vrai ou faux : pour tous réels $A$ et $B$, on a $e^{A}=e^{B}$ si et seulement si $A=B$. Répondre par « vrai » ou par « faux ».`, type: "short", answer: { type: "short", accepted: ["vrai"] }, difficulty: 1 },
    { title: r`Résoudre $e^{x+1}=e^{2x}$`, prompt: r`Résoudre l'équation $e^{x+1}=e^{2x}$.`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 1 },
    { title: r`Équivalences avec l'exponentielle`, prompt: r`Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`$e^{A}=e^{B}\iff A=B$`, r`$e^{A}<e^{B}\iff A<B$`, r`Pour $B>0$, $e^{A}\le B\iff A\le\ln B$`, r`$e^{A}=e^{B}\iff A=-B$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 2 },
    { title: r`Résoudre $e^{x}=2$`, prompt: r`Quelle est la solution de l'équation $e^{x}=2$ ?`, type: "qcm", options: [r`$x=2$`, r`$x=\ln2$`, r`$x=e^{2}$`, r`$x=\dfrac{1}{\ln2}$`], answer: { type: "qcm", correct: [1] }, difficulty: 2 },
    { title: r`Résoudre $e^{x-1}=1$`, prompt: r`Résoudre l'équation $e^{x-1}=1$.`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 2 },
    { title: r`Sens de l'inégalité $e^{A}<e^{B}$`, prompt: r`Vrai ou faux : pour tous réels $A$ et $B$, on a $e^{A}<e^{B}$ si et seulement si $A>B$. Répondre par « vrai » ou par « faux ».`, type: "short", answer: { type: "short", accepted: ["faux"] }, difficulty: 2 },
    { title: r`Résoudre $e^{3x}=e^{x+4}$`, prompt: r`Résoudre l'équation $e^{3x}=e^{x+4}$.`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 3 },
    { title: r`Inéquations de référence`, prompt: r`Parmi les équivalences suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`$e^{x}<1\iff x<0$`, r`$e^{x}\ge1\iff x\ge0$`, r`$e^{x}\le e^{2}\iff x\le2$`, r`$e^{x}>e^{3}\iff x<3$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 3 },
    { title: r`Résoudre $e^{2x}<e^{x+3}$`, prompt: r`Résoudre l'inéquation $e^{2x}<e^{x+3}$.`, type: "qcm", options: [r`$x<3$`, r`$x>3$`, r`$x<1$`, r`$x>1$`], answer: { type: "qcm", correct: [0] }, difficulty: 3 },
    { title: r`Nombre de solutions de $e^{2x}-3e^{x}+2=0$`, prompt: r`Déterminer le nombre de solutions réelles de l'équation $e^{2x}-3e^{x}+2=0$.`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 3 },
    { title: r`Équivalence avec $\ln B$`, prompt: r`Vrai ou faux : pour $B>0$, on a $e^{A}\le B$ si et seulement si $A\le\ln B$. Répondre par « vrai » ou par « faux ».`, type: "short", answer: { type: "short", accepted: ["vrai"] }, difficulty: 4 },
    { title: r`Résoudre $e^{x^2}=e^{2x}$`, prompt: r`Quel est l'ensemble des solutions de l'équation $e^{x^2}=e^{2x}$ ?`, type: "qcm", options: [r`$\{2\}$`, r`$\{0\}$`, r`$\{0,2\}$`, r`$\{1,2\}$`], answer: { type: "qcm", correct: [2] }, difficulty: 4 },
    { title: r`Changement de variable $X=e^{x}$`, prompt: r`Pour résoudre $e^{2x}-3e^{x}+2=0$, on pose $X=e^{x}$. Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`On doit imposer $X>0$.`, r`L'équation devient $X^2-3X+2=0$.`, r`Les solutions en $X$ sont $X=1$ et $X=2$.`, r`Les solutions de l'équation initiale sont $1$ et $2$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 4 },
    { title: r`Résoudre $e^{2x}-5e^{x}+6=0$`, prompt: r`Quel est l'ensemble des solutions réelles de l'équation $e^{2x}-5e^{x}+6=0$ ?`, type: "qcm", options: [r`$\{2,3\}$`, r`$\{\ln6\}$`, r`$\{0,\ln6\}$`, r`$\{\ln2,\ln3\}$`], answer: { type: "qcm", correct: [3] }, difficulty: 4 },
    { title: r`Plus grand entier solution de $e^{2x}\le e^{x+5}$`, prompt: r`Déterminer le plus grand entier $x$ tel que $e^{2x}\le e^{x+5}$.`, type: "numeric", answer: { type: "numeric", value: 5 }, difficulty: 5 },
    { title: r`L'inéquation $e^{2x}<0$`, prompt: r`Vrai ou faux : l'inéquation $e^{2x}<0$ n'a aucune solution réelle. Répondre par « vrai » ou par « faux ».`, type: "short", answer: { type: "short", accepted: ["vrai"] }, difficulty: 5 },
    { title: r`Plus grande solution de $e^{2x}-4e^{x}+3=0$`, prompt: r`On donne $\ln3\approx1{,}099$. Résoudre $e^{2x}-4e^{x}+3=0$ et donner sa plus grande solution, arrondie à $0{,}01$.`, type: "numeric", answer: { type: "numeric", value: 1.1 }, difficulty: 6 },
    { title: r`Synthèse sur les équations et inéquations`, prompt: r`Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`$e^{A}=e^{B}\iff A=B$`, r`$e^{A}<e^{B}\iff A<B$`, r`Pour $B>0$, $e^{A}\le B\iff A\le\ln B$`, r`L'équation $e^{x}=-1$ admet $x=0$ pour solution.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 6 },
  ],
  "tle-exponentielle-p11-s6": [
    { title: r`Solution générale de $y'=3y$`, prompt: r`Quelle est la solution générale de l'équation différentielle $y'=3y$ ?`, type: "qcm", options: [r`$y(x)=C e^{3x}$`, r`$y(x)=3C e^{x}$`, r`$y(x)=C e^{x/3}$`, r`$y(x)=C+3x$`], answer: { type: "qcm", correct: [0] }, difficulty: 1 },
    { title: r`Coefficient $a$ pour $y(x)=5e^{2x}$`, prompt: r`La fonction définie par $y(x)=5e^{2x}$ vérifie une équation $y'=ay$. Déterminer le coefficient $a$.`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 1 },
    { title: r`Solutions de $y'=ay$`, prompt: r`Vrai ou faux : les solutions de l'équation différentielle $y'=ay$ sont les fonctions définies par $y(x)=C e^{ax}$, où $C$ est une constante réelle. Répondre par « vrai » ou par « faux ».`, type: "short", answer: { type: "short", accepted: ["vrai"] }, difficulty: 1 },
    { title: r`Constante $C$ avec $y(0)=7$`, prompt: r`Une fonction vérifie $y'=ay$ et $y(0)=7$. Dans l'écriture $y(x)=C e^{ax}$, déterminer la constante $C$.`, type: "numeric", answer: { type: "numeric", value: 7 }, difficulty: 1 },
    { title: r`Formules de modélisation`, prompt: r`Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`Les solutions de $y'=ay$ sont $y(x)=C e^{ax}$.`, r`Si $y'=ay$ et $y(0)=y_0$, alors $y(x)=y_0 e^{ax}$.`, r`Pour $q>0$, on a $q^n=e^{n\ln q}$.`, r`Les solutions de $y'=ay$ se limitent à $y(x)=e^{ax}$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 2 },
    { title: r`Écrire $q^n$ avec l'exponentielle`, prompt: r`Pour $q>0$, à quoi est égal $q^n$ ?`, type: "qcm", options: [r`$e^{nq}$`, r`$e^{n\ln q}$`, r`$n e^{q}$`, r`$e^{q\ln n}$`], answer: { type: "qcm", correct: [1] }, difficulty: 2 },
    { title: r`Exposant de $9$ en base $e$`, prompt: r`On donne $\ln3\approx1{,}099$. Donner l'exposant $k$ tel que $9=e^{k}$, arrondi à $0{,}01$.`, type: "numeric", answer: { type: "numeric", value: 2.2 }, difficulty: 2 },
    { title: r`Formule $q^n=e^{n\ln q}$`, prompt: r`Vrai ou faux : pour tout réel $q>0$ et tout entier $n$, on a $q^n=e^{n\ln q}$. Répondre par « vrai » ou par « faux ».`, type: "short", answer: { type: "short", accepted: ["vrai"] }, difficulty: 2 },
    { title: r`Coefficient $a$ pour $y(x)=4e^{-0{,}5x}$`, prompt: r`La fonction définie par $y(x)=4e^{-0{,}5x}$ vérifie une équation $y'=ay$. Déterminer le coefficient $a$.`, type: "numeric", answer: { type: "numeric", value: -0.5 }, difficulty: 3 },
    { title: r`Reconnaître les formules de modélisation`, prompt: r`Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`Les solutions de $y'=ay$ sont $y(x)=C e^{ax}$.`, r`Si $y'=ay$ et $y(0)=y_0$, alors $y(x)=y_0 e^{ax}$.`, r`Pour $q>0$, on a $q^n=e^{n\ln q}$.`, r`Si $y'=ay$ et $y(0)=0$, l'unique solution est $y(x)=e^{ax}$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 3 },
    { title: r`Temps de doublement pour $y'=ay$`, prompt: r`Pour $a>0$, quel est le temps de doublement d'une grandeur vérifiant $y'=ay$ ?`, type: "qcm", options: [r`$T=\dfrac{\ln2}{a}$`, r`$T=\dfrac{a}{\ln2}$`, r`$T=\dfrac{\ln a}{2}$`, r`$T=\dfrac{2}{\ln a}$`], answer: { type: "qcm", correct: [0] }, difficulty: 3 },
    { title: r`Temps de doublement pour $y'=0{,}1y$`, prompt: r`Une grandeur vérifie $y'=0{,}1y$. On donne $\ln2\approx0{,}693$. Donner son temps de doublement arrondi à $0{,}01$.`, type: "numeric", answer: { type: "numeric", value: 6.93 }, difficulty: 3 },
    { title: r`Demi-vie et coefficient $-\lambda$`, prompt: r`Vrai ou faux : pour une grandeur vérifiant $y'=-\lambda y$ avec $\lambda>0$, la demi-vie est $T=\dfrac{\ln2}{\lambda}$. Répondre par « vrai » ou par « faux ».`, type: "short", answer: { type: "short", accepted: ["vrai"] }, difficulty: 4 },
    { title: r`Demi-vie pour $y'=-\lambda y$`, prompt: r`Pour $\lambda>0$, quelle est la demi-vie d'une grandeur vérifiant $y'=-\lambda y$ ?`, type: "qcm", options: [r`$T=\dfrac{\lambda}{\ln2}$`, r`$T=\dfrac{2}{\lambda}$`, r`$T=\dfrac{\ln\lambda}{2}$`, r`$T=\dfrac{\ln2}{\lambda}$`], answer: { type: "qcm", correct: [3] }, difficulty: 4 },
    { title: r`Temps caractéristiques et solutions`, prompt: r`Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`Si $a>0$, le temps de doublement de $y'=ay$ est $T=\dfrac{\ln2}{a}$.`, r`Si $y'=-\lambda y$ avec $\lambda>0$, la demi-vie est $T=\dfrac{\ln2}{\lambda}$.`, r`Si $y'=ay$ et $y(0)=y_0$, alors $y(x)=y_0 e^{ax}$.`, r`Les solutions de $y'=ay$ sont les fonctions $y(x)=ay(x)$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 4 },
    { title: r`Taille d'une population à $x=5$`, prompt: r`Une population vérifie $y'=0{,}2y$ et $y(0)=1000$. Quelle est sa taille à $x=5$ ?`, type: "qcm", options: [r`$1000e^{0{,}2}$`, r`$5000$`, r`$1000e$`, r`$1000e^{5}$`], answer: { type: "qcm", correct: [2] }, difficulty: 4 },
    { title: r`Valeur numérique de la population à $x=5$`, prompt: r`Une population vérifie $y'=0{,}2y$ et $y(0)=1000$. On donne $e\approx2{,}718$. Déterminer sa taille à $x=5$, arrondie à l'unité.`, type: "numeric", answer: { type: "numeric", value: 2718 }, difficulty: 5 },
    { title: r`Solution avec $y(0)=2$`, prompt: r`Vrai ou faux : si $y'=0{,}5y$ et $y(0)=2$, alors $y(x)=2e^{0{,}5x}$. Répondre par « vrai » ou par « faux ».`, type: "short", answer: { type: "short", accepted: ["vrai"] }, difficulty: 5 },
    { title: r`Demi-vie pour $\lambda=0{,}05$`, prompt: r`Une grandeur vérifie $y'=-0{,}05y$. On donne $\ln2\approx0{,}693$. Donner sa demi-vie arrondie à $0{,}01$.`, type: "numeric", answer: { type: "numeric", value: 13.86 }, difficulty: 6 },
    { title: r`Synthèse sur la modélisation`, prompt: r`Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`Pour $q>0$, on a $q^n=e^{n\ln q}$.`, r`Les solutions de $y'=ay$ sont $y(x)=C e^{ax}$.`, r`Si $a>0$, le temps de doublement de $y'=ay$ est $T=\dfrac{\ln2}{a}$.`, r`La demi-vie de $y'=-\lambda y$ est $T=\lambda\ln2$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 6 },
  ],
};

export const solutions: Record<string, string[]> = {
  "tle-exponentielle-p0-s0": [
    r`**Étape 1 — Rappeler la définition de la fonction exponentielle.**
La fonction exponentielle est l'unique fonction définie et dérivable sur $\mathbb{R}$ telle que
$$f'(x)=f(x)\quad\text{pour tout réel }x, \qquad f(0)=1.$$

**Étape 2 — Comparer avec les propositions.**
La proposition B reprend exactement ces deux conditions. La proposition A impose une dérivée constante égale à $1$, ce qui correspond à une fonction affine. La proposition C impose $f(0)=0$, ce qui contredit la définition. La proposition D ne fixe pas $f'=f$ et admet d'autres solutions.

**Étape 3 — Conclure.**
La seule proposition correcte est donc la proposition B.

> **Conclusion.** La bonne réponse est la proposition B : « $f'(x)=f(x)$ et $f(0)=1$ pour tout réel $x$ ».`,
    r`**Étape 1 — Utiliser l'égalité $f'=f$.**
La fonction $f$ vérifie $f'(x)=f(x)$ pour tout réel $x$. Pour $x=0$, cette égalité donne $f'(0)=f(0)$.

**Étape 2 — Remplacer $f(0)$ par sa valeur.**
L'énoncé impose $f(0)=1$. On en déduit donc
$$f'(0)=f(0)=1.$$

**Étape 3 — Conclure.**
La valeur de la dérivée en $0$ est $1$. C'est aussi la pente de la tangente en $0$, ce qui confirme le coefficient $1$ dans l'équation $y=1+x$.

> **Conclusion.** La valeur cherchée est $\boxed{1}$.`,
    r`**Étape 1 — Reconnaître le théorème du cours.**
Le théorème admis affirme qu'il existe une unique fonction $f$, définie et dérivable sur $\mathbb{R}$, telle que $f'=f$ et $f(0)=1$. Cette fonction est appelée fonction exponentielle.

**Étape 2 — Justifier l'unicité.**
L'unicité se démontre en considérant deux solutions $f$ et $g$ et en posant $\varphi(x)=f(x)g(-x)$. On calcule $\varphi'(x)=f(x)g(-x)-f(x)g(-x)=0$, donc $\varphi$ est constante et vaut $\varphi(0)=1$. On en déduit $f(x)g(-x)=1$, puis $f=g$.

**Étape 3 — Conclure.**
L'existence est admise et l'unicité est démontrée : l'affirmation est vraie.

> **Conclusion.** L'affirmation est vraie : la réponse est « vrai ».`,
    r`**Étape 1 — Identifier l'équation de la tangente.**
Au point d'abscisse $0$, la tangente a pour équation $y=f(0)+f'(0)x$. Ici $f(0)=1$ et $f'(0)=1$, donc $y=1+x$.

**Étape 2 — Remplacer $x$ par $0{,}2$.**
On calcule la valeur de la tangente en $x=0{,}2$ :
$$y=1+0{,}2=1{,}2.$$

**Étape 3 — Conclure.**
La valeur demandée est $1{,}2$. On peut noter qu'il s'agit d'une valeur approchée de $e^{0{,}2}$ par la tangente, et non de la valeur exacte.

> **Conclusion.** La valeur cherchée est $\boxed{1{,}2}$.`,
    r`**Étape 1 — Analyser les trois premiers phénomènes.**
Une population dont le taux de croissance est proportionnel à l'effectif vérifie $y'=ky$ avec $k>0$, donc la proposition A est vraie. La désintégration radioactive d'un échantillon suit la même loi avec $k<0$, donc la proposition B est vraie. Un capital placé à intérêts composés évolue proportionnellement à sa valeur, donc la proposition C est vraie.

**Étape 2 — Analyser le mouvement uniforme.**
Pour un mouvement rectiligne uniforme, la vitesse est constante, donc la position vérifie $y'=v$ avec $v$ constante non nulle : ce n'est pas une équation du type $y'=ky$ avec $y$ elle-même. La proposition D est fausse.

**Étape 3 — Conclure.**
Les phénomènes modélisés par $y'=ky$ sont ceux des propositions A, B et C.

> **Conclusion.** Les bonnes réponses sont la proposition A : « La croissance d'une population dont le taux de croissance est proportionnel à l'effectif. », la proposition B : « La désintégration radioactive d'un échantillon. » et la proposition C : « L'évolution d'un capital placé à intérêts composés. ».`,
    r`**Étape 1 — Se rappeler la définition de $e$.**
Par définition, $e=\exp(1)$. La fonction exponentielle est cette fonction dont la dérivée est elle-même et qui vaut $1$ en $0$.

**Étape 2 — Utiliser la valeur numérique de référence.**
La valeur approchée de $e$ à connaître est $e\approx2{,}718$. Les autres valeurs proposées correspondent à $0$, à $1$ et à $\pi\approx3{,}142$.

**Étape 3 — Conclure.**
La proposition C est la seule qui donne une valeur approchée correcte de $e$.

> **Conclusion.** La bonne réponse est la proposition C : « $2{,}718$ ».`,
    r`**Étape 1 — Appliquer la formule d'approximation.**
Pour $h=0{,}1$, l'énoncé fournit
$$f(h)\approx f(0)+h f'(0).$$

**Étape 2 — Remplacer les valeurs connues.**
On sait que $f(0)=1$ et $f'(0)=1$. Ainsi
$$f(0{,}1)\approx1+0{,}1\times1=1+0{,}1=1{,}1.$$

**Étape 3 — Conclure.**
La valeur approchée obtenue est $1{,}1$. Elle est cohérente avec l'équation de la tangente $y=1+x$ évaluée en $0{,}1$.

> **Conclusion.** La valeur approchée cherchée est $\boxed{1{,}1}$.`,
    r`**Étape 1 — Distinguer puissance et exponentielle.**
Une fonction puissance est de la forme $x\mapsto x^n$ avec $n$ entier fixé. La fonction exponentielle est définie de manière entièrement différente : c'est l'unique fonction dérivable telle que $f'=f$ et $f(0)=1$.

**Étape 2 — Comparer les propriétés.**
Pour $x\mapsto x^n$, la dérivée est $x\mapsto nx^{n-1}$, qui n'est pas égale à $x^n$ en général. De plus, la fonction $x\mapsto x^n$ ne vérifie pas toujours $f(0)=1$ (par exemple $x^2$ donne $0$ en $0$).

**Étape 3 — Conclure.**
La fonction exponentielle n'est pas définie par une telle formule de puissance. La notation $e^x$ est une notation adaptée à ses propriétés algébriques, pas une définition par $x^n$. L'affirmation est fausse.

> **Conclusion.** L'affirmation est fausse : la réponse est « faux ».`,
    r`**Étape 1 — Dériver une première fois.**
On sait que $f'=f$. En dérivant cette égalité, on obtient $f''=f'$. Comme $f'=f$, il vient $f''=f$ : la fonction exponentielle est sa propre dérivée seconde.

**Étape 2 — Évaluer en $0$.**
Ainsi, pour tout réel $x$, $f''(x)=f(x)$. En $x=0$,
$$f''(0)=f(0)=1.$$

**Étape 3 — Conclure.**
La valeur de $f''(0)$ est donc $1$, comme $f(0)$ et $f'(0)$.

> **Conclusion.** La valeur cherchée est $\boxed{1}$.`,
    r`**Étape 1 — Vérifier les propositions A et B.**
Puisque $f'=f$ et $f(0)=1$, on a $f'(0)=f(0)=1$ : la proposition A est vraie. En dérivant $f'=f$, on obtient $f''=f'=f$ : la proposition B est vraie.

**Étape 2 — Vérifier la proposition C.**
Pour $h$ petit, l'approximation du taux d'accroissement donne $f(x+h)\approx f(x)+h f'(x)=f(x)+h f(x)=f(x)(1+h)$. La proposition C est vraie.

**Étape 3 — Réfuter la proposition D.**
Une fonction affine a une dérivée constante. Or $f'=f$ n'est pas constante puisque $f(0)=1$ et $f'(0)=1$, mais $f$ n'est pas constante. La proposition D est fausse. Les affirmations vraies sont A, B et C.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $f'(0)=1$ », la proposition B : « $f''=f$ sur $\mathbb{R}$ » et la proposition C : « Pour $h$ assez petit, $f(x+h)\approx f(x)(1+h)$. ».`,
    r`**Étape 1 — Dériver le premier facteur.**
On pose $\varphi(x)=f(x)g(-x)$. La dérivée de $x\mapsto g(-x)$ est $-g'(-x)$. Par la formule du produit,
$$\varphi'(x)=f'(x)g(-x)+f(x)\left(-g'(-x)\right).$$

**Étape 2 — Utiliser $f'=f$ et $g'=g$.**
On remplace $f'(x)$ par $f(x)$ et $g'(-x)$ par $g(-x)$ :
$$\varphi'(x)=f(x)g(-x)-f(x)g(-x)=0.$$

**Étape 3 — Conclure.**
La dérivée de $\varphi$ est nulle pour tout réel $x$. La proposition D est donc correcte.

> **Conclusion.** La bonne réponse est la proposition D : « $0$ ».`,
    r`**Étape 1 — Reconnaître une fonction constante.**
D'après le calcul de sa dérivée, $\varphi'(x)=0$ pour tout réel $x$. Sur un intervalle, une fonction de dérivée nulle est constante.

**Étape 2 — Calculer la valeur de la constante.**
On évalue $\varphi$ en $0$ :
$$\varphi(0)=f(0)g(-0)=1\times1=1.$$
La constante vaut donc $1$ : pour tout réel $x$, $\varphi(x)=1$.

**Étape 3 — Conclure.**
En particulier, pour $x=3$, on obtient $\varphi(3)=1$.

> **Conclusion.** La valeur cherchée est $\boxed{1}$.`,
    r`**Étape 1 — Exploiter $f'=f$.**
Si $f'=f$, alors en dérivant on obtient $f''=f'$. En remplaçant $f'$ par $f$, il vient $f''=f$.

**Étape 2 — Réfuter l'affirmation.**
L'affirmation prétend que la fonction exponentielle n'est pas solution de $f''=f$. Or on vient de voir que $f''=f$ est vraie pour la fonction exponentielle.

**Étape 3 — Conclure.**
La fonction exponentielle vérifie à la fois $f'=f$ et $f''=f$. L'affirmation est donc fausse.

> **Conclusion.** L'affirmation est fausse : la réponse est « faux ».`,
    r`**Étape 1 — Rappeler l'origine de la propriété.**
La propriété $f(x)f(-x)=1$ se démontre en posant $\varphi(x)=f(x)f(-x)$ : on a $\varphi'(x)=0$ et $\varphi(0)=1$, donc $\varphi$ est constamment égale à $1$.

**Étape 2 — Appliquer en $x=2$.**
En prenant $x=2$, on obtient directement
$$f(2)f(-2)=1.$$

**Étape 3 — Conclure.**
Le produit demandé vaut $1$. Cette propriété traduit le fait que $f(-2)$ est l'inverse de $f(2)$.

> **Conclusion.** La valeur cherchée est $\boxed{1}$.`,
    r`**Étape 1 — Vérifier les propositions A et C.**
La propriété $\exp(x)\exp(-x)=1$ est vraie pour tout réel $x$ : elle exprime que $\exp(-x)$ est l'inverse de $\exp(x)$. La proposition A est vraie. La fonction exponentielle est définie et dérivable sur $\mathbb{R}$ par le théorème d'existence : la proposition C est vraie.

**Étape 2 — Réfuter la proposition B.**
La propriété algébrique fondamentale de l'exponentielle est $\exp(x+y)=\exp(x)\exp(y)$, un produit et non une somme. Par exemple, en $x=y=1$, $\exp(2)=e^2$ alors que $\exp(1)+\exp(1)=2e$ : ces nombres sont différents. La proposition B est fausse.

**Étape 3 — Réfuter la proposition D.**
La condition initiale de la fonction exponentielle est $\exp(0)=1$, et non $0$. La proposition D est fausse. Les affirmations vraies sont A et C.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Pour tout réel $x$, $\exp(x)\exp(-x)=1$. » et la proposition C : « La fonction $\exp$ est dérivable sur $\mathbb{R}$. ».`,
    r`**Étape 1 — Effectuer le premier pas.**
On part de $f(0)=1$ et on applique $f(x+h)\approx f(x)(1+h)$ avec $h=0{,}1$. Pour $x=0$,
$$f(0{,}1)\approx f(0)(1+0{,}1)=1\times1{,}1=1{,}1.$$

**Étape 2 — Effectuer le deuxième pas.**
On applique à nouveau la relation à partir de $x=0{,}1$ :
$$f(0{,}2)\approx f(0{,}1)(1+0{,}1)\approx1{,}1\times1{,}1=1{,}21.$$

**Étape 3 — Conclure.**
La valeur approchée obtenue après deux pas est $1{,}21$. C'est la proposition A. On remarque qu'elle diffère de l'approximation en un seul pas $1+0{,}2=1{,}2$.

> **Conclusion.** La bonne réponse est la proposition A : « $1{,}21$ ».`,
    r`**Étape 1 — Calculer le premier pas.**
Avec $h=0{,}1$ et $f(0)=1$, la relation $f(x+h)\approx f(x)(1+h)$ donne
$$f(0{,}1)\approx1\times1{,}1=1{,}1.$$

**Étape 2 — Enchaîner les pas suivants.**
Le deuxième pas donne $f(0{,}2)\approx1{,}1\times1{,}1=1{,}21$. Le troisième pas donne
$$f(0{,}3)\approx1{,}21\times1{,}1=1{,}331.$$

**Étape 3 — Conclure.**
La valeur approchée obtenue après trois pas est $1{,}331$, ce qui correspond à la proposition B.

> **Conclusion.** La bonne réponse est la proposition B : « $1{,}331$ ».`,
    r`**Étape 1 — Vérifier que $2e^x$ est solution.**
Si $f(x)=2e^x$, alors $f'(x)=2e^x=f(x)$ car la dérivée de $e^x$ est $e^x$. De plus $f(0)=2e^0=2\times1=2$. La fonction vérifie donc les deux conditions.

**Étape 2 — Justifier l'unicité.**
Si $f$ et $g$ sont deux solutions de $f'=f$ et $f(0)=g(0)=2$, on pose $\varphi(x)=\dfrac{f(x)}{g(x)}$. Alors $\varphi'(x)=0$ et $\varphi(0)=1$, donc $\varphi$ est constamment égale à $1$, d'où $f=g$. La solution est unique.

**Étape 3 — Conclure.**
La fonction $2e^x$ est bien l'unique solution du problème avec $f(0)=2$. L'affirmation est vraie.

> **Conclusion.** L'affirmation est vraie : la réponse est « vrai ».`,
    r`**Étape 1 — Reconnaître une suite géométrique de raison $1{,}1$.**
On a $f(0)=1$ et chaque pas multiplie la valeur approchée par $1+h=1{,}1$. Après $n$ pas, la valeur approchée est donc $1{,}1^n$.

**Étape 2 — Calculer la valeur pour $n=5$.**
Pour $f(0{,}5)$, on effectue cinq pas :
$$1{,}1^5=1{,}61051.$$

**Étape 3 — Arrondir.**
La valeur non arrondie est $1{,}61051$. Le chiffre des millièmes est $0$ et le chiffre suivant est $5$, donc l'arrondi au millième est $1{,}611$.

> **Conclusion.** La valeur approchée cherchée est $\boxed{1{,}611}$.`,
    r`**Étape 1 — Vérifier les propositions A, B et C.**
L'existence et l'unicité de la solution de $f'=f$ avec $f(0)=1$ sont le théorème fondateur : la proposition A est vraie. En dérivant $f'=f$, on obtient $f''=f$ : la proposition B est vraie. Le produit $\exp(x)\exp(-x)=1$ est la propriété obtenue en considérant $\varphi(x)=\exp(x)\exp(-x)$ : la proposition C est vraie.

**Étape 2 — Réfuter la proposition D.**
La tangente en $0$ a pour ordonnée à l'origine $f(0)=1$ et pour pente $f'(0)=1$. Son équation est donc $y=1+x$, et non $y=x$. La proposition D est fausse.

**Étape 3 — Conclure.**
Les affirmations vraies sont A, B et C.

> **Conclusion.** Les bonnes réponses sont la proposition A : « L'équation $f'=f$ avec $f(0)=1$ admet une unique solution sur $\mathbb{R}$. », la proposition B : « La fonction $\exp$ vérifie $\exp''=\exp$. » et la proposition C : « Pour tout réel $x$, $\exp(x)\exp(-x)=1$. ».`,
  ],
  "tle-exponentielle-p1-s0": [
    r`**Étape 1 — Rappeler l'énoncé du théorème.**
Le théorème admis affirme qu'il existe une unique fonction $f$, définie et dérivable sur $\mathbb{R}$, telle que $f'=f$ et $f(0)=1$. Cette fonction est appelée fonction exponentielle et notée $\exp$.

**Étape 2 — Comparer avec les propositions.**
La proposition C reprend les deux conditions $f'=f$ et $f(0)=1$. La proposition A impose une dérivée constante égale à $1$ : elle définit une fonction affine. La proposition B impose $f(0)=0$, ce qui est faux pour $\exp$. La proposition D ne contient pas la condition $f'=f$.

**Étape 3 — Conclure.**
La seule proposition correcte est la proposition C.

> **Conclusion.** La bonne réponse est la proposition C : « $f'(x)=f(x)$ et $f(0)=1$ pour tout réel $x$ ».`,
    r`**Étape 1 — Utiliser la condition initiale.**
La fonction exponentielle est définie comme l'unique fonction dérivable sur $\mathbb{R}$ telle que $f'=f$ et $f(0)=1$.

**Étape 2 — Lire la valeur en $0$.**
La condition initiale donne directement $\exp(0)=1$. On peut aussi le retrouver par la propriété $\exp(x)\exp(-x)=1$ évaluée en $x=0$ : $\exp(0)^2=1$, et comme $\exp(0)=1$ par définition, on obtient bien $1$.

**Étape 3 — Conclure.**
La valeur cherchée est $1$. Toutes les propriétés de l'exponentielle s'appuient sur cette valeur de départ.

> **Conclusion.** La valeur cherchée est $\boxed{1}$.`,
    r`**Étape 1 — Distinguer existence et unicité.**
Le théorème énoncé dans le cours est un théorème d'existence et d'unicité. Cependant, l'existence de la fonction exponentielle est admise : on ne construit pas explicitement la fonction dans ce chapitre.

**Étape 2 — Rappeler ce qui est démontré.**
L'unicité est démontrée en considérant deux solutions $f$ et $g$, en posant $\varphi(x)=f(x)g(-x)$ et en montrant que $\varphi$ est constante égale à $1$, ce qui entraîne $f=g$.

**Étape 3 — Conclure.**
L'affirmation correspond exactement à la démarche du cours : existence admise, unicité démontrée. Elle est vraie.

> **Conclusion.** L'affirmation est vraie : la réponse est « vrai ».`,
    r`**Étape 1 — Calculer $f(0)$ et $f'(0)$.**
Pour $f=\exp$, on a $f(0)=1$ par définition. De plus, la fonction exponentielle vérifie $f'=f$, donc $f'(0)=f(0)=1$.

**Étape 2 — Additionner les deux valeurs.**
On obtient
$$f(0)+f'(0)=1+1=2.$$

**Étape 3 — Conclure.**
La somme demandée vaut $2$. On peut remarquer que $f'(0)=1$ est aussi la pente de la tangente à la courbe en $0$.

> **Conclusion.** La valeur cherchée est $\boxed{2}$.`,
    r`**Étape 1 — Vérifier les trois premières égalités.**
Par définition, $e^0=\exp(0)=1$ : la proposition A est vraie. Ensuite $e^1=\exp(1)=e$ : la proposition B est vraie. Enfin, comme $\exp(x)\exp(-x)=1$, on a $e^{-1}=\dfrac1e$ : la proposition C est vraie.

**Étape 2 — Réfuter la proposition D.**
On sait que $e^{1/2}>0$ et que $\left(e^{1/2}\right)^2=e$. La racine carrée positive de $e$ est donc $e^{1/2}=\sqrt{e}$, et non $-\sqrt{e}$. La proposition D est fausse.

**Étape 3 — Conclure.**
Les égalités vraies sont celles des propositions A, B et C.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $e^0=1$ », la proposition B : « $e^1=e$ » et la proposition C : « $e^{-1}=\dfrac1e$ ».`,
    r`**Étape 1 — Utiliser la propriété du cours.**
La notation $e^x$ désigne $\exp(x)$. La propriété $\exp(x)\exp(-x)=1$ donne, en $x=1$,
$$\exp(-1)=\frac{1}{\exp(1)}=\frac1e.$$

**Étape 2 — Écarter les autres propositions.**
La valeur $\exp(-1)$ est strictement positive, donc elle ne peut être égale à $-\dfrac1e$ ni à $-e$. De plus, $1-e$ est négatif car $e>2$. Aucune de ces valeurs ne convient.

**Étape 3 — Conclure.**
La proposition A est la seule correcte.

> **Conclusion.** La bonne réponse est la proposition A : « $\dfrac1e$ ».`,
    r`**Étape 1 — Calculer les trois termes.**
Pour $f=\exp$, on a $f(0)=1$. Comme $f'=f$, on a aussi $f'(0)=f(0)=1$. En dérivant $f'=f$, on obtient $f''=f$, donc $f''(0)=f(0)=1$.

**Étape 2 — Additionner.**
Ainsi
$$f(0)+f'(0)+f''(0)=1+1+1=3.$$

**Étape 3 — Conclure.**
La somme demandée vaut $3$. Toutes les dérivées successives de $\exp$ sont égales à $\exp$, donc valent $1$ en $0$.

> **Conclusion.** La valeur cherchée est $\boxed{3}$.`,
    r`**Étape 1 — Rappeler le domaine de définition.**
Le théorème d'existence affirme que la fonction exponentielle est définie et dérivable sur $\mathbb{R}$ tout entier, et non seulement sur $]0,+\infty[$.

**Étape 2 — Donner un contre-exemple à l'affirmation.**
La fonction $\exp$ est définie en $0$, où $\exp(0)=1$, et aussi en $-1$, où $\exp(-1)=\dfrac1e$. Elle est donc bien définie pour des réels négatifs ou nuls.

**Étape 3 — Conclure.**
L'affirmation limitant le domaine à $]0,+\infty[$ est fausse.

> **Conclusion.** L'affirmation est fausse : la réponse est « faux ».`,
    r`**Étape 1 — Appliquer la propriété $\exp(x)\exp(-x)=1$.**
Cette propriété a été obtenue en posant $\varphi(x)=\exp(x)\exp(-x)$ et en montrant que $\varphi$ est constante égale à $\varphi(0)=1$.

**Étape 2 — Remplacer $x$ par $1$.**
En prenant $x=1$, on obtient
$$\exp(1)\exp(-1)=1.$$
Autrement dit, $e\times\dfrac1e=1$.

**Étape 3 — Conclure.**
Le produit demandé vaut $1$. C'est une conséquence directe de la relation fondamentale $\exp(x)\exp(-x)=1$.

> **Conclusion.** La valeur cherchée est $\boxed{1}$.`,
    r`**Étape 1 — Justifier la dérivabilité et calculer $\varphi'$.**
Les fonctions $f$ et $g$ sont dérivables sur $\mathbb{R}$, donc $\varphi(x)=f(x)g(-x)$ l'est aussi. Comme $f'=f$ et $g'=g$, la formule du produit donne
$$\varphi'(x)=f'(x)g(-x)-f(x)g'(-x)=f(x)g(-x)-f(x)g(-x)=0.$$
La proposition B est vraie.

**Étape 2 — Exploiter la dérivée nulle.**
Une fonction dérivable dont la dérivée est nulle sur l'intervalle $\mathbb{R}$ est constante : la proposition C est vraie. La proposition A est vraie d'après ce qui précède.

**Étape 3 — Calculer $\varphi(0)$.**
On a $\varphi(0)=f(0)g(-0)=f(0)g(0)=1\times1=1$, et non $0$. La proposition D est fausse. Les affirmations vraies sont A, B et C.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $\varphi$ est dérivable sur $\mathbb{R}$. », la proposition B : « $\varphi'(x)=0$ pour tout réel $x$. » et la proposition C : « $\varphi$ est constante sur $\mathbb{R}$. ».`,
    r`**Étape 1 — Utiliser l'égalité $\varphi(x)=1$.**
On sait que $f(x)g(-x)=1$ pour tout réel $x$, donc
$$f(x)=\frac{1}{g(-x)}.$$

**Étape 2 — Utiliser la propriété vérifiée par $g$.**
Le même raisonnement appliqué à $g$ donne $g(x)g(-x)=1$, donc $g(-x)=\dfrac{1}{g(x)}$. En reportant,
$$f(x)=\frac{1}{1/g(x)}=g(x).$$

**Étape 3 — Conclure.**
La fonction $f$ est égale à $g$ : c'est la conclusion de la preuve d'unicité. La proposition B est correcte.

> **Conclusion.** La bonne réponse est la proposition B : « $f(x)=g(x)$ ».`,
    r`**Étape 1 — Utiliser la définition de $e^{1/2}$.**
Comme $e^{1/2}>0$ et $\left(e^{1/2}\right)^2=e$, le réel $e^{1/2}$ est la racine carrée positive de $e$ :
$$e^{1/2}=\sqrt{e}.$$

**Étape 2 — Calculer la valeur approchée.**
Avec $e\approx2{,}718$, on cherche un réel positif dont le carré vaut environ $2{,}718$. On sait que $1{,}64^2=2{,}6896$ et $1{,}65^2=2{,}7225$. La racine carrée de $2{,}718$ est donc comprise entre $1{,}64$ et $1{,}65$, plus proche de $1{,}65$.

**Étape 3 — Arrondir au centième.**
Plus précisément, $\sqrt{2{,}718}\approx1{,}6486$, dont l'arrondi au centième est $1{,}65$.

> **Conclusion.** La valeur arrondie cherchée est $\boxed{1{,}65}$.`,
    r`**Étape 1 — Rappeler la valeur de $\exp(-1)$.**
La propriété $\exp(x)\exp(-x)=1$ donne, pour $x=1$, $\exp(-1)=\dfrac{1}{\exp(1)}=\dfrac1e$.

**Étape 2 — Comparer avec $-e$.**
Le réel $e$ est strictement positif, donc $\dfrac1e>0$, tandis que $-e<0$. Les deux nombres sont de signes contraires : ils ne peuvent pas être égaux.

**Étape 3 — Conclure.**
L'égalité $\exp(-1)=-e$ est donc fausse. L'erreur consiste à confondre l'inverse d'un nombre avec son opposé.

> **Conclusion.** L'affirmation est fausse : la réponse est « faux ».`,
    r`**Étape 1 — Utiliser la constance de $\varphi$.**
On sait que $\varphi$ est constante sur $\mathbb{R}$ et que sa valeur en $0$ vaut $\varphi(0)=1$. Donc $\varphi(x)=1$ pour tout réel $x$.

**Étape 2 — Évaluer en $-2$.**
En remplaçant $x$ par $-2$, on obtient
$$\varphi(-2)=f(-2)g(2)=1.$$

**Étape 3 — Conclure.**
La valeur ne dépend pas de l'abscisse choisie : elle est toujours égale à $1$. La proposition B est correcte.

> **Conclusion.** La bonne réponse est la proposition B : « $1$ ».`,
    r`**Étape 1 — Vérifier les propositions A, C et D.**
La propriété $\exp(x)\exp(-x)=1$ a été démontrée en considérant $\varphi(x)=\exp(x)\exp(-x)$ : la proposition A est vraie. On a $e^{1/2}=\sqrt{e}$ car $e^{1/2}>0$ et $\left(e^{1/2}\right)^2=e$ : la proposition C est vraie. Enfin, la fonction $\exp$ est définie et dérivable sur $\mathbb{R}$ tout entier : la proposition D est vraie.

**Étape 2 — Réfuter la proposition B.**
Par définition, $\exp(0)=1$ et non $0$. La proposition B est fausse.

**Étape 3 — Conclure.**
Les affirmations vraies sont A, C et D.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Pour tout réel $x$, $\exp(x)\exp(-x)=1$. », la proposition C : « $e^{1/2}=\sqrt{e}$. » et la proposition D : « La fonction $\exp$ est définie sur $\mathbb{R}$. ».`,
    r`**Étape 1 — Éliminer les trois premières propositions.**
L'existence de la fonction exponentielle n'est pas démontrée dans ce chapitre : elle est admise. La proposition A est donc fausse. La propriété $\exp(-1)=\dfrac1e$ est positive, alors que $-\exp(1)$ est négatif : la proposition B est fausse. Enfin, la notation $e^x$ s'applique à tout réel $x$, et pas seulement aux entiers : la proposition C est fausse.

**Étape 2 — Vérifier la proposition D.**
La démonstration d'unicité considère deux fonctions $f$ et $g$ solutions, pose $\varphi(x)=f(x)g(-x)$ et montre que $\varphi'(x)=0$. Ainsi $\varphi$ est constante, égale à $\varphi(0)=1$. On en déduit $f=g$. La proposition D est vraie.

**Étape 3 — Conclure.**
La seule affirmation vraie est la proposition D.

> **Conclusion.** La bonne réponse est la proposition D : « L'unicité de $\exp$ se démontre en montrant que $f(x)g(-x)$ est constante égale à $1$. ».`,
    r`**Étape 1 — Utiliser la relation $e^{-1}=\dfrac1e$.**
On sait que $e^{-1}=\dfrac1e$. Avec $e\approx2{,}718$, il faut donc calculer l'inverse de $2{,}718$.

**Étape 2 — Effectuer la division.**
On trouve
$$e^{-1}=\frac1e\approx\frac{1}{2{,}718}\approx0{,}3679.$$
On peut vérifier que $2{,}718\times0{,}3679\approx0{,}9999$, ce qui est cohérent.

**Étape 3 — Arrondir au millième.**
La valeur $0{,}3679$ a pour chiffre des millièmes $7$ et pour chiffre suivant $9\ge5$, donc l'arrondi au millième est $0{,}368$.

> **Conclusion.** La valeur arrondie cherchée est $\boxed{0{,}368}$.`,
    r`**Étape 1 — Vérifier la condition $f'=f$.**
Si $f(x)=2e^x$, alors $f'(x)=2e^x=f(x)$ : la condition sur la dérivée est bien vérifiée.

**Étape 2 — Tester la condition initiale.**
En $x=0$, on a $f(0)=2e^0=2\times1=2$, et non $1$. La fonction $2e^x$ ne vérifie donc pas $f(0)=1$.

**Étape 3 — Conclure.**
La fonction $2e^x$ vérifie $f'=f$ mais pas $f(0)=1$ : elle n'est pas la fonction exponentielle. En effet, la définition exige à la fois $f'=f$ et $f(0)=1$. L'affirmation est fausse.

> **Conclusion.** L'affirmation est fausse : la réponse est « faux ».`,
    r`**Étape 1 — Calculer les dérivées successives.**
Pour $f=\exp$, on a $f'=f$. En dérivant, on obtient $f''=f$, puis $f'''=f''=f$. Ainsi, pour tout réel $x$, $f(x)=f'(x)=f''(x)=f'''(x)$.

**Étape 2 — Évaluer en $0$.**
Comme $f(0)=1$, on obtient
$$f(0)=f'(0)=f''(0)=f'''(0)=1.$$

**Étape 3 — Additionner.**
On a donc
$$f(0)+f'(0)+f''(0)+f'''(0)=1+1+1+1=4.$$
Ce résultat vient du fait que la fonction exponentielle est sa propre dérivée à tout ordre : chaque dérivée successive évaluée en $0$ redonne $f(0)=1$.

> **Conclusion.** La valeur cherchée est $\boxed{4}$.`,
    r`**Étape 1 — Vérifier les propositions A, B et C.**
Le cours admet l'existence de $\exp$ et démontre son unicité : la proposition A est vraie. La propriété $\exp(x)\exp(-x)=1$ est une conséquence de la constance de $x\mapsto\exp(x)\exp(-x)$ : la proposition B est vraie. En $x=1$, cette propriété donne $\exp(-1)=\dfrac1{\exp(1)}=\dfrac1e$ : la proposition C est vraie.

**Étape 2 — Réfuter la proposition D.**
On sait que $e^{1/2}>0$ et que $\left(e^{1/2}\right)^2=e$ : donc $e^{1/2}=\sqrt{e}$, valeur positive, et non $-\sqrt{e}$. La proposition D est fausse.

**Étape 3 — Conclure.**
Les affirmations vraies sont A, B et C.

> **Conclusion.** Les bonnes réponses sont la proposition A : « L'existence de $\exp$ est admise et son unicité est démontrée. », la proposition B : « Pour tout réel $x$, $\exp(x)\exp(-x)=1$. » et la proposition C : « On a $\exp(-1)=\dfrac1e$. ».`,
  ],
  "tle-exponentielle-p1-s1": [
    r`**Étape 1 — Identifier les données de la tangente.**
La tangente à la courbe de $f=\exp$ au point d'abscisse $0$ a pour équation
$$y=f(0)+f'(0)(x-0).$$

**Étape 2 — Remplacer $f(0)$ et $f'(0)$.**
Par définition, $f(0)=1$ et $f'=f$, donc $f'(0)=f(0)=1$. L'équation devient
$$y=1+1\times x=1+x.$$

**Étape 3 — Conclure.**
La tangente a pour équation $y=1+x$, ce qui correspond à la proposition B. Les droites $y=x$, $y=1$ et $y=ex$ ne passent pas par le point $(0,1)$ avec la bonne pente.

> **Conclusion.** La bonne réponse est la proposition B : « $y=1+x$ ».`,
    r`**Étape 1 — Rappeler l'équation de la tangente en $0$.**
La tangente à la courbe de la fonction exponentielle en $0$ a pour équation $y=1+x$.

**Étape 2 — Remplacer $x$ par $0{,}3$.**
On obtient
$$y=1+0{,}3=1{,}3.$$

**Étape 3 — Conclure.**
La valeur de la tangente en $x=0{,}3$ est $1{,}3$. Il s'agit d'une valeur approchée de $e^{0{,}3}$, la courbe étant convexe et située au-dessus de sa tangente.

> **Conclusion.** La valeur cherchée est $\boxed{1{,}3}$.`,
    r`**Étape 1 — Utiliser la relation $f'=f$.**
Pour la fonction exponentielle $f=\exp$, on a $f'(x)=f(x)$ pour tout réel $x$.

**Étape 2 — Établir la positivité de $f$.**
On sait que $f(x)f(-x)=1$ pour tout réel $x$. La fonction $f$ ne s'annule donc jamais et, étant continue, garde un signe constant. Comme $f(0)=1>0$, on a $f(x)>0$ pour tout réel $x$.

**Étape 3 — Conclure sur le sens de variation.**
Ainsi $f'(x)=f(x)>0$ pour tout réel $x$ : la fonction exponentielle est strictement croissante sur $\mathbb{R}$. L'affirmation est vraie.

> **Conclusion.** L'affirmation est vraie : la réponse est « vrai ».`,
    r`**Étape 1 — Appliquer l'approximation par la tangente.**
Pour $h$ petit, $f(h)\approx f(0)+h f'(0)$. Ici $f=\exp$, $f(0)=1$ et $f'(0)=1$.

**Étape 2 — Remplacer $h$ par $0{,}01$.**
On obtient
$$e^{0{,}01}\approx1+0{,}01\times1=1+0{,}01=1{,}01.$$

**Étape 3 — Conclure.**
La valeur approchée demandée est $1{,}01$. L'erreur est très petite, de l'ordre de $h^2$, et la valeur exacte est légèrement supérieure à cette approximation.

> **Conclusion.** La valeur approchée cherchée est $\boxed{1{,}01}$.`,
    r`**Étape 1 — Analyser la proposition A.**
La relation $f(x+h)\approx f(x)(1+h)$ équivaut à $f(x+h)-f(x)\approx h f(x)$, puisque $f(x)(1+h)=f(x)+h f(x)$. La proposition A est vraie.

**Étape 2 — Analyser les propositions B et D.**
En divisant l'égalité approchée par $f(x)$, qui est non nul, on obtient
$$\frac{f(x+h)-f(x)}{f(x)}\approx h.$$
L'accroissement relatif est donc environ égal à $h$ : la proposition B est vraie. Cette relation exprime bien que la valeur croît proportionnellement à elle-même, avec un coefficient $h$ : la proposition D est vraie.

**Étape 3 — Réfuter la proposition C.**
La proposition C écrirait $f(x+h)\approx f(x)+h$, en oubliant le facteur $f(x)$ devant $h$. Elle est fausse. Les affirmations vraies sont A, B et D.

> **Conclusion.** Les bonnes réponses sont la proposition A : « L'accroissement $f(x+h)-f(x)$ est environ égal à $h f(x)$. », la proposition B : « L'accroissement relatif $\dfrac{f(x+h)-f(x)}{f(x)}$ est environ égal à $h$. » et la proposition D : « La valeur de la fonction croît proportionnellement à elle-même. ».`,
    r`**Étape 1 — Partir de la définition de la dérivée.**
La fonction exponentielle vérifie $f'=f$, donc pour $h$ petit,
$$f(x+h)\approx f(x)+h f'(x)=f(x)+h f(x).$$

**Étape 2 — Factoriser par $f(x)$.**
On obtient
$$f(x+h)\approx f(x)(1+h).$$
La valeur finale est donc environ la valeur initiale multipliée par $1+h$ : l'accroissement est proportionnel à la valeur de départ.

**Étape 3 — Conclure.**
La proposition C est la seule qui traduit cette proportionnalité. La proposition A omet le facteur $f(x)$, la proposition B additionne deux valeurs de la fonction et la proposition D oublie la valeur initiale.

> **Conclusion.** La bonne réponse est la proposition C : « $f(x+h)\approx f(x)(1+h)$ ».`,
    r`**Étape 1 — Utiliser l'équation de la tangente.**
La tangente à la courbe de la fonction exponentielle en $0$ a pour équation $y=1+x$.

**Étape 2 — Remplacer $x$ par $0{,}05$.**
On obtient
$$y=1+0{,}05=1{,}05.$$

**Étape 3 — Conclure.**
La valeur approchée de $e^{0{,}05}$ donnée par la tangente est $1{,}05$. La valeur exacte est légèrement supérieure, car la fonction exponentielle est convexe.

> **Conclusion.** La valeur approchée cherchée est $\boxed{1{,}05}$.`,
    r`**Étape 1 — Calculer l'ordonnée du point de contact.**
La courbe de la fonction exponentielle passe par le point de coordonnées $(0,1)$, car $e^0=1$. La tangente en $0$ doit donc passer par ce point.

**Étape 2 — Calculer la pente.**
La pente de la tangente en $0$ est $f'(0)=e^0=1$. Son équation est donc $y=1+1\times x=1+x$.

**Étape 3 — Conclure.**
La droite $y=x$ passe par l'origine et ne passe pas par $(0,1)$ : ce n'est pas la tangente en $0$. L'affirmation est fausse.

> **Conclusion.** L'affirmation est fausse : la réponse est « faux ».`,
    r`**Étape 1 — Effectuer le premier pas.**
On part de $f(0)=1$. Avec $h=0{,}05$,
$$f(0{,}05)\approx f(0)(1+0{,}05)=1\times1{,}05=1{,}05.$$

**Étape 2 — Effectuer le deuxième pas.**
On applique à nouveau la relation à partir de $0{,}05$ :
$$f(0{,}1)\approx f(0{,}05)(1+0{,}05)\approx1{,}05\times1{,}05=1{,}1025.$$

**Étape 3 — Conclure.**
La valeur obtenue est $1{,}1025$, ce qui correspond à la proposition B. Elle est plus précise que l'approximation en un seul pas $1+0{,}1=1{,}1$.

> **Conclusion.** La bonne réponse est la proposition B : « $1{,}1025$ ».`,
    r`**Étape 1 — Vérifier les propositions A, B et C.**
La fonction exponentielle vérifie $f'=f$ et $f>0$, donc $f'>0$ : elle est strictement croissante, proposition A vraie. En dérivant, $f''=f'>0$ : elle est convexe, proposition B vraie. La tangente en $0$ a pour équation $y=f(0)+f'(0)x=1+x$, proposition C vraie.

**Étape 2 — Réfuter la proposition D.**
Pour une fonction convexe, la courbe est située au-dessus de ses tangentes, et non en dessous. Ainsi $e^x\ge1+x$ pour tout réel $x$. La proposition D est fausse.

**Étape 3 — Conclure.**
Les affirmations vraies sont A, B et C.

> **Conclusion.** Les bonnes réponses sont la proposition A : « La fonction exponentielle est strictement croissante sur $\mathbb{R}$. », la proposition B : « La fonction exponentielle est convexe sur $\mathbb{R}$. » et la proposition C : « La tangente à sa courbe en $0$ a pour équation $y=1+x$. ».`,
    r`**Étape 1 — Exprimer le taux à l'aide de la dérivée.**
Pour $h$ petit, on a $e^{x+h}\approx e^x+h e^x=e^x(1+h)$.

**Étape 2 — Former le taux d'accroissement relatif.**
On divise par $e^x$, qui est strictement positif :
$$\frac{e^{x+h}-e^x}{e^x}\approx\frac{e^x(1+h)-e^x}{e^x}=\frac{h e^x}{e^x}=h.$$

**Étape 3 — Conclure.**
Le taux d'accroissement relatif est donc approximativement égal à $h$, indépendamment de $x$. La proposition D est correcte.

> **Conclusion.** La bonne réponse est la proposition D : « $h$ ».`,
    r`**Étape 1 — Écrire l'équation de la tangente en $1$.**
La tangente en $1$ a pour équation $y=f(1)+f'(1)(x-1)$. Comme $f(1)=e$ et $f'(1)=e$, on obtient $y=e+e(x-1)$.

**Étape 2 — Remplacer $x$ par $1{,}1$.**
On a $x-1=0{,}1$, donc
$$y=e+0{,}1e=1{,}1e.$$

**Étape 3 — Calculer la valeur approchée.**
Avec $e\approx2{,}718$,
$$1{,}1e\approx1{,}1\times2{,}718=2{,}9898.$$
L'arrondi au centième est $2{,}99$.

> **Conclusion.** La valeur approchée cherchée est $\boxed{2{,}99}$.`,
    r`**Étape 1 — Utiliser la convexité de la fonction exponentielle.**
On a $f''(x)=f(x)=e^x>0$ pour tout réel $x$. La fonction exponentielle est donc strictement convexe sur $\mathbb{R}$.

**Étape 2 — Exploiter la position par rapport à la tangente.**
Pour une fonction convexe, la courbe est située au-dessus de chacune de ses tangentes. La tangente en $0$ a pour équation $y=1+x$.

**Étape 3 — Conclure.**
Ainsi $e^x\ge1+x$ pour tout réel $x$ : la courbe est bien au-dessus de sa tangente en $0$. L'affirmation est vraie.

> **Conclusion.** L'affirmation est vraie : la réponse est « vrai ».`,
    r`**Étape 1 — Reconnaître une suite de multiplications.**
Chaque pas multiplie la valeur approchée par $1+h=1{,}05$. Après quatre pas,
$$f(0{,}2)\approx1\times1{,}05^4.$$

**Étape 2 — Calculer la puissance.**
On a $1{,}05^2=1{,}1025$, puis
$$1{,}05^4=(1{,}1025)^2=1{,}21550625.$$

**Étape 3 — Arrondir au millième.**
La valeur obtenue est $1{,}21550625$. Le chiffre des millièmes est $5$ et le chiffre suivant est $5$, donc l'arrondi au millième est $1{,}216$.

> **Conclusion.** La valeur approchée cherchée est $\boxed{1{,}216}$.`,
    r`**Étape 1 — Vérifier les propositions A et B.**
La relation $f'=f$ signifie que, en chaque point, le taux de variation instantané est égal à la valeur de la fonction : la proposition A est vraie. Pour $h$ petit, l'approximation $f(x+h)\approx f(x)+h f'(x)$ devient $f(x)+h f(x)=f(x)(1+h)$ : la proposition B est vraie.

**Étape 2 — Vérifier la proposition C.**
La tangente en $0$ a pour équation $y=f(0)+f'(0)x=1+x$ : la proposition C est vraie.

**Étape 3 — Réfuter la proposition D.**
La fonction exponentielle est convexe, donc sa courbe est au-dessus de ses tangentes. En particulier $e^x\ge1+x$ : la courbe n'est pas en dessous de cette tangente. La proposition D est fausse. Les affirmations vraies sont A, B et C.

> **Conclusion.** Les bonnes réponses sont la proposition A : « L'égalité $f'=f$ signifie que le taux de variation instantané est égal à la valeur de la fonction. », la proposition B : « Pour $h$ petit, on a $f(x+h)\approx f(x)(1+h)$. » et la proposition C : « La tangente à la courbe en $0$ a pour équation $y=1+x$. ».`,
    r`**Étape 1 — Reconnaître un taux d'accroissement.**
Le quotient $\dfrac{e^h-1}{h}$ est le taux d'accroissement de la fonction exponentielle entre $0$ et $h$ :
$$\frac{e^h-e^0}{h-0}.$$

**Étape 2 — Utiliser le nombre dérivé en $0$.**
Quand $h$ tend vers $0$, ce quotient tend vers $f'(0)=e^0=1$. Pour $h$ petit et non nul, il est donc proche de $1$.

**Étape 3 — Conclure.**
La valeur $1$ correspond à la proposition A. Les valeurs $0{,}01$ et $1{,}01$ sont proches de $h$ ou de $1+h$, et non de la limite cherchée ; $e$ est la valeur de $f(1)$.

> **Conclusion.** La bonne réponse est la proposition A : « $1$ ».`,
    r`**Étape 1 — Écrire la tangente en $1$.**
La tangente à la courbe de la fonction exponentielle au point d'abscisse $1$ a pour équation
$$y=e+e(x-1).$$

**Étape 2 — Remplacer $x$ par $1{,}2$.**
On a $x-1=0{,}2$, donc
$$y=e+0{,}2e=1{,}2e.$$

**Étape 3 — Calculer la valeur approchée.**
Avec $e\approx2{,}718$,
$$1{,}2e\approx1{,}2\times2{,}718=3{,}2616.$$
L'arrondi au centième est $3{,}26$.

> **Conclusion.** La valeur approchée cherchée est $\boxed{3{,}26}$.`,
    r`**Étape 1 — Utiliser la convexité.**
On a $f''(x)=e^x>0$ pour tout réel $x$, donc la fonction exponentielle est strictement convexe sur $\mathbb{R}$.

**Étape 2 — Comparer la courbe et sa tangente en $0$.**
La tangente en $0$ a pour équation $y=1+x$. Pour une fonction convexe, la courbe est située au-dessus de ses tangentes. Ainsi, pour tout réel $x$,
$$e^x\ge1+x.$$

**Étape 3 — Conclure.**
L'inégalité est vraie pour tout réel $x$, avec égalité en $x=0$ uniquement. L'affirmation est vraie.

> **Conclusion.** L'affirmation est vraie : la réponse est « vrai ».`,
    r`**Étape 1 — Identifier l'approximation et la valeur exacte.**
L'approximation obtenue après trois pas est $1{,}331$. La valeur exacte approchée de $e^{0{,}3}$ est $1{,}3499$.

**Étape 2 — Calculer l'erreur absolue.**
L'erreur absolue est la différence entre la valeur exacte et la valeur approchée :
$$1{,}3499-1{,}331=0{,}0189.$$

**Étape 3 — Arrondir au millième.**
La valeur $0{,}0189$ a pour chiffre des millièmes $8$ et pour chiffre suivant $9$, donc l'arrondi au millième est $0{,}019$. L'approximation par trois pas sous-estime légèrement $e^{0{,}3}$.

> **Conclusion.** L'erreur absolue cherchée est $\boxed{0{,}019}$.`,
    r`**Étape 1 — Vérifier les propositions A, B et C.**
La tangente en $0$ a pour équation $y=1+x$ : la proposition A est vraie. La fonction exponentielle est convexe car $f''=f>0$, donc sa courbe est au-dessus de cette tangente : la proposition B est vraie. Pour $h$ petit, $f(x+h)\approx f(x)+h f'(x)=f(x)(1+h)$ : la proposition C est vraie.

**Étape 2 — Réfuter la proposition D.**
La fonction exponentielle vérifie $f'(x)=e^x>0$ pour tout réel $x$. Elle est donc strictement croissante sur $\mathbb{R}$ tout entier, et en particulier sur $]-\infty,0[$. La proposition D est fausse.

**Étape 3 — Conclure.**
Les affirmations vraies sont A, B et C.

> **Conclusion.** Les bonnes réponses sont la proposition A : « La tangente à la courbe de la fonction exponentielle en $0$ a pour équation $y=1+x$. », la proposition B : « La fonction exponentielle est convexe et sa courbe est au-dessus de cette tangente. » et la proposition C : « Pour $h$ petit, on a $f(x+h)\approx f(x)(1+h)$. ».`,
  ],
  "tle-exponentielle-p2-s0": [
    r`**Étape 1 — Rappeler la règle de multiplication.**
Pour tous réels $a$ et $b$, on a $e^{a}e^{b}=e^{a+b}$. Ici les exposants sont $2x$ et $-x$.

**Étape 2 — Additionner les exposants.**
On obtient
$$e^{2x}e^{-x}=e^{2x+(-x)}=e^{2x-x}=e^{x}.$$

**Étape 3 — Conclure.**
La forme simplifiée est $e^{x}$, ce qui correspond à la proposition A. Les autres propositions reviennent à ajouter ou à multiplier les exposants au lieu de les additionner correctement.

> **Conclusion.** La bonne réponse est la proposition A : « $e^{x}$ ».`,
    r`**Étape 1 — Appliquer la propriété du produit.**
La propriété fondamentale de l'exponentielle donne
$$e^{3}e^{-1}=e^{3+(-1)}=e^{3-1}.$$

**Étape 2 — Calculer l'exposant.**
On obtient $3-1=2$, donc $e^{3}e^{-1}=e^{2}$.

**Étape 3 — Conclure.**
En comparant avec $e^{a}$, on lit $a=2$. On peut aussi voir que $e^{-1}=\dfrac1e$, donc $e^{3}e^{-1}=\dfrac{e^{3}}{e}=e^{2}$. L'erreur fréquente serait de multiplier les exposants et d'écrire $e^{-3}$, ce qui est incorrect.

> **Conclusion.** La valeur cherchée est $\boxed{2}$.`,
    r`**Étape 1 — Rappeler la bonne formule.**
Pour tous réels $a$ et $b$, la propriété algébrique de l'exponentielle est $e^{a+b}=e^{a}e^{b}$, un produit et non une somme.

**Étape 2 — Donner un contre-exemple.**
Prenons $a=b=0$. Le membre de gauche vaut $e^{0+0}=e^{0}=1$. Le membre de droite vaut $e^{0}+e^{0}=1+1=2$. Les deux membres diffèrent.

**Étape 3 — Conclure.**
L'égalité $e^{a+b}=e^{a}+e^{b}$ est donc fausse en général. L'affirmation est fausse.

> **Conclusion.** L'affirmation est fausse : la réponse est « faux ».`,
    r`**Étape 1 — Appliquer la propriété du quotient.**
Pour tous réels $a$ et $b$, on a $\dfrac{e^{a}}{e^{b}}=e^{a-b}$. Ici $a=2x+1$ et $b=x$.

**Étape 2 — Soustraire les exposants.**
On obtient
$$\frac{e^{2x+1}}{e^{x}}=e^{(2x+1)-x}=e^{x+1}.$$

**Étape 3 — Conclure.**
En comparant avec $e^{x+c}$, on trouve $c=1$. Le résultat est cohérent avec $e^{2x+1}=e^{2x}e$, puis division par $e^{x}$.

> **Conclusion.** La valeur cherchée est $\boxed{1}$.`,
    r`**Étape 1 — Vérifier les propositions A, B et C.**
La propriété $e^{x+y}=e^{x}e^{y}$ est la règle de multiplication des puissances : A est vraie. Pour $n=2$, on a $e^{2x}=(e^{x})^2$ : B est vraie. Enfin $e^{-x}=\dfrac{1}{e^{x}}$ est la propriété de l'inverse : C est vraie.

**Étape 2 — Réfuter la proposition D.**
La somme $e^{x}+e^{y}$ ne se factorise pas en $e^{x+y}$. Par exemple, pour $x=y=0$, $e^{0+0}=1$ alors que $e^{0}+e^{0}=2$. La proposition D est fausse.

**Étape 3 — Conclure.**
Les égalités vraies sont celles des propositions A, B et C.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $e^{x+y}=e^{x}e^{y}$ », la proposition B : « $e^{2x}=(e^{x})^2$ » et la proposition C : « $e^{-x}=\dfrac{1}{e^{x}}$ ».`,
    r`**Étape 1 — Reconnaître une puissance de puissance.**
Pour tout réel $x$ et tout entier $n$, on a $(e^{x})^n=e^{nx}$. Ici $n=3$.

**Étape 2 — Appliquer la formule.**
On obtient
$$(e^{x})^3=e^{3x}.$$

**Étape 3 — Conclure.**
La proposition C est correcte. La proposition A confond puissance et produit des exposants, la proposition B remplace l'exposant par un coefficient multiplicatif et la proposition D oublie la variable $x$.

> **Conclusion.** La bonne réponse est la proposition C : « $e^{3x}$ ».`,
    r`**Étape 1 — Appliquer la propriété du produit.**
On a $e^{2}e^{-5}=e^{2+(-5)}$.

**Étape 2 — Calculer l'exposant.**
On obtient
$$2+(-5)=2-5=-3,$$
donc $e^{2}e^{-5}=e^{-3}$.

**Étape 3 — Conclure.**
En comparant avec $e^{a}$, on trouve $a=-3$. On peut vérifier que $e^{2}e^{-5}=\dfrac{e^{2}}{e^{5}}=\dfrac{1}{e^{3}}=e^{-3}$. Le résultat est bien négatif, car l'exposant du dénominateur est plus grand que celui du numérateur.

> **Conclusion.** La valeur cherchée est $\boxed{-3}$.`,
    r`**Étape 1 — Rappeler la formule correcte.**
La propriété algébrique est $e^{2x}=(e^{x})^2=e^{x}e^{x}$. Le facteur $2$ ne se place pas devant $e^{x}$.

**Étape 2 — Tester en $x=0$.**
Le membre de gauche vaut $e^{2\times0}=e^{0}=1$. Le membre de droite vaut $2e^{0}=2\times1=2$. Les deux valeurs sont différentes.

**Étape 3 — Conclure.**
L'égalité $e^{2x}=2e^{x}$ ne vaut pas pour tout réel $x$ : elle est fausse en général. L'affirmation est fausse.

> **Conclusion.** L'affirmation est fausse : la réponse est « faux ».`,
    r`**Étape 1 — Appliquer la règle du produit.**
Pour tous réels $a$ et $b$, $e^{a}e^{b}=e^{a+b}$. Ici $a=x+3$ et $b=1-x$.

**Étape 2 — Additionner les exposants.**
On obtient
$$(x+3)+(1-x)=x+3+1-x=4.$$
Ainsi $e^{x+3}e^{1-x}=e^{4}$.

**Étape 3 — Conclure.**
L'exposant $c$ est indépendant de $x$ : on trouve $c=4$. Les termes en $x$ se compensent, ce qui montre que ce produit est constant et vaut $e^{4}$ pour tout réel $x$.

> **Conclusion.** La valeur cherchée est $\boxed{4}$.`,
    r`**Étape 1 — Vérifier les propositions A et B.**
La règle du quotient donne $e^{a-b}=\dfrac{e^{a}}{e^{b}}$ : la proposition A est vraie. La propriété de l'opposé donne $e^{-a}=\dfrac{1}{e^{a}}$ : la proposition B est vraie.

**Étape 2 — Réfuter la proposition C.**
La règle correcte est $e^{a+b}=e^{a}e^{b}$, et non $e^{ab}$. Par exemple, pour $a=b=1$, $e^{a+b}=e^{2}$ tandis que $e^{ab}=e$. La proposition C est fausse.

**Étape 3 — Vérifier la proposition D.**
On a $e^{a}e^{-a}=e^{a-a}=e^{0}=1$ : la proposition D est vraie. Les égalités vraies sont A, B et D.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $e^{a-b}=\dfrac{e^{a}}{e^{b}}$ », la proposition B : « $e^{-a}=\dfrac{1}{e^{a}}$ » et la proposition D : « $e^{a}e^{-a}=1$ ».`,
    r`**Étape 1 — Appliquer la propriété du quotient.**
On sait que $\dfrac{e^{a}}{e^{b}}=e^{a-b}$. Ici $a=3x+1$ et $b=x$.

**Étape 2 — Calculer la différence des exposants.**
On obtient
$$(3x+1)-x=2x+1.$$
Ainsi
$$\frac{e^{3x+1}}{e^{x}}=e^{2x+1}.$$

**Étape 3 — Conclure.**
La proposition B est correcte. La proposition A oublie le terme $1$, la proposition C supprime la variable $x$ et la proposition D ne soustrait pas l'exposant du dénominateur.

> **Conclusion.** La bonne réponse est la proposition B : « $e^{2x+1}$ ».`,
    r`**Étape 1 — Traduire les deux égalités.**
La propriété du produit donne $e^{a}e^{b}=e^{a+b}$, donc $a+b=5$. De même, $e^{a-b}=e$, donc $a-b=1$.

**Étape 2 — Résoudre le système.**
En additionnant les deux égalités, on obtient $2a=6$, donc $a=3$. On en déduit $b=5-a=2$.

**Étape 3 — Calculer $e^{2a}$.**
On a $2a=2\times3=6$, donc $e^{2a}=e^{6}$. L'exposant cherché est $n=6$.

> **Conclusion.** La valeur cherchée est $\boxed{6}$.`,
    r`**Étape 1 — Appliquer la règle du produit.**
Pour tout réel $x$, on a $e^{x}e^{-x}=e^{x-x}=e^{0}=1$. Ce produit est donc toujours égal à $1$.

**Étape 2 — Comparer avec l'affirmation.**
L'affirmation prétend que ce produit vaut $0$ pour tout réel $x$. Or $e^{x}$ n'est jamais nul, et son produit par $e^{-x}$ vaut précisément $1$.

**Étape 3 — Conclure.**
L'égalité $e^{x}e^{-x}=0$ est impossible : l'affirmation est fausse.

> **Conclusion.** L'affirmation est fausse : la réponse est « faux ».`,
    r`**Étape 1 — Appliquer la propriété du quotient.**
Pour tous réels $a$ et $b$, on a $\dfrac{e^{a}}{e^{b}}=e^{a-b}$. Ici $a=3$ et $b=5$.

**Étape 2 — Calculer l'exposant.**
On obtient
$$\frac{e^{3}}{e^{5}}=e^{3-5}=e^{-2}.$$

**Étape 3 — Conclure.**
La proposition A est correcte. On peut aussi écrire $e^{-2}=\dfrac{1}{e^{2}}$, ce qui écarte les propositions $e^{2}$, $e^{8}$ et $-e^{2}$.

> **Conclusion.** La bonne réponse est la proposition A : « $e^{-2}$ ».`,
    r`**Étape 1 — Vérifier les propositions A et B.**
On a $(e^{x})^2=e^{2x}$ : la proposition A est vraie. De même $e^{x}e^{x}=e^{x+x}=e^{2x}$ : la proposition B est vraie.

**Étape 2 — Réfuter la proposition C.**
L'expression $e^{2}e^{x}$ vaut $e^{x+2}$ par la règle du produit, et non $e^{2x}$. Ces deux expressions ne coïncident pas pour tout réel $x$. La proposition C est fausse.

**Étape 3 — Vérifier la proposition D.**
On a $\dfrac{e^{3x}}{e^{x}}=e^{3x-x}=e^{2x}$ : la proposition D est vraie. Les expressions correctes sont A, B et D.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $(e^{x})^2$ », la proposition B : « $e^{x}e^{x}$ » et la proposition D : « $\dfrac{e^{3x}}{e^{x}}$ ».`,
    r`**Étape 1 — Réfuter les propositions A et B.**
Pour $f(x)=e^{2x}$, on a $f(x)=(e^{x})^2$, et non $2e^{x}$ : la proposition A est fausse. De plus $e^{x+1}=e^{x}e$, et non $e^{x}+e$ : la proposition B est fausse.

**Étape 2 — Réfuter la proposition C.**
La quantité $e^{-x}$ est strictement positive, tandis que $-e^{x}$ est strictement négative. Elles ne peuvent donc pas être égales : la proposition C est fausse.

**Étape 3 — Vérifier la proposition D.**
La propriété des puissances donne $(e^{x})^2=e^{2x}$ pour tout réel $x$. La proposition D est vraie. C'est la seule égalité correcte.

> **Conclusion.** La bonne réponse est la proposition D : « $e^{2x}=(e^{x})^2$ ».`,
    r`**Étape 1 — Appliquer la propriété du quotient.**
On sait que $\dfrac{e^{a}}{e^{b}}=e^{a-b}$. Ici $a=2x+3$ et $b=x-1$.

**Étape 2 — Calculer la différence des exposants.**
On obtient
$$(2x+3)-(x-1)=2x+3-x+1=x+4.$$
Ainsi
$$\frac{e^{2x+3}}{e^{x-1}}=e^{x+4}.$$

**Étape 3 — Conclure.**
En comparant avec $e^{x+c}$, on trouve $c=4$. Il faut prendre garde au signe moins devant $x-1$ dans la soustraction.

> **Conclusion.** La valeur cherchée est $\boxed{4}$.`,
    r`**Étape 1 — Rappeler la règle correcte.**
Pour tous réels $a$ et $b$, on a $e^{a}e^{b}=e^{a+b}$ : les exposants s'additionnent, ils ne se multiplient pas.

**Étape 2 — Donner un contre-exemple.**
Prenons $a=b=1$. Le membre de gauche vaut $e^{1}e^{1}=e^{2}$. Le membre de droite vaut $e^{1\times1}=e^{1}=e$. Comme $e^{2}\neq e$, l'égalité échoue.

**Étape 3 — Conclure.**
L'égalité $e^{a}e^{b}=e^{ab}$ n'est pas vraie pour tous réels $a$ et $b$. L'affirmation est fausse.

> **Conclusion.** L'affirmation est fausse : la réponse est « faux ».`,
    r`**Étape 1 — Traduire les deux égalités.**
La propriété du produit donne $e^{a}e^{b}=e^{a+b}$, donc $a+b=7$. De même, $e^{a-b}=e^{3}$ donne $a-b=3$.

**Étape 2 — Résoudre le système.**
En additionnant les deux égalités, on obtient $2a=10$, donc $a=5$. On en déduit $b=7-a=2$.

**Étape 3 — Calculer $e^{2a}$.**
On a $2a=2\times5=10$, donc $e^{2a}=e^{10}$. L'exposant cherché est $n=10$.

> **Conclusion.** La valeur cherchée est $\boxed{10}$.`,
    r`**Étape 1 — Vérifier les propositions A, B et C.**
La règle du produit donne $e^{a+b}=e^{a}e^{b}$ : la proposition A est vraie. La règle du quotient donne $e^{a-b}=\dfrac{e^{a}}{e^{b}}$ : la proposition B est vraie. La propriété de l'opposé donne $e^{-a}=\dfrac{1}{e^{a}}$ : la proposition C est vraie.

**Étape 2 — Réfuter la proposition D.**
La propriété des puissances donne $e^{2x}=(e^{x})^2$, et non $2e^{x}$. Par exemple, en $x=0$, $e^{0}=1$ alors que $2e^{0}=2$. La proposition D est fausse.

**Étape 3 — Conclure.**
Les égalités vraies sont celles des propositions A, B et C.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $e^{a+b}=e^{a}e^{b}$ », la proposition B : « $e^{a-b}=\dfrac{e^{a}}{e^{b}}$ » et la proposition C : « $e^{-a}=\dfrac{1}{e^{a}}$ ».`,
  ],
  "1re-exponentielle-nombre-e-s3": [
    r`**Étape 1 — Utiliser l'injectivité de l'exponentielle.**
La fonction exponentielle est strictement croissante sur $\mathbb{R}$, donc injective : pour tous réels $a$ et $b$, $\mathrm{e}^{a} = \mathrm{e}^{b} \iff a = b$.

**Étape 2 — Résoudre l'équation obtenue.**
$$\mathrm{e}^{3x} = \mathrm{e}^{x+8} \iff 3x = x+8 \iff 2x = 8 \iff x = 4.$$

**Étape 3 — Vérifier.**
Pour $x = 4$ : $3x = 12$ et $x+8 = 12$, donc $\mathrm{e}^{3x} = \mathrm{e}^{12} = \mathrm{e}^{x+8}$. La solution $4$ convient.

> **Conclusion.** L'unique solution de l'équation est $\boxed{4}$.`,
    r`**Étape 1 — Comparer deux exponentielles.**
L'inéquation s'écrit $\mathrm{e}^{x} \ge \mathrm{e}^{4}$ : les deux membres sont des exponentielles.

**Étape 2 — Appliquer la stricte croissance.**
Comme la fonction exponentielle est strictement croissante sur $\mathbb{R}$, on peut comparer les exposants dans le même sens :
$$\mathrm{e}^{x} \ge \mathrm{e}^{4} \iff x \ge 4.$$

**Étape 3 — Conclure et vérifier.**
L'ensemble des solutions est $[4\,;\,+\infty[$, dont la borne inférieure est $4$. Pour $x = 4$, $\mathrm{e}^{4} \ge \mathrm{e}^{4}$ est vrai ; pour $x = 3$, $\mathrm{e}^{3} < \mathrm{e}^{4}$.

> **Conclusion.** La borne inférieure de l'ensemble des solutions est $\boxed{4}$.`,
    r`**Étape 1 — Utiliser la stricte croissance.**
La fonction exponentielle est strictement croissante sur $\mathbb{R}$ : si $a < b$, alors $\mathrm{e}^{a} < \mathrm{e}^{b}$. Il suffit donc de ranger les exposants.

**Étape 2 — Ranger les exposants.**
On a $-1 < 0 < 0.5 < 1$, donc
$$\mathrm{e}^{-1} < \mathrm{e}^{0} < \mathrm{e}^{0.5} < \mathrm{e}^{1}.$$

**Étape 3 — Éliminer les autres propositions.**
A donne $\mathrm{e}^{0} = 1 > \mathrm{e}^{-1}$ ; C donne $\mathrm{e}^{0.5} > \mathrm{e}^{0} > \mathrm{e}^{-1}$ ; D donne $\mathrm{e}^{1} > \mathrm{e}^{-1}$. Ces trois nombres sont plus grands que $\mathrm{e}^{-1} \approx 0.37$.

> **Conclusion.** La bonne réponse est la proposition B : « $\mathrm{e}^{-1}$ ».`,
    r`**Étape 1 — Remplacer $1$ par une exponentielle.**
On sait que $\mathrm{e}^{0} = 1$. L'équation s'écrit donc $\mathrm{e}^{2x-5} = \mathrm{e}^{0}$.

**Étape 2 — Comparer les exposants.**
L'exponentielle est strictement croissante, donc injective :
$$\mathrm{e}^{2x-5} = \mathrm{e}^{0} \iff 2x-5 = 0.$$

**Étape 3 — Résoudre et vérifier.**
$2x = 5$, soit $x = \frac{5}{2} = 2.5$. Pour $x = 2.5$, on a $2x-5 = 0$ et $\mathrm{e}^{0} = 1$.

> **Conclusion.** L'unique solution de l'équation est $\boxed{2.5}$.`,
    r`**Étape 1 — Écrire $1$ comme une exponentielle.**
On a $1 = \mathrm{e}^{0}$, donc $\mathrm{e}^{x} > 1 \iff \mathrm{e}^{x} > \mathrm{e}^{0}$.

**Étape 2 — Appliquer la stricte croissance.**
L'exponentielle est strictement croissante, donc $\mathrm{e}^{x} > \mathrm{e}^{0} \iff x > 0$.

**Étape 3 — Éliminer les autres propositions.**
A donne $x > 1$ : trop restrictif, car $x = 0.5$ convient. B donne $x \ge 0$ : l'inégalité étant stricte, $x = 0$ ne convient pas car $\mathrm{e}^{0} = 1$. D donne $x < 0$ : alors $\mathrm{e}^{x} < 1$, c'est le contraire.

> **Conclusion.** La bonne réponse est la proposition C : « $x > 0$ ».`,
    r`**Étape 1 — Écrire $1$ sous forme d'exponentielle.**
$1 = \mathrm{e}^{0}$, donc $\mathrm{e}^{-2x+3} \le 1 \iff \mathrm{e}^{-2x+3} \le \mathrm{e}^{0}$.

**Étape 2 — Comparer les exposants dans le même sens.**
L'exponentielle étant strictement croissante sur $\mathbb{R}$ :
$$\mathrm{e}^{-2x+3} \le \mathrm{e}^{0} \iff -2x+3 \le 0.$$

**Étape 3 — Résoudre et vérifier.**
$-2x \le -3 \iff x \ge \frac{3}{2}$ (on divise par $-2 < 0$, d'où le changement de sens). L'ensemble des solutions est $[\frac{3}{2}\,;\,+\infty[$, de borne inférieure $1.5$. Pour $x = 2$, $\mathrm{e}^{-1} \le 1$ ; pour $x = 1$, $\mathrm{e}^{1} > 1$.

> **Conclusion.** La borne inférieure est $\boxed{1.5}$.`,
    r`**Étape 1 — Traduire par une égalité d'exposants.**
Pour tous réels $a$ et $b$, $\mathrm{e}^{a} = \mathrm{e}^{b} \iff a = b$. Ainsi
$$\mathrm{e}^{x^2-2x} = \mathrm{e}^{3x-6} \iff x^2-2x = 3x-6.$$

**Étape 2 — Résoudre l'équation du second degré.**
En regroupant : $x^2-5x+6 = 0$. Or $(x-2)(x-3) = x^2-5x+6$ (somme $5$, produit $6$), donc $x = 2$ ou $x = 3$.

**Étape 3 — Répondre à la question posée.**
Les solutions sont $2$ et $3$ ; la plus petite est $2$.

> **Conclusion.** La plus petite solution est $\boxed{2}$.`,
    r`**Étape 1 — Se ramener à une comparaison d'exponentielles.**
$1 = \mathrm{e}^{0}$, donc $\mathrm{e}^{(x-2)(x+3)} \ge 1 \iff \mathrm{e}^{(x-2)(x+3)} \ge \mathrm{e}^{0}$.

**Étape 2 — Appliquer la stricte croissance.**
L'exponentielle est strictement croissante : $(x-2)(x+3) \ge 0$. Le produit s'annule en $-3$ et $2$ et est du signe de $1 > 0$ à l'extérieur des racines.

**Étape 3 — Comparer avec les propositions.**
L'ensemble des solutions est $]-\infty\,;\,-3] \cup [2\,;\,+\infty[$. A et B donnent l'intervalle situé entre les racines, où le produit est négatif ; C inverse l'ordre des racines.

> **Conclusion.** La bonne réponse est la proposition D : « $]-\infty\,;\,-3] \cup [2\,;\,+\infty[$ ».`,
    r`**Étape 1 — Traduire les deux inégalités.**
On a $1 = \mathrm{e}^{0}$ et $\mathrm{e}^{3}$ est une exponentielle, donc
$$1 < \mathrm{e}^{x} \le \mathrm{e}^{3} \iff \mathrm{e}^{0} < \mathrm{e}^{x} \le \mathrm{e}^{3}.$$

**Étape 2 — Appliquer la stricte croissance.**
La fonction exponentielle est strictement croissante sur $\mathbb{R}$, donc $0 < x \le 3$.

**Étape 3 — Traduire en intervalle et éliminer.**
L'ensemble des solutions est $]0\,;\,3]$. B exclut $0$ et inclut $3$ à tort ; C remplace la borne $0$ par $1$ ; D exclut $3$ alors que $\mathrm{e}^{3} \le \mathrm{e}^{3}$ est vrai.

> **Conclusion.** La bonne réponse est la proposition A : « $]0\,;\,3]$ ».`,
    r`**Étape 1 — Rappeler le domaine d'application du théorème.**
La stricte croissance de l'exponentielle permet de comparer $\mathrm{e}^{a}$ et $\mathrm{e}^{b}$ : $\mathrm{e}^{a} > \mathrm{e}^{b} \iff a > b$. Elle ne s'applique pas directement à $2\mathrm{e}^{3}$ et $\mathrm{e}^{3}$, qui ne sont pas des exponentielles.

**Étape 2 — Justifier l'inégalité correctement.**
L'inégalité $2\mathrm{e}^{3} > \mathrm{e}^{3}$ est vraie, mais parce que $\mathrm{e}^{3} > 0$ : en ajoutant $\mathrm{e}^{3}$ aux deux membres de l'inégalité $0 < \mathrm{e}^{3}$, on obtient bien $\mathrm{e}^{3} < 2\mathrm{e}^{3}$.

**Étape 3 — Conclure.**
L'inégalité est vraie, mais la justification invoquée est fausse : l'affirmation de l'élève est donc fausse.

> **Conclusion.** La réponse est « faux ».`,
    r`**Étape 1 — Traduire par une égalité d'exposants.**
La fonction exponentielle est injective : $\mathrm{e}^{a} = \mathrm{e}^{b} \iff a = b$. Donc
$$\mathrm{e}^{x^2} = \mathrm{e}^{5x-6} \iff x^2 = 5x-6.$$

**Étape 2 — Résoudre l'équation du second degré.**
$x^2-5x+6 = 0$, soit $(x-2)(x-3) = 0$. Les solutions sont $x = 2$ et $x = 3$.

**Étape 3 — Vérifier et choisir la plus grande.**
Pour $x = 2$ : $x^2 = 4$ et $5x-6 = 4$. Pour $x = 3$ : $x^2 = 9$ et $5x-6 = 9$. Le plus grand des deux nombres solutions est $3$.

> **Conclusion.** Le plus grand nombre solution est $\boxed{3}$.`,
    r`**Étape 1 — Comparer les exposants.**
La fonction exponentielle est strictement croissante sur $\mathbb{R}$ : pour tous réels $a$ et $b$, $\mathrm{e}^{a} < \mathrm{e}^{b} \iff a < b$. Ainsi
$$\mathrm{e}^{2x+1} < \mathrm{e}^{4x-7} \iff 2x+1 < 4x-7.$$

**Étape 2 — Résoudre l'inéquation du premier degré.**
$2x+1 < 4x-7 \iff 1+7 < 4x-2x \iff 8 < 2x \iff x > 4$. L'ensemble des solutions est $]4\,;\,+\infty[$.

**Étape 3 — Chercher le plus petit entier relatif solution.**
Les entiers solutions sont $5, 6, 7, \ldots$ car $4$ lui-même n'est pas solution (inégalité stricte). Le plus petit est donc $5$. On vérifie : pour $x=5$, $2x+1=11 < 13=4x-7$.

> **Conclusion.** Le plus petit entier relatif solution est $\boxed{5}$.`,
    r`**Étape 1 — Comparer les exposants.**
L'exponentielle est strictement croissante sur $\mathbb{R}$ :
$$\mathrm{e}^{1-3x} \ge \mathrm{e}^{x+9} \iff 1-3x \ge x+9.$$

**Étape 2 — Résoudre l'inéquation.**
$1-3x \ge x+9 \iff -4x \ge 8 \iff x \le -2$ (en divisant par $-4 < 0$, le sens change). L'ensemble des solutions est $]-\infty\,;\,-2]$.

**Étape 3 — Éliminer les autres propositions.**
A correspond à $x \ge -2$, sens inversé ; C et D donnent $x \le 2$ ou $x \ge 2$, la racine a été mal recopiée. Pour $x=-2$ : $1-3x=7$ et $x+9=7$, l'égalité est vraie.

> **Conclusion.** La bonne réponse est la proposition B : « $]-\infty\,;\,-2]$ ».`,
    r`**Étape 1 — Regrouper en une seule exponentielle.**
Pour tous réels $u$ et $v$, $\mathrm{e}^{u}\times\mathrm{e}^{v} = \mathrm{e}^{u+v}$ (on ne multiplie jamais les exposants). Ainsi
$$\mathrm{e}^{x}\times\mathrm{e}^{2-x^2} = \mathrm{e}^{x+2-x^2}.$$

**Étape 2 — Se ramener à une comparaison d'exposants.**
$\mathrm{e}^{x+2-x^2} \ge 1 \iff \mathrm{e}^{x+2-x^2} \ge \mathrm{e}^{0} \iff x+2-x^2 \ge 0$, par stricte croissance de l'exponentielle.

**Étape 3 — Résoudre et choisir.**
$x+2-x^2 \ge 0 \iff x^2-x-2 \le 0 \iff (x+1)(x-2) \le 0$. Les racines sont $-1$ et $2$, le trinôme est négatif entre les racines : $x \in [-1\,;\,2]$. A est l'extérieur des racines (signe inversé), B et D sont fausses.

> **Conclusion.** La bonne réponse est la proposition C : « $[-1\,;\,2]$ ».`,
    r`**Étape 1 — Comparer les exposants.**
La fonction exponentielle est strictement croissante sur $\mathbb{R}$ : $\mathrm{e}^{a} \ge \mathrm{e}^{b} \iff a \ge b$. Ici,
$$\mathrm{e}^{x} \ge \mathrm{e}^{2} \iff x \ge 2.$$

**Étape 2 — Traduire en intervalle.**
L'ensemble des solutions est $[2\,;\,+\infty[$.

**Étape 3 — Éliminer les autres propositions.**
A donne $x \le 2$, soit le sens inverse ; B oublie la borne $2$ et donne $x \ge 0$ ; C donne $x \ge 1$, insuffisant car $\mathrm{e}^{1} < \mathrm{e}^{2}$. Pour $x = 2$, $\mathrm{e}^{2} \ge \mathrm{e}^{2}$ est vrai.

> **Conclusion.** La bonne réponse est la proposition D : « $[2\,;\,+\infty[$ ».`,
    r`**Étape 1 — Écrire l'équation entre exponentielles.**
$\mathrm{e}^{x^2+1} = \mathrm{e}^{2x}$ : l'exponentielle est injective, donc
$$\mathrm{e}^{x^2+1} = \mathrm{e}^{2x} \iff x^2+1 = 2x.$$

**Étape 2 — Reconnaître une identité remarquable.**
$x^2+1 = 2x \iff x^2-2x+1 = 0 \iff (x-1)^2 = 0$, d'où l'unique solution $x = 1$.

**Étape 3 — Éliminer les autres propositions.**
A : $x = -1$ donne $x^2+1 = 2$ et $2x = -2$, donc $\mathrm{e}^{2} \neq \mathrm{e}^{-2}$. C : $x = 0$ donne $1 \neq 0$ en exposants. D : le carré nul admet bien une solution, $1$.

> **Conclusion.** La bonne réponse est la proposition B : « $\{1\}$ ».`,
    r`**Étape 1 — Traduire par une égalité d'exposants.**
La fonction exponentielle est injective : $\mathrm{e}^{a} = \mathrm{e}^{b} \iff a = b$. Donc
$$\mathrm{e}^{x^2-4x} = \mathrm{e}^{-4} \iff x^2-4x = -4.$$

**Étape 2 — Résoudre l'équation du second degré.**
$x^2-4x+4 = 0 \iff (x-2)^2 = 0$, qui admet pour unique solution $x = 2$.

**Étape 3 — Éliminer les autres propositions.**
A : $x = -2$ donne $x^2-4x = 12 \neq -4$. B : $x = 0$ donne $0 \neq -4$. D : l'équation admet bien une solution. Pour $x = 2$, on obtient $\mathrm{e}^{4-8} = \mathrm{e}^{-4}$.

> **Conclusion.** La bonne réponse est la proposition C : « $\{2\}$ ».`,
    r`**Étape 1 — Traduire par une égalité d'exposants.**
L'exponentielle est injective : pour tous réels $a$ et $b$, $\mathrm{e}^{a} = \mathrm{e}^{b} \iff a = b$. Donc
$$\mathrm{e}^{a} = \mathrm{e}^{a+1} \iff a = a+1.$$

**Étape 2 — Résoudre l'équation obtenue.**
$a = a+1 \iff 0 = 1$, égalité fausse : l'équation n'a aucune solution.

**Étape 3 — Vérifier autrement.**
On peut aussi écrire $\mathrm{e}^{a+1} = \mathrm{e}^{a}\times\mathrm{e}^{1}$, donc l'équation devient $\mathrm{e}^{a} = \mathrm{e}^{a}\times\mathrm{e}$, soit, comme $\mathrm{e}^{a} \neq 0$, $1 = \mathrm{e}$, ce qui est faux car $\mathrm{e} \approx 2.718 \neq 1$.

> **Conclusion.** La réponse est « aucune solution ».`,
    r`**Étape 1 — Se ramener à une comparaison d'exponentielles.**
On a $1 = \mathrm{e}^{0}$, donc la condition devient $\mathrm{e}^{2t-3} \ge \mathrm{e}^{0}$.

**Étape 2 — Appliquer la stricte croissance.**
L'exponentielle est strictement croissante sur $\mathbb{R}$ :
$$\mathrm{e}^{2t-3} \ge \mathrm{e}^{0} \iff 2t-3 \ge 0 \iff 2t \ge 3 \iff t \ge \frac{3}{2}.$$

**Étape 3 — Traduire en intervalle et éliminer.**
L'ensemble des solutions est $[\frac{3}{2}\,;\,+\infty[$. B correspond à $t \le \frac{3}{2}$, sens inversé ; C à $t \ge 3$, dû à l'oubli de la division par $2$ ; D à la fraction $\frac{2}{3}$.

> **Conclusion.** La bonne réponse est la proposition A : « $[\tfrac{3}{2}\,;\,+\infty[$ ».`,
    r`**Étape 1 — Exploiter la stricte croissance de l'exponentielle.**
La fonction exponentielle est strictement croissante sur $\mathbb{R}$, donc pour tous réels $a$ et $b$ :
$$\mathrm{e}^{a} = \mathrm{e}^{b} \iff a = b, \qquad \mathrm{e}^{a} < \mathrm{e}^{b} \iff a < b.$$
Les affirmations A et B sont donc vraies.

**Étape 2 — Examiner l'affirmation C.**
$\mathrm{e}^{0} = 1$ et l'exponentielle est strictement croissante : $\mathrm{e}^{a} \ge \mathrm{e}^{0} \iff a \ge 0$. L'affirmation C est vraie.

**Étape 3 — Réfuter l'affirmation D.**
$\mathrm{e}^{a} > 0$ est vrai pour tout réel $a$, y compris $a < 0$, par exemple $\mathrm{e}^{-1} > 0$. L'équivalence avec $a > 0$ est donc fausse : D est fausse.

> **Conclusion.** Les bonnes réponses sont les propositions A : « $\mathrm{e}^{a} = \mathrm{e}^{b} \iff a = b$ », B : « $\mathrm{e}^{a} < \mathrm{e}^{b} \iff a < b$ » et C : « $\mathrm{e}^{a} \ge 1 \iff a \ge 0$ ».`,
  ],
  "tle-exponentielle-p3-s0": [
    r`**Étape 1 — Rappeler la définition de la dérivée de l'exponentielle.**
La fonction exponentielle est définie et dérivable sur $\mathbb{R}$, et elle est égale à sa propre dérivée : pour tout $x\in\mathbb{R}$,
$$f'(x)=e^x.$$

**Étape 2 — Vérifier la valeur en $0$.**
En $x=0$, on obtient $f'(0)=e^0=1$, et non $0$. La dérivée de l'exponentielle est donc strictement positive sur $\mathbb{R}$ : la fonction exponentielle est strictement croissante sur $\mathbb{R}$.

**Étape 3 — Écarter les autres propositions.**
La proposition A donne $e^{x-1}=e^x/e$, qui n'est pas la dérivée de $e^x$ et vaut $e^{-1}$ en $0$, pas $0$. La proposition B, $x e^{x-1}$, est fausse elle aussi. La proposition D, $e^x-1$, est la dérivée de $e^x-x$ : en $0$, elle vaut $0$, ce qui contredit la valeur $1$ de $f'(0)$. Seule la proposition C est correcte.

> **Conclusion.** La bonne réponse est la proposition C : « $f'(x)=e^x$ ».`,
    r`**Étape 1 — Reconnaître une composée.**
Soit $f(x)=e^{2x}$. On pose $u(x)=2x$, donc $f(x)=e^{u(x)}$ avec $u'(x)=2$. La dérivée d'une composée $e^{u}$ est $u'e^{u}$.

**Étape 2 — Calculer la dérivée.**
On obtient
$$f'(x)=u'(x)e^{u(x)}=2e^{2x}\qquad\text{pour tout }x\in\mathbb{R}.$$

**Étape 3 — Évaluer en $0$.**
On remplace $x$ par $0$ :
$$f'(0)=2e^{2\times0}=2e^0=2\times1=2.$$
Le facteur $2$ vient de la dérivée de la fonction affine $x\mapsto2x$ : c'est le coefficient de l'exposant.

> **Conclusion.** On obtient $\boxed{2}$.`,
    r`**Étape 1 — Utiliser le signe de la dérivée.**
La fonction exponentielle est dérivable sur $\mathbb{R}$ et $f'(x)=e^x$ pour tout réel $x$. Or $e^x>0$ pour tout réel $x$.

**Étape 2 — Appliquer le lien dérivée-variations.**
Si une fonction est dérivable sur un intervalle et si sa dérivée est strictement positive sur cet intervalle, alors cette fonction est strictement croissante sur cet intervalle. Ici $f'(x)=e^x>0$ pour tout $x\in\mathbb{R}$.

**Étape 3 — Conclure.**
La fonction exponentielle est donc strictement croissante sur $\mathbb{R}$ : pour tous réels $a$ et $b$, $a<b$ équivaut à $e^a<e^b$. L'affirmation est vraie.

> **Conclusion.** La réponse est « vrai ».`,
    r`**Étape 1 — Utiliser la stricte monotonie.**
La fonction exponentielle est strictement croissante sur $\mathbb{R}$ : elle est donc injective, c'est-à-dire que pour tous réels $a$ et $b$,
$$e^a=e^b\iff a=b.$$

**Étape 2 — Résoudre l'équation.**
L'équation $e^x=e^3$ équivaut donc à
$$x=3.$$

**Étape 3 — Vérifier.**
Pour $x=3$, on a bien $e^x=e^3$. La solution est unique puisque l'exponentielle est strictement croissante : la courbe coupe la droite d'équation $y=e^3$ en un seul point, d'abscisse $3$.

> **Conclusion.** On obtient $\boxed{3}$.`,
    r`**Étape 1 — Utiliser la stricte croissante de l'exponentielle.**
La fonction exponentielle est strictement croissante sur $\mathbb{R}$ : elle conserve l'ordre des inégalités. Pour tous réels $a$ et $b$,
$$e^a<e^b\iff a<b.$$

**Étape 2 — Identifier la bonne proposition.**
L'équivalence demandée est donc $a<b$ : c'est la proposition B.

**Étape 3 — Écarter les autres propositions.**
La proposition A inverse l'ordre : $a>b$ donnerait $e^a>e^b$, pas $e^a<e^b$. La proposition C est fausse car l'inégalité $a\le b$ donne seulement $e^a\le e^b$ ; avec $a=b=0$, on a $a\le b$ mais $e^a=e^b$, donc pas $e^a<e^b$. La proposition D est fausse : si $a=-2$ et $b=-1$, alors $e^{-2}<e^{-1}$ (car $-2<-1$), pourtant $a^2=4$ et $b^2=1$, donc $a^2>b^2$. Seule la proposition B est correcte.

> **Conclusion.** La bonne réponse est la proposition B : « $a<b$ ».`,
    r`**Étape 1 — Revenir à la définition de l'exponentielle.**
La fonction exponentielle transforme les sommes en produits : pour tous réels $a$ et $b$,
$$e^{a+b}=e^a\times e^b.$$
En particulier, avec $a=b=x$ :
$$e^{2x}=e^{x+x}=e^x\times e^x=(e^x)^2.$$

**Étape 2 — Identifier la bonne proposition.**
On obtient $e^{2x}=(e^x)^2$ : c'est la proposition A.

**Étape 3 — Écarter les autres propositions.**
La proposition B est fausse : la règle de l'exponentielle n'est pas de multiplier les exposants. Pour $x=1$, $e^{2x}=e^2$ alors que $e^{x^2}=e$, et $e^2\ne e$. La proposition C est fausse : $2e^x=e^{x+\ln2}$, qui n'est pas $e^{2x}$ (pour $x=0$, on obtient $2$ d'un côté et $1$ de l'autre). La proposition D est fausse : $e^2e^x=e^{x+2}$, qui n'est pas $e^{2x}$ (pour $x=0$, on obtient $e^2$ d'un côté et $1$ de l'autre ; ce n'est vrai que si $x=2$). Seule la proposition A est correcte.

> **Conclusion.** La bonne réponse est la proposition A : « $(e^x)^2$ ».`,
    r`**Étape 1 — Calculer la dérivée.**
Soit $f(x)=\frac{e^{2x}+1}{2}=\frac{1}{2}e^{2x}+\frac{1}{2}$. La dérivée de $e^{2x}$ est $2e^{2x}$, donc
$$f'(x)=\frac{1}{2}\times2e^{2x}=e^{2x}\qquad\text{pour tout }x\in\mathbb{R}.$$

**Étape 2 — Évaluer en $0$.**
On remplace $x$ par $0$ :
$$f'(0)=e^{2\times0}=e^0=1.$$

**Étape 3 — Vérifier par un autre chemin.**
La dérivée d'une constante est nulle : la constante $\frac{1}{2}$ disparaît bien dans $f'$. La fonction $f$ est donc strictement croissante sur $\mathbb{R}$, de dérivée $f'(x)=e^{2x}>0$, et la pente de la tangente en $0$ vaut $1$.

> **Conclusion.** On obtient $\boxed{1}$.`,
    r`**Étape 1 — Rappeler la propriété de l'exponentielle.**
La fonction exponentielle est strictement croissante sur $\mathbb{R}$, donc injective : pour tous réels $a$ et $b$,
$$e^a=e^b\iff a=b.$$

**Étape 2 — Appliquer à l'implication de l'énoncé.**
Si $e^a=e^b$, alors $a=b$. L'énoncé affirme que $a=-b$, ce qui est faux en général : par exemple avec $a=b=1$, on a $e^1=e^1$, mais $a=1$ et $-b=-1$ sont différents.

**Étape 3 — Conclure.**
L'égalité $e^a=e^b$ implique $a=b$ et non $a=-b$. L'affirmation est fausse.

> **Conclusion.** La réponse est « faux ».`,
    r`**Étape 1 — Reconnaître un produit.**
Soit $f(x)=(x+1)e^x$. C'est le produit de $u(x)=x+1$ et de $v(x)=e^x$, avec $u'(x)=1$ et $v'(x)=e^x$. La formule de la dérivée d'un produit donne
$$f'(x)=u'(x)v(x)+u(x)v'(x)=1\times e^x+(x+1)e^x.$$

**Étape 2 — Factoriser.**
On obtient
$$f'(x)=(x+2)e^x\qquad\text{pour tout }x\in\mathbb{R}.$$

**Étape 3 — Évaluer en $0$.**
On remplace $x$ par $0$ :
$$f'(0)=(0+2)e^0=2\times1=2.$$
On vérifie que $f(0)=1$ et que la tangente en $0$ a pour pente $2$.

> **Conclusion.** On obtient $\boxed{2}$.`,
    r`**Étape 1 — Vérifier les propositions A et B.**
La propriété fondamentale de l'exponentielle est $e^{a+b}=e^a\times e^b$ pour tous réels $a$ et $b$. La proposition A est vraie. En prenant $a=b=x$, on obtient $e^{2x}=e^x\times e^x=(e^x)^2$. La proposition B est vraie.

**Étape 2 — Écarter la proposition C.**
La proposition C est fausse : remplacer $2x$ par $x^2$ dans l'exposant n'a aucune raison d'être vrai. Pour $x=1$, $e^{x^2}=e$ alors que $(e^x)^2=e^2$, et $e^2\ne e^2$. En fait, $e^{x^2}=(e^x)^2$ équivaut à $x^2=2x$, c'est-à-dire $x=0$ ou $x=2$ seulement.

**Étape 3 — Vérifier la proposition D.**
La fonction $x\mapsto e^x$ est dérivable sur $\mathbb{R}$ et sa dérivée est $e^x>0$ pour tout $x$. Elle est donc strictement croissante sur $\mathbb{R}$. La proposition D est vraie.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Pour tous réels $a,b$, $e^{a+b}=e^a\times e^b$. », la proposition B : « Pour tout réel $x$, $e^{2x}=(e^x)^2$. » et la proposition D : « La fonction $x\mapsto e^x$ est strictement croissante sur $\mathbb{R}$. ».`,
    r`**Étape 1 — Calculer la dérivée.**
Soit $f(x)=e^{2x}-3x$. La dérivée de $e^{2x}$ est $2e^{2x}$ (composée avec $u(x)=2x$) et la dérivée de $-3x$ est $-3$. Donc
$$f'(x)=2e^{2x}-3\qquad\text{pour tout }x\in\mathbb{R}.$$

**Étape 2 — Identifier la bonne proposition.**
L'expression obtenue est $2e^{2x}-3$, soit la proposition B.

**Étape 3 — Écarter les autres propositions.**
La proposition A oublie le facteur $2$ : la dérivée de $e^{2x}$ n'est pas $e^{2x}$ mais $2e^{2x}$. La proposition C est fausse elle aussi (le terme $-3x$ devient $-3$ en dérivant). La proposition D est fausse : elle remplace la dérivée de $e^{2x}$ par $2xe^{2x}$, ce qui confond avec la dérivée de $e^{x^2}$. Seule la proposition B est correcte.

> **Conclusion.** La bonne réponse est la proposition B : « $2e^{2x}-3$ ».`,
    r`**Étape 1 — Reconnaître un produit.**
Soit $f(x)=e^x(x^2-2x)$. C'est le produit de $u(x)=e^x$ et de $v(x)=x^2-2x$, avec $u'(x)=e^x$ et $v'(x)=2x-2$. La dérivée d'un produit donne
$$f'(x)=e^x(x^2-2x)+e^x(2x-2).$$

**Étape 2 — Factoriser par $e^x$.**
On obtient
$$f'(x)=e^x(x^2-2x+2x-2)=e^x(x^2-2).$$

**Étape 3 — Évaluer en $0$.**
On remplace $x$ par $0$ :
$$f'(0)=e^0(0^2-2)=1\times(-2)=-2.$$

> **Conclusion.** On obtient $\boxed{-2}$.`,
    r`**Étape 1 — Calculer la dérivée.**
Soit $f(x)=e^{-x}$. On pose $u(x)=-x$, donc $f(x)=e^{u(x)}$ avec $u'(x)=-1$. La dérivée d'une composée $e^u$ est $u'e^u$, donc
$$f'(x)=-e^{-x}\qquad\text{pour tout }x\in\mathbb{R}.$$

**Étape 2 — Étudier le signe de la dérivée.**
Pour tout réel $x$, $e^{-x}>0$, donc $f'(x)=-e^{-x}<0$. La dérivée est strictement négative sur $\mathbb{R}$.

**Étape 3 — Conclure.**
Une fonction dont la dérivée est strictement négative sur un intervalle est strictement décroissante sur cet intervalle. La fonction $x\mapsto e^{-x}$ est donc décroissante sur $\mathbb{R}$ (elle est même strictement décroissante). L'affirmation est vraie.

> **Conclusion.** La réponse est « vrai ».`,
    r`**Étape 1 — Reconnaître un produit.**
Soit $f(x)=e^x(x^2-x)$. C'est le produit de $u(x)=e^x$ et de $v(x)=x^2-x$, avec $u'(x)=e^x$ et $v'(x)=2x-1$. Ainsi,
$$f'(x)=e^x(x^2-x)+e^x(2x-1).$$

**Étape 2 — Factoriser par $e^x$.**
On obtient
$$f'(x)=e^x(x^2-x+2x-1)=e^x(x^2+x-1).$$
Le facteur $e^x$ est strictement positif pour tout réel $x$ : le signe de $f'(x)$ est donc celui du trinôme $x^2+x-1$, dont les racines sont $\frac{-1-\sqrt{5}}{2}$ et $\frac{-1+\sqrt{5}}{2}$.

**Étape 3 — Évaluer en $0$.**
On remplace $x$ par $0$ :
$$f'(0)=e^0(0^2+0-1)=1\times(-1)=-1.$$

> **Conclusion.** On obtient $\boxed{-1}$.`,
    r`**Étape 1 — Dériver les composées exponentielles.**
Pour $f(x)=e^{3x}$, on pose $u(x)=3x$ : $f'(x)=3e^{3x}$, donc la proposition A est vraie. Pour $g(x)=e^{x^2}$, on pose $u(x)=x^2$, $u'(x)=2x$ : $g'(x)=2xe^{x^2}$, donc la proposition B est vraie. Pour $h(x)=e^{2x+1}$, on pose $u(x)=2x+1$, $u'(x)=2$ : $h'(x)=2e^{2x+1}$, donc la proposition C est vraie.

**Étape 2 — Écarter la proposition D.**
Pour $k(x)=xe^x$, il faut appliquer la formule d'un produit : $k'(x)=1\times e^x+x e^x=(x+1)e^x$. L'expression $e^x$ seule est fausse : elle oublie le terme $xe^x$ et ne vaut $k'$ que si $x=0$. La proposition D est fausse.

**Étape 3 — Rassembler les réponses.**
Les propositions A, B et C sont les trois règles de dérivation de $e^u$. Seule la proposition D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Si $f(x)=e^{3x}$, alors $f'(x)=3e^{3x}$. », la proposition B : « Si $f(x)=e^{x^2}$, alors $f'(x)=2x e^{x^2}$. » et la proposition C : « Si $f(x)=e^{2x+1}$, alors $f'(x)=2e^{2x+1}$. ».`,
    r`**Étape 1 — Calculer la dérivée première.**
Soit $f(x)=e^{2x}-e^x$. La dérivée de $e^{2x}$ est $2e^{2x}$ et celle de $e^x$ est $e^x$, donc
$$f'(x)=2e^{2x}-e^x.$$

**Étape 2 — Calculer la dérivée seconde.**
En dérivant à nouveau, la dérivée de $2e^{2x}$ est $2\times2e^{2x}=4e^{2x}$ et celle de $-e^x$ est $-e^x$ :
$$f''(x)=4e^{2x}-e^x.$$

**Étape 3 — Identifier la bonne proposition et écarter les autres.**
L'expression obtenue est $4e^{2x}-e^x$, soit la proposition C. La proposition A oublie que chaque dérivation de $e^{2x}$ multiplie par $2$. La proposition B est en fait l'expression de $f'$, pas de $f''$. La proposition D comporte une erreur de signe sur le terme $-e^x$. Seule la proposition C est correcte.

> **Conclusion.** La bonne réponse est la proposition C : « $4e^{2x}-e^x$ ».`,
    r`**Étape 1 — Calculer la dérivée première.**
Soit $f(x)=e^{2x}-e^{-x}$. La dérivée de $e^{2x}$ est $2e^{2x}$ ; celle de $e^{-x}$ est $-e^{-x}$, donc la dérivée de $-e^{-x}$ est $+e^{-x}$. Ainsi,
$$f'(x)=2e^{2x}+e^{-x}.$$

**Étape 2 — Calculer la dérivée seconde.**
On dérive $f'$ : la dérivée de $2e^{2x}$ est $4e^{2x}$ et celle de $e^{-x}$ est $-e^{-x}$. Donc
$$f''(x)=4e^{2x}-e^{-x}.$$

**Étape 3 — Évaluer en $0$.**
On remplace $x$ par $0$ et on utilise $e^0=1$ :
$$f''(0)=4e^0-e^{-0}=4\times1-1=3.$$

> **Conclusion.** On obtient $\boxed{3}$.`,
    r`**Étape 1 — Utiliser l'injectivité de l'exponentielle.**
La fonction exponentielle est strictement croissante sur $\mathbb{R}$, donc injective : pour tous réels $a$ et $b$, $e^a=e^b$ équivaut à $a=b$.

**Étape 2 — Appliquer à l'équation.**
Ici $a=2x$ et $b=x+3$. L'équation $e^{2x}=e^{x+3}$ équivaut donc à
$$2x=x+3.$$

**Étape 3 — Résoudre et conclure.**
La résolution donne $x=3$ : on vérifie que $e^{2\times3}=e^6$ et $e^{3+3}=e^6$. L'équation de l'énoncé équivaut bien à $2x=x+3$, ce qui est l'affirmation proposée. Elle est vraie.

> **Conclusion.** La réponse est « vrai ».`,
    r`**Étape 1 — Calculer la dérivée première.**
Soit $f(x)=e^{2x}-3e^{-x}$. La dérivée de $e^{2x}$ est $2e^{2x}$ et celle de $-3e^{-x}$ est $-3\times(-e^{-x})=3e^{-x}$. Donc
$$f'(x)=2e^{2x}+3e^{-x}.$$

**Étape 2 — Calculer la dérivée seconde.**
On dérive $f'$ : la dérivée de $2e^{2x}$ est $4e^{2x}$ et celle de $3e^{-x}$ est $-3e^{-x}$. Ainsi,
$$f''(x)=4e^{2x}-3e^{-x}.$$

**Étape 3 — Évaluer en $0$.**
On remplace $x$ par $0$ :
$$f''(0)=4e^0-3e^{-0}=4\times1-3\times1=1.$$

> **Conclusion.** On obtient $\boxed{1}$.`,
    r`**Étape 1 — Vérifier la proposition A.**
Pour $f(x)=e^x$, on a $f'(x)=e^x>0$ : la fonction est strictement croissante sur $\mathbb{R}$. De plus $f''(x)=e^x>0$, donc la fonction exponentielle est convexe sur $\mathbb{R}$. La proposition A est vraie.

**Étape 2 — Vérifier la proposition B.**
Pour tous réels $a$ et $b$, la règle de l'exponentielle donne $e^{a-b}=e^a\times e^{-b}$. Comme $e^{-b}=\frac{1}{e^b}$, on obtient $e^{a-b}=\frac{e^a}{e^b}$. La proposition B est vraie.

**Étape 3 — Écarter les propositions C et D.**
La proposition C est fausse : $e^{2x}=(e^x)^2$, qui n'est pas $2e^x$ en général ; pour $x=0$, on obtient $1$ d'un côté et $2$ de l'autre. La proposition D est fausse : pour tout réel $x$, $e^x>0$, donc l'équation $e^x=-1$ n'a aucune solution réelle. Seules les propositions A et B sont vraies.

> **Conclusion.** Les bonnes réponses sont la proposition A : « La fonction $x\mapsto e^{x}$ est strictement croissante et convexe sur $\mathbb{R}$. » et la proposition B : « Pour tous réels $a$ et $b$, $e^{a-b}=\frac{e^a}{e^b}$. ».`,
  ],
  "tle-exponentielle-p3-s3": [
    r`**Étape 1 — Dresser le tableau de variations.**
La fonction exponentielle est dérivable sur $\mathbb{R}$ et sa dérivée $e^x$ est strictement positive pour tout réel $x$. Elle est donc strictement croissante sur $\mathbb{R}$. De plus, $\lim_{x\to-\infty} e^x=0$ et $\lim_{x\to+\infty} e^x=+\infty$ : la fonction passe de $0$ (limite) à $+\infty$ en croissant, avec $e^0=1$.

**Étape 2 — Identifier la bonne proposition.**
La proposition B énonce exactement ces trois informations : croissance sur $\mathbb{R}$, limite $0$ en $-\infty$ et limite $+\infty$ en $+\infty$.

**Étape 3 — Écarter les autres propositions.**
La proposition A est fausse : $e^x>0$, la fonction n'est jamais décroissante. La proposition C est fausse : $e^x$ est toujours strictement positif, donc sa limite en $-\infty$ ne peut pas être $-\infty$ ; elle vaut $0$. La proposition D est fausse : la fonction exponentielle est croissante sur $\mathbb{R}$ tout entier, y compris sur $]-\infty\,;\,0]$. Seule la proposition B est correcte.

> **Conclusion.** La bonne réponse est la proposition B : « la fonction est croissante sur $\mathbb{R}$, avec $e^x\to0$ en $-\infty$ et $e^x\to+\infty$ en $+\infty$ ».`,
    r`**Étape 1 — Appliquer la définition en $0$.**
Soit $f(x)=e^x$. Par définition de la fonction exponentielle, pour tout réel $x$, $f(x)=e^x$, et en particulier
$$f(0)=e^0=1.$$

**Étape 2 — Relier à la courbe.**
Le point de la courbe de l'exponentielle d'abscisse $0$ est donc le point de coordonnées $(0\,;\,1)$. C'est aussi le point où la courbe coupe l'axe des ordonnées, et la tangente en ce point a pour équation $y=1+x$.

**Étape 3 — Vérifier dans le tableau de variations.**
Le tableau de variations de l'exponentielle indique que $e^x$ croît de $0$ (en $-\infty$) à $+\infty$ (en $+\infty$), et que la valeur en $x=0$ est $1$.

> **Conclusion.** On obtient $\boxed{1}$.`,
    r`**Étape 1 — Utiliser l'inégalité de convexité.**
La courbe de l'exponentielle est située au-dessus de sa tangente au point d'abscisse $0$, d'équation $y=1+x$. Pour tout réel $x$,
$$e^x\ge1+x,$$
avec égalité si et seulement si $x=0$.

**Étape 2 — Appliquer à $x=0{,}1$.**
Ici $x=0{,}1$, qui est différent de $0$. L'inégalité est donc stricte :
$$e^{0{,}1}>1+0{,}1=1{,}1.$$

**Étape 3 — Conclure.**
On obtient bien $e^{0{,}1}>1{,}1$. Numériquement, $e^{0{,}1}\approx1{,}105$, qui est légèrement supérieur à $1{,}1$ : c'est cohérent avec la stricte convexité de l'exponentielle.

> **Conclusion.** La réponse est « vrai ».`,
    r`**Étape 1 — Utiliser la stricte monotonie.**
La fonction exponentielle est strictement croissante sur $\mathbb{R}$ : pour tous réels $a$ et $b$, $e^a<e^b$ équivaut à $a<b$.

**Étape 2 — Résoudre l'inéquation.**
Comme $1=e^0$, on a
$$e^x<1\iff e^x<e^0\iff x<0.$$
L'ensemble des solutions est donc l'intervalle $]-\infty\,;\,0[$.

**Étape 3 — Identifier la borne $a$.**
Cet intervalle est de la forme $]-\infty\,;\,a[$ avec $a=0$. On peut vérifier que $e^{-1}<1$ et que $e^{1}>1$ : la borne $0$ sépare bien les solutions des non-solutions.

> **Conclusion.** On obtient $\boxed{0}$.`,
    r`**Étape 1 — Utiliser la position de la courbe par rapport à sa tangente.**
La fonction exponentielle est convexe sur $\mathbb{R}$ et la tangente à sa courbe au point d'abscisse $0$ a pour équation $y=1+x$. La courbe est située au-dessus de cette tangente, avec contact au seul point d'abscisse $0$ : pour tout réel $x$,
$$e^x\ge1+x,$$
et l'égalité a lieu si et seulement si $x=0$.

**Étape 2 — Prendre $x$ non nul.**
L'énoncé suppose $x\ne0$ : l'inégalité est alors stricte, donc $e^x>1+x$. C'est la proposition C.

**Étape 3 — Écarter les autres propositions.**
La proposition A est fausse : $e^x$ est au-dessus de $1+x$, pas en dessous (par exemple pour $x=1$, $e>2$). La proposition B est fausse : l'égalité n'a lieu qu'en $x=0$, exclu ici (pour $x=1$, $e\ne2$). La proposition D est fausse : $e^x>0$ pour tout réel $x$, et pour $x\ge0$, $e^x\ge1+x>x$ ; pour $x<0$, $e^x>0>x$. Seule la proposition C est correcte.

> **Conclusion.** La bonne réponse est la proposition C : « $e^x>1+x$ ».`,
    r`**Étape 1 — Utiliser l'injectivité de l'exponentielle.**
La fonction exponentielle est strictement croissante sur $\mathbb{R}$, donc pour tous réels $a$ et $b$, $e^a=e^b$ équivaut à $a=b$.

**Étape 2 — Résoudre l'équation.**
Comme $1=e^0$, l'équation $e^x=1$ équivaut à $e^x=e^0$, donc à $x=0$. La solution est unique.

**Étape 3 — Écarter les autres propositions.**
La proposition B est fausse : $e^1=e\approx2{,}718$, qui n'est pas égal à $1$. La proposition C est fausse : $e^e$ est bien supérieur à $1$. La proposition D est fausse : $x=0$ est bien une solution, puisque $e^0=1$. Seule la proposition A est correcte.

> **Conclusion.** La bonne réponse est la proposition A : « $x=0$ ».`,
    r`**Étape 1 — Écrire $1$ comme une exponentielle.**
On sait que $e^0=1$. L'équation devient donc
$$e^{x+1}=e^0.$$

**Étape 2 — Utiliser l'injectivité.**
La fonction exponentielle est strictement croissante sur $\mathbb{R}$, donc $e^{x+1}=e^0$ équivaut à
$$x+1=0.$$

**Étape 3 — Résoudre et vérifier.**
On obtient $x=-1$. En remplaçant, $e^{-1+1}=e^0=1$ : la solution convient. Comme l'exponentielle est strictement croissante, c'est la seule solution de l'équation.

> **Conclusion.** On obtient $\boxed{-1}$.`,
    r`**Étape 1 — Rappeler la définition d'une asymptote oblique.**
La droite d'équation $y=x$ serait une asymptote à la courbe de l'exponentielle en $+\infty$ si $\lim_{x\to+\infty}(e^x-x)=0$.

**Étape 2 — Minorer la différence $e^x-x$.**
Pour tout réel $x$, on a $e^x\ge1+x$. Donc, pour tout $x\ge0$,
$$e^x-x\ge(1+x)-x=1.$$
La quantité $e^x-x$ ne peut donc pas tendre vers $0$ quand $x$ tend vers $+\infty$ : elle reste supérieure ou égale à $1$. En réalité, l'exponentielle croît bien plus vite que $x$ et $e^x-x$ tend vers $+\infty$.

**Étape 3 — Conclure.**
La droite $y=x$ n'est pas une asymptote à la courbe de l'exponentielle en $+\infty$. L'affirmation est fausse.

> **Conclusion.** La réponse est « faux ».`,
    r`**Étape 1 — Utiliser l'injectivité de l'exponentielle.**
La fonction exponentielle est strictement croissante sur $\mathbb{R}$ : pour tous réels $a$ et $b$,
$$e^a=e^b\iff a=b.$$

**Étape 2 — Résoudre l'équation aux exposants.**
L'équation $e^{2x-1}=e^3$ équivaut donc à
$$2x-1=3.$$
On résout : $2x=4$, soit $x=2$.

**Étape 3 — Vérifier.**
Pour $x=2$, l'exposant vaut $2\times2-1=3$, donc $e^{2x-1}=e^3$ : la solution convient. Elle est unique puisque l'exponentielle est injective.

> **Conclusion.** On obtient $\boxed{2}$.`,
    r`**Étape 1 — Vérifier les propositions A et B.**
La dérivée de l'exponentielle est $e^x>0$ pour tout réel $x$ : la fonction exponentielle est strictement croissante sur $\mathbb{R}$. La proposition A est vraie. De plus $e^x>0$ pour tout réel $x$, ce qui se lit dans le tableau de variations où la fonction reste au-dessus de $0$ : la proposition B est vraie.

**Étape 2 — Écarter la proposition C.**
Quand $x$ tend vers $-\infty$, $e^x$ tend vers $0$ et non vers $-\infty$ : la courbe s'approche de l'axe des abscisses, qui est une asymptote horizontale. La proposition C est fausse.

**Étape 3 — Vérifier la proposition D.**
Quand $x$ tend vers $+\infty$, $e^x$ tend vers $+\infty$ : c'est la limite indiquée dans la dernière colonne du tableau de variations. La proposition D est vraie.

> **Conclusion.** Les bonnes réponses sont la proposition A : « La fonction exponentielle est strictement croissante sur $\mathbb{R}$. », la proposition B : « Pour tout réel $x$, $e^x>0$. » et la proposition D : « $\lim_{x\to+\infty} e^x=+\infty$ ».`,
    r`**Étape 1 — Utiliser la stricte croissante de l'exponentielle.**
La fonction exponentielle est strictement croissante sur $\mathbb{R}$ : elle conserve l'ordre des inégalités, c'est-à-dire que pour tous réels $a$ et $b$,
$$e^a\ge e^b\iff a\ge b.$$

**Étape 2 — Résoudre l'inéquation aux exposants.**
L'inéquation $e^{2x}\ge e^{x+1}$ équivaut donc à
$$2x\ge x+1.$$
On retranche $x$ aux deux membres : $x\ge1$. L'ensemble des solutions est $[1\,;\,+\infty[$.

**Étape 3 — Écarter les autres propositions.**
La proposition A est fausse : l'exponentielle est croissante, elle n'inverse pas l'ordre ; la résolution donnerait $x\le1$ seulement si l'inégalité était $e^{2x}\le e^{x+1}$. La proposition B est fausse : $x\ge\frac{1}{2}$ ne correspond pas à $2x\ge x+1$. La proposition C est fausse : $x\ge-1$ provient d'une erreur de signe. Seule la proposition D est correcte.

> **Conclusion.** La bonne réponse est la proposition D : « $x\ge1$ ».`,
    r`**Étape 1 — Calculer la dérivée.**
Soit $f(x)=x e^x$. C'est le produit de $u(x)=x$ et de $v(x)=e^x$, avec $u'(x)=1$ et $v'(x)=e^x$. Donc
$$f'(x)=1\times e^x+x\times e^x=(x+1)e^x.$$

**Étape 2 — Résoudre $f'(x)=0$.**
Pour tout réel $x$, $e^x>0$. Le produit $(x+1)e^x$ s'annule donc si et seulement si $x+1=0$, c'est-à-dire
$$x=-1.$$

**Étape 3 — Interpréter.**
Le signe de $f'(x)$ est celui de $x+1$ : $f'$ est négative sur $]-\infty\,;\,-1[$ et positive sur $]-1\,;\,+\infty[$. La fonction $f$ est décroissante puis croissante : elle atteint un minimum en $-1$, et sa dérivée s'annule en cette unique valeur.

> **Conclusion.** On obtient $\boxed{-1}$.`,
    r`**Étape 1 — Calculer la dérivée.**
Soit $f(x)=e^{2x}-e^x$. La dérivée de $e^{2x}$ est $2e^{2x}$ et celle de $e^x$ est $e^x$, donc
$$f'(x)=2e^{2x}-e^x=e^x(2e^x-1).$$

**Étape 2 — Étudier le signe de $f'$.**
Comme $e^x>0$, le signe de $f'(x)$ est celui de $2e^x-1$. Or
$$2e^x-1<0\iff e^x<\frac{1}{2}\iff x<-\ln2.$$
Ainsi $f'$ est négative sur $]-\infty\,;\,-\ln2[$ : la fonction $f$ est décroissante sur cet intervalle.

**Étape 3 — Conclure.**
La fonction $f$ n'est pas croissante sur $\mathbb{R}$ : elle décroît d'abord, puis croît à partir de $-\ln2$. Par exemple $f'(-1)=e^{-1}(2e^{-1}-1)<0$. L'affirmation est fausse.

> **Conclusion.** La réponse est « faux ».`,
    r`**Étape 1 — Calculer la dérivée.**
Soit $f(x)=(2-x)e^x$. C'est le produit de $u(x)=2-x$ et de $v(x)=e^x$, avec $u'(x)=-1$ et $v'(x)=e^x$. Donc
$$f'(x)=-e^x+(2-x)e^x=(1-x)e^x.$$

**Étape 2 — Étudier le signe de $f'$.**
Pour tout réel $x$, $e^x>0$ : le signe de $f'(x)$ est celui de $1-x$. Ainsi $f'(x)>0$ pour $x<1$, $f'(x)=0$ pour $x=1$ et $f'(x)<0$ pour $x>1$.

**Étape 3 — Conclure.**
La fonction $f$ est croissante sur $]-\infty\,;\,1]$ puis décroissante sur $[1\,;\,+\infty[$ : elle atteint son maximum en $x=1$, où $f(1)=(2-1)e^1=e$.

> **Conclusion.** On obtient $\boxed{1}$.`,
    r`**Étape 1 — Vérifier les propositions A et B.**
Pour $f(x)=e^{-x}$, on a $f'(x)=-e^{-x}<0$ pour tout réel $x$ : la fonction $f$ est strictement décroissante sur $\mathbb{R}$. La proposition A est vraie. Pour $g(x)=e^{2x}$, on a $g'(x)=2e^{2x}>0$ sur $\mathbb{R}$ : la fonction $g$ est strictement croissante sur $\mathbb{R}$. La proposition B est vraie.

**Étape 2 — Vérifier la proposition C.**
Pour $h(x)=x e^x$, la formule de la dérivée d'un produit donne
$$h'(x)=1\times e^x+x\times e^x=(x+1)e^x.$$
La proposition C est vraie.

**Étape 3 — Écarter la proposition D.**
La dérivée de $x\mapsto e^x$ est $e^x$, qui est strictement positive pour tout réel $x$, y compris pour $x<0$. La fonction exponentielle est donc croissante sur $\mathbb{R}$ tout entier, et pas seulement sur $]0\,;\,+\infty[$ : elle n'est jamais décroissante. La proposition D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « La fonction $x\mapsto e^{-x}$ est strictement décroissante sur $\mathbb{R}$. », la proposition B : « La fonction $x\mapsto e^{2x}$ est strictement croissante sur $\mathbb{R}$. » et la proposition C : « La dérivée de $x\mapsto x e^x$ est $x\mapsto(x+1)e^x$. ».`,
    r`**Étape 1 — Étudier le signe du dénominateur.**
Pour tout réel $x$, $e^x>0$, donc $e^x+1>1>0$. Le dénominateur est strictement positif sur $\mathbb{R}$ : il ne change jamais de signe et ne s'annule pas.

**Étape 2 — Étudier le signe du numérateur.**
Le quotient $\frac{e^x-1}{e^x+1}$ a donc le signe de $e^x-1$. Or
$$e^x-1\ge0\iff e^x\ge1\iff e^x\ge e^0\iff x\ge0,$$
car la fonction exponentielle est strictement croissante sur $\mathbb{R}$.

**Étape 3 — Conclure et écarter les autres propositions.**
L'ensemble des solutions est $[0\,;\,+\infty[$ : c'est la proposition B. La proposition A correspondrait à $e^x\le1$. La proposition C est fausse : pour $x=\frac{1}{2}$, $e^{1/2}-1>0$ car $e^{1/2}>1$, donc $\frac{1}{2}$ est solution alors qu'il n'est pas dans $[1\,;\,+\infty[$. La proposition D est fausse : pour $x=-1$, le numérateur $e^{-1}-1$ est négatif. Seule la proposition B est correcte.

> **Conclusion.** La bonne réponse est la proposition B : « $[0\,;\,+\infty[$ ».`,
    r`**Étape 1 — Calculer la dérivée.**
Soit $f(x)=\frac{e^x}{x}$ sur $]0\,;\,+\infty[$. C'est un quotient avec $u(x)=e^x$, $u'(x)=e^x$, $v(x)=x$, $v'(x)=1$. Donc
$$f'(x)=\frac{e^x\times x-e^x\times1}{x^2}=\frac{e^x(x-1)}{x^2}.$$

**Étape 2 — Étudier le signe de $f'$.**
Pour $x>0$, $e^x>0$ et $x^2>0$ : le signe de $f'(x)$ est celui de $x-1$. Ainsi $f'$ est négative sur $]0\,;\,1[$ et positive sur $]1\,;\,+\infty[$.

**Étape 3 — Conclure.**
La fonction $f$ est décroissante sur $]0\,;\,1]$ puis croissante sur $[1\,;\,+\infty[$ : elle atteint son minimum en $x=1$, et ce minimum vaut $f(1)=\frac{e}{1}=e$.

> **Conclusion.** On obtient $\boxed{1}$.`,
    r`**Étape 1 — Calculer la dérivée.**
Soit $f(x)=e^x-2x$. La dérivée de $e^x$ est $e^x$ et celle de $-2x$ est $-2$, donc
$$f'(x)=e^x-2\qquad\text{pour tout }x\in\mathbb{R}.$$

**Étape 2 — Étudier le signe de $f'$.**
On résout $e^x-2=0$, ce qui équivaut à $e^x=2$, donc à $x=\ln2$. La fonction $f'$ est strictement croissante, donc $f'(x)<0$ pour $x<\ln2$ et $f'(x)>0$ pour $x>\ln2$.

**Étape 3 — Conclure.**
La fonction $f$ est décroissante sur $]-\infty\,;\,\ln2]$ et croissante sur $[\ln2\,;\,+\infty[$ : elle admet un minimum en $x=\ln2$, qui vaut $f(\ln2)=2-2\ln2$. L'affirmation est vraie.

> **Conclusion.** La réponse est « vrai ».`,
    r`**Étape 1 — Calculer la dérivée.**
Soit $f(x)=e^{2x}-2e^x$. La dérivée de $e^{2x}$ est $2e^{2x}$ et celle de $-2e^x$ est $-2e^x$, donc
$$f'(x)=2e^{2x}-2e^x=2e^x(e^x-1).$$

**Étape 2 — Étudier le signe de $f'$.**
Comme $2e^x>0$, le signe de $f'(x)$ est celui de $e^x-1$ : $f'(x)<0$ pour $x<0$ et $f'(x)>0$ pour $x>0$. La fonction $f$ est donc décroissante sur $]-\infty\,;\,0]$ et croissante sur $[0\,;\,+\infty[$ : son minimum est atteint en $x=0$.

**Étape 3 — Calculer ce minimum.**
On remplace $x$ par $0$ :
$$f(0)=e^0-2e^0=1-2=-1.$$
On peut aussi poser $t=e^x>0$ : $f(x)=t^2-2t=(t-1)^2-1\ge-1$, avec égalité pour $t=1$, soit $x=0$.

> **Conclusion.** On obtient $\boxed{-1}$.`,
    r`**Étape 1 — Écarter la proposition A.**
Pour $f(x)=x e^{-x}$, la formule d'un produit donne $f'(x)=1\times e^{-x}+x\times(-e^{-x})=(1-x)e^{-x}$. Pour $x=2$, $f'(2)=-e^{-2}<0$ : la fonction n'est pas croissante sur $\mathbb{R}$ (elle est croissante sur $]-\infty\,;\,1]$ puis décroissante). La proposition A est fausse.

**Étape 2 — Vérifier les propositions B et C.**
Pour $g(x)=(x-1)e^x$, on a $g'(x)=e^x+(x-1)e^x=x e^x$. Pour $x\ge0$, $x e^x\ge0$ : la fonction $g$ est donc croissante sur $[0\,;\,+\infty[$. La proposition B est vraie. Pour tout réel $x$, la règle $e^{a+b}=e^a e^b$ avec $a=b=x$ donne $e^{2x}=e^x\times e^x$. La proposition C est vraie.

**Étape 3 — Vérifier la proposition D.**
Posons $t=e^x>0$. L'équation $e^{2x}-e^x-2=0$ devient $t^2-t-2=0$, soit $(t-2)(t+1)=0$. Comme $t>0$, la seule possibilité est $t=2$, c'est-à-dire $e^x=2$, donc $x=\ln2$. L'équation admet bien une unique solution réelle. La proposition D est vraie.

> **Conclusion.** Les bonnes réponses sont la proposition B : « La fonction $x\mapsto(x-1)e^x$ est croissante sur $[0\,;\,+\infty[$. », la proposition C : « Pour tout réel $x$, $e^{2x}=e^x\times e^x$. » et la proposition D : « L'équation $e^{2x}-e^x-2=0$ admet une unique solution réelle. ».`,
  ],
  "1re-exponentielle-derivee-ax-s0": [
    r`**Étape 1 — Identifier le coefficient de la variable.**
La fonction $f$ est de la forme $x\mapsto \mathrm{e}^{ax}$ avec $a=5$.

**Étape 2 — Appliquer la formule de dérivation.**
Pour tout réel $x$, $\big(\mathrm{e}^{ax}\big)'=a\,\mathrm{e}^{ax}$. Ici,
$$f'(x)=5\,\mathrm{e}^{5x}.$$

**Étape 3 — Vérifier la cohérence.**
L'exposant $5x$ a pour coefficient $5$ : la dérivée est bien la fonction multipliée par $5$. On a par exemple $f(0)=1$ et $f'(0)=5$.

> **Conclusion.** On obtient $f'(x)=\boxed{5\,\mathrm{e}^{5x}}$, soit $5*exp(5*x)$.`,
    r`**Étape 1 — Écrire la fonction sous la forme $\mathrm{e}^{ax}$.**
On a $f(x)=\mathrm{e}^{-4x}$, donc $a=-4$.

**Étape 2 — Appliquer la formule $\big(\mathrm{e}^{ax}\big)'=a\,\mathrm{e}^{ax}$.**
Pour tout réel $x$,
$$f'(x)=(-4)\,\mathrm{e}^{-4x}=-4\,\mathrm{e}^{-4x}.$$

**Étape 3 — Éliminer les autres propositions.**
A oublie le signe de $a$ ; C oublie de multiplier par $a$ ; D est la fonction $f$ elle-même, pas sa dérivée. La bonne réponse est la proposition B.

> **Conclusion.** La bonne réponse est la proposition B : « $-4\,\mathrm{e}^{-4x}$ ».`,
    r`**Étape 1 — Dériver la fonction $g$.**
La fonction $g$ est de la forme $t\mapsto C\,\mathrm{e}^{at}$ avec $C=4$ et $a=3$. Comme $\big(C\,\mathrm{e}^{at}\big)'=aC\,\mathrm{e}^{at}$, on obtient, pour tout réel $t$ :
$$g'(t)=3\times 4\,\mathrm{e}^{3t}=12\,\mathrm{e}^{3t}.$$

**Étape 2 — Évaluer en $t=0$.**
On remplace $t$ par $0$ :
$$g'(0)=12\,\mathrm{e}^{3\times 0}=12\,\mathrm{e}^{0}=12\times 1=12.$$

**Étape 3 — Vérifier.**
Le coefficient $12$ est bien le produit de la constante $4$ par l'exposant $a=3$. La valeur $g'(0)=12$ est positive, ce qui est cohérent avec le fait que $g$ est croissante sur $\mathbb{R}$.

> **Conclusion.** On obtient $g'(0)=\boxed{12}$.`,
    r`**Étape 1 — Calculer la dérivée de $f$.**
Ici $a=-7$. Pour tout réel $x$,
$$f'(x)=-7\,\mathrm{e}^{-7x}.$$

**Étape 2 — Étudier le signe de $f'(x)$.**
Pour tout réel $x$, $\mathrm{e}^{-7x}>0$ car la fonction exponentielle est strictement positive. En multipliant par $-7<0$, on obtient $f'(x)<0$ pour tout $x\in\mathbb{R}$.

**Étape 3 — Conclure sur le sens de variation.**
Comme $f$ est dérivable sur $\mathbb{R}$ et que sa dérivée est strictement négative sur $\mathbb{R}$, la fonction $f$ est strictement décroissante sur $\mathbb{R}$. La réponse attendue est donc « décroissante ».

> **Conclusion.** La fonction $f$ est strictement « décroissante » sur $\mathbb{R}$.`,
    r`**Étape 1 — Repérer la constante et le coefficient de l'exposant.**
On a $g(t)=C\,\mathrm{e}^{at}$ avec $C=-2$ et $a=-5$.

**Étape 2 — Appliquer la formule $\big(C\,\mathrm{e}^{at}\big)'=aC\,\mathrm{e}^{at}$.**
On multiplie la constante $C$ par l'exposant $a$ :
$$aC=(-5)\times(-2)=10.$$
Ainsi, pour tout réel $t$,
$$g'(t)=10\,\mathrm{e}^{-5t}.$$

**Étape 3 — Éviter l'erreur de signe.**
Le produit de deux nombres négatifs est positif : la dérivée n'a pas de signe moins. On vérifie que $g(0)=-2$ et $g'(0)=10>0$ : la fonction $g$, négative en $0$, y est croissante, ce qui est cohérent.

> **Conclusion.** On obtient $g'(t)=\boxed{10\,\mathrm{e}^{-5t}}$, soit $10*exp(-5*t)$.`,
    r`**Étape 1 — Lire le coefficient de $x$ dans l'exposant.**
On a $f(x)=\mathrm{e}^{ax}$ avec $a=\dfrac{3}{4}$.

**Étape 2 — Appliquer la formule.**
Pour tout réel $x$,
$$f'(x)=\frac{3}{4}\,\mathrm{e}^{3x/4}.$$

**Étape 3 — Éliminer les distracteurs.**
A inverse le coefficient et la constante ; B oublie le dénominateur $4$ ; D ajoute un signe moins sans raison. Seule C donne le bon coefficient $\dfrac{3}{4}$ devant l'exponentielle.

> **Conclusion.** La bonne réponse est la proposition C : « $\dfrac{3}{4}\,\mathrm{e}^{3x/4}$ ».`,
    r`**Étape 1 — Calculer la dérivée de $f$.**
On a $f(x)=C\,\mathrm{e}^{ax}$ avec $C=2$ et $a=-3$. Donc, pour tout réel $x$,
$$f'(x)=(-3)\times 2\,\mathrm{e}^{-3x}=-6\,\mathrm{e}^{-3x}.$$

**Étape 2 — Remplacer $x$ par $0$.**
$$f'(0)=-6\,\mathrm{e}^{-3\times 0}=-6\,\mathrm{e}^{0}=-6\times 1=-6.$$

**Étape 3 — Contrôler le résultat.**
Le nombre dérivé en $0$ est le coefficient directeur de la tangente au point d'abscisse $0$. Ici, comme $f'(0)=aC=-6$, on retrouve bien $-6$ : l'exponentielle vaut $1$ en $0$ et ne laisse pas de trace dans le résultat final.

> **Conclusion.** On obtient $f'(0)=\boxed{-6}$.`,
    r`**Étape 1 — Calculer la vraie dérivée.**
La fonction s'écrit $f(x)=\mathrm{e}^{ax+b}$ avec $a=2$ et $b=1$. La formule $\big(\mathrm{e}^{ax+b}\big)'=a\,\mathrm{e}^{ax+b}$ donne
$$f'(x)=2\,\mathrm{e}^{2x+1}.$$

**Étape 2 — Comparer avec la dérivée proposée.**
L'affirmation propose $2\,\mathrm{e}^{2x}$, c'est-à-dire $\mathrm{e}^{2x}$ au lieu de $\mathrm{e}^{2x+1}$. Or, pour tout réel $x$, $\mathrm{e}^{2x+1}=\mathrm{e}^{2x}\times \mathrm{e}\neq \mathrm{e}^{2x}$ puisque $\mathrm{e}\neq 1$.

**Étape 3 — Conclure.**
Les deux fonctions ne coïncident pas : par exemple, en $x=0$, la vraie dérivée vaut $2\,\mathrm{e}$ alors que la fonction proposée vaut $2$. L'affirmation est donc fausse.

> **Conclusion.** L'affirmation est fausse : la réponse est « faux ».`,
    r`**Étape 1 — Écrire $f$ comme un produit de $n$ facteurs.**
Pour tout réel $x$, $f(x)=\big(\mathrm{e}^{x}\big)^{n}$ est le produit de $n$ facteurs égaux à $\mathrm{e}^{x}$.

**Étape 2 — Dériver le produit.**
La dérivée de $n$ facteurs identiques égaux à $u$ est $n\,u^{n-1}u'$. Avec $u(x)=\mathrm{e}^{x}$, donc $u'(x)=\mathrm{e}^{x}$, on obtient
$$f'(x)=n\,\big(\mathrm{e}^{x}\big)^{n-1}\times \mathrm{e}^{x}=n\,\big(\mathrm{e}^{x}\big)^{n}=n\,\mathrm{e}^{nx}.$$
La proposition B est vraie.

**Étape 3 — Analyser les autres propositions.**
On a $\big(\mathrm{e}^{x}\big)^{n-1}\times \mathrm{e}^{x}=\big(\mathrm{e}^{x}\big)^{n}=\mathrm{e}^{nx}$ : la proposition C est vraie, donc D aussi. La proposition A est fausse : la dérivée de $\mathrm{e}^{u}$ est $u'\,\mathrm{e}^{u}$ et non $\mathrm{e}^{u}$.

> **Conclusion.** Les bonnes réponses sont la proposition B : « En dérivant $n$ facteurs égaux à $\mathrm{e}^{x}$, on obtient $f'(x)=n\,\mathrm{e}^{x}\big(\mathrm{e}^{x}\big)^{n-1}$. », la proposition C : « $n\,\mathrm{e}^{x}\big(\mathrm{e}^{x}\big)^{n-1}=n\,\mathrm{e}^{nx}$ pour tout réel $x$. » et la proposition D : « Pour tout réel $x$, $f'(x)=n\,\mathrm{e}^{nx}$. ».`,
    r`**Étape 1 — Dériver chaque terme séparément.**
Le premier terme $\mathrm{e}^{2x}$ a pour dérivée $2\,\mathrm{e}^{2x}$. Le second terme $-3\,\mathrm{e}^{-x}$ s'écrit $C\,\mathrm{e}^{ax}$ avec $C=-3$ et $a=-1$, donc sa dérivée vaut $(-1)\times(-3)\,\mathrm{e}^{-x}=3\,\mathrm{e}^{-x}$.

**Étape 2 — Additionner les dérivées.**
La dérivée d'une somme est la somme des dérivées :
$$f'(x)=2\,\mathrm{e}^{2x}+3\,\mathrm{e}^{-x}.$$

**Étape 3 — Évaluer en $0$.**
$$f'(0)=2\,\mathrm{e}^{0}+3\,\mathrm{e}^{0}=2+3=5.$$

**Étape 4 — Vérifier le signe.**
Les deux termes de $f'(x)$ sont strictement positifs, donc $f'(0)>0$. Le résultat $5$ est cohérent.

> **Conclusion.** On obtient $f'(0)=\boxed{5}$.`,
    r`**Étape 1 — Dériver le premier terme.**
Le terme $3\,\mathrm{e}^{2x+1}$ est de la forme $C\,\mathrm{e}^{ax+b}$ avec $C=3$, $a=2$ et $b=1$. Sa dérivée est $aC\,\mathrm{e}^{ax+b}=6\,\mathrm{e}^{2x+1}$.

**Étape 2 — Dériver le second terme.**
Le terme $-\mathrm{e}^{-4x}$ a pour coefficient $C=-1$ et pour exposant $a=-4$. Sa dérivée vaut $(-4)\times(-1)\,\mathrm{e}^{-4x}=4\,\mathrm{e}^{-4x}$.

**Étape 3 — Regrouper et vérifier.**
En additionnant, on obtient
$$f'(x)=6\,\mathrm{e}^{2x+1}+4\,\mathrm{e}^{-4x}.$$
Les deux coefficients $6$ et $4$ sont positifs : les erreurs classiques seraient d'écrire $-4\,\mathrm{e}^{-4x}$ (oubli du signe) ou $2\,\mathrm{e}^{2x+1}$ (oubli du facteur $3$).

> **Conclusion.** On obtient $f'(x)=\boxed{6\,\mathrm{e}^{2x+1}+4\,\mathrm{e}^{-4x}}$, soit $6*exp(2*x+1)+4*exp(-4*x)$.`,
    r`**Étape 1 — Vérifier la proposition A.**
Pour $f(x)=\mathrm{e}^{5x-1}$, on a $a=5$ et $b=-1$. La dérivée est $f'(x)=5\,\mathrm{e}^{5x-1}$ : la proposition A est correcte.

**Étape 2 — Montrer que B, C et D sont fausses.**
Pour B, $(4\,\mathrm{e}^{2x})'=2\times 4\,\mathrm{e}^{2x}=8\,\mathrm{e}^{2x}\neq 4\,\mathrm{e}^{2x}$.
Pour C, $(\mathrm{e}^{-3x})'=-3\,\mathrm{e}^{-3x}\neq 3\,\mathrm{e}^{-3x}$ : le signe est faux.
Pour D, $(\mathrm{e}^{7x})'=7\,\mathrm{e}^{7x}$ : le $x$ en facteur est en trop.

**Étape 3 — Conclure.**
Chaque distracteur traduit une erreur classique : oubli de la constante, oubli du signe de $a$, ou confusion entre $a$ et $ax$. Seule A est exacte.

> **Conclusion.** La bonne réponse est la proposition A : « $f(x)=\mathrm{e}^{5x-1}$ et $f'(x)=5\,\mathrm{e}^{5x-1}$ ».`,
    r`**Étape 1 — Regrouper les exponentielles.**
Pour tout réel $x$, on utilise $\mathrm{e}^{u}\mathrm{e}^{v}=\mathrm{e}^{u+v}$ et $\dfrac{\mathrm{e}^{u}}{\mathrm{e}^{v}}=\mathrm{e}^{u-v}$ :
$$f(x)=\frac{\mathrm{e}^{5x-2x}}{\mathrm{e}^{4x}}=\mathrm{e}^{3x-4x}=\mathrm{e}^{-x}.$$
Ainsi $f$ est bien de la forme $x\mapsto \mathrm{e}^{ax}$ avec $a=-1$.

**Étape 2 — Dériver la forme simplifiée.**
Pour tout réel $x$,
$$f'(x)=(-1)\,\mathrm{e}^{-x}=-\mathrm{e}^{-x}.$$

**Étape 3 — Vérifier sur un exemple.**
En $x=0$, la formule simplifiée donne $f(0)=1$ et $f'(0)=-1$. En dérivant terme à terme sans simplifier, on aurait des calculs bien plus lourds : simplifier d'abord est indispensable ici.

> **Conclusion.** On obtient $f'(x)=\boxed{-\mathrm{e}^{-x}}$, soit $-exp(-x)$.`,
    r`**Étape 1 — Utiliser $f(0)=\mathrm{e}^{2}$.**
On a $f(0)=\mathrm{e}^{a\times 0+b}=\mathrm{e}^{b}$, donc $\mathrm{e}^{b}=\mathrm{e}^{2}$, d'où $b=2$ car la fonction exponentielle est strictement croissante.

**Étape 2 — Utiliser $f'(0)=-2\,\mathrm{e}^{2}$.**
Pour tout réel $x$, $f'(x)=a\,\mathrm{e}^{ax+b}$. Donc
$$f'(0)=a\,\mathrm{e}^{b}=a\,\mathrm{e}^{2}.$$
L'égalité $a\,\mathrm{e}^{2}=-2\,\mathrm{e}^{2}$ donne $a=-2$.

**Étape 3 — Calculer $f'(1)$.**
On a $f'(x)=-2\,\mathrm{e}^{-2x+2}$, donc
$$f'(1)=-2\,\mathrm{e}^{-2+2}=-2\,\mathrm{e}^{0}=-2.$$
On vérifie que $f(0)=\mathrm{e}^{2}$ et que $f'(0)=-2\,\mathrm{e}^{2}$ : les deux conditions sont bien respectées.

> **Conclusion.** On obtient $f'(1)=\boxed{-2}$.`,
    r`**Étape 1 — Calculer $f(0)$ et $f'(0)$.**
On a $f(0)=\mathrm{e}^{0}=1$ et, pour tout réel $x$, $f'(x)=a\,\mathrm{e}^{ax}$, donc $f'(0)=a\,\mathrm{e}^{0}=a$.

**Étape 2 — Écrire l'équation de la tangente.**
La tangente $T$ au point d'abscisse $0$ a pour équation
$$y=f'(0)(x-0)+f(0)=ax+1.$$

**Étape 3 — Utiliser le point d'intersection.**
Le point de coordonnées $\left(\dfrac{1}{3}\,;\,0\right)$ appartient à $T$ :
$$0=a\times\frac{1}{3}+1,$$
donc $\dfrac{a}{3}=-1$ et $a=-3$. Ainsi $f'(0)=a=-3$. Les propositions A et C confondent $a$ avec son inverse, D correspond à $a=-1$.

> **Conclusion.** La bonne réponse est la proposition B : « $-3$ ».`,
    r`**Étape 1 — Calculer et étudier le signe de $f'(x)$.**
Pour tout réel $x$, $f'(x)=a\,\mathrm{e}^{ax}$. Comme $\mathrm{e}^{ax}>0$, le signe de $f'(x)$ est celui de $a$, constant sur $\mathbb{R}$.

**Étape 2 — Analyser chaque affirmation.**
Si $a>0$, alors $f'(x)>0$ pour tout réel $x$ : $f$ est strictement croissante, A est vraie.
Si $a<0$, alors $f'(x)<0$ pour tout réel $x$ : $f$ est strictement décroissante, B et D sont vraies.

**Étape 3 — Réfuter C.**
La proposition C est fausse : $f'(x)$ garde le signe de $a$ et ne dépend pas du signe de $x$. Par exemple, avec $a=2$, $f'(-1)=2\,\mathrm{e}^{-2}>0$ alors que $-1<0$.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Si $a>0$, alors $f$ est strictement croissante sur $\mathbb{R}$. », la proposition B : « Si $a<0$, alors $f$ est strictement décroissante sur $\mathbb{R}$. » et la proposition D : « Si $a<0$, alors $f'(x)<0$ pour tout réel $x$. ».`,
    r`**Étape 1 — Déterminer $f(0)$ et $f'(0)$.**
On a $f(0)=\mathrm{e}^{0}=1$. Pour tout réel $x$, $f'(x)=-4\,\mathrm{e}^{-4x}$, donc $f'(0)=-4$.

**Étape 2 — Écrire l'équation de la tangente $T$.**
Au point d'abscisse $0$, $T$ a pour équation
$$y=f'(0)(x-0)+f(0)=-4x+1.$$

**Étape 3 — Trouver les points $A$ et $B$.**
Pour $x=0$, $y=1$ : $B(0\,;\,1)$. Pour $y=0$, $-4x+1=0$ donne $x=\dfrac{1}{4}$ : $A\left(\dfrac{1}{4}\,;\,0\right)$.

**Étape 4 — Calculer l'aire.**
Le triangle $OAB$ est rectangle en $O$, de côtés $OA=\dfrac{1}{4}$ et $OB=1$. Son aire vaut
$$\frac{OA\times OB}{2}=\frac{1}{2}\times\frac{1}{4}\times 1=\frac{1}{8}=0.125.$$

> **Conclusion.** L'aire du triangle $OAB$ est $\boxed{0.125}$.`,
    r`**Étape 1 — Développer le carré.**
Pour tout réel $x$,
$$f(x)=\left(\mathrm{e}^{2x}\right)^{2}+2\,\mathrm{e}^{2x}\mathrm{e}^{-2x}+\left(\mathrm{e}^{-2x}\right)^{2}.$$
Or $\mathrm{e}^{2x}\mathrm{e}^{-2x}=\mathrm{e}^{0}=1$, donc
$$f(x)=\mathrm{e}^{4x}+2+\mathrm{e}^{-4x}.$$

**Étape 2 — Dériver chaque terme.**
La dérivée de $\mathrm{e}^{4x}$ est $4\,\mathrm{e}^{4x}$, celle de la constante $2$ est $0$, et celle de $\mathrm{e}^{-4x}$ est $-4\,\mathrm{e}^{-4x}$. Ainsi
$$f'(x)=4\,\mathrm{e}^{4x}-4\,\mathrm{e}^{-4x}.$$

**Étape 3 — Vérifier.**
En $x=0$, $f(0)=(1+1)^2=4$ et $f'(0)=4-4=0$, ce que confirme la formule développée. L'astuce consiste à développer d'abord : la fonction obtenue est une somme de deux fonctions du type $x\mapsto \mathrm{e}^{ax}$, que l'on sait dériver.

> **Conclusion.** On obtient $f'(x)=\boxed{4\,\mathrm{e}^{4x}-4\,\mathrm{e}^{-4x}}$, soit $4*exp(4*x)-4*exp(-4*x)$.`,
    r`**Étape 1 — Calculer $f'(x)$ et $f'(0)$.**
$\mathrm{e}^{2x}$ a pour dérivée $2\,\mathrm{e}^{2x}$ et $-2\,\mathrm{e}^{-x}$ a pour dérivée $(-2)\times(-1)\,\mathrm{e}^{-x}=2\,\mathrm{e}^{-x}$. Donc
$$f'(x)=2\,\mathrm{e}^{2x}+2\,\mathrm{e}^{-x}, \qquad f'(0)=2+2=4.$$

**Étape 2 — Déterminer $f(0)$ et l'équation de $T$.**
$f(0)=\mathrm{e}^{0}-2\,\mathrm{e}^{0}=1-2=-1$. La tangente en $0$ a pour équation
$$y=f'(0)(x-0)+f(0)=4x-1.$$

**Étape 3 — Trouver $x_0$.**
Le point d'intersection de $T$ avec l'axe des abscisses vérifie $y=0$ :
$$4x_0-1=0 \iff x_0=\frac{1}{4}=0.25.$$

**Étape 4 — Vérifier.**
En $x_0=0.25$, $4\times 0.25-1=0$. De plus $T$ passe bien par le point $(0\,;\,-1)$ de la courbe de $f$.

> **Conclusion.** On obtient $x_0=\boxed{0.25}$.`,
    r`**Étape 1 — Écrire $f$ sous la forme $\mathrm{e}^{ax}$.**
Pour tout réel $x$,
$$f(x)=\frac{1}{\mathrm{e}^{3x}}=\mathrm{e}^{-3x}.$$
On reconnaît $x\mapsto \mathrm{e}^{ax}$ avec $a=-3$.

**Étape 2 — Dériver.**
Pour tout réel $x$,
$$f'(x)=(-3)\,\mathrm{e}^{-3x}=-\frac{3}{\mathrm{e}^{3x}}.$$

**Étape 3 — Éliminer les autres propositions.**
A est l'opposé du bon résultat (erreur de signe) ; B oublie le facteur $3$ ; C divise par $3$ au lieu de multiplier. La proposition D est la seule correcte. On peut aussi retrouver le résultat avec la dérivée de l'inverse : $f'(x)=-\dfrac{u'(x)}{u(x)^2}$ avec $u(x)=\mathrm{e}^{3x}$.

> **Conclusion.** La bonne réponse est la proposition D : « $-\dfrac{3}{\mathrm{e}^{3x}}$ ».`,
  ],
  "1re-exponentielle-derivee-ax-s1": [
    r`**Étape 1 — Dériver la fonction.**
Pour $f(x)=\mathrm{e}^{ax}$ avec $a=-4$, on a $f'(x)=a\,\mathrm{e}^{ax}=-4\mathrm{e}^{-4x}$.

**Étape 2 — Étudier le signe de la dérivée.**
Pour tout réel $x$, $\mathrm{e}^{-4x}>0$, donc $-4\mathrm{e}^{-4x}<0$. Ainsi $f'(x)<0$ pour tout $x\in\mathbb{R}$ : la fonction $f$ est strictement décroissante sur $\mathbb{R}$.

**Étape 3 — Éliminer les autres propositions.**
A décrit le cas $a>0$ ; C correspondrait à $a=0$ ; D est fausse car le signe de $f'$ est constant sur $\mathbb{R}$, et pas seulement sur $[0\,;\,+\infty[$.

> **Conclusion.** La bonne réponse est la proposition B : « strictement décroissante sur $\mathbb{R}$ ».`,
    r`**Étape 1 — Dériver $f$.**
Avec $a=-3$, la formule $(\mathrm{e}^{ax})'=a\,\mathrm{e}^{ax}$ donne $f'(x)=-3\mathrm{e}^{-3x}$ pour tout $x\in\mathbb{R}$.

**Étape 2 — Évaluer en $0$.**
$f'(0)=-3\mathrm{e}^{0}=-3\times 1=-3$. Le coefficient directeur de la tangente au point d'abscisse $0$ est donc $-3$.

**Étape 3 — Vérifier l'équation de la tangente.**
On a aussi $f(0)=1$, donc la tangente en $0$ a pour équation $y=1-3x$ ; sa pente est bien $-3$ et elle coupe l'axe des ordonnées en $1$.

> **Conclusion.** Le coefficient directeur de la tangente vaut $\boxed{-3}$.`,
    r`**Étape 1 — Calculer l'image et la dérivée en $0$.**
$f(0)=\mathrm{e}^{0}=1$. Avec $a=-2$, $f'(x)=-2\mathrm{e}^{-2x}$, donc $f'(0)=-2$.

**Étape 2 — Écrire l'équation de la tangente.**
Pour $a=-2$, la tangente en $0$ a pour équation $y=f(0)+f'(0)x=1-2x$.

**Étape 3 — Éliminer les autres propositions.**
B omet l'ordonnée à l'origine $1$ ; C utilise la pente $+2$ au lieu de $-2$ ; D donne l'ordonnée à l'origine $2$ au lieu de $1$.

> **Conclusion.** La bonne réponse est la proposition A : « $y=1-2x$ ».`,
    r`**Étape 1 — Simplifier l'expression de $f$.**
Pour tout réel $x$, $0x=0$, donc $f(x)=\mathrm{e}^{0}=1$.

**Étape 2 — Étudier la dérivée.**
La fonction $f$ est constante : $f'(x)=0$ pour tout $x\in\mathbb{R}$. On peut aussi écrire $f'(x)=0\times\mathrm{e}^{0x}=0$.

**Étape 3 — Conclure sur la monotonie.**
Une fonction constante n'est pas strictement croissante : par exemple $f(0)=f(1)=1$ alors que $0<1$. L'affirmation est donc fausse.

> **Conclusion.** La réponse est « faux ».`,
    r`**Étape 1 — Dériver et étudier le signe.**
Ici $a=-\frac{1}{2}$ et $ax=-\frac{x}{2}$, donc $f'(x)=-\frac{1}{2}\mathrm{e}^{-x/2}$. Comme $\mathrm{e}^{-x/2}>0$ pour tout réel $x$, on a $f'(x)<0$ sur $\mathbb{R}$ : $f$ est strictement décroissante. Les propositions A, B et C sont vraies.

**Étape 2 — Examiner la positivité de $f$.**
Pour tout réel $x$, $\mathrm{e}^{-x/2}>0$. En particulier $f(0)=\mathrm{e}^{0}=1$ : la courbe passe par le point $(0\,;\,1)$ et ne traverse jamais l'axe des abscisses. La proposition D est fausse.

> **Conclusion.** La bonne réponse regroupe les propositions A : « $f'(x)=-\frac{1}{2}\mathrm{e}^{-x/2}$ pour tout réel $x$. », B : « $f$ est strictement décroissante sur $\mathbb{R}$. » et C : « $f'(x)<0$ pour tout réel $x$. ».`,
    r`**Étape 1 — Dériver la somme.**
La dérivée de $\mathrm{e}^{2x}$ est $2\mathrm{e}^{2x}$ et celle de $3x$ est $3$. Ainsi, pour tout réel $x$, $f'(x)=2\mathrm{e}^{2x}+3$.

**Étape 2 — Évaluer en $0$.**
$f'(0)=2\mathrm{e}^{0}+3=2\times 1+3=5$. Le coefficient directeur de la tangente en $0$ vaut donc $5$.

**Étape 3 — Vérifier.**
On a $f(0)=1$, donc la tangente en $0$ est $y=1+5x$. Sa pente est bien $5$.

> **Conclusion.** Le coefficient directeur cherché est $\boxed{5}$.`,
    r`**Étape 1 — Reconnaître un produit.**
On pose $u(x)=x$ et $v(x)=\mathrm{e}^{3x}$. Alors $u'(x)=1$ et $v'(x)=3\mathrm{e}^{3x}$ car $(\mathrm{e}^{3x})'=3\mathrm{e}^{3x}$.

**Étape 2 — Appliquer la formule du produit.**
$f'(x)=u'(x)v(x)+u(x)v'(x)=\mathrm{e}^{3x}+x\times 3\mathrm{e}^{3x}$.

**Étape 3 — Factoriser par l'exponentielle.**
$f'(x)=(1+3x)\mathrm{e}^{3x}$, soit $(3x+1)\mathrm{e}^{3x}$. Le facteur $\mathrm{e}^{3x}$ est strictement positif : le signe de $f'(x)$ est donc celui de $3x+1$.

> **Conclusion.** On obtient $f'(x)=\boxed{(3x+1)\mathrm{e}^{3x}}$, soit $(3*x+1)*exp(3*x)$.`,
    r`**Étape 1 — Dériver $f$.**
$f$ est un produit : $f'(x)=1\times\mathrm{e}^{-x}+(x+2)\times(-\mathrm{e}^{-x})=(-x-1)\mathrm{e}^{-x}$.

**Étape 2 — Factoriser et étudier le signe.**
Pour tout réel $x$, $\mathrm{e}^{-x}>0$. Le signe de $f'(x)$ est donc celui de $-x-1$. Or $-x-1>0$ équivaut à $x<-1$. Ainsi $f'$ est positive sur $]-\infty\,;\,-1[$ et négative sur $]-1\,;\,+\infty[$.

**Étape 3 — Conclure et éliminer les distracteurs.**
$f$ est strictement croissante sur $]-\infty\,;\,-1]$ et strictement décroissante sur $[-1\,;\,+\infty[$. A confond avec le zéro de $x+2$, B propose un intervalle sur lequel $f$ est en réalité décroissante et C oublie le signe du facteur $-x-1$.

> **Conclusion.** La bonne réponse est la proposition D : « $]-\infty\,;\,-1]$ ».`,
    r`**Étape 1 — Dériver et écrire la tangente en $x_0$.**
$f'(x)=2\mathrm{e}^{2x}$. Au point d'abscisse $x_0$, on a $f(x_0)=\mathrm{e}^{2x_0}$ et $f'(x_0)=2\mathrm{e}^{2x_0}$. La tangente a pour équation $y=\mathrm{e}^{2x_0}+2\mathrm{e}^{2x_0}(x-x_0)$.

**Étape 2 — Imposer le passage par l'origine.**
L'origine $O(0\,;\,0)$ appartient à cette droite si et seulement si $0=\mathrm{e}^{2x_0}-2x_0\mathrm{e}^{2x_0}$, soit $\mathrm{e}^{2x_0}(1-2x_0)=0$.

**Étape 3 — Résoudre.**
Comme $\mathrm{e}^{2x_0}>0$, l'équation équivaut à $1-2x_0=0$, d'où $x_0=\frac{1}{2}=0.5$.

> **Conclusion.** La tangente passe par l'origine pour $\boxed{0.5}$ (soit $x_0=\frac{1}{2}$).`,
    r`**Étape 1 — Étudier les variations.**
$f'(x)=-5\mathrm{e}^{-5x}$. Comme $\mathrm{e}^{-5x}>0$ pour tout réel $x$, $f'(x)<0$ : $f$ est strictement décroissante sur $\mathbb{R}$.

**Étape 2 — Calculer la limite en $+\infty$.**
On écrit $\mathrm{e}^{-5x}=\dfrac{1}{\mathrm{e}^{5x}}$. Or $\lim_{x\to+\infty}5x=+\infty$ et $\lim_{X\to+\infty}\mathrm{e}^{X}=+\infty$, donc $\lim_{x\to+\infty}\mathrm{e}^{5x}=+\infty$, puis $\lim_{x\to+\infty}\dfrac{1}{\mathrm{e}^{5x}}=0$.

**Étape 3 — Interpréter graphiquement.**
Comme $\mathrm{e}^{-5x}>0$, la courbe reste strictement au-dessus de l'axe des abscisses : elle s'en rapproche sans jamais le toucher. Cet axe est une asymptote horizontale en $+\infty$.

> **Conclusion.** La limite cherchée est « 0 ».`,
    r`**Étape 1 — Justifier la dérivabilité.**
Pour tout réel $x$, $\mathrm{e}^{2x}>0$, donc $\mathrm{e}^{2x}+1>0$ : le dénominateur ne s'annule jamais. Le quotient de deux fonctions dérivables sur $\mathbb{R}$ est donc dérivable sur $\mathbb{R}$.

**Étape 2 — Appliquer la formule du quotient.**
Posons $u(x)=\mathrm{e}^{2x}-1$ et $v(x)=\mathrm{e}^{2x}+1$. Alors $u'(x)=v'(x)=2\mathrm{e}^{2x}$ et
$$f'(x)=\frac{u'(x)v(x)-u(x)v'(x)}{v(x)^2}=\frac{2\mathrm{e}^{2x}(\mathrm{e}^{2x}+1)-(\mathrm{e}^{2x}-1)2\mathrm{e}^{2x}}{(\mathrm{e}^{2x}+1)^2}.$$

**Étape 3 — Simplifier.**
En factorisant par $2\mathrm{e}^{2x}$ au numérateur :
$$f'(x)=\frac{2\mathrm{e}^{2x}\left((\mathrm{e}^{2x}+1)-(\mathrm{e}^{2x}-1)\right)}{(\mathrm{e}^{2x}+1)^2}=\frac{4\mathrm{e}^{2x}}{(\mathrm{e}^{2x}+1)^2}.$$
Ce résultat est strictement positif sur $\mathbb{R}$, donc $f$ est strictement croissante sur $\mathbb{R}$.

> **Conclusion.** On a $f'(x)=\boxed{\dfrac{4\mathrm{e}^{2x}}{(\mathrm{e}^{2x}+1)^2}}$, soit $4*exp(2*x)/(exp(2*x)+1)^2$.`,
    r`**Étape 1 — Identifier le rôle de chaque coefficient.**
Pour $a<0$, la fonction $x\mapsto\mathrm{e}^{ax}$ est strictement décroissante et $\mathrm{e}^{ax}>0$ pour tout $x$ : sa courbe se rapproche donc de l'axe des abscisses quand $x$ tend vers $+\infty$, sans jamais le toucher.

**Étape 2 — Comparer les coefficients.**
Les coefficients sont $a_1=-0{,}25$, $a_2=-0{,}5$, $a_3=-4$ et $a_4=-1$. Le cours indique que plus $\lvert a\rvert$ est grand, plus la fonction varie rapidement. Ici $\lvert a_3\rvert=4$ est le plus grand des quatre.

**Étape 3 — Vérifier par un calcul.**
Pour $f_3(x)=\mathrm{e}^{-4x}$, la dérivée vaut $-4\mathrm{e}^{-4x}$ : en valeur absolue, la pente est plus forte que pour $f_1$, $f_2$ ou $f_4$. C'est donc la courbe de $f_3$ qui descend le plus vite vers l'axe des abscisses.

> **Conclusion.** La bonne réponse est la proposition C : « La courbe de $f_3$ ».`,
    r`**Étape 1 — Dériver le produit.**
Avec $u(x)=x^2+3x+1$ et $v(x)=\mathrm{e}^{-x}$, on a $u'(x)=2x+3$ et $v'(x)=-\mathrm{e}^{-x}$. Donc
$$f'(x)=(2x+3)\mathrm{e}^{-x}-(x^2+3x+1)\mathrm{e}^{-x}=(-x^2-x+2)\mathrm{e}^{-x}.$$

**Étape 2 — Factoriser et étudier le signe.**
$-x^2-x+2=-(x+2)(x-1)$. Comme $\mathrm{e}^{-x}>0$ pour tout réel $x$, le signe de $f'(x)$ est celui de $-(x+2)(x-1)$. Ce produit est positif entre les racines $-2$ et $1$, négatif à l'extérieur.

**Étape 3 — Dresser le tableau de variations.**
$f$ est donc strictement décroissante sur $]-\infty\,;\,-2]$, strictement croissante sur $[-2\,;\,1]$ et strictement décroissante sur $[1\,;\,+\infty[$. Cela élimine A, B et C, qui donnent un signe constant ou inversé.

> **Conclusion.** La bonne réponse est la proposition D : « $f$ est strictement croissante sur $[-2\,;\,1]$ et strictement décroissante sur $]-\infty\,;\,-2]$ et sur $[1\,;\,+\infty[$. »`,
    r`**Étape 1 — Calculer la dérivée.**
Posons $u(x)=2x^2-3x$ et $v(x)=\mathrm{e}^{-x}$. Alors $u'(x)=4x-3$ et $v'(x)=-\mathrm{e}^{-x}$. Ainsi
$$f'(x)=(4x-3)\mathrm{e}^{-x}-(2x^2-3x)\mathrm{e}^{-x}=(-2x^2+7x-3)\mathrm{e}^{-x}.$$

**Étape 2 — Traduire la tangente horizontale.**
La tangente est horizontale exactement lorsque $f'(x)=0$. Comme $\mathrm{e}^{-x}>0$ pour tout réel $x$, cela équivaut à $-2x^2+7x-3=0$, soit $2x^2-7x+3=0$.

**Étape 3 — Résoudre et additionner les abscisses.**
Le discriminant vaut $\Delta=(-7)^2-4\times 2\times 3=49-24=25$, donc les solutions sont $x_1=\frac{7-5}{4}=\frac{1}{2}$ et $x_2=\frac{7+5}{4}=3$. La somme cherchée est $\frac{1}{2}+3=\frac{7}{2}=3.5$.

> **Conclusion.** La somme des abscisses vaut $\boxed{3.5}$ (soit $\frac{7}{2}$).`,
    r`**Étape 1 — Dériver $f$.**
$f'(x)=1\times\mathrm{e}^{-x}+(x+2)\times(-\mathrm{e}^{-x})=(-x-1)\mathrm{e}^{-x}=-(x+1)\mathrm{e}^{-x}$.

**Étape 2 — Traduire la condition de parallélisme.**
La tangente au point d'abscisse $x$ est parallèle à la droite d'équation $y=-2x$ si et seulement si son coefficient directeur vaut $-2$, c'est-à-dire $-(x+1)\mathrm{e}^{-x}=-2$, ou encore $(x+1)\mathrm{e}^{-x}=2$.

**Étape 3 — Majorer la fonction auxiliaire.**
Posons $g(x)=(x+1)\mathrm{e}^{-x}$. Alors $g'(x)=\mathrm{e}^{-x}-(x+1)\mathrm{e}^{-x}=-x\mathrm{e}^{-x}$. Ainsi $g$ est croissante sur $]-\infty\,;\,0]$ et décroissante sur $[0\,;\,+\infty[$ : son maximum est $g(0)=1$. Donc $g(x)\le 1<2$ pour tout réel $x$ : l'équation $g(x)=2$ n'a aucune solution.

> **Conclusion.** Une telle tangente n'existe pas : la réponse est « non ».`,
    r`**Étape 1 — Écrire les tangentes en $0$.**
Pour $x\mapsto\mathrm{e}^{ax}$, la tangente en $0$ a pour équation $y=1+ax$. De même, la tangente à $\mathcal{C}_b$ en $0$ a pour équation $y=1+bx$.

**Étape 2 — Déterminer $b$.**
Cette droite passe par le point $(2\,;\,0)$ : $0=1+2b$, donc $b=-\frac{1}{2}$.

**Étape 3 — Déterminer $a$ puis $a+b$.**
Les tangentes en $0$ ont pour pentes $a$ et $b$. Dans un repère orthonormé, deux droites non verticales sont perpendiculaires si et seulement si le produit de leurs coefficients directeurs vaut $-1$. Ainsi $ab=-1$, d'où $a\times\left(-\frac{1}{2}\right)=-1$, donc $a=2$.

**Étape 4 — Calculer la somme.**
$a+b=2-\frac{1}{2}=\frac{3}{2}=1.5$.

> **Conclusion.** On obtient $a+b=\boxed{1.5}$ (soit $\frac{3}{2}$).`,
    r`**Étape 1 — Dériver $f_m$.**
$f_m'(x)=2\mathrm{e}^{2x}-m\mathrm{e}^{x}=\mathrm{e}^{x}(2\mathrm{e}^{x}-m)$.

**Étape 2 — Étudier le signe.**
Pour tout réel $x$, $\mathrm{e}^{x}>0$ : le signe de $f_m'(x)$ est donc celui de $2\mathrm{e}^{x}-m$.
- Si $m\le 0$, alors $2\mathrm{e}^{x}-m>0$ pour tout $x$, donc $f_m'(x)>0$ et $f_m$ est strictement croissante sur $\mathbb{R}$.
- Si $m>0$, comme $\mathrm{e}^{x}$ tend vers $0$ quand $x$ tend vers $-\infty$, il existe des réels $x$ tels que $2\mathrm{e}^{x}<m$ ; pour ceux-ci $f_m'(x)<0$ et $f_m$ n'est pas croissante sur $\mathbb{R}$.

**Étape 3 — Conclure.**
La condition nécessaire et suffisante est donc $m\le 0$. A oublie le cas $m=0$, C accepte des valeurs strictement positives qui ne conviennent pas et D omet les réels strictement négatifs tout en incluant $0<m\le 2$.

> **Conclusion.** La bonne réponse est la proposition B : « $m\le 0$ ».`,
    r`**Étape 1 — Dériver $f$ (question 1).**
$f$ est le produit de $u(x)=x+1$ et $v(x)=\mathrm{e}^{-2x}$, dérivables sur $\mathbb{R}$. On a $u'(x)=1$ et $v'(x)=-2\mathrm{e}^{-2x}$, donc
$$f'(x)=\mathrm{e}^{-2x}-2(x+1)\mathrm{e}^{-2x}=(-2x-1)\mathrm{e}^{-2x}.$$

**Étape 2 — Dresser le tableau de variations (question 2).**
Comme $\mathrm{e}^{-2x}>0$, $f'(x)$ a le signe de $-2x-1$ : positif pour $x<-\frac{1}{2}$, nul en $-\frac{1}{2}$, négatif pour $x>-\frac{1}{2}$. $f$ est donc strictement croissante sur $]-\infty\,;\,-\frac{1}{2}]$ et strictement décroissante sur $[-\frac{1}{2}\,;\,+\infty[$. De plus, $f(x)$ tend vers $-\infty$ en $-\infty$ et vers $0$ en $+\infty$ (asymptote $y=0$).

**Étape 3 — Déterminer la tangente en $0$ (question 3).**
$f(0)=1\times\mathrm{e}^{0}=1$ et $f'(0)=(-1)\mathrm{e}^{0}=-1$. La tangente en $0$ a donc pour équation $y=1-x$.

**Étape 4 — Trouver le maximum (question 4).**
Le tableau montre que le maximum est atteint en $x=-\frac{1}{2}$ et vaut $f\left(-\frac{1}{2}\right)=\left(-\frac{1}{2}+1\right)\mathrm{e}^{-2\times(-1/2)}=\frac{1}{2}\mathrm{e}=\frac{\mathrm{e}}{2}$.

> **Conclusion.** Le maximum de $f$ sur $\mathbb{R}$ vaut $\boxed{\frac{\mathrm{e}}{2}}$, soit $e/2$.`,
    r`**Étape 1 — Dériver et étudier les variations.**
Avec $f(x)=(x-2)\mathrm{e}^{-x}$, on a $f'(x)=\mathrm{e}^{-x}-(x-2)\mathrm{e}^{-x}=(3-x)\mathrm{e}^{-x}$ : la proposition A est vraie. Comme $\mathrm{e}^{-x}>0$, $f'(x)>0$ pour $x<3$ et $f'(x)<0$ pour $x>3$. Ainsi $f$ est strictement croissante sur $]-\infty\,;\,3]$ et strictement décroissante sur $[3\,;\,+\infty[$ : B est vraie.

**Étape 2 — Identifier le maximum.**
Le changement de signe de $f'$ en $3$ montre que $f$ atteint son maximum en $3$. Ce maximum vaut $f(3)=(3-2)\mathrm{e}^{-3}=\mathrm{e}^{-3}$ : D est vraie.

**Étape 3 — Vérifier la tangente en $0$.**
$f(0)=-2\mathrm{e}^{0}=-2$ et $f'(0)=3\mathrm{e}^{0}=3$. La tangente en $0$ a pour équation $y=-2+3(x-0)=3x-2$, et non $3x+2$ : C est fausse.

> **Conclusion.** La bonne réponse regroupe les propositions A : « Pour tout réel $x$, $f'(x)=(3-x)\mathrm{e}^{-x}$. », B : « $f$ est strictement croissante sur $]-\infty\,;\,3]$ et strictement décroissante sur $[3\,;\,+\infty[$. » et D : « Le maximum de $f$ sur $\mathbb{R}$ vaut $\mathrm{e}^{-3}$. ».`,
    r`**Étape 1 — Dériver $h$.**
Avec $h(x)=(x^2-3x+3)\mathrm{e}^{-x}$, on obtient
$$h'(x)=(2x-3)\mathrm{e}^{-x}-(x^2-3x+3)\mathrm{e}^{-x}=(-x^2+5x-6)\mathrm{e}^{-x}=-(x-2)(x-3)\mathrm{e}^{-x}.$$
La proposition A est vraie.

**Étape 2 — Étudier le signe et les variations.**
Comme $\mathrm{e}^{-x}>0$, le signe de $h'(x)$ est l'opposé de celui de $(x-2)(x-3)$ : $h'(x)<0$ sur $]-\infty\,;\,2[$, $h'(x)>0$ sur $]2\,;\,3[$ et $h'(x)<0$ sur $]3\,;\,+\infty[$. $h$ est donc décroissante sur $]-\infty\,;\,2]$, croissante sur $[2\,;\,3]$ puis décroissante sur $[3\,;\,+\infty[$. La proposition B est fausse.

**Étape 3 — Identifier les extrema locaux.**
En $x=2$, $h'$ passe du signe $-$ au signe $+$ : $h$ admet un minimum local en $2$. En $x=3$, $h'$ passe du signe $+$ au signe $-$ : $h$ admet un maximum local en $3$. La proposition C est fausse.

**Étape 4 — Vérifier la tangente en $0$.**
$h(0)=3$ et $h'(0)=-(0-2)(0-3)\mathrm{e}^{0}=-6$. La tangente en $0$ a pour équation $y=3-6x$ : la proposition D est vraie.

> **Conclusion.** La bonne réponse regroupe les propositions A : « Pour tout réel $x$, $h'(x)=-(x-2)(x-3)\mathrm{e}^{-x}$. » et D : « La tangente à la courbe de $h$ au point d'abscisse $0$ a pour équation $y=3-6x$. ».`,
  ],
  "1re-exponentielle-derivee-ax-s3": [
    r`**Étape 1 — Appliquer la formule de dérivation.**
Pour tout réel $x$, la dérivée de $\mathrm{e}^{ax}$ est $a\,\mathrm{e}^{ax}$. Ici $a=-3$, donc
$$f'(x)=-3\,\mathrm{e}^{-3x}.$$

**Étape 2 — Évaluer en $0$.**
On remplace $x$ par $0$ : $\mathrm{e}^{-3\times 0}=\mathrm{e}^{0}=1$, donc
$$f'(0)=-3\times 1=-3.$$

**Étape 3 — Vérifier le signe.**
Le facteur $-3$ est négatif, donc $f'(x)<0$ pour tout réel $x$, ce qui est cohérent avec une fonction $f$ strictement décroissante. L'erreur classique qui consiste à écrire $f'(x)=3\,\mathrm{e}^{-3x}$ donnerait $3$, valeur exclue.

> **Conclusion.** On obtient $f'(0)=\boxed{-3}$.`,
    r`**Étape 1 — Dériver terme à terme.**
On utilise $(\mathrm{e}^{ax})'=a\,\mathrm{e}^{ax}$. Pour le premier terme, $a=5$, donc $(\mathrm{e}^{5x})'=5\,\mathrm{e}^{5x}$. Pour le second, $a=-2$, donc $(\mathrm{e}^{-2x})'=-2\,\mathrm{e}^{-2x}$.

**Étape 2 — Tenir compte du signe moins devant le second terme.**
Comme $g(x)=\mathrm{e}^{5x}-\mathrm{e}^{-2x}$, on soustrait la dérivée du second terme :
$$g'(x)=5\,\mathrm{e}^{5x}-\left(-2\,\mathrm{e}^{-2x}\right)=5\,\mathrm{e}^{5x}+2\,\mathrm{e}^{-2x}.$$

**Étape 3 — Éliminer les distracteurs.**
A garde un signe moins devant $2\,\mathrm{e}^{-2x}$ : c'est l'erreur de signe la plus fréquente. B omet les facteurs $5$ et $-2$. D remplace $\mathrm{e}^{-2x}$ par $\mathrm{e}^{2x}$. Seule C est correcte.

> **Conclusion.** La bonne réponse est la proposition C : « $5\,\mathrm{e}^{5x}+2\,\mathrm{e}^{-2x}$ ».`,
    r`**Étape 1 — Reconnaître un produit.**
La fonction $f$ est le produit $u\times v$ avec $u(x)=x$ et $v(x)=\mathrm{e}^{x}$. On a donc $u'(x)=1$ et $v'(x)=\mathrm{e}^{x}$.

**Étape 2 — Appliquer la règle du produit.**
Pour tout réel $x$,
$$f'(x)=u'(x)v(x)+u(x)v'(x)=1\times \mathrm{e}^{x}+x\,\mathrm{e}^{x}.$$

**Étape 3 — Factoriser par l'exponentielle.**
L'exponentielle $\mathrm{e}^{x}$ est commune aux deux termes :
$$f'(x)=(x+1)\,\mathrm{e}^{x}.$$

> **Conclusion.** La dérivée est $\boxed{(x+1)\mathrm{e}^{x}}$.`,
    r`**Étape 1 — Appliquer la formule $(\mathrm{e}^{ax})'=a\,\mathrm{e}^{ax}$.**
Ici $a=2$. Pour tout réel $x$,
$$\left(\mathrm{e}^{2x}\right)'=2\,\mathrm{e}^{2x}.$$
Le facteur $2$ multiplie l'exponentielle, mais il n'y a aucun facteur $x$ : le $2x$ proposé provient d'une confusion avec la dérivée de $x^{2}$.

**Étape 2 — Comparer avec l'affirmation.**
L'affirmation propose $2x\,\mathrm{e}^{2x}$, ce qui est faux. Par exemple, en $x=0$, la vraie dérivée vaut $2$ alors que l'expression proposée vaut $0$.

> **Conclusion.** L'affirmation est fausse : la réponse est « faux ».`,
    r`**Étape 1 — Dériver.**
Pour tout réel $x$,
$$f'(x)=2\,\mathrm{e}^{2x}-4\,\mathrm{e}^{x}.$$

**Étape 2 — Factoriser par $\mathrm{e}^{x}$.**
L'exponentielle $\mathrm{e}^{x}$ est strictement positive et commune aux deux termes :
$$f'(x)=2\,\mathrm{e}^{x}\left(\mathrm{e}^{x}-2\right).$$

**Étape 3 — Étudier le signe.**
Comme $2\,\mathrm{e}^{x}>0$, le signe de $f'(x)$ est celui de $\mathrm{e}^{x}-2$. Or $\mathrm{e}^{x}<2\iff x<\ln 2$. Donc $f$ est strictement décroissante sur $]-\infty\,;\,\ln 2]$ et strictement croissante sur $[\ln 2\,;\,+\infty[$.

**Étape 4 — Calculer le minimum.**
Le minimum est atteint en $x=\ln 2$ :
$$f(\ln 2)=\mathrm{e}^{2\ln 2}-4\,\mathrm{e}^{\ln 2}=4-4\times 2=-4.$$

> **Conclusion.** Le minimum de $f$ vaut $\boxed{-4}$.`,
    r`**Étape 1 — Poser $u$ et $v$.**
On a $g=\dfrac{u}{v}$ avec $u(x)=\mathrm{e}^{x}$ et $v(x)=\mathrm{e}^{x}+1$. Donc $u'(x)=\mathrm{e}^{x}$ et $v'(x)=\mathrm{e}^{x}$.

**Étape 2 — Appliquer la formule du quotient.**
$$g'(x)=\frac{u'(x)v(x)-u(x)v'(x)}{v(x)^{2}}=\frac{\mathrm{e}^{x}(\mathrm{e}^{x}+1)-\mathrm{e}^{x}\times \mathrm{e}^{x}}{(\mathrm{e}^{x}+1)^{2}}.$$

**Étape 3 — Simplifier.**
Le numérateur vaut $\mathrm{e}^{2x}+\mathrm{e}^{x}-\mathrm{e}^{2x}=\mathrm{e}^{x}$, d'où
$$g'(x)=\frac{\mathrm{e}^{x}}{(\mathrm{e}^{x}+1)^{2}}.$$

**Étape 4 — Éliminer les distracteurs.**
B oublie le facteur $\mathrm{e}^{x}$ du numérateur, C omet la simplification $\mathrm{e}^{x}\times\mathrm{e}^{x}-\mathrm{e}^{2x}=0$, D recopie $g$ elle-même. La proposition A est la seule correcte.

> **Conclusion.** La bonne réponse est la proposition A : « $\dfrac{\mathrm{e}^{x}}{\left(\mathrm{e}^{x}+1\right)^{2}}$ ».`,
    r`**Étape 1 — Reconnaître un produit.**
On pose $u(x)=2-x$ et $v(x)=\mathrm{e}^{x}$. Alors $u'(x)=-1$ et $v'(x)=\mathrm{e}^{x}$.

**Étape 2 — Appliquer la règle du produit.**
$$f'(x)=u'(x)v(x)+u(x)v'(x)=-\mathrm{e}^{x}+(2-x)\,\mathrm{e}^{x}.$$

**Étape 3 — Factoriser et réduire.**
En factorisant par $\mathrm{e}^{x}$ :
$$f'(x)=\left(-1+2-x\right)\mathrm{e}^{x}=(1-x)\,\mathrm{e}^{x}.$$
On vérifie en $x=0$ : $-\mathrm{e}^{0}+2\,\mathrm{e}^{0}=1$ et $(1-0)\,\mathrm{e}^{0}=1$.

> **Conclusion.** La dérivée est $\boxed{(1-x)\mathrm{e}^{x}}$.`,
    r`**Étape 1 — Calculer la dérivée.**
Avec $(\mathrm{e}^{ax})'=a\,\mathrm{e}^{ax}$ et $a=-3$, on obtient $f'(x)=-3\,\mathrm{e}^{-3x}$ pour tout réel $x$. L'affirmation A est vraie.

**Étape 2 — Étudier le signe.**
Pour tout réel $x$, $\mathrm{e}^{-3x}>0$. En multipliant par $-3<0$, on obtient $f'(x)<0$ pour tout réel $x$. L'affirmation C est vraie.

**Étape 3 — Éliminer B et D.**
B a perdu le signe moins du facteur $-3$. Puisque $f'(x)<0$ sur $\mathbb{R}$, la fonction $f$ est strictement décroissante sur $\mathbb{R}$, et non croissante : D est fausse. Le signe de $f'$ ne dépend pas de $x$, il reste constant.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $f'(x)=-3\,\mathrm{e}^{-3x}$ pour tout réel $x$. » et la proposition C : « Pour tout réel $x$, $f'(x)<0$. ».`,
    r`**Étape 1 — Dériver le produit.**
On pose $u(x)=x+2$ et $v(x)=\mathrm{e}^{-x}$, donc $u'(x)=1$ et $v'(x)=-\mathrm{e}^{-x}$. Ainsi
$$f'(x)=1\times \mathrm{e}^{-x}+(x+2)\left(-\mathrm{e}^{-x}\right)=\mathrm{e}^{-x}\left(1-x-2\right).$$

**Étape 2 — Simplifier et factoriser.**
$$f'(x)=(-x-1)\,\mathrm{e}^{-x}=-(x+1)\,\mathrm{e}^{-x}.$$

**Étape 3 — Déterminer le signe.**
Comme $\mathrm{e}^{-x}>0$, $f'(x)$ a le signe de $-(x+1)$ : positif pour $x<-1$, négatif pour $x>-1$. La fonction $f$ est donc croissante sur $]-\infty\,;\,-1]$ puis décroissante sur $[-1\,;\,+\infty[$.

**Étape 4 — Conclure.**
Le maximum est atteint en $x=-1$, et il vaut $f(-1)=\mathrm{e}$.

> **Conclusion.** Le maximum de $f$ est atteint pour $x=\boxed{-1}$.`,
    r`**Étape 1 — Calculer la dérivée.**
Pour tout réel $x$,
$$f'(x)=2\,\mathrm{e}^{2x}-\left(-2\,\mathrm{e}^{-2x}\right)=2\,\mathrm{e}^{2x}+2\,\mathrm{e}^{-2x}.$$

**Étape 2 — Étudier le signe.**
Les deux termes $2\,\mathrm{e}^{2x}$ et $2\,\mathrm{e}^{-2x}$ sont strictement positifs pour tout réel $x$. Leur somme est donc strictement positive :
$$f'(x)=2\left(\mathrm{e}^{2x}+\mathrm{e}^{-2x}\right)>0\quad\text{pour tout }x\in\mathbb{R}.$$

**Étape 3 — Conclure et éliminer les autres propositions.**
Une fonction dont la dérivée est strictement positive sur $\mathbb{R}$ est strictement croissante sur $\mathbb{R}$ : B est correcte. A, C et D supposent toutes une décroissance sur au moins un intervalle, ce qui contredit $f'(x)>0$ partout. Le signe de $f'$ ne change jamais.

> **Conclusion.** La bonne réponse est la proposition B : « $f$ est strictement croissante sur $\mathbb{R}$. ».`,
    r`**Étape 1 — Dériver.**
$$f'(x)=2\,\mathrm{e}^{2x}-2\times 4\,\mathrm{e}^{4x}=2\,\mathrm{e}^{2x}-8\,\mathrm{e}^{4x}.$$

**Étape 2 — Factoriser par $\mathrm{e}^{2x}$.**
$$f'(x)=2\,\mathrm{e}^{2x}\left(1-4\,\mathrm{e}^{2x}\right).$$

**Étape 3 — Étudier le signe.**
Comme $2\,\mathrm{e}^{2x}>0$, le signe de $f'(x)$ est celui de $1-4\,\mathrm{e}^{2x}$. Or
$$1-4\,\mathrm{e}^{2x}>0\iff \mathrm{e}^{2x}<\frac{1}{4}\iff 2x<-\ln 4\iff x<-\ln 2.$$
La dérivée $f'$ est donc positive sur $]-\infty\,;\,-\ln 2[$, négative sur $]-\ln 2\,;\,+\infty[$ : $f$ admet un maximum en $x=-\ln 2$.

**Étape 4 — Calculer ce maximum.**
En $x=-\ln 2$, $\mathrm{e}^{2x}=\mathrm{e}^{-2\ln 2}=\dfrac{1}{4}$ et $\mathrm{e}^{4x}=\left(\mathrm{e}^{2x}\right)^{2}=\dfrac{1}{16}$. D'où
$$f(-\ln 2)=\frac{1}{4}-2\times\frac{1}{16}=\frac{1}{4}-\frac{1}{8}=\frac{1}{8}=0.125.$$

> **Conclusion.** Le maximum de $f$ vaut $\boxed{0.125}$.`,
    r`**Étape 1 — Dériver la fonction A.**
Pour $u(x)=x+\mathrm{e}^{2x}$, on a $u'(x)=1+2\,\mathrm{e}^{2x}$. Or $2\,\mathrm{e}^{2x}>0$, donc $u'(x)>1>0$ sur $\mathbb{R}$ : A convient.

**Étape 2 — Dériver les fonctions B et C.**
Pour $v(x)=\mathrm{e}^{3x}$, $v'(x)=3\,\mathrm{e}^{3x}>0$ sur $\mathbb{R}$ : B convient. Pour $w(x)=x-\mathrm{e}^{-x}$, $w'(x)=1-\left(-\mathrm{e}^{-x}\right)=1+\mathrm{e}^{-x}>0$ sur $\mathbb{R}$ : C convient.

**Étape 3 — Étudier la fonction D.**
Pour $t(x)=\mathrm{e}^{2x}-x$, on a $t'(x)=2\,\mathrm{e}^{2x}-1$. En $x=-1$, $t'(-1)=2\,\mathrm{e}^{-2}-1<0$ car $\mathrm{e}^{-2}<\frac{1}{2}$. Ainsi $t'$ n'est pas strictement positive sur $\mathbb{R}$ : D est exclue.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $x\mapsto x+\mathrm{e}^{2x}$ », la proposition B : « $x\mapsto \mathrm{e}^{3x}$ » et la proposition C : « $x\mapsto x-\mathrm{e}^{-x}$ ».`,
    r`**Étape 1 — Dériver.**
Ici $u(x)=x^{2}-3$ et $v(x)=\mathrm{e}^{x}$ donnent $u'(x)=2x$, $v'(x)=\mathrm{e}^{x}$, donc
$$f'(x)=2x\,\mathrm{e}^{x}+(x^{2}-3)\,\mathrm{e}^{x}=(x^{2}+2x-3)\,\mathrm{e}^{x}.$$

**Étape 2 — Factoriser.**
Or $x^{2}+2x-3=(x-1)(x+3)$, donc
$$f'(x)=(x-1)(x+3)\,\mathrm{e}^{x}.$$

**Étape 3 — Étudier le signe.**
Comme $\mathrm{e}^{x}>0$, $f'(x)$ a le signe de $(x-1)(x+3)$, positif hors des racines $-3$ et $1$, négatif entre elles. Ainsi $f$ est croissante sur $]-\infty\,;\,-3]$, décroissante sur $[-3\,;\,1]$ et croissante sur $[1\,;\,+\infty[$.

**Étape 4 — Choisir la proposition.**
Seule A convient : B inverse les variations, C oublie la racine $-3$, D suppose $f'\ge 0$ partout, or $f'(0)=-3$.

> **Conclusion.** La bonne réponse est la proposition A : « $f$ est croissante sur $]-\infty\,;\,-3]$, décroissante sur $[-3\,;\,1]$ et croissante sur $[1\,;\,+\infty[$. ».`,
    r`**Étape 1 — Dériver.**
On pose $u(x)=\mathrm{e}^{x}$ et $v(x)=\mathrm{e}^{2x}+1$, d'où $u'(x)=\mathrm{e}^{x}$ et $v'(x)=2\,\mathrm{e}^{2x}$. Alors
$$f'(x)=\frac{\mathrm{e}^{x}(\mathrm{e}^{2x}+1)-\mathrm{e}^{x}\times 2\,\mathrm{e}^{2x}}{(\mathrm{e}^{2x}+1)^{2}}.$$

**Étape 2 — Simplifier.**
En développant, le numérateur vaut $\mathrm{e}^{x}(1-\mathrm{e}^{2x})$, d'où
$$f'(x)=\frac{\mathrm{e}^{x}(1-\mathrm{e}^{2x})}{(\mathrm{e}^{2x}+1)^{2}}.$$

**Étape 3 — Étudier le signe.**
Le dénominateur et $\mathrm{e}^{x}$ sont strictement positifs ; $f'(x)$ a donc le signe de $1-\mathrm{e}^{2x}$, positif pour $x<0$, négatif pour $x>0$. Ainsi $f$ est croissante sur $]-\infty\,;\,0]$, décroissante sur $[0\,;\,+\infty[$.

**Étape 4 — Maximum.**
Il est atteint en $x=0$ :
$$f(0)=\frac{\mathrm{e}^{0}}{\mathrm{e}^{0}+1}=\frac{1}{2}=0.5.$$

> **Conclusion.** Le maximum de $f$ vaut $\boxed{0.5}$.`,
    r`**Étape 1 — Dériver et factoriser.**
$$f_a'(x)=2\,\mathrm{e}^{2x}-a\,\mathrm{e}^{x}=\mathrm{e}^{x}\left(2\,\mathrm{e}^{x}-a\right).$$

**Étape 2 — Étudier le signe.**
Comme $\mathrm{e}^{x}>0$, $f_a'(x)$ a le signe de $2\,\mathrm{e}^{x}-a$. Avec $a>0$,
$$2\,\mathrm{e}^{x}-a<0\iff \mathrm{e}^{x}<\frac{a}{2}\iff x<\ln\frac{a}{2}.$$
La fonction $f_a$ est donc décroissante sur $]-\infty\,;\,\ln\frac{a}{2}]$ et croissante sur $[\ln\frac{a}{2}\,;\,+\infty[$ : son minimum est atteint en $x=\ln\frac{a}{2}$.

**Étape 3 — Exprimer le minimum en fonction de $a$.**
En ce point, $\mathrm{e}^{x}=\dfrac{a}{2}$ et $\mathrm{e}^{2x}=\dfrac{a^{2}}{4}$, donc
$$m(a)=\frac{a^{2}}{4}-a\times\frac{a}{2}=-\frac{a^{2}}{4}.$$

**Étape 4 — Résoudre $m(a)=-9$.**
$$-\frac{a^{2}}{4}=-9\iff a^{2}=36\iff a=6\ \text{ou}\ a=-6.$$
Comme $a>0$, on retient $a=6$.

> **Conclusion.** La valeur cherchée est $a=\boxed{6}$.`,
    r`**Étape 1 — Poser $u$ et $v$.**
On a $u(x)=\mathrm{e}^{x}$ et $v(x)=\mathrm{e}^{x}-1$, donc $u'(x)=\mathrm{e}^{x}$ et $v'(x)=\mathrm{e}^{x}$.

**Étape 2 — Appliquer la règle du quotient.**
Pour $x\neq 0$,
$$f'(x)=\frac{u'(x)v(x)-u(x)v'(x)}{v(x)^{2}}=\frac{\mathrm{e}^{x}\left(\mathrm{e}^{x}-1\right)-\mathrm{e}^{x}\times \mathrm{e}^{x}}{\left(\mathrm{e}^{x}-1\right)^{2}}.$$

**Étape 3 — Simplifier.**
Au numérateur, $\mathrm{e}^{x}(\mathrm{e}^{x}-1)-\mathrm{e}^{2x}=\mathrm{e}^{2x}-\mathrm{e}^{x}-\mathrm{e}^{2x}=-\mathrm{e}^{x}$. Ainsi
$$f'(x)=\frac{-\mathrm{e}^{x}}{\left(\mathrm{e}^{x}-1\right)^{2}}=-\frac{\mathrm{e}^{x}}{\left(\mathrm{e}^{x}-1\right)^{2}}.$$
On remarque que $f'(x)<0$ pour tout $x\neq 0$ : $f$ est strictement décroissante sur $]-\infty\,;\,0[$ et sur $]0\,;\,+\infty[$.

> **Conclusion.** La dérivée est $\boxed{-\mathrm{e}^{x}/(\mathrm{e}^{x}-1)^{2}}$.`,
    r`**Étape 1 — Dériver.**
La dérivée de $2x\,\mathrm{e}^{x}$ est $2\,\mathrm{e}^{x}+2x\,\mathrm{e}^{x}$, donc
$$f'(x)=2\,\mathrm{e}^{2x}-2\,\mathrm{e}^{x}-2x\,\mathrm{e}^{x}=2\,\mathrm{e}^{x}\left(\mathrm{e}^{x}-1-x\right).$$

**Étape 2 — Signe de $g(x)=\mathrm{e}^{x}-1-x$.**
On a $g'(x)=\mathrm{e}^{x}-1$, négatif pour $x<0$, positif pour $x>0$. Donc $g$ décroît sur $]-\infty\,;\,0]$, croît sur $[0\,;\,+\infty[$ et son minimum vaut $g(0)=0$.

**Étape 3 — Conclure sur $f$.**
Donc $g\ge 0$ partout, avec égalité seulement en $0$. Comme $2\,\mathrm{e}^{x}>0$, $f'(x)\ge 0$ sur $\mathbb{R}$ et $f'$ ne s'annule qu'en $0$ : $f$ est strictement croissante sur $\mathbb{R}$.

**Étape 4 — Éliminer les autres propositions.**
B, C et D supposent $f'<0$ sur un intervalle, ce qui est exclu.

> **Conclusion.** La bonne réponse est la proposition A : « $f$ est strictement croissante sur $\mathbb{R}$. ».`,
    r`**Étape 1 — Calculer la dérivée.**
$$f'(x)=2\,\mathrm{e}^{2x}-\mathrm{e}^{x}-\mathrm{e}^{-x}.$$

**Étape 2 — Factoriser en multipliant par $\mathrm{e}^{x}$.**
Comme $\mathrm{e}^{x}>0$, $f'(x)$ a le même signe que $\mathrm{e}^{x}f'(x)=2\,\mathrm{e}^{3x}-\mathrm{e}^{2x}-1$. En posant $t=\mathrm{e}^{x}>0$ :
$$2t^{3}-t^{2}-1=(t-1)(2t^{2}+t+1).$$

**Étape 3 — Étudier le signe.**
Le trinôme $2t^{2}+t+1$ a pour discriminant $\Delta=1-8=-7<0$ et pour coefficient dominant $2>0$ : il est strictement positif pour tout réel $t$. Donc $\mathrm{e}^{x}f'(x)$ a le signe de $t-1=\mathrm{e}^{x}-1$, c'est-à-dire celui de $x$.

**Étape 4 — Calculer le minimum.**
Ainsi $f$ décroît sur $]-\infty\,;\,0]$, croît sur $[0\,;\,+\infty[$ et son minimum vaut
$$f(0)=\mathrm{e}^{0}-\mathrm{e}^{0}+\mathrm{e}^{0}=1-1+1=1.$$

> **Conclusion.** Le minimum de $f$ vaut $\boxed{1}$.`,
    r`**Étape 1 — Dériver le produit.**
On a $u(x)=(x+1)^{2}$, $u'(x)=2(x+1)$, $v(x)=\mathrm{e}^{x}$, $v'(x)=\mathrm{e}^{x}$, donc
$$f'(x)=2(x+1)\mathrm{e}^{x}+(x+1)^{2}\mathrm{e}^{x}=(x+1)(x+3)\mathrm{e}^{x}.$$
A est vraie ; D oublie la dérivée de $(x+1)^{2}$ et est fausse.

**Étape 2 — Signe et variations.**
Comme $\mathrm{e}^{x}>0$, $f'(x)$ a le signe de $(x+1)(x+3)$, positif hors des racines $-3$ et $-1$, négatif entre elles. Ainsi $f$ est croissante sur $]-\infty\,;\,-3]$, décroissante sur $[-3\,;\,-1]$, croissante sur $[-1\,;\,+\infty[$ : B est fausse.

**Étape 3 — Identifier l'extremum.**
En $-3$, $f'$ passe du $+$ au $-$ : $f$ admet un maximum local en $-3$, égal à $4\,\mathrm{e}^{-3}$, donc C est vraie.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $f'(x)=(x+1)(x+3)\mathrm{e}^{x}$ pour tout réel $x$. » et la proposition C : « $f$ admet un maximum local en $x=-3$. ».`,
    r`**Étape 1 — Dériver le produit.**
On pose $u(x)=x^{2}-2x+2$, donc $u'(x)=2x-2$, et $v(x)=\mathrm{e}^{-x}$, donc $v'(x)=-\mathrm{e}^{-x}$. Ainsi
$$f'(x)=(2x-2)\mathrm{e}^{-x}-(x^{2}-2x+2)\mathrm{e}^{-x}.$$

**Étape 2 — Factoriser et reconnaître un carré.**
$$f'(x)=\mathrm{e}^{-x}\left(2x-2-x^{2}+2x-2\right)=\mathrm{e}^{-x}\left(-x^{2}+4x-4\right)=-(x-2)^{2}\mathrm{e}^{-x}.$$

**Étape 3 — Justifier la stricte décroissance.**
Pour tout réel $x$, $\mathrm{e}^{-x}>0$ et $(x-2)^{2}\ge 0$, donc $f'(x)\le 0$. La dérivée ne s'annule qu'en $x=2$, un point isolé, sans changer de signe : $f$ est strictement décroissante sur $\mathbb{R}$.

**Étape 4 — Résoudre $f(x)=2$.**
On remarque que $f(0)=(0-0+2)\mathrm{e}^{0}=2$. Comme $f$ est strictement décroissante, l'équation $f(x)=2$ admet une unique solution : $x=0$.

> **Conclusion.** L'unique solution de l'équation est $\boxed{0}$.`,
  ],
  "tle-exponentielle-p6-s0": [
    r`**Étape 1 — Utiliser la stricte croissance de l'exponentielle.**
La fonction $\exp$ est strictement croissante sur $\mathbb{R}$ : elle est donc injective, ce qui signifie que deux exponentielles égales ont nécessairement le même exposant.
**Étape 2 — Écrire l'équivalence.**
Pour tous réels $A$ et $B$, on a $e^A=e^B$ si et seulement si $A=B$. On peut aussi le voir par la fonction réciproque $\ln$ : en appliquant $\ln$ aux deux membres, on obtient $A=B$.
**Étape 3 — Choisir.**
La proposition A est correcte. B, C et D proposent des relations entre $A$ et $B$ qui ne traduisent pas l'égalité des exponentielles.

> **Conclusion.** La bonne réponse est la proposition A : « $A=B$ ».`,
    r`**Étape 1 — Rappeler la croissance de $\exp$.**
La fonction exponentielle est strictement croissante sur $\mathbb{R}$ : pour tous réels $A$ et $B$, l'ordre des exposants est conservé par l'exponentielle.
**Étape 2 — Écrire l'équivalence.**
Ainsi $e^A<e^B$ équivaut à $A<B$. Les inégalités larges se transforment de la même façon : $e^A\le e^B$ équivaut à $A\le B$.
**Étape 3 — Choisir.**
La proposition B est correcte. A inverse l'ordre, C affaiblit l'inégalité stricte et D impose l'égalité.

> **Conclusion.** La bonne réponse est la proposition B : « $A<B$ ».`,
    r`**Étape 1 — Écrire l'équation.**
On résout $e^x=e^3$. La fonction exponentielle étant strictement croissante, deux exponentielles sont égales si et seulement si leurs exposants sont égaux.
**Étape 2 — Identifier les exposants.**
Le membre de gauche est $e^x$ et le membre de droite est $e^3$. On obtient donc directement $x=3$.
**Étape 3 — Vérifier et conclure.**
En remplaçant $x$ par $3$, on retrouve bien $e^3=e^3$. La solution est donc $x=3$, et c'est l'unique solution.

> **Conclusion.** La réponse est $\boxed{3}$.`,
    r`**Étape 1 — Connaître le signe de l'exponentielle.**
Pour tout réel $x$, la fonction exponentielle est strictement positive : $e^x>0$. Elle ne peut donc jamais être égale à un nombre négatif.
**Étape 2 — Appliquer à l'équation.**
L'équation $e^x=-2$ demanderait une valeur de $e^x$ égale à $-2$, ce qui est impossible puisque $-2<0$. L'ensemble des solutions est donc vide.
**Étape 3 — Conclure.**
L'équation $e^x=-2$ n'admet aucune solution dans $\mathbb{R}$. L'affirmation proposée est vraie.

> **Conclusion.** La réponse est « vrai ».`,
    r`**Étape 1 — Se ramener à une égalité d'exponentielles.**
On résout $e^x=1$. Or $1=e^0$, donc l'équation s'écrit $e^x=e^0$.
**Étape 2 — Identifier les exposants.**
La stricte croissance de l'exponentielle donne immédiatement $x=0$.
**Étape 3 — Choisir.**
La proposition C est correcte. A et B confondent le résultat avec $1$ ou $e$, et D oublie que $e^0=1$ fournit bien une solution.

> **Conclusion.** La bonne réponse est la proposition C : « $x=0$ ».`,
    r`**Étape 1 — Égaler les exposants.**
On résout $e^{2x-1}=e^3$. Par stricte croissance de l'exponentielle, on obtient l'équation $2x-1=3$.
**Étape 2 — Résoudre l'équation.**
On ajoute $1$ aux deux membres : $2x=4$. Puis on divise par $2$ : $x=2$.
**Étape 3 — Choisir.**
La proposition B est correcte. En remplaçant $x$ par $2$, on vérifie $2\times2-1=3$, donc $e^{2x-1}=e^3$.

> **Conclusion.** La bonne réponse est la proposition B : « $x=2$ ».`,
    r`**Étape 1 — Comparer les exposants.**
L'équation $e^x=e^{-4}$ est de la forme $e^A=e^B$ avec $A=x$ et $B=-4$. La stricte croissance de l'exponentielle donne $x=-4$.
**Étape 2 — Vérifier la solution.**
En remplaçant $x$ par $-4$, on obtient $e^{-4}=e^{-4}$, ce qui est vrai. La solution trouvée convient.
**Étape 3 — Conclure.**
L'unique solution de l'équation est $x=-4$. Le nombre demandé est donc $-4$, et il n'y a pas d'autre solution.

> **Conclusion.** La réponse est $\boxed{-4}$.`,
    r`**Étape 1 — Isoler l'exponentielle.**
L'inéquation est déjà de la forme $e^A\le B$ avec $A$ réel et $B>0$. On peut appliquer la fonction $\ln$, qui est strictement croissante sur $]0\,;\,+\infty[$.
**Étape 2 — Appliquer le logarithme.**
En appliquant $\ln$ aux deux membres, on obtient $A\le\ln B$. En effet, $\ln(e^A)=A$ et la croissance de $\ln$ conserve le sens de l'inégalité.
**Étape 3 — Choisir.**
La proposition D est correcte. A renverse le sens, B compare directement $A$ à $B$ et C applique l'exponentielle au lieu du logarithme.

> **Conclusion.** La bonne réponse est la proposition D : « $A\le\ln B$ ».`,
    r`**Étape 1 — Rappeler le signe de $e^x$.**
Pour tout réel $x$, on a $e^x>0$. Une exponentielle ne peut donc jamais être nulle, quelle que soit la valeur de $x$.
**Étape 2 — Analyser l'équation proposée.**
L'équation $e^x=0$ est impossible : aucun réel $x$ ne donne $e^x=0$. En particulier, $x=0$ donne $e^0=1$, et non $0$.
**Étape 3 — Conclure.**
L'équation $e^x=0$ n'admet aucune solution. L'affirmation qui lui attribue la solution $x=0$ est donc fausse.

> **Conclusion.** La réponse est « faux ».`,
    r`**Étape 1 — Égaler les exposants.**
On résout $e^{3x}=e^{x+4}$. Par stricte croissance de l'exponentielle, cela équivaut à $3x=x+4$.
**Étape 2 — Résoudre.**
En retranchant $x$ aux deux membres, on obtient $2x=4$, d'où $x=2$.
**Étape 3 — Choisir.**
La proposition C est correcte. On vérifie que pour $x=2$, $3x=6$ et $x+4=6$, donc les deux exponentielles valent $e^6$.

> **Conclusion.** La bonne réponse est la proposition C : « $x=2$ ».`,
    r`**Étape 1 — Traduire en égalité d'exposants.**
L'équation $e^{2x+1}=e^5$ équivaut, par stricte croissance de l'exponentielle, à $2x+1=5$.
**Étape 2 — Isoler $x$.**
On retranche $1$ : $2x=4$. On divise par $2$ : $x=2$.
**Étape 3 — Conclure.**
La solution est $x=2$. En remplaçant, $2x+1=2\times2+1=5$, donc $e^{2x+1}=e^5$ : la solution convient bien. L'ensemble des solutions de l'équation est donc réduit à $\{2\}$.

> **Conclusion.** La réponse est $\boxed{2}$.`,
    r`**Étape 1 — Égaler les exposants.**
On résout $e^{x^2}=e^{2x}$. La stricte croissance de l'exponentielle donne l'équation polynôme $x^2=2x$.
**Étape 2 — Résoudre l'équation du second degré.**
On écrit $x^2-2x=0$, puis $x(x-2)=0$. Le produit de facteurs est nul si et seulement si $x=0$ ou $x=2$.
**Étape 3 — Choisir.**
Les deux solutions conviennent et l'ensemble des solutions est $\{0\,;\,2\}$. La proposition A est correcte. Les autres propositions oublient une solution ou introduisent un signe erroné.

> **Conclusion.** La bonne réponse est la proposition A : « $\{0\,;\,2\}$ ».`,
    r`**Étape 1 — Égaler les exposants.**
L'équation $e^{2x}=e^x$ équivaut à $2x=x$, car l'exponentielle est strictement croissante.
**Étape 2 — Résoudre.**
En retranchant $x$ aux deux membres, on obtient $x=0$.
**Étape 3 — Conclure.**
La solution est $x=0$. On vérifie que $e^{2\times0}=e^0=1$ et $e^0=1$, donc les deux membres sont bien égaux. L'équation $2x=x$ admet en effet $0$ pour seule solution.

> **Conclusion.** La réponse est $\boxed{0}$.`,
    r`**Étape 1 — Utiliser la croissance de l'exponentielle.**
On résout $e^x\le1$. Comme $1=e^0$, l'inéquation devient $e^x\le e^0$.
**Étape 2 — Comparer les exposants.**
La fonction exponentielle est strictement croissante : $e^x\le e^0$ équivaut à $x\le0$.
**Étape 3 — Conclure.**
L'ensemble des solutions est $]-\infty\,;\,0]$. La borne demandée est donc le nombre $0$. On peut vérifier que $e^0=1$ et que $e^x\le1$ dès que $x\le0$.

> **Conclusion.** La réponse est « 0 ».`,
    r`**Étape 1 — Vérifier A et B.**
A : la stricte croissance de l'exponentielle donne $e^A=e^B$ si et seulement si $A=B$. A est vraie. B : elle donne aussi $e^A<e^B$ si et seulement si $A<B$. B est vraie.
**Étape 2 — Vérifier C et réfuter D.**
C : pour tout réel $x$, $e^x>0$, donc $e^x=-2$ n'a aucune solution. C est vraie. D : l'exponentielle est strictement positive sur $\mathbb{R}$, donc l'inégalité $e^x\le0$ est fausse pour tout $x$. D est fausse.
**Étape 3 — Conclure.**
Les affirmations vraies sont A, B et C.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Pour tous réels $A$ et $B$, $e^A=e^B$ équivaut à $A=B$. », la proposition B : « Pour tous réels $A$ et $B$, $e^A<e^B$ équivaut à $A<B$. » et la proposition C : « L'équation $e^x=-2$ n'a aucune solution dans $\mathbb{R}$. ».`,
    r`**Étape 1 — Égaler les exposants.**
L'inéquation $e^{2x}\le e^{x+3}$ équivaut, par stricte croissance de l'exponentielle, à $2x\le x+3$.
**Étape 2 — Résoudre l'inéquation.**
En retranchant $x$ aux deux membres, on obtient $x\le3$. L'ensemble des solutions est donc $]-\infty\,;\,3]$.
**Étape 3 — Choisir.**
La proposition A est correcte. B renverse le sens de l'inégalité, C et D utilisent la borne $-3$ au lieu de $3$.

> **Conclusion.** La bonne réponse est la proposition A : « $x\le3$ ».`,
    r`**Étape 1 — Égaler les exposants.**
On résout $e^{x+1}=e^{2x-3}$. La stricte croissance de l'exponentielle donne $x+1=2x-3$.
**Étape 2 — Résoudre.**
En retranchant $x$ aux deux membres, on obtient $1=x-3$. En ajoutant $3$, on trouve $x=4$.
**Étape 3 — Conclure.**
La solution est $4$. On vérifie que $x+1=5$ et $2x-3=2\times4-3=5$, donc les deux membres valent $e^5$. L'équation $x+1=2x-3$ équivaut bien à $x=4$.

> **Conclusion.** La réponse est $\boxed{4}$.`,
    r`**Étape 1 — Vérifier A et B.**
A : $e^x>1$ équivaut à $e^x>e^0$, donc à $x>0$ par stricte croissance de l'exponentielle. A est vraie. B : $e^x\le e^2$ équivaut à $x\le2$. B est vraie.
**Étape 2 — Vérifier C et réfuter D.**
C : $e^{2x}<e^4$ équivaut à $2x<4$, soit $x<2$. C est vraie. D : pour tout réel $x$, $e^x>0$, donc $e^x=0$ n'a pas de solution ; en particulier $x=0$ ne convient pas car $e^0=1$. D est fausse.
**Étape 3 — Conclure.**
Les affirmations vraies sont A, B et C.

> **Conclusion.** Les bonnes réponses sont la proposition A : « L'inéquation $e^x>1$ a pour solutions $x>0$. », la proposition B : « L'inéquation $e^x\le e^2$ a pour solutions $x\le2$. » et la proposition C : « L'inéquation $e^{2x}<e^4$ a pour solutions $x<2$. ».`,
    r`**Étape 1 — Comparer les exposants.**
L'équation $e^x=e^{-2}$ est de la forme $e^A=e^B$ avec $A=x$ et $B=-2$. La stricte croissance de l'exponentielle donne immédiatement $x=-2$.
**Étape 2 — Vérifier.**
En remplaçant $x$ par $-2$, on obtient $e^{-2}=e^{-2}$ : la solution convient. Elle est unique car l'exponentielle est strictement croissante.
**Étape 3 — Conclure.**
La solution de l'équation est $-2$. Le nombre demandé est donc $-2$.

> **Conclusion.** La réponse est $\boxed{-2}$.`,
    r`**Étape 1 — Vérifier A, B et C.**
A : la fonction exponentielle est strictement croissante sur $\mathbb{R}$. A est vraie. B : pour tous réels $A$ et $B$, $e^A\ge e^B$ équivaut à $A\ge B$, car la croissance conserve l'ordre. B est vraie. C : pour $B>0$, l'inéquation $e^A\le B$ équivaut à $A\le\ln B$ en appliquant le logarithme, strictement croissant. C est vraie.
**Étape 2 — Réfuter D.**
D : le logarithme n'est défini que sur $]0\,;\,+\infty[$ ; $\ln(-2)$ n'existe pas. De plus $e^x>0$, donc $e^x=-2$ n'a aucune solution. D est fausse.
**Étape 3 — Conclure.**
Les affirmations vraies sont A, B et C.

> **Conclusion.** Les bonnes réponses sont la proposition A : « La fonction $\exp$ est strictement croissante sur $\mathbb{R}$. », la proposition B : « Pour tous réels $A$ et $B$, $e^A\ge e^B$ équivaut à $A\ge B$. » et la proposition C : « Pour $B>0$, $e^A\le B$ équivaut à $A\le\ln B$. ».`,
  ],
  "tle-exponentielle-p6-s1": [
    r`**Étape 1 — Poser $X=e^x$.**
Dans l'équation $e^{2x}-3e^x+2=0$, on pose $X=e^x$. Comme $e^{2x}=(e^x)^2$, on a $e^{2x}=X^2$ et $e^x=X$.
**Étape 2 — Remplacer dans l'équation.**
En remplaçant, on obtient $X^2-3X+2=0$. Il ne faut pas oublier que $X$ doit être strictement positif, puisque $X=e^x>0$.
**Étape 3 — Choisir.**
La proposition A est correcte. B oublie le carré, C mélange $X$ et $e^x$ et D transforme l'égalité en inéquation.

> **Conclusion.** La bonne réponse est la proposition A : « $X^2-3X+2=0$ ».`,
    r`**Étape 1 — Rappeler le signe de l'exponentielle.**
Pour tout réel $x$, on a $e^x>0$. Ainsi, lorsque l'on pose $X=e^x$, la nouvelle inconnue $X$ ne peut prendre que des valeurs strictement positives.
**Étape 2 — En déduire la condition.**
Il faut donc imposer $X>0$. Les valeurs $X\le0$ sont à rejeter, même si elles sont solutions de l'équation polynôme obtenue après substitution.
**Étape 3 — Choisir.**
La proposition C est correcte. A oublie la positivité, B restreint à tort à $X\ge1$ et D impose un signe négatif impossible.

> **Conclusion.** La bonne réponse est la proposition C : « $X>0$ ».`,
    r`**Étape 1 — Utiliser la définition de $X$.**
On a posé $X=e^x$. Il suffit donc de remplacer $x$ par $0$ dans cette égalité.
**Étape 2 — Calculer.**
On obtient $X=e^0$. Or $e^0=1$, donc $X=1$.
**Étape 3 — Conclure.**
Lorsque $x=0$, la variable $X$ vaut $1$. Cette valeur est bien strictement positive, ce qui est cohérent avec la condition $X>0$. On peut vérifier directement que $X=e^0=1$ et que $1>0$ : le changement de variable est donc parfaitement défini en $x=0$.

> **Conclusion.** La réponse est $\boxed{1}$.`,
    r`**Étape 1 — Justifier la condition.**
Lorsque l'on pose $X=e^x$, la variable $X$ est une exponentielle. Pour tout réel $x$, $e^x>0$, donc toute solution doit vérifier $X>0$.
**Étape 2 — Expliquer le rejet des autres racines.**
Si l'équation en $X$ donne une racine nulle ou négative, elle ne peut pas correspondre à $e^x$, car $e^x$ est toujours strictement positif. Ces racines doivent donc être écartées.
**Étape 3 — Conclure.**
On garde seulement les solutions $X>0$, puis on résout $e^x=X$ par $x=\ln X$. L'affirmation est vraie.

> **Conclusion.** La réponse est « vrai ».`,
    r`**Étape 1 — Résoudre l'équation en $X$.**
On pose $X=e^x>0$. L'équation devient $X^2-3X+2=0$. Son discriminant est $\Delta=9-8=1$, et ses racines sont $X=\frac{3-1}{2}=1$ et $X=\frac{3+1}{2}=2$.
**Étape 2 — Revenir à $x$.**
Les deux racines sont positives. Pour $X=1$, $e^x=1$ donne $x=0$. Pour $X=2$, $e^x=2$ donne $x=\ln2$.
**Étape 3 — Choisir.**
L'ensemble des solutions est $\{0\,;\,\ln2\}$. La proposition A est correcte ; C donne les valeurs de $X$ et non celles de $x$.

> **Conclusion.** La bonne réponse est la proposition A : « $\{0\,;\,\ln2\}$ ».`,
    r`**Étape 1 — Poser $X=e^x$.**
Dans $e^{2x}-e^x=0$, on pose $X=e^x>0$. L'équation devient $X^2-X=0$.
**Étape 2 — Factoriser et résoudre.**
On factorise : $X(X-1)=0$, donc $X=0$ ou $X=1$. La racine $X=0$ est rejetée car $X=e^x>0$. Il reste $X=1$.
**Étape 3 — Revenir à $x$.**
L'équation $e^x=1$ donne $x=0$, donc l'ensemble des solutions est $\{0\}$. La proposition B est correcte.

> **Conclusion.** La bonne réponse est la proposition B : « $\{0\}$ ».`,
    r`**Étape 1 — Résoudre l'équation du second degré.**
Pour $X^2-5X+6=0$, on calcule le discriminant $\Delta=25-24=1$. Les racines sont $X=\frac{5-1}{2}=2$ et $X=\frac{5+1}{2}=3$.
**Étape 2 — Compter les racines positives.**
Les deux racines $2$ et $3$ sont strictement positives. Elles sont distinctes et conviennent donc toutes les deux.
**Étape 3 — Conclure.**
L'équation admet deux solutions réelles $X>0$. Le nombre demandé est donc $2$.

> **Conclusion.** La réponse est $\boxed{2}$.`,
    r`**Étape 1 — Poser $X=e^x>0$.**
L'équation $e^{2x}-e^x-2=0$ devient $X^2-X-2=0$.
**Étape 2 — Factoriser.**
On remarque que $X^2-X-2=(X-2)(X+1)$. Les solutions de l'équation en $X$ sont donc $X=2$ et $X=-1$.
**Étape 3 — Revenir à $x$ et choisir.**
La racine $X=-1$ est rejetée car $X>0$. Il reste $X=2$, ce qui donne $e^x=2$, soit $x=\ln2$. La proposition C est correcte.

> **Conclusion.** La bonne réponse est la proposition C : « $\ln2$ ».`,
    r`**Étape 1 — Résoudre en $X$.**
On pose $X=e^x>0$. L'équation $e^{2x}-e^x-2=0$ devient $X^2-X-2=0$, qui se factorise en $(X-2)(X+1)=0$.
**Étape 2 — Sélectionner la racine positive.**
Les solutions en $X$ sont $2$ et $-1$. Comme $X=e^x>0$, seule la valeur $X=2$ est acceptable.
**Étape 3 — Revenir à $x$ et conclure.**
On résout $e^x=2$, ce qui donne $x=\ln2$. L'unique solution de l'équation est donc $x=\ln2$.

> **Conclusion.** La réponse est « ln2 », c'est-à-dire $x=\ln 2$.`,
    r`**Étape 1 — Poser $X=e^x>0$.**
L'équation $e^{2x}+e^x-2=0$ devient $X^2+X-2=0$.
**Étape 2 — Factoriser.**
On a $X^2+X-2=(X-1)(X+2)$. Les solutions en $X$ sont $X=1$ et $X=-2$. La racine $-2$ est rejetée car $X>0$.
**Étape 3 — Revenir à $x$ et choisir.**
Il reste $X=1$, donc $e^x=1$, d'où $x=0$. La proposition A est correcte. La racine $X=-2$ aurait conduit à $x=\ln(-2)$, qui n'existe pas : elle est bien écartée.

> **Conclusion.** La bonne réponse est la proposition A : « $x=0$ ».`,
    r`**Étape 1 — Identifier la variable $X$.**
On a posé $X=e^x$. Pour $x=\ln5$, on remplace directement dans cette égalité.
**Étape 2 — Simplifier l'exponentielle du logarithme.**
On obtient $X=e^{\ln5}$. Or, pour tout réel $y>0$, on a $e^{\ln y}=y$. Ainsi $e^{\ln5}=5$.
**Étape 3 — Conclure.**
Lorsque $x=\ln5$, la variable $X$ vaut $5$. Cette valeur est bien positive. On retrouve aussi $e^{\ln5}=5$ par la relation réciproque entre l'exponentielle et le logarithme.

> **Conclusion.** La réponse est $\boxed{5}$.`,
    r`**Étape 1 — Poser $X=e^x>0$.**
L'inéquation $e^{2x}-e^x-2<0$ devient $X^2-X-2<0$, soit $(X-2)(X+1)<0$.
**Étape 2 — Résoudre en $X$.**
Le trinôme est négatif entre ses racines $-1$ et $2$ : $-1<X<2$. En tenant compte de la condition $X>0$, il reste $0<X<2$.
**Étape 3 — Revenir à $x$ et choisir.**
On a donc $0<e^x<2$. Comme l'exponentielle est strictement croissante et que $e^x>0$ est toujours vrai, cela équivaut à $x<\ln2$. La proposition A est correcte.

> **Conclusion.** La bonne réponse est la proposition A : « $x<\ln2$ ».`,
    r`**Étape 1 — Résoudre en $X$.**
On pose $X=e^x>0$. L'équation $e^{2x}-3e^x+2=0$ devient $X^2-3X+2=0$. Ses racines sont $X=1$ et $X=2$.
**Étape 2 — Revenir à $x$.**
Les deux racines sont positives. Pour $X=1$, on obtient $x=0$. Pour $X=2$, on obtient $x=\ln2$.
**Étape 3 — Conclure.**
L'équation admet donc deux solutions réelles distinctes : $0$ et $\ln2$. Le nombre demandé est $2$.

> **Conclusion.** La réponse est $\boxed{2}$.`,
    r`**Étape 1 — Poser $X=e^x>0$.**
L'équation $e^{2x}+e^x+1=0$ devient $X^2+X+1=0$.
**Étape 2 — Étudier le trinôme.**
Son discriminant est $\Delta=1^2-4\times1\times1=-3<0$. Comme le coefficient de $X^2$ est positif, le trinôme $X^2+X+1$ est strictement positif pour tout réel $X$.
**Étape 3 — Conclure.**
Il n'existe aucune valeur de $X$ vérifiant l'équation, donc aucune valeur de $x$. L'équation n'admet aucune solution réelle et l'affirmation est vraie.

> **Conclusion.** La réponse est « vrai ».`,
    r`**Étape 1 — Vérifier A et B.**
A : en posant $X=e^x>0$, l'équation $e^{2x}-3e^x+2=0$ devient $X^2-3X+2=0$. A est vraie. B : les racines de ce trinôme sont $1$ et $2$, ce qui donne $x=0$ et $x=\ln2$. B est vraie.
**Étape 2 — Vérifier C et réfuter D.**
C : $X^2-X-2=(X-2)(X+1)$ ; seule la racine positive $X=2$ convient, d'où $x=\ln2$. C est vraie. D : le trinôme $X^2+X+1$ a pour discriminant $-3<0$ et reste strictement positif, donc l'équation n'a aucune solution réelle. D est fausse.
**Étape 3 — Conclure.**
Les affirmations vraies sont A, B et C.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Pour résoudre $e^{2x}-3e^x+2=0$, on peut poser $X=e^x$ avec $X>0$. », la proposition B : « L'équation $e^{2x}-3e^x+2=0$ a pour solutions $x=0$ et $x=\ln2$. » et la proposition C : « L'équation $e^{2x}-e^x-2=0$ a pour solution $x=\ln2$. ».`,
    r`**Étape 1 — Poser $X=e^x>0$.**
L'inéquation $e^{2x}-4e^x+3\le0$ devient $X^2-4X+3\le0$. Le trinôme se factorise en $(X-1)(X-3)$.
**Étape 2 — Résoudre en $X$.**
Le trinôme est négatif ou nul entre ses racines : $1\le X\le3$. Comme ces valeurs sont positives, la condition $X>0$ est automatiquement vérifiée.
**Étape 3 — Revenir à $x$ et choisir.**
On a $1\le e^x\le3$, ce qui équivaut à $\ln1\le x\le\ln3$, soit $0\le x\le\ln3$. La proposition D est correcte.

> **Conclusion.** La bonne réponse est la proposition D : « $0\le x\le\ln3$ ».`,
    r`**Étape 1 — Identifier les racines.**
Pour $X^2-4X+3=0$, on remarque que $1$ et $3$ sont racines puisque $1-4+3=0$ et $9-12+3=0$.
**Étape 2 — Calculer la somme.**
La somme des deux racines est $1+3=4$. On peut aussi utiliser la relation entre coefficients et racines : la somme vaut $-\frac{b}{a}=-\frac{-4}{1}=4$.
**Étape 3 — Conclure.**
La somme des racines de l'équation est donc $4$. Le nombre demandé est $4$.

> **Conclusion.** La réponse est $\boxed{4}$.`,
    r`**Étape 1 — Vérifier A et B.**
A : en posant $X=e^x>0$, $e^{2x}-e^x-2<0$ devient $(X-2)(X+1)<0$, donc $-1<X<2$, puis $0<X<2$ et $x<\ln2$. A est vraie. B : $X^2-X+1$ a pour discriminant $-3<0$ et pour coefficient dominant $1>0$, donc $e^{2x}-e^x+1>0$ pour tout réel $x$. B est vraie.
**Étape 2 — Vérifier C et réfuter D.**
C : $e^x+e^{-x}-2=(e^{x/2}-e^{-x/2})^2\ge0$, avec égalité si et seulement si $e^{x/2}=e^{-x/2}$, soit $x=0$. C est vraie. D : $e^{2x}-4e^x+3\le0$ donne $1\le e^x\le3$, soit $0\le x\le\ln3$, et non une réunion d'intervalles extérieurs. D est fausse.
**Étape 3 — Conclure.**
Les affirmations vraies sont A, B et C.

> **Conclusion.** Les bonnes réponses sont la proposition A : « L'inéquation $e^{2x}-e^x-2<0$ a pour ensemble de solutions $]-\infty\,;\,\ln2[$. », la proposition B : « Pour tout réel $x$, $e^{2x}-e^x+1>0$. » et la proposition C : « Pour tout réel $x$, $e^x+e^{-x}\ge2$, avec égalité en $x=0$. ».`,
    r`**Étape 1 — Utiliser une identité remarquable.**
On écrit $e^x+e^{-x}-2=(e^{x/2})^2-2e^{x/2}e^{-x/2}+(e^{-x/2})^2$. En observant que $e^{x/2}e^{-x/2}=e^0=1$, cela donne $e^x+e^{-x}-2=(e^{x/2}-e^{-x/2})^2$.
**Étape 2 — Chercher le cas d'égalité.**
Un carré est nul si et seulement si son terme est nul : $e^{x/2}-e^{-x/2}=0$, donc $e^{x/2}=e^{-x/2}$. Par stricte croissance, $\frac{x}{2}=-\frac{x}{2}$, d'où $x=0$.
**Étape 3 — Conclure.**
L'égalité dans $e^x+e^{-x}\ge2$ se produit pour $x=0$. En remplaçant, on obtient bien $1+1=2$.

> **Conclusion.** La réponse est $\boxed{0}$.`,
    r`**Étape 1 — Vérifier A et B.**
A : pour une équation contenant $e^{2x}$ et $e^x$, on pose $X=e^x$, avec la condition indispensable $X>0$. A est vraie. B : une fois les racines $X>0$ trouvées, on résout $e^x=X$ en appliquant $\ln$, ce qui donne $x=\ln X$. B est vraie.
**Étape 2 — Vérifier C et réfuter D.**
C : $e^{2x}-3e^x+2=0$ donne $X^2-3X+2=0$, de racines $1$ et $2$, donc $x=0$ et $x=\ln2$. C est vraie. D : les racines $X\le0$ du trinôme ne donnent pas de solution $x=\ln X$, car $\ln X$ n'est pas défini pour $X\le0$ et $e^x>0$. D est fausse.
**Étape 3 — Conclure.**
Les affirmations vraies sont A, B et C.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Pour une équation contenant $e^{2x}$ et $e^x$, on peut poser $X=e^x$ avec $X>0$. », la proposition B : « Après résolution en $X$, on résout $e^x=X$ par $x=\ln X$ pour les racines $X>0$. » et la proposition C : « L'équation $e^{2x}-3e^x+2=0$ a pour solutions $0$ et $\ln2$. ».`,
  ],
  "tle-exponentielle-p7-s0": [
    r`**Étape 1 — Rappeler la formule du terme général.** Pour une suite géométrique de premier terme $u_0$ et de raison $q$, on a $u_n=u_0\,q^n$ pour tout entier naturel $n$.

**Étape 2 — Appliquer avec $n=3$.** Ici $u_0=3$ et $q=2$, donc $u_3=3\times 2^3=3\times 8$.

**Étape 3 — Calculer.** On obtient $u_3=24$. On peut vérifier de proche en proche : $u_1=6$, $u_2=12$, $u_3=24$.

> **Conclusion.** La valeur cherchée est $\boxed{24}$.`,
    r`**Étape 1 — Reconnaître la définition.** Une suite $(u_n)$ est géométrique de raison $q$ lorsque l'on passe d'un terme au suivant en multipliant par $q$ : $u_{n+1}=q\,u_n$.

**Étape 2 — En déduire le terme général.** En partant de $u_0$, on a $u_1=q\,u_0$, $u_2=q^2u_0$, et plus généralement $u_n=u_0\,q^n$ pour tout $n\in\mathbb{N}$ : c'est la proposition A.

**Étape 3 — Écarter les autres.** $u_0+nq$ correspond à une suite arithmétique de raison $q$. La proposition C donne $u_0^nq$, qui ne coïncide pas avec $u_0q^n$ en général, et $nq$ ne dépend pas de $u_0$.

> **Conclusion.** La bonne réponse est la proposition A : « $u_n=u_0\,q^n$ ».`,
    r`**Étape 1 — Utiliser la définition du logarithme.** Pour $q>0$, on a $\mathrm{e}^{\ln q}=q$ par définition de la fonction logarithme népérien.

**Étape 2 — Élever à la puissance $n$.** En utilisant la propriété $\left(\mathrm{e}^a\right)^n=\mathrm{e}^{na}$ pour $a=\ln q$, on obtient $q^n=\left(\mathrm{e}^{\ln q}\right)^n=\mathrm{e}^{n\ln q}$.

**Étape 3 — Conclure.** En multipliant par $u_0$, il vient $u_n=u_0\,q^n=u_0\,\mathrm{e}^{n\ln q}$ pour tout entier naturel $n$. L'affirmation est vraie.

> **Conclusion.** La réponse est « vrai » : pour $q>0$, $u_n=u_0\,q^n=u_0\,\mathrm{e}^{n\ln q}$.`,
    r`**Étape 1 — Valider A et B.** Pour $u_n=2\times 3^n$, le quotient $\frac{u_{n+1}}{u_n}=\frac{2\times 3^{n+1}}{2\times 3^n}=3$ est constant : la suite est géométrique de raison $3$ et de premier terme $u_0=2$. A est vraie. Pour $u_n=5^n$, $\frac{u_{n+1}}{u_n}=5$ : la suite est géométrique de raison $5$ et $u_0=1$. B est vraie.

**Étape 2 — Réfuter C.** Pour $u_n=n^2$, le quotient $\frac{u_{n+1}}{u_n}=\frac{(n+1)^2}{n^2}$ dépend de $n$ (par exemple $4$ pour $n=1$ et $\frac{9}{4}$ pour $n=2$). La suite n'est pas géométrique. C est fausse.

**Étape 3 — Valider D.** Pour $u_n=6^n$, $\frac{u_{n+1}}{u_n}=6$ : la suite est géométrique de raison $6$ et $u_0=1$. D est vraie.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $u_n=2\times 3^n$ », la proposition B : « $u_n=5^n$ » et la proposition D : « $u_n=6^n$ ».`,
    r`**Étape 1 — Identifier le premier terme et la raison.** La suite définie par $u_n=2\times\left(\frac{1}{2}\right)^n$ est géométrique de premier terme $u_0=2$ et de raison $q=\frac{1}{2}$.

**Étape 2 — Appliquer la formule.** On a $u_2=u_0\,q^2=2\times\left(\frac{1}{2}\right)^2=2\times\frac{1}{4}$.

**Étape 3 — Calculer.** On obtient $u_2=\frac{2}{4}=\frac{1}{2}=0{,}5$. On vérifie : $u_1=1$ et $u_2=0{,}5$.

> **Conclusion.** La valeur cherchée est $\boxed{0{,}5}$.`,
    r`**Étape 1 — Écrire avec le logarithme.** Comme $q>0$, on a $u_n=u_0\,q^n=u_0\,\mathrm{e}^{n\ln q}$. Or $0<q<1$ entraîne $\ln q<0$.

**Étape 2 — Étudier la limite.** Le réel $\ln q$ est strictement négatif, donc $n\ln q\to-\infty$ quand $n\to+\infty$. Par composition, $\mathrm{e}^{n\ln q}\to 0$ car $\lim_{X\to-\infty}\mathrm{e}^X=0$.

**Étape 3 — Conclure.** En multipliant par le réel fixe $u_0$, on obtient $u_n\to 0$. C'est la proposition B.

> **Conclusion.** La bonne réponse est la proposition B : « $0$ ».`,
    r`**Étape 1 — Identifier les paramètres.** La suite $u_n=3\times\left(\frac{1}{2}\right)^n$ est géométrique de premier terme $u_0=3$ et de raison $q=\frac{1}{2}$.

**Étape 2 — Appliquer la formule du terme général.** On a $u_3=u_0\,q^3=3\times\left(\frac{1}{2}\right)^3=3\times\frac{1}{8}$.

**Étape 3 — Calculer.** On obtient $u_3=\frac{3}{8}=0{,}375$. On vérifie : $u_1=1{,}5$, $u_2=0{,}75$, $u_3=0{,}375$.

> **Conclusion.** La valeur cherchée est $\boxed{0{,}375}$.`,
    r`**Étape 1 — Écrire le terme général.** On a $u_n=u_0\,q^n=u_0\,\mathrm{e}^{n\ln q}$. Si $q>1$, alors $\ln q>0$, donc $n\ln q\to+\infty$ et $\mathrm{e}^{n\ln q}\to+\infty$.

**Étape 2 — Tenir compte du signe de $u_0$.** Ici $u_0<0$. Le produit d'un nombre strictement négatif par une quantité qui tend vers $+\infty$ tend vers $-\infty$. Ainsi $u_n\to-\infty$.

**Étape 3 — Donner un contre-exemple.** Avec $u_0=-1$ et $q=2$, on a $u_n=-2^n$, qui tend bien vers $-\infty$ et non vers $+\infty$. L'affirmation est fausse.

> **Conclusion.** La réponse est « faux » : si $q>1$ et $u_0<0$, alors $u_n\to-\infty$.`,
    r`**Étape 1 — Valider A et B.** Si $q>1$, la fonction $\ln$ étant strictement croissante, $\ln q>\ln 1=0$ : A est vraie. Alors $n\ln q\to+\infty$ et $u_n=u_0\,\mathrm{e}^{n\ln q}\to+\infty$ car $u_0>0$ : B est vraie.

**Étape 2 — Valider C.** Si $0<q<1$, alors $\ln q<\ln 1=0$, donc $n\ln q\to-\infty$ et $\mathrm{e}^{n\ln q}\to 0$. Ainsi $u_n=u_0\,\mathrm{e}^{n\ln q}\to 0$ : C est vraie.

**Étape 3 — Réfuter D.** Si $q>1$ et $u_0>0$, $u_n$ tend vers $+\infty$ et non vers $0$ : D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Si $q>1$, alors $\ln q>0$. », la proposition B : « Si $q>1$, alors $u_n\to+\infty$. » et la proposition C : « Si $0<q<1$, alors $\ln q<0$ et $u_n\to 0$. ».`,
    r`**Étape 1 — Identifier la raison.** La suite $u_n=5\times\left(\frac{1}{2}\right)^n$ est géométrique de premier terme $u_0=5$ et de raison $q=\frac{1}{2}$, qui vérifie $0<q<1$.

**Étape 2 — Écrire avec le logarithme.** On a $u_n=5\,\mathrm{e}^{n\ln(1/2)}$. Comme $\ln\frac{1}{2}=-\ln 2<0$, on a $n\ln\frac{1}{2}\to-\infty$.

**Étape 3 — Conclure.** Par composition, $\mathrm{e}^{n\ln(1/2)}\to 0$, donc $u_n=5\,\mathrm{e}^{n\ln(1/2)}\to 0$. La limite cherchée est $0$.

> **Conclusion.** La limite cherchée est $\boxed{0}$.`,
    r`**Étape 1 — Écrire avec le logarithme.** Pour $q>1$, on a $q=\mathrm{e}^{\ln q}$ avec $\ln q>0$, donc $u_n=u_0\,q^n=u_0\,\mathrm{e}^{n\ln q}$.

**Étape 2 — Étudier l'exposant.** Comme $\ln q>0$, on a $n\ln q\to+\infty$ quand $n\to+\infty$. Or $\lim_{X\to+\infty}\mathrm{e}^X=+\infty$, donc $\mathrm{e}^{n\ln q}\to+\infty$.

**Étape 3 — Conclure.** En multipliant par $u_0>0$, on obtient $u_n\to+\infty$. C'est la proposition C.

> **Conclusion.** La bonne réponse est la proposition C : « $+\infty$ ».`,
    r`**Étape 1 — Identifier la raison.** La suite $u_n=\left(\frac{3}{2}\right)^n$ est géométrique de premier terme $u_0=1$ et de raison $q=\frac{3}{2}$.

**Étape 2 — Comparer les termes.** Comme $q=\frac{3}{2}>1$, on a, pour tout entier naturel $n$, $u_{n+1}=q\,u_n=\frac{3}{2}u_n$. Comme $u_n>0$, il vient $u_{n+1}>u_n$.

**Étape 3 — Conclure.** La suite est strictement croissante et non décroissante : elle tend d'ailleurs vers $+\infty$ car $q>1$. L'affirmation est fausse.

> **Conclusion.** La réponse est « faux » : la suite $u_n=\left(\frac{3}{2}\right)^n$ est croissante.`,
    r`**Étape 1 — Valider A et B.** La suite $u_n=0{,}8^n$ est géométrique de raison $q=0{,}8$ et de premier terme $u_0=1$ : A est vraie. Comme $0<q<1$, on a $\ln q<0$ et $u_n=\mathrm{e}^{n\ln q}\to 0$ : B est vraie.

**Étape 2 — Réfuter C.** Puisque $0<q<1$, $\ln q<0$, donc $n\ln q\to-\infty$ et $\mathrm{e}^{n\ln q}\to 0$ et non $+\infty$. C est fausse.

**Étape 3 — Valider D.** On a $u_{n+1}-u_n=0{,}8^{n+1}-0{,}8^n=0{,}8^n(0{,}8-1)=-0{,}2\times 0{,}8^n<0$. La suite est strictement décroissante : D est vraie.

> **Conclusion.** Les bonnes réponses sont la proposition A : « La raison est $q=0{,}8$. », la proposition B : « La suite tend vers $0$ quand $n$ tend vers $+\infty$. » et la proposition D : « La suite est décroissante. ».`,
    r`**Étape 1 — Calculer les premières puissances de $2$.** On a $2^1=2$, $2^2=4$, $2^3=8$, $2^4=16$, $2^5=32$, $2^6=64$ et $2^7=128$.

**Étape 2 — Comparer à $100$.** Pour $n=6$, on a $2^6=64\le 100$. Pour $n=7$, on a $2^7=128>100$. La fonction $x\mapsto 2^x$ étant croissante, l'inégalité $2^n>100$ est vraie pour tout $n\ge 7$.

**Étape 3 — Conclure.** Le plus petit entier $n$ tel que $2^n>100$ est donc $n=7$.

> **Conclusion.** La valeur cherchée est $\boxed{7}$.`,
    r`**Étape 1 — Simplifier l'exposant.** On a $u_2=\mathrm{e}^{2\ln 3}$. Or $2\ln 3=\ln\left(3^2\right)=\ln 9$.

**Étape 2 — Utiliser la fonction exponentielle.** On sait que $\mathrm{e}^{\ln X}=X$ pour tout $X>0$. Avec $X=9>0$, on obtient $u_2=\mathrm{e}^{\ln 9}=9$.

**Étape 3 — Vérifier.** La suite est géométrique de raison $q=\mathrm{e}^{\ln 3}=3$ et de premier terme $u_0=1$, donc $u_2=3^2=9$ : le résultat est cohérent.

> **Conclusion.** La valeur cherchée est $\boxed{9}$.`,
    r`**Étape 1 — Écrire le terme général.** La suite $u_n=\mathrm{e}^{n\ln q}$ s'écrit aussi $u_n=\left(\mathrm{e}^{\ln q}\right)^n=q^n$ : c'est la suite géométrique de premier terme $u_0=1$ et de raison $q>1$.

**Étape 2 — Étudier la limite.** Comme $q>1$, on a $\ln q>0$, donc $n\ln q\to+\infty$ et $u_n=\mathrm{e}^{n\ln q}\to+\infty$.

**Étape 3 — Étudier la monotonie.** On a $u_{n+1}=q\,u_n$ avec $u_n>0$ et $q>1$, donc $u_{n+1}>u_n$ : la suite est croissante. C'est la proposition D.

> **Conclusion.** La bonne réponse est la proposition D : « croissante et tend vers $+\infty$ ».`,
    r`**Étape 1 — Justifier l'expression de $q$.** Pour $q>0$, la fonction logarithme népérien prend la valeur $\ln q$, et par définition $\mathrm{e}^{\ln q}=q$.

**Étape 2 — Élever à la puissance $n$.** Pour tout entier naturel $n$, on a $q^n=\left(\mathrm{e}^{\ln q}\right)^n=\mathrm{e}^{n\ln q}$, par la propriété des puissances.

**Étape 3 — Conclure.** En multipliant par le réel $u_0$, on obtient $u_n=u_0\,q^n=u_0\,\mathrm{e}^{n\ln q}$ pour tout $n\in\mathbb{N}$ et tout $u_0\in\mathbb{R}$. L'affirmation est vraie.

> **Conclusion.** La réponse est « vrai » : pour tout $q>0$ et tout $u_0\in\mathbb{R}$, $u_n=u_0\,q^n=u_0\,\mathrm{e}^{n\ln q}$.`,
    r`**Étape 1 — Valider A.** Pour $q>0$, on a $q=\mathrm{e}^{\ln q}$, donc $q^n=\mathrm{e}^{n\ln q}$ et $u_n=u_0\,q^n=u_0\,\mathrm{e}^{n\ln q}$ : A est vraie.

**Étape 2 — Valider B et C.** Si $q>1$ et $u_0>0$, alors $\ln q>0$, donc $n\ln q\to+\infty$ et $u_n=u_0\,\mathrm{e}^{n\ln q}\to+\infty$ : B est vraie. Si $0<q<1$, alors $\ln q<0$, donc $n\ln q\to-\infty$ et $\mathrm{e}^{n\ln q}\to 0$, d'où $u_n\to 0$ : C est vraie.

**Étape 3 — Réfuter D.** Si $q>1$ et $u_0<0$, le produit de $u_0<0$ par $\mathrm{e}^{n\ln q}\to+\infty$ tend vers $-\infty$ et non vers $+\infty$ : D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Pour tout $q>0$, $u_n=u_0\,q^n=u_0\,\mathrm{e}^{n\ln q}$. », la proposition B : « Si $q>1$ et $u_0>0$, alors $u_n\to+\infty$. » et la proposition C : « Si $0<q<1$, alors $u_n\to 0$. ».`,
    r`**Étape 1 — Simplifier l'exposant.** On a $u_2=2\,\mathrm{e}^{2\ln(1/2)}$. Or $2\ln\frac{1}{2}=\ln\left(\left(\frac{1}{2}\right)^2\right)=\ln\frac{1}{4}$.

**Étape 2 — Utiliser la fonction exponentielle.** On obtient $u_2=2\,\mathrm{e}^{\ln(1/4)}=2\times\frac{1}{4}$.

**Étape 3 — Calculer.** Ainsi $u_2=\frac{2}{4}=\frac{1}{2}=0{,}5$. On peut vérifier que la suite est géométrique de raison $\frac{1}{2}$ et de premier terme $2$ : $u_1=1$, $u_2=0{,}5$.

> **Conclusion.** La valeur cherchée est $\boxed{0{,}5}$.`,
    r`**Étape 1 — Écrire le terme général.** Ici $u_n=-4\times(0{,}5)^n$. Comme $0<q=0{,}5<1$, on a $\ln q<0$ et $u_n=-4\,\mathrm{e}^{n\ln q}$.

**Étape 2 — Étudier la limite.** On a $\ln q<0$, donc $n\ln q\to-\infty$ et $\mathrm{e}^{n\ln q}\to 0$. En multipliant par $-4$, réel fixe, on obtient $u_n\to 0$.

**Étape 3 — Choisir la proposition.** La limite est $0$, ce qui correspond à la proposition C. Le signe de $u_0$ ne change pas la limite $0$, il donne seulement le signe des termes ($u_n<0$ pour tout $n$).

> **Conclusion.** La bonne réponse est la proposition C : « $0$ ».`,
  ],
  "tle-exponentielle-p7-s2": [
    r`**Étape 1 — Identifier la variable.** La population est donnée par $P(t)=200\,\mathrm{e}^{0{,}05t}$, où $t$ est le temps en années. Pour $t=0$, on a $P(0)=200\,\mathrm{e}^{0{,}05\times 0}=200\,\mathrm{e}^{0}$.

**Étape 2 — Calculer.** Comme $\mathrm{e}^{0}=1$, on obtient $P(0)=200\times 1=200$.

**Étape 3 — Interpréter.** La population initiale vaut $200$ milliers d'individus, soit $200\,000$ individus. C'est cohérent avec la forme $P(t)=P_0\mathrm{e}^{at}$ où $P_0=200$.

> **Conclusion.** La valeur cherchée est $\boxed{200}$.`,
    r`**Étape 1 — Traduire la demi-vie.** La demi-vie $T$ est la durée au bout de laquelle la masse est divisée par $2$ : $m(T)=\frac{m_0}{2}$.

**Étape 2 — Écrire l'équation.** On a $m(T)=m_0\mathrm{e}^{-\lambda T}=\frac{m_0}{2}$. En divisant par $m_0>0$ : $\mathrm{e}^{-\lambda T}=\frac{1}{2}$.

**Étape 3 — Résoudre avec le logarithme.** En appliquant $\ln$ aux deux membres, strictement positifs : $-\lambda T=\ln\frac{1}{2}=-\ln 2$. Comme $\lambda>0$, on isole $T$ : $T=\frac{\ln 2}{\lambda}$. C'est la proposition A.

> **Conclusion.** La bonne réponse est la proposition A : « $T=\frac{\ln 2}{\lambda}$ ».`,
    r`**Étape 1 — Traduire le temps de doublement.** Pour $y(t)=y_0\mathrm{e}^{at}$ avec $y_0>0$ et $a>0$, le temps de doublement $T$ est la durée telle que $y(T)=2y_0$.

**Étape 2 — Écrire l'équation.** On a $y_0\mathrm{e}^{aT}=2y_0$, donc, en divisant par $y_0>0$ : $\mathrm{e}^{aT}=2$. Comme $a>0$, en appliquant $\ln$ : $aT=\ln 2$.

**Étape 3 — Conclure.** On isole $T$ : $T=\frac{\ln 2}{a}$. La fonction $y$ est bien multipliée par $2$ au bout de cette durée. L'affirmation est vraie.

> **Conclusion.** La réponse est « vrai » : le temps de doublement vaut $T=\frac{\ln 2}{a}$.`,
    r`**Étape 1 — Valider A.** Si $a>0$, alors $at$ est croissant en $t$ et la fonction exponentielle est croissante, donc $\mathrm{e}^{at}$ est croissante. En multipliant par $y_0>0$, $y(t)=y_0\mathrm{e}^{at}$ est croissante : A est vraie.

**Étape 2 — Valider C et D.** Le temps de doublement vérifie $y_0\mathrm{e}^{aT}=2y_0$, soit $\mathrm{e}^{aT}=2$ : C est vraie. Pour $a=-\lambda<0$, la demi-vie est $T=\frac{\ln 2}{\lambda}$ et comme $\lambda=-a$, $T=-\frac{\ln 2}{a}$ : D est vraie.

**Étape 3 — Réfuter B.** La demi-vie vérifie $\mathrm{e}^{-\lambda T}=\frac{1}{2}$, donc $-\lambda T=-\ln 2$ et $T=\frac{\ln 2}{\lambda}$, et non $\lambda\ln 2$. B est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Si $a>0$ et $y_0>0$, la fonction $y(t)=y_0\mathrm{e}^{at}$ est croissante. », la proposition C : « Le temps de doublement $T$ vérifie $\mathrm{e}^{aT}=2$. » et la proposition D : « Si $a=-\lambda<0$, la demi-vie est $T=\frac{\ln 2}{\lambda}=-\frac{\ln 2}{a}$. ».`,
    r`**Étape 1 — Écrire la définition de la demi-vie.** La demi-vie $T$ vérifie $m(T)=\frac{m_0}{2}$, c'est-à-dire $m_0\mathrm{e}^{-\lambda T}=\frac{m_0}{2}$, soit $\mathrm{e}^{-\lambda T}=\frac{1}{2}$.

**Étape 2 — Utiliser la formule.** Pour $m(t)=m_0\mathrm{e}^{-\lambda t}$ avec $\lambda>0$, la demi-vie vaut $T=\frac{\ln 2}{\lambda}$.

**Étape 3 — Remplacer $\lambda$.** Ici $\lambda=\ln 2$, donc $T=\frac{\ln 2}{\ln 2}=1$. La demi-vie est de $1$ année : au bout d'un an, la masse est bien divisée par $2$.

> **Conclusion.** La valeur cherchée est $\boxed{1}$.`,
    r`**Étape 1 — Traduire la condition de doublement.** La population double en $10$ ans signifie que $P(10)=2P(0)$. Avec $P(t)=P_0\mathrm{e}^{at}$, on obtient $P_0\mathrm{e}^{10a}=2P_0$.

**Étape 2 — Simplifier.** Comme $P_0>0$, en divisant par $P_0$ : $\mathrm{e}^{10a}=2$. En appliquant $\ln$ aux deux membres : $10a=\ln 2$.

**Étape 3 — Isoler $a$.** On divise par $10$ : $a=\frac{\ln 2}{10}$. C'est la proposition B. On retrouve le temps de doublement $T=\frac{\ln 2}{a}=10$.

> **Conclusion.** La bonne réponse est la proposition B : « $a=\frac{\ln 2}{10}$ ».`,
    r`**Étape 1 — Écrire la condition de doublement.** La population $P(t)=500\,\mathrm{e}^{0{,}02t}$ double au temps $T$ tel que $P(T)=2P(0)$, c'est-à-dire $500\,\mathrm{e}^{0{,}02T}=1000$.

**Étape 2 — Isoler l'exponentielle.** En divisant par $500$ : $\mathrm{e}^{0{,}02T}=2$, puis en appliquant $\ln$ : $0{,}02T=\ln 2$.

**Étape 3 — Calculer $T$.** On obtient $T=\frac{\ln 2}{0{,}02}=50\ln 2$. Le coefficient cherché est donc $k=50$.

> **Conclusion.** La valeur cherchée est $\boxed{50}$.`,
    r`**Étape 1 — Rappeler la définition.** La demi-vie est la durée au bout de laquelle une grandeur qui décroît de façon exponentielle est divisée par $2$ : $m(T)=\frac{m_0}{2}$.

**Étape 2 — Comparer avec l'affirmation.** L'affirmation proposée parle d'une division par $4$. Or la division par $4$ correspond à deux demi-vies successives : après $T$, il reste $\frac{m_0}{2}$, et après $2T$, il reste $\frac{m_0}{2}\times\frac{1}{2}=\frac{m_0}{4}$.

**Étape 3 — Conclure.** La durée au bout de laquelle la grandeur est divisée par $4$ est $2T$, et non $T$. L'affirmation est fausse.

> **Conclusion.** La réponse est « faux » : la demi-vie correspond à une division par $2$.`,
    r`**Étape 1 — Valider A et D.** La fonction $m(t)=m_0\mathrm{e}^{-\lambda t}$ a pour dérivée $m'(t)=-\lambda m_0\mathrm{e}^{-\lambda t}<0$ car $\lambda>0$ et $m_0>0$ : elle est décroissante. A est vraie. De plus $\mathrm{e}^{-\lambda t}>0$ pour tout $t$, donc $m(t)>0$ pour tout $t\ge 0$ : D est vraie.

**Étape 2 — Valider C.** La demi-vie $T$ vérifie $\mathrm{e}^{-\lambda T}=\frac{1}{2}$. À $t=2T$ : $m(2T)=m_0\mathrm{e}^{-2\lambda T}=m_0\left(\mathrm{e}^{-\lambda T}\right)^2=m_0\left(\frac{1}{2}\right)^2=\frac{m_0}{4}$. C est vraie.

**Étape 3 — Réfuter B.** La demi-vie est $T=\frac{\ln 2}{\lambda}$, et non $\frac{\lambda}{\ln 2}$. B est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « La fonction $m$ est décroissante sur $[0\,;\,+\infty[$. », la proposition C : « À l'instant $t=2T$, il reste $\frac{m_0}{4}$. » et la proposition D : « Pour tout $t\ge 0$, $m(t)>0$. ».`,
    r`**Étape 1 — Écrire le temps de doublement.** Pour $P(t)=200\,\mathrm{e}^{0{,}05t}$, le temps de doublement vérifie $\mathrm{e}^{0{,}05T}=2$, donc $0{,}05T=\ln 2$ et $T=\frac{\ln 2}{0{,}05}=20\ln 2$.

**Étape 2 — Calculer la valeur approchée.** Avec $\ln 2\approx 0{,}6931$, on obtient $T\approx 20\times 0{,}6931=13{,}862$.

**Étape 3 — Arrondir.** Le nombre $13{,}862$ est plus proche de $14$ que de $13$ : arrondi à l'entier le plus proche, le temps de doublement vaut $14$ années.

> **Conclusion.** La valeur cherchée est $\boxed{14}$.`,
    r`**Étape 1 — Utiliser la demi-vie.** Pour $m(t)=m_0\mathrm{e}^{-\lambda t}$, la demi-vie $T$ vérifie $\mathrm{e}^{-\lambda T}=\frac{1}{2}$, donc $m(T)=\frac{m_0}{2}$.

**Étape 2 — Calculer $m(2T)$.** On a $m(2T)=m_0\mathrm{e}^{-2\lambda T}=m_0\left(\mathrm{e}^{-\lambda T}\right)^2=m_0\left(\frac{1}{2}\right)^2=\frac{m_0}{4}$.

**Étape 3 — Conclure.** À l'instant $t=2T$, il reste $\frac{m_0}{4}$ de la masse initiale, ce qui correspond à la proposition C.

> **Conclusion.** La bonne réponse est la proposition C : « $\frac{m_0}{4}$ ».`,
    r`**Étape 1 — Comparer deux instants.** Soit $t\ge 0$ et $\Delta t>0$ fixé. On a $y(t+\Delta t)=y_0\mathrm{e}^{a(t+\Delta t)}=y_0\mathrm{e}^{at}\mathrm{e}^{a\Delta t}$.

**Étape 2 — Former le rapport.** En divisant par $y(t)=y_0\mathrm{e}^{at}>0$, on obtient $\frac{y(t+\Delta t)}{y(t)}=\mathrm{e}^{a\Delta t}$.

**Étape 3 — Conclure.** Ce rapport ne dépend pas de $t$ : sur tout intervalle de durée $\Delta t$, la quantité est multipliée par le même facteur $\mathrm{e}^{a\Delta t}$. L'affirmation est vraie.

> **Conclusion.** La réponse est « vrai » : $y(t+\Delta t)=\mathrm{e}^{a\Delta t}\,y(t)$ pour tout $t\ge 0$.`,
    r`**Étape 1 — Valider A et B.** Si $a>0$, la fonction $t\mapsto at$ est croissante et $\exp$ est croissante, donc $y(t)=y_0\mathrm{e}^{at}$ est croissante (avec $y_0>0$) : A est vraie. Si $a<0$, alors $at\to-\infty$ quand $t\to+\infty$, donc $\mathrm{e}^{at}\to 0$ et $y(t)\to 0$ : B est vraie.

**Étape 2 — Réfuter C.** Le temps de doublement vérifie $\mathrm{e}^{aT}=2$, donc $aT=\ln 2$ et $T=\frac{\ln 2}{a}$, et non $\frac{a}{\ln 2}$. C est fausse.

**Étape 3 — Valider D.** Si $a=-\lambda<0$, la demi-vie vérifie $\mathrm{e}^{-\lambda T}=\frac{1}{2}$, donc $\lambda T=\ln 2$ et $T=\frac{\ln 2}{\lambda}$ : D est vraie.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Si $a>0$ et $y_0>0$, $y(t)=y_0\mathrm{e}^{at}$ est croissante. », la proposition B : « Si $a<0$ et $y_0>0$, $y(t)=y_0\mathrm{e}^{at}$ tend vers $0$ quand $t$ tend vers $+\infty$. » et la proposition D : « Si $a=-\lambda<0$, la demi-vie est $T=\frac{\ln 2}{\lambda}$. ».`,
    r`**Étape 1 — Utiliser la demi-vie.** La masse radioactive est divisée par $2$ au bout de chaque demi-vie, soit $5$ ans. Après une demi-vie : $\frac{m_0}{2}$ ; après deux demi-vies : $\frac{m_0}{4}$.

**Étape 2 — Traduire le quart.** Le quart s'écrit $\frac{m_0}{4}=\frac{m_0}{2^2}$, ce qui correspond à $2$ demi-vies successives.

**Étape 3 — Calculer la durée.** Chaque demi-vie dure $5$ ans, donc la durée cherchée est $2\times 5=10$ ans. On peut le vérifier : $m(10)=m_0\mathrm{e}^{-2\lambda T}=m_0\times\frac{1}{4}$.

> **Conclusion.** La valeur cherchée est $\boxed{10}$.`,
    r`**Étape 1 — Utiliser la décroissance par demi-vies.** Pour une masse radioactive de demi-vie $T=5$ ans, la masse est divisée par $2$ à chaque durée de $5$ ans. Après $1$ demi-vie : $\frac{m_0}{2}$ ; après $2$ demi-vies : $\frac{m_0}{4}$ ; après $3$ demi-vies : $\frac{m_0}{8}$.

**Étape 2 — Traduire le huitième.** On a $\frac{m_0}{8}=\frac{m_0}{2^3}$, ce qui correspond à $3$ demi-vies successives.

**Étape 3 — Calculer la durée.** La durée cherchée est donc $3\times 5=15$ ans. On vérifie avec la formule : $m(15)=m_0\mathrm{e}^{-3\lambda T}=m_0\left(\frac{1}{2}\right)^3=\frac{m_0}{8}$.

> **Conclusion.** La valeur cherchée est $\boxed{15}$.`,
    r`**Étape 1 — Traduire la condition.** La population $P(t)=P_0\mathrm{e}^{at}$ double en $20$ ans, donc $P(20)=2P(0)$, soit $P_0\mathrm{e}^{20a}=2P_0$.

**Étape 2 — Simplifier.** En divisant par $P_0>0$ : $\mathrm{e}^{20a}=2$. En appliquant $\ln$ aux deux membres : $20a=\ln 2$.

**Étape 3 — Isoler $a$.** On divise par $20$ : $a=\frac{\ln 2}{20}$. C'est la proposition D. On vérifie que le temps de doublement est bien $T=\frac{\ln 2}{a}=20$.

> **Conclusion.** La bonne réponse est la proposition D : « $a=\frac{\ln 2}{20}$ ».`,
    r`**Étape 1 — Étudier la forme de $m$.** Pour $m(t)=m_0\mathrm{e}^{-\lambda t}$ avec $m_0>0$ et $\lambda>0$, on a $\mathrm{e}^{-\lambda t}>0$ pour tout réel $t$, donc $m(t)>0$ pour tout $t\ge 0$.

**Étape 2 — Étudier la limite.** Quand $t$ tend vers $+\infty$, $-\lambda t$ tend vers $-\infty$, donc $\mathrm{e}^{-\lambda t}$ tend vers $0$ et $m(t)$ tend vers $0$.

**Étape 3 — Conclure.** La masse s'approche de $0$ sans jamais l'atteindre : elle ne devient nulle au bout d'aucun temps fini. L'affirmation est fausse.

> **Conclusion.** La réponse est « faux » : $m(t)>0$ pour tout $t\ge 0$, la limite $0$ n'est jamais atteinte.`,
    r`**Étape 1 — Valider A et D.** La demi-vie $T$ vérifie $m(T)=\frac{m_0}{2}$, soit $\mathrm{e}^{-\lambda T}=\frac{1}{2}$ et $T=\frac{\ln 2}{\lambda}$ : D est vraie. À $t=2T$ : $m(2T)=m_0\mathrm{e}^{-2\lambda T}=m_0\left(\mathrm{e}^{-\lambda T}\right)^2=m_0\left(\frac{1}{2}\right)^2=\frac{m_0}{4}$ : A est vraie.

**Étape 2 — Valider B.** Sur un intervalle de durée $\Delta t$, on a $\frac{y(t+\Delta t)}{y(t)}=\frac{y_0\mathrm{e}^{a(t+\Delta t)}}{y_0\mathrm{e}^{at}}=\mathrm{e}^{a\Delta t}$ : le facteur multiplicatif ne dépend pas de $t$. B est vraie.

**Étape 3 — Réfuter C.** Si $a>0$, alors $at\to+\infty$ quand $t\to+\infty$, donc $y(t)=y_0\mathrm{e}^{at}\to+\infty$ et non $0$. C est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Pour $m(t)=m_0\mathrm{e}^{-\lambda t}$ avec $\lambda>0$, à l'instant $t=2T$ où $T$ est la demi-vie, il reste $\frac{m_0}{4}$. », la proposition B : « Une grandeur à croissance exponentielle est multipliée par un même facteur sur tout intervalle de temps de même durée. » et la proposition D : « La demi-vie de $m(t)=m_0\mathrm{e}^{-\lambda t}$ est $T=\frac{\ln 2}{\lambda}$. ».`,
    r`**Étape 1 — Identifier la demi-vie.** Pour $m(t)=80\,\mathrm{e}^{-\lambda t}$ avec $\lambda=\frac{\ln 2}{4}$, la demi-vie vaut $T=\frac{\ln 2}{\lambda}=\frac{\ln 2}{(\ln 2)/4}=4$ jours.

**Étape 2 — Exprimer la durée écoulée.** La durée de $8$ jours correspond à $8=2\times 4$, soit $2$ demi-vies : $t=2T$.

**Étape 3 — Calculer la masse restante.** À chaque demi-vie, la masse est divisée par $2$. Après deux demi-vies : $m(8)=\frac{80}{2^2}=\frac{80}{4}=20$. On vérifie : $m(8)=80\,\mathrm{e}^{-2\ln 2}=80\left(\frac{1}{2}\right)^2=20$.

> **Conclusion.** La valeur cherchée est $\boxed{20}$.`,
    r`**Étape 1 — Écrire la condition de doublement.** La population $P(t)=200\,\mathrm{e}^{0{,}05t}$ double au temps $T$ tel que $P(T)=2P(0)$, c'est-à-dire $200\,\mathrm{e}^{0{,}05T}=400$.

**Étape 2 — Résoudre l'équation.** En divisant par $200$ : $\mathrm{e}^{0{,}05T}=2$. En appliquant $\ln$ : $0{,}05T=\ln 2$, donc $T=\frac{\ln 2}{0{,}05}=20\ln 2$.

**Étape 3 — Calculer et choisir.** Avec $\ln 2\approx 0{,}693$, on obtient $T\approx 20\times 0{,}693=13{,}86$ années, soit environ $14$ ans. C'est la proposition B.

> **Conclusion.** La bonne réponse est la proposition B : « $14$ ans ».`,
  ],
  "tle-exponentielle-p8-s0": [
    r`**Étape 1 — Isoler l'exponentielle.** L'équation $\mathrm{e}^x-\mathrm{e}^5=0$ s'écrit $\mathrm{e}^x=\mathrm{e}^5$.

**Étape 2 — Utiliser la stricte croissance.** La fonction exponentielle est strictement croissante sur $\mathbb{R}$, donc elle est injective : $\mathrm{e}^x=\mathrm{e}^5$ équivaut à $x=5$.

**Étape 3 — Vérifier.** Pour $x=5$, on a bien $\mathrm{e}^5-\mathrm{e}^5=0$. L'unique solution est donc $x=5$.

> **Conclusion.** La valeur cherchée est $\boxed{5}$.`,
    r`**Étape 1 — Réécrire $a$.** Pour $a>0$, on a $a=\mathrm{e}^{\ln a}$. L'inégalité $\mathrm{e}^x-a>0$ s'écrit donc $\mathrm{e}^x>\mathrm{e}^{\ln a}$.

**Étape 2 — Utiliser la croissance de l'exponentielle.** La fonction $\exp$ est strictement croissante, donc $\mathrm{e}^x>\mathrm{e}^{\ln a}$ équivaut à $x>\ln a$. C'est la proposition A.

**Étape 3 — Écarter les autres.** La proposition B donne le sens contraire (soit $x<\ln a$). Les propositions C et D remplacent $\ln a$ par $a$ ou par $\mathrm{e}^a$ : par exemple pour $a=2$, $\mathrm{e}^x>2$ équivaut à $x>\ln 2\approx 0{,}69$ et non à $x>2$.

> **Conclusion.** La bonne réponse est la proposition A : « $x>\ln a$ ».`,
    r`**Étape 1 — Majorer $a$.** Soit $a\le 0$. Alors $-a\ge 0$, et même $-a>0$ si $a<0$.

**Étape 2 — Utiliser la positivité de l'exponentielle.** Pour tout réel $x$, on sait que $\mathrm{e}^x>0$. En ajoutant $-a\ge 0$, on obtient $\mathrm{e}^x-a>0$ pour tout réel $x$.

**Étape 3 — Conclure.** L'expression $\mathrm{e}^x-a$ est donc strictement positive sur $\mathbb{R}$ : elle ne s'annule jamais et ne change pas de signe. L'affirmation est vraie.

> **Conclusion.** La réponse est « vrai » : pour $a\le 0$, $\mathrm{e}^x-a>0$ pour tout réel $x$.`,
    r`**Étape 1 — Valider A.** Pour $5>0$, on a $5=\mathrm{e}^{\ln 5}$. Donc $\mathrm{e}^x>5$ équivaut à $\mathrm{e}^x>\mathrm{e}^{\ln 5}$, soit $x>\ln 5$ par stricte croissance de l'exponentielle. A est vraie.

**Étape 2 — Valider D.** Comme $\mathrm{e}^{\ln 5}=5$, l'inégalité $\mathrm{e}^x>\mathrm{e}^{\ln 5}$ est exactement $\mathrm{e}^x>5$ : D est vraie.

**Étape 3 — Réfuter B et C.** La condition $x<5$ n'est pas équivalente : pour $x=0$, on a $0<5$ mais $\mathrm{e}^0=1$ n'est pas supérieur à $5$. La condition $x>5$ est trop forte : pour $x=2$, on a $\mathrm{e}^2\approx 7{,}39>5$ alors que $x>5$ est faux.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $x>\ln 5$ » et la proposition D : « $\mathrm{e}^x>\mathrm{e}^{\ln 5}$ ».`,
    r`**Étape 1 — Isoler l'exponentielle.** L'inéquation $\mathrm{e}^x-\mathrm{e}^3\le 0$ s'écrit $\mathrm{e}^x\le\mathrm{e}^3$.

**Étape 2 — Utiliser la stricte croissance.** La fonction exponentielle est strictement croissante, donc $\mathrm{e}^x\le\mathrm{e}^3$ équivaut à $x\le 3$. L'ensemble des solutions est $]-\infty\,;\,3]$.

**Étape 3 — Conclure.** La plus grande valeur réelle solution est donc $x=3$, pour laquelle $\mathrm{e}^3-\mathrm{e}^3=0\le 0$.

> **Conclusion.** La valeur cherchée est $\boxed{3}$.`,
    r`**Étape 1 — Séparer les cas.** Si $a\le 0$, alors $-a\ge 0$. Pour tout réel $x$, on sait que $\mathrm{e}^x>0$.

**Étape 2 — En déduire le signe.** En ajoutant les inégalités $\mathrm{e}^x>0$ et $-a\ge 0$, on obtient $\mathrm{e}^x-a>0$ pour tout réel $x$. L'expression est donc strictement positive partout.

**Étape 3 — Choisir la proposition.** C'est la proposition B. Lorsque $a\le 0$, $\ln a$ n'est pas défini, donc A est fausse ; l'expression ne peut être ni négative ni nulle, donc C et D sont fausses.

> **Conclusion.** La bonne réponse est la proposition B : « $\mathrm{e}^x-a>0$ pour tout réel $x$. ».`,
    r`**Étape 1 — Rappeler la positivité de l'exponentielle.** Pour tout réel $x$, on a $\mathrm{e}^x>0$. En particulier, $\mathrm{e}^x$ ne peut jamais être égal à un nombre strictement négatif.

**Étape 2 — Appliquer à l'équation.** L'équation $\mathrm{e}^x=-2$ demanderait $\mathrm{e}^x$ négatif, ce qui est impossible puisque $-2<0$.

**Étape 3 — Conclure.** L'équation $\mathrm{e}^x=-2$ n'admet donc aucune solution réelle : le nombre de solutions est $0$.

> **Conclusion.** La valeur cherchée est $\boxed{0}$.`,
    r`**Étape 1 — Étudier le membre de droite.** Le nombre $-1$ est strictement négatif. Or, pour tout réel $x$, on a $\mathrm{e}^x>0$.

**Étape 2 — Relire l'équation.** L'équation $\mathrm{e}^x=-1$ demanderait que $\mathrm{e}^x$ soit strictement négatif, ce qui est impossible. De plus, $\ln(-1)$ n'existe pas puisque le logarithme n'est défini que sur $]0\,;\,+\infty[$.

**Étape 3 — Conclure.** L'équation n'a aucune solution : l'affirmation proposée est fausse.

> **Conclusion.** La réponse est « faux » : l'équation $\mathrm{e}^x=-1$ n'admet aucune solution.`,
    r`**Étape 1 — Valider A et D.** Pour $a>0$, $\mathrm{e}^x-a>0$ équivaut à $x>\ln a$. Avec $a=4$, on obtient $x>\ln 4$ : A est vraie. Avec $a=3$, on obtient $x>\ln 3$ : D est vraie.

**Étape 2 — Valider C.** On a $1-\mathrm{e}^x\ge 0$ si et seulement si $\mathrm{e}^x\le 1=\mathrm{e}^0$, ce qui équivaut à $x\le 0$ par stricte croissance de l'exponentielle : C est vraie.

**Étape 3 — Réfuter B.** Pour tout réel $x$, $\mathrm{e}^x>0$, donc $\mathrm{e}^x+1>1>0$. L'inéquation $\mathrm{e}^x+1<0$ n'a donc aucune solution, et ne peut pas équivaloir à $x<0$. B est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Pour tout réel $x$, $\mathrm{e}^x-4>0$ équivaut à $x>\ln 4$. », la proposition C : « Pour tout réel $x$, $1-\mathrm{e}^x\ge 0$ équivaut à $x\le 0$. » et la proposition D : « Pour tout réel $x$, $\mathrm{e}^x>3$ équivaut à $x>\ln 3$. ».`,
    r`**Étape 1 — Isoler l'exponentielle.** L'inéquation $1-\mathrm{e}^x\ge 0$ s'écrit $\mathrm{e}^x\le 1$.

**Étape 2 — Résoudre.** Comme $1=\mathrm{e}^0$ et que l'exponentielle est strictement croissante, $\mathrm{e}^x\le\mathrm{e}^0$ équivaut à $x\le 0$. L'ensemble des solutions est $]-\infty\,;\,0]$.

**Étape 3 — Conclure.** La plus grande valeur réelle solution est donc $x=0$, pour laquelle $1-\mathrm{e}^0=0\ge 0$.

> **Conclusion.** La valeur cherchée est $\boxed{0}$.`,
    r`**Étape 1 — Réécrire $2$.** Pour $2>0$, on a $2=\mathrm{e}^{\ln 2}$. L'inéquation $\mathrm{e}^x<2$ devient $\mathrm{e}^x<\mathrm{e}^{\ln 2}$.

**Étape 2 — Utiliser la stricte croissance.** La fonction exponentielle est strictement croissante, donc $\mathrm{e}^x<\mathrm{e}^{\ln 2}$ équivaut à $x<\ln 2$. L'inégalité étant stricte, l'ensemble des solutions est $]-\infty\,;\,\ln 2[$. C'est la proposition C.

**Étape 3 — Écarter les autres.** Les propositions A et B correspondent à $x>\ln 2$ ou $x\ge\ln 2$, qui donnent $\mathrm{e}^x>2$ ou $\mathrm{e}^x\ge 2$. La proposition D, $x<2$, est fausse pour $x=1{,}5$ : $\mathrm{e}^{1{,}5}\approx 4{,}48>2$.

> **Conclusion.** La bonne réponse est la proposition C : « $]-\infty\,;\,\ln 2[$ ».`,
    r`**Étape 1 — Réécrire l'inéquation.** On a $\mathrm{e}^x-3>0$ si et seulement si $\mathrm{e}^x>3$.

**Étape 2 — Introduire le logarithme.** Comme $3>0$, on a $3=\mathrm{e}^{\ln 3}$. L'inéquation devient $\mathrm{e}^x>\mathrm{e}^{\ln 3}$.

**Étape 3 — Conclure.** La fonction exponentielle étant strictement croissante, $\mathrm{e}^x>\mathrm{e}^{\ln 3}$ équivaut à $x>\ln 3$. L'équivalence est donc vraie pour tout réel $x$.

> **Conclusion.** La réponse est « vrai » : $\mathrm{e}^x-3>0$ équivaut à $x>\ln 3$.`,
    r`**Étape 1 — Traiter A, C et D.** L'inéquation $\mathrm{e}^x>5$ équivaut à $x>\ln 5$, donc son ensemble de solutions est $]\ln 5\,;\,+\infty[$ : A convient. L'inéquation $\mathrm{e}^x-5>0$ est exactement $\mathrm{e}^x>5$ : C convient. Enfin $\mathrm{e}^{\ln 5}=5$, donc $\mathrm{e}^x>\mathrm{e}^{\ln 5}$ équivaut à $\mathrm{e}^x>5$ : D convient.

**Étape 2 — Traiter B.** L'inéquation $\mathrm{e}^x\ge 5$ équivaut à $x\ge\ln 5$ : son ensemble de solutions est $[\ln 5\,;\,+\infty[$, fermé en $\ln 5$. Il ne convient pas, car $\ln 5$ y est solution alors que $\mathrm{e}^{\ln 5}=5\not>5$.

**Étape 3 — Conclure.** Les inéquations A, C et D ont bien pour ensemble de solutions $]\ln 5\,;\,+\infty[$.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $\mathrm{e}^x>5$ », la proposition C : « $\mathrm{e}^x-5>0$ » et la proposition D : « $\mathrm{e}^x>\mathrm{e}^{\ln 5}$ ».`,
    r`**Étape 1 — Isoler l'exponentielle.** L'inéquation $\mathrm{e}^x-\mathrm{e}^2<0$ s'écrit $\mathrm{e}^x<\mathrm{e}^2$.

**Étape 2 — Résoudre dans $\mathbb{R}$.** La fonction exponentielle est strictement croissante, donc $\mathrm{e}^x<\mathrm{e}^2$ équivaut à $x<2$. Les solutions réelles sont les nombres de l'intervalle $]-\infty\,;\,2[$.

**Étape 3 — Chercher le plus grand entier.** Les entiers strictement inférieurs à $2$ sont $\ldots,-2,-1,0,1$. Le plus grand d'entre eux est $1$. On vérifie : $\mathrm{e}^1-\mathrm{e}^2<0$ car $1<2$.

> **Conclusion.** La valeur cherchée est $\boxed{1}$.`,
    r`**Étape 1 — Isoler l'exponentielle.** L'inéquation $\mathrm{e}^{-x}>1$ s'écrit $\mathrm{e}^{-x}>\mathrm{e}^0$ puisque $1=\mathrm{e}^0$.

**Étape 2 — Résoudre.** La fonction exponentielle est strictement croissante, donc $\mathrm{e}^{-x}>\mathrm{e}^0$ équivaut à $-x>0$, c'est-à-dire $x<0$. Les solutions réelles sont les éléments de $]-\infty\,;\,0[$.

**Étape 3 — Chercher le plus grand entier.** Les entiers strictement négatifs sont $\ldots,-3,-2,-1$. Le plus grand est $-1$. On vérifie : $\mathrm{e}^{-(-1)}=\mathrm{e}>1$.

> **Conclusion.** La valeur cherchée est $\boxed{-1}$.`,
    r`**Étape 1 — Réécrire $a$.** Pour $a>0$, on a $a=\mathrm{e}^{\ln a}$. L'inéquation $\mathrm{e}^x\ge a$ s'écrit donc $\mathrm{e}^x\ge\mathrm{e}^{\ln a}$.

**Étape 2 — Utiliser la stricte croissance.** La fonction exponentielle est strictement croissante, donc $\mathrm{e}^x\ge\mathrm{e}^{\ln a}$ équivaut à $x\ge\ln a$. L'ensemble des solutions est $[\ln a\,;\,+\infty[$.

**Étape 3 — Choisir la proposition.** L'inégalité étant large, le crochet est fermé en $\ln a$, où $\mathrm{e}^{\ln a}=a$. C'est la proposition D. Les propositions A et C sont fausses (crochet ouvert en $\ln a$, ou borne $a$ au lieu de $\ln a$).

> **Conclusion.** La bonne réponse est la proposition D : « $[\ln a\,;\,+\infty[$ ».`,
    r`**Étape 1 — Isoler l'exponentielle.** On a $1-\mathrm{e}^x>0$ si et seulement si $\mathrm{e}^x<1$.

**Étape 2 — Résoudre.** Comme $1=\mathrm{e}^0$ et que l'exponentielle est strictement croissante, $\mathrm{e}^x<\mathrm{e}^0$ équivaut à $x<0$. L'ensemble des solutions est donc $]-\infty\,;\,0[$.

**Étape 3 — Comparer avec l'affirmation.** L'affirmation proposée donne $x>0$, ce qui correspondrait à $\mathrm{e}^x>1$, soit $1-\mathrm{e}^x<0$. Les solutions sont en réalité les réels strictement négatifs. L'affirmation est fausse.

> **Conclusion.** La réponse est « faux » : $1-\mathrm{e}^x>0$ équivaut à $x<0$.`,
    r`**Étape 1 — Valider A.** Si $a\le 0$, alors $-a\ge 0$. Pour tout réel $x$, $\mathrm{e}^x>0$, donc $\mathrm{e}^x-a>0$ : A est vraie.

**Étape 2 — Valider B et D.** Pour $a>0$, $\mathrm{e}^x<a$ équivaut à $\mathrm{e}^x<\mathrm{e}^{\ln a}$, soit $x<\ln a$ : B est vraie. De même $1-\mathrm{e}^x\le 0$ équivaut à $\mathrm{e}^x\ge 1=\mathrm{e}^0$, soit $x\ge 0$ : D est vraie.

**Étape 3 — Réfuter C.** Pour tout réel $x$, $\mathrm{e}^x>0$, donc $\mathrm{e}^x$ n'est jamais égal à $0$. L'équation $\mathrm{e}^x=0$ n'a aucune solution : C est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Pour $a\le 0$ et tout réel $x$, $\mathrm{e}^x-a>0$. », la proposition B : « Pour $a>0$, $\mathrm{e}^x<a$ équivaut à $x<\ln a$. » et la proposition D : « $1-\mathrm{e}^x\le 0$ équivaut à $x\ge 0$. ».`,
    r`**Étape 1 — Isoler l'exponentielle.** L'inéquation $\mathrm{e}^{2x}-\mathrm{e}^6<0$ s'écrit $\mathrm{e}^{2x}<\mathrm{e}^6$.

**Étape 2 — Résoudre.** La fonction exponentielle est strictement croissante, donc $\mathrm{e}^{2x}<\mathrm{e}^6$ équivaut à $2x<6$, c'est-à-dire $x<3$. L'ensemble des solutions est $]-\infty\,;\,3[$.

**Étape 3 — Chercher le plus grand entier.** Les entiers strictement inférieurs à $3$ sont $\ldots,0,1,2$. Le plus grand est $2$. On vérifie : $\mathrm{e}^{2\times 2}=\mathrm{e}^4<\mathrm{e}^6$ car $4<6$.

> **Conclusion.** La valeur cherchée est $\boxed{2}$.`,
    r`**Étape 1 — Isoler l'exponentielle.** L'équation $\mathrm{e}^x+2=0$ s'écrit $\mathrm{e}^x=-2$.

**Étape 2 — Analyser la positivité.** Pour tout réel $x$, on a $\mathrm{e}^x>0$. Le membre de droite $-2$ est strictement négatif : l'égalité $\mathrm{e}^x=-2$ est donc impossible.

**Étape 3 — Choisir la proposition.** L'équation n'admet aucune solution réelle, ce qui correspond à la proposition B. Les propositions A et C proposent des solutions qui donneraient $\mathrm{e}^x=-2$ ou $\mathrm{e}^x=2$ (et non $-2$), et D est exclue.

> **Conclusion.** La bonne réponse est la proposition B : « Elle n'admet aucune solution réelle. ».`,
  ],
  "tle-exponentielle-p9-s0": [
    r`**Étape 1 — Rappeler la règle de multiplication.** Pour tous réels $a$ et $b$, on a $\mathrm{e}^a\,\mathrm{e}^b=\mathrm{e}^{a+b}$. Les exposants s'additionnent lorsque l'on multiplie deux exponentielles de même base.

**Étape 2 — Appliquer la règle.** Ici $a=2$ et $b=5$, donc $\mathrm{e}^2\times\mathrm{e}^5=\mathrm{e}^{2+5}=\mathrm{e}^7$.

**Étape 3 — Identifier $n$.** En comparant $\mathrm{e}^7$ et $\mathrm{e}^n$, on lit $n=7$. L'erreur classique serait d'écrire $\mathrm{e}^{2\times 5}=\mathrm{e}^{10}$ : on multiplierait alors les exposants au lieu de les additionner.

> **Conclusion.** La valeur cherchée est $\boxed{7}$.`,
    r`**Étape 1 — Rappeler la règle.** Pour tous réels $a$ et $b$, le produit de deux exponentielles s'écrit $\mathrm{e}^a\,\mathrm{e}^b=\mathrm{e}^{a+b}$. C'est la proposition A.

**Étape 2 — Vérifier sur un exemple.** Avec $a=b=1$, on a $\mathrm{e}^1\,\mathrm{e}^1=\mathrm{e}\times\mathrm{e}=\mathrm{e}^2\approx 7{,}39$. Or $\mathrm{e}^{ab}=\mathrm{e}^1\approx 2{,}72$, $\mathrm{e}^a+\mathrm{e}^b=2\mathrm{e}\approx 5{,}44$ et $\mathrm{e}^{a-b}=\mathrm{e}^0=1$.

**Étape 3 — Écarter les autres.** Les propositions B, C et D donnent des résultats différents de $\mathrm{e}^2$ dès que $a=b=1$. Elles sont donc fausses en général.

> **Conclusion.** La bonne réponse est la proposition A : « $\mathrm{e}^{a+b}$ ».`,
    r`**Étape 1 — Rappeler la positivité de l'exponentielle.** Pour tout réel $x$, la fonction exponentielle prend des valeurs strictement positives : $\mathrm{e}^x>0$. Sa courbe est donc entièrement située au-dessus de l'axe des abscisses.

**Étape 2 — Préciser.** La valeur $0$ n'est jamais atteinte par $\mathrm{e}^x$ pour $x$ réel fini : c'est seulement une limite quand $x$ tend vers $-\infty$.

**Étape 3 — Conclure.** L'affirmation « pour tout réel $x$, $\mathrm{e}^x>0$ » est donc vraie.

> **Conclusion.** La réponse est « vrai » : pour tout réel $x$, $\mathrm{e}^x>0$.`,
    r`**Étape 1 — Valider A.** Par la règle des puissances, $(\mathrm{e}^x)^2=\mathrm{e}^{x\times 2}=\mathrm{e}^{2x}$. La proposition A est vraie.

**Étape 2 — Valider C.** On a $\mathrm{e}^{x}\times\mathrm{e}^{x}=\mathrm{e}^{x+x}=\mathrm{e}^{2x}$. La proposition C est vraie.

**Étape 3 — Réfuter B et D.** Pour $x=1$, $\mathrm{e}^{x^2}=\mathrm{e}^1$ alors que $\mathrm{e}^{2x}=\mathrm{e}^2$ : ces valeurs sont différentes. B est fausse. De même $\mathrm{e}^{x}\times\mathrm{e}^{2x}=\mathrm{e}^{3x}$, qui vaut $\mathrm{e}^3$ pour $x=1$ et non $\mathrm{e}^2$ : D est fausse. Confondre $\mathrm{e}^{x^2}$ et $(\mathrm{e}^x)^2$ est une erreur fréquente.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $\mathrm{e}^{2x}$ » et la proposition C : « $\mathrm{e}^{x}\times\mathrm{e}^{x}$ ».`,
    r`**Étape 1 — Reconnaître la forme composée.** On a $f(x)=\mathrm{e}^{u(x)}$ avec $u(x)=3x$. La dérivée de $u$ est $u'(x)=3$.

**Étape 2 — Utiliser la formule.** On sait que $(\mathrm{e}^u)'=u'\,\mathrm{e}^u$. Donc, pour tout réel $x$, $f'(x)=3\,\mathrm{e}^{3x}$.

**Étape 3 — Évaluer en $0$.** On remplace $x$ par $0$ : $f'(0)=3\,\mathrm{e}^{0}=3\times 1=3$. Il ne faut pas oublier le facteur $u'=3$ dans la dérivée.

> **Conclusion.** La valeur cherchée est $\boxed{3}$.`,
    r`**Étape 1 — Poser $u(x)=x^2$.** On a $f(x)=\mathrm{e}^{u(x)}$ avec $u(x)=x^2$, dont la dérivée est $u'(x)=2x$.

**Étape 2 — Appliquer la formule $(\mathrm{e}^u)'=u'\,\mathrm{e}^u$.** On obtient $f'(x)=u'(x)\,\mathrm{e}^{u(x)}=2x\,\mathrm{e}^{x^2}$. C'est la proposition B.

**Étape 3 — Écarter les autres.** La proposition A oublie le facteur $u'=2x$. La proposition C remplace $u'$ par $x^2$, et la proposition D confond $\mathrm{e}^{x^2}$ avec $\mathrm{e}^{2x}$.

> **Conclusion.** La bonne réponse est la proposition B : « $2x\,\mathrm{e}^{x^2}$ ».`,
    r`**Étape 1 — Effectuer le changement de variable.** Posons $X=\mathrm{e}^x$. Alors $X>0$ et $\mathrm{e}^{2x}=(\mathrm{e}^x)^2=X^2$. L'équation devient $X^2-X-2=0$.

**Étape 2 — Résoudre le trinôme.** Le discriminant vaut $\Delta=(-1)^2-4\times 1\times(-2)=1+8=9$. Les racines sont $X=\frac{1-3}{2}=-1$ et $X=\frac{1+3}{2}=2$.

**Étape 3 — Écarter la racine interdite.** La condition $X=\mathrm{e}^x>0$ impose d'écarter $X=-1$. Il reste $X=2$, soit $\mathrm{e}^x=2$, qui donne l'unique solution $x=\ln 2$. L'équation admet donc une seule solution réelle.

> **Conclusion.** La valeur cherchée est $\boxed{1}$.`,
    r`**Étape 1 — Poser la forme composée.** La fonction $f(x)=\mathrm{e}^{x^2}$ s'écrit $\mathrm{e}^{u(x)}$ avec $u(x)=x^2$, donc $u'(x)=2x$.

**Étape 2 — Dériver.** Par la formule $(\mathrm{e}^u)'=u'\,\mathrm{e}^u$, on obtient $f'(x)=2x\,\mathrm{e}^{x^2}$, et non $\mathrm{e}^{x^2}$.

**Étape 3 — Donner un contrôle.** Par exemple en $x=0$, la dérivée vaut $2\times 0\times\mathrm{e}^0=0$, tandis que $\mathrm{e}^{0}=1$. Les deux fonctions ne coïncident pas : oublier le facteur $u'$ est la faute classique. L'affirmation est fausse.

> **Conclusion.** La réponse est « faux » : la dérivée de $x\mapsto\mathrm{e}^{x^2}$ est $x\mapsto 2x\,\mathrm{e}^{x^2}$.`,
    r`**Étape 1 — Valider A.** Posons $X=\mathrm{e}^x$. Comme $\mathrm{e}^{2x}=(\mathrm{e}^x)^2$, on a $\mathrm{e}^{2x}-\mathrm{e}^x-2=X^2-X-2$. L'équation devient bien $X^2-X-2=0$ : A est vraie.

**Étape 2 — Valider B.** Pour tout réel $x$, $\mathrm{e}^x>0$. La condition $X>0$ est donc stricte et indispensable : B est vraie.

**Étape 3 — Valider C et réfuter D.** Le discriminant vaut $\Delta=(-1)^2-4\times 1\times(-2)=9$, d'où les racines $X=\frac{1-3}{2}=-1$ et $X=\frac{1+3}{2}=2$. C est vraie. En revanche, $X=-1$ est négatif et ne peut pas être égal à $\mathrm{e}^x$ : il faut l'écarter. D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « L'équation devient $X^2-X-2=0$. », la proposition B : « On doit imposer $X>0$. » et la proposition C : « Les racines du trinôme sont $-1$ et $2$. ».`,
    r`**Étape 1 — Rappeler la limite en $-\infty$.** La fonction exponentielle est définie sur $\mathbb{R}$ et $\lim_{X\to-\infty}\mathrm{e}^X=0$. La droite d'équation $y=0$ est asymptote à sa courbe en $-\infty$.

**Étape 2 — Éviter la confusion.** La limite $+\infty$ correspond à $x\to+\infty$, pas à $x\to-\infty$. Les deux limites de l'exponentielle sont opposées selon le signe de l'infini.

**Étape 3 — Choisir la proposition.** Quand $x$ tend vers $-\infty$, $\mathrm{e}^x$ tend vers $0$ : c'est la proposition C.

> **Conclusion.** La bonne réponse est la proposition C : « $0$ ».`,
    r`**Étape 1 — Poser le changement de variable.** Soit $X=\mathrm{e}^x$, avec $X>0$. Alors $\mathrm{e}^{2x}=X^2$ et l'équation s'écrit $X^2-3X+2=0$.

**Étape 2 — Résoudre le trinôme.** On factorise : $X^2-3X+2=(X-1)(X-2)$. Les racines sont donc $X=1$ et $X=2$, qui sont toutes deux strictement positives.

**Étape 3 — Revenir à $x$.** $X=1$ donne $\mathrm{e}^x=1=\mathrm{e}^0$, soit $x=0$. $X=2$ donne $\mathrm{e}^x=2$, soit $x=\ln 2$. Ces deux réels sont distincts : l'équation possède deux solutions réelles.

> **Conclusion.** La valeur cherchée est $\boxed{2}$.`,
    r`**Étape 1 — Rappeler la positivité.** Pour tout réel $x$, on a $\mathrm{e}^x>0$. L'exponentielle ne prend jamais de valeur négative ni la valeur $0$.

**Étape 2 — Étudier l'équation.** Le membre de droite de $\mathrm{e}^x=-1$ est strictement négatif. L'égalité est donc impossible. De plus, $\ln(-1)$ n'existe pas car le logarithme n'est défini que sur $]0\,;\,+\infty[$.

**Étape 3 — Conclure.** L'équation $\mathrm{e}^x=-1$ n'admet aucune solution réelle. L'affirmation est vraie.

> **Conclusion.** La réponse est « vrai » : l'équation $\mathrm{e}^x=-1$ n'admet aucune solution réelle.`,
    r`**Étape 1 — Valider A et B.** On sait que $(\mathrm{e}^u)'=u'\,\mathrm{e}^u$. Toute primitive de $u'\mathrm{e}^u$ est donc de la forme $\mathrm{e}^u+C$, avec $C\in\mathbb{R}$ : A est vraie. En prenant $u(x)=x^2$, on a $u'(x)=2x$, donc les primitives de $2x\,\mathrm{e}^{x^2}$ sont $\mathrm{e}^{x^2}+C$ : B est vraie.

**Étape 2 — Réfuter C.** La fonction $x\mapsto\mathrm{e}^x$ est bien une primitive de $x\mapsto\mathrm{e}^x$, mais les primitives sont toutes les fonctions $x\mapsto\mathrm{e}^x+C$. Oublier la constante est l'erreur signalée : C est fausse.

**Étape 3 — Valider D.** Pour une intégrale définie $\int_a^b f(x)\,\mathrm{d}x=F(b)-F(a)$, la constante $C$ s'élimine dans la différence $(F(b)+C)-(F(a)+C)$. D est vraie.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Les primitives de $u'\mathrm{e}^u$ sont $\mathrm{e}^u+C$, où $C$ est une constante réelle. », la proposition B : « La fonction $x\mapsto\mathrm{e}^{x^2}+C$ est une primitive de $x\mapsto 2x\,\mathrm{e}^{x^2}$ sur $\mathbb{R}$, pour tout réel $C$. » et la proposition D : « Dans le calcul d'une intégrale définie, la constante d'intégration disparaît. ».`,
    r`**Étape 1 — Effectuer un changement de variable.** Posons $X=-x$. Quand $x$ tend vers $-\infty$, $X$ tend vers $+\infty$. On a $x\,\mathrm{e}^x=-X\,\mathrm{e}^{-X}=-\frac{X}{\mathrm{e}^X}$.

**Étape 2 — Utiliser les croissances comparées.** En $+\infty$, l'exponentielle l'emporte sur toute puissance : $\lim_{X\to+\infty}\frac{X}{\mathrm{e}^X}=0$. Donc $-\frac{X}{\mathrm{e}^X}$ tend aussi vers $0$.

**Étape 3 — Conclure.** Par composition, $\lim_{x\to-\infty}x\,\mathrm{e}^x=0$. C'est un résultat de cours à connaître pour lever les indéterminations en $-\infty$.

> **Conclusion.** La valeur cherchée est $\boxed{0}$.`,
    r`**Étape 1 — Identifier la forme $u'\mathrm{e}^u$.** Posons $u(x)=x^2$. Alors $u'(x)=2x$, donc $2x\,\mathrm{e}^{x^2}=u'(x)\,\mathrm{e}^{u(x)}$.

**Étape 2 — Intégrer.** Une primitive de $u'\mathrm{e}^u$ est $\mathrm{e}^u$. Les primitives de $2x\,\mathrm{e}^{x^2}$ sur $\mathbb{R}$ sont donc les fonctions $x\mapsto\mathrm{e}^{x^2}+C$, où $C$ parcourt $\mathbb{R}$.

**Étape 3 — Choisir la proposition.** La forme générale est $\mathrm{e}^{x^2}+C$, $C\in\mathbb{R}$ : c'est la proposition D. La proposition A oublie la constante, la proposition B a un facteur $2$ en trop, et la proposition C multiplie par $x^2$.

> **Conclusion.** La bonne réponse est la proposition D : « $x\mapsto\mathrm{e}^{x^2}+C$, $C\in\mathbb{R}$ ».`,
    r`**Étape 1 — Rappeler la limite.** Quand $x$ tend vers $-\infty$, on a $\mathrm{e}^x\to 0$. Cela signifie que $\mathrm{e}^x$ devient aussi petit que l'on veut, mais reste strictement positif.

**Étape 2 — Distinguer limite et valeur atteinte.** Pour tout réel $x$, $\mathrm{e}^x>0$. La valeur $0$ n'est donc jamais prise : c'est une limite, pas une valeur de la fonction.

**Étape 3 — Conclure.** Il n'existe aucun réel $x$ tel que $\mathrm{e}^x=0$. L'affirmation est fausse.

> **Conclusion.** La réponse est « faux » : la limite $0$ n'est jamais atteinte.`,
    r`**Étape 1 — Valider A.** La fonction exponentielle est dérivable sur $\mathbb{R}$ et sa dérivée est elle-même : $(\mathrm{e}^x)'=\mathrm{e}^x>0$. Une dérivée strictement positive assure que la fonction est strictement croissante : A est vraie.

**Étape 2 — Valider B et réfuter C.** La dérivée de l'exponentielle est $\mathrm{e}^x$, qui est elle-même croissante sur $\mathbb{R}$. Une fonction dont la dérivée est croissante est convexe : B est vraie. La croissance seule ne suffit pas à donner la convexité ; les deux propriétés se justifient séparément : C est fausse.

**Étape 3 — Valider D.** Posons $X=\mathrm{e}^x>0$. L'équation devient $X^2+X-2=0$, soit $(X-1)(X+2)=0$. Les racines sont $X=1$ et $X=-2$ ; on écarte $-2<0$. Il reste $X=1$, donc $\mathrm{e}^x=1=\mathrm{e}^0$ et $x=0$. D est vraie.

> **Conclusion.** Les bonnes réponses sont la proposition A : « La fonction exponentielle est croissante sur $\mathbb{R}$ car sa dérivée $\mathrm{e}^x$ est strictement positive. », la proposition B : « La fonction exponentielle est convexe sur $\mathbb{R}$ car sa dérivée $\mathrm{e}^x$ est croissante. » et la proposition D : « L'équation $\mathrm{e}^{2x}+\mathrm{e}^x-2=0$ a pour unique solution $x=0$. ».`,
    r`**Étape 1 — Dériver le produit.** On a $f(x)=x\,\mathrm{e}^x$. La règle du produit donne $f'(x)=1\times\mathrm{e}^x+x\times\mathrm{e}^x=(x+1)\mathrm{e}^x$.

**Étape 2 — Évaluer en $0$.** En remplaçant $x$ par $0$ : $f'(0)=(0+1)\mathrm{e}^0=1\times 1=1$.

**Étape 3 — Contrôler.** Le taux d'accroissement en $0$ vaut $\frac{f(h)-f(0)}{h}=\frac{h\,\mathrm{e}^h}{h}=\mathrm{e}^h$, qui tend vers $1$ quand $h$ tend vers $0$. Le résultat est cohérent.

> **Conclusion.** La valeur cherchée est $\boxed{1}$.`,
    r`**Étape 1 — Poser $X=\mathrm{e}^x$.** On doit imposer $X>0$. Comme $\mathrm{e}^{2x}=X^2$, l'équation $\mathrm{e}^{2x}+\mathrm{e}^x-2=0$ devient $X^2+X-2=0$.

**Étape 2 — Résoudre le trinôme.** On factorise $X^2+X-2=(X-1)(X+2)$. Les racines sont $X=1$ et $X=-2$. La condition $X>0$ impose d'écarter $X=-2$.

**Étape 3 — Revenir à $x$.** Il reste $X=1$, c'est-à-dire $\mathrm{e}^x=1=\mathrm{e}^0$, donc $x=0$. Cette solution est unique et vérifie $\mathrm{e}^{0}+\mathrm{e}^0-2=1+1-2=0$.

> **Conclusion.** La valeur cherchée est $\boxed{0}$.`,
    r`**Étape 1 — Rappeler la caractérisation de la convexité.** Une fonction deux fois dérivable est convexe sur un intervalle lorsque sa dérivée est croissante sur cet intervalle. Pour l'exponentielle, $f'(x)=\mathrm{e}^x$ et $f''(x)=\mathrm{e}^x>0$.

**Étape 2 — Justifier la croissance de la dérivée.** La dérivée de l'exponentielle est l'exponentielle elle-même, qui est strictement positive, donc strictement croissante. Ainsi $f'$ est croissante : la fonction exponentielle est convexe. C'est la proposition B.

**Étape 3 — Écarter les autres.** La croissance de $f$ (proposition A) ne donne que le signe de $f'$, pas celui de $f''$ : elle ne suffit pas à conclure à la convexité. La positivité (proposition C) et la valeur $\mathrm{e}^0=1$ (proposition D) ne sont pas les critères de convexité.

> **Conclusion.** La bonne réponse est la proposition B : « Parce que sa dérivée, la fonction exponentielle, est croissante sur $\mathbb{R}$. ».`,
  ],
  "tle-exponentielle-p10-s0": [
    r`**Étape 1 — Utiliser la limite de définition de $\mathrm{e}$.**
On sait que $\lim_{n\to+\infty}\left(1+\frac1n\right)^n=\mathrm{e}$. En prenant le logarithme, $n\ln\left(1+\frac1n\right)=\ln\left(\left(1+\frac1n\right)^n\right)$.

**Étape 2 — Passer à la limite.**
Comme la fonction $\ln$ est continue en $\mathrm{e}>0$, on obtient $n\ln\left(1+\frac1n\right)\to\ln\mathrm{e}=1$.

**Étape 3 — Conclure.**
La limite cherchée est $1$.

> **Conclusion.** La valeur cherchée est $\boxed{1}$.`,
    r`**Étape 1 — Reconnaître la limite de référence.**
La suite $\left(1+\frac1n\right)^n$ est la suite classique qui définit le nombre $\mathrm{e}$. Son étude par encadrement donne $\left(1+\frac1n\right)^n\to\mathrm{e}$.

**Étape 2 — Identifier la proposition.**
La limite est $\mathrm{e}$, ce qui correspond à la proposition A. Les valeurs $1$, $+\infty$ et $0$ sont incorrectes.

**Étape 3 — Conclure.**
La bonne réponse est la proposition A.

> **Conclusion.** La bonne réponse est la proposition A : « $\mathrm{e}$ ».`,
    r`**Étape 1 — Rappeler le résultat du cours.**
Pour tout entier $n\ge1$, on encadre $\left(1+\frac1n\right)^n$ entre $\mathrm{e}^{1-\frac{1}{2n}}$ et $\mathrm{e}$. Les deux bornes tendent vers $\mathrm{e}$.

**Étape 2 — Appliquer le théorème d'encadrement.**
Par le théorème des gendarmes, on obtient $\lim_{n\to+\infty}\left(1+\frac1n\right)^n=\mathrm{e}$. L'égalité proposée est donc vraie.

**Étape 3 — Conclure.**
La réponse est positive.

> **Conclusion.** La réponse est « oui » : on a bien $\lim_{n\to+\infty}\left(1+\frac1n\right)^n=\mathrm{e}$.`,
    r`**Étape 1 — Étudier l'expression.**
On reconnaît $1-\frac{1}{2n}$, qui est la borne inférieure apparaissant dans la démonstration de la limite de $\left(1+\frac1n\right)^n$.

**Étape 2 — Passer à la limite.**
Quand $n\to+\infty$, le terme $\frac{1}{2n}$ tend vers $0$. Par différence, $1-\frac{1}{2n}$ tend vers $1-0=1$.

**Étape 3 — Conclure.**
La limite cherchée est $1$.

> **Conclusion.** La valeur cherchée est $\boxed{1}$.`,
    r`**Étape 1 — Étudier la fonction $h(t)=t-\ln(1+t)$.**
Pour $t\ge0$, on a $h'(t)=1-\frac{1}{1+t}=\frac{t}{1+t}\ge0$ et $h(0)=0$. La fonction $h$ est donc croissante et positive sur $[0;+\infty[$.

**Étape 2 — En déduire l'inégalité.**
Ainsi $t-\ln(1+t)\ge0$, c'est-à-dire $\ln(1+t)\le t$ pour tout $t\ge0$. Cela correspond à la proposition A.

**Étape 3 — Conclure.**
La bonne réponse est la proposition A.

> **Conclusion.** La bonne réponse est la proposition A : « $\ln(1+t)\le t$ ».`,
    r`**Étape 1 — Remplacer $n$ par $2$.**
Dans l'expression $1-\frac{1}{2n}$, on remplace $n$ par $2$ : on obtient $1-\frac{1}{2\times2}$.

**Étape 2 — Calculer.**
On a $1-\frac{1}{4}=\frac34=0{,}75$. Cette valeur est bien comprise entre $0$ et $1$, comme prévu pour une borne inférieure.

**Étape 3 — Conclure.**
La valeur cherchée est $0{,}75$. On peut vérifier que pour $n=2$, la borne inférieure de l'encadrement de $\left(1+\frac12\right)^2$ vaut bien $0{,}75$, valeur cohérente avec la limite $1$ obtenue quand $n$ grandit.

> **Conclusion.** La valeur cherchée est $\boxed{0{,}75}$.`,
    r`**Étape 1 — Étudier la fonction $k(t)=\ln(1+t)-t+\frac{t^2}{2}$.**
Pour $t\ge0$, on a $k'(t)=\frac{1}{1+t}-1+t$. En mettant au même dénominateur, $k'(t)=\frac{t^2}{1+t}\ge0$.

**Étape 2 — En déduire l'inégalité.**
Comme $k(0)=0$ et que $k$ est croissante, on a $k(t)\ge0$, c'est-à-dire $\ln(1+t)\ge t-\frac{t^2}{2}$ pour tout $t\ge0$. Cela correspond à la proposition C.

**Étape 3 — Conclure.**
La bonne réponse est la proposition C. On peut vérifier que $k'(t)$ est bien positive sur $[0;+\infty[$ puisque $t^2\ge0$ et $1+t>0$, ce qui justifie la croissance de $k$.

> **Conclusion.** La bonne réponse est la proposition C : « $\ln(1+t)\ge t-\frac{t^2}{2}$ ».`,
    r`**Étape 1 — Utiliser l'étude de $h(t)=t-\ln(1+t)$.**
Pour $t\ge0$, on a $h'(t)=\frac{t}{1+t}\ge0$ et $h(0)=0$. La fonction $h$ est donc croissante etpositive sur $[0;+\infty[$.

**Étape 2 — Conclure.**
Ainsi $h(t)\ge0$, ce qui donne $\ln(1+t)\le t$ pour tout $t\ge0$. L'inégalité proposée est vraie.

**Étape 3 — Conclure.**
La réponse est positive.

> **Conclusion.** La réponse est « oui » : on a bien $\ln(1+t)\le t$ pour tout $t\ge0$.`,
    r`**Étape 1 — Vérifier A et B.**
A est vraie : c'est l'inégalité obtenue par étude de $h(t)=t-\ln(1+t)$. B est vraie : c'est l'inégalité obtenue par étude de $k(t)=\ln(1+t)-t+\frac{t^2}{2}$.

**Étape 2 — Vérifier C et réfuter D.**
C est vraie : en prenant $t=\frac1n>0$, les deux inégalités donnent $1-\frac{1}{2n}\le n\ln\left(1+\frac1n\right)\le1$. D est fausse : l'encadrement conduit à une limite égale à $\mathrm{e}$ et non à $0$.

**Étape 3 — Conclure.**
Les affirmations A, B et C sont vraies, D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « pour tout $t\ge0$, $\ln(1+t)\le t$ », la proposition B : « pour tout $t\ge0$, $\ln(1+t)\ge t-\frac{t^2}{2}$ » et la proposition C : « pour tout $n\ge1$, $1-\frac{1}{2n}\le n\ln\left(1+\frac1n\right)\le1$ ».`,
    r`**Étape 1 — Dériver $h$.**
On a $h(t)=t-\ln(1+t)$. La dérivée de $t$ vaut $1$ et celle de $\ln(1+t)$ vaut $\frac{1}{1+t}$.

**Étape 2 — Simplifier.**
Ainsi $h'(t)=1-\frac{1}{1+t}=\frac{1+t-1}{1+t}=\frac{t}{1+t}$. Cette expression correspond à la proposition B. On peut vérifier que $h'(t)\ge0$ pour tout $t\ge0$, ce qui est cohérent avec la croissance de $h$ utilisée pour démontrer $\ln(1+t)\le t$.

**Étape 3 — Conclure.**
La bonne réponse est la proposition B.

> **Conclusion.** La bonne réponse est la proposition B : « $\frac{t}{1+t}$ ».`,
    r`**Étape 1 — Simplifier l'expression.**
Pour $n\ge1$, on a $\ln\left(\left(1+\frac1n\right)^n\right)=n\ln\left(1+\frac1n\right)$. En divisant par $n$, l'expression étudiée vaut $\ln\left(1+\frac1n\right)$.

**Étape 2 — Passer à la limite.**
Quand $n\to+\infty$, $\frac1n\to0$, donc $1+\frac1n\to1$. Par continuité de $\ln$ en $1$, on obtient $\ln\left(1+\frac1n\right)\to\ln1=0$.

**Étape 3 — Conclure.**
La limite cherchée est $0$. On peut vérifier que l'expression initiale se simplifie bien par la propriété $\ln(a^n)=n\ln a$ pour $a=1+\frac1n>0$, avant de diviser par $n$.

> **Conclusion.** La valeur cherchée est $\boxed{0}$.`,
    r`**Étape 1 — Dériver $k$.**
On a $k(t)=\ln(1+t)-t+\frac{t^2}{2}$. Donc $k'(t)=\frac{1}{1+t}-1+t$.

**Étape 2 — Simplifier.**
En mettant au même dénominateur $1+t$, on obtient $k'(t)=\frac{1-(1+t)+t(1+t)}{1+t}=\frac{t^2}{1+t}$. Cela correspond à la proposition B. On peut vérifier que $k'(t)\ge0$ pour tout $t\ge0$, ce qui est cohérent avec la croissance de $k$ utilisée pour démontrer l'inégalité $\ln(1+t)\ge t-\frac{t^2}{2}$.

**Étape 3 — Conclure.**
La bonne réponse est la proposition B.

> **Conclusion.** La bonne réponse est la proposition B : « $\frac{t^2}{1+t}$ ».`,
    r`**Étape 1 — Vérifier la première inégalité.**
La fonction $h(t)=t-\ln(1+t)$ a pour dérivée $\frac{t}{1+t}\ge0$ sur $[0;+\infty[$ et $h(0)=0$. Donc $\ln(1+t)\le t$.

**Étape 2 — Vérifier la seconde inégalité.**
La fonction $k(t)=\ln(1+t)-t+\frac{t^2}{2}$ a pour dérivée $\frac{t^2}{1+t}\ge0$ sur $[0;+\infty[$ et $k(0)=0$. Donc $\ln(1+t)\ge t-\frac{t^2}{2}$.

**Étape 3 — Conclure.**
Les deux inégalités sont vraies pour tout $t\ge0$. La réponse est positive.

> **Conclusion.** La réponse est « oui » : les inégalités $\ln(1+t)\le t$ et $\ln(1+t)\ge t-\frac{t^2}{2}$ sont vraies pour tout $t\ge0$.`,
    r`**Étape 1 — Vérifier A et B.**
A est vraie : $h'(t)=\frac{t}{1+t}\ge0$ et $h(0)=0$ donnent $h(t)\ge0$, donc $\ln(1+t)\le t$. B est vraie : $k'(t)=\frac{t^2}{1+t}\ge0$ et $k(0)=0$ donnent $k(t)\ge0$, donc $\ln(1+t)\ge t-\frac{t^2}{2}$.

**Étape 2 — Vérifier C et réfuter D.**
C est vraie : avec $t=\frac1n$, on a $t-\frac{t^2}{2}=\frac1n-\frac{1}{2n^2}$ ; en multipliant par $n>0$, on obtient $1-\frac{1}{2n}\le n\ln\left(1+\frac1n\right)\le1$. D est fausse : $1-\frac{1}{2n}\to1$ quand $n\to+\infty$ et non $0$.

**Étape 3 — Conclure.**
Les affirmations A, B et C sont vraies, D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $h'(t)=\frac{t}{1+t}\ge0$ et $h(0)=0$ donnent $\ln(1+t)\le t$ », la proposition B : « $k'(t)=\frac{t^2}{1+t}\ge0$ et $k(0)=0$ donnent $\ln(1+t)\ge t-\frac{t^2}{2}$ » et la proposition C : « en prenant $t=\frac1n$ et en multipliant par $n$, on obtient $1-\frac{1}{2n}\le n\ln\left(1+\frac1n\right)\le1$ ».`,
    r`**Étape 1 — Utiliser la limite de la suite.**
On sait que $\left(1+\frac1n\right)^n\to\mathrm{e}$ quand $n\to+\infty$. Le numérateur tend donc vers $\mathrm{e}$ et le dénominateur est la constante $\mathrm{e}>0$.

**Étape 2 — Calculer le quotient.**
Par quotient des limites, $\frac{\left(1+\frac1n\right)^n}{\mathrm{e}}\to\frac{\mathrm{e}}{\mathrm{e}}=1$.

**Étape 3 — Conclure.**
La limite cherchée est $1$.

> **Conclusion.** La valeur cherchée est $\boxed{1}$.`,
    r`**Étape 1 — Séparer les facteurs.**
Pour $n\ge1$, on écrit $\frac1n\left(1+\frac1n\right)^n=\frac1n\times\left(1+\frac1n\right)^n$.

**Étape 2 — Passer à la limite.**
Quand $n\to+\infty$, $\frac1n\to0$ et $\left(1+\frac1n\right)^n\to\mathrm{e}$. Par produit des limites, le produit tend vers $0\times\mathrm{e}=0$.

**Étape 3 — Conclure.**
La limite cherchée est $0$.

> **Conclusion.** La valeur cherchée est $\boxed{0}$.`,
    r`**Étape 1 — Reprendre l'encadrement.**
La majoration $n\ln\left(1+\frac1n\right)\le1$ donne, en appliquant l'exponentielle croissante, $\left(1+\frac1n\right)^n\le\mathrm{e}$. La minoration donne de même $\mathrm{e}^{1-\frac{1}{2n}}\le\left(1+\frac1n\right)^n$.

**Étape 2 — Identifier la proposition.**
L'encadrement est donc $\mathrm{e}^{1-\frac{1}{2n}}\le\left(1+\frac1n\right)^n\le\mathrm{e}$, ce qui correspond à la proposition D. Les autres propositions inversent les bornes ou oublient l'exponentielle.

**Étape 3 — Conclure.**
La bonne réponse est la proposition D.

> **Conclusion.** La bonne réponse est la proposition D : « $\mathrm{e}^{1-\frac{1}{2n}}\le\left(1+\frac1n\right)^n\le\mathrm{e}$ ».`,
    r`**Étape 1 — Vérifier les hypothèses du théorème.**
Pour tout $n\ge1$, on a l'encadrement $\mathrm{e}^{1-\frac{1}{2n}}\le\left(1+\frac1n\right)^n\le\mathrm{e}$. De plus, $\lim_{n\to+\infty}\mathrm{e}^{1-\frac{1}{2n}}=\mathrm{e}$ car $1-\frac{1}{2n}\to1$ et l'exponentielle est continue.

**Étape 2 — Appliquer le théorème d'encadrement.**
La borne supérieure est constante égale à $\mathrm{e}$ et la borne inférieure tend vers $\mathrm{e}$. Par le théorème des gendarmes, la suite encadrée tend vers $\mathrm{e}$.

**Étape 3 — Conclure.**
La réponse est positive.

> **Conclusion.** La réponse est « oui » : le théorème d'encadrement permet de conclure que $\left(1+\frac1n\right)^n\to\mathrm{e}$.`,
    r`**Étape 1 — Vérifier A et B.**
A est vraie : $1-\frac{1}{2n}\to1$ et l'exponentielle est continue, donc $\mathrm{e}^{1-\frac{1}{2n}}\to\mathrm{e}^1=\mathrm{e}$. B est vraie : la majoration issue de $\ln(1+t)\le t$ donne directement $\left(1+\frac1n\right)^n\le\mathrm{e}$.

**Étape 2 — Vérifier C et réfuter D.**
C est vraie : les deux bornes tendent vers $\mathrm{e}$, donc par encadrement la suite tend vers $\mathrm{e}$. D est fausse : la suite est majorée par $\mathrm{e}$, elle ne peut pas tendre vers $+\infty$.

**Étape 3 — Conclure.**
Les affirmations A, B et C sont vraies, D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « la borne inférieure $\mathrm{e}^{1-\frac{1}{2n}}$ tend vers $\mathrm{e}$ », la proposition B : « la borne supérieure est constante égale à $\mathrm{e}$ » et la proposition C : « par encadrement, $\left(1+\frac1n\right)^n\to\mathrm{e}$ ».`,
    r`**Étape 1 — Utiliser la limite de la suite.**
On sait que $\left(1+\frac1n\right)^n\to\mathrm{e}$ quand $n\to+\infty$. Le numérateur est la constante $\mathrm{e}$ et le dénominateur tend vers $\mathrm{e}>0$.

**Étape 2 — Calculer le quotient.**
Par quotient des limites, $\frac{\mathrm{e}}{\left(1+\frac1n\right)^n}\to\frac{\mathrm{e}}{\mathrm{e}}=1$.

**Étape 3 — Conclure.**
La limite cherchée est $1$.

> **Conclusion.** La valeur cherchée est $\boxed{1}$.`,
  ],
  "tle-exponentielle-p10-s3": [
    r`**Étape 1 — Écrire $2^x$ avec la base $\mathrm{e}$.**
Par définition, pour tout réel $x$, $2^x=\mathrm{e}^{x\ln2}$. Or $\ln2>0$, donc $x\ln2\to-\infty$ quand $x\to-\infty$.

**Étape 2 — Passer à la limite.**
On sait que $\lim_{u\to-\infty}\mathrm{e}^u=0$. En posant $u=x\ln2$, on obtient $\mathrm{e}^{x\ln2}\to0$.

**Étape 3 — Conclure.**
La limite cherchée est $0$. On peut vérifier que $2^x>0$ pour tout $x$, ce qui est cohérent avec une limite nulle par valeurs positives.

> **Conclusion.** La valeur cherchée est $\boxed{0}$.`,
    r`**Étape 1 — Rappeler la définition.**
Pour $a>0$ et $a\ne1$, la fonction exponentielle de base $a$ est définie sur $\mathbb{R}$ par $a^x=\mathrm{e}^{x\ln a}$.

**Étape 2 — Identifier la proposition.**
Cette définition correspond à la proposition B, qui est $\mathrm{e}^{x\ln a}$. Les propositions A, C et D sont incorrectes : elles placent $\ln$ au mauvais endroit ou remplacent l'exponentielle par un produit.

**Étape 3 — Conclure.**
La bonne réponse est la proposition B.

> **Conclusion.** La bonne réponse est la proposition B : « $a^x=\mathrm{e}^{x\ln a}$ ».`,
    r`**Étape 1 — Appliquer la définition.**
Pour $a=2>0$ et $a\ne1$, la définition de l'exponentielle de base $a$ donne $2^x=\mathrm{e}^{x\ln2}$ pour tout réel $x$.

**Étape 2 — Vérifier auprès d'un exemple.**
Pour $x=1$, on a $\mathrm{e}^{\ln2}=2$, ce qui est cohérent. Pour $x=0$, on obtient $\mathrm{e}^0=1=2^0$.

**Étape 3 — Conclure.**
L'égalité proposée est vraie pour tout réel $x$, la réponse est positive. On peut vérifier que $\ln2$ est bien le logarithme de la base $2$.

> **Conclusion.** La réponse est « oui » : on a bien $2^x=\mathrm{e}^{x\ln2}$ pour tout réel $x$.`,
    r`**Étape 1 — Écrire l'équation avec la base $\mathrm{e}$.**
L'équation $2^x=1$ équivaut à $\mathrm{e}^{x\ln2}=1$. Or $1=\mathrm{e}^0$, donc $\mathrm{e}^{x\ln2}=\mathrm{e}^0$.

**Étape 2 — Utiliser l'injectivité de l'exponentielle.**
La fonction exponentielle est strictement croissante donc injective : $x\ln2=0$. Comme $\ln2\ne0$, on obtient $x=0$.

**Étape 3 — Conclure.**
La solution de l'équation est $x=0$. On peut vérifier que $2^0=1$.

> **Conclusion.** La valeur cherchée est $\boxed{0}$.`,
    r`**Étape 1 — Appliquer la définition.**
Pour tout réel $a>0$, on a $a^0=\mathrm{e}^{0\times\ln a}$. Or $0\times\ln a=0$ pour toute valeur de $\ln a$.

**Étape 2 — Calculer.**
Ainsi $a^0=\mathrm{e}^0=1$. Cette valeur correspond à la proposition C. Les propositions A, B et D donnent $0$, $a$ ou $\ln a$, qui sont incorrectes en général.

**Étape 3 — Conclure.**
La bonne réponse est la proposition C.

> **Conclusion.** La bonne réponse est la proposition C : « $1$ ».`,
    r`**Étape 1 — Écrire $\left(\frac12\right)^x$ avec la base $\mathrm{e}$.**
On a $\frac12=\mathrm{e}^{\ln(1/2)}=\mathrm{e}^{-\ln2}$. Donc $\left(\frac12\right)^x=\mathrm{e}^{-x\ln2}$.

**Étape 2 — Passer à la limite.**
Quand $x\to+\infty$, $-x\ln2\to-\infty$ car $\ln2>0$. Par conséquent $\mathrm{e}^{-x\ln2}\to0$.

**Étape 3 — Conclure.**
La limite cherchée est $0$. On peut vérifier que la fonction $x\mapsto\left(\frac12\right)^x$ est décroissante et minorée par $0$, ce qui est cohérent.

> **Conclusion.** La valeur cherchée est $\boxed{0}$.`,
    r`**Étape 1 — Dériver la forme exponentielle.**
On écrit $a^x=\mathrm{e}^{x\ln a}$. La dérivée de $\mathrm{e}^{u(x)}$ est $u'(x)\mathrm{e}^{u(x)}$, avec ici $u(x)=x\ln a$ et $u'(x)=\ln a$.

**Étape 2 — Simplifier.**
On obtient donc $(a^x)'=(\ln a)\mathrm{e}^{x\ln a}=(\ln a)a^x$. Cette expression correspond à la proposition A.

**Étape 3 — Conclure.**
Les propositions B, C et D sont incorrectes : elles oublient le facteur $\ln a$ ou appliquent à tort la règle des puissances. La bonne réponse est la proposition A.

> **Conclusion.** La bonne réponse est la proposition A : « $(\ln a)\,a^x$ ».`,
    r`**Étape 1 — Utiliser la définition.**
On a $\left(\frac12\right)^x=\mathrm{e}^{x\ln(1/2)}$. Or $\ln(1/2)=-\ln2$, donc $\left(\frac12\right)^x=\mathrm{e}^{-x\ln2}$.

**Étape 2 — Passer à la limite.**
Comme $\ln2>0$, $-x\ln2\to-\infty$ quand $x\to+\infty$. La fonction exponentielle tend vers $0$ en $-\infty$, donc $\mathrm{e}^{-x\ln2}\to0$.

**Étape 3 — Conclure.**
L'égalité proposée est vraie et la réponse est positive. On peut vérifier que $\frac12<1$, donc la suite géométrique de raison $\frac12$ tend bien vers $0$.

> **Conclusion.** La réponse est « oui » : on a bien $\lim_{x\to+\infty}\left(\frac12\right)^x=0$.`,
    r`**Étape 1 — Vérifier A, B et C.**
A est vraie : $\mathrm{e}^{(x+y)\ln a}=\mathrm{e}^{x\ln a}\mathrm{e}^{y\ln a}=a^x a^y$. B est vraie : $(a^x)^y=\mathrm{e}^{y\ln(a^x)}=\mathrm{e}^{xy\ln a}=a^{xy}$. C est vraie : $(ab)^x=\mathrm{e}^{x(\ln a+\ln b)}=\mathrm{e}^{x\ln a}\mathrm{e}^{x\ln b}=a^x b^x$.

**Étape 2 — Réfuter D.**
D est fausse : en prenant $a=2$, $x=1$ et $y=1$, on a $a^{x+y}=2^2=4$ alors que $a^x+a^y=2+2=4$ ; mais avec $x=1$ et $y=2$, $2^3=8$ alors que $2+4=6$. Les règles d'addition des exposants sont multiplicatives, pas additives.

**Étape 3 — Conclure.**
Les affirmations A, B et C sont vraies, D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $a^{x+y}=a^x a^y$ », la proposition B : « $(a^x)^y=a^{xy}$ » et la proposition C : « $(ab)^x=a^x b^x$ ».`,
    r`**Étape 1 — Étudier le signe de la dérivée.**
Pour $0<a<1$, on a $\ln a<0$. La dérivée de $x\mapsto a^x$ est $x\mapsto(\ln a)a^x$. Comme $a^x>0$ pour tout réel $x$, cette dérivée est strictement négative.

**Étape 2 — Conclure sur les variations.**
Une fonction dont la dérivée est strictement négative sur $\mathbb{R}$ est strictement décroissante. Cela correspond à la proposition B.

**Étape 3 — Conclure.**
Les propositions A, C et D sont incorrectes. La bonne réponse est la proposition B.

> **Conclusion.** La bonne réponse est la proposition B : « strictement décroissante sur $\mathbb{R}$ ».`,
    r`**Étape 1 — Écrire $4^{1/2}$ avec la base $\mathrm{e}$.**
Par définition, $4^{1/2}=\mathrm{e}^{\frac12\ln4}$. Or $\ln4=\ln(2^2)=2\ln2$, donc $\frac12\ln4=\ln2$.

**Étape 2 — Calculer.**
Ainsi $4^{1/2}=\mathrm{e}^{\ln2}=2$. On peut aussi écrire $4=2^2$ et utiliser $(2^2)^{1/2}=2^{2\times\frac12}=2^1=2$.

**Étape 3 — Conclure.**
La valeur cherchée est $2$. On peut vérifier que $2^2=4$, donc $2$ est bien la racine carrée de $4$, ce qui confirme le calcul par les exposants.

> **Conclusion.** La valeur cherchée est $\boxed{2}$.`,
    r`**Étape 1 — Écrire $2^x$ avec la base $\mathrm{e}$.**
On a $2^x=\mathrm{e}^{x\ln2}$. La dérivée de $\mathrm{e}^{u}$ est $u'\mathrm{e}^{u}$ avec $u(x)=x\ln2$, donc $u'(x)=\ln2$.

**Étape 2 — Calculer la dérivée.**
On obtient $(2^x)'=(\ln2)\mathrm{e}^{x\ln2}=(\ln2)2^x$. Cette expression correspond à la proposition C.

**Étape 3 — Conclure.**
Les propositions A, B et D sont incorrectes : elles oublient le facteur $\ln2$ ou confondent avec la dérivée de $x^n$. La bonne réponse est la proposition C.

> **Conclusion.** La bonne réponse est la proposition C : « $(\ln2)\,2^x$ ».`,
    r`**Étape 1 — Écrire le quotient avec la base $\mathrm{e}$.**
Pour $x>0$, on a $\frac{2^x}{x}=\frac{\mathrm{e}^{x\ln2}}{x}$. Posons $u=x\ln2$. Quand $x\to+\infty$, $u\to+\infty$ et $x=\frac{u}{\ln2}$.

**Étape 2 — Utiliser la croissance comparée.**
Ainsi $\frac{2^x}{x}=\ln2\times\frac{\mathrm{e}^u}{u}$. Or $\lim_{u\to+\infty}\frac{\mathrm{e}^u}{u}=+\infty$ et $\ln2>0$, donc le quotient tend vers $+\infty$.

**Étape 3 — Conclure.**
L'égalité proposée est vraie, la réponse est positive. On peut vérifier que $2^x$ croît beaucoup plus vite que $x$.

> **Conclusion.** La réponse est « oui » : on a bien $\lim_{x\to+\infty}\frac{2^x}{x}=+\infty$.`,
    r`**Étape 1 — Vérifier A et B.**
A est vraie : pour $a>1$, $\ln a>0$, donc la dérivée $(\ln a)a^x$ est strictement positive et $x\mapsto a^x$ est strictement croissante. B est vraie : pour $0<a<1$, $\ln a<0$, donc la dérivée est strictement négative et la fonction est strictement décroissante.

**Étape 2 — Vérifier C et réfuter D.**
C est vraie : en dérivant $a^x=\mathrm{e}^{x\ln a}$, on obtient $(\ln a)\mathrm{e}^{x\ln a}=(\ln a)a^x$. D est fausse : pour $a>1$, $\frac{a^x}{x}=\ln a\times\frac{\mathrm{e}^{x\ln a}}{x\ln a}\to+\infty$ et non $0$.

**Étape 3 — Conclure.**
Les affirmations A, B et C sont vraies, D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « pour tout $a>1$, $x\mapsto a^x$ est strictement croissante sur $\mathbb{R}$ », la proposition B : « pour tout $0<a<1$, $x\mapsto a^x$ est strictement décroissante sur $\mathbb{R}$ » et la proposition C : « la dérivée de $x\mapsto a^x$ est $x\mapsto(\ln a)a^x$ ».`,
    r`**Étape 1 — Changer de variable.**
Pour $x>0$, on écrit $\frac{x}{2^x}=\frac{x}{\mathrm{e}^{x\ln2}}$. Posons $u=x\ln2$ ; alors $u\to+\infty$ et $x=\frac{u}{\ln2}$.

**Étape 2 — Utiliser la limite de référence.**
On obtient $\frac{x}{2^x}=\frac{1}{\ln2}\times\frac{u}{\mathrm{e}^u}$. Or $\lim_{u\to+\infty}\frac{u}{\mathrm{e}^u}=0$, donc le quotient tend vers $0$.

**Étape 3 — Conclure.**
La limite cherchée est $0$. On peut vérifier que $\frac{x}{2^x}>0$ pour $x>0$, ce qui est cohérent avec une limite nulle.

> **Conclusion.** La valeur cherchée est $\boxed{0}$.`,
    r`**Étape 1 — Changer de variable.**
Pour $x>0$, on écrit $\frac{x^2}{2^x}=\frac{x^2}{\mathrm{e}^{x\ln2}}$. Posons $u=x\ln2$ ; alors $u\to+\infty$ et $x=\frac{u}{\ln2}$.

**Étape 2 — Utiliser la croissance comparée.**
On obtient $\frac{x^2}{2^x}=\frac{1}{(\ln2)^2}\times\frac{u^2}{\mathrm{e}^u}$. Or $\lim_{u\to+\infty}\frac{u^2}{\mathrm{e}^u}=0$, donc le quotient tend vers $0$.

**Étape 3 — Conclure.**
La limite cherchée est $0$. On peut vérifier que l'exponentielle l'emporte sur toute puissance, ici le carré.

> **Conclusion.** La valeur cherchée est $\boxed{0}$.`,
    r`**Étape 1 — Écrire $2^x$ avec la base $\mathrm{e}$.**
On a $\frac{2^x}{x^n}=\frac{\mathrm{e}^{x\ln2}}{x^n}$ pour $x>0$. Posons $u=x\ln2$ ; alors $u\to+\infty$ et $x=\frac{u}{\ln2}$.

**Étape 2 — Utiliser la croissance comparée.**
Ainsi $\frac{2^x}{x^n}=(\ln2)^n\frac{\mathrm{e}^u}{u^n}$. Or, pour tout entier $n\ge1$, $\lim_{u\to+\infty}\frac{\mathrm{e}^u}{u^n}=+\infty$. Comme $(\ln2)^n>0$, le quotient tend vers $+\infty$.

**Étape 3 — Conclure.**
La limite vaut $+\infty$, ce qui correspond à la proposition D. Les valeurs $0$, $1$ et $\ln2$ sont incorrectes.

> **Conclusion.** La bonne réponse est la proposition D : « $+\infty$ ».`,
    r`**Étape 1 — Écrire avec la base $\mathrm{e}$.**
On a $\frac{(3/2)^x}{x^2}=\frac{\mathrm{e}^{x\ln(3/2)}}{x^2}$. Posons $u=x\ln(3/2)$. Comme $\frac32>1$, on a $\ln(3/2)>0$, donc $u\to+\infty$ quand $x\to+\infty$.

**Étape 2 — Utiliser la croissance comparée.**
En remplaçant $x=\frac{u}{\ln(3/2)}$, on obtient $\frac{(3/2)^x}{x^2}=(\ln(3/2))^2\frac{\mathrm{e}^u}{u^2}$. Or $\frac{\mathrm{e}^u}{u^2}\to+\infty$, donc le quotient tend vers $+\infty$.

**Étape 3 — Conclure.**
L'égalité proposée est vraie, la réponse est positive. On peut vérifier que la base $\frac32$ est strictement supérieure à $1$.

> **Conclusion.** La réponse est « oui » : on a bien $\lim_{x\to+\infty}\frac{(3/2)^x}{x^2}=+\infty$.`,
    r`**Étape 1 — Vérifier A et B.**
A est vraie : c'est la définition de l'exponentielle de base $2$, avec $2>0$ et $2\ne1$. B est vraie : pour $n\ge1$, $2^x=\mathrm{e}^{x\ln2}$ et $\ln2>0$, donc $\frac{2^x}{x^n}\to+\infty$ par croissance comparée.

**Étape 2 — Vérifier C et réfuter D.**
C est vraie : pour $0<a<1$, on a $\ln a<0$, donc $a^x=\mathrm{e}^{x\ln a}\to0$ quand $x\to+\infty$. D est fausse : la limite est $0$ et non $+\infty$, car $\ln a<0$.

**Étape 3 — Conclure.**
Les affirmations A, B et C sont vraies, D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $2^x=\mathrm{e}^{x\ln2}$ pour tout réel $x$ », la proposition B : « pour tout entier $n\ge1$, $\lim_{x\to+\infty}\frac{2^x}{x^n}=+\infty$ » et la proposition C : « pour tout $0<a<1$, $\lim_{x\to+\infty}a^x=0$ ».`,
    r`**Étape 1 — Décomposer le quotient.**
Pour tout réel $x$, on a $\frac{2^x-x^3}{2^x}=1-\frac{x^3}{2^x}$. Il suffit donc d'étudier la limite de $\frac{x^3}{2^x}$ en $+\infty$.

**Étape 2 — Utiliser la croissance comparée.**
Avec $u=x\ln2\to+\infty$, on a $\frac{x^3}{2^x}=\frac{1}{(\ln2)^3}\frac{u^3}{\mathrm{e}^u}\to0$ par croissances comparées. Donc $1-\frac{x^3}{2^x}\to1-0=1$.

**Étape 3 — Conclure.**
La limite cherchée est $1$. On peut vérifier que le terme $\frac{x^3}{2^x}$ devient négligeable devant $1$ quand $x$ grandit.

> **Conclusion.** La valeur cherchée est $\boxed{1}$.`,
  ],
  "tle-exponentielle-p10-s5": [
    r`**Étape 1 — Reconnaître une suite géométrique.**
La suite $u_n=\left(\frac12\right)^n$ est géométrique de raison $q=\frac12$. On a $0<q<1$, donc $\ln q<0$.

**Étape 2 — Écrire avec l'exponentielle.**
On a $u_n=\mathrm{e}^{n\ln(1/2)}=\mathrm{e}^{-n\ln2}$. Quand $n\to+\infty$, $-n\ln2\to-\infty$, donc $\mathrm{e}^{-n\ln2}\to0$.

**Étape 3 — Conclure.**
La limite cherchée est $0$. On peut vérifier que la suite est décroissante et minorée par $0$.

> **Conclusion.** La valeur cherchée est $\boxed{0}$.`,
    r`**Étape 1 — Écrire la suite avec la base $\mathrm{e}$.**
Pour $q>1$ et $u_0>0$, on a $u_n=u_0q^n=u_0\mathrm{e}^{n\ln q}$. Comme $q>1$, on a $\ln q>0$.

**Étape 2 — Passer à la limite.**
Quand $n\to+\infty$, $n\ln q\to+\infty$, donc $\mathrm{e}^{n\ln q}\to+\infty$. Par produit par $u_0>0$, on obtient $u_n\to+\infty$.

**Étape 3 — Conclure.**
La limite est $+\infty$, ce qui correspond à la proposition B. Les valeurs $0$, $1$ et $-\infty$ sont incorrectes.

> **Conclusion.** La bonne réponse est la proposition B : « $+\infty$ ».`,
    r`**Étape 1 — Reconnaître la raison.**
La suite $(0{,}9)^n$ est géométrique de raison $q=0{,}9$. On a $0<q<1$, donc $\ln q<0$.

**Étape 2 — Passer à la limite.**
On écrit $(0{,}9)^n=\mathrm{e}^{n\ln0{,}9}$. Quand $n\to+\infty$, $n\ln0{,}9\to-\infty$, donc $\mathrm{e}^{n\ln0{,}9}\to0$.

**Étape 3 — Conclure.**
L'égalité proposée est vraie et la réponse est positive. On peut vérifier que la raison $0{,}9$ est bien strictement comprise entre $0$ et $1$.

> **Conclusion.** La réponse est « oui » : on a bien $\lim_{n\to+\infty}(0{,}9)^n=0$.`,
    r`**Étape 1 — Remplacer $n$ par $0$.**
Pour la suite $u_n=2\times3^n$, le premier terme s'obtient en remplaçant $n$ par $0$ : $u_0=2\times3^0$.

**Étape 2 — Calculer.**
Comme $3^0=1$, on obtient $u_0=2\times1=2$. On peut vérifier que $u_1=2\times3=6$ et que la raison est $3$.

**Étape 3 — Conclure.**
La valeur cherchée est $2$. On peut vérifier que le terme général s'écrit bien $u_n=u_0q^n$ avec $u_0=2$ et $q=3$, ce qui redonne $u_n=2\times3^n$.

> **Conclusion.** La valeur cherchée est $\boxed{2}$.`,
    r`**Étape 1 — Reconnaître la raison.**
La suite $q^n$ est géométrique de raison $q$ avec $0<q<1$. On a donc $\ln q<0$.

**Étape 2 — Écrire avec l'exponentielle.**
On a $q^n=\mathrm{e}^{n\ln q}$. Quand $n\to+\infty$, $n\ln q\to-\infty$, donc $\mathrm{e}^{n\ln q}\to0$.

**Étape 3 — Conclure.**
La limite vaut $0$, ce qui correspond à la proposition C. Les valeurs $+\infty$, $1$ et $q$ sont incorrectes.

> **Conclusion.** La bonne réponse est la proposition C : « $0$ ».`,
    r`**Étape 1 — Remplacer $n$ par $2$.**
Pour $u_n=5\times\left(\frac12\right)^n$, on a $u_2=5\times\left(\frac12\right)^2$.

**Étape 2 — Calculer.**
On obtient $u_2=5\times\frac14=\frac54=1{,}25$. On peut vérifier que $u_1=2{,}5$ et $u_2=1{,}25$, ce qui correspond à une division par $2$ à chaque rang.

**Étape 3 — Conclure.**
La valeur cherchée est $1{,}25$. On peut vérifier que $u_0=5$ et que chaque terme est la moitié du précédent, donc $u_2=\frac{5}{4}=1{,}25$.

> **Conclusion.** La valeur cherchée est $\boxed{1{,}25}$.`,
    r`**Étape 1 — Écrire la suite avec la base $\mathrm{e}$.**
Pour $q>1$, on a $u_n=u_0q^n=u_0\mathrm{e}^{n\ln q}$ avec $\ln q>0$. Donc $\mathrm{e}^{n\ln q}\to+\infty$.

**Étape 2 — Tenir compte du signe de $u_0$.**
Ici $u_0<0$. Le produit d'une constante strictement négative par une quantité qui tend vers $+\infty$ tend vers $-\infty$.

**Étape 3 — Conclure.**
La limite est $-\infty$, ce qui correspond à la proposition C. Les valeurs $+\infty$, $0$ et $1$ sont incorrectes.

> **Conclusion.** La bonne réponse est la proposition C : « $-\infty$ ».`,
    r`**Étape 1 — Écrire la suite avec la base $\mathrm{e}$.**
On a $u_n=u_0q^n=u_0\mathrm{e}^{n\ln q}$. Comme $q>1$, on a $\ln q>0$, donc $n\ln q\to+\infty$ et $\mathrm{e}^{n\ln q}\to+\infty$.

**Étape 2 — Multiplier par $u_0$.**
Comme $u_0>0$, le produit $u_0\mathrm{e}^{n\ln q}$ tend vers $+\infty$. La suite est donc divergente.

**Étape 3 — Conclure.**
L'affirmation proposée est vraie et la réponse est positive. On peut vérifier que la suite est croissante puisque $q>1$ et $u_0>0$.

> **Conclusion.** La réponse est « oui » : si $q>1$ et $u_0>0$, alors $\lim_{n\to+\infty}u_0q^n=+\infty$.`,
    r`**Étape 1 — Vérifier A et B.**
A est vraie : pour $q>1$, $\ln q>0$, donc $u_0q^n=u_0\mathrm{e}^{n\ln q}\to+\infty$ si $u_0>0$. B est vraie : pour $0<q<1$, $\ln q<0$, donc $q^n=\mathrm{e}^{n\ln q}\to0$ et $u_n=u_0q^n\to0$.

**Étape 2 — Vérifier C et réfuter D.**
C est vraie : en prenant le logarithme, $\ln q^n=n\ln q$, donc $q^n=\mathrm{e}^{n\ln q}$ et $u_n=u_0\mathrm{e}^{n\ln q}$. D est fausse : si $u_0<0$, le produit tend vers $-\infty$ et non vers $+\infty$.

**Étape 3 — Conclure.**
Les affirmations A, B et C sont vraies, D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « si $q>1$ et $u_0>0$, alors $\lim_{n\to+\infty}u_n=+\infty$ », la proposition B : « si $0<q<1$, alors $\lim_{n\to+\infty}u_n=0$ » et la proposition C : « $u_n=u_0\mathrm{e}^{n\ln q}$ pour tout $n$ ».`,
    r`**Étape 1 — Étudier chaque raison.**
Pour $u_n=2^n$, la raison est $2>1$, donc la suite tend vers $+\infty$. Pour $u_n=\left(\frac54\right)^n$, la raison $\frac54>1$, donc la suite tend vers $+\infty$.

**Étape 2 — Comparer les deux dernières.**
Pour $u_n=\left(\frac34\right)^n$, la raison $\frac34$ vérifie $0<\frac34<1$, donc la suite tend vers $0$. Pour $u_n=1^n$, la suite est constante égale à $1$ et tend vers $1$.

**Étape 3 — Conclure.**
La seule suite qui tend vers $0$ est $u_n=\left(\frac34\right)^n$, ce qui correspond à la proposition C.

> **Conclusion.** La bonne réponse est la proposition C : « $u_n=\left(\frac34\right)^n$ ».`,
    r`**Étape 1 — Écrire avec l'exponentielle.**
On a $n\left(\frac23\right)^n=n\,\mathrm{e}^{n\ln(2/3)}$. Or $\ln(2/3)=-\ln(3/2)$, donc le terme vaut $n\,\mathrm{e}^{-n\ln(3/2)}$.

**Étape 2 — Changer de variable.**
Posons $u=n\ln(3/2)$. Quand $n\to+\infty$, $u\to+\infty$ et $n=\frac{u}{\ln(3/2)}$. Alors $n\left(\frac23\right)^n=\frac{1}{\ln(3/2)}\times u\,\mathrm{e}^{-u}=\frac{1}{\ln(3/2)}\times\frac{u}{\mathrm{e}^u}$.

**Étape 3 — Conclure.**
Comme $\frac{u}{\mathrm{e}^u}\to0$, le produit tend vers $0$. La limite cherchée est $0$.

> **Conclusion.** La valeur cherchée est $\boxed{0}$.`,
    r`**Étape 1 — Écrire avec la base $\mathrm{e}$.**
Pour $q>1$, on a $\frac{q^n}{n^k}=\frac{\mathrm{e}^{n\ln q}}{n^k}$. Posons $u=n\ln q$ ; alors $n=\frac{u}{\ln q}$ et $u\to+\infty$.

**Étape 2 — Utiliser la croissance comparée.**
On obtient $\frac{q^n}{n^k}=(\ln q)^k\frac{\mathrm{e}^u}{u^k}$. Or, pour $k\ge1$, $\lim_{u\to+\infty}\frac{\mathrm{e}^u}{u^k}=+\infty$. Comme $(\ln q)^k>0$, le quotient tend vers $+\infty$.

**Étape 3 — Conclure.**
La limite vaut $+\infty$, ce qui correspond à la proposition D. Les valeurs $0$, $1$ et $k$ sont incorrectes.

> **Conclusion.** La bonne réponse est la proposition D : « $+\infty$ ».`,
    r`**Étape 1 — Écrire avec la base $\mathrm{e}$.**
On a $\frac{2^n}{n}=\frac{\mathrm{e}^{n\ln2}}{n}$. Posons $u=n\ln2$ ; alors $u\to+\infty$ et $n=\frac{u}{\ln2}$.

**Étape 2 — Utiliser la croissance comparée.**
On obtient $\frac{2^n}{n}=\ln2\times\frac{\mathrm{e}^u}{u}$. Or $\lim_{u\to+\infty}\frac{\mathrm{e}^u}{u}=+\infty$ et $\ln2>0$, donc le quotient tend vers $+\infty$.

**Étape 3 — Conclure.**
L'égalité proposée est vraie et la réponse est positive. On peut vérifier que la suite $2^n/n$ finit par croître très rapidement.

> **Conclusion.** La réponse est « oui » : on a bien $\lim_{n\to+\infty}\frac{2^n}{n}=+\infty$.`,
    r`**Étape 1 — Vérifier A et B.**
A est vraie : avec $u=n\ln q\to+\infty$, $\frac{q^n}{n^k}=(\ln q)^k\frac{\mathrm{e}^u}{u^k}\to+\infty$ car $\ln q>0$ et l'exponentielle l'emporte sur $u^k$. B est vraie : pour $0<q<1$, $n^kq^n=n^k\mathrm{e}^{n\ln q}$ et, avec $v=-n\ln q\to+\infty$, $n^k\mathrm{e}^{-v}\to0$.

**Étape 2 — Vérifier C et réfuter D.**
C est vraie : $u_n=u_0q^n$ et $\frac{u_n}{n^k}=u_0\frac{q^n}{n^k}\to+\infty$ pour $u_0>0$, donc $u_n$ croît plus vite que $n^k$. D est fausse : pour $0<q<1$, $q^n\to0$ et non $+\infty$.

**Étape 3 — Conclure.**
Les affirmations A, B et C sont vraies, D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « pour tout $q>1$ et tout entier $k\ge1$, $\lim_{n\to+\infty}\frac{q^n}{n^k}=+\infty$ », la proposition B : « pour tout $0<q<1$ et tout entier $k\ge1$, $\lim_{n\to+\infty}n^kq^n=0$ » et la proposition C : « si $q>1$ et $u_0>0$, la suite $u_n=u_0q^n$ croît plus vite que toute suite $n^k$ ».`,
    r`**Étape 1 — Décomposer la fraction.**
Pour $n\ge0$, on écrit $\frac{2^n+3^n}{3^n}=\frac{2^n}{3^n}+\frac{3^n}{3^n}=\left(\frac23\right)^n+1$.

**Étape 2 — Passer à la limite.**
Comme $0<\frac23<1$, on a $\lim_{n\to+\infty}\left(\frac23\right)^n=0$. Par somme des limites, le quotient tend vers $0+1=1$.

**Étape 3 — Conclure.**
La limite cherchée est $1$. On peut vérifier que $3^n$ est le terme dominant du numérateur, puisque $\left(\frac23\right)^n$ tend vers $0$.

> **Conclusion.** La valeur cherchée est $\boxed{1}$.`,
    r`**Étape 1 — Exprimer $u_{n+N}$.**
Pour une suite géométrique $u_n=u_0q^n$, on a $u_{n+N}=u_0q^{n+N}=q^N\times u_0q^n=q^N u_n$.

**Étape 2 — Utiliser la condition de doublement.**
La condition $u_{n+N}=2u_n$ pour tout $n$ donne $q^N u_n=2u_n$. Comme $u_0>0$ et $q>1$, on a $u_n>0$, donc on peut diviser par $u_n$ : $q^N=2$.

**Étape 3 — Conclure.**
La valeur cherchée est $2$. On peut vérifier que le temps de doublement correspond à $N=\frac{\ln2}{\ln q}$.

> **Conclusion.** La valeur cherchée est $\boxed{2}$.`,
    r`**Étape 1 — Modéliser le capital.**
Après $n$ périodes au taux $t$, le capital vaut $C_n=C_0(1+t)^n$. Il est doublé lorsque $C_n=2C_0$.

**Étape 2 — Simplifier l'équation.**
Comme $C_0>0$, l'équation $C_0(1+t)^n=2C_0$ équivaut à $(1+t)^n=2$. Cela correspond à la proposition A.

**Étape 3 — Conclure.**
Les autres propositions sont incorrectes : elles traduisent mal la condition de doublement. La bonne réponse est la proposition A.

> **Conclusion.** La bonne réponse est la proposition A : « $(1+t)^n=2$ ».`,
    r`**Étape 1 — Écrire le quotient.**
On a $\frac{u_n}{n^2}=u_0\frac{q^n}{n^2}$. Comme $q>1$, posons $u=n\ln q$ ; alors $u\to+\infty$ et $\frac{q^n}{n^2}=(\ln q)^2\frac{\mathrm{e}^u}{u^2}$.

**Étape 2 — Utiliser la croissance comparée.**
Comme $\frac{\mathrm{e}^u}{u^2}\to+\infty$ et $(\ln q)^2>0$, le quotient $\frac{q^n}{n^2}$ tend vers $+\infty$. Par produit par $u_0>0$, $\frac{u_n}{n^2}\to+\infty$.

**Étape 3 — Conclure.**
Cela signifie que $u_n$ croît plus vite que $n^2$. L'affirmation est vraie et la réponse est positive.

> **Conclusion.** La réponse est « oui » : pour $q>1$ et $u_0>0$, la suite $u_n=u_0q^n$ croît plus vite que la suite $n^2$.`,
    r`**Étape 1 — Vérifier A et B.**
A est vraie : $\frac{u_n}{n^2}=u_0\frac{q^n}{n^2}\to+\infty$ par croissances comparées, car $q>1$ et $u_0>0$. B est vraie : pour $0<q<1$, $n^2q^n=n^2\mathrm{e}^{n\ln q}\to0$, l'exponentielle décroissante l'emportant sur $n^2$.

**Étape 2 — Vérifier C et réfuter D.**
C est vraie : le capital vaut $C_0(1+t)^n$ et il est doublé lorsque $(1+t)^n=2$, soit $n\ln(1+t)=\ln2$ et $n=\frac{\ln2}{\ln(1+t)}$. D est fausse : pour $q>1$, $\frac{q^n}{n}\to+\infty$ et non $0$.

**Étape 3 — Conclure.**
Les affirmations A, B et C sont vraies, D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « pour tout $q>1$ et $u_0>0$, $\lim_{n\to+\infty}\frac{u_n}{n^2}=+\infty$ », la proposition B : « pour tout $0<q<1$, $\lim_{n\to+\infty}n^2q^n=0$ » et la proposition C : « le temps de doublement d'un capital placé au taux $t$ par période est $n=\frac{\ln2}{\ln(1+t)}$ ».`,
    r`**Étape 1 — Décomposer la fraction.**
On a $\frac{3^{n+1}+2^n}{3^n}=\frac{3^{n+1}}{3^n}+\frac{2^n}{3^n}=3+\left(\frac23\right)^n$.

**Étape 2 — Passer à la limite.**
Comme $0<\frac23<1$, $\lim_{n\to+\infty}\left(\frac23\right)^n=0$. Par somme des limites, $3+\left(\frac23\right)^n\to3+0=3$.

**Étape 3 — Conclure.**
La limite cherchée est $3$. On peut vérifier que le terme dominant est $3^{n+1}$, qui vaut $3\times3^n$.

> **Conclusion.** La valeur cherchée est $\boxed{3}$.`,
  ],
  "tle-exponentielle-p10-s6": [
    r`**Étape 1 — Remplacer $x$ par $0$.**
Par définition, $\cosh x=\frac{\mathrm{e}^x+\mathrm{e}^{-x}}{2}$. En $x=0$, on obtient $\cosh0=\frac{\mathrm{e}^0+\mathrm{e}^{-0}}{2}$.

**Étape 2 — Calculer.**
Comme $\mathrm{e}^0=1$ et $\mathrm{e}^{-0}=1$, on trouve $\cosh0=\frac{1+1}{2}=\frac22=1$.

**Étape 3 — Conclure.**
La valeur cherchée est $1$. On peut vérifier que $\cosh$ atteint son minimum en $0$, et que ce minimum vaut $1$.

> **Conclusion.** La valeur cherchée est $\boxed{1}$.`,
    r`**Étape 1 — Utiliser la propriété des puissances.**
Pour tout réel $x$, $\mathrm{e}^{-x}\times\mathrm{e}^{x}=\mathrm{e}^{-x+x}=\mathrm{e}^0=1$. Comme $\mathrm{e}^x\ne0$, on peut diviser par $\mathrm{e}^x$ : $\mathrm{e}^{-x}=\frac{1}{\mathrm{e}^x}$.

**Étape 2 — Identifier la proposition.**
Cette expression correspond à la proposition B. Les propositions A, C et D sont incorrectes : $\mathrm{e}^{-x}$ n'est ni l'opposé de $\mathrm{e}^x$, ni égal à $\mathrm{e}^x$, ni égal à $\mathrm{e}^x-1$.

**Étape 3 — Conclure.**
La bonne réponse est la proposition B.

> **Conclusion.** La bonne réponse est la proposition B : « $\frac{1}{\mathrm{e}^x}$ ».`,
    r`**Étape 1 — Calculer $\cosh(-x)$.**
Par définition, $\cosh(-x)=\frac{\mathrm{e}^{-x}+\mathrm{e}^{-(-x)}}{2}=\frac{\mathrm{e}^{-x}+\mathrm{e}^{x}}{2}$.

**Étape 2 — Comparer à $\cosh x$.**
L'addition est commutative, donc $\frac{\mathrm{e}^{-x}+\mathrm{e}^{x}}{2}=\frac{\mathrm{e}^{x}+\mathrm{e}^{-x}}{2}=\cosh x$. La fonction $\cosh$ est donc paire.

**Étape 3 — Conclure.**
L'égalité proposée est vraie pour tout réel $x$, la réponse est positive. On peut vérifier que la courbe de $\cosh$ est symétrique par rapport à l'axe des ordonnées.

> **Conclusion.** La réponse est « oui » : on a bien $\cosh(-x)=\cosh(x)$ pour tout réel $x$.`,
    r`**Étape 1 — Remplacer $x$ par $0$.**
Par définition, $\sinh x=\frac{\mathrm{e}^x-\mathrm{e}^{-x}}{2}$. En $x=0$, on obtient $\sinh0=\frac{\mathrm{e}^0-\mathrm{e}^{-0}}{2}$.

**Étape 2 — Calculer.**
Comme $\mathrm{e}^0=1$ et $\mathrm{e}^{-0}=1$, on trouve $\sinh0=\frac{1-1}{2}=0$. C'est cohérent avec l'imparité de $\sinh$, qui impose $\sinh0=0$.

**Étape 3 — Conclure.**
La valeur cherchée est $0$.

> **Conclusion.** La valeur cherchée est $\boxed{0}$.`,
    r`**Étape 1 — Calculer $\cosh(-x)$.**
On a $\cosh(-x)=\frac{\mathrm{e}^{-x}+\mathrm{e}^{x}}{2}$. En réordonnant les termes, cela vaut $\frac{\mathrm{e}^{x}+\mathrm{e}^{-x}}{2}=\cosh x$.

**Étape 2 — Conclure sur la parité.**
La fonction $\cosh$ vérifie $\cosh(-x)=\cosh x$ pour tout réel $x$ et est définie sur $\mathbb{R}$ : elle est donc paire. Cela correspond à la proposition C.

**Étape 3 — Conclure.**
Les propositions A, B et D sont incorrectes : $\cosh$ n'est pas impaire, n'est pas constante et n'est pas ni paire ni impaire.

> **Conclusion.** La bonne réponse est la proposition C : « paire ».`,
    r`**Étape 1 — Remplacer $x$ par $\ln2$.**
On a $\cosh(\ln2)=\frac{\mathrm{e}^{\ln2}+\mathrm{e}^{-\ln2}}{2}$. Or $\mathrm{e}^{\ln2}=2$ et $\mathrm{e}^{-\ln2}=\frac{1}{\mathrm{e}^{\ln2}}=\frac12$.

**Étape 2 — Calculer.**
Ainsi $\cosh(\ln2)=\frac{2+\frac12}{2}=\frac{\frac52}{2}=\frac54=1{,}25$.

**Étape 3 — Conclure.**
La valeur cherchée est $1{,}25$. On peut vérifier que $\cosh(\ln2)\ge1$, ce qui est cohérent avec le minimum $1$ de $\cosh$.

> **Conclusion.** La valeur cherchée est $\boxed{1{,}25}$.`,
    r`**Étape 1 — Calculer $\sinh(-x)$.**
Par définition, $\sinh(-x)=\frac{\mathrm{e}^{-x}-\mathrm{e}^{-(-x)}}{2}=\frac{\mathrm{e}^{-x}-\mathrm{e}^{x}}{2}$.

**Étape 2 — Factoriser par $-1$.**
On a $\frac{\mathrm{e}^{-x}-\mathrm{e}^{x}}{2}=-\frac{\mathrm{e}^{x}-\mathrm{e}^{-x}}{2}=-\sinh x$. Donc $\sinh(-x)=-\sinh x$ pour tout réel $x$.

**Étape 3 — Conclure.**
La fonction $\sinh$ est impaire, ce qui correspond à la proposition A. Les autres propositions sont incorrectes.

> **Conclusion.** La bonne réponse est la proposition A : « impaire ».`,
    r`**Étape 1 — Calculer $\sinh(-x)$.**
On a $\sinh(-x)=\frac{\mathrm{e}^{-x}-\mathrm{e}^{x}}{2}$. En factorisant par $-1$, on obtient $\sinh(-x)=-\frac{\mathrm{e}^{x}-\mathrm{e}^{-x}}{2}=-\sinh x$.

**Étape 2 — Conclure sur la parité.**
La fonction $\sinh$ vérifie $\sinh(-x)=-\sinh x$ pour tout réel $x$ : elle est donc impaire. En particulier $\sinh0=0$.

**Étape 3 — Conclure.**
L'égalité proposée est vraie pour tout réel $x$, la réponse est positive. On peut vérifier que la courbe de $\sinh$ est symétrique par rapport à l'origine du repère.

> **Conclusion.** La réponse est « oui » : on a bien $\sinh(-x)=-\sinh(x)$ pour tout réel $x$.`,
    r`**Étape 1 — Vérifier A, B et C.**
A est vraie : $\mathrm{e}^{-x}\mathrm{e}^{x}=\mathrm{e}^0=1$, donc $\mathrm{e}^{-x}=\frac{1}{\mathrm{e}^x}$. B est vraie : $\cosh(-x)=\frac{\mathrm{e}^{-x}+\mathrm{e}^{x}}{2}=\cosh x$, donc $\cosh$ est paire. C est vraie : $\sinh(-x)=\frac{\mathrm{e}^{-x}-\mathrm{e}^{x}}{2}=-\sinh x$, donc $\sinh$ est impaire.

**Étape 2 — Réfuter D.**
D est fausse : pour $x=1$, $\cosh1=\frac{\mathrm{e}+\mathrm{e}^{-1}}{2}\approx1{,}54>1$. Plus généralement, $\cosh x\ge1$ pour tout réel $x$.

**Étape 3 — Conclure.**
Les affirmations A, B et C sont vraies, D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « pour tout réel $x$, $\mathrm{e}^{-x}=\frac{1}{\mathrm{e}^x}$ », la proposition B : « la fonction $\cosh$ définie par $\cosh x=\frac{\mathrm{e}^x+\mathrm{e}^{-x}}{2}$ est paire » et la proposition C : « la fonction $\sinh$ définie par $\sinh x=\frac{\mathrm{e}^x-\mathrm{e}^{-x}}{2}$ est impaire ».`,
    r`**Étape 1 — Utiliser une identité remarquable.**
On a $\cosh^2x-\sinh^2x=(\cosh x-\sinh x)(\cosh x+\sinh x)$. Or $\cosh x-\sinh x=\frac{2\mathrm{e}^{-x}}{2}=\mathrm{e}^{-x}$ et $\cosh x+\sinh x=\frac{2\mathrm{e}^{x}}{2}=\mathrm{e}^{x}$.

**Étape 2 — Calculer le produit.**
Ainsi $\cosh^2x-\sinh^2x=\mathrm{e}^{-x}\times\mathrm{e}^{x}=\mathrm{e}^{0}=1$. Cette valeur correspond à la proposition D.

**Étape 3 — Conclure.**
Les valeurs $0$, $-1$ et $\mathrm{e}^x$ sont incorrectes. La bonne réponse est la proposition D.

> **Conclusion.** La bonne réponse est la proposition D : « $1$ ».`,
    r`**Étape 1 — Remplacer $x$ par $\ln2$.**
On a $\sinh(\ln2)=\frac{\mathrm{e}^{\ln2}-\mathrm{e}^{-\ln2}}{2}$. Or $\mathrm{e}^{\ln2}=2$ et $\mathrm{e}^{-\ln2}=\frac{1}{2}$.

**Étape 2 — Calculer.**
On obtient $\sinh(\ln2)=\frac{2-\frac12}{2}=\frac{\frac32}{2}=\frac34=0{,}75$.

**Étape 3 — Conclure.**
La valeur cherchée est $0{,}75$. On peut vérifier que $\sinh(\ln2)>0$, ce qui est cohérent avec le signe de $\ln2>0$.

> **Conclusion.** La valeur cherchée est $\boxed{0{,}75}$.`,
    r`**Étape 1 — Prendre un point de la première courbe.**
Soit $M(x;\mathrm{e}^x)$ un point de la courbe de $x\mapsto\mathrm{e}^x$. Son symétrique par rapport à l'axe des ordonnées est $M'(-x;\mathrm{e}^x)$.

**Étape 2 — Vérifier qu'il appartient à la seconde courbe.**
Posons $u=-x$. Alors $\mathrm{e}^{-u}=\mathrm{e}^{x}$, donc $M'$ a pour coordonnées $(u;\mathrm{e}^{-u})$ et appartient à la courbe de $x\mapsto\mathrm{e}^{-x}$. La réciproque est identique.

**Étape 3 — Conclure.**
Les deux courbes sont symétriques par rapport à l'axe des ordonnées, ce qui correspond à la proposition C.

> **Conclusion.** La bonne réponse est la proposition C : « à l'axe des ordonnées ».`,
    r`**Étape 1 — Écrire $\cosh x-1$.**
On a $\cosh x-1=\frac{\mathrm{e}^x+\mathrm{e}^{-x}}{2}-1=\frac{\mathrm{e}^x-2+\mathrm{e}^{-x}}{2}$.

**Étape 2 — Reconnaître un carré.**
Le numérateur s'écrit $\left(\mathrm{e}^{x/2}-\mathrm{e}^{-x/2}\right)^2$, donc $\cosh x-1=\frac{\left(\mathrm{e}^{x/2}-\mathrm{e}^{-x/2}\right)^2}{2}\ge0$.

**Étape 3 — Conclure.**
Ainsi $\cosh x\ge1$ pour tout réel $x$, avec égalité si et seulement si $\mathrm{e}^{x/2}=\mathrm{e}^{-x/2}$, c'est-à-dire $x=0$. L'affirmation est vraie, la réponse est positive.

> **Conclusion.** La réponse est « oui » : on a bien $\cosh x\ge1$ pour tout réel $x$.`,
    r`**Étape 1 — Vérifier A et B.**
A est vraie : $(\cosh x-\sinh x)(\cosh x+\sinh x)=\mathrm{e}^{-x}\mathrm{e}^x=1$, et cette identité est équivalente à $\cosh^2x-\sinh^2x=1$. B est vraie : $\cosh x-1=\frac{(\mathrm{e}^{x/2}-\mathrm{e}^{-x/2})^2}{2}\ge0$, donc $\cosh x\ge1$.

**Étape 2 — Vérifier C et réfuter D.**
C est vraie : $\sinh x=\frac{\mathrm{e}^x-\mathrm{e}^{-x}}{2}$ est du signe de $\mathrm{e}^x-\mathrm{e}^{-x}$, donc de $x$ puisque $x\mapsto\mathrm{e}^x-\mathrm{e}^{-x}$ est croissante et nulle en $0$. D est fausse : $\cosh x+\sinh x=\frac{2\mathrm{e}^x}{2}=\mathrm{e}^x$ et non $\mathrm{e}^{-x}$.

**Étape 3 — Conclure.**
Les affirmations A, B et C sont vraies, D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $\cosh^2x-\sinh^2x=1$ pour tout réel $x$ », la proposition B : « $\cosh x\ge1$ pour tout réel $x$ » et la proposition C : « $\sinh x$ a le même signe que $x$ ».`,
    r`**Étape 1 — Utiliser la définition.**
On a $\mathrm{e}^{-x}=\frac{1}{\mathrm{e}^x}$. Quand $x\to+\infty$, on sait que $\mathrm{e}^x\to+\infty$.

**Étape 2 — Passer à l'inverse.**
L'inverse d'une quantité qui tend vers $+\infty$ tend vers $0$. Donc $\frac{1}{\mathrm{e}^x}\to0$.

**Étape 3 — Conclure.**
La limite cherchée est $0$. On peut vérifier que $\mathrm{e}^{-x}>0$ pour tout $x$, ce qui est cohérent avec une limite nulle par valeurs positives.

> **Conclusion.** La valeur cherchée est $\boxed{0}$.`,
    r`**Étape 1 — Additionner les deux définitions.**
On a $\cosh(\ln3)+\sinh(\ln3)=\frac{\mathrm{e}^{\ln3}+\mathrm{e}^{-\ln3}}{2}+\frac{\mathrm{e}^{\ln3}-\mathrm{e}^{-\ln3}}{2}$.

**Étape 2 — Simplifier.**
Les termes en $\mathrm{e}^{-\ln3}$ s'annulent et il reste $\frac{2\mathrm{e}^{\ln3}}{2}=\mathrm{e}^{\ln3}=3$.

**Étape 3 — Conclure.**
La valeur cherchée est $3$. On peut vérifier que $\cosh(\ln3)+\sinh(\ln3)=\mathrm{e}^{\ln3}$ pour tout réel, ici avec $x=\ln3$.

> **Conclusion.** La valeur cherchée est $\boxed{3}$.`,
    r`**Étape 1 — Soustraire les définitions.**
On a $\cosh x-\sinh x=\frac{\mathrm{e}^x+\mathrm{e}^{-x}}{2}-\frac{\mathrm{e}^x-\mathrm{e}^{-x}}{2}$.

**Étape 2 — Simplifier.**
Les termes en $\mathrm{e}^x$ s'annulent et il reste $\frac{2\mathrm{e}^{-x}}{2}=\mathrm{e}^{-x}$. Cette expression correspond à la proposition B.

**Étape 3 — Conclure.**
Les propositions A, C et D sont incorrectes. La bonne réponse est la proposition B.

> **Conclusion.** La bonne réponse est la proposition B : « $\mathrm{e}^{-x}$ ».`,
    r`**Étape 1 — Additionner les définitions.**
On a $\cosh x+\sinh x=\frac{\mathrm{e}^x+\mathrm{e}^{-x}}{2}+\frac{\mathrm{e}^x-\mathrm{e}^{-x}}{2}$.

**Étape 2 — Simplifier.**
Les termes en $\mathrm{e}^{-x}$ s'annulent et il reste $\frac{2\mathrm{e}^x}{2}=\mathrm{e}^x$. On peut aussi le vérifier avec $x=0$ : $\cosh0+\sinh0=1+0=1=\mathrm{e}^0$.

**Étape 3 — Conclure.**
L'égalité proposée est vraie pour tout réel $x$, la réponse est positive.

> **Conclusion.** La réponse est « oui » : on a bien $\cosh x+\sinh x=\mathrm{e}^x$ pour tout réel $x$.`,
    r`**Étape 1 — Vérifier A et B.**
A est vraie : $\cosh x-\sinh x=\frac{(\mathrm{e}^x+\mathrm{e}^{-x})-(\mathrm{e}^x-\mathrm{e}^{-x})}{2}=\mathrm{e}^{-x}$. B est vraie : $\cosh x+\sinh x=\frac{(\mathrm{e}^x+\mathrm{e}^{-x})+(\mathrm{e}^x-\mathrm{e}^{-x})}{2}=\mathrm{e}^x$.

**Étape 2 — Vérifier C et réfuter D.**
C est vraie : le point $(x;\mathrm{e}^x)$ a pour symétrique par rapport à l'axe des ordonnées $(-x;\mathrm{e}^x)$, et en posant $u=-x$, $\mathrm{e}^x=\mathrm{e}^{-u}$, donc ce point est sur la courbe de $x\mapsto\mathrm{e}^{-x}$. D est fausse : $\sinh(-x)=-\sinh x$, donc $\sinh$ est impaire et non paire.

**Étape 3 — Conclure.**
Les affirmations A, B et C sont vraies, D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « pour tout réel $x$, $\cosh x-\sinh x=\mathrm{e}^{-x}$ », la proposition B : « pour tout réel $x$, $\cosh x+\sinh x=\mathrm{e}^{x}$ » et la proposition C : « la courbe de $x\mapsto\mathrm{e}^{-x}$ est la symétrique de celle de $x\mapsto\mathrm{e}^{x}$ par rapport à l'axe des ordonnées ».`,
    r`**Étape 1 — Utiliser l'identité $\cosh^2x-\sinh^2x=1$.**
On a $(\cosh x-\sinh x)(\cosh x+\sinh x)=\cosh^2x-\sinh^2x=1$.

**Étape 2 — Remplacer la donnée.**
On sait que $\cosh x+\sinh x=4$. En remplaçant, on obtient $(\cosh x-\sinh x)\times4=1$, donc $\cosh x-\sinh x=\frac14=0{,}25$.

**Étape 3 — Conclure.**
La valeur cherchée est $0{,}25$. On peut vérifier que $\cosh x-\sinh x=\mathrm{e}^{-x}$, qui est bien l'inverse de $\mathrm{e}^x=\cosh x+\sinh x$.

> **Conclusion.** La valeur cherchée est $\boxed{0{,}25}$.`,
  ],
  "tle-exponentielle-p11-s0": [
    r`**Étape 1 — Rappeler la définition du cours.**
La fonction exponentielle est l'unique fonction définie et dérivable sur $\mathbb{R}$ telle que $f'(x)=f(x)$ pour tout réel $x$ et $f(0)=1$.

**Étape 2 — Comparer avec les propositions.**
La proposition C reprend exactement ces deux conditions. La proposition A impose une dérivée constante égale à $1$, ce qui donne une fonction affine. La proposition B impose $f(0)=0$, ce qui est faux pour $\exp$. La proposition D ne contient pas la condition $f'=f$.

**Étape 3 — Conclure.**
La seule proposition correcte est donc la proposition C.

> **Conclusion.** La bonne réponse est la proposition C : « $f'(x)=f(x)$ et $f(0)=1$ ».`,
    r`**Étape 1 — Utiliser la condition initiale.**
La fonction exponentielle est définie comme l'unique fonction dérivable sur $\mathbb{R}$ telle que $f'=f$ et $f(0)=1$.

**Étape 2 — Lire la valeur en $0$.**
La condition initiale donne directement $e^{0}=\exp(0)=1$. On peut aussi le vérifier avec la propriété $e^{x}e^{-x}=1$ évaluée en $x=0$ : $e^{0}e^{0}=1$.

**Étape 3 — Conclure.**
La valeur de $e^{0}$ est donc $1$. C'est le point de départ de toutes les valeurs particulières de l'exponentielle.

> **Conclusion.** La valeur cherchée est $\boxed{1}$.`,
    r`**Étape 1 — Rappeler le domaine de définition.**
Le théorème du cours affirme que la fonction exponentielle est définie et dérivable sur $\mathbb{R}$ tout entier, et non seulement sur $]0,+\infty[$.

**Étape 2 — Donner un contre-exemple.**
La fonction $\exp$ est définie en $0$, où $e^{0}=1$, et aussi en $-1$, où $e^{-1}=\dfrac{1}{e}$. Elle est donc définie pour des réels négatifs ou nuls, ce qui contredit l'affirmation.

**Étape 3 — Conclure.**
L'affirmation limitant le domaine à $]0,+\infty[$ est fausse. Le domaine de définition est bien $\mathbb{R}$.

> **Conclusion.** L'affirmation est fausse : la réponse est « faux ».`,
    r`**Étape 1 — Dériver la fonction exponentielle.**
On sait que la dérivée de $x\mapsto e^{x}$ est elle-même : $f'(x)=e^{x}$ pour tout réel $x$.

**Étape 2 — Évaluer en $0$.**
En remplaçant $x$ par $0$, on obtient
$$f'(0)=e^{0}=1.$$

**Étape 3 — Conclure.**
Le nombre dérivé de $e^{x}$ en $0$ vaut $1$. C'est aussi la pente de la tangente à la courbe au point d'abscisse $0$, dont l'équation est $y=1+x$.

> **Conclusion.** La valeur cherchée est $\boxed{1}$.`,
    r`**Étape 1 — Vérifier les propositions A et B.**
La dérivée de $e^{x}$ est $e^{x}$ : la proposition A est vraie. La règle de multiplication des puissances donne $e^{a+b}=e^{a}e^{b}$ : la proposition B est vraie.

**Étape 2 — Réfuter la proposition C et vérifier D.**
La somme $e^{a}+e^{b}$ ne se transforme pas en $e^{a+b}$. Par exemple, pour $a=b=0$, $e^{0+0}=1$ alors que $e^{0}+e^{0}=2$ : la proposition C est fausse. Enfin $e^{-x}=e^{0-x}=\dfrac{e^{0}}{e^{x}}=\dfrac{1}{e^{x}}$ : la proposition D est vraie.

**Étape 3 — Conclure.**
Les formules correctes sont celles des propositions A, B et D.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $(e^{x})'=e^{x}$ », la proposition B : « $e^{a+b}=e^{a}e^{b}$ » et la proposition D : « $e^{-x}=\dfrac{1}{e^{x}}$ ».`,
    r`**Étape 1 — Réfuter les propositions A et C.**
La propriété des puissances donne $e^{2x}=(e^{x})^2$, et non $2e^{x}$ : la proposition A est fausse. De même, $e^{x+1}=e^{x}e$, et non $e^{x}+1$ : la proposition C est fausse.

**Étape 2 — Réfuter la proposition D.**
La quantité $e^{-x}$ est strictement positive, tandis que $-e^{x}$ est strictement négative. Elles ne peuvent pas être égales : la proposition D est fausse.

**Étape 3 — Vérifier la proposition B.**
Pour tout réel $x$, on a $e^{2x}=e^{x+x}=e^{x}e^{x}=(e^{x})^2$. La proposition B est donc vraie, et c'est la seule.

> **Conclusion.** La bonne réponse est la proposition B : « $e^{2x}=(e^{x})^2$ ».`,
    r`**Étape 1 — Reconnaître une fonction composée.**
On écrit $f(x)=e^{u(x)}$ avec $u(x)=3x$. La dérivée de $u$ est $u'(x)=3$.

**Étape 2 — Appliquer la formule de composition.**
On sait que $(e^{u})'=u'e^{u}$. Ainsi
$$f'(x)=3e^{3x}.$$

**Étape 3 — Évaluer en $0$.**
On remplace $x$ par $0$ :
$$f'(0)=3e^{3\times0}=3e^{0}=3\times1=3.$$
Le facteur $3$ vient de la dérivée de l'exposant $3x$ : il ne faut pas l'oublier dans la formule de composition.

> **Conclusion.** La valeur cherchée est $\boxed{3}$.`,
    r`**Étape 1 — Utiliser la propriété $e^{x}e^{-x}=1$.**
Pour tout réel $x$, on a $e^{x}e^{-x}=1$. Comme un produit est nul si et seulement si l'un de ses facteurs est nul, $e^{x}$ ne peut pas être nul.

**Étape 2 — Déterminer le signe.**
La fonction exponentielle est continue sur $\mathbb{R}$ et ne s'annule jamais : elle garde donc un signe constant. Or $e^{0}=1>0$, donc $e^{x}>0$ pour tout réel $x$.

**Étape 3 — Conclure.**
L'affirmation est vraie : la fonction exponentielle est strictement positive sur $\mathbb{R}$.

> **Conclusion.** L'affirmation est vraie : la réponse est « vrai ».`,
    r`**Étape 1 — Utiliser la positivité de $e^{1/2}$.**
On sait que $e^{1/2}>0$ et que $\left(e^{1/2}\right)^2=e^{1}=e$. Ainsi $e^{1/2}=\sqrt{e}$.

**Étape 2 — Encadrer la racine carrée.**
Avec $e\approx2{,}718$, on cherche un réel positif dont le carré vaut environ $2{,}718$. On a $1{,}64^2=2{,}6896$ et $1{,}65^2=2{,}7225$ : la racine carrée est comprise entre $1{,}64$ et $1{,}65$, plus proche de $1{,}65$.

**Étape 3 — Arrondir au centième.**
Plus précisément, $\sqrt{2{,}718}\approx1{,}6486$, dont l'arrondi au centième est $1{,}65$.

> **Conclusion.** La valeur approchée cherchée est $\boxed{1{,}65}$.`,
    r`**Étape 1 — Vérifier les propositions A, B et C.**
La formule de composition donne $(e^{u})'=u'e^{u}$ : la proposition A est vraie. La règle du quotient donne $e^{a-b}=\dfrac{e^{a}}{e^{b}}$ : la proposition B est vraie. Enfin $(e^{a})^{n}=e^{na}$ pour tout entier $n$ : la proposition C est vraie.

**Étape 2 — Réfuter la proposition D.**
La règle correcte est $e^{a+b}=e^{a}e^{b}$, et non $e^{ab}$. Par exemple, pour $a=b=1$, $e^{a+b}=e^{2}$ tandis que $e^{ab}=e$. La proposition D est fausse.

**Étape 3 — Conclure.**
Les formules correctes sont A, B et C.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $(e^{u})'=u'e^{u}$ », la proposition B : « $e^{a-b}=\dfrac{e^{a}}{e^{b}}$ » et la proposition C : « $(e^{a})^{n}=e^{na}$ ».`,
    r`**Étape 1 — Se rappeler le comportement de $e^{x}$ en $-\infty$.**
La fonction exponentielle est strictement croissante et positive. Lorsque $x$ tend vers $-\infty$, $e^{x}$ se rapproche de $0$ sans jamais l'atteindre.

**Étape 2 — Conclure sur la limite.**
On a donc
$$\lim_{x\to-\infty}e^{x}=0.$$
La droite d'équation $y=0$, c'est-à-dire l'axe des abscisses, est une asymptote à la courbe en $-\infty$.

**Étape 3 — Choisir la proposition.**
La proposition A est la seule correcte. Les valeurs $+\infty$ et $-\infty$ ne conviennent pas, et la limite n'est pas $1$.

> **Conclusion.** La bonne réponse est la proposition A : « $0$ ».`,
    r`**Étape 1 — Reconnaître un taux d'accroissement.**
Le quotient $\dfrac{e^{x}-1}{x}$ s'écrit $\dfrac{e^{x}-e^{0}}{x-0}$ : c'est le taux d'accroissement de la fonction exponentielle entre $0$ et $x$.

**Étape 2 — Utiliser le nombre dérivé en $0$.**
Quand $x$ tend vers $0$, ce taux d'accroissement tend vers $f'(0)=e^{0}=1$.

**Étape 3 — Conclure.**
La limite demandée vaut donc $1$. C'est aussi la pente de la tangente à la courbe en $0$.

> **Conclusion.** La valeur cherchée est $\boxed{1}$.`,
    r`**Étape 1 — Utiliser la convexité de l'exponentielle.**
On a $f''(x)=e^{x}>0$ pour tout réel $x$, donc la fonction exponentielle est strictement convexe sur $\mathbb{R}$.

**Étape 2 — Comparer la courbe et sa tangente en $0$.**
La tangente à la courbe au point d'abscisse $0$ a pour équation $y=e^{0}+e^{0}x=1+x$. Pour une fonction convexe, la courbe est située au-dessus de ses tangentes.

**Étape 3 — Conclure.**
Ainsi $e^{x}\ge1+x$ pour tout réel $x$. L'inégalité demandée est vraie, avec égalité seulement en $x=0$.

> **Conclusion.** L'affirmation est vraie : la réponse est « vrai ».`,
    r`**Étape 1 — Dériver $F(x)=e^{2x}$.**
En posant $u(x)=2x$, on a $u'(x)=2$ et $F'(x)=u'(x)e^{u(x)}=2e^{2x}$.

**Étape 2 — Identifier la fonction dont $F$ est une primitive.**
Dire que $F$ est une primitive de $g$ signifie que $F'=g$. Ici $F'(x)=2e^{2x}$, donc $g(x)=2e^{2x}$.

**Étape 3 — Conclure.**
La proposition C est correcte. La primitive générale est $e^{2x}+C$, où $C$ est une constante réelle.

> **Conclusion.** La bonne réponse est la proposition C : « $2e^{2x}$ ».`,
    r`**Étape 1 — Vérifier les deux premières limites.**
Quand $x$ tend vers $-\infty$, $e^{x}$ tend vers $0$ : la proposition A est vraie. Par croissances comparées, $\dfrac{e^{x}}{x^2}$ tend vers $+\infty$ quand $x$ tend vers $+\infty$ : la proposition B est vraie.

**Étape 2 — Vérifier les deux dernières limites.**
Par croissances comparées, $\dfrac{x^3}{e^{x}}$ tend vers $0$ quand $x$ tend vers $+\infty$ : la proposition C est vraie. En revanche, le taux d'accroissement en $0$ donne $\lim_{x\to0}\dfrac{e^{x}-1}{x}=1$, et non $0$ : la proposition D est fausse.

**Étape 3 — Conclure.**
Les limites correctes sont celles des propositions A, B et C.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $\lim_{x\to-\infty}e^{x}=0$ », la proposition B : « $\lim_{x\to+\infty}\dfrac{e^{x}}{x^2}=+\infty$ » et la proposition C : « $\lim_{x\to+\infty}\dfrac{x^3}{e^{x}}=0$ ».`,
    r`**Étape 1 — Utiliser l'injectivité de l'exponentielle.**
Pour tous réels $A$ et $B$, $e^{A}=e^{B}$ équivaut à $A=B$. L'équation devient donc
$$2x+1=3x-1.$$

**Étape 2 — Résoudre l'équation du premier degré.**
On isole $x$ :
$$2x+1=3x-1\iff 1+1=3x-2x\iff x=2.$$

**Étape 3 — Conclure.**
La solution est $x=2$, ce qui correspond à la proposition D. On peut vérifier que $e^{2\times2+1}=e^{5}$ et $e^{3\times2-1}=e^{5}$.

> **Conclusion.** La bonne réponse est la proposition D : « $x=2$ ».`,
    r`**Étape 1 — Utiliser la stricte croissance de l'exponentielle.**
Pour tous réels $A$ et $B$, $e^{A}\le e^{B}$ équivaut à $A\le B$. L'inéquation $e^{x}\le e^{2}$ équivaut donc à $x\le2$.

**Étape 2 — Chercher le plus grand entier.**
Les entiers solutions sont tous les entiers inférieurs ou égaux à $2$. Le plus grand d'entre eux est $2$.

**Étape 3 — Conclure.**
La valeur demandée est $2$. Il faut noter que $2$ est bien solution, car $e^{2}=e^{2}$.

> **Conclusion.** La valeur cherchée est $\boxed{2}$.`,
    r`**Étape 1 — Justifier l'équivalence.**
La fonction exponentielle est strictement croissante sur $\mathbb{R}$, donc elle est bijective de $\mathbb{R}$ sur $]0,+\infty[$. Sa bijection réciproque est la fonction logarithme népérien $\ln$.

**Étape 2 — Appliquer $\ln$ aux deux membres.**
Pour $B>0$, l'inégalité $e^{A}\le B$ équivaut, en appliquant la fonction $\ln$, strictement croissante, à $\ln(e^{A})\le\ln B$, c'est-à-dire $A\le\ln B$.

**Étape 3 — Conclure.**
L'équivalence est vraie pour tout réel $A$ et tout réel $B>0$.

> **Conclusion.** L'affirmation est vraie : la réponse est « vrai ».`,
    r`**Étape 1 — Effectuer le changement de variable.**
On pose $X=e^{x}$. Comme $e^{x}>0$, on a $X>0$, et $e^{2x}=(e^{x})^2=X^2$. L'équation devient
$$X^2-3X+2=0.$$

**Étape 2 — Résoudre l'équation en $X$.**
Le discriminant vaut $9-8=1$, donc les solutions sont $X=\dfrac{3-1}{2}=1$ et $X=\dfrac{3+1}{2}=2$. Ces deux valeurs sont bien strictement positives.

**Étape 3 — Revenir à $x$.**
On a $e^{x}=1$ si et seulement si $x=0$, et $e^{x}=2$ si et seulement si $x=\ln2$. L'équation admet donc deux solutions réelles distinctes, $0$ et $\ln2$.

> **Conclusion.** Le nombre de solutions cherché est $\boxed{2}$.`,
    r`**Étape 1 — Vérifier les deux premières propositions.**
La définition de la fonction exponentielle donne $\exp'=\exp$ et $\exp(0)=1$ : la proposition A est vraie. La règle algébrique fondamentale donne $e^{a+b}=e^{a}e^{b}$ : la proposition B est vraie.

**Étape 2 — Vérifier la proposition C.**
La limite de $e^{x}$ quand $x$ tend vers $-\infty$ vaut $0$ : la proposition C est vraie.

**Étape 3 — Réfuter la proposition D.**
La propriété des puissances donne $e^{2x}=(e^{x})^2$, et non $2e^{x}$. Par exemple, en $x=0$, $e^{0}=1$ alors que $2e^{0}=2$. La proposition D est fausse. Les affirmations vraies sont A, B et C.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $\exp'=\exp$ et $\exp(0)=1$ », la proposition B : « $e^{a+b}=e^{a}e^{b}$ » et la proposition C : « $\lim_{x\to-\infty}e^{x}=0$ ».`,
  ],
  "tle-exponentielle-p11-s1": [
    r`**Étape 1 — Utiliser la condition initiale de l'exponentielle.**
La fonction exponentielle est l'unique fonction dérivable sur $\mathbb{R}$ telle que $f'=f$ et $f(0)=1$.

**Étape 2 — Lire la valeur en $0$.**
Par définition, $e^{0}=\exp(0)=1$. On peut aussi retrouver ce résultat avec $e^{x}e^{-x}=1$ évalué en $x=0$ : $e^{0}e^{0}=1$.

**Étape 3 — Conclure.**
La valeur de $e^{0}$ est $1$, ce qui correspond à la proposition B. Les valeurs $0$, $e$ et $\dfrac{1}{e}$ sont respectivement celles de $0$, $e^{1}$ et $e^{-1}$.

> **Conclusion.** La bonne réponse est la proposition B : « $1$ ».`,
    r`**Étape 1 — Rappeler la valeur approchée de $e$.**
Le nombre $e=\exp(1)$ vaut environ $2{,}71828$.

**Étape 2 — Arrondir au centième.**
La partie décimale commence par $718$. Le chiffre des centièmes est $1$ et le chiffre suivant est $8$, donc on arrondit en ajoutant une unité au chiffre des centièmes : $2{,}718$ devient $2{,}72$.

**Étape 3 — Conclure.**
La valeur approchée de $e$ au centième est $2{,}72$. Cette valeur est très utilisée pour vérifier rapidement un calcul avec l'exponentielle.

> **Conclusion.** La valeur approchée cherchée est $\boxed{2{,}72}$.`,
    r`**Étape 1 — Utiliser $e^{x}e^{-x}=1$.**
Pour tout réel $x$, on a $e^{x}e^{-x}=1$. Comme un produit est nul si et seulement si l'un de ses facteurs est nul, $e^{x}$ ne s'annule jamais.

**Étape 2 — Déterminer le signe.**
La fonction exponentielle est continue sur $\mathbb{R}$ et ne s'annule pas : elle garde donc un signe constant. Or $e^{0}=1>0$. Ainsi $e^{x}>0$ pour tout réel $x$.

**Étape 3 — Conclure.**
L'affirmation est vraie : l'exponentielle est strictement positive sur $\mathbb{R}$.

> **Conclusion.** L'affirmation est vraie : la réponse est « vrai ».`,
    r`**Étape 1 — Utiliser l'équivalence $e^{A}=e^{B}$.**
La fonction exponentielle est strictement croissante, donc $e^{A}=e^{B}$ équivaut à $A=B$. Ici $e^{x}=1=e^{0}$.

**Étape 2 — Résoudre l'équation.**
On obtient $e^{x}=e^{0}$, donc $x=0$.

**Étape 3 — Conclure.**
L'unique solution de l'équation $e^{x}=1$ est $x=0$. On peut vérifier que $e^{0}=1$. Cette équation illustre le fait que l'exponentielle ne vaut $1$ qu'en $0$, puisque $e^{x}>1$ pour $x>0$ et $e^{x}<1$ pour $x<0$.

> **Conclusion.** La valeur cherchée est $\boxed{0}$.`,
    r`**Étape 1 — Vérifier les trois premières propositions.**
La fonction exponentielle est strictement positive sur $\mathbb{R}$ : la proposition A est vraie. Sa valeur en $0$ vaut $1$ : la proposition B est vraie. Enfin $e^{-x}=\dfrac{1}{e^{x}}$ : la proposition C est vraie.

**Étape 2 — Réfuter la proposition D.**
Pour tout réel $x$, et en particulier pour $x<0$, on a $e^{x}>0$. L'affirmation $e^{x}<0$ est donc fausse. La proposition D est fausse.

**Étape 3 — Conclure.**
Les affirmations vraies sont A, B et C.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $e^{x}>0$ pour tout réel $x$ », la proposition B : « $e^{0}=1$ » et la proposition C : « $e^{-x}=\dfrac{1}{e^{x}}$ ».`,
    r`**Étape 1 — Appliquer la propriété de l'opposé.**
Pour tout réel $x$, la propriété algébrique de l'exponentielle donne $e^{-x}=\dfrac{1}{e^{x}}$.

**Étape 2 — Écarter les autres propositions.**
L'expression $-e^{x}$ est l'opposé de $e^{x}$, et non son inverse. De même $-\dfrac{1}{e^{x}}$ est l'opposé de l'inverse. Enfin $e^{x}$ n'est pas égal à $e^{-x}$ en général.

**Étape 3 — Conclure.**
La seule écriture correcte est $\dfrac{1}{e^{x}}$, ce qui correspond à la proposition B.

> **Conclusion.** La bonne réponse est la proposition B : « $\dfrac{1}{e^{x}}$ ».`,
    r`**Étape 1 — Utiliser la propriété de l'inverse.**
On sait que $e^{-1}=\dfrac{1}{e}$.

**Étape 2 — Calculer l'inverse de $2{,}718$.**
Avec $e\approx2{,}718$, on obtient
$$e^{-1}=\frac{1}{e}\approx\frac{1}{2{,}718}\approx0{,}3679.$$

**Étape 3 — Arrondir au millième.**
La valeur $0{,}3679$ a pour chiffre des millièmes $7$ et pour chiffre suivant $9$. L'arrondi au millième est donc $0{,}368$.

> **Conclusion.** La valeur approchée cherchée est $\boxed{0{,}368}$.`,
    r`**Étape 1 — Rappeler la propriété de l'opposé.**
Pour tout réel $x$, on a $e^{-x}=\dfrac{1}{e^{x}}$. Cette quantité est strictement positive, car $e^{x}>0$.

**Étape 2 — Comparer avec $-e^{x}$.**
Le nombre $-e^{x}$ est strictement négatif. Deux nombres de signes contraires ne peuvent pas être égaux. Par exemple, en $x=0$, $e^{-0}=1$ tandis que $-e^{0}=-1$.

**Étape 3 — Conclure.**
L'égalité $e^{-x}=-e^{x}$ est donc fausse pour tout réel $x$. L'affirmation est fausse.

> **Conclusion.** L'affirmation est fausse : la réponse est « faux ».`,
    r`**Étape 1 — Utiliser la positivité de $e^{1/2}$.**
On sait que $e^{1/2}>0$ et que $\left(e^{1/2}\right)^2=e^{1}=e$. Ainsi $e^{1/2}=\sqrt{e}$.

**Étape 2 — Encadrer la racine carrée.**
Avec $e\approx2{,}718$, on a $1{,}64^2=2{,}6896$ et $1{,}65^2=2{,}7225$. La racine carrée de $2{,}718$ est donc comprise entre $1{,}64$ et $1{,}65$, plus proche de $1{,}65$.

**Étape 3 — Arrondir au centième.**
Plus précisément, $\sqrt{2{,}718}\approx1{,}6486$, dont l'arrondi au centième est $1{,}65$.

> **Conclusion.** La valeur approchée cherchée est $\boxed{1{,}65}$.`,
    r`**Étape 1 — Vérifier les propositions A et B.**
La fonction exponentielle est strictement positive, donc $e^{-1}>0$ : la proposition A est vraie. De plus $e>1$, donc en passant à l'inverse $0<\dfrac{1}{e}<1$ : la proposition B est vraie.

**Étape 2 — Vérifier les propositions C et D.**
Comme $e\approx2{,}718>1$, on a $e^{1}>1$ : la proposition C est vraie. En revanche $e^{-1}=\dfrac{1}{e}>0$, donc l'inégalité $e^{-1}<0$ est fausse. La proposition D est fausse.

**Étape 3 — Conclure.**
Les affirmations vraies sont A, B et C.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $e^{-1}>0$ », la proposition B : « $e^{-1}<1$ » et la proposition C : « $e^{1}>1$ ».`,
    r`**Étape 1 — Rappeler l'inégalité de convexité.**
Pour tout réel $x$, on a $e^{x}\ge1+x$, avec égalité si et seulement si $x=0$.

**Étape 2 — Identifier le point d'égalité.**
La tangente à la courbe de l'exponentielle en $0$ a pour équation $y=1+x$. Le point de contact est le point d'abscisse $0$, donc l'égalité $e^{x}=1+x$ a lieu en $x=0$.

**Étape 3 — Conclure.**
La proposition A est correcte. Pour $x=1$, $e^{1}\neq2$ ; pour $x=-1$, $e^{-1}\neq0$ ; et l'égalité n'est pas vraie pour tout réel $x$.

> **Conclusion.** La bonne réponse est la proposition A : « $x=0$ ».`,
    r`**Étape 1 — Comparer les exposants.**
Comme $e>1$, on a $e^{10}>1$, donc en passant à l'inverse $0<e^{-10}=\dfrac{1}{e^{10}}<1$.

**Étape 2 — Montrer que $e^{-10}$ est très petit.**
On sait que $e^{10}>2^{10}=1024>1000$. Ainsi
$$0<e^{-10}<\frac{1}{1000}=0{,}001.$$
Ce réel est donc extrêmement proche de $0$.

**Étape 3 — Conclure.**
Entre $0$ et $1$, $e^{-10}$ est beaucoup plus proche de $0$. La réponse numérique est $0$.

> **Conclusion.** La valeur cherchée est $\boxed{0}$.`,
    r`**Étape 1 — Utiliser la convexité de l'exponentielle.**
On a $e^{x}\ge1+x$ pour tout réel $x$. Cette inégalité traduit le fait que la courbe de l'exponentielle est située au-dessus de sa tangente en $0$, d'équation $y=1+x$.

**Étape 2 — Étudier le cas d'égalité.**
L'égalité $e^{x}=1+x$ correspond à l'intersection de la courbe et de sa tangente en $0$. Elle a lieu uniquement au point de contact, c'est-à-dire pour $x=0$.

**Étape 3 — Conclure.**
L'inégalité et le cas d'égalité sont ceux annoncés : l'affirmation est vraie.

> **Conclusion.** L'affirmation est vraie : la réponse est « vrai ».`,
    r`**Étape 1 — Utiliser l'injectivité de l'exponentielle.**
La fonction exponentielle est strictement croissante, donc $e^{A}=e^{B}$ équivaut à $A=B$. Ici $e^{2x}=1=e^{0}$.

**Étape 2 — Résoudre l'équation.**
On obtient $2x=0$, donc $x=0$.

**Étape 3 — Conclure.**
La proposition A est correcte. Les valeurs $1$, $\dfrac{1}{2}$ et $-1$ ne vérifient pas l'équation, car elles donnent respectivement $e^{2}$, $e^{1}$ et $e^{-2}$, qui sont différentes de $1$.

> **Conclusion.** La bonne réponse est la proposition A : « $x=0$ ».`,
    r`**Étape 1 — Vérifier les propositions A et B.**
La fonction exponentielle est strictement positive sur $\mathbb{R}$ : la proposition A est vraie. L'inégalité de convexité donne $e^{x}\ge1+x$ pour tout réel $x$ : la proposition B est vraie.

**Étape 2 — Vérifier la proposition C.**
L'égalité $e^{x}=1+x$ n'a lieu qu'au point de contact de la courbe avec sa tangente en $0$, c'est-à-dire pour $x=0$. La proposition C est vraie.

**Étape 3 — Réfuter la proposition D.**
Pour $x\le0$, l'exponentielle reste strictement positive : $e^{x}>0$. L'inégalité $e^{x}\le0$ est donc fausse. La proposition D est fausse. Les affirmations vraies sont A, B et C.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $e^{x}>0$ », la proposition B : « $e^{x}\ge1+x$ » et la proposition C : « $e^{x}=1+x$ si et seulement si $x=0$ ».`,
    r`**Étape 1 — Réfuter les propositions A et B.**
L'inégalité de convexité donne $e^{x}\ge1+x$, et non $e^{x}\le1+x$ : la proposition A est fausse. De plus l'égalité $e^{x}=1+x$ n'a lieu qu'en $x=0$, et pas pour tout réel $x$ : la proposition B est fausse.

**Étape 2 — Réfuter la proposition C.**
Pour tout réel $x$, on a $e^{x}>0$. En particulier, pour $x<0$, $e^{x}$ est strictement positif et non négatif. La proposition C est fausse.

**Étape 3 — Vérifier la proposition D.**
Pour tout réel $x$, la courbe de l'exponentielle est au-dessus de sa tangente en $0$, donc $e^{x}\ge1+x$. La proposition D est vraie, et c'est la seule.

> **Conclusion.** La bonne réponse est la proposition D : « $e^{x}\ge1+x$ ».`,
    r`**Étape 1 — Appliquer l'inégalité de convexité.**
Pour tout réel $x$, on a $e^{x}\ge1+x$. En prenant $x=2$, on obtient
$$e^{2}\ge1+2=3.$$

**Étape 2 — Identifier le minorant demandé.**
Le membre de droite $1+x$ évalué en $x=2$ vaut $3$. C'est bien un minorant de $e^{2}$, puisque $e^{2}\approx7{,}389>3$.

**Étape 3 — Conclure.**
Le minorant obtenu est $3$. L'inégalité de convexité donne ainsi une valeur simple pour encadrer $e^{2}$ par en dessous.

> **Conclusion.** La valeur cherchée est $\boxed{3}$.`,
    r`**Étape 1 — Rappeler le cas d'égalité.**
Pour tout réel $x$, on a $e^{x}\ge1+x$, avec égalité si et seulement si $x=0$.

**Étape 2 — Étudier le cas $x<0$.**
Si $x<0$, alors $x\neq0$. Le cas d'égalité est donc exclu, et l'inégalité devient stricte :
$$e^{x}>1+x.$$

**Étape 3 — Conclure.**
L'affirmation est vraie pour tout réel $x<0$. Par exemple, en $x=-1$, $e^{-1}\approx0{,}368>0=1-1$.

> **Conclusion.** L'affirmation est vraie : la réponse est « vrai ».`,
    r`**Étape 1 — Remplacer $x$ par $0$ dans $g$.**
On pose $g(x)=e^{x}-1-x$. En $x=0$,
$$g(0)=e^{0}-1-0.$$

**Étape 2 — Calculer la valeur.**
Comme $e^{0}=1$, on obtient
$$g(0)=1-1=0.$$

**Étape 3 — Conclure.**
La valeur de $g(0)$ est $0$. C'est cohérent avec l'inégalité $g(x)\ge0$ et le fait que l'égalité $e^{x}=1+x$ a lieu précisément en $x=0$. Pour tout autre réel $x$, on a $g(x)>0$.

> **Conclusion.** La valeur cherchée est $\boxed{0}$.`,
    r`**Étape 1 — Vérifier les propositions A, B et C.**
La fonction exponentielle est strictement positive sur $\mathbb{R}$ : la proposition A est vraie. Par définition, $e^{0}=1$, et $e^{1}=e$ : la proposition B est vraie. L'inégalité de convexité donne $e^{x}\ge1+x$ pour tout réel $x$ : la proposition C est vraie.

**Étape 2 — Réfuter la proposition D.**
La quantité $e^{-x}=\dfrac{1}{e^{x}}$ est strictement positive pour tout réel $x$. Elle ne peut donc jamais être strictement négative. La proposition D est fausse.

**Étape 3 — Conclure.**
Les affirmations vraies sont A, B et C.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $e^{x}>0$ pour tout réel $x$ », la proposition B : « $e^{0}=1$ et $e^{1}=e$ » et la proposition C : « $e^{x}\ge1+x$ pour tout réel $x$ ».`,
  ],
  "tle-exponentielle-p11-s2": [
    r`**Étape 1 — Appliquer la règle du produit.**
Pour tous réels $a$ et $b$, on a $e^{a}e^{b}=e^{a+b}$. Ici $a=3$ et $b=-3$.

**Étape 2 — Additionner les exposants.**
On obtient
$$e^{3}e^{-3}=e^{3+(-3)}=e^{0}.$$

**Étape 3 — Conclure.**
Comme $e^{0}=1$, le produit vaut $1$. La proposition B est correcte. On retrouve aussi $e^{3}e^{-3}=e^{3}\times\dfrac{1}{e^{3}}=1$.

> **Conclusion.** La bonne réponse est la proposition B : « $1$ ».`,
    r`**Étape 1 — Appliquer la propriété du produit.**
La règle fondamentale donne $e^{2}e^{5}=e^{2+5}$.

**Étape 2 — Calculer l'exposant.**
On obtient $2+5=7$, donc
$$e^{2}e^{5}=e^{7}.$$

**Étape 3 — Conclure.**
En comparant avec $e^{a}$, on trouve $a=7$. L'erreur à éviter serait de multiplier les exposants et d'écrire $e^{10}$. On peut vérifier le résultat avec une valeur approchée : $e^{2}e^{5}\approx7{,}389\times148{,}413\approx1096{,}6$ et $e^{7}\approx1096{,}6$.

> **Conclusion.** La valeur cherchée est $\boxed{7}$.`,
    r`**Étape 1 — Rappeler la règle correcte.**
Pour tous réels $a$ et $b$, on a $e^{a}e^{b}=e^{a+b}$ : les exposants s'additionnent et ne se multiplient pas.

**Étape 2 — Donner un contre-exemple.**
Prenons $a=b=1$. Le membre de gauche vaut $e^{1}e^{1}=e^{2}$. Le membre de droite vaut $e^{1\times1}=e$. Comme $e^{2}\neq e$, l'égalité échoue.

**Étape 3 — Conclure.**
L'égalité $e^{a}e^{b}=e^{ab}$ n'est pas vraie pour tous réels $a$ et $b$. L'affirmation est fausse.

> **Conclusion.** L'affirmation est fausse : la réponse est « faux ».`,
    r`**Étape 1 — Appliquer la règle du quotient.**
Pour tous réels $A$ et $B$, on a $\dfrac{e^{A}}{e^{B}}=e^{A-B}$. Ici $A=x+2$ et $B=x$.

**Étape 2 — Soustraire les exposants.**
On obtient
$$\frac{e^{x+2}}{e^{x}}=e^{(x+2)-x}=e^{2}.$$

**Étape 3 — Conclure.**
L'exposant $a$ est indépendant de $x$ : on trouve $a=2$. Le résultat se comprend aussi en écrivant $e^{x+2}=e^{x}e^{2}$, puis en simplifiant par $e^{x}$.

> **Conclusion.** La valeur cherchée est $\boxed{2}$.`,
    r`**Étape 1 — Vérifier les propositions A et B.**
La règle du produit donne $e^{a+b}=e^{a}e^{b}$ : la proposition A est vraie. La règle du quotient donne $e^{a-b}=\dfrac{e^{a}}{e^{b}}$ : la proposition B est vraie.

**Étape 2 — Vérifier la proposition C.**
On a $e^{-a}=e^{0-a}=\dfrac{e^{0}}{e^{a}}=\dfrac{1}{e^{a}}$ : la proposition C est vraie.

**Étape 3 — Réfuter la proposition D.**
La règle correcte est $e^{a+b}=e^{a}e^{b}$, et non $e^{ab}$. Par exemple, pour $a=b=1$, $e^{a+b}=e^{2}$ tandis que $e^{ab}=e$. La proposition D est fausse. Les égalités vraies sont A, B et C.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $e^{a+b}=e^{a}e^{b}$ », la proposition B : « $e^{a-b}=\dfrac{e^{a}}{e^{b}}$ » et la proposition C : « $e^{-a}=\dfrac{1}{e^{a}}$ ».`,
    r`**Étape 1 — Reconnaître une puissance de puissance.**
Pour tout réel $x$ et tout entier $n$, on a $(e^{x})^n=e^{nx}$. Ici $n=4$.

**Étape 2 — Appliquer la formule.**
On obtient
$$(e^{x})^4=e^{4x}.$$

**Étape 3 — Conclure.**
La proposition C est correcte. La proposition A confond puissance et produit des exposants, la proposition B remplace l'exposant par un coefficient multiplicatif et la proposition D oublie la variable $x$.

> **Conclusion.** La bonne réponse est la proposition C : « $e^{4x}$ ».`,
    r`**Étape 1 — Appliquer la règle du quotient.**
On sait que $\dfrac{e^{A}}{e^{B}}=e^{A-B}$. Ici $A=5$ et $B=8$.

**Étape 2 — Calculer la différence des exposants.**
On obtient
$$\frac{e^{5}}{e^{8}}=e^{5-8}=e^{-3}.$$

**Étape 3 — Conclure.**
En comparant avec $e^{a}$, on trouve $a=-3$. On peut vérifier que $e^{-3}=\dfrac{1}{e^{3}}$, ce qui est cohérent avec la division de $e^{5}$ par $e^{8}$.

> **Conclusion.** La valeur cherchée est $\boxed{-3}$.`,
    r`**Étape 1 — Rappeler la formule correcte.**
La propriété des puissances donne $e^{2x}=(e^{x})^2=e^{x}e^{x}$. Le facteur $2$ ne se place pas devant $e^{x}$.

**Étape 2 — Tester en $x=0$.**
Le membre de gauche vaut $e^{2\times0}=e^{0}=1$. Le membre de droite vaut $2e^{0}=2\times1=2$. Les deux valeurs sont différentes.

**Étape 3 — Conclure.**
L'égalité $e^{2x}=2e^{x}$ ne vaut pas pour tout réel $x$ : elle est fausse en général. L'affirmation est fausse.

> **Conclusion.** L'affirmation est fausse : la réponse est « faux ».`,
    r`**Étape 1 — Appliquer la règle du produit.**
Pour tous réels $a$ et $b$, on a $e^{a}e^{b}=e^{a+b}$. Ici $a=b=3$.

**Étape 2 — Additionner les exposants.**
On obtient
$$e^{3}e^{3}=e^{3+3}=e^{6}.$$

**Étape 3 — Conclure.**
En comparant avec $e^{a}$, on trouve $a=6$. On peut aussi écrire $e^{3}e^{3}=(e^{3})^2=e^{6}$, ce qui confirme le résultat. L'exposant final est la somme $3+3$, et non le produit $3\times3$.

> **Conclusion.** La valeur cherchée est $\boxed{6}$.`,
    r`**Étape 1 — Vérifier les propositions A et B.**
On a $e^{x}e^{2x}=e^{x+2x}=e^{3x}$ : la proposition A est vraie. De même $(e^{x})^3=e^{3x}$ : la proposition B est vraie.

**Étape 2 — Réfuter la proposition C.**
L'expression $e^{3}e^{x}$ vaut $e^{x+3}$, et non $e^{3x}$. Ces deux expressions ne sont pas égales pour tout réel $x$. La proposition C est fausse.

**Étape 3 — Vérifier la proposition D.**
On a $\dfrac{e^{4x}}{e^{x}}=e^{4x-x}=e^{3x}$ : la proposition D est vraie. Les expressions correctes sont A, B et D.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $e^{x}e^{2x}$ », la proposition B : « $(e^{x})^3$ » et la proposition D : « $\dfrac{e^{4x}}{e^{x}}$ ».`,
    r`**Étape 1 — Appliquer la règle du quotient.**
On sait que $\dfrac{e^{A}}{e^{B}}=e^{A-B}$. Ici $A=4x+2$ et $B=x$.

**Étape 2 — Calculer la différence des exposants.**
On obtient
$$(4x+2)-x=3x+2.$$
Ainsi
$$\frac{e^{4x+2}}{e^{x}}=e^{3x+2}.$$

**Étape 3 — Conclure.**
La proposition A est correcte. La proposition B oublie le terme $2$, la proposition C ne soustrait pas l'exposant du dénominateur et la proposition D ajoute les exposants au lieu de les soustraire.

> **Conclusion.** La bonne réponse est la proposition A : « $e^{3x+2}$ ».`,
    r`**Étape 1 — Appliquer la règle du quotient.**
On sait que $\dfrac{e^{A}}{e^{B}}=e^{A-B}$. Ici $A=2x+5$ et $B=x+1$.

**Étape 2 — Calculer la différence des exposants.**
On obtient
$$(2x+5)-(x+1)=2x+5-x-1=x+4.$$
Ainsi
$$\frac{e^{2x+5}}{e^{x+1}}=e^{x+4}.$$

**Étape 3 — Conclure.**
En comparant avec $e^{x+c}$, on trouve $c=4$. Il faut prendre garde au signe moins devant $x+1$ dans la soustraction.

> **Conclusion.** La valeur cherchée est $\boxed{4}$.`,
    r`**Étape 1 — Rappeler la propriété des puissances.**
Pour tout réel $a$ et tout entier $n$, on a $(e^{a})^n=e^{a\times n}=e^{na}$. Cette règle prolonge la propriété $e^{a}e^{b}=e^{a+b}$.

**Étape 2 — Vérifier sur un exemple.**
Pour $n=2$, $(e^{a})^2=e^{a}e^{a}=e^{a+a}=e^{2a}$. Pour $n=3$, $(e^{a})^3=e^{a}e^{a}e^{a}=e^{3a}$. Le mécanisme se répète pour tout entier $n$.

**Étape 3 — Conclure.**
L'égalité $(e^{a})^n=e^{na}$ est vraie pour tout réel $a$ et tout entier $n$. L'affirmation est vraie.

> **Conclusion.** L'affirmation est vraie : la réponse est « vrai ».`,
    r`**Étape 1 — Appliquer la règle du quotient.**
Pour tous réels $a$ et $b$, on a $e^{a-b}=\dfrac{e^{a}}{e^{b}}$.

**Étape 2 — Écarter les autres propositions.**
L'expression $e^{a}e^{b}$ vaut $e^{a+b}$, et non $e^{a-b}$. Le quotient $\dfrac{e^{b}}{e^{a}}$ vaut $e^{b-a}$, qui est l'inverse de $e^{a-b}$. Enfin $e^{a-b}$ est strictement positif et ne peut pas être égal à son opposé $-e^{a-b}$.

**Étape 3 — Conclure.**
La seule écriture correcte est $\dfrac{e^{a}}{e^{b}}$, ce qui correspond à la proposition D.

> **Conclusion.** La bonne réponse est la proposition D : « $\dfrac{e^{a}}{e^{b}}$ ».`,
    r`**Étape 1 — Vérifier les propositions A et B.**
On a $e^{2x}e=e^{2x+1}$ : la proposition A est vraie. De même $e^{x+1}e^{x}=e^{x+1+x}=e^{2x+1}$ : la proposition B est vraie.

**Étape 2 — Réfuter la proposition C.**
L'expression $e^{2x}+e$ est une somme, alors que $e^{2x+1}=e^{2x}e$ est un produit. Ces deux expressions ne sont pas égales pour tout réel $x$. La proposition C est fausse.

**Étape 3 — Vérifier la proposition D.**
Comme $e^{0}=1$, on a $e^{2x+1}e^{0}=e^{2x+1}\times1=e^{2x+1}$ : la proposition D est vraie. Les expressions correctes sont A, B et D.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $e^{2x}e$ », la proposition B : « $e^{x+1}e^{x}$ » et la proposition D : « $e^{2x+1}e^{0}$ ».`,
    r`**Étape 1 — Réfuter les propositions A et C.**
On a $e^{2x}=(e^{x})^2$, et non $2e^{x}$ : la proposition A est fausse. De même $e^{x+2}=e^{x}e^{2}$, et non $e^{x}+2$ : la proposition C est fausse.

**Étape 2 — Réfuter la proposition D.**
La quantité $e^{-x}$ est strictement positive, tandis que $-e^{x}$ est strictement négative. Elles ne peuvent pas être égales : la proposition D est fausse.

**Étape 3 — Vérifier la proposition B.**
La règle du produit donne $e^{x+2}=e^{x}e^{2}$ pour tout réel $x$. La proposition B est vraie, et c'est la seule.

> **Conclusion.** La bonne réponse est la proposition B : « $e^{x+2}=e^{x}e^{2}$ ».`,
    r`**Étape 1 — Appliquer la règle du produit et du quotient.**
On a $e^{3}e^{x}=e^{x+3}$, puis
$$\frac{e^{3}e^{x}}{e^{2}}=\frac{e^{x+3}}{e^{2}}=e^{(x+3)-2}=e^{x+1}.$$

**Étape 2 — Identifier la constante $c$.**
En comparant avec $e^{x+c}$, on trouve $c=1$. On peut aussi regrouper les constantes : $\dfrac{e^{3}}{e^{2}}=e^{3-2}=e^{1}=e$.

**Étape 3 — Conclure.**
L'exposant constant cherché est $c=1$. Le résultat final est $e^{x+1}=e^{x}e$.

> **Conclusion.** La valeur cherchée est $\boxed{1}$.`,
    r`**Étape 1 — Appliquer la règle du produit.**
Pour tout réel $x$, on a $e^{x}e^{-x}=e^{x+(-x)}=e^{0}$.

**Étape 2 — Calculer la valeur.**
Comme $e^{0}=1$, on obtient $e^{x}e^{-x}=1$. On peut aussi écrire $e^{-x}=\dfrac{1}{e^{x}}$, ce qui donne $e^{x}\times\dfrac{1}{e^{x}}=1$.

**Étape 3 — Conclure.**
L'égalité est vraie pour tout réel $x$. L'affirmation est vraie : $e^{-x}$ est l'inverse de $e^{x}$.

> **Conclusion.** L'affirmation est vraie : la réponse est « vrai ».`,
    r`**Étape 1 — Traduire les deux égalités.**
La propriété du produit donne $e^{a}e^{b}=e^{a+b}$, donc $a+b=9$. De même, $e^{a-b}=e^{3}$ donne $a-b=3$.

**Étape 2 — Résoudre le système.**
En additionnant les deux égalités, on obtient $2a=12$, donc $a=6$. On en déduit $b=9-a=3$.

**Étape 3 — Calculer $e^{2a}$.**
On a $2a=2\times6=12$, donc $e^{2a}=e^{12}$. L'exposant cherché est $n=12$.

> **Conclusion.** La valeur cherchée est $\boxed{12}$.`,
    r`**Étape 1 — Vérifier les propositions A, B et C.**
La règle du produit donne $e^{a+b}=e^{a}e^{b}$ : la proposition A est vraie. La règle du quotient donne $e^{a-b}=\dfrac{e^{a}}{e^{b}}$ : la proposition B est vraie. La propriété des puissances donne $(e^{a})^n=e^{na}$ : la proposition C est vraie.

**Étape 2 — Réfuter la proposition D.**
On a $e^{2x}=(e^{x})^2$, et non $2e^{x}$. Par exemple, en $x=0$, $e^{0}=1$ alors que $2e^{0}=2$. La proposition D est fausse.

**Étape 3 — Conclure.**
Les égalités vraies sont celles des propositions A, B et C.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $e^{a+b}=e^{a}e^{b}$ », la proposition B : « $e^{a-b}=\dfrac{e^{a}}{e^{b}}$ » et la proposition C : « $(e^{a})^n=e^{na}$ ».`,
  ],
  "tle-exponentielle-p11-s3": [
    r`**Étape 1 — Rappeler la définition de la fonction exponentielle.**
La fonction exponentielle est l'unique fonction dérivable sur $\mathbb{R}$ telle que $f'=f$ et $f(0)=1$.

**Étape 2 — Appliquer l'égalité $f'=f$.**
Pour la fonction définie par $f(x)=e^{x}$, on a donc $f'(x)=e^{x}$ pour tout réel $x$. La fonction exponentielle est sa propre dérivée.

**Étape 3 — Conclure.**
La proposition D est correcte. Les propositions A, B et C ne correspondent pas à la dérivée de l'exponentielle : la dérivée n'est ni nulle, ni constante égale à $1$, ni une puissance de $x$.

> **Conclusion.** La bonne réponse est la proposition D : « $e^{x}$ ».`,
    r`**Étape 1 — Reconnaître une fonction composée.**
On écrit $f(x)=e^{u(x)}$ avec $u(x)=2x$. La dérivée de $u$ est $u'(x)=2$.

**Étape 2 — Appliquer la formule de composition.**
On sait que $(e^{u})'=u'e^{u}$. Ainsi
$$f'(x)=2e^{2x}.$$

**Étape 3 — Évaluer en $0$.**
On remplace $x$ par $0$ :
$$f'(0)=2e^{2\times0}=2e^{0}=2\times1=2.$$
Le facteur $2$ est essentiel : sans lui, on obtiendrait à tort $1$.

> **Conclusion.** La valeur cherchée est $\boxed{2}$.`,
    r`**Étape 1 — Utiliser le signe de la dérivée.**
Pour la fonction exponentielle, on a $f'(x)=e^{x}$. Or $e^{x}>0$ pour tout réel $x$.

**Étape 2 — Conclure sur la variation.**
La dérivée est strictement positive sur $\mathbb{R}$ : la fonction exponentielle est donc strictement croissante sur $\mathbb{R}$. En particulier, pour tous réels $a$ et $b$, $a<b$ entraîne $e^{a}<e^{b}$.

**Étape 3 — Répondre.**
L'affirmation est vraie : l'exponentielle est strictement croissante sur $\mathbb{R}$.

> **Conclusion.** L'affirmation est vraie : la réponse est « vrai ».`,
    r`**Étape 1 — Reconnaître une fonction composée.**
On écrit $f(x)=e^{u(x)}$ avec $u(x)=3x$. La dérivée de $u$ est $u'(x)=3$.

**Étape 2 — Appliquer la formule de composition.**
On obtient
$$f'(x)=3e^{3x}.$$

**Étape 3 — Évaluer en $0$.**
On remplace $x$ par $0$ :
$$f'(0)=3e^{3\times0}=3e^{0}=3\times1=3.$$
On vérifie ainsi que le coefficient $3$ de l'exposant devient un facteur multiplicatif dans la dérivée.

> **Conclusion.** La valeur cherchée est $\boxed{3}$.`,
    r`**Étape 1 — Vérifier les propositions A et B.**
La dérivée de l'exponentielle est elle-même : $(e^{x})'=e^{x}$, proposition A vraie. Pour une fonction composée $e^{u}$, la formule est $(e^{u})'=u'e^{u}$, proposition B vraie.

**Étape 2 — Vérifier la proposition C.**
On a $f''(x)=e^{x}>0$ pour tout réel $x$. La dérivée seconde est strictement positive : la fonction exponentielle est donc convexe sur $\mathbb{R}$. La proposition C est vraie.

**Étape 3 — Réfuter la proposition D.**
Comme $f'(x)=e^{x}>0$, la fonction exponentielle est strictement croissante, et non décroissante. La proposition D est fausse. Les affirmations vraies sont A, B et C.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $(e^{x})'=e^{x}$ », la proposition B : « $(e^{u})'=u'e^{u}$ » et la proposition C : « La fonction exponentielle est convexe sur $\mathbb{R}$. ».`,
    r`**Étape 1 — Reconnaître une fonction composée.**
On écrit $f(x)=e^{u(x)}$ avec $u(x)=-x$. La dérivée de $u$ est $u'(x)=-1$.

**Étape 2 — Appliquer la formule de composition.**
On sait que $(e^{u})'=u'e^{u}$. Ainsi
$$f'(x)=-1\times e^{-x}=-e^{-x}.$$

**Étape 3 — Conclure.**
La proposition B est correcte. La proposition A oublie le facteur $u'=-1$, la proposition C confond $e^{-x}$ avec $e^{x}$ et la proposition D oublie à la fois le signe et l'exposant.

> **Conclusion.** La bonne réponse est la proposition B : « $-e^{-x}$ ».`,
    r`**Étape 1 — Appliquer la formule du produit.**
La fonction $f$ est le produit de $u(x)=x$ et de $v(x)=e^{x}$. On a $u'(x)=1$ et $v'(x)=e^{x}$.

**Étape 2 — Calculer la dérivée.**
La formule $(uv)'=u'v+uv'$ donne
$$f'(x)=1\times e^{x}+x e^{x}=(x+1)e^{x}.$$

**Étape 3 — Évaluer en $0$.**
On remplace $x$ par $0$ :
$$f'(0)=(0+1)e^{0}=1\times1=1.$$
Le terme $x e^{x}$ s'annule en $0$, seul $e^{x}$ reste.

> **Conclusion.** La valeur cherchée est $\boxed{1}$.`,
    r`**Étape 1 — Reconnaître une fonction composée.**
On écrit $e^{2x}=e^{u(x)}$ avec $u(x)=2x$. La dérivée de $u$ est $u'(x)=2$.

**Étape 2 — Calculer la dérivée.**
La formule de composition donne
$$(e^{2x})'=2e^{2x}.$$

**Étape 3 — Réfuter l'affirmation.**
L'affirmation propose $(e^{2x})'=e^{2x}$, en oubliant le facteur $2$. Par exemple, en $x=0$, la dérivée vaut $2$ alors que $e^{2\times0}=1$. L'affirmation est fausse.

> **Conclusion.** L'affirmation est fausse : la réponse est « faux ».`,
    r`**Étape 1 — Dériver chacun des deux termes.**
On a $(e^{x})'=e^{x}$. Pour $e^{-x}$, la formule de composition donne $(e^{-x})'=-e^{-x}$.

**Étape 2 — Calculer la dérivée de la somme.**
Ainsi
$$f'(x)=e^{x}-e^{-x}.$$

**Étape 3 — Évaluer en $0$.**
On remplace $x$ par $0$ :
$$f'(0)=e^{0}-e^{0}=1-1=0.$$
La fonction $f$ admet donc une tangente horizontale au point d'abscisse $0$.

> **Conclusion.** La valeur cherchée est $\boxed{0}$.`,
    r`**Étape 1 — Vérifier les propositions A et B.**
Pour $e^{3x}$, la formule de composition donne $(e^{3x})'=3e^{3x}$ : la proposition A est vraie. Pour $e^{-x}$, on obtient $(e^{-x})'=-e^{-x}$ : la proposition B est vraie.

**Étape 2 — Vérifier la proposition C.**
La dérivée seconde de l'exponentielle est $e^{x}>0$. La fonction exponentielle est donc convexe sur $\mathbb{R}$ : la proposition C est vraie.

**Étape 3 — Réfuter la proposition D.**
La dérivée de l'exponentielle est strictement positive, donc la fonction est strictement croissante sur $\mathbb{R}$. Elle est bien monotone. La proposition D est fausse. Les affirmations vraies sont A, B et C.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $(e^{3x})'=3e^{3x}$ », la proposition B : « $(e^{-x})'=-e^{-x}$ » et la proposition C : « La fonction exponentielle est convexe sur $\mathbb{R}$. ».`,
    r`**Étape 1 — Chercher une primitive de la forme $C e^{2x}$.**
On sait qu'une primitive de $u'e^{u}$ est $e^{u}+C$. Ici on peut poser $u(x)=2x$, donc $u'(x)=2$. Ainsi $2e^{2x}$ a pour primitive $e^{2x}+C$.

**Étape 2 — Ajuster le coefficient.**
On veut une primitive de $e^{2x}=\dfrac{1}{2}\times2e^{2x}$. En multipliant la primitive précédente par $\dfrac{1}{2}$, on obtient
$$F(x)=\frac{1}{2}e^{2x}+C.$$

**Étape 3 — Vérifier et conclure.**
On a bien $F'(x)=\dfrac{1}{2}\times2e^{2x}=e^{2x}$. La proposition C est correcte. Les propositions A et B donnent des dérivées $4e^{2x}$ et $2e^{2x}$, et la proposition D ne convient pas non plus.

> **Conclusion.** La bonne réponse est la proposition C : « $\dfrac{1}{2}e^{2x}+C$ ».`,
    r`**Étape 1 — Reconnaître une fonction composée.**
On écrit $f(x)=e^{u(x)}$ avec $u(x)=x^{2}$. La dérivée de $u$ est $u'(x)=2x$.

**Étape 2 — Calculer la dérivée.**
La formule de composition donne
$$f'(x)=u'(x)e^{u(x)}=2x e^{x^2}.$$

**Étape 3 — Évaluer en $1$ et arrondir.**
On remplace $x$ par $1$ :
$$f'(1)=2\times1\times e^{1^2}=2e.$$
Avec $e\approx2{,}718$, on obtient $2e\approx5{,}436$. L'arrondi au centième est $5{,}44$.

> **Conclusion.** La valeur approchée cherchée est $\boxed{5{,}44}$.`,
    r`**Étape 1 — Dériver $e^{u}+C$.**
Soit $u$ une fonction dérivable. La formule de composition donne
$$(e^{u}+C)'=u'e^{u}+0=u'e^{u}.$$

**Étape 2 — Interpréter le résultat.**
Dire que $u'e^{u}$ est la dérivée de $e^{u}+C$ signifie précisément que $e^{u}+C$ est une primitive de $u'e^{u}$ sur tout intervalle où $u$ est dérivable.

**Étape 3 — Conclure.**
L'affirmation est vraie. La constante $C$ permet de décrire toutes les primitives de $u'e^{u}$.

> **Conclusion.** L'affirmation est vraie : la réponse est « vrai ».`,
    r`**Étape 1 — Reconnaître une fonction composée.**
On écrit $f(x)=e^{u(x)}$ avec $u(x)=-2x$. La dérivée de $u$ est $u'(x)=-2$.

**Étape 2 — Calculer la dérivée.**
La formule de composition donne
$$f'(x)=-2e^{-2x}.$$

**Étape 3 — Évaluer en $0$.**
On remplace $x$ par $0$ :
$$f'(0)=-2e^{-2\times0}=-2e^{0}=-2\times1=-2.$$
La proposition A est donc correcte.

> **Conclusion.** La bonne réponse est la proposition A : « $-2$ ».`,
    r`**Étape 1 — Vérifier les deux premières propositions.**
Pour $e^{2x}$, on a $(e^{2x})'=2e^{2x}$ : la proposition A est vraie. Comme la dérivée de $e^{2x}$ est $2e^{2x}$, la fonction $e^{2x}$ est bien une primitive de $2e^{2x}$ : la proposition B est vraie.

**Étape 2 — Vérifier la proposition C.**
Pour $e^{-x}$, la dérivée est $-e^{-x}$ : la proposition C est vraie.

**Étape 3 — Réfuter la proposition D.**
La dérivée de $-e^{x}$ est $-e^{x}$, et non $e^{x}$. Donc $-e^{x}$ n'est pas une primitive de $e^{x}$ ; la primitive générale de $e^{x}$ est $e^{x}+C$. La proposition D est fausse. Les affirmations vraies sont A, B et C.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $(e^{2x})'=2e^{2x}$ », la proposition B : « $e^{2x}$ est une primitive de $2e^{2x}$. » et la proposition C : « $(e^{-x})'=-e^{-x}$ ».`,
    r`**Étape 1 — Calculer la dérivée de $f$.**
On a $f(x)=e^{2x}-2x$. La dérivée de $e^{2x}$ est $2e^{2x}$ et la dérivée de $-2x$ est $-2$. Ainsi
$$f'(x)=2e^{2x}-2=2(e^{2x}-1).$$

**Étape 2 — Étudier le signe de $f'$.**
On sait que $e^{2x}-1$ a le signe de $2x$ : il est négatif pour $x<0$, nul en $x=0$ et positif pour $x>0$. La fonction $f$ est donc décroissante sur $]-\infty,0]$ et croissante sur $[0,+\infty[$.

**Étape 3 — Conclure.**
La fonction $f$ admet un minimum global en $x=0$, qui correspond à la proposition A.

> **Conclusion.** La bonne réponse est la proposition A : « $x=0$ ».`,
    r`**Étape 1 — Reconnaître une fonction composée.**
On écrit $f(x)=e^{u(x)}$ avec $u(x)=x^2-2x$. La dérivée de $u$ est $u'(x)=2x-2$.

**Étape 2 — Calculer la dérivée.**
La formule de composition donne
$$f'(x)=(2x-2)e^{x^2-2x}.$$

**Étape 3 — Évaluer en $1$.**
On remplace $x$ par $1$ :
$$f'(1)=(2\times1-2)e^{1^2-2\times1}=0\times e^{-1}=0.$$
La proposition demandée est donc la valeur $0$.

> **Conclusion.** La valeur cherchée est $\boxed{0}$.`,
    r`**Étape 1 — Reconnaître une fonction composée.**
On écrit $f(x)=e^{u(x)}$ avec $u(x)=x^{2}$. La dérivée de $u$ est $u'(x)=2x$.

**Étape 2 — Calculer la dérivée correcte.**
La formule de composition donne
$$f'(x)=u'(x)e^{u(x)}=2x e^{x^2}.$$

**Étape 3 — Réfuter l'affirmation.**
L'affirmation propose $f'(x)=2e^{x^2}$, en oubliant le facteur $x$. Par exemple, en $x=1$, la dérivée correcte vaut $2e$, alors que $2e^{1^2}=2e$ coïncide par hasard, mais en $x=0$, la dérivée correcte vaut $0$ alors que la formule proposée donne $2$. L'affirmation est fausse.

> **Conclusion.** L'affirmation est fausse : la réponse est « faux ».`,
    r`**Étape 1 — Reconnaître la forme $u'e^{u}$.**
On pose $u(x)=x^2+x$. Alors $u'(x)=2x+1$. L'intégrande est donc exactement $u'(x)e^{u(x)}$.

**Étape 2 — Écrire la primitive générale.**
Une primitive de $u'e^{u}$ est $e^{u}+C$. Ainsi
$$F(x)=e^{x^2+x}+C.$$

**Étape 3 — Utiliser la condition initiale.**
On a $F(0)=e^{0}+C=1+C$. La condition $F(0)=0$ donne $C=-1$. Ainsi $F(x)=e^{x^2+x}-1$, et
$$F(1)=e^{2}-1\approx7{,}389-1=6{,}389.$$
L'arrondi au centième est $6{,}39$.

> **Conclusion.** La valeur approchée cherchée est $\boxed{6{,}39}$.`,
    r`**Étape 1 — Vérifier les propositions A et B.**
La formule de composition donne $(e^{u})'=u'e^{u}$ : la proposition A est vraie. Pour $u(x)=x$, on a $(e^{x})'=e^{x}$, et $e^{x}>0$ : la proposition B est vraie.

**Étape 2 — Vérifier la proposition C.**
La dérivée seconde de l'exponentielle est $e^{x}>0$, donc la fonction exponentielle est convexe sur $\mathbb{R}$ : la proposition C est vraie.

**Étape 3 — Réfuter la proposition D.**
La dérivée de $e^{-x}+C$ est $-e^{-x}$, et non $e^{x}$. Cette fonction n'est donc pas une primitive de $e^{x}$. La proposition D est fausse. Les affirmations vraies sont A, B et C.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $(e^{u})'=u'e^{u}$ », la proposition B : « $(e^{x})'=e^{x}>0$ » et la proposition C : « La fonction exponentielle est convexe sur $\mathbb{R}$. ».`,
  ],
  "tle-exponentielle-p11-s5": [
    r`**Étape 1 — Utiliser l'injectivité de l'exponentielle.**
Pour tous réels $A$ et $B$, on a $e^{A}=e^{B}$ si et seulement si $A=B$. Ici $A=2x$ et $B=4$.

**Étape 2 — Résoudre l'équation obtenue.**
On obtient $2x=4$, donc
$$x=\frac{4}{2}=2.$$

**Étape 3 — Conclure.**
La solution est $x=2$, ce qui correspond à la proposition A. On vérifie que $e^{2\times2}=e^{4}$.

> **Conclusion.** La bonne réponse est la proposition A : « $x=2$ ».`,
    r`**Étape 1 — Utiliser l'équivalence $e^{A}=e^{B}$.**
La fonction exponentielle est strictement croissante, donc $e^{A}=e^{B}$ équivaut à $A=B$. Ici $A=x$ et $B=3$.

**Étape 2 — Résoudre.**
On obtient directement
$$x=3.$$

**Étape 3 — Conclure.**
La solution de l'équation est $x=3$. On peut vérifier que $e^{3}=e^{3}$, ce qui est bien vrai. On retrouve l'équivalence $e^{A}=e^{B}\iff A=B$ avec $A=x$ et $B=3$.

> **Conclusion.** La valeur cherchée est $\boxed{3}$.`,
    r`**Étape 1 — Rappeler la stricte croissance.**
La fonction exponentielle est strictement croissante sur $\mathbb{R}$. Elle est donc injective : deux réels ont la même image par $\exp$ si et seulement s'ils sont égaux.

**Étape 2 — Écrire l'équivalence.**
Ainsi, pour tous réels $A$ et $B$,
$$e^{A}=e^{B}\iff A=B.$$
La réciproque est immédiate : si $A=B$, alors $e^{A}=e^{B}$.

**Étape 3 — Conclure.**
L'équivalence est vraie, ce qui permet de résoudre les équations exponentielles en égalant les exposants.

> **Conclusion.** L'affirmation est vraie : la réponse est « vrai ».`,
    r`**Étape 1 — Utiliser l'injectivité de l'exponentielle.**
On a $e^{x+1}=e^{2x}$ si et seulement si $x+1=2x$.

**Étape 2 — Résoudre l'équation.**
On isole $x$ :
$$x+1=2x\iff 1=2x-x\iff x=1.$$

**Étape 3 — Conclure.**
La solution est $x=1$. On peut vérifier que $e^{1+1}=e^{2}$ et $e^{2\times1}=e^{2}$. L'égalité des exposants $x+1=2x$ est bien satisfaite pour $x=1$, et pour cette seule valeur.

> **Conclusion.** La valeur cherchée est $\boxed{1}$.`,
    r`**Étape 1 — Vérifier les deux premières équivalences.**
L'exponentielle est strictement croissante, donc $e^{A}=e^{B}$ équivaut à $A=B$ : la proposition A est vraie. De même, $e^{A}<e^{B}$ équivaut à $A<B$ : la proposition B est vraie.

**Étape 2 — Vérifier la proposition C.**
Pour $B>0$, la fonction $\ln$ est strictement croissante. En appliquant $\ln$ aux deux membres de $e^{A}\le B$, on obtient $A\le\ln B$, et réciproquement. La proposition C est vraie.

**Étape 3 — Réfuter la proposition D.**
L'équivalence correcte est $e^{A}=e^{B}\iff A=B$, et non $A=-B$. Par exemple, $e^{1}=e^{1}$ mais $e^{1}\neq e^{-1}$. La proposition D est fausse. Les affirmations vraies sont A, B et C.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $e^{A}=e^{B}\iff A=B$ », la proposition B : « $e^{A}<e^{B}\iff A<B$ » et la proposition C : « Pour $B>0$, $e^{A}\le B\iff A\le\ln B$ ».`,
    r`**Étape 1 — Utiliser la fonction logarithme.**
Pour $B>0$, on a $e^{A}=B$ si et seulement si $A=\ln B$. Ici $B=2>0$ et $A=x$.

**Étape 2 — Appliquer l'équivalence.**
On obtient
$$e^{x}=2\iff x=\ln2.$$

**Étape 3 — Conclure.**
La solution est $x=\ln2$, ce qui correspond à la proposition B. La valeur $2$ serait la solution de $\ln x=2$, pas de $e^{x}=2$.

> **Conclusion.** La bonne réponse est la proposition B : « $x=\ln2$ ».`,
    r`**Étape 1 — Utiliser l'injectivité de l'exponentielle.**
On a $e^{x-1}=1=e^{0}$, donc l'équation équivaut à $x-1=0$.

**Étape 2 — Résoudre.**
On obtient
$$x-1=0\iff x=1.$$

**Étape 3 — Conclure.**
La solution est $x=1$. On vérifie que $e^{1-1}=e^{0}=1$. L'équation $e^{x-1}=1$ a donc pour unique solution $x=1$, puisque l'exponentielle est strictement croissante et ne vaut $1$ qu'en $0$.

> **Conclusion.** La valeur cherchée est $\boxed{1}$.`,
    r`**Étape 1 — Rappeler le sens de l'inégalité.**
La fonction exponentielle est strictement croissante. Pour tous réels $A$ et $B$, $e^{A}<e^{B}$ équivaut donc à $A<B$, et non à $A>B$.

**Étape 2 — Donner un contre-exemple.**
Prenons $A=0$ et $B=1$. On a $e^{0}=1<e^{1}=e$, et pourtant $A=0<1=B$. L'affirmation proposée, qui exige $A>B$, est contredite.

**Étape 3 — Conclure.**
L'équivalence annoncée est fausse : la stricte croissance conserve le sens de l'inégalité.

> **Conclusion.** L'affirmation est fausse : la réponse est « faux ».`,
    r`**Étape 1 — Utiliser l'injectivité de l'exponentielle.**
On a $e^{3x}=e^{x+4}$ si et seulement si $3x=x+4$.

**Étape 2 — Résoudre l'équation.**
On obtient
$$3x=x+4\iff 3x-x=4\iff 2x=4\iff x=2.$$

**Étape 3 — Conclure.**
La solution est $x=2$. On peut vérifier que $e^{3\times2}=e^{6}$ et $e^{2+4}=e^{6}$. L'équation se ramène bien à $3x=x+4$, dont l'unique solution est $x=2$.

> **Conclusion.** La valeur cherchée est $\boxed{2}$.`,
    r`**Étape 1 — Vérifier les trois premières équivalences.**
Comme $1=e^{0}$ et que l'exponentielle est strictement croissante, $e^{x}<1=e^{0}$ équivaut à $x<0$ : la proposition A est vraie. De même $e^{x}\ge1$ équivaut à $x\ge0$ : la proposition B est vraie. Enfin $e^{x}\le e^{2}$ équivaut à $x\le2$ : la proposition C est vraie.

**Étape 2 — Réfuter la proposition D.**
On a $e^{x}>e^{3}$ si et seulement si $x>3$, et non $x<3$. Par exemple, $x=0$ donne $e^{0}=1<e^{3}$, donc $x=0$ n'est pas solution. La proposition D est fausse.

**Étape 3 — Conclure.**
Les équivalences vraies sont A, B et C.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $e^{x}<1\iff x<0$ », la proposition B : « $e^{x}\ge1\iff x\ge0$ » et la proposition C : « $e^{x}\le e^{2}\iff x\le2$ ».`,
    r`**Étape 1 — Utiliser la stricte croissance de l'exponentielle.**
On a $e^{2x}<e^{x+3}$ si et seulement si $2x<x+3$.

**Étape 2 — Résoudre l'inéquation.**
On obtient
$$2x<x+3\iff 2x-x<3\iff x<3.$$

**Étape 3 — Conclure.**
L'ensemble des solutions est $]-\infty,3[$, ce qui correspond à la proposition A. En effet, la stricte croissance de l'exponentielle permet de conserver le sens de l'inégalité entre les exposants.

> **Conclusion.** La bonne réponse est la proposition A : « $x<3$ ».`,
    r`**Étape 1 — Effectuer le changement de variable.**
On pose $X=e^{x}$. Comme $e^{x}>0$, on impose $X>0$. L'équation devient
$$X^2-3X+2=0.$$

**Étape 2 — Résoudre en $X$.**
On factorise : $(X-1)(X-2)=0$, donc $X=1$ ou $X=2$. Ces deux valeurs sont strictement positives et conviennent.

**Étape 3 — Revenir à $x$ et compter.**
On a $e^{x}=1\iff x=0$ et $e^{x}=2\iff x=\ln2$. L'équation admet donc deux solutions réelles distinctes, $0$ et $\ln2$.

> **Conclusion.** Le nombre de solutions cherché est $\boxed{2}$.`,
    r`**Étape 1 — Rappeler l'équivalence avec le logarithme.**
Pour $B>0$, la stricte croissance de $\ln$ permet d'appliquer $\ln$ aux deux membres de $e^{A}\le B$. On obtient $A\le\ln B$. La réciproque est vraie en appliquant l'exponentielle, strictement croissante.

**Étape 2 — Vérifier les conditions.**
L'équivalence exige $B>0$, car $\ln B$ n'est défini que pour $B$ strictement positif. Le réel $A$ peut être quelconque.

**Étape 3 — Conclure.**
L'équivalence $e^{A}\le B\iff A\le\ln B$ est vraie pour tout réel $A$ et tout réel $B>0$.

> **Conclusion.** L'affirmation est vraie : la réponse est « vrai ».`,
    r`**Étape 1 — Utiliser l'injectivité de l'exponentielle.**
On a $e^{x^2}=e^{2x}$ si et seulement si $x^2=2x$.

**Étape 2 — Résoudre l'équation.**
On factorise :
$$x^2=2x\iff x^2-2x=0\iff x(x-2)=0.$$
Les solutions sont $x=0$ et $x=2$.

**Étape 3 — Conclure.**
L'ensemble des solutions est $\{0,2\}$, ce qui correspond à la proposition C. On peut vérifier que $e^{0^2}=e^{0}=1$ et $e^{2\times0}=1$, puis que $e^{2^2}=e^{4}$ et $e^{2\times2}=e^{4}$.

> **Conclusion.** La bonne réponse est la proposition C : « $\{0,2\}$ ».`,
    r`**Étape 1 — Vérifier les trois premières affirmations.**
Comme $X=e^{x}$, on a $X>0$ : la proposition A est vraie. De plus $e^{2x}=(e^{x})^2=X^2$, donc l'équation devient $X^2-3X+2=0$ : la proposition B est vraie. En factorisant, $(X-1)(X-2)=0$, donc $X=1$ ou $X=2$ : la proposition C est vraie.

**Étape 2 — Réfuter la proposition D.**
Les solutions en $X$ sont $1$ et $2$. En revenant à $x$, on résout $e^{x}=1$ et $e^{x}=2$, ce qui donne $x=0$ et $x=\ln2$, et non $x=1$ et $x=2$. La proposition D est fausse.

**Étape 3 — Conclure.**
Les affirmations vraies sont A, B et C.

> **Conclusion.** Les bonnes réponses sont la proposition A : « On doit imposer $X>0$. », la proposition B : « L'équation devient $X^2-3X+2=0$. » et la proposition C : « Les solutions en $X$ sont $X=1$ et $X=2$. ».`,
    r`**Étape 1 — Poser $X=e^{x}$.**
On impose $X>0$. Comme $e^{2x}=X^2$, l'équation devient
$$X^2-5X+6=0.$$

**Étape 2 — Résoudre en $X$.**
On factorise : $(X-2)(X-3)=0$, donc $X=2$ ou $X=3$. Ces deux valeurs sont bien strictement positives.

**Étape 3 — Revenir à $x$.**
On a $e^{x}=2\iff x=\ln2$ et $e^{x}=3\iff x=\ln3$. L'ensemble des solutions est donc $\{\ln2,\ln3\}$, ce qui correspond à la proposition D.

> **Conclusion.** La bonne réponse est la proposition D : « $\{\ln2,\ln3\}$ ».`,
    r`**Étape 1 — Utiliser la stricte croissance de l'exponentielle.**
On a $e^{2x}\le e^{x+5}$ si et seulement si $2x\le x+5$.

**Étape 2 — Résoudre l'inéquation.**
On obtient
$$2x\le x+5\iff 2x-x\le5\iff x\le5.$$

**Étape 3 — Chercher le plus grand entier.**
Les entiers solutions sont tous les entiers inférieurs ou égaux à $5$. Le plus grand d'entre eux est $5$, et il vérifie bien $e^{10}\le e^{10}$.

> **Conclusion.** La valeur cherchée est $\boxed{5}$.`,
    r`**Étape 1 — Rappeler le signe de l'exponentielle.**
Pour tout réel $x$, on a $e^{2x}>0$. Une quantité strictement positive ne peut jamais être strictement négative.

**Étape 2 — Conclure sur l'inéquation.**
L'inégalité $e^{2x}<0$ n'est donc vérifiée par aucun réel $x$. L'ensemble des solutions est l'ensemble vide.

**Étape 3 — Répondre.**
L'affirmation disant que l'inéquation n'a aucune solution réelle est vraie.

> **Conclusion.** L'affirmation est vraie : la réponse est « vrai ».`,
    r`**Étape 1 — Poser $X=e^{x}$.**
On impose $X>0$. L'équation $e^{2x}-4e^{x}+3=0$ devient
$$X^2-4X+3=0.$$

**Étape 2 — Résoudre en $X$.**
On factorise : $(X-1)(X-3)=0$, donc $X=1$ ou $X=3$. Ces deux valeurs sont strictement positives.

**Étape 3 — Revenir à $x$ et choisir la plus grande solution.**
On a $e^{x}=1\iff x=0$ et $e^{x}=3\iff x=\ln3$. La plus grande solution est $\ln3\approx1{,}099$. Son arrondi au centième est $1{,}10$.

> **Conclusion.** La valeur approchée cherchée est $\boxed{1{,}10}$.`,
    r`**Étape 1 — Vérifier les deux premières équivalences.**
La stricte croissance de l'exponentielle donne $e^{A}=e^{B}\iff A=B$ : la proposition A est vraie. Elle donne aussi $e^{A}<e^{B}\iff A<B$ : la proposition B est vraie.

**Étape 2 — Vérifier la proposition C.**
Pour $B>0$, on peut appliquer $\ln$ aux deux membres de $e^{A}\le B$, ce qui donne $A\le\ln B$. La réciproque est vraie. La proposition C est vraie.

**Étape 3 — Réfuter la proposition D.**
L'équation $e^{x}=-1$ n'a aucune solution, car $e^{x}>0$ pour tout réel $x$. En particulier, $x=0$ donne $e^{0}=1\neq-1$. La proposition D est fausse. Les affirmations vraies sont A, B et C.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $e^{A}=e^{B}\iff A=B$ », la proposition B : « $e^{A}<e^{B}\iff A<B$ » et la proposition C : « Pour $B>0$, $e^{A}\le B\iff A\le\ln B$ ».`,
  ],
  "tle-exponentielle-p11-s6": [
    r`**Étape 1 — Reconnaître l'équation $y'=ay$.**
L'équation $y'=3y$ est de la forme $y'=ay$ avec $a=3$. Le cours indique que les solutions sont $y(x)=C e^{ax}$, où $C$ est une constante réelle.

**Étape 2 — Remplacer $a$ par $3$.**
On obtient donc
$$y(x)=C e^{3x}.$$

**Étape 3 — Conclure.**
La proposition A est correcte. La proposition B multiplie $C$ par $3$, la proposition C utilise $a=\dfrac{1}{3}$ et la proposition D propose une fonction affine, qui ne convient pas.

> **Conclusion.** La bonne réponse est la proposition A : « $y(x)=C e^{3x}$ ».`,
    r`**Étape 1 — Dériver $y(x)=5e^{2x}$.**
Pour $y(x)=5e^{2x}$, la formule de composition donne
$$y'(x)=5\times2e^{2x}=10e^{2x}.$$

**Étape 2 — Comparer $y'$ et $y$.**
On remarque que $10e^{2x}=2\times5e^{2x}=2y(x)$. Ainsi $y'=2y$.

**Étape 3 — Conclure.**
En comparant avec $y'=ay$, on lit $a=2$. Le coefficient $a$ est l'exposant du facteur exponentiel, et non le coefficient $5$ placé devant.

> **Conclusion.** La valeur cherchée est $\boxed{2}$.`,
    r`**Étape 1 — Vérifier que $y(x)=C e^{ax}$ est solution.**
En dérivant, on obtient $y'(x)=C\times a e^{ax}=a\times C e^{ax}=ay(x)$. Donc toute fonction de cette forme est solution de $y'=ay$.

**Étape 2 — Justifier qu'il n'y en a pas d'autres.**
Si $y$ est une solution, on pose $g(x)=y(x)e^{-ax}$. Alors $g'(x)=y'(x)e^{-ax}-ay(x)e^{-ax}=0$, donc $g$ est constante. Ainsi $y(x)=C e^{ax}$ avec $C=g(0)$.

**Étape 3 — Conclure.**
Les solutions sont exactement les fonctions $y(x)=C e^{ax}$. L'affirmation est vraie.

> **Conclusion.** L'affirmation est vraie : la réponse est « vrai ».`,
    r`**Étape 1 — Utiliser la forme générale des solutions.**
Les solutions de $y'=ay$ s'écrivent $y(x)=C e^{ax}$. En $x=0$, on obtient
$$y(0)=C e^{a\times0}=C e^{0}=C.$$

**Étape 2 — Identifier la condition initiale.**
L'énoncé donne $y(0)=7$. En comparant avec $y(0)=C$, on obtient directement $C=7$.

**Étape 3 — Conclure.**
La constante cherchée est $C=7$, et la solution correspondante est $y(x)=7e^{ax}$. Dans le cas général, $C$ est donc toujours égal à $y(0)$.

> **Conclusion.** La valeur cherchée est $\boxed{7}$.`,
    r`**Étape 1 — Vérifier les trois premières propositions.**
La forme générale des solutions de $y'=ay$ est $y(x)=C e^{ax}$ : la proposition A est vraie. En utilisant $y(0)=C$, la condition $y(0)=y_0$ donne $C=y_0$, donc $y(x)=y_0 e^{ax}$ : la proposition B est vraie. Enfin, pour $q>0$, la propriété des puissances donne $q^n=e^{n\ln q}$ : la proposition C est vraie.

**Étape 2 — Réfuter la proposition D.**
La solution générale dépend d'une constante $C$ arbitraire : il n'y a pas seulement $y(x)=e^{ax}$. Par exemple, $y(x)=2e^{ax}$ est aussi solution. La proposition D est fausse.

**Étape 3 — Conclure.**
Les affirmations vraies sont A, B et C.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Les solutions de $y'=ay$ sont $y(x)=C e^{ax}$. », la proposition B : « Si $y'=ay$ et $y(0)=y_0$, alors $y(x)=y_0 e^{ax}$. » et la proposition C : « Pour $q>0$, on a $q^n=e^{n\ln q}$. ».`,
    r`**Étape 1 — Écrire $q$ avec l'exponentielle.**
Pour $q>0$, on a $q=e^{\ln q}$. En élevant à la puissance $n$, on obtient
$$q^n=\left(e^{\ln q}\right)^n=e^{n\ln q}.$$

**Étape 2 — Comparer avec les propositions.**
La proposition B est exactement cette formule. La proposition A donne $e^{nq}$, qui ne convient pas ; la proposition C donne $ne^q$ ; la proposition D échange $n$ et $q$.

**Étape 3 — Conclure.**
La seule écriture correcte est $q^n=e^{n\ln q}$, ce qui correspond à la proposition B.

> **Conclusion.** La bonne réponse est la proposition B : « $e^{n\ln q}$ ».`,
    r`**Étape 1 — Écrire $9$ comme une puissance de $3$.**
On a $9=3^2$. Or $3=e^{\ln3}$, donc
$$9=3^2=\left(e^{\ln3}\right)^2=e^{2\ln3}.$$

**Étape 2 — Calculer l'exposant.**
Avec $\ln3\approx1{,}099$, on obtient
$$k=2\ln3\approx2\times1{,}099=2{,}198.$$

**Étape 3 — Arrondir au centième.**
La valeur $2{,}198$ a pour chiffre des centièmes $9$ et pour chiffre suivant $8$. L'arrondi au centième est donc $2{,}20$.

> **Conclusion.** La valeur approchée cherchée est $\boxed{2{,}20}$.`,
    r`**Étape 1 — Utiliser la définition du logarithme.**
Pour $q>0$, on a $q=e^{\ln q}$. C'est la relation fondamentale entre l'exponentielle et le logarithme.

**Étape 2 — Élever à la puissance $n$.**
En utilisant $(e^{a})^n=e^{na}$, on obtient
$$q^n=\left(e^{\ln q}\right)^n=e^{n\ln q}.$$

**Étape 3 — Conclure.**
La formule $q^n=e^{n\ln q}$ est vraie pour tout réel $q>0$ et tout entier $n$. L'affirmation est vraie.

> **Conclusion.** L'affirmation est vraie : la réponse est « vrai ».`,
    r`**Étape 1 — Dériver $y(x)=4e^{-0{,}5x}$.**
Avec $u(x)=-0{,}5x$, on a $u'(x)=-0{,}5$. La formule de composition donne
$$y'(x)=4\times(-0{,}5)e^{-0{,}5x}=-2e^{-0{,}5x}.$$

**Étape 2 — Comparer $y'$ et $y$.**
Or $-2e^{-0{,}5x}=-0{,}5\times4e^{-0{,}5x}=-0{,}5y(x)$. Ainsi $y'=-0{,}5y$.

**Étape 3 — Conclure.**
En comparant avec $y'=ay$, on lit $a=-0{,}5$. Le signe négatif traduit une décroissance exponentielle.

> **Conclusion.** La valeur cherchée est $\boxed{-0{,}5}$.`,
    r`**Étape 1 — Vérifier les deux premières propositions.**
La solution générale de $y'=ay$ est $y(x)=C e^{ax}$ : la proposition A est vraie. Si $y(0)=y_0$, alors $C=y_0$ et $y(x)=y_0 e^{ax}$ : la proposition B est vraie.

**Étape 2 — Vérifier la proposition C.**
Pour $q>0$, on écrit $q=e^{\ln q}$, puis $q^n=e^{n\ln q}$ : la proposition C est vraie.

**Étape 3 — Réfuter la proposition D.**
Si $y'=ay$ et $y(0)=0$, alors $y(x)=0\times e^{ax}=0$ : l'unique solution est la fonction nulle, et non $y(x)=e^{ax}$. La proposition D est fausse. Les affirmations vraies sont A, B et C.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Les solutions de $y'=ay$ sont $y(x)=C e^{ax}$. », la proposition B : « Si $y'=ay$ et $y(0)=y_0$, alors $y(x)=y_0 e^{ax}$. » et la proposition C : « Pour $q>0$, on a $q^n=e^{n\ln q}$. ».`,
    r`**Étape 1 — Écrire la solution avec la condition initiale.**
Pour $y'=ay$, la solution est $y(x)=y_0 e^{ax}$. Le temps de doublement $T$ est le réel positif tel que $y(T)=2y_0$.

**Étape 2 — Résoudre l'équation.**
On a $y_0 e^{aT}=2y_0$, donc $e^{aT}=2$. En appliquant $\ln$, on obtient $aT=\ln2$, soit
$$T=\frac{\ln2}{a}.$$

**Étape 3 — Conclure.**
La proposition A est correcte. Le temps de doublement est bien $\dfrac{\ln2}{a}$ pour $a>0$.

> **Conclusion.** La bonne réponse est la proposition A : « $T=\dfrac{\ln2}{a}$ ».`,
    r`**Étape 1 — Utiliser la formule du temps de doublement.**
Pour $y'=ay$ avec $a>0$, le temps de doublement est
$$T=\frac{\ln2}{a}.$$

**Étape 2 — Remplacer $a$ par $0{,}1$.**
On obtient
$$T=\frac{\ln2}{0{,}1}=10\ln2.$$
Avec $\ln2\approx0{,}693$, on a $T\approx10\times0{,}693=6{,}93$.

**Étape 3 — Conclure.**
Le temps de doublement est donc d'environ $6{,}93$ unités de temps. L'arrondi au centième est déjà $6{,}93$.

> **Conclusion.** La valeur approchée cherchée est $\boxed{6{,}93}$.`,
    r`**Étape 1 — Écrire la solution de $y'=-\lambda y$.**
Ici $a=-\lambda$. La solution avec $y(0)=y_0$ s'écrit $y(x)=y_0 e^{-\lambda x}$. La demi-vie $T$ est le réel positif tel que $y(T)=\dfrac{y_0}{2}$.

**Étape 2 — Résoudre l'équation.**
On a $y_0 e^{-\lambda T}=\dfrac{y_0}{2}$, donc $e^{-\lambda T}=\dfrac{1}{2}$. En passant à l'inverse, $e^{\lambda T}=2$, d'où $\lambda T=\ln2$ et
$$T=\frac{\ln2}{\lambda}.$$

**Étape 3 — Conclure.**
La demi-vie est bien $\dfrac{\ln2}{\lambda}$. L'affirmation est vraie.

> **Conclusion.** L'affirmation est vraie : la réponse est « vrai ».`,
    r`**Étape 1 — Reconnaître une décroissance exponentielle.**
L'équation $y'=-\lambda y$ est de la forme $y'=ay$ avec $a=-\lambda<0$. La solution est $y(x)=y_0 e^{-\lambda x}$.

**Étape 2 — Chercher la demi-vie.**
La demi-vie $T$ vérifie $y(T)=\dfrac{y_0}{2}$, donc $e^{-\lambda T}=\dfrac{1}{2}$, ce qui équivaut à $e^{\lambda T}=2$. Ainsi $\lambda T=\ln2$.

**Étape 3 — Conclure.**
On obtient $T=\dfrac{\ln2}{\lambda}$, ce qui correspond à la proposition D.

> **Conclusion.** La bonne réponse est la proposition D : « $T=\dfrac{\ln2}{\lambda}$ ».`,
    r`**Étape 1 — Vérifier les deux premières propositions.**
Pour $y'=ay$ avec $a>0$, le temps de doublement est $T=\dfrac{\ln2}{a}$ : la proposition A est vraie. Pour $y'=-\lambda y$ avec $\lambda>0$, la demi-vie est $T=\dfrac{\ln2}{\lambda}$ : la proposition B est vraie.

**Étape 2 — Vérifier la proposition C.**
La solution de $y'=ay$ avec $y(0)=y_0$ est $y(x)=y_0 e^{ax}$ : la proposition C est vraie.

**Étape 3 — Réfuter la proposition D.**
L'équation $y'=ay$ signifie que $y'$ est égale à $ay$, et non que $y$ est égale à $ay$. Les solutions sont les fonctions exponentielles $y(x)=C e^{ax}$. La proposition D est fausse. Les affirmations vraies sont A, B et C.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Si $a>0$, le temps de doublement de $y'=ay$ est $T=\dfrac{\ln2}{a}$. », la proposition B : « Si $y'=-\lambda y$ avec $\lambda>0$, la demi-vie est $T=\dfrac{\ln2}{\lambda}$. » et la proposition C : « Si $y'=ay$ et $y(0)=y_0$, alors $y(x)=y_0 e^{ax}$. ».`,
    r`**Étape 1 — Écrire la solution avec la condition initiale.**
L'équation $y'=0{,}2y$ est de la forme $y'=ay$ avec $a=0{,}2$. Avec $y(0)=1000$, la solution est
$$y(x)=1000e^{0{,}2x}.$$

**Étape 2 — Remplacer $x$ par $5$.**
On obtient
$$y(5)=1000e^{0{,}2\times5}=1000e^{1}=1000e.$$

**Étape 3 — Conclure.**
La taille de la population à $x=5$ est $1000e$, ce qui correspond à la proposition C.

> **Conclusion.** La bonne réponse est la proposition C : « $1000e$ ».`,
    r`**Étape 1 — Écrire la solution.**
Avec $y'=0{,}2y$ et $y(0)=1000$, on a $y(x)=1000e^{0{,}2x}$.

**Étape 2 — Évaluer en $x=5$.**
On obtient
$$y(5)=1000e^{0{,}2\times5}=1000e^{1}=1000e.$$

**Étape 3 — Calculer la valeur numérique.**
Avec $e\approx2{,}718$, on obtient $y(5)\approx1000\times2{,}718=2718$. L'arrondi à l'unité est donc $2718$. On peut vérifier la cohérence : entre $x=0$ et $x=5$, la population est multipliée par $e^{0{,}2\times5}=e\approx2{,}718$, donc elle passe bien de $1000$ à environ $2718$.

> **Conclusion.** La valeur cherchée est $\boxed{2718}$.`,
    r`**Étape 1 — Identifier $a$ et $y_0$.**
L'équation $y'=0{,}5y$ est de la forme $y'=ay$ avec $a=0{,}5$. La condition initiale donne $y_0=y(0)=2$.

**Étape 2 — Appliquer la formule $y(x)=y_0 e^{ax}$.**
On obtient
$$y(x)=2e^{0{,}5x}.$$

**Étape 3 — Vérifier et conclure.**
On a bien $y(0)=2e^{0}=2$ et $y'(x)=0{,}5\times2e^{0{,}5x}=0{,}5y(x)$. L'affirmation est vraie.

> **Conclusion.** L'affirmation est vraie : la réponse est « vrai ».`,
    r`**Étape 1 — Utiliser la formule de la demi-vie.**
Pour $y'=-\lambda y$ avec $\lambda>0$, la demi-vie est
$$T=\frac{\ln2}{\lambda}.$$

**Étape 2 — Remplacer $\lambda$ par $0{,}05$.**
On obtient
$$T=\frac{\ln2}{0{,}05}=20\ln2.$$
Avec $\ln2\approx0{,}693$, on a $T\approx20\times0{,}693=13{,}86$.

**Étape 3 — Conclure.**
La demi-vie est donc d'environ $13{,}86$ unités de temps. L'arrondi au centième est $13{,}86$.

> **Conclusion.** La valeur approchée cherchée est $\boxed{13{,}86}$.`,
    r`**Étape 1 — Vérifier les propositions A et B.**
Pour $q>0$, on écrit $q=e^{\ln q}$, donc $q^n=e^{n\ln q}$ : la proposition A est vraie. Les solutions de $y'=ay$ sont $y(x)=C e^{ax}$ : la proposition B est vraie.

**Étape 2 — Vérifier la proposition C.**
Pour $a>0$, le temps de doublement vérifie $e^{aT}=2$, donc $T=\dfrac{\ln2}{a}$ : la proposition C est vraie.

**Étape 3 — Réfuter la proposition D.**
La demi-vie de $y'=-\lambda y$ est $T=\dfrac{\ln2}{\lambda}$, et non $T=\lambda\ln2$. La proposition D est fausse. Les affirmations vraies sont A, B et C.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Pour $q>0$, on a $q^n=e^{n\ln q}$. », la proposition B : « Les solutions de $y'=ay$ sont $y(x)=C e^{ax}$. » et la proposition C : « Si $a>0$, le temps de doublement de $y'=ay$ est $T=\dfrac{\ln2}{a}$. ».`,
  ],
};
