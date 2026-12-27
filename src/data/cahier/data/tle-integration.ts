import type { CahierExerciseInput } from "../types";

/** Cahier d'entraînement — tle-integration (Calcul intégral). Fichier généré : ne pas modifier à la main. */
const r = String.raw;

export const bank: Record<string, CahierExerciseInput[]> = {
  "tle-integration-p0-s0": [
    { title: r`Lien primitive et intégrale`, prompt: r`Si $F$ est une primitive de $f$ sur un intervalle contenant $a$ et $b$, que vaut $\int_a^b f(x)\,dx$ ?`, type: "qcm", options: [r`$F(a)-F(b)$`, r`$F(b)-F(a)$`, r`$F(b)+F(a)$`, r`$F(a)+F(b)$`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Intégrale de deux x`, prompt: r`Quelle est la valeur de $\int_0^1 2x\,dx$ ?`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 1 },
    { title: r`Signe de l'intégrale d'une fonction positive`, prompt: r`Si $f$ est continue et positive sur $[a\,;\,b]$ avec $a<b$, a-t-on $\int_a^b f(x)\,dx\geq0$ ? Répondre oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 1 },
    { title: r`Propriétés élémentaires de l'intégrale`, prompt: r`Lesquelles des égalités suivantes sont vraies pour des fonctions continues sur les intervalles considérés ?`, type: "multi", options: [r`$\int_a^a f(x)\,dx=0$`, r`$\int_b^a f(x)\,dx=-\int_a^b f(x)\,dx$`, r`$\int_a^b (f+g)(x)\,dx=\int_a^b f(x)\,dx+\int_a^b g(x)\,dx$`, r`$\int_a^b f(x)g(x)\,dx=\left(\int_a^b f(x)\,dx\right)\left(\int_a^b g(x)\,dx\right)$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 1 },
    { title: r`Distance et vitesse`, prompt: r`Si $v(t)\geq0$ est la vitesse d'un mobile, quelle expression donne la distance parcourue entre les instants $a$ et $b$ ?`, type: "qcm", options: [r`$v(b)-v(a)$`, r`$v(b)+v(a)$`, r`$\int_a^b v(t)\,dt$`, r`$\int_b^a v(t)\,dt$`], answer: { type: "qcm", correct: [2] }, difficulty: 1 },
    { title: r`Interprétation géométrique pour une fonction positive`, prompt: r`Si $f\geq0$ est continue sur $[a\,;\,b]$ avec $a<b$, que représente $\int_a^b f(x)\,dx$ ?`, type: "qcm", options: [r`La pente de la tangente à la courbe`, r`La variation de la fonction $f$ entre $a$ et $b$`, r`L'aire algébrique négative située sous la courbe`, r`L'aire sous la courbe entre les abscisses $a$ et $b$`], answer: { type: "qcm", correct: [3] }, difficulty: 2 },
    { title: r`Intégrale d'une fonction affine`, prompt: r`Quelle est la valeur de $\int_0^2 (x+1)\,dx$ ?`, type: "numeric", answer: { type: "numeric", value: 4 }, difficulty: 2 },
    { title: r`Signe de l'intégrale d'une fonction négative`, prompt: r`Si $f$ est continue et négative sur $[a\,;\,b]$ avec $a<b$, alors $\int_a^b f(x)\,dx\leq0$. Répondre oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 2 },
    { title: r`Primitives et intégrales`, prompt: r`Lesquelles des affirmations suivantes sont vraies ?`, type: "multi", options: [r`Si $F'=f$ sur $I$, alors $\int_a^b f(x)\,dx=F(b)-F(a)$ pour $a,b\in I$.`, r`Ajouter une constante à une primitive de $f$ ne change pas la valeur de $\int_a^b f(x)\,dx$.`, r`Pour $a<b$, on a $\int_a^b f(x)\,dx=-\int_b^a f(x)\,dx$.`, r`Si $F$ est une primitive de $f$ sur $I$, alors $F$ est l'unique primitive de $f$ sur $I$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 2 },
    { title: r`Intégrale de deux x entre un et trois`, prompt: r`Quelle est la valeur de $\int_1^3 2x\,dx$ ?`, type: "numeric", answer: { type: "numeric", value: 8 }, difficulty: 2 },
    { title: r`Intégration par parties simple`, prompt: r`Que vaut $\int_0^1 x e^x\,dx$ ?`, type: "qcm", options: [r`$1$`, r`$e$`, r`$e-1$`, r`$0$`], answer: { type: "qcm", correct: [0] }, difficulty: 3 },
    { title: r`Intégrale du logarithme`, prompt: r`Quelle est la valeur de $\int_1^e \ln x\,dx$ ?`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 3 },
    { title: r`Indépendance du choix de la primitive`, prompt: r`Pour $f$ continue sur $[a\,;\,b]$, la valeur de $\int_a^b f(x)\,dx$ dépend-elle du choix de la primitive $F$ utilisée dans $F(b)-F(a)$ ? Répondre oui ou non.`, type: "short", answer: { type: "short", accepted: ["non"] }, difficulty: 3 },
    { title: r`Linéarité et primitives`, prompt: r`Lesquelles des affirmations suivantes sont vraies ?`, type: "multi", options: [r`Si $F$ et $G$ sont des primitives de $f$ sur $I$, alors $G-F$ est constante sur $I$.`, r`$\int_a^b (f+g)(x)\,dx=\int_a^b f(x)\,dx+\int_a^b g(x)\,dx$`, r`$\int_a^b f(x)\,dx=-\int_b^a f(x)\,dx$`, r`$\int_a^b f(x)g(x)\,dx=\left(\int_a^b f(x)\,dx\right)\left(\int_a^b g(x)\,dx\right)$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 3 },
    { title: r`Conservation de l'ordre`, prompt: r`Si $f(x)\leq g(x)$ sur $[a\,;\,b]$ avec $a<b$, alors $\int_a^b f(x)\,dx\leq\int_a^b g(x)\,dx$. Répondre oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 3 },
    { title: r`Intégration par parties avec le sinus`, prompt: r`Que vaut $\int_0^\pi x\sin x\,dx$ ?`, type: "qcm", options: [r`$0$`, r`$\pi$`, r`$-\pi$`, r`$2\pi$`], answer: { type: "qcm", correct: [1] }, difficulty: 4 },
    { title: r`Distance parcourue par un mobile`, prompt: r`Un mobile a pour vitesse $v(t)=3t^2+2t$ pour $t\in[0\,;\,2]$. Quelle distance parcourt-il entre les instants $0$ et $2$ ?`, type: "numeric", answer: { type: "numeric", value: 12 }, difficulty: 4 },
    { title: r`Origine de la formule d'intégration par parties`, prompt: r`L'intégration par parties repose sur la formule de dérivation $(uv)'=u'v+uv'$. Répondre oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 4 },
    { title: r`Formule d'intégration par parties`, prompt: r`Lesquelles des affirmations suivantes sont vraies ?`, type: "multi", options: [r`$\int_a^b u'(x)v(x)\,dx=[u(x)v(x)]_a^b-\int_a^b u(x)v'(x)\,dx$`, r`Dans une intégration par parties, on choisit $u'$ dont on connaît une primitive.`, r`L'intégration par parties permet de calculer $\int_1^e \ln x\,dx$.`, r`$\int_a^b u(x)v'(x)\,dx=[u(x)v(x)]_a^b+\int_a^b u'(x)v(x)\,dx$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 4 },
    { title: r`Synthèse dérivée, primitive et accumulation`, prompt: r`Lesquelles des affirmations suivantes sont vraies ?`, type: "multi", options: [r`Si $v(t)\geq0$ est la vitesse d'un mobile, la distance parcourue entre $a$ et $b$ vaut $\int_a^b v(t)\,dt$.`, r`Si $f\geq0$ sur $[a\,;\,b]$, l'aire sous la courbe est $\int_a^b f(x)\,dx$ en unités d'aire.`, r`Si $F$ est une primitive de $f$ sur $I$ et $a,b\in I$, alors $\int_a^b f(x)\,dx=F(b)-F(a)$.`, r`L'intégrale $\int_a^b f(x)\,dx$ est toujours positive.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 4 },
  ],
  "tle-integration-p1-s0": [
    { title: r`Définition d'une primitive`, prompt: r`Soit $f$ une fonction définie sur un intervalle $I$. Qu'est-ce qu'une primitive de $f$ sur $I$ ?`, type: "qcm", options: [r`Une fonction $F$ dérivable sur $I$ telle que $F'(x)=f(x)$ pour tout $x\in I$.`, r`Une fonction $F$ dérivable sur $I$ dont la dérivée est la fonction $x\mapsto f'(x)$.`, r`Une fonction $F$ définie sur $I$ telle que $F(x)=f(x)+C$ pour une constante réelle $C$.`, r`L'unique fonction dont la courbe passe par l'origine du repère.`], answer: { type: "qcm", correct: [0] }, difficulty: 1 },
    { title: r`Dérivée d'une primitive en un point`, prompt: r`Si $F(x)=x^2$ est une primitive de $f$ sur $\mathbb{R}$, quelle est la valeur de $f(3)$ ?`, type: "numeric", answer: { type: "numeric", value: 6 }, difficulty: 1 },
    { title: r`Vérifier une primitive`, prompt: r`La fonction $F(x)=x^3$ est-elle une primitive de $f(x)=3x^2$ sur $\mathbb{R}$ ? Répondre oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 1 },
    { title: r`Primitives d'une fonction affine`, prompt: r`Lesquelles des fonctions suivantes sont des primitives de $f(x)=2x$ sur $\mathbb{R}$ ?`, type: "multi", options: [r`$x^2$`, r`$x^2+5$`, r`$x^2-3$`, r`$2$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 1 },
    { title: r`Forme générale des primitives`, prompt: r`Si $F$ est une primitive de $f$ sur un intervalle $I$, quelle est la forme générale des primitives de $f$ sur $I$ ?`, type: "qcm", options: [r`$F(Cx)$`, r`$F(x)\times C$`, r`$F'(x)+C$`, r`$F(x)+C$ pour $C\in\mathbb{R}$`], answer: { type: "qcm", correct: [3] }, difficulty: 1 },
    { title: r`Reconnaître une autre primitive`, prompt: r`Soit $F(x)=x^2+3$. Quelle fonction $G$ est une primitive de la même fonction que $F$ sur $\mathbb{R}$ ?`, type: "qcm", options: [r`$G(x)=x^2+x$`, r`$G(x)=2x$`, r`$G(x)=x^2-7$`, r`$G(x)=x^2+3x$`], answer: { type: "qcm", correct: [2] }, difficulty: 2 },
    { title: r`Primitive vérifiant une condition initiale`, prompt: r`On considère $f(x)=3x^2-2x+1$. Quelle est la valeur en $x=1$ de la primitive $F$ de $f$ sur $\mathbb{R}$ telle que $F(0)=4$ ?`, type: "numeric", answer: { type: "numeric", value: 5 }, difficulty: 2 },
    { title: r`Écart entre deux primitives`, prompt: r`Deux primitives d'une même fonction sur un intervalle $I$ diffèrent-elles toujours par une constante ? Répondre oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 2 },
    { title: r`Propriétés des primitives sur un intervalle`, prompt: r`Lesquelles des affirmations suivantes, portant sur les primitives d'une fonction $f$ sur un intervalle $I$, sont vraies ?`, type: "multi", options: [r`Si $F$ est une primitive de $f$ sur $I$, alors $F+C$ est une primitive de $f$ sur $I$ pour tout $C\in\mathbb{R}$.`, r`Deux primitives d'une même fonction sur un intervalle $I$ ont la même dérivée sur $I$.`, r`Si $F$ et $G$ sont deux primitives de $f$ sur $I$, alors $F-G$ est constante sur $I$.`, r`Toute fonction définie sur $I$ admet une primitive sur $I$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 2 },
    { title: r`Primitive d'une fonction affine avec condition`, prompt: r`Quelle est la valeur en $x=3$ de la primitive $F$ de $f(x)=2x+4$ sur $\mathbb{R}$ telle que $F(1)=0$ ?`, type: "numeric", answer: { type: "numeric", value: 16 }, difficulty: 2 },
    { title: r`Pourquoi deux primitives diffèrent d'une constante`, prompt: r`Soit $F$ et $G$ deux primitives de $f$ sur un intervalle $I$. Pourquoi existe-t-il $C\in\mathbb{R}$ tel que $G=F+C$ sur $I$ ?`, type: "qcm", options: [r`Parce que $G-F$ est continue sur $I$.`, r`Parce que $(G-F)'=0$ sur $I$ et que $G-F$ est dérivable sur $I$.`, r`Parce que $F$ et $G$ sont positives sur $I$.`, r`Parce que $G-F$ est croissante sur $I$.`], answer: { type: "qcm", correct: [1] }, difficulty: 3 },
    { title: r`Valeur d'une primitive avec condition initiale`, prompt: r`Quelle est la valeur en $x=3$ de la primitive $F$ de $f(x)=2x+1$ sur $\mathbb{R}$ telle que $F(1)=5$ ?`, type: "numeric", answer: { type: "numeric", value: 15 }, difficulty: 3 },
    { title: r`Valeur absolue et primitive sur R`, prompt: r`La fonction $F(x)=|x|$ est-elle une primitive de $f(x)=1$ sur $\mathbb{R}$ ? Répondre oui ou non.`, type: "short", answer: { type: "short", accepted: ["non"] }, difficulty: 3 },
    { title: r`Primitive d'une fonction affine précise`, prompt: r`Quelle est la valeur en $x=0$ de la primitive $F$ de $f(x)=6x-4$ sur $\mathbb{R}$ telle que $F(2)=1$ ?`, type: "numeric", answer: { type: "numeric", value: -3 }, difficulty: 3 },
    { title: r`Caractérisation des primitives`, prompt: r`Lesquelles des affirmations suivantes, portant sur les primitives d'une fonction $f$ sur un intervalle $I$, sont vraies ?`, type: "multi", options: [r`Si $F$ est une primitive de $f$ sur $I$ et si $C\in\mathbb{R}$, alors $F+C$ est une primitive de $f$ sur $I$.`, r`Si $F$ et $G$ sont deux primitives de $f$ sur un intervalle $I$, alors il existe $C\in\mathbb{R}$ tel que $G=F+C$ sur $I$.`, r`Il existe une unique primitive de $f$ sur $I$ qui prend la valeur $0$ en un point $a$ fixé de $I$.`, r`Une fonction de dérivée nulle sur un intervalle peut prendre deux valeurs différentes sur cet intervalle.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 3 },
    { title: r`Primitive sur un domaine en deux morceaux`, prompt: r`Sur $\mathbb{R}^*$, on définit $G$ par $G(x)=1$ si $x>0$ et $G(x)=2$ si $x<0$. Que peut-on dire de $G$ ?`, type: "qcm", options: [r`$G$ n'est pas dérivable sur $\mathbb{R}^*$.`, r`$G$ n'est pas une primitive de la fonction nulle sur $\mathbb{R}^*$ car $G$ n'est pas constante.`, r`$G$ est une primitive de la fonction nulle sur $\mathbb{R}^*$ et pourtant $G$ n'est pas constante sur $\mathbb{R}^*$.`, r`$G$ est l'unique primitive de la fonction nulle sur $\mathbb{R}^*$.`], answer: { type: "qcm", correct: [2] }, difficulty: 4 },
    { title: r`Primitive de la dérivée d'une fonction`, prompt: r`Soit $f$ une fonction dérivable sur $\mathbb{R}$ et $F$ une primitive de $f'$ sur $\mathbb{R}$. La fonction $F-f$ est-elle constante sur $\mathbb{R}$ ? Répondre oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 4 },
    { title: r`Primitives, intervalle et théorème de Rolle`, prompt: r`Soit $f$ une fonction définie sur un intervalle $I$ et $F$ une primitive de $f$ sur $I$. Lesquelles des affirmations suivantes sont vraies ?`, type: "multi", options: [r`Si $F$ est une primitive de $f$ sur $I$, alors toute primitive de $f$ sur $I$ est de la forme $F+C$ avec $C\in\mathbb{R}$.`, r`Si $F$ et $G$ sont deux primitives de $f$ sur $\mathbb{R}^*$, alors $G-F$ est nécessairement constante sur $\mathbb{R}^*$.`, r`Si $F(a)=F(b)$ pour deux points distincts $a,b\in I$, alors $f$ s'annule au moins une fois entre $a$ et $b$.`, r`La fonction $F$ est dérivable sur $I$.`], answer: { type: "multi", correct: [0, 2, 3] }, difficulty: 4 },
    { title: r`Extremum local d'une primitive`, prompt: r`Soit $F$ une primitive de $f$ sur $\mathbb{R}$. Si $F$ admet un extremum local en $a$, alors $f(a)=0$. Répondre oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 4 },
    { title: r`Primitives concrètes d'une fonction affine`, prompt: r`Lesquelles des affirmations suivantes, portant sur la fonction $f(x)=2x+1$ sur $\mathbb{R}$, sont vraies ?`, type: "multi", options: [r`La fonction $F(x)=x^2+x+1$ est une primitive de $f$ sur $\mathbb{R}$.`, r`La fonction $F(x)=x^2+x+5$ est une primitive de $f$ sur $\mathbb{R}$.`, r`La fonction $F(x)=x^2+x$ est l'unique primitive de $f$ sur $\mathbb{R}$ qui s'annule en $0$.`, r`La fonction $F(x)=x^2-x+1$ est une primitive de $f$ sur $\mathbb{R}$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 4 },
  ],
  "tle-integration-p1-s1": [
    { title: r`Théorème d'existence des primitives`, prompt: r`Soit $f$ une fonction continue sur un intervalle $I$. Que garantit le théorème d'existence des primitives ?`, type: "qcm", options: [r`Une unique primitive sur $I$.`, r`Au moins une primitive sur $I$.`, r`Aucune primitive sur $I$ en général.`, r`Une primitive seulement si elle est dérivable sur $I$.`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Primitive d'un monôme`, prompt: r`La fonction $f(x)=3x^2$ est continue sur $\mathbb{R}$. Quelle est la valeur en $x=2$ de l'unique primitive $F$ de $f$ sur $\mathbb{R}$ telle que $F(0)=0$ ?`, type: "numeric", answer: { type: "numeric", value: 8 }, difficulty: 1 },
    { title: r`Continuité de la valeur absolue`, prompt: r`La fonction $f(x)=|x|$ est-elle continue sur $\mathbb{R}$ ? Répondre oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 1 },
    { title: r`Continuité sur un intervalle`, prompt: r`Lesquelles des fonctions suivantes sont continues sur l'intervalle indiqué ?`, type: "multi", options: [r`$x\mapsto x^2+3x-1$ sur $\mathbb{R}$`, r`$x\mapsto \dfrac{1}{x-1}$ sur $]1\,;\,+\infty[$`, r`$x\mapsto \sqrt{x}$ sur $[0\,;\,+\infty[$`, r`$x\mapsto \dfrac{1}{x}$ sur $\mathbb{R}$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 1 },
    { title: r`Justifier l'existence d'une primitive`, prompt: r`Pourquoi la fonction $f(x)=e^x$ admet-elle une primitive sur $\mathbb{R}$ ?`, type: "qcm", options: [r`Parce que $f$ est continue sur l'intervalle $\mathbb{R}$.`, r`Parce que $f$ est paire.`, r`Parce que $f$ est croissante sur $\mathbb{R}$.`, r`Parce que $f$ s'annule en $0$.`], answer: { type: "qcm", correct: [0] }, difficulty: 1 },
    { title: r`Fonction en escalier et primitive`, prompt: r`La fonction $f$ définie sur $\mathbb{R}$ par $f(x)=0$ si $x<0$ et $f(x)=1$ si $x\geq0$ admet-elle une primitive sur $\mathbb{R}$ ?`, type: "qcm", options: [r`Oui, elle est constante sur chaque demi-droite.`, r`Oui, car elle est définie sur $\mathbb{R}$.`, r`Non, une primitive serait de dérivée nulle à gauche et égale à $1$ à droite, ce qui est incompatible avec la dérivabilité en $0$.`, r`Oui, car toute fonction bornée admet une primitive.`], answer: { type: "qcm", correct: [2] }, difficulty: 2 },
    { title: r`Primitive d'une fonction affine`, prompt: r`La fonction $f(x)=2x$ est continue sur $\mathbb{R}$. Quelle est la valeur en $x=3$ de la primitive $F$ de $f$ sur $\mathbb{R}$ telle que $F(1)=2$ ?`, type: "numeric", answer: { type: "numeric", value: 10 }, difficulty: 2 },
    { title: r`Continuité de l'inverse`, prompt: r`La fonction $f(x)=\dfrac{1}{x}$ est-elle continue sur $]0\,;\,+\infty[$ ? Répondre oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 2 },
    { title: r`Existence et contre-exemple`, prompt: r`Lesquelles des affirmations suivantes, portant sur l'existence de primitives sur un intervalle $I$, sont vraies ?`, type: "multi", options: [r`Toute fonction continue sur un intervalle $I$ admet une primitive sur $I$.`, r`Une fonction qui n'est pas continue sur un intervalle $I$ n'admet aucune primitive sur $I$.`, r`La fonction $x\mapsto \sqrt{x}$ admet une primitive sur $[0\,;\,+\infty[$ car elle y est continue.`, r`La fonction définie par $f(x)=0$ si $x<0$ et $f(x)=1$ si $x\geq0$ admet une primitive sur $\mathbb{R}$.`], answer: { type: "multi", correct: [0, 2] }, difficulty: 2 },
    { title: r`Primitive du cosinus`, prompt: r`La fonction $f(x)=\cos x$ est continue sur $\mathbb{R}$. Quelle est la valeur en $x=\pi$ de la primitive $F$ de $f$ sur $\mathbb{R}$ telle que $F(0)=1$ ?`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 2 },
    { title: r`Pourquoi la fonction en escalier n'a pas de primitive`, prompt: r`Soit $f$ la fonction définie sur $\mathbb{R}$ par $f(x)=0$ si $x<0$ et $f(x)=1$ si $x\geq0$. Pourquoi n'admet-elle pas de primitive sur $\mathbb{R}$ ?`, type: "qcm", options: [r`Parce qu'elle n'est pas définie en $0$.`, r`Parce qu'elle est discontinue en $0$ : si $F'=f$, $F$ serait constante sur $]-\infty\,;\,0[$ et $F(x)=x+C$ sur $[0\,;\,+\infty[$, ce qui rendrait $F$ non dérivable en $0$.`, r`Parce qu'elle n'est pas croissante sur $\mathbb{R}$.`, r`Parce que ses primitives éventuelles seraient négatives.`], answer: { type: "qcm", correct: [1] }, difficulty: 3 },
    { title: r`Primitive de la valeur absolue`, prompt: r`La fonction $f(x)=|x|$ est continue sur $[-1\,;\,1]$. Quelle est la valeur en $x=1$ de la primitive $F$ de $f$ sur $[-1\,;\,1]$ telle que $F(0)=0$ ?`, type: "numeric", answer: { type: "numeric", value: 0.5 }, difficulty: 3 },
    { title: r`Continuité de la fonction en escalier`, prompt: r`La fonction $f$ définie sur $\mathbb{R}$ par $f(x)=0$ si $x<0$ et $f(x)=1$ si $x\geq0$ est-elle continue sur $\mathbb{R}$ ? Répondre oui ou non.`, type: "short", answer: { type: "short", accepted: ["non"] }, difficulty: 3 },
    { title: r`Primitive d'une racine`, prompt: r`La fonction $f(x)=3\sqrt{x}$ est continue sur $]0\,;\,+\infty[$. Quelle est la valeur en $x=4$ de la primitive $F$ de $f$ sur $]0\,;\,+\infty[$ telle que $F(1)=0$ ?`, type: "numeric", answer: { type: "numeric", value: 14 }, difficulty: 3 },
    { title: r`Existence sur divers intervalles`, prompt: r`Lesquelles des affirmations suivantes, portant sur des fonctions $f$ explicites, sont vraies ?`, type: "multi", options: [r`Toute fonction continue sur $\mathbb{R}$ admet une primitive sur $\mathbb{R}$.`, r`La fonction $x\mapsto |x|$ admet une primitive sur $\mathbb{R}$.`, r`La fonction $x\mapsto \dfrac1x$ admet une primitive sur $\mathbb{R}$.`, r`La fonction définie par $f(x)=0$ si $x<0$ et $f(x)=1$ si $x\geq0$ n'admet pas de primitive sur $\mathbb{R}$.`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 3 },
    { title: r`Raccorder deux morceaux de primitives`, prompt: r`Soit $f$ définie sur $\mathbb{R}$ par $f(x)=2x$ si $x<0$ et $f(x)=2x+2$ si $x\geq0$. La fonction $F$ définie par $F(x)=x^2$ si $x<0$ et $F(x)=x^2+2x$ si $x\geq0$ est-elle une primitive de $f$ sur $\mathbb{R}$ ?`, type: "qcm", options: [r`Oui, car $F$ est continue en $0$.`, r`Oui, car $F$ est dérivable sur $\mathbb{R}$ et $F'=f$.`, r`Non, car $f$ n'est pas définie en $0$.`, r`Non, car $F$ n'est pas dérivable en $0$ : le taux d'accroissement tend vers $0$ à gauche et vers $2$ à droite.`], answer: { type: "qcm", correct: [3] }, difficulty: 4 },
    { title: r`Discontinuité et existence d'une primitive`, prompt: r`Une fonction discontinue sur un intervalle $I$ peut-elle tout de même admettre une primitive sur $I$ ? Répondre oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 4 },
    { title: r`Existence et hypothèse de continuité`, prompt: r`Lesquelles des affirmations suivantes, portant sur l'existence de primitives, sont vraies ?`, type: "multi", options: [r`La fonction $f(x)=\sqrt{x}$ admet une primitive sur $[0\,;\,+\infty[$ puisqu'elle y est continue.`, r`La fonction $f(x)=\dfrac{1}{x-1}$ admet une primitive sur $\mathbb{R}$.`, r`La fonction $f(x)=|x|$ est continue sur $\mathbb{R}$ et admet donc une primitive sur $\mathbb{R}$.`, r`La fonction $f$ définie par $f(x)=0$ si $x<0$ et $f(x)=1$ si $x\geq0$ n'admet aucune primitive sur $\mathbb{R}$.`], answer: { type: "multi", correct: [0, 2, 3] }, difficulty: 4 },
    { title: r`Dérivabilité d'une fonction oscillante`, prompt: r`Soit $F$ définie sur $\mathbb{R}$ par $F(x)=x^2\sin\left(\dfrac1x\right)$ si $x\neq0$ et $F(0)=0$. La fonction $F$ est-elle dérivable sur $\mathbb{R}$ ? Répondre oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 4 },
    { title: r`Synthèse sur l'existence des primitives`, prompt: r`Lesquelles des affirmations suivantes, portant sur des fonctions $f$ et un intervalle $I$, sont vraies ?`, type: "multi", options: [r`Si $f$ est continue sur un intervalle $I$, alors $f$ admet une infinité de primitives sur $I$.`, r`Il existe des fonctions continues sur $\mathbb{R}$ qui n'admettent aucune primitive sur $\mathbb{R}$.`, r`La fonction $f$ définie par $f(x)=0$ si $x<0$ et $f(x)=1$ si $x\geq0$ n'admet pas de primitive sur $\mathbb{R}$.`, r`La continuité sur un intervalle $I$ est une condition suffisante, mais pas nécessaire, pour qu'une fonction admette une primitive sur $I$.`], answer: { type: "multi", correct: [0, 2, 3] }, difficulty: 4 },
  ],
  "tle-integration-p1-s2": [
    { title: r`Primitive d'un monôme de degré trois`, prompt: r`Quelle est une primitive de $f(x)=x^3$ sur $\mathbb{R}$ ?`, type: "qcm", options: [r`$\dfrac{x^4}{4}$`, r`$3x^2$`, r`$\dfrac{x^3}{3}$`, r`$x^4$`], answer: { type: "qcm", correct: [0] }, difficulty: 1 },
    { title: r`Primitive d'un monôme avec condition`, prompt: r`Quelle est la valeur en $x=2$ de la primitive $F$ de $f(x)=4x^3$ sur $\mathbb{R}$ telle que $F(1)=2$ ?`, type: "numeric", answer: { type: "numeric", value: 17 }, difficulty: 1 },
    { title: r`Primitive du logarithme sur les positifs`, prompt: r`La fonction $F(x)=\ln x$ est-elle une primitive de $f(x)=\dfrac1x$ sur $]0\,;\,+\infty[$ ? Répondre oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 1 },
    { title: r`Primitives de l'exponentielle`, prompt: r`Lesquelles des fonctions suivantes sont des primitives de $f(x)=e^x$ sur $\mathbb{R}$ ?`, type: "multi", options: [r`$e^x$`, r`$e^x+3$`, r`$e^x-5$`, r`$x e^x$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 1 },
    { title: r`Primitive du sinus`, prompt: r`Quelle est une primitive de $f(x)=\sin x$ sur $\mathbb{R}$ ?`, type: "qcm", options: [r`$\cos x$`, r`$-\cos x$`, r`$\sin x$`, r`$-\sin x$`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Primitive de l'inverse de la racine`, prompt: r`Quelle est une primitive de $f(x)=\dfrac{1}{\sqrt{x}}$ sur $]0\,;\,+\infty[$ ?`, type: "qcm", options: [r`$\dfrac{1}{2\sqrt{x}}$`, r`$-\dfrac{1}{\sqrt{x}}$`, r`$\sqrt{x}$`, r`$2\sqrt{x}$`], answer: { type: "qcm", correct: [3] }, difficulty: 2 },
    { title: r`Primitive de l'exponentielle avec condition`, prompt: r`Quelle est la valeur en $x=\ln 4$ de la primitive $F$ de $f(x)=e^x$ sur $\mathbb{R}$ telle que $F(0)=2$ ?`, type: "numeric", answer: { type: "numeric", value: 5 }, difficulty: 2 },
    { title: r`Primitive du logarithme sur les négatifs`, prompt: r`La fonction $F(x)=\ln(-x)$ est-elle une primitive de $f(x)=\dfrac1x$ sur $]-\infty\,;\,0[$ ? Répondre oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 2 },
    { title: r`Primitives d'une constante`, prompt: r`Lesquelles des fonctions suivantes sont des primitives de $f(x)=1$ sur $\mathbb{R}$ ?`, type: "multi", options: [r`$x$`, r`$x+7$`, r`$x^2$`, r`$x-2$`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 2 },
    { title: r`Primitive d'une racine inverse avec condition`, prompt: r`Quelle est la valeur en $x=4$ de la primitive $F$ de $f(x)=\dfrac{1}{\sqrt{x}}$ sur $]0\,;\,+\infty[$ telle que $F(1)=1$ ?`, type: "numeric", answer: { type: "numeric", value: 3 }, difficulty: 2 },
    { title: r`Primitive de l'inverse du carré`, prompt: r`Quelle est une primitive de $f(x)=\dfrac{1}{x^2}$ sur $]0\,;\,+\infty[$ ?`, type: "qcm", options: [r`$\ln(x^2)$`, r`$-\dfrac{1}{x}$`, r`$\dfrac{1}{x}$`, r`$-\dfrac{2}{x^3}$`], answer: { type: "qcm", correct: [1] }, difficulty: 3 },
    { title: r`Primitive de l'inverse du carré avec condition`, prompt: r`Quelle est la valeur en $x=2$ de la primitive $F$ de $f(x)=\dfrac{1}{x^2}$ sur $]0\,;\,+\infty[$ telle que $F(1)=3$ ?`, type: "numeric", answer: { type: "numeric", value: 3.5 }, difficulty: 3 },
    { title: r`Primitive du logarithme de la valeur absolue`, prompt: r`La fonction $F(x)=\ln|x|$ est-elle une primitive de $f(x)=\dfrac1x$ sur $\mathbb{R}^*$ ? Répondre oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 3 },
    { title: r`Primitive du sinus avec condition`, prompt: r`Quelle est la valeur en $x=\dfrac{\pi}{2}$ de la primitive $F$ de $f(x)=\sin x$ sur $\mathbb{R}$ telle que $F(0)=2$ ?`, type: "numeric", answer: { type: "numeric", value: 3 }, difficulty: 3 },
    { title: r`Primitives usuelles sur un intervalle`, prompt: r`Lesquelles des primitives suivantes sont correctes sur l'intervalle indiqué ?`, type: "multi", options: [r`Une primitive de $\dfrac{1}{\sqrt{x}}$ sur $]0\,;\,+\infty[$ est $2\sqrt{x}$.`, r`Une primitive de $\dfrac{1}{x}$ sur $]-\infty\,;\,0[$ est $\ln(-x)$.`, r`Une primitive de $x^n$ sur $\mathbb{R}$ pour $n\in\mathbb{N}$ est $\dfrac{x^{n+1}}{n+1}$.`, r`Une primitive de $\cos x$ sur $\mathbb{R}$ est $-\sin x$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 3 },
    { title: r`Somme de deux primitives usuelles`, prompt: r`Soit $F$ la primitive sur $]0\,;\,+\infty[$ de $f(x)=\dfrac{1}{x^2}+\dfrac{1}{\sqrt{x}}$ telle que $F(1)=0$. Quelle est la valeur de $F(4)$ ?`, type: "qcm", options: [r`$\dfrac{9}{4}$`, r`$3$`, r`$\dfrac{11}{4}$`, r`$\dfrac{13}{4}$`], answer: { type: "qcm", correct: [2] }, difficulty: 4 },
    { title: r`Primitive d'une composée logarithmique`, prompt: r`La fonction $F(x)=\ln\left(x^2+1\right)$ est-elle une primitive de $f(x)=\dfrac{2x}{x^2+1}$ sur $\mathbb{R}$ ? Répondre oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 4 },
    { title: r`Primitives de référence et domaines`, prompt: r`Lesquelles des affirmations suivantes, portant sur des primitives usuelles, sont vraies ?`, type: "multi", options: [r`Sur $]0\,;\,+\infty[$, les primitives de $x\mapsto\dfrac1x$ sont exactement les fonctions $x\mapsto\ln x+C$ avec $C\in\mathbb{R}$.`, r`Sur $]-\infty\,;\,0[$, une primitive de $x\mapsto\dfrac1x$ est $x\mapsto\ln(-x)$.`, r`Sur $\mathbb{R}$, une primitive de $x\mapsto\dfrac{1}{x^2}$ est $x\mapsto-\dfrac1x$.`, r`Sur $]0\,;\,+\infty[$, les primitives de $x\mapsto\dfrac{1}{\sqrt{x}}$ sont exactement les fonctions $x\mapsto2\sqrt{x}+C$ avec $C\in\mathbb{R}$.`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 4 },
    { title: r`Domaine de validité de l'inverse du carré`, prompt: r`La fonction $F(x)=-\dfrac1x$ est-elle une primitive de $f(x)=\dfrac{1}{x^2}$ sur $\mathbb{R}$ ? Répondre oui ou non.`, type: "short", answer: { type: "short", accepted: ["non"] }, difficulty: 4 },
    { title: r`Synthèse sur les primitives usuelles`, prompt: r`Lesquelles des affirmations suivantes, portant sur des fonctions $F$ et $f$ explicites, sont vraies ?`, type: "multi", options: [r`La fonction $F(x)=x^3-x^2+x$ est une primitive de $f(x)=3x^2-2x+1$ sur $\mathbb{R}$.`, r`La fonction $F(x)=e^x+\cos x$ est une primitive de $f(x)=e^x-\sin x$ sur $\mathbb{R}$.`, r`La fonction $F(x)=\ln x-\dfrac1x$ est une primitive de $f(x)=\dfrac1x+\dfrac{1}{x^2}$ sur $]0\,;\,+\infty[$.`, r`La fonction $F(x)=2\sqrt{x}-3x$ est une primitive de $f(x)=\dfrac{1}{\sqrt{x}}-3$ sur $\mathbb{R}$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 4 },
  ],
  "tle-integration-p2-s0": [
    { title: r`Primitive utilisée pour $\int_0^2 x^2\,\mathrm{d}x$`, prompt: r`Quelle expression permet de calculer $\int_0^2 x^2\,\mathrm{d}x$ ?`, type: "qcm", options: [r`$\left[3x^2\right]_0^2$`, r`$\left[\frac{x^3}{3}\right]_0^2$`, r`$\left[\frac{x^2}{2}\right]_0^2$`, r`$\left[\frac{x^3}{3}+C\right]_0^2$ avec $C$ une constante non nulle`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Intégrale d'une fonction affine`, prompt: r`Calculer $\int_0^2 (3x+1)\,\mathrm{d}x$.`, type: "numeric", answer: { type: "numeric", value: 8 }, difficulty: 1 },
    { title: r`Intégrale de la fonction exponentielle`, prompt: r`L'égalité $\int_0^1 \mathrm{e}^x\,\mathrm{d}x=\mathrm{e}-1$ est-elle vraie ? Répondre par « oui » ou « non ».`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 1 },
    { title: r`Valeurs d'intégrales de puissances`, prompt: r`Parmi les égalités suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`$\int_0^1 x\,\mathrm{d}x=\frac12$`, r`$\int_0^2 x\,\mathrm{d}x=2$`, r`$\int_0^1 x^3\,\mathrm{d}x=\frac14$`, r`$\int_0^1 x^2\,\mathrm{d}x=\frac12$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 1 },
    { title: r`Intégrale de l'inverse sur $[1,\mathrm{e}]$`, prompt: r`Quelle est la valeur de $\int_1^{\mathrm{e}} \frac{1}{x}\,\mathrm{d}x$ ?`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 1 },
    { title: r`Intégrale de $2\mathrm{e}^x$ sur $[0,1]$`, prompt: r`Quelle est la valeur de $\int_0^1 2\mathrm{e}^x\,\mathrm{d}x$ ?`, type: "qcm", options: [r`$2(\mathrm{e}-1)$`, r`$\mathrm{e}-1$`, r`$2\mathrm{e}-1$`, r`$\frac{\mathrm{e}^2+1}{2}$`], answer: { type: "qcm", correct: [0] }, difficulty: 2 },
    { title: r`Intégrale de $2\sin x$ sur $[0,\pi]$`, prompt: r`Quelle est la valeur de $\int_0^\pi 2\sin x\,\mathrm{d}x$ ?`, type: "numeric", answer: { type: "numeric", value: 4 }, difficulty: 2 },
    { title: r`Logarithme de $2$ par intégration`, prompt: r`L'intégrale $\int_1^2 \frac{1}{x}\,\mathrm{d}x$ est-elle égale à $\ln 2$ ? Répondre par « oui » ou « non ».`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 2 },
    { title: r`Calculs d'intégrales de polynômes`, prompt: r`Parmi les égalités suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`$\int_0^1 (x+1)\,\mathrm{d}x=\frac32$`, r`$\int_0^1 (x^2+1)\,\mathrm{d}x=\frac43$`, r`$\int_0^2 x^2\,\mathrm{d}x=\frac83$`, r`$\int_0^1 (x^2-x)\,\mathrm{d}x=\frac16$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 2 },
    { title: r`Intégrale de $\cos x$ sur $[0,\pi/2]$`, prompt: r`Quelle est la valeur de $\int_0^{\pi/2} \cos x\,\mathrm{d}x$ ?`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 2 },
    { title: r`Intégrale d'une affine sur $[1,2]$`, prompt: r`Quelle est la valeur de $\int_1^2 (2x+1)\,\mathrm{d}x$ ?`, type: "numeric", answer: { type: "numeric", value: 4 }, difficulty: 3 },
    { title: r`Valeur de $\int_1^2 \frac{1}{x}\,\mathrm{d}x$`, prompt: r`Quelle est la valeur de $\int_1^2 \frac{1}{x}\,\mathrm{d}x$ ?`, type: "qcm", options: [r`$1$`, r`$2\ln 2$`, r`$\ln 2$`, r`$\frac12$`], answer: { type: "qcm", correct: [2] }, difficulty: 3 },
    { title: r`Intégrale nulle d'une puissance impaire`, prompt: r`L'intégrale $\int_{-1}^1 x^3\,\mathrm{d}x$ est-elle égale à $0$ ? Répondre par « oui » ou « non ».`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 3 },
    { title: r`Contrôle de calculs d'intégrales`, prompt: r`Parmi les égalités suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`$\int_0^1 3x^2\,\mathrm{d}x=1$`, r`$\int_0^1 (x^2+x)\,\mathrm{d}x=\frac56$`, r`$\int_0^2 (x+1)\,\mathrm{d}x=4$`, r`$\int_1^2 x^2\,\mathrm{d}x=\frac83$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 3 },
    { title: r`Intégrale de $\cos x$ sur $[0,\pi]$`, prompt: r`Quelle est la valeur de $\int_0^\pi \cos x\,\mathrm{d}x$ ?`, type: "numeric", answer: { type: "numeric", value: 0 }, difficulty: 3 },
    { title: r`Intégrale de $\mathrm{e}^x+x$ sur $[0,1]$`, prompt: r`Quelle est la valeur de $\int_0^1 (\mathrm{e}^x+x)\,\mathrm{d}x$ ?`, type: "qcm", options: [r`$\frac{\mathrm{e}^2-1}{2}$`, r`$\mathrm{e}-1$`, r`$\mathrm{e}+\frac12$`, r`$\mathrm{e}-\frac12$`], answer: { type: "qcm", correct: [3] }, difficulty: 4 },
    { title: r`Formule de calcul avec une primitive`, prompt: r`Si $F$ est une primitive de $f$ sur $[a,b]$, alors $\int_a^b f(x)\,\mathrm{d}x$ est égal à :`, type: "qcm", options: [r`$F(a)-F(b)$`, r`$F(b)+F(a)$`, r`$F(b)\times F(a)$`, r`$F(b)-F(a)$`], answer: { type: "qcm", correct: [3] }, difficulty: 4 },
    { title: r`Intégrale nulle d'une fonction positive`, prompt: r`L'intégrale $\int_{-1}^1 x^2\,\mathrm{d}x$ est-elle égale à $0$ ? Répondre par « oui » ou « non ».`, type: "short", answer: { type: "short", accepted: ["non"] }, difficulty: 4 },
    { title: r`Synthèse sur les calculs d'intégrales`, prompt: r`Parmi les égalités suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`$\int_0^2 x\,\mathrm{d}x=2$`, r`$\int_0^1 (x^3+1)\,\mathrm{d}x=\frac54$`, r`$\int_0^{\pi/2}\cos x\,\mathrm{d}x=1$`, r`$\int_0^1 \mathrm{e}^x\,\mathrm{d}x=1-\mathrm{e}$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 4 },
    { title: r`Intégrale d'un polynôme de degré $3$`, prompt: r`Quelle est la valeur exacte de $\int_0^1 (x^3+3x^2)\,\mathrm{d}x$ ?`, type: "numeric", answer: { type: "numeric", value: 1.25 }, difficulty: 4 },
  ],
  "tle-integration-p2-s1": [
    { title: r`Constante ajoutée à une primitive`, prompt: r`Soit $F$ et $G$ deux primitives de $f$ sur $[a,b]$ telles que $G=F+C$. L'intégrale $\int_a^b f(x)\,\mathrm{d}x$ vaut :`, type: "qcm", options: [r`$F(b)-F(a)+C$`, r`$F(b)-F(a)$`, r`$F(a)-F(b)$`, r`$F(b)-F(a)+2C$`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Intégrale calculée avec une primitive décalée`, prompt: r`Les fonctions $F(x)=x^2$ et $G(x)=x^2+7$ sont deux primitives de $f(x)=2x$. En utilisant $G$, calculer $\int_0^1 2x\,\mathrm{d}x$.`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 1 },
    { title: r`Dépendance au choix de la primitive`, prompt: r`La valeur de $\int_a^b f(x)\,\mathrm{d}x$ dépend-elle de la primitive choisie ? Répondre par « oui » ou « non ».`, type: "short", answer: { type: "short", accepted: ["non"] }, difficulty: 1 },
    { title: r`Propriétés de la différence de primitives`, prompt: r`Soit $f$ une fonction continue sur $[a,b]$ et $F$, $G$ deux primitives de $f$. Quelles affirmations sont vraies ?`, type: "multi", options: [r`$F(b)-F(a)=G(b)-G(a)$`, r`Ajouter une constante à une primitive ne change pas $F(b)-F(a)$.`, r`Les primitives de $f$ sur $[a,b]$ diffèrent d'une constante.`, r`La constante ajoutée à une primitive apparaît dans le résultat de l'intégrale définie.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 1 },
    { title: r`Différence de valeurs pour $F_C(x)=x^3+C$`, prompt: r`On pose $F_C(x)=x^3+C$, où $C$ est un réel. Calculer $\int_0^2 3x^2\,\mathrm{d}x$ en utilisant $F_C(2)-F_C(0)$.`, type: "numeric", answer: { type: "numeric", value: 8 }, difficulty: 1 },
    { title: r`Calcul avec $F(x)=\frac{x^2}{2}+3$`, prompt: r`Soit $F(x)=\frac{x^2}{2}+3$. Quelle est la valeur de $F(2)-F(0)$, égale à $\int_0^2 x\,\mathrm{d}x$ ?`, type: "qcm", options: [r`$2$`, r`$-2$`, r`$F(2)=5$`, r`$2+C$ où $C$ est la constante de $F$`], answer: { type: "qcm", correct: [0] }, difficulty: 2 },
    { title: r`Deux primitives décalées de $2x+1$`, prompt: r`Les fonctions $F(x)=x^2+x+1$ et $G(x)=x^2+x-4$ sont deux primitives de $f(x)=2x+1$. Calculer $\int_0^1 (2x+1)\,\mathrm{d}x$.`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 2 },
    { title: r`Même intégrale pour deux primitives`, prompt: r`Les fonctions $F(x)=x^2+1$ et $G(x)=x^2+10$ sont deux primitives de $f(x)=2x$. Donnent-elles la même valeur pour $\int_0^1 f(x)\,\mathrm{d}x$ ? Répondre par « oui » ou « non ».`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 2 },
    { title: r`Primitives utilisables pour $3x^2$`, prompt: r`La fonction $f$ est définie sur $[0,1]$ par $f(x)=3x^2$. Quelles fonctions sont des primitives de $f$ sur $[0,1]$ ?`, type: "multi", options: [r`$F(x)=x^3$`, r`$F(x)=x^3+5$`, r`$G(x)=x^3-\sqrt2$`, r`$H(x)=3x$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 2 },
    { title: r`Primitive contenant une grande constante`, prompt: r`On pose $G(x)=x^2+100$. Calculer $\int_1^2 2x\,\mathrm{d}x$ en utilisant $G(2)-G(1)$.`, type: "numeric", answer: { type: "numeric", value: 3 }, difficulty: 2 },
    { title: r`Calcul avec $F_C(x)=\frac{x^2}{2}+C$`, prompt: r`On pose $F_C(x)=\frac{x^2}{2}+C$. Calculer $\int_1^3 x\,\mathrm{d}x$ en utilisant $F_C(3)-F_C(1)$.`, type: "numeric", answer: { type: "numeric", value: 4 }, difficulty: 3 },
    { title: r`Justification de l'indépendance`, prompt: r`Si $G=F+C$ sont deux primitives de $f$, quelle égalité justifie que $\int_a^b f(x)\,\mathrm{d}x$ ne dépend pas du choix de la primitive ?`, type: "qcm", options: [r`$G(b)-G(a)=F(b)-F(a)+C$`, r`$G(b)-G(a)=(F(b)+C)-(F(a)+C)=F(b)-F(a)$`, r`$G(b)-G(a)=F(b)+F(a)$`, r`$G(b)-G(a)=F(a)-F(b)+C$ car la constante ne s'annule jamais`], answer: { type: "qcm", correct: [1] }, difficulty: 3 },
    { title: r`Différence de deux primitives`, prompt: r`Si $F$ et $G$ sont deux primitives de $f$ sur un intervalle, la fonction $G-F$ est-elle constante ? Répondre par « oui » ou « non ».`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 3 },
    { title: r`Écritures équivalentes de l'intégrale`, prompt: r`Parmi les expressions suivantes, lesquelles donnent la valeur de $\int_a^b f(x)\,\mathrm{d}x$ ?`, type: "multi", options: [r`$F(b)-F(a)$`, r`$(F(b)+C)-(F(a)+C)$`, r`$G(b)-G(a)$ où $G=F+C$`, r`$F(a)-F(b)$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 3 },
    { title: r`Intégrale d'une différence de puissances`, prompt: r`Quelle est la valeur de $\int_0^1 (3x^2-2x)\,\mathrm{d}x$ ?`, type: "numeric", answer: { type: "numeric", value: 0 }, difficulty: 3 },
    { title: r`Différence indépendante de $C$`, prompt: r`On pose $F_C(x)=x^2+C$, où $C$ est un réel quelconque. Que vaut $F_C(3)-F_C(1)$ ?`, type: "qcm", options: [r`$8+C$`, r`$8+2C$`, r`$8-2C$`, r`$8$`], answer: { type: "qcm", correct: [3] }, difficulty: 4 },
    { title: r`Fonction qui n'est pas forcément une primitive`, prompt: r`Soit $F$ une primitive de $f$ sur un intervalle. Laquelle des fonctions suivantes n'est pas nécessairement une primitive de $f$ ?`, type: "qcm", options: [r`$x\mapsto F(x)+2026$`, r`$x\mapsto F(x)-1$`, r`$x\mapsto 2F(x)$`, r`$x\mapsto F(x)+\pi$`], answer: { type: "qcm", correct: [2] }, difficulty: 4 },
    { title: r`Primitive nulle en la borne inférieure`, prompt: r`Si $F$ est une primitive de $f$ telle que $F(a)=0$, alors $\int_a^b f(x)\,\mathrm{d}x=F(b)$. Cette affirmation est-elle vraie ? Répondre par « oui » ou par « non ».`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 4 },
    { title: r`Synthèse sur l'indépendance de la primitive`, prompt: r`Soit $f$ continue sur $[a,b]$ et $F$ une primitive de $f$. Quelles affirmations sont vraies ?`, type: "multi", options: [r`Toute primitive de $f$ sur $[a,b]$ s'écrit $F+C$ avec $C$ réel.`, r`La quantité $F(b)-F(a)$ ne dépend pas du choix de la primitive $F$.`, r`Si $G$ est une primitive de $f$, alors $G(b)-G(a)=F(b)-F(a)$.`, r`En changeant de primitive, l'intégrale est multipliée par $2$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 4 },
    { title: r`Calcul avec $F_C(x)=x^3+C$`, prompt: r`On pose $F_C(x)=x^3+C$. Calculer $F_C(2)-F_C(1)$, c'est-à-dire $\int_1^2 3x^2\,\mathrm{d}x$.`, type: "numeric", answer: { type: "numeric", value: 7 }, difficulty: 4 },
  ],
  "tle-integration-p2-s2": [
    { title: r`Nom de la variable dans une intégrale`, prompt: r`Dans l'écriture $\int_a^b f(x)\,\mathrm{d}x$, comment appelle-t-on la lettre $x$ ?`, type: "qcm", options: [r`la borne inférieure`, r`la variable muette`, r`la borne supérieure`, r`la primitive de $f$`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Intégrale avec la lettre $t$`, prompt: r`Quelle est la valeur de $\int_0^2 t\,\mathrm{d}t$ ?`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 1 },
    { title: r`Égalité de deux écritures`, prompt: r`L'égalité $\int_0^1 t^2\,\mathrm{d}t=\int_0^1 x^2\,\mathrm{d}x$ est-elle vraie ? Répondre par « oui » ou par « non ».`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 1 },
    { title: r`Écritures équivalentes de $\int_0^1 x^2\,\mathrm{d}x$`, prompt: r`Parmi les écritures suivantes, lesquelles désignent la même intégrale que $\int_0^1 x^2\,\mathrm{d}x$ ?`, type: "multi", options: [r`$\int_0^1 t^2\,\mathrm{d}t$`, r`$\int_0^1 u^2\,\mathrm{d}u$`, r`$\int_0^1 s^2\,\mathrm{d}s$`, r`$\int_0^1 x^3\,\mathrm{d}x$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 1 },
    { title: r`Repérer la borne supérieure`, prompt: r`Dans l'écriture $\int_2^5 f(x)\,\mathrm{d}x$, quelle est la borne supérieure ?`, type: "numeric", answer: { type: "numeric", value: 5 }, difficulty: 1 },
    { title: r`Changement de lettre dans une intégrale`, prompt: r`Quelle écriture est égale à $\int_1^2 (t+1)\,\mathrm{d}t$ ?`, type: "qcm", options: [r`$\int_1^2 (x+1)\,\mathrm{d}x$`, r`$\int_1^2 (x+1)\,\mathrm{d}t$`, r`$\int_x^2 (t+1)\,\mathrm{d}t$`, r`$\int_1^2 (t+1)\,\mathrm{d}t$ avec $t$ considéré comme une borne`], answer: { type: "qcm", correct: [0] }, difficulty: 2 },
    { title: r`Valeur de $\int_0^1 u\,\mathrm{d}u$`, prompt: r`Quelle est la valeur de $\int_0^1 u\,\mathrm{d}u$ ?`, type: "numeric", answer: { type: "numeric", value: 0.5 }, difficulty: 2 },
    { title: r`Rôle de la borne inférieure`, prompt: r`Dans l'écriture $\int_a^b f(t)\,\mathrm{d}t$, le réel $a$ est-il la borne inférieure ? Répondre par « oui » ou par « non ».`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 2 },
    { title: r`Lecture d'une écriture intégrale`, prompt: r`Dans l'écriture $\int_2^7 g(t)\,\mathrm{d}t$, quels renseignements sont exacts ?`, type: "multi", options: [r`la borne inférieure est $2$`, r`la borne supérieure est $7$`, r`la variable muette est $t$`, r`la fonction intégrée est $t\mapsto 2$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 2 },
    { title: r`Intégrale avec variable $t$`, prompt: r`Quelle est la valeur de $\int_1^3 (2t+1)\,\mathrm{d}t$ ?`, type: "numeric", answer: { type: "numeric", value: 10 }, difficulty: 2 },
    { title: r`Intégrale polynomiale en $u$`, prompt: r`Quelle est la valeur de $\int_0^2 (3u^2+2u)\,\mathrm{d}u$ ?`, type: "numeric", answer: { type: "numeric", value: 12 }, difficulty: 3 },
    { title: r`Réécriture avec la variable $x$`, prompt: r`On veut écrire $\int_{-1}^1 (s^2+1)\,\mathrm{d}s$ avec la variable $x$. Quelle écriture est correcte ?`, type: "qcm", options: [r`$\int_{-1}^1 (s^2+1)\,\mathrm{d}x$`, r`$\int_x^x (s^2+1)\,\mathrm{d}s$`, r`$\int_{-1}^1 (x^2+1)\,\mathrm{d}x$`, r`$\int_{-1}^1 (x^2+1)\,\mathrm{d}s$ en gardant $s$ comme variable`], answer: { type: "qcm", correct: [2] }, difficulty: 3 },
    { title: r`Changer la lettre muette`, prompt: r`Peut-on remplacer la lettre muette $t$ par $x$ dans $\int_0^1 f(t)\,\mathrm{d}t$ sans changer la valeur de l'intégrale ? Répondre par « oui » ou par « non ».`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 3 },
    { title: r`Écritures égales à $\int_1^4 h(t)\,\mathrm{d}t$`, prompt: r`Parmi les écritures suivantes, lesquelles sont égales à $\int_1^4 h(t)\,\mathrm{d}t$ ?`, type: "multi", options: [r`$\int_1^4 h(x)\,\mathrm{d}x$`, r`$\int_1^4 h(u)\,\mathrm{d}u$`, r`$\int_1^4 h(s)\,\mathrm{d}s$`, r`$\int_4^1 h(t)\,\mathrm{d}t$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 3 },
    { title: r`Intégrale avec variable $t$ et puissances`, prompt: r`Quelle est la valeur de $\int_0^1 (4t^3+3t^2)\,\mathrm{d}t$ ?`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 3 },
    { title: r`Changement de lettre et de bornes`, prompt: r`Soit $a$ et $b$ deux réels tels que $a<b$. Quelle écriture conserve exactement la même intégrale que $\int_a^b f(x)\,\mathrm{d}x$ ?`, type: "qcm", options: [r`$\int_a^b f(a)\,\mathrm{d}a$`, r`$\int_a^b f(u)\,\mathrm{d}u$`, r`$\int_b^a f(u)\,\mathrm{d}u$`, r`$\int_a^b f(u)\,\mathrm{d}x$ avec $x$ variable et $u$ constante`], answer: { type: "qcm", correct: [1] }, difficulty: 4 },
    { title: r`Rôle de la lettre muette`, prompt: r`Parmi les affirmations suivantes sur l'écriture d'une intégrale, laquelle est vraie ?`, type: "qcm", options: [r`La variable d'intégration doit toujours être notée $x$.`, r`Les bornes doivent toujours être notées $a$ et $b$.`, r`Changer la lettre muette change toujours la valeur de l'intégrale, sauf si la fonction est constante.`, r`La valeur de l'intégrale ne dépend pas de la lettre choisie pour la variable muette.`], answer: { type: "qcm", correct: [3] }, difficulty: 4 },
    { title: r`Nature de l'objet noté par une intégrale`, prompt: r`L'écriture $\int_a^b f(x)\,\mathrm{d}x$ désigne-t-elle un nombre réel ? Répondre par « oui » ou par « non ».`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 4 },
    { title: r`Écritures correctes de l'intégrale de $f$ sur $[0,1]$`, prompt: r`Parmi les écritures suivantes, lesquelles désignent l'intégrale de $f$ de $0$ à $1$ ?`, type: "multi", options: [r`$\int_0^1 f(x)\,\mathrm{d}x$`, r`$\int_0^1 f(t)\,\mathrm{d}t$`, r`$\int_0^1 f(s)\,\mathrm{d}s$`, r`$\int_1^0 f(t)\,\mathrm{d}t$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 4 },
    { title: r`Calcul avec variable muette $t$`, prompt: r`Quelle est la valeur de $\int_0^1 (6t^2+2t)\,\mathrm{d}t$ ?`, type: "numeric", answer: { type: "numeric", value: 3 }, difficulty: 4 },
  ],
  "tle-integration-p2-s3": [
    { title: r`Intégrale entre bornes égales`, prompt: r`Pour tout réel $a$, que vaut $\int_a^a f(x)\,\mathrm{d}x$ ?`, type: "qcm", options: [r`$F(a)$`, r`$1$`, r`$0$`, r`$2F(a)$`], answer: { type: "qcm", correct: [2] }, difficulty: 1 },
    { title: r`Intégrale avec bornes dans l'ordre décroissant`, prompt: r`Quelle est la valeur de $\int_2^1 2x\,\mathrm{d}x$ ?`, type: "numeric", answer: { type: "numeric", value: -3 }, difficulty: 1 },
    { title: r`Inversion des bornes`, prompt: r`L'égalité $\int_2^1 f(x)\,\mathrm{d}x=-\int_1^2 f(x)\,\mathrm{d}x$ est-elle vraie ? Répondre par « oui » ou par « non ».`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 1 },
    { title: r`Propriétés avec bornes égales ou inversées`, prompt: r`Parmi les égalités suivantes, lesquelles sont vraies pour toute fonction $f$ continue et tous réels $a$ et $b$ ?`, type: "multi", options: [r`$\int_a^a f(x)\,\mathrm{d}x=0$`, r`$\int_a^b f(x)\,\mathrm{d}x=-\int_b^a f(x)\,\mathrm{d}x$`, r`$\int_a^b f(x)\,\mathrm{d}x+\int_b^a f(x)\,\mathrm{d}x=0$`, r`$\int_a^b f(x)\,\mathrm{d}x=\int_b^a f(x)\,\mathrm{d}x$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 1 },
    { title: r`Intégrale nulle sur un intervalle réduit`, prompt: r`Quelle est la valeur de $\int_2^2 (x^2+1)\,\mathrm{d}x$ ?`, type: "numeric", answer: { type: "numeric", value: 0 }, difficulty: 1 },
    { title: r`Valeur de $\int_2^0 2x\,\mathrm{d}x$`, prompt: r`Quelle est la valeur de $\int_2^0 2x\,\mathrm{d}x$ ?`, type: "qcm", options: [r`$-4$`, r`$4$`, r`$0$`, r`$-4+C$ où $C$ est la constante de la primitive`], answer: { type: "qcm", correct: [0] }, difficulty: 2 },
    { title: r`Intégrale de $x+1$ avec bornes inversées`, prompt: r`Quelle est la valeur de $\int_1^0 (x+1)\,\mathrm{d}x$ ?`, type: "numeric", answer: { type: "numeric", value: -1.5 }, difficulty: 2 },
    { title: r`Signe d'une intégrale avec bornes inversées`, prompt: r`L'intégrale $\int_0^{-1} \mathrm{e}^x\,\mathrm{d}x$ est-elle positive ? Répondre par « oui » ou par « non ».`, type: "short", answer: { type: "short", accepted: ["non"] }, difficulty: 2 },
    { title: r`Propriétés et calcul avec bornes inversées`, prompt: r`Parmi les égalités suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`$\int_a^a f(x)\,\mathrm{d}x=0$`, r`$\int_b^a f(x)\,\mathrm{d}x=-\int_a^b f(x)\,\mathrm{d}x$`, r`$\int_2^1 x\,\mathrm{d}x=-\frac32$`, r`$\int_2^1 x\,\mathrm{d}x=\frac32$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 2 },
    { title: r`Intégrale de $3x^2+1$ sur $[1,0]$`, prompt: r`Quelle est la valeur de $\int_1^0 (3x^2+1)\,\mathrm{d}x$ ?`, type: "numeric", answer: { type: "numeric", value: -2 }, difficulty: 2 },
    { title: r`Intégrale de $2x$ sur $[3,1]$`, prompt: r`Quelle est la valeur de $\int_3^1 2x\,\mathrm{d}x$ ?`, type: "numeric", answer: { type: "numeric", value: -8 }, difficulty: 3 },
    { title: r`Valeur de $\int_1^0 (x^2+1)\,\mathrm{d}x$`, prompt: r`Quelle est la valeur de $\int_1^0 (x^2+1)\,\mathrm{d}x$ ?`, type: "qcm", options: [r`$-\frac43$`, r`$\frac43$`, r`$-\frac13$`, r`On ne peut pas calculer cette intégrale, car la borne inférieure $1$ est plus grande que la borne supérieure $0$.`], answer: { type: "qcm", correct: [0] }, difficulty: 3 },
    { title: r`Égalité entre bornes opposées`, prompt: r`L'intégrale $\int_0^{-1} f(x)\,\mathrm{d}x$ est-elle égale à $\int_0^1 f(x)\,\mathrm{d}x$ ? Répondre par « oui » ou par « non ».`, type: "short", answer: { type: "short", accepted: ["non"] }, difficulty: 3 },
    { title: r`Contrôle de propriétés et de calculs`, prompt: r`Parmi les égalités suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`$\int_a^b f(x)\,\mathrm{d}x+\int_b^a f(x)\,\mathrm{d}x=0$`, r`$\int_2^1 x^2\,\mathrm{d}x=-\frac73$`, r`$\int_1^0 (2x+1)\,\mathrm{d}x=-2$`, r`$\int_a^a f(x)\,\mathrm{d}x=F(a)$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 3 },
    { title: r`Intégrale de $2x$ sur $[-1,0]$`, prompt: r`Quelle est la valeur de $\int_{-1}^0 2x\,\mathrm{d}x$ ?`, type: "numeric", answer: { type: "numeric", value: -1 }, difficulty: 3 },
    { title: r`Formule avec $a>b$`, prompt: r`Soit $a>b$ et $F$ une primitive de $f$. Que vaut $\int_a^b f(x)\,\mathrm{d}x$ ?`, type: "qcm", options: [r`$F(a)-F(b)$`, r`$0$`, r`$F(b)-F(a)+C$ car il faut ajouter une constante quand les bornes sont inversées`, r`$F(b)-F(a)$`], answer: { type: "qcm", correct: [3] }, difficulty: 4 },
    { title: r`Valeur de $\int_2^0 x\,\mathrm{d}x$`, prompt: r`Que vaut $\int_2^0 x\,\mathrm{d}x$ ?`, type: "qcm", options: [r`$2$`, r`$-2$`, r`$0$`, r`On ne peut pas calculer cette intégrale car la borne inférieure est supérieure à la borne supérieure.`], answer: { type: "qcm", correct: [1] }, difficulty: 4 },
    { title: r`Relation d'inversion pour $a>b$`, prompt: r`Pour $a>b$, l'égalité $\int_a^b f(x)\,\mathrm{d}x=-\int_b^a f(x)\,\mathrm{d}x$ est-elle vraie ? Répondre par « oui » ou par « non ».`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 4 },
    { title: r`Synthèse sur l'extension du sens`, prompt: r`Parmi les égalités suivantes, lesquelles sont vraies pour toute fonction $f$ continue et tous réels $a$ et $b$ ?`, type: "multi", options: [r`$\int_a^a f(x)\,\mathrm{d}x=0$`, r`$\int_a^b f(x)\,\mathrm{d}x=-\int_b^a f(x)\,\mathrm{d}x$`, r`$\int_a^b f(x)\,\mathrm{d}x+\int_b^a f(x)\,\mathrm{d}x=0$`, r`$\int_a^b f(x)\,\mathrm{d}x=\int_b^a f(x)\,\mathrm{d}x$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 4 },
    { title: r`Intégrale sur $[1,-1]$`, prompt: r`Quelle est la valeur de $\int_1^{-1} (3x^2+1)\,\mathrm{d}x$ ?`, type: "numeric", answer: { type: "numeric", value: -4 }, difficulty: 4 },
  ],
  "tle-integration-p3-s0": [
    { title: r`Intégrale d'une fonction affine`, prompt: r`La valeur de $\int_0^1 (2x+3)\,\mathrm{d}x$ est :`, type: "qcm", options: [r`$4$`, r`$5$`, r`$3$`, r`$2$`], answer: { type: "qcm", correct: [0] }, difficulty: 1 },
    { title: r`Intégrale d'une constante`, prompt: r`Calculer $\int_1^2 5\,\mathrm{d}x$.`, type: "numeric", answer: { type: "numeric", value: 5 }, difficulty: 1 },
    { title: r`Intégrale de trois x carré`, prompt: r`La valeur de $\int_0^2 3x^2\,\mathrm{d}x$ est :`, type: "qcm", options: [r`$4$`, r`$8$`, r`$12$`, r`$24$`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Propriétés de linéarité`, prompt: r`Quelles égalités sont vraies pour $f$ et $g$ continues sur $[0,1]$ ?`, type: "multi", options: [r`$\int_0^1 (f+g)(x)\,\mathrm{d}x=\int_0^1 f(x)\,\mathrm{d}x+\int_0^1 g(x)\,\mathrm{d}x$`, r`$\int_0^1 3f(x)\,\mathrm{d}x=3\int_0^1 f(x)\,\mathrm{d}x$`, r`$\int_0^1 (2f-5g)(x)\,\mathrm{d}x=2\int_0^1 f(x)\,\mathrm{d}x-5\int_0^1 g(x)\,\mathrm{d}x$`, r`$\int_0^1 (fg)(x)\,\mathrm{d}x=\int_0^1 f(x)\,\mathrm{d}x\times\int_0^1 g(x)\,\mathrm{d}x$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 1 },
    { title: r`Intégrale de quatre x moins un`, prompt: r`Calculer $\int_0^1 (4x-1)\,\mathrm{d}x$.`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 1 },
    { title: r`Intégrale d'un trinôme`, prompt: r`La valeur de $\int_0^2 (3x^2-2x+1)\,\mathrm{d}x$ est :`, type: "qcm", options: [r`$4$`, r`$5$`, r`$6$`, r`$10$`], answer: { type: "qcm", correct: [2] }, difficulty: 2 },
    { title: r`Combinaisons linéaires données`, prompt: r`On sait que $\int_0^1 f(x)\,\mathrm{d}x=2$ et $\int_0^1 g(x)\,\mathrm{d}x=-3$. Quelles égalités sont vraies ?`, type: "multi", options: [r`$\int_0^1 (f+g)=-1$`, r`$\int_0^1 2f=4$`, r`$\int_0^1 (f-3g)=11$`, r`$\int_0^1 (fg)=-6$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 2 },
    { title: r`Vérification d'une homothétie`, prompt: r`Si $\int_0^1 f(x)\,\mathrm{d}x=2$, a-t-on $\int_0^1 3f(x)\,\mathrm{d}x=6$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 2 },
    { title: r`Intégrale d'une fonction impaire`, prompt: r`Calculer $\int_{-1}^1 (x^3+2x)\,\mathrm{d}x$.`, type: "numeric", answer: { type: "numeric", value: 0 }, difficulty: 2 },
    { title: r`Intégrale d'un carré`, prompt: r`Calculer $\int_0^1 (x+1)^2\,\mathrm{d}x$.`, type: "numeric", answer: { type: "numeric", value: 2.3333333333333335 }, difficulty: 2 },
    { title: r`Combinaison de deux intégrales connues`, prompt: r`On sait que $\int_0^2 f(x)\,\mathrm{d}x=5$ et $\int_0^2 g(x)\,\mathrm{d}x=-1$. La valeur de $\int_0^2 (3f-2g)(x)\,\mathrm{d}x$ est :`, type: "qcm", options: [r`$13$`, r`$15$`, r`$16$`, r`$17$`], answer: { type: "qcm", correct: [3] }, difficulty: 3 },
    { title: r`Linéarité avec des valeurs numériques`, prompt: r`On sait que $\int_0^1 f(x)\,\mathrm{d}x=3$ et $\int_0^1 g(x)\,\mathrm{d}x=2$. Quelles égalités sont vraies ?`, type: "multi", options: [r`$\int_0^1 (f+g)=5$`, r`$\int_0^1 (2f-g)=4$`, r`$\int_0^1 (f-3g)=-3$`, r`$\int_0^1 (fg)=6$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 3 },
    { title: r`Intégrale d'un carré de binôme`, prompt: r`Calculer $\int_0^1 (2x+1)^2\,\mathrm{d}x$.`, type: "numeric", answer: { type: "numeric", value: 4.333333333333333 }, difficulty: 3 },
    { title: r`Vérification d'une combinaison`, prompt: r`Si $\int_0^1 f(x)\,\mathrm{d}x=4$ et $\int_0^1 g(x)\,\mathrm{d}x=1$, a-t-on $\int_0^1 (f-2g)(x)\,\mathrm{d}x=2$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 3 },
    { title: r`Intégrale de trois moins deux f`, prompt: r`On sait que $\int_0^1 f(x)\,\mathrm{d}x=2$. La valeur de $\int_0^1 (3-2f(x))\,\mathrm{d}x$ est :`, type: "qcm", options: [r`$-1$`, r`$1$`, r`$7$`, r`$-4$`], answer: { type: "qcm", correct: [0] }, difficulty: 3 },
    { title: r`Intégrale d'un carré sur un intervalle négatif`, prompt: r`Calculer $\int_{-1}^2 (x-1)^2\,\mathrm{d}x$.`, type: "numeric", answer: { type: "numeric", value: 3 }, difficulty: 4 },
    { title: r`Produit d'intégrales et intégrale d'un produit`, prompt: r`Si $\int_0^1 f(x)\,\mathrm{d}x=2$ et $\int_0^1 g(x)\,\mathrm{d}x=3$, a-t-on $\int_0^1 f(x)g(x)\,\mathrm{d}x=6$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["non"] }, difficulty: 4 },
    { title: r`Formule générale de linéarité`, prompt: r`Pour $f$ et $g$ continues sur $[a,b]$ et $\lambda,\mu$ réels, a-t-on $\int_a^b (\lambda f+\mu g)(x)\,\mathrm{d}x=\lambda\int_a^b f(x)\,\mathrm{d}x+\mu\int_a^b g(x)\,\mathrm{d}x$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 4 },
    { title: r`Synthèse sur la linéarité`, prompt: r`On sait que $\int_0^1 f(x)\,\mathrm{d}x=1$. Quelles égalités sont vraies ?`, type: "multi", options: [r`$\int_0^1 (2f+1)=3$`, r`$\int_0^1 (f-3)=-2$`, r`$\int_0^1 5f=5$`, r`$\int_0^1 f^2=1$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 4 },
    { title: r`Intégrale d'un carré sur zéro deux`, prompt: r`Calculer $\int_0^2 (x+1)^2\,\mathrm{d}x$.`, type: "numeric", answer: { type: "numeric", value: 8.666666666666666 }, difficulty: 4 },
  ],
  "tle-integration-p3-s1": [
    { title: r`Signe de l'intégrale d'une fonction positive`, prompt: r`Si $f\ge0$ sur $[0,2]$, alors $\int_0^2 f(x)\,\mathrm{d}x$ est :`, type: "qcm", options: [r`$\ge0$`, r`$\le0$`, r`$=0$`, r`$<0$`], answer: { type: "qcm", correct: [0] }, difficulty: 1 },
    { title: r`Intégrale de x carré sur zéro un`, prompt: r`Calculer $\int_0^1 x^2\,\mathrm{d}x$.`, type: "numeric", answer: { type: "numeric", value: 0.3333333333333333 }, difficulty: 1 },
    { title: r`Conditions de la positivité`, prompt: r`Quelle condition garantit que $\int_a^b f(x)\,\mathrm{d}x\ge0$ ?`, type: "qcm", options: [r`$a\ge b$ et $f\le0$ sur $[a,b]$`, r`$a\le b$ et $f\ge0$ sur $[a,b]$`, r`$a\le b$ et $f\le0$ sur $[a,b]$`, r`$f\ge0$ sur $[a,b]$ sans condition sur $a,b$`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Intégrales positives`, prompt: r`Quelles intégrales sont positives ou nulles ?`, type: "multi", options: [r`$\int_0^1 x^2\,\mathrm{d}x$`, r`$\int_0^1 (x+1)\,\mathrm{d}x$`, r`$\int_0^2 \mathrm{e}^x\,\mathrm{d}x$`, r`$\int_0^1 (-x)\,\mathrm{d}x$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 1 },
    { title: r`Intégrale de deux x plus un`, prompt: r`Calculer $\int_0^1 (2x+1)\,\mathrm{d}x$.`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 1 },
    { title: r`Bornes inversées et positivité`, prompt: r`Si $f\ge0$ sur $[0,2]$, alors $\int_2^0 f(x)\,\mathrm{d}x$ est :`, type: "qcm", options: [r`$\ge0$`, r`$=0$`, r`$\le0$`, r`on ne peut rien dire`], answer: { type: "qcm", correct: [2] }, difficulty: 2 },
    { title: r`Conséquences de la positivité`, prompt: r`On sait que $f\ge0$ sur $[0,1]$ et que $\int_0^1 f(x)\,\mathrm{d}x=3$. Quelles égalités sont vraies ?`, type: "multi", options: [r`$\int_0^1 (f+1)=4$`, r`$\int_0^1 2f=6$`, r`$\int_1^0 f=-3$`, r`$\int_0^1 (-f)=3$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 2 },
    { title: r`Vérification directe de la positivité`, prompt: r`Si $f\ge0$ sur $[0,1]$, a-t-on $\int_0^1 f(x)\,\mathrm{d}x\ge0$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 2 },
    { title: r`Intégrale d'un carré sur zéro deux`, prompt: r`Calculer $\int_0^2 (x-1)^2\,\mathrm{d}x$.`, type: "numeric", answer: { type: "numeric", value: 0.6666666666666666 }, difficulty: 2 },
    { title: r`Intégrale de x cube plus x`, prompt: r`Calculer $\int_0^1 (x^3+x)\,\mathrm{d}x$.`, type: "numeric", answer: { type: "numeric", value: 0.75 }, difficulty: 2 },
    { title: r`Intégrale nulle d'une fonction positive continue`, prompt: r`Soit $f$ continue et positive sur $[0,3]$ telle que $\int_0^3 f(x)\,\mathrm{d}x=0$. Alors sur $[0,3]$, $f$ est :`, type: "qcm", options: [r`strictement positive`, r`strictement négative`, r`constante égale à $1$`, r`nulle`], answer: { type: "qcm", correct: [3] }, difficulty: 3 },
    { title: r`Positivité et sens des bornes`, prompt: r`Quelles affirmations sont vraies ?`, type: "multi", options: [r`Si $a\le b$ et $f\ge0$ sur $[a,b]$, alors $\int_a^b f\ge0$`, r`Si $a>b$ et $f\ge0$ sur $[b,a]$, alors $\int_a^b f\le0$`, r`Si $f\ge0$ sur $[a,b]$, alors $\int_b^a f\le0$`, r`Si $f\ge0$ sur $[a,b]$, alors $\int_a^b f\ge0$ même si $a>b$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 3 },
    { title: r`Intégrale de x carré plus un sur moins un un`, prompt: r`Calculer $\int_{-1}^1 (x^2+1)\,\mathrm{d}x$.`, type: "numeric", answer: { type: "numeric", value: 2.6666666666666665 }, difficulty: 3 },
    { title: r`Positivité avec bornes décroissantes`, prompt: r`Si $f\ge0$ sur $[0,1]$, a-t-on $\int_1^0 f(x)\,\mathrm{d}x\ge0$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["non"] }, difficulty: 3 },
    { title: r`Intégrale de deux f plus un avec bornes inversées`, prompt: r`On sait que $f\ge0$ sur $[0,2]$ et que $\int_0^2 f(x)\,\mathrm{d}x=4$. La valeur de $\int_2^0 (2f(x)+1)\,\mathrm{d}x$ est :`, type: "qcm", options: [r`$-10$`, r`$10$`, r`$-6$`, r`$-12$`], answer: { type: "qcm", correct: [0] }, difficulty: 3 },
    { title: r`Intégrale d'un carré de binôme sur zéro un`, prompt: r`Calculer $\int_0^1 (2x-1)^2\,\mathrm{d}x$.`, type: "numeric", answer: { type: "numeric", value: 0.3333333333333333 }, difficulty: 4 },
    { title: r`Intégrale nulle et fonction continue`, prompt: r`Si $f$ est continue et positive sur $[0,1]$ et si $\int_0^1 f(x)\,\mathrm{d}x=0$, a-t-on $f(x)=0$ pour tout $x\in[0,1]$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 4 },
    { title: r`Intégrale nulle sans continuité`, prompt: r`Si $f\ge0$ sur $[0,1]$ et $\int_0^1 f(x)\,\mathrm{d}x=0$, peut-on affirmer que $f$ est nulle sur $[0,1]$ sans supposer $f$ continue ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["non"] }, difficulty: 4 },
    { title: r`Synthèse sur la positivité`, prompt: r`On sait que $f\ge0$ sur $[0,1]$ et que $\int_0^1 f(x)\,\mathrm{d}x=2$. Quelles égalités sont vraies ?`, type: "multi", options: [r`$\int_0^1 (f+3)=5$`, r`$\int_1^0 f=-2$`, r`$\int_0^1 (2-f)=0$`, r`$\int_0^1 (-f-1)=3$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 4 },
    { title: r`Intégrale d'un carré sur zéro trois`, prompt: r`Calculer $\int_0^3 (x-1)^2\,\mathrm{d}x$.`, type: "numeric", answer: { type: "numeric", value: 3 }, difficulty: 4 },
  ],
  "tle-integration-p3-s2": [
    { title: r`Comparaison d'intégrales sur zéro un`, prompt: r`Si $f\le g$ sur $[0,1]$, alors $\int_0^1 f(x)\,\mathrm{d}x$ et $\int_0^1 g(x)\,\mathrm{d}x$ vérifient :`, type: "qcm", options: [r`$\le$`, r`$\ge$`, r`$=$`, r`on ne peut rien dire`], answer: { type: "qcm", correct: [0] }, difficulty: 1 },
    { title: r`Intégrale de x moins x carré`, prompt: r`Calculer $\int_0^1 (x-x^2)\,\mathrm{d}x$.`, type: "numeric", answer: { type: "numeric", value: 0.16666666666666666 }, difficulty: 1 },
    { title: r`Comparaison de x carré et x`, prompt: r`Sur $[0,1]$, on a $x^2\le x$. Quelle inégalité en résulte pour les intégrales ?`, type: "qcm", options: [r`$\int_0^1 x^2\,\mathrm{d}x\ge\int_0^1 x\,\mathrm{d}x$`, r`$\int_0^1 x^2\,\mathrm{d}x\le\int_0^1 x\,\mathrm{d}x$`, r`$\int_0^1 x^2\,\mathrm{d}x=\int_0^1 x\,\mathrm{d}x$`, r`on ne peut pas comparer`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Comparaisons de fonctions usuelles`, prompt: r`Quelles affirmations sont vraies ?`, type: "multi", options: [r`Sur $[0,1]$, $x^2\le x$ donc $\int_0^1 x^2\,\mathrm{d}x\le\int_0^1 x\,\mathrm{d}x$`, r`Sur $[0,1]$, $x^3\le x^2$ donc $\int_0^1 x^3\,\mathrm{d}x\le\int_0^1 x^2\,\mathrm{d}x$`, r`Sur $[1,2]$, $x^2\ge x$ donc $\int_1^2 x^2\,\mathrm{d}x\ge\int_1^2 x\,\mathrm{d}x$`, r`Sur $[0,1]$, $x^2\le x$ donc $\int_0^1 x^2\,\mathrm{d}x\ge\int_0^1 x\,\mathrm{d}x$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 1 },
    { title: r`Intégrale de x plus un`, prompt: r`Calculer $\int_0^1 (x+1)\,\mathrm{d}x$.`, type: "numeric", answer: { type: "numeric", value: 1.5 }, difficulty: 1 },
    { title: r`Intégrale de deux x moins x carré`, prompt: r`Calculer $\int_0^1 (2x-x^2)\,\mathrm{d}x$.`, type: "numeric", answer: { type: "numeric", value: 0.6666666666666666 }, difficulty: 2 },
    { title: r`Comparaison d'exponentielles`, prompt: r`Sur $[0,1]$, on a $x^2\le x$. Quelle inégalité en résulte pour $\int_0^1 \mathrm{e}^{-x^2}\,\mathrm{d}x$ et $\int_0^1 \mathrm{e}^{-x}\,\mathrm{d}x$ ?`, type: "qcm", options: [r`$\int_0^1 \mathrm{e}^{-x^2}\,\mathrm{d}x\le\int_0^1 \mathrm{e}^{-x}\,\mathrm{d}x$`, r`$\int_0^1 \mathrm{e}^{-x^2}\,\mathrm{d}x=\int_0^1 \mathrm{e}^{-x}\,\mathrm{d}x$`, r`$\int_0^1 \mathrm{e}^{-x^2}\,\mathrm{d}x\ge\int_0^1 \mathrm{e}^{-x}\,\mathrm{d}x$`, r`on ne peut pas comparer`], answer: { type: "qcm", correct: [2] }, difficulty: 2 },
    { title: r`Ordre et opérations sur les intégrales`, prompt: r`On sait que $f\le g$ sur $[0,2]$, $\int_0^2 f(x)\,\mathrm{d}x=1$ et $\int_0^2 g(x)\,\mathrm{d}x=4$. Quelles affirmations sont vraies ?`, type: "multi", options: [r`$\int_0^2 (g-f)=3$`, r`$\int_0^2 (f+2)\le\int_0^2 (g+2)$`, r`$\int_0^2 2f\le\int_0^2 2g$`, r`$\int_2^0 f\le\int_2^0 g$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 2 },
    { title: r`Vérification de l'ordre`, prompt: r`Si $f\le g$ sur $[0,1]$, a-t-on $\int_0^1 f(x)\,\mathrm{d}x\le\int_0^1 g(x)\,\mathrm{d}x$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 2 },
    { title: r`Intégrale de x carré moins x sur un deux`, prompt: r`Calculer $\int_1^2 (x^2-x)\,\mathrm{d}x$.`, type: "numeric", answer: { type: "numeric", value: 0.8333333333333334 }, difficulty: 2 },
    { title: r`Intégrale de x cube moins x puissance quatre`, prompt: r`Calculer $\int_0^1 (x^3-x^4)\,\mathrm{d}x$.`, type: "numeric", answer: { type: "numeric", value: 0.05 }, difficulty: 3 },
    { title: r`Ordre avec bornes inversées`, prompt: r`Si $f\le g$ sur $[0,2]$, alors $\int_2^0 f(x)\,\mathrm{d}x$ et $\int_2^0 g(x)\,\mathrm{d}x$ vérifient :`, type: "qcm", options: [r`$\le$`, r`$=$`, r`on ne peut rien dire`, r`$\ge$`], answer: { type: "qcm", correct: [3] }, difficulty: 3 },
    { title: r`Ordre et sens des bornes`, prompt: r`Quelles affirmations sont vraies ?`, type: "multi", options: [r`Si $a\le b$ et $f\le g$ sur $[a,b]$, alors $\int_a^b f\le\int_a^b g$`, r`Si $a>b$ et $f\le g$ sur $[b,a]$, alors $\int_a^b f\ge\int_a^b g$`, r`Si $f\le g$ sur $[a,b]$, alors $\int_b^a f\ge\int_b^a g$`, r`Si $a\le b$ et $f\le g$ sur $[a,b]$, alors $\int_a^b f\ge\int_a^b g$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 3 },
    { title: r`Intégrale de x carré moins un sur moins un un`, prompt: r`Calculer $\int_{-1}^1 (x^2-1)\,\mathrm{d}x$.`, type: "numeric", answer: { type: "numeric", value: -1.3333333333333333 }, difficulty: 3 },
    { title: r`Ordre avec bornes décroissantes`, prompt: r`Si $f\le g$ sur $[0,1]$, a-t-on $\int_1^0 f(x)\,\mathrm{d}x\le\int_1^0 g(x)\,\mathrm{d}x$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["non"] }, difficulty: 3 },
    { title: r`Intégrale de la différence g moins f`, prompt: r`On sait que $f\le g$ sur $[0,1]$, $\int_0^1 f(x)\,\mathrm{d}x=2$ et $\int_0^1 g(x)\,\mathrm{d}x=5$. La valeur de $\int_0^1 (g-f)(x)\,\mathrm{d}x$ est :`, type: "qcm", options: [r`$3$`, r`$-3$`, r`$7$`, r`$10$`], answer: { type: "qcm", correct: [0] }, difficulty: 4 },
    { title: r`Intégrale du carré de x moins x carré`, prompt: r`Calculer $\int_0^1 (x-x^2)^2\,\mathrm{d}x$.`, type: "numeric", answer: { type: "numeric", value: 0.03333333333333333 }, difficulty: 4 },
    { title: r`Égalité des intégrales et fonctions continues`, prompt: r`Si $f\le g$ sur $[0,1]$ et $\int_0^1 f(x)\,\mathrm{d}x=\int_0^1 g(x)\,\mathrm{d}x$, a-t-on $f=g$ sur $[0,1]$ lorsque $f$ et $g$ sont continues ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 4 },
    { title: r`Égalité des intégrales sans continuité`, prompt: r`Si $f\le g$ sur $[0,1]$ et $\int_0^1 f(x)\,\mathrm{d}x=\int_0^1 g(x)\,\mathrm{d}x$, peut-on affirmer que $f=g$ sur $[0,1]$ sans supposer $f$ et $g$ continues ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["non"] }, difficulty: 4 },
    { title: r`Synthèse sur l'ordre`, prompt: r`Sur $[0,1]$, on pose $f(x)=x$ et $g(x)=x^2$. Quelles affirmations sont vraies ?`, type: "multi", options: [r`$f\ge g$ sur $[0,1]$`, r`$\int_0^1 f(x)\,\mathrm{d}x\ge\int_0^1 g(x)\,\mathrm{d}x$`, r`$\int_0^1 (f-g)(x)\,\mathrm{d}x=\frac16$`, r`$\int_0^1 f(x)\,\mathrm{d}x=\int_0^1 g(x)\,\mathrm{d}x$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 4 },
  ],
  "tle-integration-p3-s3": [
    { title: r`Encadrement d'une intégrale sur zéro deux`, prompt: r`Si $1\le f(x)\le3$ sur $[0,2]$, alors $\int_0^2 f(x)\,\mathrm{d}x$ est compris entre :`, type: "qcm", options: [r`$2$ et $6$`, r`$1$ et $3$`, r`$0$ et $2$`, r`$3$ et $6$`], answer: { type: "qcm", correct: [0] }, difficulty: 1 },
    { title: r`Intégrale de la constante trois`, prompt: r`Calculer $\int_0^2 3\,\mathrm{d}x$.`, type: "numeric", answer: { type: "numeric", value: 6 }, difficulty: 1 },
    { title: r`Encadrement d'une intégrale sur un quatre`, prompt: r`Si $2\le f(x)\le5$ sur $[1,4]$, alors $\int_1^4 f(x)\,\mathrm{d}x$ est compris entre :`, type: "qcm", options: [r`$2$ et $5$`, r`$6$ et $15$`, r`$8$ et $20$`, r`$3$ et $12$`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Encadrements obtenus par l'inégalité de la moyenne`, prompt: r`Quels encadrements sont corrects ?`, type: "multi", options: [r`Si $1\le f\le2$ sur $[0,3]$, alors $3\le\int_0^3 f\le6$`, r`Si $0\le f\le4$ sur $[1,2]$, alors $0\le\int_1^2 f\le4$`, r`Si $-1\le f\le1$ sur $[0,5]$, alors $-5\le\int_0^5 f\le5$`, r`Si $2\le f\le3$ sur $[0,2]$, alors $2\le\int_0^2 f\le3$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 1 },
    { title: r`Majorant d'une intégrale bornée par cinq`, prompt: r`Si $0\le f(x)\le5$ sur $[0,2]$, quelle valeur donne la majoration $M(b-a)$ de $\int_0^2 f(x)\,\mathrm{d}x$ ?`, type: "numeric", answer: { type: "numeric", value: 10 }, difficulty: 1 },
    { title: r`Majoration par la fonction x`, prompt: r`Si $0\le f(x)\le x$ sur $[0,2]$, quelle majoration de $\int_0^2 f(x)\,\mathrm{d}x$ obtient-on en intégrant l'encadrement ?`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 2 },
    { title: r`Encadrement de l'exponentielle de x carré`, prompt: r`Sur $[0,1]$, on a $1\le\mathrm{e}^{x^2}\le\mathrm{e}$. Alors $\int_0^1 \mathrm{e}^{x^2}\,\mathrm{d}x$ est compris entre :`, type: "qcm", options: [r`$0$ et $1$`, r`$\mathrm{e}$ et $\mathrm{e}^2$`, r`$1$ et $\mathrm{e}$`, r`$1$ et $\mathrm{e}^2$`], answer: { type: "qcm", correct: [2] }, difficulty: 2 },
    { title: r`Encadrement et bornes d'une intégrale`, prompt: r`On sait que $1\le f(x)\le4$ sur $[0,2]$. Quelles affirmations sont vraies ?`, type: "multi", options: [r`$2\le\int_0^2 f\le8$`, r`$\int_0^2 f\ge2$`, r`$\int_0^2 f\le8$`, r`$\int_0^2 f=4$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 2 },
    { title: r`Vérification d'un encadrement`, prompt: r`Si $2\le f\le5$ sur $[0,1]$, a-t-on $2\le\int_0^1 f(x)\,\mathrm{d}x\le5$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 2 },
    { title: r`Majorant sur un intervalle de longueur trois`, prompt: r`Si $1\le f(x)\le3$ sur $[2,5]$, quel est le majorant $M(b-a)$ de $\int_2^5 f(x)\,\mathrm{d}x$ ?`, type: "numeric", answer: { type: "numeric", value: 9 }, difficulty: 2 },
    { title: r`Majoration en valeur absolue`, prompt: r`Si $|f(x)|\le2$ sur $[0,3]$, quelle valeur donne la majoration $\left|\int_0^3 f(x)\,\mathrm{d}x\right|\le M(b-a)$ ?`, type: "numeric", answer: { type: "numeric", value: 6 }, difficulty: 3 },
    { title: r`Majoration de x sinus x`, prompt: r`Sur $[0,\pi]$, on a $0\le x\sin x\le x$. Quelle majoration en résulte pour $\int_0^\pi x\sin x\,\mathrm{d}x$ ?`, type: "qcm", options: [r`$\le\pi$`, r`$\le\frac{\pi^2}{4}$`, r`$\le2\pi$`, r`$\le\frac{\pi^2}{2}$`], answer: { type: "qcm", correct: [3] }, difficulty: 3 },
    { title: r`Propriétés de l'inégalité de la moyenne`, prompt: r`Quelles affirmations sont vraies ?`, type: "multi", options: [r`Si $m\le f\le M$ sur $[a,b]$ avec $a<b$, alors $m(b-a)\le\int_a^b f\le M(b-a)$`, r`Si $|f|\le M$ sur $[a,b]$ avec $a\le b$, alors $\left|\int_a^b f\right|\le M(b-a)$`, r`Si $0\le f\le3$ sur $[1,4]$, alors $0\le\int_1^4 f\le9$`, r`Si $m\le f\le M$ sur $[a,b]$ avec $a<b$, alors $m(b-a)\ge\int_a^b f$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 3 },
    { title: r`Majoration par x plus un`, prompt: r`Si $1\le f(x)\le x+1$ sur $[0,2]$, quelle majoration de $\int_0^2 f(x)\,\mathrm{d}x$ obtient-on en intégrant l'encadrement ?`, type: "numeric", answer: { type: "numeric", value: 4 }, difficulty: 3 },
    { title: r`Vérification d'une minoration`, prompt: r`Si $1\le f\le2$ sur $[0,3]$, a-t-on $\int_0^3 f(x)\,\mathrm{d}x\ge3$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 3 },
    { title: r`Majoration en valeur absolue sur un quatre`, prompt: r`Si $|f(x)|\le3$ sur $[1,4]$, alors $\left|\int_1^4 f(x)\,\mathrm{d}x\right|$ est majoré par :`, type: "qcm", options: [r`$9$`, r`$3$`, r`$12$`, r`$6$`], answer: { type: "qcm", correct: [0] }, difficulty: 4 },
    { title: r`Intégrale de trois moins f`, prompt: r`Si $0\le f(x)\le3$ sur $[0,2]$ et $\int_0^2 f(x)\,\mathrm{d}x=4$, quelle est la valeur de $\int_0^2 (3-f(x))\,\mathrm{d}x$ ?`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 4 },
    { title: r`Vérification de la majoration en valeur absolue`, prompt: r`Si $|f(x)|\le2$ sur $[0,3]$, a-t-on $\left|\int_0^3 f(x)\,\mathrm{d}x\right|\le6$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 4 },
    { title: r`Inégalité triangulaire pour les intégrales`, prompt: r`Si $|f(x)|\le2$ sur $[0,3]$, a-t-on $\left|\int_0^3 f(x)\,\mathrm{d}x\right|\le\int_0^3 |f(x)|\,\mathrm{d}x$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 4 },
    { title: r`Synthèse sur l'encadrement de l'exponentielle`, prompt: r`Sur $[0,1]$, on sait que $1\le\mathrm{e}^{x^2}\le\mathrm{e}$. Quelles affirmations sont vraies ?`, type: "multi", options: [r`$1\le\int_0^1 \mathrm{e}^{x^2}\,\mathrm{d}x\le\mathrm{e}$`, r`$\int_0^1 \mathrm{e}^{x^2}\,\mathrm{d}x\ge1$`, r`$\int_0^1 \mathrm{e}^{x^2}\,\mathrm{d}x\le\mathrm{e}$`, r`$\int_0^1 \mathrm{e}^{x^2}\,\mathrm{d}x=\mathrm{e}$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 4 },
  ],
  "tle-integration-p3-s4": [
    { title: r`Décomposition d'une intégrale par Chasles`, prompt: r`La relation de Chasles donne $\int_0^3 f(x)\,\mathrm{d}x=\int_0^1 f(x)\,\mathrm{d}x+$ :`, type: "qcm", options: [r`$\int_1^3 f(x)\,\mathrm{d}x$`, r`$\int_3^1 f(x)\,\mathrm{d}x$`, r`$\int_0^1 f(x)\,\mathrm{d}x$`, r`$\int_1^0 f(x)\,\mathrm{d}x$`], answer: { type: "qcm", correct: [0] }, difficulty: 1 },
    { title: r`Somme de deux intégrales adjacentes`, prompt: r`On sait que $\int_0^1 f(x)\,\mathrm{d}x=2$ et $\int_1^3 f(x)\,\mathrm{d}x=5$. Calculer $\int_0^3 f(x)\,\mathrm{d}x$.`, type: "numeric", answer: { type: "numeric", value: 7 }, difficulty: 1 },
    { title: r`Intégrale d'un sous-intervalle`, prompt: r`On sait que $\int_0^2 f(x)\,\mathrm{d}x=3$ et $\int_0^5 f(x)\,\mathrm{d}x=8$. La valeur de $\int_2^5 f(x)\,\mathrm{d}x$ est :`, type: "qcm", options: [r`$11$`, r`$5$`, r`$-5$`, r`$24$`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Égalités issues de la relation de Chasles`, prompt: r`Quelles égalités sont vraies pour $f$ continue sur un intervalle contenant les bornes citées ?`, type: "multi", options: [r`$\int_0^3 f=\int_0^1 f+\int_1^3 f$`, r`$\int_1^4 f=\int_1^2 f+\int_2^4 f$`, r`$\int_{-1}^1 f=\int_{-1}^0 f+\int_0^1 f$`, r`$\int_0^2 f=\int_0^1 f\times\int_1^2 f$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 1 },
    { title: r`Somme de deux intégrales de deux x`, prompt: r`Calculer $\int_0^1 2x\,\mathrm{d}x+\int_1^2 2x\,\mathrm{d}x$.`, type: "numeric", answer: { type: "numeric", value: 4 }, difficulty: 1 },
    { title: r`Somme de trois intégrales adjacentes`, prompt: r`On sait que $\int_0^1 f(x)\,\mathrm{d}x=2$, $\int_1^2 f(x)\,\mathrm{d}x=-1$ et $\int_2^3 f(x)\,\mathrm{d}x=4$. Calculer $\int_0^3 f(x)\,\mathrm{d}x$.`, type: "numeric", answer: { type: "numeric", value: 5 }, difficulty: 2 },
    { title: r`Intégrale sur un sous-intervalle par différence`, prompt: r`On sait que $\int_0^1 f(x)\,\mathrm{d}x=4$ et $\int_0^3 f(x)\,\mathrm{d}x=10$. La valeur de $\int_1^3 f(x)\,\mathrm{d}x$ est :`, type: "qcm", options: [r`$14$`, r`$-6$`, r`$6$`, r`$40$`], answer: { type: "qcm", correct: [2] }, difficulty: 2 },
    { title: r`Conséquences de Chasles avec bornes inversées`, prompt: r`On sait que $\int_0^2 f(x)\,\mathrm{d}x=5$ et $\int_0^4 f(x)\,\mathrm{d}x=3$. Quelles égalités sont vraies ?`, type: "multi", options: [r`$\int_2^4 f=-2$`, r`$\int_4^0 f=-3$`, r`$\int_2^0 f=-5$`, r`$\int_2^4 f=8$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 2 },
    { title: r`Vérification de Chasles`, prompt: r`Si $\int_0^1 f(x)\,\mathrm{d}x=3$ et $\int_1^2 f(x)\,\mathrm{d}x=4$, a-t-on $\int_0^2 f(x)\,\mathrm{d}x=7$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 2 },
    { title: r`Somme de deux intégrales de x`, prompt: r`Calculer $\int_0^1 x\,\mathrm{d}x+\int_1^3 x\,\mathrm{d}x$.`, type: "numeric", answer: { type: "numeric", value: 4.5 }, difficulty: 2 },
    { title: r`Intégrale d'un sous-intervalle négative`, prompt: r`On sait que $\int_1^3 f(x)\,\mathrm{d}x=6$ et $\int_1^5 f(x)\,\mathrm{d}x=2$. Calculer $\int_3^5 f(x)\,\mathrm{d}x$.`, type: "numeric", answer: { type: "numeric", value: -4 }, difficulty: 3 },
    { title: r`Somme de trois intégrales sur zéro sept`, prompt: r`On sait que $\int_0^2 f(x)\,\mathrm{d}x=4$, $\int_2^5 f(x)\,\mathrm{d}x=-1$ et $\int_5^7 f(x)\,\mathrm{d}x=3$. La valeur de $\int_0^7 f(x)\,\mathrm{d}x$ est :`, type: "qcm", options: [r`$8$`, r`$0$`, r`$2$`, r`$6$`], answer: { type: "qcm", correct: [3] }, difficulty: 3 },
    { title: r`Propriétés générales de Chasles`, prompt: r`Pour $f$ continue sur $I$ et $a,b,c\in I$, quelles affirmations sont vraies ?`, type: "multi", options: [r`$\int_a^c f=\int_a^b f+\int_b^c f$`, r`$\int_a^b f+\int_b^a f=0$`, r`$\int_a^b f=\int_a^c f-\int_b^c f$`, r`$\int_a^c f=\int_a^b f-\int_b^c f$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 3 },
    { title: r`Somme de deux intégrales d'un trinôme`, prompt: r`Calculer $\int_0^1 (3x^2-2x)\,\mathrm{d}x+\int_1^2 (3x^2-2x)\,\mathrm{d}x$.`, type: "numeric", answer: { type: "numeric", value: 4 }, difficulty: 3 },
    { title: r`Vérification d'une différence d'intégrales`, prompt: r`Si $\int_0^2 f(x)\,\mathrm{d}x=5$ et $\int_0^4 f(x)\,\mathrm{d}x=3$, a-t-on $\int_2^4 f(x)\,\mathrm{d}x=2$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["non"] }, difficulty: 3 },
    { title: r`Intégrale avec bornes inversées`, prompt: r`On sait que $\int_0^1 f(x)\,\mathrm{d}x=2$ et $\int_1^2 f(x)\,\mathrm{d}x=3$. La valeur de $\int_2^0 f(x)\,\mathrm{d}x$ est :`, type: "qcm", options: [r`$-5$`, r`$5$`, r`$-1$`, r`$1$`], answer: { type: "qcm", correct: [0] }, difficulty: 4 },
    { title: r`Somme de trois intégrales de x plus un`, prompt: r`Calculer $\int_0^1 (x+1)\,\mathrm{d}x+\int_1^2 (x+1)\,\mathrm{d}x+\int_2^3 (x+1)\,\mathrm{d}x$.`, type: "numeric", answer: { type: "numeric", value: 7.5 }, difficulty: 4 },
    { title: r`Chasles sans condition d'ordre`, prompt: r`Pour $f$ continue sur $I$ et $a,b,c\in I$, a-t-on $\int_a^c f(x)\,\mathrm{d}x=\int_a^b f(x)\,\mathrm{d}x+\int_b^c f(x)\,\mathrm{d}x$ même si $b$ n'est pas entre $a$ et $c$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 4 },
    { title: r`Vérification d'une somme de trois intégrales`, prompt: r`Si $\int_0^1 f(x)\,\mathrm{d}x=2$, $\int_1^2 f(x)\,\mathrm{d}x=-5$ et $\int_2^3 f(x)\,\mathrm{d}x=1$, a-t-on $\int_0^3 f(x)\,\mathrm{d}x=-2$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 4 },
    { title: r`Synthèse sur la relation de Chasles`, prompt: r`On sait que $\int_0^1 f(x)\,\mathrm{d}x=3$, $\int_1^2 f(x)\,\mathrm{d}x=-2$ et $\int_0^4 f(x)\,\mathrm{d}x=5$. Quelles égalités sont vraies ?`, type: "multi", options: [r`$\int_0^2 f=1$`, r`$\int_2^4 f=4$`, r`$\int_4^2 f=-4$`, r`$\int_2^0 f=1$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 4 },
  ],
  "tle-integration-p4-s0": [
    { title: r`Primitive définie par une intégrale`, prompt: r`Soit $f$ continue sur un intervalle $I$ et $a\in I$. La fonction $F_a$ définie par $F_a(x)=\int_a^x f(t)\,\mathrm{d}t$ est :`, type: "qcm", options: [r`une primitive de $f$ sur $I$ qui s'annule en $a$`, r`une primitive de $f$ sur $I$ qui vaut $1$ en $a$`, r`la fonction $f$ elle-même`, r`une primitive de $f$ sur $I$, mais qui ne s'annule jamais en $a$ lorsque $f$ n'est pas nulle`], answer: { type: "qcm", correct: [0] }, difficulty: 1 },
    { title: r`Dérivée d'une intégrale en $1$`, prompt: r`Soit $F(x)=\int_0^x (t^2+1)\,\mathrm{d}t$. Que vaut $F'(1)$ ?`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 1 },
    { title: r`Dérivabilité de la primitive définie par une intégrale`, prompt: r`Si $f$ est continue sur un intervalle $I$ et $a\in I$, la fonction $x\mapsto\int_a^x f(t)\,\mathrm{d}t$ est-elle dérivable sur $I$ et de dérivée $f(x)$ ? Répondre par « oui » ou par « non ».`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 1 },
    { title: r`Propriétés de $F_a$`, prompt: r`Soit $f$ continue sur un intervalle $I$ et $a\in I$. Quelles affirmations sont vraies pour $F_a(x)=\int_a^x f(t)\,\mathrm{d}t$ ?`, type: "multi", options: [r`$F_a$ est dérivable sur $I$.`, r`Pour tout $x\in I$, $F_a'(x)=f(x)$.`, r`$F_a(a)=0$.`, r`$F_a$ est l'unique primitive de $f$ sur $I$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 1 },
    { title: r`Dérivée en $3$ de $F(x)=\int_2^x t^2\,\mathrm{d}t$`, prompt: r`Pour $F(x)=\int_2^x t^2\,\mathrm{d}t$, que vaut $F'(3)$ ?`, type: "numeric", answer: { type: "numeric", value: 9 }, difficulty: 1 },
    { title: r`Dérivée de $G(x)=\int_0^x \mathrm{e}^{-t^2}\,\mathrm{d}t$`, prompt: r`Quelle est la dérivée de $G(x)=\int_0^x \mathrm{e}^{-t^2}\,\mathrm{d}t$ ?`, type: "qcm", options: [r`$\mathrm{e}^{-x^2}$`, r`$\mathrm{e}^{-t^2}$`, r`$-2x\mathrm{e}^{-x^2}$`, r`$\int_0^x -2t\mathrm{e}^{-t^2}\,\mathrm{d}t$`], answer: { type: "qcm", correct: [0] }, difficulty: 2 },
    { title: r`Dérivée en $1$ de $H(x)=\int_1^{x^2}\frac{1}{1+t}\,\mathrm{d}t$`, prompt: r`Soit $H(x)=\int_1^{x^2}\frac{1}{1+t}\,\mathrm{d}t$. Quelle est la valeur de $H'(1)$ ?`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 2 },
    { title: r`Croissance d'une fonction définie par une intégrale`, prompt: r`La fonction $G(x)=\int_0^x \mathrm{e}^{-t^2}\,\mathrm{d}t$ est-elle croissante sur $\mathbb{R}$ ? Répondre par « oui » ou par « non ».`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 2 },
    { title: r`Étude de $H(x)=\int_1^{x^2}\frac{1}{1+t}\,\mathrm{d}t$`, prompt: r`Soit $H(x)=\int_1^{x^2}\frac{1}{1+t}\,\mathrm{d}t$. Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`$H'(x)=\frac{2x}{1+x^2}$`, r`$H(1)=0$`, r`$H$ est dérivable sur $\mathbb{R}$.`, r`$H'(x)=\frac{2x}{1+x}$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 2 },
    { title: r`Valeur de $F(2)$ pour une intégrale`, prompt: r`Soit $F(x)=\int_0^x (t+1)\,\mathrm{d}t$. Que vaut $F(2)$ ?`, type: "numeric", answer: { type: "numeric", value: 4 }, difficulty: 2 },
    { title: r`Dérivée d'une intégrale à borne inférieure variable`, prompt: r`Soit $F(x)=\int_x^2 (t^2+1)\,\mathrm{d}t$. Que vaut $F'(1)$ ?`, type: "numeric", answer: { type: "numeric", value: -2 }, difficulty: 3 },
    { title: r`Dérivée de $\int_0^{x^2}\cos t\,\mathrm{d}t$`, prompt: r`Quelle est la dérivée de $F(x)=\int_0^{x^2}\cos t\,\mathrm{d}t$ ?`, type: "qcm", options: [r`$\cos(x^2)$`, r`$2x\cos(x^2)$`, r`$2x\cos t$`, r`On ne peut pas dériver cette fonction, car la borne supérieure n'est pas $x$.`], answer: { type: "qcm", correct: [1] }, difficulty: 3 },
    { title: r`Valeur en la borne inférieure`, prompt: r`Pour $F(x)=\int_2^x f(t)\,\mathrm{d}t$, a-t-on $F(2)=0$ ? Répondre par « oui » ou par « non ».`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 3 },
    { title: r`Contrôle de dérivées d'intégrales`, prompt: r`Parmi les égalités de dérivées suivantes, lesquelles sont exactes ?`, type: "multi", options: [r`Si $G(x)=\int_0^x \mathrm{e}^{-t^2}\,\mathrm{d}t$, alors $G'(x)=\mathrm{e}^{-x^2}$.`, r`Si $F(x)=\int_1^x \frac{1}{1+t}\,\mathrm{d}t$, alors $F'(x)=\frac{1}{1+x}$.`, r`Si $H(x)=\int_0^{x^2} \mathrm{e}^t\,\mathrm{d}t$, alors $H'(x)=2x\mathrm{e}^{x^2}$.`, r`Si $K(x)=\int_x^0 t^2\,\mathrm{d}t$, alors $K'(x)=x^2$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 3 },
    { title: r`Valeur de $F(1)$ pour une intégrale`, prompt: r`Soit $F(x)=\int_0^x (3t^2-2t)\,\mathrm{d}t$. Que vaut $F(1)$ ?`, type: "numeric", answer: { type: "numeric", value: 0 }, difficulty: 3 },
    { title: r`Dérivée de $\int_x^{x^2} t\,\mathrm{d}t$`, prompt: r`Quelle est la dérivée de $F(x)=\int_x^{x^2} t\,\mathrm{d}t$ ?`, type: "qcm", options: [r`$\frac{x^4}{2}-\frac{x^2}{2}$`, r`$x^2-x$`, r`$2x^3-1$`, r`$2x^3-x$`], answer: { type: "qcm", correct: [3] }, difficulty: 4 },
    { title: r`Étude de $F(x)=\int_1^x \ln t\,\mathrm{d}t$`, prompt: r`Soit $F(x)=\int_1^x \ln t\,\mathrm{d}t$ pour $x\geq1$. Laquelle des affirmations suivantes est vraie ?`, type: "qcm", options: [r`$F'(x)=\frac1x$`, r`$F(1)=1$`, r`$F'(x)=\ln x$`, r`$F$ est décroissante sur $[1,+\infty[$ car $\ln t$ est négatif sur cet intervalle`], answer: { type: "qcm", correct: [2] }, difficulty: 4 },
    { title: r`Valeur de $H(1)$`, prompt: r`Soit $H(x)=\int_1^{x^2}\frac{1}{1+t}\,\mathrm{d}t$. L'égalité $H(1)=0$ est-elle vraie ? Répondre par « oui » ou par « non ».`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 4 },
    { title: r`Synthèse sur le théorème fondamental`, prompt: r`Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`Si $f$ est continue sur $I$ et $a\in I$, alors $F_a(x)=\int_a^x f(t)\,\mathrm{d}t$ est l'unique primitive de $f$ sur $I$ qui s'annule en $a$.`, r`Pour $u$ et $v$ dérivables, $\frac{\mathrm{d}}{\mathrm{d}x}\left(\int_{u(x)}^{v(x)} f(t)\,\mathrm{d}t\right)=v'(x)f(v(x))-u'(x)f(u(x))$.`, r`Si $f$ est continue et positive sur $I$, alors $F_a$ est croissante sur $I$.`, r`Pour $u$ et $v$ dérivables, $\frac{\mathrm{d}}{\mathrm{d}x}\left(\int_{u(x)}^{v(x)} f(t)\,\mathrm{d}t\right)=v'(x)f(v(x))+u'(x)f(u(x))$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 4 },
    { title: r`Dérivée en $2$ de $\int_0^{x^2}(t+1)\,\mathrm{d}t$`, prompt: r`Soit $H(x)=\int_0^{x^2}(t+1)\,\mathrm{d}t$. Que vaut $H'(2)$ ?`, type: "numeric", answer: { type: "numeric", value: 20 }, difficulty: 4 },
  ],
  "tle-integration-p5-s0": [
    { title: r`Intégrale de $3x^2(x^3+1)^3$`, prompt: r`Quelle est la valeur de $\int_0^1 3x^2(x^3+1)^3\,\mathrm{d}x$ ?`, type: "numeric", answer: { type: "numeric", value: 3.75 }, difficulty: 1 },
    { title: r`Primitive de $u'u^3$`, prompt: r`Une primitive sur un intervalle $I$ de $u'u^3$ est :`, type: "qcm", options: [r`$u^4$`, r`$\frac{u^4}{4}$`, r`$3u^2$`, r`$\frac{u^3}{3}$`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Primitive de $u'u^2$`, prompt: r`A-t-on pour primitive de $u'u^2$ la fonction $\frac{u^3}{3}$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 1 },
    { title: r`Primitive de $2(2x+1)^3$`, prompt: r`Soit $F$ la primitive de $f(x)=2(2x+1)^3$ qui s'annule en $-\frac12$. Quelle est la valeur de $F(0)$ ?`, type: "numeric", answer: { type: "numeric", value: 0.25 }, difficulty: 1 },
    { title: r`Dérivée de $\frac{u^{n+1}}{n+1}$`, prompt: r`La dérivée de $\frac{u^{n+1}}{n+1}$ (pour $n\in\mathbb{N}$) est :`, type: "qcm", options: [r`$u^n$`, r`$(n+1)u'u^n$`, r`$u'u^n$`, r`$n\,u'u^{n-1}$`], answer: { type: "qcm", correct: [2] }, difficulty: 1 },
    { title: r`Intégrale de $x(x^2+1)$`, prompt: r`Quelle est la valeur de $\int_0^1 x(x^2+1)\,\mathrm{d}x$ ?`, type: "numeric", answer: { type: "numeric", value: 0.75 }, difficulty: 2 },
    { title: r`Primitive de $x(x^2+1)^2$`, prompt: r`Une primitive sur $\mathbb{R}$ de $x(x^2+1)^2$ est :`, type: "qcm", options: [r`$\frac{(x^2+1)^3}{6}$`, r`$\frac{(x^2+1)^3}{3}$`, r`$\frac{(x^2+1)^2}{2}$`, r`$\frac{x(x^2+1)^3}{3}$`], answer: { type: "qcm", correct: [0] }, difficulty: 2 },
    { title: r`Formule générale $u'u^n$`, prompt: r`A-t-on pour primitive de $u'u^n$ la fonction $\frac{u^{n+1}}{n+1}$ pour tout entier $n\in\mathbb{N}$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 2 },
    { title: r`Reconnaître la forme $u'u^n$`, prompt: r`Cocher les affirmations vraies sur les primitives de la forme $u'u^n$.`, type: "multi", options: [r`pour tout entier $n\in\mathbb{N}$, une primitive de $u'u^n$ est $\frac{u^{n+1}}{n+1}$`, r`une primitive de $2x(x^2+1)^3$ sur $\mathbb{R}$ est $\frac{(x^2+1)^4}{4}$`, r`une primitive de $3x^2(x^3+1)^2$ sur $\mathbb{R}$ est $\frac{(x^3+1)^3}{3}$`, r`la formule ne vaut que pour $n\ge1$, pas pour $n=0$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 2 },
    { title: r`Primitive de $(2x+1)(x^2+x)^2$`, prompt: r`La primitive de $f(x)=(2x+1)(x^2+x)^2$ qui s'annule en $0$ est :`, type: "qcm", options: [r`$x\mapsto(x^2+x)^3$`, r`$x\mapsto\frac{(x^2+x)^2}{2}$`, r`$x\mapsto2(x^2+x)^3$`, r`$x\mapsto\frac{(x^2+x)^3}{3}$`], answer: { type: "qcm", correct: [3] }, difficulty: 2 },
    { title: r`Intégrale de $x(x^2+1)^3$`, prompt: r`Quelle est la valeur de $\int_0^1 x(x^2+1)^3\,\mathrm{d}x$ ?`, type: "numeric", answer: { type: "numeric", value: 1.875 }, difficulty: 3 },
    { title: r`Primitive de $\frac{(\ln x)^2}{x}$`, prompt: r`Une primitive sur $]0;+\infty[$ de $\frac{(\ln x)^2}{x}$ est :`, type: "qcm", options: [r`$(\ln x)^3$`, r`$\frac{(\ln x)^2}{2}$`, r`$\frac{(\ln x)^3}{3}$`, r`$3(\ln x)^2$`], answer: { type: "qcm", correct: [2] }, difficulty: 3 },
    { title: r`Intégrale de $\frac{(\ln x)^2}{x}$`, prompt: r`A-t-on $\int_1^{\mathrm{e}}\frac{(\ln x)^2}{x}\,\mathrm{d}x=\frac13$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 3 },
    { title: r`Calculs de primitives composées`, prompt: r`Cocher les égalités vraies.`, type: "multi", options: [r`$\int_0^1 x(x^2+1)^3\,\mathrm{d}x=\frac{15}{8}$`, r`$\int_0^1 x(x^2+1)^2\,\mathrm{d}x=\frac76$`, r`$\int_0^{\mathrm{e}}\frac{(\ln x)^2}{x}\,\mathrm{d}x=\frac13$`, r`$\int_0^1 (2x+1)(x^2+x)^2\,\mathrm{d}x=\frac13$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 3 },
    { title: r`Intégrale de $(2x+1)(x^2+x)^2$ sur $[0;2]$`, prompt: r`Quelle est la valeur de $\int_0^2 (2x+1)(x^2+x)^2\,\mathrm{d}x$ ?`, type: "numeric", answer: { type: "numeric", value: 72 }, difficulty: 3 },
    { title: r`Intégrale de $x(x^2+1)^2$ sur $[0;\sqrt3]$`, prompt: r`Quelle est la valeur de $\int_0^{\sqrt3}x(x^2+1)^2\,\mathrm{d}x$ ?`, type: "numeric", answer: { type: "numeric", value: 10.5 }, difficulty: 4 },
    { title: r`Primitive de $x(2x^2+1)^4$`, prompt: r`Une primitive sur $\mathbb{R}$ de $x(2x^2+1)^4$ est :`, type: "qcm", options: [r`$\frac{(2x^2+1)^5}{5}$`, r`$\frac{(2x^2+1)^5}{10}$`, r`$\frac{(2x^2+1)^5}{20}$`, r`$\frac{(2x^2+1)^5}{40}$`], answer: { type: "qcm", correct: [2] }, difficulty: 4 },
    { title: r`Intégrale de $(2x+1)(x^2+x)^2$ sur $[0;1]$`, prompt: r`A-t-on $\int_0^1 (2x+1)(x^2+x)^2\,\mathrm{d}x=\frac83$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 4 },
    { title: r`Synthèse sur la forme $u'u^n$`, prompt: r`Cocher les affirmations vraies sur la forme $u'u^n$.`, type: "multi", options: [r`pour tout entier $n\in\mathbb{N}$, $\left(\frac{u^{n+1}}{n+1}\right)'=u'u^n$`, r`$\int_0^1 x(x^2+1)^3\,\mathrm{d}x=\frac{15}{8}$`, r`$\int_1^{\mathrm{e}}\frac{(\ln x)^2}{x}\,\mathrm{d}x=\frac13$`, r`$\int_0^{\sqrt3}x(x^2+1)^2\,\mathrm{d}x=\frac{63}{2}$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 4 },
    { title: r`Primitive de $x(2x^2+1)^4$ s'annulant en $0$`, prompt: r`Soit $F$ la primitive de $f(x)=x(2x^2+1)^4$ qui s'annule en $0$. Quelle est la valeur de $F(1)$ ?`, type: "numeric", answer: { type: "numeric", value: 12.1 }, difficulty: 4 },
  ],
  "tle-integration-p5-s1": [
    { title: r`Intégrale de $\frac{2x+1}{x^2+x+1}$`, prompt: r`Sachant que $\int_0^1\frac{2x+1}{x^2+x+1}\,\mathrm{d}x=\ln k$, quelle est la valeur de l'entier $k$ ?`, type: "numeric", answer: { type: "numeric", value: 3 }, difficulty: 1 },
    { title: r`Primitive de $\frac{u'}{u}$`, prompt: r`Si $u$ ne s'annule pas sur un intervalle $I$, une primitive de $\frac{u'}{u}$ sur $I$ est :`, type: "qcm", options: [r`$\ln u$`, r`$\ln|u|$`, r`$-\frac{1}{u}$`, r`$\frac{1}{u^2}$`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Dérivée de $\ln|u|$`, prompt: r`A-t-on $(\ln|u|)'=\frac{u'}{u}$ sur tout intervalle où $u$ ne s'annule pas ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 1 },
    { title: r`Dérivée de $\ln(x^2+1)$ en $1$`, prompt: r`Soit $F$ définie sur $\mathbb{R}$ par $F(x)=\ln(x^2+1)$. Quelle est la valeur de $F'(1)$ ?`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 1 },
    { title: r`Primitive de $\frac{u'}{u}$ lorsque $u>0$`, prompt: r`Si $u>0$ sur un intervalle $I$, une primitive de $\frac{u'}{u}$ sur $I$ est :`, type: "qcm", options: [r`$-\ln u$`, r`$\ln(-u)$`, r`$\ln u$`, r`$\frac{1}{u}$`], answer: { type: "qcm", correct: [2] }, difficulty: 1 },
    { title: r`Dérivée de $\ln|2x-1|$ en $0$`, prompt: r`Soit $F$ définie sur $\mathbb{R}\setminus\left\{\frac12\right\}$ par $F(x)=\ln|2x-1|$. Quelle est la valeur de $F'(0)$ ?`, type: "numeric", answer: { type: "numeric", value: -2 }, difficulty: 2 },
    { title: r`Primitive de $\frac{2x+1}{x^2+x+1}$`, prompt: r`Sur $\mathbb{R}$, une primitive de $\frac{2x+1}{x^2+x+1}$ est :`, type: "qcm", options: [r`$\ln(x^2+x+1)$`, r`$\frac12\ln(x^2+x+1)$`, r`$2\ln(x^2+x+1)$`, r`$-\frac{2x+1}{(x^2+x+1)^2}$`], answer: { type: "qcm", correct: [0] }, difficulty: 2 },
    { title: r`Intégrale de $\frac{x}{x^2+1}$ sur $[1;2]$`, prompt: r`A-t-on $\int_1^2\frac{x}{x^2+1}\,\mathrm{d}x=\frac12\ln\frac52$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 2 },
    { title: r`Propriétés de la forme $\frac{u'}{u}$`, prompt: r`Cocher les affirmations vraies sur la forme $\frac{u'}{u}$.`, type: "multi", options: [r`si $u$ ne s'annule pas sur $I$, une primitive de $\frac{u'}{u}$ sur $I$ est $\ln|u|$`, r`sur un intervalle où $u>0$, on a $(\ln u)'=\frac{u'}{u}$`, r`sur un intervalle où $u<0$, on a $(\ln(-u))'=\frac{u'}{u}$`, r`sur un intervalle où $u<0$, une primitive de $\frac{u'}{u}$ est $\ln u$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 2 },
    { title: r`Primitive de $\frac{2x}{x^2+1}$`, prompt: r`Sur $\mathbb{R}$, une primitive de $\frac{2x}{x^2+1}$ est :`, type: "qcm", options: [r`$2\ln(x^2+1)$`, r`$\frac12\ln(x^2+1)$`, r`$\frac{1}{x^2+1}$`, r`$\ln(x^2+1)$`], answer: { type: "qcm", correct: [3] }, difficulty: 2 },
    { title: r`Intégrale de $\frac{4x+2}{x^2+x+1}$`, prompt: r`Sachant que $\int_0^1\frac{4x+2}{x^2+x+1}\,\mathrm{d}x=\ln k$, quelle est la valeur de $k$ ?`, type: "numeric", answer: { type: "numeric", value: 9 }, difficulty: 3 },
    { title: r`Primitive de $\tan x$`, prompt: r`Sur un intervalle où $\cos x$ ne s'annule pas, une primitive de $\tan x=\frac{\sin x}{\cos x}$ est :`, type: "qcm", options: [r`$\ln|\cos x|$`, r`$\frac{1}{\cos^2 x}$`, r`$-\ln|\cos x|$`, r`$\ln|\sin x|$`], answer: { type: "qcm", correct: [2] }, difficulty: 3 },
    { title: r`Intégrale de $\frac{2x+2}{x^2+2x+1}$ sur $[1;2]$`, prompt: r`A-t-on $\int_1^2\frac{2x+2}{x^2+2x+1}\,\mathrm{d}x=\ln\frac94$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 3 },
    { title: r`Calculs d'intégrales de la forme $\frac{u'}{u}$`, prompt: r`Cocher les égalités vraies.`, type: "multi", options: [r`$\int_1^2\frac{x}{x^2+1}\,\mathrm{d}x=\frac12\ln\frac52$`, r`$\int_1^{\mathrm{e}}\frac{1}{x}\,\mathrm{d}x=1$`, r`$\int_0^1\frac{2x+1}{x^2+x+1}\,\mathrm{d}x=\ln3$`, r`$\int_0^1\frac{2x}{x^2+1}\,\mathrm{d}x=\ln3$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 3 },
    { title: r`Intégrale de $\frac{2x+2}{x^2+2x+2}$ sur $[0;2]$`, prompt: r`Sachant que $\int_0^2\frac{2x+2}{x^2+2x+2}\,\mathrm{d}x=\ln k$, quelle est la valeur de $k$ ?`, type: "numeric", answer: { type: "numeric", value: 5 }, difficulty: 3 },
    { title: r`Exponentielle d'une primitive`, prompt: r`Soit $F$ la primitive sur $\mathbb{R}$ de $f(x)=\frac{2x+2}{x^2+2x+2}$ telle que $F(0)=0$. Quelle est la valeur de $\mathrm{e}^{F(1)}$ ?`, type: "numeric", answer: { type: "numeric", value: 2.5 }, difficulty: 4 },
    { title: r`Primitive de $\frac{1}{x\ln x}$`, prompt: r`Sur $]1;+\infty[$, une primitive de $\frac{1}{x\ln x}$ est :`, type: "qcm", options: [r`$-\frac{1}{(\ln x)^2}$`, r`$\ln(\ln x)$`, r`$\frac{(\ln x)^2}{2}$`, r`$-\frac{1}{\ln x}$`], answer: { type: "qcm", correct: [1] }, difficulty: 4 },
    { title: r`Intégrale de $\frac{2x-1}{x^2-x+1}$ sur $[1;2]$`, prompt: r`A-t-on $\int_1^2\frac{2x-1}{x^2-x+1}\,\mathrm{d}x=\ln3$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 4 },
    { title: r`Synthèse sur la forme $\frac{u'}{u}$`, prompt: r`Cocher les affirmations vraies sur la forme $\frac{u'}{u}$.`, type: "multi", options: [r`pour tout réel $x$, $(\ln(x^2+1))'=\frac{2x}{x^2+1}$`, r`$\int_1^2\frac{2x-1}{x^2-x+1}\,\mathrm{d}x=\ln3$`, r`sur un intervalle où $\cos x$ ne s'annule pas, une primitive de $\tan x$ est $-\ln|\cos x|$`, r`sur un intervalle où $u<0$, une primitive de $\frac{u'}{u}$ est $\ln u$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 4 },
    { title: r`Intégrale de $\frac{1}{x\ln x}$ sur $[\mathrm{e};\mathrm{e}^2]$`, prompt: r`Sachant que $\int_{\mathrm{e}}^{\mathrm{e}^2}\frac{1}{x\ln x}\,\mathrm{d}x=\ln k$, quelle est la valeur de $k$ ?`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 4 },
  ],
  "tle-integration-p5-s2": [
    { title: r`Intégrale de $2x\mathrm{e}^{x^2}$`, prompt: r`Sachant que $\int_0^1 2x\mathrm{e}^{x^2}\,\mathrm{d}x=\mathrm{e}-a$, quelle est la valeur de $a$ ?`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 1 },
    { title: r`Primitive de $u'\mathrm{e}^u$`, prompt: r`Une primitive sur un intervalle $I$ de $u'\mathrm{e}^u$ est :`, type: "qcm", options: [r`$\mathrm{e}^{u'}$`, r`$\mathrm{e}^{u}$`, r`$u\mathrm{e}^{u}$`, r`$u'\mathrm{e}^{u}$`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Dérivée de $\mathrm{e}^u$`, prompt: r`A-t-on $(\mathrm{e}^u)'=u'\mathrm{e}^u$ pour toute fonction $u$ dérivable ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 1 },
    { title: r`Dérivée de $\mathrm{e}^{x^2+x}$ en $0$`, prompt: r`Soit $F$ définie sur $\mathbb{R}$ par $F(x)=\mathrm{e}^{x^2+x}$. Quelle est la valeur de $F'(0)$ ?`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 1 },
    { title: r`Dérivée de $\mathrm{e}^{x^2}$`, prompt: r`La dérivée de la fonction $x\mapsto\mathrm{e}^{x^2}$ est :`, type: "qcm", options: [r`$\mathrm{e}^{2x}$`, r`$x^2\mathrm{e}^{x^2}$`, r`$2x\mathrm{e}^{x^2}$`, r`$2x\mathrm{e}^{2x}$`], answer: { type: "qcm", correct: [2] }, difficulty: 1 },
    { title: r`Intégrale de $x\mathrm{e}^{x^2}$ sur $[-1;1]$`, prompt: r`Quelle est la valeur de $\int_{-1}^1 x\mathrm{e}^{x^2}\,\mathrm{d}x$ ?`, type: "numeric", answer: { type: "numeric", value: 0 }, difficulty: 2 },
    { title: r`Primitive de $2x\mathrm{e}^{x^2}$`, prompt: r`Sur $\mathbb{R}$, une primitive de $2x\mathrm{e}^{x^2}$ est :`, type: "qcm", options: [r`$\mathrm{e}^{x^2}$`, r`$\mathrm{e}^{2x}$`, r`$x^2\mathrm{e}^{x^2}$`, r`$2\mathrm{e}^{x^2}$`], answer: { type: "qcm", correct: [0] }, difficulty: 2 },
    { title: r`Intégrale de $2x\mathrm{e}^{x^2}$ sur $[0;1]$`, prompt: r`A-t-on $\int_0^1 2x\mathrm{e}^{x^2}\,\mathrm{d}x=\mathrm{e}-1$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 2 },
    { title: r`Propriétés de la forme $u'\mathrm{e}^u$`, prompt: r`Cocher les affirmations vraies sur la forme $u'\mathrm{e}^u$.`, type: "multi", options: [r`une primitive de $u'\mathrm{e}^u$ est $\mathrm{e}^u$`, r`la dérivée de $\mathrm{e}^u$ est $u'\mathrm{e}^u$`, r`$\int_0^1 2x\mathrm{e}^{x^2}\,\mathrm{d}x=\mathrm{e}-1$`, r`une primitive de $\mathrm{e}^{x^2}$ est $2x\mathrm{e}^{x^2}$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 2 },
    { title: r`Primitive de $(2x+1)\mathrm{e}^{x^2+x}$`, prompt: r`Sur $\mathbb{R}$, une primitive de $(2x+1)\mathrm{e}^{x^2+x}$ est :`, type: "qcm", options: [r`$\mathrm{e}^{2x+1}$`, r`$(2x+1)\mathrm{e}^{x^2+x}$`, r`$\mathrm{e}^{(x^2+x)^2}$`, r`$\mathrm{e}^{x^2+x}$`], answer: { type: "qcm", correct: [3] }, difficulty: 2 },
    { title: r`Intégrale de $(2x+2)\mathrm{e}^{x^2+2x}$`, prompt: r`Sachant que $\int_0^1 (2x+2)\mathrm{e}^{x^2+2x}\,\mathrm{d}x=\mathrm{e}^a-1$, quelle est la valeur de $a$ ?`, type: "numeric", answer: { type: "numeric", value: 3 }, difficulty: 3 },
    { title: r`Primitive de $x\mathrm{e}^{x^2}$`, prompt: r`Sur $\mathbb{R}$, une primitive de $x\mathrm{e}^{x^2}$ est :`, type: "qcm", options: [r`$2\mathrm{e}^{x^2}$`, r`$\mathrm{e}^{x^2}$`, r`$\frac12\mathrm{e}^{x^2}$`, r`$x^2\mathrm{e}^{x^2}$`], answer: { type: "qcm", correct: [2] }, difficulty: 3 },
    { title: r`Intégrale de $(2x+1)\mathrm{e}^{x^2+x}$ sur $[0;1]$`, prompt: r`A-t-on $\int_0^1 (2x+1)\mathrm{e}^{x^2+x}\,\mathrm{d}x=\mathrm{e}^2-1$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 3 },
    { title: r`Calculs de primitives et d'intégrales avec $\mathrm{e}^u$`, prompt: r`Cocher les égalités vraies.`, type: "multi", options: [r`la dérivée de $\mathrm{e}^{x^2+x}$ est $(2x+1)\mathrm{e}^{x^2+x}$`, r`une primitive de $x\mathrm{e}^{x^2}$ sur $\mathbb{R}$ est $\frac12\mathrm{e}^{x^2}$`, r`$\int_0^1 (2x+1)\mathrm{e}^{x^2+x}\,\mathrm{d}x=\mathrm{e}^2-1$`, r`une primitive de $\mathrm{e}^{x^2}$ sur $\mathbb{R}$ est $2x\mathrm{e}^{x^2}$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 3 },
    { title: r`Intégrale de $(2x-1)\mathrm{e}^{x^2-x+3}$`, prompt: r`Quelle est la valeur de $\int_0^1 (2x-1)\mathrm{e}^{x^2-x+3}\,\mathrm{d}x$ ?`, type: "numeric", answer: { type: "numeric", value: 0 }, difficulty: 3 },
    { title: r`Intégrale de $(2x+1)\mathrm{e}^{x^2+x-2}$`, prompt: r`Sachant que $\int_0^1 (2x+1)\mathrm{e}^{x^2+x-2}\,\mathrm{d}x=1-\mathrm{e}^{-k}$, quelle est la valeur de $k$ ?`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 4 },
    { title: r`Primitive de $-2x\mathrm{e}^{-x^2}$`, prompt: r`Sur $\mathbb{R}$, une primitive de $-2x\mathrm{e}^{-x^2}$ est :`, type: "qcm", options: [r`$-\mathrm{e}^{-x^2}$`, r`$\mathrm{e}^{-x^2}$`, r`$-\frac12\mathrm{e}^{-x^2}$`, r`$\frac12\mathrm{e}^{-x^2}$`], answer: { type: "qcm", correct: [1] }, difficulty: 4 },
    { title: r`Intégrale de $2x\mathrm{e}^{x^2-1}$ sur $[1;2]$`, prompt: r`A-t-on $\int_1^2 2x\mathrm{e}^{x^2-1}\,\mathrm{d}x=\mathrm{e}^3-1$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 4 },
    { title: r`Synthèse sur la forme $u'\mathrm{e}^u$`, prompt: r`Cocher les affirmations vraies sur la forme $u'\mathrm{e}^u$.`, type: "multi", options: [r`une primitive de $u'\mathrm{e}^u$ est $\mathrm{e}^u$`, r`$\int_0^1 (2x+2)\mathrm{e}^{x^2+2x}\,\mathrm{d}x=\mathrm{e}^3-1$`, r`$\int_{-1}^1 x\mathrm{e}^{x^2}\,\mathrm{d}x=0$`, r`une primitive de $x\mathrm{e}^{x^2}$ sur $\mathbb{R}$ est $2x\mathrm{e}^{x^2}$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 4 },
    { title: r`Limite de $\frac{\mathrm{e}^{x^2+2x}-1}{x}$ en $0$`, prompt: r`Quelle est la valeur de $\lim_{x\to0}\frac{\mathrm{e}^{x^2+2x}-1}{x}$ ?`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 4 },
  ],
  "tle-integration-p5-s3": [
    { title: r`Intégrale de $\frac{1}{\sqrt{x+1}}$ sur $[0;3]$`, prompt: r`Quelle est la valeur de $\int_0^3\frac{1}{\sqrt{x+1}}\,\mathrm{d}x$ ?`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 1 },
    { title: r`Primitive de $\frac{u'}{2\sqrt{u}}$`, prompt: r`Si $u>0$ sur un intervalle $I$, une primitive de $\frac{u'}{2\sqrt{u}}$ sur $I$ est :`, type: "qcm", options: [r`$\frac{\sqrt{u}}{2}$`, r`$\sqrt{u}$`, r`$2\sqrt{u}$`, r`$\frac{1}{\sqrt{u}}$`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Dérivée de $\sqrt{u}$`, prompt: r`A-t-on $(\sqrt{u})'=\frac{u'}{2\sqrt{u}}$ sur tout intervalle où $u>0$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 1 },
    { title: r`Intégrale de $\frac{1}{2\sqrt{x+1}}$ sur $[0;3]$`, prompt: r`Quelle est la valeur de $\int_0^3\frac{1}{2\sqrt{x+1}}\,\mathrm{d}x$ ?`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 1 },
    { title: r`Dérivée de $\sqrt{u}$`, prompt: r`Si $u>0$ sur un intervalle $I$, la dérivée de $\sqrt{u}$ est :`, type: "qcm", options: [r`$\frac{u'}{\sqrt{u}}$`, r`$\frac{1}{2\sqrt{u}}$`, r`$\frac{u'}{2\sqrt{u}}$`, r`$2u'\sqrt{u}$`], answer: { type: "qcm", correct: [2] }, difficulty: 1 },
    { title: r`Intégrale de $\frac{x}{\sqrt{x^2+9}}$ sur $[0;4]$`, prompt: r`Quelle est la valeur de $\int_0^4\frac{x}{\sqrt{x^2+9}}\,\mathrm{d}x$ ?`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 2 },
    { title: r`Primitive de $\frac{1}{\sqrt{x}}$`, prompt: r`Sur $]0;+\infty[$, une primitive de $\frac{1}{\sqrt{x}}$ est :`, type: "qcm", options: [r`$2\sqrt{x}$`, r`$\frac{1}{2\sqrt{x}}$`, r`$\sqrt{x}$`, r`$-\frac{1}{2x\sqrt{x}}$`], answer: { type: "qcm", correct: [0] }, difficulty: 2 },
    { title: r`Intégrale de $\frac{1}{2\sqrt{x}}$ sur $[1;4]$`, prompt: r`A-t-on $\int_1^4\frac{1}{2\sqrt{x}}\,\mathrm{d}x=1$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 2 },
    { title: r`Propriétés de la forme $\frac{u'}{2\sqrt{u}}$`, prompt: r`Cocher les affirmations vraies sur la forme $\frac{u'}{2\sqrt{u}}$.`, type: "multi", options: [r`si $u>0$ sur $I$, une primitive de $\frac{u'}{2\sqrt{u}}$ sur $I$ est $\sqrt{u}$`, r`si $u>0$ sur $I$, une primitive de $\frac{u'}{\sqrt{u}}$ sur $I$ est $2\sqrt{u}$`, r`la dérivée de $\sqrt{u}$ est $\frac{u'}{2\sqrt{u}}$`, r`sur $]0;+\infty[$, une primitive de $\frac{1}{\sqrt{x}}$ est $\frac{1}{2\sqrt{x}}$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 2 },
    { title: r`Primitive de $\frac{x}{\sqrt{x^2+1}}$`, prompt: r`Sur $\mathbb{R}$, une primitive de $\frac{x}{\sqrt{x^2+1}}$ est :`, type: "qcm", options: [r`$\frac{1}{\sqrt{x^2+1}}$`, r`$2\sqrt{x^2+1}$`, r`$\frac12\sqrt{x^2+1}$`, r`$\sqrt{x^2+1}$`], answer: { type: "qcm", correct: [3] }, difficulty: 2 },
    { title: r`Intégrale de $\frac{x}{\sqrt{x^2+1}}$ sur $[0;\frac34]$`, prompt: r`Quelle est la valeur de $\int_0^{3/4}\frac{x}{\sqrt{x^2+1}}\,\mathrm{d}x$ ?`, type: "numeric", answer: { type: "numeric", value: 0.25 }, difficulty: 3 },
    { title: r`Primitive de $\frac{1}{2\sqrt{x+1}}$`, prompt: r`Sur $]-1;+\infty[$, une primitive de $\frac{1}{2\sqrt{x+1}}$ est :`, type: "qcm", options: [r`$\frac{1}{\sqrt{x+1}}$`, r`$2\sqrt{x+1}$`, r`$\sqrt{x+1}$`, r`$\frac12\sqrt{x+1}$`], answer: { type: "qcm", correct: [2] }, difficulty: 3 },
    { title: r`Intégrale de $\frac{1}{\sqrt{2x-1}}$ sur $[1;5]$`, prompt: r`A-t-on $\int_1^5\frac{1}{\sqrt{2x-1}}\,\mathrm{d}x=2$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 3 },
    { title: r`Calculs de primitives et d'intégrales avec $\sqrt{u}$`, prompt: r`Cocher les égalités vraies.`, type: "multi", options: [r`la dérivée de $\sqrt{x^2+1}$ est $\frac{x}{\sqrt{x^2+1}}$`, r`sur $]-1;+\infty[$, une primitive de $\frac{1}{\sqrt{x+1}}$ est $2\sqrt{x+1}$`, r`$\int_1^4\frac{1}{2\sqrt{x}}\,\mathrm{d}x=1$`, r`sur $\mathbb{R}$, une primitive de $\frac{x}{\sqrt{x^2+9}}$ est $2\sqrt{x^2+9}$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 3 },
    { title: r`Intégrale de $\frac{2}{\sqrt{4x+1}}$ sur $[0;2]$`, prompt: r`Quelle est la valeur de $\int_0^2\frac{2}{\sqrt{4x+1}}\,\mathrm{d}x$ ?`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 3 },
    { title: r`Intégrale de $\frac{x}{\sqrt{x^2+4}}$ sur $[0;\frac32]$`, prompt: r`Quelle est la valeur de $\int_0^{3/2}\frac{x}{\sqrt{x^2+4}}\,\mathrm{d}x$ ?`, type: "numeric", answer: { type: "numeric", value: 0.5 }, difficulty: 4 },
    { title: r`Primitive de $\frac{2x+1}{2\sqrt{x^2+x+1}}$`, prompt: r`Sur $\mathbb{R}$, une primitive de $\frac{2x+1}{2\sqrt{x^2+x+1}}$ est :`, type: "qcm", options: [r`$\frac{1}{\sqrt{x^2+x+1}}$`, r`$\sqrt{x^2+x+1}$`, r`$2\sqrt{x^2+x+1}$`, r`$(2x+1)\sqrt{x^2+x+1}$`], answer: { type: "qcm", correct: [1] }, difficulty: 4 },
    { title: r`Intégrale de $\frac{x}{\sqrt{25-x^2}}$ sur $[0;3]$`, prompt: r`A-t-on $\int_0^3\frac{x}{\sqrt{25-x^2}}\,\mathrm{d}x=1$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 4 },
    { title: r`Synthèse sur la forme $\frac{u'}{2\sqrt{u}}$`, prompt: r`Cocher les affirmations vraies sur la forme $\frac{u'}{2\sqrt{u}}$.`, type: "multi", options: [r`pour $u>0$ sur $I$, on a $(\sqrt{u})'=\frac{u'}{2\sqrt{u}}$`, r`$\int_0^3\frac{1}{\sqrt{x+1}}\,\mathrm{d}x=2$`, r`$\int_0^3\frac{x}{\sqrt{25-x^2}}\,\mathrm{d}x=1$`, r`sur $]0;+\infty[$, une primitive de $\frac{1}{\sqrt{x}}$ est $-\frac{1}{2x\sqrt{x}}$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 4 },
    { title: r`Paramètre dans une intégrale avec $\sqrt{u}$`, prompt: r`Soit $a>0$. Sachant que $\int_0^a\frac{x}{\sqrt{x^2+9}}\,\mathrm{d}x=2$, quelle est la valeur de $a$ ?`, type: "numeric", answer: { type: "numeric", value: 4 }, difficulty: 4 },
  ],
  "tle-integration-p5-s4": [
    { title: r`Intégrale de $\frac{1}{x^2}$ sur $[1;2]$`, prompt: r`Quelle est la valeur de $\int_1^2\frac{1}{x^2}\,\mathrm{d}x$ ?`, type: "numeric", answer: { type: "numeric", value: 0.5 }, difficulty: 1 },
    { title: r`Primitive de $\frac{u'}{u^2}$`, prompt: r`Si $u$ ne s'annule pas sur un intervalle $I$, une primitive de $\frac{u'}{u^2}$ sur $I$ est :`, type: "qcm", options: [r`$\frac{1}{u}$`, r`$-\frac{1}{u}$`, r`$-\frac{2}{u^3}$`, r`$\ln|u|$`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Dérivée de $-\frac{1}{u}$`, prompt: r`A-t-on $(-\frac{1}{u})'=\frac{u'}{u^2}$ sur tout intervalle où $u$ ne s'annule pas ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 1 },
    { title: r`Intégrale de $\frac{2x}{(x^2+1)^2}$ sur $[0;1]$`, prompt: r`Quelle est la valeur de $\int_0^1\frac{2x}{(x^2+1)^2}\,\mathrm{d}x$ ?`, type: "numeric", answer: { type: "numeric", value: 0.5 }, difficulty: 1 },
    { title: r`Dérivée de $-\frac{1}{u}$`, prompt: r`Si $u$ ne s'annule pas sur un intervalle $I$, la dérivée de $-\frac{1}{u}$ est :`, type: "qcm", options: [r`$-\frac{u'}{u^2}$`, r`$\frac{1}{u^2}$`, r`$\frac{u'}{u^2}$`, r`$-\frac{2u'}{u^3}$`], answer: { type: "qcm", correct: [2] }, difficulty: 1 },
    { title: r`Intégrale de $\frac{x}{(x^2+1)^2}$ sur $[-1;1]$`, prompt: r`Quelle est la valeur de $\int_{-1}^1\frac{x}{(x^2+1)^2}\,\mathrm{d}x$ ?`, type: "numeric", answer: { type: "numeric", value: 0 }, difficulty: 2 },
    { title: r`Primitive de $\frac{1}{x^2}$`, prompt: r`Sur $]0;+\infty[$, une primitive de $\frac{1}{x^2}$ est :`, type: "qcm", options: [r`$-\frac{1}{x}$`, r`$\frac{1}{x}$`, r`$-\frac{2}{x^3}$`, r`$\ln x$`], answer: { type: "qcm", correct: [0] }, difficulty: 2 },
    { title: r`Intégrale de $\frac{4}{(4x+1)^2}$ sur $[0;1]$`, prompt: r`A-t-on $\int_0^1\frac{4}{(4x+1)^2}\,\mathrm{d}x=\frac45$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 2 },
    { title: r`Propriétés de la forme $\frac{u'}{u^2}$`, prompt: r`Cocher les affirmations vraies sur la forme $\frac{u'}{u^2}$.`, type: "multi", options: [r`si $u$ ne s'annule pas sur $I$, une primitive de $\frac{u'}{u^2}$ sur $I$ est $-\frac{1}{u}$`, r`sur un intervalle où $u$ ne s'annule pas, $(-\frac{1}{u})'=\frac{u'}{u^2}$`, r`$\int_1^2\frac{2x}{(x^2+1)^2}\,\mathrm{d}x=\frac{3}{10}$`, r`sur $]0;+\infty[$, une primitive de $\frac{1}{x^2}$ est $\frac{1}{x}$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 2 },
    { title: r`Primitive de $\frac{2x}{(x^2+1)^2}$`, prompt: r`Sur $\mathbb{R}$, une primitive de $\frac{2x}{(x^2+1)^2}$ est :`, type: "qcm", options: [r`$\frac{1}{x^2+1}$`, r`$-\frac{2}{x^2+1}$`, r`$\ln(x^2+1)$`, r`$-\frac{1}{x^2+1}$`], answer: { type: "qcm", correct: [3] }, difficulty: 2 },
    { title: r`Intégrale de $\frac{3x^2}{(x^3+1)^2}$ sur $[0;1]$`, prompt: r`Quelle est la valeur de $\int_0^1\frac{3x^2}{(x^3+1)^2}\,\mathrm{d}x$ ?`, type: "numeric", answer: { type: "numeric", value: 0.5 }, difficulty: 3 },
    { title: r`Primitive de $\frac{x}{(x^2+1)^2}$`, prompt: r`Sur $\mathbb{R}$, une primitive de $\frac{x}{(x^2+1)^2}$ est :`, type: "qcm", options: [r`$-\frac{1}{x^2+1}$`, r`$-\frac{2}{x^2+1}$`, r`$-\frac{1}{2(x^2+1)}$`, r`$\frac{1}{2(x^2+1)}$`], answer: { type: "qcm", correct: [2] }, difficulty: 3 },
    { title: r`Intégrale de $\frac{x}{(x^2+1)^2}$ sur $[0;1]$`, prompt: r`A-t-on $\int_0^1\frac{x}{(x^2+1)^2}\,\mathrm{d}x=\frac14$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 3 },
    { title: r`Calculs de primitives et d'intégrales avec $\frac{u'}{u^2}$`, prompt: r`Cocher les égalités vraies.`, type: "multi", options: [r`sur $\mathbb{R}$, une primitive de $\frac{x}{(x^2+1)^2}$ est $-\frac{1}{2(x^2+1)}$`, r`$\int_0^1\frac{3x^2}{(x^3+1)^2}\,\mathrm{d}x=\frac12$`, r`$\int_0^1\frac{4}{(4x+1)^2}\,\mathrm{d}x=\frac45$`, r`sur $\mathbb{R}$, une primitive de $\frac{2x+1}{(x^2+x+1)^2}$ est $\frac{1}{x^2+x+1}$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 3 },
    { title: r`Intégrale de $\frac{2x}{(x^2+4)^2}$ sur $[0;2]$`, prompt: r`Quelle est la valeur de $\int_0^2\frac{2x}{(x^2+4)^2}\,\mathrm{d}x$ ?`, type: "numeric", answer: { type: "numeric", value: 0.125 }, difficulty: 3 },
    { title: r`Intégrale de $\frac{x}{(x^2+1)^2}$ sur $[1;2]$`, prompt: r`Quelle est la valeur de $\int_1^2\frac{x}{(x^2+1)^2}\,\mathrm{d}x$ ?`, type: "numeric", answer: { type: "numeric", value: 0.15 }, difficulty: 4 },
    { title: r`Primitive de $\frac{2x+1}{(x^2+x+1)^2}$`, prompt: r`Sur $\mathbb{R}$, une primitive de $\frac{2x+1}{(x^2+x+1)^2}$ est :`, type: "qcm", options: [r`$\frac{1}{x^2+x+1}$`, r`$-\frac{1}{x^2+x+1}$`, r`$-\frac{2}{x^2+x+1}$`, r`$\ln(x^2+x+1)$`], answer: { type: "qcm", correct: [1] }, difficulty: 4 },
    { title: r`Intégrale de $\frac{x}{(x^2+4)^2}$ sur $[0;2]$`, prompt: r`A-t-on $\int_0^2\frac{x}{(x^2+4)^2}\,\mathrm{d}x=\frac{1}{16}$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 4 },
    { title: r`Synthèse sur la forme $\frac{u'}{u^2}$`, prompt: r`Cocher les affirmations vraies sur la forme $\frac{u'}{u^2}$.`, type: "multi", options: [r`sur un intervalle où $u$ ne s'annule pas, $(-\frac{1}{u})'=\frac{u'}{u^2}$`, r`$\int_0^1\frac{x}{(x^2+1)^2}\,\mathrm{d}x=\frac14$`, r`$\int_0^1\frac{4x^3}{(x^4+1)^2}\,\mathrm{d}x=\frac12$`, r`sur un intervalle où $u$ ne s'annule pas, une primitive de $\frac{u'}{u^2}$ est $\frac{1}{u}$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 4 },
    { title: r`Paramètre dans une intégrale avec $\frac{u'}{u^2}$`, prompt: r`Soit $a>0$. Sachant que $\int_0^a\frac{2x}{(x^2+1)^2}\,\mathrm{d}x=\frac45$, quelle est la valeur de $a$ ?`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 4 },
  ],
  "tle-integration-p5-s5": [
    { title: r`Dérivée d'un produit de primitives en $1$`, prompt: r`Soit $F(x)=\frac{x^2}{2}$ et $G(x)=\frac{x^4}{4}$. Quelle est la valeur de $(FG)'(1)$ ?`, type: "numeric", answer: { type: "numeric", value: 0.75 }, difficulty: 1 },
    { title: r`Dérivée du produit $FG$`, prompt: r`Si $F$ est une primitive de $f$ et $G$ une primitive de $g$, la dérivée de $FG$ est :`, type: "qcm", options: [r`$f'g'$`, r`$fg$`, r`$fG+Fg$`, r`$f+g$`], answer: { type: "qcm", correct: [2] }, difficulty: 1 },
    { title: r`Produit de dérivées`, prompt: r`A-t-on $(FG)'=F'G'$ pour toutes fonctions dérivables $F$ et $G$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["non"] }, difficulty: 1 },
    { title: r`Dérivée d'un produit de primitives en $1$`, prompt: r`Soit $F(x)=\frac{x^2}{2}$ et $G(x)=\frac{x^2}{2}$. Quelle est la valeur de $(FG)'(1)$ ?`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 1 },
    { title: r`Dérivée de $\frac{x^2}{2}\times\frac{x^3}{3}$`, prompt: r`Le produit $x\mapsto\frac{x^2}{2}\times\frac{x^3}{3}=\frac{x^5}{6}$ a pour dérivée :`, type: "qcm", options: [r`$\frac56 x^4$`, r`$x^3$`, r`$\frac{x^5}{6}$`, r`$\frac52 x^3$`], answer: { type: "qcm", correct: [0] }, difficulty: 1 },
    { title: r`Dérivée d'un produit de primitives en $0$`, prompt: r`Soit $F$ une primitive de $f$ et $G$ une primitive de $g$. On suppose $F(0)=1$, $G(0)=2$, $f(0)=3$ et $g(0)=5$. Quelle est la valeur de $(FG)'(0)$ ?`, type: "numeric", answer: { type: "numeric", value: 11 }, difficulty: 2 },
    { title: r`Pourquoi le produit de primitives échoue`, prompt: r`Pourquoi $x\mapsto\frac{x^2}{2}\times\frac{x^3}{3}$ n'est-elle pas une primitive de $x\mapsto x^3$ ?`, type: "qcm", options: [r`parce que sa dérivée vaut $\frac56 x^4$ et non $x^3$`, r`parce que sa dérivée vaut $x^3$`, r`parce qu'elle n'est pas dérivable sur $\mathbb{R}$`, r`parce que $x^3$ n'a pas de primitive`], answer: { type: "qcm", correct: [0] }, difficulty: 2 },
    { title: r`Dérivée de $\frac{x^2}{2}\times\frac{x^3}{3}$`, prompt: r`A-t-on $(\frac{x^2}{2}\times\frac{x^3}{3})'=x^3$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["non"] }, difficulty: 2 },
    { title: r`Propriétés du produit de primitives`, prompt: r`Cocher les affirmations vraies sur le produit de primitives.`, type: "multi", options: [r`si $F$ est une primitive de $f$ et $G$ une primitive de $g$, alors $(FG)'=fG+Fg$`, r`le produit des primitives $\frac{x^2}{2}$ de $x$ et $\frac{x^3}{3}$ de $x^2$ a pour dérivée $\frac56 x^4$`, r`le produit des primitives $\frac{x^2}{2}$ de $x$ et $\frac{x^3}{3}$ de $x^2$ n'est pas une primitive de $x^3$`, r`le produit des primitives d'un produit est toujours une primitive du produit`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 2 },
    { title: r`Primitive de $x(x^2+1)^2$`, prompt: r`Une primitive sur $\mathbb{R}$ de $x(x^2+1)^2$ est :`, type: "qcm", options: [r`$\frac{x^2}{2}\times\frac{(x^2+1)^3}{3}$`, r`$\frac{(x^2+1)^3}{3}$`, r`$\frac{(x^2+1)^2}{2}$`, r`$\frac{(x^2+1)^3}{6}$`], answer: { type: "qcm", correct: [3] }, difficulty: 2 },
    { title: r`Intégrale de $x(x^2+1)^2$ sur $[0;1]$`, prompt: r`Sachant que $\int_0^1 x(x^2+1)^2\,\mathrm{d}x=\frac{a}{6}$, quelle est la valeur de l'entier $a$ ?`, type: "numeric", answer: { type: "numeric", value: 7 }, difficulty: 3 },
    { title: r`Primitive de $\frac{1}{x}$ sur $]-\infty;0[$`, prompt: r`Sur $]-\infty;0[$, une primitive de $\frac{1}{x}$ est :`, type: "qcm", options: [r`$\ln x$`, r`$\ln(-x)$`, r`$-\ln x$`, r`$-\ln(-x)$`], answer: { type: "qcm", correct: [1] }, difficulty: 3 },
    { title: r`Intégrale de $\frac{1}{x}$ sur $[-2;-1]$`, prompt: r`A-t-on $\int_{-2}^{-1}\frac{1}{x}\,\mathrm{d}x=\ln\frac12$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 3 },
    { title: r`Piège du signe et produit de primitives`, prompt: r`Cocher les affirmations vraies.`, type: "multi", options: [r`sur $]-\infty;0[$, une primitive de $\frac{1}{x}$ est $\ln(-x)$`, r`sur $]-\infty;0[$, $\ln x$ n'est pas défini`, r`pour intégrer $x(x^2+1)^2$, on fait apparaître $u'$ : $x(x^2+1)^2=\frac12u'u^2$ avec $u=x^2+1$`, r`une primitive de $x(x^2+1)^2$ est le produit $\frac{x^2}{2}\times\frac{(x^2+1)^3}{3}$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 3 },
    { title: r`Primitive de $x(x^2+1)^3$ nulle en $0$`, prompt: r`Soit $F$ la primitive sur $\mathbb{R}$ de $f(x)=x(x^2+1)^3$ telle que $F(0)=0$. Quelle est la valeur de $F(1)$ ?`, type: "numeric", answer: { type: "numeric", value: 1.875 }, difficulty: 3 },
    { title: r`Dérivée d'un produit de primitives en $1$`, prompt: r`Soit $F$ une primitive de $f$ et $G$ une primitive de $g$ sur $\mathbb{R}$. On suppose $F(1)=2$, $G(1)=-1$, $f(1)=4$ et $g(1)=3$. Quelle est la valeur de $(FG)'(1)$ ?`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 4 },
    { title: r`Reconnaître une affirmation vraie`, prompt: r`Soit $u$ une fonction dérivable et ne s'annulant pas sur un intervalle $I$. Laquelle de ces affirmations est vraie ?`, type: "qcm", options: [r`une primitive de $\frac{u'}{u}$ sur $I$ est toujours $\ln u$`, r`une primitive de $u'u^n$ est $u^{n+1}$`, r`une primitive de $\frac{u'}{u^2}$ est $\frac{1}{u}$`, r`si $u<0$ sur $I$, une primitive de $\frac{u'}{u}$ est $\ln(-u)$`], answer: { type: "qcm", correct: [3] }, difficulty: 4 },
    { title: r`Intégrale de $\frac{2x}{x^2+1}$ sur $[-1;0]$`, prompt: r`A-t-on $\int_{-1}^0\frac{2x}{x^2+1}\,\mathrm{d}x=\ln\frac12$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 4 },
    { title: r`Synthèse sur le contre-exemple`, prompt: r`Cocher les affirmations vraies.`, type: "multi", options: [r`si $F$ est une primitive de $f$ et $G$ une primitive de $g$, alors $(FG)'=fG+Fg$`, r`le produit d'une primitive de $x$ et d'une primitive de $x^2$ n'est pas une primitive de $x^3$`, r`sur $]-\infty;0[$, une primitive de $\frac{1}{x}$ est $\ln(-x)$`, r`pour tout entier $n\in\mathbb{N}$, $u^{n+1}$ est une primitive de $u'u^n$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 4 },
    { title: r`Primitive de $x(x^2+1)^2$ en $\sqrt3$`, prompt: r`Soit $F$ la primitive sur $\mathbb{R}$ de $f(x)=x(x^2+1)^2$ telle que $F(0)=0$. Quelle est la valeur de $F(\sqrt3)$ ?`, type: "numeric", answer: { type: "numeric", value: 10.5 }, difficulty: 4 },
  ],
  "tle-integration-p6-s0": [
    { title: r`Unité d'aire dans un repère orthogonal`, prompt: r`Dans un repère orthogonal, l'unité d'aire est :`, type: "qcm", options: [r`l'aire d'un rectangle de côtés les unités graduées sur les deux axes`, r`la longueur d'un segment unité sur l'axe des abscisses`, r`l'aire d'un disque de rayon $1$`, r`la longueur d'un segment unité sur l'axe des ordonnées`], answer: { type: "qcm", correct: [0] }, difficulty: 1 },
    { title: r`Aire sous une fonction constante`, prompt: r`Dans un repère orthogonal, combien vaut l'aire sous la courbe de $f(x)=2$ sur $[0,3]$ ?`, type: "numeric", answer: { type: "numeric", value: 6 }, difficulty: 1 },
    { title: r`Aire sous la droite $y=x$`, prompt: r`Dans un repère orthogonal, l'aire sous la courbe de $f(x)=x$ sur $[0,2]$ vaut :`, type: "qcm", options: [r`$4$ u.a.`, r`$2$ u.a.`, r`$1$ u.a.`, r`$8$ u.a.`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Définition de l'unité d'aire`, prompt: r`Vrai ou faux : dans un repère orthogonal, l'unité d'aire est l'aire du rectangle de côtés les unités graduées sur les deux axes, soit $1$ u.a. Répondre vrai ou faux.`, type: "short", answer: { type: "short", accepted: ["vrai"] }, difficulty: 1 },
    { title: r`Aire sous une constante sur $[1,5]$`, prompt: r`Combien vaut l'aire sous la courbe de $f(x)=3$ sur $[1,5]$ ?`, type: "numeric", answer: { type: "numeric", value: 12 }, difficulty: 1 },
    { title: r`Aire sous une parabole`, prompt: r`Dans un repère orthogonal, l'aire sous la courbe de $f(x)=x^2$ sur $[0,3]$ vaut :`, type: "qcm", options: [r`$27$ u.a.`, r`$3$ u.a.`, r`$9$ u.a.`, r`$6$ u.a.`], answer: { type: "qcm", correct: [2] }, difficulty: 2 },
    { title: r`Aire sous $f(x)=2x$`, prompt: r`Combien vaut l'aire sous la courbe de $f(x)=2x$ sur $[0,4]$ ?`, type: "numeric", answer: { type: "numeric", value: 16 }, difficulty: 2 },
    { title: r`Aire sous une parabole tournée vers le bas`, prompt: r`L'aire entre la courbe de $f(x)=-x^2$, l'axe des abscisses et les droites d'équation $x=0$ et $x=2$ vaut :`, type: "qcm", options: [r`$-\frac{8}{3}$ u.a.`, r`$\frac{8}{3}$ u.a.`, r`$\frac{4}{3}$ u.a.`, r`$8$ u.a.`], answer: { type: "qcm", correct: [1] }, difficulty: 2 },
    { title: r`Aire et signe de la fonction`, prompt: r`Vrai ou faux : l'aire entre la courbe de $f$ et l'axe des abscisses sur $[a,b]$ vaut toujours $\int_a^b f(x)\,dx$, même si $f$ change de signe. Répondre vrai ou faux.`, type: "short", answer: { type: "short", accepted: ["faux"] }, difficulty: 2 },
    { title: r`Aire sous l'hyperbole`, prompt: r`Dans un repère orthogonal, combien vaut l'aire sous la courbe de $f(x)=\frac{1}{x}$ sur $[1,e]$ ?`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 2 },
    { title: r`Aire sous $x^2+1$`, prompt: r`L'aire sous la courbe de $f(x)=x^2+1$ sur $[0,2]$ vaut :`, type: "qcm", options: [r`$\frac{8}{3}$ u.a.`, r`$\frac{10}{3}$ u.a.`, r`$\frac{14}{3}$ u.a.`, r`$2$ u.a.`], answer: { type: "qcm", correct: [2] }, difficulty: 3 },
    { title: r`Aire sous $6x(1-x)$`, prompt: r`Combien vaut l'aire sous la courbe de $f(x)=6x(1-x)$ sur $[0,1]$ ?`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 3 },
    { title: r`Aire entre deux courbes sur $[0,1]$`, prompt: r`Sur $[0,1]$, l'aire du domaine compris entre les courbes de $y=x$ et de $y=x^2$ vaut :`, type: "qcm", options: [r`$\frac{1}{3}$ u.a.`, r`$\frac{1}{2}$ u.a.`, r`$\frac{1}{12}$ u.a.`, r`$\frac{1}{6}$ u.a.`], answer: { type: "qcm", correct: [3] }, difficulty: 3 },
    { title: r`Fonction négative et aire`, prompt: r`Vrai ou faux : si $f\le0$ sur $[a,b]$, l'aire entre la courbe de $f$ et l'axe des abscisses vaut $-\int_a^b f(x)\,dx$. Répondre vrai ou faux.`, type: "short", answer: { type: "short", accepted: ["vrai"] }, difficulty: 3 },
    { title: r`Formules d'aire sous une courbe`, prompt: r`Parmi les affirmations suivantes, lesquelles sont vraies ? (Plusieurs réponses possibles.)`, type: "multi", options: [r`Si $f\ge0$ sur $[a,b]$, l'aire vaut $\int_a^b f(x)\,dx$.`, r`Si $f\le0$ sur $[a,b]$, l'aire vaut $-\int_a^b f(x)\,dx$.`, r`En général, l'aire entre la courbe et l'axe des abscisses vaut $\int_a^b \lvert f(x)\rvert\,dx$.`, r`L'aire entre la courbe et l'axe des abscisses peut être négative.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 3 },
    { title: r`Aire entre $y=x^2$ et $y=2x$`, prompt: r`Sur $[0,2]$, l'aire du domaine compris entre les courbes de $y=x^2$ et de $y=2x$ vaut :`, type: "qcm", options: [r`$\frac{4}{3}$ u.a.`, r`$\frac{8}{3}$ u.a.`, r`$\frac{2}{3}$ u.a.`, r`$4$ u.a.`], answer: { type: "qcm", correct: [0] }, difficulty: 4 },
    { title: r`Aire sous $x^3$`, prompt: r`Combien vaut l'aire sous la courbe de $f(x)=x^3$ sur $[0,2]$ ?`, type: "numeric", answer: { type: "numeric", value: 4 }, difficulty: 4 },
    { title: r`Aire sous une droite négative`, prompt: r`L'aire entre la courbe de $f(x)=-x$, l'axe des abscisses et les droites d'équation $x=0$ et $x=3$ vaut :`, type: "qcm", options: [r`$\frac{9}{2}$ u.a.`, r`$-\frac{9}{2}$ u.a.`, r`$9$ u.a.`, r`$\frac{3}{2}$ u.a.`], answer: { type: "qcm", correct: [0] }, difficulty: 4 },
    { title: r`Vérification d'aires usuelles`, prompt: r`Parmi les affirmations suivantes, lesquelles sont vraies ? (Plusieurs réponses possibles.)`, type: "multi", options: [r`L'aire sous la courbe de $f(x)=2$ sur $[0,3]$ vaut $6$ u.a.`, r`L'aire sous la courbe de $f(x)=x$ sur $[0,2]$ vaut $2$ u.a.`, r`L'aire sous la courbe de $f(x)=x^2$ sur $[0,2]$ vaut $\frac{8}{3}$ u.a.`, r`L'aire sous la courbe de $f(x)=3$ sur $[1,5]$ vaut $15$ u.a.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 4 },
    { title: r`Synthèse sur les unités d'aire`, prompt: r`Parmi les affirmations suivantes, lesquelles sont vraies ? (Plusieurs réponses possibles.)`, type: "multi", options: [r`Dans un repère orthogonal, l'unité d'aire est l'aire d'un rectangle de côtés les unités graduées sur les deux axes.`, r`L'aire sous la courbe de $f(x)=x^2$ sur $[0,3]$ vaut $9$ u.a.`, r`L'aire entre les courbes de $y=x$ et $y=x^2$ sur $[0,1]$ vaut $\frac{1}{6}$ u.a.`, r`Une aire peut être négative si la courbe passe sous l'axe des abscisses.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 4 },
  ],
  "tle-integration-p6-s1": [
    { title: r`Interprétation de l'intégrale pour $f\ge0$`, prompt: r`Si $f\ge0$ sur $[a,b]$, l'intégrale $\int_a^b f(x)\,dx$ représente :`, type: "qcm", options: [r`l'aire sous la courbe, exprimée en unités d'aire`, r`une aire algébrique nécessairement négative`, r`la pente moyenne de la courbe`, r`la dérivée de $f$ sur $[a,b]$`], answer: { type: "qcm", correct: [0] }, difficulty: 1 },
    { title: r`Intégrale de $x$ sur $[0,2]$`, prompt: r`Combien vaut $\int_0^2 x\,dx$ ?`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 1 },
    { title: r`Intégrale de $x$ sur $[-1,1]$`, prompt: r`Combien vaut $\int_{-1}^1 x\,dx$ ?`, type: "qcm", options: [r`$1$`, r`$0$`, r`$2$`, r`$-1$`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Signe de l'intégrale d'une fonction négative`, prompt: r`Vrai ou faux : si $f(x)\le0$ sur $[a,b]$, alors $\int_a^b f(x)\,dx\le0$. Répondre vrai ou faux.`, type: "short", answer: { type: "short", accepted: ["vrai"] }, difficulty: 1 },
    { title: r`Intégrale de $2x$ sur $[0,3]$`, prompt: r`Combien vaut $\int_0^3 2x\,dx$ ?`, type: "numeric", answer: { type: "numeric", value: 9 }, difficulty: 1 },
    { title: r`Intégrale de $\sin x$ sur $[0,2\pi]$`, prompt: r`Combien vaut $\int_0^{2\pi} \sin x\,dx$ ?`, type: "qcm", options: [r`$0$`, r`$2$`, r`$-2$`, r`$4$`], answer: { type: "qcm", correct: [0] }, difficulty: 2 },
    { title: r`Intégrale de $x-3$ sur $[0,2]$`, prompt: r`Combien vaut $\int_0^2 (x-3)\,dx$ ?`, type: "numeric", answer: { type: "numeric", value: -4 }, difficulty: 2 },
    { title: r`Intégrale de $\sin x$ sur $[0,\pi]$`, prompt: r`Combien vaut $\int_0^{\pi} \sin x\,dx$ ?`, type: "qcm", options: [r`$0$`, r`$2$`, r`$-2$`, r`$\pi$`], answer: { type: "qcm", correct: [1] }, difficulty: 2 },
    { title: r`Intégrale et aire sur $[0,2\pi]$`, prompt: r`Vrai ou faux : sur $[0,2\pi]$, l'intégrale $\int_0^{2\pi} \sin x\,dx$ est égale à l'aire géométrique entre la sinusoïde et l'axe des abscisses. Répondre vrai ou faux.`, type: "short", answer: { type: "short", accepted: ["faux"] }, difficulty: 2 },
    { title: r`Intégrale de $1-x$ sur $[0,1]$`, prompt: r`Combien vaut $\int_0^1 (1-x)\,dx$ ?`, type: "numeric", answer: { type: "numeric", value: 0.5 }, difficulty: 2 },
    { title: r`Intégrale de $x^3$ sur $[-2,2]$`, prompt: r`Combien vaut $\int_{-2}^2 x^3\,dx$ ?`, type: "qcm", options: [r`$4$`, r`$8$`, r`$0$`, r`$-8$`], answer: { type: "qcm", correct: [2] }, difficulty: 3 },
    { title: r`Intégrale de $\lvert x-1\rvert$ sur $[0,2]$`, prompt: r`Combien vaut $\int_0^2 \lvert x-1\rvert\,dx$ ?`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 3 },
    { title: r`Intégrale de $\lvert x\rvert$ sur $[-1,1]$`, prompt: r`Combien vaut $\int_{-1}^1 \lvert x\rvert\,dx$ ?`, type: "qcm", options: [r`$0$`, r`$\frac{1}{2}$`, r`$1$`, r`$2$`], answer: { type: "qcm", correct: [2] }, difficulty: 3 },
    { title: r`Annulation de l'intégrale algébrique`, prompt: r`Vrai ou faux : une fonction qui change de signe, comme $x\mapsto \sin x$ sur $[0,2\pi]$, peut avoir une intégrale algébrique nulle alors que son aire géométrique est strictement positive. Répondre vrai ou faux.`, type: "short", answer: { type: "short", accepted: ["vrai"] }, difficulty: 3 },
    { title: r`Intégrale algébrique et valeur absolue`, prompt: r`Parmi les affirmations suivantes, lesquelles sont vraies ? (Plusieurs réponses possibles.)`, type: "multi", options: [r`Si $f$ change de signe, $\int_a^b f(x)\,dx$ peut être strictement inférieure à $\int_a^b \lvert f(x)\rvert\,dx$.`, r`L'aire géométrique entre la courbe et l'axe des abscisses vaut $\int_a^b \lvert f(x)\rvert\,dx$.`, r`L'intégrale algébrique $\int_a^b f(x)\,dx$ est toujours positive.`, r`$\int_0^{2\pi} \sin x\,dx=0$.`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 3 },
    { title: r`Intégrale nulle d'une fonction impaire`, prompt: r`Combien vaut $\int_{-1}^1 (x^3+x)\,dx$ ?`, type: "qcm", options: [r`$2$`, r`$-2$`, r`$\frac{1}{2}$`, r`$0$`], answer: { type: "qcm", correct: [3] }, difficulty: 4 },
    { title: r`Intégrale de $\lvert x-2\rvert$ sur $[0,4]$`, prompt: r`Combien vaut $\int_0^4 \lvert x-2\rvert\,dx$ ?`, type: "numeric", answer: { type: "numeric", value: 4 }, difficulty: 4 },
    { title: r`Intégrale de $x$ sur $[-1,2]$`, prompt: r`Combien vaut $\int_{-1}^2 x\,dx$ ?`, type: "qcm", options: [r`$2$`, r`$\frac{3}{2}$`, r`$\frac{1}{2}$`, r`$3$`], answer: { type: "qcm", correct: [1] }, difficulty: 4 },
    { title: r`Comparaison intégrale et aire`, prompt: r`Parmi les affirmations suivantes, lesquelles sont vraies ? (Plusieurs réponses possibles.)`, type: "multi", options: [r`$\int_0^3 (x^2-2x)\,dx=0$.`, r`$\int_0^3 \lvert x^2-2x\rvert\,dx>0$.`, r`$\int_{-1}^2 x\,dx=\frac{3}{2}$.`, r`L'aire géométrique sous la courbe de $x^2-2x$ sur $[0,3]$ est nulle.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 4 },
    { title: r`Synthèse sur la sinusoïde`, prompt: r`Parmi les affirmations suivantes, lesquelles sont vraies ? (Plusieurs réponses possibles.)`, type: "multi", options: [r`$\int_0^{2\pi} \sin x\,dx=0$.`, r`L'aire géométrique entre la sinusoïde et l'axe des abscisses sur $[0,2\pi]$ vaut $4$.`, r`Chaque arche de la sinusoïde sur un intervalle de longueur $\pi$ a une aire égale à $2$.`, r`$\int_0^{\pi} \sin x\,dx=0$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 4 },
  ],
  "tle-integration-p6-s2": [
    { title: r`Première étape entre deux courbes`, prompt: r`Pour calculer l'aire du domaine compris entre les courbes de $f$ et de $g$, la première étape est :`, type: "qcm", options: [r`résoudre l'équation $f(x)=g(x)$ pour trouver les abscisses d'intersection`, r`calculer uniquement $f(0)$ et $g(0)$`, r`intégrer directement $f(x)+g(x)$ sur tout l'intervalle`, r`dériver la fonction $f-g$`], answer: { type: "qcm", correct: [0] }, difficulty: 1 },
    { title: r`Aire entre $y=x+1$ et $y=1$`, prompt: r`Combien vaut l'aire du domaine compris entre les courbes de $y=x+1$ et de $y=1$ pour $0\le x\le2$ ?`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 1 },
    { title: r`Comparer $x$ et $x^2$ sur $[0,1]$`, prompt: r`Sur $[0,1]$, quelle courbe est située au-dessus de l'autre entre $y=x$ et $y=x^2$ ?`, type: "qcm", options: [r`la courbe de $y=x^2$`, r`la courbe de $y=x$`, r`elles coïncident sur tout $[0,1]$`, r`aucune comparaison n'est possible`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Ordre des courbes et aire`, prompt: r`Vrai ou faux : pour calculer l'aire entre les courbes de $f$ et de $g$, il suffit d'intégrer $f(x)-g(x)$ sur $[a,b]$ sans se préoccuper de leur ordre. Répondre vrai ou faux.`, type: "short", answer: { type: "short", accepted: ["faux"] }, difficulty: 1 },
    { title: r`Aire entre deux droites horizontales`, prompt: r`Combien vaut l'aire du domaine compris entre $y=3$ et $y=1$ pour $0\le x\le4$ ?`, type: "numeric", answer: { type: "numeric", value: 8 }, difficulty: 1 },
    { title: r`Intersections de $y=x^2$ et $y=x$`, prompt: r`Quelles sont les abscisses des points d'intersection des courbes de $y=x^2$ et de $y=x$ ?`, type: "qcm", options: [r`$x=1$ seulement`, r`$x=0$ seulement`, r`$x=0$ et $x=1$`, r`$x=-1$ et $x=0$`], answer: { type: "qcm", correct: [2] }, difficulty: 2 },
    { title: r`Aire entre $y=x+2$ et $y=x^2$`, prompt: r`Combien vaut l'aire du domaine compris entre les courbes de $y=x+2$ et de $y=x^2$ ?`, type: "numeric", answer: { type: "numeric", value: 4.5 }, difficulty: 2 },
    { title: r`Aire entre $y=x^2$ et $y=2x$`, prompt: r`Sur $[0,2]$, l'aire du domaine compris entre les courbes de $y=x^2$ et de $y=2x$ vaut :`, type: "qcm", options: [r`$\frac{8}{3}$ u.a.`, r`$\frac{2}{3}$ u.a.`, r`$4$ u.a.`, r`$\frac{4}{3}$ u.a.`], answer: { type: "qcm", correct: [3] }, difficulty: 2 },
    { title: r`Principe du découpage`, prompt: r`Vrai ou faux : sur chaque sous-intervalle où l'ordre des courbes de $f$ et de $g$ est fixe, l'aire entre elles s'obtient en intégrant la courbe du dessus moins celle du dessous. Répondre vrai ou faux.`, type: "short", answer: { type: "short", accepted: ["vrai"] }, difficulty: 2 },
    { title: r`Aire entre $y=2-x$ et $y=x$`, prompt: r`Combien vaut l'aire du domaine compris entre les courbes de $y=2-x$ et de $y=x$ pour $0\le x\le1$ ?`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 2 },
    { title: r`Aire entre $y=x^2$ et $y=x+2$`, prompt: r`L'aire du domaine compris entre les courbes de $y=x^2$ et de $y=x+2$ vaut :`, type: "qcm", options: [r`$\frac{3}{2}$ u.a.`, r`$\frac{9}{2}$ u.a.`, r`$9$ u.a.`, r`$6$ u.a.`], answer: { type: "qcm", correct: [1] }, difficulty: 3 },
    { title: r`Aire entre $y=x^3$ et $y=x$ sur $[0,1]$`, prompt: r`Combien vaut l'aire du domaine compris entre les courbes de $y=x^3$ et de $y=x$ sur $[0,1]$ ?`, type: "numeric", answer: { type: "numeric", value: 0.25 }, difficulty: 3 },
    { title: r`Aire entre $y=x$ et $y=x^3$ sur $[-1,1]$`, prompt: r`L'aire du domaine compris entre les courbes de $y=x$ et de $y=x^3$ sur $[-1,1]$ vaut :`, type: "qcm", options: [r`$\frac{1}{4}$ u.a.`, r`$0$ u.a.`, r`$1$ u.a.`, r`$\frac{1}{2}$ u.a.`], answer: { type: "qcm", correct: [3] }, difficulty: 3 },
    { title: r`Découpage aux intersections`, prompt: r`Vrai ou faux : si les courbes de $f$ et de $g$ se croisent à l'intérieur de $[a,b]$, il faut découper l'intervalle aux abscisses d'intersection pour calculer l'aire entre elles. Répondre vrai ou faux.`, type: "short", answer: { type: "short", accepted: ["vrai"] }, difficulty: 3 },
    { title: r`Méthode pour deux courbes`, prompt: r`Parmi les affirmations suivantes, lesquelles sont vraies ? (Plusieurs réponses possibles.)`, type: "multi", options: [r`On résout l'équation $f(x)=g(x)$ pour trouver les abscisses d'intersection.`, r`On étudie le signe de $g(x)-f(x)$ sur chaque sous-intervalle.`, r`On intègre la différence positive sur chaque sous-intervalle.`, r`On peut intégrer $f(x)-g(x)$ sans valeur absolue même si l'ordre des courbes change.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 3 },
    { title: r`Aire entre $y=x^2$ et $y=2-x$`, prompt: r`L'aire du domaine compris entre les courbes de $y=x^2$ et de $y=2-x$ vaut :`, type: "qcm", options: [r`$\frac{7}{2}$ u.a.`, r`$3$ u.a.`, r`$\frac{9}{2}$ u.a.`, r`$6$ u.a.`], answer: { type: "qcm", correct: [2] }, difficulty: 4 },
    { title: r`Aire entre $y=x^3$ et $y=x$ sur $[-1,1]$ : valeur`, prompt: r`Combien vaut l'aire du domaine compris entre les courbes de $y=x^3$ et de $y=x$ sur $[-1,1]$ ?`, type: "numeric", answer: { type: "numeric", value: 0.5 }, difficulty: 4 },
    { title: r`Aire entre $y=x$ et $y=x^2$ sur $[0,2]$`, prompt: r`L'aire du domaine compris entre les courbes de $y=x$ et de $y=x^2$ sur $[0,2]$ vaut :`, type: "qcm", options: [r`$\frac{1}{6}$ u.a.`, r`$\frac{5}{6}$ u.a.`, r`$1$ u.a.`, r`$2$ u.a.`], answer: { type: "qcm", correct: [2] }, difficulty: 4 },
    { title: r`Aire entre $y=x$ et $y=x^2$ sur $[0,2]$ : méthode`, prompt: r`Parmi les affirmations suivantes, lesquelles sont vraies ? (Plusieurs réponses possibles.)`, type: "multi", options: [r`Les courbes de $y=x$ et de $y=x^2$ se coupent en $x=0$ et $x=1$ sur $[0,2]$.`, r`Sur $[1,2]$, on a $x^2\ge x$.`, r`L'aire totale entre les deux courbes sur $[0,2]$ vaut $1$ u.a.`, r`L'aire vaut $\int_0^2 (x-x^2)\,dx$ sans découpage.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 4 },
    { title: r`Synthèse sur l'aire entre deux courbes`, prompt: r`Parmi les affirmations suivantes, lesquelles sont vraies ? (Plusieurs réponses possibles.)`, type: "multi", options: [r`L'aire du domaine compris entre deux courbes est toujours positive ou nulle.`, r`Sur chaque sous-intervalle, on intègre la courbe du dessus moins celle du dessous.`, r`Pour $y=2x$ et $y=x^2$ sur $[0,2]$, l'aire vaut $\frac{4}{3}$ u.a.`, r`Il suffit de calculer $f(a)-g(a)$ pour obtenir l'aire totale.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 4 },
  ],
  "tle-integration-p7-s0": [
    { title: r`Définition de la valeur moyenne`, prompt: r`Soit $f$ continue sur $[a,b]$ avec $a<b$. La valeur moyenne de $f$ sur $[a,b]$ est :`, type: "qcm", options: [r`$\frac{1}{b-a}\int_a^b f(x)\,dx$`, r`$\int_a^b f(x)\,dx$`, r`$(b-a)\int_a^b f(x)\,dx$`, r`$\frac{f(a)+f(b)}{2}$`], answer: { type: "qcm", correct: [0] }, difficulty: 1 },
    { title: r`Moyenne d'une fonction constante`, prompt: r`Combien vaut la valeur moyenne de $f(x)=3$ sur $[0,4]$ ?`, type: "numeric", answer: { type: "numeric", value: 3 }, difficulty: 1 },
    { title: r`Moyenne de $x$ sur $[0,2]$`, prompt: r`La valeur moyenne de $f(x)=x$ sur $[0,2]$ vaut :`, type: "qcm", options: [r`$2$`, r`$1$`, r`$4$`, r`$\frac{1}{2}$`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Cas d'une fonction constante`, prompt: r`Vrai ou faux : si $f(x)=k$ pour tout $x\in[a,b]$, alors la valeur moyenne de $f$ sur $[a,b]$ vaut $k$. Répondre vrai ou faux.`, type: "short", answer: { type: "short", accepted: ["vrai"] }, difficulty: 1 },
    { title: r`Moyenne de $2x$ sur $[0,2]$`, prompt: r`Combien vaut la valeur moyenne de $f(x)=2x$ sur $[0,2]$ ?`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 1 },
    { title: r`Moyenne de $x^2$ sur $[0,3]$`, prompt: r`La valeur moyenne de $f(x)=x^2$ sur $[0,3]$ vaut :`, type: "qcm", options: [r`$9$`, r`$6$`, r`$3$`, r`$1$`], answer: { type: "qcm", correct: [2] }, difficulty: 2 },
    { title: r`Moyenne de $2x+1$ sur $[0,2]$`, prompt: r`Combien vaut la valeur moyenne de $f(x)=2x+1$ sur $[0,2]$ ?`, type: "numeric", answer: { type: "numeric", value: 3 }, difficulty: 2 },
    { title: r`Moyenne de $e^x$ sur $[0,1]$`, prompt: r`La valeur moyenne de $f(x)=e^x$ sur $[0,1]$ vaut :`, type: "qcm", options: [r`$e$`, r`$e-1$`, r`$1$`, r`$e+1$`], answer: { type: "qcm", correct: [1] }, difficulty: 2 },
    { title: r`Moyenne de $x$ sur $[0,4]$`, prompt: r`Vrai ou faux : la valeur moyenne de $f(x)=x$ sur $[0,4]$ vaut $2$. Répondre vrai ou faux.`, type: "short", answer: { type: "short", accepted: ["vrai"] }, difficulty: 2 },
    { title: r`Moyenne de $3x^2$ sur $[0,1]$`, prompt: r`Combien vaut la valeur moyenne de $f(x)=3x^2$ sur $[0,1]$ ?`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 2 },
    { title: r`Moyenne de $x$ sur $[1,3]$`, prompt: r`La valeur moyenne de $f(x)=x$ sur $[1,3]$ vaut :`, type: "qcm", options: [r`$1$`, r`$3$`, r`$2$`, r`$4$`], answer: { type: "qcm", correct: [2] }, difficulty: 3 },
    { title: r`Moyenne de $2x+3$ sur $[1,3]$`, prompt: r`Combien vaut la valeur moyenne de $f(x)=2x+3$ sur $[1,3]$ ?`, type: "numeric", answer: { type: "numeric", value: 7 }, difficulty: 3 },
    { title: r`Moyenne de $x^2$ sur $[-1,1]$`, prompt: r`La valeur moyenne de $f(x)=x^2$ sur $[-1,1]$ vaut :`, type: "qcm", options: [r`$\frac{2}{3}$`, r`$0$`, r`$\frac{1}{3}$`, r`$1$`], answer: { type: "qcm", correct: [2] }, difficulty: 3 },
    { title: r`Parité et valeur moyenne`, prompt: r`Vrai ou faux : la valeur moyenne de $f(x)=x^2$ sur $[-1,1]$ est nulle parce que $f$ est paire. Répondre vrai ou faux.`, type: "short", answer: { type: "short", accepted: ["faux"] }, difficulty: 3 },
    { title: r`Propriétés de la valeur moyenne`, prompt: r`Parmi les affirmations suivantes, lesquelles sont vraies ? (Plusieurs réponses possibles.)`, type: "multi", options: [r`Pour $f$ continue sur $[a,b]$ avec $a<b$, $\mu=\frac{1}{b-a}\int_a^b f(x)\,dx$.`, r`Si $f$ est constante égale à $k$, alors $\mu=k$.`, r`La valeur moyenne de $f(x)=x$ sur $[0,2]$ vaut $1$.`, r`La valeur moyenne de $f(x)=x^2$ sur $[0,1]$ vaut $\frac{1}{2}$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 3 },
    { title: r`Moyenne de $x^3$ sur $[-1,1]$`, prompt: r`La valeur moyenne de $f(x)=x^3$ sur $[-1,1]$ vaut :`, type: "qcm", options: [r`$\frac{1}{4}$`, r`$\frac{1}{2}$`, r`$1$`, r`$0$`], answer: { type: "qcm", correct: [3] }, difficulty: 4 },
    { title: r`Moyenne de $x^3$ sur $[0,2]$`, prompt: r`Combien vaut la valeur moyenne de $f(x)=x^3$ sur $[0,2]$ ?`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 4 },
    { title: r`Moyenne de $x^2-1$ sur $[0,2]$`, prompt: r`La valeur moyenne de $f(x)=x^2-1$ sur $[0,2]$ vaut :`, type: "qcm", options: [r`$\frac{2}{3}$`, r`$\frac{1}{2}$`, r`$\frac{1}{3}$`, r`$0$`], answer: { type: "qcm", correct: [2] }, difficulty: 4 },
    { title: r`Valeurs moyennes usuelles`, prompt: r`Parmi les affirmations suivantes, lesquelles sont vraies ? (Plusieurs réponses possibles.)`, type: "multi", options: [r`La valeur moyenne de $f(x)=2$ sur $[0,4]$ vaut $2$.`, r`La valeur moyenne de $f(x)=x$ sur $[0,4]$ vaut $2$.`, r`La valeur moyenne de $f(x)=x^3$ sur $[-1,1]$ vaut $0$.`, r`La valeur moyenne de $f(x)=x^2$ sur $[0,1]$ vaut $\frac{1}{2}$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 4 },
    { title: r`Synthèse sur la valeur moyenne`, prompt: r`Parmi les affirmations suivantes, lesquelles sont vraies ? (Plusieurs réponses possibles.)`, type: "multi", options: [r`Si $f$ est continue sur $[a,b]$, sa valeur moyenne est comprise entre le minimum et le maximum de $f$ sur $[a,b]$.`, r`Si $f$ est continue sur $[a,b]$, il existe $c\in[a,b]$ tel que $f(c)=\mu$.`, r`La valeur moyenne de $f(x)=e^x$ sur $[0,1]$ vaut $e-1$.`, r`La valeur moyenne de $f$ sur $[a,b]$ dépend du choix de la primitive utilisée.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 4 },
  ],
  "tle-integration-p7-s1": [
    { title: r`Interprétation géométrique de $\mu$`, prompt: r`La valeur moyenne $\mu$ de $f$ sur $[a,b]$ s'interprète comme :`, type: "qcm", options: [r`la hauteur du rectangle de base $[a,b]$ ayant la même aire que le domaine sous la courbe`, r`la largeur du rectangle ayant la même aire que ce domaine`, r`l'aire totale du domaine sous la courbe`, r`la pente de la tangente à la courbe en $a$`], answer: { type: "qcm", correct: [0] }, difficulty: 1 },
    { title: r`Moyenne de $2x$ sur $[0,2]$`, prompt: r`Combien vaut la valeur moyenne de $f(x)=2x$ sur $[0,2]$ ?`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 1 },
    { title: r`Aire du rectangle équivalent`, prompt: r`Si $\mu$ est la valeur moyenne de $f$ sur $[a,b]$, l'aire du rectangle de base $[a,b]$ et de hauteur $\mu$ vaut :`, type: "qcm", options: [r`$\frac{\mu}{b-a}$`, r`$f(b)-f(a)$`, r`$\int_a^b f(x)\,dx$`, r`$\mu(b-a)^2$`], answer: { type: "qcm", correct: [2] }, difficulty: 1 },
    { title: r`Rectangle de même aire`, prompt: r`Vrai ou faux : la valeur moyenne $\mu$ est la hauteur du rectangle de base $[a,b]$ ayant la même aire que le domaine sous la courbe. Répondre vrai ou faux.`, type: "short", answer: { type: "short", accepted: ["vrai"] }, difficulty: 1 },
    { title: r`Moyenne d'une constante sur $[0,5]$`, prompt: r`Combien vaut la valeur moyenne de $f(x)=4$ sur $[0,5]$ ?`, type: "numeric", answer: { type: "numeric", value: 4 }, difficulty: 1 },
    { title: r`Moyenne de $x$ sur $[0,4]$`, prompt: r`La valeur moyenne de $f(x)=x$ sur $[0,4]$ vaut :`, type: "qcm", options: [r`$1$`, r`$4$`, r`$2$`, r`$8$`], answer: { type: "qcm", correct: [2] }, difficulty: 2 },
    { title: r`Moyenne de $x+1$ sur $[0,2]$`, prompt: r`Combien vaut la valeur moyenne de $f(x)=x+1$ sur $[0,2]$ ?`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 2 },
    { title: r`Moyenne de $e^x$ sur $[0,1]$`, prompt: r`La valeur moyenne de $f(x)=e^x$ sur $[0,1]$ vaut :`, type: "qcm", options: [r`$e$`, r`$e-1$`, r`$1$`, r`$e+1$`], answer: { type: "qcm", correct: [1] }, difficulty: 2 },
    { title: r`Moyenne d'une fonction affine`, prompt: r`Vrai ou faux : pour une fonction affine $f$ sur $[a,b]$, sa valeur moyenne sur $[a,b]$ est égale à $\frac{f(a)+f(b)}{2}$. Répondre vrai ou faux.`, type: "short", answer: { type: "short", accepted: ["vrai"] }, difficulty: 2 },
    { title: r`Moyenne de $3x+1$ sur $[0,2]$`, prompt: r`Combien vaut la valeur moyenne de $f(x)=3x+1$ sur $[0,2]$ ?`, type: "numeric", answer: { type: "numeric", value: 4 }, difficulty: 2 },
    { title: r`Moyenne de $\frac{1}{x}$ sur $[1,e]$`, prompt: r`La valeur moyenne de $f(x)=\frac{1}{x}$ sur $[1,e]$ vaut :`, type: "qcm", options: [r`$e-1$`, r`$\frac{1}{e-1}$`, r`$1$`, r`$\frac{1}{e}$`], answer: { type: "qcm", correct: [1] }, difficulty: 3 },
    { title: r`Moyenne de $x^2$ sur $[0,3]$`, prompt: r`Combien vaut la valeur moyenne de $f(x)=x^2$ sur $[0,3]$ ?`, type: "numeric", answer: { type: "numeric", value: 3 }, difficulty: 3 },
    { title: r`Moyenne de $x^2$ sur $[0,1]$`, prompt: r`La valeur moyenne de $f(x)=x^2$ sur $[0,1]$ vaut :`, type: "qcm", options: [r`$\frac{1}{2}$`, r`$\frac{1}{4}$`, r`$\frac{1}{3}$`, r`$1$`], answer: { type: "qcm", correct: [2] }, difficulty: 3 },
    { title: r`Moyenne des bornes pour $x^2$`, prompt: r`Vrai ou faux : la valeur moyenne de $f(x)=x^2$ sur $[0,1]$ est égale à la moyenne des valeurs aux bornes $\frac{f(0)+f(1)}{2}=\frac{1}{2}$. Répondre vrai ou faux.`, type: "short", answer: { type: "short", accepted: ["faux"] }, difficulty: 3 },
    { title: r`Interprétation de la valeur moyenne`, prompt: r`Parmi les affirmations suivantes, lesquelles sont vraies ? (Plusieurs réponses possibles.)`, type: "multi", options: [r`$\mu$ est la hauteur du rectangle de base $[a,b]$ ayant la même aire que le domaine sous la courbe.`, r`L'aire de ce rectangle vaut $\mu(b-a)$.`, r`Cette aire est aussi égale à $\int_a^b f(x)\,dx$.`, r`$\mu$ est toujours égale à $\frac{f(a)+f(b)}{2}$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 3 },
    { title: r`Moyenne de $x^3$ sur $[0,2]$`, prompt: r`La valeur moyenne de $f(x)=x^3$ sur $[0,2]$ vaut :`, type: "qcm", options: [r`$4$`, r`$1$`, r`$2$`, r`$\frac{8}{3}$`], answer: { type: "qcm", correct: [2] }, difficulty: 4 },
    { title: r`Moyenne de $x^2+1$ sur $[0,3]$`, prompt: r`Combien vaut la valeur moyenne de $f(x)=x^2+1$ sur $[0,3]$ ?`, type: "numeric", answer: { type: "numeric", value: 4 }, difficulty: 4 },
    { title: r`Moyenne de $e^{2x}$ sur $[0,\frac{1}{2}]$`, prompt: r`La valeur moyenne de $f(x)=e^{2x}$ sur $[0,\frac{1}{2}]$ vaut :`, type: "qcm", options: [r`$e$`, r`$\frac{e-1}{2}$`, r`$2e$`, r`$e-1$`], answer: { type: "qcm", correct: [3] }, difficulty: 4 },
    { title: r`Moyenne et moyenne des bornes`, prompt: r`Parmi les affirmations suivantes, lesquelles sont vraies ? (Plusieurs réponses possibles.)`, type: "multi", options: [r`Pour $f(x)=x^2$ sur $[0,1]$, $\mu=\frac{1}{3}$.`, r`Pour $f(x)=x^2$ sur $[0,1]$, $\frac{f(0)+f(1)}{2}=\frac{1}{2}$.`, r`Pour $f(x)=2x$ sur $[0,2]$, $\mu=2$.`, r`La valeur moyenne coïncide toujours avec la moyenne des valeurs aux bornes.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 4 },
    { title: r`Synthèse sur l'interprétation`, prompt: r`Parmi les affirmations suivantes, lesquelles sont vraies ? (Plusieurs réponses possibles.)`, type: "multi", options: [r`Le rectangle de base $[a,b]$ et de hauteur $\mu$ a pour aire $\mu(b-a)$.`, r`Ce rectangle a la même aire que le domaine sous la courbe de $f$ sur $[a,b]$.`, r`La valeur moyenne d'une fonction affine sur $[a,b]$ est la moyenne de ses valeurs aux bornes.`, r`La valeur moyenne de $f(x)=e^x$ sur $[0,1]$ vaut $e$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 4 },
  ],
  "tle-integration-p7-s2": [
    { title: r`Énoncé du théorème de la moyenne`, prompt: r`Soit $f$ continue sur $[a,b]$ avec $a<b$. Le théorème de la moyenne affirme qu'il existe $c\in[a,b]$ tel que :`, type: "qcm", options: [r`$f(c)=\frac{1}{b-a}\int_a^b f(x)\,dx$`, r`$f(c)=\int_a^b f(x)\,dx$`, r`$c=\frac{a+b}{2}$`, r`$f(c)=\frac{f(a)+f(b)}{2}$`], answer: { type: "qcm", correct: [0] }, difficulty: 1 },
    { title: r`Point $c$ pour $f(x)=2x$ sur $[0,2]$`, prompt: r`Pour $f(x)=2x$ sur $[0,2]$, combien vaut le réel $c\in[0,2]$ tel que $f(c)$ soit la valeur moyenne de $f$ ?`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 1 },
    { title: r`Point $c$ pour $f(x)=x$ sur $[0,4]$`, prompt: r`Pour $f(x)=x$ sur $[0,4]$, le réel $c$ tel que $f(c)=\mu$ vaut :`, type: "qcm", options: [r`$1$`, r`$4$`, r`$2$`, r`$3$`], answer: { type: "qcm", correct: [2] }, difficulty: 1 },
    { title: r`Existence d'un point d'égalité`, prompt: r`Vrai ou faux : le théorème de la moyenne assure l'existence d'au moins un réel $c\in[a,b]$ tel que $f(c)=\mu$. Répondre vrai ou faux.`, type: "short", answer: { type: "short", accepted: ["vrai"] }, difficulty: 1 },
    { title: r`Valeur moyenne d'une constante`, prompt: r`Si $f(x)=3$ sur $[1,5]$, combien vaut sa valeur moyenne $\mu$ ?`, type: "numeric", answer: { type: "numeric", value: 3 }, difficulty: 1 },
    { title: r`Hypothèse du théorème de la moyenne`, prompt: r`Quelle hypothèse sur $f$ est utilisée dans le théorème de la moyenne sur $[a,b]$ avec $a<b$ ?`, type: "qcm", options: [r`$f$ est continue sur $[a,b]$`, r`$f$ est strictement positive sur $[a,b]$`, r`$f$ est strictement croissante sur $[a,b]$`, r`$f$ est dérivable sur $\mathbb{R}$ tout entier`], answer: { type: "qcm", correct: [0] }, difficulty: 2 },
    { title: r`Point $c$ pour $f(x)=x^2$ sur $[0,3]$`, prompt: r`Pour $f(x)=x^2$ sur $[0,3]$, il existe $c>0$ tel que $f(c)=\mu$. Combien vaut $c^2$ ?`, type: "numeric", answer: { type: "numeric", value: 3 }, difficulty: 2 },
    { title: r`Point $c$ pour $e^x$ sur $[0,1]$`, prompt: r`Pour $f(x)=e^x$ sur $[0,1]$, le réel $c$ tel que $f(c)=\mu$ vaut :`, type: "qcm", options: [r`$e-1$`, r`$\ln(e-1)$`, r`$\ln e$`, r`$0$`], answer: { type: "qcm", correct: [1] }, difficulty: 2 },
    { title: r`Atteinte de la valeur moyenne`, prompt: r`Vrai ou faux : si $f$ est continue sur $[a,b]$, alors il existe $c\in[a,b]$ tel que $f(c)=\mu$, où $\mu$ est la valeur moyenne de $f$ sur $[a,b]$. Répondre vrai ou faux.`, type: "short", answer: { type: "short", accepted: ["vrai"] }, difficulty: 2 },
    { title: r`Point $c$ pour $f(x)=2x+1$ sur $[0,2]$`, prompt: r`Pour $f(x)=2x+1$ sur $[0,2]$, combien vaut le réel $c$ tel que $f(c)=\mu$ ?`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 2 },
    { title: r`Encadrement de $\mu$ dans la preuve`, prompt: r`Dans la démonstration du théorème de la moyenne, pourquoi a-t-on $m\le\mu\le M$ ?`, type: "qcm", options: [r`Parce que $\mu$ est toujours égal au maximum $M$.`, r`Parce que $\mu$ est toujours égal au minimum $m$.`, r`Parce que l'intégration conserve l'ordre : $m\le f(x)\le M$ donne $m\le\mu\le M$.`, r`Parce que $\mu$ est nécessairement égal à $f(a)$.`], answer: { type: "qcm", correct: [2] }, difficulty: 3 },
    { title: r`Point $c$ pour $f(x)=2x+4$ sur $[0,4]$`, prompt: r`Pour $f(x)=2x+4$ sur $[0,4]$, combien vaut le réel $c$ tel que $f(c)=\mu$ ?`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 3 },
    { title: r`Points $c$ pour $x^2$ sur $[-1,1]$`, prompt: r`Pour $f(x)=x^2$ sur $[-1,1]$, quels réels $c$ vérifient $f(c)=\mu$ ?`, type: "qcm", options: [r`$c=\frac{1}{\sqrt{3}}$ seulement`, r`$c=\frac{1}{\sqrt{3}}$ ou $c=-\frac{1}{\sqrt{3}}$`, r`$c=0$ seulement`, r`$c=1$ seulement`], answer: { type: "qcm", correct: [1] }, difficulty: 3 },
    { title: r`Milieu de l'intervalle`, prompt: r`Vrai ou faux : dans le théorème de la moyenne, le réel $c$ est toujours égal au milieu $\frac{a+b}{2}$ de l'intervalle $[a,b]$. Répondre vrai ou faux.`, type: "short", answer: { type: "short", accepted: ["faux"] }, difficulty: 3 },
    { title: r`Étapes de la démonstration`, prompt: r`Parmi les affirmations suivantes, lesquelles sont vraies ? (Plusieurs réponses possibles.)`, type: "multi", options: [r`Si $f$ est continue sur $[a,b]$, alors $f$ est bornée et atteint son minimum $m$ et son maximum $M$.`, r`On a $m\le f(x)\le M$ pour tout $x\in[a,b]$, donc $m\le\mu\le M$.`, r`D'après le théorème des valeurs intermédiaires, il existe $c\in[a,b]$ tel que $f(c)=\mu$.`, r`Le théorème de la moyenne exige que $f$ soit strictement croissante sur $[a,b]$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 3 },
    { title: r`Point $c$ pour $x^2$ sur $[0,3]$ : choix`, prompt: r`Pour $f(x)=x^2$ sur $[0,3]$, le réel $c\in[0,3]$ tel que $f(c)=\mu$ vaut :`, type: "qcm", options: [r`$\frac{3}{2}$`, r`$\sqrt{3}$`, r`$3$`, r`$9$`], answer: { type: "qcm", correct: [1] }, difficulty: 4 },
    { title: r`Valeur de $c^3$ pour $x^3$ sur $[0,2]$`, prompt: r`Pour $f(x)=x^3$ sur $[0,2]$, il existe $c\in[0,2]$ tel que $f(c)=\mu$. Combien vaut $c^3$ ?`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 4 },
    { title: r`Localisation de $c=\ln(e-1)$`, prompt: r`Pour $f(x)=e^x$ sur $[0,1]$, on a $c=\ln(e-1)$. Pourquoi $c\in[0,1]$ ?`, type: "qcm", options: [r`Parce que $e-1>0$ seulement.`, r`Parce que $e-1=1$.`, r`Parce que $\ln(e-1)=1$.`, r`Parce que $1<e-1<e$, donc $0<\ln(e-1)<1$.`], answer: { type: "qcm", correct: [3] }, difficulty: 4 },
    { title: r`Exemples d'application du théorème`, prompt: r`Parmi les affirmations suivantes, lesquelles sont vraies ? (Plusieurs réponses possibles.)`, type: "multi", options: [r`Pour $f(x)=x$ sur $[0,4]$, $c=2$ vérifie $f(c)=\mu$.`, r`Pour $f(x)=2x$ sur $[0,2]$, $c=1$ vérifie $f(c)=\mu$.`, r`Pour $f(x)=e^x$ sur $[0,1]$, $c=\ln(e-1)$ vérifie $f(c)=\mu$.`, r`Le théorème de la moyenne affirme que le réel $c$ est toujours unique.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 4 },
    { title: r`Synthèse sur le théorème de la moyenne`, prompt: r`Parmi les affirmations suivantes, lesquelles sont vraies ? (Plusieurs réponses possibles.)`, type: "multi", options: [r`Si $f$ est continue sur $[a,b]$, sa valeur moyenne est une valeur atteinte par $f$ sur $[a,b]$.`, r`Le théorème de la moyenne est une conséquence du théorème des valeurs intermédiaires.`, r`Pour $f(x)=x^2$ sur $[0,3]$, $c=\sqrt{3}$ vérifie $f(c)=\mu$.`, r`Le théorème de la moyenne s'applique à toute fonction sur $[a,b]$, même non continue.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 4 },
  ],
  "tle-integration-p8-s0": [
    { title: r`Formule de l'intégration par parties`, prompt: r`Soient $u$ et $v$ deux fonctions dérivables sur un intervalle contenant $[a,b]$, à dérivées continues. Laquelle de ces égalités est la formule d'intégration par parties ?`, type: "qcm", options: [r`$\left[u(x)v(x)\right]_a^b-\int_a^b u'(x)v(x)\,\mathrm{d}x$`, r`$\left[u(x)v(x)\right]_a^b+\int_a^b u'(x)v(x)\,\mathrm{d}x$`, r`$\left[u(x)v'(x)\right]_a^b-\int_a^b u'(x)v'(x)\,\mathrm{d}x$`, r`$\int_a^b u'(x)v(x)\,\mathrm{d}x-\left[u(x)v(x)\right]_a^b$, avec les bornes inversées`], answer: { type: "qcm", correct: [0] }, difficulty: 1 },
    { title: r`Rôle de $u$ dans la formule`, prompt: r`Dans la formule $\int_a^b u(x)v'(x)\,\mathrm{d}x=\left[u(x)v(x)\right]_a^b-\int_a^b u'(x)v(x)\,\mathrm{d}x$, laquelle des deux fonctions $u$ et $v'$ dérive-t-on ? Répondre par $u$ ou par $v'$.`, type: "short", answer: { type: "short", accepted: ["u"] }, difficulty: 1 },
    { title: r`Calcul d'un crochet`, prompt: r`Dans la formule d'intégration par parties, pour $u(x)=x$ et $v(x)=x^2$, que vaut $\left[u(x)v(x)\right]_0^1$ ?`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 1 },
    { title: r`Dérivée de $u(x)=\ln x$`, prompt: r`Pour appliquer une intégration par parties à $\int_1^{\mathrm{e}}\ln x\,\mathrm{d}x$, on pose $u(x)=\ln x$ et $v'(x)=1$. Donner l'expression de $u'(x)$.`, type: "expression", answer: { type: "expression", expected: "1/x", variable: "x" }, difficulty: 1 },
    { title: r`Dérivée du produit $uv$`, prompt: r`Dans la démonstration du théorème d'intégration par parties, quelle égalité utilise-t-on pour la dérivée du produit $uv$ ?`, type: "qcm", options: [r`$(uv)'=u'v'$`, r`$(uv)'=u'v-uv'$`, r`$(uv)'=u'v+uv'$`, r`La dérivée de $uv$ ne peut pas s'exprimer à l'aide de $u'$ et de $v'$`], answer: { type: "qcm", correct: [2] }, difficulty: 1 },
    { title: r`Étape clé de la démonstration`, prompt: r`Soient $u$ et $v$ dérivables sur un intervalle contenant $[a,b]$, à dérivées continues. Quelle égalité obtient-on en intégrant $(uv)'=u'v+uv'$ sur $[a,b]$ ?`, type: "qcm", options: [r`$\left[u(x)v(x)\right]_a^b=\int_a^b u'(x)v(x)\,\mathrm{d}x-\int_a^b u(x)v'(x)\,\mathrm{d}x$`, r`$\left[u(x)v(x)\right]_a^b=\int_a^b u'(x)v(x)\,\mathrm{d}x+\int_a^b u(x)v'(x)\,\mathrm{d}x$`, r`$\left[u(x)v(x)\right]_a^b=\int_a^b u(x)v(x)\,\mathrm{d}x$`, r`$\left[u(x)v(x)\right]_a^b=\left(\int_a^b u'(x)v(x)\,\mathrm{d}x\right)\left(\int_a^b u(x)v'(x)\,\mathrm{d}x\right)$`], answer: { type: "qcm", correct: [1] }, difficulty: 2 },
    { title: r`Intégrale de $x\sin x$ sur $\left[0,\dfrac{\pi}{2}\right]$`, prompt: r`Que vaut $\int_0^{\pi/2} x\sin x\,\mathrm{d}x$ ?`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 2 },
    { title: r`Hypothèses et conclusion du théorème`, prompt: r`Soient $u$ et $v$ deux fonctions dérivables sur un intervalle $I$ contenant $[a,b]$, à dérivées continues sur $I$. Lesquelles de ces affirmations sont vraies ?`, type: "multi", options: [r`La fonction $uv$ est dérivable sur $I$ et $(uv)'=u'v+uv'$.`, r`La fonction $uv$ admet une primitive sur $I$.`, r`On peut écrire $\int_a^b u(x)v'(x)\,\mathrm{d}x=\left[u(x)v(x)\right]_a^b-\int_a^b u'(x)v(x)\,\mathrm{d}x$.`, r`Les hypothèses garantissent que $u$ et $v$ sont strictement positives sur $I$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 2 },
    { title: r`Primitive de $v'(x)=x$`, prompt: r`Dans une intégration par parties, on pose $u(x)=\ln x$ et $v'(x)=x$. Donner une expression de $v(x)$ sous forme d'un polynôme.`, type: "expression", answer: { type: "expression", expected: "x^2/2", variable: "x" }, difficulty: 2 },
    { title: r`Obtenir $v$ à partir de $v'$`, prompt: r`Dans la mise en œuvre d'une intégration par parties, comment obtient-on $v$ à partir de $v'$ ?`, type: "qcm", options: [r`En dérivant $v'$ sur l'intervalle d'étude.`, r`En multipliant $v'$ par $u$ sur l'intervalle d'étude.`, r`En cherchant une primitive de $u$ sur l'intervalle d'étude.`, r`En cherchant une primitive de $v'$ sur l'intervalle d'étude.`], answer: { type: "qcm", correct: [3] }, difficulty: 2 },
    { title: r`Intégrande restante pour $x\ln x$`, prompt: r`Pour calculer $\int_1^{\mathrm{e}} x\ln x\,\mathrm{d}x$ par parties, on pose $u(x)=\ln x$ et $v'(x)=x$. Donner l'expression de l'intégrande restante $u'(x)v(x)$.`, type: "expression", answer: { type: "expression", expected: "x/2", variable: "x" }, difficulty: 3 },
    { title: r`Intégrale de $(x-\pi)\sin x$ sur $[0,\pi]$`, prompt: r`Que vaut $\dfrac{1}{\pi}\int_0^{\pi}(x-\pi)\sin x\,\mathrm{d}x$ ?`, type: "numeric", answer: { type: "numeric", value: -1 }, difficulty: 3 },
    { title: r`Évaluation du crochet`, prompt: r`Dans la formule $\int_a^b u(x)v'(x)\,\mathrm{d}x=\left[u(x)v(x)\right]_a^b-\int_a^b u'(x)v(x)\,\mathrm{d}x$, que vaut $\left[u(x)v(x)\right]_a^b$ ?`, type: "qcm", options: [r`$u(a)v(a)-u(b)v(b)$`, r`$u(b)v(b)-u(a)v(a)$`, r`$u(b)v'(b)-u(a)v'(a)$`, r`$u'(b)v(b)-u'(a)v(a)$`], answer: { type: "qcm", correct: [1] }, difficulty: 3 },
    { title: r`Égalités équivalentes à la formule`, prompt: r`Soient $u$ et $v$ dérivables sur un intervalle contenant $[a,b]$, à dérivées continues. Lesquelles de ces égalités sont vraies ?`, type: "multi", options: [r`$\int_a^b u'(x)v(x)\,\mathrm{d}x=\left[u(x)v(x)\right]_a^b-\int_a^b u(x)v'(x)\,\mathrm{d}x$`, r`$\int_a^b u'(x)v(x)\,\mathrm{d}x=\int_a^b u(x)v'(x)\,\mathrm{d}x-\left[u(x)v(x)\right]_a^b$`, r`$\int_a^b u(x)v'(x)\,\mathrm{d}x+\int_a^b u'(x)v(x)\,\mathrm{d}x=\left[u(x)v(x)\right]_a^b$`, r`$\int_a^b u(x)v'(x)\,\mathrm{d}x-\int_a^b u'(x)v(x)\,\mathrm{d}x=\left[u(x)v(x)\right]_a^b$`], answer: { type: "multi", correct: [0, 2] }, difficulty: 3 },
    { title: r`Signe de $u'v$ pour $x\sin x$`, prompt: r`Pour calculer $\int_0^{\pi/2} x\sin x\,\mathrm{d}x$ par parties, on pose $u(x)=x$ et $v'(x)=\sin x$, d'où $v(x)=-\cos x$. Donner l'expression de $u'(x)v(x)$.`, type: "expression", answer: { type: "expression", expected: "-cos(x)", variable: "x" }, difficulty: 3 },
    { title: r`Forme $a\pi+b$ de $\int_0^{\pi/2}x\cos x\,\mathrm{d}x$`, prompt: r`On pose $I=\int_0^{\pi/2}x\cos x\,\mathrm{d}x$. On écrit $I=a\pi+b$ avec $a$ et $b$ réels. Que vaut $a+b$ ?`, type: "numeric", answer: { type: "numeric", value: -0.5 }, difficulty: 4 },
    { title: r`Analyser un calcul par parties`, prompt: r`Un élève écrit $\int_0^{\pi/2}x\sin x\,\mathrm{d}x=\left[-x\cos x\right]_0^{\pi/2}+\int_0^{\pi/2}\cos x\,\mathrm{d}x=0+\left[\sin x\right]_0^{\pi/2}=1$. Laquelle de ces descriptions est exacte ?`, type: "qcm", options: [r`Il a posé $u(x)=x$ et $v'(x)=\sin x$, et son calcul est correct.`, r`Il a posé $u(x)=\sin x$ et $v'(x)=x$, et son calcul est correct.`, r`Il a oublié le signe moins devant la seconde intégrale, donc son calcul est faux.`, r`Il a oublié d'évaluer le crochet aux bornes, donc son calcul est faux.`], answer: { type: "qcm", correct: [0] }, difficulty: 4 },
    { title: r`Propriétés de la formule d'IPP`, prompt: r`Soient $u$ et $v$ dérivables sur un intervalle contenant $[a,b]$, à dérivées continues. Lesquelles de ces affirmations sont vraies ?`, type: "multi", options: [r`$\int_a^b u(x)v'(x)\,\mathrm{d}x=u(b)v(b)-u(a)v(a)-\int_a^b u'(x)v(x)\,\mathrm{d}x$`, r`$\int_a^b u(x)v'(x)\,\mathrm{d}x=u(b)v(b)-u(a)v(a)+\int_a^b u'(x)v(x)\,\mathrm{d}x$`, r`Pour $v'(x)=1$, le choix $v(x)=x$ convient et donne $\int_a^b u(x)\,\mathrm{d}x=\left[xu(x)\right]_a^b-\int_a^b xu'(x)\,\mathrm{d}x$.`, r`Pour $u(x)=1$, on a $u'(x)=0$ et $\int_a^b v'(x)\,\mathrm{d}x=\left[v(x)\right]_a^b$.`], answer: { type: "multi", correct: [0, 2, 3] }, difficulty: 4 },
    { title: r`Primitive du produit dérivé`, prompt: r`Dans la démonstration du théorème d'intégration par parties, la fonction $uv$ est-elle une primitive de $u'v+uv'$ sur l'intervalle $I$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 4 },
    { title: r`Valeur de la forme intégrée`, prompt: r`Soient $u(x)=x^2$ et $v(x)=\ln x$ sur $[1,2]$. Que vaut $\left[u(x)v(x)\right]_1^2-\int_1^2 u'(x)v(x)\,\mathrm{d}x$ ?`, type: "numeric", answer: { type: "numeric", value: 1.5 }, difficulty: 4 },
  ],
  "tle-integration-p8-s1": [
    { title: r`Choix pour $\int_0^1 (x^2+1)\mathrm{e}^x\,\mathrm{d}x$`, prompt: r`Pour calculer $\int_0^1 (x^2+1)\mathrm{e}^x\,\mathrm{d}x$ par intégration par parties, quel choix de $u$ et de $v'$ est le plus adapté ?`, type: "qcm", options: [r`$u(x)=x^2+1$ et $v'(x)=\mathrm{e}^x$`, r`$u(x)=\mathrm{e}^x$ et $v'(x)=x^2+1$`, r`$u(x)=1$ et $v'(x)=(x^2+1)\mathrm{e}^x$`, r`$u(x)=x^2+1$ et $v'(x)=1$, en laissant le facteur $\mathrm{e}^x$ de côté`], answer: { type: "qcm", correct: [0] }, difficulty: 1 },
    { title: r`Fonction à dériver dans $\int x^3\ln x\,\mathrm{d}x$`, prompt: r`Pour calculer $\int x^3\ln x\,\mathrm{d}x$ par intégration par parties, quelle fonction choisit-on pour $u$ ? Répondre par $\ln x$ ou par $x^3$.`, type: "short", answer: { type: "short", accepted: ["ln x"] }, difficulty: 1 },
    { title: r`Intégrale de $x\sin x$ sur $[0,\pi]$`, prompt: r`Que vaut $\dfrac{1}{\pi}\int_0^{\pi}x\sin x\,\mathrm{d}x$ ?`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 1 },
    { title: r`Dérivée de $x^2+1$`, prompt: r`Pour calculer $\int_0^1 (x^2+1)\mathrm{e}^x\,\mathrm{d}x$ par parties, on pose $u(x)=x^2+1$. Donner l'expression de $u'(x)$.`, type: "expression", answer: { type: "expression", expected: "2*x", variable: "x" }, difficulty: 1 },
    { title: r`Choix pour $\int_1^{\mathrm{e}}\ln x\,\mathrm{d}x$`, prompt: r`Pour calculer $\int_1^{\mathrm{e}}\ln x\,\mathrm{d}x$ par intégration par parties, quel choix de $u$ et de $v'$ convient ?`, type: "qcm", options: [r`$u(x)=1$ et $v'(x)=\ln x$`, r`$u(x)=x$ et $v'(x)=\ln x$`, r`$u(x)=\ln x$ et $v'(x)=1$`, r`$u(x)=\ln x$ et $v'(x)=x$, ce qui simplifie davantage le crochet`], answer: { type: "qcm", correct: [2] }, difficulty: 1 },
    { title: r`Choix pour $\int_0^{\pi/2}(x^2+3)\cos x\,\mathrm{d}x$`, prompt: r`Pour calculer $\int_0^{\pi/2}(x^2+3)\cos x\,\mathrm{d}x$ par intégration par parties, quel choix de $u$ et de $v'$ est adapté ?`, type: "qcm", options: [r`$u(x)=\cos x$ et $v'(x)=x^2+3$`, r`$u(x)=x^2+3$ et $v'(x)=\cos x$`, r`$u(x)=x^2+3$ et $v'(x)=-\sin x$`, r`$u(x)=1$ et $v'(x)=(x^2+3)\cos x$, car $u$ doit être constante`], answer: { type: "qcm", correct: [1] }, difficulty: 2 },
    { title: r`Intégrale de $(x+1)\cos x$ sur $\left[0,\dfrac{\pi}{2}\right]$`, prompt: r`Que vaut $\dfrac{2}{\pi}\int_0^{\pi/2}(x+1)\cos x\,\mathrm{d}x$ ?`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 2 },
    { title: r`Primitive de $x\ln x$`, prompt: r`Donner une expression d'une primitive de $x\ln x$ sur $]0,+\infty[$, sans constante.`, type: "expression", answer: { type: "expression", expected: "x^2/2*ln(x)-x^2/4", variable: "x" }, difficulty: 2 },
    { title: r`Intégrale de $(x+2)\mathrm{e}^x$ sur $[0,1]$`, prompt: r`Que vaut $\int_0^1 (x+2)\mathrm{e}^x\,\mathrm{d}x-2\mathrm{e}$ ?`, type: "numeric", answer: { type: "numeric", value: -1 }, difficulty: 2 },
    { title: r`Primitive de $v'(x)=x^2$`, prompt: r`Pour calculer $\int_1^{\mathrm{e}}x^2\ln x\,\mathrm{d}x$ par parties, on pose $u(x)=\ln x$ et $v'(x)=x^2$. Donner l'expression de $v(x)$.`, type: "expression", answer: { type: "expression", expected: "x^3/3", variable: "x" }, difficulty: 2 },
    { title: r`Primitive de $x\mathrm{e}^x$`, prompt: r`Donner une expression d'une primitive de $x\mathrm{e}^x$ sur $\mathbb{R}$, sans constante.`, type: "expression", answer: { type: "expression", expected: "(x-1)*exp(x)", variable: "x" }, difficulty: 3 },
    { title: r`Intégrale de $(x+1)\ln x$ sur $[1,\mathrm{e}]$`, prompt: r`Soit $I=\int_1^{\mathrm{e}}(x+1)\ln x\,\mathrm{d}x$. Que vaut $4I-\mathrm{e}^2$ ?`, type: "numeric", answer: { type: "numeric", value: 5 }, difficulty: 3 },
    { title: r`Choix pour $\int x^3\ln x\,\mathrm{d}x$`, prompt: r`Pour calculer $\int x^3\ln x\,\mathrm{d}x$ par intégration par parties, quel choix de $u$ et de $v'$ est adapté ?`, type: "qcm", options: [r`$u(x)=x^3$ et $v'(x)=\ln x$`, r`$u(x)=x^3\ln x$ et $v'(x)=1$`, r`$u(x)=\ln x$ et $v'(x)=x^4$, pour éliminer le $x$ au dénominateur`, r`$u(x)=\ln x$ et $v'(x)=x^3$`], answer: { type: "qcm", correct: [3] }, difficulty: 3 },
    { title: r`Stratégies adaptées à un polynôme`, prompt: r`Lesquelles de ces stratégies d'intégration par parties sont adaptées ?`, type: "multi", options: [r`Pour $\int_0^1 (x^2+1)\mathrm{e}^x\,\mathrm{d}x$ : $u(x)=x^2+1$ et $v'(x)=\mathrm{e}^x$.`, r`Pour $\int_0^{\pi/2}(x^3+1)\cos x\,\mathrm{d}x$ : $u(x)=x^3+1$ et $v'(x)=\cos x$.`, r`Pour $\int_1^{\mathrm{e}}x^2\ln x\,\mathrm{d}x$ : $u(x)=x^2$ et $v'(x)=\ln x$.`, r`Pour $\int_0^1 (2x+1)\sin x\,\mathrm{d}x$ : $u(x)=2x+1$ et $v'(x)=\sin x$.`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 3 },
    { title: r`Intégrale de $(x+1)\cos x$ sur $[0,\pi]$`, prompt: r`Que vaut $\int_0^{\pi}(x+1)\cos x\,\mathrm{d}x$ ?`, type: "numeric", answer: { type: "numeric", value: -2 }, difficulty: 3 },
    { title: r`Intégrale de $x^2\mathrm{e}^x$ sur $[0,1]$`, prompt: r`On écrit $\int_0^1 x^2\mathrm{e}^x\,\mathrm{d}x=a\mathrm{e}+b$ avec $a$ et $b$ réels. Que vaut $a+b$ ?`, type: "numeric", answer: { type: "numeric", value: -1 }, difficulty: 4 },
    { title: r`Deuxième intégration par parties`, prompt: r`Pour calculer $\int_0^1 x^2\mathrm{e}^x\,\mathrm{d}x$, on choisit d'abord $u(x)=x^2$ et $v'(x)=\mathrm{e}^x$. Quelle intégrale reste-t-il à calculer dans la formule, avec son signe ?`, type: "qcm", options: [r`$-\int_0^1 2x\mathrm{e}^x\,\mathrm{d}x$`, r`$+\int_0^1 2x\mathrm{e}^x\,\mathrm{d}x$`, r`$-\int_0^1 \dfrac{x^3}{3}\mathrm{e}^x\,\mathrm{d}x$`, r`$-\int_0^1 (x^2+2x)\mathrm{e}^x\,\mathrm{d}x$, car il faut développer $(x^2)'$`], answer: { type: "qcm", correct: [0] }, difficulty: 4 },
    { title: r`Règles de choix et pièges`, prompt: r`Lesquelles de ces affirmations sur la stratégie d'intégration par parties sont vraies ?`, type: "multi", options: [r`Pour $\int P(x)\mathrm{e}^x\,\mathrm{d}x$ avec $P$ polynôme, on choisit $u(x)=P(x)$ et $v'(x)=\mathrm{e}^x$.`, r`Pour $\int P(x)\ln x\,\mathrm{d}x$ avec $P$ polynôme, on choisit $u(x)=\ln x$ et $v'(x)=P(x)$.`, r`Pour $\int \ln x\,\mathrm{d}x$, on peut choisir $u(x)=\ln x$ et $v'(x)=1$, donc $v(x)=x$.`, r`Pour $\int x^2\ln x\,\mathrm{d}x$, on choisit $u(x)=x^2$ et $v'(x)=\ln x$, car $\ln x$ admet une primitive simple.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 4 },
    { title: r`Primitive de $x\cos x$`, prompt: r`Donner une expression d'une primitive de $x\cos x$ sur $\mathbb{R}$, sans constante.`, type: "expression", answer: { type: "expression", expected: "x*sin(x)+cos(x)", variable: "x" }, difficulty: 4 },
    { title: r`Pertinence du choix $u=x^2$, $v'=\ln x$`, prompt: r`Dans $\int_1^{\mathrm{e}}x^2\ln x\,\mathrm{d}x$, si l'on choisit $u(x)=x^2$ et $v'(x)=\ln x$, l'intégrale obtenue après une intégration par parties est-elle plus simple que l'intégrale initiale ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["non"] }, difficulty: 4 },
  ],
  "tle-integration-p9-s0": [
    { title: r`Définition d'une primitive`, prompt: r`Soit $f$ une fonction définie sur un intervalle $I$. Dire que $F$ est une primitive de $f$ sur $I$ signifie :`, type: "qcm", options: [r`$F'=f$ sur $I$`, r`$F=f'$ sur $I$`, r`$F'=f'$ sur $I$`, r`$F=f$ sur $I$`], answer: { type: "qcm", correct: [0] }, difficulty: 1 },
    { title: r`Vrai ou faux : primitive de $\sin x$`, prompt: r`Une primitive de $x\mapsto\sin x$ sur $\mathbb{R}$ est la fonction $x\mapsto\cos x$. Vrai ou faux ? Répondre par vrai ou faux.`, type: "short", answer: { type: "short", accepted: ["faux"] }, difficulty: 1 },
    { title: r`Signe dans $\int_0^\pi \sin x\,\mathrm{d}x$`, prompt: r`Que vaut $\int_0^\pi \sin x\,\mathrm{d}x$ ?`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 1 },
    { title: r`Primitive avec condition initiale`, prompt: r`Déterminer la primitive $F$ de $f(x)=3x^2$ sur $\mathbb{R}$ telle que $F(0)=1$. Donner l'expression de $F(x)$.`, type: "expression", answer: { type: "expression", expected: "x^3+1", variable: "x" }, difficulty: 1 },
    { title: r`Primitive de $x^2$`, prompt: r`Quelle fonction est une primitive de $f(x)=x^2$ sur $\mathbb{R}$, à constante près ?`, type: "qcm", options: [r`$3x^2$`, r`$2x$`, r`$\dfrac{x^3}{3}$`, r`$x^3$, car on augmente seulement l'exposant d'une unité`], answer: { type: "qcm", correct: [2] }, difficulty: 1 },
    { title: r`Primitive de $\dfrac1x$ sur $]-\infty,0[$`, prompt: r`Sur $]-\infty,0[$, laquelle des fonctions suivantes est une primitive de $f(x)=\dfrac1x$ ?`, type: "qcm", options: [r`$\ln(x)$`, r`$\ln(-x)$`, r`$-\ln(x)$`, r`$-\ln(-x)$`], answer: { type: "qcm", correct: [1] }, difficulty: 2 },
    { title: r`Intégrale de $\dfrac1{x^2}$ sur $[1,4]$`, prompt: r`Que vaut $\int_1^4 \dfrac1{x^2}\,\mathrm{d}x$ ?`, type: "numeric", answer: { type: "numeric", value: 0.75 }, difficulty: 2 },
    { title: r`Vrai ou faux : primitive d'un produit`, prompt: r`Une primitive du produit $fg$ est le produit d'une primitive de $f$ et d'une primitive de $g$. Vrai ou faux ? Répondre par vrai ou faux.`, type: "short", answer: { type: "short", accepted: ["faux"] }, difficulty: 2 },
    { title: r`Valeur moyenne de $f(x)=x$ sur $[0,2]$`, prompt: r`Que vaut la valeur moyenne de $f(x)=x$ sur l'intervalle $[0,2]$ ?`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 2 },
    { title: r`Primitive de $\dfrac{2x}{x^2+1}$`, prompt: r`Donner une expression d'une primitive de $f(x)=\dfrac{2x}{x^2+1}$ sur $]0,+\infty[$.`, type: "expression", answer: { type: "expression", expected: "ln(x^2+1)", variable: "x" }, difficulty: 2 },
    { title: r`Valeur moyenne de $x^2$ sur $[1,4]$`, prompt: r`Que vaut la valeur moyenne de $f(x)=x^2$ sur l'intervalle $[1,4]$ ?`, type: "numeric", answer: { type: "numeric", value: 7 }, difficulty: 3 },
    { title: r`Aire géométrique sous $y=x^3$`, prompt: r`Que vaut l'aire géométrique du domaine compris entre la courbe de $f(x)=x^3$, l'axe des abscisses et les droites d'équation $x=-1$ et $x=1$ ?`, type: "numeric", answer: { type: "numeric", value: 0.5 }, difficulty: 3 },
    { title: r`Intégrale et aire algébrique`, prompt: r`Si $f$ est continue sur $[a,b]$ et change de signe sur cet intervalle, alors $\int_a^b f(x)\,\mathrm{d}x$ représente :`, type: "qcm", options: [r`l'aire géométrique du domaine situé entre la courbe et l'axe des abscisses, toujours positive`, r`un nombre toujours négatif, car la courbe passe nécessairement sous l'axe des abscisses`, r`la valeur moyenne de $f$ sur $[a,b]$, obtenue en divisant l'intégrale par $b-a$`, r`une aire algébrique, qui peut être positive, négative ou nulle selon les parties`], answer: { type: "qcm", correct: [3] }, difficulty: 3 },
    { title: r`Primitive de $\dfrac{x}{x^2+1}$`, prompt: r`Donner une expression d'une primitive de $f(x)=\dfrac{x}{x^2+1}$ sur $]0,+\infty[$.`, type: "expression", answer: { type: "expression", expected: "ln(x^2+1)/2", variable: "x" }, difficulty: 3 },
    { title: r`Intégrale de $x\mathrm{e}^x$ sur $[0,1]$`, prompt: r`Que vaut $\int_0^1 x\mathrm{e}^x\,\mathrm{d}x$ ?`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 3 },
    { title: r`Aire géométrique entre $y=x$ et l'axe des abscisses`, prompt: r`Que vaut l'aire géométrique du domaine compris entre la droite d'équation $y=x$, l'axe des abscisses et les droites d'équation $x=-1$ et $x=2$ ?`, type: "numeric", answer: { type: "numeric", value: 2.5 }, difficulty: 4 },
    { title: r`Bon choix dans $\int_0^1 x\mathrm{e}^x\,\mathrm{d}x$`, prompt: r`Pour calculer $\int_0^1 x\mathrm{e}^x\,\mathrm{d}x$ par intégration par parties, quel choix de $u$ et de $v'$ est adapté ?`, type: "qcm", options: [r`$u(x)=\mathrm{e}^x$ et $v'(x)=x$`, r`$u(x)=1$ et $v'(x)=x\mathrm{e}^x$`, r`$u(x)=x$ et $v'(x)=\mathrm{e}^x$`, r`$u(x)=x\mathrm{e}^x$ et $v'(x)=1$, car il faut dériver tout le produit`], answer: { type: "qcm", correct: [2] }, difficulty: 4 },
    { title: r`Primitives, constante et domaine`, prompt: r`Lesquelles de ces affirmations sur les primitives sont vraies ?`, type: "multi", options: [r`Si $F$ est une primitive de $f$ sur $I$, alors les primitives de $f$ sur $I$ sont les fonctions $x\mapsto F(x)+C$ avec $C\in\mathbb{R}$.`, r`Sur $]0,+\infty[$, une primitive de $x\mapsto\dfrac1x$ est $x\mapsto\ln x$.`, r`Sur $\mathbb{R}^*$, une primitive de $x\mapsto\dfrac1x$ est $x\mapsto\ln\lvert x\rvert$.`, r`Il existe une primitive de $x\mapsto\dfrac1x$ sur $\mathbb{R}$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 4 },
    { title: r`Valeur moyenne et inégalités`, prompt: r`Lesquelles de ces affirmations sur la valeur moyenne et les inégalités d'intégration sont vraies ?`, type: "multi", options: [r`La valeur moyenne de $f$ sur $[a,b]$ est $\dfrac{1}{b-a}\int_a^b f(x)\,\mathrm{d}x$.`, r`Si $f\ge0$ sur $[a,b]$ avec $a<b$, alors $\int_a^b f(x)\,\mathrm{d}x\ge0$.`, r`Si $a>b$, l'inégalité $m(b-a)\le\int_a^b f(x)\,\mathrm{d}x\le M(b-a)$ reste vraie sans changer le sens des inégalités.`, r`Si $f$ est continue et positive sur $[a,b]$, alors $\int_a^b f(x)\,\mathrm{d}x\ge0$.`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 4 },
    { title: r`Primitive de $(2x+1)\mathrm{e}^{x^2+x}$`, prompt: r`Donner une expression d'une primitive de $f(x)=(2x+1)\mathrm{e}^{x^2+x}$ sur $\mathbb{R}$.`, type: "expression", answer: { type: "expression", expected: "exp(x^2+x)", variable: "x" }, difficulty: 4 },
  ],
  "tle-integration-p10-s0": [
    { title: r`Changement de variable pour $x\mathrm{e}^{x^2}$`, prompt: r`Pour calculer $\displaystyle\int_0^1 x\mathrm{e}^{x^2}\,\mathrm{d}x$, quel changement de variable convient ?`, type: "qcm", options: [r`$u=x$`, r`$u=x^2$`, r`$u=\mathrm{e}^{x^2}$`, r`$u=x^3$`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Intégrale de $3x\sqrt{1-x^2}$`, prompt: r`Calculer $\displaystyle\int_0^1 3x\sqrt{1-x^2}\,\mathrm{d}x$.`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 1 },
    { title: r`Changement de variable $u=\ln x$`, prompt: r`Avec $u=\ln x$, l'intégrale $\displaystyle\int_1^{\mathrm{e}}\frac{\ln x}{x}\,\mathrm{d}x$ devient :`, type: "qcm", options: [r`$\displaystyle\int_1^{\mathrm{e}}u\,\mathrm{d}u$`, r`$\displaystyle\int_0^1 u^2\,\mathrm{d}u$`, r`$\displaystyle\int_0^1 u\,\mathrm{d}u$`, r`$\displaystyle\int_1^{\mathrm{e}}\frac{\mathrm{d}u}{u}$`], answer: { type: "qcm", correct: [2] }, difficulty: 1 },
    { title: r`Intégrale de $8x(x^2+1)^3$`, prompt: r`Calculer $\displaystyle\int_0^1 8x(x^2+1)^3\,\mathrm{d}x$.`, type: "numeric", answer: { type: "numeric", value: 15 }, difficulty: 1 },
    { title: r`Bornes d'un changement de variable`, prompt: r`Vrai ou faux : dans un changement de variable défini par $u=u(t)$, il faut transformer les bornes $a$ et $b$ en $u(a)$ et $u(b)$ dans l'égalité $\displaystyle\int_a^b f(u(t))u'(t)\,\mathrm{d}t=\int_{u(a)}^{u(b)}f(x)\,\mathrm{d}x$. Répondre par « vrai » ou par « faux ».`, type: "short", answer: { type: "short", accepted: ["vrai"] }, difficulty: 1 },
    { title: r`Intégrale de $\frac{\ln x}{x}$`, prompt: r`Calculer $\displaystyle\int_1^{\mathrm{e}}\frac{\ln x}{x}\,\mathrm{d}x$.`, type: "numeric", answer: { type: "numeric", value: 0.5 }, difficulty: 2 },
    { title: r`Intégrale de $\sin x\cos x$`, prompt: r`Que vaut $\displaystyle\int_0^{\pi/2}\sin x\cos x\,\mathrm{d}x$ ?`, type: "qcm", options: [r`$0$`, r`$\dfrac12$`, r`$1$`, r`$\dfrac{\pi}{4}$`], answer: { type: "qcm", correct: [1] }, difficulty: 2 },
    { title: r`Intégrale de $4x(x^2+1)^3$`, prompt: r`Calculer $\displaystyle\int_0^1 4x(x^2+1)^3\,\mathrm{d}x$.`, type: "numeric", answer: { type: "numeric", value: 7.5 }, difficulty: 2 },
    { title: r`Propriétés du changement de variable`, prompt: r`Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`Si $u$ est dérivable à dérivée continue sur $[a\,;\,b]$ et $f$ continue, alors $\displaystyle\int_a^b f(u(t))u'(t)\,\mathrm{d}t=\int_{u(a)}^{u(b)}f(x)\,\mathrm{d}x$.`, r`Avec $u(t)=t^2$ sur $[-1\,;\,1]$ et $f$ continue, on peut écrire $\displaystyle\int_{-1}^1 f(t^2)2t\,\mathrm{d}t=\int_1^1 f(x)\,\mathrm{d}x=0$.`, r`Dans un changement de variable, il n'est pas nécessaire de modifier les bornes si l'on remplace $t$ par $u(t)$.`, r`Si $F$ est une primitive de $f$, alors $F\circ u$ est une primitive de $t\mapsto f(u(t))u'(t)$.`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 2 },
    { title: r`Primitive de $x\mathrm{e}^{x^2}$`, prompt: r`Donner une primitive sur $\mathbb{R}$ de la fonction $x\mapsto x\mathrm{e}^{x^2}$.`, type: "expression", answer: { type: "expression", expected: "exp(x^2)/2" }, difficulty: 2 },
    { title: r`Intégrale de $x^3\sqrt{1-x^2}$`, prompt: r`Que vaut $\displaystyle\int_0^1 x^3\sqrt{1-x^2}\,\mathrm{d}x$ ?`, type: "qcm", options: [r`$\dfrac13$`, r`$\dfrac14$`, r`$\dfrac25$`, r`$\dfrac{2}{15}$`], answer: { type: "qcm", correct: [3] }, difficulty: 3 },
    { title: r`Intégrale de $\frac{x}{(1+x)^3}$`, prompt: r`Calculer $\displaystyle\int_0^1\frac{x}{(1+x)^3}\,\mathrm{d}x$.`, type: "numeric", answer: { type: "numeric", value: 0.125 }, difficulty: 3 },
    { title: r`Intégrale de $\frac{(\ln x)^2}{x}$`, prompt: r`Que vaut $\displaystyle\int_1^{\mathrm{e}}\frac{(\ln x)^2}{x}\,\mathrm{d}x$ ?`, type: "qcm", options: [r`$\dfrac13$`, r`$\dfrac12$`, r`$1$`, r`$0$`], answer: { type: "qcm", correct: [0] }, difficulty: 3 },
    { title: r`Intégrale de $24x^3(1-x^2)^2$`, prompt: r`Calculer $\displaystyle\int_0^1 24x^3(1-x^2)^2\,\mathrm{d}x$.`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 3 },
    { title: r`Calculs par changement de variable`, prompt: r`Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`$\displaystyle\int_1^{\mathrm{e}}\frac{\ln t}{t}\,\mathrm{d}t=\dfrac12$.`, r`$\displaystyle\int_0^{\pi/2}\sin t\cos t\,\mathrm{d}t=\dfrac12$.`, r`$\displaystyle\int_0^1 x\mathrm{e}^{x^2}\,\mathrm{d}x=\dfrac{\mathrm{e}-1}{2}$.`, r`$\displaystyle\int_{-1}^1 x^3\mathrm{e}^{x^2}\,\mathrm{d}x=1$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 3 },
    { title: r`Intégrale de $\frac{1}{1+x^2}$`, prompt: r`Que vaut $\displaystyle\int_0^1\frac{\mathrm{d}x}{1+x^2}$ ?`, type: "qcm", options: [r`$\dfrac{\pi}{4}$`, r`$\dfrac{\pi}{2}$`, r`$1$`, r`$\pi$`], answer: { type: "qcm", correct: [0] }, difficulty: 4 },
    { title: r`Intégrale de $3\cos^3 x$`, prompt: r`Calculer $\displaystyle\int_0^{\pi/2}3\cos^3 x\,\mathrm{d}x$.`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 4 },
    { title: r`Symétries et intégrales`, prompt: r`Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`Si $f$ est continue et paire sur $[-a\,;\,a]$, alors $\displaystyle\int_{-a}^a f(x)\,\mathrm{d}x=2\int_0^a f(x)\,\mathrm{d}x$.`, r`Si $f$ est continue et impaire sur $[-a\,;\,a]$, alors $\displaystyle\int_{-a}^a f(x)\,\mathrm{d}x=0$.`, r`$\displaystyle\int_{-1}^1 x^2\mathrm{e}^{x^2}\,\mathrm{d}x=0$.`, r`$\displaystyle\int_{-1}^1 x\mathrm{e}^{x^2}\,\mathrm{d}x=0$.`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 4 },
    { title: r`Primitive de $\frac{\ln x}{x}$`, prompt: r`Donner une primitive sur $]0\,;\,+\infty[$ de la fonction $x\mapsto\dfrac{\ln x}{x}$.`, type: "expression", answer: { type: "expression", expected: "(ln(x))^2/2" }, difficulty: 4 },
    { title: r`Intégrale de $\cos^5 x$`, prompt: r`Donner une valeur approchée à $10^{-3}$ près de $\displaystyle\int_0^{\pi/2}\cos^5 x\,\mathrm{d}x$.`, type: "numeric", answer: { type: "numeric", value: 0.533, tolerance: 0.0005 }, difficulty: 4 },
  ],
  "tle-integration-p10-s1": [
    { title: r`Intégrale de $x\mathrm{e}^x$`, prompt: r`Que vaut $\displaystyle\int_0^1 x\mathrm{e}^x\,\mathrm{d}x$ ?`, type: "qcm", options: [r`$\mathrm{e}-1$`, r`$1$`, r`$\mathrm{e}$`, r`$\dfrac12$`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Intégrale de $\ln x$`, prompt: r`Calculer $\displaystyle\int_1^{\mathrm{e}}\ln x\,\mathrm{d}x$.`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 1 },
    { title: r`Formule d'intégration par parties`, prompt: r`Vrai ou faux : pour $u,v$ de classe $C^1$ sur $[a\,;\,b]$, on a $\displaystyle\int_a^b u'(x)v(x)\,\mathrm{d}x=\bigl[u(x)v(x)\bigr]_a^b-\int_a^b u(x)v'(x)\,\mathrm{d}x$. Répondre par « vrai » ou par « faux ».`, type: "short", answer: { type: "short", accepted: ["vrai"] }, difficulty: 1 },
    { title: r`Intégrale de $4x\mathrm{e}^x$`, prompt: r`Calculer $\displaystyle\int_0^1 4x\mathrm{e}^x\,\mathrm{d}x$.`, type: "numeric", answer: { type: "numeric", value: 4 }, difficulty: 1 },
    { title: r`Intégrale de $x^2\mathrm{e}^x$`, prompt: r`Que vaut $\displaystyle\int_0^1 x^2\mathrm{e}^x\,\mathrm{d}x$ ?`, type: "qcm", options: [r`$\mathrm{e}-2$`, r`$\mathrm{e}-1$`, r`$2\mathrm{e}-3$`, r`$\mathrm{e}$`], answer: { type: "qcm", correct: [0] }, difficulty: 1 },
    { title: r`Arrondi de $\int_0^1 x\mathrm{e}^{-x}$`, prompt: r`Donner une valeur approchée à $10^{-3}$ près de $\displaystyle\int_0^1 x\mathrm{e}^{-x}\,\mathrm{d}x$.`, type: "numeric", answer: { type: "numeric", value: 0.264, tolerance: 0.0005 }, difficulty: 2 },
    { title: r`Intégrale de $x\cos x$`, prompt: r`Que vaut $\displaystyle\int_0^{\pi/2} x\cos x\,\mathrm{d}x$ ?`, type: "qcm", options: [r`$\dfrac{\pi}{2}$`, r`$\dfrac{\pi}{2}-1$`, r`$1$`, r`$\dfrac{\pi}{2}+1$`], answer: { type: "qcm", correct: [1] }, difficulty: 2 },
    { title: r`Intégrale de $6\ln x$`, prompt: r`Calculer $\displaystyle\int_1^{\mathrm{e}}6\ln x\,\mathrm{d}x$.`, type: "numeric", answer: { type: "numeric", value: 6 }, difficulty: 2 },
    { title: r`Valeurs d'intégrales par parties`, prompt: r`Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`$\displaystyle\int_0^1 x\mathrm{e}^x\,\mathrm{d}x=1$.`, r`$\displaystyle\int_1^{\mathrm{e}}\ln x\,\mathrm{d}x=1$.`, r`$\displaystyle\int_0^1 x^2\mathrm{e}^x\,\mathrm{d}x=\mathrm{e}-2$.`, r`$\displaystyle\int_0^1 x\mathrm{e}^x\,\mathrm{d}x=\mathrm{e}-1$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 2 },
    { title: r`Primitive de $x\mathrm{e}^x$`, prompt: r`Donner une primitive sur $\mathbb{R}$ de la fonction $x\mapsto x\mathrm{e}^x$.`, type: "expression", answer: { type: "expression", expected: "(x-1)*exp(x)" }, difficulty: 2 },
    { title: r`Intégrale de $x^3\mathrm{e}^x$`, prompt: r`Que vaut $\displaystyle\int_0^1 x^3\mathrm{e}^x\,\mathrm{d}x$ ?`, type: "qcm", options: [r`$\mathrm{e}-6$`, r`$6-2\mathrm{e}$`, r`$6-3\mathrm{e}$`, r`$2\mathrm{e}-6$`], answer: { type: "qcm", correct: [1] }, difficulty: 3 },
    { title: r`Arrondi de $\int_0^1 x^2\mathrm{e}^{-x}$`, prompt: r`Donner une valeur approchée à $10^{-3}$ près de $\displaystyle\int_0^1 x^2\mathrm{e}^{-x}\,\mathrm{d}x$.`, type: "numeric", answer: { type: "numeric", value: 0.161, tolerance: 0.0005 }, difficulty: 3 },
    { title: r`Intégrale de $x\sin x$ sur $[0\,;\,\pi]$`, prompt: r`Que vaut $\displaystyle\int_0^\pi x\sin x\,\mathrm{d}x$ ?`, type: "qcm", options: [r`$0$`, r`$2$`, r`$\pi$`, r`$2\pi$`], answer: { type: "qcm", correct: [2] }, difficulty: 3 },
    { title: r`Arrondi de $\int_1^{\mathrm{e}}(\ln x)^2$`, prompt: r`Donner une valeur approchée à $10^{-3}$ près de $\displaystyle\int_1^{\mathrm{e}}(\ln x)^2\,\mathrm{d}x$.`, type: "numeric", answer: { type: "numeric", value: 0.718, tolerance: 0.0005 }, difficulty: 3 },
    { title: r`Valeurs d'intégrales classiques`, prompt: r`Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`$\displaystyle\int_0^{\pi/2}x\cos x\,\mathrm{d}x=\dfrac{\pi}{2}-1$.`, r`$\displaystyle\int_0^1 x^3\mathrm{e}^x\,\mathrm{d}x=6-2\mathrm{e}$.`, r`$\displaystyle\int_1^{\mathrm{e}}(\ln x)^2\,\mathrm{d}x=\mathrm{e}-2$.`, r`$\displaystyle\int_0^\pi x\sin x\,\mathrm{d}x=2$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 3 },
    { title: r`Intégrale de $x^4\mathrm{e}^x$`, prompt: r`Que vaut $\displaystyle\int_0^1 x^4\mathrm{e}^x\,\mathrm{d}x$ ?`, type: "qcm", options: [r`$24-9\mathrm{e}$`, r`$9\mathrm{e}-24$`, r`$9\mathrm{e}-12$`, r`$24-8\mathrm{e}$`], answer: { type: "qcm", correct: [1] }, difficulty: 4 },
    { title: r`Intégrale de $x\cos x$ sur $[0\,;\,\pi]$`, prompt: r`Calculer $\displaystyle\int_0^\pi x\cos x\,\mathrm{d}x$.`, type: "numeric", answer: { type: "numeric", value: -2 }, difficulty: 4 },
    { title: r`Récurrence des $I_n$`, prompt: r`Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`Pour tout $n\ge1$, $\displaystyle\int_0^1 x^n\mathrm{e}^x\,\mathrm{d}x=\mathrm{e}-n\int_0^1 x^{n-1}\mathrm{e}^x\,\mathrm{d}x$.`, r`$\displaystyle\int_0^1 x^3\mathrm{e}^x\,\mathrm{d}x=6-2\mathrm{e}$.`, r`$\displaystyle\int_0^1 x^4\mathrm{e}^x\,\mathrm{d}x=9\mathrm{e}-24$.`, r`$\displaystyle\int_0^1 x^2\mathrm{e}^x\,\mathrm{d}x=\mathrm{e}-1$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 4 },
    { title: r`Arrondi de $\int_0^1 x^5\mathrm{e}^x$`, prompt: r`Donner une valeur approchée à $10^{-3}$ près de $\displaystyle\int_0^1 x^5\mathrm{e}^x\,\mathrm{d}x$.`, type: "numeric", answer: { type: "numeric", value: 0.396, tolerance: 0.0005 }, difficulty: 4 },
    { title: r`Primitive de $x^2\mathrm{e}^x$`, prompt: r`Donner une primitive sur $\mathbb{R}$ de la fonction $x\mapsto x^2\mathrm{e}^x$.`, type: "expression", answer: { type: "expression", expected: "(x^2-2*x+2)*exp(x)" }, difficulty: 4 },
  ],
  "tle-integration-p10-s2": [
    { title: r`Intégrale rattrapée de $e^x\cos x$`, prompt: r`Que vaut $I=\displaystyle\int_0^{\pi/2}\mathrm{e}^x\cos x\,\mathrm{d}x$ ?`, type: "qcm", options: [r`$\dfrac{\mathrm{e}^{\pi/2}-1}{2}$`, r`$\dfrac{\mathrm{e}^{\pi/2}+1}{2}$`, r`$\mathrm{e}^{\pi/2}-1$`, r`$\dfrac{\mathrm{e}^{\pi/2}-1}{4}$`], answer: { type: "qcm", correct: [0] }, difficulty: 1 },
    { title: r`Arrondi de $\int_0^{\pi/2}e^x\sin x$`, prompt: r`Donner une valeur approchée à $10^{-3}$ près de $J=\displaystyle\int_0^{\pi/2}\mathrm{e}^x\sin x\,\mathrm{d}x$.`, type: "numeric", answer: { type: "numeric", value: 2.905, tolerance: 0.0005 }, difficulty: 1 },
    { title: r`Principe de l'intégrale rattrapée`, prompt: r`Vrai ou faux : en appliquant deux intégrations par parties à $I=\displaystyle\int_0^{\pi/2}\mathrm{e}^x\cos x\,\mathrm{d}x$, on obtient $I=\mathrm{e}^{\pi/2}-1-I$. Répondre par « vrai » ou par « faux ».`, type: "short", answer: { type: "short", accepted: ["vrai"] }, difficulty: 1 },
    { title: r`Intégrale de $e^x(\cos x-\sin x)$`, prompt: r`Calculer $\displaystyle\int_0^{\pi/2}\mathrm{e}^x(\cos x-\sin x)\,\mathrm{d}x$.`, type: "numeric", answer: { type: "numeric", value: -1 }, difficulty: 1 },
    { title: r`Primitive de $e^x(\cos x+\sin x)$`, prompt: r`Sur $\mathbb{R}$, une primitive de $x\mapsto\mathrm{e}^x(\cos x+\sin x)$ est :`, type: "qcm", options: [r`$\mathrm{e}^x\cos x$`, r`$\mathrm{e}^x\sin x$`, r`$\mathrm{e}^x(\sin x-\cos x)$`, r`$\mathrm{e}^x(\sin x+\cos x)$`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Arrondi de $\int_0^\pi e^x\sin x$`, prompt: r`Donner une valeur approchée à $10^{-3}$ près de $\displaystyle\int_0^\pi\mathrm{e}^x\sin x\,\mathrm{d}x$.`, type: "numeric", answer: { type: "numeric", value: 12.07, tolerance: 0.0005 }, difficulty: 2 },
    { title: r`Primitive de $e^x\sin x$`, prompt: r`Sur $\mathbb{R}$, une primitive de $x\mapsto\mathrm{e}^x\sin x$ est :`, type: "qcm", options: [r`$\dfrac{\mathrm{e}^x(\sin x+\cos x)}{2}$`, r`$\dfrac{\mathrm{e}^x(\cos x-\sin x)}{2}$`, r`$\dfrac{\mathrm{e}^x(\sin x-\cos x)}{2}$`, r`$-\mathrm{e}^x\cos x$`], answer: { type: "qcm", correct: [2] }, difficulty: 2 },
    { title: r`Primitive de $e^{-x}\cos x$`, prompt: r`Donner une primitive sur $\mathbb{R}$ de la fonction $x\mapsto\mathrm{e}^{-x}\cos x$.`, type: "expression", answer: { type: "expression", expected: "exp(-x)*(sin(x)-cos(x))/2" }, difficulty: 2 },
    { title: r`Intégrale de $e^x(\sin x-\cos x)$`, prompt: r`Calculer $\displaystyle\int_0^{\pi/2}\mathrm{e}^x(\sin x-\cos x)\,\mathrm{d}x$.`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 2 },
    { title: r`Deux intégrations par parties successives`, prompt: r`Parmi les affirmations suivantes sur $I=\displaystyle\int_0^{\pi/2}\mathrm{e}^x\cos x\,\mathrm{d}x$, lesquelles sont vraies ?`, type: "multi", options: [r`$I=\bigl[\mathrm{e}^x\cos x\bigr]_0^{\pi/2}+\displaystyle\int_0^{\pi/2}\mathrm{e}^x\sin x\,\mathrm{d}x$.`, r`$\displaystyle\int_0^{\pi/2}\mathrm{e}^x\sin x\,\mathrm{d}x=\mathrm{e}^{\pi/2}-I$.`, r`$I=\dfrac{\mathrm{e}^{\pi/2}-1}{2}$.`, r`$I=\mathrm{e}^{\pi/2}-1$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 2 },
    { title: r`Arrondi de $\int_0^\pi e^{-x}\sin x$`, prompt: r`Donner une valeur approchée à $10^{-3}$ près de $\displaystyle\int_0^\pi\mathrm{e}^{-x}\sin x\,\mathrm{d}x$.`, type: "numeric", answer: { type: "numeric", value: 0.522, tolerance: 0.0005 }, difficulty: 3 },
    { title: r`Intégrale de $\sin(\ln x)$`, prompt: r`Que vaut $\displaystyle\int_1^{\mathrm{e}}\sin(\ln x)\,\mathrm{d}x$ ?`, type: "qcm", options: [r`$\dfrac{\mathrm{e}(\sin1+\cos1)-1}{2}$`, r`$\dfrac{\mathrm{e}(\sin1-\cos1)+1}{2}$`, r`$\dfrac{\mathrm{e}(\sin1-\cos1)-1}{2}$`, r`$\mathrm{e}\sin1$`], answer: { type: "qcm", correct: [1] }, difficulty: 3 },
    { title: r`Intégrale de $e^{-x}(\sin x+\cos x)$`, prompt: r`Calculer $\displaystyle\int_0^{\pi/2}\mathrm{e}^{-x}(\sin x+\cos x)\,\mathrm{d}x$.`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 3 },
    { title: r`Intégrales rattrapées jumelles`, prompt: r`On pose $J=\displaystyle\int_0^\pi\mathrm{e}^x\sin x\,\mathrm{d}x$ et $K=\displaystyle\int_0^\pi\mathrm{e}^x\cos x\,\mathrm{d}x$. Quelles affirmations sont vraies ?`, type: "multi", options: [r`$K=-\mathrm{e}^\pi-1+J$.`, r`$J=\dfrac{\mathrm{e}^\pi+1}{2}$.`, r`$J=\dfrac{\mathrm{e}^\pi-1}{2}$.`, r`$K=\dfrac{-\mathrm{e}^\pi-1}{2}$.`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 3 },
    { title: r`Primitive de $e^{2x}\cos x$`, prompt: r`Donner une primitive sur $\mathbb{R}$ de la fonction $x\mapsto\mathrm{e}^{2x}\cos x$.`, type: "expression", answer: { type: "expression", expected: "exp(2*x)*(2*cos(x)+sin(x))/5" }, difficulty: 3 },
    { title: r`Arrondi de $\int_0^{\pi/2} x e^x\cos x$`, prompt: r`Donner une valeur approchée à $10^{-3}$ près de $\displaystyle\int_0^{\pi/2}x\,\mathrm{e}^x\cos x\,\mathrm{d}x$.`, type: "numeric", answer: { type: "numeric", value: 1.373, tolerance: 0.0005 }, difficulty: 4 },
    { title: r`Intégrale de $e^{-x}\cos x$ sur $[0\,;\,\pi/2]$`, prompt: r`Que vaut $\displaystyle\int_0^{\pi/2}\mathrm{e}^{-x}\cos x\,\mathrm{d}x$ ?`, type: "qcm", options: [r`$\dfrac{1-\mathrm{e}^{-\pi/2}}{2}$`, r`$\dfrac{1+\mathrm{e}^{-\pi/2}}{2}$`, r`$\dfrac{\mathrm{e}^{-\pi/2}-1}{2}$`, r`$\dfrac{\mathrm{e}^{-\pi/2}}{2}$`], answer: { type: "qcm", correct: [1] }, difficulty: 4 },
    { title: r`Relations entre $I$ et $J$`, prompt: r`On pose $I=\displaystyle\int_0^{\pi/2}\mathrm{e}^x\cos x\,\mathrm{d}x$ et $J=\displaystyle\int_0^{\pi/2}\mathrm{e}^x\sin x\,\mathrm{d}x$. Quelles affirmations sont vraies ?`, type: "multi", options: [r`$I+J=\mathrm{e}^{\pi/2}$.`, r`$J-I=1$.`, r`$2I=\mathrm{e}^{\pi/2}-1$.`, r`$J=\dfrac{\mathrm{e}^{\pi/2}-1}{2}$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 4 },
    { title: r`Primitive de $x e^x\sin x$`, prompt: r`Donner une primitive sur $\mathbb{R}$ de la fonction $x\mapsto x\,\mathrm{e}^x\sin x$.`, type: "expression", answer: { type: "expression", expected: "exp(x)*(x*(sin(x)-cos(x))+cos(x))/2" }, difficulty: 4 },
    { title: r`Arrondi de $\int_0^{\pi/2} x e^x\sin x$`, prompt: r`Donner une valeur approchée à $10^{-3}$ près de $\displaystyle\int_0^{\pi/2}x\,\mathrm{e}^x\sin x\,\mathrm{d}x$.`, type: "numeric", answer: { type: "numeric", value: 3.278, tolerance: 0.0005 }, difficulty: 4 },
  ],
  "tle-integration-p10-s3": [
    { title: r`Majoration de $v_n$`, prompt: r`On pose $v_n=\displaystyle\int_0^1\frac{x^n}{1+x}\,\mathrm{d}x$ pour $n\in\mathbb{N}$. Quelle inégalité obtient-on directement en comparant $\frac{x^n}{1+x}$ à $x^n$ sur $[0\,;\,1]$ ?`, type: "qcm", options: [r`$0\le v_n\le\dfrac{1}{n+1}$`, r`$v_n\ge\dfrac{1}{n+1}$`, r`$v_n=\dfrac{1}{n+1}$`, r`$0\le v_n\le\dfrac{1}{n+2}$`], answer: { type: "qcm", correct: [0] }, difficulty: 1 },
    { title: r`Arrondi de $v_0$`, prompt: r`Donner une valeur approchée à $10^{-3}$ près de $v_0=\displaystyle\int_0^1\frac{\mathrm{d}x}{1+x}$.`, type: "numeric", answer: { type: "numeric", value: 0.693, tolerance: 0.0005 }, difficulty: 1 },
    { title: r`Limite de la suite $(v_n)$`, prompt: r`Vrai ou faux : la suite $\left(v_n\right)$ définie par $v_n=\displaystyle\int_0^1\frac{x^n}{1+x}\,\mathrm{d}x$ converge vers $0$. Répondre par « vrai » ou par « faux ».`, type: "short", answer: { type: "short", accepted: ["vrai"] }, difficulty: 1 },
    { title: r`Somme $v_0+v_1$`, prompt: r`En utilisant la relation $v_n+v_{n-1}=\dfrac1n$ pour $n\ge1$, calculer $v_0+v_1$.`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 1 },
    { title: r`Relation de récurrence des $v_n$`, prompt: r`Pour $v_n=\displaystyle\int_0^1\frac{x^n}{1+x}\,\mathrm{d}x$ et $n\ge1$, que vaut $v_n+v_{n-1}$ ?`, type: "qcm", options: [r`$\dfrac1n$`, r`$\dfrac1{n+1}$`, r`$1$`, r`$\dfrac2n$`], answer: { type: "qcm", correct: [0] }, difficulty: 1 },
    { title: r`Arrondi de $v_1$`, prompt: r`Sachant que $v_0=\ln2$ et $v_1+v_0=1$, donner une valeur approchée à $10^{-3}$ près de $v_1$.`, type: "numeric", answer: { type: "numeric", value: 0.307, tolerance: 0.0005 }, difficulty: 2 },
    { title: r`Limite de $n v_n$`, prompt: r`Que vaut $\displaystyle\lim_{n\to+\infty}n\,v_n$, où $v_n=\displaystyle\int_0^1\frac{x^n}{1+x}\,\mathrm{d}x$ ?`, type: "qcm", options: [r`$1$`, r`$\dfrac12$`, r`$0$`, r`$2$`], answer: { type: "qcm", correct: [1] }, difficulty: 2 },
    { title: r`Expression de $v_1$`, prompt: r`Donner l'expression exacte de $v_1=\displaystyle\int_0^1\frac{x}{1+x}\,\mathrm{d}x$ en fonction de $\ln2$.`, type: "expression", answer: { type: "expression", expected: "1-ln(2)" }, difficulty: 2 },
    { title: r`Arrondi de $w_2$`, prompt: r`On pose $w_n=\displaystyle\int_0^1 x^n\mathrm{e}^x\,\mathrm{d}x$. Sachant que $w_1=1$, donner une valeur approchée à $10^{-3}$ près de $w_2$.`, type: "numeric", answer: { type: "numeric", value: 0.718, tolerance: 0.0005 }, difficulty: 2 },
    { title: r`Propriétés de la suite $(v_n)$`, prompt: r`Pour $v_n=\displaystyle\int_0^1\frac{x^n}{1+x}\,\mathrm{d}x$, quelles affirmations sont vraies ?`, type: "multi", options: [r`Pour tout $n\in\mathbb{N}$, $0\le v_n\le\dfrac{1}{n+1}$.`, r`$\displaystyle\lim_{n\to+\infty}v_n=0$.`, r`La suite $(v_n)$ est croissante.`, r`Pour tout $n\ge1$, $v_n+v_{n-1}=\dfrac1n$.`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 2 },
    { title: r`Équivalent de $v_n$`, prompt: r`Quand $n\to+\infty$, $v_n=\displaystyle\int_0^1\frac{x^n}{1+x}\,\mathrm{d}x$ est équivalent à :`, type: "qcm", options: [r`$\dfrac1n$`, r`$\dfrac{1}{2n+1}$`, r`$\dfrac{1}{2n}$`, r`$\dfrac{1}{n+1}$`], answer: { type: "qcm", correct: [2] }, difficulty: 3 },
    { title: r`Valeur de $\lim n v_n$`, prompt: r`Donner la valeur exacte de $\displaystyle\lim_{n\to+\infty}n\,v_n$, où $v_n=\displaystyle\int_0^1\frac{x^n}{1+x}\,\mathrm{d}x$.`, type: "numeric", answer: { type: "numeric", value: 0.5 }, difficulty: 3 },
    { title: r`Arrondi de $v_2$`, prompt: r`Sachant que $v_1=1-\ln2$, donner une valeur approchée à $10^{-3}$ près de $v_2=\displaystyle\int_0^1\frac{x^2}{1+x}\,\mathrm{d}x$.`, type: "numeric", answer: { type: "numeric", value: 0.193, tolerance: 0.0005 }, difficulty: 3 },
    { title: r`Étude de $a_n=n v_n$`, prompt: r`On pose $a_n=n\,v_n$ avec $v_n=\displaystyle\int_0^1\frac{x^n}{1+x}\,\mathrm{d}x$. Quelles affirmations sont vraies ?`, type: "multi", options: [r`$a_n+a_{n-1}=1-v_{n-1}$.`, r`$a_n+a_{n-1}\longrightarrow1$.`, r`$a_n-a_{n-1}\longrightarrow0$.`, r`$a_n\longrightarrow1$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 3 },
    { title: r`Monotonie de la suite $(v_n)$`, prompt: r`La suite $(v_n)$ définie par $v_n=\displaystyle\int_0^1\frac{x^n}{1+x}\,\mathrm{d}x$ est :`, type: "qcm", options: [r`croissante`, r`décroissante et positive`, r`décroissante et de limite $1$`, r`constante`], answer: { type: "qcm", correct: [1] }, difficulty: 3 },
    { title: r`Limite de $n(1-2n v_n)$`, prompt: r`On admet que $v_n=\dfrac{1}{2n}-\dfrac{1}{4n^2}+o\left(\dfrac{1}{n^2}\right)$ quand $n\to+\infty$. Calculer $\displaystyle\lim_{n\to+\infty}n\left(1-2n\,v_n\right)$.`, type: "numeric", answer: { type: "numeric", value: 0.5 }, difficulty: 4 },
    { title: r`Limite de $n^2\left(v_n-\frac{1}{2n}\right)$`, prompt: r`On admet que $v_n=\dfrac{1}{2n}-\dfrac{1}{4n^2}+o\left(\dfrac{1}{n^2}\right)$ quand $n\to+\infty$. Que vaut $\displaystyle\lim_{n\to+\infty}n^2\left(v_n-\frac{1}{2n}\right)$ ?`, type: "qcm", options: [r`$-\dfrac14$`, r`$\dfrac14$`, r`$0$`, r`$-\dfrac12$`], answer: { type: "qcm", correct: [0] }, difficulty: 4 },
    { title: r`Différences successives des $v_n$`, prompt: r`Pour $v_n=\displaystyle\int_0^1\frac{x^n}{1+x}\,\mathrm{d}x$ et $a_n=n\,v_n$, quelles affirmations sont vraies ?`, type: "multi", options: [r`Pour tout $n\ge1$, $v_{n-1}-v_n=\displaystyle\int_0^1\frac{x^{n-1}(1-x)}{1+x}\,\mathrm{d}x$.`, r`Pour tout $n\ge1$, $v_{n-1}-v_n\le\dfrac{1}{n(n+1)}$.`, r`Pour tout $n\ge1$, $a_n-a_{n-1}=n(v_n-v_{n-1})+v_{n-1}$.`, r`$\displaystyle\lim_{n\to+\infty}a_n=1$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 4 },
    { title: r`Suite $u_n=\int_0^1(1-x^2)^n\,dx$`, prompt: r`On pose $u_n=\displaystyle\int_0^1(1-x^2)^n\,\mathrm{d}x$ pour $n\in\mathbb{N}$. Une intégration par parties donne, pour $n\ge1$ :`, type: "qcm", options: [r`$u_n=\dfrac{2n}{2n+1}\,u_{n-1}$`, r`$u_n=\dfrac{2n-1}{2n}\,u_{n-1}$`, r`$u_n=\dfrac{1}{2n+1}$`, r`$u_n=\dfrac{2n+1}{2n}\,u_{n-1}$`], answer: { type: "qcm", correct: [0] }, difficulty: 4 },
    { title: r`Estimation de $u_{100}$`, prompt: r`On pose $u_n=\displaystyle\int_0^1(1-x^2)^n\,\mathrm{d}x$. On admet que $\displaystyle\lim_{n\to+\infty}\sqrt n\,u_n=\frac{\sqrt\pi}{2}$. Donner une valeur approchée à $10^{-3}$ près de $u_{100}$.`, type: "numeric", answer: { type: "numeric", value: 0.089, tolerance: 0.0005 }, difficulty: 4 },
  ],
  "tle-integration-p10-s4": [
    { title: r`Intégrale de $e^{-x}$ sur $[1\,;\,+\infty[$`, prompt: r`Que vaut $\displaystyle\int_1^{+\infty}\mathrm{e}^{-x}\,\mathrm{d}x$ ?`, type: "qcm", options: [r`$1$`, r`$\mathrm{e}^{-1}$`, r`$\mathrm{e}$`, r`$+\infty$`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Intégrale de $\frac{1}{x^2}$ sur $[1\,;\,+\infty[$`, prompt: r`Calculer $\displaystyle\int_1^{+\infty}\frac{\mathrm{d}x}{x^2}$.`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 1 },
    { title: r`Convergence de $\int_1^{+\infty}\frac{dx}{x}$`, prompt: r`Vrai ou faux : l'intégrale $\displaystyle\int_1^{+\infty}\frac{\mathrm{d}x}{x}$ converge. Répondre par « vrai » ou par « faux ».`, type: "short", answer: { type: "short", accepted: ["faux"] }, difficulty: 1 },
    { title: r`Intégrale de $\ln x$ sur $]0\,;\,1]$`, prompt: r`Calculer $\displaystyle\int_0^1\ln x\,\mathrm{d}x$.`, type: "numeric", answer: { type: "numeric", value: -1 }, difficulty: 1 },
    { title: r`Intégrale de $\frac{1}{x^3}$ sur $[1\,;\,+\infty[$`, prompt: r`Que vaut $\displaystyle\int_1^{+\infty}\frac{\mathrm{d}x}{x^3}$ ?`, type: "qcm", options: [r`$\dfrac13$`, r`$1$`, r`$\dfrac12$`, r`$+\infty$`], answer: { type: "qcm", correct: [2] }, difficulty: 1 },
    { title: r`Arrondi de $\int_1^{+\infty}e^{-2x}$`, prompt: r`Donner une valeur approchée à $10^{-3}$ près de $\displaystyle\int_1^{+\infty}\mathrm{e}^{-2x}\,\mathrm{d}x$.`, type: "numeric", answer: { type: "numeric", value: 0.068, tolerance: 0.0005 }, difficulty: 2 },
    { title: r`Intégrale de $\frac{1}{\sqrt x}$ sur $]0\,;\,1]$`, prompt: r`Que vaut $\displaystyle\int_0^1\frac{\mathrm{d}x}{\sqrt x}$ ?`, type: "qcm", options: [r`$\dfrac12$`, r`$1$`, r`$2$`, r`$+\infty$`], answer: { type: "qcm", correct: [2] }, difficulty: 2 },
    { title: r`Intégrale de $\frac{1}{x^2}$ sur $[2\,;\,+\infty[$`, prompt: r`Calculer $\displaystyle\int_2^{+\infty}\frac{\mathrm{d}x}{x^2}$.`, type: "numeric", answer: { type: "numeric", value: 0.5 }, difficulty: 2 },
    { title: r`Expression de $\int_1^x\frac{dt}{t^2}$`, prompt: r`Pour $x>1$, donner l'expression de $\displaystyle\int_1^x\frac{\mathrm{d}t}{t^2}$ en fonction de $x$.`, type: "expression", answer: { type: "expression", expected: "1-1/x" }, difficulty: 2 },
    { title: r`Valeurs d'intégrales généralisées`, prompt: r`Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`$\displaystyle\int_1^{+\infty}\frac{\mathrm{d}x}{x^2}=1$.`, r`$\displaystyle\int_1^{+\infty}\mathrm{e}^{-x}\,\mathrm{d}x=\mathrm{e}^{-1}$.`, r`$\displaystyle\int_0^1\ln x\,\mathrm{d}x=-1$.`, r`$\displaystyle\int_1^{+\infty}\frac{\mathrm{d}x}{x}=1$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 2 },
    { title: r`Intégrale de $x^2e^{-x}$ sur $[0\,;\,+\infty[$`, prompt: r`Que vaut $\displaystyle\int_0^{+\infty}x^2\mathrm{e}^{-x}\,\mathrm{d}x$ ?`, type: "qcm", options: [r`$6$`, r`$4$`, r`$2$`, r`$1$`], answer: { type: "qcm", correct: [2] }, difficulty: 3 },
    { title: r`Intégrale de $\frac{\ln x}{x^2}$ sur $[1\,;\,+\infty[$`, prompt: r`Calculer $\displaystyle\int_1^{+\infty}\frac{\ln x}{x^2}\,\mathrm{d}x$.`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 3 },
    { title: r`Intégrale de $x\ln x$ sur $]0\,;\,1]$`, prompt: r`Calculer $\displaystyle\int_0^1 x\ln x\,\mathrm{d}x$.`, type: "numeric", answer: { type: "numeric", value: -0.25 }, difficulty: 3 },
    { title: r`Convergence d'intégrales de référence`, prompt: r`Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`$\displaystyle\int_1^{+\infty}\frac{\mathrm{d}x}{x^3}$ converge et vaut $\dfrac12$.`, r`$\displaystyle\int_0^1\frac{\mathrm{d}x}{\sqrt x}$ converge et vaut $2$.`, r`$\displaystyle\int_1^{+\infty}\frac{\mathrm{d}x}{\sqrt x}$ converge.`, r`$\displaystyle\int_0^1\ln x\,\mathrm{d}x$ converge et vaut $-1$.`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 3 },
    { title: r`Intégrale de $e^{-x}\sin x$ sur $[0\,;\,+\infty[$`, prompt: r`Que vaut $\displaystyle\int_0^{+\infty}\mathrm{e}^{-x}\sin x\,\mathrm{d}x$ ?`, type: "qcm", options: [r`$1$`, r`$0$`, r`$\dfrac12$`, r`$+\infty$`], answer: { type: "qcm", correct: [2] }, difficulty: 3 },
    { title: r`Intégrale de $\frac{(\ln x)^2}{x^2}$ sur $[1\,;\,+\infty[$`, prompt: r`Calculer $\displaystyle\int_1^{+\infty}\frac{(\ln x)^2}{x^2}\,\mathrm{d}x$.`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 4 },
    { title: r`Intégrale de $e^{-\sqrt x}$ sur $[0\,;\,+\infty[$`, prompt: r`Que vaut $\displaystyle\int_0^{+\infty}\mathrm{e}^{-\sqrt x}\,\mathrm{d}x$ ?`, type: "qcm", options: [r`$1$`, r`$2$`, r`$4$`, r`$+\infty$`], answer: { type: "qcm", correct: [1] }, difficulty: 4 },
    { title: r`Intégrales de Riemann généralisées`, prompt: r`Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`Pour tout $\alpha>1$, $\displaystyle\int_1^{+\infty}\frac{\mathrm{d}x}{x^\alpha}$ converge et vaut $\dfrac{1}{\alpha-1}$.`, r`Pour tout $\alpha\le1$, $\displaystyle\int_1^{+\infty}\frac{\mathrm{d}x}{x^\alpha}$ diverge.`, r`$\displaystyle\int_1^{+\infty}\frac{\mathrm{d}x}{x^{3/2}}=\dfrac32$.`, r`$\displaystyle\int_0^1\frac{\mathrm{d}x}{x^\alpha}$ converge si et seulement si $\alpha<1$.`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 4 },
    { title: r`Intégrale de $\frac{\ln x}{\sqrt x}$ sur $]0\,;\,1]$`, prompt: r`Calculer $\displaystyle\int_0^1\frac{\ln x}{\sqrt x}\,\mathrm{d}x$.`, type: "numeric", answer: { type: "numeric", value: -4 }, difficulty: 4 },
    { title: r`Intégrale de $\frac{\ln x}{1+x^2}$ sur $]0\,;\,+\infty[$`, prompt: r`Que vaut $\displaystyle\int_0^{+\infty}\frac{\ln x}{1+x^2}\,\mathrm{d}x$ ?`, type: "qcm", options: [r`$0$`, r`$\dfrac{\pi}{2}$`, r`$1$`, r`$+\infty$`], answer: { type: "qcm", correct: [0] }, difficulty: 4 },
  ],
  "tle-integration-p10-s5": [
    { title: r`Dérivée de $\int_0^x e^{-t^2}\,dt$`, prompt: r`Que vaut $\dfrac{\mathrm{d}}{\mathrm{d}x}\displaystyle\int_0^x\mathrm{e}^{-t^2}\,\mathrm{d}t$ ?`, type: "qcm", options: [r`$\mathrm{e}^{-x^2}$`, r`$-2x\,\mathrm{e}^{-x^2}$`, r`$\mathrm{e}^{-x}$`, r`$2x\,\mathrm{e}^{-x^2}$`], answer: { type: "qcm", correct: [0] }, difficulty: 1 },
    { title: r`Dérivée de $\int_0^x\frac{dt}{1+t^2}$ en $1$`, prompt: r`Soit $F(x)=\displaystyle\int_0^x\frac{\mathrm{d}t}{1+t^2}$. Calculer $F'(1)$.`, type: "numeric", answer: { type: "numeric", value: 0.5 }, difficulty: 1 },
    { title: r`Dérivée d'une intégrale à borne variable`, prompt: r`Vrai ou faux : si $f$ est continue sur un intervalle $I$ contenant $a$, alors la fonction $F(x)=\displaystyle\int_a^x f(t)\,\mathrm{d}t$ est dérivable sur $I$ et $F'(x)=f(x)$. Répondre par « vrai » ou par « faux ».`, type: "short", answer: { type: "short", accepted: ["vrai"] }, difficulty: 1 },
    { title: r`Dérivée de $\int_0^{x^2}\frac{dt}{1+t}$ en $1$`, prompt: r`Soit $F(x)=\displaystyle\int_0^{x^2}\frac{\mathrm{d}t}{1+t}$. Calculer $F'(1)$.`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 1 },
    { title: r`Dérivée de $\int_x^{2x} f(t)\,dt$`, prompt: r`Pour $f$ continue, que vaut $\dfrac{\mathrm{d}}{\mathrm{d}x}\displaystyle\int_x^{2x}f(t)\,\mathrm{d}t$ ?`, type: "qcm", options: [r`$f(2x)-f(x)$`, r`$2f(2x)+f(x)$`, r`$2f(2x)-f(x)$`, r`$f(2x)$`], answer: { type: "qcm", correct: [2] }, difficulty: 1 },
    { title: r`Arrondi de $F'(1)$ pour $F(x)=\int_1^{x^2}e^{-t^2}dt$`, prompt: r`Soit $F(x)=\displaystyle\int_1^{x^2}\mathrm{e}^{-t^2}\,\mathrm{d}t$. Donner une valeur approchée à $10^{-3}$ près de $F'(1)$.`, type: "numeric", answer: { type: "numeric", value: 0.736, tolerance: 0.0005 }, difficulty: 2 },
    { title: r`Dérivée de $\int_0^{x^2}e^{-t}\,dt$`, prompt: r`Que vaut $\dfrac{\mathrm{d}}{\mathrm{d}x}\displaystyle\int_0^{x^2}\mathrm{e}^{-t}\,\mathrm{d}t$ ?`, type: "qcm", options: [r`$\mathrm{e}^{-x^2}$`, r`$2x\,\mathrm{e}^{-x^2}$`, r`$-2x\,\mathrm{e}^{-x^2}$`, r`$2x\,\mathrm{e}^{-x}$`], answer: { type: "qcm", correct: [1] }, difficulty: 2 },
    { title: r`Dérivée de $\int_0^x\ln(1+t^2)\,dt$`, prompt: r`Donner l'expression de la dérivée de $F(x)=\displaystyle\int_0^x\ln(1+t^2)\,\mathrm{d}t$ pour $x\in\mathbb{R}$.`, type: "expression", answer: { type: "expression", expected: "ln(1+x^2)" }, difficulty: 2 },
    { title: r`Dérivée de $\int_x^{x^2}\frac{dt}{t}$ en $1$`, prompt: r`Soit $F(x)=\displaystyle\int_x^{x^2}\frac{\mathrm{d}t}{t}$ pour $x>0$. Calculer $F'(1)$.`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 2 },
    { title: r`Formule générale de dérivation`, prompt: r`Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`Si $f$ est continue, $\dfrac{\mathrm{d}}{\mathrm{d}x}\displaystyle\int_a^x f(t)\,\mathrm{d}t=f(x)$.`, r`$\dfrac{\mathrm{d}}{\mathrm{d}x}\displaystyle\int_a^b f(t)\,\mathrm{d}t=0$.`, r`Si $f$ est continue et $u,v$ dérivables, $\dfrac{\mathrm{d}}{\mathrm{d}x}\displaystyle\int_{u(x)}^{v(x)}f(t)\,\mathrm{d}t=f(v(x))v'(x)-f(u(x))u'(x)$.`, r`$\dfrac{\mathrm{d}}{\mathrm{d}x}\displaystyle\int_0^{x^2}\mathrm{e}^{-t^2}\,\mathrm{d}t=\mathrm{e}^{-x^4}$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 2 },
    { title: r`Limite de $\frac{1}{x}\int_0^x\cos(t^2)\,dt$`, prompt: r`Calculer $\displaystyle\lim_{x\to0}\frac{1}{x}\int_0^x\cos(t^2)\,\mathrm{d}t$.`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 3 },
    { title: r`Limite de $\frac{1}{x^3}\int_0^x\sin(t^2)\,dt$`, prompt: r`Que vaut $\displaystyle\lim_{x\to0}\frac{1}{x^3}\int_0^x\sin(t^2)\,\mathrm{d}t$ ?`, type: "qcm", options: [r`$0$`, r`$\dfrac13$`, r`$1$`, r`$\dfrac16$`], answer: { type: "qcm", correct: [1] }, difficulty: 3 },
    { title: r`Dérivée de $\int_x^{2x}\frac{dt}{1+t^2}$ en $1$`, prompt: r`Soit $F(x)=\displaystyle\int_x^{2x}\frac{\mathrm{d}t}{1+t^2}$. Calculer $F'(1)$.`, type: "numeric", answer: { type: "numeric", value: -0.1 }, difficulty: 3 },
    { title: r`Étude de $F(x)=\int_0^{x^2}e^{-t^2}\,dt$`, prompt: r`Soit $F(x)=\displaystyle\int_0^{x^2}\mathrm{e}^{-t^2}\,\mathrm{d}t$. Quelles affirmations sont vraies ?`, type: "multi", options: [r`Pour tout $x\in\mathbb{R}$, $F'(x)=2x\,\mathrm{e}^{-x^4}$.`, r`$F$ est croissante sur $[0\,;\,+\infty[$.`, r`$F'(1)=\mathrm{e}^{-1}$.`, r`Pour tout $x\in\mathbb{R}$, $F''(x)=(2-8x^4)\mathrm{e}^{-x^4}$.`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 3 },
    { title: r`Dérivée de $\int_x^{x^2}\cos t\,dt$ en $0$`, prompt: r`Soit $F(x)=\displaystyle\int_x^{x^2}\cos t\,\mathrm{d}t$. Que vaut $F'(0)$ ?`, type: "qcm", options: [r`$0$`, r`$-1$`, r`$1$`, r`$2$`], answer: { type: "qcm", correct: [1] }, difficulty: 3 },
    { title: r`Arrondi de $F''(1)$ pour $F(x)=\int_0^{x^2}e^{-t^2}dt$`, prompt: r`Soit $F(x)=\displaystyle\int_0^{x^2}\mathrm{e}^{-t^2}\,\mathrm{d}t$. Donner une valeur approchée à $10^{-3}$ près de $F''(1)$.`, type: "numeric", answer: { type: "numeric", value: -2.207, tolerance: 0.0005 }, difficulty: 4 },
    { title: r`Limite de $\frac{1}{x^6}\int_0^{x^2}\ln(1+t^2)\,dt$`, prompt: r`Que vaut $\displaystyle\lim_{x\to0}\frac{1}{x^6}\int_0^{x^2}\ln(1+t^2)\,\mathrm{d}t$ ?`, type: "qcm", options: [r`$\dfrac13$`, r`$\dfrac12$`, r`$0$`, r`$3$`], answer: { type: "qcm", correct: [0] }, difficulty: 4 },
    { title: r`Étude de $F(x)=\int_0^x(x-t)f(t)\,dt$`, prompt: r`Soit $f$ continue sur $\mathbb{R}$ et $F(x)=\displaystyle\int_0^x(x-t)f(t)\,\mathrm{d}t$. Quelles affirmations sont vraies ?`, type: "multi", options: [r`$F'(x)=\displaystyle\int_0^x f(t)\,\mathrm{d}t$.`, r`$F''(x)=f(x)$.`, r`$F(0)=F'(0)=0$.`, r`$F'(x)=f(x)$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 4 },
    { title: r`Limite de $\frac{1}{x^5}\left(\int_0^x\cos(t^2)\,dt-x\right)$`, prompt: r`Calculer $\displaystyle\lim_{x\to0}\frac{1}{x^5}\left(\int_0^x\cos(t^2)\,\mathrm{d}t-x\right)$.`, type: "numeric", answer: { type: "numeric", value: -0.1 }, difficulty: 4 },
    { title: r`Dérivée seconde de $\int_0^x(x-t)e^{-t}\,dt$`, prompt: r`Pour $x>0$, on pose $F(x)=\displaystyle\int_0^x(x-t)\mathrm{e}^{-t}\,\mathrm{d}t$. Que vaut $F''(x)$ ?`, type: "qcm", options: [r`$-\mathrm{e}^{-x}$`, r`$\mathrm{e}^{-x}$`, r`$x\,\mathrm{e}^{-x}$`, r`$\mathrm{e}^{-x}-1$`], answer: { type: "qcm", correct: [1] }, difficulty: 4 },
  ],
  "tle-integration-p10-s6": [
    { title: r`Inégalité de la moyenne`, prompt: r`Si $f$ est continue sur $[a\,;\,b]$ avec $a<b$ et $\lvert f\rvert\le M$, alors $\left\lvert\displaystyle\int_a^b f(t)\,\mathrm{d}t\right\rvert$ est majoré par :`, type: "qcm", options: [r`$M$`, r`$M(b-a)$`, r`$M(b-a)^2$`, r`$\dfrac{M}{b-a}$`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Arrondi de $\int_0^1 e^x\,dx$`, prompt: r`Donner une valeur approchée à $10^{-3}$ près de $\displaystyle\int_0^1\mathrm{e}^x\,\mathrm{d}x$.`, type: "numeric", answer: { type: "numeric", value: 1.718, tolerance: 0.0005 }, difficulty: 1 },
    { title: r`Positivité et croissance de l'intégrale`, prompt: r`Vrai ou faux : si $0\le f\le M$ sur $[a\,;\,b]$ avec $a<b$, alors $0\le\displaystyle\int_a^b f(t)\,\mathrm{d}t\le M(b-a)$. Répondre par « vrai » ou par « faux ».`, type: "short", answer: { type: "short", accepted: ["vrai"] }, difficulty: 1 },
    { title: r`Majoration avec $M=5$ sur $[0\,;\,2]$`, prompt: r`Si $f$ est continue sur $[0\,;\,2]$ et vérifie $\lvert f\rvert\le5$, quelle majoration obtient-on pour $\left\lvert\displaystyle\int_0^2 f(t)\,\mathrm{d}t\right\rvert$ ?`, type: "numeric", answer: { type: "numeric", value: 10 }, difficulty: 1 },
    { title: r`Inégalité exponentielle`, prompt: r`Pour tout réel $u$, on a $\mathrm{e}^u\ge$ :`, type: "qcm", options: [r`$2+u$`, r`$1+u$`, r`$1-u$`, r`$1+u^2$`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Majoration de $\int_0^1\frac{x}{1+x^2}\,dx$`, prompt: r`Pour $x\in[0\,;\,1]$, on a $\frac12\le\frac{1}{1+x^2}\le1$. En déduire une majoration de $I=\displaystyle\int_0^1\frac{x}{1+x^2}\,\mathrm{d}x$ et donner cette majoration.`, type: "numeric", answer: { type: "numeric", value: 0.5 }, difficulty: 2 },
    { title: r`Majoration de $\int_0^1e^{x^2}dx$ par $e-1$`, prompt: r`Sur $[0\,;\,1]$, on a $x^2\le x$. Quelle majoration de $\displaystyle\int_0^1\mathrm{e}^{x^2}\,\mathrm{d}x$ obtient-on en intégrant $\mathrm{e}^{x^2}\le\mathrm{e}^x$ ?`, type: "qcm", options: [r`$\dfrac43$`, r`$1$`, r`$\mathrm{e}-1$`, r`$\mathrm{e}$`], answer: { type: "qcm", correct: [2] }, difficulty: 2 },
    { title: r`Borne inférieure $\frac43$`, prompt: r`En utilisant $\mathrm{e}^u\ge1+u$, on minore $\displaystyle\int_0^1\mathrm{e}^{x^2}\,\mathrm{d}x$ par $\displaystyle\int_0^1(1+x^2)\,\mathrm{d}x$. Donner la valeur arrondie à $10^{-3}$ près de cette borne inférieure.`, type: "numeric", answer: { type: "numeric", value: 1.333, tolerance: 0.0005 }, difficulty: 2 },
    { title: r`Majoration fine de $\ln2$`, prompt: r`Pour $x\in[0\,;\,1]$, on a $\frac{1}{1+x}\le1-\frac{x}{2}$. Donner la borne supérieure de $\ln2=\displaystyle\int_0^1\frac{\mathrm{d}x}{1+x}$ obtenue en intégrant cette inégalité.`, type: "numeric", answer: { type: "numeric", value: 0.75 }, difficulty: 2 },
    { title: r`Propriétés des inégalités d'intégration`, prompt: r`Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`Pour $f$ continue sur $[a\,;\,b]$ avec $\lvert f\rvert\le M$, $\left\lvert\displaystyle\int_a^b f(t)\,\mathrm{d}t\right\rvert\le M(b-a)$.`, r`Si $0\le f\le g$ sur $[a\,;\,b]$, alors $\displaystyle\int_a^b f(t)\,\mathrm{d}t\le\int_a^b g(t)\,\mathrm{d}t$.`, r`Pour tout $u\in\mathbb{R}$, $\mathrm{e}^u\ge1+u$.`, r`Pour tout $x\in[0\,;\,1]$, $\mathrm{e}^{x^2}\ge\mathrm{e}^x$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 2 },
    { title: r`Valeur compatible avec l'encadrement`, prompt: r`On sait que $\frac43\le K\le\mathrm{e}-1$ pour $K=\displaystyle\int_0^1\mathrm{e}^{x^2}\,\mathrm{d}x$. Laquelle des valeurs suivantes est compatible avec cet encadrement ?`, type: "qcm", options: [r`$1{,}1$`, r`$1{,}3$`, r`$1{,}5$`, r`$1{,}8$`], answer: { type: "qcm", correct: [2] }, difficulty: 3 },
    { title: r`Borne inférieure renforcée de $\int_0^1e^{x^2}dx$`, prompt: r`En utilisant $\mathrm{e}^u\ge1+u+\frac{u^2}{2}$, on minore $\displaystyle\int_0^1\mathrm{e}^{x^2}\,\mathrm{d}x$ par $\displaystyle\int_0^1\left(1+x^2+\frac{x^4}{2}\right)\mathrm{d}x$. Donner la valeur arrondie à $10^{-3}$ de cette borne.`, type: "numeric", answer: { type: "numeric", value: 1.433, tolerance: 0.0005 }, difficulty: 3 },
    { title: r`Borne inférieure de $\int_0^1\sin x\,dx$`, prompt: r`En utilisant $\sin x\ge x-\frac{x^3}{6}$ sur $[0\,;\,1]$, donner une borne inférieure de $\displaystyle\int_0^1\sin x\,\mathrm{d}x$ arrondie à $10^{-3}$ près.`, type: "numeric", answer: { type: "numeric", value: 0.458, tolerance: 0.0005 }, difficulty: 3 },
    { title: r`Comparaisons d'intégrales sur $[0\,;\,1]$`, prompt: r`Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`$\displaystyle\int_0^1\frac{x}{1+x^2}\,\mathrm{d}x\ge\frac14$.`, r`$\displaystyle\int_0^1\mathrm{e}^{x^2}\,\mathrm{d}x\ge\frac43$.`, r`$\displaystyle\int_0^1\mathrm{e}^{x^2}\,\mathrm{d}x\le\mathrm{e}-1$.`, r`$\displaystyle\int_0^1\sin x\,\mathrm{d}x\ge\frac12$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 3 },
    { title: r`Encadrement de $\int_0^1\ln(1+x)\,dx$`, prompt: r`On pose $I=\displaystyle\int_0^1\ln(1+x)\,\mathrm{d}x$. Sachant que pour $x\ge0$, $x-\frac{x^2}{2}\le\ln(1+x)\le x$, lequel des encadrements suivants obtient-on ?`, type: "qcm", options: [r`$\dfrac13\le I\le\dfrac12$`, r`$\dfrac14\le I\le\dfrac12$`, r`$\dfrac13\le I\le1$`, r`$\dfrac12\le I\le1$`], answer: { type: "qcm", correct: [0] }, difficulty: 3 },
    { title: r`Majoration raffinée par la corde`, prompt: r`Pour $u\in[0\,;\,1]$, la convexité de l'exponentielle donne $\mathrm{e}^u\le1+(\mathrm{e}-1)u$. En déduire une majoration de $\displaystyle\int_0^1\mathrm{e}^{x^2}\,\mathrm{d}x$ et donner sa valeur arrondie à $10^{-3}$.`, type: "numeric", answer: { type: "numeric", value: 1.573, tolerance: 0.0005 }, difficulty: 4 },
    { title: r`Encadrement de $\ln2$ par la série géométrique`, prompt: r`Pour $x\in[0\,;\,1]$, on a $1-x+x^2-x^3\le\frac{1}{1+x}$. En intégrant cette inégalité sur $[0\,;\,1]$, quelle borne inférieure obtient-on pour $\ln2$ ?`, type: "qcm", options: [r`$\dfrac{7}{12}$`, r`$\dfrac56$`, r`$\dfrac34$`, r`$\dfrac23$`], answer: { type: "qcm", correct: [0] }, difficulty: 4 },
    { title: r`Encadrements raffinés de $\int_0^1e^{x^2}dx$`, prompt: r`Parmi les affirmations suivantes sur $\displaystyle\int_0^1\mathrm{e}^{x^2}\,\mathrm{d}x$, lesquelles sont vraies ?`, type: "multi", options: [r`Pour tout $u\in[0\,;\,1]$, $\mathrm{e}^u\le1+(\mathrm{e}-1)u$.`, r`$\displaystyle\int_0^1\mathrm{e}^{x^2}\,\mathrm{d}x\le1+\frac{\mathrm{e}-1}{3}$.`, r`Pour tout $u\ge0$, $\mathrm{e}^u\ge1+u+\frac{u^2}{2}$.`, r`$\displaystyle\int_0^1\mathrm{e}^{x^2}\,\mathrm{d}x\le\frac43$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 4 },
    { title: r`Borne inférieure d'ordre $6$ pour $\int_0^1e^{x^2}dx$`, prompt: r`En utilisant $\mathrm{e}^u\ge1+u+\frac{u^2}{2}+\frac{u^3}{6}$ pour $u\ge0$, donner une borne inférieure de $\displaystyle\int_0^1\mathrm{e}^{x^2}\,\mathrm{d}x$ arrondie à $10^{-3}$ près.`, type: "numeric", answer: { type: "numeric", value: 1.457, tolerance: 0.0005 }, difficulty: 4 },
    { title: r`Valeur incompatible avec l'encadrement raffiné`, prompt: r`On admet que $\frac{43}{30}\le K\le1+\frac{\mathrm{e}-1}{3}$ pour $K=\displaystyle\int_0^1\mathrm{e}^{x^2}\,\mathrm{d}x$. Laquelle des valeurs suivantes est incompatible avec cet encadrement ?`, type: "qcm", options: [r`$1{,}45$`, r`$1{,}50$`, r`$1{,}55$`, r`$1{,}60$`], answer: { type: "qcm", correct: [3] }, difficulty: 4 },
  ],
  "tle-integration-p10-s7": [
    { title: r`Nature de $F_a(x)=\int_a^x f(t)\,dt$`, prompt: r`Soit $f$ continue sur un intervalle $I$ et $a\in I$. La fonction $F_a(x)=\displaystyle\int_a^x f(t)\,\mathrm{d}t$ est :`, type: "qcm", options: [r`la dérivée de $f$`, r`une primitive de $f$ valant $1$ en $a$`, r`l'unique primitive de $f$ qui s'annule en $a$`, r`une fonction dont la dérivée est $f(a)$`], answer: { type: "qcm", correct: [2] }, difficulty: 1 },
    { title: r`Valeur de $\int_0^1(2t+1)\,dt$`, prompt: r`Calculer $\displaystyle\int_0^1(2t+1)\,\mathrm{d}t$.`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 1 },
    { title: r`Écart entre deux primitives`, prompt: r`Vrai ou faux : deux primitives $F$ et $G$ d'une même fonction $f$ continue sur un intervalle $I$ diffèrent d'une constante, c'est-à-dire $G(x)=F(x)+C$ pour tout $x\in I$. Répondre par « vrai » ou par « faux ».`, type: "short", answer: { type: "short", accepted: ["vrai"] }, difficulty: 1 },
    { title: r`Dérivée de $\int_1^x\frac{dt}{t}$ en $2$`, prompt: r`Soit $F(x)=\displaystyle\int_1^x\frac{\mathrm{d}t}{t}$ pour $x>0$. Calculer $F'(2)$.`, type: "numeric", answer: { type: "numeric", value: 0.5 }, difficulty: 1 },
    { title: r`Ensemble des primitives`, prompt: r`Si $F$ est une primitive de $f$ sur un intervalle $I$, l'ensemble des primitives de $f$ sur $I$ est :`, type: "qcm", options: [r`$\{F(x)+C : C\in\mathbb{R}\}$`, r`$\{F(x)\}$`, r`$\{C\,F(x) : C\in\mathbb{R}\}$`, r`$\{F(Cx) : C\in\mathbb{R}\}$`], answer: { type: "qcm", correct: [0] }, difficulty: 1 },
    { title: r`Arrondi de $F'(1)$ pour $F(x)=\int_0^{x^2}e^t\,dt$`, prompt: r`Soit $F(x)=\displaystyle\int_0^{x^2}\mathrm{e}^t\,\mathrm{d}t$. Donner une valeur approchée à $10^{-3}$ près de $F'(1)$.`, type: "numeric", answer: { type: "numeric", value: 5.437, tolerance: 0.0005 }, difficulty: 2 },
    { title: r`Dérivée de $\int_0^x(t^2+1)\,dt$`, prompt: r`Soit $F(x)=\displaystyle\int_0^x(t^2+1)\,\mathrm{d}t$. Que vaut $F'(x)$ ?`, type: "qcm", options: [r`$2x$`, r`$\dfrac{x^3}{3}+x$`, r`$x^2+1$`, r`$x^2$`], answer: { type: "qcm", correct: [2] }, difficulty: 2 },
    { title: r`Dérivée seconde de $\int_0^x(t^3-t)\,dt$ en $1$`, prompt: r`Soit $F(x)=\displaystyle\int_0^x(t^3-t)\,\mathrm{d}t$. Calculer $F''(1)$.`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 2 },
    { title: r`Dérivée de $\int_0^x t e^{t^2}\,dt$`, prompt: r`Donner l'expression de la dérivée de $F(x)=\displaystyle\int_0^x t\,\mathrm{e}^{t^2}\,\mathrm{d}t$.`, type: "expression", answer: { type: "expression", expected: "x*exp(x^2)" }, difficulty: 2 },
    { title: r`Théorème fondamental et primitives`, prompt: r`Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`Si $f$ est continue sur $I$ et $a\in I$, alors $x\mapsto\displaystyle\int_a^x f(t)\,\mathrm{d}t$ est dérivable sur $I$ et a pour dérivée $f$.`, r`Deux primitives d'une même fonction continue sur un intervalle diffèrent d'une constante.`, r`Toute fonction continue sur un intervalle admet des primitives sur cet intervalle.`, r`Si $F$ est une primitive de $f$, alors $\displaystyle\int_a^b f(t)\,\mathrm{d}t=F(a)-F(b)$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 2 },
    { title: r`Limite de $\frac{1}{x^2}\int_0^x\ln(1+t)\,dt$`, prompt: r`Calculer $\displaystyle\lim_{x\to0}\frac{1}{x^2}\int_0^x\ln(1+t)\,\mathrm{d}t$.`, type: "numeric", answer: { type: "numeric", value: 0.5 }, difficulty: 3 },
    { title: r`Limite de $\frac{F(x)}{x}$`, prompt: r`Soit $f$ continue sur $\mathbb{R}$ avec $f(0)=2$ et $F(x)=\displaystyle\int_0^x f(t)\,\mathrm{d}t$. Que vaut $\displaystyle\lim_{x\to0}\frac{F(x)}{x}$ ?`, type: "qcm", options: [r`$0$`, r`$2$`, r`$1$`, r`$+\infty$`], answer: { type: "qcm", correct: [1] }, difficulty: 3 },
    { title: r`Résolution de $F(x)=\frac{\pi}{4}$`, prompt: r`Soit $F(x)=\displaystyle\int_0^x\frac{\mathrm{d}t}{1+t^2}$. Résoudre l'équation $F(x)=\frac{\pi}{4}$.`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 3 },
    { title: r`Propriétés de $F(x)=\int_0^xe^{-t^2}\,dt$`, prompt: r`Soit $F(x)=\displaystyle\int_0^x\mathrm{e}^{-t^2}\,\mathrm{d}t$. Quelles affirmations sont vraies ?`, type: "multi", options: [r`$F'$ est paire sur $\mathbb{R}$.`, r`$F$ est croissante sur $\mathbb{R}$.`, r`$F$ est concave sur $[0\,;\,+\infty[$.`, r`$F$ n'est pas majorée sur $\mathbb{R}$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 3 },
    { title: r`Primitive d'une fonction impaire`, prompt: r`Soit $f$ continue et impaire sur $\mathbb{R}$, et $F(x)=\displaystyle\int_0^x f(t)\,\mathrm{d}t$. La fonction $F$ est :`, type: "qcm", options: [r`impaire`, r`paire`, r`ni paire ni impaire`, r`constante`], answer: { type: "qcm", correct: [1] }, difficulty: 3 },
    { title: r`Limite de $\frac{6}{x^4}\int_0^x(\sin t-t)\,dt$`, prompt: r`Calculer $\displaystyle\lim_{x\to0}\frac{6}{x^4}\int_0^x(\sin t-t)\,\mathrm{d}t$.`, type: "numeric", answer: { type: "numeric", value: -0.25 }, difficulty: 4 },
    { title: r`Limite de $\int_0^x e^{-t^2}\,dt$ en $+\infty$`, prompt: r`Que vaut $\displaystyle\lim_{x\to+\infty}\int_0^x\mathrm{e}^{-t^2}\,\mathrm{d}t$ ?`, type: "qcm", options: [r`$0$`, r`$+\infty$`, r`$\dfrac{\sqrt\pi}{2}$`, r`$1$`], answer: { type: "qcm", correct: [2] }, difficulty: 4 },
    { title: r`Étude de $F(x)=\int_0^x\frac{\sin t}{t}\,dt$`, prompt: r`On pose $F(x)=\displaystyle\int_0^x\frac{\sin t}{t}\,\mathrm{d}t$, prolongée par continuité en $0$. Quelles affirmations sont vraies ?`, type: "multi", options: [r`$F$ est dérivable sur $\mathbb{R}$, avec $F'(x)=\dfrac{\sin x}{x}$ pour $x\ne0$ et $F'(0)=1$.`, r`$F$ est impaire.`, r`$F$ est croissante sur $[0\,;\,\pi]$.`, r`$F(\pi)=0$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 4 },
    { title: r`Limite de $\frac{6}{x^3}\int_0^x(e^{t^2}-1)\,dt$`, prompt: r`Calculer $\displaystyle\lim_{x\to0}\frac{6}{x^3}\int_0^x\left(\mathrm{e}^{t^2}-1\right)\mathrm{d}t$.`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 4 },
    { title: r`Affirmation fausse sur les primitives`, prompt: r`Soit $f$ continue sur $\mathbb{R}$ et $F(x)=\displaystyle\int_0^x f(t)\,\mathrm{d}t$. Laquelle des affirmations suivantes est fausse ?`, type: "qcm", options: [r`$F$ est l'unique primitive de $f$ qui s'annule en $0$.`, r`Si $f$ est paire, alors $F$ est impaire.`, r`Si $f$ est impaire, alors $F$ est paire.`, r`Si $f$ est impaire, alors $F$ est impaire.`], answer: { type: "qcm", correct: [3] }, difficulty: 4 },
  ],
  "tle-integration-p11-s0": [
    { title: r`Primitive de x au cube sur les réels`, prompt: r`Une primitive sur $\mathbb{R}$ de la fonction $x\mapsto x^3$ est :`, type: "qcm", options: [r`$3x^2$`, r`$\frac{x^4}{4}$`, r`$\frac{x^4}{3}$`, r`$4x^4$`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Primitive de deux x nulle en zéro évaluée en deux`, prompt: r`Soit $F$ la primitive de $f(x)=2x$ sur $\mathbb{R}$ telle que $F(0)=0$. Que vaut $F(2)$ ?`, type: "numeric", answer: { type: "numeric", value: 4 }, difficulty: 1 },
    { title: r`Exponentielle primitive d'elle-même`, prompt: r`La fonction $x\mapsto \mathrm{e}^x$ est-elle une primitive d'elle-même sur $\mathbb{R}$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 1 },
    { title: r`Reconnaître des primitives usuelles`, prompt: r`Quelles affirmations sont vraies ?`, type: "multi", options: [r`$x\mapsto \sin x$ est une primitive de $x\mapsto \cos x$ sur $\mathbb{R}$.`, r`$x\mapsto -\cos x$ est une primitive de $x\mapsto \sin x$ sur $\mathbb{R}$.`, r`$x\mapsto \ln x$ est une primitive de $x\mapsto \frac{1}{x}$ sur $]0\,;\,+\infty[$.`, r`$x\mapsto \sqrt x$ est une primitive de $x\mapsto \frac{1}{\sqrt x}$ sur $]0\,;\,+\infty[$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 1 },
    { title: r`Primitive d'une constante prenant une valeur imposée`, prompt: r`Soit $F$ la primitive de $f(x)=3$ sur $\mathbb{R}$ telle que $F(1)=5$. Que vaut $F(4)$ ?`, type: "numeric", answer: { type: "numeric", value: 14 }, difficulty: 1 },
    { title: r`Primitive de x carré nulle en zéro évaluée en trois`, prompt: r`Soit $F$ la primitive de $f(x)=x^2$ sur $\mathbb{R}$ telle que $F(0)=0$. Que vaut $F(3)$ ?`, type: "numeric", answer: { type: "numeric", value: 9 }, difficulty: 2 },
    { title: r`Primitive de l'inverse du carré sur les positifs`, prompt: r`Une primitive sur $]0\,;\,+\infty[$ de la fonction $x\mapsto \frac{1}{x^2}$ est :`, type: "qcm", options: [r`$-\frac{1}{x}$`, r`$\frac{1}{x}$`, r`$\ln x$`, r`$-\frac{2}{x^3}$`], answer: { type: "qcm", correct: [0] }, difficulty: 2 },
    { title: r`Primitive de moins cosinus`, prompt: r`La fonction $x\mapsto -\cos x$ est-elle une primitive de $x\mapsto \cos x$ sur $\mathbb{R}$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["non"] }, difficulty: 2 },
    { title: r`Vraies ou fausses primitives usuelles`, prompt: r`Quelles affirmations sont vraies (à constante près) ?`, type: "multi", options: [r`Une primitive de $x\mapsto \frac{1}{\sqrt x}$ sur $]0\,;\,+\infty[$ est $x\mapsto 2\sqrt x$.`, r`Une primitive de $x\mapsto \cos x$ sur $\mathbb{R}$ est $x\mapsto -\sin x$.`, r`Une primitive de $x\mapsto \mathrm{e}^x$ sur $\mathbb{R}$ est $x\mapsto \mathrm{e}^x$.`, r`Une primitive de $x\mapsto x^2$ sur $\mathbb{R}$ est $x\mapsto \frac{x^3}{3}$.`], answer: { type: "multi", correct: [0, 2, 3] }, difficulty: 2 },
    { title: r`Primitive de un sur x prenant la valeur deux en un`, prompt: r`Soit $F$ la primitive de $f(x)=\frac{1}{x}$ sur $]0\,;\,+\infty[$ telle que $F(1)=2$. Que vaut $F(\mathrm{e})$ ?`, type: "numeric", answer: { type: "numeric", value: 3 }, difficulty: 2 },
    { title: r`Primitive de un sur racine de x nulle en un`, prompt: r`Soit $F$ la primitive de $f(x)=\frac{1}{\sqrt x}$ sur $]0\,;\,+\infty[$ telle que $F(1)=0$. Quelle est l'expression de $F(x)$ ?`, type: "qcm", options: [r`$2\sqrt x-1$`, r`$\sqrt x-1$`, r`$2\sqrt x-2$`, r`$-\frac{2}{x}$`], answer: { type: "qcm", correct: [2] }, difficulty: 3 },
    { title: r`Primitive de x carré plus x nulle en zéro évaluée en trois`, prompt: r`Soit $F$ la primitive de $f(x)=x^2+x$ sur $\mathbb{R}$ telle que $F(0)=0$. Que vaut $F(3)$ ?`, type: "numeric", answer: { type: "numeric", value: 13.5 }, difficulty: 3 },
    { title: r`Primitive de un sur x carré vérifiant une condition`, prompt: r`Soit $f(x)=\frac{1}{x^2}$ sur $]0\,;\,+\infty[$ et $F$ la primitive de $f$ telle que $F(1)=3$. Quelles affirmations sont vraies ?`, type: "multi", options: [r`$F(x)=-\frac{1}{x}+4$ pour tout $x>0$.`, r`$F(2)=\frac{7}{2}$.`, r`$F(x)=-\frac{1}{x}+3$ pour tout $x>0$.`, r`$F'(x)=\frac{1}{x^2}$ pour tout $x>0$.`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 3 },
    { title: r`Sens de primitive avec logarithme et inverse`, prompt: r`La fonction $x\mapsto \frac{1}{x}$ est-elle une primitive de $x\mapsto \ln x$ sur $]0\,;\,+\infty[$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["non"] }, difficulty: 3 },
    { title: r`Primitive d'un polynôme vérifiant une condition en un`, prompt: r`Soit $F$ la primitive de $f(x)=3x^2-4x+1$ sur $\mathbb{R}$ telle que $F(1)=0$. Que vaut $F(2)$ ?`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 3 },
    { title: r`Primitive de un sur x nulle en deux évaluée en e carré`, prompt: r`Soit $F$ la primitive de $f(x)=\frac{1}{x}$ sur $]0\,;\,+\infty[$ telle que $F(2)=0$. Que vaut $F(\mathrm{e}^2)$ ?`, type: "qcm", options: [r`$2$`, r`$2+\ln 2$`, r`$\ln 2$`, r`$2-\ln 2$`], answer: { type: "qcm", correct: [3] }, difficulty: 4 },
    { title: r`Primitive de sinus vérifiant une condition en zéro`, prompt: r`Soit $F$ la primitive de $f(x)=\sin x$ sur $\mathbb{R}$ telle que $F(0)=1$. Que vaut $F(\pi)$ ?`, type: "numeric", answer: { type: "numeric", value: 3 }, difficulty: 4 },
    { title: r`Primitive de cosinus vérifiant une condition en zéro`, prompt: r`Soit $F$ la primitive de $f(x)=\cos x$ sur $\mathbb{R}$ telle que $F(0)=\frac{1}{2}$. Quelles affirmations sont vraies ?`, type: "multi", options: [r`$F(x)=\sin x+\frac{1}{2}$ pour tout $x\in\mathbb{R}$.`, r`$F(\pi)=\frac{1}{2}$.`, r`$F'(x)=-\sin x$ pour tout $x\in\mathbb{R}$.`, r`$F\left(\frac{\pi}{2}\right)=\frac{3}{2}$.`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 4 },
    { title: r`Primitive d'exponentielle nulle en zéro en logarithme de deux`, prompt: r`Soit $F$ la primitive de $f(x)=\mathrm{e}^x$ sur $\mathbb{R}$ telle que $F(0)=0$. A-t-on $F(\ln 2)=1$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 4 },
    { title: r`Forme générale des primitives d'une différence`, prompt: r`Toutes les primitives sur $]0\,;\,+\infty[$ de $f(x)=2x-\frac{1}{x^2}$ sont de la forme :`, type: "qcm", options: [r`$x^2+\frac{1}{x}+C$`, r`$x^2-\frac{1}{x}+C$`, r`$2-\frac{1}{x^2}+C$`, r`$x^2+\ln x+C$`], answer: { type: "qcm", correct: [0] }, difficulty: 4 },
  ],
  "tle-integration-p11-s1": [
    { title: r`Primitive de u prime sur u`, prompt: r`Pour $u$ dérivable et ne s'annulant pas sur un intervalle $I$, une primitive sur $I$ de $\frac{u'}{u}$ est :`, type: "qcm", options: [r`$u^2$`, r`$\ln\lvert u\rvert$`, r`$\ln u$`, r`$-\frac{1}{u}$`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Valeur en un d'une primitive de u prime u carré`, prompt: r`La fonction $F(x)=(x^2+1)^2$ est une primitive sur $\mathbb{R}$ de $f(x)=4x(x^2+1)$. Que vaut $F(1)$ ?`, type: "numeric", answer: { type: "numeric", value: 4 }, difficulty: 1 },
    { title: r`Exponentielle de u et forme composée`, prompt: r`Pour $u$ dérivable et strictement positive, la fonction $\mathrm{e}^u$ est-elle une primitive de $u'\mathrm{e}^u$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 1 },
    { title: r`Vraies formes composées de primitives`, prompt: r`Pour $u$ dérivable sur un intervalle adapté, quelles égalités sont vraies (à constante près) ?`, type: "multi", options: [r`Une primitive de $u'u^n$ est $\frac{u^{n+1}}{n+1}$ pour $n\in\mathbb{N}$.`, r`Une primitive de $\frac{u'}{u}$ est $\ln\lvert u\rvert$.`, r`Une primitive de $\frac{u'}{\sqrt u}$ est $\frac{1}{2\sqrt u}$.`, r`Une primitive de $u'\mathrm{e}^u$ est $\mathrm{e}^u$.`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 1 },
    { title: r`Valeur en zéro d'une primitive de u prime sur racine de u`, prompt: r`La fonction $F(x)=2\sqrt{x^2+1}$ est une primitive sur $\mathbb{R}$ de $f(x)=\frac{2x}{\sqrt{x^2+1}}$. Que vaut $F(0)$ ?`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 1 },
    { title: r`Primitive de deux x fois x carré moins un au carré`, prompt: r`Soit $F$ la primitive sur $\mathbb{R}$ de $f(x)=2x(x^2-1)^2$ telle que $F(1)=0$. Que vaut $F(2)$ ?`, type: "numeric", answer: { type: "numeric", value: 9 }, difficulty: 2 },
    { title: r`Primitive de u prime exponentielle de u`, prompt: r`Pour $u$ dérivable et strictement positive, une primitive de $u'\mathrm{e}^u$ est :`, type: "qcm", options: [r`$\mathrm{e}^u$`, r`$u\mathrm{e}^u$`, r`$\mathrm{e}^{u'}$`, r`$\frac{1}{2}\mathrm{e}^{u^2}$`], answer: { type: "qcm", correct: [0] }, difficulty: 2 },
    { title: r`Primitive de u prime sur u carré`, prompt: r`Pour $u$ dérivable et ne s'annulant pas sur un intervalle $I$, la fonction $-\frac{1}{u}$ est-elle une primitive de $\frac{u'}{u^2}$ sur $I$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 2 },
    { title: r`Primitive de trois x carré fois x cube plus un au carré`, prompt: r`Soit $f(x)=3x^2(x^3+1)^2$ sur $\mathbb{R}$. Quelles affirmations sont vraies ?`, type: "multi", options: [r`$f$ est de la forme $u'u^n$ avec $u(x)=x^3+1$ et $n=2$.`, r`Une primitive de $f$ sur $\mathbb{R}$ est $F(x)=\frac{(x^3+1)^3}{3}$.`, r`Une primitive de $f$ sur $\mathbb{R}$ est $G(x)=(x^3+1)^3$.`, r`$F(0)=\frac{1}{3}$.`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 2 },
    { title: r`Primitive de un sur racine de x plus un vérifiant une condition`, prompt: r`Soit $F$ la primitive sur $]-1\,;\,+\infty[$ de $f(x)=\frac{1}{\sqrt{x+1}}$ telle que $F(3)=0$. Que vaut $F(0)$ ?`, type: "numeric", answer: { type: "numeric", value: -2 }, difficulty: 2 },
    { title: r`Primitive de u prime sur racine de u`, prompt: r`Pour $u$ dérivable et strictement positive, une primitive de $\frac{u'}{\sqrt u}$ est :`, type: "qcm", options: [r`$\sqrt u$`, r`$\frac{1}{2\sqrt u}$`, r`$2\sqrt u$`, r`$\ln\sqrt u$`], answer: { type: "qcm", correct: [2] }, difficulty: 3 },
    { title: r`Primitive de deux x sur x carré plus un évaluée en racine de e moins un`, prompt: r`Soit $F$ la primitive sur $\mathbb{R}$ de $f(x)=\frac{2x}{x^2+1}$ telle que $F(0)=0$. Que vaut $F\left(\sqrt{\mathrm{e}-1}\right)$ ?`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 3 },
    { title: r`Primitive de un sur x logarithme de x`, prompt: r`Soit $f(x)=\frac{1}{x\ln x}$ sur $]1\,;\,+\infty[$. Quelles affirmations sont vraies ?`, type: "multi", options: [r`$f$ est de la forme $\frac{u'}{u}$ avec $u(x)=\ln x$.`, r`Une primitive de $f$ sur $]1\,;\,+\infty[$ est $\ln(\ln x)$.`, r`Une primitive de $f$ sur $]1\,;\,+\infty[$ est $\frac{1}{2}(\ln x)^2$.`, r`$f(x)=\frac{1/x}{\ln x}$ pour tout $x>1$.`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 3 },
    { title: r`Primitive de u prime sur deux racine de u`, prompt: r`Pour $u$ dérivable et strictement positive, la fonction $2\sqrt u$ est-elle une primitive de $\frac{u'}{2\sqrt u}$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["non"] }, difficulty: 3 },
    { title: r`Primitive de logarithme de x sur x nulle en un`, prompt: r`Soit $F$ la primitive sur $]0\,;\,+\infty[$ de $f(x)=\frac{\ln x}{x}$ telle que $F(1)=0$. Que vaut $F(\mathrm{e})$ ?`, type: "numeric", answer: { type: "numeric", value: 0.5 }, difficulty: 3 },
    { title: r`Primitive d'une fraction rationnelle de forme u prime sur u`, prompt: r`Soit $f(x)=\frac{2x+1}{x^2+x+1}$ sur $\mathbb{R}$. Une primitive de $f$ sur $\mathbb{R}$ est :`, type: "qcm", options: [r`$-\frac{2x+1}{(x^2+x+1)^2}$`, r`$\frac{(x^2+x+1)^2}{2}$`, r`$\ln\lvert 2x+1\rvert$`, r`$\ln(x^2+x+1)$`], answer: { type: "qcm", correct: [3] }, difficulty: 4 },
    { title: r`Primitive de deux x exponentielle de x carré évaluée en racine de logarithme de cinq`, prompt: r`Soit $F$ la primitive sur $\mathbb{R}$ de $f(x)=2x\,\mathrm{e}^{x^2}$ telle que $F(0)=0$. Que vaut $F\left(\sqrt{\ln 5}\right)$ ?`, type: "numeric", answer: { type: "numeric", value: 4 }, difficulty: 4 },
    { title: r`Primitive de exponentielle de x sur racine de exponentielle de x plus un`, prompt: r`Soit $f(x)=\frac{\mathrm{e}^x}{\sqrt{\mathrm{e}^x+1}}$ sur $\mathbb{R}$. Quelles affirmations sont vraies ?`, type: "multi", options: [r`$f=\frac{u'}{\sqrt u}$ avec $u(x)=\mathrm{e}^x+1$.`, r`Une primitive de $f$ sur $\mathbb{R}$ est $2\sqrt{\mathrm{e}^x+1}$.`, r`Une primitive de $f$ sur $\mathbb{R}$ est $\ln(\mathrm{e}^x+1)$.`, r`La dérivée de $2\sqrt{\mathrm{e}^x+1}$ est $\frac{\mathrm{e}^x}{\sqrt{\mathrm{e}^x+1}}$.`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 4 },
    { title: r`Primitive de cosinus x sur sinus x`, prompt: r`Soit $f(x)=\frac{\cos x}{\sin x}$ sur $]0\,;\,\pi[$. La fonction $F(x)=\ln(\sin x)$ est-elle une primitive de $f$ sur $]0\,;\,\pi[$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 4 },
    { title: r`Primitive de sinus x exponentielle de cosinus x`, prompt: r`Soit $f(x)=\sin x\,\mathrm{e}^{\cos x}$ sur $\mathbb{R}$. Une primitive de $f$ sur $\mathbb{R}$ est :`, type: "qcm", options: [r`$-\mathrm{e}^{\cos x}$`, r`$\mathrm{e}^{\cos x}$`, r`$-\mathrm{e}^{\sin x}$`, r`$\frac{\mathrm{e}^{\cos x}}{\cos x}$`], answer: { type: "qcm", correct: [0] }, difficulty: 4 },
  ],
  "tle-integration-p11-s2": [
    { title: r`Formule fondamentale de l'intégrale définie`, prompt: r`Soit $f$ une fonction continue sur $[a\,;\,b]$ et $F$ une primitive de $f$ sur $[a\,;\,b]$. Que vaut $\int_a^b f(x)\,\mathrm{d}x$ ?`, type: "qcm", options: [r`$F(a)-F(b)$`, r`$F(b)-F(a)$`, r`$F(b)+F(a)$`, r`$F'(b)-F'(a)$`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Intégrale de x entre zéro et un`, prompt: r`Que vaut $\int_0^1 x\,\mathrm{d}x$ ?`, type: "numeric", answer: { type: "numeric", value: 0.5 }, difficulty: 1 },
    { title: r`Intégrale sur un intervalle réduit à un point`, prompt: r`Pour toute fonction $f$ continue sur un intervalle contenant $2$, a-t-on $\int_2^2 f(x)\,\mathrm{d}x=0$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 1 },
    { title: r`Propriétés de base de l'intégrale définie`, prompt: r`Soit $f$ continue sur un intervalle contenant $a$ et $b$. Quelles égalités sont vraies ?`, type: "multi", options: [r`$\int_a^b f(x)\,\mathrm{d}x=-\int_b^a f(x)\,\mathrm{d}x$`, r`$\int_a^a f(x)\,\mathrm{d}x=0$`, r`$\int_a^b f(x)\,\mathrm{d}x=\int_a^b f(t)\,\mathrm{d}t$`, r`$\int_a^b f(x)\,\mathrm{d}x=\int_b^a f(x)\,\mathrm{d}x$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 1 },
    { title: r`Intégrale d'une fonction constante`, prompt: r`Que vaut $\int_1^2 4\,\mathrm{d}x$ ?`, type: "numeric", answer: { type: "numeric", value: 4 }, difficulty: 1 },
    { title: r`Intégrale de deux x entre zéro et un`, prompt: r`Que vaut $\int_0^1 2x\,\mathrm{d}x$ ?`, type: "qcm", options: [r`$0$`, r`$\frac{1}{2}$`, r`$1$`, r`$2$`], answer: { type: "qcm", correct: [2] }, difficulty: 2 },
    { title: r`Intégrale de trois x carré plus un entre zéro et un`, prompt: r`Que vaut $\int_0^1 (3x^2+1)\,\mathrm{d}x$ ?`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 2 },
    { title: r`Positivité de l'intégrale d'une fonction positive`, prompt: r`Si $f$ est continue et positive sur $[a\,;\,b]$ avec $a<b$, a-t-on $\int_a^b f(x)\,\mathrm{d}x\ge0$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 2 },
    { title: r`Linéarité et ordre de l'intégrale`, prompt: r`Soit $f$ et $g$ continues sur $[a\,;\,b]$ avec $a<b$, et $\lambda$ un réel. Quelles affirmations sont vraies ?`, type: "multi", options: [r`$\int_a^b (f+g)(x)\,\mathrm{d}x=\int_a^b f(x)\,\mathrm{d}x+\int_a^b g(x)\,\mathrm{d}x$`, r`$\int_a^b \lambda f(x)\,\mathrm{d}x=\lambda\int_a^b f(x)\,\mathrm{d}x$`, r`Si $f\le g$ sur $[a\,;\,b]$, alors $\int_a^b f(x)\,\mathrm{d}x\le\int_a^b g(x)\,\mathrm{d}x$`, r`Si $f\le g$ sur $[a\,;\,b]$, alors $\int_a^b f(x)\,\mathrm{d}x\ge\int_a^b g(x)\,\mathrm{d}x$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 2 },
    { title: r`Intégrale de deux x plus trois entre zéro et un`, prompt: r`Que vaut $\int_0^1 (2x+3)\,\mathrm{d}x$ ?`, type: "numeric", answer: { type: "numeric", value: 4 }, difficulty: 2 },
    { title: r`Relation de Chasles pour deux intégrales juxtaposées`, prompt: r`Soit $f$ continue sur $[0\,;\,5]$. On sait que $\int_0^2 f(x)\,\mathrm{d}x=3$ et $\int_2^5 f(x)\,\mathrm{d}x=4$. Que vaut $\int_0^5 f(x)\,\mathrm{d}x$ ?`, type: "qcm", options: [r`$1$`, r`$7$`, r`$12$`, r`$-1$`], answer: { type: "qcm", correct: [1] }, difficulty: 3 },
    { title: r`Intégrale de un sur x entre un et e`, prompt: r`Que vaut $\int_1^{\mathrm{e}} \frac{1}{x}\,\mathrm{d}x$ ?`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 3 },
    { title: r`Inégalités et intégrales`, prompt: r`Soit $f$ et $g$ continues sur $[a\,;\,b]$ avec $a<b$. Quelles affirmations sont vraies ?`, type: "multi", options: [r`Si $m\le f\le M$ sur $[a\,;\,b]$, alors $m(b-a)\le\int_a^b f(x)\,\mathrm{d}x\le M(b-a)$`, r`$\left\lvert\int_a^b f(x)\,\mathrm{d}x\right\rvert\le\int_a^b \lvert f(x)\rvert\,\mathrm{d}x$`, r`Si $f\le g$ sur $[a\,;\,b]$, alors $\int_a^b f(x)\,\mathrm{d}x\le\int_a^b g(x)\,\mathrm{d}x$`, r`$\int_a^b f(x)g(x)\,\mathrm{d}x=\int_a^b f(x)\,\mathrm{d}x\times\int_a^b g(x)\,\mathrm{d}x$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 3 },
    { title: r`Symétrie de l'intégrale par rapport aux bornes`, prompt: r`Pour $f$ continue sur un intervalle contenant $a$ et $b$, a-t-on toujours $\int_a^b f(x)\,\mathrm{d}x=\int_b^a f(x)\,\mathrm{d}x$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["non"] }, difficulty: 3 },
    { title: r`Intégrale de un sur x carré entre un et deux`, prompt: r`Que vaut $\int_1^2 \frac{1}{x^2}\,\mathrm{d}x$ ?`, type: "numeric", answer: { type: "numeric", value: 0.5 }, difficulty: 3 },
    { title: r`Encadrement d'une intégrale par l'inégalité de la moyenne`, prompt: r`Soit $f$ continue sur $[0\,;\,3]$ telle que $-2\le f(x)\le5$ pour tout $x\in[0\,;\,3]$. Que peut-on affirmer sur $I=\int_0^3 f(x)\,\mathrm{d}x$ ?`, type: "qcm", options: [r`$-6\le I\le15$`, r`$-2\le I\le5$`, r`$-5\le I\le6$`, r`$0\le I\le15$`], answer: { type: "qcm", correct: [0] }, difficulty: 4 },
    { title: r`Intégrale de x plus un au carré entre zéro et un`, prompt: r`Que vaut $\int_0^1 (x+1)^2\,\mathrm{d}x$ ?`, type: "numeric", answer: { type: "numeric", value: 2.3333333333333335 }, difficulty: 4 },
    { title: r`Propriétés vraies pour une intégrale définie`, prompt: r`Soit $f$ continue sur $[a\,;\,b]$ avec $a<b$ et $F$ une primitive de $f$. Quelles affirmations sont vraies ?`, type: "multi", options: [r`$\left\lvert\int_a^b f(x)\,\mathrm{d}x\right\rvert\le\int_a^b \lvert f(x)\rvert\,\mathrm{d}x$`, r`Si $f\ge0$ sur $[a\,;\,b]$, alors $\int_a^b f(x)\,\mathrm{d}x\ge0$`, r`$\int_a^b f(x)\,\mathrm{d}x=F(b)-F(a)$`, r`$\int_a^b f(x)\,\mathrm{d}x=F(a)-F(b)$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 4 },
    { title: r`Signe de l'intégrale d'une fonction négative`, prompt: r`Si $f$ est continue et négative sur $[a\,;\,b]$ avec $a<b$, a-t-on $\int_a^b f(x)\,\mathrm{d}x\le0$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 4 },
    { title: r`Calcul d'une intégrale de fonction affine`, prompt: r`Que vaut $\int_1^2 (2x+1)\,\mathrm{d}x$ ?`, type: "qcm", options: [r`$2$`, r`$3$`, r`$5$`, r`$4$`], answer: { type: "qcm", correct: [3] }, difficulty: 4 },
  ],
  "tle-integration-p11-s3": [
    { title: r`Dérivée de l'intégrale à borne variable`, prompt: r`Soit $f$ continue sur un intervalle $I$ et $a\in I$. La dérivée de la fonction $F:x\mapsto\int_a^x f(t)\,\mathrm{d}t$ est :`, type: "qcm", options: [r`$f'(x)$`, r`$f(x)$`, r`$f(x)-f(a)$`, r`$0$`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Dérivée en deux d'une intégrale de t carré`, prompt: r`Soit $F(x)=\int_0^x t^2\,\mathrm{d}t$. Que vaut $F'(2)$ ?`, type: "numeric", answer: { type: "numeric", value: 4 }, difficulty: 1 },
    { title: r`Valeur en a de l'intégrale à borne variable`, prompt: r`Soit $f$ continue sur un intervalle $I$ et $a\in I$. La fonction $F:x\mapsto\int_a^x f(t)\,\mathrm{d}t$ vérifie-t-elle $F(a)=0$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 1 },
    { title: r`Propriétés de l'intégrale à borne variable`, prompt: r`Soit $f$ continue sur un intervalle $I$ et $a\in I$. On pose $F(x)=\int_a^x f(t)\,\mathrm{d}t$. Quelles affirmations sont vraies ?`, type: "multi", options: [r`$F$ est une primitive de $f$ sur $I$.`, r`$F(a)=0$.`, r`$F$ est l'unique primitive de $f$ sur $I$ qui s'annule en $a$.`, r`$F'(x)=f'(x)$ pour tout $x\in I$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 1 },
    { title: r`Dérivée en trois d'une intégrale de deux t plus un`, prompt: r`Soit $F(x)=\int_0^x (2t+1)\,\mathrm{d}t$. Que vaut $F'(3)$ ?`, type: "numeric", answer: { type: "numeric", value: 7 }, difficulty: 1 },
    { title: r`Dérivée en un d'une intégrale de t carré plus un`, prompt: r`Soit $F(x)=\int_1^x (t^2+1)\,\mathrm{d}t$. Que vaut $F'(1)$ ?`, type: "qcm", options: [r`$0$`, r`$1$`, r`$2$`, r`$3$`], answer: { type: "qcm", correct: [2] }, difficulty: 2 },
    { title: r`Dérivée en zéro d'une intégrale d'exponentielle`, prompt: r`Soit $F(x)=\int_0^x \mathrm{e}^t\,\mathrm{d}t$. Que vaut $F'(0)$ ?`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 2 },
    { title: r`Dérivée de l'intégrale et dérivée de la fonction`, prompt: r`Soit $f$ continue sur $\mathbb{R}$ et $F(x)=\int_0^x f(t)\,\mathrm{d}t$. A-t-on $F'(x)=f'(x)$ pour tout réel $x$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["non"] }, difficulty: 2 },
    { title: r`Formule générale de dérivation des bornes variables`, prompt: r`Soit $u$ et $v$ dérivables sur un intervalle $I$ et $f$ continue sur un intervalle contenant $u(I)$ et $v(I)$. Quelles affirmations sont vraies ?`, type: "multi", options: [r`$\frac{\mathrm{d}}{\mathrm{d}x}\int_{u(x)}^{v(x)} f(t)\,\mathrm{d}t=v'(x)f(v(x))-u'(x)f(u(x))$`, r`Si $u(x)=a$ est constant, alors $\frac{\mathrm{d}}{\mathrm{d}x}\int_a^{v(x)} f(t)\,\mathrm{d}t=v'(x)f(v(x))$`, r`Si $v(x)=b$ est constant, alors $\frac{\mathrm{d}}{\mathrm{d}x}\int_{u(x)}^{b} f(t)\,\mathrm{d}t=-u'(x)f(u(x))$`, r`$\frac{\mathrm{d}}{\mathrm{d}x}\int_{u(x)}^{v(x)} f(t)\,\mathrm{d}t=f(v(x))-f(u(x))$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 2 },
    { title: r`Dérivée en un d'une intégrale de t carré plus deux t`, prompt: r`Soit $F(x)=\int_0^x (t^2+2t)\,\mathrm{d}t$. Que vaut $F'(1)$ ?`, type: "numeric", answer: { type: "numeric", value: 3 }, difficulty: 2 },
    { title: r`Dérivée d'une intégrale de borne x carré avec exponentielle`, prompt: r`Soit $F(x)=\int_0^{x^2} \mathrm{e}^t\,\mathrm{d}t$. Pour tout réel $x$, $F'(x)$ est égal à :`, type: "qcm", options: [r`$2x\mathrm{e}^{x^2}$`, r`$\mathrm{e}^{x^2}$`, r`$2x\mathrm{e}^{x}$`, r`$\mathrm{e}^{2x}$`], answer: { type: "qcm", correct: [0] }, difficulty: 3 },
    { title: r`Dérivée en deux d'une intégrale de un sur t à borne x carré`, prompt: r`Soit $F(x)=\int_1^{x^2} \frac{1}{t}\,\mathrm{d}t$ pour $x>0$. Que vaut $F'(2)$ ?`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 3 },
    { title: r`Propriétés d'une intégrale à borne variable de fonction positive`, prompt: r`Soit $f$ continue et strictement positive sur $\mathbb{R}$, et $F(x)=\int_0^x f(t)\,\mathrm{d}t$. Quelles affirmations sont vraies ?`, type: "multi", options: [r`$F$ est la primitive de $f$ sur $\mathbb{R}$ qui s'annule en $0$.`, r`$F'(x)=f(x)$ pour tout réel $x$.`, r`$F$ est strictement croissante sur $\mathbb{R}$.`, r`$F(0)=f(0)$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 3 },
    { title: r`Dérivée d'une intégrale de borne x carré`, prompt: r`Soit $f$ continue sur $\mathbb{R}$ et $F(x)=\int_0^{x^2} f(t)\,\mathrm{d}t$. A-t-on $F'(x)=2x\,f(x^2)$ pour tout réel $x$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 3 },
    { title: r`Dérivée en un d'une intégrale de borne x au cube`, prompt: r`Soit $F(x)=\int_0^{x^3} t^2\,\mathrm{d}t$. Que vaut $F'(1)$ ?`, type: "numeric", answer: { type: "numeric", value: 3 }, difficulty: 3 },
    { title: r`Dérivée en un d'une intégrale entre x et deux x`, prompt: r`Soit $F(x)=\int_x^{2x} t^2\,\mathrm{d}t$ pour $x\in\mathbb{R}$. Que vaut $F'(1)$ ?`, type: "qcm", options: [r`$3$`, r`$-3$`, r`$1$`, r`$7$`], answer: { type: "qcm", correct: [3] }, difficulty: 4 },
    { title: r`Dérivée en deux d'une intégrale de borne x carré de t plus un`, prompt: r`Soit $F(x)=\int_1^{x^2} (t+1)\,\mathrm{d}t$ pour $x>0$. Que vaut $F'(2)$ ?`, type: "numeric", answer: { type: "numeric", value: 20 }, difficulty: 4 },
    { title: r`Dérivée d'une intégrale de borne x carré en zéro`, prompt: r`Soit $f$ continue sur $\mathbb{R}$ et $F(x)=\int_0^{x^2} f(t)\,\mathrm{d}t$. Quelles affirmations sont vraies ?`, type: "multi", options: [r`$F'(x)=2x\,f(x^2)$ pour tout réel $x$.`, r`$F(0)=0$.`, r`$F'(0)=0$ pour toute fonction $f$ continue.`, r`$F'(x)=f(x^2)$ pour tout réel $x$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 4 },
    { title: r`Unicité de la primitive nulle en a`, prompt: r`Soit $f$ continue sur un intervalle $I$ et $a\in I$. La fonction $F(x)=\int_a^x f(t)\,\mathrm{d}t$ est-elle l'unique primitive de $f$ sur $I$ qui s'annule en $a$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 4 },
    { title: r`Dérivée d'une intégrale de un sur t entre un et x`, prompt: r`Soit $F(x)=\int_1^x \frac{1}{t}\,\mathrm{d}t$ pour $x>0$. Pour tout $x>0$, $F'(x)$ est égal à :`, type: "qcm", options: [r`$\frac1x$`, r`$\ln x$`, r`$-\frac{1}{x^2}$`, r`$\frac1x-1$`], answer: { type: "qcm", correct: [0] }, difficulty: 4 },
  ],
  "tle-integration-p11-s4": [
    { title: r`Aire sous la courbe d'une fonction positive`, prompt: r`Soit $f$ continue et positive sur $[a\,;\,b]$. L'aire du domaine situé sous la courbe de $f$, au-dessus de l'axe des abscisses et entre les droites d'équation $x=a$ et $x=b$, exprimée en unités d'aire, vaut :`, type: "qcm", options: [r`$\int_a^b f(x)\,\mathrm{d}x$`, r`$-\int_a^b f(x)\,\mathrm{d}x$`, r`$f(b)-f(a)$`, r`$\int_a^b (f(x)+1)\,\mathrm{d}x$`], answer: { type: "qcm", correct: [0] }, difficulty: 1 },
    { title: r`Valeur moyenne de la fonction identité sur zéro deux`, prompt: r`Quelle est la valeur moyenne de $f(x)=x$ sur $[0\,;\,2]$ ?`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 1 },
    { title: r`Aire d'une fonction négative`, prompt: r`Si $f$ est continue et négative sur $[a\,;\,b]$ avec $a<b$, l'aire entre la courbe de $f$ et l'axe des abscisses vaut-elle $-\int_a^b f(x)\,\mathrm{d}x$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 1 },
    { title: r`Formules d'aires et de valeur moyenne`, prompt: r`Soit $f$ et $g$ continues sur $[a\,;\,b]$ avec $a<b$ et $f\le g$. Quelles affirmations sont vraies ?`, type: "multi", options: [r`Si $f\ge0$ sur $[a\,;\,b]$, l'aire sous la courbe de $f$ vaut $\int_a^b f(x)\,\mathrm{d}x$ u.a.`, r`Si $f\le0$ sur $[a\,;\,b]$, l'aire entre la courbe de $f$ et l'axe des abscisses vaut $-\int_a^b f(x)\,\mathrm{d}x$ u.a.`, r`L'aire du domaine compris entre les courbes de $f$ et de $g$ vaut $\int_a^b (g(x)-f(x))\,\mathrm{d}x$ u.a.`, r`L'aire du domaine compris entre les courbes de $f$ et de $g$ vaut $\int_a^b (g(x)+f(x))\,\mathrm{d}x$ u.a.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 1 },
    { title: r`Valeur moyenne d'une fonction constante`, prompt: r`Quelle est la valeur moyenne de $f(x)=3$ sur $[1\,;\,4]$ ?`, type: "numeric", answer: { type: "numeric", value: 3 }, difficulty: 1 },
    { title: r`Aire sous la droite y égale x entre zéro et un`, prompt: r`Quelle est l'aire, en unités d'aire, du domaine situé sous la droite d'équation $y=x$, au-dessus de l'axe des abscisses, pour $x\in[0\,;\,1]$ ?`, type: "qcm", options: [r`$1$`, r`$\frac12$`, r`$2$`, r`$\frac14$`], answer: { type: "qcm", correct: [1] }, difficulty: 2 },
    { title: r`Valeur moyenne de x carré sur zéro trois`, prompt: r`Quelle est la valeur moyenne de $f(x)=x^2$ sur $[0\,;\,3]$ ?`, type: "numeric", answer: { type: "numeric", value: 3 }, difficulty: 2 },
    { title: r`Théorème de la moyenne et atteinte de la valeur moyenne`, prompt: r`Soit $f$ continue sur $[a\,;\,b]$ avec $a<b$, de valeur moyenne $\mu$. Existe-t-il toujours un réel $c\in[a\,;\,b]$ tel que $f(c)=\mu$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 2 },
    { title: r`Définition et propriétés de la valeur moyenne`, prompt: r`Soit $f$ continue sur $[a\,;\,b]$ avec $a<b$, de valeur moyenne $\mu$. Quelles affirmations sont vraies ?`, type: "multi", options: [r`$\mu=\frac{1}{b-a}\int_a^b f(x)\,\mathrm{d}x$`, r`Il existe $c\in[a\,;\,b]$ tel que $f(c)=\mu$.`, r`Si $f\ge0$ sur $[a\,;\,b]$, alors $\mu\ge0$.`, r`$\mu=\int_a^b f(x)\,\mathrm{d}x$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 2 },
    { title: r`Aire sous la droite y égale x entre zéro et deux`, prompt: r`Quelle est l'aire, en unités d'aire, du domaine situé sous la droite d'équation $y=x$, au-dessus de l'axe des abscisses, pour $x\in[0\,;\,2]$ ?`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 2 },
    { title: r`Aire entre la droite y égale x moins un et l'axe des abscisses`, prompt: r`L'aire du domaine compris entre la courbe de $f(x)=x-1$, l'axe des abscisses et les droites d'équation $x=0$ et $x=2$ vaut :`, type: "qcm", options: [r`$0$`, r`$\frac12$`, r`$1$`, r`$2$`], answer: { type: "qcm", correct: [2] }, difficulty: 3 },
    { title: r`Aire entre la parabole et la droite sur zéro un`, prompt: r`Quelle est l'aire, en unités d'aire, du domaine compris entre les courbes de $f(x)=x^2$ et $g(x)=x$ pour $x\in[0\,;\,1]$ ?`, type: "numeric", answer: { type: "numeric", value: 0.16666666666666666 }, difficulty: 3 },
    { title: r`Aire et valeur moyenne de x moins un sur zéro deux`, prompt: r`Soit $f(x)=x-1$ sur $[0\,;\,2]$. Quelles affirmations sont vraies ?`, type: "multi", options: [r`$f\le0$ sur $[0\,;\,1]$ et $f\ge0$ sur $[1\,;\,2]$.`, r`L'aire entre la courbe, l'axe des abscisses et les droites $x=0$ et $x=2$ vaut $1$ u.a.`, r`$\int_0^2 (x-1)\,\mathrm{d}x=0$.`, r`La valeur moyenne de $f$ sur $[0\,;\,2]$ vaut $1$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 3 },
    { title: r`Valeur moyenne et valeur en la borne supérieure`, prompt: r`Si $f$ est continue et positive sur $[a\,;\,b]$, sa valeur moyenne $\mu=\frac{1}{b-a}\int_a^b f(x)\,\mathrm{d}x$ est-elle toujours égale à $f(b)$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["non"] }, difficulty: 3 },
    { title: r`Valeur moyenne de x au cube sur zéro deux`, prompt: r`Quelle est la valeur moyenne de $f(x)=x^3$ sur $[0\,;\,2]$ ?`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 3 },
    { title: r`Aire sous la courbe de l'exponentielle entre zéro et un`, prompt: r`L'aire, en unités d'aire, du domaine limité par la courbe de $f(x)=\mathrm{e}^x$, l'axe des abscisses, l'axe des ordonnées et la droite d'équation $x=1$ vaut :`, type: "qcm", options: [r`$\mathrm{e}$`, r`$\mathrm{e}+1$`, r`$1-\mathrm{e}$`, r`$\mathrm{e}-1$`], answer: { type: "qcm", correct: [3] }, difficulty: 4 },
    { title: r`Aire entre la droite et la parabole sur zéro deux`, prompt: r`Quelle est l'aire, en unités d'aire, du domaine compris entre les courbes de $f(x)=x^2$ et $g(x)=2x$ pour $x\in[0\,;\,2]$ ?`, type: "numeric", answer: { type: "numeric", value: 1.3333333333333333 }, difficulty: 4 },
    { title: r`Aires entre deux courbes et valeur moyenne`, prompt: r`Soit $f$ et $g$ continues sur $[a\,;\,b]$ avec $a<b$ et $f\le g$. Quelles affirmations sont vraies ?`, type: "multi", options: [r`L'aire du domaine compris entre les deux courbes vaut $\int_a^b (g(x)-f(x))\,\mathrm{d}x$ en unités d'aire.`, r`La valeur moyenne de $f$ sur $[a\,;\,b]$ vaut $\frac{1}{b-a}\int_a^b f(x)\,\mathrm{d}x$.`, r`Il existe $c\in[a\,;\,b]$ tel que $g(c)=\frac{1}{b-a}\int_a^b g(x)\,\mathrm{d}x$.`, r`La valeur moyenne de $f$ sur $[a\,;\,b]$ vaut $\int_a^b f(x)\,\mathrm{d}x$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 4 },
    { title: r`Valeur moyenne de x carré sur zéro trois égale à trois`, prompt: r`Soit $f(x)=x^2$ sur $[0\,;\,3]$. Sa valeur moyenne sur $[0\,;\,3]$ est-elle égale à $3$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 4 },
    { title: r`Aire sous l'hyperbole entre un et e`, prompt: r`L'aire, en unités d'aire, du domaine limité par la courbe de $f(x)=\frac1x$, l'axe des abscisses et les droites d'équation $x=1$ et $x=\mathrm{e}$ vaut :`, type: "qcm", options: [r`$\frac12$`, r`$1$`, r`$\mathrm{e}-1$`, r`$\mathrm{e}$`], answer: { type: "qcm", correct: [1] }, difficulty: 4 },
  ],
  "tle-integration-p11-s5": [
    { title: r`Formule de l'intégration par parties`, prompt: r`Soit $u$ et $v$ deux fonctions dérivables à dérivées continues sur $[a\,;\,b]$. Quelle est la formule d'intégration par parties ?`, type: "qcm", options: [r`$\Big[u(x)v(x)\Big]_a^b-\int_a^b u'(x)v(x)\,\mathrm{d}x$`, r`$\Big[u(x)v(x)\Big]_a^b+\int_a^b u'(x)v(x)\,\mathrm{d}x$`, r`$\Big[u'(x)v'(x)\Big]_a^b-\int_a^b u(x)v(x)\,\mathrm{d}x$`, r`$\int_a^b u'(x)v(x)\,\mathrm{d}x-\Big[u(x)v(x)\Big]_a^b$`], answer: { type: "qcm", correct: [0] }, difficulty: 1 },
    { title: r`Intégrale de x exponentielle de x entre zéro et un`, prompt: r`Que vaut $\int_0^1 x\mathrm{e}^x\,\mathrm{d}x$ ?`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 1 },
    { title: r`Choix des fonctions dans une intégration par parties`, prompt: r`Pour calculer $\int x\mathrm{e}^x\,\mathrm{d}x$ par intégration par parties, peut-on poser $u(x)=x$ et $v'(x)=\mathrm{e}^x$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 1 },
    { title: r`Formule et choix des fonctions à intégrer par parties`, prompt: r`Quelles affirmations sont vraies pour l'intégration par parties ?`, type: "multi", options: [r`$\int_a^b u(x)v'(x)\,\mathrm{d}x=\Big[u(x)v(x)\Big]_a^b-\int_a^b u'(x)v(x)\,\mathrm{d}x$`, r`Pour intégrer $P(x)\mathrm{e}^x$, on choisit $u(x)=P(x)$.`, r`Pour intégrer $P(x)\ln x$, on choisit $u(x)=\ln x$.`, r`Pour intégrer $P(x)\ln x$, on choisit $u(x)=P(x)$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 1 },
    { title: r`Intégrale de logarithme de x entre un et e`, prompt: r`Que vaut $\int_1^{\mathrm{e}} \ln x\,\mathrm{d}x$ ?`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 1 },
    { title: r`Calcul par parties de x exponentielle de x`, prompt: r`Par intégration par parties, $\int_0^1 x\mathrm{e}^x\,\mathrm{d}x$ vaut :`, type: "qcm", options: [r`$\mathrm{e}$`, r`$\mathrm{e}-1$`, r`$1$`, r`$\mathrm{e}+1$`], answer: { type: "qcm", correct: [2] }, difficulty: 2 },
    { title: r`Intégrale de x moins un fois exponentielle de x entre zéro et deux`, prompt: r`Que vaut $\int_0^2 (x-1)\mathrm{e}^x\,\mathrm{d}x$ ?`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 2 },
    { title: r`Intégration par parties de logarithme de x`, prompt: r`Pour calculer $\int_1^{\mathrm{e}} \ln x\,\mathrm{d}x$ par intégration par parties, peut-on poser $u(x)=\ln x$ et $v'(x)=1$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 2 },
    { title: r`Identifier u et v prime selon la fonction à intégrer`, prompt: r`Quels choix de fonctions $u$ et $v'$ sont adaptés à une intégration par parties ?`, type: "multi", options: [r`Pour $\int x^2\mathrm{e}^x\,\mathrm{d}x$, poser $u(x)=x^2$ et $v'(x)=\mathrm{e}^x$.`, r`Pour $\int x\sin x\,\mathrm{d}x$, poser $u(x)=x$ et $v'(x)=\sin x$.`, r`Pour $\int x\ln x\,\mathrm{d}x$, poser $u(x)=\ln x$ et $v'(x)=x$.`, r`Pour $\int x\ln x\,\mathrm{d}x$, poser $u(x)=x$ et $v'(x)=\ln x$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 2 },
    { title: r`Intégrale de trois x exponentielle de x entre zéro et un`, prompt: r`Que vaut $\int_0^1 3x\mathrm{e}^x\,\mathrm{d}x$ ?`, type: "numeric", answer: { type: "numeric", value: 3 }, difficulty: 2 },
    { title: r`Résultat de l'intégrale de logarithme de x entre un et e`, prompt: r`La valeur de $\int_1^{\mathrm{e}} \ln x\,\mathrm{d}x$ est :`, type: "qcm", options: [r`$\mathrm{e}$`, r`$1$`, r`$\mathrm{e}-1$`, r`$0$`], answer: { type: "qcm", correct: [1] }, difficulty: 3 },
    { title: r`Intégrale de x cosinus de x entre zéro et pi`, prompt: r`Que vaut $\int_0^{\pi} x\cos x\,\mathrm{d}x$ ?`, type: "numeric", answer: { type: "numeric", value: -2 }, difficulty: 3 },
    { title: r`Étapes d'une intégration par parties de x exponentielle de x`, prompt: r`Pour le calcul de $I=\int_0^1 x\mathrm{e}^x\,\mathrm{d}x$, quelles affirmations sont vraies ?`, type: "multi", options: [r`En posant $u(x)=x$ et $v'(x)=\mathrm{e}^x$, on a $u'(x)=1$ et $v(x)=\mathrm{e}^x$.`, r`$\int_0^1 x\mathrm{e}^x\,\mathrm{d}x=\Big[x\mathrm{e}^x\Big]_0^1-\int_0^1 \mathrm{e}^x\,\mathrm{d}x$.`, r`$\int_0^1 x\mathrm{e}^x\,\mathrm{d}x=\mathrm{e}-(\mathrm{e}-1)=1$.`, r`Il faut poser $u(x)=\mathrm{e}^x$ et $v'(x)=x$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 3 },
    { title: r`Choix des fonctions pour x cosinus de x`, prompt: r`Pour calculer $\int_0^{\pi} x\cos x\,\mathrm{d}x$ par intégration par parties, pose-t-on $u(x)=x$ et $v'(x)=\cos x$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 3 },
    { title: r`Intégrale de x sinus de x entre zéro et pi sur deux`, prompt: r`Que vaut $\int_0^{\pi/2} x\sin x\,\mathrm{d}x$ ?`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 3 },
    { title: r`Intégrale de x carré exponentielle de x entre zéro et un`, prompt: r`La valeur de $\int_0^1 x^2\mathrm{e}^x\,\mathrm{d}x$ est :`, type: "qcm", options: [r`$\mathrm{e}-1$`, r`$\mathrm{e}+2$`, r`$2-\mathrm{e}$`, r`$\mathrm{e}-2$`], answer: { type: "qcm", correct: [3] }, difficulty: 4 },
    { title: r`Intégrale de x carré moins deux x fois exponentielle de x`, prompt: r`Que vaut $\int_0^2 (x^2-2x)\mathrm{e}^x\,\mathrm{d}x$ ?`, type: "numeric", answer: { type: "numeric", value: -4 }, difficulty: 4 },
    { title: r`Deux intégrations par parties successives`, prompt: r`Soit $I=\int_0^1 x^2\mathrm{e}^x\,\mathrm{d}x$. Quelles affirmations sont vraies ?`, type: "multi", options: [r`En posant $u(x)=x^2$ et $v'(x)=\mathrm{e}^x$, on obtient $I=\mathrm{e}-2\int_0^1 x\mathrm{e}^x\,\mathrm{d}x$.`, r`$\int_0^1 x\mathrm{e}^x\,\mathrm{d}x=1$.`, r`$I=\mathrm{e}-2$.`, r`$I=\mathrm{e}$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 4 },
    { title: r`Résultat de l'intégrale de x sinus de x entre zéro et pi`, prompt: r`Soit $I=\int_0^{\pi} x\sin x\,\mathrm{d}x$. Après une intégration par parties, obtient-on $I=\pi$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 4 },
    { title: r`Nombre d'intégrations par parties pour x au cube exponentielle de x`, prompt: r`Combien de fois faut-il appliquer une intégration par parties pour calculer $\int_0^1 x^3\mathrm{e}^x\,\mathrm{d}x$ si l'on choisit à chaque fois $u(x)=x^n$ ?`, type: "qcm", options: [r`$0$`, r`$1$`, r`$2$`, r`$3$`], answer: { type: "qcm", correct: [3] }, difficulty: 4 },
  ],
  "tle-integration-p11-s6": [
    { title: r`Traitement des bornes dans un changement de variable`, prompt: r`Dans un changement de variable $x=\varphi(t)$ pour calculer $\int_a^b f(x)\,\mathrm{d}x$, que fait-on des bornes $a$ et $b$ ?`, type: "qcm", options: [r`On les remplace par $\alpha$ et $\beta$ tels que $a=\varphi(\alpha)$ et $b=\varphi(\beta)$.`, r`On les garde telles quelles.`, r`On les remplace par $\varphi(a)$ et $\varphi(b)$.`, r`On les remplace par $a^2$ et $b^2$ sans lien avec $\varphi$.`], answer: { type: "qcm", correct: [0] }, difficulty: 1 },
    { title: r`Intégrale de deux x plus un au cube entre zéro et un`, prompt: r`Que vaut $\int_0^1 (2x+1)^3\,\mathrm{d}x$ ?`, type: "numeric", answer: { type: "numeric", value: 10 }, difficulty: 1 },
    { title: r`Borne x égale un dans le changement de variable x égale t carré`, prompt: r`Dans le changement de variable $x=t^2$ avec $t\in[0\,;\,1]$, la borne $x=1$ correspond-elle à $t=1$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 1 },
    { title: r`Principe du changement de variable`, prompt: r`Soit $x=\varphi(t)$ un changement de variable pour calculer une intégrale. Quelles affirmations sont vraies ?`, type: "multi", options: [r`On remplace $f(x)\,\mathrm{d}x$ par $f(\varphi(t))\varphi'(t)\,\mathrm{d}t$.`, r`On change les bornes : à $x=a$ on associe $t=\alpha$ tel que $\varphi(\alpha)=a$.`, r`Si $\varphi$ est dérivable, $\mathrm{d}x=\varphi'(t)\,\mathrm{d}t$.`, r`On garde $\mathrm{d}x$ et on remplace seulement $x$ par $\varphi(t)$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 1 },
    { title: r`Intégrale de deux x fois x carré plus un puissance quatre`, prompt: r`Que vaut $\int_0^1 2x(x^2+1)^4\,\mathrm{d}x$ ?`, type: "numeric", answer: { type: "numeric", value: 6.2 }, difficulty: 1 },
    { title: r`Changement de variable adapté à x exponentielle de x carré`, prompt: r`Pour calculer $\int_0^1 x\mathrm{e}^{x^2}\,\mathrm{d}x$, quel changement de variable est adapté ?`, type: "qcm", options: [r`$u=\mathrm{e}^x$`, r`$u=x^2$`, r`$u=\frac{x^2}{2}$`, r`$u=\mathrm{e}^{x^2}$`], answer: { type: "qcm", correct: [1] }, difficulty: 2 },
    { title: r`Intégrale de logarithme de x sur x entre un et e`, prompt: r`Que vaut $\int_1^{\mathrm{e}} \frac{\ln x}{x}\,\mathrm{d}x$ ?`, type: "numeric", answer: { type: "numeric", value: 0.5 }, difficulty: 2 },
    { title: r`Borne inférieure dans le changement de variable u égale deux x plus un`, prompt: r`Dans le changement de variable $u=2x+1$ utilisé pour $\int_0^1 (2x+1)^3\,\mathrm{d}x$, la borne $x=0$ donne-t-elle $u=1$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 2 },
    { title: r`Étapes du changement de variable u égale deux x plus un`, prompt: r`Pour calculer $I=\int_0^1 (2x+1)^3\,\mathrm{d}x$ par le changement de variable $u=2x+1$, quelles affirmations sont vraies ?`, type: "multi", options: [r`$\mathrm{d}u=2\,\mathrm{d}x$, donc $\mathrm{d}x=\frac12\,\mathrm{d}u$.`, r`Quand $x=0$, $u=1$ ; quand $x=1$, $u=3$.`, r`L'intégrale devient $\frac12\int_1^3 u^3\,\mathrm{d}u$.`, r`L'intégrale devient $\int_0^1 u^3\,\mathrm{d}u$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 2 },
    { title: r`Intégrale de trois x plus un au carré entre zéro et un`, prompt: r`Que vaut $\int_0^1 (3x+1)^2\,\mathrm{d}x$ ?`, type: "numeric", answer: { type: "numeric", value: 7 }, difficulty: 2 },
    { title: r`Intégrale de sinus x cosinus x entre zéro et pi sur deux`, prompt: r`Que vaut $\int_0^{\pi/2} \sin x\cos x\,\mathrm{d}x$ ?`, type: "qcm", options: [r`$0$`, r`$2$`, r`$\frac12$`, r`$1$`], answer: { type: "qcm", correct: [2] }, difficulty: 3 },
    { title: r`Intégrale de exponentielle de deux x entre zéro et logarithme de deux`, prompt: r`Que vaut $\int_0^{\ln 2} \mathrm{e}^{2x}\,\mathrm{d}x$ ?`, type: "numeric", answer: { type: "numeric", value: 1.5 }, difficulty: 3 },
    { title: r`Propriétés d'un changement de variable réussi`, prompt: r`Soit $x=\varphi(t)$ un changement de variable de classe $C^1$ sur $[\alpha\,;\,\beta]$ avec $\varphi(\alpha)=a$ et $\varphi(\beta)=b$. Quelles affirmations sont vraies ?`, type: "multi", options: [r`$\int_a^b f(x)\,\mathrm{d}x=\int_\alpha^\beta f(\varphi(t))\varphi'(t)\,\mathrm{d}t$.`, r`On doit remplacer les bornes $a$ et $b$ par $\alpha$ et $\beta$.`, r`Si $\varphi$ est strictement croissante, les bornes restent dans le même ordre.`, r`On peut garder les bornes $a$ et $b$ sans changer quoi que ce soit.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 3 },
    { title: r`Changement de variable u égale x carré dans x exponentielle de x carré`, prompt: r`Dans le calcul de $\int_0^1 x\mathrm{e}^{x^2}\,\mathrm{d}x$ par le changement de variable $u=x^2$, obtient-on $\frac12\int_0^1 \mathrm{e}^u\,\mathrm{d}u$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 3 },
    { title: r`Intégrale de x fois x carré plus un au cube entre zéro et un`, prompt: r`Que vaut $\int_0^1 x(x^2+1)^3\,\mathrm{d}x$ ?`, type: "numeric", answer: { type: "numeric", value: 1.875 }, difficulty: 3 },
    { title: r`Transformation de la racine de un moins x carré par sinus`, prompt: r`Par le changement de variable $x=\sin t$ avec $t\in\left[0\,;\,\frac{\pi}{2}\right]$, l'intégrale $\int_0^1 \sqrt{1-x^2}\,\mathrm{d}x$ devient :`, type: "qcm", options: [r`$\int_0^{\pi/2} \cos t\,\mathrm{d}t$`, r`$\int_0^{\pi/2} \sin^2 t\,\mathrm{d}t$`, r`$\int_0^{\pi/2} t\cos^2 t\,\mathrm{d}t$`, r`$\int_0^{\pi/2} \cos^2 t\,\mathrm{d}t$`], answer: { type: "qcm", correct: [3] }, difficulty: 4 },
    { title: r`Intégrale de sinus au cube entre zéro et pi sur deux`, prompt: r`Que vaut $\int_0^{\pi/2} \sin^3 t\,\mathrm{d}t$ ?`, type: "numeric", answer: { type: "numeric", value: 0.6666666666666666 }, difficulty: 4 },
    { title: r`Changement de variable x égale t carré dans une intégrale avec racine`, prompt: r`Soit $I=\int_1^4 \frac{\mathrm{e}^{\sqrt{x}}}{\sqrt{x}}\,\mathrm{d}x$. En posant $x=t^2$ avec $t\in[1\,;\,2]$, quelles affirmations sont vraies ?`, type: "multi", options: [r`$\mathrm{d}x=2t\,\mathrm{d}t$ et $\sqrt{x}=t$.`, r`Les bornes $x=1$ et $x=4$ deviennent $t=1$ et $t=2$.`, r`$I=2\int_1^2 \mathrm{e}^t\,\mathrm{d}t$.`, r`$I=\int_1^4 \frac{\mathrm{e}^t}{t}\,\mathrm{d}t$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 4 },
    { title: r`Changement de variable tangente pour un sur un plus x carré`, prompt: r`Pour calculer $\int_0^1 \frac{1}{1+x^2}\,\mathrm{d}x$, le changement de variable $x=\tan t$ avec $t\in\left[0\,;\,\frac{\pi}{4}\right]$ conduit-il à $\int_0^{\pi/4} 1\,\mathrm{d}t$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 4 },
    { title: r`Valeur de l'intégrale de un sur un plus x carré`, prompt: r`Que vaut $\int_0^1 \frac{1}{1+x^2}\,\mathrm{d}x$ ?`, type: "qcm", options: [r`$\frac{\pi}{4}$`, r`$\frac{\pi}{2}$`, r`$\frac{1}{2}$`, r`$\ln 2$`], answer: { type: "qcm", correct: [0] }, difficulty: 4 },
  ],
};

export const solutions: Record<string, string[]> = {
  "tle-integration-p0-s0": [
    r`**Étape 1 — Rappeler la définition de l'intégrale.**
Si $F$ est une primitive de $f$ sur un intervalle contenant $a$ et $b$, alors $F'=f$ et l'intégrale de $f$ entre $a$ et $b$ est définie par $\int_a^b f(x)\,dx=F(b)-F(a)$.

**Étape 2 — Vérifier l'indépendance du choix.**
Si $G$ est une autre primitive de $f$, alors $G=F+C$ pour une constante $C$. On a $G(b)-G(a)=F(b)+C-(F(a)+C)=F(b)-F(a)$ : le résultat ne dépend pas de la primitive choisie.

**Étape 3 — Conclure.**
La bonne réponse est la proposition B.

> **Conclusion.** La bonne réponse est la proposition B : « $F(b)-F(a)$ ».`,
    r`**Étape 1 — Trouver une primitive.**
La fonction $f(x)=2x$ a pour primitive $F(x)=x^2$ sur $\mathbb{R}$, car $F'(x)=2x$.

**Étape 2 — Appliquer la formule.**
On calcule $\int_0^1 2x\,dx=F(1)-F(0)=1^2-0^2=1$.

**Étape 3 — Interpréter.**
L'intégrale vaut $1$. On peut aussi remarquer que la fonction $2x$ est positive sur $[0\,;\,1]$, donc l'aire sous la droite $y=2x$ entre $0$ et $1$ est bien positive et égale à $1$.

> **Conclusion.** La valeur demandée est $\boxed{1}$.`,
    r`**Étape 1 — Utiliser la positivité de l'intégrale.**
Si $f$ est continue et positive sur $[a\,;\,b]$ avec $a<b$, l'intégrale $\int_a^b f(x)\,dx$ représente l'aire sous la courbe, comptée positivement.

**Étape 2 — Justifier par approximation.**
On peut aussi utiliser les sommes de Riemann : chaque terme $f(t_i)(x_{i+1}-x_i)$ est positif ou nul, donc la limite est positive ou nulle. Ainsi $\int_a^b f(x)\,dx\geq0$.

**Étape 3 — Conclure.**
L'affirmation est donc vraie : l'intégrale d'une fonction positive sur un intervalle orienté dans le sens croissant est positive ou nulle.

> **Conclusion.** La réponse est « oui » : pour $f\geq0$ et $a<b$, on a $\int_a^b f(x)\,dx\geq0$.`,
    r`**Étape 1 — Vérifier A et B.**
L'intégrale d'une fonction sur un intervalle réduit à un point vaut $F(a)-F(a)=0$ : A est vraie. L'échange des bornes change le signe : $\int_b^a f=F(a)-F(b)=-\big(F(b)-F(a)\big)=-\int_a^b f$. B est vraie.

**Étape 2 — Vérifier C.**
La linéarité de l'intégrale vient de la linéarité de la dérivation : si $F$ et $G$ sont des primitives de $f$ et $g$, alors $F+G$ est une primitive de $f+g$. Donc $\int_a^b(f+g)=\int_a^b f+\int_a^b g$. C est vraie.

**Étape 3 — Réfuter D.**
L'intégrale d'un produit n'est pas le produit des intégrales. Par exemple, sur $[0\,;\,1]$, $\int_0^1 x\,dx=\dfrac12$ et $\int_0^1 x\,dx=\dfrac12$, donc le produit des intégrales vaut $\dfrac14$, tandis que $\int_0^1 x^2\,dx=\dfrac13\neq\dfrac14$. D est fausse. Les bonnes réponses sont A, B et C.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $\int_a^a f(x)\,dx=0$ », la proposition B : « $\int_b^a f(x)\,dx=-\int_a^b f(x)\,dx$ » et la proposition C : « $\int_a^b (f+g)(x)\,dx=\int_a^b f(x)\,dx+\int_a^b g(x)\,dx$ ».`,
    r`**Étape 1 — Relier vitesse et distance.**
Si $v(t)$ est la vitesse d'un mobile, la distance parcourue est l'accumulation de la vitesse sur la durée : elle s'obtient en intégrant $v$ entre les instants $a$ et $b$.

**Étape 2 — Justifier par une primitive.**
Si $D$ désigne la distance parcourue depuis l'origine, alors $D'(t)=v(t)$ : $D$ est une primitive de $v$. Le bilan entre $a$ et $b$ est donc $D(b)-D(a)=\int_a^b v(t)\,dt$.

**Étape 3 — Éliminer les autres propositions.**
Les propositions A et B ne sont pas des accumulations, et D correspond à l'intégrale avec les bornes inversées, qui donne l'opposé. La bonne réponse est la proposition C.

> **Conclusion.** La bonne réponse est la proposition C : « $\int_a^b v(t)\,dt$ ».`,
    r`**Étape 1 — Interpréter l'intégrale d'une fonction positive.**
Lorsque $f$ est continue et positive sur $[a\,;\,b]$, l'intégrale $\int_a^b f(x)\,dx$ mesure l'aire de la région située entre la courbe de $f$, l'axe des abscisses et les droites verticales d'abscisses $a$ et $b$.

**Étape 2 — Éliminer les autres propositions.**
La pente de la tangente est donnée par la dérivée $f'(a)$, la variation de $f$ est $f(b)-f(a)$, et une aire algébrique négative correspondrait à une fonction négative. Les propositions A, B et C ne conviennent pas.

**Étape 3 — Conclure.**
L'interprétation correcte est celle de la proposition D.

> **Conclusion.** La bonne réponse est la proposition D : « L'aire sous la courbe entre les abscisses $a$ et $b$ ».`,
    r`**Étape 1 — Trouver une primitive.**
Pour $f(x)=x+1$, une primitive est $F(x)=\dfrac{x^2}{2}+x$ sur $\mathbb{R}$, car $F'(x)=x+1$.

**Étape 2 — Appliquer la formule.**
On calcule $\int_0^2 (x+1)\,dx=F(2)-F(0)=\left(\dfrac{2^2}{2}+2\right)-0=2+2=4$.

**Étape 3 — Vérifier géométriquement.**
La fonction $x+1$ est positive sur $[0\,;\,2]$. L'aire sous la droite entre $0$ et $2$ est celle d'un trapèze de bases $1$ et $3$ et de hauteur $2$, soit $\dfrac{1+3}{2}\times2=4$. Le résultat est cohérent.

> **Conclusion.** La valeur demandée est $\boxed{4}$.`,
    r`**Étape 1 — Utiliser la positivité de l'intégrale.**
Si $f$ est continue et négative sur $[a\,;\,b]$ avec $a<b$, alors $-f$ est continue et positive sur $[a\,;\,b]$. On a donc $\int_a^b (-f)(x)\,dx\geq0$.

**Étape 2 — Appliquer la linéarité.**
Par linéarité, $\int_a^b (-f)(x)\,dx=-\int_a^b f(x)\,dx$. L'inégalité précédente devient $-\int_a^b f(x)\,dx\geq0$, soit $\int_a^b f(x)\,dx\leq0$.

**Étape 3 — Conclure.**
L'intégrale d'une fonction négative sur un intervalle orienté dans le sens croissant est bien négative ou nulle.

> **Conclusion.** La réponse est « oui » : pour $f\leq0$ et $a<b$, on a $\int_a^b f(x)\,dx\leq0$.`,
    r`**Étape 1 — Vérifier A et B.**
Si $F'=f$, la définition de l'intégrale donne $\int_a^b f(x)\,dx=F(b)-F(a)$ : A est vraie. Si on remplace $F$ par $F+C$, alors $(F+C)(b)-(F+C)(a)=F(b)-F(a)$ : l'intégrale est inchangée. B est vraie.

**Étape 2 — Vérifier C et réfuter D.**
L'échange des bornes change le signe : $\int_b^a f=F(a)-F(b)=-\int_a^b f$. C est vraie. En revanche, une primitive n'est jamais unique : si $F$ est une primitive de $f$, alors $F+1$ en est une autre, distincte de $F$. D est fausse.

**Étape 3 — Conclure.**
Les affirmations vraies sont A, B et C.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Si $F'=f$ sur $I$, alors $\int_a^b f(x)\,dx=F(b)-F(a)$ pour $a,b\in I$. », la proposition B : « Ajouter une constante à une primitive de $f$ ne change pas la valeur de $\int_a^b f(x)\,dx$. » et la proposition C : « Pour $a<b$, on a $\int_a^b f(x)\,dx=-\int_b^a f(x)\,dx$. ».`,
    r`**Étape 1 — Trouver une primitive.**
Pour $f(x)=2x$, une primitive est $F(x)=x^2$ sur $\mathbb{R}$, puisque $F'(x)=2x$.

**Étape 2 — Appliquer la formule entre un et trois.**
On obtient $\int_1^3 2x\,dx=F(3)-F(1)=3^2-1^2=9-1=8$.

**Étape 3 — Vérifier par la géométrie.**
La fonction $2x$ est positive sur $[1\,;\,3]$. L'aire sous la droite entre $1$ et $3$ est celle d'un trapèze de bases $2$ et $6$ et de hauteur $2$, soit $\dfrac{2+6}{2}\times2=8$. Le résultat est confirmé.

> **Conclusion.** La valeur demandée est $\boxed{8}$.`,
    r`**Étape 1 — Choisir les fonctions pour l'intégration par parties.**
Pour calculer $I=\int_0^1 x e^x\,dx$, on pose $u(x)=x$ et $v'(x)=e^x$. Alors $u'(x)=1$ et on peut choisir $v(x)=e^x$.

**Étape 2 — Appliquer la formule.**
La formule d'intégration par parties donne $I=[x e^x]_0^1-\int_0^1 e^x\,dx$. Le terme tout intégré vaut $1\times e^1-0\times e^0=e$. La seconde intégrale vaut $[e^x]_0^1=e-1$.

**Étape 3 — Calculer et conclure.**
Ainsi $I=e-(e-1)=e-e+1=1$. Les propositions B, C et D ne donnent pas ce résultat. La bonne réponse est la proposition A.

> **Conclusion.** La bonne réponse est la proposition A : « $1$ ».`,
    r`**Étape 1 — Choisir les fonctions pour l'intégration par parties.**
Pour $I=\int_1^e \ln x\,dx$, on pose $u(x)=\ln x$ et $v'(x)=1$. Alors $u'(x)=\dfrac1x$ et on peut prendre $v(x)=x$.

**Étape 2 — Appliquer la formule.**
On obtient $I=[x\ln x]_1^e-\int_1^e x\times\dfrac1x\,dx=[x\ln x]_1^e-\int_1^e 1\,dx$. Le terme tout intégré vaut $e\ln e-1\ln1=e\times1-0=e$. La seconde intégrale vaut $e-1$.

**Étape 3 — Calculer et conclure.**
Ainsi $I=e-(e-1)=1$. L'intégrale de $\ln x$ entre $1$ et $e$ vaut donc $1$.

> **Conclusion.** La valeur demandée est $\boxed{1}$.`,
    r`**Étape 1 — Utiliser la propriété des primitives.**
Si $F$ et $G$ sont deux primitives de $f$ sur un intervalle $I$, alors $(G-F)'=f-f=0$ sur $I$. Une fonction de dérivée nulle sur un intervalle est constante : il existe $C$ tel que $G=F+C$.

**Étape 2 — Calculer l'intégrale avec les deux primitives.**
On a $G(b)-G(a)=F(b)+C-(F(a)+C)=F(b)-F(a)$. Les deux primitives donnent donc exactement la même valeur pour $\int_a^b f(x)\,dx$.

**Étape 3 — Conclure.**
La valeur de l'intégrale ne dépend pas du choix de la primitive utilisée dans $F(b)-F(a)$.

> **Conclusion.** La réponse est « non » : si $G=F+C$, alors $G(b)-G(a)=F(b)-F(a)$, donc $\int_a^b f(x)\,dx$ ne dépend pas de la primitive choisie.`,
    r`**Étape 1 — Vérifier A.**
Si $F$ et $G$ sont des primitives de $f$, alors $(G-F)'=0$ sur l'intervalle $I$, donc $G-F$ est constante sur $I$. A est vraie.

**Étape 2 — Vérifier B et C.**
La linéarité de l'intégrale donne $\int_a^b(f+g)=\int_a^b f+\int_a^b g$ : B est vraie. L'échange des bornes change le signe : $\int_a^b f=F(b)-F(a)=-(F(a)-F(b))=-\int_b^a f$. C est vraie.

**Étape 3 — Réfuter D.**
L'intégrale d'un produit n'est pas égale au produit des intégrales. Par exemple, sur $[0\,;\,1]$, $\int_0^1 x\,dx=\dfrac12$, donc le produit des intégrales vaut $\dfrac14$, alors que $\int_0^1 x^2\,dx=\dfrac13$. D est fausse. Les bonnes réponses sont A, B et C.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Si $F$ et $G$ sont des primitives de $f$ sur $I$, alors $G-F$ est constante sur $I$. », la proposition B : « $\int_a^b (f+g)(x)\,dx=\int_a^b f(x)\,dx+\int_a^b g(x)\,dx$ » et la proposition C : « $\int_a^b f(x)\,dx=-\int_b^a f(x)\,dx$ ».`,
    r`**Étape 1 — Utiliser la linéarité et la positivité.**
Si $f(x)\leq g(x)$ sur $[a\,;\,b]$, alors $g(x)-f(x)\geq0$ sur $[a\,;\,b]$. Comme $a<b$, la positivité de l'intégrale donne $\int_a^b (g-f)(x)\,dx\geq0$.

**Étape 2 — Développer par linéarité.**
On a $\int_a^b (g-f)(x)\,dx=\int_a^b g(x)\,dx-\int_a^b f(x)\,dx$. L'inégalité précédente devient donc $\int_a^b g(x)\,dx-\int_a^b f(x)\,dx\geq0$.

**Étape 3 — Conclure.**
En réordonnant, on obtient $\int_a^b f(x)\,dx\leq\int_a^b g(x)\,dx$ : l'intégrale conserve l'ordre des fonctions lorsque les bornes sont dans le sens croissant.

> **Conclusion.** La réponse est « oui » : si $f\leq g$ sur $[a\,;\,b]$ avec $a<b$, alors $\int_a^b g-\int_a^b f=\int_a^b(g-f)\geq0$.`,
    r`**Étape 1 — Choisir les fonctions pour l'intégration par parties.**
Pour $I=\int_0^\pi x\sin x\,dx$, on pose $u(x)=x$ et $v'(x)=\sin x$. Alors $u'(x)=1$ et on peut choisir $v(x)=-\cos x$.

**Étape 2 — Appliquer la formule.**
On obtient $I=[-x\cos x]_0^\pi-\int_0^\pi 1\times(-\cos x)\,dx=[-x\cos x]_0^\pi+\int_0^\pi \cos x\,dx$. Le terme tout intégré vaut $-\pi\cos\pi-(-0\times\cos0)=-\pi\times(-1)=\pi$. La seconde intégrale vaut $[\sin x]_0^\pi=0-0=0$.

**Étape 3 — Calculer et conclure.**
Ainsi $I=\pi+0=\pi$. La bonne réponse est la proposition B.

> **Conclusion.** La bonne réponse est la proposition B : « $\pi$ ».`,
    r`**Étape 1 — Relier la distance à l'intégrale de la vitesse.**
La vitesse $v(t)=3t^2+2t$ est positive sur $[0\,;\,2]$. La distance parcourue entre les instants $0$ et $2$ est donc $d=\int_0^2 (3t^2+2t)\,dt$.

**Étape 2 — Trouver une primitive.**
Une primitive de $3t^2+2t$ est $F(t)=t^3+t^2$, car $F'(t)=3t^2+2t$.

**Étape 3 — Calculer la distance.**
On obtient $d=F(2)-F(0)=(2^3+2^2)-0=8+4=12$. Le mobile parcourt donc $12$ unités de longueur entre $0$ et $2$.

> **Conclusion.** La distance parcourue est $\boxed{12}$.`,
    r`**Étape 1 — Dériver un produit.**
La formule de dérivation d'un produit donne $(uv)'=u'v+uv'$ pour deux fonctions dérivables $u$ et $v$.

**Étape 2 — Intégrer la relation.**
En intégrant entre $a$ et $b$, on obtient $\int_a^b (uv)'(x)\,dx=\int_a^b u'(x)v(x)\,dx+\int_a^b u(x)v'(x)\,dx$. Or $\int_a^b (uv)'(x)\,dx=[u(x)v(x)]_a^b$.

**Étape 3 — Isoler un terme.**
On en déduit $\int_a^b u'(x)v(x)\,dx=[u(x)v(x)]_a^b-\int_a^b u(x)v'(x)\,dx$, qui est la formule d'intégration par parties. Elle repose bien sur la dérivation d'un produit.

> **Conclusion.** La réponse est « oui » : la formule d'intégration par parties s'obtient en intégrant l'égalité $(uv)'=u'v+uv'$.`,
    r`**Étape 1 — Vérifier A et B.**
La formule A est la formule d'intégration par parties appliquée à $\int u'v$ : on écrit $(uv)'=u'v+uv'$ et on isole $\int u'v$. A est vraie. Pour appliquer cette formule, il faut en effet connaître une primitive $u$ de $u'$ : B est vraie.

**Étape 2 — Vérifier C.**
Pour calculer $\int_1^e \ln x\,dx$, on pose $u(x)=\ln x$ et $v'(x)=1$, donc $u'(x)=\dfrac1x$ et $v(x)=x$. On obtient $[x\ln x]_1^e-\int_1^e 1\,dx=e-(e-1)=1$. C est vraie.

**Étape 3 — Réfuter D.**
La formule correcte est $\int_a^b u(x)v'(x)\,dx=[u(x)v(x)]_a^b-\int_a^b u'(x)v(x)\,dx$, avec un signe moins devant la seconde intégrale. La proposition D comporte un signe plus et est fausse. Les bonnes réponses sont A, B et C.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $\int_a^b u'(x)v(x)\,dx=[u(x)v(x)]_a^b-\int_a^b u(x)v'(x)\,dx$ », la proposition B : « Dans une intégration par parties, on choisit $u'$ dont on connaît une primitive. » et la proposition C : « L'intégration par parties permet de calculer $\int_1^e \ln x\,dx$. ».`,
    r`**Étape 1 — Vérifier A et B.**
Si $v(t)\geq0$ est la vitesse d'un mobile, la distance parcourue entre $a$ et $b$ est l'intégrale de la vitesse : A est vraie. Si $f\geq0$ sur $[a\,;\,b]$, l'intégrale $\int_a^b f(x)\,dx$ mesure l'aire sous la courbe en unités d'aire : B est vraie.

**Étape 2 — Vérifier C.**
Si $F$ est une primitive de $f$, la définition de l'intégrale donne $\int_a^b f(x)\,dx=F(b)-F(a)$ pour $a,b\in I$ : C est vraie.

**Étape 3 — Réfuter D.**
L'intégrale d'une fonction n'est pas toujours positive : elle est négative lorsque $f\leq0$ sur $[a\,;\,b]$ avec $a<b$, et elle change de signe si $f$ change de signe. Par exemple, $\int_{-1}^1 x\,dx=0$ alors que $x$ n'est pas identiquement nulle. D est fausse. Les bonnes réponses sont A, B et C.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Si $v(t)\geq0$ est la vitesse d'un mobile, la distance parcourue entre $a$ et $b$ vaut $\int_a^b v(t)\,dt$. », la proposition B : « Si $f\geq0$ sur $[a\,;\,b]$, l'aire sous la courbe est $\int_a^b f(x)\,dx$ en unités d'aire. » et la proposition C : « Si $F$ est une primitive de $f$ sur $I$ et $a,b\in I$, alors $\int_a^b f(x)\,dx=F(b)-F(a)$. ».`,
  ],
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
  "tle-integration-p2-s0": [
    r`**Étape 1 — Reconnaître la primitive de $x^2$.**
La fonction $x\mapsto x^2$ est continue sur $[0,2]$. Une primitive de $x^2$ est $\frac{x^3}{3}$, car la dérivée de $\frac{x^3}{3}$ est $x^2$.

**Étape 2 — Appliquer la définition.**
On écrit donc $\int_0^2 x^2\,\mathrm{d}x=\left[\frac{x^3}{3}\right]_0^2$, ce qui correspond à la proposition B. Le calcul donne $\frac{2^3}{3}-\frac{0^3}{3}=\frac83$.

**Étape 3 — Écarter les autres propositions.**
La proposition A utilise $3x^2$, dont la dérivée est $6x$ et non $x^2$. La proposition C utilise $\frac{x^2}{2}$, qui est une primitive de $x$ et non de $x^2$. La proposition D ajoute une constante $C$ non nulle : cela ne correspond pas à la notation $[F(x)]_a^b$, où la constante s'élimine.

> **Conclusion.** La bonne réponse est la proposition B : « $\left[\frac{x^3}{3}\right]_0^2$ ».`,
    r`**Étape 1 — Déterminer une primitive.**
La fonction $f(x)=3x+1$ est continue sur $[0,2]$. Une primitive de $3x+1$ est $F(x)=\frac{3x^2}{2}+x$, car $F'(x)=3x+1$.

**Étape 2 — Calculer $F(2)-F(0)$.**
On a $F(2)=\frac{3\times 2^2}{2}+2=6+2=8$ et $F(0)=0$. Ainsi
$$\int_0^2 (3x+1)\,\mathrm{d}x=F(2)-F(0)=8-0=8.$$

**Étape 3 — Vérifier le résultat.**
La fonction $3x+1$ est positive sur $[0,2]$, donc son intégrale doit être positive, ce qui est cohérent avec $8$. On peut aussi écrire directement $\left[\frac{3x^2}{2}+x\right]_0^2=8$.

> **Conclusion.** La valeur cherchée est $\boxed{8}$.`,
    r`**Étape 1 — Utiliser une primitive de l'exponentielle.**
La fonction $x\mapsto \mathrm{e}^x$ est continue sur $[0,1]$ et admet pour primitive elle-même. Ainsi $\int_0^1 \mathrm{e}^x\,\mathrm{d}x=[\mathrm{e}^x]_0^1$.

**Étape 2 — Calculer la différence.**
En appliquant la définition, on obtient
$$\int_0^1 \mathrm{e}^x\,\mathrm{d}x=\mathrm{e}^1-\mathrm{e}^0=\mathrm{e}-1.$$
En effet, $\mathrm{e}^0=1$.

**Étape 3 — Conclure.**
L'égalité annoncée $\int_0^1 \mathrm{e}^x\,\mathrm{d}x=\mathrm{e}-1$ est donc vraie. La réponse est positive. On vérifie de plus que le résultat est positif, comme l'intégrale d'une fonction strictement positive sur $[0,1]$.

> **Conclusion.** La réponse est « oui ».`,
    r`**Étape 1 — Vérifier les propositions A et B.**
Pour A, une primitive de $x$ est $\frac{x^2}{2}$, donc $\int_0^1 x\,\mathrm{d}x=\left[\frac{x^2}{2}\right]_0^1=\frac12$. La proposition A est vraie. Pour B, $\int_0^2 x\,\mathrm{d}x=\left[\frac{x^2}{2}\right]_0^2=\frac42=2$. La proposition B est vraie.

**Étape 2 — Vérifier la proposition C.**
Une primitive de $x^3$ est $\frac{x^4}{4}$, donc $\int_0^1 x^3\,\mathrm{d}x=\left[\frac{x^4}{4}\right]_0^1=\frac14$. La proposition C est vraie.

**Étape 3 — Réfuter la proposition D.**
On a $\int_0^1 x^2\,\mathrm{d}x=\left[\frac{x^3}{3}\right]_0^1=\frac13$, et non $\frac12$. La proposition D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $\int_0^1 x\,\mathrm{d}x=\frac12$ », la proposition B : « $\int_0^2 x\,\mathrm{d}x=2$ » et la proposition C : « $\int_0^1 x^3\,\mathrm{d}x=\frac14$ ».`,
    r`**Étape 1 — Reconnaître la primitive de $\frac{1}{x}$.**
La fonction $x\mapsto \frac{1}{x}$ est continue sur $[1,\mathrm{e}]$, car $x>0$ sur cet intervalle. Une primitive est $\ln x$, définie et dérivable sur $]0,+\infty[$.

**Étape 2 — Calculer avec les bornes.**
On a donc
$$\int_1^{\mathrm{e}} \frac{1}{x}\,\mathrm{d}x=\left[\ln x\right]_1^{\mathrm{e}}=\ln\mathrm{e}-\ln 1.$$
Or $\ln\mathrm{e}=1$ et $\ln 1=0$, d'où le résultat $1-0=1$.

**Étape 3 — Vérifier le signe.**
La fonction $\frac{1}{x}$ est strictement positive sur $[1,\mathrm{e}]$, donc son intégrale est positive. La valeur $1$ est cohérente avec cette observation.

> **Conclusion.** La valeur cherchée est $\boxed{1}$.`,
    r`**Étape 1 — Mettre la constante en facteur.**
La fonction $x\mapsto 2\mathrm{e}^x$ est continue sur $[0,1]$. Une primitive de $2\mathrm{e}^x$ est $2\mathrm{e}^x$, puisque la dérivée de $2\mathrm{e}^x$ est encore $2\mathrm{e}^x$.

**Étape 2 — Calculer l'intégrale.**
On obtient
$$\int_0^1 2\mathrm{e}^x\,\mathrm{d}x=\left[2\mathrm{e}^x\right]_0^1=2\mathrm{e}^1-2\mathrm{e}^0=2\mathrm{e}-2=2(\mathrm{e}-1).$$

**Étape 3 — Choisir la proposition.**
La proposition A est correcte. La proposition B oublie le facteur $2$, la proposition C remplace $2\mathrm{e}^0$ par $1$ au lieu de $2$, et la proposition D utilise une primitive de $2x$ ou de $\mathrm{e}^{2x}$ et ne correspond pas au calcul.

> **Conclusion.** La bonne réponse est la proposition A : « $2(\mathrm{e}-1)$ ».`,
    r`**Étape 1 — Trouver une primitive de $2\sin x$.**
La fonction $x\mapsto 2\sin x$ est continue sur $[0,\pi]$. Une primitive de $\sin x$ est $-\cos x$, donc une primitive de $2\sin x$ est $-2\cos x$.

**Étape 2 — Appliquer la définition.**
On écrit
$$\int_0^\pi 2\sin x\,\mathrm{d}x=\left[-2\cos x\right]_0^\pi=-2\cos\pi-(-2\cos 0).$$
Comme $\cos\pi=-1$ et $\cos 0=1$, on obtient $2+2=4$.

**Étape 3 — Vérifier le signe.**
Sur $[0,\pi]$, la fonction $2\sin x$ est positive, donc son intégrale est positive. Le résultat $4$ est bien cohérent.

> **Conclusion.** La valeur cherchée est $\boxed{4}$.`,
    r`**Étape 1 — Reconnaître la primitive.**
La fonction $x\mapsto \frac{1}{x}$ est continue sur $[1,2]$. Une primitive est $\ln x$, car $(\ln x)'=\frac{1}{x}$ sur $]0,+\infty[$.

**Étape 2 — Calculer entre les bornes.**
On a
$$\int_1^2 \frac{1}{x}\,\mathrm{d}x=\left[\ln x\right]_1^2=\ln 2-\ln 1=\ln 2-0=\ln 2.$$
Le résultat est donc bien $\ln 2$.

**Étape 3 — Conclure.**
L'égalité annoncée est vraie. La réponse est positive. On remarque aussi que $\ln 2>0$, ce qui est cohérent avec la positivité de $\frac{1}{x}$ sur $[1,2]$.

> **Conclusion.** La réponse est « oui ».`,
    r`**Étape 1 — Vérifier les propositions A et B.**
Pour A, une primitive de $x+1$ est $\frac{x^2}{2}+x$, donc $\int_0^1 (x+1)\,\mathrm{d}x=\frac12+1=\frac32$. La proposition A est vraie. Pour B, une primitive de $x^2+1$ est $\frac{x^3}{3}+x$, donc $\int_0^1 (x^2+1)\,\mathrm{d}x=\frac13+1=\frac43$. La proposition B est vraie.

**Étape 2 — Vérifier la proposition C.**
Une primitive de $x^2$ est $\frac{x^3}{3}$, donc $\int_0^2 x^2\,\mathrm{d}x=\left[\frac{x^3}{3}\right]_0^2=\frac83$. La proposition C est vraie.

**Étape 3 — Réfuter la proposition D.**
On a $\int_0^1 (x^2-x)\,\mathrm{d}x=\left[\frac{x^3}{3}-\frac{x^2}{2}\right]_0^1=\frac13-\frac12=-\frac16$, et non $\frac16$. La proposition D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $\int_0^1 (x+1)\,\mathrm{d}x=\frac32$ », la proposition B : « $\int_0^1 (x^2+1)\,\mathrm{d}x=\frac43$ » et la proposition C : « $\int_0^2 x^2\,\mathrm{d}x=\frac83$ ».`,
    r`**Étape 1 — Reconnaître la primitive de $\cos x$.**
La fonction $x\mapsto \cos x$ est continue sur $[0,\pi/2]$. Une primitive de $\cos x$ est $\sin x$, puisque $(\sin x)'=\cos x$.

**Étape 2 — Calculer entre les bornes.**
On a
$$\int_0^{\pi/2} \cos x\,\mathrm{d}x=\left[\sin x\right]_0^{\pi/2}=\sin\frac{\pi}{2}-\sin 0=1-0=1.$$

**Étape 3 — Conclure.**
La valeur de l'intégrale est $1$. On peut vérifier la cohérence : la fonction $\cos x$ est positive sur $[0,\pi/2]$, donc son intégrale est positive, ce qui est bien le cas.

> **Conclusion.** La valeur cherchée est $\boxed{1}$.`,
    r`**Étape 1 — Déterminer une primitive.**
La fonction $x\mapsto 2x+1$ est continue sur $[1,2]$. Une primitive est $F(x)=x^2+x$, car $F'(x)=2x+1$.

**Étape 2 — Calculer la différence $F(2)-F(1)$.**
On a $F(2)=2^2+2=6$ et $F(1)=1^2+1=2$. Ainsi
$$\int_1^2 (2x+1)\,\mathrm{d}x=F(2)-F(1)=6-2=4.$$

**Étape 3 — Vérifier par un autre découpage.**
On peut aussi écrire $\int_1^2 2x\,\mathrm{d}x+\int_1^2 1\,\mathrm{d}x=(4-1)+(2-1)=3+1=4$. Les deux calculs donnent bien le même résultat.

> **Conclusion.** La valeur cherchée est $\boxed{4}$.`,
    r`**Étape 1 — Reconnaître la primitive.**
Sur $[1,2]$, la fonction $x\mapsto \frac{1}{x}$ est continue et strictement positive. Une primitive est $\ln x$, définie sur $]0,+\infty[$.

**Étape 2 — Calculer l'intégrale.**
On a
$$\int_1^2 \frac{1}{x}\,\mathrm{d}x=\left[\ln x\right]_1^2=\ln 2-\ln 1.$$
Or $\ln 1=0$, donc le résultat est $\ln 2$.

**Étape 3 — Choisir la proposition.**
La proposition C est correcte. La proposition A confond avec $\ln\mathrm{e}=1$, la proposition B correspondrait à $\int_1^4 \frac{1}{x}\,\mathrm{d}x$, et la proposition D ne correspond pas au calcul.

> **Conclusion.** La bonne réponse est la proposition C : « $\ln 2$ ».`,
    r`**Étape 1 — Trouver une primitive de $x^3$.**
La fonction $x\mapsto x^3$ est continue sur $[-1,1]$. Une primitive est $\frac{x^4}{4}$, car la dérivée de $\frac{x^4}{4}$ est $x^3$.

**Étape 2 — Calculer entre les bornes.**
On obtient
$$\int_{-1}^1 x^3\,\mathrm{d}x=\left[\frac{x^4}{4}\right]_{-1}^1=\frac{1^4}{4}-\frac{(-1)^4}{4}=\frac14-\frac14=0.$$

**Étape 3 — Conclure.**
L'intégrale vaut bien $0$. La réponse est positive. On remarque que la fonction $x^3$ change de signe sur $[-1,1]$ et que les contributions positives et négatives se compensent exactement.

> **Conclusion.** La réponse est « oui ».`,
    r`**Étape 1 — Vérifier les propositions A et B.**
Pour A, une primitive de $3x^2$ est $x^3$, donc $\int_0^1 3x^2\,\mathrm{d}x=[x^3]_0^1=1$. La proposition A est vraie. Pour B, on intègre terme à terme : $\int_0^1 (x^2+x)\,\mathrm{d}x=\frac13+\frac12=\frac56$. La proposition B est vraie.

**Étape 2 — Vérifier la proposition C.**
Une primitive de $x+1$ est $\frac{x^2}{2}+x$, donc $\int_0^2 (x+1)\,\mathrm{d}x=\left[\frac{x^2}{2}+x\right]_0^2=2+2=4$. La proposition C est vraie.

**Étape 3 — Réfuter la proposition D.**
On a $\int_1^2 x^2\,\mathrm{d}x=\left[\frac{x^3}{3}\right]_1^2=\frac83-\frac13=\frac73$, et non $\frac83$. La proposition D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $\int_0^1 3x^2\,\mathrm{d}x=1$ », la proposition B : « $\int_0^1 (x^2+x)\,\mathrm{d}x=\frac56$ » et la proposition C : « $\int_0^2 (x+1)\,\mathrm{d}x=4$ ».`,
    r`**Étape 1 — Reconnaître la primitive de $\cos x$.**
La fonction $x\mapsto \cos x$ est continue sur $[0,\pi]$. Une primitive de $\cos x$ est $\sin x$, car $(\sin x)'=\cos x$.

**Étape 2 — Calculer avec les bornes.**
On a
$$\int_0^\pi \cos x\,\mathrm{d}x=\left[\sin x\right]_0^\pi=\sin\pi-\sin 0.$$
Or $\sin\pi=0$ et $\sin 0=0$, donc l'intégrale vaut $0$.

**Étape 3 — Interpréter le résultat.**
La fonction $\cos x$ est positive sur $[0,\pi/2]$ et négative sur $[\pi/2,\pi]$. Les deux contributions se compensent exactement, ce qui explique la valeur nulle sans erreur de signe.

> **Conclusion.** La valeur cherchée est $\boxed{0}$.`,
    r`**Étape 1 — Intégrer chaque terme séparément.**
Une primitive de $\mathrm{e}^x$ est $\mathrm{e}^x$ et une primitive de $x$ est $\frac{x^2}{2}$. Une primitive de $\mathrm{e}^x+x$ est donc $F(x)=\mathrm{e}^x+\frac{x^2}{2}$.

**Étape 2 — Calculer $F(1)-F(0)$.**
On a $F(1)=\mathrm{e}+\frac12$ et $F(0)=\mathrm{e}^0+0=1$. Ainsi
$$\int_0^1 (\mathrm{e}^x+x)\,\mathrm{d}x=\left(\mathrm{e}+\frac12\right)-1=\mathrm{e}-\frac12.$$

**Étape 3 — Choisir la proposition.**
La proposition D est correcte. La proposition B oublie l'intégrale de $x$, la proposition C ajoute $\frac12$ au lieu de le retrancher, et la proposition A correspond à une primitive mal appliquée.

> **Conclusion.** La bonne réponse est la proposition D : « $\mathrm{e}-\frac12$ ».`,
    r`**Étape 1 — Rappeler la définition de l'intégrale.**
Si $f$ est continue sur $[a,b]$ et si $F$ est une primitive de $f$ sur $[a,b]$, alors l'intégrale de $f$ de $a$ à $b$ est le nombre $F(b)-F(a)$.

**Étape 2 — Identifier la bonne expression.**
La définition donne directement $\int_a^b f(x)\,\mathrm{d}x=F(b)-F(a)$, ce qui correspond à la proposition D. L'ordre des bornes est essentiel : on soustrait la valeur en la borne inférieure de la valeur en la borne supérieure.

**Étape 3 — Écarter les autres propositions.**
La proposition A inverse l'ordre et donnerait l'opposé de l'intégrale. La proposition B additionne les valeurs au lieu de les soustraire. La proposition C multiplie les valeurs de la primitive, ce qui n'a pas de sens dans cette définition.

> **Conclusion.** La bonne réponse est la proposition D : « $F(b)-F(a)$ ».`,
    r`**Étape 1 — Trouver une primitive de $x^2$.**
La fonction $x\mapsto x^2$ est continue et positive sur $[-1,1]$. Une primitive est $\frac{x^3}{3}$, car sa dérivée est $x^2$.

**Étape 2 — Calculer l'intégrale.**
On a
$$\int_{-1}^1 x^2\,\mathrm{d}x=\left[\frac{x^3}{3}\right]_{-1}^1=\frac{1}{3}-\frac{(-1)^3}{3}=\frac13+\frac13=\frac23.$$
L'intégrale vaut donc $\frac23$, et non $0$.

**Étape 3 — Conclure.**
L'égalité annoncée est fausse. La réponse est négative. On pouvait aussi remarquer que $x^2\geq0$ sur $[-1,1]$ et n'est pas identiquement nulle, donc son intégrale est strictement positive.

> **Conclusion.** La réponse est « non ».`,
    r`**Étape 1 — Vérifier les propositions A et B.**
Pour A, $\int_0^2 x\,\mathrm{d}x=\left[\frac{x^2}{2}\right]_0^2=\frac42=2$. La proposition A est vraie. Pour B, $\int_0^1 (x^3+1)\,\mathrm{d}x=\left[\frac{x^4}{4}+x\right]_0^1=\frac14+1=\frac54$. La proposition B est vraie.

**Étape 2 — Vérifier la proposition C.**
Une primitive de $\cos x$ est $\sin x$, donc $\int_0^{\pi/2}\cos x\,\mathrm{d}x=[\sin x]_0^{\pi/2}=1-0=1$. La proposition C est vraie.

**Étape 3 — Réfuter la proposition D.**
On a $\int_0^1 \mathrm{e}^x\,\mathrm{d}x=[\mathrm{e}^x]_0^1=\mathrm{e}-1$, et non $1-\mathrm{e}$. La proposition D est fausse : elle inverse l'ordre de la soustraction.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $\int_0^2 x\,\mathrm{d}x=2$ », la proposition B : « $\int_0^1 (x^3+1)\,\mathrm{d}x=\frac54$ » et la proposition C : « $\int_0^{\pi/2}\cos x\,\mathrm{d}x=1$ ».`,
    r`**Étape 1 — Déterminer une primitive du polynôme.**
La fonction $x\mapsto x^3+3x^2$ est continue sur $[0,1]$. Une primitive est $F(x)=\frac{x^4}{4}+x^3$, car $F'(x)=x^3+3x^2$.

**Étape 2 — Calculer $F(1)-F(0)$.**
On a $F(1)=\frac14+1=\frac54$ et $F(0)=0$. Ainsi
$$\int_0^1 (x^3+3x^2)\,\mathrm{d}x=\left[\frac{x^4}{4}+x^3\right]_0^1=\frac54-0=\frac54=1{,}25.$$

**Étape 3 — Vérifier le résultat.**
La fonction integrée est positive sur $[0,1]$, donc l'intégrale est positive, ce qui est cohérent avec $1{,}25$. Le calcul terme à terme donne bien $\frac14+1=\frac54$.

> **Conclusion.** La valeur cherchée est $\boxed{1{,}25}$.`,
  ],
  "tle-integration-p2-s1": [
    r`**Étape 1 — Écrire la différence avec $G$.**
On sait que $G(x)=F(x)+C$ pour tout $x\in[a,b]$. Ainsi $G(b)=F(b)+C$ et $G(a)=F(a)+C$. En soustrayant, on obtient
$$G(b)-G(a)=(F(b)+C)-(F(a)+C)=F(b)-F(a).$$

**Étape 2 — Identifier la bonne expression.**
La constante $C$ s'annule dans la soustraction. L'intégrale vaut donc $F(b)-F(a)$, ce qui correspond à la proposition B.

**Étape 3 — Écarter les autres propositions.**
La proposition A laisse apparaître $C$ : elle oublie que la constante est présente à la fois en $b$ et en $a$. La proposition C inverse l'ordre de la soustraction. La proposition D ajoute $2C$, ce qui est également faux.

> **Conclusion.** La bonne réponse est la proposition B : « $F(b)-F(a)$ ».`,
    r`**Étape 1 — Utiliser la primitive $G$.**
La fonction $G(x)=x^2+7$ est une primitive de $f(x)=2x$ sur $[0,1]$. Par la définition de l'intégrale,
$$\int_0^1 2x\,\mathrm{d}x=G(1)-G(0).$$

**Étape 2 — Calculer les valeurs.**
On a $G(1)=1^2+7=8$ et $G(0)=0^2+7=7$. Donc
$$\int_0^1 2x\,\mathrm{d}x=8-7=1.$$

**Étape 3 — Comparer avec l'autre primitive.**
Avec $F(x)=x^2$, on obtient $F(1)-F(0)=1-0=1$. Les deux primitives donnent bien le même résultat : la constante $7$ a disparu dans la différence.

> **Conclusion.** La valeur cherchée est $\boxed{1}$.`,
    r`**Étape 1 — Rappeler le résultat du cours.**
Si $F$ et $G$ sont deux primitives de $f$ sur $[a,b]$, elles diffèrent d'une constante : il existe $C\in\mathbb{R}$ tel que $G(x)=F(x)+C$ pour tout $x\in[a,b]$.

**Étape 2 — Calculer l'intégrale avec $G$.**
On a alors $G(b)-G(a)=(F(b)+C)-(F(a)+C)=F(b)-F(a)$. La valeur de l'intégrale est donc la même avec $F$ ou avec $G$.

**Étape 3 — Conclure.**
La valeur de $\int_a^b f(x)\,\mathrm{d}x$ ne dépend pas de la primitive choisie. La réponse est négative.

> **Conclusion.** La réponse est « non ».`,
    r`**Étape 1 — Vérifier les propositions A et B.**
Soit $G=F+C$ une autre primitive de $f$. Alors $G(b)-G(a)=(F(b)+C)-(F(a)+C)=F(b)-F(a)$, donc la proposition A est vraie. Cette égalité montre aussi que l'ajout d'une constante ne modifie pas $F(b)-F(a)$ : la proposition B est vraie.

**Étape 2 — Vérifier la proposition C.**
Deux primitives d'une même fonction sur un intervalle diffèrent d'une constante. C'est le théorème utilisé pour justifier l'indépendance du choix de la primitive. La proposition C est vraie.

**Étape 3 — Réfuter la proposition D.**
Lorsqu'on ajoute une constante $C$ à une primitive, on a $(F(b)+C)-(F(a)+C)=F(b)-F(a)$. La constante disparaît donc et n'apparaît pas dans l'intégrale définie. La proposition D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $F(b)-F(a)=G(b)-G(a)$ », la proposition B : « Ajouter une constante à une primitive ne change pas $F(b)-F(a)$. » et la proposition C : « Les primitives de $f$ sur $[a,b]$ diffèrent d'une constante. ».`,
    r`**Étape 1 — Calculer les valeurs de $F_C$.**
Pour $F_C(x)=x^3+C$, on a $F_C(2)=2^3+C=8+C$ et $F_C(0)=0^3+C=C$.

**Étape 2 — Former la différence.**
En soustrayant, on obtient
$$F_C(2)-F_C(0)=(8+C)-C=8.$$
La constante $C$ s'élimine, comme le prévoit l'indépendance du choix de la primitive.

**Étape 3 — Interpréter le résultat.**
La fonction $x\mapsto 3x^2$ a pour primitive $x^3$ ; la différence vaut donc bien $2^3-0^3=8$. Le résultat ne dépend pas de $C$.

> **Conclusion.** La valeur cherchée est $\boxed{8}$.`,
    r`**Étape 1 — Calculer $F(2)$ et $F(0)$.**
Pour $F(x)=\frac{x^2}{2}+3$, on a $F(2)=\frac{2^2}{2}+3=2+3=5$ et $F(0)=\frac{0^2}{2}+3=3$.

**Étape 2 — Former la différence.**
On obtient
$$F(2)-F(0)=5-3=2.$$
C'est la valeur de $\int_0^2 x\,\mathrm{d}x$, car $F$ est une primitive de $x\mapsto x$.

**Étape 3 — Choisir la proposition.**
La proposition A est correcte. La proposition B donne l'opposé, la proposition C confond la différence avec la seule valeur $F(2)$, et la proposition D laisse apparaître la constante $C$ alors qu'elle s'annule dans la soustraction.

> **Conclusion.** La bonne réponse est la proposition A : « $2$ ».`,
    r`**Étape 1 — Utiliser la première primitive.**
Avec $F(x)=x^2+x+1$, on a $F(1)=1+1+1=3$ et $F(0)=1$. Donc $F(1)-F(0)=3-1=2$.

**Étape 2 — Vérifier avec la seconde primitive.**
Avec $G(x)=x^2+x-4$, on a $G(1)=1+1-4=-2$ et $G(0)=-4$. Donc $G(1)-G(0)=-2-(-4)=2$.

**Étape 3 — Conclure.**
Les deux primitives donnent le même résultat $2$, ce qui confirme l'indépendance du choix de la primitive. On a $\int_0^1 (2x+1)\,\mathrm{d}x=\left[x^2+x\right]_0^1=2$.

> **Conclusion.** La valeur cherchée est $\boxed{2}$.`,
    r`**Étape 1 — Calculer avec $F$.**
Pour $F(x)=x^2+1$, on a $F(1)=2$ et $F(0)=1$, donc $F(1)-F(0)=2-1=1$.

**Étape 2 — Calculer avec $G$.**
Pour $G(x)=x^2+10$, on a $G(1)=11$ et $G(0)=10$, donc $G(1)-G(0)=11-10=1$.

**Étape 3 — Conclure.**
Les deux primitives donnent la même valeur $1$ pour l'intégrale $\int_0^1 2x\,\mathrm{d}x$. La différence $G-F$ vaut constamment $9$, une constante, et celle-ci s'élimine dans la soustraction. La réponse est positive.

> **Conclusion.** La réponse est « oui ».`,
    r`**Étape 1 — Dériver les trois premières fonctions.**
Pour $F(x)=x^3$, on a $F'(x)=3x^2$. Pour $F(x)=x^3+5$, on a aussi $F'(x)=3x^2$. Enfin, pour $G(x)=x^3-\sqrt2$, la dérivée vaut encore $3x^2$.

**Étape 2 — Vérifier la proposition D.**
Pour $H(x)=3x$, on a $H'(x)=3$, et non $3x^2$. La fonction $H$ n'est donc pas une primitive de $f(x)=3x^2$ sur $[0,1]$.

**Étape 3 — Conclure.**
Les fonctions des propositions A, B et C sont trois primitives de $f$, qui diffèrent deux à deux d'une constante. Toutes donnent la même intégrale $\int_0^1 3x^2\,\mathrm{d}x=1$.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $F(x)=x^3$ », la proposition B : « $F(x)=x^3+5$ » et la proposition C : « $G(x)=x^3-\sqrt2$ ».`,
    r`**Étape 1 — Calculer $G(2)$ et $G(1)$.**
Pour $G(x)=x^2+100$, on a $G(2)=2^2+100=104$ et $G(1)=1^2+100=101$.

**Étape 2 — Former la différence.**
Ainsi
$$G(2)-G(1)=104-101=3.$$
La grande constante $100$ s'annule dans la soustraction, ce qui illustre l'indépendance du choix de la primitive.

**Étape 3 — Vérifier.**
Avec la primitive $x^2$, on obtient $2^2-1^2=4-1=3$. Le résultat est bien le même, et il vaut $\int_1^2 2x\,\mathrm{d}x=3$.

> **Conclusion.** La valeur cherchée est $\boxed{3}$.`,
    r`**Étape 1 — Calculer $F_C(3)$ et $F_C(1)$.**
Pour $F_C(x)=\frac{x^2}{2}+C$, on a $F_C(3)=\frac{9}{2}+C$ et $F_C(1)=\frac{1}{2}+C$.

**Étape 2 — Former la différence.**
En soustrayant, la constante $C$ s'élimine :
$$F_C(3)-F_C(1)=\left(\frac92+C\right)-\left(\frac12+C\right)=\frac82=4.$$

**Étape 3 — Vérifier.**
Une primitive de $x$ est $\frac{x^2}{2}$, et $\int_1^3 x\,\mathrm{d}x=\frac{3^2}{2}-\frac{1^2}{2}=4$. Le résultat ne dépend pas de $C$.

> **Conclusion.** La valeur cherchée est $\boxed{4}$.`,
    r`**Étape 1 — Exprimer $G(b)$ et $G(a)$.**
Puisque $G=F+C$, on a $G(b)=F(b)+C$ et $G(a)=F(a)+C$. En formant la différence, on obtient
$$G(b)-G(a)=(F(b)+C)-(F(a)+C)=F(b)-F(a).$$

**Étape 2 — Interpréter l'égalité.**
Cette égalité montre que la valeur de l'intégrale est la même avec $F$ ou avec $G$ : la constante $C$ s'annule. C'est exactement la proposition B.

**Étape 3 — Écarter les autres propositions.**
La proposition A laisse subsister $C$ dans la différence, ce qui est faux. La proposition C additionne les valeurs au lieu de les soustraire. La proposition D inverse l'ordre et affirme en plus que la constante ne s'annule jamais, ce qui est contraire au calcul.

> **Conclusion.** La bonne réponse est la proposition B : « $G(b)-G(a)=(F(b)+C)-(F(a)+C)=F(b)-F(a)$ ».`,
    r`**Étape 1 — Rappeler le théorème.**
Si $F$ et $G$ sont deux primitives de la même fonction $f$ sur un intervalle, alors elles diffèrent d'une constante : il existe un réel $C$ tel que $G(x)=F(x)+C$ pour tout $x$ de l'intervalle.

**Étape 2 — En déduire la nature de $G-F$.**
On a alors $(G-F)(x)=G(x)-F(x)=C$ pour tout $x$. La fonction $G-F$ est donc constante sur l'intervalle considéré.

**Étape 3 — Conclure.**
C'est cette constance qui assure l'indépendance de l'intégrale définie par rapport au choix de la primitive. La réponse est positive.

> **Conclusion.** La réponse est « oui ».`,
    r`**Étape 1 — Vérifier les deux premières expressions.**
La définition de l'intégrale avec la primitive $F$ donne $\int_a^b f(x)\,\mathrm{d}x=F(b)-F(a)$. La proposition A est vraie. En ajoutant puis en retranchant $C$, on obtient $(F(b)+C)-(F(a)+C)=F(b)-F(a)$, donc la proposition B est vraie.

**Étape 2 — Vérifier la troisième expression.**
Si $G=F+C$, alors $G(b)-G(a)=F(b)-F(a)$ d'après l'indépendance du choix de la primitive. La proposition C est vraie.

**Étape 3 — Réfuter la quatrième expression.**
La proposition D donne $F(a)-F(b)$, qui est l'opposé de $F(b)-F(a)$ et non la même valeur. Elle est donc fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $F(b)-F(a)$ », la proposition B : « $(F(b)+C)-(F(a)+C)$ » et la proposition C : « $G(b)-G(a)$ où $G=F+C$ ».`,
    r`**Étape 1 — Trouver une primitive.**
La fonction $x\mapsto 3x^2-2x$ est continue sur $[0,1]$. Une primitive est $F(x)=x^3-x^2$, car $F'(x)=3x^2-2x$.

**Étape 2 — Calculer $F(1)-F(0)$.**
On a $F(1)=1^3-1^2=0$ et $F(0)=0$. Ainsi
$$\int_0^1 (3x^2-2x)\,\mathrm{d}x=F(1)-F(0)=0-0=0.$$

**Étape 3 — Vérifier par séparation.**
On peut aussi calculer $\int_0^1 3x^2\,\mathrm{d}x=1$ et $\int_0^1 2x\,\mathrm{d}x=1$, d'où la différence $1-1=0$. Le résultat est bien nul.

> **Conclusion.** La valeur cherchée est $\boxed{0}$.`,
    r`**Étape 1 — Calculer $F_C(3)$ et $F_C(1)$.**
Pour $F_C(x)=x^2+C$, on a $F_C(3)=3^2+C=9+C$ et $F_C(1)=1^2+C=1+C$.

**Étape 2 — Former la différence.**
On obtient
$$F_C(3)-F_C(1)=(9+C)-(1+C)=8.$$
La constante $C$ s'annule : le résultat est indépendant de $C$.

**Étape 3 — Choisir la proposition.**
La proposition D est correcte : la valeur est $8$. Les propositions A, B et C laissent apparaître $C$ ou $2C$, ce qui est impossible puisque la constante s'élimine dans la soustraction.

> **Conclusion.** La bonne réponse est la proposition D : « $8$ ».`,
    r`**Étape 1 — Dériver les fonctions proposées.**
Pour $x\mapsto F(x)+2026$, la dérivée est $F'(x)=f(x)$. Pour $x\mapsto F(x)-1$, la dérivée est encore $f(x)$. Pour $x\mapsto F(x)+\pi$, la dérivée vaut également $f(x)$. Ces trois fonctions sont donc des primitives de $f$.

**Étape 2 — Étudier $x\mapsto 2F(x)$.**
La dérivée de $2F$ est $2F'=2f$. Cette dérivée n'est égale à $f$ que si $f$ est la fonction nulle. En général, $x\mapsto 2F(x)$ n'est donc pas une primitive de $f$.

**Étape 3 — Choisir la proposition.**
La fonction de la proposition C est celle qui n'est pas nécessairement une primitive de $f$. Les autres sont obtenues en ajoutant une constante à $F$.

> **Conclusion.** La bonne réponse est la proposition C : « $x\mapsto 2F(x)$ ».`,
    r`**Étape 1 — Appliquer la définition avec la primitive $F$.**
La fonction $f$ est continue sur $[a,b]$ et $F$ est une primitive de $f$. On a donc $\int_a^b f(x)\,\mathrm{d}x=F(b)-F(a)$.

**Étape 2 — Utiliser l'hypothèse $F(a)=0$.**
Si $F(a)=0$, alors la formule devient $\int_a^b f(x)\,\mathrm{d}x=F(b)-0=F(b)$. L'égalité annoncée est donc vérifiée.

**Étape 3 — Conclure.**
La primitive qui s'annule en $a$ permet bien de lire l'intégrale comme la seule valeur $F(b)$. La réponse est positive.

> **Conclusion.** La réponse est « oui ».`,
    r`**Étape 1 — Vérifier les propositions A et B.**
Deux primitives de $f$ sur un intervalle diffèrent d'une constante, donc toute primitive s'écrit $F+C$ avec $C$ réel : la proposition A est vraie. De plus, $(F(b)+C)-(F(a)+C)=F(b)-F(a)$, donc la quantité $F(b)-F(a)$ ne dépend pas du choix de la primitive : la proposition B est vraie.

**Étape 2 — Vérifier la proposition C.**
Si $G$ est une autre primitive de $f$, alors $G=F+C$ pour une certaine constante $C$. On a donc $G(b)-G(a)=F(b)-F(a)$. La proposition C est vraie.

**Étape 3 — Réfuter la proposition D.**
En changeant de primitive, la constante ajoutée s'annule dans la différence : l'intégrale garde exactement la même valeur. Elle n'est donc pas multipliée par $2$. La proposition D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Toute primitive de $f$ sur $[a,b]$ s'écrit $F+C$ avec $C$ réel. », la proposition B : « La quantité $F(b)-F(a)$ ne dépend pas du choix de la primitive $F$. » et la proposition C : « Si $G$ est une primitive de $f$, alors $G(b)-G(a)=F(b)-F(a)$. ».`,
    r`**Étape 1 — Calculer $F_C(2)$ et $F_C(1)$.**
Pour $F_C(x)=x^3+C$, on a $F_C(2)=2^3+C=8+C$ et $F_C(1)=1^3+C=1+C$.

**Étape 2 — Former la différence.**
En soustrayant, on obtient
$$F_C(2)-F_C(1)=(8+C)-(1+C)=7.$$
La constante $C$ s'annule, comme attendu.

**Étape 3 — Vérifier avec la primitive $x^3$.**
On a $\int_1^2 3x^2\,\mathrm{d}x=\left[x^3\right]_1^2=8-1=7$. Le résultat est bien indépendant de $C$.

> **Conclusion.** La valeur cherchée est $\boxed{7}$.`,
  ],
  "tle-integration-p2-s2": [
    r`**Étape 1 — Identifier les éléments de l'écriture.**
Dans $\int_a^b f(x)\,\mathrm{d}x$, les réels $a$ et $b$ placés aux bornes sont respectivement la borne inférieure et la borne supérieure. La fonction $f$ est la fonction intégrée.

**Étape 2 — Reconnaître le rôle de $x$.**
La lettre $x$ est la variable d'intégration : elle parcourt l'intervalle $[a,b]$ le temps du calcul, mais n'apparaît pas dans le résultat final. On l'appelle pour cette raison la variable muette. La proposition B est correcte.

**Étape 3 — Écarter les autres propositions.**
Les propositions A et C attribuent à $x$ le rôle de borne, ce qui est faux : les bornes sont $a$ et $b$. La proposition D confond la variable d'intégration avec une primitive $F$ de $f$.

> **Conclusion.** La bonne réponse est la proposition B : « la variable muette ».`,
    r`**Étape 1 — Trouver une primitive de $t$.**
La fonction $t\mapsto t$ est continue sur $[0,2]$. Une primitive de $t$ est $\frac{t^2}{2}$.

**Étape 2 — Appliquer la définition.**
On a
$$\int_0^2 t\,\mathrm{d}t=\left[\frac{t^2}{2}\right]_0^2=\frac{2^2}{2}-\frac{0^2}{2}=2-0=2.$$

**Étape 3 — Vérifier avec une autre lettre.**
En remplaçant $t$ par $x$, on obtient $\int_0^2 x\,\mathrm{d}x=\left[\frac{x^2}{2}\right]_0^2=2$. La lettre choisie ne change pas la valeur de l'intégrale.

> **Conclusion.** La valeur cherchée est $\boxed{2}$.`,
    r`**Étape 1 — Interpréter chaque membre.**
Les deux intégrales ont les mêmes bornes $0$ et $1$ et la même fonction intégrée : la fonction carré. Seule la lettre utilisée pour la variable d'intégration change, $t$ à gauche et $x$ à droite.

**Étape 2 — Utiliser le caractère muet de la variable.**
La lettre d'intégration n'intervient pas dans le résultat : on peut la remplacer par n'importe quelle autre lettre sans modifier l'intégrale. Ainsi $\int_0^1 t^2\,\mathrm{d}t=\int_0^1 x^2\,\mathrm{d}x$.

**Étape 3 — Vérifier par le calcul.**
Les deux membres valent $\left[\frac{u^3}{3}\right]_0^1=\frac13$. L'égalité annoncée est donc vraie.

> **Conclusion.** La réponse est « oui ».`,
    r`**Étape 1 — Rappeler la propriété de la variable muette.**
Dans une intégrale, la variable d'intégration est muette : remplacer la lettre par une autre lettre, à condition de remplacer aussi la différentielle, ne change pas la valeur de l'intégrale.

**Étape 2 — Vérifier les propositions A, B et C.**
On a $\int_0^1 x^2\,\mathrm{d}x=\int_0^1 t^2\,\mathrm{d}t$, car on remplace $x$ par $t$ et $\mathrm{d}x$ par $\mathrm{d}t$. De même, cette valeur est égale à $\int_0^1 u^2\,\mathrm{d}u$ et à $\int_0^1 s^2\,\mathrm{d}s$. Les propositions A, B et C sont vraies.

**Étape 3 — Réfuter la proposition D.**
L'écriture $\int_0^1 x^3\,\mathrm{d}x$ correspond à la fonction cube et non à la fonction carré. Sa valeur est $\frac14$, différente de $\frac13$. La proposition D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $\int_0^1 t^2\,\mathrm{d}t$ », la proposition B : « $\int_0^1 u^2\,\mathrm{d}u$ » et la proposition C : « $\int_0^1 s^2\,\mathrm{d}s$ ».`,
    r`**Étape 1 — Repérer les deux bornes.**
Dans l'écriture $\int_2^5 f(x)\,\mathrm{d}x$, le nombre $2$ placé en bas du symbole intégrale est la borne inférieure d'intégration. Le nombre $5$ placé en haut est la borne supérieure.

**Étape 2 — Répondre à la question.**
La borne supérieure est donc le réel $5$. Les bornes indiquent que la variable d'intégration parcourt l'intervalle $[2,5]$.

**Étape 3 — Conclure.**
Le nombre demandé est $5$. On ne confond pas la borne supérieure avec la variable $x$ ni avec la fonction $f$.

> **Conclusion.** La valeur cherchée est $\boxed{5}$.`,
    r`**Étape 1 — Analyser l'intégrale de départ.**
L'intégrale $\int_1^2 (t+1)\,\mathrm{d}t$ a pour bornes $1$ et $2$, pour fonction intégrée $t\mapsto t+1$ et pour variable muette $t$. On peut renommer cette variable sans modifier ni les bornes ni la valeur.

**Étape 2 — Choisir la bonne écriture.**
En remplaçant partout $t$ par $x$, on obtient $\int_1^2 (x+1)\,\mathrm{d}x$. La proposition A est correcte : la fonction et la différentielle utilisent bien la même lettre $x$, et les bornes restent $1$ et $2$.

**Étape 3 — Écarter les autres propositions.**
La proposition B mélange $x$ dans la fonction et $t$ dans la différentielle. La proposition C met $x$ comme borne inférieure, ce qui change le domaine. La proposition D utilise la même lettre $t$ à la fois pour la fonction et pour la borne, ce qui n'a pas de sens.

> **Conclusion.** La bonne réponse est la proposition A : « $\int_1^2 (x+1)\,\mathrm{d}x$ ».`,
    r`**Étape 1 — Reconnaître une primitive.**
La fonction $u\mapsto u$ est continue sur $[0,1]$. Une primitive de $u$ est $\frac{u^2}{2}$.

**Étape 2 — Calculer l'intégrale.**
On a
$$\int_0^1 u\,\mathrm{d}u=\left[\frac{u^2}{2}\right]_0^1=\frac{1^2}{2}-\frac{0^2}{2}=\frac12=0{,}5.$$

**Étape 3 — Interpréter.**
La variable est notée $u$, mais c'est une variable muette : le résultat est le même qu'avec $x$ ou $t$. L'intégrale vaut bien $0{,}5$.

> **Conclusion.** La valeur cherchée est $\boxed{0{,}5}$.`,
    r`**Étape 1 — Identifier les bornes.**
Dans $\int_a^b f(t)\,\mathrm{d}t$, le réel $a$ est placé en bas du symbole intégrale et $b$ en haut. Par convention, $a$ est la borne inférieure et $b$ est la borne supérieure de l'intégrale.

**Étape 2 — Répondre à la question.**
Le réel $a$ est donc bien la borne inférieure. La lettre $t$, elle, désigne la variable muette et non une borne.

**Étape 3 — Conclure.**
L'affirmation est vraie. La réponse est positive.

> **Conclusion.** La réponse est « oui ».`,
    r`**Étape 1 — Vérifier la borne inférieure et la borne supérieure.**
Dans $\int_2^7 g(t)\,\mathrm{d}t$, le nombre $2$ placé en bas est la borne inférieure : la proposition A est vraie. Le nombre $7$ placé en haut est la borne supérieure : la proposition B est vraie.

**Étape 2 — Identifier la variable muette.**
La lettre qui apparaît dans la fonction $g(t)$ et dans la différentielle $\mathrm{d}t$ est $t$. C'est la variable d'intégration, appelée variable muette : la proposition C est vraie.

**Étape 3 — Réfuter la proposition D.**
La fonction intégrée est $g$, et non la fonction constante égale à $2$. Le nombre $2$ est seulement la borne inférieure. La proposition D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « la borne inférieure est $2$ », la proposition B : « la borne supérieure est $7$ » et la proposition C : « la variable muette est $t$ ».`,
    r`**Étape 1 — Déterminer une primitive.**
La fonction $t\mapsto 2t+1$ est continue sur $[1,3]$. Une primitive est $F(t)=t^2+t$, car $F'(t)=2t+1$.

**Étape 2 — Calculer $F(3)-F(1)$.**
On a $F(3)=3^2+3=12$ et $F(1)=1^2+1=2$. Ainsi
$$\int_1^3 (2t+1)\,\mathrm{d}t=F(3)-F(1)=12-2=10.$$

**Étape 3 — Vérifier avec une autre lettre.**
En écrivant la même intégrale avec $x$, on obtient $\int_1^3 (2x+1)\,\mathrm{d}x=\left[x^2+x\right]_1^3=12-2=10$. La variable muette ne change pas le résultat.

> **Conclusion.** La valeur cherchée est $\boxed{10}$.`,
    r`**Étape 1 — Déterminer une primitive.**
La fonction $u\mapsto 3u^2+2u$ est continue sur $[0,2]$. Une primitive est $F(u)=u^3+u^2$, car $F'(u)=3u^2+2u$.

**Étape 2 — Calculer entre les bornes.**
On a $F(2)=2^3+2^2=8+4=12$ et $F(0)=0$. Donc
$$\int_0^2 (3u^2+2u)\,\mathrm{d}u=F(2)-F(0)=12.$$

**Étape 3 — Vérifier par linéarité.**
On peut calculer séparément $\int_0^2 3u^2\,\mathrm{d}u=8$ et $\int_0^2 2u\,\mathrm{d}u=4$, soit au total $12$. Le résultat est cohérent.

> **Conclusion.** La valeur cherchée est $\boxed{12}$.`,
    r`**Étape 1 — Rappeler la règle de changement de lettre.**
Dans une intégrale, la variable d'intégration est muette. Pour remplacer $s$ par $x$, il faut remplacer $s$ par $x$ à la fois dans la fonction intégrée et dans la différentielle, sans toucher aux bornes.

**Étape 2 — Appliquer la règle.**
L'intégrale $\int_{-1}^1 (s^2+1)\,\mathrm{d}s$ devient donc $\int_{-1}^1 (x^2+1)\,\mathrm{d}x$. Cela correspond à la proposition C.

**Étape 3 — Écarter les autres propositions.**
La proposition A garde $s$ dans la fonction mais utilise $\mathrm{d}x$. La proposition B place $x$ aux deux bornes, ce qui modifie le domaine. La proposition D garde $\mathrm{d}s$ avec la variable $x$ dans la fonction : les lettres ne coïncident pas.

> **Conclusion.** La bonne réponse est la proposition C : « $\int_{-1}^1 (x^2+1)\,\mathrm{d}x$ ».`,
    r`**Étape 1 — Rappeler la propriété.**
La lettre $t$ dans $\int_0^1 f(t)\,\mathrm{d}t$ est une variable muette : elle sert uniquement à décrire la fonction intégrée et la différentielle. Sa nature de lettre n'influence pas le nombre obtenu.

**Étape 2 — Effectuer le remplacement.**
En remplaçant $t$ par $x$ dans la fonction et dans la différentielle, on obtient $\int_0^1 f(x)\,\mathrm{d}x$, qui a exactement la même valeur. Les bornes $0$ et $1$ restent inchangées.

**Étape 3 — Conclure.**
Le remplacement est licite et ne modifie pas la valeur de l'intégrale. La réponse est positive.

> **Conclusion.** La réponse est « oui ».`,
    r`**Étape 1 — Vérifier les propositions A, B et C.**
Dans $\int_1^4 h(t)\,\mathrm{d}t$, la lettre $t$ est muette et les bornes sont $1$ et $4$. En la remplaçant par $x$, par $u$ ou par $s$ dans la fonction et dans la différentielle, on obtient des intégrales de même valeur. Les propositions A, B et C sont vraies.

**Étape 2 — Réfuter la proposition D.**
L'écriture $\int_4^1 h(t)\,\mathrm{d}t$ échange les bornes $1$ et $4$. Elle ne désigne pas la même écriture : sa valeur est l'opposé de celle de $\int_1^4 h(t)\,\mathrm{d}t$. La proposition D est fausse.

**Étape 3 — Conclure.**
Seules les propositions A, B et C conservent à la fois les bornes et la fonction intégrée.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $\int_1^4 h(x)\,\mathrm{d}x$ », la proposition B : « $\int_1^4 h(u)\,\mathrm{d}u$ » et la proposition C : « $\int_1^4 h(s)\,\mathrm{d}s$ ».`,
    r`**Étape 1 — Trouver une primitive de la fonction intégrée.**
La fonction $t\mapsto 4t^3+3t^2$ est continue sur $[0,1]$. Une primitive est $F(t)=t^4+t^3$, car $F'(t)=4t^3+3t^2$.

**Étape 2 — Calculer entre les bornes.**
On a $F(1)=1^4+1^3=2$ et $F(0)=0$. Ainsi
$$\int_0^1 (4t^3+3t^2)\,\mathrm{d}t=F(1)-F(0)=2-0=2.$$

**Étape 3 — Vérifier avec une autre lettre.**
La variable $t$ étant muette, on obtient le même résultat avec $x$ : $\int_0^1 (4x^3+3x^2)\,\mathrm{d}x=2$. Le résultat est bien indépendant de la lettre choisie.

> **Conclusion.** La valeur cherchée est $\boxed{2}$.`,
    r`**Étape 1 — Identifier ce qui peut changer sans modifier l'intégrale.**
Dans $\int_a^b f(x)\,\mathrm{d}x$, les bornes $a$ et $b$ fixent l'intervalle d'intégration et ne doivent pas être remplacées par la variable. Seule la variable muette $x$ peut être renommée, à condition de la remplacer aussi dans la différentielle.

**Étape 2 — Choisir la bonne écriture.**
En posant $x=u$, on obtient $\int_a^b f(u)\,\mathrm{d}u$. La proposition B est correcte : les bornes restent $a$ et $b$, et la fonction comme la différentielle utilisent la lettre $u$.

**Étape 3 — Écarter les autres propositions.**
La proposition A utilise $a$ comme variable, ce qui confond borne et variable. La proposition C échange les bornes et donne l'opposé de l'intégrale. La proposition D mélange la variable $u$ dans la fonction et $\mathrm{d}x$ dans la différentielle.

> **Conclusion.** La bonne réponse est la proposition B : « $\int_a^b f(u)\,\mathrm{d}u$ ».`,
    r`**Étape 1 — Rappeler la notion de variable muette.**
La lettre utilisée dans la fonction intégrée et dans la différentielle n'est qu'un intermédiaire de calcul. Elle peut être remplacée par n'importe quelle autre lettre sans modifier la valeur de l'intégrale.

**Étape 2 — Identifier la proposition correcte.**
La proposition D énonce exactement cette propriété : la valeur de l'intégrale ne dépend pas de la lettre choisie pour la variable muette. C'est la proposition correcte.

**Étape 3 — Écarter les autres propositions.**
La proposition A est fausse : on peut utiliser $t$, $u$ ou $s$ à la place de $x$. La proposition B est fausse : les bornes sont des nombres réels quelconques, pas nécessairement $a$ et $b$. La proposition C est fausse : changer la lettre muette ne change jamais la valeur.

> **Conclusion.** La bonne réponse est la proposition D : « La valeur de l'intégrale ne dépend pas de la lettre choisie pour la variable muette. ».`,
    r`**Étape 1 — Identifier les éléments de l'écriture.**
Dans $\int_a^b f(x)\,\mathrm{d}x$, $f$ est une fonction continue sur $[a,b]$, $a$ et $b$ sont des bornes réelles, et $x$ est la variable muette d'intégration.

**Étape 2 — Appliquer la définition de l'intégrale.**
Si $F$ est une primitive de $f$ sur $[a,b]$, alors $\int_a^b f(x)\,\mathrm{d}x=F(b)-F(a)$. Ce résultat est la différence de deux nombres réels, donc c'est un nombre réel. L'écriture désigne bien un nombre réel.

**Étape 3 — Conclure.**
La réponse est positive. L'intégrale définie ne désigne pas une fonction, mais une valeur numérique.

> **Conclusion.** La réponse est « oui ».`,
    r`**Étape 1 — Vérifier les propositions A, B et C.**
L'intégrale de $f$ de $0$ à $1$ se note avec les bornes $0$ en bas et $1$ en haut. La lettre de la variable est muette : on peut écrire $\int_0^1 f(x)\,\mathrm{d}x$, $\int_0^1 f(t)\,\mathrm{d}t$ ou $\int_0^1 f(s)\,\mathrm{d}s$. Les propositions A, B et C sont vraies.

**Étape 2 — Réfuter la proposition D.**
L'écriture $\int_1^0 f(t)\,\mathrm{d}t$ échange les bornes : la borne inférieure devient $1$ et la borne supérieure devient $0$. Elle ne désigne donc pas l'intégrale de $f$ de $0$ à $1$. La proposition D est fausse.

**Étape 3 — Conclure.**
Les trois écritures correctes sont celles qui conservent les bornes $0$ et $1$ et ne changent que la lettre muette.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $\int_0^1 f(x)\,\mathrm{d}x$ », la proposition B : « $\int_0^1 f(t)\,\mathrm{d}t$ » et la proposition C : « $\int_0^1 f(s)\,\mathrm{d}s$ ».`,
    r`**Étape 1 — Déterminer une primitive.**
La fonction $t\mapsto 6t^2+2t$ est continue sur $[0,1]$. Une primitive est $F(t)=2t^3+t^2$, car $F'(t)=6t^2+2t$.

**Étape 2 — Calculer $F(1)-F(0)$.**
On a $F(1)=2\times 1^3+1^2=3$ et $F(0)=0$. Ainsi
$$\int_0^1 (6t^2+2t)\,\mathrm{d}t=F(1)-F(0)=3-0=3.$$

**Étape 3 — Vérifier par séparation.**
On a $\int_0^1 6t^2\,\mathrm{d}t=\left[2t^3\right]_0^1=2$ et $\int_0^1 2t\,\mathrm{d}t=\left[t^2\right]_0^1=1$, d'où un total de $3$. Le résultat est cohérent.

> **Conclusion.** La valeur cherchée est $\boxed{3}$.`,
  ],
  "tle-integration-p2-s3": [
    r`**Étape 1 — Appliquer la définition avec des bornes égales.**
Si $F$ est une primitive de $f$, alors $\int_a^a f(x)\,\mathrm{d}x=F(a)-F(a)$. Les deux termes sont identiques, donc leur différence est nulle.

**Étape 2 — Identifier la bonne proposition.**
On obtient $\int_a^a f(x)\,\mathrm{d}x=0$, ce qui correspond à la proposition C. Ce résultat est vrai pour toute fonction $f$ continue et tout réel $a$.

**Étape 3 — Écarter les autres propositions.**
La proposition A donne $F(a)$, alors que la différence $F(a)-F(a)$ vaut $0$. La proposition B donne $1$, une valeur sans rapport avec le calcul. La proposition D donne $2F(a)$, qui n'est pas nul en général.

> **Conclusion.** La bonne réponse est la proposition C : « $0$ ».`,
    r`**Étape 1 — Repérer que les bornes sont inversées.**
Dans $\int_2^1 2x\,\mathrm{d}x$, la borne inférieure $2$ est supérieure à la borne supérieure $1$. On utilise donc la relation $\int_a^b f(x)\,\mathrm{d}x=-\int_b^a f(x)\,\mathrm{d}x$ avec $a=2$ et $b=1$.

**Étape 2 — Calculer l'intégrale retournée.**
On a $\int_1^2 2x\,\mathrm{d}x=\left[x^2\right]_1^2=4-1=3$. Par suite,
$$\int_2^1 2x\,\mathrm{d}x=-\int_1^2 2x\,\mathrm{d}x=-3.$$

**Étape 3 — Vérifier par la primitive.**
Directement, $\left[x^2\right]_2^1=1^2-2^2=1-4=-3$. Les deux méthodes donnent bien $-3$.

> **Conclusion.** La valeur cherchée est $\boxed{-3}$.`,
    r`**Étape 1 — Rappeler la relation d'inversion des bornes.**
Pour toute fonction $f$ continue et tous réels $a$ et $b$, on a $\int_a^b f(x)\,\mathrm{d}x=-\int_b^a f(x)\,\mathrm{d}x$. Cette relation reste vraie lorsque $a<b$ comme lorsque $a>b$.

**Étape 2 — Appliquer avec $a=2$ et $b=1$.**
En prenant $a=2$ et $b=1$, on obtient exactement $\int_2^1 f(x)\,\mathrm{d}x=-\int_1^2 f(x)\,\mathrm{d}x$. L'égalité annoncée est donc vraie.

**Étape 3 — Conclure.**
La réponse est positive. L'inversion des bornes multiplie simplement l'intégrale par $-1$.

> **Conclusion.** La réponse est « oui ».`,
    r`**Étape 1 — Vérifier la proposition A.**
Si $F$ est une primitive de $f$, alors $\int_a^a f(x)\,\mathrm{d}x=F(a)-F(a)=0$. La proposition A est vraie.

**Étape 2 — Vérifier les propositions B et C.**
Par la relation d'inversion des bornes, $\int_a^b f(x)\,\mathrm{d}x=-\int_b^a f(x)\,\mathrm{d}x$. La proposition B est vraie. En additionnant les deux membres, on obtient $\int_a^b f(x)\,\mathrm{d}x+\int_b^a f(x)\,\mathrm{d}x=0$ : la proposition C est vraie.

**Étape 3 — Réfuter la proposition D.**
La proposition D affirme que les deux intégrales sont égales, alors qu'elles sont opposées l'une à l'autre. Elle n'est vraie que si l'intégrale est nulle, et pas pour toute fonction $f$.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $\int_a^a f(x)\,\mathrm{d}x=0$ », la proposition B : « $\int_a^b f(x)\,\mathrm{d}x=-\int_b^a f(x)\,\mathrm{d}x$ » et la proposition C : « $\int_a^b f(x)\,\mathrm{d}x+\int_b^a f(x)\,\mathrm{d}x=0$ ».`,
    r`**Étape 1 — Utiliser la définition avec des bornes égales.**
Ici la borne inférieure et la borne supérieure sont toutes deux égales à $2$. Si $F$ est une primitive de $x^2+1$, alors $\int_2^2 (x^2+1)\,\mathrm{d}x=F(2)-F(2)$.

**Étape 2 — Calculer.**
La différence $F(2)-F(2)$ est nulle. Ainsi $\int_2^2 (x^2+1)\,\mathrm{d}x=0$.

**Étape 3 — Conclure.**
Le résultat est nul, indépendamment de la fonction intégrée. On n'obtient pas la valeur de la primitive en $2$, mais la différence de cette valeur avec elle-même.

> **Conclusion.** La valeur cherchée est $\boxed{0}$.`,
    r`**Étape 1 — Calculer avec la primitive.**
Une primitive de $2x$ est $x^2$. En appliquant la définition étendue aux bornes $2$ et $0$, on obtient
$$\int_2^0 2x\,\mathrm{d}x=\left[x^2\right]_2^0=0^2-2^2=0-4=-4.$$

**Étape 2 — Vérifier par inversion des bornes.**
On a $\int_0^2 2x\,\mathrm{d}x=\left[x^2\right]_0^2=4$, donc $\int_2^0 2x\,\mathrm{d}x=-4$. Les deux méthodes sont cohérentes.

**Étape 3 — Choisir la proposition.**
La proposition A est correcte. La proposition B donne l'opposé, la proposition C oublie que les bornes ne sont pas égales, et la proposition D laisse apparaître une constante $C$ qui s'élimine dans la différence.

> **Conclusion.** La bonne réponse est la proposition A : « $-4$ ».`,
    r`**Étape 1 — Déterminer une primitive.**
La fonction $x\mapsto x+1$ est continue sur $[0,1]$. Une primitive est $F(x)=\frac{x^2}{2}+x$.

**Étape 2 — Appliquer la définition avec les bornes $1$ et $0$.**
On a
$$\int_1^0 (x+1)\,\mathrm{d}x=\left[\frac{x^2}{2}+x\right]_1^0=F(0)-F(1).$$
Or $F(0)=0$ et $F(1)=\frac12+1=\frac32$, donc l'intégrale vaut $0-\frac32=-\frac32=-1{,}5$.

**Étape 3 — Vérifier par inversion.**
On a $\int_0^1 (x+1)\,\mathrm{d}x=\frac32$, donc l'intégrale de $1$ à $0$ est bien l'opposé, soit $-\frac32$.

> **Conclusion.** La valeur cherchée est $\boxed{-1{,}5}$.`,
    r`**Étape 1 — Calculer l'intégrale.**
Une primitive de $\mathrm{e}^x$ est $\mathrm{e}^x$. En utilisant l'extension du sens,
$$\int_0^{-1} \mathrm{e}^x\,\mathrm{d}x=\left[\mathrm{e}^x\right]_0^{-1}=\mathrm{e}^{-1}-\mathrm{e}^0=\mathrm{e}^{-1}-1.$$

**Étape 2 — Étudier le signe.**
Comme $\mathrm{e}^{-1}=\frac{1}{\mathrm{e}}$ et $\mathrm{e}>1$, on a $0<\mathrm{e}^{-1}<1$. Donc $\mathrm{e}^{-1}-1<0$.

**Étape 3 — Conclure.**
L'intégrale $\int_0^{-1} \mathrm{e}^x\,\mathrm{d}x$ est strictement négative, et non positive. La réponse est négative.

> **Conclusion.** La réponse est « non ».`,
    r`**Étape 1 — Vérifier les propositions A et B.**
Pour A, $\int_a^a f(x)\,\mathrm{d}x=F(a)-F(a)=0$, donc la proposition A est vraie. Pour B, la relation d'inversion des bornes donne $\int_b^a f(x)\,\mathrm{d}x=-\int_a^b f(x)\,\mathrm{d}x$, donc la proposition B est vraie.

**Étape 2 — Vérifier la proposition C.**
Une primitive de $x$ est $\frac{x^2}{2}$, donc $\int_2^1 x\,\mathrm{d}x=\left[\frac{x^2}{2}\right]_2^1=\frac12-2=-\frac32$. La proposition C est vraie.

**Étape 3 — Réfuter la proposition D.**
On vient de trouver $\int_2^1 x\,\mathrm{d}x=-\frac32$, et non $\frac32$. La proposition D est fausse : elle a oublié le signe négatif dû à l'inversion des bornes.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $\int_a^a f(x)\,\mathrm{d}x=0$ », la proposition B : « $\int_b^a f(x)\,\mathrm{d}x=-\int_a^b f(x)\,\mathrm{d}x$ » et la proposition C : « $\int_2^1 x\,\mathrm{d}x=-\frac32$ ».`,
    r`**Étape 1 — Trouver une primitive.**
La fonction $x\mapsto 3x^2+1$ est continue sur $[0,1]$. Une primitive est $F(x)=x^3+x$.

**Étape 2 — Calculer avec les bornes $1$ et $0$.**
On a
$$\int_1^0 (3x^2+1)\,\mathrm{d}x=\left[x^3+x\right]_1^0=F(0)-F(1).$$
Or $F(0)=0$ et $F(1)=1^3+1=2$, donc l'intégrale vaut $0-2=-2$.

**Étape 3 — Vérifier par inversion des bornes.**
On a $\int_0^1 (3x^2+1)\,\mathrm{d}x=2$, donc l'intégrale sur $[1,0]$ est l'opposé de $2$, soit $-2$. Le calcul est cohérent.

> **Conclusion.** La valeur cherchée est $\boxed{-2}$.`,
    r`**Étape 1 — Utiliser une primitive de $2x$.**
La fonction $x\mapsto 2x$ est continue sur $[1,3]$. Une primitive est $F(x)=x^2$.

**Étape 2 — Calculer avec les bornes $3$ et $1$.**
En appliquant la définition étendue,
$$\int_3^1 2x\,\mathrm{d}x=\left[x^2\right]_3^1=1^2-3^2=1-9=-8.$$

**Étape 3 — Vérifier par inversion.**
On a $\int_1^3 2x\,\mathrm{d}x=3^2-1^2=8$, donc $\int_3^1 2x\,\mathrm{d}x=-8$. Le résultat est cohérent avec la relation d'inversion des bornes.

> **Conclusion.** La valeur cherchée est $\boxed{-8}$.`,
    r`**Étape 1 — Déterminer une primitive.**
La fonction $x\mapsto x^2+1$ est continue sur $[0,1]$. Une primitive est $F(x)=\frac{x^3}{3}+x$.

**Étape 2 — Calculer entre les bornes $1$ et $0$.**
On a $F(1)=\frac13+1=\frac43$ et $F(0)=0$. Donc
$$\int_1^0 (x^2+1)\,\mathrm{d}x=F(0)-F(1)=0-\frac43=-\frac43.$$

**Étape 3 — Choisir la proposition.**
La proposition A est correcte. La proposition B donne l'opposé, la proposition C oublie la contribution de $1$, et la proposition D est fausse car l'extension du sens permet justement de calculer l'intégrale lorsque la borne inférieure dépasse la borne supérieure.

> **Conclusion.** La bonne réponse est la proposition A : « $-\frac43$ ».`,
    r`**Étape 1 — Rappeler la relation entre les deux bornes.**
Pour toute fonction continue $f$, on a $\int_0^{-1} f(x)\,\mathrm{d}x=-\int_{-1}^0 f(x)\,\mathrm{d}x$, et non $\int_0^1 f(x)\,\mathrm{d}x$. Les intervalles ne sont pas les mêmes.

**Étape 2 — Comparer les deux expressions.**
L'intégrale $\int_0^{-1} f(x)\,\mathrm{d}x$ est l'opposé de l'intégrale de $f$ sur $[-1,0]$. L'intégrale $\int_0^1 f(x)\,\mathrm{d}x$ porte sur l'intervalle $[0,1]$. Sauf cas particulier, ces deux nombres ne sont pas égaux.

**Étape 3 — Conclure.**
L'égalité annoncée est fausse en général. La réponse est négative.

> **Conclusion.** La réponse est « non ».`,
    r`**Étape 1 — Vérifier la proposition A.**
La relation d'inversion des bornes donne $\int_b^a f(x)\,\mathrm{d}x=-\int_a^b f(x)\,\mathrm{d}x$. En ajoutant $\int_a^b f(x)\,\mathrm{d}x$ aux deux membres, on obtient $\int_a^b f(x)\,\mathrm{d}x+\int_b^a f(x)\,\mathrm{d}x=0$. La proposition A est vraie.

**Étape 2 — Vérifier les propositions B et C.**
Pour B, $\int_2^1 x^2\,\mathrm{d}x=\left[\frac{x^3}{3}\right]_2^1=\frac13-\frac83=-\frac73$. La proposition B est vraie. Pour C, $\int_1^0 (2x+1)\,\mathrm{d}x=\left[x^2+x\right]_1^0=0-2=-2$. La proposition C est vraie.

**Étape 3 — Réfuter la proposition D.**
On sait que $\int_a^a f(x)\,\mathrm{d}x=0$, et non $F(a)$. La proposition D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $\int_a^b f(x)\,\mathrm{d}x+\int_b^a f(x)\,\mathrm{d}x=0$ », la proposition B : « $\int_2^1 x^2\,\mathrm{d}x=-\frac73$ » et la proposition C : « $\int_1^0 (2x+1)\,\mathrm{d}x=-2$ ».`,
    r`**Étape 1 — Trouver une primitive.**
La fonction $x\mapsto 2x$ est continue sur $[-1,0]$. Une primitive est $F(x)=x^2$.

**Étape 2 — Calculer entre les bornes.**
On a
$$\int_{-1}^0 2x\,\mathrm{d}x=\left[x^2\right]_{-1}^0=0^2-(-1)^2=0-1=-1.$$

**Étape 3 — Vérifier le signe.**
Sur $[-1,0]$, la fonction $2x$ est négative, donc son intégrale est négative. Le résultat $-1$ est cohérent avec cette observation.

> **Conclusion.** La valeur cherchée est $\boxed{-1}$.`,
    r`**Étape 1 — Appliquer la définition étendue.**
Même lorsque $a>b$, l'intégrale se calcule avec la primitive $F$ par la formule $\int_a^b f(x)\,\mathrm{d}x=F(b)-F(a)$. L'ordre des bornes dans l'écriture fixe simplement l'ordre de la soustraction.

**Étape 2 — Vérifier avec l'inversion des bornes.**
On a $\int_a^b f(x)\,\mathrm{d}x=-\int_b^a f(x)\,\mathrm{d}x$. Comme $b<a$, l'intégrale $\int_b^a f(x)\,\mathrm{d}x$ vaut $F(a)-F(b)$. Son opposé est donc $-(F(a)-F(b))=F(b)-F(a)$. La proposition D est correcte.

**Étape 3 — Écarter les autres propositions.**
La proposition A donne l'opposé du bon résultat. La proposition B donne $0$, ce qui n'est vrai que si $F(a)=F(b)$. La proposition C est fausse : aucune constante supplémentaire n'apparaît, car la constante d'une primitive s'élimine dans la différence.

> **Conclusion.** La bonne réponse est la proposition D : « $F(b)-F(a)$ ».`,
    r`**Étape 1 — Calculer avec une primitive.**
La fonction $x\mapsto x$ admet pour primitive $\frac{x^2}{2}$. En appliquant la définition avec les bornes $2$ et $0$, on obtient
$$\int_2^0 x\,\mathrm{d}x=\left[\frac{x^2}{2}\right]_2^0=0-\frac{2^2}{2}=-2.$$

**Étape 2 — Identifier la proposition.**
La valeur trouvée est $-2$, ce qui correspond à la proposition B.

**Étape 3 — Écarter les autres propositions.**
La proposition A donne l'opposé, car elle oublie que la borne inférieure $2$ est plus grande que la borne supérieure $0$. La proposition C donne $0$, ce qui ne serait vrai que pour des bornes égales. La proposition D est fausse : l'extension du sens permet précisément de calculer l'intégrale dans ce cas.

> **Conclusion.** La bonne réponse est la proposition B : « $-2$ ».`,
    r`**Étape 1 — Utiliser la propriété d'inversion.**
Pour tous réels $a$ et $b$, on a $\int_a^b f(x)\,\mathrm{d}x=-\int_b^a f(x)\,\mathrm{d}x$. Cette propriété fait partie de l'extension du sens de l'intégrale.

**Étape 2 — Appliquer avec $a$ et $b$.**
Si $a>b$, la borne inférieure $a$ est plus grande que la borne supérieure $b$. L'égalité $\int_a^b f(x)\,\mathrm{d}x=-\int_b^a f(x)\,\mathrm{d}x$ reste vraie : elle exprime simplement que l'échange des bornes change le signe de l'intégrale.

**Étape 3 — Conclure.**
La réponse est positive.

> **Conclusion.** La réponse est « oui ».`,
    r`**Étape 1 — Vérifier la proposition A.**
Si $F$ est une primitive de $f$, alors $\int_a^a f(x)\,\mathrm{d}x=F(a)-F(a)=0$. La proposition A est vraie pour tous réels $a$ et $b$.

**Étape 2 — Vérifier les propositions B et C.**
La proposition B est la relation d'inversion des bornes : $\int_a^b f(x)\,\mathrm{d}x=-\int_b^a f(x)\,\mathrm{d}x$. Elle est vraie. En ajoutant $\int_b^a f(x)\,\mathrm{d}x$ aux deux membres, on obtient $\int_a^b f(x)\,\mathrm{d}x+\int_b^a f(x)\,\mathrm{d}x=0$. La proposition C est vraie.

**Étape 3 — Réfuter la proposition D.**
La proposition D affirme que les deux intégrales sont égales. Or elles sont opposées : cela n'est possible que lorsqu'elles sont nulles, et non pour toute fonction $f$. La proposition D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $\int_a^a f(x)\,\mathrm{d}x=0$ », la proposition B : « $\int_a^b f(x)\,\mathrm{d}x=-\int_b^a f(x)\,\mathrm{d}x$ » et la proposition C : « $\int_a^b f(x)\,\mathrm{d}x+\int_b^a f(x)\,\mathrm{d}x=0$ ».`,
    r`**Étape 1 — Déterminer une primitive.**
La fonction $x\mapsto 3x^2+1$ est continue sur $[-1,1]$. Une primitive est $F(x)=x^3+x$.

**Étape 2 — Calculer avec les bornes $1$ et $-1$.**
On a
$$\int_1^{-1} (3x^2+1)\,\mathrm{d}x=\left[x^3+x\right]_1^{-1}=F(-1)-F(1).$$
Or $F(-1)=(-1)^3+(-1)=-2$ et $F(1)=1^3+1=2$, donc l'intégrale vaut $-2-2=-4$.

**Étape 3 — Vérifier par inversion des bornes.**
On a $\int_{-1}^1 (3x^2+1)\,\mathrm{d}x=\left[x^3+x\right]_{-1}^1=2-(-2)=4$, donc l'intégrale de $1$ à $-1$ vaut bien $-4$.

> **Conclusion.** La valeur cherchée est $\boxed{-4}$.`,
  ],
  "tle-integration-p3-s0": [
    r`**Étape 1 — Utiliser la linéarité.**
$\int_0^1 (2x+3)\,\mathrm{d}x=2\int_0^1 x\,\mathrm{d}x+3\int_0^1 1\,\mathrm{d}x$.

**Étape 2 — Calculer chaque intégrale.**
$\int_0^1 x\,\mathrm{d}x=\left[\frac{x^2}{2}\right]_0^1=\frac12$ et $\int_0^1 1\,\mathrm{d}x=1$. Donc $2\times\frac12+3\times1=1+3=4$.

**Étape 3 — Identifier la proposition correcte.**
C'est la proposition A : « $4$ ». La proposition B est fausse : elle oublie de multiplier $\frac12$ par $2$. La proposition C est fausse : elle oublie le terme constant $3$. La proposition D est fausse : elle retranche $3$ au lieu de l'ajouter. Seule A convient.

> **Conclusion.** La bonne réponse est la proposition A : « $4$ ».`,
    r`**Étape 1 — Reconnaître une fonction constante.**
La fonction $x\mapsto5$ est constante, donc $\int_1^2 5\,\mathrm{d}x=5\int_1^2 1\,\mathrm{d}x$.

**Étape 2 — Calculer.**
$\int_1^2 1\,\mathrm{d}x=[x]_1^2=2-1=1$, donc $\int_1^2 5\,\mathrm{d}x=5\times1=5$.

**Étape 3 — Vérifier.**
L'intégrale d'une constante $k$ sur $[a,b]$ vaut $k(b-a)$ : ici $5\times(2-1)=5$. On peut aussi écrire $\int_1^2 5\,\mathrm{d}x=[5x]_1^2=10-5=5$. La valeur est $5$.

> **Conclusion.** La valeur est $\boxed{5}$.`,
    r`**Étape 1 — Utiliser la linéarité.**
$\int_0^2 3x^2\,\mathrm{d}x=3\int_0^2 x^2\,\mathrm{d}x$.

**Étape 2 — Calculer.**
$\int_0^2 x^2\,\mathrm{d}x=\left[\frac{x^3}{3}\right]_0^2=\frac83$, donc $3\times\frac83=8$.

**Étape 3 — Identifier la proposition correcte.**
C'est la proposition B : « $8$ ». La proposition A est fausse : elle divise $8$ par $2$. La proposition C est fausse : elle oublie de diviser par $3$ dans la primitive et calcule $3\times4=12$. La proposition D est fausse : elle multiplie par $3$ deux fois. Seule B convient.

> **Conclusion.** La bonne réponse est la proposition B : « $8$ ».`,
    r`**Étape 1 — Vérifier A et B.**
La linéarité donne $\int_0^1 (f+g)=\int_0^1 f+\int_0^1 g$ : A est vraie. Pour tout réel $\lambda$, $\int_0^1 \lambda f=\lambda\int_0^1 f$, donc avec $\lambda=3$ : B est vraie.

**Étape 2 — Vérifier C.**
En combinant les deux règles, $\int_0^1 (2f-5g)=2\int_0^1 f-5\int_0^1 g$ : C est vraie.

**Étape 3 — Éliminer D.**
La proposition D est fausse : la linéarité ne s'applique pas au produit $fg$. Par exemple, pour $f(x)=g(x)=x$ sur $[0,1]$, $\int_0^1 x^2\,\mathrm{d}x=\frac13$ alors que $\int_0^1 x\,\mathrm{d}x\times\int_0^1 x\,\mathrm{d}x=\frac12\times\frac12=\frac14$.

> **Conclusion.** Les bonnes réponses sont les propositions A : « $\int_0^1 (f+g)(x)\,\mathrm{d}x=\int_0^1 f(x)\,\mathrm{d}x+\int_0^1 g(x)\,\mathrm{d}x$ », B : « $\int_0^1 3f(x)\,\mathrm{d}x=3\int_0^1 f(x)\,\mathrm{d}x$ » et C : « $\int_0^1 (2f-5g)(x)\,\mathrm{d}x=2\int_0^1 f(x)\,\mathrm{d}x-5\int_0^1 g(x)\,\mathrm{d}x$ ».`,
    r`**Étape 1 — Séparer les deux termes.**
$\int_0^1 (4x-1)\,\mathrm{d}x=4\int_0^1 x\,\mathrm{d}x-\int_0^1 1\,\mathrm{d}x$.

**Étape 2 — Calculer.**
On a $\int_0^1 4x\,\mathrm{d}x=4\times\frac12=2$ et $\int_0^1 1\,\mathrm{d}x=1$, donc $2-1=1$.

**Étape 3 — Vérifier par une primitive.**
Une primitive de $4x-1$ est $2x^2-x$, et $\left[2x^2-x\right]_0^1=2-1=1$. La valeur est $1$.

> **Conclusion.** La valeur est $\boxed{1}$.`,
    r`**Étape 1 — Utiliser la linéarité.**
$\int_0^2 (3x^2-2x+1)\,\mathrm{d}x=3\int_0^2 x^2\,\mathrm{d}x-2\int_0^2 x\,\mathrm{d}x+\int_0^2 1\,\mathrm{d}x$.

**Étape 2 — Calculer chaque terme.**
$3\times\frac83-2\times2+2=8-4+2=6$.

**Étape 3 — Identifier la proposition correcte.**
C'est la proposition C : « $6$ ». La proposition A est fausse : elle oublie le terme constant $+2$. La proposition B est fausse : elle compte $+1$ au lieu de $+2$ pour le terme constant. La proposition D est fausse : elle ajoute $2$ au lieu de retrancher $4$ pour le terme $-2x$. Seule C convient.

> **Conclusion.** La bonne réponse est la proposition C : « $6$ ».`,
    r`**Étape 1 — Vérifier A et B.**
$\int_0^1 (f+g)=\int_0^1 f+\int_0^1 g=2+(-3)=-1$ : A est vraie. $\int_0^1 2f=2\int_0^1 f=2\times2=4$ : B est vraie.

**Étape 2 — Vérifier C.**
$\int_0^1 (f-3g)=\int_0^1 f-3\int_0^1 g=2-3\times(-3)=2+9=11$ : C est vraie.

**Étape 3 — Éliminer D.**
La proposition D est fausse : la linéarité ne permet pas de calculer $\int_0^1 fg$ à partir de $\int_0^1 f$ et $\int_0^1 g$. Le produit des intégrales $2\times(-3)=-6$ n'a aucune raison d'être égal à $\int_0^1 fg$.

> **Conclusion.** Les bonnes réponses sont les propositions A : « $\int_0^1 (f+g)=-1$ », B : « $\int_0^1 2f=4$ » et C : « $\int_0^1 (f-3g)=11$ ».`,
    r`**Étape 1 — Appliquer la linéarité.**
Pour tout réel $\lambda$, $\int_0^1 \lambda f(x)\,\mathrm{d}x=\lambda\int_0^1 f(x)\,\mathrm{d}x$.

**Étape 2 — Calculer avec $\lambda=3$.**
$\int_0^1 3f(x)\,\mathrm{d}x=3\int_0^1 f(x)\,\mathrm{d}x=3\times2=6$.

**Étape 3 — Conclure.**
L'égalité $\int_0^1 3f(x)\,\mathrm{d}x=6$ est donc vraie. On peut vérifier que le facteur $3$ sort de l'intégrale sans être élevé au carré. La réponse est « oui ».

> **Conclusion.** La réponse est « oui ».`,
    r`**Étape 1 — Séparer les termes.**
$\int_{-1}^1 (x^3+2x)\,\mathrm{d}x=\int_{-1}^1 x^3\,\mathrm{d}x+2\int_{-1}^1 x\,\mathrm{d}x$.

**Étape 2 — Utiliser la parité.**
Les fonctions $x\mapsto x^3$ et $x\mapsto x$ sont impaires et l'intervalle $[-1,1]$ est symétrique : leurs intégrales sont nulles. Donc le résultat est $0+2\times0=0$.

**Étape 3 — Vérifier par une primitive.**
Une primitive de $x^3+2x$ est $\frac{x^4}{4}+x^2$, et $\left[\frac{x^4}{4}+x^2\right]_{-1}^1=\left(\frac14+1\right)-\left(\frac14+1\right)=0$. La valeur est $0$.

> **Conclusion.** La valeur est $\boxed{0}$.`,
    r`**Étape 1 — Développer le carré.**
$(x+1)^2=x^2+2x+1$.

**Étape 2 — Intégrer terme à terme.**
$\int_0^1 (x^2+2x+1)\,\mathrm{d}x=\left[\frac{x^3}{3}+x^2+x\right]_0^1=\frac13+1+1=\frac73$.

**Étape 3 — Vérifier.**
On peut aussi écrire $\int_0^1 (x+1)^2\,\mathrm{d}x=\left[\frac{(x+1)^3}{3}\right]_0^1=\frac83-\frac13=\frac73$. On vérifie que $\frac13+1+1=\frac13+\frac63=\frac73$. La valeur est $\frac73$.

> **Conclusion.** La valeur est $\boxed{\frac{7}{3}}$.`,
    r`**Étape 1 — Utiliser la linéarité.**
$\int_0^2 (3f-2g)=3\int_0^2 f-2\int_0^2 g$.

**Étape 2 — Remplacer par les valeurs données.**
$3\times5-2\times(-1)=15+2=17$.

**Étape 3 — Identifier la proposition correcte.**
C'est la proposition D : « $17$ ». La proposition A est fausse : elle calcule $3\times5-2\times1=13$ en oubliant le signe de $\int_0^2 g$. La proposition B est fausse : elle oublie le terme $-2\int_0^2 g$. La proposition C est fausse : elle calcule $3\times5+1=16$. Seule D convient.

> **Conclusion.** La bonne réponse est la proposition D : « $17$ ».`,
    r`**Étape 1 — Vérifier A et B.**
$\int_0^1 (f+g)=3+2=5$ : A est vraie. $\int_0^1 (2f-g)=2\times3-2=4$ : B est vraie.

**Étape 2 — Vérifier C.**
$\int_0^1 (f-3g)=3-3\times2=3-6=-3$ : C est vraie.

**Étape 3 — Éliminer D.**
La proposition D est fausse : $\int_0^1 fg$ n'est pas égal à $\int_0^1 f\times\int_0^1 g$ en général. Le produit $3\times2=6$ ne donne pas l'intégrale du produit $fg$.

> **Conclusion.** Les bonnes réponses sont les propositions A : « $\int_0^1 (f+g)=5$ », B : « $\int_0^1 (2f-g)=4$ » et C : « $\int_0^1 (f-3g)=-3$ ».`,
    r`**Étape 1 — Développer le carré.**
$(2x+1)^2=4x^2+4x+1$.

**Étape 2 — Intégrer terme à terme.**
$\int_0^1 (4x^2+4x+1)\,\mathrm{d}x=\left[\frac{4x^3}{3}+2x^2+x\right]_0^1=\frac43+2+1=\frac{13}{3}$.

**Étape 3 — Vérifier.**
On peut aussi écrire $\int_0^1 (2x+1)^2\,\mathrm{d}x=\left[\frac{(2x+1)^3}{6}\right]_0^1=\frac{27}{6}-\frac16=\frac{26}{6}=\frac{13}{3}$. La valeur est $\frac{13}{3}$.

> **Conclusion.** La valeur est $\boxed{\frac{13}{3}}$.`,
    r`**Étape 1 — Appliquer la linéarité.**
$\int_0^1 (f-2g)=\int_0^1 f-2\int_0^1 g$.

**Étape 2 — Calculer.**
$4-2\times1=4-2=2$.

**Étape 3 — Conclure.**
L'égalité $\int_0^1 (f-2g)=2$ est donc vraie. On vérifie que le facteur $2$ multiplie bien $\int_0^1 g$ et non $f$. On peut aussi écrire $\int_0^1 (f-2g)=\int_0^1 f-2\int_0^1 g=4-2=2$, ce qui confirme le calcul. La réponse est « oui ».

> **Conclusion.** La réponse est « oui ».`,
    r`**Étape 1 — Utiliser la linéarité.**
$\int_0^1 (3-2f(x))\,\mathrm{d}x=\int_0^1 3\,\mathrm{d}x-2\int_0^1 f(x)\,\mathrm{d}x$.

**Étape 2 — Calculer.**
$\int_0^1 3\,\mathrm{d}x=3\times(1-0)=3$, donc $3-2\times2=3-4=-1$.

**Étape 3 — Identifier la proposition correcte.**
C'est la proposition A : « $-1$ ». La proposition B est fausse : elle calcule $3-2=1$ sans multiplier $2$ par $\int_0^1 f=2$. La proposition C est fausse : elle ajoute $2\times2$ au lieu de le retrancher. La proposition D est fausse : elle oublie le terme constant $3$. Seule A convient.

> **Conclusion.** La bonne réponse est la proposition A : « $-1$ ».`,
    r`**Étape 1 — Développer le carré.**
$(x-1)^2=x^2-2x+1$.

**Étape 2 — Intégrer terme à terme.**
$\int_{-1}^2 (x^2-2x+1)\,\mathrm{d}x=\left[\frac{x^3}{3}-x^2+x\right]_{-1}^2$.
En $2$ : $\frac83-4+2=\frac23$. En $-1$ : $-\frac13-1-1=-\frac73$. La différence vaut $\frac23-\left(-\frac73\right)=\frac93=3$.

**Étape 3 — Vérifier.**
On peut aussi écrire $\int_{-1}^2 (x-1)^2\,\mathrm{d}x=\left[\frac{(x-1)^3}{3}\right]_{-1}^2=\frac13-\left(-\frac83\right)=3$. La valeur est $3$.

> **Conclusion.** La valeur est $\boxed{3}$.`,
    r`**Étape 1 — Rappeler la règle de linéarité.**
La linéarité concerne les combinaisons $\lambda f+\mu g$, pas le produit $fg$.

**Étape 2 — Chercher un contre-exemple.**
Prenons $f(x)=g(x)=x$ sur $[0,1]$ : $\int_0^1 f=\int_0^1 g=\frac12$, donc $\int_0^1 f\times\int_0^1 g=\frac14$, alors que $\int_0^1 f(x)g(x)\,\mathrm{d}x=\int_0^1 x^2\,\mathrm{d}x=\frac13$.

**Étape 3 — Conclure.**
Les valeurs $2$ et $3$ ne permettent pas de calculer $\int_0^1 fg$ : l'égalité $\int_0^1 fg=6$ n'est pas justifiée. La réponse est « non ».

> **Conclusion.** La réponse est « non ».`,
    r`**Étape 1 — Énoncer la propriété.**
Pour $f$ et $g$ continues sur $[a,b]$ et pour tous réels $\lambda$ et $\mu$, $\int_a^b (\lambda f+\mu g)(x)\,\mathrm{d}x=\lambda\int_a^b f(x)\,\mathrm{d}x+\mu\int_a^b g(x)\,\mathrm{d}x$.

**Étape 2 — Vérifier le cas particulier.**
Avec $\lambda=\mu=1$, on retrouve $\int_a^b (f+g)=\int_a^b f+\int_a^b g$ ; avec $\mu=0$, on retrouve $\int_a^b \lambda f=\lambda\int_a^b f$.

**Étape 3 — Conclure.**
L'égalité proposée est exactement la propriété de linéarité de l'intégrale. La réponse est « oui ».

> **Conclusion.** La réponse est « oui ».`,
    r`**Étape 1 — Vérifier A et B.**
$\int_0^1 (2f+1)=2\int_0^1 f+\int_0^1 1=2\times1+1=3$ : A est vraie. $\int_0^1 (f-3)=\int_0^1 f-3\int_0^1 1=1-3=-2$ : B est vraie.

**Étape 2 — Vérifier C.**
$\int_0^1 5f=5\int_0^1 f=5\times1=5$ : C est vraie.

**Étape 3 — Éliminer D.**
La proposition D est fausse : la linéarité ne s'applique pas à $f^2$. Par exemple, si $f(x)=2x$, alors $\int_0^1 f=1$ mais $\int_0^1 f^2=\int_0^1 4x^2\,\mathrm{d}x=\frac43\ne1$.

> **Conclusion.** Les bonnes réponses sont les propositions A : « $\int_0^1 (2f+1)=3$ », B : « $\int_0^1 (f-3)=-2$ » et C : « $\int_0^1 5f=5$ ».`,
    r`**Étape 1 — Développer le carré.**
$(x+1)^2=x^2+2x+1$.

**Étape 2 — Intégrer terme à terme.**
$\int_0^2 (x^2+2x+1)\,\mathrm{d}x=\left[\frac{x^3}{3}+x^2+x\right]_0^2=\frac83+4+2=\frac83+6=\frac{26}{3}$.

**Étape 3 — Vérifier.**
On peut aussi écrire $\int_0^2 (x+1)^2\,\mathrm{d}x=\left[\frac{(x+1)^3}{3}\right]_0^2=\frac{27}{3}-\frac13=\frac{26}{3}$. La valeur est $\frac{26}{3}$.

> **Conclusion.** La valeur est $\boxed{\frac{26}{3}}$.`,
  ],
  "tle-integration-p3-s1": [
    r`**Étape 1 — Énoncer la propriété de positivité.**
Si $a\le b$ et si $f\ge0$ sur $[a,b]$, alors $\int_a^b f(x)\,\mathrm{d}x\ge0$.

**Étape 2 — Appliquer avec $a=0$ et $b=2$.**
On a bien $0\le2$ et $f\ge0$ sur $[0,2]$, donc $\int_0^2 f(x)\,\mathrm{d}x\ge0$.

**Étape 3 — Identifier la proposition correcte.**
C'est la proposition A : « $\ge0$ ». La proposition B est fausse : elle donne le signe contraire. La proposition C est fausse : l'intégrale n'est pas forcément nulle, par exemple pour $f(x)=1$, $\int_0^2 1\,\mathrm{d}x=2$. La proposition D est fausse : une intégrale d'une fonction positive sur un intervalle orienté dans le sens croissant ne peut pas être strictement négative. Seule A convient.

> **Conclusion.** La bonne réponse est la proposition A : « $\ge0$ ».`,
    r`**Étape 1 — Chercher une primitive.**
Une primitive de $x\mapsto x^2$ est $F(x)=\frac{x^3}{3}$.

**Étape 2 — Calculer l'intégrale.**
$\int_0^1 x^2\,\mathrm{d}x=\left[\frac{x^3}{3}\right]_0^1=\frac13-0=\frac13$.

**Étape 3 — Vérifier le signe.**
Sur $[0,1]$, $x^2\ge0$ et $0\le1$ : la positivité de l'intégrale est cohérente avec $\frac13>0$. La valeur est $\frac13$.

> **Conclusion.** La valeur est $\boxed{\frac{1}{3}}$.`,
    r`**Étape 1 — Rappeler la propriété.**
La positivité de l'intégrale exige deux conditions : l'ordre des bornes $a\le b$ et la positivité de $f$ sur $[a,b]$.

**Étape 2 — Tester les propositions.**
Avec $a\le b$ et $f\ge0$ sur $[a,b]$, on a $\int_a^b f\ge0$ : c'est la proposition B.

**Étape 3 — Éliminer les autres propositions.**
La proposition A est fausse : avec $a\ge b$ et $f\le0$, les deux effets s'inversent et l'intégrale est positive. La proposition C est fausse : $f\le0$ donne $\int_a^b f\le0$. La proposition D est fausse : si $a>b$, l'intégrale change de signe, donc $\int_a^b f\le0$. Seule B convient.

> **Conclusion.** La bonne réponse est la proposition B : « $a\le b$ et $f\ge0$ sur $[a,b]$ ».`,
    r`**Étape 1 — Vérifier A et B.**
Sur $[0,1]$, $x^2\ge0$ et $x+1\ge0$, avec $0\le1$ : donc $\int_0^1 x^2\,\mathrm{d}x\ge0$ et $\int_0^1 (x+1)\,\mathrm{d}x\ge0$ : A et B sont vraies.

**Étape 2 — Vérifier C.**
Sur $[0,2]$, $\mathrm{e}^x>0$ et $0\le2$, donc $\int_0^2 \mathrm{e}^x\,\mathrm{d}x\ge0$ : C est vraie.

**Étape 3 — Éliminer D.**
La proposition D est fausse : sur $[0,1]$, $-x\le0$ et $0\le1$, donc $\int_0^1 (-x)\,\mathrm{d}x=-\frac12<0$.

> **Conclusion.** Les bonnes réponses sont les propositions A : « $\int_0^1 x^2\,\mathrm{d}x$ », B : « $\int_0^1 (x+1)\,\mathrm{d}x$ » et C : « $\int_0^2 \mathrm{e}^x\,\mathrm{d}x$ ».`,
    r`**Étape 1 — Utiliser la linéarité.**
$\int_0^1 (2x+1)\,\mathrm{d}x=2\int_0^1 x\,\mathrm{d}x+\int_0^1 1\,\mathrm{d}x$.

**Étape 2 — Calculer.**
$2\times\frac12+1=1+1=2$.

**Étape 3 — Vérifier.**
Sur $[0,1]$, $2x+1\ge1>0$ et $0\le1$ : l'intégrale doit être positive, ce qui est cohérent avec $2$. Une primitive est $x^2+x$, et $\left[x^2+x\right]_0^1=2$. On peut aussi écrire $\int_0^1 2x\,\mathrm{d}x=1$ et $\int_0^1 1\,\mathrm{d}x=1$. La valeur est $2$.

> **Conclusion.** La valeur est $\boxed{2}$.`,
    r`**Étape 1 — Comparer les bornes.**
Ici $a=2$ et $b=0$, donc $a>b$ : les bornes sont dans l'ordre décroissant.

**Étape 2 — Changer le sens de l'intégrale.**
$\int_2^0 f(x)\,\mathrm{d}x=-\int_0^2 f(x)\,\mathrm{d}x$. Comme $f\ge0$ sur $[0,2]$ et $0\le2$, on a $\int_0^2 f\ge0$, donc $\int_2^0 f\le0$.

**Étape 3 — Identifier la proposition correcte.**
C'est la proposition C : « $\le0$ ». La proposition A est fausse : elle oublie que les bornes sont inversées. La proposition B est fausse : l'intégrale n'est pas nulle en général. La proposition D est fausse : on peut conclure grâce à la propriété de positivité. Seule C convient.

> **Conclusion.** La bonne réponse est la proposition C : « $\le0$ ».`,
    r`**Étape 1 — Vérifier A et B.**
$\int_0^1 (f+1)=\int_0^1 f+\int_0^1 1=3+1=4$ : A est vraie. $\int_0^1 2f=2\int_0^1 f=6$ : B est vraie.

**Étape 2 — Vérifier C.**
En inversant les bornes, $\int_1^0 f=-\int_0^1 f=-3$ : C est vraie.

**Étape 3 — Éliminer D.**
La proposition D est fausse : $\int_0^1 (-f)=-\int_0^1 f=-3$, et non $3$. Le signe moins sort de l'intégrale.

> **Conclusion.** Les bonnes réponses sont les propositions A : « $\int_0^1 (f+1)=4$ », B : « $\int_0^1 2f=6$ » et C : « $\int_1^0 f=-3$ ».`,
    r`**Étape 1 — Énoncer la propriété de positivité.**
Si $a\le b$ et $f\ge0$ sur $[a,b]$, alors $\int_a^b f(x)\,\mathrm{d}x\ge0$.

**Étape 2 — Appliquer.**
Ici $a=0$, $b=1$, donc $a\le b$, et $f\ge0$ sur $[0,1]$ : la propriété s'applique directement.

**Étape 3 — Conclure.**
On a donc bien $\int_0^1 f(x)\,\mathrm{d}x\ge0$. La preuve consiste à dire que la primitive $F$ de $f$ vérifie $F'=f\ge0$, donc $F$ est croissante et $F(1)\ge F(0)$. La réponse est « oui ».

> **Conclusion.** La réponse est « oui ».`,
    r`**Étape 1 — Reconnaître une forme $u^2$.**
$(x-1)^2\ge0$ sur $[0,2]$, donc l'intégrale sera positive.

**Étape 2 — Calculer avec une primitive.**
$\int_0^2 (x-1)^2\,\mathrm{d}x=\left[\frac{(x-1)^3}{3}\right]_0^2=\frac{1}{3}-\left(-\frac13\right)=\frac23$.

**Étape 3 — Vérifier par développement.**
$(x-1)^2=x^2-2x+1$, et $\left[\frac{x^3}{3}-x^2+x\right]_0^2=\frac83-4+2=\frac23$. La valeur est $\frac23$.

> **Conclusion.** La valeur est $\boxed{\frac{2}{3}}$.`,
    r`**Étape 1 — Utiliser la linéarité.**
$\int_0^1 (x^3+x)\,\mathrm{d}x=\int_0^1 x^3\,\mathrm{d}x+\int_0^1 x\,\mathrm{d}x$.

**Étape 2 — Calculer.**
$\int_0^1 x^3\,\mathrm{d}x=\left[\frac{x^4}{4}\right]_0^1=\frac14$ et $\int_0^1 x\,\mathrm{d}x=\frac12$, donc $\frac14+\frac12=\frac34$.

**Étape 3 — Vérifier.**
Sur $[0,1]$, $x^3+x\ge0$ : le résultat $\frac34>0$ est cohérent. Une primitive est $\frac{x^4}{4}+\frac{x^2}{2}$, qui vaut $\frac34$ en $1$. La valeur est $0.75$.

> **Conclusion.** La valeur est $\boxed{0.75}$.`,
    r`**Étape 1 — Utiliser la positivité.**
$f$ est continue et positive sur $[0,3]$ avec $0\le3$, donc $\int_0^3 f(x)\,\mathrm{d}x\ge0$. Comme cette intégrale vaut $0$, la fonction ne peut pas être strictement positive sur un intervalle.

**Étape 2 — Conclure pour $f$.**
Si $f$ était strictement positive en un point $x_0$ de $[0,3]$, par continuité elle resterait positive sur un petit intervalle autour de $x_0$, et l'intégrale serait strictement positive. C'est impossible, donc $f$ est nulle sur $[0,3]$.

**Étape 3 — Identifier la proposition correcte.**
C'est la proposition D : « nulle ». La proposition A est fausse : une fonction strictement positive a une intégrale strictement positive. La proposition B est fausse : $f\ge0$. La proposition C est fausse : $\int_0^3 1\,\mathrm{d}x=3\ne0$. Seule D convient.

> **Conclusion.** La bonne réponse est la proposition D : « nulle ».`,
    r`**Étape 1 — Vérifier A et B.**
Si $a\le b$ et $f\ge0$ sur $[a,b]$, la positivité donne $\int_a^b f\ge0$ : A est vraie. Si $a>b$ et $f\ge0$ sur $[b,a]$, alors $\int_a^b f=-\int_b^a f\le0$ : B est vraie.

**Étape 2 — Vérifier C.**
Si $f\ge0$ sur $[a,b]$, alors $\int_b^a f=-\int_a^b f\le0$ : C est vraie.

**Étape 3 — Éliminer D.**
La proposition D est fausse : si $a>b$, l'inégalité est renversée, comme le montre le contre-exemple $f(x)=1$, $a=1$, $b=0$ : $\int_1^0 1\,\mathrm{d}x=-1<0$.

> **Conclusion.** Les bonnes réponses sont les propositions A : « Si $a\le b$ et $f\ge0$ sur $[a,b]$, alors $\int_a^b f\ge0$ », B : « Si $a>b$ et $f\ge0$ sur $[b,a]$, alors $\int_a^b f\le0$ » et C : « Si $f\ge0$ sur $[a,b]$, alors $\int_b^a f\le0$ ».`,
    r`**Étape 1 — Utiliser la linéarité.**
$\int_{-1}^1 (x^2+1)\,\mathrm{d}x=\int_{-1}^1 x^2\,\mathrm{d}x+\int_{-1}^1 1\,\mathrm{d}x$.

**Étape 2 — Calculer.**
$\int_{-1}^1 x^2\,\mathrm{d}x=\left[\frac{x^3}{3}\right]_{-1}^1=\frac13-\left(-\frac13\right)=\frac23$ et $\int_{-1}^1 1\,\mathrm{d}x=2$, donc $\frac23+2=\frac83$.

**Étape 3 — Vérifier.**
Sur $[-1,1]$, $x^2+1\ge1>0$ et $-1\le1$ : l'intégrale est bien positive. Une primitive est $\frac{x^3}{3}+x$, qui donne $\frac43-\left(-\frac43\right)=\frac83$. La valeur est $\frac83$.

> **Conclusion.** La valeur est $\boxed{\frac{8}{3}}$.`,
    r`**Étape 1 — Comparer les bornes.**
Ici $a=1$ et $b=0$, donc $a>b$ : les bornes sont inversées.

**Étape 2 — Utiliser le changement de signe.**
$\int_1^0 f(x)\,\mathrm{d}x=-\int_0^1 f(x)\,\mathrm{d}x$. Comme $f\ge0$ sur $[0,1]$ et $0\le1$, on a $\int_0^1 f\ge0$, donc $\int_1^0 f\le0$.

**Étape 3 — Conclure.**
L'inégalité $\int_1^0 f\ge0$ est donc fausse en général : elle n'est vraie que si $\int_0^1 f=0$. La réponse est « non ».

> **Conclusion.** La réponse est « non ».`,
    r`**Étape 1 — Utiliser la linéarité.**
$\int_2^0 (2f(x)+1)\,\mathrm{d}x=2\int_2^0 f(x)\,\mathrm{d}x+\int_2^0 1\,\mathrm{d}x$.

**Étape 2 — Inverser les bornes.**
$\int_2^0 f=-\int_0^2 f=-4$ et $\int_2^0 1\,\mathrm{d}x=-2$. Donc $2\times(-4)+(-2)=-8-2=-10$.

**Étape 3 — Identifier la proposition correcte.**
C'est la proposition A : « $-10$ ». La proposition B est fausse : elle oublie le changement de signe dû aux bornes inversées. La proposition C est fausse : elle calcule $-4-2=-6$ sans multiplier $\int_2^0 f$ par $2$. La proposition D est fausse : elle calcule $-8-4=-12$ en comptant deux fois le terme constant. Seule A convient.

> **Conclusion.** La bonne réponse est la proposition A : « $-10$ ».`,
    r`**Étape 1 — Développer le carré.**
$(2x-1)^2=4x^2-4x+1$.

**Étape 2 — Intégrer terme à terme.**
$\int_0^1 (4x^2-4x+1)\,\mathrm{d}x=\left[\frac{4x^3}{3}-2x^2+x\right]_0^1=\frac43-2+1=\frac13$.

**Étape 3 — Vérifier.**
On peut aussi écrire $\int_0^1 (2x-1)^2\,\mathrm{d}x=\left[\frac{(2x-1)^3}{6}\right]_0^1=\frac16-\left(-\frac16\right)=\frac13$. Sur $[0,1]$, $(2x-1)^2\ge0$, donc le résultat positif est cohérent. La valeur est $\frac13$.

> **Conclusion.** La valeur est $\boxed{\frac{1}{3}}$.`,
    r`**Étape 1 — Raisonner par l'absurde.**
Supposons que $f$ soit continue, positive sur $[0,1]$, avec $\int_0^1 f=0$, et qu'il existe $x_0\in[0,1]$ tel que $f(x_0)>0$.

**Étape 2 — Utiliser la continuité.**
Par continuité, $f$ reste strictement positive sur un petit intervalle $[x_0-\alpha,x_0+\alpha]$ contenu dans $[0,1]$. Alors $\int_{x_0-\alpha}^{x_0+\alpha} f>0$, et comme $f\ge0$ ailleurs, $\int_0^1 f>0$, ce qui contredit $\int_0^1 f=0$.

**Étape 3 — Conclure.**
Donc $f(x)=0$ pour tout $x\in[0,1]$. La réponse est « oui ».

> **Conclusion.** La réponse est « oui ».`,
    r`**Étape 1 — Chercher un contre-exemple.**
Sans l'hypothèse de continuité, on peut définir $f$ sur $[0,1]$ par $f(x)=1$ si $x=\frac12$ et $f(x)=0$ sinon.

**Étape 2 — Vérifier les hypothèses.**
Cette fonction est positive sur $[0,1]$. Son intégrale est nulle : modifier la valeur en un seul point ne change pas l'intégrale, donc $\int_0^1 f(x)\,\mathrm{d}x=0$.

**Étape 3 — Conclure.**
Pourtant $f(\frac12)=1\ne0$ : $f$ n'est pas nulle sur $[0,1]$. La continuité est donc indispensable. La réponse est « non ».

> **Conclusion.** La réponse est « non ».`,
    r`**Étape 1 — Vérifier A et B.**
$\int_0^1 (f+3)=\int_0^1 f+3\int_0^1 1=2+3=5$ : A est vraie. En inversant les bornes, $\int_1^0 f=-\int_0^1 f=-2$ : B est vraie.

**Étape 2 — Vérifier C.**
$\int_0^1 (2-f)=2\int_0^1 1-\int_0^1 f=2-2=0$ : C est vraie.

**Étape 3 — Éliminer D.**
La proposition D est fausse : $\int_0^1 (-f-1)=-\int_0^1 f-\int_0^1 1=-2-1=-3$, et non $3$.

> **Conclusion.** Les bonnes réponses sont les propositions A : « $\int_0^1 (f+3)=5$ », B : « $\int_1^0 f=-2$ » et C : « $\int_0^1 (2-f)=0$ ».`,
    r`**Étape 1 — Développer le carré.**
$(x-1)^2=x^2-2x+1$.

**Étape 2 — Intégrer terme à terme.**
$\int_0^3 (x^2-2x+1)\,\mathrm{d}x=\left[\frac{x^3}{3}-x^2+x\right]_0^3=9-9+3=3$.

**Étape 3 — Vérifier.**
On peut aussi écrire $\int_0^3 (x-1)^2\,\mathrm{d}x=\left[\frac{(x-1)^3}{3}\right]_0^3=\frac83-\left(-\frac13\right)=3$. Sur $[0,3]$, $(x-1)^2\ge0$, donc le résultat positif est cohérent. La valeur est $3$.

> **Conclusion.** La valeur est $\boxed{3}$.`,
  ],
  "tle-integration-p3-s2": [
    r`**Étape 1 — Énoncer la propriété d'ordre.**
Si $a\le b$ et $f\le g$ sur $[a,b]$, alors $\int_a^b f(x)\,\mathrm{d}x\le\int_a^b g(x)\,\mathrm{d}x$.

**Étape 2 — Appliquer.**
Ici $a=0$, $b=1$, donc $0\le1$, et $f\le g$ sur $[0,1]$ : on obtient $\int_0^1 f(x)\,\mathrm{d}x\le\int_0^1 g(x)\,\mathrm{d}x$.

**Étape 3 — Identifier la proposition correcte.**
C'est la proposition A : « $\le$ ». La proposition B est fausse : elle inverse l'inégalité. La proposition C est fausse : les intégrales ne sont égales que dans des cas particuliers. La proposition D est fausse : l'ordre des bornes et la comparaison des fonctions permettent de conclure. Seule A convient.

> **Conclusion.** La bonne réponse est la proposition A : « $\le$ ».`,
    r`**Étape 1 — Utiliser la linéarité.**
$\int_0^1 (x-x^2)\,\mathrm{d}x=\int_0^1 x\,\mathrm{d}x-\int_0^1 x^2\,\mathrm{d}x$.

**Étape 2 — Calculer.**
$\int_0^1 x\,\mathrm{d}x=\frac12$ et $\int_0^1 x^2\,\mathrm{d}x=\frac13$, donc $\frac12-\frac13=\frac16$.

**Étape 3 — Vérifier le signe.**
Sur $[0,1]$, $x-x^2=x(1-x)\ge0$, donc l'intégrale doit être positive : c'est cohérent avec $\frac16>0$. La valeur est $\frac16$.

> **Conclusion.** La valeur est $\boxed{\frac{1}{6}}$.`,
    r`**Étape 1 — Comparer les fonctions.**
Pour $x\in[0,1]$, on a $0\le x\le1$, donc en multipliant par $x\ge0$ : $x^2\le x$.

**Étape 2 — Appliquer la propriété d'ordre.**
Comme $0\le1$ et $x^2\le x$ sur $[0,1]$, on obtient $\int_0^1 x^2\,\mathrm{d}x\le\int_0^1 x\,\mathrm{d}x$.

**Étape 3 — Identifier la proposition correcte.**
C'est la proposition B : « $\int_0^1 x^2\,\mathrm{d}x\le\int_0^1 x\,\mathrm{d}x$ ». La proposition A est fausse : elle inverse l'inégalité. La proposition C est fausse : $\int_0^1 x^2\,\mathrm{d}x=\frac13\ne\frac12=\int_0^1 x\,\mathrm{d}x$. La proposition D est fausse : la comparaison est possible. Seule B convient.

> **Conclusion.** La bonne réponse est la proposition B : « $\int_0^1 x^2\,\mathrm{d}x\le\int_0^1 x\,\mathrm{d}x$ ».`,
    r`**Étape 1 — Vérifier A et B.**
Sur $[0,1]$, $x^2\le x$ et $0\le1$ donnent $\int_0^1 x^2\,\mathrm{d}x\le\int_0^1 x\,\mathrm{d}x$ : A est vraie. Sur $[0,1]$, $x^3\le x^2$ (car $0\le x\le1$) donne $\int_0^1 x^3\,\mathrm{d}x\le\int_0^1 x^2\,\mathrm{d}x$ : B est vraie.

**Étape 2 — Vérifier C.**
Sur $[1,2]$, $x\ge1$ donc $x^2\ge x$, et $1\le2$ : la propriété d'ordre donne $\int_1^2 x^2\,\mathrm{d}x\ge\int_1^2 x\,\mathrm{d}x$ : C est vraie.

**Étape 3 — Éliminer D.**
La proposition D est fausse : elle contredit la propriété d'ordre appliquée à $x^2\le x$ sur $[0,1]$.

> **Conclusion.** Les bonnes réponses sont les propositions A : « Sur $[0,1]$, $x^2\le x$ donc $\int_0^1 x^2\,\mathrm{d}x\le\int_0^1 x\,\mathrm{d}x$ », B : « Sur $[0,1]$, $x^3\le x^2$ donc $\int_0^1 x^3\,\mathrm{d}x\le\int_0^1 x^2\,\mathrm{d}x$ » et C : « Sur $[1,2]$, $x^2\ge x$ donc $\int_1^2 x^2\,\mathrm{d}x\ge\int_1^2 x\,\mathrm{d}x$ ».`,
    r`**Étape 1 — Utiliser la linéarité.**
$\int_0^1 (x+1)\,\mathrm{d}x=\int_0^1 x\,\mathrm{d}x+\int_0^1 1\,\mathrm{d}x$.

**Étape 2 — Calculer.**
$\frac12+1=\frac32$.

**Étape 3 — Vérifier.**
Une primitive de $x+1$ est $\frac{x^2}{2}+x$, et $\left[\frac{x^2}{2}+x\right]_0^1=\frac12+1=\frac32$. Sur $[0,1]$, $x+1\ge1>0$, donc le résultat est bien positif. On peut aussi écrire $\int_0^1 x\,\mathrm{d}x=\frac12$ et $\int_0^1 1\,\mathrm{d}x=1$. La valeur est $1.5$.

> **Conclusion.** La valeur est $\boxed{1.5}$.`,
    r`**Étape 1 — Utiliser la linéarité.**
$\int_0^1 (2x-x^2)\,\mathrm{d}x=2\int_0^1 x\,\mathrm{d}x-\int_0^1 x^2\,\mathrm{d}x$.

**Étape 2 — Calculer.**
$2\times\frac12-\frac13=1-\frac13=\frac23$.

**Étape 3 — Vérifier.**
Sur $[0,1]$, $2x-x^2=x(2-x)\ge0$, donc l'intégrale est positive, ce qui est cohérent avec $\frac23$. Une primitive est $x^2-\frac{x^3}{3}$, qui vaut $1-\frac13=\frac23$ en $1$. La valeur est $\frac23$.

> **Conclusion.** La valeur est $\boxed{\frac{2}{3}}$.`,
    r`**Étape 1 — Comparer les exposants.**
Sur $[0,1]$, $x^2\le x$, donc en multipliant par $-1$ : $-x^2\ge-x$.

**Étape 2 — Appliquer la fonction exponentielle.**
La fonction exponentielle est croissante, donc $\mathrm{e}^{-x^2}\ge\mathrm{e}^{-x}$ sur $[0,1]$. Par la propriété d'ordre, $\int_0^1 \mathrm{e}^{-x^2}\,\mathrm{d}x\ge\int_0^1 \mathrm{e}^{-x}\,\mathrm{d}x$.

**Étape 3 — Identifier la proposition correcte.**
C'est la proposition C : « $\int_0^1 \mathrm{e}^{-x^2}\,\mathrm{d}x\ge\int_0^1 \mathrm{e}^{-x}\,\mathrm{d}x$ ». La proposition A est fausse : elle inverse l'inégalité. La proposition B est fausse : les intégrandes ne sont pas égales sur tout $[0,1]$. La proposition D est fausse : la comparaison est possible. Seule C convient.

> **Conclusion.** La bonne réponse est la proposition C : « $\int_0^1 \mathrm{e}^{-x^2}\,\mathrm{d}x\ge\int_0^1 \mathrm{e}^{-x}\,\mathrm{d}x$ ».`,
    r`**Étape 1 — Vérifier A et B.**
$\int_0^2 (g-f)=\int_0^2 g-\int_0^2 f=4-1=3$ : A est vraie. Comme $f\le g$, en ajoutant $2$ on a $f+2\le g+2$, donc $\int_0^2 (f+2)\le\int_0^2 (g+2)$ : B est vraie.

**Étape 2 — Vérifier C.**
Comme $f\le g$ et $2>0$, on a $2f\le2g$, donc $\int_0^2 2f\le\int_0^2 2g$ : C est vraie.

**Étape 3 — Éliminer D.**
La proposition D est fausse : en inversant les bornes, $\int_2^0 f=-1$ et $\int_2^0 g=-4$, donc $\int_2^0 f\ge\int_2^0 g$. L'ordre est renversé.

> **Conclusion.** Les bonnes réponses sont les propositions A : « $\int_0^2 (g-f)=3$ », B : « $\int_0^2 (f+2)\le\int_0^2 (g+2)$ » et C : « $\int_0^2 2f\le\int_0^2 2g$ ».`,
    r`**Étape 1 — Énoncer la propriété d'ordre.**
Si $a\le b$ et $f\le g$ sur $[a,b]$, alors $\int_a^b f(x)\,\mathrm{d}x\le\int_a^b g(x)\,\mathrm{d}x$.

**Étape 2 — Appliquer.**
Ici $a=0$, $b=1$, donc $0\le1$, et $f\le g$ sur $[0,1]$ : la propriété donne directement $\int_0^1 f(x)\,\mathrm{d}x\le\int_0^1 g(x)\,\mathrm{d}x$.

**Étape 3 — Conclure.**
La preuve utilise $g-f\ge0$ : par linéarité et positivité, $\int_0^1 g-\int_0^1 f=\int_0^1 (g-f)\ge0$. La réponse est « oui ».

> **Conclusion.** La réponse est « oui ».`,
    r`**Étape 1 — Utiliser la linéarité.**
$\int_1^2 (x^2-x)\,\mathrm{d}x=\int_1^2 x^2\,\mathrm{d}x-\int_1^2 x\,\mathrm{d}x$.

**Étape 2 — Calculer.**
$\int_1^2 x^2\,\mathrm{d}x=\left[\frac{x^3}{3}\right]_1^2=\frac83-\frac13=\frac73$ et $\int_1^2 x\,\mathrm{d}x=\left[\frac{x^2}{2}\right]_1^2=2-\frac12=\frac32$. Donc $\frac73-\frac32=\frac{14}{6}-\frac{9}{6}=\frac56$.

**Étape 3 — Vérifier.**
Sur $[1,2]$, $x^2\ge x$, donc $x^2-x\ge0$ et l'intégrale est positive : c'est cohérent avec $\frac56>0$. La valeur est $\frac56$.

> **Conclusion.** La valeur est $\boxed{\frac{5}{6}}$.`,
    r`**Étape 1 — Utiliser la linéarité.**
$\int_0^1 (x^3-x^4)\,\mathrm{d}x=\int_0^1 x^3\,\mathrm{d}x-\int_0^1 x^4\,\mathrm{d}x$.

**Étape 2 — Calculer.**
$\int_0^1 x^3\,\mathrm{d}x=\frac14$ et $\int_0^1 x^4\,\mathrm{d}x=\frac15$, donc $\frac14-\frac15=\frac{5}{20}-\frac{4}{20}=\frac{1}{20}$.

**Étape 3 — Vérifier.**
Sur $[0,1]$, $x^4\le x^3$, donc $x^3-x^4\ge0$ et l'intégrale est positive : c'est cohérent avec $\frac{1}{20}=0.05$. La valeur est $\frac{1}{20}$.

> **Conclusion.** La valeur est $\boxed{\frac{1}{20}}$.`,
    r`**Étape 1 — Comparer les bornes.**
Ici $a=2$ et $b=0$, donc $a>b$ : les bornes sont inversées.

**Étape 2 — Inverser le sens.**
$\int_2^0 f=-\int_0^2 f$ et $\int_2^0 g=-\int_0^2 g$. Comme $f\le g$ sur $[0,2]$ et $0\le2$, on a $\int_0^2 f\le\int_0^2 g$, donc en multipliant par $-1$ : $\int_2^0 f\ge\int_2^0 g$.

**Étape 3 — Identifier la proposition correcte.**
C'est la proposition D : « $\ge$ ». La proposition A est fausse : elle oublie le renversement dû aux bornes. La proposition B est fausse : les intégrales ne sont pas égales en général. La proposition C est fausse : on peut conclure. Seule D convient.

> **Conclusion.** La bonne réponse est la proposition D : « $\ge$ ».`,
    r`**Étape 1 — Vérifier A et B.**
Si $a\le b$ et $f\le g$ sur $[a,b]$, la propriété d'ordre donne $\int_a^b f\le\int_a^b g$ : A est vraie. Si $a>b$ et $f\le g$ sur $[b,a]$, alors $\int_a^b f=-\int_b^a f\ge-\int_b^a g=\int_a^b g$ : B est vraie.

**Étape 2 — Vérifier C.**
Si $f\le g$ sur $[a,b]$, alors $\int_a^b f\le\int_a^b g$, donc en inversant les bornes : $\int_b^a f=-\int_a^b f\ge-\int_a^b g=\int_b^a g$ : C est vraie.

**Étape 3 — Éliminer D.**
La proposition D est fausse : avec $a\le b$ et $f\le g$, l'inégalité est $\int_a^b f\le\int_a^b g$, pas l'inverse.

> **Conclusion.** Les bonnes réponses sont les propositions A : « Si $a\le b$ et $f\le g$ sur $[a,b]$, alors $\int_a^b f\le\int_a^b g$ », B : « Si $a>b$ et $f\le g$ sur $[b,a]$, alors $\int_a^b f\ge\int_a^b g$ » et C : « Si $f\le g$ sur $[a,b]$, alors $\int_b^a f\ge\int_b^a g$ ».`,
    r`**Étape 1 — Utiliser la linéarité.**
$\int_{-1}^1 (x^2-1)\,\mathrm{d}x=\int_{-1}^1 x^2\,\mathrm{d}x-\int_{-1}^1 1\,\mathrm{d}x$.

**Étape 2 — Calculer.**
$\int_{-1}^1 x^2\,\mathrm{d}x=\left[\frac{x^3}{3}\right]_{-1}^1=\frac23$ et $\int_{-1}^1 1\,\mathrm{d}x=2$, donc $\frac23-2=-\frac43$.

**Étape 3 — Vérifier.**
Sur $[-1,1]$, $x^2-1\le0$, donc l'intégrale doit être négative : c'est cohérent avec $-\frac43<0$. La valeur est $-\frac43$.

> **Conclusion.** La valeur est $\boxed{\frac{-4}{3}}$.`,
    r`**Étape 1 — Comparer les bornes.**
Ici $a=1$ et $b=0$, donc $a>b$ : les bornes sont inversées.

**Étape 2 — Utiliser le changement de signe.**
$\int_1^0 f=-\int_0^1 f$ et $\int_1^0 g=-\int_0^1 g$. Comme $f\le g$ sur $[0,1]$, on a $\int_0^1 f\le\int_0^1 g$, donc en multipliant par $-1$ : $\int_1^0 f\ge\int_1^0 g$.

**Étape 3 — Conclure.**
L'inégalité $\int_1^0 f\le\int_1^0 g$ est donc fausse en général : elle est renversée. La réponse est « non ».

> **Conclusion.** La réponse est « non ».`,
    r`**Étape 1 — Utiliser la linéarité.**
$\int_0^1 (g-f)(x)\,\mathrm{d}x=\int_0^1 g(x)\,\mathrm{d}x-\int_0^1 f(x)\,\mathrm{d}x$.

**Étape 2 — Calculer.**
$5-2=3$.

**Étape 3 — Identifier la proposition correcte.**
C'est la proposition A : « $3$ ». La proposition B est fausse : elle calcule $2-5=-3$ en inversant l'ordre. La proposition C est fausse : elle ajoute $5+2=7$. La proposition D est fausse : elle multiplie $5\times2=10$. Seule A convient.

> **Conclusion.** La bonne réponse est la proposition A : « $3$ ».`,
    r`**Étape 1 — Développer le carré.**
$(x-x^2)^2=x^2-2x^3+x^4$.

**Étape 2 — Intégrer terme à terme.**
$\int_0^1 (x^2-2x^3+x^4)\,\mathrm{d}x=\left[\frac{x^3}{3}-\frac{x^4}{2}+\frac{x^5}{5}\right]_0^1=\frac13-\frac12+\frac15$.

**Étape 3 — Calculer et vérifier.**
$\frac13-\frac12+\frac15=\frac{10}{30}-\frac{15}{30}+\frac{6}{30}=\frac{1}{30}$. Sur $[0,1]$, $(x-x^2)^2\ge0$, donc l'intégrale est positive : c'est cohérent avec $\frac{1}{30}>0$. La valeur est $\frac{1}{30}$.

> **Conclusion.** La valeur est $\boxed{\frac{1}{30}}$.`,
    r`**Étape 1 — Utiliser la propriété d'ordre.**
Comme $f\le g$ sur $[0,1]$, on a $g-f\ge0$ sur $[0,1]$.

**Étape 2 — Calculer l'intégrale de la différence.**
Par linéarité, $\int_0^1 (g-f)=\int_0^1 g-\int_0^1 f=0$. La fonction $g-f$ est continue et positive sur $[0,1]$, d'intégrale nulle : elle est donc nulle sur $[0,1]$.

**Étape 3 — Conclure.**
Ainsi $g(x)-f(x)=0$ pour tout $x\in[0,1]$, soit $f=g$ sur $[0,1]$. La réponse est « oui ».

> **Conclusion.** La réponse est « oui ».`,
    r`**Étape 1 — Chercher un contre-exemple.**
Sans continuité, prenons $f(x)=0$ sur $[0,1]$ et $g(x)=1$ si $x=\frac12$, $g(x)=0$ sinon.

**Étape 2 — Vérifier les hypothèses.**
On a bien $f\le g$ sur $[0,1]$. De plus, $\int_0^1 f=0$ et $\int_0^1 g=0$, car modifier la valeur en un seul point ne change pas l'intégrale. Donc $\int_0^1 f=\int_0^1 g$.

**Étape 3 — Conclure.**
Pourtant $g(\frac12)=1\ne f(\frac12)=0$ : $f$ et $g$ ne sont pas égales sur $[0,1]$. La continuité est indispensable. La réponse est « non ».

> **Conclusion.** La réponse est « non ».`,
    r`**Étape 1 — Vérifier A et B.**
Sur $[0,1]$, $x\ge x^2$ car $x(1-x)\ge0$ : A est vraie. La propriété d'ordre donne alors $\int_0^1 x\,\mathrm{d}x\ge\int_0^1 x^2\,\mathrm{d}x$ : B est vraie.

**Étape 2 — Vérifier C.**
$\int_0^1 (f-g)(x)\,\mathrm{d}x=\int_0^1 x\,\mathrm{d}x-\int_0^1 x^2\,\mathrm{d}x=\frac12-\frac13=\frac16$ : C est vraie.

**Étape 3 — Éliminer D.**
La proposition D est fausse : $\int_0^1 x\,\mathrm{d}x=\frac12$ et $\int_0^1 x^2\,\mathrm{d}x=\frac13$, qui sont différents.

> **Conclusion.** Les bonnes réponses sont les propositions A : « $f\ge g$ sur $[0,1]$ », B : « $\int_0^1 f(x)\,\mathrm{d}x\ge\int_0^1 g(x)\,\mathrm{d}x$ » et C : « $\int_0^1 (f-g)(x)\,\mathrm{d}x=\frac16$ ».`,
  ],
  "tle-integration-p3-s3": [
    r`**Étape 1 — Énoncer l'inégalité de la moyenne.**
Si $a<b$ et $m\le f\le M$ sur $[a,b]$, alors $m(b-a)\le\int_a^b f(x)\,\mathrm{d}x\le M(b-a)$.

**Étape 2 — Appliquer avec $a=0$, $b=2$, $m=1$, $M=3$.**
$b-a=2$, donc $1\times2\le\int_0^2 f(x)\,\mathrm{d}x\le3\times2$, soit $2\le\int_0^2 f(x)\,\mathrm{d}x\le6$.

**Étape 3 — Identifier la proposition correcte.**
C'est la proposition A : « $2$ et $6$ ». La proposition B est fausse : elle oublie de multiplier par la longueur $b-a=2$. La proposition C est fausse : elle prend $m=0$. La proposition D est fausse : elle majore par $3\times2=6$ mais minore par $3$ au lieu de $2$. Seule A convient.

> **Conclusion.** La bonne réponse est la proposition A : « $2$ et $6$ ».`,
    r`**Étape 1 — Reconnaître une constante.**
$\int_0^2 3\,\mathrm{d}x=3\int_0^2 1\,\mathrm{d}x$.

**Étape 2 — Calculer.**
$\int_0^2 1\,\mathrm{d}x=2$, donc $\int_0^2 3\,\mathrm{d}x=3\times2=6$.

**Étape 3 — Vérifier.**
L'intégrale d'une constante $k$ sur $[a,b]$ vaut $k(b-a)$ : ici $3\times(2-0)=6$. On peut aussi écrire $\int_0^2 3\,\mathrm{d}x=[3x]_0^2=6$. La valeur est $6$.

> **Conclusion.** La valeur est $\boxed{6}$.`,
    r`**Étape 1 — Calculer la longueur de l'intervalle.**
$b-a=4-1=3$.

**Étape 2 — Appliquer l'inégalité de la moyenne.**
Avec $m=2$ et $M=5$ : $2\times3\le\int_1^4 f(x)\,\mathrm{d}x\le5\times3$, soit $6\le\int_1^4 f(x)\,\mathrm{d}x\le15$.

**Étape 3 — Identifier la proposition correcte.**
C'est la proposition B : « $6$ et $15$ ». La proposition A est fausse : elle recopie $m$ et $M$ sans multiplier par $b-a$. La proposition C est fausse : elle multiplie par $4$ au lieu de $3$. La proposition D est fausse : elle multiplie par $3$ les valeurs $1$ et $4$ au lieu de $2$ et $5$. Seule B convient.

> **Conclusion.** La bonne réponse est la proposition B : « $6$ et $15$ ».`,
    r`**Étape 1 — Vérifier A et B.**
Sur $[0,3]$, $1\le f\le2$ et $b-a=3$ donnent $1\times3\le\int_0^3 f\le2\times3$, soit $3\le\int_0^3 f\le6$ : A est vraie. Sur $[1,2]$, $0\le f\le4$ et $b-a=1$ donnent $0\le\int_1^2 f\le4$ : B est vraie.

**Étape 2 — Vérifier C.**
Sur $[0,5]$, $-1\le f\le1$ et $b-a=5$ donnent $-5\le\int_0^5 f\le5$ : C est vraie.

**Étape 3 — Éliminer D.**
La proposition D est fausse : sur $[0,2]$, $2\le f\le3$ donne $2\times2\le\int_0^2 f\le3\times2$, soit $4\le\int_0^2 f\le6$, et non $2\le\int_0^2 f\le3$.

> **Conclusion.** Les bonnes réponses sont les propositions A : « Si $1\le f\le2$ sur $[0,3]$, alors $3\le\int_0^3 f\le6$ », B : « Si $0\le f\le4$ sur $[1,2]$, alors $0\le\int_1^2 f\le4$ » et C : « Si $-1\le f\le1$ sur $[0,5]$, alors $-5\le\int_0^5 f\le5$ ».`,
    r`**Étape 1 — Identifier $m$, $M$, $a$, $b$.**
Ici $m=0$, $M=5$, $a=0$, $b=2$, donc $b-a=2$.

**Étape 2 — Appliquer l'inégalité de la moyenne.**
$0\times2\le\int_0^2 f(x)\,\mathrm{d}x\le5\times2$, soit $0\le\int_0^2 f(x)\,\mathrm{d}x\le10$.

**Étape 3 — Lire le majorant.**
Le majorant donné par l'inégalité est $M(b-a)=5\times2=10$. On peut aussi écrire $\int_0^2 5\,\mathrm{d}x=[5x]_0^2=10$. La valeur est $10$.

> **Conclusion.** La valeur est $\boxed{10}$.`,
    r`**Étape 1 — Intégrer l'encadrement.**
Sur $[0,2]$, $0\le f(x)\le x$. En intégrant sur $[0,2]$ : $0\le\int_0^2 f(x)\,\mathrm{d}x\le\int_0^2 x\,\mathrm{d}x$.

**Étape 2 — Calculer le majorant.**
$\int_0^2 x\,\mathrm{d}x=\left[\frac{x^2}{2}\right]_0^2=\frac42=2$.

**Étape 3 — Conclure.**
On obtient donc $0\le\int_0^2 f(x)\,\mathrm{d}x\le2$ : le majorant est $2$. La valeur est $2$.

> **Conclusion.** La valeur est $\boxed{2}$.`,
    r`**Étape 1 — Justifier l'encadrement.**
Sur $[0,1]$, $0\le x^2\le1$, donc par croissance de l'exponentielle : $\mathrm{e}^0\le\mathrm{e}^{x^2}\le\mathrm{e}^1$, soit $1\le\mathrm{e}^{x^2}\le\mathrm{e}$.

**Étape 2 — Appliquer l'inégalité de la moyenne.**
Avec $a=0$, $b=1$, $m=1$, $M=\mathrm{e}$ : $1\times1\le\int_0^1 \mathrm{e}^{x^2}\,\mathrm{d}x\le\mathrm{e}\times1$.

**Étape 3 — Identifier la proposition correcte.**
C'est la proposition C : « $1$ et $\mathrm{e}$ ». La proposition A est fausse : elle minore par $0$. La proposition B est fausse : elle majore par $\mathrm{e}^2$. La proposition D est fausse : elle majore par $\mathrm{e}^2$ au lieu de $\mathrm{e}$. Seule C convient.

> **Conclusion.** La bonne réponse est la proposition C : « $1$ et $\mathrm{e}$ ».`,
    r`**Étape 1 — Appliquer l'inégalité de la moyenne.**
Sur $[0,2]$, $1\le f\le4$ et $b-a=2$, donc $1\times2\le\int_0^2 f\le4\times2$, soit $2\le\int_0^2 f\le8$ : A est vraie.

**Étape 2 — Vérifier B et C.**
L'encadrement $2\le\int_0^2 f\le8$ donne en particulier $\int_0^2 f\ge2$ : B est vraie, et $\int_0^2 f\le8$ : C est vraie.

**Étape 3 — Éliminer D.**
La proposition D est fausse : l'inégalité de la moyenne donne un encadrement, pas une valeur exacte. Rien ne permet d'affirmer $\int_0^2 f=4$.

> **Conclusion.** Les bonnes réponses sont les propositions A : « $2\le\int_0^2 f\le8$ », B : « $\int_0^2 f\ge2$ » et C : « $\int_0^2 f\le8$ ».`,
    r`**Étape 1 — Énoncer l'inégalité de la moyenne.**
Si $a<b$ et $m\le f\le M$ sur $[a,b]$, alors $m(b-a)\le\int_a^b f(x)\,\mathrm{d}x\le M(b-a)$.

**Étape 2 — Appliquer.**
Ici $a=0$, $b=1$, $m=2$, $M=5$ et $b-a=1$, donc $2\times1\le\int_0^1 f(x)\,\mathrm{d}x\le5\times1$.

**Étape 3 — Conclure.**
On obtient bien $2\le\int_0^1 f(x)\,\mathrm{d}x\le5$. La preuve : $2\le f\le5$ donne $2\le\int_0^1 f\le5$ car $b-a=1$. La réponse est « oui ».

> **Conclusion.** La réponse est « oui ».`,
    r`**Étape 1 — Calculer la longueur de l'intervalle.**
$b-a=5-2=3$.

**Étape 2 — Appliquer l'inégalité de la moyenne.**
Sur $[2,5]$, $1\le f\le3$, donc $1\times3\le\int_2^5 f(x)\,\mathrm{d}x\le3\times3$, soit $3\le\int_2^5 f(x)\,\mathrm{d}x\le9$.

**Étape 3 — Lire le majorant.**
Le majorant est $M(b-a)=3\times3=9$. On peut vérifier que $\int_2^5 3\,\mathrm{d}x=[3x]_2^5=15-6=9$. La valeur est $9$.

> **Conclusion.** La valeur est $\boxed{9}$.`,
    r`**Étape 1 — Rappeler la majoration en valeur absolue.**
Si $|f|\le M$ sur $[a,b]$ avec $a\le b$, alors $\left|\int_a^b f(x)\,\mathrm{d}x\right|\le M(b-a)$.

**Étape 2 — Appliquer.**
Ici $M=2$, $a=0$, $b=3$, donc $b-a=3$ et $M(b-a)=2\times3=6$.

**Étape 3 — Conclure.**
On a donc $\left|\int_0^3 f(x)\,\mathrm{d}x\right|\le6$. On peut aussi écrire $\int_0^3 2\,\mathrm{d}x=[2x]_0^3=6$. Le majorant est $6$. La valeur est $6$.

> **Conclusion.** La valeur est $\boxed{6}$.`,
    r`**Étape 1 — Utiliser l'encadrement donné.**
Sur $[0,\pi]$, $0\le x\sin x\le x$. En intégrant sur $[0,\pi]$ : $0\le\int_0^\pi x\sin x\,\mathrm{d}x\le\int_0^\pi x\,\mathrm{d}x$.

**Étape 2 — Calculer le majorant.**
$\int_0^\pi x\,\mathrm{d}x=\left[\frac{x^2}{2}\right]_0^\pi=\frac{\pi^2}{2}$.

**Étape 3 — Identifier la proposition correcte.**
C'est la proposition D : « $\le\frac{\pi^2}{2}$ ». La proposition A est fausse : elle majore par $\pi$, qui est la valeur exacte de l'intégrale, pas le majorant obtenu par l'encadrement. La proposition B est fausse : elle divise par $4$ au lieu de $2$. La proposition C est fausse : elle calcule $2\pi$ au lieu de $\frac{\pi^2}{2}$. Seule D convient.

> **Conclusion.** La bonne réponse est la proposition D : « $\le\frac{\pi^2}{2}$ ».`,
    r`**Étape 1 — Vérifier A et B.**
L'inégalité de la moyenne donne $m(b-a)\le\int_a^b f\le M(b-a)$ pour $a<b$ et $m\le f\le M$ : A est vraie. Si $|f|\le M$ sur $[a,b]$ avec $a\le b$, alors $\left|\int_a^b f\right|\le\int_a^b |f|\le M(b-a)$ : B est vraie.

**Étape 2 — Vérifier C.**
Sur $[1,4]$, $0\le f\le3$ et $b-a=3$, donc $0\le\int_1^4 f\le3\times3=9$ : C est vraie.

**Étape 3 — Éliminer D.**
La proposition D est fausse : elle inverse l'inégalité de la moyenne ; avec $a<b$, on a $m(b-a)\le\int_a^b f$, pas l'inverse.

> **Conclusion.** Les bonnes réponses sont les propositions A : « Si $m\le f\le M$ sur $[a,b]$ avec $a<b$, alors $m(b-a)\le\int_a^b f\le M(b-a)$ », B : « Si $|f|\le M$ sur $[a,b]$ avec $a\le b$, alors $\left|\int_a^b f\right|\le M(b-a)$ » et C : « Si $0\le f\le3$ sur $[1,4]$, alors $0\le\int_1^4 f\le9$ ».`,
    r`**Étape 1 — Intégrer l'encadrement.**
Sur $[0,2]$, $1\le f(x)\le x+1$. En intégrant sur $[0,2]$ : $\int_0^2 1\,\mathrm{d}x\le\int_0^2 f(x)\,\mathrm{d}x\le\int_0^2 (x+1)\,\mathrm{d}x$.

**Étape 2 — Calculer le majorant.**
$\int_0^2 (x+1)\,\mathrm{d}x=\left[\frac{x^2}{2}+x\right]_0^2=2+2=4$.

**Étape 3 — Conclure.**
On obtient $2\le\int_0^2 f(x)\,\mathrm{d}x\le4$ : le majorant est $4$. La valeur est $4$.

> **Conclusion.** La valeur est $\boxed{4}$.`,
    r`**Étape 1 — Énoncer l'inégalité de la moyenne.**
Si $a<b$ et $m\le f\le M$ sur $[a,b]$, alors $m(b-a)\le\int_a^b f(x)\,\mathrm{d}x\le M(b-a)$.

**Étape 2 — Appliquer.**
Ici $a=0$, $b=3$, $m=1$, $M=2$, donc $b-a=3$ et $1\times3\le\int_0^3 f(x)\,\mathrm{d}x\le2\times3$.

**Étape 3 — Conclure.**
On obtient $3\le\int_0^3 f(x)\,\mathrm{d}x\le6$, donc en particulier $\int_0^3 f(x)\,\mathrm{d}x\ge3$. La réponse est « oui ».

> **Conclusion.** La réponse est « oui ».`,
    r`**Étape 1 — Appliquer la majoration en valeur absolue.**
Si $|f|\le M$ sur $[a,b]$ avec $a\le b$, alors $\left|\int_a^b f(x)\,\mathrm{d}x\right|\le M(b-a)$.

**Étape 2 — Calculer.**
Ici $M=3$, $a=1$, $b=4$, donc $b-a=3$ et $M(b-a)=3\times3=9$.

**Étape 3 — Identifier la proposition correcte.**
C'est la proposition A : « $9$ ». La proposition B est fausse : elle recopie $M=3$ sans multiplier par $b-a$. La proposition C est fausse : elle calcule $3\times4=12$ en prenant $b=4$ au lieu de $b-a=3$. La proposition D est fausse : elle calcule $3\times2=6$. Seule A convient.

> **Conclusion.** La bonne réponse est la proposition A : « $9$ ».`,
    r`**Étape 1 — Utiliser la linéarité.**
$\int_0^2 (3-f(x))\,\mathrm{d}x=\int_0^2 3\,\mathrm{d}x-\int_0^2 f(x)\,\mathrm{d}x$.

**Étape 2 — Calculer.**
$\int_0^2 3\,\mathrm{d}x=3\times2=6$ et $\int_0^2 f(x)\,\mathrm{d}x=4$, donc $6-4=2$.

**Étape 3 — Vérifier la cohérence.**
Comme $0\le f\le3$ sur $[0,2]$, on a $0\le3-f\le3$ et donc $0\le\int_0^2 (3-f)\le6$. Le résultat $2$ est bien dans cet intervalle. La valeur est $2$.

> **Conclusion.** La valeur est $\boxed{2}$.`,
    r`**Étape 1 — Rappeler la majoration.**
Si $|f|\le M$ sur $[a,b]$ avec $a\le b$, alors $\left|\int_a^b f(x)\,\mathrm{d}x\right|\le M(b-a)$.

**Étape 2 — Appliquer.**
Ici $M=2$, $a=0$, $b=3$, donc $M(b-a)=2\times3=6$ et $\left|\int_0^3 f(x)\,\mathrm{d}x\right|\le6$. On peut aussi écrire $\left|\int_0^3 f\right|\le\int_0^3 |f|\le\int_0^3 2\,\mathrm{d}x=6$.

**Étape 3 — Conclure.**
L'inégalité proposée est donc vraie. La réponse est « oui ».

> **Conclusion.** La réponse est « oui ».`,
    r`**Étape 1 — Rappeler l'inégalité triangulaire pour les intégrales.**
Pour $f$ continue sur $[a,b]$ avec $a\le b$ : $\left|\int_a^b f(x)\,\mathrm{d}x\right|\le\int_a^b |f(x)|\,\mathrm{d}x$.

**Étape 2 — Vérifier l'hypothèse.**
Ici $a=0\le3=b$ et $|f|\le2$ sur $[0,3]$, donc $\int_0^3 |f(x)|\,\mathrm{d}x\le2\times3=6$. Ainsi $\left|\int_0^3 f(x)\,\mathrm{d}x\right|\le\int_0^3 |f(x)|\,\mathrm{d}x\le6$.

**Étape 3 — Conclure.**
L'inégalité demandée est vraie. La réponse est « oui ».

> **Conclusion.** La réponse est « oui ».`,
    r`**Étape 1 — Vérifier l'encadrement de départ.**
Sur $[0,1]$, $0\le x^2\le1$, donc $1\le\mathrm{e}^{x^2}\le\mathrm{e}$.

**Étape 2 — Appliquer l'inégalité de la moyenne.**
Avec $a=0$, $b=1$, $m=1$, $M=\mathrm{e}$ : $1\le\int_0^1 \mathrm{e}^{x^2}\,\mathrm{d}x\le\mathrm{e}$ : A est vraie, et en particulier B et C sont vraies.

**Étape 3 — Éliminer D.**
La proposition D est fausse : l'inégalité de la moyenne donne un encadrement, pas une valeur exacte. De plus, $\mathrm{e}^{x^2}<\mathrm{e}$ sur $[0,1[$, donc l'intégrale est strictement inférieure à $\mathrm{e}$.

> **Conclusion.** Les bonnes réponses sont les propositions A : « $1\le\int_0^1 \mathrm{e}^{x^2}\,\mathrm{d}x\le\mathrm{e}$ », B : « $\int_0^1 \mathrm{e}^{x^2}\,\mathrm{d}x\ge1$ » et C : « $\int_0^1 \mathrm{e}^{x^2}\,\mathrm{d}x\le\mathrm{e}$ ».`,
  ],
  "tle-integration-p3-s4": [
    r`**Étape 1 — Énoncer la relation de Chasles.**
Pour $a,b,c\in I$ : $\int_a^c f(x)\,\mathrm{d}x=\int_a^b f(x)\,\mathrm{d}x+\int_b^c f(x)\,\mathrm{d}x$.

**Étape 2 — Appliquer avec $a=0$, $b=1$, $c=3$.**
$\int_0^3 f(x)\,\mathrm{d}x=\int_0^1 f(x)\,\mathrm{d}x+\int_1^3 f(x)\,\mathrm{d}x$.

**Étape 3 — Identifier la proposition correcte.**
C'est la proposition A : « $\int_1^3 f(x)\,\mathrm{d}x$ ». La proposition B est fausse : elle inverse les bornes. La proposition C est fausse : elle répète le premier terme. La proposition D est fausse : elle inverse les bornes de $1$ à $0$. Seule A convient.

> **Conclusion.** La bonne réponse est la proposition A : « $\int_1^3 f(x)\,\mathrm{d}x$ ».`,
    r`**Étape 1 — Appliquer la relation de Chasles.**
$\int_0^3 f(x)\,\mathrm{d}x=\int_0^1 f(x)\,\mathrm{d}x+\int_1^3 f(x)\,\mathrm{d}x$.

**Étape 2 — Remplacer par les valeurs données.**
$\int_0^3 f(x)\,\mathrm{d}x=2+5=7$.

**Étape 3 — Vérifier.**
On peut aussi écrire $\int_0^3 f-\int_0^1 f=\int_1^3 f$, soit $7-2=5$, ce qui est cohérent. La relation de Chasles s'applique car $f$ est continue sur un intervalle contenant $0$, $1$ et $3$. La valeur est $7$.

> **Conclusion.** La valeur est $\boxed{7}$.`,
    r`**Étape 1 — Écrire la relation de Chasles.**
$\int_0^5 f(x)\,\mathrm{d}x=\int_0^2 f(x)\,\mathrm{d}x+\int_2^5 f(x)\,\mathrm{d}x$.

**Étape 2 — Isoler l'intégrale cherchée.**
$\int_2^5 f(x)\,\mathrm{d}x=\int_0^5 f(x)\,\mathrm{d}x-\int_0^2 f(x)\,\mathrm{d}x=8-3=5$.

**Étape 3 — Identifier la proposition correcte.**
C'est la proposition B : « $5$ ». La proposition A est fausse : elle ajoute $8+3=11$. La proposition C est fausse : elle calcule $3-8=-5$. La proposition D est fausse : elle multiplie $8\times3=24$. Seule B convient.

> **Conclusion.** La bonne réponse est la proposition B : « $5$ ».`,
    r`**Étape 1 — Vérifier A et B.**
$\int_0^3 f=\int_0^1 f+\int_1^3 f$ : A est vraie. $\int_1^4 f=\int_1^2 f+\int_2^4 f$ : B est vraie.

**Étape 2 — Vérifier C.**
$\int_{-1}^1 f=\int_{-1}^0 f+\int_0^1 f$ : C est vraie.

**Étape 3 — Éliminer D.**
La proposition D est fausse : la relation de Chasles est additive, elle ne fait pas intervenir de produit. $\int_0^2 f$ n'est pas égal à $\int_0^1 f\times\int_1^2 f$ en général.

> **Conclusion.** Les bonnes réponses sont les propositions A : « $\int_0^3 f=\int_0^1 f+\int_1^3 f$ », B : « $\int_1^4 f=\int_1^2 f+\int_2^4 f$ » et C : « $\int_{-1}^1 f=\int_{-1}^0 f+\int_0^1 f$ ».`,
    r`**Étape 1 — Regrouper par la relation de Chasles.**
$\int_0^1 2x\,\mathrm{d}x+\int_1^2 2x\,\mathrm{d}x=\int_0^2 2x\,\mathrm{d}x$.

**Étape 2 — Calculer.**
$\int_0^2 2x\,\mathrm{d}x=\left[x^2\right]_0^2=4$.

**Étape 3 — Vérifier.**
$\int_0^1 2x\,\mathrm{d}x=1$ et $\int_1^2 2x\,\mathrm{d}x=4-1=3$, donc $1+3=4$. On peut aussi calculer séparément : $\int_0^1 2x\,\mathrm{d}x=1$ et $\int_1^2 2x\,\mathrm{d}x=3$. La valeur est $4$.

> **Conclusion.** La valeur est $\boxed{4}$.`,
    r`**Étape 1 — Appliquer la relation de Chasles deux fois.**
$\int_0^3 f=\int_0^1 f+\int_1^2 f+\int_2^3 f$.

**Étape 2 — Remplacer par les valeurs données.**
$\int_0^3 f=2+(-1)+4=5$.

**Étape 3 — Vérifier.**
On peut regrouper autrement : $\int_0^2 f=2+(-1)=1$, puis $\int_0^3 f=\int_0^2 f+\int_2^3 f=1+4=5$. La relation de Chasles s'applique deux fois, car $f$ est continue sur un intervalle contenant $0$, $1$, $2$ et $3$. La valeur est $5$.

> **Conclusion.** La valeur est $\boxed{5}$.`,
    r`**Étape 1 — Écrire la relation de Chasles.**
$\int_0^3 f(x)\,\mathrm{d}x=\int_0^1 f(x)\,\mathrm{d}x+\int_1^3 f(x)\,\mathrm{d}x$.

**Étape 2 — Isoler l'intégrale cherchée.**
$\int_1^3 f(x)\,\mathrm{d}x=\int_0^3 f(x)\,\mathrm{d}x-\int_0^1 f(x)\,\mathrm{d}x=10-4=6$.

**Étape 3 — Identifier la proposition correcte.**
C'est la proposition C : « $6$ ». La proposition A est fausse : elle ajoute $10+4=14$. La proposition B est fausse : elle calcule $4-10=-6$. La proposition D est fausse : elle multiplie $10\times4=40$. Seule C convient.

> **Conclusion.** La bonne réponse est la proposition C : « $6$ ».`,
    r`**Étape 1 — Vérifier A et B.**
$\int_0^4 f=\int_0^2 f+\int_2^4 f$ donne $\int_2^4 f=3-5=-2$ : A est vraie. En inversant les bornes, $\int_4^0 f=-\int_0^4 f=-3$ : B est vraie.

**Étape 2 — Vérifier C.**
En inversant les bornes, $\int_2^0 f=-\int_0^2 f=-5$ : C est vraie.

**Étape 3 — Éliminer D.**
La proposition D est fausse : $\int_2^4 f=-2$, et non $8$. Le calcul $5+3=8$ ajoute au lieu de retrancher.

> **Conclusion.** Les bonnes réponses sont les propositions A : « $\int_2^4 f=-2$ », B : « $\int_4^0 f=-3$ » et C : « $\int_2^0 f=-5$ ».`,
    r`**Étape 1 — Énoncer la relation de Chasles.**
Pour $a,b,c\in I$ : $\int_a^c f=\int_a^b f+\int_b^c f$.

**Étape 2 — Appliquer avec $a=0$, $b=1$, $c=2$.**
$\int_0^2 f=\int_0^1 f+\int_1^2 f=3+4=7$.

**Étape 3 — Conclure.**
L'égalité $\int_0^2 f=7$ est donc vraie. On peut vérifier que $\int_0^1 f+\int_1^2 f=3+4=7$. La relation de Chasles s'applique car $f$ est continue sur un intervalle contenant $0$, $1$ et $2$. La réponse est « oui ».

> **Conclusion.** La réponse est « oui ».`,
    r`**Étape 1 — Regrouper par la relation de Chasles.**
$\int_0^1 x\,\mathrm{d}x+\int_1^3 x\,\mathrm{d}x=\int_0^3 x\,\mathrm{d}x$.

**Étape 2 — Calculer.**
$\int_0^3 x\,\mathrm{d}x=\left[\frac{x^2}{2}\right]_0^3=\frac92=4.5$.

**Étape 3 — Vérifier.**
$\int_0^1 x\,\mathrm{d}x=\frac12$ et $\int_1^3 x\,\mathrm{d}x=\frac92-\frac12=4$, donc $\frac12+4=\frac92=4.5$. La valeur est $4.5$.

> **Conclusion.** La valeur est $\boxed{4.5}$.`,
    r`**Étape 1 — Écrire la relation de Chasles.**
$\int_1^5 f=\int_1^3 f+\int_3^5 f$.

**Étape 2 — Isoler l'intégrale cherchée.**
$\int_3^5 f=\int_1^5 f-\int_1^3 f=2-6=-4$.

**Étape 3 — Vérifier.**
On a bien $\int_1^3 f+\int_3^5 f=6+(-4)=2=\int_1^5 f$. La relation de Chasles s'applique car $f$ est continue sur un intervalle contenant $1$, $3$ et $5$. Le résultat est négatif, ce qui est possible car $f$ n'est pas supposée positive sur $[3,5]$. La valeur est $-4$.

> **Conclusion.** La valeur est $\boxed{-4}$.`,
    r`**Étape 1 — Appliquer la relation de Chasles.**
$\int_0^7 f=\int_0^2 f+\int_2^5 f+\int_5^7 f$.

**Étape 2 — Remplacer par les valeurs données.**
$\int_0^7 f=4+(-1)+3=6$.

**Étape 3 — Identifier la proposition correcte.**
C'est la proposition D : « $6$ ». La proposition A est fausse : elle calcule $4+1+3=8$ en oubliant le signe de $-1$. La proposition B est fausse : elle calcule $4-1-3=0$. La proposition C est fausse : elle calcule $4+1-3=2$. Seule D convient.

> **Conclusion.** La bonne réponse est la proposition D : « $6$ ».`,
    r`**Étape 1 — Vérifier A et B.**
La relation de Chasles est $\int_a^c f=\int_a^b f+\int_b^c f$ : A est vraie. En prenant $c=a$, on obtient $\int_a^a f=0=\int_a^b f+\int_b^a f$ : B est vraie.

**Étape 2 — Vérifier C.**
De $\int_a^c f=\int_a^b f+\int_b^c f$, on tire $\int_a^b f=\int_a^c f-\int_b^c f$ : C est vraie.

**Étape 3 — Éliminer D.**
La proposition D est fausse : la bonne formule est $\int_a^c f=\int_a^b f+\int_b^c f$, avec un signe $+$ devant $\int_b^c f$.

> **Conclusion.** Les bonnes réponses sont les propositions A : « $\int_a^c f=\int_a^b f+\int_b^c f$ », B : « $\int_a^b f+\int_b^a f=0$ » et C : « $\int_a^b f=\int_a^c f-\int_b^c f$ ».`,
    r`**Étape 1 — Regrouper par la relation de Chasles.**
$\int_0^1 (3x^2-2x)\,\mathrm{d}x+\int_1^2 (3x^2-2x)\,\mathrm{d}x=\int_0^2 (3x^2-2x)\,\mathrm{d}x$.

**Étape 2 — Calculer.**
Une primitive de $3x^2-2x$ est $x^3-x^2$, donc $\int_0^2 (3x^2-2x)\,\mathrm{d}x=\left[x^3-x^2\right]_0^2=8-4=4$.

**Étape 3 — Vérifier.**
Sur $[0,1]$, $\int_0^1 (3x^2-2x)\,\mathrm{d}x=1-1=0$ ; sur $[1,2]$, $\int_1^2 (3x^2-2x)\,\mathrm{d}x=4-0=4$. La somme vaut $0+4=4$. La valeur est $4$.

> **Conclusion.** La valeur est $\boxed{4}$.`,
    r`**Étape 1 — Écrire la relation de Chasles.**
$\int_0^4 f=\int_0^2 f+\int_2^4 f$.

**Étape 2 — Isoler l'intégrale cherchée.**
$\int_2^4 f=\int_0^4 f-\int_0^2 f=3-5=-2$.

**Étape 3 — Conclure.**
On obtient $\int_2^4 f=-2$, et non $2$. On peut vérifier que $\int_0^4 f-\int_0^2 f=3-5=-2$. La relation de Chasles s'applique car $f$ est continue sur un intervalle contenant $0$, $2$ et $4$. L'égalité proposée est donc fausse : la différence donne un résultat négatif. En effet, $3<5$, donc $\int_0^4 f<\int_0^2 f$ et l'intégrale sur $[2,4]$ est négative. La réponse est « non ».

> **Conclusion.** La réponse est « non ».`,
    r`**Étape 1 — Appliquer la relation de Chasles.**
$\int_0^2 f=\int_0^1 f+\int_1^2 f=2+3=5$.

**Étape 2 — Inverser les bornes.**
$\int_2^0 f=-\int_0^2 f=-5$.

**Étape 3 — Identifier la proposition correcte.**
C'est la proposition A : « $-5$ ». La proposition B est fausse : elle oublie le signe moins dû à l'inversion des bornes. La proposition C est fausse : elle calcule $2-3=-1$. La proposition D est fausse : elle calcule $3-2=1$. Seule A convient.

> **Conclusion.** La bonne réponse est la proposition A : « $-5$ ».`,
    r`**Étape 1 — Regrouper par la relation de Chasles.**
$\int_0^1 (x+1)\,\mathrm{d}x+\int_1^2 (x+1)\,\mathrm{d}x+\int_2^3 (x+1)\,\mathrm{d}x=\int_0^3 (x+1)\,\mathrm{d}x$.

**Étape 2 — Calculer.**
$\int_0^3 (x+1)\,\mathrm{d}x=\left[\frac{x^2}{2}+x\right]_0^3=\frac92+3=\frac{15}{2}=7.5$.

**Étape 3 — Vérifier.**
Chaque terme vaut $1.5$, $2.5$ et $3.5$ : leur somme est $1.5+2.5+3.5=7.5$. La valeur est $7.5$.

> **Conclusion.** La valeur est $\boxed{7.5}$.`,
    r`**Étape 1 — Énoncer la relation de Chasles.**
Pour tous $a,b,c\in I$ : $\int_a^c f=\int_a^b f+\int_b^c f$, sans condition d'ordre entre $a$, $b$ et $c$.

**Étape 2 — Vérifier sur un exemple.**
Si $b<a<c$, alors $\int_a^b f=-\int_b^a f$ et $\int_b^c f=\int_b^a f+\int_a^c f$, donc $\int_a^b f+\int_b^c f=-\int_b^a f+\int_b^a f+\int_a^c f=\int_a^c f$.

**Étape 3 — Conclure.**
La relation reste vraie quels que soient les ordres relatifs de $a$, $b$ et $c$. La réponse est « oui ».

> **Conclusion.** La réponse est « oui ».`,
    r`**Étape 1 — Appliquer la relation de Chasles.**
$\int_0^3 f=\int_0^1 f+\int_1^2 f+\int_2^3 f$.

**Étape 2 — Remplacer par les valeurs données.**
$\int_0^3 f=2+(-5)+1=2-5+1=-2$.

**Étape 3 — Conclure.**
L'égalité $\int_0^3 f=-2$ est donc vraie. On peut regrouper autrement : $\int_0^2 f=2+(-5)=-3$, puis $\int_0^3 f=-3+1=-2$. La relation de Chasles s'applique deux fois, car $f$ est continue sur un intervalle contenant $0$, $1$, $2$ et $3$. La réponse est « oui ».

> **Conclusion.** La réponse est « oui ».`,
    r`**Étape 1 — Vérifier A et B.**
$\int_0^2 f=\int_0^1 f+\int_1^2 f=3+(-2)=1$ : A est vraie. Puis $\int_0^4 f=\int_0^2 f+\int_2^4 f$ donne $\int_2^4 f=5-1=4$ : B est vraie.

**Étape 2 — Vérifier C.**
En inversant les bornes, $\int_4^2 f=-\int_2^4 f=-4$ : C est vraie.

**Étape 3 — Éliminer D.**
La proposition D est fausse : $\int_2^0 f=-\int_0^2 f=-1$, et non $1$.

> **Conclusion.** Les bonnes réponses sont les propositions A : « $\int_0^2 f=1$ », B : « $\int_2^4 f=4$ » et C : « $\int_4^2 f=-4$ ».`,
  ],
  "tle-integration-p4-s0": [
    r`**Étape 1 — Énoncer le théorème fondamental.**
Si $f$ est continue sur un intervalle $I$ et $a\in I$, la fonction $F_a$ définie par $F_a(x)=\int_a^x f(t)\,\mathrm{d}t$ est dérivable sur $I$, de dérivée $F_a'(x)=f(x)$. C'est donc une primitive de $f$ sur $I$.

**Étape 2 — Calculer $F_a(a)$.**
En remplaçant $x$ par $a$, on obtient $F_a(a)=\int_a^a f(t)\,\mathrm{d}t=0$. La primitive $F_a$ s'annule donc en $a$. Cela correspond à la proposition A.

**Étape 3 — Écarter les autres propositions.**
La proposition B est fausse : $F_a(a)$ vaut $0$ et non $1$. La proposition C confond la primitive avec la fonction intégrée $f$. La proposition D est fausse car $F_a$ s'annule toujours en $a$, que $f$ soit nulle ou non.

> **Conclusion.** La bonne réponse est la proposition A : « une primitive de $f$ sur $I$ qui s'annule en $a$ ».`,
    r`**Étape 1 — Dériver la fonction $F$.**
La fonction $F(x)=\int_0^x (t^2+1)\,\mathrm{d}t$ est une intégrale à borne supérieure variable. Le théorème fondamental donne $F'(x)=x^2+1$.

**Étape 2 — Évaluer en $x=1$.**
En remplaçant $x$ par $1$, on obtient $F'(1)=1^2+1=2$.

**Étape 3 — Vérifier par le calcul de $F$.**
On peut calculer $F(x)=\left[\frac{t^3}{3}+t\right]_0^x=\frac{x^3}{3}+x$. Alors $F'(x)=x^2+1$ et $F'(1)=2$. Les deux méthodes concordent.

> **Conclusion.** La valeur cherchée est $\boxed{2}$.`,
    r`**Étape 1 — Appliquer le théorème fondamental.**
Si $f$ est continue sur un intervalle $I$ et $a\in I$, alors la fonction $F_a(x)=\int_a^x f(t)\,\mathrm{d}t$ est dérivable sur $I$ et sa dérivée est $F_a'(x)=f(x)$.

**Étape 2 — Répondre à la question.**
La fonction $x\mapsto\int_a^x f(t)\,\mathrm{d}t$ est donc bien dérivable sur $I$ et a pour dérivée $f$. L'affirmation est vraie.

**Étape 3 — Conclure.**
La réponse est positive. C'est ce résultat qui permet d'étudier les variations d'une fonction définie par une intégrale.

> **Conclusion.** La réponse est « oui ».`,
    r`**Étape 1 — Vérifier les propositions A et B.**
Le théorème fondamental affirme que $F_a$ est dérivable sur $I$ : la proposition A est vraie. De plus, sa dérivée est donnée par $F_a'(x)=f(x)$ pour tout $x\in I$ : la proposition B est vraie.

**Étape 2 — Vérifier la proposition C.**
En prenant $x=a$, on a $F_a(a)=\int_a^a f(t)\,\mathrm{d}t=0$. La proposition C est vraie.

**Étape 3 — Réfuter la proposition D.**
Il existe une infinité de primitives de $f$ sur $I$, qui diffèrent d'une constante. La fonction $F_a$ est seulement l'unique primitive de $f$ qui s'annule en $a$. La proposition D est donc fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $F_a$ est dérivable sur $I$. », la proposition B : « Pour tout $x\in I$, $F_a'(x)=f(x)$. » et la proposition C : « $F_a(a)=0$. ».`,
    r`**Étape 1 — Dériver $F$.**
La fonction $F(x)=\int_2^x t^2\,\mathrm{d}t$ est une intégrale à borne supérieure variable. D'après le théorème fondamental, $F'(x)=x^2$.

**Étape 2 — Calculer en $x=3$.**
On obtient $F'(3)=3^2=9$.

**Étape 3 — Vérifier par le calcul explicite.**
On a $F(x)=\left[\frac{t^3}{3}\right]_2^x=\frac{x^3}{3}-\frac83$. En dérivant, on retrouve $F'(x)=x^2$, donc $F'(3)=9$. Le résultat est cohérent.

> **Conclusion.** La valeur cherchée est $\boxed{9}$.`,
    r`**Étape 1 — Appliquer le théorème fondamental.**
La fonction $G(x)=\int_0^x \mathrm{e}^{-t^2}\,\mathrm{d}t$ est une intégrale dont la borne supérieure est la variable $x$. La fonction intégrée $t\mapsto\mathrm{e}^{-t^2}$ est continue sur $\mathbb{R}$.

**Étape 2 — Remplacer $t$ par $x$.**
Le théorème fondamental donne $G'(x)=\mathrm{e}^{-x^2}$ pour tout réel $x$. La lettre $t$ était une variable muette : dans la dérivée, elle est remplacée par la borne supérieure $x$.

**Étape 3 — Écarter les autres propositions.**
La proposition B garde la variable muette $t$ dans la dérivée, ce qui n'a pas de sens. La proposition C correspond à une dérivation de l'exposant $-x^2$, ce qui n'est pas la règle applicable ici. La proposition D est l'intégrale de la dérivée de l'exposant et non la dérivée de $G$.

> **Conclusion.** La bonne réponse est la proposition A : « $\mathrm{e}^{-x^2}$ ».`,
    r`**Étape 1 — Reconnaître une intégrale à borne variable.**
On a $H(x)=\int_1^{x^2}\frac{1}{1+t}\,\mathrm{d}t$. La borne supérieure n'est pas $x$ mais la fonction $v(x)=x^2$. La fonction intégrée $t\mapsto\frac{1}{1+t}$ est continue sur $[1,+\infty[$.

**Étape 2 — Appliquer la formule de dérivation.**
La formule $\frac{\mathrm{d}}{\mathrm{d}x}\left(\int_a^{v(x)} f(t)\,\mathrm{d}t\right)=v'(x)f(v(x))$ donne ici
$$H'(x)=2x\times\frac{1}{1+x^2}=\frac{2x}{1+x^2}.$$

**Étape 3 — Évaluer en $x=1$.**
On obtient $H'(1)=\frac{2\times 1}{1+1^2}=\frac22=1$.

> **Conclusion.** La valeur cherchée est $\boxed{1}$.`,
    r`**Étape 1 — Dériver $G$.**
La fonction $G(x)=\int_0^x \mathrm{e}^{-t^2}\,\mathrm{d}t$ est dérivable sur $\mathbb{R}$ d'après le théorème fondamental, et $G'(x)=\mathrm{e}^{-x^2}$.

**Étape 2 — Étudier le signe de la dérivée.**
Pour tout réel $x$, on a $-x^2\leq 0$, donc $\mathrm{e}^{-x^2}>0$. La dérivée $G'$ est strictement positive sur $\mathbb{R}$.

**Étape 3 — Conclure sur le sens de variation.**
Une fonction dont la dérivée est strictement positive sur un intervalle y est strictement croissante. La fonction $G$ est donc croissante sur $\mathbb{R}$. La réponse est positive.

> **Conclusion.** La réponse est « oui ».`,
    r`**Étape 1 — Vérifier la proposition A.**
La borne supérieure est $v(x)=x^2$, de dérivée $v'(x)=2x$, et la fonction intégrée est $f(t)=\frac{1}{1+t}$. La formule générale donne $H'(x)=v'(x)f(v(x))=\frac{2x}{1+x^2}$. La proposition A est vraie.

**Étape 2 — Vérifier les propositions B et C.**
En $x=1$, la borne supérieure vaut $1^2=1$ : on a $H(1)=\int_1^1\frac{1}{1+t}\,\mathrm{d}t=0$. La proposition B est vraie. De plus, $H'(x)=\frac{2x}{1+x^2}$ est défini pour tout réel $x$, car $1+x^2>0$ : $H$ est dérivable sur $\mathbb{R}$. La proposition C est vraie.

**Étape 3 — Réfuter la proposition D.**
La proposition D donne $\frac{2x}{1+x}$, qui oublie le carré dans le dénominateur : il faudrait remplacer $t$ par $x^2$ dans $\frac{1}{1+t}$. Elle est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $H'(x)=\frac{2x}{1+x^2}$ », la proposition B : « $H(1)=0$ » et la proposition C : « $H$ est dérivable sur $\mathbb{R}$. ».`,
    r`**Étape 1 — Trouver une primitive de $t+1$.**
La fonction $x\mapsto x+1$ est continue sur $\mathbb{R}$. Une primitive de $t+1$ est $\frac{t^2}{2}+t$. Ainsi, pour tout $x$,
$$F(x)=\int_0^x (t+1)\,\mathrm{d}t=\left[\frac{t^2}{2}+t\right]_0^x=\frac{x^2}{2}+x.$$

**Étape 2 — Évaluer en $x=2$.**
On remplace $x$ par $2$ : $F(2)=\frac{2^2}{2}+2=2+2=4$.

**Étape 3 — Vérifier par la dérivée.**
On a $F'(x)=x+1$, ce qui correspond bien à la fonction intégrée. Le calcul de $F(2)$ est donc cohérent.

> **Conclusion.** La valeur cherchée est $\boxed{4}$.`,
    r`**Étape 1 — Écrire l'intégrale avec la borne variable en haut.**
Par la relation d'inversion des bornes,
$$F(x)=\int_x^2 (t^2+1)\,\mathrm{d}t=-\int_2^x (t^2+1)\,\mathrm{d}t.$$
La fonction $t\mapsto t^2+1$ est continue sur $\mathbb{R}$.

**Étape 2 — Dériver.**
La dérivée de $x\mapsto\int_2^x (t^2+1)\,\mathrm{d}t$ est $x^2+1$. Le signe moins placé devant donne donc
$$F'(x)=-(x^2+1).$$

**Étape 3 — Évaluer en $x=1$.**
On obtient $F'(1)=-(1^2+1)=-2$. Le signe négatif vient de ce que la borne variable est la borne inférieure de l'intégrale.

> **Conclusion.** La valeur cherchée est $\boxed{-2}$.`,
    r`**Étape 1 — Identifier la borne supérieure.**
Dans $F(x)=\int_0^{x^2}\cos t\,\mathrm{d}t$, la borne supérieure est $v(x)=x^2$, dont la dérivée est $v'(x)=2x$. La fonction intégrée est $t\mapsto\cos t$.

**Étape 2 — Appliquer la formule de dérivation.**
La formule $\frac{\mathrm{d}}{\mathrm{d}x}\left(\int_a^{v(x)} f(t)\,\mathrm{d}t\right)=v'(x)f(v(x))$ donne
$$F'(x)=2x\cos(x^2).$$

**Étape 3 — Choisir la proposition.**
La proposition B est correcte. La proposition A oublie le facteur $v'(x)=2x$. La proposition C garde la variable muette $t$ dans le cosinus, ce qui n'a pas de sens. La proposition D est fausse : la borne supérieure peut très bien être une fonction de $x$, et la formule s'applique.

> **Conclusion.** La bonne réponse est la proposition B : « $2x\cos(x^2)$ ».`,
    r`**Étape 1 — Appliquer la définition de $F$.**
La fonction $F$ est définie par $F(x)=\int_2^x f(t)\,\mathrm{d}t$, où $f$ est continue sur un intervalle contenant $2$.

**Étape 2 — Calculer $F(2)$.**
En remplaçant $x$ par $2$, les deux bornes deviennent égales à $2$ :
$$F(2)=\int_2^2 f(t)\,\mathrm{d}t=0.$$
Ce résultat est vrai pour toute fonction continue $f$.

**Étape 3 — Conclure.**
L'égalité $F(2)=0$ est donc vraie. La réponse est positive. On retrouve le fait que la primitive $F_a$ s'annule en $a$.

> **Conclusion.** La réponse est « oui ».`,
    r`**Étape 1 — Vérifier les propositions A et B.**
Pour A, $G(x)=\int_0^x \mathrm{e}^{-t^2}\,\mathrm{d}t$ a pour dérivée $G'(x)=\mathrm{e}^{-x^2}$ par le théorème fondamental : la proposition A est vraie. Pour B, $F(x)=\int_1^x\frac{1}{1+t}\,\mathrm{d}t$ a pour dérivée $F'(x)=\frac{1}{1+x}$ : la proposition B est vraie.

**Étape 2 — Vérifier la proposition C.**
La borne supérieure est $x^2$, de dérivée $2x$. La formule générale donne $H'(x)=2x\mathrm{e}^{x^2}$. La proposition C est vraie.

**Étape 3 — Réfuter la proposition D.**
On a $K(x)=\int_x^0 t^2\,\mathrm{d}t=-\int_0^x t^2\,\mathrm{d}t$. En dérivant, on obtient $K'(x)=-x^2$, et non $x^2$. La proposition D est fausse, car elle oublie le signe dû à la borne inférieure variable.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Si $G(x)=\int_0^x \mathrm{e}^{-t^2}\,\mathrm{d}t$, alors $G'(x)=\mathrm{e}^{-x^2}$. », la proposition B : « Si $F(x)=\int_1^x \frac{1}{1+t}\,\mathrm{d}t$, alors $F'(x)=\frac{1}{1+x}$. » et la proposition C : « Si $H(x)=\int_0^{x^2} \mathrm{e}^t\,\mathrm{d}t$, alors $H'(x)=2x\mathrm{e}^{x^2}$. ».`,
    r`**Étape 1 — Calculer $F(x)$.**
La fonction $x\mapsto 3x^2-2x$ est continue sur $\mathbb{R}$. Une primitive de $3t^2-2t$ est $t^3-t^2$. Ainsi
$$F(x)=\int_0^x (3t^2-2t)\,\mathrm{d}t=\left[t^3-t^2\right]_0^x=x^3-x^2.$$

**Étape 2 — Évaluer en $x=1$.**
On obtient $F(1)=1^3-1^2=1-1=0$.

**Étape 3 — Vérifier par la dérivée.**
On a $F'(x)=3x^2-2x$, ce qui correspond bien à la fonction intégrée. La valeur $F(1)=0$ est donc cohérente.

> **Conclusion.** La valeur cherchée est $\boxed{0}$.`,
    r`**Étape 1 — Identifier les bornes variables.**
On a $F(x)=\int_x^{x^2} t\,\mathrm{d}t$. La borne inférieure est $u(x)=x$, de dérivée $u'(x)=1$, et la borne supérieure est $v(x)=x^2$, de dérivée $v'(x)=2x$. La fonction intégrée est $f(t)=t$, continue sur $\mathbb{R}$.

**Étape 2 — Appliquer la formule générale.**
La formule donne
$$F'(x)=v'(x)f(v(x))-u'(x)f(u(x))=2x\times x^2-1\times x=2x^3-x.$$

**Étape 3 — Choisir la proposition.**
La proposition D est correcte. La proposition A correspond à la valeur de l'intégrale $F(x)$ et non à sa dérivée. La proposition B oublie le facteur $v'(x)=2x$, et la proposition C oublie la contribution de la borne inférieure.

> **Conclusion.** La bonne réponse est la proposition D : « $2x^3-x$ ».`,
    r`**Étape 1 — Appliquer le théorème fondamental.**
Pour $x\geq1$, la fonction $F(x)=\int_1^x \ln t\,\mathrm{d}t$ est dérivable sur $[1,+\infty[$ et sa dérivée est $F'(x)=\ln x$. La proposition C est donc vraie.

**Étape 2 — Vérifier les autres propositions.**
En $x=1$, on a $F(1)=\int_1^1 \ln t\,\mathrm{d}t=0$ et non $1$ : la proposition B est fausse. La dérivée est $\ln x$ et non $\frac1x$ : la proposition A est fausse.

**Étape 3 — Réfuter la proposition D.**
Sur $[1,+\infty[$, on a $\ln x\geq 0$, donc $F'(x)\geq0$ et $F$ est croissante, et non décroissante. De plus $\ln t$ n'est pas négatif sur cet intervalle. La proposition D est fausse.

> **Conclusion.** La bonne réponse est la proposition C : « $F'(x)=\ln x$ ».`,
    r`**Étape 1 — Identifier les bornes de l'intégrale.**
Dans $H(x)=\int_1^{x^2}\frac{1}{1+t}\,\mathrm{d}t$, la borne inférieure est $1$ et la borne supérieure est $x^2$. Pour $x=1$, la borne supérieure vaut $1^2=1$.

**Étape 2 — Calculer $H(1)$.**
Les deux bornes sont alors égales à $1$, donc
$$H(1)=\int_1^1 \frac{1}{1+t}\,\mathrm{d}t=0.$$
L'égalité annoncée est donc vraie.

**Étape 3 — Conclure.**
La réponse est positive. On peut aussi le voir avec la formule $H(x)=\ln(1+x^2)-\ln 2$, qui donne bien $H(1)=\ln 2-\ln 2=0$.

> **Conclusion.** La réponse est « oui ».`,
    r`**Étape 1 — Vérifier les propositions A et B.**
La proposition A est exactement le théorème fondamental : pour $f$ continue sur $I$ et $a\in I$, $F_a(x)=\int_a^x f(t)\,\mathrm{d}t$ est l'unique primitive de $f$ sur $I$ qui s'annule en $a$. Elle est vraie. La proposition B est la formule de dérivation d'une intégrale dont les deux bornes sont des fonctions dérivables : elle est vraie.

**Étape 2 — Vérifier la proposition C.**
Si $f$ est continue et positive sur $I$, alors $F_a'(x)=f(x)\geq0$ pour tout $x\in I$. La fonction $F_a$ est donc croissante sur $I$. La proposition C est vraie.

**Étape 3 — Réfuter la proposition D.**
La proposition D comporte un signe $+$ devant le terme $u'(x)f(u(x))$, alors que la formule correcte comporte un signe $-$, car la borne inférieure intervient avec un signe négatif. Elle est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Si $f$ est continue sur $I$ et $a\in I$, alors $F_a(x)=\int_a^x f(t)\,\mathrm{d}t$ est l'unique primitive de $f$ sur $I$ qui s'annule en $a$. », la proposition B : « Pour $u$ et $v$ dérivables, $\frac{\mathrm{d}}{\mathrm{d}x}\left(\int_{u(x)}^{v(x)} f(t)\,\mathrm{d}t\right)=v'(x)f(v(x))-u'(x)f(u(x))$. » et la proposition C : « Si $f$ est continue et positive sur $I$, alors $F_a$ est croissante sur $I$. ».`,
    r`**Étape 1 — Identifier la borne supérieure.**
On a $H(x)=\int_0^{x^2}(t+1)\,\mathrm{d}t$. La borne supérieure est $v(x)=x^2$, de dérivée $v'(x)=2x$, et la fonction intégrée est $f(t)=t+1$.

**Étape 2 — Dériver $H$.**
La formule de dérivation donne
$$H'(x)=v'(x)f(v(x))=2x\times(x^2+1).$$

**Étape 3 — Évaluer en $x=2$.**
On obtient $H'(2)=2\times2\times(2^2+1)=4\times5=20$.

> **Conclusion.** La valeur cherchée est $\boxed{20}$.`,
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
  "tle-integration-p6-s0": [
    r`**Étape 1 — Rappeler la définition de l'unité d'aire.**
Dans un repère orthogonal, l'unité graduée sur chaque axe définit un rectangle de référence. L'unité d'aire, notée u.a., est l'aire de ce rectangle dont les côtés mesurent une unité sur l'axe des abscisses et une unité sur l'axe des ordonnées.
**Étape 2 — Comparer les propositions.**
La proposition A reprend exactement cette définition. Les propositions B et D ne décrivent que des longueurs, tandis que la proposition C évoque un disque de rayon $1$, dont l'aire vaut $\pi$ et non $1$ u.a.
**Étape 3 — Choisir.**
La proposition A est donc la seule correcte. Les trois autres distracteurs confondent aire et longueur ou choisissent une figure de référence inadaptée.

> **Conclusion.** La bonne réponse est la proposition A : « l'aire d'un rectangle de côtés les unités graduées sur les deux axes ».`,
    r`**Étape 1 — Vérifier la positivité de $f$.**
La fonction $f(x)=2$ est constante et strictement positive sur $[0,3]$. L'aire sous sa courbe, l'axe des abscisses et les droites $x=0$ et $x=3$ est donc égale à l'intégrale de $f$ sur $[0,3]$.
**Étape 2 — Calculer l'intégrale.**
On a $\int_0^3 2\,dx=[2x]_0^3=2\times3-2\times0=6$. Géométriquement, le domaine est un rectangle de largeur $3$ et de hauteur $2$, donc d'aire $3\times2=6$.
**Étape 3 — Conclure.**
L'aire cherchée vaut $6$ u.a. Le calcul par l'intégrale et le calcul géométrique du rectangle donnent bien le même résultat, ce qui confirme la cohérence de la réponse.

> **Conclusion.** La réponse est $\boxed{6}$.`,
    r`**Étape 1 — Identifier le domaine.**
La fonction $f(x)=x$ est positive sur $[0,2]$. L'aire sous sa courbe, l'axe des abscisses et les droites $x=0$ et $x=2$ se calcule donc par l'intégrale de $f$ sur cet intervalle.
**Étape 2 — Calculer l'intégrale.**
Une primitive de $x$ est $\frac{x^2}{2}$. Ainsi $\int_0^2 x\,dx=\left[\frac{x^2}{2}\right]_0^2=\frac{4}{2}-0=2$. Géométriquement, le domaine est un triangle de base $2$ et de hauteur $2$, d'aire $\frac{2\times2}{2}=2$.
**Étape 3 — Choisir.**
La proposition B est correcte. La proposition A correspond à l'oubli du facteur $\frac{1}{2}$, la proposition C est trop petite et la proposition D est l'aire d'un rectangle de hauteur $4$.

> **Conclusion.** La bonne réponse est la proposition B : « $2$ u.a. ».`,
    r`**Étape 1 — Rappeler la définition.**
Dans un repère orthogonal, les unités de longueur sur les deux axes sont fixées par la graduation. L'unité d'aire est l'aire du rectangle dont les côtés ont pour longueurs ces deux unités graduées.
**Étape 2 — Vérifier l'énoncé.**
L'énoncé reprend mot pour mot cette définition : le rectangle de côtés les unités graduées sur les deux axes a une aire égale à $1$ u.a. Il ne faut pas confondre cette surface de référence avec une simple longueur unité.
**Étape 3 — Conclure.**
L'affirmation proposée est donc vraie. Cette convention permet d'exprimer toute aire calculée par une intégrale en unités d'aire, notées u.a.

> **Conclusion.** La réponse est « vrai ».`,
    r`**Étape 1 — Reconnaître un rectangle.**
La fonction $f(x)=3$ est constante et positive sur $[1,5]$. Le domaine délimité par sa courbe, l'axe des abscisses et les droites $x=1$ et $x=5$ est un rectangle de largeur $5-1=4$ et de hauteur $3$.
**Étape 2 — Calculer l'aire.**
L'aire vaut donc $4\times3=12$ u.a. On retrouve ce résultat par l'intégrale : $\int_1^5 3\,dx=[3x]_1^5=15-3=12$.
**Étape 3 — Conclure.**
L'aire demandée est égale à $12$ u.a. Les deux méthodes concordent et la positivité de la fonction garantit que l'intégrale fournit directement l'aire géométrique du domaine.

> **Conclusion.** La réponse est $\boxed{12}$.`,
    r`**Étape 1 — Vérifier le signe de $f$.**
Sur $[0,3]$, la fonction $f(x)=x^2$ est positive ou nulle. L'aire sous sa courbe et au-dessus de l'axe des abscisses vaut donc l'intégrale de $f$ sur $[0,3]$.
**Étape 2 — Calculer l'intégrale.**
Une primitive de $x^2$ est $\frac{x^3}{3}$. On obtient $\int_0^3 x^2\,dx=\left[\frac{x^3}{3}\right]_0^3=\frac{27}{3}-0=9$.
**Étape 3 — Choisir.**
L'aire vaut $9$ u.a., donc la proposition C est correcte. La proposition A correspond à $3^3$ sans division par $3$, la proposition B à la borne supérieure seule et la proposition D à une erreur de primitive.

> **Conclusion.** La bonne réponse est la proposition C : « $9$ u.a. ».`,
    r`**Étape 1 — Justifier le calcul par l'intégrale.**
La fonction $f(x)=2x$ est positive sur $[0,4]$. L'aire sous sa courbe, l'axe des abscisses et les droites $x=0$ et $x=4$ est donc égale à $\int_0^4 2x\,dx$.
**Étape 2 — Calculer.**
Une primitive de $2x$ est $x^2$. Ainsi $\int_0^4 2x\,dx=[x^2]_0^4=16-0=16$. On peut aussi voir le domaine comme un triangle de base $4$ et de hauteur $f(4)=8$, d'aire $\frac{4\times8}{2}=16$.
**Étape 3 — Conclure.**
L'aire cherchée vaut $16$ u.a. Le triangle et l'intégrale donnent le même nombre, ce qui permet de contrôler le calcul de primitive.

> **Conclusion.** La réponse est $\boxed{16}$.`,
    r`**Étape 1 — Tenir compte du signe négatif.**
Sur $[0,2]$, la fonction $f(x)=-x^2$ est négative ou nulle. L'aire géométrique entre la courbe et l'axe des abscisses ne peut pas être négative : elle vaut donc $-\int_0^2 (-x^2)\,dx$, c'est-à-dire $\int_0^2 x^2\,dx$.
**Étape 2 — Calculer l'intégrale.**
On a $\int_0^2 x^2\,dx=\left[\frac{x^3}{3}\right]_0^2=\frac{8}{3}$. Le signe moins de la fonction compense donc exactement le signe moins placé devant l'intégrale.
**Étape 3 — Choisir.**
L'aire vaut $\frac{8}{3}$ u.a. La proposition B est correcte. La proposition A est négative et donc impossible pour une aire, C oublie un facteur $2$ et D omet la division par $3$.

> **Conclusion.** La bonne réponse est la proposition B : « $\frac{8}{3}$ u.a. ».`,
    r`**Étape 1 — Distinguer intégrale et aire.**
Lorsque $f$ change de signe sur $[a,b]$, l'intégrale $\int_a^b f(x)\,dx$ est une aire algébrique : les portions situées sous l'axe comptent négativement. L'aire géométrique, toujours positive, est $\int_a^b \lvert f(x)\rvert\,dx$.
**Étape 2 — Illustrer par un exemple.**
Pour $f(x)=\sin x$ sur $[0,2\pi]$, l'intégrale vaut $[-\cos x]_0^{2\pi}=-1+1=0$, alors que l'aire géométrique vaut $4$. Les deux notions ne coïncident donc pas lorsque la fonction change de signe.
**Étape 3 — Conclure.**
Affirmer que l'aire vaut toujours $\int_a^b f(x)\,dx$ est faux. Il faut prendre la valeur absolue de $f$ ou découper l'intervalle aux points où $f$ s'annule.

> **Conclusion.** La réponse est « faux ».`,
    r`**Étape 1 — Vérifier les hypothèses.**
Sur $[1,e]$, la fonction $f(x)=\frac{1}{x}$ est strictement positive. L'aire sous sa courbe, l'axe des abscisses et les droites $x=1$ et $x=e$ est donc égale à l'intégrale $\int_1^e \frac{1}{x}\,dx$.
**Étape 2 — Calculer la primitive.**
Une primitive de $\frac{1}{x}$ sur $]0,+\infty[$ est $\ln x$. Ainsi $\int_1^e \frac{1}{x}\,dx=[\ln x]_1^e=\ln e-\ln 1=1-0=1$.
**Étape 3 — Conclure.**
L'aire cherchée vaut $1$ u.a. On pouvait aussi utiliser directement le fait que $\ln e=1$ et $\ln 1=0$ pour simplifier le calcul de la primitive aux bornes.

> **Conclusion.** La réponse est $\boxed{1}$.`,
    r`**Étape 1 — Justifier l'intégrale.**
Sur $[0,2]$, la fonction $f(x)=x^2+1$ est strictement positive. L'aire sous sa courbe et au-dessus de l'axe des abscisses vaut donc $\int_0^2 (x^2+1)\,dx$.
**Étape 2 — Calculer.**
Une primitive de $x^2+1$ est $\frac{x^3}{3}+x$. On obtient $\int_0^2 (x^2+1)\,dx=\left[\frac{x^3}{3}+x\right]_0^2=\frac{8}{3}+2=\frac{8}{3}+\frac{6}{3}=\frac{14}{3}$.
**Étape 3 — Choisir.**
L'aire vaut $\frac{14}{3}$ u.a. La proposition C est correcte. La proposition A oublie le terme $+1$, la proposition B soustrait au lieu d'ajouter et la proposition D est trop petite.

> **Conclusion.** La bonne réponse est la proposition C : « $\frac{14}{3}$ u.a. ».`,
    r`**Étape 1 — Étudier le signe de $f$.**
Sur $[0,1]$, on a $x\ge0$ et $1-x\ge0$, donc $f(x)=6x(1-x)=6x-6x^2$ est positif ou nul. L'aire sous sa courbe et l'axe des abscisses est donc l'intégrale de $f$ sur $[0,1]$.
**Étape 2 — Calculer l'intégrale.**
Une primitive de $6x-6x^2$ est $3x^2-2x^3$. Ainsi $\int_0^1 (6x-6x^2)\,dx=[3x^2-2x^3]_0^1=3-2=1$.
**Étape 3 — Conclure.**
L'aire cherchée vaut $1$ u.a. Le signe positif de la fonction sur tout l'intervalle permet d'affirmer que l'intégrale obtenue est bien l'aire géométrique, sans valeur absolue supplémentaire.

> **Conclusion.** La réponse est $\boxed{1}$.`,
    r`**Étape 1 — Comparer les deux courbes.**
Sur $[0,1]$, on a $x\ge x^2$, car $x-x^2=x(1-x)\ge0$. La courbe de $y=x$ est donc au-dessus de celle de $y=x^2$, et l'aire du domaine compris entre elles vaut $\int_0^1 (x-x^2)\,dx$.
**Étape 2 — Calculer.**
Une primitive de $x-x^2$ est $\frac{x^2}{2}-\frac{x^3}{3}$. On obtient $\int_0^1 (x-x^2)\,dx=\left[\frac{x^2}{2}-\frac{x^3}{3}\right]_0^1=\frac{1}{2}-\frac{1}{3}=\frac{1}{6}$.
**Étape 3 — Choisir.**
L'aire vaut $\frac{1}{6}$ u.a. La proposition D est correcte. La proposition A oublie la soustraction de $\frac{x^3}{3}$, B est l'aire sous $y=x$ seule et C est trop petite.

> **Conclusion.** La bonne réponse est la proposition D : « $\frac{1}{6}$ u.a. ».`,
    r`**Étape 1 — Gérer le signe de $f$.**
Si $f\le0$ sur $[a,b]$, la courbe est située sous l'axe des abscisses. L'intégrale $\int_a^b f(x)\,dx$ est alors négative ou nulle, tandis que l'aire géométrique doit être positive ou nulle.
**Étape 2 — Écrire la formule.**
Pour obtenir l'aire, on change le signe de l'intégrale : $\mathcal{A}=-\int_a^b f(x)\,dx$. Cette formule est cohérente avec le cas général $\int_a^b \lvert f(x)\rvert\,dx$, car $\lvert f\rvert=-f$ lorsque $f\le0$.
**Étape 3 — Conclure.**
La formule proposée par l'énoncé est exacte. L'affirmation est donc vraie, à condition de ne pas oublier le signe moins devant l'intégrale.

> **Conclusion.** La réponse est « vrai ».`,
    r`**Étape 1 — Vérifier A et B.**
A : si $f\ge0$, le domaine est au-dessus de l'axe et l'aire vaut $\int_a^b f(x)\,dx$. A est vraie. B : si $f\le0$, la courbe est sous l'axe et l'aire vaut $-\int_a^b f(x)\,dx$. B est vraie.
**Étape 2 — Vérifier C et réfuter D.**
C : en général, on prend la valeur absolue de $f$ pour rendre toutes les portions positives, donc $\mathcal{A}=\int_a^b \lvert f(x)\rvert\,dx$. C est vraie. D : une aire géométrique est toujours positive ou nulle ; elle ne peut pas être négative. D est fausse.
**Étape 3 — Conclure.**
Les affirmations vraies sont A, B et C.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Si $f\ge0$ sur $[a,b]$, l'aire vaut $\int_a^b f(x)\,dx$. », la proposition B : « Si $f\le0$ sur $[a,b]$, l'aire vaut $-\int_a^b f(x)\,dx$. » et la proposition C : « En général, l'aire entre la courbe et l'axe des abscisses vaut $\int_a^b \lvert f(x)\rvert\,dx$. ».`,
    r`**Étape 1 — Identifier la courbe supérieure.**
Sur $[0,2]$, on compare $2x$ et $x^2$ : $2x-x^2=x(2-x)\ge0$. La droite $y=2x$ est donc au-dessus de la parabole $y=x^2$, et l'aire cherchée vaut $\int_0^2 (2x-x^2)\,dx$.
**Étape 2 — Calculer l'intégrale.**
Une primitive de $2x-x^2$ est $x^2-\frac{x^3}{3}$. Ainsi $\int_0^2 (2x-x^2)\,dx=\left[x^2-\frac{x^3}{3}\right]_0^2=4-\frac{8}{3}=\frac{12}{3}-\frac{8}{3}=\frac{4}{3}$.
**Étape 3 — Choisir.**
L'aire vaut $\frac{4}{3}$ u.a. La proposition A est correcte. La proposition B est l'intégrale de $2x$ seule, C oublie le facteur $2$ et D oublie la division par $3$.

> **Conclusion.** La bonne réponse est la proposition A : « $\frac{4}{3}$ u.a. ».`,
    r`**Étape 1 — Vérifier le signe de $f$.**
Sur $[0,2]$, la fonction $f(x)=x^3$ est positive ou nulle. L'aire sous sa courbe et l'axe des abscisses est donc égale à l'intégrale de $f$ sur $[0,2]$.
**Étape 2 — Calculer l'intégrale.**
Une primitive de $x^3$ est $\frac{x^4}{4}$. On obtient $\int_0^2 x^3\,dx=\left[\frac{x^4}{4}\right]_0^2=\frac{16}{4}-0=4$.
**Étape 3 — Conclure.**
L'aire cherchée vaut $4$ u.a. On peut vérifier que la primitive s'annule bien en $0$ et que sa dérivée redonne $x^3$, ce qui valide le calcul.

> **Conclusion.** La réponse est $\boxed{4}$.`,
    r`**Étape 1 — Constater que la fonction est négative.**
Sur $[0,3]$, la fonction $f(x)=-x$ est négative ou nulle. L'aire entre sa courbe et l'axe des abscisses vaut donc $-\int_0^3 (-x)\,dx=\int_0^3 x\,dx$.
**Étape 2 — Calculer.**
On a $\int_0^3 x\,dx=\left[\frac{x^2}{2}\right]_0^3=\frac{9}{2}$. Géométriquement, le domaine est un triangle rectangle de base $3$ et de hauteur $3$, d'aire $\frac{3\times3}{2}=\frac{9}{2}$.
**Étape 3 — Choisir.**
L'aire vaut $\frac{9}{2}$ u.a. La proposition A est correcte. La proposition B est négative et donc impossible, C oublie le facteur $\frac{1}{2}$ et D utilise une hauteur $1$.

> **Conclusion.** La bonne réponse est la proposition A : « $\frac{9}{2}$ u.a. ».`,
    r`**Étape 1 — Vérifier A et B.**
A : sur $[0,3]$, $f(x)=2\ge0$, donc l'aire vaut $\int_0^3 2\,dx=6$. A est vraie. B : sur $[0,2]$, $f(x)=x\ge0$, donc l'aire vaut $\int_0^2 x\,dx=\left[\frac{x^2}{2}\right]_0^2=2$. B est vraie.
**Étape 2 — Vérifier C et réfuter D.**
C : sur $[0,2]$, $f(x)=x^2\ge0$, donc l'aire vaut $\int_0^2 x^2\,dx=\left[\frac{x^3}{3}\right]_0^2=\frac{8}{3}$. C est vraie. D : sur $[1,5]$, l'aire sous $f(x)=3$ vaut $3\times(5-1)=12$, et non $15$. D est fausse.
**Étape 3 — Conclure.**
Les affirmations vraies sont A, B et C.

> **Conclusion.** Les bonnes réponses sont la proposition A : « L'aire sous la courbe de $f(x)=2$ sur $[0,3]$ vaut $6$ u.a. », la proposition B : « L'aire sous la courbe de $f(x)=x$ sur $[0,2]$ vaut $2$ u.a. » et la proposition C : « L'aire sous la courbe de $f(x)=x^2$ sur $[0,2]$ vaut $\frac{8}{3}$ u.a. ».`,
    r`**Étape 1 — Vérifier A et B.**
A : dans un repère orthogonal, l'unité d'aire est l'aire du rectangle de côtés les unités graduées sur les deux axes. A est vraie. B : sur $[0,3]$, $x^2\ge0$ et $\int_0^3 x^2\,dx=\left[\frac{x^3}{3}\right]_0^3=9$, donc l'aire vaut $9$ u.a. B est vraie.
**Étape 2 — Vérifier C et réfuter D.**
C : sur $[0,1]$, $x\ge x^2$, donc l'aire entre les deux courbes vaut $\int_0^1 (x-x^2)\,dx=\frac{1}{2}-\frac{1}{3}=\frac{1}{6}$. C est vraie. D : une aire géométrique est toujours positive ou nulle, même si la courbe passe sous l'axe ; c'est l'intégrale algébrique qui peut être négative. D est fausse.
**Étape 3 — Conclure.**
Les affirmations vraies sont A, B et C.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Dans un repère orthogonal, l'unité d'aire est l'aire d'un rectangle de côtés les unités graduées sur les deux axes. », la proposition B : « L'aire sous la courbe de $f(x)=x^2$ sur $[0,3]$ vaut $9$ u.a. » et la proposition C : « L'aire entre les courbes de $y=x$ et $y=x^2$ sur $[0,1]$ vaut $\frac{1}{6}$ u.a. ».`,
  ],
  "tle-integration-p6-s1": [
    r`**Étape 1 — Se placer dans le cas d'une fonction positive.**
Lorsque $f\ge0$ sur $[a,b]$, la courbe de $f$ est située au-dessus de l'axe des abscisses. Le domaine délimité par la courbe, l'axe et les droites $x=a$ et $x=b$ a une aire positive.
**Étape 2 — Relier l'intégrale et l'aire.**
Par définition, cette aire, exprimée en unités d'aire, est égale à l'intégrale $\int_a^b f(x)\,dx$. Il n'y a ni signe à changer ni valeur absolue à ajouter dans ce cas.
**Étape 3 — Choisir.**
La proposition A est correcte. B est fausse car le résultat est positif, C et D confondent l'intégrale avec une pente ou une dérivée.

> **Conclusion.** La bonne réponse est la proposition A : « l'aire sous la courbe, exprimée en unités d'aire ».`,
    r`**Étape 1 — Chercher une primitive.**
La fonction $x\mapsto x$ est positive sur $[0,2]$. Une primitive de $x$ est $\frac{x^2}{2}$, donc $\int_0^2 x\,dx=\left[\frac{x^2}{2}\right]_0^2$.
**Étape 2 — Calculer aux bornes.**
On remplace $x$ par $2$ puis par $0$ : $\frac{2^2}{2}-\frac{0^2}{2}=\frac{4}{2}-0=2$. Géométriquement, le domaine est un triangle de base $2$ et de hauteur $2$.
**Étape 3 — Conclure.**
L'intégrale vaut $2$, ce qui correspond à l'aire du triangle $\frac{2\times2}{2}=2$. La réponse numérique demandée est donc $2$.

> **Conclusion.** La réponse est $\boxed{2}$.`,
    r`**Étape 1 — Calculer une primitive.**
Une primitive de $x$ est $\frac{x^2}{2}$. Ainsi $\int_{-1}^1 x\,dx=\left[\frac{x^2}{2}\right]_{-1}^1$.
**Étape 2 — Évaluer aux bornes.**
On obtient $\frac{1^2}{2}-\frac{(-1)^2}{2}=\frac{1}{2}-\frac{1}{2}=0$. Ce résultat s'explique aussi par la symétrie : la fonction $x\mapsto x$ est impaire et l'intervalle $[-1,1]$ est centré en $0$.
**Étape 3 — Choisir.**
L'intégrale vaut $0$, donc la proposition B est correcte. Attention : l'aire géométrique entre la droite $y=x$ et l'axe des abscisses sur $[-1,1]$ vaut $1$, car les deux triangles ont une aire totale $2\times\frac{1}{2}=1$.

> **Conclusion.** La bonne réponse est la proposition B : « $0$ ».`,
    r`**Étape 1 — Utiliser la linéarité et le signe.**
Si $f(x)\le0$ sur $[a,b]$, alors $-f(x)\ge0$. L'intégrale d'une fonction positive sur un intervalle orienté dans le sens croissant est positive ou nulle, donc $\int_a^b (-f(x))\,dx\ge0$.
**Étape 2 — Changer de signe.**
Par linéarité, $\int_a^b (-f(x))\,dx=-\int_a^b f(x)\,dx$. L'inégalité précédente devient donc $-\int_a^b f(x)\,dx\ge0$, ce qui équivaut à $\int_a^b f(x)\,dx\le0$.
**Étape 3 — Conclure.**
L'intégrale d'une fonction négative ou nulle sur $[a,b]$ est bien négative ou nulle. L'affirmation proposée est donc vraie ; c'est l'aire géométrique qui reste positive.

> **Conclusion.** La réponse est « vrai ».`,
    r`**Étape 1 — Identifier une primitive.**
La fonction $f(x)=2x$ est positive sur $[0,3]$. Une primitive de $2x$ est $x^2$, donc $\int_0^3 2x\,dx=[x^2]_0^3$.
**Étape 2 — Calculer.**
On remplace $x$ par $3$ puis par $0$ : $3^2-0^2=9-0=9$. On peut aussi voir le domaine sous la droite $y=2x$ comme un triangle de base $3$ et de hauteur $f(3)=6$.
**Étape 3 — Conclure.**
L'intégrale vaut $9$, et l'aire du triangle vaut $\frac{3\times6}{2}=9$, ce qui confirme le calcul. La réponse numérique est donc $9$.

> **Conclusion.** La réponse est $\boxed{9}$.`,
    r`**Étape 1 — Trouver une primitive de $\sin x$.**
La fonction $\sin x$ change de signe sur $[0,2\pi]$ : elle est positive sur $[0,\pi]$ et négative sur $[\pi,2\pi]$. Une primitive de $\sin x$ est $-\cos x$.
**Étape 2 — Calculer l'intégrale.**
On a $\int_0^{2\pi} \sin x\,dx=[-\cos x]_0^{2\pi}=-\cos(2\pi)-(-\cos 0)=-1-(-1)=0$. Les contributions positive et négative se compensent exactement.
**Étape 3 — Choisir.**
L'intégrale algébrique vaut $0$, donc la proposition A est correcte. L'aire géométrique, elle, vaut $4$ : elle n'est pas nulle car elle compte toujours les deux arches positivement.

> **Conclusion.** La bonne réponse est la proposition A : « $0$ ».`,
    r`**Étape 1 — Reconnaître que la fonction change de signe.**
Sur $[0,2]$, la fonction $x-3$ est strictement négative. Son intégrale est donc négative, ce qui est cohérent avec le résultat attendu. Une primitive de $x-3$ est $\frac{x^2}{2}-3x$.
**Étape 2 — Calculer aux bornes.**
On obtient $\int_0^2 (x-3)\,dx=\left[\frac{x^2}{2}-3x\right]_0^2=\left(\frac{4}{2}-6\right)-(0-0)=2-6=-4$.
**Étape 3 — Conclure.**
L'intégrale vaut $-4$. L'aire géométrique correspondante serait $4$ u.a., car il faudrait prendre la valeur absolue de la fonction négative. La réponse numérique demandée est donc $-4$.

> **Conclusion.** La réponse est $\boxed{-4}$.`,
    r`**Étape 1 — Vérifier la positivité sur $[0,\pi]$.**
Sur $[0,\pi]$, la fonction $\sin x$ est positive ou nulle. Son intégrale correspond donc directement à l'aire géométrique sous la courbe. Une primitive de $\sin x$ est $-\cos x$.
**Étape 2 — Calculer.**
On a $\int_0^{\pi} \sin x\,dx=[-\cos x]_0^{\pi}=-\cos\pi-(-\cos 0)=-(-1)-(-1)=1+1=2$.
**Étape 3 — Choisir.**
L'intégrale vaut $2$, donc la proposition B est correcte. La proposition A est fausse car les bornes donnent $2$, et les propositions C et D proposent des valeurs négatives ou trop grandes.

> **Conclusion.** La bonne réponse est la proposition B : « $2$ ».`,
    r`**Étape 1 — Calculer l'intégrale algébrique.**
Sur $[0,2\pi]$, on a $\int_0^{2\pi} \sin x\,dx=[-\cos x]_0^{2\pi}=-1-(-1)=0$. L'intégrale algébrique est donc nulle, car l'arche positive et l'arche négative se compensent.
**Étape 2 — Calculer l'aire géométrique.**
L'aire géométrique vaut $\int_0^{2\pi} \lvert \sin x\rvert\,dx$. Chaque arche sur un intervalle de longueur $\pi$ a une aire égale à $2$, donc l'aire totale vaut $2+2=4$.
**Étape 3 — Conclure.**
L'intégrale vaut $0$ alors que l'aire géométrique vaut $4$. Ces deux nombres sont différents, donc l'affirmation qui les prétend égaux est fausse.

> **Conclusion.** La réponse est « faux ».`,
    r`**Étape 1 — Chercher une primitive.**
La fonction $1-x$ est positive sur $[0,1]$. Une primitive de $1-x$ est $x-\frac{x^2}{2}$. Ainsi $\int_0^1 (1-x)\,dx=\left[x-\frac{x^2}{2}\right]_0^1$.
**Étape 2 — Calculer.**
On obtient $\left(1-\frac{1}{2}\right)-(0-0)=\frac{1}{2}=0{,}5$. Géométriquement, le domaine est un triangle de base $1$ et de hauteur $1$, donc d'aire $\frac{1\times1}{2}=\frac{1}{2}$.
**Étape 3 — Conclure.**
L'intégrale vaut $0{,}5$, ce qui est cohérent avec l'aire du triangle. La réponse numérique attendue est donc $0.5$.

> **Conclusion.** La réponse est $\boxed{0.5}$.`,
    r`**Étape 1 — Remarquer la parité.**
La fonction $x\mapsto x^3$ est impaire : $(-x)^3=-x^3$. L'intervalle $[-2,2]$ est symétrique par rapport à $0$, donc les aires algébriques des parties situées à gauche et à droite de l'axe des ordonnées se compensent.
**Étape 2 — Calculer pour vérifier.**
Une primitive de $x^3$ est $\frac{x^4}{4}$. On a $\int_{-2}^2 x^3\,dx=\left[\frac{x^4}{4}\right]_{-2}^2=\frac{16}{4}-\frac{16}{4}=0$.
**Étape 3 — Choisir.**
L'intégrale vaut $0$, donc la proposition C est correcte. Les propositions A, B et D sont non nulles et ne tiennent pas compte de la compensation entre les deux moitiés de l'intervalle.

> **Conclusion.** La bonne réponse est la proposition C : « $0$ ».`,
    r`**Étape 1 — Découper selon le signe.**
Sur $[0,2]$, la quantité $x-1$ est négative sur $[0,1]$ et positive sur $[1,2]$. Pour calculer l'intégrale de la valeur absolue, on découpe donc en deux : $\int_0^1 (1-x)\,dx+\int_1^2 (x-1)\,dx$.
**Étape 2 — Calculer chaque morceau.**
Le premier vaut $\left[x-\frac{x^2}{2}\right]_0^1=\frac{1}{2}$. Le second vaut $\left[\frac{x^2}{2}-x\right]_1^2=(2-2)-(\frac{1}{2}-1)=\frac{1}{2}$. La somme vaut donc $1$.
**Étape 3 — Conclure.**
L'intégrale de $\lvert x-1\rvert$ sur $[0,2]$ vaut $1$. Géométriquement, on obtient deux triangles de base $1$ et de hauteur $1$, chacun d'aire $\frac{1}{2}$, soit une aire totale de $1$.

> **Conclusion.** La réponse est $\boxed{1}$.`,
    r`**Étape 1 — Utiliser la parité de la valeur absolue.**
La fonction $x\mapsto \lvert x\rvert$ est paire. Sur $[-1,1]$, l'aire géométrique est donc le double de l'aire sur $[0,1]$. Comme $\lvert x\rvert=x$ pour $x\ge0$, on a $\int_{-1}^1 \lvert x\rvert\,dx=2\int_0^1 x\,dx$.
**Étape 2 — Calculer.**
On obtient $2\left[\frac{x^2}{2}\right]_0^1=2\times\frac{1}{2}=1$. Directement, le domaine forme deux triangles de base $1$ et de hauteur $1$, chacun d'aire $\frac{1}{2}$.
**Étape 3 — Choisir.**
L'intégrale vaut $1$, donc la proposition C est correcte. La proposition A oublie que la valeur absolue rend la fonction positive, B oublie un triangle et D compte deux fois l'aire totale.

> **Conclusion.** La bonne réponse est la proposition C : « $1$ ».`,
    r`**Étape 1 — Comprendre l'effet des changements de signe.**
Lorsque $f$ est positive sur une partie de $[a,b]$ et négative sur une autre, l'intégrale algébrique additionne les aires avec des signes opposés. L'aire géométrique, elle, additionne les valeurs absolues et reste strictement positive si $f$ n'est pas identiquement nulle.
**Étape 2 — Donner un exemple.**
Pour $f(x)=\sin x$ sur $[0,2\pi]$, on a $\int_0^{2\pi} \sin x\,dx=0$, car les deux arches se compensent. Pourtant l'aire géométrique vaut $4$, puisque chaque arche a une aire égale à $2$.
**Étape 3 — Conclure.**
Une intégrale algébrique nulle peut donc correspondre à une aire géométrique strictement positive. L'affirmation proposée est vraie ; il ne faut pas confondre les deux notions.

> **Conclusion.** La réponse est « vrai ».`,
    r`**Étape 1 — Vérifier A et B.**
A : si $f$ change de signe, les parties négatives diminuent l'intégrale algébrique, tandis que la valeur absolue les rend positives. Ainsi $\int_a^b f$ peut être strictement inférieure à $\int_a^b \lvert f\rvert$. A est vraie. B : l'aire géométrique entre la courbe et l'axe est par définition $\int_a^b \lvert f(x)\rvert\,dx$. B est vraie.
**Étape 2 — Vérifier D et réfuter C.**
D : $\int_0^{2\pi} \sin x\,dx=[-\cos x]_0^{2\pi}=0$. D est vraie. C : l'intégrale algébrique peut être négative, par exemple $\int_0^2 (x-3)\,dx=-4$. C est fausse.
**Étape 3 — Conclure.**
Les affirmations vraies sont A, B et D.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Si $f$ change de signe, $\int_a^b f(x)\,dx$ peut être strictement inférieure à $\int_a^b \lvert f(x)\rvert\,dx$. », la proposition B : « L'aire géométrique entre la courbe et l'axe des abscisses vaut $\int_a^b \lvert f(x)\rvert\,dx$. » et la proposition D : « $\int_0^{2\pi} \sin x\,dx=0$. ».`,
    r`**Étape 1 — Remarquer que la fonction est impaire.**
La fonction $f(x)=x^3+x$ vérifie $f(-x)=(-x)^3+(-x)=-(x^3+x)=-f(x)$. Elle est donc impaire, et l'intervalle $[-1,1]$ est symétrique par rapport à $0$.
**Étape 2 — Conclure par symétrie.**
L'intégrale d'une fonction impaire sur un intervalle symétrique est nulle : les aires algébriques positive et négative se compensent exactement. On peut le vérifier avec la primitive $\frac{x^4}{4}+\frac{x^2}{2}$, qui est paire et prend la même valeur en $-1$ et en $1$.
**Étape 3 — Choisir.**
L'intégrale vaut $0$, donc la proposition D est correcte. Les autres propositions sont non nulles et oublient la compensation entre les deux moitiés de l'intervalle.

> **Conclusion.** La bonne réponse est la proposition D : « $0$ ».`,
    r`**Étape 1 — Découper l'intervalle au point où la valeur absolue change de signe.**
Sur $[0,4]$, la quantité $x-2$ est négative sur $[0,2]$ et positive sur $[2,4]$. Ainsi $\int_0^4 \lvert x-2\rvert\,dx=\int_0^2 (2-x)\,dx+\int_2^4 (x-2)\,dx$.
**Étape 2 — Calculer chaque intégrale.**
La première vaut $\left[2x-\frac{x^2}{2}\right]_0^2=4-2=2$. La seconde vaut $\left[\frac{x^2}{2}-2x\right]_2^4=(8-8)-(2-4)=2$. La somme vaut donc $4$.
**Étape 3 — Conclure.**
L'intégrale cherchée vaut $4$. Géométriquement, on obtient deux triangles de base $2$ et de hauteur $2$, chacun d'aire $\frac{2\times2}{2}=2$, pour une aire totale de $4$.

> **Conclusion.** La réponse est $\boxed{4}$.`,
    r`**Étape 1 — Chercher une primitive.**
Une primitive de $x$ est $\frac{x^2}{2}$. On calcule donc $\int_{-1}^2 x\,dx=\left[\frac{x^2}{2}\right]_{-1}^2$.
**Étape 2 — Évaluer aux bornes.**
On remplace $x$ par $2$ puis par $-1$ : $\frac{2^2}{2}-\frac{(-1)^2}{2}=\frac{4}{2}-\frac{1}{2}=2-\frac{1}{2}=\frac{3}{2}$.
**Étape 3 — Choisir.**
L'intégrale vaut $\frac{3}{2}$, donc la proposition B est correcte. Remarquons que la partie négative sur $[-1,0]$ retire $\frac{1}{2}$ à l'aire positive $\frac{4}{2}=2$ située sur $[0,2]$.

> **Conclusion.** La bonne réponse est la proposition B : « $\frac{3}{2}$ ».`,
    r`**Étape 1 — Vérifier A et B.**
A : une primitive de $x^2-2x$ est $\frac{x^3}{3}-x^2$. Donc $\int_0^3 (x^2-2x)\,dx=\left[\frac{x^3}{3}-x^2\right]_0^3=9-9=0$. A est vraie. B : la fonction $x^2-2x$ n'est pas identiquement nulle sur $[0,3]$ et change de signe ; sa valeur absolue est positive sur une partie de l'intervalle, donc l'intégrale correspondante est strictement positive. B est vraie.
**Étape 2 — Vérifier C et réfuter D.**
C : $\int_{-1}^2 x\,dx=\left[\frac{x^2}{2}\right]_{-1}^2=2-\frac{1}{2}=\frac{3}{2}$. C est vraie. D : l'aire géométrique vaut $\int_0^3 \lvert x^2-2x\rvert\,dx>0$, elle n'est donc pas nulle. D est fausse.
**Étape 3 — Conclure.**
Les affirmations vraies sont A, B et C.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $\int_0^3 (x^2-2x)\,dx=0$. », la proposition B : « $\int_0^3 \lvert x^2-2x\rvert\,dx>0$. » et la proposition C : « $\int_{-1}^2 x\,dx=\frac{3}{2}$. ».`,
    r`**Étape 1 — Vérifier A et B.**
A : $\int_0^{2\pi} \sin x\,dx=[-\cos x]_0^{2\pi}=-1-(-1)=0$. A est vraie. B : sur $[0,2\pi]$, la sinusoïde forme deux arches de part et d'autre de l'axe, chacune d'aire égale à $2$, donc l'aire géométrique totale vaut $4$. B est vraie.
**Étape 2 — Vérifier C et réfuter D.**
C : sur un intervalle de longueur $\pi$, l'aire d'une arche vaut $\int_0^{\pi} \sin x\,dx=[-\cos x]_0^{\pi}=2$. C est vraie. D : $\int_0^{\pi} \sin x\,dx=2$, et non $0$, car $\sin x\ge0$ sur $[0,\pi]$. D est fausse.
**Étape 3 — Conclure.**
Les affirmations vraies sont A, B et C.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $\int_0^{2\pi} \sin x\,dx=0$. », la proposition B : « L'aire géométrique entre la sinusoïde et l'axe des abscisses sur $[0,2\pi]$ vaut $4$. » et la proposition C : « Chaque arche de la sinusoïde sur un intervalle de longueur $\pi$ a une aire égale à $2$. ».`,
  ],
  "tle-integration-p6-s2": [
    r`**Étape 1 — Chercher les points d'intersection.**
Les courbes de $f$ et de $g$ se rencontrent aux points dont les abscisses vérifient $f(x)=g(x)$. Ces abscisses délimitent les sous-intervalles sur lesquels l'ordre des deux courbes reste constant.
**Étape 2 — Expliquer l'utilité de cette étape.**
Sans connaître les intersections, on ne sait pas quelle courbe est au-dessus de l'autre. Or l'aire entre les courbes se calcule en intégrant la courbe du dessus moins celle du dessous, éventuellement après découpage.
**Étape 3 — Choisir.**
La proposition A est correcte. B ne donne qu'une information ponctuelle, C additionne les fonctions sans logique d'aire et D calcule une dérivée qui ne donne pas les bornes.

> **Conclusion.** La bonne réponse est la proposition A : « résoudre l'équation $f(x)=g(x)$ pour trouver les abscisses d'intersection ».`,
    r`**Étape 1 — Comparer les deux courbes.**
Pour $0\le x\le2$, on compare $x+1$ et $1$ : la différence est $(x+1)-1=x\ge0$. La droite $y=x+1$ est donc au-dessus de la droite $y=1$ sur tout l'intervalle.
**Étape 2 — Intégrer la différence.**
L'aire cherchée vaut $\int_0^2 (x+1-1)\,dx=\int_0^2 x\,dx=\left[\frac{x^2}{2}\right]_0^2=\frac{4}{2}=2$.
**Étape 3 — Conclure.**
L'aire du domaine compris entre les deux courbes vaut $2$ u.a. Géométriquement, le domaine est un triangle de base $2$ et de hauteur $2$, ce qui redonne bien une aire égale à $2$.

> **Conclusion.** La réponse est $\boxed{2}$.`,
    r`**Étape 1 — Étudier la différence.**
Sur $[0,1]$, on calcule $x-x^2=x(1-x)$. Comme $x\ge0$ et $1-x\ge0$, ce produit est positif ou nul. Donc $x\ge x^2$ sur $[0,1]$.
**Étape 2 — Interpréter graphiquement.**
La quantité $x-x^2$ représente l'écart vertical entre la droite $y=x$ et la parabole $y=x^2$. Cet écart étant positif, la droite $y=x$ est située au-dessus de la parabole sur $[0,1]$.
**Étape 3 — Choisir.**
La proposition B est correcte. La proposition A inverse l'ordre, la proposition C est fausse car les courbes ne coïncident qu'en $x=0$ et $x=1$, et la proposition D ignore une comparaison pourtant possible.

> **Conclusion.** La bonne réponse est la proposition B : « la courbe de $y=x$ ».`,
    r`**Étape 1 — Rappeler la règle de calcul.**
L'aire entre deux courbes est toujours positive ou nulle. Sur chaque sous-intervalle où l'ordre est fixe, on intègre la fonction située au-dessus moins celle située au-dessous.
**Étape 2 — Donner un contre-exemple.**
Prenons $f(x)=x$ et $g(x)=x^2$ sur $[0,2]$. Sur $[0,1]$, $f\ge g$ et il faut intégrer $f-g$. Sur $[1,2]$, $g\ge f$ et il faut intégrer $g-f$. Intégrer $f-g$ sur $[0,2]$ sans valeur absolue donnerait $\int_0^2 (x-x^2)\,dx=\frac{2}{3}$, résultat faux.
**Étape 3 — Conclure.**
L'affirmation est donc fausse : il faut tenir compte de l'ordre des courbes et découper l'intervalle aux points d'intersection.

> **Conclusion.** La réponse est « faux ».`,
    r`**Étape 1 — Reconnaître deux courbes horizontales.**
Les courbes $y=3$ et $y=1$ sont deux droites horizontales. Pour $0\le x\le4$, la droite $y=3$ est constamment au-dessus de la droite $y=1$.
**Étape 2 — Calculer l'aire.**
La différence des ordonnées vaut $3-1=2$. L'aire cherchée est donc $\int_0^4 (3-1)\,dx=\int_0^4 2\,dx=[2x]_0^4=8$.
**Étape 3 — Conclure.**
Le domaine est un rectangle de largeur $4$ et de hauteur $2$, d'aire $4\times2=8$. L'intégrale redonne bien ce résultat. L'aire demandée est donc $8$ u.a.

> **Conclusion.** La réponse est $\boxed{8}$.`,
    r`**Étape 1 — Écrire l'équation d'intersection.**
Les abscisses des points d'intersection vérifient $x^2=x$. En regroupant les termes, on obtient $x^2-x=0$.
**Étape 2 — Factoriser et résoudre.**
On factorise $x(x-1)=0$. Un produit de facteurs est nul si et seulement si l'un de ses facteurs est nul, donc $x=0$ ou $x=1$. Les points d'intersection sont donc les deux points d'abscisses $0$ et $1$.
**Étape 3 — Choisir.**
La proposition C est correcte. La proposition A oublie l'origine, la proposition B oublie le point d'abscisse $1$ et la proposition D introduit une abscisse $-1$ qui ne vérifie pas $x^2=x$.

> **Conclusion.** La bonne réponse est la proposition C : « $x=0$ et $x=1$ ».`,
    r`**Étape 1 — Trouver les intersections.**
On résout $x+2=x^2$, soit $x^2-x-2=0$. Le discriminant vaut $\Delta=1+8=9$, donc les solutions sont $x=\frac{1-3}{2}=-1$ et $x=\frac{1+3}{2}=2$.
**Étape 2 — Déterminer la courbe supérieure et intégrer.**
Entre $-1$ et $2$, on a $x+2\ge x^2$. L'aire vaut donc $\int_{-1}^2 (x+2-x^2)\,dx=\left[\frac{x^2}{2}+2x-\frac{x^3}{3}\right]_{-1}^2$. On obtient $\left(2+4-\frac{8}{3}\right)-\left(\frac{1}{2}-2+\frac{1}{3}\right)=\frac{10}{3}-\left(-\frac{7}{6}\right)=\frac{27}{6}=\frac{9}{2}$.
**Étape 3 — Conclure.**
L'aire cherchée vaut $\frac{9}{2}=4{,}5$ u.a. La réponse numérique attendue est donc $4.5$.

> **Conclusion.** La réponse est $\boxed{4.5}$.`,
    r`**Étape 1 — Comparer les courbes sur $[0,2]$.**
On résout $x^2=2x$, soit $x(x-2)=0$ : les intersections sont en $x=0$ et $x=2$. Sur $]0,2[$, on a $2x-x^2=x(2-x)>0$, donc la droite $y=2x$ est au-dessus de la parabole $y=x^2$.
**Étape 2 — Calculer l'intégrale.**
L'aire vaut $\int_0^2 (2x-x^2)\,dx=\left[x^2-\frac{x^3}{3}\right]_0^2=4-\frac{8}{3}=\frac{12}{3}-\frac{8}{3}=\frac{4}{3}$.
**Étape 3 — Choisir.**
L'aire est $\frac{4}{3}$ u.a. La proposition D est correcte. La proposition A est l'aire sous $2x$ seule, B oublie un facteur et C oublie la division par $3$.

> **Conclusion.** La bonne réponse est la proposition D : « $\frac{4}{3}$ u.a. ».`,
    r`**Étape 1 — Justifier le découpage.**
Lorsque l'ordre des courbes change, la différence $f(x)-g(x)$ change de signe. Pour obtenir une aire positive, il faut prendre la valeur absolue de cette différence, ce qui revient à découper l'intervalle aux points d'intersection.
**Étape 2 — Formuler la règle sur un sous-intervalle.**
Sur un sous-intervalle où $f\ge g$, l'aire entre les courbes vaut $\int (f(x)-g(x))\,dx$. Si $g\ge f$, elle vaut $\int (g(x)-f(x))\,dx$. Dans les deux cas, on intègre la courbe du dessus moins celle du dessous.
**Étape 3 — Conclure.**
L'affirmation proposée est donc vraie. Cette méthode garantit que chaque contribution à l'aire est positive ou nulle.

> **Conclusion.** La réponse est « vrai ».`,
    r`**Étape 1 — Vérifier l'ordre des courbes.**
Sur $[0,1]$, on compare $2-x$ et $x$ : la différence $(2-x)-x=2-2x=2(1-x)$ est positive ou nulle. La droite $y=2-x$ est donc au-dessus de la droite $y=x$ sur $[0,1]$.
**Étape 2 — Calculer l'aire.**
L'aire vaut $\int_0^1 (2-2x)\,dx=\left[2x-x^2\right]_0^1=2-1=1$. Géométriquement, le domaine est un triangle de base $1$ et de hauteur $1$, d'aire $\frac{1}{2}$ ? Attention : les sommets sont $(0,2)$, $(1,1)$ et $(0,1)$, ce qui donne bien une aire de $1$.
**Étape 3 — Conclure.**
Le calcul par l'intégrale donne $1$ u.a. et le triangle rectangle de base $1$ et de hauteur $2$ donne $\frac{1\times2}{2}=1$. La réponse numérique est donc $1$.

> **Conclusion.** La réponse est $\boxed{1}$.`,
    r`**Étape 1 — Trouver les intersections.**
On résout $x^2=x+2$, soit $x^2-x-2=0$. Les solutions sont $x=-1$ et $x=2$. Entre ces deux abscisses, la droite $y=x+2$ est au-dessus de la parabole $y=x^2$, car $x+2-x^2=-(x-2)(x+1)\ge0$ sur $[-1,2]$.
**Étape 2 — Calculer l'intégrale.**
L'aire vaut $\int_{-1}^2 (x+2-x^2)\,dx=\left[\frac{x^2}{2}+2x-\frac{x^3}{3}\right]_{-1}^2$. On obtient $\left(2+4-\frac{8}{3}\right)-\left(\frac{1}{2}-2+\frac{1}{3}\right)=\frac{10}{3}+\frac{7}{6}=\frac{9}{2}$.
**Étape 3 — Choisir.**
L'aire vaut $\frac{9}{2}$ u.a. La proposition B est correcte. La proposition A oublie une partie du domaine, C oublie le facteur $\frac{1}{2}$ dans la primitive et D est double.

> **Conclusion.** La bonne réponse est la proposition B : « $\frac{9}{2}$ u.a. ».`,
    r`**Étape 1 — Comparer les courbes sur $[0,1]$.**
Pour $0\le x\le1$, on a $x\ge x^3$, car $x-x^3=x(1-x^2)\ge0$. La droite $y=x$ est donc au-dessus de la courbe $y=x^3$, et l'aire cherchée vaut $\int_0^1 (x-x^3)\,dx$.
**Étape 2 — Calculer.**
Une primitive de $x-x^3$ est $\frac{x^2}{2}-\frac{x^4}{4}$. Ainsi $\int_0^1 (x-x^3)\,dx=\left[\frac{x^2}{2}-\frac{x^4}{4}\right]_0^1=\frac{1}{2}-\frac{1}{4}=\frac{1}{4}$.
**Étape 3 — Conclure.**
L'aire vaut $\frac{1}{4}=0{,}25$ u.a. La réponse numérique demandée est donc $0.25$. Le résultat est bien positif, conformément à la définition d'une aire.

> **Conclusion.** La réponse est $\boxed{0.25}$.`,
    r`**Étape 1 — Utiliser la parité.**
Les fonctions $x\mapsto x$ et $x\mapsto x^3$ sont impaires, donc leur différence $x-x^3$ est impaire. Sur $[-1,1]$, les aires entre les courbes pour $x\ge0$ et pour $x\le0$ sont symétriques et égales.
**Étape 2 — Calculer sur $[0,1]$.**
Sur $[0,1]$, on a $x\ge x^3$, donc l'aire sur $[0,1]$ vaut $\int_0^1 (x-x^3)\,dx=\left[\frac{x^2}{2}-\frac{x^4}{4}\right]_0^1=\frac{1}{4}$. Par symétrie, l'aire totale vaut $2\times\frac{1}{4}=\frac{1}{2}$.
**Étape 3 — Choisir.**
L'aire vaut $\frac{1}{2}$ u.a. La proposition D est correcte. La proposition A donne seulement la moitié de l'aire, B confond aire et intégrale algébrique nulle, et C est trop grande.

> **Conclusion.** La bonne réponse est la proposition D : « $\frac{1}{2}$ u.a. ».`,
    r`**Étape 1 — Chercher les intersections.**
On résout $f(x)=g(x)$, c'est-à-dire $x=x^2$ par exemple. Les solutions $x=0$ et $x=1$ partagent l'intervalle en sous-intervalles sur lesquels l'ordre des courbes ne change pas.
**Étape 2 — Justifier le découpage.**
Sur chaque sous-intervalle, on repère la courbe supérieure et on intègre la différence supérieure moins inférieure. Sans découpage, la différence changerait de signe et l'intégrale pourrait retrancher une aire au lieu de l'ajouter.
**Étape 3 — Conclure.**
Découper aux abscisses d'intersection est donc indispensable dès que les courbes se croisent à l'intérieur de $[a,b]$. L'affirmation est vraie.

> **Conclusion.** La réponse est « vrai ».`,
    r`**Étape 1 — Vérifier A, B et C.**
A : les abscisses d'intersection s'obtiennent en résolvant $f(x)=g(x)$. A est vraie. B : le signe de $g(x)-f(x)$ indique quelle courbe est au-dessus sur chaque sous-intervalle. B est vraie. C : sur chaque sous-intervalle, on intègre la différence positive, c'est-à-dire la courbe du dessus moins celle du dessous. C est vraie.
**Étape 2 — Réfuter D.**
D : si l'ordre des courbes change, $f(x)-g(x)$ change de signe. Intégrer cette différence sans valeur absolue revient à faire une aire algébrique et peut donner un résultat négatif ou trop petit. D est fausse.
**Étape 3 — Conclure.**
Les affirmations vraies sont A, B et C.

> **Conclusion.** Les bonnes réponses sont la proposition A : « On résout l'équation $f(x)=g(x)$ pour trouver les abscisses d'intersection. », la proposition B : « On étudie le signe de $g(x)-f(x)$ sur chaque sous-intervalle. » et la proposition C : « On intègre la différence positive sur chaque sous-intervalle. ».`,
    r`**Étape 1 — Trouver les intersections.**
On résout $x^2=2-x$, soit $x^2+x-2=0$. Le discriminant vaut $\Delta=1+8=9$, donc les solutions sont $x=\frac{-1-3}{2}=-2$ et $x=\frac{-1+3}{2}=1$. Sur $[-2,1]$, la droite $y=2-x$ est au-dessus de la parabole $y=x^2$, car $2-x-x^2=-(x-1)(x+2)\ge0$.
**Étape 2 — Calculer l'intégrale.**
L'aire vaut $\int_{-2}^1 (2-x-x^2)\,dx=\left[2x-\frac{x^2}{2}-\frac{x^3}{3}\right]_{-2}^1$. On obtient $\left(2-\frac{1}{2}-\frac{1}{3}\right)-\left(-4-2+\frac{8}{3}\right)=\frac{7}{6}-\left(-\frac{10}{3}\right)=\frac{7}{6}+\frac{20}{6}=\frac{9}{2}$.
**Étape 3 — Choisir.**
L'aire vaut $\frac{9}{2}$ u.a. La proposition C est correcte. La proposition A oublie la borne négative, B et D sont trop petites ou trop grandes.

> **Conclusion.** La bonne réponse est la proposition C : « $\frac{9}{2}$ u.a. ».`,
    r`**Étape 1 — Utiliser la symétrie.**
Les fonctions $x\mapsto x$ et $x\mapsto x^3$ sont impaires, donc la courbe de $y=x$ est au-dessus de celle de $y=x^3$ sur $[0,1]$, et l'ordre s'inverse sur $[-1,0]$. Les deux aires sont égales par symétrie.
**Étape 2 — Calculer l'aire sur $[0,1]$.**
Sur $[0,1]$, $x\ge x^3$ et $\int_0^1 (x-x^3)\,dx=\left[\frac{x^2}{2}-\frac{x^4}{4}\right]_0^1=\frac{1}{2}-\frac{1}{4}=\frac{1}{4}$. L'aire totale vaut donc $2\times\frac{1}{4}=\frac{1}{2}$.
**Étape 3 — Conclure.**
L'aire cherchée vaut $\frac{1}{2}=0{,}5$ u.a. La réponse numérique attendue est donc $0.5$. On ne peut pas intégrer $x-x^3$ sans précaution sur $[-1,1]$, car cette intégrale algébrique est nulle.

> **Conclusion.** La réponse est $\boxed{0.5}$.`,
    r`**Étape 1 — Découper aux intersections.**
On résout $x=x^2$, soit $x(x-1)=0$ : les intersections sont en $x=0$ et $x=1$. Sur $[0,1]$, $x\ge x^2$ ; sur $[1,2]$, $x^2\ge x$. L'aire totale est la somme des aires sur $[0,1]$ et sur $[1,2]$.
**Étape 2 — Calculer chaque aire.**
Sur $[0,1]$, l'aire vaut $\int_0^1 (x-x^2)\,dx=\left[\frac{x^2}{2}-\frac{x^3}{3}\right]_0^1=\frac{1}{6}$. Sur $[1,2]$, elle vaut $\int_1^2 (x^2-x)\,dx=\left[\frac{x^3}{3}-\frac{x^2}{2}\right]_1^2=\left(\frac{8}{3}-2\right)-\left(\frac{1}{3}-\frac{1}{2}\right)=\frac{2}{3}+\frac{1}{6}=\frac{5}{6}$. La somme vaut $\frac{1}{6}+\frac{5}{6}=1$.
**Étape 3 — Choisir.**
L'aire totale vaut $1$ u.a. La proposition C est correcte. La proposition A ne donne que la première partie, B oublie la première et D correspond à une intégrale algébrique sans découpage.

> **Conclusion.** La bonne réponse est la proposition C : « $1$ u.a. ».`,
    r`**Étape 1 — Vérifier A et B.**
A : les courbes $y=x$ et $y=x^2$ se rencontrent lorsque $x=x^2$, soit $x=0$ ou $x=1$. A est vraie. B : sur $[1,2]$, on a $x^2-x=x(x-1)\ge0$, donc $x^2\ge x$. B est vraie.
**Étape 2 — Vérifier C et réfuter D.**
C : sur $[0,1]$, l'aire vaut $\frac{1}{6}$ ; sur $[1,2]$, elle vaut $\frac{5}{6}$. La somme vaut $\frac{1}{6}+\frac{5}{6}=1$. C est vraie. D : l'intégrale $\int_0^2 (x-x^2)\,dx=\left[\frac{x^2}{2}-\frac{x^3}{3}\right]_0^2=2-\frac{8}{3}=-\frac{2}{3}$ est négative et ne représente pas l'aire ; il faut découper en $x=1$. D est fausse.
**Étape 3 — Conclure.**
Les affirmations vraies sont A, B et C.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Les courbes de $y=x$ et de $y=x^2$ se coupent en $x=0$ et $x=1$ sur $[0,2]$. », la proposition B : « Sur $[1,2]$, on a $x^2\ge x$. » et la proposition C : « L'aire totale entre les deux courbes sur $[0,2]$ vaut $1$ u.a. ».`,
    r`**Étape 1 — Vérifier A et B.**
A : une aire géométrique est toujours positive ou nulle, puisqu'elle mesure une portion de plan. A est vraie. B : sur chaque sous-intervalle où l'ordre est constant, l'aire entre les courbes est l'intégrale de la courbe du dessus moins celle du dessous. B est vraie.
**Étape 2 — Vérifier C et réfuter D.**
C : sur $[0,2]$, $2x\ge x^2$ et l'aire vaut $\int_0^2 (2x-x^2)\,dx=\left[x^2-\frac{x^3}{3}\right]_0^2=4-\frac{8}{3}=\frac{4}{3}$. C est vraie. D : $f(a)-g(a)$ ne donne qu'un écart ponctuel entre les courbes, pas l'aire du domaine, qui dépend de tout l'intervalle. D est fausse.
**Étape 3 — Conclure.**
Les affirmations vraies sont A, B et C.

> **Conclusion.** Les bonnes réponses sont la proposition A : « L'aire du domaine compris entre deux courbes est toujours positive ou nulle. », la proposition B : « Sur chaque sous-intervalle, on intègre la courbe du dessus moins celle du dessous. » et la proposition C : « Pour $y=2x$ et $y=x^2$ sur $[0,2]$, l'aire vaut $\frac{4}{3}$ u.a. ».`,
  ],
  "tle-integration-p7-s0": [
    r`**Étape 1 — Rappeler la définition.**
Pour une fonction $f$ continue sur un intervalle $[a,b]$ avec $a<b$, la valeur moyenne est le quotient de l'intégrale de $f$ sur $[a,b]$ par la longueur $b-a$ de l'intervalle.
**Étape 2 — Écrire la formule.**
On a donc $\mu=\frac{1}{b-a}\int_a^b f(x)\,dx$. Le facteur $\frac{1}{b-a}$ est indispensable : il divise l'aire algébrique par la largeur pour obtenir une hauteur moyenne.
**Étape 3 — Choisir.**
La proposition A est correcte. B oublie la division par $b-a$, C multiplie au lieu de diviser et D confond la valeur moyenne avec la moyenne des valeurs aux bornes.

> **Conclusion.** La bonne réponse est la proposition A : « $\frac{1}{b-a}\int_a^b f(x)\,dx$ ».`,
    r`**Étape 1 — Calculer l'intégrale.**
La fonction $f(x)=3$ est constante sur $[0,4]$. Son intégrale vaut $\int_0^4 3\,dx=[3x]_0^4=12$.
**Étape 2 — Diviser par la longueur de l'intervalle.**
Ici $b-a=4-0=4$. La valeur moyenne vaut donc $\mu=\frac{1}{4}\times12=3$.
**Étape 3 — Conclure.**
La valeur moyenne de la fonction constante $f(x)=3$ est égale à $3$. C'est cohérent avec le fait que la courbe est une droite horizontale d'ordonnée $3$ : la hauteur moyenne ne peut être que $3$.

> **Conclusion.** La réponse est $\boxed{3}$.`,
    r`**Étape 1 — Calculer l'intégrale de $f(x)=x$.**
Sur $[0,2]$, une primitive de $x$ est $\frac{x^2}{2}$. Ainsi $\int_0^2 x\,dx=\left[\frac{x^2}{2}\right]_0^2=\frac{4}{2}=2$.
**Étape 2 — Diviser par $b-a$.**
La longueur de l'intervalle vaut $2-0=2$. La valeur moyenne est donc $\mu=\frac{1}{2}\times2=1$.
**Étape 3 — Choisir.**
La proposition B est correcte. La proposition A est l'intégrale elle-même, C est son double et D correspond à une division supplémentaire par $2$ non justifiée.

> **Conclusion.** La bonne réponse est la proposition B : « $1$ ».`,
    r`**Étape 1 — Calculer l'intégrale d'une constante.**
Si $f(x)=k$ sur $[a,b]$, alors $\int_a^b k\,dx=[kx]_a^b=k(b-a)$.
**Étape 2 — Appliquer la définition de la valeur moyenne.**
On divise cette intégrale par $b-a>0$ : $\mu=\frac{1}{b-a}\times k(b-a)=k$.
**Étape 3 — Conclure.**
La valeur moyenne d'une fonction constante égale à $k$ vaut bien $k$. L'affirmation proposée est donc vraie : la valeur moyenne d'une constante est cette constante elle-même.

> **Conclusion.** La réponse est « vrai ».`,
    r`**Étape 1 — Chercher une primitive de $2x$.**
La fonction $f(x)=2x$ est continue sur $[0,2]$. Une primitive de $2x$ est $x^2$, donc $\int_0^2 2x\,dx=[x^2]_0^2=4$.
**Étape 2 — Appliquer la formule de la valeur moyenne.**
La longueur de l'intervalle est $2-0=2$. Ainsi $\mu=\frac{1}{2}\int_0^2 2x\,dx=\frac{4}{2}=2$.
**Étape 3 — Conclure.**
La valeur moyenne de $2x$ sur $[0,2]$ vaut $2$. On peut vérifier que pour une fonction affine, la valeur moyenne coïncide avec la valeur au milieu de l'intervalle : ici $f(1)=2$.

> **Conclusion.** La réponse est $\boxed{2}$.`,
    r`**Étape 1 — Calculer l'intégrale de $x^2$.**
Une primitive de $x^2$ est $\frac{x^3}{3}$. Sur $[0,3]$, on a $\int_0^3 x^2\,dx=\left[\frac{x^3}{3}\right]_0^3=\frac{27}{3}=9$.
**Étape 2 — Diviser par la longueur de l'intervalle.**
Ici $b-a=3-0=3$. La valeur moyenne vaut donc $\mu=\frac{9}{3}=3$.
**Étape 3 — Choisir.**
La proposition C est correcte. La proposition A est l'intégrale sans division, B est le double et D oublie un facteur $3$ dans la primitive ou dans la longueur de l'intervalle.

> **Conclusion.** La bonne réponse est la proposition C : « $3$ ».`,
    r`**Étape 1 — Calculer l'intégrale de $2x+1$.**
Une primitive de $2x+1$ est $x^2+x$. Sur $[0,2]$, on obtient $\int_0^2 (2x+1)\,dx=[x^2+x]_0^2=(4+2)-0=6$.
**Étape 2 — Diviser par la longueur.**
La longueur de $[0,2]$ vaut $2$. Donc $\mu=\frac{1}{2}\times6=3$.
**Étape 3 — Conclure.**
La valeur moyenne de $f(x)=2x+1$ sur $[0,2]$ vaut $3$. On peut vérifier que pour cette fonction affine, la moyenne est la valeur au milieu de l'intervalle : $f(1)=2\times1+1=3$.

> **Conclusion.** La réponse est $\boxed{3}$.`,
    r`**Étape 1 — Intégrer $e^x$ sur $[0,1]$.**
Une primitive de $e^x$ est $e^x$. Ainsi $\int_0^1 e^x\,dx=[e^x]_0^1=e^1-e^0=e-1$.
**Étape 2 — Appliquer la définition.**
La longueur de l'intervalle $[0,1]$ vaut $1-0=1$. La valeur moyenne est donc $\mu=\frac{1}{1}\times(e-1)=e-1$.
**Étape 3 — Choisir.**
La proposition B est correcte. La proposition A est la valeur de $f$ en $1$, C est une valeur approchée trop grossière et D additionne $e$ et $1$ au lieu de soustraire $1$.

> **Conclusion.** La bonne réponse est la proposition B : « $e-1$ ».`,
    r`**Étape 1 — Calculer l'intégrale de $x$.**
Une primitive de $x$ est $\frac{x^2}{2}$. Sur $[0,4]$, on a $\int_0^4 x\,dx=\left[\frac{x^2}{2}\right]_0^4=\frac{16}{2}=8$.
**Étape 2 — Diviser par la longueur.**
La longueur de $[0,4]$ vaut $4$. La valeur moyenne vaut donc $\mu=\frac{8}{4}=2$.
**Étape 3 — Conclure.**
La valeur moyenne de $f(x)=x$ sur $[0,4]$ est bien égale à $2$. On retrouve aussi $f(2)=2$, valeur au milieu de l'intervalle, ce qui est cohérent pour une fonction affine. L'affirmation est vraie.

> **Conclusion.** La réponse est « vrai ».`,
    r`**Étape 1 — Calculer l'intégrale de $3x^2$.**
Une primitive de $3x^2$ est $x^3$. Sur $[0,1]$, on obtient $\int_0^1 3x^2\,dx=[x^3]_0^1=1-0=1$.
**Étape 2 — Diviser par la longueur.**
La longueur de $[0,1]$ vaut $1$. La valeur moyenne est donc $\mu=\frac{1}{1}\times1=1$.
**Étape 3 — Conclure.**
La valeur moyenne de $3x^2$ sur $[0,1]$ vaut $1$. On peut vérifier que la primitive $x^3$ s'annule en $0$ et vaut $1$ en $1$, ce qui rend le calcul immédiat.

> **Conclusion.** La réponse est $\boxed{1}$.`,
    r`**Étape 1 — Intégrer $x$ sur $[1,3]$.**
Une primitive de $x$ est $\frac{x^2}{2}$. On calcule $\int_1^3 x\,dx=\left[\frac{x^2}{2}\right]_1^3=\frac{9}{2}-\frac{1}{2}=\frac{8}{2}=4$.
**Étape 2 — Diviser par la longueur.**
La longueur de $[1,3]$ vaut $3-1=2$. La valeur moyenne est donc $\mu=\frac{4}{2}=2$.
**Étape 3 — Choisir.**
La proposition C est correcte. La proposition A est la borne inférieure, B la borne supérieure et D la somme des bornes ; aucune ne correspond au quotient de l'intégrale par la longueur de l'intervalle.

> **Conclusion.** La bonne réponse est la proposition C : « $2$ ».`,
    r`**Étape 1 — Calculer l'intégrale de $2x+3$.**
Une primitive de $2x+3$ est $x^2+3x$. Sur $[1,3]$, on obtient $\int_1^3 (2x+3)\,dx=[x^2+3x]_1^3=(9+9)-(1+3)=18-4=14$.
**Étape 2 — Diviser par la longueur.**
La longueur de $[1,3]$ vaut $3-1=2$. La valeur moyenne vaut donc $\mu=\frac{14}{2}=7$.
**Étape 3 — Conclure.**
La valeur moyenne de $2x+3$ sur $[1,3]$ est $7$. Pour une fonction affine, on peut vérifier que $f$ au milieu de l'intervalle vaut $f(2)=2\times2+3=7$, ce qui confirme le résultat.

> **Conclusion.** La réponse est $\boxed{7}$.`,
    r`**Étape 1 — Calculer l'intégrale de $x^2$ sur $[-1,1]$.**
Une primitive de $x^2$ est $\frac{x^3}{3}$. On a $\int_{-1}^1 x^2\,dx=\left[\frac{x^3}{3}\right]_{-1}^1=\frac{1}{3}-\left(-\frac{1}{3}\right)=\frac{2}{3}$.
**Étape 2 — Diviser par la longueur.**
La longueur de $[-1,1]$ vaut $1-(-1)=2$. La valeur moyenne vaut donc $\mu=\frac{1}{2}\times\frac{2}{3}=\frac{1}{3}$.
**Étape 3 — Choisir.**
La proposition C est correcte. La proposition A est l'intégrale elle-même, B correspondrait à une fonction impaire et D oublie la division par la longueur de l'intervalle.

> **Conclusion.** La bonne réponse est la proposition C : « $\frac{1}{3}$ ».`,
    r`**Étape 1 — Calculer la valeur moyenne réelle.**
Sur $[-1,1]$, on a $\int_{-1}^1 x^2\,dx=\left[\frac{x^3}{3}\right]_{-1}^1=\frac{2}{3}$. La longueur de l'intervalle vaut $2$, donc $\mu=\frac{1}{2}\times\frac{2}{3}=\frac{1}{3}$.
**Étape 2 — Analyser l'argument de parité.**
La fonction $x\mapsto x^2$ est paire, donc sa courbe est symétrique par rapport à l'axe des ordonnées. Cela signifie que les deux moitiés de l'intervalle donnent la même contribution positive, et non que l'intégrale s'annule. Une fonction impaire aurait une intégrale nulle sur $[-1,1]$.
**Étape 3 — Conclure.**
La valeur moyenne vaut $\frac{1}{3}$, et non $0$. L'affirmation proposée est donc fausse.

> **Conclusion.** La réponse est « faux ».`,
    r`**Étape 1 — Vérifier A et B.**
A : par définition, pour $f$ continue sur $[a,b]$ avec $a<b$, $\mu=\frac{1}{b-a}\int_a^b f(x)\,dx$. A est vraie. B : si $f$ est constante égale à $k$, alors $\int_a^b k\,dx=k(b-a)$ et $\mu=\frac{k(b-a)}{b-a}=k$. B est vraie.
**Étape 2 — Vérifier C et réfuter D.**
C : $\int_0^2 x\,dx=\left[\frac{x^2}{2}\right]_0^2=2$, donc $\mu=\frac{2}{2}=1$. C est vraie. D : $\int_0^1 x^2\,dx=\frac{1}{3}$, donc $\mu=\frac{1}{3}$, et non $\frac{1}{2}$. D est fausse.
**Étape 3 — Conclure.**
Les affirmations vraies sont A, B et C.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Pour $f$ continue sur $[a,b]$ avec $a<b$, $\mu=\frac{1}{b-a}\int_a^b f(x)\,dx$. », la proposition B : « Si $f$ est constante égale à $k$, alors $\mu=k$. » et la proposition C : « La valeur moyenne de $f(x)=x$ sur $[0,2]$ vaut $1$. ».`,
    r`**Étape 1 — Calculer l'intégrale sur $[-1,1]$.**
La fonction $x\mapsto x^3$ est impaire : sa primitive $\frac{x^4}{4}$ est paire. Ainsi $\int_{-1}^1 x^3\,dx=\left[\frac{x^4}{4}\right]_{-1}^1=\frac{1}{4}-\frac{1}{4}=0$.
**Étape 2 — Diviser par la longueur.**
La longueur de $[-1,1]$ vaut $2$. La valeur moyenne est donc $\mu=\frac{0}{2}=0$.
**Étape 3 — Choisir.**
La proposition D est correcte. Les propositions A, B et C sont non nulles et ne tiennent pas compte de la compensation entre les valeurs négatives et positives de $x^3$ sur l'intervalle symétrique.

> **Conclusion.** La bonne réponse est la proposition D : « $0$ ».`,
    r`**Étape 1 — Intégrer $x^3$ sur $[0,2]$.**
Une primitive de $x^3$ est $\frac{x^4}{4}$. On a $\int_0^2 x^3\,dx=\left[\frac{x^4}{4}\right]_0^2=\frac{16}{4}=4$.
**Étape 2 — Diviser par la longueur.**
La longueur de $[0,2]$ vaut $2-0=2$. La valeur moyenne vaut donc $\mu=\frac{4}{2}=2$.
**Étape 3 — Conclure.**
La valeur moyenne de $x^3$ sur $[0,2]$ est $2$. On peut vérifier que $\frac{x^4}{4}$ s'annule en $0$ et vaut $4$ en $2$, ce qui conduit bien au quotient $4$ divisé par $2$.

> **Conclusion.** La réponse est $\boxed{2}$.`,
    r`**Étape 1 — Calculer l'intégrale de $x^2-1$.**
Une primitive de $x^2-1$ est $\frac{x^3}{3}-x$. Sur $[0,2]$, on obtient $\int_0^2 (x^2-1)\,dx=\left[\frac{x^3}{3}-x\right]_0^2=\frac{8}{3}-2=\frac{8}{3}-\frac{6}{3}=\frac{2}{3}$.
**Étape 2 — Diviser par la longueur.**
La longueur de $[0,2]$ vaut $2$. La valeur moyenne est donc $\mu=\frac{1}{2}\times\frac{2}{3}=\frac{1}{3}$.
**Étape 3 — Choisir.**
La proposition C est correcte. La proposition A est l'intégrale elle-même, B oublie un facteur et D confond valeur moyenne et intégrale nulle.

> **Conclusion.** La bonne réponse est la proposition C : « $\frac{1}{3}$ ».`,
    r`**Étape 1 — Vérifier A et B.**
A : sur $[0,4]$, la fonction constante $f(x)=2$ a pour valeur moyenne $2$. A est vraie. B : $\int_0^4 x\,dx=\left[\frac{x^2}{2}\right]_0^4=8$, donc $\mu=\frac{8}{4}=2$. B est vraie.
**Étape 2 — Vérifier C et réfuter D.**
C : sur $[-1,1]$, $\int_{-1}^1 x^3\,dx=0$ car $x^3$ est impaire, donc $\mu=\frac{0}{2}=0$. C est vraie. D : $\int_0^1 x^2\,dx=\frac{1}{3}$, donc $\mu=\frac{1}{3}$ et non $\frac{1}{2}$. D est fausse.
**Étape 3 — Conclure.**
Les affirmations vraies sont A, B et C.

> **Conclusion.** Les bonnes réponses sont la proposition A : « La valeur moyenne de $f(x)=2$ sur $[0,4]$ vaut $2$. », la proposition B : « La valeur moyenne de $f(x)=x$ sur $[0,4]$ vaut $2$. » et la proposition C : « La valeur moyenne de $f(x)=x^3$ sur $[-1,1]$ vaut $0$. ».`,
    r`**Étape 1 — Vérifier A et B.**
A : si $f$ est continue sur $[a,b]$, elle est bornée et atteint ses bornes ; l'intégrale est comprise entre $m(b-a)$ et $M(b-a)$, donc après division par $b-a>0$, $m\le\mu\le M$. A est vraie. B : c'est le théorème de la moyenne, conséquence du théorème des valeurs intermédiaires appliqué à la fonction continue $f$. B est vraie.
**Étape 2 — Vérifier C et réfuter D.**
C : $\int_0^1 e^x\,dx=e-1$ et $b-a=1$, donc $\mu=e-1$. C est vraie. D : deux primitives de $f$ diffèrent d'une constante ; la constante s'élimine lorsqu'on calcule la différence aux bornes, donc la valeur moyenne ne dépend pas de la primitive choisie. D est fausse.
**Étape 3 — Conclure.**
Les affirmations vraies sont A, B et C.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Si $f$ est continue sur $[a,b]$, sa valeur moyenne est comprise entre le minimum et le maximum de $f$ sur $[a,b]$. », la proposition B : « Si $f$ est continue sur $[a,b]$, il existe $c\in[a,b]$ tel que $f(c)=\mu$. » et la proposition C : « La valeur moyenne de $f(x)=e^x$ sur $[0,1]$ vaut $e-1$. ».`,
  ],
  "tle-integration-p7-s1": [
    r`**Étape 1 — Relier valeur moyenne et aire.**
Pour $f$ continue sur $[a,b]$, la valeur moyenne vaut $\mu=\frac{1}{b-a}\int_a^b f(x)\,dx$. En multipliant par $b-a$, on obtient $\mu(b-a)=\int_a^b f(x)\,dx$.
**Étape 2 — Interpréter le rectangle.**
Le membre de gauche est l'aire d'un rectangle de base $b-a$ et de hauteur $\mu$. Le membre de droite est l'aire du domaine situé sous la courbe de $f$ sur $[a,b]$. Les deux aires sont donc égales.
**Étape 3 — Choisir.**
La proposition A est correcte. B confond hauteur et largeur, C donne l'aire elle-même et D évoque une pente sans rapport avec la valeur moyenne.

> **Conclusion.** La bonne réponse est la proposition A : « la hauteur du rectangle de base $[a,b]$ ayant la même aire que le domaine sous la courbe ».`,
    r`**Étape 1 — Calculer l'intégrale de $2x$ sur $[0,2]$.**
Une primitive de $2x$ est $x^2$. On a donc $\int_0^2 2x\,dx=[x^2]_0^2=4-0=4$.
**Étape 2 — Diviser par la longueur de l'intervalle.**
La longueur de $[0,2]$ vaut $2$. La valeur moyenne vaut donc $\mu=\frac{4}{2}=2$.
**Étape 3 — Conclure.**
La valeur moyenne de $f(x)=2x$ sur $[0,2]$ est $2$. Le rectangle de base $[0,2]$ et de hauteur $2$ a pour aire $2\times2=4$, ce qui correspond bien à l'aire sous la droite sur $[0,2]$.

> **Conclusion.** La réponse est $\boxed{2}$.`,
    r`**Étape 1 — Utiliser la définition de $\mu$.**
Par définition, $\mu=\frac{1}{b-a}\int_a^b f(x)\,dx$. En multipliant les deux membres par $b-a$, on obtient $\mu(b-a)=\int_a^b f(x)\,dx$.
**Étape 2 — Reconnaître l'aire du rectangle.**
Le produit $\mu\times(b-a)$ est l'aire du rectangle dont la base mesure $b-a$ et la hauteur mesure $\mu$. Cette aire est donc égale à l'intégrale de $f$ sur $[a,b]$.
**Étape 3 — Choisir.**
La proposition C est correcte. La proposition A divise au lieu de multiplier, B calcule une différence de valeurs de $f$ et D utilise une puissance de $b-a$ sans justification.

> **Conclusion.** La bonne réponse est la proposition C : « $\int_a^b f(x)\,dx$ ».`,
    r`**Étape 1 — Écrire l'égalité des aires.**
L'aire sous la courbe de $f$ sur $[a,b]$ vaut $\int_a^b f(x)\,dx$. Un rectangle de base $b-a$ et de hauteur $h$ a pour aire $h(b-a)$. L'égalité des deux aires donne $h(b-a)=\int_a^b f(x)\,dx$.
**Étape 2 — Identifier $h$ à $\mu$.**
En divisant par $b-a>0$, on trouve $h=\frac{1}{b-a}\int_a^b f(x)\,dx=\mu$. La hauteur du rectangle ayant la même aire que le domaine sous la courbe est donc exactement la valeur moyenne de $f$.
**Étape 3 — Conclure.**
L'affirmation proposée est vraie. Cette interprétation géométrique permet de visualiser $\mu$ comme une hauteur de rectangle équivalent au domaine sous la courbe.

> **Conclusion.** La réponse est « vrai ».`,
    r`**Étape 1 — Calculer l'intégrale de la constante.**
La fonction $f(x)=4$ est constante sur $[0,5]$. Son intégrale vaut $\int_0^5 4\,dx=[4x]_0^5=20$.
**Étape 2 — Diviser par la longueur de l'intervalle.**
La longueur de $[0,5]$ vaut $5$. La valeur moyenne est donc $\mu=\frac{20}{5}=4$.
**Étape 3 — Conclure.**
La valeur moyenne d'une fonction constante est cette constante : ici $\mu=4$. Le rectangle équivalent a pour base $5$ et pour hauteur $4$, et son aire vaut $20$, comme l'aire sous la courbe.

> **Conclusion.** La réponse est $\boxed{4}$.`,
    r`**Étape 1 — Intégrer $x$ sur $[0,4]$.**
Une primitive de $x$ est $\frac{x^2}{2}$. On obtient $\int_0^4 x\,dx=\left[\frac{x^2}{2}\right]_0^4=\frac{16}{2}=8$.
**Étape 2 — Diviser par la longueur.**
La longueur de l'intervalle vaut $4$. La valeur moyenne est donc $\mu=\frac{8}{4}=2$.
**Étape 3 — Choisir.**
La proposition C est correcte. La proposition A divise encore par $2$, B est l'intégrale sans division et D est le double de l'intégrale, sans rapport avec la valeur moyenne.

> **Conclusion.** La bonne réponse est la proposition C : « $2$ ».`,
    r`**Étape 1 — Calculer l'intégrale de $x+1$.**
Une primitive de $x+1$ est $\frac{x^2}{2}+x$. Sur $[0,2]$, on obtient $\int_0^2 (x+1)\,dx=\left[\frac{x^2}{2}+x\right]_0^2=\frac{4}{2}+2=4$.
**Étape 2 — Diviser par la longueur.**
La longueur de $[0,2]$ vaut $2$. La valeur moyenne vaut donc $\mu=\frac{4}{2}=2$.
**Étape 3 — Conclure.**
La valeur moyenne de $f(x)=x+1$ sur $[0,2]$ est $2$. Le rectangle de base $2$ et de hauteur $2$ a pour aire $4$, ce qui correspond à l'aire sous la droite sur $[0,2]$.

> **Conclusion.** La réponse est $\boxed{2}$.`,
    r`**Étape 1 — Intégrer $e^x$ sur $[0,1]$.**
Une primitive de $e^x$ est $e^x$. Ainsi $\int_0^1 e^x\,dx=[e^x]_0^1=e^1-e^0=e-1$.
**Étape 2 — Diviser par la longueur.**
La longueur de $[0,1]$ vaut $1$. La valeur moyenne est donc $\mu=\frac{e-1}{1}=e-1$.
**Étape 3 — Choisir.**
La proposition B est correcte. La proposition A est la valeur en $1$, C est $f(0)$ et D additionne $e$ et $1$ au lieu de calculer la différence $e-1$.

> **Conclusion.** La bonne réponse est la proposition B : « $e-1$ ».`,
    r`**Étape 1 — Calculer l'intégrale d'une fonction affine.**
Soit $f(x)=mx+p$ une fonction affine sur $[a,b]$. Une primitive de $f$ est $\frac{m x^2}{2}+px$. L'intégrale vaut donc $\int_a^b f(x)\,dx=\frac{m}{2}(b^2-a^2)+p(b-a)$.
**Étape 2 — Factoriser et diviser.**
Comme $b^2-a^2=(b-a)(b+a)$, on obtient $\int_a^b f(x)\,dx=(b-a)\left(\frac{m(a+b)}{2}+p\right)$. En divisant par $b-a$, il vient $\mu=\frac{m(a+b)}{2}+p$.
**Étape 3 — Comparer avec la moyenne des bornes.**
On a $\frac{f(a)+f(b)}{2}=\frac{ma+p+mb+p}{2}=\frac{m(a+b)}{2}+p=\mu$. L'affirmation est donc vraie pour toute fonction affine.

> **Conclusion.** La réponse est « vrai ».`,
    r`**Étape 1 — Calculer l'intégrale de $3x+1$.**
Une primitive de $3x+1$ est $\frac{3x^2}{2}+x$. Sur $[0,2]$, on obtient $\int_0^2 (3x+1)\,dx=\left[\frac{3x^2}{2}+x\right]_0^2=\frac{3\times4}{2}+2=6+2=8$.
**Étape 2 — Diviser par la longueur.**
La longueur de $[0,2]$ vaut $2$. La valeur moyenne vaut donc $\mu=\frac{8}{2}=4$.
**Étape 3 — Conclure.**
La valeur moyenne de $f(x)=3x+1$ sur $[0,2]$ est $4$. Pour une fonction affine, on peut vérifier que $f$ au milieu de l'intervalle vaut $f(1)=3\times1+1=4$, ce qui confirme le résultat.

> **Conclusion.** La réponse est $\boxed{4}$.`,
    r`**Étape 1 — Calculer l'intégrale de $\frac{1}{x}$.**
Sur $[1,e]$, une primitive de $\frac{1}{x}$ est $\ln x$. Donc $\int_1^e \frac{1}{x}\,dx=[\ln x]_1^e=\ln e-\ln 1=1-0=1$.
**Étape 2 — Diviser par la longueur.**
La longueur de $[1,e]$ vaut $e-1$. La valeur moyenne est donc $\mu=\frac{1}{e-1}$.
**Étape 3 — Choisir.**
La proposition B est correcte. La proposition A est la longueur de l'intervalle, C est l'intégrale elle-même et D est une valeur particulière de la fonction, pas la valeur moyenne.

> **Conclusion.** La bonne réponse est la proposition B : « $\frac{1}{e-1}$ ».`,
    r`**Étape 1 — Intégrer $x^2$ sur $[0,3]$.**
Une primitive de $x^2$ est $\frac{x^3}{3}$. On obtient $\int_0^3 x^2\,dx=\left[\frac{x^3}{3}\right]_0^3=\frac{27}{3}=9$.
**Étape 2 — Diviser par la longueur.**
La longueur de $[0,3]$ vaut $3$. La valeur moyenne vaut donc $\mu=\frac{9}{3}=3$.
**Étape 3 — Conclure.**
La valeur moyenne de $x^2$ sur $[0,3]$ est $3$. Le rectangle de base $3$ et de hauteur $3$ a pour aire $9$, qui est bien l'aire sous la parabole sur $[0,3]$.

> **Conclusion.** La réponse est $\boxed{3}$.`,
    r`**Étape 1 — Calculer l'intégrale de $x^2$ sur $[0,1]$.**
Une primitive de $x^2$ est $\frac{x^3}{3}$. Ainsi $\int_0^1 x^2\,dx=\left[\frac{x^3}{3}\right]_0^1=\frac{1}{3}$.
**Étape 2 — Diviser par la longueur.**
La longueur de $[0,1]$ vaut $1$. La valeur moyenne est donc $\mu=\frac{1}{3}$.
**Étape 3 — Choisir.**
La proposition C est correcte. La proposition A est la moyenne des valeurs aux bornes, B correspondrait à une division supplémentaire et D est la valeur maximale de la fonction sur l'intervalle.

> **Conclusion.** La bonne réponse est la proposition C : « $\frac{1}{3}$ ».`,
    r`**Étape 1 — Calculer la valeur moyenne.**
Sur $[0,1]$, $\int_0^1 x^2\,dx=\left[\frac{x^3}{3}\right]_0^1=\frac{1}{3}$. La longueur de l'intervalle vaut $1$, donc $\mu=\frac{1}{3}$.
**Étape 2 — Calculer la moyenne des bornes.**
On a $f(0)=0$ et $f(1)=1$, donc $\frac{f(0)+f(1)}{2}=\frac{0+1}{2}=\frac{1}{2}$.
**Étape 3 — Conclure.**
Les deux nombres $\frac{1}{3}$ et $\frac{1}{2}$ sont différents. La valeur moyenne ne coïncide donc pas avec la moyenne des valeurs aux bornes pour la fonction $x^2$. L'affirmation est fausse.

> **Conclusion.** La réponse est « faux ».`,
    r`**Étape 1 — Vérifier A, B et C.**
A : $\mu$ est la hauteur du rectangle de base $[a,b]$ ayant la même aire que le domaine sous la courbe. A est vraie. B : l'aire de ce rectangle vaut hauteur fois base, soit $\mu(b-a)$. B est vraie. C : cette aire est égale à $\int_a^b f(x)\,dx$ par définition de $\mu$. C est vraie.
**Étape 2 — Réfuter D.**
D : pour $f(x)=x^2$ sur $[0,1]$, on a $\mu=\frac{1}{3}$ alors que $\frac{f(0)+f(1)}{2}=\frac{1}{2}$. La valeur moyenne n'est donc pas toujours égale à la moyenne des valeurs aux bornes. D est fausse.
**Étape 3 — Conclure.**
Les affirmations vraies sont A, B et C.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $\mu$ est la hauteur du rectangle de base $[a,b]$ ayant la même aire que le domaine sous la courbe. », la proposition B : « L'aire de ce rectangle vaut $\mu(b-a)$. » et la proposition C : « Cette aire est aussi égale à $\int_a^b f(x)\,dx$. ».`,
    r`**Étape 1 — Intégrer $x^3$ sur $[0,2]$.**
Une primitive de $x^3$ est $\frac{x^4}{4}$. Sur $[0,2]$, on obtient $\int_0^2 x^3\,dx=\left[\frac{x^4}{4}\right]_0^2=\frac{16}{4}=4$.
**Étape 2 — Diviser par la longueur.**
La longueur de $[0,2]$ vaut $2$. La valeur moyenne vaut donc $\mu=\frac{4}{2}=2$.
**Étape 3 — Choisir.**
La proposition C est correcte. La proposition A est l'intégrale sans division, B divise deux fois et D est la valeur de l'intégrale si on oublie le facteur $\frac{1}{4}$ dans la primitive.

> **Conclusion.** La bonne réponse est la proposition C : « $2$ ».`,
    r`**Étape 1 — Calculer l'intégrale de $x^2+1$.**
Une primitive de $x^2+1$ est $\frac{x^3}{3}+x$. Sur $[0,3]$, on obtient $\int_0^3 (x^2+1)\,dx=\left[\frac{x^3}{3}+x\right]_0^3=9+3=12$.
**Étape 2 — Diviser par la longueur.**
La longueur de $[0,3]$ vaut $3$. La valeur moyenne vaut donc $\mu=\frac{12}{3}=4$.
**Étape 3 — Conclure.**
La valeur moyenne de $f(x)=x^2+1$ sur $[0,3]$ est $4$. Le rectangle de base $3$ et de hauteur $4$ a pour aire $12$, ce qui correspond à l'aire sous la courbe sur $[0,3]$.

> **Conclusion.** La réponse est $\boxed{4}$.`,
    r`**Étape 1 — Chercher une primitive de $e^{2x}$.**
Une primitive de $e^{2x}$ est $\frac{1}{2}e^{2x}$. Sur $[0,\frac{1}{2}]$, l'intégrale vaut $\int_0^{1/2} e^{2x}\,dx=\left[\frac{1}{2}e^{2x}\right]_0^{1/2}=\frac{1}{2}(e^1-e^0)=\frac{e-1}{2}$.
**Étape 2 — Diviser par la longueur.**
La longueur de l'intervalle $[0,\frac{1}{2}]$ vaut $\frac{1}{2}$. La valeur moyenne est donc $\mu=\frac{(e-1)/2}{1/2}=e-1$.
**Étape 3 — Choisir.**
La proposition D est correcte. La proposition A est la valeur en $\frac{1}{2}$, B est l'intégrale sans division, C est une valeur trop grande sans justification.

> **Conclusion.** La bonne réponse est la proposition D : « $e-1$ ».`,
    r`**Étape 1 — Vérifier A et B.**
A : $\int_0^1 x^2\,dx=\left[\frac{x^3}{3}\right]_0^1=\frac{1}{3}$ et la longueur vaut $1$, donc $\mu=\frac{1}{3}$. A est vraie. B : $f(0)=0$ et $f(1)=1$, donc $\frac{f(0)+f(1)}{2}=\frac{1}{2}$. B est vraie.
**Étape 2 — Vérifier C et réfuter D.**
C : $\int_0^2 2x\,dx=[x^2]_0^2=4$ et la longueur vaut $2$, donc $\mu=\frac{4}{2}=2$. C est vraie. D : on vient de voir que pour $x^2$ sur $[0,1]$, $\mu=\frac{1}{3}$ diffère de la moyenne des bornes $\frac{1}{2}$. D est fausse.
**Étape 3 — Conclure.**
Les affirmations vraies sont A, B et C.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Pour $f(x)=x^2$ sur $[0,1]$, $\mu=\frac{1}{3}$. », la proposition B : « Pour $f(x)=x^2$ sur $[0,1]$, $\frac{f(0)+f(1)}{2}=\frac{1}{2}$. » et la proposition C : « Pour $f(x)=2x$ sur $[0,2]$, $\mu=2$. ».`,
    r`**Étape 1 — Vérifier A et B.**
A : l'aire du rectangle de base $[a,b]$ et de hauteur $\mu$ vaut $\mu(b-a)$. A est vraie. B : par définition de $\mu$, $\mu(b-a)=\int_a^b f(x)\,dx$, donc ce rectangle a la même aire que le domaine sous la courbe de $f$ sur $[a,b]$. B est vraie.
**Étape 2 — Vérifier C et réfuter D.**
C : pour une fonction affine, on a montré que $\mu=\frac{f(a)+f(b)}{2}$, la valeur moyenne coïncide avec la moyenne des valeurs aux bornes. C est vraie. D : sur $[0,1]$, la valeur moyenne de $e^x$ vaut $e-1$, et non $e$. D est fausse.
**Étape 3 — Conclure.**
Les affirmations vraies sont A, B et C.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Le rectangle de base $[a,b]$ et de hauteur $\mu$ a pour aire $\mu(b-a)$. », la proposition B : « Ce rectangle a la même aire que le domaine sous la courbe de $f$ sur $[a,b]$. » et la proposition C : « La valeur moyenne d'une fonction affine sur $[a,b]$ est la moyenne de ses valeurs aux bornes. ».`,
  ],
  "tle-integration-p7-s2": [
    r`**Étape 1 — Rappeler la valeur moyenne.**
Pour $f$ continue sur $[a,b]$ avec $a<b$, la valeur moyenne est $\mu=\frac{1}{b-a}\int_a^b f(x)\,dx$. Le théorème de la moyenne affirme que cette valeur est atteinte par $f$ sur $[a,b]$.
**Étape 2 — Écrire la conclusion du théorème.**
Il existe donc $c\in[a,b]$ tel que $f(c)=\mu$, c'est-à-dire $f(c)=\frac{1}{b-a}\int_a^b f(x)\,dx$.
**Étape 3 — Choisir.**
La proposition A est correcte. B oublie la division par $b-a$, C impose arbitrairement le milieu de l'intervalle et D remplace $\mu$ par la moyenne des valeurs aux bornes, qui n'est pas toujours égale.

> **Conclusion.** La bonne réponse est la proposition A : « $f(c)=\frac{1}{b-a}\int_a^b f(x)\,dx$ ».`,
    r`**Étape 1 — Calculer la valeur moyenne.**
Pour $f(x)=2x$ sur $[0,2]$, on a $\int_0^2 2x\,dx=[x^2]_0^2=4$, donc $\mu=\frac{4}{2}=2$.
**Étape 2 — Résoudre $f(c)=\mu$.**
On cherche $c\in[0,2]$ tel que $2c=2$. En divisant par $2$, on obtient $c=1$. Ce réel appartient bien à l'intervalle $[0,2]$.
**Étape 3 — Conclure.**
Le réel $c=1$ vérifie $f(1)=2\times1=2=\mu$. La réponse numérique demandée est donc $1$.

> **Conclusion.** La réponse est $\boxed{1}$.`,
    r`**Étape 1 — Calculer $\mu$ pour $f(x)=x$.**
Sur $[0,4]$, on a $\int_0^4 x\,dx=\left[\frac{x^2}{2}\right]_0^4=\frac{16}{2}=8$. La longueur de l'intervalle vaut $4$, donc $\mu=\frac{8}{4}=2$.
**Étape 2 — Chercher $c$.**
On résout $f(c)=\mu$, soit $c=2$. Le réel $2$ appartient bien à $[0,4]$.
**Étape 3 — Choisir.**
La proposition C est correcte. La proposition A est trop petite, B est la borne supérieure et D ne donne pas $f(3)=3$ égal à $\mu=2$.

> **Conclusion.** La bonne réponse est la proposition C : « $2$ ».`,
    r`**Étape 1 — Énoncer le théorème.**
Le théorème de la moyenne stipule que si $f$ est continue sur $[a,b]$ avec $a<b$, alors il existe au moins un réel $c$ dans $[a,b]$ tel que $f(c)=\mu$, où $\mu$ est la valeur moyenne de $f$ sur $[a,b]$.
**Étape 2 — Vérifier l'affirmation.**
L'énoncé reprend exactement cette conclusion : l'existence d'au moins un réel $c\in[a,b]$ vérifiant $f(c)=\mu$. Le théorème ne prétend pas que ce réel est unique.
**Étape 3 — Conclure.**
L'affirmation proposée est donc vraie. L'existence est garantie par la continuité de $f$ sur le segment $[a,b]$.

> **Conclusion.** La réponse est « vrai ».`,
    r`**Étape 1 — Calculer l'intégrale de la constante.**
La fonction $f(x)=3$ est constante sur $[1,5]$. Son intégrale vaut $\int_1^5 3\,dx=[3x]_1^5=15-3=12$.
**Étape 2 — Diviser par la longueur.**
La longueur de l'intervalle $[1,5]$ vaut $5-1=4$. La valeur moyenne est donc $\mu=\frac{12}{4}=3$.
**Étape 3 — Conclure.**
La valeur moyenne d'une fonction constante est égale à cette constante. Ici $\mu=3$, et tout réel $c\in[1,5]$ vérifie $f(c)=3=\mu$.

> **Conclusion.** La réponse est $\boxed{3}$.`,
    r`**Étape 1 — Identifier l'hypothèse nécessaire.**
Le théorème de la moyenne repose sur deux propriétés de $f$ continue sur le segment $[a,b]$ : $f$ est bornée et atteint ses bornes, puis le théorème des valeurs intermédiaires permet d'atteindre la valeur $\mu$.
**Étape 2 — Comparer les propositions.**
La continuité sur $[a,b]$ est l'hypothèse exacte du théorème. La positivité, la stricte croissance ou la dérivabilité sur $\mathbb{R}$ tout entier ne sont pas exigées : une fonction continue non croissante ou non positive peut très bien satisfaire le théorème.
**Étape 3 — Choisir.**
La proposition A est correcte. Les trois autres propositions ajoutent des conditions inutiles ou trop fortes, qui ne figurent pas dans l'énoncé du théorème de la moyenne.

> **Conclusion.** La bonne réponse est la proposition A : « $f$ est continue sur $[a,b]$ ».`,
    r`**Étape 1 — Calculer la valeur moyenne.**
Pour $f(x)=x^2$ sur $[0,3]$, on a $\int_0^3 x^2\,dx=\left[\frac{x^3}{3}\right]_0^3=9$. La longueur vaut $3$, donc $\mu=\frac{9}{3}=3$.
**Étape 2 — Utiliser $f(c)=\mu$.**
On cherche $c>0$ tel que $c^2=3$. La racine positive est $c=\sqrt{3}$, qui appartient bien à $[0,3]$ puisque $1<\sqrt{3}<2$.
**Étape 3 — Conclure.**
La quantité demandée est $c^2$, et elle vaut $3$. On vérifie bien que $f(c)=c^2=3=\mu$, ce qui illustre le théorème de la moyenne.

> **Conclusion.** La réponse est $\boxed{3}$.`,
    r`**Étape 1 — Calculer $\mu$ pour $e^x$.**
Sur $[0,1]$, on a $\int_0^1 e^x\,dx=[e^x]_0^1=e-1$. La longueur de l'intervalle vaut $1$, donc $\mu=e-1$.
**Étape 2 — Résoudre $f(c)=\mu$.**
On cherche $c\in[0,1]$ tel que $e^c=e-1$. En appliquant le logarithme, strictement croissant sur $]0,+\infty[$, on obtient $c=\ln(e-1)$.
**Étape 3 — Choisir.**
La proposition B est correcte. La proposition A est la valeur $f(1)=e$, C vaut $1$ et D vaut $0$, qui ne donne pas $e^0=1=e-1$.

> **Conclusion.** La bonne réponse est la proposition B : « $\ln(e-1)$ ».`,
    r`**Étape 1 — Énoncer le théorème.**
Si $f$ est continue sur un intervalle $[a,b]$ avec $a<b$, alors sa valeur moyenne $\mu=\frac{1}{b-a}\int_a^b f(x)\,dx$ est une valeur atteinte par $f$ sur $[a,b]$.
**Étape 2 — Relier à la question.**
Cela signifie exactement qu'il existe $c\in[a,b]$ tel que $f(c)=\mu$. L'existence de $c$ est garantie par la continuité de $f$ et le théorème des valeurs intermédiaires.
**Étape 3 — Conclure.**
L'affirmation proposée est donc vraie. Elle correspond à la conclusion du théorème de la moyenne, et non à une propriété supplémentaire.

> **Conclusion.** La réponse est « vrai ».`,
    r`**Étape 1 — Calculer la valeur moyenne.**
Une primitive de $2x+1$ est $x^2+x$. Sur $[0,2]$, on a $\int_0^2 (2x+1)\,dx=[x^2+x]_0^2=4+2=6$. La longueur vaut $2$, donc $\mu=\frac{6}{2}=3$.
**Étape 2 — Résoudre $f(c)=\mu$.**
On cherche $c\in[0,2]$ tel que $2c+1=3$. En retranchant $1$, on obtient $2c=2$, puis $c=1$.
**Étape 3 — Conclure.**
Le réel $c=1$ appartient à $[0,2]$ et vérifie $f(1)=2\times1+1=3=\mu$. La réponse numérique demandée est donc $1$.

> **Conclusion.** La réponse est $\boxed{1}$.`,
    r`**Étape 1 — Encadrer la fonction.**
Comme $f$ est continue sur le segment $[a,b]$, elle y admet un minimum $m$ et un maximum $M$. Pour tout $x\in[a,b]$, on a donc $m\le f(x)\le M$.
**Étape 2 — Intégrer l'inégalité.**
L'intégration conserve l'ordre : en intégrant sur $[a,b]$, on obtient $m(b-a)\le\int_a^b f(x)\,dx\le M(b-a)$. Comme $b-a>0$, en divisant par $b-a$, il vient $m\le\mu\le M$.
**Étape 3 — Choisir.**
La proposition C est correcte. Les propositions A, B et D affirment que $\mu$ est toujours égal à une valeur particulière, ce qui est faux en général : $\mu$ est seulement compris entre $m$ et $M$.

> **Conclusion.** La bonne réponse est la proposition C : « Parce que l'intégration conserve l'ordre : $m\le f(x)\le M$ donne $m\le\mu\le M$. ».`,
    r`**Étape 1 — Calculer la valeur moyenne.**
Pour $f(x)=2x+4$ sur $[0,4]$, une primitive est $x^2+4x$. Ainsi $\int_0^4 (2x+4)\,dx=[x^2+4x]_0^4=16+16=32$. La longueur vaut $4$, donc $\mu=\frac{32}{4}=8$.
**Étape 2 — Résoudre $f(c)=\mu$.**
On cherche $c\in[0,4]$ tel que $2c+4=8$. On obtient $2c=4$, donc $c=2$.
**Étape 3 — Conclure.**
Le réel $c=2$ vérifie bien $f(2)=2\times2+4=8=\mu$ et appartient à $[0,4]$. La réponse numérique est donc $2$.

> **Conclusion.** La réponse est $\boxed{2}$.`,
    r`**Étape 1 — Calculer $\mu$ sur $[-1,1]$.**
On a $\int_{-1}^1 x^2\,dx=\left[\frac{x^3}{3}\right]_{-1}^1=\frac{1}{3}-(-\frac{1}{3})=\frac{2}{3}$. La longueur de l'intervalle vaut $2$, donc $\mu=\frac{1}{2}\times\frac{2}{3}=\frac{1}{3}$.
**Étape 2 — Résoudre $f(c)=\mu$.**
On cherche $c\in[-1,1]$ tel que $c^2=\frac{1}{3}$. Cette équation admet deux solutions : $c=\frac{1}{\sqrt{3}}$ et $c=-\frac{1}{\sqrt{3}}$. Les deux appartiennent à $[-1,1]$.
**Étape 3 — Choisir.**
La proposition B est correcte. La proposition A oublie la solution négative, C ne vérifie pas $c^2=\frac{1}{3}$ et D non plus, puisque $1^2=1$.

> **Conclusion.** La bonne réponse est la proposition B : « $c=\frac{1}{\sqrt{3}}$ ou $c=-\frac{1}{\sqrt{3}}$ ».`,
    r`**Étape 1 — Comprendre l'énoncé du théorème.**
Le théorème de la moyenne affirme l'existence d'au moins un réel $c\in[a,b]$ tel que $f(c)=\mu$. Il ne précise pas la position de $c$ dans l'intervalle.
**Étape 2 — Donner un contre-exemple.**
Prenons $f(x)=x^2$ sur $[0,3]$. Sa valeur moyenne vaut $\mu=3$ et le réel $c$ vérifiant $f(c)=3$ est $c=\sqrt{3}$, car $c\ge0$. Or le milieu de l'intervalle est $\frac{0+3}{2}=1{,}5$, et $f(1{,}5)=2{,}25\ne3$.
**Étape 3 — Conclure.**
Le réel $c$ n'est donc pas toujours égal au milieu de l'intervalle. L'affirmation proposée est fausse.

> **Conclusion.** La réponse est « faux ».`,
    r`**Étape 1 — Vérifier A et B.**
A : $f$ continue sur le segment $[a,b]$ y est bornée et atteint ses bornes $m$ et $M$. A est vraie. B : de $m\le f(x)\le M$, on déduit en intégrant puis en divisant par $b-a>0$ que $m\le\mu\le M$. B est vraie.
**Étape 2 — Vérifier C et réfuter D.**
C : $\mu$ est compris entre $f(x_{\min})=m$ et $f(x_{\max})=M$ ; par le théorème des valeurs intermédiaires, $f$ prend la valeur $\mu$, donc il existe $c\in[a,b]$ tel que $f(c)=\mu$. C est vraie. D : le théorème demande seulement la continuité sur $[a,b]$, pas la stricte croissance. D est fausse.
**Étape 3 — Conclure.**
Les affirmations vraies sont A, B et C.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Si $f$ est continue sur $[a,b]$, alors $f$ est bornée et atteint son minimum $m$ et son maximum $M$. », la proposition B : « On a $m\le f(x)\le M$ pour tout $x\in[a,b]$, donc $m\le\mu\le M$. » et la proposition C : « D'après le théorème des valeurs intermédiaires, il existe $c\in[a,b]$ tel que $f(c)=\mu$. ».`,
    r`**Étape 1 — Calculer la valeur moyenne.**
Pour $f(x)=x^2$ sur $[0,3]$, on a $\int_0^3 x^2\,dx=\left[\frac{x^3}{3}\right]_0^3=9$. La longueur vaut $3$, donc $\mu=\frac{9}{3}=3$.
**Étape 2 — Résoudre $f(c)=\mu$.**
On cherche $c\in[0,3]$ tel que $c^2=3$. La solution positive est $c=\sqrt{3}$, et elle appartient à $[0,3]$ car $1<\sqrt{3}<2$.
**Étape 3 — Choisir.**
La proposition B est correcte. La proposition A donne $f(1{,}5)=2{,}25$, C donne $f(3)=9$ et D donne $f(9)=81$, aucune de ces valeurs n'étant égale à $\mu=3$.

> **Conclusion.** La bonne réponse est la proposition B : « $\sqrt{3}$ ».`,
    r`**Étape 1 — Calculer la valeur moyenne.**
Pour $f(x)=x^3$ sur $[0,2]$, une primitive est $\frac{x^4}{4}$. On a $\int_0^2 x^3\,dx=\left[\frac{x^4}{4}\right]_0^2=\frac{16}{4}=4$. La longueur vaut $2$, donc $\mu=\frac{4}{2}=2$.
**Étape 2 — Utiliser $f(c)=\mu$.**
Le théorème de la moyenne donne l'existence de $c\in[0,2]$ tel que $c^3=\mu=2$. La fonction $x\mapsto x^3$ étant strictement croissante, ce réel est unique et vaut $\sqrt[3]{2}$.
**Étape 3 — Conclure.**
La quantité demandée est $c^3$, et elle vaut exactement $2$. La réponse numérique est donc $2$.

> **Conclusion.** La réponse est $\boxed{2}$.`,
    r`**Étape 1 — Calculer $\mu$ pour $e^x$.**
Sur $[0,1]$, on a $\int_0^1 e^x\,dx=e-1$ et la longueur vaut $1$, donc $\mu=e-1$. Le réel $c$ vérifiant $e^c=e-1$ est $c=\ln(e-1)$.
**Étape 2 — Encadrer $e-1$.**
On sait que $2<e<3$, donc $1<e-1<2$. En particulier $e-1>0$, ce qui permet d'appliquer le logarithme, et $1<e-1<e$.
**Étape 3 — Conclure et choisir.**
La fonction $\ln$ étant strictement croissante sur $]0,+\infty[$, $1<e-1<e$ donne $\ln1<\ln(e-1)<\ln e$, soit $0<c<1$. Donc $c\in[0,1]$. La proposition D est correcte.

> **Conclusion.** La bonne réponse est la proposition D : « Parce que $1<e-1<e$, donc $0<\ln(e-1)<1$. ».`,
    r`**Étape 1 — Vérifier A et B.**
A : sur $[0,4]$, la valeur moyenne de $f(x)=x$ vaut $\frac{1}{4}\int_0^4 x\,dx=\frac{8}{4}=2$, et $f(2)=2$. A est vraie. B : sur $[0,2]$, la valeur moyenne de $f(x)=2x$ vaut $\frac{1}{2}\int_0^2 2x\,dx=\frac{4}{2}=2$, et $f(1)=2$. B est vraie.
**Étape 2 — Vérifier C et réfuter D.**
C : sur $[0,1]$, $\mu=e-1$ et $f(\ln(e-1))=e^{\ln(e-1)}=e-1$. C est vraie. D : le théorème de la moyenne garantit l'existence d'au moins un $c$, pas l'unicité. Par exemple $f(x)=x^2$ sur $[-1,1]$ admet deux réels $\pm\frac{1}{\sqrt{3}}$ vérifiant $f(c)=\mu$. D est fausse.
**Étape 3 — Conclure.**
Les affirmations vraies sont A, B et C.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Pour $f(x)=x$ sur $[0,4]$, $c=2$ vérifie $f(c)=\mu$. », la proposition B : « Pour $f(x)=2x$ sur $[0,2]$, $c=1$ vérifie $f(c)=\mu$. » et la proposition C : « Pour $f(x)=e^x$ sur $[0,1]$, $c=\ln(e-1)$ vérifie $f(c)=\mu$. ».`,
    r`**Étape 1 — Vérifier A et B.**
A : le théorème de la moyenne affirme que pour $f$ continue sur $[a,b]$, il existe $c\in[a,b]$ tel que $f(c)=\mu$ : la valeur moyenne est donc une valeur atteinte par $f$. A est vraie. B : la démonstration utilise le fait que $\mu$ est compris entre le minimum et le maximum de $f$, puis le théorème des valeurs intermédiaires pour atteindre $\mu$. B est vraie.
**Étape 2 — Vérifier C et réfuter D.**
C : pour $f(x)=x^2$ sur $[0,3]$, $\mu=\frac{1}{3}\int_0^3 x^2\,dx=\frac{9}{3}=3$, et $f(\sqrt{3})=3$. C est vraie. D : le théorème exige la continuité de $f$ sur $[a,b]$ ; une fonction discontinue ne vérifie pas nécessairement la conclusion. D est fausse.
**Étape 3 — Conclure.**
Les affirmations vraies sont A, B et C.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Si $f$ est continue sur $[a,b]$, sa valeur moyenne est une valeur atteinte par $f$ sur $[a,b]$. », la proposition B : « Le théorème de la moyenne est une conséquence du théorème des valeurs intermédiaires. » et la proposition C : « Pour $f(x)=x^2$ sur $[0,3]$, $c=\sqrt{3}$ vérifie $f(c)=\mu$. ».`,
  ],
  "tle-integration-p8-s0": [
    r`**Étape 1 — Rappeler le théorème.**
Si $u$ et $v$ sont dérivables sur un intervalle $I$ contenant $[a,b]$ et si $u'$ et $v'$ sont continues sur $I$, alors
$$\int_a^b u(x)v'(x)\,\mathrm{d}x=\left[u(x)v(x)\right]_a^b-\int_a^b u'(x)v(x)\,\mathrm{d}x.$$

**Étape 2 — Comparer avec les propositions.**
B remplace le signe $-$ par un signe $+$. C écrit $v'$ au lieu de $v$ dans le crochet et dans la seconde intégrale. D inverse l'ordre des deux termes de la formule. Seule A reproduit exactement l'égalité du théorème.

> **Conclusion.** La bonne réponse est la proposition A : « $\left[u(x)v(x)\right]_a^b-\int_a^b u'(x)v(x)\,\mathrm{d}x$ ».`,
    r`**Étape 1 — Identifier le rôle de chaque fonction.**
Dans la formule d'intégration par parties, on choisit un facteur $v'$ que l'on primitive pour obtenir $v$, et l'autre facteur $u$ que l'on dérive pour obtenir $u'$.

**Étape 2 — Répondre à la question.**
La fonction dérivée est donc $u$ : c'est elle qui est remplacée par $u'$ dans la seconde intégrale.

**Étape 3 — Vérifier sur un exemple.**
Pour $\int x\mathrm{e}^x\,\mathrm{d}x$, on dérive $u(x)=x$ en $u'(x)=1$ et on primitive $v'(x)=\mathrm{e}^x$ en $v(x)=\mathrm{e}^x$. C'est bien $u$ qui est dérivée. La réponse est $u$.

> **Conclusion.** La réponse est « u » : dans la formule d'intégration par parties, on dérive $u$ et on primitive $v'$.`,
    r`**Étape 1 — Évaluer le crochet en $1$.**
Pour $u(x)=x$ et $v(x)=x^2$, on a $u(x)v(x)=x^3$. La notation $\left[u(x)v(x)\right]_0^1$ signifie que l'on évalue cette expression en $1$ puis en $0$, et que l'on soustrait la seconde valeur de la première. En $1$,
$$u(1)v(1)=1\times1^2=1.$$

**Étape 2 — Évaluer le crochet en $0$.**
En $0$,
$$u(0)v(0)=0\times0^2=0.$$

**Étape 3 — Soustraire et conclure.**
On obtient
$$\left[u(x)v(x)\right]_0^1=u(1)v(1)-u(0)v(0)=1-0=1.$$
La borne supérieure est $1$ et la borne inférieure est $0$ : l'ordre de la soustraction est donc bien respecté. La valeur demandée est $1$.

> **Conclusion.** On a $\left[u(x)v(x)\right]_0^1=\boxed{1}$.`,
    r`**Étape 1 — Reconnaître la fonction $u$.**
Dans l'intégration par parties de $\int_1^{\mathrm{e}}\ln x\,\mathrm{d}x$, on pose $u(x)=\ln x$. La fonction $\ln$ est définie et dérivable sur $]0,+\infty[$.

**Étape 2 — Dériver $u$.**
La dérivée de $\ln x$ est
$$u'(x)=\frac{1}{x}\quad\text{pour tout }x>0.$$

**Étape 3 — Vérifier le domaine.**
Sur l'intervalle d'intégration $[1,\mathrm{e}]$, on a $x\ge1>0$, donc l'expression $\dfrac1x$ est bien définie.

> **Conclusion.** On a $u'(x)=\boxed{\dfrac1x}$, soit $\text{1/x}$.`,
    r`**Étape 1 — Se souvenir de la dérivation d'un produit.**
Si $u$ et $v$ sont dérivables sur un intervalle $I$, alors le produit $uv$ est dérivable sur $I$ et
$$(uv)'=u'v+uv'.$$

**Étape 2 — Éliminer les distracteurs.**
A est faux : la dérivée d'un produit n'est pas le produit des dérivées. B est faux : la dérivation d'un produit donne une somme et non une différence. D est faux : le produit $uv$ est dérivable dès que $u$ et $v$ le sont. Seule C est correcte.

> **Conclusion.** La bonne réponse est la proposition C : « $(uv)'=u'v+uv'$ ».`,
    r`**Étape 1 — Intégrer la dérivée du produit.**
La fonction $uv$ est dérivable sur $I$, de dérivée continue $(uv)'=u'v+uv'$. En intégrant sur $[a,b]$, le théorème fondamental du calcul intégral donne
$$\int_a^b (uv)'(x)\,\mathrm{d}x=\left[u(x)v(x)\right]_a^b.$$

**Étape 2 — Utiliser la linéarité de l'intégrale.**
On a donc
$$\left[u(x)v(x)\right]_a^b=\int_a^b\left(u'(x)v(x)+u(x)v'(x)\right)\mathrm{d}x
=\int_a^b u'(x)v(x)\,\mathrm{d}x+\int_a^b u(x)v'(x)\,\mathrm{d}x.$$

**Étape 3 — Éliminer les distracteurs.**
A inverse le signe du second terme. C omet la dérivée du produit. D remplace la somme des intégrales par leur produit. Seule B est exacte.

> **Conclusion.** La bonne réponse est la proposition B : « $\left[u(x)v(x)\right]_a^b=\int_a^b u'(x)v(x)\,\mathrm{d}x+\int_a^b u(x)v'(x)\,\mathrm{d}x$ ».`,
    r`**Étape 1 — Choisir $u$ et $v'$.**
On pose $u(x)=x$, donc $u'(x)=1$, et $v'(x)=\sin x$, donc $v(x)=-\cos x$.

**Étape 2 — Appliquer la formule d'intégration par parties.**
$$\int_0^{\pi/2}x\sin x\,\mathrm{d}x=\left[-x\cos x\right]_0^{\pi/2}-\int_0^{\pi/2}1\times(-\cos x)\,\mathrm{d}x.$$

**Étape 3 — Calculer le crochet.**
En $\dfrac{\pi}{2}$, on a $-x\cos x=0$. En $0$, on a $-0\times\cos0=0$. Donc
$$\left[-x\cos x\right]_0^{\pi/2}=0-0=0.$$

**Étape 4 — Calculer la seconde intégrale et conclure.**
Le signe moins placé devant l'intégrale annule celui de $-\cos x$ :
$$\int_0^{\pi/2}x\sin x\,\mathrm{d}x=\int_0^{\pi/2}\cos x\,\mathrm{d}x=\left[\sin x\right]_0^{\pi/2}=1-0=1.$$

> **Conclusion.** On a $\int_0^{\pi/2}x\sin x\,\mathrm{d}x=\boxed{1}$.`,
    r`**Étape 1 — Vérifier A.**
Si $u$ et $v$ sont dérivables sur $I$, alors $uv$ est dérivable sur $I$ et $(uv)'=u'v+uv'$. A est vraie.

**Étape 2 — Vérifier B et C.**
La dérivée $(uv)'$ est continue sur $I$ car $u'$, $v'$, $u$ et $v$ le sont. La fonction $uv$ admet donc une primitive sur $I$, et le théorème fondamental du calcul intégral s'applique : $uv$ est bien une primitive de $(uv)'$. B est vraie. En isolant $\int_a^b uv'$ dans l'égalité intégrée, on obtient exactement la formule d'IPP. C est vraie.

**Étape 3 — Réfuter D.**
Les hypothèses de dérivabilité n'imposent aucun signe à $u$ et $v$ : elles peuvent être négatives ou s'annuler. D est fausse.

**Étape 4 — Conclure.**
Les affirmations vraies sont A, B et C.

> **Conclusion.** La bonne réponse est la proposition A : « La fonction $uv$ est dérivable sur $I$ et $(uv)'=u'v+uv'$. », la proposition B : « La fonction $uv$ admet une primitive sur $I$. » et la proposition C : « On peut écrire $\int_a^b u(x)v'(x)\,\mathrm{d}x=\left[u(x)v(x)\right]_a^b-\int_a^b u'(x)v(x)\,\mathrm{d}x$. ».`,
    r`**Étape 1 — Chercher une primitive de $v'(x)=x$.**
On cherche une fonction $v$ telle que $v'(x)=x$. La règle de dérivation des puissances donne
$$\left(\frac{x^2}{2}\right)'=\frac{2x}{2}=x.$$

**Étape 2 — Choisir la primitive sans constante.**
Toute primitive de $v'$ est de la forme $\dfrac{x^2}{2}+C$ avec $C\in\mathbb{R}$. Dans une intégration par parties, on peut choisir la constante nulle, donc
$$v(x)=\frac{x^2}{2}.$$

**Étape 3 — Vérifier.**
La dérivée de $\dfrac{x^2}{2}$ est bien $x$, et cette expression est définie sur $]0,+\infty[$, intervalle d'étude de $\ln x$.

> **Conclusion.** On a $v(x)=\boxed{\dfrac{x^2}{2}}$, soit $\text{x2/2}$.`,
    r`**Étape 1 — Rappeler le principe.**
Dans une intégration par parties, on part d'un facteur $v'$ que l'on sait intégrer et on cherche une fonction $v$ dont la dérivée est $v'$ : autrement dit, on cherche une primitive de $v'$.

**Étape 2 — Éliminer les distracteurs.**
A est faux : dériver $v'$ donnerait $v''$ et non $v$. B est faux : multiplier $v'$ par $u$ ne permet pas de retrouver $v$. C est faux : c'est $u$ que l'on dérive pour obtenir $u'$, et non $v$. Seule D décrit correctement le calcul de $v$.

> **Conclusion.** La bonne réponse est la proposition D : « En cherchant une primitive de $v'$ sur l'intervalle d'étude. ».`,
    r`**Étape 1 — Identifier $u'$ et $v$.**
On pose $u(x)=\ln x$, donc $u'(x)=\dfrac1x$. On pose $v'(x)=x$, donc une primitive est $v(x)=\dfrac{x^2}{2}$.

**Étape 2 — Former le produit $u'v$.**
L'intégrande restante dans la seconde intégrale est
$$u'(x)v(x)=\frac1x\times\frac{x^2}{2}=\frac{x}{2}.$$

**Étape 3 — Simplifier en précisant le domaine.**
Pour $x>0$, la simplification par $x$ est licite et donne $\dfrac{x}{2}$. Cette expression est bien définie sur $[1,\mathrm{e}]$.

> **Conclusion.** On a $u'(x)v(x)=\boxed{\dfrac{x}{2}}$, soit $\text{x/2}$.`,
    r`**Étape 1 — Poser $u$ et $v'$.**
On écrit
$$I=\frac1\pi\int_0^\pi (x-\pi)\sin x\,\mathrm{d}x.$$
On pose $u(x)=x-\pi$, donc $u'(x)=1$, et $v'(x)=\sin x$, donc $v(x)=-\cos x$.

**Étape 2 — Appliquer la formule d'intégration par parties.**
$$\int_0^\pi (x-\pi)\sin x\,\mathrm{d}x=\left[-(x-\pi)\cos x\right]_0^\pi-\int_0^\pi 1\times(-\cos x)\,\mathrm{d}x.$$

**Étape 3 — Calculer le crochet.**
En $x=\pi$, on a $x-\pi=0$, donc le produit vaut $0$. En $x=0$, on a $-(0-\pi)\cos0=\pi$. Ainsi
$$\left[-(x-\pi)\cos x\right]_0^\pi=0-\pi=-\pi.$$
La seconde intégrale vaut $\int_0^\pi\cos x\,\mathrm{d}x=\left[\sin x\right]_0^\pi=0$.

**Étape 4 — Diviser par $\pi$ et conclure.**
L'intégrale initiale vaut $-\pi$, donc $I=\dfrac{-\pi}{\pi}=-1$.

> **Conclusion.** On a $\dfrac1\pi\int_0^\pi (x-\pi)\sin x\,\mathrm{d}x=\boxed{-1}$.`,
    r`**Étape 1 — Évaluer une primitive aux bornes.**
Par définition, pour une primitive $F$,
$$\left[u(x)v(x)\right]_a^b=u(b)v(b)-u(a)v(a).$$

**Étape 2 — Éliminer les distracteurs.**
A soustrait dans le mauvais ordre : c'est $u(a)v(a)-u(b)v(b)$, l'opposé du bon résultat. C évalue $v'$ et non $v$ en $b$. D évalue $u'$ et non $u$ en $b$. Seule B donne la valeur correcte du crochet.

> **Conclusion.** La bonne réponse est la proposition B : « $u(b)v(b)-u(a)v(a)$ ».`,
    r`**Étape 1 — Vérifier A.**
La formule d'intégration par parties donne
$$\int_a^b u(x)v'(x)\,\mathrm{d}x=\left[u(x)v(x)\right]_a^b-\int_a^b u'(x)v(x)\,\mathrm{d}x.$$
En isolant $\int_a^b u'v$, on obtient
$$\int_a^b u'(x)v(x)\,\mathrm{d}x=\left[u(x)v(x)\right]_a^b-\int_a^b u(x)v'(x)\,\mathrm{d}x.$$
A est donc vraie.

**Étape 2 — Réfuter B et vérifier C.**
B est l'opposé de l'égalité précédente : elle est fausse. En ajoutant $\int_a^b u'v$ aux deux membres de la formule initiale, on obtient
$$\int_a^b u(x)v'(x)\,\mathrm{d}x+\int_a^b u'(x)v(x)\,\mathrm{d}x=\left[u(x)v(x)\right]_a^b.$$
C est vraie.

**Étape 3 — Réfuter D et conclure.**
D remplacerait une somme par une différence : elle est fausse. Les égalités vraies sont A et C.

> **Conclusion.** La bonne réponse est la proposition A : « $\int_a^b u'(x)v(x)\,\mathrm{d}x=\left[u(x)v(x)\right]_a^b-\int_a^b u(x)v'(x)\,\mathrm{d}x$ » et la proposition C : « $\int_a^b u(x)v'(x)\,\mathrm{d}x+\int_a^b u'(x)v(x)\,\mathrm{d}x=\left[u(x)v(x)\right]_a^b$ ».`,
    r`**Étape 1 — Calculer $u'$.**
On pose $u(x)=x$, donc
$$u'(x)=1.$$

**Étape 2 — Utiliser $v(x)=-\cos x$.**
On a choisi $v'(x)=\sin x$, dont une primitive est $v(x)=-\cos x$. Ainsi
$$u'(x)v(x)=1\times(-\cos x)=-\cos x.$$

**Étape 3 — Vérifier le signe.**
La seconde intégrale de l'IPP s'écrit $-\int_0^{\pi/2}u'(x)v(x)\,\mathrm{d}x$. Comme $u'v=-\cos x$, cela donne $-\int_0^{\pi/2}(-\cos x)\,\mathrm{d}x=+\int_0^{\pi/2}\cos x\,\mathrm{d}x$, ce qui est cohérent avec le calcul de l'intégrale.

> **Conclusion.** On a $u'(x)v(x)=\boxed{-\cos x}$, soit $\text{-cos(x)}$.`,
    r`**Étape 1 — Appliquer l'intégration par parties.**
On pose $u(x)=x$, donc $u'(x)=1$, et $v'(x)=\cos x$, donc $v(x)=\sin x$. Alors
$$I=\left[x\sin x\right]_0^{\pi/2}-\int_0^{\pi/2}\sin x\,\mathrm{d}x.$$

**Étape 2 — Calculer chaque terme.**
Le crochet vaut
$$\left[x\sin x\right]_0^{\pi/2}=\frac{\pi}{2}\times1-0=\frac{\pi}{2}.$$
La seconde intégrale vaut
$$\int_0^{\pi/2}\sin x\,\mathrm{d}x=\left[-\cos x\right]_0^{\pi/2}=0-(-1)=1.$$
Ainsi
$$I=\frac{\pi}{2}-1.$$

**Étape 3 — Identifier $a$ et $b$.**
On a $I=\dfrac12\pi+(-1)$, donc $a=\dfrac12$ et $b=-1$. Par conséquent
$$a+b=\frac12-1=-\frac12=-0{,}5.$$

> **Conclusion.** On a $a+b=\boxed{-0.5}$.`,
    r`**Étape 1 — Identifier le choix effectué.**
Le crochet $\left[-x\cos x\right]_0^{\pi/2}$ montre que l'élève a pris une primitive $v(x)=-\cos x$ de $v'(x)=\sin x$, et donc $u(x)=x$ avec $u'(x)=1$.

**Étape 2 — Vérifier la formule.**
Avec ces choix, l'intégration par parties donne
$$\int_0^{\pi/2}x\sin x\,\mathrm{d}x=\left[-x\cos x\right]_0^{\pi/2}-\int_0^{\pi/2}1\times(-\cos x)\,\mathrm{d}x.$$
Comme $-\int(-\cos x)\,\mathrm{d}x=+\int\cos x\,\mathrm{d}x$, on retrouve exactement l'écriture de l'élève.

**Étape 3 — Vérifier le calcul et éliminer les distracteurs.**
Le crochet vaut $0-0=0$ et $\int_0^{\pi/2}\cos x\,\mathrm{d}x=[\sin x]_0^{\pi/2}=1$, donc le résultat $1$ est correct. B est faux car le choix indiqué ne conduirait pas à ce crochet. C et D sont faux car le signe et les bornes sont correctement traités. Seule A convient.

> **Conclusion.** La bonne réponse est la proposition A : « Il a posé $u(x)=x$ et $v'(x)=\sin x$, et son calcul est correct. ».`,
    r`**Étape 1 — Vérifier A.**
La formule d'intégration par parties donne
$$\int_a^b u(x)v'(x)\,\mathrm{d}x=\left[u(x)v(x)\right]_a^b-\int_a^b u'(x)v(x)\,\mathrm{d}x,$$
et $\left[u(x)v(x)\right]_a^b=u(b)v(b)-u(a)v(a)$. A est donc vraie.

**Étape 2 — Réfuter B.**
B comporte un signe $+$ devant la seconde intégrale au lieu du signe $-$ : c'est faux.

**Étape 3 — Vérifier C et D.**
Pour $v'(x)=1$, la fonction $v(x)=x$ est une primitive de $v'$. La formule devient
$$\int_a^b u(x)\,\mathrm{d}x=\left[xu(x)\right]_a^b-\int_a^b xu'(x)\,\mathrm{d}x.$$
C est vraie. Pour $u(x)=1$, on a $u'(x)=0$ et le terme restant est nul ; la formule se réduit à $\int_a^b v'(x)\,\mathrm{d}x=\left[v(x)\right]_a^b$. D est vraie.

**Étape 4 — Conclure.**
Les affirmations vraies sont A, C et D.

> **Conclusion.** La bonne réponse est la proposition A : « $\int_a^b u(x)v'(x)\,\mathrm{d}x=u(b)v(b)-u(a)v(a)-\int_a^b u'(x)v(x)\,\mathrm{d}x$ », la proposition C : « Pour $v'(x)=1$, le choix $v(x)=x$ convient et donne $\int_a^b u(x)\,\mathrm{d}x=\left[xu(x)\right]_a^b-\int_a^b xu'(x)\,\mathrm{d}x$. » et la proposition D : « Pour $u(x)=1$, on a $u'(x)=0$ et $\int_a^b v'(x)\,\mathrm{d}x=\left[v(x)\right]_a^b$. ».`,
    r`**Étape 1 — Dériver le produit $uv$.**
Par hypothèse, $u$ et $v$ sont dérivables sur $I$, donc $uv$ est dérivable sur $I$ et
$$(uv)'(x)=u'(x)v(x)+u(x)v'(x)\quad\text{pour tout }x\in I.$$

**Étape 2 — Reconnaître une primitive.**
La fonction $uv$ a pour dérivée $u'v+uv'$. Par définition, $uv$ est donc une primitive de $u'v+uv'$ sur l'intervalle $I$.

**Étape 3 — Conclure.**
La réponse est oui : c'est précisément cette propriété qui, en intégrant sur $[a,b]$, fournit la formule d'intégration par parties.

> **Conclusion.** La réponse est « oui » : $(uv)'=u'v+uv'$, donc $uv$ est une primitive de $u'v+uv'$.`,
    r`**Étape 1 — Reconnaître la formule d'intégration par parties.**
Posons $u(x)=x^2$ et $v(x)=\ln x$. Alors $u'(x)=2x$ et $v'(x)=\dfrac1x$. La quantité demandée est exactement
$$\left[u(x)v(x)\right]_1^2-\int_1^2 u'(x)v(x)\,\mathrm{d}x,$$
qui, par la formule d'IPP, est égale à
$$\int_1^2 u(x)v'(x)\,\mathrm{d}x=\int_1^2 x^2\times\frac1x\,\mathrm{d}x.$$

**Étape 2 — Simplifier l'intégrande.**
Pour $x\in[1,2]$, on a $x\neq0$ et
$$x^2\times\frac1x=x.$$

**Étape 3 — Calculer l'intégrale.**
$$\int_1^2 x\,\mathrm{d}x=\left[\frac{x^2}{2}\right]_1^2=\frac{2^2}{2}-\frac{1^2}{2}=2-\frac12=\frac32=1{,}5.$$

**Étape 4 — Conclure.**
La valeur de l'expression demandée est $1{,}5$.

> **Conclusion.** On a $\left[u(x)v(x)\right]_1^2-\int_1^2 u'(x)v(x)\,\mathrm{d}x=\boxed{1.5}$.`,
  ],
  "tle-integration-p8-s1": [
    r`**Étape 1 — Appliquer la stratégie du polynôme fois l'exponentielle.**
Dans $\int_0^1 (x^2+1)\mathrm{e}^x\,\mathrm{d}x$, le facteur $x^2+1$ est un polynôme et $\mathrm{e}^x$ admet une primitive immédiate. On choisit donc $u(x)=x^2+1$, que la dérivation simplifie, et $v'(x)=\mathrm{e}^x$, donc $v(x)=\mathrm{e}^x$.

**Étape 2 — Éliminer les distracteurs.**
B est peu efficace : en dérivant $\mathrm{e}^x$, on ne simplifie rien, et il faudrait primitiver $x^2+1$, ce qui augmente le degré. C demande de connaître une primitive de $(x^2+1)\mathrm{e}^x$, qui est justement l'intégrale cherchée. D ne décompose pas correctement l'intégrande : si $v'=1$, alors $u$ doit être $(x^2+1)\mathrm{e}^x$ tout entier, et sa dérivée n'est pas plus simple. Seule A convient.

> **Conclusion.** La bonne réponse est la proposition A : « $u(x)=x^2+1$ et $v'(x)=\mathrm{e}^x$ ».`,
    r`**Étape 1 — Identifier le facteur logarithmique.**
Dans $\int x^3\ln x\,\mathrm{d}x$, le facteur $\ln x$ se simplifie lorsqu'on le dérive, puisque $(\ln x)'=\dfrac1x$. Le facteur $x^3$ est un polynôme, dont on sait trouver facilement une primitive.

**Étape 2 — Choisir $u$ et $v'$.**
On pose donc $u(x)=\ln x$ et $v'(x)=x^3$. Alors $u'(x)=\dfrac1x$ et $v(x)=\dfrac{x^4}{4}$, et la seconde intégrale fait apparaître $\dfrac{x^3}{4}$, qui est simple à primitiver.

**Étape 3 — Conclure.**
La fonction à dériver est $u(x)=\ln x$. La réponse est « ln x ».

> **Conclusion.** On répond : ln x, car on dérive $\ln x$ pour obtenir $\dfrac1x$ et on primitive $x^3$.`,
    r`**Étape 1 — Appliquer l'intégration par parties.**
On pose $u(x)=x$, donc $u'(x)=1$, et $v'(x)=\sin x$, donc $v(x)=-\cos x$. Ainsi
$$\int_0^\pi x\sin x\,\mathrm{d}x=\left[-x\cos x\right]_0^\pi-\int_0^\pi(-\cos x)\,\mathrm{d}x.$$

**Étape 2 — Calculer chaque terme.**
Le crochet vaut
$$\left[-x\cos x\right]_0^\pi=-\pi\cos\pi-0=-\pi\times(-1)=\pi.$$
De plus,
$$\int_0^\pi\cos x\,\mathrm{d}x=\left[\sin x\right]_0^\pi=0.$$
Donc $\int_0^\pi x\sin x\,\mathrm{d}x=\pi$.

**Étape 3 — Diviser par $\pi$ et conclure.**
$$\frac{1}{\pi}\int_0^\pi x\sin x\,\mathrm{d}x=\frac{\pi}{\pi}=1.$$

> **Conclusion.** On a $\dfrac{1}{\pi}\int_0^\pi x\sin x\,\mathrm{d}x=\boxed{1}$.`,
    r`**Étape 1 — Reconnaître un polynôme.**
La fonction $u(x)=x^2+1$ est un polynôme, donc dérivable sur $\mathbb{R}$.

**Étape 2 — Dériver terme à terme.**
La dérivée de $x^2$ est $2x$ et la dérivée de la constante $1$ est $0$. Ainsi
$$u'(x)=2x.$$

**Étape 3 — Conclure.**
L'expression obtenue est définie sur $\mathbb{R}$ et convient pour la seconde intégrale de l'IPP. En effet, on primitive alors $v'(x)=\mathrm{e}^x$ en $v(x)=\mathrm{e}^x$, et le produit $u'(x)v(x)=2x\mathrm{e}^x$ reste simple à intégrer.

> **Conclusion.** On a $u'(x)=\boxed{2x}$, soit $\text{2*x}$.`,
    r`**Étape 1 — Reconnaître le cas de $\ln x$ seul.**
Dans $\int_1^{\mathrm{e}}\ln x\,\mathrm{d}x$, on peut écrire $\ln x=\ln x\times1$. On choisit alors $u(x)=\ln x$ et $v'(x)=1$.

**Étape 2 — Trouver $v$.**
Une primitive de $v'(x)=1$ est $v(x)=x$. On a donc $u'(x)=\dfrac1x$ et la formule donne
$$\int_1^{\mathrm{e}}\ln x\,\mathrm{d}x=\left[x\ln x\right]_1^{\mathrm{e}}-\int_1^{\mathrm{e}}x\times\frac1x\,\mathrm{d}x.$$

**Étape 3 — Éliminer les distracteurs.**
A et B choisissent $v'=\ln x$, dont on ne connaît pas de primitive simple au programme. D choisit $v'=x$, ce qui correspondrait à l'intégrande $x\ln x$ et non à $\ln x$. Seule C convient.

> **Conclusion.** La bonne réponse est la proposition C : « $u(x)=\ln x$ et $v'(x)=1$ ».`,
    r`**Étape 1 — Appliquer la stratégie du polynôme fois le cosinus.**
Dans $\int_0^{\pi/2}(x^2+3)\cos x\,\mathrm{d}x$, le polynôme $x^2+3$ est dérivé pour abaisser son degré, et $\cos x$ est intégré en $\sin x$. On choisit donc $u(x)=x^2+3$ et $v'(x)=\cos x$, d'où $v(x)=\sin x$.

**Étape 2 — Éliminer les distracteurs.**
A inverse les rôles : dériver $\cos x$ ne simplifie pas le facteur trigonométrique et il faudrait primitiver le polynôme. C est incohérent : avec $v'(x)=-\sin x$, on aurait $v(x)=\cos x$, mais l'intégrande serait $-(x^2+3)\sin x$ et non $(x^2+3)\cos x$. D ferait intervenir une primitive de $(x^2+3)\cos x$, inconnue. Seule B convient.

> **Conclusion.** La bonne réponse est la proposition B : « $u(x)=x^2+3$ et $v'(x)=\cos x$ ».`,
    r`**Étape 1 — Calculer $\int_0^{\pi/2}x\cos x\,\mathrm{d}x$.**
On pose $u(x)=x$, $u'(x)=1$, $v'(x)=\cos x$, $v(x)=\sin x$. Alors
$$\int_0^{\pi/2}x\cos x\,\mathrm{d}x=\left[x\sin x\right]_0^{\pi/2}-\int_0^{\pi/2}\sin x\,\mathrm{d}x.$$
Le crochet vaut $\dfrac{\pi}{2}$, et $\int_0^{\pi/2}\sin x\,\mathrm{d}x=\left[-\cos x\right]_0^{\pi/2}=1$. Donc cette intégrale vaut $\dfrac{\pi}{2}-1$.

**Étape 2 — Ajouter le terme constant.**
$$\int_0^{\pi/2}(x+1)\cos x\,\mathrm{d}x=\int_0^{\pi/2}x\cos x\,\mathrm{d}x+\int_0^{\pi/2}\cos x\,\mathrm{d}x.$$
Or $\int_0^{\pi/2}\cos x\,\mathrm{d}x=\left[\sin x\right]_0^{\pi/2}=1$. La somme vaut donc $\dfrac{\pi}{2}-1+1=\dfrac{\pi}{2}$.

**Étape 3 — Multiplier par $\dfrac{2}{\pi}$.**
$$\frac{2}{\pi}\times\frac{\pi}{2}=1.$$

> **Conclusion.** On a $\dfrac{2}{\pi}\int_0^{\pi/2}(x+1)\cos x\,\mathrm{d}x=\boxed{1}$.`,
    r`**Étape 1 — Poser $u$ et $v'$.**
On choisit $u(x)=\ln x$, donc $u'(x)=\dfrac1x$, et $v'(x)=x$, donc $v(x)=\dfrac{x^2}{2}$.

**Étape 2 — Appliquer la formule d'intégration par parties.**
$$\int x\ln x\,\mathrm{d}x=\frac{x^2}{2}\ln x-\int\frac{x^2}{2}\times\frac1x\,\mathrm{d}x.$$

**Étape 3 — Simplifier et intégrer.**
L'intégrande restante vaut $\dfrac{x}{2}$, donc
$$\int x\ln x\,\mathrm{d}x=\frac{x^2}{2}\ln x-\frac{x^2}{4}+C.$$
En dérivant $\dfrac{x^2}{2}\ln x-\dfrac{x^2}{4}$, on retrouve bien $x\ln x$ : la première partie donne $x\ln x+\dfrac{x}{2}$ et la seconde $-\dfrac{x}{2}$.

**Étape 4 — Conclure.**
Une primitive sans constante est $\dfrac{x^2}{2}\ln x-\dfrac{x^2}{4}$.

> **Conclusion.** Une primitive est $\boxed{\dfrac{x^2}{2}\ln x-\dfrac{x^2}{4}}$, soit $\text{x2/2*ln(x)-x2/4}$.`,
    r`**Étape 1 — Appliquer l'intégration par parties.**
Pour $I=\int_0^1 (x+2)\mathrm{e}^x\,\mathrm{d}x$, on pose $u(x)=x+2$, donc $u'(x)=1$, et $v'(x)=\mathrm{e}^x$, donc $v(x)=\mathrm{e}^x$. Ainsi
$$I=\left[(x+2)\mathrm{e}^x\right]_0^1-\int_0^1\mathrm{e}^x\,\mathrm{d}x.$$

**Étape 2 — Calculer.**
Le crochet vaut
$$\left[(x+2)\mathrm{e}^x\right]_0^1=3\mathrm{e}-2.$$
L'intégrale restante vaut $\int_0^1\mathrm{e}^x\,\mathrm{d}x=\mathrm{e}-1$. Donc
$$I=3\mathrm{e}-2-(\mathrm{e}-1)=2\mathrm{e}-1.$$

**Étape 3 — Retrancher $2\mathrm{e}$.**
$$I-2\mathrm{e}=2\mathrm{e}-1-2\mathrm{e}=-1.$$

> **Conclusion.** On a $\int_0^1 (x+2)\mathrm{e}^x\,\mathrm{d}x-2\mathrm{e}=\boxed{-1}$.`,
    r`**Étape 1 — Chercher une primitive de $x^2$.**
On veut $v$ telle que $v'(x)=x^2$. La règle de dérivation des puissances donne
$$\left(\frac{x^3}{3}\right)'=\frac{3x^2}{3}=x^2.$$

**Étape 2 — Choisir la constante nulle.**
Toute primitive de $x^2$ s'écrit $\dfrac{x^3}{3}+C$. Dans l'intégration par parties, on peut choisir $C=0$, donc
$$v(x)=\frac{x^3}{3}.$$

**Étape 3 — Vérifier le domaine.**
Cette expression est définie sur $\mathbb{R}$, donc en particulier sur $[1,\mathrm{e}]$.

> **Conclusion.** On a $v(x)=\boxed{\dfrac{x^3}{3}}$, soit $\text{x3/3}$.`,
    r`**Étape 1 — Choisir $u$ et $v'$.**
Pour $\int x\mathrm{e}^x\,\mathrm{d}x$, on pose $u(x)=x$, donc $u'(x)=1$, et $v'(x)=\mathrm{e}^x$, donc $v(x)=\mathrm{e}^x$.

**Étape 2 — Appliquer la formule.**
$$\int x\mathrm{e}^x\,\mathrm{d}x=x\mathrm{e}^x-\int 1\times\mathrm{e}^x\,\mathrm{d}x=x\mathrm{e}^x-\mathrm{e}^x+C.$$

**Étape 3 — Factoriser et vérifier.**
On factorise par $\mathrm{e}^x$ :
$$x\mathrm{e}^x-\mathrm{e}^x=(x-1)\mathrm{e}^x.$$
En dérivant $(x-1)\mathrm{e}^x$, on obtient $1\times\mathrm{e}^x+(x-1)\mathrm{e}^x=x\mathrm{e}^x$, ce qui confirme le résultat.

> **Conclusion.** Une primitive est $\boxed{(x-1)\mathrm{e}^x}$, soit $\text{(x-1)*exp(x)}$.`,
    r`**Étape 1 — Séparer les deux intégrales.**
On a
$$I=\int_1^{\mathrm{e}}x\ln x\,\mathrm{d}x+\int_1^{\mathrm{e}}\ln x\,\mathrm{d}x.$$

**Étape 2 — Calculer $\int_1^{\mathrm{e}}x\ln x\,\mathrm{d}x$.**
Avec $u=\ln x$ et $v'=x$, on obtient $u'=\dfrac1x$ et $v=\dfrac{x^2}{2}$. Donc
$$\int_1^{\mathrm{e}}x\ln x\,\mathrm{d}x=\left[\frac{x^2}{2}\ln x\right]_1^{\mathrm{e}}-\int_1^{\mathrm{e}}\frac{x}{2}\,\mathrm{d}x
=\frac{\mathrm{e}^2}{2}-\frac{\mathrm{e}^2-1}{4}=\frac{\mathrm{e}^2+1}{4}.$$

**Étape 3 — Calculer $\int_1^{\mathrm{e}}\ln x\,\mathrm{d}x$.**
Avec $u=\ln x$ et $v'=1$, on a $v=x$, donc
$$\int_1^{\mathrm{e}}\ln x\,\mathrm{d}x=\left[x\ln x\right]_1^{\mathrm{e}}-\int_1^{\mathrm{e}}1\,\mathrm{d}x=\mathrm{e}-(\mathrm{e}-1)=1.$$

**Étape 4 — Conclure.**
Ainsi $I=\dfrac{\mathrm{e}^2+1}{4}+1=\dfrac{\mathrm{e}^2+5}{4}$, et
$$4I-\mathrm{e}^2=\mathrm{e}^2+5-\mathrm{e}^2=5.$$

> **Conclusion.** On a $4I-\mathrm{e}^2=\boxed{5}$.`,
    r`**Étape 1 — Choisir le facteur à dériver.**
Dans $\int x^3\ln x\,\mathrm{d}x$, on dérive $\ln x$ pour obtenir $\dfrac1x$, ce qui fera baisser le degré de la puissance de $x$ dans la seconde intégrale. On pose donc $u(x)=\ln x$ et $v'(x)=x^3$.

**Étape 2 — Calculer $u'$ et $v$.**
$$u'(x)=\frac1x,\qquad v(x)=\frac{x^4}{4}.$$

**Étape 3 — Éliminer les distracteurs.**
A inverse les rôles : il faudrait primitiver $\ln x$, ce qui est justement l'objet d'une IPP et ne simplifie pas le calcul. B dérive le produit entier, ce qui ne correspond pas à la forme $uv'$ avec $v'=1$ et conduit à une intégrande plus compliquée. C est faux : $v'(x)=x^4$ ne correspond pas au facteur $x^3$ de l'énoncé. Seule D convient.

> **Conclusion.** La bonne réponse est la proposition D : « $u(x)=\ln x$ et $v'(x)=x^3$ ».`,
    r`**Étape 1 — Vérifier A.**
Pour $\int P(x)\mathrm{e}^x\,\mathrm{d}x$ avec $P$ polynôme, on choisit $u(x)=P(x)$ et $v'(x)=\mathrm{e}^x$. La dérivation abaisse le degré de $P$ et $\mathrm{e}^x$ s'intègre immédiatement. A est vraie.

**Étape 2 — Vérifier B et D.**
Pour $\int P(x)\cos x\,\mathrm{d}x$, on dérive $P$ et on intègre $\cos x$ : $u=P$ et $v'=\cos x$ conviennent. B est vraie. Pour $\int (2x+1)\sin x\,\mathrm{d}x$, on dérive le polynôme $2x+1$ et on intègre $\sin x$ : $u=2x+1$ et $v'=\sin x$ conviennent. D est vraie.

**Étape 3 — Réfuter C.**
Pour $\int x^2\ln x\,\mathrm{d}x$, choisir $u=x^2$ et $v'=\ln x$ obligerait à primitiver $\ln x$ et à dériver $x^2$, ce qui ne fait pas disparaître le logarithme. Il faut au contraire poser $u=\ln x$ et $v'=x^2$. C est fausse.

**Étape 4 — Conclure.**
Les stratégies adaptées sont A, B et D.

> **Conclusion.** La bonne réponse est la proposition A : « Pour $\int_0^1 (x^2+1)\mathrm{e}^x\,\mathrm{d}x$ : $u(x)=x^2+1$ et $v'(x)=\mathrm{e}^x$. », la proposition B : « Pour $\int_0^{\pi/2}(x^3+1)\cos x\,\mathrm{d}x$ : $u(x)=x^3+1$ et $v'(x)=\cos x$. » et la proposition D : « Pour $\int_0^1 (2x+1)\sin x\,\mathrm{d}x$ : $u(x)=2x+1$ et $v'(x)=\sin x$. ».`,
    r`**Étape 1 — Calculer $\int_0^{\pi}x\cos x\,\mathrm{d}x$.**
On pose $u(x)=x$, $u'(x)=1$, $v'(x)=\cos x$, $v(x)=\sin x$. Alors
$$\int_0^{\pi}x\cos x\,\mathrm{d}x=\left[x\sin x\right]_0^{\pi}-\int_0^{\pi}\sin x\,\mathrm{d}x.$$
Le crochet vaut $0$, et
$$\int_0^{\pi}\sin x\,\mathrm{d}x=\left[-\cos x\right]_0^{\pi}=1+1=2.$$
Donc $\int_0^{\pi}x\cos x\,\mathrm{d}x=-2$.

**Étape 2 — Ajouter le terme constant.**
$$\int_0^{\pi}(x+1)\cos x\,\mathrm{d}x=\int_0^{\pi}x\cos x\,\mathrm{d}x+\int_0^{\pi}\cos x\,\mathrm{d}x.$$
Or $\int_0^{\pi}\cos x\,\mathrm{d}x=\left[\sin x\right]_0^{\pi}=0$. La valeur est donc $-2+0=-2$.

> **Conclusion.** On a $\int_0^{\pi}(x+1)\cos x\,\mathrm{d}x=\boxed{-2}$.`,
    r`**Étape 1 — Première intégration par parties.**
Pour $I=\int_0^1 x^2\mathrm{e}^x\,\mathrm{d}x$, on pose $u(x)=x^2$, $u'(x)=2x$, $v'(x)=\mathrm{e}^x$, $v(x)=\mathrm{e}^x$. Alors
$$I=\left[x^2\mathrm{e}^x\right]_0^1-2\int_0^1 x\mathrm{e}^x\,\mathrm{d}x=\mathrm{e}-2J,$$
où $J=\int_0^1 x\mathrm{e}^x\,\mathrm{d}x$.

**Étape 2 — Calculer $J$ par une seconde intégration par parties.**
On pose $u_1(x)=x$, $u_1'(x)=1$, $v_1'(x)=\mathrm{e}^x$, $v_1(x)=\mathrm{e}^x$. Donc
$$J=\left[(x-1)\mathrm{e}^x\right]_0^1=0-(-1)=1.$$

**Étape 3 — En déduire $I$ et $a+b$.**
Ainsi $I=\mathrm{e}-2$, donc $a=1$ et $b=-2$. Par conséquent
$$a+b=1-2=-1.$$

> **Conclusion.** On a $a+b=\boxed{-1}$.`,
    r`**Étape 1 — Appliquer la formule avec $u(x)=x^2$.**
On choisit $u(x)=x^2$, donc $u'(x)=2x$, et $v'(x)=\mathrm{e}^x$, donc $v(x)=\mathrm{e}^x$. La formule donne
$$\int_0^1 x^2\mathrm{e}^x\,\mathrm{d}x=\left[x^2\mathrm{e}^x\right]_0^1-\int_0^1 2x\mathrm{e}^x\,\mathrm{d}x.$$

**Étape 2 — Identifier l'intégrale restante.**
L'intégrale restante dans la formule, avec son signe, est donc
$$-\int_0^1 2x\mathrm{e}^x\,\mathrm{d}x.$$

**Étape 3 — Éliminer les distracteurs.**
B a le mauvais signe : la formule comporte un signe moins. C utilise $\dfrac{x^3}{3}$ au lieu de la dérivée $2x$ de $x^2$. D ajoute un terme $x^2$ qui n'apparaît pas dans $u'v$. Seule A convient.

> **Conclusion.** La bonne réponse est la proposition A : « $-\int_0^1 2x\mathrm{e}^x\,\mathrm{d}x$ ».`,
    r`**Étape 1 — Vérifier A.**
Pour $\int P(x)\mathrm{e}^x\,\mathrm{d}x$ avec $P$ polynôme, le choix $u=P(x)$ et $v'=\mathrm{e}^x$ permet de dériver $P$ et d'intégrer $\mathrm{e}^x$ sans difficulté : c'est la stratégie du cours. A est vraie.

**Étape 2 — Vérifier B et C.**
Pour $\int P(x)\ln x\,\mathrm{d}x$, on dérive $\ln x$ et on primitive le polynôme $P$ : $u=\ln x$ et $v'=P(x)$. B est vraie. Pour $\int\ln x\,\mathrm{d}x$, on écrit $\ln x=\ln x\times1$, donc $u=\ln x$, $v'=1$ et $v=x$. C est vraie.

**Étape 3 — Réfuter D.**
Pour $\int x^2\ln x\,\mathrm{d}x$, choisir $u=x^2$ et $v'=\ln x$ forcerait à chercher une primitive de $\ln x$ et à dériver $x^2$, sans faire disparaître le logarithme. Il faut choisir l'inverse. D est fausse.

**Étape 4 — Conclure.**
Les affirmations vraies sont A, B et C.

> **Conclusion.** La bonne réponse est la proposition A : « Pour $\int P(x)\mathrm{e}^x\,\mathrm{d}x$ avec $P$ polynôme, on choisit $u(x)=P(x)$ et $v'(x)=\mathrm{e}^x$. », la proposition B : « Pour $\int P(x)\ln x\,\mathrm{d}x$ avec $P$ polynôme, on choisit $u(x)=\ln x$ et $v'(x)=P(x)$. » et la proposition C : « Pour $\int \ln x\,\mathrm{d}x$, on peut choisir $u(x)=\ln x$ et $v'(x)=1$, donc $v(x)=x$. ».`,
    r`**Étape 1 — Choisir $u$ et $v'$.**
Pour $\int x\cos x\,\mathrm{d}x$, on dérive le facteur $x$ et on primitive $\cos x$. On pose donc $u(x)=x$, $u'(x)=1$, $v'(x)=\cos x$ et $v(x)=\sin x$.

**Étape 2 — Appliquer l'intégration par parties.**
$$\int x\cos x\,\mathrm{d}x=x\sin x-\int 1\times\sin x\,\mathrm{d}x.$$

**Étape 3 — Intégrer $\sin x$ et conclure.**
Une primitive de $\sin x$ est $-\cos x$, donc
$$\int x\cos x\,\mathrm{d}x=x\sin x-(-\cos x)+C=x\sin x+\cos x+C.$$
En dérivant $x\sin x+\cos x$, on obtient $\sin x+x\cos x-\sin x=x\cos x$, ce qui vérifie le résultat.

> **Conclusion.** Une primitive est $\boxed{x\sin x+\cos x}$, soit $\text{x*sin(x)+cos(x)}$.`,
    r`**Étape 1 — Chercher une primitive de $v'(x)=\ln x$.**
On sait, par une intégration par parties avec $u=\ln x$ et $v'=1$, que
$$v(x)=x\ln x-x$$
est une primitive de $\ln x$.

**Étape 2 — Calculer l'intégrande obtenue.**
Avec $u(x)=x^2$, on a $u'(x)=2x$. L'intégrale restante est donc
$$\int 2x(x\ln x-x)\,\mathrm{d}x=\int\left(2x^2\ln x-2x^2\right)\mathrm{d}x.$$

**Étape 3 — Comparer à l'intégrale initiale.**
L'intégrale initiale était $\int x^2\ln x\,\mathrm{d}x$. La nouvelle intégrale contient encore le terme $2x^2\ln x$, avec un coefficient plus grand, et un terme supplémentaire $-2x^2$ : elle n'est pas plus simple. Le bon choix est $u=\ln x$ et $v'=x^2$. La réponse est non.

> **Conclusion.** La réponse est « non » : le choix $u=x^2$ et $v'=\ln x$ conduit à une intégrale plus compliquée.`,
  ],
  "tle-integration-p9-s0": [
    r`**Étape 1 — Rappeler la définition.**
Dire que $F$ est une primitive de $f$ sur un intervalle $I$ signifie que $F$ est dérivable sur $I$ et que
$$F'(x)=f(x)\quad\text{pour tout }x\in I.$$
C'est donc $F$ que l'on dérive pour retrouver $f$.

**Étape 2 — Éliminer les distracteurs.**
B écrit $F=f'$ : c'est $F$ qui doit être dérivée, donc $F'=f$. C écrit $F'=f'$, ce qui donnerait $F=f+C$ et non $F'=f$ en général. D écrit $F=f$ : une primitive n'est pas égale à la fonction elle-même. Seule A traduit la définition.

**Étape 3 — Vérifier sur un exemple.**
Pour $f(x)=2x$, la fonction $F(x)=x^2$ vérifie bien $F'(x)=2x=f(x)$. C'est une primitive de $f$.

> **Conclusion.** La bonne réponse est la proposition A : « $F'=f$ sur $I$ ».`,
    r`**Étape 1 — Dériver la fonction proposée.**
La dérivée de $\cos x$ est $-\sin x$, donc
$$(\cos x)'=-\sin x.$$

**Étape 2 — Comparer à la fonction dont on cherche une primitive.**
On cherche une fonction $F$ telle que $F'(x)=\sin x$. Or la dérivée de $\cos x$ vaut $-\sin x$, qui est l'opposé de $\sin x$. Ce n'est donc pas la bonne fonction : c'est $x\mapsto-\cos x$ qui vérifie $(-\cos x)'=\sin x$.

**Étape 3 — Conclure.**
Les primitives de $\sin x$ sur $\mathbb{R}$ sont les fonctions $x\mapsto-\cos x+C$ avec $C\in\mathbb{R}$. L'affirmation proposée est donc fausse : elle oublie le signe moins.

> **Conclusion.** La réponse est « faux » : $x\mapsto\cos x$ a pour dérivée $-\sin x$, donc n'est pas une primitive de $\sin x$.`,
    r`**Étape 1 — Trouver une primitive.**
Une primitive de $\sin x$ sur $\mathbb{R}$ est $-\cos x$, car $(-\cos x)'=\sin x$. Attention au signe moins, souvent oublié.

**Étape 2 — Évaluer aux bornes.**
Par le théorème fondamental,
$$\int_0^\pi\sin x\,\mathrm{d}x=\Big[-\cos x\Big]_0^\pi=-\cos\pi-(-\cos 0).$$
On sait que $\cos\pi=-1$ et $\cos 0=1$. Donc
$$\int_0^\pi\sin x\,\mathrm{d}x=-(-1)+1=1+1=2.$$

**Étape 3 — Contrôler le signe.**
Sur $[0,\pi]$, $\sin x\ge0$ : l'intégrale doit être positive, ce qui est cohérent avec $2$.

> **Conclusion.** On a $\int_0^\pi\sin x\,\mathrm{d}x=\boxed{2}$.`,
    r`**Étape 1 — Écrire la primitive générale.**
Si $F$ est une primitive de $f(x)=3x^2$, alors $F'(x)=3x^2$. La dérivée de $x^3$ étant $3x^2$, on a
$$F(x)=x^3+C\quad\text{avec }C\in\mathbb{R}.$$

**Étape 2 — Utiliser la condition initiale.**
On impose $F(0)=1$, ce qui donne
$$F(0)=0^3+C=C=1.$$
Donc $C=1$ et $F(x)=x^3+1$.

**Étape 3 — Vérifier.**
On a bien $F'(x)=3x^2$ et $F(0)=1$. Attention : oublier la constante $C$ est l'erreur classique dans ce type de question.

> **Conclusion.** On a $F(x)=\boxed{x^3+1}$, soit $\text{x3+1}$.`,
    r`**Étape 1 — Chercher une primitive.**
On cherche $F$ telle que $F'(x)=x^2$. En inversant la règle $(x^n)'=nx^{n-1}$, on doit augmenter l'exposant d'une unité puis diviser par le nouvel exposant :
$$F(x)=\frac{x^3}{3}+C.$$

**Étape 2 — Vérifier.**
On dérive $\dfrac{x^3}{3}$ :
$$\left(\frac{x^3}{3}\right)'=\frac{3x^2}{3}=x^2.$$
C'est bien la fonction demandée.

**Étape 3 — Éliminer les distracteurs.**
A donne $3x^2$, qui est la dérivée de $x^3$, pas une primitive de $x^2$. B donne $2x$, dérivée de $x^2$. D donne $x^3$, dont la dérivée est $3x^2\neq x^2$. Seule C convient.

> **Conclusion.** La bonne réponse est la proposition C : « $\dfrac{x^3}{3}$ ».`,
    r`**Étape 1 — Vérifier le domaine de définition.**
Sur $]-\infty,0[$, on a $x<0$, donc $-x>0$. L'expression $\ln(-x)$ est bien définie sur cet intervalle, contrairement à $\ln x$ et à $-\ln x$ qui ne sont définis que pour $x>0$.

**Étape 2 — Dériver la fonction proposée.**
Posons $F(x)=\ln(-x)$ et $u(x)=-x$, donc $u'(x)=-1$. Alors
$$F'(x)=\frac{u'(x)}{u(x)}=\frac{-1}{-x}=\frac1x.$$
Ainsi $F$ est une primitive de $f(x)=\dfrac1x$ sur $]-\infty,0[$.

**Étape 3 — Comparer les autres propositions.**
La fonction $-\ln(-x)$ a pour dérivée $-\dfrac1x$, c'est l'opposé. Sur $]-\infty,0[$, la primitive de $\dfrac1x$ est donc $\ln(-x)$ à constante près.

> **Conclusion.** La bonne réponse est la proposition B : « $\ln(-x)$ ».`,
    r`**Étape 1 — Primitive de $\dfrac1{x^2}$.**
On écrit $\dfrac1{x^2}=x^{-2}$. En inversant la dérivation des puissances,
$$\left(-\frac1x\right)'=(-x^{-1})'=x^{-2}=\frac1{x^2}.$$
Une primitive est donc $-\dfrac1x$. Le signe moins est essentiel : sans lui, on obtiendrait $-\dfrac{x^2}{2}$ ou une dérivée de signe opposé.

**Étape 2 — Évaluer aux bornes.**
$$\int_1^4\frac1{x^2}\,\mathrm{d}x=\left[-\frac1x\right]_1^4=-\frac14-\left(-\frac11\right)=-\frac14+1=\frac34=0.75.$$

**Étape 3 — Contrôler.**
La fonction $x\mapsto\dfrac1{x^2}$ est positive sur $[1,4]$, donc l'intégrale doit être positive : $0.75>0$ est cohérent.

> **Conclusion.** On a $\int_1^4\dfrac1{x^2}\,\mathrm{d}x=\boxed{0.75}$.`,
    r`**Étape 1 — Tester un contre-exemple.**
Prenons $f(x)=g(x)=1$ sur $[0,1]$. Une primitive de $f$ est $F(x)=x$, et une primitive de $g$ est $G(x)=x$. Leur produit est $FG(x)=x^2$.

**Étape 2 — Comparer avec la primitive du produit.**
Le produit $fg$ vaut $1$, dont une primitive est $x+C$. Or $(x^2)'=2x\neq1$ : la fonction $x^2$ n'est pas une primitive du produit $fg$. Donc l'affirmation est fausse.

**Étape 3 — Rappeler la bonne méthode.**
Pour primitiver un produit, on ne multiplie pas les primitives. Il faut faire apparaître une forme $u'u^n$, $\dfrac{u'}{u}$ ou $u'\mathrm{e}^u$, ou bien utiliser une intégration par parties.

> **Conclusion.** La réponse est « faux » : la primitive d'un produit n'est pas le produit des primitives.`,
    r`**Étape 1 — Écrire la formule de la valeur moyenne.**
Pour $f$ continue sur $[a,b]$, la valeur moyenne est
$$\mu=\frac{1}{b-a}\int_a^b f(x)\,\mathrm{d}x.$$
Ici $a=0$, $b=2$ et $f(x)=x$, donc $\mu=\dfrac12\int_0^2 x\,\mathrm{d}x$.

**Étape 2 — Calculer l'intégrale.**
Une primitive de $x$ est $\dfrac{x^2}{2}$, donc
$$\int_0^2 x\,\mathrm{d}x=\left[\frac{x^2}{2}\right]_0^2=\frac{2^2}{2}-0=\frac42=2.$$

**Étape 3 — Diviser par $b-a$ et vérifier.**
$$\mu=\frac{2}{2-0}=\frac22=1.$$
Oublier de diviser par $b-a=2$ donnerait $2$, ce qui est faux. Sur $[0,2]$, la moyenne de $x$ vaut bien $1$.

> **Conclusion.** La valeur moyenne vaut $\boxed{1}$.`,
    r`**Étape 1 — Reconnaître la forme $\dfrac{u'}u$.**
Posons $u(x)=x^2+1$. Alors $u'(x)=2x$, et l'intégrande s'écrit
$$\frac{2x}{x^2+1}=\frac{u'(x)}{u(x)}.$$
Sur $]0,+\infty[$, on a $u(x)\ge1>0$, donc $\dfrac{u'}u$ est bien défini.

**Étape 2 — Trouver une primitive.**
Une primitive de $\dfrac{u'}u$ est $\ln u$ lorsque $u>0$. Donc
$$F(x)=\ln(x^2+1).$$

**Étape 3 — Vérifier en dérivant.**
$$F'(x)=\frac{2x}{x^2+1}.$$
On retrouve bien la fonction de départ.

> **Conclusion.** On a $F(x)=\boxed{\ln(x^2+1)}$, soit $\text{ln(x2+1)}$.`,
    r`**Étape 1 — Écrire la formule.**
Ici $a=1$, $b=4$ et $f(x)=x^2$, donc
$$\mu=\frac{1}{4-1}\int_1^4 x^2\,\mathrm{d}x=\frac13\int_1^4 x^2\,\mathrm{d}x.$$

**Étape 2 — Calculer l'intégrale.**
Une primitive de $x^2$ est $\dfrac{x^3}{3}$, donc
$$\int_1^4 x^2\,\mathrm{d}x=\left[\frac{x^3}{3}\right]_1^4=\frac{4^3}{3}-\frac{1^3}{3}=\frac{64-1}{3}=\frac{63}{3}=21.$$

**Étape 3 — Diviser par $b-a$.**
$$\mu=\frac{21}{4-1}=\frac{21}{3}=7.$$
Ne pas oublier de diviser par $b-a$ : l'intégrale seule vaut $21$, ce n'est pas la valeur moyenne.

> **Conclusion.** La valeur moyenne vaut $\boxed{7}$.`,
    r`**Étape 1 — Repérer le changement de signe.**
Sur $[-1,0]$, on a $x^3\le0$ ; sur $[0,1]$, on a $x^3\ge0$. L'aire géométrique est toujours positive : elle vaut
$$\int_{-1}^1\lvert x^3\rvert\,\mathrm{d}x=\int_{-1}^0(-x^3)\,\mathrm{d}x+\int_0^1 x^3\,\mathrm{d}x.$$

**Étape 2 — Calculer la partie négative.**
Une primitive de $-x^3$ est $-\dfrac{x^4}{4}$, donc
$$\int_{-1}^0(-x^3)\,\mathrm{d}x=\left[-\frac{x^4}{4}\right]_{-1}^0=0-\left(-\frac14\right)=\frac14.$$

**Étape 3 — Calculer la partie positive.**
$$\int_0^1 x^3\,\mathrm{d}x=\left[\frac{x^4}{4}\right]_0^1=\frac14.$$

**Étape 4 — Additionner.**
L'aire vaut $\dfrac14+\dfrac14=\dfrac12=0.5$. Le calcul direct $\int_{-1}^1 x^3\,\mathrm{d}x=0$ donne l'aire algébrique, pas l'aire géométrique.

> **Conclusion.** L'aire géométrique vaut $\boxed{0.5}$.`,
    r`**Étape 1 — Distinguer intégrale et aire.**
Lorsque $f$ change de signe sur $[a,b]$, les parties de la courbe situées au-dessous de l'axe des abscisses comptent négativement dans l'intégrale. L'intégrale n'est donc pas l'aire géométrique.

**Étape 2 — Caractériser la quantité obtenue.**
La quantité $\int_a^b f(x)\,\mathrm{d}x$ s'appelle l'aire algébrique du domaine : elle peut être positive, négative ou nulle selon l'importance des parties au-dessus et au-dessous de l'axe. Elle peut aussi être nulle sans que l'aire géométrique le soit.

**Étape 3 — Éliminer les distracteurs.**
A décrit l'aire géométrique, toujours positive, et non l'intégrale. B est faux : le signe dépend des parties et pas seulement du changement de signe. C confond avec la valeur moyenne. Seule D est correcte.

> **Conclusion.** La bonne réponse est la proposition D : « une aire algébrique, qui peut être positive, négative ou nulle selon les parties ».`,
    r`**Étape 1 — Faire apparaître la forme $\dfrac{u'}u$.**
Posons $u(x)=x^2+1$. Alors $u'(x)=2x$. On écrit
$$\frac{x}{x^2+1}=\frac12\times\frac{2x}{x^2+1}=\frac12\cdot\frac{u'(x)}{u(x)}.$$
Le facteur $\dfrac12$ est indispensable : l'oublier est l'erreur fréquente.

**Étape 2 — Trouver une primitive.**
Sur $]0,+\infty[$, on a $u(x)>0$, donc une primitive de $\dfrac12\dfrac{u'}u$ est
$$F(x)=\frac12\ln(x^2+1)=\frac{\ln(x^2+1)}{2}.$$

**Étape 3 — Vérifier.**
$$F'(x)=\frac12\times\frac{2x}{x^2+1}=\frac{x}{x^2+1}.$$
On retrouve bien l'intégrande.

> **Conclusion.** On a $F(x)=\boxed{\dfrac{\ln(x^2+1)}{2}}$, soit $\text{ln(x2+1)/2}$.`,
    r`**Étape 1 — Choisir $u$ et $v'$.**
Le facteur $x$ est un polynôme que la dérivation simplifie, et $\mathrm{e}^x$ s'intègre immédiatement. On pose $u(x)=x$, donc $u'(x)=1$, et $v'(x)=\mathrm{e}^x$, donc $v(x)=\mathrm{e}^x$.

**Étape 2 — Appliquer la formule avec les bornes d'origine.**
$$\int_0^1 x\mathrm{e}^x\,\mathrm{d}x=\Big[x\mathrm{e}^x\Big]_0^1-\int_0^1\mathrm{e}^x\,\mathrm{d}x.$$
Le crochet vaut $1\times\mathrm{e}^1-0\times\mathrm{e}^0=\mathrm{e}$, et $\int_0^1\mathrm{e}^x\,\mathrm{d}x=\mathrm{e}-1$.

**Étape 3 — Calculer et contrôler.**
$$\int_0^1 x\mathrm{e}^x\,\mathrm{d}x=\mathrm{e}-(\mathrm{e}-1)=1.$$
Sur $[0,1]$, $x\mathrm{e}^x\ge0$ : le résultat positif est cohérent.

> **Conclusion.** On a $\int_0^1 x\mathrm{e}^x\,\mathrm{d}x=\boxed{1}$.`,
    r`**Étape 1 — Partager selon le signe de $x$.**
Sur $[-1,0]$, on a $x\le0$, donc la courbe est sous l'axe ; sur $[0,2]$, on a $x\ge0$, donc elle est au-dessus. L'aire géométrique vaut
$$\mathcal A=\int_{-1}^0(-x)\,\mathrm{d}x+\int_0^2 x\,\mathrm{d}x.$$

**Étape 2 — Calculer la première partie.**
$$\int_{-1}^0(-x)\,\mathrm{d}x=\left[-\frac{x^2}{2}\right]_{-1}^0=0-\left(-\frac12\right)=\frac12.$$

**Étape 3 — Calculer la seconde partie.**
$$\int_0^2 x\,\mathrm{d}x=\left[\frac{x^2}{2}\right]_0^2=\frac42=2.$$

**Étape 4 — Additionner et comparer.**
$$\mathcal A=\frac12+2=\frac52=2.5.$$
Le calcul direct $\int_{-1}^2 x\,\mathrm{d}x=1.5$ donnerait l'aire algébrique, qui est différente car la fonction change de signe.

> **Conclusion.** L'aire géométrique vaut $\boxed{2.5}$.`,
    r`**Étape 1 — Appliquer la stratégie de choix.**
Dans $\int x\mathrm{e}^x\,\mathrm{d}x$, le polynôme $x$ se simplifie quand on le dérive, tandis que $\mathrm{e}^x$ a pour primitive elle-même. On choisit donc $u(x)=x$, $u'(x)=1$, et $v'(x)=\mathrm{e}^x$, $v(x)=\mathrm{e}^x$.

**Étape 2 — Calculer l'intégrale.**
$$\int_0^1 x\mathrm{e}^x\,\mathrm{d}x=\Big[x\mathrm{e}^x\Big]_0^1-\int_0^1\mathrm{e}^x\,\mathrm{d}x=\mathrm{e}-(\mathrm{e}-1)=1.$$

**Étape 3 — Éliminer les distracteurs.**
A dérive $\mathrm{e}^x$ et primitive $x$ en $\dfrac{x^2}{2}$, ce qui augmente le degré du polynôme et complique le calcul. B choisit $u=1$, donc $u'=0$ : il faudrait une primitive de $x\mathrm{e}^x$, qui est justement l'intégrale cherchée. D dérive le produit entier, ce qui ne simplifie pas. Seule C est adaptée.

> **Conclusion.** La bonne réponse est la proposition C : « $u(x)=x$ et $v'(x)=\mathrm{e}^x$ ».`,
    r`**Étape 1 — Vérifier A.**
Si $F$ est une primitive de $f$ sur $I$, alors pour toute constante $C$, $(F+C)'=F'=f$. Réciproquement, si $G$ est une primitive de $f$, alors $(G-F)'=0$ sur l'intervalle $I$, donc $G-F$ est constante. Les primitives sont donc $F+C$. A est vraie.

**Étape 2 — Vérifier B et C.**
Sur $]0,+\infty[$, $(\ln x)'=\dfrac1x$ : B est vraie. Sur $\mathbb{R}^*$, on a $(\ln\lvert x\rvert)'=\dfrac1x$ : C est vraie.

**Étape 3 — Réfuter D.**
La fonction $x\mapsto\dfrac1x$ n'est pas définie en $0$ et tend vers l'infini quand $x$ tend vers $0$. Aucune fonction dérivable sur $\mathbb{R}$ ne peut avoir pour dérivée $\dfrac1x$ sur $\mathbb{R}$. D est fausse.

> **Conclusion.** La bonne réponse est la proposition A : « Si $F$ est une primitive de $f$ sur $I$, alors les primitives de $f$ sur $I$ sont les fonctions $x\mapsto F(x)+C$ avec $C\in\mathbb{R}$. », la proposition B : « Sur $]0,+\infty[$, une primitive de $x\mapsto\dfrac1x$ est $x\mapsto\ln x$. » et la proposition C : « Sur $\mathbb{R}^*$, une primitive de $x\mapsto\dfrac1x$ est $x\mapsto\ln\lvert x\rvert$. ».`,
    r`**Étape 1 — Vérifier A et D.**
La valeur moyenne de $f$ sur $[a,b]$ est bien $\dfrac{1}{b-a}\int_a^b f(x)\,\mathrm{d}x$ : A est vraie. Si $f$ est continue et positive sur $[a,b]$ avec $a<b$, l'intégrale est positive ou nulle : D est vraie.

**Étape 2 — Vérifier B.**
Si $f\ge0$ sur $[a,b]$ et $a<b$, alors $b-a>0$ et l'intégrale d'une fonction positive sur un intervalle orienté dans le sens croissant est positive : B est vraie.

**Étape 3 — Réfuter C.**
Si $a>b$, alors $b-a<0$. En multipliant l'encadrement $m\le f\le M$ par $b-a$ négatif, les inégalités s'inversent :
$$M(b-a)\le\int_a^b f(x)\,\mathrm{d}x\le m(b-a).$$
L'affirmation C, qui garde le sens des inégalités, est donc fausse.

> **Conclusion.** La bonne réponse est la proposition A : « La valeur moyenne de $f$ sur $[a,b]$ est $\dfrac{1}{b-a}\int_a^b f(x)\,\mathrm{d}x$. », la proposition B : « Si $f\ge0$ sur $[a,b]$ avec $a<b$, alors $\int_a^b f(x)\,\mathrm{d}x\ge0$. » et la proposition D : « Si $f$ est continue et positive sur $[a,b]$, alors $\int_a^b f(x)\,\mathrm{d}x\ge0$. ».`,
    r`**Étape 1 — Reconnaître la forme $u'\mathrm{e}^u$.**
Posons $u(x)=x^2+x$. Alors
$$u'(x)=2x+1.$$
L'intégrande s'écrit exactement $u'(x)\mathrm{e}^{u(x)}$, car $(2x+1)\mathrm{e}^{x^2+x}=u'(x)\mathrm{e}^{u(x)}$.

**Étape 2 — Trouver une primitive.**
Une primitive de $u'\mathrm{e}^u$ est $\mathrm{e}^u$. Donc
$$F(x)=\mathrm{e}^{x^2+x}.$$

**Étape 3 — Vérifier en dérivant.**
$$F'(x)=(2x+1)\mathrm{e}^{x^2+x}.$$
On retrouve bien la fonction de départ.

> **Conclusion.** On a $F(x)=\boxed{\mathrm{e}^{x^2+x}}$, soit $\text{exp(x2+x)}$.`,
  ],
  "tle-integration-p10-s0": [
    r`**Étape 1 — Repérer la forme $u'f(u)$.** 
Dans $x\mathrm{e}^{x^2}$, on reconnaît $x$ comme la moitié de la dérivée de $x^2$. En posant :
$$u=x^2, \qquad \mathrm{d}u=2x\,\mathrm{d}x,$$
on a $x\,\mathrm{d}x=\frac12\,\mathrm{d}u$.

**Étape 2 — Transformer les bornes.** 
Pour $x=0$, $u=0$ ; pour $x=1$, $u=1$. L'intégrale devient :
$$\int_0^1 x\mathrm{e}^{x^2}\,\mathrm{d}x=\frac12\int_0^1 \mathrm{e}^u\,\mathrm{d}u.$$

**Étape 3 — Conclure.** 
Le changement de variable adapté est donc $u=x^2$. Les autres propositions ne donnent pas $x\,\mathrm{d}x$ proportionnel à $\mathrm{d}u$. La proposition B est correcte.

> **Conclusion.** La bonne réponse est la proposition B : « $u=x^2$ ».`,
    r`**Étape 1 — Poser $u=1-x^2$.** 
On a $\mathrm{d}u=-2x\,\mathrm{d}x$, donc $3x\,\mathrm{d}x=-\frac32\,\mathrm{d}u$.

**Étape 2 — Changer les bornes.** 
Pour $x=0$, $u=1$ ; pour $x=1$, $u=0$. Ainsi :
$$\int_0^1 3x\sqrt{1-x^2}\,\mathrm{d}x=-\frac32\int_1^0\sqrt u\,\mathrm{d}u=\frac32\int_0^1 u^{1/2}\,\mathrm{d}u.$$

**Étape 3 — Calculer.** 
Une primitive de $u^{1/2}$ est $\frac23u^{3/2}$, donc :
$$\frac32\times\frac23\left[u^{3/2}\right]_0^1=1\times(1-0)=1.$$

> **Conclusion.** L'intégrale vaut $\boxed{1}$.`,
    r`**Étape 1 — Effectuer le changement de variable.** 
On pose $u=\ln x$, donc $\mathrm{d}u=\frac{\mathrm{d}x}{x}$.

**Étape 2 — Modifier les bornes.** 
Pour $x=1$, $u=\ln1=0$ ; pour $x=\mathrm{e}$, $u=\ln\mathrm{e}=1$. L'intégrale devient :
$$\int_1^{\mathrm{e}}\frac{\ln x}{x}\,\mathrm{d}x=\int_0^1 u\,\mathrm{d}u.$$

**Étape 3 — Calculer et conclure.** 
$$\int_0^1 u\,\mathrm{d}u=\left[\frac{u^2}{2}\right]_0^1=\frac12.$$
La forme obtenue est bien $\int_0^1 u\,\mathrm{d}u$, ce qui correspond à la proposition C.

> **Conclusion.** La bonne réponse est la proposition C : « $\displaystyle\int_0^1 u\,\mathrm{d}u$ ».`,
    r`**Étape 1 — Poser $u=x^2+1$.** 
Alors $\mathrm{d}u=2x\,\mathrm{d}x$, donc $8x\,\mathrm{d}x=4\,\mathrm{d}u$.

**Étape 2 — Changer les bornes.** 
Pour $x=0$, $u=1$ ; pour $x=1$, $u=2$. Donc :
$$\int_0^1 8x(x^2+1)^3\,\mathrm{d}x=4\int_1^2 u^3\,\mathrm{d}u.$$

**Étape 3 — Calculer.** 
$$4\int_1^2 u^3\,\mathrm{d}u=4\left[\frac{u^4}{4}\right]_1^2=4\times\frac{16-1}{4}=15.$$

> **Conclusion.** L'intégrale vaut $\boxed{15}$.`,
    r`**Étape 1 — Rappeler la formule.** 
Si $u$ est dérivable à dérivée continue et $f$ continue, alors :
$$\int_a^b f(u(t))u'(t)\,\mathrm{d}t=\int_{u(a)}^{u(b)}f(x)\,\mathrm{d}x.$$
Les bornes $a$ et $b$ deviennent donc $u(a)$ et $u(b)$.

**Étape 2 — Justifier.** 
En effet, si $F$ est une primitive de $f$, alors $(F\circ u)'=f(u)u'$ et le théorème fondamental donne le résultat.

**Étape 3 — Conclure.** 
Il faut bien transformer les bornes en même temps que la variable et la différentielle. L'affirmation est vraie.

> **Conclusion.** La réponse est « vrai ».`,
    r`**Étape 1 — Poser $u=\ln x$.** 
On a $\mathrm{d}u=\frac{\mathrm{d}x}{x}$. Les bornes deviennent $u(1)=0$ et $u(\mathrm{e})=1$.

**Étape 2 — Intégrer.** 
$$\int_1^{\mathrm{e}}\frac{\ln x}{x}\,\mathrm{d}x=\int_0^1 u\,\mathrm{d}u=\left[\frac{u^2}{2}\right]_0^1=\frac12.$$

**Étape 3 — Interpréter.** 
La valeur exacte est $\frac12$, soit $0{,}5$. On peut aussi écrire $\frac{(\ln x)^2}{2}$ comme primitive de $\frac{\ln x}{x}$.

> **Conclusion.** L'intégrale vaut $\boxed{0.5}$.`,
    r`**Étape 1 — Reconnaître une dérivée.** 
On a $\sin x\cos x=\frac12\sin(2x)$, ou plus simplement $\sin x\cos x$ est de la forme $u'u$ avec $u=\sin x$.

**Étape 2 — Intégrer.** 
$$\int_0^{\pi/2}\sin x\cos x\,\mathrm{d}x=\left[\frac{\sin^2 x}{2}\right]_0^{\pi/2}=\frac{1^2-0^2}{2}=\frac12.$$

**Étape 3 — Vérifier.** 
Avec $u=\sin x$, $\mathrm{d}u=\cos x\,\mathrm{d}x$, les bornes vont de $0$ à $1$ et l'intégrale devient $\int_0^1 u\,\mathrm{d}u=\frac12$. La proposition B est correcte.

> **Conclusion.** La bonne réponse est la proposition B : « $\dfrac12$ ».`,
    r`**Étape 1 — Poser $u=x^2+1$.** 
On a $\mathrm{d}u=2x\,\mathrm{d}x$, donc $4x\,\mathrm{d}x=2\,\mathrm{d}u$.

**Étape 2 — Changer les bornes.** 
Pour $x=0$, $u=1$ ; pour $x=1$, $u=2$. Ainsi :
$$\int_0^1 4x(x^2+1)^3\,\mathrm{d}x=2\int_1^2 u^3\,\mathrm{d}u.$$

**Étape 3 — Calculer.** 
$$2\left[\frac{u^4}{4}\right]_1^2=\frac{16-1}{2}=\frac{15}{2}=7{,}5.$$
On peut contrôler en développant : $(x^2+1)^3=x^6+3x^4+3x^2+1$, donc l'intégrande vaut $4x^7+12x^5+12x^3+4x$. Son intégrale sur $[0\,;\,1]$ est :
$$4\left(\frac18+\frac36+\frac34+\frac12\right)=4\left(\frac18+\frac12+\frac34+\frac12\right)=4\times\frac{15}{8}=\frac{15}{2}.$$
Le calcul par changement de variable est confirmé.

> **Conclusion.** L'intégrale vaut $\boxed{7.5}$.`,
    r`**Étape 1 — Vérifier A.** 
C'est la formule de changement de variable :
$$\int_a^b f(u(t))u'(t)\,\mathrm{d}t=\int_{u(a)}^{u(b)}f(x)\,\mathrm{d}x,$$
valable lorsque $u$ est dérivable à dérivée continue et $f$ continue sur un intervalle contenant $u([a\,;\,b])$. A est vraie.

**Étape 2 — Vérifier B.** 
Avec $u(t)=t^2$, on a $u'(t)=2t$, $u(-1)=1$ et $u(1)=1$. La formule donne :
$$\int_{-1}^1 f(t^2)2t\,\mathrm{d}t=\int_1^1 f(x)\,\mathrm{d}x=0.$$
C'est cohérent avec la parité de $t\mapsto f(t^2)2t$, qui est impaire sur $[-1\,;\,1]$. B est vraie.

**Étape 3 — Éliminer C et vérifier D.** 
- C est fausse : les bornes doivent être remplacées par $u(a)$ et $u(b)$.
- D : $(F\circ u)'=F'(u)u'=f(u)u'$, donc $F\circ u$ est une primitive de $f(u)u'$. D est vraie.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Si $u$ est dérivable à dérivée continue sur $[a\,;\,b]$ et $f$ continue, alors $\displaystyle\int_a^b f(u(t))u'(t)\,\mathrm{d}t=\int_{u(a)}^{u(b)}f(x)\,\mathrm{d}x$. », la proposition B : « Avec $u(t)=t^2$ sur $[-1\,;\,1]$ et $f$ continue, on peut écrire $\displaystyle\int_{-1}^1 f(t^2)2t\,\mathrm{d}t=\int_1^1 f(x)\,\mathrm{d}x=0$. » et la proposition D : « Si $F$ est une primitive de $f$, alors $F\circ u$ est une primitive de $t\mapsto f(u(t))u'(t)$. ».`,
    r`**Étape 1 — Poser $u=x^2$.** 
On a $\mathrm{d}u=2x\,\mathrm{d}x$, donc $x\mathrm{e}^{x^2}\,\mathrm{d}x=\frac12\mathrm{e}^u\,\mathrm{d}u$.

**Étape 2 — Chercher une primitive.** 
Une primitive de $\frac12\mathrm{e}^u$ est $\frac12\mathrm{e}^u$. En revenant à $x$ :
$$F(x)=\frac12\mathrm{e}^{x^2}.$$

**Étape 3 — Vérifier.** 
$F'(x)=\frac12\times2x\,\mathrm{e}^{x^2}=x\mathrm{e}^{x^2}$. La fonction convient sur $\mathbb{R}$.

> **Conclusion.** Une primitive est $\boxed{\frac{\mathrm{e}^{x^2}}{2}}$, soit $exp(x^2)/2$.`,
    r`**Étape 1 — Poser $u=1-x^2$.** 
On a $\mathrm{d}u=-2x\,\mathrm{d}x$, donc $x\,\mathrm{d}x=-\frac12\,\mathrm{d}u$. De plus $x^2=1-u$.

**Étape 2 — Exprimer l'intégrande.** 
$$x^3\sqrt{1-x^2}\,\mathrm{d}x=x^2\sqrt{1-x^2}\,x\,\mathrm{d}x=(1-u)\sqrt u\left(-\frac12\,\mathrm{d}u\right).$$
Les bornes : $x=0$ donne $u=1$, $x=1$ donne $u=0$. Donc :
$$I=\frac12\int_0^1(1-u)u^{1/2}\,\mathrm{d}u.$$

**Étape 3 — Calculer.** 
$$I=\frac12\left(\int_0^1 u^{1/2}\,\mathrm{d}u-\int_0^1 u^{3/2}\,\mathrm{d}u\right)=\frac12\left(\frac23-\frac25\right)=\frac12\times\frac{4}{15}=\frac{2}{15}.$$
La proposition D est correcte.

> **Conclusion.** La bonne réponse est la proposition D : « $\dfrac{2}{15}$ ».`,
    r`**Étape 1 — Poser $u=1+x$.** 
On a $\mathrm{d}u=\mathrm{d}x$ et $x=u-1$. Pour $x=0$, $u=1$ ; pour $x=1$, $u=2$.

**Étape 2 — Transformer l'intégrale.** 
$$\int_0^1\frac{x}{(1+x)^3}\,\mathrm{d}x=\int_1^2\frac{u-1}{u^3}\,\mathrm{d}u=\int_1^2\left(u^{-2}-u^{-3}\right)\mathrm{d}u.$$

**Étape 3 — Calculer.** 
Une primitive est $-u^{-1}+\frac12u^{-2}$. Donc :
$$\left[-\frac1u+\frac1{2u^2}\right]_1^2=\left(-\frac12+\frac18\right)-\left(-1+\frac12\right)=-\frac38+\frac12=\frac18=0{,}125.$$

> **Conclusion.** L'intégrale vaut $\boxed{0.125}$.`,
    r`**Étape 1 — Poser $u=\ln x$.** 
On a $\mathrm{d}u=\frac{\mathrm{d}x}{x}$ et $(\ln x)^2=u^2$. Les bornes deviennent $u(1)=0$ et $u(\mathrm{e})=1$.

**Étape 2 — Intégrer.** 
$$\int_1^{\mathrm{e}}\frac{(\ln x)^2}{x}\,\mathrm{d}x=\int_0^1 u^2\,\mathrm{d}u=\left[\frac{u^3}{3}\right]_0^1=\frac13.$$

**Étape 3 — Conclure.** 
On peut aussi vérifier que la dérivée de $\frac{(\ln x)^3}{3}$ est $\frac{(\ln x)^2}{x}$. La proposition A est correcte.

> **Conclusion.** La bonne réponse est la proposition A : « $\dfrac13$ ».`,
    r`**Étape 1 — Calculer l'intégrale sans changement de variable.** 
Développons :
$$24x^3(1-x^2)^2=24x^3(1-2x^2+x^4)=24(x^3-2x^5+x^7).$$

**Étape 2 — Intégrer terme à terme.** 
$$\int_0^1 24x^3(1-x^2)^2\,\mathrm{d}x=24\left(\frac14-\frac{2}{6}+\frac18\right)=24\left(\frac14-\frac13+\frac18\right).$$

**Étape 3 — Calculer.** 
$$\frac14-\frac13+\frac18=\frac{6-8+3}{24}=\frac1{24},$$
donc l'intégrale vaut $24\times\frac1{24}=1$. On peut aussi poser $u=1-x^2$, qui donne $3\int_0^1 u^2\,\mathrm{d}u=3\times\frac13$ ; attention au facteur exact : $24x^3\,\mathrm{d}x=12x^2\,\mathrm{d}u$ et $x^2=1-u$, on retrouve $12\int_0^1(1-u)u^2\,\mathrm{d}u=12(\frac13-\frac14)=1$.

> **Conclusion.** L'intégrale vaut $\boxed{1}$.`,
    r`**Étape 1 — Vérifier A.** 
Avec $u=\ln t$, $\mathrm{d}u=\frac{\mathrm{d}t}{t}$, les bornes deviennent $0$ et $1$ :
$$\int_1^{\mathrm{e}}\frac{\ln t}{t}\,\mathrm{d}t=\int_0^1 u\,\mathrm{d}u=\frac12.$$
A est vraie.

**Étape 2 — Vérifier B et C.** 
- B : en posant $u=\sin t$, $\mathrm{d}u=\cos t\,\mathrm{d}t$, les bornes deviennent $0$ et $1$ :
$$\int_0^{\pi/2}\sin t\cos t\,\mathrm{d}t=\int_0^1 u\,\mathrm{d}u=\frac12.$$
B est vraie.
- C : en posant $u=t^2$, $t\,\mathrm{d}t=\frac12\,\mathrm{d}u$, les bornes deviennent $0$ et $1$ :
$$\int_0^1 t\mathrm{e}^{t^2}\,\mathrm{d}t=\frac12\int_0^1\mathrm{e}^u\,\mathrm{d}u=\frac{\mathrm{e}-1}{2}.$$
C est vraie.

**Étape 3 — Éliminer D.** 
La fonction $t\mapsto t^3\mathrm{e}^{t^2}$ est impaire et l'intervalle $[-1\,;\,1]$ est symétrique, donc :
$$\int_{-1}^1 t^3\mathrm{e}^{t^2}\,\mathrm{d}t=0\neq1.$$
D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $\displaystyle\int_1^{\mathrm{e}}\frac{\ln t}{t}\,\mathrm{d}t=\dfrac12$. », la proposition B : « $\displaystyle\int_0^{\pi/2}\sin t\cos t\,\mathrm{d}t=\dfrac12$. » et la proposition C : « $\displaystyle\int_0^1 x\mathrm{e}^{x^2}\,\mathrm{d}x=\dfrac{\mathrm{e}-1}{2}$. ».`,
    r`**Étape 1 — Reconnaître la dérivée de $\arctan$.** 
La fonction $x\mapsto\arctan x$ a pour dérivée $\frac1{1+x^2}$ sur $\mathbb{R}$.

**Étape 2 — Intégrer.** 
$$\int_0^1\frac{\mathrm{d}x}{1+x^2}=\bigl[\arctan x\bigr]_0^1=\arctan1-\arctan0=\frac{\pi}{4}-0.$$

**Étape 3 — Conclure.** 
Le changement de variable $x=\tan t$ sur $[0\,;\,\frac{\pi}{4}]$ redonne le même résultat. La proposition A est correcte.

> **Conclusion.** La bonne réponse est la proposition A : « $\dfrac{\pi}{4}$ ».`,
    r`**Étape 1 — Écrire $\cos^3 x=\cos x(1-\sin^2 x)$.** 
On a :
$$3\cos^3 x=3\cos x(1-\sin^2 x).$$

**Étape 2 — Poser $u=\sin x$.** 
Alors $\mathrm{d}u=\cos x\,\mathrm{d}x$ ; pour $x=0$, $u=0$, et pour $x=\frac{\pi}{2}$, $u=1$. Donc :
$$\int_0^{\pi/2}3\cos^3 x\,\mathrm{d}x=3\int_0^1(1-u^2)\,\mathrm{d}u.$$

**Étape 3 — Calculer.** 
$$3\left[u-\frac{u^3}{3}\right]_0^1=3\left(1-\frac13\right)=3\times\frac23=2.$$

> **Conclusion.** L'intégrale vaut $\boxed{2}$.`,
    r`**Étape 1 — Vérifier A.** 
Pour $f$ paire et continue sur $[-a\,;\,a]$, $f$ est symétrique par rapport à l'axe des ordonnées. Le changement de variable $t=-x$ sur $[-a\,;\,0]$ montre que les deux aires sont égales :
$$\int_{-a}^a f(x)\,\mathrm{d}x=2\int_0^a f(x)\,\mathrm{d}x.$$
A est vraie.

**Étape 2 — Vérifier B et D.** 
- B : si $f$ est impaire, le changement de variable $t=-x$ donne $\int_{-a}^0 f=-\int_0^a f$, donc l'intégrale totale est nulle. B est vraie.
- D : la fonction $x\mapsto x\mathrm{e}^{x^2}$ est impaire (produit de $x$ par une fonction paire). Son intégrale sur $[-1\,;\,1]$ est donc nulle. D est vraie.

**Étape 3 — Éliminer C.** 
La fonction $x\mapsto x^2\mathrm{e}^{x^2}$ est paire et strictement positive sauf en $0$. Son intégrale sur $[-1\,;\,1]$ est donc strictement positive, en particulier non nulle. C est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Si $f$ est continue et paire sur $[-a\,;\,a]$, alors $\displaystyle\int_{-a}^a f(x)\,\mathrm{d}x=2\int_0^a f(x)\,\mathrm{d}x$. », la proposition B : « Si $f$ est continue et impaire sur $[-a\,;\,a]$, alors $\displaystyle\int_{-a}^a f(x)\,\mathrm{d}x=0$. » et la proposition D : « $\displaystyle\int_{-1}^1 x\mathrm{e}^{x^2}\,\mathrm{d}x=0$. ».`,
    r`**Étape 1 — Poser $u=\ln x$.** 
On a $\mathrm{d}u=\frac{\mathrm{d}x}{x}$, donc $\frac{\ln x}{x}\,\mathrm{d}x=u\,\mathrm{d}u$.

**Étape 2 — Chercher une primitive.** 
Une primitive de $u$ est $\frac{u^2}{2}$. En revenant à $x$ :
$$F(x)=\frac{(\ln x)^2}{2}.$$

**Étape 3 — Vérifier.** 
$$F'(x)=\frac12\times2\ln x\times\frac1x=\frac{\ln x}{x}.$$
La fonction convient sur $]0\,;\,+\infty[$.

> **Conclusion.** Une primitive est $\boxed{\frac{(\ln x)^2}{2}}$, soit $(ln(x))^2/2$.`,
    r`**Étape 1 — Écrire $\cos^5 x$ avec $u=\sin x$.** 
On a $\cos^5 x=\cos x(1-\sin^2 x)^2$ et $\mathrm{d}u=\cos x\,\mathrm{d}x$. Les bornes $x=0$ et $x=\frac{\pi}{2}$ donnent $u=0$ et $u=1$.

**Étape 2 — Calculer l'intégrale exacte.** 
$$I=\int_0^1(1-u^2)^2\,\mathrm{d}u=\int_0^1(1-2u^2+u^4)\,\mathrm{d}u=\left[u-\frac{2u^3}{3}+\frac{u^5}{5}\right]_0^1.$$
Donc :
$$I=1-\frac23+\frac15=\frac{15-10+3}{15}=\frac{8}{15}.$$

**Étape 3 — Donner l'arrondi.** 
Or $\frac{8}{15}\approx0{,}5333$. À $10^{-3}$ près, l'intégrale vaut $0{,}533$.

> **Conclusion.** La valeur approchée demandée est $\boxed{0.533}$.`,
  ],
  "tle-integration-p10-s1": [
    r`**Étape 1 — Choisir $u$ et $v'$.** 
On pose $u(x)=x$ et $v'(x)=\mathrm{e}^x$, d'où $u'(x)=1$ et $v(x)=\mathrm{e}^x$.

**Étape 2 — Appliquer la formule.** 
$$\int_0^1 x\mathrm{e}^x\,\mathrm{d}x=\bigl[x\mathrm{e}^x\bigr]_0^1-\int_0^1 \mathrm{e}^x\,\mathrm{d}x.$$
Or $\bigl[x\mathrm{e}^x\bigr]_0^1=\mathrm{e}$ et $\int_0^1\mathrm{e}^x\,\mathrm{d}x=\mathrm{e}-1$.

**Étape 3 — Calculer.** 
$$\int_0^1 x\mathrm{e}^x\,\mathrm{d}x=\mathrm{e}-(\mathrm{e}-1)=1.$$
La proposition B est correcte.

> **Conclusion.** La bonne réponse est la proposition B : « $1$ ».`,
    r`**Étape 1 — Intégrer par parties.** 
Posons $u(x)=\ln x$ et $v'(x)=1$. Alors $u'(x)=\frac1x$ et $v(x)=x$.

**Étape 2 — Appliquer la formule.** 
$$\int_1^{\mathrm{e}}\ln x\,\mathrm{d}x=\bigl[x\ln x\bigr]_1^{\mathrm{e}}-\int_1^{\mathrm{e}}x\times\frac1x\,\mathrm{d}x.$$
Or $\bigl[x\ln x\bigr]_1^{\mathrm{e}}=\mathrm{e}\ln\mathrm{e}-1\ln1=\mathrm{e}$ et $\int_1^{\mathrm{e}}1\,\mathrm{d}x=\mathrm{e}-1$.

**Étape 3 — Calculer.** 
$$\int_1^{\mathrm{e}}\ln x\,\mathrm{d}x=\mathrm{e}-(\mathrm{e}-1)=1.$$

> **Conclusion.** L'intégrale vaut $\boxed{1}$.`,
    r`**Étape 1 — Différentier le produit $uv$.** 
Si $u$ et $v$ sont de classe $C^1$ sur $[a\,;\,b]$, alors :
$$(uv)'=u'v+uv'.$$

**Étape 2 — Intégrer sur $[a\,;\,b]$.** 
Par linéarité de l'intégrale :
$$\bigl[u(x)v(x)\bigr]_a^b=\int_a^b u'(x)v(x)\,\mathrm{d}x+\int_a^b u(x)v'(x)\,\mathrm{d}x.$$

**Étape 3 — Isoler le premier terme.** 
On obtient la formule d'intégration par parties :
$$\int_a^b u'(x)v(x)\,\mathrm{d}x=\bigl[u(x)v(x)\bigr]_a^b-\int_a^b u(x)v'(x)\,\mathrm{d}x.$$
L'affirmation est donc vraie.

> **Conclusion.** La réponse est « vrai ».`,
    r`**Étape 1 — Utiliser la linéarité.** 
La constante $4$ se factorise :
$$\int_0^1 4x\mathrm{e}^x\,\mathrm{d}x=4\int_0^1 x\mathrm{e}^x\,\mathrm{d}x.$$

**Étape 2 — Calculer l'intégrale de base.** 
Une intégration par parties avec $u=x$ et $v'=\mathrm{e}^x$ donne :
$$\int_0^1 x\mathrm{e}^x\,\mathrm{d}x=\bigl[x\mathrm{e}^x\bigr]_0^1-\int_0^1\mathrm{e}^x\,\mathrm{d}x=\mathrm{e}-(\mathrm{e}-1)=1.$$

**Étape 3 — Multiplier.** 
On obtient $4\times1=4$.

> **Conclusion.** L'intégrale vaut $\boxed{4}$.`,
    r`**Étape 1 — Première intégration par parties.** 
Posons $u(x)=x^2$ et $v'(x)=\mathrm{e}^x$. Alors $u'(x)=2x$ et $v(x)=\mathrm{e}^x$ :
$$\int_0^1 x^2\mathrm{e}^x\,\mathrm{d}x=\bigl[x^2\mathrm{e}^x\bigr]_0^1-2\int_0^1 x\mathrm{e}^x\,\mathrm{d}x=\mathrm{e}-2\int_0^1 x\mathrm{e}^x\,\mathrm{d}x.$$

**Étape 2 — Seconde intégration par parties.** 
On sait que $\int_0^1 x\mathrm{e}^x\,\mathrm{d}x=1$ (obtenu par IPP).

**Étape 3 — Conclure.** 
$$\int_0^1 x^2\mathrm{e}^x\,\mathrm{d}x=\mathrm{e}-2\times1=\mathrm{e}-2.$$
La proposition A est correcte.

> **Conclusion.** La bonne réponse est la proposition A : « $\mathrm{e}-2$ ».`,
    r`**Étape 1 — Intégrer par parties.** 
Posons $u(x)=x$ et $v'(x)=\mathrm{e}^{-x}$, d'où $u'(x)=1$ et $v(x)=-\mathrm{e}^{-x}$.

**Étape 2 — Appliquer la formule.** 
$$\int_0^1 x\mathrm{e}^{-x}\,\mathrm{d}x=\bigl[-x\mathrm{e}^{-x}\bigr]_0^1+\int_0^1\mathrm{e}^{-x}\,\mathrm{d}x.$$
Or $\bigl[-x\mathrm{e}^{-x}\bigr]_0^1=-\mathrm{e}^{-1}$ et $\int_0^1\mathrm{e}^{-x}\,\mathrm{d}x=\bigl[-\mathrm{e}^{-x}\bigr]_0^1=1-\mathrm{e}^{-1}$.

**Étape 3 — Calculer et arrondir.** 
$$\int_0^1 x\mathrm{e}^{-x}\,\mathrm{d}x=1-\frac2{\mathrm{e}}\approx0{,}26424.$$
À $10^{-3}$ près, on obtient $0{,}264$.

> **Conclusion.** La valeur approchée demandée est $\boxed{0.264}$.`,
    r`**Étape 1 — Intégrer par parties.** 
Posons $u(x)=x$ et $v'(x)=\cos x$, d'où $u'(x)=1$ et $v(x)=\sin x$.

**Étape 2 — Appliquer la formule.** 
$$\int_0^{\pi/2}x\cos x\,\mathrm{d}x=\bigl[x\sin x\bigr]_0^{\pi/2}-\int_0^{\pi/2}\sin x\,\mathrm{d}x.$$
Or $\bigl[x\sin x\bigr]_0^{\pi/2}=\frac{\pi}{2}$ et $\int_0^{\pi/2}\sin x\,\mathrm{d}x=\bigl[-\cos x\bigr]_0^{\pi/2}=1$.

**Étape 3 — Conclure.** 
$$\int_0^{\pi/2}x\cos x\,\mathrm{d}x=\frac{\pi}{2}-1.$$
La proposition B est correcte.

> **Conclusion.** La bonne réponse est la proposition B : « $\dfrac{\pi}{2}-1$ ».`,
    r`**Étape 1 — Factoriser par $6$.** 
$$\int_1^{\mathrm{e}}6\ln x\,\mathrm{d}x=6\int_1^{\mathrm{e}}\ln x\,\mathrm{d}x.$$

**Étape 2 — Calculer l'intégrale de base.** 
Avec $u=\ln x$ et $v'=1$ :
$$\int_1^{\mathrm{e}}\ln x\,\mathrm{d}x=\bigl[x\ln x\bigr]_1^{\mathrm{e}}-\int_1^{\mathrm{e}}1\,\mathrm{d}x=\mathrm{e}-(\mathrm{e}-1)=1.$$

**Étape 3 — Multiplier.** 
On obtient $6\times1=6$.

> **Conclusion.** L'intégrale vaut $\boxed{6}$.`,
    r`**Étape 1 — Vérifier A et B.** 
- A : par IPP avec $u=x$ et $v'=\mathrm{e}^x$, on obtient $\int_0^1 x\mathrm{e}^x=\mathrm{e}-(\mathrm{e}-1)=1$. A est vraie.
- B : par IPP avec $u=\ln x$ et $v'=1$, on obtient $\int_1^{\mathrm{e}}\ln x=\mathrm{e}-(\mathrm{e}-1)=1$. B est vraie.

**Étape 2 — Vérifier C.** 
Deux IPP successives donnent :
$$\int_0^1 x^2\mathrm{e}^x\,\mathrm{d}x=\mathrm{e}-2\int_0^1 x\mathrm{e}^x\,\mathrm{d}x=\mathrm{e}-2.$$
C est vraie.

**Étape 3 — Éliminer D.** 
On vient de voir que $\int_0^1 x\mathrm{e}^x\,\mathrm{d}x=1$, et non $\mathrm{e}-1$. D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $\displaystyle\int_0^1 x\mathrm{e}^x\,\mathrm{d}x=1$. », la proposition B : « $\displaystyle\int_1^{\mathrm{e}}\ln x\,\mathrm{d}x=1$. » et la proposition C : « $\displaystyle\int_0^1 x^2\mathrm{e}^x\,\mathrm{d}x=\mathrm{e}-2$. ».`,
    r`**Étape 1 — Intégrer par parties.** 
Posons $u(x)=x$ et $v'(x)=\mathrm{e}^x$, d'où $u'(x)=1$ et $v(x)=\mathrm{e}^x$.

**Étape 2 — Calculer une primitive.** 
$$\int x\mathrm{e}^x\,\mathrm{d}x=x\mathrm{e}^x-\int\mathrm{e}^x\,\mathrm{d}x=x\mathrm{e}^x-\mathrm{e}^x=(x-1)\mathrm{e}^x.$$

**Étape 3 — Vérifier.** 
La dérivée de $(x-1)\mathrm{e}^x$ est $\mathrm{e}^x+(x-1)\mathrm{e}^x=x\mathrm{e}^x$. La primitive proposée convient sur $\mathbb{R}$.

> **Conclusion.** Une primitive est $\boxed{(x-1)\mathrm{e}^x}$, soit $(x-1)*exp(x)$.`,
    r`**Étape 1 — Première intégration par parties.** 
Posons $u(x)=x^3$ et $v'(x)=\mathrm{e}^x$, d'où $u'(x)=3x^2$ et $v(x)=\mathrm{e}^x$ :
$$\int_0^1 x^3\mathrm{e}^x\,\mathrm{d}x=\bigl[x^3\mathrm{e}^x\bigr]_0^1-3\int_0^1 x^2\mathrm{e}^x\,\mathrm{d}x=\mathrm{e}-3\int_0^1 x^2\mathrm{e}^x\,\mathrm{d}x.$$

**Étape 2 — Utiliser l'intégrale connue.** 
Deux IPP donnent $\int_0^1 x^2\mathrm{e}^x\,\mathrm{d}x=\mathrm{e}-2$.

**Étape 3 — Conclure.** 
$$I=\mathrm{e}-3(\mathrm{e}-2)=\mathrm{e}-3\mathrm{e}+6=6-2\mathrm{e}.$$
La proposition B est correcte.

> **Conclusion.** La bonne réponse est la proposition B : « $6-2\mathrm{e}$ ».`,
    r`**Étape 1 — Intégrer par parties.** 
Posons $u(x)=x^2$ et $v'(x)=\mathrm{e}^{-x}$, d'où $u'(x)=2x$ et $v(x)=-\mathrm{e}^{-x}$.

**Étape 2 — Faire apparaître une intégrale connue.** 
$$\int_0^1 x^2\mathrm{e}^{-x}\,\mathrm{d}x=\bigl[-x^2\mathrm{e}^{-x}\bigr]_0^1+2\int_0^1 x\mathrm{e}^{-x}\,\mathrm{d}x=-\mathrm{e}^{-1}+2\left(1-\frac2{\mathrm{e}}\right).$$
En effet, une seconde IPP donne $\int_0^1 x\mathrm{e}^{-x}\,\mathrm{d}x=1-\frac2{\mathrm{e}}$.

**Étape 3 — Calculer et arrondir.** 
$$I=2-\frac5{\mathrm{e}}\approx2-1{,}8394=0{,}1606.$$
À $10^{-3}$ près, l'intégrale vaut $0{,}161$.

> **Conclusion.** La valeur approchée demandée est $\boxed{0.161}$.`,
    r`**Étape 1 — Intégrer par parties.** 
Posons $u(x)=x$ et $v'(x)=\sin x$, d'où $u'(x)=1$ et $v(x)=-\cos x$.

**Étape 2 — Appliquer la formule.** 
$$\int_0^\pi x\sin x\,\mathrm{d}x=\bigl[-x\cos x\bigr]_0^\pi+\int_0^\pi\cos x\,\mathrm{d}x.$$
Or $\bigl[-x\cos x\bigr]_0^\pi=-\pi\cos\pi+0=-\pi\times(-1)=\pi$, et $\int_0^\pi\cos x\,\mathrm{d}x=\bigl[\sin x\bigr]_0^\pi=0$.

**Étape 3 — Conclure.** 
L'intégrale vaut donc $\pi+0=\pi$. La proposition C est correcte.

> **Conclusion.** La bonne réponse est la proposition C : « $\pi$ ».`,
    r`**Étape 1 — Intégrer par parties.** 
Posons $u(x)=(\ln x)^2$ et $v'(x)=1$, d'où $u'(x)=\frac{2\ln x}{x}$ et $v(x)=x$.

**Étape 2 — Appliquer la formule.** 
$$\int_1^{\mathrm{e}}(\ln x)^2\,\mathrm{d}x=\bigl[x(\ln x)^2\bigr]_1^{\mathrm{e}}-2\int_1^{\mathrm{e}}\ln x\,\mathrm{d}x.$$
Or $\bigl[x(\ln x)^2\bigr]_1^{\mathrm{e}}=\mathrm{e}\times1^2-1\times0=\mathrm{e}$ et $\int_1^{\mathrm{e}}\ln x\,\mathrm{d}x=1$.

**Étape 3 — Calculer et arrondir.** 
$$I=\mathrm{e}-2\approx0{,}71828.$$
À $10^{-3}$ près, l'intégrale vaut $0{,}718$.

> **Conclusion.** La valeur approchée demandée est $\boxed{0.718}$.`,
    r`**Étape 1 — Vérifier A.** 
Une IPP avec $u=x$ et $v'=\cos x$ donne :
$$\int_0^{\pi/2}x\cos x\,\mathrm{d}x=\bigl[x\sin x\bigr]_0^{\pi/2}-\int_0^{\pi/2}\sin x\,\mathrm{d}x=\frac{\pi}{2}-1.$$
A est vraie.

**Étape 2 — Vérifier B et C.** 
- B : trois IPP successives donnent $\int_0^1 x^3\mathrm{e}^x\,\mathrm{d}x=\mathrm{e}-3(\mathrm{e}-2)=6-2\mathrm{e}$. B est vraie.
- C : avec $u=(\ln x)^2$ et $v'=1$, on obtient $\int_1^{\mathrm{e}}(\ln x)^2\,\mathrm{d}x=\mathrm{e}-2\int_1^{\mathrm{e}}\ln x\,\mathrm{d}x=\mathrm{e}-2$. C est vraie.

**Étape 3 — Éliminer D.** 
Une IPP avec $u=x$ et $v'=\sin x$ donne $\int_0^\pi x\sin x\,\mathrm{d}x=\bigl[-x\cos x\bigr]_0^\pi+\int_0^\pi\cos x\,\mathrm{d}x=\pi$, et non $2$. D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $\displaystyle\int_0^{\pi/2}x\cos x\,\mathrm{d}x=\dfrac{\pi}{2}-1$. », la proposition B : « $\displaystyle\int_0^1 x^3\mathrm{e}^x\,\mathrm{d}x=6-2\mathrm{e}$. » et la proposition C : « $\displaystyle\int_1^{\mathrm{e}}(\ln x)^2\,\mathrm{d}x=\mathrm{e}-2$. ».`,
    r`**Étape 1 — Établir la récurrence.** 
Pour $n\ge1$, une IPP avec $u=x^n$ et $v'=\mathrm{e}^x$ donne :
$$I_n=\bigl[x^n\mathrm{e}^x\bigr]_0^1-n\int_0^1x^{n-1}\mathrm{e}^x\,\mathrm{d}x=\mathrm{e}-nI_{n-1}.$$

**Étape 2 — Calculer successivement.** 
On part de $I_0=\mathrm{e}-1$. Alors :
$$I_1=\mathrm{e}-(\mathrm{e}-1)=1,\quad I_2=\mathrm{e}-2,\quad I_3=\mathrm{e}-3(\mathrm{e}-2)=6-2\mathrm{e}.$$

**Étape 3 — Calculer $I_4$.** 
$$I_4=\mathrm{e}-4I_3=\mathrm{e}-4(6-2\mathrm{e})=\mathrm{e}-24+8\mathrm{e}=9\mathrm{e}-24.$$
La proposition B est correcte.

> **Conclusion.** La bonne réponse est la proposition B : « $9\mathrm{e}-24$ ».`,
    r`**Étape 1 — Intégrer par parties.** 
Posons $u(x)=x$ et $v'(x)=\cos x$, d'où $u'(x)=1$ et $v(x)=\sin x$.

**Étape 2 — Appliquer la formule.** 
$$\int_0^\pi x\cos x\,\mathrm{d}x=\bigl[x\sin x\bigr]_0^\pi-\int_0^\pi\sin x\,\mathrm{d}x.$$
Or $\bigl[x\sin x\bigr]_0^\pi=0$ et $\int_0^\pi\sin x\,\mathrm{d}x=\bigl[-\cos x\bigr]_0^\pi=2$.

**Étape 3 — Conclure.** 
$$I=0-2=-2.$$
Le signe négatif est cohérent : sur $]0\,;\,\pi/2[$ l'intégrande est positif, sur $]\pi/2\,;\,\pi[$ il est négatif et l'emporte.

> **Conclusion.** L'intégrale vaut $\boxed{-2}$.`,
    r`**Étape 1 — Vérifier A.** 
Pour $n\ge1$, l'IPP avec $u=x^n$ et $v'=\mathrm{e}^x$ donne :
$$I_n=\bigl[x^n\mathrm{e}^x\bigr]_0^1-n\int_0^1x^{n-1}\mathrm{e}^x\,\mathrm{d}x=\mathrm{e}-nI_{n-1}.$$
A est vraie.

**Étape 2 — Vérifier B et C.** 
- B : $I_1=1$, $I_2=\mathrm{e}-2$, puis $I_3=\mathrm{e}-3(\mathrm{e}-2)=6-2\mathrm{e}$. B est vraie.
- C : $I_4=\mathrm{e}-4(6-2\mathrm{e})=9\mathrm{e}-24$. C est vraie.

**Étape 3 — Éliminer D.** 
On a $I_2=\mathrm{e}-2I_1=\mathrm{e}-2$, et non $\mathrm{e}-1$. D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Pour tout $n\ge1$, $\displaystyle\int_0^1 x^n\mathrm{e}^x\,\mathrm{d}x=\mathrm{e}-n\int_0^1 x^{n-1}\mathrm{e}^x\,\mathrm{d}x$. », la proposition B : « $\displaystyle\int_0^1 x^3\mathrm{e}^x\,\mathrm{d}x=6-2\mathrm{e}$. » et la proposition C : « $\displaystyle\int_0^1 x^4\mathrm{e}^x\,\mathrm{d}x=9\mathrm{e}-24$. ».`,
    r`**Étape 1 — Utiliser la récurrence.** 
On a $I_n=\mathrm{e}-nI_{n-1}$ pour tout $n\ge1$, avec $I_0=\mathrm{e}-1$.

**Étape 2 — Calculer $I_5$.** 
Des calculs successifs donnent $I_1=1$, $I_2=\mathrm{e}-2$, $I_3=6-2\mathrm{e}$, $I_4=9\mathrm{e}-24$. Donc :
$$I_5=\mathrm{e}-5I_4=\mathrm{e}-5(9\mathrm{e}-24)=\mathrm{e}-45\mathrm{e}+120=120-44\mathrm{e}.$$

**Étape 3 — Arrondir.** 
Or $44\mathrm{e}\approx119{,}6044$, donc $I_5\approx0{,}3956$. À $10^{-3}$ près, on obtient $0{,}396$.

> **Conclusion.** La valeur approchée demandée est $\boxed{0.396}$.`,
    r`**Étape 1 — Intégrer par parties.** 
Posons $u(x)=x^2$ et $v'(x)=\mathrm{e}^x$, d'où $u'(x)=2x$ et $v(x)=\mathrm{e}^x$ :
$$\int x^2\mathrm{e}^x\,\mathrm{d}x=x^2\mathrm{e}^x-2\int x\mathrm{e}^x\,\mathrm{d}x.$$

**Étape 2 — Calculer $\int x\mathrm{e}^x\,\mathrm{d}x$.** 
Avec $u=x$ et $v'=\mathrm{e}^x$ :
$$\int x\mathrm{e}^x\,\mathrm{d}x=x\mathrm{e}^x-\int\mathrm{e}^x\,\mathrm{d}x=(x-1)\mathrm{e}^x.$$

**Étape 3 — Conclure et vérifier.** 
Donc :
$$\int x^2\mathrm{e}^x\,\mathrm{d}x=x^2\mathrm{e}^x-2(x-1)\mathrm{e}^x=(x^2-2x+2)\mathrm{e}^x.$$
En dérivant : $(2x-2+x^2-2x+2)\mathrm{e}^x=x^2\mathrm{e}^x$, ce qui confirme le résultat.

> **Conclusion.** Une primitive est $\boxed{(x^2-2x+2)\mathrm{e}^x}$, soit $(x^2-2*x+2)*exp(x)$.`,
  ],
  "tle-integration-p10-s2": [
    r`**Étape 1 — Première intégration par parties.** 
Posons $u(x)=\mathrm{e}^x$ et $v'(x)=\cos x$, d'où $u'(x)=\mathrm{e}^x$ et $v(x)=\sin x$. Alors :
$$I=\bigl[\mathrm{e}^x\sin x\bigr]_0^{\pi/2}-\int_0^{\pi/2}\mathrm{e}^x\sin x\,\mathrm{d}x=\mathrm{e}^{\pi/2}-\int_0^{\pi/2}\mathrm{e}^x\sin x\,\mathrm{d}x.$$

**Étape 2 — Seconde intégration par parties.** 
Posons $u(x)=\mathrm{e}^x$ et $v'(x)=\sin x$, d'où $v(x)=-\cos x$ :
$$\int_0^{\pi/2}\mathrm{e}^x\sin x\,\mathrm{d}x=\bigl[-\mathrm{e}^x\cos x\bigr]_0^{\pi/2}+\int_0^{\pi/2}\mathrm{e}^x\cos x\,\mathrm{d}x=1+I.$$

**Étape 3 — Rattraper l'intégrale.** 
En reportant : $I=\mathrm{e}^{\pi/2}-(1+I)$, donc $2I=\mathrm{e}^{\pi/2}-1$ et $I=\frac{\mathrm{e}^{\pi/2}-1}{2}$. La proposition A est correcte.

> **Conclusion.** La bonne réponse est la proposition A : « $\dfrac{\mathrm{e}^{\pi/2}-1}{2}$ ».`,
    r`**Étape 1 — Calculer l'intégrale exacte.** 
Deux IPP donnent $I=\frac{\mathrm{e}^{\pi/2}-1}{2}$ et $J=\mathrm{e}^{\pi/2}-I$. Donc :
$$J=\mathrm{e}^{\pi/2}-\frac{\mathrm{e}^{\pi/2}-1}{2}=\frac{\mathrm{e}^{\pi/2}+1}{2}.$$

**Étape 2 — Évaluer numériquement.** 
Or $\mathrm{e}^{\pi/2}\approx4{,}810477$, donc :
$$J\approx\frac{4{,}810477+1}{2}=2{,}905239.$$

**Étape 3 — Arrondir.** 
À $10^{-3}$ près, on obtient $2{,}905$. On peut vérifier par la primitive $\frac{\mathrm{e}^x(\sin x-\cos x)}{2}$ évaluée entre $0$ et $\frac{\pi}{2}$.

> **Conclusion.** La valeur approchée demandée est $\boxed{2.905}$.`,
    r`**Étape 1 — Première IPP.** 
Avec $u=\mathrm{e}^x$ et $v'=\cos x$ :
$$I=\bigl[\mathrm{e}^x\sin x\bigr]_0^{\pi/2}-\int_0^{\pi/2}\mathrm{e}^x\sin x\,\mathrm{d}x=\mathrm{e}^{\pi/2}-\int_0^{\pi/2}\mathrm{e}^x\sin x\,\mathrm{d}x.$$

**Étape 2 — Seconde IPP.** 
Avec $u=\mathrm{e}^x$ et $v'=\sin x$ :
$$\int_0^{\pi/2}\mathrm{e}^x\sin x\,\mathrm{d}x=\bigl[-\mathrm{e}^x\cos x\bigr]_0^{\pi/2}+I=1+I.$$

**Étape 3 — Conclure.** 
Ainsi $I=\mathrm{e}^{\pi/2}-1-I$. L'intégrale est dite « rattrapée » car elle réapparaît dans le second membre avec le signe opposé, ce qui permet de la calculer.

> **Conclusion.** La réponse est « vrai ».`,
    r`**Étape 1 — Reconnaître une dérivée.** 
La dérivée de $\mathrm{e}^x\cos x$ est :
$$(\mathrm{e}^x\cos x)'=\mathrm{e}^x\cos x-\mathrm{e}^x\sin x=\mathrm{e}^x(\cos x-\sin x).$$

**Étape 2 — Intégrer.** 
$$I=\bigl[\mathrm{e}^x\cos x\bigr]_0^{\pi/2}=\mathrm{e}^{\pi/2}\cos\frac{\pi}{2}-\mathrm{e}^0\cos0=0-1=-1.$$

**Étape 3 — Vérifier.** 
Sur $[0\,;\,\pi/2]$, $\cos x-\sin x$ change de signe en $\pi/4$, mais la primitive directe donne bien la valeur exacte $-1$, sans calcul supplémentaire.

> **Conclusion.** L'intégrale vaut $\boxed{-1}$.`,
    r`**Étape 1 — Dériver la fonction proposée en B.** 
Soit $F(x)=\mathrm{e}^x\sin x$. Alors :
$$F'(x)=\mathrm{e}^x\sin x+\mathrm{e}^x\cos x=\mathrm{e}^x(\sin x+\cos x).$$

**Étape 2 — Conclure pour B.** 
La fonction $\mathrm{e}^x\sin x$ est donc une primitive de $x\mapsto\mathrm{e}^x(\sin x+\cos x)$ sur $\mathbb{R}$.

**Étape 3 — Éliminer les autres.** 
En dérivant $\mathrm{e}^x\cos x$ on obtient $\mathrm{e}^x(\cos x-\sin x)$, et non la fonction voulue. Les propositions C et D ne donnent pas non plus l'intégrande. La proposition B est correcte.

> **Conclusion.** La bonne réponse est la proposition B : « $\mathrm{e}^x\sin x$ ».`,
    r`**Étape 1 — Intégrer par parties.** 
Posons $u(x)=\mathrm{e}^x$ et $v'(x)=\sin x$, d'où $v(x)=-\cos x$ :
$$\int_0^\pi\mathrm{e}^x\sin x\,\mathrm{d}x=\bigl[-\mathrm{e}^x\cos x\bigr]_0^\pi+\int_0^\pi\mathrm{e}^x\cos x\,\mathrm{d}x.$$
Or $\bigl[-\mathrm{e}^x\cos x\bigr]_0^\pi=\mathrm{e}^\pi+1$.

**Étape 2 — Rattraper.** 
Une seconde IPP donne $\int_0^\pi\mathrm{e}^x\cos x\,\mathrm{d}x=\bigl[\mathrm{e}^x\sin x\bigr]_0^\pi-\int_0^\pi\mathrm{e}^x\sin x\,\mathrm{d}x=-J$. Donc $J=\mathrm{e}^\pi+1-J$, d'où $J=\frac{\mathrm{e}^\pi+1}{2}$.

**Étape 3 — Arrondir.** 
Or $\mathrm{e}^\pi\approx23{,}140693$, donc $J\approx12{,}070346$, soit $12{,}070$ à $10^{-3}$ près.

> **Conclusion.** La valeur approchée demandée est $\boxed{12.07}$.`,
    r`**Étape 1 — Intégrer par parties.** 
Posons $u(x)=\mathrm{e}^x$ et $v'(x)=\sin x$, d'où $u'(x)=\mathrm{e}^x$ et $v(x)=-\cos x$ :
$$\int\mathrm{e}^x\sin x\,\mathrm{d}x=-\mathrm{e}^x\cos x+\int\mathrm{e}^x\cos x\,\mathrm{d}x.$$

**Étape 2 — Seconde IPP.** 
Avec $u=\mathrm{e}^x$ et $v'=\cos x$ :
$$\int\mathrm{e}^x\cos x\,\mathrm{d}x=\mathrm{e}^x\sin x-\int\mathrm{e}^x\sin x\,\mathrm{d}x.$$
En reportant, en notant $J=\int\mathrm{e}^x\sin x\,\mathrm{d}x$ : $J=-\mathrm{e}^x\cos x+\mathrm{e}^x\sin x-J$.

**Étape 3 — Conclure.** 
Donc $2J=\mathrm{e}^x(\sin x-\cos x)$ et une primitive est $\frac{\mathrm{e}^x(\sin x-\cos x)}{2}$. La proposition C est correcte.

> **Conclusion.** La bonne réponse est la proposition C : « $\dfrac{\mathrm{e}^x(\sin x-\cos x)}{2}$ ».`,
    r`**Étape 1 — Intégrer par parties.** 
Posons $u(x)=\mathrm{e}^{-x}$ et $v'(x)=\cos x$, d'où $u'(x)=-\mathrm{e}^{-x}$ et $v(x)=\sin x$ :
$$I=\bigl[\mathrm{e}^{-x}\sin x\bigr]_0^{\pi/2}+\int_0^{\pi/2}\mathrm{e}^{-x}\sin x\,\mathrm{d}x=\mathrm{e}^{-\pi/2}+\int_0^{\pi/2}\mathrm{e}^{-x}\sin x\,\mathrm{d}x.$$

**Étape 2 — Seconde IPP.** 
Avec $u=\mathrm{e}^{-x}$ et $v'=\sin x$, donc $v=-\cos x$ :
$$\int_0^{\pi/2}\mathrm{e}^{-x}\sin x\,\mathrm{d}x=\bigl[-\mathrm{e}^{-x}\cos x\bigr]_0^{\pi/2}-\int_0^{\pi/2}\mathrm{e}^{-x}\cos x\,\mathrm{d}x=1-I.$$

**Étape 3 — Rattraper.** 
Ainsi $I=\mathrm{e}^{-\pi/2}+1-I$, donc $I=\frac{1+\mathrm{e}^{-\pi/2}}{2}$. En dérivant $\frac{\mathrm{e}^{-x}(\sin x-\cos x)}{2}$ on retrouve $\mathrm{e}^{-x}\cos x$.

> **Conclusion.** Une primitive est $\boxed{\dfrac{\mathrm{e}^{-x}(\sin x-\cos x)}{2}}$, soit $exp(-x)*(sin(x)-cos(x))/2$.`,
    r`**Étape 1 — Reconnaître une dérivée.** 
On remarque que :
$$(\mathrm{e}^x\cos x)'=\mathrm{e}^x(\cos x-\sin x)=-\mathrm{e}^x(\sin x-\cos x).$$

**Étape 2 — Intégrer.** 
Donc $\mathrm{e}^x(\sin x-\cos x)=-(\mathrm{e}^x\cos x)'$, et :
$$I=\bigl[-\mathrm{e}^x\cos x\bigr]_0^{\pi/2}=0-(-1)=1.$$

**Étape 3 — Vérifier.** 
On peut aussi écrire $\int_0^{\pi/2}\mathrm{e}^x\sin x\,\mathrm{d}x-\int_0^{\pi/2}\mathrm{e}^x\cos x\,\mathrm{d}x=J-I=\frac{\mathrm{e}^{\pi/2}+1}{2}-\frac{\mathrm{e}^{\pi/2}-1}{2}=1$. Les deux méthodes concordent.

> **Conclusion.** L'intégrale vaut $\boxed{1}$.`,
    r`**Étape 1 — Vérifier A.** 
Avec $u=\mathrm{e}^x$ et $v'=\cos x$ :
$$I=\bigl[\mathrm{e}^x\cos x\bigr]_0^{\pi/2}+\int_0^{\pi/2}\mathrm{e}^x\sin x\,\mathrm{d}x.$$
A est vraie.

**Étape 2 — Vérifier B.** 
Avec $u=\mathrm{e}^x$ et $v'=\sin x$ :
$$\int_0^{\pi/2}\mathrm{e}^x\sin x\,\mathrm{d}x=\bigl[-\mathrm{e}^x\cos x\bigr]_0^{\pi/2}+I=1+I.$$
Or $\bigl[\mathrm{e}^x\sin x\bigr]_0^{\pi/2}=\mathrm{e}^{\pi/2}$, donc $\int_0^{\pi/2}\mathrm{e}^x\sin x\,\mathrm{d}x=\mathrm{e}^{\pi/2}-I$. B est vraie.

**Étape 3 — Vérifier C et éliminer D.** 
En reportant B dans A : $I=\bigl[\mathrm{e}^x\cos x\bigr]_0^{\pi/2}+\mathrm{e}^{\pi/2}-I=-1+\mathrm{e}^{\pi/2}-I$. Donc $2I=\mathrm{e}^{\pi/2}-1$ et $I=\frac{\mathrm{e}^{\pi/2}-1}{2}$. C est vraie, D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $I=\bigl[\mathrm{e}^x\cos x\bigr]_0^{\pi/2}+\displaystyle\int_0^{\pi/2}\mathrm{e}^x\sin x\,\mathrm{d}x$. », la proposition B : « $\displaystyle\int_0^{\pi/2}\mathrm{e}^x\sin x\,\mathrm{d}x=\mathrm{e}^{\pi/2}-I$. » et la proposition C : « $I=\dfrac{\mathrm{e}^{\pi/2}-1}{2}$. ».`,
    r`**Étape 1 — Chercher une primitive.** 
Posons $F(x)=-\dfrac{\mathrm{e}^{-x}(\sin x+\cos x)}{2}$. Sa dérivée vaut :
$$F'(x)=-\frac{-\mathrm{e}^{-x}(\sin x+\cos x)+\mathrm{e}^{-x}(\cos x-\sin x)}{2}=\mathrm{e}^{-x}\sin x.$$

**Étape 2 — Évaluer aux bornes.** 
$$J=\bigl[F(x)\bigr]_0^\pi=F(\pi)-F(0).$$
Or $F(\pi)=-\frac{\mathrm{e}^{-\pi}(0-1)}{2}=\frac{\mathrm{e}^{-\pi}}{2}$ et $F(0)=-\frac{1\times(0+1)}{2}=-\frac12$.

**Étape 3 — Conclure et arrondir.** 
$$J=\frac{\mathrm{e}^{-\pi}}{2}+\frac12=\frac{1+\mathrm{e}^{-\pi}}{2}\approx\frac{1+0{,}043214}{2}=0{,}521607.$$
À $10^{-3}$ près, on obtient $0{,}522$.

> **Conclusion.** La valeur approchée demandée est $\boxed{0.522}$.`,
    r`**Étape 1 — Effectuer le changement de variable.** 
Posons $t=\ln x$, donc $x=\mathrm{e}^t$ et $\mathrm{d}x=\mathrm{e}^t\,\mathrm{d}t$. Pour $x=1$, $t=0$ ; pour $x=\mathrm{e}$, $t=1$. Ainsi :
$$I=\int_1^{\mathrm{e}}\sin(\ln x)\,\mathrm{d}x=\int_0^1\mathrm{e}^t\sin t\,\mathrm{d}t.$$

**Étape 2 — Intégrale rattrapée.** 
Deux IPP donnent $\int\mathrm{e}^t\sin t\,\mathrm{d}t=\frac{\mathrm{e}^t(\sin t-\cos t)}{2}$. Donc :
$$I=\left[\frac{\mathrm{e}^t(\sin t-\cos t)}{2}\right]_0^1=\frac{\mathrm{e}(\sin1-\cos1)}{2}-\frac{(0-1)}{2}=\frac{\mathrm{e}(\sin1-\cos1)+1}{2}.$$

**Étape 3 — Conclure.** 
La proposition B est correcte. On peut vérifier la dérivée de $\frac{\mathrm{e}^t(\sin t-\cos t)}{2}$ : elle vaut bien $\mathrm{e}^t\sin t$.

> **Conclusion.** La bonne réponse est la proposition B : « $\dfrac{\mathrm{e}(\sin1-\cos1)+1}{2}$ ».`,
    r`**Étape 1 — Reconnaître une dérivée.** 
La dérivée de $-\mathrm{e}^{-x}\cos x$ vaut :
$$(-\mathrm{e}^{-x}\cos x)'=\mathrm{e}^{-x}\cos x+\mathrm{e}^{-x}\sin x=\mathrm{e}^{-x}(\sin x+\cos x).$$

**Étape 2 — Intégrer.** 
$$I=\bigl[-\mathrm{e}^{-x}\cos x\bigr]_0^{\pi/2}=0-(-1)=1.$$

**Étape 3 — Vérifier.** 
On peut aussi décomposer en $\int_0^{\pi/2}\mathrm{e}^{-x}\sin x+\int_0^{\pi/2}\mathrm{e}^{-x}\cos x=\frac{1+\mathrm{e}^{-\pi/2}}{2}+\frac{1-\mathrm{e}^{-\pi/2}}{2}=1$. Les deux calculs sont cohérents.

> **Conclusion.** L'intégrale vaut $\boxed{1}$.`,
    r`**Étape 1 — Vérifier A.** 
Avec $u=\mathrm{e}^x$ et $v'=\cos x$ :
$$K=\bigl[\mathrm{e}^x\cos x\bigr]_0^\pi+\int_0^\pi\mathrm{e}^x\sin x\,\mathrm{d}x=-\mathrm{e}^\pi-1+J.$$
A est vraie. De plus, comme $\bigl[\mathrm{e}^x\sin x\bigr]_0^\pi=0$, on a $J+K=0$, donc $J=-K$.

**Étape 2 — Résoudre.** 
En reportant $J=-K$ dans A : $K=-\mathrm{e}^\pi-1-K$, donc $2K=-\mathrm{e}^\pi-1$ et :
$$K=\frac{-\mathrm{e}^\pi-1}{2},\qquad J=-K=\frac{\mathrm{e}^\pi+1}{2}.$$
B est vraie et C est fausse.

**Étape 3 — Vérifier D.** 
La valeur $K=\frac{-\mathrm{e}^\pi-1}{2}$ est bien celle trouvée. D est vraie.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $K=-\mathrm{e}^\pi-1+J$. », la proposition B : « $J=\dfrac{\mathrm{e}^\pi+1}{2}$. » et la proposition D : « $K=\dfrac{-\mathrm{e}^\pi-1}{2}$. ».`,
    r`**Étape 1 — Intégrer par parties.** 
Posons $u(x)=\mathrm{e}^{2x}$ et $v'(x)=\cos x$, d'où $u'(x)=2\mathrm{e}^{2x}$ et $v(x)=\sin x$ :
$$I=\mathrm{e}^{2x}\sin x-2\int\mathrm{e}^{2x}\sin x\,\mathrm{d}x.$$

**Étape 2 — Seconde IPP.** 
Posons $u(x)=\mathrm{e}^{2x}$ et $v'(x)=\sin x$, d'où $v(x)=-\cos x$ :
$$\int\mathrm{e}^{2x}\sin x\,\mathrm{d}x=-\mathrm{e}^{2x}\cos x+2\int\mathrm{e}^{2x}\cos x\,\mathrm{d}x=-\mathrm{e}^{2x}\cos x+2I.$$

**Étape 3 — Rattraper.** 
En reportant : $I=\mathrm{e}^{2x}\sin x+2\mathrm{e}^{2x}\cos x-4I$, donc $5I=\mathrm{e}^{2x}(2\cos x+\sin x)$ et $I=\frac{\mathrm{e}^{2x}(2\cos x+\sin x)}{5}$. En dérivant, on retrouve bien $\mathrm{e}^{2x}\cos x$.

> **Conclusion.** Une primitive est $\boxed{\dfrac{\mathrm{e}^{2x}(2\cos x+\sin x)}{5}}$, soit $exp(2*x)*(2*cos(x)+sin(x))/5$.`,
    r`**Étape 1 — Intégrer par parties.** 
On sait que $\mathrm{e}^x\cos x$ a pour primitive $F(x)=\frac{\mathrm{e}^x(\cos x+\sin x)}{2}$. Une IPP avec $u(x)=x$ et $v'(x)=\mathrm{e}^x\cos x$ donne :
$$I=\bigl[xF(x)\bigr]_0^{\pi/2}-\int_0^{\pi/2}F(x)\,\mathrm{d}x=\frac{\pi}{2}\times\frac{\mathrm{e}^{\pi/2}}{2}-\frac12\int_0^{\pi/2}\mathrm{e}^x(\cos x+\sin x)\,\mathrm{d}x.$$

**Étape 2 — Calculer la seconde intégrale.** 
Or $\mathrm{e}^x(\cos x+\sin x)$ a pour primitive $\mathrm{e}^x\sin x$. Donc :
$$\int_0^{\pi/2}\mathrm{e}^x(\cos x+\sin x)\,\mathrm{d}x=\bigl[\mathrm{e}^x\sin x\bigr]_0^{\pi/2}=\mathrm{e}^{\pi/2}.$$

**Étape 3 — Conclure et arrondir.** 
$$I=\frac{\pi\mathrm{e}^{\pi/2}}{4}-\frac{\mathrm{e}^{\pi/2}}{2}=\frac{\mathrm{e}^{\pi/2}(\pi-2)}{4}\approx\frac{4{,}810477\times1{,}141593}{4}\approx1{,}3729.$$
À $10^{-3}$ près, on obtient $1{,}373$.

> **Conclusion.** La valeur approchée demandée est $\boxed{1.373}$.`,
    r`**Étape 1 — Intégrer par parties.** 
Posons $u(x)=\mathrm{e}^{-x}$ et $v'(x)=\cos x$, d'où $u'(x)=-\mathrm{e}^{-x}$ et $v(x)=\sin x$ :
$$I=\bigl[\mathrm{e}^{-x}\sin x\bigr]_0^{\pi/2}+\int_0^{\pi/2}\mathrm{e}^{-x}\sin x\,\mathrm{d}x=\mathrm{e}^{-\pi/2}+\int_0^{\pi/2}\mathrm{e}^{-x}\sin x\,\mathrm{d}x.$$

**Étape 2 — Seconde IPP.** 
Avec $u(x)=\mathrm{e}^{-x}$ et $v'(x)=\sin x$, d'où $v(x)=-\cos x$ :
$$\int_0^{\pi/2}\mathrm{e}^{-x}\sin x\,\mathrm{d}x=\bigl[-\mathrm{e}^{-x}\cos x\bigr]_0^{\pi/2}-\int_0^{\pi/2}\mathrm{e}^{-x}\cos x\,\mathrm{d}x=1-I.$$

**Étape 3 — Rattraper.** 
Ainsi $I=\mathrm{e}^{-\pi/2}+1-I$, donc $2I=1+\mathrm{e}^{-\pi/2}$ et $I=\frac{1+\mathrm{e}^{-\pi/2}}{2}$. La proposition B est correcte.

> **Conclusion.** La bonne réponse est la proposition B : « $\dfrac{1+\mathrm{e}^{-\pi/2}}{2}$ ».`,
    r`**Étape 1 — Vérifier A et B.** 
- A : $\mathrm{e}^x(\cos x+\sin x)$ a pour primitive $\mathrm{e}^x\sin x$, donc $\int_0^{\pi/2}\mathrm{e}^x(\cos x+\sin x)\,\mathrm{d}x=\mathrm{e}^{\pi/2}\sin\frac{\pi}{2}-0=\mathrm{e}^{\pi/2}$. A est vraie.
- B : $\mathrm{e}^x(\sin x-\cos x)$ a pour primitive $-\mathrm{e}^x\cos x$, donc $\int_0^{\pi/2}\mathrm{e}^x(\sin x-\cos x)\,\mathrm{d}x=0-(-1)=1$. B est vraie.

**Étape 2 — Vérifier C.** 
On a $I=\frac{\mathrm{e}^{\pi/2}-1}{2}$ et $J=\frac{\mathrm{e}^{\pi/2}+1}{2}$, donc $2I=\mathrm{e}^{\pi/2}-1$. C est vraie.

**Étape 3 — Éliminer D.** 
On a $J=\frac{\mathrm{e}^{\pi/2}+1}{2}$, et non $\frac{\mathrm{e}^{\pi/2}-1}{2}$. D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $I+J=\mathrm{e}^{\pi/2}$. », la proposition B : « $J-I=1$. » et la proposition C : « $2I=\mathrm{e}^{\pi/2}-1$. ».`,
    r`**Étape 1 — Intégrer par parties.** 
Posons $u(x)=x$ et $v'(x)=\mathrm{e}^x\sin x$, dont une primitive est $F(x)=\frac{\mathrm{e}^x(\sin x-\cos x)}{2}$. Alors :
$$\int x\mathrm{e}^x\sin x\,\mathrm{d}x=xF(x)-\int F(x)\,\mathrm{d}x.$$

**Étape 2 — Calculer la seconde intégrale.** 
Or $F(x)=\frac12\mathrm{e}^x\sin x-\frac12\mathrm{e}^x\cos x$. Les primitives correspondantes sont :
$$\int\mathrm{e}^x\sin x\,\mathrm{d}x=\frac{\mathrm{e}^x(\sin x-\cos x)}{2},\qquad \int\mathrm{e}^x\cos x\,\mathrm{d}x=\frac{\mathrm{e}^x(\sin x+\cos x)}{2}.$$
Donc $\int F=-\frac{\mathrm{e}^x\cos x}{2}$.

**Étape 3 — Conclure et vérifier.** 
Ainsi :
$$\int x\mathrm{e}^x\sin x\,\mathrm{d}x=\frac{x\mathrm{e}^x(\sin x-\cos x)}{2}+\frac{\mathrm{e}^x\cos x}{2}=\frac{\mathrm{e}^x\bigl(x(\sin x-\cos x)+\cos x\bigr)}{2}.$$
En dérivant, on retrouve bien $x\mathrm{e}^x\sin x$.

> **Conclusion.** Une primitive est $\boxed{\dfrac{\mathrm{e}^x\bigl(x(\sin x-\cos x)+\cos x\bigr)}{2}}$, soit $exp(x)*(x*(sin(x)-cos(x))+cos(x))/2$.`,
    r`**Étape 1 — Utiliser la primitive de $x\mathrm{e}^x\sin x$.** 
On a obtenu :
$$G(x)=\frac{\mathrm{e}^x\bigl(x(\sin x-\cos x)+\cos x\bigr)}{2}.$$

**Étape 2 — Évaluer aux bornes.** 
En $x=\frac{\pi}{2}$ : $\sin\frac{\pi}{2}=1$, $\cos\frac{\pi}{2}=0$, donc :
$$G\left(\frac{\pi}{2}\right)=\frac{\mathrm{e}^{\pi/2}\left(\frac{\pi}{2}\times1+0\right)}{2}=\frac{\pi\mathrm{e}^{\pi/2}}{4}.$$
En $x=0$ : $G(0)=\frac{1\times(0+1)}{2}=\frac12$.

**Étape 3 — Conclure et arrondir.** 
$$I=\frac{\pi\mathrm{e}^{\pi/2}}{4}-\frac12\approx\frac{3{,}141593\times4{,}810477}{4}-0{,}5\approx3{,}7783-0{,}5=3{,}2783.$$
À $10^{-3}$ près, on obtient $3{,}278$.

> **Conclusion.** La valeur approchée demandée est $\boxed{3.278}$.`,
  ],
  "tle-integration-p10-s3": [
    r`**Étape 1 — Encadrer l'intégrande.** 
Pour tout $x\in[0\,;\,1]$, on a $1\le1+x\le2$, donc $0<\frac{1}{1+x}\le1$. En multipliant par $x^n\ge0$ :
$$0\le\frac{x^n}{1+x}\le x^n.$$

**Étape 2 — Intégrer l'inégalité.** 
L'intégration conserve l'ordre (bornes dans le sens croissant) :
$$0\le v_n\le\int_0^1 x^n\,\mathrm{d}x=\left[\frac{x^{n+1}}{n+1}\right]_0^1=\frac{1}{n+1}.$$

**Étape 3 — Éliminer les autres.** 
L'égalité $v_n=\frac1{n+1}$ serait fausse car $\frac1{1+x}<1$ sur $]0\,;\,1]$ ; l'inégalité $v_n\ge\frac1{n+1}$ est donc fausse, de même que la majoration par $\frac1{n+2}$, plus petite. La proposition A est correcte.

> **Conclusion.** La bonne réponse est la proposition A : « $0\le v_n\le\dfrac{1}{n+1}$ ».`,
    r`**Étape 1 — Chercher une primitive.** 
Sur $[0\,;\,1]$, $\frac{1}{1+x}$ a pour primitive $\ln(1+x)$.

**Étape 2 — Calculer l'intégrale.** 
$$v_0=\int_0^1\frac{\mathrm{d}x}{1+x}=\bigl[\ln(1+x)\bigr]_0^1=\ln2-\ln1=\ln2.$$

**Étape 3 — Arrondir.** 
Or $\ln2\approx0{,}693147$. À $10^{-3}$ près, on obtient $0{,}693$. On vérifie que $v_0$ est bien compris entre $0$ et $1$, conformément à la majoration générale.

> **Conclusion.** La valeur approchée demandée est $\boxed{0.693}$.`,
    r`**Étape 1 — Utiliser la majoration.** 
Pour tout $x\in[0\,;\,1]$ et tout $n\in\mathbb{N}$ :
$$0\le\frac{x^n}{1+x}\le x^n.$$

**Étape 2 — Intégrer.** 
En intégrant sur $[0\,;\,1]$ :
$$0\le v_n\le\int_0^1x^n\,\mathrm{d}x=\frac{1}{n+1}.$$

**Étape 3 — Appliquer le théorème des gendarmes.** 
Comme $\frac1{n+1}\to0$ quand $n\to+\infty$, l'encadrement $0\le v_n\le\frac1{n+1}$ donne immédiatement $\lim_{n\to+\infty}v_n=0$. L'affirmation est vraie.

> **Conclusion.** La réponse est « vrai ».`,
    r`**Étape 1 — Utiliser la relation de récurrence.** 
Pour $n\ge1$, on a :
$$\frac{x^n+x^{n-1}}{1+x}=\frac{x^{n-1}(x+1)}{1+x}=x^{n-1}.$$

**Étape 2 — Intégrer.** 
En intégrant sur $[0\,;\,1]$ :
$$v_n+v_{n-1}=\int_0^1x^{n-1}\,\mathrm{d}x=\left[\frac{x^n}{n}\right]_0^1=\frac1n.$$

**Étape 3 — Prendre $n=1$.** 
Pour $n=1$, la relation donne $v_1+v_0=\frac11=1$. On peut vérifier : $v_0=\ln2$ et $v_1=1-\ln2$, donc la somme vaut bien $1$.

> **Conclusion.** On a $v_0+v_1=\boxed{1}$.`,
    r`**Étape 1 — Mettre au même dénominateur.** 
Pour $n\ge1$ et $x\ge0$ :
$$\frac{x^n}{1+x}+\frac{x^{n-1}}{1+x}=\frac{x^{n-1}(x+1)}{1+x}=x^{n-1}.$$

**Étape 2 — Intégrer.** 
En intégrant sur $[0\,;\,1]$ :
$$v_n+v_{n-1}=\int_0^1x^{n-1}\,\mathrm{d}x=\left[\frac{x^n}{n}\right]_0^1=\frac1n.$$

**Étape 3 — Conclure.** 
La somme vaut donc $\frac1n$ pour tout $n\ge1$. La proposition A est correcte.

> **Conclusion.** La bonne réponse est la proposition A : « $\dfrac1n$ ».`,
    r`**Étape 1 — Calculer $v_0$.** 
On a $v_0=\int_0^1\frac{\mathrm{d}x}{1+x}=\bigl[\ln(1+x)\bigr]_0^1=\ln2$.

**Étape 2 — Utiliser la relation.** 
Pour $n=1$, la relation $v_n+v_{n-1}=\frac1n$ donne $v_1=1-v_0=1-\ln2$.

**Étape 3 — Arrondir.** 
Or $\ln2\approx0{,}693147$, donc $v_1\approx0{,}306853$. À $10^{-3}$ près, on obtient $0{,}307$. On peut aussi vérifier directement que $v_1=\int_0^1\left(1-\frac1{1+x}\right)\mathrm{d}x=1-\ln2$.

> **Conclusion.** La valeur approchée demandée est $\boxed{0.307}$.`,
    r`**Étape 1 — Poser $a_n=n v_n$.** 
On veut la limite de $a_n=n\int_0^1\frac{x^n}{1+x}\,\mathrm{d}x$. La relation $v_n+v_{n-1}=\frac1n$ donne, en multipliant par $n$ :
$$n v_n+n v_{n-1}=1,\quad\text{soit}\quad a_n+a_{n-1}+v_{n-1}=1,$$
donc $a_n+a_{n-1}=1-v_{n-1}\longrightarrow1$.

**Étape 2 — Montrer que $a_n-a_{n-1}\to0$.** 
Comme $x^n\le x^{n-1}$ sur $[0\,;\,1]$, la suite $(v_n)$ est décroissante, donc $n(v_n-v_{n-1})\le0$. D'autre part :
$$v_{n-1}-v_n=\int_0^1\frac{x^{n-1}(1-x)}{1+x}\,\mathrm{d}x\le\int_0^1x^{n-1}(1-x)\,\mathrm{d}x=\frac1n-\frac1{n+1}=\frac{1}{n(n+1)}.$$
Ainsi $a_n-a_{n-1}=n(v_n-v_{n-1})+v_{n-1}$. Or $v_n-v_{n-1}\ge0$ et $a_n-a_{n-1}\ge0$, et :
$$|a_n-a_{n-1}|\le n\cdot\frac{1}{n(n+1)}+v_{n-1}=\frac{1}{n+1}+v_{n-1}\longrightarrow0.$$

**Étape 3 — Conclure.** 
Comme $a_n+a_{n-1}\to1$ et $a_n-a_{n-1}\to0$, on obtient $2a_n\to1$, donc $n v_n\to\frac12$. La proposition B est correcte.

> **Conclusion.** La bonne réponse est la proposition B : « $\dfrac12$ ».`,
    r`**Étape 1 — Simplifier l'intégrande.** 
Pour $x\ne-1$ :
$$\frac{x}{1+x}=\frac{1+x-1}{1+x}=1-\frac{1}{1+x}.$$

**Étape 2 — Intégrer.** 
$$v_1=\int_0^1\left(1-\frac{1}{1+x}\right)\mathrm{d}x=\bigl[x-\ln(1+x)\bigr]_0^1=(1-\ln2)-0=1-\ln2.$$

**Étape 3 — Conclure.** 
L'expression exacte est donc $1-\ln2$, soit $1-ln(2)$ en écriture machine. On vérifie que $1-\ln2\approx0{,}307$, valeur bien comprise entre $0$ et $\frac12$.

> **Conclusion.** L'expression de $v_1$ est $\boxed{1-\ln2}$, soit $1-ln(2)$.`,
    r`**Étape 1 — Intégrer par parties.** 
Posons $u(x)=x^n$ et $v'(x)=\mathrm{e}^x$, d'où $u'(x)=nx^{n-1}$ et $v(x)=\mathrm{e}^x$ :
$$w_n=\bigl[x^n\mathrm{e}^x\bigr]_0^1-n\int_0^1x^{n-1}\mathrm{e}^x\,\mathrm{d}x=\mathrm{e}-n\,w_{n-1}.$$

**Étape 2 — Calculer $w_0$ et vérifier $w_1$.** 
On a $w_0=\int_0^1\mathrm{e}^x\,\mathrm{d}x=\mathrm{e}-1$, donc $w_1=\mathrm{e}-1\times(\mathrm{e}-1)=1$, ce qui confirme la donnée.

**Étape 3 — Calculer $w_2$ et arrondir.** 
$$w_2=\mathrm{e}-2w_1=\mathrm{e}-2\approx0{,}71828.$$
À $10^{-3}$ près, on obtient $0{,}718$.

> **Conclusion.** La valeur approchée demandée est $\boxed{0.718}$.`,
    r`**Étape 1 — Vérifier A.** 
Pour $x\in[0\,;\,1]$, $\frac{1}{1+x}\le1$, donc $\frac{x^n}{1+x}\le x^n$. En intégrant : $0\le v_n\le\int_0^1x^n\,\mathrm{d}x=\frac{1}{n+1}$. A est vraie.

**Étape 2 — Vérifier B et éliminer C.** 
- B : comme $\frac{1}{n+1}\to0$, le théorème des gendarmes donne $v_n\to0$. B est vraie.
- C : sur $[0\,;\,1]$, $x^{n+1}\le x^n$, donc $v_{n+1}\le v_n$ : la suite est décroissante, donc non croissante. C est fausse.

**Étape 3 — Vérifier D.** 
Pour $n\ge1$ : $\frac{x^n+x^{n-1}}{1+x}=x^{n-1}$, donc en intégrant, $v_n+v_{n-1}=\frac1n$. D est vraie.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Pour tout $n\in\mathbb{N}$, $0\le v_n\le\dfrac{1}{n+1}$. », la proposition B : « $\displaystyle\lim_{n\to+\infty}v_n=0$. » et la proposition D : « Pour tout $n\ge1$, $v_n+v_{n-1}=\dfrac1n$. ».`,
    r`**Étape 1 — Utiliser la limite de $n v_n$.** 
On a établi que $\lim_{n\to+\infty}n\,v_n=\frac12$.

**Étape 2 — Revenir à un quotient.** 
Pour $n\ge1$ :
$$\frac{v_n}{1/n}=n\,v_n\longrightarrow\frac12.$$

**Étape 3 — Conclure.** 
Par définition, cela signifie que $v_n\sim\frac{1}{2n}$ quand $n\to+\infty$. La proposition C est correcte. Les ordres $\frac1n$ et $\frac{1}{n+1}$ sont trop grands d'un facteur $2$, et $\frac{1}{2n+1}$ est trop petit.

> **Conclusion.** La bonne réponse est la proposition C : « $\dfrac{1}{2n}$ ».`,
    r`**Étape 1 — Poser $a_n=n v_n$.** 
Avec $v_n=\int_0^1\frac{x^n}{1+x}\,\mathrm{d}x$, la relation $v_n+v_{n-1}=\frac1n$ équivaut, après multiplication par $n$, à :
$$a_n+a_{n-1}+v_{n-1}=1.$$

**Étape 2 — Encadrer $a_n-a_{n-1}$.** 
Comme $v_n$ est décroissante et $v_{n-1}-v_n\le\frac{1}{n(n+1)}$ :
$$a_n-a_{n-1}=n(v_n-v_{n-1})+v_{n-1},$$
donc $a_n-a_{n-1}\to0$ (le premier terme est compris entre $-\frac1{n+1}$ et $0$, le second tend vers $0$).

**Étape 3 — Conclure.** 
De $a_n+a_{n-1}\to1$ et $a_n-a_{n-1}\to0$ on tire $2a_n\to1$, donc $\lim n v_n=\frac12$, c'est-à-dire $\boxed{0.5}$ en écriture décimale.

> **Conclusion.** La limite vaut $\boxed{0.5}$.`,
    r`**Étape 1 — Utiliser la relation pour $n=2$.** 
On a $v_2+v_1=\frac12$, donc $v_2=\frac12-v_1$.

**Étape 2 — Remplacer $v_1$.** 
Comme $v_1=1-\ln2$ :
$$v_2=\frac12-(1-\ln2)=\ln2-\frac12.$$

**Étape 3 — Arrondir.** 
Or $\ln2\approx0{,}693147$, donc $v_2\approx0{,}193147$. À $10^{-3}$ près, on obtient $0{,}193$. On vérifie que $v_2$ est bien compris entre $0$ et $\frac13$.

> **Conclusion.** La valeur approchée demandée est $\boxed{0.193}$.`,
    r`**Étape 1 — Vérifier A.** 
En multipliant $v_n+v_{n-1}=\frac1n$ par $n$ :
$$n v_n+n v_{n-1}=1.$$
Or $n v_{n-1}=(n-1)v_{n-1}+v_{n-1}=a_{n-1}+v_{n-1}$, donc $a_n+a_{n-1}=1-v_{n-1}$. A est vraie.

**Étape 2 — Vérifier B.** 
Comme $v_{n-1}\to0$, la relation précédente donne $a_n+a_{n-1}\to1$. B est vraie.

**Étape 3 — Vérifier C et éliminer D.** 
On a $a_n-a_{n-1}=n(v_n-v_{n-1})+v_{n-1}$ avec $0\le v_{n-1}-v_n\le\frac{1}{n(n+1)}$, donc $a_n-a_{n-1}\to0$. C est vraie. Enfin $2a_n=(a_n+a_{n-1})+(a_n-a_{n-1})\to1$, donc $a_n\to\frac12$, et non $1$. D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $a_n+a_{n-1}=1-v_{n-1}$. », la proposition B : « $a_n+a_{n-1}\longrightarrow1$. » et la proposition C : « $a_n-a_{n-1}\longrightarrow0$. ».`,
    r`**Étape 1 — Comparer les intégrandes.** 
Pour $x\in[0\,;\,1]$, on a $0\le x^{n+1}\le x^n$, donc :
$$0\le\frac{x^{n+1}}{1+x}\le\frac{x^n}{1+x}.$$

**Étape 2 — Intégrer.** 
En intégrant sur $[0\,;\,1]$ (bornes croissantes) :
$$0\le v_{n+1}\le v_n.$$
La suite est donc décroissante et positive.

**Étape 3 — Conclure.** 
De plus $v_n\to0$, donc la suite est décroissante, positive et de limite $0$. La proposition B est correcte.

> **Conclusion.** La bonne réponse est la proposition B : « décroissante et positive ».`,
    r`**Étape 1 — Développer l'expression.** 
On a $n(1-2n v_n)=n-2n^2v_n$. En utilisant le développement admis :
$$2n^2v_n=2n^2\left(\frac{1}{2n}-\frac{1}{4n^2}+o\left(\frac1{n^2}\right)\right)=n-\frac12+o(1).$$

**Étape 2 — Soustraire.** 
$$n-2n^2v_n=n-\left(n-\frac12+o(1)\right)=\frac12+o(1).$$

**Étape 3 — Conclure.** 
Ainsi $n(1-2n v_n)\longrightarrow\frac12$, soit $\boxed{0.5}$ en écriture décimale.

> **Conclusion.** La limite vaut $\boxed{0.5}$.`,
    r`**Étape 1 — Utiliser le développement admis.** 
On sait que :
$$v_n=\frac{1}{2n}-\frac{1}{4n^2}+o\left(\frac1{n^2}\right).$$

**Étape 2 — Soustraire $\frac{1}{2n}$.** 
$$v_n-\frac{1}{2n}=-\frac{1}{4n^2}+o\left(\frac1{n^2}\right).$$

**Étape 3 — Multiplier par $n^2$.** 
$$n^2\left(v_n-\frac{1}{2n}\right)=-\frac14+o(1)\longrightarrow-\frac14.$$
La proposition A est correcte. On vérifie la cohérence avec $v_n<\frac{1}{2n}$, la correction étant négative.

> **Conclusion.** La bonne réponse est la proposition A : « $-\dfrac14$ ».`,
    r`**Étape 1 — Vérifier A.** 
Pour $n\ge1$ :
$$v_{n-1}-v_n=\int_0^1\frac{x^{n-1}-x^n}{1+x}\,\mathrm{d}x=\int_0^1\frac{x^{n-1}(1-x)}{1+x}\,\mathrm{d}x.$$
A est vraie.

**Étape 2 — Vérifier B.** 
Sur $[0\,;\,1]$, $\frac{1}{1+x}\le1$ et $x^{n-1}(1-x)\ge0$, donc :
$$v_{n-1}-v_n\le\int_0^1x^{n-1}(1-x)\,\mathrm{d}x=\frac1n-\frac1{n+1}=\frac{1}{n(n+1)}.$$
B est vraie.

**Étape 3 — Vérifier C et éliminer D.** 
- C : $a_n-a_{n-1}=n v_n-(n-1)v_{n-1}=n(v_n-v_{n-1})+v_{n-1}$. C est vraie.
- D : de $a_n-a_{n-1}\to0$ et $a_n+a_{n-1}\to1$ on tire $a_n\to\frac12$, et non $1$. D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Pour tout $n\ge1$, $v_{n-1}-v_n=\displaystyle\int_0^1\frac{x^{n-1}(1-x)}{1+x}\,\mathrm{d}x$. », la proposition B : « Pour tout $n\ge1$, $v_{n-1}-v_n\le\dfrac{1}{n(n+1)}$. » et la proposition C : « Pour tout $n\ge1$, $a_n-a_{n-1}=n(v_n-v_{n-1})+v_{n-1}$. ».`,
    r`**Étape 1 — Intégrer par parties.** 
Posons $U(x)=(1-x^2)^n$ et $V'(x)=1$, d'où $U'(x)=-2nx(1-x^2)^{n-1}$ et $V(x)=x$ :
$$u_n=\bigl[x(1-x^2)^n\bigr]_0^1+2n\int_0^1x^2(1-x^2)^{n-1}\,\mathrm{d}x.$$
Le terme tout intégré est nul car $(1-1)^n=0$.

**Étape 2 — Faire apparaître $u_{n-1}$ et $u_n$.** 
Or $x^2=1-(1-x^2)$, donc :
$$\int_0^1x^2(1-x^2)^{n-1}\,\mathrm{d}x=\int_0^1(1-x^2)^{n-1}\,\mathrm{d}x-\int_0^1(1-x^2)^n\,\mathrm{d}x=u_{n-1}-u_n.$$

**Étape 3 — Résoudre.** 
Ainsi $u_n=2n(u_{n-1}-u_n)$, donc $(2n+1)u_n=2n\,u_{n-1}$ et $u_n=\frac{2n}{2n+1}u_{n-1}$. La proposition A est correcte.

> **Conclusion.** La bonne réponse est la proposition A : « $u_n=\dfrac{2n}{2n+1}\,u_{n-1}$ ».`,
    r`**Étape 1 — Utiliser l'équivalent admis.** 
On sait que $\sqrt n\,u_n\to\frac{\sqrt\pi}{2}$, donc pour $n$ grand :
$$u_n\approx\frac{\sqrt\pi}{2\sqrt n}.$$

**Étape 2 — Appliquer à $n=100$.** 
$$u_{100}\approx\frac{\sqrt\pi}{2\sqrt{100}}=\frac{\sqrt\pi}{20}.$$

**Étape 3 — Arrondir.** 
Or $\sqrt\pi\approx1{,}772454$, donc $u_{100}\approx\frac{1{,}772454}{20}\approx0{,}088623$. À $10^{-3}$ près, on obtient $0{,}089$. On peut vérifier que la suite $(u_n)$ est positive et décroissante, en accord avec cette estimation.

> **Conclusion.** La valeur approchée demandée est $\boxed{0.089}$.`,
  ],
  "tle-integration-p10-s4": [
    r`**Étape 1 — Intégrer sur un intervalle fini.** 
Pour $T>1$, la fonction $x\mapsto\mathrm{e}^{-x}$ est continue sur $[1\,;\,T]$, donc :
$$\int_1^T\mathrm{e}^{-x}\,\mathrm{d}x=\bigl[-\mathrm{e}^{-x}\bigr]_1^T=-\mathrm{e}^{-T}+\mathrm{e}^{-1}.$$

**Étape 2 — Faire tendre $T$ vers $+\infty$.** 
Comme $\lim_{T\to+\infty}\mathrm{e}^{-T}=0$ :
$$\int_1^{+\infty}\mathrm{e}^{-x}\,\mathrm{d}x=\lim_{T\to+\infty}\left(\mathrm{e}^{-1}-\mathrm{e}^{-T}\right)=\mathrm{e}^{-1}.$$
L'intégrale converge.

**Étape 3 — Conclure.** 
La valeur est $\mathrm{e}^{-1}=\frac1{\mathrm{e}}$, ce qui correspond à la proposition B.

> **Conclusion.** La bonne réponse est la proposition B : « $\mathrm{e}^{-1}$ ».`,
    r`**Étape 1 — Intégrer sur $[1\,;\,T]$.** 
Pour $T>1$, une primitive de $\frac{1}{x^2}$ sur $[1\,;\,T]$ est $-\frac1x$. Donc :
$$\int_1^T\frac{\mathrm{d}x}{x^2}=\left[-\frac1x\right]_1^T=1-\frac1T.$$

**Étape 2 — Passer à la limite.** 
Quand $T\to+\infty$, $\frac1T\to0$, donc :
$$\int_1^{+\infty}\frac{\mathrm{d}x}{x^2}=\lim_{T\to+\infty}\left(1-\frac1T\right)=1.$$

**Étape 3 — Conclure.** 
L'intégrale converge et vaut $1$. On peut interpréter ce résultat comme l'aire sous l'hyperbole $y=1/x^2$ pour $x\ge1$, qui est finie.

> **Conclusion.** L'intégrale vaut $\boxed{1}$.`,
    r`**Étape 1 — Intégrer sur $[1\,;\,T]$.** 
Pour $T>1$ :
$$\int_1^T\frac{\mathrm{d}x}{x}=\bigl[\ln x\bigr]_1^T=\ln T-\ln1=\ln T.$$

**Étape 2 — Faire tendre $T$ vers $+\infty$.** 
Or $\lim_{T\to+\infty}\ln T=+\infty$.

**Étape 3 — Conclure.** 
L'intégrale $\int_1^{+\infty}\frac{\mathrm{d}x}{x}$ diverge. Contrairement à $\int_1^{+\infty}\frac{\mathrm{d}x}{x^2}$, la décroissance de $\frac1x$ est trop lente pour que l'aire soit finie. L'affirmation est fausse.

> **Conclusion.** La réponse est « faux ».`,
    r`**Étape 1 — Intégrer sur $[\varepsilon\,;\,1]$.** 
Pour $0<\varepsilon<1$, une primitive de $\ln x$ sur $[\varepsilon\,;\,1]$ est $x\ln x-x$ :
$$\int_\varepsilon^1\ln x\,\mathrm{d}x=\bigl[x\ln x-x\bigr]_\varepsilon^1=(0-1)-(\varepsilon\ln\varepsilon-\varepsilon)=-1-\varepsilon\ln\varepsilon+\varepsilon.$$

**Étape 2 — Utiliser la limite de référence.** 
Par croissances comparées, $\lim_{\varepsilon\to0^+}\varepsilon\ln\varepsilon=0$. Donc :
$$\lim_{\varepsilon\to0^+}\left(-1-\varepsilon\ln\varepsilon+\varepsilon\right)=-1.$$

**Étape 3 — Conclure.** 
L'intégrale converge et vaut $-1$. L'aire géométrique comprise entre l'axe des abscisses et la courbe vaut donc $1$.

> **Conclusion.** L'intégrale vaut $\boxed{-1}$.`,
    r`**Étape 1 — Intégrer sur $[1\,;\,T]$.** 
Pour $T>1$, une primitive de $x^{-3}$ est $-\frac{1}{2x^2}$ :
$$\int_1^T\frac{\mathrm{d}x}{x^3}=\left[-\frac{1}{2x^2}\right]_1^T=\frac12-\frac{1}{2T^2}.$$

**Étape 2 — Passer à la limite.** 
Quand $T\to+\infty$, $\frac{1}{2T^2}\to0$, donc :
$$\int_1^{+\infty}\frac{\mathrm{d}x}{x^3}=\frac12.$$

**Étape 3 — Conclure.** 
La proposition C est correcte. On retrouve la formule générale $\int_1^{+\infty}\frac{\mathrm{d}x}{x^\alpha}=\frac{1}{\alpha-1}$ pour $\alpha=3$.

> **Conclusion.** La bonne réponse est la proposition C : « $\dfrac12$ ».`,
    r`**Étape 1 — Intégrer sur $[1\,;\,T]$.** 
Pour $T>1$, une primitive de $\mathrm{e}^{-2x}$ est $-\frac12\mathrm{e}^{-2x}$ :
$$\int_1^T\mathrm{e}^{-2x}\,\mathrm{d}x=\left[-\frac12\mathrm{e}^{-2x}\right]_1^T=\frac{\mathrm{e}^{-2}}{2}-\frac{\mathrm{e}^{-2T}}{2}.$$

**Étape 2 — Passer à la limite.** 
Quand $T\to+\infty$, $\mathrm{e}^{-2T}\to0$, donc l'intégrale vaut $\frac{\mathrm{e}^{-2}}{2}$.

**Étape 3 — Arrondir.** 
Or $\mathrm{e}^{-2}\approx0{,}135335$, donc $\frac{\mathrm{e}^{-2}}{2}\approx0{,}067668$. À $10^{-3}$ près, on obtient $0{,}068$.

> **Conclusion.** La valeur approchée demandée est $\boxed{0.068}$.`,
    r`**Étape 1 — Intégrer sur $[\varepsilon\,;\,1]$.** 
Pour $0<\varepsilon<1$, une primitive de $x^{-1/2}$ est $2\sqrt x$ :
$$\int_\varepsilon^1\frac{\mathrm{d}x}{\sqrt x}=\bigl[2\sqrt x\bigr]_\varepsilon^1=2-2\sqrt\varepsilon.$$

**Étape 2 — Passer à la limite.** 
Quand $\varepsilon\to0^+$, $\sqrt\varepsilon\to0$, donc :
$$\int_0^1\frac{\mathrm{d}x}{\sqrt x}=2.$$

**Étape 3 — Conclure.** 
La proposition C est correcte. On note que l'intégrale converge bien que la fonction tende vers $+\infty$ en $0$ : la singularité est intégrable.

> **Conclusion.** La bonne réponse est la proposition C : « $2$ ».`,
    r`**Étape 1 — Intégrer sur $[2\,;\,T]$.** 
Pour $T>2$ :
$$\int_2^T\frac{\mathrm{d}x}{x^2}=\left[-\frac1x\right]_2^T=\frac12-\frac1T.$$

**Étape 2 — Passer à la limite.** 
Quand $T\to+\infty$, $\frac1T\to0$, donc :
$$\int_2^{+\infty}\frac{\mathrm{d}x}{x^2}=\frac12.$$

**Étape 3 — Conclure.** 
L'intégrale vaut $\frac12$, soit $0{,}5$ en écriture décimale. On peut vérifier que la moitié de l'aire totale $\int_1^{+\infty}\frac{\mathrm{d}x}{x^2}=1$ se situe bien à droite de $x=2$.

> **Conclusion.** L'intégrale vaut $\boxed{0.5}$.`,
    r`**Étape 1 — Chercher une primitive.** 
Pour $t>0$, une primitive de $\frac{1}{t^2}$ est $-\frac1t$.

**Étape 2 — Calculer l'intégrale.** 
Pour $x>1$ :
$$\int_1^x\frac{\mathrm{d}t}{t^2}=\left[-\frac1t\right]_1^x=-\frac1x-\left(-1\right)=1-\frac1x.$$

**Étape 3 — Conclure.** 
L'expression cherchée est $1-\frac1x$, soit $1-1/x$. On vérifie que lorsque $x\to+\infty$, cette expression tend vers $1$, ce qui redonne la convergence de l'intégrale généralisée.

> **Conclusion.** L'expression est $\boxed{1-\dfrac1x}$, soit $1-1/x$.`,
    r`**Étape 1 — Vérifier A et B.** 
- A : $\int_1^T\frac{\mathrm{d}x}{x^2}=1-\frac1T\to1$, donc l'intégrale converge et vaut $1$. A est vraie.
- B : $\int_1^T\mathrm{e}^{-x}\,\mathrm{d}x=\mathrm{e}^{-1}-\mathrm{e}^{-T}\to\mathrm{e}^{-1}$. B est vraie.

**Étape 2 — Vérifier C.** 
$\int_\varepsilon^1\ln x\,\mathrm{d}x=-1-\varepsilon\ln\varepsilon+\varepsilon\to-1$ car $\varepsilon\ln\varepsilon\to0$. C est vraie.

**Étape 3 — Éliminer D.** 
$\int_1^T\frac{\mathrm{d}x}{x}=\ln T\to+\infty$, donc l'intégrale diverge et ne vaut pas $1$. D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $\displaystyle\int_1^{+\infty}\frac{\mathrm{d}x}{x^2}=1$. », la proposition B : « $\displaystyle\int_1^{+\infty}\mathrm{e}^{-x}\,\mathrm{d}x=\mathrm{e}^{-1}$. » et la proposition C : « $\displaystyle\int_0^1\ln x\,\mathrm{d}x=-1$. ».`,
    r`**Étape 1 — Intégrer par parties sur $[0\,;\,T]$.** 
Posons $u(x)=x^2$ et $v'(x)=\mathrm{e}^{-x}$, d'où $u'(x)=2x$ et $v(x)=-\mathrm{e}^{-x}$ :
$$\int_0^T x^2\mathrm{e}^{-x}\,\mathrm{d}x=\bigl[-x^2\mathrm{e}^{-x}\bigr]_0^T+2\int_0^T x\mathrm{e}^{-x}\,\mathrm{d}x.$$

**Étape 2 — Calculer les termes.** 
Le terme tout intégré vaut $-T^2\mathrm{e}^{-T}\to0$. De même, une IPP donne $\int_0^T x\mathrm{e}^{-x}\,\mathrm{d}x=\bigl[-x\mathrm{e}^{-x}\bigr]_0^T+\int_0^T\mathrm{e}^{-x}\,\mathrm{d}x\to1$. Donc l'intégrale vaut $2\times1=2$.

**Étape 3 — Conclure.** 
On obtient $\int_0^{+\infty}x^2\mathrm{e}^{-x}\,\mathrm{d}x=2$, ce qui correspond à la proposition C.

> **Conclusion.** La bonne réponse est la proposition C : « $2$ ».`,
    r`**Étape 1 — Intégrer par parties sur $[1\,;\,T]$.** 
Posons $u(x)=\ln x$ et $v'(x)=\frac{1}{x^2}$, d'où $u'(x)=\frac1x$ et $v(x)=-\frac1x$ :
$$\int_1^T\frac{\ln x}{x^2}\,\mathrm{d}x=\left[-\frac{\ln x}{x}\right]_1^T+\int_1^T\frac{\mathrm{d}x}{x^2}=-\frac{\ln T}{T}+1-\frac1T.$$

**Étape 2 — Passer à la limite.** 
Par croissances comparées, $\frac{\ln T}{T}\to0$ quand $T\to+\infty$, et $\frac1T\to0$. Donc :
$$\int_1^{+\infty}\frac{\ln x}{x^2}\,\mathrm{d}x=0+1-0=1.$$

**Étape 3 — Conclure.** 
L'intégrale converge et vaut $1$.

> **Conclusion.** L'intégrale vaut $\boxed{1}$.`,
    r`**Étape 1 — Intégrer par parties sur $[\varepsilon\,;\,1]$.** 
Posons $u(x)=\ln x$ et $v'(x)=x$, d'où $u'(x)=\frac1x$ et $v(x)=\frac{x^2}{2}$ :
$$\int_\varepsilon^1 x\ln x\,\mathrm{d}x=\left[\frac{x^2}{2}\ln x\right]_\varepsilon^1-\int_\varepsilon^1\frac{x}{2}\,\mathrm{d}x=-\frac{\varepsilon^2}{2}\ln\varepsilon-\left[\frac{x^2}{4}\right]_\varepsilon^1.$$

**Étape 2 — Passer à la limite.** 
Or $\varepsilon^2\ln\varepsilon\to0$ et $\left[\frac{x^2}{4}\right]_\varepsilon^1=\frac14-\frac{\varepsilon^2}{4}\to\frac14$. Donc :
$$\int_0^1 x\ln x\,\mathrm{d}x=0-\frac14=-\frac14.$$

**Étape 3 — Conclure.** 
L'intégrale vaut $-\frac14$, soit $-0{,}25$. Le signe négatif est cohérent car $\ln x<0$ sur $]0\,;\,1[$.

> **Conclusion.** L'intégrale vaut $\boxed{-0.25}$.`,
    r`**Étape 1 — Vérifier A.** 
Pour $\alpha=3>1$ : $\int_1^T x^{-3}\,\mathrm{d}x=\frac12-\frac{1}{2T^2}\to\frac12$. A est vraie.

**Étape 2 — Vérifier B.** 
$\int_\varepsilon^1 x^{-1/2}\,\mathrm{d}x=2-2\sqrt\varepsilon\to2$. B est vraie.

**Étape 3 — Éliminer C et vérifier D.** 
- C : $\int_1^T x^{-1/2}\,\mathrm{d}x=2\sqrt T-2\to+\infty$, donc l'intégrale diverge. C est fausse.
- D : $\int_\varepsilon^1\ln x\,\mathrm{d}x=-1-\varepsilon\ln\varepsilon+\varepsilon\to-1$. D est vraie.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $\displaystyle\int_1^{+\infty}\frac{\mathrm{d}x}{x^3}$ converge et vaut $\dfrac12$. », la proposition B : « $\displaystyle\int_0^1\frac{\mathrm{d}x}{\sqrt x}$ converge et vaut $2$. » et la proposition D : « $\displaystyle\int_0^1\ln x\,\mathrm{d}x$ converge et vaut $-1$. ».`,
    r`**Étape 1 — Chercher une primitive.** 
Une primitive de $\mathrm{e}^{-x}\sin x$ sur $\mathbb{R}$ est :
$$F(x)=-\frac{\mathrm{e}^{-x}(\sin x+\cos x)}{2}.$$
En dérivant : $F'(x)=-\frac{-\mathrm{e}^{-x}(\sin x+\cos x)+\mathrm{e}^{-x}(\cos x-\sin x)}{2}=\mathrm{e}^{-x}\sin x$.

**Étape 2 — Évaluer les limites.** 
Quand $x\to+\infty$, $\mathrm{e}^{-x}\to0$ et $|F(x)|\to0$. En $0$ : $F(0)=-\frac{1\times(0+1)}{2}=-\frac12$.

**Étape 3 — Conclure.** 
$$\int_0^{+\infty}\mathrm{e}^{-x}\sin x\,\mathrm{d}x=\lim_{T\to+\infty}F(T)-F(0)=0+\frac12=\frac12.$$
La proposition C est correcte.

> **Conclusion.** La bonne réponse est la proposition C : « $\dfrac12$ ».`,
    r`**Étape 1 — Effectuer le changement de variable.** 
Posons $t=\ln x$, donc $x=\mathrm{e}^t$, $\mathrm{d}x=\mathrm{e}^t\,\mathrm{d}t$ et $\frac{1}{x^2}=\mathrm{e}^{-2t}$. Pour $x=1$, $t=0$ ; quand $x\to+\infty$, $t\to+\infty$. Ainsi :
$$I=\int_1^{+\infty}\frac{(\ln x)^2}{x^2}\,\mathrm{d}x=\int_0^{+\infty}t^2\mathrm{e}^{-t}\,\mathrm{d}t.$$

**Étape 2 — Calculer l'intégrale obtenue.** 
On a établi que $\int_0^{+\infty}t^2\mathrm{e}^{-t}\,\mathrm{d}t=2$ (deux IPP, ou intégrale de référence).

**Étape 3 — Conclure.** 
Ainsi $I=2$. La convergence est assurée par la décroissance exponentielle en $+\infty$ après changement de variable.

> **Conclusion.** L'intégrale vaut $\boxed{2}$.`,
    r`**Étape 1 — Effectuer le changement de variable.** 
Posons $t=\sqrt x$, donc $x=t^2$ et $\mathrm{d}x=2t\,\mathrm{d}t$. Pour $x=0$, $t=0$ ; quand $x\to+\infty$, $t\to+\infty$. Alors :
$$\int_0^{+\infty}\mathrm{e}^{-\sqrt x}\,\mathrm{d}x=\int_0^{+\infty}2t\,\mathrm{e}^{-t}\,\mathrm{d}t.$$

**Étape 2 — Calculer.** 
Une IPP donne $\int_0^T t\mathrm{e}^{-t}\,\mathrm{d}t=\bigl[-t\mathrm{e}^{-t}\bigr]_0^T+\int_0^T\mathrm{e}^{-t}\,\mathrm{d}t=1-(T+1)\mathrm{e}^{-T}\to1$.

**Étape 3 — Conclure.** 
L'intégrale vaut donc $2\times1=2$. La proposition B est correcte.

> **Conclusion.** La bonne réponse est la proposition B : « $2$ ».`,
    r`**Étape 1 — Vérifier A et B.** 
Pour $\alpha\ne1$ et $T>1$ : $\int_1^T x^{-\alpha}\,\mathrm{d}x=\frac{1-T^{1-\alpha}}{\alpha-1}$ si $\alpha\ne1$.
- Si $\alpha>1$, $T^{1-\alpha}\to0$, donc l'intégrale vaut $\frac{1}{\alpha-1}$ : A est vraie.
- Si $\alpha<1$, $T^{1-\alpha}\to+\infty$ et l'intégrale diverge ; si $\alpha=1$, elle vaut $\ln T\to+\infty$. B est vraie.

**Étape 2 — Éliminer C.** 
Pour $\alpha=\frac32$ : $\int_1^{+\infty}x^{-3/2}\,\mathrm{d}x=\frac{1}{\frac32-1}=2\neq\frac32$. C est fausse.

**Étape 3 — Vérifier D.** 
Sur $]0\,;\,1]$, $\int_\varepsilon^1x^{-\alpha}\,\mathrm{d}x$ converge quand $\varepsilon\to0$ si et seulement si $\alpha<1$, et vaut alors $\frac{1}{1-\alpha}$. D est vraie.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Pour tout $\alpha>1$, $\displaystyle\int_1^{+\infty}\frac{\mathrm{d}x}{x^\alpha}$ converge et vaut $\dfrac{1}{\alpha-1}$. », la proposition B : « Pour tout $\alpha\le1$, $\displaystyle\int_1^{+\infty}\frac{\mathrm{d}x}{x^\alpha}$ diverge. » et la proposition D : « $\displaystyle\int_0^1\frac{\mathrm{d}x}{x^\alpha}$ converge si et seulement si $\alpha<1$. ».`,
    r`**Étape 1 — Effectuer le changement de variable.** 
Posons $x=t^2$, donc $t=\sqrt x$, $\mathrm{d}x=2t\,\mathrm{d}t$ et $\ln x=2\ln t$. Pour $x=0$, $t=0$ ; pour $x=1$, $t=1$. Alors :
$$I=\int_0^1\frac{\ln x}{\sqrt x}\,\mathrm{d}x=\int_0^1\frac{2\ln t}{t}\times2t\,\mathrm{d}t=4\int_0^1\ln t\,\mathrm{d}t.$$

**Étape 2 — Utiliser l'intégrale de référence.** 
On sait que $\int_0^1\ln t\,\mathrm{d}t=-1$ (limite de $\bigl[t\ln t-t\bigr]_\varepsilon^1$).

**Étape 3 — Conclure.** 
Ainsi $I=4\times(-1)=-4$. L'intégrale converge et vaut $-4$.

> **Conclusion.** L'intégrale vaut $\boxed{-4}$.`,
    r`**Étape 1 — Couper l'intégrale en $1$.** 
La fonction $x\mapsto\frac{\ln x}{1+x^2}$ est continue sur $]0\,;\,+\infty[$. On écrit :
$$I=\int_0^1\frac{\ln x}{1+x^2}\,\mathrm{d}x+\int_1^{+\infty}\frac{\ln x}{1+x^2}\,\mathrm{d}x.$$

**Étape 2 — Transformer la seconde intégrale.** 
Dans $\int_1^{+\infty}\frac{\ln x}{1+x^2}\,\mathrm{d}x$, posons $t=\frac1x$, donc $x=\frac1t$ et $\mathrm{d}x=-\frac{\mathrm{d}t}{t^2}$. Les bornes $1$ et $+\infty$ deviennent $1$ et $0$ :
$$\int_1^{+\infty}\frac{\ln x}{1+x^2}\,\mathrm{d}x=\int_1^0\frac{-\ln t}{1+\frac{1}{t^2}}\left(-\frac{\mathrm{d}t}{t^2}\right)=-\int_0^1\frac{\ln t}{1+t^2}\,\mathrm{d}t.$$

**Étape 3 — Conclure.** 
Les deux morceaux s'annulent : $I=0$. La proposition A est correcte.

> **Conclusion.** La bonne réponse est la proposition A : « $0$ ».`,
  ],
  "tle-integration-p10-s5": [
    r`**Étape 1 — Appliquer le théorème fondamental.** 
Si $f$ est continue sur un intervalle contenant $0$ et $x$, la fonction $F(x)=\int_0^x f(t)\,\mathrm{d}t$ est dérivable de dérivée $F'(x)=f(x)$.

**Étape 2 — Identifier $f$.** 
Ici $f(t)=\mathrm{e}^{-t^2}$, continue sur $\mathbb{R}$. Donc :
$$\frac{\mathrm{d}}{\mathrm{d}x}\int_0^x\mathrm{e}^{-t^2}\,\mathrm{d}t=\mathrm{e}^{-x^2}.$$

**Étape 3 — Éliminer les autres.** 
La borne supérieure est $x$ (dérivée égale à $1$), donc il n'y a pas de facteur $2x$ : les propositions B, C et D sont fausses. La proposition A est correcte.

> **Conclusion.** La bonne réponse est la proposition A : « $\mathrm{e}^{-x^2}$ ».`,
    r`**Étape 1 — Dériver la fonction $F$.** 
La fonction $t\mapsto\frac{1}{1+t^2}$ est continue sur $\mathbb{R}$. Donc pour tout $x\in\mathbb{R}$ :
$$F'(x)=\frac{1}{1+x^2}.$$

**Étape 2 — Évaluer en $x=1$.** 
$$F'(1)=\frac{1}{1+1^2}=\frac12=0{,}5.$$

**Étape 3 — Vérifier.** 
On peut aussi écrire $F(x)=\arctan x$, dont la dérivée est bien $\frac{1}{1+x^2}$, et $\arctan$ a pour dérivée $0{,}5$ en $1$. Le résultat est cohérent.

> **Conclusion.** On a $F'(1)=\boxed{0.5}$.`,
    r`**Étape 1 — Énoncer le théorème fondamental.** 
Si $f$ est continue sur $I$ et $a\in I$, alors $F(x)=\int_a^x f(t)\,\mathrm{d}t$ est dérivable sur $I$ et $F'(x)=f(x)$.

**Étape 2 — Justifier brièvement.** 
Pour $h\ne0$, le taux d'accroissement vaut $\frac{1}{h}\int_x^{x+h}f(t)\,\mathrm{d}t$, qui tend vers $f(x)$ quand $h\to0$ par continuité de $f$. La fonction $F$ est donc l'unique primitive de $f$ nulle en $a$.

**Étape 3 — Conclure.** 
L'affirmation correspond exactement à ce théorème. La réponse est « vrai ».

> **Conclusion.** La réponse est « vrai ».`,
    r`**Étape 1 — Appliquer la formule de dérivation.** 
Pour $F(x)=\int_0^{x^2}\frac{\mathrm{d}t}{1+t}$, la borne supérieure est $v(x)=x^2$ avec $v'(x)=2x$, et la borne inférieure est constante. Donc :
$$F'(x)=\frac{2x}{1+x^2}\quad\text{pour tout }x\in\mathbb{R}.$$

**Étape 2 — Évaluer en $x=1$.** 
$$F'(1)=\frac{2\times1}{1+1^2}=\frac22=1.$$

**Étape 3 — Vérifier.** 
On peut aussi intégrer : $F(x)=\ln(1+x^2)$, donc $F'(x)=\frac{2x}{1+x^2}$ et $F'(1)=1$. Les deux méthodes concordent.

> **Conclusion.** On a $F'(1)=\boxed{1}$.`,
    r`**Étape 1 — Appliquer la formule générale.** 
Si $u$ et $v$ sont dérivables et $f$ continue :
$$\frac{\mathrm{d}}{\mathrm{d}x}\int_{u(x)}^{v(x)}f(t)\,\mathrm{d}t=v'(x)f(v(x))-u'(x)f(u(x)).$$

**Étape 2 — Identifier $u$ et $v$.** 
Ici $u(x)=x$ et $v(x)=2x$, donc $u'(x)=1$ et $v'(x)=2$. Ainsi :
$$\frac{\mathrm{d}}{\mathrm{d}x}\int_x^{2x}f(t)\,\mathrm{d}t=2f(2x)-f(x).$$

**Étape 3 — Conclure.** 
La proposition C est correcte. Il ne faut pas oublier le facteur $v'(x)=2$ provenant de la borne $2x$.

> **Conclusion.** La bonne réponse est la proposition C : « $2f(2x)-f(x)$ ».`,
    r`**Étape 1 — Dériver $F$.** 
La borne supérieure est $v(x)=x^2$, de dérivée $2x$. La fonction $t\mapsto\mathrm{e}^{-t^2}$ est continue sur $\mathbb{R}$. Donc :
$$F'(x)=2x\,\mathrm{e}^{-(x^2)^2}=2x\,\mathrm{e}^{-x^4}.$$

**Étape 2 — Évaluer en $x=1$.** 
$$F'(1)=2\,\mathrm{e}^{-1}=\frac2{\mathrm{e}}\approx\frac{2}{2{,}718282}\approx0{,}735759.$$

**Étape 3 — Arrondir.** 
À $10^{-3}$ près, on obtient $0{,}736$. On vérifie que $F'(x)$ est bien positive pour $x>0$ et négative pour $x<0$.

> **Conclusion.** La valeur approchée demandée est $\boxed{0.736}$.`,
    r`**Étape 1 — Appliquer la formule.** 
La borne supérieure est $x^2$, de dérivée $2x$, et la fonction intégrée est $t\mapsto\mathrm{e}^{-t}$. Donc :
$$\frac{\mathrm{d}}{\mathrm{d}x}\int_0^{x^2}\mathrm{e}^{-t}\,\mathrm{d}t=2x\,\mathrm{e}^{-x^2}.$$

**Étape 2 — Vérifier par le calcul direct.** 
On peut intégrer : $\int_0^{x^2}\mathrm{e}^{-t}\,\mathrm{d}t=1-\mathrm{e}^{-x^2}$, dont la dérivée est $-\,(-2x)\mathrm{e}^{-x^2}=2x\,\mathrm{e}^{-x^2}$.

**Étape 3 — Conclure.** 
La proposition B est correcte. L'erreur fréquente consiste à oublier le facteur $2x$ (proposition A) ou à confondre l'exposant avec $-x$.

> **Conclusion.** La bonne réponse est la proposition B : « $2x\,\mathrm{e}^{-x^2}$ ».`,
    r`**Étape 1 — Appliquer le théorème fondamental.** 
La fonction $t\mapsto\ln(1+t^2)$ est continue sur $\mathbb{R}$. La borne supérieure est $x$, de dérivée $1$, et la borne inférieure est constante.

**Étape 2 — Dériver.** 
$$F'(x)=\ln(1+x^2)\times1-0=\ln(1+x^2).$$

**Étape 3 — Conclure.** 
La dérivée est $\ln(1+x^2)$, soit $ln(1+x^2)$ en écriture machine. On vérifie que $F'(0)=\ln1=0$, ce qui est cohérent avec le fait que $F$ atteint un minimum en $0$.

> **Conclusion.** La dérivée est $\boxed{\ln(1+x^2)}$, soit $ln(1+x^2)$.`,
    r`**Étape 1 — Appliquer la formule générale.** 
Ici $u(x)=x$ et $v(x)=x^2$, donc $u'(x)=1$ et $v'(x)=2x$. La fonction $t\mapsto\frac1t$ est continue sur $]0\,;\,+\infty[$, donc pour $x>0$ :
$$F'(x)=\frac{2x}{x^2}-\frac{1}{x}=\frac2x-\frac1x=\frac1x.$$

**Étape 2 — Évaluer en $x=1$.** 
$$F'(1)=\frac11=1.$$

**Étape 3 — Vérifier par le calcul direct.** 
On a $F(x)=\ln(x^2)-\ln x=2\ln x-\ln x=\ln x$, donc $F'(x)=\frac1x$ et $F'(1)=1$. Les deux méthodes concordent.

> **Conclusion.** On a $F'(1)=\boxed{1}$.`,
    r`**Étape 1 — Vérifier A.** 
C'est le théorème fondamental : si $f$ est continue, la fonction $x\mapsto\int_a^x f(t)\,\mathrm{d}t$ est dérivable de dérivée $f(x)$. A est vraie.

**Étape 2 — Vérifier B et C.** 
- B : $\int_a^b f(t)\,\mathrm{d}t$ est une constante, donc sa dérivée est nulle. B est vraie.
- C : c'est la formule de dérivation d'une intégrale dont les deux bornes dépendent de $x$. C est vraie.

**Étape 3 — Éliminer D.** 
La borne supérieure $x^2$ a pour dérivée $2x$, donc :
$$\frac{\mathrm{d}}{\mathrm{d}x}\int_0^{x^2}\mathrm{e}^{-t^2}\,\mathrm{d}t=2x\,\mathrm{e}^{-x^4}\neq\mathrm{e}^{-x^4}.$$
D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Si $f$ est continue, $\dfrac{\mathrm{d}}{\mathrm{d}x}\displaystyle\int_a^x f(t)\,\mathrm{d}t=f(x)$. », la proposition B : « $\dfrac{\mathrm{d}}{\mathrm{d}x}\displaystyle\int_a^b f(t)\,\mathrm{d}t=0$. » et la proposition C : « Si $f$ est continue et $u,v$ dérivables, $\dfrac{\mathrm{d}}{\mathrm{d}x}\displaystyle\int_{u(x)}^{v(x)}f(t)\,\mathrm{d}t=f(v(x))v'(x)-f(u(x))u'(x)$. ».`,
    r`**Étape 1 — Reconnaître un taux d'accroissement.** 
Posons $F(x)=\int_0^x\cos(t^2)\,\mathrm{d}t$. Alors $F(0)=0$ et :
$$\frac{1}{x}\int_0^x\cos(t^2)\,\mathrm{d}t=\frac{F(x)-F(0)}{x-0}.$$

**Étape 2 — Utiliser la dérivée en $0$.** 
La fonction $t\mapsto\cos(t^2)$ est continue, donc $F$ est dérivable et $F'(x)=\cos(x^2)$. Ainsi $F'(0)=\cos0=1$.

**Étape 3 — Conclure.** 
La limite du taux d'accroissement vaut $F'(0)=1$. On vérifie avec le développement $\cos(t^2)=1+o(1)$, d'où $\int_0^x\cos(t^2)\,\mathrm{d}t=x+o(x)$.

> **Conclusion.** La limite vaut $\boxed{1}$.`,
    r`**Étape 1 — Équivalent de l'intégrande.** 
Quand $t\to0$, $\sin(t^2)=t^2+o(t^2)$.

**Étape 2 — Intégrer l'équivalent.** 
En intégrant sur $[0\,;\,x]$ :
$$\int_0^x\sin(t^2)\,\mathrm{d}t=\int_0^x\left(t^2+o(t^2)\right)\mathrm{d}t=\frac{x^3}{3}+o(x^3).$$

**Étape 3 — Conclure.** 
Ainsi $\frac{1}{x^3}\int_0^x\sin(t^2)\,\mathrm{d}t\longrightarrow\frac13$. La proposition B est correcte.

> **Conclusion.** La bonne réponse est la proposition B : « $\dfrac13$ ».`,
    r`**Étape 1 — Appliquer la formule générale.** 
Ici $u(x)=x$, $v(x)=2x$, $f(t)=\frac{1}{1+t^2}$, donc $u'(x)=1$, $v'(x)=2$. Pour tout $x\in\mathbb{R}$ :
$$F'(x)=\frac{2}{1+(2x)^2}-\frac{1}{1+x^2}=\frac{2}{1+4x^2}-\frac{1}{1+x^2}.$$

**Étape 2 — Évaluer en $x=1$.** 
$$F'(1)=\frac{2}{1+4}-\frac{1}{1+1}=\frac25-\frac12=\frac{4-5}{10}=-\frac1{10}=-0{,}1.$$

**Étape 3 — Conclure.** 
La dérivée en $1$ vaut $-0{,}1$, soit $-\frac1{10}$. Le signe négatif traduit que la largeur de l'intervalle d'intégration diminue localement autour de $1$.

> **Conclusion.** On a $F'(1)=\boxed{-0.1}$.`,
    r`**Étape 1 — Vérifier A.** 
La borne supérieure $x^2$ a pour dérivée $2x$, donc :
$$F'(x)=2x\,\mathrm{e}^{-(x^2)^2}=2x\,\mathrm{e}^{-x^4}.$$
A est vraie.

**Étape 2 — Vérifier B et éliminer C.** 
- B : pour $x\ge0$, $F'(x)=2x\mathrm{e}^{-x^4}\ge0$, donc $F$ est croissante sur $[0\,;\,+\infty[$. B est vraie.
- C : $F'(1)=2\mathrm{e}^{-1}$, et non $\mathrm{e}^{-1}$. C est fausse.

**Étape 3 — Vérifier D.** 
En dérivant $F'(x)=2x\,\mathrm{e}^{-x^4}$ comme un produit :
$$F''(x)=2\mathrm{e}^{-x^4}+2x\times(-4x^3)\mathrm{e}^{-x^4}=(2-8x^4)\mathrm{e}^{-x^4}.$$
D est vraie.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Pour tout $x\in\mathbb{R}$, $F'(x)=2x\,\mathrm{e}^{-x^4}$. », la proposition B : « $F$ est croissante sur $[0\,;\,+\infty[$. » et la proposition D : « Pour tout $x\in\mathbb{R}$, $F''(x)=(2-8x^4)\mathrm{e}^{-x^4}$. ».`,
    r`**Étape 1 — Appliquer la formule générale.** 
Ici $u(x)=x$, $v(x)=x^2$, $f(t)=\cos t$, donc $u'(x)=1$ et $v'(x)=2x$ :
$$F'(x)=2x\cos(x^2)-\cos x.$$

**Étape 2 — Évaluer en $x=0$.** 
$$F'(0)=2\times0\times\cos0-\cos0=0-1=-1.$$

**Étape 3 — Conclure.** 
La proposition B est correcte. On peut vérifier que $F(0)=\int_0^0\cos t\,\mathrm{d}t=0$ et que $F'(0)=-1$ décrit la pente initiale de $F$ en $0$.

> **Conclusion.** La bonne réponse est la proposition B : « $-1$ ».`,
    r`**Étape 1 — Dériver $F$ deux fois.** 
On a $F'(x)=2x\,\mathrm{e}^{-x^4}$, puis :
$$F''(x)=2\mathrm{e}^{-x^4}+2x\times(-4x^3)\mathrm{e}^{-x^4}=(2-8x^4)\mathrm{e}^{-x^4}.$$

**Étape 2 — Évaluer en $x=1$.** 
$$F''(1)=(2-8)\mathrm{e}^{-1}=-\frac6{\mathrm{e}}\approx-2{,}207277.$$

**Étape 3 — Arrondir.** 
À $10^{-3}$ près, on obtient $-2{,}207$. Le signe négatif montre que $F'$ décroît en $1$, donc que $F$ est concave en $1$.

> **Conclusion.** La valeur approchée demandée est $\boxed{-2.207}$.`,
    r`**Étape 1 — Équivalent de l'intégrande.** 
Quand $t\to0$, $\ln(1+t^2)=t^2+o(t^2)$.

**Étape 2 — Intégrer jusqu'à $x^2$.** 
Pour $u=x^2\to0$ :
$$\int_0^u\ln(1+t^2)\,\mathrm{d}t=\int_0^u\left(t^2+o(t^2)\right)\mathrm{d}t=\frac{u^3}{3}+o(u^3).$$
En remplaçant $u=x^2$ : $\int_0^{x^2}\ln(1+t^2)\,\mathrm{d}t=\frac{x^6}{3}+o(x^6)$.

**Étape 3 — Conclure.** 
Ainsi $\frac{1}{x^6}\int_0^{x^2}\ln(1+t^2)\,\mathrm{d}t\longrightarrow\frac13$. La proposition A est correcte.

> **Conclusion.** La bonne réponse est la proposition A : « $\dfrac13$ ».`,
    r`**Étape 1 — Réécrire $F$.** 
Par linéarité de l'intégrale :
$$F(x)=x\int_0^x f(t)\,\mathrm{d}t-\int_0^x t f(t)\,\mathrm{d}t.$$

**Étape 2 — Dériver.** 
En dérivant le premier terme comme un produit :
$$F'(x)=\int_0^x f(t)\,\mathrm{d}t+x f(x)-x f(x)=\int_0^x f(t)\,\mathrm{d}t.$$
A est vraie. En dérivant une seconde fois : $F''(x)=f(x)$. B est vraie.

**Étape 3 — Vérifier C, éliminer D.** 
$F(0)=\int_0^0\ldots=0$ et $F'(0)=\int_0^0 f(t)\,\mathrm{d}t=0$. C est vraie. En revanche $F'(x)=\int_0^x f(t)\,\mathrm{d}t$ n'est pas $f(x)$ en général (seulement $F''=f$). D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $F'(x)=\displaystyle\int_0^x f(t)\,\mathrm{d}t$. », la proposition B : « $F''(x)=f(x)$. » et la proposition C : « $F(0)=F'(0)=0$. ».`,
    r`**Étape 1 — Développer l'intégrande.** 
Quand $t\to0$ : $\cos(t^2)=1-\frac{t^4}{2}+o(t^4)$.

**Étape 2 — Intégrer.** 
$$\int_0^x\cos(t^2)\,\mathrm{d}t=\int_0^x\left(1-\frac{t^4}{2}+o(t^4)\right)\mathrm{d}t=x-\frac{x^5}{10}+o(x^5).$$

**Étape 3 — Conclure.** 
Ainsi :
$$\frac{1}{x^5}\left(\int_0^x\cos(t^2)\,\mathrm{d}t-x\right)=\frac{1}{x^5}\left(-\frac{x^5}{10}+o(x^5)\right)\longrightarrow-\frac1{10}=-0{,}1.$$

> **Conclusion.** La limite vaut $\boxed{-0.1}$.`,
    r`**Étape 1 — Réécrire $F$.** 
En développant :
$$F(x)=x\int_0^x\mathrm{e}^{-t}\,\mathrm{d}t-\int_0^x t\mathrm{e}^{-t}\,\mathrm{d}t.$$

**Étape 2 — Dériver.** 
$$F'(x)=\int_0^x\mathrm{e}^{-t}\,\mathrm{d}t+x\mathrm{e}^{-x}-x\mathrm{e}^{-x}=\int_0^x\mathrm{e}^{-t}\,\mathrm{d}t=1-\mathrm{e}^{-x}.$$

**Étape 3 — Dériver une seconde fois.** 
$$F''(x)=\mathrm{e}^{-x}.$$
La proposition B est correcte. On peut vérifier directement que $F(x)=x-1+\mathrm{e}^{-x}$, dont la dérivée seconde est bien $\mathrm{e}^{-x}$.

> **Conclusion.** La bonne réponse est la proposition B : « $\mathrm{e}^{-x}$ ».`,
  ],
  "tle-integration-p10-s6": [
    r`**Étape 1 — Encadrer l'intégrande.** 
Si $\lvert f(t)\rvert\le M$ pour tout $t\in[a\,;\,b]$, alors $-M\le f(t)\le M$.

**Étape 2 — Intégrer sur $[a\,;\,b]$.** 
Comme $a<b$, l'intégration conserve l'ordre et la constante $M$ se factorise :
$$-M(b-a)\le\int_a^b f(t)\,\mathrm{d}t\le M(b-a).$$

**Étape 3 — Conclure.** 
Cela équivaut à $\left\lvert\int_a^b f(t)\,\mathrm{d}t\right\rvert\le M(b-a)$. La proposition B est correcte.

> **Conclusion.** La bonne réponse est la proposition B : « $M(b-a)$ ».`,
    r`**Étape 1 — Chercher une primitive.** 
Une primitive de $\mathrm{e}^x$ est $\mathrm{e}^x$.

**Étape 2 — Calculer.** 
$$\int_0^1\mathrm{e}^x\,\mathrm{d}x=\bigl[\mathrm{e}^x\bigr]_0^1=\mathrm{e}^1-\mathrm{e}^0=\mathrm{e}-1.$$

**Étape 3 — Arrondir.** 
Or $\mathrm{e}\approx2{,}718282$, donc $\mathrm{e}-1\approx1{,}718282$. À $10^{-3}$ près, on obtient $1{,}718$. On vérifie que sur $[0\,;\,1]$, $1\le\mathrm{e}^x\le\mathrm{e}$, donc l'intégrale est bien comprise entre $1$ et $\mathrm{e}$.

> **Conclusion.** La valeur approchée demandée est $\boxed{1.718}$.`,
    r`**Étape 1 — Utiliser la positivité.** 
Si $0\le f\le M$ sur $[a\,;\,b]$ avec $a<b$, alors en intégrant sur $[a\,;\,b]$ :
$$0=\int_a^b0\,\mathrm{d}t\le\int_a^b f(t)\,\mathrm{d}t\le\int_a^b M\,\mathrm{d}t.$$

**Étape 2 — Calculer la dernière intégrale.** 
Une constante s'intègre en $M(b-a)$. Donc :
$$0\le\int_a^b f(t)\,\mathrm{d}t\le M(b-a).$$

**Étape 3 — Conclure.** 
C'est exactement l'inégalité annoncée, cas particulier de l'inégalité de la moyenne. L'affirmation est vraie.

> **Conclusion.** La réponse est « vrai ».`,
    r`**Étape 1 — Appliquer l'inégalité de la moyenne.** 
Pour $f$ continue sur $[0\,;\,2]$ avec $\lvert f\rvert\le5$ :
$$\left\lvert\int_0^2 f(t)\,\mathrm{d}t\right\rvert\le5\times(2-0).$$

**Étape 2 — Calculer la majoration.** 
$$5\times2=10.$$

**Étape 3 — Conclure.** 
La majoration optimale donnée par le théorème est $10$. Elle est atteinte par exemple pour la fonction constante $f=5$, pour laquelle l'intégrale vaut effectivement $10$.

> **Conclusion.** La majoration vaut $\boxed{10}$.`,
    r`**Étape 1 — Étudier la fonction $u\mapsto\mathrm{e}^u-u$.** 
Soit $h(u)=\mathrm{e}^u-1-u$. Sa dérivée est $h'(u)=\mathrm{e}^u-1$, négative pour $u<0$ et positive pour $u>0$. Donc $h$ atteint son minimum en $0$, où $h(0)=1-1-0=0$.

**Étape 2 — Conclure.** 
Ainsi $h(u)\ge0$ pour tout réel $u$, c'est-à-dire :
$$\mathrm{e}^u\ge1+u.$$

**Étape 3 — Éliminer les autres.** 
- $u\mapsto\mathrm{e}^u-(2+u)$ : en $u=0$, $1<2$, donc l'inégalité $\mathrm{e}^u\ge2+u$ est fausse.
- $u\mapsto\mathrm{e}^u-(1-u)$ : en $u=-1$, $\mathrm{e}^{-1}\approx0{,}368<2$, donc l'inégalité $\mathrm{e}^u\ge1-u$ est fausse.
- $u\mapsto\mathrm{e}^u-(1+u^2)$ : en $u=-1$, $\mathrm{e}^{-1}\approx0{,}368<2$, donc l'inégalité $\mathrm{e}^u\ge1+u^2$ est fausse.
La proposition B est correcte.

> **Conclusion.** La bonne réponse est la proposition B : « $1+u$ ».`,
    r`**Étape 1 — Majorer l'intégrande.** 
Pour $x\in[0\,;\,1]$, on a $\frac{1}{1+x^2}\le1$ et $x\ge0$, donc :
$$\frac{x}{1+x^2}\le x.$$

**Étape 2 — Intégrer.** 
Comme $0\le1$, l'intégration conserve l'ordre :
$$I=\int_0^1\frac{x}{1+x^2}\,\mathrm{d}x\le\int_0^1x\,\mathrm{d}x=\frac12.$$

**Étape 3 — Conclure.** 
La majoration obtenue est $\frac12$, soit $0{,}5$. On peut vérifier que $I=\frac12\ln2\approx0{,}347$, bien inférieur à $0{,}5$.

> **Conclusion.** La majoration vaut $\boxed{0.5}$.`,
    r`**Étape 1 — Comparer les exposants.** 
Pour $x\in[0\,;\,1]$, on a $0\le x^2\le x$, et l'exponentielle est croissante, donc :
$$\mathrm{e}^{x^2}\le\mathrm{e}^x.$$

**Étape 2 — Intégrer.** 
En intégrant sur $[0\,;\,1]$ :
$$\int_0^1\mathrm{e}^{x^2}\,\mathrm{d}x\le\int_0^1\mathrm{e}^x\,\mathrm{d}x=\mathrm{e}-1.$$

**Étape 3 — Conclure.** 
La majoration demandée est $\mathrm{e}-1$, ce qui correspond à la proposition C. Numériquement $\mathrm{e}-1\approx1{,}718$.

> **Conclusion.** La bonne réponse est la proposition C : « $\mathrm{e}-1$ ».`,
    r`**Étape 1 — Utiliser l'inégalité $\mathrm{e}^u\ge1+u$.** 
Pour $u=x^2\ge0$, on a $\mathrm{e}^{x^2}\ge1+x^2$. En intégrant sur $[0\,;\,1]$ :
$$\int_0^1\mathrm{e}^{x^2}\,\mathrm{d}x\ge\int_0^1(1+x^2)\,\mathrm{d}x=\left[x+\frac{x^3}{3}\right]_0^1.$$

**Étape 2 — Calculer la borne.** 
$$\left[x+\frac{x^3}{3}\right]_0^1=1+\frac13=\frac43\approx1{,}333333.$$

**Étape 3 — Arrondir.** 
À $10^{-3}$ près, la borne inférieure vaut $1{,}333$. L'intégrale est donc supérieure à $1{,}333$.

> **Conclusion.** La borne inférieure vaut $\boxed{1.333}$.`,
    r`**Étape 1 — Vérifier l'inégalité.** 
Pour $x\in[0\,;\,1]$ :
$$\left(1-\frac{x}{2}\right)(1+x)=1+\frac x2-\frac{x^2}{2}=1+\frac{x(1-x)}{2}\ge1,$$
donc $\frac{1}{1+x}\le1-\frac{x}{2}$ en divisant par $1+x>0$.

**Étape 2 — Intégrer.** 
$$\ln2=\int_0^1\frac{\mathrm{d}x}{1+x}\le\int_0^1\left(1-\frac{x}{2}\right)\mathrm{d}x=\left[x-\frac{x^2}{4}\right]_0^1=1-\frac14=\frac34.$$

**Étape 3 — Conclure.** 
La borne supérieure obtenue est $\frac34$, soit $0{,}75$. On vérifie que $\ln2\approx0{,}693$ est bien inférieur à $0{,}75$.

> **Conclusion.** La borne supérieure vaut $\boxed{0.75}$.`,
    r`**Étape 1 — Vérifier A.** 
C'est l'inégalité de la moyenne : si $\lvert f\rvert\le M$ sur $[a\,;\,b]$, alors $\left\lvert\int_a^b f\right\rvert\le M(b-a)$. A est vraie.

**Étape 2 — Vérifier B et C.** 
- B : si $0\le f\le g$, alors $g-f\ge0$, donc $\int_a^b(g-f)\ge0$, soit $\int_a^b f\le\int_a^b g$. B est vraie.
- C : la fonction $u\mapsto\mathrm{e}^u-1-u$ est minimale en $0$ et vaut alors $0$, donc $\mathrm{e}^u\ge1+u$ pour tout réel $u$. C est vraie.

**Étape 3 — Éliminer D.** 
Sur $[0\,;\,1]$, $x^2\le x$, donc $\mathrm{e}^{x^2}\le\mathrm{e}^x$ (et non l'inverse). D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Pour $f$ continue sur $[a\,;\,b]$ avec $\lvert f\rvert\le M$, $\left\lvert\displaystyle\int_a^b f(t)\,\mathrm{d}t\right\rvert\le M(b-a)$. », la proposition B : « Si $0\le f\le g$ sur $[a\,;\,b]$, alors $\displaystyle\int_a^b f(t)\,\mathrm{d}t\le\int_a^b g(t)\,\mathrm{d}t$. » et la proposition C : « Pour tout $u\in\mathbb{R}$, $\mathrm{e}^u\ge1+u$. ».`,
    r`**Étape 1 — Évaluer les bornes numériquement.** 
On a $\frac43\approx1{,}333$ et $\mathrm{e}-1\approx1{,}718$. L'encadrement est donc :
$$1{,}333\le K\le1{,}718.$$

**Étape 2 — Tester chaque valeur.** 
- $1{,}1$ est inférieur à $1{,}333$ : incompatible.
- $1{,}8$ est supérieur à $1{,}718$ : incompatible.
- $1{,}3$ est inférieur à $1{,}333$ : incompatible.

**Étape 3 — Conclure.** 
Seule la valeur $1{,}5$ est comprise entre $1{,}333$ et $1{,}718$. La proposition C est correcte.

> **Conclusion.** La bonne réponse est la proposition C : « $1{,}5$ ».`,
    r`**Étape 1 — Utiliser le développement de l'exponentielle.** 
Pour $u\ge0$, on a $\mathrm{e}^u\ge1+u+\frac{u^2}{2}$ (les termes suivants du développement étant positifs). Avec $u=x^2$ :
$$\mathrm{e}^{x^2}\ge1+x^2+\frac{x^4}{2}.$$

**Étape 2 — Intégrer.** 
$$\int_0^1\mathrm{e}^{x^2}\,\mathrm{d}x\ge\int_0^1\left(1+x^2+\frac{x^4}{2}\right)\mathrm{d}x=\left[x+\frac{x^3}{3}+\frac{x^5}{10}\right]_0^1=1+\frac13+\frac1{10}.$$

**Étape 3 — Calculer et arrondir.** 
$$1+\frac13+\frac1{10}=\frac{30+10+3}{30}=\frac{43}{30}\approx1{,}433333.$$
À $10^{-3}$ près, on obtient $1{,}433$.

> **Conclusion.** La borne inférieure vaut $\boxed{1.433}$.`,
    r`**Étape 1 — Intégrer la minoration.** 
Pour $x\in[0\,;\,1]$, $\sin x\ge x-\frac{x^3}{6}$, donc :
$$\int_0^1\sin x\,\mathrm{d}x\ge\int_0^1\left(x-\frac{x^3}{6}\right)\mathrm{d}x=\left[\frac{x^2}{2}-\frac{x^4}{24}\right]_0^1.$$

**Étape 2 — Calculer.** 
$$\frac12-\frac1{24}=\frac{12-1}{24}=\frac{11}{24}\approx0{,}458333.$$

**Étape 3 — Conclure.** 
La borne inférieure vaut $\frac{11}{24}$, soit $0{,}458$ à $10^{-3}$ près. On peut vérifier que la valeur exacte $\int_0^1\sin x\,\mathrm{d}x=1-\cos1\approx0{,}4597$ est bien supérieure.

> **Conclusion.** La borne inférieure vaut $\boxed{0.458}$.`,
    r`**Étape 1 — Vérifier A.** 
Sur $[0\,;\,1]$, $\frac{1}{1+x^2}\ge\frac12$, donc $\frac{x}{1+x^2}\ge\frac{x}{2}$ (car $x\ge0$). En intégrant : $\int_0^1\frac{x}{1+x^2}\,\mathrm{d}x\ge\int_0^1\frac{x}{2}\,\mathrm{d}x=\frac14$. A est vraie.

**Étape 2 — Vérifier B et C.** 
- B : $\mathrm{e}^{x^2}\ge1+x^2$, donc $\int_0^1\mathrm{e}^{x^2}\,\mathrm{d}x\ge\int_0^1(1+x^2)\,\mathrm{d}x=\frac43$. B est vraie.
- C : $x^2\le x$ sur $[0\,;\,1]$, donc $\mathrm{e}^{x^2}\le\mathrm{e}^x$ et $\int_0^1\mathrm{e}^{x^2}\,\mathrm{d}x\le\mathrm{e}-1$. C est vraie.

**Étape 3 — Éliminer D.** 
Sur $[0\,;\,1]$, $\sin x\le x$ (car $\sin x-x$ est décroissante sur $[0\,;\,1]$ et nulle en $0$), donc $\int_0^1\sin x\,\mathrm{d}x\le\int_0^1x\,\mathrm{d}x=\frac12$, avec inégalité stricte. D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $\displaystyle\int_0^1\frac{x}{1+x^2}\,\mathrm{d}x\ge\frac14$. », la proposition B : « $\displaystyle\int_0^1\mathrm{e}^{x^2}\,\mathrm{d}x\ge\frac43$. » et la proposition C : « $\displaystyle\int_0^1\mathrm{e}^{x^2}\,\mathrm{d}x\le\mathrm{e}-1$. ».`,
    r`**Étape 1 — Intégrer la minoration.** 
Pour $x\ge0$, $x-\frac{x^2}{2}\le\ln(1+x)$, donc :
$$\int_0^1\left(x-\frac{x^2}{2}\right)\mathrm{d}x=\left[\frac{x^2}{2}-\frac{x^3}{6}\right]_0^1=\frac12-\frac16=\frac13.$$

**Étape 2 — Intégrer la majoration.** 
De même, $\ln(1+x)\le x$, donc :
$$\int_0^1x\,\mathrm{d}x=\frac12.$$

**Étape 3 — Conclure.** 
Ainsi $\frac13\le I\le\frac12$. La proposition A est correcte. On peut vérifier que la valeur exacte est $2\ln2-1\approx0{,}386$, bien dans cet intervalle.

> **Conclusion.** La bonne réponse est la proposition A : « $\dfrac13\le I\le\dfrac12$ ».`,
    r`**Étape 1 — Appliquer l'inégalité de convexité.** 
Pour $u\in[0\,;\,1]$, $\mathrm{e}^u\le1+(\mathrm{e}-1)u$. En posant $u=x^2$ (qui appartient à $[0\,;\,1]$ quand $x\in[0\,;\,1]$) :
$$\mathrm{e}^{x^2}\le1+(\mathrm{e}-1)x^2.$$

**Étape 2 — Intégrer.** 
$$\int_0^1\mathrm{e}^{x^2}\,\mathrm{d}x\le\int_0^1\left(1+(\mathrm{e}-1)x^2\right)\mathrm{d}x=1+\frac{\mathrm{e}-1}{3}.$$

**Étape 3 — Arrondir.** 
$$1+\frac{\mathrm{e}-1}{3}\approx1+\frac{1{,}718282}{3}\approx1{,}572761.$$
À $10^{-3}$ près, on obtient $1{,}573$, ce qui améliore la majoration $\mathrm{e}-1\approx1{,}718$.

> **Conclusion.** La majoration raffinée vaut $\boxed{1.573}$.`,
    r`**Étape 1 — Vérifier l'inégalité.** 
Pour $x\in[0\,;\,1]$ :
$$\left(1-x+x^2-x^3\right)(1+x)=1-x^4\le1,$$
donc en divisant par $1+x>0$ : $1-x+x^2-x^3\le\frac{1}{1+x}$.

**Étape 2 — Intégrer.** 
$$\ln2=\int_0^1\frac{\mathrm{d}x}{1+x}\ge\int_0^1\left(1-x+x^2-x^3\right)\mathrm{d}x=\left[x-\frac{x^2}{2}+\frac{x^3}{3}-\frac{x^4}{4}\right]_0^1.$$

**Étape 3 — Calculer.** 
$$1-\frac12+\frac13-\frac14=\frac{12-6+4-3}{12}=\frac{7}{12}.$$
La proposition A est correcte. On vérifie que $\frac{7}{12}\approx0{,}583<\ln2\approx0{,}693$.

> **Conclusion.** La bonne réponse est la proposition A : « $\dfrac{7}{12}$ ».`,
    r`**Étape 1 — Vérifier A.** 
La fonction $\mathrm{e}^u$ est convexe, donc sur $[0\,;\,1]$ sa courbe est sous la corde joignant $(0\,;\,1)$ et $(1\,;\,\mathrm{e})$ : $\mathrm{e}^u\le1+(\mathrm{e}-1)u$. A est vraie.

**Étape 2 — Vérifier B et C.** 
- B : en posant $u=x^2$ dans A et en intégrant : $\int_0^1\mathrm{e}^{x^2}\,\mathrm{d}x\le\int_0^1(1+(\mathrm{e}-1)x^2)\,\mathrm{d}x=1+\frac{\mathrm{e}-1}{3}$. B est vraie.
- C : pour $u\ge0$, $\mathrm{e}^u=1+u+\frac{u^2}{2}+\sum_{n\ge3}\frac{u^n}{n!}\ge1+u+\frac{u^2}{2}$. C est vraie.

**Étape 3 — Éliminer D.** 
On sait que $\int_0^1\mathrm{e}^{x^2}\,\mathrm{d}x\ge\frac43$ (minoration), et en fait strictement supérieure à $\frac43$ car $\mathrm{e}^{x^2}>1+x^2$ pour $x>0$. Donc D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Pour tout $u\in[0\,;\,1]$, $\mathrm{e}^u\le1+(\mathrm{e}-1)u$. », la proposition B : « $\displaystyle\int_0^1\mathrm{e}^{x^2}\,\mathrm{d}x\le1+\frac{\mathrm{e}-1}{3}$. » et la proposition C : « Pour tout $u\ge0$, $\mathrm{e}^u\ge1+u+\frac{u^2}{2}$. ».`,
    r`**Étape 1 — Appliquer l'inégalité à $u=x^2$.** 
Pour $u\ge0$, $\mathrm{e}^u\ge1+u+\frac{u^2}{2}+\frac{u^3}{6}$. Avec $u=x^2$ :
$$\mathrm{e}^{x^2}\ge1+x^2+\frac{x^4}{2}+\frac{x^6}{6}.$$

**Étape 2 — Intégrer.** 
$$\int_0^1\mathrm{e}^{x^2}\,\mathrm{d}x\ge\int_0^1\left(1+x^2+\frac{x^4}{2}+\frac{x^6}{6}\right)\mathrm{d}x=\left[x+\frac{x^3}{3}+\frac{x^5}{10}+\frac{x^7}{42}\right]_0^1.$$

**Étape 3 — Calculer et arrondir.** 
$$1+\frac13+\frac1{10}+\frac1{42}=\frac{210+70+21+5}{210}=\frac{306}{210}=\frac{51}{35}\approx1{,}457143.$$
À $10^{-3}$ près, la borne vaut $1{,}457$.

> **Conclusion.** La borne inférieure vaut $\boxed{1.457}$.`,
    r`**Étape 1 — Évaluer les bornes.** 
On a $\frac{43}{30}\approx1{,}4333$ et $1+\frac{\mathrm{e}-1}{3}\approx1{,}5728$. Donc :
$$1{,}433\le K\le1{,}573.$$

**Étape 2 — Tester les valeurs.** 
Les valeurs $1{,}45$, $1{,}50$ et $1{,}55$ sont toutes comprises entre $1{,}433$ et $1{,}573$ : elles sont compatibles.

**Étape 3 — Conclure.** 
La valeur $1{,}60$ est supérieure à $1{,}573$, donc incompatible avec l'encadrement. La proposition D est correcte.

> **Conclusion.** La bonne réponse est la proposition D : « $1{,}60$ ».`,
  ],
  "tle-integration-p10-s7": [
    r`**Étape 1 — Calculer $F_a(a)$.** 
Par définition, $F_a(a)=\int_a^a f(t)\,\mathrm{d}t=0$. La fonction $F_a$ s'annule donc en $a$.

**Étape 2 — Dériver $F_a$.** 
Comme $f$ est continue sur $I$, le théorème fondamental donne, pour tout $x\in I$ :
$$F_a'(x)=f(x).$$
Ainsi $F_a$ est une primitive de $f$ sur $I$.

**Étape 3 — Unicité.** 
Si $G$ est une primitive de $f$ avec $G(a)=0$, alors $(G-F_a)'=0$ sur l'intervalle $I$, donc $G-F_a$ est constante. En $a$, cette constante vaut $0-0=0$, donc $G=F_a$. La proposition C est correcte.

> **Conclusion.** La bonne réponse est la proposition C : « l'unique primitive de $f$ qui s'annule en $a$ ».`,
    r`**Étape 1 — Chercher une primitive.** 
Une primitive de $t\mapsto2t+1$ est $t\mapsto t^2+t$, car $(t^2+t)'=2t+1$.

**Étape 2 — Appliquer le théorème fondamental.** 
$$\int_0^1(2t+1)\,\mathrm{d}t=\bigl[t^2+t\bigr]_0^1=(1+1)-0=2.$$

**Étape 3 — Vérifier.** 
On peut aussi décomposer : $\int_0^1 2t\,\mathrm{d}t+\int_0^1 1\,\mathrm{d}t=1+1=2$. Les deux méthodes donnent le même résultat.

> **Conclusion.** L'intégrale vaut $\boxed{2}$.`,
    r`**Étape 1 — Utiliser le théorème fondamental.** 
Soit $F$ une primitive de $f$ sur un intervalle $I$. Toute autre primitive $G$ de $f$ vérifie $(G-F)'=G'-F'=f-f=0$ sur $I$.

**Étape 2 — Conclure sur l'intervalle.** 
Une fonction de dérivée nulle sur un intervalle est constante : il existe $C\in\mathbb{R}$ tel que $G(x)=F(x)+C$ pour tout $x\in I$.

**Étape 3 — Réciproque.** 
Réciproquement, pour tout $C\in\mathbb{R}$, $x\mapsto F(x)+C$ a pour dérivée $f$. L'affirmation est donc vraie.

> **Conclusion.** La réponse est « vrai ».`,
    r`**Étape 1 — Appliquer le théorème fondamental.** 
La fonction $t\mapsto\frac1t$ est continue sur $]0\,;\,+\infty[$, intervalle contenant $1$ et $2$. Donc $F$ est dérivable sur $]0\,;\,+\infty[$ et :
$$F'(x)=\frac1x.$$

**Étape 2 — Évaluer en $x=2$.** 
$$F'(2)=\frac12=0{,}5.$$

**Étape 3 — Vérifier.** 
On peut aussi écrire $F(x)=\ln x-\ln1=\ln x$, dont la dérivée est $\frac1x$, et $F'(2)=\frac12$. Les deux points de vue concordent.

> **Conclusion.** On a $F'(2)=\boxed{0.5}$.`,
    r`**Étape 1 — Sens direct.** 
Soit $F$ une primitive de $f$ sur $I$ et $G$ une autre primitive. Alors $(G-F)'=0$ sur l'intervalle $I$, donc $G-F$ est constante : $G(x)=F(x)+C$.

**Étape 2 — Réciproque.** 
Pour tout $C\in\mathbb{R}$, la fonction $x\mapsto F(x)+C$ a pour dérivée $F'=f$, donc c'est une primitive de $f$.

**Étape 3 — Conclure.** 
L'ensemble des primitives de $f$ est donc exactement $\{F(x)+C : C\in\mathbb{R}\}$. La proposition A est correcte.

> **Conclusion.** La bonne réponse est la proposition A : « $\{F(x)+C : C\in\mathbb{R}\}$ ».`,
    r`**Étape 1 — Dériver $F$.** 
La borne supérieure est $x^2$, de dérivée $2x$, et la fonction intégrée est $t\mapsto\mathrm{e}^t$, continue sur $\mathbb{R}$. Donc :
$$F'(x)=2x\,\mathrm{e}^{x^2}.$$

**Étape 2 — Évaluer en $x=1$.** 
$$F'(1)=2\times1\times\mathrm{e}^{1}=2\mathrm{e}\approx2\times2{,}718282=5{,}436564.$$

**Étape 3 — Arrondir.** 
À $10^{-3}$ près, on obtient $5{,}437$. On peut vérifier en intégrant : $F(x)=\mathrm{e}^{x^2}-1$, dont la dérivée est bien $2x\,\mathrm{e}^{x^2}$.

> **Conclusion.** La valeur approchée demandée est $\boxed{5.437}$.`,
    r`**Étape 1 — Appliquer le théorème fondamental.** 
La fonction $t\mapsto t^2+1$ est continue sur $\mathbb{R}$ et la borne supérieure est $x$. Donc pour tout $x\in\mathbb{R}$ :
$$F'(x)=x^2+1.$$

**Étape 2 — Vérifier par le calcul direct.** 
On peut intégrer : $F(x)=\frac{x^3}{3}+x$, dont la dérivée est $x^2+1$.

**Étape 3 — Éliminer les autres.** 
Les propositions A et D donnent la dérivée de $x^2$ ou $x^3$, et la proposition B est la fonction $F$ elle-même, non sa dérivée. La proposition C est correcte.

> **Conclusion.** La bonne réponse est la proposition C : « $x^2+1$ ».`,
    r`**Étape 1 — Calculer $F'(x)$.** 
La fonction $t\mapsto t^3-t$ est continue sur $\mathbb{R}$ et la borne supérieure est $x$. Par le théorème fondamental, la dérivée de $F(x)=\displaystyle\int_0^x(t^3-t)\,\mathrm{d}t$ est :
$$F'(x)=x^3-x.$$

**Étape 2 — Dériver une seconde fois.** 
La fonction $F'$ est dérivable sur $\mathbb{R}$ et :
$$F''(x)=\frac{\mathrm{d}}{\mathrm{d}x}\left(x^3-x\right)=3x^2-1.$$

**Étape 3 — Évaluer en $x=1$.** 
En remplaçant $x$ par $1$ :
$$F''(1)=3\times1^2-1=3-1=2.$$
On peut vérifier en calculant explicitement $F(x)=\frac{x^4}{4}-\frac{x^2}{2}$, dont la dérivée seconde est bien $3x^2-1$.

> **Conclusion.** On a $F''(1)=\boxed{2}$.`,
    r`**Étape 1 — Appliquer le théorème fondamental.** 
La fonction $t\mapsto t\,\mathrm{e}^{t^2}$ est continue sur $\mathbb{R}$ et la borne supérieure est $x$. Donc :
$$F'(x)=x\,\mathrm{e}^{x^2}.$$

**Étape 2 — Écrire l'expression.** 
La dérivée est $x\,\mathrm{e}^{x^2}$, soit $x*exp(x^2)$ en écriture machine. On peut aussi remarquer que $t\,\mathrm{e}^{t^2}=\frac12\times2t\,\mathrm{e}^{t^2}$, donc $F(x)=\frac12\mathrm{e}^{x^2}-\frac12$.

**Étape 3 — Vérifier.** 
En dérivant $F(x)=\frac12(\mathrm{e}^{x^2}-1)$, on retrouve $x\,\mathrm{e}^{x^2}$. Le résultat est confirmé.

> **Conclusion.** La dérivée est $\boxed{x\,\mathrm{e}^{x^2}}$, soit $x*exp(x^2)$.`,
    r`**Étape 1 — Vérifier A.** 
C'est le théorème fondamental du calcul intégral : si $f$ est continue sur $I$ et $a\in I$, la fonction $x\mapsto\int_a^x f(t)\,\mathrm{d}t$ est dérivable de dérivée $f$. A est vraie.

**Étape 2 — Vérifier B et C.** 
- B : la différence de deux primitives a une dérivée nulle sur l'intervalle, donc est constante. B est vraie.
- C : la fonction $x\mapsto\int_a^x f(t)\,\mathrm{d}t$ fournit justement une primitive de $f$. C est vraie.

**Étape 3 — Éliminer D.** 
Le théorème donne $\int_a^b f(t)\,\mathrm{d}t=F(b)-F(a)$, et non $F(a)-F(b)$. D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Si $f$ est continue sur $I$ et $a\in I$, alors $x\mapsto\displaystyle\int_a^x f(t)\,\mathrm{d}t$ est dérivable sur $I$ et a pour dérivée $f$. », la proposition B : « Deux primitives d'une même fonction continue sur un intervalle diffèrent d'une constante. » et la proposition C : « Toute fonction continue sur un intervalle admet des primitives sur cet intervalle. ».`,
    r`**Étape 1 — Former une primitive.** 
Posons $F(x)=\int_0^x\ln(1+t)\,\mathrm{d}t$. Par le théorème fondamental, $F(0)=0$ et $F'(x)=\ln(1+x)$.

**Étape 2 — Utiliser le taux d'accroissement.** 
On a :
$$\frac{1}{x^2}\int_0^x\ln(1+t)\,\mathrm{d}t=\frac{1}{x}\times\frac{F(x)-F(0)}{x-0}.$$

**Étape 3 — Conclure.** 
Or $\frac{F(x)-F(0)}{x}\to F'(0)=\ln1=0$. De plus $\ln(1+x)\sim x$ quand $x\to0$, donc $F(x)\sim\frac{x^2}{2}$. Ainsi la limite vaut $\frac12$, soit $0{,}5$.

> **Conclusion.** La limite vaut $\boxed{0.5}$.`,
    r`**Étape 1 — Reconnaître un taux d'accroissement.** 
On a $F(0)=\int_0^0 f(t)\,\mathrm{d}t=0$, donc :
$$\frac{F(x)}{x}=\frac{F(x)-F(0)}{x-0}.$$

**Étape 2 — Utiliser la dérivée en $0$.** 
Par le théorème fondamental, $F$ est dérivable et $F'(x)=f(x)$, donc $F'(0)=f(0)=2$.

**Étape 3 — Conclure.** 
La limite du taux d'accroissement est $F'(0)=2$. La proposition B est correcte.

> **Conclusion.** La bonne réponse est la proposition B : « $2$ ».`,
    r`**Étape 1 — Expliciter $F$.** 
La fonction $t\mapsto\frac{1}{1+t^2}$ a pour primitive $\arctan t$. Donc :
$$F(x)=\int_0^x\frac{\mathrm{d}t}{1+t^2}=\arctan x.$$

**Étape 2 — Résoudre l'équation.** 
On cherche $\arctan x=\frac{\pi}{4}$. Comme $\tan\frac{\pi}{4}=1$ et $\arctan$ est strictement croissante sur $\mathbb{R}$ :
$$x=\tan\frac{\pi}{4}=1.$$

**Étape 3 — Vérifier.** 
On peut aussi appliquer le théorème fondamental : $F$ est strictement croissante (car $F'(x)=\frac{1}{1+x^2}>0$) et $F(1)=\int_0^1\frac{\mathrm{d}t}{1+t^2}=\frac{\pi}{4}$. La solution unique est donc $x=1$.

> **Conclusion.** La solution est $x=\boxed{1}$.`,
    r`**Étape 1 — Vérifier A.** 
On a $F'(x)=\mathrm{e}^{-x^2}$, et $F'(-x)=\mathrm{e}^{-(-x)^2}=\mathrm{e}^{-x^2}=F'(x)$ : $F'$ est paire. A est vraie.

**Étape 2 — Vérifier B et C.** 
- B : pour tout $x$, $F'(x)=\mathrm{e}^{-x^2}>0$, donc $F$ est strictement croissante sur $\mathbb{R}$. B est vraie.
- C : $F''(x)=-2x\,\mathrm{e}^{-x^2}$. Pour $x\ge0$, $F''(x)\le0$, donc $F$ est concave sur $[0\,;\,+\infty[$. C est vraie.

**Étape 3 — Éliminer D.** 
Pour $x\ge0$ : $\int_0^x\mathrm{e}^{-t^2}\,\mathrm{d}t\le\int_0^1 1\,\mathrm{d}t+\int_1^x\mathrm{e}^{-t}\,\mathrm{d}t\le1+\mathrm{e}^{-1}<2$ (car $t^2\ge t$ pour $t\ge1$). Pour $x\le0$, $F(x)\le0$. Donc $F$ est majorée sur $\mathbb{R}$. D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $F'$ est paire sur $\mathbb{R}$. », la proposition B : « $F$ est croissante sur $\mathbb{R}$. » et la proposition C : « $F$ est concave sur $[0\,;\,+\infty[$. ».`,
    r`**Étape 1 — Utiliser la parité de $f$.** 
Pour tout $x\in\mathbb{R}$, on a $f(-u)=-f(u)$. Calculons $F(-x)$ par le changement de variable $t=-u$, $\mathrm{d}t=-\mathrm{d}u$ :
$$F(-x)=\int_0^{-x}f(t)\,\mathrm{d}t=\int_0^x f(-u)(-\mathrm{d}u)=-\int_0^x(-f(u))\,\mathrm{d}u=\int_0^x f(u)\,\mathrm{d}u.$$

**Étape 2 — Conclure.** 
Ainsi $F(-x)=F(x)$ pour tout $x$ : la fonction $F$ est paire. La proposition B est correcte.

**Étape 3 — Vérifier sur un exemple.** 
Pour $f(t)=t$ (impaire), $F(x)=\frac{x^2}{2}$ est bien paire, ce qui confirme le résultat.

> **Conclusion.** La bonne réponse est la proposition B : « paire ».`,
    r`**Étape 1 — Développer l'intégrande.** 
Au voisinage de $0$ :
$$\sin t-t=-\frac{t^3}{6}+o(t^3).$$

**Étape 2 — Intégrer.** 
En intégrant sur $[0\,;\,x]$ :
$$\int_0^x(\sin t-t)\,\mathrm{d}t=-\frac{x^4}{24}+o(x^4).$$

**Étape 3 — Conclure.** 
Ainsi :
$$\frac{6}{x^4}\int_0^x(\sin t-t)\,\mathrm{d}t=\frac{6}{x^4}\left(-\frac{x^4}{24}+o(x^4)\right)=-\frac14+o(1)\longrightarrow-0{,}25.$$

> **Conclusion.** La limite vaut $\boxed{-0.25}$.`,
    r`**Étape 1 — Justifier la convergence.** 
La fonction $t\mapsto\mathrm{e}^{-t^2}$ est continue et positive sur $[0\,;\,+\infty[$. De plus, pour $t\ge1$, $t^2\ge t$, donc $\mathrm{e}^{-t^2}\le\mathrm{e}^{-t}$. Comme $\int_1^{+\infty}\mathrm{e}^{-t}\,\mathrm{d}t$ converge, l'intégrale $\int_0^{+\infty}\mathrm{e}^{-t^2}\,\mathrm{d}t$ converge aussi.

**Étape 2 — Identifier la valeur.** 
Cette intégrale est l'intégrale de Gauss, dont la valeur classique est :
$$\int_0^{+\infty}\mathrm{e}^{-t^2}\,\mathrm{d}t=\frac{\sqrt\pi}{2}.$$

**Étape 3 — Conclure.** 
La limite vaut donc $\frac{\sqrt\pi}{2}\approx0{,}8862$. La proposition C est correcte.

> **Conclusion.** La bonne réponse est la proposition C : « $\dfrac{\sqrt\pi}{2}$ ».`,
    r`**Étape 1 — Vérifier A.** 
La fonction $t\mapsto\frac{\sin t}{t}$ est continue sur $]0\,;\,+\infty[$ et prolongée en $0$ par la valeur $1$. Sur $]-\infty\,;\,0[$, elle est aussi continue, et en $0$ le taux d'accroissement de $F$ vaut $\frac{\sin x}{x}\to1$. Donc $F$ est dérivable sur $\mathbb{R}$ avec $F'(x)=\frac{\sin x}{x}$ pour $x\ne0$ et $F'(0)=1$. A est vraie.

**Étape 2 — Vérifier B et C.** 
- B : l'intégrande $\frac{\sin t}{t}$ est paire, donc $F(-x)=-F(x)$ : $F$ est impaire. B est vraie.
- C : sur $]0\,;\,\pi[$, $\sin t>0$ et $t>0$, donc $F'(t)>0$ et $F$ est croissante sur $[0\,;\,\pi]$. C est vraie.

**Étape 3 — Éliminer D.** 
Sur $]0\,;\,\pi[$, $\frac{\sin t}{t}>0$, donc $F(\pi)=\int_0^\pi\frac{\sin t}{t}\,\mathrm{d}t>0$ (elle vaut environ $1{,}85$). D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $F$ est dérivable sur $\mathbb{R}$, avec $F'(x)=\dfrac{\sin x}{x}$ pour $x\ne0$ et $F'(0)=1$. », la proposition B : « $F$ est impaire. » et la proposition C : « $F$ est croissante sur $[0\,;\,\pi]$. ».`,
    r`**Étape 1 — Développer l'intégrande.** 
Quand $t\to0$ : $\mathrm{e}^{t^2}-1=t^2+o(t^2)$.

**Étape 2 — Intégrer.** 
$$\int_0^x\left(\mathrm{e}^{t^2}-1\right)\mathrm{d}t=\int_0^x\left(t^2+o(t^2)\right)\mathrm{d}t=\frac{x^3}{3}+o(x^3).$$

**Étape 3 — Conclure.** 
Ainsi :
$$\frac{6}{x^3}\int_0^x\left(\mathrm{e}^{t^2}-1\right)\mathrm{d}t=\frac{6}{x^3}\left(\frac{x^3}{3}+o(x^3)\right)=2+o(1)\longrightarrow2.$$

> **Conclusion.** La limite vaut $\boxed{2}$.`,
    r`**Étape 1 — Vérifier A.** 
La fonction $x\mapsto\int_0^x f(t)\,\mathrm{d}t$ est une primitive de $f$ qui s'annule en $0$, et c'est la seule d'après l'unicité (deux primitives diffèrent d'une constante). A est vraie.

**Étape 2 — Vérifier B et C.** 
- B : si $f$ est paire, alors $F(-x)=\int_0^{-x}f(t)\,\mathrm{d}t=-\int_0^x f(-u)\,\mathrm{d}u=-\int_0^x f(u)\,\mathrm{d}u=-F(x)$, donc $F$ est impaire. B est vraie.
- C : si $f$ est impaire, alors $F(-x)=-\int_0^x(-f(u))\,\mathrm{d}u=\int_0^x f(u)\,\mathrm{d}u=F(x)$, donc $F$ est paire. C est vraie.

**Étape 3 — Conclure sur D.** 
Si $f$ est impaire, $F$ est paire, et non impaire (sauf si $F=0$). D est donc l'affirmation fausse.

> **Conclusion.** La bonne réponse est la proposition D : « Si $f$ est impaire, alors $F$ est impaire. ».`,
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
  "tle-integration-p11-s2": [
    r`**Étape 1 — Énoncer la formule fondamentale.**
Si $f$ est continue sur $[a\,;\,b]$ et $F$ une primitive de $f$, alors $\int_a^b f(x)\,\mathrm{d}x=\Big[F(x)\Big]_a^b=F(b)-F(a)$.

**Étape 2 — Appliquer au cas proposé.**
On soustrait la valeur de la primitive à la borne inférieure de sa valeur à la borne supérieure : c'est $F(b)-F(a)$ qui convient.

**Étape 3 — Éliminer les distracteurs.**
A donne l'opposé (c'est $\int_b^a f$), C est une somme sans lien avec la formule, D utilise $F'$ au lieu de $F$. Seule B convient.

> **Conclusion.** La bonne réponse est la proposition B : « $F(b)-F(a)$ ».`,
    r`**Étape 1 — Trouver une primitive.**
Une primitive de $x\mapsto x$ sur $\mathbb{R}$ est $F(x)=\frac{x^2}{2}$.

**Étape 2 — Appliquer la formule.**
$$\int_0^1 x\,\mathrm{d}x=\Big[\frac{x^2}{2}\Big]_0^1=\frac{1^2}{2}-\frac{0^2}{2}=\frac12=0{,}5.$$

**Étape 3 — Vérifier.**
La fonction $x\mapsto x$ est positive sur $[0\,;\,1]$, donc l'intégrale doit être positive : c'est bien le cas. L'aire du triangle sous la droite $y=x$ entre $0$ et $1$ vaut $\frac12\times1\times1=0{,}5$.

> **Conclusion.** $\int_0^1 x\,\mathrm{d}x=\boxed{0.5}$.`,
    r`**Étape 1 — Écrire la formule.**
Soit $F$ une primitive de $f$. Alors $\int_2^2 f(x)\,\mathrm{d}x=F(2)-F(2)$.

**Étape 2 — Calculer.**
$F(2)-F(2)=0$. L'intégrale est donc nulle.

**Étape 3 — Interpréter.**
Intégrer de $2$ à $2$ revient à parcourir un intervalle de longueur nulle : l'aire sous la courbe est nulle. La réponse est « oui ».

> **Conclusion.** On a bien $\int_2^2 f(x)\,\mathrm{d}x=0$ : la réponse est « oui ».`,
    r`**Étape 1 — Justifier A et B.**
A : $\int_a^b f=-\int_b^a f$ par inversion des bornes : A est vraie. B : $\int_a^a f=F(a)-F(a)=0$ : B est vraie.

**Étape 2 — Justifier C.**
La variable d'intégration est muette : $\int_a^b f(x)\,\mathrm{d}x=\int_a^b f(t)\,\mathrm{d}t$. C est vraie.

**Étape 3 — Réfuter D.**
D affirme $\int_a^b f=\int_b^a f$, ce qui n'est vrai que si l'intégrale est nulle. En général $\int_b^a f=-\int_a^b f$. D est fausse.

> **Conclusion.** Les bonnes réponses sont les propositions A : « $\int_a^b f(x)\,\mathrm{d}x=-\int_b^a f(x)\,\mathrm{d}x$ », B : « $\int_a^a f(x)\,\mathrm{d}x=0$ » et C : « $\int_a^b f(x)\,\mathrm{d}x=\int_a^b f(t)\,\mathrm{d}t$ ».`,
    r`**Étape 1 — Primitive d'une constante.**
Une primitive de la fonction constante $x\mapsto4$ sur $\mathbb{R}$ est $F(x)=4x$, car la dérivée de $4x$ est bien $4$. Plus généralement, les primitives de $k$ sont $kx+C$.

**Étape 2 — Calculer.**
$$\int_1^2 4\,\mathrm{d}x=\Big[4x\Big]_1^2=4\times2-4\times1=8-4=4.$$

**Étape 3 — Interpréter et vérifier.**
Par linéarité, $\int_1^2 4\,\mathrm{d}x=4\int_1^2 1\,\mathrm{d}x=4\times(2-1)=4$. L'aire du rectangle de largeur $b-a=1$ et de hauteur $4$ vaut $4\times1=4$ : c'est cohérent avec le calcul.

> **Conclusion.** $\int_1^2 4\,\mathrm{d}x=\boxed{4}$.`,
    r`**Étape 1 — Trouver une primitive.**
La fonction $x\mapsto2x$ est de la forme $x\mapsto x^2$ dérivée : en effet $\left(x^2\right)'=2x$. Une primitive de $2x$ sur $\mathbb{R}$ est donc $F(x)=x^2$.

**Étape 2 — Calculer.**
$$\int_0^1 2x\,\mathrm{d}x=\Big[x^2\Big]_0^1=1^2-0^2=1.$$

**Étape 3 — Éliminer les distracteurs.**
$0$ est faux (la fonction est strictement positive sur $]0\,;\,1]$), $\frac12$ est l'intégrale de $x$ et non de $2x$, $2$ est la valeur de la fonction en $1$ et non l'intégrale. Seule la proposition C convient.

> **Conclusion.** La bonne réponse est la proposition C : « $1$ ».`,
    r`**Étape 1 — Trouver une primitive terme à terme.**
Une primitive de $3x^2$ est $x^3$, car $\left(x^3\right)'=3x^2$. Une primitive de la constante $1$ est $x$. Par linéarité, une primitive de $3x^2+1$ est donc $F(x)=x^3+x$.

**Étape 2 — Calculer.**
$$\int_0^1 (3x^2+1)\,\mathrm{d}x=\Big[x^3+x\Big]_0^1=(1^3+1)-(0^3+0)=2.$$

**Étape 3 — Vérifier.**
La fonction $3x^2+1$ est strictement positive sur $[0\,;\,1]$, l'intégrale est donc bien positive. On contrôle aussi en dérivant $x^3+x$ : on retrouve $3x^2+1$.

> **Conclusion.** $\int_0^1 (3x^2+1)\,\mathrm{d}x=\boxed{2}$.`,
    r`**Étape 1 — Rappeler la propriété de positivité.**
Si $f\ge0$ sur $[a\,;\,b]$ avec $a<b$, alors la courbe est au-dessus de l'axe des abscisses et $\int_a^b f(x)\,\mathrm{d}x\ge0$.

**Étape 2 — Appliquer à l'énoncé.**
La fonction $f$ est supposée continue et positive sur $[a\,;\,b]$ avec $a<b$ : la propriété s'applique directement.

**Étape 3 — Conclure.**
L'intégrale est bien positive ou nulle : la réponse est « oui ». Le cas d'égalité se produit lorsque $f$ est nulle sur tout l'intervalle.

> **Conclusion.** On a bien $\int_a^b f(x)\,\mathrm{d}x\ge0$ : la réponse est « oui ».`,
    r`**Étape 1 — Justifier A et B.**
A : l'intégrale est linéaire pour la somme : $\int_a^b (f+g)=\int_a^b f+\int_a^b g$ : A est vraie. B : pour tout réel $\lambda$, $\int_a^b \lambda f=\lambda\int_a^b f$ : B est vraie.

**Étape 2 — Justifier C.**
L'intégrale conserve l'ordre : si $f\le g$ sur $[a\,;\,b]$, alors $\int_a^b f\le\int_a^b g$. C est vraie.

**Étape 3 — Réfuter D.**
D énonce l'inégalité dans le mauvais sens : l'ordre est conservé et non inversé. D est fausse.

> **Conclusion.** Les bonnes réponses sont les propositions A : « $\int_a^b (f+g)(x)\,\mathrm{d}x=\int_a^b f(x)\,\mathrm{d}x+\int_a^b g(x)\,\mathrm{d}x$ », B : « $\int_a^b \lambda f(x)\,\mathrm{d}x=\lambda\int_a^b f(x)\,\mathrm{d}x$ » et C : « Si $f\le g$ sur $[a\,;\,b]$, alors $\int_a^b f(x)\,\mathrm{d}x\le\int_a^b g(x)\,\mathrm{d}x$ ».`,
    r`**Étape 1 — Trouver une primitive terme à terme.**
Une primitive de $2x$ est $x^2$ et une primitive de la constante $3$ est $3x$. Par linéarité, une primitive de $2x+3$ sur $\mathbb{R}$ est donc $F(x)=x^2+3x$.

**Étape 2 — Calculer.**
$$\int_0^1 (2x+3)\,\mathrm{d}x=\Big[x^2+3x\Big]_0^1=(1+3)-0=4.$$

**Étape 3 — Vérifier.**
$F'(x)=2x+3$ : la primitive est correcte. La fonction $2x+3$ est strictement positive sur $[0\,;\,1]$, l'intégrale vaut donc bien $4>0$, ce qui est cohérent avec la positivité.

> **Conclusion.** $\int_0^1 (2x+3)\,\mathrm{d}x=\boxed{4}$.`,
    r`**Étape 1 — Énoncer la relation de Chasles.**
Pour $f$ continue et tous réels $a$, $b$, $c$ : $\int_a^c f=\int_a^b f+\int_b^c f$.

**Étape 2 — Appliquer avec $a=0$, $b=2$, $c=5$.**
$$\int_0^5 f(x)\,\mathrm{d}x=\int_0^2 f(x)\,\mathrm{d}x+\int_2^5 f(x)\,\mathrm{d}x=3+4=7.$$

**Étape 3 — Éliminer les distracteurs.**
$1$ serait une différence, $12$ un produit, $-1$ une soustraction : aucun ne correspond à la relation de Chasles. Seule B convient.

> **Conclusion.** La bonne réponse est la proposition B : « $7$ ».`,
    r`**Étape 1 — Trouver une primitive.**
Sur $]0\,;\,+\infty[$, une primitive de $\frac1x$ est $\ln x$.

**Étape 2 — Calculer.**
$$\int_1^{\mathrm{e}} \frac{1}{x}\,\mathrm{d}x=\Big[\ln x\Big]_1^{\mathrm{e}}=\ln\mathrm{e}-\ln1=1-0=1.$$

**Étape 3 — Vérifier.**
La fonction est positive sur $[1\,;\,\mathrm{e}]$, l'intégrale est positive. On retrouve aussi l'aire sous l'hyperbole entre $1$ et $\mathrm{e}$, égale à $1$ unité d'aire.

> **Conclusion.** $\int_1^{\mathrm{e}} \frac{1}{x}\,\mathrm{d}x=\boxed{1}$.`,
    r`**Étape 1 — Justifier A et C.**
A : si $m\le f\le M$, l'inégalité de la moyenne donne $m(b-a)\le\int_a^b f\le M(b-a)$ : A est vraie. C : l'intégrale conserve l'ordre, donc $f\le g$ entraîne $\int_a^b f\le\int_a^b g$ : C est vraie.

**Étape 2 — Justifier B.**
B est l'inégalité triangulaire pour les intégrales : $\lvert\int_a^b f\rvert\le\int_a^b\lvert f\rvert$. B est vraie.

**Étape 3 — Réfuter D.**
L'intégrale d'un produit n'est pas le produit des intégrales. Par exemple avec $f(x)=g(x)=x$ sur $[0\,;\,1]$ : $\int_0^1 x^2\,\mathrm{d}x=\frac13$ alors que $(\int_0^1 x\,\mathrm{d}x)^2=\frac14$. D est fausse.

> **Conclusion.** Les bonnes réponses sont les propositions A : « Si $m\le f\le M$ sur $[a\,;\,b]$, alors $m(b-a)\le\int_a^b f(x)\,\mathrm{d}x\le M(b-a)$ », B : « $\left\lvert\int_a^b f(x)\,\mathrm{d}x\right\rvert\le\int_a^b \lvert f(x)\rvert\,\mathrm{d}x$ » et C : « Si $f\le g$ sur $[a\,;\,b]$, alors $\int_a^b f(x)\,\mathrm{d}x\le\int_a^b g(x)\,\mathrm{d}x$ ».`,
    r`**Étape 1 — Rappeler la règle d'inversion des bornes.**
Pour $f$ continue, $\int_b^a f(x)\,\mathrm{d}x=-\int_a^b f(x)\,\mathrm{d}x$.

**Étape 2 — Comparer avec l'égalité proposée.**
L'égalité $\int_a^b f=\int_b^a f$ n'est vraie que si $\int_a^b f=0$, ce qui n'est pas général. Par exemple avec $f(x)=1$, $a=0$, $b=1$ : $\int_0^1 1\,\mathrm{d}x=1$ alors que $\int_1^0 1\,\mathrm{d}x=-1$.

**Étape 3 — Conclure.**
L'égalité n'est pas toujours vraie : la réponse est « non ».

> **Conclusion.** L'égalité $\int_a^b f(x)\,\mathrm{d}x=\int_b^a f(x)\,\mathrm{d}x$ est fausse en général : la réponse est « non ».`,
    r`**Étape 1 — Trouver une primitive.**
Sur $]0\,;\,+\infty[$, une primitive de $\frac{1}{x^2}$ est $-\frac{1}{x}$.

**Étape 2 — Calculer.**
$$\int_1^2 \frac{1}{x^2}\,\mathrm{d}x=\Big[-\frac{1}{x}\Big]_1^2=-\frac12-\left(-1\right)=-\frac12+1=\frac12=0{,}5.$$

**Étape 3 — Vérifier.**
La fonction est positive sur $[1\,;\,2]$, l'intégrale est positive. Le résultat $\frac12$ est cohérent.

> **Conclusion.** $\int_1^2 \frac{1}{x^2}\,\mathrm{d}x=\boxed{0.5}$.`,
    r`**Étape 1 — Appliquer l'inégalité de la moyenne.**
Pour $a<b$ et $m\le f\le M$ sur $[a\,;\,b]$ : $m(b-a)\le\int_a^b f(x)\,\mathrm{d}x\le M(b-a)$.

**Étape 2 — Calculer les bornes.**
Ici $a=0$, $b=3$, $m=-2$, $M=5$ : $m(b-a)=-2\times3=-6$ et $M(b-a)=5\times3=15$. Donc $-6\le I\le15$.

**Étape 3 — Éliminer les distracteurs.**
B oublie de multiplier par la largeur $b-a=3$ ; C inverse les bornes ; D suppose $f\ge0$ à tort. Seule A convient.

> **Conclusion.** La bonne réponse est la proposition A : « $-6\le I\le15$ ».`,
    r`**Étape 1 — Trouver une primitive.**
Une primitive de $(x+1)^2$ est $F(x)=\frac{(x+1)^3}{3}$, car $F'(x)=\frac{3(x+1)^2}{3}=(x+1)^2$.

**Étape 2 — Calculer.**
$$\int_0^1 (x+1)^2\,\mathrm{d}x=\Big[\frac{(x+1)^3}{3}\Big]_0^1=\frac{2^3}{3}-\frac{1^3}{3}=\frac83-\frac13=\frac73.$$

**Étape 3 — Vérifier autrement.**
En développant : $(x+1)^2=x^2+2x+1$, d'où $\int_0^1 (x^2+2x+1)\,\mathrm{d}x=\frac13+1+1=\frac73$. Les deux méthodes concordent.

> **Conclusion.** $\int_0^1 (x+1)^2\,\mathrm{d}x=\boxed{\frac{7}{3}}$.`,
    r`**Étape 1 — Justifier A et B.**
A : c'est l'inégalité triangulaire pour les intégrales : A est vraie. B : l'intégrale d'une fonction positive sur $[a\,;\,b]$ avec $a<b$ est positive : B est vraie.

**Étape 2 — Justifier C.**
Par définition, si $F$ est une primitive de $f$ sur $[a\,;\,b]$, alors $\int_a^b f(x)\,\mathrm{d}x=F(b)-F(a)$ : C est vraie.

**Étape 3 — Réfuter D.**
D donne $F(a)-F(b)$, qui est l'opposé du bon résultat (c'est $\int_b^a f$). D est fausse.

> **Conclusion.** Les bonnes réponses sont les propositions A : « $\left\lvert\int_a^b f(x)\,\mathrm{d}x\right\rvert\le\int_a^b \lvert f(x)\rvert\,\mathrm{d}x$ », B : « Si $f\ge0$ sur $[a\,;\,b]$, alors $\int_a^b f(x)\,\mathrm{d}x\ge0$ » et C : « $\int_a^b f(x)\,\mathrm{d}x=F(b)-F(a)$ ».`,
    r`**Étape 1 — Utiliser la positivité.**
Si $f\le0$ sur $[a\,;\,b]$, alors $-f\ge0$, donc $\int_a^b (-f)(x)\,\mathrm{d}x\ge0$.

**Étape 2 — Exploiter la linéarité.**
On en déduit $-\int_a^b f(x)\,\mathrm{d}x\ge0$, c'est-à-dire $\int_a^b f(x)\,\mathrm{d}x\le0$.

**Étape 3 — Conclure.**
La réponse est « oui » : la courbe étant sous l'axe des abscisses, l'intégrale est négative ou nulle.

> **Conclusion.** On a bien $\int_a^b f(x)\,\mathrm{d}x\le0$ : la réponse est « oui ».`,
    r`**Étape 1 — Trouver une primitive.**
Une primitive de $2x$ est $x^2$ et une primitive de la constante $1$ est $x$. Par linéarité, une primitive de $2x+1$ sur $\mathbb{R}$ est donc $F(x)=x^2+x$.

**Étape 2 — Calculer.**
$$\int_1^2 (2x+1)\,\mathrm{d}x=\Big[x^2+x\Big]_1^2=(4+2)-(1+1)=6-2=4.$$

**Étape 3 — Éliminer les distracteurs.**
$2$ est la largeur de l'intervalle, $3$ la valeur de la fonction en $1$, $5$ une somme incorrecte des bornes. Seule la valeur $4$ correspond au calcul.

> **Conclusion.** La bonne réponse est la proposition D : « $4$ ».`,
  ],
  "tle-integration-p11-s3": [
    r`**Étape 1 — Rappeler le théorème.**
Si $f$ est continue sur un intervalle $I$ et $a\in I$, alors la fonction $F:x\mapsto\int_a^x f(t)\,\mathrm{d}t$ est dérivable sur $I$ et $F'(x)=f(x)$ pour tout $x\in I$.

**Étape 2 — Appliquer au cas proposé.**
La dérivée de $F$ est donc obtenue en remplaçant la variable muette $t$ par la borne $x$ dans $f$ : on obtient $f(x)$.

**Étape 3 — Éliminer les distracteurs.**
A donnerait la dérivée de $f$ et non $f$ elle-même, C ferait apparaître une constante parasite $f(a)$, D confond la dérivée avec la valeur de l'intégrale en $a$, qui vaut $0$. Seule B convient.

> **Conclusion.** La bonne réponse est la proposition B : « $f(x)$ ».`,
    r`**Étape 1 — Dériver l'intégrale à borne variable.**
Par le théorème liant dérivation et intégration, $F'(x)=f(x)$ où $f(t)=t^2$. Donc $F'(x)=x^2$ pour tout réel $x$.

**Étape 2 — Évaluer en $2$.**
On remplace $x$ par $2$ : $F'(2)=2^2=4$.

**Étape 3 — Vérifier par un calcul direct.**
Une primitive de $t^2$ est $\frac{t^3}{3}$, donc $F(x)=\frac{x^3}{3}$ et $F'(x)=x^2$. En $x=2$, on retrouve bien $4$.

> **Conclusion.** $F'(2)=\boxed{4}$.`,
    r`**Étape 1 — Évaluer l'intégrale en la borne $a$.**
On a $F(a)=\int_a^a f(t)\,\mathrm{d}t$. Or l'intégrale d'une fonction sur un intervalle de longueur nulle est nulle : $\int_a^a f(t)\,\mathrm{d}t=F_0(a)-F_0(a)=0$ pour toute primitive $F_0$ de $f$.

**Étape 2 — Interpréter.**
La fonction $F$ est donc la primitive de $f$ qui prend la valeur $0$ en $x=a$ : sa courbe passe par le point $(a\,;\,0)$.

**Étape 3 — Conclure.**
On a bien $F(a)=0$ : la réponse est « oui ». C'est cette propriété qui permet de dire que $x\mapsto\int_a^x f(t)\,\mathrm{d}t$ est l'unique primitive de $f$ nulle en $a$.

> **Conclusion.** On a bien $F(a)=\int_a^a f(t)\,\mathrm{d}t=0$ : la réponse est « oui ».`,
    r`**Étape 1 — Justifier A et B.**
A : le théorème du cours affirme que $F:x\mapsto\int_a^x f(t)\,\mathrm{d}t$ est une primitive de $f$ sur $I$ : A est vraie. B : $F(a)=\int_a^a f(t)\,\mathrm{d}t=0$ : B est vraie.

**Étape 2 — Justifier C.**
Si $G$ est une primitive de $f$ sur $I$, alors $G=F+C$ pour une certaine constante $C$. La condition $G(a)=0$ donne $F(a)+C=0$, soit $C=-F(a)=0$. Ainsi $G=F$ : C est vraie.

**Étape 3 — Réfuter D.**
On a $F'(x)=f(x)$ et non $f'(x)$ : D confond la fonction $f$ avec sa dérivée. D est fausse.

> **Conclusion.** Les bonnes réponses sont les propositions A : « $F$ est une primitive de $f$ sur $I$. », B : « $F(a)=0$. » et C : « $F$ est l'unique primitive de $f$ sur $I$ qui s'annule en $a$. ».`,
    r`**Étape 1 — Dériver l'intégrale à borne variable.**
Ici la fonction intégrée est $f(t)=2t+1$, qui est continue sur $\mathbb{R}$. Le théorème du cours donne donc $F'(x)=f(x)=2x+1$ pour tout réel $x$.

**Étape 2 — Évaluer en $3$.**
On remplace $x$ par $3$ : $F'(3)=2\times3+1=6+1=7$.

**Étape 3 — Vérifier par un calcul direct.**
$F(x)=\int_0^x (2t+1)\,\mathrm{d}t=\Big[t^2+t\Big]_0^x=x^2+x$, dont la dérivée est $2x+1$. En $x=3$, on obtient $9+3=12$ pour $F(3)$ et $2\times3+1=7$ pour $F'(3)$. Les deux méthodes concordent.

> **Conclusion.** $F'(3)=\boxed{7}$.`,
    r`**Étape 1 — Dériver l'intégrale à borne variable.**
La fonction $f(t)=t^2+1$ est continue sur $\mathbb{R}$. Le théorème du cours donne donc $F'(x)=f(x)=x^2+1$ pour tout réel $x$.

**Étape 2 — Évaluer en $1$.**
On remplace $x$ par $1$ : $F'(1)=1^2+1=1+1=2$.

**Étape 3 — Éliminer les distracteurs.**
$0$ serait la valeur de $F'$ en $0$ ; $1$ oublie le terme constant $+1$ ; $3$ est la valeur de $x^2+1$ en $x=\sqrt2$, ou une erreur de calcul. Seule la valeur $2$ convient, donc la proposition C.

> **Conclusion.** La bonne réponse est la proposition C : « $2$ ».`,
    r`**Étape 1 — Dériver l'intégrale à borne variable.**
La fonction $t\mapsto\mathrm{e}^t$ est continue sur $\mathbb{R}$. Le théorème donne $F'(x)=\mathrm{e}^x$ pour tout réel $x$.

**Étape 2 — Évaluer en $0$.**
$F'(0)=\mathrm{e}^0=1$.

**Étape 3 — Vérifier par un calcul direct.**
On a $F(x)=\int_0^x \mathrm{e}^t\,\mathrm{d}t=\mathrm{e}^x-\mathrm{e}^0=\mathrm{e}^x-1$, donc $F'(x)=\mathrm{e}^x$ et $F'(0)=1$. Les deux méthodes concordent.

> **Conclusion.** $F'(0)=\boxed{1}$.`,
    r`**Étape 1 — Rappeler le bon lien.**
Le théorème fondamental donne $F'(x)=f(x)$ : la dérivée de l'intégrale à borne variable redonne la fonction $f$ elle-même, et non sa dérivée.

**Étape 2 — Chercher un contre-exemple.**
Prenons $f(t)=t$, continue sur $\mathbb{R}$. Alors $F(x)=\int_0^x t\,\mathrm{d}t=\frac{x^2}{2}$, donc $F'(x)=x=f(x)$. Or $f'(x)=1$. Ainsi $F'(x)\ne f'(x)$.

**Étape 3 — Conclure.**
L'égalité $F'=f'$ est fausse en général : la réponse est « non ». On a toujours $F'=f$.

> **Conclusion.** On a $F'(x)=f(x)$ et non $f'(x)$ : la réponse est « non ».`,
    r`**Étape 1 — Justifier A, B et C.**
A est la formule générale de dérivation d'une intégrale dont les deux bornes dépendent de $x$. Si $u(x)=a$ est constant, alors $u'(x)=0$ et il reste $v'(x)f(v(x))$ : B est vraie. Si $v(x)=b$ est constant, alors $v'(x)=0$ et il reste $-u'(x)f(u(x))$ : C est vraie.

**Étape 2 — Réfuter D.**
Dans la formule générale, il faut multiplier $f(v(x))$ par $v'(x)$ et $f(u(x))$ par $u'(x)$, avec un signe moins. D oublie ces dérivées et le signe. D est fausse.

**Étape 3 — Contrôler sur un exemple.**
Avec $f(t)=1$, $u(x)=x$ et $v(x)=2x$, on a $\int_x^{2x} 1\,\mathrm{d}t=x$, de dérivée $1$ ; la formule donne $2\times1-1\times1=1$. Cohérent.

> **Conclusion.** Les bonnes réponses sont les propositions A : « $\frac{\mathrm{d}}{\mathrm{d}x}\int_{u(x)}^{v(x)} f(t)\,\mathrm{d}t=v'(x)f(v(x))-u'(x)f(u(x))$ », B : « Si $u(x)=a$ est constant, alors $\frac{\mathrm{d}}{\mathrm{d}x}\int_a^{v(x)} f(t)\,\mathrm{d}t=v'(x)f(v(x))$ » et C : « Si $v(x)=b$ est constant, alors $\frac{\mathrm{d}}{\mathrm{d}x}\int_{u(x)}^{b} f(t)\,\mathrm{d}t=-u'(x)f(u(x))$ ».`,
    r`**Étape 1 — Dériver l'intégrale à borne variable.**
La fonction $f(t)=t^2+2t$ est continue sur $\mathbb{R}$. Donc $F'(x)=f(x)=x^2+2x$ pour tout réel $x$.

**Étape 2 — Évaluer en $1$.**
$F'(1)=1^2+2\times1=1+2=3$.

**Étape 3 — Vérifier par un calcul direct.**
$F(x)=\int_0^x (t^2+2t)\,\mathrm{d}t=\Big[\frac{t^3}{3}+t^2\Big]_0^x=\frac{x^3}{3}+x^2$, dont la dérivée est $x^2+2x$. En $x=1$, on retrouve $3$.

> **Conclusion.** $F'(1)=\boxed{3}$.`,
    r`**Étape 1 — Identifier les bornes.**
Ici la borne inférieure est le constante $u(x)=0$ et la borne supérieure est $v(x)=x^2$. On a $u'(x)=0$, $v'(x)=2x$ et $f(t)=\mathrm{e}^t$.

**Étape 2 — Appliquer la formule générale.**
$$\frac{\mathrm{d}}{\mathrm{d}x}\int_{u(x)}^{v(x)} f(t)\,\mathrm{d}t=v'(x)f(v(x))-u'(x)f(u(x))=2x\,\mathrm{e}^{x^2}-0=2x\mathrm{e}^{x^2}.$$

**Étape 3 — Éliminer les distracteurs.**
B oublie le facteur $v'(x)=2x$ ; C remplace $v(x)=x^2$ par $x$ dans l'exposant ; D confond $\mathrm{e}^{x^2}$ avec $\mathrm{e}^{2x}$. Seule A convient.

> **Conclusion.** La bonne réponse est la proposition A : « $2x\mathrm{e}^{x^2}$ ».`,
    r`**Étape 1 — Identifier les bornes.**
La borne inférieure est $u(x)=1$ (constante) et la borne supérieure est $v(x)=x^2$, de dérivée $v'(x)=2x$. La fonction intégrée est $f(t)=\frac1t$.

**Étape 2 — Appliquer la formule générale.**
$$F'(x)=v'(x)f(v(x))-u'(x)f(u(x))=2x\times\frac{1}{x^2}-0=\frac{2}{x}.$$

**Étape 3 — Évaluer en $2$ et vérifier.**
$F'(2)=\frac22=1$. On peut aussi calculer directement : $F(x)=\ln(x^2)=2\ln x$ pour $x>0$, donc $F'(x)=\frac2x$. Cohérent.

> **Conclusion.** $F'(2)=\boxed{1}$.`,
    r`**Étape 1 — Justifier A, B et C.**
A : le théorème du cours dit que $x\mapsto\int_0^x f(t)\,\mathrm{d}t$ est la primitive de $f$ qui s'annule en $0$ : A est vraie. B : c'est la définition même de cette primitive : B est vraie. C : $F'=f$ et $f>0$ sur $\mathbb{R}$, donc $F$ est strictement croissante sur $\mathbb{R}$ : C est vraie.

**Étape 2 — Réfuter D.**
$F(0)=\int_0^0 f(t)\,\mathrm{d}t=0$, alors que $f(0)>0$ puisque $f$ est strictement positive. Ainsi $F(0)\ne f(0)$. D est fausse.

**Étape 3 — Conclure.**
Seules les affirmations A, B et C sont vraies.

> **Conclusion.** Les bonnes réponses sont les propositions A : « $F$ est la primitive de $f$ sur $\mathbb{R}$ qui s'annule en $0$. », B : « $F'(x)=f(x)$ pour tout réel $x$. » et C : « $F$ est strictement croissante sur $\mathbb{R}$. ».`,
    r`**Étape 1 — Identifier la borne variable.**
La borne inférieure est $u(x)=0$ (constante) et la borne supérieure est $v(x)=x^2$, de dérivée $v'(x)=2x$.

**Étape 2 — Appliquer la formule.**
Comme $u'(x)=0$, la formule générale donne $F'(x)=v'(x)f(v(x))=2x\,f(x^2)$ pour tout réel $x$.

**Étape 3 — Conclure et vérifier.**
La réponse est « oui ». Contrôle sur $f(t)=t$ : $F(x)=\int_0^{x^2} t\,\mathrm{d}t=\frac{x^4}{2}$, donc $F'(x)=2x^3$, ce que donne bien $2x\times f(x^2)=2x\times x^2=2x^3$.

> **Conclusion.** On a bien $F'(x)=2x\,f(x^2)$ : la réponse est « oui ».`,
    r`**Étape 1 — Identifier les bornes.**
La borne inférieure est $u(x)=0$ et la borne supérieure est $v(x)=x^3$, de dérivée $v'(x)=3x^2$. La fonction intégrée est $f(t)=t^2$.

**Étape 2 — Appliquer la formule générale.**
$$F'(x)=v'(x)f(v(x))-0=3x^2\times\left(x^3\right)^2=3x^2\times x^6=3x^8.$$

**Étape 3 — Évaluer en $1$ et vérifier.**
$F'(1)=3\times1^8=3$. Calcul direct : $F(x)=\Big[\frac{t^3}{3}\Big]_0^{x^3}=\frac{x^9}{3}$, donc $F'(x)=3x^8$. On retrouve bien $3$ en $x=1$.

> **Conclusion.** $F'(1)=\boxed{3}$.`,
    r`**Étape 1 — Identifier les deux bornes.**
Ici $u(x)=x$ et $v(x)=2x$. Leurs dérivées sont $u'(x)=1$ et $v'(x)=2$. La fonction intégrée est $f(t)=t^2$.

**Étape 2 — Appliquer la formule générale.**
$$F'(x)=v'(x)f(v(x))-u'(x)f(u(x))=2\times(2x)^2-1\times x^2=8x^2-x^2=7x^2.$$

**Étape 3 — Évaluer en $1$ et vérifier.**
$F'(1)=7\times1^2=7$. Calcul direct : $F(x)=\Big[\frac{t^3}{3}\Big]_x^{2x}=\frac{8x^3-x^3}{3}=\frac{7x^3}{3}$, dont la dérivée est $7x^2$. Seule la proposition D convient.

> **Conclusion.** La bonne réponse est la proposition D : « $7$ ».`,
    r`**Étape 1 — Identifier les bornes.**
La borne inférieure est $u(x)=1$ et la borne supérieure est $v(x)=x^2$, de dérivée $v'(x)=2x$. La fonction intégrée est $f(t)=t+1$.

**Étape 2 — Appliquer la formule générale.**
$$F'(x)=v'(x)f(v(x))-0=2x\times(x^2+1)=2x(x^2+1).$$

**Étape 3 — Évaluer en $2$ et vérifier.**
$F'(2)=2\times2\times(2^2+1)=4\times5=20$. Calcul direct : $F(x)=\Big[\frac{t^2}{2}+t\Big]_1^{x^2}=\frac{x^4}{2}+x^2-\frac32$, donc $F'(x)=2x^3+2x=2x(x^2+1)$. Cohérent.

> **Conclusion.** $F'(2)=\boxed{20}$.`,
    r`**Étape 1 — Justifier A et B.**
A : avec $u(x)=0$ et $v(x)=x^2$, la formule générale donne $F'(x)=2x\,f(x^2)$ : A est vraie. B : $F(0)=\int_0^0 f(t)\,\mathrm{d}t=0$ : B est vraie.

**Étape 2 — Justifier C.**
D'après A, $F'(x)=2x\,f(x^2)$. En $x=0$, on obtient $F'(0)=2\times0\times f(0)=0$, quelle que soit la valeur de $f(0)$ : C est vraie.

**Étape 3 — Réfuter D.**
D omet le facteur $v'(x)=2x$ : la dérivée de $F$ est $2x\,f(x^2)$ et non $f(x^2)$. D est fausse.

> **Conclusion.** Les bonnes réponses sont les propositions A : « $F'(x)=2x\,f(x^2)$ pour tout réel $x$. », B : « $F(0)=0$. » et C : « $F'(0)=0$ pour toute fonction $f$ continue. ».`,
    r`**Étape 1 — Montrer que $F$ est une primitive de $f$ nulle en $a$.**
Par le théorème du cours, $F$ est dérivable sur $I$ et $F'(x)=f(x)$ pour tout $x\in I$ : $F$ est une primitive de $f$. De plus $F(a)=\int_a^a f(t)\,\mathrm{d}t=0$.

**Étape 2 — Montrer l'unicité.**
Soit $G$ une autre primitive de $f$ sur $I$ telle que $G(a)=0$. Deux primitives de $f$ sur un intervalle diffèrent d'une constante : $G=F+C$. Alors $0=G(a)=F(a)+C=0+C$, donc $C=0$ et $G=F$.

**Étape 3 — Conclure.**
La fonction $F$ est bien l'unique primitive de $f$ qui s'annule en $a$ : la réponse est « oui ».

> **Conclusion.** La fonction $F(x)=\int_a^x f(t)\,\mathrm{d}t$ est l'unique primitive de $f$ nulle en $a$ : la réponse est « oui ».`,
    r`**Étape 1 — Dériver l'intégrale à borne variable.**
La fonction $f(t)=\frac1t$ est continue sur $]0\,;\,+\infty[$. Pour $x>0$, le théorème donne $F'(x)=f(x)=\frac1x$.

**Étape 2 — Vérifier par un calcul direct.**
On sait que $\int_1^x \frac{1}{t}\,\mathrm{d}t=\ln x-\ln1=\ln x$. La dérivée de $\ln x$ sur $]0\,;\,+\infty[$ est bien $\frac1x$.

**Étape 3 — Éliminer les distracteurs.**
B confond $F$ et $F'$ ; C est la dérivée de $\frac1x$ ; D soustrait la valeur en la borne inférieure $1$, ce qui n'a pas de sens ici. Seule A convient.

> **Conclusion.** La bonne réponse est la proposition A : « $\frac1x$ ».`,
  ],
  "tle-integration-p11-s4": [
    r`**Étape 1 — Rappeler la formule de l'aire sous une courbe.**
Lorsque $f$ est continue et positive sur $[a\,;\,b]$, le domaine situé sous la courbe, au-dessus de l'axe des abscisses et entre les droites $x=a$ et $x=b$ a pour aire $\int_a^b f(x)\,\mathrm{d}x$ unités d'aire.

**Étape 2 — Identifier la proposition correcte.**
L'aire est donc exactement l'intégrale de $f$ sur $[a\,;\,b]$ : la proposition A est la bonne.

**Étape 3 — Éliminer les distracteurs.**
B est l'opposé (valable quand $f\le0$), C est une variation de $f$ et non une aire, D ajoute $1$ à la fonction, ce qui modifie le domaine. Seule A convient.

> **Conclusion.** La bonne réponse est la proposition A : « $\int_a^b f(x)\,\mathrm{d}x$ ».`,
    r`**Étape 1 — Énoncer la formule de la valeur moyenne.**
Pour $f$ continue sur $[a\,;\,b]$ avec $a<b$, la valeur moyenne vaut $\mu=\frac{1}{b-a}\int_a^b f(x)\,\mathrm{d}x$. Ici $a=0$, $b=2$ et $f(x)=x$.

**Étape 2 — Calculer l'intégrale.**
$$\int_0^2 x\,\mathrm{d}x=\Big[\frac{x^2}{2}\Big]_0^2=\frac{2^2}{2}-\frac{0^2}{2}=2.$$

**Étape 3 — Diviser par la largeur de l'intervalle.**
La largeur est $b-a=2-0=2$, donc $\mu=\frac{2}{2}=1$. Sur $[0\,;\,2]$, la fonction $x\mapsto x$ prend des valeurs de $0$ à $2$, une moyenne de $1$ est cohérente.

> **Conclusion.** La valeur moyenne vaut $\boxed{1}$.`,
    r`**Étape 1 — Se ramener à une fonction positive.**
Si $f\le0$ sur $[a\,;\,b]$, alors $-f\ge0$ sur $[a\,;\,b]$. La courbe de $f$ est sous l'axe des abscisses ; l'aire du domaine entre la courbe et l'axe est celle du domaine sous la courbe de $-f$.

**Étape 2 — Appliquer la formule.**
D'après le cours, cette aire vaut $\int_a^b (-f)(x)\,\mathrm{d}x$. Par linéarité, $\int_a^b (-f)(x)\,\mathrm{d}x=-\int_a^b f(x)\,\mathrm{d}x$.

**Étape 3 — Conclure.**
L'aire vaut bien $-\int_a^b f(x)\,\mathrm{d}x$ : la réponse est « oui ». Comme $f\le0$, l'intégrale est négative et son opposé est positif.

> **Conclusion.** L'aire entre la courbe de $f$ et l'axe des abscisses vaut $-\int_a^b f(x)\,\mathrm{d}x$ : la réponse est « oui ».`,
    r`**Étape 1 — Justifier A et B.**
A : si $f\ge0$, l'aire sous la courbe vaut $\int_a^b f(x)\,\mathrm{d}x$ : A est vraie. B : si $f\le0$, la courbe est sous l'axe et l'aire vaut $-\int_a^b f(x)\,\mathrm{d}x$ : B est vraie.

**Étape 2 — Justifier C.**
Si $f\le g$, la courbe de $g$ est au-dessus de celle de $f$. L'aire entre les deux courbes est l'intégrale de la différence $g-f$, soit $\int_a^b (g(x)-f(x))\,\mathrm{d}x$ : C est vraie.

**Étape 3 — Réfuter D.**
D additionne $g$ et $f$ au lieu de les soustraire : si $f=g$, on obtiendrait $\int_a^b 2f$ au lieu de $0$. D est fausse.

> **Conclusion.** Les bonnes réponses sont les propositions A : « Si $f\ge0$ sur $[a\,;\,b]$, l'aire sous la courbe de $f$ vaut $\int_a^b f(x)\,\mathrm{d}x$ u.a. », B : « Si $f\le0$ sur $[a\,;\,b]$, l'aire entre la courbe de $f$ et l'axe des abscisses vaut $-\int_a^b f(x)\,\mathrm{d}x$ u.a. » et C : « L'aire du domaine compris entre les courbes de $f$ et de $g$ vaut $\int_a^b (g(x)-f(x))\,\mathrm{d}x$ u.a. ».`,
    r`**Étape 1 — Énoncer la formule.**
La valeur moyenne de $f$ sur $[a\,;\,b]$ est $\mu=\frac{1}{b-a}\int_a^b f(x)\,\mathrm{d}x$. Ici $a=1$, $b=4$ et $f(x)=3$.

**Étape 2 — Calculer l'intégrale.**
$$\int_1^4 3\,\mathrm{d}x=\Big[3x\Big]_1^4=3\times4-3\times1=12-3=9.$$

**Étape 3 — Diviser par la largeur.**
La largeur vaut $b-a=4-1=3$, donc $\mu=\frac{9}{3}=3$. C'est logique : la valeur moyenne d'une fonction constante sur un intervalle est cette constante elle-même.

> **Conclusion.** La valeur moyenne vaut $\boxed{3}$.`,
    r`**Étape 1 — Vérifier la positivité.**
Sur $[0\,;\,1]$, la fonction $f(x)=x$ est positive. L'aire sous la droite $y=x$ entre $0$ et $1$ vaut donc $\int_0^1 x\,\mathrm{d}x$.

**Étape 2 — Calculer.**
$$\int_0^1 x\,\mathrm{d}x=\Big[\frac{x^2}{2}\Big]_0^1=\frac{1^2}{2}-\frac{0^2}{2}=\frac12.$$

**Étape 3 — Éliminer les distracteurs.**
$1$ serait l'aire du carré unité, $2$ le double de l'aire, $\frac14$ une erreur de coefficient. L'aire du triangle de base $1$ et de hauteur $1$ vaut bien $\frac12$. Seule la proposition B convient.

> **Conclusion.** La bonne réponse est la proposition B : « $\frac12$ ».`,
    r`**Étape 1 — Énoncer la formule.**
Pour $f$ continue sur $[a\,;\,b]$, la valeur moyenne est $\mu=\frac{1}{b-a}\int_a^b f(x)\,\mathrm{d}x$. Ici $a=0$, $b=3$ et $f(x)=x^2$.

**Étape 2 — Calculer l'intégrale.**
$$\int_0^3 x^2\,\mathrm{d}x=\Big[\frac{x^3}{3}\Big]_0^3=\frac{3^3}{3}-\frac{0^3}{3}=\frac{27}{3}=9.$$

**Étape 3 — Diviser par la largeur.**
La largeur vaut $b-a=3-0=3$, donc $\mu=\frac{9}{3}=3$. Entre $0$ et $9$, la fonction $x^2$ prend des valeurs très étalées ; une moyenne de $3$ est plausible.

> **Conclusion.** La valeur moyenne vaut $\boxed{3}$.`,
    r`**Étape 1 — Énoncer le théorème de la moyenne.**
Si $f$ est continue sur $[a\,;\,b]$ avec $a<b$, alors il existe au moins un réel $c\in[a\,;\,b]$ tel que $f(c)=\mu$, où $\mu=\frac{1}{b-a}\int_a^b f(x)\,\mathrm{d}x$.

**Étape 2 — Appliquer à l'énoncé.**
La fonction $f$ est supposée continue sur $[a\,;\,b]$ : les hypothèses du théorème sont réunies. Il existe donc bien un réel $c$ dans $[a\,;\,b]$ tel que $f(c)=\mu$.

**Étape 3 — Conclure.**
La réponse est « oui ». Géométriquement, la droite d'ordonnée $\mu$ coupe la courbe de $f$ en au moins un point d'abscisse $c\in[a\,;\,b]$.

> **Conclusion.** Il existe bien $c\in[a\,;\,b]$ tel que $f(c)=\mu$ : la réponse est « oui ».`,
    r`**Étape 1 — Justifier A.**
La valeur moyenne de $f$ sur $[a\,;\,b]$ est par définition $\mu=\frac{1}{b-a}\int_a^b f(x)\,\mathrm{d}x$ : A est vraie.

**Étape 2 — Justifier B et C.**
B : c'est le théorème de la moyenne, qui s'applique car $f$ est continue sur $[a\,;\,b]$ : B est vraie. C : si $f\ge0$, alors $\int_a^b f\ge0$ et comme $b-a>0$, $\mu\ge0$ : C est vraie.

**Étape 3 — Réfuter D.**
D omet la division par $b-a$. Par exemple pour $f(x)=1$ sur $[0\,;\,2]$, $\mu=1$ alors que $\int_0^2 1\,\mathrm{d}x=2$. D est fausse.

> **Conclusion.** Les bonnes réponses sont les propositions A : « $\mu=\frac{1}{b-a}\int_a^b f(x)\,\mathrm{d}x$ », B : « Il existe $c\in[a\,;\,b]$ tel que $f(c)=\mu$. » et C : « Si $f\ge0$ sur $[a\,;\,b]$, alors $\mu\ge0$. ».`,
    r`**Étape 1 — Vérifier la positivité.**
Sur $[0\,;\,2]$, la fonction $f(x)=x$ est positive. L'aire sous la droite $y=x$, au-dessus de l'axe des abscisses, pour $x\in[0\,;\,2]$, vaut donc $\int_0^2 x\,\mathrm{d}x$.

**Étape 2 — Calculer.**
$$\int_0^2 x\,\mathrm{d}x=\Big[\frac{x^2}{2}\Big]_0^2=\frac{2^2}{2}-\frac{0^2}{2}=\frac42=2.$$

**Étape 3 — Vérifier géométriquement.**
Le domaine est un triangle rectangle de base $2$ et de hauteur $2$ : son aire vaut $\frac12\times2\times2=2$. Le calcul par l'intégrale donne le même résultat.

> **Conclusion.** L'aire cherchée vaut $\boxed{2}$.`,
    r`**Étape 1 — Étudier le signe de $f$.**
On a $f(x)=x-1$. Sur $[0\,;\,1]$, $f(x)\le0$ ; sur $[1\,;\,2]$, $f(x)\ge0$. L'aire totale est la somme des aires des deux parties, séparées par le point d'intersection avec l'axe des abscisses en $x=1$.

**Étape 2 — Calculer chaque aire.**
Sur $[0\,;\,1]$ : $\int_0^1 (1-x)\,\mathrm{d}x=\Big[x-\frac{x^2}{2}\Big]_0^1=\frac12$. Sur $[1\,;\,2]$ : $\int_1^2 (x-1)\,\mathrm{d}x=\Big[\frac{x^2}{2}-x\Big]_1^2=\frac12$. L'aire totale vaut $\frac12+\frac12=1$.

**Étape 3 — Éliminer les distracteurs.**
$0$ est la valeur de $\int_0^2 (x-1)\,\mathrm{d}x$, pas l'aire ; $\frac12$ est l'aire d'une seule partie ; $2$ serait l'aire du rectangle englobant. Seule la proposition C convient.

> **Conclusion.** La bonne réponse est la proposition C : « $1$ ».`,
    r`**Étape 1 — Comparer les deux courbes.**
Pour $x\in[0\,;\,1]$, on a $x^2\le x$ (car $x(1-x)\ge0$). La courbe de $g(x)=x$ est donc au-dessus de celle de $f(x)=x^2$ sur $[0\,;\,1]$.

**Étape 2 — Écrire l'aire.**
L'aire entre les deux courbes vaut $\int_0^1 (g(x)-f(x))\,\mathrm{d}x=\int_0^1 (x-x^2)\,\mathrm{d}x$.

**Étape 3 — Calculer.**
$$\int_0^1 (x-x^2)\,\mathrm{d}x=\Big[\frac{x^2}{2}-\frac{x^3}{3}\Big]_0^1=\frac12-\frac13=\frac{3}{6}-\frac{2}{6}=\frac16.$$

L'aire est bien positive, ce qui est cohérent avec la position relative des courbes.

> **Conclusion.** L'aire cherchée vaut $\boxed{\frac{1}{6}}$.`,
    r`**Étape 1 — Justifier A.**
$f(x)=x-1\le0$ équivaut à $x\le1$, et $f(x)\ge0$ équivaut à $x\ge1$. Sur $[0\,;\,2]$, $f$ est donc négative sur $[0\,;\,1]$ et positive sur $[1\,;\,2]$ : A est vraie.

**Étape 2 — Justifier B et C.**
B : l'aire vaut $\int_0^1 (1-x)\,\mathrm{d}x+\int_1^2 (x-1)\,\mathrm{d}x=\frac12+\frac12=1$ : B est vraie. C : $\int_0^2 (x-1)\,\mathrm{d}x=\Big[\frac{x^2}{2}-x\Big]_0^2=2-2=0$ : C est vraie.

**Étape 3 — Réfuter D.**
La valeur moyenne vaut $\mu=\frac{1}{2-0}\int_0^2 (x-1)\,\mathrm{d}x=\frac{0}{2}=0$, et non $1$. D est fausse.

> **Conclusion.** Les bonnes réponses sont les propositions A : « $f\le0$ sur $[0\,;\,1]$ et $f\ge0$ sur $[1\,;\,2]$. », B : « L'aire entre la courbe, l'axe des abscisses et les droites $x=0$ et $x=2$ vaut $1$ u.a. » et C : « $\int_0^2 (x-1)\,\mathrm{d}x=0$. ».`,
    r`**Étape 1 — Rappeler la définition et le théorème.**
La valeur moyenne de $f$ sur $[a\,;\,b]$ est $\mu=\frac{1}{b-a}\int_a^b f(x)\,\mathrm{d}x$. Le théorème de la moyenne affirme qu'il existe $c\in[a\,;\,b]$ tel que $f(c)=\mu$, mais ce $c$ n'est pas nécessairement la borne $b$.

**Étape 2 — Chercher un contre-exemple.**
Prenons $f(x)=x$ sur $[0\,;\,1]$ : $f$ est continue et positive, et $\mu=\int_0^1 x\,\mathrm{d}x=\frac12$. Or $f(1)=1\ne\frac12$.

**Étape 3 — Conclure.**
La valeur moyenne n'est pas toujours égale à $f(b)$ : la réponse est « non ». Ici, c'est en $c=\frac12$ que $f(c)=\mu$.

> **Conclusion.** La valeur moyenne $\mu$ n'est pas toujours égale à $f(b)$ : la réponse est « non ».`,
    r`**Étape 1 — Énoncer la formule.**
La valeur moyenne de $f(x)=x^3$ sur $[0\,;\,2]$ vaut $\mu=\frac{1}{2-0}\int_0^2 x^3\,\mathrm{d}x=\frac12\int_0^2 x^3\,\mathrm{d}x$.

**Étape 2 — Calculer l'intégrale.**
$$\int_0^2 x^3\,\mathrm{d}x=\Big[\frac{x^4}{4}\Big]_0^2=\frac{2^4}{4}-\frac{0^4}{4}=\frac{16}{4}=4.$$

**Étape 3 — Diviser par la largeur.**
$\mu=\frac12\times4=2$. Sur $[0\,;\,2]$, la fonction $x^3$ varie de $0$ à $8$ ; une valeur moyenne de $2$ est cohérente.

> **Conclusion.** La valeur moyenne vaut $\boxed{2}$.`,
    r`**Étape 1 — Vérifier la positivité et écrire l'aire.**
Sur $[0\,;\,1]$, la fonction $f(x)=\mathrm{e}^x$ est strictement positive. L'aire du domaine sous la courbe, entre $x=0$ et $x=1$, vaut donc $\int_0^1 \mathrm{e}^x\,\mathrm{d}x$.

**Étape 2 — Calculer.**
$$\int_0^1 \mathrm{e}^x\,\mathrm{d}x=\Big[\mathrm{e}^x\Big]_0^1=\mathrm{e}^1-\mathrm{e}^0=\mathrm{e}-1.$$

**Étape 3 — Éliminer les distracteurs.**
$\mathrm{e}$ oublie la borne inférieure $0$, $\mathrm{e}+1$ a un signe faux, $1-\mathrm{e}$ est négatif et ne peut pas être une aire. Seule la proposition D convient.

> **Conclusion.** La bonne réponse est la proposition D : « $\mathrm{e}-1$ ».`,
    r`**Étape 1 — Comparer les deux courbes.**
Pour $x\in[0\,;\,2]$, on a $x^2\le2x$ car $x^2-2x=x(x-2)\le0$. La courbe de $g(x)=2x$ est donc au-dessus de celle de $f(x)=x^2$ sur $[0\,;\,2]$.

**Étape 2 — Écrire l'aire.**
L'aire entre les deux courbes vaut $\int_0^2 (g(x)-f(x))\,\mathrm{d}x=\int_0^2 (2x-x^2)\,\mathrm{d}x$.

**Étape 3 — Calculer.**
$$\int_0^2 (2x-x^2)\,\mathrm{d}x=\Big[x^2-\frac{x^3}{3}\Big]_0^2=4-\frac83=\frac{12}{3}-\frac{8}{3}=\frac43.$$

L'aire est positive, ce qui est cohérent avec la position relative des courbes.

> **Conclusion.** L'aire cherchée vaut $\boxed{\frac{4}{3}}$.`,
    r`**Étape 1 — Justifier A et B.**
A : si $f\le g$, l'aire entre les deux courbes est l'intégrale de $g-f$ : A est vraie. B : la valeur moyenne de $f$ est par définition $\frac{1}{b-a}\int_a^b f(x)\,\mathrm{d}x$ : B est vraie.

**Étape 2 — Justifier C.**
La fonction $g$ est continue sur $[a\,;\,b]$ : le théorème de la moyenne lui est applicable et donne l'existence de $c\in[a\,;\,b]$ tel que $g(c)=\frac{1}{b-a}\int_a^b g(x)\,\mathrm{d}x$ : C est vraie.

**Étape 3 — Réfuter D.**
D omet la division par la largeur $b-a$ : la valeur moyenne n'est pas l'intégrale elle-même. D est fausse.

> **Conclusion.** Les bonnes réponses sont les propositions A : « L'aire du domaine compris entre les deux courbes vaut $\int_a^b (g(x)-f(x))\,\mathrm{d}x$ en unités d'aire. », B : « La valeur moyenne de $f$ sur $[a\,;\,b]$ vaut $\frac{1}{b-a}\int_a^b f(x)\,\mathrm{d}x$. » et C : « Il existe $c\in[a\,;\,b]$ tel que $g(c)=\frac{1}{b-a}\int_a^b g(x)\,\mathrm{d}x$. ».`,
    r`**Étape 1 — Énoncer la formule.**
La valeur moyenne de $f(x)=x^2$ sur $[0\,;\,3]$ vaut $\mu=\frac{1}{3-0}\int_0^3 x^2\,\mathrm{d}x=\frac13\int_0^3 x^2\,\mathrm{d}x$.

**Étape 2 — Calculer l'intégrale.**
$$\int_0^3 x^2\,\mathrm{d}x=\Big[\frac{x^3}{3}\Big]_0^3=\frac{27}{3}=9.$$

**Étape 3 — Diviser par la largeur et conclure.**
$\mu=\frac13\times9=3$. La valeur moyenne de $f$ sur $[0\,;\,3]$ est donc bien égale à $3$ : la réponse est « oui ».

> **Conclusion.** On a bien $\mu=\frac13\int_0^3 x^2\,\mathrm{d}x=3$ : la réponse est « oui ».`,
    r`**Étape 1 — Vérifier la positivité et écrire l'aire.**
Sur $[1\,;\,\mathrm{e}]$, la fonction $f(x)=\frac1x$ est strictement positive. L'aire du domaine sous la courbe, entre $x=1$ et $x=\mathrm{e}$, vaut donc $\int_1^{\mathrm{e}} \frac{1}{x}\,\mathrm{d}x$.

**Étape 2 — Calculer.**
$$\int_1^{\mathrm{e}} \frac{1}{x}\,\mathrm{d}x=\Big[\ln x\Big]_1^{\mathrm{e}}=\ln\mathrm{e}-\ln1=1-0=1.$$

**Étape 3 — Éliminer les distracteurs.**
$\frac12$ ne correspond à aucun calcul, $\mathrm{e}-1$ est l'aire sous l'exponentielle, $\mathrm{e}$ est l'abscisse de la borne supérieure. Seule la proposition B convient.

> **Conclusion.** La bonne réponse est la proposition B : « $1$ ».`,
  ],
  "tle-integration-p11-s5": [
    r`**Étape 1 — Énoncer la formule d'intégration par parties.**
Pour $u$ et $v$ dérivables à dérivées continues sur $[a\,;\,b]$, on part de la dérivée du produit $(uv)'=u'v+uv'$ et on intègre entre $a$ et $b$ :
$$\int_a^b u(x)v'(x)\,\mathrm{d}x=\Big[u(x)v(x)\Big]_a^b-\int_a^b u'(x)v(x)\,\mathrm{d}x.$$

**Étape 2 — Identifier la proposition correcte.**
On reconnaît exactement la formule avec le terme entre crochets moins la seconde intégrale : la proposition A est la bonne.

**Étape 3 — Éliminer les distracteurs.**
B met un signe $+$ au lieu de $-$, C dérive les deux facteurs dans le crochet et l'intégrale, D échange les deux termes de la différence. Seule A convient.

> **Conclusion.** La bonne réponse est la proposition A : « $\Big[u(x)v(x)\Big]_a^b-\int_a^b u'(x)v(x)\,\mathrm{d}x$ ».`,
    r`**Étape 1 — Choisir $u$ et $v'$.**
Pour intégrer $x\mathrm{e}^x$, on pose $u(x)=x$ (qui devient $u'(x)=1$ en dérivant) et $v'(x)=\mathrm{e}^x$ (dont une primitive est $v(x)=\mathrm{e}^x$).

**Étape 2 — Appliquer la formule.**
$$\int_0^1 x\mathrm{e}^x\,\mathrm{d}x=\Big[x\mathrm{e}^x\Big]_0^1-\int_0^1 1\times\mathrm{e}^x\,\mathrm{d}x=\left(\mathrm{e}-0\right)-\Big[\mathrm{e}^x\Big]_0^1=\mathrm{e}-(\mathrm{e}-1)=1.$$

**Étape 3 — Vérifier.**
La fonction $x\mathrm{e}^x$ est positive sur $[0\,;\,1]$, l'intégrale doit être positive : c'est bien le cas. Le résultat $1$ est cohérent.

> **Conclusion.** $\int_0^1 x\mathrm{e}^x\,\mathrm{d}x=\boxed{1}$.`,
    r`**Étape 1 — Vérifier que le choix simplifie l'intégrale.**
En posant $u(x)=x$, on a $u'(x)=1$, ce qui simplifie le facteur $x$. En posant $v'(x)=\mathrm{e}^x$, on a $v(x)=\mathrm{e}^x$, primitive immédiate.

**Étape 2 — Écrire la nouvelle intégrale.**
La formule donne $\int x\mathrm{e}^x\,\mathrm{d}x=x\mathrm{e}^x-\int 1\times\mathrm{e}^x\,\mathrm{d}x=x\mathrm{e}^x-\mathrm{e}^x+C$, qui est bien calculable.

**Étape 3 — Conclure.**
Le choix $u(x)=x$ et $v'(x)=\mathrm{e}^x$ est adapté : la réponse est « oui ». C'est la règle du formulaire pour les produits $P(x)\mathrm{e}^x$.

> **Conclusion.** On peut bien poser $u(x)=x$ et $v'(x)=\mathrm{e}^x$ : la réponse est « oui ».`,
    r`**Étape 1 — Justifier A.**
A est la formule d'intégration par parties : $\int_a^b uv'=\Big[uv\Big]_a^b-\int_a^b u'v$. A est vraie.

**Étape 2 — Justifier B, C et réfuter D.**
Pour $P(x)\mathrm{e}^x$, on pose $u=P$ pour que $u'=P'$ abaisse le degré du polynôme et $v'=\mathrm{e}^x$ : B est vraie. Pour $P(x)\ln x$, on pose $u=\ln x$ pour que $u'=\frac1x$ fasse disparaître le logarithme, et $v'=P$ : C est vraie. Poser $u=P$ dans ce cas ferait dériver le polynôme sans se débarrasser de $\ln x$ : D est fausse.

**Étape 3 — Conclure.**
Seules les affirmations A, B et C sont vraies.

> **Conclusion.** Les bonnes réponses sont les propositions A : « $\int_a^b u(x)v'(x)\,\mathrm{d}x=\Big[u(x)v(x)\Big]_a^b-\int_a^b u'(x)v(x)\,\mathrm{d}x$ », B : « Pour intégrer $P(x)\mathrm{e}^x$, on choisit $u(x)=P(x)$. » et C : « Pour intégrer $P(x)\ln x$, on choisit $u(x)=\ln x$. ».`,
    r`**Étape 1 — Choisir $u$ et $v'$.**
Pour intégrer $\ln x$, on pose $u(x)=\ln x$, d'où $u'(x)=\frac1x$, et $v'(x)=1$, d'où $v(x)=x$.

**Étape 2 — Appliquer la formule.**
$$\int_1^{\mathrm{e}} \ln x\,\mathrm{d}x=\Big[x\ln x\Big]_1^{\mathrm{e}}-\int_1^{\mathrm{e}} x\times\frac1x\,\mathrm{d}x=\left(\mathrm{e}\times1-1\times0\right)-\int_1^{\mathrm{e}} 1\,\mathrm{d}x=\mathrm{e}-(\mathrm{e}-1)=1.$$

**Étape 3 — Vérifier.**
Sur $[1\,;\,\mathrm{e}]$, $\ln x\ge0$, l'intégrale est donc positive : c'est bien le cas. L'aire sous la courbe de $\ln$ entre $1$ et $\mathrm{e}$ vaut $1$ unité d'aire.

> **Conclusion.** $\int_1^{\mathrm{e}} \ln x\,\mathrm{d}x=\boxed{1}$.`,
    r`**Étape 1 — Poser l'intégration par parties.**
On pose $u(x)=x$ et $v'(x)=\mathrm{e}^x$, donc $u'(x)=1$ et $v(x)=\mathrm{e}^x$. La formule donne
$$\int_0^1 x\mathrm{e}^x\,\mathrm{d}x=\Big[x\mathrm{e}^x\Big]_0^1-\int_0^1 \mathrm{e}^x\,\mathrm{d}x.$$

**Étape 2 — Calculer.**
$\Big[x\mathrm{e}^x\Big]_0^1=1\times\mathrm{e}-0=\mathrm{e}$ et $\int_0^1 \mathrm{e}^x\,\mathrm{d}x=\mathrm{e}-1$. Donc l'intégrale vaut $\mathrm{e}-(\mathrm{e}-1)=1$.

**Étape 3 — Éliminer les distracteurs.**
$\mathrm{e}$ oublie la soustraction de l'intégrale, $\mathrm{e}-1$ est la valeur de $\int_0^1 \mathrm{e}^x\,\mathrm{d}x$, $\mathrm{e}+1$ a un signe faux. Seule la proposition C convient.

> **Conclusion.** La bonne réponse est la proposition C : « $1$ ».`,
    r`**Étape 1 — Choisir $u$ et $v'$.**
On pose $u(x)=x-1$, donc $u'(x)=1$, et $v'(x)=\mathrm{e}^x$, donc $v(x)=\mathrm{e}^x$.

**Étape 2 — Appliquer la formule.**
$$\int_0^2 (x-1)\mathrm{e}^x\,\mathrm{d}x=\Big[(x-1)\mathrm{e}^x\Big]_0^2-\int_0^2 \mathrm{e}^x\,\mathrm{d}x.$$
Le crochet vaut $(2-1)\mathrm{e}^2-(0-1)\mathrm{e}^0=\mathrm{e}^2+1$, et $\int_0^2 \mathrm{e}^x\,\mathrm{d}x=\mathrm{e}^2-1$.

**Étape 3 — Conclure.**
L'intégrale vaut $(\mathrm{e}^2+1)-(\mathrm{e}^2-1)=2$. Les termes en $\mathrm{e}^2$ s'annulent, il reste bien $2$.

> **Conclusion.** $\int_0^2 (x-1)\mathrm{e}^x\,\mathrm{d}x=\boxed{2}$.`,
    r`**Étape 1 — Justifier le choix des fonctions.**
En posant $u(x)=\ln x$ et $v'(x)=1$, on a $u'(x)=\frac1x$ et $v(x)=x$. Le produit $u'v=x\times\frac1x=1$ est constant : la seconde intégrale est donc immédiate.

**Étape 2 — Écrire le calcul complet.**
$\int_1^{\mathrm{e}} \ln x\,\mathrm{d}x=\Big[x\ln x\Big]_1^{\mathrm{e}}-\int_1^{\mathrm{e}} 1\,\mathrm{d}x=\mathrm{e}-(\mathrm{e}-1)=1$.

**Étape 3 — Conclure.**
Le choix $u(x)=\ln x$ et $v'(x)=1$ permet bien de calculer l'intégrale : la réponse est « oui ». C'est la règle du formulaire pour les produits $P(x)\ln x$.

> **Conclusion.** On peut bien poser $u(x)=\ln x$ et $v'(x)=1$ : la réponse est « oui ».`,
    r`**Étape 1 — Justifier A et B.**
A : pour $P(x)=x^2$, on pose $u(x)=x^2$ et $v'(x)=\mathrm{e}^x$ : A est vraie. B : pour $x\sin x$, on pose $u(x)=x$ et $v'(x)=\sin x$ : B est vraie.

**Étape 2 — Justifier C et réfuter D.**
C : pour $x\ln x$, on pose $u(x)=\ln x$ et $v'(x)=x$, ce qui donne $u'(x)=\frac1x$ et $v(x)=\frac{x^2}{2}$ : C est vraie. D inverse les rôles : en posant $u(x)=x$, il faudrait connaître une primitive de $\ln x$, ce qui est justement le calcul à faire. D est fausse.

**Étape 3 — Conclure.**
Seuls les choix A, B et C sont adaptés.

> **Conclusion.** Les bonnes réponses sont les propositions A : « Pour $\int x^2\mathrm{e}^x\,\mathrm{d}x$, poser $u(x)=x^2$ et $v'(x)=\mathrm{e}^x$. », B : « Pour $\int x\sin x\,\mathrm{d}x$, poser $u(x)=x$ et $v'(x)=\sin x$. » et C : « Pour $\int x\ln x\,\mathrm{d}x$, poser $u(x)=\ln x$ et $v'(x)=x$. ».`,
    r`**Étape 1 — Calculer d'abord $\int_0^1 x\mathrm{e}^x\,\mathrm{d}x$.**
On a vu que $\int_0^1 x\mathrm{e}^x\,\mathrm{d}x=\Big[x\mathrm{e}^x\Big]_0^1-\int_0^1 \mathrm{e}^x\,\mathrm{d}x=\mathrm{e}-(\mathrm{e}-1)=1$.

**Étape 2 — Utiliser la linéarité.**
$$\int_0^1 3x\mathrm{e}^x\,\mathrm{d}x=3\int_0^1 x\mathrm{e}^x\,\mathrm{d}x=3\times1=3.$$

**Étape 3 — Vérifier.**
La fonction $3x\mathrm{e}^x$ est positive sur $[0\,;\,1]$, l'intégrale est positive : c'est cohérent. On peut aussi refaire l'intégration par parties avec $u(x)=3x$ et $v'(x)=\mathrm{e}^x$, ce qui redonne $3$.

> **Conclusion.** $\int_0^1 3x\mathrm{e}^x\,\mathrm{d}x=\boxed{3}$.`,
    r`**Étape 1 — Poser l'intégration par parties.**
On pose $u(x)=\ln x$, donc $u'(x)=\frac1x$, et $v'(x)=1$, donc $v(x)=x$. La formule donne
$$\int_1^{\mathrm{e}} \ln x\,\mathrm{d}x=\Big[x\ln x\Big]_1^{\mathrm{e}}-\int_1^{\mathrm{e}} 1\,\mathrm{d}x.$$

**Étape 2 — Calculer.**
Le crochet vaut $\mathrm{e}\ln\mathrm{e}-1\ln1=\mathrm{e}\times1-0=\mathrm{e}$, et $\int_1^{\mathrm{e}} 1\,\mathrm{d}x=\mathrm{e}-1$. Donc l'intégrale vaut $\mathrm{e}-(\mathrm{e}-1)=1$.

**Étape 3 — Éliminer les distracteurs.**
$\mathrm{e}$ oublie la seconde intégrale, $\mathrm{e}-1$ est la longueur de l'intervalle, $0$ est faux car $\ln x>0$ sur $]1\,;\,\mathrm{e}]$. Seule la proposition B convient.

> **Conclusion.** La bonne réponse est la proposition B : « $1$ ».`,
    r`**Étape 1 — Choisir $u$ et $v'$.**
On pose $u(x)=x$, donc $u'(x)=1$, et $v'(x)=\cos x$, donc $v(x)=\sin x$.

**Étape 2 — Appliquer la formule.**
$$\int_0^{\pi} x\cos x\,\mathrm{d}x=\Big[x\sin x\Big]_0^{\pi}-\int_0^{\pi} \sin x\,\mathrm{d}x.$$
Le crochet vaut $\pi\sin\pi-0\sin0=0$. De plus $\int_0^{\pi} \sin x\,\mathrm{d}x=\Big[-\cos x\Big]_0^{\pi}=-\cos\pi+\cos0=1+1=2$.

**Étape 3 — Conclure.**
L'intégrale vaut $0-2=-2$. Le signe négatif est cohérent : sur $]\frac{\pi}{2}\,;\,\pi]$, $\cos x<0$ et $x>0$, donc la fonction $x\cos x$ est négative sur une bonne partie de l'intervalle.

> **Conclusion.** $\int_0^{\pi} x\cos x\,\mathrm{d}x=\boxed{-2}$.`,
    r`**Étape 1 — Justifier A.**
En posant $u(x)=x$ et $v'(x)=\mathrm{e}^x$, on obtient $u'(x)=1$ et $v(x)=\mathrm{e}^x$ : A est vraie.

**Étape 2 — Justifier B et C.**
B : la formule donne $\int_0^1 x\mathrm{e}^x\,\mathrm{d}x=\Big[x\mathrm{e}^x\Big]_0^1-\int_0^1 \mathrm{e}^x\,\mathrm{d}x$ : B est vraie. C : le crochet vaut $\mathrm{e}-0=\mathrm{e}$ et la seconde intégrale vaut $\mathrm{e}-1$, donc le résultat est $\mathrm{e}-(\mathrm{e}-1)=1$ : C est vraie.

**Étape 3 — Réfuter D.**
Poser $u(x)=\mathrm{e}^x$ et $v'(x)=x$ ferait apparaître $\int \frac{x^2}{2}\mathrm{e}^x\,\mathrm{d}x$, de degré plus élevé : le calcul se complique au lieu de se simplifier. D est fausse.

> **Conclusion.** Les bonnes réponses sont les propositions A : « En posant $u(x)=x$ et $v'(x)=\mathrm{e}^x$, on a $u'(x)=1$ et $v(x)=\mathrm{e}^x$. », B : « $\int_0^1 x\mathrm{e}^x\,\mathrm{d}x=\Big[x\mathrm{e}^x\Big]_0^1-\int_0^1 \mathrm{e}^x\,\mathrm{d}x$. » et C : « $\int_0^1 x\mathrm{e}^x\,\mathrm{d}x=\mathrm{e}-(\mathrm{e}-1)=1$. ».`,
    r`**Étape 1 — Vérifier le choix des fonctions.**
Avec $u(x)=x$, on a $u'(x)=1$, et avec $v'(x)=\cos x$, on a $v(x)=\sin x$. Ces fonctions sont dérivables à dérivées continues sur $[0\,;\,\pi]$.

**Étape 2 — Appliquer la formule.**
$$\int_0^{\pi} x\cos x\,\mathrm{d}x=\Big[x\sin x\Big]_0^{\pi}-\int_0^{\pi} \sin x\,\mathrm{d}x=0-\Big[-\cos x\Big]_0^{\pi}=0-2=-2.$$

**Étape 3 — Conclure.**
Le choix $u(x)=x$ et $v'(x)=\cos x$ permet bien de calculer l'intégrale : la réponse est « oui ». On obtient $I=-2$.

> **Conclusion.** On peut bien poser $u(x)=x$ et $v'(x)=\cos x$ : la réponse est « oui ».`,
    r`**Étape 1 — Choisir $u$ et $v'$.**
On pose $u(x)=x$, donc $u'(x)=1$, et $v'(x)=\sin x$, donc $v(x)=-\cos x$.

**Étape 2 — Appliquer la formule.**
$$\int_0^{\pi/2} x\sin x\,\mathrm{d}x=\Big[-x\cos x\Big]_0^{\pi/2}-\int_0^{\pi/2} (-\cos x)\,\mathrm{d}x.$$
Le crochet vaut $-\frac{\pi}{2}\cos\frac{\pi}{2}-(-0\times\cos0)=0$. Il reste $\int_0^{\pi/2} \cos x\,\mathrm{d}x=\Big[\sin x\Big]_0^{\pi/2}=\sin\frac{\pi}{2}-\sin0=1$.

**Étape 3 — Conclure.**
L'intégrale vaut donc $0+1=1$. La fonction $x\sin x$ est positive sur $[0\,;\,\frac{\pi}{2}]$, le résultat positif est cohérent.

> **Conclusion.** $\int_0^{\pi/2} x\sin x\,\mathrm{d}x=\boxed{1}$.`,
    r`**Étape 1 — Première intégration par parties.**
On pose $u(x)=x^2$, donc $u'(x)=2x$, et $v'(x)=\mathrm{e}^x$, donc $v(x)=\mathrm{e}^x$. La formule donne
$$\int_0^1 x^2\mathrm{e}^x\,\mathrm{d}x=\Big[x^2\mathrm{e}^x\Big]_0^1-\int_0^1 2x\mathrm{e}^x\,\mathrm{d}x=\mathrm{e}-2\int_0^1 x\mathrm{e}^x\,\mathrm{d}x.$$

**Étape 2 — Calculer la seconde intégrale.**
On sait que $\int_0^1 x\mathrm{e}^x\,\mathrm{d}x=\Big[x\mathrm{e}^x\Big]_0^1-\int_0^1 \mathrm{e}^x\,\mathrm{d}x=\mathrm{e}-(\mathrm{e}-1)=1$.

**Étape 3 — Conclure et éliminer.**
L'intégrale vaut $\mathrm{e}-2\times1=\mathrm{e}-2$. $\mathrm{e}-1$ oublie le facteur $2$, $\mathrm{e}+2$ a un signe faux, $2-\mathrm{e}$ est l'opposé. Seule la proposition D convient.

> **Conclusion.** La bonne réponse est la proposition D : « $\mathrm{e}-2$ ».`,
    r`**Étape 1 — Première intégration par parties.**
On pose $u(x)=x^2-2x$, donc $u'(x)=2x-2$, et $v'(x)=\mathrm{e}^x$, donc $v(x)=\mathrm{e}^x$.
$$\int_0^2 (x^2-2x)\mathrm{e}^x\,\mathrm{d}x=\Big[(x^2-2x)\mathrm{e}^x\Big]_0^2-\int_0^2 (2x-2)\mathrm{e}^x\,\mathrm{d}x.$$
Le crochet vaut $(4-4)\mathrm{e}^2-(0-0)\mathrm{e}^0=0$.

**Étape 2 — Seconde intégration par parties.**
Pour $J=\int_0^2 (2x-2)\mathrm{e}^x\,\mathrm{d}x$, on pose $u_1(x)=2x-2$ et $v_1'(x)=\mathrm{e}^x$, d'où $J=\Big[(2x-2)\mathrm{e}^x\Big]_0^2-\int_0^2 2\mathrm{e}^x\,\mathrm{d}x=(2\mathrm{e}^2+2)-2(\mathrm{e}^2-1)=2\mathrm{e}^2+2-2\mathrm{e}^2+2=4$.

**Étape 3 — Conclure.**
L'intégrale cherchée vaut $0-J=-4$. On peut vérifier en dérivant $F(x)=(x^2-4x+2)\mathrm{e}^x$ : on retrouve bien $(x^2-2x)\mathrm{e}^x$.

> **Conclusion.** $\int_0^2 (x^2-2x)\mathrm{e}^x\,\mathrm{d}x=\boxed{-4}$.`,
    r`**Étape 1 — Justifier A.**
Avec $u(x)=x^2$ et $v'(x)=\mathrm{e}^x$, on a $u'(x)=2x$ et $v(x)=\mathrm{e}^x$. La formule donne $I=\Big[x^2\mathrm{e}^x\Big]_0^1-\int_0^1 2x\mathrm{e}^x\,\mathrm{d}x=\mathrm{e}-2\int_0^1 x\mathrm{e}^x\,\mathrm{d}x$ : A est vraie.

**Étape 2 — Justifier B et C.**
B : $\int_0^1 x\mathrm{e}^x\,\mathrm{d}x=\Big[x\mathrm{e}^x\Big]_0^1-\int_0^1 \mathrm{e}^x\,\mathrm{d}x=\mathrm{e}-(\mathrm{e}-1)=1$ : B est vraie. C : en reportant, $I=\mathrm{e}-2\times1=\mathrm{e}-2$ : C est vraie.

**Étape 3 — Réfuter D.**
$I=\mathrm{e}-2\ne\mathrm{e}$ : D oublie la seconde intégration par parties (−2). D est fausse.

> **Conclusion.** Les bonnes réponses sont les propositions A : « En posant $u(x)=x^2$ et $v'(x)=\mathrm{e}^x$, on obtient $I=\mathrm{e}-2\int_0^1 x\mathrm{e}^x\,\mathrm{d}x$. », B : « $\int_0^1 x\mathrm{e}^x\,\mathrm{d}x=1$. » et C : « $I=\mathrm{e}-2$. ».`,
    r`**Étape 1 — Choisir $u$ et $v'$.**
On pose $u(x)=x$, donc $u'(x)=1$, et $v'(x)=\sin x$, donc $v(x)=-\cos x$.

**Étape 2 — Appliquer la formule.**
$$\int_0^{\pi} x\sin x\,\mathrm{d}x=\Big[-x\cos x\Big]_0^{\pi}-\int_0^{\pi} (-\cos x)\,\mathrm{d}x.$$
Le crochet vaut $-\pi\cos\pi-(-0\times\cos0)=-\pi\times(-1)=\pi$. La seconde intégrale vaut $\int_0^{\pi} \cos x\,\mathrm{d}x=\Big[\sin x\Big]_0^{\pi}=0$.

**Étape 3 — Conclure.**
L'intégrale vaut donc $\pi-0=\pi$ : la réponse est « oui ». La fonction $x\sin x$ est positive sur $[0\,;\,\pi]$, le résultat positif est cohérent.

> **Conclusion.** On obtient bien $I=\int_0^{\pi} x\sin x\,\mathrm{d}x=\pi$ : la réponse est « oui ».`,
    r`**Étape 1 — Effet d'une intégration par parties.**
Pour $\int x^n\mathrm{e}^x\,\mathrm{d}x$, on pose $u(x)=x^n$ et $v'(x)=\mathrm{e}^x$. La formule fait apparaître $\int nx^{n-1}\mathrm{e}^x\,\mathrm{d}x$ : le degré du facteur polynomial diminue de $1$ à chaque application.

**Étape 2 — Compter les applications.**
Pour $x^3$ : première application avec $u(x)=x^3$ donne une intégrale en $x^2$ ; deuxième avec $u(x)=x^2$ donne une intégrale en $x$ ; troisième avec $u(x)=x$ donne une intégrale de $\mathrm{e}^x$ seul, immédiate.

**Étape 3 — Conclure et éliminer.**
Il faut donc $3$ intégrations par parties. $0$, $1$ et $2$ sont insuffisants pour éliminer toutes les puissances de $x$. Seule la proposition D convient.

> **Conclusion.** La bonne réponse est la proposition D : « $3$ ».`,
  ],
  "tle-integration-p11-s6": [
    r`**Étape 1 — Rappeler la formule de changement de variable.**
Si $x=\varphi(t)$, alors $\mathrm{d}x=\varphi'(t)\,\mathrm{d}t$ et les bornes changent : on remplace $x=a$ par le réel $\alpha$ tel que $\varphi(\alpha)=a$, et $x=b$ par le réel $\beta$ tel que $\varphi(\beta)=b$. Ainsi $\int_a^b f(x)\,\mathrm{d}x=\int_\alpha^\beta f(\varphi(t))\varphi'(t)\,\mathrm{d}t$.

**Étape 2 — Identifier la proposition correcte.**
Les bornes $a$ et $b$ deviennent bien $\alpha$ et $\beta$ définis par $a=\varphi(\alpha)$ et $b=\varphi(\beta)$ : la proposition A est la bonne.

**Étape 3 — Éliminer les distracteurs.**
B garde les anciennes bornes, C applique $\varphi$ aux bornes au lieu de résoudre $\varphi(t)=a$, D invente des bornes sans rapport avec $\varphi$. Seule A convient.

> **Conclusion.** La bonne réponse est la proposition A : « On les remplace par $\alpha$ et $\beta$ tels que $a=\varphi(\alpha)$ et $b=\varphi(\beta)$. ».`,
    r`**Étape 1 — Poser le changement de variable.**
On pose $u=2x+1$, donc $\mathrm{d}u=2\,\mathrm{d}x$, soit $\mathrm{d}x=\frac12\,\mathrm{d}u$. Les bornes changent : pour $x=0$, $u=1$ ; pour $x=1$, $u=3$.

**Étape 2 — Transformer l'intégrale.**
$$\int_0^1 (2x+1)^3\,\mathrm{d}x=\frac12\int_1^3 u^3\,\mathrm{d}u=\frac12\Big[\frac{u^4}{4}\Big]_1^3=\frac18\left(3^4-1^4\right)=\frac18\times80=10.$$

**Étape 3 — Vérifier.**
La fonction $(2x+1)^3$ est positive sur $[0\,;\,1]$, l'intégrale est positive : c'est cohérent. On peut aussi développer $(2x+1)^3$ pour contrôler le résultat.

> **Conclusion.** $\int_0^1 (2x+1)^3\,\mathrm{d}x=\boxed{10}$.`,
    r`**Étape 1 — Résoudre l'équation des bornes.**
Avec $x=t^2$ et $t\in[0\,;\,1]$, la borne $x=1$ conduit à l'équation $t^2=1$. Comme $t\ge0$, la seule solution est $t=1$.

**Étape 2 — Vérifier l'autre borne.**
Pour $x=0$, on obtient $t^2=0$, soit $t=0$. Les bornes $x=0$ et $x=1$ deviennent donc $t=0$ et $t=1$, dans le même ordre.

**Étape 3 — Conclure.**
La borne $x=1$ correspond bien à $t=1$ : la réponse est « oui ». On aurait aussi pu choisir $t\in[-1\,;\,0]$, mais $t\in[0\,;\,1]$ est le choix naturel ici.

> **Conclusion.** La borne $x=1$ correspond bien à $t=1$ : la réponse est « oui ».`,
    r`**Étape 1 — Justifier A et C.**
A : dans la formule de changement de variable, $f(x)\,\mathrm{d}x$ devient $f(\varphi(t))\varphi'(t)\,\mathrm{d}t$ : A est vraie. C : si $\varphi$ est dérivable, la différentielle donne $\mathrm{d}x=\varphi'(t)\,\mathrm{d}t$ : C est vraie.

**Étape 2 — Justifier B.**
Les bornes d'intégration sont des valeurs de $x$. Quand on passe à la variable $t$, il faut leur substituer les valeurs $\alpha$ et $\beta$ telles que $\varphi(\alpha)=a$ et $\varphi(\beta)=b$ : B est vraie.

**Étape 3 — Réfuter D.**
Garder $\mathrm{d}x$ sans le remplacer par $\varphi'(t)\,\mathrm{d}t$ revient à mélanger les variables $x$ et $t$ : D est fausse.

> **Conclusion.** Les bonnes réponses sont les propositions A : « On remplace $f(x)\,\mathrm{d}x$ par $f(\varphi(t))\varphi'(t)\,\mathrm{d}t$. », B : « On change les bornes : à $x=a$ on associe $t=\alpha$ tel que $\varphi(\alpha)=a$. » et C : « Si $\varphi$ est dérivable, $\mathrm{d}x=\varphi'(t)\,\mathrm{d}t$. ».`,
    r`**Étape 1 — Poser le changement de variable.**
On pose $u=x^2+1$, donc $\mathrm{d}u=2x\,\mathrm{d}x$. Les bornes changent : pour $x=0$, $u=1$ ; pour $x=1$, $u=2$.

**Étape 2 — Transformer et calculer.**
$$\int_0^1 2x(x^2+1)^4\,\mathrm{d}x=\int_1^2 u^4\,\mathrm{d}u=\Big[\frac{u^5}{5}\Big]_1^2=\frac{2^5-1^5}{5}=\frac{32-1}{5}=\frac{31}{5}=6{,}2.$$

**Étape 3 — Vérifier.**
La fonction $2x(x^2+1)^4$ est positive sur $[0\,;\,1]$, l'intégrale est positive : c'est cohérent. Le résultat exact est $\frac{31}{5}$, soit $6{,}2$.

> **Conclusion.** $\int_0^1 2x(x^2+1)^4\,\mathrm{d}x=\boxed{6.2}$.`,
    r`**Étape 1 — Repérer la forme $u'u^n$ ou $u'\mathrm{e}^u$.**
Dans $x\mathrm{e}^{x^2}$, on remarque que $2x$ est la dérivée de $x^2$. En posant $u=x^2$, on a $\mathrm{d}u=2x\,\mathrm{d}x$, donc $x\,\mathrm{d}x=\frac12\,\mathrm{d}u$. L'intégrale devient $\frac12\int \mathrm{e}^u\,\mathrm{d}u$, immédiate.

**Étape 2 — Éliminer les distracteurs.**
$u=\mathrm{e}^x$ donnerait $\mathrm{d}u=\mathrm{e}^x\,\mathrm{d}x$, sans rapport avec $x\,\mathrm{d}x$. $u=\frac{x^2}{2}$ donnerait $\mathrm{d}u=x\,\mathrm{d}x$ mais $x^2=2u$, donc $\frac12\int\mathrm{e}^{2u}\,\mathrm{d}u$. $u=\mathrm{e}^{x^2}$ donnerait $\mathrm{d}u=2x\mathrm{e}^{x^2}\,\mathrm{d}x$, soit $\frac12\int 1\,\mathrm{d}u$ après simplification, mais ce n'est pas le choix standard.

**Étape 3 — Conclure.**
Le changement de variable adapté est $u=x^2$ : la proposition B convient.

> **Conclusion.** La bonne réponse est la proposition B : « $u=x^2$ ».`,
    r`**Étape 1 — Poser le changement de variable.**
On pose $u=\ln x$, donc $\mathrm{d}u=\frac{1}{x}\,\mathrm{d}x$. Les bornes changent : pour $x=1$, $u=\ln1=0$ ; pour $x=\mathrm{e}$, $u=\ln\mathrm{e}=1$.

**Étape 2 — Transformer et calculer.**
$$\int_1^{\mathrm{e}} \frac{\ln x}{x}\,\mathrm{d}x=\int_0^1 u\,\mathrm{d}u=\Big[\frac{u^2}{2}\Big]_0^1=\frac{1^2}{2}-\frac{0^2}{2}=\frac12=0{,}5.$$

**Étape 3 — Vérifier.**
Sur $[1\,;\,\mathrm{e}]$, $\frac{\ln x}{x}\ge0$, l'intégrale est positive : c'est cohérent. On peut aussi écrire $\frac{\ln x}{x}=\frac12\left((\ln x)^2\right)'$ et retrouver $\frac12$.

> **Conclusion.** $\int_1^{\mathrm{e}} \frac{\ln x}{x}\,\mathrm{d}x=\boxed{0.5}$.`,
    r`**Étape 1 — Exprimer $u$ en fonction de $x$.**
Avec $u=2x+1$, la borne $x=0$ donne $u=2\times0+1=1$.

**Étape 2 — Vérifier l'autre borne.**
Pour $x=1$, on obtient $u=2\times1+1=3$. Les bornes $x=0$ et $x=1$ deviennent donc $u=1$ et $u=3$.

**Étape 3 — Conclure.**
La borne $x=0$ donne bien $u=1$ : la réponse est « oui ». Ce changement de bornes est indispensable pour transformer $\int_0^1 (2x+1)^3\,\mathrm{d}x$ en $\frac12\int_1^3 u^3\,\mathrm{d}u$.

> **Conclusion.** La borne $x=0$ donne bien $u=1$ : la réponse est « oui ».`,
    r`**Étape 1 — Justifier A.**
En posant $u=2x+1$, on différentie : $\mathrm{d}u=2\,\mathrm{d}x$, donc $\mathrm{d}x=\frac12\,\mathrm{d}u$. A est vraie.

**Étape 2 — Justifier B et C.**
B : pour $x=0$, $u=1$ ; pour $x=1$, $u=3$ : B est vraie. C : en remplaçant $2x+1$ par $u$ et $\mathrm{d}x$ par $\frac12\,\mathrm{d}u$, on obtient bien $\frac12\int_1^3 u^3\,\mathrm{d}u$ : C est vraie.

**Étape 3 — Réfuter D.**
D conserve les bornes $0$ et $1$ et oublie le facteur $\frac12$ : c'est faux. Le calcul correct donne $\frac12\times20=10$.

> **Conclusion.** Les bonnes réponses sont les propositions A : « $\mathrm{d}u=2\,\mathrm{d}x$, donc $\mathrm{d}x=\frac12\,\mathrm{d}u$. », B : « Quand $x=0$, $u=1$ ; quand $x=1$, $u=3$. » et C : « L'intégrale devient $\frac12\int_1^3 u^3\,\mathrm{d}u$. ».`,
    r`**Étape 1 — Poser le changement de variable.**
On pose $u=3x+1$, donc $\mathrm{d}u=3\,\mathrm{d}x$, soit $\mathrm{d}x=\frac13\,\mathrm{d}u$. Les bornes changent : pour $x=0$, $u=1$ ; pour $x=1$, $u=4$.

**Étape 2 — Transformer et calculer.**
$$\int_0^1 (3x+1)^2\,\mathrm{d}x=\frac13\int_1^4 u^2\,\mathrm{d}u=\frac13\Big[\frac{u^3}{3}\Big]_1^4=\frac19\left(4^3-1^3\right)=\frac19\times63=7.$$

**Étape 3 — Vérifier.**
La fonction $(3x+1)^2$ est positive sur $[0\,;\,1]$, l'intégrale est positive : c'est cohérent. On peut aussi développer $(3x+1)^2=9x^2+6x+1$ et intégrer terme à terme pour retrouver $7$.

> **Conclusion.** $\int_0^1 (3x+1)^2\,\mathrm{d}x=\boxed{7}$.`,
    r`**Étape 1 — Poser le changement de variable.**
On pose $u=\sin x$, donc $\mathrm{d}u=\cos x\,\mathrm{d}x$. Les bornes changent : pour $x=0$, $u=\sin0=0$ ; pour $x=\frac{\pi}{2}$, $u=\sin\frac{\pi}{2}=1$.

**Étape 2 — Transformer et calculer.**
$$\int_0^{\pi/2} \sin x\cos x\,\mathrm{d}x=\int_0^1 u\,\mathrm{d}u=\Big[\frac{u^2}{2}\Big]_0^1=\frac12.$$

**Étape 3 — Éliminer les distracteurs.**
$0$ serait faux car $\sin x\cos x>0$ sur $]0\,;\,\frac{\pi}{2}[$, $2$ est le double du résultat, $1$ est la valeur de l'intégrale de $\sin x$ ou de $\cos x$ seul. Seule la proposition C convient.

> **Conclusion.** La bonne réponse est la proposition C : « $\frac12$ ».`,
    r`**Étape 1 — Poser le changement de variable.**
On pose $u=2x$, donc $\mathrm{d}u=2\,\mathrm{d}x$, soit $\mathrm{d}x=\frac12\,\mathrm{d}u$. Les bornes changent : pour $x=0$, $u=0$ ; pour $x=\ln2$, $u=2\ln2=\ln4$.

**Étape 2 — Transformer et calculer.**
$$\int_0^{\ln 2} \mathrm{e}^{2x}\,\mathrm{d}x=\frac12\int_0^{\ln 4} \mathrm{e}^u\,\mathrm{d}u=\frac12\Big[\mathrm{e}^u\Big]_0^{\ln4}=\frac12\left(\mathrm{e}^{\ln4}-\mathrm{e}^0\right)=\frac12(4-1)=\frac32=1{,}5.$$

**Étape 3 — Vérifier par un calcul direct.**
Une primitive de $\mathrm{e}^{2x}$ est $\frac12\mathrm{e}^{2x}$, donc l'intégrale vaut $\frac12(\mathrm{e}^{2\ln2}-1)=\frac12(4-1)=\frac32$. Les deux méthodes concordent.

> **Conclusion.** $\int_0^{\ln 2} \mathrm{e}^{2x}\,\mathrm{d}x=\boxed{1.5}$.`,
    r`**Étape 1 — Justifier A et B.**
A est la formule de changement de variable : $\int_a^b f(x)\,\mathrm{d}x=\int_\alpha^\beta f(\varphi(t))\varphi'(t)\,\mathrm{d}t$ : A est vraie. B : les bornes d'intégration doivent être exprimées dans la nouvelle variable, donc $a$ et $b$ deviennent $\alpha$ et $\beta$ : B est vraie.

**Étape 2 — Justifier C.**
Si $\varphi$ est strictement croissante et $\varphi(\alpha)=a$, $\varphi(\beta)=b$, alors $a<b$ entraîne $\alpha<\beta$ : les bornes restent dans le même ordre. C est vraie.

**Étape 3 — Réfuter D.**
Garder $a$ et $b$ comme bornes de la variable $t$ n'a aucun sens : elles sont des valeurs de $x$, pas de $t$. D est fausse.

> **Conclusion.** Les bonnes réponses sont les propositions A : « $\int_a^b f(x)\,\mathrm{d}x=\int_\alpha^\beta f(\varphi(t))\varphi'(t)\,\mathrm{d}t$. », B : « On doit remplacer les bornes $a$ et $b$ par $\alpha$ et $\beta$. » et C : « Si $\varphi$ est strictement croissante, les bornes restent dans le même ordre. ».`,
    r`**Étape 1 — Poser le changement de variable.**
On pose $u=x^2$, donc $\mathrm{d}u=2x\,\mathrm{d}x$, soit $x\,\mathrm{d}x=\frac12\,\mathrm{d}u$. Les bornes changent : pour $x=0$, $u=0$ ; pour $x=1$, $u=1$.

**Étape 2 — Transformer l'intégrale.**
$$\int_0^1 x\mathrm{e}^{x^2}\,\mathrm{d}x=\frac12\int_0^1 \mathrm{e}^u\,\mathrm{d}u.$$

**Étape 3 — Conclure.**
On obtient bien $\frac12\int_0^1 \mathrm{e}^u\,\mathrm{d}u$ : la réponse est « oui ». Cette intégrale vaut $\frac12(\mathrm{e}-1)$, ce qui donne une valeur approchée de $0{,}859$.

> **Conclusion.** On obtient bien $\frac12\int_0^1 \mathrm{e}^u\,\mathrm{d}u$ : la réponse est « oui ».`,
    r`**Étape 1 — Poser le changement de variable.**
On pose $u=x^2+1$, donc $\mathrm{d}u=2x\,\mathrm{d}x$, soit $x\,\mathrm{d}x=\frac12\,\mathrm{d}u$. Les bornes changent : pour $x=0$, $u=1$ ; pour $x=1$, $u=2$.

**Étape 2 — Transformer et calculer.**
$$\int_0^1 x(x^2+1)^3\,\mathrm{d}x=\frac12\int_1^2 u^3\,\mathrm{d}u=\frac12\Big[\frac{u^4}{4}\Big]_1^2=\frac18\left(2^4-1^4\right)=\frac18\times15=\frac{15}{8}.$$

**Étape 3 — Vérifier.**
La fonction $x(x^2+1)^3$ est positive sur $[0\,;\,1]$, l'intégrale vaut bien $\frac{15}{8}=1{,}875>0$. Le résultat est cohérent.

> **Conclusion.** $\int_0^1 x(x^2+1)^3\,\mathrm{d}x=\boxed{\frac{15}{8}}$.`,
    r`**Étape 1 — Effectuer le changement de variable.**
On pose $x=\sin t$, donc $\mathrm{d}x=\cos t\,\mathrm{d}t$. Les bornes changent : pour $x=0$, $t=0$ ; pour $x=1$, $t=\frac{\pi}{2}$.

**Étape 2 — Simplifier la racine.**
Sur $\left[0\,;\,\frac{\pi}{2}\right]$, $\cos t\ge0$, donc $\sqrt{1-x^2}=\sqrt{1-\sin^2 t}=\sqrt{\cos^2 t}=\cos t$. L'intégrande devient $\cos t\times\cos t=\cos^2 t$.

**Étape 3 — Conclure et éliminer.**
L'intégrale devient $\int_0^{\pi/2} \cos^2 t\,\mathrm{d}t$. Les propositions A, B et C oublient un facteur $\cos t$ ou ajoutent un facteur $t$ parasite. Seule la proposition D convient.

> **Conclusion.** La bonne réponse est la proposition D : « $\int_0^{\pi/2} \cos^2 t\,\mathrm{d}t$ ».`,
    r`**Étape 1 — Choisir le changement de variable.**
On écrit $\sin^3 t=\sin t\times\sin^2 t=\sin t\left(1-\cos^2 t\right)$ et on pose $u=\cos t$, donc $\mathrm{d}u=-\sin t\,\mathrm{d}t$. Les bornes changent : pour $t=0$, $u=1$ ; pour $t=\frac{\pi}{2}$, $u=0$.

**Étape 2 — Transformer l'intégrale.**
$$\int_0^{\pi/2} \sin^3 t\,\mathrm{d}t=\int_0^{\pi/2} \left(1-\cos^2 t\right)\sin t\,\mathrm{d}t=-\int_1^0 \left(1-u^2\right)\mathrm{d}u=\int_0^1 \left(1-u^2\right)\mathrm{d}u.$$

**Étape 3 — Calculer.**
$$\int_0^1 \left(1-u^2\right)\mathrm{d}u=\Big[u-\frac{u^3}{3}\Big]_0^1=1-\frac13=\frac23.$$
La fonction $\sin^3 t$ est positive sur $\left[0\,;\,\frac{\pi}{2}\right]$, le résultat positif est cohérent.

> **Conclusion.** $\int_0^{\pi/2} \sin^3 t\,\mathrm{d}t=\boxed{\frac{2}{3}}$.`,
    r`**Étape 1 — Justifier A et B.**
A : avec $x=t^2$, on a $\mathrm{d}x=2t\,\mathrm{d}t$ et, pour $t\in[1\,;\,2]$, $\sqrt{x}=\sqrt{t^2}=t$ : A est vraie. B : $x=1$ donne $t^2=1$, soit $t=1$ (car $t>0$) ; $x=4$ donne $t^2=4$, soit $t=2$ : B est vraie.

**Étape 2 — Justifier C.**
En remplaçant dans l'intégrale : $\frac{\mathrm{e}^{\sqrt{x}}}{\sqrt{x}}\,\mathrm{d}x=\frac{\mathrm{e}^t}{t}\times2t\,\mathrm{d}t=2\mathrm{e}^t\,\mathrm{d}t$, d'où $I=2\int_1^2 \mathrm{e}^t\,\mathrm{d}t$ : C est vraie.

**Étape 3 — Réfuter D.**
D conserve les bornes $x=1$ et $x=4$ avec la variable $t$ et oublie le facteur $2$ et la simplification par $t$ : D est fausse.

> **Conclusion.** Les bonnes réponses sont les propositions A : « $\mathrm{d}x=2t\,\mathrm{d}t$ et $\sqrt{x}=t$. », B : « Les bornes $x=1$ et $x=4$ deviennent $t=1$ et $t=2$. » et C : « $I=2\int_1^2 \mathrm{e}^t\,\mathrm{d}t$. ».`,
    r`**Étape 1 — Effectuer le changement de variable.**
On pose $x=\tan t$, donc $\mathrm{d}x=\left(1+\tan^2 t\right)\mathrm{d}t=\left(1+x^2\right)\mathrm{d}t$. Les bornes changent : pour $x=0$, $t=0$ ; pour $x=1$, $t=\frac{\pi}{4}$.

**Étape 2 — Simplifier l'intégrande.**
$$\frac{1}{1+x^2}\,\mathrm{d}x=\frac{1}{1+\tan^2 t}\times\left(1+\tan^2 t\right)\mathrm{d}t=\mathrm{d}t.$$

**Étape 3 — Conclure.**
L'intégrale devient bien $\int_0^{\pi/4} 1\,\mathrm{d}t$ : la réponse est « oui ». Cette intégrale vaut $\frac{\pi}{4}$.

> **Conclusion.** On obtient bien $\int_0^{\pi/4} 1\,\mathrm{d}t$ : la réponse est « oui ».`,
    r`**Étape 1 — Effectuer le changement de variable.**
On pose $x=\tan t$ avec $t\in\left[0\,;\,\frac{\pi}{4}\right]$. Alors $\mathrm{d}x=\left(1+\tan^2 t\right)\mathrm{d}t=\left(1+x^2\right)\mathrm{d}t$. Les bornes changent : $x=0$ donne $t=0$, et $x=1$ donne $t=\frac{\pi}{4}$.

**Étape 2 — Simplifier et calculer.**
$$\int_0^1 \frac{1}{1+x^2}\,\mathrm{d}x=\int_0^{\pi/4} \frac{1}{1+\tan^2 t}\times\left(1+\tan^2 t\right)\mathrm{d}t=\int_0^{\pi/4} 1\,\mathrm{d}t=\frac{\pi}{4}.$$

**Étape 3 — Éliminer les distracteurs.**
$\frac{\pi}{2}$ correspondrait à une borne supérieure $x=+\infty$, $\frac12$ et $\ln2$ ne font pas intervenir $\pi$ et ne peuvent pas provenir de ce calcul. Seule la proposition A convient.

> **Conclusion.** La bonne réponse est la proposition A : « $\frac{\pi}{4}$ ».`,
  ],
};
