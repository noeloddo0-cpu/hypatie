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
  "tle-primitives-reference-s0": [
    { title: r`Famille des primitives d'une fonction`, prompt: r`Soit $f$ une fonction continue sur un intervalle $I$ et $F$ une primitive de $f$ sur $I$. Toute primitive de $f$ sur $I$ est de la forme :`, type: "qcm", options: [r`$F(x)+k$ où $k$ est une constante réelle`, r`$kF(x)$ où $k$ est une constante réelle`, r`$F(x+k)$ où $k$ est une constante réelle`, r`$F(kx)$ où $k$ est une constante réelle`], answer: { type: "qcm", correct: [0] }, difficulty: 1 },
    { title: r`Primitive de 2x vérifiant F(0) = 1`, prompt: r`Soit $F$ la primitive de $f(x)=2x$ sur $\mathbb{R}$ telle que $F(0)=1$. Calculer $F(3)$.`, type: "numeric", answer: { type: "numeric", value: 10 }, difficulty: 1 },
    { title: r`Valeur en 0 d'une primitive de 4x`, prompt: r`Soit $F$ la primitive de $f(x)=4x$ sur $\mathbb{R}$ telle que $F(1)=2$. Que vaut $F(0)$ ?`, type: "short", answer: { type: "short", accepted: ["0"] }, difficulty: 1 },
    { title: r`Primitive de 3x au carré`, prompt: r`Donner l'expression d'une primitive $F$ de $f(x)=3x^2$ sur $\mathbb{R}$ (sans constante).`, type: "expression", answer: { type: "expression", expected: "x^3", variable: "x" }, difficulty: 1 },
    { title: r`Primitive de 2x plus 1`, prompt: r`Parmi les fonctions suivantes, laquelle est une primitive de $f(x)=2x+1$ sur $\mathbb{R}$ ?`, type: "qcm", options: [r`$2x^2+x-1$`, r`$x^2+x-5$`, r`$x^2+1$`, r`$2$`], answer: { type: "qcm", correct: [1] }, difficulty: 2 },
    { title: r`Primitive de 3x au carré moins 4x vérifiant F(1) = 2`, prompt: r`Soit $F$ la primitive de $f(x)=3x^2-4x$ sur $\mathbb{R}$ telle que $F(1)=2$. Calculer $F(2)$.`, type: "numeric", answer: { type: "numeric", value: 3 }, difficulty: 2 },
    { title: r`Primitives de 2x`, prompt: r`Quelles fonctions sont des primitives de $f(x)=2x$ sur $\mathbb{R}$ ?`, type: "multi", options: [r`$x\mapsto x^2$`, r`$x\mapsto x^2+5$`, r`$x\mapsto (x+1)^2$`, r`$x\mapsto x^2-3x$`], answer: { type: "multi", correct: [0, 1] }, difficulty: 2 },
    { title: r`Primitive de 6x moins 2 vérifiant F(0) = 5`, prompt: r`Déterminer l'expression de la primitive $F$ de $f(x)=6x-2$ sur $\mathbb{R}$ telle que $F(0)=5$.`, type: "expression", answer: { type: "expression", expected: "3x^2-2x+5", variable: "x" }, difficulty: 2 },
    { title: r`Existence et unicité d'une primitive`, prompt: r`Soit $f$ une fonction continue sur un intervalle $I$. Laquelle des affirmations suivantes est vraie ?`, type: "qcm", options: [r`$f$ admet exactement une primitive sur $I$.`, r`$f$ admet une unique primitive sur $I$ prenant une valeur donnée en un point de $I$.`, r`$f$ admet au plus une primitive sur $I$.`, r`$f$ admet une primitive sur $I$ seulement si $f$ est positive sur $I$.`], answer: { type: "qcm", correct: [1] }, difficulty: 3 },
    { title: r`Primitive de 3x au carré moins 6x plus 1 vérifiant F(1) = 0`, prompt: r`Soit $F$ la primitive de $f(x)=3x^2-6x+1$ sur $\mathbb{R}$ telle que $F(1)=0$. Calculer $F(-1)$.`, type: "numeric", answer: { type: "numeric", value: -4 }, difficulty: 3 },
    { title: r`Propriétés de deux primitives d'une même fonction`, prompt: r`Soit $f$ une fonction continue sur un intervalle $I$, et $F$, $G$ deux primitives de $f$ sur $I$. Quelles affirmations sont vraies ?`, type: "multi", options: [r`$G-F$ est constante sur $I$.`, r`$F-G$ est dérivable sur $I$ et $(F-G)'=0$.`, r`Pour tout réel $k$, $F+k$ est une primitive de $f$ sur $I$.`, r`$FG$ est une primitive de $f^2$ sur $I$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 3 },
    { title: r`Primitive de 4x au cube vérifiant F(1) = 3`, prompt: r`Déterminer l'expression de la primitive $F$ de $f(x)=4x^3$ sur $\mathbb{R}$ telle que $F(1)=3$.`, type: "expression", answer: { type: "expression", expected: "x^4+2", variable: "x" }, difficulty: 3 },
    { title: r`Primitive de x au cube moins x vérifiant F(1) = 0`, prompt: r`La primitive $F$ de $f(x)=x^3-x$ sur $\mathbb{R}$ telle que $F(1)=0$ est :`, type: "qcm", options: [r`$F(x)=\dfrac{x^4}{4}-\dfrac{x^2}{2}+\dfrac14$`, r`$F(x)=\dfrac{x^4}{4}-\dfrac{x^2}{2}-\dfrac14$`, r`$F(x)=4x^4-2x^2+\dfrac14$`, r`$F(x)=\dfrac{x^4}{4}-\dfrac{x^2}{2}$`], answer: { type: "qcm", correct: [0] }, difficulty: 4 },
    { title: r`Paramètre d'une famille de primitives`, prompt: r`Pour tout réel $a$, on pose $F_a(x)=ax^2+(a+1)x$. La fonction $F_a$ est une primitive sur $\mathbb{R}$ de $f(x)=6x+4$ si et seulement si $a$ vaut quel nombre ?`, type: "short", answer: { type: "short", accepted: ["3"] }, difficulty: 4 },
    { title: r`Primitives de 2x et translations`, prompt: r`Soit $f(x)=2x$. Quelles affirmations sont vraies ?`, type: "multi", options: [r`La primitive de $f$ sur $\mathbb{R}$ qui s'annule en $0$ est $x\mapsto x^2$.`, r`La primitive de $f$ sur $\mathbb{R}$ qui vaut $1$ en $1$ est $x\mapsto x^2$.`, r`Les courbes des primitives de $f$ se déduisent les unes des autres par translation verticale.`, r`Deux primitives distinctes de $f$ sur $\mathbb{R}$ peuvent se couper.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 4 },
    { title: r`Primitive de 3x au carré moins 2x plus 1 vérifiant F(1) = 2`, prompt: r`Déterminer l'expression de l'unique primitive $F$ de $f(x)=3x^2-2x+1$ sur $\mathbb{R}$ telle que $F(1)=2$.`, type: "expression", answer: { type: "expression", expected: "x^3-x^2+x+1", variable: "x" }, difficulty: 4 },
    { title: r`Primitive impaire d'une fonction paire`, prompt: r`Soit $f$ une fonction paire et continue sur $\mathbb{R}$. Laquelle des affirmations suivantes est vraie ?`, type: "qcm", options: [r`Toute primitive de $f$ sur $\mathbb{R}$ est impaire.`, r`Toute primitive de $f$ sur $\mathbb{R}$ est paire.`, r`Il existe une unique primitive de $f$ sur $\mathbb{R}$ qui est impaire : c'est celle qui s'annule en $0$.`, r`Aucune primitive de $f$ sur $\mathbb{R}$ ne peut être impaire.`], answer: { type: "qcm", correct: [2] }, difficulty: 5 },
    { title: r`Primitive d'une primitive`, prompt: r`Soit $F$ la primitive de $f(x)=2x+1$ sur $\mathbb{R}$ telle que $F(0)=1$, et $G$ la primitive de $F$ sur $\mathbb{R}$ telle que $G(0)=0$. Calculer $G(1)$, arrondi à $10^{-3}$ près.`, type: "numeric", answer: { type: "numeric", value: 1.833, tolerance: 0.001 }, difficulty: 5 },
    { title: r`Écart entre deux primitives de x au carré`, prompt: r`Soient $F$ et $G$ les primitives de $f(x)=x^2$ sur $\mathbb{R}$ telles que $F(0)=0$ et $G(1)=0$. La fonction $G-F$ est constante et vaut :`, type: "qcm", options: [r`$\dfrac13$`, r`$0$`, r`$-\dfrac{1}{3}x^3$`, r`$-\dfrac{1}{3}$`], answer: { type: "qcm", correct: [3] }, difficulty: 6 },
    { title: r`Double primitive d'un polynôme`, prompt: r`Soit $F$ la primitive de $f(x)=3x^2-2x$ sur $\mathbb{R}$ telle que $F(1)=4$, et $G$ la primitive de $F$ sur $\mathbb{R}$ telle que $G(0)=0$. Calculer $G(2)$, arrondi à $10^{-3}$ près.`, type: "numeric", answer: { type: "numeric", value: 9.333, tolerance: 0.001 }, difficulty: 6 },
  ],
  "tle-primitives-reference-s1": [
    { title: r`Primitive de x puissance 5`, prompt: r`Une primitive sur $\mathbb{R}$ de $f(x)=x^5$ est :`, type: "qcm", options: [r`$\dfrac{x^6}{6}$`, r`$5x^4$`, r`$\dfrac{x^4}{4}$`, r`$6x^6$`], answer: { type: "qcm", correct: [0] }, difficulty: 1 },
    { title: r`Primitive de 1 sur x au cube vérifiant F(1) = 1`, prompt: r`Soit $F$ la primitive sur $]0\,;\,+\infty[$ de $f(x)=\dfrac{1}{x^3}$ telle que $F(1)=1$. Calculer $F(2)$.`, type: "numeric", answer: { type: "numeric", value: 1.375 }, difficulty: 1 },
    { title: r`Primitive de 1 sur racine de x égale à 6`, prompt: r`Les primitives sur $]0\,;\,+\infty[$ de $f(x)=\dfrac{1}{\sqrt{x}}$ sont les fonctions $x\mapsto2\sqrt{x}+k$. Pour quelle valeur de $x>0$ la primitive correspondant à $k=0$ vaut-elle $6$ ?`, type: "short", answer: { type: "short", accepted: ["9"] }, difficulty: 1 },
    { title: r`Primitive de x puissance 7`, prompt: r`Donner l'expression d'une primitive $F$ de $f(x)=x^7$ sur $\mathbb{R}$ (sans constante).`, type: "expression", answer: { type: "expression", expected: "x^8/8", variable: "x" }, difficulty: 1 },
    { title: r`Primitive de 1 sur x au carré`, prompt: r`Laquelle de ces fonctions est une primitive sur $]0\,;\,+\infty[$ de $f(x)=\dfrac{1}{x^2}$ ?`, type: "qcm", options: [r`$x\mapsto\dfrac{1}{x}$`, r`$x\mapsto-\dfrac{1}{x}$`, r`$x\mapsto\dfrac{1}{2x}$`, r`$x\mapsto\ln x$`], answer: { type: "qcm", correct: [1] }, difficulty: 2 },
    { title: r`Primitive de 1 sur x vérifiant F(1) = 3`, prompt: r`Soit $F$ la primitive sur $]0\,;\,+\infty[$ de $f(x)=\dfrac{1}{x}$ telle que $F(1)=3$. Calculer $F(e)$.`, type: "numeric", answer: { type: "numeric", value: 4 }, difficulty: 2 },
    { title: r`Primitives de 1 sur x et logarithme`, prompt: r`Quelles fonctions sont des primitives sur $]0\,;\,+\infty[$ de $f(x)=\dfrac{1}{x}$ ?`, type: "multi", options: [r`$x\mapsto\ln x$`, r`$x\mapsto\ln x+5$`, r`$x\mapsto\ln(2x)$`, r`$x\mapsto\ln(x^2)$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 2 },
    { title: r`Primitive de x moins 1 sur x au carré`, prompt: r`Donner l'expression de la primitive $F$ sur $]0\,;\,+\infty[$ de $f(x)=x^2-\dfrac{1}{x^2}$ telle que $F(1)=0$.`, type: "expression", answer: { type: "expression", expected: "x^3/3+1/x-4/3", variable: "x" }, difficulty: 2 },
    { title: r`Primitive de x au carré moins 2x plus 1 sur x`, prompt: r`Sur $]0\,;\,+\infty[$, une primitive de $f(x)=x^2-2x+\dfrac{1}{x}$ est :`, type: "qcm", options: [r`$x\mapsto\dfrac{x^3}{3}-x^2+\ln x$`, r`$x\mapsto\dfrac{x^3}{3}-x^2-\dfrac{1}{x^2}$`, r`$x\mapsto2x-2-\dfrac{1}{x^2}$`, r`$x\mapsto\dfrac{x^3}{3}-2x^2+\ln x$`], answer: { type: "qcm", correct: [0] }, difficulty: 3 },
    { title: r`Valeur en e carré d'une primitive de 1 sur x`, prompt: r`Soit $F$ la primitive sur $]0\,;\,+\infty[$ de $f(x)=\dfrac{1}{x}$ telle que $F(1)=2$. Que vaut $F(e^2)$ ?`, type: "short", answer: { type: "short", accepted: ["4"] }, difficulty: 3 },
    { title: r`Primitives de moins 1 sur x au carré`, prompt: r`Sur $]0\,;\,+\infty[$, quelles fonctions sont des primitives de $f(x)=-\dfrac{1}{x^2}$ ?`, type: "multi", options: [r`$x\mapsto\dfrac{1}{x}$`, r`$x\mapsto\dfrac{1}{x}+7$`, r`$x\mapsto-\dfrac{1}{x}$`, r`$x\mapsto\ln x$`], answer: { type: "multi", correct: [0, 1] }, difficulty: 3 },
    { title: r`Primitive de 1 sur x plus 2x`, prompt: r`Donner l'expression de la primitive $F$ sur $]0\,;\,+\infty[$ de $f(x)=\dfrac{1}{x}+2x$ telle que $F(1)=0$.`, type: "expression", answer: { type: "expression", expected: "ln(x)+x^2-1", variable: "x" }, difficulty: 3 },
    { title: r`Primitive de 1 sur x au cube vérifiant F(1) = 2`, prompt: r`Soit $F$ la primitive sur $]0\,;\,+\infty[$ de $f(x)=\dfrac{1}{x^3}$ telle que $F(1)=2$. Alors $F(x)$ est égale à :`, type: "qcm", options: [r`$F(x)=-\dfrac{1}{2x^2}+\dfrac52$`, r`$F(x)=-\dfrac{1}{x^2}+\dfrac52$`, r`$F(x)=\dfrac{1}{2x^2}+\dfrac32$`, r`$F(x)=-\dfrac{1}{2x^2}+\dfrac32$`], answer: { type: "qcm", correct: [0] }, difficulty: 4 },
    { title: r`Primitive de x au cube moins 1 sur x au carré`, prompt: r`Soit $F$ la primitive sur $]0\,;\,+\infty[$ de $f(x)=x^3-\dfrac{1}{x^2}$ telle que $F(1)=\dfrac{5}{4}$. Calculer $F(2)$.`, type: "numeric", answer: { type: "numeric", value: 4.5 }, difficulty: 4 },
    { title: r`Primitives de référence sur les réels positifs`, prompt: r`Sur $]0\,;\,+\infty[$, quelles affirmations sont vraies ?`, type: "multi", options: [r`Les primitives de $x\mapsto\dfrac{1}{\sqrt{x}}$ sont $x\mapsto2\sqrt{x}+k$, $k\in\mathbb{R}$.`, r`Une primitive de $x\mapsto x^{-3}$ est $x\mapsto-\dfrac{1}{2x^2}$.`, r`Les primitives de $x\mapsto\dfrac{1}{x}$ sont $x\mapsto\ln x+k$, $k\in\mathbb{R}$.`, r`Une primitive de $x\mapsto x^5$ est $x\mapsto\dfrac{x^5}{5}$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 4 },
    { title: r`Primitive de 3x au carré moins 2x plus 1 sur x`, prompt: r`Déterminer l'expression de la primitive $F$ sur $]0\,;\,+\infty[$ de $f(x)=3x^2-2x+\dfrac{1}{x}$ telle que $F(1)=0$.`, type: "expression", answer: { type: "expression", expected: "x^3-x^2+ln(x)", variable: "x" }, difficulty: 4 },
    { title: r`Primitive de logarithme`, prompt: r`Pour $x>0$, on pose $F(x)=\ln x$. La primitive $G$ de $F$ sur $]0\,;\,+\infty[$ telle que $G(1)=3$ est :`, type: "qcm", options: [r`$G(x)=x\ln x-x+2$`, r`$G(x)=\dfrac{1}{x}+3$`, r`$G(x)=x\ln x-x+4$`, r`$G(x)=x\ln x+x+4$`], answer: { type: "qcm", correct: [2] }, difficulty: 5 },
    { title: r`Primitive mixte avec racine carrée`, prompt: r`Soit $F$ la primitive sur $]0\,;\,+\infty[$ de $f(x)=\dfrac{2}{x^3}+\dfrac{3}{x^2}+\dfrac{1}{\sqrt{x}}$ telle que $F(1)=0$. Calculer $F(4)$, arrondi à $10^{-3}$ près.`, type: "numeric", answer: { type: "numeric", value: 5.188, tolerance: 0.001 }, difficulty: 5 },
    { title: r`Primitive de x au carré moins 2 plus 1 sur x au carré`, prompt: r`Soit $F$ la primitive sur $]0\,;\,+\infty[$ de $f(x)=x^2-2+\dfrac{1}{x^2}$ telle que $F(1)=0$. Laquelle des fonctions suivantes est $F$ ?`, type: "qcm", options: [r`$F(x)=\dfrac{x^3}{3}-2x+\dfrac{1}{x}+\dfrac83$`, r`$F(x)=\dfrac{x^3}{3}-2x-\dfrac{1}{x}+\dfrac53$`, r`$F(x)=x^3-2x-\dfrac{1}{x}+\dfrac83$`, r`$F(x)=\dfrac{x^3}{3}-2x-\dfrac{1}{x}+\dfrac83$`], answer: { type: "qcm", correct: [3] }, difficulty: 6 },
    { title: r`Primitive d'une fraction rationnelle en 1 sur x`, prompt: r`Soit $F$ la primitive sur $]0\,;\,+\infty[$ de $f(x)=\dfrac{x^2+x-1}{x^2}$ telle que $F(1)=0$. Calculer $F(e)$, arrondi à $10^{-3}$ près.`, type: "numeric", answer: { type: "numeric", value: 2.086, tolerance: 0.001 }, difficulty: 6 },
  ],
  "tle-primitives-reference-s2": [
    { title: r`Primitive de sinus`, prompt: r`Une primitive sur $\mathbb{R}$ de $f(x)=\sin x$ est :`, type: "qcm", options: [r`$x\mapsto -\cos x$`, r`$x\mapsto \cos x$`, r`$x\mapsto \sin x$`, r`$x\mapsto -\sin(2x)$`], answer: { type: "qcm", correct: [0] }, difficulty: 1 },
    { title: r`Primitive de l'exponentielle vérifiant F(0) = 2`, prompt: r`Soit $F$ la primitive de $f(x)=e^x$ sur $\mathbb{R}$ telle que $F(0)=2$. Calculer $F(\ln 3)$.`, type: "numeric", answer: { type: "numeric", value: 4 }, difficulty: 1 },
    { title: r`Primitive de cosinus vérifiant F(0) = 1`, prompt: r`Soit $F$ la primitive de $f(x)=\cos x$ sur $\mathbb{R}$ telle que $F(0)=1$. Que vaut $F\left(\dfrac{\pi}{2}\right)$ ?`, type: "short", answer: { type: "short", accepted: ["2"] }, difficulty: 1 },
    { title: r`Primitive de l'exponentielle de 2x`, prompt: r`Donner l'expression d'une primitive $F$ de $f(x)=e^{2x}$ sur $\mathbb{R}$ (sans constante).`, type: "expression", answer: { type: "expression", expected: "exp(2x)/2", variable: "x" }, difficulty: 1 },
    { title: r`Primitive de e^x plus 2 sinus`, prompt: r`Parmi les fonctions suivantes, laquelle est une primitive sur $\mathbb{R}$ de $f(x)=e^x+2\sin x$ ?`, type: "qcm", options: [r`$x\mapsto e^x+2\cos x$`, r`$x\mapsto e^x-2\cos x$`, r`$x\mapsto e^x-2\sin x$`, r`$x\mapsto -e^x-2\cos x$`], answer: { type: "qcm", correct: [1] }, difficulty: 2 },
    { title: r`Primitive de 2e^x vérifiant F(0) = 1`, prompt: r`Soit $F$ la primitive de $f(x)=2e^x$ sur $\mathbb{R}$ telle que $F(0)=1$. Calculer $F(\ln 5)$.`, type: "numeric", answer: { type: "numeric", value: 9 }, difficulty: 2 },
    { title: r`Primitives de cosinus`, prompt: r`Quelles fonctions sont des primitives sur $\mathbb{R}$ de $f(x)=\cos x$ ?`, type: "multi", options: [r`$x\mapsto \sin x$`, r`$x\mapsto \sin x+3$`, r`$x\mapsto -\sin x$`, r`$x\mapsto \sin(2x)$`], answer: { type: "multi", correct: [0, 1] }, difficulty: 2 },
    { title: r`Primitive de 2cos x moins 3sin x vérifiant F(0) = 1`, prompt: r`Déterminer l'expression de la primitive $F$ sur $\mathbb{R}$ de $f(x)=2\cos x-3\sin x$ telle que $F(0)=1$.`, type: "expression", answer: { type: "expression", expected: "2sin(x)+3cos(x)-2", variable: "x" }, difficulty: 2 },
    { title: r`Primitive de sin(2x) vérifiant F(0) = 1`, prompt: r`Soit $F$ la primitive sur $\mathbb{R}$ de $f(x)=\sin(2x)$ telle que $F(0)=1$. Alors pour tout réel $x$ :`, type: "qcm", options: [r`$F(x)=-\dfrac12\cos(2x)+\dfrac52$`, r`$F(x)=-2\cos(2x)+3$`, r`$F(x)=-\dfrac12\cos(2x)+\dfrac32$`, r`$F(x)=\dfrac12\cos(2x)+\dfrac32$`], answer: { type: "qcm", correct: [2] }, difficulty: 3 },
    { title: r`Primitive de e^{2x} vérifiant F(0) = 0`, prompt: r`Soit $F$ la primitive sur $\mathbb{R}$ de $f(x)=e^{2x}$ telle que $F(0)=0$. Calculer $F(\ln 2)$.`, type: "numeric", answer: { type: "numeric", value: 1.5 }, difficulty: 3 },
    { title: r`Primitives de fonctions trigonométriques et exponentielles`, prompt: r`Quelles affirmations sont vraies ?`, type: "multi", options: [r`Une primitive de $x\mapsto e^{3x}$ sur $\mathbb{R}$ est $x\mapsto \dfrac13 e^{3x}$.`, r`Une primitive de $x\mapsto \sin(2x)$ sur $\mathbb{R}$ est $x\mapsto -\dfrac12\cos(2x)$.`, r`Une primitive de $x\mapsto \cos(3x)$ sur $\mathbb{R}$ est $x\mapsto \dfrac13\sin(3x)$.`, r`Une primitive de $x\mapsto \sin x$ sur $\mathbb{R}$ est $x\mapsto \cos x$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 3 },
    { title: r`Primitive de e^x plus 2cos x vérifiant F(0) = 1`, prompt: r`Déterminer l'expression de la primitive $F$ sur $\mathbb{R}$ de $f(x)=e^x+2\cos x$ telle que $F(0)=1$.`, type: "expression", answer: { type: "expression", expected: "exp(x)+2sin(x)", variable: "x" }, difficulty: 3 },
    { title: r`Primitive de e^{2x} plus 2sin x vérifiant F(0) = 2`, prompt: r`La primitive $F$ sur $\mathbb{R}$ de $f(x)=e^{2x}+2\sin x$ telle que $F(0)=2$ est :`, type: "qcm", options: [r`$F(x)=\dfrac12 e^{2x}-2\cos x+\dfrac52$`, r`$F(x)=2e^{2x}-2\cos x+\dfrac72$`, r`$F(x)=\dfrac12 e^{2x}+2\cos x+\dfrac72$`, r`$F(x)=\dfrac12 e^{2x}-2\cos x+\dfrac72$`], answer: { type: "qcm", correct: [3] }, difficulty: 4 },
    { title: r`Primitive de 2sin(2x) plus 3cos x vérifiant F(0) = 0`, prompt: r`Soit $F$ la primitive sur $\mathbb{R}$ de $f(x)=2\sin(2x)+3\cos x$ telle que $F(0)=0$. Calculer $F\left(\dfrac{\pi}{2}\right)$.`, type: "numeric", answer: { type: "numeric", value: 5 }, difficulty: 4 },
    { title: r`Primitives de fonctions trigonométriques et exponentielles`, prompt: r`Quelles affirmations sont vraies ?`, type: "multi", options: [r`Une primitive de $x\mapsto e^x(\sin x+\cos x)$ sur $\mathbb{R}$ est $x\mapsto e^x\sin x$.`, r`Une primitive de $x\mapsto \sin^2 x$ sur $\mathbb{R}$ est $x\mapsto \dfrac{x}{2}-\dfrac{\sin(2x)}{4}$.`, r`Une primitive de $x\mapsto e^x\cos x$ sur $\mathbb{R}$ est $x\mapsto e^x\sin x$.`, r`Une primitive de $x\mapsto \cos(2x)+\sin(2x)$ sur $\mathbb{R}$ est $x\mapsto \dfrac12\sin(2x)-\dfrac12\cos(2x)$.`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 4 },
    { title: r`Primitive de 3e^{-x} plus sin(2x) vérifiant F(0) = 0`, prompt: r`Déterminer l'expression de la primitive $F$ sur $\mathbb{R}$ de $f(x)=3e^{-x}+\sin(2x)$ telle que $F(0)=0$.`, type: "expression", answer: { type: "expression", expected: "-3exp(-x)-cos(2x)/2+7/2", variable: "x" }, difficulty: 4 },
    { title: r`Primitive de e^x cos x`, prompt: r`On cherche une primitive de $f(x)=e^x\cos x$ sur $\mathbb{R}$ sous la forme $F(x)=e^x(A\cos x+B\sin x)$. Laquelle des fonctions suivantes est une primitive de $f$ sur $\mathbb{R}$ ?`, type: "qcm", options: [r`$\dfrac12 e^x(\cos x-\sin x)$`, r`$\dfrac12 e^x(\cos x+\sin x)$`, r`$e^x(\cos x+\sin x)$`, r`$\dfrac12 e^x(\sin x-\cos x)$`], answer: { type: "qcm", correct: [1] }, difficulty: 5 },
    { title: r`Primitive de e^x sin x vérifiant F(0) = 0`, prompt: r`On considère $f(x)=e^x\sin x$. Il existe une unique primitive $F$ de $f$ sur $\mathbb{R}$ de la forme $F(x)=e^x(A\cos x+B\sin x)+k$ telle que $F(0)=0$. Calculer $F(\pi)$, arrondi à $10^{-3}$ près.`, type: "numeric", answer: { type: "numeric", value: 12.07, tolerance: 0.001 }, difficulty: 5 },
    { title: r`Primitive de e^{2x} plus 2sin(2x) évaluée en pi/4`, prompt: r`Soit $F$ la primitive sur $\mathbb{R}$ de $f(x)=e^{2x}+2\sin(2x)$ telle que $F(0)=1$. La valeur exacte de $F\left(\dfrac{\pi}{4}\right)$ est :`, type: "qcm", options: [r`$\dfrac{e^{\pi/2}+1}{2}$`, r`$\dfrac{e^{\pi/2}}{2}$`, r`$\dfrac{e^{\pi/4}+3}{2}$`, r`$\dfrac{e^{\pi/2}+3}{2}$`], answer: { type: "qcm", correct: [3] }, difficulty: 6 },
    { title: r`Primitive d'une combinaison d'exponentielles`, prompt: r`Soit $F$ la primitive sur $\mathbb{R}$ de $f(x)=8e^{2x}-6e^x+2e^{-x}$ telle que $F(0)=0$. Que vaut $F(\ln 2)$ ?`, type: "short", answer: { type: "short", accepted: ["7"] }, difficulty: 6 },
  ],
  "tle-primitives-reference-s3": [
    { title: r`Primitive de l'inverse de la racine carrée`, prompt: r`Parmi les fonctions suivantes, laquelle est une primitive sur $]0\,;\,+\infty[$ de $f(x)=\dfrac{1}{\sqrt{x}}$ ?`, type: "qcm", options: [r`$x\mapsto 2\sqrt{x}$`, r`$x\mapsto \sqrt{x}$`, r`$x\mapsto \dfrac{1}{2\sqrt{x}}$`, r`$x\mapsto -\dfrac{1}{\sqrt{x}}$`], answer: { type: "qcm", correct: [0] }, difficulty: 1 },
    { title: r`Primitive de 2x plus 1 sur x vérifiant F(1) = 1`, prompt: r`Soit $F$ la primitive sur $]0\,;\,+\infty[$ de $f(x)=2x+\dfrac{1}{x}$ telle que $F(1)=1$. Calculer $F(e)$, arrondi à $10^{-3}$ près.`, type: "numeric", answer: { type: "numeric", value: 8.389, tolerance: 0.001 }, difficulty: 1 },
    { title: r`Primitive de 2 sur x au carré vérifiant F(1) = 0`, prompt: r`Soit $F$ la primitive sur $]0\,;\,+\infty[$ de $f(x)=\dfrac{2}{x^2}$ telle que $F(1)=0$. Que vaut $F\left(\dfrac12\right)$ ?`, type: "short", answer: { type: "short", accepted: ["-2"] }, difficulty: 1 },
    { title: r`Primitive de e^x moins sinus`, prompt: r`Donner l'expression d'une primitive $F$ sur $\mathbb{R}$ de $f(x)=e^x-\sin x$ (sans constante).`, type: "expression", answer: { type: "expression", expected: "exp(x)+cos(x)", variable: "x" }, difficulty: 1 },
    { title: r`Primitive de x plus 1 sur racine de x`, prompt: r`Sur $]0\,;\,+\infty[$, une primitive de $f(x)=x+\dfrac{1}{\sqrt{x}}$ est :`, type: "qcm", options: [r`$x\mapsto \dfrac{x^2}{2}+\sqrt{x}$`, r`$x\mapsto \dfrac{x^2}{2}+2\sqrt{x}$`, r`$x\mapsto 2x^2+2\sqrt{x}$`, r`$x\mapsto \dfrac{x^2}{2}-\dfrac{1}{\sqrt{x}}$`], answer: { type: "qcm", correct: [1] }, difficulty: 2 },
    { title: r`Primitive d'un quotient en x`, prompt: r`Soit $F$ la primitive sur $]0\,;\,+\infty[$ de $f(x)=\dfrac{x^3+2x^2-1}{x}$ telle que $F(1)=0$. Calculer $F(2)$, arrondi à $10^{-2}$ près.`, type: "numeric", answer: { type: "numeric", value: 4.64, tolerance: 0.005 }, difficulty: 2 },
    { title: r`Primitives de x moins 1 sur x`, prompt: r`Sur $]0\,;\,+\infty[$, quelles fonctions sont des primitives de $f(x)=x-\dfrac{1}{x}$ ?`, type: "multi", options: [r`$x\mapsto \dfrac{x^2}{2}-\ln x$`, r`$x\mapsto \dfrac{x^2}{2}-\ln x+5$`, r`$x\mapsto x^2-\ln x$`, r`$x\mapsto \dfrac{x^2}{2}-\ln(2x)$`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 2 },
    { title: r`Primitive de t au carré plus 1 sur racine de t`, prompt: r`Déterminer l'expression de la primitive $F$ sur $]0\,;\,+\infty[$ de $f(t)=t^2+\dfrac{1}{\sqrt{t}}$ telle que $F(1)=\dfrac13$.`, type: "expression", answer: { type: "expression", expected: "t^3/3+2sqrt(t)-2", variable: "t" }, difficulty: 2 },
    { title: r`Primitive d'un quotient vérifiant F(1) = 0`, prompt: r`Sur $]0\,;\,+\infty[$, la primitive $F$ de $f(x)=\dfrac{x^3+2x^2-1}{x}$ telle que $F(1)=0$ est :`, type: "qcm", options: [r`$F(x)=\dfrac{x^3}{3}+x^2-\ln x+\dfrac43$`, r`$F(x)=x^3+2x^2-\ln x-\dfrac43$`, r`$F(x)=\dfrac{x^3}{3}+x^2-\ln x-\dfrac43$`, r`$F(x)=\dfrac{x^3}{3}+x^2+\ln x-\dfrac43$`], answer: { type: "qcm", correct: [2] }, difficulty: 3 },
    { title: r`Primitive de 2 sur x plus 1 sur x au carré`, prompt: r`Soit $F$ la primitive sur $]0\,;\,+\infty[$ de $f(x)=\dfrac{2}{x}+\dfrac{1}{x^2}$ telle que $F(1)=1$. Calculer $F(2)$, arrondi à $10^{-3}$ près.`, type: "numeric", answer: { type: "numeric", value: 2.886, tolerance: 0.001 }, difficulty: 3 },
    { title: r`Reconnaître les primitives usuelles`, prompt: r`Quelles affirmations sont vraies ?`, type: "multi", options: [r`Sur $]0\,;\,+\infty[$, une primitive de $x\mapsto \dfrac{1}{x^2}$ est $x\mapsto -\dfrac{1}{x}$.`, r`Sur $]0\,;\,+\infty[$, une primitive de $x\mapsto \dfrac{1}{x}$ est $x\mapsto \ln x$.`, r`Sur $]0\,;\,+\infty[$, une primitive de $x\mapsto \dfrac{1}{\sqrt{x}}$ est $x\mapsto 2\sqrt{x}$.`, r`Sur $\mathbb{R}$, une primitive de $x\mapsto e^x$ est $x\mapsto -e^{-x}$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 3 },
    { title: r`Primitive de x moins 1 sur x vérifiant F(1) = 0`, prompt: r`Déterminer l'expression de la primitive $F$ sur $]0\,;\,+\infty[$ de $f(x)=\dfrac{x^2-1}{x}$ telle que $F(1)=0$.`, type: "expression", answer: { type: "expression", expected: "x^2/2-ln(x)-1/2", variable: "x" }, difficulty: 3 },
    { title: r`Primitive d'un quotient vérifiant F(1) = 0`, prompt: r`Sur $]0\,;\,+\infty[$, la primitive $F$ de $f(x)=\dfrac{x^3-2x^2+1}{x^2}$ telle que $F(1)=0$ est :`, type: "qcm", options: [r`$F(x)=\dfrac{x^2}{2}-2x+\dfrac{1}{x}+\dfrac52$`, r`$F(x)=\dfrac{x^2}{2}-2x-\dfrac{1}{x}+\dfrac72$`, r`$F(x)=x^2-2x-\dfrac{1}{x}+\dfrac52$`, r`$F(x)=\dfrac{x^2}{2}-2x-\dfrac{1}{x}+\dfrac52$`], answer: { type: "qcm", correct: [3] }, difficulty: 4 },
    { title: r`Primitive d'un quotient évaluée en e`, prompt: r`Soit $F$ la primitive sur $]0\,;\,+\infty[$ de $f(x)=\dfrac{x^3+2x^2-1}{x}$ telle que $F(1)=\dfrac13$. Calculer $F(e)$, arrondi à $10^{-2}$ près.`, type: "numeric", answer: { type: "numeric", value: 12.08, tolerance: 0.005 }, difficulty: 4 },
    { title: r`Primitives du tableau usuel`, prompt: r`Quelles affirmations sont vraies ?`, type: "multi", options: [r`Sur $]0\,;\,+\infty[$, une primitive de $x\mapsto x^{-3}$ est $x\mapsto -\dfrac{1}{2x^2}$.`, r`Sur $]0\,;\,+\infty[$, une primitive de $x\mapsto \dfrac{1}{x^2}+\dfrac{1}{x}$ est $x\mapsto -\dfrac{1}{x}+\ln x$.`, r`Sur $\mathbb{R}$, une primitive de $x\mapsto \cos x$ est $x\mapsto -\sin x$.`, r`Sur $\mathbb{R}$, les primitives de $x\mapsto e^x$ sont $x\mapsto e^x+k$, $k\in\mathbb{R}$.`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 4 },
    { title: r`Primitive d'un quotient de degré trois`, prompt: r`Déterminer l'expression de la primitive $F$ sur $]0\,;\,+\infty[$ de $f(x)=\dfrac{2x^3-x+3}{x}$ telle que $F(1)=0$.`, type: "expression", answer: { type: "expression", expected: "2x^3/3-x+3ln(x)+1/3", variable: "x" }, difficulty: 4 },
    { title: r`Dérivée de x au carré sur 2 fois ln x`, prompt: r`Sur $]0\,;\,+\infty[$, la fonction $F(x)=\dfrac{x^2}{2}\ln x-\dfrac{x^2}{4}$ est une primitive de :`, type: "qcm", options: [r`$x\mapsto x\ln x+\dfrac{x}{2}$`, r`$x\mapsto x\ln x$`, r`$x\mapsto \ln x$`, r`$x\mapsto x\ln x-x$`], answer: { type: "qcm", correct: [1] }, difficulty: 5 },
    { title: r`Primitive de x ln x vérifiant F(1) = 0`, prompt: r`Soit $f(x)=x\ln x$ définie sur $]0\,;\,+\infty[$. On cherche une primitive de $f$ de la forme $G(x)=\dfrac{x^2}{2}\ln x+ax^2$, puis on note $F$ la primitive de $f$ telle que $F(1)=0$. Calculer $F(e)$, arrondi à $10^{-3}$ près.`, type: "numeric", answer: { type: "numeric", value: 2.097, tolerance: 0.001 }, difficulty: 5 },
    { title: r`Primitive de ln x moins 1 sur x au carré`, prompt: r`Soit $F$ la primitive sur $]0\,;\,+\infty[$ de $f(x)=\ln x-\dfrac{1}{x^2}$ telle que $F(1)=0$. Alors pour tout $x>0$ :`, type: "qcm", options: [r`$F(x)=x\ln x-x+\dfrac{1}{x}+1$`, r`$F(x)=x\ln x+x+\dfrac{1}{x}$`, r`$F(x)=x\ln x-x+\dfrac{1}{x}$`, r`$F(x)=x\ln x-x-\dfrac{1}{x}$`], answer: { type: "qcm", correct: [2] }, difficulty: 6 },
    { title: r`Primitive de logarithme vérifiant F(1) = 0`, prompt: r`Soit $F$ la primitive sur $]0\,;\,+\infty[$ de $f(x)=\ln x$ telle que $F(1)=0$. Que vaut $F(e)$ ?`, type: "short", answer: { type: "short", accepted: ["1"] }, difficulty: 6 },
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
  "tle-primitives-composees-s0": [
    { title: r`Dérivée d'une composée`, prompt: r`Soit $u$ dérivable sur un intervalle $I$ et $v$ dérivable sur un intervalle contenant $u(I)$. La dérivée de la fonction $x\mapsto v(u(x))$ est :`, type: "qcm", options: [r`$x\mapsto v'(u(x))$`, r`$x\mapsto v'(u(x))\times u'(x)$`, r`$x\mapsto v'(x)\times u'(x)$`, r`$x\mapsto v'(x)\times u'(x)+v(u(x))$`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Primitive de 2x(x^2+1)^3 vérifiant F(0) = 0`, prompt: r`Soit $F$ la primitive sur $\mathbb{R}$ de $f(x)=2x(x^2+1)^3$ telle que $F(0)=0$. Calculer $F(1)$.`, type: "numeric", answer: { type: "numeric", value: 3.75 }, difficulty: 1 },
    { title: r`Dérivée d'une puissance composée`, prompt: r`Soit $F(x)=\dfrac{(x^2+3)^3}{3}$ définie sur $\mathbb{R}$. Que vaut $F'(1)$ ?`, type: "short", answer: { type: "short", accepted: ["32"] }, difficulty: 1 },
    { title: r`Primitive de 3x^2(x^3+2)^4`, prompt: r`Donner l'expression d'une primitive $F$ sur $\mathbb{R}$ de $f(x)=3x^2(x^3+2)^4$ (sans constante).`, type: "expression", answer: { type: "expression", expected: "(x^3+2)^5/5", variable: "x" }, difficulty: 1 },
    { title: r`Primitive de (2x+3)(x^2+3x-1)^2`, prompt: r`Parmi les fonctions suivantes, laquelle est une primitive sur $\mathbb{R}$ de $f(x)=(2x+3)(x^2+3x-1)^2$ ?`, type: "qcm", options: [r`$x\mapsto \dfrac{(x^2+3x-1)^3}{3}$`, r`$x\mapsto 2(x^2+3x-1)^3$`, r`$x\mapsto (x^2+3x-1)^3$`, r`$x\mapsto \dfrac{(x^2+3x-1)^2(2x+3)}{2}$`], answer: { type: "qcm", correct: [0] }, difficulty: 2 },
    { title: r`Primitive de 2x(x^2-4)^3 vérifiant F(0) = 0`, prompt: r`Soit $F$ la primitive sur $\mathbb{R}$ de $f(x)=2x(x^2-4)^3$ telle que $F(0)=0$. Calculer $F(1)$.`, type: "numeric", answer: { type: "numeric", value: -43.75 }, difficulty: 2 },
    { title: r`Primitives de 2x(x^2+5)^2`, prompt: r`Quelles fonctions sont des primitives sur $\mathbb{R}$ de $f(x)=2x(x^2+5)^2$ ?`, type: "multi", options: [r`$x\mapsto \dfrac{(x^2+5)^3}{3}$`, r`$x\mapsto \dfrac{(x^2+5)^3}{3}-7$`, r`$x\mapsto \dfrac{(x^2+5)^3}{2}$`, r`$x\mapsto (x^2+5)^3$`], answer: { type: "multi", correct: [0, 1] }, difficulty: 2 },
    { title: r`Primitive de 3x^2(x^3-1)^2 vérifiant F(0) = 0`, prompt: r`Déterminer l'expression de la primitive $F$ sur $\mathbb{R}$ de $f(x)=3x^2(x^3-1)^2$ telle que $F(0)=0$.`, type: "expression", answer: { type: "expression", expected: "(x^3-1)^3/3+1/3", variable: "x" }, difficulty: 2 },
    { title: r`Primitive de (x+1)(x^2+2x+3)^3 vérifiant F(0) = 0`, prompt: r`La primitive $F$ sur $\mathbb{R}$ de $f(x)=(x+1)(x^2+2x+3)^3$ telle que $F(0)=0$ est :`, type: "qcm", options: [r`$F(x)=\dfrac{(x^2+2x+3)^4}{4}-\dfrac{81}{4}$`, r`$F(x)=\dfrac{(x^2+2x+3)^4}{8}+\dfrac{81}{8}$`, r`$F(x)=\dfrac{(x^2+2x+3)^4}{8}-\dfrac{81}{8}$`, r`$F(x)=\dfrac{(x^2+2x+3)^4}{8}$`], answer: { type: "qcm", correct: [2] }, difficulty: 3 },
    { title: r`Primitive de (2x+4)(x^2+4x-1)^3 vérifiant F(0) = 1`, prompt: r`Soit $F$ la primitive sur $\mathbb{R}$ de $f(x)=(2x+4)(x^2+4x-1)^3$ telle que $F(0)=1$. Calculer $F(1)$.`, type: "numeric", answer: { type: "numeric", value: 64.75 }, difficulty: 3 },
    { title: r`Reconnaître la forme v'(u) fois u'`, prompt: r`Quelles affirmations sont vraies ?`, type: "multi", options: [r`Si $f(x)=v'(u(x))\times u'(x)$ sur un intervalle $I$, alors $x\mapsto v(u(x))$ est une primitive de $f$ sur $I$.`, r`Pour $f(x)=2x(x^2+1)^3$ sur $\mathbb{R}$, on peut poser $u(x)=x^2+1$ et $v(X)=\dfrac{X^4}{4}$.`, r`La fonction $x\mapsto (x^2+1)^4$ est une primitive sur $\mathbb{R}$ de $x\mapsto 2x(x^2+1)^3$.`, r`Les primitives sur $\mathbb{R}$ de $x\mapsto 2x(x^2+1)^3$ sont $x\mapsto \dfrac{(x^2+1)^4}{4}+k$, $k\in\mathbb{R}$.`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 3 },
    { title: r`Primitive de (2x+1)(x^2+x+2)^4 vérifiant F(0) = 0`, prompt: r`Déterminer l'expression de la primitive $F$ sur $\mathbb{R}$ de $f(x)=(2x+1)(x^2+x+2)^4$ telle que $F(0)=0$.`, type: "expression", answer: { type: "expression", expected: "(x^2+x+2)^5/5-32/5", variable: "x" }, difficulty: 3 },
    { title: r`Primitive de x^2(x^3+1)^2 vérifiant F(0) = 0`, prompt: r`Soit $F$ la primitive sur $\mathbb{R}$ de $f(x)=x^2(x^3+1)^2$ telle que $F(0)=0$. Alors pour tout réel $x$ :`, type: "qcm", options: [r`$F(x)=\dfrac{(x^3+1)^3}{3}-\dfrac13$`, r`$F(x)=\dfrac{(x^3+1)^3}{9}+\dfrac19$`, r`$F(x)=\dfrac{(x^3+1)^3}{3}$`, r`$F(x)=\dfrac{(x^3+1)^3}{9}-\dfrac19$`], answer: { type: "qcm", correct: [3] }, difficulty: 4 },
    { title: r`Primitive de x^2(x^3-2)^4 vérifiant F(0) = 0`, prompt: r`Soit $F$ la primitive sur $\mathbb{R}$ de $f(x)=x^2(x^3-2)^4$ telle que $F(0)=0$. Calculer $F(1)$, arrondi à $10^{-3}$ près.`, type: "numeric", answer: { type: "numeric", value: 2.067, tolerance: 0.001 }, difficulty: 4 },
    { title: r`Reconnaître ou non une forme composée`, prompt: r`Quelles affirmations sont vraies ?`, type: "multi", options: [r`La fonction $x\mapsto \dfrac{(x^2+3)^4}{8}$ est une primitive sur $\mathbb{R}$ de $x\mapsto x(x^2+3)^3$.`, r`La fonction $x\mapsto \dfrac{(2x+1)^5}{5}$ est une primitive sur $\mathbb{R}$ de $x\mapsto (2x+1)^4$.`, r`Si $u$ est dérivable sur $I$ et $v$ dérivable sur un intervalle contenant $u(I)$, alors $x\mapsto v(u(x))$ est dérivable sur $I$ et a pour dérivée $x\mapsto v'(u(x))\times u'(x)$.`, r`La fonction $x\mapsto (x^2+x)^3$ est une primitive sur $\mathbb{R}$ de $x\mapsto 3(2x+1)(x^2+x)^2$.`], answer: { type: "multi", correct: [0, 2, 3] }, difficulty: 4 },
    { title: r`Primitive de (x+2)(x^2+4x+1)^3 vérifiant F(0) = 0`, prompt: r`Déterminer l'expression de la primitive $F$ sur $\mathbb{R}$ de $f(x)=(x+2)(x^2+4x+1)^3$ telle que $F(0)=0$.`, type: "expression", answer: { type: "expression", expected: "(x^2+4x+1)^4/8-1/8", variable: "x" }, difficulty: 4 },
    { title: r`Dérivée de (x^3+3x)^4 sur 12`, prompt: r`Pour tout réel $x$, on pose $F(x)=\dfrac{(x^3+3x)^4}{12}$. La dérivée $F'(x)$ est égale à :`, type: "qcm", options: [r`$(x^2+1)(x^3+3x)^4$`, r`$(x^2+1)(x^3+3x)^3$`, r`$\dfrac{(x^2+1)(x^3+3x)^3}{3}$`, r`$12(x^2+1)(x^3+3x)^3$`], answer: { type: "qcm", correct: [1] }, difficulty: 5 },
    { title: r`Primitive de (x^2+1)(x^3+3x+2)^2 vérifiant F(0) = 0`, prompt: r`Soit $F$ la primitive sur $\mathbb{R}$ de $f(x)=(x^2+1)(x^3+3x+2)^2$ telle que $F(0)=0$. Calculer $F(1)$, arrondi à $10^{-3}$ près.`, type: "numeric", answer: { type: "numeric", value: 23.111, tolerance: 0.001 }, difficulty: 5 },
    { title: r`Paramètre d'une primitive composée`, prompt: r`Soit $F_a(x)=a(x^2+3x+5)^4$. La fonction $F_a$ est une primitive sur $\mathbb{R}$ de $f(x)=(2x+3)(x^2+3x+5)^3$ si et seulement si :`, type: "qcm", options: [r`$a=4$`, r`$a=1$`, r`$a=\dfrac14$`, r`Aucune valeur de $a$ ne convient`], answer: { type: "qcm", correct: [2] }, difficulty: 6 },
    { title: r`Primitive de (x^2-2x)(x^3-3x^2+1)^3 vérifiant F(0) = 0`, prompt: r`Soit $F$ la primitive sur $\mathbb{R}$ de $f(x)=(x^2-2x)(x^3-3x^2+1)^3$ telle que $F(0)=0$. Que vaut $F(1)$ ?`, type: "short", answer: { type: "short", accepted: ["0"] }, difficulty: 6 },
  ],
  "tle-primitives-composees-s1": [
    { title: r`Primitive de u' fois u puissance n`, prompt: r`Pour tout entier relatif $n\ne-1$ et toute fonction $u$ dérivable sur un intervalle $I$, une primitive de $x\mapsto u'(x)u(x)^n$ est :`, type: "qcm", options: [r`$x\mapsto \dfrac{u(x)^{n+1}}{n+1}$`, r`$x\mapsto \dfrac{u(x)^n}{n}$`, r`$x\mapsto u(x)^{n+1}$`, r`$x\mapsto (n+1)\,u'(x)\,u(x)^{n+1}$`], answer: { type: "qcm", correct: [0] }, difficulty: 1 },
    { title: r`Primitive de (3x^2+2)(x^3+2x)^5 vérifiant F(0) = 0`, prompt: r`Soit $F$ la primitive sur $\mathbb{R}$ de $f(x)=(3x^2+2)(x^3+2x)^5$ telle que $F(0)=0$. Calculer $F(1)$.`, type: "numeric", answer: { type: "numeric", value: 121.5 }, difficulty: 1 },
    { title: r`Dérivée d'un logarithme composé`, prompt: r`Soit $F(x)=\ln(x^2+3x+1)$ définie sur $]0\,;\,+\infty[$. Que vaut $F'(1)$ ?`, type: "short", answer: { type: "short", accepted: ["1"] }, difficulty: 1 },
    { title: r`Primitive de 2x sur racine de x au carré moins 1`, prompt: r`Donner l'expression d'une primitive $F$ sur $]1\,;\,+\infty[$ de $f(x)=\dfrac{2x}{\sqrt{x^2-1}}$ (sans constante).`, type: "expression", answer: { type: "expression", expected: "2sqrt(x^2-1)", variable: "x" }, difficulty: 1 },
    { title: r`Primitive de 2x sur (x^2+1)^2`, prompt: r`Sur $\mathbb{R}$, une primitive de $f(x)=\dfrac{2x}{(x^2+1)^2}$ est :`, type: "qcm", options: [r`$x\mapsto \dfrac{1}{x^2+1}$`, r`$x\mapsto -\dfrac{1}{x^2+1}$`, r`$x\mapsto \dfrac{2}{x^2+1}$`, r`$x\mapsto -\dfrac{2}{(x^2+1)^3}$`], answer: { type: "qcm", correct: [1] }, difficulty: 2 },
    { title: r`Primitive de (2x+3) sur (x^2+3x+1) vérifiant F(1) = 0`, prompt: r`Soit $F$ la primitive sur $]0\,;\,+\infty[$ de $f(x)=\dfrac{2x+3}{x^2+3x+1}$ telle que $F(1)=0$. Calculer $F(2)$, arrondi à $10^{-3}$ près.`, type: "numeric", answer: { type: "numeric", value: 0.788, tolerance: 0.001 }, difficulty: 2 },
    { title: r`Primitives de 3x au carré sur x au cube moins 1`, prompt: r`Sur $]1\,;\,+\infty[$, quelles fonctions sont des primitives de $f(x)=\dfrac{3x^2}{x^3-1}$ ?`, type: "multi", options: [r`$x\mapsto \ln(x^3-1)$`, r`$x\mapsto \ln(x^3-1)+4$`, r`$x\mapsto 3\ln(x^3-1)$`, r`$x\mapsto \ln(2(x^3-1))$`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 2 },
    { title: r`Primitive de (2x-4) sur (x^2-4x+5) vérifiant F(2) = 0`, prompt: r`Déterminer l'expression de la primitive $F$ sur $\mathbb{R}$ de $f(x)=\dfrac{2x-4}{x^2-4x+5}$ telle que $F(2)=0$.`, type: "expression", answer: { type: "expression", expected: "ln(x^2-4x+5)", variable: "x" }, difficulty: 2 },
    { title: r`Primitive de (2x+1) sur (x^2+x+3) vérifiant F(1) = 0`, prompt: r`Sur $]0\,;\,+\infty[$, la primitive $F$ de $f(x)=\dfrac{2x+1}{x^2+x+3}$ telle que $F(1)=0$ est :`, type: "qcm", options: [r`$F(x)=\ln(x^2+x+3)+5$`, r`$F(x)=\ln(x^2+x+3)$`, r`$F(x)=\ln\dfrac{x^2+x+3}{5}$`, r`$F(x)=\ln\left(\dfrac{x^2+x+3}{3}\right)$`], answer: { type: "qcm", correct: [2] }, difficulty: 3 },
    { title: r`Primitive de 2x sur (x^2-4) vérifiant F(3) = 0`, prompt: r`Soit $F$ la primitive sur $]2\,;\,+\infty[$ de $f(x)=\dfrac{2x}{x^2-4}$ telle que $F(3)=0$. Calculer $F(5)$, arrondi à $10^{-3}$ près.`, type: "numeric", answer: { type: "numeric", value: 1.435, tolerance: 0.001 }, difficulty: 3 },
    { title: r`Reconnaître u' sur u, u' sur u au carré et u' sur racine de u`, prompt: r`Quelles affirmations sont vraies ?`, type: "multi", options: [r`Sur $]1\,;\,+\infty[$, les primitives de $x\mapsto \dfrac{1}{\sqrt{x-1}}$ sont $x\mapsto 2\sqrt{x-1}+k$, $k\in\mathbb{R}$.`, r`Sur $]0\,;\,+\infty[$, une primitive de $x\mapsto \dfrac{2x}{x^2+1}$ est $x\mapsto \ln(x^2+1)$.`, r`Sur $]1\,;\,+\infty[$, une primitive de $x\mapsto \dfrac{3x^2}{(x^3-1)^2}$ est $x\mapsto -\dfrac{1}{x^3-1}$.`, r`Sur $\mathbb{R}$, une primitive de $x\mapsto \dfrac{2x}{(x^2+1)^2}$ est $x\mapsto \dfrac{1}{x^2+1}$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 3 },
    { title: r`Primitive de (2x+1) sur (x^2+x) vérifiant F(1) = 0`, prompt: r`Déterminer l'expression de la primitive $F$ sur $]0\,;\,+\infty[$ de $f(x)=\dfrac{2x+1}{x^2+x}$ telle que $F(1)=0$.`, type: "expression", answer: { type: "expression", expected: "ln((x^2+x)/2)", variable: "x" }, difficulty: 3 },
    { title: r`Primitive de 2x sur (x^2+1)^2 vérifiant F(1) = 1/2`, prompt: r`Sur $\mathbb{R}$, la primitive $F$ de $f(x)=\dfrac{2x}{(x^2+1)^2}$ telle que $F(1)=\dfrac12$ est :`, type: "qcm", options: [r`$F(x)=-\dfrac{1}{x^2+1}+\dfrac32$`, r`$F(x)=\dfrac{1}{x^2+1}+1$`, r`$F(x)=\dfrac{x^2}{x^2+1}+\dfrac12$`, r`$F(x)=\dfrac{x^2}{x^2+1}$`], answer: { type: "qcm", correct: [3] }, difficulty: 4 },
    { title: r`Primitive de (3x^2+2x) sur (x^3+x^2+1) vérifiant F(1) = 0`, prompt: r`Soit $F$ la primitive sur $]0\,;\,+\infty[$ de $f(x)=\dfrac{3x^2+2x}{x^3+x^2+1}$ telle que $F(1)=0$. Calculer $F(2)$, arrondi à $10^{-3}$ près.`, type: "numeric", answer: { type: "numeric", value: 1.466, tolerance: 0.001 }, difficulty: 4 },
    { title: r`Formes composées avec logarithme et racine carrée`, prompt: r`Quelles affirmations sont vraies ?`, type: "multi", options: [r`Sur $]2\,;\,+\infty[$, une primitive de $x\mapsto \dfrac{2x}{x^2-4}$ est $x\mapsto \ln(x^2-4)$.`, r`Sur $]0\,;\,+\infty[$, les primitives de $x\mapsto \dfrac{2x}{(x^2+1)^2}$ sont $x\mapsto -\dfrac{1}{x^2+1}+k$, $k\in\mathbb{R}$.`, r`Sur $]1\,;\,+\infty[$, une primitive de $x\mapsto \dfrac{1}{\sqrt{x-1}}$ est $x\mapsto \sqrt{x-1}$.`, r`Sur $]0\,;\,+\infty[$, une primitive de $x\mapsto \dfrac{2x+1}{x^2+x}$ est $x\mapsto \ln(x^2+x)$.`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 4 },
    { title: r`Primitive de 3x au carré sur (x au cube moins 1) au carré`, prompt: r`Déterminer l'expression de la primitive $F$ sur $]1\,;\,+\infty[$ de $f(x)=\dfrac{3x^2}{(x^3-1)^2}$ telle que $F(2)=0$.`, type: "expression", answer: { type: "expression", expected: "-1/(x^3-1)+1/7", variable: "x" }, difficulty: 4 },
    { title: r`Dérivée de ln((x-1)/(x+1))`, prompt: r`Sur $]1\,;\,+\infty[$, la dérivée de $F(x)=\ln\left(\dfrac{x-1}{x+1}\right)$ est égale à :`, type: "qcm", options: [r`$\dfrac{2}{x^2+1}$`, r`$\dfrac{2}{x^2-1}$`, r`$\dfrac{2x}{x^2-1}$`, r`$\dfrac{-2}{x^2-1}$`], answer: { type: "qcm", correct: [1] }, difficulty: 5 },
    { title: r`Primitive de (x^2+1) sur racine de x au cube plus 3x plus 1`, prompt: r`Soit $F$ la primitive sur $]0\,;\,+\infty[$ de $f(x)=\dfrac{x^2+1}{\sqrt{x^3+3x+1}}$ telle que $F(0)=0$. Calculer $F(2)$, arrondi à $10^{-3}$ près.`, type: "numeric", answer: { type: "numeric", value: 1.915, tolerance: 0.001 }, difficulty: 5 },
    { title: r`Paramètre d'une primitive avec racine carrée`, prompt: r`Soit $F_a(x)=a\sqrt{x^2+2x+5}$. La fonction $F_a$ est une primitive sur $\mathbb{R}$ de $f(x)=\dfrac{x+1}{\sqrt{x^2+2x+5}}$ si et seulement si :`, type: "qcm", options: [r`$a=2$`, r`$a=\dfrac12$`, r`$a=1$`, r`Aucune valeur de $a$ ne convient`], answer: { type: "qcm", correct: [2] }, difficulty: 6 },
    { title: r`Primitive de (ln x)^3 sur x vérifiant F(1) = 0`, prompt: r`Soit $F$ la primitive sur $]0\,;\,+\infty[$ de $f(x)=\dfrac{(\ln x)^3}{x}$ telle que $F(1)=0$. Que vaut $F(e^2)$ ?`, type: "short", answer: { type: "short", accepted: ["4"] }, difficulty: 6 },
  ],
  "tle-primitives-composees-s2": [
    { title: r`Primitive de u' fois e puissance u`, prompt: r`Pour $u$ dérivable sur un intervalle $I$, une primitive de $x\mapsto u'(x)e^{u(x)}$ sur $I$ est :`, type: "qcm", options: [r`$x\mapsto e^{u(x)}$`, r`$x\mapsto u(x)e^{u(x)}$`, r`$x\mapsto e^{u'(x)}$`, r`$x\mapsto u'(x)e^{u(x)}$`], answer: { type: "qcm", correct: [0] }, difficulty: 1 },
    { title: r`Primitive de 2x e^{x^2} vérifiant F(0) = 1`, prompt: r`Soit $F$ la primitive sur $\mathbb{R}$ de $f(x)=2x\,e^{x^2}$ telle que $F(0)=1$. Calculer $F(1)$, arrondi à $10^{-3}$ près.`, type: "numeric", answer: { type: "numeric", value: 2.718, tolerance: 0.001 }, difficulty: 1 },
    { title: r`Dérivée de sinus de x au carré plus x`, prompt: r`Soit $F(x)=\sin(x^2+x)$ définie sur $\mathbb{R}$. Que vaut $F'(0)$ ?`, type: "short", answer: { type: "short", accepted: ["1"] }, difficulty: 1 },
    { title: r`Primitive de (2x+1)cos(x^2+x)`, prompt: r`Donner l'expression d'une primitive $F$ sur $\mathbb{R}$ de $f(x)=(2x+1)\cos(x^2+x)$ (sans constante).`, type: "expression", answer: { type: "expression", expected: "sin(x^2+x)", variable: "x" }, difficulty: 1 },
    { title: r`Primitive de sin x e^{cos x}`, prompt: r`Parmi les fonctions suivantes, laquelle est une primitive sur $\mathbb{R}$ de $f(x)=\sin x\,e^{\cos x}$ ?`, type: "qcm", options: [r`$x\mapsto e^{\cos x}$`, r`$x\mapsto -e^{\cos x}$`, r`$x\mapsto e^{-\cos x}$`, r`$x\mapsto -\cos x\,e^{\cos x}$`], answer: { type: "qcm", correct: [1] }, difficulty: 2 },
    { title: r`Primitive de sin x cos^3 x vérifiant F(0) = 2`, prompt: r`Soit $F$ la primitive sur $\mathbb{R}$ de $f(x)=\sin x\cos^3 x$ telle que $F(0)=2$. Calculer $F\left(\dfrac{\pi}{2}\right)$.`, type: "numeric", answer: { type: "numeric", value: 2.25 }, difficulty: 2 },
    { title: r`Primitives de (2x+1)e^{x^2+x}`, prompt: r`Quelles fonctions sont des primitives sur $\mathbb{R}$ de $f(x)=(2x+1)e^{x^2+x}$ ?`, type: "multi", options: [r`$x\mapsto e^{x^2+x}$`, r`$x\mapsto e^{x^2+x}-3$`, r`$x\mapsto \dfrac{e^{x^2+x}}{2}$`, r`$x\mapsto (2x+1)e^{x^2+x}$`], answer: { type: "multi", correct: [0, 1] }, difficulty: 2 },
    { title: r`Primitive de 3x^2 cos(x^3) vérifiant F(0) = 0`, prompt: r`Déterminer l'expression de la primitive $F$ sur $\mathbb{R}$ de $f(x)=3x^2\cos(x^3)$ telle que $F(0)=0$.`, type: "expression", answer: { type: "expression", expected: "sin(x^3)", variable: "x" }, difficulty: 2 },
    { title: r`Primitive de cos(3x-1) vérifiant F(1/3) = 0`, prompt: r`La primitive $F$ sur $\mathbb{R}$ de $f(x)=\cos(3x-1)$ telle que $F\left(\dfrac13\right)=0$ est :`, type: "qcm", options: [r`$F(x)=3\sin(3x-1)$`, r`$F(x)=\sin(3x-1)$`, r`$F(x)=\dfrac13\sin(3x-1)$`, r`$F(x)=\dfrac13\sin(3x-1)+\dfrac13$`], answer: { type: "qcm", correct: [2] }, difficulty: 3 },
    { title: r`Primitive de x e^{x^2} vérifiant F(0) = 0`, prompt: r`Soit $F$ la primitive sur $\mathbb{R}$ de $f(x)=x\,e^{x^2}$ telle que $F(0)=0$. Calculer $F(1)$, arrondi à $10^{-3}$ près.`, type: "numeric", answer: { type: "numeric", value: 0.859, tolerance: 0.001 }, difficulty: 3 },
    { title: r`Reconnaître les formes composées trigonométriques et exponentielles`, prompt: r`Quelles affirmations sont vraies ?`, type: "multi", options: [r`Sur $\mathbb{R}$, une primitive de $x\mapsto e^x\sin(e^x)$ est $x\mapsto -\cos(e^x)$.`, r`Sur $\mathbb{R}$, une primitive de $x\mapsto x\cos(x^2+1)$ est $x\mapsto \dfrac12\sin(x^2+1)$.`, r`Sur $\mathbb{R}$, les primitives de $x\mapsto \sin x\cos^2 x$ sont $x\mapsto -\dfrac{\cos^3 x}{3}+k$, $k\in\mathbb{R}$.`, r`Sur $\mathbb{R}$, une primitive de $x\mapsto \sin x\,e^{\cos x}$ est $x\mapsto e^{\cos x}$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 3 },
    { title: r`Primitive de sin x e^{cos x} vérifiant F(0) = 0`, prompt: r`Déterminer l'expression de la primitive $F$ sur $\mathbb{R}$ de $f(x)=\sin x\,e^{\cos x}$ telle que $F(0)=0$.`, type: "expression", answer: { type: "expression", expected: "exp(1)-exp(cos(x))", variable: "x" }, difficulty: 3 },
    { title: r`Primitive de cos x e^{sin x} vérifiant F(0) = 0`, prompt: r`Sur $\mathbb{R}$, la primitive $F$ de $f(x)=\cos x\,e^{\sin x}$ telle que $F(0)=0$ est :`, type: "qcm", options: [r`$F(x)=e^{\sin x}+1$`, r`$F(x)=\sin x\,e^{\sin x}-1$`, r`$F(x)=e^{\cos x}-e$`, r`$F(x)=e^{\sin x}-1$`], answer: { type: "qcm", correct: [3] }, difficulty: 4 },
    { title: r`Primitive de sin(ln x) sur x vérifiant F(1) = 0`, prompt: r`Soit $F$ la primitive sur $]0\,;\,+\infty[$ de $f(x)=\dfrac{\sin(\ln x)}{x}$ telle que $F(1)=0$. Calculer $F(e)$, arrondi à $10^{-3}$ près.`, type: "numeric", answer: { type: "numeric", value: 0.46, tolerance: 0.001 }, difficulty: 4 },
    { title: r`Formes composées avec sinus, cosinus et exponentielle`, prompt: r`Quelles affirmations sont vraies ?`, type: "multi", options: [r`Sur $\mathbb{R}$, la fonction $x\mapsto -\cos(x^2)$ est une primitive de $x\mapsto 2x\sin(x^2)$.`, r`Sur $\mathbb{R}$, la fonction $x\mapsto e^{\sin x}$ est une primitive de $x\mapsto \cos x\,e^{\sin x}$.`, r`Sur $\mathbb{R}$, la fonction $x\mapsto \sin(x^2)$ est une primitive de $x\mapsto \cos(x^2)$.`, r`Sur $\mathbb{R}$, les primitives de $x\mapsto \sin^3 x\cos x$ sont $x\mapsto \dfrac{\sin^4 x}{4}+k$, $k\in\mathbb{R}$.`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 4 },
    { title: r`Primitive de cos(2x)e^{sin(2x)} vérifiant F(0) = 0`, prompt: r`Déterminer l'expression de la primitive $F$ sur $\mathbb{R}$ de $f(x)=\cos(2x)e^{\sin(2x)}$ telle que $F(0)=0$.`, type: "expression", answer: { type: "expression", expected: "exp(sin(2x))/2-1/2", variable: "x" }, difficulty: 4 },
    { title: r`Dérivée de e puissance cosinus carré`, prompt: r`Sur $\mathbb{R}$, la dérivée de $F(x)=e^{\cos^2 x}$ est égale à :`, type: "qcm", options: [r`$\sin(2x)\,e^{\cos^2 x}$`, r`$-\sin(2x)\,e^{\cos^2 x}$`, r`$-2\sin x\,e^{\cos^2 x}$`, r`$-2\sin(2x)\,e^{\cos^2 x}$`], answer: { type: "qcm", correct: [1] }, difficulty: 5 },
    { title: r`Primitive de x sin(x^2) e^{cos(x^2)} vérifiant F(0) = 0`, prompt: r`Soit $F$ la primitive sur $\mathbb{R}$ de $f(x)=x\sin(x^2)e^{\cos(x^2)}$ telle que $F(0)=0$. Calculer $F\left(\sqrt{\dfrac{\pi}{2}}\right)$, arrondi à $10^{-3}$ près.`, type: "numeric", answer: { type: "numeric", value: 0.859, tolerance: 0.001 }, difficulty: 5 },
    { title: r`Primitive de sin x e^{cos x} évaluée en pi`, prompt: r`Soit $F$ la primitive sur $\mathbb{R}$ de $f(x)=\sin x\,e^{\cos x}$ telle que $F(0)=0$. La valeur exacte de $F(\pi)$ est :`, type: "qcm", options: [r`$e+\dfrac{1}{e}$`, r`$1-e$`, r`$e-\dfrac{1}{e}$`, r`$e^{-1}-e$`], answer: { type: "qcm", correct: [2] }, difficulty: 6 },
    { title: r`Primitive de cos(ln x) sur x vérifiant F(1) = 0`, prompt: r`Soit $F$ la primitive sur $]0\,;\,+\infty[$ de $f(x)=\dfrac{\cos(\ln x)}{x}$ telle que $F(1)=0$. Que vaut $F\left(e^{\pi/2}\right)$ ?`, type: "short", answer: { type: "short", accepted: ["1"] }, difficulty: 6 },
  ],
  "tle-primitives-composees-s3": [
    { title: r`Primitive de cos(2x)`, prompt: r`Sur $\mathbb{R}$, une primitive de $f(x)=\cos(2x)$ est :`, type: "qcm", options: [r`$x\mapsto \dfrac12\sin(2x)$`, r`$x\mapsto 2\sin(2x)$`, r`$x\mapsto -\dfrac12\sin(2x)$`, r`$x\mapsto \sin(2x)$`], answer: { type: "qcm", correct: [0] }, difficulty: 1 },
    { title: r`Primitive de (2x+1)^3 vérifiant F(0) = 0`, prompt: r`Soit $F$ la primitive sur $\mathbb{R}$ de $f(x)=(2x+1)^3$ telle que $F(0)=0$. Calculer $F(1)$.`, type: "numeric", answer: { type: "numeric", value: 10 }, difficulty: 1 },
    { title: r`Primitive de cos(2x) évaluée en pi sur 4`, prompt: r`Soit $F$ la primitive sur $\mathbb{R}$ de $f(x)=\cos(2x)$ telle que $F(0)=0$. Que vaut $F\left(\dfrac{\pi}{4}\right)$ ?`, type: "short", answer: { type: "short", accepted: ["1/2"] }, difficulty: 1 },
    { title: r`Primitive de (3x+1)^2`, prompt: r`Donner l'expression d'une primitive $F$ sur $\mathbb{R}$ de $f(x)=(3x+1)^2$ (sans constante).`, type: "expression", answer: { type: "expression", expected: "(3x+1)^3/9", variable: "x" }, difficulty: 1 },
    { title: r`Primitive de 1 sur (3x+1) au carré`, prompt: r`Sur $\left]-\dfrac13\,;\,+\infty\right[$, une primitive de $f(x)=\dfrac{1}{(3x+1)^2}$ est :`, type: "qcm", options: [r`$x\mapsto -\dfrac{1}{3x+1}+\dfrac13$`, r`$x\mapsto -\dfrac{1}{3(3x+1)}$`, r`$x\mapsto \dfrac{1}{3(3x+1)}$`, r`$x\mapsto -\dfrac{1}{3}\ln(3x+1)$`], answer: { type: "qcm", correct: [1] }, difficulty: 2 },
    { title: r`Primitive de 3 sur (5x+2) vérifiant F(0) = 0`, prompt: r`Soit $F$ la primitive sur $\left]-\dfrac25\,;\,+\infty\right[$ de $f(x)=\dfrac{3}{5x+2}$ telle que $F(0)=0$. Calculer $F(1)$, arrondi à $10^{-3}$ près.`, type: "numeric", answer: { type: "numeric", value: 0.752, tolerance: 0.001 }, difficulty: 2 },
    { title: r`Primitives de 5x(x^2+1)^4`, prompt: r`Quelles fonctions sont des primitives sur $\mathbb{R}$ de $f(x)=5x(x^2+1)^4$ ?`, type: "multi", options: [r`$x\mapsto \dfrac{(x^2+1)^5}{2}$`, r`$x\mapsto \dfrac{(x^2+1)^5}{2}-3$`, r`$x\mapsto \dfrac{(x^2+1)^5}{10}$`, r`$x\mapsto \dfrac{(x^2+1)^5}{2}+\dfrac12$`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 2 },
    { title: r`Primitive de x e^{x^2+1} vérifiant F(0) = 0`, prompt: r`Déterminer l'expression de la primitive $F$ sur $\mathbb{R}$ de $f(x)=x\,e^{x^2+1}$ telle que $F(0)=0$.`, type: "expression", answer: { type: "expression", expected: "(exp(x^2+1)-exp(1))/2", variable: "x" }, difficulty: 2 },
    { title: r`Primitive de 3 sur (5x+2) vérifiant F(0) = 0`, prompt: r`Sur $\left]-\dfrac25\,;\,+\infty\right[$, la primitive $F$ de $f(x)=\dfrac{3}{5x+2}$ telle que $F(0)=0$ est :`, type: "qcm", options: [r`$F(x)=\dfrac35\ln(5x+2)-\dfrac35\ln 2$`, r`$F(x)=\dfrac35\ln(5x+2)+\dfrac35\ln 2+1$`, r`$F(x)=5\ln(5x+2)-\dfrac35\ln 2$`, r`$F(x)=\dfrac35\ln(5x+2)$`], answer: { type: "qcm", correct: [0] }, difficulty: 3 },
    { title: r`Primitive de x cos(x^2) vérifiant F(0) = 0`, prompt: r`Soit $F$ la primitive sur $\mathbb{R}$ de $f(x)=x\cos(x^2)$ telle que $F(0)=0$. Calculer $F\left(\sqrt{\dfrac{\pi}{3}}\right)$, arrondi à $10^{-3}$ près.`, type: "numeric", answer: { type: "numeric", value: 0.433, tolerance: 0.001 }, difficulty: 3 },
    { title: r`Reconnaître les ajustements de constantes`, prompt: r`Quelles affirmations sont vraies ?`, type: "multi", options: [r`Une primitive sur $\mathbb{R}$ de $x\mapsto \cos(2x)$ est $x\mapsto \dfrac12\sin(2x)$.`, r`Une primitive sur $\mathbb{R}$ de $x\mapsto (2x+1)^3$ est $x\mapsto \dfrac{(2x+1)^4}{4}$.`, r`Sur $\left]-\dfrac13\,;\,+\infty\right[$, une primitive de $x\mapsto \dfrac{1}{(3x+1)^2}$ est $x\mapsto -\dfrac{1}{3(3x+1)}$.`, r`La fonction $x\mapsto \sin(x^2)$ n'est pas de la forme $x\mapsto v'(u(x))\times u'(x)$ avec $u(x)=x^2$, car il manque le facteur $u'(x)=2x$.`], answer: { type: "multi", correct: [0, 2, 3] }, difficulty: 3 },
    { title: r`Primitive de 4 sur (2x+1)^3 vérifiant F(0) = 0`, prompt: r`Sur $\left]-\dfrac12\,;\,+\infty\right[$, la primitive $F$ de $f(x)=\dfrac{4}{(2x+1)^3}$ telle que $F(0)=0$ est :`, type: "qcm", options: [r`$F(x)=1-\dfrac{1}{4(2x+1)^2}$`, r`$F(x)=1+\dfrac{1}{(2x+1)^2}$`, r`$F(x)=1-\dfrac{1}{(2x+1)^2}$`, r`$F(x)=1-\dfrac{2}{(2x+1)^2}$`], answer: { type: "qcm", correct: [2] }, difficulty: 3 },
    { title: r`Primitive de x sur (x^2+1) vérifiant F(1) = 0`, prompt: r`Soit $F$ la primitive sur $\mathbb{R}$ de $f(x)=\dfrac{x}{x^2+1}$ telle que $F(1)=0$. Calculer $F(3)$, arrondi à $10^{-3}$ près.`, type: "numeric", answer: { type: "numeric", value: 0.805, tolerance: 0.001 }, difficulty: 4 },
    { title: r`Primitive de x e^{2x^2+1} vérifiant F(0) = 0`, prompt: r`Déterminer l'expression de la primitive $F$ sur $\mathbb{R}$ de $f(x)=x\,e^{2x^2+1}$ telle que $F(0)=0$.`, type: "expression", answer: { type: "expression", expected: "(exp(2x^2+1)-exp(1))/4", variable: "x" }, difficulty: 4 },
    { title: r`Vérifier des primitives avec ajustement`, prompt: r`Quelles affirmations sont vraies ?`, type: "multi", options: [r`Une primitive sur $\mathbb{R}$ de $x\mapsto (2x+1)^3$ est $x\mapsto \dfrac{(2x+1)^4}{8}$.`, r`Une primitive sur $\mathbb{R}$ de $x\mapsto \cos(2x)$ est $x\mapsto \dfrac12\sin(2x)$.`, r`Une primitive sur $\mathbb{R}$ de $x\mapsto \sin x\,e^{\cos x}$ est $x\mapsto e^{\cos x}$.`, r`Sur $]0\,;\,+\infty[$, une primitive de $x\mapsto \dfrac{3}{5x+2}$ est $x\mapsto \dfrac35\ln(5x+2)$.`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 4 },
    { title: r`Primitive de x sur (x^2+1)^2 vérifiant F(0) = 0`, prompt: r`Déterminer l'expression de la primitive $F$ sur $\mathbb{R}$ de $f(x)=\dfrac{x}{(x^2+1)^2}$ telle que $F(0)=0$.`, type: "expression", answer: { type: "expression", expected: "1/2-1/(2(x^2+1))", variable: "x" }, difficulty: 4 },
    { title: r`Primitive de (ln x)^2 sur x vérifiant F(1) = 0`, prompt: r`Sur $]0\,;\,+\infty[$, la primitive $F$ de $f(x)=\dfrac{(\ln x)^2}{x}$ telle que $F(1)=0$ est :`, type: "qcm", options: [r`$\dfrac{(\ln x)^2}{2}$`, r`$\dfrac{(\ln x)^3}{6}$`, r`$\dfrac{(\ln x)^3}{3}+\dfrac13$`, r`$\dfrac{(\ln x)^3}{3}$`], answer: { type: "qcm", correct: [3] }, difficulty: 5 },
    { title: r`Primitive de 1 sur x(1+ln x)^2 vérifiant F(1) = 0`, prompt: r`Soit $F$ la primitive sur $]1\,;\,+\infty[$ de $f(x)=\dfrac{1}{x(1+\ln x)^2}$ telle que $F(1)=0$. Calculer $F(e^2)$, arrondi à $10^{-3}$ près.`, type: "numeric", answer: { type: "numeric", value: 0.667, tolerance: 0.001 }, difficulty: 5 },
    { title: r`Primitive de x sur racine de x^2+1 vérifiant F(0) = 1`, prompt: r`Sur $\mathbb{R}$, la primitive $F$ de $f(x)=\dfrac{x}{\sqrt{x^2+1}}$ telle que $F(0)=1$ est :`, type: "qcm", options: [r`$F(x)=\dfrac12\sqrt{x^2+1}+\dfrac12$`, r`$F(x)=2\sqrt{x^2+1}-1$`, r`$F(x)=\sqrt{x^2+1}$`, r`$F(x)=\dfrac12\sqrt{x^2+1}$`], answer: { type: "qcm", correct: [2] }, difficulty: 6 },
    { title: r`Primitive de 1 sur x(ln x)^3 vérifiant F(e) = 0`, prompt: r`Soit $F$ la primitive sur $]1\,;\,+\infty[$ de $f(x)=\dfrac{1}{x(\ln x)^3}$ telle que $F(e)=0$. Que vaut $F(e^2)$ ?`, type: "short", answer: { type: "short", accepted: ["3/8"] }, difficulty: 6 },
  ],
  "tle-primitives-methodes-s0": [
    { title: r`Dérivée de x ln x moins x`, prompt: r`Sur $]0\,;\,+\infty[$, on pose $F(x)=x\ln x-x$. Que vaut $F'(x)$ ?`, type: "qcm", options: [r`$\ln x-2$`, r`$\ln x$`, r`$x\ln x$`, r`$\ln x+1$`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Dérivée de (x^2+1)e^x en 0`, prompt: r`Sur $\mathbb{R}$, on pose $F(x)=(x^2+1)e^x$. Calculer $F'(0)$.`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 1 },
    { title: r`Dérivée de (x-1)/(x+1) en 0`, prompt: r`Sur $]-1\,;\,+\infty[$, on pose $F(x)=\dfrac{x-1}{x+1}$. Que vaut $F'(0)$ ?`, type: "short", answer: { type: "short", accepted: ["2"] }, difficulty: 1 },
    { title: r`Dérivée de 2 racine de 3x+1`, prompt: r`Sur $\left]-\dfrac13\,;\,+\infty\right[$, on pose $F(x)=2\sqrt{3x+1}$. Donner l'expression de $F'(x)$.`, type: "expression", answer: { type: "expression", expected: "3/sqrt(3x+1)", variable: "x" }, difficulty: 1 },
    { title: r`Dérivée de x e^x`, prompt: r`Sur $\mathbb{R}$, on pose $F(x)=xe^x$. Alors $F'(x)$ est égale à :`, type: "qcm", options: [r`$xe^x$`, r`$e^x$`, r`$(x-1)e^x$`, r`$(x+1)e^x$`], answer: { type: "qcm", correct: [3] }, difficulty: 2 },
    { title: r`Dérivée de (x^2-1)e^x en 1`, prompt: r`Sur $\mathbb{R}$, on pose $F(x)=(x^2-1)e^x$. Calculer $F'(1)$, arrondi à $10^{-3}$ près.`, type: "numeric", answer: { type: "numeric", value: 5.437, tolerance: 0.001 }, difficulty: 2 },
    { title: r`Primitives du logarithme`, prompt: r`Quelles fonctions sont des primitives de $f(x)=\ln x$ sur $]0\,;\,+\infty[$ ?`, type: "multi", options: [r`$x\mapsto x\ln x-x$`, r`$x\mapsto x\ln x-x+3$`, r`$x\mapsto x\ln x$`, r`$x\mapsto x\ln x-x-5$`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 2 },
    { title: r`Dérivée simplifiée de (x-1)/(x+1)`, prompt: r`Sur $]-1\,;\,+\infty[$, on pose $F(x)=\dfrac{x-1}{x+1}$. Donner l'expression simplifiée de $F'(x)$.`, type: "expression", answer: { type: "expression", expected: "2/(x+1)^2", variable: "x" }, difficulty: 2 },
    { title: r`Primitive reconnue en dérivant`, prompt: r`Sur $\mathbb{R}$, on pose $F(x)=(x^2+1)e^x$. Alors $F$ est une primitive de :`, type: "qcm", options: [r`$x\mapsto (x^2+1)e^x$`, r`$x\mapsto (x+1)^2e^x$`, r`$x\mapsto 2xe^x$`, r`$x\mapsto (x-1)^2e^x$`], answer: { type: "qcm", correct: [1] }, difficulty: 3 },
    { title: r`Dérivée de x^2 ln x en e`, prompt: r`Sur $]0\,;\,+\infty[$, on pose $F(x)=x^2\ln x$. Calculer $F'(e)$, arrondi à $10^{-3}$ près.`, type: "numeric", answer: { type: "numeric", value: 8.155, tolerance: 0.001 }, difficulty: 3 },
    { title: r`Vérifier des dérivées`, prompt: r`Quelles affirmations sont vraies ?`, type: "multi", options: [r`Sur $\mathbb{R}$, $F(x)=(x^2-1)e^x$ a pour dérivée $F'(x)=(x^2+2x-1)e^x$.`, r`Sur $]0\,;\,+\infty[$, $F(x)=x\ln x-x$ a pour dérivée $F'(x)=\ln x+1$.`, r`Sur $]-1\,;\,+\infty[$, la fonction $F(x)=\dfrac{2}{x+1}$ a pour dérivée $-\dfrac{2}{(x+1)^2}$.`, r`Si $F'(x)=2f(x)$ sur $I$, alors $\dfrac12F$ est une primitive de $f$ sur $I$.`], answer: { type: "multi", correct: [0, 2, 3] }, difficulty: 3 },
    { title: r`Dérivée de 2 racine de 3x+1 parmi quatre expressions`, prompt: r`Sur $\left]-\dfrac13\,;\,+\infty\right[$, on pose $F(x)=2\sqrt{3x+1}$. Alors $F'(x)$ est égale à :`, type: "qcm", options: [r`$\dfrac{3}{\sqrt{3x+1}}$`, r`$\dfrac{6}{\sqrt{3x+1}}$`, r`$\dfrac{1}{\sqrt{3x+1}}$`, r`$\dfrac{3}{2\sqrt{3x+1}}$`], answer: { type: "qcm", correct: [0] }, difficulty: 3 },
    { title: r`Dérivée de x sur (x^2+1) en 2`, prompt: r`Sur $\mathbb{R}$, on pose $F(x)=\dfrac{x}{x^2+1}$. Calculer $F'(2)$.`, type: "numeric", answer: { type: "numeric", value: -0.12 }, difficulty: 4 },
    { title: r`Dérivée de x^2 ln x moins x^2 sur 2`, prompt: r`Sur $]0\,;\,+\infty[$, on pose $F(x)=x^2\ln x-\dfrac{x^2}{2}$. Donner l'expression simplifiée de $F'(x)$.`, type: "expression", answer: { type: "expression", expected: "2x*ln(x)", variable: "x" }, difficulty: 4 },
    { title: r`Reconnaître des primitives par dérivation`, prompt: r`Quelles affirmations sont vraies ?`, type: "multi", options: [r`Sur $\mathbb{R}$, $F(x)=xe^x$ est une primitive de $f(x)=(x+1)e^x$.`, r`Sur $]0\,;\,+\infty[$, $F(x)=x^2\ln x-\dfrac{x^2}{2}$ a pour dérivée $2x\ln x$.`, r`Sur $]0\,;\,+\infty[$, $F(x)=x\ln x-x$ est une primitive de $f(x)=\ln x$.`, r`Sur $\mathbb{R}$, $F(x)=\dfrac{x}{x^2+1}$ a pour dérivée $\dfrac{1}{(x^2+1)^2}$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 4 },
    { title: r`Dérivée de x sur (x^2+1)`, prompt: r`Sur $\mathbb{R}$, on pose $F(x)=\dfrac{x}{x^2+1}$. Alors $F'(x)$ est égale à :`, type: "qcm", options: [r`$\dfrac{x^2-1}{(x^2+1)^2}$`, r`$\dfrac{1}{(x^2+1)^2}$`, r`$\dfrac{1-x^2}{(x^2+1)^2}$`, r`$\dfrac{1-x^2}{x^2+1}$`], answer: { type: "qcm", correct: [2] }, difficulty: 4 },
    { title: r`Dérivée de (x^2-3x+3)e^x en 2`, prompt: r`Sur $\mathbb{R}$, on pose $F(x)=(x^2-3x+3)e^x$. Calculer $F'(2)$, arrondi à $10^{-3}$ près.`, type: "numeric", answer: { type: "numeric", value: 14.778, tolerance: 0.001 }, difficulty: 5 },
    { title: r`Dérivée de ln x sur x en 1`, prompt: r`Sur $]0\,;\,+\infty[$, on pose $F(x)=\dfrac{\ln x}{x}$. Que vaut $F'(1)$ ?`, type: "short", answer: { type: "short", accepted: ["1"] }, difficulty: 5 },
    { title: r`Dérivée de e^x sur (x^2+1)`, prompt: r`Sur $\mathbb{R}$, on pose $F(x)=\dfrac{e^x}{x^2+1}$. Alors $F'(x)$ est égale à :`, type: "qcm", options: [r`$\dfrac{e^x(x+1)^2}{(x^2+1)^2}$`, r`$\dfrac{e^x(x^2-1)}{(x^2+1)^2}$`, r`$\dfrac{e^x}{(x^2+1)^2}$`, r`$\dfrac{e^x(x-1)^2}{(x^2+1)^2}$`], answer: { type: "qcm", correct: [3] }, difficulty: 6 },
    { title: r`Dérivée de x(ln x)^2-2x ln x+2x`, prompt: r`Sur $]0\,;\,+\infty[$, on pose $F(x)=x(\ln x)^2-2x\ln x+2x$. Donner l'expression simplifiée de $F'(x)$.`, type: "expression", answer: { type: "expression", expected: "ln(x)^2", variable: "x" }, difficulty: 6 },
  ],
  "tle-primitives-methodes-s1": [
    { title: r`Primitive d'une somme`, prompt: r`Sur $]-1\,;\,+\infty[$, une primitive de $f(x)=(2x+1)^3+\dfrac{1}{x+1}$ est :`, type: "qcm", options: [r`$x\mapsto \dfrac{(2x+1)^4}{8}+\ln(x+1)$`, r`$x\mapsto \dfrac{(2x+1)^4}{4}+\ln(x+1)$`, r`$x\mapsto \dfrac{(2x+1)^4}{8}+\dfrac{1}{(x+1)^2}$`, r`$x\mapsto 8(2x+1)^4+\ln(x+1)$`], answer: { type: "qcm", correct: [0] }, difficulty: 1 },
    { title: r`Primitive de e^{3x+1} vérifiant F(0) = 0`, prompt: r`Soit $F$ la primitive sur $\mathbb{R}$ de $f(x)=e^{3x+1}$ telle que $F(0)=0$. Calculer $F(1)$, arrondi à $10^{-3}$ près.`, type: "numeric", answer: { type: "numeric", value: 17.293, tolerance: 0.001 }, difficulty: 1 },
    { title: r`Primitive de sin(2x) évaluée en pi sur 2`, prompt: r`Soit $F$ la primitive sur $\mathbb{R}$ de $f(x)=\sin(2x)$ telle que $F(0)=0$. Que vaut $F\left(\dfrac{\pi}{2}\right)$ ?`, type: "short", answer: { type: "short", accepted: ["1"] }, difficulty: 1 },
    { title: r`Primitive de e^{3x+1}`, prompt: r`Donner l'expression d'une primitive $F$ sur $\mathbb{R}$ de $f(x)=e^{3x+1}$ (sans constante).`, type: "expression", answer: { type: "expression", expected: "exp(3x+1)/3", variable: "x" }, difficulty: 1 },
    { title: r`Primitive de sin(4x) plus 2 cos(4x)`, prompt: r`Sur $\mathbb{R}$, une primitive de $f(x)=\sin(4x)+2\cos(4x)$ est :`, type: "qcm", options: [r`$x\mapsto \dfrac{1}{4}\cos(4x)+\dfrac{1}{2}\sin(4x)$`, r`$x\mapsto -\dfrac14\cos(4x)+\dfrac12\sin(4x)$`, r`$x\mapsto -4\cos(4x)+2\sin(4x)$`, r`$x\mapsto -\dfrac14\cos(4x)-\dfrac12\sin(4x)$`], answer: { type: "qcm", correct: [1] }, difficulty: 2 },
    { title: r`Primitive de (x^2-1) sur x^2 vérifiant F(1) = 0`, prompt: r`Soit $F$ la primitive sur $]0\,;\,+\infty[$ de $f(x)=\dfrac{x^2-1}{x^2}$ telle que $F(1)=0$. Calculer $F(2)$.`, type: "numeric", answer: { type: "numeric", value: 0.5 }, difficulty: 2 },
    { title: r`Choisir la bonne forme`, prompt: r`Quelles affirmations sont vraies ?`, type: "multi", options: [r`Sur $\mathbb{R}$, une primitive de $x\mapsto e^{3x+1}$ est $x\mapsto \dfrac13e^{3x+1}$.`, r`Sur $\mathbb{R}$, une primitive de $x\mapsto (2x+1)^3$ est $x\mapsto \dfrac{(2x+1)^4}{8}$.`, r`Sur $\mathbb{R}$, une primitive de $x\mapsto \sin(4x)$ est $x\mapsto \dfrac14\cos(4x)$.`, r`Sur $\mathbb{R}$, une primitive de $x\mapsto xe^x$ s'obtient par intégration par parties et vaut $x\mapsto (x-1)e^x$.`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 2 },
    { title: r`Primitive d'une somme de deux termes`, prompt: r`Sur $]-1\,;\,+\infty[$, donner l'expression d'une primitive $F$ de $f(x)=(2x+1)^3+\dfrac{1}{x+1}$ (sans constante).`, type: "expression", answer: { type: "expression", expected: "(2x+1)^4/8+ln(x+1)", variable: "x" }, difficulty: 2 },
    { title: r`Primitive de e^{-2x+1}`, prompt: r`Sur $\mathbb{R}$, une primitive de $f(x)=e^{-2x+1}$ est :`, type: "qcm", options: [r`$x\mapsto 2e^{-2x+1}$`, r`$x\mapsto -\dfrac{1}{2}e^{2x+1}$`, r`$x\mapsto -2e^{-2x+1}$`, r`$x\mapsto -\dfrac12 e^{-2x+1}$`], answer: { type: "qcm", correct: [3] }, difficulty: 3 },
    { title: r`Primitive de e^{-2x+1} vérifiant F(0) = 0`, prompt: r`Soit $F$ la primitive sur $\mathbb{R}$ de $f(x)=e^{-2x+1}$ telle que $F(0)=0$. Calculer $F(1)$, arrondi à $10^{-4}$ près.`, type: "numeric", answer: { type: "numeric", value: 1.1752, tolerance: 0.0001 }, difficulty: 3 },
    { title: r`Formes adaptées et formes impossibles`, prompt: r`Quelles affirmations sont vraies ?`, type: "multi", options: [r`Sur $\mathbb{R}$, une primitive de $x\mapsto \sin x\cos x$ est $x\mapsto -\dfrac12\cos^2 x$.`, r`Sur $\mathbb{R}$, une primitive de $x\mapsto x\sin x$ est $x\mapsto -x\cos x+\sin x$.`, r`Sur $\mathbb{R}$, la fonction $x\mapsto e^{x^2}$ n'a pas de primitive exprimable à l'aide des fonctions usuelles.`, r`Sur $]0\,;\,+\infty[$, une primitive de $x\mapsto x\ln x$ est $x\mapsto \dfrac{x^2}{2}\ln x$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 3 },
    { title: r`Choisir la forme pour (x^2-1) sur x^2`, prompt: r`Sur $]0\,;\,+\infty[$, on pose $f(x)=\dfrac{x^2-1}{x^2}$. Quelle forme est la plus adaptée pour primitiver $f$ ?`, type: "qcm", options: [r`$f(x)=1-\dfrac{1}{x^2}$, d'où $F(x)=x+\dfrac{1}{x}$`, r`$f(x)=1-\dfrac{1}{x^2}$, d'où $F(x)=x-\dfrac{1}{x}$`, r`$f(x)=\dfrac{u'}{u^2}$ avec $u(x)=x^2$, d'où $F(x)=-\dfrac{1}{x^2}$`, r`$f(x)=1+\dfrac{1}{x^2}$, d'où $F(x)=x-\dfrac{1}{x}$`], answer: { type: "qcm", correct: [0] }, difficulty: 3 },
    { title: r`Primitive de x sin x évaluée en pi`, prompt: r`Soit $F$ la primitive sur $\mathbb{R}$ de $f(x)=x\sin x$ telle que $F(0)=0$. Calculer $F(\pi)$, arrondi à $10^{-3}$ près.`, type: "numeric", answer: { type: "numeric", value: 3.142, tolerance: 0.001 }, difficulty: 4 },
    { title: r`Primitive de sin(4x) plus 2 cos(4x) vérifiant F(0) = 0`, prompt: r`Déterminer l'expression de la primitive $F$ sur $\mathbb{R}$ de $f(x)=\sin(4x)+2\cos(4x)$ telle que $F(0)=0$.`, type: "expression", answer: { type: "expression", expected: "-cos(4x)/4+sin(4x)/2+1/4", variable: "x" }, difficulty: 4 },
    { title: r`Reconnaître des primitives adaptées`, prompt: r`Quelles affirmations sont vraies ?`, type: "multi", options: [r`Sur $\mathbb{R}$, une primitive de $x\mapsto e^{-2x+1}$ est $x\mapsto -\dfrac12e^{-2x+1}$.`, r`Sur $\mathbb{R}$, une primitive de $x\mapsto \sin(4x)+2\cos(4x)$ est $x\mapsto -\dfrac14\cos(4x)+\dfrac12\sin(4x)$.`, r`Sur $]0\,;\,+\infty[$, une primitive de $x\mapsto x\ln x$ est $x\mapsto \dfrac{x^2}{2}\ln x-\dfrac{x^2}{4}$.`, r`Sur $\mathbb{R}$, la fonction $x\mapsto e^{x^2}$ admet une primitive exprimable avec les fonctions usuelles.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 4 },
    { title: r`Primitive de ln x sur x vérifiant F(1) = 1`, prompt: r`Sur $]0\,;\,+\infty[$, la primitive $F$ de $f(x)=\dfrac{\ln x}{x}$ telle que $F(1)=1$ est :`, type: "qcm", options: [r`$F(x)=\dfrac{(\ln x)^2}{2}$`, r`$F(x)=1-(\ln x)^2$`, r`$F(x)=\dfrac{(\ln x)^3}{3}+\ln x$`, r`$F(x)=\dfrac{(\ln x)^2}{2}+1$`], answer: { type: "qcm", correct: [3] }, difficulty: 4 },
    { title: r`Primitive de x e^x vérifiant F(0) = 0`, prompt: r`Soit $F$ la primitive sur $\mathbb{R}$ de $f(x)=xe^x$ telle que $F(0)=0$. Calculer $F(2)$, arrondi à $10^{-3}$ près.`, type: "numeric", answer: { type: "numeric", value: 8.389, tolerance: 0.001 }, difficulty: 5 },
    { title: r`Primitive de sin x cos x évaluée en pi sur 3`, prompt: r`Soit $F$ la primitive sur $\mathbb{R}$ de $f(x)=\sin x\cos x$ telle que $F(0)=0$. Que vaut $F\left(\dfrac{\pi}{3}\right)$ ?`, type: "short", answer: { type: "short", accepted: ["3/8"] }, difficulty: 5 },
    { title: r`Primitive de x e^x parmi quatre fonctions`, prompt: r`Sur $\mathbb{R}$, on considère $f(x)=xe^x$. Laquelle de ces fonctions est une primitive de $f$ sur $\mathbb{R}$ ?`, type: "qcm", options: [r`$x\mapsto xe^x$`, r`$x\mapsto (x+1)e^x$`, r`$x\mapsto (x-1)e^x$`, r`$x\mapsto \dfrac{x^2}{2}e^x$`], answer: { type: "qcm", correct: [2] }, difficulty: 6 },
    { title: r`Primitive de x sin x vérifiant F(0) = 0`, prompt: r`Déterminer l'expression de la primitive $F$ sur $\mathbb{R}$ de $f(x)=x\sin x$ telle que $F(0)=0$.`, type: "expression", answer: { type: "expression", expected: "-x*cos(x)+sin(x)", variable: "x" }, difficulty: 6 },
  ],
  "tle-primitives-methodes-s2": [
    { title: r`Primitive de 2x+1 vérifiant F(0) = 3`, prompt: r`Sur $\mathbb{R}$, la primitive $F$ de $f(x)=2x+1$ telle que $F(0)=3$ est :`, type: "qcm", options: [r`$F(x)=x^2+x$`, r`$F(x)=x^2+x+3$`, r`$F(x)=x^2+x-3$`, r`$F(x)=2x^2+x+3$`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Primitive de e^{2x} vérifiant F(0) = 3`, prompt: r`Soit $F$ la primitive sur $\mathbb{R}$ de $f(x)=e^{2x}$ telle que $F(0)=3$. Calculer $F(1)$, arrondi à $10^{-3}$ près.`, type: "numeric", answer: { type: "numeric", value: 6.195, tolerance: 0.001 }, difficulty: 1 },
    { title: r`Primitive de sinus nulle en 0`, prompt: r`Soit $F$ la primitive sur $\mathbb{R}$ de $f(x)=\sin x$ qui s'annule en $0$. Que vaut $F(\pi)$ ?`, type: "short", answer: { type: "short", accepted: ["2"] }, difficulty: 1 },
    { title: r`Primitive de 1 sur x vérifiant F(e) = 2`, prompt: r`Sur $]0\,;\,+\infty[$, déterminer l'expression de la primitive $F$ de $f(x)=\dfrac{1}{x}$ telle que $F(e)=2$.`, type: "expression", answer: { type: "expression", expected: "ln(x)+1", variable: "x" }, difficulty: 1 },
    { title: r`Primitive de x(x^2+1)^2 vérifiant F(1) = 1`, prompt: r`Sur $\mathbb{R}$, la primitive $F$ de $f(x)=x(x^2+1)^2$ telle que $F(1)=1$ est :`, type: "qcm", options: [r`$F(x)=\dfrac{(x^2+1)^3}{6}-\dfrac13$`, r`$F(x)=\dfrac{(x^2+1)^3}{6}$`, r`$F(x)=\dfrac{(x^2+1)^3}{6}+\dfrac{1}{3}$`, r`$F(x)=\dfrac{(x^2+1)^3}{2}-\dfrac13$`], answer: { type: "qcm", correct: [0] }, difficulty: 2 },
    { title: r`Primitive de 2 sur x vérifiant F(1) = 1`, prompt: r`Soit $F$ la primitive sur $]0\,;\,+\infty[$ de $f(x)=\dfrac{2}{x}$ telle que $F(1)=1$. Calculer $F(e)$.`, type: "numeric", answer: { type: "numeric", value: 3 }, difficulty: 2 },
    { title: r`Primitives avec condition initiale`, prompt: r`Quelles affirmations sont vraies ?`, type: "multi", options: [r`Sur $\mathbb{R}$, la primitive de $x\mapsto 2x+1$ telle que $F(0)=3$ est $F(x)=x^2+x+3$.`, r`Sur $]0\,;\,+\infty[$, la primitive de $x\mapsto \dfrac{1}{x}$ telle que $F(e)=2$ est $F(x)=\ln x+1$.`, r`Sur $\mathbb{R}$, la primitive de $x\mapsto e^{2x}$ telle que $F(0)=3$ est $F(x)=\dfrac12e^{2x}+3$.`, r`Sur $\mathbb{R}$, la primitive de $x\mapsto \sin x$ qui s'annule en $0$ est $F(x)=1-\cos x$.`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 2 },
    { title: r`Primitive de e^{2x} vérifiant F(0) = 3`, prompt: r`Sur $\mathbb{R}$, déterminer l'expression de la primitive $F$ de $f(x)=e^{2x}$ telle que $F(0)=3$.`, type: "expression", answer: { type: "expression", expected: "exp(2x)/2+5/2", variable: "x" }, difficulty: 2 },
    { title: r`Primitive de cos(3x) vérifiant F(pi/6) = 1`, prompt: r`Sur $\mathbb{R}$, la primitive $F$ de $f(x)=\cos(3x)$ telle que $F\left(\dfrac{\pi}{6}\right)=1$ est :`, type: "qcm", options: [r`$F(x)=\dfrac13\sin(3x)+\dfrac23$`, r`$F(x)=\dfrac13\sin(3x)-\dfrac{2}{3}$`, r`$F(x)=\sin(3x)+\dfrac23$`, r`$F(x)=-\dfrac13\cos(3x)+\dfrac23$`], answer: { type: "qcm", correct: [0] }, difficulty: 3 },
    { title: r`Primitive de (2x+1)^3 vérifiant F(0) = 1`, prompt: r`Soit $F$ la primitive sur $\mathbb{R}$ de $f(x)=(2x+1)^3$ telle que $F(0)=1$. Calculer $F(1)$.`, type: "numeric", answer: { type: "numeric", value: 11 }, difficulty: 3 },
    { title: r`Vérifier des primitives avec condition initiale`, prompt: r`Quelles affirmations sont vraies ?`, type: "multi", options: [r`Sur $\mathbb{R}$, la primitive de $x\mapsto \cos(3x)$ telle que $F\left(\dfrac{\pi}{6}\right)=1$ est $F(x)=\dfrac13\sin(3x)+\dfrac23$.`, r`Sur $\mathbb{R}$, la primitive de $x\mapsto x(x^2+1)^2$ telle que $F(1)=1$ est $F(x)=\dfrac{(x^2+1)^3}{6}-\dfrac13$.`, r`Sur $\mathbb{R}$, la primitive de $x\mapsto (2x+1)^3$ telle que $F(0)=1$ est $F(x)=\dfrac{(2x+1)^4}{8}+1$.`, r`Sur $]0\,;\,+\infty[$, la primitive de $x\mapsto \dfrac{2}{x}$ telle que $F(1)=1$ est $F(x)=2\ln x+1$.`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 3 },
    { title: r`Primitive de 1 sur x vérifiant F(1) = 0`, prompt: r`Sur $]0\,;\,+\infty[$, la primitive $F$ de $f(x)=\dfrac{1}{x}$ telle que $F(1)=0$ est :`, type: "qcm", options: [r`$F(x)=\ln x+1$`, r`$F(x)=\ln x$`, r`$F(x)=-\dfrac{1}{x^2}$`, r`$F(x)=-\dfrac{1}{x^2}+1$`], answer: { type: "qcm", correct: [1] }, difficulty: 3 },
    { title: r`Primitive de x e^{x^2} vérifiant F(0) = 0`, prompt: r`Soit $F$ la primitive sur $\mathbb{R}$ de $f(x)=xe^{x^2}$ telle que $F(0)=0$. Calculer $F\left(\sqrt{\ln 5}\right)$.`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 4 },
    { title: r`Primitive de 2 sur x vérifiant F(racine de e) = 3`, prompt: r`Sur $]0\,;\,+\infty[$, déterminer l'expression de la primitive $F$ de $f(x)=\dfrac{2}{x}$ telle que $F\left(\sqrt{e}\right)=3$.`, type: "expression", answer: { type: "expression", expected: "2ln(x)+2", variable: "x" }, difficulty: 4 },
    { title: r`Conditions initiales : reconnaître les bonnes primitives`, prompt: r`Quelles affirmations sont vraies ?`, type: "multi", options: [r`Sur $\mathbb{R}$, la primitive de $x\mapsto e^{2x}$ telle que $F(0)=3$ est $F(x)=\dfrac12e^{2x}+\dfrac52$.`, r`Sur $\mathbb{R}$, la primitive de $x\mapsto xe^{x^2}$ telle que $F(0)=0$ est $F(x)=\dfrac12e^{x^2}-\dfrac12$.`, r`Sur $]0\,;\,+\infty[$, la primitive de $x\mapsto \dfrac{1}{x}$ telle que $F(1)=0$ est $F(x)=\ln x$.`, r`Sur $\mathbb{R}$, la primitive de $x\mapsto \sin x$ qui s'annule en $0$ est $F(x)=\cos x-1$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 4 },
    { title: r`Primitive de (2x+1)^3 vérifiant F(0) = 1 parmi quatre`, prompt: r`Sur $\mathbb{R}$, la primitive $F$ de $f(x)=(2x+1)^3$ telle que $F(0)=1$ est :`, type: "qcm", options: [r`$F(x)=\dfrac{(2x+1)^4}{8}+1$`, r`$F(x)=\dfrac{(2x+1)^4}{8}+\dfrac{1}{8}$`, r`$F(x)=\dfrac{(2x+1)^4}{4}+\dfrac{7}{8}$`, r`$F(x)=\dfrac{(2x+1)^4}{8}+\dfrac{7}{8}$`], answer: { type: "qcm", correct: [3] }, difficulty: 4 },
    { title: r`Primitive de ln x sur x vérifiant F(e) = 2`, prompt: r`Soit $F$ la primitive sur $]0\,;\,+\infty[$ de $f(x)=\dfrac{\ln x}{x}$ telle que $F(e)=2$. Calculer $F(e^2)$.`, type: "numeric", answer: { type: "numeric", value: 3.5 }, difficulty: 5 },
    { title: r`Primitive de cos(2x) vérifiant F(pi/4) = 0`, prompt: r`Soit $F$ la primitive sur $\mathbb{R}$ de $f(x)=\cos(2x)$ telle que $F\left(\dfrac{\pi}{4}\right)=0$. Que vaut $F(0)$ ?`, type: "short", answer: { type: "short", accepted: ["-1/2"] }, difficulty: 5 },
    { title: r`Primitive de x e^x vérifiant F(0) = 2`, prompt: r`Sur $\mathbb{R}$, la primitive $F$ de $f(x)=xe^x$ telle que $F(0)=2$ est :`, type: "qcm", options: [r`$F(x)=(x-1)e^x$`, r`$F(x)=(x+1)e^x+3$`, r`$F(x)=(x-1)e^x+3$`, r`$F(x)=(x-1)e^x-1$`], answer: { type: "qcm", correct: [2] }, difficulty: 6 },
    { title: r`Primitive de (ln x)^2 sur x vérifiant F(e) = 0`, prompt: r`Sur $]0\,;\,+\infty[$, déterminer l'expression de la primitive $F$ de $f(x)=\dfrac{(\ln x)^2}{x}$ telle que $F(e)=0$.`, type: "expression", answer: { type: "expression", expected: "(ln(x))^3/3-1/3", variable: "x" }, difficulty: 6 },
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
  "tle-primitives-reference-s0": [
    r`**Étape 1 — Rappeler le théorème de structure.**
Soit $F$ une primitive de $f$ sur un intervalle $I$. Si $G$ est une autre primitive de $f$ sur $I$, alors $G-F$ est dérivable sur $I$ et $(G-F)'=G'-F'=f-f=0$. Une fonction de dérivée nulle sur un intervalle est constante : il existe $k\in\mathbb{R}$ tel que $G=F+k$.
**Étape 2 — Vérifier la réciproque.**
Pour tout réel $k$, la fonction $x\mapsto F(x)+k$ est dérivable sur $I$ et sa dérivée vaut $F'(x)=f(x)$ : c'est donc aussi une primitive de $f$.
**Étape 3 — Écarter les distracteurs.**
$kF(x)$ a pour dérivée $kf(x)$, qui n'est égale à $f(x)$ que si $k=1$ ; $F(x+k)$ et $F(kx)$ ne sont pas non plus de la forme $F(x)+c$ en général.

> **Conclusion.** La bonne réponse est la proposition A : « $F(x)+k$ où $k$ est une constante réelle ».`,
    r`**Étape 1 — Déterminer la famille des primitives.**
La fonction $f(x)=2x$ est continue sur $\mathbb{R}$ et la dérivée de $x^2$ est $2x$. Les primitives de $f$ sur $\mathbb{R}$ sont donc les fonctions $F_k(x)=x^2+k$, avec $k\in\mathbb{R}$.
**Étape 2 — Utiliser la condition initiale.**
Comme $F(0)=1$, on obtient $0^2+k=1$, donc $k=1$. La primitive cherchée est $F(x)=x^2+1$.
**Étape 3 — Calculer $F(3)$ et contrôler.**
$F(3)=3^2+1=9+1=10$. On vérifie que $F'(x)=2x=f(x)$ et que $F(0)=1$ : la condition est bien respectée.

> **Conclusion.** On obtient $F(3)=\boxed{10}$.`,
    r`**Étape 1 — Trouver la famille des primitives.**
$f(x)=4x$ est continue sur $\mathbb{R}$ et $(2x^2)'=4x$, donc les primitives de $f$ sur $\mathbb{R}$ sont les fonctions $F_k(x)=2x^2+k$, $k\in\mathbb{R}$.
**Étape 2 — Déterminer $k$.**
La condition $F(1)=2$ donne $2\times1^2+k=2$, soit $2+k=2$, donc $k=0$. Ainsi $F(x)=2x^2$.
**Étape 3 — Calculer $F(0)$.**
$F(0)=2\times0^2=0$. On contrôle que $(2x^2)'=4x$ et que $F(1)=2$ : la primitive trouvée convient.

> **Conclusion.** On obtient $F(0)=\boxed{0}$, donc la réponse est « 0 ».`,
    r`**Étape 1 — Chercher une primitive de référence.**
Pour tout entier $n\ge0$, la fonction $x\mapsto\dfrac{x^{n+1}}{n+1}$ a pour dérivée $x^n$. Ici $f(x)=3x^2$, et la dérivée de $x^3$ est $3x^2$ : la fonction $x\mapsto x^3$ est donc une primitive de $f$ sur $\mathbb{R}$.
**Étape 2 — Écrire l'expression demandée.**
Les primitives de $f$ sont $x\mapsto x^3+k$. L'énoncé demande une primitive sans constante ; la plus simple est $F(x)=x^3$.
**Étape 3 — Vérifier.**
$(x^3)'=3x^2=f(x)$. Pour $x=2$, $F(2)=8$, et $F$ est bien dérivable sur $\mathbb{R}$.

> **Conclusion.** On obtient $F(x)=\boxed{x^3}$, soit $x^3$.`,
    r`**Étape 1 — Dériver la fonction proposée en B.**
$F(x)=x^2+x-5$ est une fonction polynôme, donc dérivable sur $\mathbb{R}$, et $F'(x)=2x+1$. C'est exactement $f(x)$ : la fonction $x\mapsto x^2+x-5$ est une primitive de $f$ sur $\mathbb{R}$.
**Étape 2 — Écarter les autres propositions.**
La fonction $x\mapsto 2x^2+x-1$ a pour dérivée $4x+1\ne2x+1$. La fonction $x\mapsto x^2+1$ a pour dérivée $2x$, qui diffère de $2x+1$ (il manque le $+1$). Enfin la fonction constante $x\mapsto2$ a pour dérivée $0\ne f(x)$.
**Étape 3 — Contrôler la structure.**
Toutes les primitives de $f$ sont $x\mapsto x^2+x+k$ : la proposition B correspond à $k=-5$, ce qui est cohérent.

> **Conclusion.** La bonne réponse est la proposition B : « $x^2+x-5$ ».`,
    r`**Étape 1 — Trouver la famille des primitives.**
$f(x)=3x^2-4x$ est continue sur $\mathbb{R}$. Une primitive de $3x^2$ est $x^3$ et une primitive de $-4x$ est $-2x^2$, donc les primitives de $f$ sont $F_k(x)=x^3-2x^2+k$, $k\in\mathbb{R}$.
**Étape 2 — Déterminer $k$.**
$F(1)=2$ donne $1^3-2\times1^2+k=2$, soit $1-2+k=2$, donc $k=3$. Ainsi $F(x)=x^3-2x^2+3$.
**Étape 3 — Calculer $F(2)$ et contrôler.**
$F(2)=2^3-2\times2^2+3=8-8+3=3$. On vérifie que $F'(x)=3x^2-4x=f(x)$ et que $F(1)=1-2+3=2$.

> **Conclusion.** On obtient $F(2)=\boxed{3}$.`,
    r`**Étape 1 — Identifier toutes les primitives de $f$.**
$f(x)=2x$ est continue sur $\mathbb{R}$ et $(x^2)'=2x$, donc les primitives de $f$ sur $\mathbb{R}$ sont exactement les fonctions $x\mapsto x^2+k$, $k\in\mathbb{R}$.
**Étape 2 — Vérifier les propositions A et B.**
$x\mapsto x^2$ correspond à $k=0$ : c'est bien une primitive de $f$. A est vraie. De même $x\mapsto x^2+5$ correspond à $k=5$ : B est vraie.
**Étape 3 — Vérifier les propositions C et D.**
$(x+1)^2=x^2+2x+1$ a pour dérivée $2x+2\ne2x$ : C est fausse. $x^2-3x$ a pour dérivée $2x-3\ne2x$ : D est fausse. Ces deux fonctions ne sont pas de la forme $x^2+k$.

> **Conclusion.** La proposition A est vraie et la proposition B est vraie ; la proposition C est fausse et la proposition D est fausse.`,
    r`**Étape 1 — Trouver une primitive générale.**
$f(x)=6x-2$ est continue sur $\mathbb{R}$. Une primitive de $6x$ est $3x^2$ et une primitive de $-2$ est $-2x$, donc les primitives de $f$ sont $F_k(x)=3x^2-2x+k$, $k\in\mathbb{R}$.
**Étape 2 — Utiliser $F(0)=5$.**
$F_k(0)=3\times0^2-2\times0+k=k$, donc $k=5$. L'unique primitive vérifiant la condition est $F(x)=3x^2-2x+5$.
**Étape 3 — Contrôler.**
$F'(x)=6x-2=f(x)$ et $F(0)=5$. Pour $x=1$, $F(1)=3-2+5=6$.

> **Conclusion.** On obtient $F(x)=\boxed{3x^2-2x+5}$, soit $3x^2-2x+5$.`,
    r`**Étape 1 — Rappeler le théorème d'existence.**
Toute fonction continue sur un intervalle $I$ admet au moins une primitive sur $I$. Il en existe donc une infinité, obtenues en ajoutant une constante réelle : la proposition A (« exactement une ») et la proposition C (« au plus une ») sont fausses.
**Étape 2 — Utiliser l'unicité avec condition initiale.**
Si $F$ est une primitive de $f$ sur $I$, toute primitive est $F+k$. Pour $a\in I$ et $y_0\in\mathbb{R}$, la condition $F(a)+k=y_0$ détermine $k=y_0-F(a)$ de façon unique. Il existe donc une unique primitive prenant une valeur donnée en un point donné : la proposition B est vraie.
**Étape 3 — Écarter la proposition D.**
La continuité suffit pour garantir l'existence d'une primitive ; la condition $f\ge0$ n'est pas nécessaire. Par exemple $f(x)=x$, continue et changeant de signe sur $\mathbb{R}$, admet $x\mapsto\dfrac{x^2}{2}$ comme primitive. La proposition D est fausse.

> **Conclusion.** La bonne réponse est la proposition B : « $f$ admet une unique primitive sur $I$ prenant une valeur donnée en un point de $I$ ».`,
    r`**Étape 1 — Trouver les primitives.**
$f(x)=3x^2-6x+1$ est continue sur $\mathbb{R}$. Une primitive de $3x^2$ est $x^3$, une primitive de $-6x$ est $-3x^2$ et une primitive de $1$ est $x$. Les primitives de $f$ sont donc $F_k(x)=x^3-3x^2+x+k$.
**Étape 2 — Déterminer $k$.**
$F(1)=0$ donne $1^3-3\times1^2+1+k=0$, soit $1-3+1+k=0$, c'est-à-dire $-1+k=0$, donc $k=1$. Ainsi $F(x)=x^3-3x^2+x+1$.
**Étape 3 — Calculer $F(-1)$ et contrôler.**
$F(-1)=(-1)^3-3\times(-1)^2+(-1)+1=-1-3-1+1=-4$. On vérifie que $F'(x)=3x^2-6x+1=f(x)$ et que $F(1)=0$.

> **Conclusion.** On obtient $F(-1)=\boxed{-4}$.`,
    r`**Étape 1 — Vérifier les propositions A et B.**
$F$ et $G$ sont deux primitives de $f$ sur l'intervalle $I$, donc $F$ et $G$ sont dérivables sur $I$ et $F'=G'=f$. Alors $G-F$ est dérivable sur $I$ et $(G-F)'=G'-F'=f-f=0$. Une fonction de dérivée nulle sur un intervalle est constante : $G-F$ est constante sur $I$. A est vraie. De même $(F-G)'=F'-G'=0$ : B est vraie.
**Étape 2 — Vérifier la proposition C.**
Pour tout réel $k$, la fonction $F+k$ est dérivable sur $I$ et $(F+k)'=F'=f$, donc $F+k$ est une primitive de $f$ sur $I$. C est vraie.
**Étape 3 — Vérifier la proposition D.**
$(FG)'=F'G+FG'=fG+Ff=f(F+G)$, qui n'est pas égal à $f^2$ en général (prendre par exemple $F=G=\dfrac{x^2}{2}$ pour $f(x)=x$ : $(FG)'=x^3\ne x^2$). D est fausse.

> **Conclusion.** La proposition A est vraie, la proposition B est vraie et la proposition C est vraie ; la proposition D est fausse.`,
    r`**Étape 1 — Chercher une primitive de $4x^3$.**
$f(x)=4x^3$ est continue sur $\mathbb{R}$. La dérivée de $x^4$ est $4x^3$, donc les primitives de $f$ sur $\mathbb{R}$ sont les fonctions $F_k(x)=x^4+k$, $k\in\mathbb{R}$.
**Étape 2 — Déterminer la constante.**
La condition $F(1)=3$ donne $1^4+k=3$, soit $1+k=3$, donc $k=2$. La primitive cherchée est $F(x)=x^4+2$.
**Étape 3 — Contrôler.**
$F'(x)=4x^3=f(x)$ et $F(1)=1+2=3$. Pour $x=-1$, $F(-1)=3$ également, ce qui est cohérent avec la parité de $x^4$.

> **Conclusion.** On obtient $F(x)=\boxed{x^4+2}$, soit $x^4+2$.`,
    r`**Étape 1 — Trouver la famille des primitives.**
$f(x)=x^3-x$ est une fonction polynôme, donc continue sur $\mathbb{R}$. Une primitive de $x^3$ est $\dfrac{x^4}{4}$ et une primitive de $-x$ est $-\dfrac{x^2}{2}$ ; les primitives de $f$ sont donc $F_k(x)=\dfrac{x^4}{4}-\dfrac{x^2}{2}+k$, $k\in\mathbb{R}$.
**Étape 2 — Déterminer $k$ avec $F(1)=0$.**
$F_k(1)=\dfrac14-\dfrac12+k=-\dfrac14+k$. La condition $F(1)=0$ donne $k=\dfrac14$. Ainsi $F(x)=\dfrac{x^4}{4}-\dfrac{x^2}{2}+\dfrac14$.
**Étape 3 — Contrôler et écarter les distracteurs.**
$F'(x)=x^3-x=f(x)$ et $F(1)=\dfrac14-\dfrac12+\dfrac14=0$. La proposition B donne $F(1)=-\dfrac12\ne0$, la proposition C a une dérivée $16x^3-4x\ne f(x)$, et la proposition D vérifie $F(1)=-\dfrac14\ne0$.

> **Conclusion.** La bonne réponse est la proposition A : « $F(x)=\dfrac{x^4}{4}-\dfrac{x^2}{2}+\dfrac14$ ».`,
    r`**Étape 1 — Dériver $F_a$.**
Pour tout réel $a$, $F_a(x)=ax^2+(a+1)x$ est une fonction polynôme, donc dérivable sur $\mathbb{R}$, et $F_a'(x)=2ax+(a+1)$.
**Étape 2 — Identifier les coefficients.**
On veut $F_a'(x)=6x+4$ pour tout réel $x$, c'est-à-dire $2ax+(a+1)=6x+4$. Par identification des coefficients : $2a=6$, donc $a=3$, et $a+1=4$, ce qui donne bien $a=3$ dans les deux cas.
**Étape 3 — Conclure et vérifier.**
Pour $a=3$, $F_3(x)=3x^2+4x$ et $F_3'(x)=6x+4$. Aucune autre valeur de $a$ ne convient puisque $2a=6$ impose $a=3$.

> **Conclusion.** On obtient $a=\boxed{3}$, donc la réponse est « 3 ».`,
    r`**Étape 1 — Vérifier les propositions A et B.**
Les primitives de $f(x)=2x$ sur $\mathbb{R}$ sont $F_k(x)=x^2+k$. La condition $F_k(0)=0$ donne $k=0$, donc $x\mapsto x^2$ : A est vraie. La condition $F_k(1)=1$ donne $1+k=1$, soit $k=0$, donc c'est la même fonction $x\mapsto x^2$ : B est vraie.
**Étape 2 — Vérifier la proposition C.**
Les courbes de $F_k$ et de $F_{k'}$ ont pour équations $y=x^2+k$ et $y=x^2+k'$ : on passe de l'une à l'autre par la translation de vecteur $(0\,;\,k'-k)$. C est vraie.
**Étape 3 — Vérifier la proposition D.**
Si deux primitives $F_k$ et $F_{k'}$ se coupaient en un point d'abscisse $x_0$, on aurait $x_0^2+k=x_0^2+k'$, soit $k=k'$, donc les deux fonctions seraient égales. Deux primitives distinctes de $f$ ne peuvent donc pas se couper. D est fausse.

> **Conclusion.** La proposition A est vraie, la proposition B est vraie et la proposition C est vraie ; la proposition D est fausse.`,
    r`**Étape 1 — Trouver les primitives de $f$.**
$f(x)=3x^2-2x+1$ est continue sur $\mathbb{R}$. Une primitive de $3x^2$ est $x^3$, une primitive de $-2x$ est $-x^2$ et une primitive de $1$ est $x$. Les primitives sont donc $F_k(x)=x^3-x^2+x+k$.
**Étape 2 — Utiliser $F(1)=2$.**
$F_k(1)=1^3-1^2+1+k=1+k$. La condition $1+k=2$ donne $k=1$. La primitive cherchée est $F(x)=x^3-x^2+x+1$.
**Étape 3 — Contrôler.**
$F'(x)=3x^2-2x+1=f(x)$ et $F(1)=1-1+1+1=2$. Pour $x=0$, $F(0)=1$.

> **Conclusion.** On obtient $F(x)=\boxed{x^3-x^2+x+1}$, soit $x^3-x^2+x+1$.`,
    r`**Étape 1 — Étudier l'existence d'une primitive impaire.**
Soit $F$ une primitive de $f$ sur $\mathbb{R}$. Pour tout $x$, posons $H(x)=F(-x)+F(x)$. Alors $H$ est dérivable et $H'(x)=-F'(-x)+F'(x)=-f(-x)+f(x)=0$, car $f$ est paire. Donc $H$ est constante, égale à $H(0)=2F(0)$.
**Étape 2 — Caractériser les primitives impaires.**
Si $F$ est impaire, alors $F(0)=0$, donc $H=0$ et $F(-x)=-F(x)$. Réciproquement, si $F(0)=0$, alors $H=0$ et $F$ est impaire. Or $F(0)=0$ fixe la constante de façon unique : il existe une unique primitive impaire, c'est celle qui s'annule en $0$.
**Étape 3 — Écarter les distracteurs.**
Les autres primitives sont $F+k$ avec $k\ne0$ : elles ne s'annulent pas en $0$, donc ne sont pas impaires (A et D fausses). Une primitive $F+k$ vérifie $(F+k)(-x)=F(-x)+k$ ; pour qu'elle soit paire il faudrait $F(-x)=F(x)$, ce qui est faux en général (B fausse).

> **Conclusion.** La bonne réponse est la proposition C : « Il existe une unique primitive de $f$ sur $\mathbb{R}$ qui est impaire : c'est celle qui s'annule en $0$. ».`,
    r`**Étape 1 — Déterminer $F$.**
$f(x)=2x+1$ admet pour primitives $F_k(x)=x^2+x+k$. La condition $F(0)=1$ donne $k=1$, donc $F(x)=x^2+x+1$.
**Étape 2 — Déterminer $G$.**
$G$ est une primitive de $F$ sur $\mathbb{R}$ : une primitive de $x^2$ est $\dfrac{x^3}{3}$, une primitive de $x$ est $\dfrac{x^2}{2}$ et une primitive de $1$ est $x$. Ainsi $G(x)=\dfrac{x^3}{3}+\dfrac{x^2}{2}+x+C$. La condition $G(0)=0$ donne $C=0$.
**Étape 3 — Calculer $G(1)$ et arrondir.**
$G(1)=\dfrac13+\dfrac12+1=\dfrac{2}{6}+\dfrac{3}{6}+\dfrac{6}{6}=\dfrac{11}{6}\approx1{,}833\,333$. L'arrondi à $10^{-3}$ près est $1{,}833$. On contrôle que $G'(x)=x^2+x+1=F(x)$ et que $G(0)=0$.

> **Conclusion.** On obtient $G(1)=\dfrac{11}{6}\approx\boxed{1.833}$.`,
    r`**Étape 1 — Déterminer $F$ et $G$.**
Les primitives de $f(x)=x^2$ sur $\mathbb{R}$ sont $x\mapsto\dfrac{x^3}{3}+k$. La condition $F(0)=0$ donne $F(x)=\dfrac{x^3}{3}$. La condition $G(1)=0$ donne $\dfrac13+k=0$, soit $k=-\dfrac13$, donc $G(x)=\dfrac{x^3}{3}-\dfrac13$.
**Étape 2 — Calculer la différence.**
$G(x)-F(x)=\left(\dfrac{x^3}{3}-\dfrac13\right)-\dfrac{x^3}{3}=-\dfrac13$. Cette différence est constante, ce qui est cohérent avec le fait que $G-F$ est une primitive de la fonction nulle.
**Étape 3 — Écarter les distracteurs.**
$\dfrac13$ est l'opposé du résultat ; $0$ correspondrait à $G=F$, c'est-à-dire $G(0)=0$ et non $G(1)=0$ ; $-\dfrac{1}{3}x^3$ n'est pas constant. La proposition D donne bien $-\dfrac{1}{3}$.

> **Conclusion.** La bonne réponse est la proposition D : « $-\dfrac{1}{3}$ ».`,
    r`**Étape 1 — Déterminer $F$.**
$f(x)=3x^2-2x$ admet pour primitives $F_k(x)=x^3-x^2+k$. La condition $F(1)=4$ donne $1-1+k=4$, soit $k=4$. Ainsi $F(x)=x^3-x^2+4$.
**Étape 2 — Déterminer $G$.**
$G$ est une primitive de $F$ sur $\mathbb{R}$ : une primitive de $x^3$ est $\dfrac{x^4}{4}$, une primitive de $-x^2$ est $-\dfrac{x^3}{3}$ et une primitive de $4$ est $4x$. Donc $G(x)=\dfrac{x^4}{4}-\dfrac{x^3}{3}+4x+C$. La condition $G(0)=0$ donne $C=0$.
**Étape 3 — Calculer $G(2)$ et arrondir.**
$G(2)=\dfrac{16}{4}-\dfrac{8}{3}+8=4-\dfrac83+8=12-\dfrac83=\dfrac{36-8}{3}=\dfrac{28}{3}\approx9{,}333\,333$. L'arrondi à $10^{-3}$ près est $9{,}333$. On contrôle que $G'(x)=x^3-x^2+4=F(x)$ et que $G(0)=0$.

> **Conclusion.** On obtient $G(2)=\dfrac{28}{3}\approx\boxed{9.333}$.`,
  ],
  "tle-primitives-reference-s1": [
    r`**Étape 1 — Appliquer la formule des puissances.**
Pour tout entier naturel $n$, une primitive de $x^n$ sur $\mathbb{R}$ est $\dfrac{x^{n+1}}{n+1}$. Ici $n=5$, donc une primitive de $f(x)=x^5$ est $F(x)=\dfrac{x^6}{6}$.
**Étape 2 — Vérifier par dérivation.**
$F'(x)=\dfrac{6x^5}{6}=x^5=f(x)$. La fonction $F$ est bien dérivable sur $\mathbb{R}$.
**Étape 3 — Écarter les distracteurs.**
$5x^4$ est la dérivée de $x^5$, pas une primitive ; $\dfrac{x^4}{4}$ a pour dérivée $x^3$ ; $6x^6$ a pour dérivée $36x^5\ne x^5$.

> **Conclusion.** La bonne réponse est la proposition A : « $\dfrac{x^6}{6}$ ».`,
    r`**Étape 1 — Trouver la famille des primitives.**
Sur $]0\,;\,+\infty[$, $f(x)=\dfrac{1}{x^3}=x^{-3}$. Avec $n=-3\ne-1$, une primitive est $\dfrac{x^{-2}}{-2}=-\dfrac{1}{2x^2}$. Les primitives sont donc $F_k(x)=-\dfrac{1}{2x^2}+k$.
**Étape 2 — Déterminer $k$.**
$F(1)=1$ donne $-\dfrac12+k=1$, donc $k=\dfrac32$. Ainsi $F(x)=-\dfrac{1}{2x^2}+\dfrac32$.
**Étape 3 — Calculer $F(2)$ et contrôler.**
$F(2)=-\dfrac{1}{2\times4}+\dfrac32=-\dfrac18+\dfrac{12}{8}=\dfrac{11}{8}=1{,}375$. On vérifie que $F'(x)=\dfrac{1}{x^3}$ et que $F(1)=1$.

> **Conclusion.** On obtient $F(2)=\dfrac{11}{8}=\boxed{1.375}$.`,
    r`**Étape 1 — Écrire l'équation.**
Sur $]0\,;\,+\infty[$, les primitives de $f(x)=\dfrac{1}{\sqrt{x}}$ sont $F_k(x)=2\sqrt{x}+k$. Pour $k=0$, on cherche $x>0$ tel que $2\sqrt{x}=6$.
**Étape 2 — Résoudre.**
$2\sqrt{x}=6\iff\sqrt{x}=3\iff x=3^2=9$. Comme $9>0$, la solution convient.
**Étape 3 — Vérifier.**
$2\sqrt{9}=2\times3=6$. De plus, la dérivée de $2\sqrt{x}$ est $2\times\dfrac{1}{2\sqrt{x}}=\dfrac{1}{\sqrt{x}}$, ce qui confirme que $2\sqrt{x}$ est bien une primitive de $f$.

> **Conclusion.** On obtient $x=\boxed{9}$, donc la réponse est « 9 ».`,
    r`**Étape 1 — Appliquer la formule.**
Pour $n=7$, une primitive de $x^7$ sur $\mathbb{R}$ est $\dfrac{x^{7+1}}{7+1}=\dfrac{x^8}{8}$.
**Étape 2 — Écrire l'expression demandée.**
L'énoncé demande une primitive sans constante : on peut choisir $F(x)=\dfrac{x^8}{8}$. Les autres primitives sont $x\mapsto\dfrac{x^8}{8}+k$.
**Étape 3 — Vérifier.**
$F'(x)=\dfrac{8x^7}{8}=x^7=f(x)$. Pour $x=1$, $F(1)=\dfrac18$, et pour $x=-1$, $F(-1)=\dfrac18$ : la fonction $F$ est paire.

> **Conclusion.** On obtient $F(x)=\boxed{x^8/8}$, soit $x^8/8$.`,
    r`**Étape 1 — Dériver la fonction proposée en B.**
Sur $]0\,;\,+\infty[$, $F(x)=-\dfrac{1}{x}$ est dérivable et $F'(x)=\dfrac{1}{x^2}$. C'est bien $f(x)$ : $x\mapsto-\dfrac{1}{x}$ est une primitive de $f$.
**Étape 2 — Écarter les distracteurs.**
La dérivée de $\dfrac{1}{x}$ est $-\dfrac{1}{x^2}$, celle de $\dfrac{1}{2x}$ est $-\dfrac{1}{2x^2}$ : ces deux fonctions ont une dérivée opposée ou incomplète. La dérivée de $\ln x$ est $\dfrac{1}{x}$, qui n'est pas $\dfrac{1}{x^2}$.
**Étape 3 — Relier à la formule générale.**
Avec $n=-2$, une primitive de $x^{-2}$ est $\dfrac{x^{-1}}{-1}=-\dfrac{1}{x}$ pour $k=0$.

> **Conclusion.** La bonne réponse est la proposition B : « $x\mapsto-\dfrac{1}{x}$ ».`,
    r`**Étape 1 — Trouver la famille des primitives.**
Sur $]0\,;\,+\infty[$, $f(x)=\dfrac{1}{x}$ a pour primitives les fonctions $F_k(x)=\ln x+k$, $k\in\mathbb{R}$.
**Étape 2 — Déterminer $k$.**
La condition $F(1)=3$ donne $\ln 1+k=3$, soit $0+k=3$, donc $k=3$. Ainsi $F(x)=\ln x+3$.
**Étape 3 — Calculer $F(e)$.**
$F(e)=\ln e+3=1+3=4$. On contrôle que $F'(x)=\dfrac{1}{x}$ et que $F(1)=3$. La valeur exacte est $4$.

> **Conclusion.** On obtient $F(e)=\boxed{4}$.`,
    r`**Étape 1 — Identifier les primitives de $f$.**
Sur $]0\,;\,+\infty[$, $(\ln x)'=\dfrac{1}{x}$, donc les primitives de $f(x)=\dfrac{1}{x}$ sont exactement les fonctions $x\mapsto\ln x+k$, $k\in\mathbb{R}$.
**Étape 2 — Vérifier les propositions A, B et C.**
$x\mapsto\ln x$ correspond à $k=0$ : A est vraie. $x\mapsto\ln x+5$ correspond à $k=5$ : B est vraie. Enfin $\ln(2x)=\ln 2+\ln x$, qui est de la forme $\ln x+k$ avec $k=\ln 2$ : C est vraie.
**Étape 3 — Vérifier la proposition D.**
$\ln(x^2)=2\ln x$ a pour dérivée $\dfrac{2}{x}\ne\dfrac{1}{x}$ : ce n'est pas une primitive de $f$. D est fausse.

> **Conclusion.** La proposition A est vraie, la proposition B est vraie et la proposition C est vraie ; la proposition D est fausse.`,
    r`**Étape 1 — Trouver une primitive de chaque terme.**
Sur $]0\,;\,+\infty[$, une primitive de $x^2$ est $\dfrac{x^3}{3}$. Pour $-\dfrac{1}{x^2}=-x^{-2}$, la primitive de $x^{-2}$ est $\dfrac{x^{-1}}{-1}=-\dfrac{1}{x}$, donc une primitive de $-x^{-2}$ est $+\dfrac{1}{x}$. Les primitives de $f$ sont $F_k(x)=\dfrac{x^3}{3}+\dfrac{1}{x}+k$.
**Étape 2 — Déterminer $k$.**
$F_k(1)=\dfrac13+1+k=\dfrac43+k$. La condition $F(1)=0$ donne $k=-\dfrac43$. Ainsi $F(x)=\dfrac{x^3}{3}+\dfrac{1}{x}-\dfrac43$.
**Étape 3 — Contrôler.**
$F'(x)=x^2-\dfrac{1}{x^2}=f(x)$ et $F(1)=\dfrac13+1-\dfrac43=0$. Pour $x=2$, $F(2)=\dfrac83+\dfrac12-\dfrac43=\dfrac43+\dfrac12=\dfrac{11}{6}$.

> **Conclusion.** On obtient $F(x)=\boxed{\dfrac{x^3}{3}+\dfrac{1}{x}-\dfrac43}$, soit [code]x^3/3+1/x-4/3[/code].`,
    r`**Étape 1 — Dériver la fonction proposée en A.**
Sur $]0\,;\,+\infty[$, $F(x)=\dfrac{x^3}{3}-x^2+\ln x$ est dérivable et $F'(x)=x^2-2x+\dfrac{1}{x}$. C'est exactement $f(x)$.
**Étape 2 — Écarter les distracteurs.**
La dérivée de $\dfrac{x^3}{3}-x^2-\dfrac{1}{x^2}$ vaut $x^2-2x+\dfrac{2}{x^3}\ne f(x)$. La fonction $2x-2-\dfrac{1}{x^2}$ a pour dérivée $2+\dfrac{2}{x^3}\ne f(x)$. Enfin $\dfrac{x^3}{3}-2x^2+\ln x$ a pour dérivée $x^2-4x+\dfrac{1}{x}\ne f(x)$.
**Étape 3 — Vérifier terme à terme.**
La dérivée de $\dfrac{x^3}{3}$ est $x^2$, celle de $-x^2$ est $-2x$ et celle de $\ln x$ est $\dfrac{1}{x}$ : la somme donne bien $f(x)$.

> **Conclusion.** La bonne réponse est la proposition A : « $x\mapsto\dfrac{x^3}{3}-x^2+\ln x$ ».`,
    r`**Étape 1 — Trouver la famille des primitives.**
Sur $]0\,;\,+\infty[$, les primitives de $f(x)=\dfrac{1}{x}$ sont $F_k(x)=\ln x+k$, $k\in\mathbb{R}$.
**Étape 2 — Déterminer $k$.**
$F(1)=2$ donne $\ln 1+k=2$, soit $k=2$. Ainsi $F(x)=\ln x+2$.
**Étape 3 — Calculer $F(e^2)$.**
$F(e^2)=\ln(e^2)+2=2\ln e+2=2+2=4$. On contrôle que $F'(x)=\dfrac{1}{x}$ et que $F(1)=2$.

> **Conclusion.** On obtient $F(e^2)=\boxed{4}$, donc la réponse est « 4 ».`,
    r`**Étape 1 — Identifier les primitives de $f$.**
Sur $]0\,;\,+\infty[$, $f(x)=-\dfrac{1}{x^2}=-x^{-2}$. Avec $n=-2$, une primitive de $x^{-2}$ est $-x^{-1}=-\dfrac{1}{x}$, donc une primitive de $-x^{-2}$ est $\dfrac{1}{x}$. Les primitives de $f$ sont $x\mapsto\dfrac{1}{x}+k$.
**Étape 2 — Vérifier les propositions A et B.**
$x\mapsto\dfrac{1}{x}$ correspond à $k=0$ : A est vraie. $x\mapsto\dfrac{1}{x}+7$ correspond à $k=7$ : B est vraie.
**Étape 3 — Vérifier les propositions C et D.**
La dérivée de $-\dfrac{1}{x}$ est $+\dfrac{1}{x^2}\ne f(x)$ : C est fausse. La dérivée de $\ln x$ est $\dfrac{1}{x}\ne-\dfrac{1}{x^2}$ : D est fausse.

> **Conclusion.** La proposition A est vraie et la proposition B est vraie ; la proposition C est fausse et la proposition D est fausse.`,
    r`**Étape 1 — Trouver les primitives de $f$.**
Sur $]0\,;\,+\infty[$, une primitive de $\dfrac{1}{x}$ est $\ln x$ et une primitive de $2x$ est $x^2$. Les primitives de $f(x)=\dfrac{1}{x}+2x$ sont donc $F_k(x)=\ln x+x^2+k$.
**Étape 2 — Déterminer $k$.**
$F_k(1)=\ln 1+1^2+k=1+k$. La condition $F(1)=0$ donne $k=-1$. Ainsi $F(x)=\ln x+x^2-1$.
**Étape 3 — Contrôler.**
$F'(x)=\dfrac{1}{x}+2x=f(x)$ et $F(1)=0+1-1=0$. Pour $x=e$, $F(e)=1+e^2-1=e^2$.

> **Conclusion.** On obtient $F(x)=\boxed{\ln x+x^2-1}$, soit [code]ln(x)+x^2-1[/code].`,
    r`**Étape 1 — Trouver la famille des primitives.**
Sur $]0\,;\,+\infty[$, $f(x)=\dfrac{1}{x^3}=x^{-3}$. Avec $n=-3$, une primitive est $\dfrac{x^{-2}}{-2}=-\dfrac{1}{2x^2}$, donc les primitives de $f$ sont $F_k(x)=-\dfrac{1}{2x^2}+k$.
**Étape 2 — Déterminer $k$.**
$F_k(1)=-\dfrac12+k$. La condition $F(1)=2$ donne $-\dfrac12+k=2$, soit $k=\dfrac52$. Ainsi $F(x)=-\dfrac{1}{2x^2}+\dfrac52$.
**Étape 3 — Contrôler et écarter les distracteurs.**
$F'(x)=\dfrac{1}{x^3}=f(x)$ et $F(1)=-\dfrac12+\dfrac52=2$. La proposition B a pour dérivée $\dfrac{2}{x^3}$ ; la proposition C a pour dérivée $-\dfrac{1}{x^3}$ ; la proposition D vérifie $F(1)=1\ne2$.

> **Conclusion.** La bonne réponse est la proposition A : « $F(x)=-\dfrac{1}{2x^2}+\dfrac52$ ».`,
    r`**Étape 1 — Trouver les primitives de $f$.**
Sur $]0\,;\,+\infty[$, une primitive de $x^3$ est $\dfrac{x^4}{4}$ et une primitive de $-\dfrac{1}{x^2}=-x^{-2}$ est $+\dfrac{1}{x}$. Les primitives de $f$ sont donc $F_k(x)=\dfrac{x^4}{4}+\dfrac{1}{x}+k$.
**Étape 2 — Déterminer $k$.**
$F_k(1)=\dfrac14+1+k=\dfrac54+k$. La condition $F(1)=\dfrac54$ donne $k=0$. Ainsi $F(x)=\dfrac{x^4}{4}+\dfrac{1}{x}$.
**Étape 3 — Calculer $F(2)$ et contrôler.**
$F(2)=\dfrac{16}{4}+\dfrac12=4+0{,}5=4{,}5$. On vérifie que $F'(x)=x^3-\dfrac{1}{x^2}=f(x)$ et que $F(1)=\dfrac14+1=\dfrac54$.

> **Conclusion.** On obtient $F(2)=\boxed{4.5}$.`,
    r`**Étape 1 — Vérifier la proposition A.**
Sur $]0\,;\,+\infty[$, la dérivée de $2\sqrt{x}$ est $2\times\dfrac{1}{2\sqrt{x}}=\dfrac{1}{\sqrt{x}}$. Les primitives de $x\mapsto\dfrac{1}{\sqrt{x}}$ sont donc $x\mapsto2\sqrt{x}+k$. A est vraie.
**Étape 2 — Vérifier les propositions B et C.**
La dérivée de $-\dfrac{1}{2x^2}=-\dfrac12x^{-2}$ est $-\dfrac12\times(-2)x^{-3}=x^{-3}$ : B est vraie. Sur $]0\,;\,+\infty[$, $(\ln x)'=\dfrac{1}{x}$, donc les primitives de $x\mapsto\dfrac{1}{x}$ sont $x\mapsto\ln x+k$ : C est vraie.
**Étape 3 — Vérifier la proposition D.**
La dérivée de $\dfrac{x^5}{5}$ est $x^4\ne x^5$ : il faut $\dfrac{x^6}{6}$. D est fausse.

> **Conclusion.** La proposition A est vraie, la proposition B est vraie et la proposition C est vraie ; la proposition D est fausse.`,
    r`**Étape 1 — Trouver les primitives de $f$.**
Sur $]0\,;\,+\infty[$, une primitive de $3x^2$ est $x^3$, une primitive de $-2x$ est $-x^2$ et une primitive de $\dfrac{1}{x}$ est $\ln x$. Les primitives de $f$ sont donc $F_k(x)=x^3-x^2+\ln x+k$.
**Étape 2 — Déterminer $k$.**
$F_k(1)=1^3-1^2+\ln 1+k=k$. La condition $F(1)=0$ donne $k=0$. Ainsi $F(x)=x^3-x^2+\ln x$.
**Étape 3 — Contrôler.**
$F'(x)=3x^2-2x+\dfrac{1}{x}=f(x)$ et $F(1)=1-1+0=0$. Pour $x=e$, $F(e)=e^3-e^2+1$.

> **Conclusion.** On obtient $F(x)=\boxed{x^3-x^2+\ln x}$, soit [code]x^3-x^2+ln(x)[/code].`,
    r`**Étape 1 — Chercher une primitive de $F(x)=\ln x$.**
Sur $]0\,;\,+\infty[$, posons $G(x)=x\ln x-x$. Alors $G'(x)=\left(1\times\ln x+x\times\dfrac{1}{x}\right)-1=\ln x+1-1=\ln x$. Donc les primitives de $F$ sont $x\mapsto x\ln x-x+k$.
**Étape 2 — Déterminer $k$.**
$G(1)=1\times\ln 1-1+k=-1+k$. La condition $G(1)=3$ donne $-1+k=3$, soit $k=4$. Ainsi $G(x)=x\ln x-x+4$.
**Étape 3 — Contrôler et écarter les distracteurs.**
La proposition C vérifie $G'(x)=\ln x$ et $G(1)=3$. La proposition A donne $G(1)=1\ne3$ ; la proposition B a pour dérivée $-\dfrac{1}{x^2}\ne\ln x$ ; la proposition D a pour dérivée $\ln x+2\ne\ln x$.

> **Conclusion.** La bonne réponse est la proposition C : « $G(x)=x\ln x-x+4$ ».`,
    r`**Étape 1 — Trouver les primitives de $f$.**
Sur $]0\,;\,+\infty[$, on décompose $f(x)=2x^{-3}+3x^{-2}+\dfrac{1}{\sqrt{x}}$. Une primitive de $2x^{-3}$ est $2\times\dfrac{x^{-2}}{-2}=-\dfrac{1}{x^2}$ ; une primitive de $3x^{-2}$ est $3\times\dfrac{x^{-1}}{-1}=-\dfrac{3}{x}$ ; une primitive de $\dfrac{1}{\sqrt{x}}$ est $2\sqrt{x}$. Les primitives sont donc $F_k(x)=-\dfrac{1}{x^2}-\dfrac{3}{x}+2\sqrt{x}+k$.
**Étape 2 — Déterminer $k$.**
$F_k(1)=-1-3+2+k=-2+k$. La condition $F(1)=0$ donne $k=2$. Ainsi $F(x)=-\dfrac{1}{x^2}-\dfrac{3}{x}+2\sqrt{x}+2$.
**Étape 3 — Calculer $F(4)$ et arrondir.**
$F(4)=-\dfrac{1}{16}-\dfrac34+2\times2+2=-0{,}0625-0{,}75+4+2=5{,}1875$. L'arrondi à $10^{-3}$ près est $5{,}188$. On contrôle que $F(1)=0$ et que $F'(x)=f(x)$.

> **Conclusion.** On obtient $F(4)=5{,}1875\approx\boxed{5.188}$.`,
    r`**Étape 1 — Trouver les primitives de $f$.**
Sur $]0\,;\,+\infty[$, une primitive de $x^2$ est $\dfrac{x^3}{3}$, une primitive de $-2$ est $-2x$ et une primitive de $\dfrac{1}{x^2}=x^{-2}$ est $-\dfrac{1}{x}$. Les primitives de $f$ sont donc $F_k(x)=\dfrac{x^3}{3}-2x-\dfrac{1}{x}+k$.
**Étape 2 — Déterminer $k$.**
$F_k(1)=\dfrac13-2-1+k=-\dfrac83+k$. La condition $F(1)=0$ donne $k=\dfrac83$. Ainsi $F(x)=\dfrac{x^3}{3}-2x-\dfrac{1}{x}+\dfrac83$.
**Étape 3 — Contrôler et écarter les distracteurs.**
$F'(x)=x^2-2+\dfrac{1}{x^2}=f(x)$ et $F(1)=\dfrac13-2-1+\dfrac83=0$. La proposition A a pour dérivée $x^2-2-\dfrac{1}{x^2}$ ; la proposition B vérifie $F(1)=-1\ne0$ ; la proposition C a pour dérivée $3x^2-2+\dfrac{1}{x^2}\ne f(x)$.

> **Conclusion.** La bonne réponse est la proposition D : « $F(x)=\dfrac{x^3}{3}-2x-\dfrac{1}{x}+\dfrac83$ ».`,
    r`**Étape 1 — Simplifier $f(x)$.**
Pour $x>0$, $f(x)=\dfrac{x^2+x-1}{x^2}=1+\dfrac{1}{x}-\dfrac{1}{x^2}$. Une primitive de $1$ est $x$, une primitive de $\dfrac{1}{x}$ est $\ln x$ et une primitive de $-\dfrac{1}{x^2}$ est $+\dfrac{1}{x}$. Les primitives de $f$ sont donc $F_k(x)=x+\ln x+\dfrac{1}{x}+k$.
**Étape 2 — Déterminer $k$.**
$F_k(1)=1+\ln 1+1+k=2+k$. La condition $F(1)=0$ donne $k=-2$. Ainsi $F(x)=x+\ln x+\dfrac{1}{x}-2$.
**Étape 3 — Calculer $F(e)$ et arrondir.**
$F(e)=e+\ln e+\dfrac{1}{e}-2=e+1+\dfrac{1}{e}-2=e+\dfrac{1}{e}-1\approx2{,}718\,282+0{,}367\,879-1=2{,}086\,161$. L'arrondi à $10^{-3}$ près est $2{,}086$. On contrôle que $F'(x)=1+\dfrac{1}{x}-\dfrac{1}{x^2}=f(x)$ et que $F(1)=0$.

> **Conclusion.** On obtient $F(e)=e+\dfrac{1}{e}-1\approx\boxed{2.086}$.`,
  ],
  "tle-primitives-reference-s2": [
    r`**Étape 1 — Dériver la fonction proposée en A.**
Pour tout réel $x$, $\left(-\cos x\right)'=-\left(-\sin x\right)=\sin x=f(x)$. La fonction $x\mapsto-\cos x$ est donc une primitive de $f$ sur $\mathbb{R}$.
**Étape 2 — Écarter les distracteurs.**
$\left(\cos x\right)'=-\sin x\ne\sin x$ ; $\left(\sin x\right)'=\cos x\ne\sin x$ ; $\left(-\sin(2x)\right)'=-2\cos(2x)\ne\sin x$. Aucune de ces trois fonctions n'est une primitive de $f$.
**Étape 3 — Situer dans la famille des primitives.**
Les primitives de $\sin$ sur $\mathbb{R}$ sont les fonctions $x\mapsto-\cos x+k$, $k\in\mathbb{R}$. La proposition A correspond à $k=0$.

> **Conclusion.** La bonne réponse est la proposition A : « $x\mapsto -\cos x$ ».`,
    r`**Étape 1 — Déterminer la famille des primitives.**
Pour tout réel $x$, $\left(e^x\right)'=e^x$. Les primitives de $f(x)=e^x$ sur $\mathbb{R}$ sont donc les fonctions $F_k(x)=e^x+k$, où $k\in\mathbb{R}$.
**Étape 2 — Utiliser la condition initiale.**
$F_k(0)=e^0+k=1+k$. La condition $F(0)=2$ donne $1+k=2$, soit $k=1$. Ainsi $F(x)=e^x+1$.
**Étape 3 — Calculer $F(\ln 3)$ et contrôler.**
$F(\ln 3)=e^{\ln 3}+1=3+1=4$. On vérifie que $F'(x)=e^x=f(x)$ et que $F(0)=1+1=2$ : la primitive trouvée convient.

> **Conclusion.** On obtient $F(\ln 3)=\boxed{4}$.`,
    r`**Étape 1 — Trouver la famille des primitives.**
Pour tout réel $x$, $\left(\sin x\right)'=\cos x$. Les primitives de $f(x)=\cos x$ sur $\mathbb{R}$ sont donc les fonctions $F_k(x)=\sin x+k$, $k\in\mathbb{R}$.
**Étape 2 — Déterminer $k$.**
$F_k(0)=\sin 0+k=k$. La condition $F(0)=1$ donne $k=1$. Ainsi $F(x)=\sin x+1$.
**Étape 3 — Calculer $F\left(\dfrac{\pi}{2}\right)$.**
$F\left(\dfrac{\pi}{2}\right)=\sin\dfrac{\pi}{2}+1=1+1=2$. On vérifie que $F'(x)=\cos x$ et que $F(0)=0+1=1$.

> **Conclusion.** On obtient $F\left(\dfrac{\pi}{2}\right)=\boxed{2}$, donc la réponse est « 2 ».`,
    r`**Étape 1 — Utiliser la dérivée de $e^{ax}$.**
Pour tout réel $a\ne0$, $\left(e^{ax}\right)'=a\,e^{ax}$. Avec $a=2$, $\left(e^{2x}\right)'=2e^{2x}$, donc $\left(\dfrac12 e^{2x}\right)'=\dfrac12\times2e^{2x}=e^{2x}$.
**Étape 2 — Écrire la primitive demandée.**
Les primitives de $f(x)=e^{2x}$ sur $\mathbb{R}$ sont les fonctions $F_k(x)=\dfrac12 e^{2x}+k$, $k\in\mathbb{R}$. L'énoncé demande une primitive sans constante : on choisit $F(x)=\dfrac12 e^{2x}$.
**Étape 3 — Vérifier.**
$F'(x)=\dfrac12\times2e^{2x}=e^{2x}=f(x)$. Pour $x=0$, $F(0)=\dfrac12$.

> **Conclusion.** On obtient $F(x)=\boxed{\dfrac{e^{2x}}{2}}$, soit [code]exp(2x)/2[/code].`,
    r`**Étape 1 — Primitiver terme à terme.**
Une primitive de $e^x$ est $e^x$. Une primitive de $\sin x$ est $-\cos x$, donc une primitive de $2\sin x$ est $-2\cos x$. Par linéarité, $F(x)=e^x-2\cos x$ est une primitive de $f(x)=e^x+2\sin x$.
**Étape 2 — Vérifier par dérivation.**
$F'(x)=e^x-2\times\left(-\sin x\right)=e^x+2\sin x=f(x)$. La proposition B convient donc.
**Étape 3 — Écarter les distracteurs.**
La dérivée de la proposition A est $e^x-2\sin x\ne f(x)$ ; celle de C est $e^x-2\cos x\ne f(x)$ ; celle de D est $-e^x+2\sin x\ne f(x)$.

> **Conclusion.** La bonne réponse est la proposition B : « $x\mapsto e^x-2\cos x$ ».`,
    r`**Étape 1 — Trouver les primitives de $f$.**
Une primitive de $2e^x$ est $2e^x$, donc les primitives de $f(x)=2e^x$ sur $\mathbb{R}$ sont les fonctions $F_k(x)=2e^x+k$, $k\in\mathbb{R}$.
**Étape 2 — Utiliser $F(0)=1$.**
$F_k(0)=2e^0+k=2+k$. La condition $F(0)=1$ donne $2+k=1$, soit $k=-1$. Ainsi $F(x)=2e^x-1$.
**Étape 3 — Calculer $F(\ln 5)$ et contrôler.**
$F(\ln 5)=2e^{\ln 5}-1=2\times5-1=9$. On vérifie que $F'(x)=2e^x=f(x)$ et que $F(0)=2-1=1$.

> **Conclusion.** On obtient $F(\ln 5)=\boxed{9}$.`,
    r`**Étape 1 — Identifier toutes les primitives.**
Pour tout réel $x$, $\left(\sin x\right)'=\cos x$. Les primitives de $f(x)=\cos x$ sur $\mathbb{R}$ sont donc exactement les fonctions $x\mapsto\sin x+k$, $k\in\mathbb{R}$.
**Étape 2 — Vérifier les propositions A et B.**
$x\mapsto\sin x$ correspond à $k=0$ : la proposition A est vraie. $x\mapsto\sin x+3$ correspond à $k=3$ : la proposition B est vraie.
**Étape 3 — Vérifier les propositions C et D.**
$\left(-\sin x\right)'=-\cos x\ne\cos x$ : la proposition C est fausse. $\left(\sin(2x)\right)'=2\cos(2x)\ne\cos x$ : la proposition D est fausse.

> **Conclusion.** La proposition A est vraie et la proposition B est vraie ; la proposition C est fausse et la proposition D est fausse.`,
    r`**Étape 1 — Primitiver terme à terme.**
Une primitive de $\cos x$ est $\sin x$, donc une primitive de $2\cos x$ est $2\sin x$. Une primitive de $\sin x$ est $-\cos x$, donc une primitive de $-3\sin x$ est $+3\cos x$. Les primitives de $f$ sont $F_k(x)=2\sin x+3\cos x+k$.
**Étape 2 — Déterminer $k$.**
$F_k(0)=2\sin 0+3\cos 0+k=3+k$. La condition $F(0)=1$ donne $3+k=1$, soit $k=-2$. Ainsi $F(x)=2\sin x+3\cos x-2$.
**Étape 3 — Contrôler.**
$F'(x)=2\cos x-3\sin x=f(x)$ et $F(0)=0+3-2=1$. Pour $x=\pi$, $F(\pi)=0-3-2=-5$.

> **Conclusion.** On obtient $F(x)=\boxed{2\sin x+3\cos x-2}$, soit [code]2sin(x)+3cos(x)-2[/code].`,
    r`**Étape 1 — Primitiver $\sin(2x)$.**
Pour $a=2$, une primitive de $\sin(ax)$ est $-\dfrac1a\cos(ax)$. Les primitives de $f(x)=\sin(2x)$ sur $\mathbb{R}$ sont donc $F_k(x)=-\dfrac12\cos(2x)+k$, $k\in\mathbb{R}$.
**Étape 2 — Utiliser $F(0)=1$.**
$F_k(0)=-\dfrac12\cos 0+k=-\dfrac12+k$. La condition $-\dfrac12+k=1$ donne $k=\dfrac32$. Ainsi $F(x)=-\dfrac12\cos(2x)+\dfrac32$.
**Étape 3 — Contrôler et écarter les distracteurs.**
$F'(x)=-\dfrac12\times\left(-2\sin(2x)\right)=\sin(2x)$ et $F(0)=-\dfrac12+\dfrac32=1$. La proposition A donne $F(0)=2\ne1$ ; B a pour dérivée $4\sin(2x)$ ; D a pour dérivée $-\sin(2x)$.

> **Conclusion.** La bonne réponse est la proposition C : « $F(x)=-\dfrac12\cos(2x)+\dfrac32$ ».`,
    r`**Étape 1 — Trouver les primitives de $f$.**
Une primitive de $e^{2x}$ est $\dfrac12 e^{2x}$. Les primitives de $f(x)=e^{2x}$ sur $\mathbb{R}$ sont donc $F_k(x)=\dfrac12 e^{2x}+k$, $k\in\mathbb{R}$.
**Étape 2 — Utiliser $F(0)=0$.**
$F_k(0)=\dfrac12 e^0+k=\dfrac12+k$. La condition $F(0)=0$ donne $k=-\dfrac12$. Ainsi $F(x)=\dfrac12 e^{2x}-\dfrac12$.
**Étape 3 — Calculer $F(\ln 2)$ et contrôler.**
$e^{2\ln 2}=e^{\ln 4}=4$, donc $F(\ln 2)=\dfrac12\times4-\dfrac12=2-\dfrac12=\dfrac32=1{,}5$. On vérifie que $F'(x)=e^{2x}$ et que $F(0)=0$.

> **Conclusion.** On obtient $F(\ln 2)=\dfrac32=\boxed{1.5}$.`,
    r`**Étape 1 — Vérifier les propositions A et B.**
$\left(\dfrac13 e^{3x}\right)'=\dfrac13\times3e^{3x}=e^{3x}$ : la proposition A est vraie. $\left(-\dfrac12\cos(2x)\right)'=-\dfrac12\times\left(-2\sin(2x)\right)=\sin(2x)$ : la proposition B est vraie.
**Étape 2 — Vérifier la proposition C.**
$\left(\dfrac13\sin(3x)\right)'=\dfrac13\times3\cos(3x)=\cos(3x)$ : la proposition C est vraie.
**Étape 3 — Vérifier la proposition D.**
$\left(\cos x\right)'=-\sin x$, qui est l'opposé de $\sin x$ : la proposition D est fausse. La primitive de $\sin x$ est $-\cos x$, à constante près.

> **Conclusion.** La proposition A est vraie, la proposition B est vraie et la proposition C est vraie ; la proposition D est fausse.`,
    r`**Étape 1 — Trouver les primitives de $f$.**
Une primitive de $e^x$ est $e^x$ et une primitive de $2\cos x$ est $2\sin x$. Par linéarité, les primitives de $f(x)=e^x+2\cos x$ sur $\mathbb{R}$ sont $F_k(x)=e^x+2\sin x+k$, $k\in\mathbb{R}$.
**Étape 2 — Déterminer $k$.**
$F_k(0)=e^0+2\sin 0+k=1+k$. La condition $F(0)=1$ donne $1+k=1$, soit $k=0$. Ainsi $F(x)=e^x+2\sin x$.
**Étape 3 — Contrôler.**
$F'(x)=e^x+2\cos x=f(x)$ et $F(0)=1+0=1$. Pour $x=\pi$, $F(\pi)=e^{\pi}$.

> **Conclusion.** On obtient $F(x)=\boxed{e^x+2\sin x}$, soit [code]exp(x)+2sin(x)[/code].`,
    r`**Étape 1 — Trouver les primitives de $f$.**
Une primitive de $e^{2x}$ est $\dfrac12 e^{2x}$ et une primitive de $2\sin x$ est $-2\cos x$. Les primitives de $f(x)=e^{2x}+2\sin x$ sur $\mathbb{R}$ sont donc $F_k(x)=\dfrac12 e^{2x}-2\cos x+k$.
**Étape 2 — Utiliser $F(0)=2$.**
$F_k(0)=\dfrac12 e^0-2\cos 0+k=\dfrac12-2+k=-\dfrac32+k$. La condition $-\dfrac32+k=2$ donne $k=2+\dfrac32=\dfrac72$. Ainsi $F(x)=\dfrac12 e^{2x}-2\cos x+\dfrac72$.
**Étape 3 — Contrôler et écarter.**
$F'(x)=e^{2x}+2\sin x=f(x)$ et $F(0)=\dfrac12-2+\dfrac72=2$. La proposition A donne $F(0)=1\ne2$ ; B a pour dérivée $4e^{2x}+2\sin x$ ; C a pour dérivée $e^{2x}-2\sin x$.

> **Conclusion.** La bonne réponse est la proposition D : « $F(x)=\dfrac12 e^{2x}-2\cos x+\dfrac72$ ».`,
    r`**Étape 1 — Trouver les primitives de $f$.**
Une primitive de $\sin(2x)$ est $-\dfrac12\cos(2x)$, donc une primitive de $2\sin(2x)$ est $-\cos(2x)$. Une primitive de $3\cos x$ est $3\sin x$. Ainsi les primitives de $f$ sont $F_k(x)=-\cos(2x)+3\sin x+k$.
**Étape 2 — Utiliser $F(0)=0$.**
$F_k(0)=-\cos 0+3\sin 0+k=-1+k$. La condition $F(0)=0$ donne $k=1$. Ainsi $F(x)=-\cos(2x)+3\sin x+1$.
**Étape 3 — Calculer $F\left(\dfrac{\pi}{2}\right)$.**
$F\left(\dfrac{\pi}{2}\right)=-\cos(\pi)+3\sin\dfrac{\pi}{2}+1=-(-1)+3\times1+1=5$. On vérifie que $F'(x)=2\sin(2x)+3\cos x=f(x)$ et que $F(0)=-1+0+1=0$.

> **Conclusion.** On obtient $F\left(\dfrac{\pi}{2}\right)=\boxed{5}$.`,
    r`**Étape 1 — Vérifier les propositions A et C.**
$\left(e^x\sin x\right)'=e^x\sin x+e^x\cos x=e^x(\sin x+\cos x)$ : la proposition A est vraie. En revanche, cette dérivée n'est pas égale à $e^x\cos x$ : la proposition C est fausse.
**Étape 2 — Vérifier la proposition B.**
$\left(\dfrac{x}{2}-\dfrac{\sin(2x)}{4}\right)'=\dfrac12-\dfrac{2\cos(2x)}{4}=\dfrac12-\dfrac12\cos(2x)=\dfrac{1-\cos(2x)}{2}=\sin^2 x$ : la proposition B est vraie.
**Étape 3 — Vérifier la proposition D.**
$\left(\dfrac12\sin(2x)-\dfrac12\cos(2x)\right)'=\cos(2x)+\sin(2x)$ : la proposition D est vraie.

> **Conclusion.** La proposition A est vraie, la proposition B est vraie et la proposition D est vraie ; la proposition C est fausse.`,
    r`**Étape 1 — Trouver les primitives de $f$.**
Une primitive de $3e^{-x}$ est $-3e^{-x}$, car $\left(-3e^{-x}\right)'=3e^{-x}$. Une primitive de $\sin(2x)$ est $-\dfrac12\cos(2x)$. Les primitives de $f$ sur $\mathbb{R}$ sont donc $F_k(x)=-3e^{-x}-\dfrac12\cos(2x)+k$.
**Étape 2 — Utiliser $F(0)=0$.**
$F_k(0)=-3e^0-\dfrac12\cos 0+k=-3-\dfrac12+k=-\dfrac72+k$. La condition $-\dfrac72+k=0$ donne $k=\dfrac72$. Ainsi $F(x)=-3e^{-x}-\dfrac12\cos(2x)+\dfrac72$.
**Étape 3 — Contrôler.**
$F'(x)=3e^{-x}+\sin(2x)=f(x)$ et $F(0)=-3-\dfrac12+\dfrac72=0$.

> **Conclusion.** On obtient $F(x)=\boxed{-3e^{-x}-\dfrac12\cos(2x)+\dfrac72}$, soit [code]-3exp(-x)-cos(2x)/2+7/2[/code].`,
    r`**Étape 1 — Dériver la forme générale.**
Pour $F(x)=e^x(A\cos x+B\sin x)$, la règle du produit donne $F'(x)=e^x(A\cos x+B\sin x)+e^x(-A\sin x+B\cos x)=e^x\left[(A+B)\cos x+(B-A)\sin x\right]$.
**Étape 2 — Identifier $A$ et $B$.**
On veut $F'(x)=e^x\cos x$ pour tout réel $x$, donc $A+B=1$ et $B-A=0$. Ainsi $A=B$ et $2A=1$, d'où $A=B=\dfrac12$. La primitive cherchée est $x\mapsto\dfrac12 e^x(\cos x+\sin x)$, proposition B.
**Étape 3 — Contrôler et écarter.**
$\left(\dfrac12 e^x(\cos x+\sin x)\right)'=\dfrac12 e^x(\cos x+\sin x)+\dfrac12 e^x(-\sin x+\cos x)=e^x\cos x$. La proposition A a pour dérivée $-e^x\sin x$ ; C a pour dérivée $2e^x\cos x$ ; D a pour dérivée $e^x\sin x$.

> **Conclusion.** La bonne réponse est la proposition B : « $\dfrac12 e^x(\cos x+\sin x)$ ».`,
    r`**Étape 1 — Identifier $A$ et $B$.**
Soit $G(x)=e^x(A\cos x+B\sin x)$. Alors $G'(x)=e^x\left[(A+B)\cos x+(B-A)\sin x\right]$. On veut $G'(x)=e^x\sin x$, donc $A+B=0$ et $B-A=1$. En additionnant, $2B=1$, soit $B=\dfrac12$, puis $A=-\dfrac12$. Ainsi $G(x)=\dfrac12 e^x(\sin x-\cos x)$.
**Étape 2 — Déterminer la constante $k$.**
$F(x)=G(x)+k$ et $F(0)=\dfrac12 e^0(0-1)+k=-\dfrac12+k$. La condition $F(0)=0$ donne $k=\dfrac12$. Donc $F(x)=\dfrac12 e^x(\sin x-\cos x)+\dfrac12$.
**Étape 3 — Calculer $F(\pi)$ et arrondir.**
$F(\pi)=\dfrac12 e^{\pi}(0-(-1))+\dfrac12=\dfrac{e^{\pi}+1}{2}\approx\dfrac{23{,}1407+1}{2}=12{,}0703$. L'arrondi à $10^{-3}$ près est $12{,}070$. On contrôle que $F'(x)=e^x\sin x$ et que $F(0)=0$.

> **Conclusion.** On obtient $F(\pi)=\dfrac{e^{\pi}+1}{2}\approx\boxed{12.07}$.`,
    r`**Étape 1 — Trouver les primitives de $f$.**
Une primitive de $e^{2x}$ est $\dfrac12 e^{2x}$ et une primitive de $2\sin(2x)$ est $-\cos(2x)$. Les primitives de $f(x)=e^{2x}+2\sin(2x)$ sur $\mathbb{R}$ sont donc $F_k(x)=\dfrac12 e^{2x}-\cos(2x)+k$.
**Étape 2 — Utiliser $F(0)=1$.**
$F_k(0)=\dfrac12 e^0-\cos 0+k=\dfrac12-1+k=-\dfrac12+k$. La condition $-\dfrac12+k=1$ donne $k=\dfrac32$. Ainsi $F(x)=\dfrac12 e^{2x}-\cos(2x)+\dfrac32$.
**Étape 3 — Calculer $F\left(\dfrac{\pi}{4}\right)$ et écarter les distracteurs.**
$F\left(\dfrac{\pi}{4}\right)=\dfrac12 e^{\pi/2}-\cos\dfrac{\pi}{2}+\dfrac32=\dfrac12 e^{\pi/2}+\dfrac32=\dfrac{e^{\pi/2}+3}{2}$ : c'est la proposition D. La proposition C utilise $e^{\pi/4}$ (confusion entre $2\times\dfrac{\pi}{4}$ et $\dfrac{\pi}{4}$), B oublie le terme $\dfrac32$ et A utilise $k=\dfrac12$ au lieu de $k=\dfrac32$.

> **Conclusion.** La bonne réponse est la proposition D : « $\dfrac{e^{\pi/2}+3}{2}$ ».`,
    r`**Étape 1 — Trouver les primitives de $f$.**
$\left(\dfrac12 e^{2x}\right)'=e^{2x}$, donc une primitive de $8e^{2x}$ est $4e^{2x}$. Une primitive de $-6e^x$ est $-6e^x$. Enfin $\left(-e^{-x}\right)'=e^{-x}$, donc une primitive de $2e^{-x}$ est $-2e^{-x}$. Les primitives de $f$ sont $F_k(x)=4e^{2x}-6e^x-2e^{-x}+k$.
**Étape 2 — Déterminer $k$.**
$F_k(0)=4-6-2+k=-4+k$. La condition $F(0)=0$ donne $k=4$. Donc $F(x)=4e^{2x}-6e^x-2e^{-x}+4$.
**Étape 3 — Calculer $F(\ln 2)$.**
On a $e^{\ln 2}=2$, $e^{2\ln 2}=4$ et $e^{-\ln 2}=\dfrac12$. Donc $F(\ln 2)=4\times4-6\times2-2\times\dfrac12+4=16-12-1+4=7$. On vérifie que $F'(x)=8e^{2x}-6e^x+2e^{-x}=f(x)$ et que $F(0)=0$.

> **Conclusion.** On obtient $F(\ln 2)=\boxed{7}$, donc la réponse est « 7 ».`,
  ],
  "tle-primitives-reference-s3": [
    r`**Étape 1 — Dériver la fonction proposée en A.**
Pour $x>0$, $\left(2\sqrt{x}\right)'=2\times\dfrac{1}{2\sqrt{x}}=\dfrac{1}{\sqrt{x}}$. La fonction $x\mapsto2\sqrt{x}$ est donc une primitive de $f$ sur $]0\,;\,+\infty[$.
**Étape 2 — Écarter les distracteurs.**
$\left(\sqrt{x}\right)'=\dfrac{1}{2\sqrt{x}}\ne f(x)$ ; la fonction $\dfrac{1}{2\sqrt{x}}$ est la dérivée de $\sqrt{x}$ et non une primitive ; $\left(-\dfrac{1}{\sqrt{x}}\right)'=\dfrac{1}{2x\sqrt{x}}\ne f(x)$.
**Étape 3 — Lire le tableau des primitives.**
La ligne $f(x)=\dfrac{1}{\sqrt{x}}$ donne la primitive $F(x)=2\sqrt{x}$ sur $]0\,;\,+\infty[$ ; les primitives sont $x\mapsto2\sqrt{x}+k$. La proposition A correspond à $k=0$.

> **Conclusion.** La bonne réponse est la proposition A : « $x\mapsto 2\sqrt{x}$ ».`,
    r`**Étape 1 — Trouver les primitives de $f$.**
Sur $]0\,;\,+\infty[$, une primitive de $2x$ est $x^2$ et une primitive de $\dfrac{1}{x}$ est $\ln x$. Les primitives de $f$ sont donc $F_k(x)=x^2+\ln x+k$, $k\in\mathbb{R}$.
**Étape 2 — Utiliser $F(1)=1$.**
$F_k(1)=1^2+\ln 1+k=1+k$. La condition $F(1)=1$ donne $1+k=1$, soit $k=0$. Ainsi $F(x)=x^2+\ln x$.
**Étape 3 — Calculer $F(e)$ et arrondir.**
$F(e)=e^2+\ln e=e^2+1\approx7{,}389\,056+1=8{,}389\,056$. L'arrondi à $10^{-3}$ près est $8{,}389$. On vérifie que $F'(x)=2x+\dfrac{1}{x}=f(x)$ et que $F(1)=1$.

> **Conclusion.** On obtient $F(e)=e^2+1\approx\boxed{8.389}$.`,
    r`**Étape 1 — Primitiver $x^{-2}$.**
Sur $]0\,;\,+\infty[$, $f(x)=\dfrac{2}{x^2}=2x^{-2}$. Avec $n=-2\ne-1$, une primitive de $x^{-2}$ est $\dfrac{x^{-1}}{-1}=-\dfrac{1}{x}$, donc une primitive de $2x^{-2}$ est $-\dfrac{2}{x}$. Les primitives de $f$ sont $F_k(x)=-\dfrac{2}{x}+k$.
**Étape 2 — Déterminer $k$.**
$F_k(1)=-2+k$. La condition $F(1)=0$ donne $-2+k=0$, soit $k=2$. Ainsi $F(x)=-\dfrac{2}{x}+2$.
**Étape 3 — Calculer $F\left(\dfrac12\right)$.**
$F\left(\dfrac12\right)=-2\times2+2=-4+2=-2$. On vérifie que $F'(x)=\dfrac{2}{x^2}=f(x)$ et que $F(1)=-2+2=0$.

> **Conclusion.** On obtient $F\left(\dfrac12\right)=\boxed{-2}$, donc la réponse est « -2 ».`,
    r`**Étape 1 — Primitiver terme à terme.**
Sur $\mathbb{R}$, une primitive de $e^x$ est $e^x$. Une primitive de $-\sin x$ est $\cos x$, car $\left(\cos x\right)'=-\sin x$. Par linéarité, $F(x)=e^x+\cos x$ est une primitive de $f(x)=e^x-\sin x$.
**Étape 2 — Écrire la famille des primitives.**
Les primitives de $f$ sur $\mathbb{R}$ sont les fonctions $F_k(x)=e^x+\cos x+k$, $k\in\mathbb{R}$. L'énoncé demande une primitive sans constante : on choisit $F(x)=e^x+\cos x$.
**Étape 3 — Vérifier.**
$F'(x)=e^x-\sin x=f(x)$. Pour $x=0$, $F(0)=e^0+\cos 0=2$.

> **Conclusion.** On obtient $F(x)=\boxed{e^x+\cos x}$, soit [code]exp(x)+cos(x)[/code].`,
    r`**Étape 1 — Dériver la fonction proposée en B.**
Sur $]0\,;\,+\infty[$, $F(x)=\dfrac{x^2}{2}+2\sqrt{x}$ est dérivable et $F'(x)=x+2\times\dfrac{1}{2\sqrt{x}}=x+\dfrac{1}{\sqrt{x}}=f(x)$. La proposition B convient.
**Étape 2 — Écarter les distracteurs.**
La dérivée de la proposition A vaut $x+\dfrac{1}{2\sqrt{x}}\ne f(x)$ ; celle de C vaut $4x+\dfrac{1}{\sqrt{x}}\ne f(x)$ ; celle de D vaut $x+\dfrac{1}{2x\sqrt{x}}\ne f(x)$. Le facteur $2$ de la primitive de $\dfrac{1}{\sqrt{x}}$ a été oublié en A.
**Étape 3 — Relire le tableau.**
Une primitive de $x$ est $\dfrac{x^2}{2}$ et une primitive de $\dfrac{1}{\sqrt{x}}$ est $2\sqrt{x}$ : on retrouve bien $x\mapsto\dfrac{x^2}{2}+2\sqrt{x}$.

> **Conclusion.** La bonne réponse est la proposition B : « $x\mapsto \dfrac{x^2}{2}+2\sqrt{x}$ ».`,
    r`**Étape 1 — Simplifier $f(x)$.**
Pour $x>0$, $f(x)=\dfrac{x^3+2x^2-1}{x}=x^2+2x-\dfrac{1}{x}$. Une primitive de $x^2$ est $\dfrac{x^3}{3}$, une primitive de $2x$ est $x^2$ et une primitive de $-\dfrac{1}{x}$ est $-\ln x$. Les primitives de $f$ sont $F_k(x)=\dfrac{x^3}{3}+x^2-\ln x+k$.
**Étape 2 — Utiliser $F(1)=0$.**
$F_k(1)=\dfrac13+1-\ln 1+k=\dfrac43+k$. Donc $\dfrac43+k=0$, soit $k=-\dfrac43$. Ainsi $F(x)=\dfrac{x^3}{3}+x^2-\ln x-\dfrac43$.
**Étape 3 — Calculer $F(2)$ et arrondir.**
$F(2)=\dfrac83+4-\ln 2-\dfrac43=\dfrac{16}{3}-\ln 2\approx5{,}333\,333-0{,}693\,147=4{,}640\,186$. L'arrondi à $10^{-2}$ près est $4{,}64$.

> **Conclusion.** On obtient $F(2)=\dfrac{16}{3}-\ln 2\approx\boxed{4.64}$.`,
    r`**Étape 1 — Identifier toutes les primitives.**
Sur $]0\,;\,+\infty[$, une primitive de $x$ est $\dfrac{x^2}{2}$ et une primitive de $-\dfrac{1}{x}$ est $-\ln x$. Les primitives de $f(x)=x-\dfrac{1}{x}$ sont donc exactement les fonctions $x\mapsto\dfrac{x^2}{2}-\ln x+k$, $k\in\mathbb{R}$.
**Étape 2 — Vérifier les propositions A et B.**
$x\mapsto\dfrac{x^2}{2}-\ln x$ correspond à $k=0$ : A est vraie. $x\mapsto\dfrac{x^2}{2}-\ln x+5$ correspond à $k=5$ : B est vraie.
**Étape 3 — Vérifier les propositions C et D.**
La dérivée de $x^2-\ln x$ vaut $2x-\dfrac{1}{x}\ne f(x)$ : C est fausse. Enfin $\ln(2x)=\ln 2+\ln x$, donc $\dfrac{x^2}{2}-\ln(2x)=\dfrac{x^2}{2}-\ln x-\ln 2$, qui est de la forme $\dfrac{x^2}{2}-\ln x+k$ avec $k=-\ln 2$ : D est vraie.

> **Conclusion.** La proposition A est vraie, la proposition B est vraie et la proposition D est vraie ; la proposition C est fausse.`,
    r`**Étape 1 — Primitiver terme à terme en la variable $t$.**
Sur $]0\,;\,+\infty[$, une primitive de $t^2$ est $\dfrac{t^3}{3}$ et une primitive de $\dfrac{1}{\sqrt{t}}$ est $2\sqrt{t}$. Les primitives de $f$ sont donc $F_k(t)=\dfrac{t^3}{3}+2\sqrt{t}+k$, $k\in\mathbb{R}$.
**Étape 2 — Utiliser $F(1)=\dfrac13$.**
$F_k(1)=\dfrac13+2\sqrt{1}+k=\dfrac13+2+k=\dfrac73+k$. La condition $\dfrac73+k=\dfrac13$ donne $k=\dfrac13-\dfrac73=-2$. Ainsi $F(t)=\dfrac{t^3}{3}+2\sqrt{t}-2$.
**Étape 3 — Contrôler.**
$F'(t)=t^2+\dfrac{1}{\sqrt{t}}=f(t)$ et $F(1)=\dfrac13+2-2=\dfrac13$. Pour $t=4$, $F(4)=\dfrac{64}{3}+4-2=\dfrac{70}{3}$.

> **Conclusion.** On obtient $F(t)=\boxed{\dfrac{t^3}{3}+2\sqrt{t}-2}$, soit [code]t^3/3+2sqrt(t)-2[/code].`,
    r`**Étape 1 — Trouver les primitives de $f$.**
Pour $x>0$, $f(x)=\dfrac{x^3+2x^2-1}{x}=x^2+2x-\dfrac{1}{x}$. Une primitive de $x^2$ est $\dfrac{x^3}{3}$, une primitive de $2x$ est $x^2$ et une primitive de $-\dfrac{1}{x}$ est $-\ln x$. Les primitives sont $F_k(x)=\dfrac{x^3}{3}+x^2-\ln x+k$.
**Étape 2 — Utiliser $F(1)=0$.**
$F_k(1)=\dfrac13+1+k=\dfrac43+k$. Donc $\dfrac43+k=0$, soit $k=-\dfrac43$. Ainsi $F(x)=\dfrac{x^3}{3}+x^2-\ln x-\dfrac43$, ce qui correspond à la proposition C.
**Étape 3 — Contrôler et écarter les distracteurs.**
$F'(x)=x^2+2x-\dfrac{1}{x}=f(x)$ et $F(1)=\dfrac13+1-0-\dfrac43=0$. La proposition A donne $F(1)=\dfrac83\ne0$ ; B a pour dérivée $3x^2+4x-\dfrac{1}{x}\ne f(x)$ ; D a pour dérivée $x^2+2x+\dfrac{1}{x}\ne f(x)$.

> **Conclusion.** La bonne réponse est la proposition C : « $F(x)=\dfrac{x^3}{3}+x^2-\ln x-\dfrac43$ ».`,
    r`**Étape 1 — Trouver les primitives de $f$.**
Sur $]0\,;\,+\infty[$, une primitive de $\dfrac{2}{x}$ est $2\ln x$ et une primitive de $\dfrac{1}{x^2}=x^{-2}$ est $-\dfrac{1}{x}$. Les primitives de $f$ sont donc $F_k(x)=2\ln x-\dfrac{1}{x}+k$, $k\in\mathbb{R}$.
**Étape 2 — Utiliser $F(1)=1$.**
$F_k(1)=2\ln 1-1+k=-1+k$. La condition $-1+k=1$ donne $k=2$. Ainsi $F(x)=2\ln x-\dfrac{1}{x}+2$.
**Étape 3 — Calculer $F(2)$ et arrondir.**
$F(2)=2\ln 2-\dfrac12+2=2\ln 2+\dfrac32\approx1{,}386\,294+1{,}5=2{,}886\,294$. L'arrondi à $10^{-3}$ près est $2{,}886$. On vérifie que $F'(x)=\dfrac{2}{x}+\dfrac{1}{x^2}=f(x)$ et que $F(1)=1$.

> **Conclusion.** On obtient $F(2)=2\ln 2+\dfrac32\approx\boxed{2.886}$.`,
    r`**Étape 1 — Vérifier les propositions A et B.**
$\left(-\dfrac{1}{x}\right)'=\dfrac{1}{x^2}$ : la proposition A est vraie. $\left(\ln x\right)'=\dfrac{1}{x}$ : la proposition B est vraie.
**Étape 2 — Vérifier la proposition C.**
$\left(2\sqrt{x}\right)'=2\times\dfrac{1}{2\sqrt{x}}=\dfrac{1}{\sqrt{x}}$ : la proposition C est vraie.
**Étape 3 — Vérifier la proposition D.**
$\left(-e^{-x}\right)'=e^{-x}$, qui n'est pas égal à $e^x$ : la proposition D est fausse. La primitive de $e^x$ est $e^x$, à constante près.

> **Conclusion.** La proposition A est vraie, la proposition B est vraie et la proposition C est vraie ; la proposition D est fausse.`,
    r`**Étape 1 — Simplifier $f(x)$.**
Pour $x>0$, $f(x)=\dfrac{x^2-1}{x}=x-\dfrac{1}{x}$. Une primitive de $x$ est $\dfrac{x^2}{2}$ et une primitive de $-\dfrac{1}{x}$ est $-\ln x$. Les primitives de $f$ sont donc $F_k(x)=\dfrac{x^2}{2}-\ln x+k$, $k\in\mathbb{R}$.
**Étape 2 — Utiliser $F(1)=0$.**
$F_k(1)=\dfrac{1}{2}-\ln 1+k=\dfrac12+k$. La condition $\dfrac12+k=0$ donne $k=-\dfrac12$. Ainsi $F(x)=\dfrac{x^2}{2}-\ln x-\dfrac12$.
**Étape 3 — Contrôler.**
$F'(x)=x-\dfrac{1}{x}=f(x)$ et $F(1)=\dfrac12-0-\dfrac12=0$. Pour $x=2$, $F(2)=2-\ln 2-\dfrac12=\dfrac32-\ln 2$.

> **Conclusion.** On obtient $F(x)=\boxed{\dfrac{x^2}{2}-\ln x-\dfrac12}$, soit [code]x^2/2-ln(x)-1/2[/code].`,
    r`**Étape 1 — Simplifier $f(x)$.**
Pour $x>0$, $f(x)=\dfrac{x^3-2x^2+1}{x^2}=x-2+\dfrac{1}{x^2}$. Une primitive de $x$ est $\dfrac{x^2}{2}$, une primitive de $-2$ est $-2x$ et une primitive de $\dfrac{1}{x^2}$ est $-\dfrac{1}{x}$. Les primitives de $f$ sont $F_k(x)=\dfrac{x^2}{2}-2x-\dfrac{1}{x}+k$.
**Étape 2 — Utiliser $F(1)=0$.**
$F_k(1)=\dfrac12-2-1+k=-\dfrac52+k$. Donc $-\dfrac52+k=0$, soit $k=\dfrac52$. Ainsi $F(x)=\dfrac{x^2}{2}-2x-\dfrac{1}{x}+\dfrac52$, proposition D.
**Étape 3 — Contrôler et écarter.**
$F'(x)=x-2+\dfrac{1}{x^2}=f(x)$ et $F(1)=\dfrac12-2-1+\dfrac52=0$. La proposition A a pour dérivée $x-2-\dfrac{1}{x^2}$ et donne $F(1)=1$ ; B vérifie $F(1)=\dfrac12-2-1+\dfrac72=1\ne0$ ; C a pour dérivée $2x-2+\dfrac{1}{x^2}\ne f(x)$.

> **Conclusion.** La bonne réponse est la proposition D : « $F(x)=\dfrac{x^2}{2}-2x-\dfrac{1}{x}+\dfrac52$ ».`,
    r`**Étape 1 — Trouver les primitives de $f$.**
Pour $x>0$, $f(x)=\dfrac{x^3+2x^2-1}{x}=x^2+2x-\dfrac{1}{x}$. Une primitive est $\dfrac{x^3}{3}+x^2-\ln x$ ; les primitives de $f$ sont donc $F_k(x)=\dfrac{x^3}{3}+x^2-\ln x+k$.
**Étape 2 — Utiliser $F(1)=\dfrac13$.**
$F_k(1)=\dfrac13+1-\ln 1+k=\dfrac43+k$. La condition $\dfrac43+k=\dfrac13$ donne $k=\dfrac13-\dfrac43=-1$. Ainsi $F(x)=\dfrac{x^3}{3}+x^2-\ln x-1$.
**Étape 3 — Calculer $F(e)$ et arrondir.**
$F(e)=\dfrac{e^3}{3}+e^2-\ln e-1=\dfrac{e^3}{3}+e^2-2\approx6{,}695\,179+7{,}389\,056-2=12{,}084\,235$. L'arrondi à $10^{-2}$ près est $12{,}08$. On contrôle que $F'(x)=x^2+2x-\dfrac{1}{x}=f(x)$ et que $F(1)=\dfrac13$.

> **Conclusion.** On obtient $F(e)=\dfrac{e^3}{3}+e^2-2\approx\boxed{12.08}$.`,
    r`**Étape 1 — Vérifier les propositions A et B.**
$\left(-\dfrac{1}{2x^2}\right)'=-\dfrac12\times(-2)x^{-3}=x^{-3}$ : la proposition A est vraie. $\left(-\dfrac{1}{x}+\ln x\right)'=\dfrac{1}{x^2}+\dfrac{1}{x}$ : la proposition B est vraie.
**Étape 2 — Vérifier la proposition C.**
$\left(-\sin x\right)'=-\cos x$, qui est l'opposé de $\cos x$ : la proposition C est fausse. La primitive de $\cos x$ est $\sin x$.
**Étape 3 — Vérifier la proposition D.**
Pour tout réel $k$, $\left(e^x+k\right)'=e^x$ : la proposition D est vraie. Les primitives de $e^x$ sur $\mathbb{R}$ sont bien toutes les fonctions $x\mapsto e^x+k$.

> **Conclusion.** La proposition A est vraie, la proposition B est vraie et la proposition D est vraie ; la proposition C est fausse.`,
    r`**Étape 1 — Simplifier $f(x)$.**
Pour $x>0$, $f(x)=\dfrac{2x^3-x+3}{x}=2x^2-1+\dfrac{3}{x}$. Une primitive de $2x^2$ est $\dfrac{2x^3}{3}$, une primitive de $-1$ est $-x$ et une primitive de $\dfrac{3}{x}$ est $3\ln x$. Les primitives de $f$ sont $F_k(x)=\dfrac{2x^3}{3}-x+3\ln x+k$.
**Étape 2 — Utiliser $F(1)=0$.**
$F_k(1)=\dfrac23-1+3\ln 1+k=\dfrac23-1+k=-\dfrac13+k$. La condition $-\dfrac13+k=0$ donne $k=\dfrac13$. Ainsi $F(x)=\dfrac{2x^3}{3}-x+3\ln x+\dfrac13$.
**Étape 3 — Contrôler.**
$F'(x)=2x^2-1+\dfrac{3}{x}=f(x)$ et $F(1)=\dfrac23-1+0+\dfrac13=0$. Pour $x=3$, $F(3)=18-3+3\ln 3+\dfrac13=\dfrac{46}{3}+3\ln 3$.

> **Conclusion.** On obtient $F(x)=\boxed{\dfrac{2x^3}{3}-x+3\ln x+\dfrac13}$, soit [code]2x^3/3-x+3ln(x)+1/3[/code].`,
    r`**Étape 1 — Dériver le premier terme.**
Sur $]0\,;\,+\infty[$, $u(x)=\dfrac{x^2}{2}\ln x$ est un produit : $u'(x)=x\ln x+\dfrac{x^2}{2}\times\dfrac{1}{x}=x\ln x+\dfrac{x}{2}$.
**Étape 2 — Dériver le second terme et simplifier.**
La dérivée de $-\dfrac{x^2}{4}$ vaut $-\dfrac{2x}{4}=-\dfrac{x}{2}$. Ainsi $F'(x)=x\ln x+\dfrac{x}{2}-\dfrac{x}{2}=x\ln x$. La fonction $F$ est donc une primitive de $x\mapsto x\ln x$, proposition B.
**Étape 3 — Écarter les distracteurs.**
La dérivée de $F$ vaut $x\ln x$, qui diffère de $x\ln x+\dfrac{x}{2}$ (proposition A), de $\ln x$ (proposition C) et de $x\ln x-x$ (proposition D).

> **Conclusion.** La bonne réponse est la proposition B : « $x\mapsto x\ln x$ ».`,
    r`**Étape 1 — Déterminer le coefficient $a$.**
Sur $]0\,;\,+\infty[$, $G(x)=\dfrac{x^2}{2}\ln x+ax^2$ est dérivable et $G'(x)=x\ln x+\dfrac{x}{2}+2ax=x\ln x+\left(\dfrac12+2a\right)x$. Pour que $G'$ soit égale à $f(x)=x\ln x$ pour tout $x>0$, il faut $\dfrac12+2a=0$, soit $a=-\dfrac14$.
**Étape 2 — Déterminer la constante $k$.**
On a donc $G(x)=\dfrac{x^2}{2}\ln x-\dfrac{x^2}{4}$, et $F(x)=G(x)+k$. La condition $F(1)=0$ donne $0-\dfrac14+k=0$, soit $k=\dfrac14$. Ainsi $F(x)=\dfrac{x^2}{2}\ln x-\dfrac{x^2}{4}+\dfrac14$.
**Étape 3 — Calculer $F(e)$ et arrondir.**
$F(e)=\dfrac{e^2}{2}\times1-\dfrac{e^2}{4}+\dfrac14=\dfrac{e^2}{4}+\dfrac14=\dfrac{e^2+1}{4}\approx\dfrac{7{,}389\,056+1}{4}=2{,}097\,264$. L'arrondi à $10^{-3}$ près est $2{,}097$. On contrôle que $F'(x)=x\ln x$ et que $F(1)=0$.

> **Conclusion.** On obtient $F(e)=\dfrac{e^2+1}{4}\approx\boxed{2.097}$.`,
    r`**Étape 1 — Trouver les primitives de $f$.**
Sur $]0\,;\,+\infty[$, une primitive de $\ln x$ est $x\ln x-x$, car sa dérivée vaut $\ln x+x\times\dfrac{1}{x}-1=\ln x$. Une primitive de $-\dfrac{1}{x^2}=-x^{-2}$ est $+\dfrac{1}{x}$, car $\left(\dfrac{1}{x}\right)'=-\dfrac{1}{x^2}$. Les primitives de $f$ sont donc $F_k(x)=x\ln x-x+\dfrac{1}{x}+k$.
**Étape 2 — Utiliser $F(1)=0$.**
$F_k(1)=1\times\ln 1-1+1+k=k$. La condition $F(1)=0$ donne $k=0$. Ainsi $F(x)=x\ln x-x+\dfrac{1}{x}$.
**Étape 3 — Contrôler et écarter les distracteurs.**
$F'(x)=\ln x+1-1-\dfrac{1}{x^2}=\ln x-\dfrac{1}{x^2}=f(x)$. La proposition A donne $F(1)=1\ne0$ ; B a pour dérivée $\ln x+2-\dfrac{1}{x^2}\ne f(x)$ ; D a pour dérivée $\ln x+\dfrac{1}{x^2}\ne f(x)$.

> **Conclusion.** La bonne réponse est la proposition C : « $F(x)=x\ln x-x+\dfrac{1}{x}$ ».`,
    r`**Étape 1 — Trouver une primitive de $\ln$.**
Sur $]0\,;\,+\infty[$, posons $G(x)=x\ln x-x$. La règle du produit donne $G'(x)=1\times\ln x+x\times\dfrac{1}{x}-1=\ln x+1-1=\ln x$. Les primitives de $f(x)=\ln x$ sont donc les fonctions $F_k(x)=x\ln x-x+k$, $k\in\mathbb{R}$.
**Étape 2 — Déterminer $k$ avec $F(1)=0$.**
$F_k(1)=1\times\ln 1-1+k=-1+k$. La condition $F(1)=0$ donne $-1+k=0$, soit $k=1$. Ainsi $F(x)=x\ln x-x+1$.
**Étape 3 — Calculer $F(e)$.**
$F(e)=e\times\ln e-e+1=e-e+1=1$. On vérifie que $F'(x)=\ln x=f(x)$ (la constante $1$ disparaît) et que $F(1)=0-1+1=0$ : la primitive trouvée convient.

> **Conclusion.** On obtient $F(e)=\boxed{1}$, donc la réponse est « 1 ».`,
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
  "tle-primitives-composees-s0": [
    r`**Étape 1 — Appliquer le théorème de dérivation d'une composée.**
Si $u$ est dérivable sur $I$ et $v$ dérivable sur un intervalle contenant $u(I)$, alors $x\mapsto v(u(x))$ est dérivable sur $I$ et $\left(v\circ u\right)'(x)=v'(u(x))\times u'(x)$.
**Étape 2 — Identifier la bonne proposition.**
La dérivée fait intervenir $v'$ évaluée en $u(x)$, multipliée par $u'(x)$ : c'est la proposition B.
**Étape 3 — Écarter les distracteurs.**
La proposition A oublie le facteur $u'(x)$ ; la proposition C évalue $v'$ en $x$ au lieu de $u(x)$ ; la proposition D ajoute un terme $v(u(x))$ qui n'apparaît pas dans la formule.

> **Conclusion.** La bonne réponse est la proposition B : « $x\mapsto v'(u(x))\times u'(x)$ ».`,
    r`**Étape 1 — Reconnaître la forme composée.**
On pose $u(x)=x^2+1$, donc $u'(x)=2x$, et $v'(X)=X^3$, d'où $v(X)=\dfrac{X^4}{4}$. Ainsi $f(x)=v'(u(x))\times u'(x)$ et les primitives de $f$ sur $\mathbb{R}$ sont $F_k(x)=\dfrac{(x^2+1)^4}{4}+k$.
**Étape 2 — Utiliser $F(0)=0$.**
$F_k(0)=\dfrac{(0+1)^4}{4}+k=\dfrac14+k$. La condition $F(0)=0$ donne $k=-\dfrac14$. Ainsi $F(x)=\dfrac{(x^2+1)^4}{4}-\dfrac14$.
**Étape 3 — Calculer $F(1)$ et contrôler.**
$F(1)=\dfrac{2^4}{4}-\dfrac14=\dfrac{16}{4}-\dfrac14=\dfrac{15}{4}=3{,}75$. On vérifie que $F'(x)=\dfrac14\times4(x^2+1)^3\times2x=2x(x^2+1)^3=f(x)$ et que $F(0)=\dfrac14-\dfrac14=0$.

> **Conclusion.** On obtient $F(1)=\dfrac{15}{4}=\boxed{3.75}$.`,
    r`**Étape 1 — Dériver la composée.**
$F$ est de la forme $\dfrac13 w^3$ avec $w(x)=x^2+3$, donc $w'(x)=2x$. Ainsi $F'(x)=\dfrac13\times3(x^2+3)^2\times2x=2x(x^2+3)^2$.
**Étape 2 — Évaluer en $x=1$.**
$F'(1)=2\times1\times(1^2+3)^2=2\times4^2=2\times16=32$.
**Étape 3 — Contrôler par un calcul direct.**
$(x^2+3)^3$ a pour dérivée $3(x^2+3)^2\times2x=6x(x^2+3)^2$, et en divisant par $3$ on obtient bien $2x(x^2+3)^2$. En $x=1$, cela donne $32$.

> **Conclusion.** On obtient $F'(1)=\boxed{32}$, donc la réponse est « 32 ».`,
    r`**Étape 1 — Identifier $u$ et $u'$.**
On pose $u(x)=x^3+2$, donc $u'(x)=3x^2$. Le facteur $3x^2$ est bien présent dans $f(x)=3x^2(x^3+2)^4$, qui s'écrit donc $f(x)=u'(x)\times u(x)^4$.
**Étape 2 — Identifier $v$.**
On reconnaît $v'(X)=X^4$, donc $v(X)=\dfrac{X^5}{5}$. Par la formule de la composée, $F(x)=v(u(x))=\dfrac{(x^3+2)^5}{5}$ est une primitive de $f$ sur $\mathbb{R}$.
**Étape 3 — Vérifier.**
$F'(x)=\dfrac15\times5(x^3+2)^4\times3x^2=3x^2(x^3+2)^4=f(x)$. Les primitives de $f$ sont $x\mapsto\dfrac{(x^3+2)^5}{5}+k$.

> **Conclusion.** On obtient $F(x)=\boxed{\dfrac{(x^3+2)^5}{5}}$, soit [code](x^3+2)^5/5[/code].`,
    r`**Étape 1 — Dériver la fonction proposée en A.**
On pose $u(x)=x^2+3x-1$, donc $u'(x)=2x+3$, et $F(x)=\dfrac{u(x)^3}{3}$. Alors $F'(x)=\dfrac13\times3u(x)^2\times u'(x)=(x^2+3x-1)^2(2x+3)=f(x)$. La proposition A convient.
**Étape 2 — Écarter les distracteurs.**
La dérivée de $2(x^2+3x-1)^3$ vaut $6(x^2+3x-1)^2(2x+3)\ne f(x)$ ; celle de $(x^2+3x-1)^3$ vaut $3(x^2+3x-1)^2(2x+3)\ne f(x)$ ; la proposition D est le produit de $u^2$ par $u'$ divisé par $2$, de dérivée $u'^2u+\dfrac{u^2u''}{2}\ne f(x)$.
**Étape 3 — Relier à la formule générale.**
Ici $v'(X)=X^2$, donc $v(X)=\dfrac{X^3}{3}$, et $f(x)=v'(u(x))\times u'(x)$ : une primitive est $v(u(x))=\dfrac{(x^2+3x-1)^3}{3}$.

> **Conclusion.** La bonne réponse est la proposition A : « $x\mapsto \dfrac{(x^2+3x-1)^3}{3}$ ».`,
    r`**Étape 1 — Reconnaître la forme composée.**
On pose $u(x)=x^2-4$, donc $u'(x)=2x$, et $v'(X)=X^3$, d'où $v(X)=\dfrac{X^4}{4}$. Les primitives de $f(x)=2x(x^2-4)^3$ sur $\mathbb{R}$ sont donc $F_k(x)=\dfrac{(x^2-4)^4}{4}+k$.
**Étape 2 — Utiliser $F(0)=0$.**
$F_k(0)=\dfrac{(0-4)^4}{4}+k=\dfrac{256}{4}+k=64+k$. La condition $F(0)=0$ donne $k=-64$. Ainsi $F(x)=\dfrac{(x^2-4)^4}{4}-64$.
**Étape 3 — Calculer $F(1)$ et contrôler.**
$F(1)=\dfrac{(1-4)^4}{4}-64=\dfrac{81}{4}-64=20{,}25-64=-43{,}75$. On vérifie que $F'(x)=2x(x^2-4)^3=f(x)$ et que $F(0)=64-64=0$.

> **Conclusion.** On obtient $F(1)=\dfrac{81}{4}-64=\boxed{-43.75}$.`,
    r`**Étape 1 — Identifier toutes les primitives.**
On pose $u(x)=x^2+5$, donc $u'(x)=2x$, et $v'(X)=X^2$, d'où $v(X)=\dfrac{X^3}{3}$. Les primitives de $f(x)=2x(x^2+5)^2$ sur $\mathbb{R}$ sont donc exactement les fonctions $x\mapsto\dfrac{(x^2+5)^3}{3}+k$, $k\in\mathbb{R}$.
**Étape 2 — Vérifier les propositions A et B.**
$x\mapsto\dfrac{(x^2+5)^3}{3}$ correspond à $k=0$ : la proposition A est vraie. $x\mapsto\dfrac{(x^2+5)^3}{3}-7$ correspond à $k=-7$ : la proposition B est vraie.
**Étape 3 — Vérifier les propositions C et D.**
La dérivée de $\dfrac{(x^2+5)^3}{2}$ vaut $\dfrac32(x^2+5)^2\times2x=3x(x^2+5)^2\ne f(x)$ : C est fausse. La dérivée de $(x^2+5)^3$ vaut $6x(x^2+5)^2\ne f(x)$ : D est fausse.

> **Conclusion.** La proposition A est vraie et la proposition B est vraie ; la proposition C est fausse et la proposition D est fausse.`,
    r`**Étape 1 — Identifier $u$, $u'$ et $v$.**
On pose $u(x)=x^3-1$, donc $u'(x)=3x^2$. Ainsi $f(x)=u'(x)\times u(x)^2$. On reconnaît $v'(X)=X^2$, donc $v(X)=\dfrac{X^3}{3}$, et les primitives de $f$ sur $\mathbb{R}$ sont $F_k(x)=\dfrac{(x^3-1)^3}{3}+k$.
**Étape 2 — Utiliser $F(0)=0$.**
$F_k(0)=\dfrac{(0-1)^3}{3}+k=-\dfrac13+k$. La condition $F(0)=0$ donne $k=\dfrac13$. Ainsi $F(x)=\dfrac{(x^3-1)^3}{3}+\dfrac13$.
**Étape 3 — Contrôler.**
$F'(x)=\dfrac13\times3(x^3-1)^2\times3x^2=3x^2(x^3-1)^2=f(x)$ et $F(0)=-\dfrac13+\dfrac13=0$. Pour $x=1$, $F(1)=\dfrac13$.

> **Conclusion.** On obtient $F(x)=\boxed{\dfrac{(x^3-1)^3}{3}+\dfrac13}$, soit [code](x^3-1)^3/3+1/3[/code].`,
    r`**Étape 1 — Ajuster le facteur $u'$.**
On pose $u(x)=x^2+2x+3$, donc $u'(x)=2x+2=2(x+1)$. Ainsi $(x+1)=\dfrac{u'(x)}{2}$ et $f(x)=\dfrac12\,u'(x)\,u(x)^3$.
**Étape 2 — Primitiver la forme composée.**
Avec $v'(X)=X^3$, on a $v(X)=\dfrac{X^4}{4}$, donc les primitives de $f$ sont $F_k(x)=\dfrac12\times\dfrac{(x^2+2x+3)^4}{4}+k=\dfrac{(x^2+2x+3)^4}{8}+k$.
**Étape 3 — Utiliser $F(0)=0$ et écarter les distracteurs.**
$F_k(0)=\dfrac{3^4}{8}+k=\dfrac{81}{8}+k$. Donc $\dfrac{81}{8}+k=0$, soit $k=-\dfrac{81}{8}$, ce qui donne la proposition C. La proposition A a pour dérivée $2(x+1)(x^2+2x+3)^3\ne f(x)$ ; B vérifie $F(0)=\dfrac{81}{4}\ne0$ ; D vérifie $F(0)=\dfrac{81}{8}\ne0$.

> **Conclusion.** La bonne réponse est la proposition C : « $F(x)=\dfrac{(x^2+2x+3)^4}{8}-\dfrac{81}{8}$ ».`,
    r`**Étape 1 — Reconnaître la forme composée.**
On pose $u(x)=x^2+4x-1$, donc $u'(x)=2x+4$. Ainsi $f(x)=u'(x)\times u(x)^3$. Avec $v'(X)=X^3$ et $v(X)=\dfrac{X^4}{4}$, les primitives de $f$ sur $\mathbb{R}$ sont $F_k(x)=\dfrac{(x^2+4x-1)^4}{4}+k$.
**Étape 2 — Utiliser $F(0)=1$.**
$F_k(0)=\dfrac{(-1)^4}{4}+k=\dfrac14+k$. La condition $F(0)=1$ donne $k=\dfrac34$. Ainsi $F(x)=\dfrac{(x^2+4x-1)^4}{4}+\dfrac34$.
**Étape 3 — Calculer $F(1)$ et contrôler.**
$u(1)=1+4-1=4$, donc $F(1)=\dfrac{4^4}{4}+\dfrac34=64+0{,}75=64{,}75$. On vérifie que $F'(x)=(2x+4)(x^2+4x-1)^3=f(x)$ et que $F(0)=\dfrac14+\dfrac34=1$.

> **Conclusion.** On obtient $F(1)=\boxed{64.75}$.`,
    r`**Étape 1 — Vérifier la proposition A.**
C'est exactement la formule de dérivation d'une composée lue à l'envers : si $f(x)=v'(u(x))\times u'(x)$, alors $\left(v(u(x))\right)'=v'(u(x))\times u'(x)=f(x)$, donc $x\mapsto v(u(x))$ est une primitive de $f$ sur $I$. A est vraie.
**Étape 2 — Vérifier les propositions B et D.**
Avec $u(x)=x^2+1$ et $v(X)=\dfrac{X^4}{4}$, on a $u'(x)=2x$ et $v'(u(x))\times u'(x)=(x^2+1)^3\times2x=f(x)$ : B est vraie. Les primitives sont $v(u(x))+k=\dfrac{(x^2+1)^4}{4}+k$ : D est vraie.
**Étape 3 — Vérifier la proposition C.**
La dérivée de $(x^2+1)^4$ vaut $4(x^2+1)^3\times2x=8x(x^2+1)^3$, soit $4f(x)$ et non $f(x)$ : C est fausse.

> **Conclusion.** La proposition A est vraie, la proposition B est vraie et la proposition D est vraie ; la proposition C est fausse.`,
    r`**Étape 1 — Identifier $u$ et $u'$.**
On pose $u(x)=x^2+x+2$, donc $u'(x)=2x+1$. Ainsi $f(x)=u'(x)\times u(x)^4$, et les primitives de $f$ sur $\mathbb{R}$ sont $F_k(x)=\dfrac{(x^2+x+2)^5}{5}+k$.
**Étape 2 — Utiliser $F(0)=0$.**
$F_k(0)=\dfrac{2^5}{5}+k=\dfrac{32}{5}+k$. La condition $F(0)=0$ donne $k=-\dfrac{32}{5}$. Ainsi $F(x)=\dfrac{(x^2+x+2)^5}{5}-\dfrac{32}{5}$.
**Étape 3 — Contrôler.**
$F'(x)=\dfrac15\times5(x^2+x+2)^4\times(2x+1)=(2x+1)(x^2+x+2)^4=f(x)$ et $F(0)=\dfrac{32}{5}-\dfrac{32}{5}=0$. Pour $x=1$, $F(1)=\dfrac{4^5}{5}-\dfrac{32}{5}=\dfrac{1024-32}{5}=\dfrac{992}{5}$.

> **Conclusion.** On obtient $F(x)=\boxed{\dfrac{(x^2+x+2)^5}{5}-\dfrac{32}{5}}$, soit [code](x^2+x+2)^5/5-32/5[/code].`,
    r`**Étape 1 — Ajuster le facteur $u'$.**
On pose $u(x)=x^3+1$, donc $u'(x)=3x^2$, d'où $x^2=\dfrac{u'(x)}{3}$. Ainsi $f(x)=x^2(x^3+1)^2=\dfrac13\,u'(x)\,u(x)^2$. Avec $v'(X)=X^2$ et $v(X)=\dfrac{X^3}{3}$, les primitives de $f$ sont $F_k(x)=\dfrac13\times\dfrac{(x^3+1)^3}{3}+k=\dfrac{(x^3+1)^3}{9}+k$.
**Étape 2 — Utiliser $F(0)=0$.**
$F_k(0)=\dfrac{1}{9}+k$. La condition $F(0)=0$ donne $k=-\dfrac19$. Ainsi $F(x)=\dfrac{(x^3+1)^3}{9}-\dfrac19$, ce qui correspond à la proposition D.
**Étape 3 — Contrôler et écarter les distracteurs.**
$F'(x)=\dfrac19\times3(x^3+1)^2\times3x^2=x^2(x^3+1)^2=f(x)$ et $F(0)=\dfrac19-\dfrac19=0$. La proposition A a pour dérivée $3x^2(x^3+1)^2\ne f(x)$ ; B vérifie $F(0)=\dfrac29\ne0$ ; C vérifie $F(0)=\dfrac13\ne0$.

> **Conclusion.** La bonne réponse est la proposition D : « $F(x)=\dfrac{(x^3+1)^3}{9}-\dfrac19$ ».`,
    r`**Étape 1 — Ajuster le facteur $u'$.**
On pose $u(x)=x^3-2$, donc $u'(x)=3x^2$, d'où $x^2=\dfrac{u'(x)}{3}$. Alors $f(x)=x^2(x^3-2)^4=\dfrac13\,u'(x)\,u(x)^4$, et les primitives de $f$ sur $\mathbb{R}$ sont $F_k(x)=\dfrac{(x^3-2)^5}{15}+k$.
**Étape 2 — Utiliser $F(0)=0$.**
$F_k(0)=\dfrac{(-2)^5}{15}+k=-\dfrac{32}{15}+k$. La condition $F(0)=0$ donne $k=\dfrac{32}{15}$. Ainsi $F(x)=\dfrac{(x^3-2)^5}{15}+\dfrac{32}{15}$.
**Étape 3 — Calculer $F(1)$ et arrondir.**
$F(1)=\dfrac{(1-2)^5}{15}+\dfrac{32}{15}=\dfrac{-1+32}{15}=\dfrac{31}{15}\approx2{,}066\,667$. L'arrondi à $10^{-3}$ près est $2{,}067$. On vérifie que $F'(x)=\dfrac13(x^3-2)^4\times3x^2=x^2(x^3-2)^4=f(x)$ et que $F(0)=0$.

> **Conclusion.** On obtient $F(1)=\dfrac{31}{15}\approx\boxed{2.067}$.`,
    r`**Étape 1 — Vérifier la proposition A.**
La dérivée de $\dfrac{(x^2+3)^4}{8}$ vaut $\dfrac18\times4(x^2+3)^3\times2x=x(x^2+3)^3$ : la proposition A est vraie.
**Étape 2 — Vérifier les propositions B et C.**
La dérivée de $\dfrac{(2x+1)^5}{5}$ vaut $\dfrac15\times5(2x+1)^4\times2=2(2x+1)^4$, qui est le double de $(2x+1)^4$ : il manque un facteur $\dfrac12$ (la primitive correcte est $\dfrac{(2x+1)^5}{10}$). La proposition B est fausse. La proposition C est la formule du cours sur la dérivation d'une composée : elle est vraie.
**Étape 3 — Vérifier la proposition D.**
La dérivée de $(x^2+x)^3$ vaut $3(x^2+x)^2\times(2x+1)=3(2x+1)(x^2+x)^2$ : la proposition D est vraie.

> **Conclusion.** La proposition A est vraie, la proposition C est vraie et la proposition D est vraie ; la proposition B est fausse.`,
    r`**Étape 1 — Ajuster le facteur $u'$.**
On pose $u(x)=x^2+4x+1$, donc $u'(x)=2x+4=2(x+2)$. Ainsi $(x+2)=\dfrac{u'(x)}{2}$ et $f(x)=\dfrac12\,u'(x)\,u(x)^3$.
**Étape 2 — Primitiver.**
Avec $v'(X)=X^3$ et $v(X)=\dfrac{X^4}{4}$, les primitives de $f$ sur $\mathbb{R}$ sont $F_k(x)=\dfrac12\times\dfrac{(x^2+4x+1)^4}{4}+k=\dfrac{(x^2+4x+1)^4}{8}+k$.
**Étape 3 — Utiliser $F(0)=0$ et contrôler.**
$F_k(0)=\dfrac{1}{8}+k$, donc $k=-\dfrac18$ et $F(x)=\dfrac{(x^2+4x+1)^4}{8}-\dfrac18$. On vérifie que $F'(x)=\dfrac18\times4(x^2+4x+1)^3\times(2x+4)=(x+2)(x^2+4x+1)^3=f(x)$ et que $F(0)=0$.

> **Conclusion.** On obtient $F(x)=\boxed{\dfrac{(x^2+4x+1)^4}{8}-\dfrac18}$, soit [code](x^2+4x+1)^4/8-1/8[/code].`,
    r`**Étape 1 — Reconnaître une composée.**
On pose $u(x)=x^3+3x$, donc $u'(x)=3x^2+3=3(x^2+1)$, et $F(x)=\dfrac{u(x)^4}{12}$. Alors $F'(x)=\dfrac1{12}\times4u(x)^3\times u'(x)=\dfrac13\,u(x)^3\times3(x^2+1)=(x^2+1)(x^3+3x)^3$.
**Étape 2 — Comparer aux propositions.**
On retrouve $(x^2+1)(x^3+3x)^3$, qui est la proposition B.
**Étape 3 — Écarter les distracteurs.**
La proposition A utilise $u^4$ au lieu de $u^3$ ; la proposition C divise par $3$ en trop ; la proposition D multiplie par $12$ au lieu de diviser.

> **Conclusion.** La bonne réponse est la proposition B : « $(x^2+1)(x^3+3x)^3$ ».`,
    r`**Étape 1 — Ajuster le facteur $u'$.**
On pose $u(x)=x^3+3x+2$, donc $u'(x)=3x^2+3=3(x^2+1)$. Ainsi $(x^2+1)=\dfrac{u'(x)}{3}$ et $f(x)=\dfrac13\,u'(x)\,u(x)^2$. Avec $v'(X)=X^2$ et $v(X)=\dfrac{X^3}{3}$, les primitives de $f$ sur $\mathbb{R}$ sont $F_k(x)=\dfrac13\times\dfrac{(x^3+3x+2)^3}{3}+k=\dfrac{(x^3+3x+2)^3}{9}+k$.
**Étape 2 — Utiliser $F(0)=0$.**
$F_k(0)=\dfrac{2^3}{9}+k=\dfrac89+k$. La condition $F(0)=0$ donne $k=-\dfrac89$. Ainsi $F(x)=\dfrac{(x^3+3x+2)^3}{9}-\dfrac89$.
**Étape 3 — Calculer $F(1)$ et arrondir.**
$u(1)=1+3+2=6$, donc $F(1)=\dfrac{6^3}{9}-\dfrac89=\dfrac{216}{9}-\dfrac89=24-\dfrac89=\dfrac{208}{9}\approx23{,}111\,111$. L'arrondi à $10^{-3}$ près est $23{,}111$. On vérifie que $F'(x)=\dfrac13(x^3+3x+2)^2\times3(x^2+1)=f(x)$ et que $F(0)=0$.

> **Conclusion.** On obtient $F(1)=\dfrac{208}{9}\approx\boxed{23.111}$.`,
    r`**Étape 1 — Dériver $F_a$.**
On pose $u(x)=x^2+3x+5$, donc $u'(x)=2x+3$. Alors $F_a(x)=a\,u(x)^4$ et $F_a'(x)=a\times4u(x)^3\times u'(x)=4a(2x+3)(x^2+3x+5)^3$.
**Étape 2 — Identifier le coefficient.**
On veut $F_a'(x)=f(x)=(2x+3)(x^2+3x+5)^3$ pour tout réel $x$. En comparant les coefficients, $4a=1$, soit $a=\dfrac14$. La proposition C est la bonne.
**Étape 3 — Contrôler et écarter les distracteurs.**
Pour $a=\dfrac14$, $F_a'(x)=\dfrac14\times4(2x+3)(x^2+3x+5)^3=f(x)$. Pour $a=4$, on obtient $16f(x)$ ; pour $a=1$, on obtient $4f(x)$ : A et B sont fausses, et une valeur de $a$ convient bien, donc D est fausse.

> **Conclusion.** La bonne réponse est la proposition C : « $a=\dfrac14$ ».`,
    r`**Étape 1 — Ajuster le facteur $u'$.**
On pose $u(x)=x^3-3x^2+1$, donc $u'(x)=3x^2-6x=3(x^2-2x)$. Ainsi $(x^2-2x)=\dfrac{u'(x)}{3}$ et $f(x)=\dfrac13\,u'(x)\,u(x)^3$. Avec $v'(X)=X^3$ et $v(X)=\dfrac{X^4}{4}$, les primitives de $f$ sur $\mathbb{R}$ sont $F_k(x)=\dfrac13\times\dfrac{(x^3-3x^2+1)^4}{4}+k=\dfrac{(x^3-3x^2+1)^4}{12}+k$.
**Étape 2 — Utiliser $F(0)=0$.**
$F_k(0)=\dfrac{1^4}{12}+k=\dfrac1{12}+k$. La condition $F(0)=0$ donne $k=-\dfrac1{12}$. Ainsi $F(x)=\dfrac{(x^3-3x^2+1)^4}{12}-\dfrac1{12}$.
**Étape 3 — Calculer $F(1)$.**
$u(1)=1-3+1=-1$, donc $F(1)=\dfrac{(-1)^4}{12}-\dfrac1{12}=\dfrac1{12}-\dfrac1{12}=0$. On vérifie que $F'(x)=\dfrac13(x^3-3x^2+1)^3\times3(x^2-2x)=f(x)$ et que $F(0)=\dfrac1{12}-\dfrac1{12}=0$.

> **Conclusion.** On obtient $F(1)=\boxed{0}$, donc la réponse est « 0 ».`,
  ],
  "tle-primitives-composees-s1": [
    r`**Étape 1 — Appliquer la formule des puissances composées.**
Pour tout entier relatif $n\ne-1$ et toute fonction $u$ dérivable sur $I$, la fonction $x\mapsto\dfrac{u(x)^{n+1}}{n+1}$ a pour dérivée $\dfrac{(n+1)u(x)^n\times u'(x)}{n+1}=u'(x)u(x)^n$. C'est donc une primitive de $x\mapsto u'(x)u(x)^n$.
**Étape 2 — Identifier la bonne proposition.**
La formule donne la proposition A, valable sur $I$ si $n\ge0$ et sur un intervalle où $u$ ne s'annule pas si $n\le-2$.
**Étape 3 — Écarter les distracteurs.**
La proposition B omet le facteur $u'$ et divise par $n$ au lieu de $n+1$ ; C oublie la division par $n+1$ ; D multiplie par $(n+1)u'$ au lieu de diviser par $n+1$.

> **Conclusion.** La bonne réponse est la proposition A : « $x\mapsto \dfrac{u(x)^{n+1}}{n+1}$ ».`,
    r`**Étape 1 — Identifier $u$ et $u'$.**
On pose $u(x)=x^3+2x$, donc $u'(x)=3x^2+2$. Ainsi $f(x)=u'(x)\,u(x)^5$ et les primitives de $f$ sur $\mathbb{R}$ sont $F_k(x)=\dfrac{(x^3+2x)^6}{6}+k$.
**Étape 2 — Utiliser $F(0)=0$.**
$F_k(0)=\dfrac{0^6}{6}+k=k$. La condition $F(0)=0$ donne $k=0$. Ainsi $F(x)=\dfrac{(x^3+2x)^6}{6}$.
**Étape 3 — Calculer $F(1)$ et contrôler.**
$u(1)=1+2=3$, donc $F(1)=\dfrac{3^6}{6}=\dfrac{729}{6}=121{,}5$. On vérifie que $F'(x)=\dfrac16\times6(x^3+2x)^5\times(3x^2+2)=f(x)$ et que $F(0)=0$.

> **Conclusion.** On obtient $F(1)=\dfrac{729}{6}=\boxed{121.5}$.`,
    r`**Étape 1 — Dériver le logarithme composé.**
Sur $]0\,;\,+\infty[$, $x^2+3x+1>0$ et $F(x)=\ln(u(x))$ avec $u(x)=x^2+3x+1$. Donc $F'(x)=\dfrac{u'(x)}{u(x)}=\dfrac{2x+3}{x^2+3x+1}$.
**Étape 2 — Évaluer en $x=1$.**
$F'(1)=\dfrac{2\times1+3}{1^2+3\times1+1}=\dfrac{5}{5}=1$.
**Étape 3 — Contrôler.**
En $x=1$, $u(1)=5>0$, donc $F$ est bien dérivable en $1$ et $F'(1)=1$. On peut aussi vérifier qu'au voisinage de $1$, $F$ est la composée de $\ln$ et de $u$, de dérivée $u'/u$.

> **Conclusion.** On obtient $F'(1)=\boxed{1}$, donc la réponse est « 1 ».`,
    r`**Étape 1 — Identifier $u$ et $u'$.**
On pose $u(x)=x^2-1$. Sur $]1\,;\,+\infty[$, $u(x)>0$ et $u'(x)=2x$. Ainsi $f(x)=\dfrac{u'(x)}{\sqrt{u(x)}}$ et une primitive de $f$ est $F(x)=2\sqrt{u(x)}=2\sqrt{x^2-1}$.
**Étape 2 — Vérifier par dérivation.**
$F'(x)=2\times\dfrac{2x}{2\sqrt{x^2-1}}=\dfrac{2x}{\sqrt{x^2-1}}=f(x)$. La fonction $F$ est bien définie et dérivable sur $]1\,;\,+\infty[$.
**Étape 3 — Écrire la famille des primitives.**
Les primitives de $f$ sur $]1\,;\,+\infty[$ sont les fonctions $x\mapsto2\sqrt{x^2-1}+k$, $k\in\mathbb{R}$. L'énoncé demande une primitive sans constante : on choisit $F(x)=2\sqrt{x^2-1}$.

> **Conclusion.** On obtient $F(x)=\boxed{2\sqrt{x^2-1}}$, soit [code]2sqrt(x^2-1)[/code].`,
    r`**Étape 1 — Dériver la fonction proposée en B.**
Sur $\mathbb{R}$, $x^2+1>0$. Pour $F(x)=-\dfrac{1}{x^2+1}$, on a $F'(x)=\dfrac{2x}{(x^2+1)^2}$ : c'est exactement $f(x)$. La proposition B convient.
**Étape 2 — Relier à la formule $u'/u^2$.**
Avec $u(x)=x^2+1$ et $u'(x)=2x$, $f(x)=\dfrac{u'(x)}{u(x)^2}$. Une primitive est $-\dfrac{1}{u(x)}=-\dfrac{1}{x^2+1}$.
**Étape 3 — Écarter les distracteurs.**
La proposition A a pour dérivée $-\dfrac{2x}{(x^2+1)^2}$ ; la proposition C a pour dérivée $-\dfrac{4x}{(x^2+1)^2}$ ; la proposition D a pour dérivée $\dfrac{12x}{(x^2+1)^4}$. Aucune ne donne $f(x)$.

> **Conclusion.** La bonne réponse est la proposition B : « $x\mapsto -\dfrac{1}{x^2+1}$ ».`,
    r`**Étape 1 — Identifier $u$ et $u'$.**
On pose $u(x)=x^2+3x+1$, donc $u'(x)=2x+3$. Sur $]0\,;\,+\infty[$, $u(x)>0$ et $f(x)=\dfrac{u'(x)}{u(x)}$. Les primitives de $f$ sont donc $F_k(x)=\ln(x^2+3x+1)+k$.
**Étape 2 — Utiliser $F(1)=0$.**
$F_k(1)=\ln(1+3+1)+k=\ln 5+k$. La condition $\ln 5+k=0$ donne $k=-\ln 5$. Ainsi $F(x)=\ln(x^2+3x+1)-\ln 5=\ln\left(\dfrac{x^2+3x+1}{5}\right)$.
**Étape 3 — Calculer $F(2)$ et arrondir.**
$F(2)=\ln\left(\dfrac{4+6+1}{5}\right)=\ln\dfrac{11}{5}\approx\ln 2{,}2\approx0{,}788\,457$. L'arrondi à $10^{-3}$ près est $0{,}788$. On vérifie que $F'(x)=\dfrac{2x+3}{x^2+3x+1}=f(x)$ et que $F(1)=\ln 5-\ln 5=0$.

> **Conclusion.** On obtient $F(2)=\ln\dfrac{11}{5}\approx\boxed{0.788}$.`,
    r`**Étape 1 — Identifier toutes les primitives.**
Sur $]1\,;\,+\infty[$, $u(x)=x^3-1>0$ et $u'(x)=3x^2$, donc $f(x)=\dfrac{u'(x)}{u(x)}$. Les primitives de $f$ sont exactement les fonctions $x\mapsto\ln(x^3-1)+k$, $k\in\mathbb{R}$.
**Étape 2 — Vérifier les propositions A et B.**
$x\mapsto\ln(x^3-1)$ correspond à $k=0$ : A est vraie. $x\mapsto\ln(x^3-1)+4$ correspond à $k=4$ : B est vraie.
**Étape 3 — Vérifier les propositions C et D.**
La dérivée de $3\ln(x^3-1)$ vaut $3\times\dfrac{3x^2}{x^3-1}=\dfrac{9x^2}{x^3-1}\ne f(x)$ : C est fausse. Enfin $\ln(2(x^3-1))=\ln 2+\ln(x^3-1)$ sur $]1\,;\,+\infty[$, donc D correspond à $k=\ln 2$ : D est vraie.

> **Conclusion.** La proposition A est vraie, la proposition B est vraie et la proposition D est vraie ; la proposition C est fausse.`,
    r`**Étape 1 — Identifier $u$ et $u'$.**
On pose $u(x)=x^2-4x+5$, donc $u'(x)=2x-4$. Pour tout réel $x$, $u(x)=(x-2)^2+1>0$, donc $f(x)=\dfrac{u'(x)}{u(x)}$ sur $\mathbb{R}$ et les primitives de $f$ sont $F_k(x)=\ln(x^2-4x+5)+k$.
**Étape 2 — Utiliser $F(2)=0$.**
$F_k(2)=\ln(4-8+5)+k=\ln 1+k=k$. La condition $F(2)=0$ donne $k=0$. Ainsi $F(x)=\ln(x^2-4x+5)$.
**Étape 3 — Contrôler.**
$F'(x)=\dfrac{2x-4}{x^2-4x+5}=f(x)$ et $F(2)=\ln 1=0$. Pour $x=3$, $F(3)=\ln(9-12+5)=\ln 2$.

> **Conclusion.** On obtient $F(x)=\boxed{\ln(x^2-4x+5)}$, soit [code]ln(x^2-4x+5)[/code].`,
    r`**Étape 1 — Trouver les primitives de $f$.**
On pose $u(x)=x^2+x+3$, donc $u'(x)=2x+1$. Sur $]0\,;\,+\infty[$, $u(x)>3>0$, donc $f(x)=\dfrac{u'(x)}{u(x)}$ et les primitives de $f$ sont $F_k(x)=\ln(x^2+x+3)+k$.
**Étape 2 — Utiliser $F(1)=0$.**
$F_k(1)=\ln(1+1+3)+k=\ln 5+k$. Donc $\ln 5+k=0$, soit $k=-\ln 5$. Ainsi $F(x)=\ln(x^2+x+3)-\ln 5=\ln\dfrac{x^2+x+3}{5}$, proposition C.
**Étape 3 — Contrôler et écarter les distracteurs.**
$F'(x)=\dfrac{2x+1}{x^2+x+3}=f(x)$ et $F(1)=\ln\dfrac55=0$. La proposition A vérifie $F(1)=\ln 5+5\ne0$ ; B vérifie $F(1)=\ln 5\ne0$ ; D vérifie $F(1)=\ln\dfrac53\ne0$.

> **Conclusion.** La bonne réponse est la proposition C : « $F(x)=\ln\dfrac{x^2+x+3}{5}$ ».`,
    r`**Étape 1 — Trouver les primitives de $f$.**
On pose $u(x)=x^2-4$. Sur $]2\,;\,+\infty[$, $u(x)>0$ et $u'(x)=2x$, donc $f(x)=\dfrac{u'(x)}{u(x)}$ et les primitives de $f$ sont $F_k(x)=\ln(x^2-4)+k$.
**Étape 2 — Utiliser $F(3)=0$.**
$F_k(3)=\ln(9-4)+k=\ln 5+k$. La condition $\ln 5+k=0$ donne $k=-\ln 5$. Ainsi $F(x)=\ln(x^2-4)-\ln 5$.
**Étape 3 — Calculer $F(5)$ et arrondir.**
$F(5)=\ln(25-4)-\ln 5=\ln\dfrac{21}{5}=\ln 4{,}2\approx1{,}435\,085$. L'arrondi à $10^{-3}$ près est $1{,}435$. On vérifie que $F'(x)=\dfrac{2x}{x^2-4}=f(x)$ et que $F(3)=\ln 5-\ln 5=0$.

> **Conclusion.** On obtient $F(5)=\ln\dfrac{21}{5}\approx\boxed{1.435}$.`,
    r`**Étape 1 — Vérifier les propositions A et B.**
La dérivée de $2\sqrt{x-1}$ vaut $2\times\dfrac{1}{2\sqrt{x-1}}=\dfrac{1}{\sqrt{x-1}}$ : la proposition A est vraie. La dérivée de $\ln(x^2+1)$ vaut $\dfrac{2x}{x^2+1}$ : la proposition B est vraie.
**Étape 2 — Vérifier la proposition C.**
$\left(-\dfrac{1}{x^3-1}\right)'=\dfrac{3x^2}{(x^3-1)^2}$ : la proposition C est vraie.
**Étape 3 — Vérifier la proposition D.**
$\left(\dfrac{1}{x^2+1}\right)'=-\dfrac{2x}{(x^2+1)^2}$, qui est l'opposé de $f(x)$ : la proposition D est fausse. La primitive correcte est $-\dfrac{1}{x^2+1}$.

> **Conclusion.** La proposition A est vraie, la proposition B est vraie et la proposition C est vraie ; la proposition D est fausse.`,
    r`**Étape 1 — Identifier $u$ et $u'$.**
On pose $u(x)=x^2+x=x(x+1)$. Sur $]0\,;\,+\infty[$, $u(x)>0$ et $u'(x)=2x+1$, donc $f(x)=\dfrac{u'(x)}{u(x)}$. Les primitives de $f$ sont $F_k(x)=\ln(x^2+x)+k$.
**Étape 2 — Utiliser $F(1)=0$.**
$F_k(1)=\ln 2+k$. La condition $\ln 2+k=0$ donne $k=-\ln 2$. Ainsi $F(x)=\ln(x^2+x)-\ln 2=\ln\left(\dfrac{x^2+x}{2}\right)$.
**Étape 3 — Contrôler.**
$F'(x)=\dfrac{2x+1}{x^2+x}=f(x)$ et $F(1)=\ln\dfrac{2}{2}=0$. Pour $x=2$, $F(2)=\ln\dfrac{6}{2}=\ln 3$.

> **Conclusion.** On obtient $F(x)=\boxed{\ln\left(\dfrac{x^2+x}{2}\right)}$, soit [code]ln((x^2+x)/2)[/code].`,
    r`**Étape 1 — Trouver les primitives de $f$.**
On pose $u(x)=x^2+1$, donc $u'(x)=2x$ et $f(x)=\dfrac{u'(x)}{u(x)^2}$. Une primitive de $f$ est $-\dfrac{1}{u(x)}=-\dfrac{1}{x^2+1}$ ; les primitives de $f$ sur $\mathbb{R}$ sont donc $F_k(x)=-\dfrac{1}{x^2+1}+k$.
**Étape 2 — Utiliser $F(1)=\dfrac12$.**
$F_k(1)=-\dfrac{1}{1+1}+k=-\dfrac12+k$. La condition $-\dfrac12+k=\dfrac12$ donne $k=1$. Ainsi $F(x)=-\dfrac{1}{x^2+1}+1=\dfrac{x^2+1-1}{x^2+1}=\dfrac{x^2}{x^2+1}$, proposition D.
**Étape 3 — Contrôler et écarter les distracteurs.**
$F'(x)=\dfrac{2x(x^2+1)-x^2\times2x}{(x^2+1)^2}=\dfrac{2x}{(x^2+1)^2}=f(x)$ et $F(1)=\dfrac12$. La proposition A donne $F(1)=1\ne\dfrac12$ ; B a pour dérivée $-\dfrac{2x}{(x^2+1)^2}\ne f(x)$ ; C vérifie $F(1)=1\ne\dfrac12$.

> **Conclusion.** La bonne réponse est la proposition D : « $F(x)=\dfrac{x^2}{x^2+1}$ ».`,
    r`**Étape 1 — Identifier $u$ et $u'$.**
On pose $u(x)=x^3+x^2+1$, donc $u'(x)=3x^2+2x$. Sur $]0\,;\,+\infty[$, $u(x)>0$ et $f(x)=\dfrac{u'(x)}{u(x)}$. Les primitives de $f$ sont donc $F_k(x)=\ln(x^3+x^2+1)+k$.
**Étape 2 — Utiliser $F(1)=0$.**
$F_k(1)=\ln(1+1+1)+k=\ln 3+k$. La condition $\ln 3+k=0$ donne $k=-\ln 3$. Ainsi $F(x)=\ln(x^3+x^2+1)-\ln 3=\ln\left(\dfrac{x^3+x^2+1}{3}\right)$.
**Étape 3 — Calculer $F(2)$ et arrondir.**
$F(2)=\ln\left(\dfrac{8+4+1}{3}\right)=\ln\dfrac{13}{3}\approx\ln 4{,}333\,333\approx1{,}466\,337$. L'arrondi à $10^{-3}$ près est $1{,}466$. On vérifie que $F'(x)=\dfrac{3x^2+2x}{x^3+x^2+1}=f(x)$ et que $F(1)=\ln 3-\ln 3=0$.

> **Conclusion.** On obtient $F(2)=\ln\dfrac{13}{3}\approx\boxed{1.466}$.`,
    r`**Étape 1 — Vérifier les propositions A et B.**
Sur $]2\,;\,+\infty[$, $x^2-4>0$ et $\left(\ln(x^2-4)\right)'=\dfrac{2x}{x^2-4}$ : la proposition A est vraie. La dérivée de $-\dfrac{1}{x^2+1}$ vaut $\dfrac{2x}{(x^2+1)^2}$, donc les primitives de $f$ sont $x\mapsto-\dfrac{1}{x^2+1}+k$ : la proposition B est vraie.
**Étape 2 — Vérifier la proposition C.**
$\left(\sqrt{x-1}\right)'=\dfrac{1}{2\sqrt{x-1}}$, qui est la moitié de $f(x)$ : la proposition C est fausse. La primitive correcte est $2\sqrt{x-1}$.
**Étape 3 — Vérifier la proposition D.**
Sur $]0\,;\,+\infty[$, $x^2+x>0$ et $\left(\ln(x^2+x)\right)'=\dfrac{2x+1}{x^2+x}$ : la proposition D est vraie.

> **Conclusion.** La proposition A est vraie, la proposition B est vraie et la proposition D est vraie ; la proposition C est fausse.`,
    r`**Étape 1 — Identifier $u$ et $u'$.**
On pose $u(x)=x^3-1$. Sur $]1\,;\,+\infty[$, $u(x)>0$ et $u'(x)=3x^2$, donc $f(x)=\dfrac{u'(x)}{u(x)^2}$. Une primitive de $f$ est $-\dfrac{1}{u(x)}=-\dfrac{1}{x^3-1}$ ; les primitives de $f$ sont donc $F_k(x)=-\dfrac{1}{x^3-1}+k$.
**Étape 2 — Utiliser $F(2)=0$.**
$F_k(2)=-\dfrac{1}{2^3-1}+k=-\dfrac17+k$. La condition $-\dfrac17+k=0$ donne $k=\dfrac17$. Ainsi $F(x)=-\dfrac{1}{x^3-1}+\dfrac17$.
**Étape 3 — Contrôler.**
$F'(x)=\dfrac{3x^2}{(x^3-1)^2}=f(x)$ et $F(2)=-\dfrac17+\dfrac17=0$. Pour $x=3$, $F(3)=-\dfrac{1}{26}+\dfrac17=\dfrac{-7+26}{182}=\dfrac{19}{182}$.

> **Conclusion.** On obtient $F(x)=\boxed{-\dfrac{1}{x^3-1}+\dfrac17}$, soit [code]-1/(x^3-1)+1/7[/code].`,
    r`**Étape 1 — Écrire $F$ comme une différence de logarithmes.**
Sur $]1\,;\,+\infty[$, $x-1>0$ et $x+1>0$, donc $F(x)=\ln(x-1)-\ln(x+1)$. En dérivant : $F'(x)=\dfrac{1}{x-1}-\dfrac{1}{x+1}$.
**Étape 2 — Mettre au même dénominateur.**
$F'(x)=\dfrac{(x+1)-(x-1)}{(x-1)(x+1)}=\dfrac{x+1-x+1}{x^2-1}=\dfrac{2}{x^2-1}$.
**Étape 3 — Comparer aux propositions.**
On retrouve $\dfrac{2}{x^2-1}$, proposition B. La proposition A a un dénominateur $x^2+1$ ; C est le double de la bonne réponse ; D en est l'opposé.

> **Conclusion.** La bonne réponse est la proposition B : « $\dfrac{2}{x^2-1}$ ».`,
    r`**Étape 1 — Ajuster le facteur $u'$.**
On pose $u(x)=x^3+3x+1$, donc $u'(x)=3x^2+3=3(x^2+1)$. Ainsi $(x^2+1)=\dfrac{u'(x)}{3}$ et $f(x)=\dfrac{1}{3}\times\dfrac{u'(x)}{\sqrt{u(x)}}$. Une primitive de $\dfrac{u'}{\sqrt{u}}$ est $2\sqrt{u}$, donc les primitives de $f$ sont $F_k(x)=\dfrac23\sqrt{x^3+3x+1}+k$.
**Étape 2 — Utiliser $F(0)=0$.**
$F_k(0)=\dfrac23\sqrt{1}+k=\dfrac23+k$. La condition $\dfrac23+k=0$ donne $k=-\dfrac23$. Ainsi $F(x)=\dfrac23\sqrt{x^3+3x+1}-\dfrac23$.
**Étape 3 — Calculer $F(2)$ et arrondir.**
$F(2)=\dfrac23(\sqrt{8+6+1}-1)=\dfrac23(\sqrt{15}-1)\approx\dfrac23(3{,}872\,983-1)=1{,}915\,322$. L'arrondi à $10^{-3}$ près est $1{,}915$. On vérifie que $F'(x)=\dfrac23\times\dfrac{3(x^2+1)}{2\sqrt{x^3+3x+1}}=f(x)$ et que $F(0)=0$.

> **Conclusion.** On obtient $F(2)=\dfrac23(\sqrt{15}-1)\approx\boxed{1.915}$.`,
    r`**Étape 1 — Dériver $F_a$.**
On pose $u(x)=x^2+2x+5=(x+1)^2+4>0$ sur $\mathbb{R}$, donc $u'(x)=2x+2=2(x+1)$. Alors $F_a'(x)=a\times\dfrac{u'(x)}{2\sqrt{u(x)}}=a\times\dfrac{2(x+1)}{2\sqrt{x^2+2x+5}}=\dfrac{a(x+1)}{\sqrt{x^2+2x+5}}$.
**Étape 2 — Identifier $a$.**
On veut $F_a'(x)=f(x)=\dfrac{x+1}{\sqrt{x^2+2x+5}}$ pour tout réel $x$. En comparant les coefficients, $a=1$. La proposition C est la bonne.
**Étape 3 — Contrôler et écarter les distracteurs.**
Pour $a=1$, $F_a'(x)=f(x)$. Pour $a=2$, $F_a'=2f$ ; pour $a=\dfrac12$, $F_a'=\dfrac12 f$ : A et B sont fausses. Comme $a=1$ convient, D est fausse.

> **Conclusion.** La bonne réponse est la proposition C : « $a=1$ ».`,
    r`**Étape 1 — Identifier $u$ et $u'$.**
On pose $u(x)=\ln x$. Sur $]0\,;\,+\infty[$, $u$ est dérivable et $u'(x)=\dfrac{1}{x}$. Ainsi $f(x)=\dfrac{(\ln x)^3}{x}=u'(x)\,u(x)^3$. Avec $n=3$, une primitive est $\dfrac{u(x)^4}{4}=\dfrac{(\ln x)^4}{4}$, donc les primitives de $f$ sont $F_k(x)=\dfrac{(\ln x)^4}{4}+k$.
**Étape 2 — Utiliser $F(1)=0$.**
$F_k(1)=\dfrac{(\ln 1)^4}{4}+k=k$. La condition $F(1)=0$ donne $k=0$. Ainsi $F(x)=\dfrac{(\ln x)^4}{4}$.
**Étape 3 — Calculer $F(e^2)$.**
$\ln(e^2)=2$, donc $F(e^2)=\dfrac{2^4}{4}=\dfrac{16}{4}=4$. On vérifie que $F'(x)=\dfrac14\times4(\ln x)^3\times\dfrac{1}{x}=\dfrac{(\ln x)^3}{x}=f(x)$ et que $F(1)=0$.

> **Conclusion.** On obtient $F(e^2)=\boxed{4}$, donc la réponse est « 4 ».`,
  ],
  "tle-primitives-composees-s2": [
    r`**Étape 1 — Dériver la fonction proposée en A.**
Pour $u$ dérivable sur $I$, $\left(e^{u(x)}\right)'=u'(x)e^{u(x)}$. La fonction $x\mapsto e^{u(x)}$ est donc une primitive de $x\mapsto u'(x)e^{u(x)}$ sur $I$ : c'est la proposition A.
**Étape 2 — Écrire la famille des primitives.**
Les primitives de $f$ sur $I$ sont les fonctions $x\mapsto e^{u(x)}+k$, $k\in\mathbb{R}$.
**Étape 3 — Écarter les distracteurs.**
La proposition B a pour dérivée $u'(x)(1+u(x))e^{u(x)}\ne f(x)$ ; la proposition C a pour dérivée $u''(x)e^{u'(x)}$ ; la proposition D a pour dérivée $(u''(x)+u'(x)^2)e^{u(x)}\ne f(x)$ en général.

> **Conclusion.** La bonne réponse est la proposition A : « $x\mapsto e^{u(x)}$ ».`,
    r`**Étape 1 — Identifier $u$ et $u'$.**
On pose $u(x)=x^2$, donc $u'(x)=2x$. Ainsi $f(x)=u'(x)e^{u(x)}$ et les primitives de $f$ sur $\mathbb{R}$ sont $F_k(x)=e^{x^2}+k$.
**Étape 2 — Utiliser $F(0)=1$.**
$F_k(0)=e^0+k=1+k$. La condition $F(0)=1$ donne $1+k=1$, soit $k=0$. Ainsi $F(x)=e^{x^2}$.
**Étape 3 — Calculer $F(1)$ et arrondir.**
$F(1)=e^{1}=e\approx2{,}718\,282$. L'arrondi à $10^{-3}$ près est $2{,}718$. On vérifie que $F'(x)=2x\,e^{x^2}=f(x)$ et que $F(0)=1$.

> **Conclusion.** On obtient $F(1)=e\approx\boxed{2.718}$.`,
    r`**Étape 1 — Dériver la composée.**
$F$ est de la forme $\sin(u(x))$ avec $u(x)=x^2+x$, donc $u'(x)=2x+1$. Ainsi $F'(x)=u'(x)\cos(u(x))=(2x+1)\cos(x^2+x)$.
**Étape 2 — Évaluer en $x=0$.**
$F'(0)=(2\times0+1)\cos(0^2+0)=1\times\cos 0=1\times1=1$.
**Étape 3 — Contrôler.**
Au voisinage de $0$, $u(x)=x^2+x$ et $u'(x)=2x+1$ : la formule $\left(\sin u\right)'=u'\cos u$ donne bien $F'(0)=1$. Le terme $u'$ est indispensable : sans lui on obtiendrait $\cos(x^2+x)$, qui vaut aussi $1$ en $0$ mais n'est pas $F'$.

> **Conclusion.** On obtient $F'(0)=\boxed{1}$, donc la réponse est « 1 ».`,
    r`**Étape 1 — Identifier $u$ et $u'$.**
On pose $u(x)=x^2+x$, donc $u'(x)=2x+1$. Alors $f(x)=u'(x)\cos(u(x))$ et une primitive de $f$ sur $\mathbb{R}$ est $F(x)=\sin(u(x))=\sin(x^2+x)$.
**Étape 2 — Vérifier.**
$F'(x)=(2x+1)\cos(x^2+x)=f(x)$. Les primitives de $f$ sont les fonctions $x\mapsto\sin(x^2+x)+k$, $k\in\mathbb{R}$.
**Étape 3 — Écrire la primitive demandée.**
L'énoncé demande une primitive sans constante : on choisit $F(x)=\sin(x^2+x)$, qui vérifie $F(0)=\sin 0=0$.

> **Conclusion.** On obtient $F(x)=\boxed{\sin(x^2+x)}$, soit [code]sin(x^2+x)[/code].`,
    r`**Étape 1 — Dériver la fonction proposée en B.**
On pose $u(x)=\cos x$, donc $u'(x)=-\sin x$. Pour $F(x)=-e^{\cos x}$, on a $F'(x)=-u'(x)e^{u(x)}=-(-\sin x)e^{\cos x}=\sin x\,e^{\cos x}=f(x)$. La proposition B convient.
**Étape 2 — Écarter les distracteurs.**
La dérivée de la proposition A vaut $-\sin x\,e^{\cos x}=-f(x)$ ; celle de C vaut $\sin x\,e^{-\cos x}\ne f(x)$ ; la proposition D est un produit dont la dérivée fait intervenir $\sin^2 x$ et $\cos x$, différente de $f(x)$.
**Étape 3 — Relier à la formule générale.**
$f(x)=-u'(x)e^{u(x)}$, donc les primitives de $f$ sont $x\mapsto -e^{\cos x}+k$.

> **Conclusion.** La bonne réponse est la proposition B : « $x\mapsto -e^{\cos x}$ ».`,
    r`**Étape 1 — Identifier $u$ et $u'$.**
On pose $u(x)=\cos x$, donc $u'(x)=-\sin x$, d'où $\sin x=-u'(x)$. Ainsi $f(x)=\sin x\cos^3 x=-u'(x)u(x)^3$. Avec $n=3$, une primitive est $-\dfrac{u(x)^4}{4}=-\dfrac{\cos^4 x}{4}$, et les primitives de $f$ sont $F_k(x)=-\dfrac{\cos^4 x}{4}+k$.
**Étape 2 — Utiliser $F(0)=2$.**
$F_k(0)=-\dfrac{1}{4}+k$. La condition $-\dfrac14+k=2$ donne $k=\dfrac94$. Ainsi $F(x)=-\dfrac{\cos^4 x}{4}+\dfrac94$.
**Étape 3 — Calculer $F\left(\dfrac{\pi}{2}\right)$.**
$\cos\dfrac{\pi}{2}=0$, donc $F\left(\dfrac{\pi}{2}\right)=0+\dfrac94=2{,}25$. On vérifie que $F'(x)=-\dfrac14\times4\cos^3 x\times(-\sin x)=\sin x\cos^3 x=f(x)$ et que $F(0)=-\dfrac14+\dfrac94=2$.

> **Conclusion.** On obtient $F\left(\dfrac{\pi}{2}\right)=\dfrac94=\boxed{2.25}$.`,
    r`**Étape 1 — Identifier toutes les primitives.**
On pose $u(x)=x^2+x$, donc $u'(x)=2x+1$. Alors $f(x)=u'(x)e^{u(x)}$ et les primitives de $f$ sur $\mathbb{R}$ sont exactement les fonctions $x\mapsto e^{x^2+x}+k$, $k\in\mathbb{R}$.
**Étape 2 — Vérifier les propositions A et B.**
$x\mapsto e^{x^2+x}$ correspond à $k=0$ : A est vraie. $x\mapsto e^{x^2+x}-3$ correspond à $k=-3$ : B est vraie.
**Étape 3 — Vérifier les propositions C et D.**
La dérivée de $\dfrac{e^{x^2+x}}{2}$ vaut $\dfrac{(2x+1)e^{x^2+x}}{2}$, qui est la moitié de $f(x)$ : C est fausse. La dérivée de $(2x+1)e^{x^2+x}$ vaut $2e^{x^2+x}+(2x+1)^2e^{x^2+x}\ne f(x)$ : D est fausse.

> **Conclusion.** La proposition A est vraie et la proposition B est vraie ; la proposition C est fausse et la proposition D est fausse.`,
    r`**Étape 1 — Identifier $u$ et $u'$.**
On pose $u(x)=x^3$, donc $u'(x)=3x^2$. Ainsi $f(x)=u'(x)\cos(u(x))$ et les primitives de $f$ sur $\mathbb{R}$ sont $F_k(x)=\sin(x^3)+k$.
**Étape 2 — Utiliser $F(0)=0$.**
$F_k(0)=\sin 0+k=k$. La condition $F(0)=0$ donne $k=0$. Ainsi $F(x)=\sin(x^3)$.
**Étape 3 — Contrôler.**
$F'(x)=\cos(x^3)\times3x^2=3x^2\cos(x^3)=f(x)$ et $F(0)=\sin 0=0$. Pour $x=\sqrt[3]{\dfrac{\pi}{2}}$, $F(x)=\sin\dfrac{\pi}{2}=1$.

> **Conclusion.** On obtient $F(x)=\boxed{\sin(x^3)}$, soit [code]sin(x^3)[/code].`,
    r`**Étape 1 — Primitiver $\cos(3x-1)$.**
On pose $u(x)=3x-1$, donc $u'(x)=3$, soit $\cos(3x-1)=\dfrac13\,u'(x)\cos(u(x))$. Les primitives de $f$ sur $\mathbb{R}$ sont donc $F_k(x)=\dfrac13\sin(3x-1)+k$.
**Étape 2 — Utiliser $F\left(\dfrac13\right)=0$.**
$F_k\left(\dfrac13\right)=\dfrac13\sin 0+k=k$. La condition donne $k=0$. Ainsi $F(x)=\dfrac13\sin(3x-1)$, proposition C.
**Étape 3 — Contrôler et écarter les distracteurs.**
$F'(x)=\dfrac13\times3\cos(3x-1)=\cos(3x-1)=f(x)$ et $F\left(\dfrac13\right)=0$. La proposition A a pour dérivée $9\cos(3x-1)$ ; B a pour dérivée $3\cos(3x-1)$ ; D vérifie $F\left(\dfrac13\right)=\dfrac13\ne0$.

> **Conclusion.** La bonne réponse est la proposition C : « $F(x)=\dfrac13\sin(3x-1)$ ».`,
    r`**Étape 1 — Ajuster le facteur $u'$.**
On pose $u(x)=x^2$, donc $u'(x)=2x$, soit $x=\dfrac{u'(x)}{2}$. Ainsi $f(x)=x\,e^{x^2}=\dfrac12\,u'(x)e^{u(x)}$ et les primitives de $f$ sur $\mathbb{R}$ sont $F_k(x)=\dfrac12 e^{x^2}+k$.
**Étape 2 — Utiliser $F(0)=0$.**
$F_k(0)=\dfrac12 e^0+k=\dfrac12+k$. La condition $\dfrac12+k=0$ donne $k=-\dfrac12$. Ainsi $F(x)=\dfrac12 e^{x^2}-\dfrac12$.
**Étape 3 — Calculer $F(1)$ et arrondir.**
$F(1)=\dfrac12 e-\dfrac12=\dfrac{e-1}{2}\approx\dfrac{2{,}718\,282-1}{2}=0{,}859\,141$. L'arrondi à $10^{-3}$ près est $0{,}859$. On vérifie que $F'(x)=\dfrac12\times2x\,e^{x^2}=x\,e^{x^2}=f(x)$ et que $F(0)=0$.

> **Conclusion.** On obtient $F(1)=\dfrac{e-1}{2}\approx\boxed{0.859}$.`,
    r`**Étape 1 — Vérifier les propositions A et B.**
$\left(-\cos(e^x)\right)'=\sin(e^x)\times e^x$ : la proposition A est vraie. $\left(\dfrac12\sin(x^2+1)\right)'=\dfrac12\cos(x^2+1)\times2x=x\cos(x^2+1)$ : la proposition B est vraie.
**Étape 2 — Vérifier la proposition C.**
$\left(-\dfrac{\cos^3 x}{3}\right)'=-\dfrac13\times3\cos^2 x\times(-\sin x)=\sin x\cos^2 x$ : la proposition C est vraie. Les primitives de $f$ sont bien $x\mapsto-\dfrac{\cos^3 x}{3}+k$.
**Étape 3 — Vérifier la proposition D.**
$\left(e^{\cos x}\right)'=-\sin x\,e^{\cos x}$, qui est l'opposé de $f(x)$ : la proposition D est fausse. La primitive correcte est $-\cos x$… plus précisément $x\mapsto -e^{\cos x}$.

> **Conclusion.** La proposition A est vraie, la proposition B est vraie et la proposition C est vraie ; la proposition D est fausse.`,
    r`**Étape 1 — Identifier $u$ et $u'$.**
On pose $u(x)=\cos x$, donc $u'(x)=-\sin x$, soit $\sin x=-u'(x)$. Ainsi $f(x)=\sin x\,e^{\cos x}=-u'(x)e^{u(x)}$, et les primitives de $f$ sur $\mathbb{R}$ sont $F_k(x)=-e^{\cos x}+k$.
**Étape 2 — Utiliser $F(0)=0$.**
$F_k(0)=-e^{\cos 0}+k=-e+k$. La condition $-e+k=0$ donne $k=e$. Ainsi $F(x)=-e^{\cos x}+e=e-e^{\cos x}$.
**Étape 3 — Contrôler.**
$F'(x)=-\left(-\sin x\right)e^{\cos x}=\sin x\,e^{\cos x}=f(x)$ et $F(0)=e-e=0$. Pour $x=\pi$, $F(\pi)=e-e^{-1}$.

> **Conclusion.** On obtient $F(x)=\boxed{e-e^{\cos x}}$, soit [code]exp(1)-exp(cos(x))[/code].`,
    r`**Étape 1 — Trouver les primitives de $f$.**
On pose $u(x)=\sin x$, donc $u'(x)=\cos x$. Ainsi $f(x)=u'(x)e^{u(x)}$ et les primitives de $f$ sur $\mathbb{R}$ sont $F_k(x)=e^{\sin x}+k$.
**Étape 2 — Utiliser $F(0)=0$.**
$F_k(0)=e^{\sin 0}+k=e^0+k=1+k$. La condition $F(0)=0$ donne $1+k=0$, soit $k=-1$. Ainsi $F(x)=e^{\sin x}-1$, proposition D.
**Étape 3 — Contrôler et écarter les distracteurs.**
$F'(x)=\cos x\,e^{\sin x}=f(x)$ et $F(0)=1-1=0$. La proposition A donne $F(0)=2\ne0$ ; B a pour dérivée $(\cos x+\sin x\cos x)e^{\sin x}\ne f(x)$ ; C vérifie $F(0)=e-e=0$ mais a pour dérivée $-\sin x\,e^{\cos x}\ne f(x)$.

> **Conclusion.** La bonne réponse est la proposition D : « $F(x)=e^{\sin x}-1$ ».`,
    r`**Étape 1 — Identifier $u$ et $u'$.**
On pose $u(x)=\ln x$. Sur $]0\,;\,+\infty[$, $u'(x)=\dfrac{1}{x}$, donc $f(x)=\dfrac{\sin(\ln x)}{x}=u'(x)\sin(u(x))$. Une primitive de $u'\sin u$ est $-\cos u$, donc les primitives de $f$ sont $F_k(x)=-\cos(\ln x)+k$.
**Étape 2 — Utiliser $F(1)=0$.**
$F_k(1)=-\cos(\ln 1)+k=-\cos 0+k=-1+k$. La condition $F(1)=0$ donne $k=1$. Ainsi $F(x)=1-\cos(\ln x)$.
**Étape 3 — Calculer $F(e)$ et arrondir.**
$\ln e=1$, donc $F(e)=1-\cos 1\approx1-0{,}540\,302=0{,}459\,698$. L'arrondi à $10^{-3}$ près est $0{,}460$. On vérifie que $F'(x)=\dfrac{\sin(\ln x)}{x}=f(x)$ et que $F(1)=0$.

> **Conclusion.** On obtient $F(e)=1-\cos 1\approx\boxed{0.46}$.`,
    r`**Étape 1 — Vérifier les propositions A et B.**
$\left(-\cos(x^2)\right)'=\sin(x^2)\times2x=2x\sin(x^2)$ : la proposition A est vraie. $\left(e^{\sin x}\right)'=\cos x\,e^{\sin x}$ : la proposition B est vraie.
**Étape 2 — Vérifier la proposition C.**
$\left(\sin(x^2)\right)'=\cos(x^2)\times2x=2x\cos(x^2)$, qui n'est pas égal à $\cos(x^2)$ : la proposition C est fausse. Il manque le facteur $u'(x)=2x$.
**Étape 3 — Vérifier la proposition D.**
$\left(\dfrac{\sin^4 x}{4}\right)'=\dfrac14\times4\sin^3 x\times\cos x=\sin^3 x\cos x$ : la proposition D est vraie. Les primitives de $f$ sont bien $x\mapsto\dfrac{\sin^4 x}{4}+k$.

> **Conclusion.** La proposition A est vraie, la proposition B est vraie et la proposition D est vraie ; la proposition C est fausse.`,
    r`**Étape 1 — Ajuster le facteur $u'$.**
On pose $u(x)=\sin(2x)$, donc $u'(x)=2\cos(2x)$, soit $\cos(2x)=\dfrac{u'(x)}{2}$. Ainsi $f(x)=\cos(2x)e^{\sin(2x)}=\dfrac12\,u'(x)e^{u(x)}$. Les primitives de $f$ sur $\mathbb{R}$ sont donc $F_k(x)=\dfrac12 e^{\sin(2x)}+k$.
**Étape 2 — Utiliser $F(0)=0$.**
$F_k(0)=\dfrac12 e^{\sin 0}+k=\dfrac12+k$. La condition $\dfrac12+k=0$ donne $k=-\dfrac12$. Ainsi $F(x)=\dfrac12 e^{\sin(2x)}-\dfrac12$.
**Étape 3 — Contrôler.**
$F'(x)=\dfrac12\times2\cos(2x)e^{\sin(2x)}=\cos(2x)e^{\sin(2x)}=f(x)$ et $F(0)=\dfrac12-\dfrac12=0$. Pour $x=\dfrac{\pi}{4}$, $F\left(\dfrac{\pi}{4}\right)=\dfrac{e}{2}-\dfrac12$.

> **Conclusion.** On obtient $F(x)=\boxed{\dfrac{e^{\sin(2x)}}{2}-\dfrac12}$, soit [code]exp(sin(2x))/2-1/2[/code].`,
    r`**Étape 1 — Dériver une composée de trois fonctions.**
$F(x)=e^{w(x)}$ avec $w(x)=\cos^2 x$. Donc $F'(x)=w'(x)e^{w(x)}$. Or $w(x)=(\cos x)^2$, donc $w'(x)=2\cos x\times(-\sin x)=-2\sin x\cos x$.
**Étape 2 — Utiliser l'identité trigonométrique.**
$-2\sin x\cos x=-\sin(2x)$, donc $F'(x)=-\sin(2x)e^{\cos^2 x}$.
**Étape 3 — Comparer aux propositions.**
On retrouve la proposition B. La proposition A est l'opposé ; la proposition C omet un facteur $\cos x$ ; la proposition D multiplie par $2$ en trop.

> **Conclusion.** La bonne réponse est la proposition B : « $-\sin(2x)\,e^{\cos^2 x}$ ».`,
    r`**Étape 1 — Ajuster le facteur $u'$.**
On pose $u(x)=\cos(x^2)$, donc $u'(x)=-\sin(x^2)\times2x=-2x\sin(x^2)$, soit $x\sin(x^2)=-\dfrac{u'(x)}{2}$. Ainsi $f(x)=x\sin(x^2)e^{\cos(x^2)}=-\dfrac12\,u'(x)e^{u(x)}$ et les primitives de $f$ sur $\mathbb{R}$ sont $F_k(x)=-\dfrac12 e^{\cos(x^2)}+k$.
**Étape 2 — Utiliser $F(0)=0$.**
$F_k(0)=-\dfrac12 e^{\cos 0}+k=-\dfrac{e}{2}+k$. La condition $-\dfrac{e}{2}+k=0$ donne $k=\dfrac{e}{2}$. Ainsi $F(x)=\dfrac{e-e^{\cos(x^2)}}{2}$.
**Étape 3 — Calculer $F\left(\sqrt{\dfrac{\pi}{2}}\right)$ et arrondir.**
Pour $x=\sqrt{\dfrac{\pi}{2}}$, $x^2=\dfrac{\pi}{2}$ et $\cos(x^2)=0$, donc $F(x)=\dfrac{e-e^0}{2}=\dfrac{e-1}{2}\approx\dfrac{2{,}718\,282-1}{2}=0{,}859\,141$. L'arrondi à $10^{-3}$ près est $0{,}859$.

> **Conclusion.** On obtient $F\left(\sqrt{\dfrac{\pi}{2}}\right)=\dfrac{e-1}{2}\approx\boxed{0.859}$.`,
    r`**Étape 1 — Trouver les primitives de $f$.**
On pose $u(x)=\cos x$, donc $u'(x)=-\sin x$, soit $\sin x=-u'(x)$. Ainsi $f(x)=-u'(x)e^{u(x)}$ et les primitives de $f$ sur $\mathbb{R}$ sont $F_k(x)=-e^{\cos x}+k$.
**Étape 2 — Utiliser $F(0)=0$.**
$F_k(0)=-e^{\cos 0}+k=-e+k$. La condition $-e+k=0$ donne $k=e$. Ainsi $F(x)=e-e^{\cos x}$.
**Étape 3 — Calculer $F(\pi)$ et écarter les distracteurs.**
$\cos\pi=-1$, donc $F(\pi)=e-e^{-1}=e-\dfrac{1}{e}$, proposition C. La proposition A est $e+\dfrac{1}{e}$ ; B vaut $1-e$ ; D est l'opposé de C : $-e+\dfrac{1}{e}$.

> **Conclusion.** La bonne réponse est la proposition C : « $e-\dfrac{1}{e}$ ».`,
    r`**Étape 1 — Identifier $u$ et $u'$.**
On pose $u(x)=\ln x$. Sur $]0\,;\,+\infty[$, $u'(x)=\dfrac{1}{x}$, donc $f(x)=\dfrac{\cos(\ln x)}{x}=u'(x)\cos(u(x))$. Une primitive de $u'\cos u$ est $\sin u$, donc les primitives de $f$ sont $F_k(x)=\sin(\ln x)+k$.
**Étape 2 — Utiliser $F(1)=0$.**
$F_k(1)=\sin(\ln 1)+k=\sin 0+k=k$. La condition $F(1)=0$ donne $k=0$. Ainsi $F(x)=\sin(\ln x)$.
**Étape 3 — Calculer $F\left(e^{\pi/2}\right)$.**
$\ln\left(e^{\pi/2}\right)=\dfrac{\pi}{2}$, donc $F\left(e^{\pi/2}\right)=\sin\dfrac{\pi}{2}=1$. On vérifie que $F'(x)=\cos(\ln x)\times\dfrac{1}{x}=f(x)$ et que $F(1)=\sin 0=0$.

> **Conclusion.** On obtient $F\left(e^{\pi/2}\right)=\boxed{1}$, donc la réponse est « 1 ».`,
  ],
  "tle-primitives-composees-s3": [
    r`**Étape 1 — Ajuster le facteur $u'$ pour dériver la proposition A.**
On pose $u(x)=2x$, donc $u'(x)=2$. Pour $F(x)=\dfrac12\sin(2x)$, la règle de dérivation d'une composée donne $F'(x)=\dfrac12\times u'(x)\cos(u(x))=\dfrac12\times2\cos(2x)=\cos(2x)=f(x)$. La proposition A convient.
**Étape 2 — Écarter les distracteurs.**
La proposition B a pour dérivée $2\times2\cos(2x)=4\cos(2x)\ne f(x)$ ; la proposition C a pour dérivée $-\cos(2x)$ ; la proposition D a pour dérivée $2\cos(2x)$. Il ne faut pas oublier le coefficient $\dfrac12$ venant de $u'(x)=2$.
**Étape 3 — Écrire la famille des primitives.**
Les primitives de $f$ sur $\mathbb{R}$ sont les fonctions $x\mapsto\dfrac12\sin(2x)+k$, $k\in\mathbb{R}$.

> **Conclusion.** La bonne réponse est la proposition A : « $x\mapsto \dfrac12\sin(2x)$ ».`,
    r`**Étape 1 — Identifier $u$ et $u'$.**
On pose $u(x)=2x+1$, donc $u'(x)=2$. Ainsi $(2x+1)^3=\dfrac12\,u'(x)\,u(x)^3$. Avec $v'(X)=X^3$ et $v(X)=\dfrac{X^4}{4}$, les primitives de $f$ sur $\mathbb{R}$ sont $F_k(x)=\dfrac12\times\dfrac{(2x+1)^4}{4}+k=\dfrac{(2x+1)^4}{8}+k$.
**Étape 2 — Utiliser $F(0)=0$.**
$F_k(0)=\dfrac{1^4}{8}+k=\dfrac18+k$. La condition $F(0)=0$ donne $k=-\dfrac18$. Ainsi $F(x)=\dfrac{(2x+1)^4}{8}-\dfrac18$.
**Étape 3 — Calculer $F(1)$ et contrôler.**
$F(1)=\dfrac{3^4}{8}-\dfrac18=\dfrac{81-1}{8}=\dfrac{80}{8}=10$. On vérifie que $F'(x)=\dfrac18\times4(2x+1)^3\times2=(2x+1)^3=f(x)$ et que $F(0)=0$.

> **Conclusion.** On obtient $F(1)=\boxed{10}$.`,
    r`**Étape 1 — Primitiver $\cos(2x)$.**
On pose $u(x)=2x$, donc $u'(x)=2$ et $\cos(2x)=\dfrac12\,u'(x)\cos(u(x))$. Une primitive de $u'\cos u$ est $\sin u$, donc les primitives de $f$ sur $\mathbb{R}$ sont $F_k(x)=\dfrac12\sin(2x)+k$.
**Étape 2 — Utiliser $F(0)=0$.**
$F_k(0)=\dfrac12\sin 0+k=k$. La condition $F(0)=0$ donne $k=0$. Ainsi $F(x)=\dfrac12\sin(2x)$.
**Étape 3 — Calculer $F\left(\dfrac{\pi}{4}\right)$.**
$F\left(\dfrac{\pi}{4}\right)=\dfrac12\sin\left(2\times\dfrac{\pi}{4}\right)=\dfrac12\sin\dfrac{\pi}{2}=\dfrac12\times1=\dfrac12$. On vérifie que $F'(x)=\dfrac12\times2\cos(2x)=\cos(2x)=f(x)$.

> **Conclusion.** On obtient $F\left(\dfrac{\pi}{4}\right)=\boxed{\dfrac12}$, donc la réponse est « 1/2 ».`,
    r`**Étape 1 — Identifier $u$ et $u'$.**
On pose $u(x)=3x+1$, donc $u'(x)=3$. Ainsi $(3x+1)^2=\dfrac13\,u'(x)\,u(x)^2$. Avec $v'(X)=X^2$ et $v(X)=\dfrac{X^3}{3}$, une primitive de $f$ sur $\mathbb{R}$ est $F(x)=\dfrac13\times\dfrac{(3x+1)^3}{3}=\dfrac{(3x+1)^3}{9}$.
**Étape 2 — Vérifier par dérivation.**
$F'(x)=\dfrac19\times3(3x+1)^2\times3=(3x+1)^2=f(x)$. La fonction $F$ est bien définie et dérivable sur $\mathbb{R}$.
**Étape 3 — Écrire la famille des primitives.**
Les primitives de $f$ sur $\mathbb{R}$ sont les fonctions $x\mapsto\dfrac{(3x+1)^3}{9}+k$, $k\in\mathbb{R}$. L'énoncé demande une primitive sans constante : on choisit $F(x)=\dfrac{(3x+1)^3}{9}$.

> **Conclusion.** On obtient $F(x)=\boxed{\dfrac{(3x+1)^3}{9}}$, soit [code](3x+1)^3/9[/code].`,
    r`**Étape 1 — Dériver la fonction proposée en B.**
Sur $\left]-\dfrac13\,;\,+\infty\right[$, $u(x)=3x+1>0$. Pour $F(x)=-\dfrac{1}{3(3x+1)}=-\dfrac13\,u(x)^{-1}$, on a $F'(x)=-\dfrac13\times(-1)\times u(x)^{-2}\times u'(x)=\dfrac13\times\dfrac{3}{(3x+1)^2}=\dfrac{1}{(3x+1)^2}=f(x)$. La proposition B convient.
**Étape 2 — Écarter les distracteurs.**
La dérivée de A vaut $\dfrac{3}{(3x+1)^2}=3f(x)$ ; celle de C vaut $-\dfrac{1}{(3x+1)^2}=-f(x)$ ; celle de D vaut $-\dfrac13\times\dfrac{3}{3x+1}=-\dfrac{1}{3x+1}$. Aucune ne donne $f(x)$.
**Étape 3 — Relier à la formule $u'/u^2$.**
Ici $f(x)=\dfrac13\times\dfrac{u'(x)}{u(x)^2}$ ; une primitive de $\dfrac{u'}{u^2}$ est $-\dfrac{1}{u}$, d'où $-\dfrac{1}{3(3x+1)}$.

> **Conclusion.** La bonne réponse est la proposition B : « $x\mapsto -\dfrac{1}{3(3x+1)}$ ».`,
    r`**Étape 1 — Identifier $u$ et $u'$.**
On pose $u(x)=5x+2$. Sur $\left]-\dfrac25\,;\,+\infty\right[$, $u(x)>0$ et $u'(x)=5$. Ainsi $f(x)=\dfrac{3}{5x+2}=\dfrac35\times\dfrac{u'(x)}{u(x)}$. Les primitives de $f$ sont $F_k(x)=\dfrac35\ln(5x+2)+k$.
**Étape 2 — Utiliser $F(0)=0$.**
$F_k(0)=\dfrac35\ln 2+k$. La condition donne $k=-\dfrac35\ln 2$. Ainsi $F(x)=\dfrac35\ln(5x+2)-\dfrac35\ln 2=\dfrac35\ln\left(\dfrac{5x+2}{2}\right)$.
**Étape 3 — Calculer $F(1)$ et arrondir.**
$F(1)=\dfrac35\ln\dfrac72=0{,}6\times\ln 3{,}5\approx0{,}6\times1{,}252\,763=0{,}751\,658$. L'arrondi à $10^{-3}$ près est $0{,}752$. On vérifie que $F'(x)=\dfrac35\times\dfrac{5}{5x+2}=\dfrac{3}{5x+2}=f(x)$ et que $F(0)=0$.

> **Conclusion.** On obtient $F(1)=\dfrac35\ln\dfrac72\approx\boxed{0.752}$.`,
    r`**Étape 1 — Identifier toutes les primitives.**
On pose $u(x)=x^2+1$, donc $u'(x)=2x$. Ainsi $f(x)=5x(x^2+1)^4=\dfrac52\,u'(x)\,u(x)^4$. Avec $v'(X)=X^4$ et $v(X)=\dfrac{X^5}{5}$, les primitives de $f$ sur $\mathbb{R}$ sont exactement $x\mapsto\dfrac52\times\dfrac{(x^2+1)^5}{5}+k=\dfrac{(x^2+1)^5}{2}+k$, $k\in\mathbb{R}$.
**Étape 2 — Vérifier les propositions A, B et D.**
$x\mapsto\dfrac{(x^2+1)^5}{2}$ correspond à $k=0$ : A est vraie. $x\mapsto\dfrac{(x^2+1)^5}{2}-3$ correspond à $k=-3$ : B est vraie. $x\mapsto\dfrac{(x^2+1)^5}{2}+\dfrac12$ correspond à $k=\dfrac12$ : D est vraie.
**Étape 3 — Vérifier la proposition C.**
La dérivée de $\dfrac{(x^2+1)^5}{10}$ vaut $\dfrac1{10}\times5(x^2+1)^4\times2x=x(x^2+1)^4=\dfrac15 f(x)\ne f(x)$ : C est fausse.

> **Conclusion.** La proposition A est vraie, la proposition B est vraie et la proposition D est vraie ; la proposition C est fausse.`,
    r`**Étape 1 — Identifier $u$ et $u'$.**
On pose $u(x)=x^2+1$, donc $u'(x)=2x$, soit $x=\dfrac{u'(x)}{2}$. Ainsi $f(x)=x\,e^{x^2+1}=\dfrac12\,u'(x)\,e^{u(x)}$. Une primitive de $u'e^u$ est $e^u$, donc les primitives de $f$ sur $\mathbb{R}$ sont $F_k(x)=\dfrac12 e^{x^2+1}+k$.
**Étape 2 — Utiliser $F(0)=0$.**
$F_k(0)=\dfrac12 e^1+k=\dfrac{e}{2}+k$. La condition $\dfrac{e}{2}+k=0$ donne $k=-\dfrac{e}{2}$. Ainsi $F(x)=\dfrac12 e^{x^2+1}-\dfrac{e}{2}=\dfrac{e^{x^2+1}-e}{2}$.
**Étape 3 — Contrôler.**
$F'(x)=\dfrac12\times2x\,e^{x^2+1}=x\,e^{x^2+1}=f(x)$ et $F(0)=\dfrac{e-e}{2}=0$. Pour $x=1$, $F(1)=\dfrac{e^2-e}{2}$.

> **Conclusion.** On obtient $F(x)=\boxed{\dfrac{e^{x^2+1}-e}{2}}$, soit [code](exp(x^2+1)-exp(1))/2[/code].`,
    r`**Étape 1 — Trouver les primitives de $f$.**
On pose $u(x)=5x+2$. Sur $\left]-\dfrac25\,;\,+\infty\right[$, $u(x)>0$ et $u'(x)=5$, donc $f(x)=\dfrac{3}{5x+2}=\dfrac35\times\dfrac{u'(x)}{u(x)}$. Les primitives de $f$ sont $F_k(x)=\dfrac35\ln(5x+2)+k$.
**Étape 2 — Utiliser $F(0)=0$.**
$F_k(0)=\dfrac35\ln 2+k$. Donc $\dfrac35\ln 2+k=0$, soit $k=-\dfrac35\ln 2$. Ainsi $F(x)=\dfrac35\ln(5x+2)-\dfrac35\ln 2$, proposition A.
**Étape 3 — Contrôler et écarter les distracteurs.**
$F'(x)=\dfrac35\times\dfrac{5}{5x+2}=\dfrac{3}{5x+2}=f(x)$ et $F(0)=\dfrac35\ln 2-\dfrac35\ln 2=0$. La proposition B vérifie $F(0)=\dfrac65\ln 2+1\ne0$ ; C a pour dérivée $\dfrac{25}{5x+2}\ne f(x)$ ; D vérifie $F(0)=\dfrac35\ln 2\ne0$.

> **Conclusion.** La bonne réponse est la proposition A : « $F(x)=\dfrac35\ln(5x+2)-\dfrac35\ln 2$ ».`,
    r`**Étape 1 — Identifier $u$ et $u'$.**
On pose $u(x)=x^2$, donc $u'(x)=2x$, soit $x=\dfrac{u'(x)}{2}$. Ainsi $f(x)=x\cos(x^2)=\dfrac12\,u'(x)\cos(u(x))$. Une primitive de $u'\cos u$ est $\sin u$, donc les primitives de $f$ sur $\mathbb{R}$ sont $F_k(x)=\dfrac12\sin(x^2)+k$.
**Étape 2 — Utiliser $F(0)=0$.**
$F_k(0)=\dfrac12\sin 0+k=k$. La condition $F(0)=0$ donne $k=0$. Ainsi $F(x)=\dfrac12\sin(x^2)$.
**Étape 3 — Calculer $F\left(\sqrt{\dfrac{\pi}{3}}\right)$ et arrondir.**
Pour $x=\sqrt{\dfrac{\pi}{3}}$, $x^2=\dfrac{\pi}{3}$, donc $F(x)=\dfrac12\sin\dfrac{\pi}{3}=\dfrac12\times\dfrac{\sqrt3}{2}=\dfrac{\sqrt3}{4}\approx0{,}433\,013$. L'arrondi à $10^{-3}$ près est $0{,}433$. On vérifie que $F'(x)=\dfrac12\times2x\cos(x^2)=x\cos(x^2)=f(x)$.

> **Conclusion.** On obtient $F\left(\sqrt{\dfrac{\pi}{3}}\right)=\dfrac{\sqrt3}{4}\approx\boxed{0.433}$.`,
    r`**Étape 1 — Vérifier les propositions A et C.**
Pour A : $\left(\dfrac12\sin(2x)\right)'=\dfrac12\times2\cos(2x)=\cos(2x)$ : la proposition A est vraie. Pour C : $\left(-\dfrac{1}{3(3x+1)}\right)'=-\dfrac13\times(-1)\times\dfrac{3}{(3x+1)^2}=\dfrac{1}{(3x+1)^2}$ : la proposition C est vraie.
**Étape 2 — Vérifier la proposition B.**
$\left(\dfrac{(2x+1)^4}{4}\right)'=\dfrac14\times4(2x+1)^3\times2=2(2x+1)^3$, qui est le double de $(2x+1)^3$ : la proposition B est fausse. La primitive correcte est $\dfrac{(2x+1)^4}{8}$.
**Étape 3 — Vérifier la proposition D.**
$\left(\sin(x^2)\right)'=2x\cos(x^2)$ et non $\sin(x^2)$ : la fonction $\sin(x^2)$ n'est pas de la forme $v'(u)\times u'$ avec $u(x)=x^2$, car le facteur $u'(x)=2x$ est absent. La proposition D est vraie.

> **Conclusion.** La proposition A est vraie, la proposition C est vraie et la proposition D est vraie ; la proposition B est fausse.`,
    r`**Étape 1 — Trouver les primitives de $f$.**
Sur $\left]-\dfrac12\,;\,+\infty\right[$, $u(x)=2x+1>0$ et $u'(x)=2$. Ainsi $f(x)=4(2x+1)^{-3}=2\,u'(x)\,u(x)^{-3}$. Avec $v'(X)=X^{-3}$ et $v(X)=-\dfrac{X^{-2}}{2}$, les primitives de $f$ sont $F_k(x)=2\times\left(-\dfrac{1}{2(2x+1)^2}\right)+k=-\dfrac{1}{(2x+1)^2}+k$.
**Étape 2 — Utiliser $F(0)=0$.**
$F_k(0)=-\dfrac{1}{1^2}+k=-1+k$. La condition $-1+k=0$ donne $k=1$. Ainsi $F(x)=1-\dfrac{1}{(2x+1)^2}$, proposition C.
**Étape 3 — Contrôler et écarter les distracteurs.**
$F'(x)=-\left(-2(2x+1)^{-3}\times2\right)=\dfrac{4}{(2x+1)^3}=f(x)$ et $F(0)=1-1=0$. La dérivée de A vaut $\dfrac{1}{(2x+1)^3}=f(x)\times\dfrac14$ ; celle de B vaut $-\dfrac{4}{(2x+1)^3}$ ; celle de D vaut $\dfrac{8}{(2x+1)^3}=2f(x)$.

> **Conclusion.** La bonne réponse est la proposition C : « $F(x)=1-\dfrac{1}{(2x+1)^2}$ ».`,
    r`**Étape 1 — Identifier $u$ et $u'$.**
On pose $u(x)=x^2+1$. Pour tout réel $x$, $u(x)>0$ et $u'(x)=2x$, soit $x=\dfrac{u'(x)}{2}$. Ainsi $f(x)=\dfrac{x}{x^2+1}=\dfrac12\times\dfrac{u'(x)}{u(x)}$. Les primitives de $f$ sur $\mathbb{R}$ sont $F_k(x)=\dfrac12\ln(x^2+1)+k$.
**Étape 2 — Utiliser $F(1)=0$.**
$F_k(1)=\dfrac12\ln 2+k$. La condition $\dfrac12\ln 2+k=0$ donne $k=-\dfrac12\ln 2$. Ainsi $F(x)=\dfrac12\ln(x^2+1)-\dfrac12\ln 2=\dfrac12\ln\left(\dfrac{x^2+1}{2}\right)$.
**Étape 3 — Calculer $F(3)$ et arrondir.**
$F(3)=\dfrac12\ln\left(\dfrac{9+1}{2}\right)=\dfrac12\ln 5\approx\dfrac12\times1{,}609\,438=0{,}804\,719$. L'arrondi à $10^{-3}$ près est $0{,}805$. On vérifie que $F'(x)=\dfrac12\times\dfrac{2x}{x^2+1}=\dfrac{x}{x^2+1}=f(x)$ et que $F(1)=\dfrac12\ln 1=0$.

> **Conclusion.** On obtient $F(3)=\dfrac12\ln 5\approx\boxed{0.805}$.`,
    r`**Étape 1 — Identifier $u$ et $u'$.**
On pose $u(x)=2x^2+1$, donc $u'(x)=4x$, soit $x=\dfrac{u'(x)}{4}$. Ainsi $f(x)=x\,e^{2x^2+1}=\dfrac14\,u'(x)\,e^{u(x)}$. Une primitive de $u'e^u$ est $e^u$, donc les primitives de $f$ sur $\mathbb{R}$ sont $F_k(x)=\dfrac14 e^{2x^2+1}+k$.
**Étape 2 — Utiliser $F(0)=0$.**
$F_k(0)=\dfrac14 e^1+k=\dfrac{e}{4}+k$. La condition $\dfrac{e}{4}+k=0$ donne $k=-\dfrac{e}{4}$. Ainsi $F(x)=\dfrac{e^{2x^2+1}-e}{4}$.
**Étape 3 — Contrôler.**
$F'(x)=\dfrac14\times4x\,e^{2x^2+1}=x\,e^{2x^2+1}=f(x)$ et $F(0)=\dfrac{e-e}{4}=0$. Pour $x=\dfrac12$, $F\left(\dfrac12\right)=\dfrac{e^{3/2}-e}{4}$.

> **Conclusion.** On obtient $F(x)=\boxed{\dfrac{e^{2x^2+1}-e}{4}}$, soit [code](exp(2x^2+1)-exp(1))/4[/code].`,
    r`**Étape 1 — Vérifier les propositions A et B.**
$\left(\dfrac{(2x+1)^4}{8}\right)'=\dfrac18\times4(2x+1)^3\times2=(2x+1)^3$ : la proposition A est vraie. $\left(\dfrac12\sin(2x)\right)'=\dfrac12\times2\cos(2x)=\cos(2x)$ : la proposition B est vraie.
**Étape 2 — Vérifier la proposition C.**
$\left(e^{\cos x}\right)'=-\sin x\,e^{\cos x}$, qui est l'opposé de $f(x)=\sin x\,e^{\cos x}$ : la proposition C est fausse. La primitive correcte est $x\mapsto-e^{\cos x}$.
**Étape 3 — Vérifier la proposition D.**
Sur $]0\,;\,+\infty[$, $5x+2>0$ et $\left(\dfrac35\ln(5x+2)\right)'=\dfrac35\times\dfrac{5}{5x+2}=\dfrac{3}{5x+2}$ : la proposition D est vraie.

> **Conclusion.** La proposition A est vraie, la proposition B est vraie et la proposition D est vraie ; la proposition C est fausse.`,
    r`**Étape 1 — Ajuster le facteur $u'$.**
On pose $u(x)=x^2+1$, donc $u'(x)=2x$, soit $x=\dfrac{u'(x)}{2}$. Ainsi $f(x)=\dfrac{x}{(x^2+1)^2}=\dfrac12\times\dfrac{u'(x)}{u(x)^2}$. Une primitive de $\dfrac{u'}{u^2}$ est $-\dfrac{1}{u}$, donc les primitives de $f$ sur $\mathbb{R}$ sont $F_k(x)=-\dfrac{1}{2(x^2+1)}+k$.
**Étape 2 — Utiliser $F(0)=0$.**
$F_k(0)=-\dfrac{1}{2\times1}+k=-\dfrac12+k$. La condition $F(0)=0$ donne $k=\dfrac12$. Ainsi $F(x)=\dfrac12-\dfrac{1}{2(x^2+1)}=\dfrac{x^2}{2(x^2+1)}$.
**Étape 3 — Contrôler.**
$F'(x)=-\dfrac12\times(-1)\times\dfrac{2x}{(x^2+1)^2}=\dfrac{x}{(x^2+1)^2}=f(x)$ et $F(0)=\dfrac12-\dfrac12=0$. Pour $x=1$, $F(1)=\dfrac14$.

> **Conclusion.** On obtient $F(x)=\boxed{\dfrac12-\dfrac{1}{2(x^2+1)}}$, soit [code]1/2-1/(2(x^2+1))[/code].`,
    r`**Étape 1 — Trouver les primitives de $f$.**
Sur $]0\,;\,+\infty[$, on pose $u(x)=\ln x$, donc $u'(x)=\dfrac{1}{x}$. Ainsi $f(x)=\dfrac{(\ln x)^2}{x}=u'(x)\,u(x)^2$. Avec $v'(X)=X^2$ et $v(X)=\dfrac{X^3}{3}$, les primitives de $f$ sont $F_k(x)=\dfrac{(\ln x)^3}{3}+k$.
**Étape 2 — Utiliser $F(1)=0$.**
$F_k(1)=\dfrac{(\ln 1)^3}{3}+k=k$. La condition $F(1)=0$ donne $k=0$. Ainsi $F(x)=\dfrac{(\ln x)^3}{3}$, proposition D.
**Étape 3 — Contrôler et écarter les distracteurs.**
$F'(x)=\dfrac13\times3(\ln x)^2\times\dfrac{1}{x}=\dfrac{(\ln x)^2}{x}=f(x)$ et $F(1)=0$. La dérivée de A vaut $\dfrac{\ln x}{x}$ ; celle de B vaut $\dfrac{(\ln x)^2}{2x}=\dfrac12 f(x)$ ; C vérifie $F(1)=\dfrac13\ne0$.

> **Conclusion.** La bonne réponse est la proposition D : « $\dfrac{(\ln x)^3}{3}$ ».`,
    r`**Étape 1 — Identifier $u$ et $u'$.**
Sur $]1\,;\,+\infty[$, on pose $u(x)=1+\ln x$. Alors $u(x)>1>0$ et $u'(x)=\dfrac{1}{x}$. Ainsi $f(x)=\dfrac{1}{x(1+\ln x)^2}=\dfrac{u'(x)}{u(x)^2}$. Une primitive est $-\dfrac{1}{u(x)}=-\dfrac{1}{1+\ln x}$, donc les primitives de $f$ sont $F_k(x)=-\dfrac{1}{1+\ln x}+k$.
**Étape 2 — Utiliser $F(1)=0$.**
$F_k(1)=-\dfrac{1}{1+\ln 1}+k=-1+k$. La condition $-1+k=0$ donne $k=1$. Ainsi $F(x)=1-\dfrac{1}{1+\ln x}$.
**Étape 3 — Calculer $F(e^2)$ et arrondir.**
$\ln(e^2)=2$, donc $F(e^2)=1-\dfrac{1}{1+2}=1-\dfrac13=\dfrac23\approx0{,}666\,667$. L'arrondi à $10^{-3}$ près est $0{,}667$. On vérifie que $F'(x)=\dfrac{1}{x(1+\ln x)^2}=f(x)$ et que $F(1)=1-1=0$.

> **Conclusion.** On obtient $F(e^2)=\dfrac23\approx\boxed{0.667}$.`,
    r`**Étape 1 — Trouver les primitives de $f$.**
On pose $u(x)=x^2+1>0$ sur $\mathbb{R}$, donc $u'(x)=2x$, soit $x=\dfrac{u'(x)}{2}$. Ainsi $f(x)=\dfrac{x}{\sqrt{x^2+1}}=\dfrac12\times\dfrac{u'(x)}{\sqrt{u(x)}}$. Une primitive de $\dfrac{u'}{\sqrt u}$ est $2\sqrt u$, donc les primitives de $f$ sont $F_k(x)=\dfrac12\times2\sqrt{x^2+1}+k=\sqrt{x^2+1}+k$.
**Étape 2 — Utiliser $F(0)=1$.**
$F_k(0)=\sqrt{1}+k=1+k$. La condition donne $k=0$. Ainsi $F(x)=\sqrt{x^2+1}$, proposition C.
**Étape 3 — Contrôler et écarter les distracteurs.**
$F'(x)=\dfrac{2x}{2\sqrt{x^2+1}}=\dfrac{x}{\sqrt{x^2+1}}=f(x)$ et $F(0)=1$. La proposition A vérifie $F(0)=1$ mais a pour dérivée $\dfrac12 f(x)$ ; B vérifie $F(0)=1$ mais a pour dérivée $2f(x)$ ; D a pour dérivée $\dfrac12 f(x)$ et $F(0)=\dfrac12\ne1$.

> **Conclusion.** La bonne réponse est la proposition C : « $F(x)=\sqrt{x^2+1}$ ».`,
    r`**Étape 1 — Identifier $u$ et $u'$.**
Sur $]1\,;\,+\infty[$, on pose $u(x)=\ln x>0$, donc $u'(x)=\dfrac{1}{x}$. Ainsi $f(x)=\dfrac{1}{x(\ln x)^3}=u'(x)\,u(x)^{-3}$. Avec $v'(X)=X^{-3}$ et $v(X)=-\dfrac{X^{-2}}{2}$, les primitives de $f$ sont $F_k(x)=-\dfrac{1}{2(\ln x)^2}+k$.
**Étape 2 — Utiliser $F(e)=0$.**
Comme $\ln e=1$, $F_k(e)=-\dfrac12+k$. La condition $-\dfrac12+k=0$ donne $k=\dfrac12$. Ainsi $F(x)=\dfrac12-\dfrac{1}{2(\ln x)^2}$.
**Étape 3 — Calculer $F(e^2)$.**
$\ln(e^2)=2$, donc $F(e^2)=\dfrac12-\dfrac{1}{2\times2^2}=\dfrac12-\dfrac18=\dfrac38$. On vérifie que $F'(x)=\dfrac{1}{x(\ln x)^3}=f(x)$ et que $F(e)=\dfrac12-\dfrac12=0$.

> **Conclusion.** On obtient $F(e^2)=\boxed{\dfrac38}$, donc la réponse est « 3/8 ».`,
  ],
  "tle-primitives-methodes-s0": [
    r`**Étape 1 — Dériver le produit $x\ln x$.**
Sur $]0\,;\,+\infty[$, $(x\ln x)'=1\times\ln x+x\times\dfrac{1}{x}=\ln x+1$.
**Étape 2 — Dériver la somme et simplifier.**
La dérivée de $-x$ vaut $-1$, donc $F'(x)=\ln x+1-1=\ln x$. La proposition B est la bonne.
**Étape 3 — Écarter les distracteurs.**
La proposition A donne $\ln x-2$ (deux fois $-1$ en trop) ; la proposition C est $x\ln x$, qui n'est pas la dérivée ; la proposition D oublie la dérivée de $-x$. Sur $]0\,;\,+\infty[$, $F$ est bien dérivable et $F'(x)=\ln x$.

> **Conclusion.** La bonne réponse est la proposition B : « $\ln x$ ».`,
    r`**Étape 1 — Dériver le produit.**
Sur $\mathbb{R}$, $F=uv$ avec $u(x)=x^2+1$ et $v(x)=e^x$. Donc $u'(x)=2x$, $v'(x)=e^x$ et $F'(x)=2x\,e^x+(x^2+1)e^x$.
**Étape 2 — Factoriser et évaluer en $0$.**
$F'(x)=(x^2+2x+1)e^x=(x+1)^2e^x$. Ainsi $F'(0)=(0+1)^2e^0=1$.
**Étape 3 — Contrôler.**
La formule donne aussi $F'(x)=x^2e^x+2xe^x+e^x$, dont la valeur en $0$ est $0+0+1=1$. La fonction $F$ est dérivable sur $\mathbb{R}$ comme produit de fonctions dérivables.

> **Conclusion.** On obtient $F'(0)=\boxed{1}$.`,
    r`**Étape 1 — Reconnaître un quotient.**
Sur $]-1\,;\,+\infty[$, $F=\dfrac{u}{v}$ avec $u(x)=x-1$, $u'(x)=1$, $v(x)=x+1$, $v'(x)=1$ et $v(x)>0$.
**Étape 2 — Appliquer la formule du quotient.**
$F'(x)=\dfrac{u'(x)v(x)-u(x)v'(x)}{v(x)^2}=\dfrac{(x+1)-(x-1)}{(x+1)^2}=\dfrac{2}{(x+1)^2}$.
**Étape 3 — Évaluer en $0$.**
$F'(0)=\dfrac{2}{(0+1)^2}=2$. On peut aussi écrire $F(x)=1-\dfrac{2}{x+1}$, de dérivée $\dfrac{2}{(x+1)^2}$, ce qui confirme le résultat.

> **Conclusion.** On obtient $F'(0)=\boxed{2}$, donc la réponse est « 2 ».`,
    r`**Étape 1 — Dériver la racine carrée composée.**
Sur $\left]-\dfrac13\,;\,+\infty\right[$, $u(x)=3x+1>0$ et $u'(x)=3$. Avec $F=2\sqrt u$, on a $F'(x)=2\times\dfrac{u'(x)}{2\sqrt{u(x)}}=\dfrac{3}{\sqrt{3x+1}}$.
**Étape 2 — Simplifier.**
Le facteur $2$ se simplifie avec le $2$ du dénominateur : $F'(x)=\dfrac{3}{\sqrt{3x+1}}$.
**Étape 3 — Contrôler par un autre calcul.**
En écrivant $F'(x)=3(3x+1)^{-1/2}$ et en dérivant, on obtient $3\times\left(-\dfrac12\right)(3x+1)^{-3/2}\times3$ pour la dérivée de $F'$, ce qui est cohérent avec la formule. Pour $x=1$, $F'(1)=\dfrac{3}{2}$.

> **Conclusion.** On obtient $F'(x)=\boxed{\dfrac{3}{\sqrt{3x+1}}}$, soit [code]3/sqrt(3x+1)[/code].`,
    r`**Étape 1 — Dériver le produit.**
Sur $\mathbb{R}$, $F=uv$ avec $u(x)=x$, $u'(x)=1$, $v(x)=e^x$, $v'(x)=e^x$. Donc $F'(x)=1\times e^x+x\,e^x$.
**Étape 2 — Factoriser.**
$F'(x)=(x+1)e^x$. C'est la proposition D.
**Étape 3 — Écarter les distracteurs.**
La proposition A est la fonction $F$ elle-même, pas sa dérivée ; la proposition B oublie le terme $x e^x$ ; la proposition C a un signe faux, car $(x-1)e^x$ est la dérivée de $(x-2)e^x$. On vérifie qu'en $0$, $F'(0)=1$, ce que donne bien $(0+1)e^0$.

> **Conclusion.** La bonne réponse est la proposition D : « $(x+1)e^x$ ».`,
    r`**Étape 1 — Dériver le produit.**
Sur $\mathbb{R}$, $F=uv$ avec $u(x)=x^2-1$, $u'(x)=2x$, $v(x)=e^x$, $v'(x)=e^x$. Donc $F'(x)=2x\,e^x+(x^2-1)e^x=(x^2+2x-1)e^x$.
**Étape 2 — Évaluer en $x=1$.**
$F'(1)=(1+2-1)e^1=2e\approx2\times2{,}718\,282=5{,}436\,564$.
**Étape 3 — Arrondir et contrôler.**
L'arrondi à $10^{-3}$ près est $5{,}437$. On contrôle que $F'(0)=(-1)e^0=-1$ et que la formule factorisée $(x+1)^2e^x-2e^x$ redonne bien $(x^2+2x-1)e^x$.

> **Conclusion.** On obtient $F'(1)=2e\approx\boxed{5.437}$.`,
    r`**Étape 1 — Vérifier les propositions A, B et D.**
Sur $]0\,;\,+\infty[$, $\left(x\ln x-x\right)'=\ln x+1-1=\ln x$ : A est vraie. Ajouter une constante ne change pas la dérivée, donc B ($+3$) et D ($-5$) sont vraies aussi.
**Étape 2 — Vérifier la proposition C.**
$\left(x\ln x\right)'=\ln x+x\times\dfrac{1}{x}=\ln x+1\ne\ln x$ : C est fausse. Il manque le terme $-x$.
**Étape 3 — Conclure sur la famille des primitives.**
Les primitives de $\ln$ sur $]0\,;\,+\infty[$ sont toutes les fonctions $x\mapsto x\ln x-x+k$, $k\in\mathbb{R}$. Les propositions A, B et D en font partie.

> **Conclusion.** La proposition A est vraie, la proposition B est vraie et la proposition D est vraie ; la proposition C est fausse.`,
    r`**Étape 1 — Appliquer la formule du quotient.**
Sur $]-1\,;\,+\infty[$, $F=\dfrac{u}{v}$ avec $u(x)=x-1$, $u'(x)=1$, $v(x)=x+1$, $v'(x)=1$. Donc $F'(x)=\dfrac{(x+1)-(x-1)}{(x+1)^2}$.
**Étape 2 — Simplifier le numérateur.**
$(x+1)-(x-1)=x+1-x+1=2$, donc $F'(x)=\dfrac{2}{(x+1)^2}$.
**Étape 3 — Contrôler par une autre écriture.**
On a $F(x)=1-\dfrac{2}{x+1}$, donc $F'(x)=0-2\times\left(-\dfrac{1}{(x+1)^2}\right)=\dfrac{2}{(x+1)^2}$. Pour $x=0$, $F'(0)=2$.

> **Conclusion.** On obtient $F'(x)=\boxed{\dfrac{2}{(x+1)^2}}$, soit [code]2/(x+1)^2[/code].`,
    r`**Étape 1 — Calculer $F'(x)$.**
Sur $\mathbb{R}$, $F=uv$ avec $u(x)=x^2+1$, $u'(x)=2x$, $v(x)=e^x$, $v'(x)=e^x$. Donc $F'(x)=2xe^x+(x^2+1)e^x=(x^2+2x+1)e^x$.
**Étape 2 — Reconnaître un carré.**
$x^2+2x+1=(x+1)^2$, donc $F'(x)=(x+1)^2e^x$. La fonction $F$ est une primitive de $x\mapsto (x+1)^2e^x$, proposition B.
**Étape 3 — Écarter les distracteurs.**
La proposition A est $F$ elle-même ; la proposition C vaut $2xe^x$, qui n'est que le premier terme du produit ; la proposition D développerait $(x^2-2x+1)e^x\ne F'(x)$.

> **Conclusion.** La bonne réponse est la proposition B : « $x\mapsto (x+1)^2e^x$ ».`,
    r`**Étape 1 — Dériver le produit.**
Sur $]0\,;\,+\infty[$, $F=uv$ avec $u(x)=x^2$, $u'(x)=2x$, $v(x)=\ln x$, $v'(x)=\dfrac{1}{x}$. Donc $F'(x)=2x\ln x+x^2\times\dfrac{1}{x}=2x\ln x+x$.
**Étape 2 — Évaluer en $x=e$.**
Comme $\ln e=1$, $F'(e)=2e\ln e+e=2e+e=3e\approx3\times2{,}718\,282=8{,}154\,845$.
**Étape 3 — Arrondir et contrôler.**
L'arrondi à $10^{-3}$ près est $8{,}155$. On vérifie que $F'(1)=0+1=1$, ce qui correspond à $2\times1\times0+1$.

> **Conclusion.** On obtient $F'(e)=3e\approx\boxed{8.155}$.`,
    r`**Étape 1 — Vérifier les propositions A et C.**
Pour A : $\left((x^2-1)e^x\right)'=2x\,e^x+(x^2-1)e^x=(x^2+2x-1)e^x$ : A est vraie. Pour C : $\left(\dfrac{2}{x+1}\right)'=-\dfrac{2}{(x+1)^2}$ : C est vraie.
**Étape 2 — Vérifier la proposition B.**
$\left(x\ln x-x\right)'=\ln x+1-1=\ln x$, et non $\ln x+1$ : B est fausse.
**Étape 3 — Vérifier la proposition D.**
Si $F'(x)=2f(x)$ sur $I$, alors $\left(\dfrac12F\right)'=\dfrac12F'=f$ sur $I$ : la fonction $\dfrac12F$ est bien une primitive de $f$. D est vraie.

> **Conclusion.** La proposition A est vraie, la proposition C est vraie et la proposition D est vraie ; la proposition B est fausse.`,
    r`**Étape 1 — Dériver la racine carrée composée.**
Sur $\left]-\dfrac13\,;\,+\infty\right[$, $u(x)=3x+1>0$ et $u'(x)=3$. Avec $F=2\sqrt u$, $F'(x)=2\times\dfrac{u'(x)}{2\sqrt{u(x)}}=\dfrac{3}{\sqrt{3x+1}}$. C'est la proposition A.
**Étape 2 — Écarter les distracteurs.**
La proposition B multiplie par $2$ en trop ; la proposition C divise par $3$ en trop (elle oublie $u'$) ; la proposition D divise par $2$ en trop. Seule A donne $F'(x)=f(x)$.
**Étape 3 — Contrôler en un point.**
En $x=1$, $F(1)=2\sqrt4=4$ et $F'(1)=\dfrac{3}{\sqrt4}=\dfrac32$. Le taux d'accroissement confirme cette valeur.

> **Conclusion.** La bonne réponse est la proposition A : « $\dfrac{3}{\sqrt{3x+1}}$ ».`,
    r`**Étape 1 — Appliquer la formule du quotient.**
Sur $\mathbb{R}$, $F=\dfrac{u}{v}$ avec $u(x)=x$, $u'(x)=1$, $v(x)=x^2+1$, $v'(x)=2x$. Donc $F'(x)=\dfrac{(x^2+1)-x\times2x}{(x^2+1)^2}=\dfrac{1-x^2}{(x^2+1)^2}$.
**Étape 2 — Évaluer en $x=2$.**
$F'(2)=\dfrac{1-4}{(4+1)^2}=\dfrac{-3}{25}=-0{,}12$.
**Étape 3 — Contrôler.**
La valeur exacte est $-0{,}12$, ce qui est déjà décimal. On remarque que $F'(1)=0$ et $F'(0)=1$, ce qui est cohérent avec le signe de $1-x^2$.

> **Conclusion.** On obtient $F'(2)=-\dfrac{3}{25}=\boxed{-0.12}$.`,
    r`**Étape 1 — Dériver le premier terme.**
Sur $]0\,;\,+\infty[$, $\left(x^2\ln x\right)'=2x\ln x+x^2\times\dfrac{1}{x}=2x\ln x+x$.
**Étape 2 — Dériver le second terme et soustraire.**
$\left(\dfrac{x^2}{2}\right)'=x$. Donc $F'(x)=2x\ln x+x-x=2x\ln x$.
**Étape 3 — Contrôler.**
La fonction $F$ est donc une primitive de $f(x)=2x\ln x$ sur $]0\,;\,+\infty[$. En $x=1$, $F'(1)=2\times1\times\ln 1=0$, ce qui est cohérent avec le calcul direct $2\ln 1+1-1=0$.

> **Conclusion.** On obtient $F'(x)=\boxed{2x\ln x}$, soit [code]2x*ln(x)[/code].`,
    r`**Étape 1 — Vérifier les propositions A, B et C.**
Pour A : $\left(xe^x\right)'=e^x+xe^x=(x+1)e^x$ : A est vraie. Pour B, on a vu que $\left(x^2\ln x-\dfrac{x^2}{2}\right)'=2x\ln x+x-x=2x\ln x$ : B est vraie. Pour C : $\left(x\ln x-x\right)'=\ln x+1-1=\ln x$ : C est vraie.
**Étape 2 — Vérifier la proposition D.**
$\left(\dfrac{x}{x^2+1}\right)'=\dfrac{(x^2+1)-2x^2}{(x^2+1)^2}=\dfrac{1-x^2}{(x^2+1)^2}\ne\dfrac{1}{(x^2+1)^2}$ : D est fausse.
**Étape 3 — Interpréter.**
Dériver $F$ permet bien de décider si $F$ est une primitive de la fonction proposée : il faut une égalité $F'=f$ sur tout l'intervalle considéré.

> **Conclusion.** La proposition A est vraie, la proposition B est vraie et la proposition C est vraie ; la proposition D est fausse.`,
    r`**Étape 1 — Appliquer la formule du quotient.**
Sur $\mathbb{R}$, $F=\dfrac{u}{v}$ avec $u(x)=x$, $u'(x)=1$, $v(x)=x^2+1$, $v'(x)=2x$. Donc $F'(x)=\dfrac{(x^2+1)-x\times2x}{(x^2+1)^2}=\dfrac{1-x^2}{(x^2+1)^2}$. C'est la proposition C.
**Étape 2 — Écarter les distracteurs.**
La proposition A est l'opposé du numérateur ; la proposition B oublie le terme $-2x^2$ du numérateur ; la proposition D a le bon numérateur mais oublie le carré au dénominateur. Seule C convient.
**Étape 3 — Contrôler en $x=0$.**
$F'(0)=\dfrac{1-0}{1}=1$, ce que donne aussi la proposition C. En $x=1$, $F'(1)=0$.

> **Conclusion.** La bonne réponse est la proposition C : « $\dfrac{1-x^2}{(x^2+1)^2}$ ».`,
    r`**Étape 1 — Dériver le produit.**
Sur $\mathbb{R}$, $F=uv$ avec $u(x)=x^2-3x+3$, $u'(x)=2x-3$, $v(x)=e^x$, $v'(x)=e^x$. Donc $F'(x)=(2x-3)e^x+(x^2-3x+3)e^x=(x^2-x)e^x=x(x-1)e^x$.
**Étape 2 — Évaluer en $x=2$.**
$F'(2)=2\times(2-1)e^2=2e^2\approx2\times7{,}389\,056=14{,}778\,112$.
**Étape 3 — Arrondir et contrôler.**
L'arrondi à $10^{-3}$ près est $14{,}778$. On vérifie que $F'(1)=1\times0\times e=0$ et que $F'(0)=0$, ce qui est cohérent avec la forme factorisée $x(x-1)e^x$.

> **Conclusion.** On obtient $F'(2)=2e^2\approx\boxed{14.778}$.`,
    r`**Étape 1 — Appliquer la formule du quotient.**
Sur $]0\,;\,+\infty[$, $F=\dfrac{u}{v}$ avec $u(x)=\ln x$, $u'(x)=\dfrac{1}{x}$, $v(x)=x$, $v'(x)=1$. Donc $F'(x)=\dfrac{\frac{1}{x}\times x-\ln x\times1}{x^2}=\dfrac{1-\ln x}{x^2}$.
**Étape 2 — Évaluer en $x=1$.**
$\ln 1=0$, donc $F'(1)=\dfrac{1-0}{1^2}=1$.
**Étape 3 — Contrôler.**
On a aussi $F'(e)=\dfrac{1-1}{e^2}=0$ : la fonction $F$ atteint un extremum en $x=e$, ce qui est cohérent avec le signe de $1-\ln x$. En $x=1$, $F(1)=0$ et $F'(1)=1$.

> **Conclusion.** On obtient $F'(1)=\boxed{1}$, donc la réponse est « 1 ».`,
    r`**Étape 1 — Appliquer la formule du quotient.**
Sur $\mathbb{R}$, $F=\dfrac{u}{v}$ avec $u(x)=e^x$, $u'(x)=e^x$, $v(x)=x^2+1$, $v'(x)=2x$. Donc $F'(x)=\dfrac{e^x(x^2+1)-e^x\times2x}{(x^2+1)^2}=\dfrac{e^x(x^2-2x+1)}{(x^2+1)^2}$.
**Étape 2 — Reconnaître le carré.**
$x^2-2x+1=(x-1)^2$, donc $F'(x)=\dfrac{e^x(x-1)^2}{(x^2+1)^2}$. C'est la proposition D.
**Étape 3 — Écarter les distracteurs.**
La proposition A utilise $(x+1)^2$, signe faux pour le double produit ; la proposition B garde $x^2-1$ en oubliant le terme $-2x$ ; la proposition C oublie le numérateur $x^2+1-2x$. Seule D convient.

> **Conclusion.** La bonne réponse est la proposition D : « $\dfrac{e^x(x-1)^2}{(x^2+1)^2}$ ».`,
    r`**Étape 1 — Dériver les deux premiers termes.**
Sur $]0\,;\,+\infty[$, $\left(x(\ln x)^2\right)'=1\times(\ln x)^2+x\times2\ln x\times\dfrac{1}{x}=(\ln x)^2+2\ln x$. De plus, $\left(-2x\ln x\right)'=-2\left(\ln x+1\right)=-2\ln x-2$.
**Étape 2 — Dériver le dernier terme et simplifier.**
La dérivée de $2x$ vaut $2$, donc $F'(x)=(\ln x)^2+2\ln x-2\ln x-2+2=(\ln x)^2$.
**Étape 3 — Contrôler.**
Les termes $2\ln x$ s'annulent et les constantes aussi : $F$ est donc une primitive de $x\mapsto(\ln x)^2$ sur $]0\,;\,+\infty[$. En $x=1$, $F'(1)=0$.

> **Conclusion.** On obtient $F'(x)=\boxed{(\ln x)^2}$, soit [code]ln(x)^2[/code].`,
  ],
  "tle-primitives-methodes-s1": [
    r`**Étape 1 — Primitiver chaque terme.**
Sur $]-1\,;\,+\infty[$, $u(x)=2x+1$ donne $u'(x)=2$, donc une primitive de $(2x+1)^3$ est $\dfrac{(2x+1)^4}{8}$. Comme $x+1>0$, une primitive de $\dfrac{1}{x+1}$ est $\ln(x+1)$.
**Étape 2 — Additionner par linéarité.**
Une primitive de la somme est $F(x)=\dfrac{(2x+1)^4}{8}+\ln(x+1)$, ce qui correspond à la proposition A.
**Étape 3 — Contrôler et écarter les distracteurs.**
$F'(x)=\dfrac18\times4(2x+1)^3\times2+\dfrac{1}{x+1}=(2x+1)^3+\dfrac{1}{x+1}=f(x)$. La proposition B divise par $4$ au lieu de $8$ ; C dérive $\dfrac{1}{x+1}$ au lieu de le primitiver ; D multiplie par $8$.

> **Conclusion.** La bonne réponse est la proposition A : « $x\mapsto \dfrac{(2x+1)^4}{8}+\ln(x+1)$ ».`,
    r`**Étape 1 — Primitiver l'exponentielle.**
On pose $u(x)=3x+1$, donc $u'(x)=3$ et $e^{3x+1}=\dfrac13u'(x)e^{u(x)}$. Les primitives de $f$ sur $\mathbb{R}$ sont $F_k(x)=\dfrac13e^{3x+1}+k$.
**Étape 2 — Utiliser $F(0)=0$.**
$F_k(0)=\dfrac13e^1+k=\dfrac{e}{3}+k$. La condition donne $k=-\dfrac{e}{3}$. Ainsi $F(x)=\dfrac{e^{3x+1}-e}{3}$.
**Étape 3 — Calculer $F(1)$ et arrondir.**
$F(1)=\dfrac{e^4-e}{3}\approx\dfrac{54{,}598\,150-2{,}718\,282}{3}=\dfrac{51{,}879\,868}{3}\approx17{,}293\,289$. L'arrondi à $10^{-3}$ près est $17{,}293$. On vérifie que $F'(x)=e^{3x+1}=f(x)$ et que $F(0)=0$.

> **Conclusion.** On obtient $F(1)=\dfrac{e^4-e}{3}\approx\boxed{17.293}$.`,
    r`**Étape 1 — Primitiver $\sin(2x)$.**
On pose $u(x)=2x$, donc $u'(x)=2$ et $\sin(2x)=\dfrac12u'(x)\sin(u(x))$. Une primitive de $u'\sin u$ est $-\cos u$, donc les primitives de $f$ sont $F_k(x)=-\dfrac12\cos(2x)+k$.
**Étape 2 — Utiliser $F(0)=0$.**
$F_k(0)=-\dfrac12\cos 0+k=-\dfrac12+k$. La condition donne $k=\dfrac12$. Ainsi $F(x)=\dfrac12-\dfrac12\cos(2x)$.
**Étape 3 — Calculer $F\left(\dfrac{\pi}{2}\right)$.**
$F\left(\dfrac{\pi}{2}\right)=\dfrac12-\dfrac12\cos\pi=\dfrac12-\dfrac12\times(-1)=\dfrac12+\dfrac12=1$. On vérifie que $F'(x)=\sin(2x)=f(x)$ et $F(0)=0$.

> **Conclusion.** On obtient $F\left(\dfrac{\pi}{2}\right)=\boxed{1}$, donc la réponse est « 1 ».`,
    r`**Étape 1 — Identifier la forme adaptée.**
$f(x)=e^{3x+1}$ est de la forme $e^{u(x)}$ avec $u(x)=3x+1$, donc $u'(x)=3$. On écrit $f(x)=\dfrac13\,u'(x)e^{u(x)}$.
**Étape 2 — Primitiver.**
Une primitive de $u'e^u$ est $e^u$, donc une primitive de $f$ sur $\mathbb{R}$ est $F(x)=\dfrac13e^{3x+1}$.
**Étape 3 — Contrôler.**
$F'(x)=\dfrac13\times3e^{3x+1}=e^{3x+1}=f(x)$. Les primitives de $f$ sur $\mathbb{R}$ sont $x\mapsto\dfrac13e^{3x+1}+k$, $k\in\mathbb{R}$ ; l'énoncé demande une primitive sans constante.

> **Conclusion.** On obtient $F(x)=\boxed{\dfrac13e^{3x+1}}$, soit [code]exp(3x+1)/3[/code].`,
    r`**Étape 1 — Primitiver chaque terme.**
On pose $u(x)=4x$, donc $u'(x)=4$. Une primitive de $\sin(4x)$ est $-\dfrac14\cos(4x)$, car $-\dfrac14\times4\cos(4x)$ a pour dérivée $\sin(4x)$. Une primitive de $2\cos(4x)$ est $2\times\dfrac14\sin(4x)=\dfrac12\sin(4x)$.
**Étape 2 — Additionner et reconnaître la proposition.**
$F(x)=-\dfrac14\cos(4x)+\dfrac12\sin(4x)$ est une primitive de $f$ : c'est la proposition B.
**Étape 3 — Contrôler et écarter les distracteurs.**
$F'(x)=-\dfrac14\times4\times(-\sin(4x))+\dfrac12\times4\cos(4x)=\sin(4x)+2\cos(4x)=f(x)$. La proposition A a un signe faux sur le cosinus ; C oublie de diviser par $4$ ; D a un signe faux sur le sinus.

> **Conclusion.** La bonne réponse est la proposition B : « $x\mapsto -\dfrac14\cos(4x)+\dfrac12\sin(4x)$ ».`,
    r`**Étape 1 — Simplifier $f(x)$.**
Pour $x>0$, $f(x)=\dfrac{x^2-1}{x^2}=1-\dfrac{1}{x^2}$. Une primitive de $1$ est $x$ et une primitive de $-\dfrac{1}{x^2}$ est $\dfrac{1}{x}$, car $\left(\dfrac1x\right)'=-\dfrac{1}{x^2}$. Les primitives de $f$ sont $F_k(x)=x+\dfrac{1}{x}+k$.
**Étape 2 — Utiliser $F(1)=0$.**
$F_k(1)=1+1+k=2+k$. La condition donne $k=-2$. Ainsi $F(x)=x+\dfrac{1}{x}-2$.
**Étape 3 — Calculer $F(2)$.**
$F(2)=2+\dfrac12-2=\dfrac12=0{,}5$. On vérifie que $F'(x)=1-\dfrac{1}{x^2}=f(x)$ et que $F(1)=1+1-2=0$.

> **Conclusion.** On obtient $F(2)=\dfrac12=\boxed{0.5}$.`,
    r`**Étape 1 — Vérifier les propositions A et B.**
Pour A : $\left(\dfrac13e^{3x+1}\right)'=\dfrac13\times3e^{3x+1}=e^{3x+1}$ : A est vraie. Pour B : $\left(\dfrac{(2x+1)^4}{8}\right)'=\dfrac18\times4(2x+1)^3\times2=(2x+1)^3$ : B est vraie.
**Étape 2 — Vérifier la proposition C.**
$\left(\dfrac14\cos(4x)\right)'=\dfrac14\times4\times(-\sin(4x))=-\sin(4x)\ne\sin(4x)$ : C est fausse. La primitive correcte est $-\dfrac14\cos(4x)$.
**Étape 3 — Vérifier la proposition D.**
$\left((x-1)e^x\right)'=e^x+(x-1)e^x=xe^x$ : D est vraie. On retrouve qu'une primitive de $xe^x$ s'obtient par intégration par parties.

> **Conclusion.** La proposition A est vraie, la proposition B est vraie et la proposition D est vraie ; la proposition C est fausse.`,
    r`**Étape 1 — Primitiver le premier terme.**
Sur $]-1\,;\,+\infty[$, on pose $u(x)=2x+1$, donc $u'(x)=2$ et $(2x+1)^3=\dfrac12u'u^3$. Une primitive est $\dfrac12\times\dfrac{(2x+1)^4}{4}=\dfrac{(2x+1)^4}{8}$.
**Étape 2 — Primitiver le second terme.**
Comme $x+1>0$ sur $]-1\,;\,+\infty[$, $\dfrac{1}{x+1}$ a pour primitive $\ln(x+1)$.
**Étape 3 — Additionner et contrôler.**
$F(x)=\dfrac{(2x+1)^4}{8}+\ln(x+1)$ est une primitive de $f$. En effet $F'(x)=\dfrac18\times4(2x+1)^3\times2+\dfrac{1}{x+1}=(2x+1)^3+\dfrac{1}{x+1}=f(x)$. Les primitives sont $x\mapsto F(x)+k$.

> **Conclusion.** On obtient $F(x)=\boxed{\dfrac{(2x+1)^4}{8}+\ln(x+1)}$, soit [code](2x+1)^4/8+ln(x+1)[/code].`,
    r`**Étape 1 — Primitiver $e^{-2x+1}$.**
On pose $u(x)=-2x+1$, donc $u'(x)=-2$, soit $e^{-2x+1}=-\dfrac12u'(x)e^{u(x)}$. Une primitive de $u'e^u$ est $e^u$, donc une primitive de $f$ est $x\mapsto-\dfrac12e^{-2x+1}$. C'est la proposition D.
**Étape 2 — Écarter les distracteurs.**
La proposition A a pour dérivée $-4e^{-2x+1}$ ; B a pour dérivée $-e^{2x+1}$ ; C a pour dérivée $4e^{-2x+1}$. Aucune ne convient.
**Étape 3 — Contrôler la proposition D.**
$\left(-\dfrac12e^{-2x+1}\right)'=-\dfrac12\times(-2)e^{-2x+1}=e^{-2x+1}=f(x)$. Le facteur $\dfrac12$ compense le $u'(x)=-2$.

> **Conclusion.** La bonne réponse est la proposition D : « $x\mapsto -\dfrac12 e^{-2x+1}$ ».`,
    r`**Étape 1 — Trouver les primitives de $f$.**
On pose $u(x)=-2x+1$, donc $u'(x)=-2$ et $e^{-2x+1}=-\dfrac12u'(x)e^{u(x)}$. Les primitives de $f$ sur $\mathbb{R}$ sont $F_k(x)=-\dfrac12e^{-2x+1}+k$.
**Étape 2 — Utiliser $F(0)=0$.**
$F_k(0)=-\dfrac12e^1+k=-\dfrac{e}{2}+k$. La condition donne $k=\dfrac{e}{2}$. Ainsi $F(x)=\dfrac{e-e^{-2x+1}}{2}$.
**Étape 3 — Calculer $F(1)$ et arrondir.**
$F(1)=\dfrac{e-e^{-1}}{2}\approx\dfrac{2{,}718\,282-0{,}367\,879}{2}=\dfrac{2{,}350\,402}{2}=1{,}175\,201$. L'arrondi à $10^{-4}$ près est $1{,}175\,2$. On vérifie que $F'(x)=e^{-2x+1}=f(x)$ et $F(0)=0$.

> **Conclusion.** On obtient $F(1)=\dfrac{e-e^{-1}}{2}\approx\boxed{1.1752}$.`,
    r`**Étape 1 — Vérifier les propositions A et B.**
Pour A : $\left(-\dfrac12\cos^2x\right)'=-\dfrac12\times2\cos x\times(-\sin x)=\sin x\cos x$ : A est vraie. Pour B : $\left(-x\cos x+\sin x\right)'=-\cos x+x\sin x+\cos x=x\sin x$ : B est vraie.
**Étape 2 — Vérifier la proposition C.**
La fonction $x\mapsto e^{x^2}$ n'est pas de la forme $v'(u)\,u'$ avec $u(x)=x^2$, car il manque le facteur $u'(x)=2x$ ; elle n'admet pas de primitive exprimable avec les fonctions usuelles. C est vraie.
**Étape 3 — Vérifier la proposition D.**
$\left(\dfrac{x^2}{2}\ln x\right)'=x\ln x+\dfrac{x^2}{2}\times\dfrac1x=x\ln x+\dfrac{x}{2}\ne x\ln x$ : D est fausse. La primitive correcte est $\dfrac{x^2}{2}\ln x-\dfrac{x^2}{4}$.

> **Conclusion.** La proposition A est vraie, la proposition B est vraie et la proposition C est vraie ; la proposition D est fausse.`,
    r`**Étape 1 — Simplifier la fraction.**
Sur $]0\,;\,+\infty[$, $f(x)=\dfrac{x^2-1}{x^2}=\dfrac{x^2}{x^2}-\dfrac{1}{x^2}=1-\dfrac{1}{x^2}$.
**Étape 2 — Primitiver terme à terme.**
Une primitive de $1$ est $x$ et une primitive de $-\dfrac{1}{x^2}$ est $+\dfrac{1}{x}$, donc $F(x)=x+\dfrac{1}{x}$ convient. C'est la proposition A.
**Étape 3 — Contrôler et écarter les distracteurs.**
$F'(x)=1-\dfrac{1}{x^2}=f(x)$. La proposition B donne $1+\dfrac{1}{x^2}$ ; la proposition C utilise $u=x^2$ avec $u'=2x$ et donnerait $\dfrac{2x}{x^4}=\dfrac{2}{x^3}\ne f(x)$ ; la proposition D donne $1+\dfrac{1}{x^2}$.

> **Conclusion.** La bonne réponse est la proposition A : « $f(x)=1-\dfrac{1}{x^2}$, d'où $F(x)=x+\dfrac{1}{x}$ ».`,
    r`**Étape 1 — Intégrer par parties.**
Sur $\mathbb{R}$, on pose $u(x)=x$, $u'(x)=1$, $v'(x)=\sin x$, $v(x)=-\cos x$. L'intégration par parties donne $F(x)=u(x)v(x)-(\text{une primitive de } u'v)$. Comme $u'v=-\cos x$, une primitive de $-\cos x$ est $-\sin x$, donc $F(x)=-x\cos x-(-\sin x)+k=-x\cos x+\sin x+k$.
**Étape 2 — Utiliser $F(0)=0$.**
$F_k(0)=-0\times\cos 0+\sin 0+k=k$. La condition $F(0)=0$ donne $k=0$. Ainsi $F(x)=-x\cos x+\sin x$.
**Étape 3 — Calculer $F(\pi)$ et arrondir.**
$F(\pi)=-\pi\times\cos\pi+\sin\pi=-\pi\times(-1)+0=\pi\approx3{,}141\,593$. L'arrondi à $10^{-3}$ près est $3{,}142$. On vérifie que $F'(x)=-\cos x+x\sin x+\cos x=x\sin x=f(x)$.

> **Conclusion.** On obtient $F(\pi)=\pi\approx\boxed{3.142}$.`,
    r`**Étape 1 — Primitiver chaque terme.**
Avec $u(x)=4x$ et $u'(x)=4$, une primitive de $\sin(4x)$ est $-\dfrac14\cos(4x)$ et une primitive de $2\cos(4x)$ est $\dfrac12\sin(4x)$. Les primitives de $f$ sur $\mathbb{R}$ sont $F_k(x)=-\dfrac14\cos(4x)+\dfrac12\sin(4x)+k$.
**Étape 2 — Utiliser $F(0)=0$.**
$F_k(0)=-\dfrac14\cos 0+\dfrac12\sin 0+k=-\dfrac14+k$. La condition donne $k=\dfrac14$. Ainsi $F(x)=-\dfrac14\cos(4x)+\dfrac12\sin(4x)+\dfrac14$.
**Étape 3 — Contrôler.**
$F'(x)=-\dfrac14\times4\times(-\sin(4x))+\dfrac12\times4\cos(4x)=\sin(4x)+2\cos(4x)=f(x)$ et $F(0)=-\dfrac14+0+\dfrac14=0$. Pour $x=\dfrac{\pi}{8}$, $4x=\dfrac{\pi}{2}$, donc $F\left(\dfrac{\pi}{8}\right)=0+\dfrac12+\dfrac14=\dfrac34$.

> **Conclusion.** On obtient $F(x)=\boxed{-\dfrac14\cos(4x)+\dfrac12\sin(4x)+\dfrac14}$, soit [code]-cos(4x)/4+sin(4x)/2+1/4[/code].`,
    r`**Étape 1 — Vérifier les propositions A et B.**
Pour A : $\left(-\dfrac12e^{-2x+1}\right)'=-\dfrac12\times(-2)e^{-2x+1}=e^{-2x+1}$ : A est vraie. Pour B : $\left(-\dfrac14\cos(4x)+\dfrac12\sin(4x)\right)'=\sin(4x)+2\cos(4x)$ : B est vraie.
**Étape 2 — Vérifier la proposition C.**
$\left(\dfrac{x^2}{2}\ln x-\dfrac{x^2}{4}\right)'=x\ln x+\dfrac{x}{2}-\dfrac{x}{2}=x\ln x$ : C est vraie. C'est la primitive de $x\ln x$ obtenue par intégration par parties.
**Étape 3 — Vérifier la proposition D.**
La fonction $x\mapsto e^{x^2}$ n'est pas de la forme $v'(u)\,u'$ avec $u(x)=x^2$, car le facteur $u'(x)=2x$ manque ; elle n'a pas de primitive exprimable avec les fonctions usuelles. D est fausse.

> **Conclusion.** La proposition A est vraie, la proposition B est vraie et la proposition C est vraie ; la proposition D est fausse.`,
    r`**Étape 1 — Primitiver la forme composée.**
Sur $]0\,;\,+\infty[$, on pose $u(x)=\ln x$, donc $u'(x)=\dfrac1x$. Ainsi $f(x)=\dfrac{\ln x}{x}=u'(x)u(x)$. Une primitive de $u'u$ est $\dfrac{u^2}{2}$, donc les primitives de $f$ sont $F_k(x)=\dfrac{(\ln x)^2}{2}+k$.
**Étape 2 — Utiliser $F(1)=1$.**
$F_k(1)=\dfrac{(\ln 1)^2}{2}+k=k$. La condition $F(1)=1$ donne $k=1$. Ainsi $F(x)=\dfrac{(\ln x)^2}{2}+1$, proposition D.
**Étape 3 — Contrôler et écarter les distracteurs.**
$F'(x)=\dfrac12\times2\ln x\times\dfrac1x=\dfrac{\ln x}{x}=f(x)$ et $F(1)=1$. La proposition A vérifie $F(1)=0$ ; B a pour dérivée $-\dfrac{2\ln x}{x}$ ; C a pour dérivée $\dfrac{(\ln x)^2}{x}+\dfrac1x$.

> **Conclusion.** La bonne réponse est la proposition D : « $F(x)=\dfrac{(\ln x)^2}{2}+1$ ».`,
    r`**Étape 1 — Intégrer par parties.**
Sur $\mathbb{R}$, on pose $u(x)=x$, $u'(x)=1$, $v'(x)=e^x$, $v(x)=e^x$. Alors $F_k(x)=xe^x-e^x+k=(x-1)e^x+k$.
**Étape 2 — Utiliser $F(0)=0$.**
$F_k(0)=(0-1)e^0+k=-1+k$. La condition $-1+k=0$ donne $k=1$. Ainsi $F(x)=(x-1)e^x+1$.
**Étape 3 — Calculer $F(2)$ et arrondir.**
$F(2)=(2-1)e^2+1=e^2+1\approx7{,}389\,056+1=8{,}389\,056$. L'arrondi à $10^{-3}$ près est $8{,}389$. On vérifie que $F'(x)=e^x+(x-1)e^x=xe^x=f(x)$ et $F(0)=-1+1=0$.

> **Conclusion.** On obtient $F(2)=e^2+1\approx\boxed{8.389}$.`,
    r`**Étape 1 — Primitiver $\sin x\cos x$.**
On pose $u(x)=\cos x$, donc $u'(x)=-\sin x$ et $\sin x\cos x=-u'(x)u(x)$. Une primitive est $-\dfrac{u^2}{2}=-\dfrac{\cos^2 x}{2}$, donc les primitives de $f$ sont $F_k(x)=-\dfrac{\cos^2 x}{2}+k$.
**Étape 2 — Utiliser $F(0)=0$.**
$F_k(0)=-\dfrac{1}{2}+k$. La condition donne $k=\dfrac12$. Ainsi $F(x)=\dfrac12-\dfrac{\cos^2 x}{2}=\dfrac{\sin^2 x}{2}$.
**Étape 3 — Calculer $F\left(\dfrac{\pi}{3}\right)$.**
$\sin\dfrac{\pi}{3}=\dfrac{\sqrt3}{2}$, donc $F\left(\dfrac{\pi}{3}\right)=\dfrac12\times\dfrac34=\dfrac38$. On vérifie que $F'(x)=\sin x\cos x=f(x)$ et $F(0)=0$.

> **Conclusion.** On obtient $F\left(\dfrac{\pi}{3}\right)=\boxed{\dfrac38}$, donc la réponse est « 3/8 ».`,
    r`**Étape 1 — Reconnaître que la forme du tableau ne suffit pas.**
La fonction $x\mapsto xe^x$ est un produit d'un polynôme et d'une exponentielle : elle n'est pas de la forme $v'(u)\,u'$. On cherche une primitive de la forme $(ax+b)e^x$.
**Étape 2 — Dériver les propositions.**
$\left((x-1)e^x\right)'=e^x+(x-1)e^x=xe^x$ : la proposition C convient. $\left((x+1)e^x\right)'=(x+2)e^x$ ; $\left(xe^x\right)'=(x+1)e^x$ ; $\left(\dfrac{x^2}{2}e^x\right)'=\left(x+\dfrac{x^2}{2}\right)e^x$.
**Étape 3 — Conclure.**
La primitive de $xe^x$ sur $\mathbb{R}$ est $(x-1)e^x+k$. La proposition C est la seule qui donne $xe^x$ en dérivant.

> **Conclusion.** La bonne réponse est la proposition C : « $x\mapsto (x-1)e^x$ ».`,
    r`**Étape 1 — Intégrer par parties.**
Sur $\mathbb{R}$, on pose $u(x)=x$, $u'(x)=1$, $v'(x)=\sin x$, $v(x)=-\cos x$. L'intégration par parties donne $F_k(x)=u(x)v(x)-(\text{une primitive de } u'v)$. Or $u'v=-\cos x$ a pour primitive $-\sin x$, donc $F_k(x)=-x\cos x-(-\sin x)+k=-x\cos x+\sin x+k$.
**Étape 2 — Utiliser $F(0)=0$.**
$F_k(0)=0+0+k=k$. La condition $F(0)=0$ donne $k=0$. Ainsi $F(x)=-x\cos x+\sin x$.
**Étape 3 — Contrôler.**
$F'(x)=-\cos x+x\sin x+\cos x=x\sin x=f(x)$. Pour $x=\dfrac{\pi}{2}$, $F\left(\dfrac{\pi}{2}\right)=0+1=1$ ; pour $x=\pi$, $F(\pi)=\pi$.

> **Conclusion.** On obtient $F(x)=\boxed{-x\cos x+\sin x}$, soit [code]-x*cos(x)+sin(x)[/code].`,
  ],
  "tle-primitives-methodes-s2": [
    r`**Étape 1 — Écrire toutes les primitives.**
Sur $\mathbb{R}$, une primitive de $2x+1$ est $x^2+x$, donc les primitives de $f$ sont $F_k(x)=x^2+x+k$, $k\in\mathbb{R}$.
**Étape 2 — Utiliser $F(0)=3$.**
$F_k(0)=0+0+k=k$. La condition $F(0)=3$ donne $k=3$. Ainsi $F(x)=x^2+x+3$, ce qui correspond à la proposition B.
**Étape 3 — Contrôler et écarter les distracteurs.**
$F'(x)=2x+1=f(x)$ et $F(0)=3$. La proposition A donne $F(0)=0$ ; C donne $F(0)=-3$ ; D a pour dérivée $4x+1\ne f(x)$.

> **Conclusion.** La bonne réponse est la proposition B : « $F(x)=x^2+x+3$ ».`,
    r`**Étape 1 — Écrire toutes les primitives.**
On pose $u(x)=2x$, donc $u'(x)=2$ et $e^{2x}=\dfrac12u'(x)e^{u(x)}$. Les primitives de $f$ sur $\mathbb{R}$ sont $F_k(x)=\dfrac12e^{2x}+k$.
**Étape 2 — Utiliser $F(0)=3$.**
$F_k(0)=\dfrac12e^0+k=\dfrac12+k$. La condition $\dfrac12+k=3$ donne $k=\dfrac52$. Ainsi $F(x)=\dfrac12e^{2x}+\dfrac52$.
**Étape 3 — Calculer $F(1)$ et arrondir.**
$F(1)=\dfrac12e^2+\dfrac52\approx3{,}694\,528+2{,}5=6{,}194\,528$. L'arrondi à $10^{-3}$ près est $6{,}195$. On vérifie que $F'(x)=e^{2x}=f(x)$ et que $F(0)=\dfrac12+\dfrac52=3$.

> **Conclusion.** On obtient $F(1)=\dfrac{e^2+5}{2}\approx\boxed{6.195}$.`,
    r`**Étape 1 — Écrire toutes les primitives.**
Une primitive de $\sin x$ sur $\mathbb{R}$ est $-\cos x$, donc les primitives de $f$ sont $F_k(x)=-\cos x+k$.
**Étape 2 — Utiliser $F(0)=0$.**
$F_k(0)=-\cos 0+k=-1+k$. La condition $F(0)=0$ donne $k=1$. Ainsi $F(x)=1-\cos x$.
**Étape 3 — Calculer $F(\pi)$.**
$F(\pi)=1-\cos\pi=1-(-1)=2$. On vérifie que $F'(x)=\sin x=f(x)$ et que $F(0)=1-1=0$.

> **Conclusion.** On obtient $F(\pi)=\boxed{2}$, donc la réponse est « 2 ».`,
    r`**Étape 1 — Écrire toutes les primitives.**
Sur $]0\,;\,+\infty[$, une primitive de $\dfrac{1}{x}$ est $\ln x$, donc les primitives de $f$ sont $F_k(x)=\ln x+k$.
**Étape 2 — Utiliser $F(e)=2$.**
$F_k(e)=\ln e+k=1+k$. La condition $1+k=2$ donne $k=1$. Ainsi $F(x)=\ln x+1$.
**Étape 3 — Contrôler.**
$F'(x)=\dfrac{1}{x}=f(x)$ et $F(e)=\ln e+1=2$. Pour $x=1$, $F(1)=\ln 1+1=1$, ce qui est cohérent avec $F(1)=F(e)-1$.

> **Conclusion.** On obtient $F(x)=\boxed{\ln x+1}$, soit [code]ln(x)+1[/code].`,
    r`**Étape 1 — Trouver toutes les primitives.**
On pose $u(x)=x^2+1$, donc $u'(x)=2x$ et $f(x)=x(x^2+1)^2=\dfrac12u'(x)u(x)^2$. Avec $v'(X)=X^2$, une primitive de $f$ est $\dfrac12\times\dfrac{(x^2+1)^3}{3}=\dfrac{(x^2+1)^3}{6}$. Les primitives sont $F_k(x)=\dfrac{(x^2+1)^3}{6}+k$.
**Étape 2 — Utiliser $F(1)=1$.**
$F_k(1)=\dfrac{2^3}{6}+k=\dfrac{8}{6}+k=\dfrac43+k$. La condition $\dfrac43+k=1$ donne $k=-\dfrac13$. Ainsi $F(x)=\dfrac{(x^2+1)^3}{6}-\dfrac13$, proposition A.
**Étape 3 — Contrôler et écarter les distracteurs.**
$F'(x)=\dfrac16\times3(x^2+1)^2\times2x=x(x^2+1)^2=f(x)$ et $F(1)=\dfrac43-\dfrac13=1$. B donne $F(1)=\dfrac43$ ; C donne $F(1)=\dfrac53$ ; D a pour dérivée $3x(x^2+1)^2=3f(x)$.

> **Conclusion.** La bonne réponse est la proposition A : « $F(x)=\dfrac{(x^2+1)^3}{6}-\dfrac13$ ».`,
    r`**Étape 1 — Écrire toutes les primitives.**
Sur $]0\,;\,+\infty[$, une primitive de $\dfrac{2}{x}$ est $2\ln x$, donc les primitives de $f$ sont $F_k(x)=2\ln x+k$.
**Étape 2 — Utiliser $F(1)=1$.**
$F_k(1)=2\ln 1+k=k$. La condition $F(1)=1$ donne $k=1$. Ainsi $F(x)=2\ln x+1$.
**Étape 3 — Calculer $F(e)$.**
$F(e)=2\ln e+1=2\times1+1=3$. On vérifie que $F'(x)=\dfrac{2}{x}=f(x)$ et que $F(1)=1$.

> **Conclusion.** On obtient $F(e)=\boxed{3}$.`,
    r`**Étape 1 — Vérifier les propositions A et B.**
Pour A : $F'(x)=2x+1$ et $F(0)=3$ : A est vraie. Pour B : $F'(x)=\dfrac1x$ et $F(e)=\ln e+1=2$ : B est vraie.
**Étape 2 — Vérifier la proposition C.**
La fonction $F(x)=\dfrac12e^{2x}+3$ est bien une primitive de $e^{2x}$, mais $F(0)=\dfrac12+3=\dfrac72\ne3$ : la condition initiale n'est pas vérifiée. C est fausse ; la constante correcte est $\dfrac52$.
**Étape 3 — Vérifier la proposition D.**
$F(x)=1-\cos x$ donne $F'(x)=\sin x$ et $F(0)=1-1=0$ : D est vraie.

> **Conclusion.** La proposition A est vraie, la proposition B est vraie et la proposition D est vraie ; la proposition C est fausse.`,
    r`**Étape 1 — Écrire toutes les primitives.**
On pose $u(x)=2x$, donc $u'(x)=2$ et $e^{2x}=\dfrac12u'(x)e^{u(x)}$. Les primitives de $f$ sur $\mathbb{R}$ sont $F_k(x)=\dfrac12e^{2x}+k$.
**Étape 2 — Utiliser $F(0)=3$.**
$F_k(0)=\dfrac12+k$. La condition $\dfrac12+k=3$ donne $k=\dfrac52$. Ainsi $F(x)=\dfrac12e^{2x}+\dfrac52$.
**Étape 3 — Contrôler.**
$F'(x)=\dfrac12\times2e^{2x}=e^{2x}=f(x)$ et $F(0)=\dfrac12+\dfrac52=3$. Pour $x=\dfrac12$, $F\left(\dfrac12\right)=\dfrac{e}{2}+\dfrac52$.

> **Conclusion.** On obtient $F(x)=\boxed{\dfrac12e^{2x}+\dfrac52}$, soit [code]exp(2x)/2+5/2[/code].`,
    r`**Étape 1 — Trouver toutes les primitives.**
On pose $u(x)=3x$, donc $u'(x)=3$ et $\cos(3x)=\dfrac13u'(x)\cos(u(x))$. Une primitive de $u'\cos u$ est $\sin u$, donc les primitives de $f$ sont $F_k(x)=\dfrac13\sin(3x)+k$.
**Étape 2 — Utiliser $F\left(\dfrac{\pi}{6}\right)=1$.**
Pour $x=\dfrac{\pi}{6}$, $3x=\dfrac{\pi}{2}$ et $\sin\dfrac{\pi}{2}=1$. Donc $F_k\left(\dfrac{\pi}{6}\right)=\dfrac13+k$. La condition $\dfrac13+k=1$ donne $k=\dfrac23$. Ainsi $F(x)=\dfrac13\sin(3x)+\dfrac23$, proposition A.
**Étape 3 — Contrôler et écarter les distracteurs.**
$F'(x)=\dfrac13\times3\cos(3x)=\cos(3x)=f(x)$ et $F\left(\dfrac{\pi}{6}\right)=\dfrac13+\dfrac23=1$. B donne $F\left(\dfrac{\pi}{6}\right)=-\dfrac13$ ; C a pour dérivée $3\cos(3x)$ ; D a pour dérivée $\sin(3x)$.

> **Conclusion.** La bonne réponse est la proposition A : « $F(x)=\dfrac13\sin(3x)+\dfrac23$ ».`,
    r`**Étape 1 — Trouver toutes les primitives.**
On pose $u(x)=2x+1$, donc $u'(x)=2$ et $(2x+1)^3=\dfrac12u'(x)u(x)^3$. Une primitive est $\dfrac12\times\dfrac{(2x+1)^4}{4}=\dfrac{(2x+1)^4}{8}$. Les primitives de $f$ sont $F_k(x)=\dfrac{(2x+1)^4}{8}+k$.
**Étape 2 — Utiliser $F(0)=1$.**
$F_k(0)=\dfrac{1^4}{8}+k=\dfrac18+k$. La condition $\dfrac18+k=1$ donne $k=\dfrac78$. Ainsi $F(x)=\dfrac{(2x+1)^4}{8}+\dfrac78$.
**Étape 3 — Calculer $F(1)$ et contrôler.**
$F(1)=\dfrac{3^4}{8}+\dfrac78=\dfrac{81+7}{8}=\dfrac{88}{8}=11$. On vérifie que $F'(x)=\dfrac18\times4(2x+1)^3\times2=(2x+1)^3=f(x)$ et que $F(0)=\dfrac18+\dfrac78=1$.

> **Conclusion.** On obtient $F(1)=\boxed{11}$.`,
    r`**Étape 1 — Vérifier les propositions A et B.**
Pour A : $\left(\dfrac13\sin(3x)+\dfrac23\right)'=\cos(3x)$ et la valeur en $\dfrac{\pi}{6}$ vaut $\dfrac13+\dfrac23=1$ : A est vraie. Pour B, on a vu que la primitive de $x(x^2+1)^2$ vérifiant $F(1)=1$ est $\dfrac{(x^2+1)^3}{6}-\dfrac13$ : B est vraie.
**Étape 2 — Vérifier la proposition C.**
La fonction $\dfrac{(2x+1)^4}{8}+1$ est une primitive de $f$, mais sa valeur en $0$ est $\dfrac98\ne1$ : C est fausse. La constante correcte est $\dfrac78$.
**Étape 3 — Vérifier la proposition D.**
$\left(2\ln x+1\right)'=\dfrac2x$ sur $]0\,;\,+\infty[$ et $2\ln 1+1=1$ : D est vraie.

> **Conclusion.** La proposition A est vraie, la proposition B est vraie et la proposition D est vraie ; la proposition C est fausse.`,
    r`**Étape 1 — Écrire toutes les primitives.**
Sur $]0\,;\,+\infty[$, une primitive de $\dfrac{1}{x}$ est $\ln x$, donc les primitives de $f$ sont $F_k(x)=\ln x+k$.
**Étape 2 — Utiliser $F(1)=0$.**
$F_k(1)=\ln 1+k=k$. La condition $F(1)=0$ donne $k=0$. Ainsi $F(x)=\ln x$, proposition B.
**Étape 3 — Contrôler et écarter les distracteurs.**
$F'(x)=\dfrac{1}{x}=f(x)$ et $F(1)=0$. La proposition A vérifie $F(1)=1\ne0$ ; les propositions C et D ont pour dérivée $\dfrac{2}{x^3}$ et non $\dfrac1x$ : ce sont des dérivées de puissances, pas des primitives de $\dfrac1x$.

> **Conclusion.** La bonne réponse est la proposition B : « $F(x)=\ln x$ ».`,
    r`**Étape 1 — Identifier $u$ et $u'$.**
On pose $u(x)=x^2$, donc $u'(x)=2x$, soit $x=\dfrac{u'(x)}{2}$. Ainsi $f(x)=xe^{x^2}=\dfrac12u'(x)e^{u(x)}$. Les primitives de $f$ sur $\mathbb{R}$ sont $F_k(x)=\dfrac12e^{x^2}+k$.
**Étape 2 — Utiliser $F(0)=0$.**
$F_k(0)=\dfrac12e^0+k=\dfrac12+k$. La condition $\dfrac12+k=0$ donne $k=-\dfrac12$. Ainsi $F(x)=\dfrac{e^{x^2}-1}{2}$.
**Étape 3 — Calculer $F\left(\sqrt{\ln 5}\right)$.**
Pour $x=\sqrt{\ln 5}$, $x^2=\ln 5$ et $e^{x^2}=e^{\ln 5}=5$, donc $F(x)=\dfrac{5-1}{2}=2$. On vérifie que $F'(x)=xe^{x^2}=f(x)$ et que $F(0)=0$.

> **Conclusion.** On obtient $F\left(\sqrt{\ln 5}\right)=\boxed{2}$.`,
    r`**Étape 1 — Écrire toutes les primitives.**
Sur $]0\,;\,+\infty[$, une primitive de $\dfrac{2}{x}$ est $2\ln x$, donc les primitives de $f$ sont $F_k(x)=2\ln x+k$.
**Étape 2 — Utiliser $F\left(\sqrt{e}\right)=3$.**
On a $\ln\sqrt{e}=\dfrac12\ln e=\dfrac12$, donc $F_k\left(\sqrt{e}\right)=2\times\dfrac12+k=1+k$. La condition $1+k=3$ donne $k=2$. Ainsi $F(x)=2\ln x+2$.
**Étape 3 — Contrôler.**
$F'(x)=\dfrac{2}{x}=f(x)$ et $F\left(\sqrt{e}\right)=2\times\dfrac12+2=3$. Pour $x=e$, $F(e)=2+2=4$.

> **Conclusion.** On obtient $F(x)=\boxed{2\ln x+2}$, soit [code]2ln(x)+2[/code].`,
    r`**Étape 1 — Vérifier les propositions A et B.**
Pour A : $\left(\dfrac12e^{2x}+\dfrac52\right)'=e^{2x}$ et $F(0)=\dfrac12+\dfrac52=3$ : A est vraie. Pour B : $\left(\dfrac12e^{x^2}-\dfrac12\right)'=xe^{x^2}$ et $F(0)=\dfrac12-\dfrac12=0$ : B est vraie.
**Étape 2 — Vérifier la proposition C.**
$\left(\ln x\right)'=\dfrac1x$ sur $]0\,;\,+\infty[$ et $\ln 1=0$ : C est vraie.
**Étape 3 — Vérifier la proposition D.**
$\left(\cos x-1\right)'=-\sin x$, qui est l'opposé de $\sin x$ : la fonction proposée n'est même pas une primitive de $\sin x$. D est fausse ; la primitive correcte qui s'annule en $0$ est $1-\cos x$.

> **Conclusion.** La proposition A est vraie, la proposition B est vraie et la proposition C est vraie ; la proposition D est fausse.`,
    r`**Étape 1 — Trouver toutes les primitives.**
On pose $u(x)=2x+1$, donc $u'(x)=2$ et $(2x+1)^3=\dfrac12u'(x)u(x)^3$. Les primitives de $f$ sur $\mathbb{R}$ sont $F_k(x)=\dfrac{(2x+1)^4}{8}+k$.
**Étape 2 — Utiliser $F(0)=1$.**
$F_k(0)=\dfrac18+k$. La condition $\dfrac18+k=1$ donne $k=\dfrac78$. Ainsi $F(x)=\dfrac{(2x+1)^4}{8}+\dfrac78$, proposition D.
**Étape 3 — Contrôler et écarter les distracteurs.**
$F'(x)=\dfrac18\times4(2x+1)^3\times2=(2x+1)^3=f(x)$ et $F(0)=\dfrac18+\dfrac78=1$. La proposition A vérifie $F(0)=\dfrac98$ ; B vérifie $F(0)=\dfrac14$ ; C a pour dérivée $2(2x+1)^3\ne f(x)$.

> **Conclusion.** La bonne réponse est la proposition D : « $F(x)=\dfrac{(2x+1)^4}{8}+\dfrac{7}{8}$ ».`,
    r`**Étape 1 — Trouver toutes les primitives.**
Sur $]0\,;\,+\infty[$, on pose $u(x)=\ln x$, donc $u'(x)=\dfrac1x$ et $f(x)=\dfrac{\ln x}{x}=u'(x)u(x)$. Une primitive est $\dfrac{(\ln x)^2}{2}$, donc les primitives de $f$ sont $F_k(x)=\dfrac{(\ln x)^2}{2}+k$.
**Étape 2 — Utiliser $F(e)=2$.**
$F_k(e)=\dfrac{(\ln e)^2}{2}+k=\dfrac12+k$. La condition $\dfrac12+k=2$ donne $k=\dfrac32$. Ainsi $F(x)=\dfrac{(\ln x)^2}{2}+\dfrac32$.
**Étape 3 — Calculer $F(e^2)$.**
$\ln(e^2)=2$, donc $F(e^2)=\dfrac{2^2}{2}+\dfrac32=2+\dfrac32=\dfrac72=3{,}5$. On vérifie que $F'(x)=\dfrac{\ln x}{x}=f(x)$ et que $F(e)=2$.

> **Conclusion.** On obtient $F(e^2)=\dfrac72=\boxed{3.5}$.`,
    r`**Étape 1 — Écrire toutes les primitives.**
On pose $u(x)=2x$, donc $u'(x)=2$ et $\cos(2x)=\dfrac12u'(x)\cos(u(x))$. Les primitives de $f$ sur $\mathbb{R}$ sont $F_k(x)=\dfrac12\sin(2x)+k$.
**Étape 2 — Utiliser $F\left(\dfrac{\pi}{4}\right)=0$.**
Pour $x=\dfrac{\pi}{4}$, $2x=\dfrac{\pi}{2}$ et $\sin\dfrac{\pi}{2}=1$, donc $F_k\left(\dfrac{\pi}{4}\right)=\dfrac12+k$. La condition $\dfrac12+k=0$ donne $k=-\dfrac12$. Ainsi $F(x)=\dfrac12\sin(2x)-\dfrac12$.
**Étape 3 — Calculer $F(0)$.**
$F(0)=\dfrac12\sin 0-\dfrac12=-\dfrac12$. On vérifie que $F'(x)=\dfrac12\times2\cos(2x)=\cos(2x)=f(x)$ et que $F\left(\dfrac{\pi}{4}\right)=\dfrac12-\dfrac12=0$.

> **Conclusion.** On obtient $F(0)=\boxed{-\dfrac12}$, donc la réponse est « -1/2 ».`,
    r`**Étape 1 — Trouver toutes les primitives.**
Sur $\mathbb{R}$, on a vu que les primitives de $f(x)=xe^x$ sont $F_k(x)=(x-1)e^x+k$ (intégration par parties).
**Étape 2 — Utiliser $F(0)=2$.**
$F_k(0)=(0-1)e^0+k=-1+k$. La condition $-1+k=2$ donne $k=3$. Ainsi $F(x)=(x-1)e^x+3$, proposition C.
**Étape 3 — Contrôler et écarter les distracteurs.**
$F'(x)=e^x+(x-1)e^x=xe^x=f(x)$ et $F(0)=-1+3=2$. La proposition A vérifie $F(0)=-1$ ; B a pour dérivée $(x+2)e^x\ne f(x)$ ; D vérifie $F(0)=-2$.

> **Conclusion.** La bonne réponse est la proposition C : « $F(x)=(x-1)e^x+3$ ».`,
    r`**Étape 1 — Trouver toutes les primitives.**
Sur $]0\,;\,+\infty[$, on pose $u(x)=\ln x$, donc $u'(x)=\dfrac1x$ et $f(x)=\dfrac{(\ln x)^2}{x}=u'(x)u(x)^2$. Une primitive est $\dfrac{(\ln x)^3}{3}$, donc les primitives de $f$ sont $F_k(x)=\dfrac{(\ln x)^3}{3}+k$.
**Étape 2 — Utiliser $F(e)=0$.**
$F_k(e)=\dfrac{(\ln e)^3}{3}+k=\dfrac13+k$. La condition $\dfrac13+k=0$ donne $k=-\dfrac13$. Ainsi $F(x)=\dfrac{(\ln x)^3}{3}-\dfrac13$.
**Étape 3 — Contrôler.**
$F'(x)=\dfrac13\times3(\ln x)^2\times\dfrac1x=\dfrac{(\ln x)^2}{x}=f(x)$ et $F(e)=\dfrac13-\dfrac13=0$. Pour $x=e^2$, $F(e^2)=\dfrac83-\dfrac13=\dfrac73$.

> **Conclusion.** On obtient $F(x)=\boxed{\dfrac{(\ln x)^3}{3}-\dfrac13}$, soit [code](ln(x))^3/3-1/3[/code].`,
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
