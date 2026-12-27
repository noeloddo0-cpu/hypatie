import type { CahierExerciseInput } from "../types";

/** Cahier d'entraînement — tle-primitives (Primitives). Fichier généré : ne pas modifier à la main. */
const r = String.raw;

export const bank: Record<string, CahierExerciseInput[]> = {
  "tle-integration-p1-s0": [
    { title: r`Définition d'une primitive`, prompt: r`Soit $f$ une fonction définie sur un intervalle $I$. Qu'est-ce qu'une primitive de $f$ sur $I$ ?`, type: "qcm", options: [r`Une fonction $F$ dérivable sur $I$ telle que $F'(x)=f(x)$ pour tout $x\in I$.`, r`Une fonction $F$ dérivable sur $I$ dont la dérivée est la fonction $x\mapsto f'(x)$.`, r`Une fonction $F$ définie sur $I$ telle que $F(x)=f(x)+C$ pour une constante réelle $C$.`, r`L'unique fonction dont la courbe passe par l'origine du repère.`], answer: { type: "qcm", correct: [0] }, difficulty: 1 },
    { title: r`Dérivée d'une primitive en un point`, prompt: r`Si $F(x)=x^2$ est une primitive de $f$ sur $\mathbb{R}$, quelle est la valeur de $f(3)$ ?`, type: "numeric", answer: { type: "numeric", value: 6 }, difficulty: 1 },
    { title: r`Vérifier une primitive`, prompt: r`La fonction $F(x)=x^3$ est-elle une primitive de $f(x)=3x^2$ sur $\mathbb{R}$ ? Répondre oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 1 },
    { title: r`Primitives d'une fonction affine`, prompt: r`Lesquelles des fonctions suivantes sont des primitives de $f(x)=2x$ sur $\mathbb{R}$ ?`, type: "multi", options: [r`$x^2$`, r`$x^2+5$`, r`$x^2-3$`, r`$2$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 1 },
    { title: r`Forme générale des primitives`, prompt: r`Si $F$ est une primitive de $f$ sur un intervalle $I$, quelle est la forme générale des primitives de $f$ sur $I$ ?`, type: "qcm", options: [r`$F(Cx)$`, r`$F(x)\times C$`, r`$F'(x)+C$`, r`$F(x)+C$ pour $C\in\mathbb{R}$`], answer: { type: "qcm", correct: [3] }, difficulty: 2 },
    { title: r`Reconnaître une autre primitive`, prompt: r`Soit $F(x)=x^2+3$. Quelle fonction $G$ est une primitive de la même fonction que $F$ sur $\mathbb{R}$ ?`, type: "qcm", options: [r`$G(x)=x^2+x$`, r`$G(x)=2x$`, r`$G(x)=x^2-7$`, r`$G(x)=x^2+3x$`], answer: { type: "qcm", correct: [2] }, difficulty: 2 },
    { title: r`Primitive vérifiant une condition initiale`, prompt: r`On considère $f(x)=3x^2-2x+1$. Quelle est la valeur en $x=1$ de la primitive $F$ de $f$ sur $\mathbb{R}$ telle que $F(0)=4$ ?`, type: "numeric", answer: { type: "numeric", value: 5 }, difficulty: 2 },
    { title: r`Écart entre deux primitives`, prompt: r`Deux primitives d'une même fonction sur un intervalle $I$ diffèrent-elles toujours par une constante ? Répondre oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 2 },
    { title: r`Propriétés des primitives sur un intervalle`, prompt: r`Lesquelles des affirmations suivantes, portant sur les primitives d'une fonction $f$ sur un intervalle $I$, sont vraies ?`, type: "multi", options: [r`Si $F$ est une primitive de $f$ sur $I$, alors $F+C$ est une primitive de $f$ sur $I$ pour tout $C\in\mathbb{R}$.`, r`Deux primitives d'une même fonction sur un intervalle $I$ ont la même dérivée sur $I$.`, r`Si $F$ et $G$ sont deux primitives de $f$ sur $I$, alors $F-G$ est constante sur $I$.`, r`Toute fonction définie sur $I$ admet une primitive sur $I$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 3 },
    { title: r`Primitive d'une fonction affine avec condition`, prompt: r`Quelle est la valeur en $x=3$ de la primitive $F$ de $f(x)=2x+4$ sur $\mathbb{R}$ telle que $F(1)=0$ ?`, type: "numeric", answer: { type: "numeric", value: 16 }, difficulty: 3 },
    { title: r`Pourquoi deux primitives diffèrent d'une constante`, prompt: r`Soit $F$ et $G$ deux primitives de $f$ sur un intervalle $I$. Pourquoi existe-t-il $C\in\mathbb{R}$ tel que $G=F+C$ sur $I$ ?`, type: "qcm", options: [r`Parce que $G-F$ est continue sur $I$.`, r`Parce que $(G-F)'=0$ sur $I$ et que $G-F$ est dérivable sur $I$.`, r`Parce que $F$ et $G$ sont positives sur $I$.`, r`Parce que $G-F$ est croissante sur $I$.`], answer: { type: "qcm", correct: [1] }, difficulty: 3 },
    { title: r`Valeur d'une primitive avec condition initiale`, prompt: r`Quelle est la valeur en $x=3$ de la primitive $F$ de $f(x)=2x+1$ sur $\mathbb{R}$ telle que $F(1)=5$ ?`, type: "numeric", answer: { type: "numeric", value: 15 }, difficulty: 3 },
    { title: r`Valeur absolue et primitive sur R`, prompt: r`La fonction $F(x)=|x|$ est-elle une primitive de $f(x)=1$ sur $\mathbb{R}$ ? Répondre oui ou non.`, type: "short", answer: { type: "short", accepted: ["non"] }, difficulty: 4 },
    { title: r`Primitive d'une fonction affine précise`, prompt: r`Quelle est la valeur en $x=0$ de la primitive $F$ de $f(x)=6x-4$ sur $\mathbb{R}$ telle que $F(2)=1$ ?`, type: "numeric", answer: { type: "numeric", value: -3 }, difficulty: 4 },
    { title: r`Caractérisation des primitives`, prompt: r`Lesquelles des affirmations suivantes, portant sur les primitives d'une fonction $f$ sur un intervalle $I$, sont vraies ?`, type: "multi", options: [r`Si $F$ est une primitive de $f$ sur $I$ et si $C\in\mathbb{R}$, alors $F+C$ est une primitive de $f$ sur $I$.`, r`Si $F$ et $G$ sont deux primitives de $f$ sur un intervalle $I$, alors il existe $C\in\mathbb{R}$ tel que $G=F+C$ sur $I$.`, r`Il existe une unique primitive de $f$ sur $I$ qui prend la valeur $0$ en un point $a$ fixé de $I$.`, r`Une fonction de dérivée nulle sur un intervalle peut prendre deux valeurs différentes sur cet intervalle.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 4 },
    { title: r`Primitive sur un domaine en deux morceaux`, prompt: r`Sur $\mathbb{R}^*$, on définit $G$ par $G(x)=1$ si $x>0$ et $G(x)=2$ si $x<0$. Que peut-on dire de $G$ ?`, type: "qcm", options: [r`$G$ n'est pas dérivable sur $\mathbb{R}^*$.`, r`$G$ n'est pas une primitive de la fonction nulle sur $\mathbb{R}^*$ car $G$ n'est pas constante.`, r`$G$ est une primitive de la fonction nulle sur $\mathbb{R}^*$ et pourtant $G$ n'est pas constante sur $\mathbb{R}^*$.`, r`$G$ est l'unique primitive de la fonction nulle sur $\mathbb{R}^*$.`], answer: { type: "qcm", correct: [2] }, difficulty: 4 },
    { title: r`Primitive de la dérivée d'une fonction`, prompt: r`Soit $f$ une fonction dérivable sur $\mathbb{R}$ et $F$ une primitive de $f'$ sur $\mathbb{R}$. La fonction $F-f$ est-elle constante sur $\mathbb{R}$ ? Répondre oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 5 },
    { title: r`Primitives, intervalle et théorème de Rolle`, prompt: r`Soit $f$ une fonction définie sur un intervalle $I$ et $F$ une primitive de $f$ sur $I$. Lesquelles des affirmations suivantes sont vraies ?`, type: "multi", options: [r`Si $F$ est une primitive de $f$ sur $I$, alors toute primitive de $f$ sur $I$ est de la forme $F+C$ avec $C\in\mathbb{R}$.`, r`Si $F$ et $G$ sont deux primitives de $f$ sur $\mathbb{R}^*$, alors $G-F$ est nécessairement constante sur $\mathbb{R}^*$.`, r`Si $F(a)=F(b)$ pour deux points distincts $a,b\in I$, alors $f$ s'annule au moins une fois entre $a$ et $b$.`, r`La fonction $F$ est dérivable sur $I$.`], answer: { type: "multi", correct: [0, 2, 3] }, difficulty: 5 },
    { title: r`Extremum local d'une primitive`, prompt: r`Soit $F$ une primitive de $f$ sur $\mathbb{R}$. Si $F$ admet un extremum local en $a$, alors $f(a)=0$. Répondre oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 6 },
    { title: r`Primitives concrètes d'une fonction affine`, prompt: r`Lesquelles des affirmations suivantes, portant sur la fonction $f(x)=2x+1$ sur $\mathbb{R}$, sont vraies ?`, type: "multi", options: [r`La fonction $F(x)=x^2+x+1$ est une primitive de $f$ sur $\mathbb{R}$.`, r`La fonction $F(x)=x^2+x+5$ est une primitive de $f$ sur $\mathbb{R}$.`, r`La fonction $F(x)=x^2+x$ est l'unique primitive de $f$ sur $\mathbb{R}$ qui s'annule en $0$.`, r`La fonction $F(x)=x^2-x+1$ est une primitive de $f$ sur $\mathbb{R}$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 6 },
  ],
  "tle-integration-p1-s1": [
    { title: r`Théorème d'existence des primitives`, prompt: r`Soit $f$ une fonction continue sur un intervalle $I$. Que garantit le théorème d'existence des primitives ?`, type: "qcm", options: [r`Une unique primitive sur $I$.`, r`Au moins une primitive sur $I$.`, r`Aucune primitive sur $I$ en général.`, r`Une primitive seulement si elle est dérivable sur $I$.`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Primitive d'un monôme`, prompt: r`La fonction $f(x)=3x^2$ est continue sur $\mathbb{R}$. Quelle est la valeur en $x=2$ de l'unique primitive $F$ de $f$ sur $\mathbb{R}$ telle que $F(0)=0$ ?`, type: "numeric", answer: { type: "numeric", value: 8 }, difficulty: 1 },
    { title: r`Continuité de la valeur absolue`, prompt: r`La fonction $f(x)=|x|$ est-elle continue sur $\mathbb{R}$ ? Répondre oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 1 },
    { title: r`Continuité sur un intervalle`, prompt: r`Lesquelles des fonctions suivantes sont continues sur l'intervalle indiqué ?`, type: "multi", options: [r`$x\mapsto x^2+3x-1$ sur $\mathbb{R}$`, r`$x\mapsto \dfrac{1}{x-1}$ sur $]1\,;\,+\infty[$`, r`$x\mapsto \sqrt{x}$ sur $[0\,;\,+\infty[$`, r`$x\mapsto \dfrac{1}{x}$ sur $\mathbb{R}$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 1 },
    { title: r`Justifier l'existence d'une primitive`, prompt: r`Pourquoi la fonction $f(x)=e^x$ admet-elle une primitive sur $\mathbb{R}$ ?`, type: "qcm", options: [r`Parce que $f$ est continue sur l'intervalle $\mathbb{R}$.`, r`Parce que $f$ est paire.`, r`Parce que $f$ est croissante sur $\mathbb{R}$.`, r`Parce que $f$ s'annule en $0$.`], answer: { type: "qcm", correct: [0] }, difficulty: 2 },
    { title: r`Fonction en escalier et primitive`, prompt: r`La fonction $f$ définie sur $\mathbb{R}$ par $f(x)=0$ si $x<0$ et $f(x)=1$ si $x\geq0$ admet-elle une primitive sur $\mathbb{R}$ ?`, type: "qcm", options: [r`Oui, elle est constante sur chaque demi-droite.`, r`Oui, car elle est définie sur $\mathbb{R}$.`, r`Non, une primitive serait de dérivée nulle à gauche et égale à $1$ à droite, ce qui est incompatible avec la dérivabilité en $0$.`, r`Oui, car toute fonction bornée admet une primitive.`], answer: { type: "qcm", correct: [2] }, difficulty: 2 },
    { title: r`Primitive d'une fonction affine`, prompt: r`La fonction $f(x)=2x$ est continue sur $\mathbb{R}$. Quelle est la valeur en $x=3$ de la primitive $F$ de $f$ sur $\mathbb{R}$ telle que $F(1)=2$ ?`, type: "numeric", answer: { type: "numeric", value: 10 }, difficulty: 2 },
    { title: r`Continuité de l'inverse`, prompt: r`La fonction $f(x)=\dfrac{1}{x}$ est-elle continue sur $]0\,;\,+\infty[$ ? Répondre oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 2 },
    { title: r`Existence et contre-exemple`, prompt: r`Lesquelles des affirmations suivantes, portant sur l'existence de primitives sur un intervalle $I$, sont vraies ?`, type: "multi", options: [r`Toute fonction continue sur un intervalle $I$ admet une primitive sur $I$.`, r`Une fonction qui n'est pas continue sur un intervalle $I$ n'admet aucune primitive sur $I$.`, r`La fonction $x\mapsto \sqrt{x}$ admet une primitive sur $[0\,;\,+\infty[$ car elle y est continue.`, r`La fonction définie par $f(x)=0$ si $x<0$ et $f(x)=1$ si $x\geq0$ admet une primitive sur $\mathbb{R}$.`], answer: { type: "multi", correct: [0, 2] }, difficulty: 3 },
    { title: r`Primitive du cosinus`, prompt: r`La fonction $f(x)=\cos x$ est continue sur $\mathbb{R}$. Quelle est la valeur en $x=\pi$ de la primitive $F$ de $f$ sur $\mathbb{R}$ telle que $F(0)=1$ ?`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 3 },
    { title: r`Pourquoi la fonction en escalier n'a pas de primitive`, prompt: r`Soit $f$ la fonction définie sur $\mathbb{R}$ par $f(x)=0$ si $x<0$ et $f(x)=1$ si $x\geq0$. Pourquoi n'admet-elle pas de primitive sur $\mathbb{R}$ ?`, type: "qcm", options: [r`Parce qu'elle n'est pas définie en $0$.`, r`Parce qu'elle est discontinue en $0$ : si $F'=f$, $F$ serait constante sur $]-\infty\,;\,0[$ et $F(x)=x+C$ sur $[0\,;\,+\infty[$, ce qui rendrait $F$ non dérivable en $0$.`, r`Parce qu'elle n'est pas croissante sur $\mathbb{R}$.`, r`Parce que ses primitives éventuelles seraient négatives.`], answer: { type: "qcm", correct: [1] }, difficulty: 3 },
    { title: r`Primitive de la valeur absolue`, prompt: r`La fonction $f(x)=|x|$ est continue sur $[-1\,;\,1]$. Quelle est la valeur en $x=1$ de la primitive $F$ de $f$ sur $[-1\,;\,1]$ telle que $F(0)=0$ ?`, type: "numeric", answer: { type: "numeric", value: 0.5 }, difficulty: 3 },
    { title: r`Continuité de la fonction en escalier`, prompt: r`La fonction $f$ définie sur $\mathbb{R}$ par $f(x)=0$ si $x<0$ et $f(x)=1$ si $x\geq0$ est-elle continue sur $\mathbb{R}$ ? Répondre oui ou non.`, type: "short", answer: { type: "short", accepted: ["non"] }, difficulty: 4 },
    { title: r`Primitive d'une racine`, prompt: r`La fonction $f(x)=3\sqrt{x}$ est continue sur $]0\,;\,+\infty[$. Quelle est la valeur en $x=4$ de la primitive $F$ de $f$ sur $]0\,;\,+\infty[$ telle que $F(1)=0$ ?`, type: "numeric", answer: { type: "numeric", value: 14 }, difficulty: 4 },
    { title: r`Existence sur divers intervalles`, prompt: r`Lesquelles des affirmations suivantes, portant sur des fonctions $f$ explicites, sont vraies ?`, type: "multi", options: [r`Toute fonction continue sur $\mathbb{R}$ admet une primitive sur $\mathbb{R}$.`, r`La fonction $x\mapsto |x|$ admet une primitive sur $\mathbb{R}$.`, r`La fonction $x\mapsto \dfrac1x$ admet une primitive sur $\mathbb{R}$.`, r`La fonction définie par $f(x)=0$ si $x<0$ et $f(x)=1$ si $x\geq0$ n'admet pas de primitive sur $\mathbb{R}$.`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 4 },
    { title: r`Raccorder deux morceaux de primitives`, prompt: r`Soit $f$ définie sur $\mathbb{R}$ par $f(x)=2x$ si $x<0$ et $f(x)=2x+2$ si $x\geq0$. La fonction $F$ définie par $F(x)=x^2$ si $x<0$ et $F(x)=x^2+2x$ si $x\geq0$ est-elle une primitive de $f$ sur $\mathbb{R}$ ?`, type: "qcm", options: [r`Oui, car $F$ est continue en $0$.`, r`Oui, car $F$ est dérivable sur $\mathbb{R}$ et $F'=f$.`, r`Non, car $f$ n'est pas définie en $0$.`, r`Non, car $F$ n'est pas dérivable en $0$ : le taux d'accroissement tend vers $0$ à gauche et vers $2$ à droite.`], answer: { type: "qcm", correct: [3] }, difficulty: 4 },
    { title: r`Discontinuité et existence d'une primitive`, prompt: r`Une fonction discontinue sur un intervalle $I$ peut-elle tout de même admettre une primitive sur $I$ ? Répondre oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 5 },
    { title: r`Existence et hypothèse de continuité`, prompt: r`Lesquelles des affirmations suivantes, portant sur l'existence de primitives, sont vraies ?`, type: "multi", options: [r`La fonction $f(x)=\sqrt{x}$ admet une primitive sur $[0\,;\,+\infty[$ puisqu'elle y est continue.`, r`La fonction $f(x)=\dfrac{1}{x-1}$ admet une primitive sur $\mathbb{R}$.`, r`La fonction $f(x)=|x|$ est continue sur $\mathbb{R}$ et admet donc une primitive sur $\mathbb{R}$.`, r`La fonction $f$ définie par $f(x)=0$ si $x<0$ et $f(x)=1$ si $x\geq0$ n'admet aucune primitive sur $\mathbb{R}$.`], answer: { type: "multi", correct: [0, 2, 3] }, difficulty: 5 },
    { title: r`Dérivabilité d'une fonction oscillante`, prompt: r`Soit $F$ définie sur $\mathbb{R}$ par $F(x)=x^2\sin\left(\dfrac1x\right)$ si $x\neq0$ et $F(0)=0$. La fonction $F$ est-elle dérivable sur $\mathbb{R}$ ? Répondre oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 6 },
    { title: r`Synthèse sur l'existence des primitives`, prompt: r`Lesquelles des affirmations suivantes, portant sur des fonctions $f$ et un intervalle $I$, sont vraies ?`, type: "multi", options: [r`Si $f$ est continue sur un intervalle $I$, alors $f$ admet une infinité de primitives sur $I$.`, r`Il existe des fonctions continues sur $\mathbb{R}$ qui n'admettent aucune primitive sur $\mathbb{R}$.`, r`La fonction $f$ définie par $f(x)=0$ si $x<0$ et $f(x)=1$ si $x\geq0$ n'admet pas de primitive sur $\mathbb{R}$.`, r`La continuité sur un intervalle $I$ est une condition suffisante, mais pas nécessaire, pour qu'une fonction admette une primitive sur $I$.`], answer: { type: "multi", correct: [0, 2, 3] }, difficulty: 6 },
  ],
  "tle-integration-p1-s2": [
    { title: r`Primitive d'un monôme de degré trois`, prompt: r`Quelle est une primitive de $f(x)=x^3$ sur $\mathbb{R}$ ?`, type: "qcm", options: [r`$\dfrac{x^4}{4}$`, r`$3x^2$`, r`$\dfrac{x^3}{3}$`, r`$x^4$`], answer: { type: "qcm", correct: [0] }, difficulty: 1 },
    { title: r`Primitive d'un monôme avec condition`, prompt: r`Quelle est la valeur en $x=2$ de la primitive $F$ de $f(x)=4x^3$ sur $\mathbb{R}$ telle que $F(1)=2$ ?`, type: "numeric", answer: { type: "numeric", value: 17 }, difficulty: 1 },
    { title: r`Primitive du logarithme sur les positifs`, prompt: r`La fonction $F(x)=\ln x$ est-elle une primitive de $f(x)=\dfrac1x$ sur $]0\,;\,+\infty[$ ? Répondre oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 1 },
    { title: r`Primitives de l'exponentielle`, prompt: r`Lesquelles des fonctions suivantes sont des primitives de $f(x)=e^x$ sur $\mathbb{R}$ ?`, type: "multi", options: [r`$e^x$`, r`$e^x+3$`, r`$e^x-5$`, r`$x e^x$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 1 },
    { title: r`Primitive du sinus`, prompt: r`Quelle est une primitive de $f(x)=\sin x$ sur $\mathbb{R}$ ?`, type: "qcm", options: [r`$\cos x$`, r`$-\cos x$`, r`$\sin x$`, r`$-\sin x$`], answer: { type: "qcm", correct: [1] }, difficulty: 2 },
    { title: r`Primitive de l'inverse de la racine`, prompt: r`Quelle est une primitive de $f(x)=\dfrac{1}{\sqrt{x}}$ sur $]0\,;\,+\infty[$ ?`, type: "qcm", options: [r`$\dfrac{1}{2\sqrt{x}}$`, r`$-\dfrac{1}{\sqrt{x}}$`, r`$\sqrt{x}$`, r`$2\sqrt{x}$`], answer: { type: "qcm", correct: [3] }, difficulty: 2 },
    { title: r`Primitive de l'exponentielle avec condition`, prompt: r`Quelle est la valeur en $x=\ln 4$ de la primitive $F$ de $f(x)=e^x$ sur $\mathbb{R}$ telle que $F(0)=2$ ?`, type: "numeric", answer: { type: "numeric", value: 5 }, difficulty: 2 },
    { title: r`Primitive du logarithme sur les négatifs`, prompt: r`La fonction $F(x)=\ln(-x)$ est-elle une primitive de $f(x)=\dfrac1x$ sur $]-\infty\,;\,0[$ ? Répondre oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 2 },
    { title: r`Primitives d'une constante`, prompt: r`Lesquelles des fonctions suivantes sont des primitives de $f(x)=1$ sur $\mathbb{R}$ ?`, type: "multi", options: [r`$x$`, r`$x+7$`, r`$x^2$`, r`$x-2$`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 3 },
    { title: r`Primitive d'une racine inverse avec condition`, prompt: r`Quelle est la valeur en $x=4$ de la primitive $F$ de $f(x)=\dfrac{1}{\sqrt{x}}$ sur $]0\,;\,+\infty[$ telle que $F(1)=1$ ?`, type: "numeric", answer: { type: "numeric", value: 3 }, difficulty: 3 },
    { title: r`Primitive de l'inverse du carré`, prompt: r`Quelle est une primitive de $f(x)=\dfrac{1}{x^2}$ sur $]0\,;\,+\infty[$ ?`, type: "qcm", options: [r`$\ln(x^2)$`, r`$-\dfrac{1}{x}$`, r`$\dfrac{1}{x}$`, r`$-\dfrac{2}{x^3}$`], answer: { type: "qcm", correct: [1] }, difficulty: 3 },
    { title: r`Primitive de l'inverse du carré avec condition`, prompt: r`Quelle est la valeur en $x=2$ de la primitive $F$ de $f(x)=\dfrac{1}{x^2}$ sur $]0\,;\,+\infty[$ telle que $F(1)=3$ ?`, type: "numeric", answer: { type: "numeric", value: 3.5 }, difficulty: 3 },
    { title: r`Primitive du logarithme de la valeur absolue`, prompt: r`La fonction $F(x)=\ln|x|$ est-elle une primitive de $f(x)=\dfrac1x$ sur $\mathbb{R}^*$ ? Répondre oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 4 },
    { title: r`Primitive du sinus avec condition`, prompt: r`Quelle est la valeur en $x=\dfrac{\pi}{2}$ de la primitive $F$ de $f(x)=\sin x$ sur $\mathbb{R}$ telle que $F(0)=2$ ?`, type: "numeric", answer: { type: "numeric", value: 3 }, difficulty: 4 },
    { title: r`Primitives usuelles sur un intervalle`, prompt: r`Lesquelles des primitives suivantes sont correctes sur l'intervalle indiqué ?`, type: "multi", options: [r`Une primitive de $\dfrac{1}{\sqrt{x}}$ sur $]0\,;\,+\infty[$ est $2\sqrt{x}$.`, r`Une primitive de $\dfrac{1}{x}$ sur $]-\infty\,;\,0[$ est $\ln(-x)$.`, r`Une primitive de $x^n$ sur $\mathbb{R}$ pour $n\in\mathbb{N}$ est $\dfrac{x^{n+1}}{n+1}$.`, r`Une primitive de $\cos x$ sur $\mathbb{R}$ est $-\sin x$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 4 },
    { title: r`Somme de deux primitives usuelles`, prompt: r`Soit $F$ la primitive sur $]0\,;\,+\infty[$ de $f(x)=\dfrac{1}{x^2}+\dfrac{1}{\sqrt{x}}$ telle que $F(1)=0$. Quelle est la valeur de $F(4)$ ?`, type: "qcm", options: [r`$\dfrac{9}{4}$`, r`$3$`, r`$\dfrac{11}{4}$`, r`$\dfrac{13}{4}$`], answer: { type: "qcm", correct: [2] }, difficulty: 4 },
    { title: r`Primitive d'une composée logarithmique`, prompt: r`La fonction $F(x)=\ln\left(x^2+1\right)$ est-elle une primitive de $f(x)=\dfrac{2x}{x^2+1}$ sur $\mathbb{R}$ ? Répondre oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 5 },
    { title: r`Primitives de référence et domaines`, prompt: r`Lesquelles des affirmations suivantes, portant sur des primitives usuelles, sont vraies ?`, type: "multi", options: [r`Sur $]0\,;\,+\infty[$, les primitives de $x\mapsto\dfrac1x$ sont exactement les fonctions $x\mapsto\ln x+C$ avec $C\in\mathbb{R}$.`, r`Sur $]-\infty\,;\,0[$, une primitive de $x\mapsto\dfrac1x$ est $x\mapsto\ln(-x)$.`, r`Sur $\mathbb{R}$, une primitive de $x\mapsto\dfrac{1}{x^2}$ est $x\mapsto-\dfrac1x$.`, r`Sur $]0\,;\,+\infty[$, les primitives de $x\mapsto\dfrac{1}{\sqrt{x}}$ sont exactement les fonctions $x\mapsto2\sqrt{x}+C$ avec $C\in\mathbb{R}$.`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 5 },
    { title: r`Domaine de validité de l'inverse du carré`, prompt: r`La fonction $F(x)=-\dfrac1x$ est-elle une primitive de $f(x)=\dfrac{1}{x^2}$ sur $\mathbb{R}$ ? Répondre oui ou non.`, type: "short", answer: { type: "short", accepted: ["non"] }, difficulty: 6 },
    { title: r`Synthèse sur les primitives usuelles`, prompt: r`Lesquelles des affirmations suivantes, portant sur des fonctions $F$ et $f$ explicites, sont vraies ?`, type: "multi", options: [r`La fonction $F(x)=x^3-x^2+x$ est une primitive de $f(x)=3x^2-2x+1$ sur $\mathbb{R}$.`, r`La fonction $F(x)=e^x+\cos x$ est une primitive de $f(x)=e^x-\sin x$ sur $\mathbb{R}$.`, r`La fonction $F(x)=\ln x-\dfrac1x$ est une primitive de $f(x)=\dfrac1x+\dfrac{1}{x^2}$ sur $]0\,;\,+\infty[$.`, r`La fonction $F(x)=2\sqrt{x}-3x$ est une primitive de $f(x)=\dfrac{1}{\sqrt{x}}-3$ sur $\mathbb{R}$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 6 },
  ],
  "tle-integration-p5-s0": [
    { title: r`Intégrale de $3x^2(x^3+1)^3$`, prompt: r`Quelle est la valeur de $\int_0^1 3x^2(x^3+1)^3\,\mathrm{d}x$ ?`, type: "numeric", answer: { type: "numeric", value: 3.75 }, difficulty: 1 },
    { title: r`Primitive de $u'u^3$`, prompt: r`Une primitive sur un intervalle $I$ de $u'u^3$ est :`, type: "qcm", options: [r`$u^4$`, r`$\frac{u^4}{4}$`, r`$3u^2$`, r`$\frac{u^3}{3}$`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Primitive de $u'u^2$`, prompt: r`A-t-on pour primitive de $u'u^2$ la fonction $\frac{u^3}{3}$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 1 },
    { title: r`Primitive de $2(2x+1)^3$`, prompt: r`Soit $F$ la primitive de $f(x)=2(2x+1)^3$ qui s'annule en $-\frac12$. Quelle est la valeur de $F(0)$ ?`, type: "numeric", answer: { type: "numeric", value: 0.25 }, difficulty: 1 },
    { title: r`Dérivée de $\frac{u^{n+1}}{n+1}$`, prompt: r`La dérivée de $\frac{u^{n+1}}{n+1}$ (pour $n\in\mathbb{N}$) est :`, type: "qcm", options: [r`$u^n$`, r`$(n+1)u'u^n$`, r`$u'u^n$`, r`$n\,u'u^{n-1}$`], answer: { type: "qcm", correct: [2] }, difficulty: 2 },
    { title: r`Intégrale de $x(x^2+1)$`, prompt: r`Quelle est la valeur de $\int_0^1 x(x^2+1)\,\mathrm{d}x$ ?`, type: "numeric", answer: { type: "numeric", value: 0.75 }, difficulty: 2 },
    { title: r`Primitive de $x(x^2+1)^2$`, prompt: r`Une primitive sur $\mathbb{R}$ de $x(x^2+1)^2$ est :`, type: "qcm", options: [r`$\frac{(x^2+1)^3}{6}$`, r`$\frac{(x^2+1)^3}{3}$`, r`$\frac{(x^2+1)^2}{2}$`, r`$\frac{x(x^2+1)^3}{3}$`], answer: { type: "qcm", correct: [0] }, difficulty: 2 },
    { title: r`Formule générale $u'u^n$`, prompt: r`A-t-on pour primitive de $u'u^n$ la fonction $\frac{u^{n+1}}{n+1}$ pour tout entier $n\in\mathbb{N}$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 2 },
    { title: r`Reconnaître la forme $u'u^n$`, prompt: r`Cocher les affirmations vraies sur les primitives de la forme $u'u^n$.`, type: "multi", options: [r`pour tout entier $n\in\mathbb{N}$, une primitive de $u'u^n$ est $\frac{u^{n+1}}{n+1}$`, r`une primitive de $2x(x^2+1)^3$ sur $\mathbb{R}$ est $\frac{(x^2+1)^4}{4}$`, r`une primitive de $3x^2(x^3+1)^2$ sur $\mathbb{R}$ est $\frac{(x^3+1)^3}{3}$`, r`la formule ne vaut que pour $n\ge1$, pas pour $n=0$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 3 },
    { title: r`Primitive de $(2x+1)(x^2+x)^2$`, prompt: r`La primitive de $f(x)=(2x+1)(x^2+x)^2$ qui s'annule en $0$ est :`, type: "qcm", options: [r`$x\mapsto(x^2+x)^3$`, r`$x\mapsto\frac{(x^2+x)^2}{2}$`, r`$x\mapsto2(x^2+x)^3$`, r`$x\mapsto\frac{(x^2+x)^3}{3}$`], answer: { type: "qcm", correct: [3] }, difficulty: 3 },
    { title: r`Intégrale de $x(x^2+1)^3$`, prompt: r`Quelle est la valeur de $\int_0^1 x(x^2+1)^3\,\mathrm{d}x$ ?`, type: "numeric", answer: { type: "numeric", value: 1.875 }, difficulty: 3 },
    { title: r`Primitive de $\frac{(\ln x)^2}{x}$`, prompt: r`Une primitive sur $]0;+\infty[$ de $\frac{(\ln x)^2}{x}$ est :`, type: "qcm", options: [r`$(\ln x)^3$`, r`$\frac{(\ln x)^2}{2}$`, r`$\frac{(\ln x)^3}{3}$`, r`$3(\ln x)^2$`], answer: { type: "qcm", correct: [2] }, difficulty: 3 },
    { title: r`Intégrale de $\frac{(\ln x)^2}{x}$`, prompt: r`A-t-on $\int_1^{\mathrm{e}}\frac{(\ln x)^2}{x}\,\mathrm{d}x=\frac13$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 4 },
    { title: r`Calculs de primitives composées`, prompt: r`Cocher les égalités vraies.`, type: "multi", options: [r`$\int_0^1 x(x^2+1)^3\,\mathrm{d}x=\frac{15}{8}$`, r`$\int_0^1 x(x^2+1)^2\,\mathrm{d}x=\frac76$`, r`$\int_0^{\mathrm{e}}\frac{(\ln x)^2}{x}\,\mathrm{d}x=\frac13$`, r`$\int_0^1 (2x+1)(x^2+x)^2\,\mathrm{d}x=\frac13$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 4 },
    { title: r`Intégrale de $(2x+1)(x^2+x)^2$ sur $[0;2]$`, prompt: r`Quelle est la valeur de $\int_0^2 (2x+1)(x^2+x)^2\,\mathrm{d}x$ ?`, type: "numeric", answer: { type: "numeric", value: 72 }, difficulty: 4 },
    { title: r`Intégrale de $x(x^2+1)^2$ sur $[0;\sqrt3]$`, prompt: r`Quelle est la valeur de $\int_0^{\sqrt3}x(x^2+1)^2\,\mathrm{d}x$ ?`, type: "numeric", answer: { type: "numeric", value: 10.5 }, difficulty: 4 },
    { title: r`Primitive de $x(2x^2+1)^4$`, prompt: r`Une primitive sur $\mathbb{R}$ de $x(2x^2+1)^4$ est :`, type: "qcm", options: [r`$\frac{(2x^2+1)^5}{5}$`, r`$\frac{(2x^2+1)^5}{10}$`, r`$\frac{(2x^2+1)^5}{20}$`, r`$\frac{(2x^2+1)^5}{40}$`], answer: { type: "qcm", correct: [2] }, difficulty: 5 },
    { title: r`Intégrale de $(2x+1)(x^2+x)^2$ sur $[0;1]$`, prompt: r`A-t-on $\int_0^1 (2x+1)(x^2+x)^2\,\mathrm{d}x=\frac83$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 5 },
    { title: r`Synthèse sur la forme $u'u^n$`, prompt: r`Cocher les affirmations vraies sur la forme $u'u^n$.`, type: "multi", options: [r`pour tout entier $n\in\mathbb{N}$, $\left(\frac{u^{n+1}}{n+1}\right)'=u'u^n$`, r`$\int_0^1 x(x^2+1)^3\,\mathrm{d}x=\frac{15}{8}$`, r`$\int_1^{\mathrm{e}}\frac{(\ln x)^2}{x}\,\mathrm{d}x=\frac13$`, r`$\int_0^{\sqrt3}x(x^2+1)^2\,\mathrm{d}x=\frac{63}{2}$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 6 },
    { title: r`Primitive de $x(2x^2+1)^4$ s'annulant en $0$`, prompt: r`Soit $F$ la primitive de $f(x)=x(2x^2+1)^4$ qui s'annule en $0$. Quelle est la valeur de $F(1)$ ?`, type: "numeric", answer: { type: "numeric", value: 12.1 }, difficulty: 6 },
  ],
  "tle-integration-p5-s1": [
    { title: r`Intégrale de $\frac{2x+1}{x^2+x+1}$`, prompt: r`Sachant que $\int_0^1\frac{2x+1}{x^2+x+1}\,\mathrm{d}x=\ln k$, quelle est la valeur de l'entier $k$ ?`, type: "numeric", answer: { type: "numeric", value: 3 }, difficulty: 1 },
    { title: r`Primitive de $\frac{u'}{u}$`, prompt: r`Si $u$ ne s'annule pas sur un intervalle $I$, une primitive de $\frac{u'}{u}$ sur $I$ est :`, type: "qcm", options: [r`$\ln u$`, r`$\ln|u|$`, r`$-\frac{1}{u}$`, r`$\frac{1}{u^2}$`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Dérivée de $\ln|u|$`, prompt: r`A-t-on $(\ln|u|)'=\frac{u'}{u}$ sur tout intervalle où $u$ ne s'annule pas ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 1 },
    { title: r`Dérivée de $\ln(x^2+1)$ en $1$`, prompt: r`Soit $F$ définie sur $\mathbb{R}$ par $F(x)=\ln(x^2+1)$. Quelle est la valeur de $F'(1)$ ?`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 1 },
    { title: r`Primitive de $\frac{u'}{u}$ lorsque $u>0$`, prompt: r`Si $u>0$ sur un intervalle $I$, une primitive de $\frac{u'}{u}$ sur $I$ est :`, type: "qcm", options: [r`$-\ln u$`, r`$\ln(-u)$`, r`$\ln u$`, r`$\frac{1}{u}$`], answer: { type: "qcm", correct: [2] }, difficulty: 2 },
    { title: r`Dérivée de $\ln|2x-1|$ en $0$`, prompt: r`Soit $F$ définie sur $\mathbb{R}\setminus\left\{\frac12\right\}$ par $F(x)=\ln|2x-1|$. Quelle est la valeur de $F'(0)$ ?`, type: "numeric", answer: { type: "numeric", value: -2 }, difficulty: 2 },
    { title: r`Primitive de $\frac{2x+1}{x^2+x+1}$`, prompt: r`Sur $\mathbb{R}$, une primitive de $\frac{2x+1}{x^2+x+1}$ est :`, type: "qcm", options: [r`$\ln(x^2+x+1)$`, r`$\frac12\ln(x^2+x+1)$`, r`$2\ln(x^2+x+1)$`, r`$-\frac{2x+1}{(x^2+x+1)^2}$`], answer: { type: "qcm", correct: [0] }, difficulty: 2 },
    { title: r`Intégrale de $\frac{x}{x^2+1}$ sur $[1;2]$`, prompt: r`A-t-on $\int_1^2\frac{x}{x^2+1}\,\mathrm{d}x=\frac12\ln\frac52$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 2 },
    { title: r`Propriétés de la forme $\frac{u'}{u}$`, prompt: r`Cocher les affirmations vraies sur la forme $\frac{u'}{u}$.`, type: "multi", options: [r`si $u$ ne s'annule pas sur $I$, une primitive de $\frac{u'}{u}$ sur $I$ est $\ln|u|$`, r`sur un intervalle où $u>0$, on a $(\ln u)'=\frac{u'}{u}$`, r`sur un intervalle où $u<0$, on a $(\ln(-u))'=\frac{u'}{u}$`, r`sur un intervalle où $u<0$, une primitive de $\frac{u'}{u}$ est $\ln u$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 3 },
    { title: r`Primitive de $\frac{2x}{x^2+1}$`, prompt: r`Sur $\mathbb{R}$, une primitive de $\frac{2x}{x^2+1}$ est :`, type: "qcm", options: [r`$2\ln(x^2+1)$`, r`$\frac12\ln(x^2+1)$`, r`$\frac{1}{x^2+1}$`, r`$\ln(x^2+1)$`], answer: { type: "qcm", correct: [3] }, difficulty: 3 },
    { title: r`Intégrale de $\frac{4x+2}{x^2+x+1}$`, prompt: r`Sachant que $\int_0^1\frac{4x+2}{x^2+x+1}\,\mathrm{d}x=\ln k$, quelle est la valeur de $k$ ?`, type: "numeric", answer: { type: "numeric", value: 9 }, difficulty: 3 },
    { title: r`Primitive de $\tan x$`, prompt: r`Sur un intervalle où $\cos x$ ne s'annule pas, une primitive de $\tan x=\frac{\sin x}{\cos x}$ est :`, type: "qcm", options: [r`$\ln|\cos x|$`, r`$\frac{1}{\cos^2 x}$`, r`$-\ln|\cos x|$`, r`$\ln|\sin x|$`], answer: { type: "qcm", correct: [2] }, difficulty: 3 },
    { title: r`Intégrale de $\frac{2x+2}{x^2+2x+1}$ sur $[1;2]$`, prompt: r`A-t-on $\int_1^2\frac{2x+2}{x^2+2x+1}\,\mathrm{d}x=\ln\frac94$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 4 },
    { title: r`Calculs d'intégrales de la forme $\frac{u'}{u}$`, prompt: r`Cocher les égalités vraies.`, type: "multi", options: [r`$\int_1^2\frac{x}{x^2+1}\,\mathrm{d}x=\frac12\ln\frac52$`, r`$\int_1^{\mathrm{e}}\frac{1}{x}\,\mathrm{d}x=1$`, r`$\int_0^1\frac{2x+1}{x^2+x+1}\,\mathrm{d}x=\ln3$`, r`$\int_0^1\frac{2x}{x^2+1}\,\mathrm{d}x=\ln3$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 4 },
    { title: r`Intégrale de $\frac{2x+2}{x^2+2x+2}$ sur $[0;2]$`, prompt: r`Sachant que $\int_0^2\frac{2x+2}{x^2+2x+2}\,\mathrm{d}x=\ln k$, quelle est la valeur de $k$ ?`, type: "numeric", answer: { type: "numeric", value: 5 }, difficulty: 4 },
    { title: r`Exponentielle d'une primitive`, prompt: r`Soit $F$ la primitive sur $\mathbb{R}$ de $f(x)=\frac{2x+2}{x^2+2x+2}$ telle que $F(0)=0$. Quelle est la valeur de $\mathrm{e}^{F(1)}$ ?`, type: "numeric", answer: { type: "numeric", value: 2.5 }, difficulty: 4 },
    { title: r`Primitive de $\frac{1}{x\ln x}$`, prompt: r`Sur $]1;+\infty[$, une primitive de $\frac{1}{x\ln x}$ est :`, type: "qcm", options: [r`$-\frac{1}{(\ln x)^2}$`, r`$\ln(\ln x)$`, r`$\frac{(\ln x)^2}{2}$`, r`$-\frac{1}{\ln x}$`], answer: { type: "qcm", correct: [1] }, difficulty: 5 },
    { title: r`Intégrale de $\frac{2x-1}{x^2-x+1}$ sur $[1;2]$`, prompt: r`A-t-on $\int_1^2\frac{2x-1}{x^2-x+1}\,\mathrm{d}x=\ln3$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 5 },
    { title: r`Synthèse sur la forme $\frac{u'}{u}$`, prompt: r`Cocher les affirmations vraies sur la forme $\frac{u'}{u}$.`, type: "multi", options: [r`pour tout réel $x$, $(\ln(x^2+1))'=\frac{2x}{x^2+1}$`, r`$\int_1^2\frac{2x-1}{x^2-x+1}\,\mathrm{d}x=\ln3$`, r`sur un intervalle où $\cos x$ ne s'annule pas, une primitive de $\tan x$ est $-\ln|\cos x|$`, r`sur un intervalle où $u<0$, une primitive de $\frac{u'}{u}$ est $\ln u$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 6 },
    { title: r`Intégrale de $\frac{1}{x\ln x}$ sur $[\mathrm{e};\mathrm{e}^2]$`, prompt: r`Sachant que $\int_{\mathrm{e}}^{\mathrm{e}^2}\frac{1}{x\ln x}\,\mathrm{d}x=\ln k$, quelle est la valeur de $k$ ?`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 6 },
  ],
  "tle-integration-p5-s2": [
    { title: r`Intégrale de $2x\mathrm{e}^{x^2}$`, prompt: r`Sachant que $\int_0^1 2x\mathrm{e}^{x^2}\,\mathrm{d}x=\mathrm{e}-a$, quelle est la valeur de $a$ ?`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 1 },
    { title: r`Primitive de $u'\mathrm{e}^u$`, prompt: r`Une primitive sur un intervalle $I$ de $u'\mathrm{e}^u$ est :`, type: "qcm", options: [r`$\mathrm{e}^{u'}$`, r`$\mathrm{e}^{u}$`, r`$u\mathrm{e}^{u}$`, r`$u'\mathrm{e}^{u}$`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Dérivée de $\mathrm{e}^u$`, prompt: r`A-t-on $(\mathrm{e}^u)'=u'\mathrm{e}^u$ pour toute fonction $u$ dérivable ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 1 },
    { title: r`Dérivée de $\mathrm{e}^{x^2+x}$ en $0$`, prompt: r`Soit $F$ définie sur $\mathbb{R}$ par $F(x)=\mathrm{e}^{x^2+x}$. Quelle est la valeur de $F'(0)$ ?`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 1 },
    { title: r`Dérivée de $\mathrm{e}^{x^2}$`, prompt: r`La dérivée de la fonction $x\mapsto\mathrm{e}^{x^2}$ est :`, type: "qcm", options: [r`$\mathrm{e}^{2x}$`, r`$x^2\mathrm{e}^{x^2}$`, r`$2x\mathrm{e}^{x^2}$`, r`$2x\mathrm{e}^{2x}$`], answer: { type: "qcm", correct: [2] }, difficulty: 2 },
    { title: r`Intégrale de $x\mathrm{e}^{x^2}$ sur $[-1;1]$`, prompt: r`Quelle est la valeur de $\int_{-1}^1 x\mathrm{e}^{x^2}\,\mathrm{d}x$ ?`, type: "numeric", answer: { type: "numeric", value: 0 }, difficulty: 2 },
    { title: r`Primitive de $2x\mathrm{e}^{x^2}$`, prompt: r`Sur $\mathbb{R}$, une primitive de $2x\mathrm{e}^{x^2}$ est :`, type: "qcm", options: [r`$\mathrm{e}^{x^2}$`, r`$\mathrm{e}^{2x}$`, r`$x^2\mathrm{e}^{x^2}$`, r`$2\mathrm{e}^{x^2}$`], answer: { type: "qcm", correct: [0] }, difficulty: 2 },
    { title: r`Intégrale de $2x\mathrm{e}^{x^2}$ sur $[0;1]$`, prompt: r`A-t-on $\int_0^1 2x\mathrm{e}^{x^2}\,\mathrm{d}x=\mathrm{e}-1$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 2 },
    { title: r`Propriétés de la forme $u'\mathrm{e}^u$`, prompt: r`Cocher les affirmations vraies sur la forme $u'\mathrm{e}^u$.`, type: "multi", options: [r`une primitive de $u'\mathrm{e}^u$ est $\mathrm{e}^u$`, r`la dérivée de $\mathrm{e}^u$ est $u'\mathrm{e}^u$`, r`$\int_0^1 2x\mathrm{e}^{x^2}\,\mathrm{d}x=\mathrm{e}-1$`, r`une primitive de $\mathrm{e}^{x^2}$ est $2x\mathrm{e}^{x^2}$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 3 },
    { title: r`Primitive de $(2x+1)\mathrm{e}^{x^2+x}$`, prompt: r`Sur $\mathbb{R}$, une primitive de $(2x+1)\mathrm{e}^{x^2+x}$ est :`, type: "qcm", options: [r`$\mathrm{e}^{2x+1}$`, r`$(2x+1)\mathrm{e}^{x^2+x}$`, r`$\mathrm{e}^{(x^2+x)^2}$`, r`$\mathrm{e}^{x^2+x}$`], answer: { type: "qcm", correct: [3] }, difficulty: 3 },
    { title: r`Intégrale de $(2x+2)\mathrm{e}^{x^2+2x}$`, prompt: r`Sachant que $\int_0^1 (2x+2)\mathrm{e}^{x^2+2x}\,\mathrm{d}x=\mathrm{e}^a-1$, quelle est la valeur de $a$ ?`, type: "numeric", answer: { type: "numeric", value: 3 }, difficulty: 3 },
    { title: r`Primitive de $x\mathrm{e}^{x^2}$`, prompt: r`Sur $\mathbb{R}$, une primitive de $x\mathrm{e}^{x^2}$ est :`, type: "qcm", options: [r`$2\mathrm{e}^{x^2}$`, r`$\mathrm{e}^{x^2}$`, r`$\frac12\mathrm{e}^{x^2}$`, r`$x^2\mathrm{e}^{x^2}$`], answer: { type: "qcm", correct: [2] }, difficulty: 3 },
    { title: r`Intégrale de $(2x+1)\mathrm{e}^{x^2+x}$ sur $[0;1]$`, prompt: r`A-t-on $\int_0^1 (2x+1)\mathrm{e}^{x^2+x}\,\mathrm{d}x=\mathrm{e}^2-1$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 4 },
    { title: r`Calculs de primitives et d'intégrales avec $\mathrm{e}^u$`, prompt: r`Cocher les égalités vraies.`, type: "multi", options: [r`la dérivée de $\mathrm{e}^{x^2+x}$ est $(2x+1)\mathrm{e}^{x^2+x}$`, r`une primitive de $x\mathrm{e}^{x^2}$ sur $\mathbb{R}$ est $\frac12\mathrm{e}^{x^2}$`, r`$\int_0^1 (2x+1)\mathrm{e}^{x^2+x}\,\mathrm{d}x=\mathrm{e}^2-1$`, r`une primitive de $\mathrm{e}^{x^2}$ sur $\mathbb{R}$ est $2x\mathrm{e}^{x^2}$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 4 },
    { title: r`Intégrale de $(2x-1)\mathrm{e}^{x^2-x+3}$`, prompt: r`Quelle est la valeur de $\int_0^1 (2x-1)\mathrm{e}^{x^2-x+3}\,\mathrm{d}x$ ?`, type: "numeric", answer: { type: "numeric", value: 0 }, difficulty: 4 },
    { title: r`Intégrale de $(2x+1)\mathrm{e}^{x^2+x-2}$`, prompt: r`Sachant que $\int_0^1 (2x+1)\mathrm{e}^{x^2+x-2}\,\mathrm{d}x=1-\mathrm{e}^{-k}$, quelle est la valeur de $k$ ?`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 4 },
    { title: r`Primitive de $-2x\mathrm{e}^{-x^2}$`, prompt: r`Sur $\mathbb{R}$, une primitive de $-2x\mathrm{e}^{-x^2}$ est :`, type: "qcm", options: [r`$-\mathrm{e}^{-x^2}$`, r`$\mathrm{e}^{-x^2}$`, r`$-\frac12\mathrm{e}^{-x^2}$`, r`$\frac12\mathrm{e}^{-x^2}$`], answer: { type: "qcm", correct: [1] }, difficulty: 5 },
    { title: r`Intégrale de $2x\mathrm{e}^{x^2-1}$ sur $[1;2]$`, prompt: r`A-t-on $\int_1^2 2x\mathrm{e}^{x^2-1}\,\mathrm{d}x=\mathrm{e}^3-1$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 5 },
    { title: r`Synthèse sur la forme $u'\mathrm{e}^u$`, prompt: r`Cocher les affirmations vraies sur la forme $u'\mathrm{e}^u$.`, type: "multi", options: [r`une primitive de $u'\mathrm{e}^u$ est $\mathrm{e}^u$`, r`$\int_0^1 (2x+2)\mathrm{e}^{x^2+2x}\,\mathrm{d}x=\mathrm{e}^3-1$`, r`$\int_{-1}^1 x\mathrm{e}^{x^2}\,\mathrm{d}x=0$`, r`une primitive de $x\mathrm{e}^{x^2}$ sur $\mathbb{R}$ est $2x\mathrm{e}^{x^2}$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 6 },
    { title: r`Limite de $\frac{\mathrm{e}^{x^2+2x}-1}{x}$ en $0$`, prompt: r`Quelle est la valeur de $\lim_{x\to0}\frac{\mathrm{e}^{x^2+2x}-1}{x}$ ?`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 6 },
  ],
  "tle-integration-p5-s3": [
    { title: r`Intégrale de $\frac{1}{\sqrt{x+1}}$ sur $[0;3]$`, prompt: r`Quelle est la valeur de $\int_0^3\frac{1}{\sqrt{x+1}}\,\mathrm{d}x$ ?`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 1 },
    { title: r`Primitive de $\frac{u'}{2\sqrt{u}}$`, prompt: r`Si $u>0$ sur un intervalle $I$, une primitive de $\frac{u'}{2\sqrt{u}}$ sur $I$ est :`, type: "qcm", options: [r`$\frac{\sqrt{u}}{2}$`, r`$\sqrt{u}$`, r`$2\sqrt{u}$`, r`$\frac{1}{\sqrt{u}}$`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Dérivée de $\sqrt{u}$`, prompt: r`A-t-on $(\sqrt{u})'=\frac{u'}{2\sqrt{u}}$ sur tout intervalle où $u>0$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 1 },
    { title: r`Intégrale de $\frac{1}{2\sqrt{x+1}}$ sur $[0;3]$`, prompt: r`Quelle est la valeur de $\int_0^3\frac{1}{2\sqrt{x+1}}\,\mathrm{d}x$ ?`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 1 },
    { title: r`Dérivée de $\sqrt{u}$`, prompt: r`Si $u>0$ sur un intervalle $I$, la dérivée de $\sqrt{u}$ est :`, type: "qcm", options: [r`$\frac{u'}{\sqrt{u}}$`, r`$\frac{1}{2\sqrt{u}}$`, r`$\frac{u'}{2\sqrt{u}}$`, r`$2u'\sqrt{u}$`], answer: { type: "qcm", correct: [2] }, difficulty: 2 },
    { title: r`Intégrale de $\frac{x}{\sqrt{x^2+9}}$ sur $[0;4]$`, prompt: r`Quelle est la valeur de $\int_0^4\frac{x}{\sqrt{x^2+9}}\,\mathrm{d}x$ ?`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 2 },
    { title: r`Primitive de $\frac{1}{\sqrt{x}}$`, prompt: r`Sur $]0;+\infty[$, une primitive de $\frac{1}{\sqrt{x}}$ est :`, type: "qcm", options: [r`$2\sqrt{x}$`, r`$\frac{1}{2\sqrt{x}}$`, r`$\sqrt{x}$`, r`$-\frac{1}{2x\sqrt{x}}$`], answer: { type: "qcm", correct: [0] }, difficulty: 2 },
    { title: r`Intégrale de $\frac{1}{2\sqrt{x}}$ sur $[1;4]$`, prompt: r`A-t-on $\int_1^4\frac{1}{2\sqrt{x}}\,\mathrm{d}x=1$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 2 },
    { title: r`Propriétés de la forme $\frac{u'}{2\sqrt{u}}$`, prompt: r`Cocher les affirmations vraies sur la forme $\frac{u'}{2\sqrt{u}}$.`, type: "multi", options: [r`si $u>0$ sur $I$, une primitive de $\frac{u'}{2\sqrt{u}}$ sur $I$ est $\sqrt{u}$`, r`si $u>0$ sur $I$, une primitive de $\frac{u'}{\sqrt{u}}$ sur $I$ est $2\sqrt{u}$`, r`la dérivée de $\sqrt{u}$ est $\frac{u'}{2\sqrt{u}}$`, r`sur $]0;+\infty[$, une primitive de $\frac{1}{\sqrt{x}}$ est $\frac{1}{2\sqrt{x}}$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 3 },
    { title: r`Primitive de $\frac{x}{\sqrt{x^2+1}}$`, prompt: r`Sur $\mathbb{R}$, une primitive de $\frac{x}{\sqrt{x^2+1}}$ est :`, type: "qcm", options: [r`$\frac{1}{\sqrt{x^2+1}}$`, r`$2\sqrt{x^2+1}$`, r`$\frac12\sqrt{x^2+1}$`, r`$\sqrt{x^2+1}$`], answer: { type: "qcm", correct: [3] }, difficulty: 3 },
    { title: r`Intégrale de $\frac{x}{\sqrt{x^2+1}}$ sur $[0;\frac34]$`, prompt: r`Quelle est la valeur de $\int_0^{3/4}\frac{x}{\sqrt{x^2+1}}\,\mathrm{d}x$ ?`, type: "numeric", answer: { type: "numeric", value: 0.25 }, difficulty: 3 },
    { title: r`Primitive de $\frac{1}{2\sqrt{x+1}}$`, prompt: r`Sur $]-1;+\infty[$, une primitive de $\frac{1}{2\sqrt{x+1}}$ est :`, type: "qcm", options: [r`$\frac{1}{\sqrt{x+1}}$`, r`$2\sqrt{x+1}$`, r`$\sqrt{x+1}$`, r`$\frac12\sqrt{x+1}$`], answer: { type: "qcm", correct: [2] }, difficulty: 3 },
    { title: r`Intégrale de $\frac{1}{\sqrt{2x-1}}$ sur $[1;5]$`, prompt: r`A-t-on $\int_1^5\frac{1}{\sqrt{2x-1}}\,\mathrm{d}x=2$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 4 },
    { title: r`Calculs de primitives et d'intégrales avec $\sqrt{u}$`, prompt: r`Cocher les égalités vraies.`, type: "multi", options: [r`la dérivée de $\sqrt{x^2+1}$ est $\frac{x}{\sqrt{x^2+1}}$`, r`sur $]-1;+\infty[$, une primitive de $\frac{1}{\sqrt{x+1}}$ est $2\sqrt{x+1}$`, r`$\int_1^4\frac{1}{2\sqrt{x}}\,\mathrm{d}x=1$`, r`sur $\mathbb{R}$, une primitive de $\frac{x}{\sqrt{x^2+9}}$ est $2\sqrt{x^2+9}$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 4 },
    { title: r`Intégrale de $\frac{2}{\sqrt{4x+1}}$ sur $[0;2]$`, prompt: r`Quelle est la valeur de $\int_0^2\frac{2}{\sqrt{4x+1}}\,\mathrm{d}x$ ?`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 4 },
    { title: r`Intégrale de $\frac{x}{\sqrt{x^2+4}}$ sur $[0;\frac32]$`, prompt: r`Quelle est la valeur de $\int_0^{3/2}\frac{x}{\sqrt{x^2+4}}\,\mathrm{d}x$ ?`, type: "numeric", answer: { type: "numeric", value: 0.5 }, difficulty: 4 },
    { title: r`Primitive de $\frac{2x+1}{2\sqrt{x^2+x+1}}$`, prompt: r`Sur $\mathbb{R}$, une primitive de $\frac{2x+1}{2\sqrt{x^2+x+1}}$ est :`, type: "qcm", options: [r`$\frac{1}{\sqrt{x^2+x+1}}$`, r`$\sqrt{x^2+x+1}$`, r`$2\sqrt{x^2+x+1}$`, r`$(2x+1)\sqrt{x^2+x+1}$`], answer: { type: "qcm", correct: [1] }, difficulty: 5 },
    { title: r`Intégrale de $\frac{x}{\sqrt{25-x^2}}$ sur $[0;3]$`, prompt: r`A-t-on $\int_0^3\frac{x}{\sqrt{25-x^2}}\,\mathrm{d}x=1$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 5 },
    { title: r`Synthèse sur la forme $\frac{u'}{2\sqrt{u}}$`, prompt: r`Cocher les affirmations vraies sur la forme $\frac{u'}{2\sqrt{u}}$.`, type: "multi", options: [r`pour $u>0$ sur $I$, on a $(\sqrt{u})'=\frac{u'}{2\sqrt{u}}$`, r`$\int_0^3\frac{1}{\sqrt{x+1}}\,\mathrm{d}x=2$`, r`$\int_0^3\frac{x}{\sqrt{25-x^2}}\,\mathrm{d}x=1$`, r`sur $]0;+\infty[$, une primitive de $\frac{1}{\sqrt{x}}$ est $-\frac{1}{2x\sqrt{x}}$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 6 },
    { title: r`Paramètre dans une intégrale avec $\sqrt{u}$`, prompt: r`Soit $a>0$. Sachant que $\int_0^a\frac{x}{\sqrt{x^2+9}}\,\mathrm{d}x=2$, quelle est la valeur de $a$ ?`, type: "numeric", answer: { type: "numeric", value: 4 }, difficulty: 6 },
  ],
  "tle-integration-p5-s4": [
    { title: r`Intégrale de $\frac{1}{x^2}$ sur $[1;2]$`, prompt: r`Quelle est la valeur de $\int_1^2\frac{1}{x^2}\,\mathrm{d}x$ ?`, type: "numeric", answer: { type: "numeric", value: 0.5 }, difficulty: 1 },
    { title: r`Primitive de $\frac{u'}{u^2}$`, prompt: r`Si $u$ ne s'annule pas sur un intervalle $I$, une primitive de $\frac{u'}{u^2}$ sur $I$ est :`, type: "qcm", options: [r`$\frac{1}{u}$`, r`$-\frac{1}{u}$`, r`$-\frac{2}{u^3}$`, r`$\ln|u|$`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Dérivée de $-\frac{1}{u}$`, prompt: r`A-t-on $(-\frac{1}{u})'=\frac{u'}{u^2}$ sur tout intervalle où $u$ ne s'annule pas ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 1 },
    { title: r`Intégrale de $\frac{2x}{(x^2+1)^2}$ sur $[0;1]$`, prompt: r`Quelle est la valeur de $\int_0^1\frac{2x}{(x^2+1)^2}\,\mathrm{d}x$ ?`, type: "numeric", answer: { type: "numeric", value: 0.5 }, difficulty: 1 },
    { title: r`Dérivée de $-\frac{1}{u}$`, prompt: r`Si $u$ ne s'annule pas sur un intervalle $I$, la dérivée de $-\frac{1}{u}$ est :`, type: "qcm", options: [r`$-\frac{u'}{u^2}$`, r`$\frac{1}{u^2}$`, r`$\frac{u'}{u^2}$`, r`$-\frac{2u'}{u^3}$`], answer: { type: "qcm", correct: [2] }, difficulty: 2 },
    { title: r`Intégrale de $\frac{x}{(x^2+1)^2}$ sur $[-1;1]$`, prompt: r`Quelle est la valeur de $\int_{-1}^1\frac{x}{(x^2+1)^2}\,\mathrm{d}x$ ?`, type: "numeric", answer: { type: "numeric", value: 0 }, difficulty: 2 },
    { title: r`Primitive de $\frac{1}{x^2}$`, prompt: r`Sur $]0;+\infty[$, une primitive de $\frac{1}{x^2}$ est :`, type: "qcm", options: [r`$-\frac{1}{x}$`, r`$\frac{1}{x}$`, r`$-\frac{2}{x^3}$`, r`$\ln x$`], answer: { type: "qcm", correct: [0] }, difficulty: 2 },
    { title: r`Intégrale de $\frac{4}{(4x+1)^2}$ sur $[0;1]$`, prompt: r`A-t-on $\int_0^1\frac{4}{(4x+1)^2}\,\mathrm{d}x=\frac45$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 2 },
    { title: r`Propriétés de la forme $\frac{u'}{u^2}$`, prompt: r`Cocher les affirmations vraies sur la forme $\frac{u'}{u^2}$.`, type: "multi", options: [r`si $u$ ne s'annule pas sur $I$, une primitive de $\frac{u'}{u^2}$ sur $I$ est $-\frac{1}{u}$`, r`sur un intervalle où $u$ ne s'annule pas, $(-\frac{1}{u})'=\frac{u'}{u^2}$`, r`$\int_1^2\frac{2x}{(x^2+1)^2}\,\mathrm{d}x=\frac{3}{10}$`, r`sur $]0;+\infty[$, une primitive de $\frac{1}{x^2}$ est $\frac{1}{x}$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 3 },
    { title: r`Primitive de $\frac{2x}{(x^2+1)^2}$`, prompt: r`Sur $\mathbb{R}$, une primitive de $\frac{2x}{(x^2+1)^2}$ est :`, type: "qcm", options: [r`$\frac{1}{x^2+1}$`, r`$-\frac{2}{x^2+1}$`, r`$\ln(x^2+1)$`, r`$-\frac{1}{x^2+1}$`], answer: { type: "qcm", correct: [3] }, difficulty: 3 },
    { title: r`Intégrale de $\frac{3x^2}{(x^3+1)^2}$ sur $[0;1]$`, prompt: r`Quelle est la valeur de $\int_0^1\frac{3x^2}{(x^3+1)^2}\,\mathrm{d}x$ ?`, type: "numeric", answer: { type: "numeric", value: 0.5 }, difficulty: 3 },
    { title: r`Primitive de $\frac{x}{(x^2+1)^2}$`, prompt: r`Sur $\mathbb{R}$, une primitive de $\frac{x}{(x^2+1)^2}$ est :`, type: "qcm", options: [r`$-\frac{1}{x^2+1}$`, r`$-\frac{2}{x^2+1}$`, r`$-\frac{1}{2(x^2+1)}$`, r`$\frac{1}{2(x^2+1)}$`], answer: { type: "qcm", correct: [2] }, difficulty: 3 },
    { title: r`Intégrale de $\frac{x}{(x^2+1)^2}$ sur $[0;1]$`, prompt: r`A-t-on $\int_0^1\frac{x}{(x^2+1)^2}\,\mathrm{d}x=\frac14$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 4 },
    { title: r`Calculs de primitives et d'intégrales avec $\frac{u'}{u^2}$`, prompt: r`Cocher les égalités vraies.`, type: "multi", options: [r`sur $\mathbb{R}$, une primitive de $\frac{x}{(x^2+1)^2}$ est $-\frac{1}{2(x^2+1)}$`, r`$\int_0^1\frac{3x^2}{(x^3+1)^2}\,\mathrm{d}x=\frac12$`, r`$\int_0^1\frac{4}{(4x+1)^2}\,\mathrm{d}x=\frac45$`, r`sur $\mathbb{R}$, une primitive de $\frac{2x+1}{(x^2+x+1)^2}$ est $\frac{1}{x^2+x+1}$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 4 },
    { title: r`Intégrale de $\frac{2x}{(x^2+4)^2}$ sur $[0;2]$`, prompt: r`Quelle est la valeur de $\int_0^2\frac{2x}{(x^2+4)^2}\,\mathrm{d}x$ ?`, type: "numeric", answer: { type: "numeric", value: 0.125 }, difficulty: 4 },
    { title: r`Intégrale de $\frac{x}{(x^2+1)^2}$ sur $[1;2]$`, prompt: r`Quelle est la valeur de $\int_1^2\frac{x}{(x^2+1)^2}\,\mathrm{d}x$ ?`, type: "numeric", answer: { type: "numeric", value: 0.15 }, difficulty: 4 },
    { title: r`Primitive de $\frac{2x+1}{(x^2+x+1)^2}$`, prompt: r`Sur $\mathbb{R}$, une primitive de $\frac{2x+1}{(x^2+x+1)^2}$ est :`, type: "qcm", options: [r`$\frac{1}{x^2+x+1}$`, r`$-\frac{1}{x^2+x+1}$`, r`$-\frac{2}{x^2+x+1}$`, r`$\ln(x^2+x+1)$`], answer: { type: "qcm", correct: [1] }, difficulty: 5 },
    { title: r`Intégrale de $\frac{x}{(x^2+4)^2}$ sur $[0;2]$`, prompt: r`A-t-on $\int_0^2\frac{x}{(x^2+4)^2}\,\mathrm{d}x=\frac{1}{16}$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 5 },
    { title: r`Synthèse sur la forme $\frac{u'}{u^2}$`, prompt: r`Cocher les affirmations vraies sur la forme $\frac{u'}{u^2}$.`, type: "multi", options: [r`sur un intervalle où $u$ ne s'annule pas, $(-\frac{1}{u})'=\frac{u'}{u^2}$`, r`$\int_0^1\frac{x}{(x^2+1)^2}\,\mathrm{d}x=\frac14$`, r`$\int_0^1\frac{4x^3}{(x^4+1)^2}\,\mathrm{d}x=\frac12$`, r`sur un intervalle où $u$ ne s'annule pas, une primitive de $\frac{u'}{u^2}$ est $\frac{1}{u}$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 6 },
    { title: r`Paramètre dans une intégrale avec $\frac{u'}{u^2}$`, prompt: r`Soit $a>0$. Sachant que $\int_0^a\frac{2x}{(x^2+1)^2}\,\mathrm{d}x=\frac45$, quelle est la valeur de $a$ ?`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 6 },
  ],
  "tle-integration-p5-s5": [
    { title: r`Dérivée d'un produit de primitives en $1$`, prompt: r`Soit $F(x)=\frac{x^2}{2}$ et $G(x)=\frac{x^4}{4}$. Quelle est la valeur de $(FG)'(1)$ ?`, type: "numeric", answer: { type: "numeric", value: 0.75 }, difficulty: 1 },
    { title: r`Dérivée du produit $FG$`, prompt: r`Si $F$ est une primitive de $f$ et $G$ une primitive de $g$, la dérivée de $FG$ est :`, type: "qcm", options: [r`$f'g'$`, r`$fg$`, r`$fG+Fg$`, r`$f+g$`], answer: { type: "qcm", correct: [2] }, difficulty: 1 },
    { title: r`Produit de dérivées`, prompt: r`A-t-on $(FG)'=F'G'$ pour toutes fonctions dérivables $F$ et $G$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["non"] }, difficulty: 1 },
    { title: r`Dérivée d'un produit de primitives en $1$`, prompt: r`Soit $F(x)=\frac{x^2}{2}$ et $G(x)=\frac{x^2}{2}$. Quelle est la valeur de $(FG)'(1)$ ?`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 1 },
    { title: r`Dérivée de $\frac{x^2}{2}\times\frac{x^3}{3}$`, prompt: r`Le produit $x\mapsto\frac{x^2}{2}\times\frac{x^3}{3}=\frac{x^5}{6}$ a pour dérivée :`, type: "qcm", options: [r`$\frac56 x^4$`, r`$x^3$`, r`$\frac{x^5}{6}$`, r`$\frac52 x^3$`], answer: { type: "qcm", correct: [0] }, difficulty: 2 },
    { title: r`Dérivée d'un produit de primitives en $0$`, prompt: r`Soit $F$ une primitive de $f$ et $G$ une primitive de $g$. On suppose $F(0)=1$, $G(0)=2$, $f(0)=3$ et $g(0)=5$. Quelle est la valeur de $(FG)'(0)$ ?`, type: "numeric", answer: { type: "numeric", value: 11 }, difficulty: 2 },
    { title: r`Pourquoi le produit de primitives échoue`, prompt: r`Pourquoi $x\mapsto\frac{x^2}{2}\times\frac{x^3}{3}$ n'est-elle pas une primitive de $x\mapsto x^3$ ?`, type: "qcm", options: [r`parce que sa dérivée vaut $\frac56 x^4$ et non $x^3$`, r`parce que sa dérivée vaut $x^3$`, r`parce qu'elle n'est pas dérivable sur $\mathbb{R}$`, r`parce que $x^3$ n'a pas de primitive`], answer: { type: "qcm", correct: [0] }, difficulty: 2 },
    { title: r`Dérivée de $\frac{x^2}{2}\times\frac{x^3}{3}$`, prompt: r`A-t-on $(\frac{x^2}{2}\times\frac{x^3}{3})'=x^3$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["non"] }, difficulty: 2 },
    { title: r`Propriétés du produit de primitives`, prompt: r`Cocher les affirmations vraies sur le produit de primitives.`, type: "multi", options: [r`si $F$ est une primitive de $f$ et $G$ une primitive de $g$, alors $(FG)'=fG+Fg$`, r`le produit des primitives $\frac{x^2}{2}$ de $x$ et $\frac{x^3}{3}$ de $x^2$ a pour dérivée $\frac56 x^4$`, r`le produit des primitives $\frac{x^2}{2}$ de $x$ et $\frac{x^3}{3}$ de $x^2$ n'est pas une primitive de $x^3$`, r`le produit des primitives d'un produit est toujours une primitive du produit`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 3 },
    { title: r`Primitive de $x(x^2+1)^2$`, prompt: r`Une primitive sur $\mathbb{R}$ de $x(x^2+1)^2$ est :`, type: "qcm", options: [r`$\frac{x^2}{2}\times\frac{(x^2+1)^3}{3}$`, r`$\frac{(x^2+1)^3}{3}$`, r`$\frac{(x^2+1)^2}{2}$`, r`$\frac{(x^2+1)^3}{6}$`], answer: { type: "qcm", correct: [3] }, difficulty: 3 },
    { title: r`Intégrale de $x(x^2+1)^2$ sur $[0;1]$`, prompt: r`Sachant que $\int_0^1 x(x^2+1)^2\,\mathrm{d}x=\frac{a}{6}$, quelle est la valeur de l'entier $a$ ?`, type: "numeric", answer: { type: "numeric", value: 7 }, difficulty: 3 },
    { title: r`Primitive de $\frac{1}{x}$ sur $]-\infty;0[$`, prompt: r`Sur $]-\infty;0[$, une primitive de $\frac{1}{x}$ est :`, type: "qcm", options: [r`$\ln x$`, r`$\ln(-x)$`, r`$-\ln x$`, r`$-\ln(-x)$`], answer: { type: "qcm", correct: [1] }, difficulty: 3 },
    { title: r`Intégrale de $\frac{1}{x}$ sur $[-2;-1]$`, prompt: r`A-t-on $\int_{-2}^{-1}\frac{1}{x}\,\mathrm{d}x=\ln\frac12$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 4 },
    { title: r`Piège du signe et produit de primitives`, prompt: r`Cocher les affirmations vraies.`, type: "multi", options: [r`sur $]-\infty;0[$, une primitive de $\frac{1}{x}$ est $\ln(-x)$`, r`sur $]-\infty;0[$, $\ln x$ n'est pas défini`, r`pour intégrer $x(x^2+1)^2$, on fait apparaître $u'$ : $x(x^2+1)^2=\frac12u'u^2$ avec $u=x^2+1$`, r`une primitive de $x(x^2+1)^2$ est le produit $\frac{x^2}{2}\times\frac{(x^2+1)^3}{3}$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 4 },
    { title: r`Primitive de $x(x^2+1)^3$ nulle en $0$`, prompt: r`Soit $F$ la primitive sur $\mathbb{R}$ de $f(x)=x(x^2+1)^3$ telle que $F(0)=0$. Quelle est la valeur de $F(1)$ ?`, type: "numeric", answer: { type: "numeric", value: 1.875 }, difficulty: 4 },
    { title: r`Dérivée d'un produit de primitives en $1$`, prompt: r`Soit $F$ une primitive de $f$ et $G$ une primitive de $g$ sur $\mathbb{R}$. On suppose $F(1)=2$, $G(1)=-1$, $f(1)=4$ et $g(1)=3$. Quelle est la valeur de $(FG)'(1)$ ?`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 4 },
    { title: r`Reconnaître une affirmation vraie`, prompt: r`Soit $u$ une fonction dérivable et ne s'annulant pas sur un intervalle $I$. Laquelle de ces affirmations est vraie ?`, type: "qcm", options: [r`une primitive de $\frac{u'}{u}$ sur $I$ est toujours $\ln u$`, r`une primitive de $u'u^n$ est $u^{n+1}$`, r`une primitive de $\frac{u'}{u^2}$ est $\frac{1}{u}$`, r`si $u<0$ sur $I$, une primitive de $\frac{u'}{u}$ est $\ln(-u)$`], answer: { type: "qcm", correct: [3] }, difficulty: 5 },
    { title: r`Intégrale de $\frac{2x}{x^2+1}$ sur $[-1;0]$`, prompt: r`A-t-on $\int_{-1}^0\frac{2x}{x^2+1}\,\mathrm{d}x=\ln\frac12$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 5 },
    { title: r`Synthèse sur le contre-exemple`, prompt: r`Cocher les affirmations vraies.`, type: "multi", options: [r`si $F$ est une primitive de $f$ et $G$ une primitive de $g$, alors $(FG)'=fG+Fg$`, r`le produit d'une primitive de $x$ et d'une primitive de $x^2$ n'est pas une primitive de $x^3$`, r`sur $]-\infty;0[$, une primitive de $\frac{1}{x}$ est $\ln(-x)$`, r`pour tout entier $n\in\mathbb{N}$, $u^{n+1}$ est une primitive de $u'u^n$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 6 },
    { title: r`Primitive de $x(x^2+1)^2$ en $\sqrt3$`, prompt: r`Soit $F$ la primitive sur $\mathbb{R}$ de $f(x)=x(x^2+1)^2$ telle que $F(0)=0$. Quelle est la valeur de $F(\sqrt3)$ ?`, type: "numeric", answer: { type: "numeric", value: 10.5 }, difficulty: 6 },
  ],
  "tle-integration-p11-s0": [
    { title: r`Primitive de x au cube sur les réels`, prompt: r`Une primitive sur $\mathbb{R}$ de la fonction $x\mapsto x^3$ est :`, type: "qcm", options: [r`$3x^2$`, r`$\frac{x^4}{4}$`, r`$\frac{x^4}{3}$`, r`$4x^4$`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Primitive de deux x nulle en zéro évaluée en deux`, prompt: r`Soit $F$ la primitive de $f(x)=2x$ sur $\mathbb{R}$ telle que $F(0)=0$. Que vaut $F(2)$ ?`, type: "numeric", answer: { type: "numeric", value: 4 }, difficulty: 1 },
    { title: r`Exponentielle primitive d'elle-même`, prompt: r`La fonction $x\mapsto \mathrm{e}^x$ est-elle une primitive d'elle-même sur $\mathbb{R}$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 1 },
    { title: r`Reconnaître des primitives usuelles`, prompt: r`Quelles affirmations sont vraies ?`, type: "multi", options: [r`$x\mapsto \sin x$ est une primitive de $x\mapsto \cos x$ sur $\mathbb{R}$.`, r`$x\mapsto -\cos x$ est une primitive de $x\mapsto \sin x$ sur $\mathbb{R}$.`, r`$x\mapsto \ln x$ est une primitive de $x\mapsto \frac{1}{x}$ sur $]0\,;\,+\infty[$.`, r`$x\mapsto \sqrt x$ est une primitive de $x\mapsto \frac{1}{\sqrt x}$ sur $]0\,;\,+\infty[$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 1 },
    { title: r`Primitive d'une constante prenant une valeur imposée`, prompt: r`Soit $F$ la primitive de $f(x)=3$ sur $\mathbb{R}$ telle que $F(1)=5$. Que vaut $F(4)$ ?`, type: "numeric", answer: { type: "numeric", value: 14 }, difficulty: 2 },
    { title: r`Primitive de x carré nulle en zéro évaluée en trois`, prompt: r`Soit $F$ la primitive de $f(x)=x^2$ sur $\mathbb{R}$ telle que $F(0)=0$. Que vaut $F(3)$ ?`, type: "numeric", answer: { type: "numeric", value: 9 }, difficulty: 2 },
    { title: r`Primitive de l'inverse du carré sur les positifs`, prompt: r`Une primitive sur $]0\,;\,+\infty[$ de la fonction $x\mapsto \frac{1}{x^2}$ est :`, type: "qcm", options: [r`$-\frac{1}{x}$`, r`$\frac{1}{x}$`, r`$\ln x$`, r`$-\frac{2}{x^3}$`], answer: { type: "qcm", correct: [0] }, difficulty: 2 },
    { title: r`Primitive de moins cosinus`, prompt: r`La fonction $x\mapsto -\cos x$ est-elle une primitive de $x\mapsto \cos x$ sur $\mathbb{R}$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["non"] }, difficulty: 2 },
    { title: r`Vraies ou fausses primitives usuelles`, prompt: r`Quelles affirmations sont vraies (à constante près) ?`, type: "multi", options: [r`Une primitive de $x\mapsto \frac{1}{\sqrt x}$ sur $]0\,;\,+\infty[$ est $x\mapsto 2\sqrt x$.`, r`Une primitive de $x\mapsto \cos x$ sur $\mathbb{R}$ est $x\mapsto -\sin x$.`, r`Une primitive de $x\mapsto \mathrm{e}^x$ sur $\mathbb{R}$ est $x\mapsto \mathrm{e}^x$.`, r`Une primitive de $x\mapsto x^2$ sur $\mathbb{R}$ est $x\mapsto \frac{x^3}{3}$.`], answer: { type: "multi", correct: [0, 2, 3] }, difficulty: 3 },
    { title: r`Primitive de un sur x prenant la valeur deux en un`, prompt: r`Soit $F$ la primitive de $f(x)=\frac{1}{x}$ sur $]0\,;\,+\infty[$ telle que $F(1)=2$. Que vaut $F(\mathrm{e})$ ?`, type: "numeric", answer: { type: "numeric", value: 3 }, difficulty: 3 },
    { title: r`Primitive de un sur racine de x nulle en un`, prompt: r`Soit $F$ la primitive de $f(x)=\frac{1}{\sqrt x}$ sur $]0\,;\,+\infty[$ telle que $F(1)=0$. Quelle est l'expression de $F(x)$ ?`, type: "qcm", options: [r`$2\sqrt x-1$`, r`$\sqrt x-1$`, r`$2\sqrt x-2$`, r`$-\frac{2}{x}$`], answer: { type: "qcm", correct: [2] }, difficulty: 3 },
    { title: r`Primitive de x carré plus x nulle en zéro évaluée en trois`, prompt: r`Soit $F$ la primitive de $f(x)=x^2+x$ sur $\mathbb{R}$ telle que $F(0)=0$. Que vaut $F(3)$ ?`, type: "numeric", answer: { type: "numeric", value: 13.5 }, difficulty: 3 },
    { title: r`Primitive de un sur x carré vérifiant une condition`, prompt: r`Soit $f(x)=\frac{1}{x^2}$ sur $]0\,;\,+\infty[$ et $F$ la primitive de $f$ telle que $F(1)=3$. Quelles affirmations sont vraies ?`, type: "multi", options: [r`$F(x)=-\frac{1}{x}+4$ pour tout $x>0$.`, r`$F(2)=\frac{7}{2}$.`, r`$F(x)=-\frac{1}{x}+3$ pour tout $x>0$.`, r`$F'(x)=\frac{1}{x^2}$ pour tout $x>0$.`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 4 },
    { title: r`Sens de primitive avec logarithme et inverse`, prompt: r`La fonction $x\mapsto \frac{1}{x}$ est-elle une primitive de $x\mapsto \ln x$ sur $]0\,;\,+\infty[$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["non"] }, difficulty: 4 },
    { title: r`Primitive d'un polynôme vérifiant une condition en un`, prompt: r`Soit $F$ la primitive de $f(x)=3x^2-4x+1$ sur $\mathbb{R}$ telle que $F(1)=0$. Que vaut $F(2)$ ?`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 4 },
    { title: r`Primitive de un sur x nulle en deux évaluée en e carré`, prompt: r`Soit $F$ la primitive de $f(x)=\frac{1}{x}$ sur $]0\,;\,+\infty[$ telle que $F(2)=0$. Que vaut $F(\mathrm{e}^2)$ ?`, type: "qcm", options: [r`$2$`, r`$2+\ln 2$`, r`$\ln 2$`, r`$2-\ln 2$`], answer: { type: "qcm", correct: [3] }, difficulty: 4 },
    { title: r`Primitive de sinus vérifiant une condition en zéro`, prompt: r`Soit $F$ la primitive de $f(x)=\sin x$ sur $\mathbb{R}$ telle que $F(0)=1$. Que vaut $F(\pi)$ ?`, type: "numeric", answer: { type: "numeric", value: 3 }, difficulty: 5 },
    { title: r`Primitive de cosinus vérifiant une condition en zéro`, prompt: r`Soit $F$ la primitive de $f(x)=\cos x$ sur $\mathbb{R}$ telle que $F(0)=\frac{1}{2}$. Quelles affirmations sont vraies ?`, type: "multi", options: [r`$F(x)=\sin x+\frac{1}{2}$ pour tout $x\in\mathbb{R}$.`, r`$F(\pi)=\frac{1}{2}$.`, r`$F'(x)=-\sin x$ pour tout $x\in\mathbb{R}$.`, r`$F\left(\frac{\pi}{2}\right)=\frac{3}{2}$.`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 5 },
    { title: r`Primitive d'exponentielle nulle en zéro en logarithme de deux`, prompt: r`Soit $F$ la primitive de $f(x)=\mathrm{e}^x$ sur $\mathbb{R}$ telle que $F(0)=0$. A-t-on $F(\ln 2)=1$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 6 },
    { title: r`Forme générale des primitives d'une différence`, prompt: r`Toutes les primitives sur $]0\,;\,+\infty[$ de $f(x)=2x-\frac{1}{x^2}$ sont de la forme :`, type: "qcm", options: [r`$x^2+\frac{1}{x}+C$`, r`$x^2-\frac{1}{x}+C$`, r`$2-\frac{1}{x^2}+C$`, r`$x^2+\ln x+C$`], answer: { type: "qcm", correct: [0] }, difficulty: 6 },
  ],
  "tle-integration-p11-s1": [
    { title: r`Primitive de u prime sur u`, prompt: r`Pour $u$ dérivable et ne s'annulant pas sur un intervalle $I$, une primitive sur $I$ de $\frac{u'}{u}$ est :`, type: "qcm", options: [r`$u^2$`, r`$\ln\lvert u\rvert$`, r`$\ln u$`, r`$-\frac{1}{u}$`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Valeur en un d'une primitive de u prime u carré`, prompt: r`La fonction $F(x)=(x^2+1)^2$ est une primitive sur $\mathbb{R}$ de $f(x)=4x(x^2+1)$. Que vaut $F(1)$ ?`, type: "numeric", answer: { type: "numeric", value: 4 }, difficulty: 1 },
    { title: r`Exponentielle de u et forme composée`, prompt: r`Pour $u$ dérivable et strictement positive, la fonction $\mathrm{e}^u$ est-elle une primitive de $u'\mathrm{e}^u$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 1 },
    { title: r`Vraies formes composées de primitives`, prompt: r`Pour $u$ dérivable sur un intervalle adapté, quelles égalités sont vraies (à constante près) ?`, type: "multi", options: [r`Une primitive de $u'u^n$ est $\frac{u^{n+1}}{n+1}$ pour $n\in\mathbb{N}$.`, r`Une primitive de $\frac{u'}{u}$ est $\ln\lvert u\rvert$.`, r`Une primitive de $\frac{u'}{\sqrt u}$ est $\frac{1}{2\sqrt u}$.`, r`Une primitive de $u'\mathrm{e}^u$ est $\mathrm{e}^u$.`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 1 },
    { title: r`Valeur en zéro d'une primitive de u prime sur racine de u`, prompt: r`La fonction $F(x)=2\sqrt{x^2+1}$ est une primitive sur $\mathbb{R}$ de $f(x)=\frac{2x}{\sqrt{x^2+1}}$. Que vaut $F(0)$ ?`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 2 },
    { title: r`Primitive de deux x fois x carré moins un au carré`, prompt: r`Soit $F$ la primitive sur $\mathbb{R}$ de $f(x)=2x(x^2-1)^2$ telle que $F(1)=0$. Que vaut $F(2)$ ?`, type: "numeric", answer: { type: "numeric", value: 9 }, difficulty: 2 },
    { title: r`Primitive de u prime exponentielle de u`, prompt: r`Pour $u$ dérivable et strictement positive, une primitive de $u'\mathrm{e}^u$ est :`, type: "qcm", options: [r`$\mathrm{e}^u$`, r`$u\mathrm{e}^u$`, r`$\mathrm{e}^{u'}$`, r`$\frac{1}{2}\mathrm{e}^{u^2}$`], answer: { type: "qcm", correct: [0] }, difficulty: 2 },
    { title: r`Primitive de u prime sur u carré`, prompt: r`Pour $u$ dérivable et ne s'annulant pas sur un intervalle $I$, la fonction $-\frac{1}{u}$ est-elle une primitive de $\frac{u'}{u^2}$ sur $I$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 2 },
    { title: r`Primitive de trois x carré fois x cube plus un au carré`, prompt: r`Soit $f(x)=3x^2(x^3+1)^2$ sur $\mathbb{R}$. Quelles affirmations sont vraies ?`, type: "multi", options: [r`$f$ est de la forme $u'u^n$ avec $u(x)=x^3+1$ et $n=2$.`, r`Une primitive de $f$ sur $\mathbb{R}$ est $F(x)=\frac{(x^3+1)^3}{3}$.`, r`Une primitive de $f$ sur $\mathbb{R}$ est $G(x)=(x^3+1)^3$.`, r`$F(0)=\frac{1}{3}$.`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 3 },
    { title: r`Primitive de un sur racine de x plus un vérifiant une condition`, prompt: r`Soit $F$ la primitive sur $]-1\,;\,+\infty[$ de $f(x)=\frac{1}{\sqrt{x+1}}$ telle que $F(3)=0$. Que vaut $F(0)$ ?`, type: "numeric", answer: { type: "numeric", value: -2 }, difficulty: 3 },
    { title: r`Primitive de u prime sur racine de u`, prompt: r`Pour $u$ dérivable et strictement positive, une primitive de $\frac{u'}{\sqrt u}$ est :`, type: "qcm", options: [r`$\sqrt u$`, r`$\frac{1}{2\sqrt u}$`, r`$2\sqrt u$`, r`$\ln\sqrt u$`], answer: { type: "qcm", correct: [2] }, difficulty: 3 },
    { title: r`Primitive de deux x sur x carré plus un évaluée en racine de e moins un`, prompt: r`Soit $F$ la primitive sur $\mathbb{R}$ de $f(x)=\frac{2x}{x^2+1}$ telle que $F(0)=0$. Que vaut $F\left(\sqrt{\mathrm{e}-1}\right)$ ?`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 3 },
    { title: r`Primitive de un sur x logarithme de x`, prompt: r`Soit $f(x)=\frac{1}{x\ln x}$ sur $]1\,;\,+\infty[$. Quelles affirmations sont vraies ?`, type: "multi", options: [r`$f$ est de la forme $\frac{u'}{u}$ avec $u(x)=\ln x$.`, r`Une primitive de $f$ sur $]1\,;\,+\infty[$ est $\ln(\ln x)$.`, r`Une primitive de $f$ sur $]1\,;\,+\infty[$ est $\frac{1}{2}(\ln x)^2$.`, r`$f(x)=\frac{1/x}{\ln x}$ pour tout $x>1$.`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 4 },
    { title: r`Primitive de u prime sur deux racine de u`, prompt: r`Pour $u$ dérivable et strictement positive, la fonction $2\sqrt u$ est-elle une primitive de $\frac{u'}{2\sqrt u}$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["non"] }, difficulty: 4 },
    { title: r`Primitive de logarithme de x sur x nulle en un`, prompt: r`Soit $F$ la primitive sur $]0\,;\,+\infty[$ de $f(x)=\frac{\ln x}{x}$ telle que $F(1)=0$. Que vaut $F(\mathrm{e})$ ?`, type: "numeric", answer: { type: "numeric", value: 0.5 }, difficulty: 4 },
    { title: r`Primitive d'une fraction rationnelle de forme u prime sur u`, prompt: r`Soit $f(x)=\frac{2x+1}{x^2+x+1}$ sur $\mathbb{R}$. Une primitive de $f$ sur $\mathbb{R}$ est :`, type: "qcm", options: [r`$-\frac{2x+1}{(x^2+x+1)^2}$`, r`$\frac{(x^2+x+1)^2}{2}$`, r`$\ln\lvert 2x+1\rvert$`, r`$\ln(x^2+x+1)$`], answer: { type: "qcm", correct: [3] }, difficulty: 4 },
    { title: r`Primitive de deux x exponentielle de x carré évaluée en racine de logarithme de cinq`, prompt: r`Soit $F$ la primitive sur $\mathbb{R}$ de $f(x)=2x\,\mathrm{e}^{x^2}$ telle que $F(0)=0$. Que vaut $F\left(\sqrt{\ln 5}\right)$ ?`, type: "numeric", answer: { type: "numeric", value: 4 }, difficulty: 5 },
    { title: r`Primitive de exponentielle de x sur racine de exponentielle de x plus un`, prompt: r`Soit $f(x)=\frac{\mathrm{e}^x}{\sqrt{\mathrm{e}^x+1}}$ sur $\mathbb{R}$. Quelles affirmations sont vraies ?`, type: "multi", options: [r`$f=\frac{u'}{\sqrt u}$ avec $u(x)=\mathrm{e}^x+1$.`, r`Une primitive de $f$ sur $\mathbb{R}$ est $2\sqrt{\mathrm{e}^x+1}$.`, r`Une primitive de $f$ sur $\mathbb{R}$ est $\ln(\mathrm{e}^x+1)$.`, r`La dérivée de $2\sqrt{\mathrm{e}^x+1}$ est $\frac{\mathrm{e}^x}{\sqrt{\mathrm{e}^x+1}}$.`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 5 },
    { title: r`Primitive de cosinus x sur sinus x`, prompt: r`Soit $f(x)=\frac{\cos x}{\sin x}$ sur $]0\,;\,\pi[$. La fonction $F(x)=\ln(\sin x)$ est-elle une primitive de $f$ sur $]0\,;\,\pi[$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 6 },
    { title: r`Primitive de sinus x exponentielle de cosinus x`, prompt: r`Soit $f(x)=\sin x\,\mathrm{e}^{\cos x}$ sur $\mathbb{R}$. Une primitive de $f$ sur $\mathbb{R}$ est :`, type: "qcm", options: [r`$-\mathrm{e}^{\cos x}$`, r`$\mathrm{e}^{\cos x}$`, r`$-\mathrm{e}^{\sin x}$`, r`$\frac{\mathrm{e}^{\cos x}}{\cos x}$`], answer: { type: "qcm", correct: [0] }, difficulty: 6 },
  ],
};

export const solutions: Record<string, string[]> = {
  "tle-integration-p1-s0": [
    r`**Étape 1 — Rappeler la définition.**
Soit $f$ une fonction définie sur un intervalle $I$. Une primitive de $f$ sur $I$ est une fonction $F$ définie et dérivable sur $I$ telle que $F'(x)=f(x)$ pour tout $x\in I$.

**Étape 2 — Éliminer les autres propositions.**
La proposition B confond $f$ et $f'$ : la dérivée de $F$ doit être $f$, et non $f'$. La proposition C ajoute une constante à $f$ elle-même, ce qui ne caractérise pas une primitive. La proposition D imposerait une condition sur la courbe qui n'a rien à voir avec la définition.

**Étape 3 — Conclure.**
La bonne réponse est la proposition A.

> **Conclusion.** La bonne réponse est la proposition A : « Une fonction $F$ dérivable sur $I$ telle que $F'(x)=f(x)$ pour tout $x\in I$. ».`,
    r`**Étape 1 — Dériver la primitive donnée.**
On sait que $F$ est une primitive de $f$ sur $\mathbb{R}$, donc $F'(x)=f(x)$ pour tout réel $x$. Or $F(x)=x^2$, donc $F'(x)=2x$.

**Étape 2 — Identifier la fonction f.**
On en déduit $f(x)=2x$ pour tout $x\in\mathbb{R}$. La fonction $f$ est donc la fonction qui a tout réel associe son double.

**Étape 3 — Calculer la valeur demandée.**
On remplace $x$ par $3$ : $f(3)=2\times3=6$. Cette valeur est aussi le coefficient directeur de la tangente à la courbe de $F$ au point d'abscisse $3$.

> **Conclusion.** La valeur demandée est $f(3)=\boxed{6}$.`,
    r`**Étape 1 — Dériver la fonction proposée.**
La fonction $F(x)=x^3$ est dérivable sur $\mathbb{R}$ et sa dérivée vaut $F'(x)=3x^2$ pour tout réel $x$.

**Étape 2 — Comparer avec la fonction f.**
La fonction $f$ est définie par $f(x)=3x^2$. On constate que $F'(x)=f(x)$ pour tout $x\in\mathbb{R}$.

**Étape 3 — Conclure.**
La fonction $F$ vérifie bien la définition d'une primitive de $f$ sur l'intervalle $\mathbb{R}$.

> **Conclusion.** La réponse est « oui » : $F'(x)=3x^2=f(x)$ pour tout $x\in\mathbb{R}$, donc $F$ est une primitive de $f$ sur $\mathbb{R}$.`,
    r`**Étape 1 — Vérifier les deux premières fonctions.**
Pour $F(x)=x^2$, on a $F'(x)=2x$. La fonction $x^2$ est donc une primitive de $f(x)=2x$ : A est vraie. Pour $F(x)=x^2+5$, la dérivée vaut encore $F'(x)=2x$, car la dérivée de la constante $5$ est nulle : B est vraie.

**Étape 2 — Vérifier la troisième fonction et réfuter la quatrième.**
Pour $F(x)=x^2-3$, on a $F'(x)=2x$ : C est vraie. En revanche, la fonction constante $F(x)=2$ a pour dérivée $F'(x)=0$ et non $2x$ : D est fausse.

**Étape 3 — Conclure.**
Les fonctions primitives de $f$ sur $\mathbb{R}$ sont exactement celles de la forme $x^2+C$. Les bonnes réponses sont A, B et C.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $x^2$ », la proposition B : « $x^2+5$ » et la proposition C : « $x^2-3$ ».`,
    r`**Étape 1 — Appliquer le théorème sur les primitives.**
Si $F$ est une primitive de $f$ sur un intervalle $I$, alors pour toute constante réelle $C$, la fonction $x\mapsto F(x)+C$ est aussi une primitive de $f$ sur $I$, car sa dérivée est $F'(x)+0=f(x)$.

**Étape 2 — Justifier que toutes les primitives sont obtenues.**
Si $G$ est une autre primitive de $f$ sur $I$, alors $(G-F)'=f-f=0$ sur l'intervalle $I$. Une fonction de dérivée nulle sur un intervalle est constante, donc $G=F+C$ pour un certain $C\in\mathbb{R}$.

**Étape 3 — Éliminer les autres propositions.**
Les expressions $F(Cx)$, $F(x)\times C$ et $F'(x)+C$ ne décrivent pas toutes les primitives de $f$. La bonne réponse est la proposition D.

> **Conclusion.** La bonne réponse est la proposition D : « $F(x)+C$ pour $C\in\mathbb{R}$ ».`,
    r`**Étape 1 — Identifier la fonction dont F est une primitive.**
La fonction $F(x)=x^2+3$ a pour dérivée $F'(x)=2x$. Donc $F$ est une primitive de la fonction $f(x)=2x$ sur $\mathbb{R}$.

**Étape 2 — Dériver chaque fonction proposée.**
Pour A, $G(x)=x^2+x$ donne $G'(x)=2x+1$, qui n'est pas $2x$. Pour B, $G(x)=2x$ donne $G'(x)=2$, qui n'est pas $2x$. Pour C, $G(x)=x^2-7$ donne $G'(x)=2x$ : c'est une primitive de $f$. Pour D, $G(x)=x^2+3x$ donne $G'(x)=2x+3$, qui n'est pas $2x$.

**Étape 3 — Conclure.**
Seule la fonction de la proposition C est une primitive de la même fonction que $F$. La bonne réponse est la proposition C.

> **Conclusion.** La bonne réponse est la proposition C : « $G(x)=x^2-7$ ».`,
    r`**Étape 1 — Chercher la forme générale des primitives.**
Pour $f(x)=3x^2-2x+1$, une primitive sur $\mathbb{R}$ est $F(x)=x^3-x^2+x$, car $F'(x)=3x^2-2x+1$. Les primitives de $f$ sur $\mathbb{R}$ sont donc les fonctions $x\mapsto x^3-x^2+x+C$, où $C\in\mathbb{R}$.

**Étape 2 — Utiliser la condition initiale.**
La condition $F(0)=4$ donne $F(0)=0^3-0^2+0+C=C$. On a donc $C=4$, et la primitive cherchée est $F(x)=x^3-x^2+x+4$.

**Étape 3 — Calculer la valeur en un.**
On remplace $x$ par $1$ : $F(1)=1^3-1^2+1+4=1-1+1+4=5$.

> **Conclusion.** La valeur demandée est $F(1)=\boxed{5}$.`,
    r`**Étape 1 — Considérer deux primitives d'une même fonction.**
Soit $F$ et $G$ deux primitives d'une même fonction $f$ sur un intervalle $I$. Par définition, $F'(x)=f(x)$ et $G'(x)=f(x)$ pour tout $x\in I$.

**Étape 2 — Étudier leur différence.**
La fonction $G-F$ est dérivable sur $I$ et $(G-F)'=G'-F'=f-f=0$ sur $I$. Une fonction de dérivée nulle sur un intervalle est constante : il existe $C\in\mathbb{R}$ tel que $G(x)-F(x)=C$, soit $G(x)=F(x)+C$, pour tout $x\in I$.

**Étape 3 — Conclure.**
Deux primitives d'une même fonction sur un intervalle diffèrent donc toujours par une constante.

> **Conclusion.** La réponse est « oui » : si $F$ et $G$ sont deux primitives de $f$ sur $I$, alors $(G-F)'=0$ sur $I$, donc $G-F$ est constante sur $I$.`,
    r`**Étape 1 — Vérifier A et B.**
Si $F$ est une primitive de $f$ sur $I$, alors $F'=f$. Pour tout $C\in\mathbb{R}$, la dérivée de $F+C$ vaut $F'+0=f$, donc $F+C$ est une primitive de $f$ sur $I$ : A est vraie. Deux primitives $F$ et $G$ de $f$ sur $I$ vérifient $F'=f$ et $G'=f$, donc elles ont la même dérivée sur $I$ : B est vraie.

**Étape 2 — Vérifier C et réfuter D.**
Si $F$ et $G$ sont deux primitives de $f$ sur l'intervalle $I$, alors $(G-F)'=0$ sur $I$, donc $G-F$ est constante sur $I$ : C est vraie. En revanche, D est fausse : une fonction définie sur $I$ n'admet pas nécessairement de primitive, car la continuité est une condition suffisante importante.

**Étape 3 — Conclure.**
Les affirmations vraies sont A, B et C.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Si $F$ est une primitive de $f$ sur $I$, alors $F+C$ est une primitive de $f$ sur $I$ pour tout $C\in\mathbb{R}$. », la proposition B : « Deux primitives d'une même fonction sur un intervalle $I$ ont la même dérivée sur $I$. » et la proposition C : « Si $F$ et $G$ sont deux primitives de $f$ sur $I$, alors $F-G$ est constante sur $I$. ».`,
    r`**Étape 1 — Chercher la forme générale des primitives.**
Pour $f(x)=2x+4$, une primitive sur $\mathbb{R}$ est $F(x)=x^2+4x$, car $F'(x)=2x+4$. Les primitives de $f$ sur $\mathbb{R}$ sont donc les fonctions $x\mapsto x^2+4x+C$, avec $C\in\mathbb{R}$.

**Étape 2 — Utiliser la condition initiale.**
La condition $F(1)=0$ donne $F(1)=1^2+4\times1+C=5+C=0$, donc $C=-5$. La primitive cherchée est $F(x)=x^2+4x-5$.

**Étape 3 — Calculer la valeur en trois.**
On remplace $x$ par $3$ : $F(3)=3^2+4\times3-5=9+12-5=16$.

> **Conclusion.** La valeur demandée est $F(3)=\boxed{16}$.`,
    r`**Étape 1 — Calculer la dérivée de la différence.**
Soit $F$ et $G$ deux primitives de $f$ sur l'intervalle $I$. Alors $F'=f$ et $G'=f$ sur $I$. La fonction $G-F$ est dérivable sur $I$ et $(G-F)'=G'-F'=f-f=0$ sur $I$.

**Étape 2 — Utiliser le théorème de la fonction constante.**
Une fonction dérivable dont la dérivée est nulle sur un intervalle est constante sur cet intervalle. Il existe donc un réel $C$ tel que $G(x)-F(x)=C$ pour tout $x\in I$, c'est-à-dire $G=F+C$ sur $I$. C'est précisément la propriété qui justifie l'existence de la constante.

**Étape 3 — Éliminer les autres propositions.**
La continuité de $G-F$ ne suffit pas à la rendre constante, et la positivité ou la croissance de $G-F$ ne permettent pas non plus de conclure. La bonne réponse est la proposition B.

> **Conclusion.** La bonne réponse est la proposition B : « Parce que $(G-F)'=0$ sur $I$ et que $G-F$ est dérivable sur $I$. ».`,
    r`**Étape 1 — Chercher la forme générale des primitives.**
Pour $f(x)=2x+1$, une primitive sur $\mathbb{R}$ est $F(x)=x^2+x$, car $F'(x)=2x+1$. Les primitives de $f$ sur $\mathbb{R}$ sont donc les fonctions $x\mapsto x^2+x+C$, avec $C\in\mathbb{R}$.

**Étape 2 — Utiliser la condition initiale.**
La condition $F(1)=5$ donne $F(1)=1^2+1+C=2+C=5$, donc $C=3$. La primitive cherchée est $F(x)=x^2+x+3$.

**Étape 3 — Calculer la valeur en trois.**
On remplace $x$ par $3$ : $F(3)=3^2+3+3=9+3+3=15$.

> **Conclusion.** La valeur demandée est $F(3)=\boxed{15}$.`,
    r`**Étape 1 — Étudier la dérivabilité de la valeur absolue.**
La fonction $F(x)=|x|$ vaut $F(x)=x$ pour $x>0$ et $F(x)=-x$ pour $x<0$. En $0$, le taux d'accroissement vaut $1$ à droite et $-1$ à gauche : $F$ n'est donc pas dérivable en $0$.

**Étape 2 — Appliquer la définition d'une primitive.**
Une primitive de $f$ sur $\mathbb{R}$ doit être dérivable sur tout $\mathbb{R}$ et avoir pour dérivée $f$. La fonction $F(x)=|x|$ ne satisfait pas la condition de dérivabilité en $0$, même si elle coïncide avec $x$ ou $-x$ loin de zéro.

**Étape 3 — Conclure.**
La fonction $F(x)=|x|$ n'est pas une primitive de $f(x)=1$ sur $\mathbb{R}$. En revanche, $x\mapsto x+C$ en est une sur $\mathbb{R}$, et $|x|$ est une primitive de $1$ séparément sur $]0\,;\,+\infty[$ et sur $]-\infty\,;\,0[$.

> **Conclusion.** La réponse est « non » : $F(x)=|x|$ n'est pas dérivable en $0$, donc elle ne peut pas être une primitive de $f(x)=1$ sur $\mathbb{R}$.`,
    r`**Étape 1 — Chercher la forme générale des primitives.**
Pour $f(x)=6x-4$, une primitive sur $\mathbb{R}$ est $F(x)=3x^2-4x$, car $F'(x)=6x-4$. Les primitives de $f$ sur $\mathbb{R}$ sont donc les fonctions $x\mapsto 3x^2-4x+C$, avec $C\in\mathbb{R}$.

**Étape 2 — Utiliser la condition initiale.**
La condition $F(2)=1$ donne $F(2)=3\times2^2-4\times2+C=12-8+C=4+C=1$, donc $C=-3$. La primitive cherchée est $F(x)=3x^2-4x-3$.

**Étape 3 — Calculer la valeur en zéro.**
On remplace $x$ par $0$ : $F(0)=3\times0^2-4\times0-3=-3$. On retrouve directement la constante déterminée à l'étape précédente.

> **Conclusion.** La valeur demandée est $F(0)=\boxed{-3}$.`,
    r`**Étape 1 — Vérifier A et B.**
Si $F$ est une primitive de $f$ sur $I$, alors $F'=f$. Pour tout $C\in\mathbb{R}$, la fonction $F+C$ a pour dérivée $F'=f$, donc est une primitive de $f$ sur $I$ : A est vraie. Si $F$ et $G$ sont deux primitives de $f$ sur l'intervalle $I$, alors $(G-F)'=f-f=0$ sur $I$, donc $G-F$ est constante et il existe $C\in\mathbb{R}$ tel que $G=F+C$ sur $I$ : B est vraie.

**Étape 2 — Vérifier C et réfuter D.**
Toute primitive de $f$ s'écrit $F+C$. La condition de s'annuler en $a$ donne $F(a)+C=0$, soit $C=-F(a)$ : il existe une unique primitive prenant la valeur $0$ en $a$. C est vraie. En revanche, une fonction de dérivée nulle sur un intervalle est constante, donc elle ne peut pas y prendre deux valeurs différentes : D est fausse.

**Étape 3 — Conclure.**
Les affirmations vraies sont A, B et C.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Si $F$ est une primitive de $f$ sur $I$ et si $C\in\mathbb{R}$, alors $F+C$ est une primitive de $f$ sur $I$. », la proposition B : « Si $F$ et $G$ sont deux primitives de $f$ sur un intervalle $I$, alors il existe $C\in\mathbb{R}$ tel que $G=F+C$ sur $I$. » et la proposition C : « Il existe une unique primitive de $f$ sur $I$ qui prend la valeur $0$ en un point $a$ fixé de $I$. ».`,
    r`**Étape 1 — Calculer la dérivée de G sur chaque morceau.**
Sur $]0\,;\,+\infty[$, la fonction $G$ est constante égale à $1$, donc $G'(x)=0$. Sur $]-\infty\,;\,0[$, la fonction $G$ est constante égale à $2$, donc $G'(x)=0$. Ainsi $G$ est dérivable sur $\mathbb{R}^*$ et sa dérivée est la fonction nulle sur $\mathbb{R}^*$.

**Étape 2 — Vérifier qu'il s'agit d'une primitive de la fonction nulle.**
La fonction nulle $f(x)=0$ vérifie $G'(x)=f(x)$ pour tout $x\in\mathbb{R}^*$. Donc $G$ est bien une primitive de la fonction nulle sur $\mathbb{R}^*$.

**Étape 3 — Expliquer le rôle de l'intervalle.**
La fonction $G$ n'est pas constante sur $\mathbb{R}^*$ : par exemple $G(1)=1$ et $G(-1)=2$. Le théorème qui affirme que deux primitives diffèrent d'une constante suppose que le domaine soit un intervalle, ce qui n'est pas le cas de $\mathbb{R}^*$. La bonne réponse est la proposition C.

> **Conclusion.** La bonne réponse est la proposition C : « $G$ est une primitive de la fonction nulle sur $\mathbb{R}^*$ et pourtant $G$ n'est pas constante sur $\mathbb{R}^*$. ».`,
    r`**Étape 1 — Dériver la différence.**
La fonction $f$ est dérivable sur $\mathbb{R}$, donc $f'$ est définie sur $\mathbb{R}$. La fonction $F$ est une primitive de $f'$ sur $\mathbb{R}$, ce qui signifie que $F$ est dérivable sur $\mathbb{R}$ et que $F'(x)=f'(x)$ pour tout $x\in\mathbb{R}$.

**Étape 2 — Appliquer le théorème de la fonction constante.**
La fonction $F-f$ est dérivable sur $\mathbb{R}$ et $(F-f)'=F'-f'=f'-f'=0$ sur $\mathbb{R}$. Une fonction de dérivée nulle sur l'intervalle $\mathbb{R}$ est constante : il existe $C\in\mathbb{R}$ tel que $F(x)-f(x)=C$ pour tout réel $x$.

**Étape 3 — Conclure.**
La fonction $F-f$ est donc bien constante sur $\mathbb{R}$. Autrement dit, les primitives de $f'$ sont exactement les fonctions $f+C$.

> **Conclusion.** La réponse est « oui » : $(F-f)'=F'-f'=f'-f'=0$ sur $\mathbb{R}$, donc $F-f$ est constante sur $\mathbb{R}$.`,
    r`**Étape 1 — Vérifier A et D.**
Si $F$ est une primitive de $f$ sur $I$, alors $F'=f$, donc $F$ est dérivable sur $I$ : D est vraie. Le théorème sur les primitives affirme que toute primitive de $f$ sur l'intervalle $I$ s'écrit $F+C$ avec $C\in\mathbb{R}$ : A est vraie.

**Étape 2 — Vérifier C.**
La fonction $F$ est dérivable sur l'intervalle $I$, donc continue sur $I$. Si $a$ et $b$ sont deux points distincts de $I$ avec $F(a)=F(b)$, le théorème de Rolle appliqué à $F$ sur le segment d'extrémités $a$ et $b$ donne un réel $c$ strictement compris entre $a$ et $b$ tel que $F'(c)=0$, c'est-à-dire $f(c)=0$. C est vraie.

**Étape 3 — Réfuter B.**
Le domaine $\mathbb{R}^*$ n'est pas un intervalle. La fonction $F$ identiquement nulle et la fonction $G$ définie par $G(x)=1$ si $x>0$ et $G(x)=2$ si $x<0$ sont deux primitives de la fonction nulle sur $\mathbb{R}^*$, mais $G-F=G$ n'est pas constante sur $\mathbb{R}^*$. B est fausse. Les bonnes réponses sont A, C et D.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Si $F$ est une primitive de $f$ sur $I$, alors toute primitive de $f$ sur $I$ est de la forme $F+C$ avec $C\in\mathbb{R}$. », la proposition C : « Si $F(a)=F(b)$ pour deux points distincts $a,b\in I$, alors $f$ s'annule au moins une fois entre $a$ et $b$. » et la proposition D : « La fonction $F$ est dérivable sur $I$. ».`,
    r`**Étape 1 — Traduire l'hypothèse.**
La fonction $F$ est une primitive de $f$ sur $\mathbb{R}$, donc $F$ est dérivable sur $\mathbb{R}$ et $F'(x)=f(x)$ pour tout réel $x$.

**Étape 2 — Appliquer la condition d'extremum.**
La fonction $F$ admet un extremum local en $a$, et $a$ est un point intérieur à l'intervalle de définition $\mathbb{R}$. Comme $F$ est dérivable en $a$, le théorème de Fermat affirme que $F'(a)=0$.

**Étape 3 — Conclure.**
Or $F'(a)=f(a)$, donc $f(a)=0$. La propriété est vraie pour toute primitive dérivable sur un intervalle ouvert.

> **Conclusion.** La réponse est « oui » : si $F$ est une primitive de $f$ et admet un extremum local en $a$, le théorème de Fermat donne $f(a)=F'(a)=0$.`,
    r`**Étape 1 — Vérifier A et B.**
Pour $F(x)=x^2+x+1$, on a $F'(x)=2x+1$, donc $F$ est une primitive de $f$ sur $\mathbb{R}$ : A est vraie. Pour $F(x)=x^2+x+5$, la dérivée vaut encore $2x+1$, car la dérivée de la constante $5$ est nulle : B est vraie.

**Étape 2 — Vérifier C et réfuter D.**
Les primitives de $f$ sur $\mathbb{R}$ sont les fonctions $x\mapsto x^2+x+C$. La condition de s'annuler en $0$ donne $0^2+0+C=0$, donc $C=0$. La fonction $x\mapsto x^2+x$ est donc l'unique primitive de $f$ qui s'annule en $0$ : C est vraie. Pour $F(x)=x^2-x+1$, on a $F'(x)=2x-1\neq2x+1$ : D est fausse.

**Étape 3 — Conclure.**
Les affirmations vraies sont A, B et C.

> **Conclusion.** Les bonnes réponses sont la proposition A : « La fonction $F(x)=x^2+x+1$ est une primitive de $f$ sur $\mathbb{R}$. », la proposition B : « La fonction $F(x)=x^2+x+5$ est une primitive de $f$ sur $\mathbb{R}$. » et la proposition C : « La fonction $F(x)=x^2+x$ est l'unique primitive de $f$ sur $\mathbb{R}$ qui s'annule en $0$. ».`,
  ],
  "tle-integration-p1-s1": [
    r`**Étape 1 — Énoncer le théorème d'existence.**
Le théorème affirme que toute fonction continue sur un intervalle $I$ admet au moins une primitive sur $I$. Si $F$ est une telle primitive, alors pour tout $C\in\mathbb{R}$, $F+C$ est aussi une primitive de $f$ sur $I$.

**Étape 2 — Éliminer les autres propositions.**
Une primitive n'est jamais unique, puisqu'on peut toujours ajouter une constante : la proposition A est fausse. Le théorème garantit l'existence d'une primitive pour toute fonction continue, donc C est fausse. Enfin, aucune hypothèse de dérivabilité de $f$ n'est demandée pour l'existence d'une primitive : D est fausse.

**Étape 3 — Conclure.**
Le théorème garantit l'existence d'au moins une primitive, et en fait d'une infinité. La bonne réponse est la proposition B.

> **Conclusion.** La bonne réponse est la proposition B : « Au moins une primitive sur $I$. ».`,
    r`**Étape 1 — Justifier l'existence de la primitive.**
La fonction $f(x)=3x^2$ est un polynôme, donc elle est continue sur l'intervalle $\mathbb{R}$. D'après le théorème d'existence, elle admet une primitive sur $\mathbb{R}$.

**Étape 2 — Déterminer la forme de la primitive.**
Une primitive de $3x^2$ est $x^3$, car $(x^3)'=3x^2$. Les primitives de $f$ sur $\mathbb{R}$ sont donc les fonctions $F(x)=x^3+C$ avec $C\in\mathbb{R}$. La condition $F(0)=0$ donne $0^3+C=0$, donc $C=0$ et $F(x)=x^3$.

**Étape 3 — Calculer la valeur en deux.**
On remplace $x$ par $2$ : $F(2)=2^3=8$.

> **Conclusion.** La valeur demandée est $F(2)=\boxed{8}$.`,
    r`**Étape 1 — Étudier la fonction sur chaque demi-axe.**
La fonction $f(x)=|x|$ vaut $x$ pour $x\geq0$ et $-x$ pour $x<0$. Sur chacun de ces intervalles, $f$ est une fonction affine, donc continue.

**Étape 2 — Vérifier la continuité en zéro.**
En $0$, on a $\lim_{x\to0^+}|x|=0$ et $\lim_{x\to0^-}|x|=0$, donc $\lim_{x\to0}|x|=0=f(0)$. La fonction $f$ est continue en $0$.

**Étape 3 — Conclure.**
La fonction $f(x)=|x|$ est continue sur $\mathbb{R}$. D'après le théorème d'existence, elle y admet une primitive, par exemple $x\mapsto\dfrac{x|x|}{2}$.

> **Conclusion.** La réponse est « oui » : la fonction $f(x)=|x|$ est continue sur $\mathbb{R}$, donc elle admet une primitive sur $\mathbb{R}$.`,
    r`**Étape 1 — Vérifier A et B.**
La fonction $x\mapsto x^2+3x-1$ est un polynôme, donc elle est continue sur $\mathbb{R}$ : A est vraie. La fonction $x\mapsto \dfrac{1}{x-1}$ est une fonction rationnelle dont le dénominateur $x-1$ ne s'annule pas sur $]1\,;\,+\infty[$ : elle est continue sur cet intervalle. B est vraie.

**Étape 2 — Vérifier C et réfuter D.**
La fonction racine carrée est continue sur $[0\,;\,+\infty[$ : C est vraie. En revanche, la fonction $x\mapsto \dfrac{1}{x}$ n'est pas définie en $0$, donc elle ne peut pas être continue sur $\mathbb{R}$ tout entier : D est fausse.

**Étape 3 — Conclure.**
Les fonctions continues sur l'intervalle indiqué sont celles des propositions A, B et C.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $x\mapsto x^2+3x-1$ sur $\mathbb{R}$ », la proposition B : « $x\mapsto \dfrac{1}{x-1}$ sur $]1\,;\,+\infty[$ » et la proposition C : « $x\mapsto \sqrt{x}$ sur $[0\,;\,+\infty[$ ».`,
    r`**Étape 1 — Vérifier l'hypothèse du théorème.**
La fonction exponentielle $f(x)=e^x$ est dérivable sur $\mathbb{R}$, donc continue sur l'intervalle $\mathbb{R}$.

**Étape 2 — Appliquer le théorème d'existence.**
Toute fonction continue sur un intervalle admet une primitive sur cet intervalle. Ici l'intervalle est $\mathbb{R}$, donc $f$ admet au moins une primitive sur $\mathbb{R}$ ; on sait d'ailleurs que $x\mapsto e^x$ en est une.

**Étape 3 — Éliminer les autres propositions.**
La parité, la croissance ou l'annulation en $0$ ne sont pas les hypothèses du théorème d'existence. La seule justification correcte est la continuité de $f$ sur $\mathbb{R}$. La bonne réponse est la proposition A.

> **Conclusion.** La bonne réponse est la proposition A : « Parce que $f$ est continue sur l'intervalle $\mathbb{R}$. ».`,
    r`**Étape 1 — Raisonner par l'absurde sur les deux demi-droites.**
Supposons que $f$ admette une primitive $F$ sur $\mathbb{R}$. Sur $]-\infty\,;\,0[$, on a $F'(x)=0$, donc $F$ est constante : il existe $C_1$ tel que $F(x)=C_1$. Sur $]0\,;\,+\infty[$, on a $F'(x)=1$, donc $F(x)=x+C_2$ pour un certain $C_2$.

**Étape 2 — Utiliser la dérivabilité en zéro.**
Comme $F$ est dérivable en $0$, elle est continue en $0$, donc les limites à gauche et à droite coïncident : $C_1=C_2$, et $F(0)=C_2$. Le taux d'accroissement de $F$ en $0$ vaut alors $0$ à gauche, puisque $F$ est constante sur $]-\infty\,;\,0[$, et $1$ à droite, puisque $F(x)=x+C_2$ pour $x\geq0$.

**Étape 3 — Conclure.**
Les dérivées à gauche et à droite en $0$ sont différentes : $F$ n'est pas dérivable en $0$, ce qui contredit l'hypothèse. La fonction $f$ n'admet donc aucune primitive sur $\mathbb{R}$. La bonne réponse est la proposition C.

> **Conclusion.** La bonne réponse est la proposition C : « Non, une primitive serait de dérivée nulle à gauche et égale à $1$ à droite, ce qui est incompatible avec la dérivabilité en $0$. ».`,
    r`**Étape 1 — Justifier l'existence de la primitive.**
La fonction $f(x)=2x$ est un polynôme, donc elle est continue sur $\mathbb{R}$. Le théorème d'existence assure qu'elle admet une primitive sur $\mathbb{R}$.

**Étape 2 — Déterminer la primitive.**
Une primitive de $2x$ est $x^2$, donc les primitives de $f$ sur $\mathbb{R}$ sont les fonctions $F(x)=x^2+C$ avec $C\in\mathbb{R}$. La condition $F(1)=2$ donne $1^2+C=2$, donc $C=1$. Ainsi $F(x)=x^2+1$.

**Étape 3 — Calculer la valeur en trois.**
On remplace $x$ par $3$ : $F(3)=3^2+1=9+1=10$.

> **Conclusion.** La valeur demandée est $F(3)=\boxed{10}$.`,
    r`**Étape 1 — Identifier la nature de la fonction.**
La fonction $f(x)=\dfrac{1}{x}$ est une fonction rationnelle. Elle est définie sur $]0\,;\,+\infty[$ et son dénominateur $x$ ne s'y annule pas.

**Étape 2 — Appliquer les théorèmes de continuité.**
Le quotient de deux fonctions continues dont le dénominateur ne s'annule pas est continu. La fonction $x\mapsto x$ est continue et ne s'annule pas sur $]0\,;\,+\infty[$, donc $f$ est continue sur cet intervalle.

**Étape 3 — Conclure.**
La fonction $f(x)=\dfrac{1}{x}$ est continue sur $]0\,;\,+\infty[$ ; d'après le théorème d'existence, elle y admet une primitive, par exemple $x\mapsto\ln x$.

> **Conclusion.** La réponse est « oui » : la fonction $f(x)=\dfrac{1}{x}$ est continue sur $]0\,;\,+\infty[$, donc elle y admet une primitive.`,
    r`**Étape 1 — Vérifier A et C.**
Toute fonction continue sur un intervalle $I$ admet une primitive sur $I$ : A est vraie. La fonction $x\mapsto \sqrt{x}$ est continue sur $[0\,;\,+\infty[$ ; le théorème d'existence lui garantit donc une primitive sur cet intervalle : C est vraie.

**Étape 2 — Réfuter B.**
La continuité est une condition suffisante, mais pas nécessaire. La fonction $F$ définie par $F(x)=x^2\sin\left(\dfrac1x\right)$ si $x\neq0$ et $F(0)=0$ est dérivable sur $\mathbb{R}$, mais sa dérivée $f=F'$ n'est pas continue en $0$. La fonction $f$ est donc discontinue sur $\mathbb{R}$ et admet pourtant $F$ comme primitive. B est fausse.

**Étape 3 — Réfuter D.**
La fonction en escalier de l'énoncé n'admet aucune primitive sur $\mathbb{R}$, car une primitive éventuelle serait constante sur $]-\infty\,;\,0[$ et affine de pente $1$ sur $]0\,;\,+\infty[$, donc non dérivable en $0$. D est fausse. Les bonnes réponses sont A et C.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Toute fonction continue sur un intervalle $I$ admet une primitive sur $I$. » et la proposition C : « La fonction $x\mapsto \sqrt{x}$ admet une primitive sur $[0\,;\,+\infty[$ car elle y est continue. ».`,
    r`**Étape 1 — Justifier l'existence de la primitive.**
La fonction $f(x)=\cos x$ est continue sur $\mathbb{R}$, car c'est une fonction trigonométrique usuelle. Elle admet donc une primitive sur $\mathbb{R}$.

**Étape 2 — Déterminer la primitive.**
Une primitive de $\cos x$ est $\sin x$, car $(\sin x)'=\cos x$. Les primitives de $f$ sur $\mathbb{R}$ sont donc les fonctions $F(x)=\sin x+C$ avec $C\in\mathbb{R}$. La condition $F(0)=1$ donne $\sin0+C=1$, donc $C=1$ et $F(x)=\sin x+1$.

**Étape 3 — Calculer la valeur en pi.**
On remplace $x$ par $\pi$ : $F(\pi)=\sin\pi+1=0+1=1$.

> **Conclusion.** La valeur demandée est $F(\pi)=\boxed{1}$.`,
    r`**Étape 1 — Supposer l'existence d'une primitive.**
Si $F$ est une primitive de $f$ sur $\mathbb{R}$, alors $F$ est dérivable sur $\mathbb{R}$ et $F'(x)=f(x)$ pour tout réel $x$. Sur $]-\infty\,;\,0[$, $F'=0$, donc $F$ est constante : $F(x)=C_1$. Sur $]0\,;\,+\infty[$, $F'=1$, donc $F(x)=x+C_2$.

**Étape 2 — Montrer la contradiction en zéro.**
La dérivabilité de $F$ en $0$ impose sa continuité en $0$, d'où $C_1=C_2$ et $F(0)=C_2$. Le taux d'accroissement de $F$ en $0$ vaut alors $\dfrac{C_1-C_2}{h}=0$ pour $h<0$, et $\dfrac{h+C_2-C_2}{h}=1$ pour $h>0$. Les limites à gauche et à droite diffèrent, donc $F$ n'est pas dérivable en $0$.

**Étape 3 — Conclure.**
La fonction $f$ n'admet aucune primitive sur $\mathbb{R}$. La bonne réponse est la proposition B.

> **Conclusion.** La bonne réponse est la proposition B : « Parce qu'elle est discontinue en $0$ : si $F'=f$, $F$ serait constante sur $]-\infty\,;\,0[$ et $F(x)=x+C$ sur $[0\,;\,+\infty[$, ce qui rendrait $F$ non dérivable en $0$. ».`,
    r`**Étape 1 — Justifier l'existence de la primitive.**
La fonction $f(x)=|x|$ est continue sur l'intervalle $[-1\,;\,1]$. D'après le théorème d'existence, elle y admet une primitive $F$. Considérons la fonction $G$ définie sur $[-1\,;\,1]$ par $G(x)=\dfrac{x|x|}{2}$.

**Étape 2 — Vérifier que G est une primitive de f.**
Pour $x>0$, $G(x)=\dfrac{x^2}{2}$ et $G'(x)=x=|x|$. Pour $x<0$, $G(x)=-\dfrac{x^2}{2}$ et $G'(x)=-x=|x|$. En $0$, le taux d'accroissement de $G$ vaut $\dfrac{G(h)-G(0)}{h}=\dfrac{|h|}{2}$, qui tend vers $0=|0|$ quand $h\to0$. Ainsi $G'=f$ sur $[-1\,;\,1]$.

**Étape 3 — Utiliser la condition initiale et calculer.**
Les primitives de $f$ sur $[-1\,;\,1]$ sont donc $G(x)+C$. La condition $F(0)=0$ donne $C=0$, donc $F=G$. On obtient $F(1)=\dfrac{1\times|1|}{2}=\dfrac12=0{,}5$.

> **Conclusion.** La valeur demandée est $F(1)=\boxed{0{,}5}$.`,
    r`**Étape 1 — Calculer les limites en zéro.**
Pour $x<0$, $f(x)=0$, donc $\lim_{x\to0^-}f(x)=0$. Pour $x\geq0$, $f(x)=1$, donc $\lim_{x\to0^+}f(x)=1$. De plus $f(0)=1$.

**Étape 2 — Comparer les limites.**
La limite à gauche en $0$ vaut $0$ et la limite à droite vaut $1$. Ces deux limites sont différentes, donc la fonction $f$ n'a pas de limite en $0$ et n'est pas continue en $0$.

**Étape 3 — Conclure.**
La fonction en escalier n'est pas continue sur $\mathbb{R}$ : elle est discontinue en $0$, où elle présente un saut de hauteur $1$ (ou de $0$ à $1$ selon le côté considéré).

> **Conclusion.** La réponse est « non » : $\lim_{x\to0^-}f(x)=0$ et $\lim_{x\to0^+}f(x)=1$, donc $f$ n'est pas continue en $0$ ni sur $\mathbb{R}$.`,
    r`**Étape 1 — Justifier l'existence de la primitive.**
La fonction $f(x)=3\sqrt{x}$ est continue sur $]0\,;\,+\infty[$, comme produit de la fonction racine carrée et de la constante $3$. Le théorème d'existence lui garantit donc une primitive sur cet intervalle.

**Étape 2 — Déterminer la primitive.**
Une primitive de $\sqrt{x}=x^{1/2}$ est $\dfrac{x^{3/2}}{3/2}=\dfrac23x^{3/2}$. Une primitive de $f(x)=3\sqrt{x}$ est donc $F_0(x)=3\times\dfrac23x^{3/2}=2x^{3/2}=2x\sqrt{x}$. Les primitives de $f$ sont $F(x)=2x\sqrt{x}+C$. La condition $F(1)=0$ donne $2+C=0$, donc $C=-2$ et $F(x)=2x\sqrt{x}-2$.

**Étape 3 — Calculer la valeur en quatre.**
On remplace $x$ par $4$ : $F(4)=2\times4\times\sqrt4-2=2\times4\times2-2=16-2=14$.

> **Conclusion.** La valeur demandée est $F(4)=\boxed{14}$.`,
    r`**Étape 1 — Vérifier A et B.**
Toute fonction continue sur l'intervalle $\mathbb{R}$ admet une primitive sur $\mathbb{R}$ : A est vraie. La fonction $x\mapsto |x|$ est continue sur $\mathbb{R}$ ; elle admet donc une primitive sur $\mathbb{R}$, par exemple $x\mapsto\dfrac{x|x|}{2}$ : B est vraie.

**Étape 2 — Réfuter C et vérifier D.**
La fonction $x\mapsto \dfrac1x$ n'est pas définie en $0$, donc elle n'est pas une fonction définie sur $\mathbb{R}$ tout entier et ne peut pas admettre de primitive sur $\mathbb{R}$. C est fausse. La fonction en escalier définie par $f(x)=0$ si $x<0$ et $f(x)=1$ si $x\geq0$ n'admet pas de primitive sur $\mathbb{R}$ : D est vraie.

**Étape 3 — Conclure.**
Les affirmations vraies sont A, B et D.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Toute fonction continue sur $\mathbb{R}$ admet une primitive sur $\mathbb{R}$. », la proposition B : « La fonction $x\mapsto |x|$ admet une primitive sur $\mathbb{R}$. » et la proposition D : « La fonction définie par $f(x)=0$ si $x<0$ et $f(x)=1$ si $x\geq0$ n'admet pas de primitive sur $\mathbb{R}$. ».`,
    r`**Étape 1 — Vérifier la dérivée sur chaque morceau.**
Pour $x<0$, $F(x)=x^2$, donc $F'(x)=2x=f(x)$. Pour $x>0$, $F(x)=x^2+2x$, donc $F'(x)=2x+2=f(x)$. Sur chacun des deux demi-axes, $F$ est bien une primitive de $f$.

**Étape 2 — Étudier la dérivabilité en zéro.**
On a $F(0)=0$. Pour $h<0$, le taux d'accroissement vaut $\dfrac{F(h)-F(0)}{h}=\dfrac{h^2}{h}=h$, qui tend vers $0$ quand $h\to0^-$. Pour $h>0$, il vaut $\dfrac{h^2+2h}{h}=h+2$, qui tend vers $2$ quand $h\to0^+$. Les limites à gauche et à droite sont différentes.

**Étape 3 — Conclure.**
La fonction $F$ n'est pas dérivable en $0$, donc elle n'est pas une primitive de $f$ sur $\mathbb{R}$, même si elle est continue en $0$ et dérivable ailleurs. La bonne réponse est la proposition D.

> **Conclusion.** La bonne réponse est la proposition D : « Non, car $F$ n'est pas dérivable en $0$ : le taux d'accroissement tend vers $0$ à gauche et vers $2$ à droite. ».`,
    r`**Étape 1 — Construire une fonction dérivable à dérivée discontinue.**
Posons $F(x)=x^2\sin\left(\dfrac1x\right)$ pour $x\neq0$ et $F(0)=0$. Pour $x\neq0$, $F$ est dérivable comme produit et composée de fonctions dérivables. En $0$, on a $\dfrac{F(h)-F(0)}{h}=h\sin\left(\dfrac1h\right)$. Comme $\left|\sin\left(\dfrac1h\right)\right|\leq1$, on a $\left|h\sin\left(\dfrac1h\right)\right|\leq|h|$, donc la limite en $0$ est $0$ : $F'(0)=0$.

**Étape 2 — Montrer que la dérivée est discontinue.**
Pour $x\neq0$, la dérivation donne $F'(x)=2x\sin\left(\dfrac1x\right)-\cos\left(\dfrac1x\right)$. Quand $x$ tend vers $0$, le terme $2x\sin\left(\dfrac1x\right)$ tend vers $0$, tandis que $\cos\left(\dfrac1x\right)$ n'a pas de limite. Ainsi $F'$ n'a pas de limite en $0$ et n'est pas continue en $0$, bien que définie partout.

**Étape 3 — Conclure.**
La fonction $f=F'$ est discontinue en $0$ sur l'intervalle $\mathbb{R}$ et admet pourtant la primitive $F$ sur $\mathbb{R}$. La continuité est donc suffisante mais pas nécessaire.

> **Conclusion.** La réponse est « oui » : la fonction $f(x)=2x\sin\left(\dfrac1x\right)-\cos\left(\dfrac1x\right)$ si $x\neq0$ et $f(0)=0$ est discontinue en $0$ et admet la primitive $F(x)=x^2\sin\left(\dfrac1x\right)$ si $x\neq0$, $F(0)=0$.`,
    r`**Étape 1 — Vérifier A et C.**
La fonction $x\mapsto\sqrt{x}$ est continue sur $[0\,;\,+\infty[$ ; le théorème d'existence lui garantit donc une primitive sur cet intervalle : A est vraie. La fonction $x\mapsto |x|$ est continue sur $\mathbb{R}$, donc elle admet une primitive sur $\mathbb{R}$ : C est vraie.

**Étape 2 — Réfuter B.**
La fonction $f(x)=\dfrac{1}{x-1}$ n'est pas définie en $1$, donc elle n'est pas définie sur $\mathbb{R}$ tout entier. Elle ne peut donc pas admettre de primitive sur $\mathbb{R}$ : B est fausse.

**Étape 3 — Vérifier D.**
La fonction en escalier $f(x)=0$ si $x<0$ et $f(x)=1$ si $x\geq0$ n'admet aucune primitive sur $\mathbb{R}$ : une primitive éventuelle serait constante à gauche de $0$ et de la forme $x+C$ à droite, ce qui rendrait impossible sa dérivabilité en $0$. D est vraie. Les bonnes réponses sont A, C et D.

> **Conclusion.** Les bonnes réponses sont la proposition A : « La fonction $f(x)=\sqrt{x}$ admet une primitive sur $[0\,;\,+\infty[$ puisqu'elle y est continue. », la proposition C : « La fonction $f(x)=|x|$ est continue sur $\mathbb{R}$ et admet donc une primitive sur $\mathbb{R}$. » et la proposition D : « La fonction $f$ définie par $f(x)=0$ si $x<0$ et $f(x)=1$ si $x\geq0$ n'admet aucune primitive sur $\mathbb{R}$. ».`,
    r`**Étape 1 — Étudier la dérivabilité hors de zéro.**
Pour $x\neq0$, la fonction $F$ est le produit de $x^2$ par la composée de $\sin$ avec $x\mapsto\dfrac1x$. Ces fonctions sont dérivables sur $\mathbb{R}^*$, donc $F$ est dérivable sur $\mathbb{R}^*$.

**Étape 2 — Étudier la dérivabilité en zéro.**
On a $F(0)=0$. Pour $h\neq0$, le taux d'accroissement de $F$ en $0$ vaut $\dfrac{F(h)-F(0)}{h}=\dfrac{h^2\sin(1/h)}{h}=h\sin\left(\dfrac1h\right)$. Or $\left|\sin\left(\dfrac1h\right)\right|\leq1$, donc $\left|h\sin\left(\dfrac1h\right)\right|\leq|h|$. Par le théorème des gendarmes, ce taux tend vers $0$ quand $h\to0$.

**Étape 3 — Conclure.**
La fonction $F$ est dérivable sur $\mathbb{R}^*$ et dérivable en $0$, avec $F'(0)=0$. Elle est donc dérivable sur $\mathbb{R}$ tout entier. En revanche, sa dérivée n'est pas continue en $0$.

> **Conclusion.** La réponse est « oui » : $\dfrac{F(h)-F(0)}{h}=h\sin\left(\dfrac1h\right)$ tend vers $0$, donc $F'(0)=0$ et $F$ est dérivable sur $\mathbb{R}$.`,
    r`**Étape 1 — Vérifier A et réfuter B.**
Si $f$ est continue sur l'intervalle $I$, le théorème d'existence donne une primitive $F$ sur $I$. Pour tout $C\in\mathbb{R}$, $F+C$ est encore une primitive de $f$, et ces fonctions sont deux à deux distinctes : il y a donc une infinité de primitives. A est vraie. Le théorème d'existence s'applique à toute fonction continue sur $\mathbb{R}$, donc B est fausse.

**Étape 2 — Vérifier C.**
La fonction en escalier $f(x)=0$ si $x<0$ et $f(x)=1$ si $x\geq0$ n'admet pas de primitive sur $\mathbb{R}$ : une primitive éventuelle serait constante sur $]-\infty\,;\,0[$ et affine de pente $1$ sur $]0\,;\,+\infty[$, donc non dérivable en $0$. C est vraie.

**Étape 3 — Vérifier D.**
La continuité est suffisante d'après le théorème d'existence, mais elle n'est pas nécessaire : la fonction $f(x)=2x\sin\left(\dfrac1x\right)-\cos\left(\dfrac1x\right)$ pour $x\neq0$, prolongée par $f(0)=0$, est discontinue en $0$ et admet pourtant la primitive $F(x)=x^2\sin\left(\dfrac1x\right)$ pour $x\neq0$, $F(0)=0$. D est vraie. Les bonnes réponses sont A, C et D.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Si $f$ est continue sur un intervalle $I$, alors $f$ admet une infinité de primitives sur $I$. », la proposition C : « La fonction $f$ définie par $f(x)=0$ si $x<0$ et $f(x)=1$ si $x\geq0$ n'admet pas de primitive sur $\mathbb{R}$. » et la proposition D : « La continuité sur un intervalle $I$ est une condition suffisante, mais pas nécessaire, pour qu'une fonction admette une primitive sur $I$. ».`,
  ],
  "tle-integration-p1-s2": [
    r`**Étape 1 — Utiliser la primitive usuelle d'un monôme.**
Pour $n\in\mathbb{N}$, une primitive de $x^n$ sur $\mathbb{R}$ est $\dfrac{x^{n+1}}{n+1}$. Ici $n=3$, donc une primitive de $f(x)=x^3$ est $F(x)=\dfrac{x^4}{4}$.

**Étape 2 — Vérifier par dérivation.**
On dérive $F(x)=\dfrac{x^4}{4}$ : $F'(x)=\dfrac{4x^3}{4}=x^3=f(x)$. La fonction $F$ est bien une primitive de $f$ sur $\mathbb{R}$.

**Étape 3 — Éliminer les autres propositions.**
La dérivée de $3x^2$ vaut $6x$, celle de $\dfrac{x^3}{3}$ vaut $x^2$, et celle de $x^4$ vaut $4x^3$ : aucune de ces fonctions n'est une primitive de $x^3$. La bonne réponse est la proposition A.

> **Conclusion.** La bonne réponse est la proposition A : « $\dfrac{x^4}{4}$ ».`,
    r`**Étape 1 — Déterminer la forme générale des primitives.**
Pour $f(x)=4x^3$, une primitive sur $\mathbb{R}$ est $x^4$, car $(x^4)'=4x^3$. Les primitives de $f$ sur $\mathbb{R}$ sont donc les fonctions $F(x)=x^4+C$ avec $C\in\mathbb{R}$.

**Étape 2 — Utiliser la condition initiale.**
La condition $F(1)=2$ donne $F(1)=1^4+C=1+C=2$, donc $C=1$. La primitive cherchée est $F(x)=x^4+1$.

**Étape 3 — Calculer la valeur en deux.**
On remplace $x$ par $2$ : $F(2)=2^4+1=16+1=17$.

> **Conclusion.** La valeur demandée est $F(2)=\boxed{17}$.`,
    r`**Étape 1 — Dériver la fonction proposée.**
La fonction $F(x)=\ln x$ est définie et dérivable sur $]0\,;\,+\infty[$, et sa dérivée vaut $F'(x)=\dfrac1x$ pour tout $x>0$.

**Étape 2 — Comparer avec la fonction f.**
La fonction $f$ est définie sur $]0\,;\,+\infty[$ par $f(x)=\dfrac1x$. On a bien $F'(x)=f(x)$ pour tout $x\in]0\,;\,+\infty[$.

**Étape 3 — Conclure.**
La fonction $F(x)=\ln x$ vérifie la définition d'une primitive de $f$ sur l'intervalle $]0\,;\,+\infty[$. Les primitives de $f$ sur cet intervalle sont les fonctions $x\mapsto\ln x+C$.

> **Conclusion.** La réponse est « oui » : $(\ln x)'=\dfrac1x$ sur $]0\,;\,+\infty[$, donc $F(x)=\ln x$ est une primitive de $f(x)=\dfrac1x$ sur cet intervalle.`,
    r`**Étape 1 — Vérifier les deux premières fonctions.**
Pour $F(x)=e^x$, on a $F'(x)=e^x$ : c'est une primitive de $f(x)=e^x$ sur $\mathbb{R}$. A est vraie. Pour $F(x)=e^x+3$, la dérivée vaut $e^x$, car la dérivée de la constante $3$ est nulle : B est vraie.

**Étape 2 — Vérifier la troisième et réfuter la quatrième.**
Pour $F(x)=e^x-5$, on a $F'(x)=e^x$ : C est vraie. En revanche, pour $F(x)=x e^x$, la règle du produit donne $F'(x)=e^x+x e^x=e^x(1+x)$, qui n'est pas $e^x$ : D est fausse.

**Étape 3 — Conclure.**
Les primitives de $f(x)=e^x$ sur $\mathbb{R}$ sont les fonctions $x\mapsto e^x+C$. Les bonnes réponses sont A, B et C.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $e^x$ », la proposition B : « $e^x+3$ » et la proposition C : « $e^x-5$ ».`,
    r`**Étape 1 — Dériver la fonction proposée.**
La fonction $F(x)=-\cos x$ est dérivable sur $\mathbb{R}$ et sa dérivée vaut $F'(x)=-(-\sin x)=\sin x$.

**Étape 2 — Comparer avec la fonction f.**
La fonction $f$ est définie par $f(x)=\sin x$. On a donc $F'(x)=f(x)$ pour tout $x\in\mathbb{R}$.

**Étape 3 — Éliminer les autres propositions.**
La dérivée de $\cos x$ vaut $-\sin x$, celle de $\sin x$ vaut $\cos x$ et celle de $-\sin x$ vaut $-\cos x$. Seule la fonction $-\cos x$ a pour dérivée $\sin x$. La bonne réponse est la proposition B.

> **Conclusion.** La bonne réponse est la proposition B : « $-\cos x$ ».`,
    r`**Étape 1 — Utiliser la primitive usuelle de l'inverse de la racine.**
Sur $]0\,;\,+\infty[$, une primitive de $f(x)=\dfrac{1}{\sqrt{x}}$ est $F(x)=2\sqrt{x}$. En effet, la dérivée de $\sqrt{x}$ vaut $\dfrac{1}{2\sqrt{x}}$, donc la dérivée de $2\sqrt{x}$ vaut $2\times\dfrac{1}{2\sqrt{x}}=\dfrac{1}{\sqrt{x}}$.

**Étape 2 — Éliminer les autres propositions.**
La dérivée de $\dfrac{1}{2\sqrt{x}}$ introduit une puissance $x^{-3/2}$ et ne donne pas $\dfrac{1}{\sqrt{x}}$. La dérivée de $\sqrt{x}$ vaut $\dfrac{1}{2\sqrt{x}}$, et la dérivée de $-\dfrac{1}{\sqrt{x}}$ vaut $\dfrac{1}{2x\sqrt{x}}$. Aucune de ces fonctions n'est une primitive de $f$.

**Étape 3 — Conclure.**
La primitive usuelle attendue est $2\sqrt{x}$, à une constante près. La bonne réponse est la proposition D.

> **Conclusion.** La bonne réponse est la proposition D : « $2\sqrt{x}$ ».`,
    r`**Étape 1 — Déterminer la forme générale des primitives.**
La fonction $f(x)=e^x$ est continue sur $\mathbb{R}$ et une primitive usuelle est $e^x$. Les primitives de $f$ sur $\mathbb{R}$ sont donc les fonctions $F(x)=e^x+C$ avec $C\in\mathbb{R}$.

**Étape 2 — Utiliser la condition initiale.**
La condition $F(0)=2$ donne $F(0)=e^0+C=1+C=2$, donc $C=1$. La primitive cherchée est $F(x)=e^x+1$.

**Étape 3 — Calculer la valeur en logarithme de quatre.**
On remplace $x$ par $\ln 4$ : $F(\ln 4)=e^{\ln 4}+1=4+1=5$, car $e^{\ln 4}=4$ pour $4>0$.

> **Conclusion.** La valeur demandée est $F(\ln 4)=\boxed{5}$.`,
    r`**Étape 1 — Dériver la fonction proposée.**
La fonction $F(x)=\ln(-x)$ est définie sur $]-\infty\,;\,0[$ car $-x>0$ sur cet intervalle. Elle y est dérivable et sa dérivée vaut $F'(x)=\dfrac{-1}{-x}=\dfrac1x$.

**Étape 2 — Comparer avec la fonction f.**
La fonction $f$ est définie sur $]-\infty\,;\,0[$ par $f(x)=\dfrac1x$. On a bien $F'(x)=f(x)$ pour tout $x<0$.

**Étape 3 — Conclure.**
La fonction $x\mapsto\ln(-x)$ est donc une primitive de $f(x)=\dfrac1x$ sur $]-\infty\,;\,0[$. C'est le logarithme de la valeur absolue de $x$ sur ce demi-axe.

> **Conclusion.** La réponse est « oui » : pour $x<0$, $(\ln(-x))'=\dfrac{-1}{-x}=\dfrac1x=f(x)$, donc $F(x)=\ln(-x)$ est une primitive de $f(x)=\dfrac1x$ sur $]-\infty\,;\,0[$.`,
    r`**Étape 1 — Vérifier A et B.**
La dérivée de $F(x)=x$ vaut $1$, donc $x$ est une primitive de $f(x)=1$ sur $\mathbb{R}$ : A est vraie. Pour $F(x)=x+7$, la dérivée vaut $1$ : B est vraie.

**Étape 2 — Réfuter C et vérifier D.**
Pour $F(x)=x^2$, la dérivée vaut $2x$, qui n'est pas la constante $1$ : C est fausse. Pour $F(x)=x-2$, la dérivée vaut $1$ : D est vraie.

**Étape 3 — Conclure.**
Les primitives de la fonction constante $1$ sur $\mathbb{R}$ sont exactement les fonctions $x\mapsto x+C$. Les bonnes réponses sont A, B et D.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $x$ », la proposition B : « $x+7$ » et la proposition D : « $x-2$ ».`,
    r`**Étape 1 — Déterminer la forme générale des primitives.**
Sur $]0\,;\,+\infty[$, une primitive usuelle de $f(x)=\dfrac{1}{\sqrt{x}}$ est $2\sqrt{x}$. Les primitives de $f$ sur cet intervalle sont donc les fonctions $F(x)=2\sqrt{x}+C$ avec $C\in\mathbb{R}$.

**Étape 2 — Utiliser la condition initiale.**
La condition $F(1)=1$ donne $F(1)=2\sqrt1+C=2+C=1$, donc $C=-1$. La primitive cherchée est $F(x)=2\sqrt{x}-1$.

**Étape 3 — Calculer la valeur en quatre.**
On remplace $x$ par $4$ : $F(4)=2\sqrt4-1=2\times2-1=4-1=3$.

> **Conclusion.** La valeur demandée est $F(4)=\boxed{3}$.`,
    r`**Étape 1 — Utiliser la primitive usuelle de l'inverse du carré.**
Sur $]0\,;\,+\infty[$, la fonction $F(x)=-\dfrac1x$ a pour dérivée $F'(x)=\dfrac{1}{x^2}$, car la dérivée de $\dfrac1x$ est $-\dfrac{1}{x^2}$. Donc $-\dfrac1x$ est une primitive de $f(x)=\dfrac{1}{x^2}$.

**Étape 2 — Éliminer les autres propositions.**
La dérivée de $\ln(x^2)$ vaut $\dfrac{2x}{x^2}=\dfrac2x$, celle de $\dfrac1x$ vaut $-\dfrac{1}{x^2}$ et celle de $-\dfrac{2}{x^3}$ vaut $\dfrac{6}{x^4}$. Aucune ne donne $\dfrac{1}{x^2}$.

**Étape 3 — Conclure.**
Les primitives de $f$ sur $]0\,;\,+\infty[$ sont les fonctions $x\mapsto-\dfrac1x+C$. La bonne réponse est la proposition B.

> **Conclusion.** La bonne réponse est la proposition B : « $-\dfrac{1}{x}$ ».`,
    r`**Étape 1 — Déterminer la forme générale des primitives.**
Sur $]0\,;\,+\infty[$, une primitive usuelle de $f(x)=\dfrac{1}{x^2}$ est $-\dfrac1x$. Les primitives de $f$ sur cet intervalle sont donc les fonctions $F(x)=-\dfrac1x+C$ avec $C\in\mathbb{R}$.

**Étape 2 — Utiliser la condition initiale.**
La condition $F(1)=3$ donne $F(1)=-\dfrac11+C=-1+C=3$, donc $C=4$. La primitive cherchée est $F(x)=-\dfrac1x+4$.

**Étape 3 — Calculer la valeur en deux.**
On remplace $x$ par $2$ : $F(2)=-\dfrac12+4=4-\dfrac12=\dfrac72=3{,}5$.

> **Conclusion.** La valeur demandée est $F(2)=\boxed{3{,}5}$.`,
    r`**Étape 1 — Étudier la fonction sur chaque composante de R étoile.**
La fonction $F(x)=\ln|x|$ est définie sur $\mathbb{R}^*$. Pour $x>0$, on a $F(x)=\ln x$, donc $F'(x)=\dfrac1x$. Pour $x<0$, on a $F(x)=\ln(-x)$, donc $F'(x)=\dfrac{-1}{-x}=\dfrac1x$.

**Étape 2 — Conclure sur R étoile.**
Sur chacune des deux composantes $]0\,;\,+\infty[$ et $]-\infty\,;\,0[$ de $\mathbb{R}^*$, la dérivée de $F$ est égale à $\dfrac1x$. La fonction $F$ est donc dérivable sur $\mathbb{R}^*$ et $F'(x)=\dfrac1x$ pour tout $x\neq0$.

**Étape 3 — Conclure.**
La fonction $x\mapsto\ln|x|$ est bien une primitive de $f(x)=\dfrac1x$ sur $\mathbb{R}^*$, et elle coïncide avec $\ln x$ sur les positifs et avec $\ln(-x)$ sur les négatifs.

> **Conclusion.** La réponse est « oui » : sur $\mathbb{R}^*$, la dérivée de $\ln|x|$ vaut $\dfrac1x$ sur chacune des deux composantes $]0\,;\,+\infty[$ et $]-\infty\,;\,0[$.`,
    r`**Étape 1 — Déterminer la forme générale des primitives.**
La fonction $f(x)=\sin x$ est continue sur $\mathbb{R}$ et une primitive usuelle est $-\cos x$. Les primitives de $f$ sur $\mathbb{R}$ sont donc les fonctions $F(x)=-\cos x+C$ avec $C\in\mathbb{R}$.

**Étape 2 — Utiliser la condition initiale.**
La condition $F(0)=2$ donne $F(0)=-\cos0+C=-1+C=2$, donc $C=3$. La primitive cherchée est $F(x)=-\cos x+3$.

**Étape 3 — Calculer la valeur en pi sur deux.**
On remplace $x$ par $\dfrac{\pi}{2}$ : $F\left(\dfrac{\pi}{2}\right)=-\cos\dfrac{\pi}{2}+3=-0+3=3$.

> **Conclusion.** La valeur demandée est $F\left(\dfrac{\pi}{2}\right)=\boxed{3}$.`,
    r`**Étape 1 — Vérifier A et B.**
Sur $]0\,;\,+\infty[$, la dérivée de $2\sqrt{x}$ vaut $2\times\dfrac{1}{2\sqrt{x}}=\dfrac{1}{\sqrt{x}}$ : A est vraie. Sur $]-\infty\,;\,0[$, la dérivée de $\ln(-x)$ vaut $\dfrac{-1}{-x}=\dfrac1x$ : B est vraie.

**Étape 2 — Vérifier C et réfuter D.**
Pour $n\in\mathbb{N}$, la dérivée de $\dfrac{x^{n+1}}{n+1}$ vaut $\dfrac{(n+1)x^n}{n+1}=x^n$ sur $\mathbb{R}$ : C est vraie. En revanche, la dérivée de $-\sin x$ vaut $-\cos x$, qui n'est pas $\cos x$ : D est fausse.

**Étape 3 — Conclure.**
Les primitives correctes sont celles des propositions A, B et C.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Une primitive de $\dfrac{1}{\sqrt{x}}$ sur $]0\,;\,+\infty[$ est $2\sqrt{x}$. », la proposition B : « Une primitive de $\dfrac{1}{x}$ sur $]-\infty\,;\,0[$ est $\ln(-x)$. » et la proposition C : « Une primitive de $x^n$ sur $\mathbb{R}$ pour $n\in\mathbb{N}$ est $\dfrac{x^{n+1}}{n+1}$. ».`,
    r`**Étape 1 — Déterminer une primitive de chaque terme.**
Sur $]0\,;\,+\infty[$, une primitive de $\dfrac{1}{x^2}$ est $-\dfrac1x$, et une primitive de $\dfrac{1}{\sqrt{x}}$ est $2\sqrt{x}$. Par linéarité, une primitive de $f(x)=\dfrac{1}{x^2}+\dfrac{1}{\sqrt{x}}$ est donc $F_0(x)=-\dfrac1x+2\sqrt{x}$.

**Étape 2 — Utiliser la condition initiale.**
Les primitives de $f$ sur $]0\,;\,+\infty[$ sont les fonctions $F(x)=-\dfrac1x+2\sqrt{x}+C$. La condition $F(1)=0$ donne $F(1)=-1+2+C=1+C=0$, donc $C=-1$. Ainsi $F(x)=-\dfrac1x+2\sqrt{x}-1$.

**Étape 3 — Calculer la valeur en quatre.**
On remplace $x$ par $4$ : $F(4)=-\dfrac14+2\sqrt4-1=-\dfrac14+4-1=3-\dfrac14=\dfrac{11}{4}$. La bonne réponse est la proposition C.

> **Conclusion.** La bonne réponse est la proposition C : « $\dfrac{11}{4}$ ».`,
    r`**Étape 1 — Vérifier le domaine de définition.**
Pour tout réel $x$, on a $x^2+1>0$, donc la fonction $F(x)=\ln(x^2+1)$ est définie sur $\mathbb{R}$. Elle est dérivable sur $\mathbb{R}$ comme composée de $\ln$ avec une fonction strictement positive.

**Étape 2 — Calculer la dérivée.**
La dérivée de $\ln(u)$ est $\dfrac{u'}{u}$. Ici $u(x)=x^2+1$ et $u'(x)=2x$, donc $F'(x)=\dfrac{2x}{x^2+1}$ pour tout $x\in\mathbb{R}$.

**Étape 3 — Conclure.**
On a bien $F'(x)=f(x)$ pour tout $x\in\mathbb{R}$, et $F$ est dérivable sur $\mathbb{R}$. La fonction $F$ est donc une primitive de $f$ sur $\mathbb{R}$.

> **Conclusion.** La réponse est « oui » : $F$ est dérivable sur $\mathbb{R}$ et $F'(x)=\dfrac{2x}{x^2+1}=f(x)$ pour tout $x\in\mathbb{R}$.`,
    r`**Étape 1 — Vérifier A et B.**
Sur l'intervalle $]0\,;\,+\infty[$, la primitive usuelle de $\dfrac1x$ est $\ln x$, donc toutes les primitives sont les fonctions $x\mapsto\ln x+C$ avec $C\in\mathbb{R}$ : A est vraie. Sur $]-\infty\,;\,0[$, la dérivée de $\ln(-x)$ vaut $\dfrac{-1}{-x}=\dfrac1x$ : B est vraie.

**Étape 2 — Réfuter C.**
La fonction $x\mapsto-\dfrac1x$ n'est pas définie en $0$, donc elle n'est pas définie sur $\mathbb{R}$ tout entier et ne peut pas être une primitive sur $\mathbb{R}$. La fonction $x\mapsto\dfrac{1}{x^2}$ n'y est pas définie non plus : C est fausse.

**Étape 3 — Vérifier D.**
Sur $]0\,;\,+\infty[$, la dérivée de $2\sqrt{x}$ vaut $\dfrac{1}{\sqrt{x}}$. Toutes les primitives de $\dfrac{1}{\sqrt{x}}$ sur cet intervalle sont donc les fonctions $x\mapsto2\sqrt{x}+C$ avec $C\in\mathbb{R}$ : D est vraie. Les bonnes réponses sont A, B et D.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Sur $]0\,;\,+\infty[$, les primitives de $x\mapsto\dfrac1x$ sont exactement les fonctions $x\mapsto\ln x+C$ avec $C\in\mathbb{R}$. », la proposition B : « Sur $]-\infty\,;\,0[$, une primitive de $x\mapsto\dfrac1x$ est $x\mapsto\ln(-x)$. » et la proposition D : « Sur $]0\,;\,+\infty[$, les primitives de $x\mapsto\dfrac{1}{\sqrt{x}}$ sont exactement les fonctions $x\mapsto2\sqrt{x}+C$ avec $C\in\mathbb{R}$. ».`,
    r`**Étape 1 — Vérifier la dérivée sur un domaine correct.**
Sur $]0\,;\,+\infty[$ et sur $]-\infty\,;\,0[$, la fonction $F(x)=-\dfrac1x$ est dérivable et $F'(x)=\dfrac{1}{x^2}=f(x)$. C'est donc une primitive de $f$ sur chacun de ces deux intervalles.

**Étape 2 — Examiner le domaine demandé.**
La question porte sur l'intervalle $\mathbb{R}$ tout entier. Or ni $F(x)=-\dfrac1x$ ni $f(x)=\dfrac{1}{x^2}$ ne sont définies en $0$ : ces fonctions ne sont pas définies sur $\mathbb{R}$.

**Étape 3 — Conclure.**
Une primitive sur $\mathbb{R}$ doit être définie et dérivable sur tout $\mathbb{R}$, ce qui n'est pas le cas de $F$. La réponse est donc négative, même si la formule de dérivation est correcte sur $\mathbb{R}^*$.

> **Conclusion.** La réponse est « non » : $F(x)=-\dfrac1x$ n'est pas définie en $0$, donc elle ne peut pas être une primitive de $f(x)=\dfrac{1}{x^2}$ sur $\mathbb{R}$, seulement sur $]0\,;\,+\infty[$ ou sur $]-\infty\,;\,0[$.`,
    r`**Étape 1 — Vérifier A et B.**
Pour $F(x)=x^3-x^2+x$, on a $F'(x)=3x^2-2x+1=f(x)$ : A est vraie. Pour $F(x)=e^x+\cos x$, on a $F'(x)=e^x-\sin x=f(x)$ : B est vraie.

**Étape 2 — Vérifier C et réfuter D.**
Sur $]0\,;\,+\infty[$, $F(x)=\ln x-\dfrac1x$ a pour dérivée $F'(x)=\dfrac1x+\dfrac{1}{x^2}=f(x)$ : C est vraie. En revanche, $F(x)=2\sqrt{x}-3x$ et $f(x)=\dfrac{1}{\sqrt{x}}-3$ ne sont pas définies sur $\mathbb{R}$ : elles ne sont définies que sur $]0\,;\,+\infty[$. La proposition D, qui affirme une primitivité sur $\mathbb{R}$, est donc fausse.

**Étape 3 — Conclure.**
Les affirmations vraies sont A, B et C.

> **Conclusion.** Les bonnes réponses sont la proposition A : « La fonction $F(x)=x^3-x^2+x$ est une primitive de $f(x)=3x^2-2x+1$ sur $\mathbb{R}$. », la proposition B : « La fonction $F(x)=e^x+\cos x$ est une primitive de $f(x)=e^x-\sin x$ sur $\mathbb{R}$. » et la proposition C : « La fonction $F(x)=\ln x-\dfrac1x$ est une primitive de $f(x)=\dfrac1x+\dfrac{1}{x^2}$ sur $]0\,;\,+\infty[$. ».`,
  ],
  "tle-integration-p5-s0": [
    r`**Étape 1 — Identifier $u$ et $u'$.**
On pose $u(x)=x^3+1$, donc $u'(x)=3x^2$. La fonction à intégrer est $3x^2(x^3+1)^3=u'u^3$.

**Étape 2 — Trouver une primitive.**
Une primitive de $u'u^3$ est $\frac{u^4}{4}$, donc $F(x)=\frac{(x^3+1)^4}{4}$.

**Étape 3 — Calculer l'intégrale.**
On a $\int_0^1 3x^2(x^3+1)^3\,\mathrm{d}x=\left[\frac{(x^3+1)^4}{4}\right]_0^1=\frac{16}{4}-\frac14=\frac{15}{4}=3{,}75$.

> **Conclusion.** La valeur cherchée est $\boxed{3{,}75}$.`,
    r`**Étape 1 — Appliquer la formule.**
Pour $n\in\mathbb{N}$, une primitive de $u'u^n$ est $\frac{u^{n+1}}{n+1}$. Ici $n=3$, donc une primitive de $u'u^3$ est $\frac{u^4}{4}$.

**Étape 2 — Vérifier par dérivation.**
En dérivant $\frac{u^4}{4}$, on obtient $\frac{4u^3u'}{4}=u'u^3$. La proposition B est donc correcte.

**Étape 3 — Conclure.**
Les propositions A, C et D sont incorrectes : elles oublient la division par $4$ ou confondent avec la dérivée. La bonne réponse est la proposition B.

> **Conclusion.** La bonne réponse est la proposition B : « $\frac{u^4}{4}$ ».`,
    r`**Étape 1 — Appliquer la formule avec $n=2$.**
La formule donne une primitive de $u'u^n$ égale à $\frac{u^{n+1}}{n+1}$. Pour $n=2$, on obtient $\frac{u^3}{3}$.

**Étape 2 — Vérifier.**
En dérivant $\frac{u^3}{3}$, on trouve $\frac{3u^2u'}{3}=u'u^2$. La fonction proposée est donc bien une primitive.

**Étape 3 — Conclure.**
L'affirmation est vraie pour tout entier naturel $n=2$, la réponse est positive. On peut vérifier que la formule reste valable pour $n=0$, elle donne alors $u$.

> **Conclusion.** La réponse est « oui » : $\frac{u^3}{3}$ est bien une primitive de $u'u^2$.`,
    r`**Étape 1 — Identifier la forme composée.**
On pose $u(x)=2x+1$, donc $u'(x)=2$. La fonction $f(x)=2(2x+1)^3$ s'écrit $u'u^3$.

**Étape 2 — Déterminer la primitive.**
Une primitive de $u'u^3$ est $\frac{u^4}{4}$, donc les primitives de $f$ sont $F(x)=\frac{(2x+1)^4}{4}+C$. La condition $F\left(-\frac12\right)=0$ donne $C=0$ car $2\times\left(-\frac12\right)+1=0$.

**Étape 3 — Calculer $F(0)$.**
On obtient $F(0)=\frac{(2\times0+1)^4}{4}=\frac14=0{,}25$.

> **Conclusion.** La valeur cherchée est $\boxed{0{,}25}$.`,
    r`**Étape 1 — Dériver la fonction proposée.**
On dérive $\frac{u^{n+1}}{n+1}$ en utilisant la formule de dérivation des fonctions composées : la dérivée de $u^{n+1}$ est $(n+1)u^n u'$.

**Étape 2 — Simplifier.**
On obtient $\left(\frac{u^{n+1}}{n+1}\right)'=\frac{(n+1)u^nu'}{n+1}=u'u^n$. Cette expression correspond à la proposition C.

**Étape 3 — Conclure.**
Les propositions A, B et D sont incorrectes : elles oublient le facteur $u'$, ne divisent pas par $n+1$ ou utilisent un exposant erroné. La bonne réponse est la proposition C.

> **Conclusion.** La bonne réponse est la proposition C : « $u'u^n$ ».`,
    r`**Étape 1 — Identifier $u$ et $u'$.**
On pose $u(x)=x^2+1$, donc $u'(x)=2x$. Ainsi $x(x^2+1)=\frac12 u'u$.

**Étape 2 — Trouver une primitive.**
Une primitive de $u'u$ est $\frac{u^2}{2}$, donc une primitive de $x(x^2+1)$ est $\frac12\times\frac{u^2}{2}=\frac{(x^2+1)^2}{4}$.

**Étape 3 — Calculer l'intégrale.**
On obtient $\int_0^1 x(x^2+1)\,\mathrm{d}x=\left[\frac{(x^2+1)^2}{4}\right]_0^1=\frac44-\frac14=\frac34=0{,}75$.

> **Conclusion.** La valeur cherchée est $\boxed{0{,}75}$.`,
    r`**Étape 1 — Faire apparaître $u'$.**
On pose $u(x)=x^2+1$, donc $u'(x)=2x$. Pour $x\in\mathbb{R}$, $x(x^2+1)^2=\frac12\,u'u^2$.

**Étape 2 — Intégrer la forme composée.**
Une primitive de $u'u^2$ est $\frac{u^3}{3}$. Par conséquent, une primitive de $x(x^2+1)^2$ est $\frac12\times\frac{u^3}{3}=\frac{(x^2+1)^3}{6}$.

**Étape 3 — Conclure.**
Cette expression correspond à la proposition A. Les propositions B, C et D sont incorrectes : elles oublient le facteur $\frac12$ ou ne respectent pas la forme $u'u^2$.

> **Conclusion.** La bonne réponse est la proposition A : « $\frac{(x^2+1)^3}{6}$ ».`,
    r`**Étape 1 — Appliquer la formule générale.**
Pour tout entier naturel $n$, la dérivée de $\frac{u^{n+1}}{n+1}$ est $\frac{(n+1)u^nu'}{n+1}=u'u^n$.

**Étape 2 — Vérifier le cas $n=0$.**
Pour $n=0$, la formule donne $\frac{u^1}{1}=u$, dont la dérivée est $u'=u'u^0$. Elle fonctionne donc aussi pour $n=0$.

**Étape 3 — Conclure.**
L'affirmation proposée est vraie pour tout entier $n\in\mathbb{N}$, la réponse est positive.

> **Conclusion.** La réponse est « oui » : pour tout entier $n\in\mathbb{N}$, une primitive de $u'u^n$ est $\frac{u^{n+1}}{n+1}$.`,
    r`**Étape 1 — Vérifier A, B et C.**
A est vraie : c'est la formule générale, car $\left(\frac{u^{n+1}}{n+1}\right)'=u'u^n$. B est vraie : avec $u=x^2+1$, $u'=2x$ et $n=3$, une primitive de $2x(x^2+1)^3$ est $\frac{(x^2+1)^4}{4}$. C est vraie : avec $u=x^3+1$, $u'=3x^2$ et $n=2$, une primitive de $3x^2(x^3+1)^2$ est $\frac{(x^3+1)^3}{3}$.

**Étape 2 — Réfuter D.**
D est fausse : la formule vaut aussi pour $n=0$, car $u'u^0=u'$ a pour primitive $u=\frac{u^{0+1}}{0+1}$.

**Étape 3 — Conclure.**
Les affirmations A, B et C sont vraies, D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « pour tout entier $n\in\mathbb{N}$, une primitive de $u'u^n$ est $\frac{u^{n+1}}{n+1}$ », la proposition B : « une primitive de $2x(x^2+1)^3$ sur $\mathbb{R}$ est $\frac{(x^2+1)^4}{4}$ » et la proposition C : « une primitive de $3x^2(x^3+1)^2$ sur $\mathbb{R}$ est $\frac{(x^3+1)^3}{3}$ ».`,
    r`**Étape 1 — Identifier $u$ et $u'$.**
On pose $u(x)=x^2+x$, donc $u'(x)=2x+1$. La fonction $f(x)=(2x+1)(x^2+x)^2$ s'écrit donc $u'u^2$.

**Étape 2 — Déterminer la primitive.**
Une primitive de $u'u^2$ est $\frac{u^3}{3}$, donc les primitives de $f$ sont $x\mapsto\frac{(x^2+x)^3}{3}+C$. En $x=0$, on a $u(0)=0$, donc la primitive qui s'annule en $0$ correspond à $C=0$.

**Étape 3 — Conclure.**
La primitive cherchée est $x\mapsto\frac{(x^2+x)^3}{3}$, ce qui correspond à la proposition D.

> **Conclusion.** La bonne réponse est la proposition D : « $x\mapsto\frac{(x^2+x)^3}{3}$ ».`,
    r`**Étape 1 — Faire apparaître $u'$.**
On pose $u(x)=x^2+1$, donc $u'(x)=2x$. Pour tout réel $x$, $x(x^2+1)^3=\frac12\,u'u^3$.

**Étape 2 — Trouver une primitive.**
Une primitive de $u'u^3$ est $\frac{u^4}{4}$, donc une primitive de $x(x^2+1)^3$ est $\frac12\times\frac{u^4}{4}=\frac{(x^2+1)^4}{8}$.

**Étape 3 — Calculer l'intégrale.**
Ainsi $\int_0^1 x(x^2+1)^3\,\mathrm{d}x=\left[\frac{(x^2+1)^4}{8}\right]_0^1=\frac{16}{8}-\frac18=\frac{15}{8}=1{,}875$.

> **Conclusion.** La valeur cherchée est $\boxed{1{,}875}$.`,
    r`**Étape 1 — Identifier la forme composée.**
Sur $]0;+\infty[$, on pose $u(x)=\ln x$, donc $u'(x)=\frac1x$. Alors $\frac{(\ln x)^2}{x}=u'u^2$.

**Étape 2 — Appliquer la formule.**
Une primitive de $u'u^2$ est $\frac{u^3}{3}$, donc une primitive de $\frac{(\ln x)^2}{x}$ est $\frac{(\ln x)^3}{3}$.

**Étape 3 — Conclure.**
Cette expression correspond à la proposition C. Les propositions A, B et D sont incorrectes : elles oublient la division par $3$ ou utilisent un mauvais exposant.

> **Conclusion.** La bonne réponse est la proposition C : « $\frac{(\ln x)^3}{3}$ ».`,
    r`**Étape 1 — Reconnaître $u'u^2$.**
On pose $u(x)=\ln x$ sur $[1;\mathrm{e}]$, donc $u'(x)=\frac1x$. L'intégrande s'écrit $\frac{(\ln x)^2}{x}=u'u^2$, de primitive $\frac{(\ln x)^3}{3}$.

**Étape 2 — Calculer l'intégrale.**
On a $\int_1^{\mathrm{e}}\frac{(\ln x)^2}{x}\,\mathrm{d}x=\left[\frac{(\ln x)^3}{3}\right]_1^{\mathrm{e}}=\frac{(\ln\mathrm{e})^3}{3}-\frac{(\ln1)^3}{3}=\frac13-0=\frac13$.

**Étape 3 — Conclure.**
L'égalité proposée est vraie et la réponse est positive. On peut vérifier que $\ln\mathrm{e}=1$ et $\ln1=0$.

> **Conclusion.** La réponse est « oui » : on a bien $\int_1^{\mathrm{e}}\frac{(\ln x)^2}{x}\,\mathrm{d}x=\frac13$.`,
    r`**Étape 1 — Vérifier A et B.**
A est vraie : avec $u=x^2+1$ et $u'=2x$, $x(x^2+1)^3=\frac12u'u^3$, de primitive $\frac{(x^2+1)^4}{8}$, et $\frac{16-1}{8}=\frac{15}{8}$. B est vraie : $x(x^2+1)^2=\frac12u'u^2$, de primitive $\frac{(x^2+1)^3}{6}$, et $\frac{8-1}{6}=\frac76$.

**Étape 2 — Vérifier C et réfuter D.**
C est vraie : avec $u=\ln x$, $u'=\frac1x$, une primitive est $\frac{(\ln x)^3}{3}$, et $\frac{1^3-0^3}{3}=\frac13$. D est fausse : avec $u=x^2+x$, $u'=2x+1$, une primitive est $\frac{(x^2+x)^3}{3}$ ; entre $0$ et $1$, on obtient $\frac{2^3}{3}=\frac83$ et non $\frac13$.

**Étape 3 — Conclure.**
Les affirmations A, B et C sont vraies, D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $\int_0^1 x(x^2+1)^3\,\mathrm{d}x=\frac{15}{8}$ », la proposition B : « $\int_0^1 x(x^2+1)^2\,\mathrm{d}x=\frac76$ » et la proposition C : « $\int_0^{\mathrm{e}}\frac{(\ln x)^2}{x}\,\mathrm{d}x=\frac13$ ».`,
    r`**Étape 1 — Reconnaître $u'u^2$.**
On pose $u(x)=x^2+x$, donc $u'(x)=2x+1$. L'intégrande $(2x+1)(x^2+x)^2$ est exactement $u'u^2$.

**Étape 2 — Trouver une primitive.**
Une primitive de $u'u^2$ est $\frac{u^3}{3}$, donc une primitive de l'intégrande est $\frac{(x^2+x)^3}{3}$.

**Étape 3 — Calculer l'intégrale.**
On a $\int_0^2 (2x+1)(x^2+x)^2\,\mathrm{d}x=\left[\frac{(x^2+x)^3}{3}\right]_0^2=\frac{(4+2)^3}{3}-0=\frac{216}{3}=72$.

> **Conclusion.** La valeur cherchée est $\boxed{72}$.`,
    r`**Étape 1 — Faire apparaître $u'$.**
On pose $u(x)=x^2+1$, donc $u'(x)=2x$. Ainsi $x(x^2+1)^2=\frac12u'u^2$, de primitive $\frac12\times\frac{u^3}{3}=\frac{(x^2+1)^3}{6}$.

**Étape 2 — Changer les bornes.**
Quand $x=0$, $u=1$ ; quand $x=\sqrt3$, $u=3+1=4$. L'intégrale vaut donc $\frac12\int_1^4 u^2\,\mathrm{d}u=\frac12\left[\frac{u^3}{3}\right]_1^4$.

**Étape 3 — Calculer.**
On obtient $\frac12\times\frac{64-1}{3}=\frac{63}{6}=\frac{21}{2}=10{,}5$.

> **Conclusion.** La valeur cherchée est $\boxed{10{,}5}$.`,
    r`**Étape 1 — Ajuster le coefficient.**
On pose $u(x)=2x^2+1$, donc $u'(x)=4x$. Pour $x\in\mathbb{R}$, $x(2x^2+1)^4=\frac14\,u'u^4$.

**Étape 2 — Intégrer.**
Une primitive de $u'u^4$ est $\frac{u^5}{5}$, donc une primitive de $x(2x^2+1)^4$ est $\frac14\times\frac{u^5}{5}=\frac{(2x^2+1)^5}{20}$.

**Étape 3 — Conclure.**
Cette expression correspond à la proposition C. Les coefficients $\frac15$, $\frac1{10}$ et $\frac1{40}$ sont incorrects : il faut diviser par le coefficient $4$ de $u'$ et par $5$.

> **Conclusion.** La bonne réponse est la proposition C : « $\frac{(2x^2+1)^5}{20}$ ».`,
    r`**Étape 1 — Reconnaître la forme composée.**
On pose $u(x)=x^2+x$, donc $u'(x)=2x+1$. L'intégrande est $u'u^2$, de primitive $\frac{u^3}{3}$.

**Étape 2 — Calculer l'intégrale.**
On a $\int_0^1 (2x+1)(x^2+x)^2\,\mathrm{d}x=\left[\frac{(x^2+x)^3}{3}\right]_0^1=\frac{2^3}{3}-0=\frac83$.

**Étape 3 — Conclure.**
L'égalité proposée est vraie et la réponse est positive. On peut vérifier que $u(1)=1^2+1=2$ et $u(0)=0$.

> **Conclusion.** La réponse est « oui » : on a bien $\int_0^1 (2x+1)(x^2+x)^2\,\mathrm{d}x=\frac83$.`,
    r`**Étape 1 — Vérifier A et B.**
A est vraie : $\left(\frac{u^{n+1}}{n+1}\right)'=\frac{(n+1)u^nu'}{n+1}=u'u^n$. B est vraie : avec $u=x^2+1$, $u'=2x$, $x(x^2+1)^3=\frac12u'u^3$, de primitive $\frac{(x^2+1)^4}{8}$, et $\frac{16-1}{8}=\frac{15}{8}$.

**Étape 2 — Vérifier C et réfuter D.**
C est vraie : avec $u=\ln x$, $u'=\frac1x$, une primitive de $u'u^2$ est $\frac{(\ln x)^3}{3}$, d'où $\frac{1^3-0^3}{3}=\frac13$. D est fausse : on a trouvé $\int_0^{\sqrt3}x(x^2+1)^2\,\mathrm{d}x=\frac{21}{2}$ et non $\frac{63}{2}$.

**Étape 3 — Conclure.**
Les affirmations A, B et C sont vraies, D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « pour tout entier $n\in\mathbb{N}$, $\left(\frac{u^{n+1}}{n+1}\right)'=u'u^n$ », la proposition B : « $\int_0^1 x(x^2+1)^3\,\mathrm{d}x=\frac{15}{8}$ » et la proposition C : « $\int_1^{\mathrm{e}}\frac{(\ln x)^2}{x}\,\mathrm{d}x=\frac13$ ».`,
    r`**Étape 1 — Trouver la forme composée.**
On pose $u(x)=2x^2+1$, donc $u'(x)=4x$. Ainsi $x(2x^2+1)^4=\frac14u'u^4$.

**Étape 2 — Déterminer la primitive.**
Une primitive de $u'u^4$ est $\frac{u^5}{5}$, donc les primitives de $f$ sont $F(x)=\frac{(2x^2+1)^5}{20}+C$. La condition $F(0)=0$ donne $\frac{1}{20}+C=0$, donc $C=-\frac1{20}$.

**Étape 3 — Calculer $F(1)$.**
On obtient $F(1)=\frac{(2+1)^5-1}{20}=\frac{243-1}{20}=\frac{242}{20}=\frac{121}{10}=12{,}1$.

> **Conclusion.** La valeur cherchée est $\boxed{12{,}1}$.`,
  ],
  "tle-integration-p5-s1": [
    r`**Étape 1 — Identifier $u$ et $u'$.**
On pose $u(x)=x^2+x+1$, donc $u'(x)=2x+1$. L'intégrande s'écrit exactement $\frac{u'}{u}$.

**Étape 2 — Trouver une primitive.**
Le discriminant de $u$ vaut $1-4=-3<0$ et son coefficient dominant est positif, donc $u>0$ sur $\mathbb{R}$. Une primitive de $\frac{u'}{u}$ est alors $\ln u=\ln(x^2+x+1)$.

**Étape 3 — Calculer l'intégrale.**
On obtient $\int_0^1\frac{2x+1}{x^2+x+1}\,\mathrm{d}x=\left[\ln(x^2+x+1)\right]_0^1=\ln3-\ln1=\ln3$. Ainsi $k=3$.

> **Conclusion.** La valeur cherchée est $\boxed{3}$.`,
    r`**Étape 1 — Dériver $\ln|u|$ selon le signe de $u$.**
Sur un intervalle où $u>0$, on a $\ln|u|=\ln u$, de dérivée $\frac{u'}{u}$. Sur un intervalle où $u<0$, on a $\ln|u|=\ln(-u)$, de dérivée $\frac{-u'}{-u}=\frac{u'}{u}$.

**Étape 2 — Identifier la proposition.**
Dans les deux cas, $\ln|u|$ est une primitive de $\frac{u'}{u}$, ce qui correspond à la proposition B. La proposition A n'est définie que si $u>0$, et les propositions C et D ont pour dérivées $\frac{u'}{u^2}$ et $-\frac{2u'}{u^3}$.

**Étape 3 — Conclure.**
La bonne réponse est la proposition B.

> **Conclusion.** La bonne réponse est la proposition B : « $\ln|u|$ ».`,
    r`**Étape 1 — Traiter le cas $u>0$.**
Sur un intervalle où $u>0$, on a $|u|=u$, donc $\ln|u|=\ln u$. La dérivée de $\ln u$ est $\frac{u'}{u}$.

**Étape 2 — Traiter le cas $u<0$.**
Sur un intervalle où $u<0$, on a $|u|=-u$, donc $\ln|u|=\ln(-u)$. La dérivée de $\ln(-u)$ est $\frac{-u'}{-u}=\frac{u'}{u}$.

**Étape 3 — Conclure.**
Dans tous les cas où $u$ ne s'annule pas, on a bien $(\ln|u|)'=\frac{u'}{u}$. L'affirmation est vraie et la réponse est positive.

> **Conclusion.** La réponse est « oui » : on a bien $(\ln|u|)'=\frac{u'}{u}$ sur tout intervalle où $u$ ne s'annule pas.`,
    r`**Étape 1 — Dériver la fonction.**
On pose $u(x)=x^2+1$, donc $u'(x)=2x$. Comme $u>0$ sur $\mathbb{R}$, $F(x)=\ln u(x)$ a pour dérivée $F'(x)=\frac{u'(x)}{u(x)}=\frac{2x}{x^2+1}$.

**Étape 2 — Évaluer en $1$.**
En remplaçant $x$ par $1$, on obtient $F'(1)=\frac{2\times1}{1^2+1}=\frac22=1$.

**Étape 3 — Conclure.**
La valeur cherchée est $1$. On peut vérifier que $F(1)=\ln2$ et que la tangente en $1$ a bien pour pente $1$.

> **Conclusion.** La valeur cherchée est $\boxed{1}$.`,
    r`**Étape 1 — Simplifier la valeur absolue.**
Ici $u>0$ sur $I$, donc $|u|=u$. Une primitive de $\frac{u'}{u}$ est donc $\ln u$.

**Étape 2 — Identifier la proposition.**
Cette expression correspond à la proposition C. La proposition A a pour dérivée $-\frac{u'}{u}$, la proposition B n'est pas définie puisque $-u<0$, et la proposition D a pour dérivée $-\frac{u'}{u^2}$.

**Étape 3 — Conclure.**
La bonne réponse est la proposition C.

> **Conclusion.** La bonne réponse est la proposition C : « $\ln u$ ».`,
    r`**Étape 1 — Écrire la dérivée de $F$.**
On pose $u(x)=2x-1$, donc $u'(x)=2$. Sur $\mathbb{R}\setminus\left\{\frac12\right\}$, $F(x)=\ln|u(x)|$ a pour dérivée $F'(x)=\frac{2}{2x-1}$.

**Étape 2 — Évaluer en $0$.**
On remplace $x$ par $0$ : $F'(0)=\frac{2}{2\times0-1}=\frac{2}{-1}=-2$.

**Étape 3 — Vérifier localement.**
Au voisinage de $0$, on a $2x-1<0$, donc $F(x)=\ln(1-2x)$, de dérivée $\frac{-2}{1-2x}$. En $0$, on retrouve bien $-2$.

> **Conclusion.** La valeur cherchée est $\boxed{-2}$.`,
    r`**Étape 1 — Identifier $u$ et $u'$.**
On pose $u(x)=x^2+x+1$, donc $u'(x)=2x+1$. Le discriminant de $u$ vaut $-3<0$ et son coefficient dominant est positif, donc $u>0$ sur $\mathbb{R}$. L'intégrande est $\frac{u'}{u}$.

**Étape 2 — Reconnaître la primitive.**
Une primitive de $\frac{u'}{u}$ est $\ln u=\ln(x^2+x+1)$, ce qui correspond à la proposition A. Les propositions B et C ont un facteur multiplicatif incorrect, et la proposition D n'est pas la primitive attendue.

**Étape 3 — Conclure.**
La bonne réponse est la proposition A.

> **Conclusion.** La bonne réponse est la proposition A : « $\ln(x^2+x+1)$ ».`,
    r`**Étape 1 — Faire apparaître la forme $\frac{u'}{u}$.**
On pose $u(x)=x^2+1>0$, donc $u'(x)=2x$. Ainsi $\frac{x}{x^2+1}=\frac12\times\frac{2x}{x^2+1}=\frac12\frac{u'}{u}$.

**Étape 2 — Trouver une primitive.**
Une primitive de $\frac{u'}{u}$ est $\ln u$, donc une primitive de $\frac{x}{x^2+1}$ est $\frac12\ln(x^2+1)$.

**Étape 3 — Calculer l'intégrale.**
On obtient $\int_1^2\frac{x}{x^2+1}\,\mathrm{d}x=\left[\frac12\ln(x^2+1)\right]_1^2=\frac12(\ln5-\ln2)=\frac12\ln\frac52$. L'égalité est vraie et la réponse est positive.

> **Conclusion.** La réponse est « oui » : on a bien $\int_1^2\frac{x}{x^2+1}\,\mathrm{d}x=\frac12\ln\frac52$.`,
    r`**Étape 1 — Vérifier A, B et C.**
A est vraie : c'est le théorème du cours, une primitive de $\frac{u'}{u}$ est $\ln|u|$. B est vraie : si $u>0$, alors $|u|=u$ et $(\ln u)'=\frac{u'}{u}$. C est vraie : si $u<0$, alors $|u|=-u$ et $(\ln(-u))'=\frac{-u'}{-u}=\frac{u'}{u}$.

**Étape 2 — Réfuter D.**
D est fausse : lorsque $u<0$, la fonction $\ln u$ n'est pas définie. Il faut écrire $\ln(-u)$ ou, plus généralement, $\ln|u|$.

**Étape 3 — Conclure.**
Les affirmations A, B et C sont vraies, D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « si $u$ ne s'annule pas sur $I$, une primitive de $\frac{u'}{u}$ sur $I$ est $\ln|u|$ », la proposition B : « sur un intervalle où $u>0$, on a $(\ln u)'=\frac{u'}{u}$ » et la proposition C : « sur un intervalle où $u<0$, on a $(\ln(-u))'=\frac{u'}{u}$ ».`,
    r`**Étape 1 — Identifier la forme composée.**
On pose $u(x)=x^2+1$, donc $u'(x)=2x$. L'intégrande $\frac{2x}{x^2+1}$ est exactement $\frac{u'}{u}$, et $u>0$ sur $\mathbb{R}$.

**Étape 2 — Reconnaître la primitive.**
Une primitive de $\frac{u'}{u}$ est $\ln u=\ln(x^2+1)$, ce qui correspond à la proposition D. Les propositions A et B ont un facteur multiplicatif incorrect, et la proposition C n'a pas la forme attendue.

**Étape 3 — Conclure.**
La bonne réponse est la proposition D.

> **Conclusion.** La bonne réponse est la proposition D : « $\ln(x^2+1)$ ».`,
    r`**Étape 1 — Faire apparaître $\frac{u'}{u}$.**
On pose $u(x)=x^2+x+1>0$ sur $\mathbb{R}$, donc $u'(x)=2x+1$. On remarque que $4x+2=2(2x+1)=2u'$, donc l'intégrande vaut $2\frac{u'}{u}$.

**Étape 2 — Trouver une primitive.**
Une primitive de $2\frac{u'}{u}$ est $2\ln u=2\ln(x^2+x+1)$.

**Étape 3 — Calculer l'intégrale.**
Ainsi $\int_0^1\frac{4x+2}{x^2+x+1}\,\mathrm{d}x=\left[2\ln(x^2+x+1)\right]_0^1=2\ln3-2\ln1=2\ln3=\ln(3^2)=\ln9$. On en déduit $k=9$.

> **Conclusion.** La valeur cherchée est $\boxed{9}$.`,
    r`**Étape 1 — Écrire $\tan x$ avec $u=\cos x$.**
On pose $u(x)=\cos x$, donc $u'(x)=-\sin x$. Alors $\tan x=\frac{\sin x}{\cos x}=-\frac{-\sin x}{\cos x}=-\frac{u'}{u}$.

**Étape 2 — Trouver une primitive.**
Une primitive de $\frac{u'}{u}$ est $\ln|u|=\ln|\cos x|$. Par conséquent, une primitive de $\tan x$ est $-\ln|\cos x|$, ce qui correspond à la proposition C.

**Étape 3 — Conclure.**
La proposition A a le signe opposé, la proposition B est la dérivée de $\tan x$, et la proposition D a pour dérivée $\cot x$. La bonne réponse est la proposition C.

> **Conclusion.** La bonne réponse est la proposition C : « $-\ln|\cos x|$ ».`,
    r`**Étape 1 — Identifier $u$ et $u'$.**
On pose $u(x)=x^2+2x+1=(x+1)^2$. Sur $[1;2]$, on a $u>0$, et $u'(x)=2x+2$. L'intégrande est donc exactement $\frac{u'}{u}$.

**Étape 2 — Trouver une primitive.**
Une primitive de $\frac{u'}{u}$ est $\ln u=\ln\left((x+1)^2\right)$.

**Étape 3 — Calculer l'intégrale.**
On obtient $\int_1^2\frac{2x+2}{x^2+2x+1}\,\mathrm{d}x=\left[\ln\left((x+1)^2\right)\right]_1^2=\ln9-\ln4=\ln\frac94$. L'égalité est vraie et la réponse est positive.

> **Conclusion.** La réponse est « oui » : on a bien $\int_1^2\frac{2x+2}{x^2+2x+1}\,\mathrm{d}x=\ln\frac94$.`,
    r`**Étape 1 — Vérifier A, B et C.**
A est vraie : avec $u=x^2+1$, $u'=2x$, $\frac{x}{x^2+1}=\frac12\frac{u'}{u}$, de primitive $\frac12\ln(x^2+1)$, d'où $\frac12(\ln5-\ln2)=\frac12\ln\frac52$. B est vraie : $\int_1^{\mathrm{e}}\frac{1}{x}\,\mathrm{d}x=[\ln x]_1^{\mathrm{e}}=1-0=1$. C est vraie : avec $u=x^2+x+1>0$, on obtient $[\ln u]_0^1=\ln3-\ln1=\ln3$.

**Étape 2 — Réfuter D.**
D est fausse : avec $u=x^2+1$, $\int_0^1\frac{2x}{x^2+1}\,\mathrm{d}x=[\ln(x^2+1)]_0^1=\ln2-\ln1=\ln2$ et non $\ln3$.

**Étape 3 — Conclure.**
Les affirmations A, B et C sont vraies, D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $\int_1^2\frac{x}{x^2+1}\,\mathrm{d}x=\frac12\ln\frac52$ », la proposition B : « $\int_1^{\mathrm{e}}\frac{1}{x}\,\mathrm{d}x=1$ » et la proposition C : « $\int_0^1\frac{2x+1}{x^2+x+1}\,\mathrm{d}x=\ln3$ ».`,
    r`**Étape 1 — Identifier $u$ et $u'$.**
On pose $u(x)=x^2+2x+2$, donc $u'(x)=2x+2$. Le discriminant de $u$ vaut $4-8=-4<0$ et son coefficient dominant est positif, donc $u>0$ sur $\mathbb{R}$. L'intégrande est $\frac{u'}{u}$.

**Étape 2 — Trouver une primitive.**
Une primitive de $\frac{u'}{u}$ est $\ln u=\ln(x^2+2x+2)$.

**Étape 3 — Calculer l'intégrale.**
On a $\int_0^2\frac{2x+2}{x^2+2x+2}\,\mathrm{d}x=\left[\ln(x^2+2x+2)\right]_0^2=\ln10-\ln2=\ln\frac{10}{2}=\ln5$. On en déduit $k=5$.

> **Conclusion.** La valeur cherchée est $\boxed{5}$.`,
    r`**Étape 1 — Trouver les primitives de $f$.**
On pose $u(x)=x^2+2x+2=(x+1)^2+1>0$ sur $\mathbb{R}$, donc $u'(x)=2x+2$. L'intégrande est $\frac{u'}{u}$, donc les primitives de $f$ sont $F(x)=\ln(x^2+2x+2)+C$.

**Étape 2 — Déterminer la constante.**
La condition $F(0)=0$ donne $\ln2+C=0$, donc $C=-\ln2$. Ainsi $F(x)=\ln(x^2+2x+2)-\ln2=\ln\frac{x^2+2x+2}{2}$.

**Étape 3 — Calculer $\mathrm{e}^{F(1)}$.**
On a $F(1)=\ln\frac{1+2+2}{2}=\ln\frac52$. Par la propriété fondamentale du logarithme, $\mathrm{e}^{F(1)}=\frac52=2{,}5$.

> **Conclusion.** La valeur cherchée est $\boxed{2{,}5}$.`,
    r`**Étape 1 — Identifier $u$ et $u'$.**
Sur $]1;+\infty[$, on pose $u(x)=\ln x$. Alors $u(x)>0$ et $u'(x)=\frac1x$. L'intégrande $\frac{1}{x\ln x}$ s'écrit exactement $\frac{u'}{u}$.

**Étape 2 — Trouver une primitive.**
Comme $u>0$, une primitive de $\frac{u'}{u}$ est $\ln u=\ln(\ln x)$. Cette expression correspond à la proposition B.

**Étape 3 — Conclure.**
La proposition A a pour dérivée $\frac{2}{x(\ln x)^3}$, la proposition C a pour dérivée $\frac{\ln x}{x}$ et la proposition D a pour dérivée $\frac{1}{x(\ln x)^2}$. La bonne réponse est la proposition B.

> **Conclusion.** La bonne réponse est la proposition B : « $\ln(\ln x)$ ».`,
    r`**Étape 1 — Identifier $u$ et $u'$.**
On pose $u(x)=x^2-x+1$. Son discriminant vaut $1-4=-3<0$ et son coefficient dominant est positif, donc $u>0$ sur $\mathbb{R}$. De plus $u'(x)=2x-1$, donc l'intégrande est $\frac{u'}{u}$.

**Étape 2 — Trouver une primitive.**
Une primitive de $\frac{u'}{u}$ est $\ln u=\ln(x^2-x+1)$.

**Étape 3 — Calculer l'intégrale.**
On obtient $\int_1^2\frac{2x-1}{x^2-x+1}\,\mathrm{d}x=\left[\ln(x^2-x+1)\right]_1^2=\ln(4-2+1)-\ln(1-1+1)=\ln3-\ln1=\ln3$. L'égalité est vraie et la réponse est positive.

> **Conclusion.** La réponse est « oui » : on a bien $\int_1^2\frac{2x-1}{x^2-x+1}\,\mathrm{d}x=\ln3$.`,
    r`**Étape 1 — Vérifier A, B et C.**
A est vraie : avec $u=x^2+1>0$, $(\ln u)'=\frac{u'}{u}=\frac{2x}{x^2+1}$. B est vraie : avec $u=x^2-x+1>0$ et $u'=2x-1$, l'intégrale vaut $[\ln u]_1^2=\ln3-\ln1=\ln3$. C est vraie : avec $u=\cos x$ et $u'=-\sin x$, $\tan x=\frac{\sin x}{\cos x}=-\frac{u'}{u}$, de primitive $-\ln|u|=-\ln|\cos x|$.

**Étape 2 — Réfuter D.**
D est fausse : lorsque $u<0$, la fonction $\ln u$ n'est pas définie. Il faut écrire $\ln(-u)$ ou $\ln|u|$.

**Étape 3 — Conclure.**
Les affirmations A, B et C sont vraies, D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « pour tout réel $x$, $(\ln(x^2+1))'=\frac{2x}{x^2+1}$ », la proposition B : « $\int_1^2\frac{2x-1}{x^2-x+1}\,\mathrm{d}x=\ln3$ » et la proposition C : « sur un intervalle où $\cos x$ ne s'annule pas, une primitive de $\tan x$ est $-\ln|\cos x|$ ».`,
    r`**Étape 1 — Identifier $u$ et $u'$.**
Sur $[\mathrm{e};\mathrm{e}^2]$, on pose $u(x)=\ln x$. Alors $u(x)\ge1>0$ et $u'(x)=\frac1x$. L'intégrande $\frac{1}{x\ln x}$ s'écrit donc $\frac{u'}{u}$.

**Étape 2 — Trouver une primitive.**
Une primitive de $\frac{u'}{u}$ est $\ln u=\ln(\ln x)$.

**Étape 3 — Calculer l'intégrale.**
On obtient $\int_{\mathrm{e}}^{\mathrm{e}^2}\frac{1}{x\ln x}\,\mathrm{d}x=\left[\ln(\ln x)\right]_{\mathrm{e}}^{\mathrm{e}^2}=\ln(\ln\mathrm{e}^2)-\ln(\ln\mathrm{e})=\ln2-\ln1=\ln2$. On en déduit $k=2$.

> **Conclusion.** La valeur cherchée est $\boxed{2}$.`,
  ],
  "tle-integration-p5-s2": [
    r`**Étape 1 — Identifier $u$ et $u'$.**
On pose $u(x)=x^2$, donc $u'(x)=2x$. L'intégrande $2x\mathrm{e}^{x^2}$ s'écrit exactement $u'\mathrm{e}^u$.

**Étape 2 — Trouver une primitive.**
Une primitive de $u'\mathrm{e}^u$ est $\mathrm{e}^u=\mathrm{e}^{x^2}$.

**Étape 3 — Calculer l'intégrale.**
On obtient $\int_0^1 2x\mathrm{e}^{x^2}\,\mathrm{d}x=\left[\mathrm{e}^{x^2}\right]_0^1=\mathrm{e}^{1}-\mathrm{e}^{0}=\mathrm{e}-1$. Ainsi $a=1$.

> **Conclusion.** La valeur cherchée est $\boxed{1}$.`,
    r`**Étape 1 — Dériver $\mathrm{e}^u$.**
La formule de dérivation des fonctions composées donne $(\mathrm{e}^u)'=u'\mathrm{e}^u$. Lire cette égalité à l'envers montre que $\mathrm{e}^u$ est une primitive de $u'\mathrm{e}^u$.

**Étape 2 — Identifier la proposition.**
Cette primitive correspond à la proposition B. La proposition A utilise $u'$ comme exposant, et les propositions C et D ne donnent pas $u'\mathrm{e}^u$ lorsqu'on les dérive.

**Étape 3 — Conclure.**
La bonne réponse est la proposition B.

> **Conclusion.** La bonne réponse est la proposition B : « $\mathrm{e}^{u}$ ».`,
    r`**Étape 1 — Appliquer la formule de composition.**
Si $u$ est dérivable sur $I$, la fonction $x\mapsto\mathrm{e}^{u(x)}$ est dérivable sur $I$ et sa dérivée est $u'(x)\mathrm{e}^{u(x)}$.

**Étape 2 — Lire la formule à l'envers.**
Cette égalité signifie précisément que la fonction $\mathrm{e}^u$ est une primitive de la fonction $u'\mathrm{e}^u$ sur $I$.

**Étape 3 — Conclure.**
L'égalité proposée est vraie pour toute fonction $u$ dérivable, la réponse est positive. On peut vérifier le cas particulier $u(x)=x$, qui redonne $(\mathrm{e}^x)'=\mathrm{e}^x$.

> **Conclusion.** La réponse est « oui » : on a bien $(\mathrm{e}^u)'=u'\mathrm{e}^u$ pour toute fonction $u$ dérivable.`,
    r`**Étape 1 — Identifier $u$ et $u'$.**
On pose $u(x)=x^2+x$, donc $u'(x)=2x+1$. La fonction $F$ s'écrit $F(x)=\mathrm{e}^{u(x)}$.

**Étape 2 — Dériver.**
On obtient $F'(x)=u'(x)\mathrm{e}^{u(x)}=(2x+1)\mathrm{e}^{x^2+x}$.

**Étape 3 — Évaluer en $0$.**
En remplaçant $x$ par $0$, on trouve $F'(0)=(2\times0+1)\mathrm{e}^{0}=1\times1=1$. On peut vérifier que $F(0)=\mathrm{e}^0=1$ et que la tangente à la courbe en $0$ a pour pente $1$.

> **Conclusion.** La valeur cherchée est $\boxed{1}$.`,
    r`**Étape 1 — Identifier $u$ et $u'$.**
On pose $u(x)=x^2$, donc $u'(x)=2x$. La fonction à dériver est $\mathrm{e}^u$.

**Étape 2 — Dériver.**
La dérivée de $\mathrm{e}^u$ est $u'\mathrm{e}^u$, donc ici $\left(\mathrm{e}^{x^2}\right)'=2x\mathrm{e}^{x^2}$. Cela correspond à la proposition C.

**Étape 3 — Conclure.**
La proposition A omet le facteur $2x$, la proposition B est un produit incorrect et la proposition D utilise une mauvaise exponentielle. La bonne réponse est la proposition C.

> **Conclusion.** La bonne réponse est la proposition C : « $2x\mathrm{e}^{x^2}$ ».`,
    r`**Étape 1 — Faire apparaître la forme $u'\mathrm{e}^u$.**
On pose $u(x)=x^2$, donc $u'(x)=2x$. Pour tout réel $x$, on a $x\mathrm{e}^{x^2}=\frac12\times2x\mathrm{e}^{x^2}=\frac12u'\mathrm{e}^u$.

**Étape 2 — Trouver une primitive.**
Une primitive de $u'\mathrm{e}^u$ est $\mathrm{e}^u$, donc une primitive de $x\mathrm{e}^{x^2}$ est $\frac12\mathrm{e}^{x^2}$.

**Étape 3 — Calculer l'intégrale.**
On obtient $\int_{-1}^1 x\mathrm{e}^{x^2}\,\mathrm{d}x=\left[\frac12\mathrm{e}^{x^2}\right]_{-1}^1=\frac12(\mathrm{e}^{1}-\mathrm{e}^{1})=0$. La valeur cherchée est $0$.

> **Conclusion.** La valeur cherchée est $\boxed{0}$.`,
    r`**Étape 1 — Identifier $u$ et $u'$.**
On pose $u(x)=x^2$, donc $u'(x)=2x$. L'intégrande $2x\mathrm{e}^{x^2}$ s'écrit $u'\mathrm{e}^u$.

**Étape 2 — Reconnaître la primitive.**
Une primitive de $u'\mathrm{e}^u$ est $\mathrm{e}^u=\mathrm{e}^{x^2}$, ce qui correspond à la proposition A. La proposition B a pour dérivée $2\mathrm{e}^{2x}$, la proposition C est un produit et la proposition D a pour dérivée $4x\mathrm{e}^{x^2}$.

**Étape 3 — Conclure.**
La bonne réponse est la proposition A.

> **Conclusion.** La bonne réponse est la proposition A : « $\mathrm{e}^{x^2}$ ».`,
    r`**Étape 1 — Identifier la forme composée.**
On pose $u(x)=x^2$, donc $u'(x)=2x$. L'intégrande $2x\mathrm{e}^{x^2}$ est exactement $u'\mathrm{e}^u$.

**Étape 2 — Trouver une primitive.**
Une primitive de $u'\mathrm{e}^u$ est $\mathrm{e}^u=\mathrm{e}^{x^2}$.

**Étape 3 — Calculer l'intégrale.**
Ainsi $\int_0^1 2x\mathrm{e}^{x^2}\,\mathrm{d}x=\left[\mathrm{e}^{x^2}\right]_0^1=\mathrm{e}^{1}-\mathrm{e}^{0}=\mathrm{e}-1$. L'égalité proposée est vraie et la réponse est positive.

> **Conclusion.** La réponse est « oui » : on a bien $\int_0^1 2x\mathrm{e}^{x^2}\,\mathrm{d}x=\mathrm{e}-1$.`,
    r`**Étape 1 — Vérifier A et B.**
A est vraie : c'est la formule du cours, $\mathrm{e}^u$ est une primitive de $u'\mathrm{e}^u$. B est vraie : la dérivée de $\mathrm{e}^u$ est $u'\mathrm{e}^u$.

**Étape 2 — Vérifier C et réfuter D.**
C est vraie : avec $u=x^2$ et $u'=2x$, une primitive est $\mathrm{e}^{x^2}$, donc $\int_0^1 2x\mathrm{e}^{x^2}\,\mathrm{d}x=[\mathrm{e}^{x^2}]_0^1=\mathrm{e}-1$. D est fausse : $2x\mathrm{e}^{x^2}$ est la dérivée de $\mathrm{e}^{x^2}$, pas une primitive de $\mathrm{e}^{x^2}$.

**Étape 3 — Conclure.**
Les affirmations A, B et C sont vraies, D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « une primitive de $u'\mathrm{e}^u$ est $\mathrm{e}^u$ », la proposition B : « la dérivée de $\mathrm{e}^u$ est $u'\mathrm{e}^u$ » et la proposition C : « $\int_0^1 2x\mathrm{e}^{x^2}\,\mathrm{d}x=\mathrm{e}-1$ ».`,
    r`**Étape 1 — Identifier $u$ et $u'$.**
On pose $u(x)=x^2+x$, donc $u'(x)=2x+1$. L'intégrande $(2x+1)\mathrm{e}^{x^2+x}$ s'écrit exactement $u'\mathrm{e}^u$.

**Étape 2 — Reconnaître la primitive.**
Une primitive de $u'\mathrm{e}^u$ est $\mathrm{e}^u=\mathrm{e}^{x^2+x}$, ce qui correspond à la proposition D.

**Étape 3 — Conclure.**
La proposition A a pour dérivée $2\mathrm{e}^{2x+1}$, la proposition B n'est pas de la forme $\mathrm{e}^u$, et la proposition C a pour dérivée $2(x^2+x)(2x+1)\mathrm{e}^{(x^2+x)^2}$. La bonne réponse est la proposition D.

> **Conclusion.** La bonne réponse est la proposition D : « $\mathrm{e}^{x^2+x}$ ».`,
    r`**Étape 1 — Identifier $u$ et $u'$.**
On pose $u(x)=x^2+2x$, donc $u'(x)=2x+2$. L'intégrande $(2x+2)\mathrm{e}^{x^2+2x}$ s'écrit $u'\mathrm{e}^u$.

**Étape 2 — Trouver une primitive.**
Une primitive de $u'\mathrm{e}^u$ est $\mathrm{e}^u=\mathrm{e}^{x^2+2x}$.

**Étape 3 — Calculer l'intégrale.**
On obtient $\int_0^1 (2x+2)\mathrm{e}^{x^2+2x}\,\mathrm{d}x=\left[\mathrm{e}^{x^2+2x}\right]_0^1=\mathrm{e}^{3}-\mathrm{e}^{0}=\mathrm{e}^3-1$. Ainsi $a=3$.

> **Conclusion.** La valeur cherchée est $\boxed{3}$.`,
    r`**Étape 1 — Faire apparaître $u'\mathrm{e}^u$.**
On pose $u(x)=x^2$, donc $u'(x)=2x$. Pour tout réel $x$, on a $x\mathrm{e}^{x^2}=\frac12\times2x\mathrm{e}^{x^2}=\frac12u'\mathrm{e}^u$.

**Étape 2 — Trouver une primitive.**
Une primitive de $u'\mathrm{e}^u$ est $\mathrm{e}^u$, donc une primitive de $x\mathrm{e}^{x^2}$ est $\frac12\mathrm{e}^{x^2}$. Cela correspond à la proposition C.

**Étape 3 — Conclure.**
La proposition A a pour dérivée $4x\mathrm{e}^{x^2}$, la proposition B a pour dérivée $2x\mathrm{e}^{x^2}$ et la proposition D n'est pas une primitive de $x\mathrm{e}^{x^2}$. La bonne réponse est la proposition C.

> **Conclusion.** La bonne réponse est la proposition C : « $\frac12\mathrm{e}^{x^2}$ ».`,
    r`**Étape 1 — Identifier $u$ et $u'$.**
On pose $u(x)=x^2+x$, donc $u'(x)=2x+1$. L'intégrande $(2x+1)\mathrm{e}^{x^2+x}$ est exactement $u'\mathrm{e}^u$.

**Étape 2 — Trouver une primitive.**
Une primitive de $u'\mathrm{e}^u$ est $\mathrm{e}^u=\mathrm{e}^{x^2+x}$.

**Étape 3 — Calculer l'intégrale.**
On obtient $\int_0^1 (2x+1)\mathrm{e}^{x^2+x}\,\mathrm{d}x=\left[\mathrm{e}^{x^2+x}\right]_0^1=\mathrm{e}^{2}-\mathrm{e}^{0}=\mathrm{e}^2-1$. L'égalité est vraie et la réponse est positive.

> **Conclusion.** La réponse est « oui » : on a bien $\int_0^1 (2x+1)\mathrm{e}^{x^2+x}\,\mathrm{d}x=\mathrm{e}^2-1$.`,
    r`**Étape 1 — Vérifier A et B.**
A est vraie : avec $u=x^2+x$ et $u'=2x+1$, on a $(\mathrm{e}^u)'=u'\mathrm{e}^u=(2x+1)\mathrm{e}^{x^2+x}$. B est vraie : avec $u=x^2$ et $u'=2x$, $x\mathrm{e}^{x^2}=\frac12u'\mathrm{e}^u$, de primitive $\frac12\mathrm{e}^{x^2}$.

**Étape 2 — Vérifier C et réfuter D.**
C est vraie : avec $u=x^2+x$, une primitive de l'intégrande est $\mathrm{e}^{x^2+x}$, donc l'intégrale vaut $\mathrm{e}^2-\mathrm{e}^0=\mathrm{e}^2-1$. D est fausse : $2x\mathrm{e}^{x^2}$ est la dérivée de $\mathrm{e}^{x^2}$, et sa propre dérivée vaut $(2+4x^2)\mathrm{e}^{x^2}$, qui n'est pas $\mathrm{e}^{x^2}$.

**Étape 3 — Conclure.**
Les affirmations A, B et C sont vraies, D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « la dérivée de $\mathrm{e}^{x^2+x}$ est $(2x+1)\mathrm{e}^{x^2+x}$ », la proposition B : « une primitive de $x\mathrm{e}^{x^2}$ sur $\mathbb{R}$ est $\frac12\mathrm{e}^{x^2}$ » et la proposition C : « $\int_0^1 (2x+1)\mathrm{e}^{x^2+x}\,\mathrm{d}x=\mathrm{e}^2-1$ ».`,
    r`**Étape 1 — Identifier $u$ et $u'$.**
On pose $u(x)=x^2-x+3$, donc $u'(x)=2x-1$. L'intégrande $(2x-1)\mathrm{e}^{x^2-x+3}$ s'écrit exactement $u'\mathrm{e}^u$.

**Étape 2 — Trouver une primitive.**
Une primitive de $u'\mathrm{e}^u$ est $\mathrm{e}^u=\mathrm{e}^{x^2-x+3}$.

**Étape 3 — Calculer l'intégrale.**
On obtient $\int_0^1 (2x-1)\mathrm{e}^{x^2-x+3}\,\mathrm{d}x=\left[\mathrm{e}^{x^2-x+3}\right]_0^1=\mathrm{e}^{1-1+3}-\mathrm{e}^{0-0+3}=\mathrm{e}^3-\mathrm{e}^3=0$. La valeur cherchée est $0$.

> **Conclusion.** La valeur cherchée est $\boxed{0}$.`,
    r`**Étape 1 — Identifier $u$ et $u'$.**
On pose $u(x)=x^2+x-2$, donc $u'(x)=2x+1$. L'intégrande $(2x+1)\mathrm{e}^{x^2+x-2}$ s'écrit $u'\mathrm{e}^u$, de primitive $\mathrm{e}^u$.

**Étape 2 — Calculer l'intégrale.**
On obtient $\int_0^1 (2x+1)\mathrm{e}^{x^2+x-2}\,\mathrm{d}x=\left[\mathrm{e}^{x^2+x-2}\right]_0^1=\mathrm{e}^{1+1-2}-\mathrm{e}^{0+0-2}=\mathrm{e}^{0}-\mathrm{e}^{-2}=1-\mathrm{e}^{-2}$.

**Étape 3 — Identifier $k$.**
En comparant avec $1-\mathrm{e}^{-k}$, on obtient $k=2$. La valeur cherchée est donc $2$.

> **Conclusion.** La valeur cherchée est $\boxed{2}$.`,
    r`**Étape 1 — Identifier $u$ et $u'$.**
On pose $u(x)=-x^2$, donc $u'(x)=-2x$. L'intégrande $-2x\mathrm{e}^{-x^2}$ s'écrit exactement $u'\mathrm{e}^u$.

**Étape 2 — Reconnaître la primitive.**
Une primitive de $u'\mathrm{e}^u$ est $\mathrm{e}^u=\mathrm{e}^{-x^2}$, ce qui correspond à la proposition B.

**Étape 3 — Conclure.**
La proposition A a pour dérivée $2x\mathrm{e}^{-x^2}$, la proposition C a pour dérivée $x\mathrm{e}^{-x^2}$ et la proposition D a pour dérivée $-x\mathrm{e}^{-x^2}$. La bonne réponse est la proposition B.

> **Conclusion.** La bonne réponse est la proposition B : « $\mathrm{e}^{-x^2}$ ».`,
    r`**Étape 1 — Identifier $u$ et $u'$.**
On pose $u(x)=x^2-1$, donc $u'(x)=2x$. Sur $[1;2]$, l'intégrande $2x\mathrm{e}^{x^2-1}$ s'écrit $u'\mathrm{e}^u$, de primitive $\mathrm{e}^u=\mathrm{e}^{x^2-1}$.

**Étape 2 — Calculer l'intégrale.**
On obtient $\int_1^2 2x\mathrm{e}^{x^2-1}\,\mathrm{d}x=\left[\mathrm{e}^{x^2-1}\right]_1^2=\mathrm{e}^{4-1}-\mathrm{e}^{1-1}=\mathrm{e}^3-\mathrm{e}^0=\mathrm{e}^3-1$.

**Étape 3 — Conclure.**
L'égalité proposée est vraie et la réponse est positive. On peut vérifier que $\mathrm{e}^0=1$.

> **Conclusion.** La réponse est « oui » : on a bien $\int_1^2 2x\mathrm{e}^{x^2-1}\,\mathrm{d}x=\mathrm{e}^3-1$.`,
    r`**Étape 1 — Vérifier A et B.**
A est vraie : c'est la formule $(\mathrm{e}^u)'=u'\mathrm{e}^u$ du cours. B est vraie : avec $u=x^2+2x$ et $u'=2x+2$, une primitive de l'intégrande est $\mathrm{e}^{x^2+2x}$, donc l'intégrale vaut $\mathrm{e}^3-\mathrm{e}^0=\mathrm{e}^3-1$.

**Étape 2 — Vérifier C et réfuter D.**
C est vraie : avec $u=x^2$ et $u'=2x$, $x\mathrm{e}^{x^2}=\frac12u'\mathrm{e}^u$, de primitive $\frac12\mathrm{e}^{x^2}$, donc l'intégrale vaut $\frac12(\mathrm{e}-\mathrm{e})=0$. D est fausse : $2x\mathrm{e}^{x^2}$ est la dérivée de $\mathrm{e}^{x^2}$ ; la primitive de $x\mathrm{e}^{x^2}$ est $\frac12\mathrm{e}^{x^2}$.

**Étape 3 — Conclure.**
Les affirmations A, B et C sont vraies, D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « une primitive de $u'\mathrm{e}^u$ est $\mathrm{e}^u$ », la proposition B : « $\int_0^1 (2x+2)\mathrm{e}^{x^2+2x}\,\mathrm{d}x=\mathrm{e}^3-1$ » et la proposition C : « $\int_{-1}^1 x\mathrm{e}^{x^2}\,\mathrm{d}x=0$ ».`,
    r`**Étape 1 — Reconnaître un taux d'accroissement.**
On pose $u(x)=x^2+2x$, donc $u(0)=0$ et $u'(x)=2x+2$, d'où $u'(0)=2$. La fonction $x\mapsto\mathrm{e}^{u(x)}$ a pour dérivée $x\mapsto u'(x)\mathrm{e}^{u(x)}$.

**Étape 2 — Calculer la dérivée en $0$.**
Le quotient $\frac{\mathrm{e}^{x^2+2x}-1}{x}=\frac{\mathrm{e}^{u(x)}-\mathrm{e}^{u(0)}}{x-0}$ est le taux d'accroissement en $0$ de $x\mapsto\mathrm{e}^{u(x)}$. Sa limite quand $x\to0$ est donc $u'(0)\mathrm{e}^{u(0)}=2\times\mathrm{e}^0=2$.

**Étape 3 — Conclure.**
La limite cherchée est $2$. On peut aussi écrire $\frac{\mathrm{e}^{x^2+2x}-1}{x}=\frac{\mathrm{e}^{x^2+2x}-1}{x^2+2x}\times(x+2)\to1\times2=2$.

> **Conclusion.** La valeur cherchée est $\boxed{2}$.`,
  ],
  "tle-integration-p5-s3": [
    r`**Étape 1 — Identifier $u$ et $u'$.**
On pose $u(x)=x+1$, donc $u'(x)=1$. Sur $[0;3]$, on a $u>0$, et l'intégrande s'écrit $\frac{1}{\sqrt{u}}=\frac{u'}{\sqrt{u}}$.

**Étape 2 — Trouver une primitive.**
Une primitive de $\frac{u'}{\sqrt{u}}$ est $2\sqrt{u}=2\sqrt{x+1}$.

**Étape 3 — Calculer l'intégrale.**
On obtient $\int_0^3\frac{1}{\sqrt{x+1}}\,\mathrm{d}x=\left[2\sqrt{x+1}\right]_0^3=2\sqrt4-2\sqrt1=4-2=2$. La valeur cherchée est $2$.

> **Conclusion.** La valeur cherchée est $\boxed{2}$.`,
    r`**Étape 1 — Dériver $\sqrt{u}$.**
Pour $u>0$ et dérivable sur $I$, la dérivée de $\sqrt{u}$ est $\frac{u'}{2\sqrt{u}}$. Lire cette égalité à l'envers montre que $\sqrt{u}$ est une primitive de $\frac{u'}{2\sqrt{u}}$.

**Étape 2 — Identifier la proposition.**
Cette primitive correspond à la proposition B. La proposition A divise par $2$ à tort, la proposition C multiplie par $2$ à tort et la proposition D n'est pas une primitive de la forme étudiée.

**Étape 3 — Conclure.**
La bonne réponse est la proposition B.

> **Conclusion.** La bonne réponse est la proposition B : « $\sqrt{u}$ ».`,
    r`**Étape 1 — Appliquer la formule de composition.**
Si $u$ est dérivable et strictement positive sur $I$, alors $\sqrt{u}$ est dérivable sur $I$ et $(\sqrt{u})'=\frac{u'}{2\sqrt{u}}$.

**Étape 2 — Lire la formule à l'envers.**
Cette égalité signifie que $\sqrt{u}$ est une primitive de $\frac{u'}{2\sqrt{u}}$ sur $I$. Elle généralise la formule $(\sqrt{x})'=\frac{1}{2\sqrt{x}}$.

**Étape 3 — Conclure.**
L'égalité proposée est vraie pour toute fonction $u>0$ dérivable, la réponse est positive.

> **Conclusion.** La réponse est « oui » : on a bien $(\sqrt{u})'=\frac{u'}{2\sqrt{u}}$ sur tout intervalle où $u>0$.`,
    r`**Étape 1 — Identifier $u$ et $u'$.**
On pose $u(x)=x+1$, donc $u'(x)=1$. Sur $[0;3]$, $u>0$ et l'intégrande s'écrit $\frac{1}{2\sqrt{x+1}}=\frac{u'}{2\sqrt{u}}$.

**Étape 2 — Trouver une primitive.**
Une primitive de $\frac{u'}{2\sqrt{u}}$ est $\sqrt{u}=\sqrt{x+1}$.

**Étape 3 — Calculer l'intégrale.**
On obtient $\int_0^3\frac{1}{2\sqrt{x+1}}\,\mathrm{d}x=\left[\sqrt{x+1}\right]_0^3=\sqrt4-\sqrt1=2-1=1$. La valeur cherchée est $1$.

> **Conclusion.** La valeur cherchée est $\boxed{1}$.`,
    r`**Étape 1 — Dériver la fonction composée.**
On pose $u>0$ dérivable sur $I$. La dérivée de $\sqrt{u}$ s'obtient avec la formule de composition : $(\sqrt{u})'=u'\times\frac{1}{2\sqrt{u}}$.

**Étape 2 — Simplifier et identifier.**
On obtient $(\sqrt{u})'=\frac{u'}{2\sqrt{u}}$, ce qui correspond à la proposition C. La proposition A oublie le facteur $2$, la proposition B oublie $u'$ et la proposition D est incorrecte.

**Étape 3 — Conclure.**
La bonne réponse est la proposition C.

> **Conclusion.** La bonne réponse est la proposition C : « $\frac{u'}{2\sqrt{u}}$ ».`,
    r`**Étape 1 — Faire apparaître la forme composée.**
On pose $u(x)=x^2+9$. Sur $[0;4]$, on a $u>0$ et $u'(x)=2x$. Ainsi $\frac{x}{\sqrt{x^2+9}}=\frac{2x}{2\sqrt{x^2+9}}=\frac{u'}{2\sqrt{u}}$.

**Étape 2 — Trouver une primitive.**
Une primitive de $\frac{u'}{2\sqrt{u}}$ est $\sqrt{u}=\sqrt{x^2+9}$.

**Étape 3 — Calculer l'intégrale.**
On obtient $\int_0^4\frac{x}{\sqrt{x^2+9}}\,\mathrm{d}x=\left[\sqrt{x^2+9}\right]_0^4=\sqrt{25}-\sqrt9=5-3=2$. La valeur cherchée est $2$.

> **Conclusion.** La valeur cherchée est $\boxed{2}$.`,
    r`**Étape 1 — Identifier $u$ et $u'$.**
On pose $u(x)=x$, donc $u'(x)=1$. Sur $]0;+\infty[$, $u>0$ et $\frac{1}{\sqrt{x}}=\frac{u'}{\sqrt{u}}$.

**Étape 2 — Trouver une primitive.**
Une primitive de $\frac{u'}{\sqrt{u}}$ est $2\sqrt{u}=2\sqrt{x}$, ce qui correspond à la proposition A.

**Étape 3 — Conclure.**
La proposition B est la dérivée de $\sqrt{x}$, la proposition C est une primitive de $\frac{1}{2\sqrt{x}}$ et la proposition D est la dérivée de $\frac{1}{\sqrt{x}}$. La bonne réponse est la proposition A.

> **Conclusion.** La bonne réponse est la proposition A : « $2\sqrt{x}$ ».`,
    r`**Étape 1 — Identifier la forme composée.**
On pose $u(x)=x$, donc $u'(x)=1$. Pour $x>0$, on a $u>0$ et $\frac{1}{2\sqrt{x}}=\frac{u'}{2\sqrt{u}}$.

**Étape 2 — Trouver une primitive.**
Une primitive de $\frac{u'}{2\sqrt{u}}$ est $\sqrt{u}=\sqrt{x}$.

**Étape 3 — Calculer l'intégrale.**
On obtient $\int_1^4\frac{1}{2\sqrt{x}}\,\mathrm{d}x=\left[\sqrt{x}\right]_1^4=\sqrt4-\sqrt1=2-1=1$. L'égalité proposée est vraie et la réponse est positive.

> **Conclusion.** La réponse est « oui » : on a bien $\int_1^4\frac{1}{2\sqrt{x}}\,\mathrm{d}x=1$.`,
    r`**Étape 1 — Vérifier A, B et C.**
A est vraie : c'est la formule du cours, car $(\sqrt{u})'=\frac{u'}{2\sqrt{u}}$. B est vraie : en multipliant par $2$, une primitive de $\frac{u'}{\sqrt{u}}$ est $2\sqrt{u}$. C est vraie : c'est la formule de dérivation de $\sqrt{u}$.

**Étape 2 — Réfuter D.**
D est fausse : $\frac{1}{2\sqrt{x}}$ est la dérivée de $\sqrt{x}$, et non une primitive de $\frac{1}{\sqrt{x}}$. La primitive de $\frac{1}{\sqrt{x}}$ est $2\sqrt{x}$.

**Étape 3 — Conclure.**
Les affirmations A, B et C sont vraies, D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « si $u>0$ sur $I$, une primitive de $\frac{u'}{2\sqrt{u}}$ sur $I$ est $\sqrt{u}$ », la proposition B : « si $u>0$ sur $I$, une primitive de $\frac{u'}{\sqrt{u}}$ sur $I$ est $2\sqrt{u}$ » et la proposition C : « la dérivée de $\sqrt{u}$ est $\frac{u'}{2\sqrt{u}}$ ».`,
    r`**Étape 1 — Faire apparaître $u'$.**
On pose $u(x)=x^2+1$. Sur $\mathbb{R}$, $u>0$ et $u'(x)=2x$. On écrit $\frac{x}{\sqrt{x^2+1}}=\frac{2x}{2\sqrt{x^2+1}}=\frac{u'}{2\sqrt{u}}$.

**Étape 2 — Reconnaître la primitive.**
Une primitive de $\frac{u'}{2\sqrt{u}}$ est $\sqrt{u}=\sqrt{x^2+1}$, ce qui correspond à la proposition D.

**Étape 3 — Conclure.**
La proposition A a pour dérivée $-\frac{x}{(x^2+1)^{3/2}}$, la proposition B a pour dérivée $\frac{2x}{\sqrt{x^2+1}}$ et la proposition C a pour dérivée $\frac{x}{2\sqrt{x^2+1}}$. La bonne réponse est la proposition D.

> **Conclusion.** La bonne réponse est la proposition D : « $\sqrt{x^2+1}$ ».`,
    r`**Étape 1 — Faire apparaître la forme composée.**
On pose $u(x)=x^2+1$. Sur $[0;\frac34]$, $u>0$ et $u'(x)=2x$. Donc $\frac{x}{\sqrt{x^2+1}}=\frac{u'}{2\sqrt{u}}$, de primitive $\sqrt{u}=\sqrt{x^2+1}$.

**Étape 2 — Calculer l'intégrale.**
On obtient $\int_0^{3/4}\frac{x}{\sqrt{x^2+1}}\,\mathrm{d}x=\left[\sqrt{x^2+1}\right]_0^{3/4}=\sqrt{\frac{9}{16}+1}-\sqrt1$.

**Étape 3 — Simplifier.**
Or $\frac{9}{16}+1=\frac{25}{16}$, donc $\sqrt{\frac{25}{16}}=\frac54$. L'intégrale vaut $\frac54-1=\frac14=0{,}25$.

> **Conclusion.** La valeur cherchée est $\boxed{0{,}25}$.`,
    r`**Étape 1 — Identifier $u$ et $u'$.**
On pose $u(x)=x+1$, donc $u'(x)=1$. Sur $]-1;+\infty[$, $u>0$ et $\frac{1}{2\sqrt{x+1}}=\frac{u'}{2\sqrt{u}}$.

**Étape 2 — Reconnaître la primitive.**
Une primitive de $\frac{u'}{2\sqrt{u}}$ est $\sqrt{u}=\sqrt{x+1}$, ce qui correspond à la proposition C.

**Étape 3 — Conclure.**
La proposition A a pour dérivée $-\frac{1}{2(x+1)^{3/2}}$, la proposition B a pour dérivée $\frac{1}{\sqrt{x+1}}$ et la proposition D a pour dérivée $\frac{1}{4\sqrt{x+1}}$. La bonne réponse est la proposition C.

> **Conclusion.** La bonne réponse est la proposition C : « $\sqrt{x+1}$ ».`,
    r`**Étape 1 — Identifier $u$ et $u'$.**
On pose $u(x)=2x-1$, donc $u'(x)=2$. Sur $[1;5]$, on a $u>0$ et $\frac{1}{\sqrt{2x-1}}=\frac{2}{2\sqrt{u}}=\frac{u'}{2\sqrt{u}}$.

**Étape 2 — Trouver une primitive.**
Une primitive de $\frac{u'}{2\sqrt{u}}$ est $\sqrt{u}=\sqrt{2x-1}$.

**Étape 3 — Calculer l'intégrale.**
On obtient $\int_1^5\frac{1}{\sqrt{2x-1}}\,\mathrm{d}x=\left[\sqrt{2x-1}\right]_1^5=\sqrt9-\sqrt1=3-1=2$. L'égalité est vraie et la réponse est positive.

> **Conclusion.** La réponse est « oui » : on a bien $\int_1^5\frac{1}{\sqrt{2x-1}}\,\mathrm{d}x=2$.`,
    r`**Étape 1 — Vérifier A et B.**
A est vraie : avec $u=x^2+1$, $u'=2x$, donc $(\sqrt{u})'=\frac{2x}{2\sqrt{x^2+1}}=\frac{x}{\sqrt{x^2+1}}$. B est vraie : avec $u=x+1$ et $u'=1$, une primitive de $\frac{1}{\sqrt{u}}=\frac{u'}{\sqrt{u}}$ est $2\sqrt{u}=2\sqrt{x+1}$.

**Étape 2 — Vérifier C et réfuter D.**
C est vraie : avec $u=x$ et $u'=1$, une primitive de $\frac{1}{2\sqrt{x}}=\frac{u'}{2\sqrt{u}}$ est $\sqrt{x}$, donc l'intégrale vaut $\sqrt4-\sqrt1=1$. D est fausse : la dérivée de $2\sqrt{x^2+9}$ est $\frac{2x}{\sqrt{x^2+9}}$, qui vaut $2$ fois l'intégrande ; la primitive est $\sqrt{x^2+9}$.

**Étape 3 — Conclure.**
Les affirmations A, B et C sont vraies, D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « la dérivée de $\sqrt{x^2+1}$ est $\frac{x}{\sqrt{x^2+1}}$ », la proposition B : « sur $]-1;+\infty[$, une primitive de $\frac{1}{\sqrt{x+1}}$ est $2\sqrt{x+1}$ » et la proposition C : « $\int_1^4\frac{1}{2\sqrt{x}}\,\mathrm{d}x=1$ ».`,
    r`**Étape 1 — Faire apparaître $u'$.**
On pose $u(x)=4x+1$, donc $u'(x)=4$. Sur $[0;2]$, $u>0$ et $\frac{2}{\sqrt{4x+1}}=\frac{4}{2\sqrt{u}}=\frac{u'}{2\sqrt{u}}$.

**Étape 2 — Trouver une primitive.**
Une primitive de $\frac{u'}{2\sqrt{u}}$ est $\sqrt{u}=\sqrt{4x+1}$.

**Étape 3 — Calculer l'intégrale.**
On obtient $\int_0^2\frac{2}{\sqrt{4x+1}}\,\mathrm{d}x=\left[\sqrt{4x+1}\right]_0^2=\sqrt9-\sqrt1=3-1=2$. La valeur cherchée est $2$.

> **Conclusion.** La valeur cherchée est $\boxed{2}$.`,
    r`**Étape 1 — Faire apparaître la forme composée.**
On pose $u(x)=x^2+4$. Sur $[0;\frac32]$, $u>0$ et $u'(x)=2x$. Ainsi $\frac{x}{\sqrt{x^2+4}}=\frac{u'}{2\sqrt{u}}$, de primitive $\sqrt{u}=\sqrt{x^2+4}$.

**Étape 2 — Calculer l'intégrale.**
On obtient $\int_0^{3/2}\frac{x}{\sqrt{x^2+4}}\,\mathrm{d}x=\left[\sqrt{x^2+4}\right]_0^{3/2}=\sqrt{\frac94+4}-\sqrt4$.

**Étape 3 — Simplifier.**
Or $\frac94+4=\frac{25}{4}$, donc $\sqrt{\frac{25}{4}}=\frac52$. L'intégrale vaut $\frac52-2=\frac12=0{,}5$.

> **Conclusion.** La valeur cherchée est $\boxed{0{,}5}$.`,
    r`**Étape 1 — Identifier $u$ et $u'$.**
On pose $u(x)=x^2+x+1$. Son discriminant vaut $1-4=-3<0$ et son coefficient dominant est positif, donc $u>0$ sur $\mathbb{R}$. De plus $u'(x)=2x+1$, donc l'intégrande est exactement $\frac{u'}{2\sqrt{u}}$.

**Étape 2 — Reconnaître la primitive.**
Une primitive de $\frac{u'}{2\sqrt{u}}$ est $\sqrt{u}=\sqrt{x^2+x+1}$, ce qui correspond à la proposition B.

**Étape 3 — Conclure.**
La proposition A a pour dérivée $-\frac{2x+1}{2(x^2+x+1)^{3/2}}$, la proposition C a pour dérivée $\frac{2x+1}{\sqrt{x^2+x+1}}$ et la proposition D n'est pas une primitive de l'intégrande. La bonne réponse est la proposition B.

> **Conclusion.** La bonne réponse est la proposition B : « $\sqrt{x^2+x+1}$ ».`,
    r`**Étape 1 — Faire apparaître la forme composée.**
On pose $u(x)=25-x^2$. Sur $[0;3]$, on a $u\ge16>0$ et $u'(x)=-2x$. Ainsi $\frac{x}{\sqrt{25-x^2}}=-\frac{-2x}{2\sqrt{u}}=-\frac{u'}{2\sqrt{u}}$.

**Étape 2 — Trouver une primitive.**
Une primitive de $\frac{u'}{2\sqrt{u}}$ est $\sqrt{u}$, donc une primitive de $-\frac{u'}{2\sqrt{u}}$ est $-\sqrt{u}=-\sqrt{25-x^2}$.

**Étape 3 — Calculer l'intégrale.**
On obtient $\int_0^3\frac{x}{\sqrt{25-x^2}}\,\mathrm{d}x=\left[-\sqrt{25-x^2}\right]_0^3=-\sqrt{16}+\sqrt{25}=-4+5=1$. L'égalité est vraie et la réponse est positive.

> **Conclusion.** La réponse est « oui » : on a bien $\int_0^3\frac{x}{\sqrt{25-x^2}}\,\mathrm{d}x=1$.`,
    r`**Étape 1 — Vérifier A et B.**
A est vraie : c'est la formule de dérivation de $\sqrt{u}$ pour $u>0$. B est vraie : avec $u=x+1$ et $u'=1$, une primitive de $\frac{1}{\sqrt{x+1}}=\frac{u'}{\sqrt{u}}$ est $2\sqrt{x+1}$, donc l'intégrale vaut $2(\sqrt4-\sqrt1)=2$.

**Étape 2 — Vérifier C et réfuter D.**
C est vraie : avec $u=25-x^2$ et $u'=-2x$, $\frac{x}{\sqrt{25-x^2}}=-\frac{u'}{2\sqrt{u}}$, de primitive $-\sqrt{25-x^2}$, d'où $-\sqrt{16}+\sqrt{25}=1$. D est fausse : la primitive de $\frac{1}{\sqrt{x}}$ sur $]0;+\infty[$ est $2\sqrt{x}$.

**Étape 3 — Conclure.**
Les affirmations A, B et C sont vraies, D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « pour $u>0$ sur $I$, on a $(\sqrt{u})'=\frac{u'}{2\sqrt{u}}$ », la proposition B : « $\int_0^3\frac{1}{\sqrt{x+1}}\,\mathrm{d}x=2$ » et la proposition C : « $\int_0^3\frac{x}{\sqrt{25-x^2}}\,\mathrm{d}x=1$ ».`,
    r`**Étape 1 — Exprimer l'intégrale en fonction de $a$.**
On pose $u(x)=x^2+9>0$, donc $u'(x)=2x$. Ainsi $\frac{x}{\sqrt{x^2+9}}=\frac{u'}{2\sqrt{u}}$, de primitive $\sqrt{x^2+9}$.

**Étape 2 — Calculer l'intégrale.**
On obtient $\int_0^a\frac{x}{\sqrt{x^2+9}}\,\mathrm{d}x=\left[\sqrt{x^2+9}\right]_0^a=\sqrt{a^2+9}-3$.

**Étape 3 — Résoudre l'équation.**
La condition donne $\sqrt{a^2+9}-3=2$, soit $\sqrt{a^2+9}=5$. En élevant au carré, $a^2+9=25$, donc $a^2=16$. Comme $a>0$, on obtient $a=4$.

> **Conclusion.** La valeur cherchée est $\boxed{4}$.`,
  ],
  "tle-integration-p5-s4": [
    r`**Étape 1 — Identifier $u$ et $u'$.**
On pose $u(x)=x$, donc $u'(x)=1$. Sur $[1;2]$, $u>0$ et l'intégrande s'écrit $\frac{1}{x^2}=\frac{u'}{u^2}$.

**Étape 2 — Trouver une primitive.**
Une primitive de $\frac{u'}{u^2}$ est $-\frac{1}{u}=-\frac{1}{x}$.

**Étape 3 — Calculer l'intégrale.**
On obtient $\int_1^2\frac{1}{x^2}\,\mathrm{d}x=\left[-\frac{1}{x}\right]_1^2=-\frac12-(-1)=\frac12=0{,}5$. La valeur cherchée est $0{,}5$.

> **Conclusion.** La valeur cherchée est $\boxed{0{,}5}$.`,
    r`**Étape 1 — Dériver $-\frac{1}{u}$.**
Sur un intervalle où $u$ ne s'annule pas, on a $-\frac{1}{u}=-u^{-1}$, de dérivée $-(-1)u^{-2}u'=\frac{u'}{u^2}$. Ainsi $-\frac{1}{u}$ est une primitive de $\frac{u'}{u^2}$.

**Étape 2 — Identifier la proposition.**
Cette primitive correspond à la proposition B. La proposition A a le signe opposé, la proposition C a pour dérivée $\frac{6u'}{u^4}$ et la proposition D est une primitive de $\frac{u'}{u}$.

**Étape 3 — Conclure.**
La bonne réponse est la proposition B.

> **Conclusion.** La bonne réponse est la proposition B : « $-\frac{1}{u}$ ».`,
    r`**Étape 1 — Dériver $\frac{1}{u}$.**
Sur un intervalle où $u$ ne s'annule pas, $\frac{1}{u}=u^{-1}$ a pour dérivée $-u^{-2}u'=-\frac{u'}{u^2}$.

**Étape 2 — Changer de signe.**
En multipliant par $-1$, on obtient $(-\frac{1}{u})'=-(-\frac{u'}{u^2})=\frac{u'}{u^2}$. La fonction $-\frac{1}{u}$ est donc une primitive de $\frac{u'}{u^2}$.

**Étape 3 — Conclure.**
L'égalité proposée est vraie sur tout intervalle où $u$ ne s'annule pas, la réponse est positive.

> **Conclusion.** La réponse est « oui » : on a bien $(-\frac{1}{u})'=\frac{u'}{u^2}$ sur tout intervalle où $u$ ne s'annule pas.`,
    r`**Étape 1 — Identifier $u$ et $u'$.**
On pose $u(x)=x^2+1$, donc $u'(x)=2x$. Sur $[0;1]$, $u>0$ et l'intégrande s'écrit $\frac{2x}{(x^2+1)^2}=\frac{u'}{u^2}$.

**Étape 2 — Trouver une primitive.**
Une primitive de $\frac{u'}{u^2}$ est $-\frac{1}{u}=-\frac{1}{x^2+1}$.

**Étape 3 — Calculer l'intégrale.**
On obtient $\int_0^1\frac{2x}{(x^2+1)^2}\,\mathrm{d}x=\left[-\frac{1}{x^2+1}\right]_0^1=-\frac12-(-1)=\frac12=0{,}5$.

> **Conclusion.** La valeur cherchée est $\boxed{0{,}5}$.`,
    r`**Étape 1 — Dériver la fonction proposée.**
On écrit $-\frac{1}{u}=-u^{-1}$. Sa dérivée est $-(-1)u^{-2}u'=\frac{u'}{u^2}$. Cela correspond à la proposition C.

**Étape 2 — Écarter les autres propositions.**
La proposition A a le signe opposé, la proposition B oublie le facteur $u'$ et la proposition D utilise un exposant incorrect.

**Étape 3 — Conclure.**
La bonne réponse est la proposition C.

> **Conclusion.** La bonne réponse est la proposition C : « $\frac{u'}{u^2}$ ».`,
    r`**Étape 1 — Faire apparaître la forme composée.**
On pose $u(x)=x^2+1$, donc $u'(x)=2x$. Sur $[-1;1]$, $u>0$ et $\frac{x}{(x^2+1)^2}=\frac12\times\frac{2x}{(x^2+1)^2}=\frac12\frac{u'}{u^2}$.

**Étape 2 — Trouver une primitive.**
Une primitive de $\frac{u'}{u^2}$ est $-\frac{1}{u}$, donc une primitive de l'intégrande est $-\frac{1}{2(x^2+1)}$.

**Étape 3 — Calculer l'intégrale.**
On obtient $\int_{-1}^1\frac{x}{(x^2+1)^2}\,\mathrm{d}x=\left[-\frac{1}{2(x^2+1)}\right]_{-1}^1=-\frac14-(-\frac14)=0$. La valeur cherchée est $0$.

> **Conclusion.** La valeur cherchée est $\boxed{0}$.`,
    r`**Étape 1 — Identifier $u$ et $u'$.**
On pose $u(x)=x$, donc $u'(x)=1$. Sur $]0;+\infty[$, $u>0$ et $\frac{1}{x^2}=\frac{u'}{u^2}$.

**Étape 2 — Reconnaître la primitive.**
Une primitive de $\frac{u'}{u^2}$ est $-\frac{1}{u}=-\frac{1}{x}$, ce qui correspond à la proposition A.

**Étape 3 — Conclure.**
La proposition B a pour dérivée $-\frac{1}{x^2}$, la proposition C a pour dérivée $\frac{6}{x^4}$ et la proposition D est une primitive de $\frac{1}{x}$. La bonne réponse est la proposition A.

> **Conclusion.** La bonne réponse est la proposition A : « $-\frac{1}{x}$ ».`,
    r`**Étape 1 — Identifier $u$ et $u'$.**
On pose $u(x)=4x+1$, donc $u'(x)=4$. Sur $[0;1]$, $u>0$ et l'intégrande s'écrit $\frac{4}{(4x+1)^2}=\frac{u'}{u^2}$.

**Étape 2 — Trouver une primitive.**
Une primitive de $\frac{u'}{u^2}$ est $-\frac{1}{u}=-\frac{1}{4x+1}$.

**Étape 3 — Calculer l'intégrale.**
On obtient $\int_0^1\frac{4}{(4x+1)^2}\,\mathrm{d}x=\left[-\frac{1}{4x+1}\right]_0^1=-\frac15-(-1)=\frac45$. L'égalité est vraie et la réponse est positive.

> **Conclusion.** La réponse est « oui » : on a bien $\int_0^1\frac{4}{(4x+1)^2}\,\mathrm{d}x=\frac45$.`,
    r`**Étape 1 — Vérifier A et B.**
A est vraie : c'est le théorème du cours, $-\frac{1}{u}$ est une primitive de $\frac{u'}{u^2}$. B est vraie : $(-\frac{1}{u})'=\frac{u'}{u^2}$.

**Étape 2 — Vérifier C et réfuter D.**
C est vraie : avec $u=x^2+1$ et $u'=2x$, une primitive est $-\frac{1}{x^2+1}$, donc l'intégrale vaut $[-\frac{1}{x^2+1}]_1^2=-\frac15-(-\frac12)=\frac{3}{10}$. D est fausse : la primitive de $\frac{1}{x^2}$ est $-\frac{1}{x}$, car la dérivée de $\frac{1}{x}$ est $-\frac{1}{x^2}$.

**Étape 3 — Conclure.**
Les affirmations A, B et C sont vraies, D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « si $u$ ne s'annule pas sur $I$, une primitive de $\frac{u'}{u^2}$ sur $I$ est $-\frac{1}{u}$ », la proposition B : « sur un intervalle où $u$ ne s'annule pas, $(-\frac{1}{u})'=\frac{u'}{u^2}$ » et la proposition C : « $\int_1^2\frac{2x}{(x^2+1)^2}\,\mathrm{d}x=\frac{3}{10}$ ».`,
    r`**Étape 1 — Identifier $u$ et $u'$.**
On pose $u(x)=x^2+1$, donc $u'(x)=2x$. Sur $\mathbb{R}$, $u>0$ et l'intégrande s'écrit $\frac{2x}{(x^2+1)^2}=\frac{u'}{u^2}$.

**Étape 2 — Reconnaître la primitive.**
Une primitive de $\frac{u'}{u^2}$ est $-\frac{1}{u}=-\frac{1}{x^2+1}$, ce qui correspond à la proposition D.

**Étape 3 — Conclure.**
La proposition A a pour dérivée $-\frac{2x}{(x^2+1)^2}$, la proposition B a pour dérivée $\frac{4x}{(x^2+1)^2}$ et la proposition C a pour dérivée $\frac{2x}{x^2+1}$. La bonne réponse est la proposition D.

> **Conclusion.** La bonne réponse est la proposition D : « $-\frac{1}{x^2+1}$ ».`,
    r`**Étape 1 — Identifier $u$ et $u'$.**
On pose $u(x)=x^3+1$, donc $u'(x)=3x^2$. Sur $[0;1]$, $u>0$ et l'intégrande s'écrit $\frac{3x^2}{(x^3+1)^2}=\frac{u'}{u^2}$.

**Étape 2 — Trouver une primitive.**
Une primitive de $\frac{u'}{u^2}$ est $-\frac{1}{u}=-\frac{1}{x^3+1}$.

**Étape 3 — Calculer l'intégrale.**
On obtient $\int_0^1\frac{3x^2}{(x^3+1)^2}\,\mathrm{d}x=\left[-\frac{1}{x^3+1}\right]_0^1=-\frac12-(-1)=\frac12=0{,}5$.

> **Conclusion.** La valeur cherchée est $\boxed{0{,}5}$.`,
    r`**Étape 1 — Faire apparaître $u'$.**
On pose $u(x)=x^2+1$, donc $u'(x)=2x$. Sur $\mathbb{R}$, $u>0$ et $\frac{x}{(x^2+1)^2}=\frac12\times\frac{2x}{(x^2+1)^2}=\frac12\frac{u'}{u^2}$.

**Étape 2 — Trouver une primitive.**
Une primitive de $\frac{u'}{u^2}$ est $-\frac{1}{u}$, donc une primitive de $\frac{x}{(x^2+1)^2}$ est $-\frac{1}{2u}=-\frac{1}{2(x^2+1)}$. Cela correspond à la proposition C.

**Étape 3 — Conclure.**
La proposition A oublie le facteur $\frac12$, la proposition B utilise un coefficient $2$ incorrect et la proposition D a le signe opposé. La bonne réponse est la proposition C.

> **Conclusion.** La bonne réponse est la proposition C : « $-\frac{1}{2(x^2+1)}$ ».`,
    r`**Étape 1 — Faire apparaître la forme composée.**
On pose $u(x)=x^2+1$, donc $u'(x)=2x$. Sur $[0;1]$, $u>0$ et $\frac{x}{(x^2+1)^2}=\frac12\frac{u'}{u^2}$.

**Étape 2 — Trouver une primitive.**
Une primitive de $\frac{u'}{u^2}$ est $-\frac{1}{u}$, donc une primitive de l'intégrande est $-\frac{1}{2(x^2+1)}$.

**Étape 3 — Calculer l'intégrale.**
On obtient $\int_0^1\frac{x}{(x^2+1)^2}\,\mathrm{d}x=\left[-\frac{1}{2(x^2+1)}\right]_0^1=-\frac14-(-\frac12)=\frac14$. L'égalité est vraie et la réponse est positive.

> **Conclusion.** La réponse est « oui » : on a bien $\int_0^1\frac{x}{(x^2+1)^2}\,\mathrm{d}x=\frac14$.`,
    r`**Étape 1 — Vérifier A et B.**
A est vraie : avec $u=x^2+1$ et $u'=2x$, $\frac{x}{(x^2+1)^2}=\frac12\frac{u'}{u^2}$, de primitive $-\frac{1}{2u}=-\frac{1}{2(x^2+1)}$. B est vraie : avec $u=x^3+1$ et $u'=3x^2$, une primitive est $-\frac{1}{x^3+1}$, donc l'intégrale vaut $-\frac12-(-1)=\frac12$.

**Étape 2 — Vérifier C et réfuter D.**
C est vraie : avec $u=4x+1$ et $u'=4$, une primitive est $-\frac{1}{4x+1}$, donc l'intégrale vaut $-\frac15-(-1)=\frac45$. D est fausse : la primitive est $-\frac{1}{x^2+x+1}$ et non $+\frac{1}{x^2+x+1}$.

**Étape 3 — Conclure.**
Les affirmations A, B et C sont vraies, D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « sur $\mathbb{R}$, une primitive de $\frac{x}{(x^2+1)^2}$ est $-\frac{1}{2(x^2+1)}$ », la proposition B : « $\int_0^1\frac{3x^2}{(x^3+1)^2}\,\mathrm{d}x=\frac12$ » et la proposition C : « $\int_0^1\frac{4}{(4x+1)^2}\,\mathrm{d}x=\frac45$ ».`,
    r`**Étape 1 — Identifier $u$ et $u'$.**
On pose $u(x)=x^2+4$, donc $u'(x)=2x$. Sur $[0;2]$, $u>0$ et l'intégrande s'écrit $\frac{2x}{(x^2+4)^2}=\frac{u'}{u^2}$.

**Étape 2 — Trouver une primitive.**
Une primitive de $\frac{u'}{u^2}$ est $-\frac{1}{u}=-\frac{1}{x^2+4}$.

**Étape 3 — Calculer l'intégrale.**
On obtient $\int_0^2\frac{2x}{(x^2+4)^2}\,\mathrm{d}x=\left[-\frac{1}{x^2+4}\right]_0^2=-\frac18-(-\frac14)=\frac18=0{,}125$.

> **Conclusion.** La valeur cherchée est $\boxed{0{,}125}$.`,
    r`**Étape 1 — Faire apparaître $u'$.**
On pose $u(x)=x^2+1$, donc $u'(x)=2x$. Sur $[1;2]$, $u>0$ et $\frac{x}{(x^2+1)^2}=\frac12\frac{u'}{u^2}$, de primitive $-\frac{1}{2u}$.

**Étape 2 — Calculer l'intégrale.**
On obtient $\int_1^2\frac{x}{(x^2+1)^2}\,\mathrm{d}x=\left[-\frac{1}{2(x^2+1)}\right]_1^2=-\frac{1}{2\times5}-(-\frac{1}{2\times2})$.

**Étape 3 — Simplifier.**
Ainsi l'intégrale vaut $-\frac{1}{10}+\frac14=\frac{-2+5}{20}=\frac{3}{20}=0{,}15$.

> **Conclusion.** La valeur cherchée est $\boxed{0{,}15}$.`,
    r`**Étape 1 — Identifier $u$ et $u'$.**
On pose $u(x)=x^2+x+1$. Son discriminant vaut $1-4=-3<0$ et son coefficient dominant est positif, donc $u>0$ sur $\mathbb{R}$. De plus $u'(x)=2x+1$, donc l'intégrande est $\frac{u'}{u^2}$.

**Étape 2 — Reconnaître la primitive.**
Une primitive de $\frac{u'}{u^2}$ est $-\frac{1}{u}=-\frac{1}{x^2+x+1}$, ce qui correspond à la proposition B.

**Étape 3 — Conclure.**
La proposition A a le signe opposé, la proposition C a pour dérivée $\frac{2(2x+1)}{(x^2+x+1)^2}$ et la proposition D est une primitive de $\frac{u'}{u}$. La bonne réponse est la proposition B.

> **Conclusion.** La bonne réponse est la proposition B : « $-\frac{1}{x^2+x+1}$ ».`,
    r`**Étape 1 — Faire apparaître la forme composée.**
On pose $u(x)=x^2+4$, donc $u'(x)=2x$. Sur $[0;2]$, $u>0$ et $\frac{x}{(x^2+4)^2}=\frac12\frac{u'}{u^2}$, de primitive $-\frac{1}{2u}$.

**Étape 2 — Calculer l'intégrale.**
On obtient $\int_0^2\frac{x}{(x^2+4)^2}\,\mathrm{d}x=\left[-\frac{1}{2(x^2+4)}\right]_0^2=-\frac{1}{2\times8}-(-\frac{1}{2\times4})$.

**Étape 3 — Simplifier.**
Ainsi l'intégrale vaut $-\frac{1}{16}+\frac18=\frac{1}{16}$. L'égalité est vraie et la réponse est positive.

> **Conclusion.** La réponse est « oui » : on a bien $\int_0^2\frac{x}{(x^2+4)^2}\,\mathrm{d}x=\frac{1}{16}$.`,
    r`**Étape 1 — Vérifier A et B.**
A est vraie : $(-\frac{1}{u})'=\frac{u'}{u^2}$ sur tout intervalle où $u$ ne s'annule pas. B est vraie : avec $u=x^2+1$ et $u'=2x$, $\frac{x}{(x^2+1)^2}=\frac12\frac{u'}{u^2}$, de primitive $-\frac{1}{2(x^2+1)}$, donc l'intégrale vaut $-\frac14-(-\frac12)=\frac14$.

**Étape 2 — Vérifier C et réfuter D.**
C est vraie : avec $u=x^4+1$ et $u'=4x^3$, une primitive est $-\frac{1}{x^4+1}$, donc l'intégrale vaut $-\frac12-(-1)=\frac12$. D est fausse : la primitive de $\frac{u'}{u^2}$ est $-\frac{1}{u}$ et non $\frac{1}{u}$.

**Étape 3 — Conclure.**
Les affirmations A, B et C sont vraies, D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « sur un intervalle où $u$ ne s'annule pas, $(-\frac{1}{u})'=\frac{u'}{u^2}$ », la proposition B : « $\int_0^1\frac{x}{(x^2+1)^2}\,\mathrm{d}x=\frac14$ » et la proposition C : « $\int_0^1\frac{4x^3}{(x^4+1)^2}\,\mathrm{d}x=\frac12$ ».`,
    r`**Étape 1 — Exprimer l'intégrale en fonction de $a$.**
On pose $u(x)=x^2+1$, donc $u'(x)=2x$. L'intégrande est $\frac{u'}{u^2}$, de primitive $-\frac{1}{u}=-\frac{1}{x^2+1}$.

**Étape 2 — Calculer l'intégrale.**
On obtient $\int_0^a\frac{2x}{(x^2+1)^2}\,\mathrm{d}x=\left[-\frac{1}{x^2+1}\right]_0^a=1-\frac{1}{a^2+1}$.

**Étape 3 — Résoudre l'équation.**
La condition donne $1-\frac{1}{a^2+1}=\frac45$, donc $\frac{1}{a^2+1}=\frac15$, d'où $a^2+1=5$ et $a^2=4$. Comme $a>0$, on obtient $a=2$.

> **Conclusion.** La valeur cherchée est $\boxed{2}$.`,
  ],
  "tle-integration-p5-s5": [
    r`**Étape 1 — Calculer la dérivée du produit.**
On a $F'(x)=x$ et $G'(x)=x^3$. La règle du produit donne $(FG)'(x)=F'(x)G(x)+F(x)G'(x)=x\times\frac{x^4}{4}+\frac{x^2}{2}\times x^3$.

**Étape 2 — Simplifier.**
On obtient $(FG)'(x)=\frac{x^5}{4}+\frac{x^5}{2}=\frac{3}{4}x^5$. On peut vérifier directement que $F(x)G(x)=\frac{x^6}{8}$, de dérivée $\frac{6x^5}{8}=\frac34x^5$.

**Étape 3 — Évaluer en $1$.**
Ainsi $(FG)'(1)=\frac34\times1^5=\frac34=0{,}75$. La valeur cherchée est $0{,}75$.

> **Conclusion.** La valeur cherchée est $\boxed{0{,}75}$.`,
    r`**Étape 1 — Appliquer la règle du produit.**
Comme $F$ est une primitive de $f$, on a $F'=f$. De même $G'=g$. La dérivée du produit est $(FG)'=F'G+FG'$.

**Étape 2 — Remplacer les dérivées.**
On obtient donc $(FG)'=fG+Fg$. Cette expression n'est pas le produit $fg$ des dérivées, ni la somme $f+g$.

**Étape 3 — Conclure.**
La bonne réponse est la proposition C.

> **Conclusion.** La bonne réponse est la proposition C : « $fG+Fg$ ».`,
    r`**Étape 1 — Construire un contre-exemple.**
Prenons $F(x)=\frac{x^2}{2}$ et $G(x)=\frac{x^3}{3}$. Alors $F'(x)=x$ et $G'(x)=x^2$, donc $F'G'=x^3$. Or $F(x)G(x)=\frac{x^5}{6}$, dont la dérivée est $\frac56x^4$.

**Étape 2 — Comparer les deux résultats.**
La règle correcte est $(FG)'=F'G+FG'$, qui vaut ici $\frac56x^4$, et non $F'G'=x^3$. Les deux expressions sont différentes sur $\mathbb{R}^*$.

**Étape 3 — Conclure.**
L'égalité proposée est fausse en général, la réponse est négative.

> **Conclusion.** La réponse est « non » : on n'a pas $(FG)'=F'G'$ pour toutes fonctions dérivables $F$ et $G$.`,
    r`**Étape 1 — Calculer la dérivée du produit.**
Ici $F(x)=\frac{x^2}{2}$ et $G(x)=\frac{x^2}{2}$, donc $F'(x)=x$ et $G'(x)=x$. La règle du produit donne $(FG)'(x)=F'(x)G(x)+F(x)G'(x)=x\times\frac{x^2}{2}+\frac{x^2}{2}\times x$.

**Étape 2 — Simplifier.**
On obtient $(FG)'(x)=\frac{x^3}{2}+\frac{x^3}{2}=x^3$. On peut aussi écrire $F(x)G(x)=\frac{x^4}{4}$, de dérivée $x^3$.

**Étape 3 — Évaluer en $1$.**
Ainsi $(FG)'(1)=1^3=1$. La valeur cherchée est $1$.

> **Conclusion.** La valeur cherchée est $\boxed{1}$.`,
    r`**Étape 1 — Développer le produit.**
On a $F(x)G(x)=\frac{x^2}{2}\times\frac{x^3}{3}=\frac{x^5}{6}$. C'est le produit des primitives $F$ de $x$ et $G$ de $x^2$.

**Étape 2 — Dériver le produit.**
La dérivée de $\frac{x^5}{6}$ est $\frac{5x^4}{6}=\frac56x^4$. On retrouve aussi ce résultat avec $(FG)'=F'G+FG'=x\times\frac{x^3}{3}+\frac{x^2}{2}\times x^2$.

**Étape 3 — Conclure.**
Cette dérivée correspond à la proposition A. La valeur $x^3$ serait celle attendue si le produit des primitives était une primitive du produit, ce qui est faux.

> **Conclusion.** La bonne réponse est la proposition A : « $\frac56 x^4$ ».`,
    r`**Étape 1 — Appliquer la règle du produit.**
Comme $F'=f$ et $G'=g$, la dérivée de $FG$ est $(FG)'=F'G+FG'=fG+Fg$.

**Étape 2 — Évaluer en $0$.**
En remplaçant par les valeurs données, on obtient $(FG)'(0)=f(0)G(0)+F(0)g(0)=3\times2+1\times5=6+5=11$.

**Étape 3 — Conclure.**
La valeur cherchée est $11$. On remarque que le produit des dérivées $f(0)g(0)=15$ serait une réponse incorrecte.

> **Conclusion.** La valeur cherchée est $\boxed{11}$.`,
    r`**Étape 1 — Calculer le produit.**
On a $F(x)=\frac{x^2}{2}$ et $G(x)=\frac{x^3}{3}$, donc $F(x)G(x)=\frac{x^5}{6}$.

**Étape 2 — Dériver.**
La dérivée de $H(x)=\frac{x^5}{6}$ est $H'(x)=\frac56x^4$. C'est le résultat de la règle $(FG)'=F'G+FG'$.

**Étape 3 — Conclure.**
Cette dérivée vaut $\frac56x^4$ et non $x^3$, donc $FG$ n'est pas une primitive de $x^3$. La proposition A est vraie ; $FG$ est dérivable sur $\mathbb{R}$ et $x^3$ a bien une primitive, $x^4/4$.

> **Conclusion.** La bonne réponse est la proposition A : « parce que sa dérivée vaut $\frac56 x^4$ et non $x^3$ ».`,
    r`**Étape 1 — Simplifier le produit.**
On a $\frac{x^2}{2}\times\frac{x^3}{3}=\frac{x^5}{6}$. C'est le produit de primitives de $x$ et de $x^2$.

**Étape 2 — Dériver.**
La dérivée de $\frac{x^5}{6}$ est $\frac{5x^4}{6}=\frac56x^4$. On peut aussi utiliser $(FG)'=F'G+FG'$.

**Étape 3 — Conclure.**
Comme $\frac56x^4\ne x^3$, l'égalité proposée est fausse en général. La réponse est négative.

> **Conclusion.** La réponse est « non » : on a $(\frac{x^2}{2}\times\frac{x^3}{3})'=\frac56x^4$ et non $x^3$.`,
    r`**Étape 1 — Vérifier A, B et C.**
A est vraie : si $F'=f$ et $G'=g$, la règle du produit donne $(FG)'=fG+Fg$. B est vraie : le produit $\frac{x^2}{2}\times\frac{x^3}{3}=\frac{x^5}{6}$ a pour dérivée $\frac56x^4$. C est vraie : cette dérivée $\frac56x^4$ est différente de $x^3$.

**Étape 2 — Réfuter D.**
D est fausse : le contre-exemple précédent montre que le produit des primitives de $x$ et de $x^2$ n'est pas une primitive de $x^3$, puisque sa dérivée vaut $\frac56x^4$.

**Étape 3 — Conclure.**
Les affirmations A, B et C sont vraies, D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « si $F$ est une primitive de $f$ et $G$ une primitive de $g$, alors $(FG)'=fG+Fg$ », la proposition B : « le produit des primitives $\frac{x^2}{2}$ de $x$ et $\frac{x^3}{3}$ de $x^2$ a pour dérivée $\frac56 x^4$ » et la proposition C : « le produit des primitives $\frac{x^2}{2}$ de $x$ et $\frac{x^3}{3}$ de $x^2$ n'est pas une primitive de $x^3$ ».`,
    r`**Étape 1 — Faire apparaître $u'$.**
On pose $u(x)=x^2+1$, donc $u'(x)=2x$. Alors $x(x^2+1)^2=\frac12\times2x\times u^2=\frac12u'u^2$.

**Étape 2 — Intégrer la forme composée.**
Une primitive de $u'u^2$ est $\frac{u^3}{3}$, donc une primitive de $\frac12u'u^2$ est $\frac12\times\frac{u^3}{3}=\frac{(x^2+1)^3}{6}$.

**Étape 3 — Conclure.**
Cette expression correspond à la proposition D. La proposition A est le produit de deux expressions et ne donne pas l'intégrande lorsqu'on la dérive ; les propositions B et C ont un coefficient ou un exposant incorrects.

> **Conclusion.** La bonne réponse est la proposition D : « $\frac{(x^2+1)^3}{6}$ ».`,
    r`**Étape 1 — Faire apparaître la forme $u'u^2$.**
On pose $u(x)=x^2+1$, donc $u'(x)=2x$. Sur $[0;1]$, $x(x^2+1)^2=\frac12\times2x\times u^2=\frac12u'u^2$.

**Étape 2 — Trouver une primitive.**
Une primitive de $u'u^2$ est $\frac{u^3}{3}$, donc une primitive de l'intégrande est $\frac12\times\frac{u^3}{3}=\frac{(x^2+1)^3}{6}$.

**Étape 3 — Calculer l'intégrale.**
On obtient $\int_0^1x(x^2+1)^2\,\mathrm{d}x=\left[\frac{(x^2+1)^3}{6}\right]_0^1=\frac{2^3}{6}-\frac{1^3}{6}=\frac76$. En comparant à $\frac{a}{6}$, on trouve $a=7$.

> **Conclusion.** La valeur cherchée est $\boxed{7}$.`,
    r`**Étape 1 — Utiliser la valeur absolue.**
Sur $]-\infty;0[$, on a $x<0$, donc $|x|=-x>0$. Une primitive de $\frac1x$ est $\ln|x|=\ln(-x)$.

**Étape 2 — Vérifier par dérivation.**
La fonction $x\mapsto\ln(-x)$ est bien définie et dérivable sur $]-\infty;0[$, et sa dérivée vaut $\frac{-1}{-x}=\frac1x$. C'est donc une primitive de $\frac1x$.

**Étape 3 — Conclure.**
Cette primitive correspond à la proposition B. La fonction $\ln x$ n'est pas définie sur $]-\infty;0[$, et les propositions C et D ont pour dérivées $-\frac1x$ et $\frac1x$ précédé d'un signe incorrect.

> **Conclusion.** La bonne réponse est la proposition B : « $\ln(-x)$ ».`,
    r`**Étape 1 — Trouver une primitive sur $[-2;-1]$.**
Sur $[-2;-1]$, on a $x<0$, donc une primitive de $\frac1x$ est $\ln|x|=\ln(-x)$.

**Étape 2 — Calculer l'intégrale.**
On obtient $\int_{-2}^{-1}\frac{1}{x}\,\mathrm{d}x=\left[\ln|x|\right]_{-2}^{-1}=\ln|-1|-\ln|-2|=\ln1-\ln2=-\ln2$.

**Étape 3 — Conclure.**
Or $-\ln2=\ln\frac12$. L'égalité proposée est donc vraie et la réponse est positive.

> **Conclusion.** La réponse est « oui » : on a bien $\int_{-2}^{-1}\frac{1}{x}\,\mathrm{d}x=\ln\frac12$.`,
    r`**Étape 1 — Vérifier A, B et C.**
A est vraie : sur $]-\infty;0[$, $|x|=-x$ et la dérivée de $\ln(-x)$ est $\frac1x$. B est vraie : $\ln x$ n'est défini que pour $x>0$. C est vraie : avec $u=x^2+1$ et $u'=2x$, on a $x(x^2+1)^2=\frac12u'u^2$.

**Étape 2 — Réfuter D.**
D est fausse : la primitive correcte est $\frac12\times\frac{u^3}{3}=\frac{(x^2+1)^3}{6}$, et non le produit $\frac{x^2}{2}\times\frac{(x^2+1)^3}{3}$. Le produit de primitives ne donne pas une primitive du produit.

**Étape 3 — Conclure.**
Les affirmations A, B et C sont vraies, D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « sur $]-\infty;0[$, une primitive de $\frac{1}{x}$ est $\ln(-x)$ », la proposition B : « sur $]-\infty;0[$, $\ln x$ n'est pas défini » et la proposition C : « pour intégrer $x(x^2+1)^2$, on fait apparaître $u'$ : $x(x^2+1)^2=\frac12u'u^2$ avec $u=x^2+1$ ».`,
    r`**Étape 1 — Faire apparaître $u'u^3$.**
On pose $u(x)=x^2+1$, donc $u'(x)=2x$. Alors $x(x^2+1)^3=\frac12\times2x\times u^3=\frac12u'u^3$.

**Étape 2 — Déterminer la primitive nulle en $0$.**
Une primitive de $u'u^3$ est $\frac{u^4}{4}$, donc les primitives de $f$ sont $F(x)=\frac{(x^2+1)^4}{8}+C$. La condition $F(0)=0$ donne $\frac18+C=0$, donc $C=-\frac18$. Ainsi $F(x)=\frac{(x^2+1)^4-1}{8}$.

**Étape 3 — Calculer $F(1)$.**
On obtient $F(1)=\frac{(1^2+1)^4-1}{8}=\frac{16-1}{8}=\frac{15}{8}=1{,}875$.

> **Conclusion.** La valeur cherchée est $\boxed{1{,}875}$.`,
    r`**Étape 1 — Appliquer la règle du produit.**
Comme $F'=f$ et $G'=g$, on a $(FG)'=F'G+FG'=fG+Fg$.

**Étape 2 — Évaluer en $1$.**
En utilisant les valeurs données, on obtient $(FG)'(1)=f(1)G(1)+F(1)g(1)=4\times(-1)+2\times3=-4+6=2$.

**Étape 3 — Conclure.**
La valeur cherchée est $2$. Le produit des dérivées $f(1)g(1)=12$ serait une réponse incorrecte, car la dérivée d'un produit n'est pas le produit des dérivées.

> **Conclusion.** La valeur cherchée est $\boxed{2}$.`,
    r`**Étape 1 — Vérifier la proposition D.**
Si $u<0$ sur $I$, alors $-u>0$ et $\ln(-u)$ est définie et dérivable sur $I$. Sa dérivée vaut $\frac{-u'}{-u}=\frac{u'}{u}$. Donc $\ln(-u)$ est une primitive de $\frac{u'}{u}$.

**Étape 2 — Réfuter A, B et C.**
A est fausse : si $u<0$, $\ln u$ n'est pas défini. B est fausse : la dérivée de $u^{n+1}$ est $(n+1)u'u^n$, il manque la division par $n+1$. C est fausse : la primitive de $\frac{u'}{u^2}$ est $-\frac1u$.

**Étape 3 — Conclure.**
La bonne réponse est la proposition D.

> **Conclusion.** La bonne réponse est la proposition D : « si $u<0$ sur $I$, une primitive de $\frac{u'}{u}$ est $\ln(-u)$ ».`,
    r`**Étape 1 — Identifier la forme $\frac{u'}{u}$.**
On pose $u(x)=x^2+1$. Sur $[-1;0]$, $u>0$ et $u'(x)=2x$. L'intégrande $\frac{2x}{x^2+1}$ s'écrit exactement $\frac{u'}{u}$.

**Étape 2 — Calculer l'intégrale.**
Une primitive de $\frac{u'}{u}$ est $\ln u=\ln(x^2+1)$. On obtient $\int_{-1}^0\frac{2x}{x^2+1}\,\mathrm{d}x=\left[\ln(x^2+1)\right]_{-1}^0=\ln1-\ln2=-\ln2$.

**Étape 3 — Conclure.**
Or $-\ln2=\ln\frac12$. L'égalité proposée est vraie et la réponse est positive.

> **Conclusion.** La réponse est « oui » : on a bien $\int_{-1}^0\frac{2x}{x^2+1}\,\mathrm{d}x=\ln\frac12$.`,
    r`**Étape 1 — Vérifier A, B et C.**
A est vraie : si $F'=f$ et $G'=g$, la règle du produit donne $(FG)'=fG+Fg$. B est vraie : le produit $\frac{x^2}{2}\times\frac{x^3}{3}=\frac{x^5}{6}$ a pour dérivée $\frac56x^4$, différente de $x^3$. C est vraie : sur $]-\infty;0[$, la primitive de $\frac1x$ est $\ln|x|=\ln(-x)$.

**Étape 2 — Réfuter D.**
D est fausse : la dérivée de $u^{n+1}$ vaut $(n+1)u'u^n$. La primitive de $u'u^n$ est $\frac{u^{n+1}}{n+1}$, et non $u^{n+1}$.

**Étape 3 — Conclure.**
Les affirmations A, B et C sont vraies, D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « si $F$ est une primitive de $f$ et $G$ une primitive de $g$, alors $(FG)'=fG+Fg$ », la proposition B : « le produit d'une primitive de $x$ et d'une primitive de $x^2$ n'est pas une primitive de $x^3$ » et la proposition C : « sur $]-\infty;0[$, une primitive de $\frac{1}{x}$ est $\ln(-x)$ ».`,
    r`**Étape 1 — Trouver les primitives de $f$.**
On pose $u(x)=x^2+1$, donc $u'(x)=2x$. Alors $x(x^2+1)^2=\frac12u'u^2$, de primitive $\frac12\times\frac{u^3}{3}=\frac{(x^2+1)^3}{6}$. Les primitives de $f$ sont donc $F(x)=\frac{(x^2+1)^3}{6}+C$.

**Étape 2 — Déterminer la constante.**
La condition $F(0)=0$ donne $\frac{1^3}{6}+C=0$, donc $C=-\frac16$. Ainsi $F(x)=\frac{(x^2+1)^3-1}{6}$.

**Étape 3 — Calculer $F(\sqrt3)$.**
On a $(\sqrt3)^2+1=4$, donc $F(\sqrt3)=\frac{4^3-1}{6}=\frac{64-1}{6}=\frac{63}{6}=\frac{21}{2}=10{,}5$.

> **Conclusion.** La valeur cherchée est $\boxed{10{,}5}$.`,
  ],
  "tle-integration-p11-s0": [
    r`**Étape 1 — Utiliser la primitive de $x^n$.**
Pour tout entier naturel $n$, une primitive de $x\mapsto x^n$ sur $\mathbb{R}$ est $x\mapsto\frac{x^{n+1}}{n+1}$. Avec $n=3$, on obtient la famille $x\mapsto\frac{x^4}{4}+C$.

**Étape 2 — Vérifier en dérivant.**
En dérivant $\frac{x^4}{4}$ : $\left(\frac{x^4}{4}\right)'=\frac{4x^3}{4}=x^3$. La fonction $x\mapsto\frac{x^4}{4}$ est donc bien une primitive de $x\mapsto x^3$.

**Étape 3 — Éliminer les distracteurs.**
$3x^2$ est la dérivée de $x^3$, pas une primitive. La dérivée de $\frac{x^4}{3}$ vaut $\frac{4x^3}{3}$, et celle de $4x^4$ vaut $16x^3$. Seule la proposition B convient.

> **Conclusion.** La bonne réponse est la proposition B : « $\frac{x^4}{4}$ ».`,
    r`**Étape 1 — Déterminer la primitive générale.**
La fonction $f(x)=2x$ a pour primitives sur $\mathbb{R}$ les fonctions $F(x)=x^2+C$, où $C$ est une constante réelle. En effet, $(x^2+C)'=2x$.

**Étape 2 — Utiliser la condition $F(0)=0$.**
On calcule $F(0)=0^2+C=C$. La condition $F(0)=0$ impose donc $C=0$, et la primitive cherchée est $F(x)=x^2$.

**Étape 3 — Évaluer en $2$.**
On remplace $x$ par $2$ : $F(2)=2^2=4$. La primitive cherchée vérifie bien $F'(x)=2x$ et $F(0)=0$.

> **Conclusion.** $F(2)=\boxed{4}$.`,
    r`**Étape 1 — Dériver la fonction proposée.**
La fonction exponentielle est sa propre dérivée : pour tout réel $x$, $\left(\mathrm{e}^x\right)'=\mathrm{e}^x$.

**Étape 2 — Interpréter.**
Une fonction $F$ est une primitive de $f$ sur $\mathbb{R}$ lorsque $F'=f$ sur $\mathbb{R}$. Ici, en posant $F(x)=\mathrm{e}^x$ et $f(x)=\mathrm{e}^x$, on a bien $F'=f$ sur $\mathbb{R}$.

**Étape 3 — Conclure.**
La fonction $x\mapsto\mathrm{e}^x$ est donc une primitive d'elle-même sur $\mathbb{R}$ : la réponse est « oui ». Toutes ses primitives sont $x\mapsto\mathrm{e}^x+C$.

> **Conclusion.** La fonction $x\mapsto\mathrm{e}^x$ est une primitive d'elle-même sur $\mathbb{R}$ : la réponse est « oui ».`,
    r`**Étape 1 — Justifier A et B.**
A : $(\sin x)'=\cos x$ pour tout réel $x$, donc $\sin$ est une primitive de $\cos$ : A est vraie. B : $(-\cos x)'=-(-\sin x)=\sin x$, donc $-\cos$ est une primitive de $\sin$ : B est vraie.

**Étape 2 — Justifier C.**
Sur $]0\,;\,+\infty[$, $(\ln x)'=\frac1x$, donc $\ln$ est une primitive de $x\mapsto\frac1x$ : C est vraie.

**Étape 3 — Réfuter D.**
Sur $]0\,;\,+\infty[$, $(\sqrt x)'=\frac{1}{2\sqrt x}$, et non $\frac{1}{\sqrt x}$. La primitive de $x\mapsto\frac{1}{\sqrt x}$ est $x\mapsto 2\sqrt x+C$. D est fausse.

> **Conclusion.** Les bonnes réponses sont les propositions A : « $x\mapsto \sin x$ est une primitive de $x\mapsto \cos x$ sur $\mathbb{R}$. », B : « $x\mapsto -\cos x$ est une primitive de $x\mapsto \sin x$ sur $\mathbb{R}$. » et C : « $x\mapsto \ln x$ est une primitive de $x\mapsto \frac{1}{x}$ sur $]0\,;\,+\infty[$. ».`,
    r`**Étape 1 — Déterminer la primitive générale.**
La fonction $f(x)=3$ est constante : ses primitives sur $\mathbb{R}$ sont les fonctions $F(x)=3x+C$, car la dérivée de $3x+C$ est $3$.

**Étape 2 — Utiliser la condition $F(1)=5$.**
On a $F(1)=3\times1+C=3+C$. La condition $3+C=5$ donne $C=2$. Ainsi $F(x)=3x+2$.

**Étape 3 — Évaluer en $4$.**
$F(4)=3\times4+2=12+2=14$. On vérifie que $F'(x)=3$ et que $F(1)=3+2=5$.

> **Conclusion.** $F(4)=\boxed{14}$.`,
    r`**Étape 1 — Déterminer la primitive générale.**
Pour $n=2$, une primitive de $x\mapsto x^2$ sur $\mathbb{R}$ est $x\mapsto\frac{x^3}{3}$. Les primitives de $f$ sont donc $F(x)=\frac{x^3}{3}+C$.

**Étape 2 — Utiliser la condition $F(0)=0$.**
On a $F(0)=\frac{0^3}{3}+C=C$. La condition $F(0)=0$ impose $C=0$, d'où $F(x)=\frac{x^3}{3}$.

**Étape 3 — Évaluer en $3$.**
$F(3)=\frac{3^3}{3}=\frac{27}{3}=9$. On contrôle : $F'(x)=\frac{3x^2}{3}=x^2$, et $F(0)=0$.

> **Conclusion.** $F(3)=\boxed{9}$.`,
    r`**Étape 1 — Utiliser la primitive de $\frac{1}{x^2}$.**
Sur $]0\,;\,+\infty[$, la fonction $x\mapsto-\frac1x$ a pour dérivée $\frac{1}{x^2}$. Ses primitives sont donc $x\mapsto-\frac{1}{x}+C$.

**Étape 2 — Vérifier le calcul.**
En dérivant $-\frac1x=-x^{-1}$ : $\left(-x^{-1}\right)'=x^{-2}=\frac{1}{x^2}$. La proposition A est correcte.

**Étape 3 — Éliminer les distracteurs.**
B a le mauvais signe : la dérivée de $\frac1x$ est $-\frac{1}{x^2}$. C est la primitive de $\frac1x$. D est la dérivée de $\frac{1}{x^2}$, pas une primitive.

> **Conclusion.** La bonne réponse est la proposition A : « $-\frac{1}{x}$ ».`,
    r`**Étape 1 — Dériver la fonction proposée.**
On a $\left(-\cos x\right)'=-(-\sin x)=\sin x$ pour tout réel $x$.

**Étape 2 — Comparer à la fonction de départ.**
La dérivée de $-\cos x$ est $\sin x$, et non $\cos x$. La fonction $x\mapsto-\cos x$ n'est donc pas une primitive de $x\mapsto\cos x$ ; c'est la primitive de $x\mapsto\sin x$.

**Étape 3 — Conclure.**
Une primitive de $\cos$ sur $\mathbb{R}$ est $\sin x+C$. La réponse est « non ».

> **Conclusion.** La fonction $x\mapsto-\cos x$ n'est pas une primitive de $x\mapsto\cos x$ : la réponse est « non ».`,
    r`**Étape 1 — Justifier A.**
Sur $]0\,;\,+\infty[$, $\left(2\sqrt x\right)'=2\times\frac{1}{2\sqrt x}=\frac{1}{\sqrt x}$. Donc $2\sqrt x$ est une primitive de $\frac{1}{\sqrt x}$ : A est vraie.

**Étape 2 — Réfuter B et justifier C.**
B : $\left(-\sin x\right)'=-\cos x\ne\cos x$ : B est fausse (la primitive de $\cos$ est $\sin x+C$). C : $\left(\mathrm{e}^x\right)'=\mathrm{e}^x$ : C est vraie.

**Étape 3 — Justifier D.**
$\left(\frac{x^3}{3}\right)'=\frac{3x^2}{3}=x^2$ : D est vraie.

> **Conclusion.** Les bonnes réponses sont les propositions A : « Une primitive de $x\mapsto \frac{1}{\sqrt x}$ sur $]0\,;\,+\infty[$ est $x\mapsto 2\sqrt x$. », C : « Une primitive de $x\mapsto \mathrm{e}^x$ sur $\mathbb{R}$ est $x\mapsto \mathrm{e}^x$. » et D : « Une primitive de $x\mapsto x^2$ sur $\mathbb{R}$ est $x\mapsto \frac{x^3}{3}$. ».`,
    r`**Étape 1 — Déterminer la primitive générale.**
Sur $]0\,;\,+\infty[$, une primitive de $x\mapsto\frac1x$ est $\ln x$. Les primitives de $f$ sont donc $F(x)=\ln x+C$.

**Étape 2 — Utiliser la condition $F(1)=2$.**
On a $F(1)=\ln1+C=0+C=C$. La condition $F(1)=2$ donne donc $C=2$, et $F(x)=\ln x+2$.

**Étape 3 — Évaluer en $\mathrm{e}$.**
$F(\mathrm{e})=\ln\mathrm{e}+2=1+2=3$. On vérifie : $F'(x)=\frac1x$ et $F(1)=0+2=2$.

> **Conclusion.** $F(\mathrm{e})=\boxed{3}$.`,
    r`**Étape 1 — Déterminer la primitive générale.**
Sur $]0\,;\,+\infty[$, la primitive usuelle de $x\mapsto\frac{1}{\sqrt x}$ est $x\mapsto 2\sqrt x$. Les primitives sont donc $F(x)=2\sqrt x+C$.

**Étape 2 — Utiliser la condition $F(1)=0$.**
On a $F(1)=2\sqrt1+C=2+C$. La condition $2+C=0$ donne $C=-2$. Ainsi $F(x)=2\sqrt x-2$.

**Étape 3 — Vérifier et éliminer.**
$F'(x)=2\times\frac{1}{2\sqrt x}=\frac{1}{\sqrt x}$ : la fonction convient. A et B ont une mauvaise constante, D n'est pas de la bonne forme. Seule C convient.

> **Conclusion.** La bonne réponse est la proposition C : « $2\sqrt x-2$ ».`,
    r`**Étape 1 — Déterminer la primitive générale.**
Une primitive de $x^2$ est $\frac{x^3}{3}$ et une primitive de $x$ est $\frac{x^2}{2}$. Les primitives de $f(x)=x^2+x$ sont donc $F(x)=\frac{x^3}{3}+\frac{x^2}{2}+C$.

**Étape 2 — Utiliser la condition $F(0)=0$.**
On a $F(0)=0+0+C=C$, donc $C=0$ et $F(x)=\frac{x^3}{3}+\frac{x^2}{2}$.

**Étape 3 — Évaluer en $3$.**
$F(3)=\frac{27}{3}+\frac{9}{2}=9+4{,}5=13{,}5$. On vérifie en dérivant : $F'(x)=x^2+x$.

> **Conclusion.** $F(3)=\boxed{13.5}$.`,
    r`**Étape 1 — Déterminer la primitive générale.**
Sur $]0\,;\,+\infty[$, les primitives de $f(x)=\frac{1}{x^2}$ sont $F(x)=-\frac{1}{x}+C$, car $\left(-\frac1x\right)'=\frac{1}{x^2}$.

**Étape 2 — Utiliser la condition $F(1)=3$.**
On a $F(1)=-\frac11+C=-1+C$. La condition $-1+C=3$ donne $C=4$. Ainsi $F(x)=-\frac{1}{x}+4$ : A est vraie, C est fausse.

**Étape 3 — Vérifier B et D.**
B : $F(2)=-\frac12+4=\frac72$ : B est vraie. D : $F$ est une primitive de $f$, donc $F'(x)=\frac{1}{x^2}$ par définition : D est vraie.

> **Conclusion.** Les bonnes réponses sont les propositions A : « $F(x)=-\frac{1}{x}+4$ pour tout $x>0$. », B : « $F(2)=\frac{7}{2}$. » et D : « $F'(x)=\frac{1}{x^2}$ pour tout $x>0$. ».`,
    r`**Étape 1 — Dériver la fonction proposée.**
Sur $]0\,;\,+\infty[$, on a $\left(\frac{1}{x}\right)'=-\frac{1}{x^2}$.

**Étape 2 — Comparer à la fonction de départ.**
La dérivée de $\frac1x$ est $-\frac{1}{x^2}$, qui n'est pas $\ln x$. La fonction $x\mapsto\frac1x$ n'est donc pas une primitive de $x\mapsto\ln x$. C'est l'inverse : $\ln x$ est une primitive de $\frac1x$.

**Étape 3 — Conclure.**
La réponse est « non ». Ne pas confondre une fonction et sa primitive : les rôles ne sont pas symétriques.

> **Conclusion.** La fonction $x\mapsto\frac{1}{x}$ n'est pas une primitive de $x\mapsto\ln x$ : la réponse est « non ».`,
    r`**Étape 1 — Déterminer la primitive générale.**
Une primitive de $3x^2$ est $x^3$, une primitive de $-4x$ est $-2x^2$, et une primitive de $1$ est $x$. Donc $F(x)=x^3-2x^2+x+C$.

**Étape 2 — Utiliser la condition $F(1)=0$.**
On a $F(1)=1-2+1+C=C$. La condition $F(1)=0$ donne $C=0$, donc $F(x)=x^3-2x^2+x$.

**Étape 3 — Évaluer en $2$.**
$F(2)=8-2\times4+2=8-8+2=2$. On vérifie : $F'(x)=3x^2-4x+1$.

> **Conclusion.** $F(2)=\boxed{2}$.`,
    r`**Étape 1 — Déterminer la primitive générale.**
Sur $]0\,;\,+\infty[$, les primitives de $x\mapsto\frac1x$ sont $F(x)=\ln x+C$.

**Étape 2 — Utiliser la condition $F(2)=0$.**
On a $F(2)=\ln2+C$. La condition $F(2)=0$ donne $C=-\ln2$, donc $F(x)=\ln x-\ln2$.

**Étape 3 — Évaluer en $\mathrm{e}^2$.**
$F(\mathrm{e}^2)=\ln(\mathrm{e}^2)-\ln2=2-\ln2$. On peut aussi écrire $F(x)=\ln\frac{x}{2}$, ce qui donne bien $\ln\frac{\mathrm{e}^2}{2}=2-\ln2$. Seule D convient.

> **Conclusion.** La bonne réponse est la proposition D : « $2-\ln 2$ ».`,
    r`**Étape 1 — Déterminer la primitive générale.**
Une primitive de $\sin x$ sur $\mathbb{R}$ est $-\cos x$. Les primitives de $f$ sont donc $F(x)=-\cos x+C$.

**Étape 2 — Utiliser la condition $F(0)=1$.**
On a $F(0)=-\cos0+C=-1+C$. La condition $-1+C=1$ donne $C=2$, donc $F(x)=-\cos x+2$.

**Étape 3 — Évaluer en $\pi$.**
$F(\pi)=-\cos\pi+2=-(-1)+2=1+2=3$. On vérifie que $F'(x)=\sin x$.

> **Conclusion.** $F(\pi)=\boxed{3}$.`,
    r`**Étape 1 — Déterminer la primitive générale.**
Une primitive de $\cos x$ sur $\mathbb{R}$ est $\sin x$. Les primitives de $f$ sont donc $F(x)=\sin x+C$.

**Étape 2 — Utiliser la condition $F(0)=\frac12$.**
On a $F(0)=\sin0+C=C$. La condition $F(0)=\frac12$ donne $C=\frac12$, donc $F(x)=\sin x+\frac12$ : A est vraie.

**Étape 3 — Vérifier B, C et D.**
B : $F(\pi)=\sin\pi+\frac12=0+\frac12=\frac12$ : B est vraie. C : $F'$ est la dérivée de $\sin x+\frac12$, donc $F'(x)=\cos x$, et non $-\sin x$ : C est fausse. D : $F(\frac{\pi}{2})=\sin\frac{\pi}{2}+\frac12=1+\frac12=\frac32$ : D est vraie.

> **Conclusion.** Les bonnes réponses sont les propositions A : « $F(x)=\sin x+\frac{1}{2}$ pour tout $x\in\mathbb{R}$. », B : « $F(\pi)=\frac{1}{2}$. » et D : « $F\left(\frac{\pi}{2}\right)=\frac{3}{2}$. ».`,
    r`**Étape 1 — Déterminer la primitive générale.**
Les primitives de $\mathrm{e}^x$ sur $\mathbb{R}$ sont $F(x)=\mathrm{e}^x+C$, puisque $\left(\mathrm{e}^x\right)'=\mathrm{e}^x$.

**Étape 2 — Utiliser la condition $F(0)=0$.**
On a $F(0)=\mathrm{e}^0+C=1+C$. La condition $1+C=0$ donne $C=-1$, donc $F(x)=\mathrm{e}^x-1$.

**Étape 3 — Calculer $F(\ln2)$.**
$F(\ln2)=\mathrm{e}^{\ln2}-1=2-1=1$. L'égalité est vérifiée : la réponse est « oui ».

> **Conclusion.** On a bien $F(\ln2)=1$ : la réponse est « oui ».`,
    r`**Étape 1 — Déterminer une primitive de chaque terme.**
Une primitive de $2x$ est $x^2$. Une primitive de $-\frac{1}{x^2}$ est $-\left(-\frac1x\right)=\frac1x$, car $\left(\frac1x\right)'=-\frac{1}{x^2}$.

**Étape 2 — Additionner.**
Les primitives de $f(x)=2x-\frac{1}{x^2}$ sur $]0\,;\,+\infty[$ sont donc $F(x)=x^2+\frac1x+C$.

**Étape 3 — Vérifier et éliminer.**
$F'(x)=2x-\frac{1}{x^2}=f(x)$. B a un signe faux sur le second terme, C est une confusion avec la dérivée de $f$, D ferait apparaître $\frac1x$ au lieu de $-\frac{1}{x^2}$. Seule A convient.

> **Conclusion.** La bonne réponse est la proposition A : « $x^2+\frac{1}{x}+C$ ».`,
  ],
  "tle-integration-p11-s1": [
    r`**Étape 1 — Dériver $\ln\lvert u\rvert$.**
Sur un intervalle $I$ où $u$ est dérivable et ne s'annule pas, la fonction $\ln\lvert u\rvert$ est bien définie et dérivable. Si $u>0$, sa dérivée est $\frac{u'}{u}$ ; si $u<0$, elle vaut aussi $\frac{u'}{u}$.

**Étape 2 — Identifier la primitive.**
On a donc $\left(\ln\lvert u\rvert\right)'=\frac{u'}{u}$ sur $I$ : la fonction $\ln\lvert u\rvert$ est une primitive de $\frac{u'}{u}$. Les primitives sont $\ln\lvert u\rvert+C$.

**Étape 3 — Éliminer les distracteurs.**
La dérivée de $u^2$ est $2uu'$ ; $\ln u$ n'est défini que là où $u>0$ ; la dérivée de $-\frac1u$ est $\frac{u'}{u^2}$. Seule la proposition B convient.

> **Conclusion.** La bonne réponse est la proposition B : « $\ln\lvert u\rvert$ ».`,
    r`**Étape 1 — Vérifier la forme composée.**
On a $F(x)=(x^2+1)^2$. Posons $u(x)=x^2+1$, qui est strictement positif sur $\mathbb{R}$ et dérivable, avec $u'(x)=2x$. Alors $F=u^2$ et $F'=2uu'=2(x^2+1)\times2x=4x(x^2+1)$.

**Étape 2 — Évaluer en $1$.**
$F(1)=(1^2+1)^2=(2)^2=4$.

**Étape 3 — Contrôle.**
La dérivée de $F$ est bien $f(x)=4x(x^2+1)$, donc $F$ est une primitive de $f$ sur $\mathbb{R}$. La valeur demandée est $4$.

> **Conclusion.** $F(1)=\boxed{4}$.`,
    r`**Étape 1 — Appliquer la formule de la composée.**
Si $u$ est dérivable, alors $\mathrm{e}^u$ est dérivable et $\left(\mathrm{e}^u\right)'=\mathrm{e}^u\times u'=u'\mathrm{e}^u$.

**Étape 2 — Identifier la forme $u'\mathrm{e}^u$.**
La dérivée de $\mathrm{e}^u$ est exactement $u'\mathrm{e}^u$. La fonction $\mathrm{e}^u$ est donc une primitive de $u'\mathrm{e}^u$, et les primitives sont $\mathrm{e}^u+C$.

**Étape 3 — Conclure.**
La réponse est « oui ». On retrouve la forme composée du formulaire : la dérivée de l'exponentielle d'une fonction fait apparaître la dérivée de cette fonction.

> **Conclusion.** La fonction $\mathrm{e}^u$ est une primitive de $u'\mathrm{e}^u$ : la réponse est « oui ».`,
    r`**Étape 1 — Justifier A.**
Pour $n\in\mathbb{N}$, $\left(\frac{u^{n+1}}{n+1}\right)'=\frac{(n+1)u^nu'}{n+1}=u'u^n$ : A est vraie.

**Étape 2 — Justifier B et D.**
B : sur un intervalle où $u$ ne s'annule pas, $\left(\ln\lvert u\rvert\right)'=\frac{u'}{u}$ : B est vraie. D : $\left(\mathrm{e}^u\right)'=u'\mathrm{e}^u$ : D est vraie.

**Étape 3 — Réfuter C.**
$\frac{1}{2\sqrt u}$ n'est pas une primitive de $\frac{u'}{\sqrt u}$ : c'est (à un facteur près) la dérivée de $\sqrt u$. La primitive de $\frac{u'}{\sqrt u}$ est $2\sqrt u+C$. C est fausse.

> **Conclusion.** Les bonnes réponses sont les propositions A : « Une primitive de $u'u^n$ est $\frac{u^{n+1}}{n+1}$ pour $n\in\mathbb{N}$. », B : « Une primitive de $\frac{u'}{u}$ est $\ln\lvert u\rvert$. » et D : « Une primitive de $u'\mathrm{e}^u$ est $\mathrm{e}^u$. ».`,
    r`**Étape 1 — Reconnaître la forme $\frac{u'}{\sqrt u}$.**
Posons $u(x)=x^2+1>0$. Alors $u'(x)=2x$, donc $f(x)=\frac{2x}{\sqrt{x^2+1}}=\frac{u'}{\sqrt u}$. Une primitive est $2\sqrt u=2\sqrt{x^2+1}$, ce qui correspond bien à $F$.

**Étape 2 — Évaluer en $0$.**
$F(0)=2\sqrt{0^2+1}=2\sqrt1=2$.

**Étape 3 — Contrôle par dérivation.**
$F'(x)=2\times\frac{2x}{2\sqrt{x^2+1}}=\frac{2x}{\sqrt{x^2+1}}=f(x)$. La fonction $F$ est donc bien une primitive de $f$.

> **Conclusion.** $F(0)=\boxed{2}$.`,
    r`**Étape 1 — Identifier $u$ et $n$.**
Posons $u(x)=x^2-1$, dérivable sur $\mathbb{R}$, avec $u'(x)=2x$. Alors $f(x)=2x(x^2-1)^2=u'u^2$, avec $n=2$.

**Étape 2 — Déterminer les primitives.**
Une primitive de $u'u^2$ est $\frac{u^3}{3}$. Les primitives de $f$ sont donc $F(x)=\frac{(x^2-1)^3}{3}+C$.

**Étape 3 — Utiliser $F(1)=0$ puis évaluer en $2$.**
$F(1)=\frac{(1-1)^3}{3}+C=C$, donc $C=0$. Alors $F(2)=\frac{(4-1)^3}{3}=\frac{27}{3}=9$.

> **Conclusion.** $F(2)=\boxed{9}$.`,
    r`**Étape 1 — Dériver $\mathrm{e}^u$.**
Pour $u$ dérivable, la dérivée de $\mathrm{e}^u$ est $\mathrm{e}^u\times u'=u'\mathrm{e}^u$.

**Étape 2 — Identifier la proposition correcte.**
La fonction $\mathrm{e}^u$ est donc une primitive de $u'\mathrm{e}^u$ : la proposition A est correcte.

**Étape 3 — Éliminer les distracteurs.**
$u\mathrm{e}^u$ est un produit, dont la dérivée fait intervenir $u'$ et $u$ ; $\mathrm{e}^{u'}$ ferait intervenir $u''$ ; $\frac12\mathrm{e}^{u^2}$ a pour dérivée $u\,u'\mathrm{e}^{u^2}$, qui ne correspond pas à $u'\mathrm{e}^u$. Seule A convient.

> **Conclusion.** La bonne réponse est la proposition A : « $\mathrm{e}^u$ ».`,
    r`**Étape 1 — Dériver $-\frac{1}{u}$.**
On écrit $-\frac1u=-u^{-1}$. En dérivant comme une composée :
$$\left(-u^{-1}\right)'=-(-1)u^{-2}\times u'=\frac{u'}{u^2}.$$

**Étape 2 — Interpréter.**
La dérivée de $-\frac1u$ est bien $\frac{u'}{u^2}$, qui est la fonction dont on cherche une primitive. Donc $-\frac1u$ est une primitive de $\frac{u'}{u^2}$.

**Étape 3 — Conclure.**
La réponse est « oui ». On vérifie sur un exemple : avec $u(x)=x$, $-\frac1x$ a pour dérivée $\frac{1}{x^2}$, ce qui correspond à $\frac{u'}{u^2}=\frac{1}{x^2}$.

> **Conclusion.** La fonction $-\frac{1}{u}$ est une primitive de $\frac{u'}{u^2}$ : la réponse est « oui ».`,
    r`**Étape 1 — Justifier A.**
Avec $u(x)=x^3+1$, on a $u'(x)=3x^2$, donc $u'u^2=3x^2(x^3+1)^2=f(x)$ : A est vraie.

**Étape 2 — Justifier B et réfuter C.**
B : la primitive de $u'u^2$ est $\frac{u^3}{3}$, soit $F(x)=\frac{(x^3+1)^3}{3}$ : B est vraie. C : la dérivée de $(x^3+1)^3$ vaut $3\times3x^2(x^3+1)^2=9x^2(x^3+1)^2=3f(x)$, et non $f(x)$ : C est fausse.

**Étape 3 — Justifier D.**
$F(0)=\frac{(0^3+1)^3}{3}=\frac{1}{3}$ : D est vraie.

> **Conclusion.** Les bonnes réponses sont les propositions A : « $f$ est de la forme $u'u^n$ avec $u(x)=x^3+1$ et $n=2$. », B : « Une primitive de $f$ sur $\mathbb{R}$ est $F(x)=\frac{(x^3+1)^3}{3}$. » et D : « $F(0)=\frac{1}{3}$. ».`,
    r`**Étape 1 — Déterminer les primitives.**
Posons $u(x)=x+1>0$ sur $]-1\,;\,+\infty[$ ; alors $u'(x)=1$ et $f(x)=\frac{1}{\sqrt{x+1}}=\frac{u'}{\sqrt u}$. Une primitive est $2\sqrt u=2\sqrt{x+1}$, donc les primitives sont $F(x)=2\sqrt{x+1}+C$.

**Étape 2 — Utiliser la condition $F(3)=0$.**
$F(3)=2\sqrt4+C=4+C$. La condition $4+C=0$ donne $C=-4$, donc $F(x)=2\sqrt{x+1}-4$.

**Étape 3 — Évaluer en $0$.**
$F(0)=2\sqrt1-4=2-4=-2$. On vérifie que $F'(x)=\frac{1}{\sqrt{x+1}}$.

> **Conclusion.** $F(0)=\boxed{-2}$.`,
    r`**Étape 1 — Dériver $2\sqrt u$.**
Pour $u>0$ dérivable, $\left(2\sqrt u\right)'=2\times\frac{u'}{2\sqrt u}=\frac{u'}{\sqrt u}$.

**Étape 2 — Identifier la proposition correcte.**
La fonction $2\sqrt u$ est donc une primitive de $\frac{u'}{\sqrt u}$ : la proposition C est correcte.

**Étape 3 — Éliminer les distracteurs.**
La dérivée de $\sqrt u$ est $\frac{u'}{2\sqrt u}$, pas $\frac{u'}{\sqrt u}$. La fonction $\frac{1}{2\sqrt u}$ n'est pas une primitive (c'est un morceau de la dérivée de $\sqrt u$). La dérivée de $\ln\sqrt u$ vaut $\frac{u'}{2u}$. Seule C convient.

> **Conclusion.** La bonne réponse est la proposition C : « $2\sqrt u$ ».`,
    r`**Étape 1 — Reconnaître la forme $\frac{u'}{u}$.**
Posons $u(x)=x^2+1$, qui est strictement positif sur $\mathbb{R}$ et dérivable, avec $u'(x)=2x$. Alors $f(x)=\frac{2x}{x^2+1}=\frac{u'}{u}$. Une primitive est $\ln u=\ln(x^2+1)$, donc les primitives sont $F(x)=\ln(x^2+1)+C$.

**Étape 2 — Utiliser la condition $F(0)=0$.**
$F(0)=\ln1+C=C$, donc $C=0$ et $F(x)=\ln(x^2+1)$.

**Étape 3 — Évaluer en $\sqrt{\mathrm{e}-1}$.**
On a $x^2+1=(\mathrm{e}-1)+1=\mathrm{e}$, donc $F\left(\sqrt{\mathrm{e}-1}\right)=\ln\mathrm{e}=1$.

> **Conclusion.** $F\left(\sqrt{\mathrm{e}-1}\right)=\boxed{1}$.`,
    r`**Étape 1 — Justifier A et D.**
Sur $]1\,;\,+\infty[$, $\ln x>0$. Avec $u(x)=\ln x$, on a $u'(x)=\frac1x$ et $\frac{u'}{u}=\frac{1/x}{\ln x}=\frac{1}{x\ln x}=f(x)$. A et D sont vraies.

**Étape 2 — Justifier B.**
Une primitive de $\frac{u'}{u}$ est $\ln u$ (car $u>0$), soit $\ln(\ln x)$. Sur $]1\,;\,+\infty[$, $\ln x>0$, donc cette expression est bien définie : B est vraie.

**Étape 3 — Réfuter C.**
En dérivant $\frac{1}{2}(\ln x)^2$ : $\frac{1}{2}\times2\ln x\times\frac1x=\frac{\ln x}{x}$, qui n'est pas $\frac{1}{x\ln x}$. C est fausse.

> **Conclusion.** Les bonnes réponses sont les propositions A : « $f$ est de la forme $\frac{u'}{u}$ avec $u(x)=\ln x$. », B : « Une primitive de $f$ sur $]1\,;\,+\infty[$ est $\ln(\ln x)$. » et D : « $f(x)=\frac{1/x}{\ln x}$ pour tout $x>1$. ».`,
    r`**Étape 1 — Dériver $2\sqrt u$.**
Pour $u$ dérivable et strictement positive, $\left(2\sqrt u\right)'=2\times\frac{u'}{2\sqrt u}=\frac{u'}{\sqrt u}$.

**Étape 2 — Comparer avec la fonction proposée.**
La dérivée de $2\sqrt u$ est $\frac{u'}{\sqrt u}$, qui est le double de $\frac{u'}{2\sqrt u}$. La fonction $2\sqrt u$ n'est donc pas une primitive de $\frac{u'}{2\sqrt u}$ ; c'est $\sqrt u$ qui en est une.

**Étape 3 — Conclure.**
La réponse est « non ». Les coefficients numériques doivent être vérifiés attentivement dans les formes composées.

> **Conclusion.** La fonction $2\sqrt u$ n'est pas une primitive de $\frac{u'}{2\sqrt u}$ : la réponse est « non ».`,
    r`**Étape 1 — Identifier la forme $u'u$.**
Posons $u(x)=\ln x$, dérivable sur $]0\,;\,+\infty[$, avec $u'(x)=\frac1x$. Alors $f(x)=\frac{\ln x}{x}=u'u$, avec $n=1$.

**Étape 2 — Déterminer les primitives.**
Une primitive de $u'u$ est $\frac{u^2}{2}$, soit $\frac{(\ln x)^2}{2}$. Les primitives sont $F(x)=\frac{(\ln x)^2}{2}+C$.

**Étape 3 — Utiliser $F(1)=0$ puis évaluer en $\mathrm{e}$.**
$F(1)=\frac{(\ln1)^2}{2}+C=C$, donc $C=0$. Alors $F(\mathrm{e})=\frac{(\ln\mathrm{e})^2}{2}=\frac{1^2}{2}=\frac12=0{,}5$.

> **Conclusion.** $F(\mathrm{e})=\boxed{0.5}$.`,
    r`**Étape 1 — Reconnaître la forme $\frac{u'}{u}$.**
Posons $u(x)=x^2+x+1$. Son discriminant est $\Delta=1-4=-3<0$, donc $u(x)>0$ pour tout réel $x$. De plus $u'(x)=2x+1$, donc $f(x)=\frac{2x+1}{x^2+x+1}=\frac{u'}{u}$.

**Étape 2 — Identifier une primitive.**
Une primitive de $\frac{u'}{u}$ est $\ln u$. Comme $u>0$ sur $\mathbb{R}$, on obtient $F(x)=\ln(x^2+x+1)$.

**Étape 3 — Éliminer les distracteurs.**
A est une dérivée (celle de $\frac{1}{u}$) et non une primitive ; B est une confusion avec la forme $u'u^n$ ; C utilise $\ln\lvert 2x+1\rvert$, sans rapport avec $u$. Seule D convient.

> **Conclusion.** La bonne réponse est la proposition D : « $\ln(x^2+x+1)$ ».`,
    r`**Étape 1 — Identifier la forme $u'\mathrm{e}^u$.**
Posons $u(x)=x^2$, dérivable sur $\mathbb{R}$, avec $u'(x)=2x$. Alors $f(x)=2x\,\mathrm{e}^{x^2}=u'\mathrm{e}^u$. Une primitive est $\mathrm{e}^u=\mathrm{e}^{x^2}$, donc les primitives sont $F(x)=\mathrm{e}^{x^2}+C$.

**Étape 2 — Utiliser la condition $F(0)=0$.**
$F(0)=\mathrm{e}^0+C=1+C$, donc $1+C=0$ et $C=-1$. Ainsi $F(x)=\mathrm{e}^{x^2}-1$.

**Étape 3 — Évaluer en $\sqrt{\ln 5}$.**
On a $x^2=\ln5$, donc $F\left(\sqrt{\ln5}\right)=\mathrm{e}^{\ln5}-1=5-1=4$.

> **Conclusion.** $F\left(\sqrt{\ln 5}\right)=\boxed{4}$.`,
    r`**Étape 1 — Justifier A.**
Avec $u(x)=\mathrm{e}^x+1$, on a $u'(x)=\mathrm{e}^x$, donc $\frac{u'}{\sqrt u}=\frac{\mathrm{e}^x}{\sqrt{\mathrm{e}^x+1}}=f(x)$ : A est vraie.

**Étape 2 — Justifier B et D.**
B : la primitive de $\frac{u'}{\sqrt u}$ est $2\sqrt u=2\sqrt{\mathrm{e}^x+1}$ : B est vraie. D : en dérivant $2\sqrt{\mathrm{e}^x+1}$, on obtient $2\times\frac{\mathrm{e}^x}{2\sqrt{\mathrm{e}^x+1}}=\frac{\mathrm{e}^x}{\sqrt{\mathrm{e}^x+1}}$ : D est vraie.

**Étape 3 — Réfuter C.**
$\ln(\mathrm{e}^x+1)$ est une primitive de $\frac{u'}{u}=\frac{\mathrm{e}^x}{\mathrm{e}^x+1}$, et non de $\frac{u'}{\sqrt u}$. C est fausse.

> **Conclusion.** Les bonnes réponses sont les propositions A : « $f=\frac{u'}{\sqrt u}$ avec $u(x)=\mathrm{e}^x+1$. », B : « Une primitive de $f$ sur $\mathbb{R}$ est $2\sqrt{\mathrm{e}^x+1}$. » et D : « La dérivée de $2\sqrt{\mathrm{e}^x+1}$ est $\frac{\mathrm{e}^x}{\sqrt{\mathrm{e}^x+1}}$. ».`,
    r`**Étape 1 — Vérifier le domaine et la forme.**
Sur $]0\,;\,\pi[$, on a $\sin x>0$, donc $\ln(\sin x)$ est bien défini et dérivable. Posons $u(x)=\sin x>0$, avec $u'(x)=\cos x$.

**Étape 2 — Dériver $F$.**
$F(x)=\ln(\sin x)=\ln u$, donc $F'(x)=\frac{u'}{u}=\frac{\cos x}{\sin x}=f(x)$.

**Étape 3 — Conclure.**
La fonction $F$ est une primitive de $f$ sur $]0\,;\,\pi[$ : la réponse est « oui ». La condition $\sin x>0$ est essentielle pour que $\ln(\sin x)$ soit défini.

> **Conclusion.** La fonction $F(x)=\ln(\sin x)$ est une primitive de $f$ sur $]0\,;\,\pi[$ : la réponse est « oui ».`,
    r`**Étape 1 — Reconnaître la forme $u'\mathrm{e}^u$ au signe près.**
Posons $u(x)=\cos x$, de dérivée $u'(x)=-\sin x$. Alors $f(x)=\sin x\,\mathrm{e}^{\cos x}=-u'\mathrm{e}^u$.

**Étape 2 — Déterminer une primitive.**
La primitive de $u'\mathrm{e}^u$ est $\mathrm{e}^u$, donc celle de $-u'\mathrm{e}^u$ est $-\mathrm{e}^u=-\mathrm{e}^{\cos x}$.

**Étape 3 — Vérifier et éliminer.**
On dérive : $\left(-\mathrm{e}^{\cos x}\right)'=-\mathrm{e}^{\cos x}\times(-\sin x)=\sin x\,\mathrm{e}^{\cos x}=f(x)$. B est du mauvais signe, C est une confusion avec $\sin x$, D n'a pas de sens au voisinage des zéros de $\cos x$. Seule A convient.

> **Conclusion.** La bonne réponse est la proposition A : « $-\mathrm{e}^{\cos x}$ ».`,
  ],
};
