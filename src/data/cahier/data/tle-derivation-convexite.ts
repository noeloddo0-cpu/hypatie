import type { CahierExerciseInput } from "../types";

/** Cahier d'entraînement — tle-derivation-convexite (Dérivation et convexité). Fichier généré : ne pas modifier à la main. */
const r = String.raw;

export const bank: Record<string, CahierExerciseInput[]> = {
  "tle-derivation-convexite-p0-s0": [
    { title: r`Convexité d'une fonction polynôme du second degré`, prompt: r`Soit $f$ la fonction définie sur $\mathbb{R}$ par $f(x)=x^2$. Quelle est la convexité de $f$ sur $\mathbb{R}$ ?`, type: "qcm", options: [r`$f$ est concave sur $\mathbb{R}$.`, r`$f$ est convexe sur $\mathbb{R}$.`, r`$f$ n'est ni convexe ni concave sur $\mathbb{R}$.`, r`On ne peut pas conclure sans connaître le signe de $f'$ sur $\mathbb{R}$.`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Dérivée seconde d'un monôme cubique`, prompt: r`Soit $f(x)=x^3$. Quelle est la valeur de $f''(2)$ ?`, type: "numeric", answer: { type: "numeric", value: 12 }, difficulty: 1 },
    { title: r`Signe de la dérivée seconde et convexité`, prompt: r`Si $f''(x)\ge 0$ pour tout $x$ d'un intervalle $I$, la fonction $f$ est-elle convexe sur $I$ ? Répondre par « oui » ou « non ».`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 1 },
    { title: r`Reconnaître convexité, concavité et inflexion`, prompt: r`Parmi les propositions suivantes sur la convexité, lesquelles sont vraies ?`, type: "multi", options: [r`Si $f''\ge 0$ sur un intervalle $I$, alors $f$ est convexe sur $I$.`, r`Si $f''\le 0$ sur un intervalle $I$, alors $f$ est concave sur $I$.`, r`Si $f''$ s'annule en changeant de signe en $a$, alors la courbe de $f$ admet un point d'inflexion en $a$.`, r`Si $f''(a)=0$, alors la courbe de $f$ admet toujours un point d'inflexion en $a$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 1 },
    { title: r`Dérivée seconde d'une exponentielle`, prompt: r`Soit $f(x)=e^{2x}$. Quelle est la valeur de $f''(0)$ ?`, type: "numeric", answer: { type: "numeric", value: 4 }, difficulty: 2 },
    { title: r`Point d'inflexion d'une fonction cubique`, prompt: r`Soit $f$ la fonction définie par $f(x)=x^3-3x^2$. En quelle valeur la courbe de $f$ admet-elle un point d'inflexion ?`, type: "qcm", options: [r`$x=0$`, r`$x=2$`, r`$x=1$`, r`La courbe n'admet pas de point d'inflexion, car $f''$ s'annule sans changer de signe.`], answer: { type: "qcm", correct: [2] }, difficulty: 2 },
    { title: r`Dérivée seconde en zéro`, prompt: r`Soit $f(x)=x^3-3x^2$. Quelle est la valeur de $f''(0)$ ?`, type: "numeric", answer: { type: "numeric", value: -6 }, difficulty: 2 },
    { title: r`Convexité de la fonction cube`, prompt: r`La fonction $f$ définie par $f(x)=x^3$ est-elle convexe sur $\mathbb{R}$ ? Répondre par « oui » ou « non ».`, type: "short", answer: { type: "short", accepted: ["non"] }, difficulty: 2 },
    { title: r`Fonctions convexes sur un intervalle`, prompt: r`Parmi les fonctions suivantes, lesquelles sont convexes sur l'intervalle indiqué ?`, type: "multi", options: [r`La fonction définie par $f(x)=x^2$ sur $\mathbb{R}$.`, r`La fonction définie par $f(x)=e^x$ sur $\mathbb{R}$.`, r`La fonction définie par $f(x)=\ln x$ sur $]0,+\infty[$.`, r`La fonction définie par $f(x)=x^4$ sur $\mathbb{R}$.`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 3 },
    { title: r`Dérivée seconde de l'exponentielle moins un`, prompt: r`Soit $f(x)=e^x-1-x$. Quelle est la valeur de $f''(0)$ ?`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 3 },
    { title: r`Dérivée seconde de $x e^x$ en zéro`, prompt: r`Soit $f(x)=x e^x$. Quelle est la valeur de $f''(0)$ ?`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 3 },
    { title: r`Intervalle de convexité d'une fonction cubique`, prompt: r`Soit $f$ la fonction définie par $f(x)=x^3-3x^2$. Sur quel ensemble $f$ est-elle convexe ?`, type: "qcm", options: [r`$]-\infty,1]$`, r`$[1,+\infty[$`, r`$\mathbb{R}$`, r`On ne peut pas conclure, car $f''$ s'annule en $x=1$ et une dérivée seconde qui s'annule empêche de connaître la convexité.`], answer: { type: "qcm", correct: [1] }, difficulty: 3 },
    { title: r`Convexité de $x^4$`, prompt: r`La fonction $f$ définie par $f(x)=x^4$ est-elle convexe sur $\mathbb{R}$ ? Répondre par « oui » ou « non ».`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 4 },
    { title: r`Étude complète de la fonction cube`, prompt: r`Parmi les affirmations suivantes sur $f(x)=x^3$, lesquelles sont vraies ?`, type: "multi", options: [r`$f''(x)=6x$ pour tout réel $x$.`, r`$f$ est concave sur $]-\infty,0]$ et convexe sur $[0,+\infty[$.`, r`La courbe de $f$ admet un point d'inflexion à l'origine.`, r`$f$ est convexe sur $\mathbb{R}$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 4 },
    { title: r`Dérivée seconde de $x e^{2x}$ en zéro`, prompt: r`Soit $f(x)=x e^{2x}$. Quelle est la valeur de $f''(0)$ ?`, type: "numeric", answer: { type: "numeric", value: 4 }, difficulty: 4 },
    { title: r`Position de la courbe de l'exponentielle par rapport à sa tangente`, prompt: r`On considère $f(x)=e^x$ et sa tangente au point d'abscisse $0$. Quelle affirmation est correcte ?`, type: "qcm", options: [r`La courbe est au-dessus de sa tangente : $e^x\ge 1+x$ pour tout réel $x$.`, r`La courbe est en dessous de sa tangente : $e^x\le 1+x$ pour tout réel $x$.`, r`La courbe traverse sa tangente en $x=0$ sans changer de côté.`, r`On ne peut rien conclure, car la tangente en $0$ n'est définie que pour $x$ voisin de $0$ et la fonction $e^x$ n'est pas définie sur $\mathbb{R}$.`], answer: { type: "qcm", correct: [0] }, difficulty: 4 },
    { title: r`Inégalité classique avec le logarithme`, prompt: r`Parmi les inégalités suivantes, laquelle est vraie pour tout réel $x>0$ ?`, type: "qcm", options: [r`$e^x\le 1+x$ pour tout réel $x$, car la courbe de l'exponentielle est en dessous de sa tangente en $0$.`, r`$\ln x\ge x-1$ pour tout $x>0$.`, r`$\sin x\ge x$ pour tout réel $x$.`, r`$\ln x\le x-1$ pour tout $x>0$.`], answer: { type: "qcm", correct: [3] }, difficulty: 5 },
    { title: r`Inégalité avec le sinus`, prompt: r`L'inégalité $\sin x\le x$ est-elle vraie pour tout $x\ge0$ ? Répondre par « oui » ou « non ».`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 5 },
    { title: r`Inégalités classiques et point d'inflexion`, prompt: r`Parmi les propositions suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`Pour tout réel $x$, $e^x\ge 1+x$.`, r`Pour tout $x>0$, $\ln x\le x-1$.`, r`Pour tout $x\ge0$, $\sin x\le x$.`, r`Si $f''(a)=0$, alors la courbe de $f$ admet un point d'inflexion en $a$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 6 },
    { title: r`Minimum de l'exponentielle moins $x$`, prompt: r`Soit $f(x)=e^x-x$. Quelle est la valeur du minimum de $f$ sur $\mathbb{R}$ ?`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 6 },
  ],
  "tle-derivation-convexite-p1-s0": [
    { title: r`Dérivée d'une puissance d'une fonction affine`, prompt: r`Quelle est la dérivée de la fonction $f$ définie par $f(x)=(3x+1)^4$ ?`, type: "qcm", options: [r`$4(3x+1)^3$`, r`$12(3x+1)^3$`, r`$3(3x+1)^3$`, r`On ne peut pas appliquer la règle de la puissance, car $3x+1$ n'est pas une fonction dérivable sur $\mathbb{R}$.`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Dérivée d'un cube en zéro`, prompt: r`Soit $f(x)=(2x+1)^3$. Quelle est la valeur de $f'(0)$ ?`, type: "numeric", answer: { type: "numeric", value: 6 }, difficulty: 1 },
    { title: r`Dérivée d'une puissance composée`, prompt: r`La dérivée de $f(x)=(3x+1)^4$ est-elle $12(3x+1)^3$ ? Répondre par « oui » ou « non ».`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 1 },
    { title: r`Formules de dérivation des composées`, prompt: r`Parmi les formules suivantes de dérivation d'une fonction composée, lesquelles sont correctes ?`, type: "multi", options: [r`La dérivée de $u^n$ est $n u' u^{n-1}$.`, r`La dérivée de $\sqrt{u}$ est $\frac{u'}{2\sqrt{u}}$ lorsque $u>0$.`, r`La dérivée de $e^u$ est $u' e^u$.`, r`La dérivée de $f\circ u$ est la composée $f'\circ u'$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 1 },
    { title: r`Dérivée d'une racine carrée en zéro`, prompt: r`Soit $f(x)=\sqrt{2x+1}$. Quelle est la valeur de $f'(0)$ ?`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 2 },
    { title: r`Dérivée de la racine d'une somme de carrés`, prompt: r`Quelle est la dérivée de la fonction $f$ définie par $f(x)=\sqrt{x^2+1}$ ?`, type: "qcm", options: [r`$\frac{1}{2\sqrt{x^2+1}}$`, r`$\frac{2x}{\sqrt{x^2+1}}$`, r`$\frac{x}{\sqrt{x^2+1}}$`, r`On ne peut pas dériver cette fonction, car la fonction racine carrée n'est dérivable qu'en $0$.`], answer: { type: "qcm", correct: [2] }, difficulty: 2 },
    { title: r`Dérivée d'un logarithme en zéro`, prompt: r`Soit $f(x)=\ln(2x+1)$. Quelle est la valeur de $f'(0)$ ?`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 2 },
    { title: r`Dérivée d'un logarithme composé`, prompt: r`La dérivée de $f(x)=\ln(x^2+1)$ est-elle $\frac{2x}{x^2+1}$ ? Répondre par « oui » ou « non ».`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 2 },
    { title: r`Reconnaître des dérivées composées correctes`, prompt: r`Parmi les dérivées suivantes, lesquelles sont correctes ?`, type: "multi", options: [r`La dérivée de $\sin(3x+1)$ est $3\cos(3x+1)$.`, r`La dérivée de $e^{x^2}$ est $2x e^{x^2}$.`, r`La dérivée de $\sqrt{x^2+1}$ est $\frac{x}{\sqrt{x^2+1}}$.`, r`La dérivée de $(2x+1)^3$ est $3(2x+1)^2$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 3 },
    { title: r`Dérivée d'un sinus en zéro`, prompt: r`Soit $f(x)=\sin(3x)$. Quelle est la valeur de $f'(0)$ ?`, type: "numeric", answer: { type: "numeric", value: 3 }, difficulty: 3 },
    { title: r`Dérivée d'une puissance de $x^2+1$`, prompt: r`Soit $f(x)=(x^2+1)^3$. Quelle est la valeur de $f'(1)$ ?`, type: "numeric", answer: { type: "numeric", value: 24 }, difficulty: 3 },
    { title: r`Dérivée d'un quotient élevé au cube`, prompt: r`Quelle est la dérivée de la fonction $f$ définie par $f(x)=\left(\frac{x}{x+1}\right)^3$ sur $\mathbb{R}\setminus\{-1\}$ ?`, type: "qcm", options: [r`$\frac{3x^2}{(x+1)^3}$`, r`$\frac{3x^2}{(x+1)^4}$`, r`$\frac{3x^2}{(x+1)^2}$`, r`On ne peut pas dériver cette fonction comme une composée, car la fonction $x\mapsto \left(\frac{x}{x+1}\right)^3$ n'est pas définie en $-1$.`], answer: { type: "qcm", correct: [1] }, difficulty: 3 },
    { title: r`Dérivabilité de la racine d'un carré en zéro`, prompt: r`La fonction $f$ définie par $f(x)=\sqrt{x^2}$ est-elle dérivable en $0$ ? Répondre par « oui » ou « non ».`, type: "short", answer: { type: "short", accepted: ["non"] }, difficulty: 4 },
    { title: r`Domaines de dérivabilité de fonctions composées`, prompt: r`Parmi les propositions suivantes sur les domaines de dérivabilité, lesquelles sont vraies ?`, type: "multi", options: [r`La fonction $x\mapsto \sqrt{x^2+1}$ est dérivable sur $\mathbb{R}$.`, r`La fonction $x\mapsto \ln(x^2+1)$ est dérivable sur $\mathbb{R}$.`, r`La fonction $x\mapsto \sqrt{x^2}$ est dérivable sur $\mathbb{R}^*$.`, r`La fonction $x\mapsto \frac{1}{x^2+1}$ est dérivable sur $\mathbb{R}^*$ seulement.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 4 },
    { title: r`Dérivée d'un logarithme de somme exponentielle`, prompt: r`Soit $f(x)=\ln(e^x+1)$. Quelle est la valeur de $f'(0)$ ?`, type: "numeric", answer: { type: "numeric", value: 0.5 }, difficulty: 4 },
    { title: r`Dérivée d'une exponentielle de racine carrée`, prompt: r`Quelle est la dérivée de la fonction $f$ définie par $f(x)=e^{\sqrt{x}}$ sur $]0,+\infty[$ ?`, type: "qcm", options: [r`$\frac{e^{\sqrt{x}}}{2\sqrt{x}}$`, r`$\frac{e^{\sqrt{x}}}{\sqrt{x}}$`, r`$e^{\sqrt{x}}$`, r`On ne peut pas dériver cette fonction, car $x\mapsto \sqrt{x}$ n'est pas dérivable sur $]0,+\infty[$ et la composée ne l'est donc pas.`], answer: { type: "qcm", correct: [0] }, difficulty: 4 },
    { title: r`Dérivée d'un sinus de carré`, prompt: r`Quelle est la dérivée de la fonction $f$ définie par $f(x)=\sin(x^2)$ ?`, type: "qcm", options: [r`On ne peut pas dériver cette fonction comme une composée, car la fonction $x\mapsto x^2$ change de signe sur $\mathbb{R}$.`, r`$\cos(x^2)$`, r`$-2x\cos(x^2)$`, r`$2x\cos(x^2)$`], answer: { type: "qcm", correct: [3] }, difficulty: 5 },
    { title: r`Dérivabilité d'un logarithme de trinôme`, prompt: r`La fonction $f$ définie par $f(x)=\ln(x^2-x+1)$ est-elle dérivable sur $\mathbb{R}$ ? Répondre par « oui » ou « non ».`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 5 },
    { title: r`Dérivées composées et domaines`, prompt: r`Parmi les propositions suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`La dérivée de $\cos(x^2)$ est $-2x\sin(x^2)$.`, r`La dérivée de $\ln(x^2-x+1)$ est $\frac{2x-1}{x^2-x+1}$ sur $\mathbb{R}$.`, r`La dérivée de $\sqrt{x^2+2x+2}$ est $\frac{2x+2}{\sqrt{x^2+2x+2}}$ sur $\mathbb{R}$.`, r`La dérivée de $e^{x^2}$ est $2x e^{x^2}$ sur $\mathbb{R}$.`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 6 },
    { title: r`Dérivée d'un logarithme avec racine`, prompt: r`Soit $f(x)=\ln\left(\sqrt{x^2+1}+x\right)$. Quelle est la valeur de $f'(0)$ ?`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 6 },
  ],
  "tle-derivation-convexite-p1-s1": [
    { title: r`Formule de la dérivée d'une composée`, prompt: r`Parmi les formules suivantes, laquelle donne la dérivée de $f\circ u$ lorsque les conditions du théorème sont vérifiées ?`, type: "qcm", options: [r`$f'(u(x))\times u'(x)$`, r`$f'(u(x))\times u(x)$`, r`$f'(x)\times u'(x)$`, r`On ne peut pas donner de formule générale : la dérivée d'une composée dépend uniquement des valeurs de $u$ et jamais de $f$.`], answer: { type: "qcm", correct: [0] }, difficulty: 1 },
    { title: r`Dérivée d'un carré de fonction affine`, prompt: r`Soit $f(x)=(2x+3)^2$. Quelle est la valeur de $f'(1)$ ?`, type: "numeric", answer: { type: "numeric", value: 20 }, difficulty: 1 },
    { title: r`Notation de la dérivée d'une composée`, prompt: r`La dérivée de la composée $f\circ u$ est-elle donnée par $(f'\circ u)\times u'$ ? Répondre par « oui » ou « non ».`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 1 },
    { title: r`Hypothèses du théorème de composition`, prompt: r`Parmi les conditions suivantes, lesquelles font partie des hypothèses du théorème de dérivation d'une composée $f\circ u$ sur un intervalle $I$ ?`, type: "multi", options: [r`$u$ est dérivable sur $I$.`, r`$u(I)\subset J$.`, r`$f$ est dérivable sur $J$.`, r`$u$ est strictement croissante sur $I$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 1 },
    { title: r`Dérivée d'une racine affine en zéro`, prompt: r`Soit $f(x)=\sqrt{4x+1}$. Quelle est la valeur de $f'(0)$ ?`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 2 },
    { title: r`Dérivée d'une composée en un point`, prompt: r`On donne $u(1)=2$, $u'(1)=3$ et $f'(2)=5$. Quelle est la valeur de $(f\circ u)'(1)$ ?`, type: "qcm", options: [r`$8$`, r`$15$`, r`$5$`, r`On ne peut pas conclure, car il faudrait connaître $f(2)$ pour calculer la dérivée de la composée en $1$.`], answer: { type: "qcm", correct: [1] }, difficulty: 2 },
    { title: r`Dérivée d'une composée avec $u'(0)$ négatif`, prompt: r`On donne $u(0)=1$, $u'(0)=-2$ et $f'(1)=4$. Quelle est la valeur de $(f\circ u)'(0)$ ?`, type: "numeric", answer: { type: "numeric", value: -8 }, difficulty: 2 },
    { title: r`Dérivabilité de la racine d'un carré en zéro`, prompt: r`Si $u(x)=x^2$ et $f(t)=\sqrt{t}$, la fonction $f\circ u$ est-elle dérivable en $0$ ? Répondre par « oui » ou « non ».`, type: "short", answer: { type: "short", accepted: ["non"] }, difficulty: 2 },
    { title: r`Propriétés de la dérivation des composées`, prompt: r`Parmi les propositions suivantes sur la dérivation des composées, lesquelles sont vraies ?`, type: "multi", options: [r`Si $u$ est dérivable sur $I$ et $f$ dérivable sur $J$ avec $u(I)\subset J$, alors $f\circ u$ est dérivable sur $I$.`, r`$(f\circ u)'(x)=f'(u(x))\times u'(x)$.`, r`Si $u$ est dérivable en $a$ et $f$ dérivable en $u(a)$, alors $f\circ u$ est dérivable en $a$.`, r`Toute fonction composée $f\circ u$ est dérivable sur $I$ dès que $f$ est dérivable sur $J$, sans condition sur $u$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 3 },
    { title: r`Dérivée d'un carré de trinôme en un`, prompt: r`Soit $f(x)=(x^2+3x)^2$. Quelle est la valeur de $f'(1)$ ?`, type: "numeric", answer: { type: "numeric", value: 40 }, difficulty: 3 },
    { title: r`Dérivée d'une racine de trinôme en un`, prompt: r`Soit $f(x)=\sqrt{x^2+3}$. Quelle est la valeur de $f'(1)$ ?`, type: "numeric", answer: { type: "numeric", value: 0.5 }, difficulty: 3 },
    { title: r`Dérivée d'une exponentielle de racine`, prompt: r`Quelle est la dérivée de la fonction $h$ définie par $h(x)=e^{\sqrt{x^2+1}}$ sur $\mathbb{R}$ ?`, type: "qcm", options: [r`$2x e^{\sqrt{x^2+1}}$`, r`$\frac{e^{\sqrt{x^2+1}}}{\sqrt{x^2+1}}$`, r`$\frac{x e^{\sqrt{x^2+1}}}{\sqrt{x^2+1}}$`, r`On ne peut pas appliquer la formule de la composée, car la fonction $x\mapsto e^{\sqrt{x^2+1}}$ est la composée de trois fonctions et non de deux fonctions.`], answer: { type: "qcm", correct: [2] }, difficulty: 3 },
    { title: r`Dérivabilité d'un logarithme de carré en zéro`, prompt: r`Soit $f\circ u$ avec $u(x)=x^2$ et $f(t)=\ln t$. La fonction $f\circ u$ est-elle dérivable en $0$ ? Répondre par « oui » ou « non ».`, type: "short", answer: { type: "short", accepted: ["non"] }, difficulty: 4 },
    { title: r`Domaines de dérivabilité de composées`, prompt: r`Parmi les propositions suivantes sur des composées, lesquelles sont vraies ?`, type: "multi", options: [r`Si $u(x)=x^2$ et $f(t)=\sqrt{t}$, alors $f\circ u$ est dérivable sur $\mathbb{R}^*$.`, r`Si $u(x)=2x+1$ et $f(t)=\ln t$, alors $f\circ u$ est dérivable sur $]-\frac{1}{2},+\infty[$.`, r`Si $u(x)=x^2+1$ et $f(t)=\frac{1}{t}$, alors $f\circ u$ est dérivable sur $\mathbb{R}$.`, r`Si $u$ est dérivable sur $I$ et $f$ dérivable sur $J$, alors $f\circ u$ est dérivable sur $I$ sans condition sur $u(I)$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 4 },
    { title: r`Dérivée d'une exponentielle de trinôme en zéro`, prompt: r`Soit $f(x)=e^{x^2+2x}$. Quelle est la valeur de $f'(0)$ ?`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 4 },
    { title: r`Dérivée d'un logarithme de quotient`, prompt: r`Quelle est la dérivée de la fonction $h$ définie par $h(x)=\ln\left(\frac{x+1}{x-1}\right)$ sur $]1,+\infty[$ ?`, type: "qcm", options: [r`On ne peut pas dériver cette fonction, car le quotient $\frac{x+1}{x-1}$ n'est pas dérivable sur son domaine de définition.`, r`$\frac{2}{x^2-1}$`, r`$\frac{1}{x+1}+\frac{1}{x-1}$`, r`$-\frac{2}{x^2-1}$`], answer: { type: "qcm", correct: [3] }, difficulty: 4 },
    { title: r`Dérivée de l'exponentielle de l'inverse`, prompt: r`Quelle est la dérivée de la fonction $h$ définie par $h(x)=e^{1/x}$ sur $\mathbb{R}^*$ ?`, type: "qcm", options: [r`$-\frac{e^{1/x}}{x^2}$`, r`$\frac{e^{1/x}}{x^2}$`, r`$-\frac{e^{1/x}}{x}$`, r`On ne peut pas dériver $h$ sur $\mathbb{R}^*$, car la fonction $x\mapsto \frac{1}{x}$ n'est pas dérivable en $0$.`], answer: { type: "qcm", correct: [0] }, difficulty: 5 },
    { title: r`Dérivabilité de l'exponentielle de l'inverse`, prompt: r`La fonction $h$ définie par $h(x)=e^{1/x}$ est-elle dérivable sur $\mathbb{R}^*$ ? Répondre par « oui » ou « non ».`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 5 },
    { title: r`Synthèse de dérivées composées`, prompt: r`Parmi les propositions suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`La dérivée de $e^{1/x}$ sur $\mathbb{R}^*$ est $-\frac{e^{1/x}}{x^2}$.`, r`La dérivée de $\ln\left(\frac{x+1}{x-1}\right)$ sur $]1,+\infty[$ est $\frac{1}{x+1}-\frac{1}{x-1}$.`, r`La dérivée de $\sqrt{x^2+3}$ sur $\mathbb{R}$ est $\frac{x}{\sqrt{x^2+3}}$.`, r`Si $u$ est dérivable sur $I$ et $f$ dérivable sur $J$, alors $f\circ u$ est dérivable sur $I$ même si $u(I)$ n'est pas contenu dans $J$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 6 },
    { title: r`Dérivée d'un quotient au carré en deux`, prompt: r`Soit $f(x)=\left(\frac{x+1}{x-1}\right)^2$, définie sur $\mathbb{R}\setminus\{1\}$. Quelle est la valeur de $f'(2)$ ?`, type: "numeric", answer: { type: "numeric", value: -12 }, difficulty: 6 },
  ],
  "tle-derivation-convexite-p1-s2": [
    { title: r`Dérivée d'un cosinus composé`, prompt: r`Quelle est la formule correcte pour la dérivée de $x\mapsto \cos(u(x))$ lorsque $u$ est dérivable ?`, type: "qcm", options: [r`$-u'(x)\sin(u(x))$`, r`$u'(x)\sin(u(x))$`, r`$-u'(x)\cos(u(x))$`, r`On ne peut pas dériver une fonction de la forme $\cos(u(x))$ sans connaître l'expression développée de $u$.`], answer: { type: "qcm", correct: [0] }, difficulty: 1 },
    { title: r`Dérivée d'un sinus double en zéro`, prompt: r`Soit $f(x)=\sin(2x)$. Quelle est la valeur de $f'(0)$ ?`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 1 },
    { title: r`Formule de la racine carrée composée`, prompt: r`La dérivée de $\sqrt{u}$ est-elle $\frac{u'}{2\sqrt{u}}$ sur tout intervalle où $u>0$ ? Répondre par « oui » ou « non ».`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 1 },
    { title: r`Formules usuelles de composées`, prompt: r`Parmi les formules suivantes, lesquelles sont correctes ?`, type: "multi", options: [r`$(e^u)'=u'e^u$.`, r`$(\ln u)'=\frac{u'}{u}$ lorsque $u>0$.`, r`$\left(\frac{1}{u}\right)'=-\frac{u'}{u^2}$ lorsque $u\ne0$.`, r`$(u^n)'=n u^{n-1}$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 1 },
    { title: r`Dérivée de la tangente en zéro`, prompt: r`Soit $f(x)=\tan x$. Quelle est la valeur de $f'(0)$ ?`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 2 },
    { title: r`Dérivée d'un inverse affine`, prompt: r`Quelle est la dérivée de la fonction $f$ définie par $f(x)=\frac{1}{2x+1}$ sur $\mathbb{R}\setminus\{-\frac{1}{2}\}$ ?`, type: "qcm", options: [r`$\frac{2}{(2x+1)^2}$`, r`$-\frac{2}{(2x+1)^2}$`, r`$-\frac{1}{(2x+1)^2}$`, r`On ne peut pas dériver cette fonction avec la formule de l'inverse, car son dénominateur s'annule en $-\frac{1}{2}$.`], answer: { type: "qcm", correct: [1] }, difficulty: 2 },
    { title: r`Dérivée d'un logarithme affine en zéro`, prompt: r`Soit $f(x)=\ln(3x+2)$. Quelle est la valeur de $f'(0)$ ?`, type: "numeric", answer: { type: "numeric", value: 1.5 }, difficulty: 2 },
    { title: r`Dérivée d'une tangente double`, prompt: r`La dérivée de $f(x)=\tan(2x)$ est-elle $\frac{2}{\cos^2(2x)}$ ? Répondre par « oui » ou « non ».`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 2 },
    { title: r`Vérifier des dérivées de composées usuelles`, prompt: r`Parmi les dérivées suivantes, lesquelles sont correctes ?`, type: "multi", options: [r`La dérivée de $\cos(3x)$ est $-3\sin(3x)$.`, r`La dérivée de $e^{-x}$ est $-e^{-x}$.`, r`La dérivée de $\ln(2x)$ sur $]0,+\infty[$ est $\frac{1}{x}$.`, r`La dérivée de $\sqrt{4x+1}$ sur $]-\frac{1}{4},+\infty[$ est $\frac{4}{\sqrt{4x+1}}$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 3 },
    { title: r`Dérivée d'une exponentielle décroissante`, prompt: r`Soit $f(x)=e^{-2x}$. Quelle est la valeur de $f'(0)$ ?`, type: "numeric", answer: { type: "numeric", value: -2 }, difficulty: 3 },
    { title: r`Dérivée de la tangente double en zéro`, prompt: r`Soit $f(x)=\tan(2x)$. Quelle est la valeur de $f'(0)$ ?`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 3 },
    { title: r`Dérivée de $x\sqrt{x}$`, prompt: r`Quelle est la dérivée de la fonction $f$ définie par $f(x)=x\sqrt{x}$ sur $]0,+\infty[$ ?`, type: "qcm", options: [r`$\sqrt{x}$`, r`$\frac{1}{2}\sqrt{x}$`, r`$\frac{3}{2}\sqrt{x}$`, r`On ne peut pas dériver $x\sqrt{x}$ comme une puissance, car le produit de deux fonctions se dérive avec la formule $(uv)'=u'v+uv'$ et non avec la formule des puissances.`], answer: { type: "qcm", correct: [2] }, difficulty: 3 },
    { title: r`Dérivée d'un logarithme de cosinus`, prompt: r`La dérivée de $f(x)=\ln(\cos x)$ sur $]-\frac{\pi}{2},\frac{\pi}{2}[$ est-elle $-\tan x$ ? Répondre par « oui » ou « non ».`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 4 },
    { title: r`Dérivées de composées trigonométriques et inverses`, prompt: r`Parmi les dérivées suivantes, lesquelles sont correctes ?`, type: "multi", options: [r`La dérivée de $\sin(x^2)$ est $2x\cos(x^2)$.`, r`La dérivée de $e^{\cos x}$ est $-\sin x\,e^{\cos x}$.`, r`La dérivée de $\frac{1}{x^2+1}$ est $-\frac{2x}{(x^2+1)^2}$.`, r`La dérivée de $\ln(\sin x)$ sur $]0,\pi[$ est $\tan x$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 4 },
    { title: r`Dérivée d'une puissance négative en zéro`, prompt: r`Soit $f(x)=(2x+1)^{-2}$. Quelle est la valeur de $f'(0)$ ?`, type: "numeric", answer: { type: "numeric", value: -4 }, difficulty: 4 },
    { title: r`Dérivée de l'inverse d'une racine`, prompt: r`Quelle est la dérivée de la fonction $h$ définie par $h(x)=\frac{1}{\sqrt{x^2+1}}$ sur $\mathbb{R}$ ?`, type: "qcm", options: [r`On ne peut pas dériver cette fonction, car elle fait intervenir à la fois une racine carrée et un quotient, et les formules usuelles ne s'appliquent pas aux fonctions composées.`, r`$\frac{x}{(x^2+1)^{3/2}}$`, r`$-\frac{1}{2(x^2+1)^{3/2}}$`, r`$-\frac{x}{(x^2+1)^{3/2}}$`], answer: { type: "qcm", correct: [3] }, difficulty: 4 },
    { title: r`Dérivée du carré du logarithme`, prompt: r`Quelle est la dérivée de la fonction $f$ définie par $f(x)=(\ln x)^2$ sur $]0,+\infty[$ ?`, type: "qcm", options: [r`$\frac{2\ln x}{x}$`, r`$\frac{2}{x}$`, r`$\frac{1}{x^2}$`, r`On ne peut pas dériver $(\ln x)^2$, car le carré d'une fonction ne se dérive pas avec la formule des puissances composées.`], answer: { type: "qcm", correct: [0] }, difficulty: 5 },
    { title: r`Dérivabilité de la tangente sur un intervalle`, prompt: r`La fonction $f$ définie par $f(x)=\tan x$ est-elle dérivable sur $]-\frac{\pi}{2},\frac{\pi}{2}[$ ? Répondre par « oui » ou « non ».`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 5 },
    { title: r`Synthèse des cas usuels`, prompt: r`Parmi les propositions suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`La dérivée de $\tan(3x)$ sur $]-\frac{\pi}{6},\frac{\pi}{6}[$ est $\frac{3}{\cos^2(3x)}$.`, r`La dérivée de $(\ln x)^2$ sur $]0,+\infty[$ est $\frac{2\ln x}{x}$.`, r`La dérivée de $\frac{1}{\sqrt{x^2+1}}$ sur $\mathbb{R}$ est $-\frac{x}{(x^2+1)^{3/2}}$.`, r`La dérivée de $(2x+1)^{-2}$ sur $\mathbb{R}\setminus\{-\frac{1}{2}\}$ est $-2(2x+1)^{-3}$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 6 },
    { title: r`Dérivée d'un cosinus carré en un point`, prompt: r`Soit $f(x)=\cos^2(2x)$. Quelle est la valeur de $f'\left(\frac{\pi}{8}\right)$ ?`, type: "numeric", answer: { type: "numeric", value: -2 }, difficulty: 6 },
  ],
  "tle-derivation-convexite-p2-s0": [
    { title: r`Définition de la dérivée seconde`, prompt: r`Pour une fonction $f$ deux fois dérivable, que représente $f''(x)$ ?`, type: "qcm", options: [r`$(f(x))^2$`, r`$(f')'(x)$`, r`$f'(x)-f(x)$`, r`$\frac{f'(x)}{2}$`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Dérivée seconde de $x^3$ en $1$`, prompt: r`Soit $f(x)=x^3$. Que vaut $f''(1)$ ?`, type: "numeric", answer: { type: "numeric", value: 6 }, difficulty: 1 },
    { title: r`Définition de $f''$`, prompt: r`Vrai ou faux : si $f$ est deux fois dérivable sur un intervalle $I$, alors $f''$ est la dérivée de $f'$ sur $I$. Répondre par « vrai » ou « faux ».`, type: "short", answer: { type: "short", accepted: ["vrai"] }, difficulty: 1 },
    { title: r`Dérivée seconde d'un polynôme en $1$`, prompt: r`Soit $f(x)=2x^3-x^2$. Que vaut $f''(1)$ ?`, type: "numeric", answer: { type: "numeric", value: 10 }, difficulty: 1 },
    { title: r`Dérivée seconde de $x^2$`, prompt: r`Soit $f(x)=x^2$. Que vaut $f''(x)$ ?`, type: "qcm", options: [r`$0$`, r`$2x$`, r`$2$`, r`$x^2$`], answer: { type: "qcm", correct: [2] }, difficulty: 2 },
    { title: r`Dérivée seconde de $e^{2x}$`, prompt: r`Soit $f(x)=e^{2x}$. Que vaut $f''(x)$ ?`, type: "qcm", options: [r`$e^{2x}$`, r`$2e^{2x}$`, r`$4e^{2x}$`, r`$4xe^{2x}$`], answer: { type: "qcm", correct: [2] }, difficulty: 2 },
    { title: r`Dérivée seconde en $2$`, prompt: r`Soit $f(x)=x^4-2x^3$. Que vaut $f''(2)$ ?`, type: "numeric", answer: { type: "numeric", value: 24 }, difficulty: 2 },
    { title: r`Cinquième dérivée de $x^5$`, prompt: r`Vrai ou faux : pour $f(x)=x^5$, on a $f^{(5)}(x)=120$. Répondre par « vrai » ou « faux ».`, type: "short", answer: { type: "short", accepted: ["vrai"] }, difficulty: 2 },
    { title: r`Dérivée seconde de $\ln(2x+1)$ en $0$`, prompt: r`Soit $f(x)=\ln(2x+1)$ définie sur $]-1/2\,;\,+\infty[$. Que vaut $f''(0)$ ?`, type: "numeric", answer: { type: "numeric", value: -4 }, difficulty: 3 },
    { title: r`Reconnaître la dérivée seconde`, prompt: r`Parmi les affirmations suivantes, lesquelles sont vraies ? Cocher toutes les bonnes réponses.`, type: "multi", options: [r`Si $f$ est deux fois dérivable sur $I$, alors $f''$ est définie sur $I$.`, r`La dérivée seconde de $f$ est la dérivée de la dérivée de $f$.`, r`Si $f''$ existe en $a$, alors $f'$ est dérivable en $a$.`, r`La dérivée seconde de $f$ est toujours égale à $f$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 3 },
    { title: r`Dérivée seconde de $\sin(2x)$`, prompt: r`Soit $f(x)=\sin(2x)$. Que vaut $f''(x)$ ?`, type: "qcm", options: [r`$-4\sin(2x)$`, r`$4\sin(2x)$`, r`$-2\sin(2x)$`, r`$2\cos(2x)$`], answer: { type: "qcm", correct: [0] }, difficulty: 3 },
    { title: r`Dérivée seconde de $\frac{1}{x-1}$ en $2$`, prompt: r`Soit $f(x)=\frac{1}{x-1}$ définie sur $\mathbb{R}\setminus\{1\}$. Que vaut $f''(2)$ ?`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 3 },
    { title: r`Dérivée seconde de $\cos x$`, prompt: r`Vrai ou faux : pour $f(x)=\cos x$, on a $f''(x)=\cos x$. Répondre par « vrai » ou « faux ».`, type: "short", answer: { type: "short", accepted: ["faux"] }, difficulty: 4 },
    { title: r`Dérivée seconde de $xe^x$ en $0$`, prompt: r`Soit $f(x)=x e^x$. Que vaut $f''(0)$ ?`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 4 },
    { title: r`Dérivées successives de fonctions usuelles`, prompt: r`Parmi les affirmations suivantes, lesquelles sont vraies ? Cocher toutes les bonnes réponses.`, type: "multi", options: [r`Pour $f(x)=x^6$, on a $f^{(6)}(x)=720$.`, r`Pour $f(x)=e^{3x}$, on a $f''(x)=9e^{3x}$.`, r`Pour $f(x)=\ln x$, on a $f''(x)=\frac{1}{x^2}$.`, r`Pour $f(x)=\cos x$, on a $f^{(4)}(x)=\cos x$.`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 4 },
    { title: r`Dérivée seconde de $x^2e^x$ en $0$`, prompt: r`Soit $f(x)=x^2e^x$. Que vaut $f''(0)$ ?`, type: "qcm", options: [r`$0$`, r`$1$`, r`$4$`, r`$2$`], answer: { type: "qcm", correct: [3] }, difficulty: 4 },
    { title: r`Dérivée seconde de $x^2\ln x$ en $e$`, prompt: r`Soit $f(x)=x^2\ln x$ définie sur $]0\,;\,+\infty[$. Que vaut $f''(e)$ ?`, type: "numeric", answer: { type: "numeric", value: 5 }, difficulty: 5 },
    { title: r`Dérivée seconde de $e^{x^2}$`, prompt: r`Vrai ou faux : pour $f(x)=e^{x^2}$, on a $f''(x)=(4x^2+2)e^{x^2}$. Répondre par « vrai » ou « faux ».`, type: "short", answer: { type: "short", accepted: ["vrai"] }, difficulty: 5 },
    { title: r`Dérivée seconde d'un quotient en $3$`, prompt: r`Soit $f(x)=\frac{x+1}{x-1}$ définie sur $\mathbb{R}\setminus\{1\}$. Que vaut $f''(3)$ ?`, type: "numeric", answer: { type: "numeric", value: 0.5 }, difficulty: 6 },
    { title: r`Dérivées d'ordre supérieur`, prompt: r`Parmi les affirmations suivantes, lesquelles sont vraies ? Cocher toutes les bonnes réponses.`, type: "multi", options: [r`Pour $f(x)=x^7$, on a $f^{(7)}(x)=5040$.`, r`Pour $f(x)=\sin(3x)$, on a $f''(x)=-9\sin(3x)$.`, r`Pour $f(x)=e^{-2x}$, on a $f''(x)=4e^{-2x}$.`, r`Pour $f(x)=\frac{1}{x}$, on a $f''(x)=-\frac{2}{x^3}$ sur $\mathbb{R}^*$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 6 },
  ],
  "tle-derivation-convexite-p2-s1": [
    { title: r`Caractérisation des fonctions affines`, prompt: r`Soit $f$ deux fois dérivable sur un intervalle $I$. La fonction $f$ est affine sur $I$ si et seulement si :`, type: "qcm", options: [r`$f'=0$ sur $I$`, r`$f''=0$ sur $I$`, r`$f''>0$ sur tout l'intervalle $I$`, r`$f=0$ sur $I$`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Dérivée seconde de $3x-5$ en $2$`, prompt: r`Soit $f(x)=3x-5$. Que vaut $f''(2)$ ?`, type: "numeric", answer: { type: "numeric", value: 0 }, difficulty: 1 },
    { title: r`$f''=0$ implique-t-elle la constance ?`, prompt: r`Vrai ou faux : si $f''=0$ sur un intervalle $I$, alors $f$ est constante sur $I$. Répondre par « vrai » ou « faux ».`, type: "short", answer: { type: "short", accepted: ["faux"] }, difficulty: 1 },
    { title: r`Somme $f'+f''$ pour $f(x)=2x+1$`, prompt: r`Soit $f(x)=2x+1$. Que vaut $f'(x)+f''(x)$ pour tout réel $x$ ?`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 1 },
    { title: r`Fonction à dérivée seconde nulle sur $\mathbb{R}$`, prompt: r`Laquelle de ces fonctions a une dérivée seconde nulle sur $\mathbb{R}$ tout entier ?`, type: "qcm", options: [r`$x\mapsto x^2+3x+1$`, r`$x\mapsto e^x$`, r`$x\mapsto 5x-7$`, r`$x\mapsto x^3$`], answer: { type: "qcm", correct: [2] }, difficulty: 2 },
    { title: r`Argument clé de la réciproque`, prompt: r`Dans la démonstration de la réciproque « si $f''=0$ sur $I$, alors $f$ est affine », quel résultat utilise-t-on pour passer de $f''=0$ à $f'$ constante ?`, type: "qcm", options: [r`Le théorème des valeurs intermédiaires`, r`Le fait que $f'$ est strictement croissante`, r`Le fait que toute fonction dérivable sur un intervalle soit nécessairement affine sur cet intervalle`, r`Le fait qu'une fonction de dérivée nulle sur un intervalle est constante`], answer: { type: "qcm", correct: [3] }, difficulty: 2 },
    { title: r`Coefficient d'un trinôme de dérivée seconde nulle`, prompt: r`Soit $f(x)=a x^2+b x+c$ une fonction polynôme du second degré. On suppose que $f''=0$ sur $\mathbb{R}$. Que vaut $a$ ?`, type: "numeric", answer: { type: "numeric", value: 0 }, difficulty: 2 },
    { title: r`Primitive de la constante $3$`, prompt: r`Vrai ou faux : si $f'(x)=3$ pour tout $x$ d'un intervalle $I$, alors il existe une constante $C$ telle que $f(x)=3x+C$ sur $I$. Répondre par « vrai » ou « faux ».`, type: "short", answer: { type: "short", accepted: ["vrai"] }, difficulty: 2 },
    { title: r`Fonction affine définie par deux valeurs`, prompt: r`Soit $f$ deux fois dérivable sur $\mathbb{R}$ telle que $f''(x)=0$ pour tout $x$, $f(0)=2$ et $f(1)=5$. Que vaut $f(2)$ ?`, type: "numeric", answer: { type: "numeric", value: 8 }, difficulty: 3 },
    { title: r`Propriétés de la dérivée seconde nulle`, prompt: r`Parmi les affirmations suivantes, lesquelles sont vraies ? Cocher toutes les bonnes réponses.`, type: "multi", options: [r`Si $f$ est affine sur $I$, alors $f''=0$ sur $I$.`, r`Si $f''=0$ sur $I$, alors $f$ est constante sur $I$.`, r`Si $f''=0$ sur $I$, alors $f'$ est constante sur $I$.`, r`Une fonction dont la dérivée est nulle sur un intervalle $I$ est constante sur $I$.`], answer: { type: "multi", correct: [0, 2, 3] }, difficulty: 3 },
    { title: r`Dérivée seconde nulle de $3x^2+x$`, prompt: r`Soit $f(x)=3x^2+x$. Sur quel ensemble la dérivée seconde $f''$ est-elle nulle ?`, type: "qcm", options: [r`$\mathbb{R}$ tout entier, soit $]-\infty\,;\,+\infty[$`, r`$[0\,;\,+\infty[$`, r`aucun intervalle non vide`, r`$]-\infty\,;\,0[$`], answer: { type: "qcm", correct: [2] }, difficulty: 3 },
    { title: r`Dérivée seconde d'un quotient simplifiable`, prompt: r`Soit $f$ définie sur $\mathbb{R}\setminus\{-1\}$ par $f(x)=\frac{x^2+4x+3}{x+1}$. Que vaut $f''(0)$ ?`, type: "numeric", answer: { type: "numeric", value: 0 }, difficulty: 3 },
    { title: r`Quotient affine sur un intervalle`, prompt: r`Vrai ou faux : la fonction $f$ définie sur $\mathbb{R}\setminus\{1\}$ par $f(x)=\frac{x^2-1}{x-1}$ est affine sur l'intervalle $]1\,;\,+\infty[$. Répondre par « vrai » ou « faux ».`, type: "short", answer: { type: "short", accepted: ["vrai"] }, difficulty: 4 },
    { title: r`Valeur en $0$ avec dérivée connue`, prompt: r`Soit $f$ deux fois dérivable sur $\mathbb{R}$ telle que $f''=0$ sur $\mathbb{R}$, $f'(0)=4$ et $f(1)=7$. Que vaut $f(0)$ ?`, type: "numeric", answer: { type: "numeric", value: 3 }, difficulty: 4 },
    { title: r`Reconnaître une fonction affine`, prompt: r`Parmi les affirmations suivantes, lesquelles sont vraies ? Cocher toutes les bonnes réponses.`, type: "multi", options: [r`La fonction $f(x)=\frac{x^2-9}{x-3}$ est affine sur chacun des intervalles de son domaine de définition.`, r`La fonction $f(x)=x^2$ n'est pas affine sur $\mathbb{R}$ car $f''(x)=2\ne0$.`, r`La fonction $f(x)=3x-2$ est affine sur $\mathbb{R}$ et sa dérivée seconde y est nulle.`, r`Toute fonction dont la dérivée seconde s'annule en un point est affine sur $\mathbb{R}$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 4 },
    { title: r`Valeur en $5$ d'une fonction affine`, prompt: r`Soit $f$ deux fois dérivable sur $\mathbb{R}$ telle que $f''(x)=0$ pour tout $x$, $f(1)=2$ et $f(3)=8$. Que vaut $f(5)$ ?`, type: "qcm", options: [r`$14$`, r`$11$`, r`$12$`, r`$16$, soit le double de $f(3)$`], answer: { type: "qcm", correct: [0] }, difficulty: 4 },
    { title: r`Valeur en $3$ avec dérivée connue`, prompt: r`Soit $f$ deux fois dérivable sur $\mathbb{R}$ telle que $f''=0$ sur $\mathbb{R}$, $f'(2)=5$ et $f(0)=1$. Que vaut $f(3)$ ?`, type: "numeric", answer: { type: "numeric", value: 16 }, difficulty: 5 },
    { title: r`Annulation en un seul point`, prompt: r`Vrai ou faux : si $f$ est deux fois dérivable sur un intervalle $I$ et si $f''$ s'annule en un seul point de $I$, alors $f$ est affine sur $I$. Répondre par « vrai » ou « faux ».`, type: "short", answer: { type: "short", accepted: ["faux"] }, difficulty: 5 },
    { title: r`Fonction affine passant par deux points`, prompt: r`Soit $f$ deux fois dérivable sur $\mathbb{R}$ telle que $f''=0$ sur $\mathbb{R}$. La courbe de $f$ passe par les points $A(1\,;\,4)$ et $B(3\,;\,10)$. Que vaut $f(4)$ ?`, type: "numeric", answer: { type: "numeric", value: 13 }, difficulty: 6 },
    { title: r`Équivalences autour des fonctions affines`, prompt: r`Parmi les affirmations suivantes, lesquelles sont vraies ? Cocher toutes les bonnes réponses.`, type: "multi", options: [r`Si $f$ est deux fois dérivable sur $I$ et si $f''=0$ sur $I$, alors $f$ est affine sur $I$.`, r`Si $f$ est affine sur $I$, alors $f''=0$ sur $I$.`, r`Si $f''$ s'annule en un point de $I$ sans être nulle sur tout $I$, alors $f$ n'est pas affine sur $I$.`, r`Si $f(x)=a x+b$ avec $a\ne0$ et $b\ne0$, alors $f''(x)\ne0$ pour tout $x$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 6 },
  ],
  "tle-derivation-convexite-p2-s2": [
    { title: r`Conséquence de $f''\ge0$ sur $f'$`, prompt: r`Soit $f$ deux fois dérivable sur un intervalle $I$. Si $f''\ge0$ sur $I$, alors :`, type: "qcm", options: [r`$f$ est croissante sur $I$`, r`$f'$ est croissante sur $I$`, r`$f'$ est décroissante sur $I$`, r`$f$ est constante sur $I$`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Dérivée seconde de $x^2$ en $1$`, prompt: r`Soit $f(x)=x^2$. Que vaut $f''(1)$ ?`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 1 },
    { title: r`Conséquence de $f''\le0$ sur $f'$`, prompt: r`Vrai ou faux : si $f''\le0$ sur un intervalle $I$, alors $f'$ est décroissante sur $I$. Répondre par « vrai » ou « faux ».`, type: "short", answer: { type: "short", accepted: ["vrai"] }, difficulty: 1 },
    { title: r`Intervalle de croissance de $f'$`, prompt: r`On suppose que $f''(x)=2x+1$ pour tout $x\in\mathbb{R}$. Donner la borne inférieure de l'intervalle sur lequel $f'$ est croissante.`, type: "numeric", answer: { type: "numeric", value: -0.5 }, difficulty: 1 },
    { title: r`Conséquence de $f''>0$ sur $f'$`, prompt: r`Soit $f$ deux fois dérivable sur un intervalle $I$. Si $f''>0$ sur $I$, alors :`, type: "qcm", options: [r`$f'$ est strictement croissante sur $I$`, r`$f'$ est strictement décroissante sur $I$`, r`$f$ est strictement croissante sur $I$`, r`$f''$ est constante sur $I$`], answer: { type: "qcm", correct: [0] }, difficulty: 2 },
    { title: r`Sens de variation de $f'$ quand elle décroît`, prompt: r`Soit $f$ dérivable sur un intervalle $I$, telle que $f'$ soit dérivable et décroissante sur $I$. Alors :`, type: "qcm", options: [r`$f''\ge0$ sur $I$`, r`$f''=0$ sur $I$`, r`$f''\le0$ sur $I$`, r`$f''>0$ sur $I$`], answer: { type: "qcm", correct: [2] }, difficulty: 2 },
    { title: r`Minimum de $f'$ pour $x^3-3x^2$`, prompt: r`Soit $f(x)=x^3-3x^2$. Que vaut le minimum de $f'(x)$ sur $\mathbb{R}$ ?`, type: "numeric", answer: { type: "numeric", value: -3 }, difficulty: 2 },
    { title: r`$f'$ croissante implique-t-elle $f''>0$ partout ?`, prompt: r`Vrai ou faux : si $f'$ est croissante sur un intervalle $I$, alors nécessairement $f''(x)>0$ pour tout $x\in I$. Répondre par « vrai » ou « faux ».`, type: "short", answer: { type: "short", accepted: ["faux"] }, difficulty: 2 },
    { title: r`Dérivée seconde de $x^4-2x^2$ en $1$`, prompt: r`Soit $f(x)=x^4-2x^2$. Que vaut $f''(1)$ ?`, type: "numeric", answer: { type: "numeric", value: 8 }, difficulty: 3 },
    { title: r`Variations de $f'$ et signe de $f''$`, prompt: r`Parmi les affirmations suivantes, lesquelles sont vraies ? Cocher toutes les bonnes réponses.`, type: "multi", options: [r`Si $f''\ge0$ sur $I$, alors $f'$ est croissante sur $I$.`, r`Si $f''\le0$ sur $I$, alors $f'$ est décroissante sur $I$.`, r`Si $f''>0$ sur $I$, alors $f$ est strictement croissante sur $I$.`, r`Si $f'$ est croissante et dérivable sur $I$, alors $f''\ge0$ sur $I$.`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 3 },
    { title: r`Croissance de $f'$ pour $x^3+3x^2$`, prompt: r`Soit $f(x)=x^3+3x^2$. Sur quel intervalle $f'$ est-elle croissante ?`, type: "qcm", options: [r`$]-\infty\,;\,-1]$`, r`$[1\,;\,+\infty[$`, r`$]-\infty\,;\,1]$`, r`$[-1\,;\,+\infty[$`], answer: { type: "qcm", correct: [3] }, difficulty: 3 },
    { title: r`Minimum de $f'$ pour $x^3-3x^2+2x$`, prompt: r`Soit $f(x)=x^3-3x^2+2x$. Que vaut le minimum de $f'(x)$ sur $\mathbb{R}$ ?`, type: "numeric", answer: { type: "numeric", value: -1 }, difficulty: 3 },
    { title: r`Annulation isolée de $f''$ pour $x^6$`, prompt: r`Vrai ou faux : pour $f(x)=x^6$, on a $f''(x)\ge0$ sur $\mathbb{R}$ et $f'$ est strictement croissante sur $\mathbb{R}$. Répondre par « vrai » ou « faux ».`, type: "short", answer: { type: "short", accepted: ["vrai"] }, difficulty: 4 },
    { title: r`Croissance de $f'$ pour $xe^x$`, prompt: r`Soit $f(x)=x e^x$. Donner la borne inférieure de l'intervalle sur lequel $f'$ est croissante.`, type: "numeric", answer: { type: "numeric", value: -2 }, difficulty: 4 },
    { title: r`Signe de $f''$ et variations de $f'$`, prompt: r`Parmi les affirmations suivantes, lesquelles sont vraies ? Cocher toutes les bonnes réponses.`, type: "multi", options: [r`La fonction $f''$ peut s'annuler en des points isolés sans changer de signe.`, r`Pour $f(x)=x^6$, on a $f''(0)=0$ et pourtant $f'$ est strictement croissante sur $\mathbb{R}$.`, r`Si $f''<0$ sur $I$, alors $f'$ est strictement décroissante sur $I$.`, r`Le signe de $f''$ donne directement le sens de variation de $f$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 4 },
    { title: r`Variations de $f'$ pour $\frac{x^2+1}{x}$`, prompt: r`Soit $f$ définie sur $]0\,;\,+\infty[$ par $f(x)=\frac{x^2+1}{x}$. Que peut-on dire de $f'$ sur $]0\,;\,+\infty[$ ?`, type: "qcm", options: [r`$f'$ est strictement croissante sur $]0\,;\,+\infty[$`, r`$f'$ est strictement décroissante sur $]0\,;\,+\infty[$`, r`$f'$ est constante sur $]0\,;\,+\infty[$`, r`$f'$ n'est pas dérivable sur $]0\,;\,+\infty[$`], answer: { type: "qcm", correct: [0] }, difficulty: 4 },
    { title: r`Intervalle de décroissance de $f'$`, prompt: r`Soit $f(x)=x^4-2x^3$. Donner la borne supérieure de l'intervalle sur lequel $f'$ est décroissante.`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 5 },
    { title: r`$f''\ge0$ implique-t-elle $f'\ge0$ ?`, prompt: r`Vrai ou faux : si $f''(x)\ge0$ pour tout $x\in I$, alors $f'(x)\ge0$ pour tout $x\in I$. Répondre par « vrai » ou « faux ».`, type: "short", answer: { type: "short", accepted: ["faux"] }, difficulty: 5 },
    { title: r`Minimum de $f'$ pour $x^3+6x^2-4x$`, prompt: r`Soit $f(x)=x^3+6x^2-4x$. Que vaut le minimum de $f'(x)$ sur $\mathbb{R}$ ?`, type: "numeric", answer: { type: "numeric", value: -16 }, difficulty: 6 },
    { title: r`Lien entre signe de $f''$ et variations`, prompt: r`Parmi les affirmations suivantes, lesquelles sont vraies ? Cocher toutes les bonnes réponses.`, type: "multi", options: [r`Si $f''>0$ sur $I$, alors $f'$ est strictement croissante sur $I$.`, r`Si $f'$ est croissante sur $I$, alors $f''>0$ pour tout $x\in I$.`, r`Si $f''\le0$ sur $I$, alors $f'$ est décroissante sur $I$.`, r`Si $f''<0$ sur $I$, alors $f$ est strictement décroissante sur $I$.`], answer: { type: "multi", correct: [0, 2] }, difficulty: 6 },
  ],
  "tle-derivation-convexite-p3-s0": [
    { title: r`Définition de la convexité`, prompt: r`Soit $f$ une fonction définie sur un intervalle $I$. La fonction $f$ est convexe sur $I$ lorsque, pour tous $a,b\in I$ et tout $t\in[0\,;\,1]$ :`, type: "qcm", options: [r`$f((1-t)a+tb)\ge(1-t)f(a)+t f(b)$ pour tous $a,b\in I$ et tout $t\in[0\,;\,1]$ (corde sous la courbe)`, r`$f((1-t)a+tb)\le(1-t)f(a)+t f(b)$ pour tous $a,b\in I$ et tout $t\in[0\,;\,1]$`, r`$f((1-t)a+tb)=(1-t)f(a)+t f(b)$`, r`$f(a+b)\le f(a)+f(b)$`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Ordonnée d'une corde de la parabole en $1$`, prompt: r`Soit $f(x)=x^2$. On considère les points $A(0\,;\,f(0))$ et $B(2\,;\,f(2))$ de la courbe. Quelle est l'ordonnée de la corde $[AB]$ au point d'abscisse $1$ ?`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 1 },
    { title: r`Position de la courbe par rapport à ses cordes`, prompt: r`Vrai ou faux : si $f$ est convexe sur un intervalle $I$, alors sa courbe est située en dessous de toutes ses cordes. Répondre par « vrai » ou « faux ».`, type: "short", answer: { type: "short", accepted: ["vrai"] }, difficulty: 1 },
    { title: r`Ordonnée d'une corde de la parabole en $2$`, prompt: r`Soit $f(x)=x^2$. On considère les points $A(1\,;\,f(1))$ et $B(3\,;\,f(3))$ de la courbe. Quelle est l'ordonnée de la corde $[AB]$ au point d'abscisse $2$ ?`, type: "numeric", answer: { type: "numeric", value: 5 }, difficulty: 1 },
    { title: r`Reconnaître une fonction convexe sur $\mathbb{R}$`, prompt: r`Laquelle de ces fonctions est convexe sur $\mathbb{R}$ ?`, type: "qcm", options: [r`$x\mapsto -x^2+1$`, r`$x\mapsto x^3-3x^2+3x-1$`, r`$x\mapsto x^2+3x+1$`, r`$x\mapsto \ln(x^2+1)$`], answer: { type: "qcm", correct: [2] }, difficulty: 2 },
    { title: r`Caractérisation de la concavité`, prompt: r`Soit $f$ une fonction définie sur un intervalle $I$. La fonction $f$ est concave sur $I$ si et seulement si :`, type: "qcm", options: [r`$-f$ est convexe sur $I$`, r`$f$ est convexe sur $I$`, r`$-f$ est concave et négative sur $I$`, r`$f$ est décroissante sur $I$`], answer: { type: "qcm", correct: [0] }, difficulty: 2 },
    { title: r`Ordonnée d'une corde de la parabole concave`, prompt: r`Soit $f(x)=-x^2$. On considère les points $A(0\,;\,f(0))$ et $B(4\,;\,f(4))$. Quelle est l'ordonnée de la corde $[AB]$ au point d'abscisse $2$ ?`, type: "numeric", answer: { type: "numeric", value: -8 }, difficulty: 2 },
    { title: r`Une fonction affine est-elle seulement convexe ou concave ?`, prompt: r`Vrai ou faux : une fonction affine non constante est convexe ou concave sur un intervalle $I$, mais pas les deux à la fois. Répondre par « vrai » ou « faux ».`, type: "short", answer: { type: "short", accepted: ["faux"] }, difficulty: 2 },
    { title: r`Écart entre corde et courbe pour une valeur absolue`, prompt: r`Soit $f(x)=|x-3|$. On considère $A(0\,;\,f(0))$ et $B(8\,;\,f(8))$. Pour $x=4$, quel est l'écart entre l'ordonnée de la corde $[AB]$ et $f(4)$ ?`, type: "numeric", answer: { type: "numeric", value: 3 }, difficulty: 3 },
    { title: r`Fonctions concaves et convexes usuelles`, prompt: r`Parmi les affirmations suivantes, lesquelles sont vraies ? Cocher toutes les bonnes réponses.`, type: "multi", options: [r`$x\mapsto -x^2$ est concave sur $\mathbb{R}$.`, r`$x\mapsto \sqrt{x}$ est concave sur $]0\,;\,+\infty[$.`, r`$x\mapsto x^2$ est concave sur $\mathbb{R}$.`, r`$x\mapsto x^3$ est convexe sur $\mathbb{R}$.`], answer: { type: "multi", correct: [0, 1] }, difficulty: 3 },
    { title: r`Reconnaître une fonction strictement convexe`, prompt: r`Laquelle de ces fonctions est strictement convexe sur $\mathbb{R}$ ?`, type: "qcm", options: [r`$x\mapsto -x^2$`, r`$x\mapsto x^2-3x+5$`, r`$x\mapsto 2x-1$`, r`$x\mapsto -x^2+4x-7$ sur $\mathbb{R}$`], answer: { type: "qcm", correct: [1] }, difficulty: 3 },
    { title: r`Écart corde-courbe pour un trinôme`, prompt: r`Soit $f(x)=x^2+2x$. On considère $A(0\,;\,f(0))$ et $B(4\,;\,f(4))$. Pour $x=2$, quel est l'écart entre l'ordonnée de la corde $[AB]$ et $f(2)$ ?`, type: "numeric", answer: { type: "numeric", value: 4 }, difficulty: 3 },
    { title: r`Convexité d'une valeur absolue décalée`, prompt: r`Vrai ou faux : la fonction $f$ définie sur $\mathbb{R}$ par $f(x)=|x-1|$ est convexe sur $\mathbb{R}$ bien qu'elle ne soit pas dérivable en $1$. Répondre par « vrai » ou « faux ».`, type: "short", answer: { type: "short", accepted: ["vrai"] }, difficulty: 4 },
    { title: r`Ordonnée d'une corde de l'hyperbole`, prompt: r`Soit $f$ définie sur $]0\,;\,+\infty[$ par $f(x)=\frac{1}{x}$. On considère $A(1\,;\,f(1))$ et $B(2\,;\,f(2))$. Quelle est l'ordonnée de la corde $[AB]$ au point d'abscisse $1{,}5$ ?`, type: "numeric", answer: { type: "numeric", value: 0.75 }, difficulty: 4 },
    { title: r`Propriétés générales des fonctions convexes`, prompt: r`Parmi les affirmations suivantes, lesquelles sont vraies ? Cocher toutes les bonnes réponses.`, type: "multi", options: [r`Si $f$ est convexe sur $I$, alors la corde joignant deux points de la courbe est au-dessus de la courbe.`, r`Une fonction convexe sur un intervalle $I$ est nécessairement dérivable sur $I$.`, r`Si $f$ est concave sur $I$, alors $-f$ est convexe sur $I$.`, r`Une fonction affine est à la fois convexe et concave sur $I$.`], answer: { type: "multi", correct: [0, 2, 3] }, difficulty: 4 },
    { title: r`Majoration de $f(1)$ par la convexité`, prompt: r`Soit $f$ une fonction convexe sur $\mathbb{R}$ telle que $f(0)=1$ et $f(2)=5$. Que peut-on affirmer sur $f(1)$ ?`, type: "qcm", options: [r`$f(1)\le 3$`, r`$f(1)\ge 3$`, r`$f(1)=3$`, r`$f(1)$ peut prendre n'importe quelle valeur réelle`], answer: { type: "qcm", correct: [0] }, difficulty: 4 },
    { title: r`Majoration optimale par convexité`, prompt: r`Soit $f$ une fonction convexe sur $\mathbb{R}$ telle que $f(0)=2$ et $f(4)=10$. Quelle majoration de $f(1)$ la convexité de $f$ permet-elle d'affirmer ?`, type: "numeric", answer: { type: "numeric", value: 4 }, difficulty: 5 },
    { title: r`Convexité et sens de variation`, prompt: r`Vrai ou faux : si $f$ est convexe sur un intervalle $I$, alors $f$ est croissante sur $I$. Répondre par « vrai » ou « faux ».`, type: "short", answer: { type: "short", accepted: ["faux"] }, difficulty: 5 },
    { title: r`Minoration de $f(1)$ par la concavité`, prompt: r`Soit $f$ une fonction concave sur $\mathbb{R}$ telle que $f(0)=7$ et $f(3)=1$. Quelle minoration de $f(1)$ la concavité de $f$ permet-elle d'affirmer ?`, type: "numeric", answer: { type: "numeric", value: 5 }, difficulty: 6 },
    { title: r`Stabilité par somme et régularité`, prompt: r`Parmi les affirmations suivantes, lesquelles sont vraies ? Cocher toutes les bonnes réponses.`, type: "multi", options: [r`Toute fonction convexe sur un intervalle $I$ est dérivable sur $I$.`, r`Si $f$ est convexe sur $I$, alors la courbe de $f$ est située sous l'une quelconque de ses cordes.`, r`Si $f$ et $g$ sont convexes sur $I$, alors $f+g$ est convexe sur $I$.`, r`Si $f$ est convexe sur $I$, alors $f(x)\ge0$ pour tout $x\in I$.`], answer: { type: "multi", correct: [1, 2] }, difficulty: 6 },
  ],
  "tle-derivation-convexite-p3-s1": [
    { title: r`Caractérisation de la convexité par $f''$`, prompt: r`Soit $f$ deux fois dérivable sur un intervalle $I$. La fonction $f$ est convexe sur $I$ si et seulement si :`, type: "qcm", options: [r`$f''\le0$ sur $I$`, r`$f''\ge0$ sur $I$`, r`$f''(x)>0$ pour tout $x\in I$, sans aucune autre possibilité`, r`$f'\ge0$ sur $I$`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Dérivée seconde d'un trinôme`, prompt: r`Soit $f(x)=3x^2-2x+5$. Que vaut $f''(x)$ pour tout réel $x$ ?`, type: "numeric", answer: { type: "numeric", value: 6 }, difficulty: 1 },
    { title: r`Signe de $f''$ et concavité`, prompt: r`Vrai ou faux : si $f''\le0$ sur un intervalle $I$, alors $f$ est concave sur $I$. Répondre par « vrai » ou « faux ».`, type: "short", answer: { type: "short", accepted: ["vrai"] }, difficulty: 1 },
    { title: r`Intervalle de convexité de $x^3-3x$`, prompt: r`Soit $f(x)=x^3-3x$. Donner la borne inférieure de l'intervalle sur lequel $f$ est convexe.`, type: "numeric", answer: { type: "numeric", value: 0 }, difficulty: 1 },
    { title: r`Convexité de $x\mapsto x^3$`, prompt: r`La fonction $x\mapsto x^3$ est :`, type: "qcm", options: [r`convexe sur $\mathbb{R}$ tout entier car sa dérivée seconde est positive`, r`concave sur $\mathbb{R}$`, r`concave sur $]-\infty\,;\,0]$ et convexe sur $[0\,;\,+\infty[$`, r`convexe sur $]-\infty\,;\,0]$ et concave sur $[0\,;\,+\infty[$`], answer: { type: "qcm", correct: [2] }, difficulty: 2 },
    { title: r`Cas de la stricte convexité`, prompt: r`Soit $f$ deux fois dérivable sur un intervalle $I$. Si $f''>0$ sur $I$ sauf éventuellement en des points isolés, alors :`, type: "qcm", options: [r`$f$ est convexe sur $I$ mais pas nécessairement strictement`, r`$f$ est strictement convexe sur $I$`, r`$f$ est concave sur $I$`, r`$f$ est affine sur $I$`], answer: { type: "qcm", correct: [1] }, difficulty: 2 },
    { title: r`Intervalle de concavité d'un polynôme`, prompt: r`Soit $f(x)=x^3-6x^2+5x+1$. Donner la borne supérieure de l'intervalle sur lequel $f$ est concave.`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 2 },
    { title: r`Annulation isolée de $f''$ et stricte convexité`, prompt: r`Vrai ou faux : pour $f(x)=x^4$, on a $f''(0)=0$ et pourtant $f$ est strictement convexe sur $\mathbb{R}$. Répondre par « vrai » ou « faux ».`, type: "short", answer: { type: "short", accepted: ["vrai"] }, difficulty: 2 },
    { title: r`Intervalle de convexité de $x^3-3x^2$`, prompt: r`Soit $f(x)=x^3-3x^2$. Donner la borne inférieure de l'intervalle sur lequel $f$ est convexe.`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 3 },
    { title: r`Équivalences du théorème`, prompt: r`Parmi les affirmations suivantes, lesquelles sont vraies ? Cocher toutes les bonnes réponses.`, type: "multi", options: [r`Si $f''\ge0$ sur $I$, alors $f$ est convexe sur $I$.`, r`Si $f$ est convexe sur $I$, alors $f''\ge0$ sur $I$.`, r`Si $f''\le0$ sur $I$, alors $f$ est concave sur $I$.`, r`Si $f$ est concave sur $I$, alors $f''>0$ sur $I$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 3 },
    { title: r`Condition suffisante de stricte convexité`, prompt: r`Soit $f$ deux fois dérivable sur un intervalle $I$. Laquelle de ces conditions garantit que $f$ est strictement convexe sur $I$ ?`, type: "qcm", options: [r`$f''>0$ sur $I$ sauf éventuellement en des points isolés`, r`$f''\ge0$ sur $I$, avec $f''$ nulle sur au moins un intervalle non vide`, r`$f''\le0$ sur $I$`, r`$f'<0$ sur $I$`], answer: { type: "qcm", correct: [0] }, difficulty: 3 },
    { title: r`Intervalle de concavité de $x^3+3x^2-9x+1$`, prompt: r`Soit $f(x)=x^3+3x^2-9x+1$. Donner la borne supérieure de l'intervalle sur lequel $f$ est concave.`, type: "numeric", answer: { type: "numeric", value: -1 }, difficulty: 3 },
    { title: r`Annulation de $f''$ en un point et stricte convexité`, prompt: r`Vrai ou faux : si $f''\ge0$ sur un intervalle $I$ et si $f''$ s'annule en un point de $I$, alors $f$ n'est pas strictement convexe sur $I$. Répondre par « vrai » ou « faux ».`, type: "short", answer: { type: "short", accepted: ["faux"] }, difficulty: 4 },
    { title: r`Intervalle de convexité de $x e^{-x}$`, prompt: r`Soit $f(x)=x e^{-x}$. Donner la borne inférieure de l'intervalle sur lequel $f$ est convexe.`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 4 },
    { title: r`Stricte convexité et signe de $f''$`, prompt: r`Parmi les affirmations suivantes, lesquelles sont vraies ? Cocher toutes les bonnes réponses.`, type: "multi", options: [r`Si $f''>0$ sur $I$, alors $f$ est strictement convexe sur $I$.`, r`Si $f$ est strictement convexe sur $I$, alors $f''>0$ en tout point de $I$.`, r`Si $f''<0$ sur $I$, alors $f$ est strictement convexe sur $I$.`, r`Si $f''>0$ sur $I$ sauf en des points isolés, alors $f$ est strictement convexe sur $I$.`], answer: { type: "multi", correct: [0, 3] }, difficulty: 4 },
    { title: r`Paramètre pour un changement de convexité en $1$`, prompt: r`Soit $m$ un réel et $f$ définie sur $\mathbb{R}$ par $f(x)=x^3+m x^2+3x-1$. Pour quelle valeur de $m$ la fonction $f$ est-elle concave sur $]-\infty\,;\,1]$ et convexe sur $[1\,;\,+\infty[$ ?`, type: "qcm", options: [r`$-3$`, r`$3$`, r`$0$, ce qui annule le coefficient de $x^2$`, r`$-6$`], answer: { type: "qcm", correct: [0] }, difficulty: 4 },
    { title: r`Paramètre annulant $f''(1)$`, prompt: r`Soit $f(x)=x^4-2a x^2$. Pour quelle valeur de $a$ a-t-on $f''(1)=0$ ?`, type: "numeric", answer: { type: "numeric", value: 3 }, difficulty: 5 },
    { title: r`Changement de signe de $f''$ et convexité globale`, prompt: r`Vrai ou faux : si $f$ est deux fois dérivable sur un intervalle $I$ et si $f''$ change de signe en un point $c$ intérieur à $I$, alors $f$ est strictement convexe sur $I$. Répondre par « vrai » ou « faux ».`, type: "short", answer: { type: "short", accepted: ["faux"] }, difficulty: 5 },
    { title: r`Longueur de l'intervalle de concavité`, prompt: r`Soit $f(x)=x^4-24x^2$. Donner la longueur de l'intervalle sur lequel $f$ est concave.`, type: "numeric", answer: { type: "numeric", value: 4 }, difficulty: 6 },
    { title: r`Théorème et cas limites`, prompt: r`Parmi les affirmations suivantes, lesquelles sont vraies ? Cocher toutes les bonnes réponses.`, type: "multi", options: [r`Si $f''>0$ sur $I$ sauf en des points isolés, alors $f$ est strictement convexe sur $I$.`, r`Si $f$ est strictement convexe sur $I$, alors $f''$ ne s'annule jamais sur $I$.`, r`Si $f''\le0$ sur $I$, alors $f$ est concave sur $I$.`, r`Si $f''(a)=0$ en un point $a$ de $I$, alors $f$ n'est pas convexe sur $I$.`], answer: { type: "multi", correct: [0, 2] }, difficulty: 6 },
  ],
  "tle-derivation-convexite-p3-s2": [
    { title: r`Concavité de la fonction racine carrée`, prompt: r`La fonction $x\mapsto \sqrt{x}$ est :`, type: "qcm", options: [r`convexe sur $]0\,;\,+\infty[$ car sa dérivée est positive`, r`concave sur $]0\,;\,+\infty[$`, r`concave sur $\mathbb{R}$`, r`affine sur $]0\,;\,+\infty[$`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Dérivée seconde de l'exponentielle en $0$`, prompt: r`Soit $f(x)=e^x$. Que vaut $f''(0)$ ?`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 1 },
    { title: r`Concavité du logarithme népérien`, prompt: r`Vrai ou faux : la fonction $x\mapsto \ln x$ est concave sur $]0\,;\,+\infty[$. Répondre par « vrai » ou « faux ».`, type: "short", answer: { type: "short", accepted: ["vrai"] }, difficulty: 1 },
    { title: r`Dérivée seconde de $x^3$ en $2$`, prompt: r`Soit $f(x)=x^3$. Que vaut $f''(2)$ ?`, type: "numeric", answer: { type: "numeric", value: 12 }, difficulty: 1 },
    { title: r`Convexité de la fonction inverse sur $\mathbb{R}^*$`, prompt: r`La fonction $x\mapsto \frac{1}{x}$ est :`, type: "qcm", options: [r`convexe sur $\mathbb{R}^*$ tout entier car sa dérivée seconde est toujours positive`, r`concave sur $\mathbb{R}^*$`, r`convexe sur $]-\infty\,;\,0[$ et concave sur $]0\,;\,+\infty[$`, r`concave sur $]-\infty\,;\,0[$ et convexe sur $]0\,;\,+\infty[$`], answer: { type: "qcm", correct: [3] }, difficulty: 2 },
    { title: r`Nature de la racine carrée sur $]0\,;\,+\infty[$`, prompt: r`Sur $]0\,;\,+\infty[$, la fonction $x\mapsto \sqrt{x}$ est :`, type: "qcm", options: [r`concave`, r`convexe, car sa dérivée $x\mapsto\frac{1}{2\sqrt{x}}$ est croissante sur $]0\,;\,+\infty[$`, r`affine`, r`ni convexe ni concave`], answer: { type: "qcm", correct: [0] }, difficulty: 2 },
    { title: r`Dérivée seconde de l'inverse en $1$`, prompt: r`Soit $f(x)=\frac{1}{x}$. Que vaut $f''(1)$ ?`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 2 },
    { title: r`Convexité de $x^3$ sur $\mathbb{R}$`, prompt: r`Vrai ou faux : la fonction $x\mapsto x^3$ est convexe sur $\mathbb{R}$ tout entier. Répondre par « vrai » ou « faux ».`, type: "short", answer: { type: "short", accepted: ["faux"] }, difficulty: 2 },
    { title: r`Dérivée seconde de l'inverse en $-1$`, prompt: r`Soit $f(x)=\frac{1}{x}$. Que vaut $f''(-1)$ ?`, type: "numeric", answer: { type: "numeric", value: -2 }, difficulty: 3 },
    { title: r`Convexité des fonctions de référence`, prompt: r`Parmi les affirmations suivantes, lesquelles sont vraies ? Cocher toutes les bonnes réponses.`, type: "multi", options: [r`$x\mapsto x^2$ est convexe sur $\mathbb{R}$.`, r`$x\mapsto e^x$ est convexe sur $\mathbb{R}$.`, r`$x\mapsto \ln x$ est convexe sur $]0\,;\,+\infty[$.`, r`$x\mapsto \sqrt{x}$ est concave sur $]0\,;\,+\infty[$.`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 3 },
    { title: r`Convexité de l'inverse sur $]0\,;\,+\infty[$`, prompt: r`Sur $]0\,;\,+\infty[$, la fonction $x\mapsto \frac{1}{x}$ est :`, type: "qcm", options: [r`concave`, r`convexe sur $]0\,;\,+\infty[$`, r`affine`, r`ni convexe ni concave car sa dérivée seconde change de signe sur $]0\,;\,+\infty[$`], answer: { type: "qcm", correct: [1] }, difficulty: 3 },
    { title: r`Dérivée seconde de la racine carrée en $1$`, prompt: r`Soit $f(x)=\sqrt{x}$. Que vaut $f''(1)$ ?`, type: "numeric", answer: { type: "numeric", value: -0.25 }, difficulty: 3 },
    { title: r`Convexité de l'inverse sur $]0\,;\,+\infty[$`, prompt: r`Vrai ou faux : la fonction $x\mapsto \frac{1}{x}$ est convexe sur $]0\,;\,+\infty[$. Répondre par « vrai » ou « faux ».`, type: "short", answer: { type: "short", accepted: ["vrai"] }, difficulty: 4 },
    { title: r`Dérivée seconde de l'inverse en $-\frac{1}{2}$`, prompt: r`Soit $f(x)=\frac{1}{x}$. Que vaut $f''\left(-\frac{1}{2}\right)$ ?`, type: "numeric", answer: { type: "numeric", value: -16 }, difficulty: 4 },
    { title: r`Répartition de la convexité de l'inverse`, prompt: r`Parmi les affirmations suivantes, lesquelles sont vraies ? Cocher toutes les bonnes réponses.`, type: "multi", options: [r`Sur $]0\,;\,+\infty[$, la fonction $x\mapsto \frac{1}{x}$ est convexe.`, r`Sur $]-\infty\,;\,0[$, la fonction $x\mapsto \frac{1}{x}$ est convexe.`, r`Sur $]0\,;\,+\infty[$, la fonction $x\mapsto \ln x$ est concave.`, r`La fonction $x\mapsto x^3$ est concave sur $\mathbb{R}$.`], answer: { type: "multi", correct: [0, 2] }, difficulty: 4 },
    { title: r`Paramètre pour $x^2+a\ln x$ convexe`, prompt: r`Soit $f$ définie sur $]0\,;\,+\infty[$ par $f(x)=x^2+a\ln x$. Pour quelle condition sur $a$ la fonction $f$ est-elle convexe sur $]0\,;\,+\infty[$ ?`, type: "qcm", options: [r`$a\le0$`, r`$a\ge0$, car la dérivée seconde est alors positive sur $]0\,;\,+\infty[$`, r`$a=0$ seulement`, r`$a\le2$`], answer: { type: "qcm", correct: [0] }, difficulty: 4 },
    { title: r`Dérivée seconde de $x\ln x$ en $1$`, prompt: r`Soit $f$ définie sur $]0\,;\,+\infty[$ par $f(x)=x\ln x$. Que vaut $f''(1)$ ?`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 5 },
    { title: r`Convexité de l'inverse sur $\mathbb{R}^*$`, prompt: r`Vrai ou faux : la fonction $x\mapsto \frac{1}{x}$ est convexe sur $\mathbb{R}^*$. Répondre par « vrai » ou « faux ».`, type: "short", answer: { type: "short", accepted: ["faux"] }, difficulty: 5 },
    { title: r`Dérivée seconde de $\frac{\ln x}{x}$ en $1$`, prompt: r`Soit $f$ définie sur $]0\,;\,+\infty[$ par $f(x)=\frac{\ln x}{x}$. Que vaut $f''(1)$ ?`, type: "numeric", answer: { type: "numeric", value: -3 }, difficulty: 6 },
    { title: r`Propriétés fines des fonctions de référence`, prompt: r`Parmi les affirmations suivantes, lesquelles sont vraies ? Cocher toutes les bonnes réponses.`, type: "multi", options: [r`La fonction $x\mapsto \frac{1}{x}$ est concave sur $]-\infty\,;\,0[$.`, r`La fonction $x\mapsto \sqrt{x}$ est dérivable en $0$.`, r`La fonction $x\mapsto x\ln x$ est convexe sur $]0\,;\,+\infty[$.`, r`La fonction $x\mapsto e^{-x}$ est convexe sur $\mathbb{R}$.`], answer: { type: "multi", correct: [0, 2, 3] }, difficulty: 6 },
  ],
  "tle-derivation-convexite-p3-s3": [
    { title: r`Condition suffisante de convexité sur un intervalle`, prompt: r`Soit $f$ deux fois dérivable sur un intervalle $I$ contenant un point $a$. Pour prouver que $f$ est convexe sur $I$, il suffit de vérifier que :`, type: "qcm", options: [r`$f''(a)\ge0$ au point $a$ suffit car $a$ est un point quelconque de $I$`, r`$f''(a)>0$ au point $a$`, r`$f''(x)\ge0$ pour tout $x\in I$`, r`$f'(a)\ge0$`], answer: { type: "qcm", correct: [2] }, difficulty: 1 },
    { title: r`Dérivée seconde de $x^3-x$ en $-1$`, prompt: r`Soit $f(x)=x^3-x$. Que vaut $f''(-1)$ ?`, type: "numeric", answer: { type: "numeric", value: -6 }, difficulty: 1 },
    { title: r`Un seul point ne suffit pas`, prompt: r`Vrai ou faux : pour montrer que $f$ est convexe sur un intervalle $I$, il suffit de vérifier que $f''(a)\ge0$ en un point $a$ de $I$. Répondre par « vrai » ou « faux ».`, type: "short", answer: { type: "short", accepted: ["faux"] }, difficulty: 1 },
    { title: r`Dérivée seconde de $x^3-3x^2$ en $2$`, prompt: r`Soit $f(x)=x^3-3x^2$. Que vaut $f''(2)$ ?`, type: "numeric", answer: { type: "numeric", value: 6 }, difficulty: 1 },
    { title: r`Convexité de l'inverse sur son domaine`, prompt: r`Soit $f$ définie sur $\mathbb{R}^*$ par $f(x)=\frac{1}{x}$. Que peut-on dire de la convexité de $f$ ?`, type: "qcm", options: [r`$f$ est convexe sur $\mathbb{R}^*$`, r`$f$ est concave sur $\mathbb{R}^*$ tout entier car sa dérivée seconde est de signe constant`, r`$f$ est convexe sur $]-\infty\,;\,0[$ et concave sur $]0\,;\,+\infty[$`, r`$f$ est concave sur $]-\infty\,;\,0[$ et convexe sur $]0\,;\,+\infty[$`], answer: { type: "qcm", correct: [3] }, difficulty: 2 },
    { title: r`Point d'inflexion en $0$ pour l'inverse ?`, prompt: r`La fonction $f$ définie sur $\mathbb{R}^*$ par $f(x)=\frac{1}{x}$ présente-t-elle un point d'inflexion en $0$ ?`, type: "qcm", options: [r`Oui, car $f''(x)=\frac{2}{x^3}$ change de signe en $0$ et la courbe change donc de concavité en ce point`, r`Oui, car $0$ est le centre de symétrie de la courbe`, r`Non, car $0$ n'appartient pas au domaine de définition de $f$.`, r`Non, car $f$ est convexe sur $\mathbb{R}^*$.`], answer: { type: "qcm", correct: [2] }, difficulty: 2 },
    { title: r`Annulation de $f''$ pour $(x-1)^3$`, prompt: r`Soit $f(x)=x^3-3x^2+3x-1$. En quel nombre la dérivée seconde $f''$ s'annule-t-elle ?`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 2 },
    { title: r`Convexité sur un sous-intervalle`, prompt: r`Vrai ou faux : si $f$ est convexe sur un intervalle $I$, alors $f$ est convexe sur tout intervalle contenu dans $I$. Répondre par « vrai » ou « faux ».`, type: "short", answer: { type: "short", accepted: ["vrai"] }, difficulty: 2 },
    { title: r`Dérivée seconde de $x^4-2x^2$ en $0$`, prompt: r`Soit $f(x)=x^4-2x^2$. Que vaut $f''(0)$ ?`, type: "numeric", answer: { type: "numeric", value: -4 }, difficulty: 3 },
    { title: r`Signe de $f''$ et convexité globale`, prompt: r`Parmi les affirmations suivantes, lesquelles sont vraies ? Cocher toutes les bonnes réponses.`, type: "multi", options: [r`Si $f''(a)\ge0$ en un point $a$ de $I$, alors $f$ est convexe sur $I$.`, r`Si $f''(a)<0$ en un point $a$ de $I$, alors $f$ n'est pas convexe sur $I$.`, r`Si $f$ est convexe sur $I$, alors $f$ est convexe sur tout intervalle contenu dans $I$.`, r`Si $f''$ change de signe en un point $a$ de $I$, alors $f$ change de convexité en $a$.`], answer: { type: "multi", correct: [1, 2, 3] }, difficulty: 3 },
    { title: r`Signe de $f''$ pour l'inverse sur $\mathbb{R}^*$`, prompt: r`Soit $f$ définie sur $\mathbb{R}\setminus\{0\}$ par $f(x)=\frac{1}{x}$. Laquelle de ces affirmations est vraie ?`, type: "qcm", options: [r`$f''(x)=\frac{2}{x^3}$ change de signe en $0$, mais $f$ n'est ni convexe ni concave sur $\mathbb{R}^*$ tout entier.`, r`$f''(x)=\frac{2}{x^3}$ est positive sur $\mathbb{R}^*$, donc $f$ est convexe sur $\mathbb{R}^*$.`, r`$f''(x)=-\frac{2}{x^3}$ est négative sur $\mathbb{R}^*$ tout entier, donc $f$ est concave sur $\mathbb{R}^*$ tout entier.`, r`$f''(x)=\frac{1}{x^2}$ est positive sur $\mathbb{R}^*$, donc $f$ est convexe sur $\mathbb{R}^*$.`], answer: { type: "qcm", correct: [0] }, difficulty: 3 },
    { title: r`Annulation de $f''$ pour $x^3-6x^2+9x$`, prompt: r`Soit $f(x)=x^3-6x^2+9x$. En quel nombre la dérivée seconde $f''$ s'annule-t-elle ?`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 3 },
    { title: r`Point d'inflexion de l'inverse en $0$`, prompt: r`Vrai ou faux : la fonction $x\mapsto \frac{1}{x}$ change de convexité en $0$, ce qui fait de $0$ un point d'inflexion de sa courbe. Répondre par « vrai » ou « faux ».`, type: "short", answer: { type: "short", accepted: ["faux"] }, difficulty: 4 },
    { title: r`Changement de convexité de $x^3+3x^2-4$`, prompt: r`Soit $f(x)=x^3+3x^2-4$. Donner l'abscisse du point où la courbe de $f$ change de convexité.`, type: "numeric", answer: { type: "numeric", value: -1 }, difficulty: 4 },
    { title: r`Mises en garde sur la convexité`, prompt: r`Parmi les affirmations suivantes, lesquelles sont vraies ? Cocher toutes les bonnes réponses.`, type: "multi", options: [r`La fonction $x\mapsto \frac{1}{x}$ n'a pas de point d'inflexion en $0$ car $0$ n'appartient pas à son domaine de définition.`, r`Si $f''$ change de signe en un réel $a$ appartenant à l'intervalle de définition de $f$, alors la courbe de $f$ change de convexité en $a$.`, r`Vérifier $f''(a)\ge0$ en un seul point $a$ suffit à prouver que $f$ est convexe sur tout intervalle contenant $a$.`, r`Une fonction définie sur $\mathbb{R}\setminus\{0\}$ ne peut être convexe ni sur $]0\,;\,+\infty[$ ni sur $]-\infty\,;\,0[$.`], answer: { type: "multi", correct: [0, 1] }, difficulty: 4 },
    { title: r`Convexité de $x\mapsto\frac{1}{x-1}$ sur son domaine`, prompt: r`Soit $f$ définie sur $\mathbb{R}\setminus\{1\}$ par $f(x)=\frac{1}{x-1}$. Laquelle de ces affirmations est vraie ?`, type: "qcm", options: [r`$f$ est convexe sur $]-\infty\,;\,1[$ et convexe sur $]1\,;\,+\infty[$, donc convexe sur $\mathbb{R}\setminus\{1\}$.`, r`$f$ est concave sur $]-\infty\,;\,1[$ et convexe sur $]1\,;\,+\infty[$ ; elle n'est pas convexe sur $\mathbb{R}\setminus\{1\}$ tout entier.`, r`$f$ est convexe sur $]-\infty\,;\,1[$ et concave sur $]1\,;\,+\infty[$.`, r`$f$ est convexe sur $\mathbb{R}\setminus\{1\}$ car $\mathbb{R}\setminus\{1\}$ est une réunion de deux intervalles.`], answer: { type: "qcm", correct: [1] }, difficulty: 4 },
    { title: r`Dérivée seconde de $\frac{1}{x+2}$ en $0$`, prompt: r`Soit $f$ définie sur $\mathbb{R}\setminus\{-2\}$ par $f(x)=\frac{1}{x+2}$. Que vaut $f''(0)$ ?`, type: "numeric", answer: { type: "numeric", value: 0.25 }, difficulty: 5 },
    { title: r`Point d'inflexion hors du domaine`, prompt: r`Vrai ou faux : si $f$ est définie sur $\mathbb{R}\setminus\{0\}$ et si $f''$ change de signe en $0$, alors la courbe de $f$ admet un point d'inflexion en $0$. Répondre par « vrai » ou « faux ».`, type: "short", answer: { type: "short", accepted: ["faux"] }, difficulty: 5 },
    { title: r`Dérivée seconde de $\frac{1}{x-2}$ en $0$`, prompt: r`Soit $f$ définie sur $\mathbb{R}\setminus\{2\}$ par $f(x)=\frac{1}{x-2}$. Que vaut $f''(0)$ ?`, type: "numeric", answer: { type: "numeric", value: -0.25 }, difficulty: 6 },
    { title: r`Limites de la caractérisation`, prompt: r`Parmi les affirmations suivantes, lesquelles sont vraies ? Cocher toutes les bonnes réponses.`, type: "multi", options: [r`Si $f$ est deux fois dérivable sur un intervalle $I$ et si $f''(a)<0$ en un point $a\in I$, alors $f$ n'est pas convexe sur $I$.`, r`Si $f''(a)=0$ en un point $a$ d'un intervalle $I$, alors $f$ n'est pas convexe sur $I$.`, r`Pour une fonction définie sur $\mathbb{R}\setminus\{0\}$, on ne peut pas conclure à la convexité sur $\mathbb{R}^*$ tout entier à partir du signe de $f''$ sur chacun des deux intervalles séparément, car $\mathbb{R}^*$ n'est pas un intervalle.`, r`La fonction $x\mapsto \frac{1}{x}$ admet un point d'inflexion en $0$.`], answer: { type: "multi", correct: [0, 2] }, difficulty: 6 },
  ],
  "tle-derivation-convexite-p4-s0": [
    { title: r`Tangente de $x^2$ en $1$`, prompt: r`Soit $f(x)=x^2$ et $T(x)=f(1)+f'(1)(x-1)$ l'équation de la tangente en $1$. Quelle est la valeur de $T(2)$ ?`, type: "numeric", answer: { type: "numeric", value: 3 }, difficulty: 1 },
    { title: r`Inégalité des tangentes pour une fonction convexe`, prompt: r`Si $f$ est convexe sur un intervalle $I$, alors pour tous $a,x\in I$ :`, type: "qcm", options: [r`$f(x)\le f(a)+f'(a)(x-a)$`, r`$f(x)=f(a)+f'(a)(x-a)$ pour tout $x$`, r`$f(x)\ge f(a)+f'(a)(x-a)$`, r`$f(x)\ge f(a)+f'(x)(x-a)$`], answer: { type: "qcm", correct: [2] }, difficulty: 1 },
    { title: r`Position de la parabole par rapport à sa tangente`, prompt: r`La courbe de $f(x)=x^2$ est-elle au-dessus de sa tangente au point d'abscisse $1$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 1 },
    { title: r`Pente de la tangente de $e^x$ en $0$`, prompt: r`Soit $f(x)=e^x$. Quelle est la pente de la tangente à la courbe au point d'abscisse $0$ ?`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 1 },
    { title: r`Inégalité des tangentes pour une fonction concave`, prompt: r`Si $f$ est concave sur un intervalle $I$, alors pour tous $a,x\in I$ :`, type: "qcm", options: [r`$f(x)\le f(a)+f'(a)(x-a)$`, r`$f(x)\ge f(a)+f'(a)(x-a)$`, r`$f(x)\le f(a)+f'(x)(x-a)$`, r`$f(x)=f(a)+f'(a)(x-a)$ pour tout $x$`], answer: { type: "qcm", correct: [0] }, difficulty: 2 },
    { title: r`Tangente de $\ln x$ en $1$`, prompt: r`Soit $f(x)=\ln x$. Quelle est la valeur en $x=2$ de la tangente à la courbe au point d'abscisse $1$ ?`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 2 },
    { title: r`Tangente de $\sqrt{x}$ en $4$`, prompt: r`Soit $f(x)=\sqrt{x}$ sur $]0;+\infty[$. La tangente en $4$ a pour équation $y=\frac{x}{4}+1$. Pour $x=9$, quelle inégalité est vraie ?`, type: "qcm", options: [r`$\sqrt{9}\ge 3{,}25$`, r`$\sqrt{9}=3{,}25$`, r`$\sqrt{9}\le 3$`, r`$\sqrt{9}\le 3{,}25$`], answer: { type: "qcm", correct: [3] }, difficulty: 2 },
    { title: r`Convexité de $\sin$ sur $[0;\pi]$`, prompt: r`La fonction $f(x)=\sin x$ est-elle convexe sur $[0;\pi]$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["non"] }, difficulty: 2 },
    { title: r`Position de la courbe par rapport aux tangentes`, prompt: r`Cocher les affirmations vraies.`, type: "multi", options: [r`si $f$ est convexe sur $I$, alors sa courbe est au-dessus de chacune de ses tangentes sur $I$`, r`si $f$ est concave sur $I$, alors sa courbe est en dessous de chacune de ses tangentes sur $I$`, r`si $f$ est convexe sur $I$, alors sa courbe est en dessous de chacune de ses tangentes sur $I$`, r`l'équation de la tangente en $a$ est $y=f(a)+f'(a)(x-a)$`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 3 },
    { title: r`Inégalité $e^x\ge 1+x$`, prompt: r`Pour tout réel $x$, la convexité de $e^x$ donne :`, type: "qcm", options: [r`$e^x\le 1+x$`, r`$e^x\ge 1+x$`, r`$e^x\le x$`, r`$e^x=1+x$`], answer: { type: "qcm", correct: [1] }, difficulty: 3 },
    { title: r`Écart de $x^2$ à sa tangente en $2$`, prompt: r`Soit $f(x)=x^2$ et $T$ la tangente à la courbe au point d'abscisse $2$. Quelle est la valeur de $f(3)-T(3)$ ?`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 3 },
    { title: r`Inégalité pour $\sqrt{x}$`, prompt: r`Soit $f(x)=\sqrt{x}$ sur $]0;+\infty[$. Quelle inégalité obtient-on avec la tangente en $4$ ?`, type: "qcm", options: [r`$\sqrt{x}\ge \frac{x}{4}+1$ pour tout $x>0$`, r`$\sqrt{x}\le \frac{x}{4}-1$ pour tout $x>0$`, r`$\sqrt{x}\ge \frac{x}{4}-1$ pour tout $x>0$`, r`$\sqrt{x}\le \frac{x}{4}+1$ pour tout $x>0$`], answer: { type: "qcm", correct: [3] }, difficulty: 3 },
    { title: r`Convexité de $x^3$ sur $[0;+\infty[$`, prompt: r`La fonction $f(x)=x^3$ est-elle convexe sur $[0;+\infty[$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 4 },
    { title: r`Inégalités classiques`, prompt: r`Cocher les affirmations vraies.`, type: "multi", options: [r`pour $f(x)=e^x$, on a $e^x\ge 1+x$ pour tout $x\in\mathbb{R}$`, r`pour $f(x)=e^x$, on a $e^x\le 1+x$ pour tout $x\in\mathbb{R}$`, r`pour $f(x)=\ln x$, on a $\ln x\le x-1$ pour tout $x>0$`, r`pour $f(x)=\ln x$, l'égalité $\ln x=x-1$ a lieu en $x=1$`], answer: { type: "multi", correct: [0, 2, 3] }, difficulty: 4 },
    { title: r`Écart de $x^3$ à sa tangente en $1$`, prompt: r`Soit $f(x)=x^3$ et $T$ la tangente à la courbe au point d'abscisse $1$. Quelle est la valeur de $f(2)-T(2)$ ?`, type: "numeric", answer: { type: "numeric", value: 4 }, difficulty: 4 },
    { title: r`Écart de $x^4$ à sa tangente en $1$`, prompt: r`Soit $f(x)=x^4$ et $T$ la tangente à la courbe au point d'abscisse $1$. Quelle est la valeur de $f(0)-T(0)$ ?`, type: "numeric", answer: { type: "numeric", value: 3 }, difficulty: 4 },
    { title: r`Tangente de $e^x$ en $1$`, prompt: r`Pour tout réel $x$, la convexité de $e^x$ appliquée à la tangente en $a=1$ donne :`, type: "qcm", options: [r`$e^x\ge ex$`, r`$e^x\le ex$`, r`$e^x\ge e(x-1)$`, r`$e^x\le e(x+1)$`], answer: { type: "qcm", correct: [0] }, difficulty: 5 },
    { title: r`Position de $\ln$ par rapport à sa tangente en $1$`, prompt: r`La courbe de $f(x)=\ln x$ est-elle en dessous de sa tangente au point d'abscisse $1$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 5 },
    { title: r`Inégalités avec $\sin$ et $\sqrt{\cdot}$`, prompt: r`Cocher les affirmations vraies.`, type: "multi", options: [r`la concavité de $\sin$ sur $[0;\pi]$ donne $\sin x\le x$ pour tout $x\in[0;\pi]$`, r`la concavité de $\sin$ sur $[0;\pi]$ donne $\sin x\le \pi-x$ pour tout $x\in[0;\pi]$`, r`pour $x\in[0;\pi]$, l'inégalité $\sin x\ge x$ est fausse`, r`pour $x\in[0;\pi]$, on a $\sin x\ge x$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 6 },
    { title: r`Écart de $\sqrt{x}$ à sa tangente en $4$`, prompt: r`Soit $f(x)=\sqrt{x}$ et $T(x)=\frac{x}{4}+1$ la tangente à la courbe au point d'abscisse $4$. Quelle est la valeur de $f(16)-T(16)$ ?`, type: "numeric", answer: { type: "numeric", value: -1 }, difficulty: 6 },
  ],
  "tle-derivation-convexite-p4-s1": [
    { title: r`Égalité pour $x^2$ avec la tangente en $2$`, prompt: r`Soit $f(x)=x^2$. Pour quel réel $x$ a-t-on l'égalité $f(x)=f(2)+f'(2)(x-2)$ ?`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 1 },
    { title: r`Cas d'égalité pour une fonction strictement convexe`, prompt: r`Si $f$ est strictement convexe sur $I$ et $a\in I$, l'égalité $f(x)=f(a)+f'(a)(x-a)$ a lieu :`, type: "qcm", options: [r`pour tout $x\in I$`, r`uniquement pour $x=a$`, r`pour exactement deux valeurs de $x$`, r`pour aucune valeur de $x$`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Égalité $e^x=1+x$`, prompt: r`Soit $f(x)=e^x$. L'égalité $e^x=1+x$ a-t-elle lieu uniquement en $x=0$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 1 },
    { title: r`Égalité pour $x^3$ avec la tangente en $1$`, prompt: r`Soit $f(x)=x^3$ sur $[0;+\infty[$. Pour quel $x\ge0$ a-t-on $f(x)=f(1)+f'(1)(x-1)$ ?`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 1 },
    { title: r`Égalité pour $\ln x$`, prompt: r`Soit $f(x)=\ln x$ sur $]0;+\infty[$. L'égalité $\ln x\le x-1$ est une égalité :`, type: "qcm", options: [r`pour tout $x>0$`, r`pour $x=0$`, r`pour $x=e$`, r`uniquement pour $x=1$`], answer: { type: "qcm", correct: [3] }, difficulty: 2 },
    { title: r`Égalité pour $e^x$ avec la tangente en $0$`, prompt: r`Soit $f(x)=e^x$. Pour quel réel $x$ a-t-on $f(x)=f(0)+f'(0)(x-0)$ ?`, type: "numeric", answer: { type: "numeric", value: 0 }, difficulty: 2 },
    { title: r`Équation $x^3=3x-2$`, prompt: r`Soit $f(x)=x^3$ sur $[0;+\infty[$. La tangente en $1$ a pour équation $y=3x-2$. Pour quel $x\ge0$ l'égalité $x^3=3x-2$ a-t-elle lieu ?`, type: "qcm", options: [r`$x=1$ seulement`, r`$x=1$ et $x=2$`, r`$x=0$ et $x=1$`, r`tous les $x\ge0$`], answer: { type: "qcm", correct: [0] }, difficulty: 2 },
    { title: r`Stricte convexité de $x^2$`, prompt: r`La fonction $f(x)=x^2$ est-elle strictement convexe sur $\mathbb{R}$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 2 },
    { title: r`Égalités avec une tangente`, prompt: r`Cocher les affirmations vraies.`, type: "multi", options: [r`si $f$ est strictement convexe sur $I$, alors pour $x\neq a$, $f(x)>f(a)+f'(a)(x-a)$`, r`pour $f(x)=x^2$, l'égalité avec la tangente en $1$ a lieu uniquement en $x=1$`, r`pour $f(x)=e^x$, l'égalité $e^x=1+x$ a lieu uniquement en $x=0$`, r`si $f$ est strictement convexe, l'égalité avec une tangente peut avoir lieu en deux points distincts`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 3 },
    { title: r`Équation $\sqrt{x}=\frac{x}{4}+1$`, prompt: r`Soit $f(x)=\sqrt{x}$ sur $]0;+\infty[$. L'égalité $\sqrt{x}=\frac{x}{4}+1$ a lieu :`, type: "qcm", options: [r`pour tout $x>0$`, r`pour $x=0$`, r`uniquement pour $x=4$`, r`pour $x=16$`], answer: { type: "qcm", correct: [2] }, difficulty: 3 },
    { title: r`Écart de $x^2$ à sa tangente en $3$`, prompt: r`Soit $f(x)=x^2$ et $T$ la tangente à la courbe au point d'abscisse $3$. Quelle est la valeur de $f(5)-T(5)$ ?`, type: "numeric", answer: { type: "numeric", value: 4 }, difficulty: 3 },
    { title: r`Intersection de $x^3-3x+1$ avec sa tangente en $1$`, prompt: r`Soit $f(x)=x^3-3x+1$ et $T$ sa tangente au point d'abscisse $1$. Quelles sont les solutions de $f(x)=T(x)$ ?`, type: "qcm", options: [r`$x=1$ et $x=-2$`, r`$x=1$ seulement`, r`$x=1$ et $x=2$`, r`aucune solution`], answer: { type: "qcm", correct: [0] }, difficulty: 3 },
    { title: r`Stricte convexité de $x^4$`, prompt: r`La fonction $f(x)=x^4$ est-elle strictement convexe sur $\mathbb{R}$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 4 },
    { title: r`Écarts et tangentes`, prompt: r`Cocher les affirmations vraies.`, type: "multi", options: [r`pour $f(x)=x^2$ et $T_a$ sa tangente en $a$, l'écart $f(x)-T_a(x)$ vaut $(x-a)^2$`, r`pour $f(x)=e^x$, la tangente en $a$ est $y=e^a(1+x-a)$`, r`pour $f(x)=e^x$, l'égalité $e^x=e^a(1+x-a)$ a lieu pour $x=a$ et $x=a+1$`, r`pour $f(x)=\ln x$, la tangente en $1$ est $y=x-1$ et l'égalité a lieu uniquement en $x=1$`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 4 },
    { title: r`Écart de $x^3$ à sa tangente en $2$`, prompt: r`Soit $f(x)=x^3$ et $T$ la tangente à la courbe au point d'abscisse $2$. Quelle est la valeur de $f(3)-T(3)$ ?`, type: "numeric", answer: { type: "numeric", value: 7 }, difficulty: 4 },
    { title: r`Recoupement de $x^3-3x^2+1$ avec sa tangente en $0$`, prompt: r`Soit $f(x)=x^3-3x^2+1$. La tangente en $a=0$ est $T(x)=1$. Quelle est l'abscisse $x\neq0$ du point où la courbe recoupe $T$ ?`, type: "numeric", answer: { type: "numeric", value: 3 }, difficulty: 4 },
    { title: r`Signe de l'écart pour $x^2$`, prompt: r`Soit $f(x)=x^2$ et $T_a$ sa tangente au point d'abscisse $a$. Pour $x\neq a$, l'écart $f(x)-T_a(x)$ est :`, type: "qcm", options: [r`nul`, r`strictement positif`, r`strictement négatif`, r`de signe variable`], answer: { type: "qcm", correct: [1] }, difficulty: 5 },
    { title: r`Inégalité stricte pour $x^2$`, prompt: r`Soit $f(x)=x^2$ et $a$ un réel. Pour $x\neq a$, a-t-on $f(x)>f(a)+f'(a)(x-a)$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 5 },
    { title: r`Bilan sur les cas d'égalité`, prompt: r`Cocher les affirmations vraies.`, type: "multi", options: [r`soit $f(x)=x^3-3x^2+1$ : la tangente en $0$ est $y=1$ et la courbe la recoupe en $x=3$`, r`la courbe de $f(x)=x^3-3x^2+1$ est strictement convexe sur $\mathbb{R}$`, r`pour $f(x)=x^2$, on a $f(x)-(f(a)+f'(a)(x-a))=(x-a)^2$`, r`une fonction strictement convexe sur $I$ ne peut pas avoir d'égalité avec l'une de ses tangentes en deux points distincts de $I$`], answer: { type: "multi", correct: [0, 2, 3] }, difficulty: 6 },
    { title: r`Équation $x^4=4x-3$`, prompt: r`Quel est l'unique réel $x$ tel que $x^4=4x-3$ ?`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 6 },
  ],
  "tle-derivation-convexite-p4-s2": [
    { title: r`Corde de $x^2$ sur $[0;2]$ en $1$`, prompt: r`Soit $f(x)=x^2$ sur $[0;2]$. La corde joignant les points de la courbe d'abscisses $0$ et $2$ a pour équation $y=2x$. Quelle est sa valeur en $x=1$ ?`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 1 },
    { title: r`Inégalité des cordes pour une fonction convexe`, prompt: r`Si $f$ est convexe sur $I$, $a<b$ dans $I$ et $x\in[a;b]$, alors :`, type: "qcm", options: [r`$f(x)\ge f(a)+\frac{f(b)-f(a)}{b-a}(x-a)$`, r`$f(x)\le f(a)+\frac{f(b)-f(a)}{b-a}(a-x)$`, r`$f(x)=f(a)+\frac{f(b)-f(a)}{b-a}(x-a)$ pour tout $x\in[a;b]$`, r`$f(x)\le f(a)+\frac{f(b)-f(a)}{b-a}(x-a)$`], answer: { type: "qcm", correct: [3] }, difficulty: 1 },
    { title: r`Corde au-dessus de la parabole`, prompt: r`Pour $f(x)=x^2$ sur $[0;2]$, la corde joignant les points d'abscisses $0$ et $2$ est-elle au-dessus de la courbe sur $[0;2]$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 1 },
    { title: r`Pente d'une corde de $x^2$`, prompt: r`Soit $f(x)=x^2$. Quel est le coefficient directeur de la corde joignant les points de la courbe d'abscisses $1$ et $3$ ?`, type: "numeric", answer: { type: "numeric", value: 4 }, difficulty: 1 },
    { title: r`Inégalité des cordes pour une fonction concave`, prompt: r`Si $f$ est concave sur $I$, $a<b$ dans $I$ et $x\in[a;b]$, alors :`, type: "qcm", options: [r`$f(x)\le f(a)+\frac{f(b)-f(a)}{b-a}(x-a)$`, r`$f(x)\le f(a)+\frac{f(b)-f(a)}{b-a}(a-x)$`, r`$f(x)\ge f(a)+\frac{f(b)-f(a)}{b-a}(x-a)$`, r`$f(x)=f(a)+\frac{f(b)-f(a)}{b-a}(x-a)$`], answer: { type: "qcm", correct: [2] }, difficulty: 2 },
    { title: r`Corde de $\sqrt{x}$ sur $[0;4]$ en $1$`, prompt: r`Soit $f(x)=\sqrt{x}$ sur $[0;4]$. La corde joignant les points d'abscisses $0$ et $4$ a pour équation $y=\frac{x}{2}$. Quelle est sa valeur en $x=1$ ?`, type: "numeric", answer: { type: "numeric", value: 0.5 }, difficulty: 2 },
    { title: r`Inégalité arithmético-géométrique`, prompt: r`La fonction $\sqrt{x}$ est concave sur $[0;+\infty[$. Pour $a,b\ge0$, on obtient :`, type: "qcm", options: [r`$\sqrt{\frac{a+b}{2}}\le\frac{\sqrt a+\sqrt b}{2}$`, r`$\sqrt{\frac{a+b}{2}}\ge\frac{\sqrt a+\sqrt b}{2}$`, r`$\sqrt{a+b}\ge\sqrt a+\sqrt b$`, r`$\sqrt{a+b}=\sqrt a+\sqrt b$`], answer: { type: "qcm", correct: [1] }, difficulty: 2 },
    { title: r`Convexité de $\sqrt{x}$`, prompt: r`La fonction $f(x)=\sqrt{x}$ est-elle convexe sur $[0;+\infty[$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["non"] }, difficulty: 2 },
    { title: r`Position de la courbe par rapport aux cordes`, prompt: r`Cocher les affirmations vraies.`, type: "multi", options: [r`si $f$ est convexe sur $I$ et $a<b$ dans $I$, alors la courbe est en dessous de la corde joignant les points d'abscisses $a$ et $b$`, r`si $f$ est concave sur $I$ et $a<b$ dans $I$, alors la courbe est au-dessus de la corde joignant les points d'abscisses $a$ et $b$`, r`la corde joignant deux points de la courbe d'une fonction convexe est toujours en dessous de la courbe`, r`pour $f$ convexe et $a<x<b$, on a $\frac{f(x)-f(a)}{x-a}\le\frac{f(b)-f(a)}{b-a}$`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 3 },
    { title: r`Équation de la corde de $x^2$ sur $[0;2]$`, prompt: r`Pour $f(x)=x^2$ sur $[0;2]$, la corde entre les points d'abscisses $0$ et $2$ a pour équation :`, type: "qcm", options: [r`$y=2x$`, r`$y=x$`, r`$y=4x$`, r`$y=2x+1$`], answer: { type: "qcm", correct: [0] }, difficulty: 3 },
    { title: r`Corde de $x^3$ sur $[1;2]$ en $1{,}5$`, prompt: r`Soit $f(x)=x^3$ sur $[1;2]$. La corde joignant les points d'abscisses $1$ et $2$ a pour équation $y=7x-6$. Quelle est sa valeur en $x=1{,}5$ ?`, type: "numeric", answer: { type: "numeric", value: 4.5 }, difficulty: 3 },
    { title: r`Encadrement des pentes`, prompt: r`Soit $f(x)=x^2$, $a=1$, $b=3$ et $x=2$. Quel encadrement des pentes obtient-on ?`, type: "qcm", options: [r`$5\le 4\le 3$`, r`$3\le 4\le 5$`, r`$4\le 3\le 5$`, r`$3\le 5\le 4$`], answer: { type: "qcm", correct: [1] }, difficulty: 3 },
    { title: r`Parabole sous sa corde`, prompt: r`Soit $f(x)=x^2$. Pour $a=0$, $b=2$ et $x=1$, la courbe est-elle en dessous de la corde joignant les points d'abscisses $0$ et $2$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 4 },
    { title: r`Cordes et pentes`, prompt: r`Cocher les affirmations vraies.`, type: "multi", options: [r`pour $f(x)=x^2$, la corde entre $(0;0)$ et $(2;4)$ a pour équation $y=x$`, r`pour $f(x)=x^2$, la corde entre $(0;0)$ et $(2;4)$ a pour équation $y=2x$`, r`pour $f(x)=\sqrt{x}$ concave, la courbe est au-dessus de ses cordes`, r`pour $f(x)=x^2$ convexe, $f(1)\le 2$ où $2$ est la valeur en $1$ de la corde entre $0$ et $2$`], answer: { type: "multi", correct: [1, 2, 3] }, difficulty: 4 },
    { title: r`Corde de $\sqrt{x}$ sur $[0;16]$ en $9$`, prompt: r`Soit $f(x)=\sqrt{x}$ sur $[0;16]$. La corde joignant les points d'abscisses $0$ et $16$ a pour équation $y=\frac{x}{4}$. Quelle est sa valeur en $x=9$ ?`, type: "numeric", answer: { type: "numeric", value: 2.25 }, difficulty: 4 },
    { title: r`Écart de $x^3$ à sa corde sur $[0;2]$`, prompt: r`Soit $f(x)=x^3$ sur $[0;2]$ et $C$ la corde joignant les points d'abscisses $0$ et $2$. Quelle est la valeur de $C(1)-f(1)$ ?`, type: "numeric", answer: { type: "numeric", value: 3 }, difficulty: 4 },
    { title: r`Position de $\sqrt{x}$ par rapport à sa corde`, prompt: r`Soit $f(x)=\sqrt{x}$ concave sur $[0;+\infty[$. La corde entre les points d'abscisses $0$ et $16$ a pour équation $y=\frac{x}{4}$. Pour $x\in[0;16]$, on a :`, type: "qcm", options: [r`$\sqrt{x}\le\frac{x}{4}$`, r`$\sqrt{x}\ge\frac{x}{4}+1$`, r`$\sqrt{x}\ge\frac{x}{4}$`, r`$\sqrt{x}=\frac{x}{4}$ pour tout $x\in[0;16]$`], answer: { type: "qcm", correct: [2] }, difficulty: 5 },
    { title: r`Position de $\ln$ par rapport à ses cordes`, prompt: r`Pour $f(x)=\ln x$ concave sur $]0;+\infty[$, la courbe est-elle au-dessus de la corde joignant deux points de sa courbe ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 5 },
    { title: r`Bilan sur les cordes`, prompt: r`Cocher les affirmations vraies.`, type: "multi", options: [r`si $f$ est concave sur $I$, alors pour $a<b$ et $x\in[a;b]$, $f(x)\ge f(a)+\frac{f(b)-f(a)}{b-a}(x-a)$`, r`pour $f(x)=\ln x$ et $0<a<b$, la courbe est au-dessus de la corde joignant les points d'abscisses $a$ et $b$`, r`pour $f(x)=x^2$ et $a<x<b$, on a $\frac{f(x)-f(a)}{x-a}\le\frac{f(b)-f(a)}{b-a}$`, r`pour $f(x)=x^2$ convexe et $a<x<b$, on a $\frac{f(x)-f(a)}{x-a}\ge\frac{f(b)-f(a)}{b-a}$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 6 },
    { title: r`Écart de $x^4$ à sa corde sur $[0;1]$`, prompt: r`Soit $f(x)=x^4$ sur $[0;1]$. La corde joignant les points d'abscisses $0$ et $1$ a pour équation $y=x$. Quelle est la valeur de $C\left(\frac12\right)-f\left(\frac12\right)$ ?`, type: "numeric", answer: { type: "numeric", value: 0.4375 }, difficulty: 6 },
  ],
  "tle-derivation-convexite-p5-s0": [
    { title: r`Point d'inflexion de $x^3$`, prompt: r`Soit $f(x)=x^3$. Quelle est l'abscisse du point d'inflexion de la courbe de $f$ ?`, type: "numeric", answer: { type: "numeric", value: 0 }, difficulty: 1 },
    { title: r`Définition du point d'inflexion`, prompt: r`Le point $A(a;f(a))$ est un point d'inflexion de la courbe de $f$ si :`, type: "qcm", options: [r`$f''$ s'annule en changeant de signe en $a$`, r`$f''(a)=0$ sans condition de signe`, r`$f'(a)=0$`, r`$f$ change de signe en $a$`], answer: { type: "qcm", correct: [0] }, difficulty: 1 },
    { title: r`Point d'inflexion de $x^3$ en $0$`, prompt: r`La courbe de $f(x)=x^3$ admet-elle un point d'inflexion en $0$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 1 },
    { title: r`Abscisse du point d'inflexion de $x^3-3x^2+1$`, prompt: r`Soit $f(x)=x^3-3x^2+1$. Quelle est l'abscisse du point d'inflexion de la courbe de $f$ ?`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 1 },
    { title: r`Signe de $f''$ pour $f(x)=x^3$`, prompt: r`Soit $f(x)=x^3$. En $0$, la dérivée seconde $f''$ :`, type: "qcm", options: [r`est strictement positive des deux côtés de $0$`, r`change de signe en $0$`, r`ne s'annule pas en $0$`, r`est constante égale à $6$`], answer: { type: "qcm", correct: [1] }, difficulty: 2 },
    { title: r`Abscisse du point d'inflexion de $x^3-6x^2+1$`, prompt: r`Soit $f(x)=x^3-6x^2+1$. Quelle est l'abscisse du point d'inflexion de la courbe de $f$ ?`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 2 },
    { title: r`Dérivée seconde de $x e^{-x}$`, prompt: r`Soit $f(x)=x e^{-x}$. Quelle est l'expression de $f''(x)$ ?`, type: "qcm", options: [r`$x e^{-x}$`, r`$(x-1)e^{-x}$`, r`$(x-2)e^{-x}$`, r`$-x e^{-x}$`], answer: { type: "qcm", correct: [2] }, difficulty: 2 },
    { title: r`Point d'inflexion d'ordonnée $1$`, prompt: r`Soit $f(x)=x^3$. La courbe de $f$ admet-elle un point d'inflexion d'ordonnée $1$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["non"] }, difficulty: 2 },
    { title: r`Reconnaître un point d'inflexion`, prompt: r`Cocher les affirmations vraies.`, type: "multi", options: [r`un point d'inflexion correspond à un changement de convexité`, r`si $f''$ change de signe en $a$, alors $f$ admet un point d'inflexion d'abscisse $a$`, r`si $f''(a)=0$ sans changement de signe, il n'y a pas de point d'inflexion en $a$`, r`tout point où $f''(a)=0$ est un point d'inflexion`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 3 },
    { title: r`Coordonnées du point d'inflexion de $x^3-3x^2+1$`, prompt: r`Soit $f(x)=x^3-3x^2+1$. Le point d'inflexion de la courbe de $f$ a pour coordonnées :`, type: "qcm", options: [r`$(0;1)$`, r`$(2;-3)$`, r`$(1;1)$`, r`$(1;-1)$`], answer: { type: "qcm", correct: [3] }, difficulty: 3 },
    { title: r`Ordonnée du point d'inflexion de $x^3-6x^2+5x-1$`, prompt: r`Soit $f(x)=x^3-6x^2+5x-1$. Quelle est l'ordonnée du point d'inflexion de la courbe de $f$ ?`, type: "numeric", answer: { type: "numeric", value: -7 }, difficulty: 3 },
    { title: r`Abscisse du point d'inflexion de $x e^{-x}$`, prompt: r`Soit $f(x)=x e^{-x}$. Le point d'inflexion de la courbe de $f$ a pour abscisse :`, type: "qcm", options: [r`$x=2$`, r`$x=1$`, r`$x=0$`, r`$x=-2$`], answer: { type: "qcm", correct: [0] }, difficulty: 3 },
    { title: r`Point d'inflexion d'abscisse positive`, prompt: r`Soit $f(x)=x^3$. La courbe de $f$ admet-elle un point d'inflexion d'abscisse strictement positive ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["non"] }, difficulty: 4 },
    { title: r`Points d'inflexion de $x^3-3x^2+1$ et de $\sin$`, prompt: r`Cocher les affirmations vraies.`, type: "multi", options: [r`pour $f(x)=x^3-3x^2+1$, $f''(x)=6(x-1)$ s'annule en changeant de signe en $1$`, r`pour $f(x)=x^3-3x^2+1$, le point d'inflexion est $A(1;-1)$`, r`pour $f(x)=\sin x$, $f''(x)=\sin x$ s'annule en changeant de signe en $0$`, r`pour $f(x)=\sin x$, les points $(k\pi;0)$ avec $k\in\mathbb{Z}$ sont des points d'inflexion`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 4 },
    { title: r`Ordonnée du point d'inflexion de $2x^3-3x^2+6x-1$`, prompt: r`Soit $f(x)=2x^3-3x^2+6x-1$. Quelle est l'ordonnée du point d'inflexion de la courbe de $f$ ?`, type: "numeric", answer: { type: "numeric", value: 1.5 }, difficulty: 4 },
    { title: r`Nombre de points d'inflexion de $x^4-2x^3$`, prompt: r`Soit $f(x)=x^4-2x^3$. Combien la courbe de $f$ admet-elle de points d'inflexion ?`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 4 },
    { title: r`Abscisses des points d'inflexion de $x^4-2x^3$`, prompt: r`Soit $f(x)=x^4-2x^3$. Les points d'inflexion de la courbe de $f$ ont pour abscisses :`, type: "qcm", options: [r`$x=0$ seulement`, r`$x=0$ et $x=1$`, r`$x=1$ seulement`, r`$x=0$ et $x=2$`], answer: { type: "qcm", correct: [1] }, difficulty: 5 },
    { title: r`Point d'inflexion de $x e^{-x}$ en $2$`, prompt: r`Soit $f(x)=x e^{-x}$. La courbe de $f$ admet-elle un point d'inflexion d'abscisse $2$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 5 },
    { title: r`Bilan sur les points d'inflexion`, prompt: r`Cocher les affirmations vraies.`, type: "multi", options: [r`pour $f(x)=x^4-2x^3$, $f''(x)=12x(x-1)$`, r`pour $f(x)=x^4-2x^3$, la courbe admet un seul point d'inflexion`, r`pour $f(x)=x e^{-x}$, $f''(x)=(x-2)e^{-x}$ a le signe de $x-2$`, r`pour $f(x)=x e^{-x}$, le point d'inflexion a pour abscisse $2$`], answer: { type: "multi", correct: [0, 2, 3] }, difficulty: 6 },
    { title: r`Somme des abscisses des points d'inflexion de $(x^2+1)e^{-x}$`, prompt: r`Soit $f(x)=(x^2+1)e^{-x}$. Quelle est la somme des abscisses des points d'inflexion de la courbe de $f$ ?`, type: "numeric", answer: { type: "numeric", value: 4 }, difficulty: 6 },
  ],
  "tle-derivation-convexite-p5-s1": [
    { title: r`Écart de $x^3$ à sa tangente en $0$`, prompt: r`Soit $f(x)=x^3$ et $T$ la tangente à la courbe au point d'abscisse $0$. Quelle est la valeur de $f(2)-T(2)$ ?`, type: "numeric", answer: { type: "numeric", value: 8 }, difficulty: 1 },
    { title: r`Traversée de la tangente en un point d'inflexion`, prompt: r`Soit $A(a;f(a))$ un point d'inflexion tel que $f''\le0$ à gauche de $a$ et $f''\ge0$ à droite de $a$. Alors :`, type: "qcm", options: [r`la courbe est au-dessus de sa tangente à gauche et en dessous à droite`, r`la courbe reste du même côté de sa tangente`, r`la courbe est en dessous de sa tangente à gauche et au-dessus à droite`, r`la tangente n'existe pas en $a$`], answer: { type: "qcm", correct: [2] }, difficulty: 1 },
    { title: r`Traversée de la tangente par $x^3$`, prompt: r`Soit $f(x)=x^3$. La courbe de $f$ traverse-t-elle sa tangente en $0$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 1 },
    { title: r`Écart de $x^3-3x^2+1$ à sa tangente en $1$`, prompt: r`Soit $f(x)=x^3-3x^2+1$ et $T$ la tangente à la courbe en son point d'inflexion d'abscisse $1$. Quelle est la valeur de $f(0)-T(0)$ ?`, type: "numeric", answer: { type: "numeric", value: -1 }, difficulty: 1 },
    { title: r`Signe de l'écart pour $x^3$ à gauche de $0$`, prompt: r`Pour $f(x)=x^3$, la tangente en $0$ est $y=0$. Pour $x<0$, on a :`, type: "qcm", options: [r`$x^3>0$`, r`$x^3\ge0$`, r`$x^3=0$`, r`$x^3<0$`], answer: { type: "qcm", correct: [3] }, difficulty: 2 },
    { title: r`Écart de $x^3-3x^2+1$ à sa tangente en $1$ pour $x=2$`, prompt: r`Soit $f(x)=x^3-3x^2+1$ et $T$ la tangente à la courbe en son point d'inflexion d'abscisse $1$. Quelle est la valeur de $f(2)-T(2)$ ?`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 2 },
    { title: r`Expression de l'écart à la tangente`, prompt: r`Soit $f(x)=x^3-3x^2+1$ et $T$ la tangente en $1$. On a :`, type: "qcm", options: [r`$f(x)-T(x)=(x-1)^2$`, r`$f(x)-T(x)=(x-1)^3$`, r`$f(x)-T(x)=x-1$`, r`$f(x)-T(x)=-(x-1)^3$`], answer: { type: "qcm", correct: [1] }, difficulty: 2 },
    { title: r`Position pour $x<1$`, prompt: r`Soit $f(x)=x^3-3x^2+1$. Pour $x<1$, la courbe est-elle en dessous de sa tangente en $1$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 2 },
    { title: r`Propriétés de la tangente en un point d'inflexion`, prompt: r`Cocher les affirmations vraies.`, type: "multi", options: [r`en un point d'inflexion, la courbe traverse sa tangente`, r`en un point d'inflexion, la courbe reste toujours au-dessus de sa tangente`, r`si $f''\le0$ à gauche de $a$ et $f''\ge0$ à droite, alors la courbe est en dessous de sa tangente à gauche et au-dessus à droite`, r`si $f''$ change de signe en $a$, alors $f(x)-(f(a)+f'(a)(x-a))$ change de signe en $a$`], answer: { type: "multi", correct: [0, 2, 3] }, difficulty: 3 },
    { title: r`Signe de l'écart $x^3$`, prompt: r`Soit $f(x)=x^3$. L'écart $f(x)-0=x^3$ par rapport à la tangente en $0$ est :`, type: "qcm", options: [r`négatif pour $x<0$ et positif pour $x>0$`, r`positif pour $x<0$ et négatif pour $x>0$`, r`positif pour tout $x\neq0$`, r`nul pour tout $x$`], answer: { type: "qcm", correct: [0] }, difficulty: 3 },
    { title: r`Écart de $x^3-6x^2+5x-1$ à sa tangente en $2$`, prompt: r`Soit $f(x)=x^3-6x^2+5x-1$ et $T$ la tangente à la courbe en son point d'inflexion d'abscisse $2$. Quelle est la valeur de $f(3)-T(3)$ ?`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 3 },
    { title: r`Position de $x e^{-x}$ en son point d'inflexion`, prompt: r`Soit $f(x)=x e^{-x}$. En son point d'inflexion d'abscisse $2$, la courbe :`, type: "qcm", options: [r`reste au-dessus de sa tangente`, r`reste en dessous de sa tangente`, r`est en dessous de sa tangente à gauche et au-dessus à droite`, r`est au-dessus de sa tangente à gauche et en dessous à droite`], answer: { type: "qcm", correct: [2] }, difficulty: 3 },
    { title: r`Position de $x e^{-x}$ pour $x>2$`, prompt: r`Soit $f(x)=x e^{-x}$. Pour $x>2$, la courbe est-elle en dessous de sa tangente en $2$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["non"] }, difficulty: 4 },
    { title: r`Écarts à la tangente en un point d'inflexion`, prompt: r`Cocher les affirmations vraies.`, type: "multi", options: [r`pour $f(x)=x^3$, la tangente en $0$ est $y=0$ et la courbe la traverse`, r`pour $f(x)=x^3-3x^2+1$, la tangente en $1$ est $y=-3x+2$`, r`pour $f(x)=x^3-3x^2+1$, $f(x)-(-3x+2)=(x-1)^3$ change de signe en $1$`, r`pour $f(x)=x e^{-x}$, la courbe est au-dessus de sa tangente en $2$ pour $x<2$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 4 },
    { title: r`Tangente au point d'inflexion de $x^3-6x^2+1$`, prompt: r`Soit $f(x)=x^3-6x^2+1$. La courbe admet un point d'inflexion en $x=2$. Quelle est la valeur en $0$ de la tangente à la courbe en ce point d'inflexion ?`, type: "numeric", answer: { type: "numeric", value: 9 }, difficulty: 4 },
    { title: r`Tangente au point d'inflexion de $x^4-2x^3$ en $1$`, prompt: r`Soit $f(x)=x^4-2x^3$. La courbe admet un point d'inflexion d'abscisse $1$. Quelle est la valeur en $x=3$ de la tangente à la courbe en ce point ?`, type: "numeric", answer: { type: "numeric", value: -5 }, difficulty: 4 },
    { title: r`Position de $x^4-2x^3$ en $0$`, prompt: r`Soit $f(x)=x^4-2x^3$. En $x=0$, la courbe de $f$ :`, type: "qcm", options: [r`est en dessous de sa tangente à gauche et au-dessus à droite`, r`reste au-dessus de sa tangente`, r`reste en dessous de sa tangente`, r`est au-dessus de sa tangente à gauche et en dessous à droite`], answer: { type: "qcm", correct: [3] }, difficulty: 5 },
    { title: r`Traversée de la tangente en $x=1$`, prompt: r`Soit $f(x)=x^4-2x^3$. La courbe de $f$ traverse-t-elle sa tangente en $x=1$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 5 },
    { title: r`Bilan sur la tangente en un point d'inflexion`, prompt: r`Cocher les affirmations vraies.`, type: "multi", options: [r`pour $f(x)=x^4-2x^3$, la courbe admet un seul point d'inflexion`, r`pour $f(x)=x^4-2x^3$, la tangente en $x=0$ est $y=0$`, r`pour $f(x)=x^4-2x^3$, la tangente en $x=1$ est $y=-2x+1$`, r`pour $f(x)=x^4-2x^3$, pour $0<x<1$, la courbe est en dessous de la tangente en $0$`], answer: { type: "multi", correct: [1, 2, 3] }, difficulty: 6 },
    { title: r`Écart de $x^4-2x^3$ à sa tangente en $1$`, prompt: r`Soit $f(x)=x^4-2x^3$ et $T$ la tangente à la courbe en son point d'inflexion d'abscisse $1$. Quelle est la valeur de $f(2)-T(2)$ ?`, type: "numeric", answer: { type: "numeric", value: 3 }, difficulty: 6 },
  ],
  "tle-derivation-convexite-p5-s2": [
    { title: r`Valeur de $f''(0)$ pour $x^4$`, prompt: r`Soit $f(x)=x^4$. Quelle est la valeur de $f''(0)$ ?`, type: "numeric", answer: { type: "numeric", value: 0 }, difficulty: 1 },
    { title: r`Condition nécessaire d'inflexion`, prompt: r`Si $f''$ est continue en $a$ et si la courbe de $f$ admet un point d'inflexion en $a$, alors :`, type: "qcm", options: [r`$f'(a)=0$`, r`$f(a)=0$`, r`$f''(a)\neq0$`, r`$f''(a)=0$`], answer: { type: "qcm", correct: [3] }, difficulty: 1 },
    { title: r`Piège de $x^4$ en $0$`, prompt: r`Soit $f(x)=x^4$. La courbe de $f$ admet-elle un point d'inflexion en $0$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["non"] }, difficulty: 1 },
    { title: r`Point d'inflexion de $x^5$`, prompt: r`Soit $f(x)=x^5$. Quelle est l'abscisse du point d'inflexion de la courbe de $f$ ?`, type: "numeric", answer: { type: "numeric", value: 0 }, difficulty: 1 },
    { title: r`Signe de $f''$ pour $x^4$`, prompt: r`Soit $f(x)=x^4$, donc $f''(x)=12x^2$. En $0$, la dérivée seconde $f''$ :`, type: "qcm", options: [r`s'annule sans changer de signe`, r`change de signe`, r`ne s'annule pas`, r`est négative à gauche de $0$ et positive à droite`], answer: { type: "qcm", correct: [0] }, difficulty: 2 },
    { title: r`Nombre de points d'inflexion de $x^4-4x^3$`, prompt: r`Soit $f(x)=x^4-4x^3$. Combien la courbe de $f$ admet-elle de points d'inflexion ?`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 2 },
    { title: r`Signe de $f''$ pour $x^5$`, prompt: r`Soit $f(x)=x^5$, donc $f''(x)=20x^3$. Le signe de $f''(x)$ est :`, type: "qcm", options: [r`positif pour tout réel $x$`, r`négatif pour tout réel $x$`, r`négatif pour $x<0$ et positif pour $x>0$`, r`positif pour $x<0$ et négatif pour $x>0$`], answer: { type: "qcm", correct: [2] }, difficulty: 2 },
    { title: r`Inflexion de $x^4-4x^3$ en $2$`, prompt: r`Soit $f(x)=x^4-4x^3$. La courbe de $f$ admet-elle un point d'inflexion d'abscisse $2$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 2 },
    { title: r`Condition nécessaire et changements de signe`, prompt: r`Cocher les affirmations vraies.`, type: "multi", options: [r`si $f''$ est continue en $a$ et si la courbe admet un point d'inflexion en $a$, alors $f''(a)=0$`, r`pour $f(x)=x^4$, on a $f''(0)=0$ mais $0$ n'est pas un point d'inflexion`, r`si $f''(a)=0$, alors la courbe admet toujours un point d'inflexion en $a$`, r`pour $f(x)=x^5$, $f''$ change de signe en $0$`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 3 },
    { title: r`Abscisses des points d'inflexion de $x^4-4x^3$`, prompt: r`Soit $f(x)=x^4-4x^3$. Les points d'inflexion de la courbe de $f$ ont pour abscisses :`, type: "qcm", options: [r`$x=0$ seulement`, r`$x=0$ et $x=2$`, r`$x=2$ seulement`, r`$x=0$ et $x=4$`], answer: { type: "qcm", correct: [1] }, difficulty: 3 },
    { title: r`Ordonnée du point d'inflexion de $x^4-4x^3$ en $2$`, prompt: r`Soit $f(x)=x^4-4x^3$. Quelle est l'ordonnée du point d'inflexion de la courbe de $f$ d'abscisse $2$ ?`, type: "numeric", answer: { type: "numeric", value: -16 }, difficulty: 3 },
    { title: r`Dérivée seconde de $x^5-5x^4$`, prompt: r`Soit $f(x)=x^5-5x^4$. Quelle est l'expression de $f''(x)$ ?`, type: "qcm", options: [r`$20x^3(x-3)$`, r`$20x^2(x-5)$`, r`$20x(x^2-15)$`, r`$20x^2(x-3)$`], answer: { type: "qcm", correct: [3] }, difficulty: 3 },
    { title: r`Inflexion de $x^4-4x^3$ en $0$`, prompt: r`Soit $f(x)=x^4-4x^3$. La courbe de $f$ admet-elle un point d'inflexion d'abscisse $0$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 4 },
    { title: r`Étude de $x^4-4x^3$ et de $x^5-5x^4$`, prompt: r`Cocher les affirmations vraies.`, type: "multi", options: [r`pour $f(x)=x^4-4x^3$, on a $f''(x)=12x(x-2)$`, r`pour $f(x)=x^4-4x^3$, la courbe admet un seul point d'inflexion`, r`pour $f(x)=x^4-4x^3$, le point d'inflexion d'abscisse $2$ a pour ordonnée $-16$`, r`pour $f(x)=x^5-5x^4$, $f''(x)=20x^2(x-3)$ change de signe en $3$ seulement`], answer: { type: "multi", correct: [0, 2, 3] }, difficulty: 4 },
    { title: r`Ordonnée du point d'inflexion de $x^5-5x^4$`, prompt: r`Soit $f(x)=x^5-5x^4$. Quelle est l'ordonnée du point d'inflexion de la courbe de $f$ ?`, type: "numeric", answer: { type: "numeric", value: -162 }, difficulty: 4 },
    { title: r`Nombre de points d'inflexion de $(x-1)^4$`, prompt: r`Soit $f(x)=(x-1)^4$. Combien la courbe de $f$ admet-elle de points d'inflexion ?`, type: "numeric", answer: { type: "numeric", value: 0 }, difficulty: 4 },
    { title: r`Points d'inflexion de $x^5-5x^4$`, prompt: r`Soit $f(x)=x^5-5x^4$. La courbe de $f$ admet :`, type: "qcm", options: [r`un seul point d'inflexion, d'abscisse $3$`, r`un seul point d'inflexion, d'abscisse $0$`, r`deux points d'inflexion, d'abscisses $0$ et $3$`, r`aucun point d'inflexion`], answer: { type: "qcm", correct: [0] }, difficulty: 5 },
    { title: r`Inflexion de $x^5-5x^4$ en $0$`, prompt: r`Soit $f(x)=x^5-5x^4$. La courbe de $f$ admet-elle un point d'inflexion d'abscisse $0$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["non"] }, difficulty: 5 },
    { title: r`Bilan sur $x^5-5x^4$ et $x^4$`, prompt: r`Cocher les affirmations vraies.`, type: "multi", options: [r`pour $f(x)=x^5-5x^4$, on a $f''(x)=20x^2(x-3)$`, r`pour $f(x)=x^5-5x^4$, $f''$ s'annule en $0$ et en $3$`, r`pour $f(x)=x^5-5x^4$, le seul point d'inflexion a pour ordonnée $-162$`, r`pour $f(x)=x^4$, $f''(0)=0$ et la courbe admet un point d'inflexion en $0$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 6 },
    { title: r`Points d'inflexion d'ordonnée négative`, prompt: r`Soit $f(x)=x^4-4x^3$. Combien la courbe de $f$ admet-elle de points d'inflexion dont l'ordonnée est strictement négative ?`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 6 },
  ],
  "tle-derivation-convexite-p5-s3": [
    { title: r`Points d'inflexion de $\frac1x$`, prompt: r`Soit $f(x)=\frac1x$ sur $\mathbb{R}^*$. Combien la courbe de $f$ admet-elle de points d'inflexion ?`, type: "numeric", answer: { type: "numeric", value: 0 }, difficulty: 1 },
    { title: r`Inflection de la courbe de $\frac1x$`, prompt: r`Soit $f(x)=\frac1x$ sur $\mathbb{R}^*$. La courbe de $f$ admet-elle un point d'inflexion ?`, type: "qcm", options: [r`oui, en $x=0$`, r`non, car $0$ n'appartient pas au domaine de définition`, r`oui, en $x=1$`, r`non, car $f''$ ne change jamais de signe`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Inflection de la courbe de $x^4$`, prompt: r`Soit $f(x)=x^4$. La courbe de $f$ admet-elle un point d'inflexion ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["non"] }, difficulty: 1 },
    { title: r`Abscisse du point d'inflexion de $x^3-3x^2+2x$`, prompt: r`Soit $f(x)=x^3-3x^2+2x$. Quelle est l'abscisse du point d'inflexion de la courbe de $f$ ?`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 1 },
    { title: r`Abscisse du point d'inflexion de $x^3+3x^2-2$`, prompt: r`Soit $f(x)=x^3+3x^2-2$. L'abscisse du point d'inflexion de la courbe de $f$ est :`, type: "qcm", options: [r`$x=1$`, r`$x=2$`, r`$x=-1$`, r`$x=-2$`], answer: { type: "qcm", correct: [2] }, difficulty: 2 },
    { title: r`Abscisse du point d'inflexion de $2x^3+3x^2-12x+1$`, prompt: r`Soit $f(x)=2x^3+3x^2-12x+1$. Quelle est l'abscisse du point d'inflexion de la courbe de $f$ ?`, type: "numeric", answer: { type: "numeric", value: -0.5 }, difficulty: 2 },
    { title: r`Abscisse du point d'inflexion de $x^3-6x^2+9x+2$`, prompt: r`Soit $f(x)=x^3-6x^2+9x+2$. L'abscisse du point d'inflexion de la courbe de $f$ est :`, type: "qcm", options: [r`$x=-2$`, r`$x=0$`, r`$x=1$`, r`$x=2$`], answer: { type: "qcm", correct: [3] }, difficulty: 2 },
    { title: r`Inflexion de $2x^3-6x^2+5x-3$ en $1$`, prompt: r`Soit $f(x)=2x^3-6x^2+5x-3$. La courbe de $f$ admet-elle un point d'inflexion d'abscisse $1$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 2 },
    { title: r`Faux amis $\frac1x$ et $x^4$`, prompt: r`Cocher les affirmations vraies sur $f''$ et les points d'inflexion.`, type: "multi", options: [r`pour $f(x)=\frac1x$ sur $\mathbb{R}^*$, on a $f''(x)=\frac{2}{x^3}$`, r`pour $f(x)=\frac1x$ sur $\mathbb{R}^*$, la courbe n'admet aucun point d'inflexion`, r`pour $f(x)=x^4$, $f''(x)=12x^2$ ne change pas de signe en $0$`, r`pour $f(x)=x^4$, la courbe admet un point d'inflexion en $0$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 3 },
    { title: r`Point d'inflexion de $x^3-3x+1$`, prompt: r`Soit $f(x)=x^3-3x+1$. Le point d'inflexion de la courbe de $f$ a pour coordonnées :`, type: "qcm", options: [r`$(0;1)$`, r`$(1;-1)$`, r`$(0;0)$`, r`$(1;1)$`], answer: { type: "qcm", correct: [0] }, difficulty: 3 },
    { title: r`Ordonnée du point d'inflexion de $x^3-6x^2+9x+2$`, prompt: r`Soit $f(x)=x^3-6x^2+9x+2$. Quelle est l'ordonnée du point d'inflexion de la courbe de $f$ ?`, type: "numeric", answer: { type: "numeric", value: 4 }, difficulty: 3 },
    { title: r`Tangente au point d'inflexion de $x^3-3x+1$`, prompt: r`Soit $f(x)=x^3-3x+1$. La tangente à la courbe de $f$ en son point d'inflexion a pour équation :`, type: "qcm", options: [r`$y=3x+1$`, r`$y=-3x+1$`, r`$y=-3x-1$`, r`$y=x+1$`], answer: { type: "qcm", correct: [1] }, difficulty: 3 },
    { title: r`Inflexion de $\frac1x$ en $1$`, prompt: r`Soit $f(x)=\frac1x$ sur $\mathbb{R}^*$. La courbe de $f$ admet-elle un point d'inflexion d'abscisse $1$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["non"] }, difficulty: 4 },
    { title: r`Cubiques et points d'inflexion`, prompt: r`Cocher les affirmations vraies sur $f(x)=2x^3+3x^2-12x+1$ et les cubiques.`, type: "multi", options: [r`pour $f(x)=2x^3+3x^2-12x+1$, le point d'inflexion a pour abscisse $-\frac12$`, r`pour $f(x)=2x^3+3x^2-12x+1$, le point d'inflexion a pour ordonnée $\frac{15}{2}$`, r`pour $f(x)=x^3-3x+1$, le point d'inflexion a pour abscisse $1$`, r`toute cubique $ax^3+bx^2+cx+d$ avec $a\neq0$ admet exactement un point d'inflexion`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 4 },
    { title: r`Ordonnée du point d'inflexion de $-x^3+3x^2+1$`, prompt: r`Soit $f(x)=-x^3+3x^2+1$. Quelle est l'ordonnée du point d'inflexion de la courbe de $f$ ?`, type: "numeric", answer: { type: "numeric", value: 3 }, difficulty: 4 },
    { title: r`Ordonnée du point d'inflexion de $2x^3-6x^2+5x-3$`, prompt: r`Soit $f(x)=2x^3-6x^2+5x-3$. Quelle est l'ordonnée du point d'inflexion de la courbe de $f$ ?`, type: "numeric", answer: { type: "numeric", value: -2 }, difficulty: 4 },
    { title: r`Abscisse du point d'inflexion d'une cubique`, prompt: r`Soit $f(x)=ax^3+bx^2+cx+d$ avec $a\neq0$. L'abscisse du point d'inflexion de la courbe de $f$ est :`, type: "qcm", options: [r`$\frac{b}{3a}$`, r`$-\frac{b}{a}$`, r`$-\frac{b}{3a}$`, r`$-\frac{3b}{a}$`], answer: { type: "qcm", correct: [2] }, difficulty: 5 },
    { title: r`Changement de signe de $f''$ pour $x^4$`, prompt: r`Soit $f(x)=x^4$. La dérivée seconde $f''$ s'annule-t-elle en changeant de signe en $0$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["non"] }, difficulty: 5 },
    { title: r`Bilan sur trois cubiques`, prompt: r`Cocher les affirmations vraies sur $f(x)=x^3-6x^2+9x+2$ et les cubiques.`, type: "multi", options: [r`pour $f(x)=x^3-6x^2+9x+2$, le point d'inflexion a pour abscisse $2$`, r`pour $f(x)=x^3-6x^2+9x+2$, le point d'inflexion a pour ordonnée $2$`, r`pour $f(x)=2x^3-6x^2+5x-3$, le point d'inflexion a pour ordonnée $-2$`, r`pour $f(x)=-x^3+3x^2+1$, le point d'inflexion a pour ordonnée $3$`], answer: { type: "multi", correct: [0, 2, 3] }, difficulty: 6 },
    { title: r`Tangente au point d'inflexion de $2x^3-6x^2+5x-3$`, prompt: r`Soit $f(x)=2x^3-6x^2+5x-3$. Quelle est la valeur en $x=2$ de la tangente à la courbe de $f$ en son point d'inflexion ?`, type: "numeric", answer: { type: "numeric", value: -3 }, difficulty: 6 },
  ],
  "tle-derivation-convexite-p6-s0": [
    { title: r`Position de la courbe d'une fonction convexe`, prompt: r`Soit $f$ une fonction convexe et deux fois dérivable sur un intervalle $I$, et $a\in I$. Quelle inégalité traduit la position de la courbe de $f$ par rapport à sa tangente au point d'abscisse $a$ ?`, type: "qcm", options: [r`$f(x)\ge f(a)+f'(a)(x-a)$ pour tout $x\in I$`, r`$f(x)\le f(a)+f'(a)(x-a)$ pour tout $x\in I$`, r`$f(x)\ge f'(a)(x-a)$ pour tout $x\in I$`, r`$f(x)\le f'(a)(x-a)$ pour tout $x\in I$`], answer: { type: "qcm", correct: [0] }, difficulty: 1 },
    { title: r`Minorer un trinôme du second degré`, prompt: r`Quelle est la valeur du minimum sur $\mathbb{R}$ de la fonction $h(x)=x^2-4x+5$ ?`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 1 },
    { title: r`Tangentes et convexité`, prompt: r`Vrai ou faux : pour une fonction convexe sur un intervalle $I$, la courbe est toujours située au-dessus de chacune de ses tangentes. Répondre par « vrai » ou « faux ».`, type: "short", answer: { type: "short", accepted: ["vrai", "oui"] }, difficulty: 1 },
    { title: r`Reconnaître des fonctions convexes`, prompt: r`Lesquelles des fonctions suivantes sont convexes sur $\mathbb{R}$ ?`, type: "multi", options: [r`$x\mapsto x^2$`, r`$x\mapsto e^x$`, r`$x\mapsto -x^2$`, r`$x\mapsto \lvert x\rvert$`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 1 },
    { title: r`Équation d'une tangente à une parabole`, prompt: r`Donner l'équation de la tangente à la courbe de $f(x)=x^2$ au point d'abscisse $2$.`, type: "expression", answer: { type: "expression", expected: "4*x-4", variable: "x" }, difficulty: 2 },
    { title: r`Choisir la bonne tangente pour l'exponentielle`, prompt: r`La fonction exponentielle est convexe sur $\mathbb{R}$. Pour montrer que $e^x\ge e^2(x-1)$ pour tout réel $x$, quelle tangente utilise-t-on ?`, type: "qcm", options: [r`La tangente en $0$ : $y=x+1$`, r`La tangente en $1$ : $y=ex$`, r`La tangente en $2$ : $y=e^2x-e^2$`, r`La tangente en $-1$ : $y=e^{-1}x+2e^{-1}$`], answer: { type: "qcm", correct: [2] }, difficulty: 2 },
    { title: r`Étudier la différence $e^x-x$`, prompt: r`Quelle est la valeur du minimum sur $\mathbb{R}$ de la fonction $h(x)=e^x-x$ ?`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 2 },
    { title: r`Méthode de l'étude de la différence`, prompt: r`Vrai ou faux : pour montrer que $f(x)\ge g(x)$ sur un intervalle $I$, on peut étudier les variations de $h=f-g$ et montrer que le minimum de $h$ sur $I$ est positif ou nul. Répondre par « vrai » ou « faux ».`, type: "short", answer: { type: "short", accepted: ["vrai", "oui"] }, difficulty: 2 },
    { title: r`Propriétés des tangentes et de la convexité`, prompt: r`Soit $f$ une fonction deux fois dérivable sur un intervalle $I$. Lesquelles des affirmations suivantes sont vraies ?`, type: "multi", options: [r`Si $f$ est convexe sur $I$, alors $f(x)\ge f(a)+f'(a)(x-a)$ pour tous $a,x\in I$.`, r`Si $f$ est concave sur $I$, alors $f(x)\le f(a)+f'(a)(x-a)$ pour tous $a,x\in I$.`, r`Si $f''\ge 0$ sur $I$, alors $f$ est convexe sur $I$.`, r`Si $f$ est convexe sur $I$, alors $f''<0$ sur $I$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 3 },
    { title: r`Tangente à la courbe d'une fonction cube`, prompt: r`Donner l'équation de la tangente à la courbe de $f(x)=x^3$ au point d'abscisse $1$.`, type: "expression", answer: { type: "expression", expected: "3*x-2", variable: "x" }, difficulty: 3 },
    { title: r`Inégalité obtenue avec la tangente en $e$`, prompt: r`La fonction $\ln$ est concave sur $]0\,;\,+\infty[$. Quelle inégalité obtient-on pour tout $x>0$ en utilisant la tangente à sa courbe au point d'abscisse $e$ ?`, type: "qcm", options: [r`$\ln x\le \frac{x}{e}$ pour tout $x>0$`, r`$\ln x\ge \frac{x}{e}$ pour tout $x>0$`, r`$\ln x\le x-e$ pour tout $x>0$`, r`$\ln x\ge x-e$ pour tout $x>0$`], answer: { type: "qcm", correct: [0] }, difficulty: 3 },
    { title: r`Minimum de $x-\ln x$`, prompt: r`Quelle est la valeur du minimum sur $]0\,;\,+\infty[$ de la fonction $h(x)=x-\ln x$ ?`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 3 },
    { title: r`Position d'une courbe concave`, prompt: r`Vrai ou faux : si $f$ est concave sur un intervalle $I$, alors sa courbe est située au-dessus de toutes ses tangentes. Répondre par « vrai » ou « faux ».`, type: "short", answer: { type: "short", accepted: ["faux", "non"] }, difficulty: 4 },
    { title: r`Inégalités classiques pour tout réel`, prompt: r`Lesquelles des inégalités suivantes sont vraies pour tout réel $x$ (ou pour tout $x$ indiqué) ?`, type: "multi", options: [r`$x^2+1\ge 2x$ pour tout réel $x$`, r`$\sqrt{x}\le \frac{x+1}{2}$ pour tout $x\ge 0$`, r`$\frac{1}{x}\ge 2-x$ pour tout $x>0$`, r`$e^x\le 1+x$ pour tout réel $x$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 4 },
    { title: r`Minimum d'un polynôme de degré trois`, prompt: r`Quelle est la valeur du minimum sur $[0\,;\,+\infty[$ de la fonction $h(x)=x^3-3x+2$ ?`, type: "numeric", answer: { type: "numeric", value: 0 }, difficulty: 4 },
    { title: r`Reconnaître une inégalité de tangente`, prompt: r`Dans quelle situation peut-on conclure directement que $f(x)\ge g(x)$ pour tout $x\in I$, sans étudier de fonction supplémentaire ?`, type: "qcm", options: [r`Lorsque $f$ est concave sur $I$ et que $g$ est l'équation d'une tangente à la courbe de $f$.`, r`Lorsque $f(a)\ge g(a)$ en un seul point $a$ de $I$.`, r`Lorsque $f$ est croissante sur $I$ et $g$ décroissante sur $I$.`, r`Lorsque $f$ est convexe sur $I$ et que $g$ est l'équation de la tangente à la courbe de $f$ en un point $a$ de $I$.`], answer: { type: "qcm", correct: [3] }, difficulty: 4 },
    { title: r`Un seul point ne suffit pas`, prompt: r`Vrai ou faux : pour montrer que $f(x)\ge g(x)$ sur un intervalle $I$, il suffit de vérifier cette inégalité en un seul point de $I$. Répondre par « vrai » ou « faux ».`, type: "short", answer: { type: "short", accepted: ["faux", "non"] }, difficulty: 5 },
    { title: r`Justification de $\ln x\le x-1$`, prompt: r`On veut montrer que pour tout $x>0$, $\ln x\le x-1$. Lesquelles des affirmations suivantes sont vraies ?`, type: "multi", options: [r`La fonction $\ln$ est concave sur $]0\,;\,+\infty[$.`, r`La tangente à la courbe de $\ln$ en $1$ a pour équation $y=x-1$.`, r`L'inégalité $\ln x\le x-1$ se déduit de la position de la courbe de $\ln$ sous ses tangentes.`, r`L'égalité $\ln x=x-1$ est vérifiée pour tout $x>0$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 5 },
    { title: r`Plus petite valeur d'un paramètre`, prompt: r`Quelle est la plus petite valeur du réel $m$ pour que l'inégalité $x^2-2x+m\ge 0$ soit vraie pour tout réel $x$ ?`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 6 },
    { title: r`Étudier l'écart à la tangente`, prompt: r`Soit $f$ convexe sur un intervalle $I$ et $a\in I$. On pose $h(x)=f(x)-f(a)-f'(a)(x-a)$. Que peut-on affirmer ?`, type: "qcm", options: [r`$h(x)\le 0$ pour tout $x\in I$.`, r`$h(a)=0$, $h'(a)=0$ et $h(x)\ge 0$ pour tout $x\in I$.`, r`$h$ est strictement décroissante sur $I$.`, r`$h(a)=1$ et $h'(a)=1$.`], answer: { type: "qcm", correct: [1] }, difficulty: 6 },
  ],
  "tle-derivation-convexite-p6-s1": [
    { title: r`Cas d'égalité de l'inégalité exponentielle`, prompt: r`Quel est l'unique réel $x$ tel que $e^x=1+x$ ?`, type: "numeric", answer: { type: "numeric", value: 0 }, difficulty: 1 },
    { title: r`Inégalité vraie pour tout réel`, prompt: r`Pour tout réel $x$, laquelle des inégalités suivantes est vraie ?`, type: "qcm", options: [r`$e^x\le 1+x$ pour tout réel $x$`, r`$e^x\ge 1+x$ pour tout réel $x$`, r`$e^x\ge 1-x$ pour tout réel $x$`, r`$e^x\le 1-x$ pour tout réel $x$`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Énoncé de l'inégalité exponentielle`, prompt: r`Vrai ou faux : pour tout réel $x$, on a $e^x\ge 1+x$. Répondre par « vrai » ou « faux ».`, type: "short", answer: { type: "short", accepted: ["vrai", "oui"] }, difficulty: 1 },
    { title: r`Reconnaître des inégalités vraies pour tout réel`, prompt: r`Lesquelles des inégalités suivantes sont vraies pour tout réel $x$ ?`, type: "multi", options: [r`$e^x\ge 1+x$ pour tout réel $x$`, r`$e^x\ge 1-x$ pour tout réel $x$`, r`$e^{-x}\ge 1-x$ pour tout réel $x$`, r`$e^x\ge x$ pour tout réel $x$`], answer: { type: "multi", correct: [0, 2, 3] }, difficulty: 1 },
    { title: r`Minimum de $e^x-1-x$`, prompt: r`Quelle est la valeur du minimum sur $\mathbb{R}$ de la fonction $h(x)=e^x-1-x$ ?`, type: "numeric", answer: { type: "numeric", value: 0 }, difficulty: 2 },
    { title: r`Localiser l'égalité`, prompt: r`L'égalité $e^x=1+x$ a lieu :`, type: "qcm", options: [r`pour tout réel $x$`, r`seulement pour $x=0$ et $x=1$`, r`seulement pour $x=0$`, r`pour aucun réel $x$`], answer: { type: "qcm", correct: [2] }, difficulty: 2 },
    { title: r`Minimum de $e^x-x$`, prompt: r`Quelle est la valeur du minimum sur $\mathbb{R}$ de la fonction $h(x)=e^x-x$ ?`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 2 },
    { title: r`Monotonie de la différence`, prompt: r`Vrai ou faux : la fonction $h(x)=e^x-1-x$ est croissante sur $\mathbb{R}$. Répondre par « vrai » ou « faux ».`, type: "short", answer: { type: "short", accepted: ["faux", "non"] }, difficulty: 2 },
    { title: r`Égalité et inégalité stricte`, prompt: r`Lesquelles des affirmations suivantes sont vraies ?`, type: "multi", options: [r`$e^x\ge 1+x$ pour tout réel $x$.`, r`L'égalité $e^x=1+x$ équivaut à $x=0$.`, r`Pour tout réel $x\ne 0$, on a $e^x>1+x$.`, r`Il existe un réel $x$ tel que $e^x<1+x$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 3 },
    { title: r`Dérivée seconde de $h$`, prompt: r`On pose $h(x)=e^x-1-x$. Que vaut $h''(0)$ ?`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 3 },
    { title: r`Signe de $e^x-x$`, prompt: r`Pour tout réel $x$, on a :`, type: "qcm", options: [r`$e^x-x\ge 1$`, r`$e^x-x\le 1$`, r`$e^x-x=0$`, r`$e^x-x$ strictement négatif`], answer: { type: "qcm", correct: [0] }, difficulty: 3 },
    { title: r`Tester l'inégalité avec $1-x$`, prompt: r`Vrai ou faux : pour tout réel $x$, on a $e^x\ge 1-x$. Répondre par « vrai » ou « faux ».`, type: "short", answer: { type: "short", accepted: ["faux", "non"] }, difficulty: 3 },
    { title: r`Étapes de la démonstration par étude de fonction`, prompt: r`Dans la démonstration de $e^x\ge 1+x$ par l'étude de $h(x)=e^x-1-x$, lesquelles des affirmations suivantes sont vraies ?`, type: "multi", options: [r`$h'(x)=e^x-1$ pour tout réel $x$.`, r`$h'(x)<0$ pour tout $x<0$.`, r`$h$ admet un minimum en $x=0$.`, r`$h(0)=1$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 4 },
    { title: r`Intervalle de croissance de $h$`, prompt: r`Soit $h(x)=e^x-1-x$. Quelle est la plus petite valeur $a$ telle que $h$ soit croissante sur $[a\,;\,+\infty[$ ?`, type: "numeric", answer: { type: "numeric", value: 0 }, difficulty: 4 },
    { title: r`Minorer $e^{0{,}5}$`, prompt: r`En utilisant l'inégalité $e^x\ge 1+x$ avec $x=0{,}5$, quel minorant obtient-on pour $e^{0{,}5}$ ?`, type: "numeric", answer: { type: "numeric", value: 1.5 }, difficulty: 4 },
    { title: r`Changement de variable $t=-x$`, prompt: r`On sait que $e^t\ge 1+t$ pour tout réel $t$. En posant $t=-x$, quelle inégalité obtient-on pour tout réel $x$ ?`, type: "qcm", options: [r`$e^{-x}\le 1-x$ pour tout réel $x$`, r`$e^{x}\ge 1-x$ pour tout réel $x$`, r`$e^{-x}\ge 1+x$ pour tout réel $x$`, r`$e^{-x}\ge 1-x$ pour tout réel $x$`], answer: { type: "qcm", correct: [3] }, difficulty: 4 },
    { title: r`Inégalité stricte renversée`, prompt: r`Vrai ou faux : il existe un réel $x$ tel que $e^x<1+x$. Répondre par « vrai » ou « faux ».`, type: "short", answer: { type: "short", accepted: ["faux", "non"] }, difficulty: 5 },
    { title: r`Inégalités obtenues par substitution`, prompt: r`Lesquelles des inégalités suivantes sont vraies pour tout réel $x$ ?`, type: "multi", options: [r`$e^x\ge 1+x$ pour tout réel $x$`, r`$e^x\ge 1+x+\frac{x^2}{2}$ pour tout réel $x$`, r`$e^{-x}\ge 1-x$ pour tout réel $x$`, r`$e^{2x}\ge 1+2x$ pour tout réel $x$`], answer: { type: "multi", correct: [0, 2, 3] }, difficulty: 5 },
    { title: r`Intersection unique avec une droite`, prompt: r`Quelle est la valeur du réel $m$ pour laquelle la courbe de $f(x)=e^x$ et la droite d'équation $y=x+m$ ont un unique point d'intersection ?`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 6 },
    { title: r`Méthode de démonstration correcte`, prompt: r`Pour démontrer que $e^x\ge 1+x$ pour tout réel $x$, laquelle des méthodes suivantes est correcte ?`, type: "qcm", options: [r`Étudier $h(x)=e^x-1-x$ et montrer que $h$ atteint en $0$ son minimum, égal à $0$.`, r`Dire que $e^x\ge 1$ et que $1\ge 1+x$ pour tout réel $x$.`, r`Étudier $h(x)=e^x-1-x$ et montrer que $h$ est croissante sur $\mathbb{R}$.`, r`Multiplier l'inégalité $e^x\ge 1+x$ par $e^{-x}$ sans discussion.`], answer: { type: "qcm", correct: [0] }, difficulty: 6 },
  ],
  "tle-derivation-convexite-p6-s2": [
    { title: r`Cas d'égalité pour le logarithme`, prompt: r`Quel est l'unique réel $x>0$ tel que $\ln x=x-1$ ?`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 1 },
    { title: r`Inégalité vraie pour tout $x>0$`, prompt: r`Pour tout réel $x>0$, quelle inégalité est vraie ?`, type: "qcm", options: [r`$\ln x\le x-1$ pour tout $x>0$`, r`$\ln x\ge x-1$ pour tout $x>0$`, r`$\ln x\le 1-x$ pour tout $x>0$`, r`$\ln x\ge x$ pour tout $x>0$`], answer: { type: "qcm", correct: [0] }, difficulty: 1 },
    { title: r`Énoncé de l'inégalité du logarithme`, prompt: r`Vrai ou faux : pour tout réel $x>0$, on a $\ln x\le x-1$. Répondre par « vrai » ou « faux ».`, type: "short", answer: { type: "short", accepted: ["vrai", "oui"] }, difficulty: 1 },
    { title: r`Inégalités vraies pour tout $x>0$`, prompt: r`Lesquelles des inégalités suivantes sont vraies pour tout $x>0$ ?`, type: "multi", options: [r`$\ln x\le x-1$ pour tout $x>0$`, r`$\ln x<x$ pour tout $x>0$`, r`$\ln x\le \frac{x}{e}$ pour tout $x>0$`, r`$\ln x\ge x-1$ pour tout $x>0$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 1 },
    { title: r`Minimum de $x-1-\ln x$`, prompt: r`Quelle est la valeur du minimum sur $]0\,;\,+\infty[$ de la fonction $h(x)=x-1-\ln x$ ?`, type: "numeric", answer: { type: "numeric", value: 0 }, difficulty: 2 },
    { title: r`Inégalité avec le changement de variable $x=1+t$`, prompt: r`En remplaçant $x$ par $1+t$ dans l'inégalité $\ln x\le x-1$, quelle inégalité obtient-on ?`, type: "qcm", options: [r`$\ln(1+t)\ge t$ pour tout $t>-1$`, r`$\ln(1+t)\le t$ pour tout $t>-1$`, r`$\ln(1+t)\le t-1$ pour tout $t>-1$`, r`$\ln(1+t)\ge t+1$ pour tout $t>-1$`], answer: { type: "qcm", correct: [1] }, difficulty: 2 },
    { title: r`Majorer $\ln 2$`, prompt: r`En utilisant l'inégalité $\ln x\le x-1$, quel majorant obtient-on pour $\ln 2$ ?`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 2 },
    { title: r`Égalité pour tout $x>0$`, prompt: r`Vrai ou faux : l'égalité $\ln x=x-1$ a lieu pour tout réel $x>0$. Répondre par « vrai » ou « faux ».`, type: "short", answer: { type: "short", accepted: ["faux", "non"] }, difficulty: 2 },
    { title: r`Affirmations vraies sur le logarithme`, prompt: r`Lesquelles des affirmations suivantes sont vraies ?`, type: "multi", options: [r`Pour tout $t>-1$, $\ln(1+t)\le t$.`, r`$\ln 1{,}1\le 0{,}1$.`, r`Pour tout $x>0$, $\ln x-x\le -1$.`, r`$\ln 2\ge 1$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 3 },
    { title: r`Dérivée de la différence en $1$`, prompt: r`On pose $h(x)=x-1-\ln x$ pour $x>0$. Que vaut $h'(1)$ ?`, type: "numeric", answer: { type: "numeric", value: 0 }, difficulty: 3 },
    { title: r`Maximum de $\ln x-x$`, prompt: r`Quelle est la valeur du maximum sur $]0\,;\,+\infty[$ de la fonction $f(x)=\ln x-x$ ?`, type: "qcm", options: [r`$0$`, r`$-1$`, r`$1$`, r`$-\infty$`], answer: { type: "qcm", correct: [1] }, difficulty: 3 },
    { title: r`Inégalité stricte impossible`, prompt: r`Vrai ou faux : il existe un réel $x>0$ tel que $\ln x>x-1$. Répondre par « vrai » ou « faux ».`, type: "short", answer: { type: "short", accepted: ["faux", "non"] }, difficulty: 3 },
    { title: r`Conséquences pour tout $x>0$`, prompt: r`Lesquelles des inégalités suivantes sont vraies pour tout $x>0$ ?`, type: "multi", options: [r`$\ln x\le x-1$`, r`$\ln x<x$`, r`$\ln\frac{1}{x}\le \frac{1}{x}-1$`, r`$\ln x\ge x-1$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 4 },
    { title: r`Point où le minimum est atteint`, prompt: r`Pour quelle valeur de $x>0$ la fonction $h(x)=x-1-\ln x$ atteint-elle son minimum ?`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 4 },
    { title: r`Majorer $\ln 0{,}8$`, prompt: r`En utilisant l'inégalité $\ln(1+t)\le t$, quel majorant obtient-on pour $\ln 0{,}8$ ?`, type: "numeric", answer: { type: "numeric", value: -0.2 }, difficulty: 4 },
    { title: r`Méthode correcte pour $\ln x\le x-1$`, prompt: r`Pour montrer que $\ln x\le x-1$ pour tout $x>0$, laquelle des démarches suivantes est correcte ?`, type: "qcm", options: [r`Dire que $\ln x\le x$ pour tout $x>0$ et en déduire $\ln x\le x-1$.`, r`Utiliser la convexité de $\ln$ : sa courbe est au-dessus de ses tangentes.`, r`Étudier $f(x)=x-1-\ln x$ et montrer que $f$ est croissante sur $]0\,;\,+\infty[$.`, r`Étudier $f(x)=x-1-\ln x$ et montrer que $f$ atteint en $1$ son minimum, égal à $0$.`], answer: { type: "qcm", correct: [3] }, difficulty: 4 },
    { title: r`Sens de l'inégalité avec $t$`, prompt: r`Vrai ou faux : pour tout réel $t>-1$, on a $\ln(1+t)\ge t$. Répondre par « vrai » ou « faux ».`, type: "short", answer: { type: "short", accepted: ["faux", "non"] }, difficulty: 5 },
    { title: r`Synthèse sur l'inégalité du logarithme`, prompt: r`Lesquelles des affirmations suivantes sont vraies ?`, type: "multi", options: [r`Pour tout $x>0$, $\ln x\le x-1$.`, r`L'égalité $\ln x=x-1$ a lieu si et seulement si $x=1$.`, r`Pour tout $t>-1$, $\ln(1+t)\le t$.`, r`La fonction $\ln$ est convexe sur $]0\,;\,+\infty[$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 5 },
    { title: r`Majorer $\ln\left(1+\frac14\right)$`, prompt: r`En posant $t=\frac{1}{4}$ dans l'inégalité $\ln(1+t)\le t$, quel majorant obtient-on pour $\ln\left(1+\frac{1}{4}\right)$ ?`, type: "numeric", answer: { type: "numeric", value: 0.25 }, difficulty: 6 },
    { title: r`Reconnaître la bonne propriété de $\ln$`, prompt: r`Soit $f(x)=\ln x$ pour $x>0$. Laquelle des affirmations suivantes est vraie ?`, type: "qcm", options: [r`$f$ est convexe sur $]0\,;\,+\infty[$.`, r`Pour tout $x>0$, $\ln x\ge x-1$.`, r`La tangente en $1$ a pour équation $y=x-1$ et la courbe est en dessous, donc $\ln x\le x-1$ pour tout $x>0$.`, r`L'équation $\ln x=x-1$ admet deux solutions dans $]0\,;\,+\infty[$.`], answer: { type: "qcm", correct: [2] }, difficulty: 6 },
  ],
  "tle-derivation-convexite-p6-s3": [
    { title: r`Cas d'égalité pour la borne inférieure`, prompt: r`Quel est l'unique réel $x>0$ tel que $\ln x=1-\frac{1}{x}$ ?`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 1 },
    { title: r`Inégalité vraie pour tout $x>0$`, prompt: r`Pour tout réel $x>0$, quelle inégalité est vraie ?`, type: "qcm", options: [r`$\ln x\ge 1-\frac{1}{x}$ pour tout $x>0$`, r`$\ln x\le 1-\frac{1}{x}$ pour tout $x>0$`, r`$\ln x\ge 1+\frac{1}{x}$ pour tout $x>0$`, r`$\ln x\le \frac{1}{x}-1$ pour tout $x>0$`], answer: { type: "qcm", correct: [0] }, difficulty: 1 },
    { title: r`Énoncé de l'inégalité avec $\frac{1}{x}$`, prompt: r`Vrai ou faux : pour tout réel $x>0$, on a $\ln x\ge 1-\frac{1}{x}$. Répondre par « vrai » ou « faux ».`, type: "short", answer: { type: "short", accepted: ["vrai", "oui"] }, difficulty: 1 },
    { title: r`Inégalités vraies pour tout $x>0$`, prompt: r`Lesquelles des inégalités suivantes sont vraies pour tout $x>0$ ?`, type: "multi", options: [r`$\ln x\ge 1-\frac{1}{x}$ pour tout $x>0$`, r`$\ln x\le x-1$ pour tout $x>0$`, r`$1-\frac{1}{x}\le x-1$ pour tout $x>0$`, r`$\ln x\le 1-\frac{1}{x}$ pour tout $x>0$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 1 },
    { title: r`Minimum de $\ln x-1+\frac{1}{x}$`, prompt: r`Quelle est la valeur du minimum sur $]0\,;\,+\infty[$ de la fonction $h(x)=\ln x-1+\frac{1}{x}$ ?`, type: "numeric", answer: { type: "numeric", value: 0 }, difficulty: 2 },
    { title: r`Changement de variable $x\mapsto\frac{1}{x}$`, prompt: r`En appliquant l'inégalité $\ln x\le x-1$ à $\frac{1}{x}$ avec $x>0$, quelle inégalité obtient-on ?`, type: "qcm", options: [r`$\ln x\le 1-\frac{1}{x}$ pour tout $x>0$`, r`$\ln x\ge 1-\frac{1}{x}$ pour tout $x>0$`, r`$\ln x\ge \frac{1}{x}-1$ pour tout $x>0$`, r`$\ln x\le \frac{1}{x}-1$ pour tout $x>0$`], answer: { type: "qcm", correct: [1] }, difficulty: 2 },
    { title: r`Maximum de $1-\frac{1}{x}-\ln x$`, prompt: r`Quelle est la valeur du maximum sur $]0\,;\,+\infty[$ de la fonction $f(x)=1-\frac{1}{x}-\ln x$ ?`, type: "numeric", answer: { type: "numeric", value: 0 }, difficulty: 2 },
    { title: r`Égalité pour tout $x>0$`, prompt: r`Vrai ou faux : l'égalité $\ln x=1-\frac{1}{x}$ a lieu pour tout réel $x>0$. Répondre par « vrai » ou « faux ».`, type: "short", answer: { type: "short", accepted: ["faux", "non"] }, difficulty: 2 },
    { title: r`Affirmations vraies sur l'encadrement`, prompt: r`Lesquelles des affirmations suivantes sont vraies ?`, type: "multi", options: [r`Pour tout $x>0$, $\ln x\ge 1-\frac{1}{x}$.`, r`L'égalité $\ln x=1-\frac{1}{x}$ a lieu si et seulement si $x=1$.`, r`Pour tout $x>0$, $1-\frac{1}{x}\le \ln x\le x-1$.`, r`La fonction $x\mapsto \ln x-1+\frac{1}{x}$ est décroissante sur $]0\,;\,+\infty[$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 3 },
    { title: r`Minorer $\ln 2$`, prompt: r`En utilisant l'inégalité $\ln x\ge 1-\frac{1}{x}$, quel minorant obtient-on pour $\ln 2$ ?`, type: "numeric", answer: { type: "numeric", value: 0.5 }, difficulty: 3 },
    { title: r`Minimum de $\ln x+\frac{1}{x}$`, prompt: r`Quelle est la valeur du minimum sur $]0\,;\,+\infty[$ de la fonction $h(x)=\ln x+\frac{1}{x}$ ?`, type: "qcm", options: [r`$0$`, r`$-1$`, r`$1$`, r`$e$`], answer: { type: "qcm", correct: [2] }, difficulty: 3 },
    { title: r`Sens contraire de l'inégalité`, prompt: r`Vrai ou faux : pour tout réel $x>0$, on a $\ln x\le 1-\frac{1}{x}$. Répondre par « vrai » ou « faux ».`, type: "short", answer: { type: "short", accepted: ["faux", "non"] }, difficulty: 3 },
    { title: r`Inégalités équivalentes pour tout $x>0$`, prompt: r`Lesquelles des inégalités suivantes sont vraies pour tout $x>0$ ?`, type: "multi", options: [r`Pour tout $x>0$, $\ln\frac{1}{x}\le \frac{1}{x}-1$.`, r`Pour tout $x>0$, $-\ln x\le \frac{1}{x}-1$.`, r`Pour tout $x>0$, $\ln x\ge 1-\frac{1}{x}$.`, r`Pour tout $x>0$, $\ln x\ge \frac{1}{x}-1$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 4 },
    { title: r`Point où le minimum est atteint`, prompt: r`Pour quelle valeur de $x>0$ la fonction $h(x)=\ln x-1+\frac{1}{x}$ atteint-elle son minimum ?`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 4 },
    { title: r`Minorer $\ln 4$`, prompt: r`En utilisant l'inégalité $\ln x\ge 1-\frac{1}{x}$, quel minorant obtient-on pour $\ln 4$ ?`, type: "numeric", answer: { type: "numeric", value: 0.75 }, difficulty: 4 },
    { title: r`Encadrement complet de $\ln x$`, prompt: r`Pour tout réel $x>0$, laquelle des doubles inégalités suivantes est vraie ?`, type: "qcm", options: [r`$x-1\le \ln x\le 1-\frac{1}{x}$ pour tout $x>0$`, r`$\ln x\le 1-\frac{1}{x}\le x-1$ pour tout $x>0$`, r`$1-\frac{1}{x}\le x-1\le \ln x$ pour tout $x>0$`, r`$1-\frac{1}{x}\le \ln x\le x-1$ pour tout $x>0$`], answer: { type: "qcm", correct: [3] }, difficulty: 4 },
    { title: r`Cas d'égalité de la borne inférieure`, prompt: r`Vrai ou faux : l'égalité $\ln x=1-\frac{1}{x}$ a lieu si et seulement si $x=1$. Répondre par « vrai » ou « faux ».`, type: "short", answer: { type: "short", accepted: ["vrai", "oui"] }, difficulty: 5 },
    { title: r`Synthèse sur les deux bornes`, prompt: r`Lesquelles des affirmations suivantes sont vraies ?`, type: "multi", options: [r`Pour tout $x>0$, $\ln x\ge 1-\frac{1}{x}$.`, r`L'égalité $\ln x=1-\frac{1}{x}$ équivaut à $x=1$.`, r`Pour tout $x>0$, $1-\frac{1}{x}\le x-1$.`, r`Pour tout $x>0$, $\ln x\ge \frac{1}{x}-1$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 5 },
    { title: r`Largeur d'un encadrement de $\ln 2$`, prompt: r`En utilisant l'encadrement $1-\frac{1}{x}\le \ln x\le x-1$ pour $x=2$, quelle est la largeur de l'encadrement obtenu pour $\ln 2$ ?`, type: "numeric", answer: { type: "numeric", value: 0.5 }, difficulty: 6 },
    { title: r`Reconnaître la borne inférieure`, prompt: r`Laquelle des affirmations suivantes est vraie ?`, type: "qcm", options: [r`Pour tout $x>0$, $\ln x\le 1-\frac{1}{x}$.`, r`Pour tout $x>0$, $1-\frac{1}{x}\le \ln x$, avec égalité si et seulement si $x=1$.`, r`La fonction $\ln$ est convexe sur $]0\,;\,+\infty[$.`, r`L'équation $\ln x=1-\frac{1}{x}$ admet deux solutions dans $]0\,;\,+\infty[$.`], answer: { type: "qcm", correct: [1] }, difficulty: 6 },
  ],
  "tle-derivation-convexite-p6-s4": [
    { title: r`Cas d'égalité de l'inégalité exponentielle`, prompt: r`Quel est l'unique réel $x<1$ tel que $e^x=\frac{1}{1-x}$ ?`, type: "numeric", answer: { type: "numeric", value: 0 }, difficulty: 1 },
    { title: r`Inégalité vraie pour tout $x<1$`, prompt: r`Pour tout réel $x<1$, quelle inégalité est vraie ?`, type: "qcm", options: [r`$e^x\ge \frac{1}{1-x}$ pour tout $x<1$`, r`$e^x\le \frac{1}{1-x}$ pour tout $x<1$`, r`$e^x\le 1-x$ pour tout $x<1$`, r`$e^x\le 1+x$ pour tout $x<1$`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Énoncé de l'inégalité avec $\frac{1}{1-x}$`, prompt: r`Vrai ou faux : pour tout réel $x<1$, on a $e^x\le \frac{1}{1-x}$. Répondre par « vrai » ou « faux ».`, type: "short", answer: { type: "short", accepted: ["vrai", "oui"] }, difficulty: 1 },
    { title: r`Inégalités vraies pour tout $x<1$`, prompt: r`Lesquelles des inégalités suivantes sont vraies pour tout réel $x<1$ ?`, type: "multi", options: [r`$e^x\le \frac{1}{1-x}$ pour tout $x<1$`, r`$e^x\ge \frac{1}{1-x}$ pour tout $x<1$`, r`$\frac{1}{1-x}>0$ pour tout $x<1$`, r`$e^x\ge 1+x$ pour tout $x<1$`], answer: { type: "multi", correct: [0, 2, 3] }, difficulty: 1 },
    { title: r`Maximum de $(1-x)e^x$`, prompt: r`Quelle est la valeur du maximum sur $]-\infty\,;\,1[$ de la fonction $f(x)=(1-x)e^x$ ?`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 2 },
    { title: r`Inégalité d'origine`, prompt: r`Pour $x<1$, on veut démontrer $e^x\le \frac{1}{1-x}$. Quelle inégalité sur le logarithme permet d'y parvenir ?`, type: "qcm", options: [r`$\ln(1-x)\ge -x$ pour tout $x<1$`, r`$\ln(1-x)\le -x$ pour tout $x<1$`, r`$\ln(1+x)\le x$ pour tout $x>-1$`, r`$\ln(1-x)\ge x$ pour tout $x<1$`], answer: { type: "qcm", correct: [1] }, difficulty: 2 },
    { title: r`Majorer $e^{0{,}5}$`, prompt: r`En utilisant l'inégalité $e^x\le \frac{1}{1-x}$ avec $x=0{,}5$, quel majorant obtient-on pour $e^{0{,}5}$ ?`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 2 },
    { title: r`Égalité pour tout $x<1$`, prompt: r`Vrai ou faux : l'égalité $e^x=\frac{1}{1-x}$ a lieu pour tout réel $x<1$. Répondre par « vrai » ou « faux ».`, type: "short", answer: { type: "short", accepted: ["faux", "non"] }, difficulty: 2 },
    { title: r`Affirmations vraies pour $x<1$`, prompt: r`Lesquelles des affirmations suivantes sont vraies ?`, type: "multi", options: [r`Pour tout $x<1$, $\frac{1}{1-x}\ge 1+x$.`, r`Pour tout $x<1$, $e^x\le \frac{1}{1-x}$, avec égalité si et seulement si $x=0$.`, r`Pour tout $x<1$, $\ln(1-x)\le -x$.`, r`Pour tout $x<1$, $e^x\ge \frac{1}{1-x}$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 3 },
    { title: r`Dérivée en $0$ de la différence`, prompt: r`On pose $f(x)=\frac{1}{1-x}-e^x$ pour $x<1$. Que vaut $f'(0)$ ?`, type: "numeric", answer: { type: "numeric", value: 0 }, difficulty: 3 },
    { title: r`Point d'égalité`, prompt: r`Pour quel réel $x<1$ a-t-on $e^x=\frac{1}{1-x}$ ?`, type: "qcm", options: [r`$x=1$`, r`Aucun réel $x<1$`, r`$x=0$`, r`$x=-1$`], answer: { type: "qcm", correct: [2] }, difficulty: 3 },
    { title: r`Domaine de validité`, prompt: r`Vrai ou faux : l'inégalité $e^x\le \frac{1}{1-x}$ est vraie pour tout réel $x$. Répondre par « vrai » ou « faux ».`, type: "short", answer: { type: "short", accepted: ["faux", "non"] }, difficulty: 3 },
    { title: r`Étapes de la démonstration par le logarithme`, prompt: r`Pour démontrer que $e^x\le \frac{1}{1-x}$ pour tout $x<1$, lesquelles des affirmations suivantes sont vraies ?`, type: "multi", options: [r`Pour $x<1$, on a $1-x>0$.`, r`Pour $x<1$, on a $\ln(1-x)\le -x$.`, r`Pour $x<1$, on a $\ln\frac{1}{1-x}=-\ln(1-x)\ge x$.`, r`La fonction exponentielle est décroissante sur $\mathbb{R}$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 4 },
    { title: r`Majorer $e^{-1}$`, prompt: r`En utilisant l'inégalité $e^x\le \frac{1}{1-x}$ avec $x=-1$, quel majorant obtient-on pour $e^{-1}$ ?`, type: "numeric", answer: { type: "numeric", value: 0.5 }, difficulty: 4 },
    { title: r`Minimum de $\frac{1}{1-x}-e^x$`, prompt: r`Quelle est la valeur du minimum sur $]-\infty\,;\,1[$ de la fonction $f(x)=\frac{1}{1-x}-e^x$ ?`, type: "numeric", answer: { type: "numeric", value: 0 }, difficulty: 4 },
    { title: r`Démarche de démonstration`, prompt: r`Pour démontrer que $e^x\le \frac{1}{1-x}$ pour tout réel $x<1$, laquelle des démarches suivantes est correcte ?`, type: "qcm", options: [r`Appliquer $\ln$ aux deux membres, qui sont strictement positifs, puis utiliser $\ln(1-x)\le -x$.`, r`Appliquer $\ln$ aux deux membres puis utiliser $\ln(1-x)\ge -x$.`, r`Utiliser la convexité de l'exponentielle et sa tangente en $0$.`, r`Multiplier les deux membres par $1-x$, qui est négatif, sans changer le sens de l'inégalité.`], answer: { type: "qcm", correct: [0] }, difficulty: 4 },
    { title: r`Équivalence par le logarithme`, prompt: r`Vrai ou faux : pour tout réel $x<1$, l'inégalité $e^x\le \frac{1}{1-x}$ équivaut à $\ln(1-x)\le -x$. Répondre par « vrai » ou « faux ».`, type: "short", answer: { type: "short", accepted: ["vrai", "oui"] }, difficulty: 5 },
    { title: r`Synthèse sur l'inégalité`, prompt: r`Lesquelles des affirmations suivantes sont vraies ?`, type: "multi", options: [r`Pour tout $x<1$, $e^x\le \frac{1}{1-x}$.`, r`Pour tout $x<1$, $e^x\ge \frac{1}{1-x}$.`, r`Pour tout $x<1$, $\ln(1-x)\le -x$.`, r`Pour tout $x<1$, $(1-x)e^x\le 1$.`], answer: { type: "multi", correct: [0, 2, 3] }, difficulty: 5 },
    { title: r`Plus petite constante majorante`, prompt: r`Quel est le plus petit réel $m$ tel que l'inégalité $e^x\le \frac{m}{1-x}$ soit vraie pour tout réel $x<1$ ?`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 6 },
    { title: r`Repérer l'affirmation fausse`, prompt: r`Laquelle des affirmations suivantes est fausse ?`, type: "qcm", options: [r`Pour tout $x<1$, $(1-x)e^x\le 1$.`, r`Pour tout $x<0$, $e^x<\frac{1}{1-x}$.`, r`Pour tout $x<1$, $\ln(1-x)\le -x$.`, r`Pour tout $x<1$, $e^x\ge \frac{1}{1-x}$.`], answer: { type: "qcm", correct: [3] }, difficulty: 6 },
  ],
  "tle-derivation-convexite-p6-s5": [
    { title: r`Cas d'égalité de l'inégalité quadratique`, prompt: r`Quel est l'unique réel $x\ge 0$ tel que $e^x=1+x+\frac{x^2}{2}$ ?`, type: "numeric", answer: { type: "numeric", value: 0 }, difficulty: 1 },
    { title: r`Inégalité vraie pour tout $x\ge 0$`, prompt: r`Pour tout réel $x\ge 0$, quelle inégalité est vraie ?`, type: "qcm", options: [r`$e^x\le 1+x+\frac{x^2}{2}$ pour tout $x\ge 0$`, r`$e^x\ge 1+x+\frac{x^2}{2}$ pour tout $x\ge 0$`, r`$e^x\le 1+x$ pour tout $x\ge 0$`, r`$e^x\ge 1+x+x^2$ pour tout $x\ge 0$`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Énoncé de l'inégalité quadratique`, prompt: r`Vrai ou faux : pour tout réel $x\ge 0$, on a $e^x\ge 1+x+\frac{x^2}{2}$. Répondre par « vrai » ou « faux ».`, type: "short", answer: { type: "short", accepted: ["vrai", "oui"] }, difficulty: 1 },
    { title: r`Inégalités vraies pour tout $x\ge 0$`, prompt: r`Lesquelles des inégalités suivantes sont vraies pour tout réel $x\ge 0$ ?`, type: "multi", options: [r`$e^x\ge 1+x+\frac{x^2}{2}$ pour tout $x\ge 0$`, r`$e^x\ge 1+x$ pour tout $x\ge 0$`, r`$e^x\ge 1$ pour tout $x\ge 0$`, r`$e^x\le 1+x+\frac{x^2}{2}$ pour tout $x\ge 0$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 1 },
    { title: r`Minorer $e^2$`, prompt: r`En utilisant l'inégalité $e^x\ge 1+x+\frac{x^2}{2}$ avec $x=2$, quel minorant obtient-on pour $e^2$ ?`, type: "numeric", answer: { type: "numeric", value: 5 }, difficulty: 2 },
    { title: r`Fonction à étudier`, prompt: r`Pour démontrer que $e^x\ge 1+x+\frac{x^2}{2}$ pour tout $x\ge 0$, quelle fonction $k$ étudie-t-on ?`, type: "qcm", options: [r`$k(x)=e^x-1-x$`, r`$k(x)=e^x-1-x-\frac{x^2}{2}$`, r`$k(x)=e^x-1+x+\frac{x^2}{2}$`, r`$k(x)=1+x+\frac{x^2}{2}-e^x$`], answer: { type: "qcm", correct: [1] }, difficulty: 2 },
    { title: r`Dérivée de $k$ en $0$`, prompt: r`On pose $k(x)=e^x-1-x-\frac{x^2}{2}$. Que vaut $k'(0)$ ?`, type: "numeric", answer: { type: "numeric", value: 0 }, difficulty: 2 },
    { title: r`Validité pour tout réel`, prompt: r`Vrai ou faux : l'inégalité $e^x\ge 1+x+\frac{x^2}{2}$ est vraie pour tout réel $x$. Répondre par « vrai » ou « faux ».`, type: "short", answer: { type: "short", accepted: ["faux", "non"] }, difficulty: 2 },
    { title: r`Affirmations vraies sur $k$`, prompt: r`On pose $k(x)=e^x-1-x-\frac{x^2}{2}$ pour $x\ge 0$. Lesquelles des affirmations suivantes sont vraies ?`, type: "multi", options: [r`$k'(x)=e^x-1+x$ pour tout $x\ge 0$.`, r`Pour tout $x\ge 0$, $k'(x)\ge 0$.`, r`$k$ est croissante sur $[0\,;\,+\infty[$.`, r`$k(0)=0$.`], answer: { type: "multi", correct: [1, 2, 3] }, difficulty: 3 },
    { title: r`Minorer $e$`, prompt: r`En utilisant l'inégalité $e^x\ge 1+x+\frac{x^2}{2}$ avec $x=1$, quel minorant obtient-on pour $e$ ?`, type: "numeric", answer: { type: "numeric", value: 2.5 }, difficulty: 3 },
    { title: r`Minimum de $k$ sur $[0\,;\,+\infty[$`, prompt: r`Quelle est la valeur du minimum sur $[0\,;\,+\infty[$ de la fonction $k(x)=e^x-1-x-\frac{x^2}{2}$ ?`, type: "qcm", options: [r`$-1$`, r`$\frac{1}{2}$`, r`$0$`, r`$1$`], answer: { type: "qcm", correct: [2] }, difficulty: 3 },
    { title: r`Inégalité pour $x<0$`, prompt: r`Vrai ou faux : pour tout réel $x<0$, on a $e^x\ge 1+x+\frac{x^2}{2}$. Répondre par « vrai » ou « faux ».`, type: "short", answer: { type: "short", accepted: ["faux", "non"] }, difficulty: 3 },
    { title: r`Inégalités vraies sur $[0\,;\,+\infty[$`, prompt: r`Lesquelles des inégalités suivantes sont vraies pour tout réel $x\ge 0$ ?`, type: "multi", options: [r`$e^x\ge 1+x+\frac{x^2}{2}$`, r`$1+x+\frac{x^2}{2}\ge e^x$`, r`$1+x+\frac{x^2}{2}\ge 1+x$`, r`$e^x-1-x-\frac{x^2}{2}\ge 0$`], answer: { type: "multi", correct: [0, 2, 3] }, difficulty: 4 },
    { title: r`Dérivée seconde de $k$ en $0$`, prompt: r`On pose $k(x)=e^x-1-x-\frac{x^2}{2}$. Que vaut $k''(0)$ ?`, type: "numeric", answer: { type: "numeric", value: 0 }, difficulty: 4 },
    { title: r`Meilleur coefficient du terme en $x^2$`, prompt: r`Quel est le plus petit réel $m$ tel que l'inégalité $e^x\ge 1+x+mx^2$ soit vraie pour tout réel $x\ge 0$ ?`, type: "numeric", answer: { type: "numeric", value: 0.5 }, difficulty: 4 },
    { title: r`Justification de la croissance de $k$`, prompt: r`Pour montrer que $e^x\ge 1+x+\frac{x^2}{2}$ pour tout $x\ge 0$, on pose $k(x)=e^x-1-x-\frac{x^2}{2}$. Pourquoi a-t-on $k'(x)\ge 0$ sur $[0\,;\,+\infty[$ ?`, type: "qcm", options: [r`On utilise $e^x\ge 1+x$ pour tout réel $x$, qui donne $k'(x)\ge 0$ sur $[0\,;\,+\infty[$.`, r`On utilise $e^x\le 1+x$ pour tout réel $x$, qui donne $k'(x)\le 0$ sur $[0\,;\,+\infty[$.`, r`On étudie $k''(x)=e^x-1$, qui est négative sur $[0\,;\,+\infty[$.`, r`On affirme que $k'$ est décroissante sur $[0\,;\,+\infty[$ car $k$ doit être croissante.`], answer: { type: "qcm", correct: [0] }, difficulty: 4 },
    { title: r`Énoncé complet avec cas d'égalité`, prompt: r`Vrai ou faux : pour tout réel $x\ge 0$, on a $e^x\ge 1+x+\frac{x^2}{2}$, avec égalité si et seulement si $x=0$. Répondre par « vrai » ou « faux ».`, type: "short", answer: { type: "short", accepted: ["vrai", "oui"] }, difficulty: 5 },
    { title: r`Synthèse sur l'inégalité quadratique`, prompt: r`Lesquelles des affirmations suivantes sont vraies ?`, type: "multi", options: [r`Pour tout $x\ge 0$, $e^x\ge 1+x+\frac{x^2}{2}$, avec égalité si et seulement si $x=0$.`, r`Pour tout $x\in[0\,;\,+\infty[$, $k'(x)\ge 0$ où $k(x)=e^x-1-x-\frac{x^2}{2}$.`, r`L'inégalité $e^x\ge 1+x+\frac{x^2}{2}$ est vraie pour tout réel $x$.`, r`En $x=-1$, on a $e^{-1}<1+(-1)+\frac{(-1)^2}{2}$.`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 5 },
    { title: r`Valeur du membre de droite en $x=-1$`, prompt: r`Que vaut l'expression $1+x+\frac{x^2}{2}$ lorsque $x=-1$ ?`, type: "numeric", answer: { type: "numeric", value: 0.5 }, difficulty: 6 },
    { title: r`Repérer l'affirmation fausse`, prompt: r`Laquelle des affirmations suivantes est fausse ?`, type: "qcm", options: [r`Pour tout $x\ge 0$, $e^x\ge 1+x+\frac{x^2}{2}$.`, r`Sur $[0\,;\,+\infty[$, l'égalité $e^x=1+x+\frac{x^2}{2}$ a lieu seulement en $x=0$.`, r`Pour tout $x\ge 0$, $k'(x)=e^x-1-x\ge 0$ où $k(x)=e^x-1-x-\frac{x^2}{2}$.`, r`Pour tout réel $x$, $e^x\ge 1+x+\frac{x^2}{2}$.`], answer: { type: "qcm", correct: [3] }, difficulty: 6 },
  ],
  "tle-derivation-convexite-p6-s6": [
    { title: r`Cas d'égalité de l'inégalité logarithmique`, prompt: r`Quel est l'unique réel $x\ge 0$ tel que $\ln(1+x)=x-\frac{x^2}{2}$ ?`, type: "numeric", answer: { type: "numeric", value: 0 }, difficulty: 1 },
    { title: r`Inégalité vraie pour tout $x\ge 0$`, prompt: r`Pour tout réel $x\ge 0$, quelle inégalité est vraie ?`, type: "qcm", options: [r`$\ln(1+x)\le x-\frac{x^2}{2}$ pour tout $x\ge 0$`, r`$\ln(1+x)\ge x-\frac{x^2}{2}$ pour tout $x\ge 0$`, r`$\ln(1+x)\ge x$ pour tout $x\ge 0$`, r`$\ln(1+x)\ge x+\frac{x^2}{2}$ pour tout $x\ge 0$`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Énoncé de l'inégalité`, prompt: r`Vrai ou faux : pour tout réel $x\ge 0$, on a $\ln(1+x)\ge x-\frac{x^2}{2}$. Répondre par « vrai » ou « faux ».`, type: "short", answer: { type: "short", accepted: ["vrai", "oui"] }, difficulty: 1 },
    { title: r`Inégalités vraies pour tout $x\ge 0$`, prompt: r`Lesquelles des inégalités suivantes sont vraies pour tout réel $x\ge 0$ ?`, type: "multi", options: [r`$\ln(1+x)\ge x-\frac{x^2}{2}$ pour tout $x\ge 0$`, r`$\ln(1+x)\le x$ pour tout $x\ge 0$`, r`$\ln(1+x)\ge 0$ pour tout $x\ge 0$`, r`$\ln(1+x)\ge x$ pour tout $x\ge 0$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 1 },
    { title: r`Minorer $\ln 2$`, prompt: r`En utilisant l'inégalité $\ln(1+x)\ge x-\frac{x^2}{2}$ avec $x=1$, quel minorant obtient-on pour $\ln 2$ ?`, type: "numeric", answer: { type: "numeric", value: 0.5 }, difficulty: 2 },
    { title: r`Fonction à étudier`, prompt: r`Pour démontrer que $\ln(1+x)\ge x-\frac{x^2}{2}$ pour tout $x\ge 0$, quelle fonction $g$ étudie-t-on ?`, type: "qcm", options: [r`$g(x)=\ln(1+x)-x$`, r`$g(x)=\ln(1+x)-x-\frac{x^2}{2}$`, r`$g(x)=\ln(1+x)-x+\frac{x^2}{2}$`, r`$g(x)=x-\frac{x^2}{2}-\ln(1+x)$`], answer: { type: "qcm", correct: [2] }, difficulty: 2 },
    { title: r`Dérivée de $g$ en $0$`, prompt: r`On pose $g(x)=\ln(1+x)-x+\frac{x^2}{2}$ pour $x\ge 0$. Que vaut $g'(0)$ ?`, type: "numeric", answer: { type: "numeric", value: 0 }, difficulty: 2 },
    { title: r`Validité pour tout $x>-1$`, prompt: r`Vrai ou faux : l'inégalité $\ln(1+x)\ge x-\frac{x^2}{2}$ est vraie pour tout réel $x>-1$. Répondre par « vrai » ou « faux ».`, type: "short", answer: { type: "short", accepted: ["faux", "non"] }, difficulty: 2 },
    { title: r`Affirmations vraies sur $g$`, prompt: r`On pose $g(x)=\ln(1+x)-x+\frac{x^2}{2}$ pour $x\ge 0$. Lesquelles des affirmations suivantes sont vraies ?`, type: "multi", options: [r`$g'(x)=\frac{x^2}{1+x}$ pour tout $x\ge 0$.`, r`$g'(x)=\frac{x}{1+x}$ pour tout $x\ge 0$.`, r`$g$ est croissante sur $[0\,;\,+\infty[$.`, r`$g(0)=0$.`], answer: { type: "multi", correct: [0, 2, 3] }, difficulty: 3 },
    { title: r`Minorer $\ln\frac{3}{2}$`, prompt: r`En utilisant l'inégalité $\ln(1+x)\ge x-\frac{x^2}{2}$ avec $x=\frac{1}{2}$, quel minorant obtient-on pour $\ln\frac{3}{2}$ ?`, type: "numeric", answer: { type: "numeric", value: 0.375 }, difficulty: 3 },
    { title: r`Minimum de $g$ sur $[0\,;\,+\infty[$`, prompt: r`Quelle est la valeur du minimum sur $[0\,;\,+\infty[$ de la fonction $g(x)=\ln(1+x)-x+\frac{x^2}{2}$ ?`, type: "qcm", options: [r`$-\frac{1}{2}$`, r`$\frac{1}{2}$`, r`$0$`, r`$1$`], answer: { type: "qcm", correct: [2] }, difficulty: 3 },
    { title: r`Inégalité pour $-1<x<0$`, prompt: r`Vrai ou faux : pour tout réel $x\in]-1\,;\,0[$, on a $\ln(1+x)\ge x-\frac{x^2}{2}$. Répondre par « vrai » ou « faux ».`, type: "short", answer: { type: "short", accepted: ["faux", "non"] }, difficulty: 3 },
    { title: r`Inégalités vraies sur $[0\,;\,+\infty[$`, prompt: r`Lesquelles des inégalités suivantes sont vraies pour tout réel $x\ge 0$ ?`, type: "multi", options: [r`$\ln(1+x)\ge x-\frac{x^2}{2}$`, r`$\ln(1+x)\ge x$`, r`$\ln(1+x)\le x$`, r`$x-\frac{x^2}{2}\le x$`], answer: { type: "multi", correct: [0, 2, 3] }, difficulty: 4 },
    { title: r`Minorer $\ln 3$`, prompt: r`En utilisant l'inégalité $\ln(1+x)\ge x-\frac{x^2}{2}$ avec $x=2$, quel minorant obtient-on pour $\ln 3$ ?`, type: "numeric", answer: { type: "numeric", value: 0 }, difficulty: 4 },
    { title: r`Dérivée seconde de $g$ en $1$`, prompt: r`On pose $g(x)=\ln(1+x)-x+\frac{x^2}{2}$ pour $x\ge 0$. Que vaut $g''(1)$ ?`, type: "numeric", answer: { type: "numeric", value: 0.75 }, difficulty: 4 },
    { title: r`Justification de la croissance de $g$`, prompt: r`Pourquoi la fonction $g(x)=\ln(1+x)-x+\frac{x^2}{2}$ est-elle croissante sur $[0\,;\,+\infty[$ ?`, type: "qcm", options: [r`Car $g'(x)=\frac{x^2}{1+x}$ et, pour $x\ge 0$, on a $x^2\ge 0$ et $1+x>0$.`, r`Car $g'(x)=\frac{x}{1+x}$ et $x\ge 0$.`, r`Car $g'(x)=\frac{1}{1+x}-1$ est positive sur $[0\,;\,+\infty[$.`, r`Car $g$ est croissante sur $[0\,;\,+\infty[$.`], answer: { type: "qcm", correct: [0] }, difficulty: 4 },
    { title: r`Énoncé complet avec cas d'égalité`, prompt: r`Vrai ou faux : pour tout réel $x\ge 0$, on a $\ln(1+x)\ge x-\frac{x^2}{2}$, avec égalité si et seulement si $x=0$. Répondre par « vrai » ou « faux ».`, type: "short", answer: { type: "short", accepted: ["vrai", "oui"] }, difficulty: 5 },
    { title: r`Synthèse sur l'inégalité logarithmique`, prompt: r`Lesquelles des affirmations suivantes sont vraies ?`, type: "multi", options: [r`Pour tout $x\ge 0$, $\ln(1+x)\ge x-\frac{x^2}{2}$, avec égalité si et seulement si $x=0$.`, r`Pour tout $x\ge 0$, $g'(x)=\frac{x^2}{1+x}\ge 0$ où $g(x)=\ln(1+x)-x+\frac{x^2}{2}$.`, r`L'inégalité $\ln(1+x)\ge x-\frac{x^2}{2}$ est vraie pour tout réel $x>-1$.`, r`En $x=-\frac{1}{2}$, on a $\ln\frac{1}{2}<-\frac{5}{8}$.`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 5 },
    { title: r`Plus grand coefficient linéaire`, prompt: r`Quel est le plus grand réel $m$ tel que l'inégalité $\ln(1+x)\ge mx$ soit vraie pour tout réel $x\ge 0$ ?`, type: "numeric", answer: { type: "numeric", value: 0 }, difficulty: 6 },
    { title: r`Reconnaître la bonne affirmation`, prompt: r`Laquelle des affirmations suivantes est vraie ?`, type: "qcm", options: [r`Pour tout $x\ge 0$, $\ln(1+x)\le x-\frac{x^2}{2}$.`, r`Pour tout $x>-1$, $\ln(1+x)\ge x-\frac{x^2}{2}$.`, r`Pour tout $x\ge 0$, $\ln(1+x)\ge x$.`, r`Pour tout $x\ge 0$, $\ln(1+x)\ge x-\frac{x^2}{2}$, avec égalité si et seulement si $x=0$.`], answer: { type: "qcm", correct: [3] }, difficulty: 6 },
  ],
  "tle-derivation-convexite-p6-s7": [
    { title: r`Cas d'égalité avec $b=1$`, prompt: r`Pour $b=1$, quel est l'unique réel $a>0$ tel que $\sqrt{ab}=\frac{a+b}{2}$ ?`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 1 },
    { title: r`Inégalité vraie pour tous $a,b>0$`, prompt: r`Pour tous réels $a>0$ et $b>0$, quelle inégalité est vraie ?`, type: "qcm", options: [r`$\sqrt{ab}\ge\frac{a+b}{2}$ pour tous $a,b>0$`, r`$\sqrt{ab}\le\frac{a+b}{2}$ pour tous $a,b>0$`, r`$ab\le\frac{a+b}{2}$ pour tous $a,b>0$`, r`$\sqrt{ab}\ge a+b$ pour tous $a,b>0$`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Énoncé de l'inégalité arithmético-géométrique`, prompt: r`Vrai ou faux : pour tous réels $a>0$ et $b>0$, on a $\sqrt{ab}\le\frac{a+b}{2}$. Répondre par « vrai » ou « faux ».`, type: "short", answer: { type: "short", accepted: ["vrai", "oui"] }, difficulty: 1 },
    { title: r`Affirmations vraies pour $a,b>0$`, prompt: r`Lesquelles des affirmations suivantes sont vraies pour tous réels $a>0$ et $b>0$ ?`, type: "multi", options: [r`$\frac{a+b}{2}\ge\sqrt{ab}$ pour tous $a,b>0$`, r`$a+b\ge 2\sqrt{ab}$ pour tous $a,b>0$`, r`L'égalité a lieu si et seulement si $a=b$.`, r`$\sqrt{ab}\ge\frac{a+b}{2}$ pour tous $a,b>0$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 1 },
    { title: r`Minimum de $x+\frac{1}{x}$`, prompt: r`Quelle est la valeur du minimum sur $]0\,;\,+\infty[$ de la fonction $f(x)=x+\frac{1}{x}$ ?`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 2 },
    { title: r`Cas d'égalité de l'inégalité`, prompt: r`Pour quels réels $a,b>0$ l'égalité $\sqrt{ab}=\frac{a+b}{2}$ a-t-elle lieu ?`, type: "qcm", options: [r`Lorsque $a=2b$`, r`Lorsque $a=\frac{1}{b}$`, r`Lorsque $a=b$`, r`Lorsque $ab=1$`], answer: { type: "qcm", correct: [2] }, difficulty: 2 },
    { title: r`Minimum de $x+\frac{4}{x}$`, prompt: r`Quelle est la valeur du minimum sur $]0\,;\,+\infty[$ de la fonction $f(x)=x+\frac{4}{x}$ ?`, type: "numeric", answer: { type: "numeric", value: 4 }, difficulty: 2 },
    { title: r`Sens de l'inégalité`, prompt: r`Vrai ou faux : pour tous réels $a>0$ et $b>0$, on a $\sqrt{ab}\ge\frac{a+b}{2}$. Répondre par « vrai » ou « faux ».`, type: "short", answer: { type: "short", accepted: ["faux", "non"] }, difficulty: 2 },
    { title: r`Démonstration par la concavité de $\ln$`, prompt: r`Dans la démonstration de $\sqrt{ab}\le\frac{a+b}{2}$ par la concavité de $\ln$, lesquelles des affirmations suivantes sont vraies ?`, type: "multi", options: [r`La fonction $\ln$ est concave sur $]0\,;\,+\infty[$.`, r`Pour tous $a,b>0$, $\ln\left(\frac{a+b}{2}\right)\ge\frac{1}{2}\ln a+\frac{1}{2}\ln b$.`, r`$\frac{1}{2}\ln a+\frac{1}{2}\ln b=\ln\sqrt{ab}$.`, r`La fonction $\ln$ est convexe sur $]0\,;\,+\infty[$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 3 },
    { title: r`Minimum de $x+\frac{9}{x}$`, prompt: r`Quelle est la valeur du minimum sur $]0\,;\,+\infty[$ de la fonction $f(x)=x+\frac{9}{x}$ ?`, type: "numeric", answer: { type: "numeric", value: 6 }, difficulty: 3 },
    { title: r`Différence entre moyenne arithmétique et moyenne géométrique`, prompt: r`Pour $a>0$ et $b>0$, à quoi est égale la différence $\frac{a+b}{2}-\sqrt{ab}$ ?`, type: "qcm", options: [r`$\frac{(\sqrt a-\sqrt b)^2}{2}$`, r`$\frac{(a-b)^2}{2}$`, r`$\frac{(\sqrt a+\sqrt b)^2}{2}$`, r`$\frac{a+b}{2}$`], answer: { type: "qcm", correct: [0] }, difficulty: 3 },
    { title: r`Encadrement de $e^x$ sur $[0\,;\,1[$`, prompt: r`Vrai ou faux : pour tout réel $x\in[0\,;\,1[$, on a $1+x\le e^x\le\frac{1}{1-x}$. Répondre par « vrai » ou « faux ».`, type: "short", answer: { type: "short", accepted: ["vrai", "oui"] }, difficulty: 3 },
    { title: r`Inégalités vraies pour tous $a,b>0$`, prompt: r`Lesquelles des inégalités suivantes sont vraies pour tous réels $a>0$ et $b>0$ ?`, type: "multi", options: [r`$\frac{a+b}{2}\ge\sqrt{ab}$`, r`$a+b\ge 2\sqrt{ab}$`, r`$\sqrt{ab}\ge\frac{a+b}{2}$`, r`$a^2+b^2\ge 2ab$`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 4 },
    { title: r`Maximum de $2\sqrt{x}-x$`, prompt: r`Quelle est la valeur du maximum sur $]0\,;\,+\infty[$ de la fonction $f(x)=2\sqrt{x}-x$ ?`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 4 },
    { title: r`Écart pour $a=3$ et $b=12$`, prompt: r`Pour $a=3$ et $b=12$, quelle est la valeur de $\frac{a+b}{2}-\sqrt{ab}$ ?`, type: "numeric", answer: { type: "numeric", value: 1.5 }, difficulty: 4 },
    { title: r`Démonstration de $e^x\ge ex$`, prompt: r`Pour démontrer que $e^x\ge ex$ pour tout réel $x$, quelle propriété utilise-t-on ?`, type: "qcm", options: [r`La concavité de l'exponentielle sur $\mathbb{R}$`, r`La tangente en $0$ à la courbe de l'exponentielle`, r`L'inégalité arithmético-géométrique appliquée à $e^x$ et $1$`, r`La convexité de l'exponentielle et sa tangente au point d'abscisse $1$`], answer: { type: "qcm", correct: [3] }, difficulty: 4 },
    { title: r`Inégalité dans le mauvais sens avec $ex$`, prompt: r`Vrai ou faux : pour tout réel $x$, on a $e^x\le ex$. Répondre par « vrai » ou « faux ».`, type: "short", answer: { type: "short", accepted: ["faux", "non"] }, difficulty: 5 },
    { title: r`Synthèse sur les inégalités de convexité`, prompt: r`Lesquelles des affirmations suivantes sont vraies ?`, type: "multi", options: [r`Pour tous $a,b>0$, $\frac{a+b}{2}\ge\sqrt{ab}$, avec égalité si et seulement si $a=b$.`, r`Pour tout réel $x$, $e^x\ge ex$, avec égalité si et seulement si $x=1$.`, r`Pour tout $x\in[0\,;\,1[$, on a $e^x\le 1+x$.`, r`Pour tout $x\in[0\,;\,1[$, on a $e^x\le\frac{1}{1-x}$.`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 5 },
    { title: r`Minimum de $e^x-ex$`, prompt: r`Quelle est la valeur du minimum sur $\mathbb{R}$ de la fonction $f(x)=e^x-ex$ ?`, type: "numeric", answer: { type: "numeric", value: 0 }, difficulty: 6 },
    { title: r`Encadrement sur $[0\,;\,1[$`, prompt: r`Pour tout réel $x\in[0\,;\,1[$, laquelle des doubles inégalités suivantes est vraie ?`, type: "qcm", options: [r`$e^x\le 1+x\le\frac{1}{1-x}$ pour tout $x\in[0\,;\,1[$`, r`$1+x\le e^x\le\frac{1}{1-x}$ pour tout $x\in[0\,;\,1[$`, r`$1+x\le e^x\le 1-x$ pour tout $x\in[0\,;\,1[$`, r`$\frac{1}{1-x}\le e^x\le 1+x$ pour tout $x\in[0\,;\,1[$`], answer: { type: "qcm", correct: [1] }, difficulty: 6 },
  ],
  "tle-derivation-convexite-p8-s0": [
    { title: r`Condition nécessaire d'extremum intérieur`, prompt: r`Soit $f$ dérivable sur un intervalle ouvert $I$ et $c\in I$. Si $f$ admet un extremum local en $c$, que peut-on affirmer ?`, type: "qcm", options: [r`$f'(c)>0$`, r`$f'(c)=0$`, r`$f'(c)<0$`, r`$f$ n'est pas dérivable en $c$.`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Point critique d'un trinôme`, prompt: r`On pose $f(x)=x^2-4x+3$. Déterminer l'abscisse $c$ du point où $f'(c)=0$.`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 1 },
    { title: r`La réciproque est-elle vraie ?`, prompt: r`Vrai ou faux : si $f'(c)=0$ pour une fonction dérivable sur un intervalle ouvert, alors $f$ admet un extremum local en $c$. Répondre par « vrai » ou par « faux ».`, type: "short", answer: { type: "short", accepted: ["faux"] }, difficulty: 1 },
    { title: r`Nombre de points critiques de $x^3-3x$`, prompt: r`On pose $f(x)=x^3-3x$. Combien de réels $c$ vérifient $f'(c)=0$ ?`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 1 },
    { title: r`Changement de signe de la dérivée`, prompt: r`Parmi les situations suivantes, lesquelles assurent que $f$ admet un extremum local en $c$ ?`, type: "multi", options: [r`$f'$ s'annule en $c$ et change de signe de $+$ à $-$ en passant par $c$.`, r`$f'$ s'annule en $c$ et change de signe de $-$ à $+$ en passant par $c$.`, r`$f'(c)=0$ sans changement de signe de $f'$ en $c$.`, r`$f'$ est strictement positive à gauche de $c$ et strictement positive à droite de $c$.`], answer: { type: "multi", correct: [0, 1] }, difficulty: 2 },
    { title: r`Le cas de $x^3$ en $0$`, prompt: r`On pose $f(x)=x^3$. Que peut-on affirmer en $0$ ?`, type: "qcm", options: [r`$f'(0)\neq0$.`, r`$0$ est un maximum local de $f$.`, r`$0$ est un minimum local de $f$.`, r`$f'(0)=0$ mais $0$ n'est pas un extremum local de $f$.`], answer: { type: "qcm", correct: [3] }, difficulty: 2 },
    { title: r`Minimum local d'un polynôme de degré $3$`, prompt: r`On pose $f(x)=x^3-3x^2+1$. Déterminer la valeur du minimum local de $f$.`, type: "numeric", answer: { type: "numeric", value: -3 }, difficulty: 2 },
    { title: r`Nécessaire mais pas suffisant`, prompt: r`Vrai ou faux : la condition $f'(c)=0$ est nécessaire mais non suffisante pour que $f$ admette un extremum local en $c$. Répondre par « vrai » ou par « faux ».`, type: "short", answer: { type: "short", accepted: ["vrai"] }, difficulty: 2 },
    { title: r`Points critiques de $x^4-2x^2$`, prompt: r`On pose $f(x)=x^4-2x^2$. Combien de réels $c$ vérifient $f'(c)=0$ ?`, type: "numeric", answer: { type: "numeric", value: 3 }, difficulty: 3 },
    { title: r`Implications autour de la dérivée nulle`, prompt: r`Parmi les affirmations suivantes portant sur $f$ dérivable sur un intervalle ouvert $I$, lesquelles sont vraies ?`, type: "multi", options: [r`Si $f$ admet un extremum local en $c\in I$, alors $f'(c)=0$.`, r`Si $f'(c)=0$, alors $f$ admet un extremum local en $c$.`, r`Si $f'$ change de signe en $c\in I$, alors $f$ admet un extremum local en $c$.`, r`Si $f'(c)\neq0$, alors $f$ n'admet pas d'extremum local en $c$.`], answer: { type: "multi", correct: [0, 2, 3] }, difficulty: 3 },
    { title: r`Idée de la démonstration`, prompt: r`Dans la démonstration du théorème, on suppose par l'absurde que $f'(c)>0$. Que donne alors la définition de la dérivée pour $h$ assez petit ?`, type: "qcm", options: [r`$f(c+h)>f(c)$ pour tout réel $h$.`, r`$f(c+h)<f(c)$ pour $h>0$ assez petit et $f(c+h)>f(c)$ pour $h<0$ assez petit.`, r`$f(c+h)>f(c)$ pour $h>0$ assez petit et $f(c+h)<f(c)$ pour $h<0$ assez petit.`, r`$f(c+h)=f(c)$ pour $h$ assez petit.`], answer: { type: "qcm", correct: [2] }, difficulty: 3 },
    { title: r`Paramètre pour un extremum en $1$`, prompt: r`On pose $f(x)=x^3+ax^2-9x$. La fonction $f$ admet un extremum local en $1$. Déterminer $a$.`, type: "numeric", answer: { type: "numeric", value: 3 }, difficulty: 3 },
    { title: r`Signe de la dérivée et maximum local`, prompt: r`Vrai ou faux : si $f'(c)>0$ pour une fonction dérivable sur un intervalle ouvert, alors $c$ peut être un maximum local de $f$. Répondre par « vrai » ou par « faux ».`, type: "short", answer: { type: "short", accepted: ["faux"] }, difficulty: 4 },
    { title: r`Extrema locaux de $x^3-3x+1$`, prompt: r`Parmi les affirmations suivantes concernant $f(x)=x^3-3x+1$, lesquelles sont vraies ?`, type: "multi", options: [r`$f'(1)=0$.`, r`$f$ admet un maximum local en $-1$.`, r`$f$ admet un minimum local en $1$.`, r`$f$ admet un extremum local en $0$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 4 },
    { title: r`Minimum de $x+4/x$ sur $]0,+\infty[$`, prompt: r`On pose $f(x)=x+\dfrac4x$ pour $x>0$. Déterminer la valeur du minimum local de $f$ sur $]0,+\infty[$.`, type: "numeric", answer: { type: "numeric", value: 4 }, difficulty: 4 },
    { title: r`Dérivée nulle sans extremum`, prompt: r`Parmi les fonctions suivantes, laquelle vérifie $f'(0)=0$ sans admettre d'extremum local en $0$ ?`, type: "qcm", options: [r`$f(x)=x^2$`, r`$f(x)=x^4$`, r`$f(x)=x^3$`, r`$f(x)=\lvert x\rvert$`], answer: { type: "qcm", correct: [2] }, difficulty: 4 },
    { title: r`Extremum imposé en $1$ avec deux paramètres`, prompt: r`On pose $f(x)=x^3+ax^2+bx$. La fonction $f$ admet un extremum local en $1$ et $f(1)=2$. Déterminer $a$.`, type: "numeric", answer: { type: "numeric", value: -4 }, difficulty: 5 },
    { title: r`Maximum intérieur et dérivée non nulle`, prompt: r`Vrai ou faux : une fonction dérivable sur un intervalle ouvert peut atteindre un maximum global en un point intérieur $c$ avec $f'(c)\neq0$. Répondre par « vrai » ou par « faux ».`, type: "short", answer: { type: "short", accepted: ["faux"] }, difficulty: 5 },
    { title: r`Étapes de la démonstration par l'absurde`, prompt: r`Parmi les affirmations suivantes utilisées dans la démonstration du théorème, lesquelles sont vraies ?`, type: "multi", options: [r`Si $f'(c)>0$, alors pour $h>0$ assez petit, $f(c+h)>f(c)$.`, r`Si $f'(c)>0$, alors pour $h<0$ assez petit, $f(c+h)<f(c)$.`, r`Si $f'(c)<0$, alors $c$ peut être un minimum local de $f$.`, r`Si $f$ est dérivable sur un intervalle ouvert $I$ et si $c\in I$ est un extremum local, alors $f'(c)=0$.`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 6 },
    { title: r`Cas de $(x-1)^3+1$`, prompt: r`On pose $f(x)=x^3-3x^2+3x=(x-1)^3+1$. Que peut-on affirmer en $x=1$ ?`, type: "qcm", options: [r`$f$ admet un maximum local en $1$.`, r`$f$ admet un minimum local en $1$.`, r`$f'(1)=0$ mais $f$ n'admet pas d'extremum local en $1$, car $f'$ ne change pas de signe.`, r`$f'(1)\neq0$, donc $f$ n'admet pas d'extremum local en $1$.`], answer: { type: "qcm", correct: [2] }, difficulty: 6 },
  ],
  "tle-derivation-convexite-p8-s1": [
    { title: r`Première étape d'une optimisation`, prompt: r`Quelle est la première étape d'une démarche d'optimisation portant sur une grandeur géométrique ou économique ?`, type: "qcm", options: [r`Calculer $f''(x)$ et résoudre $f''(x)=0$.`, r`Exprimer la grandeur à optimiser en fonction d'une seule variable et préciser son domaine d'étude.`, r`Résoudre $f'(x)=0$ et conclure directement que la solution trouvée est l'optimum.`, r`Comparer uniquement les valeurs de $f$ aux bornes du domaine.`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Aire maximale d'un rectangle de périmètre $24$`, prompt: r`Un rectangle a un périmètre de $24$ cm. Quelle est son aire maximale, en cm$^2$ ?`, type: "numeric", answer: { type: "numeric", value: 36 }, difficulty: 1 },
    { title: r`Extremum à une borne`, prompt: r`Vrai ou faux : sur un intervalle fermé $[a,b]$, le maximum d'une fonction dérivable peut être atteint à une borne où $f'$ ne s'annule pas. Répondre par « vrai » ou par « faux ».`, type: "short", answer: { type: "short", accepted: ["vrai"] }, difficulty: 1 },
    { title: r`Maximum de $x(8-x)$ sur $[0,8]$`, prompt: r`Déterminer le maximum de $f(x)=x(8-x)$ sur $[0,8]$.`, type: "numeric", answer: { type: "numeric", value: 16 }, difficulty: 1 },
    { title: r`Étapes de la démarche d'optimisation`, prompt: r`Parmi les opérations suivantes, lesquelles font partie de la démarche d'optimisation ?`, type: "multi", options: [r`Préciser le domaine d'étude de la variable.`, r`Calculer $f'(x)$, factoriser et étudier son signe.`, r`Sur un intervalle fermé, comparer les valeurs aux bornes avec celles aux points critiques.`, r`Affirmer que tout point où $f'(x)=0$ donne le maximum global.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 2 },
    { title: r`Maximum de $(x-1)e^{-x}$ sur $[0,3]$`, prompt: r`En quel réel $x$ la fonction $f(x)=(x-1)e^{-x}$ atteint-elle son maximum sur $[0,3]$ ?`, type: "qcm", options: [r`$0$`, r`$1$`, r`$2$`, r`$3$`], answer: { type: "qcm", correct: [2] }, difficulty: 2 },
    { title: r`Abscisse du maximum de $x e^{-2x}$`, prompt: r`La fonction $f(x)=x e^{-2x}$ admet un maximum sur $[0,+\infty[$. Déterminer l'abscisse $x$ en laquelle ce maximum est atteint.`, type: "numeric", answer: { type: "numeric", value: 0.5 }, difficulty: 2 },
    { title: r`Résoudre $f'(x)=0$ suffit-il ?`, prompt: r`Vrai ou faux : pour déterminer le maximum d'une fonction dérivable sur un intervalle fermé $[a,b]$, il suffit de résoudre $f'(x)=0$. Répondre par « vrai » ou par « faux ».`, type: "short", answer: { type: "short", accepted: ["faux"] }, difficulty: 2 },
    { title: r`Minimum d'un trinôme`, prompt: r`Déterminer la valeur minimale de $f(x)=x^2-6x+11$ sur $\mathbb{R}$.`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 3 },
    { title: r`Principes de la méthode par dérivée`, prompt: r`Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`Si $f$ est dérivable sur un intervalle ouvert et admet un maximum global en un point intérieur $c$, alors $f'(c)=0$.`, r`Sur un intervalle fermé $[a,b]$, le maximum global est atteint soit en un point critique, soit à une borne.`, r`Si $f'$ s'annule en $c$ en changeant de signe de $+$ à $-$, alors $f$ admet un maximum local en $c$.`, r`Si $f'(c)=0$, alors $f(c)$ est le maximum global de $f$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 3 },
    { title: r`Périmètre minimal pour une aire donnée`, prompt: r`Un rectangle a une aire de $36$ cm$^2$. Quel est le minimum de son périmètre, en cm ?`, type: "qcm", options: [r`$24$`, r`$26$`, r`$36$`, r`$12$`], answer: { type: "qcm", correct: [0] }, difficulty: 3 },
    { title: r`Boîte de volume $32$ et surface minimale`, prompt: r`Une boîte sans couvercle a une base carrée de côté $x>0$ et un volume de $32$. Sa surface est $S(x)=x^2+\dfrac{128}{x}$. Déterminer la valeur minimale de $S(x)$.`, type: "numeric", answer: { type: "numeric", value: 48 }, difficulty: 3 },
    { title: r`Comparaison aux bornes sur un intervalle fermé`, prompt: r`Vrai ou faux : la valeur d'un extremum global d'une fonction dérivable sur un intervalle fermé $[a,b]$ s'obtient en comparant les valeurs aux points critiques et aux bornes $a$ et $b$. Répondre par « vrai » ou par « faux ».`, type: "short", answer: { type: "short", accepted: ["vrai"] }, difficulty: 4 },
    { title: r`Étude de $x^2(2-x)$ sur $[0,2]$`, prompt: r`Parmi les affirmations suivantes concernant $f(x)=x^2(2-x)$ sur $[0,2]$, lesquelles sont vraies ?`, type: "multi", options: [r`$f'\left(\dfrac43\right)=0$.`, r`$f$ est croissante sur $\left[0,\dfrac43\right]$.`, r`Le maximum de $f$ sur $[0,2]$ vaut $\dfrac{32}{27}$.`, r`Le maximum de $f$ sur $[0,2]$ est atteint en $2$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 4 },
    { title: r`Somme minimale pour un produit fixé`, prompt: r`Deux réels strictement positifs $x$ et $y$ ont pour produit $16$. Quelle est la valeur minimale de $x+y$ ?`, type: "numeric", answer: { type: "numeric", value: 8 }, difficulty: 4 },
    { title: r`Maximum de $x/(x^2+4)$`, prompt: r`Quel est le maximum de $f(x)=\dfrac{x}{x^2+4}$ sur $\mathbb{R}$ ?`, type: "qcm", options: [r`$\dfrac14$`, r`$\dfrac12$`, r`$\dfrac18$`, r`$\dfrac1{16}$`], answer: { type: "qcm", correct: [0] }, difficulty: 4 },
    { title: r`Minimum d'un coût $x^2+16000/x$`, prompt: r`Pour $x>0$, on considère le coût $C(x)=x^2+\dfrac{16000}{x}$. Déterminer la valeur minimale de $C(x)$.`, type: "numeric", answer: { type: "numeric", value: 1200 }, difficulty: 5 },
    { title: r`Existence d'un extremum sur un segment`, prompt: r`Vrai ou faux : toute fonction continue sur un segment $[a,b]$ admet un maximum et un minimum sur ce segment. Répondre par « vrai » ou par « faux ».`, type: "short", answer: { type: "short", accepted: ["vrai"] }, difficulty: 5 },
    { title: r`Optimisation sur un intervalle fermé`, prompt: r`Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`Toute fonction continue sur $[a,b]$ atteint ses bornes sur $[a,b]$.`, r`Un extremum global sur $[a,b]$ peut être atteint à une borne.`, r`Si $f'(c)=0$ pour $c\in]a,b[$, alors $f(c)$ est nécessairement un extremum global.`, r`Pour une fonction dérivable sur un intervalle ouvert, un extremum local intérieur annule la dérivée.`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 6 },
    { title: r`Aire totale minimale de deux carrés`, prompt: r`On coupe un segment de longueur $16$ cm en deux morceaux pour former deux carrés. Quelle est l'aire totale minimale, en cm$^2$ ?`, type: "qcm", options: [r`$4$`, r`$8$`, r`$16$`, r`$32$`], answer: { type: "qcm", correct: [1] }, difficulty: 6 },
  ],
  "tle-derivation-convexite-p8-s2": [
    { title: r`Minoration de $e$ en $x=1$`, prompt: r`En appliquant l'inégalité $e^x\ge1+x+\dfrac{x^2}{2}$ pour $x\ge0$ à $x=1$, quelle minoration de $e$ obtient-on ?`, type: "qcm", options: [r`$2$`, r`$\dfrac52$`, r`$3$`, r`$\dfrac{27}{8}$`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Valeur de la majoration $\left(\dfrac32\right)^3$`, prompt: r`En appliquant $e^u\le\dfrac{1}{1-u}$ à $u=\dfrac13$, on obtient $e\le\left(\dfrac32\right)^3$. Donner la valeur décimale exacte de $\left(\dfrac32\right)^3$.`, type: "numeric", answer: { type: "numeric", value: 3.375 }, difficulty: 1 },
    { title: r`Validité de l'encadrement $2{,}5\le e\le3{,}375$`, prompt: r`Vrai ou faux : l'encadrement $2{,}5\le e\le3{,}375$ découle des inégalités $e^x\ge1+x+\dfrac{x^2}{2}$ en $x=1$ et $e^u\le\dfrac{1}{1-u}$ en $u=\dfrac13$. Répondre par « vrai » ou par « faux ».`, type: "short", answer: { type: "short", accepted: ["vrai"] }, difficulty: 1 },
    { title: r`Calcul du membre de droite $1+1+\dfrac12$`, prompt: r`La minoration $e\ge1+1+\dfrac12$ provient de l'inégalité $e^x\ge1+x+\dfrac{x^2}{2}$ en $x=1$. Calculer le membre de droite.`, type: "numeric", answer: { type: "numeric", value: 2.5 }, difficulty: 1 },
    { title: r`Inégalités valables pour l'encadrement de $e$`, prompt: r`Parmi les inégalités suivantes, lesquelles sont vraies sur tout le domaine indiqué ?`, type: "multi", options: [r`$e^x\ge1+x+\dfrac{x^2}{2}$ pour tout $x\ge0$`, r`$e^x\ge1+x+\dfrac{x^2}{2}$ pour tout réel $x$`, r`$e^u\le\dfrac{1}{1-u}$ pour tout $u<1$`, r`$e^u\ge\dfrac{1}{1-u}$ pour tout $u<1$`], answer: { type: "multi", correct: [0, 2] }, difficulty: 2 },
    { title: r`Majoration de $e^{1/4}$`, prompt: r`En appliquant $e^u\le\dfrac{1}{1-u}$ à $u=\dfrac14$, quelle majoration de $e^{1/4}$ obtient-on ?`, type: "qcm", options: [r`$\dfrac54$`, r`$\dfrac32$`, r`$\dfrac43$`, r`$\dfrac45$`], answer: { type: "qcm", correct: [2] }, difficulty: 2 },
    { title: r`Majoration de $e$ par $\left(\dfrac43\right)^4$`, prompt: r`En écrivant $e=\left(e^{1/4}\right)^4$ et en utilisant $e^{1/4}\le\dfrac43$, on obtient $e\le\left(\dfrac43\right)^4=\dfrac{256}{81}$. Donner la valeur de $\dfrac{256}{81}$ arrondie au centième.`, type: "numeric", answer: { type: "numeric", value: 3.16 }, difficulty: 2 },
    { title: r`La majoration $e\le\dfrac{27}{8}$ est-elle vraie ?`, prompt: r`Vrai ou faux : l'inégalité $e\le\dfrac{27}{8}$ est vraie. Répondre par « vrai » ou par « faux ».`, type: "short", answer: { type: "short", accepted: ["vrai"] }, difficulty: 2 },
    { title: r`Majoration de $e$ avec $u=\dfrac12$`, prompt: r`En appliquant $e^u\le\dfrac{1}{1-u}$ à $u=\dfrac12$, on obtient $e^{1/2}\le2$, donc $e\le2^2$. Quelle valeur entière obtient-on pour cette majoration ?`, type: "numeric", answer: { type: "numeric", value: 4 }, difficulty: 3 },
    { title: r`Valeurs de $u$ autorisées dans la majoration`, prompt: r`Pour quelles valeurs de $u$ proposées ci-dessous peut-on appliquer l'inégalité $e^u\le\dfrac{1}{1-u}$ ?`, type: "multi", options: [r`$u=\dfrac13$`, r`$u=\dfrac12$`, r`$u=1$`, r`$u=\dfrac32$`], answer: { type: "multi", correct: [0, 1] }, difficulty: 3 },
    { title: r`Minoration de $e$ via $e^{1/2}$`, prompt: r`En utilisant $e^x\ge1+x+\dfrac{x^2}{2}$ en $x=\dfrac12$, puis en élevant au carré, quelle minoration de $e$ obtient-on ?`, type: "qcm", options: [r`$\dfrac{169}{64}$`, r`$\dfrac{13}{8}$`, r`$\dfrac{25}{18}$`, r`$\dfrac52$`], answer: { type: "qcm", correct: [0] }, difficulty: 3 },
    { title: r`Minoration de $e$ par $\left(\dfrac{25}{18}\right)^3$`, prompt: r`En utilisant $e^x\ge1+x+\dfrac{x^2}{2}$ en $x=\dfrac13$, on obtient $e^{1/3}\ge\dfrac{25}{18}$, donc $e\ge\left(\dfrac{25}{18}\right)^3=\dfrac{15625}{5832}$. Donner la valeur de cette minoration arrondie au millième.`, type: "numeric", answer: { type: "numeric", value: 2.679 }, difficulty: 3 },
    { title: r`Domaine de l'inégalité $e^x\ge1+x+\dfrac{x^2}{2}$`, prompt: r`Vrai ou faux : l'inégalité $e^x\ge1+x+\dfrac{x^2}{2}$ est vraie pour tout réel $x$. Répondre par « vrai » ou par « faux ».`, type: "short", answer: { type: "short", accepted: ["faux"] }, difficulty: 4 },
    { title: r`Majoration de $e$ avec $u=\dfrac15$`, prompt: r`En appliquant $e^u\le\dfrac{1}{1-u}$ à $u=\dfrac15$, on obtient $e\le\left(\dfrac54\right)^5=\dfrac{3125}{1024}$. Donner la valeur de cette majoration arrondie au centième.`, type: "numeric", answer: { type: "numeric", value: 3.05 }, difficulty: 4 },
    { title: r`Applications correctes des deux inégalités`, prompt: r`Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`$e^{1/2}\ge\dfrac{13}{8}$, donc $e\ge\dfrac{169}{64}$.`, r`$e^{1/2}\le2$, donc $e\le4$.`, r`L'inégalité $e^u\le\dfrac{1}{1-u}$ s'applique à $u=1$.`, r`L'inégalité $e^x\ge1+x+\dfrac{x^2}{2}$ s'applique à $x=-1$.`], answer: { type: "multi", correct: [0, 1] }, difficulty: 4 },
    { title: r`Choix de $u$ pour la majoration la plus fine`, prompt: r`On majore $e$ par $\left(\dfrac{1}{1-u}\right)^{1/u}$ pour $u\in\left]0,1\right[$. Parmi les valeurs suivantes de $u$, laquelle donne la majoration la plus petite ?`, type: "qcm", options: [r`$\dfrac12$`, r`$\dfrac13$`, r`$\dfrac14$`, r`$\dfrac15$`], answer: { type: "qcm", correct: [3] }, difficulty: 4 },
    { title: r`Encadrement de $e$ avec $x=\dfrac12$ et $u=\dfrac14$`, prompt: r`On applique l'inégalité $e^x\ge1+x+\dfrac{x^2}{2}$ à $x=\dfrac12$ et l'inégalité $e^u\le\dfrac{1}{1-u}$ à $u=\dfrac14$. Quel encadrement de $e$ obtient-on ?`, type: "qcm", options: [r`$\dfrac{169}{64}\le e\le\dfrac{256}{81}$`, r`$\dfrac{13}{8}\le e\le\dfrac43$`, r`$\dfrac52\le e\le\dfrac{27}{8}$`, r`$\dfrac{25}{18}\le e\le\dfrac32$`], answer: { type: "qcm", correct: [0] }, difficulty: 5 },
    { title: r`Application de la minoration en $x=\dfrac12$`, prompt: r`Vrai ou faux : pour $x\ge0$, l'inégalité $e^x\ge1+x+\dfrac{x^2}{2}$ appliquée en $x=\dfrac12$ donne $e^{1/2}\ge\dfrac{13}{8}$. Répondre par « vrai » ou par « faux ».`, type: "short", answer: { type: "short", accepted: ["vrai"] }, difficulty: 5 },
    { title: r`Majoration de $e$ avec $u=\dfrac{1}{10}$`, prompt: r`En appliquant $e^u\le\dfrac{1}{1-u}$ à $u=\dfrac{1}{10}$, on obtient $e\le\left(\dfrac{10}{9}\right)^{10}$. Donner la valeur de cette majoration arrondie au centième.`, type: "numeric", answer: { type: "numeric", value: 2.87 }, difficulty: 6 },
    { title: r`Encadrements corrects de $e$`, prompt: r`Parmi les encadrements ou majorations suivants, lesquels sont corrects ?`, type: "multi", options: [r`$e\le\dfrac{27}{8}$`, r`$e\le\dfrac{256}{81}$`, r`$e\le\left(\dfrac{25}{18}\right)^3$`, r`$e\ge\dfrac{169}{64}$`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 6 },
  ],
  "tle-derivation-convexite-p8-s3": [
    { title: r`Minimum local d'une fonction convexe`, prompt: r`Si $f$ est convexe sur un intervalle $I$ et admet un minimum local en $c\in I$, que peut-on affirmer ?`, type: "qcm", options: [r`$c$ est un minimum global de $f$ sur $I$.`, r`$c$ est un maximum global de $f$ sur $I$.`, r`$f(c)=0$.`, r`$f$ n'est pas dérivable en $c$.`], answer: { type: "qcm", correct: [0] }, difficulty: 1 },
    { title: r`Minimum global de $x^2-4x+3$`, prompt: r`La fonction $f(x)=x^2-4x+3$ est convexe sur $\mathbb{R}$. Déterminer son minimum global.`, type: "numeric", answer: { type: "numeric", value: -1 }, difficulty: 1 },
    { title: r`Maximum d'une fonction convexe sur un segment`, prompt: r`Vrai ou faux : si $f$ est convexe sur un segment $[a,b]$, alors son maximum sur $[a,b]$ est atteint en $a$ ou en $b$. Répondre par « vrai » ou par « faux ».`, type: "short", answer: { type: "short", accepted: ["vrai"] }, difficulty: 1 },
    { title: r`Minimum global de $x+\dfrac1x$`, prompt: r`La fonction $f(x)=x+\dfrac1x$ est convexe sur $]0,+\infty[$. Déterminer son minimum global sur $]0,+\infty[$.`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 1 },
    { title: r`Reconnaître des fonctions convexes`, prompt: r`Parmi les fonctions suivantes, lesquelles sont convexes sur l'intervalle indiqué ?`, type: "multi", options: [r`$f(x)=x^2$ sur $\mathbb{R}$`, r`$f(x)=\dfrac1x$ sur $]0,+\infty[$`, r`$f(x)=\sqrt{x}$ sur $]0,+\infty[$`, r`$f(x)=\ln x$ sur $]0,+\infty[$`], answer: { type: "multi", correct: [0, 1] }, difficulty: 2 },
    { title: r`Fonction concave sur $]0,+\infty[$`, prompt: r`Parmi les fonctions suivantes, laquelle est concave sur $]0,+\infty[$ ?`, type: "qcm", options: [r`$f(x)=x^2$`, r`$f(x)=\ln x$`, r`$f(x)=e^x$`, r`$f(x)=\dfrac1x$`], answer: { type: "qcm", correct: [1] }, difficulty: 2 },
    { title: r`Minimum global de $x^2-6x+5$`, prompt: r`Déterminer le minimum global de $f(x)=x^2-6x+5$ sur $\mathbb{R}$.`, type: "numeric", answer: { type: "numeric", value: -4 }, difficulty: 2 },
    { title: r`Stricte convexité et dérivée nulle`, prompt: r`Vrai ou faux : si $f$ est strictement convexe sur un intervalle $I$ et si $f'(c)=0$ pour un $c\in I$, alors $c$ est l'unique point où $f$ atteint son minimum global sur $I$. Répondre par « vrai » ou par « faux ».`, type: "short", answer: { type: "short", accepted: ["vrai"] }, difficulty: 2 },
    { title: r`Minimum de $x^2+\dfrac{54}{x}$`, prompt: r`Pour $x>0$, on pose $f(x)=x^2+\dfrac{54}{x}$. Déterminer le minimum global de $f$ sur $]0,+\infty[$.`, type: "numeric", answer: { type: "numeric", value: 27 }, difficulty: 3 },
    { title: r`Propriétés des fonctions concaves`, prompt: r`Parmi les affirmations suivantes portant sur une fonction concave, lesquelles sont vraies ?`, type: "multi", options: [r`Si $f$ est concave sur $I$, tout maximum local de $f$ sur $I$ est un maximum global.`, r`Si $f$ est concave sur $[a,b]$, son minimum sur $[a,b]$ est atteint en $a$ ou en $b$.`, r`Toute fonction concave sur $I$ est décroissante sur $I$.`, r`Si $f$ est strictement concave et $f'(c)=0$, alors $c$ est l'unique maximum global de $f$.`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 3 },
    { title: r`Point de minimum de $x^2+\dfrac{16}{x}$`, prompt: r`La fonction $f(x)=x^2+\dfrac{16}{x}$ est strictement convexe sur $]0,+\infty[$. En quel réel $x$ atteint-elle son minimum global sur $]0,+\infty[$ ?`, type: "qcm", options: [r`$1$`, r`$4$`, r`$2$`, r`$8$`], answer: { type: "qcm", correct: [2] }, difficulty: 3 },
    { title: r`Minimum de $x^4-4x^3$ sur $[2,+\infty[$`, prompt: r`La fonction $f(x)=x^4-4x^3$ est convexe sur $[2,+\infty[$. Déterminer son minimum global sur $[2,+\infty[$.`, type: "numeric", answer: { type: "numeric", value: -27 }, difficulty: 3 },
    { title: r`Majoration par les valeurs aux bornes`, prompt: r`Vrai ou faux : si $f$ est convexe sur $[a,b]$, alors pour tout $x\in[a,b]$, on a $f(x)\le\max\left(f(a),f(b)\right)$. Répondre par « vrai » ou par « faux ».`, type: "short", answer: { type: "short", accepted: ["vrai"] }, difficulty: 4 },
    { title: r`Maximum de $x^2-4x+1$ sur $[0,3]$`, prompt: r`La fonction $f(x)=x^2-4x+1$ est convexe sur $\mathbb{R}$. Déterminer son maximum sur $[0,3]$.`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 4 },
    { title: r`Propriétés d'optimisation des fonctions convexes`, prompt: r`Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`Si $f$ est convexe sur $I$, tout minimum local de $f$ sur $I$ est un minimum global.`, r`Si $f$ est strictement convexe sur $I$ et $f'(c)=0$, alors $f(c)$ est l'unique minimum global de $f$ sur $I$.`, r`Si $f$ est convexe sur $[a,b]$, alors pour tout $x\in[a,b]$, $f(x)\le\max\left(f(a),f(b)\right)$.`, r`Si $f$ est convexe sur $[a,b]$, alors son minimum sur $[a,b]$ est nécessairement atteint en $a$ ou en $b$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 4 },
    { title: r`Maximum de $x+\dfrac1x$ sur $\left[\dfrac12,2\right]$`, prompt: r`La fonction $f(x)=x+\dfrac1x$ est convexe sur $]0,+\infty[$. Déterminer son maximum sur $\left[\dfrac12,2\right]$.`, type: "qcm", options: [r`$2$`, r`$\dfrac{17}{8}$`, r`$\dfrac94$`, r`$\dfrac52$`], answer: { type: "qcm", correct: [3] }, difficulty: 4 },
    { title: r`Minimum de $x^2-2\ln x$`, prompt: r`Pour $x>0$, on pose $f(x)=x^2-2\ln x$. Déterminer le minimum global de $f$ sur $]0,+\infty[$.`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 5 },
    { title: r`Minimum d'une fonction concave sur un segment`, prompt: r`Vrai ou faux : si $f$ est concave sur un segment $[a,b]$, alors son minimum sur $[a,b]$ est atteint en $a$ ou en $b$. Répondre par « vrai » ou par « faux ».`, type: "short", answer: { type: "short", accepted: ["vrai"] }, difficulty: 5 },
    { title: r`Paramètre pour un minimum imposé`, prompt: r`Soit $a>0$ et $f(x)=x^2+\dfrac{a}{x}$ pour $x>0$. La fonction $f$ est strictement convexe sur $]0,+\infty[$ et son minimum global vaut $12$. Déterminer $a$.`, type: "numeric", answer: { type: "numeric", value: 16 }, difficulty: 6 },
    { title: r`Exemples d'optimisation par convexité`, prompt: r`Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`$f(x)=-\sin x$ est convexe sur $[0,\pi]$ et son maximum sur $[0,\pi]$ vaut $0$.`, r`$f(x)=\ln x-x$ est concave sur $]0,+\infty[$ et admet en $1$ son maximum global, égal à $-1$.`, r`$f(x)=x^3-3x$ est convexe sur $[1,+\infty[$ et son minimum sur $[1,+\infty[$ vaut $-2$.`, r`$f(x)=\sqrt{x}$ est convexe sur $[0,+\infty[$ et son maximum sur $[0,4]$ est atteint en $4$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 6 },
  ],
  "tle-derivation-convexite-p9-s0": [
    { title: r`Dérivée de $\sin(3x+1)$`, prompt: r`Quelle est la dérivée de la fonction définie par $f(x)=\sin(3x+1)$ ?`, type: "qcm", options: [r`$\cos(3x+1)$`, r`$3\cos(3x+1)$`, r`$-3\cos(3x+1)$`, r`$3\cos(3x)$`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Dérivée de $e^{2x}$ en $0$`, prompt: r`On pose $f(x)=e^{2x}$. Déterminer $f'(0)$.`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 1 },
    { title: r`La règle $(uv)'=u'v'$ est-elle correcte ?`, prompt: r`Vrai ou faux : pour toutes fonctions $u$ et $v$ dérivables, on a $(uv)'=u'v'$. Répondre par « vrai » ou par « faux ».`, type: "short", answer: { type: "short", accepted: ["faux"] }, difficulty: 1 },
    { title: r`Dérivée de $(3x+1)^5$ en $0$`, prompt: r`On pose $f(x)=(3x+1)^5$. Déterminer $f'(0)$.`, type: "numeric", answer: { type: "numeric", value: 15 }, difficulty: 1 },
    { title: r`Reconnaître des dérivées correctes`, prompt: r`Parmi les égalités suivantes, lesquelles sont correctes pour tout $x$ du domaine considéré ?`, type: "multi", options: [r`$\left(\sin(3x+1)\right)'=3\cos(3x+1)$`, r`$\left(e^{x^2}\right)'=2x e^{x^2}$`, r`$\left(e^{x^2}\right)'=e^{x^2}$`, r`$\left(x^2 e^x\right)'=2x e^x$`], answer: { type: "multi", correct: [0, 1] }, difficulty: 2 },
    { title: r`Dérivée de $\sqrt{x^2+1}$`, prompt: r`Quelle est la dérivée de la fonction définie par $f(x)=\sqrt{x^2+1}$ ?`, type: "qcm", options: [r`$\dfrac{x}{\sqrt{x^2+1}}$`, r`$\dfrac{2x}{\sqrt{x^2+1}}$`, r`$\dfrac{x}{2\sqrt{x^2+1}}$`, r`$\dfrac{1}{2\sqrt{x^2+1}}$`], answer: { type: "qcm", correct: [0] }, difficulty: 2 },
    { title: r`Dérivée de $\dfrac1x$ en $2$`, prompt: r`On pose $f(x)=\dfrac1x$ pour $x\neq0$. Déterminer $f'(2)$.`, type: "numeric", answer: { type: "numeric", value: -0.25 }, difficulty: 2 },
    { title: r`Dérivabilité de $\sqrt{x^2}$ en $0$`, prompt: r`Vrai ou faux : la fonction définie par $f(x)=\sqrt{x^2}$ est dérivable en $0$. Répondre par « vrai » ou par « faux ».`, type: "short", answer: { type: "short", accepted: ["faux"] }, difficulty: 2 },
    { title: r`Dérivée de $x^{-2}$ en $1$`, prompt: r`On pose $f(x)=\dfrac{1}{x^2}$ pour $x\neq0$. Déterminer $f'(1)$.`, type: "numeric", answer: { type: "numeric", value: -2 }, difficulty: 3 },
    { title: r`Domaine de validité des formules de dérivation`, prompt: r`Parmi les affirmations suivantes, lesquelles sont correctes ?`, type: "multi", options: [r`Pour $u>0$, $\left(\sqrt u\right)'=\dfrac{u'}{2\sqrt u}$.`, r`Pour tout réel $x$, $\left(x^{-2}\right)'=-2x^{-3}$.`, r`Pour tout $x\neq0$, $\left(\sqrt{x^2}\right)'=\dfrac{x}{\sqrt{x^2}}$.`, r`Pour $u$ dérivable et $n<0$, $\left(u^n\right)'=nu^{n-1}u'$ sur tout intervalle où $u\neq0$.`], answer: { type: "multi", correct: [0, 2, 3] }, difficulty: 3 },
    { title: r`Reconnaître un point d'inflexion en $0$`, prompt: r`Parmi les fonctions suivantes, laquelle admet un point d'inflexion d'abscisse $0$ ?`, type: "qcm", options: [r`$f(x)=x^4$`, r`$f(x)=\dfrac1x$`, r`$f(x)=x^3$`, r`$f(x)=x^2$`], answer: { type: "qcm", correct: [2] }, difficulty: 3 },
    { title: r`Point d'inflexion de $x e^x$`, prompt: r`La courbe de la fonction définie par $f(x)=x e^x$ admet un point d'inflexion. Déterminer l'abscisse de ce point.`, type: "numeric", answer: { type: "numeric", value: -2 }, difficulty: 3 },
    { title: r`$f''(a)=0$ suffit-il pour un point d'inflexion ?`, prompt: r`Vrai ou faux : si $f''(a)=0$, alors la courbe de $f$ admet un point d'inflexion d'abscisse $a$. Répondre par « vrai » ou par « faux ».`, type: "short", answer: { type: "short", accepted: ["faux"] }, difficulty: 4 },
    { title: r`Point d'inflexion de $x^3-3x^2+2$`, prompt: r`La courbe de la fonction définie par $f(x)=x^3-3x^2+2$ admet un point d'inflexion. Déterminer son abscisse.`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 4 },
    { title: r`Convexité et points d'inflexion : vrai ou faux`, prompt: r`Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`Si $f''(x)>0$ pour tout $x\in I$, alors $f$ est strictement convexe sur $I$.`, r`Si $f''(0)=0$, alors la courbe de $f$ admet un point d'inflexion en $0$.`, r`Si $f''$ change de signe en $a$ et si $f$ est définie en $a$, alors la courbe de $f$ admet un point d'inflexion en $a$.`, r`Pour $f(x)=x^4$, on a $f''(0)=0$ et la courbe admet un point d'inflexion en $0$.`], answer: { type: "multi", correct: [0, 2] }, difficulty: 4 },
    { title: r`Inégalités de tangente : laquelle est vraie ?`, prompt: r`Parmi les inégalités suivantes, laquelle est vraie pour tout $x$ de l'intervalle indiqué ?`, type: "qcm", options: [r`$\ln x\le x-1$ pour tout $x>0$`, r`$\ln x\ge x-1$ pour tout $x>0$`, r`$e^x\ge1+x+\dfrac{x^2}{2}$ pour tout réel $x$`, r`$\sin x\le x$ pour tout $x\in[-\pi,\pi]$`], answer: { type: "qcm", correct: [0] }, difficulty: 4 },
    { title: r`Nombre de points d'inflexion de $x^4-2x^3$`, prompt: r`Combien de points d'inflexion la courbe de la fonction définie par $f(x)=x^4-2x^3$ admet-elle ?`, type: "qcm", options: [r`$0$`, r`$1$`, r`$2$`, r`$3$`], answer: { type: "qcm", correct: [2] }, difficulty: 5 },
    { title: r`Domaine de l'inégalité $e^x\ge1+x+\dfrac{x^2}{2}$`, prompt: r`Vrai ou faux : l'inégalité $e^x\ge1+x+\dfrac{x^2}{2}$ est vraie pour tout réel $x$. Répondre par « vrai » ou par « faux ».`, type: "short", answer: { type: "short", accepted: ["faux"] }, difficulty: 5 },
    { title: r`Paramètre pour un point d'inflexion en $1$`, prompt: r`La courbe de la fonction définie par $f(x)=x^3+ax^2+3x$ admet un point d'inflexion d'abscisse $1$. Déterminer $a$.`, type: "numeric", answer: { type: "numeric", value: -3 }, difficulty: 6 },
    { title: r`Pièges sur les domaines et les inégalités`, prompt: r`Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`La fonction $f(x)=\lvert x\rvert$ est dérivable en $0$ car $\sqrt{x^2}=x$.`, r`L'inégalité $\sin x\le x$ est vraie pour tout $x\in[0,\pi]$ et fausse en $x=-\dfrac{\pi}{2}$.`, r`L'inégalité $\ln(1+x)\ge x-\dfrac{x^2}{2}$ est vraie pour tout $x\in]-1,0[$.`, r`La fonction $f(x)=x^3$ vérifie $f''(0)=0$ et sa courbe admet un point d'inflexion en $0$.`], answer: { type: "multi", correct: [1, 3] }, difficulty: 6 },
  ],
  "tle-derivation-convexite-methodes-s0": [
    { title: r`Dérivée de la racine carrée d'un polynôme`, prompt: r`La fonction $f$ est définie sur $\mathbb{R}$ par $f(x)=\sqrt{x^2+1}$. Quelle est l'expression de $f'(x)$ ?`, type: "qcm", options: [r`$\dfrac{1}{2\sqrt{x^2+1}}$`, r`$\dfrac{x}{\sqrt{x^2+1}}$`, r`$\dfrac{2x}{\sqrt{x^2+1}}$`, r`$\dfrac{x}{2\sqrt{x^2+1}}$`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Dérivée en 1 d'une puissance d'une fonction affine`, prompt: r`On considère la fonction $f$ définie sur $\mathbb{R}$ par $f(x)=(2x+1)^3$. Calculer $f'(1)$.`, type: "numeric", answer: { type: "numeric", value: 54 }, difficulty: 1 },
    { title: r`Coefficient de la dérivée de cos(2x)`, prompt: r`La fonction $f$ définie sur $\mathbb{R}$ par $f(x)=\cos(2x)$ a pour dérivée $f'(x)=a\sin(2x)$. Que vaut le réel $a$ ? Répondre par un entier.`, type: "short", answer: { type: "short", accepted: ["-2"] }, difficulty: 1 },
    { title: r`Dérivée factorisée d'une puissance quatrième`, prompt: r`On considère la fonction $f$ définie sur $\mathbb{R}$ par $f(x)=(x^2+1)^4$. Exprimer $f'(x)$ sous forme factorisée.`, type: "expression", answer: { type: "expression", expected: "8*x*(x^2+1)^3", variable: "x" }, difficulty: 1 },
    { title: r`Dérivée de l'exponentielle d'un carré`, prompt: r`La fonction $f$ est définie sur $\mathbb{R}$ par $f(x)=e^{x^2}$. Quelle est l'expression de $f'(x)$ ?`, type: "qcm", options: [r`$e^{x^2}$`, r`$2e^{x^2}$`, r`$2x\,e^{x^2}$`, r`$x^2e^{x^2}$`], answer: { type: "qcm", correct: [2] }, difficulty: 2 },
    { title: r`Dérivée en 5 d'une racine carrée affine`, prompt: r`La fonction $f$ est définie sur $]-\frac13\,;\,+\infty[$ par $f(x)=\sqrt{3x+1}$. Calculer $f'(5)$.`, type: "numeric", answer: { type: "numeric", value: 0.375 }, difficulty: 2 },
    { title: r`Quatre dérivées de composées à vérifier`, prompt: r`Parmi les égalités suivantes portant sur des dérivées de fonctions composées, lesquelles sont exactes ?`, type: "multi", options: [r`$(\cos(3x))'=-3\sin(3x)$`, r`$(e^{-x})'=e^{-x}$`, r`$((2x+1)^5)'=10(2x+1)^4$`, r`$(\sqrt{x^2+4})'=\dfrac{2x}{\sqrt{x^2+4}}$`], answer: { type: "multi", correct: [0, 2] }, difficulty: 2 },
    { title: r`Dérivée en zéro d'une puissance quatrième`, prompt: r`On considère la fonction $f$ définie sur $\mathbb{R}$ par $f(x)=(3-2x)^4$. Que vaut $f'(0)$ ? Répondre par un entier.`, type: "short", answer: { type: "short", accepted: ["-216"] }, difficulty: 2 },
    { title: r`Dérivée en 2 d'un cube de trinôme`, prompt: r`On considère la fonction $f$ définie sur $\mathbb{R}$ par $f(x)=(x^2-3x+1)^3$. Calculer $f'(2)$.`, type: "numeric", answer: { type: "numeric", value: 3 }, difficulty: 3 },
    { title: r`Dérivée du cosinus d'un carré`, prompt: r`On considère la fonction $f$ définie sur $\mathbb{R}$ par $f(x)=\cos(x^2)$. Exprimer $f'(x)$.`, type: "expression", answer: { type: "expression", expected: "-2*x*sin(x^2)", variable: "x" }, difficulty: 3 },
    { title: r`Dérivée de l'inverse d'une racine carrée`, prompt: r`La fonction $f$ est définie sur $]-\frac12\,;\,+\infty[$ par $f(x)=\dfrac{1}{\sqrt{2x+1}}$. Quelle est l'expression de $f'(x)$ ?`, type: "qcm", options: [r`$\dfrac{1}{2(2x+1)\sqrt{2x+1}}$`, r`$-\dfrac{1}{(2x+1)\sqrt{2x+1}}$`, r`$-\dfrac{1}{2\sqrt{2x+1}}$`, r`$\dfrac{2}{(2x+1)\sqrt{2x+1}}$`], answer: { type: "qcm", correct: [1] }, difficulty: 3 },
    { title: r`Propriétés de la dérivation d'une racine carrée`, prompt: r`Parmi les affirmations suivantes sur la dérivation de $\sqrt{u}$ et de la fonction racine carrée, lesquelles sont vraies ?`, type: "multi", options: [r`Si $u$ est dérivable et strictement positive sur $I$, alors $\sqrt{u}$ est dérivable sur $I$ et $(\sqrt{u})'=\dfrac{u'}{2\sqrt{u}}$.`, r`Pour $f(x)=\sqrt{x^2+1}$ sur $\mathbb{R}$, on a $f'(x)=\dfrac{x}{\sqrt{x^2+1}}$.`, r`Pour $f(x)=\sqrt{x^2+1}$ sur $\mathbb{R}$, on a $f'(x)=\dfrac{2x}{\sqrt{x^2+1}}$.`, r`La fonction $x\mapsto\sqrt{x}$ est dérivable en $0$.`], answer: { type: "multi", correct: [0, 1] }, difficulty: 3 },
    { title: r`Dérivée d'une puissance négative de fonction affine`, prompt: r`La fonction $f$ est définie pour $x\ne-\frac23$ par $f(x)=\dfrac{1}{(3x+2)^2}$. Exprimer $f'(x)$ sous la forme d'un quotient.`, type: "expression", answer: { type: "expression", expected: "-6/(3*x+2)^3", variable: "x" }, difficulty: 4 },
    { title: r`Dérivée en 2 d'une puissance quatrième`, prompt: r`On considère la fonction $f$ définie sur $\mathbb{R}$ par $f(x)=(x^3-3x)^4$. Calculer $f'(2)$.`, type: "numeric", answer: { type: "numeric", value: 288 }, difficulty: 4 },
    { title: r`Dérivée du carré d'une fonction homographique`, prompt: r`La fonction $f$ est définie pour $x\ne1$ par $f(x)=\left(\dfrac{x+1}{x-1}\right)^2$. Quelle est l'expression de $f'(x)$ ?`, type: "qcm", options: [r`$\dfrac{-4(x+1)}{(x-1)^3}$`, r`$\dfrac{-4(x+1)}{(x-1)^2}$`, r`$\dfrac{2(x+1)}{(x-1)^3}$`, r`$\dfrac{-2(x+1)}{(x-1)^3}$`], answer: { type: "qcm", correct: [0] }, difficulty: 4 },
    { title: r`Dérivée d'une racine carrée de trinôme`, prompt: r`On considère la fonction $f$ définie sur $\mathbb{R}$ par $f(x)=\sqrt{x^2+x+1}$. Exprimer $f'(x)$.`, type: "expression", answer: { type: "expression", expected: "(2*x+1)/(2*sqrt(x^2+x+1))", variable: "x" }, difficulty: 4 },
    { title: r`Dérivée en 1 d'une puissance cinquième`, prompt: r`On considère la fonction $f$ définie sur $\mathbb{R}$ par $f(x)=(x^2+3x+1)^5$. Calculer $f'(1)$.`, type: "numeric", answer: { type: "numeric", value: 15625 }, difficulty: 5 },
    { title: r`Domaine de dérivabilité d'une racine carrée`, prompt: r`On considère la fonction $f$ définie par $f(x)=\sqrt{x^2-3x+2}$. Sur quel ensemble $f$ est-elle dérivable ?`, type: "qcm", options: [r`$\mathbb{R}$`, r`$]-\infty\,;\,1[\cup]2\,;\,+\infty[$`, r`$[1\,;\,2]$`, r`$]1\,;\,2[$`], answer: { type: "qcm", correct: [1] }, difficulty: 5 },
    { title: r`Dérivée en 2 d'un cube de quotient`, prompt: r`On considère la fonction $f$ définie pour $x\ne0$ par $f(x)=\left(\dfrac{x^2+1}{x}\right)^3$. Calculer $f'(2)$.`, type: "numeric", answer: { type: "numeric", value: 14.0625 }, difficulty: 6 },
    { title: r`Dérivée d'un produit exponentielle-cosinus`, prompt: r`La fonction $f$ est définie sur $\mathbb{R}$ par $f(x)=e^{x}\cos(2x)$. Quelle est l'expression de $f'(x)$ ?`, type: "qcm", options: [r`$e^x(\cos(2x)-2\sin(2x))$`, r`$e^x(\cos(2x)+2\sin(2x))$`, r`$-2e^x\sin(2x)$`, r`$e^x\cos(2x)-e^x\sin(2x)$`], answer: { type: "qcm", correct: [0] }, difficulty: 6 },
  ],
  "tle-derivation-convexite-p11-s0": [
    { title: r`Formule de la réciproque`, prompt: r`Si $f$ est dérivable, strictement monotone et $f'\neq0$ sur un intervalle $I$, que vaut $(f^{-1})'(y)$ pour $y\in f(I)$ ?`, type: "qcm", options: [r`$f'\big(f^{-1}(y)\big)$`, r`$\dfrac{1}{f'\big(f^{-1}(y)\big)}$`, r`$-\dfrac{1}{f'\big(f^{-1}(y)\big)}$`, r`$\dfrac{1}{f'(y)}$`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Dérivée de la racine en 4`, prompt: r`Quelle est la valeur de la dérivée de $y\mapsto\sqrt{y}$ en $y=4$ ?`, type: "numeric", answer: { type: "numeric", value: 0.25 }, difficulty: 1 },
    { title: r`Réciproque du cube en zéro`, prompt: r`La fonction réciproque de $f(x)=x^3$ est dérivable en $0$. Répondre oui ou non.`, type: "short", answer: { type: "short", accepted: ["non"] }, difficulty: 1 },
    { title: r`Dérivées usuelles`, prompt: r`Lesquelles des égalités suivantes sont vraies pour $x>0$ ?`, type: "multi", options: [r`$(\ln x)'=\dfrac{1}{x}$`, r`$(\sqrt{x})'=\dfrac{1}{2\sqrt{x}}$`, r`$(x^r)'=r\,x^{r-1}$ pour tout réel $r$`, r`$(e^x)'=x\,e^{x-1}$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 1 },
    { title: r`Puissance irrationnelle`, prompt: r`Quelle est la dérivée de $x\mapsto x^{\sqrt2}$ sur $]0\,;\,+\infty[$ ?`, type: "qcm", options: [r`$x^{\sqrt2-1}$`, r`$\sqrt2\,x^{\sqrt2}$`, r`$\sqrt2\,x^{\sqrt2-1}$`, r`$(\sqrt2-1)x^{\sqrt2}$`], answer: { type: "qcm", correct: [2] }, difficulty: 2 },
    { title: r`Dérivée du logarithme en e`, prompt: r`Quelle est la valeur de $(\ln)'(e)$ ?`, type: "qcm", options: [r`$0$`, r`$1$`, r`$e$`, r`$\dfrac{1}{e}$`], answer: { type: "qcm", correct: [3] }, difficulty: 2 },
    { title: r`Réciproque de x cube plus x en 2`, prompt: r`Soit $f(x)=x^3+x$. Quelle est la valeur de $(f^{-1})'(2)$ ?`, type: "numeric", answer: { type: "numeric", value: 0.25 }, difficulty: 2 },
    { title: r`Racine carrée réciproque`, prompt: r`La fonction $f(x)=x^2$ est dérivable et strictement croissante sur $]0\,;\,+\infty[$ avec $f'(x)=2x\neq0$. Sa réciproque vérifie-t-elle $(f^{-1})'(y)=\dfrac{1}{2\sqrt{y}}$ pour $y>0$ ? Répondre oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 2 },
    { title: r`Hypothèses du théorème`, prompt: r`Lesquelles des conditions sont nécessaires pour appliquer la formule de dérivation de $f^{-1}$ sur $I$ ?`, type: "multi", options: [r`$f$ est dérivable sur $I$`, r`$f$ est strictement monotone sur $I$`, r`$f'(x)\neq0$ pour tout $x$ de $I$`, r`$f''(x)>0$ pour tout $x$ de $I$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 3 },
    { title: r`Réciproque d'un carré décalé`, prompt: r`Soit $f(x)=x^2+2x$ sur $]-1\,;\,+\infty[$. Quelle est la valeur de $(f^{-1})'(0)$ ?`, type: "numeric", answer: { type: "numeric", value: 0.5 }, difficulty: 3 },
    { title: r`Logarithme et exponentielle`, prompt: r`Soit $f(x)=e^x$. La fonction $f^{-1}=\ln$ est dérivable sur $]0\,;\,+\infty[$. Que vaut $(\ln)'(5)$ ?`, type: "qcm", options: [r`$\dfrac{1}{5}$`, r`$5$`, r`$e^5$`, r`$\ln 5$`], answer: { type: "qcm", correct: [0] }, difficulty: 3 },
    { title: r`Réciproque de x cube plus deux x`, prompt: r`Soit $f(x)=x^3+2x$. Quelle est la valeur de $(f^{-1})'(3)$ ?`, type: "numeric", answer: { type: "numeric", value: 0.2 }, difficulty: 3 },
    { title: r`Réciproque de x plus logarithme`, prompt: r`Soit $f(x)=x+\ln x$ sur $]0\,;\,+\infty[$. La fonction $f^{-1}$ est dérivable en $1$ et vérifie-t-elle $(f^{-1})'(1)=\dfrac{1}{2}$ ? Répondre oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 4 },
    { title: r`Propriétés de la réciproque`, prompt: r`Lesquelles des affirmations suivantes sont vraies ?`, type: "multi", options: [r`Si $f(x)=e^x$, alors $(\ln)'(y)=\dfrac{1}{y}$ pour $y>0$.`, r`La dérivée de $y\mapsto\sqrt{y}$ vaut $\dfrac{1}{2\sqrt{y}}$ pour $y>0$.`, r`Pour tout réel $r$ et tout $x>0$, la dérivée de $x^r$ est $r\,x^{r-1}$.`, r`La réciproque d'une fonction dérivable est toujours dérivable.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 4 },
    { title: r`Réciproque du cube en 8`, prompt: r`Soit $f(x)=x^3$. La fonction $f^{-1}(y)=\sqrt[3]{y}$ est dérivable pour $y\neq0$ et vérifie-t-elle $(f^{-1})'(8)=\dfrac{1}{12}$ ? Répondre oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 4 },
    { title: r`Réciproque de x puissance cinq plus x`, prompt: r`Soit $f(x)=x^5+x$. Quelle est la valeur de $(f^{-1})'(2)$ ?`, type: "qcm", options: [r`$6$`, r`$\dfrac{1}{6}$`, r`$\dfrac{1}{5}$`, r`$2$`], answer: { type: "qcm", correct: [1] }, difficulty: 4 },
    { title: r`Réciproque de x plus racine de x`, prompt: r`Soit $f(x)=x+\sqrt{x}$ sur $]0\,;\,+\infty[$. Quelle est la valeur de $(f^{-1})'(6)$ ?`, type: "numeric", answer: { type: "numeric", value: 0.8 }, difficulty: 5 },
    { title: r`Réciproque en zéro`, prompt: r`La fonction $f(x)=x^3+x$ est une bijection dérivable de $\mathbb{R}$ sur $\mathbb{R}$. Sa réciproque vérifie-t-elle $(f^{-1})'(0)=1$ ? Répondre oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 5 },
    { title: r`Dérivée de la réciproque`, prompt: r`Lesquelles des affirmations suivantes sont vraies ?`, type: "multi", options: [r`Si $f(x)=e^x$, alors $(\ln)'(y)=\dfrac{1}{e^{\ln y}}=\dfrac{1}{y}$ pour $y>0$.`, r`Si $f$ est dérivable et strictement monotone sur $I$ avec $f'(x)\neq0$, alors $f^{-1}$ est dérivable sur $f(I)$.`, r`Pour $f(x)=x^3$, on a $(f^{-1})'(0)=\dfrac{1}{3}$.`, r`Si $f(x)=x^2$ sur $]0\,;\,+\infty[$, alors $(f^{-1})'(4)=\dfrac{1}{4}$.`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 6 },
    { title: r`Puissances réelles et réciproques`, prompt: r`Lesquelles des affirmations suivantes sont vraies ?`, type: "multi", options: [r`Pour tout réel $r$ et tout $x>0$, $(x^r)'=r\,x^{r-1}$.`, r`Pour $x>0$, la dérivée de $x^{\sqrt2}$ est $\sqrt2\,x^{\sqrt2}$.`, r`Si $f(x)=x^3+x$, alors $f^{-1}$ est dérivable en $2$ et $(f^{-1})'(2)=\dfrac{1}{4}$.`, r`La fonction $x\mapsto\sqrt{x}$ est dérivable en $0$.`], answer: { type: "multi", correct: [0, 2] }, difficulty: 6 },
  ],
  "tle-derivation-convexite-p11-s1": [
    { title: r`Formule de Leibniz`, prompt: r`Quelle est la formule de Leibniz donnant $(uv)^{(n)}$ ?`, type: "qcm", options: [r`$\displaystyle\sum_{k=0}^{n}\binom{n}{k}u^{(k)}v^{(k)}$`, r`$\displaystyle\sum_{k=0}^{n}\binom{n}{k}u^{(k)}v^{(n-k)}$`, r`$\displaystyle\sum_{k=0}^{n}\binom{n}{k}u^{(n-k)}v^{(n-k)}$`, r`$\displaystyle\sum_{k=0}^{n}\binom{n}{k}u^{(k)}v^{(n+k)}$`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Exponentielle double dérivée`, prompt: r`Quelle est la valeur de $f'''(0)$ pour $f(x)=e^{2x}$ ?`, type: "numeric", answer: { type: "numeric", value: 8 }, difficulty: 1 },
    { title: r`Dérivée cinquième d'un monôme`, prompt: r`La dérivée cinquième de $f(x)=x^4$ est-elle nulle sur $\mathbb{R}$ ? Répondre oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 1 },
    { title: r`Dérivées n-ièmes usuelles`, prompt: r`Lesquelles des égalités suivantes sont vraies ?`, type: "multi", options: [r`$(e^x)^{(n)}=e^x$ pour tout $n\geq0$`, r`$(x^n)^{(n)}=n!$ pour tout $n\geq1$`, r`$(\ln x)'=\dfrac{1}{x}$ pour $x>0$`, r`$(\sin x)''=\sin x$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 1 },
    { title: r`Produit x carré exponentielle`, prompt: r`Quelle est la valeur de $f''(0)$ pour $f(x)=x^2e^x$ ?`, type: "qcm", options: [r`$0$`, r`$1$`, r`$2$`, r`$6$`], answer: { type: "qcm", correct: [2] }, difficulty: 2 },
    { title: r`Dérivée seconde du logarithme`, prompt: r`Quelle est la dérivée seconde de $f(x)=\ln x$ sur $]0\,;\,+\infty[$ ?`, type: "qcm", options: [r`$\dfrac{1}{x}$`, r`$-\dfrac{1}{x}$`, r`$\dfrac{1}{x^2}$`, r`$-\dfrac{1}{x^2}$`], answer: { type: "qcm", correct: [3] }, difficulty: 2 },
    { title: r`Produit x exponentielle`, prompt: r`Quelle est la valeur de $f'''(0)$ pour $f(x)=xe^x$ ?`, type: "numeric", answer: { type: "numeric", value: 3 }, difficulty: 2 },
    { title: r`Cycle du cosinus`, prompt: r`Pour $f(x)=\cos x$, a-t-on $f^{(4)}(x)=\cos x$ ? Répondre oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 2 },
    { title: r`Formules de dérivées n-ièmes`, prompt: r`Lesquelles des formules suivantes sont vraies pour $n\geq1$ ?`, type: "multi", options: [r`$(xe^x)^{(n)}=(x+n)e^x$`, r`$(x^2e^x)^{(n)}=e^x\big(x^2+2nx+n(n-1)\big)$`, r`$(\ln x)^{(n)}=\dfrac{(-1)^{n-1}(n-1)!}{x^n}$`, r`$(e^{2x})^{(n)}=2^{n+1}e^{2x}$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 3 },
    { title: r`Leibniz pour x cube exponentielle`, prompt: r`Quelle est la valeur de $f^{(4)}(0)$ pour $f(x)=x^3e^x$ ?`, type: "numeric", answer: { type: "numeric", value: 24 }, difficulty: 3 },
    { title: r`Cinquième dérivée en zéro`, prompt: r`Que vaut $f^{(5)}(0)$ pour $f(x)=xe^x$ ?`, type: "qcm", options: [r`$5$`, r`$120$`, r`$1$`, r`$0$`], answer: { type: "qcm", correct: [0] }, difficulty: 3 },
    { title: r`Troisième dérivée en zéro`, prompt: r`Quelle est la valeur de $f^{(3)}(0)$ pour $f(x)=x^2e^x$ ?`, type: "numeric", answer: { type: "numeric", value: 6 }, difficulty: 3 },
    { title: r`Quatrième dérivée du logarithme`, prompt: r`Pour $f(x)=\ln x$, a-t-on $f^{(4)}(1)=-6$ ? Répondre oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 4 },
    { title: r`Propriétés de Leibniz`, prompt: r`Lesquelles des affirmations suivantes sont vraies ?`, type: "multi", options: [r`Si $u$ et $v$ sont $n$ fois dérivables, alors $(uv)^{(n)}=\displaystyle\sum_{k=0}^{n}\binom{n}{k}u^{(k)}v^{(n-k)}$.`, r`Pour $f(x)=x^2e^x$, $f^{(n)}(x)=e^x\big(x^2+2nx+n(n-1)\big)$ pour tout $n\geq0$.`, r`Pour $f(x)=\ln x$, $f^{(n)}(x)=\dfrac{(-1)^{n-1}(n-1)!}{x^n}$ pour $n\geq1$.`, r`La dérivée $n$-ième d'un produit vérifie toujours $(uv)^{(n)}=u^{(n)}v^{(n)}$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 4 },
    { title: r`Dérivée troisième en zéro`, prompt: r`Pour $f(x)=x^3e^x$, a-t-on $f^{(3)}(0)=6$ ? Répondre oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 4 },
    { title: r`Dixième dérivée en zéro`, prompt: r`Que vaut $f^{(10)}(0)$ pour $f(x)=x^2e^x$ ?`, type: "qcm", options: [r`$90$`, r`$100$`, r`$20$`, r`$0$`], answer: { type: "qcm", correct: [0] }, difficulty: 4 },
    { title: r`Cinquième dérivée de x cube exponentielle`, prompt: r`Quelle est la valeur de $f^{(5)}(0)$ pour $f(x)=x^3e^x$ ?`, type: "numeric", answer: { type: "numeric", value: 60 }, difficulty: 5 },
    { title: r`Sixième dérivée en zéro`, prompt: r`Pour $f(x)=x^4e^x$, a-t-on $f^{(6)}(0)=360$ ? Répondre oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 5 },
    { title: r`Leibniz avec un monôme de degré 3`, prompt: r`Lesquelles des affirmations suivantes sont vraies ?`, type: "multi", options: [r`Pour $f(x)=x^3e^x$, $f^{(n)}(x)=e^x\big(x^3+3nx^2+3n(n-1)x+n(n-1)(n-2)\big)$.`, r`Pour $f(x)=x^3e^x$, $f^{(5)}(0)=20$.`, r`Pour $n\geq1$, la dérivée $n$-ième de $\ln x$ est $(-1)^{n-1}(n-1)!x^{-n}$.`, r`La dérivée $n$-ième de $e^{2x}$ est $2^ne^{2x}$.`], answer: { type: "multi", correct: [0, 2, 3] }, difficulty: 6 },
    { title: r`Synthèse sur les dérivées n-ièmes`, prompt: r`Lesquelles des formules suivantes sont vraies ?`, type: "multi", options: [r`Pour $f(x)=\cos x$, $f^{(n)}(x)=\cos\left(x+\dfrac{n\pi}{2}\right)$.`, r`Pour $f(x)=e^{3x}$, $f^{(n)}(x)=3^{n-1}e^{3x}$.`, r`Pour $f(x)=\ln x$ et $x>0$, $f^{(3)}(x)=\dfrac{2}{x^3}$.`, r`Pour $f(x)=x^3e^x$, $f^{(3)}(0)=0$.`], answer: { type: "multi", correct: [0, 2] }, difficulty: 6 },
  ],
  "tle-derivation-convexite-p11-s2": [
    { title: r`Dérivée seconde d'une composée`, prompt: r`Si $f$ et $u$ sont deux fois dérivables, quelle est l'expression de $(f\circ u)''$ ?`, type: "qcm", options: [r`$f''(u)\,(u')^2$`, r`$f''(u)\,(u')^2+f'(u)\,u''$`, r`$f''(u)\,u''+f'(u)\,(u')^2$`, r`$f''(u)\,u'$`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Exponentielle de x au carré en zéro`, prompt: r`Soit $f(x)=e^{x^2}$. Quelle est la valeur de $f''(0)$ ?`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 1 },
    { title: r`Convexité de l'exponentielle opposée`, prompt: r`La fonction $x\mapsto e^{-x^2}$ est-elle convexe sur $\mathbb{R}$ ? Répondre oui ou non.`, type: "short", answer: { type: "short", accepted: ["non"] }, difficulty: 1 },
    { title: r`Hypothèses de convexité d'une composée`, prompt: r`Lesquelles des conditions suivantes assurent que $f\circ u$ est convexe sur $I$ ?`, type: "multi", options: [r`$f$ est convexe sur $J$`, r`$f$ est croissante sur $J$`, r`$u$ est convexe sur $I$ avec $u(I)\subset J$`, r`$u$ est concave sur $I$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 1 },
    { title: r`Dérivée seconde de l'exponentielle de x carré`, prompt: r`Quelle est l'expression de la dérivée seconde de $x\mapsto e^{x^2}$ ?`, type: "qcm", options: [r`$2e^{x^2}$`, r`$4x^2e^{x^2}$`, r`$(4x^2+2)e^{x^2}$`, r`$(2x+1)^2e^{x^2}$`], answer: { type: "qcm", correct: [2] }, difficulty: 2 },
    { title: r`Dérivée seconde de l'exponentielle de moins x carré`, prompt: r`Quelle est l'expression de la dérivée seconde de $x\mapsto e^{-x^2}$ ?`, type: "qcm", options: [r`$(4x^2+2)e^{-x^2}$`, r`$(4x^2-2)e^{-x^2}$`, r`$(2-4x^2)e^{-x^2}$`, r`$-4x^2e^{-x^2}$`], answer: { type: "qcm", correct: [1] }, difficulty: 2 },
    { title: r`Logarithme d'une somme de carrés`, prompt: r`Soit $f(x)=\ln(1+x^2)$. Quelle est la valeur de $f''(1)$ ?`, type: "numeric", answer: { type: "numeric", value: 0 }, difficulty: 2 },
    { title: r`Composée de deux convexes`, prompt: r`La composée $f\circ u$ de deux fonctions convexes est-elle toujours convexe ? Répondre oui ou non.`, type: "short", answer: { type: "short", accepted: ["non"] }, difficulty: 2 },
    { title: r`Effet de Jensen en deux points`, prompt: r`Pour $f(x)=x^2$, quelle est la valeur de $\dfrac{f(-1)+f(3)}{2}-f(1)$ ?`, type: "numeric", answer: { type: "numeric", value: 4 }, difficulty: 3 },
    { title: r`Propriétés de la composée convexe`, prompt: r`Lesquelles des affirmations suivantes sont vraies ?`, type: "multi", options: [r`La fonction $x\mapsto e^{x^2}$ est convexe sur $\mathbb{R}$.`, r`La fonction $x\mapsto e^{-x^2}$ est convexe sur $\mathbb{R}$.`, r`Si $f$ est convexe et croissante sur $J$ et si $u$ est convexe sur $I$ avec $u(I)\subset J$, alors $f\circ u$ est convexe sur $I$.`, r`La composée de deux fonctions convexes est toujours convexe.`], answer: { type: "multi", correct: [0, 2] }, difficulty: 3 },
    { title: r`Exponentielle d'une fonction convexe`, prompt: r`Si $g$ est deux fois dérivable et convexe sur un intervalle $I$, que peut-on dire de $x\mapsto e^{g(x)}$ ?`, type: "qcm", options: [r`Elle est convexe sur $I$.`, r`Elle est concave sur $I$.`, r`Elle est convexe seulement si $g$ est positive.`, r`On ne peut rien dire sans hypothèse supplémentaire.`], answer: { type: "qcm", correct: [0] }, difficulty: 3 },
    { title: r`Composée d'un carré et d'un carré décalé`, prompt: r`Soit $u(x)=x^2+1$ et $f(t)=t^2$. Quelle est la valeur de $(f\circ u)''(1)$ ?`, type: "numeric", answer: { type: "numeric", value: 16 }, difficulty: 3 },
    { title: r`Exponentielle d'une fonction convexe`, prompt: r`Si $g$ est deux fois dérivable et convexe, la fonction $x\mapsto e^{g(x)}$ est-elle convexe ? Répondre oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 4 },
    { title: r`Reconnaître les composées convexes`, prompt: r`Lesquelles des affirmations suivantes sont vraies ?`, type: "multi", options: [r`Si $g$ est deux fois dérivable et convexe, alors $x\mapsto e^{g(x)}$ est convexe.`, r`La fonction $x\mapsto e^{-x^2}$ est convexe sur $\mathbb{R}$.`, r`La fonction $x\mapsto e^{x^2}$ est convexe sur $\mathbb{R}$.`, r`La fonction $x\mapsto e^{-x}$ est convexe sur $\mathbb{R}$.`], answer: { type: "multi", correct: [0, 2, 3] }, difficulty: 4 },
    { title: r`Jensen pour la fonction carré`, prompt: r`Pour la fonction $f(x)=x^2$, l'inégalité $\left(\dfrac{a+b}{2}\right)^2\leq\dfrac{a^2+b^2}{2}$ est-elle vraie pour tous réels $a$ et $b$ ? Répondre oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 4 },
    { title: r`Convexité de l'exponentielle d'un trinôme`, prompt: r`Sur quel ensemble la fonction $f(x)=e^{x^2-x}$ est-elle convexe ?`, type: "qcm", options: [r`Sur $\mathbb{R}$ tout entier`, r`Sur $[0\,;\,1]$ seulement`, r`Sur $]-\infty\,;\,1/2]$ seulement`, r`Sur $[1/2\,;\,+\infty[$ seulement`], answer: { type: "qcm", correct: [0] }, difficulty: 4 },
    { title: r`Logarithme d'une exponentielle`, prompt: r`Soit $f(x)=\ln(1+e^{2x})$. Quelle est la valeur de $f''(0)$ ?`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 5 },
    { title: r`Croissance et convexité`, prompt: r`Si $f$ est convexe et croissante sur $J$ et si $u$ est convexe sur $I$ avec $u(I)\subset J$, alors $f\circ u$ est-elle convexe sur $I$ ? Répondre oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 5 },
    { title: r`Dérivée seconde d'une composée`, prompt: r`Lesquelles des affirmations suivantes sont vraies ?`, type: "multi", options: [r`Pour $g$ deux fois dérivable, $x\mapsto e^{g(x)}$ a pour dérivée seconde $e^{g(x)}\left((g'(x))^2+g''(x)\right)$.`, r`Si $f$ est convexe et croissante sur $J$ et si $u$ est convexe sur $I$ avec $u(I)\subset J$, alors $f\circ u$ est convexe sur $I$.`, r`La fonction $x\mapsto e^{-x^2}$ est concave sur $]-\dfrac{1}{\sqrt2}\,;\,\dfrac{1}{\sqrt2}[$.`, r`La composée de deux fonctions convexes est toujours convexe.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 6 },
    { title: r`Composée et signe de la dérivée seconde`, prompt: r`Lesquelles des affirmations suivantes sont vraies ?`, type: "multi", options: [r`La fonction $x\mapsto\ln(1+x^2)$ est convexe sur $\mathbb{R}$ tout entier.`, r`Si $f$ est convexe et croissante sur $J$ et si $u$ est convexe sur $I$ avec $u(I)\subset J$, alors $f\circ u$ est convexe sur $I$.`, r`Pour $f(t)=e^{-t}$ et $u(x)=x^2$, la fonction $f\circ u$ n'est pas convexe sur $\mathbb{R}$.`, r`Si $f$ et $u$ sont deux fois dérivables, alors $(f\circ u)''=f''(u)(u')^2+f'(u)u''$.`], answer: { type: "multi", correct: [1, 2, 3] }, difficulty: 6 },
  ],
  "tle-derivation-convexite-p11-s3": [
    { title: r`Énoncé de l'inégalité de Jensen`, prompt: r`Soit $f$ convexe sur un intervalle $I$, $x_1,\ldots,x_n\in I$ et $\lambda_1,\ldots,\lambda_n\geq0$ de somme $1$. Quelle inégalité traduit l'inégalité de Jensen ?`, type: "qcm", options: [r`$f\left(\sum\lambda_i x_i\right)\geq\sum\lambda_i f(x_i)$`, r`$f\left(\sum\lambda_i x_i\right)\leq\sum\lambda_i f(x_i)$`, r`$f\left(\sum\lambda_i x_i\right)=\sum\lambda_i f(x_i)$`, r`$f\left(\sum x_i\right)\leq\sum\lambda_i f(x_i)$`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Écart de Jensen pour le carré`, prompt: r`Pour $f(x)=x^2$, $x_1=0$, $x_2=4$ et $\lambda_1=\lambda_2=\dfrac12$, que vaut $\dfrac{f(x_1)+f(x_2)}{2}-f\left(\dfrac{x_1+x_2}{2}\right)$ ?`, type: "numeric", answer: { type: "numeric", value: 4 }, difficulty: 1 },
    { title: r`Cas d'égalité de Jensen`, prompt: r`Pour $f$ strictement convexe et des poids $\lambda_i>0$ de somme $1$, l'égalité de Jensen a-t-elle lieu si et seulement si tous les $x_i$ sont égaux ? Répondre oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 1 },
    { title: r`Fonctions convexes usuelles`, prompt: r`Lesquelles des fonctions suivantes sont convexes sur $]0\,;\,+\infty[$ ?`, type: "multi", options: [r`$x\mapsto x^2$`, r`$x\mapsto e^x$`, r`$x\mapsto-\ln x$`, r`$x\mapsto\ln x$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 1 },
    { title: r`Inégalité arithmético-géométrique à deux termes`, prompt: r`Pour $a,b>0$, quelle inégalité est vraie ?`, type: "qcm", options: [r`$\dfrac{a+b}{2}\leq\sqrt{ab}$`, r`$\sqrt{ab}\leq\dfrac{ab}{2}$`, r`$\sqrt{ab}\leq\dfrac{a+b}{2}$`, r`$a+b\leq2\sqrt{ab}$`], answer: { type: "qcm", correct: [2] }, difficulty: 2 },
    { title: r`Inégalité de Young pour p égal q égal 2`, prompt: r`Pour $a,b\geq0$, quelle inégalité correspond à l'inégalité de Young avec $p=q=2$ ?`, type: "qcm", options: [r`$ab\leq\dfrac{(a+b)^2}{4}$`, r`$ab\leq a^2+b^2$`, r`$ab\geq\dfrac{a^2+b^2}{2}$`, r`$ab\leq\dfrac{a^2+b^2}{2}$`], answer: { type: "qcm", correct: [3] }, difficulty: 2 },
    { title: r`Minimum de x plus quatre sur x`, prompt: r`Quelle est la valeur minimale de $f(x)=x+\dfrac{4}{x}$ pour $x>0$ ?`, type: "numeric", answer: { type: "numeric", value: 4 }, difficulty: 2 },
    { title: r`Cas d'égalité de Young`, prompt: r`L'inégalité de Young $ab\leq\dfrac{a^p}{p}+\dfrac{b^q}{q}$ avec $\dfrac1p+\dfrac1q=1$ a-t-elle lieu avec égalité si et seulement si $a^p=b^q$ ? Répondre oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 2 },
    { title: r`Égalités dans les inégalités classiques`, prompt: r`Lesquelles des affirmations suivantes sont vraies ?`, type: "multi", options: [r`Pour $a_1,\ldots,a_n>0$, l'égalité dans l'inégalité arithmético-géométrique a lieu si et seulement si $a_1=\cdots=a_n$.`, r`Pour $f$ strictement convexe et des poids strictement positifs, l'égalité de Jensen a lieu si et seulement si tous les $x_i$ sont égaux.`, r`Pour $p,q>1$ avec $\dfrac1p+\dfrac1q=1$, l'égalité de Young a lieu si et seulement si $a^p=b^q$.`, r`Pour $f(x)=x^2$, l'égalité de Jensen a lieu dès que $x_1+x_2=0$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 3 },
    { title: r`Écart de Young pour p égal q égal 2`, prompt: r`Pour $p=q=2$, $a=1$ et $b=3$, quelle est la valeur de $\dfrac{a^2+b^2}{2}-ab$ ?`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 3 },
    { title: r`Jensen pour l'exponentielle`, prompt: r`Quelle inégalité s'obtient en appliquant l'inégalité de Jensen à $f(x)=e^x$ avec deux points $a,b$ et les poids $\dfrac12,\dfrac12$ ?`, type: "qcm", options: [r`$e^{(a+b)/2}\leq\dfrac{e^a+e^b}{2}$`, r`$e^{(a+b)/2}\geq\dfrac{e^a+e^b}{2}$`, r`$e^{ab}\leq e^a+e^b$`, r`$e^{(a+b)/2}=\dfrac{e^a+e^b}{2}$`], answer: { type: "qcm", correct: [0] }, difficulty: 3 },
    { title: r`Minimum d'une somme sous contrainte de produit`, prompt: r`Soient $a,b,c>0$ tels que $abc=8$. Quelle est la valeur minimale de $a+b+c$ ?`, type: "numeric", answer: { type: "numeric", value: 6 }, difficulty: 3 },
    { title: r`Du logarithme à la moyenne géométrique`, prompt: r`La concavité de $\ln$ et l'inégalité de Jensen donnent-elles $\sqrt{ab}\leq\dfrac{a+b}{2}$ pour $a,b>0$ ? Répondre oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 4 },
    { title: r`Reconnaître les inégalités de Jensen et de Young`, prompt: r`Lesquelles des affirmations suivantes sont vraies ?`, type: "multi", options: [r`Pour $a_1,\ldots,a_n>0$, on a $(a_1\cdots a_n)^{1/n}\leq\dfrac{a_1+\cdots+a_n}{n}$.`, r`Pour $p,q>1$ tels que $\dfrac1p+\dfrac1q=1$ et $a,b\geq0$, on a $ab\leq\dfrac{a^p}{p}+\dfrac{b^q}{q}$.`, r`L'inégalité de Jensen s'applique à toute fonction convexe sur un intervalle $I$.`, r`Pour $f(x)=x^2$, l'égalité de Jensen a lieu dès que $x_1+x_2=0$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 4 },
    { title: r`Égalité de Jensen pour le carré`, prompt: r`Pour $f(x)=x^2$, l'égalité dans $\left(\dfrac{x_1+x_2}{2}\right)^2\leq\dfrac{x_1^2+x_2^2}{2}$ a-t-elle lieu si et seulement si $x_1=x_2$ ? Répondre oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 4 },
    { title: r`Égalité de Jensen pour une fonction strictement convexe`, prompt: r`Soit $f$ strictement convexe sur $I$ et $\lambda_1,\ldots,\lambda_n>0$ de somme $1$. L'égalité $f\left(\sum\lambda_i x_i\right)=\sum\lambda_i f(x_i)$ a lieu si et seulement si :`, type: "qcm", options: [r`tous les $x_i$ sont égaux`, r`$x_1+\cdots+x_n=0$`, r`$f(x_i)=0$ pour tout $i$`, r`les $x_i$ sont deux à deux distincts`], answer: { type: "qcm", correct: [0] }, difficulty: 4 },
    { title: r`Minimum de x carré plus deux sur x`, prompt: r`Quelle est la valeur minimale de $f(x)=x^2+\dfrac{2}{x}$ pour $x>0$ ?`, type: "numeric", answer: { type: "numeric", value: 3 }, difficulty: 5 },
    { title: r`Produit unitaire et somme minimale`, prompt: r`Soient $a,b,c>0$ avec $abc=1$. L'inégalité $a+b+c\geq3$ est-elle une conséquence de l'inégalité arithmético-géométrique ? Répondre oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 5 },
    { title: r`Inégalités classiques pour deux positifs`, prompt: r`Lesquelles des inégalités suivantes sont vraies pour tous $a,b>0$ ?`, type: "multi", options: [r`$\sqrt{ab}\leq\dfrac{a+b}{2}$`, r`$\dfrac{a^3+b^3}{2}\geq\left(\dfrac{a+b}{2}\right)^3$`, r`$\dfrac{1}{a}+\dfrac{1}{b}\geq\dfrac{4}{a+b}$`, r`$\dfrac{a+b}{2}\leq\sqrt{ab}$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 6 },
    { title: r`Jensen, Young et cas d'égalité`, prompt: r`Lesquelles des affirmations suivantes sont vraies ?`, type: "multi", options: [r`L'inégalité de Jensen s'applique à toute fonction convexe sur un intervalle $I$.`, r`Pour $f(x)=\ln x$ et $a,b>0$, on a $\ln\left(\dfrac{a+b}{2}\right)\leq\dfrac{\ln a+\ln b}{2}$.`, r`Pour $p,q>1$ avec $\dfrac1p+\dfrac1q=1$ et $a,b\geq0$, on a $ab\leq\dfrac{a^p}{p}+\dfrac{b^q}{q}$.`, r`Pour $f(x)=x^2$ avec les poids $\dfrac12,\dfrac12$, l'égalité de Jensen a lieu si et seulement si $x_1=x_2$.`], answer: { type: "multi", correct: [0, 2, 3] }, difficulty: 6 },
  ],
  "tle-derivation-convexite-p11-s4": [
    { title: r`Critère d'ordre 3`, prompt: r`Soit $f$ trois fois dérivable sur $I$ et $a\in I$. Si $f''(a)=0$ et $f'''(a)\neq0$, que peut-on conclure ?`, type: "qcm", options: [r`La courbe admet un extremum local en $a$.`, r`La courbe admet un point d'inflexion en $(a\,;\,f(a))$.`, r`La fonction $f$ est constante au voisinage de $a$.`, r`La dérivée $f'$ s'annule en $a$.`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Dérivée troisième du cube en zéro`, prompt: r`Pour $f(x)=x^3$, quelle est la valeur de $f'''(0)$ ?`, type: "numeric", answer: { type: "numeric", value: 6 }, difficulty: 1 },
    { title: r`Point d'inflexion pour x puissance quatre`, prompt: r`Pour $f(x)=x^4$, le point $(0\,;\,0)$ est-il un point d'inflexion de la courbe ? Répondre oui ou non.`, type: "short", answer: { type: "short", accepted: ["non"] }, difficulty: 1 },
    { title: r`Hypothèses du critère d'ordre 3`, prompt: r`Lesquelles des conditions suivantes font partie des hypothèses du critère d'ordre 3 en un point $a$ ?`, type: "multi", options: [r`$f$ est trois fois dérivable sur $I$`, r`$f''(a)=0$`, r`$f'''(a)\neq0$`, r`$f'(a)=0$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 1 },
    { title: r`Nature du point en zéro pour le cube`, prompt: r`Pour $f(x)=x^3$, que représente le point $(0\,;\,0)$ pour la courbe ?`, type: "qcm", options: [r`Un maximum local`, r`Un minimum local`, r`Un point d'inflexion`, r`Une asymptote`], answer: { type: "qcm", correct: [2] }, difficulty: 2 },
    { title: r`Abscisse du point d'inflexion d'un cube décalé`, prompt: r`Quelle est l'abscisse du point d'inflexion de la courbe de $f(x)=x^3-3x$ ?`, type: "qcm", options: [r`$x=0$`, r`$x=1$`, r`$x=-1$`, r`$x=3$`], answer: { type: "qcm", correct: [0] }, difficulty: 2 },
    { title: r`Abscisse du point d'inflexion d'un trinôme`, prompt: r`Quelle est l'abscisse du point d'inflexion de la courbe de $f(x)=x^3-6x^2+1$ ?`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 2 },
    { title: r`Inflexion pour x puissance cinq`, prompt: r`Pour $f(x)=x^5$, le point $(0\,;\,0)$ est-il un point d'inflexion de la courbe ? Répondre oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 2 },
    { title: r`Propriétés du critère d'ordre 3`, prompt: r`Lesquelles des affirmations suivantes sont vraies ?`, type: "multi", options: [r`Si $f''(a)=0$ et $f'''(a)\neq0$, alors $(a\,;\,f(a))$ est un point d'inflexion.`, r`Si $f''$ change de signe en $a$, alors $(a\,;\,f(a))$ est un point d'inflexion.`, r`Si $f''(a)=0$ et $f'''(a)=0$, le critère d'ordre 3 ne permet pas de conclure.`, r`Un point d'inflexion impose toujours $f''(a)=0$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 3 },
    { title: r`Ordonnée du point d'inflexion`, prompt: r`Quelle est l'ordonnée du point d'inflexion de la courbe de $f(x)=x^3-6x^2$ ?`, type: "numeric", answer: { type: "numeric", value: -16 }, difficulty: 3 },
    { title: r`Développement de Taylor-Young à l'ordre 3`, prompt: r`Quel est le développement de Taylor-Young à l'ordre 3 de $f$ en $a$ ?`, type: "qcm", options: [r`$f(a)+f'(a)(x-a)+f''(a)(x-a)^2+f'''(a)(x-a)^3+o\big((x-a)^3\big)$`, r`$f(a)+f'(a)(x-a)+\dfrac{f''(a)}{2}(x-a)^2+\dfrac{f'''(a)}{3}(x-a)^3+o\big((x-a)^3\big)$`, r`$f(a)+f'(a)(x-a)+\dfrac{f''(a)}{2}(x-a)^2+\dfrac{f'''(a)}{6}(x-a)^3+o\big((x-a)^2\big)$`, r`$f(a)+f'(a)(x-a)+\dfrac{f''(a)}{2}(x-a)^2+\dfrac{f'''(a)}{6}(x-a)^3+o\big((x-a)^3\big)$`], answer: { type: "qcm", correct: [3] }, difficulty: 3 },
    { title: r`Multiplicité du zéro de la dérivée seconde`, prompt: r`Pour $f(x)=x^4$, quelle est la multiplicité du zéro de $f''$ en $0$ ?`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 3 },
    { title: r`Échec du critère d'ordre 3 pour x puissance quatre`, prompt: r`Pour $f(x)=x^4$, peut-on appliquer le critère d'ordre 3 en $0$ pour conclure à un point d'inflexion ? Répondre oui ou non.`, type: "short", answer: { type: "short", accepted: ["non"] }, difficulty: 4 },
    { title: r`Taylor-Young et critère d'ordre 3`, prompt: r`Lesquelles des affirmations suivantes sont vraies ?`, type: "multi", options: [r`Si $f''(a)=0$ et $f'''(a)\neq0$, alors $(a\,;\,f(a))$ est un point d'inflexion.`, r`Si $f''(a)=0$ et $f'''(a)=0$, alors $(a\,;\,f(a))$ n'est jamais un point d'inflexion.`, r`Dans le développement de Taylor-Young à l'ordre 3, le terme d'ordre 3 est $\dfrac{f'''(a)}{6}(x-a)^3$.`, r`Le critère d'ordre 3 s'applique directement à $f(x)=x|x|$ en $0$.`], answer: { type: "multi", correct: [0, 2] }, difficulty: 4 },
    { title: r`Changement de signe pour le cube`, prompt: r`Pour $f(x)=x^3$, la dérivée seconde $f''$ change-t-elle de signe en $0$ ? Répondre oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 4 },
    { title: r`Inflexion sans dérivée seconde`, prompt: r`Pour $f(x)=x|x|$, laquelle des affirmations suivantes est vraie ?`, type: "qcm", options: [r`$f$ est deux fois dérivable en $0$.`, r`$f''(0)=0$.`, r`$f''(0)$ n'existe pas, mais $(0\,;\,0)$ est un point d'inflexion.`, r`$f$ n'est pas dérivable en $0$.`], answer: { type: "qcm", correct: [2] }, difficulty: 4 },
    { title: r`Dérivée à droite de la dérivée`, prompt: r`Pour $f(x)=x|x|$, quelle est la valeur de la dérivée à droite de $f'$ en $0$ ?`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 5 },
    { title: r`Dérivabilité seconde de x valeur absolue de x`, prompt: r`La fonction $f(x)=x|x|$ est-elle deux fois dérivable en $0$ ? Répondre oui ou non.`, type: "short", answer: { type: "short", accepted: ["non"] }, difficulty: 5 },
    { title: r`Étude complète de x valeur absolue de x`, prompt: r`Pour $f(x)=x|x|$, lesquelles des affirmations suivantes sont vraies ?`, type: "multi", options: [r`$f'(0)=0$.`, r`$f''(x)=2$ pour $x>0$ et $f''(x)=-2$ pour $x<0$.`, r`$(0\,;\,0)$ est un point d'inflexion de la courbe.`, r`$f''(0)=0$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 6 },
    { title: r`Synthèse sur les points d'inflexion`, prompt: r`Lesquelles des affirmations suivantes sont vraies ?`, type: "multi", options: [r`Si $f''(a)=0$ et $f'''(a)\neq0$, alors $f''$ change de signe en $a$.`, r`Si $f''(a)=0$, alors $(a\,;\,f(a))$ est toujours un point d'inflexion.`, r`Si $f''(a)=0$ et $f'''(a)=0$, le critère d'ordre 3 ne permet pas de conclure.`, r`Un point d'inflexion peut exister sans que $f''$ soit définie en ce point.`], answer: { type: "multi", correct: [0, 2, 3] }, difficulty: 6 },
  ],
  "tle-derivation-convexite-p11-s5": [
    { title: r`Minoration du logarithme`, prompt: r`Pour $x\geq0$, laquelle des expressions minore $\ln(1+x)$ ?`, type: "qcm", options: [r`$x-\dfrac{x^2}{2}$`, r`$x-\dfrac{x^2}{2}+\dfrac{x^3}{3}$`, r`$x-\dfrac{x^3}{6}$`, r`$x$`], answer: { type: "qcm", correct: [0] }, difficulty: 1 },
    { title: r`Borne supérieure du cosinus en zéro`, prompt: r`Quelle est la valeur en $x=0$ de la borne supérieure $1-\dfrac{x^2}{2}+\dfrac{x^4}{24}$ de l'encadrement de $\cos x$ ?`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 1 },
    { title: r`Majoration du sinus`, prompt: r`Pour $x\geq0$, a-t-on $\sin x\leq x$ ? Répondre oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 1 },
    { title: r`Encadrements fins usuels`, prompt: r`Lesquelles des inégalités suivantes sont vraies pour tout $x\geq0$ ?`, type: "multi", options: [r`$x-\dfrac{x^2}{2}\leq\ln(1+x)\leq x-\dfrac{x^2}{2}+\dfrac{x^3}{3}$`, r`$x-\dfrac{x^3}{6}\leq\sin x\leq x$`, r`$1-\dfrac{x^2}{2}\leq\cos x\leq1-\dfrac{x^2}{2}+\dfrac{x^4}{24}$`, r`$\ln(1+x)\leq x-\dfrac{x^2}{2}$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 1 },
    { title: r`Borne inférieure du cosinus`, prompt: r`Quelle est la borne inférieure de l'encadrement de $\cos x$ pour $x\geq0$ ?`, type: "qcm", options: [r`$1-\dfrac{x^2}{2}+\dfrac{x^4}{24}$`, r`$1-\dfrac{x^2}{2}$`, r`$1-\dfrac{x^3}{6}$`, r`$x-\dfrac{x^2}{2}$`], answer: { type: "qcm", correct: [1] }, difficulty: 2 },
    { title: r`Critère de croissance pour une inégalité`, prompt: r`Pour montrer qu'une fonction $g$ vérifiant $g(0)=0$ est positive sur $[0\,;\,+\infty[$, quelle condition sur $g'$ suffit-il de vérifier ?`, type: "qcm", options: [r`$g'(x)\leq0$ sur $[0\,;\,+\infty[$`, r`$g(x)\leq0$ sur $[0\,;\,+\infty[$`, r`$g''(x)\leq0$ sur $[0\,;\,+\infty[$`, r`$g'(x)\geq0$ sur $[0\,;\,+\infty[$`], answer: { type: "qcm", correct: [3] }, difficulty: 2 },
    { title: r`Dérivée de la fonction auxiliaire du logarithme`, prompt: r`Pour $g(x)=x-\dfrac{x^2}{2}+\dfrac{x^3}{3}-\ln(1+x)$, quelle est la valeur de $g'(1)$ ?`, type: "numeric", answer: { type: "numeric", value: 0.5 }, difficulty: 2 },
    { title: r`Minoration du logarithme par le trinôme`, prompt: r`Pour $x\geq0$, a-t-on $x-\dfrac{x^2}{2}\leq\ln(1+x)$ ? Répondre oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 2 },
    { title: r`Dérivées positives ou nulles`, prompt: r`Lesquelles des fonctions suivantes ont une dérivée positive ou nulle sur $]0\,;\,+\infty[$ ?`, type: "multi", options: [r`$x-\ln(1+x)$`, r`$1-\dfrac{x^2}{2}+\dfrac{x^4}{24}-\cos x$`, r`$x-\dfrac{x^3}{6}-\sin x$`, r`$x-\sin x$`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 3 },
    { title: r`Dérivée en un de la minoration quadratique`, prompt: r`Pour $g(x)=x-\dfrac{x^2}{2}-\ln(1+x)$, quelle est la valeur de $g'(1)$ ?`, type: "numeric", answer: { type: "numeric", value: -0.5 }, difficulty: 3 },
    { title: r`Dérivée de la fonction auxiliaire cubique`, prompt: r`Pour $g(x)=x-\dfrac{x^2}{2}+\dfrac{x^3}{3}-\ln(1+x)$, quelle est l'expression de $g'(x)$ ?`, type: "qcm", options: [r`$\dfrac{x^3}{1+x}$`, r`$\dfrac{x^2}{1+x}$`, r`$\dfrac{x^3}{1-x}$`, r`$-\dfrac{x^3}{1+x}$`], answer: { type: "qcm", correct: [0] }, difficulty: 3 },
    { title: r`Dérivée en trois de la fonction auxiliaire`, prompt: r`Pour $g(x)=x-\dfrac{x^2}{2}+\dfrac{x^3}{3}-\ln(1+x)$, quelle est la valeur de $g'(3)$ ?`, type: "numeric", answer: { type: "numeric", value: 6.75 }, difficulty: 3 },
    { title: r`Majoration du cosinus par le degré quatre`, prompt: r`Pour $x\geq0$, a-t-on $\cos x\leq1-\dfrac{x^2}{2}+\dfrac{x^4}{24}$ ? Répondre oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 4 },
    { title: r`Majorations fines pour tout positif`, prompt: r`Lesquelles des majorations suivantes sont vraies pour tout $x\geq0$ ?`, type: "multi", options: [r`$\ln(1+x)\leq x-\dfrac{x^2}{2}+\dfrac{x^3}{3}$`, r`$\sin x\leq x-\dfrac{x^3}{6}$`, r`$\cos x\leq1-\dfrac{x^2}{2}+\dfrac{x^4}{24}$`, r`$\cos x\geq1-\dfrac{x^2}{2}$`], answer: { type: "multi", correct: [0, 2, 3] }, difficulty: 4 },
    { title: r`Croissance de la fonction auxiliaire cubique`, prompt: r`La fonction $g(x)=x-\dfrac{x^2}{2}+\dfrac{x^3}{3}-\ln(1+x)$ est-elle croissante sur $[0\,;\,+\infty[$ ? Répondre oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 4 },
    { title: r`Signe de la fonction auxiliaire cubique`, prompt: r`Pour $x>0$, quel est le signe de $g(x)=x-\dfrac{x^2}{2}+\dfrac{x^3}{3}-\ln(1+x)$ ?`, type: "qcm", options: [r`Il est strictement négatif.`, r`Il est nul.`, r`Il est positif ou nul.`, r`Il change de signe.`], answer: { type: "qcm", correct: [2] }, difficulty: 4 },
    { title: r`Dérivée seconde de la fonction auxiliaire`, prompt: r`Pour $g(x)=x-\dfrac{x^2}{2}+\dfrac{x^3}{3}-\ln(1+x)$, quelle est la valeur de $g''(1)$ ?`, type: "numeric", answer: { type: "numeric", value: 1.25 }, difficulty: 5 },
    { title: r`Croissance de x moins sinus`, prompt: r`La fonction $x\mapsto x-\sin x$ est-elle croissante sur $[0\,;\,+\infty[$ ? Répondre oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 5 },
    { title: r`Inégalités fines de référence`, prompt: r`Lesquelles des affirmations suivantes sont vraies ?`, type: "multi", options: [r`Pour $x\geq0$, $\ln(1+x)\geq x-\dfrac{x^2}{2}$.`, r`Pour $x\geq0$, $\sin x\geq x-\dfrac{x^3}{6}$.`, r`Pour $x\geq0$, $\cos x\geq1-\dfrac{x^2}{2}$.`, r`Pour $x\geq0$, $\ln(1+x)\geq x$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 6 },
    { title: r`Synthèse sur la cascade des développements`, prompt: r`Lesquelles des affirmations suivantes sont vraies ?`, type: "multi", options: [r`La fonction $x\mapsto x-\ln(1+x)$ est croissante sur $[0\,;\,+\infty[$.`, r`La fonction $x\mapsto1-\dfrac{x^2}{2}-\cos x$ est croissante sur $[0\,;\,+\infty[$.`, r`La fonction $x\mapsto x-\dfrac{x^2}{2}+\dfrac{x^3}{3}-\ln(1+x)$ a pour dérivée $\dfrac{x^3}{1+x}$.`, r`Pour $x\geq0$, $\sin x\leq x$.`], answer: { type: "multi", correct: [0, 2, 3] }, difficulty: 6 },
  ],
  "tle-derivation-convexite-p11-s6": [
    { title: r`Condition d'optimalité pour une fonction convexe`, prompt: r`Soit $f$ dérivable et convexe sur un intervalle $I$, et $c$ un point intérieur à $I$. Quelle condition est équivalente au fait que $f(c)$ est le minimum global de $f$ sur $I$ ?`, type: "qcm", options: [r`$f'(c)=1$`, r`$f'(c)=0$`, r`$f(c)=0$`, r`$f''(c)=0$`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Minimum de x plus un sur x`, prompt: r`Quelle est la valeur minimale de $f(x)=x+\dfrac{1}{x}$ sur $]0\,;\,+\infty[$ ?`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 1 },
    { title: r`Minimum sur un segment`, prompt: r`Le minimum de $f(x)=x^2$ sur $[1\,;\,2]$ est atteint en $2$. Répondre oui ou non.`, type: "short", answer: { type: "short", accepted: ["non"] }, difficulty: 1 },
    { title: r`Hypothèses du critère de minimum global`, prompt: r`Lesquelles des conditions suivantes font partie des hypothèses permettant de conclure que $f(c)$ est le minimum global de $f$ sur $I$ ?`, type: "multi", options: [r`$f$ est convexe sur $I$`, r`$c$ est intérieur à $I$`, r`$f'(c)=0$`, r`$c$ est une borne de $I$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 1 },
    { title: r`Inégalité des tangentes`, prompt: r`Pour $f$ convexe et dérivable sur $I$, quelle inégalité traduit le fait que la courbe est au-dessus de sa tangente en $c$ ?`, type: "qcm", options: [r`$f(x)\leq f(c)+f'(c)(x-c)$`, r`$f(x)=f(c)+f'(c)(x-c)$`, r`$f(x)\geq f(c)+f'(c)(x-c)$`, r`$f(x)\geq f(c)$`], answer: { type: "qcm", correct: [2] }, difficulty: 2 },
    { title: r`Point de minimum de x plus un sur x`, prompt: r`Sur $]0\,;\,+\infty[$, en quel point la fonction $f(x)=x+\dfrac{1}{x}$ atteint-elle son minimum global ?`, type: "qcm", options: [r`$x=0$`, r`$x=\dfrac12$`, r`$x=2$`, r`$x=1$`], answer: { type: "qcm", correct: [3] }, difficulty: 2 },
    { title: r`Minimum de x plus neuf sur x`, prompt: r`Quelle est la valeur minimale de $f(x)=x+\dfrac{9}{x}$ sur $]0\,;\,+\infty[$ ?`, type: "numeric", answer: { type: "numeric", value: 6 }, difficulty: 2 },
    { title: r`Dérivée nulle et minimum global`, prompt: r`Si $f$ est convexe et dérivable sur $I$ et si $f'(c)=0$ avec $c$ intérieur à $I$, alors $f(c)$ est le minimum global de $f$ sur $I$. Répondre oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 2 },
    { title: r`Propriétés de l'inégalité des tangentes`, prompt: r`Lesquelles des affirmations suivantes sont vraies ?`, type: "multi", options: [r`Si $f$ est convexe et dérivable sur $I$, alors $f(x)\geq f(c)+f'(c)(x-c)$ pour tous $x,c\in I$.`, r`Si $f$ est convexe et dérivable sur $I$ et si $f'(c)=0$ avec $c$ intérieur à $I$, alors $f(c)$ est le minimum global de $f$ sur $I$.`, r`Si $f$ est convexe et dérivable sur $I$ et si $c$ est une borne de $I$, alors le minimum global est nécessairement atteint en $c$ avec $f'(c)=0$.`, r`Si $f$ est convexe sur $I$, alors $f$ est en dessous de chacune de ses tangentes.`], answer: { type: "multi", correct: [0, 1] }, difficulty: 3 },
    { title: r`Minimum d'un trinôme`, prompt: r`Quelle est la valeur minimale de $f(x)=x^2-4x+1$ sur $\mathbb{R}$ ?`, type: "numeric", answer: { type: "numeric", value: -3 }, difficulty: 3 },
    { title: r`Minimum global d'un trinôme`, prompt: r`Quel est le minimum global de $f(x)=x^2-6x+5$ sur $\mathbb{R}$ ?`, type: "qcm", options: [r`$-4$`, r`$-3$`, r`$0$`, r`$5$`], answer: { type: "qcm", correct: [0] }, difficulty: 3 },
    { title: r`Minimum d'un trinôme décalé`, prompt: r`Quelle est la valeur minimale de $f(x)=x^2+2x$ sur $\mathbb{R}$ ?`, type: "numeric", answer: { type: "numeric", value: -1 }, difficulty: 3 },
    { title: r`Minimum atteint à une borne`, prompt: r`La fonction $f(x)=x^2$ sur $[1\,;\,2]$ vérifie $f'(1)=2\neq0$ et son minimum sur $[1\,;\,2]$ est pourtant atteint en $1$. Répondre oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 4 },
    { title: r`Inégalité x plus a sur x`, prompt: r`Lesquelles des affirmations suivantes sont vraies ?`, type: "multi", options: [r`Pour $a>0$ et $x>0$, $x+\dfrac{a}{x}\geq2\sqrt a$.`, r`Pour $a>0$, le minimum de $x+\dfrac{a}{x}$ sur $]0\,;\,+\infty[$ est atteint en $x=\sqrt a$.`, r`Pour $x>0$, $x+\dfrac{1}{x}\geq2$ avec égalité si et seulement si $x=1$.`, r`Pour $x>0$, $x+\dfrac{1}{x}\leq2$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 4 },
    { title: r`Minimum global sur un intervalle ouvert`, prompt: r`Si $f$ est dérivable et convexe sur un intervalle ouvert $I$ et si $f(c)$ est le minimum global de $f$ sur $I$, alors $f'(c)=0$. Répondre oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 4 },
    { title: r`Équivalence pour un point intérieur`, prompt: r`Soit $f$ dérivable et convexe sur un intervalle $I$, et $c$ un point intérieur à $I$. Laquelle des conditions est équivalente au fait que $f(c)$ est le minimum global de $f$ sur $I$ ?`, type: "qcm", options: [r`$f(c)=0$`, r`$f''(c)=0$`, r`$f'(c)=0$`, r`$f'(c)>0$`], answer: { type: "qcm", correct: [2] }, difficulty: 4 },
    { title: r`Minimum de x carré plus seize sur x`, prompt: r`Quelle est la valeur minimale de $f(x)=x^2+\dfrac{16}{x}$ sur $]0\,;\,+\infty[$ ?`, type: "numeric", answer: { type: "numeric", value: 12 }, difficulty: 5 },
    { title: r`Minimum sur un intervalle ouvert`, prompt: r`Sur $I=]1\,;\,+\infty[$, la fonction $f(x)=x^2$ admet-elle un minimum global ? Répondre oui ou non.`, type: "short", answer: { type: "short", accepted: ["non"] }, difficulty: 5 },
    { title: r`Critère de minimum global et tangente`, prompt: r`Lesquelles des affirmations suivantes sont vraies ?`, type: "multi", options: [r`Si $f$ est convexe et dérivable sur $I$ et si $f'(c)=0$ avec $c$ intérieur à $I$, alors $f(x)\geq f(c)$ pour tout $x\in I$.`, r`Si $f$ est convexe et dérivable sur $I$ et si $c$ est une borne de $I$, alors $f'(c)=0$ est nécessaire pour que $f(c)$ soit le minimum global.`, r`Pour $f(x)=x^2-4x+1$ sur $\mathbb{R}$, le minimum global est atteint en $x=2$ et vaut $-3$.`, r`La fonction $x\mapsto x+\dfrac{a}{x}$ pour $a>0$ admet un minimum global sur $]0\,;\,+\infty[$, égal à $2\sqrt a$.`], answer: { type: "multi", correct: [0, 2, 3] }, difficulty: 6 },
    { title: r`Synthèse sur la convexité et le minimum global`, prompt: r`Lesquelles des affirmations suivantes sont vraies ?`, type: "multi", options: [r`Si $f$ est convexe et dérivable sur un intervalle ouvert $I$ et s'il existe $c\in I$ tel que $f'(c)=0$, alors $f(c)$ est le minimum global de $f$ sur $I$.`, r`Si $f$ est convexe et dérivable sur $I$ et si $f(c)$ est le minimum global avec $c$ intérieur à $I$, alors $f'(c)=0$.`, r`Si $f$ est convexe et dérivable sur $I$ et si $c$ est une borne de $I$, alors $f(c)$ est nécessairement le minimum global de $f$ sur $I$.`, r`Pour $f(x)=x^2$ sur $[1\,;\,2]$, le minimum global est atteint en $1$ et $f'(1)=2\neq0$.`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 6 },
  ],
  "tle-exponentielle-p10-s2": [
    { title: r`Minimum de $x\mapsto\mathrm{e}^x-x$`, prompt: r`Quelle est la valeur du minimum de la fonction $f(x)=\mathrm{e}^x-x$ sur $\mathbb{R}$ ?`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 1 },
    { title: r`Inégalité $\mathrm{e}^x\ge1+x$`, prompt: r`Pour tout réel $x$, on a :`, type: "qcm", options: [r`$\mathrm{e}^x\ge1-x$`, r`$\mathrm{e}^x\ge1+x$`, r`$\mathrm{e}^x\ge x$`, r`$\mathrm{e}^x\ge1+x+x^2$`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Validité de $\mathrm{e}^x\ge1+x$`, prompt: r`A-t-on $\mathrm{e}^x\ge1+x$ pour tout réel $x$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 1 },
    { title: r`Équation $\mathrm{e}^x=1+x$`, prompt: r`Quelle est l'unique solution de l'équation $\mathrm{e}^x=1+x$ ?`, type: "numeric", answer: { type: "numeric", value: 0 }, difficulty: 1 },
    { title: r`Cas d'égalité dans $\mathrm{e}^x\ge1+x$`, prompt: r`Il y a égalité dans $\mathrm{e}^x\ge1+x$ si et seulement si :`, type: "qcm", options: [r`$x=1$`, r`$x=0$`, r`$x=-1$`, r`$x=\mathrm{e}$`], answer: { type: "qcm", correct: [1] }, difficulty: 2 },
    { title: r`Valeur de $\mathrm{e}^x+\mathrm{e}^{-x}$ en $0$`, prompt: r`Quelle est la valeur de $\mathrm{e}^x+\mathrm{e}^{-x}$ lorsque $x=0$ ?`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 2 },
    { title: r`Inégalité d'ordre $2$ pour $x\ge0$`, prompt: r`Pour tout réel $x\ge0$, on a :`, type: "qcm", options: [r`$\mathrm{e}^x\le1+x$`, r`$\mathrm{e}^x\le1+x+\frac{x^2}{2}$`, r`$\mathrm{e}^x\ge1+x+\frac{x^2}{2}$`, r`$\mathrm{e}^x=1+x+\frac{x^2}{2}$`], answer: { type: "qcm", correct: [2] }, difficulty: 2 },
    { title: r`Majoration par $\frac{1}{1-x}$`, prompt: r`A-t-on $\mathrm{e}^x\le\frac{1}{1-x}$ pour tout réel $x<1$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 2 },
    { title: r`Trois inégalités classiques`, prompt: r`Cocher les inégalités vraies sur tout leur domaine indiqué.`, type: "multi", options: [r`pour tout réel $x$, $\mathrm{e}^x\ge1+x$`, r`pour tout réel $x\ge0$, $\mathrm{e}^x\ge1+x+\frac{x^2}{2}$`, r`pour tout réel $x<1$, $\mathrm{e}^x\le\frac{1}{1-x}$`, r`pour tout réel $x$, $\mathrm{e}^x\ge1+x+\frac{x^2}{2}$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 3 },
    { title: r`Énoncé de la convexité de $\exp$`, prompt: r`L'inégalité de convexité de la fonction exponentielle s'écrit, pour tous réels $x,y$ et tout $t\in[0,1]$ :`, type: "qcm", options: [r`$\mathrm{e}^{tx+(1-t)y}\ge t\,\mathrm{e}^x+(1-t)\,\mathrm{e}^y$`, r`$\mathrm{e}^{tx+(1-t)y}=t\,\mathrm{e}^x+(1-t)\,\mathrm{e}^y$`, r`$\mathrm{e}^{tx+(1-t)y}\le t\,\mathrm{e}^x+(1-t)\,\mathrm{e}^y$`, r`$\mathrm{e}^{tx+(1-t)y}\le\mathrm{e}^{tx}+\mathrm{e}^{(1-t)y}$`], answer: { type: "qcm", correct: [2] }, difficulty: 3 },
    { title: r`Limite de $\frac{\mathrm{e}^x+\mathrm{e}^{-x}-2}{x^2}$`, prompt: r`Quelle est la limite $\lim_{x\to0}\frac{\mathrm{e}^x+\mathrm{e}^{-x}-2}{x^2}$ ?`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 3 },
    { title: r`Conséquence de la convexité`, prompt: r`En prenant $y=-x$ et $t=\frac12$ dans l'inégalité de convexité de $\exp$, on obtient :`, type: "qcm", options: [r`$\mathrm{e}^x+\mathrm{e}^{-x}\le2$`, r`$\mathrm{e}^x+\mathrm{e}^{-x}\ge2$`, r`$\mathrm{e}^x+\mathrm{e}^{-x}\ge1$`, r`$\mathrm{e}^x+\mathrm{e}^{-x}=2$`], answer: { type: "qcm", correct: [1] }, difficulty: 3 },
    { title: r`Inégalité au milieu`, prompt: r`A-t-on $\mathrm{e}^{(x+y)/2}\le\frac{\mathrm{e}^x+\mathrm{e}^y}{2}$ pour tous réels $x$ et $y$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 4 },
    { title: r`Synthèse sur les inégalités et la convexité`, prompt: r`Cocher les affirmations vraies sur les inégalités de l'exponentielle.`, type: "multi", options: [r`pour tous réels $x,y$ et tout $t\in[0,1]$, $\mathrm{e}^{tx+(1-t)y}\le t\,\mathrm{e}^x+(1-t)\,\mathrm{e}^y$`, r`pour tous réels $x,y$, $\mathrm{e}^{(x+y)/2}\le\frac{\mathrm{e}^x+\mathrm{e}^y}{2}$`, r`pour tout réel $x$, $\mathrm{e}^x+\mathrm{e}^{-x}\ge2$`, r`pour tout réel $x$, $\mathrm{e}^x\ge1+x+\frac{x^2}{2}$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 4 },
    { title: r`Limite de $\frac{1+x}{\mathrm{e}^x}$ en $+\infty$`, prompt: r`Quelle est la limite $\lim_{x\to+\infty}\frac{1+x}{\mathrm{e}^x}$ ?`, type: "numeric", answer: { type: "numeric", value: 0 }, difficulty: 4 },
    { title: r`Limite de $\frac{\mathrm{e}^{2x}+\mathrm{e}^{-2x}-2}{x^2}$`, prompt: r`Quelle est la limite $\lim_{x\to0}\frac{\mathrm{e}^{2x}+\mathrm{e}^{-2x}-2}{x^2}$ ?`, type: "numeric", answer: { type: "numeric", value: 4 }, difficulty: 4 },
    { title: r`Majoration $\mathrm{e}^x\le\frac{1}{1-x}$`, prompt: r`Pour tout réel $x<1$, laquelle de ces inégalités est vraie ?`, type: "qcm", options: [r`$\mathrm{e}^x\le\frac{1}{1-x}$`, r`$\mathrm{e}^x\ge\frac{1}{1-x}$`, r`$\mathrm{e}^x\le1-x$`, r`$\mathrm{e}^x=\frac{1}{1-x}$`], answer: { type: "qcm", correct: [0] }, difficulty: 5 },
    { title: r`Domaine de l'inégalité d'ordre $2$`, prompt: r`A-t-on $\mathrm{e}^x\ge1+x+\frac{x^2}{2}$ pour tout réel $x$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["non"] }, difficulty: 5 },
    { title: r`Synthèse finale sur les inégalités`, prompt: r`Cocher les inégalités vraies sur tout leur domaine indiqué.`, type: "multi", options: [r`pour tout réel $x$, $\mathrm{e}^x\ge1+x$`, r`pour tout réel $x<1$, $\mathrm{e}^x\le\frac{1}{1-x}$`, r`pour tous réels $x,y$ et tout $t\in[0,1]$, $\mathrm{e}^{tx+(1-t)y}\le t\,\mathrm{e}^x+(1-t)\,\mathrm{e}^y$`, r`pour tout réel $x$, $\mathrm{e}^x\ge1+x+\frac{x^2}{2}$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 6 },
    { title: r`Limite de $\frac{\mathrm{e}^{3x}-1-3x-\frac{9x^2}{2}}{x^3}$`, prompt: r`Quelle est la limite $\lim_{x\to0}\frac{\mathrm{e}^{3x}-1-3x-\frac{9x^2}{2}}{x^3}$ ?`, type: "numeric", answer: { type: "numeric", value: 4.5 }, difficulty: 6 },
  ],
  "tle-derivation-convexite-p10-s0": [
    { title: r`Dérivée de $u^n$`, prompt: r`La dérivée de $u^n$ (pour $n\in\mathbb{N}^*$) est :`, type: "qcm", options: [r`$n\,u^{n-1}$`, r`$n\,u'\,u^n$`, r`$n\,u'\,u^{n-1}$`, r`$u'\,u^{n-1}$`], answer: { type: "qcm", correct: [2] }, difficulty: 1 },
    { title: r`Dérivée de $e^{2x}$`, prompt: r`Combien vaut la dérivée de $x\mapsto e^{2x}$ ?`, type: "qcm", options: [r`$e^{2x}$`, r`$2e^{2x}$`, r`$2xe^{2x}$`, r`$e^{2x+1}$`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Nombre dérivé de $\sqrt{x}$ en $4$`, prompt: r`Soit $f(x)=\sqrt{x}$ pour $x>0$. Combien vaut $f'(4)$ ?`, type: "numeric", answer: { type: "numeric", value: 0.25 }, difficulty: 1 },
    { title: r`Dérivée de $\sin u$`, prompt: r`Vrai ou faux : si $u$ est dérivable, alors $(\sin u)'=u'\cos u$. Répondre vrai ou faux.`, type: "short", answer: { type: "short", accepted: ["vrai"] }, difficulty: 1 },
    { title: r`Dérivée de $\cos(3x)$`, prompt: r`Combien vaut la dérivée de $x\mapsto\cos(3x)$ ?`, type: "qcm", options: [r`$3\sin(3x)$`, r`$\sin(3x)$`, r`$-3\sin(3x)$`, r`$-3\cos(3x)$`], answer: { type: "qcm", correct: [2] }, difficulty: 2 },
    { title: r`Dérivée de $(3x+1)^4$`, prompt: r`Combien vaut la dérivée de $x\mapsto(3x+1)^4$ ?`, type: "qcm", options: [r`$(3x+1)^3$`, r`$12(3x+1)^3$`, r`$4(3x+1)^3$`, r`$12(3x+1)^4$`], answer: { type: "qcm", correct: [1] }, difficulty: 2 },
    { title: r`Dérivée de $\sqrt{2x+1}$ en $0$`, prompt: r`Soit $f(x)=\sqrt{2x+1}$ pour $x>-\frac{1}{2}$. Combien vaut $f'(0)$ ?`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 2 },
    { title: r`Dérivée de $\frac{1}{x^2+1}$`, prompt: r`Combien vaut la dérivée de $x\mapsto\frac{1}{x^2+1}$ ?`, type: "qcm", options: [r`$\frac{2x}{(x^2+1)^2}$`, r`$-\frac{1}{(x^2+1)^2}$`, r`$-\frac{2x}{x^2+1}$`, r`$-\frac{2x}{(x^2+1)^2}$`], answer: { type: "qcm", correct: [3] }, difficulty: 2 },
    { title: r`Dérivée de $e^u$`, prompt: r`Vrai ou faux : si $u$ est dérivable, alors $(e^u)'=u\,e^u$. Répondre vrai ou faux.`, type: "short", answer: { type: "short", accepted: ["faux"] }, difficulty: 3 },
    { title: r`Dérivée de $\ln(x^2+1)$ en $1$`, prompt: r`Soit $f(x)=\ln(x^2+1)$. Combien vaut $f'(1)$ ?`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 3 },
    { title: r`Dérivée de $\sin(x^2)$`, prompt: r`Combien vaut la dérivée de $x\mapsto\sin(x^2)$ ?`, type: "qcm", options: [r`$\cos(x^2)$`, r`$2x\cos(x^2)$`, r`$2x\sin(x^2)$`, r`$-2x\cos(x^2)$`], answer: { type: "qcm", correct: [1] }, difficulty: 3 },
    { title: r`Dérivée de $\sqrt{x^2+3}$ en $1$`, prompt: r`Soit $f(x)=\sqrt{x^2+3}$. Combien vaut $f'(1)$ ?`, type: "numeric", answer: { type: "numeric", value: 0.5 }, difficulty: 3 },
    { title: r`Dérivée de $(x^2+1)^5$ en $1$`, prompt: r`Soit $f(x)=(x^2+1)^5$. Combien vaut $f'(1)$ ?`, type: "numeric", answer: { type: "numeric", value: 160 }, difficulty: 4 },
    { title: r`Condition de définition de $(\sqrt u)'$`, prompt: r`La formule $(\sqrt{u})'=\frac{u'}{2\sqrt{u}}$ s'applique lorsque $u$ est strictement ... (répondre par un mot).`, type: "short", answer: { type: "short", accepted: ["positive"] }, difficulty: 4 },
    { title: r`Formules de dérivation composée`, prompt: r`Parmi les formules suivantes, lesquelles sont correctes ? (Plusieurs réponses possibles.)`, type: "multi", options: [r`$(e^u)'=u'e^u$.`, r`$(\cos u)'=u'\sin u$.`, r`$\left(\frac{1}{u}\right)'=-\frac{u'}{u^2}$.`, r`$(\tan u)'=u'(1+\tan^2 u)$.`], answer: { type: "multi", correct: [0, 2, 3] }, difficulty: 4 },
    { title: r`Dérivée de $\ln(\cos x)$`, prompt: r`Sur un intervalle où $\cos x>0$, combien vaut la dérivée de $x\mapsto\ln(\cos x)$ ?`, type: "qcm", options: [r`$-\tan x$`, r`$\tan x$`, r`$-\frac{1}{\cos x}$`, r`$\frac{1}{\cos x}$`], answer: { type: "qcm", correct: [0] }, difficulty: 4 },
    { title: r`Dérivée de $\frac{1}{(x^2+1)^2}$ en $1$`, prompt: r`Soit $f(x)=\frac{1}{(x^2+1)^2}$. Combien vaut $f'(1)$ ?`, type: "numeric", answer: { type: "numeric", value: -0.5 }, difficulty: 5 },
    { title: r`Dérivées composées : vrai ou faux`, prompt: r`Parmi les affirmations suivantes, lesquelles sont vraies ? (Plusieurs réponses possibles.)`, type: "multi", options: [r`Pour $n\in\mathbb{N}^*$, $(u^n)'=n\,u^{n-1}$.`, r`Si $u>0$, alors $(\sqrt{u})'=\frac{u'}{2\sqrt{u}}$.`, r`Si $u\ne0$, alors $\left(\frac{1}{u}\right)'=-\frac{u'}{u^2}$.`, r`$(\cos u)'=u'\sin u$.`], answer: { type: "multi", correct: [1, 2] }, difficulty: 5 },
    { title: r`Dérivée de $\sin\left(\frac{1}{x}\right)$`, prompt: r`Pour $x\ne0$, combien vaut la dérivée de $x\mapsto\sin\left(\frac{1}{x}\right)$ ?`, type: "qcm", options: [r`$-\frac{\cos(1/x)}{x^2}$`, r`$\frac{\cos(1/x)}{x^2}$`, r`$-\frac{\sin(1/x)}{x^2}$`, r`$\frac{1}{x^2}\sin\left(\frac{1}{x}\right)$`], answer: { type: "qcm", correct: [0] }, difficulty: 6 },
    { title: r`Conditions d'application des formules`, prompt: r`Parmi les affirmations suivantes, lesquelles sont vraies ? (Plusieurs réponses possibles.)`, type: "multi", options: [r`La formule $(\sqrt{u})'=\frac{u'}{2\sqrt{u}}$ s'applique lorsque $u>0$.`, r`La formule $(u^n)'=n\,u'\,u^{n-1}$ pour $n<0$ exige $u\ne0$.`, r`La formule $(\ln u)'=\frac{u'}{u}$ s'applique pour $u\ge0$.`, r`Là où $\cos u\ne0$, on a $(\tan u)'=\frac{u'}{\cos^2 u}$.`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 6 },
  ],
  "tle-derivation-convexite-p10-s1": [
    { title: r`Dérivée seconde de $x^5$`, prompt: r`Combien vaut la dérivée seconde de $x\mapsto x^5$ ?`, type: "qcm", options: [r`$5x^4$`, r`$20x^3$`, r`$20x^4$`, r`$4x^3$`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Dérivée seconde de $\sin x$`, prompt: r`Combien vaut la dérivée seconde de $x\mapsto\sin x$ ?`, type: "qcm", options: [r`$\sin x$`, r`$\cos x$`, r`$-\sin x$`, r`$-\cos x$`], answer: { type: "qcm", correct: [2] }, difficulty: 1 },
    { title: r`Dérivée seconde de $\ln x$ en $1$`, prompt: r`Soit $f(x)=\ln x$ pour $x>0$. Combien vaut $f''(1)$ ?`, type: "numeric", answer: { type: "numeric", value: -1 }, difficulty: 1 },
    { title: r`Dérivée seconde de $\cos x$`, prompt: r`Vrai ou faux : la dérivée seconde de $x\mapsto\cos x$ est $-\cos x$. Répondre vrai ou faux.`, type: "short", answer: { type: "short", accepted: ["vrai"] }, difficulty: 1 },
    { title: r`Dérivée seconde de $e^{3x}$`, prompt: r`Combien vaut la dérivée seconde de $x\mapsto e^{3x}$ ?`, type: "qcm", options: [r`$3e^{3x}$`, r`$9e^{3x}$`, r`$6e^{3x}$`, r`$e^{3x}$`], answer: { type: "qcm", correct: [1] }, difficulty: 2 },
    { title: r`Dérivée seconde de $\frac{1}{x}$`, prompt: r`Pour $x\ne0$, combien vaut la dérivée seconde de $x\mapsto\frac{1}{x}$ ?`, type: "qcm", options: [r`$-\frac{1}{x^2}$`, r`$\frac{1}{x^2}$`, r`$\frac{2}{x^3}$`, r`$-\frac{2}{x^3}$`], answer: { type: "qcm", correct: [2] }, difficulty: 2 },
    { title: r`Dérivée seconde de $x^4$ en $1$`, prompt: r`Soit $f(x)=x^4$. Combien vaut $f''(1)$ ?`, type: "numeric", answer: { type: "numeric", value: 12 }, difficulty: 2 },
    { title: r`Dérivée seconde de $\cos x$`, prompt: r`Combien vaut la dérivée seconde de $x\mapsto\cos x$ ?`, type: "qcm", options: [r`$-\cos x$`, r`$\cos x$`, r`$-\sin x$`, r`$\sin x$`], answer: { type: "qcm", correct: [0] }, difficulty: 2 },
    { title: r`Signe de $(\sqrt{x})''$`, prompt: r`Vrai ou faux : pour $x>0$, $(\sqrt{x})''=\frac{1}{4x\sqrt{x}}$. Répondre vrai ou faux.`, type: "short", answer: { type: "short", accepted: ["faux"] }, difficulty: 3 },
    { title: r`Dérivée seconde de $e^{2x}$ en $0$`, prompt: r`Soit $f(x)=e^{2x}$. Combien vaut $f''(0)$ ?`, type: "numeric", answer: { type: "numeric", value: 4 }, difficulty: 3 },
    { title: r`Dérivée seconde de $\tan x$`, prompt: r`Là où $\cos x\ne0$, combien vaut la dérivée seconde de $x\mapsto\tan x$ ?`, type: "qcm", options: [r`$\frac{2\sin x}{\cos^3 x}$`, r`$\frac{1}{\cos^2 x}$`, r`$\frac{2\sin x}{\cos^2 x}$`, r`$-\frac{2\sin x}{\cos^3 x}$`], answer: { type: "qcm", correct: [0] }, difficulty: 3 },
    { title: r`Dérivée seconde de $\ln x$ en $2$`, prompt: r`Soit $f(x)=\ln x$ pour $x>0$. Combien vaut $f''(2)$ ?`, type: "numeric", answer: { type: "numeric", value: -0.25 }, difficulty: 3 },
    { title: r`Dérivée seconde de $\sqrt{x}$ en $4$`, prompt: r`Soit $f(x)=\sqrt{x}$ pour $x>0$. Combien vaut $f''(4)$ ?`, type: "numeric", answer: { type: "numeric", value: -0.03125 }, difficulty: 4 },
    { title: r`Signe de la dérivée seconde de $\sqrt{x}$`, prompt: r`Sur $]0,+\infty[$, la dérivée seconde de $x\mapsto\sqrt{x}$ est de signe ... (répondre par un mot : positif ou négatif).`, type: "short", answer: { type: "short", accepted: ["négatif"] }, difficulty: 4 },
    { title: r`Dérivées secondes usuelles`, prompt: r`Parmi les formules suivantes, lesquelles sont correctes ? (Plusieurs réponses possibles.)`, type: "multi", options: [r`$(e^{ax})''=a^2 e^{ax}$.`, r`$(\ln x)''=\frac{1}{x^2}$ pour $x>0$.`, r`$(\cos x)''=-\cos x$.`, r`$\left(\frac{1}{x}\right)''=\frac{2}{x^3}$ pour $x\ne0$.`], answer: { type: "multi", correct: [0, 2, 3] }, difficulty: 4 },
    { title: r`Dérivée seconde de $e^{x^2}$`, prompt: r`Combien vaut la dérivée seconde de $x\mapsto e^{x^2}$ ?`, type: "qcm", options: [r`$2(1+2x^2)e^{x^2}$`, r`$2e^{x^2}$`, r`$4x^2e^{x^2}$`, r`$(2+4x)e^{x^2}$`], answer: { type: "qcm", correct: [0] }, difficulty: 4 },
    { title: r`Dérivée seconde de $\tan x$ en $\frac{\pi}{4}$`, prompt: r`Combien vaut la dérivée seconde de $x\mapsto\tan x$ en $x=\frac{\pi}{4}$ ?`, type: "numeric", answer: { type: "numeric", value: 4 }, difficulty: 5 },
    { title: r`Dérivées secondes : vrai ou faux`, prompt: r`Parmi les affirmations suivantes, lesquelles sont vraies ? (Plusieurs réponses possibles.)`, type: "multi", options: [r`Pour $n\ge2$, $(x^n)''=n(n-1)x^{n-2}$.`, r`$(\sin x)''=-\sin x$.`, r`Pour $x>0$, $(\ln x)''=-\frac{1}{x^2}$.`, r`Pour $x>0$, $(\sqrt{x})''=\frac{1}{4x\sqrt{x}}$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 5 },
    { title: r`Dérivée seconde de $x\sin x$`, prompt: r`Combien vaut la dérivée seconde de $x\mapsto x\sin x$ ?`, type: "qcm", options: [r`$-\sin x$`, r`$2\sin x+x\cos x$`, r`$-x\sin x$`, r`$2\cos x-x\sin x$`], answer: { type: "qcm", correct: [3] }, difficulty: 6 },
    { title: r`Formules de dérivées secondes`, prompt: r`Parmi les affirmations suivantes, lesquelles sont vraies ? (Plusieurs réponses possibles.)`, type: "multi", options: [r`$(e^{ax})''=a^2 e^{ax}$ pour tout réel $a$.`, r`$(\tan x)''=\frac{2\sin x}{\cos^3 x}$ là où $\cos x\ne0$.`, r`Pour $x>0$, $(\ln x)''=\frac{1}{x^2}$.`, r`Pour $x\ne0$, $\left(\frac{1}{x}\right)''=\frac{2}{x^3}$.`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 6 },
  ],
  "tle-derivation-convexite-p10-s2": [
    { title: r`Définition de la convexité`, prompt: r`Une fonction $f$ est convexe sur $I$ si et seulement si, pour tous $a,b\in I$ et $t\in[0\,;\,1]$ :`, type: "qcm", options: [r`$f((1-t)a+tb)\le(1-t)f(a)+tf(b)$`, r`$f((1-t)a+tb)\ge(1-t)f(a)+tf(b)$`, r`$f((1-t)a+tb)=(1-t)f(a)+tf(b)$`, r`$f(ta+(1-t)b)\le t f(a)+(1-t)f(b)$ avec $t\notin[0\,;\,1]$`], answer: { type: "qcm", correct: [0] }, difficulty: 1 },
    { title: r`Définition de la concavité`, prompt: r`Une fonction $f$ est concave sur $I$ si et seulement si, pour tous $a,b\in I$ et $t\in[0\,;\,1]$ :`, type: "qcm", options: [r`$f((1-t)a+tb)\le(1-t)f(a)+tf(b)$`, r`$f((1-t)a+tb)=(1-t)f(a)+tf(b)$`, r`$f((1-t)a+tb)<(1-t)f(a)+tf(b)$`, r`$f((1-t)a+tb)\ge(1-t)f(a)+tf(b)$`], answer: { type: "qcm", correct: [3] }, difficulty: 1 },
    { title: r`Dérivée seconde de $x^2$`, prompt: r`Soit $f(x)=x^2$. Combien vaut $f''(x)$ ?`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 1 },
    { title: r`Critère de convexité`, prompt: r`Vrai ou faux : si $f''(x)\ge0$ pour tout $x\in I$, alors $f$ est convexe sur $I$. Répondre vrai ou faux.`, type: "short", answer: { type: "short", accepted: ["vrai"] }, difficulty: 1 },
    { title: r`Signe de la dérivée seconde d'une fonction convexe`, prompt: r`Si $f$ est deux fois dérivable et convexe sur $I$, alors sur $I$ :`, type: "qcm", options: [r`$f''(x)\ge0$`, r`$f''(x)\le0$`, r`$f''(x)=0$`, r`$f''(x)<0$`], answer: { type: "qcm", correct: [0] }, difficulty: 2 },
    { title: r`Convexité de $x^3$ sur les réels négatifs`, prompt: r`Sur $]-\infty,0[$, la fonction $x\mapsto x^3$ est :`, type: "qcm", options: [r`convexe`, r`concave`, r`ni convexe ni concave`, r`affine`], answer: { type: "qcm", correct: [1] }, difficulty: 2 },
    { title: r`Dérivée seconde de $x^2-4x+1$`, prompt: r`Soit $f(x)=x^2-4x+1$. Combien vaut $f''(x)$ ?`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 2 },
    { title: r`Fonction de dérivée seconde nulle`, prompt: r`Si $f''(x)=0$ pour tout $x\in I$, alors $f$ est ... sur $I$.`, type: "qcm", options: [r`constante`, r`affine`, r`strictement croissante`, r`strictement convexe`], answer: { type: "qcm", correct: [1] }, difficulty: 2 },
    { title: r`Convexité stricte et signe de $f''$`, prompt: r`Vrai ou faux : si $f''(x)\ge0$ sur $I$, alors $f$ est strictement convexe sur $I$. Répondre vrai ou faux.`, type: "short", answer: { type: "short", accepted: ["faux"] }, difficulty: 3 },
    { title: r`Dérivée seconde de $x^3$ en $1$`, prompt: r`Soit $f(x)=x^3$. Combien vaut $f''(1)$ ?`, type: "numeric", answer: { type: "numeric", value: 6 }, difficulty: 3 },
    { title: r`Critère de concavité`, prompt: r`Soit $f$ deux fois dérivable sur $I$. $f$ est concave sur $I$ si et seulement si :`, type: "qcm", options: [r`$f''(x)\ge0$ sur $I$`, r`$f''(x)\le0$ sur $I$`, r`$f''(x)=0$ sur $I$`, r`$f'(x)\ge0$ sur $I$`], answer: { type: "qcm", correct: [1] }, difficulty: 3 },
    { title: r`Dérivée seconde de $\ln x$ en $1$`, prompt: r`Soit $f(x)=\ln x$ pour $x>0$. Combien vaut $f''(1)$ ?`, type: "numeric", answer: { type: "numeric", value: -1 }, difficulty: 3 },
    { title: r`Dérivée seconde de $x^3-3x$ en $2$`, prompt: r`Soit $f(x)=x^3-3x$. Combien vaut $f''(2)$ ?`, type: "numeric", answer: { type: "numeric", value: 12 }, difficulty: 4 },
    { title: r`Position de la corde`, prompt: r`Si $f$ est convexe sur $I$, pour tous $a,b\in I$ et $t\in[0\,;\,1]$, on a $f((1-t)a+tb)\le(1-t)f(a)+tf(b)$. La corde est alors située ... de la courbe (répondre par un mot : au-dessus ou en-dessous).`, type: "short", answer: { type: "short", accepted: ["au-dessus"] }, difficulty: 4 },
    { title: r`Critères de convexité et de concavité`, prompt: r`Parmi les affirmations suivantes, lesquelles sont vraies ? (Plusieurs réponses possibles.)`, type: "multi", options: [r`Si $f''\ge0$ sur $I$, alors $f$ est convexe sur $I$.`, r`Si $f$ est convexe sur $I$, la corde entre deux points de sa courbe est en dessous de la courbe.`, r`Si $f$ est concave sur $I$, alors $f''\le0$ sur $I$ (lorsque $f$ est deux fois dérivable).`, r`Si $f''=0$ sur $I$, alors $f$ est affine sur $I$.`], answer: { type: "multi", correct: [0, 2, 3] }, difficulty: 4 },
    { title: r`Conséquence de $f''=0$`, prompt: r`Si $f''(x)=0$ pour tout $x$ de l'intervalle $I$, alors :`, type: "qcm", options: [r`$f$ est constante sur $I$`, r`$f$ est affine sur $I$`, r`$f$ est strictement croissante sur $I$`, r`$f$ est strictement convexe sur $I$`], answer: { type: "qcm", correct: [1] }, difficulty: 4 },
    { title: r`Inégalité de convexité avec $t=0{,}25$`, prompt: r`Soit $f(x)=x^2$. On prend $a=0$, $b=4$ et $t=0{,}25$. Combien vaut $(1-t)f(a)+t f(b)$ ?`, type: "numeric", answer: { type: "numeric", value: 4 }, difficulty: 5 },
    { title: r`Fonctions convexes sur $\mathbb{R}$`, prompt: r`Parmi les fonctions suivantes, lesquelles sont convexes sur l'intervalle indiqué ? (Plusieurs réponses possibles.)`, type: "multi", options: [r`$x\mapsto x^2$ sur $\mathbb{R}$`, r`$x\mapsto e^x$ sur $\mathbb{R}$`, r`$x\mapsto\ln x$ sur $]0,+\infty[$`, r`$x\mapsto x^4$ sur $\mathbb{R}$`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 5 },
    { title: r`Nature de $x^4$`, prompt: r`La fonction $f(x)=x^4$ est :`, type: "qcm", options: [r`convexe sur $\mathbb{R}$`, r`concave sur $\mathbb{R}$`, r`ni convexe ni concave sur $\mathbb{R}$`, r`affine sur $\mathbb{R}$`], answer: { type: "qcm", correct: [0] }, difficulty: 6 },
    { title: r`Synthèse sur la convexité`, prompt: r`Parmi les affirmations suivantes, lesquelles sont vraies ? (Plusieurs réponses possibles.)`, type: "multi", options: [r`Une fonction deux fois dérivable sur $I$ est convexe si et seulement si $f''\ge0$ sur $I$.`, r`Une fonction deux fois dérivable sur $I$ est concave si et seulement si $f''\le0$ sur $I$.`, r`Si $f''=0$ sur $I$, alors $f$ est constante sur $I$.`, r`La fonction $x\mapsto x^3$ est concave sur $]-\infty,0[$.`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 6 },
  ],
  "tle-derivation-convexite-p10-s3": [
    { title: r`Inégalité des tangentes pour une fonction convexe`, prompt: r`Si $f$ est convexe et dérivable sur $I$, alors pour tous $a,x\in I$ :`, type: "qcm", options: [r`$f(x)\ge f(a)+f'(a)(x-a)$`, r`$f(x)\le f(a)+f'(a)(x-a)$`, r`$f(x)=f(a)+f'(a)(x-a)$`, r`$f(x)\ge f(a)$`], answer: { type: "qcm", correct: [0] }, difficulty: 1 },
    { title: r`Inégalité des tangentes pour une fonction concave`, prompt: r`Si $f$ est concave et dérivable sur $I$, alors pour tous $a,x\in I$ :`, type: "qcm", options: [r`$f(x)\ge f(a)+f'(a)(x-a)$`, r`$f(x)=f(a)+f'(a)(x-a)$`, r`$f(x)\ge f(a)$`, r`$f(x)\le f(a)+f'(a)(x-a)$`], answer: { type: "qcm", correct: [3] }, difficulty: 1 },
    { title: r`Ordonnée à l'origine d'une tangente`, prompt: r`La tangente à la parabole $y=x^2$ au point d'abscisse $1$ a pour équation $y=2x+b$. Combien vaut $b$ ?`, type: "numeric", answer: { type: "numeric", value: -1 }, difficulty: 1 },
    { title: r`Position de la courbe convexe et de ses tangentes`, prompt: r`Vrai ou faux : si $f$ est convexe et dérivable, alors sa courbe est au-dessus de chacune de ses tangentes. Répondre vrai ou faux.`, type: "short", answer: { type: "short", accepted: ["vrai"] }, difficulty: 1 },
    { title: r`Équation de la tangente à une parabole`, prompt: r`L'équation de la tangente à la courbe de $f(x)=x^2$ au point d'abscisse $1$ est :`, type: "qcm", options: [r`$y=2x-1$`, r`$y=2x+1$`, r`$y=x-1$`, r`$y=x^2-1$`], answer: { type: "qcm", correct: [0] }, difficulty: 2 },
    { title: r`Inégalité de la corde pour une fonction convexe`, prompt: r`Si $f$ est convexe sur $I$, $a<b$ et $x\in[a\,;\,b]$, alors :`, type: "qcm", options: [r`$f(x)\ge f(a)+\frac{f(b)-f(a)}{b-a}(x-a)$`, r`$f(x)\le f(a)+\frac{f(b)-f(a)}{b-a}(x-a)$`, r`$f(x)=f(a)+\frac{f(b)-f(a)}{b-a}(x-a)$`, r`$f(x)\le f(a)$`], answer: { type: "qcm", correct: [1] }, difficulty: 2 },
    { title: r`Ordonnée d'une corde en $x=1$`, prompt: r`Soit $f(x)=x^2$. Pour $a=0$, $b=2$ et $x=1$, combien vaut $f(a)+\frac{f(b)-f(a)}{b-a}(x-a)$ ?`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 2 },
    { title: r`Pentes des cordes pour une fonction convexe`, prompt: r`Si $f$ est convexe et $a<b<c$, alors :`, type: "qcm", options: [r`$\frac{f(b)-f(a)}{b-a}\ge\frac{f(c)-f(b)}{c-b}$`, r`$\frac{f(b)-f(a)}{b-a}=\frac{f(c)-f(b)}{c-b}$`, r`$\frac{f(b)-f(a)}{c-b}\ge\frac{f(c)-f(b)}{b-a}$`, r`$\frac{f(b)-f(a)}{b-a}\le\frac{f(c)-f(b)}{c-b}$`], answer: { type: "qcm", correct: [3] }, difficulty: 2 },
    { title: r`Inégalité renversée des tangentes`, prompt: r`Vrai ou faux : si $f$ est convexe sur $I$, alors pour tous $a,x\in I$, $f(x)\le f(a)+f'(a)(x-a)$. Répondre vrai ou faux.`, type: "short", answer: { type: "short", accepted: ["faux"] }, difficulty: 3 },
    { title: r`Tangente à $\sqrt{x}$ évaluée en $9$`, prompt: r`Soit $f(x)=\sqrt{x}$. Combien vaut l'ordonnée de la tangente à la courbe en $x=4$, évaluée en $x=9$ ?`, type: "numeric", answer: { type: "numeric", value: 3.25 }, difficulty: 3 },
    { title: r`Croissance des pentes des cordes`, prompt: r`Si $f$ est convexe et $a<b<c$, alors :`, type: "qcm", options: [r`$\frac{f(b)-f(a)}{b-a}\ge\frac{f(c)-f(b)}{c-b}$`, r`$\frac{f(b)-f(a)}{b-a}=\frac{f(c)-f(b)}{c-b}$`, r`$\frac{f(b)-f(a)}{b-a}\le\frac{f(c)-f(b)}{c-b}$`, r`$\frac{f(b)-f(a)}{c-b}\le\frac{f(c)-f(b)}{b-a}$`], answer: { type: "qcm", correct: [2] }, difficulty: 3 },
    { title: r`Pente d'une corde pour $x^3$`, prompt: r`Soit $f(x)=x^3$. Combien vaut $\frac{f(2)-f(1)}{2-1}$ ?`, type: "numeric", answer: { type: "numeric", value: 7 }, difficulty: 3 },
    { title: r`Tangente à $e^x$ évaluée en $1$`, prompt: r`Soit $f(x)=e^x$. La tangente en $0$ a pour équation $y=1+x$. Combien vaut cette expression en $x=1$ ?`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 4 },
    { title: r`Comparer deux pentes de cordes`, prompt: r`Si $f$ est convexe et $a<b<c$, alors $\frac{f(b)-f(a)}{b-a}$ est ... à $\frac{f(c)-f(b)}{c-b}$ (répondre par un mot : inférieure ou supérieure).`, type: "short", answer: { type: "short", accepted: ["inférieure"] }, difficulty: 4 },
    { title: r`Tangentes, cordes et pentes`, prompt: r`Parmi les affirmations suivantes, lesquelles sont vraies ? (Plusieurs réponses possibles.)`, type: "multi", options: [r`Si $f$ est convexe sur $I$, alors pour tous $a,x\in I$, $f(x)\ge f(a)+f'(a)(x-a)$.`, r`Si $f$ est concave sur $I$, alors pour tous $a,x\in I$, $f(x)\le f(a)+f'(a)(x-a)$.`, r`Si $f$ est convexe sur $I$, $a<b$ et $x\in[a\,;\,b]$, alors $f(x)\ge f(a)+\frac{f(b)-f(a)}{b-a}(x-a)$.`, r`Si $f$ est convexe et $a<b<c$, alors $\frac{f(b)-f(a)}{b-a}\le\frac{f(c)-f(b)}{c-b}$.`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 4 },
    { title: r`Inégalité $e^x\ge x+1$ par la tangente`, prompt: r`Soit $f(x)=e^x$. La tangente à la courbe en $0$ a pour équation $y=x+1$. Quelle inégalité en résulte pour tout $x$ ?`, type: "qcm", options: [r`$e^x\le x+1$`, r`$e^x\le1$`, r`$e^x\ge x+1$`, r`$e^x\le x$`], answer: { type: "qcm", correct: [2] }, difficulty: 4 },
    { title: r`Tangente à $x^2$ évaluée en $3$`, prompt: r`Soit $f(x)=x^2$. Combien vaut l'ordonnée de la tangente à la courbe en $x=2$, évaluée en $x=3$ ?`, type: "numeric", answer: { type: "numeric", value: 8 }, difficulty: 5 },
    { title: r`Propriétés des tangentes et des cordes`, prompt: r`Parmi les affirmations suivantes, lesquelles sont vraies ? (Plusieurs réponses possibles.)`, type: "multi", options: [r`Pour $f$ concave sur $I$, la courbe est en dessous de ses tangentes.`, r`Pour $f$ convexe sur $I$ et $a<b$, la corde entre $(a\,;\,f(a))$ et $(b\,;\,f(b))$ est au-dessus de la courbe sur $[a\,;\,b]$.`, r`Si $f$ est convexe et $a<b<c$, alors $\frac{f(b)-f(a)}{b-a}\ge\frac{f(c)-f(b)}{c-b}$.`, r`Si $f$ est convexe sur $I$, alors $f(x)\ge f(a)+f'(a)(x-a)$ pour tous $a,x\in I$.`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 5 },
    { title: r`Inégalité $\ln x\le x-1$ par la tangente`, prompt: r`Soit $f(x)=\ln x$ sur $]0,+\infty[$. La tangente à la courbe en $x=1$ a pour équation $y=x-1$. Quelle inégalité en résulte pour tout $x>0$ ?`, type: "qcm", options: [r`$\ln x\ge x-1$`, r`$\ln x\le x-1$`, r`$\ln x\le 1-x$`, r`$\ln x=x-1$`], answer: { type: "qcm", correct: [1] }, difficulty: 6 },
    { title: r`Synthèse sur les cordes et les pentes`, prompt: r`Parmi les affirmations suivantes, lesquelles sont vraies ? (Plusieurs réponses possibles.)`, type: "multi", options: [r`Pour $f$ convexe et $a<b$, la corde joignant $(a\,;\,f(a))$ et $(b\,;\,f(b))$ est au-dessus de la courbe sur $[a\,;\,b]$.`, r`Si $f$ est concave, pour $a<b$ et $x\in[a\,;\,b]$, $f(x)\le f(a)+\frac{f(b)-f(a)}{b-a}(x-a)$.`, r`Si $f$ est convexe et $a<b<c$, alors $\frac{f(b)-f(a)}{b-a}\le\frac{f(c)-f(b)}{c-b}$.`, r`Si $f$ est convexe sur $I$, alors $f(x)\ge f(a)+f'(a)(x-a)$ pour tous $a,x\in I$.`], answer: { type: "multi", correct: [0, 2, 3] }, difficulty: 6 },
  ],
  "tle-derivation-convexite-p10-s4": [
    { title: r`Définition d'un point d'inflexion`, prompt: r`Un point d'inflexion de la courbe représentative d'une fonction $f$ est un point où :`, type: "qcm", options: [r`la concavité de $f$ change de sens`, r`la dérivée $f'$ s'annule`, r`la fonction $f$ atteint un extremum`, r`la courbe admet une asymptote`], answer: { type: "qcm", correct: [0] }, difficulty: 1 },
    { title: r`Point d'inflexion de $x^3$ à l'origine`, prompt: r`Pour $f(x)=x^3$, le point de la courbe d'abscisse $0$ est :`, type: "qcm", options: [r`un maximum local.`, r`un minimum local.`, r`un point d'inflexion.`, r`un point de rupture.`], answer: { type: "qcm", correct: [2] }, difficulty: 1 },
    { title: r`Dérivée seconde de $x^3$ en $0$`, prompt: r`Soit $f(x)=x^3$. Combien vaut $f''(0)$ ?`, type: "numeric", answer: { type: "numeric", value: 0 }, difficulty: 1 },
    { title: r`Inflexion de $x^3$ en $0$`, prompt: r`Vrai ou faux : le point d'abscisse $0$ est un point d'inflexion de la courbe de $f(x)=x^3$. Répondre vrai ou faux.`, type: "short", answer: { type: "short", accepted: ["vrai"] }, difficulty: 1 },
    { title: r`Dérivée seconde de $x^3$`, prompt: r`Soit $f(x)=x^3$. Combien vaut sa dérivée seconde $f''(x)$ ?`, type: "qcm", options: [r`$3x^2$`, r`$6x$`, r`$6x^2$`, r`$x^2$`], answer: { type: "qcm", correct: [1] }, difficulty: 2 },
    { title: r`Changement de convexité de $x^3$`, prompt: r`Sur $\mathbb{R}$, la fonction $f(x)=x^3$ change de convexité au point d'abscisse :`, type: "qcm", options: [r`$-1$`, r`$0$`, r`$1$`, r`aucun point`], answer: { type: "qcm", correct: [1] }, difficulty: 2 },
    { title: r`Abscisse du point d'inflexion de $x^3-3x$`, prompt: r`Soit $f(x)=x^3-3x$. Combien vaut l'abscisse du point d'inflexion de sa courbe ?`, type: "numeric", answer: { type: "numeric", value: 0 }, difficulty: 2 },
    { title: r`Condition suffisante d'inflexion`, prompt: r`Soit $f$ deux fois dérivable sur un intervalle $I$. Si $f''$ s'annule en changeant de signe en $a\in I$, alors la courbe de $f$ admet en $a$ :`, type: "qcm", options: [r`un maximum local.`, r`un minimum local.`, r`un point d'inflexion.`, r`une asymptote verticale.`], answer: { type: "qcm", correct: [2] }, difficulty: 2 },
    { title: r`Inflexion de $x^4$ en $0$`, prompt: r`Vrai ou faux : la courbe de $f(x)=x^4$ admet un point d'inflexion en $x=0$. Répondre vrai ou faux.`, type: "short", answer: { type: "short", accepted: ["faux"] }, difficulty: 3 },
    { title: r`Tangente à $x^3$ en $0$`, prompt: r`Pour $f(x)=x^3$, la tangente à la courbe au point d'abscisse $0$ a pour équation :`, type: "qcm", options: [r`$y=0$`, r`$y=x$`, r`$y=x^3$`, r`$y=3x$`], answer: { type: "qcm", correct: [0] }, difficulty: 3 },
    { title: r`Point d'inflexion de $x^3-6x^2+9x$`, prompt: r`Soit $f(x)=x^3-6x^2+9x$. Combien vaut l'abscisse du point d'inflexion de sa courbe ?`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 3 },
    { title: r`Points d'inflexion de la courbe de $\sin x$`, prompt: r`La courbe de la fonction $f(x)=\sin x$ admet des points d'inflexion aux abscisses :`, type: "qcm", options: [r`$x=k\pi$, avec $k\in\mathbb{Z}$`, r`$x=\frac{\pi}{2}+k\pi$, avec $k\in\mathbb{Z}$`, r`$x=2k\pi$, avec $k\in\mathbb{Z}$`, r`aucune abscisse`], answer: { type: "qcm", correct: [0] }, difficulty: 3 },
    { title: r`Point d'inflexion de $x e^x$`, prompt: r`Soit $f(x)=x e^x$ définie sur $\mathbb{R}$. Combien vaut l'abscisse du point d'inflexion de sa courbe ?`, type: "numeric", answer: { type: "numeric", value: -2 }, difficulty: 4 },
    { title: r`La courbe de $x^3$ traverse sa tangente`, prompt: r`Au point d'abscisse $0$, la courbe de $f(x)=x^3$ ... sa tangente (répondre par un mot : traverse ou ne traverse pas).`, type: "short", answer: { type: "short", accepted: ["traverse"] }, difficulty: 4 },
    { title: r`Propriétés des points d'inflexion`, prompt: r`Parmi les affirmations suivantes, lesquelles sont vraies ? (Plusieurs réponses possibles.)`, type: "multi", options: [r`Si $f$ est deux fois dérivable et admet un point d'inflexion en $a$, alors $f''(a)=0$.`, r`Si $f''(a)=0$, alors la courbe de $f$ admet un point d'inflexion en $a$.`, r`Un point d'inflexion correspond à un changement de signe de $f''$.`, r`La courbe de $f(x)=x^3$ admet un point d'inflexion à l'origine.`], answer: { type: "multi", correct: [0, 2, 3] }, difficulty: 4 },
    { title: r`Fonction admettant un point d'inflexion en $0$`, prompt: r`Parmi les fonctions suivantes, laquelle admet un point d'inflexion en $x=0$ ?`, type: "qcm", options: [r`$x\mapsto x^2$`, r`$x\mapsto x^4$`, r`$x\mapsto \cos x$`, r`$x\mapsto \sin x$`], answer: { type: "qcm", correct: [3] }, difficulty: 4 },
    { title: r`Ordonnée du point d'inflexion de $x^3-3x^2+4$`, prompt: r`Soit $f(x)=x^3-3x^2+4$. Combien vaut l'ordonnée du point d'inflexion de sa courbe ?`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 5 },
    { title: r`Inflexion, concavité et tangente`, prompt: r`Parmi les affirmations suivantes, lesquelles sont vraies ? (Plusieurs réponses possibles.)`, type: "multi", options: [r`En un point d'inflexion, la courbe traverse sa tangente.`, r`Pour $f(x)=x^3$, la courbe est concave sur $]-\infty,0[$ et convexe sur $]0,+\infty[$.`, r`Si $f''(a)=0$ sans changement de signe, alors la courbe admet un point d'inflexion en $a$.`, r`La courbe de $f(x)=\sin x$ admet des points d'inflexion aux abscisses $k\pi$, avec $k\in\mathbb{Z}$.`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 5 },
    { title: r`Pente de la tangente au point d'inflexion`, prompt: r`Soit $f(x)=x^3-3x^2+4$. Combien vaut le coefficient directeur de la tangente à la courbe au point d'inflexion ?`, type: "numeric", answer: { type: "numeric", value: -3 }, difficulty: 6 },
    { title: r`Synthèse sur les points d'inflexion`, prompt: r`Parmi les affirmations suivantes, lesquelles sont vraies ? (Plusieurs réponses possibles.)`, type: "multi", options: [r`Une fonction deux fois dérivable sur $I$ est convexe sur $I$ si et seulement si $f''\ge0$ sur $I$.`, r`Si $f''$ s'annule en changeant de signe en $a$, alors la courbe de $f$ admet un point d'inflexion en $a$.`, r`Un point d'inflexion est toujours un extremum local de $f$.`, r`Pour $f(x)=x^4$, l'origine n'est pas un point d'inflexion car $f''$ ne change pas de signe en $0$.`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 6 },
  ],
  "tle-derivation-convexite-p10-s5": [
    { title: r`Inégalité exponentielle de référence`, prompt: r`Pour tout réel $x$, la fonction exponentielle vérifie :`, type: "qcm", options: [r`$e^x\ge 1+x$`, r`$e^x\le 1+x$`, r`$e^x\ge 1-x$`, r`$e^x=x$`], answer: { type: "qcm", correct: [0] }, difficulty: 1 },
    { title: r`Majoration du logarithme par $x-1$`, prompt: r`Pour tout réel $x>0$, on a :`, type: "qcm", options: [r`$\ln x\le x-1$`, r`$\ln x\ge x-1$`, r`$\ln x\le 1-x$`, r`$\ln x\ge x$`], answer: { type: "qcm", correct: [0] }, difficulty: 1 },
    { title: r`Écart à l'inégalité exponentielle en $0$`, prompt: r`Soit $f(x)=e^x-(1+x)$. Combien vaut $f(0)$ ?`, type: "numeric", answer: { type: "numeric", value: 0 }, difficulty: 1 },
    { title: r`Inégalité $e^x\ge 1+x$`, prompt: r`Vrai ou faux : pour tout réel $x$, on a $e^x\ge 1+x$. Répondre vrai ou faux.`, type: "short", answer: { type: "short", accepted: ["vrai"] }, difficulty: 1 },
    { title: r`Inégalité arithmético-géométrique`, prompt: r`Pour tous réels $a>0$ et $b>0$, on a :`, type: "qcm", options: [r`$\sqrt{ab}\le\frac{a+b}{2}$`, r`$\sqrt{ab}\ge\frac{a+b}{2}$`, r`$\frac{a+b}{2}\le a-b$`, r`$\sqrt{ab}\ge a+b$`], answer: { type: "qcm", correct: [0] }, difficulty: 2 },
    { title: r`Encadrement classique du logarithme`, prompt: r`Pour tout réel $x>0$, l'encadrement classique du logarithme est :`, type: "qcm", options: [r`$1-\frac{1}{x}\le\ln x\le x-1$`, r`$\ln x\le 1-\frac{1}{x}$`, r`$x-1\le\ln x\le 1-\frac{1}{x}$`, r`$\ln x\ge x-1$`], answer: { type: "qcm", correct: [0] }, difficulty: 2 },
    { title: r`Borne inférieure du logarithme en $2$`, prompt: r`Pour $x=2$, combien vaut la borne inférieure $1-\frac{1}{x}$ de l'encadrement du logarithme ?`, type: "numeric", answer: { type: "numeric", value: 0.5 }, difficulty: 2 },
    { title: r`Majoration de $\ln(1+t)$`, prompt: r`Pour tout réel $t>-1$, on a $\ln(1+t)\le$ ... :`, type: "qcm", options: [r`$t-1$`, r`$\frac{t}{2}$`, r`$t$`, r`$-t$`], answer: { type: "qcm", correct: [2] }, difficulty: 2 },
    { title: r`Encadrement du cosinus`, prompt: r`Vrai ou faux : pour tout réel $x\ge0$, on a $\cos x\le 1-\frac{x^2}{2}$. Répondre vrai ou faux.`, type: "short", answer: { type: "short", accepted: ["faux"] }, difficulty: 3 },
    { title: r`Comparaison de $\sin x$, $x$ et $\tan x$`, prompt: r`Pour tout réel $x\in\left[0\,;\,\frac{\pi}{2}\right[$, on a :`, type: "qcm", options: [r`$\tan x\le x\le\sin x$`, r`$x\le\sin x\le\tan x$`, r`$\sin x\le x\le\tan x$`, r`$\sin x\le\tan x\le x$`], answer: { type: "qcm", correct: [2] }, difficulty: 3 },
    { title: r`Égalité dans $e^x\ge e\,x$`, prompt: r`Quel réel $x$ rend l'inégalité $e^x\ge e\,x$ une égalité ?`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 3 },
    { title: r`Majoration de $e^x$ pour $x<1$`, prompt: r`Pour tout réel $x<1$, on a :`, type: "qcm", options: [r`$e^x\le 1-x$`, r`$e^x\le\frac{1}{1-x}$`, r`$e^x\le\frac{1}{1+x}$`, r`$e^x\le x-1$`], answer: { type: "qcm", correct: [1] }, difficulty: 3 },
    { title: r`Borne inférieure du cosinus en $1$`, prompt: r`Pour $x=1$, combien vaut $1-\frac{x^2}{2}$ ?`, type: "numeric", answer: { type: "numeric", value: 0.5 }, difficulty: 4 },
    { title: r`Cas d'égalité de $\ln(1+t)\le t$`, prompt: r`Dans l'inégalité $\ln(1+t)\le t$ valable pour $t>-1$, le cas d'égalité est $t=$ ... (répondre par un nombre).`, type: "short", answer: { type: "short", accepted: ["0"] }, difficulty: 4 },
    { title: r`Inégalités classiques usuelles`, prompt: r`Parmi les inégalités suivantes, lesquelles sont vraies sur l'intervalle indiqué ? (Plusieurs réponses possibles.)`, type: "multi", options: [r`Pour tout $x\in\mathbb{R}$, $e^x\ge 1+x$.`, r`Pour tout $x>0$, $\ln x\le x-1$.`, r`Pour tout $a>0$ et $b>0$, $\sqrt{ab}\ge\frac{a+b}{2}$.`, r`Pour tout $x\ge0$, $\sin x\le x$.`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 4 },
    { title: r`Majoration renforcée de l'exponentielle`, prompt: r`Pour tout réel $x\ge0$, on a :`, type: "qcm", options: [r`$e^x\le 1+x+\frac{x^2}{2}$`, r`$e^x\ge 1+x+\frac{x^2}{2}$`, r`$e^x\ge 1+x+x^2$`, r`$e^x\le 1-x+\frac{x^2}{2}$`], answer: { type: "qcm", correct: [1] }, difficulty: 4 },
    { title: r`Moyenne arithmétique de $2$ et $8$`, prompt: r`Pour $a=2$ et $b=8$, combien vaut la moyenne arithmétique $\frac{a+b}{2}$ ?`, type: "numeric", answer: { type: "numeric", value: 5 }, difficulty: 5 },
    { title: r`Inégalités avec $\ln(1+x)$ et $\cos x$`, prompt: r`Parmi les inégalités suivantes, lesquelles sont vraies sur l'intervalle indiqué ? (Plusieurs réponses possibles.)`, type: "multi", options: [r`Pour tout $x\in\mathbb{R}$, $e^x\ge e\,x$.`, r`Pour tout $t>-1$, $\ln(1+t)\le t$.`, r`Pour tout $x\ge0$, $\ln(1+x)\ge x-\frac{x^2}{2}$.`, r`Pour tout $x\ge0$, $\cos x\le 1-\frac{x^2}{2}$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 5 },
    { title: r`Borne exponentielle en $2$`, prompt: r`Pour $x=2$, combien vaut $1+x+\frac{x^2}{2}$ ?`, type: "numeric", answer: { type: "numeric", value: 5 }, difficulty: 6 },
    { title: r`Synthèse des inégalités classiques`, prompt: r`Parmi les inégalités suivantes, lesquelles sont vraies sur l'intervalle indiqué ? (Plusieurs réponses possibles.)`, type: "multi", options: [r`Pour tout $x>0$, $1-\frac{1}{x}\le\ln x\le x-1$.`, r`Pour tout $x\ge0$, $\sin x\ge x-\frac{x^3}{6}$.`, r`Pour tout $x\in\mathbb{R}$, $\cos x\ge 1-\frac{x^2}{2}$.`, r`Pour tout $x\in\left[0\,;\,\frac{\pi}{2}\right[$, $x\le\sin x$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 6 },
  ],
  "tle-derivation-convexite-p10-s6": [
    { title: r`Condition nécessaire d'extremum local`, prompt: r`Si $f$ est dérivable sur un intervalle ouvert $I$ et admet un extremum local en $c\in I$, alors :`, type: "qcm", options: [r`$f'(c)=0$`, r`$f''(c)=0$`, r`$f(c)=0$`, r`$f'(c)=1$`], answer: { type: "qcm", correct: [0] }, difficulty: 1 },
    { title: r`Minimum global de $x^2$`, prompt: r`Pour $f(x)=x^2$, l'unique minimum global sur $\mathbb{R}$ est atteint en :`, type: "qcm", options: [r`$x=-1$`, r`$x=0$`, r`$x=1$`, r`$x=2$`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Minimum de $x^2-4x+3$`, prompt: r`Combien vaut le minimum de $f(x)=x^2-4x+3$ sur $\mathbb{R}$ ?`, type: "numeric", answer: { type: "numeric", value: -1 }, difficulty: 1 },
    { title: r`La condition $f'(c)=0$ est-elle suffisante ?`, prompt: r`Vrai ou faux : si $f'(c)=0$, alors $f$ admet un extremum local en $c$. Répondre vrai ou faux.`, type: "short", answer: { type: "short", accepted: ["faux"] }, difficulty: 1 },
    { title: r`Nature de $x^3$ en $0$`, prompt: r`Pour $f(x)=x^3$, la fonction $f$ admet en $x=0$ :`, type: "qcm", options: [r`un minimum local`, r`un maximum local`, r`ni minimum ni maximum local`, r`un minimum global`], answer: { type: "qcm", correct: [2] }, difficulty: 2 },
    { title: r`Minimum local d'une fonction convexe`, prompt: r`Si $f$ est convexe sur $I$, un minimum local de $f$ sur $I$ est :`, type: "qcm", options: [r`un minimum global`, r`un maximum global`, r`nécessairement un point d'inflexion`, r`seulement un minimum local, pas forcément global`], answer: { type: "qcm", correct: [0] }, difficulty: 2 },
    { title: r`Maximum de $x^2$ sur $[0\,;\,2]$`, prompt: r`Combien vaut le maximum de $f(x)=x^2$ sur $[0\,;\,2]$ ?`, type: "numeric", answer: { type: "numeric", value: 4 }, difficulty: 2 },
    { title: r`Localisation du maximum d'une fonction convexe`, prompt: r`Si $f$ est convexe sur $[a\,;\,b]$, son maximum est atteint :`, type: "qcm", options: [r`au milieu de $[a\,;\,b]$`, r`en $a$ ou en $b$`, r`uniquement au point où $f'$ s'annule`, r`en aucun point en général`], answer: { type: "qcm", correct: [1] }, difficulty: 2 },
    { title: r`Minimum global d'une fonction strictement convexe`, prompt: r`Vrai ou faux : si $f$ est strictement convexe sur $I$ et $f'(c)=0$, alors $c$ est l'unique minimum global de $f$ sur $I$. Répondre vrai ou faux.`, type: "short", answer: { type: "short", accepted: ["vrai"] }, difficulty: 3 },
    { title: r`Minimum de $x^2-2x+3$`, prompt: r`Pour $f(x)=x^2-2x+3$, le minimum global est atteint en :`, type: "qcm", options: [r`$x=-1$`, r`$x=0$`, r`$x=1$`, r`$x=2$`], answer: { type: "qcm", correct: [2] }, difficulty: 3 },
    { title: r`Valeur du minimum de $x^2-2x+3$`, prompt: r`Combien vaut le minimum de $f(x)=x^2-2x+3$ sur $\mathbb{R}$ ?`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 3 },
    { title: r`Conséquence de la stricte convexité`, prompt: r`Si $f$ est strictement convexe sur $I$ et $f'(c)=0$, alors :`, type: "qcm", options: [r`$c$ est l'unique minimum global de $f$ sur $I$`, r`$c$ est l'unique maximum global de $f$ sur $I$`, r`$f$ n'admet pas de minimum sur $I$`, r`$c$ est un point d'inflexion de la courbe de $f$`], answer: { type: "qcm", correct: [0] }, difficulty: 3 },
    { title: r`Minimum de $e^x-x$`, prompt: r`Combien vaut le minimum de $f(x)=e^x-x$ sur $\mathbb{R}$ ?`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 4 },
    { title: r`Abscisse du maximum de $x^2$ sur $[-1\,;\,2]$`, prompt: r`Pour $f(x)=x^2$ sur $[-1\,;\,2]$, le maximum est atteint en $x=$ ... (répondre par un nombre).`, type: "short", answer: { type: "short", accepted: ["2"] }, difficulty: 4 },
    { title: r`Conditions d'extremum et convexité`, prompt: r`Parmi les affirmations suivantes, lesquelles sont vraies ? (Plusieurs réponses possibles.)`, type: "multi", options: [r`Si $f$ est dérivable sur un intervalle ouvert et $f'(c)=0$, alors $f$ admet un extremum local en $c$.`, r`Si $f$ admet un extremum local en $c$ intérieur à son domaine et est dérivable en $c$, alors $f'(c)=0$.`, r`Si $f$ est convexe sur $I$, tout minimum local de $f$ sur $I$ est un minimum global.`, r`Pour $f$ convexe sur $[a\,;\,b]$, le maximum de $f$ est atteint en $a$ ou en $b$.`], answer: { type: "multi", correct: [1, 2, 3] }, difficulty: 4 },
    { title: r`Fonction avec $f'(0)=0$ sans extremum`, prompt: r`Parmi les fonctions suivantes, laquelle vérifie $f'(0)=0$ sans admettre d'extremum local en $0$ ?`, type: "qcm", options: [r`$x\mapsto x^2$`, r`$x\mapsto x^4$`, r`$x\mapsto \cos x$`, r`$x\mapsto x^3$`], answer: { type: "qcm", correct: [3] }, difficulty: 4 },
    { title: r`Maximum de $\ln x-x$`, prompt: r`Combien vaut le maximum de $f(x)=\ln x-x$ sur $]0\,;\,+\infty[$ ?`, type: "numeric", answer: { type: "numeric", value: -1 }, difficulty: 5 },
    { title: r`Optimisation et stricte convexité`, prompt: r`Parmi les affirmations suivantes, lesquelles sont vraies ? (Plusieurs réponses possibles.)`, type: "multi", options: [r`Une fonction strictement convexe sur $I$ et telle que $f'(c)=0$ admet en $c$ son unique maximum global.`, r`Une fonction strictement convexe sur $I$ et telle que $f'(c)=0$ admet en $c$ son unique minimum global.`, r`La fonction $x\mapsto x^3$ montre que la condition $f'(c)=0$ n'est pas suffisante pour obtenir un extremum.`, r`Sur un segment $[a\,;\,b]$, une fonction convexe atteint son maximum en $a$ ou en $b$.`], answer: { type: "multi", correct: [1, 2, 3] }, difficulty: 5 },
    { title: r`Maximum de $x^3-3x$ sur $[-2\,;\,2]$`, prompt: r`Combien vaut le maximum de $f(x)=x^3-3x$ sur $[-2\,;\,2]$ ?`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 6 },
    { title: r`Synthèse sur l'optimisation`, prompt: r`Parmi les affirmations suivantes, lesquelles sont vraies ? (Plusieurs réponses possibles.)`, type: "multi", options: [r`Si $f$ est dérivable sur un intervalle ouvert et admet un extremum local en $c$, alors $f'(c)=0$.`, r`La réciproque de l'affirmation précédente est vraie.`, r`Si $f$ est convexe sur $I$, un minimum local de $f$ sur $I$ est un minimum global.`, r`Si $f$ est strictement convexe sur $I$ et $f'(c)=0$, alors $c$ est l'unique minimum global de $f$ sur $I$.`], answer: { type: "multi", correct: [0, 2, 3] }, difficulty: 6 },
  ],
};

export const solutions: Record<string, string[]> = {
  "tle-derivation-convexite-p0-s0": [
    r`**Étape 1 — Calculer les deux premières dérivées.**
Pour $f(x)=x^2$, on a $f'(x)=2x$, puis
$$f''(x)=2.$$

**Étape 2 — Étudier le signe de $f''$.**
La dérivée seconde est constante et strictement positive sur $\mathbb{R}$ : pour tout réel $x$, $f''(x)=2>0$.

**Étape 3 — Conclure sur la convexité.**
Comme $f''\ge 0$ sur $\mathbb{R}$, la fonction $f$ est convexe sur $\mathbb{R}$. Sa courbe, une parabole tournée vers le haut, est bien située au-dessus de ses tangentes. La proposition B est correcte.

> **Conclusion.** La bonne réponse est la proposition B : « $f$ est convexe sur $\mathbb{R}$. ».`,
    r`**Étape 1 — Dériver une première fois.**
Pour $f(x)=x^3$, la règle de dérivation d'un monôme donne
$$f'(x)=3x^2.$$

**Étape 2 — Dériver une seconde fois.**
En dérivant $f'$, on obtient
$$f''(x)=6x.$$

**Étape 3 — Évaluer en $x=2$ et interpréter.**
On remplace $x$ par $2$ :
$$f''(2)=6\times 2=12.$$
Comme $f''(x)>0$ pour $x>0$, la fonction $f$ est convexe sur $]0,+\infty[$, ce qui est cohérent avec une dérivée seconde positive en $2$.

> **Conclusion.** La valeur de $f''(2)$ vaut $\boxed{12}$.`,
    r`**Étape 1 — Relier le signe de $f''$ aux variations de $f'$.**
La fonction $f'$ est dérivable sur $I$ et sa dérivée est $f''$. Si $f''(x)\ge 0$ pour tout $x\in I$, alors $f'$ est croissante sur $I$.

**Étape 2 — Relier les variations de $f'$ à la convexité.**
Une fonction dont la dérivée est croissante sur un intervalle est convexe sur cet intervalle : la pente des tangentes augmente lorsque l'on se déplace vers la droite, donc la courbe se tourne vers le haut.

**Étape 3 — Conclure.**
Sous l'hypothèse $f''\ge 0$ sur $I$, la fonction $f$ est bien convexe sur $I$. La réponse est oui.

> **Conclusion.** La réponse est « oui ».`,
    r`**Étape 1 — Justifier les propositions A et B.**
Si $f''\ge 0$ sur $I$, alors $f'$ est croissante et $f$ est convexe sur $I$ : la proposition A est vraie. Si $f''\le 0$ sur $I$, alors $f'$ est décroissante et $f$ est concave sur $I$ : la proposition B est vraie.

**Étape 2 — Justifier la proposition C.**
Si $f''$ s'annule en changeant de signe en $a$, la convexité de $f$ change de sens de part et d'autre de $a$. La courbe traverse alors sa tangente en $a$ : la courbe admet un point d'inflexion en $a$. La proposition C est vraie.

**Étape 3 — Réfuter la proposition D.**
L'annulation de $f''$ en $a$ ne suffit pas : il faut que $f''$ change de signe. Par exemple, pour $f(x)=x^4$, on a $f''(x)=12x^2$, donc $f''(0)=0$, mais $f''\ge 0$ partout : la courbe reste convexe et n'admet pas de point d'inflexion en $0$. La proposition D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Si $f''\ge 0$ sur un intervalle $I$, alors $f$ est convexe sur $I$. », la proposition B : « Si $f''\le 0$ sur un intervalle $I$, alors $f$ est concave sur $I$. » et la proposition C : « Si $f''$ s'annule en changeant de signe en $a$, alors la courbe de $f$ admet un point d'inflexion en $a$. ».`,
    r`**Étape 1 — Dériver une première fois.**
Pour $f(x)=e^{2x}$, la formule de dérivation de $e^{u}$ avec $u(x)=2x$ donne
$$f'(x)=2e^{2x}.$$

**Étape 2 — Dériver une seconde fois.**
En dérivant $f'$, on multiplie à nouveau par la dérivée de $2x$, qui vaut $2$ :
$$f''(x)=2\times 2e^{2x}=4e^{2x}.$$

**Étape 3 — Évaluer en $x=0$ et interpréter.**
Comme $e^0=1$,
$$f''(0)=4e^0=4.$$
De plus $f''(x)=4e^{2x}>0$ pour tout réel $x$, donc $f$ est convexe sur $\mathbb{R}$.

> **Conclusion.** La valeur de $f''(0)$ vaut $\boxed{4}$.`,
    r`**Étape 1 — Calculer $f'$ et $f''$.**
Pour $f(x)=x^3-3x^2$, on a
$$f'(x)=3x^2-6x, \qquad f''(x)=6x-6=6(x-1).$$

**Étape 2 — Étudier le signe de $f''$.**
La dérivée seconde s'annule pour $x=1$. Elle est strictement négative pour $x<1$ et strictement positive pour $x>1$. En $x=1$, $f''$ change donc de signe.

**Étape 3 — Conclure.**
La courbe de $f$ admet un point d'inflexion au point d'abscisse $1$. La proposition C est correcte. La proposition D est fausse, car $f''$ change bien de signe en $1$. Les propositions A et B sont fausses.

> **Conclusion.** La bonne réponse est la proposition C : « $x=1$ ».`,
    r`**Étape 1 — Dériver deux fois.**
Pour $f(x)=x^3-3x^2$,
$$f'(x)=3x^2-6x, \qquad f''(x)=6x-6.$$

**Étape 2 — Évaluer en $x=0$.**
On remplace $x$ par $0$ :
$$f''(0)=6\times 0-6=-6.$$

**Étape 3 — Vérifier le signe et interpréter.**
Pour $x=0$, on a bien $f''(0)<0$, ce qui signifie que la courbe est localement tournée vers le bas au voisinage de $0$. Plus généralement, $f''(x)<0$ pour $x<1$, donc $f$ est concave sur $]-\infty,1]$. Le calcul est cohérent.

> **Conclusion.** La valeur de $f''(0)$ vaut $\boxed{-6}$.`,
    r`**Étape 1 — Calculer la dérivée seconde.**
Pour $f(x)=x^3$, on a $f'(x)=3x^2$ puis
$$f''(x)=6x.$$

**Étape 2 — Étudier le signe de $f''$.**
La fonction $f''$ change de signe en $0$ : $f''(x)<0$ pour $x<0$ et $f''(x)>0$ pour $x>0$. Ainsi $f$ est concave sur $]-\infty,0]$ et convexe sur $[0,+\infty[$.

**Étape 3 — Conclure.**
La fonction $f$ n'est pas convexe sur $\mathbb{R}$ tout entier, puisque sa courbe est tournée vers le bas pour $x<0$. La réponse est non.

> **Conclusion.** La réponse est « non ».`,
    r`**Étape 1 — Vérifier les propositions A, B et D.**
Pour $f(x)=x^2$, $f''(x)=2>0$ : $f$ est convexe sur $\mathbb{R}$, donc A est vraie. Pour $f(x)=e^x$, $f''(x)=e^x>0$ : $f$ est convexe sur $\mathbb{R}$, donc B est vraie. Pour $f(x)=x^4$, $f''(x)=12x^2\ge 0$ : $f$ est convexe sur $\mathbb{R}$, donc D est vraie.

**Étape 2 — Réfuter la proposition C.**
Pour $f(x)=\ln x$ sur $]0,+\infty[$, on a $f'(x)=\frac{1}{x}$ puis
$$f''(x)=-\frac{1}{x^2}<0.$$
La fonction $\ln$ est donc concave, et non convexe, sur $]0,+\infty[$. La proposition C est fausse.

**Étape 3 — Conclure.**
Les fonctions convexes sur l'intervalle indiqué sont celles des propositions A, B et D.

> **Conclusion.** Les bonnes réponses sont la proposition A : « La fonction définie par $f(x)=x^2$ sur $\mathbb{R}$. », la proposition B : « La fonction définie par $f(x)=e^x$ sur $\mathbb{R}$. » et la proposition D : « La fonction définie par $f(x)=x^4$ sur $\mathbb{R}$. ».`,
    r`**Étape 1 — Dériver une première fois.**
Pour $f(x)=e^x-1-x$, on a
$$f'(x)=e^x-1.$$

**Étape 2 — Dériver une seconde fois.**
En dérivant $f'$, la constante $-1$ disparaît et la dérivée de $e^x$ est $e^x$ :
$$f''(x)=e^x.$$

**Étape 3 — Évaluer en $x=0$.**
On obtient
$$f''(0)=e^0=1.$$
La dérivée seconde est positive sur $\mathbb{R}$, ce qui confirme que $f$ est convexe.

> **Conclusion.** La valeur de $f''(0)$ vaut $\boxed{1}$.`,
    r`**Étape 1 — Dériver $f$ une première fois.**
Pour $f(x)=x e^x$, la règle du produit donne
$$f'(x)=1\times e^x+x\times e^x=e^x(1+x).$$

**Étape 2 — Dériver une seconde fois.**
On applique à nouveau la règle du produit à $f'(x)=e^x(1+x)$ :
$$f''(x)=e^x(1+x)+e^x\times 1=e^x(x+2).$$

**Étape 3 — Évaluer en $x=0$ et interpréter.**
Comme $e^0=1$,
$$f''(0)=e^0(0+2)=2.$$
De plus $f''(x)=e^x(x+2)>0$ pour $x>-2$, donc $f$ est convexe sur $]-2,+\infty[$.

> **Conclusion.** La valeur de $f''(0)$ vaut $\boxed{2}$.`,
    r`**Étape 1 — Calculer $f''$ et étudier son signe.**
Pour $f(x)=x^3-3x^2$, on a $f'(x)=3x^2-6x$ puis
$$f''(x)=6x-6=6(x-1).$$
Ainsi $f''(x)\ge 0$ si et seulement si $x\ge 1$, et $f''(x)\le 0$ si et seulement si $x\le 1$.

**Étape 2 — En déduire la convexité.**
La fonction $f$ est donc convexe sur $[1,+\infty[$ et concave sur $]-\infty,1]$. La proposition B est correcte. Les propositions A et C sont fausses.

**Étape 3 — Écarter la proposition D.**
L'annulation de $f''$ en $x=1$ ne suffit pas à empêcher de connaître la convexité : c'est le signe de $f''$ de part et d'autre de $1$ qui permet de conclure. Ici $f''$ change de signe en $1$, ce qui donne un point d'inflexion. La proposition D est fausse.

> **Conclusion.** La bonne réponse est la proposition B : « $[1,+\infty[$ ».`,
    r`**Étape 1 — Calculer la dérivée seconde.**
Pour $f(x)=x^4$, on a $f'(x)=4x^3$ puis
$$f''(x)=12x^2.$$

**Étape 2 — Étudier le signe de $f''$.**
Pour tout réel $x$, $x^2\ge 0$, donc $f''(x)=12x^2\ge 0$. La dérivée seconde s'annule en $0$, mais elle ne devient jamais strictement négative.

**Étape 3 — Conclure.**
Comme $f''\ge 0$ sur $\mathbb{R}$, la fonction $f$ est convexe sur $\mathbb{R}$. La réponse est oui. Cet exemple montre que $f''$ peut s'annuler sans que la convexité change.

> **Conclusion.** La réponse est « oui ».`,
    r`**Étape 1 — Vérifier les propositions A et B.**
Pour $f(x)=x^3$, on a $f'(x)=3x^2$ et $f''(x)=6x$ : la proposition A est vraie. Le signe de $f''$ est celui de $x$, donc $f''\le 0$ sur $]-\infty,0]$ et $f''\ge 0$ sur $[0,+\infty[$. La fonction $f$ est concave sur $]-\infty,0]$ et convexe sur $[0,+\infty[$ : la proposition B est vraie.

**Étape 2 — Vérifier la proposition C.**
En $x=0$, $f''$ s'annule et change de signe : négative avant $0$, positive après $0$. La courbe de $f$ traverse donc sa tangente à l'origine, qui est le point de coordonnées $(0,0)$. La proposition C est vraie.

**Étape 3 — Réfuter la proposition D.**
La fonction $f$ n'est pas convexe sur $\mathbb{R}$ : elle est concave sur $]-\infty,0]$. La proposition D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $f''(x)=6x$ pour tout réel $x$. », la proposition B : « $f$ est concave sur $]-\infty,0]$ et convexe sur $[0,+\infty[$. » et la proposition C : « La courbe de $f$ admet un point d'inflexion à l'origine. ».`,
    r`**Étape 1 — Dériver une première fois.**
Pour $f(x)=x e^{2x}$, la règle du produit donne
$$f'(x)=1\times e^{2x}+x\times 2e^{2x}=e^{2x}(1+2x).$$

**Étape 2 — Dériver une seconde fois.**
On applique la règle du produit à $f'(x)=e^{2x}(1+2x)$ :
$$f''(x)=2e^{2x}(1+2x)+e^{2x}\times 2=e^{2x}(2+4x+2)=e^{2x}(4+4x).$$

**Étape 3 — Évaluer en $x=0$.**
Comme $e^0=1$,
$$f''(0)=e^0(4+0)=4.$$

> **Conclusion.** La valeur de $f''(0)$ vaut $\boxed{4}$.`,
    r`**Étape 1 — Déterminer la tangente en $0$.**
Pour $f(x)=e^x$, on a $f(0)=e^0=1$ et $f'(x)=e^x$, donc $f'(0)=1$. L'équation de la tangente en $0$ est
$$y=f(0)+f'(0)(x-0)=1+x.$$

**Étape 2 — Utiliser la convexité.**
La dérivée seconde de $f$ est $f''(x)=e^x>0$ pour tout réel $x$. La fonction exponentielle est donc convexe sur $\mathbb{R}$ : sa courbe est située au-dessus de chacune de ses tangentes.

**Étape 3 — Conclure.**
En particulier, pour la tangente en $0$, on a $e^x\ge 1+x$ pour tout réel $x$. La proposition A est correcte. Les propositions B et C sont fausses, et la proposition D est fausse car la tangente en $0$ est définie sur $\mathbb{R}$ et $e^x$ est définie sur $\mathbb{R}$.

> **Conclusion.** La bonne réponse est la proposition A : « La courbe est au-dessus de sa tangente : $e^x\ge 1+x$ pour tout réel $x$. ».`,
    r`**Étape 1 — Étudier une fonction auxiliaire.**
Posons $g(x)=\ln x-x+1$ sur $]0,+\infty[$. Alors
$$g'(x)=\frac{1}{x}-1=\frac{1-x}{x}.$$
La dérivée $g'$ est positive sur $]0,1]$ et négative sur $[1,+\infty[$.

**Étape 2 — En déduire le maximum de $g$.**
La fonction $g$ est donc croissante sur $]0,1]$ et décroissante sur $[1,+\infty[$. Elle atteint son maximum en $x=1$, et ce maximum vaut
$$g(1)=\ln 1-1+1=0.$$

**Étape 3 — Conclure.**
Ainsi $g(x)\le 0$ pour tout $x>0$, ce qui donne $\ln x-x+1\le 0$, soit $\ln x\le x-1$. La proposition D est correcte. La proposition A est fausse (l'inégalité correcte est $e^x\ge 1+x$), la proposition B est fausse et la proposition C est fausse pour $x>0$.

> **Conclusion.** La bonne réponse est la proposition D : « $\ln x\le x-1$ pour tout $x>0$. ».`,
    r`**Étape 1 — Poser une fonction auxiliaire.**
Pour $x\ge0$, posons $f(x)=x-\sin x$. L'inégalité $\sin x\le x$ équivaut à $f(x)\ge 0$.

**Étape 2 — Étudier les variations de $f$.**
On a
$$f'(x)=1-\cos x.$$
Or $\cos x\le 1$ pour tout réel $x$, donc $f'(x)\ge 0$ pour tout $x\ge0$. La fonction $f$ est croissante sur $[0,+\infty[$.

**Étape 3 — Conclure.**
Comme $f(0)=0-\sin 0=0$ et que $f$ est croissante sur $[0,+\infty[$, on a $f(x)\ge f(0)=0$ pour tout $x\ge0$. Donc $\sin x\le x$ pour tout $x\ge0$. La réponse est oui.

> **Conclusion.** La réponse est « oui ».`,
    r`**Étape 1 — Justifier les propositions A et B.**
La fonction exponentielle est convexe sur $\mathbb{R}$ et sa tangente en $0$ est $y=1+x$, donc $e^x\ge 1+x$ pour tout réel $x$ : la proposition A est vraie. La fonction logarithme est concave sur $]0,+\infty[$ et sa tangente en $1$ est $y=x-1$, donc $\ln x\le x-1$ pour tout $x>0$ : la proposition B est vraie.

**Étape 2 — Justifier la proposition C.**
Pour $x\ge0$, posons $f(x)=x-\sin x$. On a $f'(x)=1-\cos x\ge0$, donc $f$ est croissante sur $[0,+\infty[$. Comme $f(0)=0$, on a $f(x)\ge0$, soit $\sin x\le x$ pour tout $x\ge0$. La proposition C est vraie.

**Étape 3 — Réfuter la proposition D.**
L'annulation de $f''$ en $a$ ne suffit pas à assurer un point d'inflexion : il faut un changement de signe de $f''$. Par exemple, $f(x)=x^4$ vérifie $f''(0)=0$ mais $f''(x)=12x^2\ge0$ partout, donc pas d'inflexion en $0$. La proposition D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Pour tout réel $x$, $e^x\ge 1+x$. », la proposition B : « Pour tout $x>0$, $\ln x\le x-1$. » et la proposition C : « Pour tout $x\ge0$, $\sin x\le x$. ».`,
    r`**Étape 1 — Chercher les variations de $f$.**
Pour $f(x)=e^x-x$, on a
$$f'(x)=e^x-1.$$
Comme $e^x>1$ pour $x>0$ et $e^x<1$ pour $x<0$, $f'$ s'annule en $0$, est négative sur $]-\infty,0[$ et positive sur $]0,+\infty[$.

**Étape 2 — Identifier le minimum.**
La fonction $f$ est donc décroissante sur $]-\infty,0]$ et croissante sur $[0,+\infty[$. Elle admet donc un minimum en $x=0$. On peut aussi noter que $f''(x)=e^x>0$, donc $f$ est convexe.

**Étape 3 — Calculer ce minimum.**
La valeur minimale est
$$f(0)=e^0-0=1.$$

> **Conclusion.** Le minimum de $f$ sur $\mathbb{R}$ vaut $\boxed{1}$.`,
  ],
  "tle-derivation-convexite-p1-s0": [
    r`**Étape 1 — Identifier la composée.**
On pose $u(x)=3x+1$, donc $u'(x)=3$. La fonction $f$ est la composée de la fonction puissance $t\mapsto t^4$ et de $u$ : $f(x)=u(x)^4$.

**Étape 2 — Appliquer la formule.**
Pour $f=u^4$, la formule donne
$$f'(x)=4u(x)^3\times u'(x)=4(3x+1)^3\times 3=12(3x+1)^3.$$

**Étape 3 — Choisir la proposition.**
La proposition B est correcte. La proposition A oublie le facteur $u'(x)=3$, et la proposition C utilise un mauvais coefficient. La proposition D est fausse : la fonction affine $3x+1$ est dérivable sur $\mathbb{R}$ et la composée l'est aussi.

> **Conclusion.** La bonne réponse est la proposition B : « $12(3x+1)^3$ ».`,
    r`**Étape 1 — Poser $u$ et calculer $u'$.**
On pose $u(x)=2x+1$. Cette fonction affine est dérivable sur $\mathbb{R}$ et
$$u'(x)=2.$$

**Étape 2 — Dériver la puissance.**
La fonction $f$ est définie par $f(x)=u(x)^3$. La formule donne
$$f'(x)=3u(x)^2\times u'(x)=3(2x+1)^2\times 2=6(2x+1)^2.$$

**Étape 3 — Évaluer en $x=0$.**
On remplace $x$ par $0$ :
$$f'(0)=6(2\times 0+1)^2=6\times 1=6.$$
Le résultat est bien cohérent avec le facteur $u'=2$ oublié trop souvent.

> **Conclusion.** La valeur de $f'(0)$ vaut $\boxed{6}$.`,
    r`**Étape 1 — Identifier la composée.**
On pose $u(x)=3x+1$, donc $u'(x)=3$. La fonction $f(x)=(3x+1)^4$ s'écrit $f=u^4$.

**Étape 2 — Appliquer la formule de la puissance.**
On a
$$f'(x)=4u(x)^3\times u'(x)=4(3x+1)^3\times 3=12(3x+1)^3.$$

**Étape 3 — Conclure.**
La dérivée annoncée dans l'énoncé correspond bien au calcul : le facteur $u'(x)=3$ a été pris en compte. La réponse est oui.

> **Conclusion.** La réponse est « oui ».`,
    r`**Étape 1 — Vérifier les formules de puissance, de racine et d'exponentielle.**
Si $f=u^n$, alors $f'=n u' u^{n-1}$ : la proposition A est vraie. Si $f=\sqrt{u}$ avec $u>0$, alors $f'=\frac{u'}{2\sqrt{u}}$ : la proposition B est vraie. Si $f=e^u$, alors $f'=u'e^u$ : la proposition C est vraie.

**Étape 2 — Réfuter la proposition D.**
Pour une composée $f\circ u$, la dérivée est
$$(f\circ u)'=(f'\circ u)\times u',$$
et non la composée $f'\circ u'$. Il faut multiplier la dérivée de $f$ évaluée en $u(x)$ par la dérivée de $u$.

**Étape 3 — Conclure.**
Les formules correctes sont celles des propositions A, B et C. La proposition D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « La dérivée de $u^n$ est $n u' u^{n-1}$. », la proposition B : « La dérivée de $\sqrt{u}$ est $\frac{u'}{2\sqrt{u}}$ lorsque $u>0$. » et la proposition C : « La dérivée de $e^u$ est $u' e^u$. ».`,
    r`**Étape 1 — Identifier $u$ et son domaine.**
On pose $u(x)=2x+1$. La fonction $f(x)=\sqrt{2x+1}$ est définie et dérivable lorsque $u(x)>0$, c'est-à-dire pour $x>-\frac{1}{2}$. On a $u'(x)=2$.

**Étape 2 — Appliquer la formule de la racine.**
Pour $u>0$,
$$f'(x)=\frac{u'(x)}{2\sqrt{u(x)}}=\frac{2}{2\sqrt{2x+1}}=\frac{1}{\sqrt{2x+1}}.$$

**Étape 3 — Évaluer en $x=0$.**
Comme $0>-\frac{1}{2}$,
$$f'(0)=\frac{1}{\sqrt{2\times 0+1}}=1.$$

> **Conclusion.** La valeur de $f'(0)$ vaut $\boxed{1}$.`,
    r`**Étape 1 — Poser $u$ et calculer $u'$.**
On pose $u(x)=x^2+1$. Pour tout réel $x$, $u(x)\ge 1>0$, donc la racine est dérivable sur $\mathbb{R}$. On a
$$u'(x)=2x.$$

**Étape 2 — Appliquer la formule.**
Pour $f(x)=\sqrt{u(x)}$,
$$f'(x)=\frac{u'(x)}{2\sqrt{u(x)}}=\frac{2x}{2\sqrt{x^2+1}}=\frac{x}{\sqrt{x^2+1}}.$$

**Étape 3 — Choisir la proposition.**
La proposition C est correcte. La proposition A oublie $u'(x)=2x$, la proposition B oublie la division par $2$, et la proposition D est fausse : la racine carrée est dérivable sur $]0,+\infty[$ et ici $u(x)>0$ partout.

> **Conclusion.** La bonne réponse est la proposition C : « $\frac{x}{\sqrt{x^2+1}}$ ».`,
    r`**Étape 1 — Identifier $u$ et son domaine.**
On pose $u(x)=2x+1$. La fonction $f(x)=\ln(2x+1)$ est définie et dérivable lorsque $u(x)>0$, soit $x>-\frac{1}{2}$. On a $u'(x)=2$.

**Étape 2 — Appliquer la formule du logarithme.**
Pour $u>0$,
$$f'(x)=\frac{u'(x)}{u(x)}=\frac{2}{2x+1}.$$

**Étape 3 — Évaluer en $x=0$.**
Comme $0>-\frac{1}{2}$,
$$f'(0)=\frac{2}{2\times 0+1}=2.$$

> **Conclusion.** La valeur de $f'(0)$ vaut $\boxed{2}$.`,
    r`**Étape 1 — Vérifier le domaine.**
On pose $u(x)=x^2+1$. Pour tout réel $x$, $x^2\ge0$, donc $u(x)\ge1>0$. La fonction $f(x)=\ln(x^2+1)$ est donc définie et dérivable sur $\mathbb{R}$.

**Étape 2 — Appliquer la formule du logarithme.**
On a $u'(x)=2x$, donc
$$f'(x)=\frac{u'(x)}{u(x)}=\frac{2x}{x^2+1}.$$

**Étape 3 — Conclure.**
La dérivée trouvée est bien $\frac{2x}{x^2+1}$. La réponse est oui.

> **Conclusion.** La réponse est « oui ».`,
    r`**Étape 1 — Vérifier les propositions A et B.**
Pour $\sin(3x+1)$, on pose $u(x)=3x+1$ et $u'(x)=3$. La dérivée est $u'\cos u=3\cos(3x+1)$ : la proposition A est vraie. Pour $e^{x^2}$, on pose $u(x)=x^2$ et $u'(x)=2x$. La dérivée est $u'e^u=2x e^{x^2}$ : la proposition B est vraie.

**Étape 2 — Vérifier la proposition C.**
Pour $\sqrt{x^2+1}$, on a $u(x)=x^2+1>0$ et $u'(x)=2x$. Donc
$$\left(\sqrt{x^2+1}\right)'=\frac{2x}{2\sqrt{x^2+1}}=\frac{x}{\sqrt{x^2+1}}.$$
La proposition C est vraie.

**Étape 3 — Réfuter la proposition D.**
Pour $(2x+1)^3$, on pose $u(x)=2x+1$, donc $u'(x)=2$. La dérivée vaut
$$3(2x+1)^2\times 2=6(2x+1)^2,$$
et non $3(2x+1)^2$. La proposition D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « La dérivée de $\sin(3x+1)$ est $3\cos(3x+1)$. », la proposition B : « La dérivée de $e^{x^2}$ est $2x e^{x^2}$. » et la proposition C : « La dérivée de $\sqrt{x^2+1}$ est $\frac{x}{\sqrt{x^2+1}}$. ».`,
    r`**Étape 1 — Poser $u$ et calculer $u'$.**
On pose $u(x)=3x$. La fonction $f(x)=\sin(3x)$ s'écrit $f(x)=\sin(u(x))$ avec
$$u'(x)=3.$$

**Étape 2 — Appliquer la formule du sinus composé.**
Pour $f=\sin u$, on a $f'=u'\cos u$. Donc
$$f'(x)=3\cos(3x).$$

**Étape 3 — Évaluer en $x=0$.**
Comme $\cos 0=1$,
$$f'(0)=3\cos 0=3\times 1=3.$$
La fonction $f$ est dérivable sur $\mathbb{R}$, car $u$ et la fonction sinus le sont.

> **Conclusion.** La valeur de $f'(0)$ vaut $\boxed{3}$.`,
    r`**Étape 1 — Poser $u$ et calculer $u'$.**
On pose $u(x)=x^2+1$. On a
$$u'(x)=2x.$$
La fonction $f(x)=(x^2+1)^3$ s'écrit $f=u^3$.

**Étape 2 — Appliquer la formule de la puissance.**
On obtient
$$f'(x)=3u(x)^2\times u'(x)=3(x^2+1)^2\times 2x=6x(x^2+1)^2.$$

**Étape 3 — Évaluer en $x=1$.**
On remplace $x$ par $1$ :
$$f'(1)=6\times 1\times (1^2+1)^2=6\times 4=24.$$

> **Conclusion.** La valeur de $f'(1)$ vaut $\boxed{24}$.`,
    r`**Étape 1 — Identifier la composée.**
On pose $u(x)=\frac{x}{x+1}$. La fonction $f$ vérifie $f(x)=u(x)^3$. La fonction $u$ est dérivable sur $\mathbb{R}\setminus\{-1\}$ et, par la règle du quotient,
$$u'(x)=\frac{1\times(x+1)-x\times 1}{(x+1)^2}=\frac{1}{(x+1)^2}.$$

**Étape 2 — Appliquer la formule de la puissance.**
On a
$$f'(x)=3u(x)^2\times u'(x)=3\left(\frac{x}{x+1}\right)^2\times\frac{1}{(x+1)^2}.$$

**Étape 3 — Simplifier et choisir la proposition.**
En regroupant les dénominateurs,
$$f'(x)=\frac{3x^2}{(x+1)^2}\times\frac{1}{(x+1)^2}=\frac{3x^2}{(x+1)^4}.$$
La proposition B est correcte. La proposition D est fausse : la fonction est dérivable sur $\mathbb{R}\setminus\{-1\}$, même si elle n'est pas définie en $-1$.

> **Conclusion.** La bonne réponse est la proposition B : « $\frac{3x^2}{(x+1)^4}$ ».`,
    r`**Étape 1 — Simplifier la fonction.**
Pour tout réel $x$, $\sqrt{x^2}=|x|$. Ainsi, pour $x<0$, $f(x)=-x$ et $f'(x)=-1$ ; pour $x>0$, $f(x)=x$ et $f'(x)=1$.

**Étape 2 — Étudier la dérivabilité en $0$.**
Le taux d'accroissement de $f$ en $0$ vaut, pour $h\ne0$,
$$\frac{f(h)-f(0)}{h}=\frac{|h|}{h}.$$
Si $h>0$, ce quotient vaut $1$ ; si $h<0$, il vaut $-1$. Les limites à droite et à gauche sont différentes.

**Étape 3 — Conclure.**
La fonction $f$ n'est donc pas dérivable en $0$, bien que $x^2$ le soit. La réponse est non.

> **Conclusion.** La réponse est « non ».`,
    r`**Étape 1 — Justifier les propositions A et B.**
Pour $\sqrt{x^2+1}$, on a $x^2+1\ge1>0$ pour tout réel $x$, donc la fonction est dérivable sur $\mathbb{R}$ : la proposition A est vraie. Pour $\ln(x^2+1)$, la quantité $x^2+1$ est strictement positive sur $\mathbb{R}$, donc la fonction est dérivable sur $\mathbb{R}$ : la proposition B est vraie.

**Étape 2 — Justifier la proposition C.**
Pour $\sqrt{x^2}$, on a $x^2>0$ pour tout $x\ne0$. La fonction est donc dérivable sur $\mathbb{R}^*$, avec
$$\left(\sqrt{x^2}\right)'=\frac{2x}{2\sqrt{x^2}}=\frac{x}{|x|}.$$
La proposition C est vraie.

**Étape 3 — Réfuter la proposition D.**
Pour $\frac{1}{x^2+1}$, le dénominateur $x^2+1$ ne s'annule jamais : la fonction est dérivable sur $\mathbb{R}$ tout entier, et pas seulement sur $\mathbb{R}^*$. La proposition D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « La fonction $x\mapsto \sqrt{x^2+1}$ est dérivable sur $\mathbb{R}$. », la proposition B : « La fonction $x\mapsto \ln(x^2+1)$ est dérivable sur $\mathbb{R}$. » et la proposition C : « La fonction $x\mapsto \sqrt{x^2}$ est dérivable sur $\mathbb{R}^*$. ».`,
    r`**Étape 1 — Poser $u$ et vérifier le domaine.**
On pose $u(x)=e^x+1$. Pour tout réel $x$, $u(x)>1>0$. La fonction $f(x)=\ln(e^x+1)$ est donc dérivable sur $\mathbb{R}$, et
$$u'(x)=e^x.$$

**Étape 2 — Appliquer la formule du logarithme composé.**
On obtient
$$f'(x)=\frac{u'(x)}{u(x)}=\frac{e^x}{e^x+1}.$$

**Étape 3 — Évaluer en $x=0$.**
Comme $e^0=1$,
$$f'(0)=\frac{1}{1+1}=\frac{1}{2}=0{,}5.$$

> **Conclusion.** La valeur de $f'(0)$ vaut $\boxed{0{,}5}$.`,
    r`**Étape 1 — Poser $u$ et calculer $u'$.**
On pose $u(x)=\sqrt{x}$. Pour $x>0$, $u$ est dérivable et
$$u'(x)=\frac{1}{2\sqrt{x}}.$$
La fonction $f(x)=e^{\sqrt{x}}$ s'écrit $f(x)=e^{u(x)}$.

**Étape 2 — Appliquer la formule de l'exponentielle composée.**
Pour $f=e^u$, on a $f'=u'e^u$. Donc
$$f'(x)=\frac{1}{2\sqrt{x}}\times e^{\sqrt{x}}=\frac{e^{\sqrt{x}}}{2\sqrt{x}}.$$

**Étape 3 — Choisir la proposition.**
La proposition A est correcte. La proposition B oublie le facteur $\frac{1}{2}$, la proposition C oublie $u'(x)$, et la proposition D est fausse car la fonction racine carrée est dérivable sur $]0,+\infty[$.

> **Conclusion.** La bonne réponse est la proposition A : « $\frac{e^{\sqrt{x}}}{2\sqrt{x}}$ ».`,
    r`**Étape 1 — Poser $u$ et calculer $u'$.**
On pose $u(x)=x^2$, donc $u'(x)=2x$. La fonction $f(x)=\sin(x^2)$ s'écrit $f(x)=\sin(u(x))$.

**Étape 2 — Appliquer la formule du sinus composé.**
Pour $f=\sin u$, on a $f'=u'\cos u$. Ainsi
$$f'(x)=2x\cos(x^2).$$

**Étape 3 — Choisir la proposition.**
La proposition D est correcte. La proposition B oublie le facteur $u'(x)=2x$, la proposition C comporte un signe moins erroné, et la proposition A est fausse : la fonction $x\mapsto x^2$ est dérivable sur $\mathbb{R}$ et la composée aussi.

> **Conclusion.** La bonne réponse est la proposition D : « $2x\cos(x^2)$ ».`,
    r`**Étape 1 — Vérifier le domaine.**
On pose $u(x)=x^2-x+1$. En complétant le carré,
$$u(x)=\left(x-\frac{1}{2}\right)^2+\frac{3}{4}>0$$
pour tout réel $x$. La fonction $f(x)=\ln(x^2-x+1)$ est donc définie et dérivable sur $\mathbb{R}$.

**Étape 2 — Calculer la dérivée.**
On a $u'(x)=2x-1$, donc
$$f'(x)=\frac{u'(x)}{u(x)}=\frac{2x-1}{x^2-x+1}.$$

**Étape 3 — Conclure.**
Comme le dénominateur ne s'annule jamais, l'expression est définie sur $\mathbb{R}$ et la fonction est dérivable sur $\mathbb{R}$. La réponse est oui.

> **Conclusion.** La réponse est « oui ».`,
    r`**Étape 1 — Vérifier les propositions A et B.**
Pour $\cos(x^2)$, on pose $u(x)=x^2$, donc $u'(x)=2x$. La dérivée est $-u'\sin u=-2x\sin(x^2)$ : la proposition A est vraie. Pour $\ln(x^2-x+1)$, on a $u(x)=x^2-x+1>0$ et $u'(x)=2x-1$; la dérivée est $\frac{2x-1}{x^2-x+1}$ : la proposition B est vraie.

**Étape 2 — Réfuter la proposition C.**
Pour $\sqrt{x^2+2x+2}$, on a $u(x)=(x+1)^2+1>0$ et $u'(x)=2x+2$. La dérivée vaut
$$\frac{u'(x)}{2\sqrt{u(x)}}=\frac{2x+2}{2\sqrt{x^2+2x+2}}=\frac{x+1}{\sqrt{x^2+2x+2}},$$
et non $\frac{2x+2}{\sqrt{x^2+2x+2}}$. La proposition C est fausse.

**Étape 3 — Vérifier la proposition D.**
Pour $e^{x^2}$, on pose $u(x)=x^2$, donc $u'(x)=2x$. La dérivée est $u'e^u=2x e^{x^2}$ : la proposition D est vraie.

> **Conclusion.** Les bonnes réponses sont la proposition A : « La dérivée de $\cos(x^2)$ est $-2x\sin(x^2)$. », la proposition B : « La dérivée de $\ln(x^2-x+1)$ est $\frac{2x-1}{x^2-x+1}$ sur $\mathbb{R}$. » et la proposition D : « La dérivée de $e^{x^2}$ est $2x e^{x^2}$ sur $\mathbb{R}$. ».`,
    r`**Étape 1 — Poser $u$ et calculer $u'$.**
On pose $u(x)=\sqrt{x^2+1}+x$. Pour tout réel $x$, $u(x)>0$ : si $x\ge0$, c'est évident, et si $x<0$, $\sqrt{x^2+1}>\sqrt{x^2}=-x$. Ainsi $f(x)=\ln u(x)$ est dérivable sur $\mathbb{R}$. De plus,
$$u'(x)=\frac{x}{\sqrt{x^2+1}}+1=\frac{x+\sqrt{x^2+1}}{\sqrt{x^2+1}}=\frac{u(x)}{\sqrt{x^2+1}}.$$

**Étape 2 — Appliquer la formule du logarithme composé.**
On obtient
$$f'(x)=\frac{u'(x)}{u(x)}=\frac{\frac{u(x)}{\sqrt{x^2+1}}}{u(x)}=\frac{1}{\sqrt{x^2+1}}.$$

**Étape 3 — Évaluer en $x=0$.**
On remplace $x$ par $0$ :
$$f'(0)=\frac{1}{\sqrt{0^2+1}}=1.$$

> **Conclusion.** La valeur de $f'(0)$ vaut $\boxed{1}$.`,
  ],
  "tle-derivation-convexite-p1-s1": [
    r`**Étape 1 — Énoncer le théorème.**
Si $u$ est dérivable sur $I$, si $f$ est dérivable sur $J$ et si $u(I)\subset J$, alors $f\circ u$ est dérivable sur $I$ et, pour tout $x\in I$,
$$(f\circ u)'(x)=f'(u(x))\times u'(x).$$

**Étape 2 — Identifier la bonne formule.**
On évalue d'abord $f'$ en $u(x)$, puis on multiplie par $u'(x)$. Cela correspond exactement à la proposition A.

**Étape 3 — Écarter les autres propositions.**
La proposition B remplace $u'(x)$ par $u(x)$, ce qui est faux. La proposition C évalue $f'$ en $x$ au lieu de $u(x)$. La proposition D est fausse : la dérivée d'une composée fait intervenir à la fois $f$ et $u$.

> **Conclusion.** La bonne réponse est la proposition A : « $f'(u(x))\times u'(x)$ ».`,
    r`**Étape 1 — Poser $u$ et $f$.**
On pose $u(x)=2x+3$, donc $u'(x)=2$, et $f(t)=t^2$, donc $f'(t)=2t$. La fonction étudiée est $f\circ u$.

**Étape 2 — Appliquer la formule de la composée.**
On a
$$(f\circ u)'(x)=f'(u(x))\times u'(x)=2(2x+3)\times 2=4(2x+3).$$

**Étape 3 — Évaluer en $x=1$.**
On remplace $x$ par $1$ :
$$(f\circ u)'(1)=4(2\times 1+3)=4\times 5=20.$$
La fonction $f\circ u$ est dérivable sur $\mathbb{R}$, car $u$ est affine et $f$ est la fonction carré.

> **Conclusion.** La valeur de $f'(1)$ vaut $\boxed{20}$.`,
    r`**Étape 1 — Rappeler la formule.**
Pour $f\circ u$, la dérivée en $x$ est
$$(f\circ u)'(x)=f'(u(x))\times u'(x).$$

**Étape 2 — Reconnaître la notation.**
L'écriture $(f'\circ u)\times u'$ signifie que l'on compose $f'$ avec $u$, puis que l'on multiplie par $u'$. Cela revient exactement à $f'(u(x))\times u'(x)$.

**Étape 3 — Conclure.**
La dérivée de $f\circ u$ est bien donnée par $(f'\circ u)\times u'$. La réponse est oui.

> **Conclusion.** La réponse est « oui ».`,
    r`**Étape 1 — Rappeler les hypothèses du théorème.**
Soit $I$ et $J$ deux intervalles. On suppose que $u:I\to\mathbb{R}$ est dérivable sur $I$, que $u(I)\subset J$, et que $f:J\to\mathbb{R}$ est dérivable sur $J$. Alors $f\circ u$ est dérivable sur $I$.

**Étape 2 — Identifier les conditions présentes.**
Les propositions A, B et C reprennent respectivement la dérivabilité de $u$, l'inclusion $u(I)\subset J$ et la dérivabilité de $f$. Ce sont bien les hypothèses du théorème.

**Étape 3 — Réfuter la proposition D.**
La croissance de $u$ n'intervient jamais dans le théorème de dérivation des composées. La proposition D est donc fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $u$ est dérivable sur $I$. », la proposition B : « $u(I)\subset J$. » et la proposition C : « $f$ est dérivable sur $J$. ».`,
    r`**Étape 1 — Identifier $u$ et $f$.**
On pose $u(x)=4x+1$, donc $u'(x)=4$. La fonction est $f\circ u$ avec $f(t)=\sqrt{t}$, définie et dérivable sur $]0,+\infty[$. Pour $x>-\frac{1}{4}$, on a $u(x)>0$.

**Étape 2 — Appliquer la formule.**
Pour $t>0$, $f'(t)=\frac{1}{2\sqrt{t}}$. Donc
$$f'(x)=f'(u(x))\times u'(x)=\frac{1}{2\sqrt{4x+1}}\times 4=\frac{2}{\sqrt{4x+1}}.$$

**Étape 3 — Évaluer en $x=0$.**
On obtient
$$f'(0)=\frac{2}{\sqrt{4\times 0+1}}=\frac{2}{1}=2.$$

> **Conclusion.** La valeur de $f'(0)$ vaut $\boxed{2}$.`,
    r`**Étape 1 — Écrire la formule en $1$.**
La dérivée de $f\circ u$ en $1$ est
$$(f\circ u)'(1)=f'(u(1))\times u'(1).$$

**Étape 2 — Remplacer par les données.**
On sait que $u(1)=2$ et $u'(1)=3$. Donc
$$(f\circ u)'(1)=f'(2)\times 3.$$
Comme $f'(2)=5$, on obtient
$$(f\circ u)'(1)=5\times 3=15.$$

**Étape 3 — Choisir la proposition.**
La proposition B est correcte. La proposition D est fausse : la valeur de $f(2)$ n'intervient pas dans la formule de la dérivée, seule $f'(2)$ est nécessaire.

> **Conclusion.** La bonne réponse est la proposition B : « $15$ ».`,
    r`**Étape 1 — Écrire la formule en $0$.**
La dérivée de $f\circ u$ en $0$ vérifie
$$(f\circ u)'(0)=f'(u(0))\times u'(0).$$

**Étape 2 — Remplacer par les données.**
On a $u(0)=1$ et $u'(0)=-2$. Ainsi
$$(f\circ u)'(0)=f'(1)\times(-2).$$
Comme $f'(1)=4$,
$$(f\circ u)'(0)=4\times(-2)=-8.$$

**Étape 3 — Vérifier le signe.**
La dérivée de $u$ est négative en $0$ et celle de $f$ est positive en $u(0)=1$ : le produit est bien négatif. Le résultat $-8$ est cohérent.

> **Conclusion.** La valeur de $(f\circ u)'(0)$ vaut $\boxed{-8}$.`,
    r`**Étape 1 — Expliciter la composée.**
Avec $u(x)=x^2$ et $f(t)=\sqrt{t}$, on a
$$(f\circ u)(x)=\sqrt{x^2}=|x|.$$
Cette fonction n'est pas dérivable en $0$ : sa dérivée vaut $-1$ à gauche de $0$ et $1$ à droite.

**Étape 2 — Vérifier les hypothèses du théorème.**
La fonction $f(t)=\sqrt{t}$ n'est pas dérivable en $t=0$, or $u(0)=0$. On ne peut donc pas appliquer la formule de dérivation d'une composée en $0$.

**Étape 3 — Conclure.**
La fonction $f\circ u$ n'est pas dérivable en $0$. La réponse est non.

> **Conclusion.** La réponse est « non ».`,
    r`**Étape 1 — Vérifier les propositions A et B.**
La proposition A est l'énoncé du théorème de dérivation des composées : si $u$ est dérivable sur $I$, $f$ dérivable sur $J$ et $u(I)\subset J$, alors $f\circ u$ est dérivable sur $I$. Elle est vraie. La proposition B donne la formule $(f\circ u)'(x)=f'(u(x))\times u'(x)$ : elle est vraie.

**Étape 2 — Vérifier la proposition C.**
La proposition C est la version locale du théorème : si $u$ est dérivable en $a$ et $f$ dérivable en $u(a)$, alors la composée $f\circ u$ est dérivable en $a$, de dérivée $f'(u(a))\times u'(a)$. Elle est vraie.

**Étape 3 — Réfuter la proposition D.**
Il ne suffit pas que $f$ soit dérivable sur $J$ : il faut aussi que $u$ soit dérivable et que $u$ prenne ses valeurs dans le domaine de dérivabilité de $f$. La proposition D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Si $u$ est dérivable sur $I$ et $f$ dérivable sur $J$ avec $u(I)\subset J$, alors $f\circ u$ est dérivable sur $I$. », la proposition B : « $(f\circ u)'(x)=f'(u(x))\times u'(x)$. » et la proposition C : « Si $u$ est dérivable en $a$ et $f$ dérivable en $u(a)$, alors $f\circ u$ est dérivable en $a$. ».`,
    r`**Étape 1 — Poser $u$ et $f$.**
On pose $u(x)=x^2+3x$, donc $u'(x)=2x+3$, et $f(t)=t^2$, donc $f'(t)=2t$. La fonction $f$ est définie par $f(x)=u(x)^2$.

**Étape 2 — Appliquer la formule de la composée.**
On a
$$f'(x)=f'(u(x))\times u'(x)=2(x^2+3x)(2x+3).$$

**Étape 3 — Évaluer en $x=1$.**
On calcule $u(1)=1+3=4$ et $u'(1)=2+3=5$. Donc
$$f'(1)=2\times 4\times 5=40.$$

> **Conclusion.** La valeur de $f'(1)$ vaut $\boxed{40}$.`,
    r`**Étape 1 — Identifier la composée.**
On pose $u(x)=x^2+3$, donc $u'(x)=2x$. La fonction $f(x)=\sqrt{x^2+3}$ s'écrit $f=\sqrt{u}$. Pour tout réel $x$, $u(x)\ge 3>0$, donc $f$ est dérivable sur $\mathbb{R}$.

**Étape 2 — Appliquer la formule.**
On a
$$f'(x)=\frac{u'(x)}{2\sqrt{u(x)}}=\frac{2x}{2\sqrt{x^2+3}}=\frac{x}{\sqrt{x^2+3}}.$$

**Étape 3 — Évaluer en $x=1$.**
On obtient
$$f'(1)=\frac{1}{\sqrt{1^2+3}}=\frac{1}{\sqrt{4}}=\frac{1}{2}=0{,}5.$$

> **Conclusion.** La valeur de $f'(1)$ vaut $\boxed{0{,}5}$.`,
    r`**Étape 1 — Décomposer la fonction.**
On pose $u(x)=x^2+1$, donc $u'(x)=2x$, puis $v(x)=\sqrt{u(x)}$. Enfin, $h(x)=e^{v(x)}$. La fonction $u$ est strictement positive, donc $v$ est dérivable sur $\mathbb{R}$.

**Étape 2 — Dériver $v$.**
On a
$$v'(x)=\frac{u'(x)}{2\sqrt{u(x)}}=\frac{2x}{2\sqrt{x^2+1}}=\frac{x}{\sqrt{x^2+1}}.$$

**Étape 3 — Dériver $h$ et conclure.**
Comme $h=e^v$, on a $h'=v'e^v$. Donc
$$h'(x)=\frac{x}{\sqrt{x^2+1}}e^{\sqrt{x^2+1}}=\frac{x e^{\sqrt{x^2+1}}}{\sqrt{x^2+1}}.$$
La proposition C est correcte. La proposition D est fausse : la règle de la chaîne s'applique à une composée de trois fonctions en la composant deux fois.

> **Conclusion.** La bonne réponse est la proposition C : « $\frac{x e^{\sqrt{x^2+1}}}{\sqrt{x^2+1}}$ ».`,
    r`**Étape 1 — Expliciter la composée.**
Avec $u(x)=x^2$ et $f(t)=\ln t$, on a
$$(f\circ u)(x)=\ln(x^2).$$
Cette expression n'est définie que pour $x\ne0$, donc la fonction $f\circ u$ n'est pas définie en $0$.

**Étape 2 — Vérifier les hypothèses du théorème.**
La fonction $f(t)=\ln t$ est définie et dérivable sur $]0,+\infty[$, tandis que $u(0)=0$. La condition $u(x)\in]0,+\infty[$ n'est pas vérifiée en $0$, et la composée n'y est même pas définie.

**Étape 3 — Conclure.**
La fonction $f\circ u$ n'est pas dérivable en $0$. La réponse est non.

> **Conclusion.** La réponse est « non ».`,
    r`**Étape 1 — Vérifier les propositions A et B.**
Pour $u(x)=x^2$ et $f(t)=\sqrt{t}$, on a $(f\circ u)(x)=\sqrt{x^2}=|x|$, qui est dérivable sur $\mathbb{R}^*$ : la proposition A est vraie. Pour $u(x)=2x+1$ et $f(t)=\ln t$, la composée $\ln(2x+1)$ est définie et dérivable lorsque $2x+1>0$, soit $x>-\frac{1}{2}$ : la proposition B est vraie.

**Étape 2 — Vérifier la proposition C.**
Pour $u(x)=x^2+1$ et $f(t)=\frac{1}{t}$, on a $u(x)\ge1>0$ pour tout réel $x$. La fonction $t\mapsto\frac{1}{t}$ est dérivable sur $]0,+\infty[$, qui contient $u(\mathbb{R})=[1,+\infty[$. La composée $\frac{1}{x^2+1}$ est donc dérivable sur $\mathbb{R}$ : la proposition C est vraie.

**Étape 3 — Réfuter la proposition D.**
Le théorème exige que $u(I)$ soit contenu dans l'intervalle de dérivabilité de $f$. Sans cette condition, on ne peut pas appliquer la formule : la proposition D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Si $u(x)=x^2$ et $f(t)=\sqrt{t}$, alors $f\circ u$ est dérivable sur $\mathbb{R}^*$. », la proposition B : « Si $u(x)=2x+1$ et $f(t)=\ln t$, alors $f\circ u$ est dérivable sur $]-\frac{1}{2},+\infty[$. » et la proposition C : « Si $u(x)=x^2+1$ et $f(t)=\frac{1}{t}$, alors $f\circ u$ est dérivable sur $\mathbb{R}$. ».`,
    r`**Étape 1 — Poser $u$ et calculer $u'$.**
On pose $u(x)=x^2+2x$. On a
$$u'(x)=2x+2.$$
La fonction $f(x)=e^{x^2+2x}$ s'écrit $f(x)=e^{u(x)}$.

**Étape 2 — Appliquer la formule de l'exponentielle composée.**
On obtient
$$f'(x)=u'(x)e^{u(x)}=(2x+2)e^{x^2+2x}.$$

**Étape 3 — Évaluer en $x=0$.**
Comme $e^0=1$,
$$f'(0)=(2\times 0+2)e^{0}=2\times 1=2.$$
La fonction $f$ est dérivable sur $\mathbb{R}$, car $u$ est un polynôme et l'exponentielle est dérivable sur $\mathbb{R}$.

> **Conclusion.** La valeur de $f'(0)$ vaut $\boxed{2}$.`,
    r`**Étape 1 — Poser $u$ et calculer $u'$.**
Pour $x>1$, posons $u(x)=\frac{x+1}{x-1}$. Alors $u(x)>0$, donc $h=\ln u$ est dérivable. Par la règle du quotient,
$$u'(x)=\frac{1\times(x-1)-(x+1)\times 1}{(x-1)^2}=\frac{-2}{(x-1)^2}.$$

**Étape 2 — Appliquer la formule du logarithme composé.**
On a $h'(x)=\frac{u'(x)}{u(x)}$. Donc
$$h'(x)=\frac{-2}{(x-1)^2}\times\frac{x-1}{x+1}=\frac{-2}{(x-1)(x+1)}=\frac{-2}{x^2-1}.$$

**Étape 3 — Choisir la proposition.**
Ainsi $h'(x)=-\frac{2}{x^2-1}$. La proposition D est correcte. La proposition B donne le signe opposé, la proposition C est fausse et la proposition A est fausse car $u$ est dérivable sur $]1,+\infty[$.

> **Conclusion.** La bonne réponse est la proposition D : « $-\frac{2}{x^2-1}$ ».`,
    r`**Étape 1 — Poser $v$ et calculer $v'$.**
Pour $x\ne0$, posons $v(x)=\frac{1}{x}$. Alors
$$v'(x)=-\frac{1}{x^2}.$$
La fonction $h(x)=e^{1/x}$ s'écrit $h(x)=e^{v(x)}$.

**Étape 2 — Appliquer la formule de l'exponentielle composée.**
On a $h'=v'e^v$, donc
$$h'(x)=-\frac{1}{x^2}e^{1/x}=-\frac{e^{1/x}}{x^2}.$$

**Étape 3 — Choisir la proposition.**
La proposition A est correcte. La proposition B donne le signe opposé, la proposition C oublie un facteur $x$ au dénominateur, et la proposition D est fausse : la fonction $x\mapsto\frac{1}{x}$ est dérivable sur $\mathbb{R}^*$, donc la composée l'est aussi.

> **Conclusion.** La bonne réponse est la proposition A : « $-\frac{e^{1/x}}{x^2}$ ».`,
    r`**Étape 1 — Identifier la composée.**
La fonction $h(x)=e^{1/x}$ est la composée de $v(x)=\frac{1}{x}$ et de la fonction exponentielle. La fonction $v$ est définie et dérivable sur $\mathbb{R}^*$, et l'exponentielle est dérivable sur $\mathbb{R}$.

**Étape 2 — Vérifier les conditions du théorème.**
Pour tout $x\in\mathbb{R}^*$, $v(x)=\frac{1}{x}$ appartient bien à $\mathbb{R}$, domaine de dérivabilité de l'exponentielle. Les hypothèses du théorème de dérivation des composées sont donc satisfaites sur $\mathbb{R}^*$.

**Étape 3 — Conclure.**
La fonction $h$ est dérivable sur $\mathbb{R}^*$, de dérivée $-\frac{e^{1/x}}{x^2}$. La réponse est oui.

> **Conclusion.** La réponse est « oui ».`,
    r`**Étape 1 — Vérifier la proposition A.**
Pour $h(x)=e^{1/x}$, on pose $v(x)=\frac{1}{x}$, donc $v'(x)=-\frac{1}{x^2}$. Alors
$$h'(x)=v'(x)e^{v(x)}=-\frac{e^{1/x}}{x^2}.$$
La proposition A est vraie.

**Étape 2 — Vérifier les propositions B et C.**
Pour $x>1$, on écrit $\ln\left(\frac{x+1}{x-1}\right)=\ln(x+1)-\ln(x-1)$, donc la dérivée vaut
$$\frac{1}{x+1}-\frac{1}{x-1}=\frac{-2}{x^2-1}.$$
La proposition B est vraie. Pour $\sqrt{x^2+3}$, on a $u(x)=x^2+3>0$ et $u'(x)=2x$, donc la dérivée est $\frac{2x}{2\sqrt{x^2+3}}=\frac{x}{\sqrt{x^2+3}}$ : la proposition C est vraie.

**Étape 3 — Réfuter la proposition D.**
Le théorème de la composée exige que $u(I)$ soit contenu dans le domaine de dérivabilité de $f$. Sans cette condition, la composée peut ne pas être définie ou pas dérivable. La proposition D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « La dérivée de $e^{1/x}$ sur $\mathbb{R}^*$ est $-\frac{e^{1/x}}{x^2}$. », la proposition B : « La dérivée de $\ln\left(\frac{x+1}{x-1}\right)$ sur $]1,+\infty[$ est $\frac{1}{x+1}-\frac{1}{x-1}$. » et la proposition C : « La dérivée de $\sqrt{x^2+3}$ sur $\mathbb{R}$ est $\frac{x}{\sqrt{x^2+3}}$. ».`,
    r`**Étape 1 — Poser $u$ et calculer $u'$.**
Pour $x\ne1$, posons $u(x)=\frac{x+1}{x-1}$. La fonction $f$ vérifie $f(x)=u(x)^2$. Par la règle du quotient,
$$u'(x)=\frac{1\times(x-1)-(x+1)\times1}{(x-1)^2}=\frac{-2}{(x-1)^2}.$$

**Étape 2 — Appliquer la formule de la puissance.**
On a $f'=2u u'$, donc
$$f'(x)=2\times\frac{x+1}{x-1}\times\frac{-2}{(x-1)^2}=\frac{-4(x+1)}{(x-1)^3}.$$

**Étape 3 — Évaluer en $x=2$.**
On remplace $x$ par $2$ :
$$f'(2)=\frac{-4(2+1)}{(2-1)^3}=\frac{-12}{1}=-12.$$

> **Conclusion.** La valeur de $f'(2)$ vaut $\boxed{-12}$.`,
  ],
  "tle-derivation-convexite-p1-s2": [
    r`**Étape 1 — Appliquer la formule du cosinus composé.**
Pour $f(x)=\cos(u(x))$, la formule usuelle est
$$f'(x)=-u'(x)\sin(u(x)).$$
La proposition A est donc correcte.

**Étape 2 — Écarter les mauvaises formules.**
La proposition B omet le signe moins. La proposition C utilise $\cos(u(x))$ au lieu de $\sin(u(x))$, ce qui revient à confondre la dérivée du cosinus avec celle du sinus.

**Étape 3 — Réfuter la proposition D.**
La formule s'applique dès que $u$ est dérivable sur l'intervalle considéré ; il n'est pas nécessaire de développer $u(x)$. La proposition D est fausse.

> **Conclusion.** La bonne réponse est la proposition A : « $-u'(x)\sin(u(x))$ ».`,
    r`**Étape 1 — Poser $u$ et calculer $u'$.**
On pose $u(x)=2x$, donc $u'(x)=2$. La fonction $f(x)=\sin(2x)$ s'écrit $f(x)=\sin(u(x))$.

**Étape 2 — Appliquer la formule du sinus composé.**
Pour $f=\sin u$, on a $f'=u'\cos u$. Donc
$$f'(x)=2\cos(2x).$$

**Étape 3 — Évaluer en $x=0$.**
Comme $\cos 0=1$,
$$f'(0)=2\cos 0=2\times 1=2.$$
La fonction $f$ est dérivable sur $\mathbb{R}$ comme composée de la fonction affine $x\mapsto 2x$ et de la fonction sinus, toutes deux dérivables sur $\mathbb{R}$.

> **Conclusion.** La valeur de $f'(0)$ vaut $\boxed{2}$.`,
    r`**Étape 1 — Énoncer la formule.**
Si $u$ est dérivable et strictement positive sur un intervalle $I$, alors $\sqrt{u}$ est dérivable sur $I$ et
$$\left(\sqrt{u}\right)'=\frac{u'}{2\sqrt{u}}.$$

**Étape 2 — Vérifier la condition.**
L'énoncé suppose $u>0$ sur l'intervalle considéré. Le dénominateur $2\sqrt{u}$ ne s'annule donc pas et l'expression est bien définie.

**Étape 3 — Conclure.**
La formule annoncée est correcte sous la condition $u>0$. La réponse est oui.

> **Conclusion.** La réponse est « oui ».`,
    r`**Étape 1 — Vérifier les formules A, B et C.**
Pour $f=e^u$, on a $f'=u'e^u$ : la proposition A est vraie. Pour $f=\ln u$ avec $u>0$, on a $f'=\frac{u'}{u}$ : la proposition B est vraie. Pour $f=\frac{1}{u}$ avec $u\ne0$, on a $f'=-\frac{u'}{u^2}$ : la proposition C est vraie.

**Étape 2 — Examiner la proposition D.**
Pour $f=u^n$, la dérivée est
$$(u^n)'=n u^{n-1}u',$$
et non $n u^{n-1}$. La proposition D oublie le facteur $u'$ : elle est fausse.

**Étape 3 — Conclure.**
Les formules correctes sont celles des propositions A, B et C.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $(e^u)'=u'e^u$. », la proposition B : « $(\ln u)'=\frac{u'}{u}$ lorsque $u>0$. » et la proposition C : « $\left(\frac{1}{u}\right)'=-\frac{u'}{u^2}$ lorsque $u\ne0$. ».`,
    r`**Étape 1 — Rappeler la dérivée de la tangente.**
Pour tout réel $x$ tel que $\cos x\ne0$,
$$(\tan x)'=\frac{1}{\cos^2 x}=1+\tan^2 x.$$
Ici $f(x)=\tan x$ est dérivable sur $]-\frac{\pi}{2},\frac{\pi}{2}[$, intervalle contenant $0$.

**Étape 2 — Évaluer en $x=0$.**
On a $\cos 0=1$, donc
$$f'(0)=\frac{1}{\cos^2 0}=\frac{1}{1^2}=1.$$

**Étape 3 — Vérifier avec la seconde formule.**
Comme $\tan 0=0$, on obtient aussi $f'(0)=1+\tan^2 0=1+0=1$. Les deux formes donnent bien le même résultat.

> **Conclusion.** La valeur de $f'(0)$ vaut $\boxed{1}$.`,
    r`**Étape 1 — Poser $u$ et calculer $u'$.**
On pose $u(x)=2x+1$. Pour $x\ne-\frac{1}{2}$, $u(x)\ne0$ et
$$u'(x)=2.$$
La fonction $f$ vérifie $f(x)=\frac{1}{u(x)}$.

**Étape 2 — Appliquer la formule de l'inverse.**
On a $\left(\frac{1}{u}\right)'=-\frac{u'}{u^2}$, donc
$$f'(x)=-\frac{2}{(2x+1)^2}.$$

**Étape 3 — Choisir la proposition.**
La proposition B est correcte. La proposition A omet le signe moins, la proposition C oublie le facteur $u'=2$. La proposition D est fausse : la formule de l'inverse s'applique sur tout intervalle où le dénominateur ne s'annule pas, ici $\mathbb{R}\setminus\{-\frac{1}{2}\}$.

> **Conclusion.** La bonne réponse est la proposition B : « $-\frac{2}{(2x+1)^2}$ ».`,
    r`**Étape 1 — Poser $u$ et vérifier le domaine.**
On pose $u(x)=3x+2$. La fonction $f(x)=\ln(3x+2)$ est définie et dérivable lorsque $u(x)>0$, c'est-à-dire pour $x>-\frac{2}{3}$. On a $u'(x)=3$.

**Étape 2 — Appliquer la formule du logarithme composé.**
On obtient
$$f'(x)=\frac{u'(x)}{u(x)}=\frac{3}{3x+2}.$$

**Étape 3 — Évaluer en $x=0$.**
Comme $0>-\frac{2}{3}$,
$$f'(0)=\frac{3}{3\times 0+2}=\frac{3}{2}=1{,}5.$$

> **Conclusion.** La valeur de $f'(0)$ vaut $\boxed{1{,}5}$.`,
    r`**Étape 1 — Poser $u$ et calculer $u'$.**
On pose $u(x)=2x$, donc $u'(x)=2$. La fonction $f(x)=\tan(2x)$ s'écrit $f(x)=\tan(u(x))$.

**Étape 2 — Appliquer la formule de la tangente composée.**
Pour $f=\tan u$, on a $f'=\frac{u'}{\cos^2 u}$. Donc
$$f'(x)=\frac{2}{\cos^2(2x)}.$$

**Étape 3 — Conclure.**
La dérivée de $\tan(2x)$ est bien $\frac{2}{\cos^2(2x)}$. La réponse est oui.

> **Conclusion.** La réponse est « oui ».`,
    r`**Étape 1 — Vérifier les propositions A et B.**
Pour $\cos(3x)$, on pose $u(x)=3x$ et $u'(x)=3$. La dérivée est $-u'\sin u=-3\sin(3x)$ : la proposition A est vraie. Pour $e^{-x}$, on pose $u(x)=-x$ et $u'(x)=-1$. La dérivée est $u'e^u=-e^{-x}$ : la proposition B est vraie.

**Étape 2 — Vérifier la proposition C.**
Pour $\ln(2x)$ sur $]0,+\infty[$, on a $u(x)=2x>0$ et $u'(x)=2$. Donc
$$(\ln(2x))'=\frac{2}{2x}=\frac{1}{x}.$$
La proposition C est vraie.

**Étape 3 — Réfuter la proposition D.**
Pour $\sqrt{4x+1}$, on a $u(x)=4x+1$ et $u'(x)=4$. La dérivée vaut
$$\frac{4}{2\sqrt{4x+1}}=\frac{2}{\sqrt{4x+1}},$$
et non $\frac{4}{\sqrt{4x+1}}$. La proposition D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « La dérivée de $\cos(3x)$ est $-3\sin(3x)$. », la proposition B : « La dérivée de $e^{-x}$ est $-e^{-x}$. » et la proposition C : « La dérivée de $\ln(2x)$ sur $]0,+\infty[$ est $\frac{1}{x}$. ».`,
    r`**Étape 1 — Poser $u$ et calculer $u'$.**
On pose $u(x)=-2x$, donc $u'(x)=-2$. La fonction $f(x)=e^{-2x}$ s'écrit $f(x)=e^{u(x)}$.

**Étape 2 — Appliquer la formule de l'exponentielle composée.**
On a $f'=u'e^u$, donc
$$f'(x)=-2e^{-2x}.$$

**Étape 3 — Évaluer en $x=0$.**
Comme $e^0=1$,
$$f'(0)=-2e^0=-2.$$
La fonction $f$ est dérivable sur $\mathbb{R}$ comme composée de la fonction affine $x\mapsto -2x$ et de l'exponentielle, qui est dérivable sur $\mathbb{R}$.

> **Conclusion.** La valeur de $f'(0)$ vaut $\boxed{-2}$.`,
    r`**Étape 1 — Poser $u$ et calculer $u'$.**
On pose $u(x)=2x$, donc $u'(x)=2$. La fonction $f(x)=\tan(2x)$ s'écrit $f(x)=\tan(u(x))$ et elle est dérivable au voisinage de $0$.

**Étape 2 — Appliquer la formule de la tangente composée.**
On a
$$f'(x)=\frac{u'(x)}{\cos^2(u(x))}=\frac{2}{\cos^2(2x)}.$$

**Étape 3 — Évaluer en $x=0$.**
Comme $\cos 0=1$,
$$f'(0)=\frac{2}{\cos^2 0}=\frac{2}{1}=2.$$

> **Conclusion.** La valeur de $f'(0)$ vaut $\boxed{2}$.`,
    r`**Étape 1 — Écrire $f$ comme une puissance.**
Pour $x>0$, on a $\sqrt{x}=x^{1/2}$, donc
$$f(x)=x\sqrt{x}=x^1\times x^{1/2}=x^{3/2}.$$

**Étape 2 — Appliquer la formule des puissances.**
Pour $r=\frac{3}{2}$, la formule $(x^r)'=r x^{r-1}$ donne
$$f'(x)=\frac{3}{2}x^{3/2-1}=\frac{3}{2}x^{1/2}=\frac{3}{2}\sqrt{x}.$$

**Étape 3 — Choisir la proposition.**
La proposition C est correcte. La proposition A oublie le coefficient $\frac{3}{2}$, la proposition B est fausse, et la proposition D est fausse car $x\sqrt{x}$ peut bien s'écrire comme une puissance $x^{3/2}$ sur $]0,+\infty[$.

> **Conclusion.** La bonne réponse est la proposition C : « $\frac{3}{2}\sqrt{x}$ ».`,
    r`**Étape 1 — Vérifier le domaine.**
Sur $]-\frac{\pi}{2},\frac{\pi}{2}[$, on a $\cos x>0$. La fonction $u(x)=\cos x$ est dérivable et strictement positive, donc $f(x)=\ln(\cos x)$ est dérivable sur cet intervalle.

**Étape 2 — Appliquer la formule du logarithme composé.**
On a $u'(x)=-\sin x$, donc
$$f'(x)=\frac{u'(x)}{u(x)}=\frac{-\sin x}{\cos x}=-\tan x.$$

**Étape 3 — Conclure.**
La dérivée de $\ln(\cos x)$ est bien $-\tan x$ sur $]-\frac{\pi}{2},\frac{\pi}{2}[$. La réponse est oui.

> **Conclusion.** La réponse est « oui ».`,
    r`**Étape 1 — Vérifier les propositions A et B.**
Pour $\sin(x^2)$, on pose $u(x)=x^2$, donc $u'(x)=2x$. La dérivée est $u'\cos u=2x\cos(x^2)$ : la proposition A est vraie. Pour $e^{\cos x}$, on pose $u(x)=\cos x$, donc $u'(x)=-\sin x$. La dérivée est $u'e^u=-\sin x\,e^{\cos x}$ : la proposition B est vraie.

**Étape 2 — Vérifier la proposition C.**
Pour $\frac{1}{x^2+1}$, on pose $u(x)=x^2+1$, donc $u'(x)=2x$. La dérivée est
$$-\frac{u'(x)}{u(x)^2}=-\frac{2x}{(x^2+1)^2}.$$
La proposition C est vraie.

**Étape 3 — Réfuter la proposition D.**
Pour $\ln(\sin x)$ sur $]0,\pi[$, on a $u(x)=\sin x>0$ et $u'(x)=\cos x$. La dérivée vaut
$$\frac{\cos x}{\sin x}=\frac{1}{\tan x},$$
et non $\tan x$. La proposition D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « La dérivée de $\sin(x^2)$ est $2x\cos(x^2)$. », la proposition B : « La dérivée de $e^{\cos x}$ est $-\sin x\,e^{\cos x}$. » et la proposition C : « La dérivée de $\frac{1}{x^2+1}$ est $-\frac{2x}{(x^2+1)^2}$. ».`,
    r`**Étape 1 — Poser $u$ et calculer $u'$.**
On pose $u(x)=2x+1$, donc $u'(x)=2$. La fonction $f(x)=(2x+1)^{-2}$ s'écrit $f(x)=u(x)^{-2}$.

**Étape 2 — Appliquer la formule des puissances.**
Pour $f=u^n$ avec $n=-2$,
$$f'(x)=n\,u(x)^{n-1}u'(x)=-2\,u(x)^{-3}\times 2=-4(2x+1)^{-3}.$$

**Étape 3 — Évaluer en $x=0$.**
On obtient
$$f'(0)=-4(2\times 0+1)^{-3}=-4\times 1=-4.$$

> **Conclusion.** La valeur de $f'(0)$ vaut $\boxed{-4}$.`,
    r`**Étape 1 — Écrire $h$ comme une puissance.**
Pour tout réel $x$, $x^2+1>0$, donc
$$h(x)=\frac{1}{\sqrt{x^2+1}}=(x^2+1)^{-1/2}.$$
On pose $u(x)=x^2+1$, donc $u'(x)=2x$.

**Étape 2 — Appliquer la formule des puissances.**
Avec $n=-\frac{1}{2}$,
$$h'(x)=-\frac{1}{2}u(x)^{-3/2}\times u'(x)=-\frac{1}{2}(x^2+1)^{-3/2}\times 2x=-\frac{x}{(x^2+1)^{3/2}}.$$

**Étape 3 — Choisir la proposition.**
La proposition D est correcte. La proposition B donne le signe opposé, la proposition C oublie le facteur $x$, et la proposition A est fausse : la fonction est une composée de fonctions usuelles dérivables, donc $h$ est dérivable sur $\mathbb{R}$.

> **Conclusion.** La bonne réponse est la proposition D : « $-\frac{x}{(x^2+1)^{3/2}}$ ».`,
    r`**Étape 1 — Poser $u$ et calculer $u'$.**
On pose $u(x)=\ln x$ sur $]0,+\infty[$, donc $u'(x)=\frac{1}{x}$. La fonction $f(x)=(\ln x)^2$ s'écrit $f(x)=u(x)^2$.

**Étape 2 — Appliquer la formule de la puissance.**
On a $f'=2u u'$, donc
$$f'(x)=2\ln x\times\frac{1}{x}=\frac{2\ln x}{x}.$$

**Étape 3 — Choisir la proposition.**
La proposition A est correcte. La proposition B oublie le facteur $\ln x$, la proposition C est fausse. La proposition D est fausse : $(\ln x)^2$ est bien de la forme $u^2$ avec $u=\ln x$, donc la formule des puissances composées s'applique.

> **Conclusion.** La bonne réponse est la proposition A : « $\frac{2\ln x}{x}$ ».`,
    r`**Étape 1 — Vérifier la condition de dérivabilité.**
Sur $]-\frac{\pi}{2},\frac{\pi}{2}[$, on a $\cos x>0$. La fonction $f(x)=\tan x=\frac{\sin x}{\cos x}$ est donc le quotient de deux fonctions dérivables dont le dénominateur ne s'annule pas.

**Étape 2 — Calculer la dérivée.**
La formule du quotient donne
$$f'(x)=\frac{\cos x\times\cos x-\sin x\times(-\sin x)}{\cos^2 x}=\frac{\cos^2 x+\sin^2 x}{\cos^2 x}=\frac{1}{\cos^2 x}.$$

**Étape 3 — Conclure.**
La fonction $f$ est dérivable sur $]-\frac{\pi}{2},\frac{\pi}{2}[$, de dérivée $\frac{1}{\cos^2 x}$. La réponse est oui.

> **Conclusion.** La réponse est « oui ».`,
    r`**Étape 1 — Vérifier les propositions A et B.**
Pour $\tan(3x)$, on pose $u(x)=3x$, donc $u'(x)=3$. La dérivée est $\frac{u'}{\cos^2 u}=\frac{3}{\cos^2(3x)}$ : la proposition A est vraie. Pour $(\ln x)^2$, on pose $u(x)=\ln x$, donc $u'(x)=\frac{1}{x}$; la dérivée est $2u u'=\frac{2\ln x}{x}$ : la proposition B est vraie.

**Étape 2 — Vérifier la proposition C.**
Pour $\frac{1}{\sqrt{x^2+1}}$, on écrit $(x^2+1)^{-1/2}$ avec $u(x)=x^2+1$ et $u'(x)=2x$. La dérivée vaut
$$-\frac{1}{2}(x^2+1)^{-3/2}\times 2x=-\frac{x}{(x^2+1)^{3/2}}.$$
La proposition C est vraie.

**Étape 3 — Réfuter la proposition D.**
Pour $(2x+1)^{-2}$, on a $u(x)=2x+1$, $u'(x)=2$ et $n=-2$. La dérivée vaut
$$n u^{n-1}u'=-2(2x+1)^{-3}\times 2=-4(2x+1)^{-3},$$
et non $-2(2x+1)^{-3}$. La proposition D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « La dérivée de $\tan(3x)$ sur $]-\frac{\pi}{6},\frac{\pi}{6}[$ est $\frac{3}{\cos^2(3x)}$. », la proposition B : « La dérivée de $(\ln x)^2$ sur $]0,+\infty[$ est $\frac{2\ln x}{x}$. » et la proposition C : « La dérivée de $\frac{1}{\sqrt{x^2+1}}$ sur $\mathbb{R}$ est $-\frac{x}{(x^2+1)^{3/2}}$. ».`,
    r`**Étape 1 — Poser $u$ et calculer $u'$.**
On pose $u(x)=\cos(2x)$. Alors $u'(x)=-2\sin(2x)$. La fonction $f(x)=\cos^2(2x)$ s'écrit $f(x)=u(x)^2$.

**Étape 2 — Appliquer la formule de la puissance.**
On a $f'=2u u'$, donc
$$f'(x)=2\cos(2x)\times(-2\sin(2x))=-4\sin(2x)\cos(2x).$$
En utilisant $\sin(4x)=2\sin(2x)\cos(2x)$, on obtient
$$f'(x)=-2\sin(4x).$$

**Étape 3 — Évaluer en $x=\frac{\pi}{8}$.**
On a $4x=\frac{\pi}{2}$, donc $\sin(4x)=\sin\frac{\pi}{2}=1$, et
$$f'\left(\frac{\pi}{8}\right)=-2\times 1=-2.$$

> **Conclusion.** La valeur de $f'\left(\frac{\pi}{8}\right)$ vaut $\boxed{-2}$.`,
  ],
  "tle-derivation-convexite-p2-s0": [
    r`**Étape 1 — Rappeler la définition.**
Si $f$ est dérivable sur un intervalle $I$ et si $f'$ est elle-même dérivable sur $I$, alors la dérivée de $f'$ est appelée dérivée seconde de $f$ et se note $f''$. Ainsi, pour tout $x\in I$,
$$f''(x)=(f')'(x).$$

**Étape 2 — Identifier la bonne réponse.**
La dérivée seconde est donc la dérivée de la fonction $f'$, évaluée en $x$. C'est exactement ce qu'écrit $(f')'(x)$, proposition B.

**Étape 3 — Écarter les autres propositions.**
$(f(x))^2$ est le carré de la valeur de $f$, sans lien avec une dérivée. L'expression $f'(x)-f(x)$ est une différence de fonctions, pas une dérivée. Enfin $\frac{f'(x)}{2}$ divise simplement la dérivée première par $2$ et ne correspond pas à la dérivation de $f'$. Seule la proposition B est correcte.

> **Conclusion.** La bonne réponse est la proposition B : « $(f')'(x)$ ».`,
    r`**Étape 1 — Calculer la dérivée première.**
La fonction $f(x)=x^3$ est un polynôme dérivable sur $\mathbb{R}$. En utilisant la formule de dérivation des puissances,
$$f'(x)=3x^2.$$

**Étape 2 — Dériver une seconde fois.**
La fonction $f'$ est elle-même un polynôme dérivable sur $\mathbb{R}$. Sa dérivée est
$$f''(x)=3\times2x=6x.$$

**Étape 3 — Évaluer en $1$.**
En remplaçant $x$ par $1$, on obtient
$$f''(1)=6\times1=6.$$
La dérivée seconde de $x^3$ est donc la fonction linéaire $x\mapsto6x$, qui vaut $6$ en $1$.

> **Conclusion.** On obtient $\boxed{6}$.`,
    r`**Étape 1 — Comprendre l'hypothèse.**
Dire que $f$ est deux fois dérivable sur un intervalle $I$ signifie que $f$ est dérivable sur $I$ et que sa dérivée $f'$ est également dérivable sur $I$.

**Étape 2 — Appliquer la définition.**
La dérivée seconde de $f$ est par définition la dérivée de $f'$ : pour tout $x\in I$,
$$f''(x)=(f')'(x).$$
Comme $f'$ est dérivable sur $I$, la fonction $f''$ existe et est définie sur tout l'intervalle $I$.

**Étape 3 — Conclure.**
L'affirmation correspond exactement à la définition de la dérivée seconde. Elle est donc vraie.

> **Conclusion.** La réponse est « vrai ».`,
    r`**Étape 1 — Calculer la dérivée première.**
Soit $f(x)=2x^3-x^2$. On dérive terme à terme :
$$f'(x)=2\times3x^2-2x=6x^2-2x.$$

**Étape 2 — Calculer la dérivée seconde.**
On dérive $f'(x)=6x^2-2x$ :
$$f''(x)=6\times2x-2=12x-2.$$

**Étape 3 — Évaluer en $1$.**
On remplace $x$ par $1$ :
$$f''(1)=12\times1-2=12-2=10.$$
La dérivée seconde de $f$ est donc la fonction affine $x\mapsto12x-2$, qui vaut $10$ en $1$.

> **Conclusion.** On obtient $\boxed{10}$.`,
    r`**Étape 1 — Calculer la dérivée première.**
La fonction $f(x)=x^2$ est dérivable sur $\mathbb{R}$, et
$$f'(x)=2x.$$

**Étape 2 — Dériver une seconde fois.**
La fonction $f'(x)=2x$ est affine, donc dérivable sur $\mathbb{R}$, et sa dérivée est la fonction constante
$$f''(x)=2.$$

**Étape 3 — Écarter les autres propositions.**
La valeur $0$ serait la dérivée seconde d'une fonction affine, pas de $x^2$. L'expression $2x$ est la dérivée première $f'(x)$, pas la dérivée seconde. L'expression $x^2$ est la fonction $f$ elle-même. La dérivée seconde est bien la constante $2$, proposition C.

> **Conclusion.** La bonne réponse est la proposition C : « $2$ ».`,
    r`**Étape 1 — Calculer la dérivée première.**
La fonction $f(x)=e^{2x}$ est de la forme $e^{u(x)}$ avec $u(x)=2x$, donc $u'(x)=2$. Ainsi,
$$f'(x)=u'(x)e^{u(x)}=2e^{2x}.$$

**Étape 2 — Dériver une seconde fois.**
On dérive $f'(x)=2e^{2x}$. Le facteur $2$ reste en facteur et la dérivée de $e^{2x}$ est encore $2e^{2x}$ :
$$f''(x)=2\times2e^{2x}=4e^{2x}.$$

**Étape 3 — Écarter les autres propositions.**
L'expression $e^{2x}$ est $f(x)$ elle-même. L'expression $2e^{2x}$ est $f'(x)$. L'expression $4xe^{2x}$ est fausse : on ne multiplie pas par $x$ en dérivant une exponentielle. La dérivée seconde est $4e^{2x}$, proposition C.

> **Conclusion.** La bonne réponse est la proposition C : « $4e^{2x}$ ».`,
    r`**Étape 1 — Calculer la dérivée première.**
Soit $f(x)=x^4-2x^3$. En dérivant terme à terme :
$$f'(x)=4x^3-6x^2.$$

**Étape 2 — Calculer la dérivée seconde.**
On dérive $f'(x)=4x^3-6x^2$ :
$$f''(x)=4\times3x^2-6\times2x=12x^2-12x.$$

**Étape 3 — Évaluer en $2$.**
On remplace $x$ par $2$ :
$$f''(2)=12\times2^2-12\times2=12\times4-24=48-24=24.$$
La valeur de la dérivée seconde en $2$ est donc $24$.

> **Conclusion.** On obtient $\boxed{24}$.`,
    r`**Étape 1 — Dériver successivement $x^5$.**
Chaque dérivation fait baisser le degré de $1$ et multiplie par l'exposant courant :
$$f'(x)=5x^4,\quad f''(x)=20x^3,\quad f'''(x)=60x^2.$$

**Étape 2 — Poursuivre jusqu'à l'ordre $5$.**
On continue :
$$f^{(4)}(x)=120x,\qquad f^{(5)}(x)=120.$$
La dérivée cinquième est donc la fonction constante égale à $120$.

**Étape 3 — Conclure.**
L'énoncé affirme que $f^{(5)}(x)=120$, ce qui est exact. On observe au passage que la dérivée sixième serait nulle, puisque la dérivée d'une constante est nulle. L'affirmation est vraie.

> **Conclusion.** La réponse est « vrai ».`,
    r`**Étape 1 — Calculer la dérivée première.**
La fonction $f(x)=\ln(2x+1)$ est de la forme $\ln(u(x))$ avec $u(x)=2x+1$ et $u'(x)=2$. Donc, pour $x>-1/2$,
$$f'(x)=\frac{u'(x)}{u(x)}=\frac{2}{2x+1}.$$

**Étape 2 — Calculer la dérivée seconde.**
On écrit $f'(x)=2\times(2x+1)^{-1}$. En dérivant :
$$f''(x)=2\times(-1)\times(2x+1)^{-2}\times2=-\frac{4}{(2x+1)^2}.$$

**Étape 3 — Évaluer en $0$.**
En remplaçant $x$ par $0$ :
$$f''(0)=-\frac{4}{(2\times0+1)^2}=-\frac{4}{1^2}=-4.$$

> **Conclusion.** On obtient $\boxed{-4}$.`,
    r`**Étape 1 — Vérifier la proposition A.**
Dire que $f$ est deux fois dérivable sur $I$ signifie que $f'$ est dérivable sur $I$. Sa dérivée $f''$ est donc définie pour tout $x\in I$. La proposition A est vraie.

**Étape 2 — Vérifier B et C.**
La dérivée seconde est, par définition, la dérivée de la dérivée : $f''=(f')'$. La proposition B est vraie. Dire que $f''$ existe en $a$ signifie exactement que $f'$ est dérivable en $a$, puisque $f''(a)$ est la limite du taux d'accroissement de $f'$ en $a$. La proposition C est vraie.

**Étape 3 — Écarter la proposition D.**
La dérivée seconde n'est pas toujours égale à $f$. Par exemple, pour $f(x)=x^2$, on a $f''(x)=2$, qui n'est pas égal à $x^2$ pour tout $x$. La proposition D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Si $f$ est deux fois dérivable sur $I$, alors $f''$ est définie sur $I$. », la proposition B : « La dérivée seconde de $f$ est la dérivée de la dérivée de $f$. » et la proposition C : « Si $f''$ existe en $a$, alors $f'$ est dérivable en $a$. ».`,
    r`**Étape 1 — Calculer la dérivée première.**
La fonction $f(x)=\sin(2x)$ est de la forme $\sin(u(x))$ avec $u(x)=2x$ et $u'(x)=2$. Donc
$$f'(x)=2\cos(2x).$$

**Étape 2 — Calculer la dérivée seconde.**
On dérive $f'(x)=2\cos(2x)$. La dérivée de $\cos(2x)$ est $-2\sin(2x)$, donc
$$f''(x)=2\times(-2\sin(2x))=-4\sin(2x).$$

**Étape 3 — Écarter les autres propositions.**
L'expression $4\sin(2x)$ a un signe opposé au bon résultat. L'expression $-2\sin(2x)$ oublie un facteur $2$ provenant de la dérivation de $2x$. L'expression $2\cos(2x)$ est la dérivée première $f'(x)$, pas la dérivée seconde. Seule la proposition A est correcte.

> **Conclusion.** La bonne réponse est la proposition A : « $-4\sin(2x)$ ».`,
    r`**Étape 1 — Calculer la dérivée première.**
Soit $f(x)=\frac{1}{x-1}=(x-1)^{-1}$ sur $\mathbb{R}\setminus\{1\}$. En dérivant,
$$f'(x)=-1\times(x-1)^{-2}\times1=-\frac{1}{(x-1)^2}.$$

**Étape 2 — Calculer la dérivée seconde.**
On écrit $f'(x)=-(x-1)^{-2}$. En dérivant :
$$f''(x)=-(-2)(x-1)^{-3}=\frac{2}{(x-1)^3}.$$

**Étape 3 — Évaluer en $2$.**
On remplace $x$ par $2$ :
$$f''(2)=\frac{2}{(2-1)^3}=\frac{2}{1^3}=2.$$

> **Conclusion.** On obtient $\boxed{2}$.`,
    r`**Étape 1 — Calculer la dérivée première.**
La fonction $f(x)=\cos x$ est dérivable sur $\mathbb{R}$, et
$$f'(x)=-\sin x.$$

**Étape 2 — Calculer la dérivée seconde.**
On dérive $f'(x)=-\sin x$. La dérivée de $\sin x$ est $\cos x$, donc
$$f''(x)=-\cos x.$$

**Étape 3 — Conclure.**
On obtient $f''(x)=-\cos x$, et non $\cos x$. Les dérivées successives de $\cos$ alternent : $\cos$, $-\sin$, $-\cos$, $\sin$, puis $\cos$ de nouveau. L'égalité $f''(x)=\cos x$ n'est donc pas vraie en général, elle ne l'est que pour des valeurs isolées de $x$ où $\cos x=0$. L'affirmation est fausse.

> **Conclusion.** La réponse est « faux ».`,
    r`**Étape 1 — Calculer la dérivée première.**
Soit $f(x)=x e^x$. C'est un produit $u v$ avec $u(x)=x$, $u'(x)=1$, $v(x)=e^x$, $v'(x)=e^x$. Donc
$$f'(x)=1\times e^x+x e^x=(x+1)e^x.$$

**Étape 2 — Calculer la dérivée seconde.**
On dérive le produit $f'(x)=(x+1)e^x$ :
$$f''(x)=1\times e^x+(x+1)e^x=(x+2)e^x.$$

**Étape 3 — Évaluer en $0$.**
En remplaçant $x$ par $0$ :
$$f''(0)=(0+2)e^0=2\times1=2.$$

> **Conclusion.** On obtient $\boxed{2}$.`,
    r`**Étape 1 — Vérifier la proposition A.**
Pour $f(x)=x^6$, chaque dérivation multiplie par l'exposant courant : $f'(x)=6x^5$, $f''(x)=6\times5x^4$, et ainsi de suite jusqu'à $f^{(6)}(x)=6\times5\times4\times3\times2\times1=720$. La proposition A est vraie.

**Étape 2 — Vérifier les propositions B et D.**
Pour $f(x)=e^{3x}$, on a $f'(x)=3e^{3x}$ puis $f''(x)=3\times3e^{3x}=9e^{3x}$. La proposition B est vraie. Pour $f(x)=\cos x$, les dérivées successives sont $-\sin x$, $-\cos x$, $\sin x$, puis $\cos x$ : la proposition D est vraie.

**Étape 3 — Écarter la proposition C.**
Pour $f(x)=\ln x$, on a $f'(x)=\frac{1}{x}=x^{-1}$, puis $f''(x)=-x^{-2}=-\frac{1}{x^2}$. Le signe est négatif, donc la proposition C est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Pour $f(x)=x^6$, on a $f^{(6)}(x)=720$. », la proposition B : « Pour $f(x)=e^{3x}$, on a $f''(x)=9e^{3x}$. » et la proposition D : « Pour $f(x)=\cos x$, on a $f^{(4)}(x)=\cos x$. ».`,
    r`**Étape 1 — Calculer la dérivée première.**
Soit $f(x)=x^2e^x$. C'est un produit $u v$ avec $u(x)=x^2$, $u'(x)=2x$, $v(x)=e^x$. Donc
$$f'(x)=2x e^x+x^2 e^x=(x^2+2x)e^x.$$

**Étape 2 — Calculer la dérivée seconde.**
On dérive le produit $f'(x)=(x^2+2x)e^x$ :
$$f''(x)=(2x+2)e^x+(x^2+2x)e^x.$$
En factorisant par $e^x$ :
$$f''(x)=(x^2+4x+2)e^x.$$

**Étape 3 — Évaluer en $0$ et écarter les autres valeurs.**
On obtient $f''(0)=(0+0+2)e^0=2$. La valeur $0$ correspondrait à $x=0$ dans $x^2$, la valeur $1$ ne correspond pas au calcul, et $4$ non plus. Seule la valeur $2$ convient, c'est la proposition D.

> **Conclusion.** La bonne réponse est la proposition D : « $2$ ».`,
    r`**Étape 1 — Calculer la dérivée première.**
Soit $f(x)=x^2\ln x$ sur $]0\,;\,+\infty[$. On applique la dérivée d'un produit avec $u(x)=x^2$, $u'(x)=2x$, $v(x)=\ln x$, $v'(x)=\frac{1}{x}$ :
$$f'(x)=2x\ln x+x^2\times\frac{1}{x}=2x\ln x+x.$$

**Étape 2 — Calculer la dérivée seconde.**
On dérive $f'(x)=2x\ln x+x$. La dérivée de $2x\ln x$ est $2\ln x+2x\times\frac{1}{x}=2\ln x+2$, et la dérivée de $x$ est $1$. Donc
$$f''(x)=2\ln x+2+1=2\ln x+3.$$

**Étape 3 — Évaluer en $e$.**
Comme $\ln e=1$,
$$f''(e)=2\times1+3=5.$$

> **Conclusion.** On obtient $\boxed{5}$.`,
    r`**Étape 1 — Calculer la dérivée première.**
Soit $f(x)=e^{x^2}$. C'est une composée $e^{u(x)}$ avec $u(x)=x^2$ et $u'(x)=2x$. Donc
$$f'(x)=2x e^{x^2}.$$

**Étape 2 — Calculer la dérivée seconde.**
On dérive le produit $f'(x)=2x e^{x^2}$ :
$$f''(x)=2e^{x^2}+2x\times(2x e^{x^2}).$$
En effet, la dérivée de $e^{x^2}$ est $2x e^{x^2}$. Ainsi,
$$f''(x)=2e^{x^2}+4x^2e^{x^2}=(4x^2+2)e^{x^2}.$$

**Étape 3 — Conclure.**
On retrouve exactement l'expression annoncée dans l'énoncé, $(4x^2+2)e^{x^2}$. L'affirmation est donc vraie.

> **Conclusion.** La réponse est « vrai ».`,
    r`**Étape 1 — Calculer la dérivée première.**
Soit $f(x)=\frac{x+1}{x-1}$. En écrivant $f(x)=\frac{x-1+2}{x-1}=1+\frac{2}{x-1}$, on obtient
$$f'(x)=-\frac{2}{(x-1)^2}.$$
On retrouve le même résultat avec la formule du quotient.

**Étape 2 — Calculer la dérivée seconde.**
On écrit $f'(x)=-2(x-1)^{-2}$. En dérivant :
$$f''(x)=-2\times(-2)(x-1)^{-3}=\frac{4}{(x-1)^3}.$$

**Étape 3 — Évaluer en $3$.**
En remplaçant $x$ par $3$ :
$$f''(3)=\frac{4}{(3-1)^3}=\frac{4}{2^3}=\frac{4}{8}=\frac{1}{2}=0{,}5.$$

> **Conclusion.** On obtient $\boxed{0{,}5}$.`,
    r`**Étape 1 — Vérifier la proposition A.**
Pour $f(x)=x^7$, les dérivées successives sont $7x^6$, $42x^5$, $210x^4$, $840x^3$, $2520x^2$, $5040x$, puis $f^{(7)}(x)=5040$. La proposition A est vraie.

**Étape 2 — Vérifier les propositions B et C.**
Pour $f(x)=\sin(3x)$, on a $f'(x)=3\cos(3x)$, puis $f''(x)=3\times(-3\sin(3x))=-9\sin(3x)$. La proposition B est vraie. Pour $f(x)=e^{-2x}$, on a $f'(x)=-2e^{-2x}$, puis $f''(x)=-2\times(-2)e^{-2x}=4e^{-2x}$. La proposition C est vraie.

**Étape 3 — Écarter la proposition D.**
Pour $f(x)=\frac{1}{x}=x^{-1}$ sur $\mathbb{R}^*$, on a $f'(x)=-x^{-2}=-\frac{1}{x^2}$, puis $f''(x)=-(-2)x^{-3}=\frac{2}{x^3}$. C'est positif, pas négatif : la proposition D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Pour $f(x)=x^7$, on a $f^{(7)}(x)=5040$. », la proposition B : « Pour $f(x)=\sin(3x)$, on a $f''(x)=-9\sin(3x)$. » et la proposition C : « Pour $f(x)=e^{-2x}$, on a $f''(x)=4e^{-2x}$. ».`,
  ],
  "tle-derivation-convexite-p2-s1": [
    r`**Étape 1 — Énoncer la propriété.**
Soit $f$ deux fois dérivable sur un intervalle $I$. Alors
$$f''=0\text{ sur }I\iff f\text{ est affine sur }I.$$
C'est la caractérisation des fonctions affines par leur dérivée seconde.

**Étape 2 — Justifier les deux sens.**
Si $f(x)=ax+b$, alors $f'(x)=a$ et $f''(x)=0$ pour tout $x\in I$. Réciproquement, si $f''=0$ sur $I$, alors $(f')'=0$, donc $f'$ est constante sur l'intervalle $I$ : il existe $a\in\mathbb{R}$ tel que $f'=a$. Alors la fonction $x\mapsto f(x)-ax$ a pour dérivée $a-a=0$ sur $I$, donc elle est constante : $f(x)-ax=b$, soit $f(x)=ax+b$.

**Étape 3 — Écarter les autres propositions.**
La condition $f'=0$ est trop forte : elle impose $f$ constante, c'est-à-dire $a=0$. La condition $f''>0$ caractérise les fonctions strictement convexes, pas les fonctions affines. La condition $f=0$ caractérise la fonction nulle, cas particulier d'application affine. Seule la proposition B est correcte.

> **Conclusion.** La bonne réponse est la proposition B : « $f''=0$ sur $I$ ».`,
    r`**Étape 1 — Reconnaître une fonction affine.**
La fonction $f(x)=3x-5$ est de la forme $ax+b$ avec $a=3$ et $b=-5$. Elle est donc affine, et sa dérivée est la fonction constante
$$f'(x)=3.$$

**Étape 2 — Dériver une seconde fois.**
La dérivée de la fonction constante $f'(x)=3$ est nulle :
$$f''(x)=0\qquad\text{pour tout }x\in\mathbb{R}.$$

**Étape 3 — Évaluer en $2$.**
En particulier, $f''(2)=0$. On pouvait aussi appliquer directement la caractérisation : $f$ est affine donc $f''=0$ sur $\mathbb{R}$.

> **Conclusion.** On obtient $\boxed{0}$.`,
    r`**Étape 1 — Ce que dit réellement le théorème.**
La propriété de caractérisation affirme que, si $f$ est deux fois dérivable sur un intervalle $I$, alors $f''=0$ sur $I$ équivaut à « $f$ est affine sur $I$ », c'est-à-dire $f(x)=ax+b$ avec $a$ et $b$ réels.

**Étape 2 — Donner un contre-exemple.**
La fonction $f(x)=2x+1$ est affine sur $\mathbb{R}$. On a $f'(x)=2$ puis $f''(x)=0$ pour tout $x$. Pourtant $f$ n'est pas constante, puisque $f(0)=1$ et $f(1)=3$. La condition $f''=0$ n'impose donc pas $a=0$.

**Étape 3 — Conclure.**
$f''=0$ entraîne que $f$ est affine, pas qu'elle est constante. Pour obtenir la constance, il faudrait l'hypothèse supplémentaire $f'=0$. L'affirmation est donc fausse.

> **Conclusion.** La réponse est « faux ».`,
    r`**Étape 1 — Calculer la dérivée première.**
Soit $f(x)=2x+1$. C'est une fonction affine de coefficient directeur $2$, donc
$$f'(x)=2\qquad\text{pour tout }x\in\mathbb{R}.$$

**Étape 2 — Calculer la dérivée seconde.**
La dérivée de la fonction constante $2$ est nulle :
$$f''(x)=0\qquad\text{pour tout }x\in\mathbb{R}.$$

**Étape 3 — Additionner.**
Pour tout réel $x$,
$$f'(x)+f''(x)=2+0=2.$$
La somme est constante et vaut $2$.

> **Conclusion.** On obtient $\boxed{2}$.`,
    r`**Étape 1 — Calculer les dérivées secondes.**
Pour $x\mapsto x^2$, on a $f'(x)=2x$ puis $f''(x)=2$, qui n'est pas nul. Pour $x\mapsto e^x$, on a $f'(x)=e^x$ puis $f''(x)=e^x$, qui est strictement positif. Pour $x\mapsto x^3$, on a $f'(x)=3x^2$ puis $f''(x)=6x$, qui s'annule seulement en $0$ et n'est pas identiquement nul.

**Étape 2 — Traiter la fonction affine.**
Pour $f(x)=5x-7$, on a $f'(x)=5$ puis $f''(x)=0$ pour tout $x\in\mathbb{R}$. La dérivée seconde est bien nulle sur $\mathbb{R}$ tout entier.

**Étape 3 — Conclure.**
Seule la fonction affine $x\mapsto5x-7$ convient, ce qui correspond à la proposition C.

> **Conclusion.** La bonne réponse est la proposition C : « $x\mapsto5x-7$ ».`,
    r`**Étape 1 — Traduire l'hypothèse.**
On suppose $f''=0$ sur l'intervalle $I$. Comme $f''=(f')'$, cela signifie que la dérivée de la fonction $f'$ est nulle sur $I$.

**Étape 2 — Reconnaître le résultat utilisé.**
Le résultat fondamental est le suivant : si une fonction a une dérivée nulle sur un intervalle, alors elle est constante sur cet intervalle. Appliqué à $f'$, il donne l'existence d'un réel $a$ tel que $f'(x)=a$ pour tout $x\in I$. C'est la proposition D.

**Étape 3 — Écarter les autres propositions.**
Le théorème des valeurs intermédiaires concerne les fonctions continues et l'existence de solutions à $f(x)=k$, pas la nullité d'une dérivée. La fonction $f'$ n'a aucune raison d'être strictement croissante puisque sa dérivée est nulle. Enfin, toutes les fonctions dérivables ne sont pas affines, par exemple $x\mapsto x^2$. La proposition D est la seule correcte.

> **Conclusion.** La bonne réponse est la proposition D : « Le fait qu'une fonction de dérivée nulle sur un intervalle est constante ».`,
    r`**Étape 1 — Calculer la dérivée seconde.**
Soit $f(x)=ax^2+bx+c$. On dérive une première fois :
$$f'(x)=2ax+b.$$
Puis on dérive une seconde fois :
$$f''(x)=2a.$$

**Étape 2 — Imposer $f''=0$ sur $\mathbb{R}$.**
La dérivée seconde $f''$ est la fonction constante égale à $2a$. Dire que $f''=0$ sur $\mathbb{R}$ signifie donc que cette constante est nulle :
$$2a=0\iff a=0.$$

**Étape 3 — Conclure.**
Le coefficient de $x^2$ doit être nul : le polynôme se réduit à $bx+c$, ce qui est bien une fonction affine. La valeur demandée est $a=0$.

> **Conclusion.** On obtient $\boxed{0}$.`,
    r`**Étape 1 — Utiliser la dérivée nulle.**
On suppose que $f'(x)=3$ pour tout $x\in I$. Posons $g(x)=f(x)-3x$. La fonction $g$ est dérivable sur $I$ et, pour tout $x\in I$,
$$g'(x)=f'(x)-3=3-3=0.$$

**Étape 2 — Reconnaître une fonction constante.**
Une fonction dont la dérivée est nulle sur un intervalle est constante sur cet intervalle. Il existe donc une constante $C$ telle que $g(x)=C$ pour tout $x\in I$, c'est-à-dire
$$f(x)-3x=C\iff f(x)=3x+C.$$

**Étape 3 — Conclure.**
La fonction affine $x\mapsto3x+C$ est bien de la forme annoncée. L'affirmation est vraie.

> **Conclusion.** La réponse est « vrai ».`,
    r`**Étape 1 — Identifier la fonction.**
La fonction $f$ est deux fois dérivable sur $\mathbb{R}$ et $f''=0$ sur $\mathbb{R}$. D'après la caractérisation des fonctions affines, $f$ est affine sur $\mathbb{R}$ : il existe deux réels $a$ et $b$ tels que
$$f(x)=ax+b\qquad\text{pour tout }x\in\mathbb{R}.$$

**Étape 2 — Déterminer $a$ et $b$.**
La condition $f(0)=2$ donne $b=2$. La condition $f(1)=5$ donne alors $a+b=5$, donc $a=5-2=3$. Ainsi,
$$f(x)=3x+2.$$

**Étape 3 — Calculer $f(2)$.**
On remplace $x$ par $2$ :
$$f(2)=3\times2+2=6+2=8.$$

> **Conclusion.** On obtient $\boxed{8}$.`,
    r`**Étape 1 — Vérifier la proposition A.**
Si $f$ est affine sur $I$, alors $f(x)=ax+b$ sur $I$, donc $f'(x)=a$ puis $f''(x)=0$ sur $I$. La proposition A est vraie.

**Étape 2 — Écarter la proposition B et vérifier C.**
La proposition B est fausse : $f(x)=x+1$ est affine, donc $f''=0$, mais $f$ n'est pas constante. Si $f''=0$ sur $I$, alors $(f')'=0$, donc $f'$ est constante sur $I$ : la proposition C est vraie.

**Étape 3 — Vérifier la proposition D.**
Si une fonction $g$ a une dérivée nulle sur un intervalle $I$, alors $g$ est constante sur $I$ : c'est le résultat déjà utilisé dans la démonstration de la caractérisation. Ici, $g$ peut être $f$ ou $f'$, peu importe. La proposition D est vraie.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Si $f$ est affine sur $I$, alors $f''=0$ sur $I$. », la proposition C : « Si $f''=0$ sur $I$, alors $f'$ est constante sur $I$. » et la proposition D : « Une fonction dont la dérivée est nulle sur un intervalle $I$ est constante sur $I$. ».`,
    r`**Étape 1 — Calculer la dérivée seconde.**
Soit $f(x)=3x^2+x$. On dérive :
$$f'(x)=6x+1,$$
puis
$$f''(x)=6.$$

**Étape 2 — Étudier le signe de $f''$.**
La dérivée seconde est la fonction constante égale à $6$. Elle n'est jamais nulle : pour tout réel $x$, $f''(x)=6\ne0$. Il n'existe donc aucun réel $x$ où $f''(x)=0$.

**Étape 3 — Écarter les autres propositions.**
L'ensemble $\mathbb{R}$ ne convient pas puisque $f''$ n'est pas nulle sur $\mathbb{R}$. De même, $[0\,;\,+\infty[$ et $]-\infty\,;\,0[$ contiennent des réels et $f''$ y vaut $6\ne0$. Il n'existe donc aucun intervalle non vide sur lequel $f''$ est nulle : c'est la proposition C.

> **Conclusion.** La bonne réponse est la proposition C : « aucun intervalle non vide ».`,
    r`**Étape 1 — Factoriser le numérateur.**
On remarque que $x^2+4x+3=(x+1)(x+3)$. Pour $x\ne-1$,
$$f(x)=\frac{(x+1)(x+3)}{x+1}=x+3.$$
La fonction $f$ coïncide donc avec la fonction affine $x\mapsto x+3$ sur chacun des intervalles de son domaine de définition.

**Étape 2 — Dériver sur le domaine.**
Pour $x\ne-1$, on a $f'(x)=1$ et donc
$$f''(x)=0\qquad\text{pour tout }x\in\mathbb{R}\setminus\{-1\}.$$

**Étape 3 — Évaluer en $0$.**
Comme $0\ne-1$, on obtient $f''(0)=0$.

> **Conclusion.** On obtient $\boxed{0}$.`,
    r`**Étape 1 — Simplifier l'expression.**
Pour $x>1$, on a $x\ne1$ et $x^2-1=(x-1)(x+1)$. Ainsi,
$$f(x)=\frac{(x-1)(x+1)}{x-1}=x+1.$$

**Étape 2 — Reconnaître une fonction affine.**
Sur l'intervalle $]1\,;\,+\infty[$, la fonction $f$ coïncide avec la fonction $x\mapsto x+1$, qui est de la forme $ax+b$ avec $a=1$ et $b=1$. Elle est donc affine sur cet intervalle. On peut aussi vérifier que $f'(x)=1$ et $f''(x)=0$ sur $]1\,;\,+\infty[$.

**Étape 3 — Conclure.**
L'affirmation est vraie.

> **Conclusion.** La réponse est « vrai ».`,
    r`**Étape 1 — Utiliser l'hypothèse $f''=0$.**
La fonction $f$ est deux fois dérivable sur $\mathbb{R}$ et $f''=0$ sur $\mathbb{R}$. D'après la caractérisation des fonctions affines, $f$ est affine sur $\mathbb{R}$ : il existe $a,b\in\mathbb{R}$ tels que $f(x)=ax+b$ et $f'(x)=a$ pour tout $x$.

**Étape 2 — Identifier $a$ puis $b$.**
La condition $f'(0)=4$ donne $a=4$. Donc $f(x)=4x+b$. La condition $f(1)=7$ donne
$$4\times1+b=7\iff b=7-4=3.$$
Ainsi $f(x)=4x+3$.

**Étape 3 — Calculer $f(0)$.**
On obtient $f(0)=b=3$.

> **Conclusion.** On obtient $\boxed{3}$.`,
    r`**Étape 1 — Vérifier la proposition A.**
Sur $\mathbb{R}\setminus\{3\}$, on a $x^2-9=(x-3)(x+3)$, donc $f(x)=x+3$. Sur chacun des intervalles $]-\infty\,;\,3[$ et $]3\,;\,+\infty[$, la fonction $f$ coïncide avec la fonction affine $x\mapsto x+3$. La proposition A est vraie.

**Étape 2 — Vérifier les propositions B et C.**
Pour $f(x)=x^2$, on a $f'(x)=2x$ puis $f''(x)=2$. Comme $f''$ n'est pas nulle sur $\mathbb{R}$, la contraposée du théorème montre que $f$ n'est pas affine sur $\mathbb{R}$. La proposition B est vraie. Pour $f(x)=3x-2$, on a $f'(x)=3$ et $f''(x)=0$ sur $\mathbb{R}$ : la fonction est affine et sa dérivée seconde est nulle. La proposition C est vraie.

**Étape 3 — Écarter la proposition D.**
Il ne suffit pas que $f''$ s'annule en un point pour que $f$ soit affine : il faut que $f''$ soit nulle sur tout l'intervalle. Par exemple, pour $f(x)=x^3$, on a $f''(x)=6x$, donc $f''(0)=0$, mais $f$ n'est pas affine sur $\mathbb{R}$ puisque $f''$ n'est pas identiquement nulle. La proposition D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « La fonction $f(x)=\frac{x^2-9}{x-3}$ est affine sur chacun des intervalles de son domaine de définition. », la proposition B : « La fonction $f(x)=x^2$ n'est pas affine sur $\mathbb{R}$ car $f''(x)=2\ne0$. » et la proposition C : « La fonction $f(x)=3x-2$ est affine sur $\mathbb{R}$ et sa dérivée seconde y est nulle. ».`,
    r`**Étape 1 — Identifier la forme de $f$.**
La fonction $f$ est deux fois dérivable sur $\mathbb{R}$ et $f''=0$ sur $\mathbb{R}$. D'après la caractérisation des fonctions affines, $f$ est affine sur $\mathbb{R}$ : il existe $a,b\in\mathbb{R}$ tels que $f(x)=ax+b$.

**Étape 2 — Déterminer $a$ et $b$.**
Les conditions $f(1)=2$ et $f(3)=8$ donnent le système
$$a+b=2,\qquad 3a+b=8.$$
En soustrayant la première équation à la seconde, on obtient $2a=6$, donc $a=3$. Puis $b=2-3=-1$. Ainsi $f(x)=3x-1$.

**Étape 3 — Calculer $f(5)$ et écarter les autres valeurs.**
On a $f(5)=3\times5-1=15-1=14$. Les valeurs $11$, $12$ et $16$ ne correspondent pas à l'expression trouvée. Seule la proposition A est correcte.

> **Conclusion.** La bonne réponse est la proposition A : « $14$ ».`,
    r`**Étape 1 — Utiliser $f''=0$.**
La fonction $f$ est deux fois dérivable sur $\mathbb{R}$ et $f''=0$ sur $\mathbb{R}$. Donc $f'$ est constante sur $\mathbb{R}$ : il existe $a\in\mathbb{R}$ tel que $f'(x)=a$ pour tout $x$. La condition $f'(2)=5$ donne $a=5$.

**Étape 2 — Déterminer $f$.**
On a donc $f'(x)=5$ pour tout $x$. La fonction $g(x)=f(x)-5x$ a pour dérivée $g'(x)=5-5=0$, donc $g$ est constante : $f(x)=5x+b$. La condition $f(0)=1$ donne $b=1$. Ainsi,
$$f(x)=5x+1.$$

**Étape 3 — Calculer $f(3)$.**
On remplace $x$ par $3$ :
$$f(3)=5\times3+1=15+1=16.$$

> **Conclusion.** On obtient $\boxed{16}$.`,
    r`**Étape 1 — Rappeler la caractérisation.**
Pour qu'une fonction deux fois dérivable sur un intervalle $I$ soit affine sur $I$, il faut et il suffit que $f''$ soit nulle sur tout l'intervalle $I$. L'annulation de $f''$ en un seul point ne suffit pas.

**Étape 2 — Donner un contre-exemple.**
Prenons $f(x)=x^3$ sur $I=\mathbb{R}$. On a $f'(x)=3x^2$ puis $f''(x)=6x$. La dérivée seconde s'annule uniquement en $0$ : c'est un unique point de $I$. Pourtant $f''(x)=6x$ n'est pas identiquement nulle sur $\mathbb{R}$ : par exemple $f''(1)=6\ne0$. La fonction $f$ n'est donc pas affine sur $\mathbb{R}$.

**Étape 3 — Conclure.**
L'affirmation est fausse : il faut le signe ou la nullité de $f''$ sur tout l'intervalle, pas seulement en un point.

> **Conclusion.** La réponse est « faux ».`,
    r`**Étape 1 — Identifier la fonction.**
La fonction $f$ est deux fois dérivable sur $\mathbb{R}$ et $f''=0$ sur $\mathbb{R}$. D'après la caractérisation des fonctions affines, $f$ est affine : il existe $a,b\in\mathbb{R}$ tels que $f(x)=ax+b$.

**Étape 2 — Utiliser les deux points.**
La courbe passe par $A(1\,;\,4)$, donc $f(1)=4$, soit $a+b=4$. Elle passe par $B(3\,;\,10)$, donc $f(3)=10$, soit $3a+b=10$. En soustrayant la première équation de la seconde :
$$(3a+b)-(a+b)=10-4\iff 2a=6\iff a=3.$$
Puis $b=4-3=1$. Ainsi $f(x)=3x+1$.

**Étape 3 — Calculer $f(4)$.**
On obtient $f(4)=3\times4+1=12+1=13$.

> **Conclusion.** On obtient $\boxed{13}$.`,
    r`**Étape 1 — Vérifier les propositions A et B.**
La proposition A est le sens réciproque de la caractérisation : si $f$ est deux fois dérivable sur $I$ et si $f''=0$ sur $I$, alors $f'$ est constante, puis $f$ est affine. Elle est vraie. La proposition B est le sens direct : si $f(x)=ax+b$ sur $I$, alors $f'(x)=a$ et $f''(x)=0$ sur $I$. Elle est vraie.

**Étape 2 — Vérifier la proposition C.**
Raisonnons par contraposée. Si $f$ était affine sur $I$, alors $f''$ serait nulle sur tout $I$. Or l'hypothèse dit que $f''$ s'annule en un point mais n'est pas nulle sur tout $I$ : c'est contradictoire. Donc $f$ n'est pas affine sur $I$. La proposition C est vraie.

**Étape 3 — Écarter la proposition D.**
Si $f(x)=ax+b$, alors $f'(x)=a$ et $f''(x)=0$ pour tout $x$, même si $a\ne0$ et $b\ne0$. La proposition D est donc fausse : une fonction affine non constante a une dérivée seconde nulle.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Si $f$ est deux fois dérivable sur $I$ et si $f''=0$ sur $I$, alors $f$ est affine sur $I$. », la proposition B : « Si $f$ est affine sur $I$, alors $f''=0$ sur $I$. » et la proposition C : « Si $f''$ s'annule en un point de $I$ sans être nulle sur tout $I$, alors $f$ n'est pas affine sur $I$. ».`,
  ],
  "tle-derivation-convexite-p2-s2": [
    r`**Étape 1 — Relier $f''$ et $f'$.**
La dérivée seconde $f''$ est par définition la dérivée de $f'$ : $f''=(f')'$. Le sens de variation de $f'$ se lit donc sur le signe de $f''$.

**Étape 2 — Appliquer le théorème.**
Si $f''\ge0$ sur l'intervalle $I$, alors la dérivée de $f'$ est positive ou nulle sur $I$, donc $f'$ est croissante sur $I$. C'est la proposition B.

**Étape 3 — Écarter les autres propositions.**
La croissance de $f$ dépend du signe de $f'$, pas de celui de $f''$ : la proposition A est donc fausse en général. La proposition C correspond au cas $f''\le0$, contraire à l'hypothèse. La proposition D imposerait $f'=0$, ce qui n'est pas supposé. Seule la proposition B est correcte.

> **Conclusion.** La bonne réponse est la proposition B : « $f'$ est croissante sur $I$ ».`,
    r`**Étape 1 — Calculer la dérivée première.**
La fonction $f(x)=x^2$ est dérivable sur $\mathbb{R}$ et
$$f'(x)=2x.$$

**Étape 2 — Calculer la dérivée seconde.**
La fonction $f'(x)=2x$ est dérivable sur $\mathbb{R}$, de dérivée
$$f''(x)=2.$$
La dérivée seconde est donc constante égale à $2$, ce qui est cohérent avec le fait que $f''>0$ et que $f'$ est strictement croissante.

**Étape 3 — Évaluer en $1$.**
En remplaçant $x$ par $1$, on obtient $f''(1)=2$.

> **Conclusion.** On obtient $\boxed{2}$.`,
    r`**Étape 1 — Reconnaître la dérivée de $f'$.**
On a $f''=(f')'$. L'hypothèse $f''\le0$ sur $I$ signifie donc que la dérivée de la fonction $f'$ est négative ou nulle sur $I$.

**Étape 2 — Utiliser le lien entre dérivée et variations.**
Une fonction dont la dérivée est négative ou nulle sur un intervalle est décroissante sur cet intervalle. Appliqué à la fonction $f'$, cela donne que $f'$ est décroissante sur $I$.

**Étape 3 — Conclure.**
L'affirmation est vraie. On peut retenir le schéma : le signe de $f''$ donne les variations de $f'$, tandis que le signe de $f'$ donne les variations de $f$.

> **Conclusion.** La réponse est « vrai ».`,
    r`**Étape 1 — Étudier le signe de $f''$.**
On sait que $f''(x)=2x+1$. La fonction $f'$ est croissante là où $f''\ge0$, c'est-à-dire lorsque
$$2x+1\ge0\iff 2x\ge-1\iff x\ge-\frac{1}{2}.$$

**Étape 2 — Identifier l'intervalle.**
Ainsi, $f''\ge0$ sur $[-\frac{1}{2}\,;\,+\infty[$ et $f''<0$ sur $]-\infty\,;\,-\frac{1}{2}[$. La fonction $f'$ est donc croissante sur $[-\frac{1}{2}\,;\,+\infty[$ et décroissante sur $]-\infty\,;\,-\frac{1}{2}]$.

**Étape 3 — Donner la borne inférieure.**
L'intervalle de croissance de $f'$ est $[-\frac{1}{2}\,;\,+\infty[$, dont la borne inférieure est $-\frac{1}{2}=-0{,}5$.

> **Conclusion.** On obtient $\boxed{-0{,}5}$.`,
    r`**Étape 1 — Rappeler le lien.**
La fonction $f''$ est la dérivée de $f'$. Si $f''>0$ sur l'intervalle $I$, alors la dérivée de $f'$ est strictement positive sur $I$.

**Étape 2 — Conclure sur $f'$.**
Une fonction dont la dérivée est strictement positive sur un intervalle est strictement croissante sur cet intervalle. Donc $f'$ est strictement croissante sur $I$. C'est la proposition A.

**Étape 3 — Écarter les autres propositions.**
La proposition B est l'inverse de la conclusion. La proposition C est fausse : $f''>0$ ne dit rien sur le signe de $f'$. Par exemple, pour $f(x)=e^{-x}$, on a $f''(x)=e^{-x}>0$ sur $\mathbb{R}$, mais $f'(x)=-e^{-x}<0$, donc $f$ est strictement décroissante. La proposition D est fausse : $f''>0$ n'impose pas que $f''$ soit constante. Seule la proposition A est correcte.

> **Conclusion.** La bonne réponse est la proposition A : « $f'$ est strictement croissante sur $I$ ».`,
    r`**Étape 1 — Écrire la définition.**
La fonction $f'$ est dérivable sur $I$ et sa dérivée est $f''$. Si $f'$ est décroissante sur $I$, alors son taux d'accroissement entre $x$ et $x+h$ est négatif ou nul pour $h>0$ assez petit.

**Étape 2 — Passer à la limite.**
Pour tout $x\in I$,
$$f''(x)=\lim_{h\to0}\frac{f'(x+h)-f'(x)}{h}.$$
Le numérateur est négatif ou nul puisque $f'$ est décroissante, et $h>0$, donc le quotient est négatif ou nul. Sa limite est donc négative ou nulle : $f''(x)\le0$.

**Étape 3 — Écarter les autres propositions.**
$f''\ge0$ correspondrait à $f'$ croissante ; $f''=0$ imposerait $f'$ constante ; $f''>0$ imposerait $f'$ strictement croissante. Ici $f'$ décroît, donc $f''\le0$ convient. Seule la proposition C est correcte.

> **Conclusion.** La bonne réponse est la proposition C : « $f''\le0$ sur $I$ ».`,
    r`**Étape 1 — Calculer les deux premières dérivées.**
Soit $f(x)=x^3-3x^2$. On a
$$f'(x)=3x^2-6x,$$
puis
$$f''(x)=6x-6=6(x-1).$$

**Étape 2 — Dresser le signe de $f''$.**
On a $f''(x)<0$ pour $x<1$ et $f''(x)>0$ pour $x>1$, avec $f''(1)=0$. La fonction $f'$ est donc décroissante sur $]-\infty\,;\,1]$ et croissante sur $[1\,;\,+\infty[$. Elle admet son minimum en $x=1$.

**Étape 3 — Calculer le minimum.**
On remplace $x$ par $1$ dans $f'(x)=3x^2-6x$ :
$$f'(1)=3\times1^2-6\times1=3-6=-3.$$

> **Conclusion.** On obtient $\boxed{-3}$.`,
    r`**Étape 1 — Distinguer croissance et stricte positivité.**
Le lien entre $f'$ et $f''$ dit que, si $f'$ est croissante et dérivable sur $I$, alors $f''\ge0$ sur $I$. La dérivée $f''$ peut être nulle en certains points sans que $f'$ cesse d'être croissante.

**Étape 2 — Donner un contre-exemple.**
Prenons $f(x)=x^3$ sur l'intervalle $I=[0\,;\,+\infty[$. Alors $f'(x)=3x^2$. Pour $0\le x<y$, on a $x^2<y^2$, donc $f'(x)<f'(y)$ : la fonction $f'$ est strictement croissante sur $I$. Pourtant $f''(x)=6x$, donc $f''(0)=0$, et $f''(0)$ n'est pas strictement positif.

**Étape 3 — Conclure.**
La stricte positivité de $f''$ en tout point n'est pas nécessaire : on a seulement $f''\ge0$. L'affirmation est fausse.

> **Conclusion.** La réponse est « faux ».`,
    r`**Étape 1 — Calculer la dérivée première.**
Soit $f(x)=x^4-2x^2$. En dérivant terme à terme :
$$f'(x)=4x^3-4x.$$

**Étape 2 — Calculer la dérivée seconde.**
On dérive $f'(x)=4x^3-4x$ :
$$f''(x)=4\times3x^2-4=12x^2-4.$$

**Étape 3 — Évaluer en $1$ et contrôler le résultat.**
En remplaçant $x$ par $1$ :
$$f''(1)=12\times1^2-4=12-4=8.$$
On peut vérifier que $f''(x)=4(3x^2-1)$ s'annule en $x=\pm\frac{1}{\sqrt{3}}$ et change de signe en ces points : la dérivée seconde n'est donc pas constante, et $f$ n'est pas affine sur $\mathbb{R}$.

> **Conclusion.** On obtient $\boxed{8}$.`,
    r`**Étape 1 — Vérifier les propositions A et B.**
La fonction $f''$ est la dérivée de $f'$. Si $f''\ge0$ sur $I$, alors $f'$ est croissante sur $I$ : la proposition A est vraie. Si $f''\le0$ sur $I$, alors $f'$ est décroissante sur $I$ : la proposition B est vraie.

**Étape 2 — Écarter la proposition C.**
La condition $f''>0$ assure que $f'$ est strictement croissante, mais ne dit rien sur le signe de $f'$. Par exemple, pour $f(x)=e^{-x}$, on a $f'(x)=-e^{-x}<0$ et $f''(x)=e^{-x}>0$ sur $\mathbb{R}$ : la fonction $f$ est strictement décroissante et non croissante. La proposition C est fausse.

**Étape 3 — Vérifier la proposition D.**
Si $f'$ est croissante et dérivable sur $I$, alors pour tout $x\in I$ et tout $h>0$ assez petit, $\frac{f'(x+h)-f'(x)}{h}\ge0$. En faisant tendre $h$ vers $0$, on obtient $f''(x)\ge0$. La proposition D est vraie.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Si $f''\ge0$ sur $I$, alors $f'$ est croissante sur $I$. », la proposition B : « Si $f''\le0$ sur $I$, alors $f'$ est décroissante sur $I$. » et la proposition D : « Si $f'$ est croissante et dérivable sur $I$, alors $f''\ge0$ sur $I$. ».`,
    r`**Étape 1 — Calculer les dérivées.**
Soit $f(x)=x^3+3x^2$. On obtient
$$f'(x)=3x^2+6x,$$
puis
$$f''(x)=6x+6=6(x+1).$$

**Étape 2 — Étudier le signe de $f''$.**
On a $f''(x)\ge0\iff x+1\ge0\iff x\ge-1$. Donc $f''$ est négative sur $]-\infty\,;\,-1[$, nulle en $-1$, et positive sur $]-1\,;\,+\infty[$. La fonction $f'$ est donc décroissante sur $]-\infty\,;\,-1]$ et croissante sur $[-1\,;\,+\infty[$.

**Étape 3 — Choisir la bonne proposition.**
L'intervalle de croissance de $f'$ est $[-1\,;\,+\infty[$. La proposition D est donc correcte. La proposition A correspond à l'intervalle de décroissance, et les bornes $1$ des propositions B et C ne sont pas les bonnes.

> **Conclusion.** La bonne réponse est la proposition D : « $[-1\,;\,+\infty[$ ».`,
    r`**Étape 1 — Calculer la dérivée première.**
Soit $f(x)=x^3-3x^2+2x$. On a
$$f'(x)=3x^2-6x+2.$$

**Étape 2 — Calculer la dérivée seconde et son signe.**
On dérive $f'(x)$ :
$$f''(x)=6x-6=6(x-1).$$
Ainsi $f''(x)<0$ pour $x<1$ et $f''(x)>0$ pour $x>1$. La fonction $f'$ est donc décroissante sur $]-\infty\,;\,1]$ puis croissante sur $[1\,;\,+\infty[$ : elle atteint son minimum en $x=1$.

**Étape 3 — Calculer ce minimum.**
On remplace $x$ par $1$ dans $f'(x)=3x^2-6x+2$ :
$$f'(1)=3\times1^2-6\times1+2=3-6+2=-1.$$

> **Conclusion.** On obtient $\boxed{-1}$.`,
    r`**Étape 1 — Calculer les deux premières dérivées.**
Soit $f(x)=x^6$. En dérivant deux fois :
$$f'(x)=6x^5,\qquad f''(x)=30x^4.$$

**Étape 2 — Étudier le signe de $f''$.**
Pour tout réel $x$, $x^4\ge0$, donc $f''(x)=30x^4\ge0$ sur $\mathbb{R}$. La dérivée seconde s'annule uniquement en $x=0$, et elle est strictement positive ailleurs : le signe ne change pas, il reste positif ou nul.

**Étape 3 — Étudier la stricte croissance de $f'$.**
La fonction $x\mapsto x^5$ est strictement croissante sur $\mathbb{R}$, et la multiplication par $6>0$ conserve cette stricte croissance. Donc $f'$ est strictement croissante sur $\mathbb{R}$, malgré l'annulation isolée de $f''$ en $0$. Les deux affirmations de l'énoncé sont donc vraies.

> **Conclusion.** La réponse est « vrai ».`,
    r`**Étape 1 — Calculer les dérivées successives.**
Soit $f(x)=x e^x$. Avec la dérivée d'un produit,
$$f'(x)=e^x+x e^x=(x+1)e^x.$$
On dérive à nouveau :
$$f''(x)=e^x+(x+1)e^x=(x+2)e^x.$$

**Étape 2 — Étudier le signe de $f''$.**
Comme $e^x>0$ pour tout réel $x$, le signe de $f''(x)$ est celui de $x+2$. Ainsi,
$$f''(x)\ge0\iff x+2\ge0\iff x\ge-2.$$
La fonction $f'$ est donc croissante sur $[-2\,;\,+\infty[$ et décroissante sur $]-\infty\,;\,-2]$.

**Étape 3 — Donner la borne inférieure.**
L'intervalle de croissance de $f'$ est $[-2\,;\,+\infty[$, de borne inférieure $-2$.

> **Conclusion.** On obtient $\boxed{-2}$.`,
    r`**Étape 1 — Vérifier la proposition A.**
La dérivée seconde $f''$ est la dérivée de $f'$. Elle peut s'annuler en des points isolés sans changer de signe : par exemple, pour $f(x)=x^6$, $f''(x)=30x^4$ s'annule seulement en $0$ et reste positive partout ailleurs. La proposition A est vraie.

**Étape 2 — Vérifier les propositions B et C.**
Pour $f(x)=x^6$, on a $f'(x)=6x^5$, qui est strictement croissante sur $\mathbb{R}$, et $f''(0)=30\times0^4=0$. La proposition B est vraie. Si $f''<0$ sur $I$, alors la dérivée de $f'$ est strictement négative sur $I$, donc $f'$ est strictement décroissante sur $I$ : la proposition C est vraie.

**Étape 3 — Écarter la proposition D.**
Le signe de $f''$ donne les variations de $f'$, pas celles de $f$. Le sens de variation de $f$ dépend du signe de $f'$. Par exemple, pour $f(x)=\ln x$ sur $]0\,;\,+\infty[$, on a $f''(x)=-\frac{1}{x^2}<0$ alors que $f'(x)=\frac{1}{x}>0$ et $f$ est croissante. La proposition D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « La fonction $f''$ peut s'annuler en des points isolés sans changer de signe. », la proposition B : « Pour $f(x)=x^6$, on a $f''(0)=0$ et pourtant $f'$ est strictement croissante sur $\mathbb{R}$. » et la proposition C : « Si $f''<0$ sur $I$, alors $f'$ est strictement décroissante sur $I$. ».`,
    r`**Étape 1 — Simplifier la fonction.**
Pour $x>0$, on peut écrire
$$f(x)=\frac{x^2+1}{x}=\frac{x^2}{x}+\frac{1}{x}=x+\frac{1}{x}.$$

**Étape 2 — Calculer les dérivées.**
On dérive :
$$f'(x)=1-\frac{1}{x^2}.$$
Puis, en écrivant $f'(x)=1-x^{-2}$,
$$f''(x)=-(-2)x^{-3}=\frac{2}{x^3}.$$

**Étape 3 — Conclure sur les variations de $f'$.**
Pour tout $x>0$, $x^3>0$, donc $f''(x)=\frac{2}{x^3}>0$. La dérivée de $f'$ est strictement positive sur $]0\,;\,+\infty[$ : la fonction $f'$ est strictement croissante sur cet intervalle. La proposition A est correcte ; les propositions B, C et D sont fausses, car $f'$ n'est ni décroissante, ni constante, et elle est bien dérivable sur $]0\,;\,+\infty[$.

> **Conclusion.** La bonne réponse est la proposition A : « $f'$ est strictement croissante sur $]0\,;\,+\infty[$ ».`,
    r`**Étape 1 — Calculer les deux premières dérivées.**
Soit $f(x)=x^4-2x^3$. On a
$$f'(x)=4x^3-6x^2,$$
puis
$$f''(x)=12x^2-12x=12x(x-1).$$

**Étape 2 — Dresser le signe de $f''$.**
Le trinôme $12x(x-1)$ est positif sur $]-\infty\,;\,0[\cup]1\,;\,+\infty[$ et négatif sur $]0\,;\,1[$. La fonction $f'$ est donc croissante sur $]-\infty\,;\,0]$ et sur $[1\,;\,+\infty[$, et décroissante sur $[0\,;\,1]$.

**Étape 3 — Identifier la borne demandée.**
L'intervalle de décroissance de $f'$ est $[0\,;\,1]$, dont la borne supérieure est $1$.

> **Conclusion.** On obtient $\boxed{1}$.`,
    r`**Étape 1 — Distinguer le signe de $f''$ et celui de $f'$.**
L'hypothèse $f''\ge0$ sur $I$ signifie que la fonction $f'$ est croissante sur $I$. Une fonction croissante n'est pas nécessairement positive : elle peut prendre uniquement des valeurs négatives tout en croissant.

**Étape 2 — Donner un contre-exemple.**
Prenons $f(x)=e^{-x}$ sur $I=\mathbb{R}$. On a $f'(x)=-e^{-x}$, qui est strictement négatif pour tout réel $x$. En revanche, $f''(x)=e^{-x}>0$, donc $f''(x)\ge0$ sur $\mathbb{R}$. Ainsi $f'$ est croissante : en effet, $x\mapsto e^{-x}$ est strictement décroissante et positive, donc $x\mapsto -e^{-x}$ est strictement croissante et strictement négative. Pourtant $f'(x)<0$ pour tout réel $x$.

**Étape 3 — Conclure.**
L'implication « $f''\ge0\Rightarrow f'\ge0$ » est fausse. Le signe de $f''$ règle les variations de $f'$, pas le signe de $f'$.

> **Conclusion.** La réponse est « faux ».`,
    r`**Étape 1 — Calculer la dérivée première.**
Soit $f(x)=x^3+6x^2-4x$. On obtient
$$f'(x)=3x^2+12x-4.$$

**Étape 2 — Calculer la dérivée seconde et son signe.**
On dérive $f'(x)$ :
$$f''(x)=6x+12=6(x+2).$$
Ainsi $f''(x)<0$ pour $x<-2$ et $f''(x)>0$ pour $x>-2$. La fonction $f'$ est donc décroissante sur $]-\infty\,;\,-2]$ et croissante sur $[-2\,;\,+\infty[$ : son minimum est atteint en $x=-2$.

**Étape 3 — Calculer ce minimum.**
On remplace $x$ par $-2$ dans $f'(x)=3x^2+12x-4$ :
$$f'(-2)=3\times4+12\times(-2)-4=12-24-4=-16.$$

> **Conclusion.** On obtient $\boxed{-16}$.`,
    r`**Étape 1 — Vérifier la proposition A.**
La fonction $f''$ est la dérivée de $f'$. Si $f''>0$ sur $I$, alors la dérivée de $f'$ est strictement positive sur $I$, donc $f'$ est strictement croissante sur $I$. La proposition A est vraie.

**Étape 2 — Écarter la proposition B.**
Si $f'$ est croissante et dérivable sur $I$, on a seulement $f''\ge0$ sur $I$ : la dérivée seconde peut s'annuler en certains points sans que $f'$ cesse de croître. Par exemple, pour $f(x)=x^3$ sur $[0\,;\,+\infty[$, $f'(x)=3x^2$ est strictement croissante mais $f''(0)=0$. La proposition B est fausse.

**Étape 3 — Vérifier C et écarter D.**
Si $f''\le0$ sur $I$, alors la dérivée de $f'$ est négative ou nulle, donc $f'$ est décroissante sur $I$ : la proposition C est vraie. La proposition D est fausse : $f''<0$ signifie que $f'$ est strictement décroissante, pas que $f$ l'est. Par exemple, pour $f(x)=\ln x$ sur $]0\,;\,+\infty[$, on a $f''(x)=-\frac{1}{x^2}<0$ mais $f'(x)=\frac{1}{x}>0$, donc $f$ est strictement croissante.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Si $f''>0$ sur $I$, alors $f'$ est strictement croissante sur $I$. » et la proposition C : « Si $f''\le0$ sur $I$, alors $f'$ est décroissante sur $I$. ».`,
  ],
  "tle-derivation-convexite-p3-s0": [
    r`**Étape 1 — Énoncer la définition.**
Soit $f$ définie sur un intervalle $I$. Dire que $f$ est convexe sur $I$ signifie que, pour tous $a,b\in I$ et tout $t\in[0\,;\,1]$,
$$f\big((1-t)a+tb\big)\le(1-t)f(a)+t f(b).$$
Le nombre $(1-t)a+tb$ est l'abscisse d'un point du segment $[a\,;\,b]$, et $(1-t)f(a)+t f(b)$ est l'ordonnée de la corde joignant les points de la courbe d'abscisses $a$ et $b$.

**Étape 2 — Traduire géométriquement.**
L'inégalité dit que la courbe est située en dessous de la corde : la corde est au-dessus de la courbe. C'est exactement le contenu de la proposition B.

**Étape 3 — Écarter les autres propositions.**
La proposition A donne l'inégalité inverse, qui caractérise la concavité. La proposition C, avec une égalité, caractérise les fonctions affines et non toutes les fonctions convexes. La proposition D est une inégalité de sous-additivité sans rapport avec la convexité ; elle est d'ailleurs fausse pour $f(x)=x^2$ avec $a=b=1$, puisque $f(2)=4$ n'est pas inférieur ou égal à $f(1)+f(1)=2$. Seule la proposition B est correcte.

> **Conclusion.** La bonne réponse est la proposition B : « $f((1-t)a+tb)\le(1-t)f(a)+t f(b)$ pour tous $a,b\in I$ et tout $t\in[0\,;\,1]$ ».`,
    r`**Étape 1 — Identifier les points.**
Pour $f(x)=x^2$, on a $f(0)=0$ et $f(2)=4$. Les points de la courbe sont donc $A(0\,;\,0)$ et $B(2\,;\,4)$. La corde $[AB]$ est le segment joignant ces deux points ; son ordonnée au point d'abscisse $x=(1-t)\times0+t\times2$ vaut $(1-t)f(0)+t f(2)$.

**Étape 2 — Déterminer le paramètre $t$.**
L'abscisse considérée est $x=1$. On résout
$$(1-t)\times0+t\times2=1\iff 2t=1\iff t=\frac{1}{2}.$$

**Étape 3 — Calculer l'ordonnée de la corde.**
On remplace $t$ par $\frac{1}{2}$ :
$$(1-t)f(0)+t f(2)=\frac{1}{2}\times0+\frac{1}{2}\times4=2.$$
On vérifie la cohérence : $f$ est convexe, et $f(1)=1\le2$ : la courbe est bien en dessous de la corde au point d'abscisse $1$.

> **Conclusion.** On obtient $\boxed{2}$.`,
    r`**Étape 1 — Rappeler la définition de la convexité.**
$f$ est convexe sur l'intervalle $I$ si, pour tous $a,b\in I$ et tout $t\in[0\,;\,1]$,
$$f\big((1-t)a+tb\big)\le(1-t)f(a)+t f(b).$$

**Étape 2 — Interpréter le membre de droite.**
Le point de la corde joignant les points de la courbe d'abscisses $a$ et $b$ qui a pour abscisse $(1-t)a+tb$ a pour ordonnée $(1-t)f(a)+t f(b)$. L'inégalité de la définition dit donc que l'ordonnée de la courbe, $f((1-t)a+tb)$, est inférieure ou égale à celle de la corde.

**Étape 3 — Conclure.**
Pour toute corde et tout point d'abscisse situé entre ses extrémités, la courbe est en dessous de la corde. L'affirmation est donc vraie ; on peut l'illustrer avec $f(x)=x^2$ sur $[0\,;\,2]$ : en $x=1$, la corde est à l'ordonnée $2$ tandis que $f(1)=1$.

> **Conclusion.** La réponse est « vrai ».`,
    r`**Étape 1 — Identifier les points.**
Pour $f(x)=x^2$, on a $f(1)=1$ et $f(3)=9$. Notons $A(1\,;\,1)$ et $B(3\,;\,9)$. Un point de la corde $[AB]$ d'abscisse $x=(1-t)\times1+t\times3$ a pour ordonnée $(1-t)f(1)+t f(3)$.

**Étape 2 — Déterminer $t$.**
Pour $x=2$, il faut
$$(1-t)\times1+t\times3=2\iff 1+2t=2\iff 2t=1\iff t=\frac{1}{2}.$$

**Étape 3 — Calculer l'ordonnée.**
On obtient
$$(1-t)f(1)+t f(3)=\frac{1}{2}\times1+\frac{1}{2}\times9=\frac{10}{2}=5.$$
La corde passe donc par le point de coordonnées $(2\,;\,5)$. On vérifie que $f(2)=4\le5$, ce qui est cohérent avec la convexité de $x\mapsto x^2$.

> **Conclusion.** On obtient $\boxed{5}$.`,
    r`**Étape 1 — Utiliser le critère de la dérivée seconde.**
Une fonction deux fois dérivable sur $\mathbb{R}$ est convexe sur $\mathbb{R}$ lorsque sa dérivée seconde est positive ou nulle sur $\mathbb{R}$. Pour la proposition C, $f(x)=x^2+3x+1$ donne $f'(x)=2x+3$ puis $f''(x)=2>0$ pour tout réel $x$ : cette fonction est strictement convexe sur $\mathbb{R}$.

**Étape 2 — Écarter les propositions A et D.**
Pour la proposition A, $f(x)=-x^2+1$ donne $f'(x)=-2x$ et $f''(x)=-2<0$ : la fonction est strictement concave sur $\mathbb{R}$, donc pas convexe. Pour la proposition D, $f(x)=\ln(x^2+1)$ donne $f'(x)=\frac{2x}{x^2+1}$ puis $f''(x)=\frac{2(1-x^2)}{(x^2+1)^2}$, qui change de signe en $x=-1$ et en $x=1$ : la fonction n'est ni convexe ni concave sur $\mathbb{R}$.

**Étape 3 — Écarter la proposition B.**
Pour la proposition B, $f(x)=x^3-3x^2+3x-1=(x-1)^3$. On a $f'(x)=3(x-1)^2$ puis $f''(x)=6(x-1)$, qui est négatif pour $x<1$ et positif pour $x>1$. La fonction est donc concave sur $]-\infty\,;\,1]$ et convexe sur $[1\,;\,+\infty[$, mais pas convexe sur $\mathbb{R}$ tout entier. Seule la proposition C convient.

> **Conclusion.** La bonne réponse est la proposition C : « $x\mapsto x^2+3x+1$ ».`,
    r`**Étape 1 — Traduire la concavité.**
$f$ est concave sur $I$ si, pour tous $a,b\in I$ et tout $t\in[0\,;\,1]$,
$$f\big((1-t)a+tb\big)\ge(1-t)f(a)+t f(b).$$
En multipliant les deux membres par $-1$, qui est un nombre strictement négatif, l'inégalité change de sens :
$$-f\big((1-t)a+tb\big)\le(1-t)\big(-f(a)\big)+t\big(-f(b)\big).$$
C'est exactement la définition de la convexité de la fonction $-f$ sur $I$.

**Étape 2 — Montrer la réciproque.**
Si $-f$ est convexe sur $I$, la même inégalité est vraie pour $-f$ ; en multipliant par $-1$, on retrouve l'inégalité de concavité pour $f$. Les deux propriétés sont donc équivalentes.

**Étape 3 — Écarter les autres propositions.**
La proposition B est fausse en général : $x\mapsto x^2$ est convexe mais pas concave sur $\mathbb{R}$. La proposition C est fausse : $-f$ concave équivaudrait à $f$ convexe, et le signe de $-f$ n'intervient pas. La proposition D est fausse : le sens de variation n'a aucun rôle, par exemple $x\mapsto x^2$ est convexe sans être décroissante. Seule la proposition A est correcte.

> **Conclusion.** La bonne réponse est la proposition A : « $-f$ est convexe sur $I$ ».`,
    r`**Étape 1 — Calculer les images des extrémités.**
Pour $f(x)=-x^2$, on a $f(0)=0$ et $f(4)=-4^2=-16$. Les points de la courbe sont $A(0\,;\,0)$ et $B(4\,;\,-16)$. La corde $[AB]$ relie ces deux points.

**Étape 2 — Déterminer le paramètre $t$.**
Un point de la corde a pour abscisse $x=(1-t)\times0+t\times4=4t$ et pour ordonnée $(1-t)f(0)+t f(4)$. Pour $x=2$, on obtient $4t=2$, donc $t=\frac{1}{2}$.

**Étape 3 — Calculer l'ordonnée de la corde.**
On remplace $t$ par $\frac{1}{2}$ :
$$(1-t)f(0)+t f(4)=\frac{1}{2}\times0+\frac{1}{2}\times(-16)=-8.$$
La corde passe donc par le point $(2\,;\,-8)$. On vérifie la cohérence : $f$ est concave et $f(2)=-4\ge-8$, la courbe est bien au-dessus de la corde.

> **Conclusion.** On obtient $\boxed{-8}$.`,
    r`**Étape 1 — Étudier le cas d'une fonction affine.**
Soit $f(x)=ux+v$ une fonction affine sur un intervalle $I$. Pour tous $a,b\in I$ et tout $t\in[0\,;\,1]$, on a
$$(1-t)f(a)+t f(b)=(1-t)(ua+v)+t(ub+v)=u\big((1-t)a+tb\big)+v=f\big((1-t)a+tb\big).$$
La corde coïncide donc exactement avec la courbe : l'ordonnée de la corde est égale à l'ordonnée de la courbe.

**Étape 2 — Conclure sur la convexité et la concavité.**
L'égalité précédente donne à la fois l'inégalité $f((1-t)a+tb)\le(1-t)f(a)+t f(b)$ et l'inégalité inverse. Une fonction affine est donc à la fois convexe et concave sur $I$, qu'elle soit constante ou non.

**Étape 3 — Écarter l'affirmation.**
Par exemple, pour $f(x)=2x+1$ sur $\mathbb{R}$, on a $f(0)=1$, $f(1)=3$ et $f(0{,}5)=2$, tandis que le milieu de la corde a pour ordonnée $\frac{1+3}{2}=2$. L'égalité est vérifiée, donc $f$ est convexe et concave. L'affirmation « mais pas les deux à la fois » est fausse.

> **Conclusion.** La réponse est « faux ».`,
    r`**Étape 1 — Calculer les images des extrémités.**
Pour $f(x)=|x-3|$, on a $f(0)=|0-3|=3$ et $f(8)=|8-3|=5$. Les points sont donc $A(0\,;\,3)$ et $B(8\,;\,5)$.

**Étape 2 — Calculer l'ordonnée de la corde en $x=4$.**
L'abscisse $x=4$ est le milieu de $[0\,;\,8]$ : on a $x=(1-t)\times0+t\times8$ avec $t=\frac{1}{2}$. L'ordonnée correspondante de la corde $[AB]$ vaut
$$(1-t)f(0)+t f(8)=\frac{1}{2}\times3+\frac{1}{2}\times5=\frac{8}{2}=4.$$

**Étape 3 — Calculer l'écart avec la courbe.**
On a $f(4)=|4-3|=1$. L'écart entre l'ordonnée de la corde et $f(4)$ vaut donc
$$4-1=3.$$
Cet écart est positif, ce qui est cohérent avec la convexité de la fonction valeur absolue : la corde est au-dessus de la courbe.

> **Conclusion.** On obtient $\boxed{3}$.`,
    r`**Étape 1 — Vérifier les propositions A et B.**
Pour $f(x)=-x^2$, on a $f'(x)=-2x$ puis $f''(x)=-2\le0$ pour tout réel $x$. La fonction est donc concave sur $\mathbb{R}$ : la proposition A est vraie. Pour $g(x)=\sqrt{x}$ sur $]0\,;\,+\infty[$, on a $g'(x)=\frac{1}{2\sqrt{x}}$ puis $g''(x)=-\frac{1}{4x\sqrt{x}}<0$. La fonction racine carrée est donc concave sur $]0\,;\,+\infty[$ : la proposition B est vraie.

**Étape 2 — Écarter la proposition C.**
Pour $h(x)=x^2$, on a $h'(x)=2x$ puis $h''(x)=2>0$ sur $\mathbb{R}$. La fonction carré est convexe sur $\mathbb{R}$, pas concave : la proposition C est fausse.

**Étape 3 — Écarter la proposition D.**
Pour $k(x)=x^3$, on a $k'(x)=3x^2$ puis $k''(x)=6x$. Cette dérivée seconde est négative pour $x<0$ et positive pour $x>0$ : $k$ est concave sur $]-\infty\,;\,0]$ et convexe sur $[0\,;\,+\infty[$. Elle n'est pas convexe sur $\mathbb{R}$ tout entier : la proposition D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $x\mapsto -x^2$ est concave sur $\mathbb{R}$. » et la proposition B : « $x\mapsto \sqrt{x}$ est concave sur $]0\,;\,+\infty[$. ».`,
    r`**Étape 1 — Étudier la proposition B.**
Soit $f(x)=x^2-3x+5$. Cette fonction est deux fois dérivable sur $\mathbb{R}$ avec
$$f'(x)=2x-3\qquad\text{et}\qquad f''(x)=2.$$
La dérivée seconde est strictement positive sur $\mathbb{R}$ : la fonction $f$ est donc strictement convexe sur $\mathbb{R}$. C'est la proposition B.

**Étape 2 — Écarter les propositions A et D.**
Pour A, $f(x)=-x^2$ donne $f''(x)=-2<0$ : la fonction est strictement concave, pas convexe. Pour D, $f(x)=-x^2+4x-7$ donne $f'(x)=-2x+4$ puis $f''(x)=-2<0$ : la fonction est également strictement concave sur $\mathbb{R}$.

**Étape 3 — Écarter la proposition C.**
Pour C, $f(x)=2x-1$ est une fonction affine. Sa dérivée seconde est nulle : elle est convexe et concave sur $\mathbb{R}$, mais pas strictement convexe, car la corde joignant deux points de la droite coïncide avec la courbe (l'inégalité est une égalité). Seule la proposition B est correcte.

> **Conclusion.** La bonne réponse est la proposition B : « $x\mapsto x^2-3x+5$ ».`,
    r`**Étape 1 — Calculer les images des extrémités.**
Pour $f(x)=x^2+2x$, on a $f(0)=0$ et $f(4)=4^2+2\times4=16+8=24$. Les points sont $A(0\,;\,0)$ et $B(4\,;\,24)$.

**Étape 2 — Calculer l'ordonnée de la corde en $x=2$.**
L'abscisse $2$ est le milieu de $[0\,;\,4]$ : elle correspond à $t=\frac{1}{2}$. L'ordonnée de la corde $[AB]$ en $x=2$ est
$$(1-t)f(0)+t f(4)=\frac{1}{2}\times0+\frac{1}{2}\times24=12.$$

**Étape 3 — Calculer l'écart avec la courbe.**
On a $f(2)=2^2+2\times2=4+4=8$. L'écart entre la corde et la courbe en $x=2$ vaut donc
$$12-8=4.$$
L'écart est positif, ce qui est cohérent avec la stricte convexité de $f$ : ici $f''(x)=2>0$, donc la corde est strictement au-dessus de la courbe entre les extrémités.

> **Conclusion.** On obtient $\boxed{4}$.`,
    r`**Étape 1 — Montrer la convexité par l'inégalité triangulaire.**
Soit $f(x)=|x-1|$ sur $\mathbb{R}$. Pour tous $a,b\in\mathbb{R}$ et tout $t\in[0\,;\,1]$,
$$f\big((1-t)a+tb\big)=|(1-t)(a-1)+t(b-1)|\le(1-t)|a-1|+t|b-1|,$$
car $1-t\ge0$ et $t\ge0$. On a donc bien $f((1-t)a+tb)\le(1-t)f(a)+t f(b)$ : la fonction $f$ est convexe sur $\mathbb{R}$. Géométriquement, sa courbe en forme de « V » est sous toutes ses cordes.

**Étape 2 — Montrer qu'elle n'est pas dérivable en $1$.**
Le taux d'accroissement en $1$ vaut $\frac{f(1+h)-f(1)}{h}=\frac{|h|}{h}$. Pour $h>0$, il vaut $1$ ; pour $h<0$, il vaut $-1$. Les limites à gauche et à droite sont différentes, donc $f$ n'est pas dérivable en $1$.

**Étape 3 — Conclure.**
La fonction réunit bien les deux propriétés : elle est convexe sur $\mathbb{R}$ et non dérivable en $1$. La convexité n'exige donc pas que la fonction soit dérivable. L'affirmation est vraie.

> **Conclusion.** La réponse est « vrai ».`,
    r`**Étape 1 — Calculer les images des extrémités.**
Soit $f(x)=\frac{1}{x}$ sur $]0\,;\,+\infty[$. On a $f(1)=1$ et $f(2)=\frac{1}{2}$. Les points de la courbe sont $A(1\,;\,1)$ et $B\left(2\,;\,\frac{1}{2}\right)$.

**Étape 2 — Déterminer $t$ pour l'abscisse $1{,}5$.**
Un point de la corde $[AB]$ a pour abscisse $x=(1-t)\times1+t\times2=1+t$. Pour $x=1{,}5=\frac{3}{2}$, on obtient $t=\frac{1}{2}$ : le point est le milieu de la corde.

**Étape 3 — Calculer l'ordonnée.**
On remplace $t$ par $\frac{1}{2}$ :
$$(1-t)f(1)+t f(2)=\frac{1}{2}\times1+\frac{1}{2}\times\frac{1}{2}=\frac{1}{2}+\frac{1}{4}=\frac{3}{4}=0{,}75.$$
On vérifie la cohérence : $f(1{,}5)=\frac{2}{3}\approx0{,}667\le0{,}75$, ce qui est conforme à la convexité de $x\mapsto\frac{1}{x}$ sur $]0\,;\,+\infty[$.

> **Conclusion.** On obtient $\boxed{0{,}75}$.`,
    r`**Étape 1 — Vérifier les propositions A et B.**
La proposition A est la traduction géométrique de la définition : pour tous $a,b\in I$ et tout $t\in[0\,;\,1]$, $f((1-t)a+tb)\le(1-t)f(a)+t f(b)$, donc la courbe est sous la corde, autrement dit la corde est au-dessus de la courbe. Elle est vraie. La proposition B est fausse : la fonction $x\mapsto|x-1|$ est convexe sur $\mathbb{R}$ (inégalité triangulaire) mais n'est pas dérivable en $1$, car son taux d'accroissement en $1$ vaut $1$ à droite et $-1$ à gauche.

**Étape 2 — Vérifier les propositions C et D.**
Pour la proposition C, si $f$ est concave sur $I$, alors $f((1-t)a+tb)\ge(1-t)f(a)+t f(b)$ ; en multipliant par $-1$, l'inégalité s'inverse et donne la convexité de $-f$. Elle est vraie. Pour la proposition D, si $f(x)=ux+v$, alors $f((1-t)a+tb)=(1-t)f(a)+t f(b)$ : l'égalité vérifie à la fois l'inégalité de convexité et celle de concavité. Une fonction affine est donc les deux à la fois : la proposition D est vraie.

**Étape 3 — Rassembler les réponses.**
Les propositions vraies sont A, C et D ; seule la proposition B est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Si $f$ est convexe sur $I$, alors la corde joignant deux points de la courbe est au-dessus de la courbe. », la proposition C : « Si $f$ est concave sur $I$, alors $-f$ est convexe sur $I$. » et la proposition D : « Une fonction affine est à la fois convexe et concave sur $I$. ».`,
    r`**Étape 1 — Appliquer la définition de la convexité.**
$f$ est convexe sur $\mathbb{R}$. Prenons $a=0$, $b=2$ et $t=\frac{1}{2}$. Alors $(1-t)a+tb=\frac{1}{2}\times0+\frac{1}{2}\times2=1$, et la définition donne
$$f(1)\le\frac{1}{2}f(0)+\frac{1}{2}f(2)=\frac{1}{2}\times1+\frac{1}{2}\times5=3.$$

**Étape 2 — Interpréter géométriquement.**
Le point de la corde joignant les points d'abscisses $0$ et $2$ qui a pour abscisse $1$ est le milieu de cette corde ; son ordonnée est $\frac{f(0)+f(2)}{2}=3$. La convexité dit que la courbe est en dessous de la corde : le point de la courbe d'abscisse $1$ est donc sous ce milieu, d'où $f(1)\le3$.

**Étape 3 — Écarter les autres propositions.**
L'inégalité $f(1)\ge3$ est fausse en général : pour $f(x)=x^2+1$, on a $f(0)=1$, $f(2)=5$ et $f(1)=2<3$. L'égalité $f(1)=3$ n'est pas forcée : elle n'a lieu que si la fonction est affine entre $0$ et $2$, comme $f(x)=2x+1$. Enfin, la proposition D est fausse car la convexité impose justement une contrainte sur $f(1)$. Seule la proposition A est correcte.

> **Conclusion.** La bonne réponse est la proposition A : « $f(1)\le 3$ ».`,
    r`**Étape 1 — Identifier le paramètre $t$.**
$f$ est convexe sur $\mathbb{R}$, avec $f(0)=2$ et $f(4)=10$. Pour écrire $1$ sous la forme $(1-t)\times0+t\times4$, on résout $4t=1$, d'où $t=\frac{1}{4}$ et $1-t=\frac{3}{4}$.

**Étape 2 — Appliquer l'inégalité de convexité.**
Avec $a=0$, $b=4$ et $t=\frac{1}{4}$, la définition donne
$$f(1)=f\left(\frac{3}{4}\times0+\frac{1}{4}\times4\right)\le\frac{3}{4}f(0)+\frac{1}{4}f(4)=\frac{3}{4}\times2+\frac{1}{4}\times10.$$
On calcule : $\frac{3}{4}\times2=\frac{3}{2}=1{,}5$ et $\frac{1}{4}\times10=\frac{5}{2}=2{,}5$, donc
$$f(1)\le1{,}5+2{,}5=4.$$

**Étape 3 — Vérifier que la majoration est la meilleure possible.**
La fonction affine $g(x)=2x+2$ vérifie $g(0)=2$, $g(4)=10$ et $g(1)=4$ ; elle est convexe sur $\mathbb{R}$ et atteint l'égalité. La meilleure majoration que la convexité permet d'affirmer est donc $f(1)\le4$.

> **Conclusion.** On obtient $\boxed{4}$.`,
    r`**Étape 1 — Chercher un contre-exemple.**
La convexité ne dit rien du sens de variation : elle décrit la position de la courbe par rapport à ses cordes. Prenons $f(x)=x^2$ sur l'intervalle $I=\mathbb{R}$. Cette fonction est convexe sur $\mathbb{R}$ car $f''(x)=2>0$ pour tout $x$.

**Étape 2 — Montrer que $f$ n'est pas croissante sur $I$.**
On a $f(-1)=1$ et $f(0)=0$. Comme $-1<0$ mais $f(-1)>f(0)$, la fonction $f$ n'est pas croissante sur $\mathbb{R}$ : elle est décroissante sur $]-\infty\,;\,0]$ et croissante sur $[0\,;\,+\infty[$.

**Étape 3 — Conclure.**
Une fonction convexe peut être décroissante, croissante, ou changer de sens de variation. L'affirmation « toute fonction convexe est croissante » est donc fausse.

> **Conclusion.** La réponse est « faux ».`,
    r`**Étape 1 — Écrire $1$ comme combinaison de $0$ et $3$.**
$f$ est concave sur $\mathbb{R}$, avec $f(0)=7$ et $f(3)=1$. On cherche $t\in[0\,;\,1]$ tel que $(1-t)\times0+t\times3=1$, c'est-à-dire $3t=1$, donc $t=\frac{1}{3}$ et $1-t=\frac{2}{3}$.

**Étape 2 — Appliquer l'inégalité de concavité.**
Pour une fonction concave, l'ordonnée de la courbe est supérieure ou égale à celle de la corde :
$$f(1)=f\left(\frac{2}{3}\times0+\frac{1}{3}\times3\right)\ge\frac{2}{3}f(0)+\frac{1}{3}f(3)=\frac{2}{3}\times7+\frac{1}{3}\times1=\frac{14}{3}+\frac{1}{3}=5.$$
Ainsi $f(1)\ge5$.

**Étape 3 — Vérifier que la minoration est optimale.**
La fonction affine $g(x)=7-2x$ vérifie $g(0)=7$, $g(3)=1$ et $g(1)=5$ ; elle est concave sur $\mathbb{R}$ et atteint l'égalité. La meilleure minoration garantie par la concavité est donc $f(1)\ge5$, de valeur $5$.

> **Conclusion.** On obtient $\boxed{5}$.`,
    r`**Étape 1 — Écarter la proposition A.**
Une fonction convexe sur un intervalle n'est pas nécessairement dérivable sur cet intervalle. Par exemple $f(x)=|x-1|$ est convexe sur $\mathbb{R}$ (inégalité triangulaire) mais n'est pas dérivable en $1$ : son taux d'accroissement en $1$ vaut $1$ pour $h>0$ et $-1$ pour $h<0$. La proposition A est fausse.

**Étape 2 — Vérifier les propositions B et C.**
La proposition B est la reformulation géométrique de la définition de la convexité : $f((1-t)a+tb)\le(1-t)f(a)+t f(b)$ pour tout point d'abscisse $(1-t)a+tb\in[a\,;\,b]$. Elle est vraie. Pour la proposition C, si $f$ et $g$ sont convexes sur $I$, alors pour tous $a,b\in I$ et tout $t\in[0\,;\,1]$,
$$(f+g)\big((1-t)a+tb\big)\le(1-t)\big(f(a)+g(a)\big)+t\big(f(b)+g(b)\big)=(1-t)(f+g)(a)+t(f+g)(b).$$
Donc $f+g$ est convexe sur $I$ : la proposition C est vraie.

**Étape 3 — Écarter la proposition D.**
Une fonction convexe n'est pas nécessairement positive. Par exemple $f(x)=x^2-100$ est convexe sur $\mathbb{R}$ puisque $f''(x)=2>0$, mais $f(0)=-100<0$. La proposition D est fausse. Les seules propositions vraies sont donc B et C.

> **Conclusion.** Les bonnes réponses sont la proposition B : « Si $f$ est convexe sur $I$, alors la courbe de $f$ est située sous l'une quelconque de ses cordes. » et la proposition C : « Si $f$ et $g$ sont convexes sur $I$, alors $f+g$ est convexe sur $I$. ».`,
  ],
  "tle-derivation-convexite-p3-s1": [
    r`**Étape 1 — Énoncer le théorème.**
Soit $f$ deux fois dérivable sur un intervalle $I$. Alors :
$$f\text{ est convexe sur }I\iff f''\ge0\text{ sur }I,$$
et $f$ est concave sur $I$ si et seulement si $f''\le0$ sur $I$.

**Étape 2 — Justifier le sens direct.**
Si $f$ est convexe sur $I$, les taux d'accroissement de $f$ sont croissants ; en faisant tendre le pas vers $0$, on obtient que $f'$ est croissante sur $I$. Comme $f'$ est dérivable et croissante, sa dérivée $f''$ est positive ou nulle sur $I$.

**Étape 3 — Justifier la réciproque et écarter les autres propositions.**
Si $f''\ge0$ sur $I$, alors $f'$ est croissante. Pour $a<b$ dans $I$ et $t\in[0\,;\,1]$, la fonction $g(t)=f((1-t)a+tb)-(1-t)f(a)-t f(b)$ vérifie $g(0)=g(1)=0$ et $g''(t)=(b-a)^2f''((1-t)a+tb)\ge0$, donc $g\le0$, ce qui est l'inégalité de convexité. La proposition A correspond à la concavité. La proposition C est trop forte : $x\mapsto x^4$ est strictement convexe avec $f''(0)=0$. La proposition D concerne le signe de $f'$, qui règle les variations de $f$ et non sa convexité. Seule la proposition B est correcte.

> **Conclusion.** La bonne réponse est la proposition B : « $f''\ge0$ sur $I$ ».`,
    r`**Étape 1 — Calculer la dérivée première.**
Soit $f(x)=3x^2-2x+5$. La fonction $f$ est un polynôme dérivable sur $\mathbb{R}$ et
$$f'(x)=3\times2x-2=6x-2.$$

**Étape 2 — Calculer la dérivée seconde.**
La fonction $f'(x)=6x-2$ est affine, donc dérivable sur $\mathbb{R}$, et
$$f''(x)=6\qquad\text{pour tout }x\in\mathbb{R}.$$

**Étape 3 — Interpréter le résultat.**
La dérivée seconde est la fonction constante égale à $6$. Elle ne dépend pas de $x$. Comme $6>0$, la fonction $f$ est strictement convexe sur $\mathbb{R}$ : sa courbe, une parabole tournée vers le haut, est située en dessous de toutes ses cordes.

> **Conclusion.** On obtient $\boxed{6}$.`,
    r`**Étape 1 — Rappeler la caractérisation par la dérivée seconde.**
Soit $f$ deux fois dérivable sur un intervalle $I$. Le théorème affirme que $f$ est concave sur $I$ si et seulement si $f''\le0$ sur $I$. Ici, l'hypothèse est précisément $f''\le0$ sur $I$.

**Étape 2 — Vérifier l'hypothèse de dérivabilité.**
On suppose que $f$ est deux fois dérivable, donc $f'$ est dérivable sur $I$ et $f''$ est définie sur tout $I$. Le théorème s'applique sans restriction supplémentaire : le signe de $f''$ est négatif ou nul sur tout l'intervalle $I$.

**Étape 3 — Conclure.**
La condition $f''\le0$ sur $I$ est exactement la caractérisation de la concavité. L'implication est donc vraie. On peut aussi le voir en remarquant que $(-f)''=-f''\ge0$, donc $-f$ est convexe, ce qui signifie que $f$ est concave.

> **Conclusion.** La réponse est « vrai ».`,
    r`**Étape 1 — Calculer la dérivée seconde.**
Soit $f(x)=x^3-3x$. On a
$$f'(x)=3x^2-3,$$
puis
$$f''(x)=6x.$$

**Étape 2 — Étudier le signe de $f''$.**
La fonction $f''(x)=6x$ est négative pour $x<0$, nulle en $0$ et positive pour $x>0$. D'après le théorème de caractérisation, $f$ est donc concave sur $]-\infty\,;\,0]$ et convexe sur $[0\,;\,+\infty[$.

**Étape 3 — Donner la borne inférieure.**
L'intervalle de convexité est $[0\,;\,+\infty[$ : sa borne inférieure est $0$. On remarque que la convexité change en $0$, où $f''$ change de signe.

> **Conclusion.** On obtient $\boxed{0}$.`,
    r`**Étape 1 — Calculer les deux premières dérivées.**
Soit $f(x)=x^3$. On a
$$f'(x)=3x^2,\qquad f''(x)=6x.$$

**Étape 2 — Étudier le signe de $f''$.**
La dérivée seconde $f''(x)=6x$ est négative pour $x<0$ et positive pour $x>0$ ; elle s'annule en $0$. D'après la caractérisation par la dérivée seconde, $f$ est concave sur $]-\infty\,;\,0]$ et convexe sur $[0\,;\,+\infty[$. La convexité change donc en $0$.

**Étape 3 — Écarter les autres propositions.**
La proposition A est fausse : $f''(-1)=-6<0$, donc $f$ n'est pas convexe sur $\mathbb{R}$ tout entier. La proposition B est fausse puisqu'une fonction convexe sur $\mathbb{R}$ et concave sur $\mathbb{R}$ serait affine. La proposition D inverse les rôles de la concavité et de la convexité : elle est fausse. Seule la proposition C est correcte.

> **Conclusion.** La bonne réponse est la proposition C : « concave sur $]-\infty\,;\,0]$ et convexe sur $[0\,;\,+\infty[$ ».`,
    r`**Étape 1 — Énoncer le théorème de stricte convexité.**
Soit $f$ deux fois dérivable sur un intervalle $I$. Si $f''>0$ sur $I$ sauf éventuellement en des points isolés, alors $f$ est strictement convexe sur $I$. On peut le voir avec $g(t)=f((1-t)a+tb)-(1-t)f(a)-t f(b)$ : on a $g''(t)=(b-a)^2f''((1-t)a+tb)\ge0$ et $g''$ n'est pas identiquement nulle, donc $g'$ est strictement croissante et $g(t)<0$ pour $t\in]0\,;\,1[$.

**Étape 2 — Identifier la bonne proposition.**
L'hypothèse de la proposition B est exactement celle du théorème : $f''>0$ sur $I$ sauf éventuellement en des points isolés. On en déduit que $f$ est strictement convexe sur $I$, ce qui est la proposition B.

**Étape 3 — Écarter les autres propositions.**
La proposition A est fausse : le théorème donne la stricte convexité, pas seulement la convexité. La proposition C est fausse : $f''>0$ sur $I$ n'a rien à voir avec la concavité, qui correspondrait à $f''\le0$. La proposition D est fausse : $f''>0$ sur $I$ exclut que $f$ soit affine sur $I$, car une fonction affine a une dérivée seconde nulle. Seule la proposition B est correcte.

> **Conclusion.** La bonne réponse est la proposition B : « $f$ est strictement convexe sur $I$ ».`,
    r`**Étape 1 — Calculer les deux premières dérivées.**
Soit $f(x)=x^3-6x^2+5x+1$. On obtient
$$f'(x)=3x^2-12x+5,$$
puis
$$f''(x)=6x-12=6(x-2).$$

**Étape 2 — Résoudre $f''\le0$.**
La fonction $f$ est concave là où $f''\le0$ :
$$6(x-2)\le0\iff x-2\le0\iff x\le2.$$
Donc $f''$ est négative sur $]-\infty\,;\,2[$, nulle en $2$ et positive sur $]2\,;\,+\infty[$. La fonction $f$ est concave sur $]-\infty\,;\,2]$ et convexe sur $[2\,;\,+\infty[$.

**Étape 3 — Donner la borne supérieure.**
L'intervalle de concavité est $]-\infty\,;\,2]$ : sa borne supérieure est $2$. Le point d'abscisse $2$ est l'endroit où la courbe change de concavité.

> **Conclusion.** On obtient $\boxed{2}$.`,
    r`**Étape 1 — Calculer les dérivées successives.**
Soit $f(x)=x^4$. On a
$$f'(x)=4x^3,\qquad f''(x)=12x^2.$$

**Étape 2 — Étudier le signe de $f''$.**
Pour tout réel $x$, $x^2\ge0$, donc $f''(x)=12x^2\ge0$ sur $\mathbb{R}$. De plus $f''(x)=0$ seulement pour $x=0$ : la dérivée seconde s'annule en un unique point, qui est un point isolé de $\mathbb{R}$.

**Étape 3 — Appliquer le théorème de stricte convexité.**
La dérivée seconde est strictement positive sur $\mathbb{R}$ sauf en $0$. Le théorème de caractérisation assure alors que $f$ est strictement convexe sur $\mathbb{R}$. On a bien $f''(0)=0$ sans que la stricte convexité soit remise en cause : l'affirmation est vraie.

> **Conclusion.** La réponse est « vrai ».`,
    r`**Étape 1 — Calculer la dérivée seconde.**
Soit $f(x)=x^3-3x^2$. En dérivant deux fois :
$$f'(x)=3x^2-6x,\qquad f''(x)=6x-6=6(x-1).$$

**Étape 2 — Résoudre $f''\ge0$.**
La fonction $f$ est convexe là où $f''\ge0$ :
$$6(x-1)\ge0\iff x-1\ge0\iff x\ge1.$$
Ainsi $f''$ est négative sur $]-\infty\,;\,1[$ et positive sur $]1\,;\,+\infty[$ : $f$ est concave sur $]-\infty\,;\,1]$ et convexe sur $[1\,;\,+\infty[$.

**Étape 3 — Donner la borne inférieure.**
L'intervalle de convexité est $[1\,;\,+\infty[$ : sa borne inférieure est $1$. La convexité change en $x=1$, où $f''$ s'annule en changeant de signe.

> **Conclusion.** On obtient $\boxed{1}$.`,
    r`**Étape 1 — Vérifier les implications directes.**
La proposition A est le sens réciproque du théorème : si $f''\ge0$ sur l'intervalle $I$, alors $f'$ est croissante sur $I$, ce qui entraîne la convexité de $f$ sur $I$. Elle est vraie. La proposition B est le sens direct : si $f$ est convexe sur $I$, alors $f'$ est croissante et, comme $f'$ est dérivable, $f''\ge0$ sur $I$. Elle est vraie. La proposition C est l'énoncé analogue pour la concavité : si $f''\le0$ sur $I$, alors $f$ est concave sur $I$. Elle est vraie.

**Étape 2 — Écarter la proposition D.**
Pour une fonction concave, la dérivée seconde est négative ou nulle, pas strictement positive. Par exemple, $f(x)=-x^2$ est concave sur $\mathbb{R}$ et $f''(x)=-2<0$ partout. La proposition D est donc fausse.

**Étape 3 — Rassembler les réponses.**
Les trois premières propositions sont les trois énoncés corrects du théorème de caractérisation. Seule la proposition D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Si $f''\ge0$ sur $I$, alors $f$ est convexe sur $I$. », la proposition B : « Si $f$ est convexe sur $I$, alors $f''\ge0$ sur $I$. » et la proposition C : « Si $f''\le0$ sur $I$, alors $f$ est concave sur $I$. ».`,
    r`**Étape 1 — Identifier la condition du théorème.**
Le théorème de stricte convexité énonce que, si $f$ est deux fois dérivable sur $I$ et si $f''>0$ sur $I$ sauf éventuellement en des points isolés, alors $f$ est strictement convexe sur $I$. C'est exactement la condition de la proposition A.

**Étape 2 — Écarter la proposition B.**
La condition de la proposition B n'impose pas la stricte convexité. Par exemple, la fonction affine $f(x)=x$ sur $I=\mathbb{R}$ vérifie $f''(x)=0\ge0$ pour tout $x$, et $f''$ est nulle sur l'intervalle non vide $\mathbb{R}$ tout entier. Or une fonction affine n'est pas strictement convexe : pour $a=0$, $b=1$ et $t=\frac{1}{2}$, on a $f(0{,}5)=\frac{1}{2}=(1-t)f(0)+t f(1)$. La proposition B ne convient donc pas.

**Étape 3 — Écarter les propositions C et D.**
La proposition C, $f''\le0$ sur $I$, donne la concavité (au mieux une stricte concavité si $f''<0$), pas la stricte convexité ; par exemple $f(x)=-x^2$ vérifie $f''=-2\le0$ et est strictement concave. La proposition D, $f'<0$ sur $I$, signifie seulement que $f$ est strictement décroissante : cela ne dit rien sur la convexité, comme le montre $f(x)=-x^2$ sur $]0\,;\,+\infty[$, où $f'(x)=-2x<0$ alors que $f$ est concave. Seule la proposition A convient.

> **Conclusion.** La bonne réponse est la proposition A : « $f''>0$ sur $I$ sauf éventuellement en des points isolés ».`,
    r`**Étape 1 — Calculer les deux premières dérivées.**
Soit $f(x)=x^3+3x^2-9x+1$. On obtient
$$f'(x)=3x^2+6x-9,$$
puis
$$f''(x)=6x+6=6(x+1).$$

**Étape 2 — Résoudre $f''\le0$.**
La fonction $f$ est concave là où $f''\le0$ :
$$6(x+1)\le0\iff x+1\le0\iff x\le-1.$$
Ainsi $f''$ est négative sur $]-\infty\,;\,-1[$, nulle en $-1$ et positive sur $]-1\,;\,+\infty[$. La fonction $f$ est donc concave sur $]-\infty\,;\,-1]$ et convexe sur $[-1\,;\,+\infty[$.

**Étape 3 — Donner la borne supérieure.**
L'intervalle de concavité est $]-\infty\,;\,-1]$ : sa borne supérieure est $-1$.

> **Conclusion.** On obtient $\boxed{-1}$.`,
    r`**Étape 1 — Analyser l'hypothèse.**
On suppose que $f''\ge0$ sur l'intervalle $I$ et que $f''$ s'annule en un point $a$ de $I$. Le théorème affirme que, si $f''>0$ sur $I$ sauf éventuellement en des points isolés, alors $f$ est strictement convexe sur $I$. Une annulation isolée de $f''$ n'empêche donc pas la stricte convexité.

**Étape 2 — Donner un contre-exemple.**
Prenons $f(x)=x^3$ sur $I=[0\,;\,+\infty[$. On a $f'(x)=3x^2$ et $f''(x)=6x$. Pour tout $x\ge0$, $f''(x)\ge0$, et $f''(0)=0$. Pourtant $f''$ est strictement positive sur $]0\,;\,+\infty[$ : l'unique annulation de $f''$ est un point isolé de $I$. Le théorème de stricte convexité s'applique donc et $f$ est strictement convexe sur $[0\,;\,+\infty[$.

**Étape 3 — Conclure.**
La fonction $f$ vérifie les hypothèses de l'énoncé tout en étant strictement convexe sur $I$. L'affirmation « $f$ n'est pas strictement convexe » est donc fausse.

> **Conclusion.** La réponse est « faux ».`,
    r`**Étape 1 — Calculer la dérivée seconde.**
Soit $f(x)=x e^{-x}$. Avec la dérivée d'un produit,
$$f'(x)=1\times e^{-x}+x\times(-e^{-x})=(1-x)e^{-x}.$$
On dérive à nouveau :
$$f''(x)=-e^{-x}+(1-x)(-e^{-x})=(x-2)e^{-x}.$$

**Étape 2 — Étudier le signe de $f''$.**
Pour tout réel $x$, $e^{-x}>0$ : le signe de $f''(x)$ est donc celui de $x-2$. Ainsi,
$$f''(x)\ge0\iff x-2\ge0\iff x\ge2.$$
La fonction $f$ est donc concave sur $]-\infty\,;\,2]$ et convexe sur $[2\,;\,+\infty[$.

**Étape 3 — Donner la borne inférieure.**
L'intervalle de convexité est $[2\,;\,+\infty[$ : sa borne inférieure est $2$. La convexité change en $x=2$, où $f''$ s'annule en changeant de signe.

> **Conclusion.** On obtient $\boxed{2}$.`,
    r`**Étape 1 — Vérifier les propositions A et D.**
La proposition A est le théorème de stricte convexité dans le cas où $f''>0$ partout sur $I$ : elle est vraie. La proposition D est la version renforcée du théorème, avec des annulations isolées de $f''$ : si $f''>0$ sur $I$ sauf en des points isolés, la fonction $g$ de la démonstration vérifie $g''\ge0$ et $g''$ n'est pas identiquement nulle, donc $g(t)<0$ pour $t\in]0\,;\,1[$ et $f$ est strictement convexe sur $I$. Elle est vraie.

**Étape 2 — Écarter la proposition B.**
La condition $f''>0$ en tout point n'est pas nécessaire. Par exemple, $f(x)=x^4$ vérifie $f''(x)=12x^2\ge0$ sur $\mathbb{R}$ et $f''(0)=0$, pourtant $f$ est strictement convexe sur $\mathbb{R}$ : l'annulation isolée de $f''$ en $0$ ne détruit pas la stricte convexité. La proposition B est fausse.

**Étape 3 — Écarter la proposition C.**
Si $f''<0$ sur $I$, alors $f$ est strictement concave sur $I$ et non strictement convexe. Par exemple $f(x)=-x^2$ a $f''(x)=-2<0$ et est strictement concave. La proposition C est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Si $f''>0$ sur $I$, alors $f$ est strictement convexe sur $I$. » et la proposition D : « Si $f''>0$ sur $I$ sauf en des points isolés, alors $f$ est strictement convexe sur $I$. ».`,
    r`**Étape 1 — Calculer la dérivée seconde.**
Soit $f(x)=x^3+m x^2+3x-1$. On dérive deux fois :
$$f'(x)=3x^2+2m x+3,\qquad f''(x)=6x+2m.$$

**Étape 2 — Traduire les hypothèses de convexité.**
Pour que $f$ soit concave sur $]-\infty\,;\,1]$, il faut $f''(x)\le0$ pour tout $x\le1$. Comme $f''$ est croissante, cela équivaut à $f''(1)\le0$, soit $6+2m\le0$. Pour que $f$ soit convexe sur $[1\,;\,+\infty[$, il faut $f''(x)\ge0$ pour tout $x\ge1$, ce qui équivaut à $f''(1)\ge0$, soit $6+2m\ge0$. Les deux conditions imposent $f''(1)=0$, donc
$$6+2m=0\iff 2m=-6\iff m=-3.$$

**Étape 3 — Vérifier et écarter les autres valeurs.**
Pour $m=-3$, $f''(x)=6x-6=6(x-1)$ est négative pour $x<1$ et positive pour $x>1$ : la fonction est bien concave sur $]-\infty\,;\,1]$ et convexe sur $[1\,;\,+\infty[$. Pour $m=3$, $f''(x)=6x+6$ s'annule en $-1$, pas en $1$. Pour $m=0$, $f''(x)=6x$ change de signe en $0$. Pour $m=-6$, $f''(x)=6x-12$ s'annule en $2$. Seule la valeur $-3$ convient, c'est la proposition A.

> **Conclusion.** La bonne réponse est la proposition A : « $-3$ ».`,
    r`**Étape 1 — Calculer la dérivée seconde.**
Soit $f(x)=x^4-2a x^2$. On dérive :
$$f'(x)=4x^3-4a x,$$
puis
$$f''(x)=12x^2-4a.$$

**Étape 2 — Imposer $f''(1)=0$.**
On remplace $x$ par $1$ :
$$f''(1)=12\times1^2-4a=12-4a.$$
La condition $f''(1)=0$ donne donc
$$12-4a=0\iff 4a=12\iff a=3.$$

**Étape 3 — Vérifier.**
Pour $a=3$, on a $f(x)=x^4-6x^2$ et $f''(x)=12x^2-12=12(x^2-1)$, qui s'annule bien en $x=1$ et en $x=-1$. La valeur demandée est donc $a=3$.

> **Conclusion.** On obtient $\boxed{3}$.`,
    r`**Étape 1 — Comprendre l'hypothèse.**
Si $f''$ change de signe en un point $c$ intérieur à $I$, alors $f''$ est négative sur un côté de $c$ et positive sur l'autre : la fonction $f$ est concave d'un côté de $c$ et convexe de l'autre. Elle ne peut donc pas être convexe sur l'intervalle $I$ tout entier, puisque la convexité sur $I$ exigerait $f''\ge0$ sur tout $I$.

**Étape 2 — Donner un contre-exemple.**
Prenons $f(x)=x^3$ sur $I=\mathbb{R}$. On a $f''(x)=6x$, qui change de signe en $c=0$. La fonction $f$ est concave sur $]-\infty\,;\,0]$ et convexe sur $[0\,;\,+\infty[$. En particulier, $f''(-1)=-6<0$, donc $f$ n'est pas convexe sur $\mathbb{R}$ : le théorème de caractérisation l'exclut.

**Étape 3 — Conclure.**
Une fonction dont la dérivée seconde change de signe n'est pas strictement convexe sur tout l'intervalle $I$. L'affirmation est donc fausse.

> **Conclusion.** La réponse est « faux ».`,
    r`**Étape 1 — Calculer la dérivée seconde.**
Soit $f(x)=x^4-24x^2$. On obtient
$$f'(x)=4x^3-48x,$$
puis
$$f''(x)=12x^2-48=12(x^2-4).$$

**Étape 2 — Résoudre $f''\le0$.**
La fonction $f$ est concave là où $f''\le0$ :
$$12(x^2-4)\le0\iff x^2\le4\iff -2\le x\le2.$$
Donc $f''$ est négative sur $]-2\,;\,2[$, nulle en $-2$ et en $2$, et positive à l'extérieur de $[-2\,;\,2]$. La fonction $f$ est concave sur l'intervalle $[-2\,;\,2]$ et convexe sur $]-\infty\,;\,-2]$ et sur $[2\,;\,+\infty[$.

**Étape 3 — Calculer la longueur.**
L'intervalle maximal de concavité est $[-2\,;\,2]$. Sa longueur vaut
$$2-(-2)=4.$$

> **Conclusion.** On obtient $\boxed{4}$.`,
    r`**Étape 1 — Vérifier la proposition A.**
La proposition A est le théorème de stricte convexité avec annulations isolées : si $f''>0$ sur $I$ sauf en des points isolés, alors pour $a<b$ dans $I$ et $t\in[0\,;\,1]$, la fonction $g(t)=f((1-t)a+tb)-(1-t)f(a)-t f(b)$ vérifie $g''(t)=(b-a)^2f''((1-t)a+tb)\ge0$ et $g''$ n'est pas identiquement nulle. Donc $g'$ est strictement croissante et $g(t)<0$ pour $t\in]0\,;\,1[$ : $f$ est strictement convexe. La proposition A est vraie.

**Étape 2 — Écarter la proposition B.**
La stricte convexité n'oblige pas $f''$ à ne jamais s'annuler. Pour $f(x)=x^4$, on a $f''(x)=12x^2$, qui s'annule en $0$, et pourtant $f$ est strictement convexe sur $\mathbb{R}$ (la dérivée seconde est positive sauf en un point isolé). La proposition B est fausse.

**Étape 3 — Vérifier C et écarter D.**
La proposition C est le deuxième énoncé du théorème : si $f''\le0$ sur $I$, alors $f$ est concave sur $I$. Elle est vraie. La proposition D est fausse : pour $f(x)=x^4$, on a $f''(0)=0$ et $f$ est convexe sur $\mathbb{R}$. Une annulation isolée de $f''$ n'empêche pas la convexité.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Si $f''>0$ sur $I$ sauf en des points isolés, alors $f$ est strictement convexe sur $I$. » et la proposition C : « Si $f''\le0$ sur $I$, alors $f$ est concave sur $I$. ».`,
  ],
  "tle-derivation-convexite-p3-s2": [
    r`**Étape 1 — Calculer la dérivée seconde.**
Soit $f(x)=\sqrt{x}$ sur $]0\,;\,+\infty[$. On a
$$f'(x)=\frac{1}{2\sqrt{x}},$$
puis, en écrivant $f'(x)=\frac{1}{2}x^{-1/2}$,
$$f''(x)=\frac{1}{2}\times\left(-\frac{1}{2}\right)x^{-3/2}=-\frac{1}{4x\sqrt{x}}.$$

**Étape 2 — Étudier le signe de $f''$.**
Pour tout $x>0$, on a $4x\sqrt{x}>0$, donc $f''(x)<0$ sur $]0\,;\,+\infty[$. D'après le théorème de caractérisation par la dérivée seconde, la fonction racine carrée est concave sur $]0\,;\,+\infty[$.

**Étape 3 — Écarter les autres propositions.**
La proposition A confond le signe de $f'$, qui est positif, avec la convexité : c'est le signe de $f''$ qui décide. La proposition C est fausse car $\sqrt{x}$ n'est pas définie sur $\mathbb{R}$ et, sur son domaine, elle est concave. La proposition D est fausse pour la même raison. Seule la proposition B est correcte.

> **Conclusion.** La bonne réponse est la proposition B : « concave sur $]0\,;\,+\infty[$ ».`,
    r`**Étape 1 — Calculer les dérivées successives.**
Soit $f(x)=e^x$. La fonction exponentielle est dérivable sur $\mathbb{R}$ et égale à sa propre dérivée :
$$f'(x)=e^x.$$
En dérivant à nouveau,
$$f''(x)=e^x\qquad\text{pour tout }x\in\mathbb{R}.$$

**Étape 2 — Évaluer en $0$.**
On remplace $x$ par $0$ :
$$f''(0)=e^0=1.$$

**Étape 3 — Interpréter le résultat.**
Pour tout réel $x$, $f''(x)=e^x>0$. La dérivée seconde est strictement positive sur $\mathbb{R}$ : la fonction exponentielle est donc strictement convexe sur $\mathbb{R}$, ce qui est cohérent avec la position de sa courbe au-dessus de chacune de ses tangentes.

> **Conclusion.** On obtient $\boxed{1}$.`,
    r`**Étape 1 — Calculer les dérivées successives.**
Soit $f(x)=\ln x$ sur $]0\,;\,+\infty[$. On sait que
$$f'(x)=\frac{1}{x}=x^{-1}.$$
En dérivant une seconde fois,
$$f''(x)=-x^{-2}=-\frac{1}{x^2}.$$

**Étape 2 — Étudier le signe de $f''$.**
Pour tout $x>0$, $x^2>0$, donc $f''(x)=-\frac{1}{x^2}<0$ sur $]0\,;\,+\infty[$. La dérivée seconde est strictement négative sur tout l'intervalle de définition.

**Étape 3 — Conclure.**
D'après le théorème de caractérisation par la dérivée seconde, si $f''\le0$ sur un intervalle, alors $f$ est concave sur cet intervalle. Ici $f''<0$, donc la fonction logarithme népérien est strictement concave sur $]0\,;\,+\infty[$. L'affirmation est vraie.

> **Conclusion.** La réponse est « vrai ».`,
    r`**Étape 1 — Calculer la dérivée première.**
Soit $f(x)=x^3$. La fonction $f$ est dérivable sur $\mathbb{R}$ et
$$f'(x)=3x^2.$$

**Étape 2 — Calculer la dérivée seconde.**
En dérivant $f'(x)=3x^2$, on obtient
$$f''(x)=3\times2x=6x.$$

**Étape 3 — Évaluer en $2$ et interpréter.**
On remplace $x$ par $2$ :
$$f''(2)=6\times2=12.$$
On peut remarquer que $f''(x)=6x$ change de signe en $0$ : la fonction $x\mapsto x^3$ est concave sur $]-\infty\,;\,0]$ et convexe sur $[0\,;\,+\infty[$.

> **Conclusion.** On obtient $\boxed{12}$.`,
    r`**Étape 1 — Calculer les dérivées successives.**
Soit $f(x)=\frac{1}{x}$ sur $\mathbb{R}^*$. On a
$$f'(x)=-\frac{1}{x^2}=-x^{-2},$$
puis
$$f''(x)=-(-2)x^{-3}=\frac{2}{x^3}.$$

**Étape 2 — Étudier le signe de $f''$ sur chaque intervalle.**
Le signe de $f''(x)=\frac{2}{x^3}$ est celui de $x^3$, donc celui de $x$. Pour $x>0$, on a $f''(x)>0$ : $f$ est convexe sur $]0\,;\,+\infty[$. Pour $x<0$, on a $f''(x)<0$ : $f$ est concave sur $]-\infty\,;\,0[$.

**Étape 3 — Écarter les autres propositions.**
La proposition A est fausse car $f''(-1)=-2<0$. La proposition B est fausse car $f''(1)=2>0$. La proposition C inverse les deux intervalles. Seule la proposition D est correcte.

> **Conclusion.** La bonne réponse est la proposition D : « concave sur $]-\infty\,;\,0[$ et convexe sur $]0\,;\,+\infty[$ ».`,
    r`**Étape 1 — Calculer la dérivée seconde.**
Soit $f(x)=\sqrt{x}$ sur $]0\,;\,+\infty[$. On a
$$f'(x)=\frac{1}{2\sqrt{x}},$$
puis
$$f''(x)=-\frac{1}{4x\sqrt{x}}.$$

**Étape 2 — En déduire la concavité.**
Pour tout $x>0$, le dénominateur $4x\sqrt{x}$ est strictement positif, donc $f''(x)<0$ sur $]0\,;\,+\infty[$. D'après le théorème de caractérisation, $f$ est concave sur $]0\,;\,+\infty[$. C'est la proposition A.

**Étape 3 — Écarter les autres propositions.**
La proposition B est fausse pour deux raisons : d'une part $f'$ n'est pas croissante mais décroissante, puisque sa dérivée $f''$ est négative ; d'autre part le signe de $f'$ donne les variations de $f$ (ici $f$ est croissante), pas sa convexité. La proposition C est fausse car $\sqrt{x}$ n'est pas affine. La proposition D est fausse puisque $f$ est bien concave. Seule la proposition A est correcte.

> **Conclusion.** La bonne réponse est la proposition A : « concave ».`,
    r`**Étape 1 — Calculer la dérivée seconde.**
Soit $f(x)=\frac{1}{x}$ sur $\mathbb{R}^*$. On obtient
$$f'(x)=-\frac{1}{x^2},$$
puis
$$f''(x)=\frac{2}{x^3}.$$

**Étape 2 — Évaluer en $1$.**
En remplaçant $x$ par $1$ :
$$f''(1)=\frac{2}{1^3}=2.$$

**Étape 3 — Interpréter le signe.**
On a $f''(1)=2>0$. Sur l'intervalle $]0\,;\,+\infty[$, $x^3$ est positif, donc $f''(x)=\frac{2}{x^3}>0$ : la fonction $x\mapsto\frac{1}{x}$ est convexe sur $]0\,;\,+\infty[$, ce qui est cohérent avec le résultat trouvé en $1$.

> **Conclusion.** On obtient $\boxed{2}$.`,
    r`**Étape 1 — Calculer la dérivée seconde de $x\mapsto x^3$.**
Soit $f(x)=x^3$. On a $f'(x)=3x^2$ puis
$$f''(x)=6x.$$

**Étape 2 — Étudier le signe de $f''$ sur $\mathbb{R}$.**
La fonction $f''(x)=6x$ est négative pour $x<0$ et positive pour $x>0$ : elle change de signe en $0$. D'après le théorème de caractérisation, $f$ est concave sur $]-\infty\,;\,0]$ et convexe sur $[0\,;\,+\infty[$. Elle n'est donc pas convexe sur $\mathbb{R}$ tout entier.

**Étape 3 — Donner un argument direct.**
Par exemple, $f''(-1)=-6<0$. Si $f$ était convexe sur $\mathbb{R}$, sa dérivée seconde serait positive ou nulle sur tout $\mathbb{R}$, ce qui est contredit par $f''(-1)<0$. L'affirmation est donc fausse.

> **Conclusion.** La réponse est « faux ».`,
    r`**Étape 1 — Calculer la dérivée seconde.**
Soit $f(x)=\frac{1}{x}$ sur $\mathbb{R}^*$. On a
$$f'(x)=-\frac{1}{x^2},$$
puis
$$f''(x)=\frac{2}{x^3}.$$

**Étape 2 — Évaluer en $-1$.**
On remplace $x$ par $-1$ :
$$f''(-1)=\frac{2}{(-1)^3}=\frac{2}{-1}=-2.$$

**Étape 3 — Interpréter le signe.**
On a $f''(-1)=-2<0$. Sur l'intervalle $]-\infty\,;\,0[$, $x^3$ est négatif, donc $f''(x)=\frac{2}{x^3}<0$ : la fonction $x\mapsto\frac{1}{x}$ est concave sur $]-\infty\,;\,0[$, ce qui est cohérent avec le résultat en $-1$.

> **Conclusion.** On obtient $\boxed{-2}$.`,
    r`**Étape 1 — Vérifier les propositions A et B.**
Pour $f(x)=x^2$, on a $f'(x)=2x$ puis $f''(x)=2>0$ sur $\mathbb{R}$ : la fonction carré est convexe sur $\mathbb{R}$. La proposition A est vraie. Pour $g(x)=e^x$, on a $g'(x)=e^x$ puis $g''(x)=e^x>0$ pour tout réel $x$ : la fonction exponentielle est convexe sur $\mathbb{R}$. La proposition B est vraie.

**Étape 2 — Écarter la proposition C.**
Pour $h(x)=\ln x$ sur $]0\,;\,+\infty[$, on a $h'(x)=\frac{1}{x}$ puis $h''(x)=-\frac{1}{x^2}<0$. La fonction logarithme népérien est donc concave sur $]0\,;\,+\infty[$, pas convexe. La proposition C est fausse.

**Étape 3 — Vérifier la proposition D.**
Pour $k(x)=\sqrt{x}$ sur $]0\,;\,+\infty[$, on a $k'(x)=\frac{1}{2\sqrt{x}}$ puis $k''(x)=-\frac{1}{4x\sqrt{x}}<0$. La fonction racine carrée est donc concave sur $]0\,;\,+\infty[$. La proposition D est vraie.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $x\mapsto x^2$ est convexe sur $\mathbb{R}$. », la proposition B : « $x\mapsto e^x$ est convexe sur $\mathbb{R}$. » et la proposition D : « $x\mapsto \sqrt{x}$ est concave sur $]0\,;\,+\infty[$. ».`,
    r`**Étape 1 — Calculer la dérivée seconde.**
Soit $f(x)=\frac{1}{x}$ sur $]0\,;\,+\infty[$. On obtient
$$f'(x)=-\frac{1}{x^2},\qquad f''(x)=\frac{2}{x^3}.$$

**Étape 2 — Étudier le signe sur $]0\,;\,+\infty[$.**
Pour tout $x>0$, on a $x^3>0$, donc $f''(x)=\frac{2}{x^3}>0$. La dérivée seconde est strictement positive sur tout l'intervalle $]0\,;\,+\infty[$.

**Étape 3 — Conclure et écarter les autres propositions.**
D'après le théorème de caractérisation, $f$ est convexe sur $]0\,;\,+\infty[$ : c'est la proposition B. La proposition A est fausse car $f''$ est positive, pas négative. La proposition C est fausse car $x\mapsto\frac{1}{x}$ n'est pas affine. La proposition D est fausse car $f''$ ne change pas de signe sur $]0\,;\,+\infty[$ : elle y est partout strictement positive, seule la valeur $x=0$, exclue du domaine, est un point de changement de signe.

> **Conclusion.** La bonne réponse est la proposition B : « convexe sur $]0\,;\,+\infty[$ ».`,
    r`**Étape 1 — Calculer la dérivée seconde.**
Soit $f(x)=\sqrt{x}$ sur $]0\,;\,+\infty[$. On a
$$f'(x)=\frac{1}{2\sqrt{x}}=\frac{1}{2}x^{-1/2}.$$
En dérivant à nouveau :
$$f''(x)=\frac{1}{2}\times\left(-\frac{1}{2}\right)x^{-3/2}=-\frac{1}{4x\sqrt{x}}.$$

**Étape 2 — Évaluer en $1$.**
On remplace $x$ par $1$ :
$$f''(1)=-\frac{1}{4\times1\times\sqrt{1}}=-\frac{1}{4}=-0{,}25.$$

**Étape 3 — Interpréter.**
On a $f''(1)=-0{,}25<0$. Plus généralement, $f''(x)=-\frac{1}{4x\sqrt{x}}<0$ pour tout $x>0$ : la fonction racine carrée est concave sur $]0\,;\,+\infty[$, ce qui est cohérent avec la valeur négative obtenue en $1$.

> **Conclusion.** On obtient $\boxed{-0{,}25}$.`,
    r`**Étape 1 — Calculer la dérivée seconde.**
Soit $f(x)=\frac{1}{x}$ sur $]0\,;\,+\infty[$. On a
$$f'(x)=-\frac{1}{x^2},$$
puis, en dérivant $f'(x)=-x^{-2}$,
$$f''(x)=-(-2)x^{-3}=\frac{2}{x^3}.$$

**Étape 2 — Étudier le signe de $f''$.**
Pour tout $x\in]0\,;\,+\infty[$, on a $x>0$, donc $x^3>0$ et $f''(x)=\frac{2}{x^3}>0$. La dérivée seconde est strictement positive sur tout l'intervalle $]0\,;\,+\infty[$.

**Étape 3 — Conclure.**
D'après le théorème de caractérisation par la dérivée seconde, si $f''\ge0$ sur un intervalle, alors $f$ est convexe sur cet intervalle. Ici $f''>0$ sur $]0\,;\,+\infty[$, donc la fonction $x\mapsto\frac{1}{x}$ est convexe sur $]0\,;\,+\infty[$. L'affirmation est vraie. On rappelle que sur $]-\infty\,;\,0[$, en revanche, $x^3<0$ et $f$ est concave.

> **Conclusion.** La réponse est « vrai ».`,
    r`**Étape 1 — Calculer la dérivée seconde.**
Soit $f(x)=\frac{1}{x}$ sur $\mathbb{R}^*$. On obtient
$$f'(x)=-\frac{1}{x^2},$$
puis
$$f''(x)=\frac{2}{x^3}.$$

**Étape 2 — Évaluer en $-\frac{1}{2}$.**
On remplace $x$ par $-\frac{1}{2}$ :
$$f''\left(-\frac{1}{2}\right)=\frac{2}{\left(-\frac{1}{2}\right)^3}=\frac{2}{-\frac{1}{8}}=2\times(-8)=-16.$$

**Étape 3 — Interpréter le signe.**
On a $f''\left(-\frac{1}{2}\right)=-16<0$. Plus généralement, pour $x<0$, $x^3<0$ donc $f''(x)<0$ : la fonction $x\mapsto\frac{1}{x}$ est concave sur $]-\infty\,;\,0[$, ce qui est cohérent avec la valeur négative obtenue.

> **Conclusion.** On obtient $\boxed{-16}$.`,
    r`**Étape 1 — Vérifier les propositions A et B.**
Pour $f(x)=\frac{1}{x}$, on a $f''(x)=\frac{2}{x^3}$. Sur $]0\,;\,+\infty[$, $x^3>0$, donc $f''(x)>0$ : $f$ est convexe sur $]0\,;\,+\infty[$. La proposition A est vraie. Sur $]-\infty\,;\,0[$, $x^3<0$, donc $f''(x)<0$ : $f$ est concave sur $]-\infty\,;\,0[$, pas convexe. La proposition B est fausse.

**Étape 2 — Vérifier la proposition C.**
Pour $g(x)=\ln x$ sur $]0\,;\,+\infty[$, on a $g'(x)=\frac{1}{x}$ puis $g''(x)=-\frac{1}{x^2}<0$. La fonction logarithme népérien est donc concave sur $]0\,;\,+\infty[$. La proposition C est vraie.

**Étape 3 — Écarter la proposition D.**
Pour $h(x)=x^3$, on a $h''(x)=6x$, qui est négatif pour $x<0$ et positif pour $x>0$. La fonction $x\mapsto x^3$ est concave sur $]-\infty\,;\,0]$ et convexe sur $[0\,;\,+\infty[$ : elle n'est pas concave sur $\mathbb{R}$ tout entier. La proposition D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Sur $]0\,;\,+\infty[$, la fonction $x\mapsto \frac{1}{x}$ est convexe. » et la proposition C : « Sur $]0\,;\,+\infty[$, la fonction $x\mapsto \ln x$ est concave. ».`,
    r`**Étape 1 — Calculer la dérivée seconde.**
Soit $f(x)=x^2+a\ln x$ sur $]0\,;\,+\infty[$. On a
$$f'(x)=2x+\frac{a}{x},$$
puis
$$f''(x)=2-\frac{a}{x^2}.$$

**Étape 2 — Traduire la convexité.**
La fonction $f$ est convexe sur $]0\,;\,+\infty[$ si et seulement si $f''(x)\ge0$ pour tout $x>0$, c'est-à-dire
$$2-\frac{a}{x^2}\ge0\iff \frac{a}{x^2}\le2\iff a\le2x^2\qquad\text{pour tout }x>0.$$
Si $a\le0$, alors $\frac{a}{x^2}\le0<2$ pour tout $x>0$, donc l'inégalité est toujours vraie. Si $a>0$, en prenant $x$ assez petit, $\frac{a}{x^2}$ devient aussi grand que l'on veut et dépasse $2$ : la condition échoue. La convexité a donc lieu si et seulement si $a\le0$.

**Étape 3 — Écarter les autres propositions.**
La proposition B est fausse : pour $a=1$ et $x=\frac{1}{2}$, $f''\left(\frac{1}{2}\right)=2-\frac{1}{1/4}=2-4=-2<0$, donc $f$ n'est pas convexe. La proposition C est trop restrictive : $a=-1$ convient aussi, car $f''(x)=2+\frac{1}{x^2}>0$. La proposition D est fausse : pour $a=1\le2$, la fonction n'est pas convexe. Seule la proposition A est correcte.

> **Conclusion.** La bonne réponse est la proposition A : « $a\le0$ ».`,
    r`**Étape 1 — Calculer la dérivée première.**
Soit $f(x)=x\ln x$ sur $]0\,;\,+\infty[$. C'est un produit $u v$ avec $u(x)=x$, $u'(x)=1$, $v(x)=\ln x$, $v'(x)=\frac{1}{x}$. Donc
$$f'(x)=1\times\ln x+x\times\frac{1}{x}=\ln x+1.$$

**Étape 2 — Calculer la dérivée seconde.**
La dérivée de $\ln x$ est $\frac{1}{x}$, et la dérivée de la constante $1$ est $0$. Ainsi,
$$f''(x)=\frac{1}{x}\qquad\text{pour tout }x>0.$$

**Étape 3 — Évaluer en $1$ et interpréter.**
On remplace $x$ par $1$ :
$$f''(1)=\frac{1}{1}=1.$$
Plus généralement, $f''(x)=\frac{1}{x}>0$ sur $]0\,;\,+\infty[$ : la fonction $x\mapsto x\ln x$ est donc convexe sur $]0\,;\,+\infty[$.

> **Conclusion.** On obtient $\boxed{1}$.`,
    r`**Étape 1 — Calculer la dérivée seconde.**
Soit $f(x)=\frac{1}{x}$ sur $\mathbb{R}^*$. On a
$$f'(x)=-\frac{1}{x^2},$$
puis
$$f''(x)=\frac{2}{x^3}.$$

**Étape 2 — Étudier le signe de $f''$ sur $\mathbb{R}^*$.**
Le signe de $f''(x)=\frac{2}{x^3}$ est celui de $x^3$, donc celui de $x$. Pour $x>0$, $f''(x)>0$ et $f$ est convexe sur $]0\,;\,+\infty[$ ; pour $x<0$, $f''(x)<0$ et $f$ est concave sur $]-\infty\,;\,0[$. La fonction n'est donc pas convexe sur $\mathbb{R}^*$ tout entier.

**Étape 3 — Donner un argument direct.**
Par exemple, $f''(-1)=\frac{2}{(-1)^3}=-2<0$. Si $f$ était convexe sur $\mathbb{R}^*$, le théorème de caractérisation imposerait $f''\ge0$ sur $\mathbb{R}^*$, ce qui est contredit par $f''(-1)<0$. L'affirmation est donc fausse.

> **Conclusion.** La réponse est « faux ».`,
    r`**Étape 1 — Calculer la dérivée première.**
Soit $f(x)=\frac{\ln x}{x}$ sur $]0\,;\,+\infty[$. C'est un quotient avec $u(x)=\ln x$, $u'(x)=\frac{1}{x}$, $v(x)=x$, $v'(x)=1$. Donc
$$f'(x)=\frac{\frac{1}{x}\times x-\ln x\times1}{x^2}=\frac{1-\ln x}{x^2}.$$

**Étape 2 — Calculer la dérivée seconde.**
On dérive $f'(x)=\frac{1-\ln x}{x^2}$ avec $u(x)=1-\ln x$, $u'(x)=-\frac{1}{x}$, $v(x)=x^2$, $v'(x)=2x$ :
$$f''(x)=\frac{-\frac{1}{x}\times x^2-(1-\ln x)\times2x}{x^4}=\frac{-x-2x+2x\ln x}{x^4}=\frac{2\ln x-3}{x^3}.$$

**Étape 3 — Évaluer en $1$.**
On remplace $x$ par $1$ et on utilise $\ln1=0$ :
$$f''(1)=\frac{2\times0-3}{1^3}=-3.$$

> **Conclusion.** On obtient $\boxed{-3}$.`,
    r`**Étape 1 — Vérifier les propositions A et B.**
Pour $f(x)=\frac{1}{x}$, on a $f''(x)=\frac{2}{x^3}$. Sur $]-\infty\,;\,0[$, $x^3<0$, donc $f''(x)<0$ : $f$ est concave sur $]-\infty\,;\,0[$. La proposition A est vraie. La fonction $g(x)=\sqrt{x}$ n'est pas dérivable en $0$ : pour $h>0$, le taux d'accroissement $\frac{\sqrt{h}-\sqrt{0}}{h}=\frac{1}{\sqrt{h}}$ tend vers $+\infty$ quand $h\to0^+$, donc il n'a pas de limite finie. La proposition B est fausse.

**Étape 2 — Vérifier la proposition C.**
Pour $h(x)=x\ln x$ sur $]0\,;\,+\infty[$, on a $h'(x)=\ln x+1$ puis $h''(x)=\frac{1}{x}>0$. La fonction $x\mapsto x\ln x$ est donc convexe sur $]0\,;\,+\infty[$. La proposition C est vraie.

**Étape 3 — Vérifier la proposition D.**
Pour $k(x)=e^{-x}$, on a $k'(x)=-e^{-x}$ puis $k''(x)=e^{-x}>0$ pour tout réel $x$. La fonction $x\mapsto e^{-x}$ est donc convexe sur $\mathbb{R}$. La proposition D est vraie.

> **Conclusion.** Les bonnes réponses sont la proposition A : « La fonction $x\mapsto \frac{1}{x}$ est concave sur $]-\infty\,;\,0[$. », la proposition C : « La fonction $x\mapsto x\ln x$ est convexe sur $]0\,;\,+\infty[$. » et la proposition D : « La fonction $x\mapsto e^{-x}$ est convexe sur $\mathbb{R}$. ».`,
  ],
  "tle-derivation-convexite-p3-s3": [
    r`**Étape 1 — Rappeler la caractérisation.**
Soit $f$ deux fois dérivable sur un intervalle $I$. Le théorème affirme que $f$ est convexe sur $I$ si et seulement si $f''(x)\ge0$ pour tout $x\in I$. La condition porte donc sur tout l'intervalle $I$, pas sur un seul point.

**Étape 2 — Identifier la bonne condition.**
Pour prouver que $f$ est convexe sur $I$, il suffit donc de vérifier que $f''(x)\ge0$ pour tout $x\in I$. C'est la proposition C.

**Étape 3 — Écarter les autres propositions.**
La proposition A est fausse : la valeur de $f''$ en un point $a$ ne renseigne pas sur le signe de $f''$ ailleurs. Par exemple, pour $f(x)=x^3$, on a $f''(0)=0\ge0$ et pourtant $f''(-1)=-6<0$, donc $f$ n'est pas convexe sur $\mathbb{R}$. La proposition B est fausse pour la même raison : $f''(a)>0$ en un point ne garantit pas $f''\ge0$ sur $I$. La proposition D est fausse : le signe de $f'$ règle les variations de $f$, pas sa convexité. Seule la proposition C est correcte.

> **Conclusion.** La bonne réponse est la proposition C : « $f''(x)\ge0$ pour tout $x\in I$ ».`,
    r`**Étape 1 — Calculer les deux premières dérivées.**
Soit $f(x)=x^3-x$. On obtient
$$f'(x)=3x^2-1,$$
puis
$$f''(x)=6x.$$

**Étape 2 — Évaluer en $-1$.**
On remplace $x$ par $-1$ :
$$f''(-1)=6\times(-1)=-6.$$

**Étape 3 — Interpréter le signe.**
On a $f''(-1)=-6<0$. En revanche, $f''(0)=0$ et $f''(1)=6>0$ : la dérivée seconde change de signe en $0$. La fonction $f$ est donc concave sur $]-\infty\,;\,0]$ et convexe sur $[0\,;\,+\infty[$ ; elle n'est pas convexe sur $\mathbb{R}$. Cet exemple montre qu'une valeur positive ou nulle de $f''$ en un point ne suffit pas à conclure.

> **Conclusion.** On obtient $\boxed{-6}$.`,
    r`**Étape 1 — Rappeler ce que dit le théorème.**
Pour qu'une fonction deux fois dérivable soit convexe sur un intervalle $I$, il faut et il suffit que $f''\ge0$ sur tout l'intervalle $I$. La condition doit être vérifiée sur l'intervalle entier.

**Étape 2 — Donner un contre-exemple.**
Prenons $f(x)=x^3$ et $a=0$. On a $f''(x)=6x$, donc $f''(0)=0\ge0$ : la condition en $a$ est bien vérifiée. Pourtant, $f''(-1)=-6<0$, donc $f$ n'est pas convexe sur $\mathbb{R}$ (elle est concave sur $]-\infty\,;\,0]$).

**Étape 3 — Conclure.**
Vérifier $f''(a)\ge0$ en un seul point $a$ ne permet donc pas de conclure à la convexité sur $I$. L'affirmation est fausse. Il faut étudier le signe de $f''$ sur tout $I$.

> **Conclusion.** La réponse est « faux ».`,
    r`**Étape 1 — Calculer les deux premières dérivées.**
Soit $f(x)=x^3-3x^2$. On a
$$f'(x)=3x^2-6x,$$
puis
$$f''(x)=6x-6.$$

**Étape 2 — Évaluer en $2$.**
On remplace $x$ par $2$ :
$$f''(2)=6\times2-6=12-6=6.$$

**Étape 3 — Interpréter le signe.**
On a $f''(2)=6>0$. Plus généralement, $f''(x)=6(x-1)$ est négative pour $x<1$ et positive pour $x>1$ : la fonction $f$ est concave sur $]-\infty\,;\,1]$ et convexe sur $[1\,;\,+\infty[$. En particulier, $f$ est convexe sur un intervalle contenant $2$, ce qui est cohérent avec le signe positif de $f''(2)$.

> **Conclusion.** On obtient $\boxed{6}$.`,
    r`**Étape 1 — Calculer la dérivée seconde.**
Soit $f(x)=\frac{1}{x}$ sur $\mathbb{R}^*$. On a
$$f'(x)=-\frac{1}{x^2},$$
puis
$$f''(x)=\frac{2}{x^3}.$$

**Étape 2 — Étudier le signe sur chaque intervalle.**
Le signe de $f''(x)$ est celui de $x^3$, donc celui de $x$. Pour $x<0$, on a $x^3<0$ et $f''(x)<0$ : $f$ est concave sur $]-\infty\,;\,0[$. Pour $x>0$, on a $x^3>0$ et $f''(x)>0$ : $f$ est convexe sur $]0\,;\,+\infty[$.

**Étape 3 — Écarter les autres propositions.**
La proposition A est fausse car $f''(-1)=-2<0$. La proposition B est fausse car le signe de $f''$ n'est pas constant sur $\mathbb{R}^*$. La proposition C inverse les deux intervalles. On ne peut pas dire que $f$ est convexe ou concave sur $\mathbb{R}^*$ tout entier, car $\mathbb{R}^*$ n'est pas un intervalle et la convexité change de signe de part et d'autre de $0$. Seule la proposition D est correcte.

> **Conclusion.** La bonne réponse est la proposition D : « $f$ est concave sur $]-\infty\,;\,0[$ et convexe sur $]0\,;\,+\infty[$ ».`,
    r`**Étape 1 — Calculer la dérivée seconde.**
Soit $f(x)=\frac{1}{x}$ sur $\mathbb{R}^*$. On obtient
$$f'(x)=-\frac{1}{x^2},\qquad f''(x)=\frac{2}{x^3}.$$

**Étape 2 — Observer le changement de signe.**
La dérivée seconde $f''$ est négative pour $x<0$ et positive pour $x>0$ : elle change bien de signe de part et d'autre de $0$. La fonction est donc concave sur $]-\infty\,;\,0[$ et convexe sur $]0\,;\,+\infty[$.

**Étape 3 — Pourquoi $0$ n'est pas un point d'inflexion.**
Un point d'inflexion est un point de la courbe : son abscisse doit appartenir au domaine de définition de $f$. Or $f$ n'est pas définie en $0$, qui est la valeur interdite de la fonction inverse. La courbe admet deux branches séparées et ne passe pas par un point d'abscisse $0$ : il n'y a pas de point d'inflexion en $0$. La proposition A est fausse, la proposition B invoque une symétrie qui ne prouve rien ici, la proposition C est la bonne et la proposition D est fausse car $f$ n'est pas convexe sur $]-\infty\,;\,0[$. Seule la proposition C est correcte.

> **Conclusion.** La bonne réponse est la proposition C : « Non, car $0$ n'appartient pas au domaine de définition de $f$. ».`,
    r`**Étape 1 — Calculer les deux premières dérivées.**
Soit $f(x)=x^3-3x^2+3x-1$. On obtient
$$f'(x)=3x^2-6x+3,$$
puis
$$f''(x)=6x-6=6(x-1).$$

**Étape 2 — Résoudre $f''(x)=0$.**
On résout
$$6(x-1)=0\iff x-1=0\iff x=1.$$
La dérivée seconde s'annule donc en $1$.

**Étape 3 — Interpréter.**
On remarque que $f(x)=(x-1)^3$. La dérivée seconde $f''(x)=6(x-1)$ est négative pour $x<1$ et positive pour $x>1$ : elle change de signe en $1$. La fonction est concave sur $]-\infty\,;\,1]$ et convexe sur $[1\,;\,+\infty[$ ; le point d'abscisse $1$ est un point d'inflexion de la courbe.

> **Conclusion.** On obtient $\boxed{1}$.`,
    r`**Étape 1 — Utiliser la définition sur un sous-intervalle.**
$f$ est convexe sur $I$ signifie que, pour tous $a,b\in I$ et tout $t\in[0\,;\,1]$,
$$f\big((1-t)a+tb\big)\le(1-t)f(a)+t f(b).$$
Soit $J$ un intervalle contenu dans $I$.

**Étape 2 — Restreindre la condition.**
Si $a$ et $b$ appartiennent à $J$, alors ils appartiennent aussi à $I$, puisque $J\subset I$. Et si $t\in[0\,;\,1]$, le nombre $(1-t)a+tb$ appartient au segment $[a\,;\,b]$, donc à $J$, car $J$ est un intervalle. L'inégalité de convexité est donc vraie pour tous $a,b\in J$ et tout $t\in[0\,;\,1]$.

**Étape 3 — Conclure.**
La fonction $f$ est donc convexe sur $J$. La convexité sur un intervalle se transmet à tout sous-intervalle : l'affirmation est vraie.

> **Conclusion.** La réponse est « vrai ».`,
    r`**Étape 1 — Calculer les deux premières dérivées.**
Soit $f(x)=x^4-2x^2$. On a
$$f'(x)=4x^3-4x,$$
puis
$$f''(x)=12x^2-4.$$

**Étape 2 — Évaluer en $0$.**
On remplace $x$ par $0$ :
$$f''(0)=12\times0^2-4=-4.$$

**Étape 3 — Interpréter.**
On a $f''(0)=-4<0$. La dérivée seconde est négative en $0$, donc la fonction $f$ n'est pas convexe sur un intervalle contenant $0$ : si elle l'était, on aurait $f''\ge0$ partout sur cet intervalle. Pourtant, en $x=1$, $f''(1)=8>0$ : le signe de $f''$ n'est pas constant, et $f$ change de convexité.

> **Conclusion.** On obtient $\boxed{-4}$.`,
    r`**Étape 1 — Écarter la proposition A.**
La proposition A est fausse : la valeur de $f''$ en un seul point ne suffit pas. Par exemple, pour $f(x)=x^3$ sur $I=\mathbb{R}$ et $a=0$, on a $f''(0)=0\ge0$, mais $f''(-1)=-6<0$, donc $f$ n'est pas convexe sur $\mathbb{R}$. La proposition A est fausse.

**Étape 2 — Vérifier les propositions B et C.**
La proposition B est vraie : si $f$ était convexe sur $I$, alors le théorème imposerait $f''\ge0$ sur tout $I$, ce qui contredit $f''(a)<0$ en un point $a$ de $I$. La proposition C est vraie : si $J$ est un intervalle contenu dans $I$ et si $a,b\in J$, alors $a,b\in I$ et l'inégalité de convexité de $f$ sur $I$ s'applique à $a$ et $b$. La fonction $f$ est donc convexe sur $J$.

**Étape 3 — Vérifier la proposition D.**
Si $f''$ change de signe en $a$ (qui appartient à $I$), alors $f''$ est négative d'un côté de $a$ et positive de l'autre : $f$ est concave sur un côté de $a$ et convexe sur l'autre. La convexité de $f$ change donc en $a$. La proposition D est vraie.

> **Conclusion.** Les bonnes réponses sont la proposition B : « Si $f''(a)<0$ en un point $a$ de $I$, alors $f$ n'est pas convexe sur $I$. », la proposition C : « Si $f$ est convexe sur $I$, alors $f$ est convexe sur tout intervalle contenu dans $I$. » et la proposition D : « Si $f''$ change de signe en un point $a$ de $I$, alors $f$ change de convexité en $a$. ».`,
    r`**Étape 1 — Calculer la dérivée seconde de l'inverse.**
Soit $f(x)=\frac{1}{x}$ sur $\mathbb{R}^*$. On a
$$f'(x)=-\frac{1}{x^2},$$
puis
$$f''(x)=\frac{2}{x^3}.$$

**Étape 2 — Étudier le signe de $f''$.**
Le signe de $f''(x)=\frac{2}{x^3}$ est celui de $x^3$, donc celui de $x$. Pour $x>0$, $f''(x)>0$ : $f$ est convexe sur $]0\,;\,+\infty[$. Pour $x<0$, $f''(x)<0$ : $f$ est concave sur $]-\infty\,;\,0[$. La dérivée seconde change donc de signe en $0$, mais $f$ n'est ni convexe ni concave sur $\mathbb{R}^*$ tout entier : d'ailleurs $\mathbb{R}^*$ n'est pas un intervalle, et la convexité sur chacun des deux intervalles donne des conclusions différentes. C'est la proposition A.

**Étape 3 — Écarter les autres propositions.**
La proposition B est fausse car $f''(-1)=-2<0$ : $f''$ n'est pas positive sur $\mathbb{R}^*$. La proposition C est fausse car $f''(1)=2>0$ et le calcul de $f''$ donne $\frac{2}{x^3}$, pas $-\frac{2}{x^3}$. La proposition D est fausse car la dérivée seconde de $f$ n'est pas $\frac{1}{x^2}$ : c'est la dérivée de $f'$, soit $\frac{2}{x^3}$. Seule la proposition A est correcte.

> **Conclusion.** La bonne réponse est la proposition A : « $f''(x)=\frac{2}{x^3}$ change de signe en $0$, mais $f$ n'est ni convexe ni concave sur $\mathbb{R}^*$ tout entier. ».`,
    r`**Étape 1 — Calculer les deux premières dérivées.**
Soit $f(x)=x^3-6x^2+9x$. On obtient
$$f'(x)=3x^2-12x+9,$$
puis
$$f''(x)=6x-12=6(x-2).$$

**Étape 2 — Résoudre $f''(x)=0$.**
On résout
$$6(x-2)=0\iff x-2=0\iff x=2.$$
La dérivée seconde s'annule donc en $2$.

**Étape 3 — Interpréter.**
On a $f''(x)<0$ pour $x<2$ et $f''(x)>0$ pour $x>2$ : la dérivée seconde change de signe en $2$. La fonction $f$ est concave sur $]-\infty\,;\,2]$ et convexe sur $[2\,;\,+\infty[$ ; la courbe admet un point d'inflexion d'abscisse $2$.

> **Conclusion.** On obtient $\boxed{2}$.`,
    r`**Étape 1 — Calculer la dérivée seconde.**
Soit $f(x)=\frac{1}{x}$ sur $\mathbb{R}^*$. On a
$$f'(x)=-\frac{1}{x^2},$$
puis
$$f''(x)=\frac{2}{x^3}.$$

**Étape 2 — Observer le changement de convexité.**
La dérivée seconde change effectivement de signe en $0$ : elle est négative sur $]-\infty\,;\,0[$ et positive sur $]0\,;\,+\infty[$. La fonction $f$ est donc concave sur $]-\infty\,;\,0[$ et convexe sur $]0\,;\,+\infty[$.

**Étape 3 — Contester l'existence d'un point d'inflexion.**
Un point d'inflexion est un point de la courbe en lequel la convexité change. Or la courbe de $f$ n'a pas de point d'abscisse $0$, puisque $f$ n'est pas définie en $0$ : la valeur $0$ est exclue du domaine de définition. Il n'y a donc pas de point d'inflexion en $0$, même si $f''$ change de signe de part et d'autre de cette valeur interdite. L'affirmation est fausse.

> **Conclusion.** La réponse est « faux ».`,
    r`**Étape 1 — Calculer les deux premières dérivées.**
Soit $f(x)=x^3+3x^2-4$. On obtient
$$f'(x)=3x^2+6x,$$
puis
$$f''(x)=6x+6=6(x+1).$$

**Étape 2 — Résoudre $f''(x)=0$.**
On résout
$$6(x+1)=0\iff x+1=0\iff x=-1.$$
La dérivée seconde s'annule en $-1$.

**Étape 3 — Vérifier le changement de convexité.**
On a $f''(x)<0$ pour $x<-1$ et $f''(x)>0$ pour $x>-1$ : la dérivée seconde change de signe en $-1$. La fonction $f$ est donc concave sur $]-\infty\,;\,-1]$ et convexe sur $[-1\,;\,+\infty[$ : la courbe change de convexité au point d'abscisse $-1$.

> **Conclusion.** On obtient $\boxed{-1}$.`,
    r`**Étape 1 — Vérifier la proposition A.**
Pour $f(x)=\frac{1}{x}$, on a $f''(x)=\frac{2}{x^3}$, qui change bien de signe en $0$. Mais un point d'inflexion est un point de la courbe : son abscisse doit appartenir au domaine de définition de $f$. Or $0$ est la valeur interdite de la fonction inverse, donc la courbe n'a pas de point d'abscisse $0$. La proposition A est vraie.

**Étape 2 — Vérifier la proposition B.**
Si $f''$ change de signe en $a$ et si $a$ appartient à l'intervalle de définition de $f$, alors $f''$ est négative d'un côté de $a$ et positive de l'autre. La fonction $f$ est donc concave d'un côté et convexe de l'autre : la courbe change de convexité au point d'abscisse $a$. La proposition B est vraie.

**Étape 3 — Écarter les propositions C et D.**
La proposition C est fausse : $f(x)=x^3$ a $f''(0)=0\ge0$ et pourtant $f''(-1)=-6<0$, donc $f$ n'est pas convexe sur $\mathbb{R}$. La proposition D est fausse : $f(x)=\frac{1}{x}$ est convexe sur $]0\,;\,+\infty[$ et concave sur $]-\infty\,;\,0[$, donc une fonction définie sur $\mathbb{R}\setminus\{0\}$ peut très bien être convexe sur $]0\,;\,+\infty[$.

> **Conclusion.** Les bonnes réponses sont la proposition A : « La fonction $x\mapsto \frac{1}{x}$ n'a pas de point d'inflexion en $0$ car $0$ n'appartient pas à son domaine de définition. » et la proposition B : « Si $f''$ change de signe en un réel $a$ appartenant à l'intervalle de définition de $f$, alors la courbe de $f$ change de convexité en $a$. ».`,
    r`**Étape 1 — Calculer la dérivée seconde.**
Soit $f(x)=\frac{1}{x-1}$ sur $\mathbb{R}\setminus\{1\}$. On a
$$f'(x)=-\frac{1}{(x-1)^2},$$
puis
$$f''(x)=\frac{2}{(x-1)^3}.$$

**Étape 2 — Étudier le signe sur chaque intervalle.**
Le signe de $f''(x)$ est celui de $(x-1)^3$, donc celui de $x-1$. Pour $x<1$, on a $x-1<0$ et $f''(x)<0$ : $f$ est concave sur $]-\infty\,;\,1[$. Pour $x>1$, on a $x-1>0$ et $f''(x)>0$ : $f$ est convexe sur $]1\,;\,+\infty[$.

**Étape 3 — Écarter les autres propositions.**
La proposition A est fausse : $f$ n'est pas convexe sur $]-\infty\,;\,1[$, elle y est concave. La proposition C inverse les deux intervalles. La proposition D est fausse : la convexité n'est définie que sur un intervalle, et $\mathbb{R}\setminus\{1\}$ n'est pas un intervalle ; de plus les conclusions sur les deux morceaux sont différentes. Seule la proposition B est correcte.

> **Conclusion.** La bonne réponse est la proposition B : « $f$ est concave sur $]-\infty\,;\,1[$ et convexe sur $]1\,;\,+\infty[$ ; elle n'est pas convexe sur $\mathbb{R}\setminus\{1\}$ tout entier. ».`,
    r`**Étape 1 — Calculer la dérivée première.**
Soit $f(x)=\frac{1}{x+2}$ sur $\mathbb{R}\setminus\{-2\}$. On a
$$f'(x)=-\frac{1}{(x+2)^2}.$$

**Étape 2 — Calculer la dérivée seconde.**
En dérivant $f'(x)=-(x+2)^{-2}$ :
$$f''(x)=-(-2)(x+2)^{-3}=\frac{2}{(x+2)^3}.$$

**Étape 3 — Évaluer en $0$.**
On remplace $x$ par $0$ :
$$f''(0)=\frac{2}{(0+2)^3}=\frac{2}{8}=\frac{1}{4}=0{,}25.$$
On a bien $f''(0)>0$, ce qui est cohérent avec la convexité de $f$ sur $]-2\,;\,+\infty[$, intervalle contenant $0$.

> **Conclusion.** On obtient $\boxed{0{,}25}$.`,
    r`**Étape 1 — Rappeler la définition d'un point d'inflexion.**
Un point d'inflexion est un point de la courbe en lequel la convexité change. Son abscisse doit donc appartenir au domaine de définition de $f$ et la courbe doit passer par ce point.

**Étape 2 — Montrer que $0$ ne peut pas convenir.**
Ici $f$ est définie sur $\mathbb{R}\setminus\{0\}$ : le réel $0$ est exclu du domaine de définition. La courbe ne possède aucun point d'abscisse $0$. Le changement de signe de $f''$ de part et d'autre de $0$ ne crée donc pas un point d'inflexion en $0$ : il sépare deux branches de la courbe, situées de part et d'autre de la valeur interdite.

**Étape 3 — Donner un exemple.**
Pour $f(x)=\frac{1}{x}$, on a $f''(x)=\frac{2}{x^3}$, qui change de signe en $0$ ; la fonction est concave sur $]-\infty\,;\,0[$ et convexe sur $]0\,;\,+\infty[$. Pourtant $0$ n'est pas un point d'inflexion, car il n'appartient pas au domaine. L'affirmation est donc fausse.

> **Conclusion.** La réponse est « faux ».`,
    r`**Étape 1 — Calculer la dérivée première.**
Soit $f(x)=\frac{1}{x-2}$ sur $\mathbb{R}\setminus\{2\}$. On a
$$f'(x)=-\frac{1}{(x-2)^2}.$$

**Étape 2 — Calculer la dérivée seconde.**
En dérivant $f'(x)=-(x-2)^{-2}$ :
$$f''(x)=-(-2)(x-2)^{-3}=\frac{2}{(x-2)^3}.$$

**Étape 3 — Évaluer en $0$ et interpréter.**
On remplace $x$ par $0$ :
$$f''(0)=\frac{2}{(0-2)^3}=\frac{2}{-8}=-\frac{1}{4}=-0{,}25.$$
On a $f''(0)<0$, ce qui est cohérent avec la concavité de $f$ sur $]-\infty\,;\,2[$, intervalle contenant $0$. Le signe négatif vient de ce que $0$ est situé à gauche de la valeur interdite $2$.

> **Conclusion.** On obtient $\boxed{-0{,}25}$.`,
    r`**Étape 1 — Vérifier la proposition A.**
Si $f$ était convexe sur l'intervalle $I$, alors le théorème de caractérisation imposerait $f''(x)\ge0$ pour tout $x\in I$. Or $f''(a)<0$ en un point $a\in I$ : c'est contradictoire. Donc $f$ n'est pas convexe sur $I$. La proposition A est vraie.

**Étape 2 — Écarter la proposition B.**
Une annulation isolée de $f''$ ne suffit pas à exclure la convexité. Par exemple, $f(x)=x^4$ sur $I=\mathbb{R}$ vérifie $f''(0)=0$, et pourtant $f''(x)=12x^2\ge0$ sur $\mathbb{R}$ : la fonction $f$ est convexe sur $\mathbb{R}$ (même strictement convexe). La proposition B est fausse.

**Étape 3 — Vérifier C et écarter D.**
La proposition C est vraie : la convexité se définit sur un intervalle, et $\mathbb{R}^*$ n'en est pas un. Le signe de $f''$ sur $]0\,;\,+\infty[$ et sur $]-\infty\,;\,0[$ séparément ne permet pas de parler de convexité sur $\mathbb{R}^*$ tout entier ; c'est le cas de $x\mapsto\frac{1}{x}$, convexe sur $]0\,;\,+\infty[$ et concave sur $]-\infty\,;\,0[$. La proposition D est fausse : pour $f(x)=\frac{1}{x}$, $0$ n'appartient pas au domaine de définition, donc $0$ n'est pas un point d'inflexion. Seules A et C sont vraies.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Si $f$ est deux fois dérivable sur un intervalle $I$ et si $f''(a)<0$ en un point $a\in I$, alors $f$ n'est pas convexe sur $I$. » et la proposition C : « Pour une fonction définie sur $\mathbb{R}\setminus\{0\}$, on ne peut pas conclure à la convexité sur $\mathbb{R}^*$ tout entier à partir du signe de $f''$ sur chacun des deux intervalles séparément, car $\mathbb{R}^*$ n'est pas un intervalle. ».`,
  ],
  "tle-derivation-convexite-p4-s0": [
    r`**Étape 1 — Calculer $f(1)$ et $f'(1)$.**
Pour $f(x)=x^2$, on a $f(1)=1^2=1$ et $f'(x)=2x$, donc $f'(1)=2$.

**Étape 2 — Écrire la tangente.**
L'équation de la tangente en $1$ est $T(x)=f(1)+f'(1)(x-1)=1+2(x-1)=2x-1$.

**Étape 3 — Calculer $T(2)$.**
On remplace $x$ par $2$ : $T(2)=2\times2-1=3$. La valeur cherchée est $3$. On vérifie que $f(2)=4\ge T(2)=3$, ce qui illustre la position de la parabole au-dessus de sa tangente en $1$.

> **Conclusion.** La valeur cherchée est $\boxed{3}$.`,
    r`**Étape 1 — Rappeler le théorème.**
Si $f$ est convexe et dérivable sur $I$, alors pour tous $a$ et $x$ de $I$, la courbe est au-dessus de sa tangente en $a$ : $f(x)\ge f(a)+f'(a)(x-a)$.

**Étape 2 — Identifier la proposition.**
Le second membre $f(a)+f'(a)(x-a)$ est l'ordonnée de la tangente en $a$. L'inégalité correcte est donc $f(x)\ge f(a)+f'(a)(x-a)$, ce qui correspond à la proposition C.

**Étape 3 — Éliminer les distracteurs.**
A donne le sens concave, B impose l'égalité pour tout $x$ ce qui est faux, D remplace $f'(a)$ par $f'(x)$ et n'a pas de sens ici.

> **Conclusion.** La bonne réponse est la proposition C : « $f(x)\ge f(a)+f'(a)(x-a)$ ».`,
    r`**Étape 1 — Reconnaître la convexité.**
La fonction $f(x)=x^2$ est convexe sur $\mathbb{R}$ car $f''(x)=2>0$. Elle est donc au-dessus de toutes ses tangentes.

**Étape 2 — Calculer la tangente en $1$.**
On a $f(1)=1$ et $f'(1)=2$, donc la tangente est $T(x)=1+2(x-1)=2x-1$.

**Étape 3 — Vérifier l'inégalité.**
Pour tout $x$, $f(x)-T(x)=x^2-2x+1=(x-1)^2\ge0$, donc $f(x)\ge T(x)$. La courbe est bien au-dessus de sa tangente en $1$. La réponse est positive.

> **Conclusion.** La réponse est « oui » : la courbe de $f(x)=x^2$ est au-dessus de sa tangente au point d'abscisse $1$.`,
    r`**Étape 1 — Dériver la fonction.**
Pour $f(x)=e^x$, la dérivée est $f'(x)=e^x$ pour tout réel $x$.

**Étape 2 — Évaluer en $0$.**
La pente de la tangente au point d'abscisse $0$ est $f'(0)=e^0=1$.

**Étape 3 — Conclure.**
La tangente en $0$ a pour équation $y=f(0)+f'(0)(x-0)=1+x$. Sa pente vaut $1$, ce qui est cohérent avec le fait que $e^0=1$. La valeur cherchée est $1$.

> **Conclusion.** La valeur cherchée est $\boxed{1}$.`,
    r`**Étape 1 — Rappeler le théorème.**
Si $f$ est concave et dérivable sur $I$, alors pour tous $a$ et $x$ de $I$, la courbe est en dessous de sa tangente en $a$ : $f(x)\le f(a)+f'(a)(x-a)$.

**Étape 2 — Identifier la proposition.**
L'inégalité correcte pour une fonction concave est $f(x)\le f(a)+f'(a)(x-a)$, ce qui correspond à la proposition A.

**Étape 3 — Éliminer les distracteurs.**
B est le sens convexe, C remplace $f'(a)$ par $f'(x)$, D impose l'égalité pour tout $x$. Par exemple, pour $f(x)=\ln x$ et $a=1$, on a $\ln 2<1$ et non égalité.

> **Conclusion.** La bonne réponse est la proposition A : « $f(x)\le f(a)+f'(a)(x-a)$ ».`,
    r`**Étape 1 — Calculer $f(1)$ et $f'(1)$.**
Pour $f(x)=\ln x$, on a $f(1)=\ln 1=0$ et $f'(x)=\frac1x$, donc $f'(1)=1$.

**Étape 2 — Écrire la tangente.**
L'équation de la tangente en $1$ est $T(x)=f(1)+f'(1)(x-1)=0+1(x-1)=x-1$.

**Étape 3 — Calculer $T(2)$.**
On obtient $T(2)=2-1=1$. La valeur cherchée est $1$. On vérifie que $\ln 2\approx0{,}69\le1$ : la courbe de $\ln$, concave, reste bien en dessous de la tangente $y=x-1$.

> **Conclusion.** La valeur cherchée est $\boxed{1}$.`,
    r`**Étape 1 — Calculer la tangente en $4$.**
Pour $f(x)=\sqrt{x}$, on a $f(4)=2$ et $f'(x)=\frac{1}{2\sqrt{x}}$, donc $f'(4)=\frac14$. La tangente est $T(x)=2+\frac14(x-4)=\frac{x}{4}+1$.

**Étape 2 — Calculer les deux membres en $x=9$.**
On a $\sqrt{9}=3$ et $T(9)=\frac94+1=2{,}25+1=3{,}25$.

**Étape 3 — Identifier la proposition.**
La fonction $\sqrt{\cdot}$ est concave, donc $\sqrt{x}\le T(x)$ : on a $3\le 3{,}25$, ce qui correspond à la proposition D.

> **Conclusion.** La bonne réponse est la proposition D : « $\sqrt{9}\le 3{,}25$ ».`,
    r`**Étape 1 — Calculer la dérivée seconde.**
Pour $f(x)=\sin x$, on a $f'(x)=\cos x$ et $f''(x)=-\sin x$.

**Étape 2 — Étudier le signe sur $[0;\pi]$.**
Sur $]0;\pi[$, on a $\sin x>0$, donc $f''(x)=-\sin x<0$. La fonction $f$ est donc concave sur $[0;\pi]$.

**Étape 3 — Conclure.**
La fonction $\sin$ n'est pas convexe sur $[0;\pi]$, elle y est concave. La réponse est négative. On vérifie que sa courbe est en dessous de ses tangentes.

> **Conclusion.** La réponse est « non » : la fonction $f(x)=\sin x$ est concave et non convexe sur $[0;\pi]$.`,
    r`**Étape 1 — Vérifier A et B.**
A est vraie : c'est le théorème de l'inégalité des tangentes pour une fonction convexe. B est vraie : c'est le théorème pour une fonction concave.

**Étape 2 — Réfuter C et vérifier D.**
C est fausse : pour une fonction convexe, la courbe est au-dessus de ses tangentes, pas en dessous. D est vraie : la tangente au point d'abscisse $a$ passe par $(a;f(a))$ et a pour pente $f'(a)$, donc son équation est $y=f(a)+f'(a)(x-a)$.

**Étape 3 — Conclure.**
Les affirmations A, B et D sont vraies, C est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « si $f$ est convexe sur $I$, alors sa courbe est au-dessus de chacune de ses tangentes sur $I$ », la proposition B : « si $f$ est concave sur $I$, alors sa courbe est en dessous de chacune de ses tangentes sur $I$ » et la proposition D : « l'équation de la tangente en $a$ est $y=f(a)+f'(a)(x-a)$ ».`,
    r`**Étape 1 — Justifier la convexité de $e^x$.**
Pour $f(x)=e^x$, on a $f''(x)=e^x>0$ pour tout réel $x$. La fonction $e^x$ est donc convexe sur $\mathbb{R}$.

**Étape 2 — Écrire la tangente en $0$.**
On a $f(0)=1$ et $f'(0)=1$, donc la tangente est $y=1+x$. Par convexité, la courbe est au-dessus de sa tangente : $e^x\ge 1+x$.

**Étape 3 — Identifier la proposition.**
L'inégalité $e^x\ge 1+x$ correspond à la proposition B. A donne le sens inverse, C et D sont fausses car la tangente en $0$ est $1+x$ et non $x$.

> **Conclusion.** La bonne réponse est la proposition B : « $e^x\ge 1+x$ ».`,
    r`**Étape 1 — Calculer la tangente en $2$.**
Pour $f(x)=x^2$, on a $f(2)=4$ et $f'(2)=4$, donc $T(x)=4+4(x-2)=4x-4$.

**Étape 2 — Calculer $f(3)$ et $T(3)$.**
On a $f(3)=9$ et $T(3)=4\times3-4=8$.

**Étape 3 — Calculer l'écart.**
Ainsi $f(3)-T(3)=9-8=1$. La valeur cherchée est $1$. On vérifie que $f(x)-T(x)=(x-2)^2\ge0$ pour tout $x$ : la parabole est bien au-dessus de sa tangente en $2$, l'écart valant $1$ en $x=3$.

> **Conclusion.** La valeur cherchée est $\boxed{1}$.`,
    r`**Étape 1 — Justifier la concavité de $\sqrt{\cdot}$.**
Pour $f(x)=\sqrt{x}$, on a $f'(x)=\frac{1}{2\sqrt{x}}$ puis $f''(x)=-\frac{1}{4x\sqrt{x}}<0$ sur $]0;+\infty[$. La fonction est donc concave.

**Étape 2 — Écrire la tangente en $4$.**
On a $f(4)=2$ et $f'(4)=\frac14$, donc $T(x)=2+\frac14(x-4)=\frac{x}{4}+1$.

**Étape 3 — Identifier la proposition.**
Par concavité, la courbe est en dessous de sa tangente : $\sqrt{x}\le \frac{x}{4}+1$ pour tout $x>0$, ce qui correspond à la proposition D.

> **Conclusion.** La bonne réponse est la proposition D : « $\sqrt{x}\le \frac{x}{4}+1$ pour tout $x>0$ ».`,
    r`**Étape 1 — Calculer la dérivée seconde.**
Pour $f(x)=x^3$, on a $f'(x)=3x^2$ et $f''(x)=6x$.

**Étape 2 — Étudier le signe.**
Sur $[0;+\infty[$, on a $x\ge0$, donc $f''(x)=6x\ge0$. La dérivée seconde est positive sur tout l'intervalle.

**Étape 3 — Conclure.**
La fonction $x^3$ est donc convexe sur $[0;+\infty[$. Sa courbe est au-dessus de ses tangentes sur cet intervalle. La réponse est positive.

> **Conclusion.** La réponse est « oui » : la fonction $f(x)=x^3$ est convexe sur $[0;+\infty[$.`,
    r`**Étape 1 — Vérifier A, B et C.**
A est vraie : $e^x$ est convexe et sa tangente en $0$ est $1+x$, donc $e^x\ge 1+x$. C est vraie : $\ln$ est concave et sa tangente en $1$ est $x-1$, donc $\ln x\le x-1$.

**Étape 2 — Réfuter B et vérifier D.**
B est fausse : elle donne le sens inverse, par exemple $e^0=1$ et $1+0=1$ mais pour $x=1$, $e>2$. D est vraie : en $x=1$, $\ln1=0$ et $1-1=0$, donc il y a égalité.

**Étape 3 — Conclure.**
Les affirmations A, C et D sont vraies, B est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « pour $f(x)=e^x$, on a $e^x\ge 1+x$ pour tout $x\in\mathbb{R}$ », la proposition C : « pour $f(x)=\ln x$, on a $\ln x\le x-1$ pour tout $x>0$ » et la proposition D : « pour $f(x)=\ln x$, l'égalité $\ln x=x-1$ a lieu en $x=1$ ».`,
    r`**Étape 1 — Calculer la tangente en $1$.**
Pour $f(x)=x^3$, on a $f(1)=1$ et $f'(1)=3$, donc $T(x)=1+3(x-1)=3x-2$.

**Étape 2 — Calculer $f(2)$ et $T(2)$.**
On a $f(2)=2^3=8$ et $T(2)=3\times2-2=4$.

**Étape 3 — Calculer l'écart.**
Ainsi $f(2)-T(2)=8-4=4$. La valeur cherchée est $4$. On vérifie que $x^3-(3x-2)=(x-1)^2(x+2)\ge0$ pour $x\ge0$ : la courbe de $x^3$ est bien au-dessus de sa tangente en $1$.

> **Conclusion.** La valeur cherchée est $\boxed{4}$.`,
    r`**Étape 1 — Calculer la tangente en $1$.**
Pour $f(x)=x^4$, on a $f(1)=1$ et $f'(x)=4x^3$, donc $f'(1)=4$. La tangente est $T(x)=1+4(x-1)=4x-3$.

**Étape 2 — Calculer $f(0)$ et $T(0)$.**
On a $f(0)=0$ et $T(0)=4\times0-3=-3$.

**Étape 3 — Calculer l'écart.**
Ainsi $f(0)-T(0)=0-(-3)=3$. La valeur cherchée est $3$. La courbe de $x^4$ est convexe sur $\mathbb{R}$ et bien au-dessus de sa tangente.

> **Conclusion.** La valeur cherchée est $\boxed{3}$.`,
    r`**Étape 1 — Justifier la convexité de $e^x$.**
On a $f''(x)=e^x>0$ sur $\mathbb{R}$, donc $e^x$ est convexe et sa courbe est au-dessus de toutes ses tangentes.

**Étape 2 — Écrire la tangente en $1$.**
On a $f(1)=e$ et $f'(1)=e$, donc $T(x)=e+e(x-1)=ex$.

**Étape 3 — Identifier la proposition.**
La convexité donne $e^x\ge ex$ pour tout réel $x$, ce qui correspond à la proposition A. B est le sens inverse, C et D sont fausses car la tangente en $1$ est $y=ex$.

> **Conclusion.** La bonne réponse est la proposition A : « $e^x\ge ex$ ».`,
    r`**Étape 1 — Justifier la concavité de $\ln$.**
Pour $f(x)=\ln x$, on a $f''(x)=-\frac{1}{x^2}<0$ sur $]0;+\infty[$. La fonction $\ln$ est donc concave et sa courbe est en dessous de ses tangentes.

**Étape 2 — Écrire la tangente en $1$.**
On a $f(1)=0$ et $f'(1)=1$, donc la tangente est $T(x)=x-1$.

**Étape 3 — Conclure.**
La concavité donne $\ln x\le x-1$ pour tout $x>0$ : la courbe est bien en dessous de sa tangente en $1$. La réponse est positive.

> **Conclusion.** La réponse est « oui » : la courbe de $f(x)=\ln x$ est en dessous de sa tangente au point d'abscisse $1$.`,
    r`**Étape 1 — Vérifier A et B.**
A est vraie : $\sin$ est concave sur $[0;\pi]$ et sa tangente en $0$ est $y=x$, donc $\sin x\le x$. B est vraie : la tangente en $\pi$ est $y=\pi-x$, donc $\sin x\le\pi-x$ sur $[0;\pi]$.

**Étape 2 — Vérifier C et réfuter D.**
C est vraie : l'inégalité $\sin x\ge x$ est fausse, il suffit de prendre $x=\frac{\pi}{2}$ où $\sin\frac{\pi}{2}=1<\frac{\pi}{2}$. D est donc fausse.

**Étape 3 — Conclure.**
Les affirmations A, B et C sont vraies, D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « la concavité de $\sin$ sur $[0;\pi]$ donne $\sin x\le x$ pour tout $x\in[0;\pi]$ », la proposition B : « la concavité de $\sin$ sur $[0;\pi]$ donne $\sin x\le \pi-x$ pour tout $x\in[0;\pi]$ » et la proposition C : « pour $x\in[0;\pi]$, l'inégalité $\sin x\ge x$ est fausse ».`,
    r`**Étape 1 — Évaluer les deux membres en $16$.**
On a $f(16)=\sqrt{16}=4$ et $T(16)=\frac{16}{4}+1=4+1=5$.

**Étape 2 — Calculer l'écart.**
Ainsi $f(16)-T(16)=4-5=-1$. La valeur cherchée est $-1$.

**Étape 3 — Interpréter le signe.**
L'écart est négatif, ce qui est cohérent avec la concavité de $\sqrt{\cdot}$ : la courbe est en dessous de sa tangente en $4$, donc $f(16)\le T(16)$.

> **Conclusion.** La valeur cherchée est $\boxed{-1}$.`,
  ],
  "tle-derivation-convexite-p4-s1": [
    r`**Étape 1 — Calculer la tangente en $2$.**
Pour $f(x)=x^2$, on a $f(2)=4$ et $f'(2)=4$, donc $f(2)+f'(2)(x-2)=4+4(x-2)=4x-4$.

**Étape 2 — Résoudre l'équation.**
On résout $x^2=4x-4$, soit $x^2-4x+4=0$, c'est-à-dire $(x-2)^2=0$.

**Étape 3 — Conclure.**
La seule solution est $x=2$. On retrouve le cas d'égalité : $f$ est strictement convexe, donc l'égalité avec la tangente en $2$ n'a lieu qu'en $x=2$.

> **Conclusion.** La valeur cherchée est $\boxed{2}$.`,
    r`**Étape 1 — Rappeler le cas d'égalité.**
Si $f$ est strictement convexe sur $I$, alors pour tout $a\in I$ et tout $x\in I$ avec $x\neq a$, on a $f(x)>f(a)+f'(a)(x-a)$.

**Étape 2 — Identifier la proposition.**
L'égalité $f(x)=f(a)+f'(a)(x-a)$ ne peut donc avoir lieu que pour $x=a$. Cela correspond à la proposition B.

**Étape 3 — Éliminer les distracteurs.**
A est faux car l'égalité pour tout $x$ caractérise une fonction affine. C est faux car il ne peut y avoir qu'une seule valeur d'égalité. D est faux car $x=a$ donne toujours l'égalité.

> **Conclusion.** La bonne réponse est la proposition B : « uniquement pour $x=a$ ».`,
    r`**Étape 1 — Justifier la stricte convexité.**
Pour $f(x)=e^x$, on a $f''(x)=e^x>0$ sur $\mathbb{R}$. La fonction est donc strictement convexe sur $\mathbb{R}$.

**Étape 2 — Appliquer le cas d'égalité.**
La tangente en $0$ est $y=f(0)+f'(0)(x-0)=1+x$. Pour une fonction strictement convexe, l'égalité $f(x)=1+x$ n'a lieu qu'au point de contact $x=0$.

**Étape 3 — Vérifier.**
On peut aussi étudier $e^x-1-x$ : cette fonction s'annule en $0$ et sa dérivée $e^x-1$ change de signe en $0$, donc elle est strictement positive pour $x\neq0$. La réponse est positive.

> **Conclusion.** La réponse est « oui » : l'égalité $e^x=1+x$ a lieu uniquement en $x=0$.`,
    r`**Étape 1 — Calculer la tangente en $1$.**
Pour $f(x)=x^3$, on a $f(1)=1$ et $f'(1)=3$, donc $T(x)=1+3(x-1)=3x-2$.

**Étape 2 — Résoudre l'équation.**
On résout $x^3=3x-2$, soit $x^3-3x+2=0$. Or $x^3-3x+2=(x-1)^2(x+2)$.

**Étape 3 — Conclure sur $[0;+\infty[$.**
Les solutions sont $x=1$ et $x=-2$. Comme on cherche $x\ge0$, la seule solution est $x=1$. La valeur cherchée est $1$.

> **Conclusion.** La valeur cherchée est $\boxed{1}$.`,
    r`**Étape 1 — Justifier la concavité stricte de $\ln$.**
Pour $f(x)=\ln x$, on a $f''(x)=-\frac{1}{x^2}<0$ sur $]0;+\infty[$. La fonction est donc strictement concave.

**Étape 2 — Écrire l'inégalité et chercher l'égalité.**
La tangente en $1$ est $y=0+1(x-1)=x-1$, donc $\ln x\le x-1$. L'égalité correspond au point de contact de la tangente, c'est-à-dire $x=1$.

**Étape 3 — Identifier la proposition.**
L'égalité a lieu uniquement pour $x=1$, ce qui correspond à la proposition D. En $x=e$, $\ln e=1$ alors que $e-1\neq1$.

> **Conclusion.** La bonne réponse est la proposition D : « uniquement pour $x=1$ ».`,
    r`**Étape 1 — Calculer la tangente en $0$.**
Pour $f(x)=e^x$, on a $f(0)=1$ et $f'(0)=1$, donc $f(0)+f'(0)(x-0)=1+x$.

**Étape 2 — Résoudre l'équation.**
On résout $e^x=1+x$. La fonction $e^x$ est strictement convexe sur $\mathbb{R}$, donc l'égalité avec sa tangente en $0$ n'a lieu qu'en $x=0$.

**Étape 3 — Vérifier.**
En $x=0$, $e^0=1$ et $1+0=1$ : l'égalité est bien vérifiée. La seule solution est donc $x=0$. La valeur cherchée est $0$.

> **Conclusion.** La valeur cherchée est $\boxed{0}$.`,
    r`**Étape 1 — Écrire la tangente.**
Pour $f(x)=x^3$, on a $f(1)=1$ et $f'(1)=3$, donc la tangente en $1$ est $T(x)=1+3(x-1)=3x-2$.

**Étape 2 — Résoudre $x^3=3x-2$.**
On factorise : $x^3-3x+2=(x-1)^2(x+2)$. Les solutions sont $x=1$ et $x=-2$.

**Étape 3 — Identifier la proposition.**
Sur $[0;+\infty[$, seule la solution $x=1$ convient, ce qui correspond à la proposition A. $x=2$ ne convient pas car $8\neq4$, $x=0$ non plus car $0\neq-2$.

> **Conclusion.** La bonne réponse est la proposition A : « $x=1$ seulement ».`,
    r`**Étape 1 — Calculer la dérivée seconde.**
Pour $f(x)=x^2$, on a $f'(x)=2x$ et $f''(x)=2$.

**Étape 2 — Utiliser le critère de stricte convexité.**
On a $f''(x)=2>0$ pour tout réel $x$. La fonction $f$ est donc strictement convexe sur $\mathbb{R}$.

**Étape 3 — Vérifier par l'écart à la tangente.**
Pour tout $a$, $f(x)-(f(a)+f'(a)(x-a))=(x-a)^2$, qui est nul seulement en $x=a$ et strictement positif sinon. La réponse est positive.

> **Conclusion.** La réponse est « oui » : la fonction $f(x)=x^2$ est strictement convexe sur $\mathbb{R}$.`,
    r`**Étape 1 — Vérifier A, B et C.**
A est vraie : c'est le cas d'égalité pour une fonction strictement convexe. B est vraie : $f(x)-(f(1)+f'(1)(x-1))=(x-1)^2$, nul uniquement en $x=1$. C est vraie : $e^x$ est strictement convexe et sa tangente en $0$ est $1+x$, donc l'égalité n'a lieu qu'en $x=0$.

**Étape 2 — Réfuter D.**
D est fausse : c'est précisément ce que le cas d'égalité interdit. Si l'égalité avait lieu en deux points distincts, la fonction ne serait pas strictement convexe, comme le montre $f(x)=x^3-3x+1$ avec sa tangente en $1$.

**Étape 3 — Conclure.**
Les affirmations A, B et C sont vraies, D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « si $f$ est strictement convexe sur $I$, alors pour $x\neq a$, $f(x)>f(a)+f'(a)(x-a)$ », la proposition B : « pour $f(x)=x^2$, l'égalité avec la tangente en $1$ a lieu uniquement en $x=1$ » et la proposition C : « pour $f(x)=e^x$, l'égalité $e^x=1+x$ a lieu uniquement en $x=0$ ».`,
    r`**Étape 1 — Justifier la concavité de $\sqrt{\cdot}$.**
Pour $f(x)=\sqrt{x}$, on a $f''(x)=-\frac{1}{4x\sqrt{x}}<0$ sur $]0;+\infty[$. La fonction est strictement concave et sa tangente en $4$ est $T(x)=\frac{x}{4}+1$.

**Étape 2 — Résoudre l'équation.**
On résout $\sqrt{x}=\frac{x}{4}+1$. En posant $t=\sqrt{x}\ge0$, on obtient $t=\frac{t^2}{4}+1$, soit $t^2-4t+4=0$, c'est-à-dire $(t-2)^2=0$. Donc $t=2$ et $x=4$.

**Étape 3 — Identifier la proposition.**
L'égalité a lieu uniquement pour $x=4$, ce qui correspond à la proposition C. En $x=16$, $\sqrt{16}=4$ alors que $\frac{16}{4}+1=5$.

> **Conclusion.** La bonne réponse est la proposition C : « uniquement pour $x=4$ ».`,
    r`**Étape 1 — Calculer la tangente en $3$.**
Pour $f(x)=x^2$, on a $f(3)=9$ et $f'(3)=6$, donc $T(x)=9+6(x-3)=6x-9$.

**Étape 2 — Calculer $f(5)$ et $T(5)$.**
On a $f(5)=25$ et $T(5)=6\times5-9=21$.

**Étape 3 — Calculer l'écart.**
Ainsi $f(5)-T(5)=25-21=4$, ce qui correspond à $(5-3)^2=4$. La valeur cherchée est $4$. Cet écart strictement positif confirme que la parabole est au-dessus de sa tangente en $3$ pour $x\neq3$.

> **Conclusion.** La valeur cherchée est $\boxed{4}$.`,
    r`**Étape 1 — Calculer la tangente en $1$.**
Pour $f(x)=x^3-3x+1$, on a $f(1)=1-3+1=-1$ et $f'(x)=3x^2-3$, donc $f'(1)=0$. La tangente est $T(x)=-1$.

**Étape 2 — Résoudre $f(x)=T(x)$.**
On résout $x^3-3x+1=-1$, soit $x^3-3x+2=0$. On factorise : $x^3-3x+2=(x-1)^2(x+2)$.

**Étape 3 — Identifier la proposition.**
Les solutions sont $x=1$ et $x=-2$, ce qui correspond à la proposition A. Ici $f$ n'est pas strictement convexe sur $\mathbb{R}$, ce qui explique la seconde solution.

> **Conclusion.** La bonne réponse est la proposition A : « $x=1$ et $x=-2$ ».`,
    r`**Étape 1 — Calculer les dérivées.**
Pour $f(x)=x^4$, on a $f'(x)=4x^3$ et $f''(x)=12x^2$.

**Étape 2 — Justifier la stricte convexité.**
On a $f''(x)\ge0$ sur $\mathbb{R}$, avec $f''(x)>0$ pour tout $x\neq0$. La dérivée $f'$ est strictement croissante sur $\mathbb{R}$, donc $f$ est strictement convexe sur $\mathbb{R}$.

**Étape 3 — Conclure.**
L'égalité avec une tangente n'a donc lieu qu'au point de contact. La réponse est positive.

> **Conclusion.** La réponse est « oui » : la fonction $f(x)=x^4$ est strictement convexe sur $\mathbb{R}$.`,
    r`**Étape 1 — Vérifier A et B.**
A est vraie : $T_a(x)=a^2+2a(x-a)$, donc $x^2-T_a(x)=x^2-2ax+a^2=(x-a)^2$. B est vraie : $f(a)=e^a$ et $f'(a)=e^a$, donc $T_a(x)=e^a+e^a(x-a)=e^a(1+x-a)$.

**Étape 2 — Réfuter C et vérifier D.**
C est fausse : $e^x$ est strictement convexe, l'égalité avec sa tangente en $a$ n'a lieu qu'en $x=a$. D est vraie : la tangente en $1$ à la courbe de $\ln$ est $y=0+1(x-1)=x-1$, et l'égalité $\ln x=x-1$ n'a lieu qu'en $x=1$.

**Étape 3 — Conclure.**
Les affirmations A, B et D sont vraies, C est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « pour $f(x)=x^2$ et $T_a$ sa tangente en $a$, l'écart $f(x)-T_a(x)$ vaut $(x-a)^2$ », la proposition B : « pour $f(x)=e^x$, la tangente en $a$ est $y=e^a(1+x-a)$ » et la proposition D : « pour $f(x)=\ln x$, la tangente en $1$ est $y=x-1$ et l'égalité a lieu uniquement en $x=1$ ».`,
    r`**Étape 1 — Calculer la tangente en $2$.**
Pour $f(x)=x^3$, on a $f(2)=8$ et $f'(x)=3x^2$, donc $f'(2)=12$. La tangente est $T(x)=8+12(x-2)=12x-16$.

**Étape 2 — Calculer $f(3)$ et $T(3)$.**
On a $f(3)=27$ et $T(3)=12\times3-16=20$.

**Étape 3 — Calculer l'écart.**
Ainsi $f(3)-T(3)=27-20=7$. La valeur cherchée est $7$. On vérifie que $x^3-(12x-16)=(x-2)^2(x+4)$, qui vaut bien $7$ en $x=3$.

> **Conclusion.** La valeur cherchée est $\boxed{7}$.`,
    r`**Étape 1 — Vérifier la tangente en $0$.**
Pour $f(x)=x^3-3x^2+1$, on a $f(0)=1$ et $f'(x)=3x^2-6x$, donc $f'(0)=0$. La tangente est bien $T(x)=1$.

**Étape 2 — Résoudre $f(x)=1$.**
On résout $x^3-3x^2+1=1$, soit $x^3-3x^2=0$. On factorise par $x^2$ : $x^2(x-3)=0$.

**Étape 3 — Conclure.**
Les solutions sont $x=0$ et $x=3$. L'abscisse $x\neq0$ où la courbe recoupe la tangente en $0$ est donc $x=3$.

> **Conclusion.** La valeur cherchée est $\boxed{3}$.`,
    r`**Étape 1 — Calculer l'écart.**
Pour $f(x)=x^2$ et $T_a(x)=a^2+2a(x-a)$, on a $f(x)-T_a(x)=x^2-2ax+a^2=(x-a)^2$.

**Étape 2 — Étudier le signe.**
Un carré est toujours positif ou nul, et il est nul si et seulement si $x-a=0$. Pour $x\neq a$, on a donc $(x-a)^2>0$.

**Étape 3 — Identifier la proposition.**
L'écart est strictement positif pour $x\neq a$, ce qui correspond à la proposition B. La courbe est strictement au-dessus de sa tangente, sauf au point de contact.

> **Conclusion.** La bonne réponse est la proposition B : « strictement positif ».`,
    r`**Étape 1 — Calculer l'écart.**
Pour $f(x)=x^2$ et $T_a(x)=f(a)+f'(a)(x-a)=a^2+2a(x-a)$, on a $f(x)-T_a(x)=(x-a)^2$.

**Étape 2 — Étudier le cas $x\neq a$.**
Si $x\neq a$, alors $x-a\neq0$, donc $(x-a)^2>0$. Ainsi $f(x)-T_a(x)>0$, c'est-à-dire $f(x)>f(a)+f'(a)(x-a)$.

**Étape 3 — Conclure.**
L'inégalité stricte est bien vérifiée pour tout $x\neq a$. La réponse est positive. Elle traduit la stricte convexité de $x^2$.

> **Conclusion.** La réponse est « oui » : pour $x\neq a$, on a $f(x)>f(a)+f'(a)(x-a)$ pour $f(x)=x^2$.`,
    r`**Étape 1 — Vérifier A et C.**
A est vraie : $f(3)=27-27+1=1$ et la tangente en $0$ est $y=1$, donc la courbe recoupe la tangente en $x=3$. C est vraie : $f(x)-(f(a)+f'(a)(x-a))=x^2-a^2-2a(x-a)=(x-a)^2$.

**Étape 2 — Réfuter B et vérifier D.**
B est fausse : $f''(x)=6x-6$ change de signe en $1$, donc $f$ n'est pas convexe sur $\mathbb{R}$. D est vraie : c'est le cas d'égalité pour les fonctions strictement convexes, l'égalité ne peut avoir lieu qu'au point de contact.

**Étape 3 — Conclure.**
Les affirmations A, C et D sont vraies, B est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « soit $f(x)=x^3-3x^2+1$ : la tangente en $0$ est $y=1$ et la courbe la recoupe en $x=3$ », la proposition C : « pour $f(x)=x^2$, on a $f(x)-(f(a)+f'(a)(x-a))=(x-a)^2$ » et la proposition D : « une fonction strictement convexe sur $I$ ne peut pas avoir d'égalité avec l'une de ses tangentes en deux points distincts de $I$ ».`,
    r`**Étape 1 — Reconnaître une inégalité de tangente.**
La fonction $f(x)=x^4$ est strictement convexe sur $\mathbb{R}$ et sa tangente en $1$ est $T(x)=f(1)+f'(1)(x-1)=1+4(x-1)=4x-3$.

**Étape 2 — Écrire l'équation.**
L'équation $x^4=4x-3$ équivaut à $f(x)=T(x)$, c'est-à-dire à l'égalité entre une fonction strictement convexe et sa tangente en $1$.

**Étape 3 — Utiliser le cas d'égalité.**
Cette égalité n'a lieu qu'au point de contact $x=1$. On peut le vérifier par factorisation : $x^4-4x+3=(x-1)^2(x^2+2x+3)$, et $x^2+2x+3>0$ pour tout réel $x$. La solution est $x=1$.

> **Conclusion.** La valeur cherchée est $\boxed{1}$.`,
  ],
  "tle-derivation-convexite-p4-s2": [
    r`**Étape 1 — Identifier la corde.**
La corde joignant les points de la courbe d'abscisses $0$ et $2$ a pour équation $C(x)=2x$.

**Étape 2 — Calculer la valeur demandée.**
En $x=1$, on obtient $C(1)=2\times1=2$.

**Étape 3 — Vérifier la cohérence.**
On a $f(1)=1\le C(1)=2$ : la courbe de $x^2$, convexe, est bien en dessous de sa corde sur $[0;2]$. La valeur cherchée est $2$.

> **Conclusion.** La valeur cherchée est $\boxed{2}$.`,
    r`**Étape 1 — Rappeler le corollaire.**
Si $f$ est convexe sur $I$, alors pour tous $a<b$ dans $I$ et tout $x\in[a;b]$, la courbe est en dessous de la corde joignant les points d'abscisses $a$ et $b$ : $f(x)\le f(a)+\frac{f(b)-f(a)}{b-a}(x-a)$.

**Étape 2 — Identifier la proposition.**
Le second membre est l'équation de la corde. L'inégalité correcte est donc celle de la proposition D.

**Étape 3 — Éliminer les distracteurs.**
A donne le sens concave. B est fausse car le facteur est $(a-x)$ au lieu de $(x-a)$. C impose l'égalité pour tout $x$, ce qui n'est vrai que pour une fonction affine.

> **Conclusion.** La bonne réponse est la proposition D : « $f(x)\le f(a)+\frac{f(b)-f(a)}{b-a}(x-a)$ ».`,
    r`**Étape 1 — Reconnaître la convexité.**
La fonction $f(x)=x^2$ est convexe sur $\mathbb{R}$ car $f''(x)=2>0$. Le corollaire de l'inégalité des cordes s'applique sur $[0;2]$.

**Étape 2 — Calculer la corde.**
La corde passe par $(0;0)$ et $(2;4)$, elle a donc pour équation $C(x)=2x$. Pour tout $x\in[0;2]$, on a $f(x)-C(x)=x^2-2x=x(x-2)\le0$.

**Étape 3 — Conclure.**
Ainsi $f(x)\le C(x)$ sur $[0;2]$ : la corde est au-dessus de la courbe. La réponse est positive.

> **Conclusion.** La réponse est « oui » : la corde joignant les points d'abscisses $0$ et $2$ est au-dessus de la courbe de $f(x)=x^2$ sur $[0;2]$.`,
    r`**Étape 1 — Calculer les ordonnées.**
Pour $f(x)=x^2$, on a $f(1)=1$ et $f(3)=9$.

**Étape 2 — Appliquer la formule de la pente.**
Le coefficient directeur de la corde joignant $(1;1)$ et $(3;9)$ est $\frac{f(3)-f(1)}{3-1}=\frac{9-1}{2}$.

**Étape 3 — Calculer.**
On obtient $\frac{8}{2}=4$. La corde a pour équation $y=4x-3$ et passe bien par $(1;1)$ et $(3;9)$. La pente cherchée est $4$.

> **Conclusion.** La valeur cherchée est $\boxed{4}$.`,
    r`**Étape 1 — Rappeler le corollaire.**
Si $f$ est concave sur $I$, les inégalités des cordes sont renversées : pour $a<b$ et $x\in[a;b]$, la courbe est au-dessus de la corde, soit $f(x)\ge f(a)+\frac{f(b)-f(a)}{b-a}(x-a)$.

**Étape 2 — Identifier la proposition.**
Pour une fonction concave, la courbe est au-dessus de la corde : $f(x)\ge f(a)+\frac{f(b)-f(a)}{b-a}(x-a)$. Cela correspond à la proposition C.

**Étape 3 — Vérifier sur un exemple.**
Pour $f(x)=\sqrt{x}$ concave, la corde entre $0$ et $4$ est $y=\frac{x}{2}$. En $x=1$, $\sqrt1=1\ge\frac12$ : la courbe est bien au-dessus de la corde. La proposition C est la bonne.

> **Conclusion.** La bonne réponse est la proposition C : « $f(x)\ge f(a)+\frac{f(b)-f(a)}{b-a}(x-a)$ ».`,
    r`**Étape 1 — Identifier la corde.**
La corde joignant les points d'abscisses $0$ et $4$ de la courbe de $\sqrt{x}$ a pour équation $C(x)=\frac{x}{2}$.

**Étape 2 — Calculer la valeur en $1$.**
On remplace $x$ par $1$ : $C(1)=\frac{1}{2}=0{,}5$.

**Étape 3 — Vérifier la position.**
On a $f(1)=\sqrt1=1\ge C(1)=0{,}5$ : la courbe de $\sqrt{x}$, concave, est bien au-dessus de sa corde. La valeur cherchée est $0{,}5$.

> **Conclusion.** La valeur cherchée est $\boxed{0{,}5}$.`,
    r`**Étape 1 — Utiliser la concavité de $\sqrt{\cdot}$.**
La fonction $\sqrt{x}$ est concave sur $[0;+\infty[$. Pour $a<b$, l'inégalité des cordes renversée donne $f(x)\ge$ l'ordonnée de la corde.

**Étape 2 — Prendre le milieu.**
Avec $x=\frac{a+b}{2}$, la corde vaut $\frac{f(a)+f(b)}{2}=\frac{\sqrt a+\sqrt b}{2}$. Donc $\sqrt{\frac{a+b}{2}}\ge\frac{\sqrt a+\sqrt b}{2}$.

**Étape 3 — Identifier la proposition.**
Cette inégalité correspond à la proposition B. A donne le sens inverse, C et D sont fausses car $\sqrt{a+b}$ n'est pas égal à $\sqrt a+\sqrt b$ en général.

> **Conclusion.** La bonne réponse est la proposition B : « $\sqrt{\frac{a+b}{2}}\ge\frac{\sqrt a+\sqrt b}{2}$ ».`,
    r`**Étape 1 — Calculer la dérivée seconde.**
Pour $f(x)=\sqrt{x}$, on a $f'(x)=\frac{1}{2\sqrt{x}}$ et $f''(x)=-\frac{1}{4x\sqrt{x}}$.

**Étape 2 — Étudier le signe.**
Sur $]0;+\infty[$, on a $x>0$ et $\sqrt{x}>0$, donc $f''(x)<0$. La fonction est donc concave sur $]0;+\infty[$.

**Étape 3 — Conclure.**
Une fonction concave n'est pas convexe sur $[0;+\infty[$. La réponse est négative. Sa courbe est en dessous de ses tangentes et au-dessus de ses cordes.

> **Conclusion.** La réponse est « non » : la fonction $f(x)=\sqrt{x}$ est concave et non convexe sur $[0;+\infty[$.`,
    r`**Étape 1 — Vérifier A et B.**
A est vraie : pour une fonction convexe, la courbe est en dessous de ses cordes. B est vraie : pour une fonction concave, la courbe est au-dessus de ses cordes.

**Étape 2 — Réfuter C et vérifier D.**
C est fausse : la corde d'une fonction convexe est au-dessus de la courbe, pas en dessous. D est vraie : c'est la seconde inégalité du corollaire, $\frac{f(x)-f(a)}{x-a}\le\frac{f(b)-f(a)}{b-a}$ pour $a<x<b$.

**Étape 3 — Conclure.**
Les affirmations A, B et D sont vraies, C est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « si $f$ est convexe sur $I$ et $a<b$ dans $I$, alors la courbe est en dessous de la corde joignant les points d'abscisses $a$ et $b$ », la proposition B : « si $f$ est concave sur $I$ et $a<b$ dans $I$, alors la courbe est au-dessus de la corde joignant les points d'abscisses $a$ et $b$ » et la proposition D : « pour $f$ convexe et $a<x<b$, on a $\frac{f(x)-f(a)}{x-a}\le\frac{f(b)-f(a)}{b-a}$ ».`,
    r`**Étape 1 — Calculer les ordonnées.**
Pour $f(x)=x^2$, on a $f(0)=0$ et $f(2)=4$. La corde passe donc par $(0;0)$ et $(2;4)$.

**Étape 2 — Calculer son coefficient directeur.**
La pente vaut $\frac{f(2)-f(0)}{2-0}=\frac{4-0}{2}=2$. La corde a donc pour équation $y=2x$, car elle passe par l'origine.

**Étape 3 — Identifier la proposition.**
L'équation est $y=2x$, ce qui correspond à la proposition A. B et C sont fausses car la pente n'est ni $1$ ni $4$, D est fausse car la corde passe par l'origine.

> **Conclusion.** La bonne réponse est la proposition A : « $y=2x$ ».`,
    r`**Étape 1 — Calculer les ordonnées.**
Pour $f(x)=x^3$, on a $f(1)=1$ et $f(2)=8$. La corde passe par $(1;1)$ et $(2;8)$.

**Étape 2 — Écrire l'équation de la corde.**
Sa pente vaut $\frac{8-1}{2-1}=7$, donc $C(x)=1+7(x-1)=7x-6$.

**Étape 3 — Calculer en $x=1{,}5$.**
On obtient $C(1{,}5)=7\times1{,}5-6=10{,}5-6=4{,}5$. On vérifie que $f(1{,}5)=3{,}375\le4{,}5$.

> **Conclusion.** La valeur cherchée est $\boxed{4{,}5}$.`,
    r`**Étape 1 — Calculer les trois pentes.**
Pour $f(x)=x^2$, $a=1$, $x=2$, $b=3$ : $\frac{f(x)-f(a)}{x-a}=\frac{4-1}{1}=3$, $\frac{f(b)-f(a)}{b-a}=\frac{9-1}{2}=4$ et $\frac{f(b)-f(x)}{b-x}=\frac{9-4}{1}=5$.

**Étape 2 — Appliquer l'encadrement du corollaire.**
Pour $f$ convexe et $a<x<b$, on a $\frac{f(x)-f(a)}{x-a}\le\frac{f(b)-f(a)}{b-a}\le\frac{f(b)-f(x)}{b-x}$.

**Étape 3 — Identifier la proposition.**
On obtient $3\le4\le5$, ce qui correspond à la proposition B. Les autres propositions inversent l'ordre des pentes.

> **Conclusion.** La bonne réponse est la proposition B : « $3\le 4\le 5$ ».`,
    r`**Étape 1 — Écrire la corde.**
Pour $f(x)=x^2$ sur $[0;2]$, la corde joignant $(0;0)$ et $(2;4)$ a pour équation $C(x)=2x$.

**Étape 2 — Comparer en $x=1$.**
On a $f(1)=1$ et $C(1)=2$. Donc $f(1)=1\le C(1)=2$.

**Étape 3 — Conclure.**
La courbe est bien en dessous de la corde en $x=1$. La réponse est positive. On peut vérifier que $x^2-2x=x(x-2)\le0$ sur $[0;2]$.

> **Conclusion.** La réponse est « oui » : pour $f(x)=x^2$, la courbe est en dessous de la corde joignant les points d'abscisses $0$ et $2$.`,
    r`**Étape 1 — Réfuter A et vérifier B.**
A est fausse : la corde entre $(0;0)$ et $(2;4)$ a pour pente $\frac{4-0}{2-0}=2$, donc pour équation $y=2x$ et non $y=x$. B est vraie : c'est bien l'équation $y=2x$.

**Étape 2 — Vérifier C et D.**
C est vraie : pour une fonction concave, la courbe est au-dessus de toutes ses cordes. D est vraie : $f(1)=1$ et la corde vaut $C(1)=2$, donc $f(1)\le2$.

**Étape 3 — Conclure.**
Les affirmations B, C et D sont vraies, A est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition B : « pour $f(x)=x^2$, la corde entre $(0;0)$ et $(2;4)$ a pour équation $y=2x$ », la proposition C : « pour $f(x)=\sqrt{x}$ concave, la courbe est au-dessus de ses cordes » et la proposition D : « pour $f(x)=x^2$ convexe, $f(1)\le 2$ où $2$ est la valeur en $1$ de la corde entre $0$ et $2$ ».`,
    r`**Étape 1 — Identifier la corde.**
Pour $f(x)=\sqrt{x}$ sur $[0;16]$, la corde joignant $(0;0)$ et $(16;4)$ a pour équation $C(x)=\frac{x}{4}$.

**Étape 2 — Calculer en $x=9$.**
On obtient $C(9)=\frac{9}{4}=2{,}25$.

**Étape 3 — Vérifier la position.**
On a $f(9)=\sqrt9=3\ge2{,}25$ : la courbe de $\sqrt{x}$, concave, est bien au-dessus de sa corde. La valeur cherchée est $2{,}25$.

> **Conclusion.** La valeur cherchée est $\boxed{2{,}25}$.`,
    r`**Étape 1 — Écrire la corde.**
Pour $f(x)=x^3$ sur $[0;2]$, les points sont $(0;0)$ et $(2;8)$. La corde a pour pente $\frac{8-0}{2-0}=4$, donc $C(x)=4x$.

**Étape 2 — Calculer $C(1)$ et $f(1)$.**
On a $C(1)=4\times1=4$ et $f(1)=1^3=1$.

**Étape 3 — Calculer l'écart.**
Ainsi $C(1)-f(1)=4-1=3$, qui est strictement positif. La courbe de $x^3$, convexe sur $[0;2]$, est bien en dessous de sa corde.

> **Conclusion.** La valeur cherchée est $\boxed{3}$.`,
    r`**Étape 1 — Utiliser la concavité de $\sqrt{\cdot}$.**
La fonction $\sqrt{x}$ est concave sur $[0;+\infty[$. Pour $a<b$ et $x\in[a;b]$, la courbe est au-dessus de la corde joignant les points d'abscisses $a$ et $b$.

**Étape 2 — Appliquer avec $a=0$ et $b=16$.**
La corde a pour équation $y=\frac{x}{4}$. La concavité donne donc $\sqrt{x}\ge\frac{x}{4}$ pour tout $x\in[0;16]$.

**Étape 3 — Identifier la proposition.**
L'inégalité $\sqrt{x}\ge\frac{x}{4}$ correspond à la proposition C. A donne le sens inverse, B est fausse car $\frac{x}{4}+1$ est au-dessus de la corde, D est fausse car il n'y a pas égalité pour tout $x$.

> **Conclusion.** La bonne réponse est la proposition C : « $\sqrt{x}\ge\frac{x}{4}$ ».`,
    r`**Étape 1 — Rappeler le corollaire.**
Pour une fonction concave sur $I$, et pour $a<b$ dans $I$, la courbe est au-dessus de la corde joignant les points d'abscisses $a$ et $b$.

**Étape 2 — Appliquer à $\ln$.**
La fonction $\ln$ est concave sur $]0;+\infty[$ car $(\ln)''(x)=-\frac{1}{x^2}<0$. Pour tous $0<a<b$ et tout $x\in[a;b]$, on a donc $\ln x\ge$ l'ordonnée de la corde.

**Étape 3 — Conclure.**
La courbe de $\ln$ est bien au-dessus de toutes ses cordes. La réponse est positive. Cette propriété est équivalente à la concavité de $\ln$.

> **Conclusion.** La réponse est « oui » : la courbe de $f(x)=\ln x$, concave, est au-dessus de la corde joignant deux points de sa courbe.`,
    r`**Étape 1 — Vérifier A et B.**
A est vraie : pour une fonction concave, l'inégalité des cordes est renversée, la courbe est au-dessus de la corde. B est vraie : $\ln$ est concave sur $]0;+\infty[$, donc sa courbe est au-dessus de la corde joignant les points d'abscisses $a$ et $b$.

**Étape 2 — Vérifier C et réfuter D.**
C est vraie : pour $f(x)=x^2$ convexe et $a<x<b$, l'inégalité des pentes donne $\frac{f(x)-f(a)}{x-a}\le\frac{f(b)-f(a)}{b-a}$. D est fausse : elle donne l'inégalité inverse, ce qui contredit le corollaire.

**Étape 3 — Conclure.**
Les affirmations A, B et C sont vraies, D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « si $f$ est concave sur $I$, alors pour $a<b$ et $x\in[a;b]$, $f(x)\ge f(a)+\frac{f(b)-f(a)}{b-a}(x-a)$ », la proposition B : « pour $f(x)=\ln x$ et $0<a<b$, la courbe est au-dessus de la corde joignant les points d'abscisses $a$ et $b$ » et la proposition C : « pour $f(x)=x^2$ et $a<x<b$, on a $\frac{f(x)-f(a)}{x-a}\le\frac{f(b)-f(a)}{b-a}$ ».`,
    r`**Étape 1 — Écrire la corde.**
Pour $f(x)=x^4$ sur $[0;1]$, la corde joignant $(0;0)$ et $(1;1)$ a pour équation $C(x)=x$.

**Étape 2 — Calculer les deux valeurs en $x=\frac12$.**
On a $C\left(\frac12\right)=\frac12$ et $f\left(\frac12\right)=\left(\frac12\right)^4=\frac{1}{16}$.

**Étape 3 — Calculer l'écart.**
Ainsi $C\left(\frac12\right)-f\left(\frac12\right)=\frac12-\frac{1}{16}=\frac{8}{16}-\frac{1}{16}=\frac{7}{16}=0{,}4375$. La valeur cherchée est $0{,}4375$.

> **Conclusion.** La valeur cherchée est $\boxed{0{,}4375}$.`,
  ],
  "tle-derivation-convexite-p5-s0": [
    r`**Étape 1 — Calculer les deux premières dérivées.**
Pour $f(x)=x^3$, on a $f'(x)=3x^2$ puis $f''(x)=6x$.

**Étape 2 — Étudier le signe de $f''$.**
La dérivée seconde $f''(x)=6x$ s'annule en $x=0$, est strictement négative pour $x<0$ et strictement positive pour $x>0$. Elle change donc de signe en $0$.

**Étape 3 — Conclure.**
La courbe admet un point d'inflexion d'abscisse $0$, le point origine $O(0;0)$. La valeur cherchée est $0$.

> **Conclusion.** La valeur cherchée est $\boxed{0}$.`,
    r`**Étape 1 — Rappeler la définition.**
Soit $f$ deux fois dérivable sur $I$ et $a\in I$. Le point $A(a;f(a))$ est un point d'inflexion si $f''$ change de signe en $a$ : un signe strict d'un côté de $a$, le signe contraire de l'autre.

**Étape 2 — Identifier la proposition.**
La définition exige à la fois $f''(a)=0$ et un changement de signe de $f''$ en $a$, ce qui correspond à la proposition A.

**Étape 3 — Éliminer les distracteurs.**
B est faux car $f''(a)=0$ sans changement de signe ne suffit pas, comme le montre $f(x)=x^4$ en $0$. C et D sont faux car ni $f'(a)=0$ ni un changement de signe de $f$ ne caractérisent l'inflexion.

> **Conclusion.** La bonne réponse est la proposition A : « $f''$ s'annule en changeant de signe en $a$ ».`,
    r`**Étape 1 — Calculer la dérivée seconde.**
Pour $f(x)=x^3$, on a $f'(x)=3x^2$ et $f''(x)=6x$.

**Étape 2 — Étudier le signe en $0$.**
Pour $x<0$, $f''(x)<0$ et pour $x>0$, $f''(x)>0$. La dérivée seconde change bien de signe en $0$.

**Étape 3 — Conclure.**
La courbe passe de la concavité à la convexité en $0$ : elle admet un point d'inflexion en $0$, de coordonnées $(0;0)$. La réponse est positive.

> **Conclusion.** La réponse est « oui » : la courbe de $f(x)=x^3$ admet un point d'inflexion en $0$.`,
    r`**Étape 1 — Calculer la dérivée seconde.**
Pour $f(x)=x^3-3x^2+1$, on a $f'(x)=3x^2-6x$ puis $f''(x)=6x-6=6(x-1)$.

**Étape 2 — Étudier le signe de $f''$.**
On a $f''(x)<0$ pour $x<1$ et $f''(x)>0$ pour $x>1$. La dérivée seconde s'annule en changeant de signe en $x=1$.

**Étape 3 — Conclure.**
La courbe admet un point d'inflexion d'abscisse $1$, le point $A(1;-1)$. La valeur cherchée est $1$.

> **Conclusion.** La valeur cherchée est $\boxed{1}$.`,
    r`**Étape 1 — Calculer la dérivée seconde.**
Pour $f(x)=x^3$, on a $f'(x)=3x^2$ et $f''(x)=6x$.

**Étape 2 — Étudier le signe.**
La fonction $f''(x)=6x$ est négative pour $x<0$ et positive pour $x>0$ : elle change de signe en $0$.

**Étape 3 — Identifier la proposition.**
La dérivée seconde change de signe en $0$, ce qui correspond à la proposition B. A est faux car $f''$ est négative à gauche de $0$, C est faux car $f''(0)=0$ et D est faux car $f''$ n'est pas constante.

> **Conclusion.** La bonne réponse est la proposition B : « change de signe en $0$ ».`,
    r`**Étape 1 — Calculer la dérivée seconde.**
Pour $f(x)=x^3-6x^2+1$, on a $f'(x)=3x^2-12x$ puis $f''(x)=6x-12$.

**Étape 2 — Résoudre $f''(x)=0$.**
On résout $6x-12=0$, ce qui donne $x=2$. Comme $f''(x)=6(x-2)$, elle est négative pour $x<2$ et positive pour $x>2$ : elle change de signe en $2$.

**Étape 3 — Conclure.**
La courbe admet un point d'inflexion d'abscisse $2$. La valeur cherchée est $2$.

> **Conclusion.** La valeur cherchée est $\boxed{2}$.`,
    r`**Étape 1 — Calculer la première dérivée.**
Pour $f(x)=x e^{-x}$, la dérivée du produit donne $f'(x)=e^{-x}+x(-e^{-x})=(1-x)e^{-x}$.

**Étape 2 — Calculer la dérivée seconde.**
On dérive $f'$ : $f''(x)=-e^{-x}+(1-x)(-e^{-x})=(x-2)e^{-x}$.

**Étape 3 — Identifier la proposition.**
L'expression obtenue est $f''(x)=(x-2)e^{-x}$, ce qui correspond à la proposition C. A et B sont fausses car elles oublient un terme, D est fausse car le signe de $x-2$ serait inversé.

> **Conclusion.** La bonne réponse est la proposition C : « $(x-2)e^{-x}$ ».`,
    r`**Étape 1 — Déterminer les points d'inflexion de $x^3$.**
Pour $f(x)=x^3$, on a $f''(x)=6x$, qui change de signe en $0$. Le seul point d'inflexion est donc $O(0;0)$.

**Étape 2 — Comparer l'ordonnée à $1$.**
L'unique point d'inflexion a pour ordonnée $f(0)=0$, et non $1$. Le point $(1;1)$ est sur la courbe mais $f''(1)=6\neq0$.

**Étape 3 — Conclure.**
La courbe n'admet aucun point d'inflexion d'ordonnée $1$. La réponse est négative.

> **Conclusion.** La réponse est « non » : la courbe de $f(x)=x^3$ n'admet pas de point d'inflexion d'ordonnée $1$.`,
    r`**Étape 1 — Vérifier A.**
A est vraie : un point d'inflexion est le point où la courbe change de convexité, donc où $f''$ change de signe.

**Étape 2 — Vérifier B et C, réfuter D.**
B est vraie : le changement de signe de $f''$ en $a$ est exactement la définition d'un point d'inflexion d'abscisse $a$. C est vraie : si $f''(a)=0$ sans changement de signe, la convexité ne change pas, donc il n'y a pas d'inflexion. D est fausse : le contre-exemple $f(x)=x^4$ en $0$ montre que $f''(a)=0$ ne suffit pas.

**Étape 3 — Conclure.**
Les affirmations A, B et C sont vraies, D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « un point d'inflexion correspond à un changement de convexité », la proposition B : « si $f''$ change de signe en $a$, alors $f$ admet un point d'inflexion d'abscisse $a$ » et la proposition C : « si $f''(a)=0$ sans changement de signe, il n'y a pas de point d'inflexion en $a$ ».`,
    r`**Étape 1 — Trouver l'abscisse du point d'inflexion.**
Pour $f(x)=x^3-3x^2+1$, on a $f''(x)=6x-6=6(x-1)$, qui change de signe en $x=1$.

**Étape 2 — Calculer l'ordonnée.**
On a $f(1)=1^3-3\times1^2+1=1-3+1=-1$. Le point d'inflexion est donc $A(1;-1)$.

**Étape 3 — Identifier la proposition.**
Les coordonnées $(1;-1)$ correspondent à la proposition D. Le point $(1;1)$ est faux car $f(1)=-1$, et $(2;-3)$ n'est pas un point d'inflexion.

> **Conclusion.** La bonne réponse est la proposition D : « $(1;-1)$ ».`,
    r`**Étape 1 — Calculer la dérivée seconde.**
Pour $f(x)=x^3-6x^2+5x-1$, on a $f'(x)=3x^2-12x+5$ puis $f''(x)=6x-12=6(x-2)$.

**Étape 2 — Déterminer l'abscisse.**
La dérivée seconde s'annule en changeant de signe en $x=2$. Le point d'inflexion a donc pour abscisse $2$.

**Étape 3 — Calculer l'ordonnée.**
On remplace $x$ par $2$ : $f(2)=2^3-6\times2^2+5\times2-1=8-24+10-1=-7$. L'ordonnée cherchée est $-7$.

> **Conclusion.** La valeur cherchée est $\boxed{-7}$.`,
    r`**Étape 1 — Calculer la dérivée seconde.**
Pour $f(x)=x e^{-x}$, on a $f'(x)=(1-x)e^{-x}$ puis $f''(x)=(x-2)e^{-x}$.

**Étape 2 — Étudier le signe.**
Comme $e^{-x}>0$ pour tout réel $x$, $f''(x)$ a le signe de $x-2$. Elle est négative pour $x<2$ et positive pour $x>2$ : elle change de signe en $x=2$.

**Étape 3 — Identifier la proposition.**
Le point d'inflexion a pour abscisse $x=2$, ce qui correspond à la proposition A. $x=1$ annule $f'$ mais pas $f''$, $x=0$ ne convient pas.

> **Conclusion.** La bonne réponse est la proposition A : « $x=2$ ».`,
    r`**Étape 1 — Déterminer les points d'inflexion de $x^3$.**
Pour $f(x)=x^3$, on a $f''(x)=6x$, qui s'annule en changeant de signe en $x=0$ uniquement.

**Étape 2 — Examiner l'abscisse.**
Le seul point d'inflexion est $O(0;0)$, d'abscisse $0$. Il n'existe donc aucun point d'inflexion d'abscisse strictement positive.

**Étape 3 — Conclure.**
La réponse est négative. Par exemple, en $x=1$, $f''(1)=6\neq0$ : le point $(1;1)$ n'est pas un point d'inflexion.

> **Conclusion.** La réponse est « non » : la courbe de $f(x)=x^3$ n'admet pas de point d'inflexion d'abscisse strictement positive.`,
    r`**Étape 1 — Vérifier A et B.**
A est vraie : pour $f(x)=x^3-3x^2+1$, $f''(x)=6x-6=6(x-1)$ s'annule en changeant de signe en $1$. B est vraie : $f(1)=1-3+1=-1$, donc le point d'inflexion est $A(1;-1)$.

**Étape 2 — Réfuter C et vérifier D.**
C est fausse : pour $f(x)=\sin x$, on a $f'(x)=\cos x$ et $f''(x)=-\sin x$, et non $\sin x$. D est vraie : $f''(x)=-\sin x$ change de signe en chaque $k\pi$, donc les points $(k\pi;0)$ sont des points d'inflexion.

**Étape 3 — Conclure.**
Les affirmations A, B et D sont vraies, C est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « pour $f(x)=x^3-3x^2+1$, $f''(x)=6(x-1)$ s'annule en changeant de signe en $1$ », la proposition B : « pour $f(x)=x^3-3x^2+1$, le point d'inflexion est $A(1;-1)$ » et la proposition D : « pour $f(x)=\sin x$, les points $(k\pi;0)$ avec $k\in\mathbb{Z}$ sont des points d'inflexion ».`,
    r`**Étape 1 — Calculer la dérivée seconde.**
Pour $f(x)=2x^3-3x^2+6x-1$, on a $f'(x)=6x^2-6x+6$ puis $f''(x)=12x-6$.

**Étape 2 — Résoudre $f''(x)=0$.**
On résout $12x-6=0$, ce qui donne $x=\frac12$. Comme $f''(x)=12\left(x-\frac12\right)$, elle change de signe en $\frac12$.

**Étape 3 — Calculer l'ordonnée.**
On a $f\left(\frac12\right)=2\times\frac18-3\times\frac14+6\times\frac12-1=\frac14-\frac34+3-1=\frac32=1{,}5$. L'ordonnée cherchée est $1{,}5$.

> **Conclusion.** La valeur cherchée est $\boxed{1{,}5}$.`,
    r`**Étape 1 — Calculer la dérivée seconde.**
Pour $f(x)=x^4-2x^3$, on a $f'(x)=4x^3-6x^2$ puis $f''(x)=12x^2-12x=12x(x-1)$.

**Étape 2 — Étudier le signe de $f''$.**
Le produit $x(x-1)$ est positif sur $]-\infty;0[$, négatif sur $]0;1[$ et positif sur $]1;+\infty[$. La dérivée seconde change donc de signe en $x=0$ et en $x=1$.

**Étape 3 — Conclure.**
La courbe admet deux points d'inflexion, d'abscisses $0$ et $1$. Le nombre cherché est $2$.

> **Conclusion.** La valeur cherchée est $\boxed{2}$.`,
    r`**Étape 1 — Calculer la dérivée seconde.**
Pour $f(x)=x^4-2x^3$, on a $f'(x)=4x^3-6x^2$ puis $f''(x)=12x^2-12x=12x(x-1)$.

**Étape 2 — Déterminer les changements de signe.**
La dérivée seconde s'annule en $x=0$ et $x=1$. Elle est positive pour $x<0$, négative pour $0<x<1$ et positive pour $x>1$ : elle change de signe en $0$ et en $1$.

**Étape 3 — Identifier la proposition.**
Les abscisses des points d'inflexion sont $x=0$ et $x=1$, ce qui correspond à la proposition B. $x=2$ n'est pas solution de $f''(x)=0$.

> **Conclusion.** La bonne réponse est la proposition B : « $x=0$ et $x=1$ ».`,
    r`**Étape 1 — Calculer la dérivée seconde.**
Pour $f(x)=x e^{-x}$, on a $f'(x)=(1-x)e^{-x}$ puis $f''(x)=(x-2)e^{-x}$.

**Étape 2 — Étudier le signe en $2$.**
Comme $e^{-x}>0$, $f''(x)$ a le signe de $x-2$ : elle est négative pour $x<2$ et positive pour $x>2$. Elle change donc de signe en $2$.

**Étape 3 — Conclure.**
La courbe admet bien un point d'inflexion d'abscisse $2$, de coordonnées $(2;2e^{-2})$. La réponse est positive.

> **Conclusion.** La réponse est « oui » : la courbe de $f(x)=x e^{-x}$ admet un point d'inflexion d'abscisse $2$.`,
    r`**Étape 1 — Vérifier A et C.**
A est vraie : $f''(x)=12x^2-12x=12x(x-1)$. C est vraie : $f''(x)=(x-2)e^{-x}$ et $e^{-x}>0$, donc $f''$ a le signe de $x-2$.

**Étape 2 — Réfuter B et vérifier D.**
B est fausse : $f''$ change de signe en $0$ et en $1$, donc la courbe admet deux points d'inflexion et non un seul. D est vraie : $f''$ change de signe en $2$, donc le point d'inflexion de la courbe de $x e^{-x}$ a pour abscisse $2$.

**Étape 3 — Conclure.**
Les affirmations A, C et D sont vraies, B est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « pour $f(x)=x^4-2x^3$, $f''(x)=12x(x-1)$ », la proposition C : « pour $f(x)=x e^{-x}$, $f''(x)=(x-2)e^{-x}$ a le signe de $x-2$ » et la proposition D : « pour $f(x)=x e^{-x}$, le point d'inflexion a pour abscisse $2$ ».`,
    r`**Étape 1 — Calculer la dérivée seconde.**
Pour $f(x)=(x^2+1)e^{-x}$, on a $f'(x)=2x e^{-x}-(x^2+1)e^{-x}=(-x^2+2x-1)e^{-x}$. En dérivant à nouveau, on obtient $f''(x)=(-2x+2)e^{-x}+(x^2-2x+1)e^{-x}=(x-1)(x-3)e^{-x}$.

**Étape 2 — Étudier le signe.**
Comme $e^{-x}>0$, $f''(x)$ a le signe du produit $(x-1)(x-3)$ : positif pour $x<1$, négatif pour $1<x<3$ et positif pour $x>3$. Elle change de signe en $1$ et en $3$.

**Étape 3 — Conclure.**
Les points d'inflexion ont pour abscisses $1$ et $3$. Leur somme vaut $1+3=4$.

> **Conclusion.** La valeur cherchée est $\boxed{4}$.`,
  ],
  "tle-derivation-convexite-p5-s1": [
    r`**Étape 1 — Déterminer la tangente en $0$.**
Pour $f(x)=x^3$, on a $f(0)=0$ et $f'(x)=3x^2$, donc $f'(0)=0$. La tangente est $T(x)=0$, c'est-à-dire l'axe des abscisses.

**Étape 2 — Calculer $f(2)$ et $T(2)$.**
On a $f(2)=2^3=8$ et $T(2)=0$.

**Étape 3 — Calculer l'écart.**
Ainsi $f(2)-T(2)=8-0=8$, valeur strictement positive. En $x=2>0$, la courbe est bien au-dessus de sa tangente.

> **Conclusion.** La valeur cherchée est $\boxed{8}$.`,
    r`**Étape 1 — Utiliser la convexité de part et d'autre de $a$.**
Si $f''\le0$ sur $]a-\alpha;a[$, alors $f$ est concave à gauche de $a$, donc sa courbe est en dessous de sa tangente en $a$.

**Étape 2 — Utiliser le membre de droite.**
Si $f''\ge0$ sur $]a;a+\alpha[$, alors $f$ est convexe à droite de $a$, donc sa courbe est au-dessus de sa tangente en $a$.

**Étape 3 — Identifier la proposition.**
La courbe est donc en dessous de sa tangente à gauche et au-dessus à droite : elle traverse la tangente en $A$. Cela correspond à la proposition C.

> **Conclusion.** La bonne réponse est la proposition C : « la courbe est en dessous de sa tangente à gauche et au-dessus à droite ».`,
    r`**Étape 1 — Calculer la dérivée seconde.**
Pour $f(x)=x^3$, on a $f'(x)=3x^2$ et $f''(x)=6x$, qui change de signe en $0$. La tangente en $0$ est $y=0$.

**Étape 2 — Étudier le signe de l'écart.**
L'écart entre la courbe et la tangente est $f(x)-0=x^3$. Pour $x<0$, $x^3<0$ et pour $x>0$, $x^3>0$.

**Étape 3 — Conclure.**
L'écart change de signe en $0$ : la courbe passe de l'autre côté de sa tangente. La courbe traverse donc sa tangente en $0$. La réponse est positive.

> **Conclusion.** La réponse est « oui » : la courbe de $f(x)=x^3$ traverse sa tangente en $0$.`,
    r`**Étape 1 — Calculer la tangente au point d'inflexion.**
Pour $f(x)=x^3-3x^2+1$, le point d'inflexion est d'abscisse $1$, avec $f(1)=1-3+1=-1$. Comme $f'(x)=3x^2-6x$, on a $f'(1)=3-6=-3$. La tangente est donc $T(x)=-1-3(x-1)=-3x+2$.

**Étape 2 — Calculer $f(0)$ et $T(0)$.**
On a $f(0)=1$ et $T(0)=-3\times0+2=2$.

**Étape 3 — Calculer l'écart.**
Ainsi $f(0)-T(0)=1-2=-1$. On vérifie que $f(x)-T(x)=(x-1)^3$, qui vaut bien $(-1)^3=-1$ en $x=0$.

**Étape 4 — Conclure.**
La valeur cherchée est $-1$, strictement négative : pour $x=0<1$, la courbe est bien en dessous de sa tangente en $1$, conformément à la concavité à gauche du point d'inflexion.

> **Conclusion.** La valeur cherchée est $\boxed{-1}$.`,
    r`**Étape 1 — Identifier l'écart à la tangente.**
Pour $f(x)=x^3$ et la tangente $y=0$ en $0$, l'écart est $f(x)-0=x^3$.

**Étape 2 — Étudier le signe pour $x<0$.**
Un réel strictement négatif élevé au cube est strictement négatif. Donc pour $x<0$, $x^3<0$.

**Étape 3 — Identifier la proposition.**
On a $x^3<0$ pour $x<0$, ce qui correspond à la proposition D. La courbe est en dessous de sa tangente à gauche de $0$.

> **Conclusion.** La bonne réponse est la proposition D : « $x^3<0$ ».`,
    r`**Étape 1 — Calculer la tangente en $1$.**
Pour $f(x)=x^3-3x^2+1$, on a $f(1)=-1$ et $f'(x)=3x^2-6x$, donc $f'(1)=-3$. La tangente est $T(x)=-1-3(x-1)=-3x+2$.

**Étape 2 — Calculer $f(2)$ et $T(2)$.**
On a $f(2)=8-12+1=-3$ et $T(2)=-3\times2+2=-4$.

**Étape 3 — Calculer l'écart.**
Ainsi $f(2)-T(2)=-3-(-4)=1$. On vérifie que $(2-1)^3=1$. La valeur cherchée est $1$.

> **Conclusion.** La valeur cherchée est $\boxed{1}$.`,
    r`**Étape 1 — Calculer la tangente en $1$.**
Pour $f(x)=x^3-3x^2+1$, on a $f(1)=-1$ et $f'(1)=-3$, donc $T(x)=-3x+2$.

**Étape 2 — Calculer l'écart.**
On développe $f(x)-T(x)=x^3-3x^2+1+3x-2=x^3-3x^2+3x-1$.

**Étape 3 — Identifier la proposition.**
On reconnaît l'identité remarquable $(x-1)^3=x^3-3x^2+3x-1$. L'écart vaut donc $(x-1)^3$, ce qui correspond à la proposition B.

> **Conclusion.** La bonne réponse est la proposition B : « $f(x)-T(x)=(x-1)^3$ ».`,
    r`**Étape 1 — Écrire l'écart à la tangente.**
Pour $f(x)=x^3-3x^2+1$, la tangente en $1$ est $T(x)=-3x+2$. On a $f(x)-T(x)=(x-1)^3$.

**Étape 2 — Étudier le signe pour $x<1$.**
Si $x<1$, alors $x-1<0$, donc $(x-1)^3<0$. Ainsi $f(x)-T(x)<0$, c'est-à-dire $f(x)<T(x)$.

**Étape 3 — Conclure.**
La courbe est en dessous de sa tangente en $1$ pour $x<1$. La réponse est positive, conformément au changement de convexité au point d'inflexion.

> **Conclusion.** La réponse est « oui » : pour $x<1$, la courbe de $f(x)=x^3-3x^2+1$ est en dessous de sa tangente en $1$.`,
    r`**Étape 1 — Vérifier A.**
A est vraie : en un point d'inflexion, la fonction change de convexité, donc la courbe passe d'un côté à l'autre de sa tangente et la traverse.

**Étape 2 — Réfuter B et vérifier C, D.**
B est fausse : la courbe ne reste pas du même côté, elle traverse la tangente. C est vraie : à gauche $f$ est concave donc en dessous de la tangente, à droite $f$ est convexe donc au-dessus. D est vraie : l'écart $f(x)-(f(a)+f'(a)(x-a))$ change de signe en $a$, c'est précisément la traversée.

**Étape 3 — Conclure.**
Les affirmations A, C et D sont vraies, B est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « en un point d'inflexion, la courbe traverse sa tangente », la proposition C : « si $f''\le0$ à gauche de $a$ et $f''\ge0$ à droite, alors la courbe est en dessous de sa tangente à gauche et au-dessus à droite » et la proposition D : « si $f''$ change de signe en $a$, alors $f(x)-(f(a)+f'(a)(x-a))$ change de signe en $a$ ».`,
    r`**Étape 1 — Identifier l'écart.**
Pour $f(x)=x^3$, la tangente en $0$ est $y=0$, donc l'écart vaut $f(x)-0=x^3$.

**Étape 2 — Étudier le signe.**
Pour $x<0$, $x^3<0$. Pour $x>0$, $x^3>0$. L'écart est donc négatif à gauche de $0$ et positif à droite.

**Étape 3 — Identifier la proposition.**
Cela correspond à la proposition A. La courbe est en dessous de sa tangente pour $x<0$ et au-dessus pour $x>0$.

> **Conclusion.** La bonne réponse est la proposition A : « négatif pour $x<0$ et positif pour $x>0$ ».`,
    r`**Étape 1 — Déterminer le point d'inflexion.**
Pour $f(x)=x^3-6x^2+5x-1$, on a $f'(x)=3x^2-12x+5$ et $f''(x)=6x-12$, qui s'annule en changeant de signe en $x=2$.

**Étape 2 — Calculer la tangente en $2$.**
On a $f(2)=8-24+10-1=-7$ et $f'(2)=12-24+5=-7$. La tangente est $T(x)=-7-7(x-2)=-7x+7$.

**Étape 3 — Calculer l'écart en $x=3$.**
On a $f(3)=27-54+15-1=-13$ et $T(3)=-21+7=-14$. Donc $f(3)-T(3)=-13-(-14)=1=(3-2)^3$.

> **Conclusion.** La valeur cherchée est $\boxed{1}$.`,
    r`**Étape 1 — Étudier la convexité de part et d'autre de $2$.**
Pour $f(x)=x e^{-x}$, on a $f''(x)=(x-2)e^{-x}$. Comme $e^{-x}>0$, $f''(x)<0$ pour $x<2$ et $f''(x)>0$ pour $x>2$.

**Étape 2 — En déduire la position de la courbe.**
À gauche de $2$, $f$ est concave donc la courbe est en dessous de sa tangente en $2$. À droite de $2$, $f$ est convexe donc la courbe est au-dessus de sa tangente en $2$.

**Étape 3 — Identifier la proposition.**
La courbe traverse sa tangente en $2$, en étant en dessous à gauche et au-dessus à droite. Cela correspond à la proposition C.

> **Conclusion.** La bonne réponse est la proposition C : « est en dessous de sa tangente à gauche et au-dessus à droite ».`,
    r`**Étape 1 — Calculer la dérivée seconde.**
Pour $f(x)=x e^{-x}$, on a $f'(x)=(1-x)e^{-x}$ puis $f''(x)=(x-2)e^{-x}$.

**Étape 2 — Étudier le signe pour $x>2$.**
Comme $e^{-x}>0$, pour $x>2$ on a $x-2>0$, donc $f''(x)>0$. La fonction $f$ est convexe sur $]2;+\infty[$.

**Étape 3 — Conclure.**
Pour une fonction convexe, la courbe est au-dessus de ses tangentes. Ainsi pour $x>2$, la courbe est au-dessus de sa tangente en $2$, et non en dessous. La réponse est négative.

> **Conclusion.** La réponse est « non » : pour $x>2$, la courbe de $f(x)=x e^{-x}$ est au-dessus de sa tangente en $2$.`,
    r`**Étape 1 — Vérifier A et B.**
A est vraie : pour $f(x)=x^3$, la tangente en $0$ est $y=0$ et $f(x)-0=x^3$ change de signe en $0$, donc la courbe traverse sa tangente. B est vraie : $f(1)=-1$ et $f'(1)=-3$, donc $T(x)=-1-3(x-1)=-3x+2$.

**Étape 2 — Vérifier C et réfuter D.**
C est vraie : $f(x)-T(x)=x^3-3x^2+1+3x-2=(x-1)^3$, qui change de signe en $1$. D est fausse : pour $x<2$, $f''(x)<0$, la fonction est concave, donc la courbe est en dessous de sa tangente en $2$ et non au-dessus.

**Étape 3 — Conclure.**
Les affirmations A, B et C sont vraies, D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « pour $f(x)=x^3$, la tangente en $0$ est $y=0$ et la courbe la traverse », la proposition B : « pour $f(x)=x^3-3x^2+1$, la tangente en $1$ est $y=-3x+2$ » et la proposition C : « pour $f(x)=x^3-3x^2+1$, $f(x)-(-3x+2)=(x-1)^3$ change de signe en $1$ ».`,
    r`**Étape 1 — Identifier le point d'inflexion et la tangente.**
Pour $f(x)=x^3-6x^2+1$, on a $f''(x)=6x-12$, qui s'annule en changeant de signe en $x=2$. On calcule $f(2)=8-24+1=-15$ et $f'(x)=3x^2-12x$, donc $f'(2)=12-24=-12$. La tangente est $T(x)=-15-12(x-2)=-12x+9$.

**Étape 2 — Calculer la valeur en $0$.**
On remplace $x$ par $0$ : $T(0)=-12\times0+9=9$.

**Étape 3 — Vérifier.**
La droite $T$ passe par le point d'inflexion $(2;-15)$ : $T(2)=-24+9=-15$. L'ordonnée à l'origine de cette tangente est donc $9$.

> **Conclusion.** La valeur cherchée est $\boxed{9}$.`,
    r`**Étape 1 — Identifier le point d'inflexion et la tangente.**
Pour $f(x)=x^4-2x^3$, on a $f''(x)=12x(x-1)$, qui s'annule en changeant de signe en $1$ (et en $0$). En $x=1$, $f(1)=1-2=-1$ et $f'(x)=4x^3-6x^2$, donc $f'(1)=4-6=-2$. La tangente est $T(x)=-1-2(x-1)=-2x+1$.

**Étape 2 — Calculer la valeur en $x=3$.**
On obtient $T(3)=-2\times3+1=-6+1=-5$.

**Étape 3 — Vérifier.**
La droite passe par $(1;-1)$ car $T(1)=-1$, et sa pente vaut $-2$. La valeur en $3$ est donc bien $-5$.

> **Conclusion.** La valeur cherchée est $\boxed{-5}$.`,
    r`**Étape 1 — Étudier le signe de $f''$ autour de $0$.**
Pour $f(x)=x^4-2x^3$, on a $f''(x)=12x(x-1)$. Pour $x<0$, les deux facteurs sont négatifs, donc $f''(x)>0$. Pour $0<x<1$, $x>0$ et $x-1<0$, donc $f''(x)<0$.

**Étape 2 — En déduire la position de la courbe.**
À gauche de $0$, $f$ est convexe, donc la courbe est au-dessus de sa tangente en $0$. À droite de $0$, $f$ est concave, donc la courbe est en dessous de sa tangente en $0$. La tangente en $0$ est $y=0$.

**Étape 3 — Identifier la proposition.**
La courbe est au-dessus à gauche et en dessous à droite, ce qui correspond à la proposition D.

> **Conclusion.** La bonne réponse est la proposition D : « est au-dessus de sa tangente à gauche et en dessous à droite ».`,
    r`**Étape 1 — Calculer la dérivée seconde.**
Pour $f(x)=x^4-2x^3$, on a $f'(x)=4x^3-6x^2$ et $f''(x)=12x(x-1)$.

**Étape 2 — Étudier le signe autour de $1$.**
Pour $0<x<1$, $f''(x)<0$ et pour $x>1$, $f''(x)>0$. La dérivée seconde change de signe en $1$ : la courbe admet un point d'inflexion en $1$.

**Étape 3 — Conclure.**
En un point d'inflexion, la courbe traverse sa tangente : elle est en dessous pour $x<1$ et au-dessus pour $x>1$. La réponse est positive. On peut vérifier que $f(x)-T(x)=(x-1)^3(x+1)$ change de signe en $1$.

> **Conclusion.** La réponse est « oui » : la courbe de $f(x)=x^4-2x^3$ traverse sa tangente en $x=1$.`,
    r`**Étape 1 — Vérifier B et C.**
B est vraie : $f(0)=0$ et $f'(0)=0$, donc la tangente en $0$ est $y=0$. C est vraie : $f(1)=-1$ et $f'(1)=-2$, donc la tangente en $1$ est $y=-1-2(x-1)=-2x+1$.

**Étape 2 — Réfuter A et vérifier D.**
A est fausse : $f''(x)=12x(x-1)$ change de signe en $0$ et en $1$, donc la courbe admet deux points d'inflexion. D est vraie : pour $0<x<1$, $f''(x)<0$, la fonction est concave, donc la courbe est en dessous de sa tangente en $0$.

**Étape 3 — Conclure.**
Les affirmations B, C et D sont vraies, A est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition B : « pour $f(x)=x^4-2x^3$, la tangente en $x=0$ est $y=0$ », la proposition C : « pour $f(x)=x^4-2x^3$, la tangente en $x=1$ est $y=-2x+1$ » et la proposition D : « pour $f(x)=x^4-2x^3$, pour $0<x<1$, la courbe est en dessous de la tangente en $0$ ».`,
    r`**Étape 1 — Calculer la tangente au point d'inflexion.**
Pour $f(x)=x^4-2x^3$, on a $f(1)=-1$ et $f'(1)=-2$, donc la tangente en $1$ est $T(x)=-2x+1$.

**Étape 2 — Calculer $f(2)$ et $T(2)$.**
On a $f(2)=2^4-2\times2^3=16-16=0$ et $T(2)=-2\times2+1=-3$.

**Étape 3 — Calculer l'écart.**
Ainsi $f(2)-T(2)=0-(-3)=3$. La valeur cherchée est $3$. On vérifie que $f(x)-T(x)=(x-1)^3(x+1)$, qui vaut $1^3\times3=3$ en $x=2$.

> **Conclusion.** La valeur cherchée est $\boxed{3}$.`,
  ],
  "tle-derivation-convexite-p5-s2": [
    r`**Étape 1 — Calculer les dérivées successives.**
Pour $f(x)=x^4$, on a $f'(x)=4x^3$ puis $f''(x)=12x^2$.

**Étape 2 — Évaluer en $0$.**
On remplace $x$ par $0$ : $f''(0)=12\times0^2=0$.

**Étape 3 — Interpréter avec prudence.**
La condition $f''(0)=0$ est nécessaire mais pas suffisante : ici $f''(x)=12x^2\ge0$ ne change pas de signe en $0$, donc il n'y a pas de point d'inflexion. La valeur cherchée reste $0$.

> **Conclusion.** La valeur cherchée est $\boxed{0}$.`,
    r`**Étape 1 — Rappeler la condition nécessaire.**
Si $f''$ est continue en $a$ et si la courbe admet un point d'inflexion en $a$, alors $f''$ change de signe en $a$. Une fonction continue qui change de signe en $a$ s'annule en $a$, donc $f''(a)=0$.

**Étape 2 — Identifier la proposition.**
La condition nécessaire est $f''(a)=0$, ce qui correspond à la proposition D.

**Étape 3 — Éliminer les distracteurs.**
A et B ne sont pas nécessaires : pour $f(x)=x^3$, le point d'inflexion est $O(0;0)$ avec $f'(0)=0$ et $f(0)=0$, mais pour $f(x)=x^3-3x^2+1$ en $1$, $f'(1)=-3\neq0$ et $f(1)=-1\neq0$. C est contraire à la condition nécessaire.

> **Conclusion.** La bonne réponse est la proposition D : « $f''(a)=0$ ».`,
    r`**Étape 1 — Calculer la dérivée seconde.**
Pour $f(x)=x^4$, on a $f'(x)=4x^3$ et $f''(x)=12x^2$.

**Étape 2 — Étudier le signe de $f''$.**
Pour tout réel $x$, $x^2\ge0$, donc $f''(x)\ge0$. La dérivée seconde s'annule en $0$ mais reste positive de part et d'autre de $0$ : elle ne change pas de signe.

**Étape 3 — Conclure.**
La convexité ne change pas en $0$ : la fonction reste convexe sur $\mathbb{R}$. L'origine n'est donc pas un point d'inflexion. La réponse est négative.

> **Conclusion.** La réponse est « non » : la courbe de $f(x)=x^4$ n'admet pas de point d'inflexion en $0$.`,
    r`**Étape 1 — Calculer la dérivée seconde.**
Pour $f(x)=x^5$, on a $f'(x)=5x^4$ puis $f''(x)=20x^3$.

**Étape 2 — Étudier le changement de signe.**
La fonction $x\mapsto x^3$ est strictement négative pour $x<0$ et strictement positive pour $x>0$. Ainsi $f''$ change de signe en $0$.

**Étape 3 — Conclure.**
La courbe admet un point d'inflexion d'abscisse $0$, le point origine $O(0;0)$. La valeur cherchée est $0$.

> **Conclusion.** La valeur cherchée est $\boxed{0}$.`,
    r`**Étape 1 — Étudier $f''(x)=12x^2$.**
Un carré est toujours positif ou nul. Donc $f''(x)\ge0$ pour tout réel $x$, et $f''(x)=0$ équivaut à $x=0$.

**Étape 2 — Examiner le signe autour de $0$.**
Pour $x<0$ comme pour $x>0$, on a $x^2>0$, donc $f''(x)>0$. La dérivée seconde s'annule en $0$ sans changer de signe.

**Étape 3 — Identifier la proposition.**
Cela correspond à la proposition A. La fonction $x^4$ reste convexe des deux côtés de $0$ : il n'y a pas de point d'inflexion en $0$.

> **Conclusion.** La bonne réponse est la proposition A : « s'annule sans changer de signe ».`,
    r`**Étape 1 — Calculer la dérivée seconde.**
Pour $f(x)=x^4-4x^3$, on a $f'(x)=4x^3-12x^2$ puis $f''(x)=12x^2-24x=12x(x-2)$.

**Étape 2 — Étudier le signe du produit.**
Le produit $x(x-2)$ est positif sur $]-\infty;0[$, négatif sur $]0;2[$ et positif sur $]2;+\infty[$. La dérivée seconde change donc de signe en $0$ et en $2$.

**Étape 3 — Conclure.**
La courbe admet deux points d'inflexion, d'abscisses $0$ et $2$. Le nombre cherché est $2$.

> **Conclusion.** La valeur cherchée est $\boxed{2}$.`,
    r`**Étape 1 — Calculer la dérivée seconde.**
Pour $f(x)=x^5$, on a $f'(x)=5x^4$ puis $f''(x)=20x^3$.

**Étape 2 — Étudier le signe de $x^3$.**
Une puissance impaire a le signe de son argument : $x^3<0$ pour $x<0$ et $x^3>0$ pour $x>0$. Comme $20>0$, $f''(x)$ est négative pour $x<0$ et positive pour $x>0$.

**Étape 3 — Identifier la proposition.**
Cela correspond à la proposition C. La dérivée seconde change de signe en $0$, donc la courbe admet un point d'inflexion en $0$.

> **Conclusion.** La bonne réponse est la proposition C : « négatif pour $x<0$ et positif pour $x>0$ ».`,
    r`**Étape 1 — Calculer la dérivée seconde.**
Pour $f(x)=x^4-4x^3$, on a $f'(x)=4x^3-12x^2$ puis $f''(x)=12x(x-2)$.

**Étape 2 — Étudier le signe autour de $2$.**
Pour $0<x<2$, on a $x>0$ et $x-2<0$, donc $f''(x)<0$. Pour $x>2$, les deux facteurs sont positifs, donc $f''(x)>0$. La dérivée seconde change de signe en $2$.

**Étape 3 — Conclure.**
La courbe admet bien un point d'inflexion d'abscisse $2$, de coordonnées $(2;-16)$. La réponse est positive.

> **Conclusion.** La réponse est « oui » : la courbe de $f(x)=x^4-4x^3$ admet un point d'inflexion d'abscisse $2$.`,
    r`**Étape 1 — Vérifier A et B.**
A est vraie : c'est la condition nécessaire obtenue par continuité de $f''$ et changement de signe en $a$. B est vraie : pour $f(x)=x^4$, on a $f''(x)=12x^2$, donc $f''(0)=0$, mais $f''$ ne change pas de signe en $0$ : il n'y a pas d'inflexion.

**Étape 2 — Réfuter C et vérifier D.**
C est fausse : $f(x)=x^4$ donne un contre-exemple avec $f''(0)=0$ sans point d'inflexion en $0$. D est vraie : pour $f(x)=x^5$, $f''(x)=20x^3$ change de signe en $0$.

**Étape 3 — Conclure.**
Les affirmations A, B et D sont vraies, C est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « si $f''$ est continue en $a$ et si la courbe admet un point d'inflexion en $a$, alors $f''(a)=0$ », la proposition B : « pour $f(x)=x^4$, on a $f''(0)=0$ mais $0$ n'est pas un point d'inflexion » et la proposition D : « pour $f(x)=x^5$, $f''$ change de signe en $0$ ».`,
    r`**Étape 1 — Calculer la dérivée seconde.**
Pour $f(x)=x^4-4x^3$, on a $f'(x)=4x^3-12x^2$ puis $f''(x)=12x^2-24x=12x(x-2)$.

**Étape 2 — Déterminer les changements de signe.**
La dérivée seconde s'annule en $x=0$ et $x=2$. Elle est positive pour $x<0$, négative pour $0<x<2$ et positive pour $x>2$. Elle change donc de signe en $0$ et en $2$.

**Étape 3 — Identifier la proposition.**
Les abscisses des points d'inflexion sont $x=0$ et $x=2$, ce qui correspond à la proposition B. La valeur $x=4$ n'annule pas $f''$.

> **Conclusion.** La bonne réponse est la proposition B : « $x=0$ et $x=2$ ».`,
    r`**Étape 1 — Trouver les points d'inflexion.**
Pour $f(x)=x^4-4x^3$, on a $f'(x)=4x^3-12x^2$ et $f''(x)=12x(x-2)$. La dérivée seconde change de signe en $0$ et en $2$ : la courbe admet deux points d'inflexion, d'abscisses $0$ et $2$.

**Étape 2 — Calculer l'ordonnée en $x=2$.**
On remplace $x$ par $2$ : $f(2)=2^4-4\times2^3=16-32=-16$.

**Étape 3 — Conclure.**
Le point d'inflexion d'abscisse $2$ est donc $A(2;-16)$. Son ordonnée est $-16$.

> **Conclusion.** La valeur cherchée est $\boxed{-16}$.`,
    r`**Étape 1 — Calculer la première dérivée.**
Pour $f(x)=x^5-5x^4$, on a $f'(x)=5x^4-20x^3$.

**Étape 2 — Calculer la dérivée seconde.**
On dérive $f'$ : $f''(x)=20x^3-60x^2$.

**Étape 3 — Factoriser et identifier.**
On factorise par $20x^2$ : $f''(x)=20x^2(x-3)$. Cela correspond à la proposition D. Les autres propositions oublient un terme ou donnent un facteur incorrect.

> **Conclusion.** La bonne réponse est la proposition D : « $20x^2(x-3)$ ».`,
    r`**Étape 1 — Calculer la dérivée seconde.**
Pour $f(x)=x^4-4x^3$, on a $f'(x)=4x^3-12x^2$ puis $f''(x)=12x(x-2)$.

**Étape 2 — Étudier le signe autour de $0$.**
Pour $x<0$, $x$ et $x-2$ sont négatifs, donc $f''(x)>0$. Pour $0<x<2$, $x>0$ et $x-2<0$, donc $f''(x)<0$. La dérivée seconde change de signe en $0$.

**Étape 3 — Conclure.**
La courbe admet un point d'inflexion d'abscisse $0$, de coordonnées $(0;0)$. La réponse est positive.

> **Conclusion.** La réponse est « oui » : la courbe de $f(x)=x^4-4x^3$ admet un point d'inflexion d'abscisse $0$.`,
    r`**Étape 1 — Vérifier A et C.**
A est vraie : $f'(x)=4x^3-12x^2$, donc $f''(x)=12x^2-24x=12x(x-2)$. C est vraie : $f(2)=16-32=-16$, donc le point d'inflexion d'abscisse $2$ a pour ordonnée $-16$.

**Étape 2 — Réfuter B et vérifier D.**
B est fausse : $f''$ change de signe en $0$ et en $2$, donc la courbe admet deux points d'inflexion. D est vraie : pour $f(x)=x^5-5x^4$, on a $f''(x)=20x^2(x-3)$ ; comme $x^2\ge0$, seul le facteur $x-3$ change de signe, en $3$.

**Étape 3 — Conclure.**
Les affirmations A, C et D sont vraies, B est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « pour $f(x)=x^4-4x^3$, on a $f''(x)=12x(x-2)$ », la proposition C : « pour $f(x)=x^4-4x^3$, le point d'inflexion d'abscisse $2$ a pour ordonnée $-16$ » et la proposition D : « pour $f(x)=x^5-5x^4$, $f''(x)=20x^2(x-3)$ change de signe en $3$ seulement ».`,
    r`**Étape 1 — Calculer la dérivée seconde.**
Pour $f(x)=x^5-5x^4$, on a $f'(x)=5x^4-20x^3$ puis $f''(x)=20x^2(x-3)$.

**Étape 2 — Déterminer le point d'inflexion.**
Comme $x^2\ge0$, $f''(x)$ a le signe de $x-3$ sauf en $0$ où elle s'annule sans changer de signe. Elle est négative pour $x<3$ avec $x\neq0$ et positive pour $x>3$ : le seul point d'inflexion est d'abscisse $3$.

**Étape 3 — Calculer son ordonnée.**
On a $f(3)=3^5-5\times3^4=243-405=-162$.

> **Conclusion.** La valeur cherchée est $\boxed{-162}$.`,
    r`**Étape 1 — Calculer la dérivée seconde.**
Pour $f(x)=(x-1)^4$, on a $f'(x)=4(x-1)^3$ puis $f''(x)=12(x-1)^2$.

**Étape 2 — Étudier le signe de $f''$.**
Un carré est toujours positif ou nul, donc $f''(x)\ge0$ pour tout réel $x$, et $f''(x)=0$ seulement en $x=1$. La dérivée seconde ne change pas de signe en $1$.

**Étape 3 — Conclure.**
La fonction est convexe sur $\mathbb{R}$ et ne change pas de convexité : la courbe n'admet aucun point d'inflexion. Le nombre cherché est $0$.

> **Conclusion.** La valeur cherchée est $\boxed{0}$.`,
    r`**Étape 1 — Calculer la dérivée seconde.**
Pour $f(x)=x^5-5x^4$, on a $f'(x)=5x^4-20x^3$ puis $f''(x)=20x^2(x-3)$.

**Étape 2 — Étudier le signe de $f''$.**
Comme $20x^2\ge0$, le signe de $f''(x)$ est celui de $x-3$ pour $x\neq0$. Ainsi $f''(x)<0$ pour $x<3$ avec $x\neq0$, et $f''(x)>0$ pour $x>3$. En $0$, $f''$ s'annule sans changer de signe.

**Étape 3 — Identifier la proposition.**
La courbe admet un seul point d'inflexion, d'abscisse $3$. Cela correspond à la proposition A.

> **Conclusion.** La bonne réponse est la proposition A : « un seul point d'inflexion, d'abscisse $3$ ».`,
    r`**Étape 1 — Calculer la dérivée seconde.**
Pour $f(x)=x^5-5x^4$, on a $f'(x)=5x^4-20x^3$ puis $f''(x)=20x^2(x-3)$.

**Étape 2 — Étudier le signe autour de $0$.**
En $x=0$, $f''(0)=0$. Pour $x<0$ proche de $0$, $x-3<0$ et $x^2>0$, donc $f''(x)<0$. Pour $0<x<3$, $x-3<0$ et $x^2>0$, donc $f''(x)<0$. La dérivée seconde reste négative de part et d'autre de $0$ : elle ne change pas de signe.

**Étape 3 — Conclure.**
La convexité ne change pas en $0$ : il n'y a pas de point d'inflexion d'abscisse $0$. La réponse est négative.

> **Conclusion.** La réponse est « non » : la courbe de $f(x)=x^5-5x^4$ n'admet pas de point d'inflexion d'abscisse $0$.`,
    r`**Étape 1 — Vérifier A et B.**
A est vraie : en dérivant deux fois $f(x)=x^5-5x^4$, on obtient $f'(x)=5x^4-20x^3$ puis $f''(x)=20x^2(x-3)$. B est vraie : $f''(x)=0$ équivaut à $20x^2=0$ ou $x-3=0$, donc $x=0$ ou $x=3$.

**Étape 2 — Vérifier C et réfuter D.**
C est vraie : seul $x=3$ donne un changement de signe de $f''$, et $f(3)=243-405=-162$. D est fausse : pour $f(x)=x^4$, $f''(0)=0$ mais $f''$ ne change pas de signe en $0$, donc il n'y a pas de point d'inflexion en $0$.

**Étape 3 — Conclure.**
Les affirmations A, B et C sont vraies, D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « pour $f(x)=x^5-5x^4$, on a $f''(x)=20x^2(x-3)$ », la proposition B : « pour $f(x)=x^5-5x^4$, $f''$ s'annule en $0$ et en $3$ » et la proposition C : « pour $f(x)=x^5-5x^4$, le seul point d'inflexion a pour ordonnée $-162$ ».`,
    r`**Étape 1 — Trouver les points d'inflexion.**
Pour $f(x)=x^4-4x^3$, on a $f'(x)=4x^3-12x^2$ puis $f''(x)=12x(x-2)$. La dérivée seconde change de signe en $0$ et en $2$ : les points d'inflexion ont pour abscisses $0$ et $2$.

**Étape 2 — Comparer leurs ordonnées à $0$.**
On a $f(0)=0$, qui n'est pas strictement négatif, et $f(2)=2^4-4\times2^3=16-32=-16$, qui est strictement négatif.

**Étape 3 — Conclure.**
Un seul point d'inflexion a une ordonnée strictement négative : le point $(2;-16)$. Le nombre cherché est $1$.

> **Conclusion.** La valeur cherchée est $\boxed{1}$.`,
  ],
  "tle-derivation-convexite-p5-s3": [
    r`**Étape 1 — Calculer la dérivée seconde.**
Pour $f(x)=\frac1x$ sur $\mathbb{R}^*$, on a $f'(x)=-\frac{1}{x^2}$ puis $f''(x)=\frac{2}{x^3}$.

**Étape 2 — Chercher les zéros de $f''$.**
Sur $\mathbb{R}^*$, $x^3$ n'est jamais nul, donc $\frac{2}{x^3}$ n'est jamais nul. La dérivée seconde ne s'annule en aucun point du domaine.

**Étape 3 — Conclure.**
La courbe de $\frac1x$ n'admet aucun point d'inflexion. Le nombre cherché est $0$.

> **Conclusion.** La valeur cherchée est $\boxed{0}$.`,
    r`**Étape 1 — Calculer la dérivée seconde.**
Pour $f(x)=\frac1x$ sur $\mathbb{R}^*$, on a $f'(x)=-\frac{1}{x^2}$ puis $f''(x)=\frac{2}{x^3}$.

**Étape 2 — Analyser le signe et le domaine.**
La dérivée seconde est négative pour $x<0$ et positive pour $x>0$ : elle change de signe de part et d'autre de $0$. Mais $0$ n'appartient pas au domaine $\mathbb{R}^*$ : le point d'abscisse $0$ n'existe pas sur la courbe.

**Étape 3 — Identifier la proposition.**
Il n'y a donc aucun point d'inflexion, ce qui correspond à la proposition B. D est inexacte car $f''$ change bien de signe entre $x<0$ et $x>0$, mais en un point exclu du domaine.

> **Conclusion.** La bonne réponse est la proposition B : « non, car $0$ n'appartient pas au domaine de définition ».`,
    r`**Étape 1 — Calculer la dérivée seconde.**
Pour $f(x)=x^4$, on a $f'(x)=4x^3$ et $f''(x)=12x^2$.

**Étape 2 — Étudier le signe de $f''$.**
Pour tout réel $x$, $x^2\ge0$, donc $f''(x)\ge0$. La dérivée seconde s'annule en $0$ sans changer de signe : elle reste positive à gauche et à droite de $0$.

**Étape 3 — Conclure.**
La convexité ne change pas : la courbe reste convexe sur $\mathbb{R}$ et n'admet aucun point d'inflexion. La réponse est négative.

> **Conclusion.** La réponse est « non » : la courbe de $f(x)=x^4$ n'admet aucun point d'inflexion.`,
    r`**Étape 1 — Calculer la dérivée seconde.**
Pour $f(x)=x^3-3x^2+2x$, on a $f'(x)=3x^2-6x+2$ puis $f''(x)=6x-6$.

**Étape 2 — Résoudre $f''(x)=0$.**
On résout $6x-6=0$, ce qui donne $x=1$. Comme $f''(x)=6(x-1)$, elle est négative pour $x<1$ et positive pour $x>1$ : elle change de signe en $1$.

**Étape 3 — Conclure.**
La courbe admet un point d'inflexion d'abscisse $1$, le point $A(1;0)$. La valeur cherchée est $1$.

> **Conclusion.** La valeur cherchée est $\boxed{1}$.`,
    r`**Étape 1 — Calculer la dérivée seconde.**
Pour $f(x)=x^3+3x^2-2$, on a $f'(x)=3x^2+6x$ puis $f''(x)=6x+6=6(x+1)$.

**Étape 2 — Résoudre $f''(x)=0$.**
On résout $6(x+1)=0$, ce qui donne $x=-1$. La dérivée seconde est négative pour $x<-1$ et positive pour $x>-1$ : elle change de signe en $-1$.

**Étape 3 — Identifier la proposition.**
L'abscisse du point d'inflexion est $x=-1$, ce qui correspond à la proposition C. Les autres valeurs n'annulent pas $f''$.

> **Conclusion.** La bonne réponse est la proposition C : « $x=-1$ ».`,
    r`**Étape 1 — Calculer la dérivée seconde.**
Pour $f(x)=2x^3+3x^2-12x+1$, on a $f'(x)=6x^2+6x-12$ puis $f''(x)=12x+6=6(2x+1)$.

**Étape 2 — Résoudre $f''(x)=0$.**
On résout $2x+1=0$, ce qui donne $x=-\frac12$. La dérivée seconde change de signe en $-\frac12$, donc la courbe admet un point d'inflexion d'abscisse $-\frac12=-0{,}5$.

**Étape 3 — Conclure.**
La valeur cherchée est $-0{,}5$. On peut vérifier que l'ordonnée correspondante vaut $\frac{15}{2}$.

> **Conclusion.** La valeur cherchée est $\boxed{-0{,}5}$.`,
    r`**Étape 1 — Calculer la dérivée seconde.**
Pour $f(x)=x^3-6x^2+9x+2$, on a $f'(x)=3x^2-12x+9$ puis $f''(x)=6x-12=6(x-2)$.

**Étape 2 — Résoudre $f''(x)=0$.**
On résout $6(x-2)=0$, ce qui donne $x=2$. La dérivée seconde est négative pour $x<2$ et positive pour $x>2$ : elle change de signe en $2$.

**Étape 3 — Identifier la proposition.**
L'abscisse du point d'inflexion est $x=2$, ce qui correspond à la proposition D. Les valeurs $-2$, $0$ et $1$ n'annulent pas $f''$.

> **Conclusion.** La bonne réponse est la proposition D : « $x=2$ ».`,
    r`**Étape 1 — Calculer la dérivée seconde.**
Pour $f(x)=2x^3-6x^2+5x-3$, on a $f'(x)=6x^2-12x+5$ puis $f''(x)=12x-12=12(x-1)$.

**Étape 2 — Étudier le signe autour de $1$.**
On a $f''(x)<0$ pour $x<1$ et $f''(x)>0$ pour $x>1$. La dérivée seconde s'annule en changeant de signe en $x=1$.

**Étape 3 — Conclure.**
La courbe admet bien un point d'inflexion d'abscisse $1$, de coordonnées $(1;-2)$. La réponse est positive.

> **Conclusion.** La réponse est « oui » : la courbe de $f(x)=2x^3-6x^2+5x-3$ admet un point d'inflexion d'abscisse $1$.`,
    r`**Étape 1 — Vérifier A et B.**
A est vraie : pour $f(x)=\frac1x$, on a $f'(x)=-\frac{1}{x^2}$ puis $f''(x)=\frac{2}{x^3}$. B est vraie : sur $\mathbb{R}^*$, $f''$ ne s'annule jamais, donc la courbe n'admet aucun point d'inflexion ; le changement de signe autour de $0$ se fait en un point exclu du domaine.

**Étape 2 — Vérifier C et réfuter D.**
C est vraie : pour $f(x)=x^4$, $f''(x)=12x^2\ge0$ ne change pas de signe en $0$. D est fausse : $f''(0)=0$ sans changement de signe, donc $0$ n'est pas un point d'inflexion.

**Étape 3 — Conclure.**
Les affirmations A, B et C sont vraies, D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « pour $f(x)=\frac1x$ sur $\mathbb{R}^*$, on a $f''(x)=\frac{2}{x^3}$ », la proposition B : « pour $f(x)=\frac1x$ sur $\mathbb{R}^*$, la courbe n'admet aucun point d'inflexion » et la proposition C : « pour $f(x)=x^4$, $f''(x)=12x^2$ ne change pas de signe en $0$ ».`,
    r`**Étape 1 — Calculer la dérivée seconde.**
Pour $f(x)=x^3-3x+1$, on a $f'(x)=3x^2-3$ puis $f''(x)=6x$.

**Étape 2 — Déterminer le point d'inflexion.**
La dérivée seconde s'annule en $x=0$, est négative pour $x<0$ et positive pour $x>0$ : elle change de signe en $0$. L'abscisse du point d'inflexion est donc $0$.

**Étape 3 — Calculer l'ordonnée.**
On a $f(0)=0^3-3\times0+1=1$. Le point d'inflexion est donc $A(0;1)$, ce qui correspond à la proposition A.

> **Conclusion.** La bonne réponse est la proposition A : « $(0;1)$ ».`,
    r`**Étape 1 — Calculer la dérivée seconde.**
Pour $f(x)=x^3-6x^2+9x+2$, on a $f'(x)=3x^2-12x+9$ puis $f''(x)=6x-12=6(x-2)$.

**Étape 2 — Déterminer l'abscisse du point d'inflexion.**
La dérivée seconde s'annule en changeant de signe en $x=2$. Le point d'inflexion a donc pour abscisse $2$.

**Étape 3 — Calculer l'ordonnée.**
On remplace $x$ par $2$ : $f(2)=2^3-6\times2^2+9\times2+2=8-24+18+2=4$. L'ordonnée cherchée est $4$.

> **Conclusion.** La valeur cherchée est $\boxed{4}$.`,
    r`**Étape 1 — Déterminer le point d'inflexion.**
Pour $f(x)=x^3-3x+1$, on a $f''(x)=6x$, qui s'annule en changeant de signe en $0$. Le point d'inflexion est $A(0;1)$.

**Étape 2 — Calculer la tangente en $0$.**
On a $f(0)=1$ et $f'(x)=3x^2-3$, donc $f'(0)=-3$. La tangente est $T(x)=f(0)+f'(0)(x-0)=1-3x$.

**Étape 3 — Identifier la proposition.**
L'équation est $y=-3x+1$, ce qui correspond à la proposition B. Les autres propositions ont une pente ou une ordonnée à l'origine incorrecte.

> **Conclusion.** La bonne réponse est la proposition B : « $y=-3x+1$ ».`,
    r`**Étape 1 — Calculer la dérivée seconde.**
Pour $f(x)=\frac1x$ sur $\mathbb{R}^*$, on a $f'(x)=-\frac{1}{x^2}$ puis $f''(x)=\frac{2}{x^3}$.

**Étape 2 — Évaluer en $x=1$.**
On obtient $f''(1)=\frac{2}{1^3}=2\neq0$. La dérivée seconde ne s'annule pas en $1$.

**Étape 3 — Conclure.**
Un point d'inflexion exige l'annulation de $f''$ en son abscisse. La courbe n'admet donc pas de point d'inflexion d'abscisse $1$. La réponse est négative.

> **Conclusion.** La réponse est « non » : la courbe de $f(x)=\frac1x$ sur $\mathbb{R}^*$ n'admet pas de point d'inflexion d'abscisse $1$.`,
    r`**Étape 1 — Vérifier A et B.**
A est vraie : pour $f(x)=2x^3+3x^2-12x+1$, on a $f''(x)=12x+6$, qui s'annule en $x=-\frac12$ en changeant de signe. B est vraie : $f\left(-\frac12\right)=2\left(-\frac18\right)+3\left(\frac14\right)+6+1=\frac{15}{2}$.

**Étape 2 — Réfuter C et vérifier D.**
C est fausse : pour $f(x)=x^3-3x+1$, $f''(x)=6x$ s'annule en $0$, donc le point d'inflexion a pour abscisse $0$ et non $1$. D est vraie : pour $ax^3+bx^2+cx+d$ avec $a\neq0$, $f''(x)=6ax+2b$ s'annule en changeant de signe en $-\frac{b}{3a}$, unique point d'inflexion.

**Étape 3 — Conclure.**
Les affirmations A, B et D sont vraies, C est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « pour $f(x)=2x^3+3x^2-12x+1$, le point d'inflexion a pour abscisse $-\frac12$ », la proposition B : « pour $f(x)=2x^3+3x^2-12x+1$, le point d'inflexion a pour ordonnée $\frac{15}{2}$ » et la proposition D : « toute cubique $ax^3+bx^2+cx+d$ avec $a\neq0$ admet exactement un point d'inflexion ».`,
    r`**Étape 1 — Calculer la dérivée seconde.**
Pour $f(x)=-x^3+3x^2+1$, on a $f'(x)=-3x^2+6x$ puis $f''(x)=-6x+6=6(1-x)$.

**Étape 2 — Déterminer l'abscisse du point d'inflexion.**
On résout $6(1-x)=0$, ce qui donne $x=1$. La dérivée seconde est positive pour $x<1$ et négative pour $x>1$ : elle change de signe en $1$.

**Étape 3 — Calculer l'ordonnée.**
On remplace $x$ par $1$ : $f(1)=-1^3+3\times1^2+1=-1+3+1=3$. L'ordonnée cherchée est $3$.

> **Conclusion.** La valeur cherchée est $\boxed{3}$.`,
    r`**Étape 1 — Calculer la dérivée seconde.**
Pour $f(x)=2x^3-6x^2+5x-3$, on a $f'(x)=6x^2-12x+5$ puis $f''(x)=12x-12=12(x-1)$.

**Étape 2 — Déterminer l'abscisse du point d'inflexion.**
La dérivée seconde s'annule en changeant de signe en $x=1$. Le point d'inflexion a donc pour abscisse $1$.

**Étape 3 — Calculer l'ordonnée.**
On remplace $x$ par $1$ : $f(1)=2-6+5-3=-2$. L'ordonnée cherchée est $-2$.

> **Conclusion.** La valeur cherchée est $\boxed{-2}$.`,
    r`**Étape 1 — Calculer la dérivée seconde.**
Pour $f(x)=ax^3+bx^2+cx+d$ avec $a\neq0$, on a $f'(x)=3ax^2+2bx+c$ puis $f''(x)=6ax+2b$.

**Étape 2 — Résoudre $f''(x)=0$.**
On résout $6ax+2b=0$. Comme $a\neq0$, on obtient $x=-\frac{2b}{6a}=-\frac{b}{3a}$. Le coefficient $6a$ étant non nul, l'expression $6ax+2b$ change de signe en cette valeur.

**Étape 3 — Identifier la proposition.**
L'abscisse du point d'inflexion est $-\frac{b}{3a}$, ce qui correspond à la proposition C. Les autres propositions inversent le signe ou le facteur $3$.

> **Conclusion.** La bonne réponse est la proposition C : « $-\frac{b}{3a}$ ».`,
    r`**Étape 1 — Calculer la dérivée seconde.**
Pour $f(x)=x^4$, on a $f'(x)=4x^3$ puis $f''(x)=12x^2$.

**Étape 2 — Étudier le signe en $0$.**
On a $f''(0)=0$. Pour $x<0$, $12x^2>0$ et pour $x>0$, $12x^2>0$. La dérivée seconde est donc positive de part et d'autre de $0$ : elle ne change pas de signe.

**Étape 3 — Conclure.**
La dérivée seconde s'annule en $0$ sans changer de signe. La réponse est négative, et $0$ n'est pas un point d'inflexion.

> **Conclusion.** La réponse est « non » : pour $f(x)=x^4$, la dérivée seconde $f''$ s'annule en $0$ sans changer de signe.`,
    r`**Étape 1 — Vérifier A et C.**
A est vraie : pour $f(x)=x^3-6x^2+9x+2$, on a $f''(x)=6x-12$, qui s'annule en changeant de signe en $x=2$. C est vraie : pour $f(x)=2x^3-6x^2+5x-3$, on a $f''(x)=12x-12$, donc le point d'inflexion est d'abscisse $1$ et $f(1)=2-6+5-3=-2$.

**Étape 2 — Réfuter B et vérifier D.**
B est fausse : pour $f(x)=x^3-6x^2+9x+2$, on a $f(2)=8-24+18+2=4$, et non $2$. D est vraie : pour $f(x)=-x^3+3x^2+1$, on a $f''(x)=-6x+6$, qui s'annule en changeant de signe en $x=1$, et $f(1)=-1+3+1=3$.

**Étape 3 — Conclure.**
Les affirmations A, C et D sont vraies, B est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « pour $f(x)=x^3-6x^2+9x+2$, le point d'inflexion a pour abscisse $2$ », la proposition C : « pour $f(x)=2x^3-6x^2+5x-3$, le point d'inflexion a pour ordonnée $-2$ » et la proposition D : « pour $f(x)=-x^3+3x^2+1$, le point d'inflexion a pour ordonnée $3$ ».`,
    r`**Étape 1 — Déterminer le point d'inflexion.**
Pour $f(x)=2x^3-6x^2+5x-3$, on a $f'(x)=6x^2-12x+5$ et $f''(x)=12x-12$. La dérivée seconde s'annule en changeant de signe en $x=1$ : le point d'inflexion est d'abscisse $1$.

**Étape 2 — Calculer la tangente en $1$.**
On a $f(1)=2-6+5-3=-2$ et $f'(1)=6-12+5=-1$. La tangente est donc $T(x)=-2-1(x-1)=-x-1$.

**Étape 3 — Calculer la valeur en $x=2$.**
On remplace $x$ par $2$ : $T(2)=-2-1=-3$. La valeur cherchée est $-3$.

> **Conclusion.** La valeur cherchée est $\boxed{-3}$.`,
  ],
  "tle-derivation-convexite-p6-s0": [
    r`**Étape 1 — Rappeler la propriété des fonctions convexes.** Si $f$ est convexe et deux fois dérivable sur $I$ avec $f''\ge 0$, alors la courbe de $f$ est située au-dessus de chacune de ses tangentes.

**Étape 2 — Écrire l'équation de la tangente en $a$.** Elle est $y=f(a)+f'(a)(x-a)$. La position de la courbe au-dessus de cette tangente donne donc $f(x)\ge f(a)+f'(a)(x-a)$ pour tout $x\in I$.

**Étape 3 — Écarter les autres propositions.** B est l'inégalité valable pour une fonction concave. C et D oublient le terme $f(a)$ : en $x=a$, elles affirmeraient $f(a)\ge 0$ ou $f(a)\le 0$, ce qui n'a aucune raison d'être vrai.

> **Conclusion.** La bonne réponse est la proposition A : « $f(x)\ge f(a)+f'(a)(x-a)$ pour tout $x\in I$ ».`,
    r`**Étape 1 — Compléter le carré.** Pour tout réel $x$, on a $x^2-4x+5=(x^2-4x+4)+1=(x-2)^2+1$.

**Étape 2 — Exploiter la positivité du carré.** Pour tout réel $x$, $(x-2)^2\ge 0$, donc $h(x)=(x-2)^2+1\ge 1$. La fonction $h$ est ainsi minorée par $1$.

**Étape 3 — Vérifier que le minimum est atteint.** En $x=2$, on obtient $h(2)=(2-2)^2+1=1$. La valeur $1$ est donc le minimum de $h$ sur $\mathbb{R}$.

> **Conclusion.** La valeur cherchée est $\boxed{1}$.`,
    r`**Étape 1 — Énoncer la propriété.** Pour une fonction convexe sur un intervalle $I$, la courbe est située au-dessus de toutes ses tangentes.

**Étape 2 — La traduire par une inégalité.** Pour tout $a\in I$, la tangente en $a$ a pour équation $y=f(a)+f'(a)(x-a)$, et la convexité donne $f(x)\ge f(a)+f'(a)(x-a)$ pour tout $x\in I$. L'écart $f(x)-\bigl(f(a)+f'(a)(x-a)\bigr)$ est donc positif ou nul.

**Étape 3 — Conclure.** La courbe ne passe jamais sous ses tangentes : l'affirmation est vraie.

> **Conclusion.** La réponse est « vrai » : la courbe d'une fonction convexe est au-dessus de ses tangentes.`,
    r`**Étape 1 — Reconnaître les fonctions convexes.** La fonction $x\mapsto x^2$ a pour dérivée seconde $2>0$ : elle est convexe. La fonction $x\mapsto e^x$ a pour dérivée seconde $e^x>0$ : elle est convexe. La fonction $x\mapsto \lvert x\rvert$ est convexe, sa courbe étant formée de deux demi-droites en forme de V. Donc A, B et D sont vraies.

**Étape 2 — Réfuter C.** La fonction $x\mapsto -x^2$ a pour dérivée seconde $-2<0$ : elle est concave, et non convexe. C est fausse.

**Étape 3 — Conclure.** Les fonctions convexes sont celles des propositions A, B et D.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $x\mapsto x^2$ », la proposition B : « $x\mapsto e^x$ » et la proposition D : « $x\mapsto \lvert x\rvert$ ».`,
    r`**Étape 1 — Calculer $f(2)$ et $f'(2)$.** On a $f(x)=x^2$, donc $f(2)=2^2=4$. La dérivée est $f'(x)=2x$, d'où $f'(2)=2\times 2=4$.

**Étape 2 — Écrire l'équation de la tangente.** La tangente en $2$ a pour équation $y=f(2)+f'(2)(x-2)=4+4(x-2)$.

**Étape 3 — Développer.** On obtient $y=4+4x-8=4x-4$. La pente est bien $4$, et la droite passe par le point de coordonnées $(2\,;\,4)$.

> **Conclusion.** L'équation de la tangente est $\boxed{4x-4}$.`,
    r`**Étape 1 — Repérer la fonction et sa convexité.** La fonction exponentielle est convexe sur $\mathbb{R}$ car sa dérivée seconde $e^x$ est strictement positive. L'inégalité $e^x\ge e^2(x-1)$ est donc une inégalité de tangente : le second membre doit être l'équation de la tangente en un point $a$.

**Étape 2 — Vérifier la tangente en $2$.** On a $f(2)=e^2$ et $f'(2)=e^2$. La tangente en $2$ est $y=e^2+e^2(x-2)=e^2x-2e^2+e^2=e^2x-e^2=e^2(x-1)$. C'est bien le second membre de l'inégalité.

**Étape 3 — Écarter les autres tangentes.** En $0$, on obtient $y=x+1$ ; en $1$, $y=ex$ ; en $-1$, $y=e^{-1}x+2e^{-1}$. Seule la tangente en $2$ convient, ce qui correspond à la proposition C.

> **Conclusion.** La bonne réponse est la proposition C : « La tangente en $2$ : $y=e^2x-e^2$ ».`,
    r`**Étape 1 — Dériver la fonction.** On a $h(x)=e^x-x$, donc $h'(x)=e^x-1$.

**Étape 2 — Étudier le signe de la dérivée.** On a $h'(x)<0$ pour $x<0$, $h'(x)=0$ pour $x=0$ et $h'(x)>0$ pour $x>0$. La fonction $h$ est donc décroissante sur $]-\infty\,;\,0]$ et croissante sur $[0\,;\,+\infty[$ : elle admet un minimum en $0$.

**Étape 3 — Calculer ce minimum.** On obtient $h(0)=e^0-0=1$. Le minimum de $h$ sur $\mathbb{R}$ vaut donc $1$.

> **Conclusion.** La valeur cherchée est $\boxed{1}$.`,
    r`**Étape 1 — Rappeler la méthode de la différence.** Pour comparer $f$ et $g$ sur $I$, on pose $h=f-g$. L'inégalité $f(x)\ge g(x)$ équivaut alors à $h(x)\ge 0$ pour tout $x\in I$.

**Étape 2 — Exploiter le minimum de $h$.** Si $h$ atteint sur $I$ un minimum $m$ avec $m\ge 0$, alors $h(x)\ge m\ge 0$ pour tout $x\in I$. On étudie donc la dérivée $h'$, le signe de $h'$ et le tableau de variations pour localiser ce minimum.

**Étape 3 — Conclure.** L'affirmation décrit bien cette méthode de secours, qui fonctionne sans hypothèse de convexité. Elle est vraie.

> **Conclusion.** La réponse est « vrai » : on peut montrer $f\ge g$ en étudiant le signe du minimum de $h=f-g$.`,
    r`**Étape 1 — Valider A et B.** Si $f$ est convexe sur $I$, sa courbe est au-dessus de ses tangentes, donc $f(x)\ge f(a)+f'(a)(x-a)$ pour tous $a,x\in I$ : A est vraie. Si $f$ est concave, sa courbe est sous ses tangentes, donc $f(x)\le f(a)+f'(a)(x-a)$ : B est vraie.

**Étape 2 — Valider C.** La condition $f''\ge 0$ sur $I$ caractérise la convexité d'une fonction deux fois dérivable : C est vraie.

**Étape 3 — Réfuter D.** Pour une fonction convexe, on a $f''\ge 0$ et non $f''<0$ ; l'inégalité stricte $f''<0$ caractérise la concavité stricte. D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Si $f$ est convexe sur $I$, alors $f(x)\ge f(a)+f'(a)(x-a)$ pour tous $a,x\in I$. », la proposition B : « Si $f$ est concave sur $I$, alors $f(x)\le f(a)+f'(a)(x-a)$ pour tous $a,x\in I$. » et la proposition C : « Si $f''\ge 0$ sur $I$, alors $f$ est convexe sur $I$. ».`,
    r`**Étape 1 — Calculer $f(1)$ et $f'(1)$.** On a $f(x)=x^3$, donc $f(1)=1^3=1$. La dérivée est $f'(x)=3x^2$, d'où $f'(1)=3\times 1^2=3$.

**Étape 2 — Écrire l'équation de la tangente.** La tangente en $1$ a pour équation $y=f(1)+f'(1)(x-1)=1+3(x-1)$.

**Étape 3 — Développer.** On obtient $y=1+3x-3=3x-2$. La droite passe bien par le point $(1\,;\,1)$ puisque $3\times 1-2=1$.

> **Conclusion.** L'équation de la tangente est $\boxed{3x-2}$.`,
    r`**Étape 1 — Exploiter la concavité de $\ln$.** La fonction $\ln$ est concave sur $]0\,;\,+\infty[$ car sa dérivée seconde est $-\frac{1}{x^2}<0$. Sa courbe est donc située sous ses tangentes.

**Étape 2 — Équation de la tangente en $e$.** On a $\ln(e)=1$ et $\bigl(\ln\bigr)'(e)=\frac{1}{e}$. La tangente en $e$ est $y=1+\frac{1}{e}(x-e)=1+\frac{x}{e}-1=\frac{x}{e}$.

**Étape 3 — Conclure.** La courbe étant sous cette tangente, on obtient $\ln x\le \frac{x}{e}$ pour tout $x>0$. C'est la proposition A.

> **Conclusion.** La bonne réponse est la proposition A : « $\ln x\le \frac{x}{e}$ pour tout $x>0$ ».`,
    r`**Étape 1 — Dériver la fonction.** Pour $x>0$, $h(x)=x-\ln x$ a pour dérivée $h'(x)=1-\frac{1}{x}=\frac{x-1}{x}$.

**Étape 2 — Étudier le signe.** Comme $x>0$, le signe de $h'(x)$ est celui de $x-1$. La dérivée est négative sur $]0\,;\,1[$ et positive sur $]1\,;\,+\infty[$ : $h$ est décroissante puis croissante et atteint son minimum en $x=1$.

**Étape 3 — Calculer ce minimum.** On a $h(1)=1-\ln 1=1-0=1$.

> **Conclusion.** La valeur cherchée est $\boxed{1}$.`,
    r`**Étape 1 — Rappeler la propriété des fonctions concaves.** Si $f$ est concave sur $I$, sa courbe est située sous chacune de ses tangentes : pour tout $a\in I$, $f(x)\le f(a)+f'(a)(x-a)$ pour tout $x\in I$.

**Étape 2 — Comparer avec l'affirmation.** L'énoncé affirme que la courbe est au-dessus de ses tangentes, ce qui est la propriété des fonctions convexes et non des fonctions concaves.

**Étape 3 — Donner un contre-exemple.** La fonction $\ln$ est concave sur $]0\,;\,+\infty[$ et sa tangente en $1$ est $y=x-1$. Or $\ln 2\approx 0{,}69$ et $2-1=1$, donc $\ln 2\le 1$ : la courbe est bien sous la tangente. L'affirmation est fausse.

> **Conclusion.** La réponse est « faux » : la courbe d'une fonction concave est située sous ses tangentes.`,
    r`**Étape 1 — Valider A.** On a $x^2+1-2x=(x-1)^2\ge 0$ pour tout réel $x$, donc $x^2+1\ge 2x$. A est vraie.

**Étape 2 — Valider B et C.** La fonction racine carrée est concave sur $[0\,;\,+\infty[$ ; sa tangente en $1$ est $y=1+\frac{1}{2}(x-1)=\frac{x+1}{2}$, donc $\sqrt{x}\le \frac{x+1}{2}$ pour $x\ge 0$ : B est vraie. Pour $x>0$, $\frac{1}{x}-2+x=\frac{1-2x+x^2}{x}=\frac{(x-1)^2}{x}\ge 0$, donc $\frac{1}{x}\ge 2-x$ : C est vraie.

**Étape 3 — Réfuter D.** En $x=1$, on a $e^1\approx 2{,}72$ et $1+1=2$, donc $e^1>1+1$ : l'inégalité $e^x\le 1+x$ est fausse. D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $x^2+1\ge 2x$ pour tout réel $x$ », la proposition B : « $\sqrt{x}\le \frac{x+1}{2}$ pour tout $x\ge 0$ » et la proposition C : « $\frac{1}{x}\ge 2-x$ pour tout $x>0$ ».`,
    r`**Étape 1 — Dériver la fonction.** On a $h(x)=x^3-3x+2$, donc $h'(x)=3x^2-3=3(x^2-1)=3(x-1)(x+1)$.

**Étape 2 — Étudier le signe sur $[0\,;\,+\infty[$.** Pour $x\ge 0$, le facteur $x+1$ est strictement positif, donc $h'(x)$ a le signe de $x-1$. La fonction $h$ est décroissante sur $[0\,;\,1]$ et croissante sur $[1\,;\,+\infty[$ : son minimum sur $[0\,;\,+\infty[$ est atteint en $x=1$.

**Étape 3 — Calculer ce minimum.** On obtient $h(1)=1^3-3\times 1+2=1-3+2=0$.

> **Conclusion.** La valeur cherchée est $\boxed{0}$.`,
    r`**Étape 1 — Analyser la méthode directe.** Si $f$ est convexe sur $I$, sa courbe est au-dessus de chacune de ses tangentes. Pour $g$ définie par $g(x)=f(a)+f'(a)(x-a)$, on a donc $f(x)\ge g(x)$ pour tout $x\in I$ : la proposition D est vraie.

**Étape 2 — Réfuter A.** Lorsque $f$ est concave, la courbe est sous ses tangentes : on obtient $f(x)\le g(x)$, et non $f(x)\ge g(x)$. A est fausse.

**Étape 3 — Réfuter B et C.** Comparer $f$ et $g$ en un seul point $a$ ne donne aucune information sur les autres points de $I$ : B est fausse. Enfin, si $f$ est croissante et $g$ décroissante, rien n'empêche $f(x)<g(x)$ pour certaines valeurs de $x$ : C est fausse.

> **Conclusion.** La bonne réponse est la proposition D : « Lorsque $f$ est convexe sur $I$ et que $g$ est l'équation de la tangente à la courbe de $f$ en un point $a$ de $I$. ».`,
    r`**Étape 1 — Expliquer le manque d'information.** Vérifier $f(a)\ge g(a)$ en un seul point $a$ de $I$ ne renseigne que sur l'ordre en ce point. Pour les autres $x$, on ne sait rien a priori.

**Étape 2 — Construire un contre-exemple.** Prenons $f(x)=x^2$ et $g(x)=1$ sur $I=\mathbb{R}$. En $a=2$, on a $f(2)=4\ge 1=g(2)$, mais en $x=0$, $f(0)=0<1=g(0)$. L'inégalité n'est donc pas vraie sur tout $I$.

**Étape 3 — Conclure.** Une vérification en un point ne suffit pas pour démontrer une inégalité sur tout un intervalle. L'affirmation est fausse.

> **Conclusion.** La réponse est « faux » : vérifier $f(a)\ge g(a)$ en un seul point ne permet pas de conclure sur tout l'intervalle $I$.`,
    r`**Étape 1 — Valider A et B.** La fonction $\ln$ a pour dérivée seconde $-\frac{1}{x^2}<0$ sur $]0\,;\,+\infty[$ : elle est concave, donc A est vraie. Sa tangente en $1$ a pour équation $y=\ln 1+\frac{1}{1}(x-1)=x-1$ : B est vraie.

**Étape 2 — Valider C.** Par concavité, la courbe de $\ln$ est située sous ses tangentes. En particulier, sous la tangente en $1$ : $\ln x\le x-1$ pour tout $x>0$. C est vraie.

**Étape 3 — Réfuter D.** L'égalité $\ln x=x-1$ n'a lieu qu'en $x=1$ : pour $x\ne 1$, la courbe est strictement sous la tangente. Elle n'est donc pas vérifiée pour tout $x>0$ : D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « La fonction $\ln$ est concave sur $]0\,;\,+\infty[$. », la proposition B : « La tangente à la courbe de $\ln$ en $1$ a pour équation $y=x-1$. » et la proposition C : « L'inégalité $\ln x\le x-1$ se déduit de la position de la courbe de $\ln$ sous ses tangentes. ».`,
    r`**Étape 1 — Compléter le carré.** Pour tout réel $x$, on écrit $x^2-2x+m=(x^2-2x+1)+m-1=(x-1)^2+m-1$.

**Étape 2 — Minorer l'expression.** Pour tout réel $x$, $(x-1)^2\ge 0$, donc $x^2-2x+m\ge m-1$. Cette borne est atteinte en $x=1$, où l'expression vaut exactement $m-1$. L'inégalité $x^2-2x+m\ge 0$ est donc vraie pour tout $x$ si et seulement si $m-1\ge 0$, c'est-à-dire $m\ge 1$.

**Étape 3 — Conclure.** Le plus petit réel $m$ convenant est donc $1$. Pour $m=1$, l'expression vaut $(x-1)^2\ge 0$.

> **Conclusion.** La valeur cherchée est $\boxed{1}$.`,
    r`**Étape 1 — Calculer $h(a)$ et $h'(a)$.** On a $h(x)=f(x)-f(a)-f'(a)(x-a)$. En $x=a$ : $h(a)=f(a)-f(a)-f'(a)\times 0=0$. En dérivant : $h'(x)=f'(x)-f'(a)$, donc $h'(a)=f'(a)-f'(a)=0$.

**Étape 2 — Utiliser la convexité de $f$.** Comme $f$ est convexe sur $I$, sa courbe est au-dessus de la tangente en $a$ : $f(x)\ge f(a)+f'(a)(x-a)$ pour tout $x\in I$. Ainsi $h(x)\ge 0$ sur $I$. La proposition B est vraie.

**Étape 3 — Écarter les autres.** A est fausse car $h\ge 0$ et non $h\le 0$. D est fausse car $h(a)=0$ et non $1$. Enfin, comme $f'$ est croissante, $h'$ change de signe en $a$ et $h$ n'est pas strictement décroissante sur $I$ : C est fausse.

> **Conclusion.** La bonne réponse est la proposition B : « $h(a)=0$, $h'(a)=0$ et $h(x)\ge 0$ pour tout $x\in I$. ».`,
  ],
  "tle-derivation-convexite-p6-s1": [
    r`**Étape 1 — Utiliser l'inégalité fondamentale.** Pour tout réel $x$, on a $e^x\ge 1+x$, avec égalité si et seulement si $x=0$. L'équation $e^x=1+x$ équivaut donc à $x=0$.

**Étape 2 — Vérifier la valeur.** Pour $x=0$, on obtient $e^0=1$ et $1+0=1$, donc l'égalité est bien vérifiée. Pour tout $x\ne 0$, on a $e^x>1+x$, donc $x=0$ est la seule solution.

**Étape 3 — Conclure.** L'unique réel cherché est $0$.

> **Conclusion.** La valeur cherchée est $\boxed{0}$.`,
    r`**Étape 1 — Reconnaître une inégalité de tangente.** La fonction exponentielle est convexe sur $\mathbb{R}$ car sa dérivée seconde est $e^x>0$. Sa tangente en $0$ a pour équation $y=e^0+e^0(x-0)=1+x$. La courbe étant au-dessus de ses tangentes, on a $e^x\ge 1+x$ pour tout réel $x$ : la proposition B est vraie.

**Étape 2 — Réfuter A.** En $x=1$, $e^1\approx 2{,}72$ et $1+1=2$, donc $e^1>2$ : l'inégalité $e^x\le 1+x$ est fausse.

**Étape 3 — Réfuter C et D.** En $x=-1$, $e^{-1}\approx 0{,}37$ et $1-(-1)=2$, donc $e^{-1}<1-x$ : les propositions C et D sont fausses.

> **Conclusion.** La bonne réponse est la proposition B : « $e^x\ge 1+x$ pour tout réel $x$ ».`,
    r`**Étape 1 — Poser la fonction différence.** On veut comparer $e^x$ et $1+x$. Posons $h(x)=e^x-1-x$, définie et dérivable sur $\mathbb{R}$. Alors $h'(x)=e^x-1$.

**Étape 2 — Étudier le signe de $h'$.** On a $h'(x)<0$ pour $x<0$, $h'(x)=0$ pour $x=0$ et $h'(x)>0$ pour $x>0$. La fonction $h$ est donc décroissante sur $]-\infty\,;\,0]$ et croissante sur $[0\,;\,+\infty[$ : elle atteint son minimum en $0$.

**Étape 3 — Calculer le minimum.** On a $h(0)=e^0-1-0=1-1=0$. Ainsi $h(x)\ge 0$ pour tout réel $x$, ce qui donne $e^x\ge 1+x$. L'affirmation est vraie.

> **Conclusion.** La réponse est « vrai » : pour tout réel $x$, $e^x\ge 1+x$.`,
    r`**Étape 1 — Valider A.** L'inégalité $e^x\ge 1+x$ est vraie pour tout réel $x$ (inégalité de tangente à la courbe convexe de l'exponentielle en $0$). A est vraie.

**Étape 2 — Valider C et D.** En remplaçant $x$ par $-x$ dans A, on obtient $e^{-x}\ge 1-x$ pour tout réel $x$ : C est vraie. De plus, $e^x\ge 1+x$ et $1+x>x$, donc $e^x>x$ pour tout réel $x$ : D est vraie.

**Étape 3 — Réfuter B.** En $x=-1$, $e^{-1}\approx 0{,}37$ tandis que $1-(-1)=2$, donc $e^{-1}<1-x$. B est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $e^x\ge 1+x$ pour tout réel $x$ », la proposition C : « $e^{-x}\ge 1-x$ pour tout réel $x$ » et la proposition D : « $e^x\ge x$ pour tout réel $x$ ».`,
    r`**Étape 1 — Reconnaître l'expression.** La fonction $h(x)=e^x-1-x$ est exactement l'écart entre $e^x$ et $1+x$. L'inégalité fondamentale $e^x\ge 1+x$ pour tout réel $x$ signifie que $h(x)\ge 0$ pour tout réel $x$.

**Étape 2 — Identifier le cas d'égalité.** L'égalité $h(x)=0$ a lieu si et seulement si $x=0$. On a donc $h(0)=e^0-1-0=0$, et $h(x)>0$ pour $x\ne 0$.

**Étape 3 — Conclure.** La fonction $h$ est minorée par $0$ et atteint cette valeur en $0$ : son minimum sur $\mathbb{R}$ vaut $0$.

> **Conclusion.** La valeur cherchée est $\boxed{0}$.`,
    r`**Étape 1 — Étudier la fonction différence.** Posons $h(x)=e^x-1-x$. L'égalité $e^x=1+x$ équivaut à $h(x)=0$. On a $h'(x)=e^x-1$.

**Étape 2 — Localiser le minimum.** La dérivée $h'$ est négative sur $]-\infty\,;\,0[$ et positive sur $]0\,;\,+\infty[$. La fonction $h$ décroît puis croît, et son minimum est atteint en $x=0$. Il vaut $h(0)=0$.

**Étape 3 — Conclure sur l'égalité.** Ainsi $h(x)\ge 0$ pour tout réel $x$, avec égalité seulement en $x=0$. L'égalité $e^x=1+x$ a donc lieu seulement pour $x=0$, ce qui correspond à la proposition C.

> **Conclusion.** La bonne réponse est la proposition C : « seulement pour $x=0$ ».`,
    r`**Étape 1 — Dériver la fonction.** On pose $h(x)=e^x-x$, définie et dérivable sur $\mathbb{R}$. Sa dérivée est $h'(x)=e^x-1$.

**Étape 2 — Étudier les variations.** On a $h'(x)<0$ pour $x<0$ et $h'(x)>0$ pour $x>0$ : $h$ est décroissante sur $]-\infty\,;\,0]$ et croissante sur $[0\,;\,+\infty[$. Elle atteint donc son minimum en $x=0$.

**Étape 3 — Calculer le minimum.** On obtient $h(0)=e^0-0=1$. Le minimum de $h$ sur $\mathbb{R}$ vaut donc $1$.

> **Conclusion.** La valeur cherchée est $\boxed{1}$.`,
    r`**Étape 1 — Calculer la dérivée.** On a $h(x)=e^x-1-x$, donc $h'(x)=e^x-1$.

**Étape 2 — Étudier le signe.** La fonction $h'$ s'annule en $x=0$ et $e^x-1<0$ pour $x<0$. Ainsi $h$ est décroissante sur $]-\infty\,;\,0]$ et non croissante sur $\mathbb{R}$ : elle décroît puis croît.

**Étape 3 — Conclure.** La fonction $h$ n'est pas croissante sur $\mathbb{R}$ (par exemple $h(-1)=e^{-1}\approx 0{,}37$ alors que $h(0)=0$, donc $h(-1)>h(0)$). L'affirmation est fausse.

> **Conclusion.** La réponse est « faux » : $h$ est décroissante sur $]-\infty\,;\,0]$ puis croissante sur $[0\,;\,+\infty[$.`,
    r`**Étape 1 — Valider A et B.** L'inégalité $e^x\ge 1+x$ est vraie pour tout réel $x$ : A est vraie. L'égalité $e^x=1+x$ a lieu si et seulement si $x=0$ : B est vraie.

**Étape 2 — Valider C.** Si $x\ne 0$, la fonction $h(x)=e^x-1-x$ est strictement positive : en effet, $h$ décroît sur $]-\infty\,;\,0]$ puis croît sur $[0\,;\,+\infty[$, avec $h(0)=0$. Donc $e^x>1+x$ pour tout $x\ne 0$ : C est vraie.

**Étape 3 — Réfuter D.** L'inégalité $e^x\ge 1+x$ est vraie pour tout réel $x$, donc il n'existe aucun réel $x$ tel que $e^x<1+x$. D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $e^x\ge 1+x$ pour tout réel $x$. », la proposition B : « L'égalité $e^x=1+x$ équivaut à $x=0$. » et la proposition C : « Pour tout réel $x\ne 0$, on a $e^x>1+x$. ».`,
    r`**Étape 1 — Calculer la dérivée première.** On a $h(x)=e^x-1-x$, donc $h'(x)=e^x-1$ pour tout réel $x$.

**Étape 2 — Calculer la dérivée seconde.** En dérivant $h'$, on obtient $h''(x)=e^x$ pour tout réel $x$.

**Étape 3 — Évaluer en $0$.** On a $h''(0)=e^0=1$. Ce résultat confirme que $h$ est convexe ($h''>0$), ce qui est cohérent avec le fait que $h$ atteint un minimum en $0$.

> **Conclusion.** La valeur cherchée est $\boxed{1}$.`,
    r`**Étape 1 — Utiliser l'inégalité fondamentale.** Pour tout réel $x$, on a $e^x\ge 1+x$. En retranchant $x$ aux deux membres, on obtient $e^x-x\ge 1$ pour tout réel $x$.

**Étape 2 — Vérifier l'égalité.** En $x=0$, on a $e^0-0=1$, donc la valeur $1$ est atteinte. L'écart $e^x-x-1=e^x-1-x$ est positif ou nul et ne s'annule qu'en $0$.

**Étape 3 — Choisir la proposition.** La fonction $x\mapsto e^x-x$ est donc minorée par $1$ sur $\mathbb{R}$ : la proposition A est vraie. Les valeurs $0$ ou strictement négatives sont impossibles, et l'expression n'est pas constante égale à $1$.

> **Conclusion.** La bonne réponse est la proposition A : « $e^x-x\ge 1$ ».`,
    r`**Étape 1 — Tester un contre-exemple.** L'inégalité annoncée est $e^x\ge 1-x$ pour tout réel $x$. Prenons $x=-1$.

**Étape 2 — Calculer les deux membres.** D'une part $e^{-1}=\frac{1}{e}\approx 0{,}37$. D'autre part $1-(-1)=1+1=2$.

**Étape 3 — Conclure.** On a $e^{-1}<2$, donc $e^{-1}<1-(-1)$ : l'inégalité $e^x\ge 1-x$ est fausse en $x=-1$. L'affirmation est donc fausse. (L'inégalité correcte obtenue en posant $t=-x$ est $e^{-x}\ge 1-x$.)

> **Conclusion.** La réponse est « faux » : par exemple, pour $x=-1$, $e^{-1}\approx 0{,}37<2=1-x$.`,
    r`**Étape 1 — Valider A.** La fonction $h(x)=e^x-1-x$ a pour dérivée $h'(x)=e^x-1$. A est vraie.

**Étape 2 — Valider B et C.** Pour $x<0$, on a $e^x<e^0=1$, donc $h'(x)=e^x-1<0$ : B est vraie. La dérivée change de signe en $0$ (négative avant, positive après), donc $h$ atteint son minimum en $x=0$ : C est vraie.

**Étape 3 — Réfuter D.** On a $h(0)=e^0-1-0=1-1=0$, et non $1$. D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $h'(x)=e^x-1$ pour tout réel $x$. », la proposition B : « $h'(x)<0$ pour tout $x<0$. » et la proposition C : « $h$ admet un minimum en $x=0$. ».`,
    r`**Étape 1 — Dériver la fonction.** On a $h(x)=e^x-1-x$, donc $h'(x)=e^x-1$ pour tout réel $x$.

**Étape 2 — Résoudre l'inéquation $h'(x)\ge 0$.** Comme $e^x\ge 1=e^0$ équivaut à $x\ge 0$, la dérivée $h'$ est positive sur $[0\,;\,+\infty[$ et négative sur $]-\infty\,;\,0]$.

**Étape 3 — Conclure.** La fonction $h$ est croissante sur $[0\,;\,+\infty[$ et sur aucun intervalle commençant avant $0$ (elle y décroît). La plus petite valeur de $a$ telle que $h$ soit croissante sur $[a\,;\,+\infty[$ est donc $a=0$.

> **Conclusion.** La valeur cherchée est $\boxed{0}$.`,
    r`**Étape 1 — Appliquer l'inégalité avec $x=0{,}5$.** Pour tout réel $x$, $e^x\ge 1+x$. En choisissant $x=0{,}5$, on obtient $e^{0{,}5}\ge 1+0{,}5$.

**Étape 2 — Calculer le minorant.** On a $1+0{,}5=1{,}5$. Le minorant fourni par l'inégalité est donc $1{,}5$.

**Étape 3 — Vérifier la cohérence.** La valeur exacte est $e^{0{,}5}=\sqrt{e}\approx 1{,}65$, qui est bien supérieure ou égale à $1{,}5$, et l'égalité n'a pas lieu car $0{,}5\ne 0$.

> **Conclusion.** Le minorant obtenu est $\boxed{1{,}5}$.`,
    r`**Étape 1 — Effectuer le changement de variable.** L'inégalité $e^t\ge 1+t$ est valable pour tout réel $t$. Posons $t=-x$, où $x$ est un réel quelconque : $t$ est bien réel.

**Étape 2 — Remplacer dans l'inégalité.** On obtient $e^{-x}\ge 1+(-x)$, c'est-à-dire $e^{-x}\ge 1-x$ pour tout réel $x$.

**Étape 3 — Choisir la proposition.** Cette inégalité correspond à la proposition D. La proposition B est l'inégalité fondamentale elle-même écrite avec $1-x$, et elle est fausse en $x=-1$ ; les propositions A et C sont fausses de même.

> **Conclusion.** La bonne réponse est la proposition D : « $e^{-x}\ge 1-x$ pour tout réel $x$ ».`,
    r`**Étape 1 — Rappeler l'inégalité fondamentale.** Pour tout réel $x$, on a $e^x\ge 1+x$, avec égalité si et seulement si $x=0$.

**Étape 2 — Analyser l'énoncé.** L'énoncé demande s'il existe un réel $x$ tel que $e^x<1+x$, c'est-à-dire tel que la courbe de l'exponentielle passe sous la droite d'équation $y=1+x$.

**Étape 3 — Conclure.** L'inégalité $e^x\ge 1+x$ étant vraie pour tout réel $x$, un tel réel n'existe pas. L'affirmation est fausse.

> **Conclusion.** La réponse est « faux » : pour tout réel $x$, $e^x\ge 1+x$.`,
    r`**Étape 1 — Valider A.** L'inégalité $e^x\ge 1+x$ est vraie pour tout réel $x$ (tangente en $0$ à la courbe convexe de l'exponentielle). A est vraie.

**Étape 2 — Valider C et D.** En posant $t=-x$ dans A, on obtient $e^{-x}\ge 1-x$ pour tout réel $x$ : C est vraie. En posant $t=2x$ dans A, on obtient $e^{2x}\ge 1+2x$ pour tout réel $x$ : D est vraie.

**Étape 3 — Réfuter B.** En $x=-1$, on a $e^{-1}\approx 0{,}37$ tandis que $1+(-1)+\frac{(-1)^2}{2}=1-1+0{,}5=0{,}5$. Donc $e^{-1}<1+x+\frac{x^2}{2}$ en $x=-1$ : B est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $e^x\ge 1+x$ pour tout réel $x$ », la proposition C : « $e^{-x}\ge 1-x$ pour tout réel $x$ » et la proposition D : « $e^{2x}\ge 1+2x$ pour tout réel $x$ ».`,
    r`**Étape 1 — Traduire l'intersection en équation.** Un point d'abscisse $x$ appartient aux deux courbes si et seulement si $e^x=x+m$, c'est-à-dire $e^x-x=m$. Posons $h(x)=e^x-x$.

**Étape 2 — Étudier les variations de $h$.** On a $h'(x)=e^x-1$, négative sur $]-\infty\,;\,0[$ et positive sur $]0\,;\,+\infty[$. La fonction $h$ est décroissante puis croissante, avec un minimum en $0$ égal à $h(0)=e^0-0=1$. De plus, $h(x)\to+\infty$ quand $x\to+\infty$ et quand $x\to-\infty$ (car alors $-x\to+\infty$ et $e^x\to 0$).

**Étape 3 — Discuter le nombre de solutions.** L'équation $h(x)=m$ a : aucune solution si $m<1$ ; une seule solution, $x=0$, si $m=1$ ; deux solutions si $m>1$. L'intersection est donc unique si et seulement si $m=1$.

> **Conclusion.** La valeur cherchée est $\boxed{1}$.`,
    r`**Étape 1 — Justifier la méthode de la différence.** Posons $h(x)=e^x-1-x$. On a $h'(x)=e^x-1$. Comme $e^x\ge 1$ équivaut à $x\ge 0$, la dérivée est négative sur $]-\infty\,;\,0[$ et positive sur $]0\,;\,+\infty[$ : $h$ décroît puis croît et atteint son minimum en $0$, avec $h(0)=0$.

**Étape 2 — Conclure pour la proposition A.** On a donc $h(x)\ge h(0)=0$ pour tout réel $x$, soit $e^x\ge 1+x$. La méthode décrite en A est correcte.

**Étape 3 — Écarter les autres méthodes.** B est faux : $e^x\ge 1$ est vraie, mais $1\ge 1+x$ est fausse pour $x>0$. C est faux : $h$ n'est pas croissante sur $\mathbb{R}$, elle décroît avant $0$. D est un raisonnement circulaire : multiplier l'inégalité à démontrer suppose qu'elle est déjà vraie.

> **Conclusion.** La bonne réponse est la proposition A : « Étudier $h(x)=e^x-1-x$ et montrer que $h$ atteint en $0$ son minimum, égal à $0$. ».`,
  ],
  "tle-derivation-convexite-p6-s2": [
    r`**Étape 1 — Poser la fonction différence.** Pour $x>0$, l'équation $\ln x=x-1$ équivaut à $h(x)=x-1-\ln x=0$. La fonction $h$ est dérivable sur $]0\,;\,+\infty[$ et $h'(x)=1-\frac{1}{x}=\frac{x-1}{x}$.

**Étape 2 — Étudier les variations.** Comme $x>0$, le signe de $h'(x)$ est celui de $x-1$ : $h$ est décroissante sur $]0\,;\,1]$ et croissante sur $[1\,;\,+\infty[$. Elle atteint donc son minimum en $x=1$.

**Étape 3 — Calculer le minimum.** On a $h(1)=1-1-\ln 1=0$. Ainsi $h(x)\ge 0$ pour tout $x>0$, avec égalité seulement en $x=1$. L'unique solution est donc $1$.

> **Conclusion.** La valeur cherchée est $\boxed{1}$.`,
    r`**Étape 1 — Utiliser la concavité de $\ln$.** La fonction $\ln$ est concave sur $]0\,;\,+\infty[$ car sa dérivée seconde est $-\frac{1}{x^2}<0$. Sa courbe est donc située sous chacune de ses tangentes.

**Étape 2 — Écrire la tangente en $1$.** On a $\ln 1=0$ et la dérivée en $1$ vaut $\frac{1}{1}=1$. La tangente en $1$ est $y=0+1(x-1)=x-1$. La courbe étant sous cette tangente, $\ln x\le x-1$ pour tout $x>0$ : la proposition A est vraie.

**Étape 3 — Réfuter les autres.** En $x=2$, $\ln 2\approx 0{,}69$ : on a $\ln 2<1=2-1$, donc B est fausse ; et $\ln 2\ge 2$ est faux, donc D est fausse. Enfin $0{,}69\le 1-2=-1$ est faux, donc C est fausse.

> **Conclusion.** La bonne réponse est la proposition A : « $\ln x\le x-1$ pour tout $x>0$ ».`,
    r`**Étape 1 — Poser la fonction différence.** On veut comparer $\ln x$ et $x-1$ pour $x>0$. Posons $h(x)=x-1-\ln x$, dérivable sur $]0\,;\,+\infty[$, avec $h'(x)=1-\frac{1}{x}=\frac{x-1}{x}$.

**Étape 2 — Étudier le signe de $h'$.** Pour $x>0$, $h'(x)<0$ sur $]0\,;\,1[$ et $h'(x)>0$ sur $]1\,;\,+\infty[$. La fonction $h$ est donc décroissante sur $]0\,;\,1]$ puis croissante sur $[1\,;\,+\infty[$ : elle atteint son minimum en $1$.

**Étape 3 — Calculer le minimum.** On obtient $h(1)=1-1-\ln 1=0$. Donc $h(x)\ge 0$ pour tout $x>0$, soit $\ln x\le x-1$. L'affirmation est vraie.

> **Conclusion.** La réponse est « vrai » : pour tout réel $x>0$, $\ln x\le x-1$.`,
    r`**Étape 1 — Valider A.** L'inégalité $\ln x\le x-1$ est vraie pour tout $x>0$ : c'est l'inégalité de tangente à la courbe concave de $\ln$ en $1$. A est vraie.

**Étape 2 — Valider B et C.** Comme $x-1<x$, on a $\ln x\le x-1<x$, donc $\ln x<x$ pour tout $x>0$ : B est vraie. La fonction $\ln$ étant concave, sa courbe est sous sa tangente en $e$, d'équation $y=1+\frac{1}{e}(x-e)=\frac{x}{e}$, donc $\ln x\le \frac{x}{e}$ pour tout $x>0$ : C est vraie.

**Étape 3 — Réfuter D.** En $x=2$, $\ln 2\approx 0{,}69$ alors que $2-1=1$, donc $\ln 2<2-1$ : D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $\ln x\le x-1$ pour tout $x>0$ », la proposition B : « $\ln x<x$ pour tout $x>0$ » et la proposition C : « $\ln x\le \frac{x}{e}$ pour tout $x>0$ ».`,
    r`**Étape 1 — Dériver la fonction.** Pour $x>0$, la fonction $h(x)=x-1-\ln x$ est dérivable et $h'(x)=1-\frac{1}{x}=\frac{x-1}{x}$.

**Étape 2 — Étudier les variations.** Le dénominateur $x$ est positif, donc $h'(x)$ a le signe de $x-1$. La fonction $h$ est décroissante sur $]0\,;\,1]$ et croissante sur $[1\,;\,+\infty[$ : son minimum est atteint en $x=1$.

**Étape 3 — Calculer le minimum.** On a $h(1)=1-1-\ln 1=0-0=0$. Le minimum de $h$ sur $]0\,;\,+\infty[$ vaut donc $0$.

> **Conclusion.** La valeur cherchée est $\boxed{0}$.`,
    r`**Étape 1 — Effectuer le changement de variable.** Posons $x=1+t$. La condition $x>0$ équivaut à $1+t>0$, c'est-à-dire $t>-1$. L'inégalité $\ln x\le x-1$ est valable pour tout $x>0$.

**Étape 2 — Remplacer $x$ par $1+t$.** On obtient $\ln(1+t)\le (1+t)-1$, soit $\ln(1+t)\le t$ pour tout $t>-1$.

**Étape 3 — Choisir la proposition.** C'est la proposition B. L'égalité a lieu si et seulement si $x=1$, c'est-à-dire $t=0$.

> **Conclusion.** La bonne réponse est la proposition B : « $\ln(1+t)\le t$ pour tout $t>-1$ ».`,
    r`**Étape 1 — Appliquer l'inégalité avec $x=2$.** Pour tout réel $x>0$, on a $\ln x\le x-1$. En choisissant $x=2$, qui est bien strictement positif, on obtient $\ln 2\le 2-1$.

**Étape 2 — Calculer le majorant.** On a $2-1=1$, donc $\ln 2\le 1$.

**Étape 3 — Vérifier la cohérence.** La valeur exacte est $\ln 2\approx 0{,}69$, qui est bien inférieure à $1$. De plus $2\ne 1$, donc l'inégalité est même stricte : $\ln 2<1$.

> **Conclusion.** Le majorant obtenu est $\boxed{1}$.`,
    r`**Étape 1 — Rappeler le cas d'égalité.** L'inégalité $\ln x\le x-1$ est vraie pour tout $x>0$, avec égalité si et seulement si $x=1$.

**Étape 2 — Vérifier avec une valeur.** Pour $x=2$, on a $\ln 2\approx 0{,}69$ et $2-1=1$. Or $0{,}69<1$, donc $\ln 2<2-1$ : l'égalité n'est pas vérifiée en $x=2$.

**Étape 3 — Conclure.** L'égalité $\ln x=x-1$ n'a pas lieu pour tout $x>0$ ; elle n'est vraie qu'en $x=1$. L'affirmation est fausse.

> **Conclusion.** La réponse est « faux » : l'égalité $\ln x=x-1$ n'a lieu qu'en $x=1$.`,
    r`**Étape 1 — Valider A.** L'inégalité $\ln(1+t)\le t$ pour tout $t>-1$ s'obtient en posant $x=1+t$ dans $\ln x\le x-1$ : A est vraie.

**Étape 2 — Valider B et C.** Pour $t=0{,}1>-1$, l'inégalité A donne $\ln 1{,}1\le 0{,}1$ : B est vraie. Pour $x>0$, $\ln x\le x-1$ équivaut, en retranchant $x$, à $\ln x-x\le -1$ : C est vraie.

**Étape 3 — Réfuter D.** On a $\ln 2\approx 0{,}69$, donc $\ln 2<1$ et non $\ln 2\ge 1$. D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Pour tout $t>-1$, $\ln(1+t)\le t$. », la proposition B : « $\ln 1{,}1\le 0{,}1$. » et la proposition C : « Pour tout $x>0$, $\ln x-x\le -1$. ».`,
    r`**Étape 1 — Dériver la fonction.** Pour $x>0$, $h(x)=x-1-\ln x$ a pour dérivée $h'(x)=1-\frac{1}{x}=\frac{x-1}{x}$.

**Étape 2 — Évaluer en $x=1$.** On remplace $x$ par $1$ dans $h'(x)$ : $h'(1)=1-\frac{1}{1}=1-1=0$.

**Étape 3 — Interpréter.** Cette dérivée nulle confirme que la fonction $h$ admet un minimum en $x=1$ (elle décroît avant $1$ et croît après). La valeur de $h'(1)$ est bien $0$.

> **Conclusion.** La valeur cherchée est $\boxed{0}$.`,
    r`**Étape 1 — Identifier la fonction à optimiser.** On étudie $f(x)=\ln x-x$ sur $]0\,;\,+\infty[$. Cette fonction est l'écart entre $\ln x$ et $x$, ou encore l'opposé de $x-\ln x$.

**Étape 2 — Étudier les variations.** On a $f'(x)=\frac{1}{x}-1=\frac{1-x}{x}$. Pour $x>0$, $f'(x)>0$ sur $]0\,;\,1[$ et $f'(x)<0$ sur $]1\,;\,+\infty[$ : $f$ est croissante puis décroissante, et atteint son maximum en $x=1$.

**Étape 3 — Calculer ce maximum.** On obtient $f(1)=\ln 1-1=0-1=-1$. Le maximum vaut donc $-1$, ce qui correspond à la proposition B.

> **Conclusion.** La bonne réponse est la proposition B : « $-1$ ».`,
    r`**Étape 1 — Rappeler l'inégalité.** Pour tout réel $x>0$, on a $\ln x\le x-1$.

**Étape 2 — Analyser la demande.** L'énoncé demande s'il existe un réel $x>0$ tel que $\ln x>x-1$, c'est-à-dire tel que la courbe de $\ln$ passe au-dessus de la droite d'équation $y=x-1$, qui est sa tangente en $1$.

**Étape 3 — Conclure.** La courbe de $\ln$ étant située sous cette tangente, l'inégalité stricte $\ln x>x-1$ n'est jamais vérifiée pour $x>0$. L'affirmation est fausse.

> **Conclusion.** La réponse est « faux » : pour tout réel $x>0$, $\ln x\le x-1$.`,
    r`**Étape 1 — Valider A et B.** L'inégalité $\ln x\le x-1$ est vraie pour tout $x>0$ : A est vraie. Comme $x-1<x$, on a $\ln x\le x-1<x$, donc $\ln x<x$ : B est vraie.

**Étape 2 — Valider C.** Pour $x>0$, on a $\frac{1}{x}>0$. En appliquant l'inégalité A à $\frac{1}{x}$, on obtient $\ln\frac{1}{x}\le \frac{1}{x}-1$ : C est vraie.

**Étape 3 — Réfuter D.** En $x=2$, $\ln 2\approx 0{,}69$ et $x-1=1$, donc $\ln 2<2-1$ : D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $\ln x\le x-1$ », la proposition B : « $\ln x<x$ » et la proposition C : « $\ln\frac{1}{x}\le \frac{1}{x}-1$ ».`,
    r`**Étape 1 — Dériver la fonction.** Pour $x>0$, $h(x)=x-1-\ln x$ est dérivable et $h'(x)=1-\frac{1}{x}=\frac{x-1}{x}$.

**Étape 2 — Déterminer le signe de la dérivée.** Comme $x>0$, le signe de $h'(x)$ est celui de $x-1$ : $h'(x)<0$ pour $0<x<1$ et $h'(x)>0$ pour $x>1$.

**Étape 3 — Conclure.** La fonction $h$ est décroissante sur $]0\,;\,1]$ et croissante sur $[1\,;\,+\infty[$ : elle atteint donc son minimum en $x=1$. La valeur de $x$ cherchée est $1$.

> **Conclusion.** La valeur cherchée est $\boxed{1}$.`,
    r`**Étape 1 — Écrire $0{,}8$ sous la forme $1+t$.** On a $0{,}8=1+(-0{,}2)$, donc on choisit $t=-0{,}2$. On vérifie que $t>-1$ puisque $-0{,}2>-1$.

**Étape 2 — Appliquer l'inégalité $\ln(1+t)\le t$.** Pour ce $t$, l'inégalité donne $\ln(0{,}8)=\ln(1-0{,}2)\le -0{,}2$.

**Étape 3 — Vérifier la cohérence.** La valeur exacte est $\ln 0{,}8\approx -0{,}223$, qui est bien inférieure ou égale à $-0{,}2$. Le majorant est donc $-0{,}2$.

> **Conclusion.** Le majorant obtenu est $\boxed{-0{,}2}$.`,
    r`**Étape 1 — Justifier la méthode de la différence.** Posons $f(x)=x-1-\ln x$ sur $]0\,;\,+\infty[$. On a $f'(x)=1-\frac{1}{x}=\frac{x-1}{x}$. La dérivée est négative sur $]0\,;\,1[$ et positive sur $]1\,;\,+\infty[$ : $f$ décroît puis croît et atteint son minimum en $1$, avec $f(1)=0$.

**Étape 2 — Conclure pour la proposition D.** On a donc $f(x)\ge 0$ pour tout $x>0$, soit $x-1-\ln x\ge 0$, c'est-à-dire $\ln x\le x-1$. La démarche D est correcte.

**Étape 3 — Écarter les autres.** A est faux : $\ln x\le x$ ne permet pas de retrancher $1$ au membre de droite. B est faux : $\ln$ est concave, sa courbe est sous ses tangentes et non au-dessus. C est faux : $f$ n'est pas croissante sur tout $]0\,;\,+\infty[$, elle décroît avant $1$.

> **Conclusion.** La bonne réponse est la proposition D : « Étudier $f(x)=x-1-\ln x$ et montrer que $f$ atteint en $1$ son minimum, égal à $0$. ».`,
    r`**Étape 1 — Rappeler l'inégalité correcte.** Pour tout réel $t>-1$, l'inégalité issue de $\ln x\le x-1$ par le changement de variable $x=1+t$ est $\ln(1+t)\le t$.

**Étape 2 — Tester une valeur.** Prenons $t=1>-1$. Alors $\ln(1+t)=\ln 2\approx 0{,}69$ tandis que $t=1$. On a donc $\ln 2<1$, ce qui contredit l'inégalité $\ln(1+t)\ge t$ annoncée.

**Étape 3 — Conclure.** L'inégalité $\ln(1+t)\ge t$ est fausse pour $t=1$ (elle ne serait vraie qu'en $t=0$). L'affirmation est fausse.

> **Conclusion.** La réponse est « faux » : pour tout $t>-1$, $\ln(1+t)\le t$.`,
    r`**Étape 1 — Valider A et B.** L'inégalité $\ln x\le x-1$ est vraie pour tout $x>0$ : A est vraie. L'égalité a lieu si et seulement si $x=1$, comme le montre l'étude de $x-1-\ln x$ : B est vraie.

**Étape 2 — Valider C.** En posant $x=1+t$ avec $t>-1$ dans A, on obtient $\ln(1+t)\le (1+t)-1=t$ : C est vraie.

**Étape 3 — Réfuter D.** La dérivée seconde de $\ln$ est $-\frac{1}{x^2}<0$ sur $]0\,;\,+\infty[$ : $\ln$ est concave, et non convexe. D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Pour tout $x>0$, $\ln x\le x-1$. », la proposition B : « L'égalité $\ln x=x-1$ a lieu si et seulement si $x=1$. » et la proposition C : « Pour tout $t>-1$, $\ln(1+t)\le t$. ».`,
    r`**Étape 1 — Identifier le changement de variable.** On a $1+\frac{1}{4}=1{,}25$. On se place donc dans l'inégalité $\ln(1+t)\le t$ avec $t=\frac{1}{4}$. La condition $t>-1$ est bien vérifiée.

**Étape 2 — Appliquer l'inégalité.** On obtient $\ln\left(1+\frac{1}{4}\right)=\ln 1{,}25\le \frac{1}{4}=0{,}25$.

**Étape 3 — Vérifier la cohérence.** La valeur exacte est $\ln 1{,}25\approx 0{,}223$, bien inférieure ou égale à $0{,}25$. Le majorant obtenu est donc $0{,}25$.

> **Conclusion.** Le majorant obtenu est $\boxed{0{,}25}$.`,
    r`**Étape 1 — Reconnaître la concavité de $\ln$.** La fonction $f(x)=\ln x$ a pour dérivée $f'(x)=\frac{1}{x}$ et pour dérivée seconde $f''(x)=-\frac{1}{x^2}<0$ sur $]0\,;\,+\infty[$. Elle est donc concave, et non convexe : la proposition A est fausse.

**Étape 2 — Étudier la tangente en $1$.** On a $f(1)=0$ et $f'(1)=1$. La tangente en $1$ a pour équation $y=x-1$. Par concavité, la courbe est sous ses tangentes, donc $\ln x\le x-1$ pour tout $x>0$ : la proposition C est vraie.

**Étape 3 — Réfuter B et D.** En $x=2$, $\ln 2\approx 0{,}69<1=2-1$, donc $\ln x\ge x-1$ est fausse : B est fausse. Enfin, l'égalité $\ln x=x-1$ n'a lieu qu'en $x=1$, donc une seule solution et non deux : D est fausse.

> **Conclusion.** La bonne réponse est la proposition C : « La tangente en $1$ a pour équation $y=x-1$ et la courbe est en dessous, donc $\ln x\le x-1$ pour tout $x>0$. ».`,
  ],
  "tle-derivation-convexite-p6-s3": [
    r`**Étape 1 — Poser la fonction différence.** Pour $x>0$, l'équation $\ln x=1-\frac{1}{x}$ équivaut à $h(x)=\ln x-1+\frac{1}{x}=0$. La fonction $h$ est dérivable sur $]0\,;\,+\infty[$ et $h'(x)=\frac{1}{x}-\frac{1}{x^2}=\frac{x-1}{x^2}$.

**Étape 2 — Étudier les variations.** Comme $x^2>0$, $h'(x)$ a le signe de $x-1$ : $h$ est décroissante sur $]0\,;\,1]$ et croissante sur $[1\,;\,+\infty[$. Elle atteint donc son minimum en $x=1$.

**Étape 3 — Calculer le minimum.** On obtient $h(1)=\ln 1-1+\frac{1}{1}=0-1+1=0$. Ainsi $h(x)\ge 0$ pour tout $x>0$, avec égalité seulement en $x=1$. L'unique solution est $1$.

> **Conclusion.** La valeur cherchée est $\boxed{1}$.`,
    r`**Étape 1 — Démontrer l'inégalité.** Appliquons l'inégalité $\ln t\le t-1$ au réel $t=\frac{1}{x}>0$. On obtient $\ln\frac{1}{x}\le \frac{1}{x}-1$, soit $-\ln x\le \frac{1}{x}-1$. En multipliant par $-1$ — ce qui renverse l'inégalité — il vient $\ln x\ge 1-\frac{1}{x}$ pour tout $x>0$. La proposition A est vraie.

**Étape 2 — Réfuter B et D.** En $x=2$, $\ln 2\approx 0{,}69$ et $1-\frac{1}{2}=0{,}5$, donc $\ln 2>0{,}5$ : les inégalités $\ln x\le 1-\frac{1}{x}$ et $\ln x\le \frac{1}{x}-1$ sont fausses en $x=2$.

**Étape 3 — Réfuter C.** En $x=2$, $1+\frac{1}{2}=1{,}5$ et $\ln 2\approx 0{,}69<1{,}5$, donc $\ln x\ge 1+\frac{1}{x}$ est fausse.

> **Conclusion.** La bonne réponse est la proposition A : « $\ln x\ge 1-\frac{1}{x}$ pour tout $x>0$ ».`,
    r`**Étape 1 — Appliquer l'inégalité du logarithme.** Pour tout réel $t>0$, on sait que $\ln t\le t-1$. Choisissons $t=\frac{1}{x}$, qui est bien strictement positif lorsque $x>0$.

**Étape 2 — Simplifier.** On obtient $\ln\frac{1}{x}\le \frac{1}{x}-1$. Or $\ln\frac{1}{x}=-\ln x$. Donc $-\ln x\le \frac{1}{x}-1$. En multipliant les deux membres par $-1$, l'ordre est renversé : $\ln x\ge 1-\frac{1}{x}$.

**Étape 3 — Conclure.** L'inégalité est vraie pour tout $x>0$, avec égalité lorsque $\frac{1}{x}=1$, c'est-à-dire $x=1$.

> **Conclusion.** La réponse est « vrai » : pour tout réel $x>0$, $\ln x\ge 1-\frac{1}{x}$.`,
    r`**Étape 1 — Valider A et B.** En appliquant $\ln t\le t-1$ à $t=\frac{1}{x}$, on obtient $\ln x\ge 1-\frac{1}{x}$ pour tout $x>0$ : A est vraie. L'inégalité $\ln x\le x-1$ est l'inégalité fondamentale du logarithme : B est vraie.

**Étape 2 — Valider C.** Pour $x>0$, on calcule $(x-1)-\left(1-\frac{1}{x}\right)=x-2+\frac{1}{x}=\frac{x^2-2x+1}{x}=\frac{(x-1)^2}{x}\ge 0$. Donc $1-\frac{1}{x}\le x-1$ : C est vraie.

**Étape 3 — Réfuter D.** En $x=2$, $\ln 2\approx 0{,}69$ tandis que $1-\frac{1}{2}=0{,}5$, donc $\ln 2>0{,}5$ : D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $\ln x\ge 1-\frac{1}{x}$ pour tout $x>0$ », la proposition B : « $\ln x\le x-1$ pour tout $x>0$ » et la proposition C : « $1-\frac{1}{x}\le x-1$ pour tout $x>0$ ».`,
    r`**Étape 1 — Dériver la fonction.** Pour $x>0$, $h(x)=\ln x-1+\frac{1}{x}$ est dérivable et $h'(x)=\frac{1}{x}-\frac{1}{x^2}=\frac{x-1}{x^2}$.

**Étape 2 — Étudier le signe.** Le dénominateur $x^2$ est strictement positif, donc $h'(x)$ a le signe de $x-1$ : $h$ est décroissante sur $]0\,;\,1]$ et croissante sur $[1\,;\,+\infty[$. Son minimum est atteint en $x=1$.

**Étape 3 — Calculer ce minimum.** On obtient $h(1)=\ln 1-1+\frac{1}{1}=0-1+1=0$. Le minimum de $h$ sur $]0\,;\,+\infty[$ vaut donc $0$.

> **Conclusion.** La valeur cherchée est $\boxed{0}$.`,
    r`**Étape 1 — Appliquer l'inégalité à $\frac{1}{x}$.** Pour tout $t>0$, on a $\ln t\le t-1$. Avec $t=\frac{1}{x}$ (qui est positif car $x>0$), on obtient $\ln\frac{1}{x}\le \frac{1}{x}-1$.

**Étape 2 — Utiliser la propriété du logarithme.** On sait que $\ln\frac{1}{x}=-\ln x$. L'inégalité devient donc $-\ln x\le \frac{1}{x}-1$.

**Étape 3 — Isoler $\ln x$.** En multipliant par $-1$, l'inégalité change de sens : $\ln x\ge 1-\frac{1}{x}$ pour tout $x>0$. Cela correspond à la proposition B.

> **Conclusion.** La bonne réponse est la proposition B : « $\ln x\ge 1-\frac{1}{x}$ pour tout $x>0$ ».`,
    r`**Étape 1 — Relier $f$ à une fonction connue.** On a $f(x)=1-\frac{1}{x}-\ln x=-\left(\ln x-1+\frac{1}{x}\right)$. La fonction $h(x)=\ln x-1+\frac{1}{x}$ est minorée par $0$ et atteint son minimum $0$ en $x=1$.

**Étape 2 — En déduire le maximum de $f$.** En multipliant par $-1$, on obtient $f(x)=-h(x)\le 0$ pour tout $x>0$, et $f(1)=0$. Le maximum de $f$ sur $]0\,;\,+\infty[$ est donc $0$, atteint en $x=1$.

**Étape 3 — Vérification directe.** On peut aussi calculer $f'(x)=\frac{1}{x^2}-\frac{1}{x}=\frac{1-x}{x^2}$ : positive sur $]0\,;\,1[$, négative sur $]1\,;\,+\infty[$, donc $f$ est croissante puis décroissante et atteint bien son maximum $0$ en $1$.

> **Conclusion.** La valeur cherchée est $\boxed{0}$.`,
    r`**Étape 1 — Rappeler le cas d'égalité.** L'inégalité $\ln x\ge 1-\frac{1}{x}$ est vraie pour tout $x>0$, avec égalité si et seulement si $x=1$.

**Étape 2 — Tester une autre valeur.** Pour $x=2$, on a $\ln 2\approx 0{,}69$ et $1-\frac{1}{2}=0{,}5$. On a donc $\ln 2>0{,}5$, et l'égalité n'est pas vérifiée en $x=2$.

**Étape 3 — Conclure.** L'égalité $\ln x=1-\frac{1}{x}$ n'a pas lieu pour tout $x>0$ : elle n'est vraie qu'en $x=1$. L'affirmation est fausse.

> **Conclusion.** La réponse est « faux » : l'égalité $\ln x=1-\frac{1}{x}$ n'a lieu qu'en $x=1$.`,
    r`**Étape 1 — Valider A et B.** L'inégalité $\ln x\ge 1-\frac{1}{x}$ est vraie pour tout $x>0$ : A est vraie. L'égalité a lieu si et seulement si $x=1$ : B est vraie.

**Étape 2 — Valider C.** En regroupant les deux inégalités fondamentales $\ln x\le x-1$ et $\ln x\ge 1-\frac{1}{x}$, on obtient $1-\frac{1}{x}\le \ln x\le x-1$ pour tout $x>0$ : C est vraie.

**Étape 3 — Réfuter D.** La fonction $h(x)=\ln x-1+\frac{1}{x}$ a pour dérivée $h'(x)=\frac{x-1}{x^2}$, négative sur $]0\,;\,1[$ et positive sur $]1\,;\,+\infty[$. Elle est donc décroissante sur $]0\,;\,1]$ puis croissante, et non décroissante sur tout $]0\,;\,+\infty[$ : D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Pour tout $x>0$, $\ln x\ge 1-\frac{1}{x}$. », la proposition B : « L'égalité $\ln x=1-\frac{1}{x}$ a lieu si et seulement si $x=1$. » et la proposition C : « Pour tout $x>0$, $1-\frac{1}{x}\le \ln x\le x-1$. ».`,
    r`**Étape 1 — Appliquer l'inégalité avec $x=2$.** Pour tout réel $x>0$, on a $\ln x\ge 1-\frac{1}{x}$. En prenant $x=2$, qui est bien strictement positif, on obtient $\ln 2\ge 1-\frac{2}{2}$.

**Étape 2 — Calculer le minorant.** On a $1-\frac{1}{2}=\frac{1}{2}=0{,}5$. Donc $\ln 2\ge 0{,}5$.

**Étape 3 — Vérifier la cohérence.** La valeur exacte est $\ln 2\approx 0{,}69$, qui est bien supérieure ou égale à $0{,}5$, et l'inégalité est même stricte car $2\ne 1$.

> **Conclusion.** Le minorant obtenu est $\boxed{0{,}5}$.`,
    r`**Étape 1 — Dériver la fonction.** Pour $x>0$, $h(x)=\ln x+\frac{1}{x}$ est dérivable et $h'(x)=\frac{1}{x}-\frac{1}{x^2}=\frac{x-1}{x^2}$.

**Étape 2 — Étudier les variations.** Le dénominateur $x^2$ est positif, donc $h'(x)$ a le signe de $x-1$ : $h$ est décroissante sur $]0\,;\,1]$ et croissante sur $[1\,;\,+\infty[$. Elle atteint son minimum en $x=1$.

**Étape 3 — Calculer le minimum.** On obtient $h(1)=\ln 1+\frac{1}{1}=0+1=1$. Le minimum vaut donc $1$, ce qui correspond à la proposition C.

> **Conclusion.** La bonne réponse est la proposition C : « $1$ ».`,
    r`**Étape 1 — Rappeler le sens correct de l'inégalité.** Pour tout réel $x>0$, on a $\ln x\ge 1-\frac{1}{x}$, et non l'inégalité inverse.

**Étape 2 — Tester une valeur.** Prenons $x=2$. Alors $\ln 2\approx 0{,}69$ et $1-\frac{1}{2}=0{,}5$. On a donc $\ln 2>0{,}5$, ce qui contredit l'inégalité $\ln x\le 1-\frac{1}{x}$.

**Étape 3 — Conclure.** L'inégalité proposée est fausse pour $x=2$ (elle ne serait vraie qu'en $x=1$). L'affirmation est donc fausse.

> **Conclusion.** La réponse est « faux » : pour tout réel $x>0$, $\ln x\ge 1-\frac{1}{x}$.`,
    r`**Étape 1 — Valider A.** En appliquant l'inégalité $\ln t\le t-1$ à $t=\frac{1}{x}>0$, on obtient $\ln\frac{1}{x}\le \frac{1}{x}-1$ : A est vraie.

**Étape 2 — Valider B et C.** Comme $\ln\frac{1}{x}=-\ln x$, l'inégalité précédente s'écrit $-\ln x\le \frac{1}{x}-1$ : B est vraie. En multipliant par $-1$, on obtient $\ln x\ge 1-\frac{1}{x}$ : C est vraie.

**Étape 3 — Réfuter D.** En $x=\frac{1}{2}$, on a $\ln\frac{1}{2}\approx -0{,}69$ et $\frac{1}{1/2}-1=2-1=1$. Or $-0{,}69<1$, donc $\ln x\ge \frac{1}{x}-1$ est fausse : D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Pour tout $x>0$, $\ln\frac{1}{x}\le \frac{1}{x}-1$. », la proposition B : « Pour tout $x>0$, $-\ln x\le \frac{1}{x}-1$. » et la proposition C : « Pour tout $x>0$, $\ln x\ge 1-\frac{1}{x}$. ».`,
    r`**Étape 1 — Dériver la fonction.** Pour $x>0$, on a $h(x)=\ln x-1+\frac{1}{x}$, donc $h'(x)=\frac{1}{x}-\frac{1}{x^2}=\frac{x-1}{x^2}$.

**Étape 2 — Étudier le signe.** Comme $x^2>0$, $h'(x)<0$ pour $0<x<1$ et $h'(x)>0$ pour $x>1$. La fonction $h$ est donc décroissante sur $]0\,;\,1]$ et croissante sur $[1\,;\,+\infty[$.

**Étape 3 — Conclure.** Le minimum de $h$ est atteint en $x=1$. La valeur de $x$ cherchée est donc $1$.

> **Conclusion.** La valeur cherchée est $\boxed{1}$.`,
    r`**Étape 1 — Appliquer l'inégalité avec $x=4$.** Pour tout réel $x>0$, on a $\ln x\ge 1-\frac{1}{x}$. En choisissant $x=4$, qui est strictement positif, on obtient $\ln 4\ge 1-\frac{1}{4}$.

**Étape 2 — Calculer le minorant.** On a $1-\frac{1}{4}=\frac{3}{4}=0{,}75$. Donc $\ln 4\ge 0{,}75$.

**Étape 3 — Vérifier la cohérence.** La valeur exacte est $\ln 4=2\ln 2\approx 1{,}386$, bien supérieure à $0{,}75$, et l'inégalité est stricte car $4\ne 1$.

> **Conclusion.** Le minorant obtenu est $\boxed{0{,}75}$.`,
    r`**Étape 1 — Rassembler les deux inégalités.** Pour tout réel $x>0$, on a l'inégalité $\ln x\le x-1$ (courbe de $\ln$ sous sa tangente en $1$) et l'inégalité $\ln x\ge 1-\frac{1}{x}$ (obtenue en appliquant la première à $\frac{1}{x}$).

**Étape 2 — Conclure pour l'encadrement.** En regroupant ces deux résultats, on obtient $1-\frac{1}{x}\le \ln x\le x-1$ pour tout $x>0$. C'est la proposition D.

**Étape 3 — Écarter les autres.** Les propositions A et C affirment $x-1\le \ln x$, ce qui est faux dès que $x<1$ (par exemple en $x=\frac{1}{2}$). La proposition B affirme $\ln x\le 1-\frac{1}{x}$, faux en $x=2$ car $\ln 2\approx 0{,}69>0{,}5$.

> **Conclusion.** La bonne réponse est la proposition D : « $1-\frac{1}{x}\le \ln x\le x-1$ pour tout $x>0$ ».`,
    r`**Étape 1 — Étudier la fonction différence.** Posons $h(x)=\ln x-1+\frac{1}{x}$ pour $x>0$. L'égalité $\ln x=1-\frac{1}{x}$ équivaut à $h(x)=0$. On a $h'(x)=\frac{1}{x}-\frac{1}{x^2}=\frac{x-1}{x^2}$.

**Étape 2 — Localiser le minimum.** La dérivée est négative sur $]0\,;\,1[$ et positive sur $]1\,;\,+\infty[$. La fonction $h$ décroît puis croît et atteint son minimum en $x=1$, avec $h(1)=0-1+1=0$.

**Étape 3 — Conclure sur l'égalité.** On a donc $h(x)\ge 0$ pour tout $x>0$, avec égalité uniquement en $x=1$. L'égalité $\ln x=1-\frac{1}{x}$ a bien lieu si et seulement si $x=1$. L'affirmation est vraie.

> **Conclusion.** La réponse est « vrai » : $\ln x=1-\frac{1}{x}$ si et seulement si $x=1$.`,
    r`**Étape 1 — Valider A et B.** L'inégalité $\ln x\ge 1-\frac{1}{x}$ est vraie pour tout $x>0$ : A est vraie. L'égalité correspond au minimum $0$ de $h(x)=\ln x-1+\frac{1}{x}$, atteint uniquement en $x=1$ : B est vraie.

**Étape 2 — Valider C.** Pour $x>0$, on a $(x-1)-\left(1-\frac{1}{x}\right)=\frac{x^2-2x+1}{x}=\frac{(x-1)^2}{x}\ge 0$, donc $1-\frac{1}{x}\le x-1$ : C est vraie.

**Étape 3 — Réfuter D.** En $x=\frac{1}{2}$, $\ln\frac{1}{2}\approx -0{,}69$ et $\frac{1}{1/2}-1=1$, donc $\ln x<\frac{1}{x}-1$ : D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Pour tout $x>0$, $\ln x\ge 1-\frac{1}{x}$. », la proposition B : « L'égalité $\ln x=1-\frac{1}{x}$ équivaut à $x=1$. » et la proposition C : « Pour tout $x>0$, $1-\frac{1}{x}\le x-1$. ».`,
    r`**Étape 1 — Obtenir la borne inférieure.** En $x=2$, l'inégalité $\ln x\ge 1-\frac{1}{x}$ donne $\ln 2\ge 1-\frac{1}{2}=\frac{1}{2}=0{,}5$.

**Étape 2 — Obtenir la borne supérieure.** En $x=2$, l'inégalité $\ln x\le x-1$ donne $\ln 2\le 2-1=1$.

**Étape 3 — Calculer la largeur.** L'encadrement obtenu est $0{,}5\le \ln 2\le 1$. Sa largeur vaut $1-0{,}5=0{,}5$.

> **Conclusion.** La largeur cherchée est $\boxed{0{,}5}$.`,
    r`**Étape 1 — Valider B.** L'inégalité $\ln x\ge 1-\frac{1}{x}$ est vraie pour tout $x>0$. L'égalité a lieu si et seulement si $x=1$, comme le montre l'étude de $h(x)=\ln x-1+\frac{1}{x}$ dont le minimum $0$ est atteint en $1$. La proposition B est vraie.

**Étape 2 — Réfuter A.** En $x=2$, $\ln 2\approx 0{,}69$ tandis que $1-\frac{1}{2}=0{,}5$, donc $\ln 2>0{,}5$ : l'inégalité $\ln x\le 1-\frac{1}{x}$ est fausse.

**Étape 3 — Réfuter C et D.** La dérivée seconde de $\ln$ est $-\frac{1}{x^2}<0$, donc $\ln$ est concave et non convexe : C est fausse. Enfin, l'équation $\ln x=1-\frac{1}{x}$ n'a qu'une solution, $x=1$, et non deux : D est fausse.

> **Conclusion.** La bonne réponse est la proposition B : « Pour tout $x>0$, $1-\frac{1}{x}\le \ln x$, avec égalité si et seulement si $x=1$. ».`,
  ],
  "tle-derivation-convexite-p6-s4": [
    r`**Étape 1 — Utiliser l'inégalité fondamentale.** Pour tout réel $x<1$, on a $e^x\le \frac{1}{1-x}$, avec égalité si et seulement si $x=0$. L'équation $e^x=\frac{1}{1-x}$ équivaut donc à $x=0$.

**Étape 2 — Vérifier la valeur.** Pour $x=0$, on a $e^0=1$ et $\frac{1}{1-0}=1$, donc l'égalité est bien vérifiée. Pour tout $x<1$ avec $x\ne 0$, on a $e^x<\frac{1}{1-x}$.

**Étape 3 — Conclure.** L'unique réel $x<1$ solution est $0$.

> **Conclusion.** La valeur cherchée est $\boxed{0}$.`,
    r`**Étape 1 — Démontrer l'inégalité.** Pour $x<1$, on a $1-x>0$. Posons $t=-x>-1$ dans l'inégalité $\ln(1+t)\le t$ : on obtient $\ln(1-x)\le -x$. En multipliant par $-1$, $-\ln(1-x)\ge x$, c'est-à-dire $\ln\frac{1}{1-x}\ge x$. La fonction exponentielle étant croissante, $\frac{1}{1-x}\ge e^x$. La proposition B est vraie.

**Étape 2 — Réfuter A.** En $x=0$, on a $e^0=1$ et $\frac{1}{1-0}=1$ : l'égalité a lieu, donc $e^x\ge \frac{1}{1-x}$ n'est pas stricte et, en $x=-1$, $e^{-1}\approx 0{,}37<0{,}5=\frac{1}{2}$ : A est fausse.

**Étape 3 — Réfuter C et D.** En $x=-1$, $e^{-1}\approx 0{,}37$ tandis que $1-x=2$ et $1+x=0$ : on a $e^{-1}>0=1+(-1)$, donc $e^x\le 1+x$ est fausse, et $e^{-1}<2=1-x$, donc $e^x\le 1-x$ est fausse.

> **Conclusion.** La bonne réponse est la proposition B : « $e^x\le \frac{1}{1-x}$ pour tout $x<1$ ».`,
    r`**Étape 1 — Appliquer le logarithme.** Soit $x<1$. Alors $1-x>0$ et $\frac{1}{1-x}>0$. Posons $t=-x$ ; comme $x<1$, on a $t>-1$. L'inégalité $\ln(1+t)\le t$ donne $\ln(1-x)\le -x$.

**Étape 2 — Passer à l'inverse.** En multipliant par $-1$, on obtient $-\ln(1-x)\ge x$, soit $\ln\frac{1}{1-x}\ge x$. Comme la fonction exponentielle est strictement croissante, on en déduit $\frac{1}{1-x}\ge e^x$.

**Étape 3 — Cas d'égalité.** L'égalité dans $\ln(1+t)\le t$ a lieu si et seulement si $t=0$, donc $x=0$. L'affirmation est vraie.

> **Conclusion.** La réponse est « vrai » : pour tout réel $x<1$, $e^x\le \frac{1}{1-x}$.`,
    r`**Étape 1 — Valider A.** L'inégalité $e^x\le \frac{1}{1-x}$ est vraie pour tout $x<1$ : A est vraie.

**Étape 2 — Valider C.** Pour $x<1$, on a $1-x>0$, donc son inverse $\frac{1}{1-x}$ est strictement positif : C est vraie.

**Étape 3 — Valider D et réfuter B.** L'inégalité $e^x\ge 1+x$ est vraie pour tout réel $x$, donc en particulier pour $x<1$ : D est vraie. En $x=-1$, $e^{-1}\approx 0{,}37$ et $\frac{1}{1-(-1)}=0{,}5$, donc $e^{-1}<0{,}5$ : l'inégalité $e^x\ge \frac{1}{1-x}$ est fausse. B est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $e^x\le \frac{1}{1-x}$ pour tout $x<1$ », la proposition C : « $\frac{1}{1-x}>0$ pour tout $x<1$ » et la proposition D : « $e^x\ge 1+x$ pour tout $x<1$ ».`,
    r`**Étape 1 — Dériver la fonction.** Posons $f(x)=(1-x)e^x$, définie et dérivable sur $]-\infty\,;\,1[$. On a $f'(x)=-e^x+(1-x)e^x=-xe^x$.

**Étape 2 — Étudier le signe de $f'$.** Comme $e^x>0$ pour tout réel $x$, $f'(x)$ a le signe de $-x$ : $f'(x)>0$ pour $x<0$ et $f'(x)<0$ pour $0<x<1$. La fonction $f$ est donc croissante sur $]-\infty\,;\,0]$ et décroissante sur $[0\,;\,1[$ : elle atteint son maximum en $x=0$.

**Étape 3 — Calculer ce maximum.** On obtient $f(0)=(1-0)e^0=1\times 1=1$. Le maximum de $f$ sur $]-\infty\,;\,1[$ vaut donc $1$.

> **Conclusion.** La valeur cherchée est $\boxed{1}$.`,
    r`**Étape 1 — Se ramener au logarithme.** Pour $x<1$, les deux membres de $e^x\le \frac{1}{1-x}$ sont strictement positifs. Comme $\ln$ est strictement croissante, cette inégalité équivaut à $x\le \ln\frac{1}{1-x}=-\ln(1-x)$, c'est-à-dire $\ln(1-x)\le -x$.

**Étape 2 — Reconnaître l'inégalité du cours.** En posant $t=-x$, la condition $x<1$ devient $t>-1$. L'inégalité $\ln(1+t)\le t$ s'écrit alors $\ln(1-x)\le -x$. C'est la proposition B.

**Étape 3 — Écarter les autres.** L'inégalité $\ln(1-x)\ge -x$ est fausse (en $x=-1$, $\ln 2>1$). L'inégalité $\ln(1+x)\le x$ ne concerne pas $1-x$, et $\ln(1-x)\ge x$ est fausse en $x=0$ puisque $\ln 1=0=x$.

> **Conclusion.** La bonne réponse est la proposition B : « $\ln(1-x)\le -x$ pour tout $x<1$ ».`,
    r`**Étape 1 — Appliquer l'inégalité avec $x=0{,}5$.** Pour tout réel $x<1$, on a $e^x\le \frac{1}{1-x}$. En choisissant $x=0{,}5$, qui est bien strictement inférieur à $1$, on obtient $e^{0{,}5}\le \frac{1}{1-0{,}5}$.

**Étape 2 — Calculer le majorant.** On a $1-0{,}5=0{,}5$, donc $\frac{1}{0{,}5}=2$. Ainsi $e^{0{,}5}\le 2$.

**Étape 3 — Vérifier la cohérence.** La valeur exacte est $e^{0{,}5}=\sqrt{e}\approx 1{,}65$, qui est bien inférieure ou égale à $2$. Comme $0{,}5\ne 0$, l'inégalité est même stricte.

> **Conclusion.** Le majorant obtenu est $\boxed{2}$.`,
    r`**Étape 1 — Rappeler le cas d'égalité.** L'inégalité $e^x\le \frac{1}{1-x}$ est vraie pour tout $x<1$, avec égalité si et seulement si $x=0$.

**Étape 2 — Tester une autre valeur.** Pour $x=-1$, on a $e^{-1}\approx 0{,}37$ et $\frac{1}{1-(-1)}=\frac{1}{2}=0{,}5$. On a donc $e^{-1}<0{,}5$ : l'égalité n'est pas vérifiée en $x=-1$.

**Étape 3 — Conclure.** L'égalité $e^x=\frac{1}{1-x}$ n'a pas lieu pour tout $x<1$ ; elle n'est vraie qu'en $x=0$. L'affirmation est fausse.

> **Conclusion.** La réponse est « faux » : l'égalité $e^x=\frac{1}{1-x}$ n'a lieu qu'en $x=0$.`,
    r`**Étape 1 — Valider A.** Pour $x<1$, on a $1-x>0$ et $\frac{1}{1-x}-(1+x)=\frac{1-(1-x)(1+x)}{1-x}=\frac{1-(1-x^2)}{1-x}=\frac{x^2}{1-x}\ge 0$. Donc $\frac{1}{1-x}\ge 1+x$ : A est vraie.

**Étape 2 — Valider B et C.** L'inégalité $e^x\le \frac{1}{1-x}$ est vraie pour tout $x<1$, avec égalité si et seulement si $x=0$ : B est vraie. En posant $t=-x>-1$ dans $\ln(1+t)\le t$, on obtient $\ln(1-x)\le -x$ pour tout $x<1$ : C est vraie.

**Étape 3 — Réfuter D.** En $x=-1$, $e^{-1}\approx 0{,}37<0{,}5=\frac{1}{1-(-1)}$, donc $e^x\ge \frac{1}{1-x}$ est fausse. D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Pour tout $x<1$, $\frac{1}{1-x}\ge 1+x$. », la proposition B : « Pour tout $x<1$, $e^x\le \frac{1}{1-x}$, avec égalité si et seulement si $x=0$. » et la proposition C : « Pour tout $x<1$, $\ln(1-x)\le -x$. ».`,
    r`**Étape 1 — Calculer la dérivée de $f$.** On a $f(x)=\frac{1}{1-x}-e^x$ pour $x<1$. La dérivée de $x\mapsto \frac{1}{1-x}$ est $x\mapsto \frac{1}{(1-x)^2}$ (car la dérivée de $(1-x)^{-1}$ est $-(1-x)^{-2}\times(-1)$). Ainsi $f'(x)=\frac{1}{(1-x)^2}-e^x$.

**Étape 2 — Évaluer en $0$.** On remplace $x$ par $0$ : $f'(0)=\frac{1}{(1-0)^2}-e^0=\frac{1}{1}-1=1-1=0$.

**Étape 3 — Interpréter.** Cette dérivée nulle en $0$ confirme que $f$ atteint en $0$ son minimum, qui vaut $f(0)=1-1=0$, cohérent avec $f(x)\ge 0$ sur $]-\infty\,;\,1[$.

> **Conclusion.** La valeur cherchée est $\boxed{0}$.`,
    r`**Étape 1 — Rappeler l'inégalité et son cas d'égalité.** Pour tout $x<1$, on a $e^x\le \frac{1}{1-x}$, avec égalité si et seulement si $x=0$.

**Étape 2 — Vérifier $x=0$.** En $x=0$, $e^0=1$ et $\frac{1}{1-0}=1$ : l'égalité est bien vérifiée.

**Étape 3 — Choisir la proposition.** L'unique réel $x<1$ pour lequel $e^x=\frac{1}{1-x}$ est donc $x=0$. Cela correspond à la proposition C. La valeur $x=1$ est hors du domaine de définition, $x=-1$ donne $e^{-1}\approx 0{,}37\ne 0{,}5$, et $x=0$ existe bien.

> **Conclusion.** La bonne réponse est la proposition C : « $x=0$ ».`,
    r`**Étape 1 — Rappeler le domaine de validité.** L'inégalité $e^x\le \frac{1}{1-x}$ est démontrée pour $x<1$ : dans ce cas $1-x>0$ et le logarithme de $1-x$ existe.

**Étape 2 — Chercher un contre-exemple.** Prenons $x=2>1$. Alors $e^2\approx 7{,}39$ tandis que $\frac{1}{1-2}=\frac{1}{-1}=-1$. On a donc $e^2>-1$, ce qui contredit $e^x\le \frac{1}{1-x}$.

**Étape 3 — Conclure.** L'inégalité n'est pas vraie pour tout réel $x$ : elle n'est valable que pour $x<1$, où le second membre est positif. L'affirmation est fausse.

> **Conclusion.** La réponse est « faux » : l'inégalité $e^x\le \frac{1}{1-x}$ n'est vraie que pour $x<1$.`,
    r`**Étape 1 — Valider A et B.** Pour $x<1$, on a $1-x>0$ : A est vraie. En posant $t=-x>-1$ dans $\ln(1+t)\le t$, on obtient $\ln(1-x)\le -x$ : B est vraie.

**Étape 2 — Valider C.** En multipliant l'inégalité B par $-1$, on obtient $-\ln(1-x)\ge x$. Or $\ln\frac{1}{1-x}=\ln 1-\ln(1-x)=-\ln(1-x)$. Donc $\ln\frac{1}{1-x}\ge x$ : C est vraie.

**Étape 3 — Réfuter D.** La fonction exponentielle a pour dérivée $e^x>0$ : elle est strictement croissante sur $\mathbb{R}$, et non décroissante. D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Pour $x<1$, on a $1-x>0$. », la proposition B : « Pour $x<1$, on a $\ln(1-x)\le -x$. » et la proposition C : « Pour $x<1$, on a $\ln\frac{1}{1-x}=-\ln(1-x)\ge x$. ».`,
    r`**Étape 1 — Appliquer l'inégalité avec $x=-1$.** Pour tout réel $x<1$, on a $e^x\le \frac{1}{1-x}$. En choisissant $x=-1$, qui est bien strictement inférieur à $1$, on obtient $e^{-1}\le \frac{1}{1-(-1)}$.

**Étape 2 — Calculer le majorant.** On a $1-(-1)=1+1=2$, donc $\frac{1}{2}=0{,}5$. Ainsi $e^{-1}\le 0{,}5$.

**Étape 3 — Vérifier la cohérence.** La valeur exacte est $e^{-1}=\frac{1}{e}\approx 0{,}37$, bien inférieure à $0{,}5$. Comme $-1\ne 0$, l'inégalité est même stricte.

> **Conclusion.** Le majorant obtenu est $\boxed{0{,}5}$.`,
    r`**Étape 1 — Relier $f$ à l'inégalité du cours.** On pose $f(x)=\frac{1}{1-x}-e^x$ pour $x<1$. L'inégalité $e^x\le \frac{1}{1-x}$ équivaut à $f(x)\ge 0$ pour tout $x<1$.

**Étape 2 — Identifier le minimum.** L'égalité $e^x=\frac{1}{1-x}$ a lieu si et seulement si $x=0$. On a donc $f(x)\ge 0$ pour tout $x<1$, avec $f(0)=\frac{1}{1-0}-e^0=1-1=0$.

**Étape 3 — Conclure.** La fonction $f$ est minorée par $0$ et atteint cette valeur en $x=0$ : son minimum sur $]-\infty\,;\,1[$ vaut $0$.

> **Conclusion.** La valeur cherchée est $\boxed{0}$.`,
    r`**Étape 1 — Justifier la démarche A.** Pour $x<1$, on a $1-x>0$ et $e^x>0$ : les deux membres de $e^x\le \frac{1}{1-x}$ sont strictement positifs. La fonction $\ln$ étant strictement croissante, l'inégalité équivaut à $x\le \ln\frac{1}{1-x}=-\ln(1-x)$, soit $\ln(1-x)\le -x$. Or cette dernière inégalité est vraie pour tout $x<1$ (elle s'obtient en posant $t=-x>-1$ dans $\ln(1+t)\le t$). La démarche A est correcte et aboutit.

**Étape 2 — Réfuter B.** L'inégalité $\ln(1-x)\ge -x$ est fausse : en $x=-1$, $\ln 2\approx 0{,}69$ tandis que $-x=1$, donc $\ln 2<1$. B est fausse.

**Étape 3 — Réfuter C et D.** La tangente en $0$ à la courbe convexe de l'exponentielle donne $e^x\ge 1+x$, qui ne donne pas la majoration cherchée : C est fausse. Enfin, pour $x<1$, $1-x>0$ et non négatif : multiplier par $1-x$ conserve le sens de l'inégalité, donc D est fausse.

> **Conclusion.** La bonne réponse est la proposition A : « Appliquer $\ln$ aux deux membres, qui sont strictement positifs, puis utiliser $\ln(1-x)\le -x$. ».`,
    r`**Étape 1 — Écrire l'équivalence.** Soit $x<1$. Les quantités $e^x$ et $\frac{1}{1-x}$ sont strictement positives et $\ln$ est strictement croissante. Ainsi $e^x\le \frac{1}{1-x}$ équivaut à $\ln(e^x)\le \ln\frac{1}{1-x}$, c'est-à-dire $x\le -\ln(1-x)$.

**Étape 2 — Réorganiser.** L'inégalité $x\le -\ln(1-x)$ équivaut à $\ln(1-x)\le -x$. Les deux inégalités sont donc bien équivalentes pour tout $x<1$.

**Étape 3 — Conclure.** L'équivalence annoncée est correcte. L'affirmation est vraie.

> **Conclusion.** La réponse est « vrai » : pour tout réel $x<1$, $e^x\le \frac{1}{1-x}$ équivaut à $\ln(1-x)\le -x$.`,
    r`**Étape 1 — Valider A, C et D.** L'inégalité $e^x\le \frac{1}{1-x}$ est vraie pour tout $x<1$ : A est vraie. En posant $t=-x>-1$ dans $\ln(1+t)\le t$, on obtient $\ln(1-x)\le -x$ : C est vraie. Enfin, $e^x\le \frac{1}{1-x}$ et $1-x>0$ donnent, en multipliant par $1-x$, $(1-x)e^x\le 1$ : D est vraie.

**Étape 2 — Réfuter B.** En $x=-1$, $e^{-1}\approx 0{,}37$ et $\frac{1}{1-(-1)}=0{,}5$, donc $e^{-1}<0{,}5$ : l'inégalité $e^x\ge \frac{1}{1-x}$ est fausse. B est fausse.

**Étape 3 — Conclure.** Les seules affirmations vraies sont A, C et D.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Pour tout $x<1$, $e^x\le \frac{1}{1-x}$. », la proposition C : « Pour tout $x<1$, $\ln(1-x)\le -x$. » et la proposition D : « Pour tout $x<1$, $(1-x)e^x\le 1$. ».`,
    r`**Étape 1 — Traduire l'inégalité.** Pour $x<1$, on a $1-x>0$. L'inégalité $e^x\le \frac{m}{1-x}$ équivaut à $(1-x)e^x\le m$. La plus petite constante $m$ convenant pour tout $x<1$ est donc la borne supérieure de $f(x)=(1-x)e^x$ sur $]-\infty\,;\,1[$.

**Étape 2 — Déterminer cette borne supérieure.** On a $f'(x)=-xe^x$, positive sur $]-\infty\,;\,0[$ et négative sur $]0\,;\,1[$ : $f$ atteint son maximum en $0$, de valeur $f(0)=1$. Donc $(1-x)e^x\le 1$ pour tout $x<1$, avec égalité en $0$.

**Étape 3 — Conclure.** La constante $m=1$ convient, et aucune constante plus petite ne convient puisque l'égalité $(1-x)e^x=1$ a lieu en $x=0$. Le plus petit réel $m$ est donc $1$.

> **Conclusion.** La valeur cherchée est $\boxed{1}$.`,
    r`**Étape 1 — Valider A.** Pour $x<1$, l'inégalité $e^x\le \frac{1}{1-x}$ donne, en multipliant par $1-x>0$, $(1-x)e^x\le 1$. A est vraie.

**Étape 2 — Valider B et C.** Pour $x<0$, on a $x\ne 0$, donc l'inégalité $e^x\le \frac{1}{1-x}$ est stricte : $e^x<\frac{1}{1-x}$. B est vraie. Pour $x<1$, $\ln(1-x)\le -x$ s'obtient avec $t=-x>-1$ dans $\ln(1+t)\le t$ : C est vraie.

**Étape 3 — Réfuter D.** En $x=-1$, $e^{-1}\approx 0{,}37$ tandis que $\frac{1}{1-(-1)}=0{,}5$, donc $e^{-1}<0{,}5$ : l'inégalité $e^x\ge \frac{1}{1-x}$ est fausse en $x=-1$. D est l'affirmation fausse.

> **Conclusion.** La bonne réponse est la proposition D : « Pour tout $x<1$, $e^x\ge \frac{1}{1-x}$. ».`,
  ],
  "tle-derivation-convexite-p6-s5": [
    r`**Étape 1 — Utiliser l'inégalité du cours.** Pour tout réel $x\ge 0$, on a $e^x\ge 1+x+\frac{x^2}{2}$, avec égalité si et seulement si $x=0$. L'équation $e^x=1+x+\frac{x^2}{2}$ équivaut donc à $x=0$.

**Étape 2 — Vérifier la valeur.** Pour $x=0$, on a $e^0=1$ et $1+0+\frac{0^2}{2}=1$, donc l'égalité est bien vérifiée. Pour tout $x>0$, on a $e^x>1+x+\frac{x^2}{2}$.

**Étape 3 — Conclure.** L'unique réel $x\ge 0$ solution est $0$.

> **Conclusion.** La valeur cherchée est $\boxed{0}$.`,
    r`**Étape 1 — Démontrer l'inégalité.** Posons $k(x)=e^x-1-x-\frac{x^2}{2}$. Alors $k'(x)=e^x-1-x$. D'après l'inégalité $e^x\ge 1+x$ pour tout réel $x$, on a $k'(x)\ge 0$ sur $[0\,;\,+\infty[$. Donc $k$ est croissante sur $[0\,;\,+\infty[$ et $k(x)\ge k(0)=0$ pour tout $x\ge 0$. Ainsi $e^x\ge 1+x+\frac{x^2}{2}$ : la proposition B est vraie.

**Étape 2 — Réfuter A et C.** En $x=1$, $e\approx 2{,}72$ tandis que $1+1+\frac{1}{2}=2{,}5$ et $1+1=2$ : on a $e>2{,}5$, donc $e^x\le 1+x+\frac{x^2}{2}$ et $e^x\le 1+x$ sont fausses.

**Étape 3 — Réfuter D.** En $x=1$, $1+1+1^2=3$ et $e\approx 2{,}72<3$, donc $e^x\ge 1+x+x^2$ est fausse en $x=1$.

> **Conclusion.** La bonne réponse est la proposition B : « $e^x\ge 1+x+\frac{x^2}{2}$ pour tout $x\ge 0$ ».`,
    r`**Étape 1 — Poser la fonction différence.** Pour $x\ge 0$, posons $k(x)=e^x-1-x-\frac{x^2}{2}$. On a $k'(x)=e^x-1-x$.

**Étape 2 — Étudier le signe de $k'$.** L'inégalité $e^x\ge 1+x$ est vraie pour tout réel $x$, donc $k'(x)\ge 0$ pour tout $x\ge 0$. La fonction $k$ est donc croissante sur $[0\,;\,+\infty[$.

**Étape 3 — Conclure.** Pour tout $x\ge 0$, $k(x)\ge k(0)=e^0-1-0-0=0$, soit $e^x\ge 1+x+\frac{x^2}{2}$. L'affirmation est vraie.

> **Conclusion.** La réponse est « vrai » : pour tout réel $x\ge 0$, $e^x\ge 1+x+\frac{x^2}{2}$.`,
    r`**Étape 1 — Valider A et B.** L'inégalité $e^x\ge 1+x+\frac{x^2}{2}$ est vraie pour tout $x\ge 0$ : A est vraie. Comme $\frac{x^2}{2}\ge 0$, on a $1+x+\frac{x^2}{2}\ge 1+x$, donc $e^x\ge 1+x$ pour tout $x\ge 0$ : B est vraie.

**Étape 2 — Valider C.** Pour tout réel $x$, $e^x\ge 1+x$ et $1+x\ge 1$ lorsque $x\ge 0$. Donc $e^x\ge 1$ pour tout $x\ge 0$ : C est vraie.

**Étape 3 — Réfuter D.** En $x=1$, $e\approx 2{,}72$ tandis que $1+1+\frac{1}{2}=2{,}5$. Donc $e>2{,}5$ : l'inégalité $e^x\le 1+x+\frac{x^2}{2}$ est fausse. D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $e^x\ge 1+x+\frac{x^2}{2}$ pour tout $x\ge 0$ », la proposition B : « $e^x\ge 1+x$ pour tout $x\ge 0$ » et la proposition C : « $e^x\ge 1$ pour tout $x\ge 0$ ».`,
    r`**Étape 1 — Appliquer l'inégalité avec $x=2$.** Pour tout réel $x\ge 0$, on a $e^x\ge 1+x+\frac{x^2}{2}$. En choisissant $x=2$, qui est bien positif ou nul, on obtient $e^2\ge 1+2+\frac{2^2}{2}$.

**Étape 2 — Calculer le minorant.** On a $\frac{2^2}{2}=\frac{4}{2}=2$, donc $1+2+\frac{2^2}{2}=1+2+2=5$. Ainsi $e^2\ge 5$.

**Étape 3 — Vérifier la cohérence.** La valeur exacte est $e^2\approx 7{,}39$, qui est bien supérieure ou égale à $5$, et l'inégalité est même stricte car $2\ne 0$.

> **Conclusion.** Le minorant obtenu est $\boxed{5}$.`,
    r`**Étape 1 — Se ramener à une comparaison.** Pour montrer que $e^x\ge 1+x+\frac{x^2}{2}$ sur $[0\,;\,+\infty[$, on pose $k(x)=e^x-1-x-\frac{x^2}{2}$. L'inégalité équivaut à $k(x)\ge 0$ pour tout $x\ge 0$. C'est la proposition B.

**Étape 2 — Vérifier la méthode.** On calcule $k'(x)=e^x-1-x$. D'après l'inégalité $e^x\ge 1+x$, on a $k'(x)\ge 0$, donc $k$ est croissante et $k(x)\ge k(0)=0$. La méthode aboutit.

**Étape 3 — Écarter les autres.** Les fonctions $e^x-1-x$ et $1+x+\frac{x^2}{2}-e^x$ ne mesurent pas l'écart dans le bon sens, et $e^x-1+x+\frac{x^2}{2}$ a une dérivée $e^x-1+x$ qui n'est pas toujours positive. Seule la fonction de la proposition B convient.

> **Conclusion.** La bonne réponse est la proposition B : « $k(x)=e^x-1-x-\frac{x^2}{2}$ ».`,
    r`**Étape 1 — Calculer la dérivée.** On a $k(x)=e^x-1-x-\frac{x^2}{2}$ pour $x\ge 0$, donc $k'(x)=e^x-1-x$.

**Étape 2 — Évaluer en $0$.** On remplace $x$ par $0$ : $k'(0)=e^0-1-0=1-1=0$.

**Étape 3 — Interpréter.** La dérivée de $k$ s'annule en $0$. Comme $k(x)\ge 1+x$ pour tout $x$, on a en fait $k'(x)=e^x-1-x\ge 0$ sur $[0\,;\,+\infty[$ : $k$ est croissante et son minimum est atteint en $0$.

> **Conclusion.** La valeur cherchée est $\boxed{0}$.`,
    r`**Étape 1 — Rappeler le domaine de validité.** L'inégalité $e^x\ge 1+x+\frac{x^2}{2}$ est démontrée pour $x\ge 0$ : elle utilise la positivité de $x$ pour comparer $k(x)$ à $k(0)$.

**Étape 2 — Tester une valeur négative.** Prenons $x=-1<0$. Alors $e^{-1}=\frac{1}{e}\approx 0{,}37$ tandis que $1+(-1)+\frac{(-1)^2}{2}=1-1+\frac{1}{2}=0{,}5$. On a donc $e^{-1}<0{,}5$.

**Étape 3 — Conclure.** L'inégalité est fausse en $x=-1$ : elle n'est pas vraie pour tout réel $x$, seulement pour $x\ge 0$. L'affirmation est fausse.

> **Conclusion.** La réponse est « faux » : en $x=-1$, $e^{-1}\approx 0{,}37<0{,}5=1+(-1)+\frac{(-1)^2}{2}$.`,
    r`**Étape 1 — Vérifier A.** On a $k(x)=e^x-1-x-\frac{x^2}{2}$, donc $k'(x)=e^x-1-x$, et non $e^x-1+x$. A est fausse.

**Étape 2 — Vérifier B et C.** L'inégalité $e^x\ge 1+x$ pour tout réel $x$ donne $k'(x)=e^x-1-x\ge 0$ pour tout $x\ge 0$ : B est vraie. Une fonction dont la dérivée est positive ou nulle sur un intervalle y est croissante, donc $k$ est croissante sur $[0\,;\,+\infty[$ : C est vraie.

**Étape 3 — Vérifier D.** On calcule $k(0)=e^0-1-0-\frac{0^2}{2}=1-1=0$, donc D est vraie.

> **Conclusion.** Les bonnes réponses sont la proposition B : « Pour tout $x\ge 0$, $k'(x)\ge 0$. », la proposition C : « $k$ est croissante sur $[0\,;\,+\infty[$. » et la proposition D : « $k(0)=0$. ».`,
    r`**Étape 1 — Appliquer l'inégalité avec $x=1$.** Pour tout réel $x\ge 0$, on a $e^x\ge 1+x+\frac{x^2}{2}$. En prenant $x=1$, on obtient $e^1\ge 1+1+\frac{1^2}{2}$.

**Étape 2 — Calculer le minorant.** On a $1+1+\frac{1}{2}=2+0{,}5=2{,}5$. Donc $e\ge 2{,}5$.

**Étape 3 — Vérifier la cohérence.** La valeur exacte est $e\approx 2{,}718$, bien supérieure à $2{,}5$, et l'inégalité est stricte car $1\ne 0$.

> **Conclusion.** Le minorant obtenu est $\boxed{2{,}5}$.`,
    r`**Étape 1 — Identifier la fonction.** On étudie $k(x)=e^x-1-x-\frac{x^2}{2}$ sur $[0\,;\,+\infty[$.

**Étape 2 — Déterminer le minimum.** On a $k'(x)=e^x-1-x\ge 0$ d'après l'inégalité $e^x\ge 1+x$. La fonction $k$ est donc croissante sur $[0\,;\,+\infty[$ et son minimum est atteint en $x=0$.

**Étape 3 — Calculer ce minimum.** On obtient $k(0)=e^0-1-0-\frac{0^2}{2}=1-1=0$. Le minimum vaut donc $0$, ce qui correspond à la proposition C.

> **Conclusion.** La bonne réponse est la proposition C : « $0$ ».`,
    r`**Étape 1 — Chercher un contre-exemple.** L'inégalité annoncée est $e^x\ge 1+x+\frac{x^2}{2}$ pour $x<0$. Prenons $x=-1$.

**Étape 2 — Calculer les deux membres.** D'une part $e^{-1}=\frac{1}{e}\approx 0{,}37$. D'autre part $1+(-1)+\frac{(-1)^2}{2}=1-1+\frac{1}{2}=0{,}5$.

**Étape 3 — Conclure.** On a $e^{-1}<0{,}5$, donc $e^{-1}<1+(-1)+\frac{(-1)^2}{2}$ : l'inégalité est fausse en $x=-1$. L'affirmation est fausse.

> **Conclusion.** La réponse est « faux » : pour $x=-1$, $e^{-1}\approx 0{,}37<0{,}5=1+(-1)+\frac{(-1)^2}{2}$.`,
    r`**Étape 1 — Valider A, C et D.** L'inégalité $e^x\ge 1+x+\frac{x^2}{2}$ est vraie pour tout $x\ge 0$ : A est vraie. Comme $\frac{x^2}{2}\ge 0$, on a $1+x+\frac{x^2}{2}\ge 1+x$ : C est vraie. En retranchant $1+x+\frac{x^2}{2}$, A s'écrit $e^x-1-x-\frac{x^2}{2}\ge 0$ : D est vraie.

**Étape 2 — Réfuter B.** En $x=1$, $1+1+\frac{1}{2}=2{,}5$ tandis que $e\approx 2{,}72$, donc $1+x+\frac{x^2}{2}<e^x$ : B est fausse.

**Étape 3 — Conclure.** Les inégalités vraies pour tout $x\ge 0$ sont A, C et D.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $e^x\ge 1+x+\frac{x^2}{2}$ », la proposition C : « $1+x+\frac{x^2}{2}\ge 1+x$ » et la proposition D : « $e^x-1-x-\frac{x^2}{2}\ge 0$ ».`,
    r`**Étape 1 — Calculer la dérivée première.** On a $k(x)=e^x-1-x-\frac{x^2}{2}$ pour $x\ge 0$. En dérivant terme à terme, on obtient $k'(x)=e^x-1-x$ (la dérivée de $-\frac{x^2}{2}$ est $-x$).

**Étape 2 — Calculer la dérivée seconde.** En dérivant $k'$, on obtient $k''(x)=e^x-1$ pour tout $x\ge 0$.

**Étape 3 — Évaluer en $0$.** On remplace $x$ par $0$ : $k''(0)=e^0-1=1-1=0$. Ce résultat est cohérent avec le fait que $k'(0)=e^0-1-0=0$ et que $k'$ reste positive ou nulle sur $[0\,;\,+\infty[$.

> **Conclusion.** La valeur cherchée est $\boxed{0}$.`,
    r`**Étape 1 — Montrer que $m\ge\frac{1}{2}$.** Pour $x>0$, l'inégalité $e^x\ge 1+x+mx^2$ équivaut à $m\le\frac{e^x-1-x}{x^2}$. En faisant tendre $x$ vers $0$, le quotient a pour limite $\frac{1}{2}$ (développement limité de $e^x$). Donc $m\ge\frac{1}{2}$.

**Étape 2 — Montrer que $m=\frac{1}{2}$ convient.** L'inégalité du cours $e^x\ge 1+x+\frac{x^2}{2}$ est vraie pour tout $x\ge 0$. Donc $m=\frac{1}{2}$ convient.

**Étape 3 — Conclure.** Toute valeur $m\ge\frac{1}{2}$ convient, et aucune valeur plus petite ne convient. Le plus petit réel $m$ est donc $\frac{1}{2}$.

> **Conclusion.** La valeur cherchée est $\boxed{0{,}5}$.`,
    r`**Étape 1 — Calculer $k'$.** Avec $k(x)=e^x-1-x-\frac{x^2}{2}$, on obtient $k'(x)=e^x-1-x$.

**Étape 2 — Exploiter l'inégalité exponentielle.** L'inégalité $e^x\ge 1+x$ est vraie pour tout réel $x$ (tangente en $0$ à la courbe convexe de l'exponentielle). En réorganisant, $e^x-1-x\ge 0$, donc $k'(x)\ge 0$ sur $[0\,;\,+\infty[$.

**Étape 3 — Choisir la proposition.** C'est exactement l'argument de la proposition A. La proposition B utilise l'inégalité dans le mauvais sens, la proposition C se trompe sur le signe de $k''$ et la proposition D est un raisonnement sans justification.

> **Conclusion.** La bonne réponse est la proposition A : « On utilise $e^x\ge 1+x$ pour tout réel $x$, qui donne $k'(x)\ge 0$ sur $[0\,;\,+\infty[$. ».`,
    r`**Étape 1 — Poser la fonction différence.** Pour $x\ge 0$, posons $k(x)=e^x-1-x-\frac{x^2}{2}$. Alors $k'(x)=e^x-1-x\ge 0$ d'après $e^x\ge 1+x$.

**Étape 2 — En déduire l'inégalité.** La fonction $k$ est croissante sur $[0\,;\,+\infty[$ et $k(0)=0$, donc $k(x)\ge 0$ pour tout $x\ge 0$, soit $e^x\ge 1+x+\frac{x^2}{2}$.

**Étape 3 — Étudier le cas d'égalité.** On a $k'(x)=0$ seulement en $x=0$ sur $[0\,;\,+\infty[$ : $k$ est strictement croissante sur $[0\,;\,+\infty[$ et $k(x)>k(0)=0$ pour $x>0$. L'égalité a donc lieu si et seulement si $x=0$. L'affirmation est vraie.

> **Conclusion.** La réponse est « vrai » : pour tout réel $x\ge 0$, $e^x\ge 1+x+\frac{x^2}{2}$, avec égalité si et seulement si $x=0$.`,
    r`**Étape 1 — Valider A et B.** L'inégalité $e^x\ge 1+x+\frac{x^2}{2}$ pour $x\ge 0$, avec égalité seulement en $0$, est l'inégalité du cours : A est vraie. En posant $k(x)=e^x-1-x-\frac{x^2}{2}$, on a $k'(x)=e^x-1-x\ge 0$ sur $[0\,;\,+\infty[$ d'après $e^x\ge 1+x$ : B est vraie.

**Étape 2 — Réfuter C.** En $x=-1$, $e^{-1}\approx 0{,}37$ tandis que $1+(-1)+\frac{(-1)^2}{2}=0{,}5$, donc $e^{-1}<0{,}5$ : l'inégalité est fausse pour $x=-1$. C est fausse.

**Étape 3 — Valider D.** Le calcul précédent montre précisément que $e^{-1}<1+(-1)+\frac{(-1)^2}{2}$ : D est vraie.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Pour tout $x\ge 0$, $e^x\ge 1+x+\frac{x^2}{2}$, avec égalité si et seulement si $x=0$. », la proposition B : « Pour tout $x\in[0\,;\,+\infty[$, $k'(x)\ge 0$ où $k(x)=e^x-1-x-\frac{x^2}{2}$. » et la proposition D : « En $x=-1$, on a $e^{-1}<1+(-1)+\frac{(-1)^2}{2}$. ».`,
    r`**Étape 1 — Remplacer $x$ par $-1$.** Dans l'expression $1+x+\frac{x^2}{2}$, on remplace $x$ par $-1$ : on obtient $1+(-1)+\frac{(-1)^2}{2}$.

**Étape 2 — Calculer.** On a $1+(-1)=0$ et $(-1)^2=1$, donc $\frac{(-1)^2}{2}=\frac{1}{2}=0{,}5$. L'expression vaut donc $0+0{,}5=0{,}5$.

**Étape 3 — Interpréter.** Cette valeur $0{,}5$ est celle que l'on compare à $e^{-1}\approx 0{,}37$ pour montrer que l'inégalité $e^x\ge 1+x+\frac{x^2}{2}$ tombe en défaut pour $x=-1$.

> **Conclusion.** La valeur cherchée est $\boxed{0{,}5}$.`,
    r`**Étape 1 — Valider A.** L'inégalité $e^x\ge 1+x+\frac{x^2}{2}$ est vraie pour tout $x\ge 0$ : A est vraie. L'étude de $k(x)=e^x-1-x-\frac{x^2}{2}$ montre que $k$ est strictement croissante sur $[0\,;\,+\infty[$ avec $k(0)=0$, donc l'égalité a lieu seulement en $x=0$ : B est vraie.

**Étape 2 — Valider C.** On a $k'(x)=e^x-1-x$ et $e^x\ge 1+x$ pour tout réel $x$, donc $k'(x)\ge 0$ sur $[0\,;\,+\infty[$ : C est vraie.

**Étape 3 — Réfuter D.** En $x=-1$, $e^{-1}\approx 0{,}37$ tandis que $1+(-1)+\frac{(-1)^2}{2}=0{,}5$. Donc $e^{-1}<0{,}5$ : l'inégalité énoncée en D est fausse pour $x=-1$. C'est l'affirmation fausse.

> **Conclusion.** La bonne réponse est la proposition D : « Pour tout réel $x$, $e^x\ge 1+x+\frac{x^2}{2}$. ».`,
  ],
  "tle-derivation-convexite-p6-s6": [
    r`**Étape 1 — Utiliser l'inégalité du cours.** Pour tout réel $x\ge 0$, on a $\ln(1+x)\ge x-\frac{x^2}{2}$. On étudie le cas d'égalité à l'aide de $g(x)=\ln(1+x)-x+\frac{x^2}{2}$, qui est positif ou nul sur $[0\,;\,+\infty[$.

**Étape 2 — Vérifier la valeur.** Pour $x=0$, on a $\ln 1=0$ et $0-\frac{0^2}{2}=0$, donc l'égalité est bien vérifiée. Pour tout $x>0$, on a $\ln(1+x)>x-\frac{x^2}{2}$.

**Étape 3 — Conclure.** L'unique réel $x\ge 0$ solution est donc $0$.

> **Conclusion.** La valeur cherchée est $\boxed{0}$.`,
    r`**Étape 1 — Démontrer l'inégalité.** Posons $g(x)=\ln(1+x)-x+\frac{x^2}{2}$ pour $x\ge 0$. Alors $g'(x)=\frac{1}{1+x}-1+x=\frac{1-(1+x)+x(1+x)}{1+x}=\frac{x^2}{1+x}$. Pour $x\ge 0$, $x^2\ge 0$ et $1+x>0$, donc $g'(x)\ge 0$. La fonction $g$ est croissante sur $[0\,;\,+\infty[$ et $g(x)\ge g(0)=0$, soit $\ln(1+x)\ge x-\frac{x^2}{2}$ : la proposition B est vraie.

**Étape 2 — Réfuter A.** En $x=1$, $\ln 2\approx 0{,}69$ tandis que $1-\frac{1}{2}=0{,}5$, donc $\ln 2>0{,}5$ : l'inégalité $\ln(1+x)\le x-\frac{x^2}{2}$ est fausse.

**Étape 3 — Réfuter C et D.** En $x=1$, $\ln 2\approx 0{,}69$ est inférieur à $x=1$ et à $x+\frac{x^2}{2}=1{,}5$ : les inégalités $\ln(1+x)\ge x$ et $\ln(1+x)\ge x+\frac{x^2}{2}$ sont fausses.

> **Conclusion.** La bonne réponse est la proposition B : « $\ln(1+x)\ge x-\frac{x^2}{2}$ pour tout $x\ge 0$ ».`,
    r`**Étape 1 — Poser la fonction différence.** Pour $x\ge 0$, posons $g(x)=\ln(1+x)-x+\frac{x^2}{2}$. L'inégalité $\ln(1+x)\ge x-\frac{x^2}{2}$ équivaut à $g(x)\ge 0$.

**Étape 2 — Étudier les variations de $g$.** On a $g'(x)=\frac{1}{1+x}-1+x=\frac{x^2}{1+x}$. Pour $x\ge 0$, le numérateur et le dénominateur sont positifs, donc $g'(x)\ge 0$ : $g$ est croissante sur $[0\,;\,+\infty[$.

**Étape 3 — Conclure.** Pour tout $x\ge 0$, $g(x)\ge g(0)=\ln 1-0+0=0$, d'où $\ln(1+x)\ge x-\frac{x^2}{2}$. L'affirmation est vraie.

> **Conclusion.** La réponse est « vrai » : pour tout réel $x\ge 0$, $\ln(1+x)\ge x-\frac{x^2}{2}$.`,
    r`**Étape 1 — Valider A et B.** L'inégalité $\ln(1+x)\ge x-\frac{x^2}{2}$ est vraie pour tout $x\ge 0$ : A est vraie. L'inégalité $\ln(1+x)\le x$ est l'inégalité du logarithme $\ln(1+x)\le x$ pour $x\ge 0$ : B est vraie.

**Étape 2 — Valider C.** Pour $x\ge 0$, on a $1+x\ge 1$, donc $\ln(1+x)\ge\ln 1=0$ : C est vraie.

**Étape 3 — Réfuter D.** En $x=1$, $\ln 2\approx 0{,}69$ tandis que $x=1$. On a donc $\ln 2<1$ : l'inégalité $\ln(1+x)\ge x$ est fausse. D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $\ln(1+x)\ge x-\frac{x^2}{2}$ pour tout $x\ge 0$ », la proposition B : « $\ln(1+x)\le x$ pour tout $x\ge 0$ » et la proposition C : « $\ln(1+x)\ge 0$ pour tout $x\ge 0$ ».`,
    r`**Étape 1 — Appliquer l'inégalité avec $x=1$.** Pour tout réel $x\ge 0$, on a $\ln(1+x)\ge x-\frac{x^2}{2}$. En choisissant $x=1$, on obtient $\ln(1+1)\ge 1-\frac{1^2}{2}$.

**Étape 2 — Calculer le minorant.** On a $\ln 2\ge 1-\frac{1}{2}=0{,}5$. Le minorant fourni par l'inégalité est donc $0{,}5$.

**Étape 3 — Vérifier la cohérence.** La valeur exacte est $\ln 2\approx 0{,}69$, bien supérieure à $0{,}5$, et l'inégalité est stricte car $1\ne 0$.

> **Conclusion.** Le minorant obtenu est $\boxed{0{,}5}$.`,
    r`**Étape 1 — Se ramener à une comparaison.** Pour montrer que $\ln(1+x)\ge x-\frac{x^2}{2}$ sur $[0\,;\,+\infty[$, on pose $g(x)=\ln(1+x)-x+\frac{x^2}{2}$. L'inégalité équivaut à $g(x)\ge 0$ pour tout $x\ge 0$. C'est la proposition C.

**Étape 2 — Vérifier la méthode.** On calcule $g'(x)=\frac{1}{1+x}-1+x=\frac{x^2}{1+x}$. Ce quotient est positif ou nul pour $x\ge 0$, donc $g$ est croissante et $g(x)\ge g(0)=0$. La méthode aboutit.

**Étape 3 — Écarter les autres.** La fonction $\ln(1+x)-x$ ne mesure pas le bon écart, $\ln(1+x)-x-\frac{x^2}{2}$ et $x-\frac{x^2}{2}-\ln(1+x)$ sont les opposés de l'écart cherché. Seule la fonction de la proposition C convient.

> **Conclusion.** La bonne réponse est la proposition C : « $g(x)=\ln(1+x)-x+\frac{x^2}{2}$ ».`,
    r`**Étape 1 — Calculer la dérivée.** On a $g(x)=\ln(1+x)-x+\frac{x^2}{2}$ pour $x\ge 0$. En dérivant, on obtient $g'(x)=\frac{1}{1+x}-1+x$.

**Étape 2 — Simplifier.** En réduisant au même dénominateur $1+x>0$ : $g'(x)=\frac{1-(1+x)+x(1+x)}{1+x}=\frac{1-1-x+x+x^2}{1+x}=\frac{x^2}{1+x}$.

**Étape 3 — Évaluer en $0$.** On remplace $x$ par $0$ : $g'(0)=\frac{0^2}{1+0}=0$. Ce résultat est cohérent avec le fait que $g$ atteint son minimum $0$ en $x=0$.

> **Conclusion.** La valeur cherchée est $\boxed{0}$.`,
    r`**Étape 1 — Rappeler le domaine de validité.** L'inégalité $\ln(1+x)\ge x-\frac{x^2}{2}$ est démontrée pour $x\ge 0$, en étudiant $g(x)=\ln(1+x)-x+\frac{x^2}{2}$ dont la dérivée $g'(x)=\frac{x^2}{1+x}$ est positive sur $[0\,;\,+\infty[$.

**Étape 2 — Tester une valeur dans $]-1\,;\,0[$.** Prenons $x=-\frac{1}{2}$. Alors $1+x=\frac{1}{2}$, donc $\ln(1+x)=\ln\frac{1}{2}\approx -0{,}69$. Le second membre vaut $-\frac{1}{2}-\frac{(-1/2)^2}{2}=-\frac{1}{2}-\frac{1}{8}=-\frac{5}{8}=-0{,}625$.

**Étape 3 — Conclure.** On a $\ln\frac{1}{2}\approx -0{,}69<-0{,}625=-\frac{5}{8}$ : l'inégalité est fausse en $x=-\frac{1}{2}$. L'affirmation est fausse.

> **Conclusion.** La réponse est « faux » : en $x=-\frac{1}{2}$, $\ln\frac{1}{2}<-\frac{5}{8}$.`,
    r`**Étape 1 — Valider A.** On a $g(x)=\ln(1+x)-x+\frac{x^2}{2}$, donc $g'(x)=\frac{1}{1+x}-1+x=\frac{1-(1+x)+x(1+x)}{1+x}=\frac{x^2}{1+x}$. A est vraie.

**Étape 2 — Réfuter B.** La formule proposée en B donne, en $x=2$, $\frac{x}{1+x}=\frac{2}{3}$. Or le calcul exact donne $g'(2)=\frac{2^2}{1+2}=\frac{4}{3}$. Les deux valeurs diffèrent : la formule B est fausse.

**Étape 3 — Valider C et D.** Pour $x\ge 0$, $g'(x)=\frac{x^2}{1+x}\ge 0$, donc $g$ est croissante sur $[0\,;\,+\infty[$ : C est vraie. Enfin $g(0)=\ln 1-0+0=0$ : D est vraie.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $g'(x)=\frac{x^2}{1+x}$ pour tout $x\ge 0$. », la proposition C : « $g$ est croissante sur $[0\,;\,+\infty[$. » et la proposition D : « $g(0)=0$. ».`,
    r`**Étape 1 — Appliquer l'inégalité avec $x=\frac{1}{2}$.** Pour tout réel $x\ge 0$, on a $\ln(1+x)\ge x-\frac{x^2}{2}$. En choisissant $x=\frac{1}{2}$, on obtient $\ln\left(1+\frac{1}{2}\right)\ge \frac{1}{2}-\frac{(1/2)^2}{2}$.

**Étape 2 — Calculer le minorant.** On a $\frac{1}{2}-\frac{1/4}{2}=\frac{1}{2}-\frac{1}{8}=\frac{4}{8}-\frac{1}{8}=\frac{3}{8}=0{,}375$. Donc $\ln\frac{3}{2}\ge 0{,}375$.

**Étape 3 — Vérifier la cohérence.** La valeur exacte est $\ln\frac{3}{2}=\ln 3-\ln 2\approx 0{,}405$, bien supérieure à $0{,}375$, et l'inégalité est stricte car $\frac{1}{2}\ne 0$.

> **Conclusion.** Le minorant obtenu est $\boxed{0{,}375}$.`,
    r`**Étape 1 — Identifier la fonction.** On étudie $g(x)=\ln(1+x)-x+\frac{x^2}{2}$ sur $[0\,;\,+\infty[$.

**Étape 2 — Déterminer le minimum.** On a $g'(x)=\frac{1}{1+x}-1+x=\frac{x^2}{1+x}\ge 0$ pour tout $x\ge 0$. La fonction $g$ est donc croissante sur $[0\,;\,+\infty[$ et son minimum est atteint en $x=0$.

**Étape 3 — Calculer ce minimum.** On obtient $g(0)=\ln 1-0+\frac{0^2}{2}=0$. Le minimum vaut donc $0$, ce qui correspond à la proposition C.

> **Conclusion.** La bonne réponse est la proposition C : « $0$ ».`,
    r`**Étape 1 — Chercher un contre-exemple.** L'inégalité annoncée est $\ln(1+x)\ge x-\frac{x^2}{2}$ pour $x\in]-1\,;\,0[$. Prenons $x=-\frac{1}{2}$, qui appartient bien à cet intervalle.

**Étape 2 — Calculer les deux membres.** D'une part $\ln(1+x)=\ln\frac{1}{2}\approx -0{,}69$. D'autre part $x-\frac{x^2}{2}=-\frac{1}{2}-\frac{1/4}{2}=-\frac{1}{2}-\frac{1}{8}=-\frac{5}{8}=-0{,}625$.

**Étape 3 — Conclure.** On a $\ln\frac{1}{2}\approx -0{,}69<-0{,}625$, donc l'inégalité est fausse en $x=-\frac{1}{2}$. L'affirmation est fausse.

> **Conclusion.** La réponse est « faux » : en $x=-\frac{1}{2}$, $\ln\frac{1}{2}<-\frac{5}{8}$.`,
    r`**Étape 1 — Valider A, C et D.** L'inégalité $\ln(1+x)\ge x-\frac{x^2}{2}$ est vraie pour tout $x\ge 0$ : A est vraie. L'inégalité $\ln(1+x)\le x$ est vraie pour tout $x\ge 0$ : C est vraie. Enfin, comme $\frac{x^2}{2}\ge 0$, on a $x-\frac{x^2}{2}\le x$ : D est vraie.

**Étape 2 — Réfuter B.** En $x=1$, $\ln 2\approx 0{,}69$ tandis que $x=1$, donc $\ln 2<1$ : l'inégalité $\ln(1+x)\ge x$ est fausse. B est fausse.

**Étape 3 — Conclure.** Les inégalités vraies pour tout $x\ge 0$ sont A, C et D.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $\ln(1+x)\ge x-\frac{x^2}{2}$ », la proposition C : « $\ln(1+x)\le x$ » et la proposition D : « $x-\frac{x^2}{2}\le x$ ».`,
    r`**Étape 1 — Appliquer l'inégalité avec $x=2$.** Pour tout réel $x\ge 0$, on a $\ln(1+x)\ge x-\frac{x^2}{2}$. En prenant $x=2$, on obtient $\ln(1+2)\ge 2-\frac{2^2}{2}$.

**Étape 2 — Calculer le minorant.** On a $2-\frac{4}{2}=2-2=0$. Donc $\ln 3\ge 0$.

**Étape 3 — Vérifier la cohérence.** La valeur exacte est $\ln 3\approx 1{,}10$, bien supérieure ou égale à $0$, et l'inégalité est stricte car $2\ne 0$. Le minorant obtenu est $0$.

> **Conclusion.** Le minorant obtenu est $\boxed{0}$.`,
    r`**Étape 1 — Calculer $g'$.** Pour $x\ge 0$, on a $g(x)=\ln(1+x)-x+\frac{x^2}{2}$, donc $g'(x)=\frac{1}{1+x}-1+x=\frac{x^2}{1+x}$.

**Étape 2 — Calculer $g''$.** En dérivant le quotient $g'(x)=\frac{x^2}{1+x}$, on obtient $g''(x)=\frac{2x(1+x)-x^2\times 1}{(1+x)^2}=\frac{2x+2x^2-x^2}{(1+x)^2}=\frac{x^2+2x}{(1+x)^2}$.

**Étape 3 — Évaluer en $1$.** On remplace $x$ par $1$ : $g''(1)=\frac{1^2+2\times 1}{(1+1)^2}=\frac{3}{4}=0{,}75$.

> **Conclusion.** La valeur cherchée est $\boxed{0{,}75}$.`,
    r`**Étape 1 — Calculer $g'$.** Avec $g(x)=\ln(1+x)-x+\frac{x^2}{2}$, on a $g'(x)=\frac{1}{1+x}-1+x$.

**Étape 2 — Simplifier $g'$.** En réduisant au même dénominateur $1+x$ : $g'(x)=\frac{1-(1+x)+x(1+x)}{1+x}=\frac{1-1-x+x+x^2}{1+x}=\frac{x^2}{1+x}$.

**Étape 3 — Conclure sur le signe.** Pour $x\ge 0$, on a $x^2\ge 0$ et $1+x>0$, donc $g'(x)\ge 0$ : $g$ est croissante sur $[0\,;\,+\infty[$. C'est la proposition A. Les propositions B et C donnent une dérivée fausse, et D est un raisonnement circulaire.

> **Conclusion.** La bonne réponse est la proposition A : « Car $g'(x)=\frac{x^2}{1+x}$ et, pour $x\ge 0$, on a $x^2\ge 0$ et $1+x>0$. ».`,
    r`**Étape 1 — Poser la fonction différence.** Pour $x\ge 0$, posons $g(x)=\ln(1+x)-x+\frac{x^2}{2}$. Alors $g'(x)=\frac{1}{1+x}-1+x=\frac{x^2}{1+x}$.

**Étape 2 — En déduire l'inégalité.** Pour $x\ge 0$, $1+x>0$ et $x^2\ge 0$, donc $g'(x)\ge 0$ : $g$ est croissante sur $[0\,;\,+\infty[$ et $g(x)\ge g(0)=0$, soit $\ln(1+x)\ge x-\frac{x^2}{2}$.

**Étape 3 — Étudier le cas d'égalité.** Sur $]0\,;\,+\infty[$, $g'(x)=\frac{x^2}{1+x}>0$ : $g$ est strictement croissante sur $[0\,;\,+\infty[$ et $g(x)>g(0)=0$ pour tout $x>0$. L'égalité a donc lieu si et seulement si $x=0$. L'affirmation est vraie.

> **Conclusion.** La réponse est « vrai » : pour tout réel $x\ge 0$, $\ln(1+x)\ge x-\frac{x^2}{2}$, avec égalité si et seulement si $x=0$.`,
    r`**Étape 1 — Valider A et B.** L'inégalité $\ln(1+x)\ge x-\frac{x^2}{2}$, avec égalité seulement en $x=0$, est l'inégalité du cours : A est vraie. En posant $g(x)=\ln(1+x)-x+\frac{x^2}{2}$, on a $g'(x)=\frac{x^2}{1+x}\ge 0$ pour $x\ge 0$ : B est vraie.

**Étape 2 — Réfuter C.** En $x=-\frac{1}{2}$, $\ln\frac{1}{2}\approx -0{,}69$ tandis que $-\frac{1}{2}-\frac{1/4}{2}=-\frac{5}{8}=-0{,}625$. Donc $\ln\frac{1}{2}<-\frac{5}{8}$ : l'inégalité tombe en défaut pour $x=-\frac{1}{2}\in]-1\,;\,+\infty[$. C est fausse.

**Étape 3 — Valider D.** Le calcul précédent montre précisément que $\ln\frac{1}{2}<-\frac{5}{8}$ : D est vraie.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Pour tout $x\ge 0$, $\ln(1+x)\ge x-\frac{x^2}{2}$, avec égalité si et seulement si $x=0$. », la proposition B : « Pour tout $x\ge 0$, $g'(x)=\frac{x^2}{1+x}\ge 0$ où $g(x)=\ln(1+x)-x+\frac{x^2}{2}$. » et la proposition D : « En $x=-\frac{1}{2}$, on a $\ln\frac{1}{2}<-\frac{5}{8}$. ».`,
    r`**Étape 1 — Montrer que $m=0$ convient.** Pour tout réel $x\ge 0$, on a $1+x\ge 1$, donc $\ln(1+x)\ge 0=0\times x$. La valeur $m=0$ convient.

**Étape 2 — Montrer qu'aucun $m>0$ ne convient.** Soit $m>0$. Lorsque $x$ tend vers $+\infty$, le quotient $\frac{\ln(1+x)}{x}$ tend vers $0$ (croissances comparées). Il existe donc $x\ge 0$ tel que $\frac{\ln(1+x)}{x}<m$, c'est-à-dire $\ln(1+x)<mx$. L'inégalité est alors fausse : aucun $m$ strictement positif ne convient.

**Étape 3 — Conclure.** Les valeurs convenant sont $m\le 0$, dont le plus grand est $0$.

> **Conclusion.** La valeur cherchée est $\boxed{0}$.`,
    r`**Étape 1 — Valider D.** L'inégalité $\ln(1+x)\ge x-\frac{x^2}{2}$ est vraie pour tout $x\ge 0$. L'étude de $g(x)=\ln(1+x)-x+\frac{x^2}{2}$ montre que $g'(x)=\frac{x^2}{1+x}$ est strictement positive pour $x>0$ et nulle en $0$ : $g$ est strictement croissante et $g(x)>g(0)=0$ pour $x>0$. L'égalité a donc lieu seulement en $x=0$. La proposition D est vraie.

**Étape 2 — Réfuter A et C.** En $x=1$, $\ln 2\approx 0{,}69$ tandis que $1-\frac{1}{2}=0{,}5$ et $x=1$ : on a $\ln 2>0{,}5$ et $\ln 2<1$, donc les inégalités $\ln(1+x)\le x-\frac{x^2}{2}$ et $\ln(1+x)\ge x$ sont fausses. A et C sont fausses.

**Étape 3 — Réfuter B.** En $x=-\frac{1}{2}>-1$, on a $\ln\frac{1}{2}\approx -0{,}69$ et $-\frac{1}{2}-\frac{1/4}{2}=-\frac{5}{8}=-0{,}625$. Donc $\ln\frac{1}{2}<-\frac{5}{8}$ : l'inégalité de B est fausse en $x=-\frac{1}{2}$. B est fausse.

> **Conclusion.** La bonne réponse est la proposition D : « Pour tout $x\ge 0$, $\ln(1+x)\ge x-\frac{x^2}{2}$, avec égalité si et seulement si $x=0$. ».`,
  ],
  "tle-derivation-convexite-p6-s7": [
    r`**Étape 1 — Écrire le cas d'égalité.** L'inégalité arithmético-géométrique donne $\sqrt{ab}\le\frac{a+b}{2}$ pour tous $a,b>0$, avec égalité si et seulement si $a=b$.

**Étape 2 — Appliquer avec $b=1$.** L'égalité $\sqrt{a}=\frac{a+1}{2}$ a donc lieu si et seulement si $a=1$. On peut aussi vérifier directement : pour $a=1$, $\sqrt{1\times 1}=1$ et $\frac{1+1}{2}=1$.

**Étape 3 — Conclure.** L'unique réel $a>0$ convenant est $1$.

> **Conclusion.** La valeur cherchée est $\boxed{1}$.`,
    r`**Étape 1 — Démontrer l'inégalité.** Pour $a,b>0$, on a $\frac{a+b}{2}-\sqrt{ab}=\frac{a+b-2\sqrt{ab}}{2}=\frac{(\sqrt a-\sqrt b)^2}{2}\ge 0$. Donc $\sqrt{ab}\le\frac{a+b}{2}$ pour tous $a,b>0$ : la proposition B est vraie.

**Étape 2 — Réfuter A.** En $a=b=2$, $\sqrt{ab}=2$ tandis que $\frac{a+b}{2}=2$, donc l'inégalité $\sqrt{ab}\ge\frac{a+b}{2}$ est une égalité et non une inégalité stricte ; en $a=1$, $b=4$, $\sqrt{4}=2<\frac{5}{2}$. A est fausse.

**Étape 3 — Réfuter C et D.** En $a=b=2$, $ab=4$ tandis que $\frac{a+b}{2}=2$, donc $ab\le\frac{a+b}{2}$ est fausse : C est fausse. En $a=b=2$, $\sqrt{ab}=2<4=a+b$, donc $\sqrt{ab}\ge a+b$ est fausse : D est fausse.

> **Conclusion.** La bonne réponse est la proposition B : « $\sqrt{ab}\le\frac{a+b}{2}$ pour tous $a,b>0$ ».`,
    r`**Étape 1 — Calculer la différence.** Pour $a>0$ et $b>0$, on a $\sqrt a>0$ et $\sqrt b>0$, donc l'expression $\frac{a+b}{2}-\sqrt{ab}$ est bien définie.

**Étape 2 — Factoriser par un carré.** On écrit $\frac{a+b}{2}-\sqrt{ab}=\frac{(\sqrt a)^2+(\sqrt b)^2-2\sqrt a\sqrt b}{2}=\frac{(\sqrt a-\sqrt b)^2}{2}$.

**Étape 3 — Conclure.** Comme $(\sqrt a-\sqrt b)^2\ge 0$, on a $\frac{a+b}{2}-\sqrt{ab}\ge 0$, soit $\sqrt{ab}\le\frac{a+b}{2}$. L'affirmation est vraie.

> **Conclusion.** La réponse est « vrai » : pour tous réels $a>0$ et $b>0$, $\sqrt{ab}\le\frac{a+b}{2}$.`,
    r`**Étape 1 — Valider A et B.** L'inégalité arithmético-géométrique $\frac{a+b}{2}\ge\sqrt{ab}$ est vraie pour tous $a,b>0$ : A est vraie. En multipliant par $2$, on obtient $a+b\ge 2\sqrt{ab}$ : B est vraie.

**Étape 2 — Valider C.** D'après ce qui précède, $\frac{a+b}{2}-\sqrt{ab}=\frac{(\sqrt a-\sqrt b)^2}{2}$. Cette quantité est nulle si et seulement si $\sqrt a=\sqrt b$, c'est-à-dire $a=b$ : C est vraie.

**Étape 3 — Réfuter D.** En $a=1$, $b=4$, on a $\sqrt{ab}=2$ et $\frac{a+b}{2}=\frac{5}{2}=2{,}5$. Donc $\sqrt{ab}<\frac{a+b}{2}$ : l'inégalité $\sqrt{ab}\ge\frac{a+b}{2}$ est fausse. D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $\frac{a+b}{2}\ge\sqrt{ab}$ pour tous $a,b>0$ », la proposition B : « $a+b\ge 2\sqrt{ab}$ pour tous $a,b>0$ » et la proposition C : « L'égalité a lieu si et seulement si $a=b$. ».`,
    r`**Étape 1 — Appliquer l'inégalité arithmético-géométrique.** Pour $x>0$, prenons $a=x$ et $b=\frac{1}{x}$, qui sont bien strictement positifs. Alors $\sqrt{ab}=\sqrt{x\times\frac{1}{x}}=\sqrt{1}=1$.

**Étape 2 — Minorer $f$.** L'inégalité donne $\frac{x+\frac{1}{x}}{2}\ge 1$, donc $x+\frac{1}{x}\ge 2$ pour tout $x>0$.

**Étape 3 — Vérifier que le minimum est atteint.** L'égalité a lieu si et seulement si $a=b$, c'est-à-dire $x=\frac{1}{x}$, soit $x^2=1$ et donc $x=1$ (car $x>0$). En $x=1$, $f(1)=1+1=2$. Le minimum vaut donc $2$.

> **Conclusion.** La valeur cherchée est $\boxed{2}$.`,
    r`**Étape 1 — Relier l'égalité à un carré.** On a $\frac{a+b}{2}-\sqrt{ab}=\frac{(\sqrt a-\sqrt b)^2}{2}$ pour tous $a,b>0$. L'égalité $\sqrt{ab}=\frac{a+b}{2}$ équivaut donc à $(\sqrt a-\sqrt b)^2=0$.

**Étape 2 — Résoudre.** $(\sqrt a-\sqrt b)^2=0$ équivaut à $\sqrt a=\sqrt b$, c'est-à-dire $a=b$ (les deux nombres sont positifs). C'est la proposition C.

**Étape 3 — Écarter les autres.** Si $a=2b$ avec $a\ne b$, les deux nombres diffèrent : il n'y a pas égalité. De même $a=\frac{1}{b}$ ou $ab=1$ donnent $\sqrt{ab}=1$ tandis que $\frac{a+b}{2}\ge 1$ avec égalité seulement si $a=b=1$. Seule la condition $a=b$ convient.

> **Conclusion.** La bonne réponse est la proposition C : « Lorsque $a=b$ ».`,
    r`**Étape 1 — Appliquer l'inégalité arithmético-géométrique.** Pour $x>0$, prenons $a=x$ et $b=\frac{4}{x}$, strictement positifs. Alors $\sqrt{ab}=\sqrt{x\times\frac{4}{x}}=\sqrt{4}=2$.

**Étape 2 — Minorer $f$.** On obtient $\frac{x+\frac{4}{x}}{2}\ge 2$, donc $x+\frac{4}{x}\ge 4$ pour tout $x>0$.

**Étape 3 — Vérifier que le minimum est atteint.** L'égalité a lieu si et seulement si $a=b$, c'est-à-dire $x=\frac{4}{x}$, soit $x^2=4$ et donc $x=2$ (car $x>0$). En $x=2$, $f(2)=2+2=4$. Le minimum vaut donc $4$.

> **Conclusion.** La valeur cherchée est $\boxed{4}$.`,
    r`**Étape 1 — Rappeler l'inégalité correcte.** Pour tous réels $a>0$ et $b>0$, l'inégalité arithmético-géométrique s'écrit $\sqrt{ab}\le\frac{a+b}{2}$.

**Étape 2 — Tester une valeur.** Prenons $a=1$ et $b=4$. Alors $\sqrt{ab}=\sqrt{4}=2$ tandis que $\frac{a+b}{2}=\frac{1+4}{2}=2{,}5$. On a donc $\sqrt{ab}<\frac{a+b}{2}$, ce qui contredit l'inégalité $\sqrt{ab}\ge\frac{a+b}{2}$.

**Étape 3 — Conclure.** L'inégalité proposée est fausse pour $a=1$, $b=4$ : le sens correct est $\sqrt{ab}\le\frac{a+b}{2}$. L'affirmation est fausse.

> **Conclusion.** La réponse est « faux » : pour tous réels $a>0$ et $b>0$, $\sqrt{ab}\le\frac{a+b}{2}$.`,
    r`**Étape 1 — Valider A.** La fonction $\ln$ a pour dérivée seconde $-\frac{1}{x^2}<0$ sur $]0\,;\,+\infty[$ : elle est concave. A est vraie.

**Étape 2 — Valider B et C.** La concavité de $\ln$ donne, pour tous $a,b>0$ et avec le poids $t=\frac{1}{2}$ : $\ln\left(\frac{a+b}{2}\right)\ge\frac{1}{2}\ln a+\frac{1}{2}\ln b$ : B est vraie. De plus $\frac{1}{2}\ln a+\frac{1}{2}\ln b=\ln(a^{1/2})+\ln(b^{1/2})=\ln\sqrt{ab}$ : C est vraie.

**Étape 3 — Réfuter D.** La dérivée seconde de $\ln$ est strictement négative : $\ln$ est concave et non convexe. D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « La fonction $\ln$ est concave sur $]0\,;\,+\infty[$. », la proposition B : « Pour tous $a,b>0$, $\ln\left(\frac{a+b}{2}\right)\ge\frac{1}{2}\ln a+\frac{1}{2}\ln b$. » et la proposition C : « $\frac{1}{2}\ln a+\frac{1}{2}\ln b=\ln\sqrt{ab}$. ».`,
    r`**Étape 1 — Appliquer l'inégalité arithmético-géométrique.** Pour $x>0$, prenons $a=x$ et $b=\frac{9}{x}$, strictement positifs. Alors $\sqrt{ab}=\sqrt{x\times\frac{9}{x}}=\sqrt{9}=3$.

**Étape 2 — Minorer $f$.** On obtient $\frac{x+\frac{9}{x}}{2}\ge 3$, donc $x+\frac{9}{x}\ge 6$ pour tout $x>0$.

**Étape 3 — Vérifier que le minimum est atteint.** L'égalité a lieu si et seulement si $a=b$, c'est-à-dire $x=\frac{9}{x}$, soit $x^2=9$ et donc $x=3$ (car $x>0$). En $x=3$, $f(3)=3+3=6$. Le minimum vaut donc $6$.

> **Conclusion.** La valeur cherchée est $\boxed{6}$.`,
    r`**Étape 1 — Mettre au même dénominateur.** Pour $a,b>0$, on écrit $\frac{a+b}{2}-\sqrt{ab}=\frac{a+b-2\sqrt{ab}}{2}$.

**Étape 2 — Reconnaître une identité remarquable.** On a $a=(\sqrt a)^2$ et $b=(\sqrt b)^2$, donc $a+b-2\sqrt{ab}=(\sqrt a)^2+(\sqrt b)^2-2\sqrt a\sqrt b=(\sqrt a-\sqrt b)^2$.

**Étape 3 — Conclure.** Ainsi $\frac{a+b}{2}-\sqrt{ab}=\frac{(\sqrt a-\sqrt b)^2}{2}$, ce qui correspond à la proposition A. Cette expression est positive ou nulle, ce qui redémontre l'inégalité arithmético-géométrique.

> **Conclusion.** La bonne réponse est la proposition A : « $\frac{(\sqrt a-\sqrt b)^2}{2}$ ».`,
    r`**Étape 1 — Minorer $e^x$.** Pour tout réel $x$, l'inégalité $e^x\ge 1+x$ est vraie (tangente en $0$ à la courbe convexe de l'exponentielle).

**Étape 2 — Majorer $e^x$.** Pour $x\in[0\,;\,1[$, on a $x<1$, donc $1-x>0$. L'inégalité $e^x\le\frac{1}{1-x}$ est vraie pour tout $x<1$.

**Étape 3 — Conclure.** En regroupant les deux inégalités, on obtient $1+x\le e^x\le\frac{1}{1-x}$ pour tout $x\in[0\,;\,1[$. L'égalité n'a lieu qu'en $x=0$. L'affirmation est vraie.

> **Conclusion.** La réponse est « vrai » : pour tout réel $x\in[0\,;\,1[$, $1+x\le e^x\le\frac{1}{1-x}$.`,
    r`**Étape 1 — Valider A et B.** L'inégalité arithmético-géométrique $\frac{a+b}{2}\ge\sqrt{ab}$ est vraie pour tous $a,b>0$ : A est vraie. En multipliant par $2$, on obtient $a+b\ge 2\sqrt{ab}$ : B est vraie.

**Étape 2 — Réfuter C.** En $a=1$, $b=4$, on a $\sqrt{ab}=2$ et $\frac{a+b}{2}=2{,}5$, donc $\sqrt{ab}<\frac{a+b}{2}$ : C est fausse.

**Étape 3 — Valider D.** Pour tous réels $a,b$, on a $(a-b)^2\ge 0$, soit $a^2-2ab+b^2\ge 0$, donc $a^2+b^2\ge 2ab$. En particulier pour $a,b>0$ : D est vraie.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $\frac{a+b}{2}\ge\sqrt{ab}$ », la proposition B : « $a+b\ge 2\sqrt{ab}$ » et la proposition D : « $a^2+b^2\ge 2ab$ ».`,
    r`**Étape 1 — Appliquer l'inégalité arithmético-géométrique.** Pour $x>0$, prenons $a=1$ et $b=x$. On a $\sqrt{ab}=\sqrt{x}$ et $\frac{a+b}{2}=\frac{1+x}{2}$, donc $\sqrt{x}\le\frac{1+x}{2}$.

**Étape 2 — Isoler $f(x)$.** En multipliant par $2$ : $2\sqrt{x}\le 1+x$. En retranchant $x$ aux deux membres : $2\sqrt{x}-x\le 1$.

**Étape 3 — Vérifier que le maximum est atteint.** L'égalité a lieu si et seulement si $a=b$, c'est-à-dire $x=1$. En $x=1$, $f(1)=2\sqrt{1}-1=2-1=1$. Le maximum de $f$ vaut donc $1$.

> **Conclusion.** La valeur cherchée est $\boxed{1}$.`,
    r`**Étape 1 — Calculer $\frac{a+b}{2}$.** Pour $a=3$ et $b=12$, on a $\frac{a+b}{2}=\frac{3+12}{2}=\frac{15}{2}=7{,}5$.

**Étape 2 — Calculer $\sqrt{ab}$.** On a $ab=3\times 12=36$, donc $\sqrt{ab}=\sqrt{36}=6$.

**Étape 3 — Calculer la différence.** On obtient $\frac{a+b}{2}-\sqrt{ab}=7{,}5-6=1{,}5$. On vérifie que cette différence est positive, conformément à l'inégalité arithmético-géométrique ($3\ne 12$, donc elle est même strictement positive).

> **Conclusion.** La valeur cherchée est $\boxed{1{,}5}$.`,
    r`**Étape 1 — Justifier la convexité.** La fonction $f(x)=e^x$ est deux fois dérivable sur $\mathbb{R}$ avec $f''(x)=e^x>0$ : elle est convexe sur $\mathbb{R}$. Sa courbe est donc au-dessus de chacune de ses tangentes.

**Étape 2 — Écrire la tangente en $1$.** On a $f(1)=e$ et $f'(1)=e$. La tangente au point d'abscisse $1$ a pour équation $y=e+e(x-1)=e+ex-e=ex$.

**Étape 3 — Conclure.** La convexité donne $e^x\ge ex$ pour tout réel $x$, avec égalité si et seulement si $x=1$. C'est la proposition D. La proposition A est fausse ($e^x$ est convexe), B donne la tangente en $0$ ($y=1+x$) et C donne une inégalité sur $\sqrt{e^x}$.

> **Conclusion.** La bonne réponse est la proposition D : « La convexité de l'exponentielle et sa tangente au point d'abscisse $1$ ».`,
    r`**Étape 1 — Rappeler l'inégalité correcte.** Pour tout réel $x$, l'inégalité $e^x\ge ex$ est vraie, avec égalité si et seulement si $x=1$. Elle s'obtient par la convexité de l'exponentielle et sa tangente en $1$.

**Étape 2 — Tester une valeur.** Prenons $x=0$. Alors $e^0=1$ et $e\times 0=0$. On a donc $e^0>e\times 0$, ce qui contredit l'inégalité $e^x\le ex$.

**Étape 3 — Conclure.** L'inégalité $e^x\le ex$ est fausse en $x=0$ : le sens correct est $e^x\ge ex$ pour tout réel $x$. L'affirmation est fausse.

> **Conclusion.** La réponse est « faux » : pour tout réel $x$, $e^x\ge ex$, avec égalité en $x=1$.`,
    r`**Étape 1 — Valider A et B.** L'inégalité arithmético-géométrique $\frac{a+b}{2}\ge\sqrt{ab}$, avec égalité si et seulement si $a=b$, est vraie pour tous $a,b>0$ : A est vraie. Pour tout réel $x$, $e^x\ge ex$ avec égalité si et seulement si $x=1$ (tangente en $1$ à la courbe convexe de l'exponentielle) : B est vraie.

**Étape 2 — Réfuter C.** Pour $x>0$, on a $e^x>1+x$, donc $e^x\le 1+x$ est faux en $x=\frac{1}{2}$ par exemple. Pour $x\in[0\,;\,1[$, la bonne inégalité est $e^x\ge 1+x$. C est fausse.

**Étape 3 — Valider D.** Pour $x<1$, l'inégalité $e^x\le\frac{1}{1-x}$ est vraie, donc en particulier pour $x\in[0\,;\,1[$. D est vraie.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Pour tous $a,b>0$, $\frac{a+b}{2}\ge\sqrt{ab}$, avec égalité si et seulement si $a=b$. », la proposition B : « Pour tout réel $x$, $e^x\ge ex$, avec égalité si et seulement si $x=1$. » et la proposition D : « Pour tout $x\in[0\,;\,1[$, on a $e^x\le\frac{1}{1-x}$. ».`,
    r`**Étape 1 — Utiliser l'inégalité $e^x\ge ex$.** Pour tout réel $x$, la convexité de l'exponentielle et sa tangente au point d'abscisse $1$ donnent $e^x\ge ex$. En retranchant $ex$ : $e^x-ex\ge 0$, donc $f(x)\ge 0$ pour tout réel $x$.

**Étape 2 — Vérifier que la valeur $0$ est atteinte.** Le cas d'égalité de l'inégalité $e^x\ge ex$ a lieu si et seulement si $x=1$. On vérifie : $f(1)=e^1-e\times 1=e-e=0$.

**Étape 3 — Conclure.** La fonction $f$ est minorée par $0$ et atteint cette valeur en $x=1$ : son minimum sur $\mathbb{R}$ vaut $0$.

> **Conclusion.** La valeur cherchée est $\boxed{0}$.`,
    r`**Étape 1 — Minorer $e^x$.** Pour tout réel $x$, l'inégalité $e^x\ge 1+x$ est vraie (tangente en $0$ à la courbe convexe de l'exponentielle). Donc $1+x\le e^x$ pour tout $x$.

**Étape 2 — Majorer $e^x$.** Pour $x\in[0\,;\,1[$, on a $x<1$. L'inégalité $e^x\le\frac{1}{1-x}$ est vraie pour tout $x<1$, donc en particulier sur $[0\,;\,1[$.

**Étape 3 — Conclure.** En regroupant les deux inégalités, on obtient $1+x\le e^x\le\frac{1}{1-x}$ pour tout $x\in[0\,;\,1[$ : c'est la proposition B. La proposition A est fausse (en $x=\frac{1}{2}$, $e^{1/2}\approx 1{,}65>1{,}5$), C est fausse car $1-x<e^x$, et D est fausse car $\frac{1}{1-x}\ge 1+x$.

> **Conclusion.** La bonne réponse est la proposition B : « $1+x\le e^x\le\frac{1}{1-x}$ pour tout $x\in[0\,;\,1[$ ».`,
  ],
  "tle-derivation-convexite-p8-s0": [
    r`**Étape 1 — Énoncer le théorème.**
Si $f$ est dérivable sur un intervalle ouvert $I$ et si $f$ admet un extremum local en un point $c\in I$, alors $f'(c)=0$.

**Étape 2 — Appliquer le théorème.**
L'énoncé suppose que $f$ est dérivable sur l'intervalle ouvert $I$ et qu'elle admet un extremum local en $c$. La conclusion est donc $f'(c)=0$.

**Étape 3 — Conclure.**
La proposition B est la seule correcte. La condition $f'(c)=0$ est une condition nécessaire, pas une condition suffisante : $f(x)=x^3$ vérifie $f'(0)=0$ sans admettre d'extremum en $0$.

> **Conclusion.** La bonne réponse est la proposition B : « $f'(c)=0$ ».`,
    r`**Étape 1 — Calculer la dérivée.**
La fonction $f(x)=x^2-4x+3$ est une fonction polynôme, dérivable sur $\mathbb{R}$. On a
$$f'(x)=2x-4.$$

**Étape 2 — Résoudre $f'(x)=0$.**
L'équation $2x-4=0$ donne $2x=4$, soit $x=2$. L'abscisse cherchée est donc $c=2$.

**Étape 3 — Vérifier.**
On a bien $f'(2)=2\times2-4=0$. De plus, $f'(x)<0$ pour $x<2$ et $f'(x)>0$ pour $x>2$, donc $f$ admet un minimum local en $2$, ce qui est cohérent avec le théorème.

> **Conclusion.** L'abscisse cherchée est $\boxed{2}$.`,
    r`**Étape 1 — Énoncer la réciproque à tester.**
Le théorème affirme que tout extremum local intérieur d'une fonction dérivable annule la dérivée. La réciproque serait : si $f'(c)=0$, alors $f$ admet un extremum local en $c$.

**Étape 2 — Chercher un contre-exemple.**
Prenons $f(x)=x^3$ sur $\mathbb{R}$. On a $f'(x)=3x^2$, donc $f'(0)=0$. Or $f'(x)>0$ pour tout $x\neq0$ : la fonction $f$ est strictement croissante sur $\mathbb{R}$.

**Étape 3 — Conclure.**
La fonction $x^3$ n'admet donc aucun extremum local en $0$, bien que sa dérivée s'y annule. La réciproque est fausse.

> **Conclusion.** L'affirmation est fausse : la réponse est « faux ».`,
    r`**Étape 1 — Calculer la dérivée.**
On a $f(x)=x^3-3x$, d'où $f'(x)=3x^2-3=3(x^2-1)$.

**Étape 2 — Résoudre l'équation.**
On factorise : $f'(x)=3(x-1)(x+1)$. Donc $f'(x)=0$ si et seulement si $x=1$ ou $x=-1$.

**Étape 3 — Compter les solutions.**
Il y a exactement deux réels $c$ tels que $f'(c)=0$ : $c=-1$ et $c=1$. On peut vérifier qu'en chacun de ces points $f'$ change de signe : $f$ admet un maximum local en $-1$ et un minimum local en $1$.

> **Conclusion.** Le nombre cherché est $\boxed{2}$.`,
    r`**Étape 1 — Analyser le signe de $f'$ autour de $c$.**
Si $f'$ s'annule en $c$ en changeant de signe, alors $f$ change de sens de variation en $c$ : c'est donc un extremum local. Un passage de $+$ à $-$ donne un maximum local, un passage de $-$ à $+$ donne un minimum local.

**Étape 2 — Vérifier les propositions A et B.**
La proposition A décrit un changement de signe de $+$ à $-$ : $f$ croît puis décroît, donc $c$ est un maximum local. Elle est vraie. La proposition B décrit un changement de signe de $-$ à $+$ : $f$ décroît puis croît, donc $c$ est un minimum local. Elle est vraie.

**Étape 3 — Écarter C et D.**
La proposition C correspond au cas $f(x)=x^3$ en $0$ : $f'(0)=0$ mais $f'$ ne change pas de signe, donc pas d'extremum. C est fausse. La proposition D donne $f'$ positive des deux côtés de $c$, donc $f$ croît avant et après $c$ : pas d'extremum en $c$. D est fausse. Les propositions vraies sont A et B.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $f'$ s'annule en $c$ et change de signe de $+$ à $-$ en passant par $c$. » et la proposition B : « $f'$ s'annule en $c$ et change de signe de $-$ à $+$ en passant par $c$. ».`,
    r`**Étape 1 — Calculer la dérivée.**
Pour $f(x)=x^3$, on a $f'(x)=3x^2$, donc $f'(0)=0$.

**Étape 2 — Étudier le signe de $f'$.**
Pour tout $x\neq0$, $x^2>0$, donc $f'(x)=3x^2>0$. La dérivée s'annule en $0$ sans changer de signe : elle reste positive de part et d'autre de $0$.

**Étape 3 — Conclure.**
La fonction $f$ est strictement croissante sur $\mathbb{R}$. Elle ne présente donc ni maximum ni minimum local en $0$, malgré l'égalité $f'(0)=0$. C'est la proposition D.

> **Conclusion.** La bonne réponse est la proposition D : « $f'(0)=0$ mais $0$ n'est pas un extremum local de $f$. ».`,
    r`**Étape 1 — Calculer la dérivée et ses racines.**
On a $f(x)=x^3-3x^2+1$, donc $f'(x)=3x^2-6x=3x(x-2)$. Les points critiques sont $x=0$ et $x=2$.

**Étape 2 — Étudier le signe de $f'$.**
Le trinôme $3x(x-2)$ est positif à l'extérieur des racines et négatif entre elles : $f$ est croissante sur $]-\infty,0]$, décroissante sur $[0,2]$, croissante sur $[2,+\infty[$.

**Étape 3 — Identifier le minimum local et calculer sa valeur.**
La fonction change de signe de $-$ à $+$ en $2$ : $f$ admet un minimum local en $2$. Sa valeur est
$$f(2)=2^3-3\times2^2+1=8-12+1=-3.$$
En $0$, $f$ admet un maximum local de valeur $f(0)=1$.

> **Conclusion.** La valeur du minimum local cherchée est $\boxed{-3}$.`,
    r`**Étape 1 — Distinguer nécessaire et suffisant.**
Le théorème affirme : si $f$ admet un extremum local en $c$, alors $f'(c)=0$. Cela signifie que $f'(c)=0$ est une condition nécessaire pour un extremum local.

**Étape 2 — Montrer que la condition n'est pas suffisante.**
La fonction $f(x)=x^3$ vérifie $f'(0)=0$ mais elle est strictement croissante sur $\mathbb{R}$ : elle n'admet pas d'extremum local en $0$. Donc $f'(c)=0$ ne suffit pas.

**Étape 3 — Conclure.**
Il faut compléter l'étude par le signe de $f'$ (ou de $f''$). L'affirmation est vraie.

> **Conclusion.** L'affirmation est vraie : la réponse est « vrai ».`,
    r`**Étape 1 — Calculer la dérivée.**
On a $f(x)=x^4-2x^2$, donc $f'(x)=4x^3-4x$.

**Étape 2 — Factoriser et résoudre.**
On factorise :
$$f'(x)=4x(x^2-1)=4x(x-1)(x+1).$$
Ainsi $f'(x)=0$ si et seulement si $x=0$, $x=1$ ou $x=-1$.

**Étape 3 — Compter.**
Il y a exactement trois réels $c$ tels que $f'(c)=0$. On peut vérifier que $0$ est un maximum local et que $-1$ et $1$ sont des minima locaux.

> **Conclusion.** Le nombre cherché est $\boxed{3}$.`,
    r`**Étape 1 — Vérifier la proposition A.**
La proposition A est exactement le théorème : si $f$ admet un extremum local en $c$, alors $f'(c)=0$. Elle est vraie.

**Étape 2 — Réfuter la proposition B.**
Si $f'(c)=0$, $f$ n'admet pas nécessairement d'extremum local : avec $f(x)=x^3$, on a $f'(0)=0$ mais $f$ est strictement croissante et $0$ n'est pas un extremum. La proposition B est fausse.

**Étape 3 — Vérifier C et D.**
Si $f'$ change de signe en $c$, les variations de $f$ changent de sens : $f$ admet un extremum local en $c$. La proposition C est vraie. La proposition D est la contraposée de A : si $f$ admettait un extremum local en $c$, alors $f'(c)=0$, ce qui contredit $f'(c)\neq0$. Elle est vraie. Les affirmations vraies sont A, C et D.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Si $f$ admet un extremum local en $c\in I$, alors $f'(c)=0$. », la proposition C : « Si $f'$ change de signe en $c\in I$, alors $f$ admet un extremum local en $c$. » et la proposition D : « Si $f'(c)\neq0$, alors $f$ n'admet pas d'extremum local en $c$. ».`,
    r`**Étape 1 — Traduire l'hypothèse $f'(c)>0$.**
Si $f'(c)>0$, alors par définition de la dérivée, le quotient $\dfrac{f(c+h)-f(c)}{h}$ est strictement positif pour $h$ assez petit non nul.

**Étape 2 — Étudier les deux signes de $h$.**
Pour $h>0$ assez petit, le quotient est positif et $h>0$, donc $f(c+h)-f(c)>0$, soit $f(c+h)>f(c)$ : $f$ prend des valeurs plus grandes à droite de $c$. Pour $h<0$ assez petit, le quotient est positif et $h<0$, donc $f(c+h)-f(c)<0$, soit $f(c+h)<f(c)$ : $f$ prend des valeurs plus petites à gauche de $c$.

**Étape 3 — Conclure.**
Ainsi $f(c)$ n'est ni un maximum local (valeurs plus grandes à droite) ni un minimum local (valeurs plus petites à gauche) : $c$ n'est pas un extremum. C'est la situation décrite par la proposition C.

> **Conclusion.** La bonne réponse est la proposition C : « $f(c+h)>f(c)$ pour $h>0$ assez petit et $f(c+h)<f(c)$ pour $h<0$ assez petit. ».`,
    r`**Étape 1 — Écrire la condition nécessaire.**
La fonction $f(x)=x^3+ax^2-9x$ est dérivable sur $\mathbb{R}$, avec
$$f'(x)=3x^2+2ax-9.$$
Si $f$ admet un extremum local en $1$, le théorème impose $f'(1)=0$.

**Étape 2 — Résoudre l'équation.**
On a $f'(1)=3+2a-9=2a-6$. Donc $f'(1)=0$ équivaut à $2a-6=0$, soit $a=3$.

**Étape 3 — Vérifier que la condition est bien suffisante ici.**
Pour $a=3$, $f'(x)=3x^2+6x-9=3(x-1)(x+3)$. La dérivée change de signe en $1$ : négative pour $-3<x<1$, positive pour $x>1$. La fonction admet donc bien un minimum local en $1$.

> **Conclusion.** La valeur cherchée est $\boxed{3}$.`,
    r`**Étape 1 — Utiliser la définition de la dérivée.**
Si $f'(c)>0$, alors pour $h<0$ assez petit, $\dfrac{f(c+h)-f(c)}{h}>0$. Comme $h<0$, la multiplication par $h$ renverse l'inégalité : $f(c+h)-f(c)<0$, soit $f(c+h)<f(c)$.

**Étape 2 — En déduire que $c$ n'est pas un maximum local.**
Pour un maximum local en $c$, on devrait avoir $f(c+h)\le f(c)$ pour tout $h$ assez petit, donc en particulier pour $h>0$ assez petit. Or, pour $h>0$ assez petit, $\dfrac{f(c+h)-f(c)}{h}>0$ donne $f(c+h)>f(c)$.

**Étape 3 — Conclure.**
Il existe des points à droite de $c$ où $f$ dépasse $f(c)$ : $c$ ne peut donc pas être un maximum local. L'affirmation est fausse. De même, $f'(c)<0$ exclurait un minimum local.

> **Conclusion.** L'affirmation est fausse : la réponse est « faux ».`,
    r`**Étape 1 — Calculer la dérivée.**
On a $f(x)=x^3-3x+1$, donc $f'(x)=3x^2-3=3(x-1)(x+1)$. En particulier, $f'(1)=0$ : la proposition A est vraie.

**Étape 2 — Étudier le signe de $f'$.**
$f'$ est positive sur $]-\infty,-1[$, négative sur $]-1,1[$, positive sur $]1,+\infty[$. La fonction est donc croissante sur $]-\infty,-1]$, décroissante sur $[-1,1]$, croissante sur $[1,+\infty[$.

**Étape 3 — Identifier les extrema.**
En $-1$, $f'$ change de signe de $+$ à $-$ : $f$ admet un maximum local (proposition B vraie). En $1$, $f'$ change de signe de $-$ à $+$ : $f$ admet un minimum local (proposition C vraie). En $0$, on a $f'(0)=-3\neq0$ : $0$ n'est pas un extremum local, et la proposition D est fausse. Les affirmations vraies sont A, B et C.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $f'(1)=0$. », la proposition B : « $f$ admet un maximum local en $-1$. » et la proposition C : « $f$ admet un minimum local en $1$. ».`,
    r`**Étape 1 — Calculer la dérivée et l'étudier.**
Pour $x>0$, $f(x)=x+\dfrac4x$ est dérivable et
$$f'(x)=1-\frac4{x^2}=\frac{x^2-4}{x^2}=\frac{(x-2)(x+2)}{x^2}.$$
Comme $x>0$, $x+2>0$ et $x^2>0$ : le signe de $f'(x)$ est celui de $x-2$.

**Étape 2 — Dresser le tableau de variations.**
Pour $0<x<2$, $f'(x)<0$ : $f$ est décroissante. Pour $x>2$, $f'(x)>0$ : $f$ est croissante. Ainsi $f$ admet un minimum local en $x=2$.

**Étape 3 — Calculer la valeur.**
On a
$$f(2)=2+\frac42=2+2=4.$$
Le minimum local vaut $4$ ; il s'agit en fait du minimum global sur $]0,+\infty[$.

> **Conclusion.** La valeur du minimum local cherchée est $\boxed{4}$.`,
    r`**Étape 1 — Tester la condition $f'(0)=0$.**
Pour $f(x)=x^2$, $f'(x)=2x$ donc $f'(0)=0$ et $0$ est un minimum local. Pour $f(x)=x^4$, $f'(x)=4x^3$ donc $f'(0)=0$ et $0$ est aussi un minimum local. Pour $f(x)=x^3$, $f'(x)=3x^2$ donc $f'(0)=0$, mais $f$ est strictement croissante sur $\mathbb{R}$ : $0$ n'est pas un extremum local.

**Étape 2 — Écarter $\lvert x\rvert$.**
La fonction $f(x)=\lvert x\rvert$ admet un minimum local en $0$, mais elle n'est pas dérivable en $0$ : $f'(0)$ n'existe pas, donc la condition $f'(0)=0$ n'a pas de sens.

**Étape 3 — Conclure.**
La seule fonction qui vérifie $f'(0)=0$ sans admettre d'extremum local en $0$ est $f(x)=x^3$, soit la proposition C.

> **Conclusion.** La bonne réponse est la proposition C : « $f(x)=x^3$ ».`,
    r`**Étape 1 — Traduire les conditions par des équations.**
La fonction $f(x)=x^3+ax^2+bx$ est dérivable sur $\mathbb{R}$ et $f'(x)=3x^2+2ax+b$. L'existence d'un extremum local en $1$ impose $f'(1)=0$, et la valeur en $1$ vaut $2$ :
$$f'(1)=3+2a+b=0 \quad\text{et}\quad f(1)=1+a+b=2.$$

**Étape 2 — Résoudre le système.**
La seconde équation donne $a+b=1$. En la retranchant de la première :
$$(3+2a+b)-(a+b)=0-1, \quad\text{d'où}\quad 3+a=-1, \quad\text{soit}\quad a=-4.$$
Alors $b=1-a=5$.

**Étape 3 — Vérifier.**
On obtient $f(x)=x^3-4x^2+5x$ et $f'(x)=3x^2-8x+5=(3x-5)(x-1)$. En $1$, $f'$ change de signe de $+$ à $-$ : $f$ admet bien un maximum local en $1$, de valeur $f(1)=1-4+5=2$.

> **Conclusion.** La valeur cherchée est $\boxed{-4}$.`,
    r`**Étape 1 — Reconnaître un maximum global intérieur.**
Si $f$ atteint son maximum global en $c\in I$ et que $I$ est un intervalle ouvert contenant $c$ tout entier autour de $c$, alors $c$ est aussi un maximum local de $f$.

**Étape 2 — Appliquer le théorème.**
La fonction $f$ est supposée dérivable sur $I$. Un maximum local en $c$ intérieur à $I$ impose donc $f'(c)=0$ d'après le théorème de la condition nécessaire d'extremum intérieur.

**Étape 3 — Conclure.**
Il est impossible d'avoir simultanément un maximum global en $c$ et $f'(c)\neq0$. L'affirmation est fausse. C'est le même raisonnement pour un minimum global.

> **Conclusion.** L'affirmation est fausse : la réponse est « faux ».`,
    r`**Étape 1 — Vérifier les propositions A et B.**
Si $f'(c)>0$, alors pour $h>0$ assez petit, $\dfrac{f(c+h)-f(c)}{h}>0$, donc $f(c+h)>f(c)$ : la proposition A est vraie. Pour $h<0$ assez petit, le quotient est positif mais $h<0$, donc $f(c+h)-f(c)<0$, soit $f(c+h)<f(c)$ : la proposition B est vraie.

**Étape 2 — Réfuter la proposition C.**
Si $f'(c)<0$, le même raisonnement montre que $f(c+h)<f(c)$ pour $h>0$ assez petit et $f(c+h)>f(c)$ pour $h<0$ assez petit : $c$ n'est ni un maximum ni un minimum local. La proposition C est fausse.

**Étape 3 — Vérifier la proposition D.**
La proposition D est l'énoncé du théorème : elle est vraie. Les affirmations vraies sont A, B et D.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Si $f'(c)>0$, alors pour $h>0$ assez petit, $f(c+h)>f(c)$. », la proposition B : « Si $f'(c)>0$, alors pour $h<0$ assez petit, $f(c+h)<f(c)$. » et la proposition D : « Si $f$ est dérivable sur un intervalle ouvert $I$ et si $c\in I$ est un extremum local, alors $f'(c)=0$. ».`,
    r`**Étape 1 — Calculer la dérivée.**
On a $f(x)=x^3-3x^2+3x$, donc
$$f'(x)=3x^2-6x+3=3(x^2-2x+1)=3(x-1)^2.$$

**Étape 2 — Étudier le signe de $f'$.**
Comme $(x-1)^2\ge0$, on a $f'(x)\ge0$ pour tout réel $x$, et $f'(x)=0$ seulement en $x=1$. Ainsi $f$ est strictement croissante sur $\mathbb{R}$.

**Étape 3 — Conclure.**
On a bien $f'(1)=0$, mais la dérivée ne change pas de signe en $1$ : $f$ n'admet pas d'extremum local en $1$. C'est la proposition C. Les propositions A et B sont fausses car la fonction est strictement croissante, et D est fausse car $f'(1)=0$.

> **Conclusion.** La bonne réponse est la proposition C : « $f'(1)=0$ mais $f$ n'admet pas d'extremum local en $1$, car $f'$ ne change pas de signe. ».`,
  ],
  "tle-derivation-convexite-p8-s1": [
    r`**Étape 1 — Rappeler la démarche.**
La première étape consiste à choisir une variable $x$, à exprimer la grandeur à optimiser comme une fonction $f(x)$ d'une seule variable, et à préciser le domaine d'étude de $x$.

**Étape 2 — Justifier ce choix.**
Sans expression explicite de $f(x)$ ni domaine, on ne peut ni dériver, ni étudier les variations, ni vérifier que l'optimum existe. La proposition B décrit exactement cette étape.

**Étape 3 — Éliminer les autres propositions.**
A intervient plus tard (convexité), et non en premier. C est incorrect car $f'(x)=0$ ne donne qu'un point candidat et ne garantit pas un maximum global. D oublie les points critiques intérieurs. Seule B est correcte.

> **Conclusion.** La bonne réponse est la proposition B : « Exprimer la grandeur à optimiser en fonction d'une seule variable et préciser son domaine d'étude. ».`,
    r`**Étape 1 — Exprimer l'aire en fonction d'une variable.**
Si un côté du rectangle mesure $x$ cm, l'autre mesure $12-x$ cm, car le demi-périmètre vaut $12$. Le domaine est $0<x<12$ et l'aire vaut
$$A(x)=x(12-x)=12x-x^2.$$

**Étape 2 — Étudier les variations.**
On a $A'(x)=12-2x=2(6-x)$. Donc $A'(x)>0$ pour $x<6$ et $A'(x)<0$ pour $x>6$ : $A$ croît puis décroît, et atteint son maximum en $x=6$.

**Étape 3 — Calculer le maximum.**
On obtient $A(6)=6\times6=36$ cm$^2$. Le rectangle optimal est un carré de côté $6$ cm ; il n'y a pas de maximum aux bornes ouvertes, mais $A(x)<36$ pour $x\neq6$.

> **Conclusion.** L'aire maximale est $\boxed{36}$ cm$^2$.`,
    r`**Étape 1 — Comprendre la remarque du cours.**
Sur un intervalle fermé $[a,b]$, une fonction dérivable peut atteindre son maximum global soit en un point critique intérieur, soit à l'une des bornes $a$ ou $b$.

**Étape 2 — Donner un exemple.**
Prenons $f(x)=x$ sur $[0,1]$. On a $f'(x)=1$ pour tout $x$, donc la dérivée ne s'annule jamais. Pourtant, le maximum global de $f$ sur $[0,1]$ est $1$, atteint à la borne $b=1$.

**Étape 3 — Conclure.**
Le maximum peut donc être atteint à une borne où $f'$ ne s'annule pas. L'affirmation est vraie.

> **Conclusion.** L'affirmation est vraie : la réponse est « vrai ».`,
    r`**Étape 1 — Calculer la dérivée.**
On a $f(x)=x(8-x)=8x-x^2$, donc
$$f'(x)=8-2x=2(4-x).$$

**Étape 2 — Étudier le signe.**
Sur $[0,8]$, $f'(x)>0$ pour $0<x<4$ et $f'(x)<0$ pour $4<x<8$. La fonction $f$ est donc croissante sur $[0,4]$ et décroissante sur $[4,8]$.

**Étape 3 — Conclure.**
Le maximum est atteint en $x=4$ et vaut
$$f(4)=4\times(8-4)=4\times4=16.$$
On vérifie que $f(0)=f(8)=0<16$.

> **Conclusion.** Le maximum cherché est $\boxed{16}$.`,
    r`**Étape 1 — Vérifier les étapes A et B.**
La démarche commence par le choix de la variable et de son domaine (A). Ensuite, on calcule $f'$, on la factorise et on étudie son signe pour dresser le tableau de variations (B). Ces deux opérations font partie de la méthode.

**Étape 2 — Vérifier l'étape C.**
Sur un intervalle fermé $[a,b]$, après avoir trouvé les points critiques, il faut comparer les valeurs correspondantes à celles prises aux bornes $a$ et $b$ (C). C'est indispensable pour déterminer le maximum global.

**Étape 3 — Réfuter D.**
L'égalité $f'(x)=0$ ne garantit pas un maximum : elle peut correspondre à un minimum, à un point d'inflexion (comme $x^3$ en $0$) ou à un maximum local qui n'est pas global. L'affirmation D est fausse. Les bonnes étapes sont A, B et C.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Préciser le domaine d'étude de la variable. », la proposition B : « Calculer $f'(x)$, factoriser et étudier son signe. » et la proposition C : « Sur un intervalle fermé, comparer les valeurs aux bornes avec celles aux points critiques. ».`,
    r`**Étape 1 — Dériver la fonction.**
On a $f(x)=(x-1)e^{-x}$. Par la formule du produit,
$$f'(x)=1\times e^{-x}+(x-1)\times(-e^{-x})=(2-x)e^{-x}.$$

**Étape 2 — Étudier le signe.**
Comme $e^{-x}>0$ pour tout réel $x$, le signe de $f'(x)$ est celui de $2-x$. Sur $[0,3]$, $f'(x)>0$ pour $x<2$ et $f'(x)<0$ pour $x>2$. La fonction $f$ croît sur $[0,2]$ puis décroît sur $[2,3]$.

**Étape 3 — Conclure.**
Le maximum est atteint en $x=2$, et il vaut $f(2)=1\times e^{-2}=e^{-2}$. Les valeurs aux bornes sont $f(0)=-1$ et $f(3)=2e^{-3}$, toutes deux inférieures à $e^{-2}$ (car $2e^{-3}<e^{-2}$ équivaut à $2<e$).

> **Conclusion.** La bonne réponse est la proposition C : « $2$ ».`,
    r`**Étape 1 — Calculer la dérivée.**
Pour $x\ge0$, $f(x)=x e^{-2x}$ et
$$f'(x)=e^{-2x}+x(-2e^{-2x})=(1-2x)e^{-2x}.$$

**Étape 2 — Étudier le signe.**
Comme $e^{-2x}>0$, $f'(x)$ a le signe de $1-2x$. Ainsi $f'(x)>0$ pour $x<\dfrac12$ et $f'(x)<0$ pour $x>\dfrac12$. La fonction $f$ croît sur $\left[0,\dfrac12\right]$ puis décroît sur $\left[\dfrac12,+\infty\right[$.

**Étape 3 — Conclure.**
Le maximum est atteint en $x=\dfrac12$. Sa valeur est $\dfrac12 e^{-1}=\dfrac1{2e}$, mais la question demande l'abscisse.

> **Conclusion.** L'abscisse cherchée est $\boxed{0{,}5}$.`,
    r`**Étape 1 — Comprendre pourquoi $f'(x)=0$ ne suffit pas.**
Sur un intervalle fermé $[a,b]$, le maximum global peut être atteint à une borne $a$ ou $b$, où la dérivée n'a aucune raison de s'annuler. De plus, un point critique intérieur peut être un minimum ou un point d'inflexion, et non un maximum.

**Étape 2 — Donner un contre-exemple.**
Sur $[0,2]$, la fonction $f(x)=x^3$ vérifie $f'(x)=3x^2$, qui s'annule seulement en $0$. Or $f(0)=0$ est le minimum global, tandis que le maximum global vaut $8$ et est atteint à la borne $2$.

**Étape 3 — Conclure.**
Il faut donc comparer les valeurs en tous les points critiques et aux bornes, après avoir étudié le signe de $f'$. L'affirmation est fausse.

> **Conclusion.** L'affirmation est fausse : la réponse est « faux ».`,
    r`**Étape 1 — Calculer la dérivée et le point critique.**
On a $f(x)=x^2-6x+11$, donc $f'(x)=2x-6$. L'équation $f'(x)=0$ donne $x=3$.

**Étape 2 — Justifier que c'est un minimum global.**
Pour $x<3$, $f'(x)<0$ et pour $x>3$, $f'(x)>0$ : $f$ est décroissante puis croissante. Le point $x=3$ est donc l'unique minimum global sur $\mathbb{R}$.

**Étape 3 — Calculer la valeur.**
On obtient
$$f(3)=3^2-6\times3+11=9-18+11=2.$$
On pouvait aussi écrire $f(x)=(x-3)^2+2\ge2$.

> **Conclusion.** La valeur minimale est $\boxed{2}$.`,
    r`**Étape 1 — Vérifier les propositions A et B.**
La proposition A est le théorème de la condition nécessaire d'extremum intérieur : elle est vraie. Pour B, sur un intervalle fermé $[a,b]$, si le maximum global est atteint en un point intérieur, la dérivée s'y annule ; sinon il est atteint à une borne. La proposition B est vraie.

**Étape 2 — Vérifier la proposition C.**
Si $f'$ change de signe de $+$ à $-$ en $c$, alors $f$ croît avant $c$ et décroît après $c$ : $f(c)$ est un maximum local. La proposition C est vraie.

**Étape 3 — Réfuter la proposition D.**
L'égalité $f'(c)=0$ ne suffit pas : pour $f(x)=x^3$, $f'(0)=0$ mais $f(0)$ n'est pas un maximum. La proposition D est fausse. Les affirmations vraies sont A, B et C.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Si $f$ est dérivable sur un intervalle ouvert et admet un maximum global en un point intérieur $c$, alors $f'(c)=0$. », la proposition B : « Sur un intervalle fermé $[a,b]$, le maximum global est atteint soit en un point critique, soit à une borne. » et la proposition C : « Si $f'$ s'annule en $c$ en changeant de signe de $+$ à $-$, alors $f$ admet un maximum local en $c$. ».`,
    r`**Étape 1 — Exprimer le périmètre.**
Si un côté du rectangle mesure $x>0$, l'autre côté vaut $\dfrac{36}{x}$ puisque l'aire est $36$ cm$^2$. Le périmètre est donc
$$P(x)=2\left(x+\frac{36}{x}\right).$$

**Étape 2 — Étudier les variations.**
On dérive :
$$P'(x)=2\left(1-\frac{36}{x^2}\right)=2\frac{x^2-36}{x^2}=\frac{2(x-6)(x+6)}{x^2}.$$
Comme $x>0$, $P'(x)$ a le signe de $x-6$. Le périmètre est décroissant sur $]0,6]$ et croissant sur $[6,+\infty[$.

**Étape 3 — Calculer le minimum.**
Le minimum est atteint en $x=6$, et
$$P(6)=2\left(6+\frac{36}{6}\right)=2(6+6)=24.$$
Le rectangle optimal est un carré de côté $6$ cm.

> **Conclusion.** La bonne réponse est la proposition A : « $24$ ».`,
    r`**Étape 1 — Calculer la dérivée.**
Pour $x>0$, $S(x)=x^2+\dfrac{128}{x}$ est dérivable et
$$S'(x)=2x-\frac{128}{x^2}=\frac{2x^3-128}{x^2}=\frac{2(x^3-64)}{x^2}.$$

**Étape 2 — Étudier le signe.**
Comme $x^3-64=(x-4)(x^2+4x+16)$ et que $x^2+4x+16>0$, le signe de $S'(x)$ est celui de $x-4$. Ainsi $S$ est décroissante sur $]0,4]$ et croissante sur $[4,+\infty[$.

**Étape 3 — Calculer le minimum.**
Le minimum est atteint en $x=4$, et
$$S(4)=4^2+\frac{128}{4}=16+32=48.$$

> **Conclusion.** La valeur minimale cherchée est $\boxed{48}$.`,
    r`**Étape 1 — Justifier la comparaison aux bornes.**
Si $f$ est dérivable sur l'intervalle fermé $[a,b]$, tout extremum global est atteint soit en un point intérieur $c\in]a,b[$, soit à une borne. Si c'est en un point intérieur, le théorème de la condition nécessaire donne $f'(c)=0$.

**Étape 2 — En déduire la méthode.**
Les candidats pour le maximum global sont donc les points critiques intérieurs et les deux bornes $a$ et $b$. Il suffit de calculer les valeurs de $f$ en ces points et de comparer.

**Étape 3 — Conclure.**
La comparaison des valeurs aux points critiques et aux bornes permet bien d'obtenir l'extremum global. L'affirmation est vraie.

> **Conclusion.** L'affirmation est vraie : la réponse est « vrai ».`,
    r`**Étape 1 — Calculer la dérivée de $f(x)=x^2(2-x)$.**
On développe $f(x)=2x^2-x^3$, donc
$$f'(x)=4x-3x^2=x(4-3x).$$
En $x=\dfrac43$, on a bien $f'\left(\dfrac43\right)=0$ : la proposition A est vraie.

**Étape 2 — Étudier les variations sur $[0,2]$.**
Sur $[0,2]$, le facteur $x$ est positif, donc $f'(x)$ a le signe de $4-3x$. Ainsi $f'(x)>0$ sur $\left[0,\dfrac43\right[$ et $f'(x)<0$ sur $\left]\dfrac43,2\right]$. La fonction $f$ est croissante sur $\left[0,\dfrac43\right]$ (proposition B vraie) et décroissante sur $\left[\dfrac43,2\right]$.

**Étape 3 — Calculer le maximum.**
Le maximum est atteint en $x=\dfrac43$ et vaut
$$f\left(\frac43\right)=\left(\frac43\right)^2\left(2-\frac43\right)=\frac{16}{9}\times\frac23=\frac{32}{27}.$$
La proposition C est vraie. En $x=2$, $f(2)=0$, ce n'est pas le maximum : D est fausse. Les affirmations vraies sont A, B et C.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $f'\left(\dfrac43\right)=0$. », la proposition B : « $f$ est croissante sur $\left[0,\dfrac43\right]$. » et la proposition C : « Le maximum de $f$ sur $[0,2]$ vaut $\dfrac{32}{27}$. ».`,
    r`**Étape 1 — Exprimer la somme en fonction d'une variable.**
Comme $xy=16$ et $x>0$, on a $y=\dfrac{16}{x}$. La somme à minimiser est donc
$$S(x)=x+\frac{16}{x}\quad\text{pour }x>0.$$

**Étape 2 — Étudier les variations.**
On dérive : $S'(x)=1-\dfrac{16}{x^2}=\dfrac{x^2-16}{x^2}=\dfrac{(x-4)(x+4)}{x^2}$. Pour $x>0$, le signe est celui de $x-4$. Donc $S$ décroît sur $]0,4]$ et croît sur $[4,+\infty[$.

**Étape 3 — Calculer le minimum.**
Le minimum est atteint en $x=4$, avec $y=\dfrac{16}{4}=4$. La somme minimale vaut
$$S(4)=4+\frac{16}{4}=4+4=8.$$

> **Conclusion.** La valeur minimale cherchée est $\boxed{8}$.`,
    r`**Étape 1 — Calculer la dérivée.**
On a $f(x)=\dfrac{x}{x^2+4}$. Par la formule du quotient,
$$f'(x)=\frac{1\cdot(x^2+4)-x\cdot2x}{(x^2+4)^2}=\frac{4-x^2}{(x^2+4)^2}=\frac{(2-x)(2+x)}{(x^2+4)^2}.$$

**Étape 2 — Étudier le signe.**
Le dénominateur est strictement positif. Le numérateur est positif pour $-2<x<2$ et négatif à l'extérieur de $[-2,2]$. Ainsi $f$ est décroissante sur $]-\infty,-2]$, croissante sur $[-2,2]$, décroissante sur $[2,+\infty[$.

**Étape 3 — Calculer le maximum.**
Le maximum est atteint en $x=2$ et vaut
$$f(2)=\frac{2}{2^2+4}=\frac{2}{8}=\frac14.$$
En $x=-2$, on obtient le minimum $-\dfrac14$. Les autres propositions sont donc fausses.

> **Conclusion.** La bonne réponse est la proposition A : « $\dfrac14$ ».`,
    r`**Étape 1 — Calculer la dérivée.**
Pour $x>0$, $C(x)=x^2+\dfrac{16000}{x}$ et
$$C'(x)=2x-\frac{16000}{x^2}=\frac{2x^3-16000}{x^2}=\frac{2(x^3-8000)}{x^2}.$$

**Étape 2 — Étudier le signe.**
On a $x^3-8000=(x-20)(x^2+20x+400)$, et le facteur $x^2+20x+400$ est strictement positif pour tout $x$. Ainsi $C'(x)$ a le signe de $x-20$ : $C$ décroît sur $]0,20]$ et croît sur $[20,+\infty[$.

**Étape 3 — Calculer le minimum.**
Le minimum est atteint en $x=20$, et
$$C(20)=20^2+\frac{16000}{20}=400+800=1200.$$

> **Conclusion.** La valeur minimale cherchée est $\boxed{1200}$.`,
    r`**Étape 1 — Rappeler le théorème.**
Toute fonction continue sur un segment $[a,b]$ y est bornée et atteint ses bornes : il existe $c,d\in[a,b]$ tels que $f(c)$ soit le minimum et $f(d)$ le maximum de $f$ sur $[a,b]$.

**Étape 2 — Relier à la démarche d'optimisation.**
Ce théorème justifie l'existence d'un extremum global sur un intervalle fermé et borné. C'est l'argument invoqué à l'étape 2 de la démarche lorsque le domaine est un segment.

**Étape 3 — Conclure.**
L'affirmation est exacte : toute fonction continue sur un segment y admet un maximum et un minimum.

> **Conclusion.** L'affirmation est vraie : la réponse est « vrai ».`,
    r`**Étape 1 — Vérifier les propositions A et B.**
Le théorème des valeurs extrêmes affirme que toute fonction continue sur un segment $[a,b]$ atteint ses bornes : la proposition A est vraie. Un extremum global peut être atteint à une borne, comme le montre $f(x)=x$ sur $[0,1]$ dont le maximum est atteint en $1$ : la proposition B est vraie.

**Étape 2 — Réfuter la proposition C.**
L'égalité $f'(c)=0$ ne suffit pas à garantir un extremum global. Par exemple, sur $[-1,1]$, $f(x)=x^3$ vérifie $f'(0)=0$, mais $f(0)=0$ n'est ni le maximum global ($f(1)=1$), ni le minimum global ($f(-1)=-1$). La proposition C est fausse.

**Étape 3 — Vérifier la proposition D.**
La proposition D est le théorème de la condition nécessaire d'extremum intérieur : elle est vraie. Les affirmations vraies sont A, B et D.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Toute fonction continue sur $[a,b]$ atteint ses bornes sur $[a,b]$. », la proposition B : « Un extremum global sur $[a,b]$ peut être atteint à une borne. » et la proposition D : « Pour une fonction dérivable sur un intervalle ouvert, un extremum local intérieur annule la dérivée. ».`,
    r`**Étape 1 — Exprimer l'aire totale.**
Si le premier morceau mesure $x$ cm, avec $0\le x\le16$, le second mesure $16-x$ cm. Ils forment les côtés des carrés $\dfrac x4$ et $\dfrac{16-x}{4}$. L'aire totale est
$$A(x)=\left(\frac x4\right)^2+\left(\frac{16-x}{4}\right)^2=\frac{x^2+(16-x)^2}{16}.$$

**Étape 2 — Étudier les variations.**
On dérive :
$$A'(x)=\frac{2x-2(16-x)}{16}=\frac{4x-32}{16}=\frac{x-8}{4}.$$
Ainsi $A'(x)<0$ pour $x<8$ et $A'(x)>0$ pour $x>8$ : $A$ décroît sur $[0,8]$ et croît sur $[8,16]$.

**Étape 3 — Calculer le minimum.**
Le minimum est atteint en $x=8$, c'est-à-dire lorsque le segment est coupé en deux morceaux égaux. L'aire totale vaut
$$A(8)=\frac{8^2+8^2}{16}=\frac{64+64}{16}=\frac{128}{16}=8.$$
Aux bornes, $A(0)=A(16)=16>8$, donc c'est bien le minimum global.

> **Conclusion.** La bonne réponse est la proposition B : « $8$ ».`,
  ],
  "tle-derivation-convexite-p8-s2": [
    r`**Étape 1 — Remplacer $x$ par $1$.**
L'inégalité $e^x\ge1+x+\dfrac{x^2}{2}$ est valable pour $x\ge0$. En $x=1$, qui vérifie cette condition, on obtient
$$e^1\ge1+1+\frac{1^2}{2}.$$

**Étape 2 — Calculer le second membre.**
On a $1+1+\dfrac12=2+\dfrac12=\dfrac52$.

**Étape 3 — Conclure.**
Ainsi $e\ge\dfrac52$. C'est la proposition B. Les valeurs $3$ et $\dfrac{27}{8}$ sont des majorations et non des minorations.

> **Conclusion.** La bonne réponse est la proposition B : « $\dfrac52$ ».`,
    r`**Étape 1 — Calculer la majoration de $e^{1/3}$.**
En $u=\dfrac13$, on a $1-u=\dfrac23$, donc $e^{1/3}\le\dfrac{1}{2/3}=\dfrac32$.

**Étape 2 — Élever au cube.**
Comme $e=\left(e^{1/3}\right)^3$ et que la fonction cube est croissante sur $\mathbb{R}$, on obtient
$$e\le\left(\frac32\right)^3=\frac{3^3}{2^3}=\frac{27}{8}.$$

**Étape 3 — Donner la valeur décimale.**
On divise $27$ par $8$ : $27\div8=3{,}375$. La majoration exacte est donc $3{,}375$.

> **Conclusion.** La valeur cherchée est $\boxed{3{,}375}$.`,
    r`**Étape 1 — Obtenir la minoration.**
En $x=1$, l'inégalité $e^x\ge1+x+\dfrac{x^2}{2}$ donne
$$e\ge1+1+\frac12=\frac52=2{,}5.$$

**Étape 2 — Obtenir la majoration.**
En $u=\dfrac13<1$, l'inégalité $e^u\le\dfrac{1}{1-u}$ donne $e^{1/3}\le\dfrac32$, d'où en élevant au cube
$$e\le\left(\frac32\right)^3=\frac{27}{8}=3{,}375.$$

**Étape 3 — Réunir les deux inégalités.**
On a bien $2{,}5\le e\le3{,}375$. L'encadrement découle exactement des deux inégalités indiquées.

> **Conclusion.** L'affirmation est vraie : la réponse est « vrai ».`,
    r`**Étape 1 — Appliquer l'inégalité en $x=1$.**
Pour $x=1\ge0$, l'inégalité $e^x\ge1+x+\dfrac{x^2}{2}$ donne $e\ge1+1+\dfrac12$.

**Étape 2 — Additionner.**
On réduit au même dénominateur $2$ :
$$1+1+\frac12=\frac22+\frac22+\frac12=\frac52=2{,}5.$$

**Étape 3 — Conclure.**
Le membre de droite vaut $2{,}5$, ce qui fournit la minoration $e\ge2{,}5$. Comme $x=1$ appartient bien au domaine $[0,+\infty[$, l'application de l'inégalité est licite.

> **Conclusion.** La valeur cherchée est $\boxed{2{,}5}$.`,
    r`**Étape 1 — Vérifier les propositions A et C.**
L'inégalité $e^x\ge1+x+\dfrac{x^2}{2}$ est vraie pour $x\ge0$ : la proposition A est vraie. L'inégalité $e^u\le\dfrac{1}{1-u}$ est vraie pour $u<1$ : la proposition C est vraie.

**Étape 2 — Réfuter la proposition B.**
Prenons $x=-1$. Le membre de droite vaut $1-1+\dfrac{(-1)^2}{2}=\dfrac12$. Or $e^{-1}<1$ et même $e^{-1}\approx0{,}37<\dfrac12$ (car $e>2$). L'inégalité échoue pour $x=-1$ : la proposition B est fausse.

**Étape 3 — Réfuter la proposition D.**
Prenons $u=\dfrac12<1$. Alors $e^{1/2}\approx1{,}65$ et $\dfrac{1}{1-1/2}=2$, donc $e^{1/2}<\dfrac{1}{1-1/2}$ : l'inégalité $e^u\ge\dfrac{1}{1-u}$ est fausse. La proposition D est fausse. Les propositions vraies sont A et C.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $e^x\ge1+x+\dfrac{x^2}{2}$ pour tout $x\ge0$ » et la proposition C : « $e^u\le\dfrac{1}{1-u}$ pour tout $u<1$ ».`,
    r`**Étape 1 — Vérifier la condition d'application.**
On a $u=\dfrac14<1$, donc l'inégalité $e^u\le\dfrac{1}{1-u}$ s'applique.

**Étape 2 — Calculer $1-u$.**
On a
$$1-u=1-\frac14=\frac34.$$

**Étape 3 — Calculer l'inverse.**
Ainsi
$$e^{1/4}\le\frac{1}{3/4}=\frac43.$$
La majoration obtenue est $\dfrac43$, ce qui correspond à la proposition C. Les autres propositions proviennent d'une erreur de calcul ou d'une inversion de l'inégalité.

> **Conclusion.** La bonne réponse est la proposition C : « $\dfrac43$ ».`,
    r`**Étape 1 — Élever à la puissance $4$.**
On a $e=\left(e^{1/4}\right)^4$ et $e^{1/4}\le\dfrac43$. Comme la fonction $t\mapsto t^4$ est croissante sur $[0,+\infty[$, on obtient
$$e\le\left(\frac43\right)^4=\frac{4^4}{3^4}=\frac{256}{81}.$$

**Étape 2 — Effectuer la division.**
On calcule $256\div81$. On a $81\times3=243$, reste $13$, puis $130\div81=1$, reste $49$, puis $490\div81=6$, reste $4$, puis $40\div81=0$, reste $40$, puis $400\div81=4$, reste $76$. Ainsi
$$\frac{256}{81}=3{,}16049\ldots$$

**Étape 3 — Arrondir au centième.**
Le chiffre des centièmes est $6$ et le chiffre suivant est $0<5$, donc l'arrondi au centième est $3{,}16$.

> **Conclusion.** La valeur arrondie cherchée est $\boxed{3{,}16}$.`,
    r`**Étape 1 — Appliquer la majoration.**
Pour $u=\dfrac13<1$, on a $1-u=\dfrac23$, donc
$$e^{1/3}\le\frac{1}{2/3}=\frac32.$$

**Étape 2 — Élever au cube.**
La fonction cube étant croissante sur $\mathbb{R}$,
$$e=\left(e^{1/3}\right)^3\le\left(\frac32\right)^3=\frac{27}{8}.$$

**Étape 3 — Conclure.**
On a bien $e\le\dfrac{27}{8}$. L'affirmation est donc vraie ; numériquement $\dfrac{27}{8}=3{,}375$, ce qui encadre effectivement $e\approx2{,}718$.

> **Conclusion.** L'affirmation est vraie : la réponse est « vrai ».`,
    r`**Étape 1 — Appliquer l'inégalité en $u=\dfrac12$.**
On a $u=\dfrac12<1$ et
$$1-u=1-\frac12=\frac12.$$
Donc
$$e^{1/2}\le\frac{1}{1/2}=2.$$

**Étape 2 — Élever au carré.**
Comme $e=\left(e^{1/2}\right)^2$ et que les quantités sont positives,
$$e\le2^2=4.$$

**Étape 3 — Conclure.**
La majoration obtenue est $e\le4$. La valeur entière demandée est donc $4$. On peut vérifier directement que $2^2=4$ et que $4$ majore bien $e\approx2{,}718$.

> **Conclusion.** La valeur cherchée est $\boxed{4}$.`,
    r`**Étape 1 — Rappeler le domaine de validité.**
L'inégalité $e^u\le\dfrac{1}{1-u}$ est valable pour $u<1$, de sorte que $1-u>0$ et le quotient est bien défini et positif.

**Étape 2 — Tester les valeurs proposées.**
Pour $u=\dfrac13$, on a $\dfrac13<1$ : l'inégalité s'applique. Pour $u=\dfrac12$, on a $\dfrac12<1$ : elle s'applique encore. En revanche, $u=1$ annule le dénominateur $1-u$, et $u=\dfrac32$ donne $1-u=-\dfrac12<0$, hors du domaine.

**Étape 3 — Conclure.**
Seules les valeurs $u=\dfrac13$ et $u=\dfrac12$ permettent d'appliquer l'inégalité. Les bonnes réponses sont A et B.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $u=\dfrac13$ » et la proposition B : « $u=\dfrac12$ ».`,
    r`**Étape 1 — Appliquer la minoration en $x=\dfrac12$.**
Pour $x=\dfrac12\ge0$,
$$e^{1/2}\ge1+\frac12+\frac{(1/2)^2}{2}=1+\frac12+\frac18.$$

**Étape 2 — Réduire au même dénominateur.**
On a
$$1+\frac12+\frac18=\frac88+\frac48+\frac18=\frac{13}{8}.$$
Donc $e^{1/2}\ge\dfrac{13}{8}$.

**Étape 3 — Élever au carré.**
Comme $e=\left(e^{1/2}\right)^2$ et que la fonction carré est croissante sur $[0,+\infty[$,
$$e\ge\left(\frac{13}{8}\right)^2=\frac{169}{64}.$$
C'est la proposition A.

> **Conclusion.** La bonne réponse est la proposition A : « $\dfrac{169}{64}$ ».`,
    r`**Étape 1 — Calculer la minoration de $e^{1/3}$.**
En $x=\dfrac13\ge0$,
$$e^{1/3}\ge1+\frac13+\frac{(1/3)^2}{2}=1+\frac13+\frac1{18}.$$
Réduisons au dénominateur $18$ :
$$1+\frac13+\frac1{18}=\frac{18}{18}+\frac6{18}+\frac1{18}=\frac{25}{18}.$$

**Étape 2 — Élever au cube.**
Ainsi $e=\left(e^{1/3}\right)^3\ge\left(\dfrac{25}{18}\right)^3=\dfrac{25^3}{18^3}=\dfrac{15625}{5832}$.

**Étape 3 — Arrondir.**
La division donne $15625\div5832=2{,}679184\ldots$. La partie décimale est $679184\ldots$ : le chiffre des millièmes est $9$ et le chiffre suivant est $1<5$, donc l'arrondi au millième est $2{,}679$.

> **Conclusion.** La valeur arrondie cherchée est $\boxed{2{,}679}$.`,
    r`**Étape 1 — Rappeler le domaine de l'inégalité.**
L'inégalité $e^x\ge1+x+\dfrac{x^2}{2}$ a été établie pour $x\ge0$ ; elle n'est pas garantie pour $x<0$.

**Étape 2 — Tester $x=-1$.**
Pour $x=-1$, le membre de droite vaut
$$1+(-1)+\frac{(-1)^2}{2}=1-1+\frac12=\frac12.$$
Or $e>2$ (par exemple $e\ge\dfrac52$), donc $e^{-1}<\dfrac12$. L'inégalité $e^{-1}\ge\dfrac12$ est fausse.

**Étape 3 — Conclure.**
L'inégalité n'est donc pas vraie pour tout réel $x$ : elle échoue en $x=-1$. L'affirmation est fausse.

> **Conclusion.** L'affirmation est fausse : la réponse est « faux ».`,
    r`**Étape 1 — Appliquer l'inégalité en $u=\dfrac15$.**
On a $u=\dfrac15<1$ et
$$1-u=1-\frac15=\frac45.$$
Donc
$$e^{1/5}\le\frac{1}{4/5}=\frac54.$$

**Étape 2 — Élever à la puissance $5$.**
Comme $e=\left(e^{1/5}\right)^5$,
$$e\le\left(\frac54\right)^5=\frac{5^5}{4^5}=\frac{3125}{1024}.$$

**Étape 3 — Arrondir au centième.**
La division donne $3125\div1024=3{,}051757\ldots$. Le chiffre des centièmes est $5$ et le suivant est $1<5$, donc l'arrondi au centième est $3{,}05$.

> **Conclusion.** La valeur arrondie cherchée est $\boxed{3{,}05}$.`,
    r`**Étape 1 — Vérifier la proposition A.**
En $x=\dfrac12\ge0$, on a $e^{1/2}\ge1+\dfrac12+\dfrac18=\dfrac{13}{8}$. En élevant au carré, $e\ge\dfrac{169}{64}$. La proposition A est vraie.

**Étape 2 — Vérifier la proposition B.**
En $u=\dfrac12<1$, on a $1-u=\dfrac12$, donc $e^{1/2}\le2$. En élevant au carré, $e\le4$. La proposition B est vraie.

**Étape 3 — Réfuter les propositions C et D.**
Pour $u=1$, le dénominateur $1-u$ est nul : l'inégalité ne s'applique pas. La proposition C est fausse. L'inégalité $e^x\ge1+x+\dfrac{x^2}{2}$ n'est valable que pour $x\ge0$, pas en $x=-1$ : la proposition D est fausse. Les affirmations vraies sont A et B.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $e^{1/2}\ge\dfrac{13}{8}$, donc $e\ge\dfrac{169}{64}$. » et la proposition B : « $e^{1/2}\le2$, donc $e\le4$. ».`,
    r`**Étape 1 — Calculer les majorations pour chaque valeur de $u$.**
Pour $u=\dfrac12$, on a $\left(\dfrac{1}{1-1/2}\right)^2=2^2=4$. Pour $u=\dfrac13$, on obtient $\left(\dfrac32\right)^3=\dfrac{27}{8}=3{,}375$. Pour $u=\dfrac14$, on obtient $\left(\dfrac43\right)^4=\dfrac{256}{81}\approx3{,}160$. Pour $u=\dfrac15$, on obtient $\left(\dfrac54\right)^5=\dfrac{3125}{1024}\approx3{,}052$.

**Étape 2 — Comparer les valeurs.**
On a
$$4>3{,}375>3{,}160>3{,}052.$$
La plus petite majoration est donc obtenue pour $u=\dfrac15$.

**Étape 3 — Conclure.**
La proposition D est la bonne : plus $u$ est proche de $0$ par valeurs supérieures, plus la majoration est fine.

> **Conclusion.** La bonne réponse est la proposition D : « $\dfrac15$ ».`,
    r`**Étape 1 — Obtenir la minoration.**
En $x=\dfrac12\ge0$,
$$e^{1/2}\ge1+\frac12+\frac{(1/2)^2}{2}=\frac{13}{8}.$$
En élevant au carré, $e\ge\left(\dfrac{13}{8}\right)^2=\dfrac{169}{64}$.

**Étape 2 — Obtenir la majoration.**
En $u=\dfrac14<1$, $e^{1/4}\le\dfrac{1}{1-1/4}=\dfrac43$. En élevant à la puissance $4$, $e\le\left(\dfrac43\right)^4=\dfrac{256}{81}$.

**Étape 3 — Conclure.**
On obtient l'encadrement
$$\frac{169}{64}\le e\le\frac{256}{81}.$$
C'est la proposition A. Les autres propositions utilisent seulement l'une des deux inégalités ou des valeurs mal élevées à la puissance.

> **Conclusion.** La bonne réponse est la proposition A : « $\dfrac{169}{64}\le e\le\dfrac{256}{81}$ ».`,
    r`**Étape 1 — Vérifier la condition d'application.**
La valeur $x=\dfrac12$ vérifie $x\ge0$ : l'inégalité $e^x\ge1+x+\dfrac{x^2}{2}$ s'applique bien.

**Étape 2 — Calculer le membre de droite.**
On a
$$1+\frac12+\frac{(1/2)^2}{2}=1+\frac12+\frac18=\frac{8}{8}+\frac48+\frac18=\frac{13}{8}.$$

**Étape 3 — Conclure.**
Ainsi $e^{1/2}\ge\dfrac{13}{8}$. L'affirmation est vraie.

> **Conclusion.** L'affirmation est vraie : la réponse est « vrai ».`,
    r`**Étape 1 — Appliquer la majoration en $u=\dfrac{1}{10}$.**
On a $u=\dfrac{1}{10}<1$ et
$$1-u=1-\frac{1}{10}=\frac9{10},$$
donc
$$e^{1/10}\le\frac{1}{9/10}=\frac{10}{9}.$$

**Étape 2 — Élever à la puissance $10$.**
Comme $e=\left(e^{1/10}\right)^{10}$,
$$e\le\left(\frac{10}{9}\right)^{10}=\frac{10^{10}}{9^{10}}.$$
Or $10^{10}=10\,000\,000\,000$ et $9^{10}=3\,486\,784\,401$.

**Étape 3 — Arrondir au centième.**
La division donne $10\,000\,000\,000\div3\,486\,784\,401=2{,}86797\ldots$. Le chiffre des centièmes est $6$ et le suivant est $7\ge5$, donc l'arrondi au centième est $2{,}87$.

> **Conclusion.** La valeur arrondie cherchée est $\boxed{2{,}87}$.`,
    r`**Étape 1 — Vérifier les propositions A et B.**
En $u=\dfrac13$, on obtient $e\le\left(\dfrac32\right)^3=\dfrac{27}{8}$ : la proposition A est correcte. En $u=\dfrac14$, on obtient $e\le\left(\dfrac43\right)^4=\dfrac{256}{81}$ : la proposition B est correcte.

**Étape 2 — Vérifier la proposition D.**
En $x=\dfrac12\ge0$, l'inégalité $e^x\ge1+x+\dfrac{x^2}{2}$ donne $e^{1/2}\ge\dfrac{13}{8}$, puis $e\ge\dfrac{169}{64}$ : la proposition D est correcte.

**Étape 3 — Réfuter la proposition C.**
La quantité $\left(\dfrac{25}{18}\right)^3=\dfrac{15625}{5832}\approx2{,}679$ s'obtient en $x=\dfrac13$ comme minoration : l'inégalité donne $e^{1/3}\ge\dfrac{25}{18}$, donc $e\ge\left(\dfrac{25}{18}\right)^3$. La proposition C affirme le sens contraire, $e\le\left(\dfrac{25}{18}\right)^3$ : elle est fausse. Les propositions correctes sont A, B et D.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $e\le\dfrac{27}{8}$ », la proposition B : « $e\le\dfrac{256}{81}$ » et la proposition D : « $e\ge\dfrac{169}{64}$ ».`,
  ],
  "tle-derivation-convexite-p8-s3": [
    r`**Étape 1 — Rappeler la propriété d'optimisation des fonctions convexes.**
Si $f$ est convexe sur un intervalle $I$, tout minimum local de $f$ sur $I$ est aussi un minimum global sur $I$.

**Étape 2 — Appliquer à l'hypothèse.**
L'énoncé suppose que $f$ est convexe sur $I$ et qu'elle admet un minimum local en $c\in I$. On peut donc conclure que $f(c)$ est le minimum global de $f$ sur $I$.

**Étape 3 — Éliminer les autres propositions.**
Rien n'oblige $c$ à être un maximum global, ni $f(c)$ à être nul, ni $f$ à être non dérivable en $c$. Seule la proposition A traduit la propriété.

> **Conclusion.** La bonne réponse est la proposition A : « $c$ est un minimum global de $f$ sur $I$. ».`,
    r`**Étape 1 — Reconnaître une fonction convexe.**
La fonction $f(x)=x^2-4x+3$ est un polynôme de degré $2$ dont le coefficient de $x^2$ est positif. Sa dérivée seconde vaut $f''(x)=2>0$ : $f$ est strictement convexe sur $\mathbb{R}$.

**Étape 2 — Chercher le point critique.**
On a $f'(x)=2x-4$. L'équation $f'(x)=0$ donne $x=2$. Comme $f$ est strictement convexe et $f'(2)=0$, le point $2$ est l'unique minimum global.

**Étape 3 — Calculer la valeur.**
On calcule
$$f(2)=2^2-4\times2+3=4-8+3=-1.$$
On vérifie aussi que $f(x)=(x-2)^2-1\ge-1$.

> **Conclusion.** Le minimum global cherché est $\boxed{-1}$.`,
    r`**Étape 1 — Utiliser l'inégalité des cordes.**
Si $f$ est convexe sur $[a,b]$, sa courbe est située en dessous de la corde joignant les points $\left(a,f(a)\right)$ et $\left(b,f(b)\right)$. Pour $x\in[a,b]$, on a donc
$$f(x)\le f(a)+\frac{f(b)-f(a)}{b-a}(x-a).$$

**Étape 2 — Majorer par le maximum des valeurs aux bornes.**
La quantité $f(a)+\dfrac{f(b)-f(a)}{b-a}(x-a)$ est une combinaison convexe de $f(a)$ et $f(b)$ : elle est comprise entre $f(a)$ et $f(b)$, donc majorée par $\max\left(f(a),f(b)\right)$. Ainsi $f(x)\le\max\left(f(a),f(b)\right)$ pour tout $x\in[a,b]$.

**Étape 3 — Conclure sur le maximum.**
Le maximum de $f$ sur $[a,b]$ est donc atteint en $a$ ou en $b$. L'affirmation est vraie.

> **Conclusion.** L'affirmation est vraie : la réponse est « vrai ».`,
    r`**Étape 1 — Vérifier la convexité.**
Pour $x>0$, $f(x)=x+\dfrac1x$ est dérivable et $f'(x)=1-\dfrac1{x^2}$. De plus $f''(x)=\dfrac2{x^3}>0$ pour $x>0$ : $f$ est strictement convexe sur $]0,+\infty[$.

**Étape 2 — Chercher le point critique.**
On résout $f'(x)=0$ :
$$1-\frac1{x^2}=0\iff x^2=1.$$
Comme $x>0$, la seule solution est $x=1$.

**Étape 3 — Calculer le minimum.**
Comme $f$ est strictement convexe et $f'(1)=0$, $f$ atteint son minimum global en $1$. La valeur est
$$f(1)=1+\frac11=2.$$

> **Conclusion.** Le minimum global cherché est $\boxed{2}$.`,
    r`**Étape 1 — Étudier $x^2$ et $\dfrac1x$.**
Pour $f(x)=x^2$ sur $\mathbb{R}$, on a $f''(x)=2>0$ : $f$ est convexe. Pour $g(x)=\dfrac1x$ sur $]0,+\infty[$, on a $g'(x)=-\dfrac1{x^2}$ et $g''(x)=\dfrac2{x^3}>0$ : $g$ est convexe.

**Étape 2 — Étudier $\sqrt{x}$ et $\ln x$.**
Pour $h(x)=\sqrt{x}$ sur $]0,+\infty[$, on a $h''(x)=-\dfrac1{4x^{3/2}}<0$ : $h$ est concave, pas convexe. Pour $k(x)=\ln x$ sur $]0,+\infty[$, on a $k''(x)=-\dfrac1{x^2}<0$ : $k$ est concave, pas convexe.

**Étape 3 — Conclure.**
Les seules fonctions convexes parmi les propositions sont $x^2$ et $\dfrac1x$. Les bonnes réponses sont A et B.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $f(x)=x^2$ sur $\mathbb{R}$ » et la proposition B : « $f(x)=\dfrac1x$ sur $]0,+\infty[$ ».`,
    r`**Étape 1 — Calculer les dérivées secondes.**
Pour $f(x)=x^2$, $f''(x)=2>0$ : $f$ est convexe. Pour $f(x)=\ln x$, $f''(x)=-\dfrac1{x^2}<0$ sur $]0,+\infty[$ : $f$ est concave. Pour $f(x)=e^x$, $f''(x)=e^x>0$ : $f$ est convexe. Pour $f(x)=\dfrac1x$, $f''(x)=\dfrac2{x^3}>0$ sur $]0,+\infty[$ : $f$ est convexe.

**Étape 2 — Identifier la fonction concave.**
La seule fonction dont la dérivée seconde est strictement négative sur $]0,+\infty[$ est $f(x)=\ln x$.

**Étape 3 — Conclure.**
La bonne réponse est donc la proposition B.

> **Conclusion.** La bonne réponse est la proposition B : « $f(x)=\ln x$ ».`,
    r`**Étape 1 — Vérifier la convexité.**
On a $f(x)=x^2-6x+5$, donc $f'(x)=2x-6$ et $f''(x)=2>0$. La fonction $f$ est strictement convexe sur $\mathbb{R}$.

**Étape 2 — Résoudre $f'(x)=0$.**
L'équation $2x-6=0$ donne $x=3$. Par stricte convexité, $f$ atteint en $3$ son unique minimum global sur $\mathbb{R}$.

**Étape 3 — Calculer la valeur.**
On obtient
$$f(3)=3^2-6\times3+5=9-18+5=-4.$$
On peut vérifier que $f(x)=(x-3)^2-4\ge-4$.

> **Conclusion.** Le minimum global cherché est $\boxed{-4}$.`,
    r`**Étape 1 — Exploiter la stricte convexité.**
Si $f$ est strictement convexe sur $I$ et $f'(c)=0$, l'inégalité de tangence donne, pour tout $x\in I$ avec $x\neq c$,
$$f(x)>f(c)+f'(c)(x-c)=f(c).$$

**Étape 2 — Conclure au minimum global.**
Ainsi $f(x)>f(c)$ pour tout $x\in I$ distinct de $c$ : la valeur $f(c)$ est le minimum global de $f$ sur $I$, et il est atteint uniquement en $c$.

**Étape 3 — Répondre.**
L'affirmation est donc vraie : la stricte convexité jointe à $f'(c)=0$ donne bien l'unicité du point de minimum global.

> **Conclusion.** L'affirmation est vraie : la réponse est « vrai ».`,
    r`**Étape 1 — Justifier la convexité et chercher le point critique.**
Pour $x>0$, $f(x)=x^2+\dfrac{54}{x}$ est deux fois dérivable, avec
$$f'(x)=2x-\frac{54}{x^2}, \qquad f''(x)=2+\frac{108}{x^3}>0.$$
La fonction $f$ est donc strictement convexe sur $]0,+\infty[$.

**Étape 2 — Résoudre $f'(x)=0$.**
On a
$$2x-\frac{54}{x^2}=0\iff 2x^3=54\iff x^3=27\iff x=3.$$
Par stricte convexité et annulation de la dérivée en $3$, $f$ atteint son minimum global en $x=3$.

**Étape 3 — Calculer la valeur.**
On obtient
$$f(3)=3^2+\frac{54}{3}=9+18=27.$$

> **Conclusion.** Le minimum global cherché est $\boxed{27}$.`,
    r`**Étape 1 — Vérifier les propositions A et B par symétrie.**
Si $f$ est concave sur $I$, alors $-f$ est convexe sur $I$. Un maximum local de $f$ est un minimum local de $-f$, donc un minimum global de $-f$ : c'est un maximum global de $f$. La proposition A est vraie. De même, le minimum de $f$ sur $[a,b]$ est le maximum de $-f$ sur $[a,b]$, atteint en $a$ ou en $b$ : la proposition B est vraie.

**Étape 2 — Vérifier la proposition D.**
Si $f$ est strictement concave et $f'(c)=0$, l'inégalité de tangence donne $f(x)<f(c)+f'(c)(x-c)=f(c)$ pour $x\neq c$. La proposition D est vraie.

**Étape 3 — Réfuter la proposition C.**
Une fonction concave n'est pas nécessairement décroissante : $f(x)=\ln x$ est concave sur $]0,+\infty[$ et strictement croissante. La proposition C est fausse. Les affirmations vraies sont A, B et D.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Si $f$ est concave sur $I$, tout maximum local de $f$ sur $I$ est un maximum global. », la proposition B : « Si $f$ est concave sur $[a,b]$, son minimum sur $[a,b]$ est atteint en $a$ ou en $b$. » et la proposition D : « Si $f$ est strictement concave et $f'(c)=0$, alors $c$ est l'unique maximum global de $f$. ».`,
    r`**Étape 1 — Justifier la stricte convexité.**
Pour $x>0$, $f(x)=x^2+\dfrac{16}{x}$ vérifie
$$f'(x)=2x-\frac{16}{x^2}, \qquad f''(x)=2+\frac{32}{x^3}>0.$$
La fonction $f$ est donc strictement convexe sur $]0,+\infty[$.

**Étape 2 — Chercher le point où $f'$ s'annule.**
On résout
$$2x-\frac{16}{x^2}=0\iff 2x^3=16\iff x^3=8\iff x=2.$$

**Étape 3 — Conclure.**
Comme $f$ est strictement convexe et $f'(2)=0$, $f$ atteint son unique minimum global en $x=2$. La proposition C est la bonne.

> **Conclusion.** La bonne réponse est la proposition C : « $2$ ».`,
    r`**Étape 1 — Vérifier la convexité sur $[2,+\infty[$ et calculer la dérivée.**
On a $f(x)=x^4-4x^3$, donc
$$f'(x)=4x^3-12x^2=4x^2(x-3), \qquad f''(x)=12x^2-24x=12x(x-2).$$
Pour $x\ge2$, $x\ge0$ et $x-2\ge0$, donc $f''(x)\ge0$ : $f$ est convexe sur $[2,+\infty[$.

**Étape 2 — Étudier le signe de $f'$ sur $[2,+\infty[$.**
Comme $4x^2\ge0$, $f'(x)$ a le signe de $x-3$. Ainsi $f$ est décroissante sur $[2,3]$ et croissante sur $[3,+\infty[$ : $f$ atteint son minimum global sur $[2,+\infty[$ en $x=3$.

**Étape 3 — Calculer la valeur.**
On obtient
$$f(3)=3^4-4\times3^3=81-108=-27.$$

> **Conclusion.** Le minimum global cherché est $\boxed{-27}$.`,
    r`**Étape 1 — Utiliser l'inégalité des cordes.**
Pour $f$ convexe sur $[a,b]$ et $x\in[a,b]$, on peut écrire $x=(1-t)a+tb$ avec $t\in[0,1]$. La convexité donne
$$f(x)\le(1-t)f(a)+tf(b).$$

**Étape 2 — Majorer la combinaison convexe.**
Comme $(1-t)f(a)+tf(b)$ est une moyenne pondérée de $f(a)$ et $f(b)$, elle est majorée par $\max\left(f(a),f(b)\right)$. Ainsi
$$f(x)\le\max\left(f(a),f(b)\right).$$

**Étape 3 — Conclure.**
Cette inégalité vaut pour tout $x\in[a,b]$. L'affirmation est vraie.

> **Conclusion.** L'affirmation est vraie : la réponse est « vrai ».`,
    r`**Étape 1 — Exploiter la convexité sur le segment.**
La fonction $f(x)=x^2-4x+1$ est convexe sur $\mathbb{R}$, donc sur $[0,3]$. Son maximum sur $[0,3]$ est donc atteint en $0$ ou en $3$.

**Étape 2 — Comparer les valeurs aux bornes.**
On a
$$f(0)=1, \qquad f(3)=3^2-4\times3+1=9-12+1=-2.$$
Donc $f(0)>f(3)$.

**Étape 3 — Conclure.**
Le maximum de $f$ sur $[0,3]$ vaut $f(0)=1$, atteint en $0$. On peut vérifier que $f(x)=(x-2)^2-3$ : sur $[0,3]$, sa valeur décroît jusqu'en $2$ puis croît, et le maximum est bien en $0$.

> **Conclusion.** Le maximum cherché est $\boxed{1}$.`,
    r`**Étape 1 — Vérifier les propositions A et B.**
La proposition A est la propriété fondamentale : pour une fonction convexe sur $I$, tout minimum local est global. Elle est vraie. La proposition B est l'inégalité de tangence pour une fonction strictement convexe : si $f'(c)=0$, alors $f(x)>f(c)$ pour $x\neq c$, donc $c$ est l'unique minimum global. Elle est vraie.

**Étape 2 — Vérifier la proposition C.**
Pour $f$ convexe sur $[a,b]$, la courbe est sous la corde joignant les points d'abscisses $a$ et $b$. Toute valeur intermédiaire est donc majorée par $\max\left(f(a),f(b)\right)$. La proposition C est vraie.

**Étape 3 — Réfuter la proposition D.**
Le minimum d'une fonction convexe sur $[a,b]$ peut être intérieur. Par exemple $f(x)=x^2$ sur $[-1,1]$ est convexe et atteint son minimum $0$ en $x=0$, qui n'est ni $a$ ni $b$. La proposition D est fausse. Les affirmations vraies sont A, B et C.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Si $f$ est convexe sur $I$, tout minimum local de $f$ sur $I$ est un minimum global. », la proposition B : « Si $f$ est strictement convexe sur $I$ et $f'(c)=0$, alors $f(c)$ est l'unique minimum global de $f$ sur $I$. » et la proposition C : « Si $f$ est convexe sur $[a,b]$, alors pour tout $x\in[a,b]$, $f(x)\le\max\left(f(a),f(b)\right)$. ».`,
    r`**Étape 1 — Exploiter la convexité sur le segment.**
La fonction $f(x)=x+\dfrac1x$ est convexe sur $]0,+\infty[$, donc sur $\left[\dfrac12,2\right]$. Son maximum sur ce segment est atteint en l'une des bornes.

**Étape 2 — Calculer les valeurs aux bornes.**
On a
$$f\left(\frac12\right)=\frac12+\frac{1}{1/2}=\frac12+2=\frac52,$$
et
$$f(2)=2+\frac12=\frac52.$$
Les deux bornes donnent la même valeur $\dfrac52$.

**Étape 3 — Conclure.**
Le maximum de $f$ sur $\left[\dfrac12,2\right]$ vaut donc $\dfrac52$, atteint en $x=\dfrac12$ et en $x=2$. La proposition D est correcte.

> **Conclusion.** La bonne réponse est la proposition D : « $\dfrac52$ ».`,
    r`**Étape 1 — Justifier la stricte convexité.**
Pour $x>0$, $f(x)=x^2-2\ln x$ est deux fois dérivable, avec
$$f'(x)=2x-\frac2x, \qquad f''(x)=2+\frac{2}{x^2}>0.$$
La fonction $f$ est donc strictement convexe sur $]0,+\infty[$.

**Étape 2 — Chercher le point critique.**
On résout $f'(x)=0$ :
$$2x-\frac2x=0\iff 2x^2=2\iff x^2=1.$$
Comme $x>0$, on obtient $x=1$. La stricte convexité et $f'(1)=0$ assurent que $f$ atteint en $1$ son unique minimum global.

**Étape 3 — Calculer la valeur.**
On a
$$f(1)=1^2-2\ln1=1-0=1.$$

> **Conclusion.** Le minimum global cherché est $\boxed{1}$.`,
    r`**Étape 1 — Se ramener à une fonction convexe.**
Si $f$ est concave sur $[a,b]$, alors $g=-f$ est convexe sur $[a,b]$. Le maximum de $g$ sur $[a,b]$ est atteint en $a$ ou en $b$.

**Étape 2 — Traduire pour $f$.**
Le minimum de $f$ sur $[a,b]$ est l'opposé du maximum de $g$ sur $[a,b]$. Il est donc atteint au même point, c'est-à-dire en $a$ ou en $b$.

**Étape 3 — Conclure.**
Le minimum d'une fonction concave sur un segment est bien atteint à une borne. L'affirmation est vraie.

> **Conclusion.** L'affirmation est vraie : la réponse est « vrai ».`,
    r`**Étape 1 — Justifier la stricte convexité et chercher le point critique.**
Pour $x>0$ et $a>0$, $f(x)=x^2+\dfrac{a}{x}$ vérifie
$$f'(x)=2x-\frac{a}{x^2}, \qquad f''(x)=2+\frac{2a}{x^3}>0.$$
La fonction $f$ est strictement convexe. Son minimum global est donc atteint au point où $f'(x)=0$, soit
$$2x-\frac{a}{x^2}=0\iff 2x^3=a\iff x=\left(\frac a2\right)^{1/3}.$$

**Étape 2 — Exprimer le minimum en fonction de $x$.**
En ce point, $a=2x^3$, donc
$$f(x)=x^2+\frac{a}{x}=x^2+\frac{2x^3}{x}=x^2+2x^2=3x^2.$$
Le minimum vaut donc $12=3x^2$, d'où $x^2=4$ et, comme $x>0$, $x=2$.

**Étape 3 — Calculer $a$.**
On revient à $a=2x^3$ : $a=2\times2^3=2\times8=16$. On vérifie alors que $f(2)=4+\dfrac{16}{2}=4+8=12$.

> **Conclusion.** La valeur cherchée est $\boxed{16}$.`,
    r`**Étape 1 — Vérifier les propositions A et B.**
Pour $f(x)=-\sin x$ sur $[0,\pi]$, $f''(x)=\sin x\ge0$ : $f$ est convexe. Son maximum sur $[0,\pi]$ est donc atteint en $0$ ou en $\pi$, et $f(0)=f(\pi)=0$ : la proposition A est vraie. Pour $g(x)=\ln x-x$ sur $]0,+\infty[$, $g''(x)=-\dfrac1{x^2}<0$ : $g$ est concave. De plus $g'(x)=\dfrac1x-1$ s'annule en $x=1$ en changeant de signe de $+$ à $-$ : $g$ admet en $1$ son maximum global, $g(1)=\ln1-1=-1$. La proposition B est vraie.

**Étape 2 — Vérifier la proposition C.**
Pour $h(x)=x^3-3x$ sur $[1,+\infty[$, $h''(x)=6x>0$ : $h$ est convexe. Sa dérivée $h'(x)=3x^2-3=3(x-1)(x+1)$ est positive sur $[1,+\infty[$, donc $h$ est croissante et son minimum sur $[1,+\infty[$ vaut $h(1)=1-3=-2$. La proposition C est vraie.

**Étape 3 — Réfuter la proposition D.**
Pour $k(x)=\sqrt{x}$ sur $]0,+\infty[$, $k''(x)=-\dfrac1{4x^{3/2}}<0$ : $k$ est concave et non convexe. La proposition D est fausse. Les affirmations vraies sont A, B et C.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $f(x)=-\sin x$ est convexe sur $[0,\pi]$ et son maximum sur $[0,\pi]$ vaut $0$. », la proposition B : « $f(x)=\ln x-x$ est concave sur $]0,+\infty[$ et admet en $1$ son maximum global, égal à $-1$. » et la proposition C : « $f(x)=x^3-3x$ est convexe sur $[1,+\infty[$ et son minimum sur $[1,+\infty[$ vaut $-2$. ».`,
  ],
  "tle-derivation-convexite-p9-s0": [
    r`**Étape 1 — Reconnaître une fonction composée.**
La fonction $f$ s'écrit $f(x)=\sin(u(x))$ avec $u(x)=3x+1$. La dérivée de $u$ est $u'(x)=3$, et non $1$ : c'est le facteur intérieur souvent oublié.

**Étape 2 — Appliquer la formule de composition.**
On sait que $(\sin u)'=(\cos u)\,u'$. Donc
$$f'(x)=\cos(3x+1)\times3=3\cos(3x+1).$$

**Étape 3 — Conclure.**
La proposition B est correcte. Les propositions A et D oublient le facteur $3$, et la proposition C donne un signe opposé.

> **Conclusion.** La bonne réponse est la proposition B : « $3\cos(3x+1)$ ».`,
    r`**Étape 1 — Reconnaître la composée.**
On écrit $f(x)=e^{u(x)}$ avec $u(x)=2x$. La dérivée de $u$ vaut $u'(x)=2$ : ce facteur ne doit pas être oublié, sinon on obtient la fausse dérivée $e^{2x}$.

**Étape 2 — Appliquer la formule.**
La dérivée de $e^u$ est $u'e^u$. Ainsi, pour tout réel $x$,
$$f'(x)=2e^{2x}.$$

**Étape 3 — Évaluer en $0$.**
On remplace $x$ par $0$ :
$$f'(0)=2e^{2\times0}=2e^0=2\times1=2.$$

> **Conclusion.** La valeur cherchée est $\boxed{2}$.`,
    r`**Étape 1 — Rappeler la bonne formule.**
Pour deux fonctions dérivables $u$ et $v$, la dérivée du produit est
$$(uv)'=u'v+uv',$$
et non $u'v'$. La dérivation d'un produit ne fonctionne pas terme à terme.

**Étape 2 — Donner un contre-exemple.**
Prenons $u(x)=x$ et $v(x)=x$. Alors $u'(x)=1$ et $v'(x)=1$, donc $u'v'=1$. Or $uv$ est la fonction $x^2$, dont la dérivée est $2x$.

**Étape 3 — Conclure.**
En $x=1$ par exemple, $(uv)'(1)=2$ tandis que $u'(1)v'(1)=1$ : les deux expressions diffèrent. La bonne formule est $(uv)'=u'v+uv'$, et non $u'v'$ ; l'égalité $(uv)'=u'v'$ est donc fausse en général.

> **Conclusion.** L'affirmation est fausse : la réponse est « faux ».`,
    r`**Étape 1 — Poser $u(x)=3x+1$.**
On a $f(x)=u(x)^5$ avec $u(x)=3x+1$. La dérivée de $u$ est $u'(x)=3$. C'est le facteur intérieur que l'on oublie souvent dans la dérivée d'une composée.

**Étape 2 — Appliquer la formule de composition.**
Pour $n=5$, on a $(u^5)'=5u^4u'$. Donc
$$f'(x)=5(3x+1)^4\times3=15(3x+1)^4.$$

**Étape 3 — Évaluer en $0$.**
On obtient
$$f'(0)=15(3\times0+1)^4=15\times1^4=15.$$

> **Conclusion.** La valeur cherchée est $\boxed{15}$.`,
    r`**Étape 1 — Vérifier les propositions A et B.**
Pour $\sin(3x+1)$, la composée $u(x)=3x+1$ a pour dérivée $3$, donc $\left(\sin(3x+1)\right)'=3\cos(3x+1)$ : la proposition A est vraie. Pour $e^{x^2}$, la dérivée de $u(x)=x^2$ est $2x$, donc $\left(e^{x^2}\right)'=2x e^{x^2}$ : la proposition B est vraie.

**Étape 2 — Réfuter la proposition C.**
La proposition C oublie le facteur $u'(x)=2x$ : la dérivée de $e^{x^2}$ n'est pas $e^{x^2}$. Elle est fausse.

**Étape 3 — Réfuter la proposition D.**
Pour le produit $x^2e^x$, la formule donne
$$\left(x^2e^x\right)'=2x e^x+x^2e^x=(x^2+2x)e^x,$$
et non $2xe^x$. La proposition D est fausse : elle oublie le terme $u'v$ de la dérivée d'un produit. Les propositions correctes sont A et B.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $\left(\sin(3x+1)\right)'=3\cos(3x+1)$ » et la proposition B : « $\left(e^{x^2}\right)'=2x e^{x^2}$ ».`,
    r`**Étape 1 — Poser $u(x)=x^2+1$.**
On a $u(x)=x^2+1>0$ pour tout réel $x$, donc $f(x)=\sqrt{u(x)}$ est dérivable sur $\mathbb{R}$. De plus $u'(x)=2x$.

**Étape 2 — Appliquer la formule.**
On sait que $\left(\sqrt u\right)'=\dfrac{u'}{2\sqrt u}$. Ainsi
$$f'(x)=\frac{2x}{2\sqrt{x^2+1}}=\frac{x}{\sqrt{x^2+1}}.$$

**Étape 3 — Conclure.**
La proposition A est correcte. Les propositions B et C oublient de simplifier le facteur $2$, et la proposition D oublie le facteur $u'=2x$.

> **Conclusion.** La bonne réponse est la proposition A : « $\dfrac{x}{\sqrt{x^2+1}}$ ».`,
    r`**Étape 1 — Dériver sur $\mathbb{R}^*$.**
La fonction $f(x)=\dfrac1x=x^{-1}$ est dérivable sur $\mathbb{R}^*$, avec
$$f'(x)=-1\times x^{-2}=-\frac1{x^2}.$$

**Étape 2 — Évaluer en $2$.**
On remplace $x$ par $2$ :
$$f'(2)=-\frac1{2^2}=-\frac14=-0{,}25.$$

**Étape 3 — Conclure.**
La dérivée existe bien en $2$, qui est non nul. La valeur obtenue est $-0{,}25$.

> **Conclusion.** La valeur cherchée est $\boxed{-0{,}25}$.`,
    r`**Étape 1 — Simplifier l'expression.**
Pour tout réel $x$, on a $\sqrt{x^2}=\lvert x\rvert$. La fonction $f(x)=\sqrt{x^2}$ est donc la fonction valeur absolue.

**Étape 2 — Étudier le taux d'accroissement en $0$.**
Pour $h>0$, on a $\dfrac{f(h)-f(0)}{h}=\dfrac{\lvert h\rvert}{h}=\dfrac hh=1$. Pour $h<0$, on a $\dfrac{f(h)-f(0)}{h}=\dfrac{\lvert h\rvert}{h}=\dfrac{-h}{h}=-1$.

**Étape 3 — Conclure.**
Les limites à droite et à gauche du taux d'accroissement en $0$ diffèrent : $f$ n'est pas dérivable en $0$. La formule de dérivation de $\sqrt u$ exige $u>0$, or $u(x)=x^2$ s'annule en $0$. L'affirmation est fausse.

> **Conclusion.** L'affirmation est fausse : la réponse est « faux ».`,
    r`**Étape 1 — Utiliser la formule des puissances.**
Pour $x\neq0$, $f(x)=\dfrac1{x^2}=x^{-2}$. La formule $(x^n)'=nx^{n-1}$ donne, pour $n=-2$,
$$f'(x)=-2x^{-3}=-\frac{2}{x^3}.$$

**Étape 2 — Évaluer en $1$.**
On remplace $x$ par $1$ :
$$f'(1)=-2\times1^{-3}=-2.$$

**Étape 3 — Conclure.**
Le domaine de dérivation est $\mathbb{R}^*$ : il faut exclure $x=0$. La valeur en $1$ est bien $-2$.

> **Conclusion.** La valeur cherchée est $\boxed{-2}$.`,
    r`**Étape 1 — Vérifier les propositions A et D.**
Pour $u>0$, la formule $\left(\sqrt u\right)'=\dfrac{u'}{2\sqrt u}$ est correcte : la proposition A est vraie. Pour $n<0$ et $u\neq0$, la formule $\left(u^n\right)'=n u^{n-1}u'$ est correcte : la proposition D est vraie.

**Étape 2 — Réfuter la proposition B.**
La formule $\left(x^{-2}\right)'=-2x^{-3}$ n'est valable que sur $\mathbb{R}^*$, car $x^{-2}$ n'est pas définie en $0$. Elle n'est donc pas vraie pour tout réel $x$ : la proposition B est fausse.

**Étape 3 — Vérifier la proposition C.**
Pour $x\neq0$, $\sqrt{x^2}=\lvert x\rvert$. La fonction valeur absolue est dérivable sur $\mathbb{R}^*$ et sa dérivée vaut $1$ pour $x>0$, $-1$ pour $x<0$. Or $\dfrac{x}{\sqrt{x^2}}=\dfrac{x}{\lvert x\rvert}$ vaut aussi $1$ pour $x>0$ et $-1$ pour $x<0$. La proposition C est vraie. Les affirmations correctes sont A, C et D.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Pour $u>0$, $\left(\sqrt u\right)'=\dfrac{u'}{2\sqrt u}$. », la proposition C : « Pour tout $x\neq0$, $\left(\sqrt{x^2}\right)'=\dfrac{x}{\sqrt{x^2}}$. » et la proposition D : « Pour $u$ dérivable et $n<0$, $\left(u^n\right)'=nu^{n-1}u'$ sur tout intervalle où $u\neq0$. ».`,
    r`**Étape 1 — Étudier $x^4$ et $\dfrac1x$.**
Pour $f(x)=x^4$, $f''(x)=12x^2\ge0$ et $f''$ ne change pas de signe en $0$ : il n'y a pas de point d'inflexion en $0$. Pour $f(x)=\dfrac1x$, $f''(x)=\dfrac2{x^3}$ change de signe en $0$, mais $0$ n'appartient pas au domaine de $f$ : la courbe n'a pas de point en $x=0$, donc pas de point d'inflexion d'abscisse $0$.

**Étape 2 — Étudier $x^3$ et $x^2$.**
Pour $f(x)=x^3$, $f''(x)=6x$ change de signe en $0$, et $f$ est définie en $0$ : la courbe admet un point d'inflexion en $0$. Pour $f(x)=x^2$, $f''(x)=2>0$ ne s'annule pas : pas de point d'inflexion.

**Étape 3 — Conclure.**
La seule fonction qui convient est $f(x)=x^3$, proposition C.

> **Conclusion.** La bonne réponse est la proposition C : « $f(x)=x^3$ ».`,
    r`**Étape 1 — Calculer les deux premières dérivées.**
On a $f(x)=x e^x$. Par la formule du produit,
$$f'(x)=1\times e^x+x e^x=(x+1)e^x.$$
En dérivant une seconde fois,
$$f''(x)=e^x+(x+1)e^x=(x+2)e^x.$$

**Étape 2 — Étudier le signe de $f''$.**
Comme $e^x>0$ pour tout réel $x$, $f''(x)$ a le signe de $x+2$. Ainsi $f''(x)<0$ pour $x<-2$ et $f''(x)>0$ pour $x>-2$.

**Étape 3 — Conclure.**
La dérivée seconde change de signe en $-2$, qui appartient au domaine de $f$ : la courbe admet un point d'inflexion d'abscisse $-2$.

> **Conclusion.** L'abscisse cherchée est $\boxed{-2}$.`,
    r`**Étape 1 — Distinguer condition nécessaire et suffisante.**
L'annulation de $f''$ en $a$ est nécessaire pour un point d'inflexion, mais elle ne suffit pas : il faut que $f''$ change de signe en $a$ et que $a$ appartienne au domaine de $f$.

**Étape 2 — Donner un contre-exemple.**
Prenons $f(x)=x^4$. Alors $f''(x)=12x^2$, donc $f''(0)=0$. Or $12x^2\ge0$ pour tout réel $x$ : $f''$ ne change pas de signe en $0$. La fonction $f$ est convexe sur $\mathbb{R}$ et sa courbe n'admet aucun point d'inflexion.

**Étape 3 — Conclure.**
L'égalité $f''(a)=0$ ne garantit donc pas un point d'inflexion en $a$. L'affirmation est fausse.

> **Conclusion.** L'affirmation est fausse : la réponse est « faux ».`,
    r`**Étape 1 — Calculer $f''$.**
On a $f(x)=x^3-3x^2+2$, donc $f'(x)=3x^2-6x$ et
$$f''(x)=6x-6=6(x-1).$$

**Étape 2 — Étudier le signe de $f''$.**
La dérivée seconde s'annule en $x=1$. Pour $x<1$, $f''(x)<0$ ; pour $x>1$, $f''(x)>0$. Elle change donc de signe en $1$.

**Étape 3 — Conclure.**
Le point d'abscisse $1$ appartient au domaine de $f$ et la concavité change en ce point : la courbe admet un point d'inflexion d'abscisse $1$.

> **Conclusion.** L'abscisse cherchée est $\boxed{1}$.`,
    r`**Étape 1 — Vérifier la proposition A.**
Si $f''(x)>0$ pour tout $x\in I$, alors $f'$ est strictement croissante sur $I$, donc $f$ est strictement convexe sur $I$. La proposition A est vraie.

**Étape 2 — Réfuter la proposition B.**
Une valeur isolée de $f''$ ne suffit pas. Pour $f(x)=x^4$, $f''(0)=0$ mais $f''(x)=12x^2\ge0$ partout : pas de changement de signe, donc pas de point d'inflexion en $0$. La proposition B est fausse.

**Étape 3 — Vérifier C et réfuter D.**
Si $f''$ change de signe en $a$ et si $f$ est définie en $a$, alors la convexité change de sens en $a$ : la courbe admet un point d'inflexion en $a$. La proposition C est vraie. Pour $f(x)=x^4$, $f''(0)=0$ mais il n'y a pas de point d'inflexion en $0$ : la proposition D est fausse. Les affirmations vraies sont A et C.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Si $f''(x)>0$ pour tout $x\in I$, alors $f$ est strictement convexe sur $I$. » et la proposition C : « Si $f''$ change de signe en $a$ et si $f$ est définie en $a$, alors la courbe de $f$ admet un point d'inflexion en $a$. ».`,
    r`**Étape 1 — Vérifier la proposition A.**
La fonction $\ln$ est concave sur $]0,+\infty[$ car $(\ln x)''=-\dfrac1{x^2}<0$. En $a=1$, la tangente a pour équation $y=\ln1+\dfrac11(x-1)=x-1$. Pour une fonction concave, la courbe est en dessous de ses tangentes : $\ln x\le x-1$ pour tout $x>0$. La proposition A est vraie.

**Étape 2 — Réfuter les propositions B et C.**
La proposition B donne le sens inverse : en $x=e$, $\ln e=1$ et $e-1\approx1{,}718$, donc $1\ge1{,}718$ est faux. La proposition C étend l'inégalité $e^x\ge1+x+\dfrac{x^2}{2}$ à tout $\mathbb{R}$ : en $x=-1$, le membre de droite vaut $1-1+\dfrac12=\dfrac12$, tandis que $e^{-1}\approx0{,}37<\dfrac12$. La proposition C est fausse.

**Étape 3 — Réfuter la proposition D.**
La fonction $\sin$ est concave sur $[0,\pi]$, donc $\sin x\le x$ y est vraie. Mais en $x=-\dfrac{\pi}{2}$, on a $\sin x=-1$ et $x\approx-1{,}571$ : l'inégalité $-1\le-1{,}571$ est fausse. La proposition D est fausse. Seule A est correcte.

> **Conclusion.** La bonne réponse est la proposition A : « $\ln x\le x-1$ pour tout $x>0$ ».`,
    r`**Étape 1 — Calculer la dérivée seconde.**
On a $f(x)=x^4-2x^3$, donc
$$f'(x)=4x^3-6x^2, \qquad f''(x)=12x^2-12x=12x(x-1).$$

**Étape 2 — Étudier le signe de $f''$.**
Le trinôme $12x(x-1)$ est positif sur $]-\infty,0[$, négatif sur $]0,1[$ et positif sur $]1,+\infty[$. La dérivée seconde change donc de signe en $0$ et en $1$.

**Étape 3 — Conclure.**
Les deux points d'abscisses $0$ et $1$ appartiennent au domaine de $f$ et correspondent à un changement de concavité : la courbe admet deux points d'inflexion. La proposition C est correcte.

> **Conclusion.** La bonne réponse est la proposition C : « $2$ ».`,
    r`**Étape 1 — Rappeler le domaine de l'inégalité.**
L'inégalité $e^x\ge1+x+\dfrac{x^2}{2}$ a été obtenue pour $x\ge0$, à partir du signe de la dérivée troisième ou de la convexité sur $[0,+\infty[$. Elle n'est pas valable pour $x<0$.

**Étape 2 — Tester $x=-1$.**
Pour $x=-1$, le membre de droite vaut
$$1+(-1)+\frac{(-1)^2}{2}=1-1+\frac12=\frac12.$$
Or $e>2$, donc $e^{-1}<\dfrac12$. L'inégalité $e^{-1}\ge\dfrac12$ est donc fausse.

**Étape 3 — Conclure.**
L'inégalité échoue pour $x=-1$ : elle n'est pas vraie pour tout réel $x$. L'affirmation est fausse.

> **Conclusion.** L'affirmation est fausse : la réponse est « faux ».`,
    r`**Étape 1 — Calculer $f''$ et écrire la condition.**
On a $f(x)=x^3+ax^2+3x$, donc $f'(x)=3x^2+2ax+3$ et
$$f''(x)=6x+2a.$$
Pour qu'il y ait un point d'inflexion d'abscisse $1$, il faut déjà que $f''(1)=0$.

**Étape 2 — Résoudre l'équation.**
On a $f''(1)=6+2a$, donc $6+2a=0$, soit $a=-3$.

**Étape 3 — Vérifier la condition suffisante.**
Pour $a=-3$, $f''(x)=6x-6=6(x-1)$ change bien de signe en $1$ : négative avant, positive après. Le point d'abscisse $1$ est donc bien un point d'inflexion.

> **Conclusion.** La valeur cherchée est $\boxed{-3}$.`,
    r`**Étape 1 — Analyser la proposition A.**
On a $\sqrt{x^2}=\lvert x\rvert$ et non $x$ pour $x<0$. La fonction $f(x)=\lvert x\rvert$ n'est pas dérivable en $0$ : le taux d'accroissement vaut $1$ pour $h>0$ et $-1$ pour $h<0$. La proposition A est fausse.

**Étape 2 — Vérifier la proposition B.**
Sur $[0,\pi]$, la fonction $\sin$ est concave et sa tangente en $0$ a pour équation $y=x$ : la courbe est sous cette tangente, donc $\sin x\le x$. En $x=-\dfrac{\pi}{2}$, on a $\sin x=-1$ et $x\approx-1{,}571$ : l'inégalité $-1\le-1{,}571$ est fausse. La proposition B est vraie.

**Étape 3 — Réfuter C et vérifier D.**
Pour $x=-\dfrac12\in]-1,0[$, $\ln(1+x)=\ln\dfrac12\approx-0{,}693$ tandis que $x-\dfrac{x^2}{2}=-\dfrac12-\dfrac18=-0{,}625$ : l'inégalité $\ln(1+x)\ge x-\dfrac{x^2}{2}$ est fausse. La proposition C est fausse. Pour $f(x)=x^3$, $f''(x)=6x$ s'annule en $0$ en changeant de signe : la courbe admet un point d'inflexion en $0$. La proposition D est vraie. Les affirmations vraies sont B et D.

> **Conclusion.** Les bonnes réponses sont la proposition B : « L'inégalité $\sin x\le x$ est vraie pour tout $x\in[0,\pi]$ et fausse en $x=-\dfrac{\pi}{2}$. » et la proposition D : « La fonction $f(x)=x^3$ vérifie $f''(0)=0$ et sa courbe admet un point d'inflexion en $0$. ».`,
  ],
  "tle-derivation-convexite-methodes-s0": [
    r`**Étape 1 — Identifier la forme composée.**
La fonction s'écrit $f=v\circ u$ avec $u(x)=x^2+1$ et $v(t)=\sqrt t$. On a $u'(x)=2x$ et $v'(t)=\frac{1}{2\sqrt t}$.
**Étape 2 — Appliquer la formule de dérivation.**
$f'(x)=u'(x)\times v'(u(x))=2x\times\frac{1}{2\sqrt{x^2+1}}=\frac{x}{\sqrt{x^2+1}}$.
**Étape 3 — Écarter les autres propositions.**
Les propositions A et D oublient le facteur $2x$ ou divisent par $2$ à tort, la proposition C oublie le facteur $2$ du dénominateur.

> **Conclusion.** La bonne réponse est la proposition B : « $\dfrac{x}{\sqrt{x^2+1}}$ ».`,
    r`**Étape 1 — Identifier la fonction intérieure.**
$f(x)=(2x+1)^3$ est de la forme $u(x)^3$ avec $u(x)=2x+1$, donc $u'(x)=2$.
**Étape 2 — Dériver.**
$(u^3)'=3u^2u'$, d'où $f'(x)=3(2x+1)^2\times2=6(2x+1)^2$.
**Étape 3 — Évaluer en $1$.**
$f'(1)=6(2\times1+1)^2=6\times3^2=6\times9=54$.
**Étape 4 — Vérifier par développement.**
En développant, $(2x+1)^3=8x^3+12x^2+6x+1$, de dérivée $24x^2+24x+6$. En $x=1$, on retrouve $24+24+6=54$, ce qui confirme le résultat.

> **Conclusion.** On obtient $f'(1)=\boxed{54}$.`,
    r`**Étape 1 — Identifier la fonction intérieure.**
$f(x)=\cos(2x)$ est de la forme $\cos(u(x))$ avec $u(x)=2x$, donc $u'(x)=2$.
**Étape 2 — Appliquer la formule de la composée.**
On sait que $(\cos u)'=-u'\sin u$. Ainsi $f'(x)=-2\sin(2x)$.
**Étape 3 — Lire le coefficient.**
En comparant avec $f'(x)=a\sin(2x)$, on obtient $a=-2$. Le signe négatif vient de la dérivée du cosinus.

> **Conclusion.** On obtient $a=\boxed{-2}$, soit la réponse « -2 ».`,
    r`**Étape 1 — Reconnaître la puissance composée.**
$f(x)=(x^2+1)^4$ est de la forme $u(x)^4$ avec $u(x)=x^2+1$, d'où $u'(x)=2x$.
**Étape 2 — Utiliser la formule $(u^n)'=nu^{n-1}u'$.**
$f'(x)=4(x^2+1)^3\times 2x=8x(x^2+1)^3$.
**Étape 3 — Vérifier la forme factorisée.**
Le facteur $(x^2+1)^3$ est toujours strictement positif, et $f'$ s'annule en $x=0$ en changeant de signe : $f$ admet un minimum en $0$, ce qui est cohérent avec $f(x)\ge1$.

> **Conclusion.** On obtient $f'(x)=\boxed{8x(x^2+1)^3}$.`,
    r`**Étape 1 — Reconnaître l'exponentielle composée.**
$f(x)=e^{x^2}$ est de la forme $e^{u(x)}$ avec $u(x)=x^2$, donc $u'(x)=2x$.
**Étape 2 — Appliquer la formule $(e^u)'=u'e^u$.**
$f'(x)=2x\,e^{x^2}$.
**Étape 3 — Écarter les autres propositions.**
La proposition A oublie le facteur $u'=2x$, la proposition B remplace $u'$ par $2$ sans le facteur $x$, et la proposition D donne $u'e^u$ avec $u$ au lieu de $u'$.

> **Conclusion.** La bonne réponse est la proposition C : « $2x\,e^{x^2}$ ».`,
    r`**Étape 1 — Écrire la dérivée de la racine composée.**
$f(x)=\sqrt{3x+1}$ est de la forme $\sqrt{u}$ avec $u(x)=3x+1$ et $u'(x)=3$. Donc $f'(x)=\dfrac{u'}{2\sqrt u}=\dfrac{3}{2\sqrt{3x+1}}$.
**Étape 2 — Évaluer en $x=5$.**
On a $3\times5+1=16$, donc $\sqrt{16}=4$. Ainsi $f'(5)=\dfrac{3}{2\times4}=\dfrac38$.
**Étape 3 — Passer à l'écriture décimale.**
$\dfrac38=0{,}375$. Le résultat est bien positif, ce qui est cohérent avec la croissance de $f$ sur son domaine.

> **Conclusion.** On obtient $f'(5)=\boxed{0.375}$.`,
    r`**Étape 1 — Dériver les cosinus composés.**
$(\cos(3x))'=-3\sin(3x)$ : la proposition A est exacte.
**Étape 2 — Dériver les exponentielles composées.**
$(e^{-x})'=-e^{-x}$ et non $e^{-x}$ : la proposition B est fausse.
**Étape 3 — Dériver les puissances et les racines.**
$((2x+1)^5)'=5(2x+1)^4\times2=10(2x+1)^4$ : la proposition C est exacte. Enfin $(\sqrt{x^2+4})'=\dfrac{2x}{2\sqrt{x^2+4}}=\dfrac{x}{\sqrt{x^2+4}}$, différent de $\dfrac{2x}{\sqrt{x^2+4}}$ : la proposition D est fausse.

> **Conclusion.** La proposition A est vraie, la proposition C est vraie ; la proposition B est fausse et la proposition D est fausse.`,
    r`**Étape 1 — Différencier la puissance.**
$f(x)=(3-2x)^4$ est de la forme $u^4$ avec $u(x)=3-2x$ et $u'(x)=-2$. Donc $f'(x)=4u^3u'=4(3-2x)^3\times(-2)=-8(3-2x)^3$.
**Étape 2 — Évaluer en $x=0$.**
$f'(0)=-8\times(3-0)^3=-8\times27=-216$.
**Étape 3 — Contrôler le signe.**
La fonction $x\mapsto3-2x$ est décroissante, et la puissance quatrième est croissante sur les réels positifs, donc $f$ est décroissante au voisinage de $0$ : une dérivée négative est cohérente.

> **Conclusion.** On obtient $f'(0)=\boxed{-216}$, soit la réponse « -216 ».`,
    r`**Étape 1 — Dériver le cube du trinôme.**
$f(x)=(x^2-3x+1)^3$ est de la forme $u^3$ avec $u(x)=x^2-3x+1$, donc $u'(x)=2x-3$. Ainsi $f'(x)=3u^2u'=3(x^2-3x+1)^2(2x-3)$.
**Étape 2 — Évaluer les facteurs en $x=2$.**
On a $u(2)=4-6+1=-1$, donc $u(2)^2=1$, et $u'(2)=4-3=1$.
**Étape 3 — Conclure.**
$f'(2)=3\times1\times1=3$. Le signe est positif, cohérent avec la croissance locale de $f$ en $2$.

> **Conclusion.** On obtient $f'(2)=\boxed{3}$.`,
    r`**Étape 1 — Reconnaître le cosinus d'une fonction intérieure.**
$f(x)=\cos(x^2)$ est de la forme $\cos(u(x))$ avec $u(x)=x^2$ et $u'(x)=2x$.
**Étape 2 — Appliquer la formule $(\cos u)'=-u'\sin u$.**
$f'(x)=-2x\sin(x^2)$.
**Étape 3 — Vérifier la parité.**
La fonction $f$ est paire, donc sa dérivée est impaire : l'expression $-2x\sin(x^2)$ change bien de signe quand $x$ devient $-x$, ce qui confirme le résultat.

> **Conclusion.** On obtient $f'(x)=\boxed{-2x\,\mathrm{sin}(x^2)}$.`,
    r`**Étape 1 — Écrire l'inverse comme une puissance.**
$f(x)=\dfrac{1}{\sqrt{2x+1}}=(2x+1)^{-1/2}$. Avec $u(x)=2x+1$ et $u'(x)=2$, on a $f'(x)=-\dfrac12 u^{-3/2}\times2=-u^{-3/2}$.
**Étape 2 — Revenir à l'écriture avec racine.**
$u^{3/2}=u\sqrt u=(2x+1)\sqrt{2x+1}$. Donc $f'(x)=-\dfrac{1}{(2x+1)\sqrt{2x+1}}$.
**Étape 3 — Écarter les autres propositions.**
Les propositions A et D se trompent sur le facteur numérique, la proposition C oublie la puissance $3/2$ au dénominateur.

> **Conclusion.** La bonne réponse est la proposition B : « $-\dfrac{1}{(2x+1)\sqrt{2x+1}}$ ».`,
    r`**Étape 1 — Énoncer la formule de dérivation de la racine composée.**
Si $u$ est dérivable et strictement positive sur $I$, alors $\sqrt u$ est dérivable sur $I$ et $(\sqrt u)'=\dfrac{u'}{2\sqrt u}$ : la proposition A est vraie.
**Étape 2 — Appliquer à $f(x)=\sqrt{x^2+1}$.**
Ici $u(x)=x^2+1>0$ et $u'(x)=2x$, donc $f'(x)=\dfrac{2x}{2\sqrt{x^2+1}}=\dfrac{x}{\sqrt{x^2+1}}$ : la proposition B est vraie et la proposition C est fausse.
**Étape 3 — Examiner la dérivabilité en $0$.**
Pour $h>0$, $\dfrac{\sqrt h-\sqrt0}{h}=\dfrac{1}{\sqrt h}$ tend vers $+\infty$ : la fonction racine n'est pas dérivable en $0$, la proposition D est fausse.

> **Conclusion.** La proposition A est vraie, la proposition B est vraie ; la proposition C est fausse et la proposition D est fausse.`,
    r`**Étape 1 — Dériver la puissance négative.**
$f(x)=(3x+2)^{-2}$. Avec $u(x)=3x+2$ et $u'(x)=3$, on a $f'(x)=-2u^{-3}\times3=-6u^{-3}$.
**Étape 2 — Revenir à un quotient.**
$u^{-3}=\dfrac{1}{(3x+2)^3}$, donc $f'(x)=\dfrac{-6}{(3x+2)^3}=-\dfrac{6}{(3x+2)^3}$.
**Étape 3 — Contrôler.**
Sur chaque intervalle du domaine, $f$ est de la forme « inverse d'un carré positif » : sa dérivée est du signe opposé à celui de $(3x+2)^3$, ce que traduit bien le résultat.

> **Conclusion.** On obtient $f'(x)=\boxed{-6/(3x+2)^3}$.`,
    r`**Étape 1 — Dériver la puissance quatrième.**
$f(x)=(x^3-3x)^4$ est de la forme $u^4$ avec $u(x)=x^3-3x$, donc $u'(x)=3x^2-3$. Ainsi $f'(x)=4u^3u'=4(x^3-3x)^3(3x^2-3)$.
**Étape 2 — Évaluer en $x=2$.**
$u(2)=8-6=2$, donc $u(2)^3=8$, et $u'(2)=12-3=9$.
**Étape 3 — Conclure.**
$f'(2)=4\times8\times9=32\times9=288$.
**Étape 4 — Contrôler le signe localement.**
En $x=2$, on a $u(2)=2>0$ et $u'(2)=9>0$. Comme $u(x)=x^3-3x$ est strictement croissante au voisinage de $2$ et positive en $2$, la fonction $x\mapsto u(x)^4$ y est strictement croissante : une dérivée positive est cohérente.

> **Conclusion.** On obtient $f'(2)=\boxed{288}$.`,
    r`**Étape 1 — Poser $u$ et calculer $u'$.**
Soit $u(x)=\dfrac{x+1}{x-1}$. Alors $u'(x)=\dfrac{(x-1)-(x+1)}{(x-1)^2}=\dfrac{-2}{(x-1)^2}$.
**Étape 2 — Dériver le carré.**
$f(x)=u(x)^2$, donc $f'(x)=2u(x)u'(x)=2\times\dfrac{x+1}{x-1}\times\dfrac{-2}{(x-1)^2}=\dfrac{-4(x+1)}{(x-1)^3}$.
**Étape 3 — Écarter les autres propositions.**
Les propositions B et D oublient un facteur $2$ ou un signe, la proposition C a un signe positif erroné : sur $]1;+\infty[$, $f$ est décroissante, donc $f'<0$.

> **Conclusion.** La bonne réponse est la proposition A : « $\dfrac{-4(x+1)}{(x-1)^3}$ ».`,
    r`**Étape 1 — Identifier la racine composée.**
$f(x)=\sqrt{x^2+x+1}$ est de la forme $\sqrt u$ avec $u(x)=x^2+x+1$. Le discriminant de $u$ vaut $1-4=-3<0$, donc $u(x)>0$ pour tout réel $x$ : $f$ est dérivable sur $\mathbb{R}$.
**Étape 2 — Appliquer la formule.**
$u'(x)=2x+1$, donc $f'(x)=\dfrac{u'(x)}{2\sqrt{u(x)}}=\dfrac{2x+1}{2\sqrt{x^2+x+1}}$.
**Étape 3 — Vérifier.**
$f'$ s'annule en $x=-\dfrac12$, où $u$ atteint son minimum : c'est cohérent avec le sens de variation de $f$.

> **Conclusion.** On obtient $f'(x)=\boxed{(2x+1)/(2\sqrt{x^2+x+1})}$.`,
    r`**Étape 1 — Dériver la puissance cinquième.**
$f(x)=(x^2+3x+1)^5$ est de la forme $u^5$ avec $u(x)=x^2+3x+1$ et $u'(x)=2x+3$. Donc $f'(x)=5u(x)^4u'(x)=5(x^2+3x+1)^4(2x+3)$.
**Étape 2 — Évaluer les facteurs en $x=1$.**
$u(1)=1+3+1=5$, donc $u(1)^4=5^4=625$, et $u'(1)=2+3=5$.
**Étape 3 — Calculer le produit.**
$f'(1)=5\times625\times5=25\times625=15\,625$.
**Étape 4 — Vérifier l'ordre de grandeur.**
On a $u(1)=5$ et $u'(1)=5$, donc $f'(1)=5\times u(1)^4\times u'(1)$. Le résultat est bien positif et très grand, cohérent avec la croissance rapide de la puissance cinquième d'une fonction croissante en $x=1$.

> **Conclusion.** On obtient $f'(1)=\boxed{15625}$.`,
    r`**Étape 1 — Déterminer le domaine de définition.**
$f(x)=\sqrt{x^2-3x+2}$ est définie lorsque $x^2-3x+2\ge0$. Or $x^2-3x+2=(x-1)(x-2)$, donc $f$ est définie sur $]-\infty\,;\,1]\cup[2\,;\,+\infty[$.
**Étape 2 — Appliquer la formule de dérivation.**
Sur l'intérieur du domaine de définition, où $u(x)=x^2-3x+2>0$, on a $f'(x)=\dfrac{2x-3}{2\sqrt{x^2-3x+2}}$.
**Étape 3 — Exclure les bornes.**
En $x=1$ et $x=2$, la fonction $f$ s'annule et le taux d'accroissement tend vers l'infini : $f$ n'est pas dérivable en ces points. Le domaine de dérivabilité est donc $]-\infty\,;\,1[\cup]2\,;\,+\infty[$.

> **Conclusion.** La bonne réponse est la proposition B : « $]-\infty\,;\,1[\cup]2\,;\,+\infty[$ ».`,
    r`**Étape 1 — Simplifier la fonction intérieure.**
Pour $x\ne0$, $\dfrac{x^2+1}{x}=x+\dfrac1x$. Posons $u(x)=x+\dfrac1x$, alors $u'(x)=1-\dfrac{1}{x^2}$.
**Étape 2 — Dériver le cube.**
$f(x)=u(x)^3$, donc $f'(x)=3u(x)^2u'(x)$. En $x=2$, on a $u(2)=2+\dfrac12=\dfrac52$ et $u'(2)=1-\dfrac14=\dfrac34$.
**Étape 3 — Calculer.**
$f'(2)=3\times\left(\dfrac52\right)^2\times\dfrac34=3\times\dfrac{25}{4}\times\dfrac34=\dfrac{225}{16}=14{,}0625$.

> **Conclusion.** On obtient $f'(2)=\boxed{14.0625}$.`,
    r`**Étape 1 — Appliquer la dérivée d'un produit.**
$f(x)=e^x\cos(2x)$. Avec $u(x)=e^x$ et $v(x)=\cos(2x)$, on a $u'(x)=e^x$ et $v'(x)=-2\sin(2x)$.
**Étape 2 — Assembler.**
$f'(x)=u'v+uv'=e^x\cos(2x)+e^x(-2\sin(2x))=e^x(\cos(2x)-2\sin(2x))$.
**Étape 3 — Écarter les autres propositions.**
La proposition B garde un signe plus devant le sinus, la proposition C oublie la dérivée de $e^x$, la proposition D oublie le facteur $2$ dans la dérivée de $\cos(2x)$.

> **Conclusion.** La bonne réponse est la proposition A : « $e^x(\cos(2x)-2\sin(2x))$ ».`,
  ],
  "tle-derivation-convexite-p11-s0": [
    r`**Étape 1 — Poser le changement de variable.**
Posons $x=f^{-1}(y)$, de sorte que $y=f(x)$. Pour $y'\neq y$, posons $x'=f^{-1}(y')$. Alors $\dfrac{f^{-1}(y')-f^{-1}(y)}{y'-y}=\dfrac{x'-x}{f(x')-f(x)}=\dfrac{1}{\dfrac{f(x')-f(x)}{x'-x}}$.

**Étape 2 — Passer à la limite.**
Quand $y'\to y$, la continuité de $f^{-1}$ donne $x'\to x$. Le quotient différentiel de $f$ tend vers $f'(x)$, qui est non nul par hypothèse. Ainsi $\lim_{y'\to y}\dfrac{f^{-1}(y')-f^{-1}(y)}{y'-y}=\dfrac{1}{f'(x)}$.

**Étape 3 — Conclure.**
On obtient $(f^{-1})'(y)=\dfrac{1}{f'\big(f^{-1}(y)\big)}$. La bonne réponse est la proposition B.

> **Conclusion.** La bonne réponse est la proposition B : « $\dfrac{1}{f'\big(f^{-1}(y)\big)}$ ».`,
    r`**Étape 1 — Identifier la fonction réciproque.**
La fonction $f(x)=x^2$ est dérivable et strictement croissante sur $]0\,;\,+\infty[$, avec $f'(x)=2x\neq0$. Sa réciproque est $f^{-1}(y)=\sqrt{y}$.

**Étape 2 — Appliquer la formule.**
Pour $y>0$, on a $f^{-1}(y)=\sqrt{y}$ et $f'(\sqrt{y})=2\sqrt{y}$. Donc $(f^{-1})'(y)=\dfrac{1}{2\sqrt{y}}$. En $y=4$, on obtient $\dfrac{1}{2\sqrt4}=\dfrac{1}{4}=0{,}25$.

**Étape 3 — Conclure.**
La dérivée de la racine carrée en $4$ vaut bien $0{,}25$. On peut aussi vérifier que $f^{-1}(4)=2$ et $f'(2)=4$.

> **Conclusion.** La valeur demandée est $\boxed{0{,}25}$.`,
    r`**Étape 1 — Vérifier les hypothèses.**
Pour $f(x)=x^3$, on a $f'(x)=3x^2$, qui s'annule en $0$. La condition $f'(x)\neq0$ n'est pas satisfaite en $0$ : le théorème de dérivabilité de la réciproque ne s'applique pas en $y=f(0)=0$.

**Étape 2 — Calculer directement le taux d'accroissement.**
La réciproque est $f^{-1}(y)=\sqrt[3]{y}$. En $0$, pour $h\neq0$, $\dfrac{f^{-1}(h)-f^{-1}(0)}{h}=\dfrac{\sqrt[3]{h}}{h}=\dfrac{1}{|h|^{2/3}}$. Cette quantité tend vers $+\infty$ quand $h\to0$.

**Étape 3 — Conclure.**
La limite du taux d'accroissement n'est pas finie : la fonction racine cubique n'est pas dérivable en $0$. Sa courbe admet en $0$ une tangente verticale. La réponse est négative.

> **Conclusion.** La réponse est « non » : $(f^{-1})'(0)$ n'existe pas, car $\dfrac{\sqrt[3]{h}}{h}=\dfrac{1}{|h|^{2/3}}\to+\infty$ quand $h\to0$.`,
    r`**Étape 1 — Vérifier les trois premières dérivées.**
Pour $x>0$, la dérivée de $\ln x$ est $\dfrac{1}{x}$ : A est vraie. La fonction racine carrée est la réciproque de $x\mapsto x^2$ sur $]0\,;\,+\infty[$, donc $(\sqrt{x})'=\dfrac{1}{2\sqrt{x}}$ : B est vraie. Enfin, $x^r=e^{r\ln x}$ se dérive en $\dfrac{r}{x}e^{r\ln x}=r\,x^{r-1}$ : C est vraie.

**Étape 2 — Réfuter la quatrième égalité.**
La dérivée de $e^x$ est $e^x$, et non $x\,e^{x-1}$. Cette dernière expression ressemble à la dérivation d'une puissance, ce qui ne s'applique pas à l'exponentielle. D est fausse.

**Étape 3 — Conclure.**
Les égalités correctes sont A, B et C.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $(\ln x)'=\dfrac{1}{x}$ », la proposition B : « $(\sqrt{x})'=\dfrac{1}{2\sqrt{x}}$ » et la proposition C : « $(x^r)'=r\,x^{r-1}$ pour tout réel $r$ ».`,
    r`**Étape 1 — Revenir à l'exponentielle.**
Pour $x>0$, par définition, $x^{\sqrt2}=e^{\sqrt2\ln x}$. La fonction $x\mapsto x^{\sqrt2}$ est donc dérivable sur $]0\,;\,+\infty[$.

**Étape 2 — Dériver la composée.**
On applique la formule $(e^u)'=u'e^u$ avec $u(x)=\sqrt2\ln x$. Alors $u'(x)=\dfrac{\sqrt2}{x}$ et $(x^{\sqrt2})'=\dfrac{\sqrt2}{x}e^{\sqrt2\ln x}=\sqrt2\,x^{-1}x^{\sqrt2}=\sqrt2\,x^{\sqrt2-1}$.

**Étape 3 — Éliminer les autres propositions.**
L'exposant diminue de $1$ et le coefficient $\sqrt2$ apparaît. La bonne réponse est la proposition C.

> **Conclusion.** La bonne réponse est la proposition C : « $\sqrt2\,x^{\sqrt2-1}$ ».`,
    r`**Étape 1 — Reconnaître la réciproque.**
La fonction $f(x)=e^x$ est dérivable sur $\mathbb{R}$, strictement croissante, et $f'(x)=e^x\neq0$. Sa réciproque est $f^{-1}(y)=\ln y$, dérivable sur $]0\,;\,+\infty[$.

**Étape 2 — Appliquer la formule.**
Pour $y>0$, on a $(f^{-1})'(y)=\dfrac{1}{f'(f^{-1}(y))}=\dfrac{1}{e^{\ln y}}=\dfrac{1}{y}$. En $y=e$, cela donne $(\ln)'(e)=\dfrac{1}{e}$.

**Étape 3 — Éliminer les autres propositions.**
La valeur n'est ni $0$, ni $1$, ni $e$. La bonne réponse est la proposition D.

> **Conclusion.** La bonne réponse est la proposition D : « $\dfrac{1}{e}$ ».`,
    r`**Étape 1 — Vérifier la stricte monotonie.**
Pour $f(x)=x^3+x$, on a $f'(x)=3x^2+1>0$ pour tout réel $x$. La fonction $f$ est donc strictement croissante et dérivable sur $\mathbb{R}$, avec une dérivée jamais nulle. Elle réalise une bijection de $\mathbb{R}$ sur $\mathbb{R}$.

**Étape 2 — Repérer l'antécédent de 2.**
On remarque que $f(1)=1^3+1=2$. Ainsi $f^{-1}(2)=1$. On calcule $f'(1)=3\times1^2+1=4$.

**Étape 3 — Appliquer la formule.**
On obtient $(f^{-1})'(2)=\dfrac{1}{f'(1)}=\dfrac{1}{4}$. La condition $f'\neq0$ est bien vérifiée.

> **Conclusion.** La valeur demandée est $(f^{-1})'(2)=\boxed{0{,}25}$.`,
    r`**Étape 1 — Rappeler la formule.**
Pour $f(x)=x^2$ sur $]0\,;\,+\infty[$, la réciproque est $f^{-1}(y)=\sqrt{y}$. La formule donne $(f^{-1})'(y)=\dfrac{1}{f'(f^{-1}(y))}$ pour $y>0$.

**Étape 2 — Remplacer.**
On a $f'(x)=2x$, donc $f'(\sqrt{y})=2\sqrt{y}$. Ainsi $(f^{-1})'(y)=\dfrac{1}{2\sqrt{y}}$. Cette expression est bien définie pour tout $y>0$ et correspond à la dérivée usuelle de la racine carrée.

**Étape 3 — Conclure.**
Les hypothèses sont vérifiées sur $]0\,;\,+\infty[$ : $f$ y est dérivable, strictement croissante et $f'(x)=2x\neq0$. La réponse est affirmative.

> **Conclusion.** La réponse est « oui » : pour $y>0$, $(f^{-1})'(y)=\dfrac{1}{2\sqrt{y}}$.`,
    r`**Étape 1 — Vérifier les trois premières conditions.**
Le théorème de dérivation de la réciproque demande que $f$ soit dérivable sur $I$, strictement monotone sur $I$, et que $f'(x)\neq0$ pour tout $x\in I$. Les propositions A, B et C font partie des hypothèses.

**Étape 2 — Réfuter la quatrième condition.**
Aucune condition sur $f''$ n'est nécessaire : le résultat ne fait intervenir que $f'$ et $f^{-1}$. Par exemple, $f(x)=x^3$ sur $\mathbb{R}$ a une dérivée seconde qui s'annule en $0$ sans que cela intervienne dans l'énoncé général. La proposition D n'est pas une hypothèse du théorème.

**Étape 3 — Conclure.**
Les conditions nécessaires sont A, B et C.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $f$ est dérivable sur $I$ », la proposition B : « $f$ est strictement monotone sur $I$ » et la proposition C : « $f'(x)\neq0$ pour tout $x$ de $I$ ».`,
    r`**Étape 1 — Vérifier les hypothèses sur l'intervalle.**
Pour $f(x)=x^2+2x$, on a $f'(x)=2x+2=2(x+1)$. Sur $]-1\,;\,+\infty[$, on a $x+1>0$, donc $f'(x)>0$ : $f$ est strictement croissante et sa dérivée ne s'annule pas.

**Étape 2 — Trouver l'antécédent de 0.**
On résout $f(x)=0$ : $x^2+2x=x(x+2)=0$, donc $x=0$ ou $x=-2$. Seul $0$ appartient à $]-1\,;\,+\infty[$. Ainsi $f^{-1}(0)=0$.

**Étape 3 — Appliquer la formule.**
On calcule $f'(0)=2\times0+2=2$. Donc $(f^{-1})'(0)=\dfrac{1}{f'(0)}=\dfrac{1}{2}=0{,}5$.

> **Conclusion.** La valeur demandée est $(f^{-1})'(0)=\boxed{0{,}5}$.`,
    r`**Étape 1 — Utiliser l'exponentielle comme réciproque.**
La fonction $f(x)=e^x$ est dérivable et strictement croissante sur $\mathbb{R}$, avec $f'(x)=e^x\neq0$. Sa réciproque est $\ln$, dérivable sur $]0\,;\,+\infty[$.

**Étape 2 — Appliquer la formule en 5.**
Pour $y=5>0$, on a $f^{-1}(5)=\ln 5$, donc $(\ln)'(5)=\dfrac{1}{f'(\ln 5)}=\dfrac{1}{e^{\ln 5}}=\dfrac{1}{5}$.

**Étape 3 — Éliminer les autres propositions.**
La valeur n'est ni $5$, ni $e^5$, ni $\ln 5$. La bonne réponse est la proposition A. On peut aussi retenir directement que $(\ln y)'=\dfrac{1}{y}$ pour $y>0$.

> **Conclusion.** La bonne réponse est la proposition A : « $\dfrac{1}{5}$ ».`,
    r`**Étape 1 — Vérifier les hypothèses.**
Pour $f(x)=x^3+2x$, on a $f'(x)=3x^2+2>0$ pour tout réel $x$. La fonction $f$ est donc dérivable et strictement croissante sur $\mathbb{R}$. Sa dérivée ne s'annule jamais : $f$ réalise une bijection de $\mathbb{R}$ sur $\mathbb{R}$.

**Étape 2 — Trouver l'antécédent de 3.**
On remarque que $f(1)=1^3+2\times1=3$. Ainsi $f^{-1}(3)=1$. La dérivée en $1$ vaut $f'(1)=3\times1^2+2=5$.

**Étape 3 — Appliquer la formule.**
On obtient $(f^{-1})'(3)=\dfrac{1}{f'(1)}=\dfrac{1}{5}=0{,}2$.

> **Conclusion.** La valeur demandée est $(f^{-1})'(3)=\boxed{0{,}2}$.`,
    r`**Étape 1 — Vérifier les hypothèses.**
Sur $]0\,;\,+\infty[$, la fonction $f(x)=x+\ln x$ est dérivable et $f'(x)=1+\dfrac{1}{x}>0$. Elle est donc strictement croissante et sa dérivée ne s'annule pas. De plus, $f(1)=1+\ln1=1$.

**Étape 2 — Calculer la dérivée en 1.**
On a $f'(1)=1+\dfrac{1}{1}=2$. L'antécédent de $1$ par $f$ est $1$, donc $f^{-1}(1)=1$.

**Étape 3 — Appliquer la formule.**
On obtient $(f^{-1})'(1)=\dfrac{1}{f'(1)}=\dfrac{1}{2}$. L'égalité proposée est donc correcte.

> **Conclusion.** La réponse est « oui » : $(f^{-1})'(1)=\dfrac{1}{f'(1)}=\dfrac{1}{2}$.`,
    r`**Étape 1 — Vérifier A et B.**
Pour $f(x)=e^x$, la réciproque est $\ln$ et $(\ln)'(y)=\dfrac{1}{e^{\ln y}}=\dfrac{1}{y}$ pour $y>0$ : A est vraie. La fonction racine carrée est la réciproque de $x\mapsto x^2$ sur $]0\,;\,+\infty[$, donc sa dérivée vaut $\dfrac{1}{2\sqrt{y}}$ pour $y>0$ : B est vraie.

**Étape 2 — Vérifier C.**
Pour $x>0$ et $r\in\mathbb{R}$, on a $x^r=e^{r\ln x}$. En dérivant, on obtient $\dfrac{r}{x}e^{r\ln x}=r\,x^{r-1}$. C est vraie.

**Étape 3 — Réfuter D.**
Le théorème de dérivation de la réciproque exige notamment $f'\neq0$. Par exemple, la réciproque de $x\mapsto x^3$ n'est pas dérivable en $0$, car la dérivée de $x\mapsto x^3$ s'y annule. D est fausse. Les bonnes réponses sont A, B et C.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Si $f(x)=e^x$, alors $(\ln)'(y)=\dfrac{1}{y}$ pour $y>0$. », la proposition B : « La dérivée de $y\mapsto\sqrt{y}$ vaut $\dfrac{1}{2\sqrt{y}}$ pour $y>0$. » et la proposition C : « Pour tout réel $r$ et tout $x>0$, la dérivée de $x^r$ est $r\,x^{r-1}$. ».`,
    r`**Étape 1 — Vérifier l'antécédent de 8.**
La fonction $f(x)=x^3$ est dérivable et strictement croissante sur $\mathbb{R}$. Comme $f(2)=2^3=8$, on a $f^{-1}(8)=2$. La dérivée de $f$ vaut $f'(x)=3x^2$, donc $f'(2)=3\times2^2=12$.

**Étape 2 — Appliquer la formule.**
La dérivée de $f$ ne s'annule pas en $2$, donc $f^{-1}$ est dérivable en $8$ et $(f^{-1})'(8)=\dfrac{1}{f'(2)}=\dfrac{1}{12}$.

**Étape 3 — Conclure.**
L'égalité proposée est exacte. On peut aussi vérifier directement que la dérivée de $\sqrt[3]{y}$ vaut $\dfrac{1}{3y^{2/3}}$, ce qui donne bien $\dfrac{1}{12}$ en $y=8$.

> **Conclusion.** La réponse est « oui » : $(f^{-1})'(8)=\dfrac{1}{f'(2)}=\dfrac{1}{12}$.`,
    r`**Étape 1 — Vérifier les hypothèses.**
Pour $f(x)=x^5+x$, on a $f'(x)=5x^4+1>0$ pour tout réel $x$. La fonction $f$ est dérivable et strictement croissante sur $\mathbb{R}$, avec une dérivée jamais nulle : elle est bijective de $\mathbb{R}$ sur $\mathbb{R}$.

**Étape 2 — Repérer l'antécédent de 2.**
On a $f(1)=1^5+1=2$, donc $f^{-1}(2)=1$. La dérivée en $1$ vaut $f'(1)=5\times1^4+1=6$.

**Étape 3 — Appliquer la formule.**
Ainsi $(f^{-1})'(2)=\dfrac{1}{f'(1)}=\dfrac{1}{6}$. La bonne réponse est la proposition B.

> **Conclusion.** La bonne réponse est la proposition B : « $\dfrac{1}{6}$ ».`,
    r`**Étape 1 — Vérifier les hypothèses.**
Sur $]0\,;\,+\infty[$, la fonction $f(x)=x+\sqrt{x}$ est dérivable et $f'(x)=1+\dfrac{1}{2\sqrt{x}}>0$. Elle est donc strictement croissante et sa dérivée ne s'annule pas. On remarque que $f(4)=4+\sqrt4=4+2=6$.

**Étape 2 — Calculer la dérivée en 4.**
On a $f'(4)=1+\dfrac{1}{2\sqrt4}=1+\dfrac{1}{4}=\dfrac{5}{4}$.

**Étape 3 — Appliquer la formule.**
Comme $f^{-1}(6)=4$, on obtient $(f^{-1})'(6)=\dfrac{1}{f'(4)}=\dfrac{1}{5/4}=\dfrac{4}{5}=0{,}8$.

> **Conclusion.** La valeur demandée est $(f^{-1})'(6)=\boxed{0{,}8}$.`,
    r`**Étape 1 — Vérifier les hypothèses.**
Pour $f(x)=x^3+x$, on a $f'(x)=3x^2+1>0$ sur $\mathbb{R}$. La fonction $f$ est donc dérivable, strictement croissante et bijective de $\mathbb{R}$ sur $\mathbb{R}$, avec $f'\neq0$ partout.

**Étape 2 — Trouver l'antécédent de 0.**
On a $f(0)=0^3+0=0$, donc $f^{-1}(0)=0$. La dérivée en $0$ vaut $f'(0)=3\times0^2+1=1$.

**Étape 3 — Appliquer la formule.**
On obtient $(f^{-1})'(0)=\dfrac{1}{f'(0)}=\dfrac{1}{1}=1$. L'égalité proposée est bien vérifiée.

> **Conclusion.** La réponse est « oui » : $(f^{-1})'(0)=\dfrac{1}{f'(0)}=1$.`,
    r`**Étape 1 — Vérifier A, B et D.**
Pour $f(x)=e^x$, on a $(\ln)'(y)=\dfrac{1}{f'(\ln y)}=\dfrac{1}{e^{\ln y}}=\dfrac{1}{y}$ : A est vraie. Le théorème de dérivation de la réciproque donne exactement l'énoncé B sous ses hypothèses : B est vraie. Pour $f(x)=x^2$ sur $]0\,;\,+\infty[$, $f^{-1}(4)=2$ et $f'(2)=4$, donc $(f^{-1})'(4)=\dfrac{1}{4}$ : D est vraie.

**Étape 2 — Réfuter C.**
Pour $f(x)=x^3$, on a $f'(x)=3x^2$ et $f'(0)=0$. La formule ne s'applique pas en $y=0$ : la réciproque $y\mapsto\sqrt[3]{y}$ n'est pas dérivable en $0$, son taux d'accroissement tend vers $+\infty$. L'égalité $(f^{-1})'(0)=\dfrac{1}{3}$ est fausse. C est fausse.

**Étape 3 — Conclure.**
Les affirmations vraies sont A, B et D.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Si $f(x)=e^x$, alors $(\ln)'(y)=\dfrac{1}{e^{\ln y}}=\dfrac{1}{y}$ pour $y>0$. », la proposition B : « Si $f$ est dérivable et strictement monotone sur $I$ avec $f'(x)\neq0$, alors $f^{-1}$ est dérivable sur $f(I)$. » et la proposition D : « Si $f(x)=x^2$ sur $]0\,;\,+\infty[$, alors $(f^{-1})'(4)=\dfrac{1}{4}$. ».`,
    r`**Étape 1 — Vérifier A et C.**
Pour $x>0$ et $r\in\mathbb{R}$, on a $(x^r)'=(e^{r\ln x})'=\dfrac{r}{x}e^{r\ln x}=r\,x^{r-1}$. A est vraie. Pour $f(x)=x^3+x$, on a $f(1)=2$ et $f'(1)=3\times1^2+1=4$. La dérivée ne s'annule jamais, donc $f$ est une bijection dérivable de $\mathbb{R}$ sur $\mathbb{R}$ et $(f^{-1})'(2)=\dfrac{1}{f'(1)}=\dfrac{1}{4}$. C est vraie.

**Étape 2 — Réfuter B.**
La dérivée de $x^{\sqrt2}$ s'obtient avec la formule des puissances réelles : $(x^{\sqrt2})'=\sqrt2\,x^{\sqrt2-1}$, et non $\sqrt2\,x^{\sqrt2}$. L'exposant doit diminuer de $1$. B est fausse.

**Étape 3 — Réfuter D.**
La fonction racine carrée n'est pas dérivable en $0$ : son taux d'accroissement en $0$ vaut $\dfrac{\sqrt{h}}{h}=\dfrac{1}{\sqrt{h}}$, qui tend vers $+\infty$ quand $h\to0^+$. Dire que sa dérivée vaut $+\infty$ ne signifie pas qu'elle est dérivable. D est fausse. Les bonnes réponses sont A et C.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Pour tout réel $r$ et tout $x>0$, $(x^r)'=r\,x^{r-1}$. » et la proposition C : « Si $f(x)=x^3+x$, alors $f^{-1}$ est dérivable en $2$ et $(f^{-1})'(2)=\dfrac{1}{4}$. ».`,
  ],
  "tle-derivation-convexite-p11-s1": [
    r`**Étape 1 — Vérifier au rang 1.**
Pour $n=1$, la formule donne $\binom10 u^{(0)}v^{(1)}+\binom11 u^{(1)}v^{(0)}=uv'+u'v=(uv)'$. Elle est donc vraie au rang $1$.

**Étape 2 — Démontrer par récurrence.**
En dérivant la formule au rang $n$, on fait apparaître deux sommes ; en décalant l'indice dans la première et en utilisant la relation de Pascal $\binom{n}{k-1}+\binom{n}{k}=\binom{n+1}{k}$, on obtient la formule au rang $n+1$.

**Étape 3 — Conclure.**
La formule de Leibniz est $(uv)^{(n)}=\displaystyle\sum_{k=0}^{n}\binom{n}{k}u^{(k)}v^{(n-k)}$. La bonne réponse est la proposition B.

> **Conclusion.** La bonne réponse est la proposition B : « $\displaystyle\sum_{k=0}^{n}\binom{n}{k}u^{(k)}v^{(n-k)}$ ».`,
    r`**Étape 1 — Dériver successivement.**
Pour $f(x)=e^{2x}$, la règle de composition donne $f'(x)=2e^{2x}$. En dérivant à nouveau, $f''(x)=4e^{2x}$, puis $f'''(x)=8e^{2x}$.

**Étape 2 — Évaluer en zéro.**
On remplace $x$ par $0$ : $f'''(0)=8e^{0}=8\times1=8$.

**Étape 3 — Conclure.**
La valeur de la dérivée troisième en $0$ est $8$. De façon générale, $(e^{2x})^{(n)}=2^ne^{2x}$, ce qui redonne $2^3=8$.

> **Conclusion.** La valeur demandée est $\boxed{8}$.`,
    r`**Étape 1 — Calculer les premières dérivées.**
Pour $f(x)=x^4$, on a $f'(x)=4x^3$, $f''(x)=12x^2$, $f'''(x)=24x$, puis $f^{(4)}(x)=24$.

**Étape 2 — Dériver une fois de plus.**
La dérivée de la fonction constante $24$ est nulle. Ainsi $f^{(5)}(x)=0$ pour tout réel $x$. Toute dérivée d'ordre supérieur à $4$ est également nulle.

**Étape 3 — Conclure.**
La dérivée cinquième de $x^4$ est bien nulle sur $\mathbb{R}$. La réponse est affirmative.

> **Conclusion.** La réponse est « oui » : $f^{(5)}(x)=0$ pour tout $x\in\mathbb{R}$.`,
    r`**Étape 1 — Vérifier A, B et C.**
La fonction $e^x$ est égale à toutes ses dérivées : A est vraie. En dérivant $n$ fois le monôme $x^n$, on obtient successivement $nx^{n-1}$, ..., $n!$, constante : B est vraie. La dérivée de $\ln x$ est $\dfrac1x$ sur $]0\,;\,+\infty[$ : C est vraie.

**Étape 2 — Réfuter D.**
On a $(\sin x)'=\cos x$, puis $(\sin x)''=-\sin x$. La dérivée seconde du sinus est donc $-\sin x$ et non $\sin x$. D est fausse.

**Étape 3 — Conclure.**
Les égalités vraies sont A, B et C.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $(e^x)^{(n)}=e^x$ pour tout $n\geq0$ », la proposition B : « $(x^n)^{(n)}=n!$ pour tout $n\geq1$ » et la proposition C : « $(\ln x)'=\dfrac{1}{x}$ pour $x>0$ ».`,
    r`**Étape 1 — Dériver une première fois.**
Pour $f(x)=x^2e^x$, la règle du produit donne $f'(x)=2xe^x+x^2e^x=e^x(x^2+2x)$.

**Étape 2 — Dériver une seconde fois.**
En dérivant $e^x(x^2+2x)$, on obtient $f''(x)=e^x(x^2+2x)+e^x(2x+2)=e^x(x^2+4x+2)$.

**Étape 3 — Évaluer en zéro.**
On remplace $x$ par $0$ : $f''(0)=e^0(0+0+2)=2$. La bonne réponse est la proposition C.

> **Conclusion.** La bonne réponse est la proposition C : « $2$ ».`,
    r`**Étape 1 — Dériver le logarithme.**
Sur $]0\,;\,+\infty[$, on a $f'(x)=\dfrac{1}{x}=x^{-1}$. La fonction $f$ est donc dérivable deux fois sur cet intervalle.

**Étape 2 — Dériver une seconde fois.**
En utilisant $(x^a)'=ax^{a-1}$ avec $a=-1$, on obtient $f''(x)=-1\times x^{-2}=-\dfrac{1}{x^2}$.

**Étape 3 — Éliminer les autres propositions.**
La dérivée seconde est négative sur $]0\,;\,+\infty[$ : elle n'est ni $\dfrac1x$, ni $-\dfrac1x$, ni $\dfrac1{x^2}$. La bonne réponse est la proposition D.

> **Conclusion.** La bonne réponse est la proposition D : « $-\dfrac{1}{x^2}$ ».`,
    r`**Étape 1 — Calculer les dérivées successives.**
Pour $f(x)=xe^x$, on a $f'(x)=e^x+xe^x=e^x(x+1)$. En dérivant encore, $f''(x)=e^x(x+1)+e^x=e^x(x+2)$, puis $f'''(x)=e^x(x+2)+e^x=e^x(x+3)$.

**Étape 2 — Évaluer en zéro.**
On obtient $f'''(0)=e^0(0+3)=3$. Plus généralement, $f^{(n)}(x)=(x+n)e^x$.

**Étape 3 — Conclure.**
La valeur de la dérivée troisième en $0$ est donc $3$.

> **Conclusion.** La valeur demandée est $\boxed{3}$.`,
    r`**Étape 1 — Dériver le cosinus.**
On sait que $(\cos x)'=-\sin x$. En dérivant une deuxième fois, $(\cos x)''=-(\sin x)'=-\cos x$.

**Étape 2 — Continuer jusqu'à l'ordre 4.**
La dérivée troisième vaut $-(-\sin x)=\sin x$, puis la dérivée quatrième vaut $\cos x$. On retrouve la fonction de départ : le cycle des dérivées du cosinus est de période $4$.

**Étape 3 — Conclure.**
On a bien $f^{(4)}(x)=\cos x$ pour tout réel $x$. La réponse est affirmative.

> **Conclusion.** La réponse est « oui » : $(\cos x)'=-\sin x$, $(\cos x)''=-\cos x$, $(\cos x)'''=\sin x$ et $(\cos x)^{(4)}=\cos x$.`,
    r`**Étape 1 — Vérifier A, B et C.**
Avec $u=x$ et $v=e^x$, seuls $k=0,1$ contribuent dans Leibniz : $(xe^x)^{(n)}=xe^x+ne^x=(x+n)e^x$. A est vraie. Pour $x^2e^x$, seuls $k=0,1,2$ contribuent et donnent $e^x(x^2+2nx+n(n-1))$ : B est vraie. La formule $(\ln x)^{(n)}=(-1)^{n-1}(n-1)!x^{-n}$ se démontre par récurrence : C est vraie.

**Étape 2 — Réfuter D.**
Pour $f(x)=e^{2x}$, on a $f'(x)=2e^{2x}$, $f''(x)=4e^{2x}$ et plus généralement $f^{(n)}(x)=2^ne^{2x}$. Le facteur est $2^n$ et non $2^{n+1}$ : D est fausse.

**Étape 3 — Conclure.**
Les formules vraies sont A, B et C.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $(xe^x)^{(n)}=(x+n)e^x$ », la proposition B : « $(x^2e^x)^{(n)}=e^x\big(x^2+2nx+n(n-1)\big)$ » et la proposition C : « $(\ln x)^{(n)}=\dfrac{(-1)^{n-1}(n-1)!}{x^n}$ ».`,
    r`**Étape 1 — Appliquer Leibniz.**
Posons $u(x)=x^3$ et $v(x)=e^x$. Les dérivées de $u$ s'annulent à partir de l'ordre $4$, et toutes celles de $v$ valent $e^x$. Ainsi $f^{(n)}(x)=e^x\displaystyle\sum_{k=0}^{3}\binom{n}{k}u^{(k)}(x)$.

**Étape 2 — Évaluer en zéro.**
En $x=0$, seules subsistent les dérivées de $u$ en $0$ : $u'''(0)=6$, tandis que $u(0)=u'(0)=u''(0)=0$ et $u^{(k)}=0$ pour $k\geq4$. Donc $f^{(n)}(0)=6\binom{n}{3}$.

**Étape 3 — Calculer pour n = 4.**
On obtient $f^{(4)}(0)=6\binom43=6\times4=24$.

> **Conclusion.** La valeur demandée est $f^{(4)}(0)=\boxed{24}$.`,
    r`**Étape 1 — Utiliser la formule de Leibniz.**
Pour $f(x)=xe^x$, on prend $u(x)=x$ et $v(x)=e^x$. Les dérivées de $u$ sont $u'=1$ et $u^{(k)}=0$ pour $k\geq2$. Seuls $k=0$ et $k=1$ contribuent : $f^{(n)}(x)=xe^x+n e^x=(x+n)e^x$.

**Étape 2 — Évaluer en zéro.**
En remplaçant $x$ par $0$, on obtient $f^{(n)}(0)=(0+n)e^0=n$. Pour $n=5$, cela donne $f^{(5)}(0)=5$.

**Étape 3 — Éliminer les autres propositions.**
La valeur n'est ni $120$, ni $1$, ni $0$. La bonne réponse est la proposition A.

> **Conclusion.** La bonne réponse est la proposition A : « $5$ ».`,
    r`**Étape 1 — Appliquer Leibniz.**
Pour $f(x)=x^2e^x$, seuls les termes $k=0,1,2$ de la somme de Leibniz sont non nuls, car les dérivées de $x^2$ s'annulent à partir de l'ordre $3$. On obtient $f^{(n)}(x)=e^x\left(x^2+2nx+n(n-1)\right)$.

**Étape 2 — Évaluer en zéro.**
En $x=0$, les termes en $x^2$ et en $x$ s'annulent, et $e^0=1$. Ainsi $f^{(n)}(0)=n(n-1)$ pour tout $n\geq0$.

**Étape 3 — Calculer pour n = 3.**
On obtient $f^{(3)}(0)=3\times2=6$. On peut vérifier en dérivant trois fois $x^2e^x$.

> **Conclusion.** La valeur demandée est $f^{(3)}(0)=\boxed{6}$.`,
    r`**Étape 1 — Utiliser la formule de la dérivée n-ième.**
Pour $f(x)=\ln x$ et $x>0$, on sait que $f^{(n)}(x)=\dfrac{(-1)^{n-1}(n-1)!}{x^n}$ pour tout $n\geq1$. Cette formule se démontre par récurrence en dérivant $x^{-n}$.

**Étape 2 — Appliquer à n = 4.**
On obtient $f^{(4)}(x)=\dfrac{(-1)^{3}\times3!}{x^4}=-\dfrac{6}{x^4}$. En $x=1$, cela donne $f^{(4)}(1)=-6$.

**Étape 3 — Vérifier par les premières dérivées.**
En effet, $(\ln x)'=\dfrac1x$, $(\ln x)''=-\dfrac1{x^2}$, $(\ln x)'''=\dfrac2{x^3}$ et $(\ln x)^{(4)}=-\dfrac6{x^4}$. La valeur en $1$ est bien $-6$.

> **Conclusion.** La réponse est « oui » : $f^{(4)}(1)=-6$.`,
    r`**Étape 1 — Vérifier A, B et C.**
La formule de Leibniz est exactement celle de la proposition A : vraie. Pour $x^2e^x$, seuls les trois premiers termes de Leibniz contribuent et donnent $e^x(x^2+2nx+n(n-1))$ : B est vraie. Pour $\ln x$, la formule $(-1)^{n-1}(n-1)!x^{-n}$ est la dérivée $n$-ième pour $n\geq1$ : C est vraie.

**Étape 2 — Réfuter D.**
La dérivée d'un produit n'est pas le produit des dérivées. Déjà pour $n=1$, $(uv)'=u'v+uv'\neq u'v'$, et la formule de Leibniz comporte $n+1$ termes en général. D est fausse.

**Étape 3 — Conclure.**
Les affirmations vraies sont A, B et C.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Si $u$ et $v$ sont $n$ fois dérivables, alors $(uv)^{(n)}=\displaystyle\sum_{k=0}^{n}\binom{n}{k}u^{(k)}v^{(n-k)}$. », la proposition B : « Pour $f(x)=x^2e^x$, $f^{(n)}(x)=e^x\big(x^2+2nx+n(n-1)\big)$ pour tout $n\geq0$. » et la proposition C : « Pour $f(x)=\ln x$, $f^{(n)}(x)=\dfrac{(-1)^{n-1}(n-1)!}{x^n}$ pour $n\geq1$. ».`,
    r`**Étape 1 — Utiliser Leibniz pour x cube exponentielle.**
Avec $u(x)=x^3$ et $v(x)=e^x$, seuls les termes $k=0,1,2,3$ sont non nuls. En $x=0$, les dérivées $u(0)$, $u'(0)$ et $u''(0)$ sont nulles, tandis que $u'''(0)=6$. Ainsi $f^{(n)}(0)=6\binom{n}{3}$.

**Étape 2 — Appliquer à n = 3.**
Pour $n=3$, on obtient $f^{(3)}(0)=6\binom33=6\times1=6$. On vérifie aussi directement que $f'(x)=e^x(x^3+3x^2)$, $f''(x)=e^x(x^3+6x^2+6x)$, puis $f'''(x)=e^x(x^3+9x^2+18x+6)$, d'où $f'''(0)=6$.

**Étape 3 — Conclure.**
L'égalité proposée est donc exacte.

> **Conclusion.** La réponse est « oui » : $f^{(3)}(0)=6\binom33=6$.`,
    r`**Étape 1 — Utiliser la formule de x carré exponentielle.**
Pour $f(x)=x^2e^x$, la formule de Leibniz donne $f^{(n)}(x)=e^x\left(x^2+2nx+n(n-1)\right)$. En $x=0$, on obtient $f^{(n)}(0)=n(n-1)$.

**Étape 2 — Calculer pour n = 10.**
On remplace $n$ par $10$ : $f^{(10)}(0)=10\times(10-1)=10\times9=90$.

**Étape 3 — Éliminer les autres propositions.**
La valeur n'est ni $100$, ni $20$, ni $0$. La bonne réponse est la proposition A.

> **Conclusion.** La bonne réponse est la proposition A : « $90$ ».`,
    r`**Étape 1 — Appliquer Leibniz en zéro.**
Pour $f(x)=x^3e^x$, seuls les termes $k=0,1,2,3$ de la somme de Leibniz sont non nuls. En $x=0$, seules les dérivées troisième de $x^3$ et d'ordre $3$ de $e^x$ contribuent : $(x^3)'''=6$ et $(e^0)=1$.

**Étape 2 — Faire apparaître le coefficient binomial.**
Le terme correspondant à $k=3$ vaut $\binom{5}{3}\times6\times1=10\times6=60$. Les autres termes s'annulent en $0$ car les dérivées d'ordre inférieur de $x^3$ s'annulent en $0$.

**Étape 3 — Conclure.**
On obtient $f^{(5)}(0)=60$. On peut vérifier avec la formule générale $f^{(n)}(0)=6\binom{n}{3}$ pour $n=5$.

> **Conclusion.** La valeur demandée est $f^{(5)}(0)=\boxed{60}$.`,
    r`**Étape 1 — Appliquer Leibniz.**
Pour $f(x)=x^4e^x$, toutes les dérivées de $e^x$ valent $e^x$, et celles de $x^4$ s'annulent à partir de l'ordre $5$. En $x=0$, seules subsistent les dérivées de $x^4$ en $0$ : $(x^4)(0)=(x^4)'(0)=(x^4)''(0)=(x^4)'''(0)=0$ et $(x^4)^{(4)}(0)=24$.

**Étape 2 — Calculer la contribution.**
Le seul terme non nul en $0$ est donc celui d'indice $k=4$ : $f^{(n)}(0)=24\binom{n}{4}$. Pour $n=6$, cela donne $24\binom64=24\times15=360$.

**Étape 3 — Conclure.**
L'égalité proposée est exacte.

> **Conclusion.** La réponse est « oui » : $f^{(6)}(0)=24\binom64=360$.`,
    r`**Étape 1 — Vérifier A, C et D.**
En appliquant Leibniz avec $u=x^3$ et $v=e^x$, seuls $k=0,1,2,3$ contribuent : on obtient $e^x\left(x^3+3nx^2+3n(n-1)x+n(n-1)(n-2)\right)$. A est vraie. La formule de la dérivée $n$-ième de $\ln x$ est bien $(-1)^{n-1}(n-1)!x^{-n}$ : C est vraie. Pour $e^{2x}$, chaque dérivation multiplie par $2$, donc la dérivée $n$-ième est $2^ne^{2x}$ : D est vraie.

**Étape 2 — Réfuter B.**
Pour $f(x)=x^3e^x$, on a $f^{(n)}(0)=6\binom{n}{3}$. En $n=5$, cela donne $6\binom53=6\times10=60$, et non $20$. B est fausse.

**Étape 3 — Conclure.**
Les affirmations vraies sont A, C et D.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Pour $f(x)=x^3e^x$, $f^{(n)}(x)=e^x\big(x^3+3nx^2+3n(n-1)x+n(n-1)(n-2)\big)$. », la proposition C : « Pour $n\geq1$, la dérivée $n$-ième de $\ln x$ est $(-1)^{n-1}(n-1)!x^{-n}$. » et la proposition D : « La dérivée $n$-ième de $e^{2x}$ est $2^ne^{2x}$. ».`,
    r`**Étape 1 — Vérifier A et C.**
La dérivée de $\cos x$ est $-\sin x=\cos\left(x+\dfrac{\pi}{2}\right)$. En dérivant $n$ fois, on ajoute $\dfrac{\pi}{2}$ à chaque fois : $(\cos x)^{(n)}=\cos\left(x+\dfrac{n\pi}{2}\right)$. A est vraie. Pour $\ln x$, on a $(\ln x)'=\dfrac1x$, $(\ln x)''=-\dfrac1{x^2}$ et $(\ln x)'''=\dfrac2{x^3}$. C est vraie.

**Étape 2 — Réfuter B.**
Pour $e^{3x}$, chaque dérivation multiplie par $3$ : la dérivée $n$-ième est $3^ne^{3x}$, et non $3^{n-1}e^{3x}$. B est fausse.

**Étape 3 — Réfuter D.**
Pour $f(x)=x^3e^x$, on a $f^{(n)}(0)=6\binom{n}{3}$. En $n=3$, cela donne $6\binom33=6$, et non $0$. D est fausse. Les bonnes réponses sont A et C.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Pour $f(x)=\cos x$, $f^{(n)}(x)=\cos\left(x+\dfrac{n\pi}{2}\right)$. » et la proposition C : « Pour $f(x)=\ln x$ et $x>0$, $f^{(3)}(x)=\dfrac{2}{x^3}$. ».`,
  ],
  "tle-derivation-convexite-p11-s2": [
    r`**Étape 1 — Dériver une première fois.**
Pour $h=f\circ u$, la règle de composition donne $h'=f'(u)\,u'$.

**Étape 2 — Dériver une seconde fois.**
En appliquant la règle du produit à $f'(u)\,u'$, on obtient $h''=\big(f'(u)\big)'\,u'+f'(u)\,u''=f''(u)\,u'\,u'+f'(u)\,u''$.

**Étape 3 — Conclure.**
Ainsi $(f\circ u)''=f''(u)(u')^2+f'(u)u''$. La bonne réponse est la proposition B.

> **Conclusion.** La bonne réponse est la proposition B : « $f''(u)\,(u')^2+f'(u)\,u''$ ».`,
    r`**Étape 1 — Appliquer la formule de composition.** 
Posons $u(x)=x^2$ et $f(t)=e^t$. On a $u'(x)=2x$, $u''(x)=2$, $f'(t)=e^t$ et $f''(t)=e^t$. Donc $f''(x)=f''(u)(u')^2+f'(u)u''=e^{x^2}(2x)^2+e^{x^2}\times2=e^{x^2}\left(4x^2+2\right)$.

**Étape 2 — Évaluer en zéro.** 
En remplaçant $x$ par $0$, on obtient $f''(0)=e^0(4\times0^2+2)=1\times2=2$.

**Étape 3 — Conclure et vérifier.** 
La dérivée seconde en $0$ vaut $2$. On peut contrôler ce résultat en développant $e^{x^2}=1+x^2+\dfrac{x^4}{2}+\cdots$ : le coefficient de $x^2$ vaut $1$, donc la dérivée seconde en $0$ est $2\times1=2$.

> **Conclusion.** La valeur demandée est $f''(0)=\boxed{2}$.`,
    r`**Étape 1 — Calculer la dérivée seconde.**
Pour $f(x)=e^{-x^2}$, posons $u(x)=-x^2$. Alors $u'=-2x$, $u''=-2$ et $f''(x)=e^{-x^2}\left((-2x)^2-2\right)=(4x^2-2)e^{-x^2}$.

**Étape 2 — Étudier le signe.**
Le facteur $e^{-x^2}$ est strictement positif. Or $4x^2-2<0$ lorsque $x^2<\dfrac12$, c'est-à-dire pour $|x|<\dfrac{1}{\sqrt2}$. Sur cet intervalle, $f''$ est strictement négative.

**Étape 3 — Conclure.**
La fonction $e^{-x^2}$ est concave sur $]-\dfrac{1}{\sqrt2}\,;\,\dfrac{1}{\sqrt2}[$, elle n'est donc pas convexe sur $\mathbb{R}$.

> **Conclusion.** La réponse est « non » : $f''(x)=(4x^2-2)e^{-x^2}$ est négative pour $|x|<\dfrac{1}{\sqrt2}$.`,
    r`**Étape 1 — Vérifier les trois conditions favorables.**
Si $f$ est convexe sur $J$, alors $f''\geq0$. Si de plus $f$ est croissante, alors $f'(u)\geq0$. Enfin, si $u$ est convexe sur $I$, alors $u''\geq0$. Avec $u(I)\subset J$, tous ces signes sont définis sur $I$.

**Étape 2 — Additionner les termes.**
La formule $(f\circ u)''=f''(u)(u')^2+f'(u)u''$ est une somme de deux termes positifs : $f''(u)(u')^2\geq0$ et $f'(u)u''\geq0$. Donc $(f\circ u)''\geq0$.

**Étape 3 — Écarter la condition contraire.**
Si $u$ est concave, alors $u''\leq0$ et le second terme devient négatif : rien ne garantit la convexité de la composée. La proposition D n'est pas une condition suffisante.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $f$ est convexe sur $J$ », la proposition B : « $f$ est croissante sur $J$ » et la proposition C : « $u$ est convexe sur $I$ avec $u(I)\subset J$ ».`,
    r`**Étape 1 — Poser les fonctions intermédiaires.**
Pour $h(x)=e^{x^2}$, on prend $u(x)=x^2$ et $f(t)=e^t$. On a $u'(x)=2x$, $u''(x)=2$, $f'(t)=e^t$ et $f''(t)=e^t$.

**Étape 2 — Appliquer la formule.**
On obtient $h''(x)=f''(u)(u')^2+f'(u)u''=e^{x^2}(2x)^2+e^{x^2}\times2=e^{x^2}(4x^2+2)$.

**Étape 3 — Éliminer les autres propositions.**
Les termes $2e^{x^2}$ et $4x^2e^{x^2}$ oublient une partie de la dérivée, et $(2x+1)^2$ ne correspond pas au calcul. La bonne réponse est la proposition C.

> **Conclusion.** La bonne réponse est la proposition C : « $(4x^2+2)e^{x^2}$ ».`,
    r`**Étape 1 — Poser les fonctions intermédiaires.**
Pour $h(x)=e^{-x^2}$, on prend $u(x)=-x^2$ et $f(t)=e^t$. On a $u'(x)=-2x$, $u''(x)=-2$, $f'(t)=e^t$ et $f''(t)=e^t$.

**Étape 2 — Appliquer la formule.**
On obtient $h''(x)=e^{-x^2}(-2x)^2+e^{-x^2}\times(-2)=e^{-x^2}(4x^2-2)$.

**Étape 3 — Éliminer les autres propositions.**
Le signe du second terme est négatif, ce qui donne $4x^2-2$ et non $4x^2+2$ ou $2-4x^2$. La bonne réponse est la proposition B.

> **Conclusion.** La bonne réponse est la proposition B : « $(4x^2-2)e^{-x^2}$ ».`,
    r`**Étape 1 — Dériver le logarithme.**
Pour $f(x)=\ln(1+x^2)$, on a $f'(x)=\dfrac{2x}{1+x^2}$.

**Étape 2 — Dériver le quotient.**
En appliquant la règle du quotient, $f''(x)=\dfrac{2(1+x^2)-2x(2x)}{(1+x^2)^2}=\dfrac{2-2x^2}{(1+x^2)^2}$. En $x=1$, le numérateur vaut $2-2=0$ et le dénominateur vaut $4$, donc $f''(1)=0$.

**Étape 3 — Conclure.**
La dérivée seconde s'annule en $1$. On peut aussi écrire $f''(x)=\dfrac{2(1-x^2)}{(1+x^2)^2}$, ce qui confirme le résultat.

> **Conclusion.** La valeur demandée est $f''(1)=\boxed{0}$.`,
    r`**Étape 1 — Rappeler la condition suffisante.**
La formule $(f\circ u)''=f''(u)(u')^2+f'(u)u''$ montre que $f\circ u$ est convexe si $f$ est convexe et croissante et si $u$ est convexe. Il faut donc la croissance de la fonction extérieure.

**Étape 2 — Construire un contre-exemple.**
Prenons $f(t)=e^{-t}$, convexe sur $\mathbb{R}$, et $u(x)=x^2$, convexe sur $\mathbb{R}$. La composée est $h(x)=e^{-x^2}$, dont la dérivée seconde vaut $h''(x)=(4x^2-2)e^{-x^2}$. Pour $|x|<\dfrac{1}{\sqrt2}$, cette dérivée seconde est négative.

**Étape 3 — Conclure.**
La composée de deux fonctions convexes n'est pas toujours convexe : la croissance de la fonction extérieure est une hypothèse qui ne peut pas être supprimée.

> **Conclusion.** La réponse est « non » : $f(t)=e^{-t}$ et $u(x)=x^2$ sont convexes, mais $e^{-x^2}$ a une dérivée seconde négative sur $]-\dfrac{1}{\sqrt2}\,;\,\dfrac{1}{\sqrt2}[$.`,
    r`**Étape 1 — Calculer les images.**
Pour $f(x)=x^2$, on a $f(-1)=1$, $f(3)=9$ et $f(1)=1$. Donc $\dfrac{f(-1)+f(3)}{2}=\dfrac{1+9}{2}=5$.

**Étape 2 — Former la différence.**
La quantité demandée vaut $5-f(1)=5-1=4$.

**Étape 3 — Interpréter.**
Comme $f$ est convexe, on sait que $\dfrac{f(-1)+f(3)}{2}\geq f\left(\dfrac{-1+3}{2}\right)=f(1)$. L'écart positif $4$ mesure l'effet de la convexité entre $-1$ et $3$.

> **Conclusion.** La valeur demandée est $\boxed{4}$.`,
    r`**Étape 1 — Examiner A et B.**
La fonction $x\mapsto e^{x^2}$ a pour dérivée seconde $(4x^2+2)e^{x^2}>0$, donc elle est convexe sur $\mathbb{R}$ : A est vraie. En revanche, $x\mapsto e^{-x^2}$ a pour dérivée seconde $(4x^2-2)e^{-x^2}$, négative pour $|x|<\dfrac{1}{\sqrt2}$ : elle n'est pas convexe sur $\mathbb{R}$. B est fausse.

**Étape 2 — Vérifier C.**
Si $f$ est convexe et croissante sur $J$ et si $u$ est convexe sur $I$ avec $u(I)\subset J$, alors $(f\circ u)''=f''(u)(u')^2+f'(u)u''\geq0$ : $f\circ u$ est convexe. C est vraie.

**Étape 3 — Réfuter D.**
Le contre-exemple $f(t)=e^{-t}$ et $u(x)=x^2$ montre que la composée de deux fonctions convexes n'est pas toujours convexe. D est fausse. Les bonnes réponses sont A et C.

> **Conclusion.** Les bonnes réponses sont la proposition A : « La fonction $x\mapsto e^{x^2}$ est convexe sur $\mathbb{R}$. » et la proposition C : « Si $f$ est convexe et croissante sur $J$ et si $u$ est convexe sur $I$ avec $u(I)\subset J$, alors $f\circ u$ est convexe sur $I$. ».`,
    r`**Étape 1 — Dériver la composée.** 
Pour $h(x)=e^{g(x)}$, on a $h'(x)=g'(x)e^{g(x)}$. En dérivant à nouveau avec la règle du produit, $h''(x)=g''(x)e^{g(x)}+(g'(x))^2e^{g(x)}=e^{g(x)}\big((g')^2+g''\big)$.

**Étape 2 — Étudier le signe.** 
Le facteur $e^{g(x)}$ est strictement positif. Le terme $(g')^2$ est un carré, donc positif ou nul. Comme $g$ est convexe, $g''\geq0$. Ainsi $h''\geq0$ sur $I$.

**Étape 3 — Conclure.** 
La fonction $e^g$ est convexe sur $I$, sans condition de positivité sur $g$. La bonne réponse est la proposition A.

> **Conclusion.** La bonne réponse est la proposition A : « Elle est convexe sur $I$. ».`,
    r`**Étape 1 — Poser les fonctions.** 
On a $u(x)=x^2+1$ et $f(t)=t^2$. Donc $u'(x)=2x$, $u''(x)=2$, $f'(t)=2t$ et $f''(t)=2$.

**Étape 2 — Appliquer la formule.** 
$(f\circ u)''(x)=f''(u)(u')^2+f'(u)u''=2(2x)^2+2(x^2+1)\times2=8x^2+4x^2+4=12x^2+4$.

**Étape 3 — Évaluer en 1.** 
On obtient $(f\circ u)''(1)=12\times1^2+4=16$. On vérifie aussi que $f\circ u(x)=(x^2+1)^2$, dont la dérivée seconde est bien $12x^2+4$.

> **Conclusion.** La valeur demandée est $(f\circ u)''(1)=\boxed{16}$.`,
    r`**Étape 1 — Calculer la dérivée seconde.** 
Pour $h(x)=e^{g(x)}$, on obtient $h''(x)=e^{g(x)}\big((g'(x))^2+g''(x)\big)$. Le facteur $e^{g(x)}$ est positif, et $(g'(x))^2\geq0$.

**Étape 2 — Utiliser la convexité de g.** 
Comme $g$ est deux fois dérivable et convexe, on a $g''(x)\geq0$ pour tout $x\in I$. La somme $(g')^2+g''$ est donc positive ou nulle.

**Étape 3 — Conclure.** 
Ainsi $h''(x)\geq0$ sur $I$, ce qui prouve que $e^g$ est convexe. L'hypothèse de croissance de $g$ est inutile ici.

> **Conclusion.** La réponse est « oui » : $h''(x)=e^{g(x)}\big((g'(x))^2+g''(x)\big)\geq0$ sur $I$.`,
    r`**Étape 1 — Vérifier A, C et D.** 
Si $g$ est convexe, $e^{g}$ a pour dérivée seconde $e^{g}\big((g')^2+g''\big)\geq0$ : A est vraie. La fonction $e^{x^2}$ est convexe car sa dérivée seconde vaut $(4x^2+2)e^{x^2}>0$ : C est vraie. De même, $e^{-x}$ est convexe sur $\mathbb{R}$ car sa dérivée seconde vaut $e^{-x}>0$ : D est vraie.

**Étape 2 — Réfuter B.** 
Pour $x\mapsto e^{-x^2}$, la dérivée seconde vaut $(4x^2-2)e^{-x^2}$, strictement négative pour $|x|<\dfrac{1}{\sqrt2}$. La fonction n'est donc pas convexe sur $\mathbb{R}$. B est fausse.

**Étape 3 — Conclure.** 
Les affirmations vraies sont A, C et D.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Si $g$ est deux fois dérivable et convexe, alors $x\mapsto e^{g(x)}$ est convexe. », la proposition C : « La fonction $x\mapsto e^{x^2}$ est convexe sur $\mathbb{R}$. » et la proposition D : « La fonction $x\mapsto e^{-x}$ est convexe sur $\mathbb{R}$. ».`,
    r`**Étape 1 — Développer les deux membres.** 
On a $\left(\dfrac{a+b}{2}\right)^2=\dfrac{(a+b)^2}{4}=\dfrac{a^2+2ab+b^2}{4}$, tandis que $\dfrac{a^2+b^2}{2}=\dfrac{2a^2+2b^2}{4}$.

**Étape 2 — Former la différence.** 
La différence vaut $\dfrac{2a^2+2b^2-a^2-2ab-b^2}{4}=\dfrac{a^2-2ab+b^2}{4}=\dfrac{(a-b)^2}{4}\geq0$.

**Étape 3 — Conclure.** 
L'inégalité demandée est donc vraie pour tous réels $a$ et $b$, avec égalité exactement lorsque $a=b$. Elle est une illustration de la convexité de $x\mapsto x^2$.

> **Conclusion.** La réponse est « oui » : $\dfrac{a^2+b^2}{2}-\left(\dfrac{a+b}{2}\right)^2=\dfrac{(a-b)^2}{4}\geq0$.`,
    r`**Étape 1 — Calculer la dérivée seconde.** 
Pour $f(x)=e^{x^2-x}$, posons $u(x)=x^2-x$. Alors $u'(x)=2x-1$, $u''(x)=2$, et $f''(x)=e^{u}\big((u')^2+u''\big)=e^{x^2-x}\big((2x-1)^2+2\big)$.

**Étape 2 — Étudier le signe.** 
On développe $(2x-1)^2+2=4x^2-4x+1+2=4x^2-4x+3$. Le discriminant de ce trinôme vaut $\Delta=16-48=-32<0$ et son coefficient dominant est $4>0$ : il est strictement positif pour tout réel $x$.

**Étape 3 — Conclure.** 
Comme $e^{x^2-x}>0$ et $4x^2-4x+3>0$, on a $f''(x)>0$ sur $\mathbb{R}$. La fonction $f$ est convexe sur $\mathbb{R}$ tout entier. La bonne réponse est la proposition A.

> **Conclusion.** La bonne réponse est la proposition A : « Sur $\mathbb{R}$ tout entier ».`,
    r`**Étape 1 — Dériver une première fois.** 
Pour $f(x)=\ln(1+e^{2x})$, la règle de composition donne $f'(x)=\dfrac{2e^{2x}}{1+e^{2x}}$.

**Étape 2 — Dériver une seconde fois.** 
En appliquant la règle du quotient, $f''(x)=\dfrac{4e^{2x}(1+e^{2x})-2e^{2x}\times2e^{2x}}{(1+e^{2x})^2}=\dfrac{4e^{2x}}{(1+e^{2x})^2}$.

**Étape 3 — Évaluer en zéro.** 
On remplace $x$ par $0$ : $f''(0)=\dfrac{4e^0}{(1+e^0)^2}=\dfrac{4}{(1+1)^2}=\dfrac{4}{4}=1$.

> **Conclusion.** La valeur demandée est $f''(0)=\boxed{1}$.`,
    r`**Étape 1 — Dériver la composée.** 
Pour $h=f\circ u$, on a $h''=f''(u)(u')^2+f'(u)u''$. Si $f$ est convexe et croissante sur $J$, alors $f''(u)\geq0$ et $f'(u)\geq0$. Si $u$ est convexe sur $I$, alors $u''\geq0$.

**Étape 2 — Additionner les termes.** 
Le carré $(u')^2$ est positif ou nul, donc $f''(u)(u')^2\geq0$. Le produit $f'(u)u''$ est également positif ou nul. Leur somme est donc positive ou nulle sur $I$.

**Étape 3 — Conclure.** 
La fonction $f\circ u$ est convexe sur $I$. Les hypothèses de convexité et de croissance de $f$, ainsi que la convexité de $u$, sont bien suffisantes.

> **Conclusion.** La réponse est « oui » : $(f\circ u)''=f''(u)(u')^2+f'(u)u''\geq0$ sur $I$.`,
    r`**Étape 1 — Vérifier A et B.** 
Pour $h(x)=e^{g(x)}$, on a $h''(x)=e^{g(x)}\big((g'(x))^2+g''(x)\big)$. A est vraie. La même formule, avec $g$ convexe et croissante, assure $(f\circ u)''\geq0$ : B est vraie.

**Étape 2 — Vérifier C.** 
Pour $x\mapsto e^{-x^2}$, la dérivée seconde vaut $(4x^2-2)e^{-x^2}$. Sur $]-\dfrac{1}{\sqrt2}\,;\,\dfrac{1}{\sqrt2}[$, on a $4x^2<2$, donc cette dérivée seconde est strictement négative : la fonction y est concave. C est vraie.

**Étape 3 — Réfuter D.** 
La composée de $t\mapsto e^{-t}$ et de $x\mapsto x^2$, toutes deux convexes, donne $e^{-x^2}$ qui n'est pas convexe sur $\mathbb{R}$. D est fausse. Les bonnes réponses sont A, B et C.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Pour $g$ deux fois dérivable, $x\mapsto e^{g(x)}$ a pour dérivée seconde $e^{g(x)}\left((g'(x))^2+g''(x)\right)$. », la proposition B : « Si $f$ est convexe et croissante sur $J$ et si $u$ est convexe sur $I$ avec $u(I)\subset J$, alors $f\circ u$ est convexe sur $I$. » et la proposition C : « La fonction $x\mapsto e^{-x^2}$ est concave sur $]-\dfrac{1}{\sqrt2}\,;\,\dfrac{1}{\sqrt2}[$. ».`,
    r`**Étape 1 — Examiner A.** 
Pour $f(x)=\ln(1+x^2)$, on a $f''(x)=\dfrac{2(1-x^2)}{(1+x^2)^2}$. Pour $x>1$, le numérateur est négatif, donc $f''(x)<0$ : la fonction n'est pas convexe sur $\mathbb{R}$ tout entier. A est fausse.

**Étape 2 — Vérifier B et D.** 
Sous les hypothèses de B, $(f\circ u)''=f''(u)(u')^2+f'(u)u''\geq0$ car chaque terme est positif : B est vraie. La formule de dérivation seconde d'une composée est exactement celle de D : D est vraie.

**Étape 3 — Vérifier C.** 
Pour $f(t)=e^{-t}$ et $u(x)=x^2$, la composée est $e^{-x^2}$, de dérivée seconde $(4x^2-2)e^{-x^2}$, négative sur $]-\dfrac{1}{\sqrt2}\,;\,\dfrac{1}{\sqrt2}[$. Elle n'est donc pas convexe sur $\mathbb{R}$ : C est vraie. Les bonnes réponses sont B, C et D.

> **Conclusion.** Les bonnes réponses sont la proposition B : « Si $f$ est convexe et croissante sur $J$ et si $u$ est convexe sur $I$ avec $u(I)\subset J$, alors $f\circ u$ est convexe sur $I$. », la proposition C : « Pour $f(t)=e^{-t}$ et $u(x)=x^2$, la fonction $f\circ u$ n'est pas convexe sur $\mathbb{R}$. » et la proposition D : « Si $f$ et $u$ sont deux fois dérivables, alors $(f\circ u)''=f''(u)(u')^2+f'(u)u''$. ».`,
  ],
  "tle-derivation-convexite-p11-s3": [
    r`**Étape 1 — Identifier les objets de l'énoncé.**
La fonction $f$ est convexe sur $I$, les $x_i$ appartiennent à $I$ et les poids $\lambda_i$ sont positifs ou nuls, de somme $1$. Le point $\sum\lambda_i x_i$ est donc le barycentre des $x_i$ affectés des poids $\lambda_i$.

**Étape 2 — Écrire l'inégalité de Jensen.**
Pour une fonction convexe, l'image du barycentre est inférieure ou égale au barycentre des images : $f\left(\sum\lambda_i x_i\right)\leq\sum\lambda_i f(x_i)$. Les propositions A et C sont fausses, et D n'a pas de sens avec une somme de $x_i$ non pondérée.

**Étape 3 — Conclure.**
La bonne réponse est la proposition B, qui traduit exactement l'inégalité de Jensen.

> **Conclusion.** La bonne réponse est la proposition B : « $f\left(\sum\lambda_i x_i\right)\leq\sum\lambda_i f(x_i)$ ».`,
    r`**Étape 1 — Calculer le membre de gauche.**
Avec $f(x)=x^2$, $x_1=0$ et $x_2=4$, on a $f(x_1)=0$ et $f(x_2)=16$. Donc $\dfrac{f(x_1)+f(x_2)}{2}=\dfrac{0+16}{2}=8$.

**Étape 2 — Calculer le membre de droite.**
La moyenne des points vaut $\dfrac{x_1+x_2}{2}=\dfrac{0+4}{2}=2$, et son image par $f$ vaut $f(2)=2^2=4$.

**Étape 3 — Former la différence.**
L'écart de Jensen est $8-4=4$. Il est positif, ce qui est cohérent avec la convexité de $x\mapsto x^2$.

> **Conclusion.** La valeur demandée est $\boxed{4}$.`,
    r`**Étape 1 — Sens de l'inégalité.**
Pour $f$ strictement convexe et des poids $\lambda_i>0$ de somme $1$, l'inégalité de Jensen s'écrit $f\left(\sum\lambda_i x_i\right)\leq\sum\lambda_i f(x_i)$.

**Étape 2 — Cas où tous les points sont égaux.**
Si $x_1=\cdots=x_n=x$, alors $\sum\lambda_i x_i=x\times\sum\lambda_i=x$ et $\sum\lambda_i f(x_i)=f(x)\sum\lambda_i=f(x)$. Les deux membres sont donc égaux.

**Étape 3 — Cas où les points ne sont pas tous égaux.**
La stricte convexité rend l'inégalité stricte dès que les $x_i$ ne sont pas tous égaux, car le barycentre est alors une combinaison convexe non triviale de points distincts. L'égalité a donc lieu exactement dans le cas où tous les $x_i$ sont égaux.

> **Conclusion.** La réponse est « oui » : pour $f$ strictement convexe et $\lambda_i>0$, l'égalité de Jensen équivaut à $x_1=\cdots=x_n$.`,
    r`**Étape 1 — Étudier les deux premières fonctions.**
Pour $f(x)=x^2$, on a $f''(x)=2>0$, donc $f$ est convexe sur $]0\,;\,+\infty[$. Pour $g(x)=e^x$, on a $g''(x)=e^x>0$, donc $g$ est convexe sur $]0\,;\,+\infty[$.

**Étape 2 — Étudier les deux fonctions logarithmiques.**
Pour $h(x)=-\ln x$, on a $h'(x)=-\dfrac1x$ et $h''(x)=\dfrac{1}{x^2}>0$ : $h$ est convexe sur $]0\,;\,+\infty[$. Pour $k(x)=\ln x$, on a $k''(x)=-\dfrac{1}{x^2}<0$ : $k$ est concave et non convexe.

**Étape 3 — Conclure.**
Les fonctions convexes sont $x\mapsto x^2$, $x\mapsto e^x$ et $x\mapsto-\ln x$. Les bonnes réponses sont A, B et C.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $x\mapsto x^2$ », la proposition B : « $x\mapsto e^x$ » et la proposition C : « $x\mapsto-\ln x$ ».`,
    r`**Étape 1 — Utiliser une identité remarquable.**
Pour $a,b>0$, on a $\left(\sqrt a-\sqrt b\right)^2=a-2\sqrt{ab}+b\geq0$.

**Étape 2 — Isoler la moyenne géométrique.**
En ajoutant $2\sqrt{ab}$ aux deux membres, on obtient $a+b\geq2\sqrt{ab}$, soit, en divisant par $2$, $\sqrt{ab}\leq\dfrac{a+b}{2}$. C'est l'inégalité arithmético-géométrique à deux termes.

**Étape 3 — Éliminer les autres propositions.**
Les inégalités A, B et D sont fausses en général : par exemple pour $a=1$ et $b=4$, on a $\sqrt{ab}=2$ et $\dfrac{a+b}{2}=2{,}5$. La bonne réponse est la proposition C.

> **Conclusion.** La bonne réponse est la proposition C : « $\sqrt{ab}\leq\dfrac{a+b}{2}$ ».`,
    r`**Étape 1 — Retrouver Young avec p égal q égal 2.**
L'inégalité de Young s'écrit $ab\leq\dfrac{a^p}{p}+\dfrac{b^q}{q}$ lorsque $p,q>1$ et $\dfrac1p+\dfrac1q=1$. Pour $p=q=2$, on obtient $ab\leq\dfrac{a^2}{2}+\dfrac{b^2}{2}$.

**Étape 2 — Vérifier directement.**
On a $\dfrac{a^2+b^2}{2}-ab=\dfrac{a^2-2ab+b^2}{2}=\dfrac{(a-b)^2}{2}\geq0$. L'inégalité est donc vraie pour tous $a,b\geq0$.

**Étape 3 — Éliminer les autres propositions.**
Les propositions A, B et C ne correspondent pas à la formule de Young pour $p=q=2$. La bonne réponse est la proposition D.

> **Conclusion.** La bonne réponse est la proposition D : « $ab\leq\dfrac{a^2+b^2}{2}$ ».`,
    r`**Étape 1 — Appliquer l'inégalité arithmético-géométrique.**
Pour $x>0$, les nombres $x$ et $\dfrac4x$ sont strictement positifs. Donc $x+\dfrac4x\geq2\sqrt{x\times\dfrac4x}=2\sqrt4=4$.

**Étape 2 — Vérifier que la borne est atteinte.**
L'égalité de l'inégalité arithmético-géométrique a lieu lorsque les deux termes sont égaux : $x=\dfrac4x$, soit $x^2=4$ et $x=2$ puisque $x>0$. Pour $x=2$, on obtient $2+\dfrac42=4$.

**Étape 3 — Conclure.**
La valeur minimale de $f$ sur $]0\,;\,+\infty[$ est donc $4$, atteinte en $x=2$.

> **Conclusion.** La valeur minimale est $\boxed{4}$.`,
    r`**Étape 1 — Rappeler la preuve de Young.**
Pour $p,q>1$ avec $\dfrac1p+\dfrac1q=1$, la convexité de l'exponentielle appliquée aux poids $\dfrac1p$ et $\dfrac1q$ donne $e^{\frac{x}{p}+\frac{y}{q}}\leq\dfrac1p e^x+\dfrac1q e^y$. En posant $x=p\ln a$ et $y=q\ln b$, on obtient $ab\leq\dfrac{a^p}{p}+\dfrac{b^q}{q}$.

**Étape 2 — Identifier le cas d'égalité.**
Dans l'inégalité de convexité de l'exponentielle, l'égalité a lieu si et seulement si les deux points sont égaux, c'est-à-dire $x=y$. Avec $x=p\ln a$ et $y=q\ln b$, cela équivaut à $p\ln a=q\ln b$, soit $\ln(a^p)=\ln(b^q)$, donc $a^p=b^q$.

**Étape 3 — Conclure.**
L'égalité de Young a bien lieu si et seulement si $a^p=b^q$.

> **Conclusion.** La réponse est « oui » : l'égalité $ab=\dfrac{a^p}{p}+\dfrac{b^q}{q}$ équivaut à $a^p=b^q$.`,
    r`**Étape 1 — Vérifier A et B.**
L'inégalité arithmético-géométrique généralisée est obtenue par Jensen appliqué à la concavité de $\ln$ ; elle est une égalité exactement lorsque $a_1=\cdots=a_n$. A est vraie. Pour une fonction strictement convexe, l'inégalité de Jensen est stricte dès que les points ne sont pas tous égaux, et l'égalité a lieu lorsque tous les $x_i$ sont égaux. B est vraie.

**Étape 2 — Vérifier C.**
Dans la preuve de Young, l'égalité dans l'inégalité de convexité de l'exponentielle a lieu si et seulement si $p\ln a=q\ln b$, ce qui équivaut à $a^p=b^q$. C est vraie.

**Étape 3 — Réfuter D.**
Pour $f(x)=x^2$, l'égalité de Jensen avec deux points et des poids égaux a lieu si et seulement si $x_1=x_2$. La condition $x_1+x_2=0$ ne suffit pas : avec $x_1=1$ et $x_2=-1$, on a $f(0)=0$ mais $\dfrac{f(1)+f(-1)}{2}=1$. D est fausse. Les bonnes réponses sont A, B et C.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Pour $a_1,\ldots,a_n>0$, l'égalité dans l'inégalité arithmético-géométrique a lieu si et seulement si $a_1=\cdots=a_n$. », la proposition B : « Pour $f$ strictement convexe et des poids strictement positifs, l'égalité de Jensen a lieu si et seulement si tous les $x_i$ sont égaux. » et la proposition C : « Pour $p,q>1$ avec $\dfrac1p+\dfrac1q=1$, l'égalité de Young a lieu si et seulement si $a^p=b^q$. ».`,
    r`**Étape 1 — Appliquer Young avec p égal q égal 2.**
Pour $p=q=2$, l'inégalité de Young donne $ab\leq\dfrac{a^2+b^2}{2}$. L'écart $\dfrac{a^2+b^2}{2}-ab$ est donc positif ou nul.

**Étape 2 — Calculer l'écart.**
Avec $a=1$ et $b=3$, on obtient $\dfrac{1^2+3^2}{2}-1\times3=\dfrac{1+9}{2}-3=5-3=2$.

**Étape 3 — Conclure.**
L'écart vaut $2$, ce qui illustre l'inégalité de Young pour ces valeurs.

> **Conclusion.** La valeur demandée est $\boxed{2}$.`,
    r`**Étape 1 — Vérifier la convexité de l'exponentielle.**
La fonction $f(x)=e^x$ est deux fois dérivable et $f''(x)=e^x>0$ pour tout réel $x$. Elle est donc convexe sur $\mathbb{R}$.

**Étape 2 — Appliquer Jensen avec deux points.**
Avec $x_1=a$, $x_2=b$ et $\lambda_1=\lambda_2=\dfrac12$, l'inégalité de Jensen donne $f\left(\dfrac{a+b}{2}\right)\leq\dfrac{f(a)+f(b)}{2}$, c'est-à-dire $e^{(a+b)/2}\leq\dfrac{e^a+e^b}{2}$.

**Étape 3 — Éliminer les autres propositions.**
Les propositions B et D sont fausses en général, et C ne correspond pas à la formule de Jensen. La bonne réponse est la proposition A.

> **Conclusion.** La bonne réponse est la proposition A : « $e^{(a+b)/2}\leq\dfrac{e^a+e^b}{2}$ ».`,
    r`**Étape 1 — Appliquer l'inégalité arithmético-géométrique à trois termes.**
Pour $a,b,c>0$, on a $\dfrac{a+b+c}{3}\geq(abc)^{1/3}$. Comme $abc=8$, on obtient $(abc)^{1/3}=8^{1/3}=2$.

**Étape 2 — En déduire la minoration.**
Ainsi $\dfrac{a+b+c}{3}\geq2$, donc $a+b+c\geq6$.

**Étape 3 — Vérifier l'égalité.**
L'égalité a lieu lorsque $a=b=c$. La condition $abc=8$ donne alors $a^3=8$, donc $a=b=c=2$, et la somme vaut $2+2+2=6$. Le minimum est donc bien atteint.

> **Conclusion.** La valeur minimale est $\boxed{6}$.`,
    r`**Étape 1 — Utiliser la concavité du logarithme.**
La fonction $\ln$ est deux fois dérivable et $(\ln x)''=-\dfrac{1}{x^2}<0$ sur $]0\,;\,+\infty[$. Elle est donc concave. L'inégalité de Jensen pour une fonction concave s'écrit avec le sens inverse : $\ln\left(\dfrac{a+b}{2}\right)\geq\dfrac{\ln a+\ln b}{2}$.

**Étape 2 — Passer à l'exponentielle.**
La fonction exponentielle est strictement croissante. En exponentiant l'inégalité précédente, on obtient $\dfrac{a+b}{2}\geq\exp\left(\dfrac{\ln a+\ln b}{2}\right)$.

**Étape 3 — Simplifier le membre de droite.**
Or $\exp\left(\dfrac{\ln a+\ln b}{2}\right)=e^{\frac12\ln(ab)}=\sqrt{ab}$. On retrouve donc $\sqrt{ab}\leq\dfrac{a+b}{2}$ pour $a,b>0$.

> **Conclusion.** La réponse est « oui » : la concavité de $\ln$ donne $\ln\left(\dfrac{a+b}{2}\right)\geq\dfrac{\ln a+\ln b}{2}$, d'où $\sqrt{ab}\leq\dfrac{a+b}{2}$.`,
    r`**Étape 1 — Vérifier A et B.**
L'inégalité arithmético-géométrique généralisée s'obtient en appliquant Jensen à la fonction convexe $-\ln$ ou la version concave à $\ln$ : A est vraie. L'inégalité de Young est une conséquence de la convexité de l'exponentielle : B est vraie.

**Étape 2 — Vérifier C.**
L'inégalité de Jensen s'applique à toute fonction convexe sur un intervalle $I$, avec des points $x_i\in I$ et des poids positifs de somme $1$. C est vraie.

**Étape 3 — Réfuter D.**
Pour $f(x)=x^2$, l'égalité de Jensen avec deux points et des poids égaux a lieu si et seulement si $x_1=x_2$. Par exemple, avec $x_1=1$ et $x_2=-1$, on a $x_1+x_2=0$ mais $\left(\dfrac{x_1+x_2}{2}\right)^2=0$ tandis que $\dfrac{x_1^2+x_2^2}{2}=1$. D est fausse. Les bonnes réponses sont A, B et C.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Pour $a_1,\ldots,a_n>0$, on a $(a_1\cdots a_n)^{1/n}\leq\dfrac{a_1+\cdots+a_n}{n}$. », la proposition B : « Pour $p,q>1$ tels que $\dfrac1p+\dfrac1q=1$ et $a,b\geq0$, on a $ab\leq\dfrac{a^p}{p}+\dfrac{b^q}{q}$. » et la proposition C : « L'inégalité de Jensen s'applique à toute fonction convexe sur un intervalle $I$. ».`,
    r`**Étape 1 — Développer la différence des deux membres.**
On a $\dfrac{x_1^2+x_2^2}{2}-\left(\dfrac{x_1+x_2}{2}\right)^2=\dfrac{2x_1^2+2x_2^2}{4}-\dfrac{x_1^2+2x_1x_2+x_2^2}{4}=\dfrac{x_1^2-2x_1x_2+x_2^2}{4}$.

**Étape 2 — Reconnaître un carré.**
Le numérateur vaut $(x_1-x_2)^2$. La différence est donc égale à $\dfrac{(x_1-x_2)^2}{4}$, qui est positive ou nulle pour tous réels $x_1$ et $x_2$.

**Étape 3 — Étudier le cas d'égalité.**
Cette différence est nulle si et seulement si $(x_1-x_2)^2=0$, c'est-à-dire $x_1=x_2$. L'égalité dans l'inégalité de Jensen a donc bien lieu exactement dans ce cas.

> **Conclusion.** La réponse est « oui » : $\dfrac{x_1^2+x_2^2}{2}-\left(\dfrac{x_1+x_2}{2}\right)^2=\dfrac{(x_1-x_2)^2}{4}$, nul si et seulement si $x_1=x_2$.`,
    r`**Étape 1 — Sens de l'inégalité.**
Pour $f$ strictement convexe et des poids $\lambda_i>0$ de somme $1$, l'inégalité de Jensen s'écrit $f\left(\sum\lambda_i x_i\right)\leq\sum\lambda_i f(x_i)$, avec égalité si tous les $x_i$ sont égaux.

**Étape 2 — Étudier le cas où les points diffèrent.**
Si les $x_i$ ne sont pas tous égaux, le barycentre $\sum\lambda_i x_i$ est une combinaison convexe non triviale de points distincts, et la stricte convexité de $f$ rend l'inégalité stricte. L'égalité impose donc $x_1=\cdots=x_n$.

**Étape 3 — Éliminer les autres propositions.**
La condition $x_1+\cdots+x_n=0$ ne caractérise pas l'égalité : avec $x_1=1$ et $x_2=-1$, la somme est nulle mais l'inégalité est stricte pour $x\mapsto x^2$. Les conditions portant sur $f(x_i)=0$ ou sur des points deux à deux distincts sont également fausses. La bonne réponse est la proposition A.

> **Conclusion.** La bonne réponse est la proposition A : « tous les $x_i$ sont égaux ».`,
    r`**Étape 1 — Appliquer l'inégalité arithmético-géométrique à trois termes.**
Pour $x>0$, écrivons $x^2+\dfrac{2}{x}=x^2+\dfrac1x+\dfrac1x$. Les trois termes $x^2$, $\dfrac1x$ et $\dfrac1x$ sont strictement positifs, donc $x^2+\dfrac1x+\dfrac1x\geq3\sqrt[3]{x^2\times\dfrac1x\times\dfrac1x}$.

**Étape 2 — Simplifier la racine cubique.**
Le produit sous la racine vaut $x^2\times\dfrac1{x^2}=1$, donc $x^2+\dfrac{2}{x}\geq3\sqrt[3]{1}=3$.

**Étape 3 — Vérifier l'égalité.**
L'égalité a lieu lorsque $x^2=\dfrac1x=\dfrac1x$, c'est-à-dire $x^3=1$, soit $x=1$. Pour $x=1$, on obtient $1+2=3$. Le minimum est donc bien $3$.

> **Conclusion.** La valeur minimale est $\boxed{3}$.`,
    r`**Étape 1 — Appliquer l'inégalité arithmético-géométrique.**
Pour $a,b,c>0$, l'inégalité arithmético-géométrique à trois termes donne $\dfrac{a+b+c}{3}\geq(abc)^{1/3}$.

**Étape 2 — Utiliser la contrainte.**
Comme $abc=1$, on a $(abc)^{1/3}=1$. Ainsi $\dfrac{a+b+c}{3}\geq1$, donc $a+b+c\geq3$.

**Étape 3 — Conclure.**
L'égalité a lieu pour $a=b=c=1$, donc le minorant $3$ est atteint. L'inégalité demandée est bien une conséquence de l'inégalité arithmético-géométrique.

> **Conclusion.** La réponse est « oui » : l'inégalité arithmético-géométrique donne $a+b+c\geq3(abc)^{1/3}=3$ lorsque $abc=1$.`,
    r`**Étape 1 — Vérifier A et B.**
L'inégalité A est l'inégalité arithmético-géométrique à deux termes, conséquence de $(\sqrt a-\sqrt b)^2\geq0$ : elle est vraie. Pour B, la fonction $x\mapsto x^3$ est convexe sur $]0\,;\,+\infty[$ car sa dérivée seconde vaut $6x>0$. Jensen avec les poids $\dfrac12,\dfrac12$ donne $\dfrac{a^3+b^3}{2}\geq\left(\dfrac{a+b}{2}\right)^3$ : B est vraie.

**Étape 2 — Vérifier C.**
En réduisant au même dénominateur, $\dfrac1a+\dfrac1b-\dfrac{4}{a+b}=\dfrac{(a+b)^2-4ab}{ab(a+b)}=\dfrac{(a-b)^2}{ab(a+b)}\geq0$ pour $a,b>0$. Donc C est vraie.

**Étape 3 — Réfuter D.**
L'inégalité D est l'inverse de l'inégalité arithmético-géométrique. Elle est fausse dès que $a\neq b$ : pour $a=1$ et $b=4$, on a $\dfrac{a+b}{2}=2{,}5$ et $\sqrt{ab}=2$. Les bonnes réponses sont A, B et C.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $\sqrt{ab}\leq\dfrac{a+b}{2}$ », la proposition B : « $\dfrac{a^3+b^3}{2}\geq\left(\dfrac{a+b}{2}\right)^3$ » et la proposition C : « $\dfrac{1}{a}+\dfrac{1}{b}\geq\dfrac{4}{a+b}$ ».`,
    r`**Étape 1 — Vérifier A et C.**
L'inégalité de Jensen s'applique à toute fonction convexe sur un intervalle $I$, avec des points dans $I$ et des poids positifs de somme $1$ : A est vraie. L'inégalité de Young est une conséquence de la convexité de l'exponentielle : C est vraie. Pour $f(x)=x^2$, l'égalité de Jensen avec deux points et des poids égaux a lieu si et seulement si $x_1=x_2$ : D est vraie.

**Étape 2 — Réfuter B.**
La fonction $\ln$ est concave sur $]0\,;\,+\infty[$, pas convexe. L'inégalité de Jensen s'écrit donc avec le sens inverse : $\ln\left(\dfrac{a+b}{2}\right)\geq\dfrac{\ln a+\ln b}{2}$. Par exemple, pour $a=1$ et $b=4$, on a $\ln(2{,}5)\approx0{,}916$ tandis que $\dfrac{\ln1+\ln4}{2}\approx0{,}693$. B est fausse.

**Étape 3 — Conclure.**
Les affirmations vraies sont A, C et D.

> **Conclusion.** Les bonnes réponses sont la proposition A : « L'inégalité de Jensen s'applique à toute fonction convexe sur un intervalle $I$. », la proposition C : « Pour $p,q>1$ avec $\dfrac1p+\dfrac1q=1$ et $a,b\geq0$, on a $ab\leq\dfrac{a^p}{p}+\dfrac{b^q}{q}$. » et la proposition D : « Pour $f(x)=x^2$ avec les poids $\dfrac12,\dfrac12$, l'égalité de Jensen a lieu si et seulement si $x_1=x_2$. ».`,
  ],
  "tle-derivation-convexite-p11-s4": [
    r`**Étape 1 — Utiliser le développement de Taylor-Young.**
Si $f$ est trois fois dérivable en $a$, son développement à l'ordre 3 s'écrit $f(x)=f(a)+f'(a)(x-a)+\dfrac{f''(a)}{2}(x-a)^2+\dfrac{f'''(a)}{6}(x-a)^3+o\big((x-a)^3\big)$.

**Étape 2 — Étudier le signe autour de a.**
Comme $f''(a)=0$, l'écart à la tangente vaut $\dfrac{f'''(a)}{6}(x-a)^3+o\big((x-a)^3\big)$. Le terme $(x-a)^3$ change de signe en $a$ et $f'''(a)\neq0$, donc cet écart change de signe : la courbe traverse sa tangente.

**Étape 3 — Conclure.**
La courbe admet un point d'inflexion en $(a\,;\,f(a))$. La bonne réponse est la proposition B.

> **Conclusion.** La bonne réponse est la proposition B : « La courbe admet un point d'inflexion en $(a\,;\,f(a))$. ».`,
    r`**Étape 1 — Calculer les dérivées successives.**
Pour $f(x)=x^3$, on a $f'(x)=3x^2$, puis $f''(x)=6x$ et enfin $f'''(x)=6$.

**Étape 2 — Évaluer en zéro.**
La dérivée troisième est constante égale à $6$, donc $f'''(0)=6$. On vérifie aussi que $f''(0)=0$, ce qui est cohérent avec le critère d'ordre 3.

**Étape 3 — Conclure.**
La valeur de $f'''(0)$ est $6$, non nulle : la courbe de $x\mapsto x^3$ admet bien un point d'inflexion en $0$.

> **Conclusion.** La valeur demandée est $f'''(0)=\boxed{6}$.`,
    r`**Étape 1 — Calculer la dérivée seconde.**
Pour $f(x)=x^4$, on a $f'(x)=4x^3$, puis $f''(x)=12x^2$.

**Étape 2 — Étudier le signe de f''.**
Le facteur $12x^2$ est positif ou nul pour tout réel $x$, et il ne change pas de signe en $0$ : $f''(x)>0$ pour $x\neq0$ et $f''(0)=0$. La fonction reste convexe de part et d'autre de $0$.

**Étape 3 — Conclure.**
Il n'y a pas de changement de concavité en $0$ : le point $(0\,;\,0)$ n'est pas un point d'inflexion. On remarque aussi que $f'''(x)=24x$ s'annule en $0$, donc le critère d'ordre 3 ne s'applique pas.

> **Conclusion.** La réponse est « non » : $f''(x)=12x^2\geq0$ ne change pas de signe en $0$.`,
    r`**Étape 1 — Identifier les trois hypothèses.**
Le critère d'ordre 3 suppose que $f$ est trois fois dérivable sur un intervalle $I$ contenant $a$, que $f''(a)=0$ et que $f'''(a)\neq0$. Les propositions A, B et C sont donc les hypothèses du critère.

**Étape 2 — Écarter la condition inutile.**
La condition $f'(a)=0$ n'intervient pas dans le critère : elle caractérise une tangente horizontale, ce qui est une situation différente. La proposition D n'est pas nécessaire.

**Étape 3 — Conclure.**
Les conditions qui font partie des hypothèses sont A, B et C.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $f$ est trois fois dérivable sur $I$ », la proposition B : « $f''(a)=0$ » et la proposition C : « $f'''(a)\neq0$ ».`,
    r`**Étape 1 — Calculer les dérivées.**
Pour $f(x)=x^3$, on a $f'(x)=3x^2$, $f''(x)=6x$ et $f'''(x)=6$. En $0$, on obtient $f''(0)=0$ et $f'''(0)=6\neq0$.

**Étape 2 — Appliquer le critère d'ordre 3.**
Les hypothèses du critère sont vérifiées : $f''(0)=0$ et $f'''(0)\neq0$. La courbe admet donc un point d'inflexion en $(0\,;\,f(0))=(0\,;\,0)$.

**Étape 3 — Éliminer les autres propositions.**
La dérivée $f'(x)=3x^2$ ne change pas de signe : il n'y a ni maximum ni minimum local en $0$. Rien ne justifie non plus une asymptote. La bonne réponse est la proposition C.

> **Conclusion.** La bonne réponse est la proposition C : « Un point d'inflexion ».`,
    r`**Étape 1 — Calculer la dérivée seconde.**
Pour $f(x)=x^3-3x$, on a $f'(x)=3x^2-3$, puis $f''(x)=6x$. Le point d'inflexion éventuel vérifie donc $f''(x)=0$, soit $6x=0$ et $x=0$.

**Étape 2 — Vérifier le critère d'ordre 3.**
On a $f'''(x)=6$, donc $f'''(0)=6\neq0$. Le critère d'ordre 3 confirme que $(0\,;\,f(0))$ est un point d'inflexion. On peut aussi observer que $f''(x)=6x$ change de signe en $0$.

**Étape 3 — Conclure.**
L'abscisse du point d'inflexion est $x=0$. La bonne réponse est la proposition A.

> **Conclusion.** La bonne réponse est la proposition A : « $x=0$ ».`,
    r`**Étape 1 — Dériver deux fois.**
Pour $f(x)=x^3-6x^2+1$, on a $f'(x)=3x^2-12x$, puis $f''(x)=6x-12$.

**Étape 2 — Résoudre l'équation f''(x) égale zéro.**
On résout $6x-12=0$, ce qui donne $6x=12$ et $x=2$. Comme $f'''(x)=6\neq0$, le critère d'ordre 3 confirme qu'il s'agit bien d'un point d'inflexion.

**Étape 3 — Conclure.**
L'abscisse du point d'inflexion de la courbe est donc $2$. On peut vérifier que $f''(x)<0$ pour $x<2$ et $f''(x)>0$ pour $x>2$ : la concavité change bien en $2$.

> **Conclusion.** L'abscisse demandée est $\boxed{2}$.`,
    r`**Étape 1 — Calculer la dérivée seconde.**
Pour $f(x)=x^5$, on a $f'(x)=5x^4$, $f''(x)=20x^3$ et $f'''(x)=60x^2$.

**Étape 2 — Étudier le signe de f''.**
La fonction $f''(x)=20x^3$ change de signe en $0$ : elle est négative pour $x<0$ et positive pour $x>0$. La courbe passe donc de concave à convexe en $0$.

**Étape 3 — Conclure.**
Le point $(0\,;\,0)$ est un point d'inflexion. On remarque que $f''(0)=0$ et $f'''(0)=0$ : le critère d'ordre 3 ne s'applique pas, mais le changement de signe de $f''$ suffit à conclure.

> **Conclusion.** La réponse est « oui » : $f''(x)=20x^3$ change de signe en $0$ et la courbe passe de concave à convexe.`,
    r`**Étape 1 — Vérifier A et B.**
Si $f''(a)=0$ et $f'''(a)\neq0$, le critère d'ordre 3 assure que $(a\,;\,f(a))$ est un point d'inflexion : A est vraie. Si $f''$ change de signe en $a$, la concavité de la courbe change et la courbe traverse sa tangente : $(a\,;\,f(a))$ est un point d'inflexion. B est vraie.

**Étape 2 — Vérifier C.**
Lorsque $f''(a)=0$ et $f'''(a)=0$, le critère d'ordre 3 ne donne aucune conclusion : il faut une étude plus fine, par exemple le signe de $f''$ ou un développement d'ordre supérieur. C est vraie.

**Étape 3 — Réfuter D.**
Un point d'inflexion peut exister sans que $f''$ soit définie en ce point. C'est le cas de $f(x)=x|x|$ en $0$ : la courbe change de concavité en $0$ alors que $f''(0)$ n'existe pas. D est fausse. Les bonnes réponses sont A, B et C.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Si $f''(a)=0$ et $f'''(a)\neq0$, alors $(a\,;\,f(a))$ est un point d'inflexion. », la proposition B : « Si $f''$ change de signe en $a$, alors $(a\,;\,f(a))$ est un point d'inflexion. » et la proposition C : « Si $f''(a)=0$ et $f'''(a)=0$, le critère d'ordre 3 ne permet pas de conclure. ».`,
    r`**Étape 1 — Calculer la dérivée seconde.**
Pour $f(x)=x^3-6x^2$, on a $f'(x)=3x^2-12x$, puis $f''(x)=6x-12$. L'abscisse du point d'inflexion vérifie $f''(x)=0$, soit $6x-12=0$, donc $x=2$.

**Étape 2 — Vérifier le critère.**
On a $f'''(x)=6$, donc $f'''(2)=6\neq0$ : le point d'abscisse $2$ est bien un point d'inflexion.

**Étape 3 — Calculer l'ordonnée.**
On remplace $x$ par $2$ dans $f$ : $f(2)=2^3-6\times2^2=8-24=-16$. Le point d'inflexion est donc $(2\,;\,-16)$.

> **Conclusion.** L'ordonnée demandée est $\boxed{-16}$.`,
    r`**Étape 1 — Rappeler les coefficients de Taylor.**
Le développement de Taylor-Young à l'ordre 3 en $a$ fait intervenir $f(a)$, $f'(a)$, $\dfrac{f''(a)}{2}$ et $\dfrac{f'''(a)}{6}$ comme coefficients respectifs de $(x-a)^0$, $(x-a)^1$, $(x-a)^2$ et $(x-a)^3$.

**Étape 2 — Identifier le reste.**
Le reste est un $o\big((x-a)^3\big)$, ce qui signifie que l'erreur commise est négligeable devant $(x-a)^3$ au voisinage de $a$. Les propositions A, B et C comportent une erreur de coefficient ou de reste.

**Étape 3 — Conclure.**
Le développement correct est $f(a)+f'(a)(x-a)+\dfrac{f''(a)}{2}(x-a)^2+\dfrac{f'''(a)}{6}(x-a)^3+o\big((x-a)^3\big)$. La bonne réponse est la proposition D.

> **Conclusion.** La bonne réponse est la proposition D : « $f(a)+f'(a)(x-a)+\dfrac{f''(a)}{2}(x-a)^2+\dfrac{f'''(a)}{6}(x-a)^3+o\big((x-a)^3\big)$ ».`,
    r`**Étape 1 — Calculer la dérivée seconde.**
Pour $f(x)=x^4$, on a $f'(x)=4x^3$ et $f''(x)=12x^2$. Ainsi $f''(x)=12\times x^2$ est le produit d'une constante non nulle et de $x^2$.

**Étape 2 — Déterminer la multiplicité du zéro.**
Le facteur $x^2$ s'annule en $0$ avec la multiplicité $2$, et la constante $12$ ne s'annule pas. Le zéro $0$ de $f''$ est donc de multiplicité $2$.

**Étape 3 — Interpréter.**
Comme cette multiplicité est paire, $f''$ ne change pas de signe en $0$ : $f''(x)>0$ pour $x\neq0$. Le critère d'ordre 3 ne s'applique pas non plus, car $f'''(x)=24x$ s'annule en $0$.

> **Conclusion.** La multiplicité demandée est $\boxed{2}$.`,
    r`**Étape 1 — Vérifier les hypothèses du critère.**
Pour $f(x)=x^4$, on a $f''(x)=12x^2$, donc $f''(0)=0$. En dérivant, $f'''(x)=24x$, donc $f'''(0)=0$.

**Étape 2 — Constater l'échec du critère.**
La condition $f'''(0)\neq0$ n'est pas satisfaite : le critère d'ordre 3 ne permet donc pas de conclure. Il ne dit pas qu'il n'y a pas d'inflexion, il indique seulement que son hypothèse principale fait défaut.

**Étape 3 — Conclure par une autre méthode.**
L'étude directe montre que $f''(x)=12x^2\geq0$ ne change pas de signe en $0$. Le point $(0\,;\,0)$ n'est pas un point d'inflexion, mais le critère d'ordre 3 ne permet pas de le prouver à lui seul.

> **Conclusion.** La réponse est « non » : $f'''(0)=0$, donc le critère d'ordre 3 ne s'applique pas pour conclure à un point d'inflexion.`,
    r`**Étape 1 — Vérifier A et C.**
La proposition A est exactement le critère d'ordre 3 : si $f''(a)=0$ et $f'''(a)\neq0$, alors $(a\,;\,f(a))$ est un point d'inflexion. A est vraie. Dans le développement de Taylor-Young, le terme d'ordre 3 est bien $\dfrac{f'''(a)}{6}(x-a)^3$ : C est vraie.

**Étape 2 — Réfuter B.**
Lorsque $f''(a)=0$ et $f'''(a)=0$, le critère d'ordre 3 ne permet pas de conclure. Il peut y avoir un point d'inflexion, comme pour $f(x)=x^5$ en $0$ où $f''(x)=20x^3$ change de signe, ou ne pas y en avoir, comme pour $f(x)=x^4$. B est fausse.

**Étape 3 — Réfuter D.**
La fonction $f(x)=x|x|$ n'est pas deux fois dérivable en $0$ : le critère d'ordre 3, qui exige une dérivée troisième en $0$, ne s'applique pas directement. D est fausse. Les bonnes réponses sont A et C.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Si $f''(a)=0$ et $f'''(a)\neq0$, alors $(a\,;\,f(a))$ est un point d'inflexion. » et la proposition C : « Dans le développement de Taylor-Young à l'ordre 3, le terme d'ordre 3 est $\dfrac{f'''(a)}{6}(x-a)^3$. ».`,
    r`**Étape 1 — Calculer la dérivée seconde.**
Pour $f(x)=x^3$, on a $f'(x)=3x^2$ et $f''(x)=6x$.

**Étape 2 — Étudier le signe.**
La fonction $f''$ est strictement négative pour $x<0$ et strictement positive pour $x>0$. Elle change donc de signe en $0$, passant du signe moins au signe plus.

**Étape 3 — Conclure.**
Ce changement de signe signifie que la courbe passe de concave à convexe en $0$ : le point $(0\,;\,0)$ est un point d'inflexion. On retrouve aussi le critère d'ordre 3 avec $f''(0)=0$ et $f'''(0)=6\neq0$.

> **Conclusion.** La réponse est « oui » : $f''(x)=6x$ change de signe en $0$.`,
    r`**Étape 1 — Calculer la dérivée de f.**
Pour $f(x)=x|x|$, on a $f(x)=x^2$ si $x\geq0$ et $f(x)=-x^2$ si $x<0$. En $0$, le taux d'accroissement vaut $\dfrac{f(h)-f(0)}{h}=\dfrac{h|h|}{h}=|h|$, qui tend vers $0$ quand $h\to0$. Donc $f'(0)=0$.

**Étape 2 — Calculer la dérivée pour x non nul.**
Pour $x>0$, $f(x)=x^2$, donc $f'(x)=2x$ et $f''(x)=2$. Pour $x<0$, $f(x)=-x^2$, donc $f'(x)=-2x=2|x|$ et $f''(x)=-2$. Ainsi $f'(x)=2|x|$ pour tout réel $x$.

**Étape 3 — Étudier la dérivabilité seconde en 0.**
La fonction $f'$ vaut $2x$ à droite de $0$ et $-2x$ à gauche de $0$. Le taux d'accroissement de $f'$ en $0$ vaut $2$ à droite et $-2$ à gauche : il n'a pas de limite unique. Donc $f''(0)$ n'existe pas. Cependant $f''(x)$ change de signe en $0$, donc $(0\,;\,0)$ est bien un point d'inflexion. La bonne réponse est la proposition C.

> **Conclusion.** La bonne réponse est la proposition C : « $f''(0)$ n'existe pas, mais $(0\,;\,0)$ est un point d'inflexion. ».`,
    r`**Étape 1 — Calculer la dérivée de f.**
Pour $f(x)=x|x|$, on a $f(x)=x^2$ pour $x\geq0$ et $f(x)=-x^2$ pour $x<0$. En $0$, le taux d'accroissement vaut $|h|$, qui tend vers $0$, donc $f'(0)=0$.

**Étape 2 — Calculer f' sur chaque demi-axe.**
Pour $x>0$, $f'(x)=2x$. Pour $x<0$, $f'(x)=-2x$. Ainsi $f'(x)=2|x|$ pour tout réel $x$.

**Étape 3 — Dériver à droite en zéro.**
La dérivée à droite de $f'$ en $0$ est la limite de $\dfrac{f'(h)-f'(0)}{h}$ pour $h\to0^+$. Pour $h>0$, ce quotient vaut $\dfrac{2h-0}{h}=2$. La dérivée à droite demandée vaut donc $2$.

> **Conclusion.** La valeur demandée est $\boxed{2}$.`,
    r`**Étape 1 — Calculer f' et f''.**
Pour $f(x)=x|x|$, on a $f'(x)=2|x|$ pour tout réel $x$, avec $f'(0)=0$. Pour $x>0$, $f''(x)=2$ ; pour $x<0$, $f''(x)=-2$.

**Étape 2 — Étudier la dérivée seconde en 0.**
En $0$, le taux d'accroissement de $f'$ vaut $\dfrac{f'(h)-f'(0)}{h}=\dfrac{2|h|}{h}$. Il tend vers $2$ quand $h\to0^+$ et vers $-2$ quand $h\to0^-$.

**Étape 3 — Conclure.**
Les limites à droite et à gauche du taux d'accroissement sont différentes : $f'$ n'est pas dérivable en $0$, donc $f$ n'est pas deux fois dérivable en $0$.

> **Conclusion.** La réponse est « non » : $\dfrac{f'(h)-f'(0)}{h}$ tend vers $2$ à droite et vers $-2$ à gauche, donc $f''(0)$ n'existe pas.`,
    r`**Étape 1 — Vérifier A et B.**
En $0$, le taux d'accroissement de $f(x)=x|x|$ vaut $|h|$, qui tend vers $0$ : $f'(0)=0$. A est vraie. Pour $x>0$, $f(x)=x^2$ donne $f''(x)=2$ ; pour $x<0$, $f(x)=-x^2$ donne $f''(x)=-2$. B est vraie.

**Étape 2 — Vérifier C.**
La dérivée seconde change de signe en $0$ : négative à gauche, positive à droite. La courbe passe donc de concave à convexe en $0$, ce qui signifie que $(0\,;\,0)$ est un point d'inflexion. C est vraie.

**Étape 3 — Réfuter D.**
La fonction $f'$ n'est pas dérivable en $0$, car son taux d'accroissement tend vers $2$ à droite et vers $-2$ à gauche. Ainsi $f''(0)$ n'existe pas et ne vaut pas $0$. D est fausse. Les bonnes réponses sont A, B et C.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $f'(0)=0$. », la proposition B : « $f''(x)=2$ pour $x>0$ et $f''(x)=-2$ pour $x<0$. » et la proposition C : « $(0\,;\,0)$ est un point d'inflexion de la courbe. ».`,
    r`**Étape 1 — Vérifier A et C.**
Si $f''(a)=0$ et $f'''(a)\neq0$, le développement de Taylor-Young montre que $f''(x)=f'''(a)(x-a)+o(x-a)$, qui change de signe en $a$ : A est vraie. Si $f''(a)=0$ et $f'''(a)=0$, le critère d'ordre 3 ne permet pas de conclure, comme le montrent $x^4$ et $x^5$ en $0$ : C est vraie.

**Étape 2 — Vérifier D.**
La fonction $f(x)=x|x|$ fournit un point d'inflexion en $0$ alors que $f''(0)$ n'existe pas : la dérivée seconde n'est pas définie en $0$, mais elle change de signe. D est vraie.

**Étape 3 — Réfuter B.**
La condition $f''(a)=0$ ne suffit pas : pour $f(x)=x^4$, on a $f''(0)=0$ mais $f''(x)=12x^2\geq0$ ne change pas de signe, donc $(0\,;\,0)$ n'est pas un point d'inflexion. B est fausse. Les bonnes réponses sont A, C et D.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Si $f''(a)=0$ et $f'''(a)\neq0$, alors $f''$ change de signe en $a$. », la proposition C : « Si $f''(a)=0$ et $f'''(a)=0$, le critère d'ordre 3 ne permet pas de conclure. » et la proposition D : « Un point d'inflexion peut exister sans que $f''$ soit définie en ce point. ».`,
  ],
  "tle-derivation-convexite-p11-s5": [
    r`**Étape 1 — Poser la fonction auxiliaire.**
Pour $x\geq0$, posons $h(x)=\ln(1+x)-x+\dfrac{x^2}{2}$. On veut montrer $h(x)\geq0$. On a $h(0)=\ln1-0+0=0$.

**Étape 2 — Étudier la dérivée.**
Sur $[0\,;\,+\infty[$, $h$ est dérivable et $h'(x)=\dfrac{1}{1+x}-1+x=\dfrac{1-(1+x)+x(1+x)}{1+x}=\dfrac{x^2}{1+x}$. Le numérateur $x^2$ et le dénominateur $1+x$ sont positifs, donc $h'(x)\geq0$.

**Étape 3 — Conclure.**
La fonction $h$ est croissante sur $[0\,;\,+\infty[$ et $h(0)=0$, donc $h(x)\geq0$ pour tout $x\geq0$. Ainsi $\ln(1+x)\geq x-\dfrac{x^2}{2}$. La bonne réponse est la proposition A.

> **Conclusion.** La bonne réponse est la proposition A : « $x-\dfrac{x^2}{2}$ ».`,
    r`**Étape 1 — Remplacer x par zéro.**
La borne supérieure de l'encadrement de $\cos x$ est $B(x)=1-\dfrac{x^2}{2}+\dfrac{x^4}{24}$. En $x=0$, les deux termes en $x^2$ et $x^4$ s'annulent.

**Étape 2 — Calculer.**
On obtient $B(0)=1-\dfrac{0}{2}+\dfrac{0}{24}=1$. Cette valeur correspond bien à $\cos0=1$, les deux bornes de l'encadrement coïncident en $x=0$.

**Étape 3 — Conclure.**
La valeur demandée en $x=0$ est donc $1$.

> **Conclusion.** La valeur demandée est $\boxed{1}$.`,
    r`**Étape 1 — Poser la fonction auxiliaire.**
Pour $x\geq0$, posons $g(x)=x-\sin x$. On a $g(0)=0-0=0$, et $g$ est dérivable sur $[0\,;\,+\infty[$.

**Étape 2 — Calculer la dérivée.**
On a $g'(x)=1-\cos x$. Or $\cos x\leq1$ pour tout réel $x$, donc $1-\cos x\geq0$ pour tout $x\geq0$.

**Étape 3 — Conclure.**
La fonction $g$ est croissante sur $[0\,;\,+\infty[$ et $g(0)=0$, donc $g(x)\geq0$ pour tout $x\geq0$. On a bien $\sin x\leq x$.

> **Conclusion.** La réponse est « oui » : $x-\sin x$ est croissante et nulle en $0$, donc $\sin x\leq x$ pour $x\geq0$.`,
    r`**Étape 1 — Vérifier les trois encadrements.**
Les inégalités A, B et C sont les encadrements fins de référence pour $x\geq0$ : elles s'obtiennent en étudiant le signe de fonctions auxiliaires dont la dérivée est positive et qui s'annulent en $0$. A, B et C sont vraies.

**Étape 2 — Réfuter D.**
L'inégalité D affirme $\ln(1+x)\leq x-\dfrac{x^2}{2}$. Or l'encadrement de A donne au contraire $\ln(1+x)\geq x-\dfrac{x^2}{2}$, avec inégalité stricte pour $x>0$. Par exemple, pour $x=1$, $\ln2\approx0{,}693$ tandis que $1-\dfrac12=0{,}5$. D est fausse.

**Étape 3 — Conclure.**
Les inégalités vraies sont A, B et C.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $x-\dfrac{x^2}{2}\leq\ln(1+x)\leq x-\dfrac{x^2}{2}+\dfrac{x^3}{3}$ », la proposition B : « $x-\dfrac{x^3}{6}\leq\sin x\leq x$ » et la proposition C : « $1-\dfrac{x^2}{2}\leq\cos x\leq1-\dfrac{x^2}{2}+\dfrac{x^4}{24}$ ».`,
    r`**Étape 1 — Identifier la borne inférieure.**
L'encadrement de référence pour $x\geq0$ est $1-\dfrac{x^2}{2}\leq\cos x\leq1-\dfrac{x^2}{2}+\dfrac{x^4}{24}$. La borne inférieure est donc $1-\dfrac{x^2}{2}$.

**Étape 2 — Justifier cette minoration.**
Posons $g(x)=1-\dfrac{x^2}{2}-\cos x$. Alors $g'(x)=-x+\sin x\leq0$ car $\sin x\leq x$ pour $x\geq0$. La fonction $g$ est décroissante et $g(0)=0$, donc $g(x)\leq0$, soit $\cos x\geq1-\dfrac{x^2}{2}$.

**Étape 3 — Éliminer les autres propositions.**
Les expressions A, C et D ne sont pas les bornes inférieures de l'encadrement de $\cos x$. La bonne réponse est la proposition B.

> **Conclusion.** La bonne réponse est la proposition B : « $1-\dfrac{x^2}{2}$ ».`,
    r`**Étape 1 — Utiliser le sens de variation.**
Si $g(0)=0$ et si $g'(x)\geq0$ pour tout $x\geq0$, alors $g$ est croissante sur $[0\,;\,+\infty[$. Pour $x\geq0$, on a donc $g(x)\geq g(0)=0$.

**Étape 2 — Écarter les autres conditions.**
La condition $g'(x)\leq0$ donnerait $g(x)\leq0$. La condition $g(x)\leq0$ est justement le contraire de ce que l'on veut prouver. La condition $g''(x)\leq0$ ne donne pas le signe de $g$ sans information supplémentaire.

**Étape 3 — Conclure.**
La condition suffisante est $g'(x)\geq0$ sur $[0\,;\,+\infty[$. La bonne réponse est la proposition D.

> **Conclusion.** La bonne réponse est la proposition D : « $g'(x)\geq0$ sur $[0\,;\,+\infty[$ ».`,
    r`**Étape 1 — Dériver la fonction auxiliaire.**
Pour $g(x)=x-\dfrac{x^2}{2}+\dfrac{x^3}{3}-\ln(1+x)$, on a $g'(x)=1-x+x^2-\dfrac{1}{1+x}$.

**Étape 2 — Simplifier la dérivée.**
En réduisant au même dénominateur, $g'(x)=\dfrac{(1-x+x^2)(1+x)-1}{1+x}=\dfrac{1+x-x-x^2+x^2+x^3-1}{1+x}=\dfrac{x^3}{1+x}$.

**Étape 3 — Évaluer en 1.**
On remplace $x$ par $1$ : $g'(1)=\dfrac{1^3}{1+1}=\dfrac12=0{,}5$.

> **Conclusion.** La valeur demandée est $g'(1)=\boxed{0{,}5}$.`,
    r`**Étape 1 — Poser la fonction auxiliaire.**
Pour $x\geq0$, posons $h(x)=\ln(1+x)-x+\dfrac{x^2}{2}$. On a $h(0)=\ln1-0+0=0$.

**Étape 2 — Calculer la dérivée.**
Sur $[0\,;\,+\infty[$, $h'(x)=\dfrac{1}{1+x}-1+x$. En réduisant au même dénominateur, $h'(x)=\dfrac{x^2}{1+x}$. Comme $x^2\geq0$ et $1+x>0$, on a $h'(x)\geq0$.

**Étape 3 — Conclure.**
La fonction $h$ est croissante sur $[0\,;\,+\infty[$ et $h(0)=0$, donc $h(x)\geq0$ pour tout $x\geq0$. Ainsi $\ln(1+x)\geq x-\dfrac{x^2}{2}$.

> **Conclusion.** La réponse est « oui » : $h'(x)=\dfrac{x^2}{1+x}\geq0$ et $h(0)=0$, donc $x-\dfrac{x^2}{2}\leq\ln(1+x)$.`,
    r`**Étape 1 — Vérifier A.**
La fonction $x\mapsto x-\ln(1+x)$ a pour dérivée $1-\dfrac{1}{1+x}=\dfrac{x}{1+x}$, positive sur $]0\,;\,+\infty[$. A est vraie.

**Étape 2 — Vérifier B et D.**
Pour $B(x)=1-\dfrac{x^2}{2}+\dfrac{x^4}{24}-\cos x$, on a $B'(x)=-x+\dfrac{x^3}{6}+\sin x$. Or $\sin x\geq x-\dfrac{x^3}{6}$ pour $x\geq0$, donc $B'(x)\geq0$ : B est vraie. Pour $D(x)=x-\sin x$, on a $D'(x)=1-\cos x\geq0$ : D est vraie.

**Étape 3 — Réfuter C.**
Pour $C(x)=x-\dfrac{x^3}{6}-\sin x$, la dérivée vaut $C'(x)=1-\dfrac{x^2}{2}-\cos x$. En $x=2$, ona $C'(2)=1-2-\cos2\approx-1-(-0{,}416)=-0{,}584<0$. La dérivée n'est donc pas positive sur tout $]0\,;\,+\infty[$. C est fausse. Les bonnes réponses sont A, B et D.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $x-\ln(1+x)$ », la proposition B : « $1-\dfrac{x^2}{2}+\dfrac{x^4}{24}-\cos x$ » et la proposition D : « $x-\sin x$ ».`,
    r`**Étape 1 — Dériver la fonction.**
Pour $g(x)=x-\dfrac{x^2}{2}-\ln(1+x)$, on a $g'(x)=1-x-\dfrac{1}{1+x}$.

**Étape 2 — Remplacer x par 1.**
On obtient $g'(1)=1-1-\dfrac{1}{1+1}=0-\dfrac12=-\dfrac12=-0{,}5$.

**Étape 3 — Interpréter.**
Cette valeur négative signifie que la fonction $g$ est décroissante au voisinage de $1$. On peut aussi simplifier $g'(x)=\dfrac{(1-x)(1+x)-1}{1+x}=\dfrac{-x^2}{1+x}$, qui redonne bien $-\dfrac12$ en $x=1$.

> **Conclusion.** La valeur demandée est $g'(1)=\boxed{-0{,}5}$.`,
    r`**Étape 1 — Dériver la fonction auxiliaire.**
Pour $g(x)=x-\dfrac{x^2}{2}+\dfrac{x^3}{3}-\ln(1+x)$, on a $g'(x)=1-x+x^2-\dfrac{1}{1+x}$.

**Étape 2 — Réduire au même dénominateur.**
On écrit $g'(x)=\dfrac{(1-x+x^2)(1+x)-1}{1+x}$. En développant, $(1-x+x^2)(1+x)=1+x-x-x^2+x^2+x^3=1+x^3$. Donc $g'(x)=\dfrac{1+x^3-1}{1+x}=\dfrac{x^3}{1+x}$.

**Étape 3 — Conclure.**
La bonne réponse est la proposition A.

> **Conclusion.** La bonne réponse est la proposition A : « $\dfrac{x^3}{1+x}$ ».`,
    r`**Étape 1 — Utiliser la dérivée simplifiée.**
Pour $g(x)=x-\dfrac{x^2}{2}+\dfrac{x^3}{3}-\ln(1+x)$, on a montré que $g'(x)=\dfrac{x^3}{1+x}$ pour $x>-1$.

**Étape 2 — Remplacer x par 3.**
On obtient $g'(3)=\dfrac{3^3}{1+3}=\dfrac{27}{4}=6{,}75$.

**Étape 3 — Conclure.**
La dérivée en $3$ vaut donc $6{,}75$. Cette valeur positive confirme que la fonction auxiliaire est croissante sur $[0\,;\,+\infty[$.

> **Conclusion.** La valeur demandée est $g'(3)=\boxed{6{,}75}$.`,
    r`**Étape 1 — Poser la fonction auxiliaire.**
Pour $x\geq0$, posons $k(x)=1-\dfrac{x^2}{2}+\dfrac{x^4}{24}-\cos x$. On a $k(0)=1-0+0-1=0$.

**Étape 2 — Calculer la dérivée.**
On dérive : $k'(x)=-x+\dfrac{x^3}{6}+\sin x$. Or l'encadrement $\sin x\geq x-\dfrac{x^3}{6}$ pour $x\geq0$ donne $k'(x)\geq -x+\dfrac{x^3}{6}+x-\dfrac{x^3}{6}=0$.

**Étape 3 — Conclure.**
La fonction $k$ est croissante sur $[0\,;\,+\infty[$ et $k(0)=0$, donc $k(x)\geq0$ pour tout $x\geq0$. Ainsi $\cos x\leq1-\dfrac{x^2}{2}+\dfrac{x^4}{24}$.

> **Conclusion.** La réponse est « oui » : $k'(x)=-x+\dfrac{x^3}{6}+\sin x\geq0$ et $k(0)=0$, donc $\cos x\leq1-\dfrac{x^2}{2}+\dfrac{x^4}{24}$.`,
    r`**Étape 1 — Vérifier A et C.**
L'inégalité $\ln(1+x)\leq x-\dfrac{x^2}{2}+\dfrac{x^3}{3}$ est la majoration fine du logarithme, obtenue avec la fonction $g$ dont la dérivée vaut $\dfrac{x^3}{1+x}\geq0$ : A est vraie. L'inégalité $\cos x\leq1-\dfrac{x^2}{2}+\dfrac{x^4}{24}$ est la majoration fine du cosinus, obtenue avec $k'(x)\geq0$ : C est vraie.

**Étape 2 — Vérifier D.**
L'inégalité $\cos x\geq1-\dfrac{x^2}{2}$ est la minoration fine du cosinus : D est vraie. Elle s'obtient en étudiant $x\mapsto1-\dfrac{x^2}{2}-\cos x$, de dérivée $\sin x-x\leq0$.

**Étape 3 — Réfuter B.**
L'inégalité B affirme $\sin x\leq x-\dfrac{x^3}{6}$. Or l'encadrement de référence donne l'inégalité inverse : $\sin x\geq x-\dfrac{x^3}{6}$ pour $x\geq0$. Par exemple, pour $x=1$, $\sin1\approx0{,}841$ tandis que $1-\dfrac16\approx0{,}833$ : on a bien $\sin1>1-\dfrac16$. B est fausse. Les bonnes réponses sont A, C et D.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $\ln(1+x)\leq x-\dfrac{x^2}{2}+\dfrac{x^3}{3}$ », la proposition C : « $\cos x\leq1-\dfrac{x^2}{2}+\dfrac{x^4}{24}$ » et la proposition D : « $\cos x\geq1-\dfrac{x^2}{2}$ ».`,
    r`**Étape 1 — Utiliser la dérivée de g.**
Pour $g(x)=x-\dfrac{x^2}{2}+\dfrac{x^3}{3}-\ln(1+x)$, on a $g'(x)=\dfrac{x^3}{1+x}$ pour $x>-1$.

**Étape 2 — Étudier le signe sur les positifs.**
Pour $x\geq0$, le numérateur $x^3$ est positif ou nul et le dénominateur $1+x$ est strictement positif. Donc $g'(x)\geq0$ pour tout $x\geq0$.

**Étape 3 — Conclure.**
La fonction $g$ est croissante sur $[0\,;\,+\infty[$. On peut même préciser qu'elle est strictement croissante sur cet intervalle, car $g'(x)>0$ pour $x>0$.

> **Conclusion.** La réponse est « oui » : $g'(x)=\dfrac{x^3}{1+x}\geq0$ sur $[0\,;\,+\infty[$, donc $g$ est croissante sur cet intervalle.`,
    r`**Étape 1 — Utiliser la dérivée de g.**
Pour $g(x)=x-\dfrac{x^2}{2}+\dfrac{x^3}{3}-\ln(1+x)$, on a $g'(x)=\dfrac{x^3}{1+x}$. Pour $x>0$, $g'(x)>0$ : la fonction $g$ est strictement croissante sur $[0\,;\,+\infty[$.

**Étape 2 — Calculer la valeur en zéro.**
On a $g(0)=0-\dfrac{0}{2}+\dfrac{0}{3}-\ln1=0$. Comme $g$ est strictement croissante et que $g(0)=0$, on a $g(x)>0$ pour tout $x>0$.

**Étape 3 — Conclure.**
La fonction $g$ est donc positive ou nulle sur $[0\,;\,+\infty[$, et strictement positive sur $]0\,;\,+\infty[$. La bonne réponse est la proposition C.

> **Conclusion.** La bonne réponse est la proposition C : « Il est positif ou nul. ».`,
    r`**Étape 1 — Calculer la dérivée première.**
Pour $g(x)=x-\dfrac{x^2}{2}+\dfrac{x^3}{3}-\ln(1+x)$, on a $g'(x)=\dfrac{x^3}{1+x}$.

**Étape 2 — Dériver une seconde fois.**
En appliquant la règle du quotient, $g''(x)=\dfrac{3x^2(1+x)-x^3}{(1+x)^2}=\dfrac{3x^2+2x^3}{(1+x)^2}=\dfrac{x^2(3+2x)}{(1+x)^2}$.

**Étape 3 — Évaluer en 1.**
On obtient $g''(1)=\dfrac{1^2(3+2)}{(1+1)^2}=\dfrac54=1{,}25$. La dérivée seconde est positive en $1$, ce qui est cohérent avec la croissance de $g'$ au voisinage de $1$.

> **Conclusion.** La valeur demandée est $g''(1)=\boxed{1{,}25}$.`,
    r`**Étape 1 — Poser la fonction auxiliaire.**
Pour $x\geq0$, posons $h(x)=x-\sin x$. On a $h(0)=0-0=0$.

**Étape 2 — Calculer la dérivée.**
On a $h'(x)=1-\cos x$. Comme $\cos x\leq1$ pour tout réel $x$, on a $h'(x)\geq0$ pour tout $x\geq0$. La fonction $h$ est donc croissante sur $[0\,;\,+\infty[$.

**Étape 3 — Conclure.**
Comme $h$ est croissante et $h(0)=0$, on a $h(x)\geq0$ pour tout $x\geq0$, soit $x-\sin x\geq0$. La fonction $x\mapsto x-\sin x$ est bien croissante sur $[0\,;\,+\infty[$.

> **Conclusion.** La réponse est « oui » : $(x-\sin x)'=1-\cos x\geq0$ pour tout $x\geq0$.`,
    r`**Étape 1 — Vérifier A et B.**
L'inégalité $\ln(1+x)\geq x-\dfrac{x^2}{2}$ est la minoration fine du logarithme, obtenue avec $h'(x)=\dfrac{x^2}{1+x}\geq0$ et $h(0)=0$. A est vraie. L'inégalité $\sin x\geq x-\dfrac{x^3}{6}$ est la minoration fine du sinus, obtenue en étudiant $x-\dfrac{x^3}{6}-\sin x$, dont la dérivée est $1-\dfrac{x^2}{2}-\cos x$ et qui est croissante sur $[0\,;\,+\infty[$ par la minoration du cosinus. B est vraie.

**Étape 2 — Vérifier C.**
L'inégalité $\cos x\geq1-\dfrac{x^2}{2}$ est la minoration fine du cosinus, obtenue avec $g'(x)=\sin x-x\leq0$ et $g(0)=0$. C est vraie.

**Étape 3 — Réfuter D.**
L'inégalité $\ln(1+x)\geq x$ est fausse pour $x>0$ : par exemple, pour $x=1$, $\ln2\approx0{,}693<1$. En réalité, on sait que $\ln(1+x)\leq x$ pour $x\geq-1$. D est fausse. Les bonnes réponses sont A, B et C.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Pour $x\geq0$, $\ln(1+x)\geq x-\dfrac{x^2}{2}$. », la proposition B : « Pour $x\geq0$, $\sin x\geq x-\dfrac{x^3}{6}$. » et la proposition C : « Pour $x\geq0$, $\cos x\geq1-\dfrac{x^2}{2}$. ».`,
    r`**Étape 1 — Vérifier A, C et D.**
La fonction $x-\ln(1+x)$ a pour dérivée $\dfrac{x}{1+x}\geq0$ sur $[0\,;\,+\infty[$ : elle est croissante. A est vraie. La fonction $g(x)=x-\dfrac{x^2}{2}+\dfrac{x^3}{3}-\ln(1+x)$ a pour dérivée $\dfrac{x^3}{1+x}$ : C est vraie. Enfin, $\sin x\leq x$ pour $x\geq0$ s'obtient car $x-\sin x$ est croissante et nulle en $0$ : D est vraie.

**Étape 2 — Réfuter B.**
Pour $h(x)=1-\dfrac{x^2}{2}-\cos x$, la dérivée vaut $h'(x)=-x+\sin x$. Or $\sin x\leq x$ pour $x\geq0$, donc $h'(x)\leq0$ : la fonction $h$ est décroissante, et non croissante, sur $[0\,;\,+\infty[$. B est fausse.

**Étape 3 — Conclure.**
Les affirmations vraies sont A, C et D.

> **Conclusion.** Les bonnes réponses sont la proposition A : « La fonction $x\mapsto x-\ln(1+x)$ est croissante sur $[0\,;\,+\infty[$. », la proposition C : « La fonction $x\mapsto x-\dfrac{x^2}{2}+\dfrac{x^3}{3}-\ln(1+x)$ a pour dérivée $\dfrac{x^3}{1+x}$. » et la proposition D : « Pour $x\geq0$, $\sin x\leq x$. ».`,
  ],
  "tle-derivation-convexite-p11-s6": [
    r`**Étape 1 — Utiliser l'inégalité des tangentes.**
Si $f$ est convexe et dérivable sur $I$, alors pour tous $x,c\in I$, $f(x)\geq f(c)+f'(c)(x-c)$. Si de plus $f'(c)=0$, cette inégalité devient $f(x)\geq f(c)$ pour tout $x\in I$ : $f(c)$ est le minimum global.

**Étape 2 — Prouver la réciproque.**
Si $f(c)$ est le minimum global et si $c$ est intérieur à $I$, alors $f$ admet un minimum local en $c$. Comme $f$ est dérivable en $c$, le théorème de Fermat donne $f'(c)=0$.

**Étape 3 — Conclure.**
Pour $c$ intérieur à $I$, l'égalité $f'(c)=0$ est donc équivalente au fait que $f(c)$ est le minimum global. La bonne réponse est la proposition B.

> **Conclusion.** La bonne réponse est la proposition B : « $f'(c)=0$ ».`,
    r`**Étape 1 — Étudier la convexité et la dérivée.**
Pour $f(x)=x+\dfrac{1}{x}$ sur $]0\,;\,+\infty[$, on a $f''(x)=\dfrac{2}{x^3}>0$ : $f$ est strictement convexe. Sa dérivée vaut $f'(x)=1-\dfrac{1}{x^2}$.

**Étape 2 — Chercher le point critique.**
On résout $f'(x)=0$ : $1-\dfrac{1}{x^2}=0$, soit $x^2=1$ et $x=1$ puisque $x>0$. Comme $1$ est intérieur à $]0\,;\,+\infty[$, le critère de convexité montre que $f(1)$ est le minimum global.

**Étape 3 — Calculer la valeur minimale.**
On a $f(1)=1+\dfrac11=2$. On peut aussi appliquer l'inégalité arithmético-géométrique : $x+\dfrac1x\geq2\sqrt{x\times\dfrac1x}=2$, avec égalité en $x=1$.

> **Conclusion.** La valeur minimale est $\boxed{2}$.`,
    r`**Étape 1 — Étudier les variations.**
Pour $f(x)=x^2$ sur $[1\,;\,2]$, on a $f'(x)=2x>0$ pour tout $x\in[1\,;\,2]$. La fonction $f$ est donc strictement croissante sur $[1\,;\,2]$.

**Étape 2 — Localiser le minimum.**
Une fonction croissante atteint son minimum à la borne de gauche de l'intervalle. Le minimum est donc $f(1)=1$, atteint en $x=1$, et non en $x=2$.

**Étape 3 — Conclure.**
L'affirmation proposée est fausse : le minimum n'est pas atteint en $2$. On note que $f'(1)=2\neq0$, ce qui illustre le fait que le critère $f'(c)=0$ ne s'applique pas aux bornes.

> **Conclusion.** La réponse est « non » : $f$ est croissante sur $[1\,;\,2]$, donc son minimum est atteint en $1$ et vaut $1$.`,
    r`**Étape 1 — Vérifier les trois conditions.**
Le critère affirme que si $f$ est convexe sur $I$, si $c$ est intérieur à $I$ et si $f'(c)=0$, alors $f(c)$ est le minimum global de $f$ sur $I$. Les propositions A, B et C sont donc les hypothèses du critère.

**Étape 2 — Écarter la borne.**
La condition « $c$ est une borne de $I$ » n'est pas une hypothèse du critère : au contraire, le critère exige que $c$ soit intérieur à $I$. La proposition D est incorrecte.

**Étape 3 — Conclure.**
Les conditions qui font partie des hypothèses sont A, B et C.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $f$ est convexe sur $I$ », la proposition B : « $c$ est intérieur à $I$ » et la proposition C : « $f'(c)=0$ ».`,
    r`**Étape 1 — Rappeler la position par rapport à la tangente.**
Pour $f$ convexe et dérivable sur $I$, la courbe est située au-dessus de chacune de ses tangentes. La tangente en $c$ a pour équation $y=f(c)+f'(c)(x-c)$.

**Étape 2 — Traduire graphiquement.**
La courbe étant au-dessus de la tangente, l'ordonnée du point de la courbe est supérieure ou égale à l'ordonnée correspondante de la tangente : $f(x)\geq f(c)+f'(c)(x-c)$ pour tout $x\in I$.

**Étape 3 — Éliminer les autres propositions.**
Les propositions A et B sont fausses en général, et D est trop faible pour traduire l'inégalité des tangentes en tout point. La bonne réponse est la proposition C.

> **Conclusion.** La bonne réponse est la proposition C : « $f(x)\geq f(c)+f'(c)(x-c)$ ».`,
    r`**Étape 1 — Calculer la dérivée.**
Pour $f(x)=x+\dfrac{1}{x}$ sur $]0\,;\,+\infty[$, on a $f'(x)=1-\dfrac{1}{x^2}$.

**Étape 2 — Résoudre l'équation f'(x) égale zéro.**
On résout $1-\dfrac{1}{x^2}=0$, ce qui donne $x^2=1$. Comme $x>0$, la seule solution est $x=1$.

**Étape 3 — Vérifier qu'il s'agit d'un minimum global.**
La dérivée seconde vaut $f''(x)=\dfrac{2}{x^3}>0$, donc $f$ est convexe sur $]0\,;\,+\infty[$. Le point $1$ est intérieur à cet intervalle et $f'(1)=0$ : le critère de convexité assure que $f(1)$ est le minimum global. La bonne réponse est la proposition D.

> **Conclusion.** La bonne réponse est la proposition D : « $x=1$ ».`,
    r`**Étape 1 — Utiliser la convexité.**
Pour $f(x)=x+\dfrac{9}{x}$ sur $]0\,;\,+\infty[$, on a $f''(x)=\dfrac{18}{x^3}>0$, donc $f$ est strictement convexe. Sa dérivée vaut $f'(x)=1-\dfrac{9}{x^2}$.

**Étape 2 — Trouver le point critique.**
On résout $f'(x)=0$ : $1-\dfrac{9}{x^2}=0$, soit $x^2=9$, donc $x=3$ car $x>0$. Ce point est intérieur à l'intervalle, donc $f(3)$ est le minimum global.

**Étape 3 — Calculer la valeur minimale.**
On obtient $f(3)=3+\dfrac93=3+3=6$. L'inégalité $x+\dfrac{9}{x}\geq2\sqrt9=6$ redonne le même résultat, avec égalité en $x=3$.

> **Conclusion.** La valeur minimale est $\boxed{6}$.`,
    r`**Étape 1 — Utiliser l'inégalité des tangentes.**
Si $f$ est convexe et dérivable sur $I$ et si $c$ est intérieur à $I$ avec $f'(c)=0$, alors l'inégalité des tangentes donne $f(x)\geq f(c)+f'(c)(x-c)=f(c)$ pour tout $x\in I$.

**Étape 2 — Vérifier que c'est un minimum global.**
L'inégalité $f(x)\geq f(c)$ valable pour tout $x\in I$ signifie exactement que $f(c)$ est la plus petite valeur de $f$ sur $I$, donc le minimum global de $f$ sur $I$.

**Étape 3 — Conclure.**
L'affirmation est vraie sous les hypothèses de convexité, de dérivabilité et d'intériorité du point $c$.

> **Conclusion.** La réponse est « oui » : l'inégalité des tangentes donne $f(x)\geq f(c)+f'(c)(x-c)=f(c)$ pour tout $x\in I$.`,
    r`**Étape 1 — Vérifier A et B.**
L'inégalité des tangentes pour une fonction convexe et dérivable est exactement $f(x)\geq f(c)+f'(c)(x-c)$ : A est vraie. Si de plus $f'(c)=0$ avec $c$ intérieur à $I$, cette inégalité devient $f(x)\geq f(c)$ pour tout $x\in I$, donc $f(c)$ est le minimum global : B est vraie.

**Étape 2 — Réfuter C.**
Le critère ne s'applique pas aux bornes. Par exemple, $f(x)=x^2$ est convexe et dérivable sur $[1\,;\,2]$, son minimum global est atteint en la borne $1$, mais $f'(1)=2\neq0$. C est fausse.

**Étape 3 — Réfuter D.**
Pour une fonction convexe, la courbe est au-dessus de ses tangentes, et non en dessous : elle est située dans le demi-plan supérieur délimité par chaque tangente. D est fausse. Les bonnes réponses sont A et B.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Si $f$ est convexe et dérivable sur $I$, alors $f(x)\geq f(c)+f'(c)(x-c)$ pour tous $x,c\in I$. » et la proposition B : « Si $f$ est convexe et dérivable sur $I$ et si $f'(c)=0$ avec $c$ intérieur à $I$, alors $f(c)$ est le minimum global de $f$ sur $I$. ».`,
    r`**Étape 1 — Calculer la dérivée.**
Pour $f(x)=x^2-4x+1$, on a $f'(x)=2x-4$ et $f''(x)=2>0$. La fonction $f$ est donc convexe sur $\mathbb{R}$.

**Étape 2 — Chercher le point critique.**
On résout $f'(x)=0$ : $2x-4=0$, donc $x=2$. Comme $2$ est intérieur à $\mathbb{R}$ et que $f$ est convexe, $f(2)$ est le minimum global.

**Étape 3 — Calculer la valeur minimale.**
On remplace $x$ par $2$ : $f(2)=2^2-4\times2+1=4-8+1=-3$. On peut vérifier en écrivant $f(x)=(x-2)^2-3\geq-3$.

> **Conclusion.** La valeur minimale est $\boxed{-3}$.`,
    r`**Étape 1 — Calculer la dérivée et la dérivée seconde.**
Pour $f(x)=x^2-6x+5$, on a $f'(x)=2x-6$ et $f''(x)=2>0$. La fonction $f$ est donc strictement convexe sur $\mathbb{R}$.

**Étape 2 — Trouver le point critique.**
On résout $f'(x)=0$ : $2x-6=0$, donc $x=3$. Ce point est intérieur à $\mathbb{R}$ ; par le critère de convexité, $f(3)$ est le minimum global.

**Étape 3 — Calculer la valeur minimale.**
On obtient $f(3)=3^2-6\times3+5=9-18+5=-4$. On peut aussi écrire $f(x)=(x-3)^2-4\geq-4$, ce qui confirme le résultat. La bonne réponse est la proposition A.

> **Conclusion.** La bonne réponse est la proposition A : « $-4$ ».`,
    r`**Étape 1 — Calculer la dérivée.**
Pour $f(x)=x^2+2x$ sur $\mathbb{R}$, on a $f'(x)=2x+2$ et $f''(x)=2>0$. La fonction $f$ est convexe sur $\mathbb{R}$.

**Étape 2 — Trouver le point critique.**
On résout $2x+2=0$, ce qui donne $x=-1$. Ce point est intérieur à $\mathbb{R}$ et $f'(-1)=0$ : le critère de convexité assure que $f(-1)$ est le minimum global.

**Étape 3 — Calculer la valeur minimale.**
On obtient $f(-1)=(-1)^2+2\times(-1)=1-2=-1$. On vérifie aussi que $f(x)=(x+1)^2-1\geq-1$ pour tout réel $x$.

> **Conclusion.** La valeur minimale est $\boxed{-1}$.`,
    r`**Étape 1 — Vérifier les hypothèses du critère.**
La fonction $f(x)=x^2$ est dérivable et convexe sur $[1\,;\,2]$, car $f''(x)=2>0$. En revanche, le point $1$ est une borne de l'intervalle, et non un point intérieur.

**Étape 2 — Calculer la dérivée en 1.**
On a $f'(x)=2x$, donc $f'(1)=2\neq0$. La condition $f'(1)=0$ n'est donc pas satisfaite, ce qui ne contredit pas le critère : celui-ci ne s'applique qu'aux points intérieurs.

**Étape 3 — Conclure.**
La fonction $f$ est strictement croissante sur $[1\,;\,2]$, donc son minimum global est bien atteint en la borne $1$, où $f'(1)=2\neq0$. L'affirmation est vraie.

> **Conclusion.** La réponse est « oui » : $f$ est croissante sur $[1\,;\,2]$, son minimum est atteint en $1$ et $f'(1)=2\neq0$.`,
    r`**Étape 1 — Vérifier A.**
Pour $a>0$ et $x>0$, l'inégalité arithmético-géométrique appliquée à $x$ et $\dfrac{a}{x}$ donne $x+\dfrac{a}{x}\geq2\sqrt{x\times\dfrac{a}{x}}=2\sqrt a$. A est vraie.

**Étape 2 — Vérifier B et C.**
La fonction $x\mapsto x+\dfrac{a}{x}$ a pour dérivée $1-\dfrac{a}{x^2}$, qui s'annule en $x=\sqrt a$. Sa dérivée seconde $\dfrac{2a}{x^3}$ est positive, donc ce point donne le minimum global : B est vraie. Pour $a=1$, on obtient $x+\dfrac1x\geq2$, avec égalité si et seulement si $x=\dfrac1x$, soit $x=1$ puisque $x>0$ : C est vraie.

**Étape 3 — Réfuter D.**
L'inégalité $x+\dfrac1x\leq2$ est fausse pour $x>0$ : par exemple, pour $x=2$, on a $2+\dfrac12=2{,}5>2$. D est fausse. Les bonnes réponses sont A, B et C.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Pour $a>0$ et $x>0$, $x+\dfrac{a}{x}\geq2\sqrt a$. », la proposition B : « Pour $a>0$, le minimum de $x+\dfrac{a}{x}$ sur $]0\,;\,+\infty[$ est atteint en $x=\sqrt a$. » et la proposition C : « Pour $x>0$, $x+\dfrac{1}{x}\geq2$ avec égalité si et seulement si $x=1$. ».`,
    r`**Étape 1 — Utiliser le théorème de Fermat.**
Si $f(c)$ est le minimum global de $f$ sur l'intervalle ouvert $I$ et si $c\in I$, alors $c$ est un point intérieur à $I$. La fonction $f$ admet donc un minimum local en $c$.

**Étape 2 — Appliquer la dérivabilité.**
Comme $f$ est dérivable en $c$, le théorème de Fermat affirme que la dérivée s'annule en un extremum local intérieur : $f'(c)=0$.

**Étape 3 — Conclure.**
La condition $f'(c)=0$ est donc bien nécessaire lorsque le minimum global est atteint en un point intérieur d'un intervalle ouvert. C'est la réciproque du critère de convexité.

> **Conclusion.** La réponse est « oui » : un minimum global atteint en un point intérieur $c$ d'un intervalle ouvert vérifie $f'(c)=0$ par le théorème de Fermat.`,
    r`**Étape 1 — Utiliser l'inégalité des tangentes.**
Pour $f$ convexe et dérivable sur $I$ et $c$ intérieur à $I$, l'inégalité des tangentes donne $f(x)\geq f(c)+f'(c)(x-c)$ pour tout $x\in I$. Si $f'(c)=0$, alors $f(x)\geq f(c)$ pour tout $x\in I$ : $f(c)$ est le minimum global.

**Étape 2 — Prouver la réciproque.**
Si $f(c)$ est le minimum global et si $c$ est intérieur à $I$, alors $f$ admet un minimum local en $c$. Par le théorème de Fermat, puisque $f$ est dérivable en $c$, on a $f'(c)=0$.

**Étape 3 — Éliminer les autres propositions.**
Les conditions $f(c)=0$, $f''(c)=0$ ou $f'(c)>0$ ne caractérisent pas le minimum global. La bonne réponse est la proposition C.

> **Conclusion.** La bonne réponse est la proposition C : « $f'(c)=0$ ».`,
    r`**Étape 1 — Calculer la dérivée.**
Pour $f(x)=x^2+\dfrac{16}{x}$ sur $]0\,;\,+\infty[$, on a $f'(x)=2x-\dfrac{16}{x^2}$.

**Étape 2 — Trouver le point critique.**
On résout $2x-\dfrac{16}{x^2}=0$, soit $2x^3=16$ et $x^3=8$. La seule solution réelle est $x=2$, qui est bien intérieur à $]0\,;\,+\infty[$.

**Étape 3 — Vérifier et calculer le minimum.**
On a $f''(x)=2+\dfrac{32}{x^3}>0$, donc $f$ est convexe et $f(2)$ est le minimum global. On calcule $f(2)=2^2+\dfrac{16}{2}=4+8=12$.

> **Conclusion.** La valeur minimale est $\boxed{12}$.`,
    r`**Étape 1 — Étudier les variations.**
Pour $f(x)=x^2$ sur $I=]1\,;\,+\infty[$, on a $f'(x)=2x>0$ pour tout $x>1$. La fonction $f$ est donc strictement croissante sur $I$.

**Étape 2 — Analyser la borne inférieure.**
La fonction $f$ est minorée par $1$ sur $I$, et $f(x)$ s'approche de $1$ quand $x$ tend vers $1$ par valeurs supérieures. Cependant, le point $1$ n'appartient pas à $I$ : la valeur $1$ n'est jamais atteinte.

**Étape 3 — Conclure.**
Il n'existe donc aucun réel $c\in I$ tel que $f(c)\leq f(x)$ pour tout $x\in I$. La fonction $f$ n'admet pas de minimum global sur $I$.

> **Conclusion.** La réponse est « non » : $f(x)=x^2$ est strictement croissante sur $]1\,;\,+\infty[$, donc sa borne inférieure $1$ n'est pas atteinte.`,
    r`**Étape 1 — Vérifier A et C.**
Si $f$ est convexe et dérivable sur $I$ et si $f'(c)=0$ avec $c$ intérieur à $I$, l'inégalité des tangentes donne $f(x)\geq f(c)$ pour tout $x\in I$ : A est vraie. Pour $f(x)=x^2-4x+1$, on a $f'(x)=2x-4$, qui s'annule en $2$, et $f(2)=4-8+1=-3$. La convexité de $f$ assure que c'est le minimum global : C est vraie.

**Étape 2 — Vérifier D.**
Pour $a>0$, la fonction $x\mapsto x+\dfrac{a}{x}$ est convexe sur $]0\,;\,+\infty[$ et sa dérivée $1-\dfrac{a}{x^2}$ s'annule en $x=\sqrt a$, qui est intérieur à l'intervalle. Le minimum global vaut $\sqrt a+\dfrac{a}{\sqrt a}=2\sqrt a$ : D est vraie.

**Étape 3 — Réfuter B.**
Lorsque $c$ est une borne de $I$, la condition $f'(c)=0$ n'est pas nécessaire : pour $f(x)=x^2$ sur $[1\,;\,2]$, le minimum global est atteint en $1$ alors que $f'(1)=2\neq0$. B est fausse. Les bonnes réponses sont A, C et D.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Si $f$ est convexe et dérivable sur $I$ et si $f'(c)=0$ avec $c$ intérieur à $I$, alors $f(x)\geq f(c)$ pour tout $x\in I$. », la proposition C : « Pour $f(x)=x^2-4x+1$ sur $\mathbb{R}$, le minimum global est atteint en $x=2$ et vaut $-3$. » et la proposition D : « La fonction $x\mapsto x+\dfrac{a}{x}$ pour $a>0$ admet un minimum global sur $]0\,;\,+\infty[$, égal à $2\sqrt a$. ».`,
    r`**Étape 1 — Vérifier A et B.**
Si $f$ est convexe et dérivable sur l'intervalle ouvert $I$ et s'il existe $c\in I$ avec $f'(c)=0$, alors $c$ est intérieur à $I$ et l'inégalité des tangentes donne $f(x)\geq f(c)$ pour tout $x\in I$ : A est vraie. Si $f(c)$ est le minimum global avec $c$ intérieur à $I$, le théorème de Fermat donne $f'(c)=0$ : B est vraie.

**Étape 2 — Vérifier D.**
Pour $f(x)=x^2$ sur $[1\,;\,2]$, on a $f'(x)=2x>0$ : la fonction est strictement croissante. Son minimum global est donc atteint en la borne $1$, et $f'(1)=2\neq0$. D est vraie.

**Étape 3 — Réfuter C.**
Lorsque $c$ est une borne de $I$, le minimum global n'est pas nécessairement atteint en $c$. Par exemple, pour $f(x)=x^2$ sur $[1\,;\,2]$, le minimum est atteint en la borne $1$, mais pour $f(x)=x^2$ sur $[-2\,;\,-1]$, il est atteint en $-1$ et non en la borne gauche $-2$. C est fausse. Les bonnes réponses sont A, B et D.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Si $f$ est convexe et dérivable sur un intervalle ouvert $I$ et s'il existe $c\in I$ tel que $f'(c)=0$, alors $f(c)$ est le minimum global de $f$ sur $I$. », la proposition B : « Si $f$ est convexe et dérivable sur $I$ et si $f(c)$ est le minimum global avec $c$ intérieur à $I$, alors $f'(c)=0$. » et la proposition D : « Pour $f(x)=x^2$ sur $[1\,;\,2]$, le minimum global est atteint en $1$ et $f'(1)=2\neq0$. ».`,
  ],
  "tle-exponentielle-p10-s2": [
    r`**Étape 1 — Dériver la fonction.**
On a $f(x)=\mathrm{e}^x-x$, définie et dérivable sur $\mathbb{R}$, avec $f'(x)=\mathrm{e}^x-1$.

**Étape 2 — Étudier les variations.**
$f'(x)=0$ équivaut à $\mathrm{e}^x=1$, soit $x=0$. Pour $x<0$, $f'(x)<0$ et $f$ décroît ; pour $x>0$, $f'(x)>0$ et $f$ croît. Le minimum est donc atteint en $x=0$.

**Étape 3 — Calculer le minimum.**
On obtient $f(0)=\mathrm{e}^0-0=1$. Ce résultat équivaut à l'inégalité classique $\mathrm{e}^x\ge1+x$.

> **Conclusion.** La valeur cherchée est $\boxed{1}$.`,
    r`**Étape 1 — Étudier la fonction auxiliaire.**
Posons $h(x)=\mathrm{e}^x-1-x$. La fonction $h$ est dérivable sur $\mathbb{R}$ et $h'(x)=\mathrm{e}^x-1$.

**Étape 2 — Dresser le signe de $h'$.**
$h'(x)\ge0$ équivaut à $x\ge0$. Ainsi $h$ décroît sur $]-\infty;0]$ et croît sur $[0;+\infty[$. Son minimum est $h(0)=\mathrm{e}^0-1-0=0$.

**Étape 3 — Conclure.**
On a donc $h(x)\ge0$ pour tout réel $x$, soit $\mathrm{e}^x\ge1+x$. Cela correspond à la proposition B. Les autres propositions sont fausses, par exemple en $x=0$ pour la proposition D.

> **Conclusion.** La bonne réponse est la proposition B : « $\mathrm{e}^x\ge1+x$ ».`,
    r`**Étape 1 — Poser la fonction différence.**
Pour étudier l'inégalité $\mathrm{e}^x\ge1+x$, on pose $h(x)=\mathrm{e}^x-1-x$, dérivable sur $\mathbb{R}$.

**Étape 2 — Étudier $h$.**
On a $h'(x)=\mathrm{e}^x-1$, négatif pour $x<0$ et positif pour $x>0$. La fonction $h$ atteint donc son minimum en $0$, et $h(0)=0$.

**Étape 3 — Conclure.**
Ainsi $h(x)\ge0$ pour tout réel $x$, ce qui donne $\mathrm{e}^x\ge1+x$. L'inégalité proposée est vraie, la réponse est positive. On peut vérifier qu'il y a égalité uniquement en $x=0$.

> **Conclusion.** La réponse est « oui » : on a bien $\mathrm{e}^x\ge1+x$ pour tout réel $x$.`,
    r`**Étape 1 — Se ramener à une étude de fonction.**
L'équation $\mathrm{e}^x=1+x$ équivaut à $\mathrm{e}^x-1-x=0$. Posons $h(x)=\mathrm{e}^x-1-x$.

**Étape 2 — Étudier $h$.**
On a $h'(x)=\mathrm{e}^x-1$. La fonction $h$ décroît sur $]-\infty;0]$ et croît sur $[0;+\infty[$, donc elle atteint son minimum en $0$, avec $h(0)=\mathrm{e}^0-1-0=0$.

**Étape 3 — Conclure.**
Comme $h(x)\ge h(0)=0$ pour tout réel $x$, l'équation $h(x)=0$ a pour unique solution $x=0$.

> **Conclusion.** La valeur cherchée est $\boxed{0}$.`,
    r`**Étape 1 — Étudier la fonction différence.**
Posons $h(x)=\mathrm{e}^x-1-x$. L'égalité $\mathrm{e}^x=1+x$ équivaut à $h(x)=0$.

**Étape 2 — Déterminer le minimum de $h$.**
On a $h'(x)=\mathrm{e}^x-1$, qui s'annule en $0$ en changeant de signe. Le minimum de $h$ vaut $h(0)=\mathrm{e}^0-1-0=0$.

**Étape 3 — Conclure.**
L'égalité $h(x)=0$ n'est atteinte qu'au point où $h$ atteint son minimum, c'est-à-dire en $x=0$. Cela correspond à la proposition B.

> **Conclusion.** La bonne réponse est la proposition B : « $x=0$ ».`,
    r`**Étape 1 — Remplacer $x$ par $0$.**
On considère l'expression $\mathrm{e}^x+\mathrm{e}^{-x}$. En remplaçant $x$ par $0$, on obtient $\mathrm{e}^0+\mathrm{e}^{-0}$.

**Étape 2 — Calculer.**
Comme $\mathrm{e}^0=1$ et $\mathrm{e}^{-0}=1$, on trouve $1+1=2$. Cette valeur est le minimum de $x\mapsto\mathrm{e}^x+\mathrm{e}^{-x}$ sur $\mathbb{R}$.

**Étape 3 — Conclure.**
La valeur cherchée est $2$.

> **Conclusion.** La valeur cherchée est $\boxed{2}$.`,
    r`**Étape 1 — Étudier la fonction $\varphi$.**
Pour $x\ge0$, posons $\varphi(x)=\mathrm{e}^x-1-x-\frac{x^2}{2}$. On a $\varphi'(x)=\mathrm{e}^x-1-x$.

**Étape 2 — Utiliser l'inégalité d'ordre $1$.**
D'après l'inégalité classique $\mathrm{e}^x\ge1+x$, on a $\varphi'(x)\ge0$. La fonction $\varphi$ est donc croissante sur $[0;+\infty[$.

**Étape 3 — Conclure.**
Comme $\varphi(0)=0$, on obtient $\varphi(x)\ge0$ pour tout $x\ge0$, soit $\mathrm{e}^x\ge1+x+\frac{x^2}{2}$. Cela correspond à la proposition C.

> **Conclusion.** La bonne réponse est la proposition C : « $\mathrm{e}^x\ge1+x+\frac{x^2}{2}$ ».`,
    r`**Étape 1 — Utiliser l'inégalité $\mathrm{e}^u\ge1+u$.**
Pour $x<1$, on a $1-x>0$. Posons $u=-x$ dans l'inégalité $\mathrm{e}^u\ge1+u$ : on obtient $\mathrm{e}^{-x}\ge1-x$.

**Étape 2 — Passer à l'inverse.**
Comme $\mathrm{e}^{-x}\ge1-x>0$, on peut inverser les deux membres positifs : $\frac{1}{\mathrm{e}^{-x}}\le\frac{1}{1-x}$. Or $\frac{1}{\mathrm{e}^{-x}}=\mathrm{e}^x$.

**Étape 3 — Conclure.**
On obtient bien $\mathrm{e}^x\le\frac{1}{1-x}$ pour tout réel $x<1$. L'inégalité proposée est vraie et la réponse est positive.

> **Conclusion.** La réponse est « oui » : on a bien $\mathrm{e}^x\le\frac{1}{1-x}$ pour tout réel $x<1$.`,
    r`**Étape 1 — Vérifier A et B.**
A est vraie : l'étude de $h(x)=\mathrm{e}^x-1-x$ donne $h'(x)=\mathrm{e}^x-1$, donc $h$ est minimale en $0$ avec $h(0)=0$. B est vraie : $\varphi(x)=\mathrm{e}^x-1-x-\frac{x^2}{2}$ a pour dérivée $\mathrm{e}^x-1-x\ge0$, et $\varphi(0)=0$, donc $\varphi(x)\ge0$ pour $x\ge0$.

**Étape 2 — Vérifier C et réfuter D.**
C est vraie : en appliquant $\mathrm{e}^u\ge1+u$ à $u=-x$, on obtient $\mathrm{e}^{-x}\ge1-x>0$ pour $x<1$, puis en inversant, $\mathrm{e}^x\le\frac{1}{1-x}$. D est fausse : pour $x=-1$, $\mathrm{e}^{-1}\approx0{,}37$ alors que $1-1+\frac12=0{,}5$.

**Étape 3 — Conclure.**
Les affirmations A, B et C sont vraies, D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « pour tout réel $x$, $\mathrm{e}^x\ge1+x$ », la proposition B : « pour tout réel $x\ge0$, $\mathrm{e}^x\ge1+x+\frac{x^2}{2}$ » et la proposition C : « pour tout réel $x<1$, $\mathrm{e}^x\le\frac{1}{1-x}$ ».`,
    r`**Étape 1 — Rappeler la définition de la convexité.**
La fonction exponentielle est convexe sur $\mathbb{R}$ : pour tous réels $x,y$ et tout $t\in[0,1]$, le point d'abscisse $tx+(1-t)y$ de la corde est au-dessus de la courbe.

**Étape 2 — Traduire l'inégalité.**
Cela s'écrit $\mathrm{e}^{tx+(1-t)y}\le t\,\mathrm{e}^x+(1-t)\,\mathrm{e}^y$. Cette inégalité correspond à la proposition C.

**Étape 3 — Conclure.**
Les propositions A, B et D sont incorrectes : elles inversent le sens de l'inégalité, la transforment en égalité ou remplacent le membre de droite par une somme d'exponentielles.

> **Conclusion.** La bonne réponse est la proposition C : « $\mathrm{e}^{tx+(1-t)y}\le t\,\mathrm{e}^x+(1-t)\,\mathrm{e}^y$ ».`,
    r`**Étape 1 — Utiliser les développements limités.**
Quand $x\to0$, on a $\mathrm{e}^x=1+x+\frac{x^2}{2}+o(x^2)$ et $\mathrm{e}^{-x}=1-x+\frac{x^2}{2}+o(x^2)$.

**Étape 2 — Additionner.**
En additionnant, les termes en $x$ s'annulent : $\mathrm{e}^x+\mathrm{e}^{-x}-2=x^2+o(x^2)$. En divisant par $x^2$ pour $x\ne0$, on obtient $1+o(1)$.

**Étape 3 — Conclure.**
Le quotient tend vers $1$. On peut vérifier que le numérateur est positif d'après l'inégalité $\mathrm{e}^x+\mathrm{e}^{-x}\ge2$, ce qui est cohérent avec une limite positive.

> **Conclusion.** La valeur cherchée est $\boxed{1}$.`,
    r`**Étape 1 — Appliquer la convexité au milieu.**
Pour $t=\frac12$, l'inégalité de convexité donne $\mathrm{e}^{(x+y)/2}\le\frac12\mathrm{e}^x+\frac12\mathrm{e}^y$ pour tous réels $x,y$.

**Étape 2 — Choisir $y=-x$.**
En prenant $y=-x$, le membre de gauche devient $\mathrm{e}^{(x-x)/2}=\mathrm{e}^0=1$. Le membre de droite vaut $\frac12(\mathrm{e}^x+\mathrm{e}^{-x})$.

**Étape 3 — Conclure.**
On obtient $1\le\frac12(\mathrm{e}^x+\mathrm{e}^{-x})$, soit $\mathrm{e}^x+\mathrm{e}^{-x}\ge2$. Cela correspond à la proposition B.

> **Conclusion.** La bonne réponse est la proposition B : « $\mathrm{e}^x+\mathrm{e}^{-x}\ge2$ ».`,
    r`**Étape 1 — Appliquer la convexité au milieu.**
La fonction exponentielle est convexe. Pour $t=\frac12$, on a pour tous réels $x,y$ : $\mathrm{e}^{\frac12 x+\frac12 y}\le\frac12\mathrm{e}^x+\frac12\mathrm{e}^y$.

**Étape 2 — Simplifier.**
Le membre de gauche est $\mathrm{e}^{(x+y)/2}$ et le membre de droite est $\frac{\mathrm{e}^x+\mathrm{e}^y}{2}$. L'inégalité s'écrit donc $\mathrm{e}^{(x+y)/2}\le\frac{\mathrm{e}^x+\mathrm{e}^y}{2}$.

**Étape 3 — Conclure.**
L'inégalité proposée est vraie pour tous réels $x$ et $y$, la réponse est positive. On peut vérifier qu'il y a égalité lorsque $x=y$.

> **Conclusion.** La réponse est « oui » : on a bien $\mathrm{e}^{(x+y)/2}\le\frac{\mathrm{e}^x+\mathrm{e}^y}{2}$ pour tous réels $x$ et $y$.`,
    r`**Étape 1 — Vérifier A et B.**
A est vraie : c'est l'inégalité de convexité de l'exponentielle, pour $t\in[0,1]$. B est vraie : c'est le cas particulier $t=\frac12$, qui donne $\mathrm{e}^{(x+y)/2}\le\frac{\mathrm{e}^x+\mathrm{e}^y}{2}$.

**Étape 2 — Vérifier C et réfuter D.**
C est vraie : en prenant $y=-x$ et $t=\frac12$ dans A, on obtient $1\le\frac{\mathrm{e}^x+\mathrm{e}^{-x}}{2}$, soit $\mathrm{e}^x+\mathrm{e}^{-x}\ge2$. D est fausse : l'inégalité d'ordre $2$ n'est vraie que pour $x\ge0$ ; pour $x=-1$, $\mathrm{e}^{-1}\approx0{,}37$ alors que $1-1+\frac12=0{,}5$.

**Étape 3 — Conclure.**
Les affirmations A, B et C sont vraies, D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « pour tous réels $x,y$ et tout $t\in[0,1]$, $\mathrm{e}^{tx+(1-t)y}\le t\,\mathrm{e}^x+(1-t)\,\mathrm{e}^y$ », la proposition B : « pour tous réels $x,y$, $\mathrm{e}^{(x+y)/2}\le\frac{\mathrm{e}^x+\mathrm{e}^y}{2}$ » et la proposition C : « pour tout réel $x$, $\mathrm{e}^x+\mathrm{e}^{-x}\ge2$ ».`,
    r`**Étape 1 — Encadrer le quotient.**
Pour $x\ge0$, l'inégalité d'ordre $2$ donne $\mathrm{e}^x\ge1+x+\frac{x^2}{2}\ge\frac{x^2}{2}$. Comme $1+x>0$ et $\mathrm{e}^x>0$, on en déduit $0\le\frac{1+x}{\mathrm{e}^x}\le\frac{2(1+x)}{x^2}$.

**Étape 2 — Passer à la limite.**
Quand $x\to+\infty$, $\frac{2(1+x)}{x^2}=\frac{2}{x}+\frac{2}{x^2}\to0$. Par le théorème des gendarmes, le quotient encadré tend aussi vers $0$.

**Étape 3 — Conclure.**
La limite cherchée est $0$. On peut vérifier que l'encadrement est valable pour tout $x>0$, ce qui suffit pour la limite en $+\infty$.

> **Conclusion.** La valeur cherchée est $\boxed{0}$.`,
    r`**Étape 1 — Utiliser les développements limités.**
Quand $x\to0$, on a $\mathrm{e}^{2x}=1+2x+\frac{(2x)^2}{2}+o(x^2)=1+2x+2x^2+o(x^2)$ et $\mathrm{e}^{-2x}=1-2x+2x^2+o(x^2)$.

**Étape 2 — Additionner.**
En additionnant, $\mathrm{e}^{2x}+\mathrm{e}^{-2x}-2=4x^2+o(x^2)$. En divisant par $x^2$ pour $x\ne0$, on obtient $4+o(1)$.

**Étape 3 — Conclure.**
Le quotient tend vers $4$. On peut vérifier que $\mathrm{e}^{2x}+\mathrm{e}^{-2x}\ge2$ pour tout $x$, donc le numérateur est positif, ce qui est cohérent avec la limite $4$.

> **Conclusion.** La valeur cherchée est $\boxed{4}$.`,
    r`**Étape 1 — Utiliser l'inégalité $\mathrm{e}^u\ge1+u$ avec $u=-x$.**
Pour $x<1$, on a $1-x>0$. L'inégalité $\mathrm{e}^{-x}\ge1-x$ est vraie pour tout réel $x$, donc en particulier pour $x<1$.

**Étape 2 — Inverser.**
Comme $\mathrm{e}^{-x}>0$ et $1-x>0$, l'inverse conserve l'ordre dans le sens inverse : $\frac{1}{\mathrm{e}^{-x}}\le\frac{1}{1-x}$. Or $\frac{1}{\mathrm{e}^{-x}}=\mathrm{e}^x$.

**Étape 3 — Conclure.**
On obtient $\mathrm{e}^x\le\frac{1}{1-x}$, ce qui correspond à la proposition D. Les propositions A, B et C sont incorrectes, par exemple en $x=0$ où l'on a égalité.

> **Conclusion.** La bonne réponse est la proposition D : « $\mathrm{e}^x\le\frac{1}{1-x}$ ».`,
    r`**Étape 1 — Tester un réel négatif.**
L'inégalité $\mathrm{e}^x\ge1+x+\frac{x^2}{2}$ a été démontrée pour $x\ge0$ seulement. Testons $x=-1$ : $\mathrm{e}^{-1}\approx0{,}37$ et $1-1+\frac{(-1)^2}{2}=\frac12=0{,}5$.

**Étape 2 — Conclure sur l'inégalité.**
On a donc $\mathrm{e}^{-1}<\frac12$, ce qui contredit l'inégalité proposée pour $x=-1$. Celle-ci est donc fausse sur $\mathbb{R}$ tout entier.

**Étape 3 — Conclure.**
La réponse à la question posée est négative. L'inégalité reste vraie pour $x\ge0$, mais pas pour tout réel $x$.

> **Conclusion.** La réponse est « non » : l'inégalité $\mathrm{e}^x\ge1+x+\frac{x^2}{2}$ est fausse pour $x=-1$, elle n'est vraie que pour $x\ge0$.`,
    r`**Étape 1 — Vérifier A et B.**
A est vraie : c'est l'inégalité classique $\mathrm{e}^x\ge1+x$, obtenue en étudiant $h(x)=\mathrm{e}^x-1-x$, qui atteint son minimum $0$ en $0$. B est vraie : en appliquant $\mathrm{e}^u\ge1+u$ à $u=-x$, on obtient $\mathrm{e}^{-x}\ge1-x>0$ pour $x<1$, puis $\mathrm{e}^x\le\frac{1}{1-x}$.

**Étape 2 — Vérifier C et réfuter D.**
C est vraie : c'est l'inégalité de convexité de l'exponentielle. D est fausse : pour $x=-1$, $\mathrm{e}^{-1}\approx0{,}37$ alors que $1-1+\frac12=0{,}5$.

**Étape 3 — Conclure.**
Les affirmations A, B et C sont vraies, D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « pour tout réel $x$, $\mathrm{e}^x\ge1+x$ », la proposition B : « pour tout réel $x<1$, $\mathrm{e}^x\le\frac{1}{1-x}$ » et la proposition C : « pour tous réels $x,y$ et tout $t\in[0,1]$, $\mathrm{e}^{tx+(1-t)y}\le t\,\mathrm{e}^x+(1-t)\,\mathrm{e}^y$ ».`,
    r`**Étape 1 — Utiliser le développement limité de l'exponentielle.**
Quand $x\to0$, on a $\mathrm{e}^{3x}=1+3x+\frac{(3x)^2}{2}+\frac{(3x)^3}{6}+o(x^3)$. Or $\frac{(3x)^2}{2}=\frac{9x^2}{2}$ et $\frac{(3x)^3}{6}=\frac{27x^3}{6}=\frac{9x^3}{2}$.

**Étape 2 — Simplifier le quotient.**
En retranchant $1+3x+\frac{9x^2}{2}$, on obtient $\mathrm{e}^{3x}-1-3x-\frac{9x^2}{2}=\frac{9x^3}{2}+o(x^3)$. En divisant par $x^3$ pour $x\ne0$, il vient $\frac92+o(1)$.

**Étape 3 — Conclure.**
Le quotient tend vers $\frac92=4{,}5$. On peut vérifier que ce résultat est cohérent avec le développement limité à l'ordre $3$ de l'exponentielle.

> **Conclusion.** La valeur cherchée est $\boxed{4{,}5}$.`,
  ],
  "tle-derivation-convexite-p10-s0": [
    r`**Étape 1 — Reconnaître la formule de la puissance.**
Pour une fonction $u$ dérivable et $n\in\mathbb{N}^*$, la dérivée de $u^n$ s'obtient par la règle de la chaîne : on dérive la puissance puis on multiplie par $u'$.
**Étape 2 — Appliquer la formule.**
La dérivée de $X^n$ est $nX^{n-1}$ ; en remplaçant $X$ par $u$ et en multipliant par $u'$, on obtient $(u^n)'=n\,u'\,u^{n-1}$.
**Étape 3 — Choisir.**
La proposition C est correcte. A oublie le facteur $u'$, B comporte un exposant $n$ erroné et D oublie le facteur $n$.

> **Conclusion.** La bonne réponse est la proposition C : « $n\,u'\,u^{n-1}$ ».`,
    r`**Étape 1 — Poser $u(x)=2x$.**
La fonction est $e^{u(x)}$ avec $u(x)=2x$. On a $u'(x)=2$ et $(e^u)'=u'e^u$.
**Étape 2 — Appliquer la formule.**
En multipliant par $u'(x)=2$, la dérivée vaut $2e^{2x}$. L'exposant $2x$ n'est pas modifié par la dérivation.
**Étape 3 — Choisir.**
La proposition B est correcte. A oublie le facteur $2$, C ajoute un facteur $x$ injustifié et D modifie l'exposant.

> **Conclusion.** La bonne réponse est la proposition B : « $2e^{2x}$ ».`,
    r`**Étape 1 — Dériver la racine carrée.**
Pour $x>0$, la formule $(\sqrt{x})'=\frac{1}{2\sqrt{x}}$ donne la fonction dérivée de $f(x)=\sqrt{x}$.
**Étape 2 — Évaluer en $4$.**
On remplace $x$ par $4$ : $f'(4)=\frac{1}{2\sqrt{4}}=\frac{1}{2\times2}=\frac{1}{4}=0{,}25$.
**Étape 3 — Conclure.**
Le nombre dérivé demandé vaut $0{,}25$. Géométriquement, c'est la pente de la tangente à la courbe de la racine carrée au point d'abscisse $4$.

> **Conclusion.** La réponse est $\boxed{0.25}$.`,
    r`**Étape 1 — Appliquer la formule de dérivation composée.**
Si $u$ est dérivable, la fonction $x\mapsto\sin(u(x))$ a pour dérivée $u'(x)\cos(u(x))$.
**Étape 2 — Comparer avec l'énoncé.**
L'énoncé propose $(\sin u)'=u'\cos u$, ce qui correspond exactement à la formule du formulaire, sans erreur de signe ni de coefficient.
**Étape 3 — Conclure.**
La dérivation de $\sin u$ donne bien $u'\cos u$ : l'affirmation est vraie.

> **Conclusion.** La réponse est « vrai ».`,
    r`**Étape 1 — Poser $u(x)=3x$.**
La fonction est $\cos(u(x))$ avec $u'(x)=3$. La formule est $(\cos u)'=-u'\sin u$.
**Étape 2 — Appliquer la formule.**
On obtient $-3\sin(3x)$ : le signe négatif et le facteur $3$ sont indispensables.
**Étape 3 — Choisir.**
La proposition C est correcte. A oublie le signe moins, B oublie le facteur $3$ et D conserve un cosinus au lieu d'un sinus.

> **Conclusion.** La bonne réponse est la proposition C : « $-3\sin(3x)$ ».`,
    r`**Étape 1 — Poser $u(x)=3x+1$.**
On a $u'(x)=3$ et la fonction est $u^4$. La formule est $(u^n)'=n\,u'\,u^{n-1}$ avec $n=4$.
**Étape 2 — Appliquer.**
On obtient $4\times3\times(3x+1)^3=12(3x+1)^3$.
**Étape 3 — Choisir.**
La proposition B est correcte. A oublie le coefficient $12$, C oublie le facteur $u'=3$ et D conserve l'exposant $4$. On vérifie par exemple que pour $x=0$, la dérivée vaut $12$, ce qui correspond bien à $12(3\times0+1)^3=12$.

> **Conclusion.** La bonne réponse est la proposition B : « $12(3x+1)^3$ ».`,
    r`**Étape 1 — Poser $u(x)=2x+1$.**
La fonction est $\sqrt{u(x)}$ avec $u(x)>0$ et $u'(x)=2$. La formule donne $f'(x)=\frac{u'(x)}{2\sqrt{u(x)}}=\frac{2}{2\sqrt{2x+1}}=\frac{1}{\sqrt{2x+1}}$.
**Étape 2 — Évaluer en $0$.**
On remplace $x$ par $0$ : $f'(0)=\frac{1}{\sqrt{1}}=1$.
**Étape 3 — Conclure.**
Le nombre dérivé vaut $1$. La simplification $\frac{2}{2}=1$ fait disparaître le facteur $2$ du numérateur.

> **Conclusion.** La réponse est $\boxed{1}$.`,
    r`**Étape 1 — Reconnaître l'inverse.**
La fonction s'écrit $f(x)=\frac{1}{u(x)}$ avec $u(x)=x^2+1$ et $u'(x)=2x$. La formule est $\left(\frac{1}{u}\right)'=-\frac{u'}{u^2}$.
**Étape 2 — Appliquer.**
On obtient $f'(x)=-\frac{2x}{(x^2+1)^2}$. Le dénominateur est élevé au carré et le signe est négatif.
**Étape 3 — Choisir.**
La proposition D est correcte. A oublie le signe moins, B oublie le facteur $2x$ et C oublie d'élever le dénominateur au carré.

> **Conclusion.** La bonne réponse est la proposition D : « $-\frac{2x}{(x^2+1)^2}$ ».`,
    r`**Étape 1 — Rappeler la formule.**
Pour $u$ dérivable, la dérivée de $e^u$ est $(e^u)'=u'e^u$. Le facteur multiplicatif est la dérivée $u'$, et non la fonction $u$ elle-même.
**Étape 2 — Comparer avec l'énoncé.**
L'énoncé écrit $(e^u)'=u\,e^u$, ce qui remplace $u'$ par $u$. La formule est donc incorrecte dès que $u'\ne u$.
**Étape 3 — Conclure.**
L'affirmation est fausse ; par exemple pour $u(x)=x^2$, on a $(e^{x^2})'=2x e^{x^2}$ et non $x^2e^{x^2}$.

> **Conclusion.** La réponse est « faux ».`,
    r`**Étape 1 — Dériver la composée.**
On pose $u(x)=x^2+1>0$, donc $u'(x)=2x$. La formule $(\ln u)'=\frac{u'}{u}$ donne $f'(x)=\frac{2x}{x^2+1}$.
**Étape 2 — Évaluer en $1$.**
On remplace $x$ par $1$ : $f'(1)=\frac{2\times1}{1^2+1}=\frac{2}{2}=1$.
**Étape 3 — Conclure.**
Le nombre dérivé demandé vaut $1$. La quantité $x^2+1$ reste bien strictement positive pour tout $x$. On peut aussi écrire $f'(x)=\frac{2x}{x^2+1}$ et vérifier que le numérateur et le dénominateur valent $2$ en $x=1$.

> **Conclusion.** La réponse est $\boxed{1}$.`,
    r`**Étape 1 — Poser $u(x)=x^2$.**
La fonction est $\sin(u(x))$ avec $u'(x)=2x$. La formule est $(\sin u)'=u'\cos u$.
**Étape 2 — Appliquer.**
On obtient $f'(x)=2x\cos(x^2)$. L'argument du cosinus reste $x^2$.
**Étape 3 — Choisir.**
La proposition B est correcte. A oublie le facteur $u'=2x$, C remplace le cosinus par un sinus et D ajoute un signe moins injustifié.

> **Conclusion.** La bonne réponse est la proposition B : « $2x\cos(x^2)$ ».`,
    r`**Étape 1 — Poser $u(x)=x^2+3$.**
On a $u'(x)=2x$ et $u(x)>0$. La formule de la racine donne $f'(x)=\frac{2x}{2\sqrt{x^2+3}}=\frac{x}{\sqrt{x^2+3}}$.
**Étape 2 — Évaluer en $1$.**
On remplace $x$ par $1$ : $f'(1)=\frac{1}{\sqrt{1+3}}=\frac{1}{\sqrt{4}}=\frac{1}{2}=0{,}5$.
**Étape 3 — Conclure.**
Le nombre dérivé vaut $0{,}5$. La racine de $4$ se simplifie en $2$. On peut aussi vérifier que pour $x=1$, la quantité $x^2+3$ vaut $4>0$, ce qui légitime l'emploi de la formule de la racine carrée.

> **Conclusion.** La réponse est $\boxed{0.5}$.`,
    r`**Étape 1 — Dériver la puissance composée.**
On pose $u(x)=x^2+1$ et $u'(x)=2x$. Avec $n=5$, $(u^5)'=5u^4u'$, donc $f'(x)=5(x^2+1)^4\times2x=10x(x^2+1)^4$.
**Étape 2 — Évaluer en $1$.**
On remplace $x$ par $1$ : $f'(1)=10\times1\times(1+1)^4=10\times2^4=10\times16=160$.
**Étape 3 — Conclure.**
Le nombre dérivé vaut $160$. Les deux facteurs $10x$ et $(x^2+1)^4$ sont indispensables au calcul.

> **Conclusion.** La réponse est $\boxed{160}$.`,
    r`**Étape 1 — Rappeler la formule.**
Pour une fonction $u$ strictement positive, la dérivée de $\sqrt{u}$ est $(\sqrt{u})'=\frac{u'}{2\sqrt{u}}$.
**Étape 2 — Identifier la condition.**
Le dénominateur contient $\sqrt{u}$ et la racine carrée est définie pour $u\ge0$. Pour que le quotient existe, il faut en plus $\sqrt{u}\ne0$, donc $u>0$.
**Étape 3 — Compléter.**
La fonction $u$ doit donc être strictement positive sur l'intervalle considéré.

> **Conclusion.** La réponse est « positive ».`,
    r`**Étape 1 — Vérifier A et C.**
A : la dérivée de $e^u$ est bien $u'e^u$. A est vraie. C : la dérivée de l'inverse $\frac{1}{u}$ est $-\frac{u'}{u^2}$ lorsque $u\ne0$. C est vraie.
**Étape 2 — Vérifier D.**
D : on sait que $(\tan u)'=\frac{u'}{\cos^2 u}=u'(1+\tan^2u)$ car $1+\tan^2u=\frac{1}{\cos^2u}$. D est vraie.
**Étape 3 — Réfuter B.**
B : la dérivée de $\cos u$ est $-u'\sin u$, avec un signe moins. B est fausse. Les formules correctes sont A, C et D.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $(e^u)'=u'e^u$. », la proposition C : « $\left(\frac{1}{u}\right)'=-\frac{u'}{u^2}$. » et la proposition D : « $(\tan u)'=u'(1+\tan^2 u)$. ».`,
    r`**Étape 1 — Poser $u(x)=\cos x$.**
Sur l'intervalle considéré, $u(x)>0$ et $u'(x)=-\sin x$. La formule $(\ln u)'=\frac{u'}{u}$ s'applique.
**Étape 2 — Calculer.**
On obtient $f'(x)=\frac{-\sin x}{\cos x}=-\tan x$.
**Étape 3 — Choisir.**
La proposition A est correcte. B a le mauvais signe, C confond $\ln u$ avec la dérivée de $u$ et D oublie le signe de $u'$.

> **Conclusion.** La bonne réponse est la proposition A : « $-\tan x$ ».`,
    r`**Étape 1 — Poser $u(x)=x^2+1$ et $n=-2$.**
On a $f(x)=u^{-2}$ avec $u'(x)=2x$. La formule générale donne $(u^{-2})'=-2u^{-3}u'=-2(x^2+1)^{-3}\times2x=-\frac{4x}{(x^2+1)^3}$.
**Étape 2 — Évaluer en $1$.**
On remplace $x$ par $1$ : $f'(1)=-\frac{4\times1}{(1+1)^3}=-\frac{4}{8}=-\frac{1}{2}=-0{,}5$.
**Étape 3 — Conclure.**
Le nombre dérivé vaut $-0{,}5$. Le signe négatif provient de l'exposant négatif de $u$.

> **Conclusion.** La réponse est $\boxed{-0.5}$.`,
    r`**Étape 1 — Vérifier B et C.**
B : pour $u>0$, la formule $(\sqrt{u})'=\frac{u'}{2\sqrt{u}}$ est exacte. B est vraie. C : pour $u\ne0$, $\left(\frac{1}{u}\right)'=-\frac{u'}{u^2}$. C est vraie.
**Étape 2 — Réfuter A et D.**
A : la dérivée de $u^n$ est $n\,u'\,u^{n-1}$ ; l'égalité proposée omet le facteur $u'$. A est fausse. D : $(\cos u)'=-u'\sin u$, avec un signe moins. D est fausse.
**Étape 3 — Conclure.**
Les affirmations vraies sont B et C.

> **Conclusion.** Les bonnes réponses sont la proposition B : « Si $u>0$, alors $(\sqrt{u})'=\frac{u'}{2\sqrt{u}}$. » et la proposition C : « Si $u\ne0$, alors $\left(\frac{1}{u}\right)'=-\frac{u'}{u^2}$. ».`,
    r`**Étape 1 — Poser $u(x)=\frac{1}{x}$.**
Pour $x\ne0$, $u'(x)=-\frac{1}{x^2}$. La fonction est $\sin(u(x))$, de dérivée $u'\cos u$.
**Étape 2 — Appliquer.**
On obtient $f'(x)=-\frac{1}{x^2}\cos\left(\frac{1}{x}\right)=-\frac{\cos(1/x)}{x^2}$.
**Étape 3 — Choisir.**
La proposition A est correcte. B oublie le signe moins de $u'$, C remplace le cosinus par un sinus et D ne correspond pas à la formule.

> **Conclusion.** La bonne réponse est la proposition A : « $-\frac{\cos(1/x)}{x^2}$ ».`,
    r`**Étape 1 — Vérifier A et B.**
A : la racine $\sqrt{u}$ et son dénominateur $2\sqrt{u}$ exigent $u>0$ dans la formule. A est vraie. B : pour un exposant $n<0$, l'expression $u^{n-1}$ fait intervenir une puissance négative de $u$, ce qui exige $u\ne0$. B est vraie.
**Étape 2 — Réfuter C.**
C : la formule $(\ln u)'=\frac{u'}{u}$ exige $u>0$, et non seulement $u\ge0$, car $\ln0$ n'existe pas. C est fausse.
**Étape 3 — Vérifier D.**
D : $\tan u=\frac{\sin u}{\cos u}$ a pour dérivée $\frac{u'}{\cos^2u}$ là où $\cos u\ne0$. D est vraie. Les affirmations vraies sont A, B et D.

> **Conclusion.** Les bonnes réponses sont la proposition A : « La formule $(\sqrt{u})'=\frac{u'}{2\sqrt{u}}$ s'applique lorsque $u>0$. », la proposition B : « La formule $(u^n)'=n\,u'\,u^{n-1}$ pour $n<0$ exige $u\ne0$. » et la proposition D : « Là où $\cos u\ne0$, on a $(\tan u)'=\frac{u'}{\cos^2 u}$. ».`,
  ],
  "tle-derivation-convexite-p10-s1": [
    r`**Étape 1 — Utiliser la formule de la puissance.**
Pour $n\ge2$, la dérivée seconde de $x^n$ est $n(n-1)x^{n-2}$. On dérive deux fois : $(x^n)'=nx^{n-1}$ puis $(nx^{n-1})'=n(n-1)x^{n-2}$.
**Étape 2 — Appliquer avec $n=5$.**
On obtient $5\times4\times x^3=20x^3$. L'exposant diminue bien de $2$.
**Étape 3 — Choisir.**
La proposition B est correcte. A est seulement la dérivée première, C conserve l'exposant $4$ et D oublie le facteur $5$.

> **Conclusion.** La bonne réponse est la proposition B : « $20x^3$ ».`,
    r`**Étape 1 — Dériver deux fois $\sin x$.**
On sait que $(\sin x)'=\cos x$. En dérivant une seconde fois, $(\sin x)''=(\cos x)'=-\sin x$.
**Étape 2 — Vérifier le signe.**
Le signe de la dérivée seconde est donc négatif : la fonction sinus est concave sur les intervalles où $\sin x>0$.
**Étape 3 — Choisir.**
La proposition C est correcte. A est la fonction de départ, B est sa dérivée première et D est la dérivée seconde de $\cos$.

> **Conclusion.** La bonne réponse est la proposition C : « $-\sin x$ ».`,
    r`**Étape 1 — Dériver $\ln x$ deux fois.**
Pour $x>0$, $(\ln x)'=\frac{1}{x}$. En dérivant $\frac{1}{x}=x^{-1}$, on obtient $(\ln x)''=-\frac{1}{x^2}$.
**Étape 2 — Évaluer en $1$.**
On remplace $x$ par $1$ : $f''(1)=-\frac{1}{1^2}=-1$.
**Étape 3 — Conclure.**
Le nombre demandé vaut $-1$. La dérivée seconde de $\ln$ est strictement négative sur $]0,+\infty[$, ce qui correspond à la concavité du logarithme.

> **Conclusion.** La réponse est $\boxed{-1}$.`,
    r`**Étape 1 — Dériver $\cos x$ deux fois.**
On sait que $(\cos x)'=-\sin x$. En dérivant une seconde fois, $(\cos x)''=(-\sin x)'=-\cos x$.
**Étape 2 — Comparer avec l'énoncé.**
L'énoncé annonce exactement $(\cos x)''=-\cos x$. Le signe et la fonction sont corrects.
**Étape 3 — Conclure.**
L'affirmation est vraie. On peut retenir que les fonctions $\sin$ et $\cos$ sont solutions de l'équation différentielle $y''+y=0$.

> **Conclusion.** La réponse est « vrai ».`,
    r`**Étape 1 — Dériver $e^{3x}$ deux fois.**
On a $(e^{3x})'=3e^{3x}$. En dérivant à nouveau, $(e^{3x})''=3\times3e^{3x}=9e^{3x}$.
**Étape 2 — Utiliser la formule générale.**
Avec $a=3$, $(e^{ax})''=a^2e^{ax}=9e^{3x}$. L'exposant reste $3x$.
**Étape 3 — Choisir.**
La proposition B est correcte. A est la dérivée première, C oublie un facteur et D oublie le carré de $a$.

> **Conclusion.** La bonne réponse est la proposition B : « $9e^{3x}$ ».`,
    r`**Étape 1 — Dériver l'inverse deux fois.**
Pour $x\ne0$, $\left(\frac{1}{x}\right)'=-\frac{1}{x^2}$. En dérivant $-x^{-2}$, on obtient $-(-2)x^{-3}=\frac{2}{x^3}$.
**Étape 2 — Retenir la formule.**
Ainsi $\left(\frac{1}{x}\right)''=\frac{2}{x^3}$. Le résultat est positif pour $x>0$ et négatif pour $x<0$.
**Étape 3 — Choisir.**
La proposition C est correcte. A est la dérivée première, B oublie le signe et le facteur $2$, D a un signe erroné.

> **Conclusion.** La bonne réponse est la proposition C : « $\frac{2}{x^3}$ ».`,
    r`**Étape 1 — Dériver $x^4$ deux fois.**
On a $(x^4)'=4x^3$, puis $(x^4)''=4\times3x^2=12x^2$.
**Étape 2 — Évaluer en $1$.**
On remplace $x$ par $1$ : $f''(1)=12\times1^2=12$.
**Étape 3 — Conclure.**
Le nombre dérivé second vaut $12$. On retrouve la formule $n(n-1)x^{n-2}$ avec $n=4$ : $4\times3\times1^2=12$. Pour $x=1$, la tangente à la courbe de $f'$ a donc pour pente $12$.

> **Conclusion.** La réponse est $\boxed{12}$.`,
    r`**Étape 1 — Dériver $\cos x$ deux fois.**
On a $(\cos x)'=-\sin x$, puis $(\cos x)''=(-\sin x)'=-\cos x$.
**Étape 2 — Comparer les propositions.**
La dérivée seconde est l'opposé de $\cos x$, et non $\cos x$, $\sin x$ ou $-\sin x$.
**Étape 3 — Choisir.**
La proposition A est correcte. B est la fonction elle-même, C et D sont des expressions faisant intervenir $\sin x$.

> **Conclusion.** La bonne réponse est la proposition A : « $-\cos x$ ».`,
    r`**Étape 1 — Dériver $\sqrt{x}$ deux fois.**
Pour $x>0$, $(\sqrt{x})'=\frac{1}{2\sqrt{x}}$, puis $(\sqrt{x})''=-\frac{1}{4x\sqrt{x}}$.
**Étape 2 — Comparer au signe.**
L'expression proposée $\frac{1}{4x\sqrt{x}}$ est positive pour $x>0$, alors que la dérivée seconde de la racine carrée est strictement négative : il manque le signe moins.
**Étape 3 — Conclure.**
L'énoncé est donc faux. Sur $]0,+\infty[$, la fonction racine carrée est concave.

> **Conclusion.** La réponse est « faux ».`,
    r`**Étape 1 — Dériver $e^{2x}$ deux fois.**
On a $(e^{2x})'=2e^{2x}$, puis $(e^{2x})''=2\times2e^{2x}=4e^{2x}$.
**Étape 2 — Évaluer en $0$.**
On remplace $x$ par $0$ : $f''(0)=4e^{0}=4\times1=4$.
**Étape 3 — Conclure.**
Le nombre demandé vaut $4$. On peut aussi appliquer $(e^{ax})''=a^2e^{ax}$ avec $a=2$, ce qui donne $2^2e^0=4$. La dérivée seconde de $e^{2x}$ est positive sur tout $\mathbb{R}$.

> **Conclusion.** La réponse est $\boxed{4}$.`,
    r`**Étape 1 — Dériver $\tan x$ une première fois.**
Là où $\cos x\ne0$, $(\tan x)'=\frac{1}{\cos^2 x}=(\cos x)^{-2}$.
**Étape 2 — Dériver une seconde fois.**
La dérivée de $(\cos x)^{-2}$ est $-2(\cos x)^{-3}\times(-\sin x)=\frac{2\sin x}{\cos^3 x}$.
**Étape 3 — Choisir.**
La proposition A est correcte. B est la dérivée première, C oublie une puissance au dénominateur et D a un signe erroné.

> **Conclusion.** La bonne réponse est la proposition A : « $\frac{2\sin x}{\cos^3 x}$ ».`,
    r`**Étape 1 — Utiliser $(\ln x)''$.**
Pour $x>0$, on a $(\ln x)''=-\frac{1}{x^2}$.
**Étape 2 — Évaluer en $2$.**
On remplace $x$ par $2$ : $f''(2)=-\frac{1}{2^2}=-\frac{1}{4}=-0{,}25$.
**Étape 3 — Conclure.**
Le nombre dérivé second vaut $-0{,}25$. Il est négatif, comme la dérivée seconde de $\ln$ sur tout $]0,+\infty[$. On vérifie que $\frac{1}{2^2}=\frac{1}{4}=0{,}25$ et que le signe moins est conservé.

> **Conclusion.** La réponse est $\boxed{-0.25}$.`,
    r`**Étape 1 — Utiliser $(\sqrt{x})''$.**
Pour $x>0$, $(\sqrt{x})''=-\frac{1}{4x\sqrt{x}}$.
**Étape 2 — Évaluer en $4$.**
On remplace $x$ par $4$ : $f''(4)=-\frac{1}{4\times4\times\sqrt{4}}=-\frac{1}{16\times2}=-\frac{1}{32}$.
**Étape 3 — Conclure.**
Donc $f''(4)=-0{,}03125$. Le résultat est bien négatif, ce qui correspond à la concavité de la racine carrée. On peut aussi écrire $-\frac{1}{32}$ pour garder la valeur exacte.

> **Conclusion.** La réponse est $\boxed{-0.03125}$.`,
    r`**Étape 1 — Calculer la dérivée seconde.**
Pour $x>0$, $(\sqrt{x})'=\frac{1}{2\sqrt{x}}$, puis $(\sqrt{x})''=-\frac{1}{4x\sqrt{x}}$.
**Étape 2 — Déterminer le signe.**
Le dénominateur $4x\sqrt{x}$ est strictement positif pour $x>0$, et le numérateur vaut $-1$. Le quotient est donc strictement négatif.
**Étape 3 — Conclure.**
La dérivée seconde de $x\mapsto\sqrt{x}$ est de signe négatif sur $]0,+\infty[$.

> **Conclusion.** La réponse est « négatif ».`,
    r`**Étape 1 — Vérifier A, C et D.**
A : $(e^{ax})''=a^2e^{ax}$ s'obtient en dérivant deux fois. A est vraie. C : $(\cos x)''=-\cos x$. C est vraie. D : $\left(\frac{1}{x}\right)''=\frac{2}{x^3}$ pour $x\ne0$. D est vraie.
**Étape 2 — Réfuter B.**
B : on a $(\ln x)''=-\frac{1}{x^2}$, avec un signe moins, et non $\frac{1}{x^2}$. B est fausse.
**Étape 3 — Conclure.**
Les affirmations vraies sont A, C et D.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $(e^{ax})''=a^2 e^{ax}$. », la proposition C : « $(\cos x)''=-\cos x$. » et la proposition D : « $\left(\frac{1}{x}\right)''=\frac{2}{x^3}$ pour $x\ne0$. ».`,
    r`**Étape 1 — Dériver une première fois.**
Pour $f(x)=e^{x^2}$, on pose $u=x^2$, $u'=2x$, donc $f'(x)=2x e^{x^2}$.
**Étape 2 — Dériver le produit.**
On applique $(uv)'=u'v+uv'$ avec $u=2x$ et $v=e^{x^2}$ : $f''(x)=2e^{x^2}+2x\times2x e^{x^2}=(2+4x^2)e^{x^2}$.
**Étape 3 — Choisir.**
En factorisant par $2$, on obtient $2(1+2x^2)e^{x^2}$, proposition A. B oublie le terme $4x^2$ et C oublie le terme constant $2$.

> **Conclusion.** La bonne réponse est la proposition A : « $2(1+2x^2)e^{x^2}$ ».`,
    r`**Étape 1 — Utiliser la dérivée seconde de $\tan$.**
On a $(\tan x)''=\frac{2\sin x}{\cos^3 x}$ et aussi $(\tan x)''=2\tan x(1+\tan^2 x)$.
**Étape 2 — Évaluer en $\frac{\pi}{4}$.**
On sait que $\tan\frac{\pi}{4}=1$. Donc $f''\left(\frac{\pi}{4}\right)=2\times1\times(1+1^2)=2\times2=4$.
**Étape 3 — Conclure.**
Le nombre demandé vaut $4$. Par la première formule, on retrouve $\frac{2\times\frac{\sqrt{2}}{2}}{\left(\frac{\sqrt{2}}{2}\right)^3}=4$.

> **Conclusion.** La réponse est $\boxed{4}$.`,
    r`**Étape 1 — Vérifier A, B et C.**
A : pour $n\ge2$, $(x^n)''=n(n-1)x^{n-2}$. A est vraie. B : $(\sin x)'=\cos x$ et $(\cos x)'=-\sin x$, donc $(\sin x)''=-\sin x$. B est vraie. C : $(\ln x)''=-\frac{1}{x^2}$ pour $x>0$. C est vraie.
**Étape 2 — Réfuter D.**
D : $(\sqrt{x})''=-\frac{1}{4x\sqrt{x}}$, avec un signe moins ; l'énoncé proposé donne un résultat positif. D est fausse.
**Étape 3 — Conclure.**
Les affirmations vraies sont A, B et C.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Pour $n\ge2$, $(x^n)''=n(n-1)x^{n-2}$. », la proposition B : « $(\sin x)''=-\sin x$. » et la proposition C : « Pour $x>0$, $(\ln x)''=-\frac{1}{x^2}$. ».`,
    r`**Étape 1 — Dériver $x\sin x$ une première fois.**
Par la formule du produit, $(x\sin x)'=1\times\sin x+x\cos x=\sin x+x\cos x$.
**Étape 2 — Dériver une seconde fois.**
On dérive $\sin x+x\cos x$ : $\cos x+\left(\cos x-x\sin x\right)=2\cos x-x\sin x$.
**Étape 3 — Choisir.**
La proposition D est correcte. A est la dérivée seconde de $\sin$, B est la dérivée première et C est incomplète.

> **Conclusion.** La bonne réponse est la proposition D : « $2\cos x-x\sin x$ ».`,
    r`**Étape 1 — Vérifier A et B.**
A : en dérivant deux fois $e^{ax}$, on obtient $a e^{ax}$ puis $a^2e^{ax}$. A est vraie. B : $(\tan x)''=\frac{2\sin x}{\cos^3 x}$ là où $\cos x\ne0$. B est vraie.
**Étape 2 — Réfuter C.**
C : $(\ln x)''=-\frac{1}{x^2}$, avec un signe moins, et non $\frac{1}{x^2}$. C est fausse.
**Étape 3 — Vérifier D.**
D : $\left(\frac{1}{x}\right)'=-\frac{1}{x^2}$ puis $\left(\frac{1}{x}\right)''=\frac{2}{x^3}$ pour $x\ne0$. D est vraie. Les affirmations vraies sont A, B et D.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $(e^{ax})''=a^2 e^{ax}$ pour tout réel $a$. », la proposition B : « $(\tan x)''=\frac{2\sin x}{\cos^3 x}$ là où $\cos x\ne0$. » et la proposition D : « Pour $x\ne0$, $\left(\frac{1}{x}\right)''=\frac{2}{x^3}$. ».`,
  ],
  "tle-derivation-convexite-p10-s2": [
    r`**Étape 1 — Rappeler la définition de la convexité.**
Pour une fonction $f$ convexe sur un intervalle $I$, tout point de la corde joignant $(a\,;\,f(a))$ et $(b\,;\,f(b))$ est au-dessus de la courbe. Pour $t\in[0\,;\,1]$, on a $f((1-t)a+tb)\le(1-t)f(a)+tf(b)$.
**Étape 2 — Identifier les membres.**
Le membre de gauche est la valeur de $f$ au point d'abscisse $(1-t)a+tb$, et le membre de droite est l'ordonnée correspondante sur la corde. La convexité impose donc que la courbe soit sous la corde.
**Étape 3 — Choisir.**
La proposition A est correcte. B inverse l'inégalité et décrit la concavité, C et D modifient la formule de façon erronée.

> **Conclusion.** La bonne réponse est la proposition A : « $f((1-t)a+tb)\le(1-t)f(a)+tf(b)$ ».`,
    r`**Étape 1 — Rappeler la définition de la concavité.**
Pour une fonction $f$ concave sur $I$, la corde joignant deux points de la courbe est située en dessous de la courbe. L'inégalité de convexité est donc renversée.
**Étape 2 — Écrire l'inégalité.**
Pour tous $a,b\in I$ et $t\in[0\,;\,1]$, on a $f((1-t)a+tb)\ge(1-t)f(a)+tf(b)$.
**Étape 3 — Choisir.**
La proposition D est correcte. A correspond à la convexité, B impose l'égalité (fonction affine) et C donne une inégalité stricte non générale.

> **Conclusion.** La bonne réponse est la proposition D : « $f((1-t)a+tb)\ge(1-t)f(a)+tf(b)$ ».`,
    r`**Étape 1 — Dériver deux fois $x^2$.**
On a $f'(x)=2x$, puis $f''(x)=2$.
**Étape 2 — Interpréter le résultat.**
La dérivée seconde est constante égale à $2$, donc strictement positive sur $\mathbb{R}$. La fonction $x\mapsto x^2$ est donc strictement convexe sur $\mathbb{R}$.
**Étape 3 — Conclure.**
La valeur de $f''(x)$ est $2$, indépendante de $x$. Comme $2>0$, la parabole représentant $x^2$ est convexe et située au-dessus de toutes ses tangentes et cordes.

> **Conclusion.** La réponse est $\boxed{2}$.`,
    r`**Étape 1 — Rappeler le critère de convexité.**
Si $f$ est deux fois dérivable sur un intervalle $I$, alors $f$ est convexe sur $I$ si et seulement si $f''(x)\ge0$ pour tout $x\in I$.
**Étape 2 — Appliquer l'hypothèse.**
L'énoncé suppose $f''\ge0$ sur $I$. Cette hypothèse correspond exactement au critère de convexité.
**Étape 3 — Conclure.**
L'implication est donc vraie. La convexité traduit le fait que la courbe tourne sa concavité vers le haut.

> **Conclusion.** La réponse est « vrai ».`,
    r`**Étape 1 — Citer le critère.**
Pour une fonction deux fois dérivable sur $I$, la convexité équivaut à $f''(x)\ge0$ pour tout $x\in I$.
**Étape 2 — Écarter les autres cas.**
L'inégalité $f''\le0$ caractérise la concavité ; $f''=0$ caractérise les fonctions affines ; $f''<0$ donne une fonction strictement concave. Aucune ne correspond à la convexité.
**Étape 3 — Choisir.**
La proposition A est correcte.

> **Conclusion.** La bonne réponse est la proposition A : « $f''(x)\ge0$ ».`,
    r`**Étape 1 — Calculer la dérivée seconde.**
Pour $f(x)=x^3$, on a $f'(x)=3x^2$ puis $f''(x)=6x$.
**Étape 2 — Étudier le signe sur $]-\infty,0[$.**
Si $x<0$, alors $6x<0$, donc $f''(x)<0$ sur $]-\infty,0[$. La fonction $f$ est donc concave sur cet intervalle.
**Étape 3 — Choisir.**
La proposition B est correcte. Sur $]0,+\infty[$, $f''$ serait au contraire positive et $f$ convexe.

> **Conclusion.** La bonne réponse est la proposition B : « concave ».`,
    r`**Étape 1 — Dériver deux fois.**
Pour $f(x)=x^2-4x+1$, on a $f'(x)=2x-4$, puis $f''(x)=2$.
**Étape 2 — Analyser le signe.**
La dérivée seconde est constante égale à $2>0$ sur $\mathbb{R}$. Par le critère de convexité, $f$ est convexe sur $\mathbb{R}$.
**Étape 3 — Conclure.**
La valeur de $f''$ est $2$. C'est un trinôme du second degré de coefficient dominant positif, donc convexe.

> **Conclusion.** La réponse est $\boxed{2}$.`,
    r`**Étape 1 — Rappeler le critère.**
Une fonction deux fois dérivable $f$ vérifie $f''(x)=0$ pour tout $x$ de l'intervalle $I$ si et seulement si $f$ est affine sur $I$, c'est-à-dire de la forme $f(x)=px+q$.
**Étape 2 — Écarter les confusions.**
Une fonction constante est un cas particulier de fonction affine (avec $p=0$), mais l'énoncé doit couvrir aussi les fonctions affines non constantes. Les fonctions strictement croissantes ou strictement convexes ne conviennent pas.
**Étape 3 — Choisir.**
La proposition B est correcte.

> **Conclusion.** La bonne réponse est la proposition B : « affine ».`,
    r`**Étape 1 — Distinguer convexe et strictement convexe.**
L'hypothèse $f''\ge0$ donne la convexité, mais pas nécessairement la stricte convexité. Pour une fonction affine $f(x)=2x+1$, on a $f''(x)=0\ge0$ sur $\mathbb{R}$.
**Étape 2 — Construire le contre-exemple.**
La fonction affine $f(x)=2x+1$ vérifie $f''\ge0$ et pourtant son graphe est une droite : l'inégalité de convexité est une égalité pour tous $a,b,t$, donc $f$ n'est pas strictement convexe.
**Étape 3 — Conclure.**
L'implication proposée est fausse. Il faudrait $f''>0$ pour obtenir la stricte convexité.

> **Conclusion.** La réponse est « faux ».`,
    r`**Étape 1 — Dériver $x^3$ deux fois.**
On a $f'(x)=3x^2$ puis $f''(x)=6x$.
**Étape 2 — Évaluer en $1$.**
On remplace $x$ par $1$ : $f''(1)=6\times1=6$.
**Étape 3 — Conclure.**
Le nombre dérivé second vaut $6$, positif : en $x=1$, la fonction est localement convexe. Autour de $1$, la courbe de $x^3$ se situe au-dessus de ses tangentes. On vérifie aussi que $f''(0)=0$, ce qui confirme que $x=0$ est le point où le signe de la convexité change.

> **Conclusion.** La réponse est $\boxed{6}$.`,
    r`**Étape 1 — Énoncer le critère de concavité.**
Pour $f$ deux fois dérivable sur $I$, on a : $f$ concave sur $I$ si et seulement si $f''(x)\le0$ pour tout $x\in I$.
**Étape 2 — Écarter les autres propositions.**
$f''\ge0$ caractérise la convexité, $f''=0$ les fonctions affines, et $f'\ge0$ donne la croissance de $f$.
**Étape 3 — Choisir.**
La proposition B est correcte.

> **Conclusion.** La bonne réponse est la proposition B : « $f''(x)\le0$ sur $I$ ».`,
    r`**Étape 1 — Dériver $\ln x$ deux fois.**
Pour $x>0$, $(\ln x)'=\frac{1}{x}$, donc $(\ln x)''=-\frac{1}{x^2}$.
**Étape 2 — Évaluer en $1$.**
On remplace $x$ par $1$ : $f''(1)=-\frac{1}{1^2}=-1$.
**Étape 3 — Conclure.**
La valeur est $-1$ : la dérivée seconde est négative, ce qui confirme la concavité du logarithme sur $]0,+\infty[$. En effet, $(\ln x)''=-\frac{1}{x^2}$ est négatif pour tout $x>0$.

> **Conclusion.** La réponse est $\boxed{-1}$.`,
    r`**Étape 1 — Dériver deux fois.**
Pour $f(x)=x^3-3x$, on a $f'(x)=3x^2-3$, puis $f''(x)=6x$.
**Étape 2 — Évaluer en $2$.**
On remplace $x$ par $2$ : $f''(2)=6\times2=12$.
**Étape 3 — Conclure.**
La dérivée seconde vaut $12$ en $2$, valeur positive : la fonction est localement convexe autour de $2$. On pourrait vérifier qu'en $x=-1$, $f''(-1)=-6$ et la fonction y est localement concave.

> **Conclusion.** La réponse est $\boxed{12}$.`,
    r`**Étape 1 — Lire l'inégalité de convexité.**
L'énoncé écrit $f((1-t)a+tb)\le(1-t)f(a)+tf(b)$. Le membre de droite est l'ordonnée du point de la corde d'abscisse $(1-t)a+tb$, tandis que le membre de gauche est l'ordonnée de la courbe.
**Étape 2 — Interpréter géométriquement.**
L'inégalité signifie que la courbe est en dessous de la corde, donc que la corde est au-dessus de la courbe.
**Étape 3 — Conclure.**
La corde est donc située au-dessus de la courbe.

> **Conclusion.** La réponse est « au-dessus ».`,
    r`**Étape 1 — Vérifier A, C et D.**
A : le critère $f''\ge0$ caractérise la convexité pour $f$ deux fois dérivable. A est vraie. C : la concavité équivaut à $f''\le0$. C est vraie. D : $f''=0$ sur $I$ équivaut à $f$ affine sur $I$. D est vraie.
**Étape 2 — Réfuter B.**
B : pour une fonction convexe, la corde est au-dessus de la courbe, et non en dessous. B est fausse.
**Étape 3 — Conclure.**
Les affirmations vraies sont A, C et D.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Si $f''\ge0$ sur $I$, alors $f$ est convexe sur $I$. », la proposition C : « Si $f$ est concave sur $I$, alors $f''\le0$ sur $I$ (lorsque $f$ est deux fois dérivable). » et la proposition D : « Si $f''=0$ sur $I$, alors $f$ est affine sur $I$. ».`,
    r`**Étape 1 — Utiliser le critère $f''=0$.**
L'énoncé donne $f''(x)=0$ pour tout $x$ de l'intervalle $I$. Le formulaire indique que cela équivaut à : $f$ est affine sur $I$.
**Étape 2 — Interpréter.**
Il existe donc des réels $p$ et $q$ tels que $f(x)=px+q$ sur $I$. Le cas $p=0$ donne une fonction constante, mais ce n'est qu'un cas particulier.
**Étape 3 — Choisir.**
La proposition B est correcte. A est trop restrictive, C et D sont fausses en général.

> **Conclusion.** La bonne réponse est la proposition B : « $f$ est affine sur $I$ ».`,
    r`**Étape 1 — Identifier les données.**
On a $f(x)=x^2$, $a=0$, $b=4$ et $t=0{,}25$. On cherche $(1-t)f(a)+t f(b)$.
**Étape 2 — Calculer.**
On a $f(a)=0$ et $f(b)=16$. Donc $(1-0{,}25)\times0+0{,}25\times16=0+4=4$.
**Étape 3 — Conclure.**
Le membre de droite de la convexité vaut $4$. La convexité donne $f(1)\le4$, ce qui est vrai puisque $f(1)=1\le4$. Le point de la corde d'abscisse $1$ est donc bien au-dessus du point $(1\,;\,1)$ de la parabole.

> **Conclusion.** La réponse est $\boxed{4}$.`,
    r`**Étape 1 — Étudier A, B et D.**
A : $(x^2)''=2>0$, donc $x\mapsto x^2$ est convexe sur $\mathbb{R}$. A est vraie. B : $(e^x)''=e^x>0$, donc $x\mapsto e^x$ est convexe sur $\mathbb{R}$. B est vraie. D : $(x^4)''=12x^2\ge0$, donc $x\mapsto x^4$ est convexe sur $\mathbb{R}$. D est vraie.
**Étape 2 — Réfuter C.**
C : $(\ln x)''=-\frac{1}{x^2}<0$ sur $]0,+\infty[$ ; le logarithme est concave, et non convexe. C est fausse.
**Étape 3 — Conclure.**
Les fonctions convexes sont A, B et D.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $x\mapsto x^2$ sur $\mathbb{R}$ », la proposition B : « $x\mapsto e^x$ sur $\mathbb{R}$ » et la proposition D : « $x\mapsto x^4$ sur $\mathbb{R}$ ».`,
    r`**Étape 1 — Dériver $x^4$ deux fois.**
On a $f'(x)=4x^3$, puis $f''(x)=12x^2$.
**Étape 2 — Étudier le signe.**
Pour tout réel $x$, $x^2\ge0$, donc $f''(x)=12x^2\ge0$. Le critère de convexité donne que $f$ est convexe sur $\mathbb{R}$.
**Étape 3 — Choisir.**
La proposition A est correcte. La fonction n'est pas strictement convexe sur $\mathbb{R}$ tout entier car $f''(0)=0$, mais elle est bien convexe.

> **Conclusion.** La bonne réponse est la proposition A : « convexe sur $\mathbb{R}$ ».`,
    r`**Étape 1 — Vérifier A et B.**
A : pour $f$ deux fois dérivable sur $I$, $f$ convexe équivaut à $f''\ge0$ sur $I$. A est vraie. B : de même, $f$ concave équivaut à $f''\le0$ sur $I$. B est vraie.
**Étape 2 — Réfuter C.**
C : $f''=0$ sur $I$ donne $f$ affine, de la forme $f(x)=px+q$, et non nécessairement constante (si $p\ne0$). C est fausse.
**Étape 3 — Vérifier D.**
D : $f(x)=x^3$ a pour dérivée seconde $f''(x)=6x$, qui est négative sur $]-\infty,0[$. Donc $x\mapsto x^3$ est concave sur cet intervalle. D est vraie. Les affirmations vraies sont A, B et D.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Une fonction deux fois dérivable sur $I$ est convexe si et seulement si $f''\ge0$ sur $I$. », la proposition B : « Une fonction deux fois dérivable sur $I$ est concave si et seulement si $f''\le0$ sur $I$. » et la proposition D : « La fonction $x\mapsto x^3$ est concave sur $]-\infty,0[$. ».`,
  ],
  "tle-derivation-convexite-p10-s3": [
    r`**Étape 1 — Rappeler la propriété des tangentes.**
Pour une fonction $f$ convexe et dérivable sur $I$, la courbe est située au-dessus de chacune de ses tangentes. Pour tous $a,x\in I$, on a $f(x)\ge f(a)+f'(a)(x-a)$.
**Étape 2 — Identifier les termes.**
Le membre de droite $y=f(a)+f'(a)(x-a)$ est l'équation de la tangente au point d'abscisse $a$, évaluée en $x$. La convexité impose que $f(x)$ soit supérieur ou égal à cette valeur.
**Étape 3 — Choisir.**
La proposition A est correcte. B décrit la concavité, C imposerait que la courbe coïncide avec sa tangente et D donnerait une inégalité fausse.

> **Conclusion.** La bonne réponse est la proposition A : « $f(x)\ge f(a)+f'(a)(x-a)$ ».`,
    r`**Étape 1 — Rappeler la propriété pour une fonction concave.**
Si $f$ est concave et dérivable sur $I$, sa courbe est située en dessous de chacune de ses tangentes.
**Étape 2 — Écrire l'inégalité.**
Pour tous $a,x\in I$, la tangente en $a$ a pour équation $y=f(a)+f'(a)(x-a)$, donc $f(x)\le f(a)+f'(a)(x-a)$.
**Étape 3 — Choisir.**
La proposition D est correcte. A est l'inégalité de convexité, B imposerait une fonction affine et C est beaucoup trop faible.

> **Conclusion.** La bonne réponse est la proposition D : « $f(x)\le f(a)+f'(a)(x-a)$ ».`,
    r`**Étape 1 — Calculer la tangente.**
Pour $f(x)=x^2$, on a $f(1)=1$ et $f'(x)=2x$, donc $f'(1)=2$. L'équation de la tangente en $1$ est $y=f(1)+f'(1)(x-1)=1+2(x-1)=2x-1$.
**Étape 2 — Identifier $b$.**
L'équation demandée s'écrit $y=2x+b$, donc $b=-1$.
**Étape 3 — Conclure.**
L'ordonnée à l'origine de la tangente vaut $-1$. La droite passe bien par le point $(1\,;\,1)$ de la parabole.

> **Conclusion.** La réponse est $\boxed{-1}$.`,
    r`**Étape 1 — Rappeler la propriété.**
Pour une fonction convexe et dérivable, la courbe est au-dessus de toutes ses tangentes : $f(x)\ge f(a)+f'(a)(x-a)$ pour tous $a,x$.
**Étape 2 — Interpréter.**
Cela signifie que la tangente en un point est une droite située sous la courbe, et qu'elle ne la traverse pas pour une fonction strictement convexe.
**Étape 3 — Conclure.**
L'affirmation est donc vraie pour une fonction convexe sur un intervalle.

> **Conclusion.** La réponse est « vrai ».`,
    r`**Étape 1 — Calculer la tangente en $1$.**
On a $f(1)=1$ et $f'(x)=2x$, donc $f'(1)=2$. La tangente est $y=f(1)+f'(1)(x-1)=1+2(x-1)$.
**Étape 2 — Développer.**
En développant, $y=1+2x-2=2x-1$.
**Étape 3 — Choisir.**
La proposition A est correcte. B a une ordonnée à l'origine positive erronée, C oublie le facteur $2$ et D n'est pas l'équation d'une droite.

> **Conclusion.** La bonne réponse est la proposition A : « $y=2x-1$ ».`,
    r`**Étape 1 — Rappeler l'inégalité des cordes.**
Si $f$ est convexe sur $I$, pour $a<b$ et $x\in[a\,;\,b]$, la courbe est située sous la corde joignant les points d'abscisses $a$ et $b$.
**Étape 2 — Écrire la formule.**
L'ordonnée de la corde en $x$ vaut $f(a)+\frac{f(b)-f(a)}{b-a}(x-a)$. La convexité donne donc $f(x)\le f(a)+\frac{f(b)-f(a)}{b-a}(x-a)$.
**Étape 3 — Choisir.**
La proposition B est correcte. A correspond à la concavité, C imposerait que la courbe soit une droite sur $[a\,;\,b]$ et D est trop faible.

> **Conclusion.** La bonne réponse est la proposition B : « $f(x)\le f(a)+\frac{f(b)-f(a)}{b-a}(x-a)$ ».`,
    r`**Étape 1 — Identifier les données.**
On a $f(x)=x^2$, $a=0$, $b=2$ et $x=1$. On cherche l'ordonnée de la corde en $x=1$.
**Étape 2 — Calculer.**
On a $f(a)=f(0)=0$ et $f(b)=f(2)=4$. Donc $f(a)+\frac{f(b)-f(a)}{b-a}(x-a)=0+\frac{4-0}{2-0}\times(1-0)=2$.
**Étape 3 — Conclure.**
L'ordonnée de la corde vaut $2$. Comme $f$ est convexe, on a bien $f(1)=1\le2$. La corde passe par les points $(0\,;\,0)$ et $(2\,;\,4)$, et son milieu en $x=1$ a pour ordonnée $2$, au-dessus de la courbe.

> **Conclusion.** La réponse est $\boxed{2}$.`,
    r`**Étape 1 — Interpréter les pentes.**
Pour une fonction convexe et $a<b<c$, la pente de la corde sur $[a\,;\,b]$ est inférieure ou égale à la pente de la corde sur $[b\,;\,c]$. Les pentes des cordes augmentent avec les abscisses.
**Étape 2 — Écrire l'inégalité.**
On a donc $\frac{f(b)-f(a)}{b-a}\le\frac{f(c)-f(b)}{c-b}$.
**Étape 3 — Choisir.**
La proposition D est correcte. A renverse l'inégalité, B impose l'égalité et C compare des quantités de façon incorrecte.

> **Conclusion.** La bonne réponse est la proposition D : « $\frac{f(b)-f(a)}{b-a}\le\frac{f(c)-f(b)}{c-b}$ ».`,
    r`**Étape 1 — Rappeler la bonne inégalité.**
Si $f$ est convexe sur $I$, alors pour tous $a,x\in I$, $f(x)\ge f(a)+f'(a)(x-a)$ : la courbe est au-dessus de ses tangentes.
**Étape 2 — Analyser l'énoncé.**
L'énoncé propose l'inégalité inverse $f(x)\le f(a)+f'(a)(x-a)$. Elle caractérise les fonctions concaves, et non les fonctions convexes.
**Étape 3 — Conclure.**
L'implication est fausse en général. Par exemple, pour $f(x)=x^2$, $a=0$ et $x=1$, on a $1\ge0$ et non $1\le0$.

> **Conclusion.** La réponse est « faux ».`,
    r`**Étape 1 — Calculer la tangente à $\sqrt{x}$ en $4$.**
On a $f(4)=2$ et $f'(x)=\frac{1}{2\sqrt{x}}$, donc $f'(4)=\frac{1}{2\times2}=\frac{1}{4}$. La tangente est $y=2+\frac{1}{4}(x-4)$.
**Étape 2 — Évaluer en $x=9$.**
On remplace $x$ par $9$ : $y=2+\frac{1}{4}\times(9-4)=2+\frac{5}{4}=3{,}25$.
**Étape 3 — Conclure.**
L'ordonnée de la tangente en $x=9$ vaut $3{,}25$. Comme $\sqrt{x}$ est concave, on a $\sqrt{9}=3\le3{,}25$.

> **Conclusion.** La réponse est $\boxed{3.25}$.`,
    r`**Étape 1 — Utiliser la convexité de $f$.**
Pour $f$ convexe et $a<b<c$, les coefficients directeurs des cordes augmentent : la corde sur $[a\,;\,b]$ est moins pentue que la corde sur $[b\,;\,c]$.
**Étape 2 — Écrire l'inégalité.**
On obtient $\frac{f(b)-f(a)}{b-a}\le\frac{f(c)-f(b)}{c-b}$.
**Étape 3 — Choisir.**
La proposition C est correcte. A est l'inégalité renversée, B impose l'égalité et D compare les pentes avec les mauvais dénominateurs.

> **Conclusion.** La bonne réponse est la proposition C : « $\frac{f(b)-f(a)}{b-a}\le\frac{f(c)-f(b)}{c-b}$ ».`,
    r`**Étape 1 — Calculer les valeurs de $f$.**
Pour $f(x)=x^3$, on a $f(1)=1$ et $f(2)=8$.
**Étape 2 — Appliquer la formule de la pente.**
On obtient $\frac{f(2)-f(1)}{2-1}=\frac{8-1}{1}=7$.
**Étape 3 — Conclure.**
La pente de la corde entre les points d'abscisses $1$ et $2$ vaut $7$. Sur $[0\,;\,1]$, la pente serait $\frac{1-0}{1}=1$, ce qui confirme l'augmentation des pentes pour la fonction convexe $x^3$ sur $[0,+\infty[$.

> **Conclusion.** La réponse est $\boxed{7}$.`,
    r`**Étape 1 — Identifier la tangente.**
Pour $f(x)=e^x$, on a $f(0)=1$ et $f'(0)=1$. La tangente en $0$ est $y=1+x$.
**Étape 2 — Évaluer en $x=1$.**
On remplace $x$ par $1$ : $1+1=2$.
**Étape 3 — Conclure.**
L'expression vaut $2$. La convexité de l'exponentielle donne $e^1\ge2$, ce qui est cohérent avec la position de la courbe au-dessus de la tangente. On peut vérifier que l'équation $y=1+x$ est bien celle de la tangente en $0$, puisque $f'(0)=e^0=1$ et $f(0)=1$.

> **Conclusion.** La réponse est $\boxed{2}$.`,
    r`**Étape 1 — Énoncer la propriété.**
Pour une fonction convexe et $a<b<c$, les pentes des cordes sur les intervalles successifs augmentent : $\frac{f(b)-f(a)}{b-a}\le\frac{f(c)-f(b)}{c-b}$.
**Étape 2 — Identifier le mot.**
La première pente est donc inférieure ou égale à la seconde.
**Étape 3 — Compléter.**
Le mot attendu est « inférieure ». En effet, la croissance des pentes des cordes est une conséquence directe de la convexité de $f$ sur l'intervalle considéré.

> **Conclusion.** La réponse est « inférieure ».`,
    r`**Étape 1 — Vérifier A et B.**
A : pour $f$ convexe, la courbe est au-dessus de ses tangentes, donc $f(x)\ge f(a)+f'(a)(x-a)$. A est vraie. B : pour $f$ concave, la courbe est en dessous de ses tangentes, donc $f(x)\le f(a)+f'(a)(x-a)$. B est vraie.
**Étape 2 — Vérifier D.**
D : pour $f$ convexe et $a<b<c$, les pentes des cordes augmentent : $\frac{f(b)-f(a)}{b-a}\le\frac{f(c)-f(b)}{c-b}$. D est vraie.
**Étape 3 — Réfuter C.**
C : pour $f$ convexe, la courbe est sous la corde, donc $f(x)\le f(a)+\frac{f(b)-f(a)}{b-a}(x-a)$ et non l'inverse. C est fausse. Les affirmations vraies sont A, B et D.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Si $f$ est convexe sur $I$, alors pour tous $a,x\in I$, $f(x)\ge f(a)+f'(a)(x-a)$. », la proposition B : « Si $f$ est concave sur $I$, alors pour tous $a,x\in I$, $f(x)\le f(a)+f'(a)(x-a)$. » et la proposition D : « Si $f$ est convexe et $a<b<c$, alors $\frac{f(b)-f(a)}{b-a}\le\frac{f(c)-f(b)}{c-b}$. ».`,
    r`**Étape 1 — Calculer la tangente à $e^x$ en $0$.**
On a $f(0)=e^0=1$ et $f'(x)=e^x$, donc $f'(0)=1$. La tangente en $0$ a pour équation $y=1+x$.
**Étape 2 — Utiliser la convexité.**
La fonction exponentielle est convexe sur $\mathbb{R}$, donc sa courbe est au-dessus de toutes ses tangentes : pour tout $x$, $e^x\ge1+x$.
**Étape 3 — Choisir.**
La proposition C est correcte. A et B proposent des majorations fausses et D donne une inégalité plus faible qui n'est pas celle de la tangente.

> **Conclusion.** La bonne réponse est la proposition C : « $e^x\ge x+1$ ».`,
    r`**Étape 1 — Calculer la tangente en $2$.**
Pour $f(x)=x^2$, on a $f(2)=4$ et $f'(x)=2x$, donc $f'(2)=4$. La tangente est $y=4+4(x-2)$.
**Étape 2 — Évaluer en $3$.**
On remplace $x$ par $3$ : $y=4+4\times(3-2)=4+4=8$.
**Étape 3 — Conclure.**
L'ordonnée de la tangente vaut $8$. La convexité de $x^2$ donne $f(3)=9\ge8$. La tangente en $x=2$ a pour équation $y=4+4(x-2)$, qui passe bien par le point de la courbe $(2\,;\,4)$.

> **Conclusion.** La réponse est $\boxed{8}$.`,
    r`**Étape 1 — Vérifier A, B et D.**
A : pour $f$ concave, la courbe est en dessous de ses tangentes. A est vraie. B : pour $f$ convexe et $a<b$, la corde est au-dessus de la courbe sur $[a\,;\,b]$. B est vraie. D : la convexité donne $f(x)\ge f(a)+f'(a)(x-a)$. D est vraie.
**Étape 2 — Réfuter C.**
C : pour $f$ convexe et $a<b<c$, on a $\frac{f(b)-f(a)}{b-a}\le\frac{f(c)-f(b)}{c-b}$, et non l'inégalité inverse. C est fausse.
**Étape 3 — Conclure.**
Les affirmations vraies sont A, B et D.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Pour $f$ concave sur $I$, la courbe est en dessous de ses tangentes. », la proposition B : « Pour $f$ convexe sur $I$ et $a<b$, la corde entre $(a\,;\,f(a))$ et $(b\,;\,f(b))$ est au-dessus de la courbe sur $[a\,;\,b]$. » et la proposition D : « Si $f$ est convexe sur $I$, alors $f(x)\ge f(a)+f'(a)(x-a)$ pour tous $a,x\in I$. ».`,
    r`**Étape 1 — Utiliser la concavité de $\ln$.**
La fonction $\ln$ est concave sur $]0,+\infty[$, donc sa courbe est en dessous de chacune de ses tangentes : pour tout $x>0$, $\ln x\le\ln1+(\ln)'(1)(x-1)$.
**Étape 2 — Calculer la tangente.**
On a $\ln1=0$ et $(\ln)'(1)=1$. La tangente est donc $y=x-1$, et l'inégalité devient $\ln x\le x-1$.
**Étape 3 — Choisir.**
La proposition B est correcte. A est l'inégalité inverse, C utilise une expression erronée et D n'est vraie qu'en $x=1$.

> **Conclusion.** La bonne réponse est la proposition B : « $\ln x\le x-1$ ».`,
    r`**Étape 1 — Vérifier A et C.**
A : pour $f$ convexe et $a<b$, la corde joignant $(a\,;\,f(a))$ et $(b\,;\,f(b))$ est au-dessus de la courbe sur $[a\,;\,b]$. A est vraie. C : pour $f$ convexe et $a<b<c$, les pentes des cordes augmentent : $\frac{f(b)-f(a)}{b-a}\le\frac{f(c)-f(b)}{c-b}$. C est vraie.
**Étape 2 — Vérifier D.**
D : la convexité de $f$ signifie que la courbe est au-dessus de ses tangentes, soit $f(x)\ge f(a)+f'(a)(x-a)$ pour tous $a,x\in I$. D est vraie.
**Étape 3 — Réfuter B.**
B : pour $f$ concave et $x\in[a\,;\,b]$, la courbe est au-dessus de la corde, donc $f(x)\ge f(a)+\frac{f(b)-f(a)}{b-a}(x-a)$, et non l'inverse. B est fausse. Les affirmations vraies sont A, C et D.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Pour $f$ convexe et $a<b$, la corde joignant $(a\,;\,f(a))$ et $(b\,;\,f(b))$ est au-dessus de la courbe sur $[a\,;\,b]$. », la proposition C : « Si $f$ est convexe et $a<b<c$, alors $\frac{f(b)-f(a)}{b-a}\le\frac{f(c)-f(b)}{c-b}$. » et la proposition D : « Si $f$ est convexe sur $I$, alors $f(x)\ge f(a)+f'(a)(x-a)$ pour tous $a,x\in I$. ».`,
  ],
  "tle-derivation-convexite-p10-s4": [
    r`**Étape 1 — Rappeler la définition.**\nUn point d'inflexion est un point où la courbe change de concavité : elle passe d'une zone où $f$ est convexe à une zone où $f$ est concave, ou inversement.
**Étape 2 — Écarter les autres pistes.**\nL'annulation de $f'$ caractérise un point critique, pas forcément une inflexion. Un extremum local correspond à un changement de variation de $f$, et une asymptote est une notion de comportement à l'infini.
**Étape 3 — Choisir.**\nLa proposition A est correcte. B décrit un point critique, C un extremum et D une asymptote.

> **Conclusion.** La bonne réponse est la proposition A : « la concavité de $f$ change de sens ».`,
    r`**Étape 1 — Dériver $x^3$ deux fois.**\nOn a $f'(x)=3x^2$ et $f''(x)=6x$. Ainsi $f''(0)=0$.
**Étape 2 — Étudier le signe de $f''$.**\nPour $x<0$, $6x<0$ donc la courbe est concave ; pour $x>0$, $6x>0$ donc elle est convexe. La concavité change de sens en $0$.
**Étape 3 — Choisir.**\nLe point $(0\,;\,0)$ est un point d'inflexion, d'où la proposition C. Ce n'est ni un maximum ni un minimum car $x^3$ change de signe autour de $0$ et reste croissante.

> **Conclusion.** La bonne réponse est la proposition C : « un point d'inflexion. ».`,
    r`**Étape 1 — Dériver $x^3$ deux fois.**\nOn a $f'(x)=3x^2$, puis $f''(x)=6x$.
**Étape 2 — Évaluer en $0$.**\nEn remplaçant $x$ par $0$, on obtient $f''(0)=6\times0=0$.
**Étape 3 — Interpréter.**\nCette annulation est nécessaire pour un point d'inflexion, mais il faut aussi vérifier que $f''$ change de signe. Ici $f''(x)=6x$ est négatif pour $x<0$ et positif pour $x>0$, donc $0$ est bien une abscisse de point d'inflexion.

> **Conclusion.** La réponse est $\boxed{0}$.`,
    r`**Étape 1 — Calculer la dérivée seconde.**\nPour $f(x)=x^3$, on a $f'(x)=3x^2$, puis $f''(x)=6x$.
**Étape 2 — Étudier le signe autour de $0$.**\nSi $x<0$, alors $f''(x)<0$ : la fonction est concave sur $]-\infty,0[$. Si $x>0$, alors $f''(x)>0$ : la fonction est convexe sur $]0,+\infty[$.
**Étape 3 — Conclure.**\nLa dérivée seconde s'annule en $0$ en changeant de signe. La courbe admet donc bien un point d'inflexion en $x=0$, et l'affirmation est vraie.

> **Conclusion.** La réponse est « vrai ».`,
    r`**Étape 1 — Dériver une première fois.**\nPour $f(x)=x^3$, la formule de la puissance donne $f'(x)=3x^2$.
**Étape 2 — Dériver une seconde fois.**\nOn dérive $3x^2$ : $f''(x)=3\times2x=6x$.
**Étape 3 — Choisir.**\nLa proposition B est correcte. A est la dérivée première, C oublie que la puissance diminue de $2$ à $1$ et D omet le facteur $6$. On vérifie que la dérivée de $3x^2$ est bien $6x$, coefficient compris.

> **Conclusion.** La bonne réponse est la proposition B : « $6x$ ».`,
    r`**Étape 1 — Calculer la dérivée seconde.**\nPour $f(x)=x^3$, on a $f'(x)=3x^2$ et $f''(x)=6x$.
**Étape 2 — Déterminer le signe.**\nLa dérivée seconde $6x$ est négative pour $x<0$ et positive pour $x>0$. Elle s'annule uniquement en $x=0$, en changeant de signe.
**Étape 3 — Choisir.**\nLa convexité change donc au point d'abscisse $0$. La proposition B est correcte : en $-1$, $f''(-1)=-6\ne0$, et en $1$, $f''(1)=6\ne0$.

> **Conclusion.** La bonne réponse est la proposition B : « $0$ ».`,
    r`**Étape 1 — Calculer les dérivées successives.**\nPour $f(x)=x^3-3x$, on a $f'(x)=3x^2-3$ et $f''(x)=6x$.
**Étape 2 — Résoudre $f''(x)=0$.**\nL'équation $6x=0$ donne $x=0$. De plus, $f''$ est négatif pour $x<0$ et positif pour $x>0$, donc le signe change bien en $0$.
**Étape 3 — Conclure.**\nL'abscisse du point d'inflexion vaut $0$. Son ordonnée est $f(0)=0$, et la courbe change de concavité à l'origine.

> **Conclusion.** La réponse est $\boxed{0}$.`,
    r`**Étape 1 — Énoncer le critère.**\nSi $f''$ s'annule en changeant de signe en $a$, alors la dérivée seconde change de signe, donc la concavité de $f$ change de sens en $a$.
**Étape 2 — Interpréter.**\nUn changement de concavité est exactement la définition d'un point d'inflexion pour la courbe de $f$. Il n'est pas nécessaire que $f'$ s'annule : la tangente peut avoir une pente non nulle.
**Étape 3 — Choisir.**\nLa proposition C est correcte. A et B correspondent à des extrema locaux, et D à une asymptote sans rapport avec le signe de $f''$.

> **Conclusion.** La bonne réponse est la proposition C : « un point d'inflexion. ».`,
    r`**Étape 1 — Dériver $x^4$ deux fois.**\nOn a $f'(x)=4x^3$, puis $f''(x)=12x^2$.
**Étape 2 — Étudier le signe en $0$.**\nPour tout réel $x$, $x^2\ge0$, donc $f''(x)=12x^2\ge0$. La dérivée seconde s'annule en $0$ mais ne change pas de signe : elle reste positive de part et d'autre.
**Étape 3 — Conclure.**\nLa fonction $x\mapsto x^4$ est convexe sur $\mathbb{R}$ et sa courbe ne change pas de concavité en $0$. Il n'y a pas de point d'inflexion à l'origine, donc l'affirmation est fausse.

> **Conclusion.** La réponse est « faux ».`,
    r`**Étape 1 — Calculer l'ordonnée et la pente en $0$.**\nPour $f(x)=x^3$, on a $f(0)=0^3=0$ et $f'(x)=3x^2$, donc $f'(0)=0$.
**Étape 2 — Écrire la tangente.**\nL'équation de la tangente au point d'abscisse $0$ est $y=f(0)+f'(0)(x-0)=0+0\times x=0$.
**Étape 3 — Choisir.**\nLa proposition A est correcte. La tangente est l'axe des abscisses, d'équation $y=0$ ; elle traverse la courbe puisque $x^3$ change de signe en $0$.

> **Conclusion.** La bonne réponse est la proposition A : « $y=0$ ».`,
    r`**Étape 1 — Calculer les dérivées successives.**\nPour $f(x)=x^3-6x^2+9x$, on a $f'(x)=3x^2-12x+9$, puis $f''(x)=6x-12$.
**Étape 2 — Résoudre $f''(x)=0$.**\nOn a $6x-12=0$ si et seulement si $x=2$. Comme $f''$ est négatif pour $x<2$ et positif pour $x>2$, le signe change bien en $2$.
**Étape 3 — Conclure.**\nL'abscisse du point d'inflexion est $2$. On peut vérifier que $f(2)=8-24+18=2$, donc le point d'inflexion est $(2\,;\,2)$.

> **Conclusion.** La réponse est $\boxed{2}$.`,
    r`**Étape 1 — Calculer la dérivée seconde de $\sin x$.**\nOn sait que $(\sin x)'=\cos x$, donc $(\sin x)''=-\sin x$.
**Étape 2 — Étudier le signe.**\nLa dérivée seconde s'annule lorsque $\sin x=0$, c'est-à-dire $x=k\pi$ avec $k\in\mathbb{Z}$. En ces points, $-\sin x$ change de signe car la fonction sinus change elle-même de signe.
**Étape 3 — Choisir.**\nTous les points d'abscisse $k\pi$ sont donc des points d'inflexion. La proposition A est correcte ; en $x=\frac{\pi}{2}+k\pi$, la dérivée seconde ne s'annule pas en général.

> **Conclusion.** La bonne réponse est la proposition A : « $x=k\pi$, avec $k\in\mathbb{Z}$ ».`,
    r`**Étape 1 — Dériver $x e^x$ une première fois.**\nPar la formule du produit, $f'(x)=1\times e^x+x e^x=(x+1)e^x$.
**Étape 2 — Dériver une seconde fois.**\nOn dérive $(x+1)e^x$ : $f''(x)=1\times e^x+(x+1)e^x=(x+2)e^x$.
**Étape 3 — Étudier le signe.**\nComme $e^x>0$ pour tout réel $x$, le signe de $f''(x)$ est celui de $x+2$. La dérivée seconde s'annule en $x=-2$ et change de signe : négative avant, positive après. L'abscisse du point d'inflexion est donc $-2$.

> **Conclusion.** La réponse est $\boxed{-2}$.`,
    r`**Étape 1 — Déterminer la tangente en $0$.**\nPour $f(x)=x^3$, on a $f(0)=0$ et $f'(0)=0$, donc la tangente en $0$ est la droite d'équation $y=0$, c'est-à-dire l'axe des abscisses.
**Étape 2 — Comparer la courbe et la tangente.**\nPour $x<0$, $x^3<0$, donc la courbe est en dessous de la tangente. Pour $x>0$, $x^3>0$, donc la courbe est au-dessus de la tangente.
**Étape 3 — Conclure.**\nEn passant par $0$, la courbe passe d'un côté à l'autre de sa tangente : elle la traverse. C'est une propriété géométrique caractéristique d'un point d'inflexion.

> **Conclusion.** La réponse est « traverse ».`,
    r`**Étape 1 — Vérifier A, C et D.**\nA : si $f$ admet un point d'inflexion en $a$ et si $f''$ existe, alors $f''$ doit s'annuler en $a$ : $f''(a)=0$. A est vraie. C : un point d'inflexion correspond au changement de signe de $f''$. C est vraie. D : pour $x^3$, $f''(x)=6x$ change de signe en $0$, donc l'origine est un point d'inflexion. D est vraie.
**Étape 2 — Réfuter B.**\nB : l'annulation de $f''$ ne suffit pas. Pour $f(x)=x^4$, on a $f''(x)=12x^2$, donc $f''(0)=0$ sans changement de signe et la courbe n'admet pas de point d'inflexion en $0$. B est fausse.
**Étape 3 — Conclure.**\nLes affirmations vraies sont A, C et D.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Si $f$ est deux fois dérivable et admet un point d'inflexion en $a$, alors $f''(a)=0$. », la proposition C : « Un point d'inflexion correspond à un changement de signe de $f''$. » et la proposition D : « La courbe de $f(x)=x^3$ admet un point d'inflexion à l'origine. ».`,
    r`**Étape 1 — Étudier les dérivées secondes.**\nPour $x\mapsto x^2$, $f''(x)=2$, qui ne s'annule pas en $0$. Pour $x\mapsto x^4$, $f''(x)=12x^2$, qui s'annule en $0$ sans changer de signe. Pour $x\mapsto\cos x$, $f''(x)=-\cos x$, donc $f''(0)=-1\ne0$.
**Étape 2 — Vérifier le cas du sinus.**\nPour $f(x)=\sin x$, on a $f''(x)=-\sin x$. En $0$, $f''(0)=0$ et $-\sin x$ change de signe : positif pour $x<0$, négatif pour $x>0$. Il y a donc bien un point d'inflexion en $x=0$.
**Étape 3 — Choisir.**\nLa proposition D est correcte. Les trois autres fonctions ne réunissent pas annulation et changement de signe de la dérivée seconde en $0$.

> **Conclusion.** La bonne réponse est la proposition D : « $x\mapsto \sin x$ ».`,
    r`**Étape 1 — Calculer les dérivées successives.**\nPour $f(x)=x^3-3x^2+4$, on a $f'(x)=3x^2-6x$, puis $f''(x)=6x-6$.
**Étape 2 — Trouver l'abscisse de l'inflexion.**\nOn résout $f''(x)=0$ : $6x-6=0$ donne $x=1$. La dérivée seconde est négative pour $x<1$ et positive pour $x>1$, donc le signe change en $1$.
**Étape 3 — Calculer l'ordonnée.**\nOn remplace $x$ par $1$ dans $f(x)$ : $f(1)=1^3-3\times1^2+4=1-3+4=2$. Le point d'inflexion est donc $(1\,;\,2)$.

> **Conclusion.** La réponse est $\boxed{2}$.`,
    r`**Étape 1 — Vérifier A, B et D.**\nA : en un point d'inflexion, la courbe change de concavité et traverse sa tangente. A est vraie. B : pour $f(x)=x^3$, $f''(x)=6x$ est négatif sur $]-\infty,0[$ et positif sur $]0,+\infty[$, donc la courbe est concave puis convexe. B est vraie. D : $(\sin x)''=-\sin x$ s'annule en changeant de signe aux abscisses $k\pi$. D est vraie.
**Étape 2 — Réfuter C.**\nC : si $f''(a)=0$ sans changement de signe, il n'y a pas de changement de concavité. Le cas de $f(x)=x^4$ en $0$ le montre : $f''(x)=12x^2$ reste positive. C est fausse.
**Étape 3 — Conclure.**\nLes affirmations vraies sont A, B et D.

> **Conclusion.** Les bonnes réponses sont la proposition A : « En un point d'inflexion, la courbe traverse sa tangente. », la proposition B : « Pour $f(x)=x^3$, la courbe est concave sur $]-\infty,0[$ et convexe sur $]0,+\infty[$. » et la proposition D : « La courbe de $f(x)=\sin x$ admet des points d'inflexion aux abscisses $k\pi$, avec $k\in\mathbb{Z}$. ».`,
    r`**Étape 1 — Déterminer le point d'inflexion.**\nPour $f(x)=x^3-3x^2+4$, on a $f''(x)=6x-6$, qui s'annule en $x=1$ en changeant de signe. Le point d'inflexion est donc le point de la courbe d'abscisse $1$.
**Étape 2 — Calculer le coefficient directeur.**\nLe coefficient directeur de la tangente en $1$ est $f'(1)$. Or $f'(x)=3x^2-6x$, donc $f'(1)=3\times1^2-6\times1=3-6=-3$.
**Étape 3 — Conclure.**\nLa tangente au point d'inflexion a pour coefficient directeur $-3$. Son équation est $y=2-3(x-1)$, soit $y=-3x+5$.

> **Conclusion.** La réponse est $\boxed{-3}$.`,
    r`**Étape 1 — Vérifier A et B.**\nA : pour une fonction deux fois dérivable sur $I$, la convexité équivaut à $f''\ge0$ sur $I$. A est vraie. B : si $f''$ s'annule en changeant de signe en $a$, la concavité change de sens et la courbe admet un point d'inflexion en $a$. B est vraie.
**Étape 2 — Réfuter C.**\nC : un point d'inflexion n'est pas nécessairement un extremum local. Pour $f(x)=x^3$, la dérivée $f'(x)=3x^2$ reste positive de part et d'autre de $0$ : la fonction est croissante et $0$ n'est pas un extremum. C est fausse.
**Étape 3 — Vérifier D.**\nD : pour $f(x)=x^4$, $f''(x)=12x^2$ ne change pas de signe en $0$. L'origine n'est donc pas un point d'inflexion. D est vraie. Les affirmations vraies sont A, B et D.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Une fonction deux fois dérivable sur $I$ est convexe sur $I$ si et seulement si $f''\ge0$ sur $I$. », la proposition B : « Si $f''$ s'annule en changeant de signe en $a$, alors la courbe de $f$ admet un point d'inflexion en $a$. » et la proposition D : « Pour $f(x)=x^4$, l'origine n'est pas un point d'inflexion car $f''$ ne change pas de signe en $0$. ».`,
  ],
  "tle-derivation-convexite-p10-s5": [
    r`**Étape 1 — Utiliser la convexité de l'exponentielle.**
La fonction $f(x)=e^x$ vérifie $f''(x)=e^x>0$ sur $\mathbb{R}$ : elle est donc convexe et sa courbe est située au-dessus de chacune de ses tangentes.
**Étape 2 — Écrire la tangente en $0$.**
On a $f(0)=e^0=1$ et $f'(0)=e^0=1$. La tangente en $0$ a pour équation $y=1+1(x-0)=1+x$. La convexité donne donc $e^x\ge 1+x$ pour tout réel $x$.
**Étape 3 — Choisir.**
La proposition A est correcte. B renverse l'inégalité, C est fausse pour $x=-1$ et D ne correspond qu'à une équation ponctuelle, pas à une inégalité valable pour tout $x$.

> **Conclusion.** La bonne réponse est la proposition A : « $e^x\ge 1+x$ ».`,
    r`**Étape 1 — Utiliser la concavité du logarithme.**
Pour $x>0$, la fonction $f(x)=\ln x$ a pour dérivée seconde $f''(x)=-\frac{1}{x^2}<0$. Elle est donc concave et sa courbe est située en dessous de ses tangentes.
**Étape 2 — Écrire la tangente en $1$.**
On a $f(1)=\ln1=0$ et $f'(1)=\frac{1}{1}=1$. La tangente en $1$ a pour équation $y=0+1(x-1)=x-1$. La concavité donne $f(x)\le y$, soit $\ln x\le x-1$.
**Étape 3 — Choisir.**
La proposition A est correcte. B renverse le sens de l'inégalité, C échoue par exemple en $x=2$ et D échoue également en $x=2$.

> **Conclusion.** La bonne réponse est la proposition A : « $\ln x\le x-1$ ».`,
    r`**Étape 1 — Calculer $f(0)$ directement.**
Pour $f(x)=e^x-(1+x)$, on remplace $x$ par $0$ : $f(0)=e^0-(1+0)=1-1=0$.
**Étape 2 — Interpréter ce résultat.**
La valeur $f(0)=0$ montre que l'inégalité $e^x\ge1+x$ est une égalité en $x=0$ : la courbe de l'exponentielle et sa tangente en $0$ se rencontrent en ce point.
**Étape 3 — Conclure.**
Le nombre demandé est $0$. On peut vérifier que $f$ atteint bien son minimum en $0$ : $f'(x)=e^x-1$ s'annule pour $x=0$ et change de signe, et $f(0)=0$.

> **Conclusion.** La réponse est $\boxed{0}$.`,
    r`**Étape 1 — Rappeler le critère de convexité.**
La fonction $x\mapsto e^x$ est deux fois dérivable sur $\mathbb{R}$ et sa dérivée seconde est $e^x>0$ pour tout réel $x$. Elle est donc strictement convexe sur $\mathbb{R}$.
**Étape 2 — Appliquer la propriété des tangentes.**
La courbe d'une fonction convexe est au-dessus de toutes ses tangentes. La tangente à l'exponentielle au point d'abscisse $0$ est $y=1+x$, donc $e^x\ge1+x$ pour tout réel $x$.
**Étape 3 — Conclure.**
L'inégalité proposée est vraie, avec égalité uniquement en $x=0$. L'affirmation est donc vraie.

> **Conclusion.** La réponse est « vrai ».`,
    r`**Étape 1 — Élever au carré les deux membres.**
Les quantités $\sqrt{ab}$ et $\frac{a+b}{2}$ sont positives. L'inégalité $\sqrt{ab}\le\frac{a+b}{2}$ équivaut donc à $ab\le\frac{(a+b)^2}{4}$, c'est-à-dire à $4ab\le(a+b)^2$.
**Étape 2 — Reconnaître une identité remarquable.**
On a $(a+b)^2-4ab=a^2+2ab+b^2-4ab=a^2-2ab+b^2=(a-b)^2$. Ce carré est toujours positif ou nul, donc l'inégalité est vraie, avec égalité lorsque $a=b$.
**Étape 3 — Choisir.**
La proposition A est correcte. B renverse l'inégalité, C et D sont fausses dès que $a$ et $b$ sont proches ou égaux.

> **Conclusion.** La bonne réponse est la proposition A : « $\sqrt{ab}\le\frac{a+b}{2}$ ».`,
    r`**Étape 1 — Retrouver les deux bornes.**
Pour $x>0$, la concavité du logarithme donne $\ln x\le x-1$ grâce à la tangente en $1$. En appliquant cette inégalité à $\frac{1}{x}>0$, on obtient $\ln\frac{1}{x}\le\frac{1}{x}-1$.
**Étape 2 — Renverser la seconde inégalité.**
Comme $\ln\frac{1}{x}=-\ln x$, on a $-\ln x\le\frac{1}{x}-1$, soit en multipliant par $-1$ : $\ln x\ge1-\frac{1}{x}$. En regroupant, $1-\frac{1}{x}\le\ln x\le x-1$.
**Étape 3 — Choisir.**
La proposition A est correcte. B, C et D ne respectent pas simultanément les deux bornes ou en inversent le sens, comme le montre $x=2$.

> **Conclusion.** La bonne réponse est la proposition A : « $1-\frac{1}{x}\le\ln x\le x-1$ ».`,
    r`**Étape 1 — Identifier la borne inférieure.**
Dans l'encadrement $1-\frac{1}{x}\le\ln x\le x-1$ valable pour $x>0$, la borne inférieure est l'expression $1-\frac{1}{x}$.
**Étape 2 — Remplacer $x$ par $2$.**
On obtient $1-\frac{1}{2}=\frac{2}{2}-\frac{1}{2}=\frac{1}{2}=0{,}5$.
**Étape 3 — Conclure.**
La borne inférieure vaut $0{,}5$. On vérifie que $\ln2\approx0{,}693$ est bien compris entre $0{,}5$ et $2-1=1$.

> **Conclusion.** La réponse est $\boxed{0.5}$.`,
    r`**Étape 1 — Se ramener à l'inégalité du logarithme.**
Pour $t>-1$, posons $u=1+t>0$. L'inégalité classique $\ln u\le u-1$ s'écrit alors $\ln(1+t)\le(1+t)-1=t$.
**Étape 2 — Préciser le cas d'égalité.**
La concavité du logarithme donne l'égalité seulement lorsque $u=1$, c'est-à-dire $t=0$. Pour $t\ne0$, l'inégalité est stricte.
**Étape 3 — Choisir.**
La proposition C est correcte. A, B et D ne sont pas valables pour tout $t>-1$ : par exemple en $t=1$, on a $\ln2>0$, $\ln2>\frac{1}{2}$ et $\ln2>-1$.

> **Conclusion.** La bonne réponse est la proposition C : « $t$ ».`,
    r`**Étape 1 — Rappeler la bonne inégalité.**
Le formulaire donne, pour tout réel $x\ge0$, l'inégalité $\cos x\ge1-\frac{x^2}{2}$. L'inégalité proposée par l'énoncé est donc renversée.
**Étape 2 — Justifier le sens réel.**
Posons $g(x)=\cos x-\left(1-\frac{x^2}{2}\right)$. Alors $g'(x)=x-\sin x$, qui est positif pour $x\ge0$ car $\sin x\le x$. Comme $g(0)=0$, on obtient $g(x)\ge0$, soit $\cos x\ge1-\frac{x^2}{2}$.
**Étape 3 — Conclure.**
L'énoncé affirme $\cos x\le1-\frac{x^2}{2}$, ce qui est faux dès que $x>0$ par exemple en $x=1$. L'affirmation est donc fausse.

> **Conclusion.** La réponse est « faux ».`,
    r`**Étape 1 — Retenir les deux encadrements de référence.**
Pour $x\ge0$, on sait que $\sin x\le x$. De plus, pour $x\in\left[0\,;\,\frac{\pi}{2}\right[$, on a $x\le\tan x$.
**Étape 2 — Assembler les inégalités.**
En réunissant ces deux résultats sur $\left[0\,;\,\frac{\pi}{2}\right[$, on obtient $\sin x\le x\le\tan x$. En $0$, les trois quantités sont nulles ; pour $x>0$, les inégalités sont strictes.
**Étape 3 — Choisir.**
La proposition C est correcte. A, B et D inversent au moins l'une des deux inégalités et sont fausses pour un réel $x$ petit et strictement positif.

> **Conclusion.** La bonne réponse est la proposition C : « $\sin x\le x\le\tan x$ ».`,
    r`**Étape 1 — Étudier la fonction écart.**
Considérons $f(x)=e^x-e\,x$ sur $\mathbb{R}$. Sa dérivée est $f'(x)=e^x-e$. Elle s'annule lorsque $e^x=e$, c'est-à-dire pour $x=1$.
**Étape 2 — Déterminer le minimum.**
La dérivée est négative pour $x<1$ et positive pour $x>1$, donc $f$ atteint son minimum global en $x=1$. Ce minimum vaut $f(1)=e^1-e\times1=e-e=0$.
**Étape 3 — Conclure.**
Comme $f(x)\ge f(1)=0$ pour tout réel $x$, on a $e^x\ge e\,x$, avec égalité exactement lorsque $x=1$. Le réel demandé est donc $1$.

> **Conclusion.** La réponse est $\boxed{1}$.`,
    r`**Étape 1 — Utiliser l'inégalité $\ln(1+t)\le t$.**
Pour $x<1$, on a $-x>-1$. En appliquant l'inégalité classique $\ln(1+t)\le t$ avec $t=-x$, on obtient $\ln(1-x)\le -x$.
**Étape 2 — En déduire l'inégalité voulue.**
En multipliant par $-1$, on a $-\ln(1-x)\ge x$, soit $\ln\frac{1}{1-x}\ge x$. Comme la fonction exponentielle est strictement croissante, on en déduit $\frac{1}{1-x}\ge e^x$, c'est-à-dire $e^x\le\frac{1}{1-x}$.
**Étape 3 — Choisir.**
La proposition B est correcte. A, C et D sont fausses par exemple pour $x=\frac{1}{2}$.

> **Conclusion.** La bonne réponse est la proposition B : « $e^x\le\frac{1}{1-x}$ ».`,
    r`**Étape 1 — Remplacer $x$ par $1$.**
On considère l'expression $1-\frac{x^2}{2}$. En remplaçant $x$ par $1$, on obtient $1-\frac{1^2}{2}=1-\frac{1}{2}$.
**Étape 2 — Effectuer le calcul.**
On a $1-\frac{1}{2}=\frac{2}{2}-\frac{1}{2}=\frac{1}{2}=0{,}5$.
**Étape 3 — Conclure.**
La valeur demandée est $0{,}5$. L'inégalité $\cos x\ge1-\frac{x^2}{2}$ donne donc $\cos1\ge0{,}5$, ce qui est cohérent puisque $\cos1\approx0{,}540$.

> **Conclusion.** La réponse est $\boxed{0.5}$.`,
    r`**Étape 1 — Se ramener à l'encadrement du logarithme.**
Pour $t>-1$, on pose $u=1+t>0$. L'inégalité classique $\ln u\le u-1$ devient $\ln(1+t)\le t$.
**Étape 2 — Chercher le cas d'égalité.**
L'égalité $\ln u=u-1$ se produit exactement pour $u=1$, car la courbe du logarithme est strictement en dessous de sa tangente en $1$ pour $u\ne1$. On résout donc $1+t=1$.
**Étape 3 — Conclure.**
On obtient $t=0$. En ce point, $\ln(1+0)=\ln1=0$ et $t=0$, donc l'égalité est bien vérifiée. Le nombre attendu est $0$.

> **Conclusion.** La réponse est « 0 ».`,
    r`**Étape 1 — Vérifier A et B.**
A : la convexité de l'exponentielle donne $e^x\ge1+x$ pour tout réel $x$. A est vraie. B : la concavité du logarithme donne $\ln x\le x-1$ pour tout $x>0$. B est vraie.
**Étape 2 — Réfuter C.**
C : l'inégalité arithmético-géométrique s'écrit $\sqrt{ab}\le\frac{a+b}{2}$, et non l'inverse. Pour $a=2$ et $b=8$, on a $\sqrt{ab}=4$ et $\frac{a+b}{2}=5$, donc C est fausse.
**Étape 3 — Vérifier D.**
D : pour tout $x\ge0$, on a $\sin x\le x$, autre inégalité classique du formulaire. D est vraie. Les affirmations vraies sont A, B et D.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Pour tout $x\in\mathbb{R}$, $e^x\ge 1+x$. », la proposition B : « Pour tout $x>0$, $\ln x\le x-1$. » et la proposition D : « Pour tout $x\ge0$, $\sin x\le x$. ».`,
    r`**Étape 1 — Utiliser l'inégalité $e^x\ge1+x$.**
Pour $x\ge0$, l'inégalité $e^x\ge1+x$ est vraie. Pour obtenir la borne renforcée, posons $h(x)=e^x-\left(1+x+\frac{x^2}{2}\right)$.
**Étape 2 — Étudier les variations de $h$.**
On a $h'(x)=e^x-1-x$. Or $e^x\ge1+x$ pour tout réel $x$, donc $h'(x)\ge0$ pour $x\ge0$. La fonction $h$ est croissante sur $[0\,;\,+\infty[$ et $h(0)=1-1-0=0$, donc $h(x)\ge0$ pour $x\ge0$.
**Étape 3 — Choisir.**
On en déduit $e^x\ge1+x+\frac{x^2}{2}$, ce qui correspond à la proposition B. A, C et D sont fausses par exemple en $x=1$.

> **Conclusion.** La bonne réponse est la proposition B : « $e^x\ge 1+x+\frac{x^2}{2}$ ».`,
    r`**Étape 1 — Identifier la moyenne arithmétique.**
Pour $a=2$ et $b=8$, la moyenne arithmétique est $\frac{a+b}{2}=\frac{2+8}{2}$.
**Étape 2 — Calculer la valeur.**
On obtient $\frac{10}{2}=5$. La moyenne géométrique vaut quant à elle $\sqrt{ab}=\sqrt{2\times8}=\sqrt{16}=4$.
**Étape 3 — Conclure.**
La moyenne arithmétique vaut $5$. On vérifie bien l'inégalité $\sqrt{ab}\le\frac{a+b}{2}$, puisqu'ici $4\le5$, avec égalité seulement si $a=b$.

> **Conclusion.** La réponse est $\boxed{5}$.`,
    r`**Étape 1 — Vérifier A et B.**
A : $e^x\ge e\,x$ pour tout réel $x$, car $x\mapsto e^x-e\,x$ atteint son minimum $0$ en $x=1$. A est vraie. B : $\ln(1+t)\le t$ pour tout $t>-1$, d'après l'encadrement du logarithme. B est vraie.
**Étape 2 — Vérifier C et réfuter D.**
C : pour $x\ge0$, on a $\ln(1+x)\ge x-\frac{x^2}{2}$, autre inégalité du formulaire. C est vraie. D : le bon sens est $\cos x\ge1-\frac{x^2}{2}$ pour tout réel $x$. D est fausse.
**Étape 3 — Conclure.**
Les affirmations vraies sont A, B et C.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Pour tout $x\in\mathbb{R}$, $e^x\ge e\,x$. », la proposition B : « Pour tout $t>-1$, $\ln(1+t)\le t$. » et la proposition C : « Pour tout $x\ge0$, $\ln(1+x)\ge x-\frac{x^2}{2}$. ».`,
    r`**Étape 1 — Remplacer $x$ par $2$.**
On considère l'expression $1+x+\frac{x^2}{2}$. En remplaçant $x$ par $2$, on obtient $1+2+\frac{2^2}{2}$.
**Étape 2 — Effectuer le calcul.**
On a $1+2+\frac{4}{2}=1+2+2=5$. La borne obtenue est donc $5$, strictement inférieure à $e^2$.
**Étape 3 — Conclure.**
La borne vaut $5$. L'inégalité $e^x\ge1+x+\frac{x^2}{2}$ donne donc $e^2\ge5$, ce qui est cohérent puisque $e^2\approx7{,}389$.

> **Conclusion.** La réponse est $\boxed{5}$.`,
    r`**Étape 1 — Vérifier A, B et C.**
A : pour $x>0$, l'encadrement $1-\frac{1}{x}\le\ln x\le x-1$ est classique. A est vraie. B : pour $x\ge0$, $\sin x\ge x-\frac{x^3}{6}$. B est vraie. C : pour tout réel $x$, $\cos x\ge1-\frac{x^2}{2}$. C est vraie.
**Étape 2 — Réfuter D.**
D : sur $\left[0\,;\,\frac{\pi}{2}\right[$, l'inégalité correcte est $\sin x\le x$, et non $x\le\sin x$. Par exemple pour $x=\frac{\pi}{6}$, on a $x\approx0{,}524$ et $\sin x=\frac{1}{2}=0{,}5$, donc $x>\sin x$. D est fausse.
**Étape 3 — Conclure.**
Les affirmations vraies sont A, B et C.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Pour tout $x>0$, $1-\frac{1}{x}\le\ln x\le x-1$. », la proposition B : « Pour tout $x\ge0$, $\sin x\ge x-\frac{x^3}{6}$. » et la proposition C : « Pour tout $x\in\mathbb{R}$, $\cos x\ge 1-\frac{x^2}{2}$. ».`,
  ],
  "tle-derivation-convexite-p10-s6": [
    r`**Étape 1 — Exploiter la dérivée en un extremum intérieur.**
Si $f'(c)>0$, la fonction est localement croissante autour de $c$ : les valeurs à droite dépassent $f(c)$ et celles à gauche sont inférieures, donc $f(c)$ n'est pas un extremum. Si $f'(c)<0$, le raisonnement s'inverse.
**Étape 2 — Conclure sur la condition nécessaire.**
Seul le cas $f'(c)=0$ reste possible. Ainsi, une fonction dérivable sur un intervalle ouvert et admettant un extremum local en $c$ vérifie nécessairement $f'(c)=0$.
**Étape 3 — Choisir.**
La proposition A est correcte. B, C et D ne sont pas des conditions nécessaires : une fonction peut avoir un extremum sans que $f''(c)$ ou $f(c)$ soit nul.

> **Conclusion.** La bonne réponse est la proposition A : « $f'(c)=0$ ».`,
    r`**Étape 1 — Dériver et chercher les points critiques.**
Pour $f(x)=x^2$, on a $f'(x)=2x$. La dérivée s'annule si et seulement si $x=0$.
**Étape 2 — Identifier la nature du point critique.**
La dérivée seconde est $f''(x)=2>0$ : la fonction est strictement convexe sur $\mathbb{R}$. Le point d'abscisse $0$ est donc l'unique minimum global, et $f(0)=0$.
**Étape 3 — Choisir.**
La proposition B est correcte. En $x=-1$, $x=1$ et $x=2$, les valeurs respectives sont $1$, $1$ et $4$, toutes supérieures à $f(0)=0$.

> **Conclusion.** La bonne réponse est la proposition B : « $x=0$ ».`,
    r`**Étape 1 — Trouver le point critique.**
Pour $f(x)=x^2-4x+3$, on a $f'(x)=2x-4$. On résout $f'(x)=0$ : $2x-4=0$ donne $x=2$.
**Étape 2 — Vérifier qu'il s'agit d'un minimum.**
La dérivée seconde est $f''(x)=2>0$, donc $f$ est strictement convexe sur $\mathbb{R}$. Le minimum global est atteint en $x=2$.
**Étape 3 — Calculer la valeur.**
On remplace $x$ par $2$ : $f(2)=2^2-4\times2+3=4-8+3=-1$. Le minimum vaut donc $-1$.

> **Conclusion.** La réponse est $\boxed{-1}$.`,
    r`**Étape 1 — Rappeler le rôle de $f'(c)=0$.**
L'annulation de la dérivée est une condition nécessaire pour un extremum local d'une fonction dérivable, mais elle n'est pas suffisante.
**Étape 2 — Construire un contre-exemple.**
Pour $f(x)=x^3$, on a $f'(x)=3x^2$, donc $f'(0)=0$. Pourtant $f'(x)\ge0$ pour tout réel $x$ : la fonction $x^3$ est strictement croissante sur $\mathbb{R}$.
**Étape 3 — Conclure.**
En $0$, la fonction continue de croître : $f(x)<f(0)$ pour $x<0$ et $f(x)>f(0)$ pour $x>0$. Il n'y a donc ni maximum ni minimum local en $0$, et l'affirmation est fausse.

> **Conclusion.** La réponse est « faux ».`,
    r`**Étape 1 — Étudier la dérivée de $x^3$.**
Pour $f(x)=x^3$, on a $f'(x)=3x^2$, qui s'annule en $0$. Cependant $f'(x)\ge0$ pour tout réel $x$, avec égalité seulement en $0$.
**Étape 2 — Comparer les valeurs autour de $0$.**
Si $x<0$, alors $x^3<0=f(0)$ : $f(0)$ n'est pas un minimum. Si $x>0$, alors $x^3>0=f(0)$ : $f(0)$ n'est pas un maximum.
**Étape 3 — Choisir.**
La fonction $x^3$ est strictement croissante sur $\mathbb{R}$ et ne présente aucun extremum en $0$. La proposition C est donc correcte.

> **Conclusion.** La bonne réponse est la proposition C : « ni minimum ni maximum local ».`,
    r`**Étape 1 — Utiliser la définition de la convexité.**
Si $f$ admet un minimum local en $c$ sur $I$, il existe un voisinage de $c$ dans lequel $f(c)\le f(x)$. Supposons qu'il existe $y\in I$ tel que $f(y)<f(c)$.
**Étape 2 — Obtenir une contradiction.**
Pour $x$ compris entre $c$ et $y$ et suffisamment proche de $c$, la convexité de $f$ donne $f(x)\le$ valeur de la corde entre $(c\,;\,f(c))$ et $(y\,;\,f(y))$. Cette valeur est strictement inférieure à $f(c)$, ce qui contredit le caractère local du minimum.
**Étape 3 — Choisir.**
Aucun point de $I$ ne peut avoir une valeur inférieure à $f(c)$ : le minimum local est donc global. La proposition A est correcte.

> **Conclusion.** La bonne réponse est la proposition A : « un minimum global ».`,
    r`**Étape 1 — Situer le maximum d'une fonction convexe sur un segment.**
Pour $f$ convexe sur $[a\,;\,b]$, le formulaire indique que le maximum est atteint en $a$ ou en $b$. Ici $f(x)=x^2$ est convexe sur $[0\,;\,2]$.
**Étape 2 — Comparer les valeurs aux bornes.**
Aux extrémités, $f(0)=0^2=0$ et $f(2)=2^2=4$. La plus grande des deux valeurs est $4$.
**Étape 3 — Conclure.**
Le maximum de $f$ sur $[0\,;\,2]$ vaut $4$, atteint en $x=2$. On peut aussi noter que $f$ est croissante sur $[0\,;\,2]$, car $f'(x)=2x\ge0$.

> **Conclusion.** La réponse est $\boxed{4}$.`,
    r`**Étape 1 — Rappeler la propriété du maximum.**
Si $f$ est convexe sur un segment $[a\,;\,b]$, la courbe est située sous la corde joignant $(a\,;\,f(a))$ et $(b\,;\,f(b))$. Par conséquent, le maximum de $f$ sur $[a\,;\,b]$ est atteint en $a$ ou en $b$.
**Étape 2 — Écarter les autres possibilités.**
Le milieu de l'intervalle ou un point critique intérieur ne donne pas le maximum en général : pour $f(x)=x^2$ sur $[-1\,;\,2]$, le maximum $4$ est atteint en $2$, pas en $0$.
**Étape 3 — Choisir.**
La proposition B est correcte.

> **Conclusion.** La bonne réponse est la proposition B : « en $a$ ou en $b$ ».`,
    r`**Étape 1 — Utiliser la stricte convexité.**
Si $f$ est strictement convexe et dérivable sur $I$, sa courbe est strictement au-dessus de chacune de ses tangentes, sauf au point de contact. La tangente au point d'abscisse $c$ a pour équation $y=f(c)+f'(c)(x-c)$.
**Étape 2 — Exploiter $f'(c)=0$.**
Comme $f'(c)=0$, cette tangente est la droite horizontale $y=f(c)$. Pour tout $x\ne c$, la stricte convexité donne $f(x)>f(c)$.
**Étape 3 — Conclure.**
La valeur $f(c)$ est donc strictement inférieure à toutes les autres valeurs prises par $f$ sur $I$ : $c$ est l'unique minimum global de $f$ sur $I$, et l'affirmation est vraie.

> **Conclusion.** La réponse est « vrai ».`,
    r`**Étape 1 — Calculer la dérivée.**
Pour $f(x)=x^2-2x+3$, on a $f'(x)=2x-2$. La dérivée s'annule lorsque $2x-2=0$, c'est-à-dire $x=1$.
**Étape 2 — Identifier le minimum.**
La dérivée seconde vaut $f''(x)=2>0$. La fonction est donc strictement convexe sur $\mathbb{R}$ et son minimum global est atteint en $x=1$.
**Étape 3 — Choisir.**
La proposition C est correcte. On peut vérifier que $f(1)=1-2+3=2$, alors que $f(-1)=6$, $f(0)=3$ et $f(2)=3$.

> **Conclusion.** La bonne réponse est la proposition C : « $x=1$ ».`,
    r`**Étape 1 — Déterminer l'abscisse du minimum.**
Pour $f(x)=x^2-2x+3$, la dérivée est $f'(x)=2x-2$. Elle s'annule en $x=1$, et $f''(x)=2>0$ montre que ce point critique est un minimum global.
**Étape 2 — Calculer la valeur minimale.**
On remplace $x$ par $1$ dans l'expression de $f$ : $f(1)=1^2-2\times1+3=1-2+3=2$.
**Étape 3 — Conclure.**
Le minimum de $f$ sur $\mathbb{R}$ vaut $2$. On peut aussi écrire $f(x)=(x-1)^2+2$, ce qui met directement en évidence ce minimum.

> **Conclusion.** La réponse est $\boxed{2}$.`,
    r`**Étape 1 — Interpréter l'hypothèse.**
Une fonction strictement convexe et dérivable sur $I$ possède une courbe située strictement au-dessus de ses tangentes, sauf au point de contact.
**Étape 2 — Utiliser la tangente horizontale.**
En $c$, la condition $f'(c)=0$ signifie que la tangente est horizontale et a pour équation $y=f(c)$. La stricte convexité impose alors $f(x)>f(c)$ pour tout $x\in I$ différent de $c$.
**Étape 3 — Choisir.**
Ainsi $f(c)$ est la plus petite valeur de $f$ sur $I$, atteinte uniquement en $c$. La proposition A est correcte ; B inverse minimum et maximum, C et D sont fausses.

> **Conclusion.** La bonne réponse est la proposition A : « $c$ est l'unique minimum global de $f$ sur $I$ ».`,
    r`**Étape 1 — Chercher le point critique.**
Pour $f(x)=e^x-x$, on a $f'(x)=e^x-1$. La dérivée s'annule lorsque $e^x=1$, c'est-à-dire $x=0$.
**Étape 2 — Montrer qu'il s'agit d'un minimum global.**
La dérivée seconde est $f''(x)=e^x>0$ pour tout réel $x$ : $f$ est strictement convexe sur $\mathbb{R}$. Le point critique $0$ est donc l'unique minimum global.
**Étape 3 — Calculer la valeur.**
On remplace $x$ par $0$ : $f(0)=e^0-0=1-0=1$. Le minimum vaut donc $1$.

> **Conclusion.** La réponse est $\boxed{1}$.`,
    r`**Étape 1 — Repérer les candidats pour le maximum.**
Sur le segment $[-1\,;\,2]$, le maximum d'une fonction dérivable peut être atteint aux bornes ou en un point critique. Pour $f(x)=x^2$, on a $f'(x)=2x$, qui s'annule en $0$.
**Étape 2 — Comparer les valeurs.**
On calcule $f(-1)=(-1)^2=1$, $f(0)=0$ et $f(2)=2^2=4$. La plus grande valeur est $4$.
**Étape 3 — Conclure.**
Le maximum de $f$ sur $[-1\,;\,2]$ est atteint en $x=2$. Le nombre attendu est donc $2$.

> **Conclusion.** La réponse est « 2 ».`,
    r`**Étape 1 — Vérifier B, C et D.**
B : si $f$ dérivable admet un extremum local en un point intérieur $c$, alors $f'(c)=0$ est une condition nécessaire. B est vraie. C : pour une fonction convexe, tout minimum local est global. C est vraie. D : sur un segment $[a\,;\,b]$, le maximum d'une fonction convexe est atteint en $a$ ou en $b$. D est vraie.
**Étape 2 — Réfuter A.**
A : la réciproque est fausse. La fonction $f(x)=x^3$ vérifie $f'(0)=0$ mais n'admet ni minimum ni maximum local en $0$, car elle est strictement croissante.
**Étape 3 — Conclure.**
Les affirmations vraies sont B, C et D.

> **Conclusion.** Les bonnes réponses sont la proposition B : « Si $f$ admet un extremum local en $c$ intérieur à son domaine et est dérivable en $c$, alors $f'(c)=0$. », la proposition C : « Si $f$ est convexe sur $I$, tout minimum local de $f$ sur $I$ est un minimum global. » et la proposition D : « Pour $f$ convexe sur $[a\,;\,b]$, le maximum de $f$ est atteint en $a$ ou en $b$. ».`,
    r`**Étape 1 — Calculer les dérivées en $0$.**
Pour $x\mapsto x^2$, $f'(x)=2x$ et $f'(0)=0$, mais $0$ est un minimum. Pour $x\mapsto x^4$, $f'(x)=4x^3$ et $f'(0)=0$, mais $0$ est aussi un minimum. Pour $\cos x$, $f'(x)=-\sin x$ et $f'(0)=0$, mais $0$ est un maximum.
**Étape 2 — Étudier $x^3$.**
Pour $f(x)=x^3$, $f'(x)=3x^2$, donc $f'(0)=0$. Or $f'(x)\ge0$ pour tout $x$, et $x^3$ est strictement croissante. Elle ne possède donc pas d'extremum en $0$.
**Étape 3 — Choisir.**
La proposition D est correcte : $x\mapsto x^3$ fournit le contre-exemple classique à la réciproque.

> **Conclusion.** La bonne réponse est la proposition D : « $x\mapsto x^3$ ».`,
    r`**Étape 1 — Dériver sur $]0\,;\,+\infty[$.**
Pour $f(x)=\ln x-x$, on a $f'(x)=\frac{1}{x}-1=\frac{1-x}{x}$. Comme $x>0$, le signe de $f'(x)$ est celui de $1-x$.
**Étape 2 — Dresser le tableau de variations.**
La dérivée est positive pour $0<x<1$ et négative pour $x>1$. La fonction $f$ est donc croissante sur $]0\,;\,1]$ puis décroissante sur $[1\,;\,+\infty[$ : elle admet un maximum global en $x=1$.
**Étape 3 — Calculer ce maximum.**
On remplace $x$ par $1$ : $f(1)=\ln1-1=0-1=-1$. Le maximum vaut donc $-1$.

> **Conclusion.** La réponse est $\boxed{-1}$.`,
    r`**Étape 1 — Vérifier B, C et D.**
B : si $f$ est strictement convexe avec $f'(c)=0$, la tangente horizontale en $c$ est strictement sous la courbe ailleurs, donc $c$ est l'unique minimum global. B est vraie. C : $x\mapsto x^3$ a pour dérivée $3x^2$, qui s'annule en $0$ sans extremum. C est vraie. D : une fonction convexe sur $[a\,;\,b]$ atteint son maximum en $a$ ou en $b$. D est vraie.
**Étape 2 — Réfuter A.**
A : une fonction strictement convexe avec $f'(c)=0$ donne un minimum global en $c$, et non un maximum. A est fausse.
**Étape 3 — Conclure.**
Les affirmations vraies sont B, C et D.

> **Conclusion.** Les bonnes réponses sont la proposition B : « Une fonction strictement convexe sur $I$ et telle que $f'(c)=0$ admet en $c$ son unique minimum global. », la proposition C : « La fonction $x\mapsto x^3$ montre que la condition $f'(c)=0$ n'est pas suffisante pour obtenir un extremum. » et la proposition D : « Sur un segment $[a\,;\,b]$, une fonction convexe atteint son maximum en $a$ ou en $b$. ».`,
    r`**Étape 1 — Chercher les points critiques.**
Pour $f(x)=x^3-3x$, on a $f'(x)=3x^2-3=3(x-1)(x+1)$. Sur $[-2\,;\,2]$, les points critiques sont $x=-1$ et $x=1$.
**Étape 2 — Comparer les valeurs.**
On calcule les valeurs aux points critiques et aux bornes : $f(-2)=-8+6=-2$, $f(-1)=-1+3=2$, $f(1)=1-3=-2$ et $f(2)=8-6=2$.
**Étape 3 — Conclure.**
La plus grande valeur obtenue est $2$, atteinte en $x=-1$ et en $x=2$. Le maximum de $f$ sur $[-2\,;\,2]$ vaut donc $2$.

> **Conclusion.** La réponse est $\boxed{2}$.`,
    r`**Étape 1 — Vérifier A, C et D.**
A : si $f$ est dérivable sur un intervalle ouvert et admet un extremum local en $c$, alors $f'(c)=0$. A est vraie. C : pour une fonction convexe, tout minimum local est global. C est vraie. D : si $f$ est strictement convexe et $f'(c)=0$, la tangente horizontale en $c$ est strictement sous la courbe ailleurs, donc $c$ est l'unique minimum global. D est vraie.
**Étape 2 — Réfuter B.**
B : la réciproque est fausse. La fonction $x\mapsto x^3$ vérifie $f'(0)=0$ mais n'admet pas d'extremum en $0$. B est fausse.
**Étape 3 — Conclure.**
Les affirmations vraies sont A, C et D.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Si $f$ est dérivable sur un intervalle ouvert et admet un extremum local en $c$, alors $f'(c)=0$. », la proposition C : « Si $f$ est convexe sur $I$, un minimum local de $f$ sur $I$ est un minimum global. » et la proposition D : « Si $f$ est strictement convexe sur $I$ et $f'(c)=0$, alors $c$ est l'unique minimum global de $f$ sur $I$. ».`,
  ],
};
